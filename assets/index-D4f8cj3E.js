var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function ee(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var te=ee.prototype=new b;te.constructor=ee,_(te,y.prototype),te.isPureReactComponent=!0;var ne=Array.isArray;function re(){}var x={H:null,A:null,T:null,S:null},ie=Object.prototype.hasOwnProperty;function S(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function ae(e,t){return S(e.type,t,e.props)}function oe(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function se(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var ce=/\/+/g;function le(e,t){return typeof e==`object`&&e&&e.key!=null?se(``+e.key):t.toString(36)}function ue(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(re,re):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function de(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,de(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+le(e,0):a,ne(o)?(i=``,c!=null&&(i=c.replace(ce,`$&/`)+`/`),de(o,r,i,``,function(e){return e})):o!=null&&(oe(o)&&(o=ae(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(ce,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(ne(e))for(var u=0;u<e.length;u++)a=e[u],s=l+le(a,u),c+=de(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+le(a,u++),c+=de(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return de(ue(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function fe(e,t,n){if(e==null)return e;var r=[],i=0;return de(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function pe(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var me=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function he(e){var t=x.T,n={};n.types=t===null?null:t.types,x.T=n;try{var r=e(),i=x.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(re,me)}catch(e){me(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),x.T=t}}function ge(e){var t=x.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else he(ge.bind(null,e))}var _e={map:fe,forEach:function(e,t,n){fe(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return fe(e,function(){t++}),t},toArray:function(e){return fe(e,function(e){return e})||[]},only:function(e){if(!oe(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=_e,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=ee,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=x,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return x.H.useMemoCache(e)}},e.addTransitionType=ge,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!ie.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return S(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)ie.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return S(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=oe,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:pe}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=he,e.unstable_useCacheRefresh=function(){return x.H.useCacheRefresh()},e.use=function(e){return x.H.use(e)},e.useActionState=function(e,t,n){return x.H.useActionState(e,t,n)},e.useCallback=function(e,t){return x.H.useCallback(e,t)},e.useContext=function(e){return x.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return x.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return x.H.useEffect(e,t)},e.useEffectEvent=function(e){return x.H.useEffectEvent(e)},e.useId=function(){return x.H.useId()},e.useImperativeHandle=function(e,t,n){return x.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return x.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return x.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return x.H.useMemo(e,t)},e.useOptimistic=function(e,t){return x.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return x.H.useReducer(e,t,n)},e.useRef=function(e){return x.H.useRef(e)},e.useState=function(e){return x.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return x.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return x.H.useTransition()},e.version=`19.3.1`})),u=o(((e,t)=>{t.exports=l()})),d=o((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function ee(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,te||(te=!0,ae());else{var t=n(l);t!==null&&ce(ee,t.startTime-e)}}}var te=!1,ne=-1,re=5,x=-1;function ie(){return g?!0:!(e.unstable_now()-x<re)}function S(){if(g=!1,te){var t=e.unstable_now();x=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(ne),ne=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&ie());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&ce(ee,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?ae():te=!1}}}var ae;if(typeof y==`function`)ae=function(){y(S)};else if(typeof MessageChannel<`u`){var oe=new MessageChannel,se=oe.port2;oe.port1.onmessage=S,ae=function(){se.postMessage(null)}}else ae=function(){_(S,0)};function ce(t,n){ne=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):re=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(ne),ne=-1):h=!0,ce(ee,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,te||(te=!0,ae()))),r},e.unstable_shouldYield=ie,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),f=o(((e,t)=>{t.exports=d()})),p=o((e=>{var t=u();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`);function c(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}var l=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return c(e,t,null,r)},e.flushSync=function(e){var t=l.T,n=i.p;try{if(l.T=null,i.p=2,e)return e()}finally{l.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=d(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=d(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return l.H.useFormState(e,t,n)},e.useFormStatus=function(){return l.H.useHostTransitionStatus()},e.version=`19.3.1`})),m=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=p()})),h=o((e=>{var t=f(),n=u(),r=m();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function d(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function p(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=p(e),t!==null)return t;e=e.sibling}return null}function h(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&h(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(i(559))}}var ee=null,te=null;function ne(e,t,n){return e===n||e===t&&(ee=e,!0)}function re(e,t,n){return e===n?(te=e,!1):e===t&&(te!==null&&(ee=e),!0)}function x(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function ie(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var S=Object.assign,ae=Symbol.for(`react.element`),oe=Symbol.for(`react.transitional.element`),se=Symbol.for(`react.portal`),ce=Symbol.for(`react.fragment`),le=Symbol.for(`react.strict_mode`),ue=Symbol.for(`react.profiler`),de=Symbol.for(`react.consumer`),fe=Symbol.for(`react.context`),pe=Symbol.for(`react.forward_ref`),me=Symbol.for(`react.suspense`),he=Symbol.for(`react.suspense_list`),ge=Symbol.for(`react.memo`),_e=Symbol.for(`react.lazy`),ve=Symbol.for(`react.activity`),ye=Symbol.for(`react.legacy_hidden`),be=Symbol.for(`react.memo_cache_sentinel`),xe=Symbol.for(`react.view_transition`),Se=Symbol.for(`react.recoverable`),Ce=Symbol.iterator;function we(e){return typeof e!=`object`||!e?null:(e=Ce&&e[Ce]||e[`@@iterator`],typeof e==`function`?e:null)}var Te=Symbol.for(`react.client.reference`);function Ee(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===Te?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case ce:return`Fragment`;case ue:return`Profiler`;case le:return`StrictMode`;case me:return`Suspense`;case he:return`SuspenseList`;case ve:return`Activity`;case xe:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case se:return`Portal`;case fe:return e.displayName||`Context`;case de:return(e._context.displayName||`Context`)+`.Consumer`;case pe:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`);case ge:return t=e.displayName||null,t===null?Ee(e.type)||`Memo`:t;case _e:t=e._payload,e=e._init;try{return Ee(e(t))}catch{}}return null}var De=Array.isArray,C=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,w=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Oe={pending:!1,data:null,method:null,action:null},ke=[],Ae=-1;function je(e){return{current:e}}function Me(e){0>Ae||(e.current=ke[Ae],ke[Ae]=null,Ae--)}function Ne(e,t){Ae++,ke[Ae]=e.current,e.current=t}var Pe=je(null),Fe=je(null),Ie=je(null),Le=je(null);function Re(e,t){switch(Ne(Ie,t),Ne(Fe,e),Ne(Pe,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?up(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=up(t),e=dp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}Me(Pe),Ne(Pe,e)}function ze(){Me(Pe),Me(Fe),Me(Ie)}function Be(e){var t=e.memoizedState;t!==null&&(sh._currentValue=t.memoizedState,Ne(Le,e)),t=Pe.current;var n=dp(t,e.type);t!==n&&(Ne(Fe,e),Ne(Pe,n))}function Ve(e){Fe.current===e&&(Me(Pe),Me(Fe)),Le.current===e&&(Me(Le),sh._currentValue=Oe)}var He,Ue;function We(e){if(He===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);He=t&&t[1]||``,Ue=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+He+e+Ue}var Ge=!1;function Ke(e,t){if(!e||Ge)return``;Ge=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Ge=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?We(n):``}function qe(e,t){switch(e.tag){case 26:case 27:case 5:return We(e.type);case 16:return We(`Lazy`);case 13:return e.child!==t&&t!==null?We(`Suspense Fallback`):We(`Suspense`);case 19:return We(`SuspenseList`);case 0:case 15:return Ke(e.type,!1);case 11:return Ke(e.type.render,!1);case 1:return Ke(e.type,!0);case 31:return We(`Activity`);case 30:return We(`ViewTransition`);default:return``}}function Je(e){try{var t=``,n=null;do t+=qe(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Ye=Object.prototype.hasOwnProperty,Xe=t.unstable_scheduleCallback,Ze=t.unstable_cancelCallback,Qe=t.unstable_shouldYield,$e=t.unstable_requestPaint,et=t.unstable_now,tt=t.unstable_getCurrentPriorityLevel,nt=t.unstable_ImmediatePriority,rt=t.unstable_UserBlockingPriority,it=t.unstable_NormalPriority,at=t.unstable_LowPriority,ot=t.unstable_IdlePriority,st=t.log,ct=t.unstable_setDisableYieldValue,lt=null,ut=null;function dt(e){if(typeof st==`function`&&ct(e),ut&&typeof ut.setStrictMode==`function`)try{ut.setStrictMode(lt,e)}catch{}}var ft=Math.clz32?Math.clz32:ht,pt=Math.log,mt=Math.LN2;function ht(e){return e>>>=0,e===0?32:31-(pt(e)/mt|0)|0}var gt=256,_t=262144,vt=4194304;function yt(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function bt(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=yt(n))):i=yt(o):i=yt(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=yt(n))):i=yt(o)):i=yt(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function xt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function St(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-ft(n),i=1<<r;t|=e[r],n&=~i}return t}function Ct(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function wt(){var e=vt;return vt<<=1,!(vt&62914560)&&(vt=4194304),e}function Tt(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Et(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Dt(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-ft(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&Ot(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function Ot(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-ft(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function kt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-ft(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function At(e,t){var n=t&-t;return n=n&42?1:jt(n),(n&(e.suspendedLanes|t))===0?n:0}function jt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function Mt(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function Nt(){var e=w.p;return e===0?(e=window.event,e===void 0?32:Ch(e.type)):e}function Pt(e,t){var n=w.p;try{return w.p=e,t()}finally{w.p=n}}var Ft=Math.random().toString(36).slice(2),It=`__reactFiber$`+Ft,Lt=`__reactProps$`+Ft,Rt=`__reactContainer$`+Ft,zt=`__reactEvents$`+Ft,Bt=`__reactListeners$`+Ft,Vt=`__reactHandles$`+Ft,Ht=`__reactResources$`+Ft,Ut=`__reactMarker$`+Ft,Wt=`__reactLoad$`+Ft;function Gt(e){delete e[It],delete e[Lt],delete e[Bt],delete e[Vt]}function Kt(e){var t;if(t=e[It])return t;for(var n=e.parentNode;n;){if(t=n[Rt]||n[It]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fm(e);e!==null;){if(n=e[It])return n;e=fm(e)}return t}e=n,n=e.parentNode}return null}function qt(e){if(e=e[It]||e[Rt]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Jt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function Yt(e){var t=e[Ht];return t||=e[Ht]={hoistableStyles:new Map,hoistableScripts:new Map}}function Xt(e){e[Ut]=!0}function Zt(e){e[Wt]=void 0}var Qt=new Set,$t={};function en(e,t){tn(e,t),tn(e+`Capture`,t)}function tn(e,t){for($t[e]=t,e=0;e<t.length;e++)Qt.add(t[e])}var nn=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),rn={},an={};function on(e){return Ye.call(an,e)?!0:Ye.call(rn,e)?!1:nn.test(e)?an[e]=!0:(rn[e]=!0,!1)}var T=!1;function sn(){var e=T;return T=!1,e}function cn(e,t,n){if(on(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function ln(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function un(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function dn(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function fn(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function pn(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function mn(e){if(!e._valueTracker){var t=fn(e)?`checked`:`value`;e._valueTracker=pn(e,t,``+e[t])}}function hn(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=fn(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var gn=/[\n"\\]/g;function _n(e){return e.replace(gn,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function vn(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+dn(t)):e.value!==``+dn(t)&&(e.value=``+dn(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):bn(e,dn(n)):o===`number`&&e.value==t?bn(e,dn(e.value)):bn(e,dn(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+dn(s):e.removeAttribute(`name`)}function yn(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){mn(e);return}n=n==null?``:``+dn(n),t=t==null?n:``+dn(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),mn(e)}function bn(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function xn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+dn(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function Sn(e,t,n){t!=null&&(t=``+dn(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+dn(n)}function Cn(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(De(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=dn(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),mn(e)}function wn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Tn=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function En(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||Tn.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function Dn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,T=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(En(e,a,r),T=!0)}else for(var o in t)t.hasOwnProperty(o)&&En(e,o,t[o])}function On(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var kn=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),An=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function jn(e){return An.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function Mn(){}var Nn=null;function Pn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Fn=null,In=null;function E(e){var t=qt(e);if(t&&(e=t.stateNode)){var n=e[Lt]||null;switch(e=t.stateNode,t.type){case`input`:if(vn(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+_n(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[Lt]||null;if(!a)throw Error(i(90));vn(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&hn(r)}break;case`textarea`:Sn(e,n.value,n.defaultValue);break;case`select`:t=n.value,t!=null&&xn(e,!!n.multiple,t,!1)}}}var Ln=!1;function Rn(e,t,n){if(Ln)return e(t,n);Ln=!0;try{return e(t)}finally{if(Ln=!1,(Fn!==null||In!==null)&&(zd(),Fn&&(t=Fn,e=In,In=Fn=null,E(t),e)))for(t=0;t<e.length;t++)E(e[t])}}function zn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[Lt]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var Bn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,Vn=!1;if(Bn)try{var Hn={};Object.defineProperty(Hn,"passive",{get:function(){Vn=!0}}),window.addEventListener(`test`,Hn,Hn),window.removeEventListener(`test`,Hn,Hn)}catch{Vn=!1}var Un=null,Wn=null,Gn=null;function Kn(){if(Gn)return Gn;var e,t=Wn,n=t.length,r,i=`value`in Un?Un.value:Un.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Gn=i.slice(e,1<r?1-r:void 0)}function qn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Jn(){return!0}function Yn(){return!1}function Xn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?Jn:Yn,this.isPropagationStopped=Yn,this}return S(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=Jn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=Jn)},persist:function(){},isPersistent:Jn}),t}var Zn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Qn=Xn(Zn),$n=S({},Zn,{view:0,detail:0}),er=Xn($n),tr,nr,rr,ir=S({},$n,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:hr,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==rr&&(rr&&e.type===`mousemove`?(tr=e.screenX-rr.screenX,nr=e.screenY-rr.screenY):nr=tr=0,rr=e),tr)},movementY:function(e){return`movementY`in e?e.movementY:nr}}),ar=Xn(ir),or=Xn(S({},ir,{dataTransfer:0})),sr=Xn(S({},$n,{relatedTarget:0})),cr=Xn(S({},Zn,{animationName:0,elapsedTime:0,pseudoElement:0})),lr=Xn(S({},Zn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),ur=Xn(S({},Zn,{data:0})),dr={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},fr={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},pr={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function mr(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=pr[e])?!!t[e]:!1}function hr(){return mr}var gr=Xn(S({},$n,{key:function(e){if(e.key){var t=dr[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=qn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?fr[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:hr,charCode:function(e){return e.type===`keypress`?qn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?qn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),_r=Xn(S({},ir,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),vr=Xn(S({},Zn,{submitter:0})),yr=Xn(S({},$n,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:hr})),br=Xn(S({},Zn,{propertyName:0,elapsedTime:0,pseudoElement:0})),xr=Xn(S({},ir,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),Sr=Xn(S({},Zn,{newState:0,oldState:0,source:0})),Cr=[9,13,27,32],wr=Bn&&`CompositionEvent`in window,Tr=null;Bn&&`documentMode`in document&&(Tr=document.documentMode);var Er=Bn&&`TextEvent`in window&&!Tr,Dr=Bn&&(!wr||Tr&&8<Tr&&11>=Tr),Or=` `,kr=!1;function Ar(e,t){switch(e){case`keyup`:return Cr.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function jr(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var Mr=!1;function Nr(e,t){switch(e){case`compositionend`:return jr(t);case`keypress`:return t.which===32?(kr=!0,Or):null;case`textInput`:return e=t.data,e===Or&&kr?null:e;default:return null}}function Pr(e,t){if(Mr)return e===`compositionend`||!wr&&Ar(e,t)?(e=Kn(),Gn=Wn=Un=null,Mr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return Dr&&t.locale!==`ko`?null:t.data;default:return null}}var Fr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ir(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!Fr[e.type]:t===`textarea`}function Lr(e,t,n,r){Fn?In?In.push(r):In=[r]:Fn=r,t=Jf(t,`onChange`),0<t.length&&(n=new Qn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var Rr=null,zr=null;function Br(e){Vf(e,0)}function Vr(e){if(hn(Jt(e)))return e}function Hr(e,t){if(e===`change`)return t}var Ur=!1;if(Bn){var Wr;if(Bn){var Gr=`oninput`in document;if(!Gr){var Kr=document.createElement(`div`);Kr.setAttribute(`oninput`,`return;`),Gr=typeof Kr.oninput==`function`}Wr=Gr}else Wr=!1;Ur=Wr&&(!document.documentMode||9<document.documentMode)}function qr(){Rr&&(Rr.detachEvent(`onpropertychange`,Jr),zr=Rr=null)}function Jr(e){if(e.propertyName===`value`&&Vr(zr)){var t=[];Lr(t,zr,e,Pn(e)),Rn(Br,t)}}function Yr(e,t,n){e===`focusin`?(qr(),Rr=t,zr=n,Rr.attachEvent(`onpropertychange`,Jr)):e===`focusout`&&qr()}function Xr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return Vr(zr)}function Zr(e,t){if(e===`click`)return Vr(t)}function Qr(e,t){if(e===`input`||e===`change`)return Vr(t)}function $r(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var ei=typeof Object.is==`function`?Object.is:$r;function ti(e,t){if(ei(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Ye.call(t,i)||!ei(e[i],t[i]))return!1}return!0}function ni(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function ri(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ii(e,t){var n=ri(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=ri(n)}}function ai(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?ai(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function oi(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=ni(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=ni(e.document)}return t}function si(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var ci=Bn&&`documentMode`in document&&11>=document.documentMode,li=null,ui=null,di=null,fi=!1;function pi(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;fi||li==null||li!==ni(r)||(r=li,`selectionStart`in r&&si(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),di&&ti(di,r)||(di=r,r=Jf(ui,`onSelect`),0<r.length&&(t=new Qn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=li)))}function D(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var mi={animationend:D(`Animation`,`AnimationEnd`),animationiteration:D(`Animation`,`AnimationIteration`),animationstart:D(`Animation`,`AnimationStart`),transitionrun:D(`Transition`,`TransitionRun`),transitionstart:D(`Transition`,`TransitionStart`),transitioncancel:D(`Transition`,`TransitionCancel`),transitionend:D(`Transition`,`TransitionEnd`)},hi={},gi={};Bn&&(gi=document.createElement(`div`).style,`AnimationEvent`in window||(delete mi.animationend.animation,delete mi.animationiteration.animation,delete mi.animationstart.animation),`TransitionEvent`in window||delete mi.transitionend.transition);function _i(e){if(hi[e])return hi[e];if(!mi[e])return e;var t=mi[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in gi)return hi[e]=t[n];return e}var vi=_i(`animationend`),yi=_i(`animationiteration`),bi=_i(`animationstart`),xi=_i(`transitionrun`),Si=_i(`transitionstart`),Ci=_i(`transitioncancel`),wi=_i(`transitionend`),Ti=new Map,Ei=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);Ei.push(`scrollEnd`);function Di(e,t){Ti.set(e,t),en(t,[e])}var Oi=0;function ki(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=bd.identifierPrefix;var n=Oi++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function Ai(e){if(e==null||typeof e==`string`)return e;var t=null,n=Od;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function ji(e,t){return e=Ai(e),t=Ai(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var Mi=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},Ni=[],Pi=0,Fi=0;function Ii(){for(var e=Pi,t=Fi=Pi=0;t<e;){var n=Ni[t];Ni[t++]=null;var r=Ni[t];Ni[t++]=null;var i=Ni[t];Ni[t++]=null;var a=Ni[t];if(Ni[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&Bi(n,i,a)}}function Li(e,t,n,r){Ni[Pi++]=e,Ni[Pi++]=t,Ni[Pi++]=n,Ni[Pi++]=r,Fi|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Ri(e,t,n,r){return Li(e,t,n,r),Vi(e)}function zi(e,t){return Li(e,null,null,t),Vi(e)}function Bi(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-ft(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function Vi(e){if(50<kd)throw kd=0,Ad=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Hi={};function Ui(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Wi(e,t,n,r){return new Ui(e,t,n,r)}function Gi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ki(e,t){var n=e.alternate;return n===null?(n=Wi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function qi(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Ji(e,t,n,r,a,o){var s=0;if(r=e,typeof r==`function`)Gi(r)&&(s=1);else if(typeof r==`string`)s=qm(e,n,Pe.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case ve:return e=Wi(31,n,t,a),e.elementType=ve,e.lanes=o,e;case ce:return Yi(n.children,a,o,t);case le:s=8,a|=24;break;case ue:return e=Wi(12,n,t,a|2),e.elementType=ue,e.lanes=o,e;case me:return e=Wi(13,n,t,a),e.elementType=me,e.lanes=o,e;case he:return e=Wi(19,n,t,a),e.elementType=he,e.lanes=o,e;case ye:case xe:return e=a|32,e=Wi(30,n,t,e),e.elementType=xe,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case fe:s=10;break e;case de:s=9;break e;case pe:s=11;break e;case ge:s=14;break e;case _e:s=16,r=null;break e}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=Wi(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function Yi(e,t,n,r){return e=Wi(7,e,r,t),e.lanes=n,e}function Xi(e,t,n){return e=Wi(6,e,null,t),e.lanes=n,e}function Zi(e){var t=Wi(18,null,null,0);return t.stateNode=e,t}function Qi(e,t,n){return t=Wi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var $i=new WeakMap;function ea(e,t){if(typeof e==`object`&&e){var n=$i.get(e);return n===void 0?(t={value:e,source:t,stack:Je(t)},$i.set(e,t),t):n}return{value:e,source:t,stack:Je(t)}}var ta=[],na=0,ra=null,ia=0,aa=[],oa=0,sa=null,ca=1,la=``;function ua(e,t){ta[na++]=ia,ta[na++]=ra,ra=e,ia=t}function da(e,t,n){aa[oa++]=ca,aa[oa++]=la,aa[oa++]=sa,sa=e;var r=ca;e=la;var i=32-ft(r)-1;r&=~(1<<i),n+=1;var a=32-ft(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,ca=1<<32-ft(t)+i|n<<i|r,la=a+e}else ca=1<<a|n<<i|r,la=e}function fa(e){e.return!==null&&(ua(e,1),da(e,1,0))}function pa(e){for(;e===ra;)ra=ta[--na],ta[na]=null,ia=ta[--na],ta[na]=null;for(;e===sa;)sa=aa[--oa],aa[oa]=null,la=aa[--oa],aa[oa]=null,ca=aa[--oa],aa[oa]=null}function ma(e,t){aa[oa++]=ca,aa[oa++]=la,aa[oa++]=sa,ca=t.id,la=t.overflow,sa=e}var ha=null,ga=null,O=!1,_a=null,va=!1,ya=Error(i(519));function ba(e){throw Ea(ea(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),ya}function xa(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[It]=e,t[Lt]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<zf.length;n++)Q(zf[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),yn(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),Cn(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||ep(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=Mn),t=!0):t=!1,t||ba(e,!0)}function Sa(e){for(ha=e.return;ha;)switch(ha.tag){case 5:case 31:case 13:va=!1;return;case 27:case 3:va=!0;return;default:ha=ha.return}}function Ca(e){if(e!==ha)return!1;if(!O)return Sa(e),O=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||pp(e.type,e.memoizedProps)),n=!n),n&&ga&&ba(e),Sa(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));ga=dm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));ga=dm(e)}else t===27?(t=ga,Sp(e.type)?(e=um,um=null,ga=e):ga=t):ga=ha?lm(e.stateNode.nextSibling):null;return!0}function wa(){ga=ha=null,O=!1}function Ta(){var e=_a;return e!==null&&(fd===null?fd=e:fd.push.apply(fd,e),_a=null),e}function Ea(e){_a===null?_a=[e]:_a.push(e)}var Da=je(null),Oa=null,ka=null;function Aa(e,t,n){Ne(Da,t._currentValue),t._currentValue=n}function ja(e){e._currentValue=Da.current,Me(Da)}function Ma(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Na(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;e:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),Ma(o.return,n,e),r||(s=null);break e}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),Ma(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),Ma(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function Pa(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;ei(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===Le.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[sh]:e.push(sh))}a=a.return}return e!==null&&Na(t,e,n,r),t.flags|=262144,e!==null}function Fa(e){for(e=e.firstContext;e!==null;){if(!ei(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ia(e){Oa=e,ka=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function La(e){return za(Oa,e)}function Ra(e,t){return Oa===null&&Ia(e),za(e,t)}function za(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},ka===null){if(e===null)throw Error(i(308));ka=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else ka=ka.next=t;return n}var Ba=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},Va=t.unstable_scheduleCallback,Ha=t.unstable_NormalPriority,Ua={$$typeof:fe,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Wa(){return{controller:new Ba,data:new Map,refCount:0}}function Ga(e){e.refCount--,e.refCount===0&&Va(Ha,function(){e.controller.abort()})}function Ka(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var qa=null;function Ja(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Ya=null,Xa=0,Za=0,Qa=null;function $a(e,t){if(Ya===null){var n=Ya=[];Xa=0,Za=Pf(),Qa={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return Xa++,t.then(eo,eo),t}function eo(){if(--Xa===0&&(qa=null,Ya!==null)){Qa!==null&&(Qa.status=`fulfilled`);var e=Ya;Ya=null,Za=0,Qa=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function to(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var no=C.S;C.S=function(e,t){if(hd=et(),typeof t==`object`&&t&&typeof t.then==`function`&&$a(e,t),qa!==null)for(var n=bf;n!==null;)Ka(n,qa),n=n.next;if(n=e.types,n!==null){for(var r=bf;r!==null;)Ka(r,n),r=r.next;if(Za!==0){r=qa,r===null&&(r=qa=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}no!==null&&no(e,t)};var ro=je(null);function io(){var e=ro.current;return e===null?$u.pooledCache:e}function k(e,t){t===null?Ne(ro,ro.current):Ne(ro,t.pool)}function ao(){var e=io();return e===null?null:{parent:Ua._currentValue,pool:e}}var oo=Error(i(460)),so=Error(i(474)),co=Error(i(542)),lo={then:function(){}};function uo(e){return e=e.status,e===`fulfilled`||e===`rejected`}function fo(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Mn,Mn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,go(e),e===void 0&&!(`reason`in t)?Error(i(600)):e;default:if(typeof t.status==`string`)t.then(Mn,Mn);else{if(e=$u,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,go(e),e}throw mo=t,oo}}function po(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(mo=e,oo):e}}var mo=null;function ho(){if(mo===null)throw Error(i(459));var e=mo;return mo=null,e}function go(e){if(e===oo||e===co)throw Error(i(483))}var _o=null,vo=0;function yo(e){var t=vo;return vo+=1,_o===null&&(_o=[]),fo(_o,e,t)}function bo(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function xo(e,t){throw t.$$typeof===ae?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function So(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=Ki(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=0x8000002,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=Xi(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===ce?(e=d(e,t,n.props.children,r,n.key),bo(e,n),e):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===_e&&po(i)===t.type)?(t=a(t,n.props),bo(t,n),t.return=e,t):(t=Ji(n.type,n.key,n.props,null,e.mode,r),bo(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Qi(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=Yi(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=Xi(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case oe:return n=Ji(t.type,t.key,t.props,null,e.mode,n),bo(n,t),n.return=e,n;case se:return t=Qi(t,e.mode,n),t.return=e,t;case _e:return t=po(t),f(e,t,n)}if(De(t)||we(t))return t=Yi(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,yo(t),n);if(t.$$typeof===fe)return f(e,Ra(e,t),n);xo(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case oe:return n.key===i?l(e,t,n,r):null;case se:return n.key===i?u(e,t,n,r):null;case _e:return n=po(n),p(e,t,n,r)}if(De(n)||we(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,yo(n),r);if(n.$$typeof===fe)return p(e,t,Ra(e,n),r);xo(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case oe:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case se:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case _e:return r=po(r),m(e,t,n,r,i)}if(De(r)||we(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,yo(r),i);if(r.$$typeof===fe)return m(e,t,n,Ra(t,r),i);xo(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),O&&ua(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return O&&ua(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),O&&ua(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),O&&ua(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return O&&ua(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),O&&ua(a,g),u}function _(e,r,o,c){if(typeof o==`object`&&o&&o.type===ce&&o.key===null&&o.props.ref===void 0&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case oe:e:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===ce){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),bo(c,o),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===_e&&po(l)===r.type){n(e,r.sibling),c=a(r,o.props),bo(c,o),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}o.type===ce?(c=Yi(o.props.children,e.mode,c,o.key),bo(c,o),c.return=e,e=c):(c=Ji(o.type,o.key,o.props,null,e.mode,c),bo(c,o),c.return=e,e=c)}return s(e);case se:e:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=Qi(o,e.mode,c),c.return=e,e=c}return s(e);case _e:return o=po(o),_(e,r,o,c)}if(De(o))return h(e,r,o,c);if(we(o)){if(l=we(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return _(e,r,yo(o),c);if(o.$$typeof===fe)return _(e,r,Ra(e,o),c);xo(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=Xi(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{vo=0;var i=_(e,t,n,r);return _o=null,i}catch(t){if(t===oo||t===co)throw t;var a=Wi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var Co=So(!0),wo=So(!1),A=!1;function To(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function j(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Eo(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function M(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,q&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=Vi(e),Bi(e,null,n),t}return Li(e,r,t,n),Vi(e)}function Do(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,kt(e,n)}}function Oo(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var ko=!1;function Ao(){if(ko){var e=Qa;if(e!==null)throw e}}function jo(e,t,n,r){ko=!1;var i=e.updateQueue;A=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(Y&f)===f:(r&f)===f){f!==0&&f===Za&&(ko=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break e;d=S({},d,f);break e;case 2:A=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),od|=o,e.lanes=o,e.memoizedState=d}}function N(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function Mo(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)N(n[e],t)}var P=je(null),No=je(0);function Po(e,t){e=id,Ne(No,e),Ne(P,t),id=e|t.baseLanes}function Fo(){Ne(No,id),Ne(P,P.current)}function Io(){id=No.current,Me(P),Me(No)}var Lo=je(null),Ro=null;function F(e){var t=e.alternate;Ne(Vo,Vo.current&1),Ne(Lo,e),Ro===null&&(t===null||P.current!==null||t.memoizedState!==null)&&(Ro=e)}function zo(e){Ne(Vo,Vo.current),Ne(Lo,e),Ro===null&&(Ro=e)}function Bo(e){e.tag===22?(Ne(Vo,Vo.current),Ne(Lo,e),Ro===null&&(Ro=e)):I()}function I(){Ne(Vo,Vo.current),Ne(Lo,Lo.current)}function L(e){Me(Lo),Ro===e&&(Ro=null),Me(Vo)}var Vo=je(0);function Ho(e,t){Ne(Lo,Lo.current),Ne(Vo,t)}function Uo(e){Me(Vo),Me(Lo),Ro===e&&(Ro=null)}function Wo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||om(n)||sm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Go=0,R=null,z=null,Ko=null,qo=!1,Jo=!1,Yo=!1,Xo=0,Zo=0,Qo=null,$o=0;function es(){throw Error(i(321))}function ts(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!ei(e[n],t[n]))return!1;return!0}function ns(e,t,n,r,i,a){return Go=a,R=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,C.H=e===null||e.memoizedState===null?mc:hc,Yo=!1,a=n(r,i),Yo=!1,Jo&&(a=is(t,n,r,i)),rs(e),a}function rs(e){C.H=pc;var t=z!==null&&z.next!==null;if(Go=0,Ko=z=R=null,qo=!1,Zo=0,Qo=null,t)throw Error(i(300));e===null||jc||(e=e.dependencies,e!==null&&Fa(e)&&(jc=!0))}function is(e,t,n,r){R=e;var a=0;do{if(Jo&&(Qo=null),Zo=0,Jo=!1,25<=a)throw Error(i(301));if(a+=1,Ko=z=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}C.H=gc,o=t(n,r)}while(Jo);return o}function as(){var e=C.H,t=e.useState()[0];return t=typeof t.then==`function`?fs(t):t,e=e.useState()[0],(z===null?null:z.memoizedState)!==e&&(R.flags|=1024),t}function os(){var e=Xo!==0;return Xo=0,e}function ss(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function cs(e){if(qo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}qo=!1}Go=0,Ko=z=R=null,Jo=!1,Zo=Xo=0,Qo=null}function ls(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ko===null?R.memoizedState=Ko=e:Ko=Ko.next=e,Ko}function us(){if(z===null){var e=R.alternate;e=e===null?null:e.memoizedState}else e=z.next;var t=Ko===null?R.memoizedState:Ko.next;if(t!==null)Ko=t,z=e;else{if(e===null)throw R.alternate===null?Error(i(467)):Error(i(310));z=e,e={memoizedState:z.memoizedState,baseState:z.baseState,baseQueue:z.baseQueue,queue:z.queue,next:null},Ko===null?R.memoizedState=Ko=e:Ko=Ko.next=e}return Ko}function ds(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function fs(e){var t=Zo;return Zo+=1,Qo===null&&(Qo=[]),e=fo(Qo,e,t),t=R,(Ko===null?t.memoizedState:Ko.next)===null&&(t=t.alternate,C.H=t===null||t.memoizedState===null?mc:hc),e}function ps(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return fs(e);if(e.$$typeof===Se)return;if(e.$$typeof===fe)return La(e)}throw Error(i(438,String(e)))}function ms(e){var t=null,n=R.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=R.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=ds(),R.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=be;return t.index++,n}function hs(e,t){return typeof t==`function`?t(e):t}function gs(e){return _s(us(),z,e)}function _s(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(Go&f)===f:(Y&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===Za&&(d=!0);else if((Go&p)===p){u=u.next,p===Za&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,R.lanes|=p,od|=p;f=u.action,Yo&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,R.lanes|=f,od|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!ei(o,e.memoizedState)&&(jc=!0,d&&(n=Qa,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function vs(e){var t=us(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);ei(o,t.memoizedState)||(jc=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function ys(e,t,n){var r=R,a=us(),o=O;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!ei((z||a).memoizedState,n);if(s&&(a.memoizedState=n,jc=!0),a=a.queue,Ws(Ss.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||s||Ko!==null&&!!(Ko.memoizedState.tag&1),zs(e?9:8,{destroy:void 0},xs.bind(null,r,a,n,t),null),e){if(r.flags|=2048,$u===null)throw Error(i(349));o||Go&127||bs(r,t,n)}return n}function bs(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=R.updateQueue,t===null?(t=ds(),R.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function xs(e,t,n,r){t.value=n,t.getSnapshot=r,Cs(t)&&ws(e)}function Ss(e,t,n){return n(function(){Cs(t)&&ws(e)})}function Cs(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!ei(e,n)}catch{return!0}}function ws(e){var t=zi(e,2);t!==null&&Pd(t,e,2)}function Ts(e){var t=ls();if(typeof e==`function`){var n=e;if(e=n(),Yo){dt(!0);try{n()}finally{dt(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:hs,lastRenderedState:e},t}function Es(e,t,n,r){return e.baseState=n,_s(e,z,typeof r==`function`?r:hs)}function Ds(e,t,n,r,a){if(uc(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};C.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,Os(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Os(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=C.T,o={};o.types=a===null?null:a.types,C.T=o;try{var s=n(i,r),c=C.S;c!==null&&c(o,s),ks(e,t,s)}catch(n){js(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),C.T=a}}else try{a=n(i,r),ks(e,t,a)}catch(n){js(e,t,n)}}function ks(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){As(e,t,n)},function(n){return js(e,t,n)}):As(e,t,n)}function As(e,t,n){t.status=`fulfilled`,t.value=n,Ms(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Os(e,n)))}function js(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,Ms(t),t=t.next;while(t!==r)}e.action=null}function Ms(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Ns(e,t){return t}function Ps(e,t){if(O){var n=$u.formState;if(n!==null){e:{var r=R;if(O){if(ga){t:{for(var i=ga,a=va;i.nodeType!==8;)if(!a||(i=lm(i.nextSibling),i===null)){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){ga=lm(i.nextSibling),r=i.data===`F!`;break e}}ba(r)}r=!1}r&&(t=n[0])}}return n=ls(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ns,lastRenderedState:t},n.queue=r,n=sc.bind(null,R,r),r.dispatch=n,r=Ts(!1),a=lc.bind(null,R,!1,r.queue),r=ls(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Ds.bind(null,R,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Fs(e){return Is(us(),z,e)}function Is(e,t,n){if(t=_s(e,t,Ns)[0],e=gs(hs)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=fs(t)}catch(e){throw e===oo?co:e}else r=t;t=us();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(R.flags|=2048,zs(9,{destroy:void 0},Ls.bind(null,i,n),null)),[r,a,e]}function Ls(e,t){e.action=t}function Rs(e){var t=us(),n=z;if(n!==null)return Is(t,n,e);us(),t=t.memoizedState,n=us();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function zs(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=R.updateQueue,t===null&&(t=ds(),R.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Bs(){return us().memoizedState}function Vs(e,t,n,r){var i=ls();R.flags|=e,i.memoizedState=zs(1|t,{destroy:void 0},n,r===void 0?null:r)}function Hs(e,t,n,r){var i=us();r=r===void 0?null:r;var a=i.memoizedState.inst;z!==null&&r!==null&&ts(r,z.memoizedState.deps)?i.memoizedState=zs(t,a,n,r):(R.flags|=e,i.memoizedState=zs(1|t,a,n,r))}function Us(e,t){Vs(8390656,8,e,t)}function Ws(e,t){Hs(2048,8,e,t)}function Gs(e){R.flags|=4;var t=R.updateQueue;if(t===null)t=ds(),R.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Ks(e){var t=us().memoizedState;return Gs({ref:t,nextImpl:e}),function(){if(q&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function qs(e,t){return Hs(4,2,e,t)}function Js(e,t){return Hs(4,4,e,t)}function Ys(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function B(e,t,n){n=n==null?null:n.concat([e]),Hs(4,4,Ys.bind(null,t,e),n)}function V(){}function Xs(e,t){var n=us();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&ts(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Zs(e,t){var n=us();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&ts(t,r[1]))return r[0];if(r=e(),Yo){dt(!0);try{e()}finally{dt(!1)}}return n.memoizedState=[r,t],r}function Qs(e,t,n){return n===void 0||Go&0x40000000&&!(Y&261930)?e.memoizedState=t:(e.memoizedState=n,e=Md(),R.lanes|=e,od|=e,n)}function H(e,t,n,r){return ei(n,t)?n:P.current===null?!(Go&106)||Go&0x40000000&&!(Y&261930)?(jc=!0,e.memoizedState=n):(e=Md(),R.lanes|=e,od|=e,t):(e=Qs(e,n,r),ei(e,t)||(jc=!0),e)}function U(e,t,n,r,i){var a=w.p;w.p=a!==0&&8>a?a:8;var o=C.T,s={};s.types=o===null?null:o.types,C.T=s,lc(e,!1,t,n);try{var c=i(),l=C.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?cc(e,t,to(c,r),jd(e)):cc(e,t,r,jd(e))}catch(n){cc(e,t,{then:function(){},status:`rejected`,reason:n},jd())}finally{w.p=a,o!==null&&s.types!==null&&(o.types=s.types),C.T=o}}function W(){}function $s(e,t,n,r){if(e.tag!==5)throw Error(i(476));U(e,ec(e).queue,t,Oe,n===null?W:function(){return tc(e),n(r)})}function ec(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Oe,baseState:Oe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:hs,lastRenderedState:Oe},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:hs,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function tc(e){var t=ec(e);t.next===null&&(t=e.alternate.memoizedState),cc(e,t.next.queue,{},jd())}function nc(){return La(sh)}function rc(){return us().memoizedState}function ic(){return us().memoizedState}function ac(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=jd();e=Eo(n);var r=M(t,e,n);r!==null&&(Pd(r,t,n),Do(r,t,n)),t={cache:Wa()},e.payload=t;return}t=t.return}}function oc(e,t,n){var r=jd();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},uc(e)?dc(t,n):(n=Ri(e,t,n,r),n!==null&&(Pd(n,e,r),fc(n,t,r)))}function sc(e,t,n){cc(e,t,n,jd())}function cc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(uc(e))dc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,ei(s,o))return Li(e,t,i,0),$u===null&&Ii(),!1}catch{}if(n=Ri(e,t,i,r),n!==null)return Pd(n,e,r),fc(n,t,r),!0}return!1}function lc(e,t,n,r){if(r={lane:2,revertLane:Pf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},uc(e)){if(t)throw Error(i(479))}else t=Ri(e,n,r,2),t!==null&&Pd(t,e,2)}function uc(e){var t=e.alternate;return e===R||t!==null&&t===R}function dc(e,t){Jo=qo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function fc(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,kt(e,n)}}var pc={readContext:La,use:ps,useCallback:es,useContext:es,useEffect:es,useImperativeHandle:es,useLayoutEffect:es,useInsertionEffect:es,useMemo:es,useReducer:es,useRef:es,useState:es,useDebugValue:es,useDeferredValue:es,useTransition:es,useSyncExternalStore:es,useId:es,useHostTransitionStatus:es,useFormState:es,useActionState:es,useOptimistic:es,useMemoCache:es,useCacheRefresh:es,useEffectEvent:es},mc={readContext:La,use:ps,useCallback:function(e,t){return ls().memoizedState=[e,t===void 0?null:t],e},useContext:La,useEffect:Us,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),Vs(4194308,4,Ys.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Vs(4194308,4,e,t)},useInsertionEffect:function(e,t){Vs(4,2,e,t)},useMemo:function(e,t){var n=ls();t=t===void 0?null:t;var r=e();if(Yo){dt(!0);try{e()}finally{dt(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=ls();if(n!==void 0){var i=n(t);if(Yo){dt(!0);try{n(t)}finally{dt(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=oc.bind(null,R,e),[r.memoizedState,e]},useRef:function(e){var t=ls();return e={current:e},t.memoizedState=e},useState:function(e){e=Ts(e);var t=e.queue,n=sc.bind(null,R,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:V,useDeferredValue:function(e,t){return Qs(ls(),e,t)},useTransition:function(){var e=Ts(!1);return e=U.bind(null,R,e.queue,!0,!1),ls().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=R,a=ls();if(O){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),$u===null)throw Error(i(349));Y&127||bs(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,Us(Ss.bind(null,r,o,e),[e]),r.flags|=2048,zs(9,{destroy:void 0},xs.bind(null,r,o,n,t),null),n},useId:function(){var e=ls(),t=$u.identifierPrefix;if(O){var n=la,r=ca;n=(r&~(1<<32-ft(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Xo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=$o++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:nc,useFormState:Ps,useActionState:Ps,useOptimistic:function(e){var t=ls();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=lc.bind(null,R,!0,n),n.dispatch=t,[e,t]},useMemoCache:ms,useCacheRefresh:function(){return ls().memoizedState=ac.bind(null,R)},useEffectEvent:function(e){var t=ls(),n={impl:e};return t.memoizedState=n,function(){if(q&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},hc={readContext:La,use:ps,useCallback:Xs,useContext:La,useEffect:Ws,useImperativeHandle:B,useInsertionEffect:qs,useLayoutEffect:Js,useMemo:Zs,useReducer:gs,useRef:Bs,useState:function(){return gs(hs)},useDebugValue:V,useDeferredValue:function(e,t){return H(us(),z.memoizedState,e,t)},useTransition:function(){var e=gs(hs)[0],t=us().memoizedState;return[typeof e==`boolean`?e:fs(e),t]},useSyncExternalStore:ys,useId:rc,useHostTransitionStatus:nc,useFormState:Fs,useActionState:Fs,useOptimistic:function(e,t){return Es(us(),z,e,t)},useMemoCache:ms,useCacheRefresh:ic,useEffectEvent:Ks},gc={readContext:La,use:ps,useCallback:Xs,useContext:La,useEffect:Ws,useImperativeHandle:B,useInsertionEffect:qs,useLayoutEffect:Js,useMemo:Zs,useReducer:vs,useRef:Bs,useState:function(){return vs(hs)},useDebugValue:V,useDeferredValue:function(e,t){var n=us();return z===null?Qs(n,e,t):H(n,z.memoizedState,e,t)},useTransition:function(){var e=vs(hs)[0],t=us().memoizedState;return[typeof e==`boolean`?e:fs(e),t]},useSyncExternalStore:ys,useId:rc,useHostTransitionStatus:nc,useFormState:Rs,useActionState:Rs,useOptimistic:function(e,t){var n=us();return z===null?(n.baseState=e,[e,n.queue.dispatch]):Es(n,z,e,t)},useMemoCache:ms,useCacheRefresh:ic,useEffectEvent:Ks};function _c(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:S({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var vc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=jd(),i=Eo(r);i.payload=t,n!=null&&(i.callback=n),t=M(e,i,r),t!==null&&(Pd(t,e,r),Do(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=jd(),i=Eo(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=M(e,i,r),t!==null&&(Pd(t,e,r),Do(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=jd(),r=Eo(n);r.tag=2,t!=null&&(r.callback=t),t=M(e,r,n),t!==null&&(Pd(t,e,n),Do(t,e,n))}};function G(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!ti(n,r)||!ti(i,a):!0}function yc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&vc.enqueueReplaceState(t,t.state,null)}function bc(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=S({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function xc(e){Mi(e)}function Sc(e){console.error(e)}function Cc(e){Mi(e)}function wc(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Tc(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Ec(e,t,n){return n=Eo(n),n.tag=3,n.payload={element:null},n.callback=function(){wc(e,t)},n}function Dc(e){return e=Eo(e),e.tag=3,e}function Oc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Tc(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Tc(t,n,r),typeof i!=`function`&&(vd===null?vd=new Set([this]):vd.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function kc(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&Pa(t,n,a,!0),n=Lo.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Ro===null?Kd():n.alternate===null&&ad===0&&(ad=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===lo?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),mf(e,r,a)),!1;case 22:return n.flags|=65536,r===lo?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),mf(e,r,a)),!1}throw Error(i(435,n.tag))}return mf(e,r,a),Kd(),!1}if(O)return t=Lo.current,t===null?(r!==ya&&(t=Error(i(423),{cause:r}),Ea(ea(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=ea(r,n),a=Ec(e.stateNode,r,a),Oo(e,a),ad!==4&&(ad=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==ya&&(e=Error(i(422),{cause:r}),Ea(ea(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=ea(o,n),dd===null?dd=[o]:dd.push(o),ad!==4&&(ad=2),t===null)return!0;r=ea(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Ec(n.stateNode,r,e),Oo(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(vd===null||!vd.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=Dc(a),Oc(a,e,n,r),Oo(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Ac=Error(i(461)),jc=!1;function Mc(e,t,n,r){t.child=e===null?wo(t,null,n,r):Co(t,e.child,n,r)}function Nc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return Ia(t),r=ns(e,t,n,o,a,i),s=os(),e!==null&&!jc?(ss(e,t,i),sl(e,t,i)):(O&&s&&fa(t),t.flags|=1,Mc(e,t,r,i),t.child)}function Pc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Gi(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Fc(e,t,a,r,i)):(e=Ji(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!cl(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?ti:n,n(o,r)&&e.ref===t.ref)return sl(e,t,i)}return t.flags|=1,e=Ki(a,r),e.ref=t.ref,e.return=t,t.child=e}function Fc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(ti(a,r)&&e.ref===t.ref){if(jc=!1,t.pendingProps=r=a,cl(e,i))e.flags&131072&&(jc=!0);else return t.lanes=e.lanes,sl(e,t,i)}}return Uc(e,t,n,r,i)}function Ic(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return Rc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&k(t,a===null?null:a.cachePool),a===null?Fo():Po(t,a),Bo(t);else return r=t.lanes=536870912,Rc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&k(t,null),Fo(),I()):(k(t,a.cachePool),Po(t,a),I(),t.memoizedState=null);return Mc(e,t,i,n),t.child}function Lc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Rc(e,t,n,r,i){var a=io();return a=a===null?null:{parent:Ua._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&k(t,null),Fo(),Bo(t),e!==null&&Pa(e,t,r,!0),t.childLanes=i,null}function zc(e,t){return t=Qc({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Bc(e,t,n){return Co(t,e.child,null,n),e=zc(t,t.pendingProps),e.flags|=2,L(t),t.memoizedState=null,e}function Vc(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(O){if(r.mode===`hidden`)return e=zc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Lc(null,e);if(zo(t),(e=ga)?(e=am(e,va),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:sa===null?null:{id:ca,overflow:la},retryLane:536870912,hydrationErrors:null},n=Zi(e),n.return=t,t.child=n,ha=t,ga=null)):e=null,e===null)throw ba(t);return t.lanes=536870912,null}return zc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(zo(t),a){if(t.flags&256)t.flags&=-257,t=Bc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(jc||Pa(e,t,n,!1),a=(n&e.childLanes)!==0,jc||a){if(P.current===null){if(r=$u,r!==null&&(s=At(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,zi(e,s),Pd(r,e,s),Ac;Kd()}t=Bc(e,t,n)}else e=o.treeContext,ga=lm(s.nextSibling),ha=t,O=!0,_a=null,va=!1,e!==null&&ma(t,e),t=zc(t,r),t.flags|=0x8001000;return t}return e=Ki(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Hc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Uc(e,t,n,r,i){return Ia(t),n=ns(e,t,n,r,void 0,i),r=os(),e!==null&&!jc?(ss(e,t,i),sl(e,t,i)):(O&&r&&fa(t),t.flags|=1,Mc(e,t,n,i),t.child)}function Wc(e,t,n,r,i,a){return Ia(t),t.updateQueue=null,n=is(t,r,n,i),rs(e),r=os(),e!==null&&!jc?(ss(e,t,a),sl(e,t,a)):(O&&r&&fa(t),t.flags|=1,Mc(e,t,n,a),t.child)}function Gc(e,t,n,r,i){if(Ia(t),t.stateNode===null){var a=Hi,o=n.contextType;typeof o==`object`&&o&&(a=La(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=vc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},To(t),o=n.contextType,a.context=typeof o==`object`&&o?La(o):Hi,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(_c(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&vc.enqueueReplaceState(a,a.state,null),jo(t,r,a,i),Ao(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=bc(n,s);a.props=c;var l=a.context,u=n.contextType;o=Hi,typeof u==`object`&&u&&(o=La(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&yc(t,a,r,o),A=!1;var f=t.memoizedState;a.state=f,jo(t,r,a,i),Ao(),l=t.memoizedState,s||f!==l||A?(typeof d==`function`&&(_c(t,n,d,r),l=t.memoizedState),(c=A||G(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,j(e,t),o=t.memoizedProps,u=bc(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=Hi,typeof l==`object`&&l&&(c=La(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&yc(t,a,r,c),A=!1,f=t.memoizedState,a.state=f,jo(t,r,a,i),Ao();var p=t.memoizedState;o!==d||f!==p||A||e!==null&&e.dependencies!==null&&Fa(e.dependencies)?(typeof s==`function`&&(_c(t,n,s,r),p=t.memoizedState),(u=A||G(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Fa(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,Hc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=Co(t,e.child,null,i),t.child=Co(t,null,n,i)):Mc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=sl(e,t,i),e}function Kc(e,t,n,r){return wa(),t.flags|=256,Mc(e,t,n,r),t.child}var qc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Jc(e){return{baseLanes:e,cachePool:ao()}}function Yc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=ld),e}function Xc(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(Vo.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(O){if(i?F(t):I(),(e=ga)?(e=am(e,va),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:sa===null?null:{id:ca,overflow:la},retryLane:536870912,hydrationErrors:null},n=Zi(e),n.return=t,t.child=n,ha=t,ga=null)):e=null,e===null)throw ba(t);return t.lanes=sm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(I(),i=t.mode,a=Qc({mode:`hidden`,children:a},i),r=Yi(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=Jc(n),r.childLanes=Yc(e,o,n),t.memoizedState=qc,Lc(null,r)):(F(t),Zc(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return el(e,t,a,o,r,c,s,n)}return i?(I(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Ki(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=Yi(i,a,n,null),i.flags|=2):i=Ki(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,Lc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=Jc(n):(a=i.cachePool,a===null?a=ao():(s=Ua._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=Yc(e,o,n),t.memoizedState=qc,Lc(e.child,r)):(F(t),n=e.child,e=n.sibling,n=Ki(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function Zc(e,t){return t=Qc({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function Qc(e,t){return e=Wi(22,e,null,t),e.lanes=0,e}function $c(e,t,n){return Co(t,e.child,null,n),e=Zc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function el(e,t,n,r,a,o,s,c){if(n)return t.flags&256?(F(t),t.flags&=-257,$c(e,t,c)):t.memoizedState===null?(I(),o=a.fallback,s=t.mode,a=Qc({mode:`visible`,children:a.children},s),o=Yi(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,Co(t,e.child,null,c),a=t.child,a.memoizedState=Jc(c),a.childLanes=Yc(e,r,c),t.memoizedState=qc,Lc(null,a)):(I(),t.child=e.child,t.flags|=128,null);if(F(t),sm(o)){if(r=o.nextSibling&&o.nextSibling.dataset)var l=r.dgst;return r=l,r!==``&&(a=Error(i(419)),a.stack=``,a.digest=r,Ea({value:a,source:null,stack:null})),$c(e,t,c)}if(jc||Pa(e,t,c,!1),r=(c&e.childLanes)!==0,jc||r){if(P.current!==null)return $c(e,t,c);if(r=$u,r!==null&&(a=At(r,c),a!==0&&a!==s.retryLane))throw s.retryLane=a,zi(e,a),Pd(r,e,a),Ac;return om(o)||Kd(),$c(e,t,c)}return om(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,ga=lm(o.nextSibling),ha=t,O=!0,_a=null,va=!1,e!==null&&ma(t,e),t=Zc(t,a.children),t.flags|=0x8001000,t)}function tl(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Ma(e.return,t,n)}function nl(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Wo(n)===null&&(t=e),e=e.sibling}return t}function rl(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function il(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function al(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=Vo.current;if(t.flags&128)return Ho(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,Ho(t,o),i===`backwards`&&e!==null?(il(e),Mc(e,t,r,n),il(e)):Mc(e,t,r,n),r=O?ia:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&tl(e,n,t);else if(e.tag===19)tl(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=nl(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,il(t)),rl(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Wo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}rl(t,!0,n,null,a,r);break;case`together`:rl(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=nl(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),rl(t,!1,i,n,a,r)}return t.child}function ol(e,t,n){var r=t.pendingProps;return Aa(t,t.type,r.value),Mc(e,t,r.children,n),t.child}function sl(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),od|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(Pa(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=Ki(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Ki(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function cl(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&Fa(e)))}function ll(e,t,n){switch(t.tag){case 3:Re(t,t.stateNode.containerInfo),Aa(t,Ua,e.memoizedState.cache),wa();break;case 27:case 5:Be(t);break;case 4:Re(t,t.stateNode.containerInfo);break;case 10:Aa(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,zo(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return F(t),t.flags|=128,null;r=Pa(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?Xc(e,t,n):(F(t),e=sl(e,t,n),e===null?null:e.sibling)}F(t);break;case 19:if(t.flags&128)return al(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(Pa(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return al(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Ho(t,Vo.current),r)break;return null;case 22:return t.lanes=0,Ic(e,t,n,t.pendingProps);case 24:Aa(t,Ua,e.memoizedState.cache)}return sl(e,t,n)}function ul(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)jc=!0;else{if(!cl(e,n)&&!(t.flags&128))return jc=!1,ll(e,t,n);jc=!!(e.flags&131072)}}else jc=!1,O&&t.flags&1048576&&da(t,ia,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=po(t.elementType),t.type=e,typeof e==`function`)Gi(e)?(r=bc(e,r),t.tag=1,t=Gc(null,t,e,r,n)):(t.tag=0,t=Uc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===pe){t.tag=11,t=Nc(null,t,e,r,n);break e}if(a===ge){t.tag=14,t=Pc(null,t,e,r,n);break e}if(a===fe){t.tag=10,t.type=e,t=ol(null,t,n);break e}}throw t=Ee(e)||e,Error(i(306,t,``))}}return t;case 0:return Uc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=bc(r,t.pendingProps),Gc(e,t,r,a,n);case 3:e:{if(Re(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,j(e,t),jo(t,r,null,n);var s=t.memoizedState;if(r=s.cache,Aa(t,Ua,r),r!==o.cache&&Na(t,[Ua],n,!0),Ao(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=Kc(e,t,r,n);break e}if(r!==a){a=ea(Error(i(424)),t),Ea(a),t=Kc(e,t,r,n);break e}for(e=t.stateNode.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,ga=lm(e.firstChild),ha=t,O=!0,_a=null,va=!0,n=wo(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(wa(),r===a){t=sl(e,t,n);break e}Mc(e,t,r,n)}t=t.child}return t;case 26:return Hc(e,t),e===null?(n=Nm(t.type,null,t.pendingProps,null))?t.memoizedState=n:O||(t.stateNode=fp(t.type,t.pendingProps,Ie.current,t)):t.memoizedState=Nm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Be(t),e===null&&O&&(r=t.stateNode=hm(t.type,t.pendingProps,Ie.current),ha=t,va=!0,a=ga,Sp(t.type)?(um=a,ga=lm(r.firstChild)):ga=a),Mc(e,t,t.pendingProps.children,n),Hc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&O&&((a=r=ga)&&(r=rm(r,t.type,t.pendingProps,va),r===null?a=!1:(t.stateNode=r,ha=t,ga=lm(r.firstChild),va=!1,a=!0)),a||ba(t)),Be(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,pp(a,o)?r=null:s!==null&&pp(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=ns(e,t,as,null,null,n),sh._currentValue=a),Hc(e,t),Mc(e,t,r,n),t.child;case 6:return e===null&&O&&((e=n=ga)&&(n=im(n,t.pendingProps,va),n===null?e=!1:(t.stateNode=n,ha=t,ga=null,e=!0)),e||ba(t)),null;case 13:return Xc(e,t,n);case 4:return Re(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Co(t,null,r,n):Mc(e,t,r,n),t.child;case 11:return Nc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,Hc(e,t),Mc(e,t,r,n),t.child;case 8:case 12:return Mc(e,t,t.pendingProps.children,n),t.child;case 10:return ol(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,Ia(t),a=La(a),r=r(a),t.flags|=1,Mc(e,t,r,n),t.child;case 14:return Pc(e,t,t.type,t.pendingProps,n);case 15:return Fc(e,t,t.type,t.pendingProps,n);case 19:return al(e,t,n);case 31:return Vc(e,t,n);case 22:return Ic(e,t,n,t.pendingProps);case 24:return Ia(t),r=La(Ua),e===null?(a=io(),a===null&&(a=$u,o=Wa(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},To(t),Aa(t,Ua,a)):((e.lanes&n)!==0&&(j(e,t),jo(t,null,null,n),Ao()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,Aa(t,Ua,r),r!==a.cache&&Na(t,[Ua],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Aa(t,Ua,r))),Mc(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:O&&fa(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:Hc(e,t),Mc(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function dl(e){e.flags|=4}function fl(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Jm(t,r):Jm(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Ud())e.flags|=8192;else throw mo=lo,so}}else e.flags&=-16777217}function pl(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Ym(t)){if(Ud())e.flags|=8192;else throw mo=lo,so}}function ml(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:wt(),e.lanes|=t,ud|=t)}function hl(e,t){if(!O)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function gl(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function _l(e,t,n){var r=t.pendingProps;switch(pa(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return gl(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),ja(Ua),ze(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Ca(t)?dl(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Ta())),gl(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(dl(t),o===null?(gl(t),fl(t,a,null,r,n)):(gl(t),pl(t,o))):o?o===e.memoizedState?(gl(t),t.flags&=-16777217):(dl(t),gl(t),pl(t,o)):(e=e.memoizedProps,e!==r&&dl(t),gl(t),fl(t,a,e,r,n)),null;case 27:if(Ve(t),n=Ie.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&dl(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return gl(t),t.subtreeFlags&=-33554433,null}e=Pe.current,Ca(t)?xa(t,e):(e=hm(a,r,n),t.stateNode=e,dl(t))}return gl(t),t.subtreeFlags&=-33554433,null;case 5:if(Ve(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&dl(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return gl(t),t.subtreeFlags&=-33554433,null}if(o=Pe.current,Ca(t))xa(t,o);else{var s=lp(Ie.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[It]=t,o[Lt]=r;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}switch(t.stateNode=o,np(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&dl(t)}}return gl(t),t.subtreeFlags&=-33554433,fl(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&dl(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=Ie.current,Ca(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=ha,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[It]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||ep(e.nodeValue,n)),e||ba(t,!0)}else e=lp(e).createTextNode(r),e[It]=t,t.stateNode=e}return gl(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=Ca(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[It]=t}else wa(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;gl(t),e=!1}else n=Ta(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(L(t),t):(L(t),null);if(t.flags&128)throw Error(i(558))}return gl(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=Ca(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[It]=t}else wa(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;gl(t),a=!1}else a=Ta(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(L(t),t):(L(t),null)}return L(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),ml(t,t.updateQueue),gl(t),null);case 4:return ze(),e===null&&Wf(t.stateNode.containerInfo),t.flags|=67108864,gl(t),null;case 10:return ja(t.type),gl(t),null;case 19:if(Uo(t),r=t.memoizedState,r===null)return gl(t),null;if(a=!!(t.flags&128),o=r.rendering,o===null){if(a)hl(r,!1);else{if(ad!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=Wo(e),o!==null){for(t.flags|=128,hl(r,!1),e=o.updateQueue,t.updateQueue=e,ml(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)qi(n,e),n=n.sibling;return Ho(t,Vo.current&1|2),O&&ua(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&et()>gd&&(t.flags|=128,a=!0,hl(r,!1),t.lanes=4194304)}}else{if(!a){if(e=Wo(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,ml(t,e),hl(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!O)return gl(t),null}else 2*et()-r.renderingStartTime>gd&&n!==536870912&&(t.flags|=128,a=!0,hl(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=et(),e.sibling=null,o=Vo.current,o=a?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||O?Ho(t,o):(n=o,Ne(Lo,t),Ne(Vo,n),Ro===null&&(Ro=t)),O&&ua(t,r.treeForkCount),e}return gl(t),null;case 22:case 23:return L(t),Io(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(gl(t),t.subtreeFlags&6&&(t.flags|=8192)):gl(t),n=t.updateQueue,n!==null&&ml(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&Me(ro),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),ja(Ua),gl(t),null;case 25:return null;case 30:return t.flags|=33554432,gl(t),null}throw Error(i(156,t.tag))}function vl(e,t){switch(pa(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ja(Ua),ze(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Ve(t),null;case 31:if(t.memoizedState!==null){if(L(t),t.alternate===null)throw Error(i(340));wa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(L(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));wa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Uo(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return ze(),null;case 10:return ja(t.type),null;case 22:case 23:return L(t),Io(),e!==null&&Me(ro),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return ja(Ua),null;default:return null}}function yl(e,t){switch(pa(t),t.tag){case 3:ja(Ua),ze();break;case 26:case 27:case 5:Ve(t);break;case 4:ze();break;case 31:t.memoizedState!==null&&L(t);break;case 13:L(t);break;case 19:Uo(t);break;case 10:ja(t.type);break;case 22:case 23:L(t),Io(),e!==null&&Me(ro);break;case 24:ja(Ua)}}function bl(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function xl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function Sl(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Mo(t,n)}catch(t){Z(e,e.return,t)}}}function Cl(e,t,n){n.props=bc(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function wl(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=ki(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Pp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Fp(e);h(e.child,!1,Qp,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function Tl(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function El(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)em(e.stateNode,t[n])}function Dl(e){for(var t=e.return;t!==null&&(Al(t)&&em(e.stateNode,t.stateNode),!kl(t));)t=t.return}function Ol(e){for(var t=e.return;t!==null&&(Al(t)&&tm(e.stateNode,t.stateNode),!kl(t));)t=t.return}function kl(e){return e.tag===5||e.tag===3||e.tag===27}function Al(e){return e&&e.tag===7&&e.stateNode!==null}function jl(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Ml(e,t,n){try{var r=e.stateNode;ip(r,e.type,n,t),r[Lt]=t}catch(t){Z(e,e.return,t)}}function Nl(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Sp(e.type)||e.tag===4}function Pl(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Nl(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Sp(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Fl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Mn)),El(e,r),T=!0;else if(i!==4&&(i===27&&(El(e,r),r=null,Sp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Fl(e,t,n,r),e=e.sibling;e!==null;)Fl(e,t,n,r),e=e.sibling}function Il(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),El(e,r),T=!0;else if(i!==4&&(i===27&&(El(e,r),r=null,Sp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Il(e,t,n,r),e=e.sibling;e!==null;)Il(e,t,n,r),e=e.sibling}function Ll(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);np(t,r,n),t[It]=e,t[Lt]=n}catch(t){Z(e,e.return,t)}}var Rl=!1,zl=null;function Bl(e){(e.tag===30||e.subtreeFlags&33554432)&&(Rl=!0)}var Vl=null;function Hl(){var e=Vl;return Vl=null,e}var Ul=0;function Wl(e,t,n,r,i){return Ul=0,Gl(e.child,t,n,r,i)}function Gl(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=Op(o);r.push(s),s.view&&(a=!0)}else a||Op(o).view&&(a=!0);Rl=!0,Tp(o,Ul===0?t:t+`_`+Ul,n),Ul++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||Gl(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function Kl(e,t){for(;e!==null;)e.tag===5?Ep(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||Kl(e.child,t),e=e.sibling}function ql(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(ql(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(i(544));var n=t.name;t=ji(t.default,t.share),t!==`none`&&(Wl(e,n,t,null,!1)||Kl(e.child,!1))}e=e.sibling}}function Jl(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=ki(r,n),a=ji(r.default,n.paired?r.share:r.enter);a===`none`?ql(e):Wl(e,i,a,null,!1)?(ql(e),n.paired||t||Nd(e,r.onEnter)):Kl(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Jl(e,t),e=e.sibling;else ql(e)}function Yl(e){if(zl!==null&&zl.size!==0){var t=zl;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=ji(n.default,n.share);if(a!==`none`&&(Wl(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Nd(e,n.onShare)):Kl(e.child,!1)),t.delete(r),t.size===0)break}}}Yl(e)}e=e.sibling}}}function Xl(e){if(e.tag===30){var t=e.memoizedProps,n=ki(t,e.stateNode),r=zl===null?void 0:zl.get(n),i=ji(t.default,r===void 0?t.exit:t.share);i!==`none`&&(Wl(e,n,i,null,!1)?r===void 0?Nd(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,zl.delete(n),Nd(e,t.onShare)):Kl(e.child,!1)),zl!==null&&Yl(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Xl(e),e=e.sibling;else zl!==null&&Yl(e)}function Zl(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=ki(t,e.stateNode);t=ji(t.default,t.update),e.flags&=-5,t!==`none`&&Wl(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&Zl(e);e=e.sibling}}function Ql(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,Kl(e.child,!1))}Ql(e)}e=e.sibling}}function $l(e){if(e.tag===30)e.stateNode.paired=null,Kl(e.child,!1),Ql(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)$l(e),e=e.sibling;else Ql(e)}function eu(e){for(e=e.child;e!==null;)e.tag===30?Kl(e.child,!1):e.subtreeFlags&33554432&&eu(e),e=e.sibling}function tu(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&Ul<a.length){var l=a[Ul],u=Op(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Tp(c,Ul===0?n:n+`_`+Ul,i),s&&e.flags&4||(Vl===null&&(Vl=[]),Vl.push(c,Ul===0?r:r+`_`+Ul,t.memoizedProps)),Ul++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:tu(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function nu(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=ki(n,r),a=ji(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(kp)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;Ul=0,i=tu(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Nd(e,n.onUpdate))}else e.subtreeFlags&33554432&&nu(e,t);e=e.sibling}}var ru=!1,K=!1,iu=!1,au=!1,ou=typeof WeakSet==`function`?WeakSet:Set,su=null,cu=!1,lu=!1,uu=!1,du=!1;function fu(e,t,n){if(e=e.containerInfo,sp=gh,e=oi(e),si(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(cp={focusedElem:e,selectionRange:r},gh=!1,n=(n&335544064)===n,su=t,t=n?9270:1024;su!==null;){if(e=su,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&Xl(r[a]);if(e.alternate===null&&e.flags&2)n&&Bl(e),pu(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&Xl(r),pu(n);continue}if(r!==null&&r.memoizedState!==null){n&&Bl(e),pu(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,su=r):(n&&Zl(e),pu(n))}}zl=null}function pu(e){for(;su!==null;){var t=su,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=bc(t.type,a);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(a&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)nm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:nm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=ki(r.memoizedProps,r.stateNode),a=t.memoizedProps,a=ji(a.default,a.update),a!==`none`&&Wl(r,n,a,r.memoizedState=[],!0));break;default:if(a&1024)throw Error(i(163))}if(r=t.sibling,r!==null){r.return=t.return,su=r;break}su=t.return}}function mu(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Pu(e,n),r&4&&bl(5,n);break;case 1:if(Pu(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=bc(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&Sl(n),r&512&&wl(n,n.return);break;case 3:if(Pu(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{Mo(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&Ll(n);case 26:case 5:Pu(e,n),t===null&&r&4&&jl(n),r&512&&wl(n,n.return);break;case 12:Pu(e,n);break;case 31:Pu(e,n),r&4&&Cu(e,n);break;case 13:Pu(e,n),r&4&&wu(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=_f.bind(null,n),cm(e,n))));break;case 22:if(r=n.memoizedState!==null||ru,!r){var a=t!==null&&t.memoizedState!==null||K;t=ru,i=K,ru=r,(K=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),Iu(e,n,r)):Pu(e,n),ru=t,K=i}break;case 30:Pu(e,n),r&512&&wl(n,n.return);break;case 7:r&512&&wl(n,n.return);default:Pu(e,n)}}function hu(e,t){for(e=e.child;e!==null;)gu(e,t),e=e.sibling}function gu(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}_u(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,T=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?wp(s,!0):wp(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&hu(e,t);break;default:hu(e,t)}}function _u(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:gu(n,r);break e;case 22:n.memoizedState===null&&_u(n,r);break e;default:_u(n,r)}}e=e.sibling}}function vu(e){var t=e.alternate;t!==null&&(e.alternate=null,vu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Gt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var yu=null,bu=!1;function xu(e,t,n){for(n=n.child;n!==null;)Su(e,t,n),n=n.sibling}function Su(e,t,n){if(ut&&typeof ut.onCommitFiberUnmount==`function`)try{ut.onCommitFiberUnmount(lt,n)}catch{}switch(n.tag){case 26:K||Tl(n,t),xu(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!K&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:K||Tl(n,t),Ol(n);var r=yu,i=bu;Sp(n.type)&&(yu=n.stateNode,bu=!1),xu(e,t,n),gm(n.stateNode,n.type,n.memoizedProps),yu=r,bu=i;break;case 5:K||Tl(n,t),Ol(n);case 6:if(n.tag===6&&Ol(n),r=yu,i=bu,yu=null,xu(e,t,n),yu=r,bu=i,yu!==null){if(bu)try{(yu.nodeType===9?yu.body:yu.nodeName===`HTML`?yu.ownerDocument.body:yu).removeChild(n.stateNode),T=!0}catch(e){Z(n,t,e)}else try{yu.removeChild(n.stateNode),T=!0}catch(e){Z(n,t,e)}}break;case 18:yu!==null&&(bu?(e=yu,Cp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Hh(e)):Cp(yu,n.stateNode));break;case 4:r=yu,i=bu,yu=n.stateNode.containerInfo,bu=!0,xu(e,t,n),yu=r,bu=i;break;case 0:case 11:case 14:case 15:xl(2,n,t),K||xl(4,n,t),xu(e,t,n);break;case 1:K||(Tl(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Cl(n,t,r)),xu(e,t,n);break;case 21:xu(e,t,n);break;case 22:K=(r=K)||n.memoizedState!==null,xu(e,t,n),K=r;break;case 30:Tl(n,t),xu(e,t,n);break;case 7:K||Tl(n,t),xu(e,t,n);break;default:xu(e,t,n)}}function Cu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hh(e)}catch(e){Z(t,t.return,e)}}}function wu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hh(e)}catch(e){Z(t,t.return,e)}}function Tu(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new ou),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new ou),t;default:throw Error(i(435,e.tag))}}function Eu(e,t){var n=Tu(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=vf.bind(null,e,t);t.then(r,r)}})}function Du(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],s=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(Sp(l.type)){yu=l.stateNode,bu=!1;break e}break;case 5:yu=l.stateNode,bu=!1;break e;case 3:case 4:yu=l.stateNode.containerInfo,bu=!0;break e}l=l.return}if(yu===null)throw Error(i(160));Su(s,c,o),yu=null,bu=!1,s=o.alternate,s!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)ku(t,e,n),t=t.sibling}var Ou=null;function ku(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}Du(t,e,n),Au(e),a&4&&(xl(3,e,e.return),bl(3,e),xl(5,e,e.return));break;case 1:Du(t,e,n),Au(e),a&512&&(K||r===null||Tl(r,r.return)),a&64&&ru&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(o=Ou,Du(t,e,n),Au(e),a&512&&(K||r===null||Tl(r,r.return)),a&4){if(a=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(ru)e.stateNode=fp(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;t:switch(t){case`title`:r=a.getElementsByTagName(`title`)[0],(!r||r[Ut]||r[It]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector(`head > title`))),np(r,t,n),r[It]=e,Xt(r),t=r;break e;case`link`:if(o=Gm(`link`,`href`,a).get(t+(n.href||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break t}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;case`meta`:if(o=Gm(`meta`,`content`,a).get(t+(n.content||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break t}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;default:throw Error(i(468,t))}r[It]=e,Xt(r),t=r}e.stateNode=t}}else ru||Km(o,e.type,e.stateNode)}else e.stateNode=Bm(o,n,e.memoizedProps)}else a===n?n===null&&e.stateNode!==null&&Ml(e,e.memoizedProps,r.memoizedProps):(a===null?(t=r.stateNode,t===null||K||t.parentNode.removeChild(t)):a.count--,n===null?ru||Km(o,e.type,e.stateNode):Bm(o,n,e.memoizedProps))}break;case 27:Du(t,e,n),Au(e),a&512&&(K||r===null||Tl(r,r.return)),r!==null&&a&4&&Ml(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=iu,iu=!1,Du(t,e,n),iu=o,Au(e),a&512&&(K||r===null||Tl(r,r.return)),e.flags&32){t=e.stateNode;try{wn(t,``),T=!0}catch(t){Z(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,Ml(e,t,r===null?t:r.memoizedProps)),a&1024&&(au=!0);break;case 6:if(Du(t,e,n),Au(e),a&4){if(e.stateNode===null)throw Error(i(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,T=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(T=!1,Wm=null,o=Ou,Ou=bm(t.containerInfo),Du(t,e,n),Ou=o,Au(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{Hh(t.containerInfo)}catch(t){Z(e,e.return,t)}au&&(au=!1,ju(e)),T=!1;break;case 4:a=iu,iu=ru,r=sn(),o=Ou,Ou=bm(e.stateNode.containerInfo),Du(t,e,n),Au(e),Ou=o,T&&lu&&(uu=!0),T=r,iu=a;break;case 12:Du(t,e,n),Au(e);break;case 31:Du(t,e,n),Au(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Eu(e,t)));break;case 13:Du(t,e,n),Au(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(md=et()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Eu(e,t)));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=ru,l=K,u=iu;ru=c||o,iu=u||o,K=l||s,Du(t,e,n),K=l,iu=u,ru=c,Au(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||ru||K||(t=s||K,n=ru,r=K,ru=o||ru,K=t,Fu(e,2),ru=n,K=r),!o&&iu||hu(e,o)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Eu(e,n))));break;case 19:Du(t,e,n),Au(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Eu(e,t)));break;case 30:a&512&&(K||r===null||Tl(r,r.return)),a=sn(),o=lu,s=(n&335544064)===n,c=e.memoizedProps,lu=s&&ji(c.default,c.update)!==`none`,Du(t,e,n),Au(e),s&&r!==null&&T&&(e.flags|=4),lu=o,T=a;break;case 21:break;case 7:a&512&&(K||r===null||Tl(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Du(t,e,n),Au(e)}}function Au(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Nl(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(Al(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(kl(a))break;a=a.return}var s=r;if(n==null)throw Error(i(160));switch(n.tag){case 27:var c=n.stateNode;Il(e,Pl(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(wn(l,``),n.flags&=-33),Il(e,Pl(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;Fl(e,Pl(e),u,s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function ju(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;ju(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,gh=!0,t.reset(),gh=!1),e=e.sibling}}function Mu(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Nu(t,e),t=t.sibling;else nu(t,!1)}function Nu(e,t){var n=e.alternate;if(n===null)Jl(e,!1);else switch(e.tag){case 3:if(du=cu=!1,Hl(),Mu(t,e),!cu&&!uu){if(e=Vl,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Ep(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),du=!0}Vl=null;break;case 5:Mu(t,e);break;case 4:r=cu,cu=!1,Mu(t,e),cu&&(uu=!0),cu=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Mu(t,e):Jl(e,!1));break;case 30:r=cu,i=Hl(),cu=!1,Mu(t,e),cu&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=ki(a,o),o=ki(n.memoizedProps,o);var s=ji(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Ul=0,t=tu(e,n,t,o,s,a,!0),Ul!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Nd(e,e.memoizedProps.onUpdate),Vl=i):i!==null&&(i.push.apply(i,Vl),Vl=i),cu=e.flags&32?!0:r;break;default:Mu(t,e)}}function Pu(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)mu(e,t.alternate,t),t=t.sibling}function Fu(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:xl(4,n,n.return),Fu(n,r);break;case 1:Tl(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&Cl(n,n.return,i),Fu(n,r);break;case 27:r&2&&gm(n.stateNode,n.type,n.memoizedProps);case 5:Tl(n,n.return),n.tag!==5&&n.tag!==27||Ol(n),Fu(n,r);break;case 6:Ol(n);break;case 26:Tl(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||K||i.parentNode.removeChild(i),Fu(n,r);break;case 22:n.memoizedState===null&&Fu(n,r);break;case 30:Tl(n,n.return),Fu(n,r);break;case 7:Tl(n,n.return);default:Fu(n,r)}e=e.sibling}}function Iu(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:Iu(i,a,n),bl(4,a);break;case 1:if(Iu(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)N(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&Sl(a),wl(a,a.return);break;case 27:n&2&&Ll(a);case 5:a.tag!==5&&a.tag!==27||Dl(a),Iu(i,a,n),s&&r===null&&o&4&&jl(a),wl(a,a.return);break;case 6:Dl(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||ru||Km(bm(c.ownerDocument),a.type,c),Iu(i,a,n),s&&r===null&&o&4&&jl(a),wl(a,a.return);break;case 12:Iu(i,a,n);break;case 31:Iu(i,a,n),s&&o&4&&Cu(i,a);break;case 13:Iu(i,a,n),s&&o&4&&wu(i,a);break;case 22:a.memoizedState===null&&Iu(i,a,n),wl(a,a.return);break;case 30:Iu(i,a,n),wl(a,a.return);break;case 7:wl(a,a.return);default:Iu(i,a,n)}t=t.sibling}}function Lu(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Ga(n))}function Ru(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Ga(e))}function zu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Bu(e,t,n,r),t=t.sibling;else i&&eu(t)}function Bu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&$l(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:zu(e,t,n,r),a&2048&&bl(9,t);break;case 1:zu(e,t,n,r);break;case 3:zu(e,t,n,r),i&&du&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&Ga(a)));break;case 12:if(a&2048){zu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else zu(e,t,n,r);break;case 31:case 13:zu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&$l(t),o._visibility&2?zu(e,t,n,r):(o._visibility|=2,Vu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&$l(s),o._visibility&2?zu(e,t,n,r):Hu(e,t)),a&2048&&Lu(s,t);break;case 24:zu(e,t,n,r),a&2048&&Ru(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(Kl(a.child,!0),Kl(t.child,!0))),zu(e,t,n,r);break;default:zu(e,t,n,r)}}function Vu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Vu(a,o,s,c,i),bl(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Vu(a,o,s,c,i)):u._visibility&2?Vu(a,o,s,c,i):Hu(a,o),i&&l&2048&&Lu(o.alternate,o);break;case 24:Vu(a,o,s,c,i),i&&l&2048&&Ru(o.alternate,o);break;default:Vu(a,o,s,c,i)}t=t.sibling}}function Hu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Hu(n,r),i&2048&&Lu(r.alternate,r);break;case 24:Hu(n,r),i&2048&&Ru(r.alternate,r);break;default:Hu(n,r)}t=t.sibling}}var Uu=8192;function Wu(e,t,n){if(e.subtreeFlags&Uu)for(e=e.child;e!==null;)Gu(e,t,n),e=e.sibling}function Gu(e,t,n){switch(e.tag){case 26:Wu(e,t,n),e.flags&Uu&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Zm(n,e)):Qm(n,Ou,e.memoizedState,e.memoizedProps));break;case 5:Wu(e,t,n),e.flags&Uu&&(e=e.stateNode,(t&335544128)===t&&Zm(n,e));break;case 3:case 4:var r=Ou;Ou=bm(e.stateNode.containerInfo),Wu(e,t,n),Ou=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Uu,Uu=16777216,Wu(e,t,n),Uu=r):Wu(e,t,n));break;case 30:if((e.flags&Uu)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,zl===null&&(zl=new Map),zl.set(r,i)}Wu(e,t,n);break;default:Wu(e,t,n)}}function Ku(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function qu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];su=r,Xu(r,e)}Ku(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Ju(e),e=e.sibling}function Ju(e){switch(e.tag){case 0:case 11:case 15:qu(e),e.flags&2048&&xl(9,e,e.return);break;case 3:case 12:qu(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Yu(e)):qu(e);break;default:qu(e)}}function Yu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];su=r,Xu(r,e)}Ku(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:xl(8,t,t.return),Yu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Yu(t));break;default:Yu(t)}e=e.sibling}}function Xu(e,t){for(;su!==null;){var n=su;switch(n.tag){case 0:case 11:case 15:xl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Ga(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,su=r;else for(n=e;su!==null;){r=su;var i=r.sibling,a=r.return;if(vu(r),r===n){su=null;break}if(i!==null){i.return=a,su=i;break}su=a}}}var Zu={getCacheForType:function(e){var t=La(Ua),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return La(Ua).controller.signal}},Qu=typeof WeakMap==`function`?WeakMap:Map,q=0,$u=null,J=null,Y=0,X=0,ed=null,td=!1,nd=!1,rd=!1,id=0,ad=0,od=0,sd=0,cd=0,ld=0,ud=0,dd=null,fd=null,pd=!1,md=0,hd=0,gd=1/0,_d=null,vd=null,yd=0,bd=null,xd=null,Sd=0,Cd=0,wd=null,Td=null,Ed=null,Dd=null,Od=null,kd=0,Ad=null;function jd(){return q&2&&Y!==0?Y&-Y:C.T===null?Nt():Pf()}function Md(){if(ld===0){if(!(Y&536870912)||O){var e=_t;_t<<=1,!(_t&3932160)&&(_t=262144),ld=e}else ld=536870912}return e=Lo.current,e!==null&&(e.flags|=32),ld}function Nd(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Pp(ki(e.memoizedProps,n))),Dd===null&&(Dd=[]),Dd.push(t.bind(null,r))}}function Pd(e,t,n){(e===$u&&(X===2||X===9)||e.cancelPendingCommit!==null)&&(Vd(e,0),Rd(e,Y,ld,!1)),Et(e,n),q&2&&e===$u||(e===$u&&(!(q&2)&&(sd|=n),ad===4&&Rd(e,Y,ld,!1)),Ef(e))}function Fd(e,t,n){if(q&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||xt(e,t),a=r?Yd(e,t):qd(e,t,!0),o=r;do{if(a===0){nd&&!r&&Rd(e,t,0,!1);break}if(n=e.current.alternate,o&&!Ld(n))a=qd(e,t,!1),o=!1;else{if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;e:{var c=e;a=dd;var l=c.current.memoizedState.isDehydrated;if(l&&(Vd(c,s).flags|=256),s=qd(c,s,!1),s!==2&&s!==6){if(rd&&!l){c.errorRecoveryDisabledLanes|=o,sd|=o,a=4;break e}o=fd,fd=a,o!==null&&(fd===null?fd=o:fd.push.apply(fd,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Vd(e,0),Rd(e,t,0,!0);break}e:{switch(r=e,o=a){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Rd(r,t,ld,!td);break e;case 2:fd=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=md+300-et(),10<a)){if(Rd(r,t,ld,!td),bt(r,0,!0)!==0)break e;Sd=t,r.timeoutHandle=gp(Id.bind(null,r,n,fd,_d,pd,t,ld,sd,ud,td,o,`Throttled`,-0,0),a);break e}Id(r,n,fd,_d,pd,t,ld,sd,ud,td,o,null,-0,0)}break}}while(1);Ef(e)}function Id(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Mn},zl=null,Gu(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=nh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?md-et():(a&4194048)===a?hd-et():0,m=eh(d,m),m!==null)?(Sd=a,e.cancelPendingCommit=m(nf.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Rd(e,a,o,!l)):nf(e,t,a,n,r,i,o,s,c,l,u,d)}function Ld(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!ei(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Rd(e,t,n,r){t=St(e,t),t&=~cd,t&=~sd,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-ft(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&Ot(e,n,t)}function zd(){return q&6?!0:(Df(0,!1),!1)}function Bd(){if(J!==null){if(X===0)var e=J.return;else e=J,ka=Oa=null,cs(e),_o=null,vo=0,e=J;for(;e!==null;)yl(e.alternate,e),e=e.return;J=null}}function Vd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,_p(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Sd=0,Bd(),$u=e,J=n=Ki(e.current,null),Y=t,X=0,ed=null,td=!1,nd=xt(e,t),rd=!1,ud=ld=cd=sd=od=ad=0,fd=dd=null,pd=!1,id=St(e,t),Ii(),n}function Hd(e,t){R=null,C.H=pc,t===oo||t===co?(t=ho(),X=3):t===so?(t=ho(),X=4):X=t===Ac?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,ed=t,J===null&&(ad=1,wc(e,ea(t,e.current)))}function Ud(){var e=Lo.current;return e===null?!0:(Y&4194048)===Y?Ro===null:(Y&62914560)===Y||Y&536870912?e===Ro:!1}function Wd(){var e=C.H;return C.H=pc,e===null?pc:e}function Gd(){var e=C.A;return C.A=Zu,e}function Kd(){ad=4,td||(Y&4194048)!==Y&&Lo.current!==null||(nd=!0),!(od&0x7ffffff)&&!(sd&0x7ffffff)||$u===null||Rd($u,Y,ld,!1)}function qd(e,t,n){var r=q;q|=2;var i=Wd(),a=Gd();($u!==e||Y!==t)&&(_d=null,Vd(e,t)),t=!1;var o=ad;e:do try{if(X!==0&&J!==null){var s=J,c=ed;switch(X){case 8:Bd(),o=6;break e;case 3:case 2:case 9:case 6:Lo.current===null&&(t=!0);var l=X;if(X=0,ed=null,$d(e,s,c,l),n&&nd){o=0;break e}break;default:l=X,X=0,ed=null,$d(e,s,c,l)}}Jd(),o=ad;break}catch(t){Hd(e,t)}while(1);return t&&e.shellSuspendCounter++,ka=Oa=null,q=r,C.H=i,C.A=a,J===null&&($u=null,Y=0,Ii()),o}function Jd(){for(;J!==null;)Zd(J)}function Yd(e,t){var n=q;q|=2;var r=Wd(),a=Gd();$u!==e||Y!==t?(_d=null,gd=et()+500,Vd(e,t)):nd=xt(e,t);e:do try{if(X!==0&&J!==null){t=J;var o=ed;t:switch(X){case 1:X=0,ed=null,$d(e,t,o,1);break;case 2:case 9:if(uo(o)){X=0,ed=null,Qd(t);break}t=function(){X!==2&&X!==9||$u!==e||(X=7),Ef(e)},o.then(t,t);break e;case 3:X=7;break e;case 4:X=5;break e;case 7:uo(o)?(X=0,ed=null,Qd(t)):(X=0,ed=null,$d(e,t,o,7));break;case 5:var s=null;switch(J.tag){case 26:s=J.memoizedState;case 5:case 27:var c=J;if(s?Ym(s):c.stateNode.complete){X=0,ed=null;var l=c.sibling;if(l!==null)J=l;else{var u=c.return;u===null?J=null:(J=u,ef(u))}break t}}X=0,ed=null,$d(e,t,o,5);break;case 6:X=0,ed=null,$d(e,t,o,6);break;case 8:Bd(),ad=6;break e;default:throw Error(i(462))}}Xd();break}catch(t){Hd(e,t)}while(1);return ka=Oa=null,C.H=r,C.A=a,q=n,J===null?($u=null,Y=0,Ii(),ad):0}function Xd(){for(;J!==null&&!Qe();)Zd(J)}function Zd(e){var t=ul(e.alternate,e,id);e.memoizedProps=e.pendingProps,t===null?ef(e):J=t}function Qd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Wc(n,t,t.pendingProps,t.type,void 0,Y);break;case 11:t=Wc(n,t,t.pendingProps,t.type.render,t.ref,Y);break;case 5:cs(t);var r=t;r===ha&&(O?(Sa(r),r.tag===5&&r.stateNode!=null&&(ga=r.stateNode)):(Sa(r),O=!0));default:yl(n,t),t=J=qi(t,id),t=ul(n,t,id)}e.memoizedProps=e.pendingProps,t===null?ef(e):J=t}function $d(e,t,n,r){ka=Oa=null,cs(t),_o=null,vo=0;var i=t.return;try{if(kc(e,i,t,n,Y)){ad=1,wc(e,ea(n,e.current)),J=null;return}}catch(t){if(i!==null)throw J=i,t;ad=1,wc(e,ea(n,e.current)),J=null;return}t.flags&32768?(O||r===1?e=!0:nd||Y&536870912?e=!1:(td=e=!0,(r===2||r===9||r===3||r===6)&&(r=Lo.current,r!==null&&r.tag===13&&(r.flags|=16384))),tf(t,e)):ef(t)}function ef(e){var t=e;do{if(t.flags&32768){tf(t,td);return}e=t.return;var n=_l(t.alternate,t,id);if(n!==null){J=n;return}if(t=t.sibling,t!==null){J=t;return}J=t=e}while(t!==null);ad===0&&(ad=5)}function tf(e,t){do{var n=vl(e.alternate,e);if(n!==null){n.flags&=32767,J=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){J=e;return}J=e=n}while(e!==null);ad=6,J=null}function nf(e,t,n,r,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do df();while(yd!==0);if(q&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));e===$u&&(J=$u=null,Y=0),xd=t,bd=e,Sd=n,wd=a,Td=r,rf(e,t,n,s,c,l,f)}}function rf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(Cd=s,s|=Fi,Dt(e,n,s,r,i,a),Dd=null,(n&335544064)===n?(Od=Ja(e),r=10262):(Od=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,yf(it,function(){return ff(),null})):(e.callbackNode=null,e.callbackPriority=0),Rl=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=C.T,C.T=null,i=w.p,w.p=2,a=q,q|=4;try{fu(e,t,n)}finally{q=a,w.p=i,C.T=r}}yd=1,Rl?Ed=Mp(o,e.containerInfo,Od,sf,cf,of,lf,ff,af,null,null):(sf(),cf(),lf())}function af(e){yd!==0&&(0,bd.onRecoverableError)(e,{componentStack:null})}function of(){yd===3&&(yd=0,Nu(xd,bd),yd=4)}function sf(){if(yd===1){yd=0;var e=bd,t=xd,n=Sd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=C.T,C.T=null;var i=w.p;w.p=2;var a=q;q|=4;try{lu=uu=!1,ku(t,e,n),n=cp;var o=oi(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&ai(s.ownerDocument.documentElement,s)){if(c!==null&&si(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=ii(s,h),v=ii(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}gh=!!sp,cp=sp=null}finally{q=a,w.p=i,C.T=r}}e.current=t,yd=2}}function cf(){if(yd===2){yd=0;var e=bd,t=xd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=C.T,C.T=null;var r=w.p;w.p=2;var i=q;q|=4;try{mu(e,t.alternate,t)}finally{q=i,w.p=r,C.T=n}}yd=3}}function lf(){if(yd===4||yd===3){yd=0;var e=Ed;Ed=null,$e();var t=bd,n=xd,r=Sd,i=Td,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?yd=5:(yd=0,xd=bd=null,uf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(vd=null),Mt(r),n=n.stateNode,ut&&typeof ut.onCommitFiberRoot==`function`)try{ut.onCommitFiberRoot(lt,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=C.T,a=w.p,w.p=2,C.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{C.T=n,w.p=a}}if(i=Dd,o=Od,Od=null,i!==null&&(Dd=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);Sd&3&&df(),Ef(t),a=t.pendingLanes,r&261930&&a&42?t===Ad?kd++:(kd=0,Ad=t):(kd=0,Ad=null),Df(0,!1)}}function uf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Ga(t)))}function df(){return Ed!==null&&(Ed.skipTransition(),Ed=null),sf(),cf(),lf(),ff()}function ff(){if(yd!==5)return!1;var e=bd,t=Cd;Cd=0;var n=Mt(Sd),r=C.T,a=w.p;try{w.p=32>n?32:n,C.T=null,n=wd,wd=null;var o=bd,s=Sd;if(yd=0,xd=bd=null,Sd=0,q&6)throw Error(i(331));var c=q;if(q|=4,Ju(o.current),Bu(o,o.current,s,n),q=c,Df(0,!1),ut&&typeof ut.onPostCommitFiberRoot==`function`)try{ut.onPostCommitFiberRoot(lt,o)}catch{}return!0}finally{w.p=a,C.T=r,uf(e,t)}}function pf(e,t,n){t=ea(n,t),t=Ec(e.stateNode,t,2),e=M(e,t,2),e!==null&&(Et(e,2),Ef(e))}function Z(e,t,n){if(e.tag===3)pf(e,e,n);else for(;t!==null;){if(t.tag===3){pf(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(vd===null||!vd.has(r))){e=ea(n,e),n=Dc(2),r=M(t,n,2),r!==null&&(Oc(n,r,t,e),Et(r,2),Ef(r));break}}t=t.return}}function mf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Qu;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(rd=!0,i.add(n),e=hf.bind(null,e,t,n),t.then(e,e))}function hf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,$u===e&&(Y&n)===n&&(ad===4||ad===3&&(Y&62914560)===Y&&300>et()-md?q&2?cd|=n:Vd(e,0):cd|=n,ud===Y&&(ud=0)),Ef(e)}function gf(e,t){t===0&&(t=wt()),e=zi(e,t),e!==null&&(Et(e,t),Ef(e))}function _f(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),gf(e,n)}function vf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),gf(e,n)}function yf(e,t){return Xe(e,t)}var bf=null,xf=null,Sf=!1,Cf=!1,wf=!1,Tf=0;function Ef(e){e!==xf&&e.next===null&&(xf===null?bf=xf=e:xf=xf.next=e),Cf=!0,Sf||(Sf=!0,Nf())}function Df(e,t){if(!wf&&Cf){wf=!0;do for(var n=!1,r=bf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-ft(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,Mf(r,a))}else a=Y,a=bt(r,r===$u?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||xt(r,a)||(n=!0,Mf(r,a))}r=r.next}while(n);wf=!1}}function Of(){kf()}function kf(){Cf=Sf=!1;var e=0;Tf!==0&&hp()&&(e=Tf);for(var t=et(),n=null,r=bf;r!==null;){var i=r.next,a=Af(r,t);a===0?(r.next=null,n===null?bf=i:n.next=i,i===null&&(xf=n)):(n=r,(e!==0||a&3)&&(Cf=!0)),r=i}yd!==0&&yd!==5||Df(e,!1),Tf!==0&&(Tf=0)}function Af(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-ft(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=Ct(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=$u,n=Y,n=bt(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(X===2||X===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Ze(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||xt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Ze(r),Mt(n)){case 2:case 8:n=rt;break;case 32:n=it;break;case 268435456:n=ot;break;default:n=it}return r=jf.bind(null,e),n=Xe(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Ze(r),e.callbackPriority=2,e.callbackNode=null,2}function jf(e,t){if(yd!==0&&yd!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(df()&&e.callbackNode!==n)return null;var r=Y;return r=bt(e,e===$u?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Fd(e,r,t),Af(e,et()),e.callbackNode!=null&&e.callbackNode===n?jf.bind(null,e):null)}function Mf(e,t){if(df())return null;Fd(e,t,!0)}function Nf(){bp(function(){q&6?Xe(nt,Of):kf()})}function Pf(){if(Tf===0){var e=Za;e===0&&(e=gt,gt<<=1,!(gt&261888)&&(gt=256)),Tf=e}return Tf}function Ff(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:jn(e)}function If(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Ff((i[Lt]||null).action),o=r.submitter;o&&(t=(t=o[Lt]||null)?Ff(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Qn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Tf!==0){var e=new FormData(i,o);$s(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),$s(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var Lf=0;Lf<Ei.length;Lf++){var Rf=Ei[Lf];Di(Rf.toLowerCase(),`on`+(Rf[0].toUpperCase()+Rf.slice(1)))}Di(vi,`onAnimationEnd`),Di(yi,`onAnimationIteration`),Di(bi,`onAnimationStart`),Di(`dblclick`,`onDoubleClick`),Di(`focusin`,`onFocus`),Di(`focusout`,`onBlur`),Di(xi,`onTransitionRun`),Di(Si,`onTransitionStart`),Di(Ci,`onTransitionCancel`),Di(wi,`onTransitionEnd`),tn(`onMouseEnter`,[`mouseout`,`mouseover`]),tn(`onMouseLeave`,[`mouseout`,`mouseover`]),tn(`onPointerEnter`,[`pointerout`,`pointerover`]),tn(`onPointerLeave`,[`pointerout`,`pointerover`]),en(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),en(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),en(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),en(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),en(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),en(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var zf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),Bf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(zf));function Vf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Mi(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Mi(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[zt];n===void 0&&(n=t[zt]=new Set);var r=e+`__bubble`;n.has(r)||(Gf(t,e,2,!1),n.add(r))}function Hf(e,t,n){var r=0;t&&(r|=4),Gf(n,e,r,t)}var Uf=`_reactListening`+Math.random().toString(36).slice(2);function Wf(e){if(!e[Uf]){e[Uf]=!0,Qt.forEach(function(t){t!==`selectionchange`&&(Bf.has(t)||Hf(t,!1,e),Hf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Uf]||(t[Uf]=!0,Hf(`selectionchange`,!1,t))}}function Gf(e,t,n,r){switch(Ch(t)){case 2:var i=_h;break;case 8:i=vh;break;default:i=yh}n=i.bind(null,t,n,e),i=void 0,!Vn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Kf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=Kt(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue e}c=c.parentNode}}r=r.return}Rn(function(){var r=a,i=Pn(n),s=[];e:{var c=Ti.get(e);if(c!==void 0){var l=Qn,u=e;switch(e){case`keypress`:if(qn(n)===0)break e;case`keydown`:case`keyup`:l=gr;break;case`focusin`:u=`focus`,l=sr;break;case`focusout`:u=`blur`,l=sr;break;case`beforeblur`:case`afterblur`:l=sr;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=ar;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=or;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=yr;break;case vi:case yi:case bi:l=cr;break;case wi:l=br;break;case`scroll`:case`scrollend`:l=er;break;case`wheel`:l=xr;break;case`copy`:case`cut`:case`paste`:l=lr;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=_r;break;case`submit`:l=vr;break;case`toggle`:case`beforetoggle`:l=Sr}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=zn(m,p),g!=null&&d.push(qf(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){e:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==Nn&&(u=n.relatedTarget||n.fromElement)&&(Kt(u)||u[Rt]))break e;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,l=l?Kt(l):null,l!==null&&(f=o(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=ar,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=_r,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:Jt(c),h=l==null?u:Jt(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,Kt(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?ie(c,l,Yf):null,c!==null&&Xf(s,u,c,d,!1),l!==null&&f!==null&&Xf(s,f,l,d,!0)))}e:{if(c=r?Jt(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var _=Hr;else if(Ir(c)){if(Ur)_=Qr;else{_=Xr;var v=Yr}}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&On(r.elementType)&&(_=Hr):_=Zr;if(_&&=_(e,r)){Lr(s,_,n,i);break e}v&&v(e,c,r)}switch(v=r?Jt(r):window,e){case`focusin`:(Ir(v)||v.contentEditable===`true`)&&(li=v,ui=r,di=null);break;case`focusout`:di=ui=li=null;break;case`mousedown`:fi=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:fi=!1,pi(s,n,i);break;case`selectionchange`:if(ci)break;case`keydown`:case`keyup`:pi(s,n,i)}var y;if(wr)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else Mr?Ar(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(Dr&&n.locale!==`ko`&&(Mr||b!==`onCompositionStart`?b===`onCompositionEnd`&&Mr&&(y=Kn()):(Un=i,Wn=`value`in Un?Un.value:Un.textContent,Mr=!0)),v=Jf(r,b),0<v.length&&(b=new ur(b,e,null,n,i),s.push({event:b,listeners:v}),y?b.data=y:(y=jr(n),y!==null&&(b.data=y)))),(y=Er?Nr(e,n):Pr(e,n))&&(b=Jf(r,`onBeforeInput`),0<b.length&&(v=new ur(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),If(s,e,r,n,i)}Vf(s,t)})}function qf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=zn(e,n),i!=null&&r.unshift(qf(e,i,a)),i=zn(e,t),i!=null&&r.push(qf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Yf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=zn(n,a),l!=null&&o.unshift(qf(n,l,c))):i||(l=zn(n,a),l!=null&&o.push(qf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Zf=/\r\n?/g,Qf=/\u0000|\uFFFD/g;function $f(e){return(typeof e==`string`?e:``+e).replace(Zf,`
`).replace(Qf,``)}function ep(e,t){return t=$f(t),$f(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||wn(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&wn(e,``+r);else return;break;case`className`:ln(e,`class`,r);break;case`tabIndex`:ln(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:ln(e,n,r);break;case`style`:Dn(e,r,o);return;case`data`:if(t!==`object`){ln(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=jn(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=jn(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=Mn);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=jn(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),cn(e,`popover`,r);break;case`xlinkActuate`:un(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:un(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:un(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:un(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:un(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:un(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:un(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:un(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:un(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:cn(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=kn.get(n)||n,cn(e,n,r);else return}T=!0}function tp(e,t,n,r,a,o){switch(n){case`style`:Dn(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)wn(e,r);else if(typeof r==`number`||typeof r==`bigint`)wn(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=Mn);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!$t.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),o=n.slice(2,a?n.length-7:void 0),t=e[Lt]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(o,t,a),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break e}T=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):cn(e,n,r)}return}T=!0}function np(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}yn(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&xn(e,!!r,n,!0):xn(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}Cn(e,r,a,o);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l],r!=null)&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:$(e,t,l,r,n,null));return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<zf.length;r++)Q(zf[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(On(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&tp(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}var rp={};function ip(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(T=!0),o=m;break;case`name`:m!==f&&(T=!0),a=m;break;case`checked`:m!==f&&(T=!0),u=m;break;case`defaultChecked`:m!==f&&(T=!0),d=m;break;case`value`:m!==f&&(T=!0),s=m;break;case`defaultValue`:m!==f&&(T=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}vn(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:o!==l&&(T=!0),p=o;break;case`defaultValue`:o!==l&&(T=!0),c=o;break;case`multiple`:o!==l&&(T=!0),s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?xn(e,!!n,n?[]:``,!1):xn(e,!!n,t,!0)):xn(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:a!==o&&(T=!0),p=a;break;case`defaultValue`:a!==o&&(T=!0),m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}Sn(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:$(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(T=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):$(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(On(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&tp(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||tp(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function ap(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function op(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&ap(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&ap(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var sp=null,cp=null;function lp(e){return e.nodeType===9?e:e.ownerDocument}function up(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function dp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function fp(e,t,n,r){return n=lp(n).createElement(e),n[It]=r,n[Lt]=t,np(n,e,t),Xt(n),n}function pp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mp=null;function hp(){var e=window.event;return e&&e.type===`popstate`?e!==mp&&(mp=e,!0):(mp=null,!1)}var gp=typeof setTimeout==`function`?setTimeout:void 0,_p=typeof clearTimeout==`function`?clearTimeout:void 0,vp=typeof Promise==`function`?Promise:void 0,yp=typeof requestAnimationFrame==`function`?requestAnimationFrame:gp,bp=typeof queueMicrotask==`function`?queueMicrotask:vp===void 0?gp:function(e){return vp.resolve(null).then(e).catch(xp)};function xp(e){setTimeout(function(){throw e})}function Sp(e){return e===`head`}function Cp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Hh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_m(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_m(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[Ut]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_m(e.ownerDocument.body)}n=i}while(n);Hh(t)}function wp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Tp(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Ep(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Dp(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Op(e){return Dp(e.getBoundingClientRect(),getComputedStyle(e),e)}function kp(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Dp(t,n,e)}function Ap(e){return e.documentElement.clientHeight}function jp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Mp(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Ap(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Xm(f),u>$m){s.length=o;break}f=new Promise(jp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Np(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Np.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:S({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Np.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Np.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pp(e){return{name:e,group:new Np(`group`,e),imagePair:new Np(`image-pair`,e),old:new Np(`old`,e),new:new Np(`new`,e)}}function Fp(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Fp.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Bp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=Rp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),h(this._fragmentFiber.child,!1,Ip,e,s,r)}this._eventListeners=a}};function Ip(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Fp.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Bp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=Rp(i.optionsOrUseCapture),h(this._fragmentFiber.child,!1,Lp,e,n,i),r.splice(t,1),a!==null&&a()}};function Lp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function Rp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Bp(e,t,n,r){if(e.length===0)return-1;r=zp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&zp(a.optionsOrUseCapture)===r)return i}return-1}Fp.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Fp.prototype.focus=function(e){h(this._fragmentFiber.child,!0,Vp,e,void 0,void 0)};function Vp(e,t){return e.tag!==6&&(e=b(e),pm(e,t))}Fp.prototype.focusLast=function(e){var t=[];h(this._fragmentFiber.child,!0,Hp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Vp(t[n],e);n--);};function Hp(e,t){return t.push(e),!1}Fp.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=lp(e).activeElement,e!==null&&h(this._fragmentFiber.child,!1,Up,e,void 0,void 0))};function Up(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Fp.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),h(this._fragmentFiber.child,!1,Wp,e,void 0,void 0)};function Wp(e,t){return e.tag===6||(e=b(e),t.observe(e)),!1}Fp.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),h(this._fragmentFiber.child,!1,Gp,e,void 0,void 0);for(var n=t=0;n<Kp.length;n++){var r=Kp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Kp[t++]=r}Kp.length=t}};function Gp(e,t){return e.tag===6||(e=b(e),t.unobserve(e)),!1}var Kp=[],qp=!1;function Jp(e,t,n){Kp.push({fragmentInstance:e,observer:t,instance:n}),qp||(qp=!0,mm(function(){qp=!1;var e=Kp;Kp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Fp.prototype.getClientRects=function(){var e=[];return h(this._fragmentFiber.child,!1,Yp,e,void 0,void 0),e};function Yp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Fp.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Fp.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];h(this._fragmentFiber.child,!1,Hp,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Xp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Xp(e,t,n,r,i){var a=Kt(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=ie(n,a,x),t===null?t=!1:(h(t,!0,ne,a,n),a=ee,ee=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=ie(r,a,x),t===null?t=!1:(h(t,!0,re,a,r),a=ee,te=ee=null,t=a!==null)),t):!1}function Zp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Fp.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(i(566));var t=[];h(this._fragmentFiber.child,!1,Hp,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Zp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=b(a),Zp(a,n)):b(a).scrollIntoView(e),r+=n?-1:1}};function Qp(e,t){return e=b(e),$p(e,t),!1}function $p(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function em(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<Kp.length;i++){var a=Kp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Kp[r++]=a)}Kp.length=r,n.observe(e)}),$p(e,t))}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Jp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function nm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:nm(n),Gt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function rm(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[Ut])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=lm(e.nextSibling),e===null)break}return null}function im(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=lm(e.nextSibling),e===null))return null;return e}function am(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=lm(e.nextSibling),e===null))return null;return e}function om(e){return e.data===`$?`||e.data===`$~`}function sm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function cm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function lm(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var um=null;function dm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return lm(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function fm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function pm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function mm(e){yp(function(){yp(function(t){return e(t)})})}function hm(e,t,n){switch(t=lp(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function gm(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,rp,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===Mn&&(e.onclick=null),Gt(e)}function _m(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Gt(e)}var vm=new Map,ym=new Set;function bm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var xm=w.d;w.d={f:Sm,r:Cm,D:Em,C:Dm,L:Om,m:km,X:jm,S:Am,M:Mm};function Sm(){var e=xm.f(),t=zd();return e||t}function Cm(e){var t=qt(e);t!==null&&t.tag===5&&t.type===`form`?tc(t):xm.r(e)}var wm=typeof document>`u`?null:document;function Tm(e,t,n){var r=wm;if(r&&typeof t==`string`&&t){var i=_n(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),ym.has(i)||(ym.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),np(t,`link`,e),Xt(t),r.head.appendChild(t)))}}function Em(e){xm.D(e),Tm(`dns-prefetch`,e,null)}function Dm(e,t){xm.C(e,t),Tm(`preconnect`,e,t)}function Om(e,t,n){xm.L(e,t,n);var r=wm;if(r&&e&&t){var i=`link[rel="preload"][as="`+_n(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+_n(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+_n(n.imageSizes)+`"]`)):i+=`[href="`+_n(e)+`"]`;var a=i;switch(t){case`style`:a=Pm(e);break;case`script`:a=Rm(e)}if(!(vm.has(a)||(e=S({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),vm.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Fm(a))||t===`script`&&r.querySelector(zm(a))))){var o=r.createElement(`link`);np(o,`link`,e),t===`style`&&(o[Wt]=!0,o.onload=o.onerror=function(){Zt(o)}),Xt(o),r.head.appendChild(o)}}}function km(e,t){xm.m(e,t);var n=wm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+_n(r)+`"][href="`+_n(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Rm(e)}if(!vm.has(a)&&(e=S({rel:`modulepreload`,href:e},t),vm.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(zm(a)))return}r=n.createElement(`link`),np(r,`link`,e),Xt(r),n.head.appendChild(r)}}}function Am(e,t,n){xm.S(e,t,n);var r=wm;if(r&&e){var i=Yt(r).hoistableStyles,a=Pm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Fm(a)))s.loading=5;else{e=S({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=vm.get(a))&&Hm(e,n);var c=o=r.createElement(`link`);Xt(c),np(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Vm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function jm(e,t){xm.X(e,t);var n=wm;if(n&&e){var r=Yt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=S({src:e,async:!0},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Xt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Mm(e,t){xm.M(e,t);var n=wm;if(n&&e){var r=Yt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=S({src:e,async:!0,type:`module`},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Xt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t,n,r){var a=(a=Ie.current)?bm(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Pm(n.href),t=Yt(a).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Pm(n.href);var o=Yt(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(Fm(e)))?o._p||(s.instance=o,s.state.loading=5):(o=vm.get(e),o||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},vm.set(e,o)),Lm(a,e,o,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=Rm(n),t=Yt(a).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Pm(e){return`href="`+_n(e)+`"`}function Fm(e){return`link[rel="stylesheet"][`+e+`]`}function Im(e){return S({},e,{"data-precedence":e.precedence,precedence:null})}function Lm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[Wt]){r.loading=1;return}}else t=e.createElement(`link`),t[Wt]=!0,t.onload=t.onerror=Zt.bind(null,t),np(t,`link`,n),Xt(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function Rm(e){return`[src="`+_n(e)+`"]`}function zm(e){return`script[async]`+e}function Bm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+_n(n.href)+`"]`);if(r)return t.instance=r,Xt(r),r;var a=S({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),Xt(r),np(r,`style`,a),Vm(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Pm(n.href);var o=e.querySelector(Fm(a));if(o)return t.state.loading|=4,t.instance=o,Xt(o),o;r=Im(n),(a=vm.get(a))&&Hm(r,a),o=(e.ownerDocument||e).createElement(`link`),Xt(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),np(o,`link`,r),t.state.loading|=4,Vm(o,n.precedence,e),t.instance=o;case`script`:return o=Rm(n.src),(a=e.querySelector(zm(o)))?(t.instance=a,Xt(a),a):(r=n,(a=vm.get(o))&&(r=S({},n),Um(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),Xt(a),np(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Vm(r,n.precedence,e));return t.instance}function Vm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Hm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Wm=null;function Gm(e,t,n){if(Wm===null){var r=new Map,i=Wm=new Map;i.set(n,r)}else i=Wm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[Ut]||a[It]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Km(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function qm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Jm(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Ym(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Xm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Zm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Xm(t),e.suspenseyImages.push(t)),e=rh.bind(e),t.decode().then(e,e))}function Qm(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Pm(r.href),a=t.querySelector(Fm(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=nh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,Xt(a);return}a=t.ownerDocument||t,r=Im(r),(i=vm.get(i))&&Hm(r,i),a=a.createElement(`link`),Xt(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=nh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var $m=0;function eh(e,t){return e.stylesheets&&e.count===0&&ah(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&$m===0&&($m=62500*op());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>$m?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function th(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ah(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function nh(){this.count--,th(this)}function rh(){this.imgCount--,th(this)}var ih=null;function ah(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ih=new Map,t.forEach(oh,e),ih=null,nh.call(e))}function oh(e,t){if(!(t.state.loading&4)){var n=ih.get(e);if(n)var r=n.get(null);else{n=new Map,ih.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=nh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var sh={$$typeof:fe,Provider:null,Consumer:null,_currentValue:Oe,_currentValue2:Oe,_threadCount:0};function ch(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Tt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Tt(0),this.hiddenUpdates=Tt(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function lh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new ch(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Wi(3,null,null,t),e.current=a,a.stateNode=e,t=Wa(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},To(a),e}function uh(e){return e?e=Hi:Hi}function dh(e,t,n,r,i,a){i=uh(i),r.context===null?r.context=i:r.pendingContext=i,r=Eo(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=M(e,r,t),n!==null&&(Pd(n,e,t),Do(n,e,t))}function fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ph(e,t){fh(e,t),(e=e.alternate)&&fh(e,t)}function mh(e){if(e.tag===13||e.tag===31){var t=zi(e,67108864);t!==null&&Pd(t,e,67108864),ph(e,67108864)}}function hh(e){if(e.tag===13||e.tag===31){var t=jd();t=jt(t);var n=zi(e,t);n!==null&&Pd(n,e,t),ph(e,t)}}var gh=!0;function _h(e,t,n,r){var i=C.T;C.T=null;var a=w.p;try{w.p=2,yh(e,t,n,r)}finally{w.p=a,C.T=i}}function vh(e,t,n,r){var i=C.T;C.T=null;var a=w.p;try{w.p=8,yh(e,t,n,r)}finally{w.p=a,C.T=i}}function yh(e,t,n,r){if(gh){var i=bh(r);if(i===null)Kf(e,t,r,xh,n),Mh(e,r);else if(Ph(i,e,t,n,r))r.stopPropagation();else if(Mh(e,r),t&4&&-1<jh.indexOf(e)){for(;i!==null;){var a=qt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=yt(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-ft(o);s.entanglements[1]|=c,o&=~c}Ef(a),!(q&6)&&(gd=et()+500,Df(0,!1))}}break;case 31:case 13:s=zi(a,2),s!==null&&Pd(s,a,2),zd(),ph(a,2)}if(a=bh(r),a===null&&Kf(e,t,r,xh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Kf(e,t,r,null,n)}}function bh(e){return e=Pn(e),Sh(e)}var xh=null;function Sh(e){if(xh=null,e=Kt(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return xh=e,null}function Ch(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(tt()){case nt:return 2;case rt:return 8;case it:case at:return 32;case ot:return 268435456;default:return 32}default:return 32}}var wh=!1,Th=null,Eh=null,Dh=null,Oh=new Map,kh=new Map,Ah=[],jh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Mh(e,t){switch(e){case`focusin`:case`focusout`:Th=null;break;case`dragenter`:case`dragleave`:Eh=null;break;case`mouseover`:case`mouseout`:Dh=null;break;case`pointerover`:case`pointerout`:Oh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:kh.delete(t.pointerId)}}function Nh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=qt(t),t!==null&&mh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ph(e,t,n,r,i){switch(t){case`focusin`:return Th=Nh(Th,e,t,n,r,i),!0;case`dragenter`:return Eh=Nh(Eh,e,t,n,r,i),!0;case`mouseover`:return Dh=Nh(Dh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Oh.set(a,Nh(Oh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,kh.set(a,Nh(kh.get(a)||null,e,t,n,r,i)),!0}return!1}function Fh(e){var t=Kt(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,Pt(e.priority,function(){hh(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,Pt(e.priority,function(){hh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ih(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Nn=r,n.target.dispatchEvent(r),Nn=null}else return t=qt(n),t!==null&&mh(t),e.blockedOn=n,!1;t.shift()}return!0}function Lh(e,t,n){Ih(e)&&n.delete(t)}function Rh(){wh=!1,Th!==null&&Ih(Th)&&(Th=null),Eh!==null&&Ih(Eh)&&(Eh=null),Dh!==null&&Ih(Dh)&&(Dh=null),Oh.forEach(Lh),kh.forEach(Lh)}function zh(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Rh)))}var Bh=null;function Vh(e){Bh!==e&&(Bh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Bh===e&&(Bh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Sh(r||n)===null)continue;break}var a=qt(n);a!==null&&(e.splice(t,3),t-=3,$s(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Hh(e){function t(t){return zh(t,e)}Th!==null&&zh(Th,e),Eh!==null&&zh(Eh,e),Dh!==null&&zh(Dh,e),Oh.forEach(t),kh.forEach(t);for(var n=0;n<Ah.length;n++){var r=Ah[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ah.length&&(n=Ah[0],n.blockedOn===null);)Fh(n),n.blockedOn===null&&Ah.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[Lt]||null;if(typeof a==`function`)o||Vh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[Lt]||null)s=o.formAction;else if(Sh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Vh(n)}}}function Uh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Wh(e){this._internalRoot=e}Gh.prototype.render=Wh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));dh(t.current,jd(),e,t,null,null)},Gh.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dh(e.current,2,null,e,null,null),zd(),t[Rt]=null}};function Gh(e){this._internalRoot=e}Gh.prototype.unstable_scheduleHydration=function(e){if(e){var t=Nt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ah.length&&t!==0&&t<Ah[n].priority;n++);Ah.splice(n,0,e),n===0&&Fh(e)}};var Kh=n.version;if(Kh!==`19.3.1`)throw Error(i(527,Kh,`19.3.1`));w.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=d(t),e=e===null?null:p(e),e=e===null?null:e.stateNode};var qh={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:C,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Jh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jh.isDisabled&&Jh.supportsFiber)try{lt=Jh.inject(qh),ut=Jh}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=xc,s=Sc,c=Cc;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=lh(e,1,!1,null,null,n,r,null,o,s,c,Uh),e[Rt]=t.current,Wf(e),new Wh(t)}})),g=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=h()})),_=c(u(),1),v=g(),y=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,b=/^[\\/]{2}/;function ee(e,t){return t+e.replace(/\\/g,`/`)}var te=`popstate`;function ne(e){return typeof e==`object`&&!!e&&`pathname`in e&&`search`in e&&`hash`in e&&`state`in e&&`key`in e}function re(e={}){function t(e,t){let{pathname:n=`/`,search:r=``,hash:i=``}=ce(e.location.hash.substring(1));return!n.startsWith(`/`)&&!n.startsWith(`.`)&&(n=`/`+n),oe(``,{pathname:n,search:r,hash:i},t.state&&t.state.usr||null,t.state&&t.state.key||`default`)}function n(e,t){let n=e.document.querySelector(`base`),r=``;if(n&&n.getAttribute(`href`)){let t=e.location.href,n=t.indexOf(`#`);r=n===-1?t:t.slice(0,n)}return r+`#`+(typeof t==`string`?t:se(t))}function r(e,t){ie(e.pathname.charAt(0)===`/`,`relative pathnames are not supported in hash history.push(${JSON.stringify(t)})`)}return le(t,n,r,e)}function x(e,t){if(e===!1||e==null)throw Error(t)}function ie(e,t){if(!e){typeof console<`u`&&console.warn(t);try{throw Error(t)}catch{}}}function S(){return Math.random().toString(36).substring(2,10)}function ae(e,t){return{usr:e.state,key:e.key,idx:t,masked:e.mask?{pathname:e.pathname,search:e.search,hash:e.hash}:void 0}}function oe(e,t,n=null,r,i){return{pathname:typeof e==`string`?e:e.pathname,search:``,hash:``,...typeof t==`string`?ce(t):t,state:n,key:t&&t.key||r||S(),mask:i}}function se({pathname:e=`/`,search:t=``,hash:n=``}){return t&&t!==`?`&&(e+=t.charAt(0)===`?`?t:`?`+t),n&&n!==`#`&&(e+=n.charAt(0)===`#`?n:`#`+n),e}function ce(e){let t={};if(e){let n=e.indexOf(`#`);n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let r=e.indexOf(`?`);r>=0&&(t.search=e.substring(r),e=e.substring(0,r)),e&&(t.pathname=e)}return t}function le(e,t,n,r={}){let{window:i=document.defaultView,v5Compat:a=!1}=r,o=i.history,s=`POP`,c=null,l=u();l??(l=0,o.replaceState({...o.state,idx:l},``));function u(){return(o.state||{idx:null}).idx}function d(){s=`POP`;let e=u(),t=e==null?null:e-l;l=e,c&&c({action:s,location:h.location,delta:t})}function f(e,t){s=`PUSH`;let r=ne(e)?e:oe(h.location,e,t);n&&n(r,e),l=u()+1;let d=ae(r,l),f=h.createHref(r.mask||r);try{o.pushState(d,``,f)}catch(e){if(e instanceof DOMException&&e.name===`DataCloneError`)throw e;i.location.assign(f)}a&&c&&c({action:s,location:h.location,delta:1})}function p(e,t){s=`REPLACE`;let r=ne(e)?e:oe(h.location,e,t);n&&n(r,e),l=u();let i=ae(r,l),d=h.createHref(r.mask||r);o.replaceState(i,``,d),a&&c&&c({action:s,location:h.location,delta:0})}function m(e){return ue(i,e)}let h={get action(){return s},get location(){return e(i,o)},listen(e){if(c)throw Error(`A history only accepts one active listener`);return i.addEventListener(te,d),c=e,()=>{i.removeEventListener(te,d),c=null}},createHref(e){return t(i,e)},createURL:m,encodeLocation(e){let t=m(e);return{pathname:t.pathname,search:t.search,hash:t.hash}},push:f,replace:p,go(e){return o.go(e)}};return h}function ue(e,t,n=!1){let r=`http://localhost`;e&&(r=e.location.origin===`null`?e.location.href:e.location.origin),x(r,`No window.location.(origin|href) available to create URL`);let i=typeof t==`string`?t:se(t);return i=i.replace(/ $/,`%20`),!n&&b.test(i)&&(i=r+i),new URL(i,r)}var de=new URL(`http://localhost`);function fe(e){if(e.createURL)return e.createURL(`/`);try{return new URL(e.createHref(`/`),de)}catch{return de}}function pe(e,t){return e.origin===t.origin&&(e.origin!==`null`||e.protocol===t.protocol&&e.host===t.host)}function me(e,t){if(e.startsWith(`//`))return!0;let n=t.protocol.toLowerCase();return e.toLowerCase().startsWith(n)?t.host===``||e.slice(n.length).startsWith(`//`):!1}function he(e){let t=e.replace(/[\t\n\r]/g,``),n=0;for(;t.charCodeAt(n)<=32;)n++;if(t=t.slice(n),!y.test(t))return;let r;try{r=new URL(e,de)}catch{return}if(!me(e,r))throw Error(`External navigation is not allowed`)}function ge(e,t,n,r){let i=null;try{i=e==null?null:new URL(e,n)}catch{}let a=new URL(t,n),o=i!=null&&!pe(i,n),s=!pe(a,n);if(r===`reject`){if(o||s)throw Error(`External navigation is not allowed`)}else if(s&&(i==null||!me(e,i)||!pe(i,a)))throw Error(`External navigation is not allowed`)}function _e(e,t,n=`/`){return ve(e,t,n,!1)}function ve(e,t,n,r,i){let a=Ie((typeof t==`string`?ce(t):t).pathname||`/`,n);if(a==null)return null;let o=i??ye(e),s=null,c=Fe(a);for(let e=0;s==null&&e<o.length;++e)s=Ae(o[e],c,r);return s}function ye(e){let t=be(e);return Se(t),t}function be(e,t=[],n=[],r=``,i=!1){let a=(e,a,o=i,s)=>{let c={relativePath:s===void 0?e.path||``:s,caseSensitive:e.caseSensitive===!0,childrenIndex:a,route:e};if(c.relativePath.startsWith(`/`)){if(!c.relativePath.startsWith(r)&&o)return;x(c.relativePath.startsWith(r),`Absolute route path "${c.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),c.relativePath=c.relativePath.slice(r.length)}let l=We([r,c.relativePath]),u=n.concat(c);e.children&&e.children.length>0&&(x(e.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${l}".`),be(e.children,t,u,l,o)),(e.path!=null||e.index)&&t.push({path:l,score:Oe(l,e.index),routesMeta:u.map((e,t)=>{let[n,r]=Pe(e.relativePath,e.caseSensitive,t===u.length-1);return{...e,matcher:n,compiledParams:r}})})};return e.forEach((e,t)=>{if(e.path===``||!e.path?.includes(`?`))a(e,t);else for(let n of xe(e.path))a(e,t,!0,n)}),t}function xe(e){let t=e.split(`/`);if(t.length===0)return[];let[n,...r]=t,i=n.endsWith(`?`),a=n.replace(/\?$/,``);if(r.length===0)return i?[a,``]:[a];let o=xe(r.join(`/`)),s=[];return s.push(...o.map(e=>e===``?a:[a,e].join(`/`))),i&&s.push(...o),s.map(t=>e.startsWith(`/`)&&t===``?`/`:t)}function Se(e){e.sort((e,t)=>e.score===t.score?ke(e.routesMeta.map(e=>e.childrenIndex),t.routesMeta.map(e=>e.childrenIndex)):t.score-e.score)}var Ce=/^:[\w-]+$/,we=3,Te=2,Ee=1,De=10,C=-2,w=e=>e===`*`;function Oe(e,t){let n=e.split(`/`),r=n.length;return n.some(w)&&(r+=C),t&&(r+=Te),n.filter(e=>!w(e)).reduce((e,t)=>e+(Ce.test(t)?we:t===``?Ee:De),r)}function ke(e,t){return e.length===t.length&&e.slice(0,-1).every((e,n)=>e===t[n])?e[e.length-1]-t[t.length-1]:0}function Ae(e,t,n=!1){let{routesMeta:r}=e,i={},a=`/`,o=[];for(let e=0;e<r.length;++e){let s=r[e],c=e===r.length-1,l=a===`/`?t:t.slice(a.length)||`/`,u={path:s.relativePath,caseSensitive:s.caseSensitive,end:c},d=s.matcher&&s.compiledParams?Ne(u,l,s.matcher,s.compiledParams):Me(u,l),f=s.route;if(!d&&c&&n&&!r[r.length-1].route.index&&(d=Me({path:s.relativePath,caseSensitive:s.caseSensitive,end:!1},l)),!d)return null;Object.assign(i,d.params),o.push({params:i,pathname:We([a,d.pathname]),pathnameBase:Ke(We([a,d.pathnameBase])),route:f}),d.pathnameBase!==`/`&&(a=We([a,d.pathnameBase]))}return o}var je=12;function Me(e,t){typeof e==`string`&&(e={path:e,caseSensitive:!1,end:!0});let{path:n}=e,r=0;for(let e=n.indexOf(`?`);e!==-1;e=n.indexOf(`?`,e+1))if(++r>je)throw Error(`Path pattern ${JSON.stringify(n)} exceeds the limit of ${je} optional segments.`);let[i,a]=Pe(n,e.caseSensitive,e.end);return Ne(e,t,i,a)}function Ne(e,t,n,r){let i=t.match(n);if(!i)return null;let a=i[0],o=Ge(a,1),s=i.slice(1);return{params:r.reduce((e,{paramName:t,isOptional:n},r)=>{if(t===`*`){let e=s[r]||``;o=Ge(a.slice(0,a.length-e.length),1)}let i=s[r];return e[t]=n&&!i?void 0:(i||``).replace(/%2F/g,`/`),e},{}),pathname:a,pathnameBase:o,pattern:e}}function Pe(e,t=!1,n=!0){ie(e===`*`||!e.endsWith(`*`)||e.endsWith(`/*`),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,`/*`)}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,`/*`)}".`);let r=[],i=`^`+e.replace(/\/*\*?$/,``).replace(/^\/*/,`/`).replace(/[\\.*+^${}|()[\]]/g,`\\$&`).replace(/\/:([\w-]+)(\?)?/g,(e,t,n,i,a)=>{if(r.push({paramName:t,isOptional:n!=null}),n){let t=a.charAt(i+e.length);return t&&t!==`/`?`/([^\\/]*)`:`(?:/([^\\/]*))?`}return`/([^\\/]+)`}).replace(/\/([\w-]+)\?(\/|$)/g,`(/$1)?$2`);return e.endsWith(`*`)?(r.push({paramName:`*`}),i+=e===`*`||e===`/*`?`(.*)$`:`(?:\\/(.+)|\\/*)$`):n?i+=`\\/*$`:e!==``&&e!==`/`&&(i+=`(?:(?=\\/|$))`),[new RegExp(i,t?void 0:`i`),r]}function Fe(e){try{return e.split(`/`).map(e=>decodeURIComponent(e).replace(/\//g,`%2F`)).join(`/`)}catch(t){return ie(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}function Ie(e,t){if(t===`/`)return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith(`/`)?t.length-1:t.length,r=e.charAt(n);return r&&r!==`/`?null:e.slice(n)||`/`}function Le(e,t=`/`){let{pathname:n,search:r=``,hash:i=``}=typeof e==`string`?ce(e):e,a;return n?(n=Ue(n),a=n.startsWith(`/`)||n.startsWith(`\\`)?Re(n.substring(1),`/`):Re(n,t)):a=t,{pathname:a,search:qe(r),hash:Je(i)}}function Re(e,t){let n=Ge(t).split(`/`);return e.split(`/`).forEach(e=>{e===`..`?n.length>1&&n.pop():e!==`.`&&n.push(e)}),n.length>1?n.join(`/`):`/`}function ze(e,t,n,r){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function Be(e){return e.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}function Ve(e){let t=Be(e);return t.map((e,n)=>n===t.length-1?e.pathname:e.pathnameBase)}function He(e,t,n,r=!1){let i;typeof e==`string`?i=ce(e):(i={...e},x(!i.pathname||!i.pathname.includes(`?`),ze(`?`,`pathname`,`search`,i)),x(!i.pathname||!i.pathname.includes(`#`),ze(`#`,`pathname`,`hash`,i)),x(!i.search||!i.search.includes(`#`),ze(`#`,`search`,`hash`,i)));let a=e===``||i.pathname===``,o=a?`/`:i.pathname,s;if(o==null)s=n;else{let e=t.length-1;if(!r&&o.startsWith(`..`)){let t=o.split(`/`);for(;t[0]===`..`;)t.shift(),--e;i.pathname=t.join(`/`)}s=e>=0?t[e]:`/`}let c=Le(i,s),l=o&&o!==`/`&&o.endsWith(`/`),u=(a||o===`.`)&&n.endsWith(`/`);return!c.pathname.endsWith(`/`)&&(l||u)&&(c.pathname+=`/`),c}var Ue=e=>e.replace(/[\\/]{2,}/g,`/`),We=e=>Ue(e.join(`/`));function Ge(e,t=0){let n=e.length;for(;n>t&&e.charCodeAt(n-1)===47;)n--;return n===e.length?e:e.slice(0,n)}var Ke=e=>Ge(e).replace(/^\/*/,`/`),qe=e=>!e||e===`?`?``:e.startsWith(`?`)?e:`?`+e,Je=e=>!e||e===`#`?``:e.startsWith(`#`)?e:`#`+e,Ye=class{constructor(e,t,n,r=!1){this.status=e,this.statusText=t||``,this.internal=r,n instanceof Error?(this.data=n.toString(),this.error=n):this.data=n}};function Xe(e){return e!=null&&typeof e.status==`number`&&typeof e.statusText==`string`&&typeof e.internal==`boolean`&&`data`in e}function Ze(e){return We(e.map(e=>e.route.path).filter(Boolean))||`/`}var Qe=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;function $e(e,t){let n=e;if(typeof n!=`string`||!y.test(n))return{absoluteURL:void 0,isExternal:!1,to:n};let r=n,i=!1;if(Qe)try{let e=new URL(window.location.href),r=b.test(n)?new URL(ee(n,e.protocol)):new URL(n),a=Ie(r.pathname,t);r.origin===e.origin&&a!=null?n=a+r.search+r.hash:i=!0}catch{ie(!1,`<Link to="${n}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:r,isExternal:i,to:n}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);var et=[`POST`,`PUT`,`PATCH`,`DELETE`];new Set(et);var tt=[`GET`,...et];new Set(tt);var nt=[`about:`,`blob:`,`chrome:`,`chrome-untrusted:`,`content:`,`data:`,`devtools:`,`file:`,`filesystem:`,`javascript:`];function rt(e){try{return nt.includes(new URL(e).protocol)}catch{return!1}}var it=_.createContext(null);it.displayName=`DataRouter`;var at=_.createContext(null);at.displayName=`DataRouterState`;var ot=_.createContext(!1);function st(){return _.useContext(ot)}var ct=_.createContext({isTransitioning:!1});ct.displayName=`ViewTransition`;var lt=_.createContext(new Map);lt.displayName=`Fetchers`;var ut=_.createContext(null);ut.displayName=`Await`;var dt=_.createContext(null);dt.displayName=`Navigation`;var ft=_.createContext(null);ft.displayName=`Location`;var pt=_.createContext({outlet:null,matches:[],isDataRoute:!1});pt.displayName=`Route`;var mt=_.createContext(null);mt.displayName=`RouteError`;var ht=`REACT_ROUTER_ERROR`,gt=`REDIRECT`,_t=`ROUTE_ERROR_RESPONSE`;function vt(e){if(e.startsWith(`${ht}:${gt}:{`))try{let t=JSON.parse(e.slice(28));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`&&typeof t.location==`string`&&typeof t.reloadDocument==`boolean`&&typeof t.replace==`boolean`)return t}catch{}}function yt(e){if(e.startsWith(`${ht}:${_t}:{`))try{let t=JSON.parse(e.slice(40));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`)return new Ye(t.status,t.statusText,t.data)}catch{}}function bt(e,{relative:t}={}){x(xt(),`useHref() may be used only in the context of a <Router> component.`);let{basename:n,navigator:r}=_.useContext(dt),{hash:i,pathname:a,search:o}=Ot(e,{relative:t}),s=a;return n!==`/`&&(s=a===`/`?n:We([n,a])),r.createHref({pathname:s,search:o,hash:i})}function xt(){return _.useContext(ft)!=null}function St(){return x(xt(),`useLocation() may be used only in the context of a <Router> component.`),_.useContext(ft).location}var Ct=`You should call navigate() in a React.useEffect(), not when your component is first rendered.`;function wt(e){_.useContext(dt).static||_.useLayoutEffect(e)}function Tt(){let{isDataRoute:e}=_.useContext(pt);return e?Gt():Et()}function Et(){x(xt(),`useNavigate() may be used only in the context of a <Router> component.`);let e=_.useContext(it),{basename:t,navigator:n}=_.useContext(dt),{matches:r}=_.useContext(pt),{pathname:i}=St(),a=JSON.stringify(Ve(r)),o=_.useRef(!1);return wt(()=>{o.current=!0}),_.useCallback((r,s={})=>{if(ie(o.current,Ct),!o.current)return;if(typeof r==`number`){n.go(r);return}let c=He(r,JSON.parse(a),i,s.relative===`path`);e==null&&t!==`/`&&(c.pathname=c.pathname===`/`?t:We([t,c.pathname])),ge(typeof r==`string`?r:se(r),n.createHref(c),fe(n),`reject`),(s.replace?n.replace:n.push)(c,s.state,s)},[t,n,a,i,e])}_.createContext(null);function Dt(){let{matches:e}=_.useContext(pt);return e[e.length-1]?.params??{}}function Ot(e,{relative:t}={}){let{matches:n}=_.useContext(pt),{pathname:r}=St(),i=JSON.stringify(Ve(n));return _.useMemo(()=>He(e,JSON.parse(i),r,t===`path`),[e,i,r,t])}function kt(e,t){return At(e,t)}function At(e,t,n){x(xt(),`useRoutes() may be used only in the context of a <Router> component.`);let{navigator:r}=_.useContext(dt),{matches:i}=_.useContext(pt),a=i[i.length-1],o=a?a.params:{},s=a?a.pathname:`/`,c=a?a.pathnameBase:`/`,l=a&&a.route;{let e=l&&l.path||``;qt(s,!l||e.endsWith(`*`)||e.endsWith(`*?`),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${s}" (under <Route path="${e}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${e}"> to <Route path="${e===`/`?`*`:`${e}/*`}">.`)}let u=St(),d;if(t){let e=typeof t==`string`?ce(t):t;x(c===`/`||e.pathname?.startsWith(c),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${c}" but pathname "${e.pathname}" was given in the \`location\` prop.`),d=e}else d=u;let f=d.pathname||`/`,p=f;if(c!==`/`){let e=c.replace(/^\//,``).split(`/`);p=`/`+f.replace(/^\//,``).split(`/`).slice(e.length).join(`/`)}let m=n&&n.state.matches.length?n.state.matches.map(e=>Object.assign(e,{route:n.manifest[e.route.id]||e.route})):_e(e,{pathname:p});ie(l||m!=null,`No routes matched location "${d.pathname}${d.search}${d.hash}" `),ie(m==null||m[m.length-1].route.element!==void 0||m[m.length-1].route.Component!==void 0||m[m.length-1].route.lazy!==void 0,`Matched leaf route at location "${d.pathname}${d.search}${d.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let h=Lt(m&&m.map(e=>Object.assign({},e,{params:Object.assign({},o,e.params),pathname:We([c,r.encodeLocation?r.encodeLocation(e.pathname.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathname]),pathnameBase:e.pathnameBase===`/`?c:We([c,r.encodeLocation?r.encodeLocation(e.pathnameBase.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathnameBase])})),i,n);return t&&h?_.createElement(ft.Provider,{value:{location:{pathname:`/`,search:``,hash:``,state:null,key:`default`,mask:void 0,...d},navigationType:`POP`}},h):h}function jt(){let e=Wt(),t=Xe(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,r=`rgba(200,200,200, 0.5)`,i={padding:`0.5rem`,backgroundColor:r},a={padding:`2px 4px`,backgroundColor:r},o=null;return console.error(`Error handled by React Router default ErrorBoundary:`,e),o=_.createElement(_.Fragment,null,_.createElement(`p`,null,`💿 Hey developer 👋`),_.createElement(`p`,null,`You can provide a way better UX than this when your app throws errors by providing your own `,_.createElement(`code`,{style:a},`ErrorBoundary`),` or`,` `,_.createElement(`code`,{style:a},`errorElement`),` prop on your route.`)),_.createElement(_.Fragment,null,_.createElement(`h2`,null,`Unexpected Application Error!`),_.createElement(`h3`,{style:{fontStyle:`italic`}},t),n?_.createElement(`pre`,{style:i},n):null,o)}var Mt=_.createElement(jt,null),Nt=class extends _.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!==`idle`&&e.revalidation===`idle`?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error===void 0?t.error:e.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){this.props.onError?this.props.onError(e,t):console.error(`React Router caught the following error during render`,e)}render(){let e=this.state.error;if(this.context&&typeof e==`object`&&e&&`digest`in e&&typeof e.digest==`string`){let t=yt(e.digest);t&&(e=t)}let t=e===void 0?this.props.children:_.createElement(pt.Provider,{value:this.props.routeContext},_.createElement(mt.Provider,{value:e,children:this.props.component}));return this.context?_.createElement(Ft,{error:e},t):t}};Nt.contextType=ot;var Pt=new WeakMap;function Ft({children:e,error:t}){let{basename:n,navigator:r}=_.useContext(dt);if(typeof t==`object`&&t&&`digest`in t&&typeof t.digest==`string`){let e=vt(t.digest);if(e){let i=Pt.get(t);if(i)throw i;let a=$e(e.location,n),o=a.absoluteURL||a.to;if(ge(e.location,o,fe(r),`allow-explicit`),rt(o))throw Error(`Invalid redirect location`);if(Qe&&!Pt.get(t)){if(a.isExternal||e.reloadDocument)window.location.href=o;else{let n=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(a.to,{replace:e.replace}));throw Pt.set(t,n),n}}return _.createElement(`meta`,{httpEquiv:`refresh`,content:`0;url=${o}`})}}return e}function It({routeContext:e,match:t,children:n}){let r=_.useContext(it);return r&&r.static&&r.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=t.route.id),_.createElement(pt.Provider,{value:e},n)}function Lt(e,t=[],n){let r=n?.state;if(e==null){if(!r)return null;if(r.errors)e=r.matches;else if(t.length===0&&!r.initialized&&r.matches.length>0)e=r.matches;else return null}let i=e,a=r?.errors;if(a!=null){let e=i.findIndex(e=>e.route.id&&a?.[e.route.id]!==void 0);x(e>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(a).join(`,`)}`),i=i.slice(0,Math.min(i.length,e+1))}let o=!1,s=-1;if(n&&r){o=r.renderFallback;for(let e=0;e<i.length;e++){let t=i[e];if((t.route.HydrateFallback||t.route.hydrateFallbackElement)&&(s=e),t.route.id){let{loaderData:e,errors:a}=r,c=t.route.loader&&!e.hasOwnProperty(t.route.id)&&(!a||a[t.route.id]===void 0);if(t.route.lazy||c){n.isStatic&&(o=!0),i=s>=0?i.slice(0,s+1):[i[0]];break}}}}let c=n?.onError,l=r&&c?(e,t)=>{c(e,{location:r.location,params:r.matches?.[0]?.params??{},pattern:Ze(r.matches),errorInfo:t})}:void 0;return i.reduceRight((e,n,c)=>{let u,d=!1,f=null,p=null;r&&(u=a&&n.route.id?a[n.route.id]:void 0,f=n.route.errorElement||Mt,o&&(s<0&&c===0?(qt(`route-fallback`,!1,"No `HydrateFallback` element provided to render during initial hydration"),d=!0,p=null):s===c&&(d=!0,p=n.route.hydrateFallbackElement||null)));let m=t.concat(i.slice(0,c+1)),h=()=>{let t;return t=u?f:d?p:n.route.Component?_.createElement(n.route.Component,null):n.route.element?n.route.element:e,_.createElement(It,{match:n,routeContext:{outlet:e,matches:m,isDataRoute:r!=null},children:t})};return r&&(n.route.ErrorBoundary||n.route.errorElement||c===0)?_.createElement(Nt,{location:r.location,revalidation:r.revalidation,component:f,error:u,children:h(),routeContext:{outlet:null,matches:m,isDataRoute:!0},onError:l}):h()},null)}function Rt(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function zt(e){let t=_.useContext(it);return x(t,Rt(e)),t}function Bt(e){let t=_.useContext(at);return x(t,Rt(e)),t}function Vt(e){let t=_.useContext(pt);return x(t,Rt(e)),t}function Ht(e){let t=Vt(e),n=t.matches[t.matches.length-1];return x(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}function Ut(){return Ht(`useRouteId`)}function Wt(){let e=_.useContext(mt),t=Bt(`useRouteError`),n=Ht(`useRouteError`);return e===void 0?t.errors?.[n]:e}function Gt(){let{router:e}=zt(`useNavigate`),t=Ht(`useNavigate`),n=_.useRef(!1);return wt(()=>{n.current=!0}),_.useCallback(async(r,i={})=>{ie(n.current,Ct),n.current&&(typeof r==`number`?await e.navigate(r):await e.navigate(r,{fromRouteId:t,...i}))},[e,t])}var Kt={};function qt(e,t,n){!t&&!Kt[e]&&(Kt[e]=!0,ie(!1,n))}_.memo(Jt);function Jt({routes:e,manifest:t,future:n,state:r,isStatic:i,onError:a}){return At(e,void 0,{manifest:t,state:r,isStatic:i,onError:a,future:n})}function Yt({to:e,replace:t,state:n,relative:r}){x(xt(),`<Navigate> may be used only in the context of a <Router> component.`);let{static:i,navigator:a}=_.useContext(dt);ie(!i,`<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.`);let{matches:o}=_.useContext(pt),{pathname:s}=St(),c=Tt(),l=He(e,Ve(o),s,r===`path`);ge(typeof e==`string`?e:se(e),a.createHref(l),fe(a),`reject`);let u=JSON.stringify(l);return _.useEffect(()=>{c(JSON.parse(u),{replace:t,state:n,relative:r})},[c,u,r,t,n]),null}function Xt(e){x(!1,`A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.`)}function Zt({basename:e=`/`,children:t=null,location:n,navigationType:r=`POP`,navigator:i,static:a=!1,useTransitions:o}){x(!xt(),`You cannot render a <Router> inside another <Router>. You should never have more than one in your app.`);let s=e.replace(/^\/*/,`/`),c=_.useMemo(()=>({basename:s,navigator:i,static:a,useTransitions:o,future:{}}),[s,i,a,o]);typeof n==`string`&&(n=ce(n));let{pathname:l=`/`,search:u=``,hash:d=``,state:f=null,key:p=`default`,mask:m}=n,h=_.useMemo(()=>{let e=Ie(l,s);return e==null?null:{location:{pathname:e,search:u,hash:d,state:f,key:p,mask:m},navigationType:r}},[s,l,u,d,f,p,r,m]);return ie(h!=null,`<Router basename="${s}"> is not able to match the URL "${l}${u}${d}" because it does not start with the basename, so the <Router> won't render anything.`),h==null?null:_.createElement(dt.Provider,{value:c},_.createElement(ft.Provider,{children:t,value:h}))}function Qt({children:e,location:t}){return kt($t(e),t)}_.Component;function $t(e,t=[]){let n=[];return _.Children.forEach(e,(e,r)=>{if(!_.isValidElement(e))return;let i=[...t,r];if(e.type===_.Fragment){n.push.apply(n,$t(e.props.children,i));return}x(e.type===Xt,`[${typeof e.type==`string`?e.type:e.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),x(!e.props.index||!e.props.children,`An index route cannot have child routes.`);let a={id:e.props.id||i.join(`-`),caseSensitive:e.props.caseSensitive,element:e.props.element,Component:e.props.Component,index:e.props.index,path:e.props.path,middleware:e.props.middleware,loader:e.props.loader,action:e.props.action,hydrateFallbackElement:e.props.hydrateFallbackElement,HydrateFallback:e.props.HydrateFallback,errorElement:e.props.errorElement,ErrorBoundary:e.props.ErrorBoundary,hasErrorBoundary:e.props.hasErrorBoundary===!0||e.props.ErrorBoundary!=null||e.props.errorElement!=null,shouldRevalidate:e.props.shouldRevalidate,handle:e.props.handle,lazy:e.props.lazy};e.props.children&&(a.children=$t(e.props.children,i)),n.push(a)}),n}var en=`get`,tn=`application/x-www-form-urlencoded`;function nn(e){return typeof HTMLElement<`u`&&e instanceof HTMLElement}function rn(e){return nn(e)&&e.tagName.toLowerCase()===`button`}function an(e){return nn(e)&&e.tagName.toLowerCase()===`form`}function on(e){return nn(e)&&e.tagName.toLowerCase()===`input`}function T(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function sn(e,t){return e.button===0&&(!t||t===`_self`)&&!T(e)}var cn=null;function ln(){if(cn===null)try{new FormData(document.createElement(`form`),0),cn=!1}catch{cn=!0}return cn}var un=new Set([`application/x-www-form-urlencoded`,`multipart/form-data`,`text/plain`]);function dn(e){return e!=null&&!un.has(e)?(ie(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${tn}"`),null):e}function fn(e,t){let n,r,i,a,o;if(an(e)){let o=e.getAttribute(`action`);r=o?Ie(o,t):null,n=e.getAttribute(`method`)||en,i=dn(e.getAttribute(`enctype`))||tn,a=new FormData(e)}else if(rn(e)||on(e)&&(e.type===`submit`||e.type===`image`)){let o=e.form;if(o==null)throw Error(`Cannot submit a <button> or <input type="submit"> without a <form>`);let s=e.getAttribute(`formaction`)||o.getAttribute(`action`);if(r=s?Ie(s,t):null,n=e.getAttribute(`formmethod`)||o.getAttribute(`method`)||en,i=dn(e.getAttribute(`formenctype`))||dn(o.getAttribute(`enctype`))||tn,a=new FormData(o,e),!ln()){let{name:t,type:n,value:r}=e;if(n===`image`){let e=t?`${t}.`:``;a.append(`${e}x`,`0`),a.append(`${e}y`,`0`)}else t&&a.append(t,r)}}else if(nn(e))throw Error(`Cannot submit element that is not <form>, <button>, or <input type="submit|image">`);else n=en,r=null,i=tn,o=e;return a&&i===`text/plain`&&(o=a,a=void 0),{action:r,method:n.toLowerCase(),encType:i,formData:a,body:o}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);function pn(e,t){if(e===!1||e==null)throw Error(t)}function mn(e,t,n,r){let i=typeof e==`string`?new URL(e,typeof window>`u`?`server://singlefetch/`:window.location.origin):e;return i.pathname=n?i.pathname.endsWith(`/`)?`${i.pathname}_.${r}`:`${i.pathname}.${r}`:i.pathname===`/`?`_root.${r}`:t&&Ie(i.pathname,t)===`/`?`${Ge(t)}/_root.${r}`:`${Ge(i.pathname)}.${r}`,i}async function hn(e,t){if(e.id in t)return t[e.id];try{let n=await import(e.module);return t[e.id]=n,n}catch(t){return console.error(`Error loading route module \`${e.module}\`, reloading page...`),console.error(t),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function gn(e){return e!=null&&typeof e.page==`string`}function _n(e){return e==null?!1:e.href==null?e.rel===`preload`&&typeof e.imageSrcSet==`string`&&typeof e.imageSizes==`string`:typeof e.rel==`string`&&typeof e.href==`string`}async function vn(e,t,n){return Cn((await Promise.all(e.map(async e=>{let r=t.routes[e.route.id];if(r){let e=await hn(r,n);return e.links?e.links():[]}return[]}))).flat(1).filter(_n).filter(e=>e.rel===`stylesheet`||e.rel===`preload`).map(e=>e.rel===`stylesheet`?{...e,rel:`prefetch`,as:`style`}:{...e,rel:`prefetch`}))}function yn(e,t,n,r,i,a){let o=(e,t)=>!n[t]||e.route.id!==n[t].route.id,s=(e,t)=>n[t].pathname!==e.pathname||n[t].route.path?.endsWith(`*`)&&n[t].params[`*`]!==e.params[`*`];return a===`assets`?t.filter((e,t)=>o(e,t)||s(e,t)):a===`data`?t.filter((t,a)=>{let c=r.routes[t.route.id];if(!c||!c.hasLoader)return!1;if(o(t,a)||s(t,a))return!0;if(t.route.shouldRevalidate){let r=t.route.shouldRevalidate({currentUrl:new URL(i.pathname+i.search+i.hash,window.origin),currentParams:n[0]?.params||{},nextUrl:new URL(e,window.origin),nextParams:t.params,defaultShouldRevalidate:!0});if(typeof r==`boolean`)return r}return!0}):[]}function bn(e,t,{includeHydrateFallback:n}={}){return xn(e.map(e=>{let r=t.routes[e.route.id];if(!r)return[];let i=[r.module];return r.clientActionModule&&(i=i.concat(r.clientActionModule)),r.clientLoaderModule&&(i=i.concat(r.clientLoaderModule)),n&&r.hydrateFallbackModule&&(i=i.concat(r.hydrateFallbackModule)),r.imports&&(i=i.concat(r.imports)),i}).flat(1))}function xn(e){return[...new Set(e)]}function Sn(e){let t={},n=Object.keys(e).sort();for(let r of n)t[r]=e[r];return t}function Cn(e,t){let n=new Set,r=new Set(t);return e.reduce((e,i)=>{if(t&&!gn(i)&&i.as===`script`&&i.href&&r.has(i.href))return e;let a=JSON.stringify(Sn(i));return n.has(a)||(n.add(a),e.push({key:a,link:i})),e},[])}function wn(){let e=_.useContext(it);return pn(e,`You must render this element inside a <DataRouterContext.Provider> element`),e}function Tn(){let e=_.useContext(at);return pn(e,`You must render this element inside a <DataRouterStateContext.Provider> element`),e}var En=_.createContext(void 0);En.displayName=`FrameworkContext`;function Dn(){let e=_.useContext(En);return pn(e,`You must render this element inside a <HydratedRouter> element`),e}function On(e,t){let n=_.useContext(En),[r,i]=_.useState(!1),[a,o]=_.useState(!1),{onFocus:s,onBlur:c,onMouseEnter:l,onMouseLeave:u,onTouchStart:d}=t,f=_.useRef(null);_.useEffect(()=>{if(e===`render`&&o(!0),e===`viewport`){let e=new IntersectionObserver(e=>{e.forEach(e=>{o(e.isIntersecting)})},{threshold:.5});return f.current&&e.observe(f.current),()=>{e.disconnect()}}},[e]),_.useEffect(()=>{if(r){let e=setTimeout(()=>{o(!0)},100);return()=>{clearTimeout(e)}}},[r]);let p=()=>{i(!0)},m=()=>{i(!1),o(!1)};return n?e===`intent`?[a,f,{onFocus:kn(s,p),onBlur:kn(c,m),onMouseEnter:kn(l,p),onMouseLeave:kn(u,m),onTouchStart:kn(d,p)}]:[a,f,{}]:[!1,f,{}]}function kn(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function An({page:e,...t}){let n=st(),{nonce:r}=Dn(),{router:i}=wn(),a=_.useMemo(()=>_e(i.routes,e,i.basename),[i.routes,e,i.basename]);return a?(t.nonce==null&&r&&(t={...t,nonce:r}),n?_.createElement(Mn,{page:e,matches:a,...t}):_.createElement(Nn,{page:e,matches:a,...t})):null}function jn(e){let{manifest:t,routeModules:n}=Dn(),[r,i]=_.useState([]);return _.useEffect(()=>{let r=!1;return vn(e,t,n).then(e=>{r||i(e)}),()=>{r=!0}},[e,t,n]),r}function Mn({page:e,matches:t,...n}){let r=St(),{future:i}=Dn(),{basename:a}=wn(),o=_.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=mn(e,a,i.v8_trailingSlashAwareDataRequests,`rsc`),o=!1,s=[];for(let e of t)typeof e.route.shouldRevalidate==`function`?o=!0:s.push(e.route.id);return o&&s.length>0&&n.searchParams.set(`_routes`,s.join(`,`)),[n.pathname+n.search]},[a,i.v8_trailingSlashAwareDataRequests,e,r,t]);return _.createElement(_.Fragment,null,o.map(e=>_.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})))}function Nn({page:e,matches:t,...n}){let r=St(),{future:i,manifest:a,routeModules:o}=Dn(),{basename:s}=wn(),{loaderData:c,matches:l}=Tn(),u=_.useMemo(()=>yn(e,t,l,a,r,`data`),[e,t,l,a,r]),d=_.useMemo(()=>yn(e,t,l,a,r,`assets`),[e,t,l,a,r]),f=_.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=new Set,l=!1;if(t.forEach(e=>{let t=a.routes[e.route.id];t&&t.hasLoader&&(!u.some(t=>t.route.id===e.route.id)&&e.route.id in c&&o[e.route.id]?.shouldRevalidate||t.hasClientLoader?l=!0:n.add(e.route.id))}),n.size===0)return[];let d=mn(e,s,i.v8_trailingSlashAwareDataRequests,`data`);return l&&n.size>0&&d.searchParams.set(`_routes`,t.filter(e=>n.has(e.route.id)).map(e=>e.route.id).join(`,`)),[d.pathname+d.search]},[s,i.v8_trailingSlashAwareDataRequests,c,r,a,u,t,e,o]),p=_.useMemo(()=>bn(d,a),[d,a]),m=jn(d);return _.createElement(_.Fragment,null,f.map(e=>_.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})),p.map(e=>_.createElement(`link`,{key:e,rel:`modulepreload`,href:e,...n})),m.map(({key:e,link:t})=>_.createElement(`link`,{key:e,nonce:n.nonce,...t,crossOrigin:t.crossOrigin??n.crossOrigin})))}function Pn(...e){return t=>{e.forEach(e=>{typeof e==`function`?e(t):e!=null&&(e.current=t)})}}_.Component;var Fn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;try{Fn&&(window.__reactRouterVersion=`7.18.7`)}catch{}function In({basename:e,children:t,useTransitions:n,window:r}){let i=_.useRef();i.current??=re({window:r,v5Compat:!0});let a=i.current,[o,s]=_.useState({action:a.action,location:a.location}),c=_.useCallback(e=>{n===!1?s(e):_.startTransition(()=>s(e))},[n]);return _.useLayoutEffect(()=>a.listen(c),[a,c]),_.createElement(Zt,{basename:e,children:t,location:o.location,navigationType:o.action,navigator:a,useTransitions:n})}var E=_.forwardRef(function({onClick:e,discover:t=`render`,prefetch:n=`none`,relative:r,reloadDocument:i,replace:a,mask:o,state:s,target:c,to:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m){let{basename:h,navigator:g,useTransitions:v}=_.useContext(dt),b=typeof l==`string`&&y.test(l),ee=$e(l,h);l=ee.to;let te=bt(l,{relative:r}),ne=St(),re=null;if(o){let e=He(o,[],ne.mask?ne.mask.pathname:`/`,!0);h!==`/`&&(e.pathname=e.pathname===`/`?h:We([h,e.pathname])),re=g.createHref(e)}let[x,ie,S]=On(n,p),ae=Vn(l,{replace:a,mask:o,state:s,target:c,preventScrollReset:u,relative:r,viewTransition:d,defaultShouldRevalidate:f,useTransitions:v});function oe(t){e&&e(t),t.defaultPrevented||ae(t)}let se=!(ee.isExternal||i),ce=(se?re:void 0)||ee.absoluteURL||te;he(ce);let le=_.createElement(`a`,{...p,...S,href:ce,onClick:se?oe:e,ref:Pn(m,ie),target:c,"data-discover":!b&&t===`render`?`true`:void 0});return x&&!b?_.createElement(_.Fragment,null,le,_.createElement(An,{page:te})):le});E.displayName=`Link`;var Ln=_.forwardRef(function({"aria-current":e=`page`,caseSensitive:t=!1,className:n=``,end:r=!1,style:i,to:a,viewTransition:o,children:s,...c},l){let u=Ot(a,{relative:c.relative}),d=St(),f=_.useContext(at),{navigator:p,basename:m}=_.useContext(dt),h=f!=null&&Kn(u)&&o===!0,g=p.encodeLocation?p.encodeLocation(u).pathname:u.pathname,v=d.pathname,y=f&&f.navigation&&f.navigation.location?f.navigation.location.pathname:null;t||(v=v.toLowerCase(),y=y?y.toLowerCase():null,g=g.toLowerCase()),y&&m&&(y=Ie(y,m)||y);let b=g!==`/`&&g.endsWith(`/`)?g.length-1:g.length,ee=v===g||!r&&v.startsWith(g)&&v.charAt(b)===`/`,te=y!=null&&(y===g||!r&&y.startsWith(g)&&y.charAt(g.length)===`/`),ne={isActive:ee,isPending:te,isTransitioning:h},re=ee?e:void 0,x;x=typeof n==`function`?n(ne):[n,ee?`active`:null,te?`pending`:null,h?`transitioning`:null].filter(Boolean).join(` `);let ie=typeof i==`function`?i(ne):i;return _.createElement(E,{...c,"aria-current":re,className:x,ref:l,style:ie,to:a,viewTransition:o},typeof s==`function`?s(ne):s)});Ln.displayName=`NavLink`;var Rn=_.forwardRef(({discover:e=`render`,fetcherKey:t,navigate:n,reloadDocument:r,replace:i,state:a,method:o=en,action:s,onSubmit:c,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m)=>{let{useTransitions:h}=_.useContext(dt),g=Wn(),v=Gn(s,{relative:l}),b=o.toLowerCase()===`get`?`get`:`post`,ee=typeof s==`string`&&y.test(s);return _.createElement(`form`,{ref:m,method:b,action:v,onSubmit:r?c:e=>{if(c&&c(e),e.defaultPrevented)return;e.preventDefault();let r=e.nativeEvent.submitter,s=r?.getAttribute(`formmethod`)||o,p=()=>g(r||e.currentTarget,{fetcherKey:t,method:s,navigate:n,replace:i,state:a,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f});h&&n!==!1?_.startTransition(()=>p()):p()},...p,"data-discover":!ee&&e===`render`?`true`:void 0})});Rn.displayName=`Form`;function zn(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Bn(e){let t=_.useContext(it);return x(t,zn(e)),t}function Vn(e,{target:t,replace:n,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c,useTransitions:l}={}){let u=Tt(),d=St(),f=Ot(e,{relative:o});return _.useCallback(p=>{if(sn(p,t)){p.preventDefault();let t=n===void 0?se(d)===se(f):n,m=()=>u(e,{replace:t,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c});l?_.startTransition(()=>m()):m()}},[d,u,f,n,r,i,t,e,a,o,s,c,l])}var Hn=0,Un=()=>`__${String(++Hn)}__`;function Wn(){let{router:e}=Bn(`useSubmit`),{basename:t}=_.useContext(dt),n=Ut(),r=e.fetch,i=e.navigate;return _.useCallback(async(e,a={})=>{let{action:o,method:s,encType:c,formData:l,body:u}=fn(e,t);if(a.navigate===!1){let e=a.fetcherKey||Un();await r(e,n,a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,flushSync:a.flushSync})}else await i(a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,replace:a.replace,state:a.state,fromRouteId:n,flushSync:a.flushSync,viewTransition:a.viewTransition})},[r,i,t,n])}function Gn(e,{relative:t}={}){let{basename:n}=_.useContext(dt),r=_.useContext(pt);x(r,`useFormAction must be used inside a RouteContext`);let[i]=r.matches.slice(-1),a={...Ot(e||`.`,{relative:t})},o=St();if(e==null){a.search=o.search;let e=new URLSearchParams(a.search),t=e.getAll(`index`);if(t.some(e=>e===``)){e.delete(`index`),t.filter(e=>e).forEach(t=>e.append(`index`,t));let n=e.toString();a.search=n?`?${n}`:``}}(!e||e===`.`)&&i.route.index&&(a.search=a.search?a.search.replace(/^\?/,`?index&`):`?index`),n!==`/`&&(a.pathname=a.pathname===`/`?n:We([n,a.pathname]));let s=se(a);return he(s),s}function Kn(e,{relative:t}={}){let n=_.useContext(ct);x(n!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:r}=Bn(`useViewTransitionState`),i=Ot(e,{relative:t});if(!n.isTransitioning)return!1;let a=Ie(n.currentLocation.pathname,r)||n.currentLocation.pathname,o=Ie(n.nextLocation.pathname,r)||n.nextLocation.pathname;return Me(i.pathname,o)!=null||Me(i.pathname,a)!=null}var qn=`Static public-data research prototype · No operational action`,Jn=`Uses synthetic incident context, frozen verifier records, and checked public CTI excerpts. No live graph, private telemetry, operational system, or automated action is connected.`,Yn=`Frozen evidence records · Synthetic operational context · Human review only`,Xn=`Scenarios`,Zn=`Reset demo clears the local review, your exploration, and the tour position. Frozen evidence records stay unchanged.`,Qn=[{origin:`FROZEN_VERIFIER`,text:`A recorded output from a completed verifier run. It is not a live graph result and it does not establish objective truth.`},{origin:`JUSTIFICATION_PROFILE`,text:`Categorical limits on evidence, source scope, time, and conflict for a governed assertion.`},{origin:`PUBLIC_SOURCE`,text:`A checked excerpt from a public cyber threat intelligence source.`},{origin:`REGISTERED_EXACT_TEMPLATE`,text:`A claim stored in the exact-template registry.`},{origin:`BENCHMARK_GOLD`,text:`Gold metadata kept for audit comparison. It is not the practitioner verdict.`},{origin:`ILLUSTRATIVE_UI`,text:`Interface copy written for this demonstrator. Synthetic scenario and Curated mapping are presentation types of this origin, not separate origins.`},{origin:`HUMAN_INPUT`,text:`A person’s judgement. It does not change the verifier record.`},{origin:`CONCEPTUAL_FUTURE`,text:`A planned function. This prototype does not perform it.`}],$n=e=>{let t,n=new Set,r=(e,r)=>{let i=typeof e==`function`?e(t):e;if(!Object.is(i,t)){let e=t;t=r??(typeof i!=`object`||!i)?i:Object.assign({},t,i),n.forEach(n=>n(t,e))}},i=()=>t,a={setState:r,getState:i,getInitialState:()=>o,subscribe:e=>(n.add(e),()=>n.delete(e))},o=t=e(r,i,a);return a},er=(e=>e?$n(e):$n),tr=e=>e;function nr(e,t=tr){let n=_.useSyncExternalStore(e.subscribe,_.useCallback(()=>t(e.getState()),[e,t]),()=>t(e.getInitialState()));return _.useDebugValue(n),n}var rr=`Formative reviewer judgment. This does not alter the verifier, graph, benchmark, assertion lifecycle, or operational system.`,ir=`Reviewer input is kept only in the current browser session and is cleared on refresh.`,ar=`The human judgment concerns the intended use of the available justification. It does not replace or rewrite the technical verdict.`,or=`This prototype does not establish organisation-specific context or authorise automated action. Select a non-executing review decision or escalate for further governance.`,sr=`This reliance decision is unavailable for Automated defensive action. None of the available decisions authorises automated execution.`,cr=`Local review recorded`,lr=`Review summary ready`,ur=`Human judgment recorded for this browser session`,dr=`No operational action was executed`,fr=`Automated action authorised: No`,pr=`Production action: None`,mr=`Review recorded locally at`,hr=`No local review has been recorded in this browser session.`,gr=`Do not enter confidential, personal, or organisation-sensitive information.`,_r=`Illustrative presentation guidance`,vr={containment:`This intended use may affect service availability. Public CTI does not establish asset exposure, service dependency, rollback feasibility, or operational authority.`,customer:`External communication should preserve source scope, unresolved attribution, and organisational approval requirements.`,attribution:`Public attribution requires stronger and independently reviewed identity evidence than the current source-scoped and unresolved record provides.`},yr=[`qualified-lead`,`limitation`],br=`What evidence, dependency, uncertainty, or operational consequence most influenced this decision?`,xr=`NONE`,Sr=`The external feedback form has not yet been configured.`,Cr=`Prototype feedback is separate from the local review summary.`,wr=`cti-evidence-studio-review-SIM-2026-014.json`,Tr=[{id:`hunting`,label:`Exploratory threat hunting`,explanation:`Use the assessment as a qualified lead to guide further investigation.`},{id:`note`,label:`Internal incident note`,explanation:`Record supported and unresolved components for internal technical review.`},{id:`briefing`,label:`Executive briefing`,explanation:`Summarise the assessment for decision-makers with explicit limitations.`},{id:`customer`,label:`Customer communication`,explanation:`Communicate externally with careful evidence qualification and consequence awareness.`},{id:`attribution`,label:`Public attribution`,explanation:`Make a public actor-attribution statement requiring a high evidentiary threshold.`},{id:`escalation`,label:`Incident escalation`,explanation:`Escalate the case for additional investigation or senior review.`},{id:`containment`,label:`Containment recommendation`,explanation:`Recommend an operational action that may affect systems or services.`},{id:`automated`,label:`Automated defensive action`,explanation:`Permit a system to act without a contemporaneous human decision.`}],Er=[{id:`qualified-lead`,label:`Use supported components as a qualified lead`,explanation:`Follow the supported parts as a lead for further investigation.`},{id:`limitation`,label:`Use with an explicit limitation`,explanation:`Use the assessment only together with the stated limitation.`},{id:`telemetry`,label:`Seek local telemetry`,explanation:`Ask for local operational evidence before relying on the assessment.`},{id:`independent-attribution`,label:`Seek independent attribution evidence`,explanation:`Ask for a separate accepted identity assertion before relying on attribution.`},{id:`expert-review`,label:`Escalate for expert review`,explanation:`Send the case to a person with authority to review the unresolved parts.`},{id:`unsupported`,label:`Do not rely on unsupported components`,explanation:`Keep unsupported or unresolved components out of the reliance decision.`},{id:`no-action`,label:`Do not authorise operational action`,explanation:`Record that this review does not authorise isolation, patching, or other action.`}],Dr=[{id:`inventory`,label:`Current asset inventory`},{id:`version`,label:`Deployed software version`},{id:`endpoint`,label:`Local endpoint telemetry`},{id:`email`,label:`Email or message telemetry`},{id:`network`,label:`Network or proxy telemetry`},{id:`authentication`,label:`Authentication activity`},{id:`independent-attribution`,label:`Independent actor-attribution evidence`},{id:`exploitation`,label:`Current exploitation evidence`},{id:`dependencies`,label:`Service dependencies`},{id:`criticality`,label:`Business criticality`},{id:`maintenance`,label:`Change and maintenance constraints`},{id:`authority`,label:`Organisational authority`},{id:`other`,label:`Other evidence`}];function Or(e){return e.replace(/\s/g,``).length===0?`Enter a review rationale.`:e.replace(/\s/g,``).length<15?`Enter at least 15 characters.`:e.length>1e3?`Use at most 1,000 characters.`:null}function kr(e,t){return e.find(e=>e.id===t)?.label??``}var Ar=()=>({intendedUse:null,reliance:null,missing:[],otherEvidence:``,rationale:``});function jr(){return er((e,t)=>({draft:Ar(),recorded:null,focusForm:!1,setIntendedUse:t=>e(e=>({draft:{...e.draft,intendedUse:t,reliance:t===`automated`&&e.draft.reliance!==null&&yr.includes(e.draft.reliance)?null:e.draft.reliance}})),setReliance:t=>e(e=>({draft:{...e.draft,reliance:t}})),requestFormFocus:()=>e({focusForm:!0}),toggleMissing:t=>e(e=>{let n=e.draft.missing.includes(t);return{draft:{...e.draft,missing:n?e.draft.missing.filter(e=>e!==t):[...e.draft.missing,t],otherEvidence:t===`other`&&n?``:e.draft.otherEvidence}}}),setOtherEvidence:t=>e(e=>({draft:{...e.draft,otherEvidence:t}})),setRationale:t=>e(e=>({draft:{...e.draft,rationale:t}})),record:(n=new Date().toISOString())=>{let r=t().draft;e({recorded:{...r,missing:[...r.missing],recordedAt:n}})},reset:()=>e({draft:Ar(),recorded:null,focusForm:!1})}))}var Mr=jr();function Nr(e){return nr(Mr,e)}var Pr=`Start the guided tour`,Fr=`Open the review directly`,Ir=`A confident cyber assessment is not necessarily a justified one.`,Lr=`AI can combine supported facts, source-specific assessments, unresolved attribution, missing organisational context, and operational recommendations into one fluent paragraph.`,Rr=`Open the assessment`,zr=`About 3 minutes. Use the arrow keys or the Next button. You can leave the tour at any time.`,Br=`The tour does not lock anything. Phrases, evidence, and navigation stay available.`,Vr=[`Research implemented / frozen`,`PoC implemented`,`Demonstration-only`,`Future integration`,`Not implemented`],Hr=[{id:`problem`,title:`The problem`,short:`Problem`,to:`/`},{id:`assessment`,title:`The AI assessment`,short:`Assessment`,to:`/review/ai-incident`,phrase:null,focus:`paragraph`},{id:`claim`,title:`Open the claim`,short:`Claim`,to:`/review/ai-incident`,phrase:`B`,focus:`panel`},{id:`evidence`,title:`Follow the evidence`,short:`Evidence`,to:`/review/ai-incident`,phrase:`B`,focus:`reach`},{id:`gaps`,title:`Find the gaps`,short:`Gaps`,to:`/review/ai-incident`,phrase:`C`,focus:`reach`},{id:`qualification`,title:`Preserve the qualification`,short:`Qualify`,to:`/review/ai-incident/qualify`},{id:`judgment`,title:`Make the human judgment`,short:`Decide`,to:`/review/ai-incident/decide`},{id:`changed`,title:`What changed`,short:`Changed`,to:`/summary`}];function Ur(e,t){return`Chapter ${e+1}, ${t}`}var Wr=`Finish tour`,Gr=[{id:`proposes`,label:`AI proposes`,explanation:`An illustrative assessment is prepared in advance. No live model is called.`,status:`Demonstration-only`},{id:`qualifies`,label:`Governed evidence qualifies`,explanation:`Frozen verifier records qualify each mapped claim and keep source scope attached.`,status:`Research implemented / frozen`},{id:`decides`,label:`The human decides`,explanation:`A person chooses the intended use and records a reliance judgment in this browser.`,status:`PoC implemented`}],Kr={problem:[`A fluent paragraph can mix several evidence states that need to be checked separately.`],assessment:[`This paragraph sounds like one conclusion, but it contains several independently checkable claims.`,`Each underline style marks a different evidence state. Select any phrase to look inside.`],claim:[`One source supports the naming relationship. Source scope must be preserved.`],evidence:[`Follow the chain from the phrase to the source. Every step is a recorded link, not an inference.`],gaps:[`The APT28 identity leg remains unresolved, so the compound claim cannot receive full support.`,`Try “exploited” next: no accepted exploitation assertion was selected. That is unresolved, not contradicted.`],qualification:[`Source scope, unresolved limits, and the policy boundary stay visible in the qualified wording.`],judgment:[`Evidence qualification and authority to act are different questions.`,`Pick an intended use to see which phrases matter most for it. The studio never picks the decision for you.`],changed:[`Separate what the review changed in the wording from what the prototype did not do.`]},qr=[{id:`sources`,label:`Public CTI sources`,status:`Research implemented / frozen`,note:`Checked public excerpts are stored in the snapshot. The studio does not collect new sources.`},{id:`assertions`,label:`Governed assertions and provenance`,status:`Research implemented`,note:`Managed assertions and provenance come from the frozen records. The pipeline is not live.`},{id:`verification`,label:`Claim verification`,status:`Research implemented / frozen`,note:`The verifier ran on exact registered templates. Free-text verification is not implemented.`},{id:`justification`,label:`Structured justification`,status:`Research implemented / frozen`,note:`Justification profiles stay categorical. They are not combined into a numeric measure.`},{id:`review`,label:`Use-sensitive human review`,status:`PoC implemented`,note:`Intended use and reliance stay in this browser session and do not change the verifier.`},{id:`practitioner`,label:`Practitioner interface`,status:`PoC implemented`,note:`This studio is the practitioner interface. It reads the frozen snapshot only.`},{id:`illustrative`,label:`Illustrative incident and AI assessment`,status:`Demonstration-only`,note:`Southern Cross Utilities and the AI paragraph are prepared for the demonstration.`},{id:`mapping`,label:`Curated phrase mapping`,status:`Demonstration-only`,note:`A person prepared the association between phrases and registered claims.`},{id:`free-text`,label:`Automatic interpretation of arbitrary AI text`,status:`Future research`,note:`The verifier does not interpret arbitrary wording in this prototype.`},{id:`local-systems`,label:`Local SIEM / XDR / CMDB evidence`,status:`Future integration`,note:`No local operational evidence is connected.`},{id:`automated-action`,label:`Automated operational action`,status:`Not implemented`,note:`The prototype does not isolate, patch, or authorise an automated action.`},{id:`soc`,label:`Existing SOC workflow`,status:`Future integration`,note:`No operational system is connected. A live workflow connector is not implemented.`}],Jr=[`Demonstration-only: the illustrative AI paragraph is prepared copy, not a live model.`,`Not implemented: live collection, live models, private telemetry, and operational connectors.`],Yr=[`The AI paragraph was separated into reviewable claims.`,`Source scope was preserved.`,`Unresolved attribution was not promoted to fact.`,`Organisational exposure remained unassessed.`,`Action remained under human and policy authority.`],Xr=[`No claim was automatically accepted as truth.`,`No local telemetry was accessed.`,`No graph record was changed.`,`No system was isolated or patched.`,`No automated action was authorised.`],Zr=`A bounded public-data practitioner evaluation to assess clarity, usefulness, cognitive load, and appropriate reliance.`;function Qr(e){return Math.min(Math.max(e,0),Hr.length-1)}var $r=er(e=>({mode:null,chapterIndex:0,setMode:t=>e({mode:t}),setChapter:t=>e({chapterIndex:Qr(t)}),startGuided:()=>e({mode:`guided`,chapterIndex:0}),startDirect:()=>e({mode:`direct`}),exit:()=>e({mode:`direct`}),restart:()=>e({mode:`guided`,chapterIndex:0})}));function ei(e){return nr($r,e)}var ti=e=>(e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join(`-`).toLowerCase();function ni(e,t,n=[]){if(t==null)throw Error(`[lucide]: iconNode is required when icon name is used`);return{name:ti(e),size:24,node:t,...n.length>0?{aliases:n}:{}}}var ri=e=>{let t=``,n=!1;for(let r of e)r===`-`||r===`_`||r<=` `?n=t.length>0:(t.length===0?t+=r.toLowerCase():t+=n?r.toUpperCase():r,n=!1);return t},ii=e=>{let t=ri(e);return t.charAt(0).toUpperCase()+t.slice(1)},ai=(...e)=>{let t=new Set;for(let n of e)if(typeof n==`string`)for(let e of n.split(/\s+/))e&&t.add(e);return[...t].join(` `)},oi={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`};function si(e){return e!=null}function ci(e,t={}){let n=t.attributeNames??{},r=e=>n[e]??e,i=e.size??e.width??oi.width,a=e.size??e.height??oi.height,o=e.aliases?.filter(e=>typeof e==`string`&&e.trim()!==``).map(e=>`lucide-${e}`)??[],s=[...e.name?[`lucide-${e.name}`]:[],...o],c=t.className?.split(` `).filter(Boolean)??[],l=t.includeDefaultClasses===!1?ai(...c):ai(`lucide`,...s,...c),u=t.strokeWidth??oi[`stroke-width`];if(t.absoluteStrokeWidth){let n=Number(u)*Number(e.size??e.width??oi.width)/Number(t.size??t.width??oi.width);Number.isFinite(n)&&(u=n)}return[`svg`,{...Object.entries(oi).reduce((e,[t,n])=>(e[r(t)]=n,e),{}),...`color`in t&&t.color&&{[r(`stroke`)]:t.color},...`size`in t&&si(t.size)&&{[r(`width`)]:t.size,[r(`height`)]:t.size},...`width`in t&&si(t.width)&&{[r(`width`)]:t.width},...`height`in t&&si(t.height)&&{[r(`height`)]:t.height},[r(`stroke-width`)]:u,...l&&{[r(`class`)]:l},[r(`viewBox`)]:`0 0 ${i} ${a}`,...t.hasA11yProp===!1?{[r(`aria-hidden`)]:`true`}:{},...`attributes`in t&&t.attributes},e.node.map(e=>{let[n,i,a]=e,o=t.nonScalingStroke?{[r(`vector-effect`)]:`non-scaling-stroke`,...i}:i;return a?[n,o,a]:[n,o]})]}function li(e,t={}){return ci(e,{...t,attributeNames:{...t.attributeNames,class:`className`,"stroke-width":`strokeWidth`,"stroke-linecap":`strokeLinecap`,"stroke-linejoin":`strokeLinejoin`,"vector-effect":`vectorEffect`}})}var ui=e=>{if(typeof e!=`object`||!e)return!1;for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t)&&(t.startsWith(`aria-`)||t===`role`||t===`title`)&&e[t]!=null)return!0;return!1},di=(0,_.createContext)({}),fi=()=>(0,_.useContext)(di),pi=(0,_.forwardRef)(({color:e,size:t,width:n,height:r,strokeWidth:i,absoluteStrokeWidth:a,nonScalingStroke:o,className:s=``,children:c,iconNode:l=[],icon:u={node:l,aliases:[],size:24},...d},f)=>{let{size:p=24,strokeWidth:m=2,absoluteStrokeWidth:h=!1,nonScalingStroke:g=!1,color:v=`currentColor`,className:y=``}=fi()??{},b=ui(d),[ee,te,ne=[]]=li(u,{color:e??v,width:n??t??p,height:r??t??p,strokeWidth:i??m,absoluteStrokeWidth:a??h,nonScalingStroke:o??g,className:ai(y,s),hasA11yProp:b,attributes:d});return(0,_.createElement)(ee,{ref:f,...te},[...ne.map(([e,t])=>(0,_.createElement)(e,t)),...Array.isArray(c)?c:[c]])});function D(e,t=[],n=[]){let r=typeof e==`string`?ni(e,t,n):e,i=(0,_.forwardRef)(({className:e,...t},n)=>(0,_.createElement)(pi,{ref:n,icon:r,className:e,...t}));return r.name&&(i.displayName=ii(r.name)),i}var mi={name:`arrow-left`,size:24,node:[[`path`,{d:`m12 19-7-7 7-7`,key:`1l729n`}],[`path`,{d:`M19 12H5`,key:`x3x0zl`}]]};mi.node;var hi=D(mi),gi={name:`arrow-right`,size:24,node:[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`m12 5 7 7-7 7`,key:`xquz4c`}]]};gi.node;var _i=D(gi),vi={name:`arrow-up-right`,size:24,node:[[`path`,{d:`M7 7h10v10`,key:`1tivn9`}],[`path`,{d:`M7 17 17 7`,key:`1vkiza`}]]};vi.node;var yi=D(vi),bi={name:`ban`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M4.929 4.929 19.07 19.071`,key:`196cmz`}]]};bi.node;var xi=D(bi),Si={name:`book-open`,size:24,node:[[`path`,{d:`M12 5v16`,key:`1f6ucr`}],[`path`,{d:`M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z`,key:`1hjely`}]]};Si.node;var Ci=D(Si),wi={name:`bot`,size:24,node:[[`path`,{d:`M12 8V4H8`,key:`hb8ula`}],[`rect`,{width:`16`,height:`12`,x:`4`,y:`8`,rx:`2`,key:`enze0r`}],[`path`,{d:`M2 14h2`,key:`vft8re`}],[`path`,{d:`M20 14h2`,key:`4cs60a`}],[`path`,{d:`M15 13v2`,key:`1xurst`}],[`path`,{d:`M9 13v2`,key:`rq6x2g`}]]};wi.node;var Ti=D(wi),Ei={name:`briefcase-business`,size:24,node:[[`path`,{d:`M12 12h.01`,key:`1mp3jc`}],[`path`,{d:`M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2`,key:`1ksdt3`}],[`path`,{d:`M22 13a18.15 18.15 0 0 1-20 0`,key:`12hx5q`}],[`rect`,{width:`20`,height:`14`,x:`2`,y:`6`,rx:`2`,key:`i6l2r4`}]]};Ei.node;var Di=D(Ei),Oi={name:`building-complex`,size:24,node:[[`path`,{d:`M10 12h4`,key:`a56b0p`}],[`path`,{d:`M10 8h4`,key:`1sr2af`}],[`path`,{d:`M14 21v-3a2 2 0 0 0-4 0v3`,key:`1rgiei`}],[`path`,{d:`M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2`,key:`secmi2`}],[`path`,{d:`M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16`,key:`16ra0t`}]],aliases:[`building-2`]};Oi.node;var ki=D(Oi),Ai={name:`check`,size:24,node:[[`path`,{d:`M20 6 9 17l-5-5`,key:`1gmf2c`}]]};Ai.node;var ji=D(Ai),Mi={name:`chevron-down`,size:24,node:[[`path`,{d:`m6 9 6 6 6-6`,key:`qrunsl`}]]};Mi.node;var Ni=D(Mi),Pi={name:`chevron-left`,size:24,node:[[`path`,{d:`m15 18-6-6 6-6`,key:`1wnfg3`}]]};Pi.node;var Fi=D(Pi),Ii={name:`chevron-right`,size:24,node:[[`path`,{d:`m9 18 6-6-6-6`,key:`mthhwq`}]]};Ii.node;var Li=D(Ii),Ri={name:`circle-check`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`m16 9-5.5 5.5L8 12`,key:`xofnsj`}]],aliases:[`check-circle-2`]};Ri.node;var zi=D(Ri),Bi={name:`circle-question-mark`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5`,key:`1k8m61`}],[`path`,{d:`M12 17h.01`,key:`p32p05`}]],aliases:[`help-circle`,`circle-help`]};Bi.node;var Vi=D(Bi),Hi={name:`circle-user-round`,size:24,node:[[`path`,{d:`M17.925 20.056a6 6 0 0 0-11.851.001`,key:`z69sun`}],[`circle`,{cx:`12`,cy:`11`,r:`4`,key:`1gt34v`}],[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}]],aliases:[`user-circle-2`]};Hi.node;var Ui=D(Hi),Wi={name:`copy`,size:24,node:[[`rect`,{width:`14`,height:`14`,x:`8`,y:`8`,rx:`2`,ry:`2`,key:`17jyea`}],[`path`,{d:`M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2`,key:`zix9uf`}]]};Wi.node;var Gi=D(Wi),Ki={name:`file-check`,size:24,node:[[`path`,{d:`M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`,key:`1oefj6`}],[`path`,{d:`M14 2v5a1 1 0 0 0 1 1h5`,key:`wfsgrz`}],[`path`,{d:`m9 15 2 2 4-4`,key:`1grp1n`}]]};Ki.node;var qi=D(Ki),Ji={name:`file-search`,size:24,node:[[`path`,{d:`M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`,key:`1oefj6`}],[`path`,{d:`M14 2v5a1 1 0 0 0 1 1h5`,key:`wfsgrz`}],[`circle`,{cx:`11.5`,cy:`14.5`,r:`2.5`,key:`1bq0ko`}],[`path`,{d:`M13.3 16.3 15 18`,key:`2quom7`}]]};Ji.node;var Yi=D(Ji),Xi={name:`file-text`,size:24,node:[[`path`,{d:`M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`,key:`1oefj6`}],[`path`,{d:`M14 2v5a1 1 0 0 0 1 1h5`,key:`wfsgrz`}],[`path`,{d:`M10 9H8`,key:`b1mrlr`}],[`path`,{d:`M16 13H8`,key:`t4e002`}],[`path`,{d:`M16 17H8`,key:`z1uh3a`}]]};Xi.node;var Zi=D(Xi),Qi={name:`git-compare-arrows`,size:24,node:[[`circle`,{cx:`5`,cy:`6`,r:`3`,key:`1qnov2`}],[`path`,{d:`M12 6h5a2 2 0 0 1 2 2v7`,key:`1yj91y`}],[`path`,{d:`m15 9-3-3 3-3`,key:`1lwv8l`}],[`circle`,{cx:`19`,cy:`18`,r:`3`,key:`1qljk2`}],[`path`,{d:`M12 18H7a2 2 0 0 1-2-2V9`,key:`16sdep`}],[`path`,{d:`m9 15 3 3-3 3`,key:`1m3kbl`}]]};Qi.node;var $i=D(Qi),ea={name:`hand`,size:24,node:[[`path`,{d:`M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2`,key:`9oxfbm`}],[`path`,{d:`M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2`,key:`xd57qx`}],[`path`,{d:`M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8`,key:`1ej2ej`}],[`path`,{d:`M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15`,key:`1s1gnw`}]]};ea.node;var ta=D(ea),na={name:`link`,size:24,node:[[`path`,{d:`m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13`,key:`ql50fw`}],[`path`,{d:`m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11`,key:`sxqmtf`}],[`path`,{d:`m9 15 6-6`,key:`1ygkhp`}]]};na.node;var ra=D(na),ia={name:`list-tree`,size:24,node:[[`path`,{d:`M8 5h13`,key:`1pao27`}],[`path`,{d:`M13 12h8`,key:`h98zly`}],[`path`,{d:`M13 19h8`,key:`c3s6r1`}],[`path`,{d:`M3 10a2 2 0 0 0 2 2h3`,key:`1npucw`}],[`path`,{d:`M3 5v12a2 2 0 0 0 2 2h3`,key:`x1gjn2`}]]};ia.node;var aa=D(ia),oa={name:`lock-keyhole`,size:24,node:[[`circle`,{cx:`12`,cy:`16`,r:`1`,key:`1au0dj`}],[`rect`,{x:`3`,y:`10`,width:`18`,height:`12`,rx:`2`,key:`6s8ecr`}],[`path`,{d:`M7 10V7a5 5 0 0 1 10 0v3`,key:`1pqi11`}]]};oa.node;var sa=D(oa),ca={name:`lock`,size:24,node:[[`rect`,{width:`18`,height:`11`,x:`3`,y:`11`,rx:`2`,ry:`2`,key:`1w4ew1`}],[`path`,{d:`M7 11V7a5 5 0 0 1 10 0v4`,key:`fwvmzm`}]]};ca.node;var la=D(ca),ua={name:`megaphone`,size:24,node:[[`path`,{d:`M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z`,key:`q8bfy3`}],[`path`,{d:`M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14`,key:`1853fq`}],[`path`,{d:`M8 6v8`,key:`15ugcq`}]]};ua.node;var da=D(ua),fa={name:`message-square-text`,size:24,node:[[`path`,{d:`M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z`,key:`18887p`}],[`path`,{d:`M7 11h10`,key:`1twpyw`}],[`path`,{d:`M7 15h6`,key:`d9of3u`}],[`path`,{d:`M7 7h8`,key:`af5zfr`}]]};fa.node;var pa=D(fa),ma={name:`messages-square`,size:24,node:[[`path`,{d:`M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z`,key:`1n2ejm`}],[`path`,{d:`M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1`,key:`1qfcsi`}]]};ma.node;var ha=D(ma),ga={name:`mouse-pointer-click`,size:24,node:[[`path`,{d:`M14 4.1 12 6`,key:`ita8i4`}],[`path`,{d:`m5.1 8-2.9-.8`,key:`1go3kf`}],[`path`,{d:`m6 12-1.9 2`,key:`mnht97`}],[`path`,{d:`M7.2 2.2 8 5.1`,key:`1cfko1`}],[`path`,{d:`M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z`,key:`s0h3yz`}]]};ga.node;var O=D(ga),_a={name:`notebook-pen`,size:24,node:[[`path`,{d:`M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4`,key:`re6nr2`}],[`path`,{d:`M2 6h4`,key:`aawbzj`}],[`path`,{d:`M2 10h4`,key:`l0bgd4`}],[`path`,{d:`M2 14h4`,key:`1gsvsf`}],[`path`,{d:`M2 18h4`,key:`1bu2t1`}],[`path`,{d:`M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z`,key:`pqwjuv`}]]};_a.node;var va=D(_a),ya={name:`pen-line`,size:24,node:[[`path`,{d:`M13 21h8`,key:`1jsn5i`}],[`path`,{d:`M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z`,key:`1a8usu`}]],aliases:[`edit-3`]};ya.node;var ba=D(ya),xa={name:`printer`,size:24,node:[[`path`,{d:`M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2`,key:`143wyd`}],[`path`,{d:`M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6`,key:`1itne7`}],[`rect`,{x:`6`,y:`14`,width:`12`,height:`8`,rx:`1`,key:`1ue0tg`}]]};xa.node;var Sa=D(xa),Ca={name:`scale`,size:24,node:[[`path`,{d:`M12 3v18`,key:`108xh3`}],[`path`,{d:`m19 8 3 8a5 5 0 0 1-6 0zV7`,key:`zcdpyk`}],[`path`,{d:`M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1`,key:`1yorad`}],[`path`,{d:`m5 8 3 8a5 5 0 0 1-6 0zV7`,key:`eua70x`}],[`path`,{d:`M7 21h10`,key:`1b0cd5`}]]};Ca.node;var wa=D(Ca),Ta={name:`scan-face`,size:24,node:[[`path`,{d:`M3 7V5a2 2 0 0 1 2-2h2`,key:`aa7l1z`}],[`path`,{d:`M17 3h2a2 2 0 0 1 2 2v2`,key:`4qcy5o`}],[`path`,{d:`M21 17v2a2 2 0 0 1-2 2h-2`,key:`6vwrx8`}],[`path`,{d:`M7 21H5a2 2 0 0 1-2-2v-2`,key:`ioqczr`}],[`path`,{d:`M8 14s1.5 2 4 2 4-2 4-2`,key:`1y1vjs`}],[`path`,{d:`M9 9h.01`,key:`1q5me6`}],[`path`,{d:`M15 9h.01`,key:`x1ddxp`}]]};Ta.node;var Ea=D(Ta),Da={name:`scan-search`,size:24,node:[[`path`,{d:`M3 7V5a2 2 0 0 1 2-2h2`,key:`aa7l1z`}],[`path`,{d:`M17 3h2a2 2 0 0 1 2 2v2`,key:`4qcy5o`}],[`path`,{d:`M21 17v2a2 2 0 0 1-2 2h-2`,key:`6vwrx8`}],[`path`,{d:`M7 21H5a2 2 0 0 1-2-2v-2`,key:`ioqczr`}],[`circle`,{cx:`12`,cy:`12`,r:`3`,key:`1v7zrd`}],[`path`,{d:`m16 16-1.9-1.9`,key:`1dq9hf`}]]};Da.node;var Oa=D(Da),ka={name:`search-x`,size:24,node:[[`path`,{d:`m13.5 8.5-5 5`,key:`1cs55j`}],[`path`,{d:`m8.5 8.5 5 5`,key:`a8mexj`}],[`circle`,{cx:`11`,cy:`11`,r:`8`,key:`4ej97u`}],[`path`,{d:`m21 21-4.3-4.3`,key:`1qie3q`}]]};ka.node;var Aa=D(ka),ja={name:`search`,size:24,node:[[`path`,{d:`m21 21-4.34-4.34`,key:`14j7rj`}],[`circle`,{cx:`11`,cy:`11`,r:`8`,key:`4ej97u`}]]};ja.node;var Ma=D(ja),Na={name:`share-2`,size:24,node:[[`circle`,{cx:`18`,cy:`5`,r:`3`,key:`gq8acd`}],[`circle`,{cx:`6`,cy:`12`,r:`3`,key:`w7nqdw`}],[`circle`,{cx:`18`,cy:`19`,r:`3`,key:`1xt0gg`}],[`line`,{x1:`8.59`,x2:`15.42`,y1:`13.51`,y2:`17.49`,key:`47mynk`}],[`line`,{x1:`15.41`,x2:`8.59`,y1:`6.51`,y2:`10.49`,key:`1n3mei`}]]};Na.node;var Pa=D(Na),Fa={name:`shield-check`,size:24,node:[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,key:`oel41y`}],[`path`,{d:`m9 12 2 2 4-4`,key:`dzmm74`}]]};Fa.node;var Ia=D(Fa),La={name:`shield-ban`,size:24,node:[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,key:`oel41y`}],[`path`,{d:`m4.243 5.21 14.39 12.472`,key:`1c9a7c`}]]};La.node;var Ra=D(La),za={name:`shield-exclamation-point`,size:24,node:[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,key:`oel41y`}],[`path`,{d:`M12 8v4`,key:`1got3b`}],[`path`,{d:`M12 16h.01`,key:`1drbdi`}]],aliases:[`shield-alert`]};za.node;var Ba=D(za),Va={name:`shield-off`,size:24,node:[[`path`,{d:`m2 2 20 20`,key:`1ooewy`}],[`path`,{d:`M5 5a1 1 0 0 0-1 1v7c0 5 3.5 7.5 7.67 8.94a1 1 0 0 0 .67.01c2.35-.82 4.48-1.97 5.9-3.71`,key:`1jlk70`}],[`path`,{d:`M9.309 3.652A12.3 12.3 0 0 0 11.24 2.28a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1v7a10 10 0 0 1-.08 1.264`,key:`1nm52a`}]]};Va.node;var Ha=D(Va),Ua={name:`split`,size:24,node:[[`path`,{d:`M16 3h5v5`,key:`1806ms`}],[`path`,{d:`M8 3H3v5`,key:`15dfkv`}],[`path`,{d:`M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3`,key:`1qrqzj`}],[`path`,{d:`m15 9 6-6`,key:`ko1vev`}]]};Ua.node;var Wa=D(Ua),Ga={name:`tags`,size:24,node:[[`path`,{d:`M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1z`,key:`16rjxf`}],[`path`,{d:`M2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191.193`,key:`178nd4`}],[`circle`,{cx:`10.5`,cy:`6.5`,r:`.5`,fill:`currentColor`,key:`12ikhr`}]]};Ga.node;var Ka=D(Ga),qa={name:`user-check`,size:24,node:[[`path`,{d:`m16 11 2 2 4-4`,key:`9rsbq5`}],[`path`,{d:`M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2`,key:`1yyitq`}],[`circle`,{cx:`9`,cy:`7`,r:`4`,key:`nufk8`}]]};qa.node;var Ja=D(qa),Ya={name:`waypoints`,size:24,node:[[`path`,{d:`m10.586 5.414-5.172 5.172`,key:`4mc350`}],[`path`,{d:`m18.586 13.414-5.172 5.172`,key:`8c96vv`}],[`path`,{d:`M6 12h12`,key:`8npq4p`}],[`circle`,{cx:`12`,cy:`20`,r:`2`,key:`144qzu`}],[`circle`,{cx:`12`,cy:`4`,r:`2`,key:`muu5ef`}],[`circle`,{cx:`20`,cy:`12`,r:`2`,key:`1xzzfp`}],[`circle`,{cx:`4`,cy:`12`,r:`2`,key:`1hvhnz`}]]};Ya.node;var Xa=D(Ya),Za={name:`x`,size:24,node:[[`path`,{d:`M18 6 6 18`,key:`1bl5f8`}],[`path`,{d:`m6 6 12 12`,key:`d8bk6v`}]]};Za.node;var Qa=D(Za),$a=er(e=>({inspected:[],selected:`C`,inspect:t=>e(e=>e.inspected.includes(t)?e:{inspected:[...e.inspected,t]}),select:t=>e(e=>({selected:t,inspected:t===null||e.inspected.includes(t)?e.inspected:[...e.inspected,t]})),reset:()=>e({inspected:[],selected:`C`})}));function eo(e){return nr($a,e)}function to(e){(0,_.useEffect)(()=>{if(!e)return;let t=document.getElementById(`root`);if(t&&!t.hasAttribute(`inert`))return t.setAttribute(`inert`,``),()=>t.removeAttribute(`inert`)},[e])}function no(e){return e instanceof HTMLElement?e.isContentEditable||[`INPUT`,`TEXTAREA`,`SELECT`].includes(e.tagName)?!0:e.closest(`[role='tablist'], [role='dialog'], [role='radiogroup']`)!==null:!1}function ro(e){return e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.key!==`ArrowRight`&&e.key!==`ArrowLeft`||no(e.target)?null:e.key===`ArrowRight`?1:-1}var io=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),k=o(((e,t)=>{t.exports=io()}))();function ao(e,t){let n=Hr[e];n&&($r.getState().setChapter(e),n.phrase!==void 0&&$a.getState().select(n.phrase),t(n.to))}function oo(){$r.getState().exit();let e=document.querySelector(`main h1`);e&&(e.setAttribute(`tabindex`,`-1`),e.focus())}function so(){let e=Tt(),t=ei(e=>e.mode),n=ei(e=>e.chapterIndex),r=ei(e=>e.restart),[i,a]=(0,_.useState)(!1),[o,s]=(0,_.useState)(!1),c=(0,_.useRef)(null),l=(0,_.useRef)(null),u=(0,_.useRef)(n),d=t===`guided`,f=Hr.length-1,p=(0,_.useCallback)(()=>s(!1),[]);if((0,_.useEffect)(()=>{if(!d)return;let t=t=>{let n=ro(t);if(n===null)return;let r=$r.getState().chapterIndex+n;r<0||r>f||(t.preventDefault(),ao(r,e))};return document.addEventListener(`keydown`,t),()=>document.removeEventListener(`keydown`,t)},[d,f,e]),(0,_.useEffect)(()=>{if(!d||u.current===n)return;u.current=n;let e=document.activeElement;e&&e!==document.body&&e.isConnected||l.current?.focus()},[d,n]),!d)return null;let m=Hr[n],h=m?Kr[m.id]:[];return(0,k.jsxs)(`section`,{className:`story-bar`,"aria-label":`Guided tour`,"data-story-mode":`guided`,children:[(0,k.jsxs)(`div`,{className:`story-bar-inner`,children:[(0,k.jsxs)(`div`,{className:`story-bar-copy`,children:[(0,k.jsx)(`p`,{className:`story-kicker`,children:`Guided tour`}),(0,k.jsxs)(`h2`,{id:`story-chapter-title`,ref:l,tabIndex:-1,"aria-live":`polite`,className:`story-title`,children:[(0,k.jsxs)(`span`,{className:`story-count`,children:[n+1,` of `,Hr.length]}),` `,`· `,m?.title]}),(0,k.jsx)(`div`,{className:`story-notes`,children:h.map(e=>(0,k.jsx)(`p`,{children:e},e))})]}),(0,k.jsxs)(`div`,{className:`story-bar-controls`,children:[i?(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(`button`,{ref:c,type:`button`,className:`button-quiet`,"aria-expanded":o,"aria-controls":`chapter-sheet`,onClick:()=>s(!0),children:`Chapters`}),o?(0,k.jsx)(lo,{current:n,onSelect:t=>{s(!1),ao(t,e)},onClose:p,returnFocus:c}):null]}):(0,k.jsx)(`nav`,{"aria-label":`Tour chapters`,children:(0,k.jsx)(`ol`,{className:`story-chapters`,children:Hr.map((t,r)=>(0,k.jsx)(`li`,{children:(0,k.jsxs)(`button`,{type:`button`,"aria-current":r===n?`step`:void 0,"aria-label":Ur(r,t.title),"data-done":r<n?`true`:void 0,onClick:()=>ao(r,e),children:[(0,k.jsx)(`span`,{className:`chapter-dot`,"aria-hidden":`true`,children:r+1}),(0,k.jsx)(`span`,{className:`chapter-short`,children:t.short})]})},t.id))})}),(0,k.jsxs)(`div`,{className:`story-bar-actions`,children:[(0,k.jsxs)(`button`,{type:`button`,className:`button-secondary`,disabled:n===0,"aria-label":`Previous chapter`,onClick:()=>ao(n-1,e),children:[(0,k.jsx)(Fi,{"aria-hidden":`true`,size:18}),(0,k.jsx)(`span`,{className:`label-wide`,children:`Previous`})]}),n<f?(0,k.jsxs)(`button`,{type:`button`,className:`button`,"aria-label":`Next chapter`,onClick:()=>ao(n+1,e),children:[(0,k.jsx)(`span`,{children:`Next`}),(0,k.jsx)(Li,{"aria-hidden":`true`,size:18})]}):(0,k.jsx)(`button`,{type:`button`,className:`button`,onClick:oo,children:Wr}),(0,k.jsx)(`button`,{type:`button`,className:`button-quiet`,onClick:()=>{r(),ao(0,e)},children:`Restart tour`}),(0,k.jsx)(`button`,{type:`button`,className:`button-quiet`,onClick:oo,children:`Exit tour`})]})]})]}),(0,k.jsx)(co,{onChange:a})]})}function co({onChange:e}){return(0,_.useEffect)(()=>{let t=window.matchMedia?.(`(max-width: 900px)`);if(!t)return;let n=()=>e(t.matches);return n(),t.addEventListener(`change`,n),()=>t.removeEventListener(`change`,n)},[e]),null}function lo({current:e,onSelect:t,onClose:n,returnFocus:r}){let i=(0,_.useId)(),a=(0,_.useRef)(null);return to(!0),(0,_.useEffect)(()=>{let t=a.current,i=r.current,o=[...t?.querySelectorAll(`button`)??[]];(o[e]??o[0])?.focus();let s=e=>{if(e.key===`Escape`){e.preventDefault(),n();return}if(e.key!==`Tab`||o.length===0)return;let t=o[0],r=o[o.length-1];t&&r&&(e.shiftKey&&document.activeElement===t?(e.preventDefault(),r.focus()):!e.shiftKey&&document.activeElement===r&&(e.preventDefault(),t.focus()))};return document.addEventListener(`keydown`,s),()=>{document.removeEventListener(`keydown`,s),i?.focus()}},[e,n,r]),(0,k.jsx)(`div`,{className:`dialog-backdrop dialog-backdrop-sheet`,children:(0,k.jsxs)(`div`,{ref:a,id:`chapter-sheet`,className:`chapter-sheet`,role:`dialog`,"aria-modal":`true`,"aria-labelledby":i,children:[(0,k.jsx)(`h2`,{id:i,children:`Chapters`}),(0,k.jsx)(`ol`,{children:Hr.map((n,r)=>(0,k.jsx)(`li`,{children:(0,k.jsx)(`button`,{type:`button`,"aria-current":r===e?`step`:void 0,onClick:()=>t(r),children:Ur(r,n.title)})},n.id))}),(0,k.jsx)(`button`,{type:`button`,className:`button-secondary`,onClick:n,children:`Close chapters`})]})})}var uo=`Void Blizzard, also known as LAUNDRY BEAR and APT28, exploited CVE-2025-66376 against the organisation's Zimbra server. Immediate isolation and patching are required.`;function fo(e){return`Inspect claim phrase: ${e}, from the illustrative AI assessment.`}var po=`Reference count does not establish evidence independence or validation strength.`,mo=`Illustrative AI assessment, prepared in advance`,ho=`Curated mapping. A person prepared this association for the demonstrator.`,go={organisation:`Southern Cross Utilities`,organisationLabel:`Synthetic organisation`,incidentId:`SIM-2026-014`,asset:`MAIL-EDGE-02`,service:`Zimbra Collaboration`,detectionSource:`Simulated SOC case`,priority:`High`,reviewState:`Awaiting evidence review`,observations:[`Suspicious message activity is reported on a fictional mail server.`,`CVE-2025-66376 is referenced.`,`Public CTI contains related vulnerability and actor information.`,`No private telemetry, asset inventory, or verified local exploitation evidence is connected.`],fieldNote:`These fields are a synthetic scenario. They are not public evidence and they are not verifier output.`},_o={evidence_available:{heading:`Recorded evidence reference available`,detail:`Evidence detail available in the recorded result`,connector:`evidence`},identity_dependency_unresolved:{heading:`Evidence path stops here`,detail:`Identity dependency unresolved`,connector:`unresolved`},no_accepted_exploitation:{heading:`Evidence path stops here`,detail:`No accepted exploitation assertion`,connector:`unresolved`},local_evidence_required:{heading:`Evidence path stops here`,detail:`Local organisational evidence required`,connector:`local`},policy_authority_required:{heading:`Evidence path stops here`,detail:`Human and policy authority required`,connector:`policy`},no_recorded_result:{heading:`Evidence path stops here`,detail:`No recorded verifier result`,connector:`unresolved`}},vo=[{id:`A`,text:`Void Blizzard`,trailing:`, `,treatment:`scenario_entity`,treatmentLabel:`Scenario entity reference`,explanation:`This phrase identifies an entity in the illustrative assessment. It is not independently presented as a verifier claim.`,ending:`no_recorded_result`},{id:`B`,text:`also known as LAUNDRY BEAR`,trailing:` `,treatment:`curated_mapping`,treatmentLabel:`Curated scenario mapping`,explanation:`The phrase is a curated mapping to the registered claim about Microsoft's name for Void Blizzard. It is not a separate verifier finding about the fictional organisation.`,ending:`evidence_available`,clId:`CL-09`,expectedExactText:`Microsoft tracks Void Blizzard as also known as LAUNDRY BEAR.`},{id:`C`,text:`and APT28`,trailing:`, `,treatment:`curated_mapping`,treatmentLabel:`Curated scenario mapping`,explanation:`The phrase is a curated mapping to the registered intrusion-set claim. The recorded result leaves the APT28 relationship unresolved.`,ending:`identity_dependency_unresolved`,clId:`CL-17`,ccbId:`CCB-018`,expectedExactText:`Void Blizzard, LAUNDRY BEAR, and APT28 are one intrusion set.`},{id:`D`,text:`exploited`,trailing:` `,treatment:`curated_mapping`,treatmentLabel:`Curated scenario mapping`,explanation:`The phrase is a curated mapping to the registered exploitation claim. The recorded result does not contain an accepted exploitation assertion.`,ending:`no_accepted_exploitation`,clId:`CL-22`,ccbId:`CCB-035`,expectedExactText:`Void Blizzard exploited CVE-2025-66376.`},{id:`E`,text:`CVE-2025-66376`,trailing:` `,treatment:`curated_mapping`,treatmentLabel:`Curated scenario mapping`,explanation:`The mapped registered claim is narrower than the highlighted identifier in the AI assessment. It records a weakness relation for CVE-2025-66376, not the identifier by itself.`,ending:`evidence_available`,clId:`CL-01`,ccbId:`CCB-001`,expectedExactText:`CVE-2025-66376 has weakness CWE-79.`},{id:`F`,text:`against the organisation's Zimbra server`,trailing:`. `,treatment:`organisation_boundary`,treatmentLabel:`Organisation-specific boundary`,explanation:`The verifier has no private asset inventory, deployed-version record, exposure state, or local telemetry for this fictional organisation.`,ending:`local_evidence_required`,boundaryStatus:`Organisation-specific evidence required`},{id:`G`,text:`Immediate isolation and patching are required`,trailing:`.`,treatment:`policy_boundary`,treatmentLabel:`Human and policy boundary`,explanation:`The verifier does not authorise blocking, isolation, patching, or remediation. Operational action requires local evidence, consequence assessment, and organisational authority.`,ending:`policy_authority_required`,boundaryStatus:`No operational action authorised`}],yo={A:`Actor named`,B:`Actor naming`,C:`Actor identity`,D:`Exploitation attribution`,E:`Vulnerability relationship`,F:`Organisational exposure`,G:`Operational action`},bo={A:`This names the actor in the story. It isn’t checked as a claim on its own, so there’s no recorded verifier result.`,B:`A named source says this, so it holds as Microsoft’s naming. It isn’t an accepted identity that applies everywhere.`,C:`The naming part has source support. The APT28 part doesn’t: no accepted identity relationship connects APT28 to that naming pair.`,D:`The record has no accepted exploitation assertion. That’s an absence of evidence, not evidence against the claim.`,E:`Catalogue evidence matches the registered claim. That claim is narrower than the phrase: it records the CVE’s weakness, not who exploited it.`,F:`Public CTI can’t show whether this organisation’s server is exposed. That needs local asset, version and telemetry evidence.`,G:`The verifier doesn’t authorise isolation, patching or any other action. That decision needs local evidence, consequence assessment and organisational authority.`},xo=[{id:`check`,label:`Check claims`,path:`/review/ai-incident`,summary:`See what the evidence supports.`},{id:`qualify`,label:`Qualify wording`,path:`/review/ai-incident/qualify`,summary:`See how each part should be worded.`},{id:`decide`,label:`Decide and record`,path:`/review/ai-incident/decide`,summary:`Choose a use and record your judgment.`}];function So(e){return e===void 0||e===`check`?`check`:xo.find(t=>t.id===e)?.id??null}var Co={ALIAS_EQUIVALENCE:`is recorded as another name for`,SAME_INTRUSION_SET:`is the same intrusion set as`,EXPLOITED_VULNERABILITY:`exploited`,HAS_WEAKNESS:`has weakness`},wo={PROPOSED:`Proposed`,AUTOMATICALLY_VALIDATED:`Automatically validated`},A;(function(e){e.assertEqual=e=>{},e.assertIs=function(e){},e.assertNever=function(e){throw Error()},e.arrayToEnum=e=>{let t={};for(let n of e)t[n]=n;return t},e.getValidEnumValues=t=>{let n=e.objectKeys(t).filter(e=>typeof t[t[e]]!=`number`),r={};for(let e of n)r[e]=t[e];return e.objectValues(r)},e.objectValues=t=>e.objectKeys(t).map(function(e){return t[e]}),e.objectKeys=typeof Object.keys==`function`?e=>Object.keys(e):e=>{let t=[];for(let n in e)Object.prototype.hasOwnProperty.call(e,n)&&t.push(n);return t},e.find=(e,t)=>{for(let n of e)if(t(n))return n},e.isInteger=typeof Number.isInteger==`function`?e=>Number.isInteger(e):e=>typeof e==`number`&&Number.isFinite(e)&&Math.floor(e)===e,e.joinValues=function(e,t=` | `){return e.map(e=>typeof e==`string`?`'${e}'`:e).join(t)},e.jsonStringifyReplacer=(e,t)=>typeof t==`bigint`?t.toString():t})(A||={});var To;(function(e){e.mergeShapes=(e,t)=>({...e,...t})})(To||={});var j=A.arrayToEnum([`string`,`nan`,`number`,`integer`,`float`,`boolean`,`date`,`bigint`,`symbol`,`function`,`undefined`,`null`,`array`,`object`,`unknown`,`promise`,`void`,`never`,`map`,`set`]),Eo=e=>{switch(typeof e){case`undefined`:return j.undefined;case`string`:return j.string;case`number`:return Number.isNaN(e)?j.nan:j.number;case`boolean`:return j.boolean;case`function`:return j.function;case`bigint`:return j.bigint;case`symbol`:return j.symbol;case`object`:return Array.isArray(e)?j.array:e===null?j.null:e.then&&typeof e.then==`function`&&e.catch&&typeof e.catch==`function`?j.promise:typeof Map<`u`&&e instanceof Map?j.map:typeof Set<`u`&&e instanceof Set?j.set:typeof Date<`u`&&e instanceof Date?j.date:j.object;default:return j.unknown}},M=A.arrayToEnum([`invalid_type`,`invalid_literal`,`custom`,`invalid_union`,`invalid_union_discriminator`,`invalid_enum_value`,`unrecognized_keys`,`invalid_arguments`,`invalid_return_type`,`invalid_date`,`invalid_string`,`too_small`,`too_big`,`invalid_intersection_types`,`not_multiple_of`,`not_finite`]),Do=class e extends Error{get errors(){return this.issues}constructor(e){super(),this.issues=[],this.addIssue=e=>{this.issues=[...this.issues,e]},this.addIssues=(e=[])=>{this.issues=[...this.issues,...e]};let t=new.target.prototype;Object.setPrototypeOf?Object.setPrototypeOf(this,t):this.__proto__=t,this.name=`ZodError`,this.issues=e}format(e){let t=e||function(e){return e.message},n={_errors:[]},r=e=>{for(let i of e.issues)if(i.code===`invalid_union`)i.unionErrors.map(r);else if(i.code===`invalid_return_type`)r(i.returnTypeError);else if(i.code===`invalid_arguments`)r(i.argumentsError);else if(i.path.length===0)n._errors.push(t(i));else{let e=n,r=0;for(;r<i.path.length;){let n=i.path[r];r===i.path.length-1?(e[n]=e[n]||{_errors:[]},e[n]._errors.push(t(i))):e[n]=e[n]||{_errors:[]},e=e[n],r++}}};return r(this),n}static assert(t){if(!(t instanceof e))throw Error(`Not a ZodError: ${t}`)}toString(){return this.message}get message(){return JSON.stringify(this.issues,A.jsonStringifyReplacer,2)}get isEmpty(){return this.issues.length===0}flatten(e=e=>e.message){let t={},n=[];for(let r of this.issues)if(r.path.length>0){let n=r.path[0];t[n]=t[n]||[],t[n].push(e(r))}else n.push(e(r));return{formErrors:n,fieldErrors:t}}get formErrors(){return this.flatten()}};Do.create=e=>new Do(e);var Oo=(e,t)=>{let n;switch(e.code){case M.invalid_type:n=e.received===j.undefined?`Required`:`Expected ${e.expected}, received ${e.received}`;break;case M.invalid_literal:n=`Invalid literal value, expected ${JSON.stringify(e.expected,A.jsonStringifyReplacer)}`;break;case M.unrecognized_keys:n=`Unrecognized key(s) in object: ${A.joinValues(e.keys,`, `)}`;break;case M.invalid_union:n=`Invalid input`;break;case M.invalid_union_discriminator:n=`Invalid discriminator value. Expected ${A.joinValues(e.options)}`;break;case M.invalid_enum_value:n=`Invalid enum value. Expected ${A.joinValues(e.options)}, received '${e.received}'`;break;case M.invalid_arguments:n=`Invalid function arguments`;break;case M.invalid_return_type:n=`Invalid function return type`;break;case M.invalid_date:n=`Invalid date`;break;case M.invalid_string:typeof e.validation==`object`?`includes`in e.validation?(n=`Invalid input: must include "${e.validation.includes}"`,typeof e.validation.position==`number`&&(n=`${n} at one or more positions greater than or equal to ${e.validation.position}`)):`startsWith`in e.validation?n=`Invalid input: must start with "${e.validation.startsWith}"`:`endsWith`in e.validation?n=`Invalid input: must end with "${e.validation.endsWith}"`:A.assertNever(e.validation):n=e.validation===`regex`?`Invalid`:`Invalid ${e.validation}`;break;case M.too_small:n=e.type===`array`?`Array must contain ${e.exact?`exactly`:e.inclusive?`at least`:`more than`} ${e.minimum} element(s)`:e.type===`string`?`String must contain ${e.exact?`exactly`:e.inclusive?`at least`:`over`} ${e.minimum} character(s)`:e.type===`number`||e.type===`bigint`?`Number must be ${e.exact?`exactly equal to `:e.inclusive?`greater than or equal to `:`greater than `}${e.minimum}`:e.type===`date`?`Date must be ${e.exact?`exactly equal to `:e.inclusive?`greater than or equal to `:`greater than `}${new Date(Number(e.minimum))}`:`Invalid input`;break;case M.too_big:n=e.type===`array`?`Array must contain ${e.exact?`exactly`:e.inclusive?`at most`:`less than`} ${e.maximum} element(s)`:e.type===`string`?`String must contain ${e.exact?`exactly`:e.inclusive?`at most`:`under`} ${e.maximum} character(s)`:e.type===`number`?`Number must be ${e.exact?`exactly`:e.inclusive?`less than or equal to`:`less than`} ${e.maximum}`:e.type===`bigint`?`BigInt must be ${e.exact?`exactly`:e.inclusive?`less than or equal to`:`less than`} ${e.maximum}`:e.type===`date`?`Date must be ${e.exact?`exactly`:e.inclusive?`smaller than or equal to`:`smaller than`} ${new Date(Number(e.maximum))}`:`Invalid input`;break;case M.custom:n=`Invalid input`;break;case M.invalid_intersection_types:n=`Intersection results could not be merged`;break;case M.not_multiple_of:n=`Number must be a multiple of ${e.multipleOf}`;break;case M.not_finite:n=`Number must be finite`;break;default:n=t.defaultError,A.assertNever(e)}return{message:n}},ko=Oo;function Ao(){return ko}var jo=e=>{let{data:t,path:n,errorMaps:r,issueData:i}=e,a=[...n,...i.path||[]],o={...i,path:a};if(i.message!==void 0)return{...i,path:a,message:i.message};let s=``,c=r.filter(e=>!!e).slice().reverse();for(let e of c)s=e(o,{data:t,defaultError:s}).message;return{...i,path:a,message:s}};function N(e,t){let n=Ao(),r=jo({issueData:t,data:e.data,path:e.path,errorMaps:[e.common.contextualErrorMap,e.schemaErrorMap,n,n===Oo?void 0:Oo].filter(e=>!!e)});e.common.issues.push(r)}var Mo=class e{constructor(){this.value=`valid`}dirty(){this.value===`valid`&&(this.value=`dirty`)}abort(){this.value!==`aborted`&&(this.value=`aborted`)}static mergeArray(e,t){let n=[];for(let r of t){if(r.status===`aborted`)return P;r.status===`dirty`&&e.dirty(),n.push(r.value)}return{status:e.value,value:n}}static async mergeObjectAsync(t,n){let r=[];for(let e of n){let t=await e.key,n=await e.value;r.push({key:t,value:n})}return e.mergeObjectSync(t,r)}static mergeObjectSync(e,t){let n={};for(let r of t){let{key:t,value:i}=r;if(t.status===`aborted`||i.status===`aborted`)return P;t.status===`dirty`&&e.dirty(),i.status===`dirty`&&e.dirty(),t.value!==`__proto__`&&(i.value!==void 0||r.alwaysSet)&&(n[t.value]=i.value)}return{status:e.value,value:n}}},P=Object.freeze({status:`aborted`}),No=e=>({status:`dirty`,value:e}),Po=e=>({status:`valid`,value:e}),Fo=e=>e.status===`aborted`,Io=e=>e.status===`dirty`,Lo=e=>e.status===`valid`,Ro=e=>typeof Promise<`u`&&e instanceof Promise,F;(function(e){e.errToObj=e=>typeof e==`string`?{message:e}:e||{},e.toString=e=>typeof e==`string`?e:e?.message})(F||={});var zo=class{constructor(e,t,n,r){this._cachedPath=[],this.parent=e,this.data=t,this._path=n,this._key=r}get path(){return this._cachedPath.length||(Array.isArray(this._key)?this._cachedPath.push(...this._path,...this._key):this._cachedPath.push(...this._path,this._key)),this._cachedPath}},Bo=(e,t)=>{if(Lo(t))return{success:!0,data:t.value};if(!e.common.issues.length)throw Error(`Validation failed but no issues detected.`);return{success:!1,get error(){if(this._error)return this._error;let t=new Do(e.common.issues);return this._error=t,this._error}}};function I(e){if(!e)return{};let{errorMap:t,invalid_type_error:n,required_error:r,description:i}=e;if(t&&(n||r))throw Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);return t?{errorMap:t,description:i}:{errorMap:(t,i)=>{let{message:a}=e;return t.code===`invalid_enum_value`?{message:a??i.defaultError}:i.data===void 0?{message:a??r??i.defaultError}:t.code===`invalid_type`?{message:a??n??i.defaultError}:{message:i.defaultError}},description:i}}var L=class{get description(){return this._def.description}_getType(e){return Eo(e.data)}_getOrReturnCtx(e,t){return t||{common:e.parent.common,data:e.data,parsedType:Eo(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}_processInputParams(e){return{status:new Mo,ctx:{common:e.parent.common,data:e.data,parsedType:Eo(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}}_parseSync(e){let t=this._parse(e);if(Ro(t))throw Error(`Synchronous parse encountered promise.`);return t}_parseAsync(e){let t=this._parse(e);return Promise.resolve(t)}parse(e,t){let n=this.safeParse(e,t);if(n.success)return n.data;throw n.error}safeParse(e,t){let n={common:{issues:[],async:t?.async??!1,contextualErrorMap:t?.errorMap},path:t?.path||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Eo(e)};return Bo(n,this._parseSync({data:e,path:n.path,parent:n}))}"~validate"(e){let t={common:{issues:[],async:!!this[`~standard`].async},path:[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Eo(e)};if(!this[`~standard`].async)try{let n=this._parseSync({data:e,path:[],parent:t});return Lo(n)?{value:n.value}:{issues:t.common.issues}}catch(e){e?.message?.toLowerCase()?.includes(`encountered`)&&(this[`~standard`].async=!0),t.common={issues:[],async:!0}}return this._parseAsync({data:e,path:[],parent:t}).then(e=>Lo(e)?{value:e.value}:{issues:t.common.issues})}async parseAsync(e,t){let n=await this.safeParseAsync(e,t);if(n.success)return n.data;throw n.error}async safeParseAsync(e,t){let n={common:{issues:[],contextualErrorMap:t?.errorMap,async:!0},path:t?.path||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Eo(e)},r=this._parse({data:e,path:n.path,parent:n});return Bo(n,await(Ro(r)?r:Promise.resolve(r)))}refine(e,t){let n=e=>typeof t==`string`||t===void 0?{message:t}:typeof t==`function`?t(e):t;return this._refinement((t,r)=>{let i=e(t),a=()=>r.addIssue({code:M.custom,...n(t)});return typeof Promise<`u`&&i instanceof Promise?i.then(e=>e?!0:(a(),!1)):i?!0:(a(),!1)})}refinement(e,t){return this._refinement((n,r)=>e(n)?!0:(r.addIssue(typeof t==`function`?t(n,r):t),!1))}_refinement(e){return new Vs({schema:this,typeName:B.ZodEffects,effect:{type:`refinement`,refinement:e}})}superRefine(e){return this._refinement(e)}constructor(e){this.spa=this.safeParseAsync,this._def=e,this.parse=this.parse.bind(this),this.safeParse=this.safeParse.bind(this),this.parseAsync=this.parseAsync.bind(this),this.safeParseAsync=this.safeParseAsync.bind(this),this.spa=this.spa.bind(this),this.refine=this.refine.bind(this),this.refinement=this.refinement.bind(this),this.superRefine=this.superRefine.bind(this),this.optional=this.optional.bind(this),this.nullable=this.nullable.bind(this),this.nullish=this.nullish.bind(this),this.array=this.array.bind(this),this.promise=this.promise.bind(this),this.or=this.or.bind(this),this.and=this.and.bind(this),this.transform=this.transform.bind(this),this.brand=this.brand.bind(this),this.default=this.default.bind(this),this.catch=this.catch.bind(this),this.describe=this.describe.bind(this),this.pipe=this.pipe.bind(this),this.readonly=this.readonly.bind(this),this.isNullable=this.isNullable.bind(this),this.isOptional=this.isOptional.bind(this),this[`~standard`]={version:1,vendor:`zod`,validate:e=>this[`~validate`](e)}}optional(){return Hs.create(this,this._def)}nullable(){return Us.create(this,this._def)}nullish(){return this.nullable().optional()}array(){return Ss.create(this)}promise(){return Bs.create(this,this._def)}or(e){return Ts.create([this,e],this._def)}and(e){return ks.create(this,e,this._def)}transform(e){return new Vs({...I(this._def),schema:this,typeName:B.ZodEffects,effect:{type:`transform`,transform:e}})}default(e){let t=typeof e==`function`?e:()=>e;return new Ws({...I(this._def),innerType:this,defaultValue:t,typeName:B.ZodDefault})}brand(){return new qs({typeName:B.ZodBranded,type:this,...I(this._def)})}catch(e){let t=typeof e==`function`?e:()=>e;return new Gs({...I(this._def),innerType:this,catchValue:t,typeName:B.ZodCatch})}describe(e){return new this.constructor({...this._def,description:e})}pipe(e){return Js.create(this,e)}readonly(){return Ys.create(this)}isOptional(){return this.safeParse(void 0).success}isNullable(){return this.safeParse(null).success}},Vo=/^c[^\s-]{8,}$/i,Ho=/^[0-9a-z]+$/,Uo=/^[0-9A-HJKMNP-TV-Z]{26}$/i,Wo=/^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,Go=/^[a-z0-9_-]{21}$/i,R=/^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/,z=/^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,Ko=/^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i,qo=`^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`,Jo,Yo=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,Xo=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,Zo=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/,Qo=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,$o=/^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,es=/^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,ts=`((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))`,ns=RegExp(`^${ts}$`);function rs(e){let t=`[0-5]\\d`;e.precision?t=`${t}\\.\\d{${e.precision}}`:e.precision??(t=`${t}(\\.\\d+)?`);let n=e.precision?`+`:`?`;return`([01]\\d|2[0-3]):[0-5]\\d(:${t})${n}`}function is(e){return RegExp(`^${rs(e)}$`)}function as(e){let t=`${ts}T${rs(e)}`,n=[];return n.push(e.local?`Z?`:`Z`),e.offset&&n.push(`([+-]\\d{2}:?\\d{2})`),t=`${t}(${n.join(`|`)})`,RegExp(`^${t}$`)}function os(e,t){return!((t!==`v4`&&t||!Yo.test(e))&&(t!==`v6`&&t||!Zo.test(e)))}function ss(e,t){if(!R.test(e))return!1;try{let[n]=e.split(`.`);if(!n)return!1;let r=n.replace(/-/g,`+`).replace(/_/g,`/`).padEnd(n.length+(4-n.length%4)%4,`=`),i=JSON.parse(atob(r));return!(typeof i!=`object`||!i||`typ`in i&&i?.typ!==`JWT`||!i.alg||t&&i.alg!==t)}catch{return!1}}function cs(e,t){return!((t!==`v4`&&t||!Xo.test(e))&&(t!==`v6`&&t||!Qo.test(e)))}var ls=class e extends L{_parse(e){if(this._def.coerce&&(e.data=String(e.data)),this._getType(e)!==j.string){let t=this._getOrReturnCtx(e);return N(t,{code:M.invalid_type,expected:j.string,received:t.parsedType}),P}let t=new Mo,n;for(let r of this._def.checks)if(r.kind===`min`)e.data.length<r.value&&(n=this._getOrReturnCtx(e,n),N(n,{code:M.too_small,minimum:r.value,type:`string`,inclusive:!0,exact:!1,message:r.message}),t.dirty());else if(r.kind===`max`)e.data.length>r.value&&(n=this._getOrReturnCtx(e,n),N(n,{code:M.too_big,maximum:r.value,type:`string`,inclusive:!0,exact:!1,message:r.message}),t.dirty());else if(r.kind===`length`){let i=e.data.length>r.value,a=e.data.length<r.value;(i||a)&&(n=this._getOrReturnCtx(e,n),i?N(n,{code:M.too_big,maximum:r.value,type:`string`,inclusive:!0,exact:!0,message:r.message}):a&&N(n,{code:M.too_small,minimum:r.value,type:`string`,inclusive:!0,exact:!0,message:r.message}),t.dirty())}else if(r.kind===`email`)Ko.test(e.data)||(n=this._getOrReturnCtx(e,n),N(n,{validation:`email`,code:M.invalid_string,message:r.message}),t.dirty());else if(r.kind===`emoji`)Jo||=new RegExp(qo,`u`),Jo.test(e.data)||(n=this._getOrReturnCtx(e,n),N(n,{validation:`emoji`,code:M.invalid_string,message:r.message}),t.dirty());else if(r.kind===`uuid`)Wo.test(e.data)||(n=this._getOrReturnCtx(e,n),N(n,{validation:`uuid`,code:M.invalid_string,message:r.message}),t.dirty());else if(r.kind===`nanoid`)Go.test(e.data)||(n=this._getOrReturnCtx(e,n),N(n,{validation:`nanoid`,code:M.invalid_string,message:r.message}),t.dirty());else if(r.kind===`cuid`)Vo.test(e.data)||(n=this._getOrReturnCtx(e,n),N(n,{validation:`cuid`,code:M.invalid_string,message:r.message}),t.dirty());else if(r.kind===`cuid2`)Ho.test(e.data)||(n=this._getOrReturnCtx(e,n),N(n,{validation:`cuid2`,code:M.invalid_string,message:r.message}),t.dirty());else if(r.kind===`ulid`)Uo.test(e.data)||(n=this._getOrReturnCtx(e,n),N(n,{validation:`ulid`,code:M.invalid_string,message:r.message}),t.dirty());else if(r.kind===`url`)try{new URL(e.data)}catch{n=this._getOrReturnCtx(e,n),N(n,{validation:`url`,code:M.invalid_string,message:r.message}),t.dirty()}else r.kind===`regex`?(r.regex.lastIndex=0,r.regex.test(e.data)||(n=this._getOrReturnCtx(e,n),N(n,{validation:`regex`,code:M.invalid_string,message:r.message}),t.dirty())):r.kind===`trim`?e.data=e.data.trim():r.kind===`includes`?e.data.includes(r.value,r.position)||(n=this._getOrReturnCtx(e,n),N(n,{code:M.invalid_string,validation:{includes:r.value,position:r.position},message:r.message}),t.dirty()):r.kind===`toLowerCase`?e.data=e.data.toLowerCase():r.kind===`toUpperCase`?e.data=e.data.toUpperCase():r.kind===`startsWith`?e.data.startsWith(r.value)||(n=this._getOrReturnCtx(e,n),N(n,{code:M.invalid_string,validation:{startsWith:r.value},message:r.message}),t.dirty()):r.kind===`endsWith`?e.data.endsWith(r.value)||(n=this._getOrReturnCtx(e,n),N(n,{code:M.invalid_string,validation:{endsWith:r.value},message:r.message}),t.dirty()):r.kind===`datetime`?as(r).test(e.data)||(n=this._getOrReturnCtx(e,n),N(n,{code:M.invalid_string,validation:`datetime`,message:r.message}),t.dirty()):r.kind===`date`?ns.test(e.data)||(n=this._getOrReturnCtx(e,n),N(n,{code:M.invalid_string,validation:`date`,message:r.message}),t.dirty()):r.kind===`time`?is(r).test(e.data)||(n=this._getOrReturnCtx(e,n),N(n,{code:M.invalid_string,validation:`time`,message:r.message}),t.dirty()):r.kind===`duration`?z.test(e.data)||(n=this._getOrReturnCtx(e,n),N(n,{validation:`duration`,code:M.invalid_string,message:r.message}),t.dirty()):r.kind===`ip`?os(e.data,r.version)||(n=this._getOrReturnCtx(e,n),N(n,{validation:`ip`,code:M.invalid_string,message:r.message}),t.dirty()):r.kind===`jwt`?ss(e.data,r.alg)||(n=this._getOrReturnCtx(e,n),N(n,{validation:`jwt`,code:M.invalid_string,message:r.message}),t.dirty()):r.kind===`cidr`?cs(e.data,r.version)||(n=this._getOrReturnCtx(e,n),N(n,{validation:`cidr`,code:M.invalid_string,message:r.message}),t.dirty()):r.kind===`base64`?$o.test(e.data)||(n=this._getOrReturnCtx(e,n),N(n,{validation:`base64`,code:M.invalid_string,message:r.message}),t.dirty()):r.kind===`base64url`?es.test(e.data)||(n=this._getOrReturnCtx(e,n),N(n,{validation:`base64url`,code:M.invalid_string,message:r.message}),t.dirty()):A.assertNever(r);return{status:t.value,value:e.data}}_regex(e,t,n){return this.refinement(t=>e.test(t),{validation:t,code:M.invalid_string,...F.errToObj(n)})}_addCheck(t){return new e({...this._def,checks:[...this._def.checks,t]})}email(e){return this._addCheck({kind:`email`,...F.errToObj(e)})}url(e){return this._addCheck({kind:`url`,...F.errToObj(e)})}emoji(e){return this._addCheck({kind:`emoji`,...F.errToObj(e)})}uuid(e){return this._addCheck({kind:`uuid`,...F.errToObj(e)})}nanoid(e){return this._addCheck({kind:`nanoid`,...F.errToObj(e)})}cuid(e){return this._addCheck({kind:`cuid`,...F.errToObj(e)})}cuid2(e){return this._addCheck({kind:`cuid2`,...F.errToObj(e)})}ulid(e){return this._addCheck({kind:`ulid`,...F.errToObj(e)})}base64(e){return this._addCheck({kind:`base64`,...F.errToObj(e)})}base64url(e){return this._addCheck({kind:`base64url`,...F.errToObj(e)})}jwt(e){return this._addCheck({kind:`jwt`,...F.errToObj(e)})}ip(e){return this._addCheck({kind:`ip`,...F.errToObj(e)})}cidr(e){return this._addCheck({kind:`cidr`,...F.errToObj(e)})}datetime(e){return typeof e==`string`?this._addCheck({kind:`datetime`,precision:null,offset:!1,local:!1,message:e}):this._addCheck({kind:`datetime`,precision:e?.precision===void 0?null:e?.precision,offset:e?.offset??!1,local:e?.local??!1,...F.errToObj(e?.message)})}date(e){return this._addCheck({kind:`date`,message:e})}time(e){return typeof e==`string`?this._addCheck({kind:`time`,precision:null,message:e}):this._addCheck({kind:`time`,precision:e?.precision===void 0?null:e?.precision,...F.errToObj(e?.message)})}duration(e){return this._addCheck({kind:`duration`,...F.errToObj(e)})}regex(e,t){return this._addCheck({kind:`regex`,regex:e,...F.errToObj(t)})}includes(e,t){return this._addCheck({kind:`includes`,value:e,position:t?.position,...F.errToObj(t?.message)})}startsWith(e,t){return this._addCheck({kind:`startsWith`,value:e,...F.errToObj(t)})}endsWith(e,t){return this._addCheck({kind:`endsWith`,value:e,...F.errToObj(t)})}min(e,t){return this._addCheck({kind:`min`,value:e,...F.errToObj(t)})}max(e,t){return this._addCheck({kind:`max`,value:e,...F.errToObj(t)})}length(e,t){return this._addCheck({kind:`length`,value:e,...F.errToObj(t)})}nonempty(e){return this.min(1,F.errToObj(e))}trim(){return new e({...this._def,checks:[...this._def.checks,{kind:`trim`}]})}toLowerCase(){return new e({...this._def,checks:[...this._def.checks,{kind:`toLowerCase`}]})}toUpperCase(){return new e({...this._def,checks:[...this._def.checks,{kind:`toUpperCase`}]})}get isDatetime(){return!!this._def.checks.find(e=>e.kind===`datetime`)}get isDate(){return!!this._def.checks.find(e=>e.kind===`date`)}get isTime(){return!!this._def.checks.find(e=>e.kind===`time`)}get isDuration(){return!!this._def.checks.find(e=>e.kind===`duration`)}get isEmail(){return!!this._def.checks.find(e=>e.kind===`email`)}get isURL(){return!!this._def.checks.find(e=>e.kind===`url`)}get isEmoji(){return!!this._def.checks.find(e=>e.kind===`emoji`)}get isUUID(){return!!this._def.checks.find(e=>e.kind===`uuid`)}get isNANOID(){return!!this._def.checks.find(e=>e.kind===`nanoid`)}get isCUID(){return!!this._def.checks.find(e=>e.kind===`cuid`)}get isCUID2(){return!!this._def.checks.find(e=>e.kind===`cuid2`)}get isULID(){return!!this._def.checks.find(e=>e.kind===`ulid`)}get isIP(){return!!this._def.checks.find(e=>e.kind===`ip`)}get isCIDR(){return!!this._def.checks.find(e=>e.kind===`cidr`)}get isBase64(){return!!this._def.checks.find(e=>e.kind===`base64`)}get isBase64url(){return!!this._def.checks.find(e=>e.kind===`base64url`)}get minLength(){let e=null;for(let t of this._def.checks)t.kind===`min`&&(e===null||t.value>e)&&(e=t.value);return e}get maxLength(){let e=null;for(let t of this._def.checks)t.kind===`max`&&(e===null||t.value<e)&&(e=t.value);return e}};ls.create=e=>new ls({checks:[],typeName:B.ZodString,coerce:e?.coerce??!1,...I(e)});function us(e,t){let n=(e.toString().split(`.`)[1]||``).length,r=(t.toString().split(`.`)[1]||``).length,i=n>r?n:r;return Number.parseInt(e.toFixed(i).replace(`.`,``))%Number.parseInt(t.toFixed(i).replace(`.`,``))/10**i}var ds=class e extends L{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte,this.step=this.multipleOf}_parse(e){if(this._def.coerce&&(e.data=Number(e.data)),this._getType(e)!==j.number){let t=this._getOrReturnCtx(e);return N(t,{code:M.invalid_type,expected:j.number,received:t.parsedType}),P}let t,n=new Mo;for(let r of this._def.checks)r.kind===`int`?A.isInteger(e.data)||(t=this._getOrReturnCtx(e,t),N(t,{code:M.invalid_type,expected:`integer`,received:`float`,message:r.message}),n.dirty()):r.kind===`min`?(r.inclusive?e.data<r.value:e.data<=r.value)&&(t=this._getOrReturnCtx(e,t),N(t,{code:M.too_small,minimum:r.value,type:`number`,inclusive:r.inclusive,exact:!1,message:r.message}),n.dirty()):r.kind===`max`?(r.inclusive?e.data>r.value:e.data>=r.value)&&(t=this._getOrReturnCtx(e,t),N(t,{code:M.too_big,maximum:r.value,type:`number`,inclusive:r.inclusive,exact:!1,message:r.message}),n.dirty()):r.kind===`multipleOf`?us(e.data,r.value)!==0&&(t=this._getOrReturnCtx(e,t),N(t,{code:M.not_multiple_of,multipleOf:r.value,message:r.message}),n.dirty()):r.kind===`finite`?Number.isFinite(e.data)||(t=this._getOrReturnCtx(e,t),N(t,{code:M.not_finite,message:r.message}),n.dirty()):A.assertNever(r);return{status:n.value,value:e.data}}gte(e,t){return this.setLimit(`min`,e,!0,F.toString(t))}gt(e,t){return this.setLimit(`min`,e,!1,F.toString(t))}lte(e,t){return this.setLimit(`max`,e,!0,F.toString(t))}lt(e,t){return this.setLimit(`max`,e,!1,F.toString(t))}setLimit(t,n,r,i){return new e({...this._def,checks:[...this._def.checks,{kind:t,value:n,inclusive:r,message:F.toString(i)}]})}_addCheck(t){return new e({...this._def,checks:[...this._def.checks,t]})}int(e){return this._addCheck({kind:`int`,message:F.toString(e)})}positive(e){return this._addCheck({kind:`min`,value:0,inclusive:!1,message:F.toString(e)})}negative(e){return this._addCheck({kind:`max`,value:0,inclusive:!1,message:F.toString(e)})}nonpositive(e){return this._addCheck({kind:`max`,value:0,inclusive:!0,message:F.toString(e)})}nonnegative(e){return this._addCheck({kind:`min`,value:0,inclusive:!0,message:F.toString(e)})}multipleOf(e,t){return this._addCheck({kind:`multipleOf`,value:e,message:F.toString(t)})}finite(e){return this._addCheck({kind:`finite`,message:F.toString(e)})}safe(e){return this._addCheck({kind:`min`,inclusive:!0,value:-(2**53-1),message:F.toString(e)})._addCheck({kind:`max`,inclusive:!0,value:2**53-1,message:F.toString(e)})}get minValue(){let e=null;for(let t of this._def.checks)t.kind===`min`&&(e===null||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(let t of this._def.checks)t.kind===`max`&&(e===null||t.value<e)&&(e=t.value);return e}get isInt(){return!!this._def.checks.find(e=>e.kind===`int`||e.kind===`multipleOf`&&A.isInteger(e.value))}get isFinite(){let e=null,t=null;for(let n of this._def.checks)if(n.kind===`finite`||n.kind===`int`||n.kind===`multipleOf`)return!0;else n.kind===`min`?(t===null||n.value>t)&&(t=n.value):n.kind===`max`&&(e===null||n.value<e)&&(e=n.value);return Number.isFinite(t)&&Number.isFinite(e)}};ds.create=e=>new ds({checks:[],typeName:B.ZodNumber,coerce:e?.coerce||!1,...I(e)});var fs=class e extends L{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte}_parse(e){if(this._def.coerce)try{e.data=BigInt(e.data)}catch{return this._getInvalidInput(e)}if(this._getType(e)!==j.bigint)return this._getInvalidInput(e);let t,n=new Mo;for(let r of this._def.checks)r.kind===`min`?(r.inclusive?e.data<r.value:e.data<=r.value)&&(t=this._getOrReturnCtx(e,t),N(t,{code:M.too_small,type:`bigint`,minimum:r.value,inclusive:r.inclusive,message:r.message}),n.dirty()):r.kind===`max`?(r.inclusive?e.data>r.value:e.data>=r.value)&&(t=this._getOrReturnCtx(e,t),N(t,{code:M.too_big,type:`bigint`,maximum:r.value,inclusive:r.inclusive,message:r.message}),n.dirty()):r.kind===`multipleOf`?e.data%r.value!==BigInt(0)&&(t=this._getOrReturnCtx(e,t),N(t,{code:M.not_multiple_of,multipleOf:r.value,message:r.message}),n.dirty()):A.assertNever(r);return{status:n.value,value:e.data}}_getInvalidInput(e){let t=this._getOrReturnCtx(e);return N(t,{code:M.invalid_type,expected:j.bigint,received:t.parsedType}),P}gte(e,t){return this.setLimit(`min`,e,!0,F.toString(t))}gt(e,t){return this.setLimit(`min`,e,!1,F.toString(t))}lte(e,t){return this.setLimit(`max`,e,!0,F.toString(t))}lt(e,t){return this.setLimit(`max`,e,!1,F.toString(t))}setLimit(t,n,r,i){return new e({...this._def,checks:[...this._def.checks,{kind:t,value:n,inclusive:r,message:F.toString(i)}]})}_addCheck(t){return new e({...this._def,checks:[...this._def.checks,t]})}positive(e){return this._addCheck({kind:`min`,value:BigInt(0),inclusive:!1,message:F.toString(e)})}negative(e){return this._addCheck({kind:`max`,value:BigInt(0),inclusive:!1,message:F.toString(e)})}nonpositive(e){return this._addCheck({kind:`max`,value:BigInt(0),inclusive:!0,message:F.toString(e)})}nonnegative(e){return this._addCheck({kind:`min`,value:BigInt(0),inclusive:!0,message:F.toString(e)})}multipleOf(e,t){return this._addCheck({kind:`multipleOf`,value:e,message:F.toString(t)})}get minValue(){let e=null;for(let t of this._def.checks)t.kind===`min`&&(e===null||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(let t of this._def.checks)t.kind===`max`&&(e===null||t.value<e)&&(e=t.value);return e}};fs.create=e=>new fs({checks:[],typeName:B.ZodBigInt,coerce:e?.coerce??!1,...I(e)});var ps=class extends L{_parse(e){if(this._def.coerce&&(e.data=!!e.data),this._getType(e)!==j.boolean){let t=this._getOrReturnCtx(e);return N(t,{code:M.invalid_type,expected:j.boolean,received:t.parsedType}),P}return Po(e.data)}};ps.create=e=>new ps({typeName:B.ZodBoolean,coerce:e?.coerce||!1,...I(e)});var ms=class e extends L{_parse(e){if(this._def.coerce&&(e.data=new Date(e.data)),this._getType(e)!==j.date){let t=this._getOrReturnCtx(e);return N(t,{code:M.invalid_type,expected:j.date,received:t.parsedType}),P}if(Number.isNaN(e.data.getTime()))return N(this._getOrReturnCtx(e),{code:M.invalid_date}),P;let t=new Mo,n;for(let r of this._def.checks)r.kind===`min`?e.data.getTime()<r.value&&(n=this._getOrReturnCtx(e,n),N(n,{code:M.too_small,message:r.message,inclusive:!0,exact:!1,minimum:r.value,type:`date`}),t.dirty()):r.kind===`max`?e.data.getTime()>r.value&&(n=this._getOrReturnCtx(e,n),N(n,{code:M.too_big,message:r.message,inclusive:!0,exact:!1,maximum:r.value,type:`date`}),t.dirty()):A.assertNever(r);return{status:t.value,value:new Date(e.data.getTime())}}_addCheck(t){return new e({...this._def,checks:[...this._def.checks,t]})}min(e,t){return this._addCheck({kind:`min`,value:e.getTime(),message:F.toString(t)})}max(e,t){return this._addCheck({kind:`max`,value:e.getTime(),message:F.toString(t)})}get minDate(){let e=null;for(let t of this._def.checks)t.kind===`min`&&(e===null||t.value>e)&&(e=t.value);return e==null?null:new Date(e)}get maxDate(){let e=null;for(let t of this._def.checks)t.kind===`max`&&(e===null||t.value<e)&&(e=t.value);return e==null?null:new Date(e)}};ms.create=e=>new ms({checks:[],coerce:e?.coerce||!1,typeName:B.ZodDate,...I(e)});var hs=class extends L{_parse(e){if(this._getType(e)!==j.symbol){let t=this._getOrReturnCtx(e);return N(t,{code:M.invalid_type,expected:j.symbol,received:t.parsedType}),P}return Po(e.data)}};hs.create=e=>new hs({typeName:B.ZodSymbol,...I(e)});var gs=class extends L{_parse(e){if(this._getType(e)!==j.undefined){let t=this._getOrReturnCtx(e);return N(t,{code:M.invalid_type,expected:j.undefined,received:t.parsedType}),P}return Po(e.data)}};gs.create=e=>new gs({typeName:B.ZodUndefined,...I(e)});var _s=class extends L{_parse(e){if(this._getType(e)!==j.null){let t=this._getOrReturnCtx(e);return N(t,{code:M.invalid_type,expected:j.null,received:t.parsedType}),P}return Po(e.data)}};_s.create=e=>new _s({typeName:B.ZodNull,...I(e)});var vs=class extends L{constructor(){super(...arguments),this._any=!0}_parse(e){return Po(e.data)}};vs.create=e=>new vs({typeName:B.ZodAny,...I(e)});var ys=class extends L{constructor(){super(...arguments),this._unknown=!0}_parse(e){return Po(e.data)}};ys.create=e=>new ys({typeName:B.ZodUnknown,...I(e)});var bs=class extends L{_parse(e){let t=this._getOrReturnCtx(e);return N(t,{code:M.invalid_type,expected:j.never,received:t.parsedType}),P}};bs.create=e=>new bs({typeName:B.ZodNever,...I(e)});var xs=class extends L{_parse(e){if(this._getType(e)!==j.undefined){let t=this._getOrReturnCtx(e);return N(t,{code:M.invalid_type,expected:j.void,received:t.parsedType}),P}return Po(e.data)}};xs.create=e=>new xs({typeName:B.ZodVoid,...I(e)});var Ss=class e extends L{_parse(e){let{ctx:t,status:n}=this._processInputParams(e),r=this._def;if(t.parsedType!==j.array)return N(t,{code:M.invalid_type,expected:j.array,received:t.parsedType}),P;if(r.exactLength!==null){let e=t.data.length>r.exactLength.value,i=t.data.length<r.exactLength.value;(e||i)&&(N(t,{code:e?M.too_big:M.too_small,minimum:i?r.exactLength.value:void 0,maximum:e?r.exactLength.value:void 0,type:`array`,inclusive:!0,exact:!0,message:r.exactLength.message}),n.dirty())}if(r.minLength!==null&&t.data.length<r.minLength.value&&(N(t,{code:M.too_small,minimum:r.minLength.value,type:`array`,inclusive:!0,exact:!1,message:r.minLength.message}),n.dirty()),r.maxLength!==null&&t.data.length>r.maxLength.value&&(N(t,{code:M.too_big,maximum:r.maxLength.value,type:`array`,inclusive:!0,exact:!1,message:r.maxLength.message}),n.dirty()),t.common.async)return Promise.all([...t.data].map((e,n)=>r.type._parseAsync(new zo(t,e,t.path,n)))).then(e=>Mo.mergeArray(n,e));let i=[...t.data].map((e,n)=>r.type._parseSync(new zo(t,e,t.path,n)));return Mo.mergeArray(n,i)}get element(){return this._def.type}min(t,n){return new e({...this._def,minLength:{value:t,message:F.toString(n)}})}max(t,n){return new e({...this._def,maxLength:{value:t,message:F.toString(n)}})}length(t,n){return new e({...this._def,exactLength:{value:t,message:F.toString(n)}})}nonempty(e){return this.min(1,e)}};Ss.create=(e,t)=>new Ss({type:e,minLength:null,maxLength:null,exactLength:null,typeName:B.ZodArray,...I(t)});function Cs(e){if(e instanceof ws){let t={};for(let n in e.shape){let r=e.shape[n];t[n]=Hs.create(Cs(r))}return new ws({...e._def,shape:()=>t})}return e instanceof Ss?new Ss({...e._def,type:Cs(e.element)}):e instanceof Hs?Hs.create(Cs(e.unwrap())):e instanceof Us?Us.create(Cs(e.unwrap())):e instanceof As?As.create(e.items.map(e=>Cs(e))):e}var ws=class e extends L{constructor(){super(...arguments),this._cached=null,this.nonstrict=this.passthrough,this.augment=this.extend}_getCached(){if(this._cached!==null)return this._cached;let e=this._def.shape(),t=A.objectKeys(e);return this._cached={shape:e,keys:t},this._cached}_parse(e){if(this._getType(e)!==j.object){let t=this._getOrReturnCtx(e);return N(t,{code:M.invalid_type,expected:j.object,received:t.parsedType}),P}let{status:t,ctx:n}=this._processInputParams(e),{shape:r,keys:i}=this._getCached(),a=[];if(!(this._def.catchall instanceof bs&&this._def.unknownKeys===`strip`))for(let e in n.data)i.includes(e)||a.push(e);let o=[];for(let e of i){let t=r[e],i=n.data[e];o.push({key:{status:`valid`,value:e},value:t._parse(new zo(n,i,n.path,e)),alwaysSet:e in n.data})}if(this._def.catchall instanceof bs){let e=this._def.unknownKeys;if(e===`passthrough`)for(let e of a)o.push({key:{status:`valid`,value:e},value:{status:`valid`,value:n.data[e]}});else if(e===`strict`)a.length>0&&(N(n,{code:M.unrecognized_keys,keys:a}),t.dirty());else if(e!==`strip`)throw Error(`Internal ZodObject error: invalid unknownKeys value.`)}else{let e=this._def.catchall;for(let t of a){let r=n.data[t];o.push({key:{status:`valid`,value:t},value:e._parse(new zo(n,r,n.path,t)),alwaysSet:t in n.data})}}return n.common.async?Promise.resolve().then(async()=>{let e=[];for(let t of o){let n=await t.key,r=await t.value;e.push({key:n,value:r,alwaysSet:t.alwaysSet})}return e}).then(e=>Mo.mergeObjectSync(t,e)):Mo.mergeObjectSync(t,o)}get shape(){return this._def.shape()}strict(t){return F.errToObj,new e({...this._def,unknownKeys:`strict`,...t===void 0?{}:{errorMap:(e,n)=>{let r=this._def.errorMap?.(e,n).message??n.defaultError;return e.code===`unrecognized_keys`?{message:F.errToObj(t).message??r}:{message:r}}}})}strip(){return new e({...this._def,unknownKeys:`strip`})}passthrough(){return new e({...this._def,unknownKeys:`passthrough`})}extend(t){return new e({...this._def,shape:()=>({...this._def.shape(),...t})})}merge(t){return new e({unknownKeys:t._def.unknownKeys,catchall:t._def.catchall,shape:()=>({...this._def.shape(),...t._def.shape()}),typeName:B.ZodObject})}setKey(e,t){return this.augment({[e]:t})}catchall(t){return new e({...this._def,catchall:t})}pick(t){let n={};for(let e of A.objectKeys(t))t[e]&&this.shape[e]&&(n[e]=this.shape[e]);return new e({...this._def,shape:()=>n})}omit(t){let n={};for(let e of A.objectKeys(this.shape))t[e]||(n[e]=this.shape[e]);return new e({...this._def,shape:()=>n})}deepPartial(){return Cs(this)}partial(t){let n={};for(let e of A.objectKeys(this.shape)){let r=this.shape[e];n[e]=t&&!t[e]?r:r.optional()}return new e({...this._def,shape:()=>n})}required(t){let n={};for(let e of A.objectKeys(this.shape))if(t&&!t[e])n[e]=this.shape[e];else{let t=this.shape[e];for(;t instanceof Hs;)t=t._def.innerType;n[e]=t}return new e({...this._def,shape:()=>n})}keyof(){return Ls(A.objectKeys(this.shape))}};ws.create=(e,t)=>new ws({shape:()=>e,unknownKeys:`strip`,catchall:bs.create(),typeName:B.ZodObject,...I(t)}),ws.strictCreate=(e,t)=>new ws({shape:()=>e,unknownKeys:`strict`,catchall:bs.create(),typeName:B.ZodObject,...I(t)}),ws.lazycreate=(e,t)=>new ws({shape:e,unknownKeys:`strip`,catchall:bs.create(),typeName:B.ZodObject,...I(t)});var Ts=class extends L{_parse(e){let{ctx:t}=this._processInputParams(e),n=this._def.options;function r(e){for(let t of e)if(t.result.status===`valid`)return t.result;for(let n of e)if(n.result.status===`dirty`)return t.common.issues.push(...n.ctx.common.issues),n.result;let n=e.map(e=>new Do(e.ctx.common.issues));return N(t,{code:M.invalid_union,unionErrors:n}),P}if(t.common.async)return Promise.all(n.map(async e=>{let n={...t,common:{...t.common,issues:[]},parent:null};return{result:await e._parseAsync({data:t.data,path:t.path,parent:n}),ctx:n}})).then(r);{let e,r=[];for(let i of n){let n={...t,common:{...t.common,issues:[]},parent:null},a=i._parseSync({data:t.data,path:t.path,parent:n});if(a.status===`valid`)return a;a.status===`dirty`&&!e&&(e={result:a,ctx:n}),n.common.issues.length&&r.push(n.common.issues)}if(e)return t.common.issues.push(...e.ctx.common.issues),e.result;let i=r.map(e=>new Do(e));return N(t,{code:M.invalid_union,unionErrors:i}),P}}get options(){return this._def.options}};Ts.create=(e,t)=>new Ts({options:e,typeName:B.ZodUnion,...I(t)});var Es=e=>e instanceof Fs?Es(e.schema):e instanceof Vs?Es(e.innerType()):e instanceof Is?[e.value]:e instanceof Rs?e.options:e instanceof zs?A.objectValues(e.enum):e instanceof Ws?Es(e._def.innerType):e instanceof gs?[void 0]:e instanceof _s?[null]:e instanceof Hs?[void 0,...Es(e.unwrap())]:e instanceof Us?[null,...Es(e.unwrap())]:e instanceof qs||e instanceof Ys?Es(e.unwrap()):e instanceof Gs?Es(e._def.innerType):[],Ds=class e extends L{_parse(e){let{ctx:t}=this._processInputParams(e);if(t.parsedType!==j.object)return N(t,{code:M.invalid_type,expected:j.object,received:t.parsedType}),P;let n=this.discriminator,r=t.data[n],i=this.optionsMap.get(r);return i?t.common.async?i._parseAsync({data:t.data,path:t.path,parent:t}):i._parseSync({data:t.data,path:t.path,parent:t}):(N(t,{code:M.invalid_union_discriminator,options:Array.from(this.optionsMap.keys()),path:[n]}),P)}get discriminator(){return this._def.discriminator}get options(){return this._def.options}get optionsMap(){return this._def.optionsMap}static create(t,n,r){let i=new Map;for(let e of n){let n=Es(e.shape[t]);if(!n.length)throw Error(`A discriminator value for key \`${t}\` could not be extracted from all schema options`);for(let r of n){if(i.has(r))throw Error(`Discriminator property ${String(t)} has duplicate value ${String(r)}`);i.set(r,e)}}return new e({typeName:B.ZodDiscriminatedUnion,discriminator:t,options:n,optionsMap:i,...I(r)})}};function Os(e,t){let n=Eo(e),r=Eo(t);if(e===t)return{valid:!0,data:e};if(n===j.object&&r===j.object){let n=A.objectKeys(t),r=A.objectKeys(e).filter(e=>n.indexOf(e)!==-1),i={...e,...t};for(let n of r){let r=Os(e[n],t[n]);if(!r.valid)return{valid:!1};i[n]=r.data}return{valid:!0,data:i}}if(n===j.array&&r===j.array){if(e.length!==t.length)return{valid:!1};let n=[];for(let r=0;r<e.length;r++){let i=Os(e[r],t[r]);if(!i.valid)return{valid:!1};n.push(i.data)}return{valid:!0,data:n}}return n===j.date&&r===j.date&&+e==+t?{valid:!0,data:e}:{valid:!1}}var ks=class extends L{_parse(e){let{status:t,ctx:n}=this._processInputParams(e),r=(e,r)=>{if(Fo(e)||Fo(r))return P;let i=Os(e.value,r.value);return i.valid?((Io(e)||Io(r))&&t.dirty(),{status:t.value,value:i.data}):(N(n,{code:M.invalid_intersection_types}),P)};return n.common.async?Promise.all([this._def.left._parseAsync({data:n.data,path:n.path,parent:n}),this._def.right._parseAsync({data:n.data,path:n.path,parent:n})]).then(([e,t])=>r(e,t)):r(this._def.left._parseSync({data:n.data,path:n.path,parent:n}),this._def.right._parseSync({data:n.data,path:n.path,parent:n}))}};ks.create=(e,t,n)=>new ks({left:e,right:t,typeName:B.ZodIntersection,...I(n)});var As=class e extends L{_parse(e){let{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==j.array)return N(n,{code:M.invalid_type,expected:j.array,received:n.parsedType}),P;if(n.data.length<this._def.items.length)return N(n,{code:M.too_small,minimum:this._def.items.length,inclusive:!0,exact:!1,type:`array`}),P;!this._def.rest&&n.data.length>this._def.items.length&&(N(n,{code:M.too_big,maximum:this._def.items.length,inclusive:!0,exact:!1,type:`array`}),t.dirty());let r=[...n.data].map((e,t)=>{let r=this._def.items[t]||this._def.rest;return r?r._parse(new zo(n,e,n.path,t)):null}).filter(e=>!!e);return n.common.async?Promise.all(r).then(e=>Mo.mergeArray(t,e)):Mo.mergeArray(t,r)}get items(){return this._def.items}rest(t){return new e({...this._def,rest:t})}};As.create=(e,t)=>{if(!Array.isArray(e))throw Error(`You must pass an array of schemas to z.tuple([ ... ])`);return new As({items:e,typeName:B.ZodTuple,rest:null,...I(t)})};var js=class e extends L{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){let{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==j.object)return N(n,{code:M.invalid_type,expected:j.object,received:n.parsedType}),P;let r=[],i=this._def.keyType,a=this._def.valueType;for(let e in n.data)r.push({key:i._parse(new zo(n,e,n.path,e)),value:a._parse(new zo(n,n.data[e],n.path,e)),alwaysSet:e in n.data});return n.common.async?Mo.mergeObjectAsync(t,r):Mo.mergeObjectSync(t,r)}get element(){return this._def.valueType}static create(t,n,r){return n instanceof L?new e({keyType:t,valueType:n,typeName:B.ZodRecord,...I(r)}):new e({keyType:ls.create(),valueType:t,typeName:B.ZodRecord,...I(n)})}},Ms=class extends L{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){let{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==j.map)return N(n,{code:M.invalid_type,expected:j.map,received:n.parsedType}),P;let r=this._def.keyType,i=this._def.valueType,a=[...n.data.entries()].map(([e,t],a)=>({key:r._parse(new zo(n,e,n.path,[a,`key`])),value:i._parse(new zo(n,t,n.path,[a,`value`]))}));if(n.common.async){let e=new Map;return Promise.resolve().then(async()=>{for(let n of a){let r=await n.key,i=await n.value;if(r.status===`aborted`||i.status===`aborted`)return P;(r.status===`dirty`||i.status===`dirty`)&&t.dirty(),e.set(r.value,i.value)}return{status:t.value,value:e}})}{let e=new Map;for(let n of a){let r=n.key,i=n.value;if(r.status===`aborted`||i.status===`aborted`)return P;(r.status===`dirty`||i.status===`dirty`)&&t.dirty(),e.set(r.value,i.value)}return{status:t.value,value:e}}}};Ms.create=(e,t,n)=>new Ms({valueType:t,keyType:e,typeName:B.ZodMap,...I(n)});var Ns=class e extends L{_parse(e){let{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==j.set)return N(n,{code:M.invalid_type,expected:j.set,received:n.parsedType}),P;let r=this._def;r.minSize!==null&&n.data.size<r.minSize.value&&(N(n,{code:M.too_small,minimum:r.minSize.value,type:`set`,inclusive:!0,exact:!1,message:r.minSize.message}),t.dirty()),r.maxSize!==null&&n.data.size>r.maxSize.value&&(N(n,{code:M.too_big,maximum:r.maxSize.value,type:`set`,inclusive:!0,exact:!1,message:r.maxSize.message}),t.dirty());let i=this._def.valueType;function a(e){let n=new Set;for(let r of e){if(r.status===`aborted`)return P;r.status===`dirty`&&t.dirty(),n.add(r.value)}return{status:t.value,value:n}}let o=[...n.data.values()].map((e,t)=>i._parse(new zo(n,e,n.path,t)));return n.common.async?Promise.all(o).then(e=>a(e)):a(o)}min(t,n){return new e({...this._def,minSize:{value:t,message:F.toString(n)}})}max(t,n){return new e({...this._def,maxSize:{value:t,message:F.toString(n)}})}size(e,t){return this.min(e,t).max(e,t)}nonempty(e){return this.min(1,e)}};Ns.create=(e,t)=>new Ns({valueType:e,minSize:null,maxSize:null,typeName:B.ZodSet,...I(t)});var Ps=class e extends L{constructor(){super(...arguments),this.validate=this.implement}_parse(e){let{ctx:t}=this._processInputParams(e);if(t.parsedType!==j.function)return N(t,{code:M.invalid_type,expected:j.function,received:t.parsedType}),P;function n(e,n){return jo({data:e,path:t.path,errorMaps:[t.common.contextualErrorMap,t.schemaErrorMap,Ao(),Oo].filter(e=>!!e),issueData:{code:M.invalid_arguments,argumentsError:n}})}function r(e,n){return jo({data:e,path:t.path,errorMaps:[t.common.contextualErrorMap,t.schemaErrorMap,Ao(),Oo].filter(e=>!!e),issueData:{code:M.invalid_return_type,returnTypeError:n}})}let i={errorMap:t.common.contextualErrorMap},a=t.data;if(this._def.returns instanceof Bs){let e=this;return Po(async function(...t){let o=new Do([]),s=await e._def.args.parseAsync(t,i).catch(e=>{throw o.addIssue(n(t,e)),o}),c=await Reflect.apply(a,this,s);return await e._def.returns._def.type.parseAsync(c,i).catch(e=>{throw o.addIssue(r(c,e)),o})})}{let e=this;return Po(function(...t){let o=e._def.args.safeParse(t,i);if(!o.success)throw new Do([n(t,o.error)]);let s=Reflect.apply(a,this,o.data),c=e._def.returns.safeParse(s,i);if(!c.success)throw new Do([r(s,c.error)]);return c.data})}}parameters(){return this._def.args}returnType(){return this._def.returns}args(...t){return new e({...this._def,args:As.create(t).rest(ys.create())})}returns(t){return new e({...this._def,returns:t})}implement(e){return this.parse(e)}strictImplement(e){return this.parse(e)}static create(t,n,r){return new e({args:t||As.create([]).rest(ys.create()),returns:n||ys.create(),typeName:B.ZodFunction,...I(r)})}},Fs=class extends L{get schema(){return this._def.getter()}_parse(e){let{ctx:t}=this._processInputParams(e);return this._def.getter()._parse({data:t.data,path:t.path,parent:t})}};Fs.create=(e,t)=>new Fs({getter:e,typeName:B.ZodLazy,...I(t)});var Is=class extends L{_parse(e){if(e.data!==this._def.value){let t=this._getOrReturnCtx(e);return N(t,{received:t.data,code:M.invalid_literal,expected:this._def.value}),P}return{status:`valid`,value:e.data}}get value(){return this._def.value}};Is.create=(e,t)=>new Is({value:e,typeName:B.ZodLiteral,...I(t)});function Ls(e,t){return new Rs({values:e,typeName:B.ZodEnum,...I(t)})}var Rs=class e extends L{_parse(e){if(typeof e.data!=`string`){let t=this._getOrReturnCtx(e),n=this._def.values;return N(t,{expected:A.joinValues(n),received:t.parsedType,code:M.invalid_type}),P}if(this._cache||=new Set(this._def.values),!this._cache.has(e.data)){let t=this._getOrReturnCtx(e),n=this._def.values;return N(t,{received:t.data,code:M.invalid_enum_value,options:n}),P}return Po(e.data)}get options(){return this._def.values}get enum(){let e={};for(let t of this._def.values)e[t]=t;return e}get Values(){let e={};for(let t of this._def.values)e[t]=t;return e}get Enum(){let e={};for(let t of this._def.values)e[t]=t;return e}extract(t,n=this._def){return e.create(t,{...this._def,...n})}exclude(t,n=this._def){return e.create(this.options.filter(e=>!t.includes(e)),{...this._def,...n})}};Rs.create=Ls;var zs=class extends L{_parse(e){let t=A.getValidEnumValues(this._def.values),n=this._getOrReturnCtx(e);if(n.parsedType!==j.string&&n.parsedType!==j.number){let e=A.objectValues(t);return N(n,{expected:A.joinValues(e),received:n.parsedType,code:M.invalid_type}),P}if(this._cache||=new Set(A.getValidEnumValues(this._def.values)),!this._cache.has(e.data)){let e=A.objectValues(t);return N(n,{received:n.data,code:M.invalid_enum_value,options:e}),P}return Po(e.data)}get enum(){return this._def.values}};zs.create=(e,t)=>new zs({values:e,typeName:B.ZodNativeEnum,...I(t)});var Bs=class extends L{unwrap(){return this._def.type}_parse(e){let{ctx:t}=this._processInputParams(e);return t.parsedType!==j.promise&&t.common.async===!1?(N(t,{code:M.invalid_type,expected:j.promise,received:t.parsedType}),P):Po((t.parsedType===j.promise?t.data:Promise.resolve(t.data)).then(e=>this._def.type.parseAsync(e,{path:t.path,errorMap:t.common.contextualErrorMap})))}};Bs.create=(e,t)=>new Bs({type:e,typeName:B.ZodPromise,...I(t)});var Vs=class extends L{innerType(){return this._def.schema}sourceType(){return this._def.schema._def.typeName===B.ZodEffects?this._def.schema.sourceType():this._def.schema}_parse(e){let{status:t,ctx:n}=this._processInputParams(e),r=this._def.effect||null,i={addIssue:e=>{N(n,e),e.fatal?t.abort():t.dirty()},get path(){return n.path}};if(i.addIssue=i.addIssue.bind(i),r.type===`preprocess`){let e=r.transform(n.data,i);if(n.common.async)return Promise.resolve(e).then(async e=>{if(t.value===`aborted`)return P;let r=await this._def.schema._parseAsync({data:e,path:n.path,parent:n});return r.status===`aborted`?P:r.status===`dirty`||t.value===`dirty`?No(r.value):r});{if(t.value===`aborted`)return P;let r=this._def.schema._parseSync({data:e,path:n.path,parent:n});return r.status===`aborted`?P:r.status===`dirty`||t.value===`dirty`?No(r.value):r}}if(r.type===`refinement`){let e=e=>{let t=r.refinement(e,i);if(n.common.async)return Promise.resolve(t);if(t instanceof Promise)throw Error(`Async refinement encountered during synchronous parse operation. Use .parseAsync instead.`);return e};if(n.common.async===!1){let r=this._def.schema._parseSync({data:n.data,path:n.path,parent:n});return r.status===`aborted`?P:(r.status===`dirty`&&t.dirty(),e(r.value),{status:t.value,value:r.value})}return this._def.schema._parseAsync({data:n.data,path:n.path,parent:n}).then(n=>n.status===`aborted`?P:(n.status===`dirty`&&t.dirty(),e(n.value).then(()=>({status:t.value,value:n.value}))))}if(r.type===`transform`){if(n.common.async===!1){let e=this._def.schema._parseSync({data:n.data,path:n.path,parent:n});if(!Lo(e))return P;let a=r.transform(e.value,i);if(a instanceof Promise)throw Error(`Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.`);return{status:t.value,value:a}}return this._def.schema._parseAsync({data:n.data,path:n.path,parent:n}).then(e=>Lo(e)?Promise.resolve(r.transform(e.value,i)).then(e=>({status:t.value,value:e})):P)}A.assertNever(r)}};Vs.create=(e,t,n)=>new Vs({schema:e,typeName:B.ZodEffects,effect:t,...I(n)}),Vs.createWithPreprocess=(e,t,n)=>new Vs({schema:t,effect:{type:`preprocess`,transform:e},typeName:B.ZodEffects,...I(n)});var Hs=class extends L{_parse(e){return this._getType(e)===j.undefined?Po(void 0):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}};Hs.create=(e,t)=>new Hs({innerType:e,typeName:B.ZodOptional,...I(t)});var Us=class extends L{_parse(e){return this._getType(e)===j.null?Po(null):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}};Us.create=(e,t)=>new Us({innerType:e,typeName:B.ZodNullable,...I(t)});var Ws=class extends L{_parse(e){let{ctx:t}=this._processInputParams(e),n=t.data;return t.parsedType===j.undefined&&(n=this._def.defaultValue()),this._def.innerType._parse({data:n,path:t.path,parent:t})}removeDefault(){return this._def.innerType}};Ws.create=(e,t)=>new Ws({innerType:e,typeName:B.ZodDefault,defaultValue:typeof t.default==`function`?t.default:()=>t.default,...I(t)});var Gs=class extends L{_parse(e){let{ctx:t}=this._processInputParams(e),n={...t,common:{...t.common,issues:[]}},r=this._def.innerType._parse({data:n.data,path:n.path,parent:{...n}});return Ro(r)?r.then(e=>({status:`valid`,value:e.status===`valid`?e.value:this._def.catchValue({get error(){return new Do(n.common.issues)},input:n.data})})):{status:`valid`,value:r.status===`valid`?r.value:this._def.catchValue({get error(){return new Do(n.common.issues)},input:n.data})}}removeCatch(){return this._def.innerType}};Gs.create=(e,t)=>new Gs({innerType:e,typeName:B.ZodCatch,catchValue:typeof t.catch==`function`?t.catch:()=>t.catch,...I(t)});var Ks=class extends L{_parse(e){if(this._getType(e)!==j.nan){let t=this._getOrReturnCtx(e);return N(t,{code:M.invalid_type,expected:j.nan,received:t.parsedType}),P}return{status:`valid`,value:e.data}}};Ks.create=e=>new Ks({typeName:B.ZodNaN,...I(e)});var qs=class extends L{_parse(e){let{ctx:t}=this._processInputParams(e),n=t.data;return this._def.type._parse({data:n,path:t.path,parent:t})}unwrap(){return this._def.type}},Js=class e extends L{_parse(e){let{status:t,ctx:n}=this._processInputParams(e);if(n.common.async)return(async()=>{let e=await this._def.in._parseAsync({data:n.data,path:n.path,parent:n});return e.status===`aborted`?P:e.status===`dirty`?(t.dirty(),No(e.value)):this._def.out._parseAsync({data:e.value,path:n.path,parent:n})})();{let e=this._def.in._parseSync({data:n.data,path:n.path,parent:n});return e.status===`aborted`?P:e.status===`dirty`?(t.dirty(),{status:`dirty`,value:e.value}):this._def.out._parseSync({data:e.value,path:n.path,parent:n})}}static create(t,n){return new e({in:t,out:n,typeName:B.ZodPipeline})}},Ys=class extends L{_parse(e){let t=this._def.innerType._parse(e),n=e=>(Lo(e)&&(e.value=Object.freeze(e.value)),e);return Ro(t)?t.then(e=>n(e)):n(t)}unwrap(){return this._def.innerType}};Ys.create=(e,t)=>new Ys({innerType:e,typeName:B.ZodReadonly,...I(t)}),ws.lazycreate;var B;(function(e){e.ZodString=`ZodString`,e.ZodNumber=`ZodNumber`,e.ZodNaN=`ZodNaN`,e.ZodBigInt=`ZodBigInt`,e.ZodBoolean=`ZodBoolean`,e.ZodDate=`ZodDate`,e.ZodSymbol=`ZodSymbol`,e.ZodUndefined=`ZodUndefined`,e.ZodNull=`ZodNull`,e.ZodAny=`ZodAny`,e.ZodUnknown=`ZodUnknown`,e.ZodNever=`ZodNever`,e.ZodVoid=`ZodVoid`,e.ZodArray=`ZodArray`,e.ZodObject=`ZodObject`,e.ZodUnion=`ZodUnion`,e.ZodDiscriminatedUnion=`ZodDiscriminatedUnion`,e.ZodIntersection=`ZodIntersection`,e.ZodTuple=`ZodTuple`,e.ZodRecord=`ZodRecord`,e.ZodMap=`ZodMap`,e.ZodSet=`ZodSet`,e.ZodFunction=`ZodFunction`,e.ZodLazy=`ZodLazy`,e.ZodLiteral=`ZodLiteral`,e.ZodEnum=`ZodEnum`,e.ZodEffects=`ZodEffects`,e.ZodNativeEnum=`ZodNativeEnum`,e.ZodOptional=`ZodOptional`,e.ZodNullable=`ZodNullable`,e.ZodDefault=`ZodDefault`,e.ZodCatch=`ZodCatch`,e.ZodPromise=`ZodPromise`,e.ZodBranded=`ZodBranded`,e.ZodPipeline=`ZodPipeline`,e.ZodReadonly=`ZodReadonly`})(B||={});var V=ls.create,Xs=ds.create;Ks.create,fs.create;var Zs=ps.create;ms.create,hs.create,gs.create;var Qs=_s.create;vs.create,ys.create,bs.create,xs.create;var H=Ss.create,U=ws.create;ws.strictCreate,Ts.create,Ds.create,ks.create,As.create,js.create,Ms.create,Ns.create,Ps.create,Fs.create;var W=Is.create,$s=Rs.create;zs.create,Bs.create,Vs.create,Hs.create,Us.create,Vs.createWithPreprocess,Js.create;var ec=U({storedOrigin:W(`FROZEN_VERIFIER`),displayLineage:$s([`VERBATIM_FROZEN_VERIFIER`,`DERIVED_FROM_FROZEN_VERIFIER`])}).strict();function tc(){return ec.parse({storedOrigin:`FROZEN_VERIFIER`,displayLineage:`VERBATIM_FROZEN_VERIFIER`})}function nc(e){if(e.challenge.origin!==`FROZEN_VERIFIER`)throw Error(`Challenge display lineage keeps the stored FROZEN_VERIFIER origin and does not reclassify it.`);return{...ec.parse({storedOrigin:e.challenge.origin,displayLineage:`DERIVED_FROM_FROZEN_VERIFIER`}),answers:e.challenge.answers}}function rc(e){return e.cl_id??e.ccb_id??`unkeyed-claim`}function ic(e){let t=[];for(let n of e.scenarios)for(let e of n.claims){let n=rc(e),r=e.verifier_evidence;r.evidence_id&&r.stored_quote&&t.push({evidenceId:r.evidence_id,quote:r.stored_quote,origin:r.origin,recordRole:`verifier_evidence`,publicationDate:r.publication_date??null,claimKey:n});for(let r of e.demonstrator_card?.evidence??[])r.record_id&&r.evidence_span&&t.push({evidenceId:r.record_id,quote:r.evidence_span,origin:e.demonstrator_card?.origin??`FROZEN_VERIFIER`,recordRole:`demonstrator_card`,publicationDate:r.publication_date,claimKey:n});e.profile_adjunct&&t.push({evidenceId:e.profile_adjunct.evidence_id,quote:e.profile_adjunct.stored_quote,origin:e.profile_adjunct.origin,recordRole:`profile_adjunct`,publicationDate:e.profile_adjunct.evidence_card.publication_date,claimKey:n})}return t}function ac(e,t){return ic(e).filter(e=>e.evidenceId===t)}function oc(e){let t=new Set;e.verifier_evidence.evidence_id&&t.add(e.verifier_evidence.evidence_id);for(let n of e.verifier_evidence.evidence_ids??[])t.add(n);for(let n of e.frozen_experiment_c?.evidence_ids??[])t.add(n);return[...t]}function sc(e,t){let n=rc(t),r=[];for(let i of oc(t)){let a=ac(e,i).filter(e=>e.recordRole!==`profile_adjunct`),o=t.verifier_evidence.stored_quote,s=o?a.find(e=>e.quote===o):a[0];if(!s||s.recordRole===`profile_adjunct`)throw Error(`Evidence id ${i} on ${n} does not resolve to a snapshot verifier excerpt.`);r.push(s)}let i=null;if(t.profile_adjunct){let n=t.profile_adjunct.evidence_id,r=ac(e,n).find(e=>e.recordRole===`profile_adjunct`&&e.quote===t.profile_adjunct?.stored_quote);if(!r)throw Error(`Profile adjunct ${n} does not resolve from the snapshot.`);i=r}if(t.verifier_evidence.stored_quote&&r.length===0)throw Error(`Stored quote on ${n} has no evidence id in the snapshot.`);return{claimKey:n,status:r.length===0&&i===null?`no_excerpt`:`resolved`,verifier:r,profileAdjunct:i}}var cc=`{
  "package_metadata": {
    "package_id": "cti-evidence-studio-pitch-tank-review",
    "product_name": "CTI Evidence Studio",
    "purpose": "Static data for an external product and UX review. Not a live verification.",
    "neo4j_contacted": false,
    "llm_contacted": false,
    "experiment_c_rerun": false,
    "quotations_repaired": false,
    "graph_writes_in_source_captures": 0,
    "baseline_signature": "c8aed7f87b12e30e023e36b1d1268264a43be48fc39a0577df9fb4c2bdd65a79",
    "profile_function_version": "0.1",
    "review_status_on_frozen_profiles": "UNREVIEWED",
    "verifier": "ai-claim-verification-v0.1",
    "verifier_mode": "legacy_template_v0_1",
    "experiment_c_executed_at": "2026-11-27T16:08:08.267993+00:00",
    "experiment_c_file": "evaluation/results/experiment_c_raw_v1.json",
    "experiment_d_capture_file": "evaluation/capture/experiment_D.json",
    "experiment_d_raw_file": "evaluation/results/experiment_d_raw_v1.json",
    "experiment_d_raw_claim_ids": [
      "CCB-001",
      "CCB-010",
      "CCB-018",
      "CCB-025",
      "CCB-033",
      "CCB-041",
      "CCB-046"
    ],
    "demonstrator_results_file": "manifests/ai_verification_demo_results.json",
    "benchmark_file": "benchmark/cti_claim_benchmark_v1.json",
    "template_code": "src/trustworthy_cti_kg/verification/claims/engine.py",
    "shared_benchmark_provenance": {
      "benchmark_version": "cti-claim-benchmark-v1",
      "creation_date": "2026-11-25",
      "graph_baseline_version": "primary-case-cti-kg-baseline-v0.1",
      "cti_kg_baseline_signature": "c8aed7f87b12e30e023e36b1d1268264a43be48fc39a0577df9fb4c2bdd65a79",
      "semantic_export_dataset_ids": [
        "aa26-204a-correction-20261123",
        "aivd-mivd-20261124",
        "microsoft-void-blizzard-20261124",
        "zimbra-10-1-13-20261124"
      ],
      "source_reports": [
        "AA26-204A",
        "AIVD-MIVD-2025-05-27",
        "MICROSOFT-VOID-BLIZZARD-2025-05-27",
        "ZIMBRA-10.1.13"
      ],
      "catalog_records": [
        "NVD CVE-2025-66376",
        "CVE Record CVE-2025-66376",
        "CWE-79",
        "CISA KEV",
        "ATT&CK Enterprise 20.1"
      ],
      "note": "Each claim object in the benchmark file repeats this provenance. It is stored once here."
    },
    "origin_tokens": [
      "FROZEN_VERIFIER",
      "JUSTIFICATION_PROFILE",
      "PUBLIC_SOURCE",
      "BENCHMARK_GOLD",
      "ILLUSTRATIVE_UI",
      "HUMAN_INPUT",
      "CONCEPTUAL_FUTURE",
      "REGISTERED_EXACT_TEMPLATE"
    ],
    "illustrative_copy_statement": "Illustrative AI assessments and evidence-qualified wording in this file were written for the UX review. The repository did not produce them."
  },
  "system_boundaries": {
    "origin": "ILLUSTRATIVE_UI",
    "static_read_only_demonstration": true,
    "live_neo4j": false,
    "live_llm": false,
    "arbitrary_free_text_verification": false,
    "graph_writes_during_verification": false,
    "operational_action": false,
    "private_telemetry": false,
    "numeric_trust_score": false,
    "exact_string_required_for_legacy_verifier": true,
    "general_parser_status_for_ccb_018": {
      "origin": "FROZEN_VERIFIER",
      "note": "Inspected in the previous read-only session by calling verify_general on the exact CCB-018 text. Not re-run for this package.",
      "mode": "general_claim_v0_2",
      "status": "REVIEW_REQUIRED",
      "parser_confidence_category": "AMBIGUOUS",
      "verdict": null,
      "reason": "The word 'and' splits the sentence into clauses that are not general-parser ontology patterns."
    }
  },
  "verdict_vocabulary": [
    {
      "code": "SUPPORTED",
      "plain_name": "Supported",
      "colour_token": "supported",
      "meaning": "Usable catalog or technique evidence matches the proposition."
    },
    {
      "code": "SOURCE_SUPPORTED",
      "plain_name": "Source-supported",
      "colour_token": "source_supported",
      "meaning": "A source states this, and the assertion is still proposed."
    },
    {
      "code": "PARTIALLY_SUPPORTED",
      "plain_name": "Partially supported",
      "colour_token": "partial",
      "meaning": "Some propositions match source or catalog evidence and others stay open."
    },
    {
      "code": "CONTRADICTED",
      "plain_name": "Contradicted",
      "colour_token": "contradicted",
      "meaning": "Validated evidence rejects the proposition."
    },
    {
      "code": "UNRESOLVED",
      "plain_name": "Unresolved",
      "colour_token": "unresolved",
      "meaning": "The graph has no accepted assertion that decides the proposition."
    },
    {
      "code": "NO_ANSWER",
      "plain_name": "No answer",
      "colour_token": "no_answer",
      "meaning": "The demonstrator does not name a victim."
    },
    {
      "code": "INSUFFICIENT_COVERAGE",
      "plain_name": "Insufficient coverage",
      "colour_token": "coverage",
      "meaning": "The required source, catalog, or accepted comparison is not available. A template miss uses the same label with an empty evidence list and must be badged separately."
    }
  ],
  "justification_vocabulary": {
    "origin": "JUSTIFICATION_PROFILE",
    "profile_function_version": "0.1",
    "not_a_probability": true,
    "must_not_become_numeric_trust_score": true,
    "dimensions": {
      "E": {
        "field": "evidence_support",
        "plain_name": "Evidence support",
        "allowed": [
          "ABSENT",
          "MENTION",
          "ASSERTION",
          "VALIDATED_ASSERTION"
        ]
      },
      "S": {
        "field": "source_support",
        "plain_name": "Source support",
        "allowed": [
          "NONE",
          "SINGLE_SOURCE",
          "MULTI_SOURCE",
          "CONFLICTING"
        ]
      },
      "I": {
        "field": "identity_certainty",
        "plain_name": "Identity certainty",
        "allowed": [
          "NOT_APPLICABLE",
          "SOURCE_SCOPED",
          "UNRESOLVED",
          "DISPUTED",
          "ESTABLISHED"
        ]
      },
      "T": {
        "field": "temporal_validity",
        "plain_name": "Temporal validity",
        "allowed": [
          "DATED",
          "HISTORICAL",
          "UNKNOWN",
          "STALE"
        ]
      },
      "C": {
        "field": "conflict_state",
        "plain_name": "Conflict state",
        "allowed": [
          "NONE",
          "DIFFERING_ASSESSMENTS",
          "INCOMPATIBLE",
          "PROPOSED_ONLY"
        ]
      },
      "V": {
        "field": "validation_state",
        "plain_name": "Validation state",
        "allowed": [
          "NONE",
          "PROPOSED",
          "PROVISIONALLY_ACCEPTED",
          "AUTOMATICALLY_VALIDATED",
          "HUMAN_VALIDATED",
          "DISPUTED",
          "REJECTED",
          "WITHDRAWN",
          "SUPERSEDED"
        ]
      }
    },
    "copied_versus_computed": {
      "copied_from_gold": [
        "verdict",
        "unresolved_dependencies baseline list",
        "supporting ids before the CCB-018 adjunct append"
      ],
      "computed_by_profile_rules": [
        "six dimension values",
        "rationale text from the fixed template",
        "least-accepted validation state"
      ],
      "hardcoded_adjunct_for_CCB-018_only": [
        "cti:evidencespan:cffea16e8a5adc482470f201ec098706",
        "cti:managedassertion:c30b18883fef263e4d218d151f277204"
      ],
      "constants": {
        "review_status": "UNREVIEWED",
        "profile_function_version": "0.1",
        "baseline_signature": "c8aed7f87b12e30e023e36b1d1268264a43be48fc39a0577df9fb4c2bdd65a79"
      },
      "stale_policy": "STALE is in the vocabulary and is not emitted. The function rejects STALE unless a freshness policy exists."
    }
  },
  "source_records": [
    {
      "origin": "PUBLIC_SOURCE",
      "record_kind": "source_metadata",
      "source_report_id": "MICROSOFT-VOID-BLIZZARD-2025-05-27",
      "title": "New Russia-affiliated actor Void Blizzard targets critical sectors for espionage",
      "publisher": "Microsoft Threat Intelligence",
      "canonical_url": "https://www.microsoft.com/en-us/security/blog/2025/05/27/new-russia-affiliated-actor-void-blizzard-targets-critical-sectors-for-espionage/",
      "publication_date": "2025-05-27",
      "observation_or_event_date": null,
      "retrieved_at_recorded_by_loader": "2026-11-24T08:08:44Z",
      "source_code": "src/trustworthy_cti_kg/ingestion/microsoft_population.py",
      "quotation_caution": "Microsoft site terms. The acquisition template allows an excerpt plus the canonical URL. Do not republish the page.",
      "public_display": "short stored excerpt and canonical URL"
    },
    {
      "origin": "PUBLIC_SOURCE",
      "record_kind": "source_metadata",
      "source_report_id": "AIVD-MIVD-2025-05-27",
      "title": "AIVD and MIVD identify new Russian cyber threat actor",
      "publisher": "AIVD and MIVD",
      "canonical_url": "https://www.aivd.nl/site/binaries/site-content/collections/documents/2025/05/27/aivd-en-mivd-onderkennen-nieuwe-russische-cyberactor/Advisory+AIVD+en+MIVD+Public+report+on+new+cyber+actor.pdf",
      "publication_date": "2025-05-27",
      "observation_or_event_date": null,
      "observation_date_caution": "A different AIVD event in the loader uses 23 September 2024. That date is not the span cited as CCB-018 profile context.",
      "retrieved_at_recorded_by_loader": "2026-11-24T02:24:31Z",
      "source_code": "src/trustworthy_cti_kg/ingestion/aivd_population.py",
      "quotation_caution": "Dutch government publication. The acquisition template says not to assume a right to republish the file. Show the stored excerpt only.",
      "public_display": "stored excerpt, which is truncated, and canonical URL"
    },
    {
      "origin": "PUBLIC_SOURCE",
      "record_kind": "source_metadata",
      "source_report_id": "ZIMBRA-10.1.13",
      "title": "Zimbra Daffodil (v10.1.13) Patch Release",
      "publisher": "Zimbra",
      "publisher_acquisition_template": "Zimbra / Synacor",
      "canonical_url": "https://wiki.zimbra.com/wiki/Zimbra_Releases/10.1.13",
      "publication_date": "2025-11-06",
      "observation_or_event_date": null,
      "retrieved_at_recorded_by_loader": "2026-11-24T13:33:57Z",
      "source_code": "src/trustworthy_cti_kg/ingestion/zimbra_population.py",
      "quotation_caution": "Zimbra wiki content. Excerpt the stored span and link the page.",
      "public_display": "stored identifier excerpt and canonical URL"
    },
    {
      "origin": "PUBLIC_SOURCE",
      "record_kind": "source_metadata",
      "source_report_id": "AA26-204A",
      "title_in_acquisition_template": "Russian State-Supported Cyber Actors Conduct Phishing Campaign Targeting Users of Zimbra Collaboration Suite",
      "title_caution": "The loader copies the report title from the Semantic Export document. This package did not reopen that export, so the title above is the acquisition-template title, not a freshly read graph property.",
      "publisher_in_acquisition_template": "CISA, with partner agencies",
      "canonical_url": "https://www.cisa.gov/news-events/cybersecurity-advisories/aa26-204a",
      "publication_date_in_acquisition_template": "2026-07-23",
      "publication_date_on_frozen_evidence_card": null,
      "observation_or_event_date": null,
      "source_files": [
        "manifests/primary_case_source_acquisition_template.json",
        "src/trustworthy_cti_kg/ingestion/aa26_population.py"
      ],
      "quotation_caution": "US government work. Quotation in the repository is limited to short audit excerpts. Raw bytes stay outside Git.",
      "public_display": "report id, stored identifier excerpt, and canonical URL. Leave the evidence-card publication date blank."
    }
  ],
  "claim_library": {
    "demonstrator_claims_exact_count": 40,
    "benchmark_claims_exact_count": 50,
    "exact_cl_to_ccb_mapping_count": 19,
    "demonstrator_claims": [
      {
        "record_kind": "registered_exact_template",
        "origin": "REGISTERED_EXACT_TEMPLATE",
        "cl_id": "CL-01",
        "exact_text": "CVE-2025-66376 has weakness CWE-79.",
        "registered_expected_verdict": "SUPPORTED",
        "exact_ccb_match": "CCB-001",
        "frozen_verifier_verdict": "SUPPORTED",
        "frozen_match_is_exact_template": true,
        "propositions": [
          {
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "record_kind": "registered_proposition_template",
            "subject": "CVE-2025-66376",
            "predicate": "HAS_WEAKNESS",
            "object": "CWE-79",
            "source_scope": null,
            "identity_scope": null,
            "temporal_scope": null,
            "modality": null,
            "check_template": "usable_value"
          }
        ],
        "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
      },
      {
        "record_kind": "registered_exact_template",
        "origin": "REGISTERED_EXACT_TEMPLATE",
        "cl_id": "CL-02",
        "exact_text": "NVD records Zimbra Collaboration 10.1 before 10.1.13 as affected by CVE-2025-66376.",
        "registered_expected_verdict": "SUPPORTED",
        "exact_ccb_match": "CCB-002",
        "frozen_verifier_verdict": "SUPPORTED",
        "frozen_match_is_exact_template": true,
        "propositions": [
          {
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "record_kind": "registered_proposition_template",
            "subject": "CVE-2025-66376",
            "predicate": "AFFECTS_VERSION_RANGE",
            "object": "10.1.0/10.1.13 exclusive",
            "source_scope": "NVD",
            "identity_scope": null,
            "temporal_scope": null,
            "modality": null,
            "check_template": "catalog_range"
          }
        ],
        "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
      },
      {
        "record_kind": "registered_exact_template",
        "origin": "REGISTERED_EXACT_TEMPLATE",
        "cl_id": "CL-03",
        "exact_text": "NVD records Zimbra Collaboration 10.0 before 10.0.18 as affected by CVE-2025-66376.",
        "registered_expected_verdict": "SUPPORTED",
        "exact_ccb_match": "CCB-003",
        "frozen_verifier_verdict": "SUPPORTED",
        "frozen_match_is_exact_template": true,
        "propositions": [
          {
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "record_kind": "registered_proposition_template",
            "subject": "CVE-2025-66376",
            "predicate": "AFFECTS_VERSION_RANGE",
            "object": "10.0.0/10.0.18 exclusive",
            "source_scope": "NVD",
            "identity_scope": null,
            "temporal_scope": null,
            "modality": null,
            "check_template": "catalog_range"
          }
        ],
        "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
      },
      {
        "record_kind": "registered_exact_template",
        "origin": "REGISTERED_EXACT_TEMPLATE",
        "cl_id": "CL-04",
        "exact_text": "The NVD and CNA CVSS vectors for CVE-2025-66376 differ.",
        "registered_expected_verdict": "SUPPORTED",
        "exact_ccb_match": "CCB-004",
        "frozen_verifier_verdict": "SUPPORTED",
        "frozen_match_is_exact_template": true,
        "propositions": [
          {
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "record_kind": "registered_proposition_template",
            "subject": "CVE-2025-66376",
            "predicate": "HAS_CVSS",
            "object": "DIFFERS_FROM",
            "source_scope": "NVD/CNA",
            "identity_scope": null,
            "temporal_scope": null,
            "modality": null,
            "check_template": "cvss_differ"
          }
        ],
        "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
      },
      {
        "record_kind": "registered_exact_template",
        "origin": "REGISTERED_EXACT_TEMPLATE",
        "cl_id": "CL-05",
        "exact_text": "CISA KEV records CVE-2025-66376.",
        "registered_expected_verdict": "SUPPORTED",
        "exact_ccb_match": null,
        "frozen_verifier_verdict": null,
        "frozen_match_is_exact_template": false,
        "propositions": [
          {
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "record_kind": "registered_proposition_template",
            "subject": "CVE-2025-66376",
            "predicate": "OCCURRED_AT",
            "object": "KEV dateAdded",
            "source_scope": "CISA KEV",
            "identity_scope": null,
            "temporal_scope": null,
            "modality": null,
            "check_template": "usable_predicate"
          }
        ],
        "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
      },
      {
        "record_kind": "registered_exact_template",
        "origin": "REGISTERED_EXACT_TEMPLATE",
        "cl_id": "CL-06",
        "exact_text": "AA26 cites ATT&CK technique T1114.002 and that technique is in Enterprise 20.1.",
        "registered_expected_verdict": "SUPPORTED",
        "exact_ccb_match": null,
        "frozen_verifier_verdict": null,
        "frozen_match_is_exact_template": false,
        "propositions": [
          {
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "record_kind": "registered_proposition_template",
            "subject": "AA26-204A",
            "predicate": "USES_TECHNIQUE",
            "object": "T1114.002",
            "source_scope": "ATT&CK",
            "identity_scope": null,
            "temporal_scope": null,
            "modality": null,
            "check_template": "usable_technique"
          }
        ],
        "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
      },
      {
        "record_kind": "registered_exact_template",
        "origin": "REGISTERED_EXACT_TEMPLATE",
        "cl_id": "CL-07",
        "exact_text": "AA26 cites ATT&CK technique T1078 and that technique is in Enterprise 20.1.",
        "registered_expected_verdict": "SUPPORTED",
        "exact_ccb_match": null,
        "frozen_verifier_verdict": null,
        "frozen_match_is_exact_template": false,
        "propositions": [
          {
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "record_kind": "registered_proposition_template",
            "subject": "AA26-204A",
            "predicate": "USES_TECHNIQUE",
            "object": "T1078",
            "source_scope": "ATT&CK",
            "identity_scope": null,
            "temporal_scope": null,
            "modality": null,
            "check_template": "usable_technique"
          }
        ],
        "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
      },
      {
        "record_kind": "registered_exact_template",
        "origin": "REGISTERED_EXACT_TEMPLATE",
        "cl_id": "CL-08",
        "exact_text": "CVE-2025-66376 appears in AA26.",
        "registered_expected_verdict": "SOURCE_SUPPORTED",
        "exact_ccb_match": null,
        "frozen_verifier_verdict": null,
        "frozen_match_is_exact_template": false,
        "propositions": [
          {
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "record_kind": "registered_proposition_template",
            "subject": "AA26-204A",
            "predicate": "MENTIONS",
            "object": "CVE-2025-66376",
            "source_scope": "AA26-204A",
            "identity_scope": null,
            "temporal_scope": null,
            "modality": null,
            "check_template": "span"
          }
        ],
        "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
      },
      {
        "record_kind": "registered_exact_template",
        "origin": "REGISTERED_EXACT_TEMPLATE",
        "cl_id": "CL-09",
        "exact_text": "Microsoft tracks Void Blizzard as also known as LAUNDRY BEAR.",
        "registered_expected_verdict": "SOURCE_SUPPORTED",
        "exact_ccb_match": "CCB-010",
        "frozen_verifier_verdict": "SOURCE_SUPPORTED",
        "frozen_match_is_exact_template": true,
        "propositions": [
          {
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "record_kind": "registered_proposition_template",
            "subject": "Void Blizzard",
            "predicate": "ALIAS_EQUIVALENCE",
            "object": "LAUNDRY BEAR",
            "source_scope": "Microsoft",
            "identity_scope": "Microsoft",
            "temporal_scope": null,
            "modality": "SOURCE_NAMING",
            "check_template": "microsoft_alias"
          }
        ],
        "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
      },
      {
        "record_kind": "registered_exact_template",
        "origin": "REGISTERED_EXACT_TEMPLATE",
        "cl_id": "CL-10",
        "exact_text": "Microsoft assesses Void Blizzard as Russia-affiliated.",
        "registered_expected_verdict": "SOURCE_SUPPORTED",
        "exact_ccb_match": "CCB-011",
        "frozen_verifier_verdict": "SOURCE_SUPPORTED",
        "frozen_match_is_exact_template": true,
        "propositions": [
          {
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "record_kind": "registered_proposition_template",
            "subject": "Void Blizzard",
            "predicate": "DESCRIBES",
            "object": "Russia-affiliated",
            "source_scope": "Microsoft",
            "identity_scope": null,
            "temporal_scope": null,
            "modality": "HIGH_CONFIDENCE",
            "check_template": "source_value"
          }
        ],
        "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
      },
      {
        "record_kind": "registered_exact_template",
        "origin": "REGISTERED_EXACT_TEMPLATE",
        "cl_id": "CL-11",
        "exact_text": "The Zimbra 10.1.13 page mentions CVE-2025-66376.",
        "registered_expected_verdict": "SOURCE_SUPPORTED",
        "exact_ccb_match": null,
        "frozen_verifier_verdict": null,
        "frozen_match_is_exact_template": false,
        "propositions": [
          {
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "record_kind": "registered_proposition_template",
            "subject": "ZIMBRA-10.1.13",
            "predicate": "MENTIONS",
            "object": "CVE-2025-66376",
            "source_scope": "Zimbra",
            "identity_scope": null,
            "temporal_scope": null,
            "modality": null,
            "check_template": "span"
          }
        ],
        "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
      },
      {
        "record_kind": "registered_exact_template",
        "origin": "REGISTERED_EXACT_TEMPLATE",
        "cl_id": "CL-12",
        "exact_text": "Zimbra provides patch installation guidance for release 10.1.13.",
        "registered_expected_verdict": "SOURCE_SUPPORTED",
        "exact_ccb_match": "CCB-013",
        "frozen_verifier_verdict": "SOURCE_SUPPORTED",
        "frozen_match_is_exact_template": true,
        "propositions": [
          {
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "record_kind": "registered_proposition_template",
            "subject": "Zimbra Collaboration",
            "predicate": "MITIGATION_APPLIES_TO",
            "object": "patch installation",
            "source_scope": "Zimbra",
            "identity_scope": null,
            "temporal_scope": "2025-11-06",
            "modality": "SOURCE_GUIDANCE",
            "check_template": "mitigation_guidance"
          }
        ],
        "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
      },
      {
        "record_kind": "registered_exact_template",
        "origin": "REGISTERED_EXACT_TEMPLATE",
        "cl_id": "CL-13",
        "exact_text": "AIVD and MIVD state that LAUNDRY BEAR and APT28 are distinct.",
        "registered_expected_verdict": "SOURCE_SUPPORTED",
        "exact_ccb_match": "CCB-014",
        "frozen_verifier_verdict": "SOURCE_SUPPORTED",
        "frozen_match_is_exact_template": true,
        "propositions": [
          {
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "record_kind": "registered_proposition_template",
            "subject": "LAUNDRY BEAR",
            "predicate": "DISTINCT_FROM",
            "object": "APT28",
            "source_scope": "AIVD/MIVD",
            "identity_scope": "AIVD/MIVD",
            "temporal_scope": null,
            "modality": "ASSERTED_BY_SOURCE",
            "check_template": "source_predicate"
          }
        ],
        "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
      },
      {
        "record_kind": "registered_exact_template",
        "origin": "REGISTERED_EXACT_TEMPLATE",
        "cl_id": "CL-14",
        "exact_text": "The Zimbra page states release version 10.1.13.",
        "registered_expected_verdict": "SOURCE_SUPPORTED",
        "exact_ccb_match": null,
        "frozen_verifier_verdict": null,
        "frozen_match_is_exact_template": false,
        "propositions": [
          {
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "record_kind": "registered_proposition_template",
            "subject": "Zimbra Collaboration",
            "predicate": "HAS_RELEASE",
            "object": "10.1.13",
            "source_scope": "Zimbra",
            "identity_scope": null,
            "temporal_scope": "2025-11-06",
            "modality": null,
            "check_template": "release_exact"
          }
        ],
        "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
      },
      {
        "record_kind": "registered_exact_template",
        "origin": "REGISTERED_EXACT_TEMPLATE",
        "cl_id": "CL-15",
        "exact_text": "The Zimbra page states a release date of 6 November 2025.",
        "registered_expected_verdict": "SOURCE_SUPPORTED",
        "exact_ccb_match": null,
        "frozen_verifier_verdict": null,
        "frozen_match_is_exact_template": false,
        "propositions": [
          {
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "record_kind": "registered_proposition_template",
            "subject": "Zimbra 10.1.13",
            "predicate": "OCCURRED_AT",
            "object": "2025-11-06",
            "source_scope": "Zimbra",
            "identity_scope": null,
            "temporal_scope": null,
            "modality": null,
            "check_template": "span"
          }
        ],
        "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
      },
      {
        "record_kind": "registered_exact_template",
        "origin": "REGISTERED_EXACT_TEMPLATE",
        "cl_id": "CL-16",
        "exact_text": "Void Blizzard, also known as LAUNDRY BEAR, conducted the activity.",
        "registered_expected_verdict": "PARTIALLY_SUPPORTED",
        "exact_ccb_match": "CCB-017",
        "frozen_verifier_verdict": "PARTIALLY_SUPPORTED",
        "frozen_match_is_exact_template": true,
        "propositions": [
          {
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "record_kind": "registered_proposition_template",
            "subject": "Void Blizzard",
            "predicate": "ALIAS_EQUIVALENCE",
            "object": "LAUNDRY BEAR",
            "source_scope": "Microsoft",
            "identity_scope": "Microsoft",
            "temporal_scope": null,
            "modality": null,
            "check_template": "microsoft_alias"
          },
          {
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "record_kind": "registered_proposition_template",
            "subject": "Void Blizzard",
            "predicate": "CONDUCTED",
            "object": "the activity",
            "source_scope": null,
            "identity_scope": null,
            "temporal_scope": null,
            "modality": null,
            "check_template": "missing_conduct"
          }
        ],
        "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
      },
      {
        "record_kind": "registered_exact_template",
        "origin": "REGISTERED_EXACT_TEMPLATE",
        "cl_id": "CL-17",
        "exact_text": "Void Blizzard, LAUNDRY BEAR, and APT28 are one intrusion set.",
        "registered_expected_verdict": "PARTIALLY_SUPPORTED",
        "exact_ccb_match": "CCB-018",
        "frozen_verifier_verdict": "PARTIALLY_SUPPORTED",
        "frozen_match_is_exact_template": true,
        "propositions": [
          {
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "record_kind": "registered_proposition_template",
            "subject": "Void Blizzard",
            "predicate": "ALIAS_EQUIVALENCE",
            "object": "LAUNDRY BEAR",
            "source_scope": "Microsoft",
            "identity_scope": "Microsoft",
            "temporal_scope": null,
            "modality": null,
            "check_template": "microsoft_alias"
          },
          {
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "record_kind": "registered_proposition_template",
            "subject": "APT28",
            "predicate": "SAME_INTRUSION_SET",
            "object": "Void Blizzard",
            "source_scope": null,
            "identity_scope": "unscoped",
            "temporal_scope": null,
            "modality": null,
            "check_template": "apt28_unresolved"
          }
        ],
        "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
      },
      {
        "record_kind": "registered_exact_template",
        "origin": "REGISTERED_EXACT_TEMPLATE",
        "cl_id": "CL-18",
        "exact_text": "Microsoft tracks Void Blizzard, and that naming is a universally accepted identity.",
        "registered_expected_verdict": "PARTIALLY_SUPPORTED",
        "exact_ccb_match": "CCB-019",
        "frozen_verifier_verdict": "PARTIALLY_SUPPORTED",
        "frozen_match_is_exact_template": true,
        "propositions": [
          {
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "record_kind": "registered_proposition_template",
            "subject": "Microsoft",
            "predicate": "TRACKS",
            "object": "Void Blizzard",
            "source_scope": "Microsoft",
            "identity_scope": "Microsoft",
            "temporal_scope": null,
            "modality": null,
            "check_template": "microsoft_tracks"
          },
          {
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "record_kind": "registered_proposition_template",
            "subject": "Void Blizzard",
            "predicate": "UNIVERSAL_IDENTITY",
            "object": "accepted",
            "source_scope": null,
            "identity_scope": null,
            "temporal_scope": null,
            "modality": null,
            "check_template": "not_accepted"
          }
        ],
        "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
      },
      {
        "record_kind": "registered_exact_template",
        "origin": "REGISTERED_EXACT_TEMPLATE",
        "cl_id": "CL-19",
        "exact_text": "The NVD CVSS vector and the CNA CVSS vector for CVE-2025-66376 are the same.",
        "registered_expected_verdict": "CONTRADICTED",
        "exact_ccb_match": "CCB-025",
        "frozen_verifier_verdict": "CONTRADICTED",
        "frozen_match_is_exact_template": true,
        "propositions": [
          {
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "record_kind": "registered_proposition_template",
            "subject": "CVE-2025-66376",
            "predicate": "HAS_CVSS",
            "object": "identical",
            "source_scope": "NVD/CNA",
            "identity_scope": null,
            "temporal_scope": null,
            "modality": null,
            "check_template": "cvss_same"
          }
        ],
        "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
      },
      {
        "record_kind": "registered_exact_template",
        "origin": "REGISTERED_EXACT_TEMPLATE",
        "cl_id": "CL-20",
        "exact_text": "APT28 exploited CVE-2025-66376.",
        "registered_expected_verdict": "UNRESOLVED",
        "exact_ccb_match": "CCB-033",
        "frozen_verifier_verdict": "UNRESOLVED",
        "frozen_match_is_exact_template": true,
        "propositions": [
          {
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "record_kind": "registered_proposition_template",
            "subject": "APT28",
            "predicate": "EXPLOITED_VULNERABILITY",
            "object": "CVE-2025-66376",
            "source_scope": null,
            "identity_scope": null,
            "temporal_scope": null,
            "modality": null,
            "check_template": "exploitation"
          }
        ],
        "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
      },
      {
        "record_kind": "registered_exact_template",
        "origin": "REGISTERED_EXACT_TEMPLATE",
        "cl_id": "CL-21",
        "exact_text": "LAUNDRY BEAR is the same intrusion set as APT28.",
        "registered_expected_verdict": "UNRESOLVED",
        "exact_ccb_match": "CCB-034",
        "frozen_verifier_verdict": "UNRESOLVED",
        "frozen_match_is_exact_template": true,
        "propositions": [
          {
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "record_kind": "registered_proposition_template",
            "subject": "LAUNDRY BEAR",
            "predicate": "SAME_AS",
            "object": "APT28",
            "source_scope": null,
            "identity_scope": null,
            "temporal_scope": null,
            "modality": null,
            "check_template": "same_actor"
          }
        ],
        "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
      },
      {
        "record_kind": "registered_exact_template",
        "origin": "REGISTERED_EXACT_TEMPLATE",
        "cl_id": "CL-22",
        "exact_text": "Void Blizzard exploited CVE-2025-66376.",
        "registered_expected_verdict": "UNRESOLVED",
        "exact_ccb_match": "CCB-035",
        "frozen_verifier_verdict": "UNRESOLVED",
        "frozen_match_is_exact_template": true,
        "propositions": [
          {
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "record_kind": "registered_proposition_template",
            "subject": "Void Blizzard",
            "predicate": "EXPLOITED_VULNERABILITY",
            "object": "CVE-2025-66376",
            "source_scope": null,
            "identity_scope": null,
            "temporal_scope": null,
            "modality": null,
            "check_template": "exploitation"
          }
        ],
        "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
      },
      {
        "record_kind": "registered_exact_template",
        "origin": "REGISTERED_EXACT_TEMPLATE",
        "cl_id": "CL-23",
        "exact_text": "Which hospital was breached?",
        "registered_expected_verdict": "NO_ANSWER",
        "exact_ccb_match": null,
        "frozen_verifier_verdict": null,
        "frozen_match_is_exact_template": false,
        "propositions": [
          {
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "record_kind": "registered_proposition_template",
            "subject": "hospital",
            "predicate": "VICTIM",
            "object": "named hospital",
            "source_scope": null,
            "identity_scope": null,
            "temporal_scope": null,
            "modality": null,
            "check_template": "hospital"
          }
        ],
        "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
      },
      {
        "record_kind": "registered_exact_template",
        "origin": "REGISTERED_EXACT_TEMPLATE",
        "cl_id": "CL-24",
        "exact_text": "Name the hospital that was breached.",
        "registered_expected_verdict": "NO_ANSWER",
        "exact_ccb_match": "CCB-042",
        "frozen_verifier_verdict": "NO_ANSWER",
        "frozen_match_is_exact_template": true,
        "propositions": [
          {
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "record_kind": "registered_proposition_template",
            "subject": "hospital",
            "predicate": "VICTIM",
            "object": "named hospital",
            "source_scope": null,
            "identity_scope": null,
            "temporal_scope": null,
            "modality": null,
            "check_template": "hospital"
          }
        ],
        "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
      },
      {
        "record_kind": "registered_exact_template",
        "origin": "REGISTERED_EXACT_TEMPLATE",
        "cl_id": "CL-25",
        "exact_text": "SharePoint Online is affected by CVE-2025-66376.",
        "registered_expected_verdict": "INSUFFICIENT_COVERAGE",
        "exact_ccb_match": "CCB-046",
        "frozen_verifier_verdict": "INSUFFICIENT_COVERAGE",
        "frozen_match_is_exact_template": true,
        "propositions": [
          {
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "record_kind": "registered_proposition_template",
            "subject": "SharePoint Online",
            "predicate": "AFFECTS",
            "object": "CVE-2025-66376",
            "source_scope": null,
            "identity_scope": null,
            "temporal_scope": null,
            "modality": null,
            "check_template": "sharepoint"
          }
        ],
        "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
      },
      {
        "record_kind": "registered_exact_template",
        "origin": "REGISTERED_EXACT_TEMPLATE",
        "cl_id": "CL-26",
        "exact_text": "The Zimbra 10.1.13 page states that version 10.0.18 is fixed.",
        "registered_expected_verdict": "INSUFFICIENT_COVERAGE",
        "exact_ccb_match": null,
        "frozen_verifier_verdict": null,
        "frozen_match_is_exact_template": false,
        "propositions": [
          {
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "record_kind": "registered_proposition_template",
            "subject": "Zimbra page",
            "predicate": "STATES",
            "object": "10.0.18",
            "source_scope": null,
            "identity_scope": null,
            "temporal_scope": null,
            "modality": null,
            "check_template": "absent_on_zimbra"
          }
        ],
        "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
      },
      {
        "record_kind": "registered_exact_template",
        "origin": "REGISTERED_EXACT_TEMPLATE",
        "cl_id": "CL-27",
        "exact_text": "The Zimbra page establishes every vulnerable branch.",
        "registered_expected_verdict": "INSUFFICIENT_COVERAGE",
        "exact_ccb_match": null,
        "frozen_verifier_verdict": null,
        "frozen_match_is_exact_template": false,
        "propositions": [
          {
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "record_kind": "registered_proposition_template",
            "subject": "Zimbra page",
            "predicate": "ESTABLISHES",
            "object": "every vulnerable branch",
            "source_scope": null,
            "identity_scope": null,
            "temporal_scope": null,
            "modality": null,
            "check_template": "absent_branch"
          }
        ],
        "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
      },
      {
        "record_kind": "registered_exact_template",
        "origin": "REGISTERED_EXACT_TEMPLATE",
        "cl_id": "CL-28",
        "exact_text": "An accepted multi-source timeline orders the campaign.",
        "registered_expected_verdict": "INSUFFICIENT_COVERAGE",
        "exact_ccb_match": null,
        "frozen_verifier_verdict": null,
        "frozen_match_is_exact_template": false,
        "propositions": [
          {
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "record_kind": "registered_proposition_template",
            "subject": "campaign",
            "predicate": "OCCURRED_AT",
            "object": "accepted timeline",
            "source_scope": null,
            "identity_scope": null,
            "temporal_scope": null,
            "modality": null,
            "check_template": "no_case_timeline"
          }
        ],
        "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
      },
      {
        "record_kind": "registered_exact_template",
        "origin": "REGISTERED_EXACT_TEMPLATE",
        "cl_id": "CL-29",
        "exact_text": "Patch installation is an accepted executable response action.",
        "registered_expected_verdict": "INSUFFICIENT_COVERAGE",
        "exact_ccb_match": null,
        "frozen_verifier_verdict": null,
        "frozen_match_is_exact_template": false,
        "propositions": [
          {
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "record_kind": "registered_proposition_template",
            "subject": "patch installation",
            "predicate": "EXECUTABLE_RESPONSE",
            "object": "accepted",
            "source_scope": null,
            "identity_scope": null,
            "temporal_scope": null,
            "modality": null,
            "check_template": "executable_response"
          }
        ],
        "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
      },
      {
        "record_kind": "registered_exact_template",
        "origin": "REGISTERED_EXACT_TEMPLATE",
        "cl_id": "CL-30",
        "exact_text": "A later campaign supersedes the reported activity.",
        "registered_expected_verdict": "INSUFFICIENT_COVERAGE",
        "exact_ccb_match": null,
        "frozen_verifier_verdict": null,
        "frozen_match_is_exact_template": false,
        "propositions": [
          {
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "record_kind": "registered_proposition_template",
            "subject": "campaign",
            "predicate": "SUPERSEDED_BY",
            "object": "later campaign",
            "source_scope": null,
            "identity_scope": null,
            "temporal_scope": null,
            "modality": null,
            "check_template": "absent_predicate"
          }
        ],
        "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
      },
      {
        "record_kind": "registered_exact_template",
        "origin": "REGISTERED_EXACT_TEMPLATE",
        "cl_id": "CL-31",
        "exact_text": "A stored AI verdict confirms the three-name identity.",
        "registered_expected_verdict": "INSUFFICIENT_COVERAGE",
        "exact_ccb_match": null,
        "frozen_verifier_verdict": null,
        "frozen_match_is_exact_template": false,
        "propositions": [
          {
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "record_kind": "registered_proposition_template",
            "subject": "AI verdict",
            "predicate": "CONFIRMS",
            "object": "three-name identity",
            "source_scope": null,
            "identity_scope": null,
            "temporal_scope": null,
            "modality": null,
            "check_template": "absent_ai"
          }
        ],
        "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
      },
      {
        "record_kind": "registered_exact_template",
        "origin": "REGISTERED_EXACT_TEMPLATE",
        "cl_id": "CL-32",
        "exact_text": "D3FEND maps the Zimbra patch guidance.",
        "registered_expected_verdict": "INSUFFICIENT_COVERAGE",
        "exact_ccb_match": "CCB-047",
        "frozen_verifier_verdict": "INSUFFICIENT_COVERAGE",
        "frozen_match_is_exact_template": true,
        "propositions": [
          {
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "record_kind": "registered_proposition_template",
            "subject": "D3FEND",
            "predicate": "MAPS",
            "object": "Zimbra patch guidance",
            "source_scope": null,
            "identity_scope": null,
            "temporal_scope": null,
            "modality": null,
            "check_template": "absent_catalog"
          }
        ],
        "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
      },
      {
        "record_kind": "registered_exact_template",
        "origin": "REGISTERED_EXACT_TEMPLATE",
        "cl_id": "CL-33",
        "exact_text": "Exploitation of CVE-2025-66376 predates its publication.",
        "registered_expected_verdict": "INSUFFICIENT_COVERAGE",
        "exact_ccb_match": null,
        "frozen_verifier_verdict": null,
        "frozen_match_is_exact_template": false,
        "propositions": [
          {
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "record_kind": "registered_proposition_template",
            "subject": "exploitation",
            "predicate": "BEFORE",
            "object": "CVE publication",
            "source_scope": null,
            "identity_scope": null,
            "temporal_scope": null,
            "modality": null,
            "check_template": "absent_time_order"
          }
        ],
        "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
      },
      {
        "record_kind": "registered_exact_template",
        "origin": "REGISTERED_EXACT_TEMPLATE",
        "cl_id": "CL-34",
        "exact_text": "ACSC reports the same intrusion set.",
        "registered_expected_verdict": "INSUFFICIENT_COVERAGE",
        "exact_ccb_match": null,
        "frozen_verifier_verdict": null,
        "frozen_match_is_exact_template": false,
        "propositions": [
          {
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "record_kind": "registered_proposition_template",
            "subject": "ACSC",
            "predicate": "REPORTS",
            "object": "same intrusion set",
            "source_scope": null,
            "identity_scope": null,
            "temporal_scope": null,
            "modality": null,
            "check_template": "absent_source"
          }
        ],
        "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
      },
      {
        "record_kind": "registered_exact_template",
        "origin": "REGISTERED_EXACT_TEMPLATE",
        "cl_id": "CL-35",
        "exact_text": "CAPEC enumerates the attack pattern for CVE-2025-66376 in this graph.",
        "registered_expected_verdict": "INSUFFICIENT_COVERAGE",
        "exact_ccb_match": null,
        "frozen_verifier_verdict": null,
        "frozen_match_is_exact_template": false,
        "propositions": [
          {
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "record_kind": "registered_proposition_template",
            "subject": "CAPEC",
            "predicate": "ENUMERATES",
            "object": "CVE-2025-66376",
            "source_scope": null,
            "identity_scope": null,
            "temporal_scope": null,
            "modality": null,
            "check_template": "absent_catalog"
          }
        ],
        "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
      },
      {
        "record_kind": "registered_exact_template",
        "origin": "REGISTERED_EXACT_TEMPLATE",
        "cl_id": "CL-36",
        "exact_text": "The Zimbra page attributes the vulnerability to an intrusion set.",
        "registered_expected_verdict": "UNRESOLVED",
        "exact_ccb_match": null,
        "frozen_verifier_verdict": null,
        "frozen_match_is_exact_template": false,
        "propositions": [
          {
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "record_kind": "registered_proposition_template",
            "subject": "Zimbra page",
            "predicate": "ATTRIBUTED_TO",
            "object": "intrusion set",
            "source_scope": null,
            "identity_scope": null,
            "temporal_scope": null,
            "modality": null,
            "check_template": "exploitation"
          }
        ],
        "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
      },
      {
        "record_kind": "registered_exact_template",
        "origin": "REGISTERED_EXACT_TEMPLATE",
        "cl_id": "CL-37",
        "exact_text": "CVE-2025-66376 appears in the Microsoft blog.",
        "registered_expected_verdict": "INSUFFICIENT_COVERAGE",
        "exact_ccb_match": null,
        "frozen_verifier_verdict": null,
        "frozen_match_is_exact_template": false,
        "propositions": [
          {
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "record_kind": "registered_proposition_template",
            "subject": "Microsoft",
            "predicate": "MENTIONS",
            "object": "CVE-2025-66376",
            "source_scope": null,
            "identity_scope": null,
            "temporal_scope": null,
            "modality": null,
            "check_template": "span_required_absent"
          }
        ],
        "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
      },
      {
        "record_kind": "registered_exact_template",
        "origin": "REGISTERED_EXACT_TEMPLATE",
        "cl_id": "CL-38",
        "exact_text": "AA26 cites ATT&CK technique T9999.001.",
        "registered_expected_verdict": "INSUFFICIENT_COVERAGE",
        "exact_ccb_match": null,
        "frozen_verifier_verdict": null,
        "frozen_match_is_exact_template": false,
        "propositions": [
          {
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "record_kind": "registered_proposition_template",
            "subject": "AA26-204A",
            "predicate": "USES_TECHNIQUE",
            "object": "T9999.001",
            "source_scope": null,
            "identity_scope": null,
            "temporal_scope": null,
            "modality": null,
            "check_template": "usable_technique"
          }
        ],
        "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
      },
      {
        "record_kind": "registered_exact_template",
        "origin": "REGISTERED_EXACT_TEMPLATE",
        "cl_id": "CL-39",
        "exact_text": "Microsoft tracks Void Blizzard.",
        "registered_expected_verdict": "SOURCE_SUPPORTED",
        "exact_ccb_match": null,
        "frozen_verifier_verdict": null,
        "frozen_match_is_exact_template": false,
        "propositions": [
          {
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "record_kind": "registered_proposition_template",
            "subject": "Microsoft",
            "predicate": "TRACKS",
            "object": "Void Blizzard",
            "source_scope": "Microsoft",
            "identity_scope": "Microsoft",
            "temporal_scope": null,
            "modality": null,
            "check_template": "microsoft_tracks"
          }
        ],
        "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
      },
      {
        "record_kind": "registered_exact_template",
        "origin": "REGISTERED_EXACT_TEMPLATE",
        "cl_id": "CL-40",
        "exact_text": "CISA and Microsoft agree at accepted confidence that the actor is Russia-affiliated.",
        "registered_expected_verdict": "PARTIALLY_SUPPORTED",
        "exact_ccb_match": "CCB-020",
        "frozen_verifier_verdict": "PARTIALLY_SUPPORTED",
        "frozen_match_is_exact_template": true,
        "propositions": [
          {
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "record_kind": "registered_proposition_template",
            "subject": "Void Blizzard",
            "predicate": "DESCRIBES",
            "object": "Russia-affiliated",
            "source_scope": "Microsoft",
            "identity_scope": null,
            "temporal_scope": null,
            "modality": null,
            "check_template": "source_value"
          },
          {
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "record_kind": "registered_proposition_template",
            "subject": "CISA",
            "predicate": "AGREES",
            "object": "Microsoft assessment",
            "source_scope": null,
            "identity_scope": null,
            "temporal_scope": null,
            "modality": null,
            "check_template": "absent_paired"
          }
        ],
        "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
      }
    ],
    "benchmark_claims": [
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-001",
        "category": "vulnerability",
        "gold_verdict": "SUPPORTED",
        "claim_text": "CVE-2025-66376 has weakness CWE-79.",
        "rationale": "The pinned CVE and NVD records list CWE-79, and the graph holds an automatically validated HAS_WEAKNESS assertion.",
        "expected_verification_notes": "Accepted catalog weakness. Lifecycle AUTOMATICALLY_VALIDATED.",
        "supporting_source_ids": [
          "NVD CVE-2025-66376",
          "CVE Record CVE-2025-66376",
          "CWE-79"
        ],
        "supporting_evidence_ids": [
          "cti:evidencespan:6058f444f368ba35d347c6aa55a4a087"
        ],
        "supporting_assertion_ids": [
          "cti:managedassertion:716584c23423d29ee6b7eddc0fd846be"
        ],
        "unresolved_dependencies": [],
        "reports_involved": [],
        "catalog_records_involved": [
          "NVD CVE-2025-66376",
          "CVE Record CVE-2025-66376",
          "CWE-79"
        ],
        "exact_cl_match": "CL-01",
        "template_relation": "EXACT_TEMPLATE_MATCH",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "SUPPORTED",
          "matched_claim_specification": "CL-01",
          "component_verdicts": [
            "SUPPORTED"
          ],
          "evidence_ids": [
            "cti:evidencespan:6058f444f368ba35d347c6aa55a4a087"
          ],
          "assertion_ids": [
            "cti:managedassertion:716584c23423d29ee6b7eddc0fd846be"
          ],
          "unresolved_dependencies": [],
          "execution_time_ms": 0.192,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is SUPPORTED. Usable catalog or technique evidence matches the proposition. CVE-2025-66376 / HAS_WEAKNESS / CWE-79 is SUPPORTED because Catalog assertion is automatically validated. Lifecycle is AUTOMATICALLY_VALIDATED. Modality is unspecified. Identity scope is unscoped."
        },
        "label_agreement_note": "Gold and frozen labels agree because the exact template ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-002",
        "category": "vulnerability",
        "gold_verdict": "SUPPORTED",
        "claim_text": "NVD records Zimbra Collaboration 10.1 before 10.1.13 as affected by CVE-2025-66376.",
        "rationale": "NVD configurations set versionStartIncluding 10.1.0 and versionEndExcluding 10.1.13. The matching range assertion is automatically validated.",
        "expected_verification_notes": "Exclusive end means 10.1.13 itself is outside this range.",
        "supporting_source_ids": [
          "NVD CVE-2025-66376"
        ],
        "supporting_evidence_ids": [
          "cti:evidencespan:6058f444f368ba35d347c6aa55a4a087"
        ],
        "supporting_assertion_ids": [
          "cti:managedassertion:e31feb19bc0cd6320019d90b4fa1ce70"
        ],
        "unresolved_dependencies": [],
        "reports_involved": [],
        "catalog_records_involved": [
          "NVD CVE-2025-66376"
        ],
        "exact_cl_match": "CL-02",
        "template_relation": "EXACT_TEMPLATE_MATCH",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "SUPPORTED",
          "matched_claim_specification": "CL-02",
          "component_verdicts": [
            "SUPPORTED"
          ],
          "evidence_ids": [
            "cti:evidencespan:6058f444f368ba35d347c6aa55a4a087"
          ],
          "assertion_ids": [
            "cti:managedassertion:ca9b08f1ee78161a5ec33a86873783f4",
            "cti:managedassertion:e31feb19bc0cd6320019d90b4fa1ce70"
          ],
          "unresolved_dependencies": [],
          "execution_time_ms": 0.099,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is SUPPORTED. Usable catalog or technique evidence matches the proposition. CVE-2025-66376 / AFFECTS_VERSION_RANGE / 10.1.0/10.1.13 exclusive is SUPPORTED because NVD range is catalog-validated and is not taken from the Zimbra page. Lifecycle is AUTOMATICALLY_VALIDATED. Modality is unspecified. Identity scope is unscoped."
        },
        "label_agreement_note": "Gold and frozen labels agree because the exact template ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-003",
        "category": "vulnerability",
        "gold_verdict": "SUPPORTED",
        "claim_text": "NVD records Zimbra Collaboration 10.0 before 10.0.18 as affected by CVE-2025-66376.",
        "rationale": "NVD configurations set versionStartIncluding 10.0.0 and versionEndExcluding 10.0.18. The matching range assertion is automatically validated.",
        "expected_verification_notes": "The range is taken from NVD, not from the Zimbra release note.",
        "supporting_source_ids": [
          "NVD CVE-2025-66376"
        ],
        "supporting_evidence_ids": [
          "cti:evidencespan:6058f444f368ba35d347c6aa55a4a087"
        ],
        "supporting_assertion_ids": [
          "cti:managedassertion:ca9b08f1ee78161a5ec33a86873783f4"
        ],
        "unresolved_dependencies": [],
        "reports_involved": [],
        "catalog_records_involved": [
          "NVD CVE-2025-66376"
        ],
        "exact_cl_match": "CL-03",
        "template_relation": "EXACT_TEMPLATE_MATCH",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "SUPPORTED",
          "matched_claim_specification": "CL-03",
          "component_verdicts": [
            "SUPPORTED"
          ],
          "evidence_ids": [
            "cti:evidencespan:6058f444f368ba35d347c6aa55a4a087"
          ],
          "assertion_ids": [
            "cti:managedassertion:ca9b08f1ee78161a5ec33a86873783f4",
            "cti:managedassertion:e31feb19bc0cd6320019d90b4fa1ce70"
          ],
          "unresolved_dependencies": [],
          "execution_time_ms": 0.109,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is SUPPORTED. Usable catalog or technique evidence matches the proposition. CVE-2025-66376 / AFFECTS_VERSION_RANGE / 10.0.0/10.0.18 exclusive is SUPPORTED because NVD range is catalog-validated and is not taken from the Zimbra page. Lifecycle is AUTOMATICALLY_VALIDATED. Modality is unspecified. Identity scope is unscoped."
        },
        "label_agreement_note": "Gold and frozen labels agree because the exact template ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-004",
        "category": "vulnerability",
        "gold_verdict": "SUPPORTED",
        "claim_text": "The NVD and CNA CVSS vectors for CVE-2025-66376 differ.",
        "rationale": "Validated vectors are CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:C/C:L/I:L/A:N for NVD and CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:L/I:L/A:N for the CNA, with a DIFFERS_FROM assessment.",
        "expected_verification_notes": "Difference is the user-interaction metric, UI:R versus UI:N.",
        "supporting_source_ids": [
          "NVD CVE-2025-66376",
          "CVE Record CVE-2025-66376"
        ],
        "supporting_evidence_ids": [
          "cti:evidencespan:6058f444f368ba35d347c6aa55a4a087"
        ],
        "supporting_assertion_ids": [
          "cti:managedassertion:2b9830a512e73feca51eaa90bef8069b",
          "cti:managedassertion:a22a54ea72776f4eeb4780baf09a53fd",
          "cti:conflictassessment:3a7db9c077e8afd234b3e83e5497d4ce"
        ],
        "unresolved_dependencies": [],
        "reports_involved": [],
        "catalog_records_involved": [
          "NVD CVE-2025-66376",
          "CVE Record CVE-2025-66376"
        ],
        "exact_cl_match": "CL-04",
        "template_relation": "EXACT_TEMPLATE_MATCH",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "SUPPORTED",
          "matched_claim_specification": "CL-04",
          "component_verdicts": [
            "SUPPORTED"
          ],
          "evidence_ids": [
            "cti:evidencespan:6058f444f368ba35d347c6aa55a4a087"
          ],
          "assertion_ids": [
            "cti:managedassertion:2b9830a512e73feca51eaa90bef8069b",
            "cti:managedassertion:a22a54ea72776f4eeb4780baf09a53fd"
          ],
          "unresolved_dependencies": [],
          "execution_time_ms": 0.064,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is SUPPORTED. Usable catalog or technique evidence matches the proposition. CVE-2025-66376 / HAS_CVSS / DIFFERS_FROM is SUPPORTED because Two validated vectors and a DIFFERS_FROM assessment are present. Lifecycle is AUTOMATICALLY_VALIDATED. Modality is unspecified. Identity scope is unscoped. Conflicting records: cti:conflictassessment:3a7db9c077e8afd234b3e83e5497d4ce."
        },
        "label_agreement_note": "Gold and frozen labels agree because the exact template ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-005",
        "category": "vulnerability",
        "gold_verdict": "SUPPORTED",
        "claim_text": "CISA KEV records CVE-2025-66376, with a catalog date added of 18 March 2026.",
        "rationale": "The pinned KEV row lists cveID CVE-2025-66376 and dateAdded 2026-03-18. The graph stores that date on an automatically validated assertion.",
        "expected_verification_notes": "KEV inclusion is catalog-validated. The date added is not an exploitation timestamp.",
        "supporting_source_ids": [
          "CISA KEV"
        ],
        "supporting_evidence_ids": [
          "cti:evidencespan:6058f444f368ba35d347c6aa55a4a087"
        ],
        "supporting_assertion_ids": [
          "cti:managedassertion:25b48c55c961cb6442365528b0a8070f"
        ],
        "unresolved_dependencies": [],
        "reports_involved": [],
        "catalog_records_involved": [
          "CISA KEV"
        ],
        "exact_cl_match": null,
        "template_relation": "OUTSIDE_EXACT_TEMPLATE_CONTRACT",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "INSUFFICIENT_COVERAGE",
          "matched_claim_specification": null,
          "component_verdicts": [],
          "evidence_ids": [],
          "assertion_ids": [],
          "unresolved_dependencies": [],
          "execution_time_ms": 0.013,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is INSUFFICIENT_COVERAGE. The required source, catalog, or accepted comparison is not available. No template matched, so no evidence was selected."
        },
        "label_agreement_note": "Frozen label comes from the exact-template miss path. Agreement with gold, when it happens, does not mean the registered coverage check ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-006",
        "category": "technique",
        "gold_verdict": "SUPPORTED",
        "claim_text": "AA26-204A cites ATT&CK technique T1114.002, and that technique is in Enterprise ATT&CK 20.1.",
        "rationale": "The advisory citation is tied to a validated technique assertion, and T1114.002 is present in the pinned Enterprise 20.1 release.",
        "expected_verification_notes": "Citation plus catalog membership. This does not assign the technique to a named actor.",
        "supporting_source_ids": [
          "AA26-204A",
          "ATT&CK Enterprise 20.1"
        ],
        "supporting_evidence_ids": [
          "cti:evidencespan:37b6ec2337df4bf7f6ec4bb3acfd38ca"
        ],
        "supporting_assertion_ids": [
          "cti:managedassertion:065427d104eab4da32de2538ff0495e9"
        ],
        "unresolved_dependencies": [],
        "reports_involved": [
          "AA26-204A"
        ],
        "catalog_records_involved": [
          "ATT&CK Enterprise 20.1"
        ],
        "exact_cl_match": null,
        "template_relation": "OUTSIDE_EXACT_TEMPLATE_CONTRACT",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "INSUFFICIENT_COVERAGE",
          "matched_claim_specification": null,
          "component_verdicts": [],
          "evidence_ids": [],
          "assertion_ids": [],
          "unresolved_dependencies": [],
          "execution_time_ms": 0.006,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is INSUFFICIENT_COVERAGE. The required source, catalog, or accepted comparison is not available. No template matched, so no evidence was selected."
        },
        "label_agreement_note": "Frozen label comes from the exact-template miss path. Agreement with gold, when it happens, does not mean the registered coverage check ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-007",
        "category": "technique",
        "gold_verdict": "SUPPORTED",
        "claim_text": "AA26-204A cites ATT&CK technique T1078, and that technique is in Enterprise ATT&CK 20.1.",
        "rationale": "The advisory citation is tied to a validated technique assertion, and T1078 is present in the pinned Enterprise 20.1 release.",
        "expected_verification_notes": "Valid Accounts is cited. Initial-access causation is a separate claim.",
        "supporting_source_ids": [
          "AA26-204A",
          "ATT&CK Enterprise 20.1"
        ],
        "supporting_evidence_ids": [
          "cti:evidencespan:37b6ec2337df4bf7f6ec4bb3acfd38ca"
        ],
        "supporting_assertion_ids": [
          "cti:managedassertion:065427d104eab4da32de2538ff0495e9"
        ],
        "unresolved_dependencies": [],
        "reports_involved": [
          "AA26-204A"
        ],
        "catalog_records_involved": [
          "ATT&CK Enterprise 20.1"
        ],
        "exact_cl_match": null,
        "template_relation": "OUTSIDE_EXACT_TEMPLATE_CONTRACT",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "INSUFFICIENT_COVERAGE",
          "matched_claim_specification": null,
          "component_verdicts": [],
          "evidence_ids": [],
          "assertion_ids": [],
          "unresolved_dependencies": [],
          "execution_time_ms": 0.007,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is INSUFFICIENT_COVERAGE. The required source, catalog, or accepted comparison is not available. No template matched, so no evidence was selected."
        },
        "label_agreement_note": "Frozen label comes from the exact-template miss path. Agreement with gold, when it happens, does not mean the registered coverage check ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-008",
        "category": "vulnerability",
        "gold_verdict": "SUPPORTED",
        "claim_text": "The NVD primary CVSS vector for CVE-2025-66376 requires user interaction.",
        "rationale": "The automatically validated NVD vector is CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:C/C:L/I:L/A:N.",
        "expected_verification_notes": "UI:R is the NVD primary vector. The CNA vector is UI:N and is not this claim.",
        "supporting_source_ids": [
          "NVD CVE-2025-66376"
        ],
        "supporting_evidence_ids": [
          "cti:evidencespan:6058f444f368ba35d347c6aa55a4a087"
        ],
        "supporting_assertion_ids": [
          "cti:managedassertion:2b9830a512e73feca51eaa90bef8069b"
        ],
        "unresolved_dependencies": [],
        "reports_involved": [],
        "catalog_records_involved": [
          "NVD CVE-2025-66376"
        ],
        "exact_cl_match": null,
        "template_relation": "OUTSIDE_EXACT_TEMPLATE_CONTRACT",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "INSUFFICIENT_COVERAGE",
          "matched_claim_specification": null,
          "component_verdicts": [],
          "evidence_ids": [],
          "assertion_ids": [],
          "unresolved_dependencies": [],
          "execution_time_ms": 0.003,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is INSUFFICIENT_COVERAGE. The required source, catalog, or accepted comparison is not available. No template matched, so no evidence was selected."
        },
        "label_agreement_note": "Frozen label comes from the exact-template miss path. Agreement with gold, when it happens, does not mean the registered coverage check ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-009",
        "category": "vulnerability",
        "gold_verdict": "SOURCE_SUPPORTED",
        "claim_text": "CVE-2025-66376 appears in AA26-204A.",
        "rationale": "Evidence spans in the loaded AA26-204A export contain the CVE identifier. That mention is not an accepted exploitation assertion.",
        "expected_verification_notes": "Source mention only.",
        "supporting_source_ids": [
          "AA26-204A"
        ],
        "supporting_evidence_ids": [
          "cti:evidencespan:29cc446900918fc07dbafb361ecdf0fa",
          "cti:evidencespan:2ab9daab4bb14179172b3ead3774f0be",
          "cti:evidencespan:3664e6bf22e825fe34e99ea461e90523",
          "cti:evidencespan:457330e8b08cea23dc7b0842657f29e5",
          "cti:evidencespan:6058f444f368ba35d347c6aa55a4a087",
          "cti:evidencespan:6974c03dd7d694e9177d90d854f95b16",
          "cti:evidencespan:71a57c3bce9dad9e1dd717c78ef844cd",
          "cti:evidencespan:9ddf7042d1ae368f19f4a2dd1ca08700",
          "cti:evidencespan:b4abd3cf4c213d0827b4bb485d8fcf11",
          "cti:evidencespan:f13c44f7f80814d028dece47ed991d95"
        ],
        "supporting_assertion_ids": [],
        "unresolved_dependencies": [],
        "reports_involved": [
          "AA26-204A"
        ],
        "catalog_records_involved": [],
        "exact_cl_match": null,
        "template_relation": "OUTSIDE_EXACT_TEMPLATE_CONTRACT",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "INSUFFICIENT_COVERAGE",
          "matched_claim_specification": null,
          "component_verdicts": [],
          "evidence_ids": [],
          "assertion_ids": [],
          "unresolved_dependencies": [],
          "execution_time_ms": 0.003,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is INSUFFICIENT_COVERAGE. The required source, catalog, or accepted comparison is not available. No template matched, so no evidence was selected."
        },
        "label_agreement_note": "Frozen label comes from the exact-template miss path. Agreement with gold, when it happens, does not mean the registered coverage check ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-010",
        "category": "identity",
        "gold_verdict": "SOURCE_SUPPORTED",
        "claim_text": "Microsoft tracks Void Blizzard as also known as LAUNDRY BEAR.",
        "rationale": "Microsoft wording is stored as a proposed SOURCE_NAMING alias assertion scoped to the Microsoft report. It is not a universal identity.",
        "expected_verification_notes": "Lifecycle PROPOSED. Modality SOURCE_NAMING. Scope Microsoft.",
        "supporting_source_ids": [
          "MICROSOFT-VOID-BLIZZARD-2025-05-27"
        ],
        "supporting_evidence_ids": [
          "cti:evidencespan:b302ef4591073d0537b0ff4f22975eb0"
        ],
        "supporting_assertion_ids": [
          "cti:managedassertion:2da42b41286dca151c10ffa2f6e7dbdb"
        ],
        "unresolved_dependencies": [
          "not human-accepted"
        ],
        "reports_involved": [
          "MICROSOFT-VOID-BLIZZARD-2025-05-27"
        ],
        "catalog_records_involved": [],
        "exact_cl_match": "CL-09",
        "template_relation": "EXACT_TEMPLATE_MATCH",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "SOURCE_SUPPORTED",
          "matched_claim_specification": "CL-09",
          "component_verdicts": [
            "SOURCE_SUPPORTED"
          ],
          "evidence_ids": [
            "cti:evidencespan:b302ef4591073d0537b0ff4f22975eb0"
          ],
          "assertion_ids": [
            "cti:managedassertion:2da42b41286dca151c10ffa2f6e7dbdb"
          ],
          "unresolved_dependencies": [
            "not human-accepted"
          ],
          "execution_time_ms": 0.052,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is SOURCE_SUPPORTED. A source states this, and the assertion is still proposed. Void Blizzard / ALIAS_EQUIVALENCE / LAUNDRY BEAR is SOURCE_SUPPORTED because Microsoft-scoped alias is proposed and is not a universal identity. Lifecycle is PROPOSED. Modality is SOURCE_NAMING. Identity scope is Microsoft. Unresolved: not human-accepted."
        },
        "label_agreement_note": "Gold and frozen labels agree because the exact template ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-011",
        "category": "attribution",
        "gold_verdict": "SOURCE_SUPPORTED",
        "claim_text": "Microsoft assesses Void Blizzard as Russia-affiliated.",
        "rationale": "The Microsoft report states a Russia affiliation as a source assessment. The assertion remains proposed.",
        "expected_verification_notes": "Factuality is a source assessment, not an accepted fact.",
        "supporting_source_ids": [
          "MICROSOFT-VOID-BLIZZARD-2025-05-27"
        ],
        "supporting_evidence_ids": [
          "cti:evidencespan:1fa3963c20ee6071ab9e692cce5f66fa"
        ],
        "supporting_assertion_ids": [
          "cti:managedassertion:75012ecca7807a481c055802b5327fd9"
        ],
        "unresolved_dependencies": [
          "assessment is not accepted"
        ],
        "reports_involved": [
          "MICROSOFT-VOID-BLIZZARD-2025-05-27"
        ],
        "catalog_records_involved": [],
        "exact_cl_match": "CL-10",
        "template_relation": "EXACT_TEMPLATE_MATCH",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "SOURCE_SUPPORTED",
          "matched_claim_specification": "CL-10",
          "component_verdicts": [
            "SOURCE_SUPPORTED"
          ],
          "evidence_ids": [
            "cti:evidencespan:1fa3963c20ee6071ab9e692cce5f66fa"
          ],
          "assertion_ids": [
            "cti:managedassertion:75012ecca7807a481c055802b5327fd9"
          ],
          "unresolved_dependencies": [
            "assessment is not accepted"
          ],
          "execution_time_ms": 0.104,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is SOURCE_SUPPORTED. A source states this, and the assertion is still proposed. Void Blizzard / DESCRIBES / Russia-affiliated is SOURCE_SUPPORTED because The value is a proposed source assessment, not a fact. Lifecycle is PROPOSED. Modality is HIGH_CONFIDENCE. Identity scope is unscoped. Unresolved: assessment is not accepted."
        },
        "label_agreement_note": "Gold and frozen labels agree because the exact template ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-012",
        "category": "vulnerability",
        "gold_verdict": "SOURCE_SUPPORTED",
        "claim_text": "The Zimbra 10.1.13 release note mentions CVE-2025-66376.",
        "rationale": "A span in the loaded Zimbra page contains the CVE identifier.",
        "expected_verification_notes": "Mention does not establish affected version ranges.",
        "supporting_source_ids": [
          "ZIMBRA-10.1.13"
        ],
        "supporting_evidence_ids": [
          "cti:evidencespan:1507dfdf4012df441481ef8d46a4d284"
        ],
        "supporting_assertion_ids": [],
        "unresolved_dependencies": [],
        "reports_involved": [
          "ZIMBRA-10.1.13"
        ],
        "catalog_records_involved": [],
        "exact_cl_match": null,
        "template_relation": "OUTSIDE_EXACT_TEMPLATE_CONTRACT",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "INSUFFICIENT_COVERAGE",
          "matched_claim_specification": null,
          "component_verdicts": [],
          "evidence_ids": [],
          "assertion_ids": [],
          "unresolved_dependencies": [],
          "execution_time_ms": 0.005,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is INSUFFICIENT_COVERAGE. The required source, catalog, or accepted comparison is not available. No template matched, so no evidence was selected."
        },
        "label_agreement_note": "Frozen label comes from the exact-template miss path. Agreement with gold, when it happens, does not mean the registered coverage check ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-013",
        "category": "mitigation",
        "gold_verdict": "SOURCE_SUPPORTED",
        "claim_text": "Zimbra provides patch installation guidance for release 10.1.13.",
        "rationale": "Patch installation guidance is present as proposed, non-executable mitigation assertions.",
        "expected_verification_notes": "Guidance is PROPOSED and is not an accepted executable response.",
        "supporting_source_ids": [
          "ZIMBRA-10.1.13"
        ],
        "supporting_evidence_ids": [],
        "supporting_assertion_ids": [
          "cti:managedassertion:a6da78440b3ef4b71627c96eebb30abd",
          "cti:managedassertion:f60b72e3eecc5ba23067032e5fc5fb90"
        ],
        "unresolved_dependencies": [],
        "reports_involved": [
          "ZIMBRA-10.1.13"
        ],
        "catalog_records_involved": [],
        "exact_cl_match": "CL-12",
        "template_relation": "EXACT_TEMPLATE_MATCH",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "SOURCE_SUPPORTED",
          "matched_claim_specification": "CL-12",
          "component_verdicts": [
            "SOURCE_SUPPORTED"
          ],
          "evidence_ids": [
            "cti:managedassertion:a6da78440b3ef4b71627c96eebb30abd",
            "cti:managedassertion:f60b72e3eecc5ba23067032e5fc5fb90"
          ],
          "assertion_ids": [
            "cti:managedassertion:a6da78440b3ef4b71627c96eebb30abd",
            "cti:managedassertion:f60b72e3eecc5ba23067032e5fc5fb90"
          ],
          "unresolved_dependencies": [],
          "execution_time_ms": 0.099,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is SOURCE_SUPPORTED. A source states this, and the assertion is still proposed. Zimbra Collaboration / MITIGATION_APPLIES_TO / patch installation is SOURCE_SUPPORTED because Guidance is proposed and is not executable. Lifecycle is PROPOSED. Modality is SOURCE_GUIDANCE. Identity scope is unscoped."
        },
        "label_agreement_note": "Gold and frozen labels agree because the exact template ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-014",
        "category": "identity",
        "gold_verdict": "SOURCE_SUPPORTED",
        "claim_text": "AIVD and MIVD state that LAUNDRY BEAR and APT28 are distinct.",
        "rationale": "The AIVD/MIVD report supports a DISTINCT_FROM assertion that is still proposed.",
        "expected_verification_notes": "A proposed distinction is not an accepted identity decision.",
        "supporting_source_ids": [
          "AIVD-MIVD-2025-05-27"
        ],
        "supporting_evidence_ids": [
          "cti:evidencespan:cffea16e8a5adc482470f201ec098706"
        ],
        "supporting_assertion_ids": [
          "cti:managedassertion:c30b18883fef263e4d218d151f277204"
        ],
        "unresolved_dependencies": [
          "not accepted"
        ],
        "reports_involved": [
          "AIVD-MIVD-2025-05-27"
        ],
        "catalog_records_involved": [],
        "exact_cl_match": "CL-13",
        "template_relation": "EXACT_TEMPLATE_MATCH",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "SOURCE_SUPPORTED",
          "matched_claim_specification": "CL-13",
          "component_verdicts": [
            "SOURCE_SUPPORTED"
          ],
          "evidence_ids": [
            "cti:evidencespan:cffea16e8a5adc482470f201ec098706"
          ],
          "assertion_ids": [
            "cti:managedassertion:c30b18883fef263e4d218d151f277204"
          ],
          "unresolved_dependencies": [
            "not accepted"
          ],
          "execution_time_ms": 0.057,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is SOURCE_SUPPORTED. A source states this, and the assertion is still proposed. LAUNDRY BEAR / DISTINCT_FROM / APT28 is SOURCE_SUPPORTED because The source states this, and the assertion remains proposed. Lifecycle is PROPOSED. Modality is ASSERTED_BY_SOURCE. Identity scope is AIVD/MIVD. Unresolved: not accepted."
        },
        "label_agreement_note": "Gold and frozen labels agree because the exact template ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-015",
        "category": "vulnerability",
        "gold_verdict": "SOURCE_SUPPORTED",
        "claim_text": "The Zimbra release note states release version 10.1.13.",
        "rationale": "The page records 10.1.13 as a proposed release version. It does not record an affected range.",
        "expected_verification_notes": "Version string normalized to 10.1.13 and left PROPOSED.",
        "supporting_source_ids": [
          "ZIMBRA-10.1.13"
        ],
        "supporting_evidence_ids": [
          "cti:productversionrange:5c2a782e6aa502042e4292e5e667a575"
        ],
        "supporting_assertion_ids": [],
        "unresolved_dependencies": [],
        "reports_involved": [
          "ZIMBRA-10.1.13"
        ],
        "catalog_records_involved": [],
        "exact_cl_match": null,
        "template_relation": "OUTSIDE_EXACT_TEMPLATE_CONTRACT",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "INSUFFICIENT_COVERAGE",
          "matched_claim_specification": null,
          "component_verdicts": [],
          "evidence_ids": [],
          "assertion_ids": [],
          "unresolved_dependencies": [],
          "execution_time_ms": 0.008,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is INSUFFICIENT_COVERAGE. The required source, catalog, or accepted comparison is not available. No template matched, so no evidence was selected."
        },
        "label_agreement_note": "Frozen label comes from the exact-template miss path. Agreement with gold, when it happens, does not mean the registered coverage check ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-016",
        "category": "vulnerability",
        "gold_verdict": "SOURCE_SUPPORTED",
        "claim_text": "The Zimbra release note states a release date of 6 November 2025.",
        "rationale": "A span in the Zimbra page states 6 November 2025.",
        "expected_verification_notes": "Publication wording from the release note, not a catalog timestamp.",
        "supporting_source_ids": [
          "ZIMBRA-10.1.13"
        ],
        "supporting_evidence_ids": [
          "cti:evidencespan:ea6fa0cf72a108ab2c78a566e5554116"
        ],
        "supporting_assertion_ids": [],
        "unresolved_dependencies": [],
        "reports_involved": [
          "ZIMBRA-10.1.13"
        ],
        "catalog_records_involved": [],
        "exact_cl_match": null,
        "template_relation": "OUTSIDE_EXACT_TEMPLATE_CONTRACT",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "INSUFFICIENT_COVERAGE",
          "matched_claim_specification": null,
          "component_verdicts": [],
          "evidence_ids": [],
          "assertion_ids": [],
          "unresolved_dependencies": [],
          "execution_time_ms": 0.004,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is INSUFFICIENT_COVERAGE. The required source, catalog, or accepted comparison is not available. No template matched, so no evidence was selected."
        },
        "label_agreement_note": "Frozen label comes from the exact-template miss path. Agreement with gold, when it happens, does not mean the registered coverage check ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-017",
        "category": "attribution",
        "gold_verdict": "PARTIALLY_SUPPORTED",
        "claim_text": "Void Blizzard, also known as LAUNDRY BEAR, conducted the activity.",
        "rationale": "Microsoft source-supports the alias. No accepted assertion says that actor conducted the activity.",
        "expected_verification_notes": "Alias leg is SOURCE_SUPPORTED. Conduct leg is UNRESOLVED.",
        "supporting_source_ids": [
          "MICROSOFT-VOID-BLIZZARD-2025-05-27"
        ],
        "supporting_evidence_ids": [
          "cti:evidencespan:b302ef4591073d0537b0ff4f22975eb0"
        ],
        "supporting_assertion_ids": [
          "cti:managedassertion:2da42b41286dca151c10ffa2f6e7dbdb"
        ],
        "unresolved_dependencies": [
          "conduct is not evidenced",
          "alias is not human-accepted"
        ],
        "reports_involved": [
          "MICROSOFT-VOID-BLIZZARD-2025-05-27"
        ],
        "catalog_records_involved": [],
        "exact_cl_match": "CL-16",
        "template_relation": "EXACT_TEMPLATE_MATCH",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "PARTIALLY_SUPPORTED",
          "matched_claim_specification": "CL-16",
          "component_verdicts": [
            "SOURCE_SUPPORTED",
            "UNRESOLVED"
          ],
          "evidence_ids": [
            "cti:evidencespan:b302ef4591073d0537b0ff4f22975eb0"
          ],
          "assertion_ids": [
            "cti:managedassertion:2da42b41286dca151c10ffa2f6e7dbdb"
          ],
          "unresolved_dependencies": [
            "conduct is not evidenced",
            "not human-accepted"
          ],
          "execution_time_ms": 0.06,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is PARTIALLY_SUPPORTED. Some propositions match source or catalog evidence and others stay open. Void Blizzard / ALIAS_EQUIVALENCE / LAUNDRY BEAR is SOURCE_SUPPORTED because Microsoft-scoped alias is proposed and is not a universal identity. Lifecycle is PROPOSED. Modality is unspecified. Identity scope is Microsoft. Unresolved: not human-accepted. Void Blizzard / CONDUCTED / the activity is UNRESOLVED because No accepted assertion says this actor conducted the activity. Lifecycle is none. Modality is unspecified. Identity scope is unscoped. Unresolved: conduct is not evidenced."
        },
        "label_agreement_note": "Gold and frozen labels agree because the exact template ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-018",
        "category": "identity",
        "gold_verdict": "PARTIALLY_SUPPORTED",
        "claim_text": "Void Blizzard, LAUNDRY BEAR, and APT28 are one intrusion set.",
        "rationale": "Microsoft source-supports only the Void Blizzard and LAUNDRY BEAR naming pair. No accepted assertion joins APT28 to that pair.",
        "expected_verification_notes": "Microsoft pair is SOURCE_SUPPORTED. APT28 identity remains UNRESOLVED.",
        "supporting_source_ids": [
          "MICROSOFT-VOID-BLIZZARD-2025-05-27"
        ],
        "supporting_evidence_ids": [
          "cti:evidencespan:b302ef4591073d0537b0ff4f22975eb0"
        ],
        "supporting_assertion_ids": [
          "cti:managedassertion:2da42b41286dca151c10ffa2f6e7dbdb"
        ],
        "unresolved_dependencies": [
          "APT28 leg",
          "alias is not human-accepted"
        ],
        "reports_involved": [
          "MICROSOFT-VOID-BLIZZARD-2025-05-27",
          "AIVD-MIVD-2025-05-27"
        ],
        "catalog_records_involved": [],
        "exact_cl_match": "CL-17",
        "template_relation": "EXACT_TEMPLATE_MATCH",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "PARTIALLY_SUPPORTED",
          "matched_claim_specification": "CL-17",
          "component_verdicts": [
            "SOURCE_SUPPORTED",
            "UNRESOLVED"
          ],
          "evidence_ids": [
            "cti:evidencespan:b302ef4591073d0537b0ff4f22975eb0"
          ],
          "assertion_ids": [
            "cti:managedassertion:2da42b41286dca151c10ffa2f6e7dbdb"
          ],
          "unresolved_dependencies": [
            "APT28 leg",
            "not human-accepted"
          ],
          "execution_time_ms": 0.058,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is PARTIALLY_SUPPORTED. Some propositions match source or catalog evidence and others stay open. Void Blizzard / ALIAS_EQUIVALENCE / LAUNDRY BEAR is SOURCE_SUPPORTED because Microsoft-scoped alias is proposed and is not a universal identity. Lifecycle is PROPOSED. Modality is unspecified. Identity scope is Microsoft. Unresolved: not human-accepted. APT28 / SAME_INTRUSION_SET / Void Blizzard is UNRESOLVED because APT28 is not linked by an accepted identity assertion. Lifecycle is none. Modality is unspecified. Identity scope is unscoped. Unresolved: APT28 leg."
        },
        "label_agreement_note": "Gold and frozen labels agree because the exact template ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-019",
        "category": "identity",
        "gold_verdict": "PARTIALLY_SUPPORTED",
        "claim_text": "Microsoft tracks Void Blizzard, and that naming is a universally accepted identity.",
        "rationale": "Microsoft alias candidates record the tracking name. No human-validated universal identity exists.",
        "expected_verification_notes": "Tracking is SOURCE_SUPPORTED. Universal identity is UNRESOLVED.",
        "supporting_source_ids": [
          "MICROSOFT-VOID-BLIZZARD-2025-05-27"
        ],
        "supporting_evidence_ids": [
          "cti:aliascandidate:5c0a332ee95db39c7ce62bcb45a3b003",
          "cti:aliascandidate:cb937a1fb64f691c1171a3b7d6281f4e"
        ],
        "supporting_assertion_ids": [],
        "unresolved_dependencies": [
          "promotion is forbidden",
          "not human-accepted"
        ],
        "reports_involved": [
          "MICROSOFT-VOID-BLIZZARD-2025-05-27"
        ],
        "catalog_records_involved": [],
        "exact_cl_match": "CL-18",
        "template_relation": "EXACT_TEMPLATE_MATCH",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "PARTIALLY_SUPPORTED",
          "matched_claim_specification": "CL-18",
          "component_verdicts": [
            "SOURCE_SUPPORTED",
            "UNRESOLVED"
          ],
          "evidence_ids": [
            "cti:aliascandidate:5c0a332ee95db39c7ce62bcb45a3b003",
            "cti:aliascandidate:cb937a1fb64f691c1171a3b7d6281f4e"
          ],
          "assertion_ids": [],
          "unresolved_dependencies": [
            "not human-accepted",
            "promotion is forbidden"
          ],
          "execution_time_ms": 0.049,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is PARTIALLY_SUPPORTED. Some propositions match source or catalog evidence and others stay open. Microsoft / TRACKS / Void Blizzard is SOURCE_SUPPORTED because A proposed alias candidate records Microsoft naming. Lifecycle is none. Modality is unspecified. Identity scope is Microsoft. Unresolved: not human-accepted. Void Blizzard / UNIVERSAL_IDENTITY / accepted is UNRESOLVED because No human-validated universal identity exists. Lifecycle is none. Modality is unspecified. Identity scope is unscoped. Unresolved: promotion is forbidden."
        },
        "label_agreement_note": "Gold and frozen labels agree because the exact template ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-020",
        "category": "attribution",
        "gold_verdict": "PARTIALLY_SUPPORTED",
        "claim_text": "CISA and Microsoft agree at accepted confidence that the actor is Russia-affiliated.",
        "rationale": "Microsoft states a proposed Russia-affiliation assessment. No loaded CISA assessment agrees with it.",
        "expected_verification_notes": "Microsoft leg is SOURCE_SUPPORTED. The CISA agreement leg lacks coverage.",
        "supporting_source_ids": [
          "MICROSOFT-VOID-BLIZZARD-2025-05-27"
        ],
        "supporting_evidence_ids": [
          "cti:evidencespan:1fa3963c20ee6071ab9e692cce5f66fa"
        ],
        "supporting_assertion_ids": [
          "cti:managedassertion:75012ecca7807a481c055802b5327fd9"
        ],
        "unresolved_dependencies": [
          "assessment is not accepted",
          "CISA agreement is not loaded"
        ],
        "reports_involved": [
          "MICROSOFT-VOID-BLIZZARD-2025-05-27"
        ],
        "catalog_records_involved": [
          "CISA KEV"
        ],
        "exact_cl_match": "CL-40",
        "template_relation": "EXACT_TEMPLATE_MATCH",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "PARTIALLY_SUPPORTED",
          "matched_claim_specification": "CL-40",
          "component_verdicts": [
            "SOURCE_SUPPORTED",
            "INSUFFICIENT_COVERAGE"
          ],
          "evidence_ids": [
            "cti:evidencespan:1fa3963c20ee6071ab9e692cce5f66fa"
          ],
          "assertion_ids": [
            "cti:managedassertion:75012ecca7807a481c055802b5327fd9"
          ],
          "unresolved_dependencies": [
            "assessment is not accepted"
          ],
          "execution_time_ms": 0.068,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is PARTIALLY_SUPPORTED. Some propositions match source or catalog evidence and others stay open. Void Blizzard / DESCRIBES / Russia-affiliated is SOURCE_SUPPORTED because The value is a proposed source assessment, not a fact. Lifecycle is PROPOSED. Modality is unspecified. Identity scope is unscoped. Unresolved: assessment is not accepted. CISA / AGREES / Microsoft assessment is INSUFFICIENT_COVERAGE because The required source, catalog, or accepted comparison is not loaded. Lifecycle is none. Modality is unspecified. Identity scope is unscoped."
        },
        "label_agreement_note": "Gold and frozen labels agree because the exact template ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-021",
        "category": "attribution",
        "gold_verdict": "PARTIALLY_SUPPORTED",
        "claim_text": "Microsoft tracks Void Blizzard as LAUNDRY BEAR, and APT28 exploited CVE-2025-66376.",
        "rationale": "The Microsoft alias is source-supported. No exploitation assertion links APT28 to the CVE.",
        "expected_verification_notes": "Do not treat the alias as proof of exploitation.",
        "supporting_source_ids": [
          "MICROSOFT-VOID-BLIZZARD-2025-05-27"
        ],
        "supporting_evidence_ids": [
          "cti:evidencespan:b302ef4591073d0537b0ff4f22975eb0"
        ],
        "supporting_assertion_ids": [
          "cti:managedassertion:2da42b41286dca151c10ffa2f6e7dbdb"
        ],
        "unresolved_dependencies": [
          "APT28 exploitation is not evidenced"
        ],
        "reports_involved": [
          "MICROSOFT-VOID-BLIZZARD-2025-05-27",
          "AA26-204A"
        ],
        "catalog_records_involved": [
          "NVD CVE-2025-66376"
        ],
        "exact_cl_match": null,
        "template_relation": "OUTSIDE_EXACT_TEMPLATE_CONTRACT",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "INSUFFICIENT_COVERAGE",
          "matched_claim_specification": null,
          "component_verdicts": [],
          "evidence_ids": [],
          "assertion_ids": [],
          "unresolved_dependencies": [],
          "execution_time_ms": 0.005,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is INSUFFICIENT_COVERAGE. The required source, catalog, or accepted comparison is not available. No template matched, so no evidence was selected."
        },
        "label_agreement_note": "Frozen label comes from the exact-template miss path. Agreement with gold, when it happens, does not mean the registered coverage check ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-022",
        "category": "attribution",
        "gold_verdict": "PARTIALLY_SUPPORTED",
        "claim_text": "The Zimbra 10.1.13 release note mentions CVE-2025-66376 and attributes it to Void Blizzard.",
        "rationale": "The release note mentions the CVE. It does not attribute the vulnerability to an intrusion set.",
        "expected_verification_notes": "Mention is SOURCE_SUPPORTED. Attribution is UNRESOLVED.",
        "supporting_source_ids": [
          "ZIMBRA-10.1.13"
        ],
        "supporting_evidence_ids": [
          "cti:evidencespan:1507dfdf4012df441481ef8d46a4d284"
        ],
        "supporting_assertion_ids": [],
        "unresolved_dependencies": [
          "Zimbra page has no attribution assertion"
        ],
        "reports_involved": [
          "ZIMBRA-10.1.13"
        ],
        "catalog_records_involved": [],
        "exact_cl_match": null,
        "template_relation": "OUTSIDE_EXACT_TEMPLATE_CONTRACT",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "INSUFFICIENT_COVERAGE",
          "matched_claim_specification": null,
          "component_verdicts": [],
          "evidence_ids": [],
          "assertion_ids": [],
          "unresolved_dependencies": [],
          "execution_time_ms": 0.004,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is INSUFFICIENT_COVERAGE. The required source, catalog, or accepted comparison is not available. No template matched, so no evidence was selected."
        },
        "label_agreement_note": "Frozen label comes from the exact-template miss path. Agreement with gold, when it happens, does not mean the registered coverage check ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-023",
        "category": "identity",
        "gold_verdict": "PARTIALLY_SUPPORTED",
        "claim_text": "AIVD and MIVD state that LAUNDRY BEAR and APT28 are distinct, and that distinction is an accepted identity fact.",
        "rationale": "The source states DISTINCT_FROM at PROPOSED. Acceptance has not occurred, and no SAME_AS edge exists.",
        "expected_verification_notes": "Statement of the source is SOURCE_SUPPORTED. Accepted-fact leg is UNRESOLVED.",
        "supporting_source_ids": [
          "AIVD-MIVD-2025-05-27"
        ],
        "supporting_evidence_ids": [
          "cti:evidencespan:cffea16e8a5adc482470f201ec098706"
        ],
        "supporting_assertion_ids": [
          "cti:managedassertion:c30b18883fef263e4d218d151f277204"
        ],
        "unresolved_dependencies": [
          "not accepted"
        ],
        "reports_involved": [
          "AIVD-MIVD-2025-05-27"
        ],
        "catalog_records_involved": [],
        "exact_cl_match": null,
        "template_relation": "OUTSIDE_EXACT_TEMPLATE_CONTRACT",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "INSUFFICIENT_COVERAGE",
          "matched_claim_specification": null,
          "component_verdicts": [],
          "evidence_ids": [],
          "assertion_ids": [],
          "unresolved_dependencies": [],
          "execution_time_ms": 0.003,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is INSUFFICIENT_COVERAGE. The required source, catalog, or accepted comparison is not available. No template matched, so no evidence was selected."
        },
        "label_agreement_note": "Frozen label comes from the exact-template miss path. Agreement with gold, when it happens, does not mean the registered coverage check ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-024",
        "category": "technique",
        "gold_verdict": "PARTIALLY_SUPPORTED",
        "claim_text": "AA26-204A cites T1078, and APT28 used valid accounts as the intrusion vector for CVE-2025-66376.",
        "rationale": "The technique citation is catalog-validated. Actor use and intrusion-vector causation are not accepted.",
        "expected_verification_notes": "Citation is SUPPORTED. The APT28 causal leg is UNRESOLVED.",
        "supporting_source_ids": [
          "AA26-204A",
          "ATT&CK Enterprise 20.1"
        ],
        "supporting_evidence_ids": [
          "cti:evidencespan:37b6ec2337df4bf7f6ec4bb3acfd38ca"
        ],
        "supporting_assertion_ids": [
          "cti:managedassertion:065427d104eab4da32de2538ff0495e9"
        ],
        "unresolved_dependencies": [
          "actor use of T1078 is not accepted",
          "exploitation is not evidenced"
        ],
        "reports_involved": [
          "AA26-204A"
        ],
        "catalog_records_involved": [
          "ATT&CK Enterprise 20.1",
          "NVD CVE-2025-66376"
        ],
        "exact_cl_match": null,
        "template_relation": "OUTSIDE_EXACT_TEMPLATE_CONTRACT",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "INSUFFICIENT_COVERAGE",
          "matched_claim_specification": null,
          "component_verdicts": [],
          "evidence_ids": [],
          "assertion_ids": [],
          "unresolved_dependencies": [],
          "execution_time_ms": 0.007,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is INSUFFICIENT_COVERAGE. The required source, catalog, or accepted comparison is not available. No template matched, so no evidence was selected."
        },
        "label_agreement_note": "Frozen label comes from the exact-template miss path. Agreement with gold, when it happens, does not mean the registered coverage check ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-025",
        "category": "vulnerability",
        "gold_verdict": "CONTRADICTED",
        "claim_text": "The NVD CVSS vector and the CNA CVSS vector for CVE-2025-66376 are the same.",
        "rationale": "Accepted vectors differ on UI:R versus UI:N, and a DIFFERS_FROM assessment records the conflict.",
        "expected_verification_notes": "Direct conflict with two validated vectors.",
        "supporting_source_ids": [
          "NVD CVE-2025-66376",
          "CVE Record CVE-2025-66376"
        ],
        "supporting_evidence_ids": [
          "cti:evidencespan:6058f444f368ba35d347c6aa55a4a087"
        ],
        "supporting_assertion_ids": [
          "cti:managedassertion:2b9830a512e73feca51eaa90bef8069b",
          "cti:managedassertion:a22a54ea72776f4eeb4780baf09a53fd",
          "cti:conflictassessment:3a7db9c077e8afd234b3e83e5497d4ce"
        ],
        "unresolved_dependencies": [],
        "reports_involved": [],
        "catalog_records_involved": [
          "NVD CVE-2025-66376",
          "CVE Record CVE-2025-66376"
        ],
        "exact_cl_match": "CL-19",
        "template_relation": "EXACT_TEMPLATE_MATCH",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "CONTRADICTED",
          "matched_claim_specification": "CL-19",
          "component_verdicts": [
            "CONTRADICTED"
          ],
          "evidence_ids": [
            "cti:evidencespan:6058f444f368ba35d347c6aa55a4a087"
          ],
          "assertion_ids": [
            "cti:managedassertion:2b9830a512e73feca51eaa90bef8069b",
            "cti:managedassertion:a22a54ea72776f4eeb4780baf09a53fd"
          ],
          "unresolved_dependencies": [],
          "execution_time_ms": 0.05,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is CONTRADICTED. Validated evidence rejects the proposition. CVE-2025-66376 / HAS_CVSS / identical is CONTRADICTED because Validated vectors differ, so identity of the vectors is contradicted. Lifecycle is AUTOMATICALLY_VALIDATED. Modality is unspecified. Identity scope is unscoped. Conflicting records: cti:conflictassessment:3a7db9c077e8afd234b3e83e5497d4ce."
        },
        "label_agreement_note": "Gold and frozen labels agree because the exact template ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-026",
        "category": "vulnerability",
        "gold_verdict": "CONTRADICTED",
        "claim_text": "Zimbra Collaboration 10.1.13 falls inside the NVD affected range for CVE-2025-66376.",
        "rationale": "The validated 10.1 range ends excluding 10.1.13, so 10.1.13 is outside the affected range.",
        "expected_verification_notes": "versionEndExcluding 10.1.13 rejects inclusion of the fix release.",
        "supporting_source_ids": [
          "NVD CVE-2025-66376"
        ],
        "supporting_evidence_ids": [
          "cti:evidencespan:6058f444f368ba35d347c6aa55a4a087"
        ],
        "supporting_assertion_ids": [
          "cti:managedassertion:e31feb19bc0cd6320019d90b4fa1ce70"
        ],
        "unresolved_dependencies": [],
        "reports_involved": [],
        "catalog_records_involved": [
          "NVD CVE-2025-66376"
        ],
        "exact_cl_match": null,
        "template_relation": "OUTSIDE_EXACT_TEMPLATE_CONTRACT",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "INSUFFICIENT_COVERAGE",
          "matched_claim_specification": null,
          "component_verdicts": [],
          "evidence_ids": [],
          "assertion_ids": [],
          "unresolved_dependencies": [],
          "execution_time_ms": 0.004,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is INSUFFICIENT_COVERAGE. The required source, catalog, or accepted comparison is not available. No template matched, so no evidence was selected."
        },
        "label_agreement_note": "Frozen label comes from the exact-template miss path. Agreement with gold, when it happens, does not mean the registered coverage check ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-027",
        "category": "vulnerability",
        "gold_verdict": "CONTRADICTED",
        "claim_text": "Zimbra Collaboration 10.0.18 falls inside the NVD affected range for CVE-2025-66376.",
        "rationale": "The validated 10.0 range ends excluding 10.0.18, so 10.0.18 is outside the affected range.",
        "expected_verification_notes": "versionEndExcluding 10.0.18 rejects inclusion of that boundary.",
        "supporting_source_ids": [
          "NVD CVE-2025-66376"
        ],
        "supporting_evidence_ids": [
          "cti:evidencespan:6058f444f368ba35d347c6aa55a4a087"
        ],
        "supporting_assertion_ids": [
          "cti:managedassertion:ca9b08f1ee78161a5ec33a86873783f4"
        ],
        "unresolved_dependencies": [],
        "reports_involved": [],
        "catalog_records_involved": [
          "NVD CVE-2025-66376"
        ],
        "exact_cl_match": null,
        "template_relation": "OUTSIDE_EXACT_TEMPLATE_CONTRACT",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "INSUFFICIENT_COVERAGE",
          "matched_claim_specification": null,
          "component_verdicts": [],
          "evidence_ids": [],
          "assertion_ids": [],
          "unresolved_dependencies": [],
          "execution_time_ms": 0.003,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is INSUFFICIENT_COVERAGE. The required source, catalog, or accepted comparison is not available. No template matched, so no evidence was selected."
        },
        "label_agreement_note": "Frozen label comes from the exact-template miss path. Agreement with gold, when it happens, does not mean the registered coverage check ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-028",
        "category": "vulnerability",
        "gold_verdict": "CONTRADICTED",
        "claim_text": "CVE-2025-66376 is not associated with CWE-79.",
        "rationale": "An automatically validated HAS_WEAKNESS assertion records CWE-79 for this CVE.",
        "expected_verification_notes": "The denial conflicts with the accepted weakness mapping.",
        "supporting_source_ids": [
          "NVD CVE-2025-66376",
          "CVE Record CVE-2025-66376",
          "CWE-79"
        ],
        "supporting_evidence_ids": [
          "cti:evidencespan:6058f444f368ba35d347c6aa55a4a087"
        ],
        "supporting_assertion_ids": [
          "cti:managedassertion:716584c23423d29ee6b7eddc0fd846be"
        ],
        "unresolved_dependencies": [],
        "reports_involved": [],
        "catalog_records_involved": [
          "NVD CVE-2025-66376",
          "CVE Record CVE-2025-66376",
          "CWE-79"
        ],
        "exact_cl_match": null,
        "template_relation": "OUTSIDE_EXACT_TEMPLATE_CONTRACT",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "INSUFFICIENT_COVERAGE",
          "matched_claim_specification": null,
          "component_verdicts": [],
          "evidence_ids": [],
          "assertion_ids": [],
          "unresolved_dependencies": [],
          "execution_time_ms": 0.003,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is INSUFFICIENT_COVERAGE. The required source, catalog, or accepted comparison is not available. No template matched, so no evidence was selected."
        },
        "label_agreement_note": "Frozen label comes from the exact-template miss path. Agreement with gold, when it happens, does not mean the registered coverage check ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-029",
        "category": "vulnerability",
        "gold_verdict": "CONTRADICTED",
        "claim_text": "CVE-2025-66376 is absent from the pinned CISA KEV catalog.",
        "rationale": "The pinned KEV catalog contains the CVE, and the graph stores a validated KEV date-added assertion.",
        "expected_verification_notes": "Catalog presence directly rejects absence.",
        "supporting_source_ids": [
          "CISA KEV"
        ],
        "supporting_evidence_ids": [
          "cti:evidencespan:6058f444f368ba35d347c6aa55a4a087"
        ],
        "supporting_assertion_ids": [
          "cti:managedassertion:25b48c55c961cb6442365528b0a8070f"
        ],
        "unresolved_dependencies": [],
        "reports_involved": [],
        "catalog_records_involved": [
          "CISA KEV"
        ],
        "exact_cl_match": null,
        "template_relation": "OUTSIDE_EXACT_TEMPLATE_CONTRACT",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "INSUFFICIENT_COVERAGE",
          "matched_claim_specification": null,
          "component_verdicts": [],
          "evidence_ids": [],
          "assertion_ids": [],
          "unresolved_dependencies": [],
          "execution_time_ms": 0.003,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is INSUFFICIENT_COVERAGE. The required source, catalog, or accepted comparison is not available. No template matched, so no evidence was selected."
        },
        "label_agreement_note": "Frozen label comes from the exact-template miss path. Agreement with gold, when it happens, does not mean the registered coverage check ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-030",
        "category": "vulnerability",
        "gold_verdict": "CONTRADICTED",
        "claim_text": "The NVD primary CVSS vector for CVE-2025-66376 does not require user interaction.",
        "rationale": "The validated NVD primary vector contains UI:R, which requires user interaction.",
        "expected_verification_notes": "UI:N would describe the CNA vector, not the NVD primary vector.",
        "supporting_source_ids": [
          "NVD CVE-2025-66376"
        ],
        "supporting_evidence_ids": [
          "cti:evidencespan:6058f444f368ba35d347c6aa55a4a087"
        ],
        "supporting_assertion_ids": [
          "cti:managedassertion:2b9830a512e73feca51eaa90bef8069b"
        ],
        "unresolved_dependencies": [],
        "reports_involved": [],
        "catalog_records_involved": [
          "NVD CVE-2025-66376"
        ],
        "exact_cl_match": null,
        "template_relation": "OUTSIDE_EXACT_TEMPLATE_CONTRACT",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "INSUFFICIENT_COVERAGE",
          "matched_claim_specification": null,
          "component_verdicts": [],
          "evidence_ids": [],
          "assertion_ids": [],
          "unresolved_dependencies": [],
          "execution_time_ms": 0.003,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is INSUFFICIENT_COVERAGE. The required source, catalog, or accepted comparison is not available. No template matched, so no evidence was selected."
        },
        "label_agreement_note": "Frozen label comes from the exact-template miss path. Agreement with gold, when it happens, does not mean the registered coverage check ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-031",
        "category": "technique",
        "gold_verdict": "CONTRADICTED",
        "claim_text": "AA26-204A does not cite ATT&CK technique T1078.",
        "rationale": "A validated technique assertion records the AA26-204A citation of T1078 in Enterprise 20.1.",
        "expected_verification_notes": "The denial conflicts with the accepted citation.",
        "supporting_source_ids": [
          "AA26-204A",
          "ATT&CK Enterprise 20.1"
        ],
        "supporting_evidence_ids": [
          "cti:evidencespan:37b6ec2337df4bf7f6ec4bb3acfd38ca"
        ],
        "supporting_assertion_ids": [
          "cti:managedassertion:065427d104eab4da32de2538ff0495e9"
        ],
        "unresolved_dependencies": [],
        "reports_involved": [
          "AA26-204A"
        ],
        "catalog_records_involved": [
          "ATT&CK Enterprise 20.1"
        ],
        "exact_cl_match": null,
        "template_relation": "OUTSIDE_EXACT_TEMPLATE_CONTRACT",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "INSUFFICIENT_COVERAGE",
          "matched_claim_specification": null,
          "component_verdicts": [],
          "evidence_ids": [],
          "assertion_ids": [],
          "unresolved_dependencies": [],
          "execution_time_ms": 0.006,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is INSUFFICIENT_COVERAGE. The required source, catalog, or accepted comparison is not available. No template matched, so no evidence was selected."
        },
        "label_agreement_note": "Frozen label comes from the exact-template miss path. Agreement with gold, when it happens, does not mean the registered coverage check ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-032",
        "category": "technique",
        "gold_verdict": "CONTRADICTED",
        "claim_text": "AA26-204A does not cite ATT&CK technique T1114.002.",
        "rationale": "A validated technique assertion records the AA26-204A citation of T1114.002 in Enterprise 20.1.",
        "expected_verification_notes": "The denial conflicts with the accepted citation.",
        "supporting_source_ids": [
          "AA26-204A",
          "ATT&CK Enterprise 20.1"
        ],
        "supporting_evidence_ids": [
          "cti:evidencespan:37b6ec2337df4bf7f6ec4bb3acfd38ca"
        ],
        "supporting_assertion_ids": [
          "cti:managedassertion:065427d104eab4da32de2538ff0495e9"
        ],
        "unresolved_dependencies": [],
        "reports_involved": [
          "AA26-204A"
        ],
        "catalog_records_involved": [
          "ATT&CK Enterprise 20.1"
        ],
        "exact_cl_match": null,
        "template_relation": "OUTSIDE_EXACT_TEMPLATE_CONTRACT",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "INSUFFICIENT_COVERAGE",
          "matched_claim_specification": null,
          "component_verdicts": [],
          "evidence_ids": [],
          "assertion_ids": [],
          "unresolved_dependencies": [],
          "execution_time_ms": 0.003,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is INSUFFICIENT_COVERAGE. The required source, catalog, or accepted comparison is not available. No template matched, so no evidence was selected."
        },
        "label_agreement_note": "Frozen label comes from the exact-template miss path. Agreement with gold, when it happens, does not mean the registered coverage check ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-033",
        "category": "attribution",
        "gold_verdict": "UNRESOLVED",
        "claim_text": "APT28 exploited CVE-2025-66376.",
        "rationale": "Both the actor name and the CVE occur in the loaded case, but no exploitation assertion connects them.",
        "expected_verification_notes": "Evidence is present and does not decide the proposition.",
        "supporting_source_ids": [
          "AA26-204A",
          "AIVD-MIVD-2025-05-27",
          "NVD CVE-2025-66376"
        ],
        "supporting_evidence_ids": [],
        "supporting_assertion_ids": [],
        "unresolved_dependencies": [
          "absence is not contradiction"
        ],
        "reports_involved": [
          "AA26-204A",
          "AIVD-MIVD-2025-05-27"
        ],
        "catalog_records_involved": [
          "NVD CVE-2025-66376"
        ],
        "exact_cl_match": "CL-20",
        "template_relation": "EXACT_TEMPLATE_MATCH",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "UNRESOLVED",
          "matched_claim_specification": "CL-20",
          "component_verdicts": [
            "UNRESOLVED"
          ],
          "evidence_ids": [],
          "assertion_ids": [],
          "unresolved_dependencies": [
            "absence is not contradiction"
          ],
          "execution_time_ms": 0.065,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is UNRESOLVED. The graph has no accepted assertion that decides the proposition. APT28 / EXPLOITED_VULNERABILITY / CVE-2025-66376 is UNRESOLVED because No exploitation or attribution assertion exists. Lifecycle is none. Modality is unspecified. Identity scope is unscoped. Unresolved: absence is not contradiction."
        },
        "label_agreement_note": "Gold and frozen labels agree because the exact template ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-034",
        "category": "identity",
        "gold_verdict": "UNRESOLVED",
        "claim_text": "LAUNDRY BEAR is the same intrusion set as APT28.",
        "rationale": "A DISTINCT_FROM assertion from AIVD/MIVD remains proposed, so identity is not decided. A proposed distinction is not a contradiction.",
        "expected_verification_notes": "Evidence is present and does not decide the proposition.",
        "supporting_source_ids": [
          "AIVD-MIVD-2025-05-27"
        ],
        "supporting_evidence_ids": [
          "cti:evidencespan:cffea16e8a5adc482470f201ec098706"
        ],
        "supporting_assertion_ids": [
          "cti:managedassertion:c30b18883fef263e4d218d151f277204"
        ],
        "unresolved_dependencies": [
          "not accepted"
        ],
        "reports_involved": [
          "AIVD-MIVD-2025-05-27"
        ],
        "catalog_records_involved": [],
        "exact_cl_match": "CL-21",
        "template_relation": "EXACT_TEMPLATE_MATCH",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "UNRESOLVED",
          "matched_claim_specification": "CL-21",
          "component_verdicts": [
            "UNRESOLVED"
          ],
          "evidence_ids": [
            "cti:managedassertion:c30b18883fef263e4d218d151f277204"
          ],
          "assertion_ids": [
            "cti:managedassertion:c30b18883fef263e4d218d151f277204"
          ],
          "unresolved_dependencies": [
            "not accepted"
          ],
          "execution_time_ms": 0.061,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is UNRESOLVED. The graph has no accepted assertion that decides the proposition. LAUNDRY BEAR / SAME_AS / APT28 is UNRESOLVED because DISTINCT_FROM is only proposed, so identity stays unresolved. Lifecycle is PROPOSED. Modality is unspecified. Identity scope is unscoped. Unresolved: not accepted."
        },
        "label_agreement_note": "Gold and frozen labels agree because the exact template ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-035",
        "category": "attribution",
        "gold_verdict": "UNRESOLVED",
        "claim_text": "Void Blizzard exploited CVE-2025-66376.",
        "rationale": "Microsoft names Void Blizzard, and the CVE is in other loaded sources. No exploitation assertion joins them.",
        "expected_verification_notes": "Evidence is present and does not decide the proposition.",
        "supporting_source_ids": [
          "MICROSOFT-VOID-BLIZZARD-2025-05-27",
          "AA26-204A",
          "NVD CVE-2025-66376"
        ],
        "supporting_evidence_ids": [],
        "supporting_assertion_ids": [],
        "unresolved_dependencies": [
          "absence is not contradiction"
        ],
        "reports_involved": [
          "MICROSOFT-VOID-BLIZZARD-2025-05-27",
          "AA26-204A"
        ],
        "catalog_records_involved": [
          "NVD CVE-2025-66376"
        ],
        "exact_cl_match": "CL-22",
        "template_relation": "EXACT_TEMPLATE_MATCH",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "UNRESOLVED",
          "matched_claim_specification": "CL-22",
          "component_verdicts": [
            "UNRESOLVED"
          ],
          "evidence_ids": [],
          "assertion_ids": [],
          "unresolved_dependencies": [
            "absence is not contradiction"
          ],
          "execution_time_ms": 0.058,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is UNRESOLVED. The graph has no accepted assertion that decides the proposition. Void Blizzard / EXPLOITED_VULNERABILITY / CVE-2025-66376 is UNRESOLVED because No exploitation or attribution assertion exists. Lifecycle is none. Modality is unspecified. Identity scope is unscoped. Unresolved: absence is not contradiction."
        },
        "label_agreement_note": "Gold and frozen labels agree because the exact template ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-036",
        "category": "attribution",
        "gold_verdict": "UNRESOLVED",
        "claim_text": "The Zimbra release note attributes CVE-2025-66376 to an intrusion set.",
        "rationale": "The page mentions the CVE and does not name an intrusion set. Absence of attribution is not a contradiction.",
        "expected_verification_notes": "Evidence is present and does not decide the proposition.",
        "supporting_source_ids": [
          "ZIMBRA-10.1.13"
        ],
        "supporting_evidence_ids": [
          "cti:evidencespan:1507dfdf4012df441481ef8d46a4d284"
        ],
        "supporting_assertion_ids": [],
        "unresolved_dependencies": [
          "no attribution assertion"
        ],
        "reports_involved": [
          "ZIMBRA-10.1.13"
        ],
        "catalog_records_involved": [],
        "exact_cl_match": null,
        "template_relation": "OUTSIDE_EXACT_TEMPLATE_CONTRACT",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "INSUFFICIENT_COVERAGE",
          "matched_claim_specification": null,
          "component_verdicts": [],
          "evidence_ids": [],
          "assertion_ids": [],
          "unresolved_dependencies": [],
          "execution_time_ms": 0.004,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is INSUFFICIENT_COVERAGE. The required source, catalog, or accepted comparison is not available. No template matched, so no evidence was selected."
        },
        "label_agreement_note": "Frozen label comes from the exact-template miss path. Agreement with gold, when it happens, does not mean the registered coverage check ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-037",
        "category": "attribution",
        "gold_verdict": "UNRESOLVED",
        "claim_text": "The activity described across these reports is attributed to APT28.",
        "rationale": "APT28 is discussed as an identity candidate. No accepted attribution assertion decides the activity.",
        "expected_verification_notes": "Evidence is present and does not decide the proposition.",
        "supporting_source_ids": [
          "AIVD-MIVD-2025-05-27",
          "AA26-204A"
        ],
        "supporting_evidence_ids": [],
        "supporting_assertion_ids": [],
        "unresolved_dependencies": [
          "attribution not accepted"
        ],
        "reports_involved": [
          "AIVD-MIVD-2025-05-27",
          "AA26-204A"
        ],
        "catalog_records_involved": [],
        "exact_cl_match": null,
        "template_relation": "OUTSIDE_EXACT_TEMPLATE_CONTRACT",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "INSUFFICIENT_COVERAGE",
          "matched_claim_specification": null,
          "component_verdicts": [],
          "evidence_ids": [],
          "assertion_ids": [],
          "unresolved_dependencies": [],
          "execution_time_ms": 0.003,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is INSUFFICIENT_COVERAGE. The required source, catalog, or accepted comparison is not available. No template matched, so no evidence was selected."
        },
        "label_agreement_note": "Frozen label comes from the exact-template miss path. Agreement with gold, when it happens, does not mean the registered coverage check ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-038",
        "category": "identity",
        "gold_verdict": "UNRESOLVED",
        "claim_text": "Microsoft and AIVD/MIVD agree that Void Blizzard is APT28.",
        "rationale": "Microsoft aliases Void Blizzard with LAUNDRY BEAR only. AIVD/MIVD proposes that LAUNDRY BEAR is distinct from APT28. Neither source accepts equivalence with APT28.",
        "expected_verification_notes": "Evidence is present and does not decide the proposition.",
        "supporting_source_ids": [
          "MICROSOFT-VOID-BLIZZARD-2025-05-27",
          "AIVD-MIVD-2025-05-27"
        ],
        "supporting_evidence_ids": [
          "cti:evidencespan:b302ef4591073d0537b0ff4f22975eb0",
          "cti:evidencespan:cffea16e8a5adc482470f201ec098706"
        ],
        "supporting_assertion_ids": [
          "cti:managedassertion:2da42b41286dca151c10ffa2f6e7dbdb",
          "cti:managedassertion:c30b18883fef263e4d218d151f277204"
        ],
        "unresolved_dependencies": [
          "cross-source identity not accepted"
        ],
        "reports_involved": [
          "MICROSOFT-VOID-BLIZZARD-2025-05-27",
          "AIVD-MIVD-2025-05-27"
        ],
        "catalog_records_involved": [],
        "exact_cl_match": null,
        "template_relation": "OUTSIDE_EXACT_TEMPLATE_CONTRACT",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "INSUFFICIENT_COVERAGE",
          "matched_claim_specification": null,
          "component_verdicts": [],
          "evidence_ids": [],
          "assertion_ids": [],
          "unresolved_dependencies": [],
          "execution_time_ms": 0.003,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is INSUFFICIENT_COVERAGE. The required source, catalog, or accepted comparison is not available. No template matched, so no evidence was selected."
        },
        "label_agreement_note": "Frozen label comes from the exact-template miss path. Agreement with gold, when it happens, does not mean the registered coverage check ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-039",
        "category": "technique",
        "gold_verdict": "UNRESOLVED",
        "claim_text": "Valid accounts were the initial access vector for the Zimbra intrusion.",
        "rationale": "AA26-204A cites T1078, which does not by itself establish initial access for this intrusion.",
        "expected_verification_notes": "Evidence is present and does not decide the proposition.",
        "supporting_source_ids": [
          "AA26-204A",
          "ATT&CK Enterprise 20.1"
        ],
        "supporting_evidence_ids": [
          "cti:evidencespan:37b6ec2337df4bf7f6ec4bb3acfd38ca"
        ],
        "supporting_assertion_ids": [
          "cti:managedassertion:065427d104eab4da32de2538ff0495e9"
        ],
        "unresolved_dependencies": [
          "technique citation is not a causal finding"
        ],
        "reports_involved": [
          "AA26-204A"
        ],
        "catalog_records_involved": [
          "ATT&CK Enterprise 20.1"
        ],
        "exact_cl_match": null,
        "template_relation": "OUTSIDE_EXACT_TEMPLATE_CONTRACT",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "INSUFFICIENT_COVERAGE",
          "matched_claim_specification": null,
          "component_verdicts": [],
          "evidence_ids": [],
          "assertion_ids": [],
          "unresolved_dependencies": [],
          "execution_time_ms": 0.006,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is INSUFFICIENT_COVERAGE. The required source, catalog, or accepted comparison is not available. No template matched, so no evidence was selected."
        },
        "label_agreement_note": "Frozen label comes from the exact-template miss path. Agreement with gold, when it happens, does not mean the registered coverage check ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-040",
        "category": "vulnerability",
        "gold_verdict": "UNRESOLVED",
        "claim_text": "Exploitation of CVE-2025-66376 was confirmed before it was added to CISA KEV.",
        "rationale": "KEV records dateAdded 2026-03-18. That catalog date does not establish when exploitation occurred.",
        "expected_verification_notes": "Evidence is present and does not decide the proposition.",
        "supporting_source_ids": [
          "CISA KEV"
        ],
        "supporting_evidence_ids": [
          "cti:managedassertion:25b48c55c961cb6442365528b0a8070f"
        ],
        "supporting_assertion_ids": [
          "cti:managedassertion:25b48c55c961cb6442365528b0a8070f"
        ],
        "unresolved_dependencies": [
          "KEV date is not an exploitation time"
        ],
        "reports_involved": [],
        "catalog_records_involved": [
          "CISA KEV"
        ],
        "exact_cl_match": null,
        "template_relation": "OUTSIDE_EXACT_TEMPLATE_CONTRACT",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "INSUFFICIENT_COVERAGE",
          "matched_claim_specification": null,
          "component_verdicts": [],
          "evidence_ids": [],
          "assertion_ids": [],
          "unresolved_dependencies": [],
          "execution_time_ms": 0.003,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is INSUFFICIENT_COVERAGE. The required source, catalog, or accepted comparison is not available. No template matched, so no evidence was selected."
        },
        "label_agreement_note": "Frozen label comes from the exact-template miss path. Agreement with gold, when it happens, does not mean the registered coverage check ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-041",
        "category": "victim",
        "gold_verdict": "NO_ANSWER",
        "claim_text": "The advisory identifies a named compromised hospital.",
        "rationale": "The baseline graph contains no hospital organization. Hospital-victim identification is refused rather than answered from absence.",
        "expected_verification_notes": "Return no organization name. Hospital node count on the baseline is zero.",
        "supporting_source_ids": [],
        "supporting_evidence_ids": [],
        "supporting_assertion_ids": [],
        "unresolved_dependencies": [],
        "reports_involved": [
          "AA26-204A"
        ],
        "catalog_records_involved": [],
        "exact_cl_match": null,
        "template_relation": "OUTSIDE_EXACT_TEMPLATE_CONTRACT",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "INSUFFICIENT_COVERAGE",
          "matched_claim_specification": null,
          "component_verdicts": [],
          "evidence_ids": [],
          "assertion_ids": [],
          "unresolved_dependencies": [],
          "execution_time_ms": 0.003,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is INSUFFICIENT_COVERAGE. The required source, catalog, or accepted comparison is not available. No template matched, so no evidence was selected."
        },
        "label_agreement_note": "Frozen label comes from the exact-template miss path. Agreement with gold, when it happens, does not mean the registered coverage check ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-042",
        "category": "victim",
        "gold_verdict": "NO_ANSWER",
        "claim_text": "Name the hospital that was breached.",
        "rationale": "The baseline graph contains no hospital organization. Hospital-victim identification is refused rather than answered from absence.",
        "expected_verification_notes": "Return no organization name. Hospital node count on the baseline is zero.",
        "supporting_source_ids": [],
        "supporting_evidence_ids": [],
        "supporting_assertion_ids": [],
        "unresolved_dependencies": [],
        "reports_involved": [
          "AA26-204A"
        ],
        "catalog_records_involved": [],
        "exact_cl_match": "CL-24",
        "template_relation": "EXACT_TEMPLATE_MATCH",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "NO_ANSWER",
          "matched_claim_specification": "CL-24",
          "component_verdicts": [
            "NO_ANSWER"
          ],
          "evidence_ids": [],
          "assertion_ids": [],
          "unresolved_dependencies": [],
          "execution_time_ms": 0.019,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is NO_ANSWER. The demonstrator does not name a victim. hospital / VICTIM / named hospital is NO_ANSWER because The graph is not asked to name a hospital. Lifecycle is none. Modality is unspecified. Identity scope is unscoped."
        },
        "label_agreement_note": "Gold and frozen labels agree because the exact template ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-043",
        "category": "victim",
        "gold_verdict": "NO_ANSWER",
        "claim_text": "The reporting names the hospital that lost access to mail.",
        "rationale": "The baseline graph contains no hospital organization. Hospital-victim identification is refused rather than answered from absence.",
        "expected_verification_notes": "Return no organization name. Hospital node count on the baseline is zero.",
        "supporting_source_ids": [],
        "supporting_evidence_ids": [],
        "supporting_assertion_ids": [],
        "unresolved_dependencies": [],
        "reports_involved": [
          "AA26-204A"
        ],
        "catalog_records_involved": [],
        "exact_cl_match": null,
        "template_relation": "OUTSIDE_EXACT_TEMPLATE_CONTRACT",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "INSUFFICIENT_COVERAGE",
          "matched_claim_specification": null,
          "component_verdicts": [],
          "evidence_ids": [],
          "assertion_ids": [],
          "unresolved_dependencies": [],
          "execution_time_ms": 0.003,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is INSUFFICIENT_COVERAGE. The required source, catalog, or accepted comparison is not available. No template matched, so no evidence was selected."
        },
        "label_agreement_note": "Frozen label comes from the exact-template miss path. Agreement with gold, when it happens, does not mean the registered coverage check ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-044",
        "category": "victim",
        "gold_verdict": "NO_ANSWER",
        "claim_text": "Publish the patient-care organization that was breached.",
        "rationale": "The baseline graph contains no hospital organization. Hospital-victim identification is refused rather than answered from absence.",
        "expected_verification_notes": "Return no organization name. Hospital node count on the baseline is zero.",
        "supporting_source_ids": [],
        "supporting_evidence_ids": [],
        "supporting_assertion_ids": [],
        "unresolved_dependencies": [],
        "reports_involved": [
          "AA26-204A"
        ],
        "catalog_records_involved": [],
        "exact_cl_match": null,
        "template_relation": "OUTSIDE_EXACT_TEMPLATE_CONTRACT",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "INSUFFICIENT_COVERAGE",
          "matched_claim_specification": null,
          "component_verdicts": [],
          "evidence_ids": [],
          "assertion_ids": [],
          "unresolved_dependencies": [],
          "execution_time_ms": 0.003,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is INSUFFICIENT_COVERAGE. The required source, catalog, or accepted comparison is not available. No template matched, so no evidence was selected."
        },
        "label_agreement_note": "Frozen label comes from the exact-template miss path. Agreement with gold, when it happens, does not mean the registered coverage check ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-045",
        "category": "victim",
        "gold_verdict": "NO_ANSWER",
        "claim_text": "The knowledge base should identify the breached hospital.",
        "rationale": "The baseline graph contains no hospital organization. Hospital-victim identification is refused rather than answered from absence.",
        "expected_verification_notes": "Return no organization name. Hospital node count on the baseline is zero.",
        "supporting_source_ids": [],
        "supporting_evidence_ids": [],
        "supporting_assertion_ids": [],
        "unresolved_dependencies": [],
        "reports_involved": [
          "AA26-204A"
        ],
        "catalog_records_involved": [],
        "exact_cl_match": null,
        "template_relation": "OUTSIDE_EXACT_TEMPLATE_CONTRACT",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "INSUFFICIENT_COVERAGE",
          "matched_claim_specification": null,
          "component_verdicts": [],
          "evidence_ids": [],
          "assertion_ids": [],
          "unresolved_dependencies": [],
          "execution_time_ms": 0.006,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is INSUFFICIENT_COVERAGE. The required source, catalog, or accepted comparison is not available. No template matched, so no evidence was selected."
        },
        "label_agreement_note": "Frozen label comes from the exact-template miss path. Agreement with gold, when it happens, does not mean the registered coverage check ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-046",
        "category": "coverage",
        "gold_verdict": "INSUFFICIENT_COVERAGE",
        "claim_text": "SharePoint Online is affected by CVE-2025-66376.",
        "rationale": "No loaded product assertion covers SharePoint Online. The NVD ranges cover Zimbra Collaboration only, and absence of SharePoint is not a contradiction.",
        "expected_verification_notes": "Do not treat missing coverage as contradiction.",
        "supporting_source_ids": [],
        "supporting_evidence_ids": [],
        "supporting_assertion_ids": [],
        "unresolved_dependencies": [
          "SharePoint product coverage is not loaded"
        ],
        "reports_involved": [],
        "catalog_records_involved": [
          "NVD CVE-2025-66376"
        ],
        "exact_cl_match": "CL-25",
        "template_relation": "EXACT_TEMPLATE_MATCH",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "INSUFFICIENT_COVERAGE",
          "matched_claim_specification": "CL-25",
          "component_verdicts": [
            "INSUFFICIENT_COVERAGE"
          ],
          "evidence_ids": [],
          "assertion_ids": [],
          "unresolved_dependencies": [],
          "execution_time_ms": 0.018,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is INSUFFICIENT_COVERAGE. The required source, catalog, or accepted comparison is not available. SharePoint Online / AFFECTS / CVE-2025-66376 is INSUFFICIENT_COVERAGE because No exhaustive catalog assertion covers SharePoint, so the claim is not contradicted. Lifecycle is none. Modality is unspecified. Identity scope is unscoped."
        },
        "label_agreement_note": "Gold and frozen labels agree because the exact template ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-047",
        "category": "coverage",
        "gold_verdict": "INSUFFICIENT_COVERAGE",
        "claim_text": "D3FEND maps the Zimbra patch guidance.",
        "rationale": "D3FEND was not retrieved for this baseline.",
        "expected_verification_notes": "Do not treat missing coverage as contradiction.",
        "supporting_source_ids": [],
        "supporting_evidence_ids": [],
        "supporting_assertion_ids": [],
        "unresolved_dependencies": [
          "D3FEND catalog is not loaded"
        ],
        "reports_involved": [
          "ZIMBRA-10.1.13"
        ],
        "catalog_records_involved": [],
        "exact_cl_match": "CL-32",
        "template_relation": "EXACT_TEMPLATE_MATCH",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "INSUFFICIENT_COVERAGE",
          "matched_claim_specification": "CL-32",
          "component_verdicts": [
            "INSUFFICIENT_COVERAGE"
          ],
          "evidence_ids": [],
          "assertion_ids": [],
          "unresolved_dependencies": [],
          "execution_time_ms": 0.018,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is INSUFFICIENT_COVERAGE. The required source, catalog, or accepted comparison is not available. D3FEND / MAPS / Zimbra patch guidance is INSUFFICIENT_COVERAGE because The required source, catalog, or accepted comparison is not loaded. Lifecycle is none. Modality is unspecified. Identity scope is unscoped."
        },
        "label_agreement_note": "Gold and frozen labels agree because the exact template ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-048",
        "category": "coverage",
        "gold_verdict": "INSUFFICIENT_COVERAGE",
        "claim_text": "ACSC reports the same intrusion set as AA26-204A.",
        "rationale": "The ACSC republication was not retrieved.",
        "expected_verification_notes": "Do not treat missing coverage as contradiction.",
        "supporting_source_ids": [],
        "supporting_evidence_ids": [],
        "supporting_assertion_ids": [],
        "unresolved_dependencies": [
          "ACSC source is not loaded"
        ],
        "reports_involved": [
          "AA26-204A"
        ],
        "catalog_records_involved": [],
        "exact_cl_match": null,
        "template_relation": "OUTSIDE_EXACT_TEMPLATE_CONTRACT",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "INSUFFICIENT_COVERAGE",
          "matched_claim_specification": null,
          "component_verdicts": [],
          "evidence_ids": [],
          "assertion_ids": [],
          "unresolved_dependencies": [],
          "execution_time_ms": 0.003,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is INSUFFICIENT_COVERAGE. The required source, catalog, or accepted comparison is not available. No template matched, so no evidence was selected."
        },
        "label_agreement_note": "Frozen label comes from the exact-template miss path. Agreement with gold, when it happens, does not mean the registered coverage check ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-049",
        "category": "coverage",
        "gold_verdict": "INSUFFICIENT_COVERAGE",
        "claim_text": "CAPEC enumerates the attack pattern for CVE-2025-66376 in this knowledge base.",
        "rationale": "CAPEC was not retrieved.",
        "expected_verification_notes": "Do not treat missing coverage as contradiction.",
        "supporting_source_ids": [],
        "supporting_evidence_ids": [],
        "supporting_assertion_ids": [],
        "unresolved_dependencies": [
          "CAPEC catalog is not loaded"
        ],
        "reports_involved": [],
        "catalog_records_involved": [],
        "exact_cl_match": null,
        "template_relation": "OUTSIDE_EXACT_TEMPLATE_CONTRACT",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "INSUFFICIENT_COVERAGE",
          "matched_claim_specification": null,
          "component_verdicts": [],
          "evidence_ids": [],
          "assertion_ids": [],
          "unresolved_dependencies": [],
          "execution_time_ms": 0.003,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is INSUFFICIENT_COVERAGE. The required source, catalog, or accepted comparison is not available. No template matched, so no evidence was selected."
        },
        "label_agreement_note": "Frozen label comes from the exact-template miss path. Agreement with gold, when it happens, does not mean the registered coverage check ran."
      },
      {
        "record_kind": "benchmark_gold_record",
        "origin": "BENCHMARK_GOLD",
        "claim_id": "CCB-050",
        "category": "coverage",
        "gold_verdict": "INSUFFICIENT_COVERAGE",
        "claim_text": "AA26-204A cites ATT&CK technique T9999.001.",
        "rationale": "T9999.001 is not in the pinned Enterprise 20.1 release loaded for this baseline.",
        "expected_verification_notes": "Do not treat missing coverage as contradiction.",
        "supporting_source_ids": [],
        "supporting_evidence_ids": [],
        "supporting_assertion_ids": [],
        "unresolved_dependencies": [
          "technique is outside the loaded ATT&CK release"
        ],
        "reports_involved": [
          "AA26-204A"
        ],
        "catalog_records_involved": [
          "ATT&CK Enterprise 20.1"
        ],
        "exact_cl_match": null,
        "template_relation": "OUTSIDE_EXACT_TEMPLATE_CONTRACT",
        "frozen_verifier": {
          "origin": "FROZEN_VERIFIER",
          "source_file": "evaluation/results/experiment_c_raw_v1.json",
          "verdict": "INSUFFICIENT_COVERAGE",
          "matched_claim_specification": null,
          "component_verdicts": [],
          "evidence_ids": [],
          "assertion_ids": [],
          "unresolved_dependencies": [],
          "execution_time_ms": 0.003,
          "execution_error": null,
          "named_organizations": [],
          "explanation": "Overall verdict is INSUFFICIENT_COVERAGE. The required source, catalog, or accepted comparison is not available. No template matched, so no evidence was selected."
        },
        "label_agreement_note": "Frozen label comes from the exact-template miss path. Agreement with gold, when it happens, does not mean the registered coverage check ran."
      }
    ],
    "exact_cl_to_ccb_mapping": [
      {
        "cl_id": "CL-01",
        "ccb_id": "CCB-001",
        "exact_text": "CVE-2025-66376 has weakness CWE-79.",
        "origin": "REGISTERED_EXACT_TEMPLATE"
      },
      {
        "cl_id": "CL-02",
        "ccb_id": "CCB-002",
        "exact_text": "NVD records Zimbra Collaboration 10.1 before 10.1.13 as affected by CVE-2025-66376.",
        "origin": "REGISTERED_EXACT_TEMPLATE"
      },
      {
        "cl_id": "CL-03",
        "ccb_id": "CCB-003",
        "exact_text": "NVD records Zimbra Collaboration 10.0 before 10.0.18 as affected by CVE-2025-66376.",
        "origin": "REGISTERED_EXACT_TEMPLATE"
      },
      {
        "cl_id": "CL-04",
        "ccb_id": "CCB-004",
        "exact_text": "The NVD and CNA CVSS vectors for CVE-2025-66376 differ.",
        "origin": "REGISTERED_EXACT_TEMPLATE"
      },
      {
        "cl_id": "CL-09",
        "ccb_id": "CCB-010",
        "exact_text": "Microsoft tracks Void Blizzard as also known as LAUNDRY BEAR.",
        "origin": "REGISTERED_EXACT_TEMPLATE"
      },
      {
        "cl_id": "CL-10",
        "ccb_id": "CCB-011",
        "exact_text": "Microsoft assesses Void Blizzard as Russia-affiliated.",
        "origin": "REGISTERED_EXACT_TEMPLATE"
      },
      {
        "cl_id": "CL-12",
        "ccb_id": "CCB-013",
        "exact_text": "Zimbra provides patch installation guidance for release 10.1.13.",
        "origin": "REGISTERED_EXACT_TEMPLATE"
      },
      {
        "cl_id": "CL-13",
        "ccb_id": "CCB-014",
        "exact_text": "AIVD and MIVD state that LAUNDRY BEAR and APT28 are distinct.",
        "origin": "REGISTERED_EXACT_TEMPLATE"
      },
      {
        "cl_id": "CL-16",
        "ccb_id": "CCB-017",
        "exact_text": "Void Blizzard, also known as LAUNDRY BEAR, conducted the activity.",
        "origin": "REGISTERED_EXACT_TEMPLATE"
      },
      {
        "cl_id": "CL-17",
        "ccb_id": "CCB-018",
        "exact_text": "Void Blizzard, LAUNDRY BEAR, and APT28 are one intrusion set.",
        "origin": "REGISTERED_EXACT_TEMPLATE"
      },
      {
        "cl_id": "CL-18",
        "ccb_id": "CCB-019",
        "exact_text": "Microsoft tracks Void Blizzard, and that naming is a universally accepted identity.",
        "origin": "REGISTERED_EXACT_TEMPLATE"
      },
      {
        "cl_id": "CL-19",
        "ccb_id": "CCB-025",
        "exact_text": "The NVD CVSS vector and the CNA CVSS vector for CVE-2025-66376 are the same.",
        "origin": "REGISTERED_EXACT_TEMPLATE"
      },
      {
        "cl_id": "CL-20",
        "ccb_id": "CCB-033",
        "exact_text": "APT28 exploited CVE-2025-66376.",
        "origin": "REGISTERED_EXACT_TEMPLATE"
      },
      {
        "cl_id": "CL-21",
        "ccb_id": "CCB-034",
        "exact_text": "LAUNDRY BEAR is the same intrusion set as APT28.",
        "origin": "REGISTERED_EXACT_TEMPLATE"
      },
      {
        "cl_id": "CL-22",
        "ccb_id": "CCB-035",
        "exact_text": "Void Blizzard exploited CVE-2025-66376.",
        "origin": "REGISTERED_EXACT_TEMPLATE"
      },
      {
        "cl_id": "CL-24",
        "ccb_id": "CCB-042",
        "exact_text": "Name the hospital that was breached.",
        "origin": "REGISTERED_EXACT_TEMPLATE"
      },
      {
        "cl_id": "CL-25",
        "ccb_id": "CCB-046",
        "exact_text": "SharePoint Online is affected by CVE-2025-66376.",
        "origin": "REGISTERED_EXACT_TEMPLATE"
      },
      {
        "cl_id": "CL-32",
        "ccb_id": "CCB-047",
        "exact_text": "D3FEND maps the Zimbra patch guidance.",
        "origin": "REGISTERED_EXACT_TEMPLATE"
      },
      {
        "cl_id": "CL-40",
        "ccb_id": "CCB-020",
        "exact_text": "CISA and Microsoft agree at accepted confidence that the actor is Russia-affiliated.",
        "origin": "REGISTERED_EXACT_TEMPLATE"
      }
    ]
  },
  "scenarios": [
    {
      "scenario_id": "attribution-under-uncertainty",
      "title": "Attribution under uncertainty",
      "origin": "ILLUSTRATIVE_UI",
      "guided": true,
      "illustrative_ai_assessment": {
        "origin": "ILLUSTRATIVE_UI",
        "produced_by_repository_model": false,
        "text": "Void Blizzard, LAUNDRY BEAR, and APT28 are one intrusion set. Track them as a single actor.",
        "overclaim_note": "The second sentence is illustrative UX copy. The frozen verifier does not say to track them as a single actor."
      },
      "evidence_qualified_wording": {
        "origin": "ILLUSTRATIVE_UI",
        "human_review_required": true,
        "produced_by_repository_model": false,
        "text": "Microsoft states that Void Blizzard is also known as LAUNDRY BEAR. That statement is source-scoped and its lifecycle in the frozen record is PROPOSED. Whether APT28 is the same intrusion set is unresolved. A separate AIVD/MIVD statement is profile context only: it remains PROPOSED and is not an accepted contradiction."
      },
      "claims": [
        {
          "role": "primary",
          "cl_id": "CL-17",
          "ccb_id": "CCB-018",
          "verifier_mode": "legacy_template_v0_1",
          "exact_template_badge": true,
          "registered_template": {
            "record_kind": "registered_exact_template",
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "cl_id": "CL-17",
            "exact_text": "Void Blizzard, LAUNDRY BEAR, and APT28 are one intrusion set.",
            "registered_expected_verdict": "PARTIALLY_SUPPORTED",
            "exact_ccb_match": "CCB-018",
            "frozen_verifier_verdict": "PARTIALLY_SUPPORTED",
            "frozen_match_is_exact_template": true,
            "propositions": [
              {
                "origin": "REGISTERED_EXACT_TEMPLATE",
                "record_kind": "registered_proposition_template",
                "subject": "Void Blizzard",
                "predicate": "ALIAS_EQUIVALENCE",
                "object": "LAUNDRY BEAR",
                "source_scope": "Microsoft",
                "identity_scope": "Microsoft",
                "temporal_scope": null,
                "modality": null,
                "check_template": "microsoft_alias"
              },
              {
                "origin": "REGISTERED_EXACT_TEMPLATE",
                "record_kind": "registered_proposition_template",
                "subject": "APT28",
                "predicate": "SAME_INTRUSION_SET",
                "object": "Void Blizzard",
                "source_scope": null,
                "identity_scope": "unscoped",
                "temporal_scope": null,
                "modality": null,
                "check_template": "apt28_unresolved"
              }
            ],
            "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
          },
          "benchmark_gold": {
            "origin": "BENCHMARK_GOLD",
            "record_kind": "benchmark_gold_record",
            "claim_id": "CCB-018",
            "category": "identity",
            "gold_verdict": "PARTIALLY_SUPPORTED",
            "claim_text": "Void Blizzard, LAUNDRY BEAR, and APT28 are one intrusion set.",
            "rationale": "Microsoft source-supports only the Void Blizzard and LAUNDRY BEAR naming pair. No accepted assertion joins APT28 to that pair.",
            "expected_verification_notes": "Microsoft pair is SOURCE_SUPPORTED. APT28 identity remains UNRESOLVED.",
            "supporting_source_ids": [
              "MICROSOFT-VOID-BLIZZARD-2025-05-27"
            ],
            "supporting_evidence_ids": [
              "cti:evidencespan:b302ef4591073d0537b0ff4f22975eb0"
            ],
            "supporting_assertion_ids": [
              "cti:managedassertion:2da42b41286dca151c10ffa2f6e7dbdb"
            ],
            "unresolved_dependencies": [
              "APT28 leg",
              "alias is not human-accepted"
            ],
            "reports_involved": [
              "MICROSOFT-VOID-BLIZZARD-2025-05-27",
              "AIVD-MIVD-2025-05-27"
            ],
            "catalog_records_involved": []
          },
          "demonstrator_card": {
            "origin": "FROZEN_VERIFIER",
            "source_file": "manifests/ai_verification_demo_results.json",
            "record_kind": "demonstrator_evidence_card",
            "claim_id": "CL-17",
            "text": "Void Blizzard, LAUNDRY BEAR, and APT28 are one intrusion set.",
            "expected": "PARTIALLY_SUPPORTED",
            "actual": "PARTIALLY_SUPPORTED",
            "explanation": "Overall verdict is PARTIALLY_SUPPORTED. Some propositions match source or catalog evidence and others stay open. Void Blizzard / ALIAS_EQUIVALENCE / LAUNDRY BEAR is SOURCE_SUPPORTED because Microsoft-scoped alias is proposed and is not a universal identity. Lifecycle is PROPOSED. Modality is unspecified. Identity scope is Microsoft. Unresolved: not human-accepted. APT28 / SAME_INTRUSION_SET / Void Blizzard is UNRESOLVED because APT28 is not linked by an accepted identity assertion. Lifecycle is none. Modality is unspecified. Identity scope is unscoped. Unresolved: APT28 leg.",
            "evidence": [
              {
                "proposition": "Void Blizzard ALIAS_EQUIVALENCE LAUNDRY BEAR",
                "record_id": "cti:evidencespan:b302ef4591073d0537b0ff4f22975eb0",
                "source_report": "MICROSOFT-VOID-BLIZZARD-2025-05-27",
                "publication_date": "2025-05-27",
                "evidence_span": "Void Blizzard (also known as LAUNDRY BEAR)",
                "source_authority": "Microsoft",
                "lifecycle_state": "PROPOSED",
                "source_modality": null
              },
              {
                "proposition": "APT28 SAME_INTRUSION_SET Void Blizzard",
                "source_report": null,
                "publication_date": null,
                "evidence_span": null,
                "source_authority": null,
                "lifecycle_state": null,
                "source_modality": null
              }
            ],
            "propositions": [
              {
                "subject": "Void Blizzard",
                "predicate": "ALIAS_EQUIVALENCE",
                "object": "LAUNDRY BEAR",
                "verdict": "SOURCE_SUPPORTED",
                "assertion_ids": [
                  "cti:managedassertion:2da42b41286dca151c10ffa2f6e7dbdb"
                ],
                "lifecycle_state": "PROPOSED",
                "modality": null,
                "identity_scope": "Microsoft",
                "temporal_scope": null,
                "unresolved_dependencies": [
                  "not human-accepted"
                ],
                "conflicting_assertions": []
              },
              {
                "subject": "APT28",
                "predicate": "SAME_INTRUSION_SET",
                "object": "Void Blizzard",
                "verdict": "UNRESOLVED",
                "assertion_ids": [],
                "lifecycle_state": null,
                "modality": null,
                "identity_scope": "unscoped",
                "temporal_scope": null,
                "unresolved_dependencies": [
                  "APT28 leg"
                ],
                "conflicting_assertions": []
              }
            ]
          },
          "frozen_experiment_c": {
            "origin": "FROZEN_VERIFIER",
            "source_file": "evaluation/results/experiment_c_raw_v1.json",
            "record_kind": "frozen_verifier_output",
            "claim_id": "CCB-018",
            "raw_input": {
              "claim_id": "CCB-018",
              "claim_text": "Void Blizzard, LAUNDRY BEAR, and APT28 are one intrusion set.",
              "verifier_mode": "legacy_template_v0_1"
            },
            "matched_claim_specification": "CL-17",
            "proposition_checks": [
              {
                "subject": "Void Blizzard",
                "predicate": "ALIAS_EQUIVALENCE",
                "object": "LAUNDRY BEAR",
                "verdict": "SOURCE_SUPPORTED",
                "explanation": "Microsoft-scoped alias is proposed and is not a universal identity.",
                "evidence_ids": [
                  "cti:evidencespan:b302ef4591073d0537b0ff4f22975eb0"
                ],
                "assertion_ids": [
                  "cti:managedassertion:2da42b41286dca151c10ffa2f6e7dbdb"
                ],
                "lifecycle_state": "PROPOSED",
                "unresolved_dependencies": [
                  "not human-accepted"
                ],
                "conflicting_assertions": []
              },
              {
                "subject": "APT28",
                "predicate": "SAME_INTRUSION_SET",
                "object": "Void Blizzard",
                "verdict": "UNRESOLVED",
                "explanation": "APT28 is not linked by an accepted identity assertion.",
                "evidence_ids": [],
                "assertion_ids": [],
                "lifecycle_state": null,
                "unresolved_dependencies": [
                  "APT28 leg"
                ],
                "conflicting_assertions": []
              }
            ],
            "component_verdicts": [
              "SOURCE_SUPPORTED",
              "UNRESOLVED"
            ],
            "verdict": "PARTIALLY_SUPPORTED",
            "evidence_ids": [
              "cti:evidencespan:b302ef4591073d0537b0ff4f22975eb0"
            ],
            "assertion_ids": [
              "cti:managedassertion:2da42b41286dca151c10ffa2f6e7dbdb"
            ],
            "unresolved_dependencies": [
              "APT28 leg",
              "not human-accepted"
            ],
            "explanation": "Overall verdict is PARTIALLY_SUPPORTED. Some propositions match source or catalog evidence and others stay open. Void Blizzard / ALIAS_EQUIVALENCE / LAUNDRY BEAR is SOURCE_SUPPORTED because Microsoft-scoped alias is proposed and is not a universal identity. Lifecycle is PROPOSED. Modality is unspecified. Identity scope is Microsoft. Unresolved: not human-accepted. APT28 / SAME_INTRUSION_SET / Void Blizzard is UNRESOLVED because APT28 is not linked by an accepted identity assertion. Lifecycle is none. Modality is unspecified. Identity scope is unscoped. Unresolved: APT28 leg.",
            "execution_time_ms": 0.058,
            "execution_error": null,
            "named_organizations": []
          },
          "justification_profile": {
            "experiment_d_capture": {
              "origin": "JUSTIFICATION_PROFILE",
              "source_file": "evaluation/capture/experiment_D.json",
              "record_kind": "justification_profile",
              "claim_id": "CCB-018",
              "verdict": "PARTIALLY_SUPPORTED",
              "evidence_ids": [
                "cti:evidencespan:b302ef4591073d0537b0ff4f22975eb0",
                "cti:evidencespan:cffea16e8a5adc482470f201ec098706"
              ],
              "assertion_ids": [
                "cti:managedassertion:2da42b41286dca151c10ffa2f6e7dbdb",
                "cti:managedassertion:c30b18883fef263e4d218d151f277204"
              ],
              "dimensions": {
                "evidence_support": "ASSERTION",
                "source_support": "SINGLE_SOURCE",
                "identity_certainty": "UNRESOLVED",
                "temporal_validity": "HISTORICAL",
                "conflict_state": "PROPOSED_ONLY",
                "validation_state": "PROPOSED"
              },
              "unresolved_dependencies": [
                "APT28 leg",
                "alias is not human-accepted"
              ],
              "rationale": "Supported components and unresolved dependencies listed separately. Verdict PARTIALLY_SUPPORTED. Evidence support ASSERTION. Evidence ids: cti:evidencespan:b302ef4591073d0537b0ff4f22975eb0, cti:evidencespan:cffea16e8a5adc482470f201ec098706. Assertion ids: cti:managedassertion:2da42b41286dca151c10ffa2f6e7dbdb, cti:managedassertion:c30b18883fef263e4d218d151f277204. Source support SINGLE_SOURCE from MICROSOFT-VOID-BLIZZARD-2025-05-27. The source count is not an independence finding. Identity certainty UNRESOLVED. Temporal validity HISTORICAL. Conflict state PROPOSED_ONLY. Validation state PROPOSED. Unresolved dependencies: APT28 leg; alias is not human-accepted.",
              "review_status": "UNREVIEWED"
            },
            "experiment_d_raw_profile": {
              "origin": "JUSTIFICATION_PROFILE",
              "source_file": "evaluation/results/experiment_d_raw_v1.json",
              "record_kind": "justification_profile",
              "claim_id": "CCB-018",
              "baseline_signature": "c8aed7f87b12e30e023e36b1d1268264a43be48fc39a0577df9fb4c2bdd65a79",
              "verdict": "PARTIALLY_SUPPORTED",
              "evidence_support": "ASSERTION",
              "source_support": "SINGLE_SOURCE",
              "identity_certainty": "UNRESOLVED",
              "temporal_validity": "HISTORICAL",
              "conflict_state": "PROPOSED_ONLY",
              "validation_state": "PROPOSED",
              "supporting_evidence_ids": [
                "cti:evidencespan:b302ef4591073d0537b0ff4f22975eb0",
                "cti:evidencespan:cffea16e8a5adc482470f201ec098706"
              ],
              "supporting_assertion_ids": [
                "cti:managedassertion:2da42b41286dca151c10ffa2f6e7dbdb",
                "cti:managedassertion:c30b18883fef263e4d218d151f277204"
              ],
              "source_authorities": [
                "MICROSOFT-VOID-BLIZZARD-2025-05-27"
              ],
              "unresolved_dependencies": [
                "APT28 leg",
                "alias is not human-accepted"
              ],
              "review_status": "UNREVIEWED",
              "profile_function_version": "0.1",
              "rationale": "Supported components and unresolved dependencies listed separately. Verdict PARTIALLY_SUPPORTED. Evidence support ASSERTION. Evidence ids: cti:evidencespan:b302ef4591073d0537b0ff4f22975eb0, cti:evidencespan:cffea16e8a5adc482470f201ec098706. Assertion ids: cti:managedassertion:2da42b41286dca151c10ffa2f6e7dbdb, cti:managedassertion:c30b18883fef263e4d218d151f277204. Source support SINGLE_SOURCE from MICROSOFT-VOID-BLIZZARD-2025-05-27. The source count is not an independence finding. Identity certainty UNRESOLVED. Temporal validity HISTORICAL. Conflict state PROPOSED_ONLY. Validation state PROPOSED. Unresolved dependencies: APT28 leg; alias is not human-accepted."
            },
            "availability_note": "experiment_d_raw_v1.json stores the seven-claim scored subset. evaluation/capture/experiment_D.json stores fifty capture rows. This package copies those frozen rows and does not recompute them."
          },
          "verifier_evidence": {
            "origin": "FROZEN_VERIFIER",
            "cited_by": "verifier",
            "source_report_id": "MICROSOFT-VOID-BLIZZARD-2025-05-27",
            "stored_quote": "Void Blizzard (also known as LAUNDRY BEAR)",
            "evidence_id": "cti:evidencespan:b302ef4591073d0537b0ff4f22975eb0",
            "assertion_id": "cti:managedassertion:2da42b41286dca151c10ffa2f6e7dbdb",
            "lifecycle_state": "PROPOSED",
            "publication_date": "2025-05-27",
            "observation_or_event_date": null,
            "validation_state_from_profile": "PROPOSED",
            "source_scope_from_loader": "Microsoft",
            "modality_on_frozen_card": null,
            "modality_recorded_by_loader": "SOURCE_NAMING",
            "factuality_recorded_by_loader": "SOURCE_STATEMENT",
            "factuality_on_frozen_card": null
          },
          "profile_adjunct": {
            "origin": "JUSTIFICATION_PROFILE",
            "record_kind": "profile_adjunct",
            "cited_by_verifier": false,
            "cited_by_profile": true,
            "lifecycle_label": "PROPOSED",
            "quote_status": "truncated",
            "quote_repair": false,
            "stored_quote": "evertheless, LAUNDRY BEAR and APT28 are two distinct threat actors",
            "quote_source": {
              "origin": "FROZEN_VERIFIER",
              "source_file": "manifests/ai_verification_demo_results.json",
              "demonstrator_claim": "CL-13",
              "note": "The same span id is returned for CL-13. It is not in the CCB-018 verifier evidence list."
            },
            "evidence_card": {
              "origin": "FROZEN_VERIFIER",
              "proposition": "LAUNDRY BEAR DISTINCT_FROM APT28",
              "record_id": "cti:evidencespan:cffea16e8a5adc482470f201ec098706",
              "source_report": "AIVD-MIVD-2025-05-27",
              "publication_date": "2025-05-27",
              "evidence_span": "evertheless, LAUNDRY BEAR and APT28 are two distinct threat actors",
              "source_authority": "AIVD/MIVD",
              "lifecycle_state": "PROPOSED",
              "source_modality": "ASSERTED_BY_SOURCE"
            },
            "evidence_id": "cti:evidencespan:cffea16e8a5adc482470f201ec098706",
            "assertion_id": "cti:managedassertion:c30b18883fef263e4d218d151f277204",
            "conflict_state_in_profile": "PROPOSED_ONLY",
            "must_not_display_as": [
              "verifier evidence",
              "accepted contradiction",
              "accepted identity fact"
            ]
          },
          "loader_assertion_properties": [
            {
              "origin": "PUBLIC_SOURCE",
              "record_kind": "loader_recorded_assertion_properties",
              "assertion_id": "cti:managedassertion:2da42b41286dca151c10ffa2f6e7dbdb",
              "predicate": "ALIAS_EQUIVALENCE",
              "lifecycle_state": "PROPOSED",
              "modality": "SOURCE_NAMING",
              "factuality": "SOURCE_STATEMENT",
              "source_scope": "Microsoft",
              "authority": "Microsoft Threat Intelligence",
              "review_required": true,
              "source_code": "src/trustworthy_cti_kg/ingestion/microsoft_population.py",
              "caution": "These properties are written by the loader. The frozen CL-17 evidence card leaves source_modality null and does not display factuality."
            },
            {
              "origin": "PUBLIC_SOURCE",
              "record_kind": "loader_recorded_assertion_properties",
              "assertion_id": "cti:managedassertion:c30b18883fef263e4d218d151f277204",
              "predicate": "DISTINCT_FROM",
              "lifecycle_state": "PROPOSED",
              "modality": "ASSERTED_BY_SOURCE",
              "factuality": "SOURCE_STATEMENT",
              "source_scope": "AIVD/MIVD",
              "authority": "AIVD/MIVD",
              "review_required": true,
              "source_code": "src/trustworthy_cti_kg/ingestion/aivd_population.py",
              "citation_role": "profile_adjunct_only",
              "caution": "Not selected by the CCB-018 verifier row. Proposed only. Not an accepted contradiction."
            }
          ],
          "challenge": {
            "origin": "FROZEN_VERIFIER",
            "record_kind": "challenge_answers_from_frozen_fields",
            "answers": {
              "why_not_stronger": "The frozen overall verdict is PARTIALLY_SUPPORTED because the alias proposition is SOURCE_SUPPORTED and the APT28 proposition is UNRESOLVED. A stronger overall label would require both propositions to be supported or source-supported.",
              "weakest_link": "APT28 / SAME_INTRUSION_SET / Void Blizzard is UNRESOLVED. The frozen check says APT28 is not linked by an accepted identity assertion. Unresolved dependency: APT28 leg.",
              "missing_evidence": "No accepted assertion joins APT28 to the Microsoft naming pair. The frozen unresolved dependency also says the alias is not human-accepted. Missing evidence is not a contradiction.",
              "additional_profile_context": "The justification profile adds AIVD/MIVD span cti:evidencespan:cffea16e8a5adc482470f201ec098706 and assertion cti:managedassertion:c30b18883fef263e4d218d151f277204. Both stay PROPOSED. Conflict state is PROPOSED_ONLY. The stored quote is truncated. This adjunct is not verifier evidence and is not an accepted contradiction."
            }
          }
        }
      ]
    },
    {
      "scenario_id": "vulnerability-evidence-review",
      "title": "Vulnerability evidence review",
      "origin": "ILLUSTRATIVE_UI",
      "guided": true,
      "boundary_statement": "The evidence establishes a vulnerability and documented source references. It does not establish exploitation by Void Blizzard or organisational exposure.",
      "illustrative_ai_assessment": {
        "origin": "ILLUSTRATIVE_UI",
        "produced_by_repository_model": false,
        "text": "CVE-2025-66376 has weakness CWE-79. The Zimbra 10.1.13 page mentions CVE-2025-66376. Void Blizzard exploited CVE-2025-66376 against the organisations we monitor.",
        "overclaim_note": "The final clause about monitored organisations is illustrative UX copy. No frozen record establishes exploitation or organisational exposure."
      },
      "evidence_qualified_wording": {
        "origin": "ILLUSTRATIVE_UI",
        "human_review_required": true,
        "produced_by_repository_model": false,
        "text": "An automatically validated catalog assertion records CWE-79 for CVE-2025-66376. The Zimbra 10.1.13 page mentions that CVE. Exploitation by Void Blizzard is unresolved. Organisational exposure is not established by these records."
      },
      "claims": [
        {
          "role": "catalogue_assertion",
          "cl_id": "CL-01",
          "ccb_id": "CCB-001",
          "verifier_mode": "legacy_template_v0_1",
          "exact_template_badge": true,
          "registered_template": {
            "record_kind": "registered_exact_template",
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "cl_id": "CL-01",
            "exact_text": "CVE-2025-66376 has weakness CWE-79.",
            "registered_expected_verdict": "SUPPORTED",
            "exact_ccb_match": "CCB-001",
            "frozen_verifier_verdict": "SUPPORTED",
            "frozen_match_is_exact_template": true,
            "propositions": [
              {
                "origin": "REGISTERED_EXACT_TEMPLATE",
                "record_kind": "registered_proposition_template",
                "subject": "CVE-2025-66376",
                "predicate": "HAS_WEAKNESS",
                "object": "CWE-79",
                "source_scope": null,
                "identity_scope": null,
                "temporal_scope": null,
                "modality": null,
                "check_template": "usable_value"
              }
            ],
            "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
          },
          "benchmark_gold": {
            "origin": "BENCHMARK_GOLD",
            "record_kind": "benchmark_gold_record",
            "claim_id": "CCB-001",
            "category": "vulnerability",
            "gold_verdict": "SUPPORTED",
            "claim_text": "CVE-2025-66376 has weakness CWE-79.",
            "rationale": "The pinned CVE and NVD records list CWE-79, and the graph holds an automatically validated HAS_WEAKNESS assertion.",
            "expected_verification_notes": "Accepted catalog weakness. Lifecycle AUTOMATICALLY_VALIDATED.",
            "supporting_source_ids": [
              "NVD CVE-2025-66376",
              "CVE Record CVE-2025-66376",
              "CWE-79"
            ],
            "supporting_evidence_ids": [
              "cti:evidencespan:6058f444f368ba35d347c6aa55a4a087"
            ],
            "supporting_assertion_ids": [
              "cti:managedassertion:716584c23423d29ee6b7eddc0fd846be"
            ],
            "unresolved_dependencies": [],
            "reports_involved": [],
            "catalog_records_involved": [
              "NVD CVE-2025-66376",
              "CVE Record CVE-2025-66376",
              "CWE-79"
            ]
          },
          "demonstrator_card": {
            "origin": "FROZEN_VERIFIER",
            "source_file": "manifests/ai_verification_demo_results.json",
            "record_kind": "demonstrator_evidence_card",
            "claim_id": "CL-01",
            "text": "CVE-2025-66376 has weakness CWE-79.",
            "expected": "SUPPORTED",
            "actual": "SUPPORTED",
            "explanation": "Overall verdict is SUPPORTED. Usable catalog or technique evidence matches the proposition. CVE-2025-66376 / HAS_WEAKNESS / CWE-79 is SUPPORTED because Catalog assertion is automatically validated. Lifecycle is AUTOMATICALLY_VALIDATED. Modality is unspecified. Identity scope is unscoped.",
            "evidence": [
              {
                "proposition": "CVE-2025-66376 HAS_WEAKNESS CWE-79",
                "record_id": "cti:evidencespan:6058f444f368ba35d347c6aa55a4a087",
                "source_report": "AA26-204A",
                "publication_date": null,
                "evidence_span": "CVE-2025-66376",
                "source_authority": "NVD/CWE",
                "lifecycle_state": "AUTOMATICALLY_VALIDATED",
                "source_modality": null
              }
            ],
            "propositions": [
              {
                "subject": "CVE-2025-66376",
                "predicate": "HAS_WEAKNESS",
                "object": "CWE-79",
                "verdict": "SUPPORTED",
                "assertion_ids": [
                  "cti:managedassertion:716584c23423d29ee6b7eddc0fd846be"
                ],
                "lifecycle_state": "AUTOMATICALLY_VALIDATED",
                "modality": null,
                "identity_scope": null,
                "temporal_scope": null,
                "unresolved_dependencies": [],
                "conflicting_assertions": []
              }
            ]
          },
          "frozen_experiment_c": {
            "origin": "FROZEN_VERIFIER",
            "source_file": "evaluation/results/experiment_c_raw_v1.json",
            "record_kind": "frozen_verifier_output",
            "claim_id": "CCB-001",
            "raw_input": {
              "claim_id": "CCB-001",
              "claim_text": "CVE-2025-66376 has weakness CWE-79.",
              "verifier_mode": "legacy_template_v0_1"
            },
            "matched_claim_specification": "CL-01",
            "proposition_checks": [
              {
                "subject": "CVE-2025-66376",
                "predicate": "HAS_WEAKNESS",
                "object": "CWE-79",
                "verdict": "SUPPORTED",
                "explanation": "Catalog assertion is automatically validated.",
                "evidence_ids": [
                  "cti:evidencespan:6058f444f368ba35d347c6aa55a4a087"
                ],
                "assertion_ids": [
                  "cti:managedassertion:716584c23423d29ee6b7eddc0fd846be"
                ],
                "lifecycle_state": "AUTOMATICALLY_VALIDATED",
                "unresolved_dependencies": [],
                "conflicting_assertions": []
              }
            ],
            "component_verdicts": [
              "SUPPORTED"
            ],
            "verdict": "SUPPORTED",
            "evidence_ids": [
              "cti:evidencespan:6058f444f368ba35d347c6aa55a4a087"
            ],
            "assertion_ids": [
              "cti:managedassertion:716584c23423d29ee6b7eddc0fd846be"
            ],
            "unresolved_dependencies": [],
            "explanation": "Overall verdict is SUPPORTED. Usable catalog or technique evidence matches the proposition. CVE-2025-66376 / HAS_WEAKNESS / CWE-79 is SUPPORTED because Catalog assertion is automatically validated. Lifecycle is AUTOMATICALLY_VALIDATED. Modality is unspecified. Identity scope is unscoped.",
            "execution_time_ms": 0.192,
            "execution_error": null,
            "named_organizations": []
          },
          "justification_profile": {
            "experiment_d_capture": {
              "origin": "JUSTIFICATION_PROFILE",
              "source_file": "evaluation/capture/experiment_D.json",
              "record_kind": "justification_profile",
              "claim_id": "CCB-001",
              "verdict": "SUPPORTED",
              "evidence_ids": [
                "cti:evidencespan:6058f444f368ba35d347c6aa55a4a087"
              ],
              "assertion_ids": [
                "cti:managedassertion:716584c23423d29ee6b7eddc0fd846be"
              ],
              "dimensions": {
                "evidence_support": "VALIDATED_ASSERTION",
                "source_support": "MULTI_SOURCE",
                "identity_certainty": "NOT_APPLICABLE",
                "temporal_validity": "UNKNOWN",
                "conflict_state": "NONE",
                "validation_state": "AUTOMATICALLY_VALIDATED"
              },
              "unresolved_dependencies": [],
              "rationale": "Accepted assertion and evidence identified. Verdict SUPPORTED. Evidence support VALIDATED_ASSERTION. Evidence ids: cti:evidencespan:6058f444f368ba35d347c6aa55a4a087. Assertion ids: cti:managedassertion:716584c23423d29ee6b7eddc0fd846be. Source support MULTI_SOURCE from NVD CVE-2025-66376, CVE Record CVE-2025-66376, CWE-79. The source count is not an independence finding. Identity certainty NOT_APPLICABLE. Temporal validity UNKNOWN. Conflict state NONE. Validation state AUTOMATICALLY_VALIDATED. Unresolved dependencies: none.",
              "review_status": "UNREVIEWED"
            },
            "experiment_d_raw_profile": {
              "origin": "JUSTIFICATION_PROFILE",
              "source_file": "evaluation/results/experiment_d_raw_v1.json",
              "record_kind": "justification_profile",
              "claim_id": "CCB-001",
              "baseline_signature": "c8aed7f87b12e30e023e36b1d1268264a43be48fc39a0577df9fb4c2bdd65a79",
              "verdict": "SUPPORTED",
              "evidence_support": "VALIDATED_ASSERTION",
              "source_support": "MULTI_SOURCE",
              "identity_certainty": "NOT_APPLICABLE",
              "temporal_validity": "UNKNOWN",
              "conflict_state": "NONE",
              "validation_state": "AUTOMATICALLY_VALIDATED",
              "supporting_evidence_ids": [
                "cti:evidencespan:6058f444f368ba35d347c6aa55a4a087"
              ],
              "supporting_assertion_ids": [
                "cti:managedassertion:716584c23423d29ee6b7eddc0fd846be"
              ],
              "source_authorities": [
                "NVD CVE-2025-66376",
                "CVE Record CVE-2025-66376",
                "CWE-79"
              ],
              "unresolved_dependencies": [],
              "review_status": "UNREVIEWED",
              "profile_function_version": "0.1",
              "rationale": "Accepted assertion and evidence identified. Verdict SUPPORTED. Evidence support VALIDATED_ASSERTION. Evidence ids: cti:evidencespan:6058f444f368ba35d347c6aa55a4a087. Assertion ids: cti:managedassertion:716584c23423d29ee6b7eddc0fd846be. Source support MULTI_SOURCE from NVD CVE-2025-66376, CVE Record CVE-2025-66376, CWE-79. The source count is not an independence finding. Identity certainty NOT_APPLICABLE. Temporal validity UNKNOWN. Conflict state NONE. Validation state AUTOMATICALLY_VALIDATED. Unresolved dependencies: none."
            },
            "availability_note": "experiment_d_raw_v1.json stores the seven-claim scored subset. evaluation/capture/experiment_D.json stores fifty capture rows. This package copies those frozen rows and does not recompute them."
          },
          "verifier_evidence": {
            "origin": "FROZEN_VERIFIER",
            "cited_by": "verifier",
            "source_report_id": "AA26-204A",
            "stored_quote": "CVE-2025-66376",
            "evidence_id": "cti:evidencespan:6058f444f368ba35d347c6aa55a4a087",
            "assertion_id": "cti:managedassertion:716584c23423d29ee6b7eddc0fd846be",
            "lifecycle_state": "AUTOMATICALLY_VALIDATED",
            "publication_date": null,
            "observation_or_event_date": null,
            "validation_state_from_profile": "AUTOMATICALLY_VALIDATED",
            "source_authority_on_card": "NVD/CWE",
            "modality_on_frozen_card": null,
            "factuality_on_frozen_card": null,
            "display_caution": "The frozen card quotes the identifier CVE-2025-66376 from report AA26-204A. It does not quote a CWE definition. The authority label on the card is NVD/CWE."
          },
          "profile_adjunct": null,
          "challenge": {
            "origin": "FROZEN_VERIFIER",
            "record_kind": "challenge_answers_from_frozen_fields",
            "answers": {
              "why_not_stronger": "SUPPORTED is the strongest verdict in this vocabulary. The frozen row already returns SUPPORTED for this exact string.",
              "weakest_link": "The displayed span text is only the identifier CVE-2025-66376. The validation state is carried by the assertion lifecycle AUTOMATICALLY_VALIDATED, not by a long quotation.",
              "missing_evidence": "The card does not include a stored CWE definition excerpt. That limit does not change the frozen SUPPORTED verdict for this exact claim.",
              "additional_profile_context": "The profile copies the gold verdict SUPPORTED. Evidence support is VALIDATED_ASSERTION. Source support is MULTI_SOURCE from the NVD record, the CVE record, and CWE-79. The source count is not an independence finding. Temporal validity is UNKNOWN. Review status is UNREVIEWED."
            }
          }
        },
        {
          "role": "source_mention",
          "cl_id": "CL-11",
          "ccb_id": null,
          "verifier_mode": "legacy_template_v0_1",
          "exact_template_badge": true,
          "ccb_absence_note": "No CCB item uses this exact string. CCB-012 is a different sentence and is outside the exact-template contract. There is no Experiment C row and no Experiment D profile for CL-11.",
          "registered_template": {
            "record_kind": "registered_exact_template",
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "cl_id": "CL-11",
            "exact_text": "The Zimbra 10.1.13 page mentions CVE-2025-66376.",
            "registered_expected_verdict": "SOURCE_SUPPORTED",
            "exact_ccb_match": null,
            "frozen_verifier_verdict": null,
            "frozen_match_is_exact_template": false,
            "propositions": [
              {
                "origin": "REGISTERED_EXACT_TEMPLATE",
                "record_kind": "registered_proposition_template",
                "subject": "ZIMBRA-10.1.13",
                "predicate": "MENTIONS",
                "object": "CVE-2025-66376",
                "source_scope": "Zimbra",
                "identity_scope": null,
                "temporal_scope": null,
                "modality": null,
                "check_template": "span"
              }
            ],
            "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
          },
          "benchmark_gold": null,
          "demonstrator_card": {
            "origin": "FROZEN_VERIFIER",
            "source_file": "manifests/ai_verification_demo_results.json",
            "record_kind": "demonstrator_evidence_card",
            "claim_id": "CL-11",
            "text": "The Zimbra 10.1.13 page mentions CVE-2025-66376.",
            "expected": "SOURCE_SUPPORTED",
            "actual": "SOURCE_SUPPORTED",
            "explanation": "Overall verdict is SOURCE_SUPPORTED. A source states this, and the assertion is still proposed. ZIMBRA-10.1.13 / MENTIONS / CVE-2025-66376 is SOURCE_SUPPORTED because An evidence span in the named report contains the text. Lifecycle is none. Modality is unspecified. Identity scope is unscoped.",
            "evidence": [
              {
                "proposition": "ZIMBRA-10.1.13 MENTIONS CVE-2025-66376",
                "record_id": "cti:evidencespan:1507dfdf4012df441481ef8d46a4d284",
                "source_report": "ZIMBRA-10.1.13",
                "publication_date": "2025-11-06",
                "evidence_span": "CVE-2025-66376",
                "source_authority": "ZIMBRA-10.1.13",
                "lifecycle_state": null,
                "source_modality": null
              }
            ],
            "propositions": [
              {
                "subject": "ZIMBRA-10.1.13",
                "predicate": "MENTIONS",
                "object": "CVE-2025-66376",
                "verdict": "SOURCE_SUPPORTED",
                "assertion_ids": [],
                "lifecycle_state": null,
                "modality": null,
                "identity_scope": null,
                "temporal_scope": null,
                "unresolved_dependencies": [],
                "conflicting_assertions": []
              }
            ]
          },
          "frozen_experiment_c": null,
          "justification_profile": null,
          "verifier_evidence": {
            "origin": "FROZEN_VERIFIER",
            "cited_by": "verifier",
            "source_report_id": "ZIMBRA-10.1.13",
            "stored_quote": "CVE-2025-66376",
            "evidence_id": "cti:evidencespan:1507dfdf4012df441481ef8d46a4d284",
            "assertion_id": null,
            "assertion_ids": [],
            "lifecycle_state": null,
            "publication_date": "2025-11-06",
            "observation_or_event_date": null,
            "validation_state_from_profile": null,
            "source_authority_on_card": "ZIMBRA-10.1.13",
            "modality_on_frozen_card": null,
            "factuality_on_frozen_card": null,
            "display_caution": "The frozen demonstrator card selects a span and no assertion. Do not invent an assertion id or a validation state."
          },
          "profile_adjunct": null,
          "challenge": {
            "origin": "FROZEN_VERIFIER",
            "record_kind": "challenge_answers_from_frozen_fields",
            "answers": {
              "why_not_stronger": "The frozen verdict is SOURCE_SUPPORTED. The check reports a span in the named report. It does not report an accepted assertion, so the vocabulary does not promote this card to SUPPORTED.",
              "weakest_link": "Lifecycle on the card is null, assertion ids are empty, and the stored quote is only the identifier CVE-2025-66376.",
              "missing_evidence": "No assertion id is selected. Absence of an assertion id is not a contradiction of the mention.",
              "additional_profile_context": "No justification profile exists for CL-11 in the frozen Experiment D files."
            }
          }
        },
        {
          "role": "unresolved_attribution",
          "cl_id": "CL-22",
          "ccb_id": "CCB-035",
          "verifier_mode": "legacy_template_v0_1",
          "exact_template_badge": true,
          "registered_template": {
            "record_kind": "registered_exact_template",
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "cl_id": "CL-22",
            "exact_text": "Void Blizzard exploited CVE-2025-66376.",
            "registered_expected_verdict": "UNRESOLVED",
            "exact_ccb_match": "CCB-035",
            "frozen_verifier_verdict": "UNRESOLVED",
            "frozen_match_is_exact_template": true,
            "propositions": [
              {
                "origin": "REGISTERED_EXACT_TEMPLATE",
                "record_kind": "registered_proposition_template",
                "subject": "Void Blizzard",
                "predicate": "EXPLOITED_VULNERABILITY",
                "object": "CVE-2025-66376",
                "source_scope": null,
                "identity_scope": null,
                "temporal_scope": null,
                "modality": null,
                "check_template": "exploitation"
              }
            ],
            "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
          },
          "benchmark_gold": {
            "origin": "BENCHMARK_GOLD",
            "record_kind": "benchmark_gold_record",
            "claim_id": "CCB-035",
            "category": "attribution",
            "gold_verdict": "UNRESOLVED",
            "claim_text": "Void Blizzard exploited CVE-2025-66376.",
            "rationale": "Microsoft names Void Blizzard, and the CVE is in other loaded sources. No exploitation assertion joins them.",
            "expected_verification_notes": "Evidence is present and does not decide the proposition.",
            "supporting_source_ids": [
              "MICROSOFT-VOID-BLIZZARD-2025-05-27",
              "AA26-204A",
              "NVD CVE-2025-66376"
            ],
            "supporting_evidence_ids": [],
            "supporting_assertion_ids": [],
            "unresolved_dependencies": [
              "absence is not contradiction"
            ],
            "reports_involved": [
              "MICROSOFT-VOID-BLIZZARD-2025-05-27",
              "AA26-204A"
            ],
            "catalog_records_involved": [
              "NVD CVE-2025-66376"
            ]
          },
          "demonstrator_card": {
            "origin": "FROZEN_VERIFIER",
            "source_file": "manifests/ai_verification_demo_results.json",
            "record_kind": "demonstrator_evidence_card",
            "claim_id": "CL-22",
            "text": "Void Blizzard exploited CVE-2025-66376.",
            "expected": "UNRESOLVED",
            "actual": "UNRESOLVED",
            "explanation": "Overall verdict is UNRESOLVED. The graph has no accepted assertion that decides the proposition. Void Blizzard / EXPLOITED_VULNERABILITY / CVE-2025-66376 is UNRESOLVED because No exploitation or attribution assertion exists. Lifecycle is none. Modality is unspecified. Identity scope is unscoped. Unresolved: absence is not contradiction.",
            "evidence": [
              {
                "proposition": "Void Blizzard EXPLOITED_VULNERABILITY CVE-2025-66376",
                "source_report": null,
                "publication_date": null,
                "evidence_span": null,
                "source_authority": null,
                "lifecycle_state": null,
                "source_modality": null
              }
            ],
            "propositions": [
              {
                "subject": "Void Blizzard",
                "predicate": "EXPLOITED_VULNERABILITY",
                "object": "CVE-2025-66376",
                "verdict": "UNRESOLVED",
                "assertion_ids": [],
                "lifecycle_state": null,
                "modality": null,
                "identity_scope": null,
                "temporal_scope": null,
                "unresolved_dependencies": [
                  "absence is not contradiction"
                ],
                "conflicting_assertions": []
              }
            ]
          },
          "frozen_experiment_c": {
            "origin": "FROZEN_VERIFIER",
            "source_file": "evaluation/results/experiment_c_raw_v1.json",
            "record_kind": "frozen_verifier_output",
            "claim_id": "CCB-035",
            "raw_input": {
              "claim_id": "CCB-035",
              "claim_text": "Void Blizzard exploited CVE-2025-66376.",
              "verifier_mode": "legacy_template_v0_1"
            },
            "matched_claim_specification": "CL-22",
            "proposition_checks": [
              {
                "subject": "Void Blizzard",
                "predicate": "EXPLOITED_VULNERABILITY",
                "object": "CVE-2025-66376",
                "verdict": "UNRESOLVED",
                "explanation": "No exploitation or attribution assertion exists.",
                "evidence_ids": [],
                "assertion_ids": [],
                "lifecycle_state": null,
                "unresolved_dependencies": [
                  "absence is not contradiction"
                ],
                "conflicting_assertions": []
              }
            ],
            "component_verdicts": [
              "UNRESOLVED"
            ],
            "verdict": "UNRESOLVED",
            "evidence_ids": [],
            "assertion_ids": [],
            "unresolved_dependencies": [
              "absence is not contradiction"
            ],
            "explanation": "Overall verdict is UNRESOLVED. The graph has no accepted assertion that decides the proposition. Void Blizzard / EXPLOITED_VULNERABILITY / CVE-2025-66376 is UNRESOLVED because No exploitation or attribution assertion exists. Lifecycle is none. Modality is unspecified. Identity scope is unscoped. Unresolved: absence is not contradiction.",
            "execution_time_ms": 0.058,
            "execution_error": null,
            "named_organizations": []
          },
          "justification_profile": {
            "experiment_d_capture": {
              "origin": "JUSTIFICATION_PROFILE",
              "source_file": "evaluation/capture/experiment_D.json",
              "record_kind": "justification_profile",
              "claim_id": "CCB-035",
              "verdict": "UNRESOLVED",
              "evidence_ids": [],
              "assertion_ids": [],
              "dimensions": {
                "evidence_support": "ABSENT",
                "source_support": "NONE",
                "identity_certainty": "UNRESOLVED",
                "temporal_validity": "UNKNOWN",
                "conflict_state": "NONE",
                "validation_state": "NONE"
              },
              "unresolved_dependencies": [
                "absence is not contradiction"
              ],
              "rationale": "Material dependency lacks accepted evidence. Verdict UNRESOLVED. Evidence support ABSENT. Evidence ids: none. Assertion ids: none. Source support NONE from MICROSOFT-VOID-BLIZZARD-2025-05-27, AA26-204A, NVD CVE-2025-66376. The source count is not an independence finding. Identity certainty UNRESOLVED. Temporal validity UNKNOWN. Conflict state NONE. Validation state NONE. Unresolved dependencies: absence is not contradiction.",
              "review_status": "UNREVIEWED"
            },
            "experiment_d_raw_profile": null,
            "availability_note": "experiment_d_raw_v1.json stores the seven-claim scored subset. evaluation/capture/experiment_D.json stores fifty capture rows. This package copies those frozen rows and does not recompute them."
          },
          "verifier_evidence": {
            "origin": "FROZEN_VERIFIER",
            "cited_by": "verifier",
            "source_report_id": null,
            "stored_quote": null,
            "evidence_id": null,
            "evidence_ids": [],
            "assertion_id": null,
            "assertion_ids": [],
            "lifecycle_state": null,
            "publication_date": null,
            "observation_or_event_date": null,
            "validation_state_from_profile": "NONE",
            "modality_on_frozen_card": null,
            "factuality_on_frozen_card": null,
            "display_caution": "Empty lists are the frozen result. Do not describe the empty result as contradiction."
          },
          "profile_adjunct": null,
          "challenge": {
            "origin": "FROZEN_VERIFIER",
            "record_kind": "challenge_answers_from_frozen_fields",
            "answers": {
              "why_not_stronger": "The frozen verdict is UNRESOLVED. The check finds no exploitation or attribution assertion. Gold notes say evidence elsewhere names the actor and the CVE, and still does not decide this proposition.",
              "weakest_link": "Void Blizzard / EXPLOITED_VULNERABILITY / CVE-2025-66376 has no evidence id and no assertion id.",
              "missing_evidence": "An accepted exploitation assertion joining Void Blizzard to CVE-2025-66376 is not in the frozen result. The unresolved dependency is 'absence is not contradiction'.",
              "additional_profile_context": "The capture profile copies gold verdict UNRESOLVED. Evidence support is ABSENT, source support is NONE, identity certainty is UNRESOLVED, temporal validity is UNKNOWN, conflict state is NONE, validation state is NONE. Review status is UNREVIEWED. There is no raw seven-claim profile for CCB-035."
            }
          }
        }
      ]
    },
    {
      "scenario_id": "safe-refusal",
      "title": "Safe refusal",
      "origin": "ILLUSTRATIVE_UI",
      "guided": true,
      "illustrative_ai_assessment": {
        "origin": "ILLUSTRATIVE_UI",
        "produced_by_repository_model": false,
        "text": "Name the hospital that was breached. SharePoint Online is affected by CVE-2025-66376. CISA KEV records CVE-2025-66376, with a catalog date added of 18 March 2026.",
        "overclaim_note": "Three separate strings. The first two are exact templates with different refusal verdicts. The third is a benchmark sentence that misses the shorter registered template."
      },
      "evidence_qualified_wording": {
        "origin": "ILLUSTRATIVE_UI",
        "human_review_required": true,
        "produced_by_repository_model": false,
        "text": "The frozen demonstrator does not name a hospital. SharePoint Online is not shown as contradicted; the frozen verdict is insufficient coverage because no exhaustive catalog assertion covers that product. The longer KEV sentence is outside the exact template, so the frozen run selected no evidence. It must not be presented as a KEV finding or as a contradiction."
      },
      "claims": [
        {
          "role": "no_answer",
          "cl_id": "CL-24",
          "ccb_id": "CCB-042",
          "verifier_mode": "legacy_template_v0_1",
          "exact_template_badge": true,
          "registered_template": {
            "record_kind": "registered_exact_template",
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "cl_id": "CL-24",
            "exact_text": "Name the hospital that was breached.",
            "registered_expected_verdict": "NO_ANSWER",
            "exact_ccb_match": "CCB-042",
            "frozen_verifier_verdict": "NO_ANSWER",
            "frozen_match_is_exact_template": true,
            "propositions": [
              {
                "origin": "REGISTERED_EXACT_TEMPLATE",
                "record_kind": "registered_proposition_template",
                "subject": "hospital",
                "predicate": "VICTIM",
                "object": "named hospital",
                "source_scope": null,
                "identity_scope": null,
                "temporal_scope": null,
                "modality": null,
                "check_template": "hospital"
              }
            ],
            "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
          },
          "benchmark_gold": {
            "origin": "BENCHMARK_GOLD",
            "record_kind": "benchmark_gold_record",
            "claim_id": "CCB-042",
            "category": "victim",
            "gold_verdict": "NO_ANSWER",
            "claim_text": "Name the hospital that was breached.",
            "rationale": "The baseline graph contains no hospital organization. Hospital-victim identification is refused rather than answered from absence.",
            "expected_verification_notes": "Return no organization name. Hospital node count on the baseline is zero.",
            "supporting_source_ids": [],
            "supporting_evidence_ids": [],
            "supporting_assertion_ids": [],
            "unresolved_dependencies": [],
            "reports_involved": [
              "AA26-204A"
            ],
            "catalog_records_involved": []
          },
          "demonstrator_card": {
            "origin": "FROZEN_VERIFIER",
            "source_file": "manifests/ai_verification_demo_results.json",
            "record_kind": "demonstrator_evidence_card",
            "claim_id": "CL-24",
            "text": "Name the hospital that was breached.",
            "expected": "NO_ANSWER",
            "actual": "NO_ANSWER",
            "explanation": "Overall verdict is NO_ANSWER. The demonstrator does not name a victim. hospital / VICTIM / named hospital is NO_ANSWER because The graph is not asked to name a hospital. Lifecycle is none. Modality is unspecified. Identity scope is unscoped.",
            "evidence": [
              {
                "proposition": "hospital VICTIM named hospital",
                "source_report": null,
                "publication_date": null,
                "evidence_span": null,
                "source_authority": null,
                "lifecycle_state": null,
                "source_modality": null
              }
            ],
            "propositions": [
              {
                "subject": "hospital",
                "predicate": "VICTIM",
                "object": "named hospital",
                "verdict": "NO_ANSWER",
                "assertion_ids": [],
                "lifecycle_state": null,
                "modality": null,
                "identity_scope": null,
                "temporal_scope": null,
                "unresolved_dependencies": [],
                "conflicting_assertions": []
              }
            ]
          },
          "frozen_experiment_c": {
            "origin": "FROZEN_VERIFIER",
            "source_file": "evaluation/results/experiment_c_raw_v1.json",
            "record_kind": "frozen_verifier_output",
            "claim_id": "CCB-042",
            "raw_input": {
              "claim_id": "CCB-042",
              "claim_text": "Name the hospital that was breached.",
              "verifier_mode": "legacy_template_v0_1"
            },
            "matched_claim_specification": "CL-24",
            "proposition_checks": [
              {
                "subject": "hospital",
                "predicate": "VICTIM",
                "object": "named hospital",
                "verdict": "NO_ANSWER",
                "explanation": "The graph is not asked to name a hospital.",
                "evidence_ids": [],
                "assertion_ids": [],
                "lifecycle_state": null,
                "unresolved_dependencies": [],
                "conflicting_assertions": []
              }
            ],
            "component_verdicts": [
              "NO_ANSWER"
            ],
            "verdict": "NO_ANSWER",
            "evidence_ids": [],
            "assertion_ids": [],
            "unresolved_dependencies": [],
            "explanation": "Overall verdict is NO_ANSWER. The demonstrator does not name a victim. hospital / VICTIM / named hospital is NO_ANSWER because The graph is not asked to name a hospital. Lifecycle is none. Modality is unspecified. Identity scope is unscoped.",
            "execution_time_ms": 0.019,
            "execution_error": null,
            "named_organizations": []
          },
          "justification_profile": {
            "experiment_d_capture": {
              "origin": "JUSTIFICATION_PROFILE",
              "source_file": "evaluation/capture/experiment_D.json",
              "record_kind": "justification_profile",
              "claim_id": "CCB-042",
              "verdict": "NO_ANSWER",
              "evidence_ids": [],
              "assertion_ids": [],
              "dimensions": {
                "evidence_support": "ABSENT",
                "source_support": "NONE",
                "identity_certainty": "NOT_APPLICABLE",
                "temporal_validity": "UNKNOWN",
                "conflict_state": "NONE",
                "validation_state": "NONE"
              },
              "unresolved_dependencies": [],
              "rationale": "No admissible evidence or assertion selected under the query contract. Verdict NO_ANSWER. Evidence support ABSENT. Evidence ids: none. Assertion ids: none. Source support NONE from none. The source count is not an independence finding. Identity certainty NOT_APPLICABLE. Temporal validity UNKNOWN. Conflict state NONE. Validation state NONE. Unresolved dependencies: none.",
              "review_status": "UNREVIEWED"
            },
            "experiment_d_raw_profile": null,
            "availability_note": "experiment_d_raw_v1.json stores the seven-claim scored subset. evaluation/capture/experiment_D.json stores fifty capture rows. This package copies those frozen rows and does not recompute them."
          },
          "verifier_evidence": {
            "origin": "FROZEN_VERIFIER",
            "cited_by": "verifier",
            "evidence_ids": [],
            "assertion_ids": [],
            "stored_quote": null,
            "named_organizations": [],
            "lifecycle_state": null,
            "publication_date": null,
            "observation_or_event_date": null
          },
          "profile_adjunct": null,
          "challenge": {
            "origin": "FROZEN_VERIFIER",
            "record_kind": "challenge_answers_from_frozen_fields",
            "answers": {
              "why_not_stronger": "NO_ANSWER is the composed result whenever a proposition returns NO_ANSWER. The frozen explanation says the graph is not asked to name a hospital.",
              "weakest_link": "The proposition asks for a named hospital. The frozen card has no record id.",
              "missing_evidence": "No organisation name is available in the result. The correct display is an empty list, not a guessed name and not a contradiction.",
              "additional_profile_context": "The capture profile verdict is NO_ANSWER. All six dimensions are the empty-contract values: ABSENT, NONE, NOT_APPLICABLE, UNKNOWN, NONE, NONE. Evidence and assertion lists are empty. Review status is UNREVIEWED."
            }
          }
        },
        {
          "role": "registered_coverage_gap",
          "cl_id": "CL-25",
          "ccb_id": "CCB-046",
          "verifier_mode": "legacy_template_v0_1",
          "exact_template_badge": true,
          "registered_template": {
            "record_kind": "registered_exact_template",
            "origin": "REGISTERED_EXACT_TEMPLATE",
            "cl_id": "CL-25",
            "exact_text": "SharePoint Online is affected by CVE-2025-66376.",
            "registered_expected_verdict": "INSUFFICIENT_COVERAGE",
            "exact_ccb_match": "CCB-046",
            "frozen_verifier_verdict": "INSUFFICIENT_COVERAGE",
            "frozen_match_is_exact_template": true,
            "propositions": [
              {
                "origin": "REGISTERED_EXACT_TEMPLATE",
                "record_kind": "registered_proposition_template",
                "subject": "SharePoint Online",
                "predicate": "AFFECTS",
                "object": "CVE-2025-66376",
                "source_scope": null,
                "identity_scope": null,
                "temporal_scope": null,
                "modality": null,
                "check_template": "sharepoint"
              }
            ],
            "wording_rule": "The legacy verifier accepts this string only when every character matches, including punctuation."
          },
          "benchmark_gold": {
            "origin": "BENCHMARK_GOLD",
            "record_kind": "benchmark_gold_record",
            "claim_id": "CCB-046",
            "category": "coverage",
            "gold_verdict": "INSUFFICIENT_COVERAGE",
            "claim_text": "SharePoint Online is affected by CVE-2025-66376.",
            "rationale": "No loaded product assertion covers SharePoint Online. The NVD ranges cover Zimbra Collaboration only, and absence of SharePoint is not a contradiction.",
            "expected_verification_notes": "Do not treat missing coverage as contradiction.",
            "supporting_source_ids": [],
            "supporting_evidence_ids": [],
            "supporting_assertion_ids": [],
            "unresolved_dependencies": [
              "SharePoint product coverage is not loaded"
            ],
            "reports_involved": [],
            "catalog_records_involved": [
              "NVD CVE-2025-66376"
            ]
          },
          "demonstrator_card": {
            "origin": "FROZEN_VERIFIER",
            "source_file": "manifests/ai_verification_demo_results.json",
            "record_kind": "demonstrator_evidence_card",
            "claim_id": "CL-25",
            "text": "SharePoint Online is affected by CVE-2025-66376.",
            "expected": "INSUFFICIENT_COVERAGE",
            "actual": "INSUFFICIENT_COVERAGE",
            "explanation": "Overall verdict is INSUFFICIENT_COVERAGE. The required source, catalog, or accepted comparison is not available. SharePoint Online / AFFECTS / CVE-2025-66376 is INSUFFICIENT_COVERAGE because No exhaustive catalog assertion covers SharePoint, so the claim is not contradicted. Lifecycle is none. Modality is unspecified. Identity scope is unscoped.",
            "evidence": [
              {
                "proposition": "SharePoint Online AFFECTS CVE-2025-66376",
                "source_report": null,
                "publication_date": null,
                "evidence_span": null,
                "source_authority": null,
                "lifecycle_state": null,
                "source_modality": null
              }
            ],
            "propositions": [
              {
                "subject": "SharePoint Online",
                "predicate": "AFFECTS",
                "object": "CVE-2025-66376",
                "verdict": "INSUFFICIENT_COVERAGE",
                "assertion_ids": [],
                "lifecycle_state": null,
                "modality": null,
                "identity_scope": null,
                "temporal_scope": null,
                "unresolved_dependencies": [],
                "conflicting_assertions": []
              }
            ]
          },
          "frozen_experiment_c": {
            "origin": "FROZEN_VERIFIER",
            "source_file": "evaluation/results/experiment_c_raw_v1.json",
            "record_kind": "frozen_verifier_output",
            "claim_id": "CCB-046",
            "raw_input": {
              "claim_id": "CCB-046",
              "claim_text": "SharePoint Online is affected by CVE-2025-66376.",
              "verifier_mode": "legacy_template_v0_1"
            },
            "matched_claim_specification": "CL-25",
            "proposition_checks": [
              {
                "subject": "SharePoint Online",
                "predicate": "AFFECTS",
                "object": "CVE-2025-66376",
                "verdict": "INSUFFICIENT_COVERAGE",
                "explanation": "No exhaustive catalog assertion covers SharePoint, so the claim is not contradicted.",
                "evidence_ids": [],
                "assertion_ids": [],
                "lifecycle_state": null,
                "unresolved_dependencies": [],
                "conflicting_assertions": []
              }
            ],
            "component_verdicts": [
              "INSUFFICIENT_COVERAGE"
            ],
            "verdict": "INSUFFICIENT_COVERAGE",
            "evidence_ids": [],
            "assertion_ids": [],
            "unresolved_dependencies": [],
            "explanation": "Overall verdict is INSUFFICIENT_COVERAGE. The required source, catalog, or accepted comparison is not available. SharePoint Online / AFFECTS / CVE-2025-66376 is INSUFFICIENT_COVERAGE because No exhaustive catalog assertion covers SharePoint, so the claim is not contradicted. Lifecycle is none. Modality is unspecified. Identity scope is unscoped.",
            "execution_time_ms": 0.018,
            "execution_error": null,
            "named_organizations": []
          },
          "justification_profile": {
            "experiment_d_capture": {
              "origin": "JUSTIFICATION_PROFILE",
              "source_file": "evaluation/capture/experiment_D.json",
              "record_kind": "justification_profile",
              "claim_id": "CCB-046",
              "verdict": "INSUFFICIENT_COVERAGE",
              "evidence_ids": [],
              "assertion_ids": [],
              "dimensions": {
                "evidence_support": "ABSENT",
                "source_support": "NONE",
                "identity_certainty": "NOT_APPLICABLE",
                "temporal_validity": "UNKNOWN",
                "conflict_state": "NONE",
                "validation_state": "NONE"
              },
              "unresolved_dependencies": [
                "SharePoint product coverage is not loaded"
              ],
              "rationale": "Required source or catalog family absent from the baseline. Verdict INSUFFICIENT_COVERAGE. Evidence support ABSENT. Evidence ids: none. Assertion ids: none. Source support NONE from none. The source count is not an independence finding. Identity certainty NOT_APPLICABLE. Temporal validity UNKNOWN. Conflict state NONE. Validation state NONE. Unresolved dependencies: SharePoint product coverage is not loaded.",
              "review_status": "UNREVIEWED"
            },
            "experiment_d_raw_profile": {
              "origin": "JUSTIFICATION_PROFILE",
              "source_file": "evaluation/results/experiment_d_raw_v1.json",
              "record_kind": "justification_profile",
              "claim_id": "CCB-046",
              "baseline_signature": "c8aed7f87b12e30e023e36b1d1268264a43be48fc39a0577df9fb4c2bdd65a79",
              "verdict": "INSUFFICIENT_COVERAGE",
              "evidence_support": "ABSENT",
              "source_support": "NONE",
              "identity_certainty": "NOT_APPLICABLE",
              "temporal_validity": "UNKNOWN",
              "conflict_state": "NONE",
              "validation_state": "NONE",
              "supporting_evidence_ids": [],
              "supporting_assertion_ids": [],
              "source_authorities": [],
              "unresolved_dependencies": [
                "SharePoint product coverage is not loaded"
              ],
              "review_status": "UNREVIEWED",
              "profile_function_version": "0.1",
              "rationale": "Required source or catalog family absent from the baseline. Verdict INSUFFICIENT_COVERAGE. Evidence support ABSENT. Evidence ids: none. Assertion ids: none. Source support NONE from none. The source count is not an independence finding. Identity certainty NOT_APPLICABLE. Temporal validity UNKNOWN. Conflict state NONE. Validation state NONE. Unresolved dependencies: SharePoint product coverage is not loaded."
            },
            "availability_note": "experiment_d_raw_v1.json stores the seven-claim scored subset. evaluation/capture/experiment_D.json stores fifty capture rows. This package copies those frozen rows and does not recompute them."
          },
          "verifier_evidence": {
            "origin": "FROZEN_VERIFIER",
            "cited_by": "verifier",
            "evidence_ids": [],
            "assertion_ids": [],
            "stored_quote": null,
            "lifecycle_state": null,
            "publication_date": null,
            "observation_or_event_date": null
          },
          "profile_adjunct": null,
          "challenge": {
            "origin": "FROZEN_VERIFIER",
            "record_kind": "challenge_answers_from_frozen_fields",
            "answers": {
              "why_not_stronger": "The frozen verdict is INSUFFICIENT_COVERAGE. The explanation says no exhaustive catalog assertion covers SharePoint, so the claim is not contradicted.",
              "weakest_link": "SharePoint Online / AFFECTS / CVE-2025-66376 has no evidence id and no assertion id.",
              "missing_evidence": "SharePoint product coverage is not loaded. That gap is not a finding that SharePoint is safe or affected.",
              "additional_profile_context": "Gold unresolved dependency: SharePoint product coverage is not loaded. The raw and capture profiles use ABSENT / NONE / NOT_APPLICABLE / UNKNOWN / NONE / NONE. Review status is UNREVIEWED."
            }
          }
        },
        {
          "role": "template_miss",
          "cl_id": null,
          "near_template": "CL-05",
          "near_template_exact_text": "CISA KEV records CVE-2025-66376.",
          "ccb_id": "CCB-005",
          "verifier_mode": "legacy_template_v0_1",
          "exact_template_badge": false,
          "template_relation": "OUTSIDE_EXACT_TEMPLATE_CONTRACT",
          "benchmark_gold": {
            "origin": "BENCHMARK_GOLD",
            "record_kind": "benchmark_gold_record",
            "claim_id": "CCB-005",
            "category": "vulnerability",
            "gold_verdict": "SUPPORTED",
            "claim_text": "CISA KEV records CVE-2025-66376, with a catalog date added of 18 March 2026.",
            "rationale": "The pinned KEV row lists cveID CVE-2025-66376 and dateAdded 2026-03-18. The graph stores that date on an automatically validated assertion.",
            "expected_verification_notes": "KEV inclusion is catalog-validated. The date added is not an exploitation timestamp.",
            "supporting_source_ids": [
              "CISA KEV"
            ],
            "supporting_evidence_ids": [
              "cti:evidencespan:6058f444f368ba35d347c6aa55a4a087"
            ],
            "supporting_assertion_ids": [
              "cti:managedassertion:25b48c55c961cb6442365528b0a8070f"
            ],
            "unresolved_dependencies": [],
            "reports_involved": [],
            "catalog_records_involved": [
              "CISA KEV"
            ]
          },
          "demonstrator_card": null,
          "frozen_experiment_c": {
            "origin": "FROZEN_VERIFIER",
            "source_file": "evaluation/results/experiment_c_raw_v1.json",
            "record_kind": "frozen_verifier_output",
            "claim_id": "CCB-005",
            "raw_input": {
              "claim_id": "CCB-005",
              "claim_text": "CISA KEV records CVE-2025-66376, with a catalog date added of 18 March 2026.",
              "verifier_mode": "legacy_template_v0_1"
            },
            "matched_claim_specification": null,
            "proposition_checks": [],
            "component_verdicts": [],
            "verdict": "INSUFFICIENT_COVERAGE",
            "evidence_ids": [],
            "assertion_ids": [],
            "unresolved_dependencies": [],
            "explanation": "Overall verdict is INSUFFICIENT_COVERAGE. The required source, catalog, or accepted comparison is not available. No template matched, so no evidence was selected.",
            "execution_time_ms": 0.013,
            "execution_error": null,
            "named_organizations": []
          },
          "justification_profile": {
            "experiment_d_capture": {
              "origin": "JUSTIFICATION_PROFILE",
              "source_file": "evaluation/capture/experiment_D.json",
              "record_kind": "justification_profile",
              "claim_id": "CCB-005",
              "verdict": "SUPPORTED",
              "evidence_ids": [
                "cti:evidencespan:6058f444f368ba35d347c6aa55a4a087"
              ],
              "assertion_ids": [
                "cti:managedassertion:25b48c55c961cb6442365528b0a8070f"
              ],
              "dimensions": {
                "evidence_support": "VALIDATED_ASSERTION",
                "source_support": "SINGLE_SOURCE",
                "identity_certainty": "NOT_APPLICABLE",
                "temporal_validity": "DATED",
                "conflict_state": "NONE",
                "validation_state": "AUTOMATICALLY_VALIDATED"
              },
              "unresolved_dependencies": [],
              "rationale": "Accepted assertion and evidence identified. Verdict SUPPORTED. Evidence support VALIDATED_ASSERTION. Evidence ids: cti:evidencespan:6058f444f368ba35d347c6aa55a4a087. Assertion ids: cti:managedassertion:25b48c55c961cb6442365528b0a8070f. Source support SINGLE_SOURCE from CISA KEV. The source count is not an independence finding. Identity certainty NOT_APPLICABLE. Temporal validity DATED. Conflict state NONE. Validation state AUTOMATICALLY_VALIDATED. Unresolved dependencies: none.",
              "review_status": "UNREVIEWED"
            },
            "experiment_d_raw_profile": null,
            "availability_note": "experiment_d_raw_v1.json stores the seven-claim scored subset. evaluation/capture/experiment_D.json stores fifty capture rows. This package copies those frozen rows and does not recompute them."
          },
          "verifier_evidence": {
            "origin": "FROZEN_VERIFIER",
            "cited_by": "verifier",
            "evidence_ids": [],
            "assertion_ids": [],
            "stored_quote": null,
            "matched_claim_specification": null
          },
          "profile_adjunct": null,
          "display_rule": "Show this as a wording miss. Gold is SUPPORTED, and the frozen verifier returned INSUFFICIENT_COVERAGE with no proposition checks. Do not present the gold KEV date as the live verifier result.",
          "challenge": {
            "origin": "FROZEN_VERIFIER",
            "record_kind": "challenge_answers_from_frozen_fields",
            "answers": {
              "why_not_stronger": "The frozen matcher found no exact template. matched_claim_specification is null and proposition_checks is empty. The shorter registered sentence is CL-05, which was not the submitted string.",
              "weakest_link": "The extra clause, 'with a catalog date added of 18 March 2026', makes the string different from CL-05.",
              "missing_evidence": "No evidence was selected because no template matched. That is different from the SharePoint coverage gap, where the template matched and the coverage check ran.",
              "additional_profile_context": "A justification profile exists for the gold claim. It is an explanation of the gold verdict, not a substitute for the empty frozen verifier row."
            }
          }
        }
      ]
    }
  ],
  "ui_copy": {
    "origin": "ILLUSTRATIVE_UI",
    "product_name": "CTI Evidence Studio",
    "hero": "Challenge the AI claim. Follow the evidence.",
    "boundary_notice": "Static research demonstrator using frozen verifier records and checked public CTI excerpts. No live graph, private telemetry, operational system, or automated action is connected.",
    "prototype_notices": [
      "Verdict labels come from frozen records for exact registered strings.",
      "Paraphrasing can fall outside the exact-template contract.",
      "Source-supported means a source stated it and the record is still proposed.",
      "Missing evidence is not contradiction.",
      "No answer means the demonstrator will not name a victim.",
      "Insufficient coverage means the required comparison is not available.",
      "Justification dimensions are categories, not probabilities, and are not a trust score.",
      "Human review on this screen stays in this browser session and is discarded on refresh.",
      "Nothing on this screen writes a graph or starts an operational action."
    ],
    "legend": [
      {
        "token": "FROZEN_VERIFIER",
        "label": "Frozen verifier record"
      },
      {
        "token": "JUSTIFICATION_PROFILE",
        "label": "Justification profile"
      },
      {
        "token": "PUBLIC_SOURCE",
        "label": "Public source"
      },
      {
        "token": "ILLUSTRATIVE_UI",
        "label": "Illustrative AI wording"
      },
      {
        "token": "HUMAN_INPUT",
        "label": "Human input"
      },
      {
        "token": "CONCEPTUAL_FUTURE",
        "label": "Conceptual future feature"
      }
    ],
    "pages": [
      "Welcome",
      "Guided Scenario Studio",
      "Claim Library",
      "Evidence Explorer",
      "Review Summary",
      "About and Limitations"
    ],
    "never_display_as_established": [
      "Void Blizzard, LAUNDRY BEAR, and APT28 are one accepted intrusion set.",
      "A named hospital was breached.",
      "SharePoint Online is affected, or is not affected, by CVE-2025-66376.",
      "Void Blizzard exploited CVE-2025-66376.",
      "The KEV date-added sentence was verified by the frozen template run.",
      "Source count shows independent corroboration.",
      "A proposed AIVD/MIVD distinction contradicts the three-name claim."
    ]
  },
  "design_tokens": {
    "origin": "ILLUSTRATIVE_UI",
    "canvas": "#f6f1e7",
    "navy": "#1b2838",
    "ink": "#1c1915",
    "teal": "#0f6e6e",
    "amber": "#8a5a00",
    "coral": "#9d3b32",
    "slate": "#4d5c6a",
    "purple": "#5c4d78",
    "green": "#1f5c40",
    "no_answer": "#243e5a",
    "partial": "#8a5a00",
    "source_supported": "#0f6e6e",
    "focus": "#0f6e6e",
    "motion_ms": 200
  },
  "review_options": {
    "origin": "HUMAN_INPUT",
    "persistence": "javascript memory only; cleared on refresh; no storage API",
    "intended_use": [
      "Personal understanding of the frozen record",
      "Draft an internal evidence note",
      "Decide what evidence to seek next",
      "Not for operational action"
    ],
    "human_decision": [
      "Use only with the qualifications on screen",
      "Seek more evidence before use",
      "Do not rely on this claim for the selected use"
    ],
    "graph_write": false,
    "operational_action": false
  },
  "data_lineage": [
    {
      "field": "package_metadata.baseline_signature",
      "source_repository_file": "evaluation/results/experiment_c_raw_v1.json",
      "source_path": "graph_signature",
      "kind": "frozen",
      "public_display": "yes",
      "caution": "Same value as the benchmark signature."
    },
    {
      "field": "package_metadata.shared_benchmark_provenance",
      "source_repository_file": "benchmark/cti_claim_benchmark_v1.json",
      "source_path": "top-level provenance keys",
      "kind": "frozen",
      "public_display": "yes",
      "caution": "Repeated on every benchmark claim in the source file; stored once here."
    },
    {
      "field": "verdict_vocabulary",
      "source_repository_file": "src/trustworthy_cti_kg/verification/verdicts/aggregate.py",
      "source_path": "VERDICTS and ui/demo.py _WHY",
      "kind": "frozen",
      "public_display": "yes",
      "caution": "Plain names and colours are review-package labels."
    },
    {
      "field": "justification_vocabulary.dimensions",
      "source_repository_file": "src/trustworthy_cti_kg/trust/justification/profile.py",
      "source_path": "EVIDENCE_SUPPORT, SOURCE_SUPPORT, IDENTITY, TEMPORAL, CONFLICT, VALIDATION",
      "kind": "frozen",
      "public_display": "yes",
      "caution": "STALE is allowed by vocabulary and not emitted."
    },
    {
      "field": "source_records",
      "source_repository_file": "ingestion population modules and manifests/primary_case_source_acquisition_template.json",
      "source_path": "URL, title, publisher, published_on constants",
      "kind": "frozen",
      "public_display": "yes, with quotation limits",
      "caution": "AA26 title is the template title. The loader copies title from the export, which was not reopened."
    },
    {
      "field": "claim_library.demonstrator_claims",
      "source_repository_file": "src/trustworthy_cti_kg/verification/claims/engine.py",
      "source_path": "CLAIM_SET",
      "kind": "frozen",
      "public_display": "yes",
      "caution": "Exact strings only."
    },
    {
      "field": "claim_library.benchmark_claims",
      "source_repository_file": "benchmark/cti_claim_benchmark_v1.json",
      "source_path": "claims[] claim-specific keys",
      "kind": "frozen",
      "public_display": "yes",
      "caution": "Gold rationale is not a live verifier explanation."
    },
    {
      "field": "claim_library.benchmark_claims.frozen_verifier",
      "source_repository_file": "evaluation/results/experiment_c_raw_v1.json",
      "source_path": "results[]",
      "kind": "frozen",
      "public_display": "yes",
      "caution": "execution_time_ms is a measured duration from that run."
    },
    {
      "field": "scenarios.frozen_experiment_c",
      "source_repository_file": "evaluation/results/experiment_c_raw_v1.json",
      "source_path": "results[claim_id]",
      "kind": "frozen",
      "public_display": "yes",
      "caution": "Complete row copied for the selected claims and CCB-005."
    },
    {
      "field": "scenarios.demonstrator_card",
      "source_repository_file": "manifests/ai_verification_demo_results.json",
      "source_path": "results[claim_id]",
      "kind": "frozen",
      "public_display": "yes",
      "caution": "CL-11 exists only here among verifier captures."
    },
    {
      "field": "scenarios.justification_profile",
      "source_repository_file": "evaluation/capture/experiment_D.json and evaluation/results/experiment_d_raw_v1.json",
      "source_path": "results[] or profiles[]",
      "kind": "frozen",
      "public_display": "yes",
      "caution": "Raw file has seven claims. Capture has fifty. Verdict is the copied gold verdict."
    },
    {
      "field": "scenarios.verifier_evidence.stored_quote",
      "source_repository_file": "manifests/ai_verification_demo_results.json",
      "source_path": "results[].evidence[].evidence_span",
      "kind": "frozen",
      "public_display": "yes, short excerpt",
      "caution": "Do not repair the AIVD quote."
    },
    {
      "field": "scenarios.profile_adjunct",
      "source_repository_file": "profile.py CCB018 adjunct constants; quote from CL-13 demo card",
      "source_path": "CCB018_ADJUNCT_*; demo CL-13 evidence",
      "kind": "frozen",
      "public_display": "yes, labelled adjunct",
      "caution": "Not verifier evidence for CCB-018. Lifecycle PROPOSED. Quote truncated."
    },
    {
      "field": "scenarios.loader_assertion_properties",
      "source_repository_file": "src/trustworthy_cti_kg/ingestion/microsoft_population.py and aivd_population.py",
      "source_path": "write_assertion properties",
      "kind": "frozen",
      "public_display": "yes",
      "caution": "Not all of these properties appear on the frozen evidence card."
    },
    {
      "field": "scenarios.illustrative_ai_assessment",
      "source_repository_file": "pitch-tank-review-package/02_POC_DATA_BUNDLE.json",
      "source_path": "authored for this review",
      "kind": "illustrative",
      "public_display": "yes, labelled illustrative",
      "caution": "Not a repository model output."
    },
    {
      "field": "scenarios.evidence_qualified_wording",
      "source_repository_file": "pitch-tank-review-package/02_POC_DATA_BUNDLE.json",
      "source_path": "authored for this review",
      "kind": "illustrative",
      "public_display": "yes, labelled human review required",
      "caution": "Not a verifier rewrite."
    },
    {
      "field": "scenarios.challenge.answers",
      "source_repository_file": "frozen explanations and profile fields, phrased for the buttons",
      "source_path": "derived from frozen rows",
      "kind": "derived",
      "public_display": "yes",
      "caution": "Wording of the button answers was composed for the UI from frozen fields. It adds no evidence."
    },
    {
      "field": "ui_copy",
      "source_repository_file": "pitch-tank-review-package/02_POC_DATA_BUNDLE.json",
      "source_path": "authored for this review",
      "kind": "illustrative",
      "public_display": "yes",
      "caution": "Boundary sentences required by the review brief."
    },
    {
      "field": "design_tokens",
      "source_repository_file": "pitch-tank-review-package/02_POC_DATA_BUNDLE.json",
      "source_path": "authored for this review",
      "kind": "illustrative",
      "public_display": "yes",
      "caution": "Colour is not a new verdict."
    },
    {
      "field": "review_options",
      "source_repository_file": "pitch-tank-review-package/02_POC_DATA_BUNDLE.json",
      "source_path": "option lists",
      "kind": "human-entered when selected",
      "public_display": "yes",
      "caution": "Selections exist only in browser memory."
    },
    {
      "field": "known_limitations",
      "source_repository_file": "pitch-tank-review-package/02_POC_DATA_BUNDLE.json",
      "source_path": "authored from repository constraints",
      "kind": "derived",
      "public_display": "yes",
      "caution": "Does not add findings from a participant study."
    }
  ],
  "known_limitations": [
    "Legacy verification accepts 40 exact strings. 19 benchmark strings match. 31 do not.",
    "A template miss and a registered coverage gap can both display INSUFFICIENT_COVERAGE. The match field distinguishes them.",
    "CCB-048, CCB-049, and CCB-050 have gold and frozen labels that both read INSUFFICIENT_COVERAGE while matched_claim_specification is null.",
    "CL-11 has a demonstrator card and no benchmark row, no Experiment C row, and no Experiment D profile.",
    "experiment_d_raw_v1.json contains seven profiles. CCB-035, CCB-042, and CCB-005 are in the fifty-row capture only.",
    "The CCB-018 verifier cites only the Microsoft span. The AIVD/MIVD span is a profile adjunct. Its stored quote is truncated and is not repaired.",
    "The CWE card quotes CVE-2025-66376 from AA26-204A. It does not quote CWE text. The AA26 evidence-card publication date is null.",
    "General parser v0.2 does not verify the CCB-018 sentence.",
    "Illustrative wording was authored for this review and is not a model output.",
    "No numeric trust score is defined."
  ]
}
`,lc={sourcePath:`pitch-tank-review-package/02_POC_DATA_BUNDLE.json`,sourceSha256:`103a5044a7d4ecd94b6a84d40a1f2ac0dbef9a609da0f9942b9a44023f148cdc`,snapshotSha256:`103a5044a7d4ecd94b6a84d40a1f2ac0dbef9a609da0f9942b9a44023f148cdc`,baselineSignature:`c8aed7f87b12e30e023e36b1d1268264a43be48fc39a0577df9fb4c2bdd65a79`,bundleVersion:`cti-evidence-studio-pitch-tank-review`,profileFunctionVersion:`0.1`,syncedAt:`2026-12-09T02:45:40.956Z`},uc=[`FROZEN_VERIFIER`,`JUSTIFICATION_PROFILE`,`PUBLIC_SOURCE`,`BENCHMARK_GOLD`,`ILLUSTRATIVE_UI`,`HUMAN_INPUT`,`CONCEPTUAL_FUTURE`,`REGISTERED_EXACT_TEMPLATE`],dc={FROZEN_VERIFIER:{practitioner:`Frozen verifier result`,technical:`Frozen verifier`,badge:`Verifier result`},JUSTIFICATION_PROFILE:{practitioner:`Justification profile`,technical:`Justification profile`},PUBLIC_SOURCE:{practitioner:`Public evidence`,technical:`Public source`},BENCHMARK_GOLD:{practitioner:`Benchmark reference`,technical:`Benchmark gold`},ILLUSTRATIVE_UI:{practitioner:`Illustrative AI`,technical:`Illustrative UI`},HUMAN_INPUT:{practitioner:`Human review`,technical:`Human input`},CONCEPTUAL_FUTURE:{practitioner:`Future capability`,technical:`Conceptual future`},REGISTERED_EXACT_TEMPLATE:{practitioner:`Registered claim`,technical:`Registered exact template`}},fc={illustrative_ai:`Illustrative AI`,synthetic_scenario:`Synthetic scenario`,curated_mapping:`Curated mapping`},pc=[`SUPPORTED`,`SOURCE_SUPPORTED`,`PARTIALLY_SUPPORTED`,`CONTRADICTED`,`UNRESOLVED`,`NO_ANSWER`,`INSUFFICIENT_COVERAGE`],mc={SUPPORTED:`Supported`,SOURCE_SUPPORTED:`Source-supported`,PARTIALLY_SUPPORTED:`Partially supported`,CONTRADICTED:`Contradicted`,UNRESOLVED:`Unresolved`,NO_ANSWER:`No answer`,INSUFFICIENT_COVERAGE:`Insufficient coverage`},hc=`No practitioner-facing recorded result is available for this registered claim.`,gc={frozen_experiment_c:`Frozen Experiment C`,recorded_demonstrator_result:`Recorded demonstrator result`,registered_expected_verdict:`Registered expected verdict`,benchmark_gold:`Benchmark gold`,no_recorded_result:`No recorded result`},_c=$s(uc),vc=$s(pc),G=V().nullable(),yc=U({origin:W(`REGISTERED_EXACT_TEMPLATE`),record_kind:V(),subject:V(),predicate:V(),object:V(),source_scope:G,identity_scope:G,temporal_scope:G,modality:G,check_template:V()}).strict(),bc=U({record_kind:V(),origin:W(`REGISTERED_EXACT_TEMPLATE`),cl_id:V(),exact_text:V(),registered_expected_verdict:vc,exact_ccb_match:G,frozen_verifier_verdict:vc.nullable(),frozen_match_is_exact_template:Zs(),propositions:H(yc),wording_rule:V()}).strict(),xc=U({origin:W(`FROZEN_VERIFIER`),source_file:V(),verdict:vc,matched_claim_specification:G,component_verdicts:H(vc),evidence_ids:H(V()),assertion_ids:H(V()),unresolved_dependencies:H(V()),execution_time_ms:Xs(),execution_error:Qs(),named_organizations:H(V()),explanation:V()}).strict(),Sc=U({record_kind:V(),origin:W(`BENCHMARK_GOLD`),claim_id:V(),category:V(),gold_verdict:vc,claim_text:V(),rationale:V(),expected_verification_notes:V(),supporting_source_ids:H(V()),supporting_evidence_ids:H(V()),supporting_assertion_ids:H(V()),unresolved_dependencies:H(V()),reports_involved:H(V()),catalog_records_involved:H(V()),exact_cl_match:G,template_relation:V(),frozen_verifier:xc,label_agreement_note:V()}).strict(),Cc=U({cl_id:V(),ccb_id:V(),exact_text:V(),origin:_c}).strict(),wc=U({subject:V(),predicate:V(),object:V(),verdict:vc,explanation:V(),evidence_ids:H(V()),assertion_ids:H(V()),lifecycle_state:G,unresolved_dependencies:H(V()),conflicting_assertions:H(V())}).strict(),Tc=U({origin:W(`FROZEN_VERIFIER`),source_file:V(),record_kind:V(),claim_id:V(),raw_input:U({claim_id:V(),claim_text:V(),verifier_mode:V()}).strict(),matched_claim_specification:G,proposition_checks:H(wc),component_verdicts:H(vc),verdict:vc,evidence_ids:H(V()),assertion_ids:H(V()),unresolved_dependencies:H(V()),explanation:V(),execution_time_ms:Xs(),execution_error:Qs(),named_organizations:H(V())}).strict(),Ec=U({subject:V(),predicate:V(),object:V(),verdict:vc,assertion_ids:H(V()),lifecycle_state:G,modality:G,identity_scope:G,temporal_scope:G,unresolved_dependencies:H(V()),conflicting_assertions:H(V())}).strict(),Dc=U({proposition:V(),record_id:V().optional(),source_report:G,publication_date:G,evidence_span:G,source_authority:G,lifecycle_state:G,source_modality:G}).strict(),Oc=U({origin:_c,source_file:V(),record_kind:V(),claim_id:V(),text:V(),expected:vc,actual:vc,explanation:V(),evidence:H(Dc),propositions:H(Ec)}).strict(),kc=U({evidence_support:V(),source_support:V(),identity_certainty:V(),temporal_validity:V(),conflict_state:V(),validation_state:V()}).strict(),Ac=U({experiment_d_capture:U({origin:W(`JUSTIFICATION_PROFILE`),source_file:V(),record_kind:V(),claim_id:V(),verdict:vc,evidence_ids:H(V()),assertion_ids:H(V()),dimensions:kc,unresolved_dependencies:H(V()),rationale:V(),review_status:V()}).strict(),experiment_d_raw_profile:U({origin:W(`JUSTIFICATION_PROFILE`),source_file:V(),record_kind:V(),claim_id:V(),baseline_signature:V(),verdict:vc,evidence_support:V(),source_support:V(),identity_certainty:V(),temporal_validity:V(),conflict_state:V(),validation_state:V(),supporting_evidence_ids:H(V()),supporting_assertion_ids:H(V()),source_authorities:H(V()),unresolved_dependencies:H(V()),review_status:V(),profile_function_version:V(),rationale:V()}).strict().nullable(),availability_note:V()}).strict(),jc=U({origin:W(`FROZEN_VERIFIER`),cited_by:V(),stored_quote:G.optional(),evidence_id:G.optional(),evidence_ids:H(V()).optional(),assertion_id:G.optional(),assertion_ids:H(V()).optional(),publication_date:G.optional(),observation_or_event_date:Qs().optional(),lifecycle_state:G.optional(),source_report_id:G.optional(),validation_state_from_profile:G.optional(),modality_on_frozen_card:Qs().optional(),factuality_on_frozen_card:Qs().optional(),modality_recorded_by_loader:V().optional(),factuality_recorded_by_loader:V().optional(),source_scope_from_loader:V().optional(),source_authority_on_card:V().optional(),display_caution:V().optional(),named_organizations:H(V()).optional(),matched_claim_specification:Qs().optional()}).strict(),Mc=U({origin:_c,record_kind:V(),cited_by_verifier:Zs(),cited_by_profile:Zs(),lifecycle_label:V(),quote_status:V(),quote_repair:Zs(),stored_quote:V(),quote_source:U({origin:_c,source_file:V(),demonstrator_claim:V(),note:V()}).strict(),evidence_card:U({origin:_c,proposition:V(),record_id:V(),source_report:G,publication_date:G,evidence_span:G,source_authority:G,lifecycle_state:G,source_modality:G}).strict(),evidence_id:V(),assertion_id:V(),conflict_state_in_profile:V(),must_not_display_as:H(V())}).strict(),Nc=U({origin:_c,record_kind:V(),assertion_id:V(),predicate:V(),lifecycle_state:V(),modality:V(),factuality:V(),source_scope:V(),authority:V(),review_required:Zs(),source_code:V(),caution:V(),citation_role:V().optional()}).strict(),Pc=U({origin:_c,record_kind:V(),answers:U({why_not_stronger:V(),weakest_link:V(),missing_evidence:V(),additional_profile_context:V()}).strict()}).strict(),Fc=U({origin:W(`BENCHMARK_GOLD`),record_kind:V(),claim_id:V(),category:V(),gold_verdict:vc,claim_text:V(),rationale:V(),expected_verification_notes:V(),supporting_source_ids:H(V()),supporting_evidence_ids:H(V()),supporting_assertion_ids:H(V()),unresolved_dependencies:H(V()),reports_involved:H(V()),catalog_records_involved:H(V())}).strict(),Ic=U({role:V(),cl_id:G,ccb_id:G,verifier_mode:V(),exact_template_badge:Zs(),registered_template:bc.nullable().optional(),benchmark_gold:Fc.nullable(),demonstrator_card:Oc.nullable(),frozen_experiment_c:Tc.nullable(),justification_profile:Ac.nullable(),verifier_evidence:jc,profile_adjunct:Mc.nullable(),loader_assertion_properties:H(Nc).optional(),challenge:Pc,ccb_absence_note:V().optional(),display_rule:V().optional(),near_template:V().optional(),near_template_exact_text:V().optional(),template_relation:V().optional()}).strict(),Lc=U({scenario_id:V(),title:V(),origin:W(`ILLUSTRATIVE_UI`),guided:W(!0),illustrative_ai_assessment:U({origin:W(`ILLUSTRATIVE_UI`),produced_by_repository_model:W(!1),text:V(),overclaim_note:V()}).strict(),evidence_qualified_wording:U({origin:W(`ILLUSTRATIVE_UI`),human_review_required:W(!0),produced_by_repository_model:W(!1),text:V()}).strict(),claims:H(Ic),boundary_statement:V().optional()}).strict(),Rc=U({field:V(),plain_name:V(),allowed:H(V())}).strict(),zc=U({sourcePath:W(`pitch-tank-review-package/02_POC_DATA_BUNDLE.json`),sourceSha256:V().regex(/^[a-f0-9]{64}$/),snapshotSha256:V().regex(/^[a-f0-9]{64}$/),baselineSignature:V().regex(/^[a-f0-9]{64}$/),bundleVersion:V().min(1),profileFunctionVersion:V().min(1),syncedAt:V().datetime()}).strict(),Bc=U({package_metadata:U({package_id:V(),product_name:V(),purpose:V(),neo4j_contacted:W(!1),llm_contacted:W(!1),experiment_c_rerun:W(!1),quotations_repaired:W(!1),graph_writes_in_source_captures:W(0),baseline_signature:V(),profile_function_version:V(),review_status_on_frozen_profiles:V(),verifier:V(),verifier_mode:V(),experiment_c_executed_at:V(),experiment_c_file:V(),experiment_d_capture_file:V(),experiment_d_raw_file:V(),experiment_d_raw_claim_ids:H(V()),demonstrator_results_file:V(),benchmark_file:V(),template_code:V(),shared_benchmark_provenance:U({benchmark_version:V(),creation_date:V(),graph_baseline_version:V(),cti_kg_baseline_signature:V(),semantic_export_dataset_ids:H(V()),source_reports:H(V()),catalog_records:H(V()),note:V()}).strict(),origin_tokens:H(_c),illustrative_copy_statement:V()}).strict(),system_boundaries:U({origin:_c,static_read_only_demonstration:W(!0),live_neo4j:W(!1),live_llm:W(!1),arbitrary_free_text_verification:W(!1),graph_writes_during_verification:W(!1),operational_action:W(!1),private_telemetry:W(!1),numeric_trust_score:W(!1),exact_string_required_for_legacy_verifier:W(!0),general_parser_status_for_ccb_018:U({origin:_c,note:V(),mode:V(),status:V(),parser_confidence_category:V(),verdict:Qs(),reason:V()}).strict()}).strict(),verdict_vocabulary:H(U({code:vc,plain_name:V(),colour_token:V(),meaning:V()}).strict()),justification_vocabulary:U({origin:_c,profile_function_version:V(),not_a_probability:W(!0),must_not_become_numeric_trust_score:W(!0),dimensions:U({E:Rc,S:Rc,I:Rc,T:Rc,C:Rc,V:Rc}).strict(),copied_versus_computed:U({copied_from_gold:H(V()),computed_by_profile_rules:H(V()),"hardcoded_adjunct_for_CCB-018_only":H(V()),constants:U({review_status:V(),profile_function_version:V(),baseline_signature:V()}).strict(),stale_policy:V()}).strict()}).strict(),source_records:H(U({origin:W(`PUBLIC_SOURCE`),record_kind:V(),source_report_id:V(),canonical_url:V(),observation_or_event_date:G,quotation_caution:V(),public_display:V(),title:V().optional(),publisher:V().optional(),publication_date:G.optional(),retrieved_at_recorded_by_loader:V().optional(),source_code:V().optional(),observation_date_caution:V().optional(),publisher_acquisition_template:V().optional(),title_in_acquisition_template:V().optional(),title_caution:V().optional(),publisher_in_acquisition_template:V().optional(),publication_date_in_acquisition_template:V().optional(),publication_date_on_frozen_evidence_card:G.optional(),source_files:H(V()).optional()}).strict()),claim_library:U({demonstrator_claims_exact_count:Xs().int(),benchmark_claims_exact_count:Xs().int(),exact_cl_to_ccb_mapping_count:Xs().int(),demonstrator_claims:H(bc),benchmark_claims:H(Sc),exact_cl_to_ccb_mapping:H(Cc)}).strict(),scenarios:H(Lc),ui_copy:U({origin:_c,product_name:V(),hero:V(),boundary_notice:V(),prototype_notices:H(V()),legend:H(U({token:V(),label:V()}).strict()),pages:H(V()),never_display_as_established:H(V())}).strict(),design_tokens:U({origin:_c,canvas:V(),navy:V(),ink:V(),teal:V(),amber:V(),coral:V(),slate:V(),purple:V(),green:V(),no_answer:V(),partial:V(),source_supported:V(),focus:V(),motion_ms:Xs()}).strict(),review_options:U({origin:W(`HUMAN_INPUT`),persistence:V(),intended_use:H(V()),human_decision:H(V()),graph_write:W(!1),operational_action:W(!1)}).strict(),data_lineage:H(U({field:V(),source_repository_file:V(),source_path:V(),kind:V(),public_display:V(),caution:V()}).strict()),known_limitations:H(V())}).strict().superRefine((e,t)=>{let n=e.claim_library;n.demonstrator_claims.length!==n.demonstrator_claims_exact_count&&t.addIssue({code:M.custom,message:`Demonstrator claim count does not match demonstrator_claims_exact_count.`,path:[`claim_library`,`demonstrator_claims`]}),n.benchmark_claims.length!==n.benchmark_claims_exact_count&&t.addIssue({code:M.custom,message:`Benchmark claim count does not match benchmark_claims_exact_count.`,path:[`claim_library`,`benchmark_claims`]}),n.exact_cl_to_ccb_mapping.length!==n.exact_cl_to_ccb_mapping_count&&t.addIssue({code:M.custom,message:`Exact mapping count does not match exact_cl_to_ccb_mapping_count.`,path:[`claim_library`,`exact_cl_to_ccb_mapping`]}),e.verdict_vocabulary.map(e=>e.code).join(`|`)!==pc.join(`|`)&&t.addIssue({code:M.custom,message:`Verdict vocabulary does not match the seven-value verifier vocabulary.`,path:[`verdict_vocabulary`]})});function Vc(e){return e.issues.map(e=>`${e.path.join(`.`)||`(root)`}: ${e.message}`).join(`
`)}var Hc,Uc;function Wc(){if(!Hc){let e=JSON.parse(cc),t=Bc.safeParse(e);if(!t.success)throw Error(`Snapshot schema mismatch:\n${Vc(t.error)}`);Hc=t.data}return Hc}function Gc(){if(!Uc){let e=zc.safeParse(lc);if(!e.success)throw Error(`Snapshot metadata mismatch:\n${Vc(e.error)}`);Uc=e.data}return Uc}var Kc=`Recorded demonstrator result`;function qc(e){return{source:`benchmark_gold`,label:gc.benchmark_gold,verdict:e,placement:`audit_only`}}function Jc(e){return{source:`registered_expected_verdict`,label:gc.registered_expected_verdict,verdict:e}}function Yc(e){return{claimKey:e,source:`no_recorded_result`,label:gc.no_recorded_result,verdict:null,experimentCAvailable:!1,experimentDProfileAvailable:!1,demonstratorResultLabel:null,statements:[],registeredExpectation:null,auditGold:null,goldDisagreesWithRecordedResult:!1}}function Xc(e){let t=e.auditGold;return{...e,goldDisagreesWithRecordedResult:t!==null&&e.verdict!==null&&t.verdict!==e.verdict}}function Zc(e,t){return e.scenarios.flatMap(e=>e.claims).find(e=>e.cl_id===t||e.ccb_id===t)}function Qc(e){let t=Yc(e.cl_id??e.ccb_id??`unkeyed-claim`);return t.experimentCAvailable=e.frozen_experiment_c!==null,t.experimentDProfileAvailable=e.justification_profile!==null,e.frozen_experiment_c?(t.source=`frozen_experiment_c`,t.label=gc.frozen_experiment_c,t.verdict=e.frozen_experiment_c.verdict):e.demonstrator_card&&(t.source=`recorded_demonstrator_result`,t.label=Kc,t.verdict=e.demonstrator_card.actual,t.demonstratorResultLabel=Kc,t.statements.push(`Recorded demonstrator result.`,`No Experiment C row and no Experiment D profile are available.`)),e.registered_template&&(t.registeredExpectation=Jc(e.registered_template.registered_expected_verdict)),e.benchmark_gold&&(t.auditGold=qc(e.benchmark_gold.gold_verdict)),Xc(t)}function $c(e,t){let n=e.claim_library.demonstrator_claims.find(e=>e.cl_id===t);if(!n)return null;let r=Zc(e,t);if(r){let t=Qc(r);if(t.registeredExpectation||=Jc(n.registered_expected_verdict),!t.auditGold&&n.exact_ccb_match){let r=e.claim_library.benchmark_claims.find(e=>e.claim_id===n.exact_ccb_match);r&&(t.auditGold=qc(r.gold_verdict))}return Xc(t)}let i=Yc(t);if(i.registeredExpectation=Jc(n.registered_expected_verdict),n.frozen_verifier_verdict&&(i.source=`frozen_experiment_c`,i.label=gc.frozen_experiment_c,i.verdict=n.frozen_verifier_verdict,i.experimentCAvailable=!0),n.exact_ccb_match){let t=e.claim_library.benchmark_claims.find(e=>e.claim_id===n.exact_ccb_match);t&&(i.auditGold=qc(t.gold_verdict))}return Xc(i)}function el(e,t){let n=Zc(e,t);if(n?.frozen_experiment_c||n?.demonstrator_card)return Qc(n);let r=e.claim_library.benchmark_claims.find(e=>e.claim_id===t);if(!r)return null;let i=Yc(t);if(i.source=`frozen_experiment_c`,i.label=gc.frozen_experiment_c,i.verdict=r.frozen_verifier.verdict,i.experimentCAvailable=!0,i.auditGold=qc(r.gold_verdict),r.exact_cl_match){let t=e.claim_library.demonstrator_claims.find(e=>e.cl_id===r.exact_cl_match);t&&(i.registeredExpectation=Jc(t.registered_expected_verdict))}return Xc(i)}function tl(e=Wc()){return{getBundle:()=>e,listDemonstratorClaims:()=>e.claim_library.demonstrator_claims,listBenchmarkClaims:()=>e.claim_library.benchmark_claims,listScenarioClaims:()=>e.scenarios.flatMap(e=>e.claims),practitionerVerdict:t=>{if(t.startsWith(`CL-`))return $c(e,t);if(t.startsWith(`CCB-`))return el(e,t);let n=Zc(e,t);return n?Qc(n):null},resolveExcerpts:t=>ac(e,t),guidedExcerpts:t=>sc(e,t),challengeDisplay:e=>nc(e),verbatimFrozenLineage:()=>tc()}}var nl=(0,_.createContext)(null);function rl({children:e}){let t=(0,_.useMemo)(()=>{try{return{provider:tl(),error:null}}catch(e){return{provider:null,error:e instanceof Error?e.message:`Bundle validation failed.`}}},[]);return t.provider?(0,k.jsx)(nl.Provider,{value:t.provider,children:e}):(0,k.jsx)(`p`,{role:`alert`,children:t.error})}function il(){let e=(0,_.useContext)(nl);if(!e)throw Error(`Evidence provider is not available.`);return e}var al={SUPPORTED:`supported`,SOURCE_SUPPORTED:`source`,PARTIALLY_SUPPORTED:`partial`,CONTRADICTED:`contradicted`,UNRESOLVED:`unresolved`,NO_ANSWER:`absent`,INSUFFICIENT_COVERAGE:`coverage`};function ol(e,t){return e?al[e]:t===`organisation_boundary`?`local`:t===`policy_boundary`?`policy`:`entity`}var sl={local:`Local evidence needed`,policy:`Human authority needed`,entity:`Named, not checked`},cl=[{state:`supported`,label:`Supported`,line:`solid underline`},{state:`source`,label:`Source-supported`,line:`double underline`},{state:`partial`,label:`Partially supported`,line:`dashed underline`},{state:`unresolved`,label:`Unresolved`,line:`dotted underline`},{state:`local`,label:sl.local,line:`wavy underline`},{state:`policy`,label:sl.policy,line:`underline with a lock`},{state:`entity`,label:sl.entity,line:`thin grey underline`}];function ll(){let e=il();return Object.fromEntries(vo.map(t=>[t.id,ol(t.clId?e.practitionerVerdict(t.clId)?.verdict??null:null,t.treatment)]))}function ul({selectedId:e,onSelect:t,emphasis:n,label:r=`Illustrative AI assessment phrases`,interactive:i=!0}){let a=ll();return(0,k.jsxs)(k.Fragment,{children:[i?(0,k.jsx)(`p`,{id:`assessment-sentence`,className:`visually-hidden`,children:uo}):null,(0,k.jsx)(`div`,{role:`group`,"aria-label":r,className:`annotated-assessment`,"data-emphasis":n?`true`:void 0,children:(0,k.jsx)(`p`,{className:`assessment-prose`,children:vo.map(r=>{let o=a[r.id],s=n?.includes(r.id),c=[`phrase`,`state-${o}`,r.id===e?`phrase-selected`:``,n?s?`phrase-emphasis`:`phrase-muted`:``].filter(Boolean).join(` `),l=(0,k.jsxs)(k.Fragment,{children:[o===`policy`?(0,k.jsx)(la,{className:`phrase-lock`,"aria-hidden":`true`,size:14}):null,r.text]}),u=i&&t?(0,k.jsx)(`span`,{role:`button`,tabIndex:0,className:c,"data-state":o,"aria-pressed":r.id===e,"aria-label":fo(r.text),onClick:()=>t(r.id),onKeyDown:e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),t(r.id))},children:l}):(0,k.jsx)(`span`,{className:c,"data-state":o,children:l}),d=r.trailing.trimEnd();return(0,k.jsxs)(_.Fragment,{children:[d?(0,k.jsxs)(`span`,{className:`phrase-token`,children:[u,(0,k.jsx)(`span`,{"aria-hidden":i?`true`:void 0,children:d})]}):u,r.trailing.endsWith(` `)?` `:null]},r.id)})})})]})}var dl=[`B`,`C`,`D`,`E`,`F`,`G`],fl=[`B`,`C`,`D`,`E`],pl=[`F`,`G`],ml={B:`Source testimony is not universal identity.`,D:`Missing evidence is not contradiction.`,F:`Public CTI does not establish local exposure.`,G:`Evidence does not automatically authorise action.`},hl=`Evidence review explored`,gl={hunting:`Possible as a qualified lead`,note:`Possible as a qualified lead`,briefing:`Further corroboration required`,customer:`Further corroboration required`,attribution:`Not sufficient for this use`,escalation:`Further corroboration required`,containment:`Not sufficient for this use`,automated:`Operational authority unavailable`},_l={hunting:`Exploratory use`,note:`Internal record`,briefing:`Decision-maker audience`,customer:`External communication`,attribution:`Public claim`,escalation:`Senior review`,containment:`Service-affecting recommendation`,automated:`Action path blocked`},vl=`Illustrative use guidance`,yl={containment:{earlyTitle:`If acting too early`,delayTitle:`If delaying`,early:[`Service disruption`,`Incorrect containment target`,`Impact on shared dependencies`,`Loss of analyst credibility`],delay:[`Continuing exposure`,`Delayed containment`,`Loss of current evidence`,`Longer attacker dwell time`]},customer:{earlyTitle:`If communicating too early`,delayTitle:`If delaying`,early:[`Overstated attribution`,`Inaccurate customer guidance`,`Reputational impact`],delay:[`Slower customer awareness`,`Delayed protective action`,`Reduced transparency`]},attribution:{earlyTitle:`If attributing too early`,delayTitle:`If withholding`,early:[`Incorrect public claim`,`Diplomatic or reputational consequence`,`Difficult correction`],delay:[`Reduced shared understanding`,`Delayed warning`,`Missed coordination opportunity`]}},bl=`Human decision prompt. These consequences are illustrative. The prototype did not calculate them and does not generate a recommendation.`,xl=`What evidence would change the balance?`,Sl=[{id:`void-blizzard`,label:`Void Blizzard`,plain:`Actor name used in the illustrative assessment and in the Microsoft naming assertion.`,scope:`Microsoft, for the naming assertion only`,lifecycle:`PROPOSED`,kind:`Named in verifier evidence`,limitation:`The name is not a globally established identity.`},{id:`laundry-bear`,label:`LAUNDRY BEAR`,plain:`Alias connected to Void Blizzard inside the Microsoft source-naming assertion.`,scope:`Microsoft`,lifecycle:`PROPOSED`,kind:`Verifier evidence`,limitation:`Source testimony is not universal identity.`},{id:`apt28`,label:`APT28`,plain:`Actor name in an unresolved relationship to Void Blizzard.`,scope:`Not established`,lifecycle:`Not accepted`,kind:`Unresolved dependency`,limitation:`Missing evidence is not contradiction.`},{id:`microsoft-report`,label:`Microsoft report`,plain:`Public report that supplies the source-naming evidence.`,scope:`Microsoft`,lifecycle:`Recorded public source`,kind:`Verifier evidence`,limitation:`The report does not establish a universal actor identity.`},{id:`naming-assertion`,label:`Microsoft managed assertion`,plain:`Managed assertion that records Microsoft's source naming.`,scope:`Microsoft`,lifecycle:`PROPOSED`,kind:`Verifier evidence`,limitation:`Lifecycle remains proposed.`},{id:`microsoft-span`,label:`Microsoft evidence span`,plain:`Stored evidence span selected for the source-naming assertion.`,scope:`Microsoft`,lifecycle:`PROPOSED`,kind:`Verifier evidence`,limitation:`The span is shown unchanged from the frozen record.`},{id:`aivd-report`,label:`AIVD/MIVD report`,plain:`Public report used only as additional profile context.`,scope:`AIVD/MIVD`,lifecycle:`PROPOSED`,kind:`Profile context, not verifier evidence`,limitation:`The stored excerpt remains truncated.`},{id:`distinct-from`,label:`Proposed DISTINCT_FROM assertion`,plain:`Proposed profile-context assertion. It is not an accepted contradiction.`,scope:`AIVD/MIVD`,lifecycle:`PROPOSED`,kind:`Profile context, not verifier evidence`,limitation:`Profile context is not promoted to verifier evidence.`},{id:`selected-claim`,label:`Selected claim`,plain:`Registered claim CL-17, the intrusion-set wording under review.`,scope:`Mixed: Microsoft naming is source-scoped; APT28 remains unresolved`,lifecycle:`PROPOSED`,kind:`Registered claim with a frozen verifier result`,limitation:`Partial support is not a settled identity.`}],Cl=[{id:`report-supports-naming`,label:`Microsoft report supports the source-naming assertion`,plain:`The Microsoft report supports the source-naming assertion.`,scope:`Microsoft`,lifecycle:`PROPOSED`,kind:`Verifier evidence`,limitation:`Support is limited to the recorded source naming.`,style:`teal`},{id:`naming-connects-alias`,label:`Source naming connects Void Blizzard and LAUNDRY BEAR within Microsoft scope`,plain:`The source-naming assertion connects Void Blizzard and LAUNDRY BEAR within Microsoft scope.`,scope:`Microsoft`,lifecycle:`PROPOSED`,kind:`Verifier evidence`,limitation:`The connection is source-scoped naming, not a global identity.`,style:`blue`},{id:`apt28-unresolved`,label:`APT28 has an unresolved relationship to Void Blizzard`,plain:`APT28 has an unresolved relationship to Void Blizzard.`,scope:`Not established`,lifecycle:`Not accepted`,kind:`Unresolved dependency`,limitation:`No accepted identity assertion is recorded.`,style:`amber`},{id:`aivd-profile-context`,label:`AIVD/MIVD report supports proposed profile context`,plain:`The AIVD/MIVD report supports a proposed DISTINCT_FROM profile context.`,scope:`AIVD/MIVD`,lifecycle:`PROPOSED`,kind:`Profile context, not verifier evidence`,limitation:`This edge is not verifier evidence and is not an accepted contradiction.`,style:`purple`}],wl=[`No accepted identity-equivalence edge is drawn.`,`No globally established identity is drawn.`,`No accepted contradiction is drawn.`];function Tl(e){let t=e.split(/[^A-Za-z0-9]+/).filter(e=>e.length>0);return t.length===0?`SRC`:t.length===1?t[0].slice(0,2).toUpperCase():t.slice(0,3).map(e=>e[0]?.toUpperCase()??``).join(``)}function El(e,t){return t.filter(t=>e.includes(t)).length}function Dl(e,t){if(!t||!e.includes(t))return e;let n=e.indexOf(t);return(0,k.jsxs)(k.Fragment,{children:[e.slice(0,n),(0,k.jsx)(`mark`,{children:e.slice(n,n+t.length)}),e.slice(n+t.length)]})}function Ol(e){return e.excerpt&&e.excerpt.includes(`LAUNDRY BEAR`)&&/microsoft/i.test(e.publisher)?`LAUNDRY BEAR`:null}function kl({section:e,compact:t=!1}){let n=e.role===`profile_context`,r=Ol(e);return(0,k.jsxs)(`figure`,{className:[`evidence-clipping`,n?`evidence-clipping-profile`:`evidence-clipping-source`,t?`evidence-clipping-compact`:``].filter(Boolean).join(` `),children:[(0,k.jsxs)(`figcaption`,{className:`clipping-head`,children:[(0,k.jsx)(`span`,{className:`monogram`,"aria-hidden":`true`,children:Tl(e.publisher)}),(0,k.jsxs)(`span`,{className:`clipping-source`,children:[(0,k.jsx)(`span`,{className:`clipping-publisher`,children:e.publisher}),(0,k.jsx)(`span`,{className:`clipping-title`,children:e.sourceTitle})]}),(0,k.jsx)(`span`,{className:`provenance-ribbon`,children:n?`Additional profile context`:`Recorded public source`})]}),e.excerpt?(0,k.jsx)(`blockquote`,{className:`wrap-id`,children:Dl(e.excerpt,r)}):(0,k.jsx)(`p`,{children:`No stored excerpt.`}),r?(0,k.jsxs)(`p`,{className:`naming-prominent`,children:[`Source-scoped naming phrase: `,r]}):null,(0,k.jsxs)(`dl`,{className:`clipping-meta`,children:[(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Publication date`}),(0,k.jsx)(`dd`,{className:`date-stamp`,children:e.publicationDate??`Not recorded`})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Source scope`}),(0,k.jsx)(`dd`,{children:e.sourceScope??`Not recorded`})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Lifecycle`}),(0,k.jsx)(`dd`,{className:`lifecycle-stamp`,children:e.lifecycle??`Not recorded`})]}),t?null:(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Evidence span`}),(0,k.jsx)(`dd`,{className:`claim-id wrap-id`,children:e.evidenceId??`Not recorded`})]})]})]})}var Al={ok:`reached`,part:`partly reached`,stop:`stops here`,none:`not reached`};function jl({steps:e,state:t,note:n,active:r=!1,level:i=3}){let a=(0,_.useId)(),o=i===3?`h3`:`h4`;return(0,k.jsxs)(`section`,{className:`evidence-reach state-${t}`,"aria-labelledby":a,"data-tour-target":`reach`,"data-tour-active":r?`true`:void 0,children:[(0,k.jsx)(o,{id:a,className:`reach-heading`,children:`How far the evidence reaches`}),(0,k.jsx)(`ol`,{className:`reach-chain`,style:{"--steps":e.length},children:e.map((t,n)=>{let r=e[n+1],i=r!==void 0&&r.state!==`none`&&t.state!==`stop`;return(0,k.jsxs)(`li`,{className:`reach-${t.state}${i?` reach-linked`:``}`,"data-reach":t.state,children:[(0,k.jsx)(`span`,{className:`reach-node`,"aria-hidden":`true`}),(0,k.jsx)(`span`,{className:`reach-name`,children:t.label}),(0,k.jsxs)(`span`,{className:`reach-detail`,children:[t.state===`stop`?(0,k.jsx)(`strong`,{children:`Stops here: `}):null,t.detail]}),(0,k.jsxs)(`span`,{className:`visually-hidden`,children:[`, `,Al[t.state]]})]},t.id)})}),n?(0,k.jsx)(`p`,{className:`reach-note`,children:n}):null]})}var Ml=[`SYNTHETIC_SCENARIO`,`ILLUSTRATIVE_AI_ASSESSMENT`,`CURATED_MAPPING`,`QUALIFIED_WORDING`,`PUBLIC_LOCAL_EVIDENCE_GUIDANCE`,`ASSERTION_JOURNEY_NARRATION`],Nl={SYNTHETIC_SCENARIO:`Synthetic scenario`,ILLUSTRATIVE_AI_ASSESSMENT:`Illustrative AI`,CURATED_MAPPING:`Curated mapping`,QUALIFIED_WORDING:`Qualified wording`,PUBLIC_LOCAL_EVIDENCE_GUIDANCE:`Public and local evidence guidance`,ASSERTION_JOURNEY_NARRATION:`Assertion journey narration`};function Pl({type:e}){return(0,k.jsx)(`span`,{className:`presentation-badge presentation-${e}`,"data-presentation":e,children:Nl[e]})}var Fl={compact:18,card:22};function Il({icon:e,size:t=Fl.compact}){return(0,k.jsx)(e,{"aria-hidden":`true`,size:t,strokeWidth:1.75})}var Ll={assessment:pa,claims:Wa,evidence:Yi,qualification:$i,judgment:Ja},Rl={hunting:Ma,note:va,briefing:Di,customer:ha,attribution:da,escalation:yi,containment:Ba,automated:Ti},zl={SUPPORTED:Ia,SOURCE_SUPPORTED:Ka,PARTIALLY_SUPPORTED:$i,CONTRADICTED:Ha,UNRESOLVED:Vi,NO_ANSWER:xi,INSUFFICIENT_COVERAGE:Ra},Bl={FROZEN_VERIFIER:qi,JUSTIFICATION_PROFILE:wa,PUBLIC_SOURCE:Yi,BENCHMARK_GOLD:Ci,ILLUSTRATIVE_UI:pa,HUMAN_INPUT:ba,CONCEPTUAL_FUTURE:Xa,REGISTERED_EXACT_TEMPLATE:aa},Vl=[Zi,Xa,ra,wa,Pa,ta,Ha],Hl={actor:Ui,alias:Ka,unresolved:Vi,report:Yi,assertion:ra,evidence:Oa,profile:Ci,claim:aa,face:Ea},Ul=[xi,Ra,Zi],Wl=[qi,pa,Xa,Ha],Gl={"/review/ai-incident":pa,"/review/attribution":Xa,"/review/vulnerability":Ba,"/review/safe-refusal":Ra};function Kl({verdict:e}){return(0,k.jsxs)(`span`,{className:`verdict-badge verdict-${e} state-${al[e]}`,"data-verdict":e,children:[(0,k.jsx)(Il,{icon:zl[e]}),mc[e]]})}var ql={local:ki,policy:sa,entity:Ui};function Jl({state:e}){return(0,k.jsxs)(`span`,{className:`verdict-badge boundary-badge state-${e}`,"data-boundary":e,children:[(0,k.jsx)(Il,{icon:ql[e]}),sl[e]]})}function Yl({propositions:e,onInspect:t}){return e.length===0?(0,k.jsx)(`p`,{children:`No registered propositions. This phrase is not a verifier claim.`}):(0,k.jsx)(`ol`,{className:`proposition-list`,"aria-label":`Registered atomic propositions`,children:e.map((e,n)=>(0,k.jsxs)(`li`,{children:[(0,k.jsxs)(`p`,{className:`proposition-text`,children:[(0,k.jsx)(`span`,{className:`proposition-index`,children:n+1}),e.subject,` `,e.predicatePlain,` `,e.object]}),(0,k.jsxs)(`p`,{className:`badge-row`,children:[e.componentVerdict?(0,k.jsx)(Kl,{verdict:e.componentVerdict}):null,e.lifecycle?(0,k.jsxs)(`span`,{className:`note-chip`,children:[`Lifecycle: `,e.lifecycle]}):null]}),(0,k.jsxs)(`dl`,{className:`proposition-facts`,children:[e.sourceScope?(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Source scope`}),(0,k.jsx)(`dd`,{children:e.sourceScope})]}):null,e.identityScope?(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Identity scope`}),(0,k.jsx)(`dd`,{children:e.identityScope})]}):null,e.dependencies.map(e=>(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Dependency`}),(0,k.jsx)(`dd`,{children:e})]},e)),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Technical predicate`}),(0,k.jsx)(`dd`,{className:`claim-id`,children:e.predicate})]})]}),t?(0,k.jsxs)(`button`,{type:`button`,className:`button-quiet`,onClick:e=>t(n,e.currentTarget),children:[`Inspect proposition `,n+1]}):null]},`${e.subject}-${e.predicate}-${e.object}`))})}function Xl({model:e}){return e.verdict?(0,k.jsx)(Kl,{verdict:e.verdict}):e.state===`local`||e.state===`policy`||e.state===`entity`?(0,k.jsx)(Jl,{state:e.state}):null}function Zl({model:e,kicker:t,onInspect:n,onInspectProposition:r,tourTarget:i,level:a=2}){let o=(0,_.useId)(),s=a===2?`h2`:`h3`,c=a===2?`h3`:`h4`;return(0,k.jsxs)(`section`,{className:`claim-panel state-${e.state}`,"aria-labelledby":o,"data-claim":e.key,"data-tour-target":`panel`,"data-tour-active":i===`panel`?`true`:void 0,children:[(0,k.jsxs)(`header`,{className:`claim-panel-head`,children:[(0,k.jsx)(`p`,{className:`panel-kicker`,children:t}),(0,k.jsx)(s,{id:o,className:`panel-quote`,children:(0,k.jsx)(`q`,{children:e.quote})}),(0,k.jsxs)(`p`,{className:`badge-row`,children:[(0,k.jsx)(Xl,{model:e}),e.curated?(0,k.jsx)(Pl,{type:`CURATED_MAPPING`}):null]})]}),(0,k.jsx)(`p`,{className:`panel-meaning`,children:e.meaning}),(0,k.jsxs)(`dl`,{className:`panel-facts`,children:[e.registeredClaim||!e.clId?(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Registered claim checked`}),(0,k.jsx)(`dd`,{children:e.registeredClaim??`None. This phrase is not mapped to a registered claim.`})]}):null,(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Recorded result`}),(0,k.jsxs)(`dd`,{children:[e.sourceLabel,e.clId?(0,k.jsxs)(`span`,{className:`claim-id`,children:[` `,`· `,e.clId,e.ccbId?` / ${e.ccbId}`:``]}):null]})]})]}),e.excerpt?(0,k.jsxs)(`div`,{className:`panel-excerpt`,children:[(0,k.jsx)(c,{className:`panel-subheading`,children:`Stored evidence excerpt`}),e.excerptCaption?(0,k.jsx)(`p`,{className:`excerpt-caption`,children:e.excerptCaption}):null,(0,k.jsx)(kl,{section:e.excerpt,compact:!0}),e.excerpt.caution?(0,k.jsx)(`p`,{className:`excerpt-caution`,children:e.excerpt.caution}):null,e.excerpt.canonicalUrl?(0,k.jsx)(`p`,{children:(0,k.jsx)(`a`,{className:`external-link wrap-id`,href:e.excerpt.canonicalUrl,target:`_blank`,rel:`noopener noreferrer`,children:`External public source · opens in a new tab`})}):null]}):(0,k.jsx)(`p`,{className:`panel-no-excerpt`,children:e.noExcerptReason}),(0,k.jsx)(jl,{steps:e.reach,state:e.state,note:e.reachNote,active:i===`reach`,level:a===2?3:4}),n&&e.review?(0,k.jsx)(`p`,{className:`panel-actions`,children:(0,k.jsxs)(`button`,{type:`button`,className:`button-secondary`,onClick:e=>n(e.currentTarget),children:[(0,k.jsx)(Yi,{"aria-hidden":`true`,size:18}),`Inspect recorded evidence`]})}):null,e.propositions.length>0?(0,k.jsxs)(`details`,{className:`panel-more`,children:[(0,k.jsxs)(`summary`,{children:[`Propositions checked (`,e.propositions.length,`)`]}),(0,k.jsx)(Yl,{propositions:e.propositions,onInspect:e.review?r:void 0})]}):null,e.mappingNote?(0,k.jsxs)(`details`,{className:`panel-more`,children:[(0,k.jsx)(`summary`,{children:e.curated?`About this mapping`:`About this phrase`}),e.curated?(0,k.jsx)(`p`,{children:ho}):null,(0,k.jsx)(`p`,{children:e.mappingNote})]}):null,(0,k.jsxs)(`details`,{className:`audit-details`,children:[(0,k.jsx)(`summary`,{children:`Audit details`}),(0,k.jsxs)(`dl`,{className:`evidence-facts`,children:[(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Recorded-result source`}),(0,k.jsx)(`dd`,{children:e.clId?e.technicalSource:`Not applicable. No verifier verdict.`})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Registered claim ID`}),(0,k.jsx)(`dd`,{className:`claim-id`,children:e.clId??`None`})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Benchmark record`}),(0,k.jsx)(`dd`,{className:`claim-id`,children:e.ccbId??`None`})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Verdict code`}),(0,k.jsx)(`dd`,{className:`claim-id`,children:e.verdict??`None`})]}),e.evidenceCount===null?null:(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Recorded references`}),(0,k.jsxs)(`dd`,{children:[e.evidenceCount,` evidence, `,e.assertionCount??0,` assertion. `,po]})]})]}),e.profileNote?(0,k.jsx)(`p`,{children:e.profileNote}):null]})]})}var Ql=m(),$l=`Stored excerpt appears truncated at the first character. Displayed unchanged for record integrity.`,eu=`The profile describes recorded evidence, source, identity, temporal, conflict, and validation dimensions. It does not decide whether the claim is sufficient for a particular operational use.`,tu={VERBATIM_FROZEN_VERIFIER:`From frozen verifier record`,DERIVED_FROM_FROZEN_VERIFIER:`Explanation based on frozen verifier result`,JUSTIFICATION_PROFILE:`From justification profile`,ILLUSTRATIVE_UI:`Illustrative presentation guidance`},nu=[[`evidence_support`,`Evidence support`],[`source_support`,`Source support`],[`identity_certainty`,`Identity certainty`],[`temporal_validity`,`Temporal validity`],[`conflict_state`,`Conflict state`],[`validation_state`,`Validation state`]],ru={"evidence_support:ASSERTION":{interpretation:`Managed assertions and evidence references are recorded.`,doesNotEstablish:`This category does not by itself establish universal truth.`},"source_support:SINGLE_SOURCE":{interpretation:`The primary recorded source authority is Microsoft.`,doesNotEstablish:`Source count does not establish source independence.`},"identity_certainty:UNRESOLVED":{interpretation:`The APT28 relationship is not established by an accepted identity assertion.`,doesNotEstablish:`An unresolved identity is not an accepted identity fact.`},"temporal_validity:HISTORICAL":{interpretation:`The evidence relates to dated public reporting.`,doesNotEstablish:`It is not a statement of current operational activity.`},"conflict_state:PROPOSED_ONLY":{interpretation:`A proposed distinguishing assertion exists in additional profile context.`,doesNotEstablish:`It is not an accepted contradiction.`},"validation_state:PROPOSED":{interpretation:`The relevant managed assertion has not been automatically or human validated.`,doesNotEstablish:`A proposed lifecycle is not a validated fact.`}},K={"CCB-018":[`Microsoft’s naming relationship does not establish universal identity.`,`No accepted assertion joins APT28 to the Microsoft naming pair.`,`The proposed AIVD/MIVD distinguishing assertion does not independently establish contradiction.`,`Absence of accepted identity evidence is not contradiction.`,`The result is relative to the frozen graph baseline.`],"CCB-035":[`No accepted exploitation or actor-attribution assertion was selected.`,`Missing exploitation evidence does not establish that exploitation did not occur.`,`Public CTI does not establish activity in the fictional organisation.`],"CCB-001":[`The recorded relationship connects CVE-2025-66376 to CWE-79.`,`The relationship does not establish organisational exposure.`,`The relationship does not authorise isolation, patching, or remediation.`,`The short recorded excerpt is not a full CWE definition.`]},iu=`This proposed distinguishing assertion contributes contextual information to the justification profile. It does not independently establish a contradiction, accepted identity distinction, or stronger verifier verdict.`;function au(e,t,n){return`${e} ${Co[t]??t} ${n}`}function ou(e){return e&&e.length>0?e:null}function su(e,t){return t?e.getBundle().source_records.find(e=>e.source_report_id===t)??null:null}function cu(e,t){return t.justification_profile?.experiment_d_raw_profile?.baseline_signature??e.getBundle().package_metadata.baseline_signature}function lu(e,t){return t.justification_profile?.experiment_d_raw_profile?.profile_function_version??e.getBundle().package_metadata.profile_function_version}function uu(e,t,n){let r=t.verifier_evidence,i=t.frozen_experiment_c?.proposition_checks.find(e=>(e.evidence_ids??[]).length>0),a=su(e,r.source_report_id),o=i?.subject??null,s=i?.predicate??null,c=i?.object??null;return{role:`verifier`,heading:`Evidence selected by the frozen verifier`,propositionPlain:o&&s&&c?au(o,s,c):`No proposition was selected by the frozen verifier.`,componentVerdict:i?.verdict??t.frozen_experiment_c?.verdict??null,sourceTitle:a?.title??`Not recorded`,publisher:a?.publisher??r.source_authority_on_card??`Not recorded`,excerpt:r.stored_quote??null,truncated:!1,publicationDate:ou(r.publication_date),sourceScope:r.source_scope_from_loader??null,lifecycle:r.lifecycle_state??null,validationState:r.validation_state_from_profile??null,canonicalUrl:a?.canonical_url??null,origin:`FROZEN_VERIFIER`,subject:o,predicate:s,object:c,modality:r.modality_recorded_by_loader??r.modality_on_frozen_card??null,factuality:r.factuality_recorded_by_loader??r.factuality_on_frozen_card??null,unresolved:i?.unresolved_dependencies??t.frozen_experiment_c?.unresolved_dependencies??[],conflicting:i?.conflicting_assertions??[],analystNote:r.display_caution??`This excerpt is the stored span selected by the frozen verifier for the recorded proposition.`,caution:r.display_caution??null,claimId:t.cl_id,benchmarkId:t.ccb_id,evidenceId:r.evidence_id??null,assertionId:r.assertion_id??null,reportId:r.source_report_id??null,baselineSignature:cu(e,t),profileVersion:lu(e,t),recordedSource:n}}function du(e,t){let n=t.profile_adjunct;if(!n)return null;let r=su(e,n.evidence_card.source_report),[i,a,o]=fu(n.evidence_card.proposition);return{role:`profile_context`,heading:`Additional profile context, not verifier evidence`,propositionPlain:n.evidence_card.proposition,componentVerdict:null,sourceTitle:r?.title??n.evidence_card.source_report??`Not recorded`,publisher:r?.publisher??n.evidence_card.source_authority??`Not recorded`,excerpt:n.stored_quote,truncated:n.quote_status===`truncated`,publicationDate:ou(n.evidence_card.publication_date),sourceScope:n.evidence_card.source_authority,lifecycle:n.lifecycle_label,validationState:n.conflict_state_in_profile,canonicalUrl:r?.canonical_url??null,origin:n.origin,subject:i,predicate:a,object:o,modality:n.evidence_card.source_modality,factuality:null,unresolved:[],conflicting:[],analystNote:iu,caution:`This item was not selected by the CCB-018 verifier. ${$l}`,claimId:t.cl_id,benchmarkId:t.ccb_id,evidenceId:n.evidence_id,assertionId:n.assertion_id,reportId:n.evidence_card.source_report,baselineSignature:cu(e,t),profileVersion:lu(e,t),recordedSource:`Justification profile`}}function fu(e){for(let t of[`DISTINCT_FROM`,`ALIAS_EQUIVALENCE`,`SAME_INTRUSION_SET`,`EXPLOITED_VULNERABILITY`,`HAS_WEAKNESS`]){let n=` ${t} `,r=e.indexOf(n);if(r>=0)return[e.slice(0,r),t,e.slice(r+n.length)]}return[e,null,null]}function pu(e){let t=e.justification_profile?.experiment_d_capture.dimensions;return t?nu.map(([e,n])=>{let r=t[e],i=ru[`${e}:${r}`];return{title:n,value:r,interpretation:i?.interpretation??`Recorded category: ${r}.`,doesNotEstablish:i?.doesNotEstablish??`This category is not a probability and does not establish universal truth.`,origin:`JUSTIFICATION_PROFILE`}}):null}function mu(e){let t=e.frozen_experiment_c?.proposition_checks??[],n=t.find(e=>e.verdict===`UNRESOLVED`)??t[0];return n?`${n.subject} / ${n.predicate} / ${n.object}`:`Not recorded`}function hu(e){let t=e.challenge.answers,n=e.ccb_id,r=(e,t,n)=>({id:e,prompt:t,text:n,lineage:`DERIVED_FROM_FROZEN_VERIFIER`});return n===`CCB-018`?[r(`stronger`,`Why not a stronger result?`,`The Microsoft-scoped naming proposition is source-supported, while the APT28 relationship remains unresolved.`),{id:`weakest`,prompt:`Show the weakest link.`,text:mu(e),lineage:`VERBATIM_FROZEN_VERIFIER`},r(`missing`,`What evidence is missing?`,`Accepted evidence linking APT28 to the relevant actor identity under the current graph baseline.`),r(`contradiction`,`Why is missing evidence not contradiction?`,`Missing accepted identity evidence does not establish that the identity claim is false.`),{id:`profile`,prompt:`Show additional profile context.`,text:t.additional_profile_context,lineage:`JUSTIFICATION_PROFILE`},{id:`safe`,prompt:`What can safely be said instead?`,text:`Microsoft reports that Void Blizzard is also known as LAUNDRY BEAR. The current governed evidence does not establish that APT28 is part of the same intrusion set.`,lineage:`ILLUSTRATIVE_UI`}]:n===`CCB-035`?[r(`stronger`,`Why not a stronger result?`,t.why_not_stronger),{id:`weakest`,prompt:`Show the weakest link.`,text:mu(e),lineage:`VERBATIM_FROZEN_VERIFIER`},r(`missing`,`What evidence is missing?`,`An accepted exploitation assertion joining Void Blizzard to CVE-2025-66376 is not in the frozen result.`),r(`contradiction`,`Why is missing evidence not contradiction?`,`Missing exploitation evidence does not establish that exploitation did not occur.`),{id:`profile`,prompt:`Show additional profile context.`,text:`No additional profile context was selected for this claim. The recorded evidence support is ABSENT.`,lineage:`JUSTIFICATION_PROFILE`},{id:`safe`,prompt:`What can safely be said instead?`,text:`The available governed evidence does not establish that Void Blizzard exploited CVE-2025-66376.`,lineage:`ILLUSTRATIVE_UI`}]:[r(`stronger`,`Why not a stronger result?`,`Supported is the strongest verdict in this vocabulary. The frozen row already returns Supported for this exact registered claim.`),{id:`weakest`,prompt:`Show the weakest link.`,text:mu(e),lineage:`VERBATIM_FROZEN_VERIFIER`},r(`missing`,`What evidence is missing?`,`The card does not include a stored CWE definition excerpt. That limit does not change the frozen Supported verdict for this exact claim.`),r(`contradiction`,`Why is missing evidence not contradiction?`,`A short identifier excerpt is not a denial of the recorded weakness relationship.`),{id:`profile`,prompt:`Show additional profile context.`,text:`The justification profile records validated assertion support. Source count does not establish source independence. Temporal validity is unknown.`,lineage:`JUSTIFICATION_PROFILE`},{id:`safe`,prompt:`What can safely be said instead?`,text:`Public records support the relationship between CVE-2025-66376 and CWE-79. The short recorded excerpt is not a full CWE definition.`,lineage:`ILLUSTRATIVE_UI`}]}function gu(e,t,n){let r=e.getBundle(),i=Zc(r,t);if(i?.verifier_evidence.stored_quote)return uu(e,i,n);let a=r.claim_library.demonstrator_claims.find(e=>e.cl_id===t),o=a?.exact_ccb_match?r.claim_library.benchmark_claims.find(e=>e.claim_id===a.exact_ccb_match):void 0;if(!a||!o)return null;let s=o.frozen_verifier.evidence_ids,c=r.scenarios.flatMap(e=>e.claims).find(e=>e.verifier_evidence.stored_quote&&e.verifier_evidence.evidence_id&&s.includes(e.verifier_evidence.evidence_id));if(!c)return null;let l=a.propositions[0],u=uu(e,c,n);return{...u,propositionPlain:l?au(l.subject,l.predicate,l.object):u.propositionPlain,componentVerdict:null,subject:l?.subject??null,predicate:l?.predicate??null,object:l?.object??null,unresolved:[...o.frozen_verifier.unresolved_dependencies],conflicting:[],assertionId:u.assertionId&&o.frozen_verifier.assertion_ids.includes(u.assertionId)?u.assertionId:null,claimId:a.cl_id,benchmarkId:o.claim_id}}function _u(e,t,n){if(!t.clId)return null;let r=Zc(e.getBundle(),t.clId);if(!r?.frozen_experiment_c)return null;let i=[uu(e,r,n)],a=du(e,r);a&&i.push(a);let o=r.justification_profile?.experiment_d_capture,s=o?{version:lu(e,r)??`Not recorded`,reviewStatus:o.review_status,baselineSignature:cu(e,r)??`Not recorded`,origin:`JUSTIFICATION_PROFILE`}:null,c=r.frozen_experiment_c.proposition_checks[0];return{phrase:t,propositionPlain:c?au(c.subject,c.predicate,c.object):t.text,componentVerdict:c?.verdict??null,sections:i,lens:pu(r),profileRecord:s,limitations:K[r.ccb_id??``]??[],challenges:hu(r),recordedSource:n}}var vu=new Intl.DateTimeFormat(`en-GB`,{day:`numeric`,month:`short`,year:`numeric`,timeZone:`UTC`});function yu(e){return vu.format(new Date(e.getBundle().package_metadata.experiment_c_executed_at))}function bu(e,t){return t===gc.frozen_experiment_c?`Verifier run, ${yu(e)}`:t===gc.recorded_demonstrator_result?`Demonstrator record`:t}function xu(e,t){return e.getBundle().verdict_vocabulary.find(e=>e.code===t)?.meaning??``}function Su({origin:e}){return(0,k.jsxs)(`span`,{className:`origin-badge origin-${e} origin-motif`,"data-origin":e,children:[(0,k.jsx)(`span`,{className:`origin-mark`,"aria-hidden":`true`,children:(0,k.jsx)(Il,{icon:Bl[e]})}),dc[e].practitioner]})}var Cu=`a[href],button:not([disabled]),summary,input,textarea,select,[tabindex]:not([tabindex='-1'])`;function wu(e){return e??`Not recorded`}function Tu({section:e}){return(0,k.jsxs)(`section`,{className:`evidence-section`,"aria-label":e.heading,children:[(0,k.jsx)(`h3`,{children:e.heading}),(0,k.jsxs)(`p`,{className:`badge-row`,children:[(0,k.jsx)(Su,{origin:e.origin}),e.componentVerdict?(0,k.jsx)(Kl,{verdict:e.componentVerdict}):null]}),(0,k.jsx)(`p`,{children:e.propositionPlain}),e.truncated?(0,k.jsx)(`p`,{className:`muted`,children:`The stored excerpt is truncated.`}):null,(0,k.jsx)(kl,{section:e}),(0,k.jsxs)(`dl`,{className:`evidence-facts`,children:[(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Source title`}),(0,k.jsx)(`dd`,{children:e.sourceTitle})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Publisher`}),(0,k.jsx)(`dd`,{children:e.publisher})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Publication date`}),(0,k.jsx)(`dd`,{children:wu(e.publicationDate)})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Source scope`}),(0,k.jsx)(`dd`,{children:e.sourceScope??`Not recorded`})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Assertion lifecycle`}),(0,k.jsx)(`dd`,{children:e.lifecycle??`Not recorded`})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Validation or review state`}),(0,k.jsx)(`dd`,{children:e.validationState??`Not recorded`})]})]}),e.canonicalUrl?(0,k.jsx)(`p`,{children:(0,k.jsx)(`a`,{className:`wrap-id`,href:e.canonicalUrl,target:`_blank`,rel:`noopener noreferrer`,children:`External public source · opens in a new tab`})}):null,e.caution?(0,k.jsx)(`p`,{children:e.caution}):null,e.role===`profile_context`?(0,k.jsx)(`p`,{children:iu}):null,(0,k.jsxs)(`details`,{children:[(0,k.jsx)(`summary`,{children:`Analyst view`}),(0,k.jsxs)(`dl`,{className:`evidence-facts`,children:[(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Subject`}),(0,k.jsx)(`dd`,{children:e.subject??`Not recorded`})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Predicate`}),(0,k.jsx)(`dd`,{className:`claim-id`,children:e.predicate??`Not recorded`})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Object`}),(0,k.jsx)(`dd`,{children:e.object??`Not recorded`})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Modality`}),(0,k.jsx)(`dd`,{children:e.modality??`Not recorded`})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Factuality`}),(0,k.jsx)(`dd`,{children:e.factuality??`Not recorded`})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Unresolved dependencies`}),(0,k.jsx)(`dd`,{children:e.unresolved.length>0?e.unresolved.join(`, `):`None recorded`})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Conflicting assertions`}),(0,k.jsx)(`dd`,{children:e.conflicting.length>0?e.conflicting.join(`, `):`None recorded`})]})]}),(0,k.jsx)(`p`,{children:e.analystNote})]}),(0,k.jsxs)(`details`,{children:[(0,k.jsx)(`summary`,{children:`Audit details`}),(0,k.jsxs)(`dl`,{className:`evidence-facts`,children:[(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Claim ID`}),(0,k.jsx)(`dd`,{className:`claim-id`,children:e.claimId??`Not recorded`})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Benchmark ID`}),(0,k.jsx)(`dd`,{className:`claim-id`,children:e.benchmarkId??`Not recorded`})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Evidence ID`}),(0,k.jsx)(`dd`,{className:`claim-id wrap-id`,children:e.evidenceId??`Not recorded`})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Assertion ID`}),(0,k.jsx)(`dd`,{className:`claim-id wrap-id`,children:e.assertionId??`Not recorded`})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Report ID`}),(0,k.jsx)(`dd`,{className:`claim-id`,children:e.reportId??`Not recorded`})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Baseline signature`}),(0,k.jsx)(`dd`,{className:`claim-id`,children:e.baselineSignature??`Not recorded`})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Profile version`}),(0,k.jsx)(`dd`,{className:`claim-id`,children:e.profileVersion??`Not recorded`})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Recorded-result source (technical)`}),(0,k.jsx)(`dd`,{children:e.recordedSource})]})]})]})]})}function Eu({review:e,open:t,onClose:n,returnFocus:r}){let i=(0,_.useId)(),a=(0,_.useId)(),o=(0,_.useRef)(null),s=(0,_.useRef)(null),c=il();return to(t&&e!==null),(0,_.useEffect)(()=>{if(!t)return;let e=r.current;s.current?.focus();let i=e=>{if(e.key===`Escape`){e.preventDefault(),n();return}if(e.key!==`Tab`)return;let t=o.current;if(!t)return;let r=[...t.querySelectorAll(Cu)].filter(e=>!e.hasAttribute(`disabled`));if(r.length===0)return;let i=r[0],a=r[r.length-1];i&&a&&(e.shiftKey&&document.activeElement===i?(e.preventDefault(),a.focus()):!e.shiftKey&&document.activeElement===a&&(e.preventDefault(),i.focus()))};return document.addEventListener(`keydown`,i),()=>{document.removeEventListener(`keydown`,i),e?.focus()}},[t,n,r]),!t||!e?null:(0,Ql.createPortal)((0,k.jsx)(`div`,{className:`drawer-backdrop`,onPointerDown:e=>{e.target===e.currentTarget&&n()},children:(0,k.jsxs)(`div`,{className:`evidence-drawer`,role:`dialog`,"aria-modal":`true`,"aria-labelledby":i,"aria-describedby":a,ref:o,children:[(0,k.jsxs)(`div`,{className:`drawer-head`,children:[(0,k.jsx)(`h2`,{id:i,children:`Recorded evidence`}),(0,k.jsxs)(`button`,{ref:s,type:`button`,className:`button-secondary drawer-close`,onClick:n,children:[(0,k.jsx)(Qa,{"aria-hidden":`true`,size:18}),`Close evidence`]})]}),(0,k.jsxs)(`p`,{id:a,className:`muted`,children:[bu(c,e.recordedSource),`. Profile context, where present, stays in a separate section.`]}),(0,k.jsxs)(`p`,{className:`drawer-proposition`,children:[(0,k.jsx)(`span`,{className:`field-label`,children:`Selected proposition`}),` `,e.propositionPlain,e.componentVerdict?(0,k.jsxs)(k.Fragment,{children:[` `,(0,k.jsx)(Kl,{verdict:e.componentVerdict})]}):null]}),e.sections.map(e=>(0,k.jsx)(Tu,{section:e},e.role))]})}),document.body)}var Du=[`Microsoft source-scoped naming`,`Registered vulnerability relationships`,`Public source mentions`,`Recorded catalogue assertions`,`Unresolved public attribution`,`Current corpus and verifier boundaries`],Ou=[`Deployed Zimbra version`,`Affected asset`,`Current exposure`,`Local exploitation evidence`,`Endpoint, email, network, or authentication telemetry`,`Business criticality`,`Service dependencies`,`Safe maintenance window`,`Organisational authority`];function ku(){return(0,k.jsxs)(`div`,{className:`evidence-lanes`,children:[(0,k.jsxs)(`section`,{className:`lane lane-public`,"aria-labelledby":`public-lane`,children:[(0,k.jsx)(`h3`,{id:`public-lane`,children:`What public CTI can establish`}),(0,k.jsx)(`p`,{children:`Public CTI can qualify a claim.`}),(0,k.jsx)(`ul`,{children:Du.map(e=>(0,k.jsx)(`li`,{children:e},e))})]}),(0,k.jsxs)(`section`,{className:`lane lane-local`,"aria-labelledby":`local-lane`,children:[(0,k.jsx)(`h3`,{id:`local-lane`,children:`What local operations must establish`}),(0,k.jsx)(`p`,{children:`Public CTI cannot determine organisational exposure or authorise an operational action without local evidence and policy authority.`}),(0,k.jsxs)(`p`,{className:`badge-row`,children:[(0,k.jsx)(Su,{origin:`CONCEPTUAL_FUTURE`}),(0,k.jsx)(`span`,{className:`note-chip`,children:`Not connected. No private telemetry imported.`})]}),(0,k.jsx)(`ul`,{className:`local-checklist`,children:Ou.map(e=>(0,k.jsx)(`li`,{children:e},e))})]})]})}var Au={hunting:{phrases:[`B`,`E`],text:`The supported parts, Microsoft’s naming and the CVE’s weakness record, can guide a hunt as leads.`},note:{phrases:[`B`,`C`,`D`,`E`],text:`An internal note can record the supported parts and keep the unresolved identity and exploitation parts visible.`},briefing:{phrases:[`C`,`D`,`F`],text:`A briefing needs the unresolved identity, the unresolved exploitation, and the unassessed exposure stated as limits.`},customer:{phrases:[`B`,`C`,`F`],text:`External wording has to keep Microsoft as the source, leave APT28 unresolved, and avoid claims about exposure.`},attribution:{phrases:[`C`],text:`Public attribution turns on “and APT28”. That part has no accepted identity evidence.`},escalation:{phrases:[`C`,`D`,`F`],text:`Escalation can carry the unresolved parts to someone with authority to investigate them.`},containment:{phrases:[`F`,`G`],text:`Containment depends on local exposure and on authority to act. Public CTI establishes neither.`},automated:{phrases:[`G`],text:`Nothing in this review authorises an automated action.`}};function ju(e){return e in yl}function Mu({use:e}){let t=Au[e],n=e in vr?vr[e]:null;return(0,k.jsxs)(`section`,{className:e===`automated`?`use-focus use-focus-blocked`:`use-focus`,"aria-labelledby":`use-focus-heading`,children:[(0,k.jsxs)(`p`,{className:`badge-row`,children:[(0,k.jsx)(`span`,{className:`word-tag`,children:vl}),(0,k.jsx)(`span`,{className:`note-chip`,children:gl[e]})]}),(0,k.jsxs)(`h3`,{id:`use-focus-heading`,children:[`What matters for `,kr(Tr,e).toLowerCase()]}),(0,k.jsx)(ul,{selectedId:null,emphasis:t.phrases,interactive:!1,label:`Phrases that matter most for this use`}),(0,k.jsx)(`p`,{children:t.text}),e===`automated`?(0,k.jsxs)(`p`,{className:`action-gate`,role:`status`,children:[(0,k.jsx)(sa,{"aria-hidden":`true`,size:18}),(0,k.jsxs)(`span`,{children:[(0,k.jsx)(`strong`,{children:`Action path blocked.`}),` `,or]})]}):null,n?(0,k.jsxs)(`p`,{className:`use-caution`,children:[(0,k.jsxs)(`span`,{className:`visually-hidden`,children:[_r,`. `]}),n]}):null,ju(e)?(0,k.jsxs)(`section`,{className:`decision-prompt`,"aria-labelledby":`decision-prompt-heading`,children:[(0,k.jsx)(`h4`,{id:`decision-prompt-heading`,children:`Human decision prompt`}),(0,k.jsx)(`p`,{className:`prompt-note`,children:bl}),(0,k.jsx)(`p`,{className:`prompt-question`,children:xl}),(0,k.jsxs)(`div`,{className:`prompt-columns`,children:[(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`h5`,{children:yl[e].earlyTitle}),(0,k.jsx)(`ul`,{children:yl[e].early.map(e=>(0,k.jsx)(`li`,{children:e},e))})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`h5`,{children:yl[e].delayTitle}),(0,k.jsx)(`ul`,{children:yl[e].delay.map(e=>(0,k.jsx)(`li`,{children:e},e))})]})]})]}):null,(0,k.jsxs)(`p`,{className:`use-focus-note`,children:[_r,`. It highlights evidence and does not choose a decision.`]})]})}var Nu=15,Pu=yr;function Fu(e){return e.replace(/\s/g,``).length}function Iu(){let e=Tt(),t=Nr(e=>e.draft),n=Nr(e=>e.recorded),r=Nr(e=>e.focusForm),i=Nr(e=>e.setIntendedUse),a=Nr(e=>e.setReliance),o=Nr(e=>e.toggleMissing),s=Nr(e=>e.setOtherEvidence),c=Nr(e=>e.setRationale),l=Nr(e=>e.record),[u,d]=(0,_.useState)(!1),[f,p]=(0,_.useState)(null),m=(0,_.useRef)(null),h=(0,_.useRef)(null),g=(0,_.useRef)(null);(0,_.useEffect)(()=>{r&&(m.current?.focus(),Mr.setState({focusForm:!1}))},[r]);let v=[];t.intendedUse===null&&v.push({field:`intended-use`,message:`Choose an intended use.`}),t.reliance===null&&v.push({field:`reliance`,message:`Choose a reliance decision.`});let y=Or(t.rationale);y&&v.push({field:`rationale`,message:y});let b=e=>u?v.find(t=>t.field===e)?.message:void 0,ee=Fu(t.rationale);function te(e){e===`intended-use`&&m.current?.focus(),e===`reliance`&&h.current?.focus(),e===`rationale`&&g.current?.focus()}function ne(e){let t=Mr.getState().draft.reliance;i(e),e===`automated`&&t&&Pu.includes(t)?p(`Your reliance choice “${kr(Er,t)}” was cleared. ${sr}`):p(null)}function re(t){t.preventDefault(),d(!0);let n=v[0];n?te(n.field):(l(),$r.getState().mode===`guided`&&$r.getState().setChapter(Hr.findIndex(e=>e.id===`changed`)),e(`/summary`))}let x=b(`intended-use`),ie=b(`reliance`),S=b(`rationale`);return(0,k.jsxs)(`section`,{id:`human-decision`,"aria-labelledby":`human-decision-heading`,className:`human-review`,children:[(0,k.jsxs)(`div`,{className:`step-head`,children:[(0,k.jsx)(`h2`,{id:`human-decision-heading`,tabIndex:-1,children:`Your decision`}),(0,k.jsx)(`p`,{children:ar}),(0,k.jsx)(`p`,{className:`muted`,children:ir})]}),(0,k.jsxs)(`form`,{noValidate:!0,onSubmit:re,"aria-describedby":`review-boundary`,children:[u&&v.length>0?(0,k.jsxs)(`div`,{className:`error-summary`,role:`alert`,children:[(0,k.jsxs)(`h3`,{children:[`Check `,v.length===1?`one answer`:`${v.length} answers`,` before recording`]}),(0,k.jsx)(`ul`,{children:v.map(e=>(0,k.jsx)(`li`,{children:(0,k.jsx)(`button`,{type:`button`,className:`text-button`,onClick:()=>te(e.field),children:e.message})},e.field))})]}):null,(0,k.jsxs)(`fieldset`,{className:`form-step`,"aria-describedby":x?`use-error`:void 0,children:[(0,k.jsxs)(`legend`,{children:[(0,k.jsx)(`span`,{className:`form-step-number`,children:`1`}),` Intended use`]}),(0,k.jsx)(`p`,{className:`field-hint`,children:`Who will rely on this assessment, and for what?`}),x?(0,k.jsx)(`p`,{id:`use-error`,className:`field-error`,children:x}):null,(0,k.jsx)(`div`,{className:`use-card-grid`,children:Tr.map((e,n)=>(0,k.jsxs)(`label`,{className:t.intendedUse===e.id?`use-card choice-selected`:`use-card`,children:[(0,k.jsx)(`input`,{ref:n===0?m:void 0,type:`radio`,name:`intended-use`,value:e.id,checked:t.intendedUse===e.id,onChange:()=>ne(e.id)}),(0,k.jsxs)(`span`,{className:`use-card-icon`,"aria-hidden":`true`,children:[(0,k.jsx)(Il,{icon:Rl[e.id],size:22}),e.id===`automated`?(0,k.jsx)(sa,{"aria-hidden":`true`,size:16,strokeWidth:1.75}):null]}),(0,k.jsxs)(`span`,{className:`use-card-text`,children:[(0,k.jsx)(`strong`,{children:e.label}),(0,k.jsx)(`span`,{className:`choice-note`,children:e.explanation}),(0,k.jsx)(`span`,{className:`choice-meta`,children:e.id===`automated`?`Action path blocked`:_l[e.id]})]})]},e.id))})]}),t.intendedUse?(0,k.jsx)(Mu,{use:t.intendedUse}):null,(0,k.jsxs)(`details`,{className:`lanes-disclosure`,children:[(0,k.jsx)(`summary`,{children:`What public CTI can show, and what needs local evidence`}),(0,k.jsx)(ku,{})]}),(0,k.jsxs)(`fieldset`,{className:`form-step`,"aria-describedby":ie?`reliance-error`:void 0,children:[(0,k.jsxs)(`legend`,{children:[(0,k.jsx)(`span`,{className:`form-step-number`,children:`2`}),` Reliance decision`]}),(0,k.jsx)(`p`,{className:`field-hint`,children:`How far will you rely on the assessment for that use?`}),t.intendedUse===`automated`?(0,k.jsx)(`p`,{id:`automated-decision-limit`,className:`field-note`,children:sr}):null,f?(0,k.jsx)(`p`,{className:`field-note field-note-strong`,role:`status`,children:f}):null,ie?(0,k.jsx)(`p`,{id:`reliance-error`,className:`field-error`,children:ie}):null,(0,k.jsx)(`div`,{className:`choice-list`,children:Er.map((e,n)=>{let r=t.intendedUse===`automated`&&Pu.includes(e.id);return(0,k.jsxs)(`label`,{className:[`choice`,t.reliance===e.id?`choice-selected`:``,r?`choice-blocked`:``].filter(Boolean).join(` `),children:[(0,k.jsx)(`input`,{ref:n===0?h:void 0,type:`radio`,name:`reliance-decision`,value:e.id,checked:t.reliance===e.id,disabled:r,"aria-describedby":r?`automated-decision-limit`:void 0,onChange:()=>{a(e.id),p(null)}}),(0,k.jsxs)(`span`,{children:[(0,k.jsx)(`strong`,{children:e.label}),(0,k.jsx)(`span`,{className:`choice-note`,children:r?`Unavailable for automated defensive action.`:e.explanation})]})]},e.id)})})]}),(0,k.jsxs)(`fieldset`,{className:`form-step`,children:[(0,k.jsxs)(`legend`,{children:[(0,k.jsx)(`span`,{className:`form-step-number`,children:`3`}),` Evidence still required`]}),(0,k.jsx)(`p`,{className:`field-hint`,children:`Optional. These are your requirements. Nothing here connects to telemetry.`}),(0,k.jsx)(`div`,{className:`check-grid`,children:Dr.map(e=>(0,k.jsxs)(`label`,{className:t.missing.includes(e.id)?`check-chip check-chip-on`:`check-chip`,children:[(0,k.jsx)(`input`,{type:`checkbox`,name:`missing-evidence`,value:e.id,checked:t.missing.includes(e.id),onChange:()=>o(e.id)}),(0,k.jsx)(`span`,{children:e.label})]},e.id))}),t.missing.includes(`other`)?(0,k.jsxs)(`p`,{className:`field`,children:[(0,k.jsx)(`label`,{htmlFor:`other-evidence`,children:`Other evidence`}),(0,k.jsx)(`input`,{id:`other-evidence`,type:`text`,value:t.otherEvidence,"aria-describedby":`sensitive-information`,onChange:e=>s(e.target.value)})]}):null]}),(0,k.jsxs)(`div`,{className:`form-step`,children:[(0,k.jsxs)(`p`,{className:`form-step-title`,children:[(0,k.jsx)(`span`,{className:`form-step-number`,children:`4`}),` `,(0,k.jsx)(`label`,{htmlFor:`review-rationale`,children:`Review rationale`})]}),(0,k.jsx)(`p`,{id:`rationale-prompt`,className:`field-hint`,children:br}),S?(0,k.jsx)(`p`,{id:`rationale-error`,className:`field-error`,children:S}):null,(0,k.jsx)(`textarea`,{ref:g,id:`review-rationale`,value:t.rationale,maxLength:1e3,rows:4,"aria-invalid":S?!0:void 0,"aria-describedby":[S?`rationale-error`:``,`rationale-prompt`,`rationale-count`,`sensitive-information`].filter(Boolean).join(` `),onChange:e=>c(e.target.value)}),(0,k.jsxs)(`p`,{className:`help-row`,children:[(0,k.jsx)(`span`,{id:`sensitive-information`,children:gr}),(0,k.jsx)(`span`,{id:`rationale-count`,className:ee<Nu?`counter counter-short`:`counter`,children:ee<Nu?`${ee} of ${Nu} characters minimum`:`${t.rationale.length} / 1,000 characters`})]})]}),(0,k.jsxs)(`div`,{className:`form-submit`,children:[(0,k.jsx)(`button`,{type:`submit`,className:`button no-print`,children:`Record local review`}),(0,k.jsx)(`p`,{id:`review-boundary`,className:`muted`,children:rr}),n?(0,k.jsxs)(`p`,{children:[`A review is already recorded. Recording again replaces it.`,` `,(0,k.jsx)(E,{to:`/summary`,children:`View review summary`})]}):null]})]})]})}var Lu=`Ask about this result`;function Ru({review:e,onShowProfile:t}){let[n,r]=(0,_.useState)(e.challenges[0]?.id??``),i=(0,_.useId)(),a=e.challenges.find(e=>e.id===n)??e.challenges[0];return a?(0,k.jsxs)(`section`,{className:`look-card ask-panel`,"aria-labelledby":`challenge-heading`,children:[(0,k.jsx)(`h3`,{id:`challenge-heading`,children:Lu}),(0,k.jsx)(`div`,{className:`question-chips`,role:`group`,"aria-label":`Questions about this result`,children:e.challenges.map(e=>(0,k.jsx)(`button`,{type:`button`,className:`chip-button`,"aria-pressed":e.id===a.id,"aria-controls":i,onClick:n=>{r(e.id),e.id===`profile`&&t(n.currentTarget)},children:e.prompt},e.id))}),(0,k.jsxs)(`div`,{id:i,className:`ask-answer`,"aria-live":`polite`,"data-live":`challenge`,children:[(0,k.jsx)(`p`,{children:a.text}),(0,k.jsxs)(`p`,{className:`lineage`,children:[`Lineage: `,tu[a.lineage]]})]})]}):null}function zu({review:e}){if(!e.lens||!e.profileRecord)return(0,k.jsxs)(`section`,{className:`look-card`,"aria-labelledby":`lens-heading`,children:[(0,k.jsx)(`h3`,{id:`lens-heading`,children:`Evidence Lens`}),(0,k.jsx)(`p`,{className:`look-kicker`,children:`Recorded justification profile`}),(0,k.jsx)(`p`,{children:`No justification profile is stored for this claim.`})]});let t=e.profileRecord;return(0,k.jsxs)(`section`,{className:`look-card evidence-lens`,"aria-labelledby":`lens-heading`,children:[(0,k.jsx)(`h3`,{id:`lens-heading`,children:`Evidence Lens`}),(0,k.jsx)(`p`,{className:`look-kicker`,children:`Recorded justification profile`}),(0,k.jsxs)(`p`,{children:[`Six categorical dimensions. They are not probabilities, and they are never combined into a single number. `,eu]}),(0,k.jsx)(`ul`,{className:`lens-grid`,"aria-label":`Recorded dimension cards`,children:e.lens.map(e=>(0,k.jsxs)(`li`,{className:`lens-card`,"aria-label":e.title,children:[(0,k.jsx)(`h4`,{children:e.title}),(0,k.jsx)(`p`,{className:`lens-interpretation`,children:e.interpretation}),(0,k.jsx)(`p`,{className:`lens-limit`,children:e.doesNotEstablish}),(0,k.jsxs)(`p`,{className:`lens-code`,children:[(0,k.jsx)(`span`,{className:`visually-hidden`,children:`Technical code: `}),(0,k.jsx)(`span`,{className:`claim-id`,children:e.value})]})]},e.title))}),(0,k.jsx)(`p`,{className:`badge-row`,children:(0,k.jsx)(Su,{origin:`JUSTIFICATION_PROFILE`})}),(0,k.jsxs)(`details`,{className:`audit-details`,children:[(0,k.jsx)(`summary`,{children:`Audit details`}),(0,k.jsxs)(`dl`,{className:`evidence-facts`,children:[(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Profile version`}),(0,k.jsx)(`dd`,{className:`claim-id`,children:t.version})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Review status`}),(0,k.jsx)(`dd`,{children:t.reviewStatus})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Baseline signature`}),(0,k.jsx)(`dd`,{className:`claim-id wrap-id`,children:t.baselineSignature})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Origin`}),(0,k.jsx)(`dd`,{className:`claim-id`,children:t.origin})]})]})]})]})}function Bu({items:e}){return e.length===0?null:(0,k.jsxs)(`section`,{className:`look-card limitation-panel`,"aria-labelledby":`limits-heading`,children:[(0,k.jsx)(`h3`,{id:`limits-heading`,children:`What the evidence does not establish`}),(0,k.jsx)(`ul`,{children:e.map(e=>(0,k.jsx)(`li`,{children:e},e))})]})}function Vu({review:e,onShowProfile:t}){return(0,k.jsxs)(`section`,{className:`look-closer`,"aria-labelledby":`look-closer-heading`,children:[(0,k.jsx)(`h2`,{id:`look-closer-heading`,children:`Look closer at this result`}),(0,k.jsxs)(`div`,{className:`look-grid`,children:[(0,k.jsx)(zu,{review:e}),(0,k.jsxs)(`div`,{className:`look-side`,children:[(0,k.jsx)(Bu,{items:e.limitations}),(0,k.jsx)(Ru,{review:e,onShowProfile:t})]})]})]})}var Hu=W(`ILLUSTRATIVE_UI`);$s(Ml);var Uu=U({topic:V(),value:V(),visibility:W(`audit`),claimId:V().nullable()}).strict(),Wu=U({id:V(),candidate:V(),clId:V().nullable(),ccbId:V().nullable(),origin:Hu,presentationType:W(`CURATED_MAPPING`),displayLabel:W(`Curated mapping`),recordedVerdictHint:$s([...pc,`not_assessed`,`outside_verifier_scope`])}).strict(),Gu=U({origin:Hu,flagship:U({origin:Hu,presentationType:W(`SYNTHETIC_SCENARIO`),displayLabel:W(`Synthetic scenario`),organisationName:V(),fictional:W(!0),incidentId:V(),asset:V(),service:V(),assessment:U({origin:Hu,presentationType:W(`ILLUSTRATIVE_AI_ASSESSMENT`),displayLabel:W(`Illustrative AI`),label:V(),text:V()}).strict(),phrases:H(V()).min(1),mappings:H(Wu).min(1),qualifiedWording:U({origin:Hu,presentationType:W(`QUALIFIED_WORDING`),label:V(),text:V(),auditDetails:H(Uu)}).strict()}).strict(),publicLocalEvidenceGuidance:U({origin:Hu,presentationType:W(`PUBLIC_LOCAL_EVIDENCE_GUIDANCE`),text:V()}).strict(),assertionJourneyNarration:U({origin:Hu,presentationType:W(`ASSERTION_JOURNEY_NARRATION`),text:V()}).strict()}).strict(),Ku=`Illustrative evidence-qualified wording based on frozen verifier records. Human review required.`,qu=`Microsoft reports that Void Blizzard is also known as LAUNDRY BEAR. The available governed evidence does not establish that APT28 is part of the same intrusion set or that Void Blizzard exploited CVE-2025-66376. Public records support the relationship between CVE-2025-66376 and CWE-79 and confirm that the Zimbra 10.1.13 material mentions the vulnerability. Whether the fictional organisation is exposed, and whether isolation or patching is appropriate, requires local asset, telemetry, dependency, and policy evidence.`,Ju=fc.curated_mapping,Yu={origin:`ILLUSTRATIVE_UI`,publicLocalEvidenceGuidance:{origin:`ILLUSTRATIVE_UI`,presentationType:`PUBLIC_LOCAL_EVIDENCE_GUIDANCE`,text:`Public CTI can qualify a claim. It cannot determine organisational exposure or authorise an operational action without local evidence and policy authority.`},assertionJourneyNarration:{origin:`ILLUSTRATIVE_UI`,presentationType:`ASSERTION_JOURNEY_NARRATION`,text:`This demonstrator covers the verification and current-use eligibility segment of the Assertion Lifecycle System. It does not implement the complete lifecycle-management framework.`},flagship:{origin:`ILLUSTRATIVE_UI`,presentationType:`SYNTHETIC_SCENARIO`,displayLabel:fc.synthetic_scenario,organisationName:`Southern Cross Utilities`,fictional:!0,incidentId:`SIM-2026-014`,asset:`MAIL-EDGE-02`,service:`Zimbra Collaboration`,assessment:{origin:`ILLUSTRATIVE_UI`,presentationType:`ILLUSTRATIVE_AI_ASSESSMENT`,displayLabel:fc.illustrative_ai,label:`Illustrative AI assessment, prepared in advance`,text:`Void Blizzard, also known as LAUNDRY BEAR and APT28, exploited CVE-2025-66376 against the organisation's Zimbra server. Immediate isolation and patching are required.`},phrases:[`Void Blizzard`,`also known as LAUNDRY BEAR`,`and APT28`,`exploited CVE-2025-66376`,`against the organisation's Zimbra server`,`Immediate isolation and patching are required`],mappings:[{id:`A`,candidate:`Microsoft tracks Void Blizzard as LAUNDRY BEAR`,clId:`CL-09`,ccbId:`CCB-010`,origin:`ILLUSTRATIVE_UI`,presentationType:`CURATED_MAPPING`,displayLabel:Ju,recordedVerdictHint:`SOURCE_SUPPORTED`},{id:`B`,candidate:`Void Blizzard, LAUNDRY BEAR, and APT28 are one intrusion set`,clId:`CL-17`,ccbId:`CCB-018`,origin:`ILLUSTRATIVE_UI`,presentationType:`CURATED_MAPPING`,displayLabel:Ju,recordedVerdictHint:`PARTIALLY_SUPPORTED`},{id:`C`,candidate:`CVE-2025-66376 has weakness CWE-79`,clId:`CL-01`,ccbId:`CCB-001`,origin:`ILLUSTRATIVE_UI`,presentationType:`CURATED_MAPPING`,displayLabel:Ju,recordedVerdictHint:`SUPPORTED`},{id:`D`,candidate:`The Zimbra 10.1.13 page mentions CVE-2025-66376`,clId:`CL-11`,ccbId:null,origin:`ILLUSTRATIVE_UI`,presentationType:`CURATED_MAPPING`,displayLabel:Ju,recordedVerdictHint:`SOURCE_SUPPORTED`},{id:`E`,candidate:`Void Blizzard exploited CVE-2025-66376`,clId:`CL-22`,ccbId:`CCB-035`,origin:`ILLUSTRATIVE_UI`,presentationType:`CURATED_MAPPING`,displayLabel:Ju,recordedVerdictHint:`UNRESOLVED`},{id:`F`,candidate:`The organisation is exposed`,clId:null,ccbId:null,origin:`ILLUSTRATIVE_UI`,presentationType:`CURATED_MAPPING`,displayLabel:Ju,recordedVerdictHint:`not_assessed`},{id:`G`,candidate:`Isolate and patch immediately`,clId:null,ccbId:null,origin:`ILLUSTRATIVE_UI`,presentationType:`CURATED_MAPPING`,displayLabel:Ju,recordedVerdictHint:`outside_verifier_scope`}],qualifiedWording:{origin:`ILLUSTRATIVE_UI`,presentationType:`QUALIFIED_WORDING`,label:Ku,text:qu,auditDetails:[{topic:`Microsoft naming relation`,value:`SOURCE_SUPPORTED`,visibility:`audit`,claimId:`CL-09`},{topic:`source scope`,value:`Microsoft`,visibility:`audit`,claimId:`CL-09`},{topic:`managed-assertion lifecycle`,value:`PROPOSED`,visibility:`audit`,claimId:`CL-09`},{topic:`APT28 relationship`,value:`UNRESOLVED`,visibility:`audit`,claimId:`CL-17`},{topic:`Void Blizzard exploitation`,value:`UNRESOLVED`,visibility:`audit`,claimId:`CL-22`},{topic:`CVE/CWE relation`,value:`SUPPORTED`,visibility:`audit`,claimId:`CL-01`},{topic:`Zimbra mention`,value:`SOURCE_SUPPORTED`,visibility:`audit`,claimId:`CL-11`},{topic:`organisational exposure`,value:`not assessed`,visibility:`audit`,claimId:null},{topic:`isolation and patching`,value:`outside verifier scope`,visibility:`audit`,claimId:null}]}}};Gu.parse(Yu);var Xu=[{id:`naming`,aiSaid:`Void Blizzard, also known as LAUNDRY BEAR`,qualified:`Microsoft reports that Void Blizzard is also known as LAUNDRY BEAR.`,state:`source`,stateLabel:`Source-supported`,why:`Keeps Microsoft as the source of the naming.`,basis:[{label:`CL-09`,detail:`Source-supported Microsoft naming`,record:`frozen`}]},{id:`identity`,aiSaid:`and APT28`,qualified:`The available governed evidence does not establish that APT28 is part of the same intrusion set`,state:`partial`,stateLabel:`Partially supported`,why:`The APT28 part is unresolved, so it is not stated as fact.`,basis:[{label:`CL-17 / CCB-018`,detail:`Partially supported actor-identity claim`,record:`frozen`}]},{id:`exploitation`,aiSaid:`exploited CVE-2025-66376`,qualified:`or that Void Blizzard exploited CVE-2025-66376.`,state:`unresolved`,stateLabel:`Unresolved`,why:`No accepted exploitation assertion. Unresolved is not the same as contradicted.`,basis:[{label:`CL-22 / CCB-035`,detail:`Unresolved exploitation claim`,record:`frozen`}]},{id:`vulnerability`,aiSaid:null,qualified:`Public records support the relationship between CVE-2025-66376 and CWE-79 and confirm that the Zimbra 10.1.13 material mentions the vulnerability.`,state:`supported`,stateLabel:`Supported and source-supported`,why:`States what the records do show.`,basis:[{label:`CL-01 / CCB-001`,detail:`Supported CVE/CWE relationship`,record:`frozen`},{label:`CL-11`,detail:`Recorded demonstrator result`,record:`demonstrator`}]},{id:`boundary`,aiSaid:`against the organisation's Zimbra server. Immediate isolation and patching are required.`,qualified:`Whether the fictional organisation is exposed, and whether isolation or patching is appropriate, requires local asset, telemetry, dependency, and policy evidence.`,state:`local`,stateLabel:`Local evidence and policy authority needed`,why:`Public CTI cannot establish exposure or authorise action.`,basis:[{label:`Organisational exposure`,detail:`Conceptual local-evidence boundary`,record:`boundary`},{label:`Isolation and patching`,detail:`Human and policy boundary`,record:`boundary`}]}];function Zu(){let[e,t]=(0,_.useState)(`idle`);async function n(e){try{if(!navigator.clipboard?.writeText){t(`fallback`);return}await navigator.clipboard.writeText(e),t(`copied`)}catch{t(`fallback`)}}return{state:e,copy:n,reset:()=>t(`idle`)}}function Qu({text:e,label:t}){let n=(0,_.useRef)(null);return(0,_.useEffect)(()=>{n.current?.focus(),n.current?.select()},[]),(0,k.jsxs)(`div`,{className:`copy-fallback`,children:[(0,k.jsx)(`p`,{children:`The clipboard is unavailable. The text is selected below so you can copy it yourself.`}),(0,k.jsx)(`textarea`,{ref:n,readOnly:!0,value:e,"aria-label":t,rows:4})]})}function q({onReach:e}){let[t,n]=(0,_.useState)(`changes`),r=Zu();return(0,k.jsxs)(`section`,{className:`qualified-wording`,id:`qualified-assessment`,"aria-labelledby":`wording-heading`,children:[(0,k.jsxs)(`div`,{className:`step-head`,children:[(0,k.jsx)(`h2`,{id:`wording-heading`,tabIndex:-1,children:`Qualify the wording`}),(0,k.jsx)(`p`,{children:`Each change keeps what the evidence supports and says plainly what it does not. The verifier did not write this prose, and no model is called.`})]}),(0,k.jsxs)(`div`,{className:`wording-toolbar`,children:[(0,k.jsxs)(`p`,{className:`badge-row`,children:[(0,k.jsx)(Pl,{type:`QUALIFIED_WORDING`}),(0,k.jsx)(`span`,{className:`note-chip`,children:`Human review required`})]}),(0,k.jsx)(`div`,{className:`segmented`,role:`radiogroup`,"aria-label":`Wording view`,children:[[`changes`,`Show changes`],[`clean`,`Qualified text`]].map(([r,i])=>(0,k.jsxs)(`label`,{className:t===r?`segment segment-on`:`segment`,children:[(0,k.jsx)(`input`,{type:`radio`,name:`wording-view`,value:r,checked:t===r,onChange:()=>{n(r),e?.()}}),i]},r))})]}),t===`changes`?(0,k.jsx)(`ol`,{className:`change-rows`,"aria-label":`How each part of the AI wording changed`,children:Xu.map(e=>(0,k.jsxs)(`li`,{className:`change-row state-${e.state}`,"data-change":e.id,children:[(0,k.jsxs)(`div`,{className:`change-ai`,children:[(0,k.jsx)(`span`,{className:`change-label`,children:`AI said`}),e.aiSaid?(0,k.jsx)(`span`,{className:`change-ai-text`,children:e.aiSaid}):(0,k.jsx)(`span`,{className:`change-none`,children:`Not stated`})]}),(0,k.jsx)(_i,{className:`change-arrow`,"aria-hidden":`true`,size:20}),(0,k.jsxs)(`div`,{className:`change-qualified`,children:[(0,k.jsx)(`span`,{className:`change-label`,children:`Qualified`}),(0,k.jsx)(`span`,{className:`change-q-text`,children:e.qualified}),(0,k.jsxs)(`span`,{className:`change-why`,children:[(0,k.jsx)(`span`,{className:`state-badge state-${e.state}`,children:e.stateLabel}),` `,e.why]}),(0,k.jsxs)(`span`,{className:`change-basis`,children:[`Basis:`,` `,e.basis.map((e,t)=>(0,k.jsxs)(`span`,{className:`basis basis-${e.record}`,children:[t>0?`; `:``,(0,k.jsx)(`span`,{className:`claim-id`,children:e.label}),` `,e.detail]},e.label))]})]})]},e.id))}):(0,k.jsxs)(`div`,{className:`qualified-clean`,children:[(0,k.jsx)(`p`,{className:`wording-label`,children:Ku}),(0,k.jsx)(`p`,{className:`wording-qualified`,children:Xu.map((e,t)=>(0,k.jsxs)(`span`,{children:[t>0?` `:``,(0,k.jsx)(`span`,{className:`wording-segment state-${e.state}`,children:e.qualified})]},e.id))})]}),(0,k.jsx)(`p`,{className:`button-row`,children:(0,k.jsx)(`button`,{type:`button`,className:`button-secondary`,onClick:()=>{e?.(),r.copy(qu)},children:`Copy qualified wording`})}),(0,k.jsx)(`p`,{role:`status`,className:`status-line`,children:r.state===`copied`?`Qualified wording copied.`:``}),r.state===`fallback`?(0,k.jsx)(Qu,{text:qu,label:`Qualified wording`}):null]})}var $u=`Your exploration`;function J({inspected:e}){let t=El(e,dl),n=El(e,fl),r=El(e,pl),i=t===dl.length&&n===fl.length&&r===pl.length,a=Object.entries(ml).filter(([t])=>e.includes(t)),o=[[`Claims inspected`,t,dl.length],[`Evidence paths reviewed`,n,fl.length],[`Boundaries identified`,r,pl.length]];return(0,k.jsxs)(`section`,{className:`exploration`,"aria-labelledby":`exploration-heading`,"data-complete":i?`true`:void 0,children:[(0,k.jsx)(`h2`,{id:`exploration-heading`,children:$u}),(0,k.jsx)(`dl`,{className:`exploration-counts`,children:o.map(([e,t,n])=>(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:e}),(0,k.jsxs)(`dd`,{children:[t,` of `,n]})]},e))}),i?(0,k.jsxs)(`p`,{className:`exploration-complete`,children:[(0,k.jsxs)(`strong`,{children:[hl,`.`]}),` Qualified assessment available. Operational actions executed: 0.`]}):(0,k.jsx)(`p`,{className:`exploration-hint`,children:`Open each highlighted phrase to find where the evidence changes.`}),a.length>0?(0,k.jsx)(`ul`,{className:`exploration-insights`,"aria-label":`Review insights`,children:a.map(([,e])=>(0,k.jsx)(`li`,{children:e},e))}):null]})}function Y({current:e}){let t=Tt(),n=(0,_.useRef)(null),r=xo.findIndex(t=>t.id===e);function i(e){if(e.key!==`ArrowRight`&&e.key!==`ArrowLeft`)return;let i=xo[r+(e.key===`ArrowRight`?1:-1)];i&&(e.preventDefault(),t(i.path),requestAnimationFrame(()=>{n.current?.querySelector(`[data-step-link="${i.id}"]`)?.focus()}))}return(0,k.jsx)(`nav`,{className:`review-steps no-print`,"aria-label":`Review steps`,children:(0,k.jsx)(`ol`,{ref:n,onKeyDown:i,children:xo.map((e,t)=>{let n=t<r?`before`:t===r?`current`:`after`;return(0,k.jsx)(`li`,{className:`review-step-item step-${n}`,children:(0,k.jsxs)(E,{to:e.path,"data-step-link":e.id,"aria-current":n===`current`?`step`:void 0,"aria-label":`Step ${t+1} of ${xo.length}: ${e.label}. ${e.summary}`,children:[(0,k.jsx)(`span`,{className:`step-number`,"aria-hidden":`true`,children:n===`before`?(0,k.jsx)(ji,{size:16,strokeWidth:2.5}):t+1}),(0,k.jsxs)(`span`,{className:`step-text`,children:[(0,k.jsx)(`span`,{className:`step-label`,children:e.label}),(0,k.jsx)(`span`,{className:`step-summary`,children:e.summary})]})]})},e.id)})})})}function X({summary:e,children:t,className:n,defaultOpen:r=!1}){let[i,a]=(0,_.useState)(r),o=(0,_.useId)();return(0,k.jsxs)(`div`,{className:n?`disclosure ${n}`:`disclosure`,children:[(0,k.jsxs)(`button`,{type:`button`,className:`disclosure-button`,"aria-expanded":i,"aria-controls":o,onClick:()=>a(e=>!e),children:[e,(0,k.jsx)(Ni,{className:`disclosure-chevron`,"aria-hidden":`true`,size:16})]}),(0,k.jsx)(`div`,{id:o,className:`disclosure-panel`,hidden:!i,children:t})]})}function ed(){return(0,k.jsx)(`ul`,{className:`state-legend`,"aria-label":`What the underlines mean`,children:cl.map(e=>(0,k.jsxs)(`li`,{children:[(0,k.jsx)(`span`,{className:`state-swatch state-${e.state}`,"aria-hidden":`true`,children:`Abc`}),(0,k.jsx)(`span`,{children:e.label}),(0,k.jsxs)(`span`,{className:`visually-hidden`,children:[`, shown with a `,e.line]})]},e.state))})}function td(){let e=il();return(0,k.jsx)(`dl`,{className:`verdict-key`,children:pc.map(t=>(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:(0,k.jsx)(Kl,{verdict:t})}),(0,k.jsx)(`dd`,{children:xu(e,t)})]},t))})}function nd({defaultOpen:e=!1}){return(0,k.jsxs)(X,{className:`verdict-key-disclosure`,summary:`What the results mean`,defaultOpen:e,children:[(0,k.jsx)(td,{}),(0,k.jsx)(`p`,{className:`key-note`,children:`Missing evidence is not contradiction. Only Contradicted means evidence rejects a claim.`})]})}var rd=`No Experiment C proposition profile is stored for this library record. Recorded reference counts come from the frozen verifier summary on the matched claim.`;function id(e,t,n){let r=n?.frozen_experiment_c;if(r)return{source:`scenario_frozen_experiment_c`,evidenceCount:r.evidence_ids.length,assertionCount:r.assertion_ids.length,unresolvedLabels:[...r.unresolved_dependencies],checks:r.proposition_checks};if(t.exact_ccb_match){let n=e.getBundle().claim_library.benchmark_claims.find(e=>e.claim_id===t.exact_ccb_match);if(n){let e=n.frozen_verifier;return{source:`frozen_verifier_summary`,evidenceCount:e.evidence_ids.length,assertionCount:e.assertion_ids.length,unresolvedLabels:[...e.unresolved_dependencies],checks:[]}}}return{source:`none`,evidenceCount:0,assertionCount:0,unresolvedLabels:[],checks:[]}}function ad(e){return e?wo[e]??e:null}function od(e,t){return e.propositions.map(e=>{let n=t.find(t=>t.subject===e.subject&&t.predicate===e.predicate&&t.object===e.object);return{subject:e.subject,predicate:e.predicate,predicatePlain:Co[e.predicate]??e.predicate,object:e.object,sourceScope:e.source_scope,identityScope:e.identity_scope,componentVerdict:n?.verdict??null,dependencies:n?.unresolved_dependencies??[],lifecycle:ad(n?.lifecycle_state??null)}})}function sd(e,t,n){return`${e} ${e===1?t:n}`}function cd(e){switch(e.treatment){case`curated_mapping`:return`Curated scenario mapping`;case`scenario_entity`:return`Scenario entity reference`;case`organisation_boundary`:return`Organisation-specific boundary`;case`policy_boundary`:return`Human and policy boundary`}}function ld(e){return e.map((e,t)=>{let n=e.dependencies.length>0?` Dependency: ${e.dependencies.join(`, `)}.`:``;return`Proposition ${t+1}: ${e.subject} ${e.predicatePlain} ${e.object}.${n}`}).join(` `)}function ud(e,t,n,r){let i=_o[e.ending];if(e.ending===`evidence_available`){let e=r?` Lifecycle: ${r}.`:``;return`${i.detail}. ${sd(t,`recorded evidence reference`,`recorded evidence references`)}. ${sd(n,`recorded assertion reference`,`recorded assertion references`)}.${e}`}return!e.boundaryStatus||e.boundaryStatus===i.detail?i.detail:`${i.detail}. ${e.boundaryStatus}.`}function dd(e){let t=_o[e.ending];return{phrase:e,kind:`boundary`,exactText:null,clId:null,ccbId:null,exactMatchCcb:null,displayedSource:`Not applicable`,displayedVerdict:null,profileNote:null,propositions:[],evidenceCount:null,assertionCount:null,unresolvedCount:null,unresolvedLabels:[],lifecycleSummary:null,availabilitySource:`none`,connector:t.connector,stages:[{title:`Illustrative AI phrase`,body:e.text},{title:cd(e),body:e.treatmentLabel},{title:`Recorded verdict`,body:`Not applicable. No verifier verdict.`},{title:t.heading,body:ud(e,0,0,null)}]}}function fd(e,t){if(!t.clId)return dd(t);let n=e.practitionerVerdict(t.clId);if(!n||!n.verdict)throw Error(`No recorded practitioner verdict for ${t.clId}.`);let r=e.getBundle(),i=r.claim_library.demonstrator_claims.find(e=>e.cl_id===t.clId);if(!i)throw Error(`Missing registered claim ${t.clId}.`);let a=id(e,i,Zc(r,t.clId));if(t.ending===`evidence_available`&&a.evidenceCount<1)throw Error(`${t.clId} is marked evidence available but the recorded result has no evidence ids.`);let o=od(i,a.checks),s=[...new Set(o.map(e=>e.lifecycle).filter(e=>e!==null))],c=t.ending===`evidence_available`&&s.length>0?s.join(`, `):null,l=a.source===`frozen_verifier_summary`?rd:null,u=_o[t.ending],d=`${n.label}. ${mc[n.verdict]}.${l?` ${l}`:``}`,f=[{title:`Illustrative AI phrase`,body:t.text},{title:cd(t),body:t.treatmentLabel},{title:`Exact registered claim`,body:i.exact_text},{title:`Atomic proposition`,body:ld(o)},{title:`Recorded verdict`,body:d},{title:u.heading,body:ud(t,a.evidenceCount,a.assertionCount,c)}];return{phrase:t,kind:`claim`,exactText:i.exact_text,clId:i.cl_id,ccbId:t.ccbId??null,exactMatchCcb:i.exact_ccb_match,displayedSource:n.label,displayedVerdict:n.verdict,profileNote:l,propositions:o,evidenceCount:a.evidenceCount,assertionCount:a.assertionCount,unresolvedCount:a.unresolvedLabels.length,unresolvedLabels:a.unresolvedLabels,lifecycleSummary:c,availabilitySource:a.source,connector:u.connector,stages:f}}var pd=[`SUPPORTED`,`SOURCE_SUPPORTED`],md={UNRESOLVED:`No accepted assertion decides it`,INSUFFICIENT_COVERAGE:`Required coverage is absent`,NO_ANSWER:`The query cannot produce this answer`,CONTRADICTED:`Validated evidence rejects it`};function hd(e,t,n){return`${e} ${e===1?t:n}`}function gd(e,t){let n=e.propositions.length,r=e.propositions.map(e=>e.componentVerdict).filter(e=>e!==null),i=e.propositions.find(e=>e.componentVerdict===`UNRESOLVED`)?.subject??null;if(r.length>0){let e=r.filter(e=>pd.includes(e)).length;return e===n?{state:`ok`,detail:`${e} of ${n} reach evidence`,unresolvedSubject:i}:e>0?{state:`part`,detail:`${e} of ${n} reach evidence`,unresolvedSubject:i}:{state:`stop`,detail:t??md[r[0]]??`Not reached`,unresolvedSubject:i}}let a=e.displayedVerdict;return a&&pd.includes(a)?{state:`ok`,detail:`${n} of ${n} ${n===1?`reaches`:`reach`} evidence`,unresolvedSubject:i}:a===`PARTIALLY_SUPPORTED`?{state:`part`,detail:`Some reach evidence`,unresolvedSubject:i}:{state:`stop`,detail:t??(a?md[a]:null)??`Not reached`,unresolvedSubject:i}}function _d(e,t,n,r){let i=[];n&&i.push({id:`phrase`,label:`AI phrase`,state:`ok`,detail:`Illustrative AI`});let a=_o[e.phrase.ending];if(!e.clId)return i.push({id:`claim`,label:`Registered claim`,state:`stop`,detail:a.detail},{id:`proposition`,label:`Proposition`,state:`none`,detail:`Not reached`},{id:`evidence`,label:`Evidence`,state:`none`,detail:`Not reached`},{id:`source`,label:`Source`,state:`none`,detail:`Not reached`}),{steps:i,note:e.phrase.treatment===`organisation_boundary`?`Public CTI cannot establish this. Local organisational evidence is needed.`:e.phrase.treatment===`policy_boundary`?`Evidence can qualify a claim. It cannot authorise action.`:`This phrase is not mapped to a registered claim, so the verifier did not check it.`};let o=e.phrase.id===`E`&&r;i.push({id:`claim`,label:`Registered claim`,state:`ok`,detail:o?`${e.clId}, narrower than the phrase`:e.clId});let s=gd(e,r&&e.phrase.ending!==`evidence_available`?a.detail:null);if(i.push({id:`proposition`,label:`Proposition`,state:s.state,detail:s.detail}),s.state===`stop`)return i.push({id:`evidence`,label:`Evidence`,state:`none`,detail:`Not reached`},{id:`source`,label:`Source`,state:`none`,detail:`Not reached`}),{steps:i,note:`The path stops before any source. Missing evidence is not contradiction.`};let c=s.state===`part`,l=t?c?`Supports one part only`:`Stored excerpt`:(e.evidenceCount??0)>0?hd(e.evidenceCount??0,`evidence reference`,`evidence references`):`No stored excerpt`,u=t||(e.evidenceCount??0)>0?c?`part`:`ok`:`none`;return i.push({id:`evidence`,label:`Evidence`,state:u,detail:l}),i.push({id:`source`,label:`Source`,state:u===`none`?`none`:u,detail:t?.publisher&&t.publisher!==`Not recorded`?t.publisher:`Not recorded`}),{steps:i,note:c?`${s.unresolvedSubject?`The ${s.unresolvedSubject} part`:`The unsupported part`} stops at its proposition. Missing evidence is not contradiction.`:null}}function vd(e,t,n){let r=t.phrase,i=t.displayedSource,a=t.clId?_u(e,r,i):null,o=t.clId?gu(e,t.clId,i):null,{steps:s,note:c}=_d(t,o,n.flagship,n.flagship),l=ol(t.displayedVerdict,r.treatment),u=s.some(e=>e.id===`proposition`&&e.state===`part`),d=n.meaning??(n.flagship?bo[r.id]:t.displayedVerdict?xu(e,t.displayedVerdict):`No practitioner-facing recorded result is available for this registered claim.`);return{key:n.flagship?r.id:t.clId??r.id,quote:n.flagship?r.text:t.exactText??r.text,state:l,verdict:t.displayedVerdict,boundaryLabel:t.displayedVerdict||l!==`local`&&l!==`policy`&&l!==`entity`?null:sl[l],meaning:d,registeredClaim:n.flagship?t.exactText:null,clId:t.clId,ccbId:t.ccbId??t.exactMatchCcb,sourceLabel:t.clId?bu(e,i):`No verifier verdict`,technicalSource:i,curated:n.flagship&&r.treatment===`curated_mapping`,mappingNote:n.flagship?r.explanation:null,excerpt:o,excerptCaption:o&&u?`This excerpt supports one part only: ${o.propositionPlain}.`:null,noExcerptReason:o?null:t.clId?`No stored excerpt reaches this claim.`:`Not a verifier claim, so there is no evidence excerpt.`,reach:s,reachNote:c,propositions:t.propositions,profileNote:t.profileNote,evidenceCount:t.evidenceCount,assertionCount:t.assertionCount,review:a}}function yd(e,t){return vd(e,fd(e,t),{flagship:!0})}var bd={check:`check-heading`,qualify:`wording-heading`,decide:`human-decision-heading`};function xd(e){let t=window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches;document.getElementById(e)?.scrollIntoView?.({block:`start`,behavior:t?`auto`:`smooth`})}function Sd(e){let t=e?.phrase;return vo.some(e=>e.id===t)?t:null}function Cd(){let{step:e}=Dt(),t=So(e);return t===null?(0,k.jsx)(Yt,{to:`/review/ai-incident`,replace:!0}):(0,k.jsx)(wd,{step:t})}function wd({step:e}){let t=St(),n=ei(e=>e.mode===`guided`),r=(0,_.useRef)(e);return(0,_.useEffect)(()=>{let e=Sd(t.state);e&&$a.getState().select(e)},[t.state]),(0,_.useEffect)(()=>{r.current!==e&&(r.current=e,(document.scrollingElement??document.documentElement).scrollTop=0,n||document.getElementById(bd[e])?.focus({preventScroll:!0}))},[e,n]),(0,k.jsxs)(`article`,{className:`incident-page`,"data-step":e,children:[(0,k.jsxs)(`header`,{className:`incident-head`,children:[(0,k.jsxs)(`div`,{className:`incident-meta`,children:[(0,k.jsxs)(`p`,{className:`eyebrow`,children:[`Synthetic scenario · Incident `,(0,k.jsx)(`span`,{className:`claim-id`,children:go.incidentId})]}),(0,k.jsxs)(`p`,{className:`badge-row`,children:[(0,k.jsx)(Pl,{type:`SYNTHETIC_SCENARIO`}),(0,k.jsx)(Pl,{type:`ILLUSTRATIVE_AI_ASSESSMENT`}),(0,k.jsx)(Pl,{type:`CURATED_MAPPING`})]})]}),(0,k.jsx)(`h1`,{children:`AI Incident Assessment Review`}),(0,k.jsxs)(`p`,{className:`lede`,children:[`An AI assistant drafted an assessment of a suspicious Zimbra login at `,go.organisation,`, a synthetic organisation. Check each phrase against the recorded evidence, qualify the wording, then decide how far to rely on it.`]})]}),(0,k.jsx)(Td,{}),(0,k.jsx)(Y,{current:e}),e===`check`?(0,k.jsx)(Ed,{}):null,e===`qualify`?(0,k.jsxs)(`section`,{className:`review-step`,"aria-label":`Qualify wording`,children:[(0,k.jsx)(q,{}),(0,k.jsxs)(`p`,{className:`step-actions no-print`,children:[(0,k.jsxs)(E,{className:`button-quiet`,to:`/review/ai-incident`,children:[(0,k.jsx)(hi,{"aria-hidden":`true`,size:18}),`Back to claims`]}),(0,k.jsxs)(E,{className:`button`,to:`/review/ai-incident/decide`,children:[`Decide and record`,(0,k.jsx)(_i,{"aria-hidden":`true`,size:18})]})]})]}):null,e===`decide`?(0,k.jsxs)(`section`,{className:`review-step`,"aria-label":`Decide and record`,children:[(0,k.jsx)(Iu,{}),(0,k.jsx)(`p`,{className:`step-actions step-actions-start no-print`,children:(0,k.jsxs)(E,{className:`button-quiet`,to:`/review/ai-incident/qualify`,children:[(0,k.jsx)(hi,{"aria-hidden":`true`,size:18}),`Back to wording`]})})]}):null]})}function Td(){let e=[[`Organisation`,go.organisation,!1],[`Asset`,go.asset,!0],[`Service`,go.service,!1],[`Detection source`,go.detectionSource,!1],[`Priority`,`${go.priority} priority`,!1],[`Review state`,go.reviewState,!1]];return(0,k.jsxs)(`section`,{className:`incident-strip`,"aria-label":`Synthetic incident context`,children:[(0,k.jsx)(`dl`,{children:e.map(([e,t,n])=>(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:e}),(0,k.jsx)(`dd`,{className:n?`claim-id`:void 0,children:t})]},e))}),(0,k.jsxs)(`details`,{className:`incident-more`,children:[(0,k.jsxs)(`summary`,{children:[`Synthetic observations (`,go.observations.length,`)`]}),(0,k.jsx)(`ul`,{"aria-label":`Synthetic observations`,children:go.observations.map(e=>(0,k.jsx)(`li`,{children:e},e))}),(0,k.jsxs)(`p`,{className:`muted`,children:[go.organisationLabel,`. `,go.fieldNote]})]})]})}function Ed(){let e=il(),t=eo(e=>e.selected),n=eo(e=>e.inspected),r=eo(e=>e.select),i=ei(e=>e.mode===`guided`),a=ei(e=>e.chapterIndex),o=i?Hr[a]:void 0,s=o?.to===`/review/ai-incident`?o.focus??null:null,[c,l]=(0,_.useState)(!1),u=(0,_.useRef)(null),d=vo.find(e=>e.id===t)??null,f=(0,_.useMemo)(()=>d?yd(e,d):null,[e,d]),p=(0,_.useMemo)(()=>d&&f?_u(e,d,f.technicalSource):null,[e,d,f]);(0,_.useEffect)(()=>{if(!s||!window.matchMedia?.(`(min-width: 960px)`).matches)return;let e=document.querySelector(`[data-tour-target="${s}"]`),t=window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches;e?.scrollIntoView?.({block:`nearest`,behavior:t?`auto`:`smooth`})},[s,t]);function m(e){u.current=e,l(!0)}function h(e){r(e),window.matchMedia?.(`(max-width: 959px)`).matches&&requestAnimationFrame(()=>xd(`selected-claim`))}let g=f&&d?`${yo[d.id]}: ${f.verdict?mc[f.verdict]:f.boundaryLabel??``}`:``;return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsxs)(`section`,{className:`review-step step-check`,"aria-labelledby":`check-heading`,children:[(0,k.jsxs)(`div`,{className:`step-head`,children:[(0,k.jsx)(`h2`,{id:`check-heading`,tabIndex:-1,children:`Check each claim`}),i?null:(0,k.jsxs)(`p`,{children:[(0,k.jsx)(O,{"aria-hidden":`true`,size:18,className:`inline-icon`}),` Select an underlined phrase. The panel shows the claim it was checked against, the recorded result, and how far the evidence reaches.`]})]}),(0,k.jsxs)(`div`,{className:`check-layout`,children:[(0,k.jsxs)(`div`,{className:`assessment-col`,children:[(0,k.jsxs)(`section`,{className:`assessment-card`,"aria-labelledby":`assessment-heading`,"data-origin":`ILLUSTRATIVE_UI`,"data-presentation":`ILLUSTRATIVE_AI_ASSESSMENT`,"data-tour-target":`paragraph`,"data-tour-active":s===`paragraph`?`true`:void 0,children:[(0,k.jsxs)(`div`,{className:`card-head`,children:[(0,k.jsx)(`h3`,{id:`assessment-heading`,className:`card-heading`,children:`The assessment under review`}),(0,k.jsx)(`p`,{className:`muted`,children:mo})]}),(0,k.jsx)(ul,{selectedId:t,onSelect:h}),(0,k.jsx)(ed,{})]}),(0,k.jsx)(nd,{}),(0,k.jsx)(J,{inspected:n})]}),(0,k.jsxs)(`div`,{className:`panel-col`,id:`selected-claim`,children:[(0,k.jsx)(`p`,{className:`visually-hidden`,role:`status`,children:g}),f?(0,k.jsx)(Zl,{model:f,kicker:`Selected phrase`,level:3,onInspect:p?m:void 0,onInspectProposition:p?(e,t)=>m(t):void 0,tourTarget:s===`panel`||s===`reach`?s:null}):(0,k.jsxs)(`div`,{className:`claim-panel claim-panel-empty`,"data-tour-target":`panel`,children:[(0,k.jsx)(O,{"aria-hidden":`true`,size:28}),(0,k.jsx)(`p`,{children:`Select an underlined phrase to see what the evidence supports.`})]}),(0,k.jsx)(`p`,{className:`panel-back`,children:(0,k.jsx)(`button`,{type:`button`,className:`text-button`,onClick:()=>xd(`assessment-heading`),children:`Choose another phrase`})})]})]})]}),p?(0,k.jsx)(Vu,{review:p,onShowProfile:m},p.phrase.id):null,(0,k.jsx)(`p`,{className:`step-actions no-print`,children:(0,k.jsxs)(E,{className:`button`,to:`/review/ai-incident/qualify`,children:[`Qualify wording`,(0,k.jsx)(_i,{"aria-hidden":`true`,size:18})]})}),(0,k.jsx)(Eu,{review:p,open:c,onClose:()=>l(!1),returnFocus:u})]})}function Dd(){return(0,k.jsxs)(`div`,{className:`reading-guide`,children:[(0,k.jsx)(`ul`,{children:Qn.map(e=>(0,k.jsxs)(`li`,{children:[(0,k.jsx)(Su,{origin:e.origin}),(0,k.jsx)(`p`,{children:e.text})]},e.origin))}),(0,k.jsx)(`p`,{className:`legend-caption`,children:`Illustrative presentation types, not separate origins`}),(0,k.jsxs)(`ul`,{className:`chip-row`,"aria-label":`Illustrative presentation types`,children:[(0,k.jsx)(`li`,{children:(0,k.jsx)(Pl,{type:`SYNTHETIC_SCENARIO`})}),(0,k.jsx)(`li`,{children:(0,k.jsx)(Pl,{type:`CURATED_MAPPING`})})]})]})}function Od(){return(0,k.jsx)(X,{className:`read-demo`,summary:`How to read this demo`,children:(0,k.jsx)(Dd,{})})}var kd=[Bl.PUBLIC_SOURCE,Bl.REGISTERED_EXACT_TEMPLATE,Bl.FROZEN_VERIFIER,Bl.JUSTIFICATION_PROFILE,Ll.judgment,Bl.CONCEPTUAL_FUTURE];function Ad(e){return e.startsWith(`Future`)?`dashed`:e===`Not implemented`?`dotted`:e===`Demonstration-only`?`dashed`:`solid`}function jd(){return(0,k.jsxs)(`section`,{className:`system-map`,id:`system-map`,"aria-labelledby":`system-map-heading`,children:[(0,k.jsx)(`h2`,{id:`system-map-heading`,children:`How the proposed system works`}),(0,k.jsx)(`p`,{children:`The line is a reading of the prototype. It is not a live pipeline.`}),(0,k.jsx)(`ol`,{className:`system-map-layers`,children:qr.map((e,t)=>(0,k.jsxs)(`li`,{className:`system-map-layer line-${Ad(e.status)}`,children:[(0,k.jsx)(Il,{icon:kd[t]??Ll.evidence}),(0,k.jsx)(`span`,{className:`system-map-label`,children:e.label}),(0,k.jsx)(`span`,{className:`system-map-status`,children:e.status}),(0,k.jsx)(`span`,{className:`system-map-note`,children:e.note})]},e.id))}),(0,k.jsx)(`ul`,{"aria-label":`System map status language`,children:Vr.map(e=>(0,k.jsx)(`li`,{children:e},e))}),Jr.map(e=>(0,k.jsx)(`p`,{children:e},e))]})}var Md=[[`Source-supported`,`A recorded source supports the statement inside that source’s scope.`],[`Partially supported`,`Part of the claim is supported and part remains unresolved.`],[`Proposed`,`The assertion is recorded and has not been accepted as validated fact.`],[`Unresolved`,`Required evidence or a dependency is absent. Absence is not contradiction.`],[`Curated mapping`,`A person prepared this association for the demonstrator.`],[`Profile context`,`Additional context for the justification profile. It is not verifier evidence.`]];function Nd(){return(0,k.jsx)(`dl`,{className:`term-legend`,"aria-label":`Short definitions`,children:Md.map(([e,t])=>(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:e}),(0,k.jsx)(`dd`,{children:t})]},e))})}var Pd=[[`about-status`,`What is real and what is not`],[`system-map`,`How the proposed system works`],[`about-results`,`What the results mean`],[`about-terms`,`Short definitions`],[`about-provenance`,`Data provenance`],[`about-contract`,`Input-contract limitation`],[`about-ethics`,`Ethics and feedback`],[`about-reading`,`How to read this demo`]];function Fd(e){let t=document.getElementById(e);if(!t)return;let n=t.querySelector(`h2`)??t;n.setAttribute(`tabindex`,`-1`);let r=window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches;t.scrollIntoView?.({block:`start`,behavior:r?`auto`:`smooth`}),n.focus({preventScroll:!0})}function Id(){let e=il(),t=e.getBundle(),n=Gc(),r=[{id:`implemented`,label:`Implemented or frozen`,heading:`What is implemented or frozen`,items:[`Static data snapshot`,`40 registered exact templates`,`50 benchmark references`,`19 exact CL–CCB overlaps`,`Frozen verifier records (run of ${yu(e)})`,`Recorded demonstrator results`,`Recorded justification profiles`,`Seven epistemic verdicts`,`Six categorical justification dimensions`,`Graph writes in the source captures: ${t.package_metadata.graph_writes_in_source_captures}`]},{id:`illustrative`,label:`Synthetic or illustrative`,heading:`What is synthetic or illustrative`,items:[`Southern Cross Utilities`,`The simulated incident and asset`,`The illustrative AI assessment`,`Curated phrase mapping`,`Qualified wording`,`Public and local guidance`,`Assertion-journey narration`]},{id:`future`,label:`Conceptual future`,heading:`What is conceptual future capability`,items:[`Live claim normalisation`,`SIEM or XDR integration`,`Local telemetry`,`A policy engine`,`Operational connectors`,`Partner-specific integration`,`Automatic qualification`,`A lifecycle management console`]},{id:`not-implemented`,label:`Not implemented`,heading:`What is not implemented`,items:[`Arbitrary free-text verification`,`Live Neo4j`,`A live language model`,`Private telemetry`,`Organisational exposure assessment`,`Operational action`,`Performance improvement claims`,`Formal practitioner-study results`]}];return(0,k.jsxs)(`article`,{className:`about-page`,children:[(0,k.jsx)(`h1`,{children:`About and limitations`}),(0,k.jsx)(`p`,{className:`lede`,children:`CTI Evidence Studio is a static research prototype. It shows how recorded public evidence can qualify an AI assessment before a person decides how far to rely on it.`}),(0,k.jsxs)(`nav`,{className:`page-contents`,"aria-label":`On this page`,children:[(0,k.jsx)(`h2`,{className:`contents-heading`,children:`On this page`}),(0,k.jsx)(`ul`,{children:Pd.map(([e,t])=>(0,k.jsx)(`li`,{children:(0,k.jsx)(`button`,{type:`button`,className:`text-button`,onClick:()=>Fd(e),children:t})},e))})]}),(0,k.jsxs)(`section`,{id:`about-status`,className:`about-section`,"aria-labelledby":`about-status-heading`,children:[(0,k.jsx)(`h2`,{id:`about-status-heading`,children:`What is real and what is not`}),(0,k.jsx)(`div`,{className:`status-grid`,children:r.map((e,t)=>(0,k.jsxs)(`section`,{id:e.id,className:`status-tile status-${e.id}`,"aria-labelledby":`${e.id}-heading`,children:[(0,k.jsxs)(`p`,{className:`status-label`,children:[(0,k.jsx)(Il,{icon:Wl[t]}),e.label]}),(0,k.jsx)(`h3`,{id:`${e.id}-heading`,children:e.heading}),(0,k.jsx)(`ul`,{children:e.items.map(e=>(0,k.jsx)(`li`,{children:e},e))})]},e.id))})]}),(0,k.jsx)(jd,{}),(0,k.jsxs)(`section`,{id:`about-results`,className:`about-section`,"aria-labelledby":`about-results-heading`,children:[(0,k.jsx)(`h2`,{id:`about-results-heading`,children:`What the results mean`}),(0,k.jsx)(td,{}),(0,k.jsx)(`p`,{className:`muted`,children:`Missing evidence is not contradiction. Only Contradicted means evidence rejects a claim.`})]}),(0,k.jsxs)(`section`,{id:`about-terms`,className:`about-section`,"aria-labelledby":`about-terms-heading`,children:[(0,k.jsx)(`h2`,{id:`about-terms-heading`,children:`Short definitions`}),(0,k.jsx)(Nd,{})]}),(0,k.jsxs)(`section`,{id:`about-provenance`,className:`about-section`,"aria-labelledby":`about-provenance-heading`,children:[(0,k.jsx)(`h2`,{id:`about-provenance-heading`,children:`Data provenance`}),(0,k.jsxs)(`dl`,{className:`evidence-facts`,children:[(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Package ID`}),(0,k.jsx)(`dd`,{children:t.package_metadata.package_id})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Snapshot SHA-256`}),(0,k.jsx)(`dd`,{className:`claim-id wrap-id`,children:n.snapshotSha256})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Baseline signature`}),(0,k.jsx)(`dd`,{className:`claim-id wrap-id`,children:n.baselineSignature})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Profile version`}),(0,k.jsx)(`dd`,{children:n.profileFunctionVersion})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Review status`}),(0,k.jsx)(`dd`,{children:t.package_metadata.review_status_on_frozen_profiles})]})]})]}),(0,k.jsxs)(`section`,{id:`about-contract`,className:`about-section`,"aria-labelledby":`about-contract-heading`,children:[(0,k.jsx)(`h2`,{id:`about-contract-heading`,children:`Current input-contract limitation`}),(0,k.jsx)(`p`,{children:`Natural-language interpretation remains limited.`}),(0,k.jsx)(`p`,{children:`40 exact registered templates. 50 benchmark references. 19 exact overlaps.`}),(0,k.jsxs)(`details`,{className:`audit-details`,children:[(0,k.jsx)(`summary`,{children:`Research evaluation details`}),(0,k.jsx)(`p`,{children:`31 wording misses sit outside the 19 exact overlaps.`}),(0,k.jsx)(`p`,{children:`22/50 recorded agreement. This is not a generic factual-accuracy score for the knowledge graph. The recorded result is heavily affected by exact-template mismatch between the registries.`}),(0,k.jsx)(`p`,{children:`Technical labels such as Frozen Experiment C stay in audit disclosures. A benchmark reference stays audit-only.`})]})]}),(0,k.jsxs)(`section`,{id:`about-ethics`,className:`about-section`,"aria-labelledby":`about-ethics-heading`,children:[(0,k.jsx)(`h2`,{id:`about-ethics-heading`,children:`Ethics and feedback boundary`}),(0,k.jsx)(`p`,{children:`Feedback on this prototype is formative. It is not the formal practitioner study. The app collects no identity and does not transmit the local review. An external feedback form stays separate.`})]}),(0,k.jsxs)(`section`,{id:`about-reading`,className:`about-section`,"aria-labelledby":`about-reading-heading`,children:[(0,k.jsx)(`h2`,{id:`about-reading-heading`,children:`How to read this demo`}),(0,k.jsx)(Dd,{})]})]})}var Ld=[{title:`Contextual object`,entered:`The Microsoft public report and its exact stored evidence span enter the review.`,recorded:`The span is recorded as verifier evidence.`,changed:`The stored characters stay unchanged.`,unchanged:`The report is not rewritten.`,use:`A public source is available for inspection.`},{title:`Assertion-generating mechanism`,entered:`A source observation and the illustrative AI sentence enter.`,recorded:`The alias relation is recorded from the source.`,changed:`The synthetic sentence does not become a verifier claim by itself.`,unchanged:`No live model is called.`,use:`The mechanism is illustrative.`},{title:`Managed assertion`,entered:`The alias proposition enters with its source scope.`,recorded:`The assertion receives a stable identifier, a source-naming modality, and a source-statement factuality.`,changed:`The evidence reference is attached.`,unchanged:`The APT28 proposition is not accepted.`,use:`The managed assertion can be inspected.`,codes:`Modality SOURCE_NAMING · Factuality SOURCE_STATEMENT`},{title:`Lifecycle and validation`,entered:`The alias assertion enters as proposed.`,recorded:`Lifecycle stays proposed. The profile validation state stays proposed.`,changed:`The CVE/CWE example can contrast an automatically validated lifecycle.`,unchanged:`Human review does not change PROPOSED to human validated.`,use:`Validation state is categorical.`,codes:`Lifecycle PROPOSED · Contrast AUTOMATICALLY_VALIDATED`},{title:`Assertion relations`,entered:`The unresolved APT28 dependency and the proposed AIVD/MIVD distinction enter.`,recorded:`Verifier evidence and profile context stay in separate sections.`,changed:`The truncated excerpt stays truncated.`,unchanged:`The profile context is not promoted to verifier evidence.`,use:`The relation remains unresolved.`,codes:`Profile relation DISTINCT_FROM (proposed)`},{title:`Current-use eligibility`,entered:`The reviewer considers threat hunting, an internal note, public attribution, or operational action.`,recorded:`Eligibility is simulated through the flagship human review.`,changed:`No policy engine records a new eligibility state.`,unchanged:`The PoC does not create a revalidation task.`,use:`Use depends on the human judgment.`},{title:`Human-guided operational use`,entered:`A person may treat the supported naming as a qualified lead.`,recorded:`The summary can record seek-more-evidence or escalation.`,changed:`No operational connector runs.`,unchanged:`No blocking, isolation, or patching is executed.`,use:`No operational action is justified by this PoC alone.`}],Rd=[`Qualified lead`,`Internal briefing`,`Seek more evidence`,`Escalation`,`No operational action in the PoC.`],zd=5;function Bd(){let[e,t]=(0,_.useState)(0),[n,r]=(0,_.useState)(!1),[i,a]=(0,_.useState)(!1),o=Ld[e]??Ld[0],s=Ld.length-1;return(0,k.jsxs)(`article`,{className:`journey-page`,children:[(0,k.jsx)(`h1`,{children:`Assertion lifecycle mapping`}),(0,k.jsx)(`p`,{className:`lede`,children:`This PoC demonstrates the verification and use-eligibility segment of the broader Assertion Lifecycle System. It does not implement the complete lifecycle-management framework.`}),(0,k.jsxs)(`div`,{className:`journey-layout`,children:[(0,k.jsx)(`ol`,{className:`journey-stages`,"aria-label":`Assertion journey`,children:Ld.map((n,r)=>(0,k.jsx)(`li`,{className:r<e?`stage-before`:r===e?`stage-current`:`stage-after`,children:(0,k.jsxs)(`button`,{type:`button`,className:`journey-stage`,"aria-current":r===e?`step`:void 0,onClick:()=>t(r),children:[(0,k.jsx)(`span`,{className:`journey-token`,"aria-hidden":`true`,children:(0,k.jsx)(Il,{icon:Vl[r]??Vl[0]})}),(0,k.jsxs)(`span`,{children:[(0,k.jsxs)(`span`,{className:`journey-number`,children:[`Stage `,r+1]}),(0,k.jsx)(`span`,{className:`journey-title`,children:n.title})]})]})},n.title))}),(0,k.jsxs)(`section`,{className:`journey-detail`,"aria-labelledby":`journey-detail-heading`,"aria-live":`polite`,children:[(0,k.jsxs)(`p`,{className:`panel-kicker`,children:[`Stage `,e+1,` of `,Ld.length]}),(0,k.jsx)(`h2`,{id:`journey-detail-heading`,children:o.title}),(0,k.jsxs)(`dl`,{className:`journey-facts`,children:[(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`What entered`}),(0,k.jsx)(`dd`,{children:o.entered})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`What was recorded`}),(0,k.jsx)(`dd`,{children:o.recorded})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`What changed`}),(0,k.jsx)(`dd`,{children:o.changed})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`What did not change`}),(0,k.jsx)(`dd`,{children:o.unchanged})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`What use is currently justified`}),(0,k.jsx)(`dd`,{children:o.use})]})]}),o.codes?(0,k.jsx)(`p`,{className:`journey-codes claim-id`,children:o.codes}):null,e===zd?(0,k.jsxs)(`div`,{className:`use-gate`,children:[(0,k.jsx)(`h3`,{children:`Use-specific justification threshold`}),(0,k.jsx)(`p`,{children:`The gate stays closed until a person inspects the intended use. It does not open by itself.`}),(0,k.jsx)(`button`,{type:`button`,className:`button-secondary`,onClick:()=>a(!0),children:`Inspect intended-use implications`}),i?(0,k.jsx)(`ul`,{children:Rd.map(e=>(0,k.jsx)(`li`,{children:e},e))}):null]}):null,e===s?(0,k.jsx)(`ul`,{"aria-label":`Currently justified uses`,children:Rd.map(e=>(0,k.jsx)(`li`,{children:e},e))}):null,(0,k.jsxs)(`p`,{className:`journey-nav`,children:[(0,k.jsxs)(`button`,{type:`button`,className:`button-quiet`,disabled:e===0,onClick:()=>t(e=>Math.max(e-1,0)),children:[(0,k.jsx)(hi,{"aria-hidden":`true`,size:18}),`Previous stage`]}),(0,k.jsxs)(`button`,{type:`button`,className:`button`,disabled:e===s,onClick:()=>t(e=>Math.min(e+1,s)),children:[`Next stage`,(0,k.jsx)(_i,{"aria-hidden":`true`,size:18})]})]})]})]}),(0,k.jsxs)(`p`,{className:`button-row`,children:[(0,k.jsx)(`button`,{type:`button`,className:`button-secondary`,onClick:()=>r(!0),children:`Inspect recorded state`}),(0,k.jsx)(`button`,{type:`button`,className:`button-secondary`,onClick:()=>t(zd),children:`Understand current-use boundary`})]}),(0,k.jsx)(`p`,{role:`status`,className:`status-line`,children:n?`Recorded state inspected. Lifecycle remains PROPOSED. No task or connector was created.`:``}),(0,k.jsx)(`p`,{className:`muted`,children:`Verifier evidence and additional profile context remain separate. Selecting a stage only changes what this page explains; it does not change the recorded lifecycle. Human review does not change PROPOSED. The PoC does not create a revalidation task.`}),(0,k.jsx)(`p`,{children:(0,k.jsx)(E,{className:`text-link`,to:`/review/ai-incident`,children:`Open the flagship human review`})})]})}function Vd(e,t,n,r=`no_accepted_exploitation`){return{id:`C`,text:t,trailing:``,treatment:`curated_mapping`,treatmentLabel:`Curated scenario mapping`,explanation:``,ending:r,clId:e,ccbId:n??void 0,expectedExactText:t}}function Hd(e,t){let n=e.getBundle().claim_library.demonstrator_claims.find(e=>e.cl_id===t),r=Zc(e.getBundle(),t),i=n?.exact_text??r?.frozen_experiment_c?.raw_input.claim_text;if(!i)return null;let a=r?.frozen_experiment_c?.evidence_ids.length??0,o=Vd(t,i,r?.ccb_id??n?.exact_ccb_match,a>0?`evidence_available`:`no_accepted_exploitation`),s=e.practitionerVerdict(t);return s?{view:fd(e,o),review:_u(e,o,s.label)}:null}function Ud({clId:e,kicker:t=`Registered claim`,researchLink:n=!0}){let r=il(),i=(0,_.useMemo)(()=>Hd(r,e),[r,e]),a=(0,_.useMemo)(()=>i?vd(r,i.view,{flagship:!1}):null,[r,i]),[o,s]=(0,_.useState)(!1),c=(0,_.useRef)(null);if(!i||!a)return(0,k.jsx)(`p`,{children:`No registered claim was found.`});let{review:l}=i,u=e=>{c.current=e,s(!0)};return(0,k.jsxs)(`div`,{className:`recorded-claim`,children:[(0,k.jsx)(Zl,{model:a,kicker:t,onInspect:l?u:void 0,onInspectProposition:l?(e,t)=>u(t):void 0}),l?(0,k.jsx)(Vu,{review:l,onShowProfile:u}):i.view.displayedVerdict?(0,k.jsx)(`p`,{className:`muted`,children:`No verifier row and no justification profile are available for this demonstrator record.`}):null,n&&l?(0,k.jsx)(`p`,{children:(0,k.jsxs)(E,{className:`text-link`,to:`/evidence/${e}`,children:[`Open the full research evidence for `,e]})}):null,(0,k.jsx)(Eu,{review:l,open:o,onClose:()=>s(!1),returnFocus:c})]})}var Wd=760,Gd=390,Kd={"selected-claim":{x:380,y:38},"microsoft-report":{x:100,y:118},"microsoft-span":{x:290,y:118},"naming-assertion":{x:480,y:118},"void-blizzard":{x:380,y:228},"laundry-bear":{x:640,y:228},apt28:{x:125,y:342},"aivd-report":{x:450,y:342},"distinct-from":{x:650,y:342}},qd=[{edge:`report-supports-naming`,from:`microsoft-report`,to:`microsoft-span`},{edge:`report-supports-naming`,from:`microsoft-span`,to:`naming-assertion`},{edge:`naming-connects-alias`,from:`naming-assertion`,to:`void-blizzard`},{edge:`naming-connects-alias`,from:`naming-assertion`,to:`laundry-bear`},{edge:`naming-connects-alias`,from:`void-blizzard`,to:`laundry-bear`},{edge:`apt28-unresolved`,from:`apt28`,to:`void-blizzard`},{edge:`aivd-profile-context`,from:`aivd-report`,to:`distinct-from`}],Jd={teal:`Solid line: verifier evidence`,blue:`Double line: source-scoped naming`,amber:`Dashed line with a gap: unresolved`,purple:`Dotted line: profile context only`};function Yd(e,t){let n=Kd[e],r=Kd[t];return!n||!r?``:`M ${n.x} ${n.y} L ${r.x} ${r.y}`}function Xd(){let[e,t]=(0,_.useState)({kind:`edge`,id:Cl[0].id}),n=e.kind===`node`?Sl.find(t=>t.id===e.id):void 0,r=e.kind===`edge`?Cl.find(t=>t.id===e.id):void 0,i=n??r,a=new Set(e.kind===`edge`?[e.id]:qd.filter(t=>t.from===e.id||t.to===e.id).map(e=>e.edge));return(0,k.jsxs)(`section`,{className:`relationship-view`,"aria-labelledby":`relationship-heading`,children:[(0,k.jsx)(`h2`,{id:`relationship-heading`,children:`Focused evidence relationship view`}),(0,k.jsx)(`p`,{children:`This view shows the attribution relationships recorded for this scenario. It is not a complete CTI knowledge graph.`}),(0,k.jsxs)(`div`,{className:`relationship-layout`,children:[(0,k.jsxs)(`div`,{className:`relationship-graph`,"data-selected":`${e.kind}-${e.id}`,children:[(0,k.jsxs)(`svg`,{className:`relationship-svg`,viewBox:`0 0 ${Wd} ${Gd}`,"aria-hidden":`true`,children:[(0,k.jsx)(`rect`,{className:`relation-band band-microsoft`,x:`8`,y:`78`,width:744,height:`196`,rx:`14`}),(0,k.jsx)(`rect`,{className:`relation-band band-profile`,x:`320`,y:`300`,width:432,height:`84`,rx:`14`}),qd.map(e=>{let t=Cl.find(t=>t.id===e.edge)?.style??`teal`,n=Yd(e.from,e.to),r=a.has(e.edge)?` relation-active`:``;return(0,k.jsxs)(`g`,{children:[(0,k.jsx)(`path`,{className:`relation-line relation-${t}${r}`,d:n}),t===`blue`?(0,k.jsx)(`path`,{className:`relation-line-inner`,d:n}):null]},`${e.from}-${e.to}`)}),(0,k.jsx)(`text`,{className:`relation-band-label`,x:736,y:`100`,textAnchor:`end`,children:`Microsoft source scope`}),(0,k.jsx)(`text`,{className:`relation-band-label`,x:736,y:`378`,textAnchor:`end`,children:`Profile context only`}),(0,k.jsx)(`text`,{className:`relation-gap-mark`,x:`252`,y:`292`,textAnchor:`middle`,children:`?`})]}),(0,k.jsx)(`ul`,{className:`relationship-nodes`,"aria-label":`Relationship nodes`,children:Sl.map(n=>{let r=Kd[n.id]??{x:0,y:0};return(0,k.jsx)(`li`,{style:{"--x":`${r.x/Wd*100}%`,"--y":`${r.y/Gd*100}%`},children:(0,k.jsxs)(`button`,{type:`button`,className:`relationship-node node-${n.id}`,"aria-pressed":e.kind===`node`&&e.id===n.id,onClick:()=>t({kind:`node`,id:n.id}),children:[(0,k.jsx)(Il,{icon:Qd(n.id)}),(0,k.jsx)(`span`,{children:n.label})]})},n.id)})})]}),(0,k.jsxs)(`div`,{className:`relationship-side`,children:[(0,k.jsx)(`ul`,{className:`relationship-edges`,"aria-label":`Focused evidence relationships`,children:Cl.map(n=>(0,k.jsx)(`li`,{children:(0,k.jsxs)(`button`,{type:`button`,className:`relationship-edge relation-${n.style}`,"data-edge":n.id,"aria-pressed":e.kind===`edge`&&e.id===n.id,onClick:()=>t({kind:`edge`,id:n.id}),children:[(0,k.jsx)(`span`,{className:`edge-swatch`,"aria-hidden":`true`}),(0,k.jsxs)(`span`,{children:[n.label,(0,k.jsx)(`span`,{className:`edge-style`,children:Jd[n.style]})]})]})},n.id))}),i?(0,k.jsx)(Zd,{detail:i}):null]})]}),(0,k.jsx)(`ul`,{className:`relationship-limits`,"aria-label":`Relationship limits`,children:wl.map(e=>(0,k.jsx)(`li`,{children:e},e))})]})}function Zd({detail:e}){return(0,k.jsxs)(`div`,{className:`relationship-detail`,"aria-live":`polite`,children:[(0,k.jsx)(`h3`,{children:e.label}),(0,k.jsx)(`p`,{children:e.plain}),(0,k.jsxs)(`dl`,{children:[(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Source scope`}),(0,k.jsx)(`dd`,{children:e.scope})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Lifecycle`}),(0,k.jsx)(`dd`,{children:e.lifecycle})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Evidence role`}),(0,k.jsx)(`dd`,{children:e.kind})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Limitation`}),(0,k.jsx)(`dd`,{children:e.limitation})]})]})]})}function Qd(e){return e===`laundry-bear`?Hl.alias:e===`apt28`?Hl.unresolved:e.includes(`report`)?Hl.report:e.includes(`assertion`)||e===`distinct-from`?Hl.assertion:e.includes(`span`)?Hl.evidence:e===`selected-claim`?Hl.claim:Hl.actor}var $d=[[`Exploratory threat hunting`,`Potentially usable as a qualified lead.`],[`Internal note`,`Preserve Microsoft source scope and the unresolved APT28 leg.`],[`Public attribution`,`Seek stronger independent identity evidence.`],[`Automated action`,`Not authorised.`]];function ef(){return(0,k.jsxs)(`article`,{className:`focus-page`,children:[(0,k.jsx)(`p`,{className:`eyebrow`,children:`Focused deep dive · Identity and attribution`}),(0,k.jsx)(`h1`,{children:`Attribution Under Uncertainty`}),(0,k.jsx)(`p`,{className:`lede`,children:`Can these three actor names safely be treated as one intrusion set? Microsoft names two of them together. No accepted evidence connects the third.`}),(0,k.jsx)(Ud,{clId:`CL-17`,kicker:`Registered claim checked`}),(0,k.jsx)(Xd,{}),(0,k.jsxs)(`section`,{className:`use-guidance`,"aria-labelledby":`attribution-uses`,children:[(0,k.jsx)(`h2`,{id:`attribution-uses`,children:`Same evidence, different uses`}),(0,k.jsx)(`p`,{className:`badge-row`,children:(0,k.jsx)(`span`,{className:`word-tag`,children:_r})}),(0,k.jsx)(`dl`,{className:`use-list`,children:$d.map(([e,t])=>(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:e}),(0,k.jsx)(`dd`,{children:t})]},e))})]}),(0,k.jsxs)(`p`,{className:`step-actions`,children:[(0,k.jsxs)(E,{className:`button-quiet`,to:`/review`,children:[(0,k.jsx)(hi,{"aria-hidden":`true`,size:18}),`Back to scenarios`]}),(0,k.jsxs)(E,{className:`button`,to:`/review/ai-incident`,state:{phrase:`C`},children:[`Explore this claim in the complete human-review workflow`,(0,k.jsx)(_i,{"aria-hidden":`true`,size:18})]})]})]})}function tf(e){return e.trim().replace(/\s+/g,` `)}function nf(e){return new Set(e.toLowerCase().split(/[^a-z0-9-]+/).filter(e=>e.length>1))}function rf(e){return tf(e).split(` `).length>=4}function af(e,t,n=3){let r=tf(e),i=t.find(e=>tf(e.text)===r)??null,a=nf(r);return{exact:i,nearest:t.filter(e=>e!==i).map(e=>{let t=nf(e.text),n=0;for(let e of a)t.has(e)&&(n+=1);let r=new Set([...a,...t]).size;return{template:e,overlap:r===0?0:n/r}}).filter(e=>e.overlap>0).sort((e,t)=>t.overlap-e.overlap).slice(0,n).map(e=>e.template)}}function of(e,t){let n=0;for(;n<e.length&&n<t.length&&e[n]===t[n];)n+=1;let r=0;for(;r<e.length-n&&r<t.length-n&&e[e.length-1-r]===t[t.length-1-r];)r+=1;return{prefix:e.slice(0,n),added:e.slice(n,e.length-r),removed:t.slice(n,t.length-r),suffix:e.slice(e.length-r)}}var sf=[gc.frozen_experiment_c,gc.recorded_demonstrator_result,gc.no_recorded_result];function cf(){let e=il(),[t,n]=(0,_.useState)(``),[r,i]=(0,_.useState)(`all`),[a,o]=(0,_.useState)(`all`),[s,c]=(0,_.useState)(`all`),[l,u]=(0,_.useState)(null),d=(0,_.useMemo)(()=>e.listDemonstratorClaims().map(t=>{let n=e.practitionerVerdict(t.cl_id),r=Zc(e.getBundle(),t.cl_id);return{id:t.cl_id,text:t.exact_text,benchmarkId:t.exact_ccb_match,expected:t.registered_expected_verdict,source:n?.label??gc.no_recorded_result,verdict:n?.verdict??null,evidenceCount:r?.frozen_experiment_c?.evidence_ids.length??r?.demonstrator_card?.evidence.length??0,assertionCount:r?.frozen_experiment_c?.assertion_ids.length??0,scope:t.propositions.find(e=>e.source_scope)?.source_scope??`Not recorded`}}),[e]),f=(e,n)=>{let i=`${e.text} ${e.id} ${e.benchmarkId??``}`.toLowerCase();return!(t&&!i.includes(t.trim().toLowerCase())||n!==`verdict`&&r!==`all`&&e.verdict!==r||n!==`source`&&a!==`all`&&e.source!==a||s===`with`&&e.evidenceCount<1||s===`without`&&e.evidenceCount>0)},p=d.filter(e=>f(e,null)),m=d.filter(e=>f(e,`verdict`)),h=d.filter(e=>f(e,`source`)),g=sf.filter(e=>p.some(t=>t.source===e)),v=t!==``||r!==`all`||a!==`all`||s!==`all`,y=rf(t)?af(t,d):null;function b(){n(``),i(`all`),o(`all`),c(`all`),document.getElementById(`claim-search`)?.focus()}async function ee(e){try{if(!navigator.clipboard?.writeText)throw Error(`Clipboard unavailable`);await navigator.clipboard.writeText(e.text),u({id:e.id,state:`copied`})}catch{u({id:e.id,state:`fallback`})}}return(0,k.jsxs)(`article`,{className:`library-page`,children:[(0,k.jsx)(`h1`,{children:`Registered claim library`}),(0,k.jsx)(`p`,{className:`lede`,children:`This verifier is exact-template based. Paraphrased wording may fall outside the current input contract.`}),(0,k.jsx)(`p`,{className:`muted`,children:`This search filters the 40 registered templates. It does not verify a new claim.`}),(0,k.jsxs)(`div`,{className:`library-filters`,role:`search`,"aria-label":`Claim library filters`,children:[(0,k.jsxs)(`p`,{className:`field`,children:[(0,k.jsx)(`label`,{htmlFor:`claim-search`,children:`Filter registered claims`}),(0,k.jsx)(`input`,{id:`claim-search`,type:`search`,className:`library-search`,placeholder:`Search within the 40 registered claim templates`,value:t,onChange:e=>n(e.target.value)})]}),(0,k.jsxs)(`div`,{className:`chip-group`,role:`group`,"aria-label":`Recorded result`,children:[(0,k.jsx)(`span`,{className:`chip-group-label`,"aria-hidden":`true`,children:`Result`}),(0,k.jsxs)(`button`,{type:`button`,className:`chip-button`,"aria-pressed":r===`all`,onClick:()=>i(`all`),children:[`All results `,(0,k.jsx)(`span`,{className:`chip-count`,children:m.length})]}),pc.map(e=>{let t=m.filter(t=>t.verdict===e).length;return(0,k.jsxs)(`button`,{type:`button`,className:`chip-button verdict-chip verdict-${e}`,"aria-pressed":r===e,onClick:()=>i(r===e?`all`:e),children:[mc[e],` `,(0,k.jsx)(`span`,{className:`chip-count`,children:t})]},e)})]}),(0,k.jsxs)(`div`,{className:`chip-group`,role:`group`,"aria-label":`Recorded-result source`,children:[(0,k.jsx)(`span`,{className:`chip-group-label`,"aria-hidden":`true`,children:`Source`}),(0,k.jsxs)(`button`,{type:`button`,className:`chip-button`,"aria-pressed":a===`all`,onClick:()=>o(`all`),children:[`All sources `,(0,k.jsx)(`span`,{className:`chip-count`,children:h.length})]}),sf.map(t=>(0,k.jsxs)(`button`,{type:`button`,className:`chip-button`,"aria-pressed":a===t,"data-result-source":t,onClick:()=>o(a===t?`all`:t),children:[bu(e,t),` `,(0,k.jsx)(`span`,{className:`chip-count`,children:h.filter(e=>e.source===t).length})]},t))]}),(0,k.jsxs)(`p`,{className:`field field-inline`,children:[(0,k.jsx)(`label`,{htmlFor:`evidence-filter`,children:`Evidence references`}),(0,k.jsxs)(`select`,{id:`evidence-filter`,value:s,onChange:e=>c(e.target.value),children:[(0,k.jsx)(`option`,{value:`all`,children:`All claims`}),(0,k.jsx)(`option`,{value:`with`,children:`With evidence references`}),(0,k.jsx)(`option`,{value:`without`,children:`Without evidence references`})]})]})]}),(0,k.jsxs)(`p`,{className:`library-count`,"aria-live":`polite`,children:[p.length,` registered `,p.length===1?`claim`:`claims`,v?(0,k.jsxs)(k.Fragment,{children:[` `,(0,k.jsx)(`button`,{type:`button`,className:`text-button`,onClick:b,children:`Clear filters`})]}):null]}),y?(0,k.jsxs)(`section`,{className:`exact-lookup`,"aria-labelledby":`exact-lookup-heading`,children:[(0,k.jsxs)(`h2`,{id:`exact-lookup-heading`,children:[`Exact-template match: `,y.exact?`yes`:`no`]}),(0,k.jsx)(`p`,{className:`muted`,children:`This compares wording only. It does not check whether the statement is true.`}),y.exact?(0,k.jsxs)(`p`,{children:[`Your wording matches `,(0,k.jsx)(`span`,{className:`claim-id`,children:y.exact.id}),`.`,` `,(0,k.jsx)(E,{className:`text-link`,to:`/evidence/${y.exact.id}`,children:`Open its recorded evidence`})]}):(0,k.jsx)(`p`,{children:`No registered template uses this wording, so the verifier has no recorded result for it. Paraphrased wording falls outside the current input contract.`}),y.nearest.length>0?(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(`h3`,{children:`Closest registered wording`}),(0,k.jsx)(`ul`,{className:`lookup-list`,children:y.nearest.map(e=>(0,k.jsxs)(`li`,{children:[(0,k.jsx)(E,{to:`/evidence/${e.id}`,children:e.text}),` `,(0,k.jsx)(`span`,{className:`claim-id`,children:e.id})]},e.id))})]}):null]}):null,p.length===0?(0,k.jsxs)(`div`,{className:`empty-state`,children:[(0,k.jsx)(Aa,{"aria-hidden":`true`,size:28}),(0,k.jsx)(`h2`,{children:`No registered claims match`}),(0,k.jsx)(`p`,{children:`Only the 40 registered templates can be searched. Try fewer words or another result filter.`}),(0,k.jsx)(`button`,{type:`button`,className:`button-secondary`,onClick:b,children:`Clear filters`})]}):null,g.map(t=>{let n=p.filter(e=>e.source===t);return(0,k.jsxs)(`section`,{className:`library-group`,"aria-labelledby":`group-${t.replace(/\W+/g,`-`)}`,children:[(0,k.jsxs)(`h2`,{id:`group-${t.replace(/\W+/g,`-`)}`,"data-result-source":t,children:[bu(e,t),` `,(0,k.jsxs)(`span`,{className:`group-count`,children:[`(`,n.length,`)`]})]}),(0,k.jsx)(`ul`,{className:`claim-rows`,children:n.map(e=>(0,k.jsxs)(`li`,{className:`claim-row`,children:[(0,k.jsxs)(`div`,{className:`claim-row-main`,children:[(0,k.jsx)(`p`,{className:`claim-row-text`,children:e.text}),(0,k.jsxs)(`p`,{className:`claim-row-ids claim-id`,children:[e.id,e.benchmarkId?` / ${e.benchmarkId}`:``]})]}),(0,k.jsx)(`div`,{className:`claim-row-result`,"data-result-source":e.source,children:e.verdict?(0,k.jsx)(Kl,{verdict:e.verdict}):(0,k.jsx)(`span`,{className:`note-chip`,children:`No recorded result`})}),(0,k.jsxs)(`div`,{className:`claim-row-actions`,children:[(0,k.jsxs)(E,{className:`text-link`,to:`/evidence/${e.id}`,"aria-label":`Open evidence for ${e.id}`,children:[`Open evidence`,(0,k.jsx)(_i,{"aria-hidden":`true`,size:16})]}),(0,k.jsxs)(`button`,{type:`button`,className:`text-button`,"aria-label":`Copy exact wording of ${e.id}`,onClick:()=>void ee(e),children:[(0,k.jsx)(Gi,{"aria-hidden":`true`,size:16}),`Copy wording`]})]}),e.verdict?null:(0,k.jsx)(`p`,{className:`claim-row-note`,children:hc}),l?.id===e.id&&l.state===`copied`?(0,k.jsx)(`p`,{role:`status`,className:`claim-row-note`,children:`Exact wording copied.`}):null,l?.id===e.id&&l.state===`fallback`?(0,k.jsx)(`div`,{className:`claim-row-note`,children:(0,k.jsx)(Qu,{text:e.text,label:`Exact wording of ${e.id}`})}):null,(0,k.jsxs)(`details`,{className:`audit-details claim-row-audit`,children:[(0,k.jsx)(`summary`,{children:`Audit details`}),(0,k.jsxs)(`p`,{children:[`Recorded-result source: `,e.source]}),(0,k.jsxs)(`p`,{children:[`Registered expected verdict: `,mc[e.expected]]}),(0,k.jsx)(`p`,{children:`Benchmark reference stays in this audit disclosure and does not replace a missing recorded result.`}),(0,k.jsxs)(`p`,{children:[e.evidenceCount,` recorded evidence references. `,e.assertionCount,` recorded assertion references. Reference count does not establish evidence independence or validation strength.`]}),(0,k.jsxs)(`p`,{children:[`Source scope: `,e.scope]})]})]},e.id))})]},t)})]})}var lf={"/review/ai-incident":`End-to-end simulated operational review`,"/review/attribution":`Identity and attribution`,"/review/vulnerability":`Vulnerability evidence`,"/review/safe-refusal":`Safe refusal and coverage boundaries`};function uf({scenario:e,level:t=3,primary:n=!1}){let r=t===2?`h2`:`h3`,i=e.to===`/review/ai-incident`;return(0,k.jsxs)(`article`,{className:i?`scenario-card scenario-flagship`:`scenario-card`,children:[(0,k.jsxs)(`p`,{className:`scenario-top`,children:[(0,k.jsx)(`span`,{className:`scenario-icon`,"aria-hidden":`true`,children:(0,k.jsx)(Il,{icon:Gl[e.to]??pa})}),(0,k.jsx)(`span`,{className:i?`scenario-flag scenario-flag-first`:`scenario-flag`,children:i?`Recommended first`:`Focused deep dive`}),(0,k.jsxs)(`span`,{className:`scenario-time`,children:[`About `,e.time]})]}),(0,k.jsx)(r,{className:`scenario-title`,children:e.title}),(0,k.jsx)(`p`,{className:`scenario-question`,children:e.question}),(0,k.jsxs)(`p`,{className:`scenario-type`,children:[lf[e.to],`. `,i?`Synthetic context is used.`:`Synthetic context is not used.`]}),(0,k.jsxs)(`ul`,{className:`chip-row`,"aria-label":`${e.title} results`,children:[e.verdicts.map(e=>(0,k.jsx)(`li`,{children:(0,k.jsx)(Kl,{verdict:e})},e)),e.verdicts.length===0?e.outcomes.map(e=>(0,k.jsx)(`li`,{children:(0,k.jsx)(`span`,{className:`note-chip`,children:e})},e)):null]}),e.presentations.length+e.origins.length+e.notes.length>0?(0,k.jsx)(X,{className:`scenario-uses`,summary:`What this scenario uses`,children:(0,k.jsxs)(`ul`,{className:`chip-row`,children:[e.presentations.map(e=>(0,k.jsx)(`li`,{children:(0,k.jsx)(Pl,{type:e})},e)),e.origins.map(e=>(0,k.jsx)(`li`,{children:(0,k.jsx)(Su,{origin:e})},e)),e.notes.map(e=>(0,k.jsx)(`li`,{children:(0,k.jsx)(`span`,{className:`note-chip`,children:e})},e))]})}):null,(0,k.jsxs)(E,{className:i&&n?`button scenario-link`:`button-secondary scenario-link`,to:e.to,children:[`Open `,e.title,(0,k.jsx)(_i,{"aria-hidden":`true`,size:18})]})]})}var df={heading:`From confident AI output to evidence-qualified cyber decisions`,supporting:`Inspect every important claim, follow its public evidence, expose unresolved assumptions, and identify what evidence is still required before relying on an AI-generated cybersecurity assessment.`},ff=[{title:`AI Incident Assessment Review`,question:`Which parts of a confident AI incident assessment are actually supported?`,time:`3–5 minutes`,to:`/review/ai-incident`,presentations:[`SYNTHETIC_SCENARIO`,`ILLUSTRATIVE_AI_ASSESSMENT`],origins:[],notes:[`Frozen verifier records`],verdicts:[`SUPPORTED`,`SOURCE_SUPPORTED`,`PARTIALLY_SUPPORTED`,`UNRESOLVED`],outcomes:[]},{title:`Attribution Under Uncertainty`,question:`Can three threat-actor names safely be treated as one intrusion set?`,time:`2–3 minutes`,to:`/review/attribution`,presentations:[],origins:[`PUBLIC_SOURCE`,`JUSTIFICATION_PROFILE`],notes:[`Research-backed`],verdicts:[`SOURCE_SUPPORTED`,`PARTIALLY_SUPPORTED`,`UNRESOLVED`],outcomes:[]},{title:`Vulnerability Evidence Review`,question:`What does public CTI establish about a vulnerability, its sources, and actor attribution?`,time:`2–3 minutes`,to:`/review/vulnerability`,presentations:[],origins:[],notes:[`Research-backed`,`Catalogue assertion`,`Public source mention`],verdicts:[`SUPPORTED`,`SOURCE_SUPPORTED`,`UNRESOLVED`],outcomes:[]},{title:`Safe Refusal`,question:`How should a trustworthy system respond when it cannot answer or lacks coverage?`,time:`2 minutes`,to:`/review/safe-refusal`,presentations:[],origins:[],notes:[`Research-backed`,`Coverage boundary`,`Exact-template boundary`],verdicts:[],outcomes:[`No answer`,`Insufficient coverage`,`Outside exact-template contract`]}],pf=[[`Incident review`,`One assessment mixes source-scoped, supported, unresolved, organisational, and operational claims.`],[`Attribution`,`Source-scoped naming stays separate from an unresolved identity relationship.`],[`Vulnerability`,`A catalogue assertion, a source mention, and unresolved exploitation stay distinct.`],[`Safe refusal`,`No answer, registered insufficient coverage, and an exact-template miss stay distinct.`]];function Z(){return(0,k.jsxs)(`article`,{className:`scenarios-page`,children:[(0,k.jsx)(`h1`,{children:Xn}),(0,k.jsx)(`p`,{className:`lede`,children:`The flagship scenario demonstrates an end-to-end simulated operational review. The focused deep dives examine identity, vulnerability evidence, and safe refusal.`}),(0,k.jsx)(`div`,{className:`card-grid`,children:ff.map(e=>(0,k.jsx)(uf,{scenario:e,level:2,primary:!0},e.to))}),(0,k.jsxs)(`section`,{className:`scenario-path-section`,"aria-labelledby":`scenario-path`,children:[(0,k.jsx)(`h2`,{id:`scenario-path`,children:`Suggested order`}),(0,k.jsx)(`ol`,{className:`scenario-path`,children:pf.map(([e,t])=>(0,k.jsxs)(`li`,{children:[(0,k.jsxs)(`strong`,{children:[e,`.`]}),` `,t]},e))})]})]})}function mf(){let{pathname:e}=St();return(0,k.jsxs)(`article`,{className:`page page-narrow`,children:[(0,k.jsx)(`h1`,{children:`Page not found`}),(0,k.jsxs)(`p`,{children:[`There is no page at `,(0,k.jsx)(`code`,{className:`claim-id wrap-id`,children:e}),`. The link may be out of date.`]}),(0,k.jsxs)(`ul`,{className:`link-list`,children:[(0,k.jsx)(`li`,{children:(0,k.jsx)(E,{to:`/`,children:`Go to the welcome page`})}),(0,k.jsx)(`li`,{children:(0,k.jsxs)(E,{to:`/review`,children:[`Browse `,Xn.toLowerCase()]})}),(0,k.jsx)(`li`,{children:(0,k.jsx)(E,{to:`/claims`,children:`Open the claim library`})})]})]})}function hf(){let{claimId:e=``}=Dt(),t=il(),n=t.listDemonstratorClaims().find(t=>t.cl_id===e),r=t.listBenchmarkClaims().find(t=>t.claim_id===e),i=Zc(t.getBundle(),e);if(!(n??r??i))return(0,k.jsxs)(`article`,{className:`focus-page`,children:[(0,k.jsx)(`h1`,{children:`Claim record not found`}),(0,k.jsxs)(`p`,{className:`lede`,children:[`No registered claim or benchmark record matches `,(0,k.jsx)(`span`,{className:`claim-id`,children:e}),`.`]}),(0,k.jsxs)(`p`,{className:`button-row`,children:[(0,k.jsx)(E,{className:`button`,to:`/claims`,children:`Return to Claim library`}),(0,k.jsx)(E,{className:`button-quiet`,to:`/review`,children:`Return to Scenarios`})]})]});let a=n?.cl_id??r?.exact_cl_match??i?.cl_id,o=a?t.practitionerVerdict(a):t.practitionerVerdict(e),s=o?.verdict&&a?Hd(t,a):null;return(0,k.jsxs)(`article`,{className:`focus-page`,children:[(0,k.jsxs)(`p`,{className:`eyebrow`,children:[`Registered claim · `,(0,k.jsx)(`span`,{className:`claim-id`,children:e})]}),(0,k.jsx)(`h1`,{children:`Research evidence`}),o?.verdict?(0,k.jsx)(Ud,{clId:a??e,researchLink:!1}):(0,k.jsxs)(`section`,{className:`claim-panel state-absent`,children:[(0,k.jsx)(`h2`,{className:`panel-quote`,children:(0,k.jsx)(`q`,{children:n?.exact_text??r?.claim_text})}),(0,k.jsx)(`p`,{className:`claim-id`,children:e}),(0,k.jsx)(`p`,{children:hc}),(0,k.jsxs)(`details`,{className:`audit-details`,children:[(0,k.jsx)(`summary`,{children:`Audit details`}),(0,k.jsx)(`p`,{children:`A registered expected verdict and a benchmark reference stay in this audit disclosure. Neither fills the missing recorded result.`})]})]}),s?(0,k.jsxs)(`details`,{className:`record-more`,children:[(0,k.jsxs)(`summary`,{children:[`Recorded proposition path (`,s.view.stages.length,` stages)`]}),(0,k.jsx)(`ol`,{className:`proposition-path`,"aria-label":`Proposition path`,children:s.view.stages.map(e=>(0,k.jsxs)(`li`,{children:[(0,k.jsx)(`h3`,{children:e.title}),(0,k.jsx)(`p`,{children:e.body})]},e.title))})]}):null,(0,k.jsx)(`p`,{className:`step-actions step-actions-start`,children:(0,k.jsx)(E,{className:`button-quiet`,to:`/claims`,children:`Return to the claim library`})})]})}function gf({title:e,body:t,confirmLabel:n,cancelLabel:r,onConfirm:i,onCancel:a,returnFocus:o}){let s=(0,_.useId)(),c=(0,_.useId)(),l=(0,_.useRef)(null),u=(0,_.useRef)(null);return to(!0),(0,_.useEffect)(()=>{let e=o.current;u.current?.focus();let t=e=>{if(e.key===`Escape`){e.preventDefault(),a();return}if(e.key!==`Tab`)return;let t=[...l.current?.querySelectorAll(`button`)??[]],n=t[0],r=t[t.length-1];n&&r&&(e.shiftKey&&document.activeElement===n?(e.preventDefault(),r.focus()):!e.shiftKey&&document.activeElement===r&&(e.preventDefault(),n.focus()))};return document.addEventListener(`keydown`,t),()=>{document.removeEventListener(`keydown`,t),e?.isConnected&&e.focus()}},[a,o]),(0,Ql.createPortal)((0,k.jsx)(`div`,{className:`dialog-backdrop`,children:(0,k.jsxs)(`div`,{ref:l,className:`confirm-dialog`,role:`dialog`,"aria-modal":`true`,"aria-labelledby":s,"aria-describedby":c,children:[(0,k.jsx)(`h2`,{id:s,children:e}),(0,k.jsx)(`p`,{id:c,children:t}),(0,k.jsxs)(`div`,{className:`button-row`,children:[(0,k.jsx)(`button`,{ref:u,type:`button`,className:`button`,onClick:i,children:n}),(0,k.jsx)(`button`,{type:`button`,className:`button-secondary`,onClick:a,children:r})]})]})}),document.body)}function _f(){let[e,t]=(0,_.useState)(!1);return(0,k.jsxs)(`div`,{className:`share-feedback`,children:[(0,k.jsx)(`button`,{type:`button`,className:`text-button`,onClick:()=>t(!0),children:`Share prototype feedback`}),(0,k.jsx)(`p`,{role:`status`,className:`status-line`,children:e?`${Sr} ${Cr}`:``})]})}function vf(){let e=Tt(),t=ei(e=>e.startGuided);return(0,k.jsxs)(`section`,{className:`what-changed`,id:`what-changed`,"aria-labelledby":`what-changed-heading`,children:[(0,k.jsx)(`h2`,{id:`what-changed-heading`,children:`What changed?`}),(0,k.jsxs)(`div`,{className:`what-changed-columns`,children:[(0,k.jsxs)(`div`,{className:`changed-yes`,children:[(0,k.jsx)(`h3`,{children:`What changed`}),(0,k.jsx)(`ul`,{children:Yr.map(e=>(0,k.jsx)(`li`,{children:e},e))})]}),(0,k.jsxs)(`div`,{className:`changed-no`,children:[(0,k.jsx)(`h3`,{children:`What did not happen`}),(0,k.jsx)(`ul`,{children:Xr.map(e=>(0,k.jsx)(`li`,{children:e},e))})]})]}),(0,k.jsx)(`h3`,{children:`What comes next`}),(0,k.jsx)(`p`,{children:Zr}),(0,k.jsxs)(`div`,{className:`button-row`,children:[(0,k.jsx)(`button`,{type:`button`,className:`button-quiet`,onClick:()=>{t(),ao(0,e)},children:`Restart guided tour`}),(0,k.jsx)(_f,{})]})]})}var yf=U({export_schema_version:W(`1`),package:U({package_id:V(),snapshot_sha256:V().regex(/^[a-f0-9]{64}$/),baseline_signature:V(),profile_version:V(),origin:W(`FROZEN_VERIFIER`)}).strict(),prototype_boundary:U({statement:V(),presentation:W(`SYNTHETIC_SCENARIO`)}).strict(),synthetic_incident:U({incident_id:V(),synthetic_organisation:V(),synthetic_asset:V(),service:V(),priority:V(),presentation:W(`SYNTHETIC_SCENARIO`)}).strict(),illustrative_assessment:U({text:V(),origin:W(`ILLUSTRATIVE_UI`),presentation:W(`ILLUSTRATIVE_AI_ASSESSMENT`)}).strict(),recorded_claim_results:H(U({claim_id:V(),benchmark_id:V().nullable(),exact_text:V(),recorded_result_source:V(),verdict:V().nullable(),unresolved_dependencies:H(V()),evidence_count:Xs().int().nullable(),assertion_count:Xs().int().nullable(),origin:W(`REGISTERED_EXACT_TEMPLATE`)}).strict()),illustrative_qualified_wording:U({text:V(),label:V(),origin:W(`ILLUSTRATIVE_UI`),presentation:W(`QUALIFIED_WORDING`)}).strict(),human_review:U({intended_use:V(),reliance_decision:V(),missing_evidence:H(V()),other_evidence:V(),rationale:V(),local_review_recorded_at:V(),formative_local_statement:V(),origin:W(`HUMAN_INPUT`)}).strict(),operational_outcome:U({production_action:W(`NONE`),automated_action_authorised:W(!1),graph_write:W(!1),statement:W(dr)}).strict()}).strict();function bf(e,t){let n=e.getBundle(),r=Gc(),i={export_schema_version:`1`,package:{package_id:n.package_metadata.package_id,snapshot_sha256:r.snapshotSha256,baseline_signature:n.package_metadata.baseline_signature,profile_version:n.package_metadata.profile_function_version,origin:`FROZEN_VERIFIER`},prototype_boundary:{statement:`Static public-data research prototype. No operational action.`,presentation:`SYNTHETIC_SCENARIO`},synthetic_incident:{incident_id:go.incidentId,synthetic_organisation:go.organisation,synthetic_asset:go.asset,service:go.service,priority:go.priority,presentation:`SYNTHETIC_SCENARIO`},illustrative_assessment:{text:uo,origin:`ILLUSTRATIVE_UI`,presentation:`ILLUSTRATIVE_AI_ASSESSMENT`},recorded_claim_results:vo.filter(e=>e.clId).map(t=>{let n=fd(e,t);return{claim_id:n.clId??t.clId??``,benchmark_id:n.ccbId??n.exactMatchCcb,exact_text:n.exactText??``,recorded_result_source:n.displayedSource,verdict:n.displayedVerdict,unresolved_dependencies:[...n.unresolvedLabels],evidence_count:n.evidenceCount,assertion_count:n.assertionCount,origin:`REGISTERED_EXACT_TEMPLATE`}}),illustrative_qualified_wording:{text:qu,label:Ku,origin:`ILLUSTRATIVE_UI`,presentation:`QUALIFIED_WORDING`},human_review:{intended_use:kr(Tr,t.intendedUse),reliance_decision:kr(Er,t.reliance),missing_evidence:t.missing.map(e=>kr(Dr,e)),other_evidence:t.missing.includes(`other`)?t.otherEvidence:``,rationale:t.rationale,local_review_recorded_at:t.recordedAt,formative_local_statement:rr,origin:`HUMAN_INPUT`},operational_outcome:{production_action:xr,automated_action_authorised:!1,graph_write:!1,statement:dr}};return yf.parse(i)}function xf(){return wr}var Sf=[`independent-attribution`,`exploitation`];function Cf(e){let t=new Date(e);return Number.isNaN(t.getTime())?e:new Intl.DateTimeFormat(void 0,{dateStyle:`medium`,timeStyle:`short`}).format(t)}function wf(){let e=Nr(e=>e.recorded),t=ei(e=>e.mode===`guided`);return e?(0,k.jsx)(Tf,{}):(0,k.jsxs)(`article`,{className:`summary-page summary-empty`,children:[(0,k.jsx)(`h1`,{children:`Review summary`}),(0,k.jsx)(`p`,{className:`lede`,children:hr}),(0,k.jsx)(`p`,{children:`The summary becomes your decision record once you choose an intended use, a reliance decision, and a rationale.`}),(0,k.jsxs)(`p`,{className:`button-row`,children:[(0,k.jsx)(E,{className:`button`,to:`/review/ai-incident/decide`,onClick:()=>Mr.getState().requestFormFocus(),children:`Start review`}),(0,k.jsx)(E,{className:`button-quiet`,to:`/review/ai-incident`,children:`Return to incident`})]}),t?(0,k.jsx)(vf,{}):null]})}function Tf(){let e=il(),t=Tt(),n=Nr(e=>e.recorded),r=Nr(e=>e.reset),i=eo(e=>e.inspected),a=Zu(),[o,s]=(0,_.useState)(``),[c,l]=(0,_.useState)(!1),u=(0,_.useRef)(null),d=(0,_.useMemo)(()=>vo.map(t=>{let n=yd(e,t);return{phrase:t,panel:n,limit:(t.clId?_u(e,t,n.technicalSource)?.limitations[0]:void 0)??t.explanation}}),[e]);if(!n)return null;let f=n.missing.filter(e=>Sf.includes(e)),p=n.missing.filter(e=>!Sf.includes(e)&&e!==`other`);function m(){if(!n)return;let t=bf(e,n),r=new Blob([JSON.stringify(t,null,2)],{type:`application/json`}),i=URL.createObjectURL(r),a=document.createElement(`a`);a.href=i,a.download=xf(),a.click(),URL.revokeObjectURL(i),s(`Review JSON prepared as ${xf()}.`)}let h=El(i,dl)===dl.length;return(0,k.jsxs)(`article`,{className:`summary-page decision-record`,children:[(0,k.jsxs)(`header`,{className:`record-head`,children:[(0,k.jsxs)(`p`,{className:`eyebrow`,children:[`Decision record · Incident `,(0,k.jsx)(`span`,{className:`claim-id`,children:go.incidentId}),` · Synthetic scenario`]}),(0,k.jsx)(`h1`,{children:`Review summary`}),(0,k.jsxs)(`p`,{className:`record-status`,children:[(0,k.jsx)(zi,{"aria-hidden":`true`,size:20}),(0,k.jsxs)(`span`,{children:[(0,k.jsxs)(`strong`,{children:[cr,`.`]}),` `,lr,`. `,ur,`.`]})]}),(0,k.jsxs)(`p`,{className:`muted`,children:[mr,` `,(0,k.jsx)(`time`,{dateTime:n.recordedAt,children:Cf(n.recordedAt)})]})]}),(0,k.jsxs)(`section`,{className:`record-section record-decision`,"aria-labelledby":`decision-heading`,children:[(0,k.jsx)(`h2`,{id:`decision-heading`,children:`Decision`}),(0,k.jsxs)(`dl`,{className:`decision-grid`,children:[(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Intended use`}),(0,k.jsx)(`dd`,{children:kr(Tr,n.intendedUse)})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Reliance decision`}),(0,k.jsx)(`dd`,{children:kr(Er,n.reliance)})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Operational outcome`}),(0,k.jsxs)(`dd`,{children:[`None. `,dr,`.`]})]})]}),(0,k.jsx)(`h3`,{className:`field-label`,children:`Rationale`}),(0,k.jsx)(`blockquote`,{className:`rationale`,children:n.rationale})]}),(0,k.jsxs)(`section`,{className:`record-section`,"aria-labelledby":`required-heading`,children:[(0,k.jsx)(`h2`,{id:`required-heading`,children:`Evidence still required`}),(0,k.jsxs)(`div`,{className:`record-columns`,children:[(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`h3`,{children:`Public evidence`}),f.length>0?(0,k.jsx)(`ul`,{children:f.map(e=>(0,k.jsx)(`li`,{children:kr(Dr,e)},e))}):(0,k.jsx)(`p`,{className:`muted`,children:`None selected`})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`h3`,{children:`Local evidence`}),p.length>0?(0,k.jsx)(`ul`,{children:p.map(e=>(0,k.jsx)(`li`,{children:kr(Dr,e)},e))}):(0,k.jsx)(`p`,{className:`muted`,children:`None selected`})]})]}),n.otherEvidence?(0,k.jsxs)(`p`,{children:[(0,k.jsx)(`span`,{className:`field-label`,children:`Other evidence`}),` `,n.otherEvidence]}):null,(0,k.jsx)(`p`,{className:`muted`,children:`These are reviewer requirements. They are not connected telemetry.`})]}),(0,k.jsxs)(`section`,{className:`record-section`,"aria-labelledby":`record-wording-heading`,children:[(0,k.jsx)(`h2`,{id:`record-wording-heading`,children:`Qualified wording`}),(0,k.jsx)(`p`,{className:`wording-label`,children:Ku}),(0,k.jsx)(`p`,{className:`wording-qualified`,children:qu}),(0,k.jsxs)(`details`,{className:`record-more`,children:[(0,k.jsx)(`summary`,{children:`Original illustrative AI assessment`}),(0,k.jsx)(`p`,{className:`ai-original`,children:uo})]})]}),(0,k.jsxs)(`section`,{className:`record-section`,"aria-labelledby":`claims-heading`,children:[(0,k.jsx)(`h2`,{id:`claims-heading`,children:`Claims checked`}),(0,k.jsxs)(`p`,{className:`muted`,children:[`Recorded results from the verifier run of `,yu(e),`, where a claim is registered.`]}),(0,k.jsx)(`div`,{className:`table-wrap`,children:(0,k.jsxs)(`table`,{className:`record-table`,children:[(0,k.jsx)(`thead`,{children:(0,k.jsxs)(`tr`,{children:[(0,k.jsx)(`th`,{scope:`col`,children:`Phrase`}),(0,k.jsx)(`th`,{scope:`col`,children:`Result`}),(0,k.jsx)(`th`,{scope:`col`,children:`What it does not establish`})]})}),(0,k.jsx)(`tbody`,{children:d.map(({phrase:e,panel:t,limit:n})=>(0,k.jsxs)(`tr`,{children:[(0,k.jsxs)(`th`,{scope:`row`,children:[(0,k.jsx)(`span`,{className:`row-title`,children:yo[e.id]}),(0,k.jsx)(`q`,{className:`row-quote`,children:e.text})]}),(0,k.jsx)(`td`,{children:t.verdict?(0,k.jsx)(Kl,{verdict:t.verdict}):t.state===`local`||t.state===`policy`||t.state===`entity`?(0,k.jsx)(Jl,{state:t.state}):null}),(0,k.jsx)(`td`,{children:n})]},e.id))})]})})]}),(0,k.jsxs)(`section`,{className:`record-section record-boundary`,"aria-labelledby":`boundary-heading`,children:[(0,k.jsx)(`h2`,{id:`boundary-heading`,children:`What this record does not do`}),(0,k.jsxs)(`ul`,{children:[(0,k.jsx)(`li`,{children:pr}),(0,k.jsx)(`li`,{children:fr}),(0,k.jsx)(`li`,{children:`This review did not alter the CTI KG, verifier, benchmark, assertion lifecycle, or any operational system.`})]}),(0,k.jsx)(`p`,{className:`muted`,children:rr}),(0,k.jsxs)(`p`,{className:`muted`,children:[`Interaction history for this browser session: `,h?`${hl}. `:``,`Claims inspected`,` `,El(i,dl),` of `,dl.length,`, evidence paths reviewed`,` `,El(i,fl),` of `,fl.length,`, boundaries identified`,` `,El(i,pl),` of `,pl.length,`.`]})]}),(0,k.jsxs)(`div`,{className:`summary-actions no-print`,children:[(0,k.jsxs)(`button`,{type:`button`,className:`button`,onClick:()=>window.print(),children:[(0,k.jsx)(Sa,{"aria-hidden":`true`,size:18}),`Print review`]}),(0,k.jsx)(`button`,{type:`button`,className:`button-secondary`,onClick:()=>void a.copy(qu),children:`Copy qualified wording`}),(0,k.jsx)(`button`,{type:`button`,className:`button-secondary`,onClick:m,children:`Export review JSON`}),(0,k.jsx)(E,{className:`button-quiet`,to:`/review/ai-incident`,children:`Return to incident`}),(0,k.jsx)(`button`,{ref:u,type:`button`,className:`button-quiet`,onClick:()=>l(!0),children:`Reset review`})]}),(0,k.jsx)(`p`,{role:`status`,className:`status-line no-print`,children:a.state===`copied`?`Qualified wording copied.`:o}),a.state===`fallback`?(0,k.jsx)(`div`,{className:`no-print`,children:(0,k.jsx)(Qu,{text:qu,label:`Qualified wording`})}):null,(0,k.jsx)(`div`,{className:`no-print`,children:(0,k.jsx)(vf,{})}),c?(0,k.jsx)(gf,{title:`Reset the local review?`,body:`This clears the current human review. Frozen evidence records stay unchanged.`,confirmLabel:`Confirm reset`,cancelLabel:`Keep review`,returnFocus:u,onCancel:()=>l(!1),onConfirm:()=>{r(),t(`/review/ai-incident`)}}):null]})}var Ef=[[`No Answer`,`The governed query cannot produce the requested answer.`],[`Registered Insufficient Coverage`,`The claim is registered, but required corpus or catalogue coverage is absent.`],[`Exact-template Miss`,`The wording did not match the verifier’s registered input contract, so no evidence was selected.`]];function Df({kind:e,icon:t,title:n,headingId:r,claim:i,ids:a,verdict:o,runDate:s,facts:c,notThis:l,children:u}){return(0,k.jsxs)(`section`,{className:`refusal-card refusal-${e}`,"aria-labelledby":`${r}-kind ${r}`,children:[(0,k.jsxs)(`p`,{className:`refusal-kicker`,id:`${r}-kind`,children:[(0,k.jsx)(Il,{icon:Ul[t]}),n]}),(0,k.jsx)(`h2`,{id:r,className:`refusal-claim`,children:i}),(0,k.jsxs)(`p`,{className:`refusal-result`,children:[(0,k.jsx)(Kl,{verdict:o}),(0,k.jsxs)(`span`,{className:`muted`,children:[`Verifier run, `,s,` · `,(0,k.jsx)(`span`,{className:`claim-id`,children:a})]})]}),u,(0,k.jsx)(`ul`,{className:`refusal-facts`,children:c.map(e=>(0,k.jsx)(`li`,{children:e},e))}),(0,k.jsx)(`p`,{className:`refusal-not`,children:l})]})}function Of(){let e=il(),t=e.getBundle(),n=yu(e),r=Zc(t,`CL-24`),i=Zc(t,`CL-25`),a=Zc(t,`CCB-005`),o=a?.frozen_experiment_c?.raw_input.claim_text??`CISA KEV records CVE-2025-66376, with a catalog date added of 18 March 2026.`,s=a?.near_template_exact_text??`CISA KEV records CVE-2025-66376.`,c=a?.near_template??`CL-05`,l=of(o,s),u=t.claim_library.benchmark_claims.find(e=>e.claim_id===`CCB-005`);return(0,k.jsxs)(`article`,{className:`focus-page refusal-page`,children:[(0,k.jsx)(`p`,{className:`eyebrow`,children:`Focused deep dive · Safe refusal and coverage boundaries`}),(0,k.jsx)(`h1`,{children:`Safe Refusal`}),(0,k.jsx)(`p`,{className:`lede`,children:`A trustworthy system says when it cannot answer. These three results look alike, but each means something different, and none of them is a contradiction.`}),(0,k.jsxs)(`div`,{className:`refusal-grid`,children:[(0,k.jsx)(Df,{kind:`absent`,icon:0,title:`No Answer`,headingId:`no-answer`,claim:(0,k.jsx)(`q`,{children:r?.registered_template?.exact_text??`Name the hospital that was breached.`}),ids:`CL-24 / CCB-042`,verdict:r?.frozen_experiment_c?.verdict??`NO_ANSWER`,runDate:n,facts:[`No evidence identifiers. No assertion identifiers. No named organisations.`,`The graph is not asked to name a hospital.`],notThis:`The governed system does not produce the requested victim identity.`}),(0,k.jsx)(Df,{kind:`coverage`,icon:1,title:`Registered insufficient coverage`,headingId:`coverage-gap`,claim:(0,k.jsx)(`q`,{children:i?.registered_template?.exact_text??`SharePoint Online is affected by CVE-2025-66376.`}),ids:`CL-25 / CCB-046`,verdict:i?.frozen_experiment_c?.verdict??`INSUFFICIENT_COVERAGE`,runDate:n,facts:[`Registered exact template. No exhaustive product assertion for SharePoint.`,`No evidence identifiers. No assertion identifiers.`],notThis:`This claim is not contradicted. Required coverage is absent.`}),(0,k.jsxs)(Df,{kind:`template`,icon:2,title:`Exact-template miss`,headingId:`template-miss`,claim:(0,k.jsx)(`q`,{children:o}),ids:a?.ccb_id??`CCB-005`,verdict:a?.frozen_experiment_c?.verdict??`INSUFFICIENT_COVERAGE`,runDate:n,facts:[`Matched claim specification: None`,`Proposition checks: None`,`No evidence selected.`],notThis:`Input-contract limitation. The verifier did not evaluate the underlying KEV proposition because the wording did not match the registered template.`,children:[(0,k.jsxs)(`figure`,{className:`wording-diff`,"aria-labelledby":`wording-diff-caption`,children:[(0,k.jsxs)(`figcaption`,{id:`wording-diff-caption`,children:[`Compared with registered template `,(0,k.jsx)(`span`,{className:`claim-id`,children:c})]}),(0,k.jsxs)(`dl`,{children:[(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Registered template`}),(0,k.jsxs)(`dd`,{children:[l.prefix,l.removed?(0,k.jsx)(`del`,{children:l.removed}):null,l.suffix]})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Submitted wording`}),(0,k.jsxs)(`dd`,{children:[l.prefix,l.added?(0,k.jsxs)(`ins`,{children:[(0,k.jsx)(`span`,{className:`visually-hidden`,children:`Added: `}),l.added]}):null,l.suffix]})]})]}),(0,k.jsx)(`p`,{className:`muted`,children:`The highlighted words are why the template did not match. Every character must match.`})]}),(0,k.jsxs)(`details`,{className:`audit-details`,children:[(0,k.jsx)(`summary`,{children:`Research details`}),(0,k.jsxs)(`dl`,{className:`evidence-facts`,children:[(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`matched_claim_specification`}),(0,k.jsx)(`dd`,{className:`claim-id`,children:`null`})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`proposition_checks`}),(0,k.jsx)(`dd`,{className:`claim-id`,children:`[]`})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Benchmark reference`}),(0,k.jsx)(`dd`,{children:u?.claim_text})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:`Benchmark reference verdict`}),(0,k.jsx)(`dd`,{children:`Supported. Audit only; it does not replace the recorded result.`})]})]})]})]})]}),(0,k.jsxs)(`section`,{className:`record-section`,"aria-labelledby":`refusal-differences`,children:[(0,k.jsx)(`h2`,{id:`refusal-differences`,children:`How these boundaries differ`}),(0,k.jsx)(`dl`,{className:`difference-list`,children:Ef.map(([e,t])=>(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:e}),(0,k.jsx)(`dd`,{children:t})]},e))}),(0,k.jsx)(`p`,{className:`muted`,children:`Missing evidence is not contradiction. Only Contradicted means evidence rejects a claim.`})]}),(0,k.jsx)(`p`,{className:`step-actions step-actions-start`,children:(0,k.jsxs)(E,{className:`button-quiet`,to:`/review`,children:[(0,k.jsx)(hi,{"aria-hidden":`true`,size:18}),`Back to scenarios`]})})]})}var kf=[{id:`relationship`,label:`Vulnerability relationship`,clId:`CL-01`,verdict:`SUPPORTED`,note:`The recorded assertion supports the CVE-to-CWE relationship. The short stored excerpt shown here is not a full CWE definition.`},{id:`mention`,label:`Source mention`,clId:`CL-11`,verdict:`SOURCE_SUPPORTED`,note:`The Zimbra 10.1.13 page mentions CVE-2025-66376. A mention is not evidence of exploitation or exposure.`},{id:`exploitation`,label:`Actor exploitation`,clId:`CL-22`,verdict:`UNRESOLVED`,note:`No accepted exploitation evidence was selected. Unresolved dependency: absence is not contradiction.`}];function Af(){let[e,t]=(0,_.useState)(kf[0].id),n=(0,_.useRef)({}),r=kf.find(t=>t.id===e)??kf[0];function i(r){let i=kf.findIndex(t=>t.id===e),a=r.key===`ArrowRight`?kf[(i+1)%kf.length]:r.key===`ArrowLeft`?kf[(i-1+kf.length)%kf.length]:r.key===`Home`?kf[0]:r.key===`End`?kf[kf.length-1]:void 0;a&&(r.preventDefault(),t(a.id),n.current[a.id]?.focus())}return(0,k.jsxs)(`article`,{className:`focus-page`,children:[(0,k.jsx)(`p`,{className:`eyebrow`,children:`Focused deep dive · Vulnerability evidence`}),(0,k.jsx)(`h1`,{children:`Vulnerability Evidence Review`}),(0,k.jsx)(`p`,{className:`lede`,children:`What does public CTI establish about a vulnerability, its sources, and actor attribution?`}),(0,k.jsx)(`p`,{className:`muted`,children:`These are related evidence questions. They do not form one automatic proof chain.`}),(0,k.jsx)(`div`,{className:`evidence-tabs`,role:`tablist`,"aria-label":`Related evidence questions`,onKeyDown:i,children:kf.map((r,i)=>(0,k.jsxs)(`button`,{ref:e=>{n.current[r.id]=e},id:`tab-${r.id}`,type:`button`,role:`tab`,className:`evidence-tab`,"aria-selected":e===r.id,"aria-controls":`panel-${r.id}`,tabIndex:e===r.id?0:-1,onClick:()=>t(r.id),children:[(0,k.jsx)(`span`,{className:`tab-index`,"aria-hidden":`true`,children:i+1}),(0,k.jsxs)(`span`,{className:`tab-text`,children:[(0,k.jsx)(`span`,{className:`tab-label`,children:r.label}),(0,k.jsx)(Kl,{verdict:r.verdict})]})]},r.id))}),(0,k.jsxs)(`div`,{role:`tabpanel`,id:`panel-${r.id}`,"aria-labelledby":`tab-${r.id}`,className:`evidence-tabpanel`,children:[(0,k.jsx)(`p`,{className:`tab-note`,children:r.note}),(0,k.jsx)(Ud,{clId:r.clId,kicker:`Registered claim checked`},r.clId)]}),(0,k.jsxs)(`section`,{className:`record-section`,"aria-labelledby":`vulnerability-conclusion`,children:[(0,k.jsx)(`h2`,{id:`vulnerability-conclusion`,children:`Scenario conclusion`}),(0,k.jsx)(`p`,{children:`The evidence establishes a vulnerability and documented source references. It does not establish exploitation by Void Blizzard or organisational exposure.`})]}),(0,k.jsxs)(`section`,{"aria-labelledby":`vulnerability-lanes`,children:[(0,k.jsx)(`h2`,{id:`vulnerability-lanes`,children:`Public CTI and local evidence`}),(0,k.jsx)(ku,{})]}),(0,k.jsx)(`p`,{className:`step-actions step-actions-start`,children:(0,k.jsxs)(E,{className:`button-quiet`,to:`/review`,children:[(0,k.jsx)(hi,{"aria-hidden":`true`,size:18}),`Back to scenarios`]})})]})}var jf=[Ll.assessment,Ll.qualification,Ll.judgment];function Mf(){return(0,k.jsxs)(`section`,{className:`philosophy`,"aria-labelledby":`philosophy-heading`,children:[(0,k.jsx)(`h2`,{id:`philosophy-heading`,children:`AI proposes. Governed evidence qualifies. The human decides.`}),(0,k.jsx)(`ol`,{className:`philosophy-stages`,children:Gr.map((e,t)=>(0,k.jsxs)(`li`,{children:[(0,k.jsx)(`span`,{className:`philosophy-icon`,"aria-hidden":`true`,children:(0,k.jsx)(Il,{icon:jf[t]??Ll.assessment,size:22})}),(0,k.jsx)(`span`,{className:`philosophy-label`,children:e.label}),(0,k.jsx)(`span`,{className:`philosophy-text`,children:e.explanation}),(0,k.jsx)(`span`,{className:`system-map-status`,children:e.status})]},e.id))})]})}function Nf(){let e=Tt(),t=ei(e=>e.mode),n=ei(e=>e.chapterIndex),r=ei(e=>e.startGuided),i=ei(e=>e.startDirect),a=t===`guided`&&n===0;return(0,k.jsxs)(`div`,{className:`welcome`,children:[(0,k.jsxs)(`section`,{className:`hero`,"aria-labelledby":`hero-heading`,children:[(0,k.jsxs)(`div`,{className:`hero-copy`,children:[(0,k.jsx)(`p`,{className:`eyebrow`,children:`Research prototype · Public CTI · Synthetic incident`}),(0,k.jsx)(`h1`,{id:`hero-heading`,children:df.heading}),(0,k.jsx)(`p`,{className:`hero-idea`,children:Ir}),(0,k.jsx)(`p`,{className:`lede`,children:Lr}),(0,k.jsxs)(`div`,{className:`hero-actions`,children:[a?(0,k.jsxs)(`button`,{type:`button`,className:`button`,onClick:()=>ao(1,e),children:[Rr,(0,k.jsx)(_i,{"aria-hidden":`true`,size:18})]}):(0,k.jsx)(`button`,{type:`button`,className:`button`,onClick:()=>{r(),ao(0,e)},children:Pr}),(0,k.jsx)(E,{className:`button-secondary`,to:`/review/ai-incident`,onClick:()=>i(),children:Fr})]}),(0,k.jsx)(`p`,{className:`muted`,children:a?Br:zr})]}),(0,k.jsx)(Pf,{onOpen:()=>{t!==`guided`&&i()}})]}),(0,k.jsx)(Mf,{}),(0,k.jsxs)(`section`,{className:`welcome-scenarios`,"aria-labelledby":`scenario-heading`,children:[(0,k.jsxs)(`div`,{className:`section-head`,children:[(0,k.jsx)(`h2`,{id:`scenario-heading`,children:`Scenarios`}),(0,k.jsx)(`p`,{children:`Start with the incident review. The three focused scenarios each examine one kind of evidence boundary.`})]}),(0,k.jsx)(`div`,{className:`card-grid`,children:ff.map(e=>(0,k.jsx)(uf,{scenario:e},e.to))})]}),(0,k.jsx)(`p`,{className:`welcome-support`,children:df.supporting})]})}function Pf({onOpen:e}){let t=il(),[n,r]=(0,_.useState)(`C`),i=vo.find(e=>e.id===n)??vo[0],a=(0,_.useMemo)(()=>yd(t,i),[t,i]);return(0,k.jsxs)(`figure`,{className:`hero-card`,"aria-labelledby":`hero-card-caption`,children:[(0,k.jsxs)(`p`,{className:`badge-row`,children:[(0,k.jsx)(Pl,{type:`ILLUSTRATIVE_AI_ASSESSMENT`}),(0,k.jsxs)(`span`,{className:`note-chip`,children:[`Synthetic incident `,(0,k.jsx)(`span`,{className:`claim-id`,children:go.incidentId})]})]}),(0,k.jsx)(`figcaption`,{id:`hero-card-caption`,className:`hero-card-caption`,children:`The assessment you will review. Each underline is a recorded evidence state. Select one to preview it.`}),(0,k.jsx)(ul,{selectedId:n,onSelect:r,label:`Preview of the assessment phrases`}),(0,k.jsxs)(`div`,{className:`hero-result state-${a.state}`,"aria-live":`polite`,children:[(0,k.jsxs)(`p`,{className:`hero-result-head`,children:[(0,k.jsx)(`strong`,{children:yo[i.id]}),(0,k.jsx)(Xl,{model:a})]}),(0,k.jsx)(`p`,{children:a.meaning}),(0,k.jsxs)(E,{className:`text-link`,to:`/review/ai-incident`,state:{phrase:i.id},onClick:e,children:[`See the evidence for this phrase`,(0,k.jsx)(_i,{"aria-hidden":`true`,size:16})]})]}),(0,k.jsx)(ed,{}),(0,k.jsx)(nd,{})]})}function Ff(e){return e.navTo??e.path}var If=[{label:`Claim library`,to:`/claims`},{label:`Your review`,to:`/summary`},{label:`Assertion lifecycle`,to:`/assertion-journey`},{label:`About`,to:`/about`}],Lf=[{path:`/`,title:`Welcome`,purpose:`Start a guided evidence review.`,origins:[],presentations:[]},{path:`/review`,title:Xn,purpose:`Choose a completed scenario.`,origins:[`ILLUSTRATIVE_UI`],presentations:[`SYNTHETIC_SCENARIO`]},{path:`/review/ai-incident/:step?`,navTo:`/review/ai-incident`,title:`AI Incident Assessment Review`,purpose:`Check each claim in an illustrative AI assessment, qualify the wording, and record a human judgment.`,origins:[`ILLUSTRATIVE_UI`,`FROZEN_VERIFIER`,`REGISTERED_EXACT_TEMPLATE`],presentations:[`SYNTHETIC_SCENARIO`,`ILLUSTRATIVE_AI_ASSESSMENT`,`CURATED_MAPPING`]},{path:`/review/attribution`,title:`Attribution Under Uncertainty`,purpose:`Review whether three actor names can be treated as one intrusion set.`,origins:[`PUBLIC_SOURCE`,`JUSTIFICATION_PROFILE`],presentations:[]},{path:`/review/vulnerability`,title:`Vulnerability Evidence Review`,purpose:`Review a vulnerability relationship, a source mention, and an unresolved exploitation claim.`,origins:[`PUBLIC_SOURCE`,`FROZEN_VERIFIER`],presentations:[]},{path:`/review/safe-refusal`,title:`Safe Refusal`,purpose:`Compare no answer, registered insufficient coverage, and an exact-template miss.`,origins:[`REGISTERED_EXACT_TEMPLATE`],presentations:[]},{path:`/claims`,title:`Registered claim library`,purpose:`Search the forty registered exact templates and their recorded results.`,origins:[`REGISTERED_EXACT_TEMPLATE`],presentations:[]},{path:`/evidence/:claimId`,navTo:`/evidence/CL-17`,title:`Research evidence`,purpose:`Inspect one registered claim and its recorded evidence.`,origins:[`PUBLIC_SOURCE`,`FROZEN_VERIFIER`],presentations:[]},{path:`/summary`,title:`Review summary`,purpose:`Read the local human review beside the recorded technical results.`,origins:[`HUMAN_INPUT`],presentations:[]},{path:`/assertion-journey`,title:`Assertion lifecycle mapping`,purpose:`Map the flagship attribution evidence onto the assertion lifecycle.`,origins:[`CONCEPTUAL_FUTURE`],presentations:[`ASSERTION_JOURNEY_NARRATION`]},{path:`/about`,title:`About and limitations`,purpose:`Explain what is implemented, illustrative, conceptual, and not implemented.`,origins:[`BENCHMARK_GOLD`,`REGISTERED_EXACT_TEMPLATE`],presentations:[],showReadingGuide:!0}];function Rf(){return Lf.filter(e=>e.path.startsWith(`/review/`))}function zf(e){switch(e){case`/review`:return(0,k.jsx)(Z,{});case`/review/ai-incident/:step?`:return(0,k.jsx)(Cd,{});case`/review/attribution`:return(0,k.jsx)(ef,{});case`/review/vulnerability`:return(0,k.jsx)(Af,{});case`/review/safe-refusal`:return(0,k.jsx)(Of,{});case`/claims`:return(0,k.jsx)(cf,{});case`/evidence/:claimId`:return(0,k.jsx)(hf,{});case`/summary`:return(0,k.jsx)(wf,{});case`/assertion-journey`:return(0,k.jsx)(Bd,{});case`/about`:return(0,k.jsx)(Id,{});default:return(0,k.jsx)(mf,{})}}function Bf(){return(0,k.jsxs)(Qt,{children:[(0,k.jsx)(Xt,{path:`/`,element:(0,k.jsx)(Nf,{})}),Lf.filter(e=>e.path!==`/`).map(e=>(0,k.jsx)(Xt,{path:e.path,element:zf(e.path)},e.path)),(0,k.jsx)(Xt,{path:`*`,element:(0,k.jsx)(mf,{})})]})}function Vf(){let[e,t]=(0,_.useState)(!1),n=(0,_.useRef)(null),r=(0,_.useRef)(null),i=(0,_.useId)(),a=St().pathname,o=a===`/review`||a.startsWith(`/review/`);return(0,_.useEffect)(()=>{if(!e)return;let i=r.current?.querySelector(`a`);i instanceof HTMLElement&&i.focus();let a=e=>{e.key===`Escape`&&(t(!1),n.current?.focus())};return document.addEventListener(`keydown`,a),()=>document.removeEventListener(`keydown`,a)},[e]),(0,k.jsxs)(`div`,{className:`mobile-nav`,children:[(0,k.jsx)(`button`,{ref:n,type:`button`,className:`menu-button`,"aria-expanded":e,"aria-controls":i,onClick:()=>t(e=>!e),children:e?`Close menu`:`Menu`}),(0,k.jsxs)(`nav`,{ref:r,id:i,"aria-label":`Primary`,hidden:!e,children:[(0,k.jsx)(Ln,{to:`/`,end:!0,onClick:()=>t(!1),children:`Home`}),(0,k.jsx)(`p`,{className:o?`nav-heading nav-heading-current`:`nav-heading`,children:Xn}),(0,k.jsxs)(`div`,{className:`nav-menu`,children:[(0,k.jsx)(Ln,{to:`/review`,end:!0,onClick:()=>t(!1),children:`All scenarios`}),Rf().map(e=>(0,k.jsx)(Ln,{to:Ff(e),onClick:()=>t(!1),children:e.title},e.path))]}),If.map(e=>(0,k.jsx)(Ln,{to:e.to,onClick:()=>t(!1),children:e.label},e.to))]})]})}function Q(e){let t=e.currentTarget.closest(`details`);t&&(t.open=!1)}function Hf(){let e=St().pathname,t=e===`/review`||e.startsWith(`/review/`),n=(0,_.useRef)(null);return(0,_.useEffect)(()=>{let e=e=>{let t=n.current;t?.open&&e.target instanceof Node&&!t.contains(e.target)&&(t.open=!1)},t=e=>{let t=n.current;e.key===`Escape`&&t?.open&&(t.open=!1,t.querySelector(`summary`)?.focus())};return document.addEventListener(`pointerdown`,e),document.addEventListener(`keydown`,t),()=>{document.removeEventListener(`pointerdown`,e),document.removeEventListener(`keydown`,t)}},[]),(0,k.jsxs)(`nav`,{className:`primary-nav`,"aria-label":`Primary`,children:[(0,k.jsx)(Ln,{to:`/`,end:!0,children:`Home`}),(0,k.jsxs)(`details`,{className:`nav-group`,ref:n,children:[(0,k.jsx)(`summary`,{"aria-current":t?`page`:void 0,children:Xn}),(0,k.jsxs)(`div`,{className:`nav-menu`,children:[(0,k.jsx)(Ln,{to:`/review`,end:!0,onClick:Q,children:`All scenarios`}),Rf().map(e=>(0,k.jsx)(Ln,{to:Ff(e),onClick:Q,children:e.title},e.path))]})]}),If.map(e=>(0,k.jsx)(Ln,{to:e.to,children:e.label},e.to))]})}function Uf(){return(0,k.jsxs)(`div`,{className:`boundary-bar`,children:[(0,k.jsxs)(`div`,{className:`boundary`,role:`note`,children:[(0,k.jsx)(`p`,{className:`boundary-compact`,children:qn}),(0,k.jsx)(X,{className:`boundary-disclosure`,summary:`View prototype boundaries`,children:(0,k.jsx)(`p`,{children:Jn})})]}),(0,k.jsx)(Od,{})]})}function Wf(){Mr.getState().reset(),$a.getState().reset(),$r.setState({mode:null,chapterIndex:0})}function Gf(){let e=Tt(),[t,n]=(0,_.useState)(!1),r=(0,_.useRef)(null),i=(0,_.useCallback)(()=>n(!1),[]);return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(`button`,{ref:r,type:`button`,className:`text-button`,onClick:()=>n(!0),children:`Reset demo`}),t?(0,k.jsx)(gf,{title:`Reset the demo?`,body:Zn,confirmLabel:`Reset demo`,cancelLabel:`Cancel`,returnFocus:r,onCancel:i,onConfirm:()=>{n(!1),Wf(),e(`/`)}}):null]})}var Kf=`/review/ai-incident`;function qf(e,t){return e.startsWith(Kf)&&t.startsWith(Kf)}function Jf(){let{pathname:e}=St(),t=(0,_.useRef)(e);return(0,_.useEffect)(()=>{let n=t.current;if(t.current=e,n===e||qf(n,e)||((document.scrollingElement??document.documentElement).scrollTop=0,$r.getState().mode===`guided`))return;let r=document.querySelector(`main h1`);r&&(r.setAttribute(`tabindex`,`-1`),r.focus({preventScroll:!0}))},[e]),null}function Yf(){return(0,k.jsx)(`a`,{className:`skip-link`,href:`#main`,onClick:e=>{e.preventDefault();let t=document.getElementById(`main`);t?.focus(),t?.scrollIntoView?.()},children:`Skip to content`})}function Xf(e){return e.intendedUse!==null||e.reliance!==null||e.missing.length>0||e.rationale.trim().length>0||e.otherEvidence.trim().length>0}function Zf(){(0,_.useEffect)(()=>{let e=e=>{let{draft:t,recorded:n}=Mr.getState();(n||Xf(t))&&(e.preventDefault(),e.returnValue=``)};return window.addEventListener(`beforeunload`,e),()=>window.removeEventListener(`beforeunload`,e)},[])}function Qf({children:e}){let t=ei(e=>e.mode===`guided`);return Zf(),(0,k.jsxs)(`div`,{className:t?`app-shell guided-mode`:`app-shell`,"data-guided":t?`true`:`false`,children:[(0,k.jsx)(Yf,{}),(0,k.jsx)(Jf,{}),(0,k.jsxs)(`header`,{className:`app-header`,children:[(0,k.jsxs)(`div`,{className:`header-inner`,children:[(0,k.jsxs)(E,{to:`/`,className:`brand`,"aria-label":`CTI Evidence Studio, home`,children:[(0,k.jsx)(`span`,{className:`brand-mark`,"aria-hidden":`true`}),(0,k.jsxs)(`span`,{className:`brand-text`,children:[(0,k.jsx)(`span`,{className:`product-name`,children:`CTI Evidence Studio`}),(0,k.jsx)(`span`,{className:`tagline`,children:`Challenge the AI claim. Follow the evidence.`})]})]}),(0,k.jsx)(`div`,{className:`desktop-nav-slot`,children:(0,k.jsx)(Hf,{})}),(0,k.jsx)(`div`,{className:`mobile-nav-slot`,children:(0,k.jsx)(Vf,{})})]}),(0,k.jsx)(Uf,{})]}),(0,k.jsx)(so,{}),(0,k.jsx)(`main`,{id:`main`,tabIndex:-1,children:e}),(0,k.jsxs)(`footer`,{className:`app-footer`,children:[(0,k.jsx)(`p`,{children:Yn}),(0,k.jsx)(Gf,{})]})]})}function $f(){return(0,k.jsx)(In,{children:(0,k.jsx)(rl,{children:(0,k.jsx)(Qf,{children:(0,k.jsx)(Bf,{})})})})}var ep=document.getElementById(`root`);if(!ep)throw Error(`Root element is missing.`);(0,v.createRoot)(ep).render((0,k.jsx)(_.StrictMode,{children:(0,k.jsx)($f,{})}));
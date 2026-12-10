var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function x(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var ee=x.prototype=new b;ee.constructor=x,_(ee,y.prototype),ee.isPureReactComponent=!0;var te=Array.isArray;function ne(){}var S={H:null,A:null,T:null,S:null},re=Object.prototype.hasOwnProperty;function C(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function ie(e,t){return C(e.type,t,e.props)}function ae(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function oe(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var se=/\/+/g;function ce(e,t){return typeof e==`object`&&e&&e.key!=null?oe(``+e.key):t.toString(36)}function le(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(ne,ne):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function ue(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,ue(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+ce(e,0):a,te(o)?(i=``,c!=null&&(i=c.replace(se,`$&/`)+`/`),ue(o,r,i,``,function(e){return e})):o!=null&&(ae(o)&&(o=ie(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(se,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(te(e))for(var u=0;u<e.length;u++)a=e[u],s=l+ce(a,u),c+=ue(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+ce(a,u++),c+=ue(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return ue(le(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function de(e,t,n){if(e==null)return e;var r=[],i=0;return ue(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function fe(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var pe=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function me(e){var t=S.T,n={};n.types=t===null?null:t.types,S.T=n;try{var r=e(),i=S.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(ne,pe)}catch(e){pe(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),S.T=t}}function he(e){var t=S.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else me(he.bind(null,e))}var ge={map:de,forEach:function(e,t,n){de(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return de(e,function(){t++}),t},toArray:function(e){return de(e,function(e){return e})||[]},only:function(e){if(!ae(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=ge,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=x,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=S,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return S.H.useMemoCache(e)}},e.addTransitionType=he,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!re.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return C(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)re.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return C(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=ae,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:fe}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=me,e.unstable_useCacheRefresh=function(){return S.H.useCacheRefresh()},e.use=function(e){return S.H.use(e)},e.useActionState=function(e,t,n){return S.H.useActionState(e,t,n)},e.useCallback=function(e,t){return S.H.useCallback(e,t)},e.useContext=function(e){return S.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return S.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return S.H.useEffect(e,t)},e.useEffectEvent=function(e){return S.H.useEffectEvent(e)},e.useId=function(){return S.H.useId()},e.useImperativeHandle=function(e,t,n){return S.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return S.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return S.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return S.H.useMemo(e,t)},e.useOptimistic=function(e,t){return S.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return S.H.useReducer(e,t,n)},e.useRef=function(e){return S.H.useRef(e)},e.useState=function(e){return S.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return S.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return S.H.useTransition()},e.version=`19.3.1`})),u=o(((e,t)=>{t.exports=l()})),d=o((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,ee||(ee=!0,ie());else{var t=n(l);t!==null&&se(x,t.startTime-e)}}}var ee=!1,te=-1,ne=5,S=-1;function re(){return g?!0:!(e.unstable_now()-S<ne)}function C(){if(g=!1,ee){var t=e.unstable_now();S=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(te),te=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&re());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&se(x,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?ie():ee=!1}}}var ie;if(typeof y==`function`)ie=function(){y(C)};else if(typeof MessageChannel<`u`){var ae=new MessageChannel,oe=ae.port2;ae.port1.onmessage=C,ie=function(){oe.postMessage(null)}}else ie=function(){_(C,0)};function se(t,n){te=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):ne=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(te),te=-1):h=!0,se(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,ee||(ee=!0,ie()))),r},e.unstable_shouldYield=re,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),f=o(((e,t)=>{t.exports=d()})),p=o((e=>{var t=u();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`);function c(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}var l=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return c(e,t,null,r)},e.flushSync=function(e){var t=l.T,n=i.p;try{if(l.T=null,i.p=2,e)return e()}finally{l.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=d(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=d(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return l.H.useFormState(e,t,n)},e.useFormStatus=function(){return l.H.useHostTransitionStatus()},e.version=`19.3.1`})),m=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=p()})),h=o((e=>{var t=f(),n=u(),r=m();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function d(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function p(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=p(e),t!==null)return t;e=e.sibling}return null}function h(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&h(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(i(559))}}var x=null,ee=null;function te(e,t,n){return e===n||e===t&&(x=e,!0)}function ne(e,t,n){return e===n?(ee=e,!1):e===t&&(ee!==null&&(x=e),!0)}function S(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function re(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var C=Object.assign,ie=Symbol.for(`react.element`),ae=Symbol.for(`react.transitional.element`),oe=Symbol.for(`react.portal`),se=Symbol.for(`react.fragment`),ce=Symbol.for(`react.strict_mode`),le=Symbol.for(`react.profiler`),ue=Symbol.for(`react.consumer`),de=Symbol.for(`react.context`),fe=Symbol.for(`react.forward_ref`),pe=Symbol.for(`react.suspense`),me=Symbol.for(`react.suspense_list`),he=Symbol.for(`react.memo`),ge=Symbol.for(`react.lazy`),_e=Symbol.for(`react.activity`),ve=Symbol.for(`react.legacy_hidden`),ye=Symbol.for(`react.memo_cache_sentinel`),be=Symbol.for(`react.view_transition`),xe=Symbol.for(`react.recoverable`),Se=Symbol.iterator;function Ce(e){return typeof e!=`object`||!e?null:(e=Se&&e[Se]||e[`@@iterator`],typeof e==`function`?e:null)}var we=Symbol.for(`react.client.reference`);function Te(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===we?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case se:return`Fragment`;case le:return`Profiler`;case ce:return`StrictMode`;case pe:return`Suspense`;case me:return`SuspenseList`;case _e:return`Activity`;case be:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case oe:return`Portal`;case de:return e.displayName||`Context`;case ue:return(e._context.displayName||`Context`)+`.Consumer`;case fe:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`);case he:return t=e.displayName||null,t===null?Te(e.type)||`Memo`:t;case ge:t=e._payload,e=e._init;try{return Te(e(t))}catch{}}return null}var Ee=Array.isArray,w=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,T=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,De={pending:!1,data:null,method:null,action:null},Oe=[],ke=-1;function Ae(e){return{current:e}}function je(e){0>ke||(e.current=Oe[ke],Oe[ke]=null,ke--)}function Me(e,t){ke++,Oe[ke]=e.current,e.current=t}var Ne=Ae(null),Pe=Ae(null),Fe=Ae(null),Ie=Ae(null);function Le(e,t){switch(Me(Fe,t),Me(Pe,e),Me(Ne,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?up(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=up(t),e=dp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}je(Ne),Me(Ne,e)}function Re(){je(Ne),je(Pe),je(Fe)}function ze(e){var t=e.memoizedState;t!==null&&(sh._currentValue=t.memoizedState,Me(Ie,e)),t=Ne.current;var n=dp(t,e.type);t!==n&&(Me(Pe,e),Me(Ne,n))}function Be(e){Pe.current===e&&(je(Ne),je(Pe)),Ie.current===e&&(je(Ie),sh._currentValue=De)}var Ve,He;function Ue(e){if(Ve===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Ve=t&&t[1]||``,He=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Ve+e+He}var We=!1;function Ge(e,t){if(!e||We)return``;We=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{We=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Ue(n):``}function Ke(e,t){switch(e.tag){case 26:case 27:case 5:return Ue(e.type);case 16:return Ue(`Lazy`);case 13:return e.child!==t&&t!==null?Ue(`Suspense Fallback`):Ue(`Suspense`);case 19:return Ue(`SuspenseList`);case 0:case 15:return Ge(e.type,!1);case 11:return Ge(e.type.render,!1);case 1:return Ge(e.type,!0);case 31:return Ue(`Activity`);case 30:return Ue(`ViewTransition`);default:return``}}function qe(e){try{var t=``,n=null;do t+=Ke(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Je=Object.prototype.hasOwnProperty,Ye=t.unstable_scheduleCallback,Xe=t.unstable_cancelCallback,Ze=t.unstable_shouldYield,Qe=t.unstable_requestPaint,$e=t.unstable_now,et=t.unstable_getCurrentPriorityLevel,tt=t.unstable_ImmediatePriority,nt=t.unstable_UserBlockingPriority,rt=t.unstable_NormalPriority,it=t.unstable_LowPriority,at=t.unstable_IdlePriority,ot=t.log,st=t.unstable_setDisableYieldValue,ct=null,lt=null;function ut(e){if(typeof ot==`function`&&st(e),lt&&typeof lt.setStrictMode==`function`)try{lt.setStrictMode(ct,e)}catch{}}var dt=Math.clz32?Math.clz32:mt,ft=Math.log,pt=Math.LN2;function mt(e){return e>>>=0,e===0?32:31-(ft(e)/pt|0)|0}var ht=256,gt=262144,_t=4194304;function vt(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function yt(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=vt(n))):i=vt(o):i=vt(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=vt(n))):i=vt(o)):i=vt(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function bt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function xt(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-dt(n),i=1<<r;t|=e[r],n&=~i}return t}function St(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function Ct(){var e=_t;return _t<<=1,!(_t&62914560)&&(_t=4194304),e}function wt(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Tt(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Et(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-dt(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&Dt(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function Dt(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-dt(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function Ot(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-dt(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function kt(e,t){var n=t&-t;return n=n&42?1:At(n),(n&(e.suspendedLanes|t))===0?n:0}function At(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function jt(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function Mt(){var e=T.p;return e===0?(e=window.event,e===void 0?32:Ch(e.type)):e}function Nt(e,t){var n=T.p;try{return T.p=e,t()}finally{T.p=n}}var Pt=Math.random().toString(36).slice(2),Ft=`__reactFiber$`+Pt,It=`__reactProps$`+Pt,Lt=`__reactContainer$`+Pt,Rt=`__reactEvents$`+Pt,zt=`__reactListeners$`+Pt,Bt=`__reactHandles$`+Pt,Vt=`__reactResources$`+Pt,Ht=`__reactMarker$`+Pt,Ut=`__reactLoad$`+Pt;function Wt(e){delete e[Ft],delete e[It],delete e[zt],delete e[Bt]}function Gt(e){var t;if(t=e[Ft])return t;for(var n=e.parentNode;n;){if(t=n[Lt]||n[Ft]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fm(e);e!==null;){if(n=e[Ft])return n;e=fm(e)}return t}e=n,n=e.parentNode}return null}function Kt(e){if(e=e[Ft]||e[Lt]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function qt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function Jt(e){var t=e[Vt];return t||=e[Vt]={hoistableStyles:new Map,hoistableScripts:new Map}}function Yt(e){e[Ht]=!0}function Xt(e){e[Ut]=void 0}var Zt=new Set,Qt={};function $t(e,t){en(e,t),en(e+`Capture`,t)}function en(e,t){for(Qt[e]=t,e=0;e<t.length;e++)Zt.add(t[e])}var tn=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),nn={},rn={};function an(e){return Je.call(rn,e)?!0:Je.call(nn,e)?!1:tn.test(e)?rn[e]=!0:(nn[e]=!0,!1)}var E=!1;function on(){var e=E;return E=!1,e}function sn(e,t,n){if(an(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function cn(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function ln(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function un(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function dn(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function fn(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function pn(e){if(!e._valueTracker){var t=dn(e)?`checked`:`value`;e._valueTracker=fn(e,t,``+e[t])}}function mn(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=dn(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var hn=/[\n"\\]/g;function gn(e){return e.replace(hn,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function _n(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+un(t)):e.value!==``+un(t)&&(e.value=``+un(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):yn(e,un(n)):o===`number`&&e.value==t?yn(e,un(e.value)):yn(e,un(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+un(s):e.removeAttribute(`name`)}function vn(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){pn(e);return}n=n==null?``:``+un(n),t=t==null?n:``+un(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),pn(e)}function yn(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function bn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+un(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function xn(e,t,n){t!=null&&(t=``+un(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+un(n)}function Sn(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(Ee(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=un(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),pn(e)}function Cn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var wn=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function Tn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||wn.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function En(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,E=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(Tn(e,a,r),E=!0)}else for(var o in t)t.hasOwnProperty(o)&&Tn(e,o,t[o])}function Dn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var On=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),kn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function An(e){return kn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function jn(){}var Mn=null;function Nn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Pn=null,Fn=null;function D(e){var t=Kt(e);if(t&&(e=t.stateNode)){var n=e[It]||null;switch(e=t.stateNode,t.type){case`input`:if(_n(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+gn(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[It]||null;if(!a)throw Error(i(90));_n(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&mn(r)}break;case`textarea`:xn(e,n.value,n.defaultValue);break;case`select`:t=n.value,t!=null&&bn(e,!!n.multiple,t,!1)}}}var In=!1;function Ln(e,t,n){if(In)return e(t,n);In=!0;try{return e(t)}finally{if(In=!1,(Pn!==null||Fn!==null)&&(Rd(),Pn&&(t=Pn,e=Fn,Fn=Pn=null,D(t),e)))for(t=0;t<e.length;t++)D(e[t])}}function Rn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[It]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var zn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,Bn=!1;if(zn)try{var Vn={};Object.defineProperty(Vn,"passive",{get:function(){Bn=!0}}),window.addEventListener(`test`,Vn,Vn),window.removeEventListener(`test`,Vn,Vn)}catch{Bn=!1}var Hn=null,Un=null,Wn=null;function Gn(){if(Wn)return Wn;var e,t=Un,n=t.length,r,i=`value`in Hn?Hn.value:Hn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Wn=i.slice(e,1<r?1-r:void 0)}function Kn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function qn(){return!0}function Jn(){return!1}function Yn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?qn:Jn,this.isPropagationStopped=Jn,this}return C(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=qn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=qn)},persist:function(){},isPersistent:qn}),t}var Xn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Zn=Yn(Xn),Qn=C({},Xn,{view:0,detail:0}),$n=Yn(Qn),er,tr,nr,rr=C({},Qn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:mr,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==nr&&(nr&&e.type===`mousemove`?(er=e.screenX-nr.screenX,tr=e.screenY-nr.screenY):tr=er=0,nr=e),er)},movementY:function(e){return`movementY`in e?e.movementY:tr}}),ir=Yn(rr),ar=Yn(C({},rr,{dataTransfer:0})),or=Yn(C({},Qn,{relatedTarget:0})),sr=Yn(C({},Xn,{animationName:0,elapsedTime:0,pseudoElement:0})),cr=Yn(C({},Xn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),lr=Yn(C({},Xn,{data:0})),ur={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},dr={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},fr={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function pr(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=fr[e])?!!t[e]:!1}function mr(){return pr}var hr=Yn(C({},Qn,{key:function(e){if(e.key){var t=ur[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Kn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?dr[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:mr,charCode:function(e){return e.type===`keypress`?Kn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Kn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),gr=Yn(C({},rr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),_r=Yn(C({},Xn,{submitter:0})),vr=Yn(C({},Qn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:mr})),yr=Yn(C({},Xn,{propertyName:0,elapsedTime:0,pseudoElement:0})),br=Yn(C({},rr,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),xr=Yn(C({},Xn,{newState:0,oldState:0,source:0})),Sr=[9,13,27,32],Cr=zn&&`CompositionEvent`in window,wr=null;zn&&`documentMode`in document&&(wr=document.documentMode);var Tr=zn&&`TextEvent`in window&&!wr,Er=zn&&(!Cr||wr&&8<wr&&11>=wr),Dr=` `,Or=!1;function kr(e,t){switch(e){case`keyup`:return Sr.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function Ar(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var jr=!1;function Mr(e,t){switch(e){case`compositionend`:return Ar(t);case`keypress`:return t.which===32?(Or=!0,Dr):null;case`textInput`:return e=t.data,e===Dr&&Or?null:e;default:return null}}function Nr(e,t){if(jr)return e===`compositionend`||!Cr&&kr(e,t)?(e=Gn(),Wn=Un=Hn=null,jr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return Er&&t.locale!==`ko`?null:t.data;default:return null}}var Pr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Fr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!Pr[e.type]:t===`textarea`}function Ir(e,t,n,r){Pn?Fn?Fn.push(r):Fn=[r]:Pn=r,t=Jf(t,`onChange`),0<t.length&&(n=new Zn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var Lr=null,Rr=null;function zr(e){Vf(e,0)}function Br(e){if(mn(qt(e)))return e}function Vr(e,t){if(e===`change`)return t}var Hr=!1;if(zn){var Ur;if(zn){var Wr=`oninput`in document;if(!Wr){var Gr=document.createElement(`div`);Gr.setAttribute(`oninput`,`return;`),Wr=typeof Gr.oninput==`function`}Ur=Wr}else Ur=!1;Hr=Ur&&(!document.documentMode||9<document.documentMode)}function Kr(){Lr&&(Lr.detachEvent(`onpropertychange`,qr),Rr=Lr=null)}function qr(e){if(e.propertyName===`value`&&Br(Rr)){var t=[];Ir(t,Rr,e,Nn(e)),Ln(zr,t)}}function Jr(e,t,n){e===`focusin`?(Kr(),Lr=t,Rr=n,Lr.attachEvent(`onpropertychange`,qr)):e===`focusout`&&Kr()}function Yr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return Br(Rr)}function Xr(e,t){if(e===`click`)return Br(t)}function Zr(e,t){if(e===`input`||e===`change`)return Br(t)}function Qr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var $r=typeof Object.is==`function`?Object.is:Qr;function ei(e,t){if($r(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Je.call(t,i)||!$r(e[i],t[i]))return!1}return!0}function ti(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function ni(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ri(e,t){var n=ni(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=ni(n)}}function ii(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?ii(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function ai(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=ti(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=ti(e.document)}return t}function oi(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var si=zn&&`documentMode`in document&&11>=document.documentMode,ci=null,li=null,ui=null,di=!1;function fi(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;di||ci==null||ci!==ti(r)||(r=ci,`selectionStart`in r&&oi(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),ui&&ei(ui,r)||(ui=r,r=Jf(li,`onSelect`),0<r.length&&(t=new Zn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=ci)))}function pi(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var mi={animationend:pi(`Animation`,`AnimationEnd`),animationiteration:pi(`Animation`,`AnimationIteration`),animationstart:pi(`Animation`,`AnimationStart`),transitionrun:pi(`Transition`,`TransitionRun`),transitionstart:pi(`Transition`,`TransitionStart`),transitioncancel:pi(`Transition`,`TransitionCancel`),transitionend:pi(`Transition`,`TransitionEnd`)},hi={},gi={};zn&&(gi=document.createElement(`div`).style,`AnimationEvent`in window||(delete mi.animationend.animation,delete mi.animationiteration.animation,delete mi.animationstart.animation),`TransitionEvent`in window||delete mi.transitionend.transition);function _i(e){if(hi[e])return hi[e];if(!mi[e])return e;var t=mi[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in gi)return hi[e]=t[n];return e}var vi=_i(`animationend`),yi=_i(`animationiteration`),bi=_i(`animationstart`),xi=_i(`transitionrun`),O=_i(`transitionstart`),Si=_i(`transitioncancel`),Ci=_i(`transitionend`),wi=new Map,Ti=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);Ti.push(`scrollEnd`);function Ei(e,t){wi.set(e,t),$t(t,[e])}var Di=0;function Oi(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=yd.identifierPrefix;var n=Di++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function ki(e){if(e==null||typeof e==`string`)return e;var t=null,n=Dd;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function Ai(e,t){return e=ki(e),t=ki(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var ji=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},Mi=[],Ni=0,Pi=0;function Fi(){for(var e=Ni,t=Pi=Ni=0;t<e;){var n=Mi[t];Mi[t++]=null;var r=Mi[t];Mi[t++]=null;var i=Mi[t];Mi[t++]=null;var a=Mi[t];if(Mi[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&zi(n,i,a)}}function Ii(e,t,n,r){Mi[Ni++]=e,Mi[Ni++]=t,Mi[Ni++]=n,Mi[Ni++]=r,Pi|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Li(e,t,n,r){return Ii(e,t,n,r),Bi(e)}function Ri(e,t){return Ii(e,null,null,t),Bi(e)}function zi(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-dt(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function Bi(e){if(50<Od)throw Od=0,kd=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Vi={};function Hi(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ui(e,t,n,r){return new Hi(e,t,n,r)}function Wi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Gi(e,t){var n=e.alternate;return n===null?(n=Ui(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Ki(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function qi(e,t,n,r,a,o){var s=0;if(r=e,typeof r==`function`)Wi(r)&&(s=1);else if(typeof r==`string`)s=qm(e,n,Ne.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case _e:return e=Ui(31,n,t,a),e.elementType=_e,e.lanes=o,e;case se:return Ji(n.children,a,o,t);case ce:s=8,a|=24;break;case le:return e=Ui(12,n,t,a|2),e.elementType=le,e.lanes=o,e;case pe:return e=Ui(13,n,t,a),e.elementType=pe,e.lanes=o,e;case me:return e=Ui(19,n,t,a),e.elementType=me,e.lanes=o,e;case ve:case be:return e=a|32,e=Ui(30,n,t,e),e.elementType=be,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case de:s=10;break e;case ue:s=9;break e;case fe:s=11;break e;case he:s=14;break e;case ge:s=16,r=null;break e}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=Ui(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function Ji(e,t,n,r){return e=Ui(7,e,r,t),e.lanes=n,e}function Yi(e,t,n){return e=Ui(6,e,null,t),e.lanes=n,e}function Xi(e){var t=Ui(18,null,null,0);return t.stateNode=e,t}function Zi(e,t,n){return t=Ui(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Qi=new WeakMap;function $i(e,t){if(typeof e==`object`&&e){var n=Qi.get(e);return n===void 0?(t={value:e,source:t,stack:qe(t)},Qi.set(e,t),t):n}return{value:e,source:t,stack:qe(t)}}var ea=[],ta=0,na=null,ra=0,ia=[],aa=0,oa=null,sa=1,ca=``;function la(e,t){ea[ta++]=ra,ea[ta++]=na,na=e,ra=t}function ua(e,t,n){ia[aa++]=sa,ia[aa++]=ca,ia[aa++]=oa,oa=e;var r=sa;e=ca;var i=32-dt(r)-1;r&=~(1<<i),n+=1;var a=32-dt(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,sa=1<<32-dt(t)+i|n<<i|r,ca=a+e}else sa=1<<a|n<<i|r,ca=e}function da(e){e.return!==null&&(la(e,1),ua(e,1,0))}function fa(e){for(;e===na;)na=ea[--ta],ea[ta]=null,ra=ea[--ta],ea[ta]=null;for(;e===oa;)oa=ia[--aa],ia[aa]=null,ca=ia[--aa],ia[aa]=null,sa=ia[--aa],ia[aa]=null}function pa(e,t){ia[aa++]=sa,ia[aa++]=ca,ia[aa++]=oa,sa=t.id,ca=t.overflow,oa=e}var ma=null,ha=null,k=!1,ga=null,_a=!1,va=Error(i(519));function ya(e){throw Ta($i(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),va}function ba(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[Ft]=e,t[It]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<zf.length;n++)Q(zf[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),vn(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),Sn(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||ep(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=jn),t=!0):t=!1,t||ya(e,!0)}function xa(e){for(ma=e.return;ma;)switch(ma.tag){case 5:case 31:case 13:_a=!1;return;case 27:case 3:_a=!0;return;default:ma=ma.return}}function Sa(e){if(e!==ma)return!1;if(!k)return xa(e),k=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||pp(e.type,e.memoizedProps)),n=!n),n&&ha&&ya(e),xa(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));ha=dm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));ha=dm(e)}else t===27?(t=ha,Sp(e.type)?(e=um,um=null,ha=e):ha=t):ha=ma?lm(e.stateNode.nextSibling):null;return!0}function Ca(){ha=ma=null,k=!1}function wa(){var e=ga;return e!==null&&(dd===null?dd=e:dd.push.apply(dd,e),ga=null),e}function Ta(e){ga===null?ga=[e]:ga.push(e)}var Ea=Ae(null),Da=null,Oa=null;function ka(e,t,n){Me(Ea,t._currentValue),t._currentValue=n}function Aa(e){e._currentValue=Ea.current,je(Ea)}function ja(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Ma(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;e:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),ja(o.return,n,e),r||(s=null);break e}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),ja(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),ja(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function Na(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;$r(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===Ie.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[sh]:e.push(sh))}a=a.return}return e!==null&&Ma(t,e,n,r),t.flags|=262144,e!==null}function Pa(e){for(e=e.firstContext;e!==null;){if(!$r(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Fa(e){Da=e,Oa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ia(e){return Ra(Da,e)}function La(e,t){return Da===null&&Fa(e),Ra(e,t)}function Ra(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Oa===null){if(e===null)throw Error(i(308));Oa=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Oa=Oa.next=t;return n}var za=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},Ba=t.unstable_scheduleCallback,Va=t.unstable_NormalPriority,Ha={$$typeof:de,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ua(){return{controller:new za,data:new Map,refCount:0}}function Wa(e){e.refCount--,e.refCount===0&&Ba(Va,function(){e.controller.abort()})}function Ga(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var Ka=null;function qa(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Ja=null,Ya=0,Xa=0,Za=null;function Qa(e,t){if(Ja===null){var n=Ja=[];Ya=0,Xa=Pf(),Za={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return Ya++,t.then($a,$a),t}function $a(){if(--Ya===0&&(Ka=null,Ja!==null)){Za!==null&&(Za.status=`fulfilled`);var e=Ja;Ja=null,Xa=0,Za=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function eo(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var to=w.S;w.S=function(e,t){if(md=$e(),typeof t==`object`&&t&&typeof t.then==`function`&&Qa(e,t),Ka!==null)for(var n=bf;n!==null;)Ga(n,Ka),n=n.next;if(n=e.types,n!==null){for(var r=bf;r!==null;)Ga(r,n),r=r.next;if(Xa!==0){r=Ka,r===null&&(r=Ka=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}to!==null&&to(e,t)};var no=Ae(null);function ro(){var e=no.current;return e===null?Qu.pooledCache:e}function io(e,t){t===null?Me(no,no.current):Me(no,t.pool)}function ao(){var e=ro();return e===null?null:{parent:Ha._currentValue,pool:e}}var oo=Error(i(460)),so=Error(i(474)),co=Error(i(542)),lo={then:function(){}};function uo(e){return e=e.status,e===`fulfilled`||e===`rejected`}function fo(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(jn,jn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,ho(e),e===void 0&&!(`reason`in t)?Error(i(600)):e;default:if(typeof t.status==`string`)t.then(jn,jn);else{if(e=Qu,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,ho(e),e}throw A=t,oo}}function po(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(A=e,oo):e}}var A=null;function mo(){if(A===null)throw Error(i(459));var e=A;return A=null,e}function ho(e){if(e===oo||e===co)throw Error(i(483))}var go=null,_o=0;function vo(e){var t=_o;return _o+=1,go===null&&(go=[]),fo(go,e,t)}function yo(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function bo(e,t){throw t.$$typeof===ie?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function xo(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=Gi(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=0x8000002,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=Yi(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===se?(e=d(e,t,n.props.children,r,n.key),yo(e,n),e):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===ge&&po(i)===t.type)?(t=a(t,n.props),yo(t,n),t.return=e,t):(t=qi(n.type,n.key,n.props,null,e.mode,r),yo(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Zi(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=Ji(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=Yi(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case ae:return n=qi(t.type,t.key,t.props,null,e.mode,n),yo(n,t),n.return=e,n;case oe:return t=Zi(t,e.mode,n),t.return=e,t;case ge:return t=po(t),f(e,t,n)}if(Ee(t)||Ce(t))return t=Ji(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,vo(t),n);if(t.$$typeof===de)return f(e,La(e,t),n);bo(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case ae:return n.key===i?l(e,t,n,r):null;case oe:return n.key===i?u(e,t,n,r):null;case ge:return n=po(n),p(e,t,n,r)}if(Ee(n)||Ce(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,vo(n),r);if(n.$$typeof===de)return p(e,t,La(e,n),r);bo(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case ae:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case oe:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case ge:return r=po(r),m(e,t,n,r,i)}if(Ee(r)||Ce(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,vo(r),i);if(r.$$typeof===de)return m(e,t,n,La(t,r),i);bo(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),k&&la(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return k&&la(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),k&&la(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),k&&la(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return k&&la(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),k&&la(a,g),u}function _(e,r,o,c){if(typeof o==`object`&&o&&o.type===se&&o.key===null&&o.props.ref===void 0&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case ae:e:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===se){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),yo(c,o),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===ge&&po(l)===r.type){n(e,r.sibling),c=a(r,o.props),yo(c,o),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}o.type===se?(c=Ji(o.props.children,e.mode,c,o.key),yo(c,o),c.return=e,e=c):(c=qi(o.type,o.key,o.props,null,e.mode,c),yo(c,o),c.return=e,e=c)}return s(e);case oe:e:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=Zi(o,e.mode,c),c.return=e,e=c}return s(e);case ge:return o=po(o),_(e,r,o,c)}if(Ee(o))return h(e,r,o,c);if(Ce(o)){if(l=Ce(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return _(e,r,vo(o),c);if(o.$$typeof===de)return _(e,r,La(e,o),c);bo(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=Yi(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{_o=0;var i=_(e,t,n,r);return go=null,i}catch(t){if(t===oo||t===co)throw t;var a=Ui(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var So=xo(!0),Co=xo(!1),wo=!1;function To(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Eo(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Do(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Oo(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,J&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=Bi(e),zi(e,null,n),t}return Ii(e,r,t,n),Bi(e)}function ko(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Ot(e,n)}}function Ao(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var jo=!1;function Mo(){if(jo){var e=Za;if(e!==null)throw e}}function j(e,t,n,r){jo=!1;var i=e.updateQueue;wo=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(X&f)===f:(r&f)===f){f!==0&&f===Xa&&(jo=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break e;d=C({},d,f);break e;case 2:wo=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),ad|=o,e.lanes=o,e.memoizedState=d}}function No(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function M(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)No(n[e],t)}var Po=Ae(null),N=Ae(0);function Fo(e,t){e=rd,Me(N,e),Me(Po,t),rd=e|t.baseLanes}function Io(){Me(N,rd),Me(Po,Po.current)}function Lo(){rd=N.current,je(Po),je(N)}var Ro=Ae(null),zo=null;function P(e){var t=e.alternate;Me(Uo,Uo.current&1),Me(Ro,e),zo===null&&(t===null||Po.current!==null||t.memoizedState!==null)&&(zo=e)}function Bo(e){Me(Uo,Uo.current),Me(Ro,e),zo===null&&(zo=e)}function F(e){e.tag===22?(Me(Uo,Uo.current),Me(Ro,e),zo===null&&(zo=e)):Vo()}function Vo(){Me(Uo,Uo.current),Me(Ro,Ro.current)}function Ho(e){je(Ro),zo===e&&(zo=null),je(Uo)}var Uo=Ae(0);function Wo(e,t){Me(Ro,Ro.current),Me(Uo,t)}function Go(e){je(Uo),je(Ro),zo===e&&(zo=null)}function Ko(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||om(n)||sm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var I=0,L=null,R=null,z=null,B=!1,qo=!1,Jo=!1,Yo=0,Xo=0,Zo=null,Qo=0;function $o(){throw Error(i(321))}function es(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!$r(e[n],t[n]))return!1;return!0}function ts(e,t,n,r,i,a){return I=a,L=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,w.H=e===null||e.memoizedState===null?pc:mc,Jo=!1,a=n(r,i),Jo=!1,qo&&(a=rs(t,n,r,i)),ns(e),a}function ns(e){w.H=fc;var t=R!==null&&R.next!==null;if(I=0,z=R=L=null,B=!1,Xo=0,Zo=null,t)throw Error(i(300));e===null||Ac||(e=e.dependencies,e!==null&&Pa(e)&&(Ac=!0))}function rs(e,t,n,r){L=e;var a=0;do{if(qo&&(Zo=null),Xo=0,qo=!1,25<=a)throw Error(i(301));if(a+=1,z=R=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}w.H=hc,o=t(n,r)}while(qo);return o}function is(){var e=w.H,t=e.useState()[0];return t=typeof t.then==`function`?ds(t):t,e=e.useState()[0],(R===null?null:R.memoizedState)!==e&&(L.flags|=1024),t}function as(){var e=Yo!==0;return Yo=0,e}function os(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function ss(e){if(B){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}B=!1}I=0,z=R=L=null,qo=!1,Xo=Yo=0,Zo=null}function cs(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return z===null?L.memoizedState=z=e:z=z.next=e,z}function ls(){if(R===null){var e=L.alternate;e=e===null?null:e.memoizedState}else e=R.next;var t=z===null?L.memoizedState:z.next;if(t!==null)z=t,R=e;else{if(e===null)throw L.alternate===null?Error(i(467)):Error(i(310));R=e,e={memoizedState:R.memoizedState,baseState:R.baseState,baseQueue:R.baseQueue,queue:R.queue,next:null},z===null?L.memoizedState=z=e:z=z.next=e}return z}function us(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ds(e){var t=Xo;return Xo+=1,Zo===null&&(Zo=[]),e=fo(Zo,e,t),t=L,(z===null?t.memoizedState:z.next)===null&&(t=t.alternate,w.H=t===null||t.memoizedState===null?pc:mc),e}function fs(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return ds(e);if(e.$$typeof===xe)return;if(e.$$typeof===de)return Ia(e)}throw Error(i(438,String(e)))}function ps(e){var t=null,n=L.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=L.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=us(),L.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=ye;return t.index++,n}function ms(e,t){return typeof t==`function`?t(e):t}function hs(e){return gs(ls(),R,e)}function gs(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(I&f)===f:(X&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===Xa&&(d=!0);else if((I&p)===p){u=u.next,p===Xa&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,L.lanes|=p,ad|=p;f=u.action,Jo&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,L.lanes|=f,ad|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!$r(o,e.memoizedState)&&(Ac=!0,d&&(n=Za,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function _s(e){var t=ls(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);$r(o,t.memoizedState)||(Ac=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function vs(e,t,n){var r=L,a=ls(),o=k;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!$r((R||a).memoizedState,n);if(s&&(a.memoizedState=n,Ac=!0),a=a.queue,Us(xs.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||s||z!==null&&!!(z.memoizedState.tag&1),Rs(e?9:8,{destroy:void 0},bs.bind(null,r,a,n,t),null),e){if(r.flags|=2048,Qu===null)throw Error(i(349));o||I&127||ys(r,t,n)}return n}function ys(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=L.updateQueue,t===null?(t=us(),L.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function bs(e,t,n,r){t.value=n,t.getSnapshot=r,Ss(t)&&Cs(e)}function xs(e,t,n){return n(function(){Ss(t)&&Cs(e)})}function Ss(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!$r(e,n)}catch{return!0}}function Cs(e){var t=Ri(e,2);t!==null&&Nd(t,e,2)}function ws(e){var t=cs();if(typeof e==`function`){var n=e;if(e=n(),Jo){ut(!0);try{n()}finally{ut(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ms,lastRenderedState:e},t}function Ts(e,t,n,r){return e.baseState=n,gs(e,R,typeof r==`function`?r:ms)}function Es(e,t,n,r,a){if(lc(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};w.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,Ds(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Ds(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=w.T,o={};o.types=a===null?null:a.types,w.T=o;try{var s=n(i,r),c=w.S;c!==null&&c(o,s),Os(e,t,s)}catch(n){As(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),w.T=a}}else try{a=n(i,r),Os(e,t,a)}catch(n){As(e,t,n)}}function Os(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){ks(e,t,n)},function(n){return As(e,t,n)}):ks(e,t,n)}function ks(e,t,n){t.status=`fulfilled`,t.value=n,js(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Ds(e,n)))}function As(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,js(t),t=t.next;while(t!==r)}e.action=null}function js(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Ms(e,t){return t}function Ns(e,t){if(k){var n=Qu.formState;if(n!==null){e:{var r=L;if(k){if(ha){t:{for(var i=ha,a=_a;i.nodeType!==8;)if(!a||(i=lm(i.nextSibling),i===null)){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){ha=lm(i.nextSibling),r=i.data===`F!`;break e}}ya(r)}r=!1}r&&(t=n[0])}}return n=cs(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ms,lastRenderedState:t},n.queue=r,n=G.bind(null,L,r),r.dispatch=n,r=ws(!1),a=cc.bind(null,L,!1,r.queue),r=cs(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Es.bind(null,L,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Ps(e){return Fs(ls(),R,e)}function Fs(e,t,n){if(t=gs(e,t,Ms)[0],e=hs(ms)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=ds(t)}catch(e){throw e===oo?co:e}else r=t;t=ls();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(L.flags|=2048,Rs(9,{destroy:void 0},Is.bind(null,i,n),null)),[r,a,e]}function Is(e,t){e.action=t}function Ls(e){var t=ls(),n=R;if(n!==null)return Fs(t,n,e);ls(),t=t.memoizedState,n=ls();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Rs(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=L.updateQueue,t===null&&(t=us(),L.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function zs(){return ls().memoizedState}function Bs(e,t,n,r){var i=cs();L.flags|=e,i.memoizedState=Rs(1|t,{destroy:void 0},n,r===void 0?null:r)}function Vs(e,t,n,r){var i=ls();r=r===void 0?null:r;var a=i.memoizedState.inst;R!==null&&r!==null&&es(r,R.memoizedState.deps)?i.memoizedState=Rs(t,a,n,r):(L.flags|=e,i.memoizedState=Rs(1|t,a,n,r))}function Hs(e,t){Bs(8390656,8,e,t)}function Us(e,t){Vs(2048,8,e,t)}function Ws(e){L.flags|=4;var t=L.updateQueue;if(t===null)t=us(),L.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Gs(e){var t=ls().memoizedState;return Ws({ref:t,nextImpl:e}),function(){if(J&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function Ks(e,t){return Vs(4,2,e,t)}function qs(e,t){return Vs(4,4,e,t)}function Js(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Ys(e,t,n){n=n==null?null:n.concat([e]),Vs(4,4,Js.bind(null,t,e),n)}function Xs(){}function Zs(e,t){var n=ls();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&es(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Qs(e,t){var n=ls();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&es(t,r[1]))return r[0];if(r=e(),Jo){ut(!0);try{e()}finally{ut(!1)}}return n.memoizedState=[r,t],r}function $s(e,t,n){return n===void 0||I&0x40000000&&!(X&261930)?e.memoizedState=t:(e.memoizedState=n,e=jd(),L.lanes|=e,ad|=e,n)}function ec(e,t,n,r){return $r(n,t)?n:Po.current===null?!(I&106)||I&0x40000000&&!(X&261930)?(Ac=!0,e.memoizedState=n):(e=jd(),L.lanes|=e,ad|=e,t):(e=$s(e,n,r),$r(e,t)||(Ac=!0),e)}function tc(e,t,n,r,i){var a=T.p;T.p=a!==0&&8>a?a:8;var o=w.T,s={};s.types=o===null?null:o.types,w.T=s,cc(e,!1,t,n);try{var c=i(),l=w.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?sc(e,t,eo(c,r),Ad(e)):sc(e,t,r,Ad(e))}catch(n){sc(e,t,{then:function(){},status:`rejected`,reason:n},Ad())}finally{T.p=a,o!==null&&s.types!==null&&(o.types=s.types),w.T=o}}function nc(){}function rc(e,t,n,r){if(e.tag!==5)throw Error(i(476));tc(e,V(e).queue,t,De,n===null?nc:function(){return H(e),n(r)})}function V(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:De,baseState:De,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ms,lastRenderedState:De},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ms,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function H(e){var t=V(e);t.next===null&&(t=e.alternate.memoizedState),sc(e,t.next.queue,{},Ad())}function ic(){return Ia(sh)}function ac(){return ls().memoizedState}function oc(){return ls().memoizedState}function U(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Ad();e=Do(n);var r=Oo(t,e,n);r!==null&&(Nd(r,t,n),ko(r,t,n)),t={cache:Ua()},e.payload=t;return}t=t.return}}function W(e,t,n){var r=Ad();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},lc(e)?uc(t,n):(n=Li(e,t,n,r),n!==null&&(Nd(n,e,r),dc(n,t,r)))}function G(e,t,n){sc(e,t,n,Ad())}function sc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(lc(e))uc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,$r(s,o))return Ii(e,t,i,0),Qu===null&&Fi(),!1}catch{}if(n=Li(e,t,i,r),n!==null)return Nd(n,e,r),dc(n,t,r),!0}return!1}function cc(e,t,n,r){if(r={lane:2,revertLane:Pf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},lc(e)){if(t)throw Error(i(479))}else t=Li(e,n,r,2),t!==null&&Nd(t,e,2)}function lc(e){var t=e.alternate;return e===L||t!==null&&t===L}function uc(e,t){qo=B=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function dc(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Ot(e,n)}}var fc={readContext:Ia,use:fs,useCallback:$o,useContext:$o,useEffect:$o,useImperativeHandle:$o,useLayoutEffect:$o,useInsertionEffect:$o,useMemo:$o,useReducer:$o,useRef:$o,useState:$o,useDebugValue:$o,useDeferredValue:$o,useTransition:$o,useSyncExternalStore:$o,useId:$o,useHostTransitionStatus:$o,useFormState:$o,useActionState:$o,useOptimistic:$o,useMemoCache:$o,useCacheRefresh:$o,useEffectEvent:$o},pc={readContext:Ia,use:fs,useCallback:function(e,t){return cs().memoizedState=[e,t===void 0?null:t],e},useContext:Ia,useEffect:Hs,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),Bs(4194308,4,Js.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Bs(4194308,4,e,t)},useInsertionEffect:function(e,t){Bs(4,2,e,t)},useMemo:function(e,t){var n=cs();t=t===void 0?null:t;var r=e();if(Jo){ut(!0);try{e()}finally{ut(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=cs();if(n!==void 0){var i=n(t);if(Jo){ut(!0);try{n(t)}finally{ut(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=W.bind(null,L,e),[r.memoizedState,e]},useRef:function(e){var t=cs();return e={current:e},t.memoizedState=e},useState:function(e){e=ws(e);var t=e.queue,n=G.bind(null,L,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Xs,useDeferredValue:function(e,t){return $s(cs(),e,t)},useTransition:function(){var e=ws(!1);return e=tc.bind(null,L,e.queue,!0,!1),cs().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=L,a=cs();if(k){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),Qu===null)throw Error(i(349));X&127||ys(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,Hs(xs.bind(null,r,o,e),[e]),r.flags|=2048,Rs(9,{destroy:void 0},bs.bind(null,r,o,n,t),null),n},useId:function(){var e=cs(),t=Qu.identifierPrefix;if(k){var n=ca,r=sa;n=(r&~(1<<32-dt(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Yo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=Qo++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:ic,useFormState:Ns,useActionState:Ns,useOptimistic:function(e){var t=cs();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=cc.bind(null,L,!0,n),n.dispatch=t,[e,t]},useMemoCache:ps,useCacheRefresh:function(){return cs().memoizedState=U.bind(null,L)},useEffectEvent:function(e){var t=cs(),n={impl:e};return t.memoizedState=n,function(){if(J&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},mc={readContext:Ia,use:fs,useCallback:Zs,useContext:Ia,useEffect:Us,useImperativeHandle:Ys,useInsertionEffect:Ks,useLayoutEffect:qs,useMemo:Qs,useReducer:hs,useRef:zs,useState:function(){return hs(ms)},useDebugValue:Xs,useDeferredValue:function(e,t){return ec(ls(),R.memoizedState,e,t)},useTransition:function(){var e=hs(ms)[0],t=ls().memoizedState;return[typeof e==`boolean`?e:ds(e),t]},useSyncExternalStore:vs,useId:ac,useHostTransitionStatus:ic,useFormState:Ps,useActionState:Ps,useOptimistic:function(e,t){return Ts(ls(),R,e,t)},useMemoCache:ps,useCacheRefresh:oc,useEffectEvent:Gs},hc={readContext:Ia,use:fs,useCallback:Zs,useContext:Ia,useEffect:Us,useImperativeHandle:Ys,useInsertionEffect:Ks,useLayoutEffect:qs,useMemo:Qs,useReducer:_s,useRef:zs,useState:function(){return _s(ms)},useDebugValue:Xs,useDeferredValue:function(e,t){var n=ls();return R===null?$s(n,e,t):ec(n,R.memoizedState,e,t)},useTransition:function(){var e=_s(ms)[0],t=ls().memoizedState;return[typeof e==`boolean`?e:ds(e),t]},useSyncExternalStore:vs,useId:ac,useHostTransitionStatus:ic,useFormState:Ls,useActionState:Ls,useOptimistic:function(e,t){var n=ls();return R===null?(n.baseState=e,[e,n.queue.dispatch]):Ts(n,R,e,t)},useMemoCache:ps,useCacheRefresh:oc,useEffectEvent:Gs};function gc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:C({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var _c={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Ad(),i=Do(r);i.payload=t,n!=null&&(i.callback=n),t=Oo(e,i,r),t!==null&&(Nd(t,e,r),ko(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Ad(),i=Do(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=Oo(e,i,r),t!==null&&(Nd(t,e,r),ko(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Ad(),r=Do(n);r.tag=2,t!=null&&(r.callback=t),t=Oo(e,r,n),t!==null&&(Nd(t,e,n),ko(t,e,n))}};function vc(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!ei(n,r)||!ei(i,a):!0}function yc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&_c.enqueueReplaceState(t,t.state,null)}function bc(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=C({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function xc(e){ji(e)}function Sc(e){console.error(e)}function Cc(e){ji(e)}function wc(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Tc(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Ec(e,t,n){return n=Do(n),n.tag=3,n.payload={element:null},n.callback=function(){wc(e,t)},n}function Dc(e){return e=Do(e),e.tag=3,e}function K(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Tc(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Tc(t,n,r),typeof i!=`function`&&(_d===null?_d=new Set([this]):_d.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Oc(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&Na(t,n,a,!0),n=Ro.current,n!==null){switch(n.tag){case 31:case 13:case 19:return zo===null?Gd():n.alternate===null&&id===0&&(id=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===lo?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),mf(e,r,a)),!1;case 22:return n.flags|=65536,r===lo?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),mf(e,r,a)),!1}throw Error(i(435,n.tag))}return mf(e,r,a),Gd(),!1}if(k)return t=Ro.current,t===null?(r!==va&&(t=Error(i(423),{cause:r}),Ta($i(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=$i(r,n),a=Ec(e.stateNode,r,a),Ao(e,a),id!==4&&(id=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==va&&(e=Error(i(422),{cause:r}),Ta($i(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=$i(o,n),ud===null?ud=[o]:ud.push(o),id!==4&&(id=2),t===null)return!0;r=$i(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Ec(n.stateNode,r,e),Ao(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(_d===null||!_d.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=Dc(a),K(a,e,n,r),Ao(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var kc=Error(i(461)),Ac=!1;function jc(e,t,n,r){t.child=e===null?Co(t,null,n,r):So(t,e.child,n,r)}function Mc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return Fa(t),r=ts(e,t,n,o,a,i),s=as(),e!==null&&!Ac?(os(e,t,i),ol(e,t,i)):(k&&s&&da(t),t.flags|=1,jc(e,t,r,i),t.child)}function Nc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Wi(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Pc(e,t,a,r,i)):(e=qi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!sl(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?ei:n,n(o,r)&&e.ref===t.ref)return ol(e,t,i)}return t.flags|=1,e=Gi(a,r),e.ref=t.ref,e.return=t,t.child=e}function Pc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(ei(a,r)&&e.ref===t.ref){if(Ac=!1,t.pendingProps=r=a,sl(e,i))e.flags&131072&&(Ac=!0);else return t.lanes=e.lanes,ol(e,t,i)}}return Hc(e,t,n,r,i)}function Fc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return Lc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&io(t,a===null?null:a.cachePool),a===null?Io():Fo(t,a),F(t);else return r=t.lanes=536870912,Lc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&io(t,null),Io(),Vo()):(io(t,a.cachePool),Fo(t,a),Vo(),t.memoizedState=null);return jc(e,t,i,n),t.child}function Ic(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Lc(e,t,n,r,i){var a=ro();return a=a===null?null:{parent:Ha._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&io(t,null),Io(),F(t),e!==null&&Na(e,t,r,!0),t.childLanes=i,null}function Rc(e,t){return t=Zc({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function zc(e,t,n){return So(t,e.child,null,n),e=Rc(t,t.pendingProps),e.flags|=2,Ho(t),t.memoizedState=null,e}function Bc(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(k){if(r.mode===`hidden`)return e=Rc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Ic(null,e);if(Bo(t),(e=ha)?(e=am(e,_a),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:oa===null?null:{id:sa,overflow:ca},retryLane:536870912,hydrationErrors:null},n=Xi(e),n.return=t,t.child=n,ma=t,ha=null)):e=null,e===null)throw ya(t);return t.lanes=536870912,null}return Rc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(Bo(t),a){if(t.flags&256)t.flags&=-257,t=zc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(Ac||Na(e,t,n,!1),a=(n&e.childLanes)!==0,Ac||a){if(Po.current===null){if(r=Qu,r!==null&&(s=kt(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,Ri(e,s),Nd(r,e,s),kc;Gd()}t=zc(e,t,n)}else e=o.treeContext,ha=lm(s.nextSibling),ma=t,k=!0,ga=null,_a=!1,e!==null&&pa(t,e),t=Rc(t,r),t.flags|=0x8001000;return t}return e=Gi(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Vc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Hc(e,t,n,r,i){return Fa(t),n=ts(e,t,n,r,void 0,i),r=as(),e!==null&&!Ac?(os(e,t,i),ol(e,t,i)):(k&&r&&da(t),t.flags|=1,jc(e,t,n,i),t.child)}function Uc(e,t,n,r,i,a){return Fa(t),t.updateQueue=null,n=rs(t,r,n,i),ns(e),r=as(),e!==null&&!Ac?(os(e,t,a),ol(e,t,a)):(k&&r&&da(t),t.flags|=1,jc(e,t,n,a),t.child)}function Wc(e,t,n,r,i){if(Fa(t),t.stateNode===null){var a=Vi,o=n.contextType;typeof o==`object`&&o&&(a=Ia(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=_c,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},To(t),o=n.contextType,a.context=typeof o==`object`&&o?Ia(o):Vi,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(gc(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&_c.enqueueReplaceState(a,a.state,null),j(t,r,a,i),Mo(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=bc(n,s);a.props=c;var l=a.context,u=n.contextType;o=Vi,typeof u==`object`&&u&&(o=Ia(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&yc(t,a,r,o),wo=!1;var f=t.memoizedState;a.state=f,j(t,r,a,i),Mo(),l=t.memoizedState,s||f!==l||wo?(typeof d==`function`&&(gc(t,n,d,r),l=t.memoizedState),(c=wo||vc(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,Eo(e,t),o=t.memoizedProps,u=bc(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=Vi,typeof l==`object`&&l&&(c=Ia(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&yc(t,a,r,c),wo=!1,f=t.memoizedState,a.state=f,j(t,r,a,i),Mo();var p=t.memoizedState;o!==d||f!==p||wo||e!==null&&e.dependencies!==null&&Pa(e.dependencies)?(typeof s==`function`&&(gc(t,n,s,r),p=t.memoizedState),(u=wo||vc(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Pa(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,Vc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=So(t,e.child,null,i),t.child=So(t,null,n,i)):jc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=ol(e,t,i),e}function Gc(e,t,n,r){return Ca(),t.flags|=256,jc(e,t,n,r),t.child}var Kc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function qc(e){return{baseLanes:e,cachePool:ao()}}function Jc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=cd),e}function Yc(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(Uo.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(k){if(i?P(t):Vo(),(e=ha)?(e=am(e,_a),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:oa===null?null:{id:sa,overflow:ca},retryLane:536870912,hydrationErrors:null},n=Xi(e),n.return=t,t.child=n,ma=t,ha=null)):e=null,e===null)throw ya(t);return t.lanes=sm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(Vo(),i=t.mode,a=Zc({mode:`hidden`,children:a},i),r=Ji(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=qc(n),r.childLanes=Jc(e,o,n),t.memoizedState=Kc,Ic(null,r)):(P(t),Xc(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return $c(e,t,a,o,r,c,s,n)}return i?(Vo(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Gi(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=Ji(i,a,n,null),i.flags|=2):i=Gi(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,Ic(null,r),r=t.child,i=e.child.memoizedState,i===null?i=qc(n):(a=i.cachePool,a===null?a=ao():(s=Ha._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=Jc(e,o,n),t.memoizedState=Kc,Ic(e.child,r)):(P(t),n=e.child,e=n.sibling,n=Gi(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function Xc(e,t){return t=Zc({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function Zc(e,t){return e=Ui(22,e,null,t),e.lanes=0,e}function Qc(e,t,n){return So(t,e.child,null,n),e=Xc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function $c(e,t,n,r,a,o,s,c){if(n)return t.flags&256?(P(t),t.flags&=-257,Qc(e,t,c)):t.memoizedState===null?(Vo(),o=a.fallback,s=t.mode,a=Zc({mode:`visible`,children:a.children},s),o=Ji(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,So(t,e.child,null,c),a=t.child,a.memoizedState=qc(c),a.childLanes=Jc(e,r,c),t.memoizedState=Kc,Ic(null,a)):(Vo(),t.child=e.child,t.flags|=128,null);if(P(t),sm(o)){if(r=o.nextSibling&&o.nextSibling.dataset)var l=r.dgst;return r=l,r!==``&&(a=Error(i(419)),a.stack=``,a.digest=r,Ta({value:a,source:null,stack:null})),Qc(e,t,c)}if(Ac||Na(e,t,c,!1),r=(c&e.childLanes)!==0,Ac||r){if(Po.current!==null)return Qc(e,t,c);if(r=Qu,r!==null&&(a=kt(r,c),a!==0&&a!==s.retryLane))throw s.retryLane=a,Ri(e,a),Nd(r,e,a),kc;return om(o)||Gd(),Qc(e,t,c)}return om(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,ha=lm(o.nextSibling),ma=t,k=!0,ga=null,_a=!1,e!==null&&pa(t,e),t=Xc(t,a.children),t.flags|=0x8001000,t)}function el(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),ja(e.return,t,n)}function tl(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Ko(n)===null&&(t=e),e=e.sibling}return t}function nl(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function rl(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function il(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=Uo.current;if(t.flags&128)return Wo(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,Wo(t,o),i===`backwards`&&e!==null?(rl(e),jc(e,t,r,n),rl(e)):jc(e,t,r,n),r=k?ra:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&el(e,n,t);else if(e.tag===19)el(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=tl(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,rl(t)),nl(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Ko(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}nl(t,!0,n,null,a,r);break;case`together`:nl(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=tl(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),nl(t,!1,i,n,a,r)}return t.child}function al(e,t,n){var r=t.pendingProps;return ka(t,t.type,r.value),jc(e,t,r.children,n),t.child}function ol(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),ad|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(Na(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=Gi(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Gi(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function sl(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&Pa(e)))}function cl(e,t,n){switch(t.tag){case 3:Le(t,t.stateNode.containerInfo),ka(t,Ha,e.memoizedState.cache),Ca();break;case 27:case 5:ze(t);break;case 4:Le(t,t.stateNode.containerInfo);break;case 10:ka(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Bo(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return P(t),t.flags|=128,null;r=Na(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?Yc(e,t,n):(P(t),e=ol(e,t,n),e===null?null:e.sibling)}P(t);break;case 19:if(t.flags&128)return il(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(Na(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return il(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Wo(t,Uo.current),r)break;return null;case 22:return t.lanes=0,Fc(e,t,n,t.pendingProps);case 24:ka(t,Ha,e.memoizedState.cache)}return ol(e,t,n)}function ll(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)Ac=!0;else{if(!sl(e,n)&&!(t.flags&128))return Ac=!1,cl(e,t,n);Ac=!!(e.flags&131072)}}else Ac=!1,k&&t.flags&1048576&&ua(t,ra,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=po(t.elementType),t.type=e,typeof e==`function`)Wi(e)?(r=bc(e,r),t.tag=1,t=Wc(null,t,e,r,n)):(t.tag=0,t=Hc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===fe){t.tag=11,t=Mc(null,t,e,r,n);break e}if(a===he){t.tag=14,t=Nc(null,t,e,r,n);break e}if(a===de){t.tag=10,t.type=e,t=al(null,t,n);break e}}throw t=Te(e)||e,Error(i(306,t,``))}}return t;case 0:return Hc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=bc(r,t.pendingProps),Wc(e,t,r,a,n);case 3:e:{if(Le(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,Eo(e,t),j(t,r,null,n);var s=t.memoizedState;if(r=s.cache,ka(t,Ha,r),r!==o.cache&&Ma(t,[Ha],n,!0),Mo(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=Gc(e,t,r,n);break e}if(r!==a){a=$i(Error(i(424)),t),Ta(a),t=Gc(e,t,r,n);break e}for(e=t.stateNode.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,ha=lm(e.firstChild),ma=t,k=!0,ga=null,_a=!0,n=Co(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(Ca(),r===a){t=ol(e,t,n);break e}jc(e,t,r,n)}t=t.child}return t;case 26:return Vc(e,t),e===null?(n=Nm(t.type,null,t.pendingProps,null))?t.memoizedState=n:k||(t.stateNode=fp(t.type,t.pendingProps,Fe.current,t)):t.memoizedState=Nm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return ze(t),e===null&&k&&(r=t.stateNode=hm(t.type,t.pendingProps,Fe.current),ma=t,_a=!0,a=ha,Sp(t.type)?(um=a,ha=lm(r.firstChild)):ha=a),jc(e,t,t.pendingProps.children,n),Vc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&k&&((a=r=ha)&&(r=rm(r,t.type,t.pendingProps,_a),r===null?a=!1:(t.stateNode=r,ma=t,ha=lm(r.firstChild),_a=!1,a=!0)),a||ya(t)),ze(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,pp(a,o)?r=null:s!==null&&pp(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=ts(e,t,is,null,null,n),sh._currentValue=a),Vc(e,t),jc(e,t,r,n),t.child;case 6:return e===null&&k&&((e=n=ha)&&(n=im(n,t.pendingProps,_a),n===null?e=!1:(t.stateNode=n,ma=t,ha=null,e=!0)),e||ya(t)),null;case 13:return Yc(e,t,n);case 4:return Le(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=So(t,null,r,n):jc(e,t,r,n),t.child;case 11:return Mc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,Vc(e,t),jc(e,t,r,n),t.child;case 8:case 12:return jc(e,t,t.pendingProps.children,n),t.child;case 10:return al(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,Fa(t),a=Ia(a),r=r(a),t.flags|=1,jc(e,t,r,n),t.child;case 14:return Nc(e,t,t.type,t.pendingProps,n);case 15:return Pc(e,t,t.type,t.pendingProps,n);case 19:return il(e,t,n);case 31:return Bc(e,t,n);case 22:return Fc(e,t,n,t.pendingProps);case 24:return Fa(t),r=Ia(Ha),e===null?(a=ro(),a===null&&(a=Qu,o=Ua(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},To(t),ka(t,Ha,a)):((e.lanes&n)!==0&&(Eo(e,t),j(t,null,null,n),Mo()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,ka(t,Ha,r),r!==a.cache&&Ma(t,[Ha],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),ka(t,Ha,r))),jc(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:k&&da(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:Vc(e,t),jc(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function ul(e){e.flags|=4}function dl(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Jm(t,r):Jm(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Hd())e.flags|=8192;else throw A=lo,so}}else e.flags&=-16777217}function fl(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Ym(t)){if(Hd())e.flags|=8192;else throw A=lo,so}}function pl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:Ct(),e.lanes|=t,ld|=t)}function ml(e,t){if(!k)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function hl(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function gl(e,t,n){var r=t.pendingProps;switch(fa(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return hl(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),Aa(Ha),Re(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Sa(t)?ul(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,wa())),hl(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(ul(t),o===null?(hl(t),dl(t,a,null,r,n)):(hl(t),fl(t,o))):o?o===e.memoizedState?(hl(t),t.flags&=-16777217):(ul(t),hl(t),fl(t,o)):(e=e.memoizedProps,e!==r&&ul(t),hl(t),dl(t,a,e,r,n)),null;case 27:if(Be(t),n=Fe.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&ul(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return hl(t),t.subtreeFlags&=-33554433,null}e=Ne.current,Sa(t)?ba(t,e):(e=hm(a,r,n),t.stateNode=e,ul(t))}return hl(t),t.subtreeFlags&=-33554433,null;case 5:if(Be(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&ul(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return hl(t),t.subtreeFlags&=-33554433,null}if(o=Ne.current,Sa(t))ba(t,o);else{var s=lp(Fe.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[Ft]=t,o[It]=r;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}switch(t.stateNode=o,np(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&ul(t)}}return hl(t),t.subtreeFlags&=-33554433,dl(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&ul(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=Fe.current,Sa(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=ma,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[Ft]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||ep(e.nodeValue,n)),e||ya(t,!0)}else e=lp(e).createTextNode(r),e[Ft]=t,t.stateNode=e}return hl(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=Sa(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[Ft]=t}else Ca(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;hl(t),e=!1}else n=wa(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Ho(t),t):(Ho(t),null);if(t.flags&128)throw Error(i(558))}return hl(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=Sa(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[Ft]=t}else Ca(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;hl(t),a=!1}else a=wa(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Ho(t),t):(Ho(t),null)}return Ho(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),pl(t,t.updateQueue),hl(t),null);case 4:return Re(),e===null&&Wf(t.stateNode.containerInfo),t.flags|=67108864,hl(t),null;case 10:return Aa(t.type),hl(t),null;case 19:if(Go(t),r=t.memoizedState,r===null)return hl(t),null;if(a=!!(t.flags&128),o=r.rendering,o===null){if(a)ml(r,!1);else{if(id!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=Ko(e),o!==null){for(t.flags|=128,ml(r,!1),e=o.updateQueue,t.updateQueue=e,pl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Ki(n,e),n=n.sibling;return Wo(t,Uo.current&1|2),k&&la(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&$e()>hd&&(t.flags|=128,a=!0,ml(r,!1),t.lanes=4194304)}}else{if(!a){if(e=Ko(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,pl(t,e),ml(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!k)return hl(t),null}else 2*$e()-r.renderingStartTime>hd&&n!==536870912&&(t.flags|=128,a=!0,ml(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=$e(),e.sibling=null,o=Uo.current,o=a?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||k?Wo(t,o):(n=o,Me(Ro,t),Me(Uo,n),zo===null&&(zo=t)),k&&la(t,r.treeForkCount),e}return hl(t),null;case 22:case 23:return Ho(t),Lo(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(hl(t),t.subtreeFlags&6&&(t.flags|=8192)):hl(t),n=t.updateQueue,n!==null&&pl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&je(no),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Aa(Ha),hl(t),null;case 25:return null;case 30:return t.flags|=33554432,hl(t),null}throw Error(i(156,t.tag))}function _l(e,t){switch(fa(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Aa(Ha),Re(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Be(t),null;case 31:if(t.memoizedState!==null){if(Ho(t),t.alternate===null)throw Error(i(340));Ca()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Ho(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));Ca()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Go(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Re(),null;case 10:return Aa(t.type),null;case 22:case 23:return Ho(t),Lo(),e!==null&&je(no),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Aa(Ha),null;default:return null}}function vl(e,t){switch(fa(t),t.tag){case 3:Aa(Ha),Re();break;case 26:case 27:case 5:Be(t);break;case 4:Re();break;case 31:t.memoizedState!==null&&Ho(t);break;case 13:Ho(t);break;case 19:Go(t);break;case 10:Aa(t.type);break;case 22:case 23:Ho(t),Lo(),e!==null&&je(no);break;case 24:Aa(Ha)}}function yl(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){pf(t,t.return,e)}}function bl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){pf(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){pf(t,t.return,e)}}function xl(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{M(t,n)}catch(t){pf(e,e.return,t)}}}function Sl(e,t,n){n.props=bc(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){pf(e,t,n)}}function Cl(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=Oi(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Pp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Fp(e);h(e.child,!1,Qp,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){pf(e,t,n)}}function wl(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){pf(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){pf(e,t,n)}else n.current=null}}function Tl(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)em(e.stateNode,t[n])}function El(e){for(var t=e.return;t!==null&&(kl(t)&&em(e.stateNode,t.stateNode),!Ol(t));)t=t.return}function Dl(e){for(var t=e.return;t!==null&&(kl(t)&&tm(e.stateNode,t.stateNode),!Ol(t));)t=t.return}function Ol(e){return e.tag===5||e.tag===3||e.tag===27}function kl(e){return e&&e.tag===7&&e.stateNode!==null}function Al(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){pf(e,e.return,t)}}function jl(e,t,n){try{var r=e.stateNode;ip(r,e.type,n,t),r[It]=t}catch(t){pf(e,e.return,t)}}function Ml(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Sp(e.type)||e.tag===4}function Nl(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Ml(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Sp(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Pl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=jn)),Tl(e,r),E=!0;else if(i!==4&&(i===27&&(Tl(e,r),r=null,Sp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Pl(e,t,n,r),e=e.sibling;e!==null;)Pl(e,t,n,r),e=e.sibling}function Fl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),Tl(e,r),E=!0;else if(i!==4&&(i===27&&(Tl(e,r),r=null,Sp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Fl(e,t,n,r),e=e.sibling;e!==null;)Fl(e,t,n,r),e=e.sibling}function Il(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);np(t,r,n),t[Ft]=e,t[It]=n}catch(t){pf(e,e.return,t)}}var Ll=!1,Rl=null;function zl(e){(e.tag===30||e.subtreeFlags&33554432)&&(Ll=!0)}var Bl=null;function Vl(){var e=Bl;return Bl=null,e}var Hl=0;function Ul(e,t,n,r,i){return Hl=0,Wl(e.child,t,n,r,i)}function Wl(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=Op(o);r.push(s),s.view&&(a=!0)}else a||Op(o).view&&(a=!0);Ll=!0,Tp(o,Hl===0?t:t+`_`+Hl,n),Hl++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||Wl(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function Gl(e,t){for(;e!==null;)e.tag===5?Ep(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||Gl(e.child,t),e=e.sibling}function Kl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Kl(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(i(544));var n=t.name;t=Ai(t.default,t.share),t!==`none`&&(Ul(e,n,t,null,!1)||Gl(e.child,!1))}e=e.sibling}}function ql(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=Oi(r,n),a=Ai(r.default,n.paired?r.share:r.enter);a===`none`?Kl(e):Ul(e,i,a,null,!1)?(Kl(e),n.paired||t||Md(e,r.onEnter)):Gl(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)ql(e,t),e=e.sibling;else Kl(e)}function Jl(e){if(Rl!==null&&Rl.size!==0){var t=Rl;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=Ai(n.default,n.share);if(a!==`none`&&(Ul(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Md(e,n.onShare)):Gl(e.child,!1)),t.delete(r),t.size===0)break}}}Jl(e)}e=e.sibling}}}function Yl(e){if(e.tag===30){var t=e.memoizedProps,n=Oi(t,e.stateNode),r=Rl===null?void 0:Rl.get(n),i=Ai(t.default,r===void 0?t.exit:t.share);i!==`none`&&(Ul(e,n,i,null,!1)?r===void 0?Md(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Rl.delete(n),Md(e,t.onShare)):Gl(e.child,!1)),Rl!==null&&Jl(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Yl(e),e=e.sibling;else Rl!==null&&Jl(e)}function Xl(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Oi(t,e.stateNode);t=Ai(t.default,t.update),e.flags&=-5,t!==`none`&&Ul(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&Xl(e);e=e.sibling}}function Zl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,Gl(e.child,!1))}Zl(e)}e=e.sibling}}function Ql(e){if(e.tag===30)e.stateNode.paired=null,Gl(e.child,!1),Zl(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Ql(e),e=e.sibling;else Zl(e)}function $l(e){for(e=e.child;e!==null;)e.tag===30?Gl(e.child,!1):e.subtreeFlags&33554432&&$l(e),e=e.sibling}function eu(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&Hl<a.length){var l=a[Hl],u=Op(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Tp(c,Hl===0?n:n+`_`+Hl,i),s&&e.flags&4||(Bl===null&&(Bl=[]),Bl.push(c,Hl===0?r:r+`_`+Hl,t.memoizedProps)),Hl++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:eu(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function tu(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=Oi(n,r),a=Ai(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(kp)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;Hl=0,i=eu(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Md(e,n.onUpdate))}else e.subtreeFlags&33554432&&tu(e,t);e=e.sibling}}var nu=!1,q=!1,ru=!1,iu=!1,au=typeof WeakSet==`function`?WeakSet:Set,ou=null,su=!1,cu=!1,lu=!1,uu=!1;function du(e,t,n){if(e=e.containerInfo,sp=gh,e=ai(e),oi(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(cp={focusedElem:e,selectionRange:r},gh=!1,n=(n&335544064)===n,ou=t,t=n?9270:1024;ou!==null;){if(e=ou,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&Yl(r[a]);if(e.alternate===null&&e.flags&2)n&&zl(e),fu(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&Yl(r),fu(n);continue}if(r!==null&&r.memoizedState!==null){n&&zl(e),fu(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,ou=r):(n&&Xl(e),fu(n))}}Rl=null}function fu(e){for(;ou!==null;){var t=ou,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=bc(t.type,a);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){pf(t,t.return,e)}}break;case 3:if(a&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)nm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:nm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=Oi(r.memoizedProps,r.stateNode),a=t.memoizedProps,a=Ai(a.default,a.update),a!==`none`&&Ul(r,n,a,r.memoizedState=[],!0));break;default:if(a&1024)throw Error(i(163))}if(r=t.sibling,r!==null){r.return=t.return,ou=r;break}ou=t.return}}function pu(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Nu(e,n),r&4&&yl(5,n);break;case 1:if(Nu(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){pf(n,n.return,e)}else{var i=bc(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){pf(n,n.return,e)}}}r&64&&xl(n),r&512&&Cl(n,n.return);break;case 3:if(Nu(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{M(e,t)}catch(e){pf(n,n.return,e)}}break;case 27:t===null&&r&4&&Il(n);case 26:case 5:Nu(e,n),t===null&&r&4&&Al(n),r&512&&Cl(n,n.return);break;case 12:Nu(e,n);break;case 31:Nu(e,n),r&4&&Su(e,n);break;case 13:Nu(e,n),r&4&&Cu(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=_f.bind(null,n),cm(e,n))));break;case 22:if(r=n.memoizedState!==null||nu,!r){var a=t!==null&&t.memoizedState!==null||q;t=nu,i=q,nu=r,(q=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),Fu(e,n,r)):Nu(e,n),nu=t,q=i}break;case 30:Nu(e,n),r&512&&Cl(n,n.return);break;case 7:r&512&&Cl(n,n.return);default:Nu(e,n)}}function mu(e,t){for(e=e.child;e!==null;)hu(e,t),e=e.sibling}function hu(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){pf(e,e.return,t)}gu(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,E=!0}catch(t){pf(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?wp(s,!0):wp(e.stateNode,!1)}catch(t){pf(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&mu(e,t);break;default:mu(e,t)}}function gu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:hu(n,r);break e;case 22:n.memoizedState===null&&gu(n,r);break e;default:gu(n,r)}}e=e.sibling}}function _u(e){var t=e.alternate;t!==null&&(e.alternate=null,_u(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Wt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var vu=null,yu=!1;function bu(e,t,n){for(n=n.child;n!==null;)xu(e,t,n),n=n.sibling}function xu(e,t,n){if(lt&&typeof lt.onCommitFiberUnmount==`function`)try{lt.onCommitFiberUnmount(ct,n)}catch{}switch(n.tag){case 26:q||wl(n,t),bu(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!q&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:q||wl(n,t),Dl(n);var r=vu,i=yu;Sp(n.type)&&(vu=n.stateNode,yu=!1),bu(e,t,n),gm(n.stateNode,n.type,n.memoizedProps),vu=r,yu=i;break;case 5:q||wl(n,t),Dl(n);case 6:if(n.tag===6&&Dl(n),r=vu,i=yu,vu=null,bu(e,t,n),vu=r,yu=i,vu!==null){if(yu)try{(vu.nodeType===9?vu.body:vu.nodeName===`HTML`?vu.ownerDocument.body:vu).removeChild(n.stateNode),E=!0}catch(e){pf(n,t,e)}else try{vu.removeChild(n.stateNode),E=!0}catch(e){pf(n,t,e)}}break;case 18:vu!==null&&(yu?(e=vu,Cp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Hh(e)):Cp(vu,n.stateNode));break;case 4:r=vu,i=yu,vu=n.stateNode.containerInfo,yu=!0,bu(e,t,n),vu=r,yu=i;break;case 0:case 11:case 14:case 15:bl(2,n,t),q||bl(4,n,t),bu(e,t,n);break;case 1:q||(wl(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Sl(n,t,r)),bu(e,t,n);break;case 21:bu(e,t,n);break;case 22:q=(r=q)||n.memoizedState!==null,bu(e,t,n),q=r;break;case 30:wl(n,t),bu(e,t,n);break;case 7:q||wl(n,t),bu(e,t,n);break;default:bu(e,t,n)}}function Su(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hh(e)}catch(e){pf(t,t.return,e)}}}function Cu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hh(e)}catch(e){pf(t,t.return,e)}}function wu(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new au),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new au),t;default:throw Error(i(435,e.tag))}}function Tu(e,t){var n=wu(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=vf.bind(null,e,t);t.then(r,r)}})}function Eu(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],s=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(Sp(l.type)){vu=l.stateNode,yu=!1;break e}break;case 5:vu=l.stateNode,yu=!1;break e;case 3:case 4:vu=l.stateNode.containerInfo,yu=!0;break e}l=l.return}if(vu===null)throw Error(i(160));xu(s,c,o),vu=null,yu=!1,s=o.alternate,s!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Ou(t,e,n),t=t.sibling}var Du=null;function Ou(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}Eu(t,e,n),ku(e),a&4&&(bl(3,e,e.return),yl(3,e),bl(5,e,e.return));break;case 1:Eu(t,e,n),ku(e),a&512&&(q||r===null||wl(r,r.return)),a&64&&nu&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(o=Du,Eu(t,e,n),ku(e),a&512&&(q||r===null||wl(r,r.return)),a&4){if(a=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(nu)e.stateNode=fp(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;t:switch(t){case`title`:r=a.getElementsByTagName(`title`)[0],(!r||r[Ht]||r[Ft]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector(`head > title`))),np(r,t,n),r[Ft]=e,Yt(r),t=r;break e;case`link`:if(o=Gm(`link`,`href`,a).get(t+(n.href||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break t}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;case`meta`:if(o=Gm(`meta`,`content`,a).get(t+(n.content||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break t}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;default:throw Error(i(468,t))}r[Ft]=e,Yt(r),t=r}e.stateNode=t}}else nu||Km(o,e.type,e.stateNode)}else e.stateNode=Bm(o,n,e.memoizedProps)}else a===n?n===null&&e.stateNode!==null&&jl(e,e.memoizedProps,r.memoizedProps):(a===null?(t=r.stateNode,t===null||q||t.parentNode.removeChild(t)):a.count--,n===null?nu||Km(o,e.type,e.stateNode):Bm(o,n,e.memoizedProps))}break;case 27:Eu(t,e,n),ku(e),a&512&&(q||r===null||wl(r,r.return)),r!==null&&a&4&&jl(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=ru,ru=!1,Eu(t,e,n),ru=o,ku(e),a&512&&(q||r===null||wl(r,r.return)),e.flags&32){t=e.stateNode;try{Cn(t,``),E=!0}catch(t){pf(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,jl(e,t,r===null?t:r.memoizedProps)),a&1024&&(iu=!0);break;case 6:if(Eu(t,e,n),ku(e),a&4){if(e.stateNode===null)throw Error(i(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,E=!0}catch(t){pf(e,e.return,t)}}break;case 3:if(E=!1,Wm=null,o=Du,Du=bm(t.containerInfo),Eu(t,e,n),Du=o,ku(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{Hh(t.containerInfo)}catch(t){pf(e,e.return,t)}iu&&(iu=!1,Au(e)),E=!1;break;case 4:a=ru,ru=nu,r=on(),o=Du,Du=bm(e.stateNode.containerInfo),Eu(t,e,n),ku(e),Du=o,E&&cu&&(lu=!0),E=r,ru=a;break;case 12:Eu(t,e,n),ku(e);break;case 31:Eu(t,e,n),ku(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Tu(e,t)));break;case 13:Eu(t,e,n),ku(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(pd=$e()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Tu(e,t)));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=nu,l=q,u=ru;nu=c||o,ru=u||o,q=l||s,Eu(t,e,n),q=l,ru=u,nu=c,ku(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||nu||q||(t=s||q,n=nu,r=q,nu=o||nu,q=t,Pu(e,2),nu=n,q=r),!o&&ru||mu(e,o)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Tu(e,n))));break;case 19:Eu(t,e,n),ku(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Tu(e,t)));break;case 30:a&512&&(q||r===null||wl(r,r.return)),a=on(),o=cu,s=(n&335544064)===n,c=e.memoizedProps,cu=s&&Ai(c.default,c.update)!==`none`,Eu(t,e,n),ku(e),s&&r!==null&&E&&(e.flags|=4),cu=o,E=a;break;case 21:break;case 7:a&512&&(q||r===null||wl(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Eu(t,e,n),ku(e)}}function ku(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Ml(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(kl(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(Ol(a))break;a=a.return}var s=r;if(n==null)throw Error(i(160));switch(n.tag){case 27:var c=n.stateNode;Fl(e,Nl(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(Cn(l,``),n.flags&=-33),Fl(e,Nl(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;Pl(e,Nl(e),u,s);break;default:throw Error(i(161))}}catch(t){pf(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Au(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Au(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,gh=!0,t.reset(),gh=!1),e=e.sibling}}function ju(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Mu(t,e),t=t.sibling;else tu(t,!1)}function Mu(e,t){var n=e.alternate;if(n===null)ql(e,!1);else switch(e.tag){case 3:if(uu=su=!1,Vl(),ju(t,e),!su&&!lu){if(e=Bl,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Ep(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),uu=!0}Bl=null;break;case 5:ju(t,e);break;case 4:r=su,su=!1,ju(t,e),su&&(lu=!0),su=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?ju(t,e):ql(e,!1));break;case 30:r=su,i=Vl(),su=!1,ju(t,e),su&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=Oi(a,o),o=Oi(n.memoizedProps,o);var s=Ai(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Hl=0,t=eu(e,n,t,o,s,a,!0),Hl!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Md(e,e.memoizedProps.onUpdate),Bl=i):i!==null&&(i.push.apply(i,Bl),Bl=i),su=e.flags&32?!0:r;break;default:ju(t,e)}}function Nu(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)pu(e,t.alternate,t),t=t.sibling}function Pu(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:bl(4,n,n.return),Pu(n,r);break;case 1:wl(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&Sl(n,n.return,i),Pu(n,r);break;case 27:r&2&&gm(n.stateNode,n.type,n.memoizedProps);case 5:wl(n,n.return),n.tag!==5&&n.tag!==27||Dl(n),Pu(n,r);break;case 6:Dl(n);break;case 26:wl(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||q||i.parentNode.removeChild(i),Pu(n,r);break;case 22:n.memoizedState===null&&Pu(n,r);break;case 30:wl(n,n.return),Pu(n,r);break;case 7:wl(n,n.return);default:Pu(n,r)}e=e.sibling}}function Fu(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:Fu(i,a,n),yl(4,a);break;case 1:if(Fu(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){pf(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)No(l[i],c)}catch(e){pf(r,r.return,e)}}s&&o&64&&xl(a),Cl(a,a.return);break;case 27:n&2&&Il(a);case 5:a.tag!==5&&a.tag!==27||El(a),Fu(i,a,n),s&&r===null&&o&4&&Al(a),Cl(a,a.return);break;case 6:El(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||nu||Km(bm(c.ownerDocument),a.type,c),Fu(i,a,n),s&&r===null&&o&4&&Al(a),Cl(a,a.return);break;case 12:Fu(i,a,n);break;case 31:Fu(i,a,n),s&&o&4&&Su(i,a);break;case 13:Fu(i,a,n),s&&o&4&&Cu(i,a);break;case 22:a.memoizedState===null&&Fu(i,a,n),Cl(a,a.return);break;case 30:Fu(i,a,n),Cl(a,a.return);break;case 7:Cl(a,a.return);default:Fu(i,a,n)}t=t.sibling}}function Iu(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Wa(n))}function Lu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Wa(e))}function Ru(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)zu(e,t,n,r),t=t.sibling;else i&&$l(t)}function zu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Ql(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Ru(e,t,n,r),a&2048&&yl(9,t);break;case 1:Ru(e,t,n,r);break;case 3:Ru(e,t,n,r),i&&uu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&Wa(a)));break;case 12:if(a&2048){Ru(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){pf(t,t.return,e)}}else Ru(e,t,n,r);break;case 31:case 13:Ru(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&Ql(t),o._visibility&2?Ru(e,t,n,r):(o._visibility|=2,Bu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&Ql(s),o._visibility&2?Ru(e,t,n,r):Vu(e,t)),a&2048&&Iu(s,t);break;case 24:Ru(e,t,n,r),a&2048&&Lu(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(Gl(a.child,!0),Gl(t.child,!0))),Ru(e,t,n,r);break;default:Ru(e,t,n,r)}}function Bu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Bu(a,o,s,c,i),yl(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Bu(a,o,s,c,i)):u._visibility&2?Bu(a,o,s,c,i):Vu(a,o),i&&l&2048&&Iu(o.alternate,o);break;case 24:Bu(a,o,s,c,i),i&&l&2048&&Lu(o.alternate,o);break;default:Bu(a,o,s,c,i)}t=t.sibling}}function Vu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Vu(n,r),i&2048&&Iu(r.alternate,r);break;case 24:Vu(n,r),i&2048&&Lu(r.alternate,r);break;default:Vu(n,r)}t=t.sibling}}var Hu=8192;function Uu(e,t,n){if(e.subtreeFlags&Hu)for(e=e.child;e!==null;)Wu(e,t,n),e=e.sibling}function Wu(e,t,n){switch(e.tag){case 26:Uu(e,t,n),e.flags&Hu&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Zm(n,e)):Qm(n,Du,e.memoizedState,e.memoizedProps));break;case 5:Uu(e,t,n),e.flags&Hu&&(e=e.stateNode,(t&335544128)===t&&Zm(n,e));break;case 3:case 4:var r=Du;Du=bm(e.stateNode.containerInfo),Uu(e,t,n),Du=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Hu,Hu=16777216,Uu(e,t,n),Hu=r):Uu(e,t,n));break;case 30:if((e.flags&Hu)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,Rl===null&&(Rl=new Map),Rl.set(r,i)}Uu(e,t,n);break;default:Uu(e,t,n)}}function Gu(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Ku(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];ou=r,Yu(r,e)}Gu(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)qu(e),e=e.sibling}function qu(e){switch(e.tag){case 0:case 11:case 15:Ku(e),e.flags&2048&&bl(9,e,e.return);break;case 3:case 12:Ku(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Ju(e)):Ku(e);break;default:Ku(e)}}function Ju(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];ou=r,Yu(r,e)}Gu(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:bl(8,t,t.return),Ju(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Ju(t));break;default:Ju(t)}e=e.sibling}}function Yu(e,t){for(;ou!==null;){var n=ou;switch(n.tag){case 0:case 11:case 15:bl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Wa(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,ou=r;else for(n=e;ou!==null;){r=ou;var i=r.sibling,a=r.return;if(_u(r),r===n){ou=null;break}if(i!==null){i.return=a,ou=i;break}ou=a}}}var Xu={getCacheForType:function(e){var t=Ia(Ha),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Ia(Ha).controller.signal}},Zu=typeof WeakMap==`function`?WeakMap:Map,J=0,Qu=null,Y=null,X=0,Z=0,$u=null,ed=!1,td=!1,nd=!1,rd=0,id=0,ad=0,od=0,sd=0,cd=0,ld=0,ud=null,dd=null,fd=!1,pd=0,md=0,hd=1/0,gd=null,_d=null,vd=0,yd=null,bd=null,xd=0,Sd=0,Cd=null,wd=null,Td=null,Ed=null,Dd=null,Od=0,kd=null;function Ad(){return J&2&&X!==0?X&-X:w.T===null?Mt():Pf()}function jd(){if(cd===0){if(!(X&536870912)||k){var e=gt;gt<<=1,!(gt&3932160)&&(gt=262144),cd=e}else cd=536870912}return e=Ro.current,e!==null&&(e.flags|=32),cd}function Md(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Pp(Oi(e.memoizedProps,n))),Ed===null&&(Ed=[]),Ed.push(t.bind(null,r))}}function Nd(e,t,n){(e===Qu&&(Z===2||Z===9)||e.cancelPendingCommit!==null)&&(Bd(e,0),Ld(e,X,cd,!1)),Tt(e,n),J&2&&e===Qu||(e===Qu&&(!(J&2)&&(od|=n),id===4&&Ld(e,X,cd,!1)),Ef(e))}function Pd(e,t,n){if(J&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||bt(e,t),a=r?Jd(e,t):Kd(e,t,!0),o=r;do{if(a===0){td&&!r&&Ld(e,t,0,!1);break}if(n=e.current.alternate,o&&!Id(n))a=Kd(e,t,!1),o=!1;else{if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;e:{var c=e;a=ud;var l=c.current.memoizedState.isDehydrated;if(l&&(Bd(c,s).flags|=256),s=Kd(c,s,!1),s!==2&&s!==6){if(nd&&!l){c.errorRecoveryDisabledLanes|=o,od|=o,a=4;break e}o=dd,dd=a,o!==null&&(dd===null?dd=o:dd.push.apply(dd,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Bd(e,0),Ld(e,t,0,!0);break}e:{switch(r=e,o=a){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Ld(r,t,cd,!ed);break e;case 2:dd=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=pd+300-$e(),10<a)){if(Ld(r,t,cd,!ed),yt(r,0,!0)!==0)break e;xd=t,r.timeoutHandle=gp(Fd.bind(null,r,n,dd,gd,fd,t,cd,od,ld,ed,o,`Throttled`,-0,0),a);break e}Fd(r,n,dd,gd,fd,t,cd,od,ld,ed,o,null,-0,0)}break}}while(1);Ef(e)}function Fd(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:jn},Rl=null,Wu(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=nh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?pd-$e():(a&4194048)===a?md-$e():0,m=eh(d,m),m!==null)?(xd=a,e.cancelPendingCommit=m(tf.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Ld(e,a,o,!l)):tf(e,t,a,n,r,i,o,s,c,l,u,d)}function Id(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!$r(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Ld(e,t,n,r){t=xt(e,t),t&=~sd,t&=~od,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-dt(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&Dt(e,n,t)}function Rd(){return J&6?!0:(Df(0,!1),!1)}function zd(){if(Y!==null){if(Z===0)var e=Y.return;else e=Y,Oa=Da=null,ss(e),go=null,_o=0,e=Y;for(;e!==null;)vl(e.alternate,e),e=e.return;Y=null}}function Bd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,_p(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),xd=0,zd(),Qu=e,Y=n=Gi(e.current,null),X=t,Z=0,$u=null,ed=!1,td=bt(e,t),nd=!1,ld=cd=sd=od=ad=id=0,dd=ud=null,fd=!1,rd=xt(e,t),Fi(),n}function Vd(e,t){L=null,w.H=fc,t===oo||t===co?(t=mo(),Z=3):t===so?(t=mo(),Z=4):Z=t===kc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,$u=t,Y===null&&(id=1,wc(e,$i(t,e.current)))}function Hd(){var e=Ro.current;return e===null?!0:(X&4194048)===X?zo===null:(X&62914560)===X||X&536870912?e===zo:!1}function Ud(){var e=w.H;return w.H=fc,e===null?fc:e}function Wd(){var e=w.A;return w.A=Xu,e}function Gd(){id=4,ed||(X&4194048)!==X&&Ro.current!==null||(td=!0),!(ad&0x7ffffff)&&!(od&0x7ffffff)||Qu===null||Ld(Qu,X,cd,!1)}function Kd(e,t,n){var r=J;J|=2;var i=Ud(),a=Wd();(Qu!==e||X!==t)&&(gd=null,Bd(e,t)),t=!1;var o=id;e:do try{if(Z!==0&&Y!==null){var s=Y,c=$u;switch(Z){case 8:zd(),o=6;break e;case 3:case 2:case 9:case 6:Ro.current===null&&(t=!0);var l=Z;if(Z=0,$u=null,Qd(e,s,c,l),n&&td){o=0;break e}break;default:l=Z,Z=0,$u=null,Qd(e,s,c,l)}}qd(),o=id;break}catch(t){Vd(e,t)}while(1);return t&&e.shellSuspendCounter++,Oa=Da=null,J=r,w.H=i,w.A=a,Y===null&&(Qu=null,X=0,Fi()),o}function qd(){for(;Y!==null;)Xd(Y)}function Jd(e,t){var n=J;J|=2;var r=Ud(),a=Wd();Qu!==e||X!==t?(gd=null,hd=$e()+500,Bd(e,t)):td=bt(e,t);e:do try{if(Z!==0&&Y!==null){t=Y;var o=$u;t:switch(Z){case 1:Z=0,$u=null,Qd(e,t,o,1);break;case 2:case 9:if(uo(o)){Z=0,$u=null,Zd(t);break}t=function(){Z!==2&&Z!==9||Qu!==e||(Z=7),Ef(e)},o.then(t,t);break e;case 3:Z=7;break e;case 4:Z=5;break e;case 7:uo(o)?(Z=0,$u=null,Zd(t)):(Z=0,$u=null,Qd(e,t,o,7));break;case 5:var s=null;switch(Y.tag){case 26:s=Y.memoizedState;case 5:case 27:var c=Y;if(s?Ym(s):c.stateNode.complete){Z=0,$u=null;var l=c.sibling;if(l!==null)Y=l;else{var u=c.return;u===null?Y=null:(Y=u,$d(u))}break t}}Z=0,$u=null,Qd(e,t,o,5);break;case 6:Z=0,$u=null,Qd(e,t,o,6);break;case 8:zd(),id=6;break e;default:throw Error(i(462))}}Yd();break}catch(t){Vd(e,t)}while(1);return Oa=Da=null,w.H=r,w.A=a,J=n,Y===null?(Qu=null,X=0,Fi(),id):0}function Yd(){for(;Y!==null&&!Ze();)Xd(Y)}function Xd(e){var t=ll(e.alternate,e,rd);e.memoizedProps=e.pendingProps,t===null?$d(e):Y=t}function Zd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Uc(n,t,t.pendingProps,t.type,void 0,X);break;case 11:t=Uc(n,t,t.pendingProps,t.type.render,t.ref,X);break;case 5:ss(t);var r=t;r===ma&&(k?(xa(r),r.tag===5&&r.stateNode!=null&&(ha=r.stateNode)):(xa(r),k=!0));default:vl(n,t),t=Y=Ki(t,rd),t=ll(n,t,rd)}e.memoizedProps=e.pendingProps,t===null?$d(e):Y=t}function Qd(e,t,n,r){Oa=Da=null,ss(t),go=null,_o=0;var i=t.return;try{if(Oc(e,i,t,n,X)){id=1,wc(e,$i(n,e.current)),Y=null;return}}catch(t){if(i!==null)throw Y=i,t;id=1,wc(e,$i(n,e.current)),Y=null;return}t.flags&32768?(k||r===1?e=!0:td||X&536870912?e=!1:(ed=e=!0,(r===2||r===9||r===3||r===6)&&(r=Ro.current,r!==null&&r.tag===13&&(r.flags|=16384))),ef(t,e)):$d(t)}function $d(e){var t=e;do{if(t.flags&32768){ef(t,ed);return}e=t.return;var n=gl(t.alternate,t,rd);if(n!==null){Y=n;return}if(t=t.sibling,t!==null){Y=t;return}Y=t=e}while(t!==null);id===0&&(id=5)}function ef(e,t){do{var n=_l(e.alternate,e);if(n!==null){n.flags&=32767,Y=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){Y=e;return}Y=e=n}while(e!==null);id=6,Y=null}function tf(e,t,n,r,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do uf();while(vd!==0);if(J&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));e===Qu&&(Y=Qu=null,X=0),bd=t,yd=e,xd=n,Cd=a,wd=r,nf(e,t,n,s,c,l,f)}}function nf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(Sd=s,s|=Pi,Et(e,n,s,r,i,a),Ed=null,(n&335544064)===n?(Dd=qa(e),r=10262):(Dd=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,yf(rt,function(){return df(),null})):(e.callbackNode=null,e.callbackPriority=0),Ll=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=w.T,w.T=null,i=T.p,T.p=2,a=J,J|=4;try{du(e,t,n)}finally{J=a,T.p=i,w.T=r}}vd=1,Ll?Td=Mp(o,e.containerInfo,Dd,of,sf,af,cf,df,rf,null,null):(of(),sf(),cf())}function rf(e){vd!==0&&(0,yd.onRecoverableError)(e,{componentStack:null})}function af(){vd===3&&(vd=0,Mu(bd,yd),vd=4)}function of(){if(vd===1){vd=0;var e=yd,t=bd,n=xd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=w.T,w.T=null;var i=T.p;T.p=2;var a=J;J|=4;try{cu=lu=!1,Ou(t,e,n),n=cp;var o=ai(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&ii(s.ownerDocument.documentElement,s)){if(c!==null&&oi(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=ri(s,h),v=ri(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}gh=!!sp,cp=sp=null}finally{J=a,T.p=i,w.T=r}}e.current=t,vd=2}}function sf(){if(vd===2){vd=0;var e=yd,t=bd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=w.T,w.T=null;var r=T.p;T.p=2;var i=J;J|=4;try{pu(e,t.alternate,t)}finally{J=i,T.p=r,w.T=n}}vd=3}}function cf(){if(vd===4||vd===3){vd=0;var e=Td;Td=null,Qe();var t=yd,n=bd,r=xd,i=wd,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?vd=5:(vd=0,bd=yd=null,lf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(_d=null),jt(r),n=n.stateNode,lt&&typeof lt.onCommitFiberRoot==`function`)try{lt.onCommitFiberRoot(ct,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=w.T,a=T.p,T.p=2,w.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{w.T=n,T.p=a}}if(i=Ed,o=Dd,Dd=null,i!==null&&(Ed=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);xd&3&&uf(),Ef(t),a=t.pendingLanes,r&261930&&a&42?t===kd?Od++:(Od=0,kd=t):(Od=0,kd=null),Df(0,!1)}}function lf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Wa(t)))}function uf(){return Td!==null&&(Td.skipTransition(),Td=null),of(),sf(),cf(),df()}function df(){if(vd!==5)return!1;var e=yd,t=Sd;Sd=0;var n=jt(xd),r=w.T,a=T.p;try{T.p=32>n?32:n,w.T=null,n=Cd,Cd=null;var o=yd,s=xd;if(vd=0,bd=yd=null,xd=0,J&6)throw Error(i(331));var c=J;if(J|=4,qu(o.current),zu(o,o.current,s,n),J=c,Df(0,!1),lt&&typeof lt.onPostCommitFiberRoot==`function`)try{lt.onPostCommitFiberRoot(ct,o)}catch{}return!0}finally{T.p=a,w.T=r,lf(e,t)}}function ff(e,t,n){t=$i(n,t),t=Ec(e.stateNode,t,2),e=Oo(e,t,2),e!==null&&(Tt(e,2),Ef(e))}function pf(e,t,n){if(e.tag===3)ff(e,e,n);else for(;t!==null;){if(t.tag===3){ff(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(_d===null||!_d.has(r))){e=$i(n,e),n=Dc(2),r=Oo(t,n,2),r!==null&&(K(n,r,t,e),Tt(r,2),Ef(r));break}}t=t.return}}function mf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Zu;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(nd=!0,i.add(n),e=hf.bind(null,e,t,n),t.then(e,e))}function hf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Qu===e&&(X&n)===n&&(id===4||id===3&&(X&62914560)===X&&300>$e()-pd?J&2?sd|=n:Bd(e,0):sd|=n,ld===X&&(ld=0)),Ef(e)}function gf(e,t){t===0&&(t=Ct()),e=Ri(e,t),e!==null&&(Tt(e,t),Ef(e))}function _f(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),gf(e,n)}function vf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),gf(e,n)}function yf(e,t){return Ye(e,t)}var bf=null,xf=null,Sf=!1,Cf=!1,wf=!1,Tf=0;function Ef(e){e!==xf&&e.next===null&&(xf===null?bf=xf=e:xf=xf.next=e),Cf=!0,Sf||(Sf=!0,Nf())}function Df(e,t){if(!wf&&Cf){wf=!0;do for(var n=!1,r=bf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-dt(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,Mf(r,a))}else a=X,a=yt(r,r===Qu?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||bt(r,a)||(n=!0,Mf(r,a))}r=r.next}while(n);wf=!1}}function Of(){kf()}function kf(){Cf=Sf=!1;var e=0;Tf!==0&&hp()&&(e=Tf);for(var t=$e(),n=null,r=bf;r!==null;){var i=r.next,a=Af(r,t);a===0?(r.next=null,n===null?bf=i:n.next=i,i===null&&(xf=n)):(n=r,(e!==0||a&3)&&(Cf=!0)),r=i}vd!==0&&vd!==5||Df(e,!1),Tf!==0&&(Tf=0)}function Af(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-dt(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=St(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=Qu,n=X,n=yt(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(Z===2||Z===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Xe(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||bt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Xe(r),jt(n)){case 2:case 8:n=nt;break;case 32:n=rt;break;case 268435456:n=at;break;default:n=rt}return r=jf.bind(null,e),n=Ye(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Xe(r),e.callbackPriority=2,e.callbackNode=null,2}function jf(e,t){if(vd!==0&&vd!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(uf()&&e.callbackNode!==n)return null;var r=X;return r=yt(e,e===Qu?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Pd(e,r,t),Af(e,$e()),e.callbackNode!=null&&e.callbackNode===n?jf.bind(null,e):null)}function Mf(e,t){if(uf())return null;Pd(e,t,!0)}function Nf(){bp(function(){J&6?Ye(tt,Of):kf()})}function Pf(){if(Tf===0){var e=Xa;e===0&&(e=ht,ht<<=1,!(ht&261888)&&(ht=256)),Tf=e}return Tf}function Ff(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:An(e)}function If(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Ff((i[It]||null).action),o=r.submitter;o&&(t=(t=o[It]||null)?Ff(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Zn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Tf!==0){var e=new FormData(i,o);rc(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),rc(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var Lf=0;Lf<Ti.length;Lf++){var Rf=Ti[Lf];Ei(Rf.toLowerCase(),`on`+(Rf[0].toUpperCase()+Rf.slice(1)))}Ei(vi,`onAnimationEnd`),Ei(yi,`onAnimationIteration`),Ei(bi,`onAnimationStart`),Ei(`dblclick`,`onDoubleClick`),Ei(`focusin`,`onFocus`),Ei(`focusout`,`onBlur`),Ei(xi,`onTransitionRun`),Ei(O,`onTransitionStart`),Ei(Si,`onTransitionCancel`),Ei(Ci,`onTransitionEnd`),en(`onMouseEnter`,[`mouseout`,`mouseover`]),en(`onMouseLeave`,[`mouseout`,`mouseover`]),en(`onPointerEnter`,[`pointerout`,`pointerover`]),en(`onPointerLeave`,[`pointerout`,`pointerover`]),$t(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),$t(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),$t(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),$t(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),$t(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),$t(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var zf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),Bf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(zf));function Vf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){ji(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){ji(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[Rt];n===void 0&&(n=t[Rt]=new Set);var r=e+`__bubble`;n.has(r)||(Gf(t,e,2,!1),n.add(r))}function Hf(e,t,n){var r=0;t&&(r|=4),Gf(n,e,r,t)}var Uf=`_reactListening`+Math.random().toString(36).slice(2);function Wf(e){if(!e[Uf]){e[Uf]=!0,Zt.forEach(function(t){t!==`selectionchange`&&(Bf.has(t)||Hf(t,!1,e),Hf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Uf]||(t[Uf]=!0,Hf(`selectionchange`,!1,t))}}function Gf(e,t,n,r){switch(Ch(t)){case 2:var i=_h;break;case 8:i=vh;break;default:i=yh}n=i.bind(null,t,n,e),i=void 0,!Bn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Kf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=Gt(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue e}c=c.parentNode}}r=r.return}Ln(function(){var r=a,i=Nn(n),s=[];e:{var c=wi.get(e);if(c!==void 0){var l=Zn,u=e;switch(e){case`keypress`:if(Kn(n)===0)break e;case`keydown`:case`keyup`:l=hr;break;case`focusin`:u=`focus`,l=or;break;case`focusout`:u=`blur`,l=or;break;case`beforeblur`:case`afterblur`:l=or;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=ir;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=ar;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=vr;break;case vi:case yi:case bi:l=sr;break;case Ci:l=yr;break;case`scroll`:case`scrollend`:l=$n;break;case`wheel`:l=br;break;case`copy`:case`cut`:case`paste`:l=cr;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=gr;break;case`submit`:l=_r;break;case`toggle`:case`beforetoggle`:l=xr}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=Rn(m,p),g!=null&&d.push(qf(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){e:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==Mn&&(u=n.relatedTarget||n.fromElement)&&(Gt(u)||u[Lt]))break e;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,l=l?Gt(l):null,l!==null&&(f=o(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=ir,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=gr,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:qt(c),h=l==null?u:qt(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,Gt(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?re(c,l,Yf):null,c!==null&&Xf(s,u,c,d,!1),l!==null&&f!==null&&Xf(s,f,l,d,!0)))}e:{if(c=r?qt(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var _=Vr;else if(Fr(c)){if(Hr)_=Zr;else{_=Yr;var v=Jr}}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&Dn(r.elementType)&&(_=Vr):_=Xr;if(_&&=_(e,r)){Ir(s,_,n,i);break e}v&&v(e,c,r)}switch(v=r?qt(r):window,e){case`focusin`:(Fr(v)||v.contentEditable===`true`)&&(ci=v,li=r,ui=null);break;case`focusout`:ui=li=ci=null;break;case`mousedown`:di=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:di=!1,fi(s,n,i);break;case`selectionchange`:if(si)break;case`keydown`:case`keyup`:fi(s,n,i)}var y;if(Cr)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else jr?kr(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(Er&&n.locale!==`ko`&&(jr||b!==`onCompositionStart`?b===`onCompositionEnd`&&jr&&(y=Gn()):(Hn=i,Un=`value`in Hn?Hn.value:Hn.textContent,jr=!0)),v=Jf(r,b),0<v.length&&(b=new lr(b,e,null,n,i),s.push({event:b,listeners:v}),y?b.data=y:(y=Ar(n),y!==null&&(b.data=y)))),(y=Tr?Mr(e,n):Nr(e,n))&&(b=Jf(r,`onBeforeInput`),0<b.length&&(v=new lr(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),If(s,e,r,n,i)}Vf(s,t)})}function qf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=Rn(e,n),i!=null&&r.unshift(qf(e,i,a)),i=Rn(e,t),i!=null&&r.push(qf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Yf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=Rn(n,a),l!=null&&o.unshift(qf(n,l,c))):i||(l=Rn(n,a),l!=null&&o.push(qf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Zf=/\r\n?/g,Qf=/\u0000|\uFFFD/g;function $f(e){return(typeof e==`string`?e:``+e).replace(Zf,`
`).replace(Qf,``)}function ep(e,t){return t=$f(t),$f(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||Cn(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&Cn(e,``+r);else return;break;case`className`:cn(e,`class`,r);break;case`tabIndex`:cn(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:cn(e,n,r);break;case`style`:En(e,r,o);return;case`data`:if(t!==`object`){cn(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=An(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=An(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=jn);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=An(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),sn(e,`popover`,r);break;case`xlinkActuate`:ln(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:ln(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:ln(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:ln(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:ln(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:ln(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:ln(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:ln(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:ln(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:sn(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=On.get(n)||n,sn(e,n,r);else return}E=!0}function tp(e,t,n,r,a,o){switch(n){case`style`:En(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)Cn(e,r);else if(typeof r==`number`||typeof r==`bigint`)Cn(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=jn);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!Qt.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),o=n.slice(2,a?n.length-7:void 0),t=e[It]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(o,t,a),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break e}E=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):sn(e,n,r)}return}E=!0}function np(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}vn(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&bn(e,!!r,n,!0):bn(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}Sn(e,r,a,o);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l],r!=null)&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:$(e,t,l,r,n,null));return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<zf.length;r++)Q(zf[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(Dn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&tp(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}var rp={};function ip(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(E=!0),o=m;break;case`name`:m!==f&&(E=!0),a=m;break;case`checked`:m!==f&&(E=!0),u=m;break;case`defaultChecked`:m!==f&&(E=!0),d=m;break;case`value`:m!==f&&(E=!0),s=m;break;case`defaultValue`:m!==f&&(E=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}_n(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:o!==l&&(E=!0),p=o;break;case`defaultValue`:o!==l&&(E=!0),c=o;break;case`multiple`:o!==l&&(E=!0),s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?bn(e,!!n,n?[]:``,!1):bn(e,!!n,t,!0)):bn(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:a!==o&&(E=!0),p=a;break;case`defaultValue`:a!==o&&(E=!0),m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}xn(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:$(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(E=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):$(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(Dn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&tp(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||tp(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function ap(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function op(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&ap(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&ap(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var sp=null,cp=null;function lp(e){return e.nodeType===9?e:e.ownerDocument}function up(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function dp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function fp(e,t,n,r){return n=lp(n).createElement(e),n[Ft]=r,n[It]=t,np(n,e,t),Yt(n),n}function pp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mp=null;function hp(){var e=window.event;return e&&e.type===`popstate`?e!==mp&&(mp=e,!0):(mp=null,!1)}var gp=typeof setTimeout==`function`?setTimeout:void 0,_p=typeof clearTimeout==`function`?clearTimeout:void 0,vp=typeof Promise==`function`?Promise:void 0,yp=typeof requestAnimationFrame==`function`?requestAnimationFrame:gp,bp=typeof queueMicrotask==`function`?queueMicrotask:vp===void 0?gp:function(e){return vp.resolve(null).then(e).catch(xp)};function xp(e){setTimeout(function(){throw e})}function Sp(e){return e===`head`}function Cp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Hh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_m(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_m(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[Ht]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_m(e.ownerDocument.body)}n=i}while(n);Hh(t)}function wp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Tp(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Ep(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Dp(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Op(e){return Dp(e.getBoundingClientRect(),getComputedStyle(e),e)}function kp(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Dp(t,n,e)}function Ap(e){return e.documentElement.clientHeight}function jp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Mp(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Ap(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Xm(f),u>$m){s.length=o;break}f=new Promise(jp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Np(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Np.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:C({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Np.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Np.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pp(e){return{name:e,group:new Np(`group`,e),imagePair:new Np(`image-pair`,e),old:new Np(`old`,e),new:new Np(`new`,e)}}function Fp(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Fp.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Bp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=Rp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),h(this._fragmentFiber.child,!1,Ip,e,s,r)}this._eventListeners=a}};function Ip(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Fp.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Bp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=Rp(i.optionsOrUseCapture),h(this._fragmentFiber.child,!1,Lp,e,n,i),r.splice(t,1),a!==null&&a()}};function Lp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function Rp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Bp(e,t,n,r){if(e.length===0)return-1;r=zp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&zp(a.optionsOrUseCapture)===r)return i}return-1}Fp.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Fp.prototype.focus=function(e){h(this._fragmentFiber.child,!0,Vp,e,void 0,void 0)};function Vp(e,t){return e.tag!==6&&(e=b(e),pm(e,t))}Fp.prototype.focusLast=function(e){var t=[];h(this._fragmentFiber.child,!0,Hp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Vp(t[n],e);n--);};function Hp(e,t){return t.push(e),!1}Fp.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=lp(e).activeElement,e!==null&&h(this._fragmentFiber.child,!1,Up,e,void 0,void 0))};function Up(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Fp.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),h(this._fragmentFiber.child,!1,Wp,e,void 0,void 0)};function Wp(e,t){return e.tag===6||(e=b(e),t.observe(e)),!1}Fp.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),h(this._fragmentFiber.child,!1,Gp,e,void 0,void 0);for(var n=t=0;n<Kp.length;n++){var r=Kp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Kp[t++]=r}Kp.length=t}};function Gp(e,t){return e.tag===6||(e=b(e),t.unobserve(e)),!1}var Kp=[],qp=!1;function Jp(e,t,n){Kp.push({fragmentInstance:e,observer:t,instance:n}),qp||(qp=!0,mm(function(){qp=!1;var e=Kp;Kp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Fp.prototype.getClientRects=function(){var e=[];return h(this._fragmentFiber.child,!1,Yp,e,void 0,void 0),e};function Yp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Fp.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Fp.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];h(this._fragmentFiber.child,!1,Hp,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Xp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Xp(e,t,n,r,i){var a=Gt(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=re(n,a,S),t===null?t=!1:(h(t,!0,te,a,n),a=x,x=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=re(r,a,S),t===null?t=!1:(h(t,!0,ne,a,r),a=x,ee=x=null,t=a!==null)),t):!1}function Zp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Fp.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(i(566));var t=[];h(this._fragmentFiber.child,!1,Hp,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Zp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=b(a),Zp(a,n)):b(a).scrollIntoView(e),r+=n?-1:1}};function Qp(e,t){return e=b(e),$p(e,t),!1}function $p(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function em(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<Kp.length;i++){var a=Kp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Kp[r++]=a)}Kp.length=r,n.observe(e)}),$p(e,t))}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Jp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function nm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:nm(n),Wt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function rm(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[Ht])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=lm(e.nextSibling),e===null)break}return null}function im(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=lm(e.nextSibling),e===null))return null;return e}function am(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=lm(e.nextSibling),e===null))return null;return e}function om(e){return e.data===`$?`||e.data===`$~`}function sm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function cm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function lm(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var um=null;function dm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return lm(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function fm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function pm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function mm(e){yp(function(){yp(function(t){return e(t)})})}function hm(e,t,n){switch(t=lp(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function gm(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,rp,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===jn&&(e.onclick=null),Wt(e)}function _m(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Wt(e)}var vm=new Map,ym=new Set;function bm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var xm=T.d;T.d={f:Sm,r:Cm,D:Em,C:Dm,L:Om,m:km,X:jm,S:Am,M:Mm};function Sm(){var e=xm.f(),t=Rd();return e||t}function Cm(e){var t=Kt(e);t!==null&&t.tag===5&&t.type===`form`?H(t):xm.r(e)}var wm=typeof document>`u`?null:document;function Tm(e,t,n){var r=wm;if(r&&typeof t==`string`&&t){var i=gn(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),ym.has(i)||(ym.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),np(t,`link`,e),Yt(t),r.head.appendChild(t)))}}function Em(e){xm.D(e),Tm(`dns-prefetch`,e,null)}function Dm(e,t){xm.C(e,t),Tm(`preconnect`,e,t)}function Om(e,t,n){xm.L(e,t,n);var r=wm;if(r&&e&&t){var i=`link[rel="preload"][as="`+gn(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+gn(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+gn(n.imageSizes)+`"]`)):i+=`[href="`+gn(e)+`"]`;var a=i;switch(t){case`style`:a=Pm(e);break;case`script`:a=Rm(e)}if(!(vm.has(a)||(e=C({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),vm.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Fm(a))||t===`script`&&r.querySelector(zm(a))))){var o=r.createElement(`link`);np(o,`link`,e),t===`style`&&(o[Ut]=!0,o.onload=o.onerror=function(){Xt(o)}),Yt(o),r.head.appendChild(o)}}}function km(e,t){xm.m(e,t);var n=wm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+gn(r)+`"][href="`+gn(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Rm(e)}if(!vm.has(a)&&(e=C({rel:`modulepreload`,href:e},t),vm.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(zm(a)))return}r=n.createElement(`link`),np(r,`link`,e),Yt(r),n.head.appendChild(r)}}}function Am(e,t,n){xm.S(e,t,n);var r=wm;if(r&&e){var i=Jt(r).hoistableStyles,a=Pm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Fm(a)))s.loading=5;else{e=C({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=vm.get(a))&&Hm(e,n);var c=o=r.createElement(`link`);Yt(c),np(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Vm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function jm(e,t){xm.X(e,t);var n=wm;if(n&&e){var r=Jt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=C({src:e,async:!0},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Yt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Mm(e,t){xm.M(e,t);var n=wm;if(n&&e){var r=Jt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=C({src:e,async:!0,type:`module`},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Yt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t,n,r){var a=(a=Fe.current)?bm(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Pm(n.href),t=Jt(a).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Pm(n.href);var o=Jt(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(Fm(e)))?o._p||(s.instance=o,s.state.loading=5):(o=vm.get(e),o||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},vm.set(e,o)),Lm(a,e,o,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=Rm(n),t=Jt(a).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Pm(e){return`href="`+gn(e)+`"`}function Fm(e){return`link[rel="stylesheet"][`+e+`]`}function Im(e){return C({},e,{"data-precedence":e.precedence,precedence:null})}function Lm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[Ut]){r.loading=1;return}}else t=e.createElement(`link`),t[Ut]=!0,t.onload=t.onerror=Xt.bind(null,t),np(t,`link`,n),Yt(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function Rm(e){return`[src="`+gn(e)+`"]`}function zm(e){return`script[async]`+e}function Bm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+gn(n.href)+`"]`);if(r)return t.instance=r,Yt(r),r;var a=C({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),Yt(r),np(r,`style`,a),Vm(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Pm(n.href);var o=e.querySelector(Fm(a));if(o)return t.state.loading|=4,t.instance=o,Yt(o),o;r=Im(n),(a=vm.get(a))&&Hm(r,a),o=(e.ownerDocument||e).createElement(`link`),Yt(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),np(o,`link`,r),t.state.loading|=4,Vm(o,n.precedence,e),t.instance=o;case`script`:return o=Rm(n.src),(a=e.querySelector(zm(o)))?(t.instance=a,Yt(a),a):(r=n,(a=vm.get(o))&&(r=C({},n),Um(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),Yt(a),np(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Vm(r,n.precedence,e));return t.instance}function Vm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Hm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Wm=null;function Gm(e,t,n){if(Wm===null){var r=new Map,i=Wm=new Map;i.set(n,r)}else i=Wm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[Ht]||a[Ft]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Km(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function qm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Jm(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Ym(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Xm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Zm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Xm(t),e.suspenseyImages.push(t)),e=rh.bind(e),t.decode().then(e,e))}function Qm(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Pm(r.href),a=t.querySelector(Fm(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=nh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,Yt(a);return}a=t.ownerDocument||t,r=Im(r),(i=vm.get(i))&&Hm(r,i),a=a.createElement(`link`),Yt(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=nh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var $m=0;function eh(e,t){return e.stylesheets&&e.count===0&&ah(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&$m===0&&($m=62500*op());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>$m?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function th(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ah(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function nh(){this.count--,th(this)}function rh(){this.imgCount--,th(this)}var ih=null;function ah(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ih=new Map,t.forEach(oh,e),ih=null,nh.call(e))}function oh(e,t){if(!(t.state.loading&4)){var n=ih.get(e);if(n)var r=n.get(null);else{n=new Map,ih.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=nh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var sh={$$typeof:de,Provider:null,Consumer:null,_currentValue:De,_currentValue2:De,_threadCount:0};function ch(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=wt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=wt(0),this.hiddenUpdates=wt(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function lh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new ch(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Ui(3,null,null,t),e.current=a,a.stateNode=e,t=Ua(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},To(a),e}function uh(e){return e?e=Vi:Vi}function dh(e,t,n,r,i,a){i=uh(i),r.context===null?r.context=i:r.pendingContext=i,r=Do(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=Oo(e,r,t),n!==null&&(Nd(n,e,t),ko(n,e,t))}function fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ph(e,t){fh(e,t),(e=e.alternate)&&fh(e,t)}function mh(e){if(e.tag===13||e.tag===31){var t=Ri(e,67108864);t!==null&&Nd(t,e,67108864),ph(e,67108864)}}function hh(e){if(e.tag===13||e.tag===31){var t=Ad();t=At(t);var n=Ri(e,t);n!==null&&Nd(n,e,t),ph(e,t)}}var gh=!0;function _h(e,t,n,r){var i=w.T;w.T=null;var a=T.p;try{T.p=2,yh(e,t,n,r)}finally{T.p=a,w.T=i}}function vh(e,t,n,r){var i=w.T;w.T=null;var a=T.p;try{T.p=8,yh(e,t,n,r)}finally{T.p=a,w.T=i}}function yh(e,t,n,r){if(gh){var i=bh(r);if(i===null)Kf(e,t,r,xh,n),Mh(e,r);else if(Ph(i,e,t,n,r))r.stopPropagation();else if(Mh(e,r),t&4&&-1<jh.indexOf(e)){for(;i!==null;){var a=Kt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=vt(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-dt(o);s.entanglements[1]|=c,o&=~c}Ef(a),!(J&6)&&(hd=$e()+500,Df(0,!1))}}break;case 31:case 13:s=Ri(a,2),s!==null&&Nd(s,a,2),Rd(),ph(a,2)}if(a=bh(r),a===null&&Kf(e,t,r,xh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Kf(e,t,r,null,n)}}function bh(e){return e=Nn(e),Sh(e)}var xh=null;function Sh(e){if(xh=null,e=Gt(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return xh=e,null}function Ch(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(et()){case tt:return 2;case nt:return 8;case rt:case it:return 32;case at:return 268435456;default:return 32}default:return 32}}var wh=!1,Th=null,Eh=null,Dh=null,Oh=new Map,kh=new Map,Ah=[],jh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Mh(e,t){switch(e){case`focusin`:case`focusout`:Th=null;break;case`dragenter`:case`dragleave`:Eh=null;break;case`mouseover`:case`mouseout`:Dh=null;break;case`pointerover`:case`pointerout`:Oh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:kh.delete(t.pointerId)}}function Nh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Kt(t),t!==null&&mh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ph(e,t,n,r,i){switch(t){case`focusin`:return Th=Nh(Th,e,t,n,r,i),!0;case`dragenter`:return Eh=Nh(Eh,e,t,n,r,i),!0;case`mouseover`:return Dh=Nh(Dh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Oh.set(a,Nh(Oh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,kh.set(a,Nh(kh.get(a)||null,e,t,n,r,i)),!0}return!1}function Fh(e){var t=Gt(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,Nt(e.priority,function(){hh(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,Nt(e.priority,function(){hh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ih(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Mn=r,n.target.dispatchEvent(r),Mn=null}else return t=Kt(n),t!==null&&mh(t),e.blockedOn=n,!1;t.shift()}return!0}function Lh(e,t,n){Ih(e)&&n.delete(t)}function Rh(){wh=!1,Th!==null&&Ih(Th)&&(Th=null),Eh!==null&&Ih(Eh)&&(Eh=null),Dh!==null&&Ih(Dh)&&(Dh=null),Oh.forEach(Lh),kh.forEach(Lh)}function zh(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Rh)))}var Bh=null;function Vh(e){Bh!==e&&(Bh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Bh===e&&(Bh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Sh(r||n)===null)continue;break}var a=Kt(n);a!==null&&(e.splice(t,3),t-=3,rc(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Hh(e){function t(t){return zh(t,e)}Th!==null&&zh(Th,e),Eh!==null&&zh(Eh,e),Dh!==null&&zh(Dh,e),Oh.forEach(t),kh.forEach(t);for(var n=0;n<Ah.length;n++){var r=Ah[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ah.length&&(n=Ah[0],n.blockedOn===null);)Fh(n),n.blockedOn===null&&Ah.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[It]||null;if(typeof a==`function`)o||Vh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[It]||null)s=o.formAction;else if(Sh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Vh(n)}}}function Uh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Wh(e){this._internalRoot=e}Gh.prototype.render=Wh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));dh(t.current,Ad(),e,t,null,null)},Gh.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dh(e.current,2,null,e,null,null),Rd(),t[Lt]=null}};function Gh(e){this._internalRoot=e}Gh.prototype.unstable_scheduleHydration=function(e){if(e){var t=Mt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ah.length&&t!==0&&t<Ah[n].priority;n++);Ah.splice(n,0,e),n===0&&Fh(e)}};var Kh=n.version;if(Kh!==`19.3.1`)throw Error(i(527,Kh,`19.3.1`));T.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=d(t),e=e===null?null:p(e),e=e===null?null:e.stateNode};var qh={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:w,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Jh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jh.isDisabled&&Jh.supportsFiber)try{ct=Jh.inject(qh),lt=Jh}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=xc,s=Sc,c=Cc;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=lh(e,1,!1,null,null,n,r,null,o,s,c,Uh),e[Lt]=t.current,Wf(e),new Wh(t)}})),g=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=h()})),_=c(u(),1),v=g(),y=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,b=/^[\\/]{2}/;function x(e,t){return t+e.replace(/\\/g,`/`)}var ee=`popstate`;function te(e){return typeof e==`object`&&!!e&&`pathname`in e&&`search`in e&&`hash`in e&&`state`in e&&`key`in e}function ne(e={}){function t(e,t){let{pathname:n=`/`,search:r=``,hash:i=``}=se(e.location.hash.substring(1));return!n.startsWith(`/`)&&!n.startsWith(`.`)&&(n=`/`+n),ae(``,{pathname:n,search:r,hash:i},t.state&&t.state.usr||null,t.state&&t.state.key||`default`)}function n(e,t){let n=e.document.querySelector(`base`),r=``;if(n&&n.getAttribute(`href`)){let t=e.location.href,n=t.indexOf(`#`);r=n===-1?t:t.slice(0,n)}return r+`#`+(typeof t==`string`?t:oe(t))}function r(e,t){re(e.pathname.charAt(0)===`/`,`relative pathnames are not supported in hash history.push(${JSON.stringify(t)})`)}return ce(t,n,r,e)}function S(e,t){if(e===!1||e==null)throw Error(t)}function re(e,t){if(!e){typeof console<`u`&&console.warn(t);try{throw Error(t)}catch{}}}function C(){return Math.random().toString(36).substring(2,10)}function ie(e,t){return{usr:e.state,key:e.key,idx:t,masked:e.mask?{pathname:e.pathname,search:e.search,hash:e.hash}:void 0}}function ae(e,t,n=null,r,i){return{pathname:typeof e==`string`?e:e.pathname,search:``,hash:``,...typeof t==`string`?se(t):t,state:n,key:t&&t.key||r||C(),mask:i}}function oe({pathname:e=`/`,search:t=``,hash:n=``}){return t&&t!==`?`&&(e+=t.charAt(0)===`?`?t:`?`+t),n&&n!==`#`&&(e+=n.charAt(0)===`#`?n:`#`+n),e}function se(e){let t={};if(e){let n=e.indexOf(`#`);n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let r=e.indexOf(`?`);r>=0&&(t.search=e.substring(r),e=e.substring(0,r)),e&&(t.pathname=e)}return t}function ce(e,t,n,r={}){let{window:i=document.defaultView,v5Compat:a=!1}=r,o=i.history,s=`POP`,c=null,l=u();l??(l=0,o.replaceState({...o.state,idx:l},``));function u(){return(o.state||{idx:null}).idx}function d(){s=`POP`;let e=u(),t=e==null?null:e-l;l=e,c&&c({action:s,location:h.location,delta:t})}function f(e,t){s=`PUSH`;let r=te(e)?e:ae(h.location,e,t);n&&n(r,e),l=u()+1;let d=ie(r,l),f=h.createHref(r.mask||r);try{o.pushState(d,``,f)}catch(e){if(e instanceof DOMException&&e.name===`DataCloneError`)throw e;i.location.assign(f)}a&&c&&c({action:s,location:h.location,delta:1})}function p(e,t){s=`REPLACE`;let r=te(e)?e:ae(h.location,e,t);n&&n(r,e),l=u();let i=ie(r,l),d=h.createHref(r.mask||r);o.replaceState(i,``,d),a&&c&&c({action:s,location:h.location,delta:0})}function m(e){return le(i,e)}let h={get action(){return s},get location(){return e(i,o)},listen(e){if(c)throw Error(`A history only accepts one active listener`);return i.addEventListener(ee,d),c=e,()=>{i.removeEventListener(ee,d),c=null}},createHref(e){return t(i,e)},createURL:m,encodeLocation(e){let t=m(e);return{pathname:t.pathname,search:t.search,hash:t.hash}},push:f,replace:p,go(e){return o.go(e)}};return h}function le(e,t,n=!1){let r=`http://localhost`;e&&(r=e.location.origin===`null`?e.location.href:e.location.origin),S(r,`No window.location.(origin|href) available to create URL`);let i=typeof t==`string`?t:oe(t);return i=i.replace(/ $/,`%20`),!n&&b.test(i)&&(i=r+i),new URL(i,r)}var ue=new URL(`http://localhost`);function de(e){if(e.createURL)return e.createURL(`/`);try{return new URL(e.createHref(`/`),ue)}catch{return ue}}function fe(e,t){return e.origin===t.origin&&(e.origin!==`null`||e.protocol===t.protocol&&e.host===t.host)}function pe(e,t){if(e.startsWith(`//`))return!0;let n=t.protocol.toLowerCase();return e.toLowerCase().startsWith(n)?t.host===``||e.slice(n.length).startsWith(`//`):!1}function me(e){let t=e.replace(/[\t\n\r]/g,``),n=0;for(;t.charCodeAt(n)<=32;)n++;if(t=t.slice(n),!y.test(t))return;let r;try{r=new URL(e,ue)}catch{return}if(!pe(e,r))throw Error(`External navigation is not allowed`)}function he(e,t,n,r){let i=null;try{i=e==null?null:new URL(e,n)}catch{}let a=new URL(t,n),o=i!=null&&!fe(i,n),s=!fe(a,n);if(r===`reject`){if(o||s)throw Error(`External navigation is not allowed`)}else if(s&&(i==null||!pe(e,i)||!fe(i,a)))throw Error(`External navigation is not allowed`)}function ge(e,t,n=`/`){return _e(e,t,n,!1)}function _e(e,t,n,r,i){let a=Fe((typeof t==`string`?se(t):t).pathname||`/`,n);if(a==null)return null;let o=i??ve(e),s=null,c=Pe(a);for(let e=0;s==null&&e<o.length;++e)s=ke(o[e],c,r);return s}function ve(e){let t=ye(e);return xe(t),t}function ye(e,t=[],n=[],r=``,i=!1){let a=(e,a,o=i,s)=>{let c={relativePath:s===void 0?e.path||``:s,caseSensitive:e.caseSensitive===!0,childrenIndex:a,route:e};if(c.relativePath.startsWith(`/`)){if(!c.relativePath.startsWith(r)&&o)return;S(c.relativePath.startsWith(r),`Absolute route path "${c.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),c.relativePath=c.relativePath.slice(r.length)}let l=Ue([r,c.relativePath]),u=n.concat(c);e.children&&e.children.length>0&&(S(e.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${l}".`),ye(e.children,t,u,l,o)),(e.path!=null||e.index)&&t.push({path:l,score:De(l,e.index),routesMeta:u.map((e,t)=>{let[n,r]=Ne(e.relativePath,e.caseSensitive,t===u.length-1);return{...e,matcher:n,compiledParams:r}})})};return e.forEach((e,t)=>{if(e.path===``||!e.path?.includes(`?`))a(e,t);else for(let n of be(e.path))a(e,t,!0,n)}),t}function be(e){let t=e.split(`/`);if(t.length===0)return[];let[n,...r]=t,i=n.endsWith(`?`),a=n.replace(/\?$/,``);if(r.length===0)return i?[a,``]:[a];let o=be(r.join(`/`)),s=[];return s.push(...o.map(e=>e===``?a:[a,e].join(`/`))),i&&s.push(...o),s.map(t=>e.startsWith(`/`)&&t===``?`/`:t)}function xe(e){e.sort((e,t)=>e.score===t.score?Oe(e.routesMeta.map(e=>e.childrenIndex),t.routesMeta.map(e=>e.childrenIndex)):t.score-e.score)}var Se=/^:[\w-]+$/,Ce=3,we=2,Te=1,Ee=10,w=-2,T=e=>e===`*`;function De(e,t){let n=e.split(`/`),r=n.length;return n.some(T)&&(r+=w),t&&(r+=we),n.filter(e=>!T(e)).reduce((e,t)=>e+(Se.test(t)?Ce:t===``?Te:Ee),r)}function Oe(e,t){return e.length===t.length&&e.slice(0,-1).every((e,n)=>e===t[n])?e[e.length-1]-t[t.length-1]:0}function ke(e,t,n=!1){let{routesMeta:r}=e,i={},a=`/`,o=[];for(let e=0;e<r.length;++e){let s=r[e],c=e===r.length-1,l=a===`/`?t:t.slice(a.length)||`/`,u={path:s.relativePath,caseSensitive:s.caseSensitive,end:c},d=s.matcher&&s.compiledParams?Me(u,l,s.matcher,s.compiledParams):je(u,l),f=s.route;if(!d&&c&&n&&!r[r.length-1].route.index&&(d=je({path:s.relativePath,caseSensitive:s.caseSensitive,end:!1},l)),!d)return null;Object.assign(i,d.params),o.push({params:i,pathname:Ue([a,d.pathname]),pathnameBase:Ge(Ue([a,d.pathnameBase])),route:f}),d.pathnameBase!==`/`&&(a=Ue([a,d.pathnameBase]))}return o}var Ae=12;function je(e,t){typeof e==`string`&&(e={path:e,caseSensitive:!1,end:!0});let{path:n}=e,r=0;for(let e=n.indexOf(`?`);e!==-1;e=n.indexOf(`?`,e+1))if(++r>Ae)throw Error(`Path pattern ${JSON.stringify(n)} exceeds the limit of ${Ae} optional segments.`);let[i,a]=Ne(n,e.caseSensitive,e.end);return Me(e,t,i,a)}function Me(e,t,n,r){let i=t.match(n);if(!i)return null;let a=i[0],o=We(a,1),s=i.slice(1);return{params:r.reduce((e,{paramName:t,isOptional:n},r)=>{if(t===`*`){let e=s[r]||``;o=We(a.slice(0,a.length-e.length),1)}let i=s[r];return e[t]=n&&!i?void 0:(i||``).replace(/%2F/g,`/`),e},{}),pathname:a,pathnameBase:o,pattern:e}}function Ne(e,t=!1,n=!0){re(e===`*`||!e.endsWith(`*`)||e.endsWith(`/*`),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,`/*`)}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,`/*`)}".`);let r=[],i=`^`+e.replace(/\/*\*?$/,``).replace(/^\/*/,`/`).replace(/[\\.*+^${}|()[\]]/g,`\\$&`).replace(/\/:([\w-]+)(\?)?/g,(e,t,n,i,a)=>{if(r.push({paramName:t,isOptional:n!=null}),n){let t=a.charAt(i+e.length);return t&&t!==`/`?`/([^\\/]*)`:`(?:/([^\\/]*))?`}return`/([^\\/]+)`}).replace(/\/([\w-]+)\?(\/|$)/g,`(/$1)?$2`);return e.endsWith(`*`)?(r.push({paramName:`*`}),i+=e===`*`||e===`/*`?`(.*)$`:`(?:\\/(.+)|\\/*)$`):n?i+=`\\/*$`:e!==``&&e!==`/`&&(i+=`(?:(?=\\/|$))`),[new RegExp(i,t?void 0:`i`),r]}function Pe(e){try{return e.split(`/`).map(e=>decodeURIComponent(e).replace(/\//g,`%2F`)).join(`/`)}catch(t){return re(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}function Fe(e,t){if(t===`/`)return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith(`/`)?t.length-1:t.length,r=e.charAt(n);return r&&r!==`/`?null:e.slice(n)||`/`}function Ie(e,t=`/`){let{pathname:n,search:r=``,hash:i=``}=typeof e==`string`?se(e):e,a;return n?(n=He(n),a=n.startsWith(`/`)||n.startsWith(`\\`)?Le(n.substring(1),`/`):Le(n,t)):a=t,{pathname:a,search:Ke(r),hash:qe(i)}}function Le(e,t){let n=We(t).split(`/`);return e.split(`/`).forEach(e=>{e===`..`?n.length>1&&n.pop():e!==`.`&&n.push(e)}),n.length>1?n.join(`/`):`/`}function Re(e,t,n,r){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function ze(e){return e.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}function Be(e){let t=ze(e);return t.map((e,n)=>n===t.length-1?e.pathname:e.pathnameBase)}function Ve(e,t,n,r=!1){let i;typeof e==`string`?i=se(e):(i={...e},S(!i.pathname||!i.pathname.includes(`?`),Re(`?`,`pathname`,`search`,i)),S(!i.pathname||!i.pathname.includes(`#`),Re(`#`,`pathname`,`hash`,i)),S(!i.search||!i.search.includes(`#`),Re(`#`,`search`,`hash`,i)));let a=e===``||i.pathname===``,o=a?`/`:i.pathname,s;if(o==null)s=n;else{let e=t.length-1;if(!r&&o.startsWith(`..`)){let t=o.split(`/`);for(;t[0]===`..`;)t.shift(),--e;i.pathname=t.join(`/`)}s=e>=0?t[e]:`/`}let c=Ie(i,s),l=o&&o!==`/`&&o.endsWith(`/`),u=(a||o===`.`)&&n.endsWith(`/`);return!c.pathname.endsWith(`/`)&&(l||u)&&(c.pathname+=`/`),c}var He=e=>e.replace(/[\\/]{2,}/g,`/`),Ue=e=>He(e.join(`/`));function We(e,t=0){let n=e.length;for(;n>t&&e.charCodeAt(n-1)===47;)n--;return n===e.length?e:e.slice(0,n)}var Ge=e=>We(e).replace(/^\/*/,`/`),Ke=e=>!e||e===`?`?``:e.startsWith(`?`)?e:`?`+e,qe=e=>!e||e===`#`?``:e.startsWith(`#`)?e:`#`+e,Je=class{constructor(e,t,n,r=!1){this.status=e,this.statusText=t||``,this.internal=r,n instanceof Error?(this.data=n.toString(),this.error=n):this.data=n}};function Ye(e){return e!=null&&typeof e.status==`number`&&typeof e.statusText==`string`&&typeof e.internal==`boolean`&&`data`in e}function Xe(e){return Ue(e.map(e=>e.route.path).filter(Boolean))||`/`}var Ze=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;function Qe(e,t){let n=e;if(typeof n!=`string`||!y.test(n))return{absoluteURL:void 0,isExternal:!1,to:n};let r=n,i=!1;if(Ze)try{let e=new URL(window.location.href),r=b.test(n)?new URL(x(n,e.protocol)):new URL(n),a=Fe(r.pathname,t);r.origin===e.origin&&a!=null?n=a+r.search+r.hash:i=!0}catch{re(!1,`<Link to="${n}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:r,isExternal:i,to:n}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);var $e=[`POST`,`PUT`,`PATCH`,`DELETE`];new Set($e);var et=[`GET`,...$e];new Set(et);var tt=[`about:`,`blob:`,`chrome:`,`chrome-untrusted:`,`content:`,`data:`,`devtools:`,`file:`,`filesystem:`,`javascript:`];function nt(e){try{return tt.includes(new URL(e).protocol)}catch{return!1}}var rt=_.createContext(null);rt.displayName=`DataRouter`;var it=_.createContext(null);it.displayName=`DataRouterState`;var at=_.createContext(!1);function ot(){return _.useContext(at)}var st=_.createContext({isTransitioning:!1});st.displayName=`ViewTransition`;var ct=_.createContext(new Map);ct.displayName=`Fetchers`;var lt=_.createContext(null);lt.displayName=`Await`;var ut=_.createContext(null);ut.displayName=`Navigation`;var dt=_.createContext(null);dt.displayName=`Location`;var ft=_.createContext({outlet:null,matches:[],isDataRoute:!1});ft.displayName=`Route`;var pt=_.createContext(null);pt.displayName=`RouteError`;var mt=`REACT_ROUTER_ERROR`,ht=`REDIRECT`,gt=`ROUTE_ERROR_RESPONSE`;function _t(e){if(e.startsWith(`${mt}:${ht}:{`))try{let t=JSON.parse(e.slice(28));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`&&typeof t.location==`string`&&typeof t.reloadDocument==`boolean`&&typeof t.replace==`boolean`)return t}catch{}}function vt(e){if(e.startsWith(`${mt}:${gt}:{`))try{let t=JSON.parse(e.slice(40));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`)return new Je(t.status,t.statusText,t.data)}catch{}}function yt(e,{relative:t}={}){S(bt(),`useHref() may be used only in the context of a <Router> component.`);let{basename:n,navigator:r}=_.useContext(ut),{hash:i,pathname:a,search:o}=Dt(e,{relative:t}),s=a;return n!==`/`&&(s=a===`/`?n:Ue([n,a])),r.createHref({pathname:s,search:o,hash:i})}function bt(){return _.useContext(dt)!=null}function xt(){return S(bt(),`useLocation() may be used only in the context of a <Router> component.`),_.useContext(dt).location}var St=`You should call navigate() in a React.useEffect(), not when your component is first rendered.`;function Ct(e){_.useContext(ut).static||_.useLayoutEffect(e)}function wt(){let{isDataRoute:e}=_.useContext(ft);return e?Wt():Tt()}function Tt(){S(bt(),`useNavigate() may be used only in the context of a <Router> component.`);let e=_.useContext(rt),{basename:t,navigator:n}=_.useContext(ut),{matches:r}=_.useContext(ft),{pathname:i}=xt(),a=JSON.stringify(Be(r)),o=_.useRef(!1);return Ct(()=>{o.current=!0}),_.useCallback((r,s={})=>{if(re(o.current,St),!o.current)return;if(typeof r==`number`){n.go(r);return}let c=Ve(r,JSON.parse(a),i,s.relative===`path`);e==null&&t!==`/`&&(c.pathname=c.pathname===`/`?t:Ue([t,c.pathname])),he(typeof r==`string`?r:oe(r),n.createHref(c),de(n),`reject`),(s.replace?n.replace:n.push)(c,s.state,s)},[t,n,a,i,e])}_.createContext(null);function Et(){let{matches:e}=_.useContext(ft);return e[e.length-1]?.params??{}}function Dt(e,{relative:t}={}){let{matches:n}=_.useContext(ft),{pathname:r}=xt(),i=JSON.stringify(Be(n));return _.useMemo(()=>Ve(e,JSON.parse(i),r,t===`path`),[e,i,r,t])}function Ot(e,t){return kt(e,t)}function kt(e,t,n){S(bt(),`useRoutes() may be used only in the context of a <Router> component.`);let{navigator:r}=_.useContext(ut),{matches:i}=_.useContext(ft),a=i[i.length-1],o=a?a.params:{},s=a?a.pathname:`/`,c=a?a.pathnameBase:`/`,l=a&&a.route;{let e=l&&l.path||``;Kt(s,!l||e.endsWith(`*`)||e.endsWith(`*?`),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${s}" (under <Route path="${e}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${e}"> to <Route path="${e===`/`?`*`:`${e}/*`}">.`)}let u=xt(),d;if(t){let e=typeof t==`string`?se(t):t;S(c===`/`||e.pathname?.startsWith(c),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${c}" but pathname "${e.pathname}" was given in the \`location\` prop.`),d=e}else d=u;let f=d.pathname||`/`,p=f;if(c!==`/`){let e=c.replace(/^\//,``).split(`/`);p=`/`+f.replace(/^\//,``).split(`/`).slice(e.length).join(`/`)}let m=n&&n.state.matches.length?n.state.matches.map(e=>Object.assign(e,{route:n.manifest[e.route.id]||e.route})):ge(e,{pathname:p});re(l||m!=null,`No routes matched location "${d.pathname}${d.search}${d.hash}" `),re(m==null||m[m.length-1].route.element!==void 0||m[m.length-1].route.Component!==void 0||m[m.length-1].route.lazy!==void 0,`Matched leaf route at location "${d.pathname}${d.search}${d.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let h=It(m&&m.map(e=>Object.assign({},e,{params:Object.assign({},o,e.params),pathname:Ue([c,r.encodeLocation?r.encodeLocation(e.pathname.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathname]),pathnameBase:e.pathnameBase===`/`?c:Ue([c,r.encodeLocation?r.encodeLocation(e.pathnameBase.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathnameBase])})),i,n);return t&&h?_.createElement(dt.Provider,{value:{location:{pathname:`/`,search:``,hash:``,state:null,key:`default`,mask:void 0,...d},navigationType:`POP`}},h):h}function At(){let e=Ut(),t=Ye(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,r=`rgba(200,200,200, 0.5)`,i={padding:`0.5rem`,backgroundColor:r},a={padding:`2px 4px`,backgroundColor:r},o=null;return console.error(`Error handled by React Router default ErrorBoundary:`,e),o=_.createElement(_.Fragment,null,_.createElement(`p`,null,`💿 Hey developer 👋`),_.createElement(`p`,null,`You can provide a way better UX than this when your app throws errors by providing your own `,_.createElement(`code`,{style:a},`ErrorBoundary`),` or`,` `,_.createElement(`code`,{style:a},`errorElement`),` prop on your route.`)),_.createElement(_.Fragment,null,_.createElement(`h2`,null,`Unexpected Application Error!`),_.createElement(`h3`,{style:{fontStyle:`italic`}},t),n?_.createElement(`pre`,{style:i},n):null,o)}var jt=_.createElement(At,null),Mt=class extends _.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!==`idle`&&e.revalidation===`idle`?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error===void 0?t.error:e.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){this.props.onError?this.props.onError(e,t):console.error(`React Router caught the following error during render`,e)}render(){let e=this.state.error;if(this.context&&typeof e==`object`&&e&&`digest`in e&&typeof e.digest==`string`){let t=vt(e.digest);t&&(e=t)}let t=e===void 0?this.props.children:_.createElement(ft.Provider,{value:this.props.routeContext},_.createElement(pt.Provider,{value:e,children:this.props.component}));return this.context?_.createElement(Pt,{error:e},t):t}};Mt.contextType=at;var Nt=new WeakMap;function Pt({children:e,error:t}){let{basename:n,navigator:r}=_.useContext(ut);if(typeof t==`object`&&t&&`digest`in t&&typeof t.digest==`string`){let e=_t(t.digest);if(e){let i=Nt.get(t);if(i)throw i;let a=Qe(e.location,n),o=a.absoluteURL||a.to;if(he(e.location,o,de(r),`allow-explicit`),nt(o))throw Error(`Invalid redirect location`);if(Ze&&!Nt.get(t)){if(a.isExternal||e.reloadDocument)window.location.href=o;else{let n=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(a.to,{replace:e.replace}));throw Nt.set(t,n),n}}return _.createElement(`meta`,{httpEquiv:`refresh`,content:`0;url=${o}`})}}return e}function Ft({routeContext:e,match:t,children:n}){let r=_.useContext(rt);return r&&r.static&&r.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=t.route.id),_.createElement(ft.Provider,{value:e},n)}function It(e,t=[],n){let r=n?.state;if(e==null){if(!r)return null;if(r.errors)e=r.matches;else if(t.length===0&&!r.initialized&&r.matches.length>0)e=r.matches;else return null}let i=e,a=r?.errors;if(a!=null){let e=i.findIndex(e=>e.route.id&&a?.[e.route.id]!==void 0);S(e>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(a).join(`,`)}`),i=i.slice(0,Math.min(i.length,e+1))}let o=!1,s=-1;if(n&&r){o=r.renderFallback;for(let e=0;e<i.length;e++){let t=i[e];if((t.route.HydrateFallback||t.route.hydrateFallbackElement)&&(s=e),t.route.id){let{loaderData:e,errors:a}=r,c=t.route.loader&&!e.hasOwnProperty(t.route.id)&&(!a||a[t.route.id]===void 0);if(t.route.lazy||c){n.isStatic&&(o=!0),i=s>=0?i.slice(0,s+1):[i[0]];break}}}}let c=n?.onError,l=r&&c?(e,t)=>{c(e,{location:r.location,params:r.matches?.[0]?.params??{},pattern:Xe(r.matches),errorInfo:t})}:void 0;return i.reduceRight((e,n,c)=>{let u,d=!1,f=null,p=null;r&&(u=a&&n.route.id?a[n.route.id]:void 0,f=n.route.errorElement||jt,o&&(s<0&&c===0?(Kt(`route-fallback`,!1,"No `HydrateFallback` element provided to render during initial hydration"),d=!0,p=null):s===c&&(d=!0,p=n.route.hydrateFallbackElement||null)));let m=t.concat(i.slice(0,c+1)),h=()=>{let t;return t=u?f:d?p:n.route.Component?_.createElement(n.route.Component,null):n.route.element?n.route.element:e,_.createElement(Ft,{match:n,routeContext:{outlet:e,matches:m,isDataRoute:r!=null},children:t})};return r&&(n.route.ErrorBoundary||n.route.errorElement||c===0)?_.createElement(Mt,{location:r.location,revalidation:r.revalidation,component:f,error:u,children:h(),routeContext:{outlet:null,matches:m,isDataRoute:!0},onError:l}):h()},null)}function Lt(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Rt(e){let t=_.useContext(rt);return S(t,Lt(e)),t}function zt(e){let t=_.useContext(it);return S(t,Lt(e)),t}function Bt(e){let t=_.useContext(ft);return S(t,Lt(e)),t}function Vt(e){let t=Bt(e),n=t.matches[t.matches.length-1];return S(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}function Ht(){return Vt(`useRouteId`)}function Ut(){let e=_.useContext(pt),t=zt(`useRouteError`),n=Vt(`useRouteError`);return e===void 0?t.errors?.[n]:e}function Wt(){let{router:e}=Rt(`useNavigate`),t=Vt(`useNavigate`),n=_.useRef(!1);return Ct(()=>{n.current=!0}),_.useCallback(async(r,i={})=>{re(n.current,St),n.current&&(typeof r==`number`?await e.navigate(r):await e.navigate(r,{fromRouteId:t,...i}))},[e,t])}var Gt={};function Kt(e,t,n){!t&&!Gt[e]&&(Gt[e]=!0,re(!1,n))}_.memo(qt);function qt({routes:e,manifest:t,future:n,state:r,isStatic:i,onError:a}){return kt(e,void 0,{manifest:t,state:r,isStatic:i,onError:a,future:n})}function Jt({to:e,replace:t,state:n,relative:r}){S(bt(),`<Navigate> may be used only in the context of a <Router> component.`);let{static:i,navigator:a}=_.useContext(ut);re(!i,`<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.`);let{matches:o}=_.useContext(ft),{pathname:s}=xt(),c=wt(),l=Ve(e,Be(o),s,r===`path`);he(typeof e==`string`?e:oe(e),a.createHref(l),de(a),`reject`);let u=JSON.stringify(l);return _.useEffect(()=>{c(JSON.parse(u),{replace:t,state:n,relative:r})},[c,u,r,t,n]),null}function Yt(e){S(!1,`A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.`)}function Xt({basename:e=`/`,children:t=null,location:n,navigationType:r=`POP`,navigator:i,static:a=!1,useTransitions:o}){S(!bt(),`You cannot render a <Router> inside another <Router>. You should never have more than one in your app.`);let s=e.replace(/^\/*/,`/`),c=_.useMemo(()=>({basename:s,navigator:i,static:a,useTransitions:o,future:{}}),[s,i,a,o]);typeof n==`string`&&(n=se(n));let{pathname:l=`/`,search:u=``,hash:d=``,state:f=null,key:p=`default`,mask:m}=n,h=_.useMemo(()=>{let e=Fe(l,s);return e==null?null:{location:{pathname:e,search:u,hash:d,state:f,key:p,mask:m},navigationType:r}},[s,l,u,d,f,p,r,m]);return re(h!=null,`<Router basename="${s}"> is not able to match the URL "${l}${u}${d}" because it does not start with the basename, so the <Router> won't render anything.`),h==null?null:_.createElement(ut.Provider,{value:c},_.createElement(dt.Provider,{children:t,value:h}))}function Zt({children:e,location:t}){return Ot(Qt(e),t)}_.Component;function Qt(e,t=[]){let n=[];return _.Children.forEach(e,(e,r)=>{if(!_.isValidElement(e))return;let i=[...t,r];if(e.type===_.Fragment){n.push.apply(n,Qt(e.props.children,i));return}S(e.type===Yt,`[${typeof e.type==`string`?e.type:e.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),S(!e.props.index||!e.props.children,`An index route cannot have child routes.`);let a={id:e.props.id||i.join(`-`),caseSensitive:e.props.caseSensitive,element:e.props.element,Component:e.props.Component,index:e.props.index,path:e.props.path,middleware:e.props.middleware,loader:e.props.loader,action:e.props.action,hydrateFallbackElement:e.props.hydrateFallbackElement,HydrateFallback:e.props.HydrateFallback,errorElement:e.props.errorElement,ErrorBoundary:e.props.ErrorBoundary,hasErrorBoundary:e.props.hasErrorBoundary===!0||e.props.ErrorBoundary!=null||e.props.errorElement!=null,shouldRevalidate:e.props.shouldRevalidate,handle:e.props.handle,lazy:e.props.lazy};e.props.children&&(a.children=Qt(e.props.children,i)),n.push(a)}),n}var $t=`get`,en=`application/x-www-form-urlencoded`;function tn(e){return typeof HTMLElement<`u`&&e instanceof HTMLElement}function nn(e){return tn(e)&&e.tagName.toLowerCase()===`button`}function rn(e){return tn(e)&&e.tagName.toLowerCase()===`form`}function an(e){return tn(e)&&e.tagName.toLowerCase()===`input`}function E(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function on(e,t){return e.button===0&&(!t||t===`_self`)&&!E(e)}var sn=null;function cn(){if(sn===null)try{new FormData(document.createElement(`form`),0),sn=!1}catch{sn=!0}return sn}var ln=new Set([`application/x-www-form-urlencoded`,`multipart/form-data`,`text/plain`]);function un(e){return e!=null&&!ln.has(e)?(re(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${en}"`),null):e}function dn(e,t){let n,r,i,a,o;if(rn(e)){let o=e.getAttribute(`action`);r=o?Fe(o,t):null,n=e.getAttribute(`method`)||$t,i=un(e.getAttribute(`enctype`))||en,a=new FormData(e)}else if(nn(e)||an(e)&&(e.type===`submit`||e.type===`image`)){let o=e.form;if(o==null)throw Error(`Cannot submit a <button> or <input type="submit"> without a <form>`);let s=e.getAttribute(`formaction`)||o.getAttribute(`action`);if(r=s?Fe(s,t):null,n=e.getAttribute(`formmethod`)||o.getAttribute(`method`)||$t,i=un(e.getAttribute(`formenctype`))||un(o.getAttribute(`enctype`))||en,a=new FormData(o,e),!cn()){let{name:t,type:n,value:r}=e;if(n===`image`){let e=t?`${t}.`:``;a.append(`${e}x`,`0`),a.append(`${e}y`,`0`)}else t&&a.append(t,r)}}else if(tn(e))throw Error(`Cannot submit element that is not <form>, <button>, or <input type="submit|image">`);else n=$t,r=null,i=en,o=e;return a&&i===`text/plain`&&(o=a,a=void 0),{action:r,method:n.toLowerCase(),encType:i,formData:a,body:o}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);function fn(e,t){if(e===!1||e==null)throw Error(t)}function pn(e,t,n,r){let i=typeof e==`string`?new URL(e,typeof window>`u`?`server://singlefetch/`:window.location.origin):e;return i.pathname=n?i.pathname.endsWith(`/`)?`${i.pathname}_.${r}`:`${i.pathname}.${r}`:i.pathname===`/`?`_root.${r}`:t&&Fe(i.pathname,t)===`/`?`${We(t)}/_root.${r}`:`${We(i.pathname)}.${r}`,i}async function mn(e,t){if(e.id in t)return t[e.id];try{let n=await import(e.module);return t[e.id]=n,n}catch(t){return console.error(`Error loading route module \`${e.module}\`, reloading page...`),console.error(t),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function hn(e){return e!=null&&typeof e.page==`string`}function gn(e){return e==null?!1:e.href==null?e.rel===`preload`&&typeof e.imageSrcSet==`string`&&typeof e.imageSizes==`string`:typeof e.rel==`string`&&typeof e.href==`string`}async function _n(e,t,n){return Sn((await Promise.all(e.map(async e=>{let r=t.routes[e.route.id];if(r){let e=await mn(r,n);return e.links?e.links():[]}return[]}))).flat(1).filter(gn).filter(e=>e.rel===`stylesheet`||e.rel===`preload`).map(e=>e.rel===`stylesheet`?{...e,rel:`prefetch`,as:`style`}:{...e,rel:`prefetch`}))}function vn(e,t,n,r,i,a){let o=(e,t)=>!n[t]||e.route.id!==n[t].route.id,s=(e,t)=>n[t].pathname!==e.pathname||n[t].route.path?.endsWith(`*`)&&n[t].params[`*`]!==e.params[`*`];return a===`assets`?t.filter((e,t)=>o(e,t)||s(e,t)):a===`data`?t.filter((t,a)=>{let c=r.routes[t.route.id];if(!c||!c.hasLoader)return!1;if(o(t,a)||s(t,a))return!0;if(t.route.shouldRevalidate){let r=t.route.shouldRevalidate({currentUrl:new URL(i.pathname+i.search+i.hash,window.origin),currentParams:n[0]?.params||{},nextUrl:new URL(e,window.origin),nextParams:t.params,defaultShouldRevalidate:!0});if(typeof r==`boolean`)return r}return!0}):[]}function yn(e,t,{includeHydrateFallback:n}={}){return bn(e.map(e=>{let r=t.routes[e.route.id];if(!r)return[];let i=[r.module];return r.clientActionModule&&(i=i.concat(r.clientActionModule)),r.clientLoaderModule&&(i=i.concat(r.clientLoaderModule)),n&&r.hydrateFallbackModule&&(i=i.concat(r.hydrateFallbackModule)),r.imports&&(i=i.concat(r.imports)),i}).flat(1))}function bn(e){return[...new Set(e)]}function xn(e){let t={},n=Object.keys(e).sort();for(let r of n)t[r]=e[r];return t}function Sn(e,t){let n=new Set,r=new Set(t);return e.reduce((e,i)=>{if(t&&!hn(i)&&i.as===`script`&&i.href&&r.has(i.href))return e;let a=JSON.stringify(xn(i));return n.has(a)||(n.add(a),e.push({key:a,link:i})),e},[])}function Cn(){let e=_.useContext(rt);return fn(e,`You must render this element inside a <DataRouterContext.Provider> element`),e}function wn(){let e=_.useContext(it);return fn(e,`You must render this element inside a <DataRouterStateContext.Provider> element`),e}var Tn=_.createContext(void 0);Tn.displayName=`FrameworkContext`;function En(){let e=_.useContext(Tn);return fn(e,`You must render this element inside a <HydratedRouter> element`),e}function Dn(e,t){let n=_.useContext(Tn),[r,i]=_.useState(!1),[a,o]=_.useState(!1),{onFocus:s,onBlur:c,onMouseEnter:l,onMouseLeave:u,onTouchStart:d}=t,f=_.useRef(null);_.useEffect(()=>{if(e===`render`&&o(!0),e===`viewport`){let e=new IntersectionObserver(e=>{e.forEach(e=>{o(e.isIntersecting)})},{threshold:.5});return f.current&&e.observe(f.current),()=>{e.disconnect()}}},[e]),_.useEffect(()=>{if(r){let e=setTimeout(()=>{o(!0)},100);return()=>{clearTimeout(e)}}},[r]);let p=()=>{i(!0)},m=()=>{i(!1),o(!1)};return n?e===`intent`?[a,f,{onFocus:On(s,p),onBlur:On(c,m),onMouseEnter:On(l,p),onMouseLeave:On(u,m),onTouchStart:On(d,p)}]:[a,f,{}]:[!1,f,{}]}function On(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function kn({page:e,...t}){let n=ot(),{nonce:r}=En(),{router:i}=Cn(),a=_.useMemo(()=>ge(i.routes,e,i.basename),[i.routes,e,i.basename]);return a?(t.nonce==null&&r&&(t={...t,nonce:r}),n?_.createElement(jn,{page:e,matches:a,...t}):_.createElement(Mn,{page:e,matches:a,...t})):null}function An(e){let{manifest:t,routeModules:n}=En(),[r,i]=_.useState([]);return _.useEffect(()=>{let r=!1;return _n(e,t,n).then(e=>{r||i(e)}),()=>{r=!0}},[e,t,n]),r}function jn({page:e,matches:t,...n}){let r=xt(),{future:i}=En(),{basename:a}=Cn(),o=_.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=pn(e,a,i.v8_trailingSlashAwareDataRequests,`rsc`),o=!1,s=[];for(let e of t)typeof e.route.shouldRevalidate==`function`?o=!0:s.push(e.route.id);return o&&s.length>0&&n.searchParams.set(`_routes`,s.join(`,`)),[n.pathname+n.search]},[a,i.v8_trailingSlashAwareDataRequests,e,r,t]);return _.createElement(_.Fragment,null,o.map(e=>_.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})))}function Mn({page:e,matches:t,...n}){let r=xt(),{future:i,manifest:a,routeModules:o}=En(),{basename:s}=Cn(),{loaderData:c,matches:l}=wn(),u=_.useMemo(()=>vn(e,t,l,a,r,`data`),[e,t,l,a,r]),d=_.useMemo(()=>vn(e,t,l,a,r,`assets`),[e,t,l,a,r]),f=_.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=new Set,l=!1;if(t.forEach(e=>{let t=a.routes[e.route.id];t&&t.hasLoader&&(!u.some(t=>t.route.id===e.route.id)&&e.route.id in c&&o[e.route.id]?.shouldRevalidate||t.hasClientLoader?l=!0:n.add(e.route.id))}),n.size===0)return[];let d=pn(e,s,i.v8_trailingSlashAwareDataRequests,`data`);return l&&n.size>0&&d.searchParams.set(`_routes`,t.filter(e=>n.has(e.route.id)).map(e=>e.route.id).join(`,`)),[d.pathname+d.search]},[s,i.v8_trailingSlashAwareDataRequests,c,r,a,u,t,e,o]),p=_.useMemo(()=>yn(d,a),[d,a]),m=An(d);return _.createElement(_.Fragment,null,f.map(e=>_.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})),p.map(e=>_.createElement(`link`,{key:e,rel:`modulepreload`,href:e,...n})),m.map(({key:e,link:t})=>_.createElement(`link`,{key:e,nonce:n.nonce,...t,crossOrigin:t.crossOrigin??n.crossOrigin})))}function Nn(...e){return t=>{e.forEach(e=>{typeof e==`function`?e(t):e!=null&&(e.current=t)})}}_.Component;var Pn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;try{Pn&&(window.__reactRouterVersion=`7.18.7`)}catch{}function Fn({basename:e,children:t,useTransitions:n,window:r}){let i=_.useRef();i.current??=ne({window:r,v5Compat:!0});let a=i.current,[o,s]=_.useState({action:a.action,location:a.location}),c=_.useCallback(e=>{n===!1?s(e):_.startTransition(()=>s(e))},[n]);return _.useLayoutEffect(()=>a.listen(c),[a,c]),_.createElement(Xt,{basename:e,children:t,location:o.location,navigationType:o.action,navigator:a,useTransitions:n})}var D=_.forwardRef(function({onClick:e,discover:t=`render`,prefetch:n=`none`,relative:r,reloadDocument:i,replace:a,mask:o,state:s,target:c,to:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m){let{basename:h,navigator:g,useTransitions:v}=_.useContext(ut),b=typeof l==`string`&&y.test(l),x=Qe(l,h);l=x.to;let ee=yt(l,{relative:r}),te=xt(),ne=null;if(o){let e=Ve(o,[],te.mask?te.mask.pathname:`/`,!0);h!==`/`&&(e.pathname=e.pathname===`/`?h:Ue([h,e.pathname])),ne=g.createHref(e)}let[S,re,C]=Dn(n,p),ie=Bn(l,{replace:a,mask:o,state:s,target:c,preventScrollReset:u,relative:r,viewTransition:d,defaultShouldRevalidate:f,useTransitions:v});function ae(t){e&&e(t),t.defaultPrevented||ie(t)}let oe=!(x.isExternal||i),se=(oe?ne:void 0)||x.absoluteURL||ee;me(se);let ce=_.createElement(`a`,{...p,...C,href:se,onClick:oe?ae:e,ref:Nn(m,re),target:c,"data-discover":!b&&t===`render`?`true`:void 0});return S&&!b?_.createElement(_.Fragment,null,ce,_.createElement(kn,{page:ee})):ce});D.displayName=`Link`;var In=_.forwardRef(function({"aria-current":e=`page`,caseSensitive:t=!1,className:n=``,end:r=!1,style:i,to:a,viewTransition:o,children:s,...c},l){let u=Dt(a,{relative:c.relative}),d=xt(),f=_.useContext(it),{navigator:p,basename:m}=_.useContext(ut),h=f!=null&&Gn(u)&&o===!0,g=p.encodeLocation?p.encodeLocation(u).pathname:u.pathname,v=d.pathname,y=f&&f.navigation&&f.navigation.location?f.navigation.location.pathname:null;t||(v=v.toLowerCase(),y=y?y.toLowerCase():null,g=g.toLowerCase()),y&&m&&(y=Fe(y,m)||y);let b=g!==`/`&&g.endsWith(`/`)?g.length-1:g.length,x=v===g||!r&&v.startsWith(g)&&v.charAt(b)===`/`,ee=y!=null&&(y===g||!r&&y.startsWith(g)&&y.charAt(g.length)===`/`),te={isActive:x,isPending:ee,isTransitioning:h},ne=x?e:void 0,S;S=typeof n==`function`?n(te):[n,x?`active`:null,ee?`pending`:null,h?`transitioning`:null].filter(Boolean).join(` `);let re=typeof i==`function`?i(te):i;return _.createElement(D,{...c,"aria-current":ne,className:S,ref:l,style:re,to:a,viewTransition:o},typeof s==`function`?s(te):s)});In.displayName=`NavLink`;var Ln=_.forwardRef(({discover:e=`render`,fetcherKey:t,navigate:n,reloadDocument:r,replace:i,state:a,method:o=$t,action:s,onSubmit:c,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m)=>{let{useTransitions:h}=_.useContext(ut),g=Un(),v=Wn(s,{relative:l}),b=o.toLowerCase()===`get`?`get`:`post`,x=typeof s==`string`&&y.test(s);return _.createElement(`form`,{ref:m,method:b,action:v,onSubmit:r?c:e=>{if(c&&c(e),e.defaultPrevented)return;e.preventDefault();let r=e.nativeEvent.submitter,s=r?.getAttribute(`formmethod`)||o,p=()=>g(r||e.currentTarget,{fetcherKey:t,method:s,navigate:n,replace:i,state:a,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f});h&&n!==!1?_.startTransition(()=>p()):p()},...p,"data-discover":!x&&e===`render`?`true`:void 0})});Ln.displayName=`Form`;function Rn(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function zn(e){let t=_.useContext(rt);return S(t,Rn(e)),t}function Bn(e,{target:t,replace:n,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c,useTransitions:l}={}){let u=wt(),d=xt(),f=Dt(e,{relative:o});return _.useCallback(p=>{if(on(p,t)){p.preventDefault();let t=n===void 0?oe(d)===oe(f):n,m=()=>u(e,{replace:t,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c});l?_.startTransition(()=>m()):m()}},[d,u,f,n,r,i,t,e,a,o,s,c,l])}var Vn=0,Hn=()=>`__${String(++Vn)}__`;function Un(){let{router:e}=zn(`useSubmit`),{basename:t}=_.useContext(ut),n=Ht(),r=e.fetch,i=e.navigate;return _.useCallback(async(e,a={})=>{let{action:o,method:s,encType:c,formData:l,body:u}=dn(e,t);if(a.navigate===!1){let e=a.fetcherKey||Hn();await r(e,n,a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,flushSync:a.flushSync})}else await i(a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,replace:a.replace,state:a.state,fromRouteId:n,flushSync:a.flushSync,viewTransition:a.viewTransition})},[r,i,t,n])}function Wn(e,{relative:t}={}){let{basename:n}=_.useContext(ut),r=_.useContext(ft);S(r,`useFormAction must be used inside a RouteContext`);let[i]=r.matches.slice(-1),a={...Dt(e||`.`,{relative:t})},o=xt();if(e==null){a.search=o.search;let e=new URLSearchParams(a.search),t=e.getAll(`index`);if(t.some(e=>e===``)){e.delete(`index`),t.filter(e=>e).forEach(t=>e.append(`index`,t));let n=e.toString();a.search=n?`?${n}`:``}}(!e||e===`.`)&&i.route.index&&(a.search=a.search?a.search.replace(/^\?/,`?index&`):`?index`),n!==`/`&&(a.pathname=a.pathname===`/`?n:Ue([n,a.pathname]));let s=oe(a);return me(s),s}function Gn(e,{relative:t}={}){let n=_.useContext(st);S(n!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:r}=zn(`useViewTransitionState`),i=Dt(e,{relative:t});if(!n.isTransitioning)return!1;let a=Fe(n.currentLocation.pathname,r)||n.currentLocation.pathname,o=Fe(n.nextLocation.pathname,r)||n.nextLocation.pathname;return je(i.pathname,o)!=null||je(i.pathname,a)!=null}var Kn=`Static public-data research prototype · No operational action`,qn=`Uses synthetic incident context, frozen verifier records, and checked public CTI excerpts. No live graph, private telemetry, operational system, or automated action is connected.`,Jn=`Frozen evidence records · Synthetic operational context · Human review only`,Yn=`Scenarios`,Xn=`Research tools`,Zn=`Registered claim catalogue`,Qn=`Reset demo clears the local review, your exploration, and the tour position. Frozen evidence records stay unchanged.`,$n=[{origin:`FROZEN_VERIFIER`,text:`A recorded output from a completed verifier execution. It is not a live graph result and it does not establish objective truth.`},{origin:`JUSTIFICATION_PROFILE`,text:`Categorical limits on evidence, source scope, time, and conflict for a governed assertion.`},{origin:`PUBLIC_SOURCE`,text:`A checked excerpt from a public cyber threat intelligence source.`},{origin:`REGISTERED_EXACT_TEMPLATE`,text:`A claim stored in the exact-template registry.`},{origin:`BENCHMARK_GOLD`,text:`Gold metadata kept for audit comparison. It is not the practitioner verdict.`},{origin:`ILLUSTRATIVE_UI`,text:`Interface copy written for this demonstrator. Synthetic scenario and Curated mapping are presentation types of this origin, not separate origins.`},{origin:`HUMAN_INPUT`,text:`A person’s judgement. It does not change the verifier record.`},{origin:`CONCEPTUAL_FUTURE`,text:`A planned function. This prototype does not perform it.`}],er=e=>{let t,n=new Set,r=(e,r)=>{let i=typeof e==`function`?e(t):e;if(!Object.is(i,t)){let e=t;t=r??(typeof i!=`object`||!i)?i:Object.assign({},t,i),n.forEach(n=>n(t,e))}},i=()=>t,a={setState:r,getState:i,getInitialState:()=>o,subscribe:e=>(n.add(e),()=>n.delete(e))},o=t=e(r,i,a);return a},tr=(e=>e?er(e):er),nr=e=>e;function rr(e,t=nr){let n=_.useSyncExternalStore(e.subscribe,_.useCallback(()=>t(e.getState()),[e,t]),()=>t(e.getInitialState()));return _.useDebugValue(n),n}var ir=`Formative reviewer judgment. This does not alter the verifier, graph, benchmark, assertion lifecycle, or operational system.`,ar=`Reviewer input is kept only in the current browser session and is cleared on refresh.`,or=`The human judgment concerns the intended use of the available justification. It does not replace or rewrite the technical verdict.`,sr=`Technical evidence review ends here`,cr=`The recorded results and the qualified wording from steps 1 and 2 stay as recorded. Nothing in this step changes them.`,lr=`Human use judgment begins here`,ur=`This prototype does not establish organisation-specific context or authorise automated action. Select a non-executing review decision or escalate for further governance.`,dr=`This reliance decision is unavailable when reviewing an automated-action proposal. None of the available decisions authorises automated execution.`,fr=`Local review recorded`,pr=`Review summary ready`,mr=`Human judgment recorded for this browser session`,hr=`No operational action was executed`,gr=`Automated action authorised: No`,_r=`Production action: None`,vr=`Review recorded locally at`,yr=`No local review has been recorded in this browser session.`,br=`Do not enter confidential, personal, or organisation-sensitive information.`,xr=`Illustrative presentation guidance`,Sr={containment:`This intended use may affect service availability. Public CTI does not establish asset exposure, service dependency, rollback feasibility, or operational authority.`,customer:`External communication should preserve source scope, unresolved attribution, and organisational approval requirements.`,attribution:`Public attribution requires stronger and independently reviewed identity evidence than the current source-scoped and unresolved record provides.`},Cr=[`qualified-lead`,`limitation`],wr=`What evidence, dependency, uncertainty, or operational consequence most influenced this decision?`,Tr=`NONE`,Er=`The external feedback form has not yet been configured.`,Dr=`Prototype feedback is separate from the local review summary.`,Or=`The form opens in a new tab. This studio does not send the local review and appends no query parameters.`;function kr(e=void 0){let t=e?.trim();if(!t)return null;try{let e=new URL(t);return e.protocol!==`https:`&&e.protocol!==`http:`?null:t}catch{return null}}var Ar=`cti-evidence-studio-review-SIM-2026-014.json`,jr=[{id:`hunting`,label:`Exploratory threat hunting`,explanation:`Use the assessment as a qualified lead to guide further investigation.`},{id:`note`,label:`Internal incident note`,explanation:`Record supported and unresolved components for internal technical review.`},{id:`briefing`,label:`Executive briefing`,explanation:`Summarise the assessment for decision-makers with explicit limitations.`},{id:`customer`,label:`Customer communication`,explanation:`Communicate externally with careful evidence qualification and consequence awareness.`},{id:`attribution`,label:`Review a public-attribution statement`,exportLabel:`Public attribution`,explanation:`Review a public actor-attribution statement, which requires a high evidentiary threshold.`},{id:`escalation`,label:`Incident escalation`,explanation:`Escalate the case for additional investigation or senior review.`},{id:`containment`,label:`Review a containment recommendation`,exportLabel:`Containment recommendation`,explanation:`Review a recommended operational action that may affect systems or services.`},{id:`automated`,label:`Review an automated-action proposal`,exportLabel:`Automated defensive action`,explanation:`Review a proposal to let a system act without a contemporaneous human decision.`}],Mr=[{id:`qualified-lead`,label:`Use supported components as a qualified lead`,explanation:`Follow the supported parts as a lead for further investigation.`},{id:`limitation`,label:`Use with an explicit limitation`,explanation:`Use the assessment only together with the stated limitation.`},{id:`telemetry`,label:`Seek local telemetry`,explanation:`Ask for local operational evidence before relying on the assessment.`},{id:`independent-attribution`,label:`Seek independent attribution evidence`,explanation:`Ask for a separate accepted identity assertion before relying on attribution.`},{id:`expert-review`,label:`Escalate for expert review`,explanation:`Send the case to a person with authority to review the unresolved parts.`},{id:`unsupported`,label:`Do not rely on unsupported components`,explanation:`Keep unsupported or unresolved components out of the reliance decision.`},{id:`no-action`,label:`Do not authorise operational action`,explanation:`Record that this review does not authorise isolation, patching, or other action.`}],Nr=[{id:`inventory`,label:`Current asset inventory`},{id:`version`,label:`Deployed software version`},{id:`endpoint`,label:`Local endpoint telemetry`},{id:`email`,label:`Email or message telemetry`},{id:`network`,label:`Network or proxy telemetry`},{id:`authentication`,label:`Authentication activity`},{id:`independent-attribution`,label:`Independent actor-attribution evidence`},{id:`exploitation`,label:`Current exploitation evidence`},{id:`dependencies`,label:`Service dependencies`},{id:`criticality`,label:`Business criticality`},{id:`maintenance`,label:`Change and maintenance constraints`},{id:`authority`,label:`Organisational authority`},{id:`other`,label:`Other evidence`}];function Pr(e){return e.replace(/\s/g,``).length===0?`Enter a review rationale.`:e.replace(/\s/g,``).length<15?`Enter at least 15 characters.`:e.length>1e3?`Use at most 1,000 characters.`:null}function Fr(e,t){return e.find(e=>e.id===t)?.label??``}function Ir(e){let t=jr.find(t=>t.id===e);return t?t.exportLabel??t.label:``}var Lr=()=>({intendedUse:null,reliance:null,missing:[],otherEvidence:``,rationale:``});function Rr(){return tr((e,t)=>({draft:Lr(),recorded:null,focusForm:!1,setIntendedUse:t=>e(e=>({draft:{...e.draft,intendedUse:t,reliance:t===`automated`&&e.draft.reliance!==null&&Cr.includes(e.draft.reliance)?null:e.draft.reliance}})),setReliance:t=>e(e=>({draft:{...e.draft,reliance:t}})),requestFormFocus:()=>e({focusForm:!0}),toggleMissing:t=>e(e=>{let n=e.draft.missing.includes(t);return{draft:{...e.draft,missing:n?e.draft.missing.filter(e=>e!==t):[...e.draft.missing,t],otherEvidence:t===`other`&&n?``:e.draft.otherEvidence}}}),setOtherEvidence:t=>e(e=>({draft:{...e.draft,otherEvidence:t}})),setRationale:t=>e(e=>({draft:{...e.draft,rationale:t}})),record:(n=new Date().toISOString())=>{let r=t().draft;e({recorded:{...r,missing:[...r.missing],recordedAt:n}})},reset:()=>e({draft:Lr(),recorded:null,focusForm:!1})}))}var zr=Rr();function Br(e){return rr(zr,e)}var Vr=`Start the guided tour`,Hr=`Open the review directly`,Ur=`AI proposes. Governed evidence qualifies. The human decides.`,Wr=`A confident cyber assessment is not necessarily a justified one.`,Gr=`AI can combine supported facts, source-specific assessments, unresolved attribution, missing organisational context, and operational recommendations into one fluent paragraph.`,Kr=`Open the assessment`,qr=`About 3 minutes. Use the arrow keys or the Next button. You can leave the tour at any time.`,Jr=`The tour does not lock anything. Phrases, evidence, and navigation stay available.`,Yr=[`Research implemented / frozen`,`PoC implemented`,`Demonstration-only`,`Future integration`,`Not implemented`],Xr=[{id:`problem`,title:`The problem`,short:`Problem`,to:`/`},{id:`assessment`,title:`The AI assessment`,short:`Assessment`,to:`/review/ai-incident`,phrase:null,focus:`paragraph`},{id:`claim`,title:`Open the claim`,short:`Claim`,to:`/review/ai-incident`,phrase:`B`,focus:`panel`},{id:`evidence`,title:`Follow the evidence`,short:`Evidence`,to:`/review/ai-incident`,phrase:`B`,focus:`reach`},{id:`gaps`,title:`Find the gaps`,short:`Gaps`,to:`/review/ai-incident`,phrase:`C`,focus:`reach`},{id:`qualification`,title:`Preserve the qualification`,short:`Qualify`,to:`/review/ai-incident/qualify`},{id:`judgment`,title:`Make the human judgment`,short:`Decide`,to:`/review/ai-incident/decide`},{id:`changed`,title:`What changed`,short:`Changed`,to:`/summary`}];function Zr(e,t){return`Chapter ${e+1}, ${t}`}var Qr=`Finish tour`,$r=[{id:`proposes`,label:`AI proposes`,explanation:`An illustrative assessment is prepared in advance. No live model is called.`,status:`Demonstration-only`},{id:`qualifies`,label:`Governed evidence qualifies`,explanation:`Frozen verifier records qualify each mapped claim and keep source scope attached.`,status:`Research implemented / frozen`},{id:`decides`,label:`The human decides`,explanation:`A person chooses the intended use and records a reliance judgment in this browser.`,status:`PoC implemented`}],ei={problem:[`A fluent paragraph can mix several evidence states that need to be checked separately.`],assessment:[`This paragraph sounds like one conclusion, but it contains several independently checkable claims.`,`Each underline style marks a different evidence state. Select any phrase to look inside.`],claim:[`One source supports the naming relationship. Source scope must be preserved.`],evidence:[`Follow the chain from the phrase to the source. Every step is a recorded link, not an inference.`],gaps:[`The APT28 identity leg remains unresolved, so the compound claim cannot receive full support.`,`Try “exploited” next: no accepted exploitation assertion was selected. That is unresolved, not contradicted.`],qualification:[`Source scope, unresolved limits, and the policy boundary stay visible in the qualified wording.`],judgment:[`Evidence qualification and authority to act are different questions.`,`Pick an intended use to see which phrases matter most for it. The studio never picks the decision for you.`],changed:[`Separate what the review changed in the wording from what the prototype did not do.`]},ti=[{id:`sources`,label:`Public CTI sources`,status:`Research implemented / frozen`,note:`Checked public excerpts are stored in the snapshot. The studio does not collect new sources.`},{id:`assertions`,label:`Governed assertions and provenance`,status:`Research implemented`,note:`Managed assertions and provenance come from the frozen records. The pipeline is not live.`},{id:`verification`,label:`Claim verification`,status:`Research implemented / frozen`,note:`The verifier ran on exact registered templates. Free-text verification is not implemented.`},{id:`justification`,label:`Structured justification`,status:`Research implemented / frozen`,note:`Justification profiles stay categorical. They are not combined into a numeric measure.`},{id:`review`,label:`Use-sensitive human review`,status:`PoC implemented`,note:`Intended use and reliance stay in this browser session and do not change the verifier.`},{id:`practitioner`,label:`Practitioner interface`,status:`PoC implemented`,note:`This studio is the practitioner interface. It reads the frozen snapshot only.`},{id:`illustrative`,label:`Illustrative incident and AI assessment`,status:`Demonstration-only`,note:`Southern Cross Utilities and the AI paragraph are prepared for the demonstration.`},{id:`mapping`,label:`Curated phrase mapping`,status:`Demonstration-only`,note:`A person prepared the association between phrases and registered claims.`},{id:`free-text`,label:`Automatic interpretation of arbitrary AI text`,status:`Future research`,note:`The verifier does not interpret arbitrary wording in this prototype.`},{id:`local-systems`,label:`Local SIEM / XDR / CMDB evidence`,status:`Future integration`,note:`No local operational evidence is connected.`},{id:`automated-action`,label:`Automated operational action`,status:`Not implemented`,note:`The prototype does not isolate, patch, or authorise an automated action.`},{id:`soc`,label:`Existing SOC workflow`,status:`Future integration`,note:`No operational system is connected. A live workflow connector is not implemented.`}],ni=[`Demonstration-only: the illustrative AI paragraph is prepared copy, not a live model.`,`Not implemented: live collection, live models, private telemetry, and operational connectors.`],ri=[`The AI paragraph was separated into reviewable claims.`,`Source scope was preserved.`,`Unresolved attribution was not promoted to fact.`,`Organisational exposure remained unassessed.`,`Action remained under human and policy authority.`],ii=[`No claim was automatically accepted as truth.`,`No local telemetry was accessed.`,`No graph record was changed.`,`No system was isolated or patched.`,`No automated action was authorised.`],ai=`A bounded public-data practitioner evaluation to assess clarity, usefulness, cognitive load, and appropriate reliance.`;function oi(e){return Math.min(Math.max(e,0),Xr.length-1)}var si=tr(e=>({mode:null,chapterIndex:0,setMode:t=>e({mode:t}),setChapter:t=>e({chapterIndex:oi(t)}),startGuided:()=>e({mode:`guided`,chapterIndex:0}),startDirect:()=>e({mode:`direct`}),exit:()=>e({mode:`direct`}),restart:()=>e({mode:`guided`,chapterIndex:0})}));function ci(e){return rr(si,e)}var li=e=>(e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join(`-`).toLowerCase();function ui(e,t,n=[]){if(t==null)throw Error(`[lucide]: iconNode is required when icon name is used`);return{name:li(e),size:24,node:t,...n.length>0?{aliases:n}:{}}}var di=e=>{let t=``,n=!1;for(let r of e)r===`-`||r===`_`||r<=` `?n=t.length>0:(t.length===0?t+=r.toLowerCase():t+=n?r.toUpperCase():r,n=!1);return t},fi=e=>{let t=di(e);return t.charAt(0).toUpperCase()+t.slice(1)},pi=(...e)=>{let t=new Set;for(let n of e)if(typeof n==`string`)for(let e of n.split(/\s+/))e&&t.add(e);return[...t].join(` `)},mi={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`};function hi(e){return e!=null}function gi(e,t={}){let n=t.attributeNames??{},r=e=>n[e]??e,i=e.size??e.width??mi.width,a=e.size??e.height??mi.height,o=e.aliases?.filter(e=>typeof e==`string`&&e.trim()!==``).map(e=>`lucide-${e}`)??[],s=[...e.name?[`lucide-${e.name}`]:[],...o],c=t.className?.split(` `).filter(Boolean)??[],l=t.includeDefaultClasses===!1?pi(...c):pi(`lucide`,...s,...c),u=t.strokeWidth??mi[`stroke-width`];if(t.absoluteStrokeWidth){let n=Number(u)*Number(e.size??e.width??mi.width)/Number(t.size??t.width??mi.width);Number.isFinite(n)&&(u=n)}return[`svg`,{...Object.entries(mi).reduce((e,[t,n])=>(e[r(t)]=n,e),{}),...`color`in t&&t.color&&{[r(`stroke`)]:t.color},...`size`in t&&hi(t.size)&&{[r(`width`)]:t.size,[r(`height`)]:t.size},...`width`in t&&hi(t.width)&&{[r(`width`)]:t.width},...`height`in t&&hi(t.height)&&{[r(`height`)]:t.height},[r(`stroke-width`)]:u,...l&&{[r(`class`)]:l},[r(`viewBox`)]:`0 0 ${i} ${a}`,...t.hasA11yProp===!1?{[r(`aria-hidden`)]:`true`}:{},...`attributes`in t&&t.attributes},e.node.map(e=>{let[n,i,a]=e,o=t.nonScalingStroke?{[r(`vector-effect`)]:`non-scaling-stroke`,...i}:i;return a?[n,o,a]:[n,o]})]}function _i(e,t={}){return gi(e,{...t,attributeNames:{...t.attributeNames,class:`className`,"stroke-width":`strokeWidth`,"stroke-linecap":`strokeLinecap`,"stroke-linejoin":`strokeLinejoin`,"vector-effect":`vectorEffect`}})}var vi=e=>{if(typeof e!=`object`||!e)return!1;for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t)&&(t.startsWith(`aria-`)||t===`role`||t===`title`)&&e[t]!=null)return!0;return!1},yi=(0,_.createContext)({}),bi=()=>(0,_.useContext)(yi),xi=(0,_.forwardRef)(({color:e,size:t,width:n,height:r,strokeWidth:i,absoluteStrokeWidth:a,nonScalingStroke:o,className:s=``,children:c,iconNode:l=[],icon:u={node:l,aliases:[],size:24},...d},f)=>{let{size:p=24,strokeWidth:m=2,absoluteStrokeWidth:h=!1,nonScalingStroke:g=!1,color:v=`currentColor`,className:y=``}=bi()??{},b=vi(d),[x,ee,te=[]]=_i(u,{color:e??v,width:n??t??p,height:r??t??p,strokeWidth:i??m,absoluteStrokeWidth:a??h,nonScalingStroke:o??g,className:pi(y,s),hasA11yProp:b,attributes:d});return(0,_.createElement)(x,{ref:f,...ee},[...te.map(([e,t])=>(0,_.createElement)(e,t)),...Array.isArray(c)?c:[c]])});function O(e,t=[],n=[]){let r=typeof e==`string`?ui(e,t,n):e,i=(0,_.forwardRef)(({className:e,...t},n)=>(0,_.createElement)(xi,{ref:n,icon:r,className:e,...t}));return r.name&&(i.displayName=fi(r.name)),i}var Si={name:`arrow-left`,size:24,node:[[`path`,{d:`m12 19-7-7 7-7`,key:`1l729n`}],[`path`,{d:`M19 12H5`,key:`x3x0zl`}]]};Si.node;var Ci=O(Si),wi={name:`arrow-right`,size:24,node:[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`m12 5 7 7-7 7`,key:`xquz4c`}]]};wi.node;var Ti=O(wi),Ei={name:`arrow-up-right`,size:24,node:[[`path`,{d:`M7 7h10v10`,key:`1tivn9`}],[`path`,{d:`M7 17 17 7`,key:`1vkiza`}]]};Ei.node;var Di=O(Ei),Oi={name:`ban`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M4.929 4.929 19.07 19.071`,key:`196cmz`}]]};Oi.node;var ki=O(Oi),Ai={name:`book-open`,size:24,node:[[`path`,{d:`M12 5v16`,key:`1f6ucr`}],[`path`,{d:`M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z`,key:`1hjely`}]]};Ai.node;var ji=O(Ai),Mi={name:`bot`,size:24,node:[[`path`,{d:`M12 8V4H8`,key:`hb8ula`}],[`rect`,{width:`16`,height:`12`,x:`4`,y:`8`,rx:`2`,key:`enze0r`}],[`path`,{d:`M2 14h2`,key:`vft8re`}],[`path`,{d:`M20 14h2`,key:`4cs60a`}],[`path`,{d:`M15 13v2`,key:`1xurst`}],[`path`,{d:`M9 13v2`,key:`rq6x2g`}]]};Mi.node;var Ni=O(Mi),Pi={name:`briefcase-business`,size:24,node:[[`path`,{d:`M12 12h.01`,key:`1mp3jc`}],[`path`,{d:`M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2`,key:`1ksdt3`}],[`path`,{d:`M22 13a18.15 18.15 0 0 1-20 0`,key:`12hx5q`}],[`rect`,{width:`20`,height:`14`,x:`2`,y:`6`,rx:`2`,key:`i6l2r4`}]]};Pi.node;var Fi=O(Pi),Ii={name:`building-complex`,size:24,node:[[`path`,{d:`M10 12h4`,key:`a56b0p`}],[`path`,{d:`M10 8h4`,key:`1sr2af`}],[`path`,{d:`M14 21v-3a2 2 0 0 0-4 0v3`,key:`1rgiei`}],[`path`,{d:`M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2`,key:`secmi2`}],[`path`,{d:`M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16`,key:`16ra0t`}]],aliases:[`building-2`]};Ii.node;var Li=O(Ii),Ri={name:`check`,size:24,node:[[`path`,{d:`M20 6 9 17l-5-5`,key:`1gmf2c`}]]};Ri.node;var zi=O(Ri),Bi={name:`chevron-down`,size:24,node:[[`path`,{d:`m6 9 6 6 6-6`,key:`qrunsl`}]]};Bi.node;var Vi=O(Bi),Hi={name:`chevron-left`,size:24,node:[[`path`,{d:`m15 18-6-6 6-6`,key:`1wnfg3`}]]};Hi.node;var Ui=O(Hi),Wi={name:`chevron-right`,size:24,node:[[`path`,{d:`m9 18 6-6-6-6`,key:`mthhwq`}]]};Wi.node;var Gi=O(Wi),Ki={name:`circle-check`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`m16 9-5.5 5.5L8 12`,key:`xofnsj`}]],aliases:[`check-circle-2`]};Ki.node;var qi=O(Ki),Ji={name:`circle-question-mark`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5`,key:`1k8m61`}],[`path`,{d:`M12 17h.01`,key:`p32p05`}]],aliases:[`help-circle`,`circle-help`]};Ji.node;var Yi=O(Ji),Xi={name:`circle-user-round`,size:24,node:[[`path`,{d:`M17.925 20.056a6 6 0 0 0-11.851.001`,key:`z69sun`}],[`circle`,{cx:`12`,cy:`11`,r:`4`,key:`1gt34v`}],[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}]],aliases:[`user-circle-2`]};Xi.node;var Zi=O(Xi),Qi={name:`copy`,size:24,node:[[`rect`,{width:`14`,height:`14`,x:`8`,y:`8`,rx:`2`,ry:`2`,key:`17jyea`}],[`path`,{d:`M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2`,key:`zix9uf`}]]};Qi.node;var $i=O(Qi),ea={name:`file-check`,size:24,node:[[`path`,{d:`M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`,key:`1oefj6`}],[`path`,{d:`M14 2v5a1 1 0 0 0 1 1h5`,key:`wfsgrz`}],[`path`,{d:`m9 15 2 2 4-4`,key:`1grp1n`}]]};ea.node;var ta=O(ea),na={name:`file-search`,size:24,node:[[`path`,{d:`M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`,key:`1oefj6`}],[`path`,{d:`M14 2v5a1 1 0 0 0 1 1h5`,key:`wfsgrz`}],[`circle`,{cx:`11.5`,cy:`14.5`,r:`2.5`,key:`1bq0ko`}],[`path`,{d:`M13.3 16.3 15 18`,key:`2quom7`}]]};na.node;var ra=O(na),ia={name:`file-text`,size:24,node:[[`path`,{d:`M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`,key:`1oefj6`}],[`path`,{d:`M14 2v5a1 1 0 0 0 1 1h5`,key:`wfsgrz`}],[`path`,{d:`M10 9H8`,key:`b1mrlr`}],[`path`,{d:`M16 13H8`,key:`t4e002`}],[`path`,{d:`M16 17H8`,key:`z1uh3a`}]]};ia.node;var aa=O(ia),oa={name:`git-compare-arrows`,size:24,node:[[`circle`,{cx:`5`,cy:`6`,r:`3`,key:`1qnov2`}],[`path`,{d:`M12 6h5a2 2 0 0 1 2 2v7`,key:`1yj91y`}],[`path`,{d:`m15 9-3-3 3-3`,key:`1lwv8l`}],[`circle`,{cx:`19`,cy:`18`,r:`3`,key:`1qljk2`}],[`path`,{d:`M12 18H7a2 2 0 0 1-2-2V9`,key:`16sdep`}],[`path`,{d:`m9 15 3 3-3 3`,key:`1m3kbl`}]]};oa.node;var sa=O(oa),ca={name:`hand`,size:24,node:[[`path`,{d:`M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2`,key:`9oxfbm`}],[`path`,{d:`M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2`,key:`xd57qx`}],[`path`,{d:`M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8`,key:`1ej2ej`}],[`path`,{d:`M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15`,key:`1s1gnw`}]]};ca.node;var la=O(ca),ua={name:`link`,size:24,node:[[`path`,{d:`m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13`,key:`ql50fw`}],[`path`,{d:`m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11`,key:`sxqmtf`}],[`path`,{d:`m9 15 6-6`,key:`1ygkhp`}]]};ua.node;var da=O(ua),fa={name:`list-tree`,size:24,node:[[`path`,{d:`M8 5h13`,key:`1pao27`}],[`path`,{d:`M13 12h8`,key:`h98zly`}],[`path`,{d:`M13 19h8`,key:`c3s6r1`}],[`path`,{d:`M3 10a2 2 0 0 0 2 2h3`,key:`1npucw`}],[`path`,{d:`M3 5v12a2 2 0 0 0 2 2h3`,key:`x1gjn2`}]]};fa.node;var pa=O(fa),ma={name:`lock-keyhole`,size:24,node:[[`circle`,{cx:`12`,cy:`16`,r:`1`,key:`1au0dj`}],[`rect`,{x:`3`,y:`10`,width:`18`,height:`12`,rx:`2`,key:`6s8ecr`}],[`path`,{d:`M7 10V7a5 5 0 0 1 10 0v3`,key:`1pqi11`}]]};ma.node;var ha=O(ma),k={name:`lock`,size:24,node:[[`rect`,{width:`18`,height:`11`,x:`3`,y:`11`,rx:`2`,ry:`2`,key:`1w4ew1`}],[`path`,{d:`M7 11V7a5 5 0 0 1 10 0v4`,key:`fwvmzm`}]]};k.node;var ga=O(k),_a={name:`megaphone`,size:24,node:[[`path`,{d:`M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z`,key:`q8bfy3`}],[`path`,{d:`M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14`,key:`1853fq`}],[`path`,{d:`M8 6v8`,key:`15ugcq`}]]};_a.node;var va=O(_a),ya={name:`message-square-text`,size:24,node:[[`path`,{d:`M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z`,key:`18887p`}],[`path`,{d:`M7 11h10`,key:`1twpyw`}],[`path`,{d:`M7 15h6`,key:`d9of3u`}],[`path`,{d:`M7 7h8`,key:`af5zfr`}]]};ya.node;var ba=O(ya),xa={name:`messages-square`,size:24,node:[[`path`,{d:`M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z`,key:`1n2ejm`}],[`path`,{d:`M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1`,key:`1qfcsi`}]]};xa.node;var Sa=O(xa),Ca={name:`mouse-pointer-click`,size:24,node:[[`path`,{d:`M14 4.1 12 6`,key:`ita8i4`}],[`path`,{d:`m5.1 8-2.9-.8`,key:`1go3kf`}],[`path`,{d:`m6 12-1.9 2`,key:`mnht97`}],[`path`,{d:`M7.2 2.2 8 5.1`,key:`1cfko1`}],[`path`,{d:`M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z`,key:`s0h3yz`}]]};Ca.node;var wa=O(Ca),Ta={name:`notebook-pen`,size:24,node:[[`path`,{d:`M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4`,key:`re6nr2`}],[`path`,{d:`M2 6h4`,key:`aawbzj`}],[`path`,{d:`M2 10h4`,key:`l0bgd4`}],[`path`,{d:`M2 14h4`,key:`1gsvsf`}],[`path`,{d:`M2 18h4`,key:`1bu2t1`}],[`path`,{d:`M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z`,key:`pqwjuv`}]]};Ta.node;var Ea=O(Ta),Da={name:`pen-line`,size:24,node:[[`path`,{d:`M13 21h8`,key:`1jsn5i`}],[`path`,{d:`M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z`,key:`1a8usu`}]],aliases:[`edit-3`]};Da.node;var Oa=O(Da),ka={name:`printer`,size:24,node:[[`path`,{d:`M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2`,key:`143wyd`}],[`path`,{d:`M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6`,key:`1itne7`}],[`rect`,{x:`6`,y:`14`,width:`12`,height:`8`,rx:`1`,key:`1ue0tg`}]]};ka.node;var Aa=O(ka),ja={name:`scale`,size:24,node:[[`path`,{d:`M12 3v18`,key:`108xh3`}],[`path`,{d:`m19 8 3 8a5 5 0 0 1-6 0zV7`,key:`zcdpyk`}],[`path`,{d:`M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1`,key:`1yorad`}],[`path`,{d:`m5 8 3 8a5 5 0 0 1-6 0zV7`,key:`eua70x`}],[`path`,{d:`M7 21h10`,key:`1b0cd5`}]]};ja.node;var Ma=O(ja),Na={name:`scan-face`,size:24,node:[[`path`,{d:`M3 7V5a2 2 0 0 1 2-2h2`,key:`aa7l1z`}],[`path`,{d:`M17 3h2a2 2 0 0 1 2 2v2`,key:`4qcy5o`}],[`path`,{d:`M21 17v2a2 2 0 0 1-2 2h-2`,key:`6vwrx8`}],[`path`,{d:`M7 21H5a2 2 0 0 1-2-2v-2`,key:`ioqczr`}],[`path`,{d:`M8 14s1.5 2 4 2 4-2 4-2`,key:`1y1vjs`}],[`path`,{d:`M9 9h.01`,key:`1q5me6`}],[`path`,{d:`M15 9h.01`,key:`x1ddxp`}]]};Na.node;var Pa=O(Na),Fa={name:`scan-search`,size:24,node:[[`path`,{d:`M3 7V5a2 2 0 0 1 2-2h2`,key:`aa7l1z`}],[`path`,{d:`M17 3h2a2 2 0 0 1 2 2v2`,key:`4qcy5o`}],[`path`,{d:`M21 17v2a2 2 0 0 1-2 2h-2`,key:`6vwrx8`}],[`path`,{d:`M7 21H5a2 2 0 0 1-2-2v-2`,key:`ioqczr`}],[`circle`,{cx:`12`,cy:`12`,r:`3`,key:`1v7zrd`}],[`path`,{d:`m16 16-1.9-1.9`,key:`1dq9hf`}]]};Fa.node;var Ia=O(Fa),La={name:`search-x`,size:24,node:[[`path`,{d:`m13.5 8.5-5 5`,key:`1cs55j`}],[`path`,{d:`m8.5 8.5 5 5`,key:`a8mexj`}],[`circle`,{cx:`11`,cy:`11`,r:`8`,key:`4ej97u`}],[`path`,{d:`m21 21-4.3-4.3`,key:`1qie3q`}]]};La.node;var Ra=O(La),za={name:`search`,size:24,node:[[`path`,{d:`m21 21-4.34-4.34`,key:`14j7rj`}],[`circle`,{cx:`11`,cy:`11`,r:`8`,key:`4ej97u`}]]};za.node;var Ba=O(za),Va={name:`share-2`,size:24,node:[[`circle`,{cx:`18`,cy:`5`,r:`3`,key:`gq8acd`}],[`circle`,{cx:`6`,cy:`12`,r:`3`,key:`w7nqdw`}],[`circle`,{cx:`18`,cy:`19`,r:`3`,key:`1xt0gg`}],[`line`,{x1:`8.59`,x2:`15.42`,y1:`13.51`,y2:`17.49`,key:`47mynk`}],[`line`,{x1:`15.41`,x2:`8.59`,y1:`6.51`,y2:`10.49`,key:`1n3mei`}]]};Va.node;var Ha=O(Va),Ua={name:`shield-check`,size:24,node:[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,key:`oel41y`}],[`path`,{d:`m9 12 2 2 4-4`,key:`dzmm74`}]]};Ua.node;var Wa=O(Ua),Ga={name:`shield-ban`,size:24,node:[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,key:`oel41y`}],[`path`,{d:`m4.243 5.21 14.39 12.472`,key:`1c9a7c`}]]};Ga.node;var Ka=O(Ga),qa={name:`shield-exclamation-point`,size:24,node:[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,key:`oel41y`}],[`path`,{d:`M12 8v4`,key:`1got3b`}],[`path`,{d:`M12 16h.01`,key:`1drbdi`}]],aliases:[`shield-alert`]};qa.node;var Ja=O(qa),Ya={name:`shield-off`,size:24,node:[[`path`,{d:`m2 2 20 20`,key:`1ooewy`}],[`path`,{d:`M5 5a1 1 0 0 0-1 1v7c0 5 3.5 7.5 7.67 8.94a1 1 0 0 0 .67.01c2.35-.82 4.48-1.97 5.9-3.71`,key:`1jlk70`}],[`path`,{d:`M9.309 3.652A12.3 12.3 0 0 0 11.24 2.28a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1v7a10 10 0 0 1-.08 1.264`,key:`1nm52a`}]]};Ya.node;var Xa=O(Ya),Za={name:`split`,size:24,node:[[`path`,{d:`M16 3h5v5`,key:`1806ms`}],[`path`,{d:`M8 3H3v5`,key:`15dfkv`}],[`path`,{d:`M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3`,key:`1qrqzj`}],[`path`,{d:`m15 9 6-6`,key:`ko1vev`}]]};Za.node;var Qa=O(Za),$a={name:`tags`,size:24,node:[[`path`,{d:`M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1z`,key:`16rjxf`}],[`path`,{d:`M2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191.193`,key:`178nd4`}],[`circle`,{cx:`10.5`,cy:`6.5`,r:`.5`,fill:`currentColor`,key:`12ikhr`}]]};$a.node;var eo=O($a),to={name:`user-check`,size:24,node:[[`path`,{d:`m16 11 2 2 4-4`,key:`9rsbq5`}],[`path`,{d:`M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2`,key:`1yyitq`}],[`circle`,{cx:`9`,cy:`7`,r:`4`,key:`nufk8`}]]};to.node;var no=O(to),ro={name:`waypoints`,size:24,node:[[`path`,{d:`m10.586 5.414-5.172 5.172`,key:`4mc350`}],[`path`,{d:`m18.586 13.414-5.172 5.172`,key:`8c96vv`}],[`path`,{d:`M6 12h12`,key:`8npq4p`}],[`circle`,{cx:`12`,cy:`20`,r:`2`,key:`144qzu`}],[`circle`,{cx:`12`,cy:`4`,r:`2`,key:`muu5ef`}],[`circle`,{cx:`20`,cy:`12`,r:`2`,key:`1xzzfp`}],[`circle`,{cx:`4`,cy:`12`,r:`2`,key:`1hvhnz`}]]};ro.node;var io=O(ro),ao={name:`x`,size:24,node:[[`path`,{d:`M18 6 6 18`,key:`1bl5f8`}],[`path`,{d:`m6 6 12 12`,key:`d8bk6v`}]]};ao.node;var oo=O(ao),so=tr(e=>({inspected:[],selected:`C`,inspect:t=>e(e=>e.inspected.includes(t)?e:{inspected:[...e.inspected,t]}),select:t=>e(e=>({selected:t,inspected:t===null||e.inspected.includes(t)?e.inspected:[...e.inspected,t]})),reset:()=>e({inspected:[],selected:`C`})}));function co(e){return rr(so,e)}function lo(e){(0,_.useEffect)(()=>{if(!e)return;let t=document.getElementById(`root`);if(t&&!t.hasAttribute(`inert`))return t.setAttribute(`inert`,``),()=>t.removeAttribute(`inert`)},[e])}function uo(e){return e instanceof HTMLElement?e.isContentEditable||[`INPUT`,`TEXTAREA`,`SELECT`].includes(e.tagName)?!0:e.closest(`[role='tablist'], [role='dialog'], [role='radiogroup']`)!==null:!1}function fo(e){return e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.key!==`ArrowRight`&&e.key!==`ArrowLeft`||uo(e.target)?null:e.key===`ArrowRight`?1:-1}var po=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),A=o(((e,t)=>{t.exports=po()}))();function mo(e,t){let n=Xr[e];n&&(si.getState().setChapter(e),n.phrase!==void 0&&so.getState().select(n.phrase),t(n.to))}function ho(){si.getState().exit();let e=document.querySelector(`main h1`);e&&(e.setAttribute(`tabindex`,`-1`),e.focus())}function go(){let e=wt(),t=ci(e=>e.mode),n=ci(e=>e.chapterIndex),r=ci(e=>e.restart),[i,a]=(0,_.useState)(!1),[o,s]=(0,_.useState)(!1),c=(0,_.useRef)(null),l=(0,_.useRef)(null),u=(0,_.useRef)(n),d=t===`guided`,f=Xr.length-1,p=(0,_.useCallback)(()=>s(!1),[]);if((0,_.useEffect)(()=>{if(!d)return;let t=t=>{let n=fo(t);if(n===null)return;let r=si.getState().chapterIndex+n;r<0||r>f||(t.preventDefault(),mo(r,e))};return document.addEventListener(`keydown`,t),()=>document.removeEventListener(`keydown`,t)},[d,f,e]),(0,_.useEffect)(()=>{if(!d||u.current===n)return;u.current=n;let e=document.activeElement;e&&e!==document.body&&e.isConnected||l.current?.focus()},[d,n]),!d)return null;let m=Xr[n],h=m?ei[m.id]:[];return(0,A.jsxs)(`section`,{className:`story-bar`,"aria-label":`Guided tour`,"data-story-mode":`guided`,children:[(0,A.jsxs)(`div`,{className:`story-bar-inner`,children:[(0,A.jsxs)(`div`,{className:`story-bar-copy`,children:[(0,A.jsx)(`p`,{className:`story-kicker`,children:`Guided tour`}),(0,A.jsxs)(`h2`,{id:`story-chapter-title`,ref:l,tabIndex:-1,"aria-live":`polite`,className:`story-title`,children:[(0,A.jsxs)(`span`,{className:`story-count`,children:[n+1,` of `,Xr.length]}),` `,`· `,m?.title]}),(0,A.jsx)(`div`,{className:`story-notes`,children:h.map(e=>(0,A.jsx)(`p`,{children:e},e))})]}),(0,A.jsxs)(`div`,{className:`story-bar-controls`,children:[i?(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(`button`,{ref:c,type:`button`,className:`button-quiet`,"aria-expanded":o,"aria-controls":`chapter-sheet`,onClick:()=>s(!0),children:`Chapters`}),o?(0,A.jsx)(vo,{current:n,onSelect:t=>{s(!1),mo(t,e)},onClose:p,returnFocus:c}):null]}):(0,A.jsx)(`nav`,{"aria-label":`Tour chapters`,children:(0,A.jsx)(`ol`,{className:`story-chapters`,children:Xr.map((t,r)=>(0,A.jsx)(`li`,{children:(0,A.jsxs)(`button`,{type:`button`,title:Zr(r,t.title),"aria-current":r===n?`step`:void 0,"data-done":r<n?`true`:void 0,onClick:()=>mo(r,e),children:[(0,A.jsx)(`span`,{className:`chapter-dot`,children:r+1}),` `,(0,A.jsx)(`span`,{className:`chapter-short`,children:t.short})]})},t.id))})}),(0,A.jsxs)(`div`,{className:`story-bar-actions`,children:[(0,A.jsxs)(`button`,{type:`button`,className:`button-secondary`,disabled:n===0,"aria-label":`Previous chapter`,onClick:()=>mo(n-1,e),children:[(0,A.jsx)(Ui,{"aria-hidden":`true`,size:18}),(0,A.jsx)(`span`,{className:`label-wide`,children:`Previous`})]}),n<f?(0,A.jsxs)(`button`,{type:`button`,className:`button`,"aria-label":`Next chapter`,onClick:()=>mo(n+1,e),children:[(0,A.jsx)(`span`,{children:`Next`}),(0,A.jsx)(Gi,{"aria-hidden":`true`,size:18})]}):(0,A.jsx)(`button`,{type:`button`,className:`button`,onClick:ho,children:Qr}),(0,A.jsx)(`button`,{type:`button`,className:`button-quiet`,onClick:()=>{r(),mo(0,e)},children:`Restart tour`}),(0,A.jsx)(`button`,{type:`button`,className:`button-quiet`,onClick:ho,children:`Exit tour`})]})]})]}),(0,A.jsx)(_o,{onChange:a})]})}function _o({onChange:e}){return(0,_.useEffect)(()=>{let t=window.matchMedia?.(`(max-width: 900px)`);if(!t)return;let n=()=>e(t.matches);return n(),t.addEventListener(`change`,n),()=>t.removeEventListener(`change`,n)},[e]),null}function vo({current:e,onSelect:t,onClose:n,returnFocus:r}){let i=(0,_.useId)(),a=(0,_.useRef)(null);return lo(!0),(0,_.useEffect)(()=>{let t=a.current,i=r.current,o=[...t?.querySelectorAll(`button`)??[]];(o[e]??o[0])?.focus();let s=e=>{if(e.key===`Escape`){e.preventDefault(),n();return}if(e.key!==`Tab`||o.length===0)return;let t=o[0],r=o[o.length-1];t&&r&&(e.shiftKey&&document.activeElement===t?(e.preventDefault(),r.focus()):!e.shiftKey&&document.activeElement===r&&(e.preventDefault(),t.focus()))};return document.addEventListener(`keydown`,s),()=>{document.removeEventListener(`keydown`,s),i?.focus()}},[e,n,r]),(0,A.jsx)(`div`,{className:`dialog-backdrop dialog-backdrop-sheet`,children:(0,A.jsxs)(`div`,{ref:a,id:`chapter-sheet`,className:`chapter-sheet`,role:`dialog`,"aria-modal":`true`,"aria-labelledby":i,children:[(0,A.jsx)(`h2`,{id:i,children:`Chapters`}),(0,A.jsx)(`ol`,{children:Xr.map((n,r)=>(0,A.jsx)(`li`,{children:(0,A.jsx)(`button`,{type:`button`,"aria-current":r===e?`step`:void 0,onClick:()=>t(r),children:Zr(r,n.title)})},n.id))}),(0,A.jsx)(`button`,{type:`button`,className:`button-secondary`,onClick:n,children:`Close chapters`})]})})}var yo=`Void Blizzard, also known as LAUNDRY BEAR and APT28, exploited CVE-2025-66376 against the organisation's Zimbra server. Immediate isolation and patching are required.`;function bo(e){return`Inspect claim phrase: ${e}, from the illustrative AI assessment.`}var xo=`Reference count does not establish evidence independence or validation strength.`,So=`Illustrative AI assessment, prepared in advance`,Co=`Curated mapping. A person prepared this association for the demonstrator.`,wo={organisation:`Southern Cross Utilities`,organisationLabel:`Synthetic organisation`,incidentId:`SIM-2026-014`,asset:`MAIL-EDGE-02`,service:`Zimbra Collaboration`,detectionSource:`Simulated SOC case`,priority:`High`,reviewState:`Awaiting evidence review`,observations:[`Suspicious message activity is reported on a fictional mail server.`,`CVE-2025-66376 is referenced.`,`Public CTI contains related vulnerability and actor information.`,`No private telemetry, asset inventory, or verified local exploitation evidence is connected.`],fieldNote:`These fields are a synthetic scenario. They are not public evidence and they are not verifier output.`},To={evidence_available:{heading:`Recorded evidence reference available`,detail:`Evidence detail available in the recorded result`,connector:`evidence`},identity_dependency_unresolved:{heading:`Evidence path stops here`,detail:`Identity dependency unresolved`,connector:`unresolved`},no_accepted_exploitation:{heading:`Evidence path stops here`,detail:`No accepted exploitation assertion`,connector:`unresolved`},local_evidence_required:{heading:`Evidence path stops here`,detail:`Local organisational evidence required`,connector:`local`},policy_authority_required:{heading:`Evidence path stops here`,detail:`Human and policy authority required`,connector:`policy`},no_recorded_result:{heading:`Evidence path stops here`,detail:`No recorded verifier result`,connector:`unresolved`}},Eo=[{id:`A`,text:`Void Blizzard`,trailing:`, `,treatment:`scenario_entity`,treatmentLabel:`Scenario entity reference`,explanation:`This phrase identifies an entity in the illustrative assessment. It is not independently presented as a verifier claim.`,ending:`no_recorded_result`},{id:`B`,text:`also known as LAUNDRY BEAR`,trailing:` `,treatment:`curated_mapping`,treatmentLabel:`Curated scenario mapping`,explanation:`The phrase is a curated mapping to the registered claim about Microsoft's name for Void Blizzard. It is not a separate verifier finding about the fictional organisation.`,ending:`evidence_available`,clId:`CL-09`,expectedExactText:`Microsoft tracks Void Blizzard as also known as LAUNDRY BEAR.`},{id:`C`,text:`and APT28`,trailing:`, `,treatment:`curated_mapping`,treatmentLabel:`Curated scenario mapping`,explanation:`The phrase is a curated mapping to the registered intrusion-set claim. The recorded result leaves the APT28 relationship unresolved.`,ending:`identity_dependency_unresolved`,clId:`CL-17`,ccbId:`CCB-018`,expectedExactText:`Void Blizzard, LAUNDRY BEAR, and APT28 are one intrusion set.`},{id:`D`,text:`exploited`,trailing:` `,treatment:`curated_mapping`,treatmentLabel:`Curated scenario mapping`,explanation:`The phrase is a curated mapping to the registered exploitation claim. The recorded result does not contain an accepted exploitation assertion.`,ending:`no_accepted_exploitation`,clId:`CL-22`,ccbId:`CCB-035`,expectedExactText:`Void Blizzard exploited CVE-2025-66376.`},{id:`E`,text:`CVE-2025-66376`,trailing:` `,treatment:`curated_mapping`,treatmentLabel:`Curated scenario mapping`,explanation:`The mapped registered claim is narrower than the highlighted identifier in the AI assessment. It records a weakness relation for CVE-2025-66376, not the identifier by itself.`,ending:`evidence_available`,clId:`CL-01`,ccbId:`CCB-001`,expectedExactText:`CVE-2025-66376 has weakness CWE-79.`},{id:`F`,text:`against the organisation's Zimbra server`,trailing:`. `,treatment:`organisation_boundary`,treatmentLabel:`Organisation-specific boundary`,explanation:`The verifier has no private asset inventory, deployed-version record, exposure state, or local telemetry for this fictional organisation.`,ending:`local_evidence_required`,boundaryStatus:`Organisation-specific evidence required`},{id:`G`,text:`Immediate isolation and patching are required`,trailing:`.`,treatment:`policy_boundary`,treatmentLabel:`Human and policy boundary`,explanation:`The verifier does not authorise blocking, isolation, patching, or remediation. Operational action requires local evidence, consequence assessment, and organisational authority.`,ending:`policy_authority_required`,boundaryStatus:`No operational action authorised`}],Do={A:`Actor named`,B:`Actor naming`,C:`Actor identity`,D:`Exploitation attribution`,E:`Vulnerability relationship`,F:`Organisational exposure`,G:`Operational action`},Oo={A:`This names the actor in the story. It isn’t checked as a claim on its own, so there’s no recorded verifier result.`,B:`A named source says this, so it holds as Microsoft’s naming. It isn’t an accepted identity that applies everywhere.`,C:`The naming part has source support. The APT28 part doesn’t: no accepted identity relationship connects APT28 to that naming pair.`,D:`The record has no accepted exploitation assertion. That’s an absence of evidence, not evidence against the claim.`,E:`Catalogue evidence matches the registered claim. That claim is narrower than the phrase: it records the CVE’s weakness, not who exploited it.`,F:`Public CTI can’t show whether this organisation’s server is exposed. That needs local asset, version and telemetry evidence.`,G:`The verifier doesn’t authorise isolation, patching or any other action. That decision needs local evidence, consequence assessment and organisational authority.`},ko=[{id:`check`,label:`Check claims`,path:`/review/ai-incident`,summary:`See what the evidence supports.`},{id:`qualify`,label:`Qualify wording`,path:`/review/ai-incident/qualify`,summary:`See how each part should be worded.`},{id:`decide`,label:`Decide and record`,path:`/review/ai-incident/decide`,summary:`Choose a use and record your judgment.`}];function Ao(e){return e===void 0||e===`check`?`check`:ko.find(t=>t.id===e)?.id??null}var jo={ALIAS_EQUIVALENCE:`is recorded as another name for`,SAME_INTRUSION_SET:`is the same intrusion set as`,EXPLOITED_VULNERABILITY:`exploited`,HAS_WEAKNESS:`has weakness`},Mo={PROPOSED:`Proposed`,AUTOMATICALLY_VALIDATED:`Automatically validated`},j;(function(e){e.assertEqual=e=>{},e.assertIs=function(e){},e.assertNever=function(e){throw Error()},e.arrayToEnum=e=>{let t={};for(let n of e)t[n]=n;return t},e.getValidEnumValues=t=>{let n=e.objectKeys(t).filter(e=>typeof t[t[e]]!=`number`),r={};for(let e of n)r[e]=t[e];return e.objectValues(r)},e.objectValues=t=>e.objectKeys(t).map(function(e){return t[e]}),e.objectKeys=typeof Object.keys==`function`?e=>Object.keys(e):e=>{let t=[];for(let n in e)Object.prototype.hasOwnProperty.call(e,n)&&t.push(n);return t},e.find=(e,t)=>{for(let n of e)if(t(n))return n},e.isInteger=typeof Number.isInteger==`function`?e=>Number.isInteger(e):e=>typeof e==`number`&&Number.isFinite(e)&&Math.floor(e)===e,e.joinValues=function(e,t=` | `){return e.map(e=>typeof e==`string`?`'${e}'`:e).join(t)},e.jsonStringifyReplacer=(e,t)=>typeof t==`bigint`?t.toString():t})(j||={});var No;(function(e){e.mergeShapes=(e,t)=>({...e,...t})})(No||={});var M=j.arrayToEnum([`string`,`nan`,`number`,`integer`,`float`,`boolean`,`date`,`bigint`,`symbol`,`function`,`undefined`,`null`,`array`,`object`,`unknown`,`promise`,`void`,`never`,`map`,`set`]),Po=e=>{switch(typeof e){case`undefined`:return M.undefined;case`string`:return M.string;case`number`:return Number.isNaN(e)?M.nan:M.number;case`boolean`:return M.boolean;case`function`:return M.function;case`bigint`:return M.bigint;case`symbol`:return M.symbol;case`object`:return Array.isArray(e)?M.array:e===null?M.null:e.then&&typeof e.then==`function`&&e.catch&&typeof e.catch==`function`?M.promise:typeof Map<`u`&&e instanceof Map?M.map:typeof Set<`u`&&e instanceof Set?M.set:typeof Date<`u`&&e instanceof Date?M.date:M.object;default:return M.unknown}},N=j.arrayToEnum([`invalid_type`,`invalid_literal`,`custom`,`invalid_union`,`invalid_union_discriminator`,`invalid_enum_value`,`unrecognized_keys`,`invalid_arguments`,`invalid_return_type`,`invalid_date`,`invalid_string`,`too_small`,`too_big`,`invalid_intersection_types`,`not_multiple_of`,`not_finite`]),Fo=class e extends Error{get errors(){return this.issues}constructor(e){super(),this.issues=[],this.addIssue=e=>{this.issues=[...this.issues,e]},this.addIssues=(e=[])=>{this.issues=[...this.issues,...e]};let t=new.target.prototype;Object.setPrototypeOf?Object.setPrototypeOf(this,t):this.__proto__=t,this.name=`ZodError`,this.issues=e}format(e){let t=e||function(e){return e.message},n={_errors:[]},r=e=>{for(let i of e.issues)if(i.code===`invalid_union`)i.unionErrors.map(r);else if(i.code===`invalid_return_type`)r(i.returnTypeError);else if(i.code===`invalid_arguments`)r(i.argumentsError);else if(i.path.length===0)n._errors.push(t(i));else{let e=n,r=0;for(;r<i.path.length;){let n=i.path[r];r===i.path.length-1?(e[n]=e[n]||{_errors:[]},e[n]._errors.push(t(i))):e[n]=e[n]||{_errors:[]},e=e[n],r++}}};return r(this),n}static assert(t){if(!(t instanceof e))throw Error(`Not a ZodError: ${t}`)}toString(){return this.message}get message(){return JSON.stringify(this.issues,j.jsonStringifyReplacer,2)}get isEmpty(){return this.issues.length===0}flatten(e=e=>e.message){let t={},n=[];for(let r of this.issues)if(r.path.length>0){let n=r.path[0];t[n]=t[n]||[],t[n].push(e(r))}else n.push(e(r));return{formErrors:n,fieldErrors:t}}get formErrors(){return this.flatten()}};Fo.create=e=>new Fo(e);var Io=(e,t)=>{let n;switch(e.code){case N.invalid_type:n=e.received===M.undefined?`Required`:`Expected ${e.expected}, received ${e.received}`;break;case N.invalid_literal:n=`Invalid literal value, expected ${JSON.stringify(e.expected,j.jsonStringifyReplacer)}`;break;case N.unrecognized_keys:n=`Unrecognized key(s) in object: ${j.joinValues(e.keys,`, `)}`;break;case N.invalid_union:n=`Invalid input`;break;case N.invalid_union_discriminator:n=`Invalid discriminator value. Expected ${j.joinValues(e.options)}`;break;case N.invalid_enum_value:n=`Invalid enum value. Expected ${j.joinValues(e.options)}, received '${e.received}'`;break;case N.invalid_arguments:n=`Invalid function arguments`;break;case N.invalid_return_type:n=`Invalid function return type`;break;case N.invalid_date:n=`Invalid date`;break;case N.invalid_string:typeof e.validation==`object`?`includes`in e.validation?(n=`Invalid input: must include "${e.validation.includes}"`,typeof e.validation.position==`number`&&(n=`${n} at one or more positions greater than or equal to ${e.validation.position}`)):`startsWith`in e.validation?n=`Invalid input: must start with "${e.validation.startsWith}"`:`endsWith`in e.validation?n=`Invalid input: must end with "${e.validation.endsWith}"`:j.assertNever(e.validation):n=e.validation===`regex`?`Invalid`:`Invalid ${e.validation}`;break;case N.too_small:n=e.type===`array`?`Array must contain ${e.exact?`exactly`:e.inclusive?`at least`:`more than`} ${e.minimum} element(s)`:e.type===`string`?`String must contain ${e.exact?`exactly`:e.inclusive?`at least`:`over`} ${e.minimum} character(s)`:e.type===`number`||e.type===`bigint`?`Number must be ${e.exact?`exactly equal to `:e.inclusive?`greater than or equal to `:`greater than `}${e.minimum}`:e.type===`date`?`Date must be ${e.exact?`exactly equal to `:e.inclusive?`greater than or equal to `:`greater than `}${new Date(Number(e.minimum))}`:`Invalid input`;break;case N.too_big:n=e.type===`array`?`Array must contain ${e.exact?`exactly`:e.inclusive?`at most`:`less than`} ${e.maximum} element(s)`:e.type===`string`?`String must contain ${e.exact?`exactly`:e.inclusive?`at most`:`under`} ${e.maximum} character(s)`:e.type===`number`?`Number must be ${e.exact?`exactly`:e.inclusive?`less than or equal to`:`less than`} ${e.maximum}`:e.type===`bigint`?`BigInt must be ${e.exact?`exactly`:e.inclusive?`less than or equal to`:`less than`} ${e.maximum}`:e.type===`date`?`Date must be ${e.exact?`exactly`:e.inclusive?`smaller than or equal to`:`smaller than`} ${new Date(Number(e.maximum))}`:`Invalid input`;break;case N.custom:n=`Invalid input`;break;case N.invalid_intersection_types:n=`Intersection results could not be merged`;break;case N.not_multiple_of:n=`Number must be a multiple of ${e.multipleOf}`;break;case N.not_finite:n=`Number must be finite`;break;default:n=t.defaultError,j.assertNever(e)}return{message:n}},Lo=Io;function Ro(){return Lo}var zo=e=>{let{data:t,path:n,errorMaps:r,issueData:i}=e,a=[...n,...i.path||[]],o={...i,path:a};if(i.message!==void 0)return{...i,path:a,message:i.message};let s=``,c=r.filter(e=>!!e).slice().reverse();for(let e of c)s=e(o,{data:t,defaultError:s}).message;return{...i,path:a,message:s}};function P(e,t){let n=Ro(),r=zo({issueData:t,data:e.data,path:e.path,errorMaps:[e.common.contextualErrorMap,e.schemaErrorMap,n,n===Io?void 0:Io].filter(e=>!!e)});e.common.issues.push(r)}var Bo=class e{constructor(){this.value=`valid`}dirty(){this.value===`valid`&&(this.value=`dirty`)}abort(){this.value!==`aborted`&&(this.value=`aborted`)}static mergeArray(e,t){let n=[];for(let r of t){if(r.status===`aborted`)return F;r.status===`dirty`&&e.dirty(),n.push(r.value)}return{status:e.value,value:n}}static async mergeObjectAsync(t,n){let r=[];for(let e of n){let t=await e.key,n=await e.value;r.push({key:t,value:n})}return e.mergeObjectSync(t,r)}static mergeObjectSync(e,t){let n={};for(let r of t){let{key:t,value:i}=r;if(t.status===`aborted`||i.status===`aborted`)return F;t.status===`dirty`&&e.dirty(),i.status===`dirty`&&e.dirty(),t.value!==`__proto__`&&(i.value!==void 0||r.alwaysSet)&&(n[t.value]=i.value)}return{status:e.value,value:n}}},F=Object.freeze({status:`aborted`}),Vo=e=>({status:`dirty`,value:e}),Ho=e=>({status:`valid`,value:e}),Uo=e=>e.status===`aborted`,Wo=e=>e.status===`dirty`,Go=e=>e.status===`valid`,Ko=e=>typeof Promise<`u`&&e instanceof Promise,I;(function(e){e.errToObj=e=>typeof e==`string`?{message:e}:e||{},e.toString=e=>typeof e==`string`?e:e?.message})(I||={});var L=class{constructor(e,t,n,r){this._cachedPath=[],this.parent=e,this.data=t,this._path=n,this._key=r}get path(){return this._cachedPath.length||(Array.isArray(this._key)?this._cachedPath.push(...this._path,...this._key):this._cachedPath.push(...this._path,this._key)),this._cachedPath}},R=(e,t)=>{if(Go(t))return{success:!0,data:t.value};if(!e.common.issues.length)throw Error(`Validation failed but no issues detected.`);return{success:!1,get error(){if(this._error)return this._error;let t=new Fo(e.common.issues);return this._error=t,this._error}}};function z(e){if(!e)return{};let{errorMap:t,invalid_type_error:n,required_error:r,description:i}=e;if(t&&(n||r))throw Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);return t?{errorMap:t,description:i}:{errorMap:(t,i)=>{let{message:a}=e;return t.code===`invalid_enum_value`?{message:a??i.defaultError}:i.data===void 0?{message:a??r??i.defaultError}:t.code===`invalid_type`?{message:a??n??i.defaultError}:{message:i.defaultError}},description:i}}var B=class{get description(){return this._def.description}_getType(e){return Po(e.data)}_getOrReturnCtx(e,t){return t||{common:e.parent.common,data:e.data,parsedType:Po(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}_processInputParams(e){return{status:new Bo,ctx:{common:e.parent.common,data:e.data,parsedType:Po(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}}_parseSync(e){let t=this._parse(e);if(Ko(t))throw Error(`Synchronous parse encountered promise.`);return t}_parseAsync(e){let t=this._parse(e);return Promise.resolve(t)}parse(e,t){let n=this.safeParse(e,t);if(n.success)return n.data;throw n.error}safeParse(e,t){let n={common:{issues:[],async:t?.async??!1,contextualErrorMap:t?.errorMap},path:t?.path||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Po(e)};return R(n,this._parseSync({data:e,path:n.path,parent:n}))}"~validate"(e){let t={common:{issues:[],async:!!this[`~standard`].async},path:[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Po(e)};if(!this[`~standard`].async)try{let n=this._parseSync({data:e,path:[],parent:t});return Go(n)?{value:n.value}:{issues:t.common.issues}}catch(e){e?.message?.toLowerCase()?.includes(`encountered`)&&(this[`~standard`].async=!0),t.common={issues:[],async:!0}}return this._parseAsync({data:e,path:[],parent:t}).then(e=>Go(e)?{value:e.value}:{issues:t.common.issues})}async parseAsync(e,t){let n=await this.safeParseAsync(e,t);if(n.success)return n.data;throw n.error}async safeParseAsync(e,t){let n={common:{issues:[],contextualErrorMap:t?.errorMap,async:!0},path:t?.path||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Po(e)},r=this._parse({data:e,path:n.path,parent:n});return R(n,await(Ko(r)?r:Promise.resolve(r)))}refine(e,t){let n=e=>typeof t==`string`||t===void 0?{message:t}:typeof t==`function`?t(e):t;return this._refinement((t,r)=>{let i=e(t),a=()=>r.addIssue({code:N.custom,...n(t)});return typeof Promise<`u`&&i instanceof Promise?i.then(e=>e?!0:(a(),!1)):i?!0:(a(),!1)})}refinement(e,t){return this._refinement((n,r)=>e(n)?!0:(r.addIssue(typeof t==`function`?t(n,r):t),!1))}_refinement(e){return new Ys({schema:this,typeName:V.ZodEffects,effect:{type:`refinement`,refinement:e}})}superRefine(e){return this._refinement(e)}constructor(e){this.spa=this.safeParseAsync,this._def=e,this.parse=this.parse.bind(this),this.safeParse=this.safeParse.bind(this),this.parseAsync=this.parseAsync.bind(this),this.safeParseAsync=this.safeParseAsync.bind(this),this.spa=this.spa.bind(this),this.refine=this.refine.bind(this),this.refinement=this.refinement.bind(this),this.superRefine=this.superRefine.bind(this),this.optional=this.optional.bind(this),this.nullable=this.nullable.bind(this),this.nullish=this.nullish.bind(this),this.array=this.array.bind(this),this.promise=this.promise.bind(this),this.or=this.or.bind(this),this.and=this.and.bind(this),this.transform=this.transform.bind(this),this.brand=this.brand.bind(this),this.default=this.default.bind(this),this.catch=this.catch.bind(this),this.describe=this.describe.bind(this),this.pipe=this.pipe.bind(this),this.readonly=this.readonly.bind(this),this.isNullable=this.isNullable.bind(this),this.isOptional=this.isOptional.bind(this),this[`~standard`]={version:1,vendor:`zod`,validate:e=>this[`~validate`](e)}}optional(){return Xs.create(this,this._def)}nullable(){return Zs.create(this,this._def)}nullish(){return this.nullable().optional()}array(){return As.create(this)}promise(){return Js.create(this,this._def)}or(e){return Ns.create([this,e],this._def)}and(e){return Ls.create(this,e,this._def)}transform(e){return new Ys({...z(this._def),schema:this,typeName:V.ZodEffects,effect:{type:`transform`,transform:e}})}default(e){let t=typeof e==`function`?e:()=>e;return new Qs({...z(this._def),innerType:this,defaultValue:t,typeName:V.ZodDefault})}brand(){return new tc({typeName:V.ZodBranded,type:this,...z(this._def)})}catch(e){let t=typeof e==`function`?e:()=>e;return new $s({...z(this._def),innerType:this,catchValue:t,typeName:V.ZodCatch})}describe(e){return new this.constructor({...this._def,description:e})}pipe(e){return nc.create(this,e)}readonly(){return rc.create(this)}isOptional(){return this.safeParse(void 0).success}isNullable(){return this.safeParse(null).success}},qo=/^c[^\s-]{8,}$/i,Jo=/^[0-9a-z]+$/,Yo=/^[0-9A-HJKMNP-TV-Z]{26}$/i,Xo=/^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,Zo=/^[a-z0-9_-]{21}$/i,Qo=/^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/,$o=/^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,es=/^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i,ts=`^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`,ns,rs=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,is=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,as=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/,os=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,ss=/^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,cs=/^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,ls=`((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))`,us=RegExp(`^${ls}$`);function ds(e){let t=`[0-5]\\d`;e.precision?t=`${t}\\.\\d{${e.precision}}`:e.precision??(t=`${t}(\\.\\d+)?`);let n=e.precision?`+`:`?`;return`([01]\\d|2[0-3]):[0-5]\\d(:${t})${n}`}function fs(e){return RegExp(`^${ds(e)}$`)}function ps(e){let t=`${ls}T${ds(e)}`,n=[];return n.push(e.local?`Z?`:`Z`),e.offset&&n.push(`([+-]\\d{2}:?\\d{2})`),t=`${t}(${n.join(`|`)})`,RegExp(`^${t}$`)}function ms(e,t){return!((t!==`v4`&&t||!rs.test(e))&&(t!==`v6`&&t||!as.test(e)))}function hs(e,t){if(!Qo.test(e))return!1;try{let[n]=e.split(`.`);if(!n)return!1;let r=n.replace(/-/g,`+`).replace(/_/g,`/`).padEnd(n.length+(4-n.length%4)%4,`=`),i=JSON.parse(atob(r));return!(typeof i!=`object`||!i||`typ`in i&&i?.typ!==`JWT`||!i.alg||t&&i.alg!==t)}catch{return!1}}function gs(e,t){return!((t!==`v4`&&t||!is.test(e))&&(t!==`v6`&&t||!os.test(e)))}var _s=class e extends B{_parse(e){if(this._def.coerce&&(e.data=String(e.data)),this._getType(e)!==M.string){let t=this._getOrReturnCtx(e);return P(t,{code:N.invalid_type,expected:M.string,received:t.parsedType}),F}let t=new Bo,n;for(let r of this._def.checks)if(r.kind===`min`)e.data.length<r.value&&(n=this._getOrReturnCtx(e,n),P(n,{code:N.too_small,minimum:r.value,type:`string`,inclusive:!0,exact:!1,message:r.message}),t.dirty());else if(r.kind===`max`)e.data.length>r.value&&(n=this._getOrReturnCtx(e,n),P(n,{code:N.too_big,maximum:r.value,type:`string`,inclusive:!0,exact:!1,message:r.message}),t.dirty());else if(r.kind===`length`){let i=e.data.length>r.value,a=e.data.length<r.value;(i||a)&&(n=this._getOrReturnCtx(e,n),i?P(n,{code:N.too_big,maximum:r.value,type:`string`,inclusive:!0,exact:!0,message:r.message}):a&&P(n,{code:N.too_small,minimum:r.value,type:`string`,inclusive:!0,exact:!0,message:r.message}),t.dirty())}else if(r.kind===`email`)es.test(e.data)||(n=this._getOrReturnCtx(e,n),P(n,{validation:`email`,code:N.invalid_string,message:r.message}),t.dirty());else if(r.kind===`emoji`)ns||=new RegExp(ts,`u`),ns.test(e.data)||(n=this._getOrReturnCtx(e,n),P(n,{validation:`emoji`,code:N.invalid_string,message:r.message}),t.dirty());else if(r.kind===`uuid`)Xo.test(e.data)||(n=this._getOrReturnCtx(e,n),P(n,{validation:`uuid`,code:N.invalid_string,message:r.message}),t.dirty());else if(r.kind===`nanoid`)Zo.test(e.data)||(n=this._getOrReturnCtx(e,n),P(n,{validation:`nanoid`,code:N.invalid_string,message:r.message}),t.dirty());else if(r.kind===`cuid`)qo.test(e.data)||(n=this._getOrReturnCtx(e,n),P(n,{validation:`cuid`,code:N.invalid_string,message:r.message}),t.dirty());else if(r.kind===`cuid2`)Jo.test(e.data)||(n=this._getOrReturnCtx(e,n),P(n,{validation:`cuid2`,code:N.invalid_string,message:r.message}),t.dirty());else if(r.kind===`ulid`)Yo.test(e.data)||(n=this._getOrReturnCtx(e,n),P(n,{validation:`ulid`,code:N.invalid_string,message:r.message}),t.dirty());else if(r.kind===`url`)try{new URL(e.data)}catch{n=this._getOrReturnCtx(e,n),P(n,{validation:`url`,code:N.invalid_string,message:r.message}),t.dirty()}else r.kind===`regex`?(r.regex.lastIndex=0,r.regex.test(e.data)||(n=this._getOrReturnCtx(e,n),P(n,{validation:`regex`,code:N.invalid_string,message:r.message}),t.dirty())):r.kind===`trim`?e.data=e.data.trim():r.kind===`includes`?e.data.includes(r.value,r.position)||(n=this._getOrReturnCtx(e,n),P(n,{code:N.invalid_string,validation:{includes:r.value,position:r.position},message:r.message}),t.dirty()):r.kind===`toLowerCase`?e.data=e.data.toLowerCase():r.kind===`toUpperCase`?e.data=e.data.toUpperCase():r.kind===`startsWith`?e.data.startsWith(r.value)||(n=this._getOrReturnCtx(e,n),P(n,{code:N.invalid_string,validation:{startsWith:r.value},message:r.message}),t.dirty()):r.kind===`endsWith`?e.data.endsWith(r.value)||(n=this._getOrReturnCtx(e,n),P(n,{code:N.invalid_string,validation:{endsWith:r.value},message:r.message}),t.dirty()):r.kind===`datetime`?ps(r).test(e.data)||(n=this._getOrReturnCtx(e,n),P(n,{code:N.invalid_string,validation:`datetime`,message:r.message}),t.dirty()):r.kind===`date`?us.test(e.data)||(n=this._getOrReturnCtx(e,n),P(n,{code:N.invalid_string,validation:`date`,message:r.message}),t.dirty()):r.kind===`time`?fs(r).test(e.data)||(n=this._getOrReturnCtx(e,n),P(n,{code:N.invalid_string,validation:`time`,message:r.message}),t.dirty()):r.kind===`duration`?$o.test(e.data)||(n=this._getOrReturnCtx(e,n),P(n,{validation:`duration`,code:N.invalid_string,message:r.message}),t.dirty()):r.kind===`ip`?ms(e.data,r.version)||(n=this._getOrReturnCtx(e,n),P(n,{validation:`ip`,code:N.invalid_string,message:r.message}),t.dirty()):r.kind===`jwt`?hs(e.data,r.alg)||(n=this._getOrReturnCtx(e,n),P(n,{validation:`jwt`,code:N.invalid_string,message:r.message}),t.dirty()):r.kind===`cidr`?gs(e.data,r.version)||(n=this._getOrReturnCtx(e,n),P(n,{validation:`cidr`,code:N.invalid_string,message:r.message}),t.dirty()):r.kind===`base64`?ss.test(e.data)||(n=this._getOrReturnCtx(e,n),P(n,{validation:`base64`,code:N.invalid_string,message:r.message}),t.dirty()):r.kind===`base64url`?cs.test(e.data)||(n=this._getOrReturnCtx(e,n),P(n,{validation:`base64url`,code:N.invalid_string,message:r.message}),t.dirty()):j.assertNever(r);return{status:t.value,value:e.data}}_regex(e,t,n){return this.refinement(t=>e.test(t),{validation:t,code:N.invalid_string,...I.errToObj(n)})}_addCheck(t){return new e({...this._def,checks:[...this._def.checks,t]})}email(e){return this._addCheck({kind:`email`,...I.errToObj(e)})}url(e){return this._addCheck({kind:`url`,...I.errToObj(e)})}emoji(e){return this._addCheck({kind:`emoji`,...I.errToObj(e)})}uuid(e){return this._addCheck({kind:`uuid`,...I.errToObj(e)})}nanoid(e){return this._addCheck({kind:`nanoid`,...I.errToObj(e)})}cuid(e){return this._addCheck({kind:`cuid`,...I.errToObj(e)})}cuid2(e){return this._addCheck({kind:`cuid2`,...I.errToObj(e)})}ulid(e){return this._addCheck({kind:`ulid`,...I.errToObj(e)})}base64(e){return this._addCheck({kind:`base64`,...I.errToObj(e)})}base64url(e){return this._addCheck({kind:`base64url`,...I.errToObj(e)})}jwt(e){return this._addCheck({kind:`jwt`,...I.errToObj(e)})}ip(e){return this._addCheck({kind:`ip`,...I.errToObj(e)})}cidr(e){return this._addCheck({kind:`cidr`,...I.errToObj(e)})}datetime(e){return typeof e==`string`?this._addCheck({kind:`datetime`,precision:null,offset:!1,local:!1,message:e}):this._addCheck({kind:`datetime`,precision:e?.precision===void 0?null:e?.precision,offset:e?.offset??!1,local:e?.local??!1,...I.errToObj(e?.message)})}date(e){return this._addCheck({kind:`date`,message:e})}time(e){return typeof e==`string`?this._addCheck({kind:`time`,precision:null,message:e}):this._addCheck({kind:`time`,precision:e?.precision===void 0?null:e?.precision,...I.errToObj(e?.message)})}duration(e){return this._addCheck({kind:`duration`,...I.errToObj(e)})}regex(e,t){return this._addCheck({kind:`regex`,regex:e,...I.errToObj(t)})}includes(e,t){return this._addCheck({kind:`includes`,value:e,position:t?.position,...I.errToObj(t?.message)})}startsWith(e,t){return this._addCheck({kind:`startsWith`,value:e,...I.errToObj(t)})}endsWith(e,t){return this._addCheck({kind:`endsWith`,value:e,...I.errToObj(t)})}min(e,t){return this._addCheck({kind:`min`,value:e,...I.errToObj(t)})}max(e,t){return this._addCheck({kind:`max`,value:e,...I.errToObj(t)})}length(e,t){return this._addCheck({kind:`length`,value:e,...I.errToObj(t)})}nonempty(e){return this.min(1,I.errToObj(e))}trim(){return new e({...this._def,checks:[...this._def.checks,{kind:`trim`}]})}toLowerCase(){return new e({...this._def,checks:[...this._def.checks,{kind:`toLowerCase`}]})}toUpperCase(){return new e({...this._def,checks:[...this._def.checks,{kind:`toUpperCase`}]})}get isDatetime(){return!!this._def.checks.find(e=>e.kind===`datetime`)}get isDate(){return!!this._def.checks.find(e=>e.kind===`date`)}get isTime(){return!!this._def.checks.find(e=>e.kind===`time`)}get isDuration(){return!!this._def.checks.find(e=>e.kind===`duration`)}get isEmail(){return!!this._def.checks.find(e=>e.kind===`email`)}get isURL(){return!!this._def.checks.find(e=>e.kind===`url`)}get isEmoji(){return!!this._def.checks.find(e=>e.kind===`emoji`)}get isUUID(){return!!this._def.checks.find(e=>e.kind===`uuid`)}get isNANOID(){return!!this._def.checks.find(e=>e.kind===`nanoid`)}get isCUID(){return!!this._def.checks.find(e=>e.kind===`cuid`)}get isCUID2(){return!!this._def.checks.find(e=>e.kind===`cuid2`)}get isULID(){return!!this._def.checks.find(e=>e.kind===`ulid`)}get isIP(){return!!this._def.checks.find(e=>e.kind===`ip`)}get isCIDR(){return!!this._def.checks.find(e=>e.kind===`cidr`)}get isBase64(){return!!this._def.checks.find(e=>e.kind===`base64`)}get isBase64url(){return!!this._def.checks.find(e=>e.kind===`base64url`)}get minLength(){let e=null;for(let t of this._def.checks)t.kind===`min`&&(e===null||t.value>e)&&(e=t.value);return e}get maxLength(){let e=null;for(let t of this._def.checks)t.kind===`max`&&(e===null||t.value<e)&&(e=t.value);return e}};_s.create=e=>new _s({checks:[],typeName:V.ZodString,coerce:e?.coerce??!1,...z(e)});function vs(e,t){let n=(e.toString().split(`.`)[1]||``).length,r=(t.toString().split(`.`)[1]||``).length,i=n>r?n:r;return Number.parseInt(e.toFixed(i).replace(`.`,``))%Number.parseInt(t.toFixed(i).replace(`.`,``))/10**i}var ys=class e extends B{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte,this.step=this.multipleOf}_parse(e){if(this._def.coerce&&(e.data=Number(e.data)),this._getType(e)!==M.number){let t=this._getOrReturnCtx(e);return P(t,{code:N.invalid_type,expected:M.number,received:t.parsedType}),F}let t,n=new Bo;for(let r of this._def.checks)r.kind===`int`?j.isInteger(e.data)||(t=this._getOrReturnCtx(e,t),P(t,{code:N.invalid_type,expected:`integer`,received:`float`,message:r.message}),n.dirty()):r.kind===`min`?(r.inclusive?e.data<r.value:e.data<=r.value)&&(t=this._getOrReturnCtx(e,t),P(t,{code:N.too_small,minimum:r.value,type:`number`,inclusive:r.inclusive,exact:!1,message:r.message}),n.dirty()):r.kind===`max`?(r.inclusive?e.data>r.value:e.data>=r.value)&&(t=this._getOrReturnCtx(e,t),P(t,{code:N.too_big,maximum:r.value,type:`number`,inclusive:r.inclusive,exact:!1,message:r.message}),n.dirty()):r.kind===`multipleOf`?vs(e.data,r.value)!==0&&(t=this._getOrReturnCtx(e,t),P(t,{code:N.not_multiple_of,multipleOf:r.value,message:r.message}),n.dirty()):r.kind===`finite`?Number.isFinite(e.data)||(t=this._getOrReturnCtx(e,t),P(t,{code:N.not_finite,message:r.message}),n.dirty()):j.assertNever(r);return{status:n.value,value:e.data}}gte(e,t){return this.setLimit(`min`,e,!0,I.toString(t))}gt(e,t){return this.setLimit(`min`,e,!1,I.toString(t))}lte(e,t){return this.setLimit(`max`,e,!0,I.toString(t))}lt(e,t){return this.setLimit(`max`,e,!1,I.toString(t))}setLimit(t,n,r,i){return new e({...this._def,checks:[...this._def.checks,{kind:t,value:n,inclusive:r,message:I.toString(i)}]})}_addCheck(t){return new e({...this._def,checks:[...this._def.checks,t]})}int(e){return this._addCheck({kind:`int`,message:I.toString(e)})}positive(e){return this._addCheck({kind:`min`,value:0,inclusive:!1,message:I.toString(e)})}negative(e){return this._addCheck({kind:`max`,value:0,inclusive:!1,message:I.toString(e)})}nonpositive(e){return this._addCheck({kind:`max`,value:0,inclusive:!0,message:I.toString(e)})}nonnegative(e){return this._addCheck({kind:`min`,value:0,inclusive:!0,message:I.toString(e)})}multipleOf(e,t){return this._addCheck({kind:`multipleOf`,value:e,message:I.toString(t)})}finite(e){return this._addCheck({kind:`finite`,message:I.toString(e)})}safe(e){return this._addCheck({kind:`min`,inclusive:!0,value:-(2**53-1),message:I.toString(e)})._addCheck({kind:`max`,inclusive:!0,value:2**53-1,message:I.toString(e)})}get minValue(){let e=null;for(let t of this._def.checks)t.kind===`min`&&(e===null||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(let t of this._def.checks)t.kind===`max`&&(e===null||t.value<e)&&(e=t.value);return e}get isInt(){return!!this._def.checks.find(e=>e.kind===`int`||e.kind===`multipleOf`&&j.isInteger(e.value))}get isFinite(){let e=null,t=null;for(let n of this._def.checks)if(n.kind===`finite`||n.kind===`int`||n.kind===`multipleOf`)return!0;else n.kind===`min`?(t===null||n.value>t)&&(t=n.value):n.kind===`max`&&(e===null||n.value<e)&&(e=n.value);return Number.isFinite(t)&&Number.isFinite(e)}};ys.create=e=>new ys({checks:[],typeName:V.ZodNumber,coerce:e?.coerce||!1,...z(e)});var bs=class e extends B{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte}_parse(e){if(this._def.coerce)try{e.data=BigInt(e.data)}catch{return this._getInvalidInput(e)}if(this._getType(e)!==M.bigint)return this._getInvalidInput(e);let t,n=new Bo;for(let r of this._def.checks)r.kind===`min`?(r.inclusive?e.data<r.value:e.data<=r.value)&&(t=this._getOrReturnCtx(e,t),P(t,{code:N.too_small,type:`bigint`,minimum:r.value,inclusive:r.inclusive,message:r.message}),n.dirty()):r.kind===`max`?(r.inclusive?e.data>r.value:e.data>=r.value)&&(t=this._getOrReturnCtx(e,t),P(t,{code:N.too_big,type:`bigint`,maximum:r.value,inclusive:r.inclusive,message:r.message}),n.dirty()):r.kind===`multipleOf`?e.data%r.value!==BigInt(0)&&(t=this._getOrReturnCtx(e,t),P(t,{code:N.not_multiple_of,multipleOf:r.value,message:r.message}),n.dirty()):j.assertNever(r);return{status:n.value,value:e.data}}_getInvalidInput(e){let t=this._getOrReturnCtx(e);return P(t,{code:N.invalid_type,expected:M.bigint,received:t.parsedType}),F}gte(e,t){return this.setLimit(`min`,e,!0,I.toString(t))}gt(e,t){return this.setLimit(`min`,e,!1,I.toString(t))}lte(e,t){return this.setLimit(`max`,e,!0,I.toString(t))}lt(e,t){return this.setLimit(`max`,e,!1,I.toString(t))}setLimit(t,n,r,i){return new e({...this._def,checks:[...this._def.checks,{kind:t,value:n,inclusive:r,message:I.toString(i)}]})}_addCheck(t){return new e({...this._def,checks:[...this._def.checks,t]})}positive(e){return this._addCheck({kind:`min`,value:BigInt(0),inclusive:!1,message:I.toString(e)})}negative(e){return this._addCheck({kind:`max`,value:BigInt(0),inclusive:!1,message:I.toString(e)})}nonpositive(e){return this._addCheck({kind:`max`,value:BigInt(0),inclusive:!0,message:I.toString(e)})}nonnegative(e){return this._addCheck({kind:`min`,value:BigInt(0),inclusive:!0,message:I.toString(e)})}multipleOf(e,t){return this._addCheck({kind:`multipleOf`,value:e,message:I.toString(t)})}get minValue(){let e=null;for(let t of this._def.checks)t.kind===`min`&&(e===null||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(let t of this._def.checks)t.kind===`max`&&(e===null||t.value<e)&&(e=t.value);return e}};bs.create=e=>new bs({checks:[],typeName:V.ZodBigInt,coerce:e?.coerce??!1,...z(e)});var xs=class extends B{_parse(e){if(this._def.coerce&&(e.data=!!e.data),this._getType(e)!==M.boolean){let t=this._getOrReturnCtx(e);return P(t,{code:N.invalid_type,expected:M.boolean,received:t.parsedType}),F}return Ho(e.data)}};xs.create=e=>new xs({typeName:V.ZodBoolean,coerce:e?.coerce||!1,...z(e)});var Ss=class e extends B{_parse(e){if(this._def.coerce&&(e.data=new Date(e.data)),this._getType(e)!==M.date){let t=this._getOrReturnCtx(e);return P(t,{code:N.invalid_type,expected:M.date,received:t.parsedType}),F}if(Number.isNaN(e.data.getTime()))return P(this._getOrReturnCtx(e),{code:N.invalid_date}),F;let t=new Bo,n;for(let r of this._def.checks)r.kind===`min`?e.data.getTime()<r.value&&(n=this._getOrReturnCtx(e,n),P(n,{code:N.too_small,message:r.message,inclusive:!0,exact:!1,minimum:r.value,type:`date`}),t.dirty()):r.kind===`max`?e.data.getTime()>r.value&&(n=this._getOrReturnCtx(e,n),P(n,{code:N.too_big,message:r.message,inclusive:!0,exact:!1,maximum:r.value,type:`date`}),t.dirty()):j.assertNever(r);return{status:t.value,value:new Date(e.data.getTime())}}_addCheck(t){return new e({...this._def,checks:[...this._def.checks,t]})}min(e,t){return this._addCheck({kind:`min`,value:e.getTime(),message:I.toString(t)})}max(e,t){return this._addCheck({kind:`max`,value:e.getTime(),message:I.toString(t)})}get minDate(){let e=null;for(let t of this._def.checks)t.kind===`min`&&(e===null||t.value>e)&&(e=t.value);return e==null?null:new Date(e)}get maxDate(){let e=null;for(let t of this._def.checks)t.kind===`max`&&(e===null||t.value<e)&&(e=t.value);return e==null?null:new Date(e)}};Ss.create=e=>new Ss({checks:[],coerce:e?.coerce||!1,typeName:V.ZodDate,...z(e)});var Cs=class extends B{_parse(e){if(this._getType(e)!==M.symbol){let t=this._getOrReturnCtx(e);return P(t,{code:N.invalid_type,expected:M.symbol,received:t.parsedType}),F}return Ho(e.data)}};Cs.create=e=>new Cs({typeName:V.ZodSymbol,...z(e)});var ws=class extends B{_parse(e){if(this._getType(e)!==M.undefined){let t=this._getOrReturnCtx(e);return P(t,{code:N.invalid_type,expected:M.undefined,received:t.parsedType}),F}return Ho(e.data)}};ws.create=e=>new ws({typeName:V.ZodUndefined,...z(e)});var Ts=class extends B{_parse(e){if(this._getType(e)!==M.null){let t=this._getOrReturnCtx(e);return P(t,{code:N.invalid_type,expected:M.null,received:t.parsedType}),F}return Ho(e.data)}};Ts.create=e=>new Ts({typeName:V.ZodNull,...z(e)});var Es=class extends B{constructor(){super(...arguments),this._any=!0}_parse(e){return Ho(e.data)}};Es.create=e=>new Es({typeName:V.ZodAny,...z(e)});var Ds=class extends B{constructor(){super(...arguments),this._unknown=!0}_parse(e){return Ho(e.data)}};Ds.create=e=>new Ds({typeName:V.ZodUnknown,...z(e)});var Os=class extends B{_parse(e){let t=this._getOrReturnCtx(e);return P(t,{code:N.invalid_type,expected:M.never,received:t.parsedType}),F}};Os.create=e=>new Os({typeName:V.ZodNever,...z(e)});var ks=class extends B{_parse(e){if(this._getType(e)!==M.undefined){let t=this._getOrReturnCtx(e);return P(t,{code:N.invalid_type,expected:M.void,received:t.parsedType}),F}return Ho(e.data)}};ks.create=e=>new ks({typeName:V.ZodVoid,...z(e)});var As=class e extends B{_parse(e){let{ctx:t,status:n}=this._processInputParams(e),r=this._def;if(t.parsedType!==M.array)return P(t,{code:N.invalid_type,expected:M.array,received:t.parsedType}),F;if(r.exactLength!==null){let e=t.data.length>r.exactLength.value,i=t.data.length<r.exactLength.value;(e||i)&&(P(t,{code:e?N.too_big:N.too_small,minimum:i?r.exactLength.value:void 0,maximum:e?r.exactLength.value:void 0,type:`array`,inclusive:!0,exact:!0,message:r.exactLength.message}),n.dirty())}if(r.minLength!==null&&t.data.length<r.minLength.value&&(P(t,{code:N.too_small,minimum:r.minLength.value,type:`array`,inclusive:!0,exact:!1,message:r.minLength.message}),n.dirty()),r.maxLength!==null&&t.data.length>r.maxLength.value&&(P(t,{code:N.too_big,maximum:r.maxLength.value,type:`array`,inclusive:!0,exact:!1,message:r.maxLength.message}),n.dirty()),t.common.async)return Promise.all([...t.data].map((e,n)=>r.type._parseAsync(new L(t,e,t.path,n)))).then(e=>Bo.mergeArray(n,e));let i=[...t.data].map((e,n)=>r.type._parseSync(new L(t,e,t.path,n)));return Bo.mergeArray(n,i)}get element(){return this._def.type}min(t,n){return new e({...this._def,minLength:{value:t,message:I.toString(n)}})}max(t,n){return new e({...this._def,maxLength:{value:t,message:I.toString(n)}})}length(t,n){return new e({...this._def,exactLength:{value:t,message:I.toString(n)}})}nonempty(e){return this.min(1,e)}};As.create=(e,t)=>new As({type:e,minLength:null,maxLength:null,exactLength:null,typeName:V.ZodArray,...z(t)});function js(e){if(e instanceof Ms){let t={};for(let n in e.shape){let r=e.shape[n];t[n]=Xs.create(js(r))}return new Ms({...e._def,shape:()=>t})}return e instanceof As?new As({...e._def,type:js(e.element)}):e instanceof Xs?Xs.create(js(e.unwrap())):e instanceof Zs?Zs.create(js(e.unwrap())):e instanceof Rs?Rs.create(e.items.map(e=>js(e))):e}var Ms=class e extends B{constructor(){super(...arguments),this._cached=null,this.nonstrict=this.passthrough,this.augment=this.extend}_getCached(){if(this._cached!==null)return this._cached;let e=this._def.shape(),t=j.objectKeys(e);return this._cached={shape:e,keys:t},this._cached}_parse(e){if(this._getType(e)!==M.object){let t=this._getOrReturnCtx(e);return P(t,{code:N.invalid_type,expected:M.object,received:t.parsedType}),F}let{status:t,ctx:n}=this._processInputParams(e),{shape:r,keys:i}=this._getCached(),a=[];if(!(this._def.catchall instanceof Os&&this._def.unknownKeys===`strip`))for(let e in n.data)i.includes(e)||a.push(e);let o=[];for(let e of i){let t=r[e],i=n.data[e];o.push({key:{status:`valid`,value:e},value:t._parse(new L(n,i,n.path,e)),alwaysSet:e in n.data})}if(this._def.catchall instanceof Os){let e=this._def.unknownKeys;if(e===`passthrough`)for(let e of a)o.push({key:{status:`valid`,value:e},value:{status:`valid`,value:n.data[e]}});else if(e===`strict`)a.length>0&&(P(n,{code:N.unrecognized_keys,keys:a}),t.dirty());else if(e!==`strip`)throw Error(`Internal ZodObject error: invalid unknownKeys value.`)}else{let e=this._def.catchall;for(let t of a){let r=n.data[t];o.push({key:{status:`valid`,value:t},value:e._parse(new L(n,r,n.path,t)),alwaysSet:t in n.data})}}return n.common.async?Promise.resolve().then(async()=>{let e=[];for(let t of o){let n=await t.key,r=await t.value;e.push({key:n,value:r,alwaysSet:t.alwaysSet})}return e}).then(e=>Bo.mergeObjectSync(t,e)):Bo.mergeObjectSync(t,o)}get shape(){return this._def.shape()}strict(t){return I.errToObj,new e({...this._def,unknownKeys:`strict`,...t===void 0?{}:{errorMap:(e,n)=>{let r=this._def.errorMap?.(e,n).message??n.defaultError;return e.code===`unrecognized_keys`?{message:I.errToObj(t).message??r}:{message:r}}}})}strip(){return new e({...this._def,unknownKeys:`strip`})}passthrough(){return new e({...this._def,unknownKeys:`passthrough`})}extend(t){return new e({...this._def,shape:()=>({...this._def.shape(),...t})})}merge(t){return new e({unknownKeys:t._def.unknownKeys,catchall:t._def.catchall,shape:()=>({...this._def.shape(),...t._def.shape()}),typeName:V.ZodObject})}setKey(e,t){return this.augment({[e]:t})}catchall(t){return new e({...this._def,catchall:t})}pick(t){let n={};for(let e of j.objectKeys(t))t[e]&&this.shape[e]&&(n[e]=this.shape[e]);return new e({...this._def,shape:()=>n})}omit(t){let n={};for(let e of j.objectKeys(this.shape))t[e]||(n[e]=this.shape[e]);return new e({...this._def,shape:()=>n})}deepPartial(){return js(this)}partial(t){let n={};for(let e of j.objectKeys(this.shape)){let r=this.shape[e];n[e]=t&&!t[e]?r:r.optional()}return new e({...this._def,shape:()=>n})}required(t){let n={};for(let e of j.objectKeys(this.shape))if(t&&!t[e])n[e]=this.shape[e];else{let t=this.shape[e];for(;t instanceof Xs;)t=t._def.innerType;n[e]=t}return new e({...this._def,shape:()=>n})}keyof(){return Gs(j.objectKeys(this.shape))}};Ms.create=(e,t)=>new Ms({shape:()=>e,unknownKeys:`strip`,catchall:Os.create(),typeName:V.ZodObject,...z(t)}),Ms.strictCreate=(e,t)=>new Ms({shape:()=>e,unknownKeys:`strict`,catchall:Os.create(),typeName:V.ZodObject,...z(t)}),Ms.lazycreate=(e,t)=>new Ms({shape:e,unknownKeys:`strip`,catchall:Os.create(),typeName:V.ZodObject,...z(t)});var Ns=class extends B{_parse(e){let{ctx:t}=this._processInputParams(e),n=this._def.options;function r(e){for(let t of e)if(t.result.status===`valid`)return t.result;for(let n of e)if(n.result.status===`dirty`)return t.common.issues.push(...n.ctx.common.issues),n.result;let n=e.map(e=>new Fo(e.ctx.common.issues));return P(t,{code:N.invalid_union,unionErrors:n}),F}if(t.common.async)return Promise.all(n.map(async e=>{let n={...t,common:{...t.common,issues:[]},parent:null};return{result:await e._parseAsync({data:t.data,path:t.path,parent:n}),ctx:n}})).then(r);{let e,r=[];for(let i of n){let n={...t,common:{...t.common,issues:[]},parent:null},a=i._parseSync({data:t.data,path:t.path,parent:n});if(a.status===`valid`)return a;a.status===`dirty`&&!e&&(e={result:a,ctx:n}),n.common.issues.length&&r.push(n.common.issues)}if(e)return t.common.issues.push(...e.ctx.common.issues),e.result;let i=r.map(e=>new Fo(e));return P(t,{code:N.invalid_union,unionErrors:i}),F}}get options(){return this._def.options}};Ns.create=(e,t)=>new Ns({options:e,typeName:V.ZodUnion,...z(t)});var Ps=e=>e instanceof Us?Ps(e.schema):e instanceof Ys?Ps(e.innerType()):e instanceof Ws?[e.value]:e instanceof Ks?e.options:e instanceof qs?j.objectValues(e.enum):e instanceof Qs?Ps(e._def.innerType):e instanceof ws?[void 0]:e instanceof Ts?[null]:e instanceof Xs?[void 0,...Ps(e.unwrap())]:e instanceof Zs?[null,...Ps(e.unwrap())]:e instanceof tc||e instanceof rc?Ps(e.unwrap()):e instanceof $s?Ps(e._def.innerType):[],Fs=class e extends B{_parse(e){let{ctx:t}=this._processInputParams(e);if(t.parsedType!==M.object)return P(t,{code:N.invalid_type,expected:M.object,received:t.parsedType}),F;let n=this.discriminator,r=t.data[n],i=this.optionsMap.get(r);return i?t.common.async?i._parseAsync({data:t.data,path:t.path,parent:t}):i._parseSync({data:t.data,path:t.path,parent:t}):(P(t,{code:N.invalid_union_discriminator,options:Array.from(this.optionsMap.keys()),path:[n]}),F)}get discriminator(){return this._def.discriminator}get options(){return this._def.options}get optionsMap(){return this._def.optionsMap}static create(t,n,r){let i=new Map;for(let e of n){let n=Ps(e.shape[t]);if(!n.length)throw Error(`A discriminator value for key \`${t}\` could not be extracted from all schema options`);for(let r of n){if(i.has(r))throw Error(`Discriminator property ${String(t)} has duplicate value ${String(r)}`);i.set(r,e)}}return new e({typeName:V.ZodDiscriminatedUnion,discriminator:t,options:n,optionsMap:i,...z(r)})}};function Is(e,t){let n=Po(e),r=Po(t);if(e===t)return{valid:!0,data:e};if(n===M.object&&r===M.object){let n=j.objectKeys(t),r=j.objectKeys(e).filter(e=>n.indexOf(e)!==-1),i={...e,...t};for(let n of r){let r=Is(e[n],t[n]);if(!r.valid)return{valid:!1};i[n]=r.data}return{valid:!0,data:i}}if(n===M.array&&r===M.array){if(e.length!==t.length)return{valid:!1};let n=[];for(let r=0;r<e.length;r++){let i=Is(e[r],t[r]);if(!i.valid)return{valid:!1};n.push(i.data)}return{valid:!0,data:n}}return n===M.date&&r===M.date&&+e==+t?{valid:!0,data:e}:{valid:!1}}var Ls=class extends B{_parse(e){let{status:t,ctx:n}=this._processInputParams(e),r=(e,r)=>{if(Uo(e)||Uo(r))return F;let i=Is(e.value,r.value);return i.valid?((Wo(e)||Wo(r))&&t.dirty(),{status:t.value,value:i.data}):(P(n,{code:N.invalid_intersection_types}),F)};return n.common.async?Promise.all([this._def.left._parseAsync({data:n.data,path:n.path,parent:n}),this._def.right._parseAsync({data:n.data,path:n.path,parent:n})]).then(([e,t])=>r(e,t)):r(this._def.left._parseSync({data:n.data,path:n.path,parent:n}),this._def.right._parseSync({data:n.data,path:n.path,parent:n}))}};Ls.create=(e,t,n)=>new Ls({left:e,right:t,typeName:V.ZodIntersection,...z(n)});var Rs=class e extends B{_parse(e){let{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==M.array)return P(n,{code:N.invalid_type,expected:M.array,received:n.parsedType}),F;if(n.data.length<this._def.items.length)return P(n,{code:N.too_small,minimum:this._def.items.length,inclusive:!0,exact:!1,type:`array`}),F;!this._def.rest&&n.data.length>this._def.items.length&&(P(n,{code:N.too_big,maximum:this._def.items.length,inclusive:!0,exact:!1,type:`array`}),t.dirty());let r=[...n.data].map((e,t)=>{let r=this._def.items[t]||this._def.rest;return r?r._parse(new L(n,e,n.path,t)):null}).filter(e=>!!e);return n.common.async?Promise.all(r).then(e=>Bo.mergeArray(t,e)):Bo.mergeArray(t,r)}get items(){return this._def.items}rest(t){return new e({...this._def,rest:t})}};Rs.create=(e,t)=>{if(!Array.isArray(e))throw Error(`You must pass an array of schemas to z.tuple([ ... ])`);return new Rs({items:e,typeName:V.ZodTuple,rest:null,...z(t)})};var zs=class e extends B{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){let{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==M.object)return P(n,{code:N.invalid_type,expected:M.object,received:n.parsedType}),F;let r=[],i=this._def.keyType,a=this._def.valueType;for(let e in n.data)r.push({key:i._parse(new L(n,e,n.path,e)),value:a._parse(new L(n,n.data[e],n.path,e)),alwaysSet:e in n.data});return n.common.async?Bo.mergeObjectAsync(t,r):Bo.mergeObjectSync(t,r)}get element(){return this._def.valueType}static create(t,n,r){return n instanceof B?new e({keyType:t,valueType:n,typeName:V.ZodRecord,...z(r)}):new e({keyType:_s.create(),valueType:t,typeName:V.ZodRecord,...z(n)})}},Bs=class extends B{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){let{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==M.map)return P(n,{code:N.invalid_type,expected:M.map,received:n.parsedType}),F;let r=this._def.keyType,i=this._def.valueType,a=[...n.data.entries()].map(([e,t],a)=>({key:r._parse(new L(n,e,n.path,[a,`key`])),value:i._parse(new L(n,t,n.path,[a,`value`]))}));if(n.common.async){let e=new Map;return Promise.resolve().then(async()=>{for(let n of a){let r=await n.key,i=await n.value;if(r.status===`aborted`||i.status===`aborted`)return F;(r.status===`dirty`||i.status===`dirty`)&&t.dirty(),e.set(r.value,i.value)}return{status:t.value,value:e}})}{let e=new Map;for(let n of a){let r=n.key,i=n.value;if(r.status===`aborted`||i.status===`aborted`)return F;(r.status===`dirty`||i.status===`dirty`)&&t.dirty(),e.set(r.value,i.value)}return{status:t.value,value:e}}}};Bs.create=(e,t,n)=>new Bs({valueType:t,keyType:e,typeName:V.ZodMap,...z(n)});var Vs=class e extends B{_parse(e){let{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==M.set)return P(n,{code:N.invalid_type,expected:M.set,received:n.parsedType}),F;let r=this._def;r.minSize!==null&&n.data.size<r.minSize.value&&(P(n,{code:N.too_small,minimum:r.minSize.value,type:`set`,inclusive:!0,exact:!1,message:r.minSize.message}),t.dirty()),r.maxSize!==null&&n.data.size>r.maxSize.value&&(P(n,{code:N.too_big,maximum:r.maxSize.value,type:`set`,inclusive:!0,exact:!1,message:r.maxSize.message}),t.dirty());let i=this._def.valueType;function a(e){let n=new Set;for(let r of e){if(r.status===`aborted`)return F;r.status===`dirty`&&t.dirty(),n.add(r.value)}return{status:t.value,value:n}}let o=[...n.data.values()].map((e,t)=>i._parse(new L(n,e,n.path,t)));return n.common.async?Promise.all(o).then(e=>a(e)):a(o)}min(t,n){return new e({...this._def,minSize:{value:t,message:I.toString(n)}})}max(t,n){return new e({...this._def,maxSize:{value:t,message:I.toString(n)}})}size(e,t){return this.min(e,t).max(e,t)}nonempty(e){return this.min(1,e)}};Vs.create=(e,t)=>new Vs({valueType:e,minSize:null,maxSize:null,typeName:V.ZodSet,...z(t)});var Hs=class e extends B{constructor(){super(...arguments),this.validate=this.implement}_parse(e){let{ctx:t}=this._processInputParams(e);if(t.parsedType!==M.function)return P(t,{code:N.invalid_type,expected:M.function,received:t.parsedType}),F;function n(e,n){return zo({data:e,path:t.path,errorMaps:[t.common.contextualErrorMap,t.schemaErrorMap,Ro(),Io].filter(e=>!!e),issueData:{code:N.invalid_arguments,argumentsError:n}})}function r(e,n){return zo({data:e,path:t.path,errorMaps:[t.common.contextualErrorMap,t.schemaErrorMap,Ro(),Io].filter(e=>!!e),issueData:{code:N.invalid_return_type,returnTypeError:n}})}let i={errorMap:t.common.contextualErrorMap},a=t.data;if(this._def.returns instanceof Js){let e=this;return Ho(async function(...t){let o=new Fo([]),s=await e._def.args.parseAsync(t,i).catch(e=>{throw o.addIssue(n(t,e)),o}),c=await Reflect.apply(a,this,s);return await e._def.returns._def.type.parseAsync(c,i).catch(e=>{throw o.addIssue(r(c,e)),o})})}{let e=this;return Ho(function(...t){let o=e._def.args.safeParse(t,i);if(!o.success)throw new Fo([n(t,o.error)]);let s=Reflect.apply(a,this,o.data),c=e._def.returns.safeParse(s,i);if(!c.success)throw new Fo([r(s,c.error)]);return c.data})}}parameters(){return this._def.args}returnType(){return this._def.returns}args(...t){return new e({...this._def,args:Rs.create(t).rest(Ds.create())})}returns(t){return new e({...this._def,returns:t})}implement(e){return this.parse(e)}strictImplement(e){return this.parse(e)}static create(t,n,r){return new e({args:t||Rs.create([]).rest(Ds.create()),returns:n||Ds.create(),typeName:V.ZodFunction,...z(r)})}},Us=class extends B{get schema(){return this._def.getter()}_parse(e){let{ctx:t}=this._processInputParams(e);return this._def.getter()._parse({data:t.data,path:t.path,parent:t})}};Us.create=(e,t)=>new Us({getter:e,typeName:V.ZodLazy,...z(t)});var Ws=class extends B{_parse(e){if(e.data!==this._def.value){let t=this._getOrReturnCtx(e);return P(t,{received:t.data,code:N.invalid_literal,expected:this._def.value}),F}return{status:`valid`,value:e.data}}get value(){return this._def.value}};Ws.create=(e,t)=>new Ws({value:e,typeName:V.ZodLiteral,...z(t)});function Gs(e,t){return new Ks({values:e,typeName:V.ZodEnum,...z(t)})}var Ks=class e extends B{_parse(e){if(typeof e.data!=`string`){let t=this._getOrReturnCtx(e),n=this._def.values;return P(t,{expected:j.joinValues(n),received:t.parsedType,code:N.invalid_type}),F}if(this._cache||=new Set(this._def.values),!this._cache.has(e.data)){let t=this._getOrReturnCtx(e),n=this._def.values;return P(t,{received:t.data,code:N.invalid_enum_value,options:n}),F}return Ho(e.data)}get options(){return this._def.values}get enum(){let e={};for(let t of this._def.values)e[t]=t;return e}get Values(){let e={};for(let t of this._def.values)e[t]=t;return e}get Enum(){let e={};for(let t of this._def.values)e[t]=t;return e}extract(t,n=this._def){return e.create(t,{...this._def,...n})}exclude(t,n=this._def){return e.create(this.options.filter(e=>!t.includes(e)),{...this._def,...n})}};Ks.create=Gs;var qs=class extends B{_parse(e){let t=j.getValidEnumValues(this._def.values),n=this._getOrReturnCtx(e);if(n.parsedType!==M.string&&n.parsedType!==M.number){let e=j.objectValues(t);return P(n,{expected:j.joinValues(e),received:n.parsedType,code:N.invalid_type}),F}if(this._cache||=new Set(j.getValidEnumValues(this._def.values)),!this._cache.has(e.data)){let e=j.objectValues(t);return P(n,{received:n.data,code:N.invalid_enum_value,options:e}),F}return Ho(e.data)}get enum(){return this._def.values}};qs.create=(e,t)=>new qs({values:e,typeName:V.ZodNativeEnum,...z(t)});var Js=class extends B{unwrap(){return this._def.type}_parse(e){let{ctx:t}=this._processInputParams(e);return t.parsedType!==M.promise&&t.common.async===!1?(P(t,{code:N.invalid_type,expected:M.promise,received:t.parsedType}),F):Ho((t.parsedType===M.promise?t.data:Promise.resolve(t.data)).then(e=>this._def.type.parseAsync(e,{path:t.path,errorMap:t.common.contextualErrorMap})))}};Js.create=(e,t)=>new Js({type:e,typeName:V.ZodPromise,...z(t)});var Ys=class extends B{innerType(){return this._def.schema}sourceType(){return this._def.schema._def.typeName===V.ZodEffects?this._def.schema.sourceType():this._def.schema}_parse(e){let{status:t,ctx:n}=this._processInputParams(e),r=this._def.effect||null,i={addIssue:e=>{P(n,e),e.fatal?t.abort():t.dirty()},get path(){return n.path}};if(i.addIssue=i.addIssue.bind(i),r.type===`preprocess`){let e=r.transform(n.data,i);if(n.common.async)return Promise.resolve(e).then(async e=>{if(t.value===`aborted`)return F;let r=await this._def.schema._parseAsync({data:e,path:n.path,parent:n});return r.status===`aborted`?F:r.status===`dirty`||t.value===`dirty`?Vo(r.value):r});{if(t.value===`aborted`)return F;let r=this._def.schema._parseSync({data:e,path:n.path,parent:n});return r.status===`aborted`?F:r.status===`dirty`||t.value===`dirty`?Vo(r.value):r}}if(r.type===`refinement`){let e=e=>{let t=r.refinement(e,i);if(n.common.async)return Promise.resolve(t);if(t instanceof Promise)throw Error(`Async refinement encountered during synchronous parse operation. Use .parseAsync instead.`);return e};if(n.common.async===!1){let r=this._def.schema._parseSync({data:n.data,path:n.path,parent:n});return r.status===`aborted`?F:(r.status===`dirty`&&t.dirty(),e(r.value),{status:t.value,value:r.value})}return this._def.schema._parseAsync({data:n.data,path:n.path,parent:n}).then(n=>n.status===`aborted`?F:(n.status===`dirty`&&t.dirty(),e(n.value).then(()=>({status:t.value,value:n.value}))))}if(r.type===`transform`){if(n.common.async===!1){let e=this._def.schema._parseSync({data:n.data,path:n.path,parent:n});if(!Go(e))return F;let a=r.transform(e.value,i);if(a instanceof Promise)throw Error(`Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.`);return{status:t.value,value:a}}return this._def.schema._parseAsync({data:n.data,path:n.path,parent:n}).then(e=>Go(e)?Promise.resolve(r.transform(e.value,i)).then(e=>({status:t.value,value:e})):F)}j.assertNever(r)}};Ys.create=(e,t,n)=>new Ys({schema:e,typeName:V.ZodEffects,effect:t,...z(n)}),Ys.createWithPreprocess=(e,t,n)=>new Ys({schema:t,effect:{type:`preprocess`,transform:e},typeName:V.ZodEffects,...z(n)});var Xs=class extends B{_parse(e){return this._getType(e)===M.undefined?Ho(void 0):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}};Xs.create=(e,t)=>new Xs({innerType:e,typeName:V.ZodOptional,...z(t)});var Zs=class extends B{_parse(e){return this._getType(e)===M.null?Ho(null):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}};Zs.create=(e,t)=>new Zs({innerType:e,typeName:V.ZodNullable,...z(t)});var Qs=class extends B{_parse(e){let{ctx:t}=this._processInputParams(e),n=t.data;return t.parsedType===M.undefined&&(n=this._def.defaultValue()),this._def.innerType._parse({data:n,path:t.path,parent:t})}removeDefault(){return this._def.innerType}};Qs.create=(e,t)=>new Qs({innerType:e,typeName:V.ZodDefault,defaultValue:typeof t.default==`function`?t.default:()=>t.default,...z(t)});var $s=class extends B{_parse(e){let{ctx:t}=this._processInputParams(e),n={...t,common:{...t.common,issues:[]}},r=this._def.innerType._parse({data:n.data,path:n.path,parent:{...n}});return Ko(r)?r.then(e=>({status:`valid`,value:e.status===`valid`?e.value:this._def.catchValue({get error(){return new Fo(n.common.issues)},input:n.data})})):{status:`valid`,value:r.status===`valid`?r.value:this._def.catchValue({get error(){return new Fo(n.common.issues)},input:n.data})}}removeCatch(){return this._def.innerType}};$s.create=(e,t)=>new $s({innerType:e,typeName:V.ZodCatch,catchValue:typeof t.catch==`function`?t.catch:()=>t.catch,...z(t)});var ec=class extends B{_parse(e){if(this._getType(e)!==M.nan){let t=this._getOrReturnCtx(e);return P(t,{code:N.invalid_type,expected:M.nan,received:t.parsedType}),F}return{status:`valid`,value:e.data}}};ec.create=e=>new ec({typeName:V.ZodNaN,...z(e)});var tc=class extends B{_parse(e){let{ctx:t}=this._processInputParams(e),n=t.data;return this._def.type._parse({data:n,path:t.path,parent:t})}unwrap(){return this._def.type}},nc=class e extends B{_parse(e){let{status:t,ctx:n}=this._processInputParams(e);if(n.common.async)return(async()=>{let e=await this._def.in._parseAsync({data:n.data,path:n.path,parent:n});return e.status===`aborted`?F:e.status===`dirty`?(t.dirty(),Vo(e.value)):this._def.out._parseAsync({data:e.value,path:n.path,parent:n})})();{let e=this._def.in._parseSync({data:n.data,path:n.path,parent:n});return e.status===`aborted`?F:e.status===`dirty`?(t.dirty(),{status:`dirty`,value:e.value}):this._def.out._parseSync({data:e.value,path:n.path,parent:n})}}static create(t,n){return new e({in:t,out:n,typeName:V.ZodPipeline})}},rc=class extends B{_parse(e){let t=this._def.innerType._parse(e),n=e=>(Go(e)&&(e.value=Object.freeze(e.value)),e);return Ko(t)?t.then(e=>n(e)):n(t)}unwrap(){return this._def.innerType}};rc.create=(e,t)=>new rc({innerType:e,typeName:V.ZodReadonly,...z(t)}),Ms.lazycreate;var V;(function(e){e.ZodString=`ZodString`,e.ZodNumber=`ZodNumber`,e.ZodNaN=`ZodNaN`,e.ZodBigInt=`ZodBigInt`,e.ZodBoolean=`ZodBoolean`,e.ZodDate=`ZodDate`,e.ZodSymbol=`ZodSymbol`,e.ZodUndefined=`ZodUndefined`,e.ZodNull=`ZodNull`,e.ZodAny=`ZodAny`,e.ZodUnknown=`ZodUnknown`,e.ZodNever=`ZodNever`,e.ZodVoid=`ZodVoid`,e.ZodArray=`ZodArray`,e.ZodObject=`ZodObject`,e.ZodUnion=`ZodUnion`,e.ZodDiscriminatedUnion=`ZodDiscriminatedUnion`,e.ZodIntersection=`ZodIntersection`,e.ZodTuple=`ZodTuple`,e.ZodRecord=`ZodRecord`,e.ZodMap=`ZodMap`,e.ZodSet=`ZodSet`,e.ZodFunction=`ZodFunction`,e.ZodLazy=`ZodLazy`,e.ZodLiteral=`ZodLiteral`,e.ZodEnum=`ZodEnum`,e.ZodEffects=`ZodEffects`,e.ZodNativeEnum=`ZodNativeEnum`,e.ZodOptional=`ZodOptional`,e.ZodNullable=`ZodNullable`,e.ZodDefault=`ZodDefault`,e.ZodCatch=`ZodCatch`,e.ZodPromise=`ZodPromise`,e.ZodBranded=`ZodBranded`,e.ZodPipeline=`ZodPipeline`,e.ZodReadonly=`ZodReadonly`})(V||={});var H=_s.create,ic=ys.create;ec.create,bs.create;var ac=xs.create;Ss.create,Cs.create,ws.create;var oc=Ts.create;Es.create,Ds.create,Os.create,ks.create;var U=As.create,W=Ms.create;Ms.strictCreate,Ns.create,Fs.create,Ls.create,Rs.create,zs.create,Bs.create,Vs.create,Hs.create,Us.create;var G=Ws.create,sc=Ks.create;qs.create,Js.create,Ys.create,Xs.create,Zs.create,Ys.createWithPreprocess,nc.create;var cc=W({storedOrigin:G(`FROZEN_VERIFIER`),displayLineage:sc([`VERBATIM_FROZEN_VERIFIER`,`DERIVED_FROM_FROZEN_VERIFIER`])}).strict();function lc(){return cc.parse({storedOrigin:`FROZEN_VERIFIER`,displayLineage:`VERBATIM_FROZEN_VERIFIER`})}function uc(e){if(e.challenge.origin!==`FROZEN_VERIFIER`)throw Error(`Challenge display lineage keeps the stored FROZEN_VERIFIER origin and does not reclassify it.`);return{...cc.parse({storedOrigin:e.challenge.origin,displayLineage:`DERIVED_FROM_FROZEN_VERIFIER`}),answers:e.challenge.answers}}function dc(e){return e.cl_id??e.ccb_id??`unkeyed-claim`}function fc(e){let t=[];for(let n of e.scenarios)for(let e of n.claims){let n=dc(e),r=e.verifier_evidence;r.evidence_id&&r.stored_quote&&t.push({evidenceId:r.evidence_id,quote:r.stored_quote,origin:r.origin,recordRole:`verifier_evidence`,publicationDate:r.publication_date??null,claimKey:n});for(let r of e.demonstrator_card?.evidence??[])r.record_id&&r.evidence_span&&t.push({evidenceId:r.record_id,quote:r.evidence_span,origin:e.demonstrator_card?.origin??`FROZEN_VERIFIER`,recordRole:`demonstrator_card`,publicationDate:r.publication_date,claimKey:n});e.profile_adjunct&&t.push({evidenceId:e.profile_adjunct.evidence_id,quote:e.profile_adjunct.stored_quote,origin:e.profile_adjunct.origin,recordRole:`profile_adjunct`,publicationDate:e.profile_adjunct.evidence_card.publication_date,claimKey:n})}return t}function pc(e,t){return fc(e).filter(e=>e.evidenceId===t)}function mc(e){let t=new Set;e.verifier_evidence.evidence_id&&t.add(e.verifier_evidence.evidence_id);for(let n of e.verifier_evidence.evidence_ids??[])t.add(n);for(let n of e.frozen_experiment_c?.evidence_ids??[])t.add(n);return[...t]}function hc(e,t){let n=dc(t),r=[];for(let i of mc(t)){let a=pc(e,i).filter(e=>e.recordRole!==`profile_adjunct`),o=t.verifier_evidence.stored_quote,s=o?a.find(e=>e.quote===o):a[0];if(!s||s.recordRole===`profile_adjunct`)throw Error(`Evidence id ${i} on ${n} does not resolve to a snapshot verifier excerpt.`);r.push(s)}let i=null;if(t.profile_adjunct){let n=t.profile_adjunct.evidence_id,r=pc(e,n).find(e=>e.recordRole===`profile_adjunct`&&e.quote===t.profile_adjunct?.stored_quote);if(!r)throw Error(`Profile adjunct ${n} does not resolve from the snapshot.`);i=r}if(t.verifier_evidence.stored_quote&&r.length===0)throw Error(`Stored quote on ${n} has no evidence id in the snapshot.`);return{claimKey:n,status:r.length===0&&i===null?`no_excerpt`:`resolved`,verifier:r,profileAdjunct:i}}var gc=`{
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
`,_c={sourcePath:`pitch-tank-review-package/02_POC_DATA_BUNDLE.json`,sourceSha256:`103a5044a7d4ecd94b6a84d40a1f2ac0dbef9a609da0f9942b9a44023f148cdc`,snapshotSha256:`103a5044a7d4ecd94b6a84d40a1f2ac0dbef9a609da0f9942b9a44023f148cdc`,baselineSignature:`c8aed7f87b12e30e023e36b1d1268264a43be48fc39a0577df9fb4c2bdd65a79`,bundleVersion:`cti-evidence-studio-pitch-tank-review`,profileFunctionVersion:`0.1`,syncedAt:`2026-12-09T02:45:40.956Z`},vc=[`FROZEN_VERIFIER`,`JUSTIFICATION_PROFILE`,`PUBLIC_SOURCE`,`BENCHMARK_GOLD`,`ILLUSTRATIVE_UI`,`HUMAN_INPUT`,`CONCEPTUAL_FUTURE`,`REGISTERED_EXACT_TEMPLATE`],yc={FROZEN_VERIFIER:{practitioner:`Frozen verifier result`,technical:`Frozen verifier`,badge:`Verifier result`},JUSTIFICATION_PROFILE:{practitioner:`Justification profile`,technical:`Justification profile`},PUBLIC_SOURCE:{practitioner:`Public evidence`,technical:`Public source`},BENCHMARK_GOLD:{practitioner:`Benchmark reference`,technical:`Benchmark gold`},ILLUSTRATIVE_UI:{practitioner:`Illustrative AI`,technical:`Illustrative UI`},HUMAN_INPUT:{practitioner:`Human review`,technical:`Human input`},CONCEPTUAL_FUTURE:{practitioner:`Future capability`,technical:`Conceptual future`},REGISTERED_EXACT_TEMPLATE:{practitioner:`Registered claim`,technical:`Registered exact template`}},bc={illustrative_ai:`Illustrative AI`,synthetic_scenario:`Synthetic scenario`,curated_mapping:`Curated mapping`},xc=[`SUPPORTED`,`SOURCE_SUPPORTED`,`PARTIALLY_SUPPORTED`,`CONTRADICTED`,`UNRESOLVED`,`NO_ANSWER`,`INSUFFICIENT_COVERAGE`],Sc={SUPPORTED:`Supported`,SOURCE_SUPPORTED:`Source-supported`,PARTIALLY_SUPPORTED:`Partially supported`,CONTRADICTED:`Contradicted`,UNRESOLVED:`Unresolved`,NO_ANSWER:`No answer`,INSUFFICIENT_COVERAGE:`Insufficient coverage`},Cc={SOURCE_SUPPORTED:`A named source states this; universal acceptance is not established.`,PARTIALLY_SUPPORTED:`One component has support; a material dependency remains unresolved.`,UNRESOLVED:`The available evidence does not decide the claim.`,NO_ANSWER:`The governed system does not produce the requested answer.`,INSUFFICIENT_COVERAGE:`Required evidence or capability is absent; the claim is not contradicted.`},wc=`No practitioner-facing recorded result is available for this registered claim.`,Tc={frozen_experiment_c:`Frozen Experiment C`,recorded_demonstrator_result:`Recorded demonstrator result`,registered_expected_verdict:`Registered expected verdict`,benchmark_gold:`Benchmark gold`,no_recorded_result:`No recorded result`},Ec=sc(vc),Dc=sc(xc),K=H().nullable(),Oc=W({origin:G(`REGISTERED_EXACT_TEMPLATE`),record_kind:H(),subject:H(),predicate:H(),object:H(),source_scope:K,identity_scope:K,temporal_scope:K,modality:K,check_template:H()}).strict(),kc=W({record_kind:H(),origin:G(`REGISTERED_EXACT_TEMPLATE`),cl_id:H(),exact_text:H(),registered_expected_verdict:Dc,exact_ccb_match:K,frozen_verifier_verdict:Dc.nullable(),frozen_match_is_exact_template:ac(),propositions:U(Oc),wording_rule:H()}).strict(),Ac=W({origin:G(`FROZEN_VERIFIER`),source_file:H(),verdict:Dc,matched_claim_specification:K,component_verdicts:U(Dc),evidence_ids:U(H()),assertion_ids:U(H()),unresolved_dependencies:U(H()),execution_time_ms:ic(),execution_error:oc(),named_organizations:U(H()),explanation:H()}).strict(),jc=W({record_kind:H(),origin:G(`BENCHMARK_GOLD`),claim_id:H(),category:H(),gold_verdict:Dc,claim_text:H(),rationale:H(),expected_verification_notes:H(),supporting_source_ids:U(H()),supporting_evidence_ids:U(H()),supporting_assertion_ids:U(H()),unresolved_dependencies:U(H()),reports_involved:U(H()),catalog_records_involved:U(H()),exact_cl_match:K,template_relation:H(),frozen_verifier:Ac,label_agreement_note:H()}).strict(),Mc=W({cl_id:H(),ccb_id:H(),exact_text:H(),origin:Ec}).strict(),Nc=W({subject:H(),predicate:H(),object:H(),verdict:Dc,explanation:H(),evidence_ids:U(H()),assertion_ids:U(H()),lifecycle_state:K,unresolved_dependencies:U(H()),conflicting_assertions:U(H())}).strict(),Pc=W({origin:G(`FROZEN_VERIFIER`),source_file:H(),record_kind:H(),claim_id:H(),raw_input:W({claim_id:H(),claim_text:H(),verifier_mode:H()}).strict(),matched_claim_specification:K,proposition_checks:U(Nc),component_verdicts:U(Dc),verdict:Dc,evidence_ids:U(H()),assertion_ids:U(H()),unresolved_dependencies:U(H()),explanation:H(),execution_time_ms:ic(),execution_error:oc(),named_organizations:U(H())}).strict(),Fc=W({subject:H(),predicate:H(),object:H(),verdict:Dc,assertion_ids:U(H()),lifecycle_state:K,modality:K,identity_scope:K,temporal_scope:K,unresolved_dependencies:U(H()),conflicting_assertions:U(H())}).strict(),Ic=W({proposition:H(),record_id:H().optional(),source_report:K,publication_date:K,evidence_span:K,source_authority:K,lifecycle_state:K,source_modality:K}).strict(),Lc=W({origin:Ec,source_file:H(),record_kind:H(),claim_id:H(),text:H(),expected:Dc,actual:Dc,explanation:H(),evidence:U(Ic),propositions:U(Fc)}).strict(),Rc=W({evidence_support:H(),source_support:H(),identity_certainty:H(),temporal_validity:H(),conflict_state:H(),validation_state:H()}).strict(),zc=W({experiment_d_capture:W({origin:G(`JUSTIFICATION_PROFILE`),source_file:H(),record_kind:H(),claim_id:H(),verdict:Dc,evidence_ids:U(H()),assertion_ids:U(H()),dimensions:Rc,unresolved_dependencies:U(H()),rationale:H(),review_status:H()}).strict(),experiment_d_raw_profile:W({origin:G(`JUSTIFICATION_PROFILE`),source_file:H(),record_kind:H(),claim_id:H(),baseline_signature:H(),verdict:Dc,evidence_support:H(),source_support:H(),identity_certainty:H(),temporal_validity:H(),conflict_state:H(),validation_state:H(),supporting_evidence_ids:U(H()),supporting_assertion_ids:U(H()),source_authorities:U(H()),unresolved_dependencies:U(H()),review_status:H(),profile_function_version:H(),rationale:H()}).strict().nullable(),availability_note:H()}).strict(),Bc=W({origin:G(`FROZEN_VERIFIER`),cited_by:H(),stored_quote:K.optional(),evidence_id:K.optional(),evidence_ids:U(H()).optional(),assertion_id:K.optional(),assertion_ids:U(H()).optional(),publication_date:K.optional(),observation_or_event_date:oc().optional(),lifecycle_state:K.optional(),source_report_id:K.optional(),validation_state_from_profile:K.optional(),modality_on_frozen_card:oc().optional(),factuality_on_frozen_card:oc().optional(),modality_recorded_by_loader:H().optional(),factuality_recorded_by_loader:H().optional(),source_scope_from_loader:H().optional(),source_authority_on_card:H().optional(),display_caution:H().optional(),named_organizations:U(H()).optional(),matched_claim_specification:oc().optional()}).strict(),Vc=W({origin:Ec,record_kind:H(),cited_by_verifier:ac(),cited_by_profile:ac(),lifecycle_label:H(),quote_status:H(),quote_repair:ac(),stored_quote:H(),quote_source:W({origin:Ec,source_file:H(),demonstrator_claim:H(),note:H()}).strict(),evidence_card:W({origin:Ec,proposition:H(),record_id:H(),source_report:K,publication_date:K,evidence_span:K,source_authority:K,lifecycle_state:K,source_modality:K}).strict(),evidence_id:H(),assertion_id:H(),conflict_state_in_profile:H(),must_not_display_as:U(H())}).strict(),Hc=W({origin:Ec,record_kind:H(),assertion_id:H(),predicate:H(),lifecycle_state:H(),modality:H(),factuality:H(),source_scope:H(),authority:H(),review_required:ac(),source_code:H(),caution:H(),citation_role:H().optional()}).strict(),Uc=W({origin:Ec,record_kind:H(),answers:W({why_not_stronger:H(),weakest_link:H(),missing_evidence:H(),additional_profile_context:H()}).strict()}).strict(),Wc=W({origin:G(`BENCHMARK_GOLD`),record_kind:H(),claim_id:H(),category:H(),gold_verdict:Dc,claim_text:H(),rationale:H(),expected_verification_notes:H(),supporting_source_ids:U(H()),supporting_evidence_ids:U(H()),supporting_assertion_ids:U(H()),unresolved_dependencies:U(H()),reports_involved:U(H()),catalog_records_involved:U(H())}).strict(),Gc=W({role:H(),cl_id:K,ccb_id:K,verifier_mode:H(),exact_template_badge:ac(),registered_template:kc.nullable().optional(),benchmark_gold:Wc.nullable(),demonstrator_card:Lc.nullable(),frozen_experiment_c:Pc.nullable(),justification_profile:zc.nullable(),verifier_evidence:Bc,profile_adjunct:Vc.nullable(),loader_assertion_properties:U(Hc).optional(),challenge:Uc,ccb_absence_note:H().optional(),display_rule:H().optional(),near_template:H().optional(),near_template_exact_text:H().optional(),template_relation:H().optional()}).strict(),Kc=W({scenario_id:H(),title:H(),origin:G(`ILLUSTRATIVE_UI`),guided:G(!0),illustrative_ai_assessment:W({origin:G(`ILLUSTRATIVE_UI`),produced_by_repository_model:G(!1),text:H(),overclaim_note:H()}).strict(),evidence_qualified_wording:W({origin:G(`ILLUSTRATIVE_UI`),human_review_required:G(!0),produced_by_repository_model:G(!1),text:H()}).strict(),claims:U(Gc),boundary_statement:H().optional()}).strict(),qc=W({field:H(),plain_name:H(),allowed:U(H())}).strict(),Jc=W({sourcePath:G(`pitch-tank-review-package/02_POC_DATA_BUNDLE.json`),sourceSha256:H().regex(/^[a-f0-9]{64}$/),snapshotSha256:H().regex(/^[a-f0-9]{64}$/),baselineSignature:H().regex(/^[a-f0-9]{64}$/),bundleVersion:H().min(1),profileFunctionVersion:H().min(1),syncedAt:H().datetime()}).strict(),Yc=W({package_metadata:W({package_id:H(),product_name:H(),purpose:H(),neo4j_contacted:G(!1),llm_contacted:G(!1),experiment_c_rerun:G(!1),quotations_repaired:G(!1),graph_writes_in_source_captures:G(0),baseline_signature:H(),profile_function_version:H(),review_status_on_frozen_profiles:H(),verifier:H(),verifier_mode:H(),experiment_c_executed_at:H(),experiment_c_file:H(),experiment_d_capture_file:H(),experiment_d_raw_file:H(),experiment_d_raw_claim_ids:U(H()),demonstrator_results_file:H(),benchmark_file:H(),template_code:H(),shared_benchmark_provenance:W({benchmark_version:H(),creation_date:H(),graph_baseline_version:H(),cti_kg_baseline_signature:H(),semantic_export_dataset_ids:U(H()),source_reports:U(H()),catalog_records:U(H()),note:H()}).strict(),origin_tokens:U(Ec),illustrative_copy_statement:H()}).strict(),system_boundaries:W({origin:Ec,static_read_only_demonstration:G(!0),live_neo4j:G(!1),live_llm:G(!1),arbitrary_free_text_verification:G(!1),graph_writes_during_verification:G(!1),operational_action:G(!1),private_telemetry:G(!1),numeric_trust_score:G(!1),exact_string_required_for_legacy_verifier:G(!0),general_parser_status_for_ccb_018:W({origin:Ec,note:H(),mode:H(),status:H(),parser_confidence_category:H(),verdict:oc(),reason:H()}).strict()}).strict(),verdict_vocabulary:U(W({code:Dc,plain_name:H(),colour_token:H(),meaning:H()}).strict()),justification_vocabulary:W({origin:Ec,profile_function_version:H(),not_a_probability:G(!0),must_not_become_numeric_trust_score:G(!0),dimensions:W({E:qc,S:qc,I:qc,T:qc,C:qc,V:qc}).strict(),copied_versus_computed:W({copied_from_gold:U(H()),computed_by_profile_rules:U(H()),"hardcoded_adjunct_for_CCB-018_only":U(H()),constants:W({review_status:H(),profile_function_version:H(),baseline_signature:H()}).strict(),stale_policy:H()}).strict()}).strict(),source_records:U(W({origin:G(`PUBLIC_SOURCE`),record_kind:H(),source_report_id:H(),canonical_url:H(),observation_or_event_date:K,quotation_caution:H(),public_display:H(),title:H().optional(),publisher:H().optional(),publication_date:K.optional(),retrieved_at_recorded_by_loader:H().optional(),source_code:H().optional(),observation_date_caution:H().optional(),publisher_acquisition_template:H().optional(),title_in_acquisition_template:H().optional(),title_caution:H().optional(),publisher_in_acquisition_template:H().optional(),publication_date_in_acquisition_template:H().optional(),publication_date_on_frozen_evidence_card:K.optional(),source_files:U(H()).optional()}).strict()),claim_library:W({demonstrator_claims_exact_count:ic().int(),benchmark_claims_exact_count:ic().int(),exact_cl_to_ccb_mapping_count:ic().int(),demonstrator_claims:U(kc),benchmark_claims:U(jc),exact_cl_to_ccb_mapping:U(Mc)}).strict(),scenarios:U(Kc),ui_copy:W({origin:Ec,product_name:H(),hero:H(),boundary_notice:H(),prototype_notices:U(H()),legend:U(W({token:H(),label:H()}).strict()),pages:U(H()),never_display_as_established:U(H())}).strict(),design_tokens:W({origin:Ec,canvas:H(),navy:H(),ink:H(),teal:H(),amber:H(),coral:H(),slate:H(),purple:H(),green:H(),no_answer:H(),partial:H(),source_supported:H(),focus:H(),motion_ms:ic()}).strict(),review_options:W({origin:G(`HUMAN_INPUT`),persistence:H(),intended_use:U(H()),human_decision:U(H()),graph_write:G(!1),operational_action:G(!1)}).strict(),data_lineage:U(W({field:H(),source_repository_file:H(),source_path:H(),kind:H(),public_display:H(),caution:H()}).strict()),known_limitations:U(H())}).strict().superRefine((e,t)=>{let n=e.claim_library;n.demonstrator_claims.length!==n.demonstrator_claims_exact_count&&t.addIssue({code:N.custom,message:`Demonstrator claim count does not match demonstrator_claims_exact_count.`,path:[`claim_library`,`demonstrator_claims`]}),n.benchmark_claims.length!==n.benchmark_claims_exact_count&&t.addIssue({code:N.custom,message:`Benchmark claim count does not match benchmark_claims_exact_count.`,path:[`claim_library`,`benchmark_claims`]}),n.exact_cl_to_ccb_mapping.length!==n.exact_cl_to_ccb_mapping_count&&t.addIssue({code:N.custom,message:`Exact mapping count does not match exact_cl_to_ccb_mapping_count.`,path:[`claim_library`,`exact_cl_to_ccb_mapping`]}),e.verdict_vocabulary.map(e=>e.code).join(`|`)!==xc.join(`|`)&&t.addIssue({code:N.custom,message:`Verdict vocabulary does not match the seven-value verifier vocabulary.`,path:[`verdict_vocabulary`]})});function Xc(e){return e.issues.map(e=>`${e.path.join(`.`)||`(root)`}: ${e.message}`).join(`
`)}var Zc,Qc;function $c(){if(!Zc){let e=JSON.parse(gc),t=Yc.safeParse(e);if(!t.success)throw Error(`Snapshot schema mismatch:\n${Xc(t.error)}`);Zc=t.data}return Zc}function el(){if(!Qc){let e=Jc.safeParse(_c);if(!e.success)throw Error(`Snapshot metadata mismatch:\n${Xc(e.error)}`);Qc=e.data}return Qc}var tl=`Recorded demonstrator result`;function nl(e){return{source:`benchmark_gold`,label:Tc.benchmark_gold,verdict:e,placement:`audit_only`}}function rl(e){return{source:`registered_expected_verdict`,label:Tc.registered_expected_verdict,verdict:e}}function il(e){return{claimKey:e,source:`no_recorded_result`,label:Tc.no_recorded_result,verdict:null,experimentCAvailable:!1,experimentDProfileAvailable:!1,demonstratorResultLabel:null,statements:[],registeredExpectation:null,auditGold:null,goldDisagreesWithRecordedResult:!1}}function al(e){let t=e.auditGold;return{...e,goldDisagreesWithRecordedResult:t!==null&&e.verdict!==null&&t.verdict!==e.verdict}}function ol(e,t){return e.scenarios.flatMap(e=>e.claims).find(e=>e.cl_id===t||e.ccb_id===t)}function sl(e){let t=il(e.cl_id??e.ccb_id??`unkeyed-claim`);return t.experimentCAvailable=e.frozen_experiment_c!==null,t.experimentDProfileAvailable=e.justification_profile!==null,e.frozen_experiment_c?(t.source=`frozen_experiment_c`,t.label=Tc.frozen_experiment_c,t.verdict=e.frozen_experiment_c.verdict):e.demonstrator_card&&(t.source=`recorded_demonstrator_result`,t.label=tl,t.verdict=e.demonstrator_card.actual,t.demonstratorResultLabel=tl,t.statements.push(`Recorded demonstrator result.`,`No Experiment C row and no Experiment D profile are available.`)),e.registered_template&&(t.registeredExpectation=rl(e.registered_template.registered_expected_verdict)),e.benchmark_gold&&(t.auditGold=nl(e.benchmark_gold.gold_verdict)),al(t)}function cl(e,t){let n=e.claim_library.demonstrator_claims.find(e=>e.cl_id===t);if(!n)return null;let r=ol(e,t);if(r){let t=sl(r);if(t.registeredExpectation||=rl(n.registered_expected_verdict),!t.auditGold&&n.exact_ccb_match){let r=e.claim_library.benchmark_claims.find(e=>e.claim_id===n.exact_ccb_match);r&&(t.auditGold=nl(r.gold_verdict))}return al(t)}let i=il(t);if(i.registeredExpectation=rl(n.registered_expected_verdict),n.frozen_verifier_verdict&&(i.source=`frozen_experiment_c`,i.label=Tc.frozen_experiment_c,i.verdict=n.frozen_verifier_verdict,i.experimentCAvailable=!0),n.exact_ccb_match){let t=e.claim_library.benchmark_claims.find(e=>e.claim_id===n.exact_ccb_match);t&&(i.auditGold=nl(t.gold_verdict))}return al(i)}function ll(e,t){let n=ol(e,t);if(n?.frozen_experiment_c||n?.demonstrator_card)return sl(n);let r=e.claim_library.benchmark_claims.find(e=>e.claim_id===t);if(!r)return null;let i=il(t);if(i.source=`frozen_experiment_c`,i.label=Tc.frozen_experiment_c,i.verdict=r.frozen_verifier.verdict,i.experimentCAvailable=!0,i.auditGold=nl(r.gold_verdict),r.exact_cl_match){let t=e.claim_library.demonstrator_claims.find(e=>e.cl_id===r.exact_cl_match);t&&(i.registeredExpectation=rl(t.registered_expected_verdict))}return al(i)}function ul(e=$c()){return{getBundle:()=>e,listDemonstratorClaims:()=>e.claim_library.demonstrator_claims,listBenchmarkClaims:()=>e.claim_library.benchmark_claims,listScenarioClaims:()=>e.scenarios.flatMap(e=>e.claims),practitionerVerdict:t=>{if(t.startsWith(`CL-`))return cl(e,t);if(t.startsWith(`CCB-`))return ll(e,t);let n=ol(e,t);return n?sl(n):null},resolveExcerpts:t=>pc(e,t),guidedExcerpts:t=>hc(e,t),challengeDisplay:e=>uc(e),verbatimFrozenLineage:()=>lc()}}var dl=(0,_.createContext)(null);function fl({children:e}){let t=(0,_.useMemo)(()=>{try{return{provider:ul(),error:null}}catch(e){return{provider:null,error:e instanceof Error?e.message:`Bundle validation failed.`}}},[]);return t.provider?(0,A.jsx)(dl.Provider,{value:t.provider,children:e}):(0,A.jsx)(`p`,{role:`alert`,children:t.error})}function pl(){let e=(0,_.useContext)(dl);if(!e)throw Error(`Evidence provider is not available.`);return e}var ml={SUPPORTED:`supported`,SOURCE_SUPPORTED:`source`,PARTIALLY_SUPPORTED:`partial`,CONTRADICTED:`contradicted`,UNRESOLVED:`unresolved`,NO_ANSWER:`absent`,INSUFFICIENT_COVERAGE:`coverage`};function hl(e,t){return e?ml[e]:t===`organisation_boundary`?`local`:t===`policy_boundary`?`policy`:`entity`}var gl={local:`Local evidence needed`,policy:`Human authority needed`,entity:`Named, not checked`},_l=[{state:`supported`,label:`Supported`,line:`solid underline`,verdict:`SUPPORTED`},{state:`source`,label:`Source-supported`,line:`double underline`,verdict:`SOURCE_SUPPORTED`},{state:`partial`,label:`Partially supported`,line:`dashed underline`,verdict:`PARTIALLY_SUPPORTED`},{state:`unresolved`,label:`Unresolved`,line:`dotted underline`,verdict:`UNRESOLVED`},{state:`local`,label:gl.local,line:`wavy underline`},{state:`policy`,label:gl.policy,line:`underline with a lock`},{state:`entity`,label:gl.entity,line:`thin grey underline`}];function vl(){let e=pl();return Object.fromEntries(Eo.map(t=>[t.id,hl(t.clId?e.practitionerVerdict(t.clId)?.verdict??null:null,t.treatment)]))}function yl({selectedId:e,onSelect:t,emphasis:n,label:r=`Illustrative AI assessment phrases`,interactive:i=!0}){let a=vl();return(0,A.jsxs)(A.Fragment,{children:[i?(0,A.jsx)(`p`,{id:`assessment-sentence`,className:`visually-hidden`,children:yo}):null,(0,A.jsx)(`div`,{role:`group`,"aria-label":r,className:`annotated-assessment`,"data-emphasis":n?`true`:void 0,children:(0,A.jsx)(`p`,{className:`assessment-prose`,children:Eo.map(r=>{let o=a[r.id],s=n?.includes(r.id),c=[`phrase`,`state-${o}`,r.id===e?`phrase-selected`:``,n?s?`phrase-emphasis`:`phrase-muted`:``].filter(Boolean).join(` `),l=(0,A.jsxs)(A.Fragment,{children:[o===`policy`?(0,A.jsx)(ga,{className:`phrase-lock`,"aria-hidden":`true`,size:14}):null,r.text]}),u=i&&t?(0,A.jsx)(`span`,{role:`button`,tabIndex:0,className:c,"data-state":o,"aria-pressed":r.id===e,"aria-label":bo(r.text),onClick:()=>t(r.id),onKeyDown:e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),t(r.id))},children:l}):(0,A.jsx)(`span`,{className:c,"data-state":o,children:l}),d=r.trailing.trimEnd();return(0,A.jsxs)(_.Fragment,{children:[d?(0,A.jsxs)(`span`,{className:`phrase-token`,children:[u,(0,A.jsx)(`span`,{"aria-hidden":i?`true`:void 0,children:d})]}):u,r.trailing.endsWith(` `)?` `:null]},r.id)})})})]})}var bl=[`B`,`C`,`D`,`E`,`F`,`G`],xl=[`B`,`C`,`D`,`E`],Sl=[`F`,`G`],Cl={B:`Source testimony is not universal identity.`,D:`Missing evidence is not contradiction.`,F:`Public CTI does not establish local exposure.`,G:`Evidence does not automatically authorise action.`},wl=`Evidence review explored`,Tl={hunting:`Possible as a qualified lead`,note:`Possible as a qualified lead`,briefing:`Further corroboration required`,customer:`Further corroboration required`,attribution:`Not sufficient for this use`,escalation:`Further corroboration required`,containment:`Not sufficient for this use`,automated:`Operational authority unavailable`},El={hunting:`Exploratory use`,note:`Internal record`,briefing:`Decision-maker audience`,customer:`External communication`,attribution:`Public claim`,escalation:`Senior review`,containment:`Service-affecting recommendation`,automated:`Action path blocked`},Dl=`Illustrative use guidance`,Ol={containment:{earlyTitle:`If acting too early`,delayTitle:`If delaying`,early:[`Service disruption`,`Incorrect containment target`,`Impact on shared dependencies`,`Loss of analyst credibility`],delay:[`Continuing exposure`,`Delayed containment`,`Loss of current evidence`,`Longer attacker dwell time`]},customer:{earlyTitle:`If communicating too early`,delayTitle:`If delaying`,early:[`Overstated attribution`,`Inaccurate customer guidance`,`Reputational impact`],delay:[`Slower customer awareness`,`Delayed protective action`,`Reduced transparency`]},attribution:{earlyTitle:`If attributing too early`,delayTitle:`If withholding`,early:[`Incorrect public claim`,`Diplomatic or reputational consequence`,`Difficult correction`],delay:[`Reduced shared understanding`,`Delayed warning`,`Missed coordination opportunity`]}},kl=`Human decision prompt. These consequences are illustrative. The prototype did not calculate them and does not generate a recommendation.`,Al=`What evidence would change the balance?`,jl=[{id:`void-blizzard`,label:`Void Blizzard`,plain:`Actor name used in the illustrative assessment and in the Microsoft naming assertion.`,scope:`Microsoft, for the naming assertion only`,lifecycle:`PROPOSED`,kind:`Named in verifier evidence`,limitation:`The name is not a globally established identity.`},{id:`laundry-bear`,label:`LAUNDRY BEAR`,plain:`Alias connected to Void Blizzard inside the Microsoft source-naming assertion.`,scope:`Microsoft`,lifecycle:`PROPOSED`,kind:`Verifier evidence`,limitation:`Source testimony is not universal identity.`},{id:`apt28`,label:`APT28`,plain:`Actor name in an unresolved relationship to Void Blizzard.`,scope:`Not established`,lifecycle:`Not accepted`,kind:`Unresolved dependency`,limitation:`Missing evidence is not contradiction.`},{id:`microsoft-report`,label:`Microsoft report`,plain:`Public report that supplies the source-naming evidence.`,scope:`Microsoft`,lifecycle:`Recorded public source`,kind:`Verifier evidence`,limitation:`The report does not establish a universal actor identity.`},{id:`naming-assertion`,label:`Microsoft managed assertion`,plain:`Managed assertion that records Microsoft's source naming.`,scope:`Microsoft`,lifecycle:`PROPOSED`,kind:`Verifier evidence`,limitation:`Lifecycle remains proposed.`},{id:`microsoft-span`,label:`Microsoft evidence span`,plain:`Stored evidence span selected for the source-naming assertion.`,scope:`Microsoft`,lifecycle:`PROPOSED`,kind:`Verifier evidence`,limitation:`The span is shown unchanged from the frozen record.`},{id:`aivd-report`,label:`AIVD/MIVD report`,plain:`Public report used only as additional profile context.`,scope:`AIVD/MIVD`,lifecycle:`PROPOSED`,kind:`Profile context, not verifier evidence`,limitation:`The stored excerpt remains truncated.`},{id:`distinct-from`,label:`Proposed DISTINCT_FROM assertion`,plain:`Proposed profile-context assertion. It is not an accepted contradiction.`,scope:`AIVD/MIVD`,lifecycle:`PROPOSED`,kind:`Profile context, not verifier evidence`,limitation:`Profile context is not promoted to verifier evidence.`},{id:`selected-claim`,label:`Selected claim`,plain:`Registered claim CL-17, the intrusion-set wording under review.`,scope:`Mixed: Microsoft naming is source-scoped; APT28 remains unresolved`,lifecycle:`PROPOSED`,kind:`Registered claim with a frozen verifier result`,limitation:`Partial support is not a settled identity.`}],Ml=[{id:`report-supports-naming`,label:`Microsoft report supports the source-naming assertion`,plain:`The Microsoft report supports the source-naming assertion.`,scope:`Microsoft`,lifecycle:`PROPOSED`,kind:`Verifier evidence`,limitation:`Support is limited to the recorded source naming.`,style:`teal`},{id:`naming-connects-alias`,label:`Source naming connects Void Blizzard and LAUNDRY BEAR within Microsoft scope`,plain:`The source-naming assertion connects Void Blizzard and LAUNDRY BEAR within Microsoft scope.`,scope:`Microsoft`,lifecycle:`PROPOSED`,kind:`Verifier evidence`,limitation:`The connection is source-scoped naming, not a global identity.`,style:`blue`},{id:`apt28-unresolved`,label:`APT28 has an unresolved relationship to Void Blizzard`,plain:`APT28 has an unresolved relationship to Void Blizzard.`,scope:`Not established`,lifecycle:`Not accepted`,kind:`Unresolved dependency`,limitation:`No accepted identity assertion is recorded.`,style:`amber`},{id:`aivd-profile-context`,label:`AIVD/MIVD report supports proposed profile context`,plain:`The AIVD/MIVD report supports a proposed DISTINCT_FROM profile context.`,scope:`AIVD/MIVD`,lifecycle:`PROPOSED`,kind:`Profile context, not verifier evidence`,limitation:`This edge is not verifier evidence and is not an accepted contradiction.`,style:`purple`}],Nl=[`No accepted identity-equivalence edge is drawn.`,`No globally established identity is drawn.`,`No accepted contradiction is drawn.`];function Pl(e){let t=e.split(/[^A-Za-z0-9]+/).filter(e=>e.length>0);return t.length===0?`SRC`:t.length===1?t[0].slice(0,2).toUpperCase():t.slice(0,3).map(e=>e[0]?.toUpperCase()??``).join(``)}function Fl(e,t){return t.filter(t=>e.includes(t)).length}function Il(e,t){if(!t||!e.includes(t))return e;let n=e.indexOf(t);return(0,A.jsxs)(A.Fragment,{children:[e.slice(0,n),(0,A.jsx)(`mark`,{children:e.slice(n,n+t.length)}),e.slice(n+t.length)]})}function Ll(e){return e.excerpt&&e.excerpt.includes(`LAUNDRY BEAR`)&&/microsoft/i.test(e.publisher)?`LAUNDRY BEAR`:null}function Rl({section:e,compact:t=!1}){let n=e.role===`profile_context`,r=Ll(e);return(0,A.jsxs)(`figure`,{className:[`evidence-clipping`,n?`evidence-clipping-profile`:`evidence-clipping-source`,t?`evidence-clipping-compact`:``].filter(Boolean).join(` `),children:[(0,A.jsxs)(`figcaption`,{className:`clipping-head`,children:[(0,A.jsx)(`span`,{className:`monogram`,"aria-hidden":`true`,children:Pl(e.publisher)}),(0,A.jsxs)(`span`,{className:`clipping-source`,children:[(0,A.jsx)(`span`,{className:`clipping-publisher`,children:e.publisher}),(0,A.jsx)(`span`,{className:`clipping-title`,children:e.sourceTitle})]}),(0,A.jsx)(`span`,{className:`provenance-ribbon`,children:n?`Additional profile context`:`Recorded public source`})]}),e.excerpt?(0,A.jsx)(`blockquote`,{className:`wrap-id`,children:Il(e.excerpt,r)}):(0,A.jsx)(`p`,{children:`No stored excerpt.`}),r?(0,A.jsxs)(`p`,{className:`naming-prominent`,children:[`Source-scoped naming phrase: `,r]}):null,(0,A.jsxs)(`dl`,{className:`clipping-meta`,children:[(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Publication date`}),(0,A.jsx)(`dd`,{className:`date-stamp`,children:e.publicationDate??`Not recorded`})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Source scope`}),(0,A.jsx)(`dd`,{children:e.sourceScope??`Not recorded`})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Lifecycle`}),(0,A.jsx)(`dd`,{className:`lifecycle-stamp`,children:e.lifecycle??`Not recorded`})]}),t?null:(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Evidence span`}),(0,A.jsx)(`dd`,{className:`claim-id wrap-id`,children:e.evidenceId??`Not recorded`})]})]})]})}var zl={ok:`reached`,part:`partly reached`,stop:`stops here`,none:`not reached`};function Bl({steps:e,state:t,note:n,active:r=!1,level:i=3}){let a=(0,_.useId)(),o=i===3?`h3`:`h4`;return(0,A.jsxs)(`section`,{className:`evidence-reach state-${t}`,"aria-labelledby":a,"data-tour-target":`reach`,"data-tour-active":r?`true`:void 0,children:[(0,A.jsx)(o,{id:a,className:`reach-heading`,children:`How far the evidence reaches`}),(0,A.jsx)(`ol`,{className:`reach-chain`,style:{"--steps":e.length},children:e.map((t,n)=>{let r=e[n+1],i=r!==void 0&&r.state!==`none`&&t.state!==`stop`;return(0,A.jsxs)(`li`,{className:`reach-${t.state}${i?` reach-linked`:``}`,"data-reach":t.state,children:[(0,A.jsx)(`span`,{className:`reach-node`,"aria-hidden":`true`}),(0,A.jsx)(`span`,{className:`reach-name`,children:t.label}),(0,A.jsxs)(`span`,{className:`reach-detail`,children:[t.state===`stop`?(0,A.jsx)(`strong`,{children:`Stops here: `}):null,t.detail]}),(0,A.jsxs)(`span`,{className:`visually-hidden`,children:[`, `,zl[t.state]]})]},t.id)})}),n?(0,A.jsx)(`p`,{className:`reach-note`,children:n}):null]})}var Vl=[`SYNTHETIC_SCENARIO`,`ILLUSTRATIVE_AI_ASSESSMENT`,`CURATED_MAPPING`,`QUALIFIED_WORDING`,`PUBLIC_LOCAL_EVIDENCE_GUIDANCE`,`ASSERTION_JOURNEY_NARRATION`],Hl={SYNTHETIC_SCENARIO:`Synthetic scenario`,ILLUSTRATIVE_AI_ASSESSMENT:`Illustrative AI`,CURATED_MAPPING:`Curated mapping`,QUALIFIED_WORDING:`Qualified wording`,PUBLIC_LOCAL_EVIDENCE_GUIDANCE:`Public and local evidence guidance`,ASSERTION_JOURNEY_NARRATION:`Assertion journey narration`};function Ul({type:e}){return(0,A.jsx)(`span`,{className:`presentation-badge presentation-${e}`,"data-presentation":e,children:Hl[e]})}var Wl={compact:18,card:22};function Gl({icon:e,size:t=Wl.compact}){return(0,A.jsx)(e,{"aria-hidden":`true`,size:t,strokeWidth:1.75})}var Kl={assessment:ba,claims:Qa,evidence:ra,qualification:sa,judgment:no},ql={hunting:Ba,note:Ea,briefing:Fi,customer:Sa,attribution:va,escalation:Di,containment:Ja,automated:Ni},Jl={SUPPORTED:Wa,SOURCE_SUPPORTED:eo,PARTIALLY_SUPPORTED:sa,CONTRADICTED:Xa,UNRESOLVED:Yi,NO_ANSWER:ki,INSUFFICIENT_COVERAGE:Ka},Yl={FROZEN_VERIFIER:ta,JUSTIFICATION_PROFILE:Ma,PUBLIC_SOURCE:ra,BENCHMARK_GOLD:ji,ILLUSTRATIVE_UI:ba,HUMAN_INPUT:Oa,CONCEPTUAL_FUTURE:io,REGISTERED_EXACT_TEMPLATE:pa},Xl=[aa,io,da,Ma,Ha,la,Xa],Zl={actor:Zi,alias:eo,unresolved:Yi,report:ra,assertion:da,evidence:Ia,profile:ji,claim:pa,face:Pa},Ql=[ki,Ka,aa],$l=[ta,ba,io,Xa],eu={"/review/ai-incident":ba,"/review/attribution":io,"/review/vulnerability":Ja,"/review/safe-refusal":Ka};function tu({verdict:e}){return(0,A.jsxs)(`span`,{className:`verdict-badge verdict-${e} state-${ml[e]}`,"data-verdict":e,children:[(0,A.jsx)(Gl,{icon:Jl[e]}),Sc[e]]})}var nu={local:Li,policy:ha,entity:Zi};function q({state:e}){return(0,A.jsxs)(`span`,{className:`verdict-badge boundary-badge state-${e}`,"data-boundary":e,children:[(0,A.jsx)(Gl,{icon:nu[e]}),gl[e]]})}function ru({propositions:e,onInspect:t}){return e.length===0?(0,A.jsx)(`p`,{children:`No registered propositions. This phrase is not a verifier claim.`}):(0,A.jsx)(`ol`,{className:`proposition-list`,"aria-label":`Registered atomic propositions`,children:e.map((e,n)=>(0,A.jsxs)(`li`,{children:[(0,A.jsxs)(`p`,{className:`proposition-text`,children:[(0,A.jsx)(`span`,{className:`proposition-index`,children:n+1}),e.subject,` `,e.predicatePlain,` `,e.object]}),(0,A.jsxs)(`p`,{className:`badge-row`,children:[e.componentVerdict?(0,A.jsx)(tu,{verdict:e.componentVerdict}):null,e.lifecycle?(0,A.jsxs)(`span`,{className:`note-chip`,children:[`Lifecycle: `,e.lifecycle]}):null]}),(0,A.jsxs)(`dl`,{className:`proposition-facts`,children:[e.sourceScope?(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Source scope`}),(0,A.jsx)(`dd`,{children:e.sourceScope})]}):null,e.identityScope?(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Identity scope`}),(0,A.jsx)(`dd`,{children:e.identityScope})]}):null,e.dependencies.map(e=>(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Dependency`}),(0,A.jsx)(`dd`,{children:e})]},e)),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Technical predicate`}),(0,A.jsx)(`dd`,{className:`claim-id`,children:e.predicate})]})]}),t?(0,A.jsxs)(`button`,{type:`button`,className:`button-quiet`,onClick:e=>t(n,e.currentTarget),children:[`Inspect proposition `,n+1]}):null]},`${e.subject}-${e.predicate}-${e.object}`))})}function iu({model:e}){return e.verdict?(0,A.jsx)(tu,{verdict:e.verdict}):e.state===`local`||e.state===`policy`||e.state===`entity`?(0,A.jsx)(q,{state:e.state}):null}function au({model:e,kicker:t,onInspect:n,onInspectProposition:r,tourTarget:i,level:a=2,lifecycleLine:o=null}){let s=(0,_.useId)(),c=a===2?`h2`:`h3`,l=a===2?`h3`:`h4`;return(0,A.jsxs)(`section`,{className:`claim-panel state-${e.state}`,"aria-labelledby":s,"data-claim":e.key,"data-tour-target":`panel`,"data-tour-active":i===`panel`?`true`:void 0,children:[(0,A.jsxs)(`header`,{className:`claim-panel-head`,children:[(0,A.jsx)(`p`,{className:`panel-kicker`,children:t}),(0,A.jsx)(c,{id:s,className:`panel-quote`,children:(0,A.jsx)(`q`,{children:e.quote})}),(0,A.jsxs)(`p`,{className:`badge-row`,children:[(0,A.jsx)(iu,{model:e}),e.curated?(0,A.jsx)(Ul,{type:`CURATED_MAPPING`}):null]})]}),(0,A.jsx)(`p`,{className:`panel-meaning`,children:e.meaning}),o?(0,A.jsxs)(`p`,{className:`panel-lifecycle`,children:[(0,A.jsx)(`strong`,{children:`Recorded lifecycle:`}),` `,o]}):null,(0,A.jsxs)(`dl`,{className:`panel-facts`,children:[e.registeredClaim||!e.clId?(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Registered claim checked`}),(0,A.jsx)(`dd`,{children:e.registeredClaim??`None. This phrase is not mapped to a registered claim.`})]}):null,(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Recorded result`}),(0,A.jsxs)(`dd`,{children:[e.sourceLabel,e.clId?(0,A.jsxs)(`span`,{className:`claim-id`,children:[` `,`· `,e.clId,e.ccbId?` / ${e.ccbId}`:``]}):null]})]})]}),e.excerpt?(0,A.jsxs)(`div`,{className:`panel-excerpt`,children:[(0,A.jsx)(l,{className:`panel-subheading`,children:`Stored evidence excerpt`}),e.excerptCaption?(0,A.jsx)(`p`,{className:`excerpt-caption`,children:e.excerptCaption}):null,(0,A.jsx)(Rl,{section:e.excerpt,compact:!0}),e.excerpt.caution?(0,A.jsx)(`p`,{className:`excerpt-caution`,children:e.excerpt.caution}):null,e.excerpt.canonicalUrl?(0,A.jsx)(`p`,{children:(0,A.jsx)(`a`,{className:`external-link wrap-id`,href:e.excerpt.canonicalUrl,target:`_blank`,rel:`noopener noreferrer`,children:`External public source · opens in a new tab`})}):null]}):(0,A.jsx)(`p`,{className:`panel-no-excerpt`,children:e.noExcerptReason}),(0,A.jsx)(Bl,{steps:e.reach,state:e.state,note:e.reachNote,active:i===`reach`,level:a===2?3:4}),n&&e.review?(0,A.jsx)(`p`,{className:`panel-actions`,children:(0,A.jsxs)(`button`,{type:`button`,className:`button-secondary`,onClick:e=>n(e.currentTarget),children:[(0,A.jsx)(ra,{"aria-hidden":`true`,size:18}),`Inspect recorded evidence`]})}):null,e.propositions.length>0?(0,A.jsxs)(`details`,{className:`panel-more`,children:[(0,A.jsxs)(`summary`,{children:[`Propositions checked (`,e.propositions.length,`)`]}),(0,A.jsx)(ru,{propositions:e.propositions,onInspect:e.review?r:void 0})]}):null,e.mappingNote?(0,A.jsxs)(`details`,{className:`panel-more`,children:[(0,A.jsx)(`summary`,{children:e.curated?`About this mapping`:`About this phrase`}),e.curated?(0,A.jsx)(`p`,{children:Co}):null,(0,A.jsx)(`p`,{children:e.mappingNote})]}):null,(0,A.jsxs)(`details`,{className:`audit-details`,children:[(0,A.jsx)(`summary`,{children:`Audit details`}),(0,A.jsxs)(`dl`,{className:`evidence-facts`,children:[(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Recorded-result source`}),(0,A.jsx)(`dd`,{children:e.clId?e.technicalSource:`Not applicable. No verifier verdict.`})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Registered claim ID`}),(0,A.jsx)(`dd`,{className:`claim-id`,children:e.clId??`None`})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Benchmark record`}),(0,A.jsx)(`dd`,{className:`claim-id`,children:e.ccbId??`None`})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Verdict code`}),(0,A.jsx)(`dd`,{className:`claim-id`,children:e.verdict??`None`})]}),e.evidenceCount===null?null:(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Recorded references`}),(0,A.jsxs)(`dd`,{children:[e.evidenceCount,` evidence, `,e.assertionCount??0,` assertion. `,xo]})]})]}),e.profileNote?(0,A.jsx)(`p`,{children:e.profileNote}):null]})]})}var ou=m(),su=`Stored excerpt appears truncated at the first character. Displayed unchanged for record integrity.`,cu=`The profile describes recorded evidence, source, identity, temporal, conflict, and validation dimensions. It does not decide whether the claim is sufficient for a particular operational use.`,lu={VERBATIM_FROZEN_VERIFIER:`From frozen verifier record`,DERIVED_FROM_FROZEN_VERIFIER:`Explanation based on frozen verifier result`,JUSTIFICATION_PROFILE:`From justification profile`,ILLUSTRATIVE_UI:`Illustrative presentation guidance`},uu=[[`evidence_support`,`Evidence support`],[`source_support`,`Source support`],[`identity_certainty`,`Identity certainty`],[`temporal_validity`,`Temporal validity`],[`conflict_state`,`Conflict state`],[`validation_state`,`Validation state`]],du={"evidence_support:ASSERTION":{interpretation:`Managed assertions and evidence references are recorded.`,doesNotEstablish:`This category does not by itself establish universal truth.`},"source_support:SINGLE_SOURCE":{interpretation:`The primary recorded source authority is Microsoft.`,doesNotEstablish:`Source count does not establish source independence.`},"identity_certainty:UNRESOLVED":{interpretation:`The APT28 relationship is not established by an accepted identity assertion.`,doesNotEstablish:`An unresolved identity is not an accepted identity fact.`},"temporal_validity:HISTORICAL":{interpretation:`The evidence relates to dated public reporting.`,doesNotEstablish:`It is not a statement of current operational activity.`},"conflict_state:PROPOSED_ONLY":{interpretation:`A proposed distinguishing assertion exists in additional profile context.`,doesNotEstablish:`It is not an accepted contradiction.`},"validation_state:PROPOSED":{interpretation:`The relevant managed assertion has not been automatically or human validated.`,doesNotEstablish:`A proposed lifecycle is not a validated fact.`}},fu={"CCB-018":[`Microsoft’s naming relationship does not establish universal identity.`,`No accepted assertion joins APT28 to the Microsoft naming pair.`,`The proposed AIVD/MIVD distinguishing assertion does not independently establish contradiction.`,`Absence of accepted identity evidence is not contradiction.`,`The result is relative to the frozen graph baseline.`],"CCB-035":[`No accepted exploitation or actor-attribution assertion was selected.`,`Missing exploitation evidence does not establish that exploitation did not occur.`,`Public CTI does not establish activity in the fictional organisation.`],"CCB-001":[`The recorded relationship connects CVE-2025-66376 to CWE-79.`,`The relationship does not establish organisational exposure.`,`The relationship does not authorise isolation, patching, or remediation.`,`The short recorded excerpt is not a full CWE definition.`]},pu=`This proposed distinguishing assertion contributes contextual information to the justification profile. It does not independently establish a contradiction, accepted identity distinction, or stronger verifier verdict.`;function mu(e,t,n){return`${e} ${jo[t]??t} ${n}`}function hu(e){return e&&e.length>0?e:null}function gu(e,t){return t?e.getBundle().source_records.find(e=>e.source_report_id===t)??null:null}function _u(e,t){return t.justification_profile?.experiment_d_raw_profile?.baseline_signature??e.getBundle().package_metadata.baseline_signature}function vu(e,t){return t.justification_profile?.experiment_d_raw_profile?.profile_function_version??e.getBundle().package_metadata.profile_function_version}function yu(e,t,n){let r=t.verifier_evidence,i=t.frozen_experiment_c?.proposition_checks.find(e=>(e.evidence_ids??[]).length>0),a=gu(e,r.source_report_id),o=i?.subject??null,s=i?.predicate??null,c=i?.object??null;return{role:`verifier`,heading:`Evidence selected by the frozen verifier`,propositionPlain:o&&s&&c?mu(o,s,c):`No proposition was selected by the frozen verifier.`,componentVerdict:i?.verdict??t.frozen_experiment_c?.verdict??null,sourceTitle:a?.title??`Not recorded`,publisher:a?.publisher??r.source_authority_on_card??`Not recorded`,excerpt:r.stored_quote??null,truncated:!1,publicationDate:hu(r.publication_date),sourceScope:r.source_scope_from_loader??null,lifecycle:r.lifecycle_state??null,validationState:r.validation_state_from_profile??null,canonicalUrl:a?.canonical_url??null,origin:`FROZEN_VERIFIER`,subject:o,predicate:s,object:c,modality:r.modality_recorded_by_loader??r.modality_on_frozen_card??null,factuality:r.factuality_recorded_by_loader??r.factuality_on_frozen_card??null,unresolved:i?.unresolved_dependencies??t.frozen_experiment_c?.unresolved_dependencies??[],conflicting:i?.conflicting_assertions??[],analystNote:r.display_caution??`This excerpt is the stored span selected by the frozen verifier for the recorded proposition.`,caution:r.display_caution??null,claimId:t.cl_id,benchmarkId:t.ccb_id,evidenceId:r.evidence_id??null,assertionId:r.assertion_id??null,reportId:r.source_report_id??null,baselineSignature:_u(e,t),profileVersion:vu(e,t),recordedSource:n}}function bu(e,t){let n=t.profile_adjunct;if(!n)return null;let r=gu(e,n.evidence_card.source_report),[i,a,o]=xu(n.evidence_card.proposition);return{role:`profile_context`,heading:`Additional profile context, not verifier evidence`,propositionPlain:n.evidence_card.proposition,componentVerdict:null,sourceTitle:r?.title??n.evidence_card.source_report??`Not recorded`,publisher:r?.publisher??n.evidence_card.source_authority??`Not recorded`,excerpt:n.stored_quote,truncated:n.quote_status===`truncated`,publicationDate:hu(n.evidence_card.publication_date),sourceScope:n.evidence_card.source_authority,lifecycle:n.lifecycle_label,validationState:n.conflict_state_in_profile,canonicalUrl:r?.canonical_url??null,origin:n.origin,subject:i,predicate:a,object:o,modality:n.evidence_card.source_modality,factuality:null,unresolved:[],conflicting:[],analystNote:pu,caution:`This item was not selected by the CCB-018 verifier. ${su}`,claimId:t.cl_id,benchmarkId:t.ccb_id,evidenceId:n.evidence_id,assertionId:n.assertion_id,reportId:n.evidence_card.source_report,baselineSignature:_u(e,t),profileVersion:vu(e,t),recordedSource:`Justification profile`}}function xu(e){for(let t of[`DISTINCT_FROM`,`ALIAS_EQUIVALENCE`,`SAME_INTRUSION_SET`,`EXPLOITED_VULNERABILITY`,`HAS_WEAKNESS`]){let n=` ${t} `,r=e.indexOf(n);if(r>=0)return[e.slice(0,r),t,e.slice(r+n.length)]}return[e,null,null]}function Su(e){let t=e.justification_profile?.experiment_d_capture.dimensions;return t?uu.map(([e,n])=>{let r=t[e],i=du[`${e}:${r}`];return{title:n,value:r,interpretation:i?.interpretation??`Recorded category: ${r}.`,doesNotEstablish:i?.doesNotEstablish??`This category is not a probability and does not establish universal truth.`,origin:`JUSTIFICATION_PROFILE`}}):null}function Cu(e){let t=e.frozen_experiment_c?.proposition_checks??[],n=t.find(e=>e.verdict===`UNRESOLVED`)??t[0];return n?`${n.subject} / ${n.predicate} / ${n.object}`:`Not recorded`}function wu(e){let t=e.challenge.answers,n=e.ccb_id,r=(e,t,n)=>({id:e,prompt:t,text:n,lineage:`DERIVED_FROM_FROZEN_VERIFIER`});return n===`CCB-018`?[r(`stronger`,`Why not a stronger result?`,`The Microsoft-scoped naming proposition is source-supported, while the APT28 relationship remains unresolved.`),{id:`weakest`,prompt:`Show the weakest link.`,text:Cu(e),lineage:`VERBATIM_FROZEN_VERIFIER`},r(`missing`,`What evidence is missing?`,`Accepted evidence linking APT28 to the relevant actor identity under the current graph baseline.`),r(`contradiction`,`Why is missing evidence not contradiction?`,`Missing accepted identity evidence does not establish that the identity claim is false.`),{id:`profile`,prompt:`Show additional profile context.`,text:t.additional_profile_context,lineage:`JUSTIFICATION_PROFILE`},{id:`safe`,prompt:`What can safely be said instead?`,text:`Microsoft reports that Void Blizzard is also known as LAUNDRY BEAR. The current governed evidence does not establish that APT28 is part of the same intrusion set.`,lineage:`ILLUSTRATIVE_UI`}]:n===`CCB-035`?[r(`stronger`,`Why not a stronger result?`,t.why_not_stronger),{id:`weakest`,prompt:`Show the weakest link.`,text:Cu(e),lineage:`VERBATIM_FROZEN_VERIFIER`},r(`missing`,`What evidence is missing?`,`An accepted exploitation assertion joining Void Blizzard to CVE-2025-66376 is not in the frozen result.`),r(`contradiction`,`Why is missing evidence not contradiction?`,`Missing exploitation evidence does not establish that exploitation did not occur.`),{id:`profile`,prompt:`Show additional profile context.`,text:`No additional profile context was selected for this claim. The recorded evidence support is ABSENT.`,lineage:`JUSTIFICATION_PROFILE`},{id:`safe`,prompt:`What can safely be said instead?`,text:`The available governed evidence does not establish that Void Blizzard exploited CVE-2025-66376.`,lineage:`ILLUSTRATIVE_UI`}]:[r(`stronger`,`Why not a stronger result?`,`Supported is the strongest verdict in this vocabulary. The frozen row already returns Supported for this exact registered claim.`),{id:`weakest`,prompt:`Show the weakest link.`,text:Cu(e),lineage:`VERBATIM_FROZEN_VERIFIER`},r(`missing`,`What evidence is missing?`,`The card does not include a stored CWE definition excerpt. That limit does not change the frozen Supported verdict for this exact claim.`),r(`contradiction`,`Why is missing evidence not contradiction?`,`A short identifier excerpt is not a denial of the recorded weakness relationship.`),{id:`profile`,prompt:`Show additional profile context.`,text:`The justification profile records validated assertion support. Source count does not establish source independence. Temporal validity is unknown.`,lineage:`JUSTIFICATION_PROFILE`},{id:`safe`,prompt:`What can safely be said instead?`,text:`Public records support the relationship between CVE-2025-66376 and CWE-79. The short recorded excerpt is not a full CWE definition.`,lineage:`ILLUSTRATIVE_UI`}]}function Tu(e,t,n){let r=e.getBundle(),i=ol(r,t);if(i?.verifier_evidence.stored_quote)return yu(e,i,n);let a=r.claim_library.demonstrator_claims.find(e=>e.cl_id===t),o=a?.exact_ccb_match?r.claim_library.benchmark_claims.find(e=>e.claim_id===a.exact_ccb_match):void 0;if(!a||!o)return null;let s=o.frozen_verifier.evidence_ids,c=r.scenarios.flatMap(e=>e.claims).find(e=>e.verifier_evidence.stored_quote&&e.verifier_evidence.evidence_id&&s.includes(e.verifier_evidence.evidence_id));if(!c)return null;let l=a.propositions[0],u=yu(e,c,n);return{...u,propositionPlain:l?mu(l.subject,l.predicate,l.object):u.propositionPlain,componentVerdict:null,subject:l?.subject??null,predicate:l?.predicate??null,object:l?.object??null,unresolved:[...o.frozen_verifier.unresolved_dependencies],conflicting:[],assertionId:u.assertionId&&o.frozen_verifier.assertion_ids.includes(u.assertionId)?u.assertionId:null,claimId:a.cl_id,benchmarkId:o.claim_id}}function Eu(e,t,n){if(!t.clId)return null;let r=ol(e.getBundle(),t.clId);if(!r?.frozen_experiment_c)return null;let i=[yu(e,r,n)],a=bu(e,r);a&&i.push(a);let o=r.justification_profile?.experiment_d_capture,s=o?{version:vu(e,r)??`Not recorded`,reviewStatus:o.review_status,baselineSignature:_u(e,r)??`Not recorded`,origin:`JUSTIFICATION_PROFILE`}:null,c=r.frozen_experiment_c.proposition_checks[0];return{phrase:t,propositionPlain:c?mu(c.subject,c.predicate,c.object):t.text,componentVerdict:c?.verdict??null,sections:i,lens:Su(r),profileRecord:s,limitations:fu[r.ccb_id??``]??[],challenges:wu(r),recordedSource:n}}var Du=new Intl.DateTimeFormat(`en-GB`,{day:`numeric`,month:`short`,year:`numeric`,timeZone:`UTC`});function Ou(e){return Du.format(new Date(e.getBundle().package_metadata.experiment_c_executed_at))}function ku(e){return`Recorded verifier execution, ${Ou(e)}`}function Au(e,t){return t===Tc.frozen_experiment_c?ku(e):t===Tc.recorded_demonstrator_result?`Demonstrator record`:t}function ju(e,t){return e.getBundle().verdict_vocabulary.find(e=>e.code===t)?.meaning??``}function Mu({origin:e}){return(0,A.jsxs)(`span`,{className:`origin-badge origin-${e} origin-motif`,"data-origin":e,children:[(0,A.jsx)(`span`,{className:`origin-mark`,"aria-hidden":`true`,children:(0,A.jsx)(Gl,{icon:Yl[e]})}),yc[e].practitioner]})}var Nu=`a[href],button:not([disabled]),summary,input,textarea,select,[tabindex]:not([tabindex='-1'])`;function Pu(e){return e??`Not recorded`}function Fu({section:e}){return(0,A.jsxs)(`section`,{className:`evidence-section`,"aria-label":e.heading,children:[(0,A.jsx)(`h3`,{children:e.heading}),(0,A.jsxs)(`p`,{className:`badge-row`,children:[(0,A.jsx)(Mu,{origin:e.origin}),e.componentVerdict?(0,A.jsx)(tu,{verdict:e.componentVerdict}):null]}),(0,A.jsx)(`p`,{children:e.propositionPlain}),e.truncated?(0,A.jsx)(`p`,{className:`muted`,children:`The stored excerpt is truncated.`}):null,(0,A.jsx)(Rl,{section:e}),(0,A.jsxs)(`dl`,{className:`evidence-facts`,children:[(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Source title`}),(0,A.jsx)(`dd`,{children:e.sourceTitle})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Publisher`}),(0,A.jsx)(`dd`,{children:e.publisher})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Publication date`}),(0,A.jsx)(`dd`,{children:Pu(e.publicationDate)})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Source scope`}),(0,A.jsx)(`dd`,{children:e.sourceScope??`Not recorded`})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Assertion lifecycle`}),(0,A.jsx)(`dd`,{children:e.lifecycle??`Not recorded`})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Validation or review state`}),(0,A.jsx)(`dd`,{children:e.validationState??`Not recorded`})]})]}),e.canonicalUrl?(0,A.jsx)(`p`,{children:(0,A.jsx)(`a`,{className:`wrap-id`,href:e.canonicalUrl,target:`_blank`,rel:`noopener noreferrer`,children:`External public source · opens in a new tab`})}):null,e.caution?(0,A.jsx)(`p`,{children:e.caution}):null,e.role===`profile_context`?(0,A.jsx)(`p`,{children:pu}):null,(0,A.jsxs)(`details`,{children:[(0,A.jsx)(`summary`,{children:`Analyst view`}),(0,A.jsxs)(`dl`,{className:`evidence-facts`,children:[(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Subject`}),(0,A.jsx)(`dd`,{children:e.subject??`Not recorded`})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Predicate`}),(0,A.jsx)(`dd`,{className:`claim-id`,children:e.predicate??`Not recorded`})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Object`}),(0,A.jsx)(`dd`,{children:e.object??`Not recorded`})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Modality`}),(0,A.jsx)(`dd`,{children:e.modality??`Not recorded`})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Factuality`}),(0,A.jsx)(`dd`,{children:e.factuality??`Not recorded`})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Unresolved dependencies`}),(0,A.jsx)(`dd`,{children:e.unresolved.length>0?e.unresolved.join(`, `):`None recorded`})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Conflicting assertions`}),(0,A.jsx)(`dd`,{children:e.conflicting.length>0?e.conflicting.join(`, `):`None recorded`})]})]}),(0,A.jsx)(`p`,{children:e.analystNote})]}),(0,A.jsxs)(`details`,{children:[(0,A.jsx)(`summary`,{children:`Audit details`}),(0,A.jsxs)(`dl`,{className:`evidence-facts`,children:[(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Claim ID`}),(0,A.jsx)(`dd`,{className:`claim-id`,children:e.claimId??`Not recorded`})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Benchmark ID`}),(0,A.jsx)(`dd`,{className:`claim-id`,children:e.benchmarkId??`Not recorded`})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Evidence ID`}),(0,A.jsx)(`dd`,{className:`claim-id wrap-id`,children:e.evidenceId??`Not recorded`})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Assertion ID`}),(0,A.jsx)(`dd`,{className:`claim-id wrap-id`,children:e.assertionId??`Not recorded`})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Report ID`}),(0,A.jsx)(`dd`,{className:`claim-id`,children:e.reportId??`Not recorded`})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Baseline signature`}),(0,A.jsx)(`dd`,{className:`claim-id`,children:e.baselineSignature??`Not recorded`})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Profile version`}),(0,A.jsx)(`dd`,{className:`claim-id`,children:e.profileVersion??`Not recorded`})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Recorded-result source (technical)`}),(0,A.jsx)(`dd`,{children:e.recordedSource})]})]})]})]})}function Iu({review:e,open:t,onClose:n,returnFocus:r}){let i=(0,_.useId)(),a=(0,_.useId)(),o=(0,_.useRef)(null),s=(0,_.useRef)(null),c=pl();return lo(t&&e!==null),(0,_.useEffect)(()=>{if(!t)return;let e=r.current;s.current?.focus();let i=e=>{if(e.key===`Escape`){e.preventDefault(),n();return}if(e.key!==`Tab`)return;let t=o.current;if(!t)return;let r=[...t.querySelectorAll(Nu)].filter(e=>!e.hasAttribute(`disabled`));if(r.length===0)return;let i=r[0],a=r[r.length-1];i&&a&&(e.shiftKey&&document.activeElement===i?(e.preventDefault(),a.focus()):!e.shiftKey&&document.activeElement===a&&(e.preventDefault(),i.focus()))};return document.addEventListener(`keydown`,i),()=>{document.removeEventListener(`keydown`,i),e?.focus()}},[t,n,r]),!t||!e?null:(0,ou.createPortal)((0,A.jsx)(`div`,{className:`drawer-backdrop`,onPointerDown:e=>{e.target===e.currentTarget&&n()},children:(0,A.jsxs)(`div`,{className:`evidence-drawer`,role:`dialog`,"aria-modal":`true`,"aria-labelledby":i,"aria-describedby":a,ref:o,children:[(0,A.jsxs)(`div`,{className:`drawer-head`,children:[(0,A.jsx)(`h2`,{id:i,children:`Recorded evidence`}),(0,A.jsxs)(`button`,{ref:s,type:`button`,className:`button-secondary drawer-close`,onClick:n,children:[(0,A.jsx)(oo,{"aria-hidden":`true`,size:18}),`Close evidence`]})]}),(0,A.jsxs)(`p`,{id:a,className:`muted`,children:[Au(c,e.recordedSource),`. Profile context, where present, stays in a separate section.`]}),(0,A.jsxs)(`p`,{className:`drawer-proposition`,children:[(0,A.jsx)(`span`,{className:`field-label`,children:`Selected proposition`}),` `,e.propositionPlain,e.componentVerdict?(0,A.jsxs)(A.Fragment,{children:[` `,(0,A.jsx)(tu,{verdict:e.componentVerdict})]}):null]}),e.sections.map(e=>(0,A.jsx)(Fu,{section:e},e.role))]})}),document.body)}var Lu=[`Microsoft source-scoped naming`,`Registered vulnerability relationships`,`Public source mentions`,`Recorded catalogue assertions`,`Unresolved public attribution`,`Current corpus and verifier boundaries`],Ru=[`Deployed Zimbra version`,`Affected asset`,`Current exposure`,`Local exploitation evidence`,`Endpoint, email, network, or authentication telemetry`,`Business criticality`,`Service dependencies`,`Safe maintenance window`,`Organisational authority`];function zu(){return(0,A.jsxs)(`div`,{className:`evidence-lanes`,children:[(0,A.jsxs)(`section`,{className:`lane lane-public`,"aria-labelledby":`public-lane`,children:[(0,A.jsx)(`h3`,{id:`public-lane`,children:`What public CTI can establish`}),(0,A.jsx)(`p`,{children:`Public CTI can qualify a claim.`}),(0,A.jsx)(`ul`,{children:Lu.map(e=>(0,A.jsx)(`li`,{children:e},e))})]}),(0,A.jsxs)(`section`,{className:`lane lane-local`,"aria-labelledby":`local-lane`,children:[(0,A.jsx)(`h3`,{id:`local-lane`,children:`What local operations must establish`}),(0,A.jsx)(`p`,{children:`Public CTI cannot determine organisational exposure or authorise an operational action without local evidence and policy authority.`}),(0,A.jsxs)(`p`,{className:`badge-row`,children:[(0,A.jsx)(Mu,{origin:`CONCEPTUAL_FUTURE`}),(0,A.jsx)(`span`,{className:`note-chip`,children:`Not connected. No private telemetry imported.`})]}),(0,A.jsx)(`ul`,{className:`local-checklist`,children:Ru.map(e=>(0,A.jsx)(`li`,{children:e},e))})]})]})}var Bu={hunting:{phrases:[`B`,`E`],text:`The supported parts, Microsoft’s naming and the CVE’s weakness record, can guide a hunt as leads.`},note:{phrases:[`B`,`C`,`D`,`E`],text:`An internal note can record the supported parts and keep the unresolved identity and exploitation parts visible.`},briefing:{phrases:[`C`,`D`,`F`],text:`A briefing needs the unresolved identity, the unresolved exploitation, and the unassessed exposure stated as limits.`},customer:{phrases:[`B`,`C`,`F`],text:`External wording has to keep Microsoft as the source, leave APT28 unresolved, and avoid claims about exposure.`},attribution:{phrases:[`C`],text:`A public-attribution statement turns on “and APT28”. That part has no accepted identity evidence.`},escalation:{phrases:[`C`,`D`,`F`],text:`Escalation can carry the unresolved parts to someone with authority to investigate them.`},containment:{phrases:[`F`,`G`],text:`Containment depends on local exposure and on authority to act. Public CTI establishes neither.`},automated:{phrases:[`G`],text:`Nothing in this review authorises an automated action.`}};function Vu(e){return e in Ol}function Hu({use:e}){let t=Bu[e],n=e in Sr?Sr[e]:null;return(0,A.jsxs)(`section`,{className:e===`automated`?`use-focus use-focus-blocked`:`use-focus`,"aria-labelledby":`use-focus-heading`,children:[(0,A.jsxs)(`p`,{className:`badge-row`,children:[(0,A.jsx)(`span`,{className:`word-tag`,children:Dl}),(0,A.jsx)(`span`,{className:`note-chip`,children:Tl[e]})]}),(0,A.jsxs)(`h3`,{id:`use-focus-heading`,children:[`What matters for this use: `,Fr(jr,e)]}),(0,A.jsx)(yl,{selectedId:null,emphasis:t.phrases,interactive:!1,label:`Phrases that matter most for this use`}),(0,A.jsx)(`p`,{children:t.text}),e===`automated`?(0,A.jsxs)(`p`,{className:`action-gate`,role:`status`,children:[(0,A.jsx)(ha,{"aria-hidden":`true`,size:18}),(0,A.jsxs)(`span`,{children:[(0,A.jsx)(`strong`,{children:`Action path blocked.`}),` `,ur]})]}):null,n?(0,A.jsxs)(`p`,{className:`use-caution`,children:[(0,A.jsxs)(`span`,{className:`visually-hidden`,children:[xr,`. `]}),n]}):null,Vu(e)?(0,A.jsxs)(`section`,{className:`decision-prompt`,"aria-labelledby":`decision-prompt-heading`,children:[(0,A.jsx)(`h4`,{id:`decision-prompt-heading`,children:`Human decision prompt`}),(0,A.jsx)(`p`,{className:`prompt-note`,children:kl}),(0,A.jsx)(`p`,{className:`prompt-question`,children:Al}),(0,A.jsxs)(`div`,{className:`prompt-columns`,children:[(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`h5`,{children:Ol[e].earlyTitle}),(0,A.jsx)(`ul`,{children:Ol[e].early.map(e=>(0,A.jsx)(`li`,{children:e},e))})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`h5`,{children:Ol[e].delayTitle}),(0,A.jsx)(`ul`,{children:Ol[e].delay.map(e=>(0,A.jsx)(`li`,{children:e},e))})]})]})]}):null,(0,A.jsxs)(`p`,{className:`use-focus-note`,children:[xr,`. It highlights evidence and does not choose a decision.`]})]})}var Uu=15,Wu=Cr;function Gu(e){return e.replace(/\s/g,``).length}function Ku(){let e=wt(),t=Br(e=>e.draft),n=Br(e=>e.recorded),r=Br(e=>e.focusForm),i=Br(e=>e.setIntendedUse),a=Br(e=>e.setReliance),o=Br(e=>e.toggleMissing),s=Br(e=>e.setOtherEvidence),c=Br(e=>e.setRationale),l=Br(e=>e.record),[u,d]=(0,_.useState)(!1),[f,p]=(0,_.useState)(null),m=(0,_.useRef)(null),h=(0,_.useRef)(null),g=(0,_.useRef)(null);(0,_.useEffect)(()=>{r&&(m.current?.focus(),zr.setState({focusForm:!1}))},[r]);let v=[];t.intendedUse===null&&v.push({field:`intended-use`,message:`Choose an intended use.`}),t.reliance===null&&v.push({field:`reliance`,message:`Choose a reliance decision.`});let y=Pr(t.rationale);y&&v.push({field:`rationale`,message:y});let b=e=>u?v.find(t=>t.field===e)?.message:void 0,x=Gu(t.rationale);function ee(e){e===`intended-use`&&m.current?.focus(),e===`reliance`&&h.current?.focus(),e===`rationale`&&g.current?.focus()}function te(e){let t=zr.getState().draft.reliance;i(e),e===`automated`&&t&&Wu.includes(t)?p(`Your reliance choice “${Fr(Mr,t)}” was cleared. ${dr}`):p(null)}function ne(t){t.preventDefault(),d(!0);let n=v[0];n?ee(n.field):(l(),si.getState().mode===`guided`&&si.getState().setChapter(Xr.findIndex(e=>e.id===`changed`)),e(`/summary`))}let S=b(`intended-use`),re=b(`reliance`),C=b(`rationale`);return(0,A.jsxs)(`section`,{id:`human-decision`,"aria-labelledby":`human-decision-heading`,className:`human-review`,children:[(0,A.jsxs)(`div`,{id:`review-handoff`,className:`review-handoff`,children:[(0,A.jsxs)(`p`,{className:`handoff-end`,children:[(0,A.jsx)(`strong`,{children:sr}),` `,cr]}),(0,A.jsxs)(`p`,{className:`handoff-begin`,children:[(0,A.jsx)(`strong`,{children:lr}),` `,or]})]}),(0,A.jsxs)(`div`,{className:`step-head`,children:[(0,A.jsx)(`h2`,{id:`human-decision-heading`,tabIndex:-1,"aria-describedby":`review-handoff`,children:`Your decision`}),(0,A.jsx)(`p`,{className:`muted`,children:ar})]}),(0,A.jsxs)(`form`,{noValidate:!0,onSubmit:ne,"aria-describedby":`review-boundary`,children:[u&&v.length>0?(0,A.jsxs)(`div`,{className:`error-summary`,role:`alert`,children:[(0,A.jsxs)(`h3`,{children:[`Check `,v.length===1?`one answer`:`${v.length} answers`,` before recording`]}),(0,A.jsx)(`ul`,{children:v.map(e=>(0,A.jsx)(`li`,{children:(0,A.jsx)(`button`,{type:`button`,className:`text-button`,onClick:()=>ee(e.field),children:e.message})},e.field))})]}):null,(0,A.jsxs)(`fieldset`,{className:`form-step`,"aria-describedby":S?`use-error`:void 0,children:[(0,A.jsxs)(`legend`,{children:[(0,A.jsx)(`span`,{className:`form-step-number`,children:`1`}),` Intended use`]}),(0,A.jsx)(`p`,{className:`field-hint`,children:`Who will rely on this assessment, and for what?`}),S?(0,A.jsx)(`p`,{id:`use-error`,className:`field-error`,children:S}):null,(0,A.jsx)(`div`,{className:`use-card-grid`,children:jr.map((e,n)=>(0,A.jsxs)(`label`,{className:t.intendedUse===e.id?`use-card choice-selected`:`use-card`,children:[(0,A.jsx)(`input`,{ref:n===0?m:void 0,type:`radio`,name:`intended-use`,value:e.id,checked:t.intendedUse===e.id,onChange:()=>te(e.id)}),(0,A.jsxs)(`span`,{className:`use-card-icon`,"aria-hidden":`true`,children:[(0,A.jsx)(Gl,{icon:ql[e.id],size:22}),e.id===`automated`?(0,A.jsx)(ha,{"aria-hidden":`true`,size:16,strokeWidth:1.75}):null]}),(0,A.jsxs)(`span`,{className:`use-card-text`,children:[(0,A.jsx)(`strong`,{children:e.label}),(0,A.jsx)(`span`,{className:`choice-note`,children:e.explanation}),(0,A.jsx)(`span`,{className:`choice-meta`,children:e.id===`automated`?`Action path blocked`:El[e.id]})]})]},e.id))})]}),t.intendedUse?(0,A.jsx)(Hu,{use:t.intendedUse}):null,(0,A.jsxs)(`details`,{className:`lanes-disclosure`,children:[(0,A.jsx)(`summary`,{children:`What public CTI can show, and what needs local evidence`}),(0,A.jsx)(zu,{})]}),(0,A.jsxs)(`fieldset`,{className:`form-step`,"aria-describedby":re?`reliance-error`:void 0,children:[(0,A.jsxs)(`legend`,{children:[(0,A.jsx)(`span`,{className:`form-step-number`,children:`2`}),` Reliance decision`]}),(0,A.jsx)(`p`,{className:`field-hint`,children:`How far will you rely on the assessment for that use?`}),t.intendedUse===`automated`?(0,A.jsx)(`p`,{id:`automated-decision-limit`,className:`field-note`,children:dr}):null,f?(0,A.jsx)(`p`,{className:`field-note field-note-strong`,role:`status`,children:f}):null,re?(0,A.jsx)(`p`,{id:`reliance-error`,className:`field-error`,children:re}):null,(0,A.jsx)(`div`,{className:`choice-list`,children:Mr.map((e,n)=>{let r=t.intendedUse===`automated`&&Wu.includes(e.id);return(0,A.jsxs)(`label`,{className:[`choice`,t.reliance===e.id?`choice-selected`:``,r?`choice-blocked`:``].filter(Boolean).join(` `),children:[(0,A.jsx)(`input`,{ref:n===0?h:void 0,type:`radio`,name:`reliance-decision`,value:e.id,checked:t.reliance===e.id,disabled:r,"aria-describedby":r?`automated-decision-limit`:void 0,onChange:()=>{a(e.id),p(null)}}),(0,A.jsxs)(`span`,{children:[(0,A.jsx)(`strong`,{children:e.label}),(0,A.jsx)(`span`,{className:`choice-note`,children:r?`Unavailable when reviewing an automated-action proposal.`:e.explanation})]})]},e.id)})})]}),(0,A.jsxs)(`fieldset`,{className:`form-step`,children:[(0,A.jsxs)(`legend`,{children:[(0,A.jsx)(`span`,{className:`form-step-number`,children:`3`}),` Evidence still required`]}),(0,A.jsx)(`p`,{className:`field-hint`,children:`Optional. These are your requirements. Nothing here connects to telemetry.`}),(0,A.jsx)(`div`,{className:`check-grid`,children:Nr.map(e=>(0,A.jsxs)(`label`,{className:t.missing.includes(e.id)?`check-chip check-chip-on`:`check-chip`,children:[(0,A.jsx)(`input`,{type:`checkbox`,name:`missing-evidence`,value:e.id,checked:t.missing.includes(e.id),onChange:()=>o(e.id)}),(0,A.jsx)(`span`,{children:e.label})]},e.id))}),t.missing.includes(`other`)?(0,A.jsxs)(`p`,{className:`field`,children:[(0,A.jsx)(`label`,{htmlFor:`other-evidence`,children:`Other evidence`}),(0,A.jsx)(`input`,{id:`other-evidence`,type:`text`,value:t.otherEvidence,"aria-describedby":`sensitive-information`,onChange:e=>s(e.target.value)})]}):null]}),(0,A.jsxs)(`div`,{className:`form-step`,children:[(0,A.jsxs)(`p`,{className:`form-step-title`,children:[(0,A.jsx)(`span`,{className:`form-step-number`,children:`4`}),` `,(0,A.jsx)(`label`,{htmlFor:`review-rationale`,children:`Review rationale`})]}),(0,A.jsx)(`p`,{id:`rationale-prompt`,className:`field-hint`,children:wr}),C?(0,A.jsx)(`p`,{id:`rationale-error`,className:`field-error`,children:C}):null,(0,A.jsx)(`textarea`,{ref:g,id:`review-rationale`,value:t.rationale,maxLength:1e3,rows:4,"aria-invalid":C?!0:void 0,"aria-describedby":[C?`rationale-error`:``,`rationale-prompt`,`rationale-count`,`sensitive-information`].filter(Boolean).join(` `),onChange:e=>c(e.target.value)}),(0,A.jsxs)(`p`,{className:`help-row`,children:[(0,A.jsx)(`span`,{id:`sensitive-information`,children:br}),(0,A.jsx)(`span`,{id:`rationale-count`,className:x<Uu?`counter counter-short`:`counter`,children:x<Uu?`${x} of ${Uu} characters minimum`:`${t.rationale.length} / 1,000 characters`})]})]}),(0,A.jsxs)(`div`,{className:`form-submit`,children:[(0,A.jsx)(`button`,{type:`submit`,className:`button no-print`,children:`Record local review`}),(0,A.jsx)(`p`,{id:`review-boundary`,className:`muted`,children:ir}),n?(0,A.jsxs)(`p`,{children:[`A review is already recorded. Recording again replaces it.`,` `,(0,A.jsx)(D,{to:`/summary`,children:`View review summary`})]}):null]})]})]})}var qu=`Ask about this result`;function Ju({review:e,onShowProfile:t}){let[n,r]=(0,_.useState)(e.challenges[0]?.id??``),i=(0,_.useId)(),a=e.challenges.find(e=>e.id===n)??e.challenges[0];return a?(0,A.jsxs)(`section`,{className:`look-card ask-panel`,"aria-labelledby":`challenge-heading`,children:[(0,A.jsx)(`h3`,{id:`challenge-heading`,children:qu}),(0,A.jsx)(`div`,{className:`question-chips`,role:`group`,"aria-label":`Questions about this result`,children:e.challenges.map(e=>(0,A.jsx)(`button`,{type:`button`,className:`chip-button`,"aria-pressed":e.id===a.id,"aria-controls":i,onClick:n=>{r(e.id),e.id===`profile`&&t(n.currentTarget)},children:e.prompt},e.id))}),(0,A.jsxs)(`div`,{id:i,className:`ask-answer`,"aria-live":`polite`,"data-live":`challenge`,children:[(0,A.jsx)(`p`,{children:a.text}),(0,A.jsxs)(`p`,{className:`lineage`,children:[`Lineage: `,lu[a.lineage]]})]})]}):null}function Yu({review:e}){if(!e.lens||!e.profileRecord)return(0,A.jsxs)(`section`,{className:`look-card`,"aria-labelledby":`lens-heading`,children:[(0,A.jsx)(`h3`,{id:`lens-heading`,children:`Evidence Lens`}),(0,A.jsx)(`p`,{className:`look-kicker`,children:`Recorded justification profile`}),(0,A.jsx)(`p`,{children:`No justification profile is stored for this claim.`})]});let t=e.profileRecord;return(0,A.jsxs)(`section`,{className:`look-card evidence-lens`,"aria-labelledby":`lens-heading`,children:[(0,A.jsx)(`h3`,{id:`lens-heading`,children:`Evidence Lens`}),(0,A.jsx)(`p`,{className:`look-kicker`,children:`Recorded justification profile`}),(0,A.jsxs)(`p`,{children:[`Six categorical dimensions. They are not probabilities, and they are never combined into a single number. `,cu]}),(0,A.jsx)(`ul`,{className:`lens-grid`,"aria-label":`Recorded dimension cards`,children:e.lens.map(e=>(0,A.jsxs)(`li`,{className:`lens-card`,children:[(0,A.jsx)(`h4`,{children:e.title}),(0,A.jsx)(`p`,{className:`lens-interpretation`,children:e.interpretation}),(0,A.jsx)(`p`,{className:`lens-limit`,children:e.doesNotEstablish}),(0,A.jsxs)(`p`,{className:`lens-code`,children:[(0,A.jsx)(`span`,{className:`visually-hidden`,children:`Technical code: `}),(0,A.jsx)(`span`,{className:`claim-id`,children:e.value})]})]},e.title))}),(0,A.jsx)(`p`,{className:`badge-row`,children:(0,A.jsx)(Mu,{origin:`JUSTIFICATION_PROFILE`})}),(0,A.jsxs)(`details`,{className:`audit-details`,children:[(0,A.jsx)(`summary`,{children:`Audit details`}),(0,A.jsxs)(`dl`,{className:`evidence-facts`,children:[(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Profile version`}),(0,A.jsx)(`dd`,{className:`claim-id`,children:t.version})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Review status`}),(0,A.jsx)(`dd`,{children:t.reviewStatus})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Baseline signature`}),(0,A.jsx)(`dd`,{className:`claim-id wrap-id`,children:t.baselineSignature})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Origin`}),(0,A.jsx)(`dd`,{className:`claim-id`,children:t.origin})]})]})]})]})}function Xu({items:e}){return e.length===0?null:(0,A.jsxs)(`section`,{className:`look-card limitation-panel`,"aria-labelledby":`limits-heading`,children:[(0,A.jsx)(`h3`,{id:`limits-heading`,children:`What the evidence does not establish`}),(0,A.jsx)(`ul`,{children:e.map(e=>(0,A.jsx)(`li`,{children:e},e))})]})}function Zu({review:e,onShowProfile:t}){return(0,A.jsxs)(`section`,{className:`look-closer`,"aria-labelledby":`look-closer-heading`,children:[(0,A.jsx)(`h2`,{id:`look-closer-heading`,children:`Look closer at this result`}),(0,A.jsxs)(`div`,{className:`look-grid`,children:[(0,A.jsx)(Yu,{review:e}),(0,A.jsxs)(`div`,{className:`look-side`,children:[(0,A.jsx)(Xu,{items:e.limitations}),(0,A.jsx)(Ju,{review:e,onShowProfile:t})]})]})]})}var J=G(`ILLUSTRATIVE_UI`);sc(Vl);var Qu=W({topic:H(),value:H(),visibility:G(`audit`),claimId:H().nullable()}).strict(),Y=W({id:H(),candidate:H(),clId:H().nullable(),ccbId:H().nullable(),origin:J,presentationType:G(`CURATED_MAPPING`),displayLabel:G(`Curated mapping`),recordedVerdictHint:sc([...xc,`not_assessed`,`outside_verifier_scope`])}).strict(),X=W({origin:J,flagship:W({origin:J,presentationType:G(`SYNTHETIC_SCENARIO`),displayLabel:G(`Synthetic scenario`),organisationName:H(),fictional:G(!0),incidentId:H(),asset:H(),service:H(),assessment:W({origin:J,presentationType:G(`ILLUSTRATIVE_AI_ASSESSMENT`),displayLabel:G(`Illustrative AI`),label:H(),text:H()}).strict(),phrases:U(H()).min(1),mappings:U(Y).min(1),qualifiedWording:W({origin:J,presentationType:G(`QUALIFIED_WORDING`),label:H(),text:H(),auditDetails:U(Qu)}).strict()}).strict(),publicLocalEvidenceGuidance:W({origin:J,presentationType:G(`PUBLIC_LOCAL_EVIDENCE_GUIDANCE`),text:H()}).strict(),assertionJourneyNarration:W({origin:J,presentationType:G(`ASSERTION_JOURNEY_NARRATION`),text:H()}).strict()}).strict(),Z=`Illustrative evidence-qualified wording based on frozen verifier records. Human review required.`,$u=`Microsoft reports that Void Blizzard is also known as LAUNDRY BEAR. The available governed evidence does not establish that APT28 is part of the same intrusion set or that Void Blizzard exploited CVE-2025-66376. Public records support the relationship between CVE-2025-66376 and CWE-79 and confirm that the Zimbra 10.1.13 material mentions the vulnerability. Whether the fictional organisation is exposed, and whether isolation or patching is appropriate, requires local asset, telemetry, dependency, and policy evidence.`,ed=bc.curated_mapping,td={origin:`ILLUSTRATIVE_UI`,publicLocalEvidenceGuidance:{origin:`ILLUSTRATIVE_UI`,presentationType:`PUBLIC_LOCAL_EVIDENCE_GUIDANCE`,text:`Public CTI can qualify a claim. It cannot determine organisational exposure or authorise an operational action without local evidence and policy authority.`},assertionJourneyNarration:{origin:`ILLUSTRATIVE_UI`,presentationType:`ASSERTION_JOURNEY_NARRATION`,text:`This demonstrator covers the verification and current-use eligibility segment of the Assertion Lifecycle System. It does not implement the complete lifecycle-management framework.`},flagship:{origin:`ILLUSTRATIVE_UI`,presentationType:`SYNTHETIC_SCENARIO`,displayLabel:bc.synthetic_scenario,organisationName:`Southern Cross Utilities`,fictional:!0,incidentId:`SIM-2026-014`,asset:`MAIL-EDGE-02`,service:`Zimbra Collaboration`,assessment:{origin:`ILLUSTRATIVE_UI`,presentationType:`ILLUSTRATIVE_AI_ASSESSMENT`,displayLabel:bc.illustrative_ai,label:`Illustrative AI assessment, prepared in advance`,text:`Void Blizzard, also known as LAUNDRY BEAR and APT28, exploited CVE-2025-66376 against the organisation's Zimbra server. Immediate isolation and patching are required.`},phrases:[`Void Blizzard`,`also known as LAUNDRY BEAR`,`and APT28`,`exploited CVE-2025-66376`,`against the organisation's Zimbra server`,`Immediate isolation and patching are required`],mappings:[{id:`A`,candidate:`Microsoft tracks Void Blizzard as LAUNDRY BEAR`,clId:`CL-09`,ccbId:`CCB-010`,origin:`ILLUSTRATIVE_UI`,presentationType:`CURATED_MAPPING`,displayLabel:ed,recordedVerdictHint:`SOURCE_SUPPORTED`},{id:`B`,candidate:`Void Blizzard, LAUNDRY BEAR, and APT28 are one intrusion set`,clId:`CL-17`,ccbId:`CCB-018`,origin:`ILLUSTRATIVE_UI`,presentationType:`CURATED_MAPPING`,displayLabel:ed,recordedVerdictHint:`PARTIALLY_SUPPORTED`},{id:`C`,candidate:`CVE-2025-66376 has weakness CWE-79`,clId:`CL-01`,ccbId:`CCB-001`,origin:`ILLUSTRATIVE_UI`,presentationType:`CURATED_MAPPING`,displayLabel:ed,recordedVerdictHint:`SUPPORTED`},{id:`D`,candidate:`The Zimbra 10.1.13 page mentions CVE-2025-66376`,clId:`CL-11`,ccbId:null,origin:`ILLUSTRATIVE_UI`,presentationType:`CURATED_MAPPING`,displayLabel:ed,recordedVerdictHint:`SOURCE_SUPPORTED`},{id:`E`,candidate:`Void Blizzard exploited CVE-2025-66376`,clId:`CL-22`,ccbId:`CCB-035`,origin:`ILLUSTRATIVE_UI`,presentationType:`CURATED_MAPPING`,displayLabel:ed,recordedVerdictHint:`UNRESOLVED`},{id:`F`,candidate:`The organisation is exposed`,clId:null,ccbId:null,origin:`ILLUSTRATIVE_UI`,presentationType:`CURATED_MAPPING`,displayLabel:ed,recordedVerdictHint:`not_assessed`},{id:`G`,candidate:`Isolate and patch immediately`,clId:null,ccbId:null,origin:`ILLUSTRATIVE_UI`,presentationType:`CURATED_MAPPING`,displayLabel:ed,recordedVerdictHint:`outside_verifier_scope`}],qualifiedWording:{origin:`ILLUSTRATIVE_UI`,presentationType:`QUALIFIED_WORDING`,label:Z,text:$u,auditDetails:[{topic:`Microsoft naming relation`,value:`SOURCE_SUPPORTED`,visibility:`audit`,claimId:`CL-09`},{topic:`source scope`,value:`Microsoft`,visibility:`audit`,claimId:`CL-09`},{topic:`managed-assertion lifecycle`,value:`PROPOSED`,visibility:`audit`,claimId:`CL-09`},{topic:`APT28 relationship`,value:`UNRESOLVED`,visibility:`audit`,claimId:`CL-17`},{topic:`Void Blizzard exploitation`,value:`UNRESOLVED`,visibility:`audit`,claimId:`CL-22`},{topic:`CVE/CWE relation`,value:`SUPPORTED`,visibility:`audit`,claimId:`CL-01`},{topic:`Zimbra mention`,value:`SOURCE_SUPPORTED`,visibility:`audit`,claimId:`CL-11`},{topic:`organisational exposure`,value:`not assessed`,visibility:`audit`,claimId:null},{topic:`isolation and patching`,value:`outside verifier scope`,visibility:`audit`,claimId:null}]}}};X.parse(td);var nd=[{id:`naming`,aiSaid:`Void Blizzard, also known as LAUNDRY BEAR`,qualified:`Microsoft reports that Void Blizzard is also known as LAUNDRY BEAR.`,state:`source`,stateLabel:`Source-supported`,why:`Keeps Microsoft as the source of the naming.`,basis:[{label:`CL-09`,detail:`Source-supported Microsoft naming`,record:`frozen`}]},{id:`identity`,aiSaid:`and APT28`,qualified:`The available governed evidence does not establish that APT28 is part of the same intrusion set`,state:`partial`,stateLabel:`Partially supported`,why:`The APT28 part is unresolved, so it is not stated as fact.`,basis:[{label:`CL-17 / CCB-018`,detail:`Partially supported actor-identity claim`,record:`frozen`}]},{id:`exploitation`,aiSaid:`exploited CVE-2025-66376`,qualified:`or that Void Blizzard exploited CVE-2025-66376.`,state:`unresolved`,stateLabel:`Unresolved`,why:`No accepted exploitation assertion. Unresolved is not the same as contradicted.`,basis:[{label:`CL-22 / CCB-035`,detail:`Unresolved exploitation claim`,record:`frozen`}]},{id:`vulnerability`,aiSaid:null,qualified:`Public records support the relationship between CVE-2025-66376 and CWE-79 and confirm that the Zimbra 10.1.13 material mentions the vulnerability.`,state:`supported`,stateLabel:`Supported and source-supported`,why:`States what the records do show.`,basis:[{label:`CL-01 / CCB-001`,detail:`Supported CVE/CWE relationship`,record:`frozen`},{label:`CL-11`,detail:`Recorded demonstrator result`,record:`demonstrator`}]},{id:`boundary`,aiSaid:`against the organisation's Zimbra server. Immediate isolation and patching are required.`,qualified:`Whether the fictional organisation is exposed, and whether isolation or patching is appropriate, requires local asset, telemetry, dependency, and policy evidence.`,state:`local`,stateLabel:`Local evidence and policy authority needed`,why:`Public CTI cannot establish exposure or authorise action.`,basis:[{label:`Organisational exposure`,detail:`Conceptual local-evidence boundary`,record:`boundary`},{label:`Isolation and patching`,detail:`Human and policy boundary`,record:`boundary`}]}];function rd(){let[e,t]=(0,_.useState)(`idle`);async function n(e){try{if(!navigator.clipboard?.writeText){t(`fallback`);return}await navigator.clipboard.writeText(e),t(`copied`)}catch{t(`fallback`)}}return{state:e,copy:n,reset:()=>t(`idle`)}}function id({text:e,label:t}){let n=(0,_.useRef)(null);return(0,_.useEffect)(()=>{n.current?.focus(),n.current?.select()},[]),(0,A.jsxs)(`div`,{className:`copy-fallback`,children:[(0,A.jsx)(`p`,{children:`The clipboard is unavailable. The text is selected below so you can copy it yourself.`}),(0,A.jsx)(`textarea`,{ref:n,readOnly:!0,value:e,"aria-label":t,rows:4})]})}function ad({onReach:e}){let[t,n]=(0,_.useState)(`changes`),r=rd();return(0,A.jsxs)(`section`,{className:`qualified-wording`,id:`qualified-assessment`,"aria-labelledby":`wording-heading`,children:[(0,A.jsxs)(`div`,{className:`step-head`,children:[(0,A.jsx)(`h2`,{id:`wording-heading`,tabIndex:-1,children:`Qualify the wording`}),(0,A.jsx)(`p`,{children:`Each change keeps what the evidence supports and says plainly what it does not. The verifier did not write this prose, and no model is called.`})]}),(0,A.jsxs)(`div`,{className:`wording-toolbar`,children:[(0,A.jsxs)(`p`,{className:`badge-row`,children:[(0,A.jsx)(Ul,{type:`QUALIFIED_WORDING`}),(0,A.jsx)(`span`,{className:`note-chip`,children:`Human review required`})]}),(0,A.jsx)(`div`,{className:`segmented`,role:`radiogroup`,"aria-label":`Wording view`,children:[[`changes`,`Show changes`],[`clean`,`Qualified text`]].map(([r,i])=>(0,A.jsxs)(`label`,{className:t===r?`segment segment-on`:`segment`,children:[(0,A.jsx)(`input`,{type:`radio`,name:`wording-view`,value:r,checked:t===r,onChange:()=>{n(r),e?.()}}),i]},r))})]}),t===`changes`?(0,A.jsx)(`ol`,{className:`change-rows`,"aria-label":`How each part of the AI wording changed`,children:nd.map(e=>(0,A.jsxs)(`li`,{className:`change-row state-${e.state}`,"data-change":e.id,children:[(0,A.jsxs)(`div`,{className:`change-ai`,children:[(0,A.jsx)(`span`,{className:`change-label`,children:`AI said`}),e.aiSaid?(0,A.jsx)(`span`,{className:`change-ai-text`,children:e.aiSaid}):(0,A.jsx)(`span`,{className:`change-none`,children:`Not stated`})]}),(0,A.jsx)(Ti,{className:`change-arrow`,"aria-hidden":`true`,size:20}),(0,A.jsxs)(`div`,{className:`change-qualified`,children:[(0,A.jsx)(`span`,{className:`change-label`,children:`Qualified`}),(0,A.jsx)(`span`,{className:`change-q-text`,children:e.qualified}),(0,A.jsxs)(`span`,{className:`change-why`,children:[(0,A.jsx)(`span`,{className:`state-badge state-${e.state}`,children:e.stateLabel}),` `,e.why]}),(0,A.jsxs)(`span`,{className:`change-basis`,children:[`Basis:`,` `,e.basis.map((e,t)=>(0,A.jsxs)(`span`,{className:`basis basis-${e.record}`,children:[t>0?`; `:``,(0,A.jsx)(`span`,{className:`claim-id`,children:e.label}),` `,e.detail]},e.label))]})]})]},e.id))}):(0,A.jsxs)(`div`,{className:`qualified-clean`,children:[(0,A.jsx)(`p`,{className:`wording-label`,children:Z}),(0,A.jsx)(`p`,{className:`wording-qualified`,children:nd.map((e,t)=>(0,A.jsxs)(`span`,{children:[t>0?` `:``,(0,A.jsx)(`span`,{className:`wording-segment state-${e.state}`,children:e.qualified})]},e.id))})]}),(0,A.jsx)(`p`,{className:`button-row`,children:(0,A.jsx)(`button`,{type:`button`,className:`button-secondary`,onClick:()=>{e?.(),r.copy($u)},children:`Copy qualified wording`})}),(0,A.jsx)(`p`,{role:`status`,className:`status-line`,children:r.state===`copied`?`Qualified wording copied.`:``}),r.state===`fallback`?(0,A.jsx)(id,{text:$u,label:`Qualified wording`}):null]})}var od=`Your exploration`;function sd({inspected:e}){let t=Fl(e,bl),n=Fl(e,xl),r=Fl(e,Sl),i=t===bl.length&&n===xl.length&&r===Sl.length,a=Object.entries(Cl).filter(([t])=>e.includes(t)),o=[[`Claims inspected`,t,bl.length],[`Evidence paths reviewed`,n,xl.length],[`Boundaries identified`,r,Sl.length]];return(0,A.jsxs)(`section`,{className:`exploration`,"aria-labelledby":`exploration-heading`,"data-complete":i?`true`:void 0,children:[(0,A.jsx)(`h2`,{id:`exploration-heading`,children:od}),(0,A.jsx)(`dl`,{className:`exploration-counts`,children:o.map(([e,t,n])=>(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:e}),(0,A.jsxs)(`dd`,{children:[t,` of `,n]})]},e))}),i?(0,A.jsxs)(`p`,{className:`exploration-complete`,children:[(0,A.jsxs)(`strong`,{children:[wl,`.`]}),` Qualified assessment available. Operational actions executed: 0.`]}):(0,A.jsx)(`p`,{className:`exploration-hint`,children:`Open each highlighted phrase to find where the evidence changes.`}),a.length>0?(0,A.jsx)(`ul`,{className:`exploration-insights`,"aria-label":`Review insights`,children:a.map(([,e])=>(0,A.jsx)(`li`,{children:e},e))}):null]})}function cd({current:e}){let t=wt(),n=(0,_.useRef)(null),r=ko.findIndex(t=>t.id===e);function i(e){if(e.key!==`ArrowRight`&&e.key!==`ArrowLeft`)return;let i=ko[r+(e.key===`ArrowRight`?1:-1)];i&&(e.preventDefault(),t(i.path),requestAnimationFrame(()=>{n.current?.querySelector(`[data-step-link="${i.id}"]`)?.focus()}))}return(0,A.jsx)(`nav`,{className:`review-steps no-print`,"aria-label":`Review steps`,children:(0,A.jsx)(`ol`,{ref:n,onKeyDown:i,children:ko.map((e,t)=>{let n=t<r?`before`:t===r?`current`:`after`;return(0,A.jsx)(`li`,{className:`review-step-item step-${n}`,children:(0,A.jsxs)(D,{to:e.path,"data-step-link":e.id,"aria-current":n===`current`?`step`:void 0,children:[(0,A.jsx)(`span`,{className:`visually-hidden`,children:`Step ${t+1} of ${ko.length}: `}),(0,A.jsx)(`span`,{className:`step-number`,children:n===`before`?(0,A.jsx)(zi,{size:16,strokeWidth:2.5}):t+1}),` `,(0,A.jsxs)(`span`,{className:`step-text`,children:[(0,A.jsx)(`span`,{className:`step-label`,children:e.label}),` `,(0,A.jsx)(`span`,{className:`step-summary`,children:e.summary})]})]})},e.id)})})})}function ld({summary:e,children:t,className:n,defaultOpen:r=!1}){let[i,a]=(0,_.useState)(r),o=(0,_.useId)();return(0,A.jsxs)(`div`,{className:n?`disclosure ${n}`:`disclosure`,children:[(0,A.jsxs)(`button`,{type:`button`,className:`disclosure-button`,"aria-expanded":i,"aria-controls":o,onClick:()=>a(e=>!e),children:[e,(0,A.jsx)(Vi,{className:`disclosure-chevron`,"aria-hidden":`true`,size:16})]}),(0,A.jsx)(`div`,{id:o,className:`disclosure-panel`,hidden:!i,children:t})]})}function ud(){return(0,A.jsx)(`ul`,{className:`state-legend`,"aria-label":`What the underlines mean`,children:_l.map(e=>{let t=e.verdict?Cc[e.verdict]:void 0;return(0,A.jsxs)(`li`,{className:t?`legend-explained`:void 0,children:[(0,A.jsx)(`span`,{className:`state-swatch state-${e.state}`,"aria-hidden":`true`,children:`Abc`}),(0,A.jsxs)(`span`,{className:`legend-text`,children:[(0,A.jsx)(`span`,{className:`legend-label`,children:e.label}),(0,A.jsxs)(`span`,{className:`visually-hidden`,children:[`, shown with a `,e.line,t?`. `:``]}),t?(0,A.jsx)(`span`,{className:`legend-meaning`,children:t}):null]})]},e.state)})})}function dd(){let e=pl();return(0,A.jsx)(`dl`,{className:`verdict-key`,children:xc.map(t=>(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:(0,A.jsx)(tu,{verdict:t})}),(0,A.jsx)(`dd`,{children:ju(e,t)})]},t))})}function fd({defaultOpen:e=!1}){return(0,A.jsxs)(ld,{className:`verdict-key-disclosure`,summary:`What the results mean`,defaultOpen:e,children:[(0,A.jsx)(dd,{}),(0,A.jsx)(`p`,{className:`key-note`,children:`Missing evidence is not contradiction. Only Contradicted means evidence rejects a claim.`})]})}var pd=`No Experiment C proposition profile is stored for this library record. Recorded reference counts come from the frozen verifier summary on the matched claim.`;function md(e,t,n){let r=n?.frozen_experiment_c;if(r)return{source:`scenario_frozen_experiment_c`,evidenceCount:r.evidence_ids.length,assertionCount:r.assertion_ids.length,unresolvedLabels:[...r.unresolved_dependencies],checks:r.proposition_checks};if(t.exact_ccb_match){let n=e.getBundle().claim_library.benchmark_claims.find(e=>e.claim_id===t.exact_ccb_match);if(n){let e=n.frozen_verifier;return{source:`frozen_verifier_summary`,evidenceCount:e.evidence_ids.length,assertionCount:e.assertion_ids.length,unresolvedLabels:[...e.unresolved_dependencies],checks:[]}}}return{source:`none`,evidenceCount:0,assertionCount:0,unresolvedLabels:[],checks:[]}}function hd(e){return e?Mo[e]??e:null}function gd(e,t){return e.propositions.map(e=>{let n=t.find(t=>t.subject===e.subject&&t.predicate===e.predicate&&t.object===e.object);return{subject:e.subject,predicate:e.predicate,predicatePlain:jo[e.predicate]??e.predicate,object:e.object,sourceScope:e.source_scope,identityScope:e.identity_scope,componentVerdict:n?.verdict??null,dependencies:n?.unresolved_dependencies??[],lifecycle:hd(n?.lifecycle_state??null)}})}function _d(e,t,n){return`${e} ${e===1?t:n}`}function vd(e){switch(e.treatment){case`curated_mapping`:return`Curated scenario mapping`;case`scenario_entity`:return`Scenario entity reference`;case`organisation_boundary`:return`Organisation-specific boundary`;case`policy_boundary`:return`Human and policy boundary`}}function yd(e){return e.map((e,t)=>{let n=e.dependencies.length>0?` Dependency: ${e.dependencies.join(`, `)}.`:``;return`Proposition ${t+1}: ${e.subject} ${e.predicatePlain} ${e.object}.${n}`}).join(` `)}function bd(e,t,n,r){let i=To[e.ending];if(e.ending===`evidence_available`){let e=r?` Lifecycle: ${r}.`:``;return`${i.detail}. ${_d(t,`recorded evidence reference`,`recorded evidence references`)}. ${_d(n,`recorded assertion reference`,`recorded assertion references`)}.${e}`}return!e.boundaryStatus||e.boundaryStatus===i.detail?i.detail:`${i.detail}. ${e.boundaryStatus}.`}function xd(e){let t=To[e.ending];return{phrase:e,kind:`boundary`,exactText:null,clId:null,ccbId:null,exactMatchCcb:null,displayedSource:`Not applicable`,displayedVerdict:null,profileNote:null,propositions:[],evidenceCount:null,assertionCount:null,unresolvedCount:null,unresolvedLabels:[],lifecycleSummary:null,availabilitySource:`none`,connector:t.connector,stages:[{title:`Illustrative AI phrase`,body:e.text},{title:vd(e),body:e.treatmentLabel},{title:`Recorded verdict`,body:`Not applicable. No verifier verdict.`},{title:t.heading,body:bd(e,0,0,null)}]}}function Sd(e,t){if(!t.clId)return xd(t);let n=e.practitionerVerdict(t.clId);if(!n||!n.verdict)throw Error(`No recorded practitioner verdict for ${t.clId}.`);let r=e.getBundle(),i=r.claim_library.demonstrator_claims.find(e=>e.cl_id===t.clId);if(!i)throw Error(`Missing registered claim ${t.clId}.`);let a=md(e,i,ol(r,t.clId));if(t.ending===`evidence_available`&&a.evidenceCount<1)throw Error(`${t.clId} is marked evidence available but the recorded result has no evidence ids.`);let o=gd(i,a.checks),s=[...new Set(o.map(e=>e.lifecycle).filter(e=>e!==null))],c=t.ending===`evidence_available`&&s.length>0?s.join(`, `):null,l=a.source===`frozen_verifier_summary`?pd:null,u=To[t.ending],d=`${n.label}. ${Sc[n.verdict]}.${l?` ${l}`:``}`,f=[{title:`Illustrative AI phrase`,body:t.text},{title:vd(t),body:t.treatmentLabel},{title:`Exact registered claim`,body:i.exact_text},{title:`Atomic proposition`,body:yd(o)},{title:`Recorded verdict`,body:d},{title:u.heading,body:bd(t,a.evidenceCount,a.assertionCount,c)}];return{phrase:t,kind:`claim`,exactText:i.exact_text,clId:i.cl_id,ccbId:t.ccbId??null,exactMatchCcb:i.exact_ccb_match,displayedSource:n.label,displayedVerdict:n.verdict,profileNote:l,propositions:o,evidenceCount:a.evidenceCount,assertionCount:a.assertionCount,unresolvedCount:a.unresolvedLabels.length,unresolvedLabels:a.unresolvedLabels,lifecycleSummary:c,availabilitySource:a.source,connector:u.connector,stages:f}}var Cd=[`SUPPORTED`,`SOURCE_SUPPORTED`],wd={UNRESOLVED:`No accepted assertion decides it`,INSUFFICIENT_COVERAGE:`Required coverage is absent`,NO_ANSWER:`The query cannot produce this answer`,CONTRADICTED:`Validated evidence rejects it`};function Td(e,t,n){return`${e} ${e===1?t:n}`}function Ed(e,t){let n=e.propositions.length,r=e.propositions.map(e=>e.componentVerdict).filter(e=>e!==null),i=e.propositions.find(e=>e.componentVerdict===`UNRESOLVED`)?.subject??null;if(r.length>0){let e=r.filter(e=>Cd.includes(e)).length;return e===n?{state:`ok`,detail:`${e} of ${n} reach evidence`,unresolvedSubject:i}:e>0?{state:`part`,detail:`${e} of ${n} reach evidence`,unresolvedSubject:i}:{state:`stop`,detail:t??wd[r[0]]??`Not reached`,unresolvedSubject:i}}let a=e.displayedVerdict;return a&&Cd.includes(a)?{state:`ok`,detail:`${n} of ${n} ${n===1?`reaches`:`reach`} evidence`,unresolvedSubject:i}:a===`PARTIALLY_SUPPORTED`?{state:`part`,detail:`Some reach evidence`,unresolvedSubject:i}:{state:`stop`,detail:t??(a?wd[a]:null)??`Not reached`,unresolvedSubject:i}}function Dd(e,t,n,r){let i=[];n&&i.push({id:`phrase`,label:`AI phrase`,state:`ok`,detail:`Illustrative AI`});let a=To[e.phrase.ending];if(!e.clId)return i.push({id:`claim`,label:`Registered claim`,state:`stop`,detail:a.detail},{id:`proposition`,label:`Proposition`,state:`none`,detail:`Not reached`},{id:`evidence`,label:`Evidence`,state:`none`,detail:`Not reached`},{id:`source`,label:`Source`,state:`none`,detail:`Not reached`}),{steps:i,note:e.phrase.treatment===`organisation_boundary`?`Public CTI cannot establish this. Local organisational evidence is needed.`:e.phrase.treatment===`policy_boundary`?`Evidence can qualify a claim. It cannot authorise action.`:`This phrase is not mapped to a registered claim, so the verifier did not check it.`};let o=e.phrase.id===`E`&&r;i.push({id:`claim`,label:`Registered claim`,state:`ok`,detail:o?`${e.clId}, narrower than the phrase`:e.clId});let s=Ed(e,r&&e.phrase.ending!==`evidence_available`?a.detail:null);if(i.push({id:`proposition`,label:`Proposition`,state:s.state,detail:s.detail}),s.state===`stop`)return i.push({id:`evidence`,label:`Evidence`,state:`none`,detail:`Not reached`},{id:`source`,label:`Source`,state:`none`,detail:`Not reached`}),{steps:i,note:`The path stops before any source. Missing evidence is not contradiction.`};let c=s.state===`part`,l=t?c?`Supports one part only`:`Stored excerpt`:(e.evidenceCount??0)>0?Td(e.evidenceCount??0,`evidence reference`,`evidence references`):`No stored excerpt`,u=t||(e.evidenceCount??0)>0?c?`part`:`ok`:`none`;return i.push({id:`evidence`,label:`Evidence`,state:u,detail:l}),i.push({id:`source`,label:`Source`,state:u===`none`?`none`:u,detail:t?.publisher&&t.publisher!==`Not recorded`?t.publisher:`Not recorded`}),{steps:i,note:c?`${s.unresolvedSubject?`The ${s.unresolvedSubject} part`:`The unsupported part`} stops at its proposition. Missing evidence is not contradiction.`:null}}function Od(e,t,n){let r=t.phrase,i=t.displayedSource,a=t.clId?Eu(e,r,i):null,o=t.clId?Tu(e,t.clId,i):null,{steps:s,note:c}=Dd(t,o,n.flagship,n.flagship),l=hl(t.displayedVerdict,r.treatment),u=s.some(e=>e.id===`proposition`&&e.state===`part`),d=n.meaning??(n.flagship?Oo[r.id]:t.displayedVerdict?Cc[t.displayedVerdict]??ju(e,t.displayedVerdict):`No practitioner-facing recorded result is available for this registered claim.`);return{key:n.flagship?r.id:t.clId??r.id,quote:n.flagship?r.text:t.exactText??r.text,state:l,verdict:t.displayedVerdict,boundaryLabel:t.displayedVerdict||l!==`local`&&l!==`policy`&&l!==`entity`?null:gl[l],meaning:d,registeredClaim:n.flagship?t.exactText:null,clId:t.clId,ccbId:t.ccbId??t.exactMatchCcb,sourceLabel:t.clId?Au(e,i):`No verifier verdict`,technicalSource:i,curated:n.flagship&&r.treatment===`curated_mapping`,mappingNote:n.flagship?r.explanation:null,excerpt:o,excerptCaption:o&&u?`This excerpt supports one part only: ${o.propositionPlain}.`:null,noExcerptReason:o?null:t.clId?`No stored excerpt reaches this claim.`:`Not a verifier claim, so there is no evidence excerpt.`,reach:s,reachNote:c,propositions:t.propositions,profileNote:t.profileNote,evidenceCount:t.evidenceCount,assertionCount:t.assertionCount,review:a}}function kd(e,t){return Od(e,Sd(e,t),{flagship:!0})}var Ad=`Not recorded. The demonstrator card selects an evidence span, not a managed assertion.`;function jd(e,t){let n=ol(e.getBundle(),t);if(!n?.demonstrator_card)return null;let r=n.verifier_evidence;return r.lifecycle_state||(r.assertion_ids??[]).length>0||r.assertion_id?null:Ad}var Md={check:`check-heading`,qualify:`wording-heading`,decide:`human-decision-heading`};function Nd(e){let t=window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches;document.getElementById(e)?.scrollIntoView?.({block:`start`,behavior:t?`auto`:`smooth`})}function Pd(e){let t=e?.phrase;return Eo.some(e=>e.id===t)?t:null}function Fd(){let{step:e}=Et(),t=Ao(e);return t===null?(0,A.jsx)(Jt,{to:`/review/ai-incident`,replace:!0}):(0,A.jsx)(Id,{step:t})}function Id({step:e}){let t=xt(),n=ci(e=>e.mode===`guided`),r=(0,_.useRef)(e);return(0,_.useEffect)(()=>{let e=Pd(t.state);e&&so.getState().select(e)},[t.state]),(0,_.useEffect)(()=>{r.current!==e&&(r.current=e,(document.scrollingElement??document.documentElement).scrollTop=0,n||document.getElementById(Md[e])?.focus({preventScroll:!0}))},[e,n]),(0,A.jsxs)(`article`,{className:`incident-page`,"data-step":e,children:[(0,A.jsxs)(`header`,{className:`incident-head`,children:[(0,A.jsxs)(`div`,{className:`incident-meta`,children:[(0,A.jsxs)(`p`,{className:`eyebrow`,children:[`Synthetic scenario · Incident `,(0,A.jsx)(`span`,{className:`claim-id`,children:wo.incidentId})]}),(0,A.jsxs)(`p`,{className:`badge-row`,children:[(0,A.jsx)(Ul,{type:`SYNTHETIC_SCENARIO`}),(0,A.jsx)(Ul,{type:`ILLUSTRATIVE_AI_ASSESSMENT`}),(0,A.jsx)(Ul,{type:`CURATED_MAPPING`})]})]}),(0,A.jsx)(`h1`,{children:`AI Incident Assessment Review`}),(0,A.jsxs)(`p`,{className:`lede`,children:[`An AI assistant drafted an assessment of a suspicious Zimbra login at `,wo.organisation,`, a synthetic organisation. Check each phrase against the recorded evidence, qualify the wording, then decide how far to rely on it.`]})]}),(0,A.jsx)(Ld,{}),(0,A.jsx)(cd,{current:e}),e===`check`?(0,A.jsx)(Rd,{}):null,e===`qualify`?(0,A.jsxs)(`section`,{className:`review-step`,"aria-label":`Qualify wording`,children:[(0,A.jsx)(ad,{}),(0,A.jsxs)(`p`,{className:`step-actions no-print`,children:[(0,A.jsxs)(D,{className:`button-quiet`,to:`/review/ai-incident`,children:[(0,A.jsx)(Ci,{"aria-hidden":`true`,size:18}),`Back to claims`]}),(0,A.jsxs)(D,{className:`button`,to:`/review/ai-incident/decide`,children:[`Decide and record`,(0,A.jsx)(Ti,{"aria-hidden":`true`,size:18})]})]})]}):null,e===`decide`?(0,A.jsxs)(`section`,{className:`review-step`,"aria-label":`Decide and record`,children:[(0,A.jsx)(Ku,{}),(0,A.jsx)(`p`,{className:`step-actions step-actions-start no-print`,children:(0,A.jsxs)(D,{className:`button-quiet`,to:`/review/ai-incident/qualify`,children:[(0,A.jsx)(Ci,{"aria-hidden":`true`,size:18}),`Back to wording`]})})]}):null]})}function Ld(){let e=[[`Organisation`,wo.organisation,!1],[`Asset`,wo.asset,!0],[`Service`,wo.service,!1],[`Detection source`,wo.detectionSource,!1],[`Priority`,`${wo.priority} priority`,!1],[`Review state`,wo.reviewState,!1]];return(0,A.jsxs)(`section`,{className:`incident-strip`,"aria-label":`Synthetic incident context`,children:[(0,A.jsx)(`dl`,{children:e.map(([e,t,n])=>(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:e}),(0,A.jsx)(`dd`,{className:n?`claim-id`:void 0,children:t})]},e))}),(0,A.jsxs)(`details`,{className:`incident-more`,children:[(0,A.jsxs)(`summary`,{children:[`Synthetic observations (`,wo.observations.length,`)`]}),(0,A.jsx)(`ul`,{"aria-label":`Synthetic observations`,children:wo.observations.map(e=>(0,A.jsx)(`li`,{children:e},e))}),(0,A.jsxs)(`p`,{className:`muted`,children:[wo.organisationLabel,`. `,wo.fieldNote]})]})]})}function Rd(){let e=pl(),t=co(e=>e.selected),n=co(e=>e.inspected),r=co(e=>e.select),i=ci(e=>e.mode===`guided`),a=ci(e=>e.chapterIndex),o=i?Xr[a]:void 0,s=o?.to===`/review/ai-incident`?o.focus??null:null,[c,l]=(0,_.useState)(!1),u=(0,_.useRef)(null),d=Eo.find(e=>e.id===t)??null,f=(0,_.useMemo)(()=>d?kd(e,d):null,[e,d]),p=(0,_.useMemo)(()=>d&&f?Eu(e,d,f.technicalSource):null,[e,d,f]);(0,_.useEffect)(()=>{if(!s||!window.matchMedia?.(`(min-width: 960px)`).matches)return;let e=document.querySelector(`[data-tour-target="${s}"]`),t=window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches;e?.scrollIntoView?.({block:`nearest`,behavior:t?`auto`:`smooth`})},[s,t]);function m(e){u.current=e,l(!0)}function h(e){r(e),window.matchMedia?.(`(max-width: 959px)`).matches&&requestAnimationFrame(()=>Nd(`selected-claim`))}let g=f&&d?`${Do[d.id]}: ${f.verdict?Sc[f.verdict]:f.boundaryLabel??``}`:``;return(0,A.jsxs)(A.Fragment,{children:[(0,A.jsxs)(`section`,{className:`review-step step-check`,"aria-labelledby":`check-heading`,children:[(0,A.jsxs)(`div`,{className:`step-head`,children:[(0,A.jsx)(`h2`,{id:`check-heading`,tabIndex:-1,children:`Check each claim`}),i?null:(0,A.jsxs)(`p`,{children:[(0,A.jsx)(wa,{"aria-hidden":`true`,size:18,className:`inline-icon`}),` Select an underlined phrase. The panel shows the claim it was checked against, the recorded result, and how far the evidence reaches.`]})]}),(0,A.jsxs)(`div`,{className:`check-layout`,children:[(0,A.jsxs)(`div`,{className:`assessment-col`,children:[(0,A.jsxs)(`section`,{className:`assessment-card`,"aria-labelledby":`assessment-heading`,"data-origin":`ILLUSTRATIVE_UI`,"data-presentation":`ILLUSTRATIVE_AI_ASSESSMENT`,"data-tour-target":`paragraph`,"data-tour-active":s===`paragraph`?`true`:void 0,children:[(0,A.jsxs)(`div`,{className:`card-head`,children:[(0,A.jsx)(`h3`,{id:`assessment-heading`,className:`card-heading`,children:`The assessment under review`}),(0,A.jsx)(`p`,{className:`muted`,children:So})]}),(0,A.jsx)(yl,{selectedId:t,onSelect:h}),(0,A.jsx)(ud,{})]}),(0,A.jsx)(fd,{}),(0,A.jsx)(sd,{inspected:n})]}),(0,A.jsxs)(`div`,{className:`panel-col`,id:`selected-claim`,children:[(0,A.jsx)(`p`,{className:`visually-hidden`,role:`status`,children:g}),f?(0,A.jsx)(au,{model:f,kicker:`Selected phrase`,level:3,onInspect:p?m:void 0,onInspectProposition:p?(e,t)=>m(t):void 0,tourTarget:s===`panel`||s===`reach`?s:null}):(0,A.jsxs)(`div`,{className:`claim-panel claim-panel-empty`,"data-tour-target":`panel`,children:[(0,A.jsx)(wa,{"aria-hidden":`true`,size:28}),(0,A.jsx)(`p`,{children:`Select an underlined phrase to see what the evidence supports.`})]}),(0,A.jsx)(`p`,{className:`panel-back`,children:(0,A.jsx)(`button`,{type:`button`,className:`text-button`,onClick:()=>Nd(`assessment-heading`),children:`Choose another phrase`})})]})]})]}),p?(0,A.jsx)(Zu,{review:p,onShowProfile:m},p.phrase.id):null,(0,A.jsx)(`p`,{className:`step-actions no-print`,children:(0,A.jsxs)(D,{className:`button`,to:`/review/ai-incident/qualify`,children:[`Qualify wording`,(0,A.jsx)(Ti,{"aria-hidden":`true`,size:18})]})}),(0,A.jsx)(Iu,{review:p,open:c,onClose:()=>l(!1),returnFocus:u})]})}function zd(){return(0,A.jsxs)(`div`,{className:`reading-guide`,children:[(0,A.jsx)(`ul`,{children:$n.map(e=>(0,A.jsxs)(`li`,{children:[(0,A.jsx)(Mu,{origin:e.origin}),(0,A.jsx)(`p`,{children:e.text})]},e.origin))}),(0,A.jsx)(`p`,{className:`legend-caption`,children:`Illustrative presentation types, not separate origins`}),(0,A.jsxs)(`ul`,{className:`chip-row`,"aria-label":`Illustrative presentation types`,children:[(0,A.jsx)(`li`,{children:(0,A.jsx)(Ul,{type:`SYNTHETIC_SCENARIO`})}),(0,A.jsx)(`li`,{children:(0,A.jsx)(Ul,{type:`CURATED_MAPPING`})})]})]})}function Bd(){return(0,A.jsx)(ld,{className:`read-demo`,summary:`How to read this demo`,children:(0,A.jsx)(zd,{})})}var Vd=[Yl.PUBLIC_SOURCE,Yl.REGISTERED_EXACT_TEMPLATE,Yl.FROZEN_VERIFIER,Yl.JUSTIFICATION_PROFILE,Kl.judgment,Yl.CONCEPTUAL_FUTURE];function Hd(e){return e.startsWith(`Future`)?`dashed`:e===`Not implemented`?`dotted`:e===`Demonstration-only`?`dashed`:`solid`}function Ud(){return(0,A.jsxs)(`section`,{className:`system-map`,id:`system-map`,"aria-labelledby":`system-map-heading`,children:[(0,A.jsx)(`h2`,{id:`system-map-heading`,children:`How the proposed system works`}),(0,A.jsx)(`p`,{children:`The line is a reading of the prototype. It is not a live pipeline.`}),(0,A.jsx)(`ol`,{className:`system-map-layers`,children:ti.map((e,t)=>(0,A.jsxs)(`li`,{className:`system-map-layer line-${Hd(e.status)}`,children:[(0,A.jsx)(Gl,{icon:Vd[t]??Kl.evidence}),(0,A.jsx)(`span`,{className:`system-map-label`,children:e.label}),(0,A.jsx)(`span`,{className:`system-map-status`,children:e.status}),(0,A.jsx)(`span`,{className:`system-map-note`,children:e.note})]},e.id))}),(0,A.jsx)(`ul`,{"aria-label":`System map status language`,children:Yr.map(e=>(0,A.jsx)(`li`,{children:e},e))}),ni.map(e=>(0,A.jsx)(`p`,{children:e},e))]})}var Wd=[[`Source-supported`,`A recorded source supports the statement inside that source’s scope.`],[`Partially supported`,`Part of the claim is supported and part remains unresolved.`],[`Proposed`,`The assertion is recorded and has not been accepted as validated fact.`],[`Unresolved`,`Required evidence or a dependency is absent. Absence is not contradiction.`],[`Curated mapping`,`A person prepared this association for the demonstrator.`],[`Profile context`,`Additional context for the justification profile. It is not verifier evidence.`]];function Gd(){return(0,A.jsx)(`dl`,{className:`term-legend`,"aria-label":`Short definitions`,children:Wd.map(([e,t])=>(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:e}),(0,A.jsx)(`dd`,{children:t})]},e))})}var Kd=[[`about-status`,`What is real and what is not`],[`system-map`,`How the proposed system works`],[`about-results`,`What the results mean`],[`about-terms`,`Short definitions`],[`about-provenance`,`Data provenance`],[`about-contract`,`Input-contract limitation`],[`about-ethics`,`Ethics and feedback`],[`about-reading`,`How to read this demo`]];function qd(e){let t=document.getElementById(e);if(!t)return;let n=t.querySelector(`h2`)??t;n.setAttribute(`tabindex`,`-1`);let r=window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches;t.scrollIntoView?.({block:`start`,behavior:r?`auto`:`smooth`}),n.focus({preventScroll:!0})}function Jd(){let e=pl(),t=e.getBundle(),n=el(),r=[{id:`implemented`,label:`Implemented or frozen`,heading:`What is implemented or frozen`,items:[`Static data snapshot`,`40 registered exact templates`,`50 benchmark references`,`19 exact CL–CCB overlaps`,`Frozen verifier records (recorded verifier execution, ${Ou(e)})`,`Recorded demonstrator results`,`Recorded justification profiles`,`Seven epistemic verdicts`,`Six categorical justification dimensions`,`Graph writes in the source captures: ${t.package_metadata.graph_writes_in_source_captures}`]},{id:`illustrative`,label:`Synthetic or illustrative`,heading:`What is synthetic or illustrative`,items:[`Southern Cross Utilities`,`The simulated incident and asset`,`The illustrative AI assessment`,`Curated phrase mapping`,`Qualified wording`,`Public and local guidance`,`Assertion-journey narration`]},{id:`future`,label:`Conceptual future`,heading:`What is conceptual future capability`,items:[`Live claim normalisation`,`SIEM or XDR integration`,`Local telemetry`,`A policy engine`,`Operational connectors`,`Partner-specific integration`,`Automatic qualification`,`A lifecycle management console`]},{id:`not-implemented`,label:`Not implemented`,heading:`What is not implemented`,items:[`Arbitrary free-text verification`,`Live Neo4j`,`A live language model`,`Private telemetry`,`Organisational exposure assessment`,`Operational action`,`Performance improvement claims`,`Formal practitioner-study results`]}];return(0,A.jsxs)(`article`,{className:`about-page`,children:[(0,A.jsx)(`h1`,{children:`About and limitations`}),(0,A.jsx)(`p`,{className:`lede`,children:`CTI Evidence Studio is a static research prototype. It shows how recorded public evidence can qualify an AI assessment before a person decides how far to rely on it.`}),(0,A.jsxs)(`nav`,{className:`page-contents`,"aria-label":`On this page`,children:[(0,A.jsx)(`h2`,{className:`contents-heading`,children:`On this page`}),(0,A.jsx)(`ul`,{children:Kd.map(([e,t])=>(0,A.jsx)(`li`,{children:(0,A.jsx)(`button`,{type:`button`,className:`text-button`,onClick:()=>qd(e),children:t})},e))})]}),(0,A.jsxs)(`section`,{id:`about-status`,className:`about-section`,"aria-labelledby":`about-status-heading`,children:[(0,A.jsx)(`h2`,{id:`about-status-heading`,children:`What is real and what is not`}),(0,A.jsx)(`div`,{className:`status-grid`,children:r.map((e,t)=>(0,A.jsxs)(`section`,{id:e.id,className:`status-tile status-${e.id}`,"aria-labelledby":`${e.id}-heading`,children:[(0,A.jsxs)(`p`,{className:`status-label`,children:[(0,A.jsx)(Gl,{icon:$l[t]}),e.label]}),(0,A.jsx)(`h3`,{id:`${e.id}-heading`,children:e.heading}),(0,A.jsx)(`ul`,{children:e.items.map(e=>(0,A.jsx)(`li`,{children:e},e))})]},e.id))})]}),(0,A.jsx)(Ud,{}),(0,A.jsxs)(`section`,{id:`about-results`,className:`about-section`,"aria-labelledby":`about-results-heading`,children:[(0,A.jsx)(`h2`,{id:`about-results-heading`,children:`What the results mean`}),(0,A.jsx)(dd,{}),(0,A.jsx)(`p`,{className:`muted`,children:`Missing evidence is not contradiction. Only Contradicted means evidence rejects a claim.`})]}),(0,A.jsxs)(`section`,{id:`about-terms`,className:`about-section`,"aria-labelledby":`about-terms-heading`,children:[(0,A.jsx)(`h2`,{id:`about-terms-heading`,children:`Short definitions`}),(0,A.jsx)(Gd,{})]}),(0,A.jsxs)(`section`,{id:`about-provenance`,className:`about-section`,"aria-labelledby":`about-provenance-heading`,children:[(0,A.jsx)(`h2`,{id:`about-provenance-heading`,children:`Data provenance`}),(0,A.jsxs)(`dl`,{className:`evidence-facts`,children:[(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Package ID`}),(0,A.jsx)(`dd`,{children:t.package_metadata.package_id})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Snapshot SHA-256`}),(0,A.jsx)(`dd`,{className:`claim-id wrap-id`,children:n.snapshotSha256})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Baseline signature`}),(0,A.jsx)(`dd`,{className:`claim-id wrap-id`,children:n.baselineSignature})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Profile version`}),(0,A.jsx)(`dd`,{children:n.profileFunctionVersion})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Review status`}),(0,A.jsx)(`dd`,{children:t.package_metadata.review_status_on_frozen_profiles})]})]})]}),(0,A.jsxs)(`section`,{id:`about-contract`,className:`about-section`,"aria-labelledby":`about-contract-heading`,children:[(0,A.jsx)(`h2`,{id:`about-contract-heading`,children:`Current input-contract limitation`}),(0,A.jsx)(`p`,{children:`Natural-language interpretation remains limited.`}),(0,A.jsx)(`p`,{children:`40 exact registered templates. 50 benchmark references. 19 exact overlaps.`}),(0,A.jsxs)(`details`,{className:`audit-details`,children:[(0,A.jsx)(`summary`,{children:`Research evaluation details`}),(0,A.jsx)(`p`,{children:`31 wording misses sit outside the 19 exact overlaps.`}),(0,A.jsx)(`p`,{children:`22/50 recorded agreement. This is not a generic factual-accuracy score for the knowledge graph. The recorded result is heavily affected by exact-template mismatch between the registries.`}),(0,A.jsx)(`p`,{children:`Technical labels such as Frozen Experiment C stay in audit disclosures. A benchmark reference stays audit-only.`})]})]}),(0,A.jsxs)(`section`,{id:`about-ethics`,className:`about-section`,"aria-labelledby":`about-ethics-heading`,children:[(0,A.jsx)(`h2`,{id:`about-ethics-heading`,children:`Ethics and feedback boundary`}),(0,A.jsx)(`p`,{children:`Feedback on this prototype is formative. It is not the formal practitioner study. The app collects no identity and does not transmit the local review. An external feedback form stays separate.`})]}),(0,A.jsxs)(`section`,{id:`about-reading`,className:`about-section`,"aria-labelledby":`about-reading-heading`,children:[(0,A.jsx)(`h2`,{id:`about-reading-heading`,children:`How to read this demo`}),(0,A.jsx)(zd,{})]})]})}var Yd=[{title:`Contextual object`,entered:`The Microsoft public report and its exact stored evidence span enter the review.`,recorded:`The span is recorded as verifier evidence.`,changed:`The stored characters stay unchanged.`,unchanged:`The report is not rewritten.`,use:`A public source is available for inspection.`},{title:`Assertion-generating mechanism`,entered:`A source observation and the illustrative AI sentence enter.`,recorded:`The alias relation is recorded from the source.`,changed:`The synthetic sentence does not become a verifier claim by itself.`,unchanged:`No live model is called.`,use:`The mechanism is illustrative.`},{title:`Managed assertion`,entered:`The alias proposition enters with its source scope.`,recorded:`The assertion receives a stable identifier, a source-naming modality, and a source-statement factuality.`,changed:`The evidence reference is attached.`,unchanged:`The APT28 proposition is not accepted.`,use:`The managed assertion can be inspected.`,codes:`Modality SOURCE_NAMING · Factuality SOURCE_STATEMENT`},{title:`Lifecycle and validation`,entered:`The alias assertion enters as proposed.`,recorded:`Lifecycle stays proposed. The profile validation state stays proposed.`,changed:`The CVE/CWE example can contrast an automatically validated lifecycle.`,unchanged:`Human review does not change PROPOSED to human validated.`,use:`Validation state is categorical.`,codes:`Lifecycle PROPOSED · Contrast AUTOMATICALLY_VALIDATED`},{title:`Assertion relations`,entered:`The unresolved APT28 dependency and the proposed AIVD/MIVD distinction enter.`,recorded:`Verifier evidence and profile context stay in separate sections.`,changed:`The truncated excerpt stays truncated.`,unchanged:`The profile context is not promoted to verifier evidence.`,use:`The relation remains unresolved.`,codes:`Profile relation DISTINCT_FROM (proposed)`},{title:`Current-use eligibility`,entered:`The reviewer considers threat hunting, an internal note, public attribution, or operational action.`,recorded:`Eligibility is simulated through the flagship human review.`,changed:`No policy engine records a new eligibility state.`,unchanged:`The PoC does not create a revalidation task.`,use:`Use depends on the human judgment.`},{title:`Human-guided operational use`,entered:`A person may treat the supported naming as a qualified lead.`,recorded:`The summary can record seek-more-evidence or escalation.`,changed:`No operational connector runs.`,unchanged:`No blocking, isolation, or patching is executed.`,use:`No operational action is justified by this PoC alone.`}],Xd=[`Qualified lead`,`Internal briefing`,`Seek more evidence`,`Escalation`,`No operational action in the PoC.`],Zd=5;function Qd(){let[e,t]=(0,_.useState)(0),[n,r]=(0,_.useState)(!1),[i,a]=(0,_.useState)(!1),o=Yd[e]??Yd[0],s=Yd.length-1;return(0,A.jsxs)(`article`,{className:`journey-page`,children:[(0,A.jsx)(`h1`,{children:`Assertion lifecycle mapping`}),(0,A.jsx)(`p`,{className:`lede`,children:`This PoC demonstrates the verification and use-eligibility segment of the broader Assertion Lifecycle System. It does not implement the complete lifecycle-management framework.`}),(0,A.jsxs)(`div`,{className:`journey-layout`,children:[(0,A.jsx)(`ol`,{className:`journey-stages`,"aria-label":`Assertion journey`,children:Yd.map((n,r)=>(0,A.jsx)(`li`,{className:r<e?`stage-before`:r===e?`stage-current`:`stage-after`,children:(0,A.jsxs)(`button`,{type:`button`,className:`journey-stage`,"aria-current":r===e?`step`:void 0,onClick:()=>t(r),children:[(0,A.jsx)(`span`,{className:`journey-token`,"aria-hidden":`true`,children:(0,A.jsx)(Gl,{icon:Xl[r]??Xl[0]})}),(0,A.jsxs)(`span`,{children:[(0,A.jsxs)(`span`,{className:`journey-number`,children:[`Stage `,r+1]}),(0,A.jsx)(`span`,{className:`journey-title`,children:n.title})]})]})},n.title))}),(0,A.jsxs)(`section`,{className:`journey-detail`,"aria-labelledby":`journey-detail-heading`,"aria-live":`polite`,children:[(0,A.jsxs)(`p`,{className:`panel-kicker`,children:[`Stage `,e+1,` of `,Yd.length]}),(0,A.jsx)(`h2`,{id:`journey-detail-heading`,children:o.title}),(0,A.jsxs)(`dl`,{className:`journey-facts`,children:[(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`What entered`}),(0,A.jsx)(`dd`,{children:o.entered})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`What was recorded`}),(0,A.jsx)(`dd`,{children:o.recorded})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`What changed`}),(0,A.jsx)(`dd`,{children:o.changed})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`What did not change`}),(0,A.jsx)(`dd`,{children:o.unchanged})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`What use is currently justified`}),(0,A.jsx)(`dd`,{children:o.use})]})]}),o.codes?(0,A.jsx)(`p`,{className:`journey-codes claim-id`,children:o.codes}):null,e===Zd?(0,A.jsxs)(`div`,{className:`use-gate`,children:[(0,A.jsx)(`h3`,{children:`Use-specific justification threshold`}),(0,A.jsx)(`p`,{children:`The gate stays closed until a person inspects the intended use. It does not open by itself.`}),(0,A.jsx)(`button`,{type:`button`,className:`button-secondary`,onClick:()=>a(!0),children:`Inspect intended-use implications`}),i?(0,A.jsx)(`ul`,{children:Xd.map(e=>(0,A.jsx)(`li`,{children:e},e))}):null]}):null,e===s?(0,A.jsx)(`ul`,{"aria-label":`Currently justified uses`,children:Xd.map(e=>(0,A.jsx)(`li`,{children:e},e))}):null,(0,A.jsxs)(`p`,{className:`journey-nav`,children:[(0,A.jsxs)(`button`,{type:`button`,className:`button-quiet`,disabled:e===0,onClick:()=>t(e=>Math.max(e-1,0)),children:[(0,A.jsx)(Ci,{"aria-hidden":`true`,size:18}),`Previous stage`]}),(0,A.jsxs)(`button`,{type:`button`,className:`button`,disabled:e===s,onClick:()=>t(e=>Math.min(e+1,s)),children:[`Next stage`,(0,A.jsx)(Ti,{"aria-hidden":`true`,size:18})]})]})]})]}),(0,A.jsxs)(`p`,{className:`button-row`,children:[(0,A.jsx)(`button`,{type:`button`,className:`button-secondary`,onClick:()=>r(!0),children:`Inspect recorded state`}),(0,A.jsx)(`button`,{type:`button`,className:`button-secondary`,onClick:()=>t(Zd),children:`Understand current-use boundary`})]}),(0,A.jsx)(`p`,{role:`status`,className:`status-line`,children:n?`Recorded state inspected. Lifecycle remains PROPOSED. No task or connector was created.`:``}),(0,A.jsx)(`p`,{className:`muted`,children:`Verifier evidence and additional profile context remain separate. Selecting a stage only changes what this page explains; it does not change the recorded lifecycle. Human review does not change PROPOSED. The PoC does not create a revalidation task.`}),(0,A.jsx)(`p`,{children:(0,A.jsx)(D,{className:`text-link`,to:`/review/ai-incident`,children:`Open the flagship human review`})})]})}function $d(e,t,n,r=`no_accepted_exploitation`){return{id:`C`,text:t,trailing:``,treatment:`curated_mapping`,treatmentLabel:`Curated scenario mapping`,explanation:``,ending:r,clId:e,ccbId:n??void 0,expectedExactText:t}}function ef(e,t){let n=e.getBundle().claim_library.demonstrator_claims.find(e=>e.cl_id===t),r=ol(e.getBundle(),t),i=n?.exact_text??r?.frozen_experiment_c?.raw_input.claim_text;if(!i)return null;let a=r?.frozen_experiment_c?.evidence_ids.length??0,o=$d(t,i,r?.ccb_id??n?.exact_ccb_match,a>0?`evidence_available`:`no_accepted_exploitation`),s=e.practitionerVerdict(t);return s?{view:Sd(e,o),review:Eu(e,o,s.label)}:null}function tf({clId:e,kicker:t=`Registered claim`,researchLink:n=!0,showLifecycle:r=!1}){let i=pl(),a=(0,_.useMemo)(()=>ef(i,e),[i,e]),o=(0,_.useMemo)(()=>a?Od(i,a.view,{flagship:!1}):null,[i,a]),s=(0,_.useMemo)(()=>r?jd(i,e):null,[i,e,r]),[c,l]=(0,_.useState)(!1),u=(0,_.useRef)(null);if(!a||!o)return(0,A.jsx)(`p`,{children:`No registered claim was found.`});let{review:d}=a,f=e=>{u.current=e,l(!0)};return(0,A.jsxs)(`div`,{className:`recorded-claim`,children:[(0,A.jsx)(au,{model:o,kicker:t,lifecycleLine:s,onInspect:d?f:void 0,onInspectProposition:d?(e,t)=>f(t):void 0}),d?(0,A.jsx)(Zu,{review:d,onShowProfile:f}):a.view.displayedVerdict?(0,A.jsx)(`p`,{className:`muted`,children:`No verifier row and no justification profile are available for this demonstrator record.`}):null,n&&d?(0,A.jsx)(`p`,{children:(0,A.jsxs)(D,{className:`text-link`,to:`/evidence/${e}`,children:[`Open the full research evidence for `,e]})}):null,(0,A.jsx)(Iu,{review:d,open:c,onClose:()=>l(!1),returnFocus:u})]})}var nf=760,rf=390,af={"selected-claim":{x:380,y:38},"microsoft-report":{x:100,y:118},"microsoft-span":{x:290,y:118},"naming-assertion":{x:480,y:118},"void-blizzard":{x:380,y:228},"laundry-bear":{x:640,y:228},apt28:{x:125,y:342},"aivd-report":{x:450,y:342},"distinct-from":{x:650,y:342}},of=[{edge:`report-supports-naming`,from:`microsoft-report`,to:`microsoft-span`},{edge:`report-supports-naming`,from:`microsoft-span`,to:`naming-assertion`},{edge:`naming-connects-alias`,from:`naming-assertion`,to:`void-blizzard`},{edge:`naming-connects-alias`,from:`naming-assertion`,to:`laundry-bear`},{edge:`naming-connects-alias`,from:`void-blizzard`,to:`laundry-bear`},{edge:`apt28-unresolved`,from:`apt28`,to:`void-blizzard`},{edge:`aivd-profile-context`,from:`aivd-report`,to:`distinct-from`}],sf={teal:`Solid line: verifier evidence`,blue:`Double line: source-scoped naming`,amber:`Dashed line with a gap: unresolved`,purple:`Dotted line: profile context only`};function cf(e,t){let n=af[e],r=af[t];return!n||!r?``:`M ${n.x} ${n.y} L ${r.x} ${r.y}`}function lf(){let[e,t]=(0,_.useState)({kind:`edge`,id:Ml[0].id}),n=e.kind===`node`?jl.find(t=>t.id===e.id):void 0,r=e.kind===`edge`?Ml.find(t=>t.id===e.id):void 0,i=n??r,a=new Set(e.kind===`edge`?[e.id]:of.filter(t=>t.from===e.id||t.to===e.id).map(e=>e.edge));return(0,A.jsxs)(`section`,{className:`relationship-view`,"aria-labelledby":`relationship-heading`,children:[(0,A.jsx)(`h2`,{id:`relationship-heading`,children:`Focused evidence relationship view`}),(0,A.jsx)(`p`,{children:`This view shows the attribution relationships recorded for this scenario. It is not a complete CTI knowledge graph.`}),(0,A.jsxs)(`div`,{className:`relationship-layout`,children:[(0,A.jsxs)(`div`,{className:`relationship-graph`,"data-selected":`${e.kind}-${e.id}`,children:[(0,A.jsxs)(`svg`,{className:`relationship-svg`,viewBox:`0 0 ${nf} ${rf}`,"aria-hidden":`true`,children:[(0,A.jsx)(`rect`,{className:`relation-band band-microsoft`,x:`8`,y:`78`,width:744,height:`196`,rx:`14`}),(0,A.jsx)(`rect`,{className:`relation-band band-profile`,x:`320`,y:`300`,width:432,height:`84`,rx:`14`}),of.map(e=>{let t=Ml.find(t=>t.id===e.edge)?.style??`teal`,n=cf(e.from,e.to),r=a.has(e.edge)?` relation-active`:``;return(0,A.jsxs)(`g`,{children:[(0,A.jsx)(`path`,{className:`relation-line relation-${t}${r}`,d:n}),t===`blue`?(0,A.jsx)(`path`,{className:`relation-line-inner`,d:n}):null]},`${e.from}-${e.to}`)}),(0,A.jsx)(`text`,{className:`relation-band-label`,x:736,y:`100`,textAnchor:`end`,children:`Microsoft source scope`}),(0,A.jsx)(`text`,{className:`relation-band-label`,x:736,y:`378`,textAnchor:`end`,children:`Profile context only`}),(0,A.jsx)(`text`,{className:`relation-gap-mark`,x:`252`,y:`292`,textAnchor:`middle`,children:`?`})]}),(0,A.jsx)(`ul`,{className:`relationship-nodes`,"aria-label":`Relationship nodes`,children:jl.map(n=>{let r=af[n.id]??{x:0,y:0};return(0,A.jsx)(`li`,{style:{"--x":`${r.x/nf*100}%`,"--y":`${r.y/rf*100}%`},children:(0,A.jsxs)(`button`,{type:`button`,className:`relationship-node node-${n.id}`,"aria-pressed":e.kind===`node`&&e.id===n.id,onClick:()=>t({kind:`node`,id:n.id}),children:[(0,A.jsx)(Gl,{icon:df(n.id)}),(0,A.jsx)(`span`,{children:n.label})]})},n.id)})})]}),(0,A.jsxs)(`div`,{className:`relationship-side`,children:[(0,A.jsx)(`ul`,{className:`relationship-edges`,"aria-label":`Focused evidence relationships`,children:Ml.map(n=>(0,A.jsx)(`li`,{children:(0,A.jsxs)(`button`,{type:`button`,className:`relationship-edge relation-${n.style}`,"data-edge":n.id,"aria-pressed":e.kind===`edge`&&e.id===n.id,onClick:()=>t({kind:`edge`,id:n.id}),children:[(0,A.jsx)(`span`,{className:`edge-swatch`,"aria-hidden":`true`}),(0,A.jsxs)(`span`,{children:[n.label,(0,A.jsx)(`span`,{className:`edge-style`,children:sf[n.style]})]})]})},n.id))}),i?(0,A.jsx)(uf,{detail:i}):null]})]}),(0,A.jsx)(`ul`,{className:`relationship-limits`,"aria-label":`Relationship limits`,children:Nl.map(e=>(0,A.jsx)(`li`,{children:e},e))})]})}function uf({detail:e}){return(0,A.jsxs)(`div`,{className:`relationship-detail`,"aria-live":`polite`,children:[(0,A.jsx)(`h3`,{children:e.label}),(0,A.jsx)(`p`,{children:e.plain}),(0,A.jsxs)(`dl`,{children:[(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Source scope`}),(0,A.jsx)(`dd`,{children:e.scope})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Lifecycle`}),(0,A.jsx)(`dd`,{children:e.lifecycle})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Evidence role`}),(0,A.jsx)(`dd`,{children:e.kind})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Limitation`}),(0,A.jsx)(`dd`,{children:e.limitation})]})]})]})}function df(e){return e===`laundry-bear`?Zl.alias:e===`apt28`?Zl.unresolved:e.includes(`report`)?Zl.report:e.includes(`assertion`)||e===`distinct-from`?Zl.assertion:e.includes(`span`)?Zl.evidence:e===`selected-claim`?Zl.claim:Zl.actor}var ff=[[`Exploratory threat hunting`,`Potentially usable as a qualified lead.`],[`Internal incident note`,`Preserve Microsoft source scope and the unresolved APT28 leg.`],[`Review a public-attribution statement`,`Seek stronger independent identity evidence.`],[`Review an automated-action proposal`,`Automated action is not authorised.`]];function pf(){return(0,A.jsxs)(`article`,{className:`focus-page`,children:[(0,A.jsx)(`p`,{className:`eyebrow`,children:`Focused deep dive · Identity and attribution`}),(0,A.jsx)(`h1`,{children:`Attribution Under Uncertainty`}),(0,A.jsx)(`p`,{className:`lede`,children:`Can these three actor names safely be treated as one intrusion set? Microsoft names two of them together. No accepted evidence connects the third.`}),(0,A.jsx)(tf,{clId:`CL-17`,kicker:`Registered claim checked`}),(0,A.jsx)(lf,{}),(0,A.jsxs)(`section`,{className:`use-guidance`,"aria-labelledby":`attribution-uses`,children:[(0,A.jsx)(`h2`,{id:`attribution-uses`,children:`Same evidence, different uses`}),(0,A.jsx)(`p`,{className:`badge-row`,children:(0,A.jsx)(`span`,{className:`word-tag`,children:xr})}),(0,A.jsx)(`dl`,{className:`use-list`,children:ff.map(([e,t])=>(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:e}),(0,A.jsx)(`dd`,{children:t})]},e))})]}),(0,A.jsxs)(`p`,{className:`step-actions`,children:[(0,A.jsxs)(D,{className:`button-quiet`,to:`/review`,children:[(0,A.jsx)(Ci,{"aria-hidden":`true`,size:18}),`Back to scenarios`]}),(0,A.jsxs)(D,{className:`button`,to:`/review/ai-incident`,state:{phrase:`C`},children:[`Explore this claim in the complete human-review workflow`,(0,A.jsx)(Ti,{"aria-hidden":`true`,size:18})]})]})]})}function mf(e){return e.trim().replace(/\s+/g,` `)}function hf(e){return new Set(e.toLowerCase().split(/[^a-z0-9-]+/).filter(e=>e.length>1))}function gf(e){return mf(e).split(` `).length>=4}function _f(e,t,n=3){let r=mf(e),i=t.find(e=>mf(e.text)===r)??null,a=hf(r);return{exact:i,nearest:t.filter(e=>e!==i).map(e=>{let t=hf(e.text),n=0;for(let e of a)t.has(e)&&(n+=1);let r=new Set([...a,...t]).size;return{template:e,overlap:r===0?0:n/r}}).filter(e=>e.overlap>0).sort((e,t)=>t.overlap-e.overlap).slice(0,n).map(e=>e.template)}}function vf(e,t){let n=0;for(;n<e.length&&n<t.length&&e[n]===t[n];)n+=1;let r=0;for(;r<e.length-n&&r<t.length-n&&e[e.length-1-r]===t[t.length-1-r];)r+=1;return{prefix:e.slice(0,n),added:e.slice(n,e.length-r),removed:t.slice(n,t.length-r),suffix:e.slice(e.length-r)}}var yf=[Tc.frozen_experiment_c,Tc.recorded_demonstrator_result,Tc.no_recorded_result];function bf(){let e=pl(),[t,n]=(0,_.useState)(``),[r,i]=(0,_.useState)(`all`),[a,o]=(0,_.useState)(`all`),[s,c]=(0,_.useState)(`all`),[l,u]=(0,_.useState)(null),d=(0,_.useMemo)(()=>e.listDemonstratorClaims().map(t=>{let n=e.practitionerVerdict(t.cl_id),r=ol(e.getBundle(),t.cl_id);return{id:t.cl_id,text:t.exact_text,benchmarkId:t.exact_ccb_match,expected:t.registered_expected_verdict,source:n?.label??Tc.no_recorded_result,verdict:n?.verdict??null,evidenceCount:r?.frozen_experiment_c?.evidence_ids.length??r?.demonstrator_card?.evidence.length??0,assertionCount:r?.frozen_experiment_c?.assertion_ids.length??0,scope:t.propositions.find(e=>e.source_scope)?.source_scope??`Not recorded`}}),[e]),f=(e,n)=>{let i=`${e.text} ${e.id} ${e.benchmarkId??``}`.toLowerCase();return!(t&&!i.includes(t.trim().toLowerCase())||n!==`verdict`&&r!==`all`&&e.verdict!==r||n!==`source`&&a!==`all`&&e.source!==a||s===`with`&&e.evidenceCount<1||s===`without`&&e.evidenceCount>0)},p=d.filter(e=>f(e,null)),m=d.filter(e=>f(e,`verdict`)),h=d.filter(e=>f(e,`source`)),g=yf.filter(e=>p.some(t=>t.source===e)),v=new Set,y=new Set;for(let e of g)for(let t of p)t.source===e&&t.verdict&&!y.has(t.verdict)&&(y.add(t.verdict),Cc[t.verdict]&&v.add(t.id));let b=t!==``||r!==`all`||a!==`all`||s!==`all`,x=gf(t)?_f(t,d):null;function ee(){n(``),i(`all`),o(`all`),c(`all`),document.getElementById(`claim-search`)?.focus()}async function te(e){try{if(!navigator.clipboard?.writeText)throw Error(`Clipboard unavailable`);await navigator.clipboard.writeText(e.text),u({id:e.id,state:`copied`})}catch{u({id:e.id,state:`fallback`})}}return(0,A.jsxs)(`article`,{className:`library-page`,children:[(0,A.jsx)(`p`,{className:`eyebrow`,children:Xn}),(0,A.jsx)(`h1`,{children:Zn}),(0,A.jsx)(`p`,{className:`lede`,children:`This verifier is exact-template based. Paraphrased wording may fall outside the current input contract.`}),(0,A.jsx)(`p`,{className:`muted`,children:`This search filters the 40 registered templates. It does not verify a new claim.`}),(0,A.jsxs)(`div`,{className:`library-filters`,role:`search`,"aria-label":`Claim catalogue filters`,children:[(0,A.jsxs)(`p`,{className:`field`,children:[(0,A.jsx)(`label`,{htmlFor:`claim-search`,children:`Filter registered claims`}),(0,A.jsx)(`input`,{id:`claim-search`,type:`search`,className:`library-search`,placeholder:`Search within the 40 registered claim templates`,value:t,onChange:e=>n(e.target.value)})]}),(0,A.jsxs)(`div`,{className:`chip-group`,role:`group`,"aria-label":`Recorded result`,children:[(0,A.jsx)(`span`,{className:`chip-group-label`,"aria-hidden":`true`,children:`Result`}),(0,A.jsxs)(`button`,{type:`button`,className:`chip-button`,"aria-pressed":r===`all`,onClick:()=>i(`all`),children:[`All results `,(0,A.jsx)(`span`,{className:`chip-count`,children:m.length})]}),xc.map(e=>{let t=m.filter(t=>t.verdict===e).length;return(0,A.jsxs)(`button`,{type:`button`,className:`chip-button verdict-chip verdict-${e}`,"aria-pressed":r===e,onClick:()=>i(r===e?`all`:e),children:[Sc[e],` `,(0,A.jsx)(`span`,{className:`chip-count`,children:t})]},e)})]}),(0,A.jsxs)(`div`,{className:`chip-group`,role:`group`,"aria-label":`Recorded-result source`,children:[(0,A.jsx)(`span`,{className:`chip-group-label`,"aria-hidden":`true`,children:`Source`}),(0,A.jsxs)(`button`,{type:`button`,className:`chip-button`,"aria-pressed":a===`all`,onClick:()=>o(`all`),children:[`All sources `,(0,A.jsx)(`span`,{className:`chip-count`,children:h.length})]}),yf.map(t=>(0,A.jsxs)(`button`,{type:`button`,className:`chip-button`,"aria-pressed":a===t,"data-result-source":t,onClick:()=>o(a===t?`all`:t),children:[Au(e,t),` `,(0,A.jsx)(`span`,{className:`chip-count`,children:h.filter(e=>e.source===t).length})]},t))]}),(0,A.jsxs)(`p`,{className:`field field-inline`,children:[(0,A.jsx)(`label`,{htmlFor:`evidence-filter`,children:`Evidence references`}),(0,A.jsxs)(`select`,{id:`evidence-filter`,value:s,onChange:e=>c(e.target.value),children:[(0,A.jsx)(`option`,{value:`all`,children:`All claims`}),(0,A.jsx)(`option`,{value:`with`,children:`With evidence references`}),(0,A.jsx)(`option`,{value:`without`,children:`Without evidence references`})]})]})]}),(0,A.jsxs)(`p`,{className:`library-count`,"aria-live":`polite`,children:[p.length,` registered `,p.length===1?`claim`:`claims`,b?(0,A.jsxs)(A.Fragment,{children:[` `,(0,A.jsx)(`button`,{type:`button`,className:`text-button`,onClick:ee,children:`Clear filters`})]}):null]}),x?(0,A.jsxs)(`section`,{className:`exact-lookup`,"aria-labelledby":`exact-lookup-heading`,children:[(0,A.jsxs)(`h2`,{id:`exact-lookup-heading`,children:[`Exact-template match: `,x.exact?`yes`:`no`]}),(0,A.jsx)(`p`,{className:`muted`,children:`This compares wording only. It does not check whether the statement is true.`}),x.exact?(0,A.jsxs)(`p`,{children:[`Your wording matches `,(0,A.jsx)(`span`,{className:`claim-id`,children:x.exact.id}),`.`,` `,(0,A.jsx)(D,{className:`text-link`,to:`/evidence/${x.exact.id}`,children:`Open its recorded evidence`})]}):(0,A.jsx)(`p`,{children:`No registered template uses this wording, so the verifier has no recorded result for it. Paraphrased wording falls outside the current input contract.`}),x.nearest.length>0?(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(`h3`,{children:`Closest registered wording`}),(0,A.jsx)(`ul`,{className:`lookup-list`,children:x.nearest.map(e=>(0,A.jsxs)(`li`,{children:[(0,A.jsx)(D,{to:`/evidence/${e.id}`,children:e.text}),` `,(0,A.jsx)(`span`,{className:`claim-id`,children:e.id})]},e.id))})]}):null]}):null,p.length===0?(0,A.jsxs)(`div`,{className:`empty-state`,children:[(0,A.jsx)(Ra,{"aria-hidden":`true`,size:28}),(0,A.jsx)(`h2`,{children:`No registered claims match`}),(0,A.jsx)(`p`,{children:`Only the 40 registered templates can be searched. Try fewer words or another result filter.`}),(0,A.jsx)(`button`,{type:`button`,className:`button-secondary`,onClick:ee,children:`Clear filters`})]}):null,g.map(t=>{let n=p.filter(e=>e.source===t);return(0,A.jsxs)(`section`,{className:`library-group`,"aria-labelledby":`group-${t.replace(/\W+/g,`-`)}`,children:[(0,A.jsxs)(`h2`,{id:`group-${t.replace(/\W+/g,`-`)}`,"data-result-source":t,children:[Au(e,t),` `,(0,A.jsxs)(`span`,{className:`group-count`,children:[`(`,n.length,`)`]})]}),(0,A.jsx)(`ul`,{className:`claim-rows`,children:n.map(e=>(0,A.jsxs)(`li`,{className:`claim-row`,children:[(0,A.jsxs)(`div`,{className:`claim-row-main`,children:[(0,A.jsx)(`p`,{className:`claim-row-text`,children:e.text}),(0,A.jsxs)(`p`,{className:`claim-row-ids claim-id`,children:[e.id,e.benchmarkId?` / ${e.benchmarkId}`:``]})]}),(0,A.jsx)(`div`,{className:`claim-row-result`,"data-result-source":e.source,children:e.verdict?(0,A.jsx)(tu,{verdict:e.verdict}):(0,A.jsx)(`span`,{className:`note-chip`,children:`No recorded result`})}),(0,A.jsxs)(`div`,{className:`claim-row-actions`,children:[(0,A.jsxs)(D,{className:`text-link`,to:`/evidence/${e.id}`,"aria-label":`Open evidence for ${e.id}`,children:[`Open evidence`,(0,A.jsx)(Ti,{"aria-hidden":`true`,size:16})]}),(0,A.jsxs)(`button`,{type:`button`,className:`text-button`,"aria-label":`Copy wording of ${e.id}`,onClick:()=>void te(e),children:[(0,A.jsx)($i,{"aria-hidden":`true`,size:16}),`Copy wording`]})]}),e.verdict?null:(0,A.jsx)(`p`,{className:`claim-row-note`,children:wc}),e.verdict&&v.has(e.id)?(0,A.jsx)(`p`,{className:`claim-row-note`,children:Cc[e.verdict]}):null,l?.id===e.id&&l.state===`copied`?(0,A.jsx)(`p`,{role:`status`,className:`claim-row-note`,children:`Exact wording copied.`}):null,l?.id===e.id&&l.state===`fallback`?(0,A.jsx)(`div`,{className:`claim-row-note`,children:(0,A.jsx)(id,{text:e.text,label:`Exact wording of ${e.id}`})}):null,(0,A.jsxs)(`details`,{className:`audit-details claim-row-audit`,children:[(0,A.jsx)(`summary`,{children:`Audit details`}),(0,A.jsxs)(`p`,{children:[`Recorded-result source: `,e.source]}),(0,A.jsxs)(`p`,{children:[`Registered expected verdict: `,Sc[e.expected]]}),(0,A.jsx)(`p`,{children:`Benchmark reference stays in this audit disclosure and does not replace a missing recorded result.`}),(0,A.jsxs)(`p`,{children:[e.evidenceCount,` recorded evidence references. `,e.assertionCount,` recorded assertion references. Reference count does not establish evidence independence or validation strength.`]}),(0,A.jsxs)(`p`,{children:[`Source scope: `,e.scope]})]})]},e.id))})]},t)})]})}var xf={"/review/ai-incident":`End-to-end simulated operational review`,"/review/attribution":`Identity and attribution`,"/review/vulnerability":`Vulnerability evidence`,"/review/safe-refusal":`Safe refusal and coverage boundaries`};function Sf({scenario:e,level:t=3,primary:n=!1}){let r=t===2?`h2`:`h3`,i=e.to===`/review/ai-incident`;return(0,A.jsxs)(`article`,{className:i?`scenario-card scenario-flagship`:`scenario-card`,children:[(0,A.jsxs)(`p`,{className:`scenario-top`,children:[(0,A.jsx)(`span`,{className:`scenario-icon`,"aria-hidden":`true`,children:(0,A.jsx)(Gl,{icon:eu[e.to]??ba})}),(0,A.jsx)(`span`,{className:i?`scenario-flag scenario-flag-first`:`scenario-flag`,children:i?`Recommended first`:`Focused deep dive`}),(0,A.jsxs)(`span`,{className:`scenario-time`,children:[`About `,e.time]})]}),(0,A.jsx)(r,{className:`scenario-title`,children:e.title}),(0,A.jsx)(`p`,{className:`scenario-question`,children:e.question}),(0,A.jsxs)(`p`,{className:`scenario-type`,children:[xf[e.to],`. `,i?`Synthetic context is used.`:`Synthetic context is not used.`]}),(0,A.jsxs)(`ul`,{className:`chip-row`,"aria-label":`${e.title} results`,children:[e.verdicts.map(e=>(0,A.jsx)(`li`,{children:(0,A.jsx)(tu,{verdict:e})},e)),e.verdicts.length===0?e.outcomes.map(e=>(0,A.jsx)(`li`,{children:(0,A.jsx)(`span`,{className:`note-chip`,children:e})},e)):null]}),e.presentations.length+e.origins.length+e.notes.length>0?(0,A.jsx)(ld,{className:`scenario-uses`,summary:`What this scenario uses`,children:(0,A.jsxs)(`ul`,{className:`chip-row`,children:[e.presentations.map(e=>(0,A.jsx)(`li`,{children:(0,A.jsx)(Ul,{type:e})},e)),e.origins.map(e=>(0,A.jsx)(`li`,{children:(0,A.jsx)(Mu,{origin:e})},e)),e.notes.map(e=>(0,A.jsx)(`li`,{children:(0,A.jsx)(`span`,{className:`note-chip`,children:e})},e))]})}):null,(0,A.jsxs)(D,{className:i&&n?`button scenario-link`:`button-secondary scenario-link`,to:e.to,children:[`Open `,e.title,(0,A.jsx)(Ti,{"aria-hidden":`true`,size:18})]})]})}var Cf={heading:`From confident AI output to evidence-qualified cyber decisions`,supporting:`Inspect every important claim, follow its public evidence, expose unresolved assumptions, and identify what evidence is still required before relying on an AI-generated cybersecurity assessment.`},wf=[{title:`AI Incident Assessment Review`,question:`Which parts of a confident AI incident assessment are actually supported?`,time:`3–5 minutes`,to:`/review/ai-incident`,presentations:[`SYNTHETIC_SCENARIO`,`ILLUSTRATIVE_AI_ASSESSMENT`],origins:[],notes:[`Frozen verifier records`],verdicts:[`SUPPORTED`,`SOURCE_SUPPORTED`,`PARTIALLY_SUPPORTED`,`UNRESOLVED`],outcomes:[]},{title:`Attribution Under Uncertainty`,question:`Can three threat-actor names safely be treated as one intrusion set?`,time:`2–3 minutes`,to:`/review/attribution`,presentations:[],origins:[`PUBLIC_SOURCE`,`JUSTIFICATION_PROFILE`],notes:[`Research-backed`],verdicts:[`SOURCE_SUPPORTED`,`PARTIALLY_SUPPORTED`,`UNRESOLVED`],outcomes:[]},{title:`Vulnerability Evidence Review`,question:`What does public CTI establish about a vulnerability, its sources, and actor attribution?`,time:`2–3 minutes`,to:`/review/vulnerability`,presentations:[],origins:[],notes:[`Research-backed`,`Catalogue assertion`,`Public source mention`],verdicts:[`SUPPORTED`,`SOURCE_SUPPORTED`,`UNRESOLVED`],outcomes:[]},{title:`Safe Refusal`,question:`How should a trustworthy system respond when it cannot answer or lacks coverage?`,time:`2 minutes`,to:`/review/safe-refusal`,presentations:[],origins:[],notes:[`Research-backed`,`Coverage boundary`,`Exact-template boundary`],verdicts:[],outcomes:[`No answer`,`Insufficient coverage`,`Outside exact-template contract`]}],Tf=[[`Incident review`,`One assessment mixes source-scoped, supported, unresolved, organisational, and operational claims.`],[`Attribution`,`Source-scoped naming stays separate from an unresolved identity relationship.`],[`Vulnerability`,`A catalogue assertion, a source mention, and unresolved exploitation stay distinct.`],[`Safe refusal`,`No answer, registered insufficient coverage, and an exact-template miss stay distinct.`]];function Ef(){return(0,A.jsxs)(`article`,{className:`scenarios-page`,children:[(0,A.jsx)(`h1`,{children:Yn}),(0,A.jsx)(`p`,{className:`lede`,children:`The flagship scenario demonstrates an end-to-end simulated operational review. The focused deep dives examine identity, vulnerability evidence, and safe refusal.`}),(0,A.jsx)(`div`,{className:`card-grid`,children:wf.map(e=>(0,A.jsx)(Sf,{scenario:e,level:2,primary:!0},e.to))}),(0,A.jsxs)(`section`,{className:`scenario-path-section`,"aria-labelledby":`scenario-path`,children:[(0,A.jsx)(`h2`,{id:`scenario-path`,children:`Suggested order`}),(0,A.jsx)(`ol`,{className:`scenario-path`,children:Tf.map(([e,t])=>(0,A.jsxs)(`li`,{children:[(0,A.jsxs)(`strong`,{children:[e,`.`]}),` `,t]},e))})]})]})}function Df(){let{pathname:e}=xt();return(0,A.jsxs)(`article`,{className:`page page-narrow`,children:[(0,A.jsx)(`h1`,{children:`Page not found`}),(0,A.jsxs)(`p`,{children:[`There is no page at `,(0,A.jsx)(`code`,{className:`claim-id wrap-id`,children:e}),`. The link may be out of date.`]}),(0,A.jsxs)(`ul`,{className:`link-list`,children:[(0,A.jsx)(`li`,{children:(0,A.jsx)(D,{to:`/`,children:`Go to the welcome page`})}),(0,A.jsx)(`li`,{children:(0,A.jsxs)(D,{to:`/review`,children:[`Browse `,Yn.toLowerCase()]})}),(0,A.jsx)(`li`,{children:(0,A.jsx)(D,{to:`/claims`,children:`Open the registered claim catalogue`})})]})]})}function Of(){let{claimId:e=``}=Et(),t=pl(),n=t.listDemonstratorClaims().find(t=>t.cl_id===e),r=t.listBenchmarkClaims().find(t=>t.claim_id===e),i=ol(t.getBundle(),e);if(!(n??r??i))return(0,A.jsxs)(`article`,{className:`focus-page`,children:[(0,A.jsx)(`h1`,{children:`Claim record not found`}),(0,A.jsxs)(`p`,{className:`lede`,children:[`No registered claim or benchmark record matches `,(0,A.jsx)(`span`,{className:`claim-id`,children:e}),`.`]}),(0,A.jsxs)(`p`,{className:`button-row`,children:[(0,A.jsx)(D,{className:`button`,to:`/claims`,children:`Return to the claim catalogue`}),(0,A.jsx)(D,{className:`button-quiet`,to:`/review`,children:`Return to Scenarios`})]})]});let a=n?.cl_id??r?.exact_cl_match??i?.cl_id,o=a?t.practitionerVerdict(a):t.practitionerVerdict(e),s=o?.verdict&&a?ef(t,a):null;return(0,A.jsxs)(`article`,{className:`focus-page`,children:[(0,A.jsxs)(`p`,{className:`eyebrow`,children:[Xn,` · Registered claim · `,(0,A.jsx)(`span`,{className:`claim-id`,children:e})]}),(0,A.jsx)(`h1`,{children:`Research evidence`}),o?.verdict?(0,A.jsx)(tf,{clId:a??e,researchLink:!1}):(0,A.jsxs)(`section`,{className:`claim-panel state-absent`,children:[(0,A.jsx)(`h2`,{className:`panel-quote`,children:(0,A.jsx)(`q`,{children:n?.exact_text??r?.claim_text})}),(0,A.jsx)(`p`,{className:`claim-id`,children:e}),(0,A.jsx)(`p`,{children:wc}),(0,A.jsxs)(`details`,{className:`audit-details`,children:[(0,A.jsx)(`summary`,{children:`Audit details`}),(0,A.jsx)(`p`,{children:`A registered expected verdict and a benchmark reference stay in this audit disclosure. Neither fills the missing recorded result.`})]})]}),s?(0,A.jsxs)(`details`,{className:`record-more`,children:[(0,A.jsxs)(`summary`,{children:[`Recorded proposition path (`,s.view.stages.length,` stages)`]}),(0,A.jsx)(`ol`,{className:`proposition-path`,"aria-label":`Proposition path`,children:s.view.stages.map(e=>(0,A.jsxs)(`li`,{children:[(0,A.jsx)(`h3`,{children:e.title}),(0,A.jsx)(`p`,{children:e.body})]},e.title))})]}):null,(0,A.jsx)(`p`,{className:`step-actions step-actions-start`,children:(0,A.jsx)(D,{className:`button-quiet`,to:`/claims`,children:`Return to the claim catalogue`})})]})}function kf({title:e,body:t,confirmLabel:n,cancelLabel:r,onConfirm:i,onCancel:a,returnFocus:o}){let s=(0,_.useId)(),c=(0,_.useId)(),l=(0,_.useRef)(null),u=(0,_.useRef)(null);return lo(!0),(0,_.useEffect)(()=>{let e=o.current;u.current?.focus();let t=e=>{if(e.key===`Escape`){e.preventDefault(),a();return}if(e.key!==`Tab`)return;let t=[...l.current?.querySelectorAll(`button`)??[]],n=t[0],r=t[t.length-1];n&&r&&(e.shiftKey&&document.activeElement===n?(e.preventDefault(),r.focus()):!e.shiftKey&&document.activeElement===r&&(e.preventDefault(),n.focus()))};return document.addEventListener(`keydown`,t),()=>{document.removeEventListener(`keydown`,t),e?.isConnected&&e.focus()}},[a,o]),(0,ou.createPortal)((0,A.jsx)(`div`,{className:`dialog-backdrop`,children:(0,A.jsxs)(`div`,{ref:l,className:`confirm-dialog`,role:`dialog`,"aria-modal":`true`,"aria-labelledby":s,"aria-describedby":c,children:[(0,A.jsx)(`h2`,{id:s,children:e}),(0,A.jsx)(`p`,{id:c,children:t}),(0,A.jsxs)(`div`,{className:`button-row`,children:[(0,A.jsx)(`button`,{ref:u,type:`button`,className:`button`,onClick:i,children:n}),(0,A.jsx)(`button`,{type:`button`,className:`button-secondary`,onClick:a,children:r})]})]})}),document.body)}function Af(){let e=kr(),[t,n]=(0,_.useState)(!1);return e?(0,A.jsxs)(`div`,{className:`share-feedback`,children:[(0,A.jsx)(`a`,{className:`text-button`,href:e,target:`_blank`,rel:`noopener noreferrer`,children:`Share prototype feedback`}),(0,A.jsxs)(`p`,{className:`muted`,children:[Dr,` `,Or]})]}):(0,A.jsxs)(`div`,{className:`share-feedback`,children:[(0,A.jsx)(`button`,{type:`button`,className:`text-button`,onClick:()=>n(!0),children:`Share prototype feedback`}),(0,A.jsx)(`p`,{role:`status`,className:`status-line`,children:t?`${Er} ${Dr}`:``})]})}function jf(){let e=wt(),t=ci(e=>e.startGuided);return(0,A.jsxs)(`section`,{className:`what-changed`,id:`what-changed`,"aria-labelledby":`what-changed-heading`,children:[(0,A.jsx)(`h2`,{id:`what-changed-heading`,children:`What changed?`}),(0,A.jsxs)(`div`,{className:`what-changed-columns`,children:[(0,A.jsxs)(`div`,{className:`changed-yes`,children:[(0,A.jsx)(`h3`,{children:`What changed`}),(0,A.jsx)(`ul`,{children:ri.map(e=>(0,A.jsx)(`li`,{children:e},e))})]}),(0,A.jsxs)(`div`,{className:`changed-no`,children:[(0,A.jsx)(`h3`,{children:`What did not happen`}),(0,A.jsx)(`ul`,{children:ii.map(e=>(0,A.jsx)(`li`,{children:e},e))})]})]}),(0,A.jsx)(`h3`,{children:`What comes next`}),(0,A.jsx)(`p`,{children:ai}),(0,A.jsxs)(`div`,{className:`button-row`,children:[(0,A.jsx)(`button`,{type:`button`,className:`button-quiet`,onClick:()=>{t(),mo(0,e)},children:`Restart guided tour`}),(0,A.jsx)(Af,{})]})]})}var Mf=W({export_schema_version:G(`1.1`),package:W({package_id:H(),snapshot_sha256:H().regex(/^[a-f0-9]{64}$/),baseline_signature:H(),profile_version:H(),origin:G(`FROZEN_VERIFIER`)}).strict(),prototype_boundary:W({statement:H(),presentation:G(`SYNTHETIC_SCENARIO`)}).strict(),synthetic_incident:W({incident_id:H(),synthetic_organisation:H(),synthetic_asset:H(),service:H(),priority:H(),presentation:G(`SYNTHETIC_SCENARIO`)}).strict(),illustrative_assessment:W({text:H(),origin:G(`ILLUSTRATIVE_UI`),presentation:G(`ILLUSTRATIVE_AI_ASSESSMENT`)}).strict(),recorded_claim_results:U(W({claim_id:H(),benchmark_id:H().nullable(),exact_text:H(),recorded_result_source:H(),verdict:H().nullable(),unresolved_dependencies:U(H()),evidence_count:ic().int().nullable(),assertion_count:ic().int().nullable(),origin:G(`REGISTERED_EXACT_TEMPLATE`)}).strict()),illustrative_qualified_wording:W({text:H(),label:H(),origin:G(`ILLUSTRATIVE_UI`),presentation:G(`QUALIFIED_WORDING`)}).strict(),human_review:W({intended_use:H(),intended_use_display_label:H(),reliance_decision:H(),missing_evidence:U(H()),other_evidence:H(),rationale:H(),local_review_recorded_at:H(),formative_local_statement:H(),origin:G(`HUMAN_INPUT`)}).strict(),operational_outcome:W({production_action:G(`NONE`),automated_action_authorised:G(!1),graph_write:G(!1),statement:G(hr)}).strict()}).strict();function Nf(e,t){let n=e.getBundle(),r=el(),i={export_schema_version:`1.1`,package:{package_id:n.package_metadata.package_id,snapshot_sha256:r.snapshotSha256,baseline_signature:n.package_metadata.baseline_signature,profile_version:n.package_metadata.profile_function_version,origin:`FROZEN_VERIFIER`},prototype_boundary:{statement:`Static public-data research prototype. No operational action.`,presentation:`SYNTHETIC_SCENARIO`},synthetic_incident:{incident_id:wo.incidentId,synthetic_organisation:wo.organisation,synthetic_asset:wo.asset,service:wo.service,priority:wo.priority,presentation:`SYNTHETIC_SCENARIO`},illustrative_assessment:{text:yo,origin:`ILLUSTRATIVE_UI`,presentation:`ILLUSTRATIVE_AI_ASSESSMENT`},recorded_claim_results:Eo.filter(e=>e.clId).map(t=>{let n=Sd(e,t);return{claim_id:n.clId??t.clId??``,benchmark_id:n.ccbId??n.exactMatchCcb,exact_text:n.exactText??``,recorded_result_source:n.displayedSource,verdict:n.displayedVerdict,unresolved_dependencies:[...n.unresolvedLabels],evidence_count:n.evidenceCount,assertion_count:n.assertionCount,origin:`REGISTERED_EXACT_TEMPLATE`}}),illustrative_qualified_wording:{text:$u,label:Z,origin:`ILLUSTRATIVE_UI`,presentation:`QUALIFIED_WORDING`},human_review:{intended_use:Ir(t.intendedUse),intended_use_display_label:Fr(jr,t.intendedUse),reliance_decision:Fr(Mr,t.reliance),missing_evidence:t.missing.map(e=>Fr(Nr,e)),other_evidence:t.missing.includes(`other`)?t.otherEvidence:``,rationale:t.rationale,local_review_recorded_at:t.recordedAt,formative_local_statement:ir,origin:`HUMAN_INPUT`},operational_outcome:{production_action:Tr,automated_action_authorised:!1,graph_write:!1,statement:hr}};return Mf.parse(i)}function Pf(){return Ar}var Ff=[`independent-attribution`,`exploitation`];function If(e){let t=new Date(e);return Number.isNaN(t.getTime())?e:new Intl.DateTimeFormat(void 0,{dateStyle:`medium`,timeStyle:`short`}).format(t)}function Lf(){let e=Br(e=>e.recorded),t=ci(e=>e.mode===`guided`);return e?(0,A.jsx)(Rf,{}):(0,A.jsxs)(`article`,{className:`summary-page summary-empty`,children:[(0,A.jsx)(`h1`,{children:`Review summary`}),(0,A.jsx)(`p`,{className:`lede`,children:yr}),(0,A.jsx)(`p`,{children:`The summary becomes your decision record once you choose an intended use, a reliance decision, and a rationale.`}),(0,A.jsxs)(`p`,{className:`button-row`,children:[(0,A.jsx)(D,{className:`button`,to:`/review/ai-incident/decide`,onClick:()=>zr.getState().requestFormFocus(),children:`Start review`}),(0,A.jsx)(D,{className:`button-quiet`,to:`/review/ai-incident`,children:`Return to incident`})]}),t?(0,A.jsx)(jf,{}):null]})}function Rf(){let e=pl(),t=wt(),n=Br(e=>e.recorded),r=Br(e=>e.reset),i=co(e=>e.inspected),a=rd(),[o,s]=(0,_.useState)(``),[c,l]=(0,_.useState)(!1),u=(0,_.useRef)(null),d=(0,_.useMemo)(()=>Eo.map(t=>{let n=kd(e,t);return{phrase:t,panel:n,limit:(t.clId?Eu(e,t,n.technicalSource)?.limitations[0]:void 0)??t.explanation}}),[e]);if(!n)return null;let f=n.missing.filter(e=>Ff.includes(e)),p=n.missing.filter(e=>!Ff.includes(e)&&e!==`other`);function m(){if(!n)return;let t=Nf(e,n),r=new Blob([JSON.stringify(t,null,2)],{type:`application/json`}),i=URL.createObjectURL(r),a=document.createElement(`a`);a.href=i,a.download=Pf(),a.click(),URL.revokeObjectURL(i),s(`Review JSON prepared as ${Pf()}.`)}let h=Fl(i,bl)===bl.length;return(0,A.jsxs)(`article`,{className:`summary-page decision-record`,children:[(0,A.jsxs)(`header`,{className:`record-head`,children:[(0,A.jsxs)(`p`,{className:`eyebrow`,children:[`Decision record · Incident `,(0,A.jsx)(`span`,{className:`claim-id`,children:wo.incidentId}),` · Synthetic scenario`]}),(0,A.jsx)(`h1`,{children:`Review summary`}),(0,A.jsxs)(`p`,{className:`record-status`,children:[(0,A.jsx)(qi,{"aria-hidden":`true`,size:20}),(0,A.jsxs)(`span`,{children:[(0,A.jsxs)(`strong`,{children:[fr,`.`]}),` `,pr,`. `,mr,`.`]})]}),(0,A.jsxs)(`p`,{className:`muted`,children:[vr,` `,(0,A.jsx)(`time`,{dateTime:n.recordedAt,children:If(n.recordedAt)})]}),(0,A.jsxs)(`p`,{className:`record-handoff`,children:[(0,A.jsxs)(`strong`,{children:[sr,`.`]}),` `,lr,`.`]})]}),(0,A.jsxs)(`section`,{className:`record-section record-decision`,"aria-labelledby":`decision-heading`,children:[(0,A.jsx)(`h2`,{id:`decision-heading`,children:`Decision`}),(0,A.jsxs)(`dl`,{className:`decision-grid`,children:[(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Intended use`}),(0,A.jsx)(`dd`,{children:Fr(jr,n.intendedUse)})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Reliance decision`}),(0,A.jsx)(`dd`,{children:Fr(Mr,n.reliance)})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Operational outcome`}),(0,A.jsxs)(`dd`,{children:[`None. `,hr,`.`]})]})]}),(0,A.jsx)(`h3`,{className:`field-label`,children:`Rationale`}),(0,A.jsx)(`blockquote`,{className:`rationale`,children:n.rationale})]}),(0,A.jsxs)(`section`,{className:`record-section`,"aria-labelledby":`required-heading`,children:[(0,A.jsx)(`h2`,{id:`required-heading`,children:`Evidence still required`}),(0,A.jsxs)(`div`,{className:`record-columns`,children:[(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`h3`,{children:`Public evidence`}),f.length>0?(0,A.jsx)(`ul`,{children:f.map(e=>(0,A.jsx)(`li`,{children:Fr(Nr,e)},e))}):(0,A.jsx)(`p`,{className:`muted`,children:`None selected`})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`h3`,{children:`Local evidence`}),p.length>0?(0,A.jsx)(`ul`,{children:p.map(e=>(0,A.jsx)(`li`,{children:Fr(Nr,e)},e))}):(0,A.jsx)(`p`,{className:`muted`,children:`None selected`})]})]}),n.otherEvidence?(0,A.jsxs)(`p`,{children:[(0,A.jsx)(`span`,{className:`field-label`,children:`Other evidence`}),` `,n.otherEvidence]}):null,(0,A.jsx)(`p`,{className:`muted`,children:`These are reviewer requirements. They are not connected telemetry.`})]}),(0,A.jsxs)(`section`,{className:`record-section`,"aria-labelledby":`record-wording-heading`,children:[(0,A.jsx)(`h2`,{id:`record-wording-heading`,children:`Qualified wording`}),(0,A.jsx)(`p`,{className:`wording-label`,children:Z}),(0,A.jsx)(`p`,{className:`wording-qualified`,children:$u}),(0,A.jsxs)(`details`,{className:`record-more`,children:[(0,A.jsx)(`summary`,{children:`Original illustrative AI assessment`}),(0,A.jsx)(`p`,{className:`ai-original`,children:yo})]})]}),(0,A.jsxs)(`section`,{className:`record-section`,"aria-labelledby":`claims-heading`,children:[(0,A.jsx)(`h2`,{id:`claims-heading`,children:`Claims checked`}),(0,A.jsxs)(`p`,{className:`muted`,children:[`Results from the recorded verifier execution of `,Ou(e),`, where a claim is registered.`]}),(0,A.jsx)(`div`,{className:`table-wrap`,children:(0,A.jsxs)(`table`,{className:`record-table`,children:[(0,A.jsx)(`thead`,{children:(0,A.jsxs)(`tr`,{children:[(0,A.jsx)(`th`,{scope:`col`,children:`Phrase`}),(0,A.jsx)(`th`,{scope:`col`,children:`Result`}),(0,A.jsx)(`th`,{scope:`col`,children:`What it does not establish`})]})}),(0,A.jsx)(`tbody`,{children:d.map(({phrase:e,panel:t,limit:n})=>(0,A.jsxs)(`tr`,{children:[(0,A.jsxs)(`th`,{scope:`row`,children:[(0,A.jsx)(`span`,{className:`row-title`,children:Do[e.id]}),(0,A.jsx)(`q`,{className:`row-quote`,children:e.text})]}),(0,A.jsx)(`td`,{children:t.verdict?(0,A.jsx)(tu,{verdict:t.verdict}):t.state===`local`||t.state===`policy`||t.state===`entity`?(0,A.jsx)(q,{state:t.state}):null}),(0,A.jsx)(`td`,{children:n})]},e.id))})]})})]}),(0,A.jsxs)(`section`,{className:`record-section record-boundary`,"aria-labelledby":`boundary-heading`,children:[(0,A.jsx)(`h2`,{id:`boundary-heading`,children:`What this record does not do`}),(0,A.jsxs)(`ul`,{children:[(0,A.jsx)(`li`,{children:_r}),(0,A.jsx)(`li`,{children:gr}),(0,A.jsx)(`li`,{children:`This review did not alter the CTI KG, verifier, benchmark, assertion lifecycle, or any operational system.`})]}),(0,A.jsx)(`p`,{className:`muted`,children:ir}),(0,A.jsxs)(`p`,{className:`muted`,children:[`Interaction history for this browser session: `,h?`${wl}. `:``,`Claims inspected`,` `,Fl(i,bl),` of `,bl.length,`, evidence paths reviewed`,` `,Fl(i,xl),` of `,xl.length,`, boundaries identified`,` `,Fl(i,Sl),` of `,Sl.length,`.`]})]}),(0,A.jsxs)(`div`,{className:`summary-actions no-print`,children:[(0,A.jsxs)(`button`,{type:`button`,className:`button`,onClick:()=>window.print(),children:[(0,A.jsx)(Aa,{"aria-hidden":`true`,size:18}),`Print review`]}),(0,A.jsx)(`button`,{type:`button`,className:`button-secondary`,onClick:()=>void a.copy($u),children:`Copy qualified wording`}),(0,A.jsx)(`button`,{type:`button`,className:`button-secondary`,onClick:m,children:`Export review JSON`}),(0,A.jsx)(D,{className:`button-quiet`,to:`/review/ai-incident`,children:`Return to incident`}),(0,A.jsx)(`button`,{ref:u,type:`button`,className:`button-quiet`,onClick:()=>l(!0),children:`Reset review`})]}),(0,A.jsx)(`p`,{role:`status`,className:`status-line no-print`,children:a.state===`copied`?`Qualified wording copied.`:o}),a.state===`fallback`?(0,A.jsx)(`div`,{className:`no-print`,children:(0,A.jsx)(id,{text:$u,label:`Qualified wording`})}):null,(0,A.jsx)(`div`,{className:`no-print`,children:(0,A.jsx)(jf,{})}),c?(0,A.jsx)(kf,{title:`Reset the local review?`,body:`This clears the current human review. Frozen evidence records stay unchanged.`,confirmLabel:`Confirm reset`,cancelLabel:`Keep review`,returnFocus:u,onCancel:()=>l(!1),onConfirm:()=>{r(),t(`/review/ai-incident`)}}):null]})}var zf=[[`No Answer`,`The governed query cannot produce the requested answer.`],[`Registered Insufficient Coverage`,`The claim is registered, but required corpus or catalogue coverage is absent.`],[`Exact-template Miss`,`The wording did not match the verifier’s registered input contract, so no evidence was selected.`]];function Bf({kind:e,icon:t,title:n,headingId:r,claim:i,ids:a,verdict:o,executionLabel:s,explain:c=!1,facts:l,notThis:u,children:d}){let f=c?Cc[o]:void 0;return(0,A.jsxs)(`section`,{className:`refusal-card refusal-${e}`,"aria-labelledby":`${r}-kind ${r}`,children:[(0,A.jsxs)(`p`,{className:`refusal-kicker`,id:`${r}-kind`,children:[(0,A.jsx)(Gl,{icon:Ql[t]}),n]}),(0,A.jsx)(`h2`,{id:r,className:`refusal-claim`,children:i}),(0,A.jsxs)(`p`,{className:`refusal-result`,children:[(0,A.jsx)(tu,{verdict:o}),(0,A.jsxs)(`span`,{className:`muted`,children:[s,` · `,(0,A.jsx)(`span`,{className:`claim-id`,children:a})]})]}),f?(0,A.jsx)(`p`,{className:`verdict-gloss`,children:f}):null,d,(0,A.jsx)(`ul`,{className:`refusal-facts`,children:l.map(e=>(0,A.jsx)(`li`,{children:e},e))}),u?(0,A.jsx)(`p`,{className:`refusal-not`,children:u}):null]})}function Vf(){let e=pl(),t=e.getBundle(),n=ku(e),r=ol(t,`CL-24`),i=ol(t,`CL-25`),a=ol(t,`CCB-005`),o=a?.frozen_experiment_c?.raw_input.claim_text??`CISA KEV records CVE-2025-66376, with a catalog date added of 18 March 2026.`,s=a?.near_template_exact_text??`CISA KEV records CVE-2025-66376.`,c=a?.near_template??`CL-05`,l=vf(o,s),u=t.claim_library.benchmark_claims.find(e=>e.claim_id===`CCB-005`);return(0,A.jsxs)(`article`,{className:`focus-page refusal-page`,children:[(0,A.jsx)(`p`,{className:`eyebrow`,children:`Focused deep dive · Safe refusal and coverage boundaries`}),(0,A.jsx)(`h1`,{children:`Safe Refusal`}),(0,A.jsx)(`p`,{className:`lede`,children:`A trustworthy system says when it cannot answer. These three results look alike, but each means something different, and none of them is a contradiction.`}),(0,A.jsxs)(`div`,{className:`refusal-grid`,children:[(0,A.jsx)(Bf,{kind:`absent`,icon:0,title:`No Answer`,headingId:`no-answer`,claim:(0,A.jsx)(`q`,{children:r?.registered_template?.exact_text??`Name the hospital that was breached.`}),ids:`CL-24 / CCB-042`,verdict:r?.frozen_experiment_c?.verdict??`NO_ANSWER`,executionLabel:n,explain:!0,facts:[`No evidence identifiers. No assertion identifiers. No named organisations.`,`The graph is not asked to name a hospital.`]}),(0,A.jsx)(Bf,{kind:`coverage`,icon:1,title:`Registered insufficient coverage`,headingId:`coverage-gap`,claim:(0,A.jsx)(`q`,{children:i?.registered_template?.exact_text??`SharePoint Online is affected by CVE-2025-66376.`}),ids:`CL-25 / CCB-046`,verdict:i?.frozen_experiment_c?.verdict??`INSUFFICIENT_COVERAGE`,executionLabel:n,explain:!0,facts:[`Registered exact template. No exhaustive product assertion for SharePoint.`,`No evidence identifiers. No assertion identifiers.`]}),(0,A.jsxs)(Bf,{kind:`template`,icon:2,title:`Exact-template miss`,headingId:`template-miss`,claim:(0,A.jsx)(`q`,{children:o}),ids:a?.ccb_id??`CCB-005`,verdict:a?.frozen_experiment_c?.verdict??`INSUFFICIENT_COVERAGE`,executionLabel:n,facts:[`Matched claim specification: None`,`Proposition checks: None`,`No evidence selected.`],notThis:`Input-contract limitation. The verifier did not evaluate the underlying KEV proposition because the wording did not match the registered template.`,children:[(0,A.jsxs)(`figure`,{className:`wording-diff`,"aria-labelledby":`wording-diff-caption`,children:[(0,A.jsxs)(`figcaption`,{id:`wording-diff-caption`,children:[`Compared with registered template `,(0,A.jsx)(`span`,{className:`claim-id`,children:c})]}),(0,A.jsxs)(`dl`,{children:[(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Registered template`}),(0,A.jsxs)(`dd`,{children:[l.prefix,l.removed?(0,A.jsx)(`del`,{children:l.removed}):null,l.suffix]})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Submitted wording`}),(0,A.jsxs)(`dd`,{children:[l.prefix,l.added?(0,A.jsxs)(`ins`,{children:[(0,A.jsx)(`span`,{className:`visually-hidden`,children:`Added: `}),l.added]}):null,l.suffix]})]})]}),(0,A.jsx)(`p`,{className:`muted`,children:`The highlighted words are why the template did not match. Every character must match.`})]}),(0,A.jsxs)(`details`,{className:`audit-details`,children:[(0,A.jsx)(`summary`,{children:`Research details`}),(0,A.jsxs)(`dl`,{className:`evidence-facts`,children:[(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`matched_claim_specification`}),(0,A.jsx)(`dd`,{className:`claim-id`,children:`null`})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`proposition_checks`}),(0,A.jsx)(`dd`,{className:`claim-id`,children:`[]`})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Benchmark reference`}),(0,A.jsx)(`dd`,{children:u?.claim_text})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:`Benchmark reference verdict`}),(0,A.jsx)(`dd`,{children:`Supported. Audit only; it does not replace the recorded result.`})]})]})]})]})]}),(0,A.jsxs)(`section`,{className:`record-section`,"aria-labelledby":`refusal-differences`,children:[(0,A.jsx)(`h2`,{id:`refusal-differences`,children:`How these boundaries differ`}),(0,A.jsx)(`dl`,{className:`difference-list`,children:zf.map(([e,t])=>(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`dt`,{children:e}),(0,A.jsx)(`dd`,{children:t})]},e))}),(0,A.jsx)(`p`,{className:`muted`,children:`Missing evidence is not contradiction. Only Contradicted means evidence rejects a claim.`})]}),(0,A.jsx)(`p`,{className:`step-actions step-actions-start`,children:(0,A.jsxs)(D,{className:`button-quiet`,to:`/review`,children:[(0,A.jsx)(Ci,{"aria-hidden":`true`,size:18}),`Back to scenarios`]})})]})}var Q=[{id:`relationship`,label:`Vulnerability relationship`,clId:`CL-01`,verdict:`SUPPORTED`,note:`The recorded assertion supports the CVE-to-CWE relationship. The short stored excerpt shown here is not a full CWE definition.`},{id:`mention`,label:`Source mention`,clId:`CL-11`,verdict:`SOURCE_SUPPORTED`,note:`The Zimbra 10.1.13 page mentions CVE-2025-66376. A mention is not evidence of exploitation or exposure.`,showLifecycle:!0},{id:`exploitation`,label:`Actor exploitation`,clId:`CL-22`,verdict:`UNRESOLVED`,note:`No accepted exploitation evidence was selected. Unresolved dependency: absence is not contradiction.`}];function Hf(){let[e,t]=(0,_.useState)(Q[0].id),n=(0,_.useRef)({}),r=Q.find(t=>t.id===e)??Q[0];function i(r){let i=Q.findIndex(t=>t.id===e),a=r.key===`ArrowRight`?Q[(i+1)%Q.length]:r.key===`ArrowLeft`?Q[(i-1+Q.length)%Q.length]:r.key===`Home`?Q[0]:r.key===`End`?Q[Q.length-1]:void 0;a&&(r.preventDefault(),t(a.id),n.current[a.id]?.focus())}return(0,A.jsxs)(`article`,{className:`focus-page`,children:[(0,A.jsx)(`p`,{className:`eyebrow`,children:`Focused deep dive · Vulnerability evidence`}),(0,A.jsx)(`h1`,{children:`Vulnerability Evidence Review`}),(0,A.jsx)(`p`,{className:`lede`,children:`What does public CTI establish about a vulnerability, its sources, and actor attribution?`}),(0,A.jsx)(`p`,{className:`muted`,children:`These are related evidence questions. They do not form one automatic proof chain.`}),(0,A.jsx)(`div`,{className:`evidence-tabs`,role:`tablist`,"aria-label":`Related evidence questions`,onKeyDown:i,children:Q.map((r,i)=>(0,A.jsxs)(`button`,{ref:e=>{n.current[r.id]=e},id:`tab-${r.id}`,type:`button`,role:`tab`,className:`evidence-tab`,"aria-selected":e===r.id,"aria-controls":`panel-${r.id}`,tabIndex:e===r.id?0:-1,onClick:()=>t(r.id),children:[(0,A.jsx)(`span`,{className:`tab-index`,"aria-hidden":`true`,children:i+1}),(0,A.jsxs)(`span`,{className:`tab-text`,children:[(0,A.jsx)(`span`,{className:`tab-label`,children:r.label}),(0,A.jsx)(tu,{verdict:r.verdict})]})]},r.id))}),(0,A.jsxs)(`div`,{role:`tabpanel`,id:`panel-${r.id}`,"aria-labelledby":`tab-${r.id}`,className:`evidence-tabpanel`,children:[(0,A.jsx)(`p`,{className:`tab-note`,children:r.note}),(0,A.jsx)(tf,{clId:r.clId,kicker:`Registered claim checked`,showLifecycle:r.showLifecycle},r.clId)]}),(0,A.jsxs)(`section`,{className:`record-section`,"aria-labelledby":`vulnerability-conclusion`,children:[(0,A.jsx)(`h2`,{id:`vulnerability-conclusion`,children:`Scenario conclusion`}),(0,A.jsx)(`p`,{children:`The evidence establishes a vulnerability and documented source references. It does not establish exploitation by Void Blizzard or organisational exposure.`})]}),(0,A.jsxs)(`section`,{"aria-labelledby":`vulnerability-lanes`,children:[(0,A.jsx)(`h2`,{id:`vulnerability-lanes`,children:`Public CTI and local evidence`}),(0,A.jsx)(zu,{})]}),(0,A.jsx)(`p`,{className:`step-actions step-actions-start`,children:(0,A.jsxs)(D,{className:`button-quiet`,to:`/review`,children:[(0,A.jsx)(Ci,{"aria-hidden":`true`,size:18}),`Back to scenarios`]})})]})}var Uf=[Kl.assessment,Kl.qualification,Kl.judgment];function Wf(){return(0,A.jsxs)(`section`,{className:`philosophy`,"aria-labelledby":`philosophy-heading`,children:[(0,A.jsx)(`h2`,{id:`philosophy-heading`,children:Ur}),(0,A.jsx)(`ol`,{className:`philosophy-stages`,children:$r.map((e,t)=>(0,A.jsxs)(`li`,{children:[(0,A.jsx)(`span`,{className:`philosophy-icon`,"aria-hidden":`true`,children:(0,A.jsx)(Gl,{icon:Uf[t]??Kl.assessment,size:22})}),(0,A.jsx)(`span`,{className:`philosophy-label`,children:e.label}),(0,A.jsx)(`span`,{className:`philosophy-text`,children:e.explanation}),(0,A.jsx)(`span`,{className:`system-map-status`,children:e.status})]},e.id))})]})}function Gf(){let e=wt(),t=ci(e=>e.mode),n=ci(e=>e.chapterIndex),r=ci(e=>e.startGuided),i=ci(e=>e.startDirect),a=t===`guided`&&n===0;return(0,A.jsxs)(`div`,{className:`welcome`,children:[(0,A.jsxs)(`section`,{className:`hero`,"aria-labelledby":`hero-heading`,children:[(0,A.jsxs)(`div`,{className:`hero-copy`,children:[(0,A.jsx)(`p`,{className:`eyebrow`,children:`Research prototype · Public CTI · Synthetic incident`}),(0,A.jsx)(`h1`,{id:`hero-heading`,children:Cf.heading}),(0,A.jsx)(`p`,{className:`hero-idea`,children:Wr}),(0,A.jsx)(`p`,{className:`hero-philosophy`,children:Ur}),(0,A.jsx)(`p`,{className:`lede`,children:Gr}),(0,A.jsxs)(`div`,{className:`hero-actions`,children:[a?(0,A.jsxs)(`button`,{type:`button`,className:`button`,onClick:()=>mo(1,e),children:[Kr,(0,A.jsx)(Ti,{"aria-hidden":`true`,size:18})]}):(0,A.jsx)(`button`,{type:`button`,className:`button`,onClick:()=>{r(),mo(0,e)},children:Vr}),(0,A.jsx)(D,{className:`button-secondary`,to:`/review/ai-incident`,onClick:()=>i(),children:Hr})]}),(0,A.jsx)(`p`,{className:`muted`,children:a?Jr:qr})]}),(0,A.jsx)(Kf,{onOpen:()=>{t!==`guided`&&i()}})]}),(0,A.jsx)(Wf,{}),(0,A.jsxs)(`section`,{className:`welcome-scenarios`,"aria-labelledby":`scenario-heading`,children:[(0,A.jsxs)(`div`,{className:`section-head`,children:[(0,A.jsx)(`h2`,{id:`scenario-heading`,children:`Scenarios`}),(0,A.jsx)(`p`,{children:`Start with the incident review. The three focused scenarios each examine one kind of evidence boundary.`})]}),(0,A.jsx)(`div`,{className:`card-grid`,children:wf.map(e=>(0,A.jsx)(Sf,{scenario:e},e.to))})]}),(0,A.jsx)(`p`,{className:`welcome-support`,children:Cf.supporting})]})}function Kf({onOpen:e}){let t=pl(),[n,r]=(0,_.useState)(`C`),i=Eo.find(e=>e.id===n)??Eo[0],a=(0,_.useMemo)(()=>kd(t,i),[t,i]);return(0,A.jsxs)(`figure`,{className:`hero-card`,"aria-labelledby":`hero-card-caption`,children:[(0,A.jsxs)(`p`,{className:`badge-row`,children:[(0,A.jsx)(Ul,{type:`ILLUSTRATIVE_AI_ASSESSMENT`}),(0,A.jsxs)(`span`,{className:`note-chip`,children:[`Synthetic incident `,(0,A.jsx)(`span`,{className:`claim-id`,children:wo.incidentId})]})]}),(0,A.jsx)(`figcaption`,{id:`hero-card-caption`,className:`hero-card-caption`,children:`The assessment you will review. Each underline is a recorded evidence state. Select one to preview it.`}),(0,A.jsx)(yl,{selectedId:n,onSelect:r,label:`Preview of the assessment phrases`}),(0,A.jsxs)(`div`,{className:`hero-result state-${a.state}`,"aria-live":`polite`,children:[(0,A.jsxs)(`p`,{className:`hero-result-head`,children:[(0,A.jsx)(`strong`,{children:Do[i.id]}),(0,A.jsx)(iu,{model:a})]}),(0,A.jsx)(`p`,{children:a.meaning}),(0,A.jsxs)(D,{className:`text-link`,to:`/review/ai-incident`,state:{phrase:i.id},onClick:e,children:[`See the evidence for this phrase`,(0,A.jsx)(Ti,{"aria-hidden":`true`,size:16})]})]}),(0,A.jsx)(ud,{}),(0,A.jsx)(fd,{})]})}function qf(e){return e.navTo??e.path}var Jf=[{label:`Your review`,to:`/summary`},{label:`Assertion lifecycle`,to:`/assertion-journey`},{label:`About`,to:`/about`}],Yf={section:Xn,label:Zn,to:`/claims`},Xf=[{path:`/`,title:`Welcome`,purpose:`Start a guided evidence review.`,origins:[],presentations:[]},{path:`/review`,title:Yn,purpose:`Choose a completed scenario.`,origins:[`ILLUSTRATIVE_UI`],presentations:[`SYNTHETIC_SCENARIO`]},{path:`/review/ai-incident/:step?`,navTo:`/review/ai-incident`,title:`AI Incident Assessment Review`,purpose:`Check each claim in an illustrative AI assessment, qualify the wording, and record a human judgment.`,origins:[`ILLUSTRATIVE_UI`,`FROZEN_VERIFIER`,`REGISTERED_EXACT_TEMPLATE`],presentations:[`SYNTHETIC_SCENARIO`,`ILLUSTRATIVE_AI_ASSESSMENT`,`CURATED_MAPPING`]},{path:`/review/attribution`,title:`Attribution Under Uncertainty`,purpose:`Review whether three actor names can be treated as one intrusion set.`,origins:[`PUBLIC_SOURCE`,`JUSTIFICATION_PROFILE`],presentations:[]},{path:`/review/vulnerability`,title:`Vulnerability Evidence Review`,purpose:`Review a vulnerability relationship, a source mention, and an unresolved exploitation claim.`,origins:[`PUBLIC_SOURCE`,`FROZEN_VERIFIER`],presentations:[]},{path:`/review/safe-refusal`,title:`Safe Refusal`,purpose:`Compare no answer, registered insufficient coverage, and an exact-template miss.`,origins:[`REGISTERED_EXACT_TEMPLATE`],presentations:[]},{path:`/claims`,title:Zn,purpose:`Search the forty registered exact templates and their recorded results.`,origins:[`REGISTERED_EXACT_TEMPLATE`],presentations:[]},{path:`/evidence/:claimId`,navTo:`/evidence/CL-17`,title:`Research evidence`,purpose:`Inspect one registered claim and its recorded evidence.`,origins:[`PUBLIC_SOURCE`,`FROZEN_VERIFIER`],presentations:[]},{path:`/summary`,title:`Review summary`,purpose:`Read the local human review beside the recorded technical results.`,origins:[`HUMAN_INPUT`],presentations:[]},{path:`/assertion-journey`,title:`Assertion lifecycle mapping`,purpose:`Map the flagship attribution evidence onto the assertion lifecycle.`,origins:[`CONCEPTUAL_FUTURE`],presentations:[`ASSERTION_JOURNEY_NARRATION`]},{path:`/about`,title:`About and limitations`,purpose:`Explain what is implemented, illustrative, conceptual, and not implemented.`,origins:[`BENCHMARK_GOLD`,`REGISTERED_EXACT_TEMPLATE`],presentations:[],showReadingGuide:!0}];function Zf(){return Xf.filter(e=>e.path.startsWith(`/review/`))}function Qf(e){switch(e){case`/review`:return(0,A.jsx)(Ef,{});case`/review/ai-incident/:step?`:return(0,A.jsx)(Fd,{});case`/review/attribution`:return(0,A.jsx)(pf,{});case`/review/vulnerability`:return(0,A.jsx)(Hf,{});case`/review/safe-refusal`:return(0,A.jsx)(Vf,{});case`/claims`:return(0,A.jsx)(bf,{});case`/evidence/:claimId`:return(0,A.jsx)(Of,{});case`/summary`:return(0,A.jsx)(Lf,{});case`/assertion-journey`:return(0,A.jsx)(Qd,{});case`/about`:return(0,A.jsx)(Jd,{});default:return(0,A.jsx)(Df,{})}}function $f(){return(0,A.jsxs)(Zt,{children:[(0,A.jsx)(Yt,{path:`/`,element:(0,A.jsx)(Gf,{})}),Xf.filter(e=>e.path!==`/`).map(e=>(0,A.jsx)(Yt,{path:e.path,element:Qf(e.path)},e.path)),(0,A.jsx)(Yt,{path:`*`,element:(0,A.jsx)(Df,{})})]})}function ep(){let[e,t]=(0,_.useState)(!1),n=(0,_.useRef)(null),r=(0,_.useRef)(null),i=(0,_.useId)(),a=xt().pathname,o=a===`/review`||a.startsWith(`/review/`);return(0,_.useEffect)(()=>{if(!e)return;let i=r.current?.querySelector(`a`);i instanceof HTMLElement&&i.focus();let a=e=>{e.key===`Escape`&&(t(!1),n.current?.focus())};return document.addEventListener(`keydown`,a),()=>document.removeEventListener(`keydown`,a)},[e]),(0,A.jsxs)(`div`,{className:`mobile-nav`,children:[(0,A.jsx)(`button`,{ref:n,type:`button`,className:`menu-button`,"aria-expanded":e,"aria-controls":i,onClick:()=>t(e=>!e),children:e?`Close menu`:`Menu`}),(0,A.jsxs)(`nav`,{ref:r,id:i,"aria-label":`Primary`,hidden:!e,children:[(0,A.jsx)(In,{to:`/`,end:!0,onClick:()=>t(!1),children:`Home`}),(0,A.jsx)(`p`,{className:o?`nav-heading nav-heading-current`:`nav-heading`,children:Yn}),(0,A.jsxs)(`div`,{className:`nav-menu`,children:[(0,A.jsx)(In,{to:`/review`,end:!0,onClick:()=>t(!1),children:`All scenarios`}),Zf().map(e=>(0,A.jsx)(In,{to:qf(e),onClick:()=>t(!1),children:e.title},e.path))]}),Jf.map(e=>(0,A.jsx)(In,{to:e.to,onClick:()=>t(!1),children:e.label},e.to)),(0,A.jsx)(`p`,{className:`nav-heading`,children:Yf.section}),(0,A.jsx)(`div`,{className:`nav-menu`,children:(0,A.jsx)(In,{to:Yf.to,onClick:()=>t(!1),children:Yf.label})})]})]})}function $(e){let t=e.currentTarget.closest(`details`);t&&(t.open=!1)}function tp(){let e=xt().pathname,t=e===`/review`||e.startsWith(`/review/`),n=(0,_.useRef)(null);return(0,_.useEffect)(()=>{let e=e=>{let t=n.current;t?.open&&e.target instanceof Node&&!t.contains(e.target)&&(t.open=!1)},t=e=>{let t=n.current;e.key===`Escape`&&t?.open&&(t.open=!1,t.querySelector(`summary`)?.focus())};return document.addEventListener(`pointerdown`,e),document.addEventListener(`keydown`,t),()=>{document.removeEventListener(`pointerdown`,e),document.removeEventListener(`keydown`,t)}},[]),(0,A.jsxs)(`nav`,{className:`primary-nav`,"aria-label":`Primary`,children:[(0,A.jsx)(In,{to:`/`,end:!0,children:`Home`}),(0,A.jsxs)(`details`,{className:`nav-group`,ref:n,children:[(0,A.jsx)(`summary`,{"aria-current":t?`page`:void 0,children:Yn}),(0,A.jsxs)(`div`,{className:`nav-menu`,children:[(0,A.jsx)(In,{to:`/review`,end:!0,onClick:$,children:`All scenarios`}),Zf().map(e=>(0,A.jsx)(In,{to:qf(e),onClick:$,children:e.title},e.path))]})]}),Jf.map(e=>(0,A.jsx)(In,{to:e.to,children:e.label},e.to)),(0,A.jsxs)(In,{className:`nav-research`,to:Yf.to,children:[(0,A.jsxs)(`span`,{className:`nav-research-section`,children:[Yf.section,(0,A.jsx)(`span`,{className:`visually-hidden`,children:`:`})]}),` `,Yf.label]})]})}function np(){return(0,A.jsxs)(`div`,{className:`boundary-bar`,children:[(0,A.jsxs)(`div`,{className:`boundary`,role:`note`,children:[(0,A.jsx)(`p`,{className:`boundary-compact`,children:Kn}),(0,A.jsx)(ld,{className:`boundary-disclosure`,summary:`View prototype boundaries`,children:(0,A.jsx)(`p`,{children:qn})})]}),(0,A.jsx)(Bd,{})]})}function rp(){zr.getState().reset(),so.getState().reset(),si.setState({mode:null,chapterIndex:0})}function ip(){let e=wt(),[t,n]=(0,_.useState)(!1),r=(0,_.useRef)(null),i=(0,_.useCallback)(()=>n(!1),[]);return(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(`button`,{ref:r,type:`button`,className:`text-button`,onClick:()=>n(!0),children:`Reset demo`}),t?(0,A.jsx)(kf,{title:`Reset the demo?`,body:Qn,confirmLabel:`Reset demo`,cancelLabel:`Cancel`,returnFocus:r,onCancel:i,onConfirm:()=>{n(!1),rp(),e(`/`)}}):null]})}var ap=`/review/ai-incident`;function op(e,t){return e.startsWith(ap)&&t.startsWith(ap)}function sp(){let{pathname:e}=xt(),t=(0,_.useRef)(e);return(0,_.useEffect)(()=>{let n=t.current;if(t.current=e,n===e||op(n,e)||((document.scrollingElement??document.documentElement).scrollTop=0,si.getState().mode===`guided`))return;let r=document.querySelector(`main h1`);r&&(r.setAttribute(`tabindex`,`-1`),r.focus({preventScroll:!0}))},[e]),null}function cp(){return(0,A.jsx)(`a`,{className:`skip-link`,href:`#main`,onClick:e=>{e.preventDefault();let t=document.getElementById(`main`);t?.focus(),t?.scrollIntoView?.()},children:`Skip to content`})}function lp(e){return e.intendedUse!==null||e.reliance!==null||e.missing.length>0||e.rationale.trim().length>0||e.otherEvidence.trim().length>0}function up(){(0,_.useEffect)(()=>{let e=e=>{let{draft:t,recorded:n}=zr.getState();(n||lp(t))&&(e.preventDefault(),e.returnValue=``)};return window.addEventListener(`beforeunload`,e),()=>window.removeEventListener(`beforeunload`,e)},[])}function dp({children:e}){let t=ci(e=>e.mode===`guided`);return up(),(0,A.jsxs)(`div`,{className:t?`app-shell guided-mode`:`app-shell`,"data-guided":t?`true`:`false`,children:[(0,A.jsx)(cp,{}),(0,A.jsx)(sp,{}),(0,A.jsxs)(`header`,{className:`app-header`,children:[(0,A.jsxs)(`div`,{className:`header-inner`,children:[(0,A.jsxs)(D,{to:`/`,className:`brand`,children:[(0,A.jsx)(`span`,{className:`brand-mark`,"aria-hidden":`true`}),(0,A.jsxs)(`span`,{className:`brand-text`,children:[(0,A.jsx)(`span`,{className:`product-name`,children:`CTI Evidence Studio`}),(0,A.jsx)(`span`,{className:`tagline`,children:`Challenge the AI claim. Follow the evidence.`}),(0,A.jsx)(`span`,{className:`visually-hidden`,children:`, home`})]})]}),(0,A.jsx)(`div`,{className:`desktop-nav-slot`,children:(0,A.jsx)(tp,{})}),(0,A.jsx)(`div`,{className:`mobile-nav-slot`,children:(0,A.jsx)(ep,{})})]}),(0,A.jsx)(np,{})]}),(0,A.jsx)(go,{}),(0,A.jsx)(`main`,{id:`main`,tabIndex:-1,children:e}),(0,A.jsxs)(`footer`,{className:`app-footer`,children:[(0,A.jsx)(`p`,{children:Jn}),(0,A.jsx)(ip,{})]})]})}function fp(){return(0,A.jsx)(Fn,{children:(0,A.jsx)(fl,{children:(0,A.jsx)(dp,{children:(0,A.jsx)($f,{})})})})}var pp=document.getElementById(`root`);if(!pp)throw Error(`Root element is missing.`);(0,v.createRoot)(pp).render((0,A.jsx)(_.StrictMode,{children:(0,A.jsx)(fp,{})}));
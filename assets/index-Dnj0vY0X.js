(function(){const l=document.createElement("link").relList;if(l&&l.supports&&l.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))r(c);new MutationObserver(c=>{for(const f of c)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&r(d)}).observe(document,{childList:!0,subtree:!0});function s(c){const f={};return c.integrity&&(f.integrity=c.integrity),c.referrerPolicy&&(f.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?f.credentials="include":c.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function r(c){if(c.ep)return;c.ep=!0;const f=s(c);fetch(c.href,f)}})();var ua=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function ko(u){return u&&u.__esModule&&Object.prototype.hasOwnProperty.call(u,"default")?u.default:u}var bo={exports:{}},hi={};var Fm;function cA(){if(Fm)return hi;Fm=1;var u=Symbol.for("react.transitional.element"),l=Symbol.for("react.fragment");function s(r,c,f){var d=null;if(f!==void 0&&(d=""+f),c.key!==void 0&&(d=""+c.key),"key"in c){f={};for(var m in c)m!=="key"&&(f[m]=c[m])}else f=c;return c=f.ref,{$$typeof:u,type:r,key:d,ref:c!==void 0?c:null,props:f}}return hi.Fragment=l,hi.jsx=s,hi.jsxs=s,hi}var Vm;function fA(){return Vm||(Vm=1,bo.exports=cA()),bo.exports}var te=fA(),yo={exports:{}},we={};var Qm;function dA(){if(Qm)return we;Qm=1;var u=Symbol.for("react.transitional.element"),l=Symbol.for("react.portal"),s=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),c=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),m=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),A=Symbol.for("react.activity"),j=Symbol.iterator;function y(q){return q===null||typeof q!="object"?null:(q=j&&q[j]||q["@@iterator"],typeof q=="function"?q:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,C={};function x(q,R,ne){this.props=q,this.context=R,this.refs=C,this.updater=ne||E}x.prototype.isReactComponent={},x.prototype.setState=function(q,R){if(typeof q!="object"&&typeof q!="function"&&q!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,q,R,"setState")},x.prototype.forceUpdate=function(q){this.updater.enqueueForceUpdate(this,q,"forceUpdate")};function J(){}J.prototype=x.prototype;function w(q,R,ne){this.props=q,this.context=R,this.refs=C,this.updater=ne||E}var L=w.prototype=new J;L.constructor=w,S(L,x.prototype),L.isPureReactComponent=!0;var N=Array.isArray;function I(){}var B={H:null,A:null,T:null,S:null},le=Object.prototype.hasOwnProperty;function F(q,R,ne){var ee=ne.ref;return{$$typeof:u,type:q,key:R,ref:ee!==void 0?ee:null,props:ne}}function ce(q,R){return F(q.type,R,q.props)}function Ae(q){return typeof q=="object"&&q!==null&&q.$$typeof===u}function z(q){var R={"=":"=0",":":"=2"};return"$"+q.replace(/[=:]/g,function(ne){return R[ne]})}var K=/\/+/g;function _(q,R){return typeof q=="object"&&q!==null&&q.key!=null?z(""+q.key):R.toString(36)}function ie(q){switch(q.status){case"fulfilled":return q.value;case"rejected":throw q.reason;default:switch(typeof q.status=="string"?q.then(I,I):(q.status="pending",q.then(function(R){q.status==="pending"&&(q.status="fulfilled",q.value=R)},function(R){q.status==="pending"&&(q.status="rejected",q.reason=R)})),q.status){case"fulfilled":return q.value;case"rejected":throw q.reason}}throw q}function Y(q,R,ne,ee,re){var ye=typeof q;(ye==="undefined"||ye==="boolean")&&(q=null);var Ee=!1;if(q===null)Ee=!0;else switch(ye){case"bigint":case"string":case"number":Ee=!0;break;case"object":switch(q.$$typeof){case u:case l:Ee=!0;break;case v:return Ee=q._init,Y(Ee(q._payload),R,ne,ee,re)}}if(Ee)return re=re(q),Ee=ee===""?"."+_(q,0):ee,N(re)?(ne="",Ee!=null&&(ne=Ee.replace(K,"$&/")+"/"),Y(re,R,ne,"",function(et){return et})):re!=null&&(Ae(re)&&(re=ce(re,ne+(re.key==null||q&&q.key===re.key?"":(""+re.key).replace(K,"$&/")+"/")+Ee)),R.push(re)),1;Ee=0;var xe=ee===""?".":ee+":";if(N(q))for(var Se=0;Se<q.length;Se++)ee=q[Se],ye=xe+_(ee,Se),Ee+=Y(ee,R,ne,ye,re);else if(Se=y(q),typeof Se=="function")for(q=Se.call(q),Se=0;!(ee=q.next()).done;)ee=ee.value,ye=xe+_(ee,Se++),Ee+=Y(ee,R,ne,ye,re);else if(ye==="object"){if(typeof q.then=="function")return Y(ie(q),R,ne,ee,re);throw R=String(q),Error("Objects are not valid as a React child (found: "+(R==="[object Object]"?"object with keys {"+Object.keys(q).join(", ")+"}":R)+"). If you meant to render a collection of children, use an array instead.")}return Ee}function G(q,R,ne){if(q==null)return q;var ee=[],re=0;return Y(q,ee,"","",function(ye){return R.call(ne,ye,re++)}),ee}function me(q){if(q._status===-1){var R=q._result;R=R(),R.then(function(ne){(q._status===0||q._status===-1)&&(q._status=1,q._result=ne)},function(ne){(q._status===0||q._status===-1)&&(q._status=2,q._result=ne)}),q._status===-1&&(q._status=0,q._result=R)}if(q._status===1)return q._result.default;throw q._result}var ae=typeof reportError=="function"?reportError:function(q){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var R=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof q=="object"&&q!==null&&typeof q.message=="string"?String(q.message):String(q),error:q});if(!window.dispatchEvent(R))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",q);return}console.error(q)},be={map:G,forEach:function(q,R,ne){G(q,function(){R.apply(this,arguments)},ne)},count:function(q){var R=0;return G(q,function(){R++}),R},toArray:function(q){return G(q,function(R){return R})||[]},only:function(q){if(!Ae(q))throw Error("React.Children.only expected to receive a single React element child.");return q}};return we.Activity=A,we.Children=be,we.Component=x,we.Fragment=s,we.Profiler=c,we.PureComponent=w,we.StrictMode=r,we.Suspense=h,we.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=B,we.__COMPILER_RUNTIME={__proto__:null,c:function(q){return B.H.useMemoCache(q)}},we.cache=function(q){return function(){return q.apply(null,arguments)}},we.cacheSignal=function(){return null},we.cloneElement=function(q,R,ne){if(q==null)throw Error("The argument must be a React element, but you passed "+q+".");var ee=S({},q.props),re=q.key;if(R!=null)for(ye in R.key!==void 0&&(re=""+R.key),R)!le.call(R,ye)||ye==="key"||ye==="__self"||ye==="__source"||ye==="ref"&&R.ref===void 0||(ee[ye]=R[ye]);var ye=arguments.length-2;if(ye===1)ee.children=ne;else if(1<ye){for(var Ee=Array(ye),xe=0;xe<ye;xe++)Ee[xe]=arguments[xe+2];ee.children=Ee}return F(q.type,re,ee)},we.createContext=function(q){return q={$$typeof:d,_currentValue:q,_currentValue2:q,_threadCount:0,Provider:null,Consumer:null},q.Provider=q,q.Consumer={$$typeof:f,_context:q},q},we.createElement=function(q,R,ne){var ee,re={},ye=null;if(R!=null)for(ee in R.key!==void 0&&(ye=""+R.key),R)le.call(R,ee)&&ee!=="key"&&ee!=="__self"&&ee!=="__source"&&(re[ee]=R[ee]);var Ee=arguments.length-2;if(Ee===1)re.children=ne;else if(1<Ee){for(var xe=Array(Ee),Se=0;Se<Ee;Se++)xe[Se]=arguments[Se+2];re.children=xe}if(q&&q.defaultProps)for(ee in Ee=q.defaultProps,Ee)re[ee]===void 0&&(re[ee]=Ee[ee]);return F(q,ye,re)},we.createRef=function(){return{current:null}},we.forwardRef=function(q){return{$$typeof:m,render:q}},we.isValidElement=Ae,we.lazy=function(q){return{$$typeof:v,_payload:{_status:-1,_result:q},_init:me}},we.memo=function(q,R){return{$$typeof:p,type:q,compare:R===void 0?null:R}},we.startTransition=function(q){var R=B.T,ne={};B.T=ne;try{var ee=q(),re=B.S;re!==null&&re(ne,ee),typeof ee=="object"&&ee!==null&&typeof ee.then=="function"&&ee.then(I,ae)}catch(ye){ae(ye)}finally{R!==null&&ne.types!==null&&(R.types=ne.types),B.T=R}},we.unstable_useCacheRefresh=function(){return B.H.useCacheRefresh()},we.use=function(q){return B.H.use(q)},we.useActionState=function(q,R,ne){return B.H.useActionState(q,R,ne)},we.useCallback=function(q,R){return B.H.useCallback(q,R)},we.useContext=function(q){return B.H.useContext(q)},we.useDebugValue=function(){},we.useDeferredValue=function(q,R){return B.H.useDeferredValue(q,R)},we.useEffect=function(q,R){return B.H.useEffect(q,R)},we.useEffectEvent=function(q){return B.H.useEffectEvent(q)},we.useId=function(){return B.H.useId()},we.useImperativeHandle=function(q,R,ne){return B.H.useImperativeHandle(q,R,ne)},we.useInsertionEffect=function(q,R){return B.H.useInsertionEffect(q,R)},we.useLayoutEffect=function(q,R){return B.H.useLayoutEffect(q,R)},we.useMemo=function(q,R){return B.H.useMemo(q,R)},we.useOptimistic=function(q,R){return B.H.useOptimistic(q,R)},we.useReducer=function(q,R,ne){return B.H.useReducer(q,R,ne)},we.useRef=function(q){return B.H.useRef(q)},we.useState=function(q){return B.H.useState(q)},we.useSyncExternalStore=function(q,R,ne){return B.H.useSyncExternalStore(q,R,ne)},we.useTransition=function(){return B.H.useTransition()},we.version="19.2.0",we}var Zm;function Bo(){return Zm||(Zm=1,yo.exports=dA()),yo.exports}var $=Bo();const oa=ko($);var _o={exports:{}},gi={},jo={exports:{}},So={};var Pm;function mA(){return Pm||(Pm=1,(function(u){function l(Y,G){var me=Y.length;Y.push(G);e:for(;0<me;){var ae=me-1>>>1,be=Y[ae];if(0<c(be,G))Y[ae]=G,Y[me]=be,me=ae;else break e}}function s(Y){return Y.length===0?null:Y[0]}function r(Y){if(Y.length===0)return null;var G=Y[0],me=Y.pop();if(me!==G){Y[0]=me;e:for(var ae=0,be=Y.length,q=be>>>1;ae<q;){var R=2*(ae+1)-1,ne=Y[R],ee=R+1,re=Y[ee];if(0>c(ne,me))ee<be&&0>c(re,ne)?(Y[ae]=re,Y[ee]=me,ae=ee):(Y[ae]=ne,Y[R]=me,ae=R);else if(ee<be&&0>c(re,me))Y[ae]=re,Y[ee]=me,ae=ee;else break e}}return G}function c(Y,G){var me=Y.sortIndex-G.sortIndex;return me!==0?me:Y.id-G.id}if(u.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;u.unstable_now=function(){return f.now()}}else{var d=Date,m=d.now();u.unstable_now=function(){return d.now()-m}}var h=[],p=[],v=1,A=null,j=3,y=!1,E=!1,S=!1,C=!1,x=typeof setTimeout=="function"?setTimeout:null,J=typeof clearTimeout=="function"?clearTimeout:null,w=typeof setImmediate<"u"?setImmediate:null;function L(Y){for(var G=s(p);G!==null;){if(G.callback===null)r(p);else if(G.startTime<=Y)r(p),G.sortIndex=G.expirationTime,l(h,G);else break;G=s(p)}}function N(Y){if(S=!1,L(Y),!E)if(s(h)!==null)E=!0,I||(I=!0,z());else{var G=s(p);G!==null&&ie(N,G.startTime-Y)}}var I=!1,B=-1,le=5,F=-1;function ce(){return C?!0:!(u.unstable_now()-F<le)}function Ae(){if(C=!1,I){var Y=u.unstable_now();F=Y;var G=!0;try{e:{E=!1,S&&(S=!1,J(B),B=-1),y=!0;var me=j;try{t:{for(L(Y),A=s(h);A!==null&&!(A.expirationTime>Y&&ce());){var ae=A.callback;if(typeof ae=="function"){A.callback=null,j=A.priorityLevel;var be=ae(A.expirationTime<=Y);if(Y=u.unstable_now(),typeof be=="function"){A.callback=be,L(Y),G=!0;break t}A===s(h)&&r(h),L(Y)}else r(h);A=s(h)}if(A!==null)G=!0;else{var q=s(p);q!==null&&ie(N,q.startTime-Y),G=!1}}break e}finally{A=null,j=me,y=!1}G=void 0}}finally{G?z():I=!1}}}var z;if(typeof w=="function")z=function(){w(Ae)};else if(typeof MessageChannel<"u"){var K=new MessageChannel,_=K.port2;K.port1.onmessage=Ae,z=function(){_.postMessage(null)}}else z=function(){x(Ae,0)};function ie(Y,G){B=x(function(){Y(u.unstable_now())},G)}u.unstable_IdlePriority=5,u.unstable_ImmediatePriority=1,u.unstable_LowPriority=4,u.unstable_NormalPriority=3,u.unstable_Profiling=null,u.unstable_UserBlockingPriority=2,u.unstable_cancelCallback=function(Y){Y.callback=null},u.unstable_forceFrameRate=function(Y){0>Y||125<Y?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):le=0<Y?Math.floor(1e3/Y):5},u.unstable_getCurrentPriorityLevel=function(){return j},u.unstable_next=function(Y){switch(j){case 1:case 2:case 3:var G=3;break;default:G=j}var me=j;j=G;try{return Y()}finally{j=me}},u.unstable_requestPaint=function(){C=!0},u.unstable_runWithPriority=function(Y,G){switch(Y){case 1:case 2:case 3:case 4:case 5:break;default:Y=3}var me=j;j=Y;try{return G()}finally{j=me}},u.unstable_scheduleCallback=function(Y,G,me){var ae=u.unstable_now();switch(typeof me=="object"&&me!==null?(me=me.delay,me=typeof me=="number"&&0<me?ae+me:ae):me=ae,Y){case 1:var be=-1;break;case 2:be=250;break;case 5:be=1073741823;break;case 4:be=1e4;break;default:be=5e3}return be=me+be,Y={id:v++,callback:G,priorityLevel:Y,startTime:me,expirationTime:be,sortIndex:-1},me>ae?(Y.sortIndex=me,l(p,Y),s(h)===null&&Y===s(p)&&(S?(J(B),B=-1):S=!0,ie(N,me-ae))):(Y.sortIndex=be,l(h,Y),E||y||(E=!0,I||(I=!0,z()))),Y},u.unstable_shouldYield=ce,u.unstable_wrapCallback=function(Y){var G=j;return function(){var me=j;j=G;try{return Y.apply(this,arguments)}finally{j=me}}}})(So)),So}var Im;function pA(){return Im||(Im=1,jo.exports=mA()),jo.exports}var xo={exports:{}},_t={};var Km;function hA(){if(Km)return _t;Km=1;var u=Bo();function l(h){var p="https://react.dev/errors/"+h;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)p+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+h+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function s(){}var r={d:{f:s,r:function(){throw Error(l(522))},D:s,C:s,L:s,m:s,X:s,S:s,M:s},p:0,findDOMNode:null},c=Symbol.for("react.portal");function f(h,p,v){var A=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:c,key:A==null?null:""+A,children:h,containerInfo:p,implementation:v}}var d=u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(h,p){if(h==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return _t.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,_t.createPortal=function(h,p){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(l(299));return f(h,p,null,v)},_t.flushSync=function(h){var p=d.T,v=r.p;try{if(d.T=null,r.p=2,h)return h()}finally{d.T=p,r.p=v,r.d.f()}},_t.preconnect=function(h,p){typeof h=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,r.d.C(h,p))},_t.prefetchDNS=function(h){typeof h=="string"&&r.d.D(h)},_t.preinit=function(h,p){if(typeof h=="string"&&p&&typeof p.as=="string"){var v=p.as,A=m(v,p.crossOrigin),j=typeof p.integrity=="string"?p.integrity:void 0,y=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;v==="style"?r.d.S(h,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:A,integrity:j,fetchPriority:y}):v==="script"&&r.d.X(h,{crossOrigin:A,integrity:j,fetchPriority:y,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},_t.preinitModule=function(h,p){if(typeof h=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var v=m(p.as,p.crossOrigin);r.d.M(h,{crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0})}}else p==null&&r.d.M(h)},_t.preload=function(h,p){if(typeof h=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var v=p.as,A=m(v,p.crossOrigin);r.d.L(h,v,{crossOrigin:A,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},_t.preloadModule=function(h,p){if(typeof h=="string")if(p){var v=m(p.as,p.crossOrigin);r.d.m(h,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0})}else r.d.m(h)},_t.requestFormReset=function(h){r.d.r(h)},_t.unstable_batchedUpdates=function(h,p){return h(p)},_t.useFormState=function(h,p,v){return d.H.useFormState(h,p,v)},_t.useFormStatus=function(){return d.H.useHostTransitionStatus()},_t.version="19.2.0",_t}var Xm;function gA(){if(Xm)return xo.exports;Xm=1;function u(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u)}catch(l){console.error(l)}}return u(),xo.exports=hA(),xo.exports}var $m;function vA(){if($m)return gi;$m=1;var u=pA(),l=Bo(),s=gA();function r(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function c(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function f(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function d(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function m(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function h(e){if(f(e)!==e)throw Error(r(188))}function p(e){var t=e.alternate;if(!t){if(t=f(e),t===null)throw Error(r(188));return t!==e?null:e}for(var n=e,a=t;;){var i=n.return;if(i===null)break;var o=i.alternate;if(o===null){if(a=i.return,a!==null){n=a;continue}break}if(i.child===o.child){for(o=i.child;o;){if(o===n)return h(i),e;if(o===a)return h(i),t;o=o.sibling}throw Error(r(188))}if(n.return!==a.return)n=i,a=o;else{for(var g=!1,T=i.child;T;){if(T===n){g=!0,n=i,a=o;break}if(T===a){g=!0,a=i,n=o;break}T=T.sibling}if(!g){for(T=o.child;T;){if(T===n){g=!0,n=o,a=i;break}if(T===a){g=!0,a=o,n=i;break}T=T.sibling}if(!g)throw Error(r(189))}}if(n.alternate!==a)throw Error(r(190))}if(n.tag!==3)throw Error(r(188));return n.stateNode.current===n?e:t}function v(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=v(e),t!==null)return t;e=e.sibling}return null}var A=Object.assign,j=Symbol.for("react.element"),y=Symbol.for("react.transitional.element"),E=Symbol.for("react.portal"),S=Symbol.for("react.fragment"),C=Symbol.for("react.strict_mode"),x=Symbol.for("react.profiler"),J=Symbol.for("react.consumer"),w=Symbol.for("react.context"),L=Symbol.for("react.forward_ref"),N=Symbol.for("react.suspense"),I=Symbol.for("react.suspense_list"),B=Symbol.for("react.memo"),le=Symbol.for("react.lazy"),F=Symbol.for("react.activity"),ce=Symbol.for("react.memo_cache_sentinel"),Ae=Symbol.iterator;function z(e){return e===null||typeof e!="object"?null:(e=Ae&&e[Ae]||e["@@iterator"],typeof e=="function"?e:null)}var K=Symbol.for("react.client.reference");function _(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===K?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case S:return"Fragment";case x:return"Profiler";case C:return"StrictMode";case N:return"Suspense";case I:return"SuspenseList";case F:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case E:return"Portal";case w:return e.displayName||"Context";case J:return(e._context.displayName||"Context")+".Consumer";case L:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case B:return t=e.displayName||null,t!==null?t:_(e.type)||"Memo";case le:t=e._payload,e=e._init;try{return _(e(t))}catch{}}return null}var ie=Array.isArray,Y=l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,G=s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,me={pending:!1,data:null,method:null,action:null},ae=[],be=-1;function q(e){return{current:e}}function R(e){0>be||(e.current=ae[be],ae[be]=null,be--)}function ne(e,t){be++,ae[be]=e.current,e.current=t}var ee=q(null),re=q(null),ye=q(null),Ee=q(null);function xe(e,t){switch(ne(ye,t),ne(re,e),ne(ee,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?mm(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=mm(t),e=pm(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}R(ee),ne(ee,e)}function Se(){R(ee),R(re),R(ye)}function et(e){e.memoizedState!==null&&ne(Ee,e);var t=ee.current,n=pm(t,e.type);t!==n&&(ne(re,e),ne(ee,n))}function Ke(e){re.current===e&&(R(ee),R(re)),Ee.current===e&&(R(Ee),fi._currentValue=me)}var Et,Tt;function b(e){if(Et===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Et=t&&t[1]||"",Tt=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Et+e+Tt}var oe=!1;function W(e,t){if(!e||oe)return"";oe=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var fe=function(){throw Error()};if(Object.defineProperty(fe.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(fe,[])}catch(X){var P=X}Reflect.construct(e,[],fe)}else{try{fe.call()}catch(X){P=X}e.call(fe.prototype)}}else{try{throw Error()}catch(X){P=X}(fe=e())&&typeof fe.catch=="function"&&fe.catch(function(){})}}catch(X){if(X&&P&&typeof X.stack=="string")return[X.stack,P.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var o=a.DetermineComponentFrameRoot(),g=o[0],T=o[1];if(g&&T){var D=g.split(`
`),Q=T.split(`
`);for(i=a=0;a<D.length&&!D[a].includes("DetermineComponentFrameRoot");)a++;for(;i<Q.length&&!Q[i].includes("DetermineComponentFrameRoot");)i++;if(a===D.length||i===Q.length)for(a=D.length-1,i=Q.length-1;1<=a&&0<=i&&D[a]!==Q[i];)i--;for(;1<=a&&0<=i;a--,i--)if(D[a]!==Q[i]){if(a!==1||i!==1)do if(a--,i--,0>i||D[a]!==Q[i]){var se=`
`+D[a].replace(" at new "," at ");return e.displayName&&se.includes("<anonymous>")&&(se=se.replace("<anonymous>",e.displayName)),se}while(1<=a&&0<=i);break}}}finally{oe=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?b(n):""}function M(e,t){switch(e.tag){case 26:case 27:case 5:return b(e.type);case 16:return b("Lazy");case 13:return e.child!==t&&t!==null?b("Suspense Fallback"):b("Suspense");case 19:return b("SuspenseList");case 0:case 15:return W(e.type,!1);case 11:return W(e.type.render,!1);case 1:return W(e.type,!0);case 31:return b("Activity");default:return""}}function O(e){try{var t="",n=null;do t+=M(e,n),n=e,e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var U=Object.prototype.hasOwnProperty,de=u.unstable_scheduleCallback,pe=u.unstable_cancelCallback,Z=u.unstable_shouldYield,he=u.unstable_requestPaint,ve=u.unstable_now,ge=u.unstable_getCurrentPriorityLevel,Te=u.unstable_ImmediatePriority,Ge=u.unstable_UserBlockingPriority,Me=u.unstable_NormalPriority,qt=u.unstable_LowPriority,Ln=u.unstable_IdlePriority,Gt=u.log,fa=u.unstable_setDisableYieldValue,Pe=null,mt=null;function Yt(e){if(typeof Gt=="function"&&fa(e),mt&&typeof mt.setStrictMode=="function")try{mt.setStrictMode(Pe,e)}catch{}}var nt=Math.clz32?Math.clz32:ir,qi=Math.log,sr=Math.LN2;function ir(e){return e>>>=0,e===0?32:31-(qi(e)/sr|0)|0}var Ra=256,da=262144,un=4194304;function Ft(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Ci(e,t,n){var a=e.pendingLanes;if(a===0)return 0;var i=0,o=e.suspendedLanes,g=e.pingedLanes;e=e.warmLanes;var T=a&134217727;return T!==0?(a=T&~o,a!==0?i=Ft(a):(g&=T,g!==0?i=Ft(g):n||(n=T&~e,n!==0&&(i=Ft(n))))):(T=a&~o,T!==0?i=Ft(T):g!==0?i=Ft(g):n||(n=a&~e,n!==0&&(i=Ft(n)))),i===0?0:t!==0&&t!==i&&(t&o)===0&&(o=i&-i,n=t&-t,o>=n||o===32&&(n&4194048)!==0)?t:i}function xs(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Xh(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Zo(){var e=un;return un<<=1,(un&62914560)===0&&(un=4194304),e}function lr(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Es(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function $h(e,t,n,a,i,o){var g=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var T=e.entanglements,D=e.expirationTimes,Q=e.hiddenUpdates;for(n=g&~n;0<n;){var se=31-nt(n),fe=1<<se;T[se]=0,D[se]=-1;var P=Q[se];if(P!==null)for(Q[se]=null,se=0;se<P.length;se++){var X=P[se];X!==null&&(X.lane&=-536870913)}n&=~fe}a!==0&&Po(e,a,0),o!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=o&~(g&~t))}function Po(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var a=31-nt(t);e.entangledLanes|=t,e.entanglements[a]=e.entanglements[a]|1073741824|n&261930}function Io(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var a=31-nt(n),i=1<<a;i&t|e[a]&t&&(e[a]|=t),n&=~i}}function Ko(e,t){var n=t&-t;return n=(n&42)!==0?1:rr(n),(n&(e.suspendedLanes|t))!==0?0:n}function rr(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function ur(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Xo(){var e=G.p;return e!==0?e:(e=window.event,e===void 0?32:Nm(e.type))}function $o(e,t){var n=G.p;try{return G.p=e,t()}finally{G.p=n}}var Nn=Math.random().toString(36).slice(2),gt="__reactFiber$"+Nn,Ct="__reactProps$"+Nn,Ma="__reactContainer$"+Nn,or="__reactEvents$"+Nn,Wh="__reactListeners$"+Nn,eg="__reactHandles$"+Nn,Wo="__reactResources$"+Nn,Ts="__reactMarker$"+Nn;function cr(e){delete e[gt],delete e[Ct],delete e[or],delete e[Wh],delete e[eg]}function za(e){var t=e[gt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Ma]||n[gt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=_m(e);e!==null;){if(n=e[gt])return n;e=_m(e)}return t}e=n,n=e.parentNode}return null}function Da(e){if(e=e[gt]||e[Ma]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function qs(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(r(33))}function La(e){var t=e[Wo];return t||(t=e[Wo]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function pt(e){e[Ts]=!0}var ec=new Set,tc={};function ma(e,t){Na(e,t),Na(e+"Capture",t)}function Na(e,t){for(tc[e]=t,e=0;e<t.length;e++)ec.add(t[e])}var tg=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),nc={},ac={};function ng(e){return U.call(ac,e)?!0:U.call(nc,e)?!1:tg.test(e)?ac[e]=!0:(nc[e]=!0,!1)}function Ji(e,t,n){if(ng(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+n)}}function wi(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+n)}}function gn(e,t,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,""+a)}}function Vt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function sc(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function ag(e,t,n){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var i=a.get,o=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(g){n=""+g,o.call(this,g)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(g){n=""+g},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function fr(e){if(!e._valueTracker){var t=sc(e)?"checked":"value";e._valueTracker=ag(e,t,""+e[t])}}function ic(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),a="";return e&&(a=sc(e)?e.checked?"true":"false":e.value),e=a,e!==n?(t.setValue(e),!0):!1}function Oi(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var sg=/[\n"\\]/g;function Qt(e){return e.replace(sg,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function dr(e,t,n,a,i,o,g,T){e.name="",g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"?e.type=g:e.removeAttribute("type"),t!=null?g==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Vt(t)):e.value!==""+Vt(t)&&(e.value=""+Vt(t)):g!=="submit"&&g!=="reset"||e.removeAttribute("value"),t!=null?mr(e,g,Vt(t)):n!=null?mr(e,g,Vt(n)):a!=null&&e.removeAttribute("value"),i==null&&o!=null&&(e.defaultChecked=!!o),i!=null&&(e.checked=i&&typeof i!="function"&&typeof i!="symbol"),T!=null&&typeof T!="function"&&typeof T!="symbol"&&typeof T!="boolean"?e.name=""+Vt(T):e.removeAttribute("name")}function lc(e,t,n,a,i,o,g,T){if(o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.type=o),t!=null||n!=null){if(!(o!=="submit"&&o!=="reset"||t!=null)){fr(e);return}n=n!=null?""+Vt(n):"",t=t!=null?""+Vt(t):n,T||t===e.value||(e.value=t),e.defaultValue=t}a=a??i,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=T?e.checked:!!a,e.defaultChecked=!!a,g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"&&(e.name=g),fr(e)}function mr(e,t,n){t==="number"&&Oi(e.ownerDocument)===e||e.defaultValue===""+n||(e.defaultValue=""+n)}function ka(e,t,n,a){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t["$"+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty("$"+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&a&&(e[n].defaultSelected=!0)}else{for(n=""+Vt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,a&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function rc(e,t,n){if(t!=null&&(t=""+Vt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+Vt(n):""}function uc(e,t,n,a){if(t==null){if(a!=null){if(n!=null)throw Error(r(92));if(ie(a)){if(1<a.length)throw Error(r(93));a=a[0]}n=a}n==null&&(n=""),t=n}n=Vt(t),e.defaultValue=n,a=e.textContent,a===n&&a!==""&&a!==null&&(e.value=a),fr(e)}function Ba(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var ig=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function oc(e,t,n){var a=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?a?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":a?e.setProperty(t,n):typeof n!="number"||n===0||ig.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function cc(e,t,n){if(t!=null&&typeof t!="object")throw Error(r(62));if(e=e.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="");for(var i in t)a=t[i],t.hasOwnProperty(i)&&n[i]!==a&&oc(e,i,a)}else for(var o in t)t.hasOwnProperty(o)&&oc(e,o,t[o])}function pr(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var lg=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),rg=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ri(e){return rg.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function vn(){}var hr=null;function gr(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ua=null,Ha=null;function fc(e){var t=Da(e);if(t&&(e=t.stateNode)){var n=e[Ct]||null;e:switch(e=t.stateNode,t.type){case"input":if(dr(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Qt(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var a=n[t];if(a!==e&&a.form===e.form){var i=a[Ct]||null;if(!i)throw Error(r(90));dr(a,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)a=n[t],a.form===e.form&&ic(a)}break e;case"textarea":rc(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&ka(e,!!n.multiple,t,!1)}}}var vr=!1;function dc(e,t,n){if(vr)return e(t,n);vr=!0;try{var a=e(t);return a}finally{if(vr=!1,(Ua!==null||Ha!==null)&&(bl(),Ua&&(t=Ua,e=Ha,Ha=Ua=null,fc(t),e)))for(t=0;t<e.length;t++)fc(e[t])}}function Cs(e,t){var n=e.stateNode;if(n===null)return null;var a=n[Ct]||null;if(a===null)return null;n=a[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(r(231,t,typeof n));return n}var An=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ar=!1;if(An)try{var Js={};Object.defineProperty(Js,"passive",{get:function(){Ar=!0}}),window.addEventListener("test",Js,Js),window.removeEventListener("test",Js,Js)}catch{Ar=!1}var kn=null,br=null,Mi=null;function mc(){if(Mi)return Mi;var e,t=br,n=t.length,a,i="value"in kn?kn.value:kn.textContent,o=i.length;for(e=0;e<n&&t[e]===i[e];e++);var g=n-e;for(a=1;a<=g&&t[n-a]===i[o-a];a++);return Mi=i.slice(e,1<a?1-a:void 0)}function zi(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Di(){return!0}function pc(){return!1}function Jt(e){function t(n,a,i,o,g){this._reactName=n,this._targetInst=i,this.type=a,this.nativeEvent=o,this.target=g,this.currentTarget=null;for(var T in e)e.hasOwnProperty(T)&&(n=e[T],this[T]=n?n(o):o[T]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?Di:pc,this.isPropagationStopped=pc,this}return A(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Di)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Di)},persist:function(){},isPersistent:Di}),t}var pa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Li=Jt(pa),ws=A({},pa,{view:0,detail:0}),ug=Jt(ws),yr,_r,Os,Ni=A({},ws,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Sr,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Os&&(Os&&e.type==="mousemove"?(yr=e.screenX-Os.screenX,_r=e.screenY-Os.screenY):_r=yr=0,Os=e),yr)},movementY:function(e){return"movementY"in e?e.movementY:_r}}),hc=Jt(Ni),og=A({},Ni,{dataTransfer:0}),cg=Jt(og),fg=A({},ws,{relatedTarget:0}),jr=Jt(fg),dg=A({},pa,{animationName:0,elapsedTime:0,pseudoElement:0}),mg=Jt(dg),pg=A({},pa,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),hg=Jt(pg),gg=A({},pa,{data:0}),gc=Jt(gg),vg={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Ag={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},bg={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function yg(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=bg[e])?!!t[e]:!1}function Sr(){return yg}var _g=A({},ws,{key:function(e){if(e.key){var t=vg[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=zi(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Ag[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Sr,charCode:function(e){return e.type==="keypress"?zi(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?zi(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),jg=Jt(_g),Sg=A({},Ni,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),vc=Jt(Sg),xg=A({},ws,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Sr}),Eg=Jt(xg),Tg=A({},pa,{propertyName:0,elapsedTime:0,pseudoElement:0}),qg=Jt(Tg),Cg=A({},Ni,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Jg=Jt(Cg),wg=A({},pa,{newState:0,oldState:0}),Og=Jt(wg),Rg=[9,13,27,32],xr=An&&"CompositionEvent"in window,Rs=null;An&&"documentMode"in document&&(Rs=document.documentMode);var Mg=An&&"TextEvent"in window&&!Rs,Ac=An&&(!xr||Rs&&8<Rs&&11>=Rs),bc=" ",yc=!1;function _c(e,t){switch(e){case"keyup":return Rg.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function jc(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ga=!1;function zg(e,t){switch(e){case"compositionend":return jc(t);case"keypress":return t.which!==32?null:(yc=!0,bc);case"textInput":return e=t.data,e===bc&&yc?null:e;default:return null}}function Dg(e,t){if(Ga)return e==="compositionend"||!xr&&_c(e,t)?(e=mc(),Mi=br=kn=null,Ga=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Ac&&t.locale!=="ko"?null:t.data;default:return null}}var Lg={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Sc(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Lg[e.type]:t==="textarea"}function xc(e,t,n,a){Ua?Ha?Ha.push(a):Ha=[a]:Ua=a,t=Tl(t,"onChange"),0<t.length&&(n=new Li("onChange","change",null,n,a),e.push({event:n,listeners:t}))}var Ms=null,zs=null;function Ng(e){rm(e,0)}function ki(e){var t=qs(e);if(ic(t))return e}function Ec(e,t){if(e==="change")return t}var Tc=!1;if(An){var Er;if(An){var Tr="oninput"in document;if(!Tr){var qc=document.createElement("div");qc.setAttribute("oninput","return;"),Tr=typeof qc.oninput=="function"}Er=Tr}else Er=!1;Tc=Er&&(!document.documentMode||9<document.documentMode)}function Cc(){Ms&&(Ms.detachEvent("onpropertychange",Jc),zs=Ms=null)}function Jc(e){if(e.propertyName==="value"&&ki(zs)){var t=[];xc(t,zs,e,gr(e)),dc(Ng,t)}}function kg(e,t,n){e==="focusin"?(Cc(),Ms=t,zs=n,Ms.attachEvent("onpropertychange",Jc)):e==="focusout"&&Cc()}function Bg(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ki(zs)}function Ug(e,t){if(e==="click")return ki(t)}function Hg(e,t){if(e==="input"||e==="change")return ki(t)}function Gg(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Dt=typeof Object.is=="function"?Object.is:Gg;function Ds(e,t){if(Dt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),a=Object.keys(t);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var i=n[a];if(!U.call(t,i)||!Dt(e[i],t[i]))return!1}return!0}function wc(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Oc(e,t){var n=wc(e);e=0;for(var a;n;){if(n.nodeType===3){if(a=e+n.textContent.length,e<=t&&a>=t)return{node:n,offset:t-e};e=a}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=wc(n)}}function Rc(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Rc(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Mc(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Oi(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Oi(e.document)}return t}function qr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Yg=An&&"documentMode"in document&&11>=document.documentMode,Ya=null,Cr=null,Ls=null,Jr=!1;function zc(e,t,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Jr||Ya==null||Ya!==Oi(a)||(a=Ya,"selectionStart"in a&&qr(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Ls&&Ds(Ls,a)||(Ls=a,a=Tl(Cr,"onSelect"),0<a.length&&(t=new Li("onSelect","select",null,t,n),e.push({event:t,listeners:a}),t.target=Ya)))}function ha(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Fa={animationend:ha("Animation","AnimationEnd"),animationiteration:ha("Animation","AnimationIteration"),animationstart:ha("Animation","AnimationStart"),transitionrun:ha("Transition","TransitionRun"),transitionstart:ha("Transition","TransitionStart"),transitioncancel:ha("Transition","TransitionCancel"),transitionend:ha("Transition","TransitionEnd")},wr={},Dc={};An&&(Dc=document.createElement("div").style,"AnimationEvent"in window||(delete Fa.animationend.animation,delete Fa.animationiteration.animation,delete Fa.animationstart.animation),"TransitionEvent"in window||delete Fa.transitionend.transition);function ga(e){if(wr[e])return wr[e];if(!Fa[e])return e;var t=Fa[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Dc)return wr[e]=t[n];return e}var Lc=ga("animationend"),Nc=ga("animationiteration"),kc=ga("animationstart"),Fg=ga("transitionrun"),Vg=ga("transitionstart"),Qg=ga("transitioncancel"),Bc=ga("transitionend"),Uc=new Map,Or="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Or.push("scrollEnd");function nn(e,t){Uc.set(e,t),ma(t,[e])}var Bi=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Zt=[],Va=0,Rr=0;function Ui(){for(var e=Va,t=Rr=Va=0;t<e;){var n=Zt[t];Zt[t++]=null;var a=Zt[t];Zt[t++]=null;var i=Zt[t];Zt[t++]=null;var o=Zt[t];if(Zt[t++]=null,a!==null&&i!==null){var g=a.pending;g===null?i.next=i:(i.next=g.next,g.next=i),a.pending=i}o!==0&&Hc(n,i,o)}}function Hi(e,t,n,a){Zt[Va++]=e,Zt[Va++]=t,Zt[Va++]=n,Zt[Va++]=a,Rr|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function Mr(e,t,n,a){return Hi(e,t,n,a),Gi(e)}function va(e,t){return Hi(e,null,null,t),Gi(e)}function Hc(e,t,n){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n);for(var i=!1,o=e.return;o!==null;)o.childLanes|=n,a=o.alternate,a!==null&&(a.childLanes|=n),o.tag===22&&(e=o.stateNode,e===null||e._visibility&1||(i=!0)),e=o,o=o.return;return e.tag===3?(o=e.stateNode,i&&t!==null&&(i=31-nt(n),e=o.hiddenUpdates,a=e[i],a===null?e[i]=[t]:a.push(t),t.lane=n|536870912),o):null}function Gi(e){if(50<si)throw si=0,Gu=null,Error(r(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Qa={};function Zg(e,t,n,a){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Lt(e,t,n,a){return new Zg(e,t,n,a)}function zr(e){return e=e.prototype,!(!e||!e.isReactComponent)}function bn(e,t){var n=e.alternate;return n===null?(n=Lt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Gc(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Yi(e,t,n,a,i,o){var g=0;if(a=e,typeof e=="function")zr(e)&&(g=1);else if(typeof e=="string")g=$v(e,n,ee.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case F:return e=Lt(31,n,t,i),e.elementType=F,e.lanes=o,e;case S:return Aa(n.children,i,o,t);case C:g=8,i|=24;break;case x:return e=Lt(12,n,t,i|2),e.elementType=x,e.lanes=o,e;case N:return e=Lt(13,n,t,i),e.elementType=N,e.lanes=o,e;case I:return e=Lt(19,n,t,i),e.elementType=I,e.lanes=o,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case w:g=10;break e;case J:g=9;break e;case L:g=11;break e;case B:g=14;break e;case le:g=16,a=null;break e}g=29,n=Error(r(130,e===null?"null":typeof e,"")),a=null}return t=Lt(g,n,t,i),t.elementType=e,t.type=a,t.lanes=o,t}function Aa(e,t,n,a){return e=Lt(7,e,a,t),e.lanes=n,e}function Dr(e,t,n){return e=Lt(6,e,null,t),e.lanes=n,e}function Yc(e){var t=Lt(18,null,null,0);return t.stateNode=e,t}function Lr(e,t,n){return t=Lt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Fc=new WeakMap;function Pt(e,t){if(typeof e=="object"&&e!==null){var n=Fc.get(e);return n!==void 0?n:(t={value:e,source:t,stack:O(t)},Fc.set(e,t),t)}return{value:e,source:t,stack:O(t)}}var Za=[],Pa=0,Fi=null,Ns=0,It=[],Kt=0,Bn=null,on=1,cn="";function yn(e,t){Za[Pa++]=Ns,Za[Pa++]=Fi,Fi=e,Ns=t}function Vc(e,t,n){It[Kt++]=on,It[Kt++]=cn,It[Kt++]=Bn,Bn=e;var a=on;e=cn;var i=32-nt(a)-1;a&=~(1<<i),n+=1;var o=32-nt(t)+i;if(30<o){var g=i-i%5;o=(a&(1<<g)-1).toString(32),a>>=g,i-=g,on=1<<32-nt(t)+i|n<<i|a,cn=o+e}else on=1<<o|n<<i|a,cn=e}function Nr(e){e.return!==null&&(yn(e,1),Vc(e,1,0))}function kr(e){for(;e===Fi;)Fi=Za[--Pa],Za[Pa]=null,Ns=Za[--Pa],Za[Pa]=null;for(;e===Bn;)Bn=It[--Kt],It[Kt]=null,cn=It[--Kt],It[Kt]=null,on=It[--Kt],It[Kt]=null}function Qc(e,t){It[Kt++]=on,It[Kt++]=cn,It[Kt++]=Bn,on=t.id,cn=t.overflow,Bn=e}var vt=null,Xe=null,ke=!1,Un=null,Xt=!1,Br=Error(r(519));function Hn(e){var t=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw ks(Pt(t,e)),Br}function Zc(e){var t=e.stateNode,n=e.type,a=e.memoizedProps;switch(t[gt]=e,t[Ct]=a,n){case"dialog":De("cancel",t),De("close",t);break;case"iframe":case"object":case"embed":De("load",t);break;case"video":case"audio":for(n=0;n<li.length;n++)De(li[n],t);break;case"source":De("error",t);break;case"img":case"image":case"link":De("error",t),De("load",t);break;case"details":De("toggle",t);break;case"input":De("invalid",t),lc(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":De("invalid",t);break;case"textarea":De("invalid",t),uc(t,a.value,a.defaultValue,a.children)}n=a.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||a.suppressHydrationWarning===!0||fm(t.textContent,n)?(a.popover!=null&&(De("beforetoggle",t),De("toggle",t)),a.onScroll!=null&&De("scroll",t),a.onScrollEnd!=null&&De("scrollend",t),a.onClick!=null&&(t.onclick=vn),t=!0):t=!1,t||Hn(e,!0)}function Pc(e){for(vt=e.return;vt;)switch(vt.tag){case 5:case 31:case 13:Xt=!1;return;case 27:case 3:Xt=!0;return;default:vt=vt.return}}function Ia(e){if(e!==vt)return!1;if(!ke)return Pc(e),ke=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||ao(e.type,e.memoizedProps)),n=!n),n&&Xe&&Hn(e),Pc(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));Xe=ym(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));Xe=ym(e)}else t===27?(t=Xe,ta(e.type)?(e=uo,uo=null,Xe=e):Xe=t):Xe=vt?Wt(e.stateNode.nextSibling):null;return!0}function ba(){Xe=vt=null,ke=!1}function Ur(){var e=Un;return e!==null&&(Mt===null?Mt=e:Mt.push.apply(Mt,e),Un=null),e}function ks(e){Un===null?Un=[e]:Un.push(e)}var Hr=q(null),ya=null,_n=null;function Gn(e,t,n){ne(Hr,t._currentValue),t._currentValue=n}function jn(e){e._currentValue=Hr.current,R(Hr)}function Gr(e,t,n){for(;e!==null;){var a=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),e===n)break;e=e.return}}function Yr(e,t,n,a){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var o=i.dependencies;if(o!==null){var g=i.child;o=o.firstContext;e:for(;o!==null;){var T=o;o=i;for(var D=0;D<t.length;D++)if(T.context===t[D]){o.lanes|=n,T=o.alternate,T!==null&&(T.lanes|=n),Gr(o.return,n,e),a||(g=null);break e}o=T.next}}else if(i.tag===18){if(g=i.return,g===null)throw Error(r(341));g.lanes|=n,o=g.alternate,o!==null&&(o.lanes|=n),Gr(g,n,e),g=null}else g=i.child;if(g!==null)g.return=i;else for(g=i;g!==null;){if(g===e){g=null;break}if(i=g.sibling,i!==null){i.return=g.return,g=i;break}g=g.return}i=g}}function Ka(e,t,n,a){e=null;for(var i=t,o=!1;i!==null;){if(!o){if((i.flags&524288)!==0)o=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var g=i.alternate;if(g===null)throw Error(r(387));if(g=g.memoizedProps,g!==null){var T=i.type;Dt(i.pendingProps.value,g.value)||(e!==null?e.push(T):e=[T])}}else if(i===Ee.current){if(g=i.alternate,g===null)throw Error(r(387));g.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e!==null?e.push(fi):e=[fi])}i=i.return}e!==null&&Yr(t,e,n,a),t.flags|=262144}function Vi(e){for(e=e.firstContext;e!==null;){if(!Dt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function _a(e){ya=e,_n=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function At(e){return Ic(ya,e)}function Qi(e,t){return ya===null&&_a(e),Ic(e,t)}function Ic(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},_n===null){if(e===null)throw Error(r(308));_n=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else _n=_n.next=t;return n}var Pg=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,a){e.push(a)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},Ig=u.unstable_scheduleCallback,Kg=u.unstable_NormalPriority,ut={$$typeof:w,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Fr(){return{controller:new Pg,data:new Map,refCount:0}}function Bs(e){e.refCount--,e.refCount===0&&Ig(Kg,function(){e.controller.abort()})}var Us=null,Vr=0,Xa=0,$a=null;function Xg(e,t){if(Us===null){var n=Us=[];Vr=0,Xa=Pu(),$a={status:"pending",value:void 0,then:function(a){n.push(a)}}}return Vr++,t.then(Kc,Kc),t}function Kc(){if(--Vr===0&&Us!==null){$a!==null&&($a.status="fulfilled");var e=Us;Us=null,Xa=0,$a=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function $g(e,t){var n=[],a={status:"pending",value:null,reason:null,then:function(i){n.push(i)}};return e.then(function(){a.status="fulfilled",a.value=t;for(var i=0;i<n.length;i++)(0,n[i])(t)},function(i){for(a.status="rejected",a.reason=i,i=0;i<n.length;i++)(0,n[i])(void 0)}),a}var Xc=Y.S;Y.S=function(e,t){Dd=ve(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Xg(e,t),Xc!==null&&Xc(e,t)};var ja=q(null);function Qr(){var e=ja.current;return e!==null?e:Ie.pooledCache}function Zi(e,t){t===null?ne(ja,ja.current):ne(ja,t.pool)}function $c(){var e=Qr();return e===null?null:{parent:ut._currentValue,pool:e}}var Wa=Error(r(460)),Zr=Error(r(474)),Pi=Error(r(542)),Ii={then:function(){}};function Wc(e){return e=e.status,e==="fulfilled"||e==="rejected"}function ef(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(vn,vn),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,nf(e),e;default:if(typeof t.status=="string")t.then(vn,vn);else{if(e=Ie,e!==null&&100<e.shellSuspendCounter)throw Error(r(482));e=t,e.status="pending",e.then(function(a){if(t.status==="pending"){var i=t;i.status="fulfilled",i.value=a}},function(a){if(t.status==="pending"){var i=t;i.status="rejected",i.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,nf(e),e}throw xa=t,Wa}}function Sa(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(xa=n,Wa):n}}var xa=null;function tf(){if(xa===null)throw Error(r(459));var e=xa;return xa=null,e}function nf(e){if(e===Wa||e===Pi)throw Error(r(483))}var es=null,Hs=0;function Ki(e){var t=Hs;return Hs+=1,es===null&&(es=[]),ef(es,e,t)}function Gs(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Xi(e,t){throw t.$$typeof===j?Error(r(525)):(e=Object.prototype.toString.call(t),Error(r(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function af(e){function t(H,k){if(e){var V=H.deletions;V===null?(H.deletions=[k],H.flags|=16):V.push(k)}}function n(H,k){if(!e)return null;for(;k!==null;)t(H,k),k=k.sibling;return null}function a(H){for(var k=new Map;H!==null;)H.key!==null?k.set(H.key,H):k.set(H.index,H),H=H.sibling;return k}function i(H,k){return H=bn(H,k),H.index=0,H.sibling=null,H}function o(H,k,V){return H.index=V,e?(V=H.alternate,V!==null?(V=V.index,V<k?(H.flags|=67108866,k):V):(H.flags|=67108866,k)):(H.flags|=1048576,k)}function g(H){return e&&H.alternate===null&&(H.flags|=67108866),H}function T(H,k,V,ue){return k===null||k.tag!==6?(k=Dr(V,H.mode,ue),k.return=H,k):(k=i(k,V),k.return=H,k)}function D(H,k,V,ue){var qe=V.type;return qe===S?se(H,k,V.props.children,ue,V.key):k!==null&&(k.elementType===qe||typeof qe=="object"&&qe!==null&&qe.$$typeof===le&&Sa(qe)===k.type)?(k=i(k,V.props),Gs(k,V),k.return=H,k):(k=Yi(V.type,V.key,V.props,null,H.mode,ue),Gs(k,V),k.return=H,k)}function Q(H,k,V,ue){return k===null||k.tag!==4||k.stateNode.containerInfo!==V.containerInfo||k.stateNode.implementation!==V.implementation?(k=Lr(V,H.mode,ue),k.return=H,k):(k=i(k,V.children||[]),k.return=H,k)}function se(H,k,V,ue,qe){return k===null||k.tag!==7?(k=Aa(V,H.mode,ue,qe),k.return=H,k):(k=i(k,V),k.return=H,k)}function fe(H,k,V){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return k=Dr(""+k,H.mode,V),k.return=H,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case y:return V=Yi(k.type,k.key,k.props,null,H.mode,V),Gs(V,k),V.return=H,V;case E:return k=Lr(k,H.mode,V),k.return=H,k;case le:return k=Sa(k),fe(H,k,V)}if(ie(k)||z(k))return k=Aa(k,H.mode,V,null),k.return=H,k;if(typeof k.then=="function")return fe(H,Ki(k),V);if(k.$$typeof===w)return fe(H,Qi(H,k),V);Xi(H,k)}return null}function P(H,k,V,ue){var qe=k!==null?k.key:null;if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return qe!==null?null:T(H,k,""+V,ue);if(typeof V=="object"&&V!==null){switch(V.$$typeof){case y:return V.key===qe?D(H,k,V,ue):null;case E:return V.key===qe?Q(H,k,V,ue):null;case le:return V=Sa(V),P(H,k,V,ue)}if(ie(V)||z(V))return qe!==null?null:se(H,k,V,ue,null);if(typeof V.then=="function")return P(H,k,Ki(V),ue);if(V.$$typeof===w)return P(H,k,Qi(H,V),ue);Xi(H,V)}return null}function X(H,k,V,ue,qe){if(typeof ue=="string"&&ue!==""||typeof ue=="number"||typeof ue=="bigint")return H=H.get(V)||null,T(k,H,""+ue,qe);if(typeof ue=="object"&&ue!==null){switch(ue.$$typeof){case y:return H=H.get(ue.key===null?V:ue.key)||null,D(k,H,ue,qe);case E:return H=H.get(ue.key===null?V:ue.key)||null,Q(k,H,ue,qe);case le:return ue=Sa(ue),X(H,k,V,ue,qe)}if(ie(ue)||z(ue))return H=H.get(V)||null,se(k,H,ue,qe,null);if(typeof ue.then=="function")return X(H,k,V,Ki(ue),qe);if(ue.$$typeof===w)return X(H,k,V,Qi(k,ue),qe);Xi(k,ue)}return null}function _e(H,k,V,ue){for(var qe=null,Be=null,je=k,Re=k=0,Ne=null;je!==null&&Re<V.length;Re++){je.index>Re?(Ne=je,je=null):Ne=je.sibling;var Ue=P(H,je,V[Re],ue);if(Ue===null){je===null&&(je=Ne);break}e&&je&&Ue.alternate===null&&t(H,je),k=o(Ue,k,Re),Be===null?qe=Ue:Be.sibling=Ue,Be=Ue,je=Ne}if(Re===V.length)return n(H,je),ke&&yn(H,Re),qe;if(je===null){for(;Re<V.length;Re++)je=fe(H,V[Re],ue),je!==null&&(k=o(je,k,Re),Be===null?qe=je:Be.sibling=je,Be=je);return ke&&yn(H,Re),qe}for(je=a(je);Re<V.length;Re++)Ne=X(je,H,Re,V[Re],ue),Ne!==null&&(e&&Ne.alternate!==null&&je.delete(Ne.key===null?Re:Ne.key),k=o(Ne,k,Re),Be===null?qe=Ne:Be.sibling=Ne,Be=Ne);return e&&je.forEach(function(la){return t(H,la)}),ke&&yn(H,Re),qe}function Je(H,k,V,ue){if(V==null)throw Error(r(151));for(var qe=null,Be=null,je=k,Re=k=0,Ne=null,Ue=V.next();je!==null&&!Ue.done;Re++,Ue=V.next()){je.index>Re?(Ne=je,je=null):Ne=je.sibling;var la=P(H,je,Ue.value,ue);if(la===null){je===null&&(je=Ne);break}e&&je&&la.alternate===null&&t(H,je),k=o(la,k,Re),Be===null?qe=la:Be.sibling=la,Be=la,je=Ne}if(Ue.done)return n(H,je),ke&&yn(H,Re),qe;if(je===null){for(;!Ue.done;Re++,Ue=V.next())Ue=fe(H,Ue.value,ue),Ue!==null&&(k=o(Ue,k,Re),Be===null?qe=Ue:Be.sibling=Ue,Be=Ue);return ke&&yn(H,Re),qe}for(je=a(je);!Ue.done;Re++,Ue=V.next())Ue=X(je,H,Re,Ue.value,ue),Ue!==null&&(e&&Ue.alternate!==null&&je.delete(Ue.key===null?Re:Ue.key),k=o(Ue,k,Re),Be===null?qe=Ue:Be.sibling=Ue,Be=Ue);return e&&je.forEach(function(oA){return t(H,oA)}),ke&&yn(H,Re),qe}function Ze(H,k,V,ue){if(typeof V=="object"&&V!==null&&V.type===S&&V.key===null&&(V=V.props.children),typeof V=="object"&&V!==null){switch(V.$$typeof){case y:e:{for(var qe=V.key;k!==null;){if(k.key===qe){if(qe=V.type,qe===S){if(k.tag===7){n(H,k.sibling),ue=i(k,V.props.children),ue.return=H,H=ue;break e}}else if(k.elementType===qe||typeof qe=="object"&&qe!==null&&qe.$$typeof===le&&Sa(qe)===k.type){n(H,k.sibling),ue=i(k,V.props),Gs(ue,V),ue.return=H,H=ue;break e}n(H,k);break}else t(H,k);k=k.sibling}V.type===S?(ue=Aa(V.props.children,H.mode,ue,V.key),ue.return=H,H=ue):(ue=Yi(V.type,V.key,V.props,null,H.mode,ue),Gs(ue,V),ue.return=H,H=ue)}return g(H);case E:e:{for(qe=V.key;k!==null;){if(k.key===qe)if(k.tag===4&&k.stateNode.containerInfo===V.containerInfo&&k.stateNode.implementation===V.implementation){n(H,k.sibling),ue=i(k,V.children||[]),ue.return=H,H=ue;break e}else{n(H,k);break}else t(H,k);k=k.sibling}ue=Lr(V,H.mode,ue),ue.return=H,H=ue}return g(H);case le:return V=Sa(V),Ze(H,k,V,ue)}if(ie(V))return _e(H,k,V,ue);if(z(V)){if(qe=z(V),typeof qe!="function")throw Error(r(150));return V=qe.call(V),Je(H,k,V,ue)}if(typeof V.then=="function")return Ze(H,k,Ki(V),ue);if(V.$$typeof===w)return Ze(H,k,Qi(H,V),ue);Xi(H,V)}return typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint"?(V=""+V,k!==null&&k.tag===6?(n(H,k.sibling),ue=i(k,V),ue.return=H,H=ue):(n(H,k),ue=Dr(V,H.mode,ue),ue.return=H,H=ue),g(H)):n(H,k)}return function(H,k,V,ue){try{Hs=0;var qe=Ze(H,k,V,ue);return es=null,qe}catch(je){if(je===Wa||je===Pi)throw je;var Be=Lt(29,je,null,H.mode);return Be.lanes=ue,Be.return=H,Be}finally{}}}var Ea=af(!0),sf=af(!1),Yn=!1;function Pr(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ir(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Fn(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Vn(e,t,n){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(He&2)!==0){var i=a.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),a.pending=t,t=Gi(e),Hc(e,null,n),t}return Hi(e,a,t,n),Gi(e)}function Ys(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,Io(e,n)}}function Kr(e,t){var n=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var i=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var g={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};o===null?i=o=g:o=o.next=g,n=n.next}while(n!==null);o===null?i=o=t:o=o.next=t}else i=o=t;n={baseState:a.baseState,firstBaseUpdate:i,lastBaseUpdate:o,shared:a.shared,callbacks:a.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Xr=!1;function Fs(){if(Xr){var e=$a;if(e!==null)throw e}}function Vs(e,t,n,a){Xr=!1;var i=e.updateQueue;Yn=!1;var o=i.firstBaseUpdate,g=i.lastBaseUpdate,T=i.shared.pending;if(T!==null){i.shared.pending=null;var D=T,Q=D.next;D.next=null,g===null?o=Q:g.next=Q,g=D;var se=e.alternate;se!==null&&(se=se.updateQueue,T=se.lastBaseUpdate,T!==g&&(T===null?se.firstBaseUpdate=Q:T.next=Q,se.lastBaseUpdate=D))}if(o!==null){var fe=i.baseState;g=0,se=Q=D=null,T=o;do{var P=T.lane&-536870913,X=P!==T.lane;if(X?(Le&P)===P:(a&P)===P){P!==0&&P===Xa&&(Xr=!0),se!==null&&(se=se.next={lane:0,tag:T.tag,payload:T.payload,callback:null,next:null});e:{var _e=e,Je=T;P=t;var Ze=n;switch(Je.tag){case 1:if(_e=Je.payload,typeof _e=="function"){fe=_e.call(Ze,fe,P);break e}fe=_e;break e;case 3:_e.flags=_e.flags&-65537|128;case 0:if(_e=Je.payload,P=typeof _e=="function"?_e.call(Ze,fe,P):_e,P==null)break e;fe=A({},fe,P);break e;case 2:Yn=!0}}P=T.callback,P!==null&&(e.flags|=64,X&&(e.flags|=8192),X=i.callbacks,X===null?i.callbacks=[P]:X.push(P))}else X={lane:P,tag:T.tag,payload:T.payload,callback:T.callback,next:null},se===null?(Q=se=X,D=fe):se=se.next=X,g|=P;if(T=T.next,T===null){if(T=i.shared.pending,T===null)break;X=T,T=X.next,X.next=null,i.lastBaseUpdate=X,i.shared.pending=null}}while(!0);se===null&&(D=fe),i.baseState=D,i.firstBaseUpdate=Q,i.lastBaseUpdate=se,o===null&&(i.shared.lanes=0),Kn|=g,e.lanes=g,e.memoizedState=fe}}function lf(e,t){if(typeof e!="function")throw Error(r(191,e));e.call(t)}function rf(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)lf(n[e],t)}var ts=q(null),$i=q(0);function uf(e,t){e=On,ne($i,e),ne(ts,t),On=e|t.baseLanes}function $r(){ne($i,On),ne(ts,ts.current)}function Wr(){On=$i.current,R(ts),R($i)}var Nt=q(null),$t=null;function Qn(e){var t=e.alternate;ne(lt,lt.current&1),ne(Nt,e),$t===null&&(t===null||ts.current!==null||t.memoizedState!==null)&&($t=e)}function eu(e){ne(lt,lt.current),ne(Nt,e),$t===null&&($t=e)}function of(e){e.tag===22?(ne(lt,lt.current),ne(Nt,e),$t===null&&($t=e)):Zn()}function Zn(){ne(lt,lt.current),ne(Nt,Nt.current)}function kt(e){R(Nt),$t===e&&($t=null),R(lt)}var lt=q(0);function Wi(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||lo(n)||ro(n)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Sn=0,Oe=null,Ve=null,ot=null,el=!1,ns=!1,Ta=!1,tl=0,Qs=0,as=null,Wg=0;function st(){throw Error(r(321))}function tu(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Dt(e[n],t[n]))return!1;return!0}function nu(e,t,n,a,i,o){return Sn=o,Oe=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Y.H=e===null||e.memoizedState===null?Qf:vu,Ta=!1,o=n(a,i),Ta=!1,ns&&(o=ff(t,n,a,i)),cf(e),o}function cf(e){Y.H=Is;var t=Ve!==null&&Ve.next!==null;if(Sn=0,ot=Ve=Oe=null,el=!1,Qs=0,as=null,t)throw Error(r(300));e===null||ct||(e=e.dependencies,e!==null&&Vi(e)&&(ct=!0))}function ff(e,t,n,a){Oe=e;var i=0;do{if(ns&&(as=null),Qs=0,ns=!1,25<=i)throw Error(r(301));if(i+=1,ot=Ve=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}Y.H=Zf,o=t(n,a)}while(ns);return o}function ev(){var e=Y.H,t=e.useState()[0];return t=typeof t.then=="function"?Zs(t):t,e=e.useState()[0],(Ve!==null?Ve.memoizedState:null)!==e&&(Oe.flags|=1024),t}function au(){var e=tl!==0;return tl=0,e}function su(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function iu(e){if(el){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}el=!1}Sn=0,ot=Ve=Oe=null,ns=!1,Qs=tl=0,as=null}function jt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ot===null?Oe.memoizedState=ot=e:ot=ot.next=e,ot}function rt(){if(Ve===null){var e=Oe.alternate;e=e!==null?e.memoizedState:null}else e=Ve.next;var t=ot===null?Oe.memoizedState:ot.next;if(t!==null)ot=t,Ve=e;else{if(e===null)throw Oe.alternate===null?Error(r(467)):Error(r(310));Ve=e,e={memoizedState:Ve.memoizedState,baseState:Ve.baseState,baseQueue:Ve.baseQueue,queue:Ve.queue,next:null},ot===null?Oe.memoizedState=ot=e:ot=ot.next=e}return ot}function nl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Zs(e){var t=Qs;return Qs+=1,as===null&&(as=[]),e=ef(as,e,t),t=Oe,(ot===null?t.memoizedState:ot.next)===null&&(t=t.alternate,Y.H=t===null||t.memoizedState===null?Qf:vu),e}function al(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Zs(e);if(e.$$typeof===w)return At(e)}throw Error(r(438,String(e)))}function lu(e){var t=null,n=Oe.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var a=Oe.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(i){return i.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=nl(),Oe.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),a=0;a<e;a++)n[a]=ce;return t.index++,n}function xn(e,t){return typeof t=="function"?t(e):t}function sl(e){var t=rt();return ru(t,Ve,e)}function ru(e,t,n){var a=e.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=n;var i=e.baseQueue,o=a.pending;if(o!==null){if(i!==null){var g=i.next;i.next=o.next,o.next=g}t.baseQueue=i=o,a.pending=null}if(o=e.baseState,i===null)e.memoizedState=o;else{t=i.next;var T=g=null,D=null,Q=t,se=!1;do{var fe=Q.lane&-536870913;if(fe!==Q.lane?(Le&fe)===fe:(Sn&fe)===fe){var P=Q.revertLane;if(P===0)D!==null&&(D=D.next={lane:0,revertLane:0,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null}),fe===Xa&&(se=!0);else if((Sn&P)===P){Q=Q.next,P===Xa&&(se=!0);continue}else fe={lane:0,revertLane:Q.revertLane,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},D===null?(T=D=fe,g=o):D=D.next=fe,Oe.lanes|=P,Kn|=P;fe=Q.action,Ta&&n(o,fe),o=Q.hasEagerState?Q.eagerState:n(o,fe)}else P={lane:fe,revertLane:Q.revertLane,gesture:Q.gesture,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},D===null?(T=D=P,g=o):D=D.next=P,Oe.lanes|=fe,Kn|=fe;Q=Q.next}while(Q!==null&&Q!==t);if(D===null?g=o:D.next=T,!Dt(o,e.memoizedState)&&(ct=!0,se&&(n=$a,n!==null)))throw n;e.memoizedState=o,e.baseState=g,e.baseQueue=D,a.lastRenderedState=o}return i===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function uu(e){var t=rt(),n=t.queue;if(n===null)throw Error(r(311));n.lastRenderedReducer=e;var a=n.dispatch,i=n.pending,o=t.memoizedState;if(i!==null){n.pending=null;var g=i=i.next;do o=e(o,g.action),g=g.next;while(g!==i);Dt(o,t.memoizedState)||(ct=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,a]}function df(e,t,n){var a=Oe,i=rt(),o=ke;if(o){if(n===void 0)throw Error(r(407));n=n()}else n=t();var g=!Dt((Ve||i).memoizedState,n);if(g&&(i.memoizedState=n,ct=!0),i=i.queue,fu(hf.bind(null,a,i,e),[e]),i.getSnapshot!==t||g||ot!==null&&ot.memoizedState.tag&1){if(a.flags|=2048,ss(9,{destroy:void 0},pf.bind(null,a,i,n,t),null),Ie===null)throw Error(r(349));o||(Sn&127)!==0||mf(a,t,n)}return n}function mf(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Oe.updateQueue,t===null?(t=nl(),Oe.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function pf(e,t,n,a){t.value=n,t.getSnapshot=a,gf(t)&&vf(e)}function hf(e,t,n){return n(function(){gf(t)&&vf(e)})}function gf(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Dt(e,n)}catch{return!0}}function vf(e){var t=va(e,2);t!==null&&zt(t,e,2)}function ou(e){var t=jt();if(typeof e=="function"){var n=e;if(e=n(),Ta){Yt(!0);try{n()}finally{Yt(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:xn,lastRenderedState:e},t}function Af(e,t,n,a){return e.baseState=n,ru(e,Ve,typeof a=="function"?a:xn)}function tv(e,t,n,a,i){if(rl(e))throw Error(r(485));if(e=t.action,e!==null){var o={payload:i,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(g){o.listeners.push(g)}};Y.T!==null?n(!0):o.isTransition=!1,a(o),n=t.pending,n===null?(o.next=t.pending=o,bf(t,o)):(o.next=n.next,t.pending=n.next=o)}}function bf(e,t){var n=t.action,a=t.payload,i=e.state;if(t.isTransition){var o=Y.T,g={};Y.T=g;try{var T=n(i,a),D=Y.S;D!==null&&D(g,T),yf(e,t,T)}catch(Q){cu(e,t,Q)}finally{o!==null&&g.types!==null&&(o.types=g.types),Y.T=o}}else try{o=n(i,a),yf(e,t,o)}catch(Q){cu(e,t,Q)}}function yf(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(a){_f(e,t,a)},function(a){return cu(e,t,a)}):_f(e,t,n)}function _f(e,t,n){t.status="fulfilled",t.value=n,jf(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,bf(e,n)))}function cu(e,t,n){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=n,jf(t),t=t.next;while(t!==a)}e.action=null}function jf(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Sf(e,t){return t}function xf(e,t){if(ke){var n=Ie.formState;if(n!==null){e:{var a=Oe;if(ke){if(Xe){t:{for(var i=Xe,o=Xt;i.nodeType!==8;){if(!o){i=null;break t}if(i=Wt(i.nextSibling),i===null){i=null;break t}}o=i.data,i=o==="F!"||o==="F"?i:null}if(i){Xe=Wt(i.nextSibling),a=i.data==="F!";break e}}Hn(a)}a=!1}a&&(t=n[0])}}return n=jt(),n.memoizedState=n.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Sf,lastRenderedState:t},n.queue=a,n=Yf.bind(null,Oe,a),a.dispatch=n,a=ou(!1),o=gu.bind(null,Oe,!1,a.queue),a=jt(),i={state:t,dispatch:null,action:e,pending:null},a.queue=i,n=tv.bind(null,Oe,i,o,n),i.dispatch=n,a.memoizedState=e,[t,n,!1]}function Ef(e){var t=rt();return Tf(t,Ve,e)}function Tf(e,t,n){if(t=ru(e,t,Sf)[0],e=sl(xn)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=Zs(t)}catch(g){throw g===Wa?Pi:g}else a=t;t=rt();var i=t.queue,o=i.dispatch;return n!==t.memoizedState&&(Oe.flags|=2048,ss(9,{destroy:void 0},nv.bind(null,i,n),null)),[a,o,e]}function nv(e,t){e.action=t}function qf(e){var t=rt(),n=Ve;if(n!==null)return Tf(t,n,e);rt(),t=t.memoizedState,n=rt();var a=n.queue.dispatch;return n.memoizedState=e,[t,a,!1]}function ss(e,t,n,a){return e={tag:e,create:n,deps:a,inst:t,next:null},t=Oe.updateQueue,t===null&&(t=nl(),Oe.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(a=n.next,n.next=e,e.next=a,t.lastEffect=e),e}function Cf(){return rt().memoizedState}function il(e,t,n,a){var i=jt();Oe.flags|=e,i.memoizedState=ss(1|t,{destroy:void 0},n,a===void 0?null:a)}function ll(e,t,n,a){var i=rt();a=a===void 0?null:a;var o=i.memoizedState.inst;Ve!==null&&a!==null&&tu(a,Ve.memoizedState.deps)?i.memoizedState=ss(t,o,n,a):(Oe.flags|=e,i.memoizedState=ss(1|t,o,n,a))}function Jf(e,t){il(8390656,8,e,t)}function fu(e,t){ll(2048,8,e,t)}function av(e){Oe.flags|=4;var t=Oe.updateQueue;if(t===null)t=nl(),Oe.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function wf(e){var t=rt().memoizedState;return av({ref:t,nextImpl:e}),function(){if((He&2)!==0)throw Error(r(440));return t.impl.apply(void 0,arguments)}}function Of(e,t){return ll(4,2,e,t)}function Rf(e,t){return ll(4,4,e,t)}function Mf(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function zf(e,t,n){n=n!=null?n.concat([e]):null,ll(4,4,Mf.bind(null,t,e),n)}function du(){}function Df(e,t){var n=rt();t=t===void 0?null:t;var a=n.memoizedState;return t!==null&&tu(t,a[1])?a[0]:(n.memoizedState=[e,t],e)}function Lf(e,t){var n=rt();t=t===void 0?null:t;var a=n.memoizedState;if(t!==null&&tu(t,a[1]))return a[0];if(a=e(),Ta){Yt(!0);try{e()}finally{Yt(!1)}}return n.memoizedState=[a,t],a}function mu(e,t,n){return n===void 0||(Sn&1073741824)!==0&&(Le&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=Nd(),Oe.lanes|=e,Kn|=e,n)}function Nf(e,t,n,a){return Dt(n,t)?n:ts.current!==null?(e=mu(e,n,a),Dt(e,t)||(ct=!0),e):(Sn&42)===0||(Sn&1073741824)!==0&&(Le&261930)===0?(ct=!0,e.memoizedState=n):(e=Nd(),Oe.lanes|=e,Kn|=e,t)}function kf(e,t,n,a,i){var o=G.p;G.p=o!==0&&8>o?o:8;var g=Y.T,T={};Y.T=T,gu(e,!1,t,n);try{var D=i(),Q=Y.S;if(Q!==null&&Q(T,D),D!==null&&typeof D=="object"&&typeof D.then=="function"){var se=$g(D,a);Ps(e,t,se,Ht(e))}else Ps(e,t,a,Ht(e))}catch(fe){Ps(e,t,{then:function(){},status:"rejected",reason:fe},Ht())}finally{G.p=o,g!==null&&T.types!==null&&(g.types=T.types),Y.T=g}}function sv(){}function pu(e,t,n,a){if(e.tag!==5)throw Error(r(476));var i=Bf(e).queue;kf(e,i,t,me,n===null?sv:function(){return Uf(e),n(a)})}function Bf(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:me,baseState:me,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:xn,lastRenderedState:me},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:xn,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Uf(e){var t=Bf(e);t.next===null&&(t=e.alternate.memoizedState),Ps(e,t.next.queue,{},Ht())}function hu(){return At(fi)}function Hf(){return rt().memoizedState}function Gf(){return rt().memoizedState}function iv(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Ht();e=Fn(n);var a=Vn(t,e,n);a!==null&&(zt(a,t,n),Ys(a,t,n)),t={cache:Fr()},e.payload=t;return}t=t.return}}function lv(e,t,n){var a=Ht();n={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},rl(e)?Ff(t,n):(n=Mr(e,t,n,a),n!==null&&(zt(n,e,a),Vf(n,t,a)))}function Yf(e,t,n){var a=Ht();Ps(e,t,n,a)}function Ps(e,t,n,a){var i={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(rl(e))Ff(t,i);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var g=t.lastRenderedState,T=o(g,n);if(i.hasEagerState=!0,i.eagerState=T,Dt(T,g))return Hi(e,t,i,0),Ie===null&&Ui(),!1}catch{}finally{}if(n=Mr(e,t,i,a),n!==null)return zt(n,e,a),Vf(n,t,a),!0}return!1}function gu(e,t,n,a){if(a={lane:2,revertLane:Pu(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},rl(e)){if(t)throw Error(r(479))}else t=Mr(e,n,a,2),t!==null&&zt(t,e,2)}function rl(e){var t=e.alternate;return e===Oe||t!==null&&t===Oe}function Ff(e,t){ns=el=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Vf(e,t,n){if((n&4194048)!==0){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,Io(e,n)}}var Is={readContext:At,use:al,useCallback:st,useContext:st,useEffect:st,useImperativeHandle:st,useLayoutEffect:st,useInsertionEffect:st,useMemo:st,useReducer:st,useRef:st,useState:st,useDebugValue:st,useDeferredValue:st,useTransition:st,useSyncExternalStore:st,useId:st,useHostTransitionStatus:st,useFormState:st,useActionState:st,useOptimistic:st,useMemoCache:st,useCacheRefresh:st};Is.useEffectEvent=st;var Qf={readContext:At,use:al,useCallback:function(e,t){return jt().memoizedState=[e,t===void 0?null:t],e},useContext:At,useEffect:Jf,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,il(4194308,4,Mf.bind(null,t,e),n)},useLayoutEffect:function(e,t){return il(4194308,4,e,t)},useInsertionEffect:function(e,t){il(4,2,e,t)},useMemo:function(e,t){var n=jt();t=t===void 0?null:t;var a=e();if(Ta){Yt(!0);try{e()}finally{Yt(!1)}}return n.memoizedState=[a,t],a},useReducer:function(e,t,n){var a=jt();if(n!==void 0){var i=n(t);if(Ta){Yt(!0);try{n(t)}finally{Yt(!1)}}}else i=t;return a.memoizedState=a.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},a.queue=e,e=e.dispatch=lv.bind(null,Oe,e),[a.memoizedState,e]},useRef:function(e){var t=jt();return e={current:e},t.memoizedState=e},useState:function(e){e=ou(e);var t=e.queue,n=Yf.bind(null,Oe,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:du,useDeferredValue:function(e,t){var n=jt();return mu(n,e,t)},useTransition:function(){var e=ou(!1);return e=kf.bind(null,Oe,e.queue,!0,!1),jt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var a=Oe,i=jt();if(ke){if(n===void 0)throw Error(r(407));n=n()}else{if(n=t(),Ie===null)throw Error(r(349));(Le&127)!==0||mf(a,t,n)}i.memoizedState=n;var o={value:n,getSnapshot:t};return i.queue=o,Jf(hf.bind(null,a,o,e),[e]),a.flags|=2048,ss(9,{destroy:void 0},pf.bind(null,a,o,n,t),null),n},useId:function(){var e=jt(),t=Ie.identifierPrefix;if(ke){var n=cn,a=on;n=(a&~(1<<32-nt(a)-1)).toString(32)+n,t="_"+t+"R_"+n,n=tl++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=Wg++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:hu,useFormState:xf,useActionState:xf,useOptimistic:function(e){var t=jt();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=gu.bind(null,Oe,!0,n),n.dispatch=t,[e,t]},useMemoCache:lu,useCacheRefresh:function(){return jt().memoizedState=iv.bind(null,Oe)},useEffectEvent:function(e){var t=jt(),n={impl:e};return t.memoizedState=n,function(){if((He&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}},vu={readContext:At,use:al,useCallback:Df,useContext:At,useEffect:fu,useImperativeHandle:zf,useInsertionEffect:Of,useLayoutEffect:Rf,useMemo:Lf,useReducer:sl,useRef:Cf,useState:function(){return sl(xn)},useDebugValue:du,useDeferredValue:function(e,t){var n=rt();return Nf(n,Ve.memoizedState,e,t)},useTransition:function(){var e=sl(xn)[0],t=rt().memoizedState;return[typeof e=="boolean"?e:Zs(e),t]},useSyncExternalStore:df,useId:Hf,useHostTransitionStatus:hu,useFormState:Ef,useActionState:Ef,useOptimistic:function(e,t){var n=rt();return Af(n,Ve,e,t)},useMemoCache:lu,useCacheRefresh:Gf};vu.useEffectEvent=wf;var Zf={readContext:At,use:al,useCallback:Df,useContext:At,useEffect:fu,useImperativeHandle:zf,useInsertionEffect:Of,useLayoutEffect:Rf,useMemo:Lf,useReducer:uu,useRef:Cf,useState:function(){return uu(xn)},useDebugValue:du,useDeferredValue:function(e,t){var n=rt();return Ve===null?mu(n,e,t):Nf(n,Ve.memoizedState,e,t)},useTransition:function(){var e=uu(xn)[0],t=rt().memoizedState;return[typeof e=="boolean"?e:Zs(e),t]},useSyncExternalStore:df,useId:Hf,useHostTransitionStatus:hu,useFormState:qf,useActionState:qf,useOptimistic:function(e,t){var n=rt();return Ve!==null?Af(n,Ve,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:lu,useCacheRefresh:Gf};Zf.useEffectEvent=wf;function Au(e,t,n,a){t=e.memoizedState,n=n(a,t),n=n==null?t:A({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var bu={enqueueSetState:function(e,t,n){e=e._reactInternals;var a=Ht(),i=Fn(a);i.payload=t,n!=null&&(i.callback=n),t=Vn(e,i,a),t!==null&&(zt(t,e,a),Ys(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var a=Ht(),i=Fn(a);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=Vn(e,i,a),t!==null&&(zt(t,e,a),Ys(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Ht(),a=Fn(n);a.tag=2,t!=null&&(a.callback=t),t=Vn(e,a,n),t!==null&&(zt(t,e,n),Ys(t,e,n))}};function Pf(e,t,n,a,i,o,g){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,o,g):t.prototype&&t.prototype.isPureReactComponent?!Ds(n,a)||!Ds(i,o):!0}function If(e,t,n,a){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,a),t.state!==e&&bu.enqueueReplaceState(t,t.state,null)}function qa(e,t){var n=t;if("ref"in t){n={};for(var a in t)a!=="ref"&&(n[a]=t[a])}if(e=e.defaultProps){n===t&&(n=A({},n));for(var i in e)n[i]===void 0&&(n[i]=e[i])}return n}function Kf(e){Bi(e)}function Xf(e){console.error(e)}function $f(e){Bi(e)}function ul(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function Wf(e,t,n){try{var a=e.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function yu(e,t,n){return n=Fn(n),n.tag=3,n.payload={element:null},n.callback=function(){ul(e,t)},n}function ed(e){return e=Fn(e),e.tag=3,e}function td(e,t,n,a){var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var o=a.value;e.payload=function(){return i(o)},e.callback=function(){Wf(t,n,a)}}var g=n.stateNode;g!==null&&typeof g.componentDidCatch=="function"&&(e.callback=function(){Wf(t,n,a),typeof i!="function"&&(Xn===null?Xn=new Set([this]):Xn.add(this));var T=a.stack;this.componentDidCatch(a.value,{componentStack:T!==null?T:""})})}function rv(e,t,n,a,i){if(n.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=n.alternate,t!==null&&Ka(t,n,i,!0),n=Nt.current,n!==null){switch(n.tag){case 31:case 13:return $t===null?yl():n.alternate===null&&it===0&&(it=3),n.flags&=-257,n.flags|=65536,n.lanes=i,a===Ii?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([a]):t.add(a),Vu(e,a,i)),!1;case 22:return n.flags|=65536,a===Ii?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([a]):n.add(a)),Vu(e,a,i)),!1}throw Error(r(435,n.tag))}return Vu(e,a,i),yl(),!1}if(ke)return t=Nt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=i,a!==Br&&(e=Error(r(422),{cause:a}),ks(Pt(e,n)))):(a!==Br&&(t=Error(r(423),{cause:a}),ks(Pt(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,a=Pt(a,n),i=yu(e.stateNode,a,i),Kr(e,i),it!==4&&(it=2)),!1;var o=Error(r(520),{cause:a});if(o=Pt(o,n),ai===null?ai=[o]:ai.push(o),it!==4&&(it=2),t===null)return!0;a=Pt(a,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=yu(n.stateNode,a,e),Kr(n,e),!1;case 1:if(t=n.type,o=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||o!==null&&typeof o.componentDidCatch=="function"&&(Xn===null||!Xn.has(o))))return n.flags|=65536,i&=-i,n.lanes|=i,i=ed(i),td(i,e,n,a),Kr(n,i),!1}n=n.return}while(n!==null);return!1}var _u=Error(r(461)),ct=!1;function bt(e,t,n,a){t.child=e===null?sf(t,null,n,a):Ea(t,e.child,n,a)}function nd(e,t,n,a,i){n=n.render;var o=t.ref;if("ref"in a){var g={};for(var T in a)T!=="ref"&&(g[T]=a[T])}else g=a;return _a(t),a=nu(e,t,n,g,o,i),T=au(),e!==null&&!ct?(su(e,t,i),En(e,t,i)):(ke&&T&&Nr(t),t.flags|=1,bt(e,t,a,i),t.child)}function ad(e,t,n,a,i){if(e===null){var o=n.type;return typeof o=="function"&&!zr(o)&&o.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=o,sd(e,t,o,a,i)):(e=Yi(n.type,null,a,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,!Ju(e,i)){var g=o.memoizedProps;if(n=n.compare,n=n!==null?n:Ds,n(g,a)&&e.ref===t.ref)return En(e,t,i)}return t.flags|=1,e=bn(o,a),e.ref=t.ref,e.return=t,t.child=e}function sd(e,t,n,a,i){if(e!==null){var o=e.memoizedProps;if(Ds(o,a)&&e.ref===t.ref)if(ct=!1,t.pendingProps=a=o,Ju(e,i))(e.flags&131072)!==0&&(ct=!0);else return t.lanes=e.lanes,En(e,t,i)}return ju(e,t,n,a,i)}function id(e,t,n,a){var i=a.children,o=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((t.flags&128)!==0){if(o=o!==null?o.baseLanes|n:n,e!==null){for(a=t.child=e.child,i=0;a!==null;)i=i|a.lanes|a.childLanes,a=a.sibling;a=i&~o}else a=0,t.child=null;return ld(e,t,o,n,a)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Zi(t,o!==null?o.cachePool:null),o!==null?uf(t,o):$r(),of(t);else return a=t.lanes=536870912,ld(e,t,o!==null?o.baseLanes|n:n,n,a)}else o!==null?(Zi(t,o.cachePool),uf(t,o),Zn(),t.memoizedState=null):(e!==null&&Zi(t,null),$r(),Zn());return bt(e,t,i,n),t.child}function Ks(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function ld(e,t,n,a,i){var o=Qr();return o=o===null?null:{parent:ut._currentValue,pool:o},t.memoizedState={baseLanes:n,cachePool:o},e!==null&&Zi(t,null),$r(),of(t),e!==null&&Ka(e,t,a,!0),t.childLanes=i,null}function ol(e,t){return t=fl({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function rd(e,t,n){return Ea(t,e.child,null,n),e=ol(t,t.pendingProps),e.flags|=2,kt(t),t.memoizedState=null,e}function uv(e,t,n){var a=t.pendingProps,i=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(ke){if(a.mode==="hidden")return e=ol(t,a),t.lanes=536870912,Ks(null,e);if(eu(t),(e=Xe)?(e=bm(e,Xt),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Bn!==null?{id:on,overflow:cn}:null,retryLane:536870912,hydrationErrors:null},n=Yc(e),n.return=t,t.child=n,vt=t,Xe=null)):e=null,e===null)throw Hn(t);return t.lanes=536870912,null}return ol(t,a)}var o=e.memoizedState;if(o!==null){var g=o.dehydrated;if(eu(t),i)if(t.flags&256)t.flags&=-257,t=rd(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(r(558));else if(ct||Ka(e,t,n,!1),i=(n&e.childLanes)!==0,ct||i){if(a=Ie,a!==null&&(g=Ko(a,n),g!==0&&g!==o.retryLane))throw o.retryLane=g,va(e,g),zt(a,e,g),_u;yl(),t=rd(e,t,n)}else e=o.treeContext,Xe=Wt(g.nextSibling),vt=t,ke=!0,Un=null,Xt=!1,e!==null&&Qc(t,e),t=ol(t,a),t.flags|=4096;return t}return e=bn(e.child,{mode:a.mode,children:a.children}),e.ref=t.ref,t.child=e,e.return=t,e}function cl(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(r(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function ju(e,t,n,a,i){return _a(t),n=nu(e,t,n,a,void 0,i),a=au(),e!==null&&!ct?(su(e,t,i),En(e,t,i)):(ke&&a&&Nr(t),t.flags|=1,bt(e,t,n,i),t.child)}function ud(e,t,n,a,i,o){return _a(t),t.updateQueue=null,n=ff(t,a,n,i),cf(e),a=au(),e!==null&&!ct?(su(e,t,o),En(e,t,o)):(ke&&a&&Nr(t),t.flags|=1,bt(e,t,n,o),t.child)}function od(e,t,n,a,i){if(_a(t),t.stateNode===null){var o=Qa,g=n.contextType;typeof g=="object"&&g!==null&&(o=At(g)),o=new n(a,o),t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,o.updater=bu,t.stateNode=o,o._reactInternals=t,o=t.stateNode,o.props=a,o.state=t.memoizedState,o.refs={},Pr(t),g=n.contextType,o.context=typeof g=="object"&&g!==null?At(g):Qa,o.state=t.memoizedState,g=n.getDerivedStateFromProps,typeof g=="function"&&(Au(t,n,g,a),o.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(g=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),g!==o.state&&bu.enqueueReplaceState(o,o.state,null),Vs(t,a,o,i),Fs(),o.state=t.memoizedState),typeof o.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(e===null){o=t.stateNode;var T=t.memoizedProps,D=qa(n,T);o.props=D;var Q=o.context,se=n.contextType;g=Qa,typeof se=="object"&&se!==null&&(g=At(se));var fe=n.getDerivedStateFromProps;se=typeof fe=="function"||typeof o.getSnapshotBeforeUpdate=="function",T=t.pendingProps!==T,se||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(T||Q!==g)&&If(t,o,a,g),Yn=!1;var P=t.memoizedState;o.state=P,Vs(t,a,o,i),Fs(),Q=t.memoizedState,T||P!==Q||Yn?(typeof fe=="function"&&(Au(t,n,fe,a),Q=t.memoizedState),(D=Yn||Pf(t,n,D,a,P,Q,g))?(se||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(t.flags|=4194308)):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=Q),o.props=a,o.state=Q,o.context=g,a=D):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{o=t.stateNode,Ir(e,t),g=t.memoizedProps,se=qa(n,g),o.props=se,fe=t.pendingProps,P=o.context,Q=n.contextType,D=Qa,typeof Q=="object"&&Q!==null&&(D=At(Q)),T=n.getDerivedStateFromProps,(Q=typeof T=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(g!==fe||P!==D)&&If(t,o,a,D),Yn=!1,P=t.memoizedState,o.state=P,Vs(t,a,o,i),Fs();var X=t.memoizedState;g!==fe||P!==X||Yn||e!==null&&e.dependencies!==null&&Vi(e.dependencies)?(typeof T=="function"&&(Au(t,n,T,a),X=t.memoizedState),(se=Yn||Pf(t,n,se,a,P,X,D)||e!==null&&e.dependencies!==null&&Vi(e.dependencies))?(Q||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(a,X,D),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(a,X,D)),typeof o.componentDidUpdate=="function"&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof o.componentDidUpdate!="function"||g===e.memoizedProps&&P===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||g===e.memoizedProps&&P===e.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=X),o.props=a,o.state=X,o.context=D,a=se):(typeof o.componentDidUpdate!="function"||g===e.memoizedProps&&P===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||g===e.memoizedProps&&P===e.memoizedState||(t.flags|=1024),a=!1)}return o=a,cl(e,t),a=(t.flags&128)!==0,o||a?(o=t.stateNode,n=a&&typeof n.getDerivedStateFromError!="function"?null:o.render(),t.flags|=1,e!==null&&a?(t.child=Ea(t,e.child,null,i),t.child=Ea(t,null,n,i)):bt(e,t,n,i),t.memoizedState=o.state,e=t.child):e=En(e,t,i),e}function cd(e,t,n,a){return ba(),t.flags|=256,bt(e,t,n,a),t.child}var Su={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function xu(e){return{baseLanes:e,cachePool:$c()}}function Eu(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=Ut),e}function fd(e,t,n){var a=t.pendingProps,i=!1,o=(t.flags&128)!==0,g;if((g=o)||(g=e!==null&&e.memoizedState===null?!1:(lt.current&2)!==0),g&&(i=!0,t.flags&=-129),g=(t.flags&32)!==0,t.flags&=-33,e===null){if(ke){if(i?Qn(t):Zn(),(e=Xe)?(e=bm(e,Xt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Bn!==null?{id:on,overflow:cn}:null,retryLane:536870912,hydrationErrors:null},n=Yc(e),n.return=t,t.child=n,vt=t,Xe=null)):e=null,e===null)throw Hn(t);return ro(e)?t.lanes=32:t.lanes=536870912,null}var T=a.children;return a=a.fallback,i?(Zn(),i=t.mode,T=fl({mode:"hidden",children:T},i),a=Aa(a,i,n,null),T.return=t,a.return=t,T.sibling=a,t.child=T,a=t.child,a.memoizedState=xu(n),a.childLanes=Eu(e,g,n),t.memoizedState=Su,Ks(null,a)):(Qn(t),Tu(t,T))}var D=e.memoizedState;if(D!==null&&(T=D.dehydrated,T!==null)){if(o)t.flags&256?(Qn(t),t.flags&=-257,t=qu(e,t,n)):t.memoizedState!==null?(Zn(),t.child=e.child,t.flags|=128,t=null):(Zn(),T=a.fallback,i=t.mode,a=fl({mode:"visible",children:a.children},i),T=Aa(T,i,n,null),T.flags|=2,a.return=t,T.return=t,a.sibling=T,t.child=a,Ea(t,e.child,null,n),a=t.child,a.memoizedState=xu(n),a.childLanes=Eu(e,g,n),t.memoizedState=Su,t=Ks(null,a));else if(Qn(t),ro(T)){if(g=T.nextSibling&&T.nextSibling.dataset,g)var Q=g.dgst;g=Q,a=Error(r(419)),a.stack="",a.digest=g,ks({value:a,source:null,stack:null}),t=qu(e,t,n)}else if(ct||Ka(e,t,n,!1),g=(n&e.childLanes)!==0,ct||g){if(g=Ie,g!==null&&(a=Ko(g,n),a!==0&&a!==D.retryLane))throw D.retryLane=a,va(e,a),zt(g,e,a),_u;lo(T)||yl(),t=qu(e,t,n)}else lo(T)?(t.flags|=192,t.child=e.child,t=null):(e=D.treeContext,Xe=Wt(T.nextSibling),vt=t,ke=!0,Un=null,Xt=!1,e!==null&&Qc(t,e),t=Tu(t,a.children),t.flags|=4096);return t}return i?(Zn(),T=a.fallback,i=t.mode,D=e.child,Q=D.sibling,a=bn(D,{mode:"hidden",children:a.children}),a.subtreeFlags=D.subtreeFlags&65011712,Q!==null?T=bn(Q,T):(T=Aa(T,i,n,null),T.flags|=2),T.return=t,a.return=t,a.sibling=T,t.child=a,Ks(null,a),a=t.child,T=e.child.memoizedState,T===null?T=xu(n):(i=T.cachePool,i!==null?(D=ut._currentValue,i=i.parent!==D?{parent:D,pool:D}:i):i=$c(),T={baseLanes:T.baseLanes|n,cachePool:i}),a.memoizedState=T,a.childLanes=Eu(e,g,n),t.memoizedState=Su,Ks(e.child,a)):(Qn(t),n=e.child,e=n.sibling,n=bn(n,{mode:"visible",children:a.children}),n.return=t,n.sibling=null,e!==null&&(g=t.deletions,g===null?(t.deletions=[e],t.flags|=16):g.push(e)),t.child=n,t.memoizedState=null,n)}function Tu(e,t){return t=fl({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function fl(e,t){return e=Lt(22,e,null,t),e.lanes=0,e}function qu(e,t,n){return Ea(t,e.child,null,n),e=Tu(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function dd(e,t,n){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t),Gr(e.return,t,n)}function Cu(e,t,n,a,i,o){var g=e.memoizedState;g===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:i,treeForkCount:o}:(g.isBackwards=t,g.rendering=null,g.renderingStartTime=0,g.last=a,g.tail=n,g.tailMode=i,g.treeForkCount=o)}function md(e,t,n){var a=t.pendingProps,i=a.revealOrder,o=a.tail;a=a.children;var g=lt.current,T=(g&2)!==0;if(T?(g=g&1|2,t.flags|=128):g&=1,ne(lt,g),bt(e,t,a,n),a=ke?Ns:0,!T&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&dd(e,n,t);else if(e.tag===19)dd(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case"forwards":for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&Wi(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Cu(t,!1,i,n,o,a);break;case"backwards":case"unstable_legacy-backwards":for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Wi(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Cu(t,!0,n,null,o,a);break;case"together":Cu(t,!1,null,null,void 0,a);break;default:t.memoizedState=null}return t.child}function En(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Kn|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(Ka(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(r(153));if(t.child!==null){for(e=t.child,n=bn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=bn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Ju(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Vi(e)))}function ov(e,t,n){switch(t.tag){case 3:xe(t,t.stateNode.containerInfo),Gn(t,ut,e.memoizedState.cache),ba();break;case 27:case 5:et(t);break;case 4:xe(t,t.stateNode.containerInfo);break;case 10:Gn(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,eu(t),null;break;case 13:var a=t.memoizedState;if(a!==null)return a.dehydrated!==null?(Qn(t),t.flags|=128,null):(n&t.child.childLanes)!==0?fd(e,t,n):(Qn(t),e=En(e,t,n),e!==null?e.sibling:null);Qn(t);break;case 19:var i=(e.flags&128)!==0;if(a=(n&t.childLanes)!==0,a||(Ka(e,t,n,!1),a=(n&t.childLanes)!==0),i){if(a)return md(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),ne(lt,lt.current),a)break;return null;case 22:return t.lanes=0,id(e,t,n,t.pendingProps);case 24:Gn(t,ut,e.memoizedState.cache)}return En(e,t,n)}function pd(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)ct=!0;else{if(!Ju(e,n)&&(t.flags&128)===0)return ct=!1,ov(e,t,n);ct=(e.flags&131072)!==0}else ct=!1,ke&&(t.flags&1048576)!==0&&Vc(t,Ns,t.index);switch(t.lanes=0,t.tag){case 16:e:{var a=t.pendingProps;if(e=Sa(t.elementType),t.type=e,typeof e=="function")zr(e)?(a=qa(e,a),t.tag=1,t=od(null,t,e,a,n)):(t.tag=0,t=ju(null,t,e,a,n));else{if(e!=null){var i=e.$$typeof;if(i===L){t.tag=11,t=nd(null,t,e,a,n);break e}else if(i===B){t.tag=14,t=ad(null,t,e,a,n);break e}}throw t=_(e)||e,Error(r(306,t,""))}}return t;case 0:return ju(e,t,t.type,t.pendingProps,n);case 1:return a=t.type,i=qa(a,t.pendingProps),od(e,t,a,i,n);case 3:e:{if(xe(t,t.stateNode.containerInfo),e===null)throw Error(r(387));a=t.pendingProps;var o=t.memoizedState;i=o.element,Ir(e,t),Vs(t,a,null,n);var g=t.memoizedState;if(a=g.cache,Gn(t,ut,a),a!==o.cache&&Yr(t,[ut],n,!0),Fs(),a=g.element,o.isDehydrated)if(o={element:a,isDehydrated:!1,cache:g.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=cd(e,t,a,n);break e}else if(a!==i){i=Pt(Error(r(424)),t),ks(i),t=cd(e,t,a,n);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Xe=Wt(e.firstChild),vt=t,ke=!0,Un=null,Xt=!0,n=sf(t,null,a,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(ba(),a===i){t=En(e,t,n);break e}bt(e,t,a,n)}t=t.child}return t;case 26:return cl(e,t),e===null?(n=Em(t.type,null,t.pendingProps,null))?t.memoizedState=n:ke||(n=t.type,e=t.pendingProps,a=ql(ye.current).createElement(n),a[gt]=t,a[Ct]=e,yt(a,n,e),pt(a),t.stateNode=a):t.memoizedState=Em(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return et(t),e===null&&ke&&(a=t.stateNode=jm(t.type,t.pendingProps,ye.current),vt=t,Xt=!0,i=Xe,ta(t.type)?(uo=i,Xe=Wt(a.firstChild)):Xe=i),bt(e,t,t.pendingProps.children,n),cl(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ke&&((i=a=Xe)&&(a=Bv(a,t.type,t.pendingProps,Xt),a!==null?(t.stateNode=a,vt=t,Xe=Wt(a.firstChild),Xt=!1,i=!0):i=!1),i||Hn(t)),et(t),i=t.type,o=t.pendingProps,g=e!==null?e.memoizedProps:null,a=o.children,ao(i,o)?a=null:g!==null&&ao(i,g)&&(t.flags|=32),t.memoizedState!==null&&(i=nu(e,t,ev,null,null,n),fi._currentValue=i),cl(e,t),bt(e,t,a,n),t.child;case 6:return e===null&&ke&&((e=n=Xe)&&(n=Uv(n,t.pendingProps,Xt),n!==null?(t.stateNode=n,vt=t,Xe=null,e=!0):e=!1),e||Hn(t)),null;case 13:return fd(e,t,n);case 4:return xe(t,t.stateNode.containerInfo),a=t.pendingProps,e===null?t.child=Ea(t,null,a,n):bt(e,t,a,n),t.child;case 11:return nd(e,t,t.type,t.pendingProps,n);case 7:return bt(e,t,t.pendingProps,n),t.child;case 8:return bt(e,t,t.pendingProps.children,n),t.child;case 12:return bt(e,t,t.pendingProps.children,n),t.child;case 10:return a=t.pendingProps,Gn(t,t.type,a.value),bt(e,t,a.children,n),t.child;case 9:return i=t.type._context,a=t.pendingProps.children,_a(t),i=At(i),a=a(i),t.flags|=1,bt(e,t,a,n),t.child;case 14:return ad(e,t,t.type,t.pendingProps,n);case 15:return sd(e,t,t.type,t.pendingProps,n);case 19:return md(e,t,n);case 31:return uv(e,t,n);case 22:return id(e,t,n,t.pendingProps);case 24:return _a(t),a=At(ut),e===null?(i=Qr(),i===null&&(i=Ie,o=Fr(),i.pooledCache=o,o.refCount++,o!==null&&(i.pooledCacheLanes|=n),i=o),t.memoizedState={parent:a,cache:i},Pr(t),Gn(t,ut,i)):((e.lanes&n)!==0&&(Ir(e,t),Vs(t,null,null,n),Fs()),i=e.memoizedState,o=t.memoizedState,i.parent!==a?(i={parent:a,cache:a},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),Gn(t,ut,a)):(a=o.cache,Gn(t,ut,a),a!==i.cache&&Yr(t,[ut],n,!0))),bt(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(r(156,t.tag))}function Tn(e){e.flags|=4}function wu(e,t,n,a,i){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(i&335544128)===i)if(e.stateNode.complete)e.flags|=8192;else if(Hd())e.flags|=8192;else throw xa=Ii,Zr}else e.flags&=-16777217}function hd(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!wm(t))if(Hd())e.flags|=8192;else throw xa=Ii,Zr}function dl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Zo():536870912,e.lanes|=t,us|=t)}function Xs(e,t){if(!ke)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null}}function $e(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,a=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,a|=i.subtreeFlags&65011712,a|=i.flags&65011712,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,a|=i.subtreeFlags,a|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=a,e.childLanes=n,t}function cv(e,t,n){var a=t.pendingProps;switch(kr(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return $e(t),null;case 1:return $e(t),null;case 3:return n=t.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),jn(ut),Se(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Ia(t)?Tn(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Ur())),$e(t),null;case 26:var i=t.type,o=t.memoizedState;return e===null?(Tn(t),o!==null?($e(t),hd(t,o)):($e(t),wu(t,i,null,a,n))):o?o!==e.memoizedState?(Tn(t),$e(t),hd(t,o)):($e(t),t.flags&=-16777217):(e=e.memoizedProps,e!==a&&Tn(t),$e(t),wu(t,i,e,a,n)),null;case 27:if(Ke(t),n=ye.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&Tn(t);else{if(!a){if(t.stateNode===null)throw Error(r(166));return $e(t),null}e=ee.current,Ia(t)?Zc(t):(e=jm(i,a,n),t.stateNode=e,Tn(t))}return $e(t),null;case 5:if(Ke(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&Tn(t);else{if(!a){if(t.stateNode===null)throw Error(r(166));return $e(t),null}if(o=ee.current,Ia(t))Zc(t);else{var g=ql(ye.current);switch(o){case 1:o=g.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:o=g.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":o=g.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":o=g.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":o=g.createElement("div"),o.innerHTML="<script><\/script>",o=o.removeChild(o.firstChild);break;case"select":o=typeof a.is=="string"?g.createElement("select",{is:a.is}):g.createElement("select"),a.multiple?o.multiple=!0:a.size&&(o.size=a.size);break;default:o=typeof a.is=="string"?g.createElement(i,{is:a.is}):g.createElement(i)}}o[gt]=t,o[Ct]=a;e:for(g=t.child;g!==null;){if(g.tag===5||g.tag===6)o.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===t)break e;for(;g.sibling===null;){if(g.return===null||g.return===t)break e;g=g.return}g.sibling.return=g.return,g=g.sibling}t.stateNode=o;e:switch(yt(o,i,a),i){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&Tn(t)}}return $e(t),wu(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==a&&Tn(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(r(166));if(e=ye.current,Ia(t)){if(e=t.stateNode,n=t.memoizedProps,a=null,i=vt,i!==null)switch(i.tag){case 27:case 5:a=i.memoizedProps}e[gt]=t,e=!!(e.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||fm(e.nodeValue,n)),e||Hn(t,!0)}else e=ql(e).createTextNode(a),e[gt]=t,t.stateNode=e}return $e(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(a=Ia(t),n!==null){if(e===null){if(!a)throw Error(r(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(557));e[gt]=t}else ba(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;$e(t),e=!1}else n=Ur(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(kt(t),t):(kt(t),null);if((t.flags&128)!==0)throw Error(r(558))}return $e(t),null;case 13:if(a=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=Ia(t),a!==null&&a.dehydrated!==null){if(e===null){if(!i)throw Error(r(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(r(317));i[gt]=t}else ba(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;$e(t),i=!1}else i=Ur(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(kt(t),t):(kt(t),null)}return kt(t),(t.flags&128)!==0?(t.lanes=n,t):(n=a!==null,e=e!==null&&e.memoizedState!==null,n&&(a=t.child,i=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(i=a.alternate.memoizedState.cachePool.pool),o=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(o=a.memoizedState.cachePool.pool),o!==i&&(a.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),dl(t,t.updateQueue),$e(t),null);case 4:return Se(),e===null&&$u(t.stateNode.containerInfo),$e(t),null;case 10:return jn(t.type),$e(t),null;case 19:if(R(lt),a=t.memoizedState,a===null)return $e(t),null;if(i=(t.flags&128)!==0,o=a.rendering,o===null)if(i)Xs(a,!1);else{if(it!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(o=Wi(e),o!==null){for(t.flags|=128,Xs(a,!1),e=o.updateQueue,t.updateQueue=e,dl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Gc(n,e),n=n.sibling;return ne(lt,lt.current&1|2),ke&&yn(t,a.treeForkCount),t.child}e=e.sibling}a.tail!==null&&ve()>vl&&(t.flags|=128,i=!0,Xs(a,!1),t.lanes=4194304)}else{if(!i)if(e=Wi(o),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,dl(t,e),Xs(a,!0),a.tail===null&&a.tailMode==="hidden"&&!o.alternate&&!ke)return $e(t),null}else 2*ve()-a.renderingStartTime>vl&&n!==536870912&&(t.flags|=128,i=!0,Xs(a,!1),t.lanes=4194304);a.isBackwards?(o.sibling=t.child,t.child=o):(e=a.last,e!==null?e.sibling=o:t.child=o,a.last=o)}return a.tail!==null?(e=a.tail,a.rendering=e,a.tail=e.sibling,a.renderingStartTime=ve(),e.sibling=null,n=lt.current,ne(lt,i?n&1|2:n&1),ke&&yn(t,a.treeForkCount),e):($e(t),null);case 22:case 23:return kt(t),Wr(),a=t.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?(n&536870912)!==0&&(t.flags&128)===0&&($e(t),t.subtreeFlags&6&&(t.flags|=8192)):$e(t),n=t.updateQueue,n!==null&&dl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==n&&(t.flags|=2048),e!==null&&R(ja),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),jn(ut),$e(t),null;case 25:return null;case 30:return null}throw Error(r(156,t.tag))}function fv(e,t){switch(kr(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return jn(ut),Se(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Ke(t),null;case 31:if(t.memoizedState!==null){if(kt(t),t.alternate===null)throw Error(r(340));ba()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(kt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(r(340));ba()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return R(lt),null;case 4:return Se(),null;case 10:return jn(t.type),null;case 22:case 23:return kt(t),Wr(),e!==null&&R(ja),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return jn(ut),null;case 25:return null;default:return null}}function gd(e,t){switch(kr(t),t.tag){case 3:jn(ut),Se();break;case 26:case 27:case 5:Ke(t);break;case 4:Se();break;case 31:t.memoizedState!==null&&kt(t);break;case 13:kt(t);break;case 19:R(lt);break;case 10:jn(t.type);break;case 22:case 23:kt(t),Wr(),e!==null&&R(ja);break;case 24:jn(ut)}}function $s(e,t){try{var n=t.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var i=a.next;n=i;do{if((n.tag&e)===e){a=void 0;var o=n.create,g=n.inst;a=o(),g.destroy=a}n=n.next}while(n!==i)}}catch(T){Fe(t,t.return,T)}}function Pn(e,t,n){try{var a=t.updateQueue,i=a!==null?a.lastEffect:null;if(i!==null){var o=i.next;a=o;do{if((a.tag&e)===e){var g=a.inst,T=g.destroy;if(T!==void 0){g.destroy=void 0,i=t;var D=n,Q=T;try{Q()}catch(se){Fe(i,D,se)}}}a=a.next}while(a!==o)}}catch(se){Fe(t,t.return,se)}}function vd(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{rf(t,n)}catch(a){Fe(e,e.return,a)}}}function Ad(e,t,n){n.props=qa(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(a){Fe(e,t,a)}}function Ws(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:a=e.stateNode;break;default:a=e.stateNode}typeof n=="function"?e.refCleanup=n(a):n.current=a}}catch(i){Fe(e,t,i)}}function fn(e,t){var n=e.ref,a=e.refCleanup;if(n!==null)if(typeof a=="function")try{a()}catch(i){Fe(e,t,i)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(i){Fe(e,t,i)}else n.current=null}function bd(e){var t=e.type,n=e.memoizedProps,a=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break e;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(i){Fe(e,e.return,i)}}function Ou(e,t,n){try{var a=e.stateNode;Mv(a,e.type,n,t),a[Ct]=t}catch(i){Fe(e,e.return,i)}}function yd(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&ta(e.type)||e.tag===4}function Ru(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||yd(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&ta(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Mu(e,t,n){var a=e.tag;if(a===5||a===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=vn));else if(a!==4&&(a===27&&ta(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(Mu(e,t,n),e=e.sibling;e!==null;)Mu(e,t,n),e=e.sibling}function ml(e,t,n){var a=e.tag;if(a===5||a===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(a!==4&&(a===27&&ta(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(ml(e,t,n),e=e.sibling;e!==null;)ml(e,t,n),e=e.sibling}function _d(e){var t=e.stateNode,n=e.memoizedProps;try{for(var a=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);yt(t,a,n),t[gt]=e,t[Ct]=n}catch(o){Fe(e,e.return,o)}}var qn=!1,ft=!1,zu=!1,jd=typeof WeakSet=="function"?WeakSet:Set,ht=null;function dv(e,t){if(e=e.containerInfo,to=zl,e=Mc(e),qr(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var a=n.getSelection&&n.getSelection();if(a&&a.rangeCount!==0){n=a.anchorNode;var i=a.anchorOffset,o=a.focusNode;a=a.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break e}var g=0,T=-1,D=-1,Q=0,se=0,fe=e,P=null;t:for(;;){for(var X;fe!==n||i!==0&&fe.nodeType!==3||(T=g+i),fe!==o||a!==0&&fe.nodeType!==3||(D=g+a),fe.nodeType===3&&(g+=fe.nodeValue.length),(X=fe.firstChild)!==null;)P=fe,fe=X;for(;;){if(fe===e)break t;if(P===n&&++Q===i&&(T=g),P===o&&++se===a&&(D=g),(X=fe.nextSibling)!==null)break;fe=P,P=fe.parentNode}fe=X}n=T===-1||D===-1?null:{start:T,end:D}}else n=null}n=n||{start:0,end:0}}else n=null;for(no={focusedElem:e,selectionRange:n},zl=!1,ht=t;ht!==null;)if(t=ht,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,ht=e;else for(;ht!==null;){switch(t=ht,o=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(n=0;n<e.length;n++)i=e[n],i.ref.impl=i.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&o!==null){e=void 0,n=t,i=o.memoizedProps,o=o.memoizedState,a=n.stateNode;try{var _e=qa(n.type,i);e=a.getSnapshotBeforeUpdate(_e,o),a.__reactInternalSnapshotBeforeUpdate=e}catch(Je){Fe(n,n.return,Je)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)io(e);else if(n===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":io(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(r(163))}if(e=t.sibling,e!==null){e.return=t.return,ht=e;break}ht=t.return}}function Sd(e,t,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:Jn(e,n),a&4&&$s(5,n);break;case 1:if(Jn(e,n),a&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(g){Fe(n,n.return,g)}else{var i=qa(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(g){Fe(n,n.return,g)}}a&64&&vd(n),a&512&&Ws(n,n.return);break;case 3:if(Jn(e,n),a&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{rf(e,t)}catch(g){Fe(n,n.return,g)}}break;case 27:t===null&&a&4&&_d(n);case 26:case 5:Jn(e,n),t===null&&a&4&&bd(n),a&512&&Ws(n,n.return);break;case 12:Jn(e,n);break;case 31:Jn(e,n),a&4&&Td(e,n);break;case 13:Jn(e,n),a&4&&qd(e,n),a&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=_v.bind(null,n),Hv(e,n))));break;case 22:if(a=n.memoizedState!==null||qn,!a){t=t!==null&&t.memoizedState!==null||ft,i=qn;var o=ft;qn=a,(ft=t)&&!o?wn(e,n,(n.subtreeFlags&8772)!==0):Jn(e,n),qn=i,ft=o}break;case 30:break;default:Jn(e,n)}}function xd(e){var t=e.alternate;t!==null&&(e.alternate=null,xd(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&cr(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var tt=null,wt=!1;function Cn(e,t,n){for(n=n.child;n!==null;)Ed(e,t,n),n=n.sibling}function Ed(e,t,n){if(mt&&typeof mt.onCommitFiberUnmount=="function")try{mt.onCommitFiberUnmount(Pe,n)}catch{}switch(n.tag){case 26:ft||fn(n,t),Cn(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:ft||fn(n,t);var a=tt,i=wt;ta(n.type)&&(tt=n.stateNode,wt=!1),Cn(e,t,n),ui(n.stateNode),tt=a,wt=i;break;case 5:ft||fn(n,t);case 6:if(a=tt,i=wt,tt=null,Cn(e,t,n),tt=a,wt=i,tt!==null)if(wt)try{(tt.nodeType===9?tt.body:tt.nodeName==="HTML"?tt.ownerDocument.body:tt).removeChild(n.stateNode)}catch(o){Fe(n,t,o)}else try{tt.removeChild(n.stateNode)}catch(o){Fe(n,t,o)}break;case 18:tt!==null&&(wt?(e=tt,vm(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),gs(e)):vm(tt,n.stateNode));break;case 4:a=tt,i=wt,tt=n.stateNode.containerInfo,wt=!0,Cn(e,t,n),tt=a,wt=i;break;case 0:case 11:case 14:case 15:Pn(2,n,t),ft||Pn(4,n,t),Cn(e,t,n);break;case 1:ft||(fn(n,t),a=n.stateNode,typeof a.componentWillUnmount=="function"&&Ad(n,t,a)),Cn(e,t,n);break;case 21:Cn(e,t,n);break;case 22:ft=(a=ft)||n.memoizedState!==null,Cn(e,t,n),ft=a;break;default:Cn(e,t,n)}}function Td(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{gs(e)}catch(n){Fe(t,t.return,n)}}}function qd(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{gs(e)}catch(n){Fe(t,t.return,n)}}function mv(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new jd),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new jd),t;default:throw Error(r(435,e.tag))}}function pl(e,t){var n=mv(e);t.forEach(function(a){if(!n.has(a)){n.add(a);var i=jv.bind(null,e,a);a.then(i,i)}})}function Ot(e,t){var n=t.deletions;if(n!==null)for(var a=0;a<n.length;a++){var i=n[a],o=e,g=t,T=g;e:for(;T!==null;){switch(T.tag){case 27:if(ta(T.type)){tt=T.stateNode,wt=!1;break e}break;case 5:tt=T.stateNode,wt=!1;break e;case 3:case 4:tt=T.stateNode.containerInfo,wt=!0;break e}T=T.return}if(tt===null)throw Error(r(160));Ed(o,g,i),tt=null,wt=!1,o=i.alternate,o!==null&&(o.return=null),i.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Cd(t,e),t=t.sibling}var an=null;function Cd(e,t){var n=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Ot(t,e),Rt(e),a&4&&(Pn(3,e,e.return),$s(3,e),Pn(5,e,e.return));break;case 1:Ot(t,e),Rt(e),a&512&&(ft||n===null||fn(n,n.return)),a&64&&qn&&(e=e.updateQueue,e!==null&&(a=e.callbacks,a!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?a:n.concat(a))));break;case 26:var i=an;if(Ot(t,e),Rt(e),a&512&&(ft||n===null||fn(n,n.return)),a&4){var o=n!==null?n.memoizedState:null;if(a=e.memoizedState,n===null)if(a===null)if(e.stateNode===null){e:{a=e.type,n=e.memoizedProps,i=i.ownerDocument||i;t:switch(a){case"title":o=i.getElementsByTagName("title")[0],(!o||o[Ts]||o[gt]||o.namespaceURI==="http://www.w3.org/2000/svg"||o.hasAttribute("itemprop"))&&(o=i.createElement(a),i.head.insertBefore(o,i.querySelector("head > title"))),yt(o,a,n),o[gt]=e,pt(o),a=o;break e;case"link":var g=Cm("link","href",i).get(a+(n.href||""));if(g){for(var T=0;T<g.length;T++)if(o=g[T],o.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&o.getAttribute("rel")===(n.rel==null?null:n.rel)&&o.getAttribute("title")===(n.title==null?null:n.title)&&o.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){g.splice(T,1);break t}}o=i.createElement(a),yt(o,a,n),i.head.appendChild(o);break;case"meta":if(g=Cm("meta","content",i).get(a+(n.content||""))){for(T=0;T<g.length;T++)if(o=g[T],o.getAttribute("content")===(n.content==null?null:""+n.content)&&o.getAttribute("name")===(n.name==null?null:n.name)&&o.getAttribute("property")===(n.property==null?null:n.property)&&o.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&o.getAttribute("charset")===(n.charSet==null?null:n.charSet)){g.splice(T,1);break t}}o=i.createElement(a),yt(o,a,n),i.head.appendChild(o);break;default:throw Error(r(468,a))}o[gt]=e,pt(o),a=o}e.stateNode=a}else Jm(i,e.type,e.stateNode);else e.stateNode=qm(i,a,e.memoizedProps);else o!==a?(o===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):o.count--,a===null?Jm(i,e.type,e.stateNode):qm(i,a,e.memoizedProps)):a===null&&e.stateNode!==null&&Ou(e,e.memoizedProps,n.memoizedProps)}break;case 27:Ot(t,e),Rt(e),a&512&&(ft||n===null||fn(n,n.return)),n!==null&&a&4&&Ou(e,e.memoizedProps,n.memoizedProps);break;case 5:if(Ot(t,e),Rt(e),a&512&&(ft||n===null||fn(n,n.return)),e.flags&32){i=e.stateNode;try{Ba(i,"")}catch(_e){Fe(e,e.return,_e)}}a&4&&e.stateNode!=null&&(i=e.memoizedProps,Ou(e,i,n!==null?n.memoizedProps:i)),a&1024&&(zu=!0);break;case 6:if(Ot(t,e),Rt(e),a&4){if(e.stateNode===null)throw Error(r(162));a=e.memoizedProps,n=e.stateNode;try{n.nodeValue=a}catch(_e){Fe(e,e.return,_e)}}break;case 3:if(wl=null,i=an,an=Cl(t.containerInfo),Ot(t,e),an=i,Rt(e),a&4&&n!==null&&n.memoizedState.isDehydrated)try{gs(t.containerInfo)}catch(_e){Fe(e,e.return,_e)}zu&&(zu=!1,Jd(e));break;case 4:a=an,an=Cl(e.stateNode.containerInfo),Ot(t,e),Rt(e),an=a;break;case 12:Ot(t,e),Rt(e);break;case 31:Ot(t,e),Rt(e),a&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,pl(e,a)));break;case 13:Ot(t,e),Rt(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(gl=ve()),a&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,pl(e,a)));break;case 22:i=e.memoizedState!==null;var D=n!==null&&n.memoizedState!==null,Q=qn,se=ft;if(qn=Q||i,ft=se||D,Ot(t,e),ft=se,qn=Q,Rt(e),a&8192)e:for(t=e.stateNode,t._visibility=i?t._visibility&-2:t._visibility|1,i&&(n===null||D||qn||ft||Ca(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){D=n=t;try{if(o=D.stateNode,i)g=o.style,typeof g.setProperty=="function"?g.setProperty("display","none","important"):g.display="none";else{T=D.stateNode;var fe=D.memoizedProps.style,P=fe!=null&&fe.hasOwnProperty("display")?fe.display:null;T.style.display=P==null||typeof P=="boolean"?"":(""+P).trim()}}catch(_e){Fe(D,D.return,_e)}}}else if(t.tag===6){if(n===null){D=t;try{D.stateNode.nodeValue=i?"":D.memoizedProps}catch(_e){Fe(D,D.return,_e)}}}else if(t.tag===18){if(n===null){D=t;try{var X=D.stateNode;i?Am(X,!0):Am(D.stateNode,!1)}catch(_e){Fe(D,D.return,_e)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}a&4&&(a=e.updateQueue,a!==null&&(n=a.retryQueue,n!==null&&(a.retryQueue=null,pl(e,n))));break;case 19:Ot(t,e),Rt(e),a&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,pl(e,a)));break;case 30:break;case 21:break;default:Ot(t,e),Rt(e)}}function Rt(e){var t=e.flags;if(t&2){try{for(var n,a=e.return;a!==null;){if(yd(a)){n=a;break}a=a.return}if(n==null)throw Error(r(160));switch(n.tag){case 27:var i=n.stateNode,o=Ru(e);ml(e,o,i);break;case 5:var g=n.stateNode;n.flags&32&&(Ba(g,""),n.flags&=-33);var T=Ru(e);ml(e,T,g);break;case 3:case 4:var D=n.stateNode.containerInfo,Q=Ru(e);Mu(e,Q,D);break;default:throw Error(r(161))}}catch(se){Fe(e,e.return,se)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Jd(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Jd(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function Jn(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Sd(e,t.alternate,t),t=t.sibling}function Ca(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Pn(4,t,t.return),Ca(t);break;case 1:fn(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount=="function"&&Ad(t,t.return,n),Ca(t);break;case 27:ui(t.stateNode);case 26:case 5:fn(t,t.return),Ca(t);break;case 22:t.memoizedState===null&&Ca(t);break;case 30:Ca(t);break;default:Ca(t)}e=e.sibling}}function wn(e,t,n){for(n=n&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var a=t.alternate,i=e,o=t,g=o.flags;switch(o.tag){case 0:case 11:case 15:wn(i,o,n),$s(4,o);break;case 1:if(wn(i,o,n),a=o,i=a.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(Q){Fe(a,a.return,Q)}if(a=o,i=a.updateQueue,i!==null){var T=a.stateNode;try{var D=i.shared.hiddenCallbacks;if(D!==null)for(i.shared.hiddenCallbacks=null,i=0;i<D.length;i++)lf(D[i],T)}catch(Q){Fe(a,a.return,Q)}}n&&g&64&&vd(o),Ws(o,o.return);break;case 27:_d(o);case 26:case 5:wn(i,o,n),n&&a===null&&g&4&&bd(o),Ws(o,o.return);break;case 12:wn(i,o,n);break;case 31:wn(i,o,n),n&&g&4&&Td(i,o);break;case 13:wn(i,o,n),n&&g&4&&qd(i,o);break;case 22:o.memoizedState===null&&wn(i,o,n),Ws(o,o.return);break;case 30:break;default:wn(i,o,n)}t=t.sibling}}function Du(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Bs(n))}function Lu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Bs(e))}function sn(e,t,n,a){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)wd(e,t,n,a),t=t.sibling}function wd(e,t,n,a){var i=t.flags;switch(t.tag){case 0:case 11:case 15:sn(e,t,n,a),i&2048&&$s(9,t);break;case 1:sn(e,t,n,a);break;case 3:sn(e,t,n,a),i&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Bs(e)));break;case 12:if(i&2048){sn(e,t,n,a),e=t.stateNode;try{var o=t.memoizedProps,g=o.id,T=o.onPostCommit;typeof T=="function"&&T(g,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(D){Fe(t,t.return,D)}}else sn(e,t,n,a);break;case 31:sn(e,t,n,a);break;case 13:sn(e,t,n,a);break;case 23:break;case 22:o=t.stateNode,g=t.alternate,t.memoizedState!==null?o._visibility&2?sn(e,t,n,a):ei(e,t):o._visibility&2?sn(e,t,n,a):(o._visibility|=2,is(e,t,n,a,(t.subtreeFlags&10256)!==0||!1)),i&2048&&Du(g,t);break;case 24:sn(e,t,n,a),i&2048&&Lu(t.alternate,t);break;default:sn(e,t,n,a)}}function is(e,t,n,a,i){for(i=i&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var o=e,g=t,T=n,D=a,Q=g.flags;switch(g.tag){case 0:case 11:case 15:is(o,g,T,D,i),$s(8,g);break;case 23:break;case 22:var se=g.stateNode;g.memoizedState!==null?se._visibility&2?is(o,g,T,D,i):ei(o,g):(se._visibility|=2,is(o,g,T,D,i)),i&&Q&2048&&Du(g.alternate,g);break;case 24:is(o,g,T,D,i),i&&Q&2048&&Lu(g.alternate,g);break;default:is(o,g,T,D,i)}t=t.sibling}}function ei(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,a=t,i=a.flags;switch(a.tag){case 22:ei(n,a),i&2048&&Du(a.alternate,a);break;case 24:ei(n,a),i&2048&&Lu(a.alternate,a);break;default:ei(n,a)}t=t.sibling}}var ti=8192;function ls(e,t,n){if(e.subtreeFlags&ti)for(e=e.child;e!==null;)Od(e,t,n),e=e.sibling}function Od(e,t,n){switch(e.tag){case 26:ls(e,t,n),e.flags&ti&&e.memoizedState!==null&&Wv(n,an,e.memoizedState,e.memoizedProps);break;case 5:ls(e,t,n);break;case 3:case 4:var a=an;an=Cl(e.stateNode.containerInfo),ls(e,t,n),an=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=ti,ti=16777216,ls(e,t,n),ti=a):ls(e,t,n));break;default:ls(e,t,n)}}function Rd(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function ni(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];ht=a,zd(a,e)}Rd(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Md(e),e=e.sibling}function Md(e){switch(e.tag){case 0:case 11:case 15:ni(e),e.flags&2048&&Pn(9,e,e.return);break;case 3:ni(e);break;case 12:ni(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,hl(e)):ni(e);break;default:ni(e)}}function hl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];ht=a,zd(a,e)}Rd(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Pn(8,t,t.return),hl(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,hl(t));break;default:hl(t)}e=e.sibling}}function zd(e,t){for(;ht!==null;){var n=ht;switch(n.tag){case 0:case 11:case 15:Pn(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Bs(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,ht=a;else e:for(n=e;ht!==null;){a=ht;var i=a.sibling,o=a.return;if(xd(a),a===n){ht=null;break e}if(i!==null){i.return=o,ht=i;break e}ht=o}}}var pv={getCacheForType:function(e){var t=At(ut),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return At(ut).controller.signal}},hv=typeof WeakMap=="function"?WeakMap:Map,He=0,Ie=null,ze=null,Le=0,Ye=0,Bt=null,In=!1,rs=!1,Nu=!1,On=0,it=0,Kn=0,Ja=0,ku=0,Ut=0,us=0,ai=null,Mt=null,Bu=!1,gl=0,Dd=0,vl=1/0,Al=null,Xn=null,dt=0,$n=null,os=null,Rn=0,Uu=0,Hu=null,Ld=null,si=0,Gu=null;function Ht(){return(He&2)!==0&&Le!==0?Le&-Le:Y.T!==null?Pu():Xo()}function Nd(){if(Ut===0)if((Le&536870912)===0||ke){var e=da;da<<=1,(da&3932160)===0&&(da=262144),Ut=e}else Ut=536870912;return e=Nt.current,e!==null&&(e.flags|=32),Ut}function zt(e,t,n){(e===Ie&&(Ye===2||Ye===9)||e.cancelPendingCommit!==null)&&(cs(e,0),Wn(e,Le,Ut,!1)),Es(e,n),((He&2)===0||e!==Ie)&&(e===Ie&&((He&2)===0&&(Ja|=n),it===4&&Wn(e,Le,Ut,!1)),dn(e))}function kd(e,t,n){if((He&6)!==0)throw Error(r(327));var a=!n&&(t&127)===0&&(t&e.expiredLanes)===0||xs(e,t),i=a?Av(e,t):Fu(e,t,!0),o=a;do{if(i===0){rs&&!a&&Wn(e,t,0,!1);break}else{if(n=e.current.alternate,o&&!gv(n)){i=Fu(e,t,!1),o=!1;continue}if(i===2){if(o=t,e.errorRecoveryDisabledLanes&o)var g=0;else g=e.pendingLanes&-536870913,g=g!==0?g:g&536870912?536870912:0;if(g!==0){t=g;e:{var T=e;i=ai;var D=T.current.memoizedState.isDehydrated;if(D&&(cs(T,g).flags|=256),g=Fu(T,g,!1),g!==2){if(Nu&&!D){T.errorRecoveryDisabledLanes|=o,Ja|=o,i=4;break e}o=Mt,Mt=i,o!==null&&(Mt===null?Mt=o:Mt.push.apply(Mt,o))}i=g}if(o=!1,i!==2)continue}}if(i===1){cs(e,0),Wn(e,t,0,!0);break}e:{switch(a=e,o=i,o){case 0:case 1:throw Error(r(345));case 4:if((t&4194048)!==t)break;case 6:Wn(a,t,Ut,!In);break e;case 2:Mt=null;break;case 3:case 5:break;default:throw Error(r(329))}if((t&62914560)===t&&(i=gl+300-ve(),10<i)){if(Wn(a,t,Ut,!In),Ci(a,0,!0)!==0)break e;Rn=t,a.timeoutHandle=hm(Bd.bind(null,a,n,Mt,Al,Bu,t,Ut,Ja,us,In,o,"Throttled",-0,0),i);break e}Bd(a,n,Mt,Al,Bu,t,Ut,Ja,us,In,o,null,-0,0)}}break}while(!0);dn(e)}function Bd(e,t,n,a,i,o,g,T,D,Q,se,fe,P,X){if(e.timeoutHandle=-1,fe=t.subtreeFlags,fe&8192||(fe&16785408)===16785408){fe={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:vn},Od(t,o,fe);var _e=(o&62914560)===o?gl-ve():(o&4194048)===o?Dd-ve():0;if(_e=eA(fe,_e),_e!==null){Rn=o,e.cancelPendingCommit=_e(Zd.bind(null,e,t,o,n,a,i,g,T,D,se,fe,null,P,X)),Wn(e,o,g,!Q);return}}Zd(e,t,o,n,a,i,g,T,D)}function gv(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var i=n[a],o=i.getSnapshot;i=i.value;try{if(!Dt(o(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Wn(e,t,n,a){t&=~ku,t&=~Ja,e.suspendedLanes|=t,e.pingedLanes&=~t,a&&(e.warmLanes|=t),a=e.expirationTimes;for(var i=t;0<i;){var o=31-nt(i),g=1<<o;a[o]=-1,i&=~g}n!==0&&Po(e,n,t)}function bl(){return(He&6)===0?(ii(0),!1):!0}function Yu(){if(ze!==null){if(Ye===0)var e=ze.return;else e=ze,_n=ya=null,iu(e),es=null,Hs=0,e=ze;for(;e!==null;)gd(e.alternate,e),e=e.return;ze=null}}function cs(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,Lv(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Rn=0,Yu(),Ie=e,ze=n=bn(e.current,null),Le=t,Ye=0,Bt=null,In=!1,rs=xs(e,t),Nu=!1,us=Ut=ku=Ja=Kn=it=0,Mt=ai=null,Bu=!1,(t&8)!==0&&(t|=t&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=t;0<a;){var i=31-nt(a),o=1<<i;t|=e[i],a&=~o}return On=t,Ui(),n}function Ud(e,t){Oe=null,Y.H=Is,t===Wa||t===Pi?(t=tf(),Ye=3):t===Zr?(t=tf(),Ye=4):Ye=t===_u?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Bt=t,ze===null&&(it=1,ul(e,Pt(t,e.current)))}function Hd(){var e=Nt.current;return e===null?!0:(Le&4194048)===Le?$t===null:(Le&62914560)===Le||(Le&536870912)!==0?e===$t:!1}function Gd(){var e=Y.H;return Y.H=Is,e===null?Is:e}function Yd(){var e=Y.A;return Y.A=pv,e}function yl(){it=4,In||(Le&4194048)!==Le&&Nt.current!==null||(rs=!0),(Kn&134217727)===0&&(Ja&134217727)===0||Ie===null||Wn(Ie,Le,Ut,!1)}function Fu(e,t,n){var a=He;He|=2;var i=Gd(),o=Yd();(Ie!==e||Le!==t)&&(Al=null,cs(e,t)),t=!1;var g=it;e:do try{if(Ye!==0&&ze!==null){var T=ze,D=Bt;switch(Ye){case 8:Yu(),g=6;break e;case 3:case 2:case 9:case 6:Nt.current===null&&(t=!0);var Q=Ye;if(Ye=0,Bt=null,fs(e,T,D,Q),n&&rs){g=0;break e}break;default:Q=Ye,Ye=0,Bt=null,fs(e,T,D,Q)}}vv(),g=it;break}catch(se){Ud(e,se)}while(!0);return t&&e.shellSuspendCounter++,_n=ya=null,He=a,Y.H=i,Y.A=o,ze===null&&(Ie=null,Le=0,Ui()),g}function vv(){for(;ze!==null;)Fd(ze)}function Av(e,t){var n=He;He|=2;var a=Gd(),i=Yd();Ie!==e||Le!==t?(Al=null,vl=ve()+500,cs(e,t)):rs=xs(e,t);e:do try{if(Ye!==0&&ze!==null){t=ze;var o=Bt;t:switch(Ye){case 1:Ye=0,Bt=null,fs(e,t,o,1);break;case 2:case 9:if(Wc(o)){Ye=0,Bt=null,Vd(t);break}t=function(){Ye!==2&&Ye!==9||Ie!==e||(Ye=7),dn(e)},o.then(t,t);break e;case 3:Ye=7;break e;case 4:Ye=5;break e;case 7:Wc(o)?(Ye=0,Bt=null,Vd(t)):(Ye=0,Bt=null,fs(e,t,o,7));break;case 5:var g=null;switch(ze.tag){case 26:g=ze.memoizedState;case 5:case 27:var T=ze;if(g?wm(g):T.stateNode.complete){Ye=0,Bt=null;var D=T.sibling;if(D!==null)ze=D;else{var Q=T.return;Q!==null?(ze=Q,_l(Q)):ze=null}break t}}Ye=0,Bt=null,fs(e,t,o,5);break;case 6:Ye=0,Bt=null,fs(e,t,o,6);break;case 8:Yu(),it=6;break e;default:throw Error(r(462))}}bv();break}catch(se){Ud(e,se)}while(!0);return _n=ya=null,Y.H=a,Y.A=i,He=n,ze!==null?0:(Ie=null,Le=0,Ui(),it)}function bv(){for(;ze!==null&&!Z();)Fd(ze)}function Fd(e){var t=pd(e.alternate,e,On);e.memoizedProps=e.pendingProps,t===null?_l(e):ze=t}function Vd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=ud(n,t,t.pendingProps,t.type,void 0,Le);break;case 11:t=ud(n,t,t.pendingProps,t.type.render,t.ref,Le);break;case 5:iu(t);default:gd(n,t),t=ze=Gc(t,On),t=pd(n,t,On)}e.memoizedProps=e.pendingProps,t===null?_l(e):ze=t}function fs(e,t,n,a){_n=ya=null,iu(t),es=null,Hs=0;var i=t.return;try{if(rv(e,i,t,n,Le)){it=1,ul(e,Pt(n,e.current)),ze=null;return}}catch(o){if(i!==null)throw ze=i,o;it=1,ul(e,Pt(n,e.current)),ze=null;return}t.flags&32768?(ke||a===1?e=!0:rs||(Le&536870912)!==0?e=!1:(In=e=!0,(a===2||a===9||a===3||a===6)&&(a=Nt.current,a!==null&&a.tag===13&&(a.flags|=16384))),Qd(t,e)):_l(t)}function _l(e){var t=e;do{if((t.flags&32768)!==0){Qd(t,In);return}e=t.return;var n=cv(t.alternate,t,On);if(n!==null){ze=n;return}if(t=t.sibling,t!==null){ze=t;return}ze=t=e}while(t!==null);it===0&&(it=5)}function Qd(e,t){do{var n=fv(e.alternate,e);if(n!==null){n.flags&=32767,ze=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){ze=e;return}ze=e=n}while(e!==null);it=6,ze=null}function Zd(e,t,n,a,i,o,g,T,D){e.cancelPendingCommit=null;do jl();while(dt!==0);if((He&6)!==0)throw Error(r(327));if(t!==null){if(t===e.current)throw Error(r(177));if(o=t.lanes|t.childLanes,o|=Rr,$h(e,n,o,g,T,D),e===Ie&&(ze=Ie=null,Le=0),os=t,$n=e,Rn=n,Uu=o,Hu=i,Ld=a,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,Sv(Me,function(){return $d(),null})):(e.callbackNode=null,e.callbackPriority=0),a=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||a){a=Y.T,Y.T=null,i=G.p,G.p=2,g=He,He|=4;try{dv(e,t,n)}finally{He=g,G.p=i,Y.T=a}}dt=1,Pd(),Id(),Kd()}}function Pd(){if(dt===1){dt=0;var e=$n,t=os,n=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||n){n=Y.T,Y.T=null;var a=G.p;G.p=2;var i=He;He|=4;try{Cd(t,e);var o=no,g=Mc(e.containerInfo),T=o.focusedElem,D=o.selectionRange;if(g!==T&&T&&T.ownerDocument&&Rc(T.ownerDocument.documentElement,T)){if(D!==null&&qr(T)){var Q=D.start,se=D.end;if(se===void 0&&(se=Q),"selectionStart"in T)T.selectionStart=Q,T.selectionEnd=Math.min(se,T.value.length);else{var fe=T.ownerDocument||document,P=fe&&fe.defaultView||window;if(P.getSelection){var X=P.getSelection(),_e=T.textContent.length,Je=Math.min(D.start,_e),Ze=D.end===void 0?Je:Math.min(D.end,_e);!X.extend&&Je>Ze&&(g=Ze,Ze=Je,Je=g);var H=Oc(T,Je),k=Oc(T,Ze);if(H&&k&&(X.rangeCount!==1||X.anchorNode!==H.node||X.anchorOffset!==H.offset||X.focusNode!==k.node||X.focusOffset!==k.offset)){var V=fe.createRange();V.setStart(H.node,H.offset),X.removeAllRanges(),Je>Ze?(X.addRange(V),X.extend(k.node,k.offset)):(V.setEnd(k.node,k.offset),X.addRange(V))}}}}for(fe=[],X=T;X=X.parentNode;)X.nodeType===1&&fe.push({element:X,left:X.scrollLeft,top:X.scrollTop});for(typeof T.focus=="function"&&T.focus(),T=0;T<fe.length;T++){var ue=fe[T];ue.element.scrollLeft=ue.left,ue.element.scrollTop=ue.top}}zl=!!to,no=to=null}finally{He=i,G.p=a,Y.T=n}}e.current=t,dt=2}}function Id(){if(dt===2){dt=0;var e=$n,t=os,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=Y.T,Y.T=null;var a=G.p;G.p=2;var i=He;He|=4;try{Sd(e,t.alternate,t)}finally{He=i,G.p=a,Y.T=n}}dt=3}}function Kd(){if(dt===4||dt===3){dt=0,he();var e=$n,t=os,n=Rn,a=Ld;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?dt=5:(dt=0,os=$n=null,Xd(e,e.pendingLanes));var i=e.pendingLanes;if(i===0&&(Xn=null),ur(n),t=t.stateNode,mt&&typeof mt.onCommitFiberRoot=="function")try{mt.onCommitFiberRoot(Pe,t,void 0,(t.current.flags&128)===128)}catch{}if(a!==null){t=Y.T,i=G.p,G.p=2,Y.T=null;try{for(var o=e.onRecoverableError,g=0;g<a.length;g++){var T=a[g];o(T.value,{componentStack:T.stack})}}finally{Y.T=t,G.p=i}}(Rn&3)!==0&&jl(),dn(e),i=e.pendingLanes,(n&261930)!==0&&(i&42)!==0?e===Gu?si++:(si=0,Gu=e):si=0,ii(0)}}function Xd(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Bs(t)))}function jl(){return Pd(),Id(),Kd(),$d()}function $d(){if(dt!==5)return!1;var e=$n,t=Uu;Uu=0;var n=ur(Rn),a=Y.T,i=G.p;try{G.p=32>n?32:n,Y.T=null,n=Hu,Hu=null;var o=$n,g=Rn;if(dt=0,os=$n=null,Rn=0,(He&6)!==0)throw Error(r(331));var T=He;if(He|=4,Md(o.current),wd(o,o.current,g,n),He=T,ii(0,!1),mt&&typeof mt.onPostCommitFiberRoot=="function")try{mt.onPostCommitFiberRoot(Pe,o)}catch{}return!0}finally{G.p=i,Y.T=a,Xd(e,t)}}function Wd(e,t,n){t=Pt(n,t),t=yu(e.stateNode,t,2),e=Vn(e,t,2),e!==null&&(Es(e,2),dn(e))}function Fe(e,t,n){if(e.tag===3)Wd(e,e,n);else for(;t!==null;){if(t.tag===3){Wd(t,e,n);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(Xn===null||!Xn.has(a))){e=Pt(n,e),n=ed(2),a=Vn(t,n,2),a!==null&&(td(n,a,t,e),Es(a,2),dn(a));break}}t=t.return}}function Vu(e,t,n){var a=e.pingCache;if(a===null){a=e.pingCache=new hv;var i=new Set;a.set(t,i)}else i=a.get(t),i===void 0&&(i=new Set,a.set(t,i));i.has(n)||(Nu=!0,i.add(n),e=yv.bind(null,e,t,n),t.then(e,e))}function yv(e,t,n){var a=e.pingCache;a!==null&&a.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Ie===e&&(Le&n)===n&&(it===4||it===3&&(Le&62914560)===Le&&300>ve()-gl?(He&2)===0&&cs(e,0):ku|=n,us===Le&&(us=0)),dn(e)}function em(e,t){t===0&&(t=Zo()),e=va(e,t),e!==null&&(Es(e,t),dn(e))}function _v(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),em(e,n)}function jv(e,t){var n=0;switch(e.tag){case 31:case 13:var a=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(r(314))}a!==null&&a.delete(t),em(e,n)}function Sv(e,t){return de(e,t)}var Sl=null,ds=null,Qu=!1,xl=!1,Zu=!1,ea=0;function dn(e){e!==ds&&e.next===null&&(ds===null?Sl=ds=e:ds=ds.next=e),xl=!0,Qu||(Qu=!0,Ev())}function ii(e,t){if(!Zu&&xl){Zu=!0;do for(var n=!1,a=Sl;a!==null;){if(e!==0){var i=a.pendingLanes;if(i===0)var o=0;else{var g=a.suspendedLanes,T=a.pingedLanes;o=(1<<31-nt(42|e)+1)-1,o&=i&~(g&~T),o=o&201326741?o&201326741|1:o?o|2:0}o!==0&&(n=!0,sm(a,o))}else o=Le,o=Ci(a,a===Ie?o:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(o&3)===0||xs(a,o)||(n=!0,sm(a,o));a=a.next}while(n);Zu=!1}}function xv(){tm()}function tm(){xl=Qu=!1;var e=0;ea!==0&&Dv()&&(e=ea);for(var t=ve(),n=null,a=Sl;a!==null;){var i=a.next,o=nm(a,t);o===0?(a.next=null,n===null?Sl=i:n.next=i,i===null&&(ds=n)):(n=a,(e!==0||(o&3)!==0)&&(xl=!0)),a=i}dt!==0&&dt!==5||ii(e),ea!==0&&(ea=0)}function nm(e,t){for(var n=e.suspendedLanes,a=e.pingedLanes,i=e.expirationTimes,o=e.pendingLanes&-62914561;0<o;){var g=31-nt(o),T=1<<g,D=i[g];D===-1?((T&n)===0||(T&a)!==0)&&(i[g]=Xh(T,t)):D<=t&&(e.expiredLanes|=T),o&=~T}if(t=Ie,n=Le,n=Ci(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,n===0||e===t&&(Ye===2||Ye===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&pe(a),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||xs(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(a!==null&&pe(a),ur(n)){case 2:case 8:n=Ge;break;case 32:n=Me;break;case 268435456:n=Ln;break;default:n=Me}return a=am.bind(null,e),n=de(n,a),e.callbackPriority=t,e.callbackNode=n,t}return a!==null&&a!==null&&pe(a),e.callbackPriority=2,e.callbackNode=null,2}function am(e,t){if(dt!==0&&dt!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(jl()&&e.callbackNode!==n)return null;var a=Le;return a=Ci(e,e===Ie?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(kd(e,a,t),nm(e,ve()),e.callbackNode!=null&&e.callbackNode===n?am.bind(null,e):null)}function sm(e,t){if(jl())return null;kd(e,t,!0)}function Ev(){Nv(function(){(He&6)!==0?de(Te,xv):tm()})}function Pu(){if(ea===0){var e=Xa;e===0&&(e=Ra,Ra<<=1,(Ra&261888)===0&&(Ra=256)),ea=e}return ea}function im(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Ri(""+e)}function lm(e,t){var n=t.ownerDocument.createElement("input");return n.name=t.name,n.value=t.value,e.id&&n.setAttribute("form",e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function Tv(e,t,n,a,i){if(t==="submit"&&n&&n.stateNode===i){var o=im((i[Ct]||null).action),g=a.submitter;g&&(t=(t=g[Ct]||null)?im(t.formAction):g.getAttribute("formAction"),t!==null&&(o=t,g=null));var T=new Li("action","action",null,a,i);e.push({event:T,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(ea!==0){var D=g?lm(i,g):new FormData(i);pu(n,{pending:!0,data:D,method:i.method,action:o},null,D)}}else typeof o=="function"&&(T.preventDefault(),D=g?lm(i,g):new FormData(i),pu(n,{pending:!0,data:D,method:i.method,action:o},o,D))},currentTarget:i}]})}}for(var Iu=0;Iu<Or.length;Iu++){var Ku=Or[Iu],qv=Ku.toLowerCase(),Cv=Ku[0].toUpperCase()+Ku.slice(1);nn(qv,"on"+Cv)}nn(Lc,"onAnimationEnd"),nn(Nc,"onAnimationIteration"),nn(kc,"onAnimationStart"),nn("dblclick","onDoubleClick"),nn("focusin","onFocus"),nn("focusout","onBlur"),nn(Fg,"onTransitionRun"),nn(Vg,"onTransitionStart"),nn(Qg,"onTransitionCancel"),nn(Bc,"onTransitionEnd"),Na("onMouseEnter",["mouseout","mouseover"]),Na("onMouseLeave",["mouseout","mouseover"]),Na("onPointerEnter",["pointerout","pointerover"]),Na("onPointerLeave",["pointerout","pointerover"]),ma("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ma("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ma("onBeforeInput",["compositionend","keypress","textInput","paste"]),ma("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ma("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ma("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var li="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Jv=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(li));function rm(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var a=e[n],i=a.event;a=a.listeners;e:{var o=void 0;if(t)for(var g=a.length-1;0<=g;g--){var T=a[g],D=T.instance,Q=T.currentTarget;if(T=T.listener,D!==o&&i.isPropagationStopped())break e;o=T,i.currentTarget=Q;try{o(i)}catch(se){Bi(se)}i.currentTarget=null,o=D}else for(g=0;g<a.length;g++){if(T=a[g],D=T.instance,Q=T.currentTarget,T=T.listener,D!==o&&i.isPropagationStopped())break e;o=T,i.currentTarget=Q;try{o(i)}catch(se){Bi(se)}i.currentTarget=null,o=D}}}}function De(e,t){var n=t[or];n===void 0&&(n=t[or]=new Set);var a=e+"__bubble";n.has(a)||(um(t,e,2,!1),n.add(a))}function Xu(e,t,n){var a=0;t&&(a|=4),um(n,e,a,t)}var El="_reactListening"+Math.random().toString(36).slice(2);function $u(e){if(!e[El]){e[El]=!0,ec.forEach(function(n){n!=="selectionchange"&&(Jv.has(n)||Xu(n,!1,e),Xu(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[El]||(t[El]=!0,Xu("selectionchange",!1,t))}}function um(e,t,n,a){switch(Nm(t)){case 2:var i=aA;break;case 8:i=sA;break;default:i=po}n=i.bind(null,t,n,e),i=void 0,!Ar||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),a?i!==void 0?e.addEventListener(t,n,{capture:!0,passive:i}):e.addEventListener(t,n,!0):i!==void 0?e.addEventListener(t,n,{passive:i}):e.addEventListener(t,n,!1)}function Wu(e,t,n,a,i){var o=a;if((t&1)===0&&(t&2)===0&&a!==null)e:for(;;){if(a===null)return;var g=a.tag;if(g===3||g===4){var T=a.stateNode.containerInfo;if(T===i)break;if(g===4)for(g=a.return;g!==null;){var D=g.tag;if((D===3||D===4)&&g.stateNode.containerInfo===i)return;g=g.return}for(;T!==null;){if(g=za(T),g===null)return;if(D=g.tag,D===5||D===6||D===26||D===27){a=o=g;continue e}T=T.parentNode}}a=a.return}dc(function(){var Q=o,se=gr(n),fe=[];e:{var P=Uc.get(e);if(P!==void 0){var X=Li,_e=e;switch(e){case"keypress":if(zi(n)===0)break e;case"keydown":case"keyup":X=jg;break;case"focusin":_e="focus",X=jr;break;case"focusout":_e="blur",X=jr;break;case"beforeblur":case"afterblur":X=jr;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":X=hc;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":X=cg;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":X=Eg;break;case Lc:case Nc:case kc:X=mg;break;case Bc:X=qg;break;case"scroll":case"scrollend":X=ug;break;case"wheel":X=Jg;break;case"copy":case"cut":case"paste":X=hg;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":X=vc;break;case"toggle":case"beforetoggle":X=Og}var Je=(t&4)!==0,Ze=!Je&&(e==="scroll"||e==="scrollend"),H=Je?P!==null?P+"Capture":null:P;Je=[];for(var k=Q,V;k!==null;){var ue=k;if(V=ue.stateNode,ue=ue.tag,ue!==5&&ue!==26&&ue!==27||V===null||H===null||(ue=Cs(k,H),ue!=null&&Je.push(ri(k,ue,V))),Ze)break;k=k.return}0<Je.length&&(P=new X(P,_e,null,n,se),fe.push({event:P,listeners:Je}))}}if((t&7)===0){e:{if(P=e==="mouseover"||e==="pointerover",X=e==="mouseout"||e==="pointerout",P&&n!==hr&&(_e=n.relatedTarget||n.fromElement)&&(za(_e)||_e[Ma]))break e;if((X||P)&&(P=se.window===se?se:(P=se.ownerDocument)?P.defaultView||P.parentWindow:window,X?(_e=n.relatedTarget||n.toElement,X=Q,_e=_e?za(_e):null,_e!==null&&(Ze=f(_e),Je=_e.tag,_e!==Ze||Je!==5&&Je!==27&&Je!==6)&&(_e=null)):(X=null,_e=Q),X!==_e)){if(Je=hc,ue="onMouseLeave",H="onMouseEnter",k="mouse",(e==="pointerout"||e==="pointerover")&&(Je=vc,ue="onPointerLeave",H="onPointerEnter",k="pointer"),Ze=X==null?P:qs(X),V=_e==null?P:qs(_e),P=new Je(ue,k+"leave",X,n,se),P.target=Ze,P.relatedTarget=V,ue=null,za(se)===Q&&(Je=new Je(H,k+"enter",_e,n,se),Je.target=V,Je.relatedTarget=Ze,ue=Je),Ze=ue,X&&_e)t:{for(Je=wv,H=X,k=_e,V=0,ue=H;ue;ue=Je(ue))V++;ue=0;for(var qe=k;qe;qe=Je(qe))ue++;for(;0<V-ue;)H=Je(H),V--;for(;0<ue-V;)k=Je(k),ue--;for(;V--;){if(H===k||k!==null&&H===k.alternate){Je=H;break t}H=Je(H),k=Je(k)}Je=null}else Je=null;X!==null&&om(fe,P,X,Je,!1),_e!==null&&Ze!==null&&om(fe,Ze,_e,Je,!0)}}e:{if(P=Q?qs(Q):window,X=P.nodeName&&P.nodeName.toLowerCase(),X==="select"||X==="input"&&P.type==="file")var Be=Ec;else if(Sc(P))if(Tc)Be=Hg;else{Be=Bg;var je=kg}else X=P.nodeName,!X||X.toLowerCase()!=="input"||P.type!=="checkbox"&&P.type!=="radio"?Q&&pr(Q.elementType)&&(Be=Ec):Be=Ug;if(Be&&(Be=Be(e,Q))){xc(fe,Be,n,se);break e}je&&je(e,P,Q),e==="focusout"&&Q&&P.type==="number"&&Q.memoizedProps.value!=null&&mr(P,"number",P.value)}switch(je=Q?qs(Q):window,e){case"focusin":(Sc(je)||je.contentEditable==="true")&&(Ya=je,Cr=Q,Ls=null);break;case"focusout":Ls=Cr=Ya=null;break;case"mousedown":Jr=!0;break;case"contextmenu":case"mouseup":case"dragend":Jr=!1,zc(fe,n,se);break;case"selectionchange":if(Yg)break;case"keydown":case"keyup":zc(fe,n,se)}var Re;if(xr)e:{switch(e){case"compositionstart":var Ne="onCompositionStart";break e;case"compositionend":Ne="onCompositionEnd";break e;case"compositionupdate":Ne="onCompositionUpdate";break e}Ne=void 0}else Ga?_c(e,n)&&(Ne="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(Ne="onCompositionStart");Ne&&(Ac&&n.locale!=="ko"&&(Ga||Ne!=="onCompositionStart"?Ne==="onCompositionEnd"&&Ga&&(Re=mc()):(kn=se,br="value"in kn?kn.value:kn.textContent,Ga=!0)),je=Tl(Q,Ne),0<je.length&&(Ne=new gc(Ne,e,null,n,se),fe.push({event:Ne,listeners:je}),Re?Ne.data=Re:(Re=jc(n),Re!==null&&(Ne.data=Re)))),(Re=Mg?zg(e,n):Dg(e,n))&&(Ne=Tl(Q,"onBeforeInput"),0<Ne.length&&(je=new gc("onBeforeInput","beforeinput",null,n,se),fe.push({event:je,listeners:Ne}),je.data=Re)),Tv(fe,e,Q,n,se)}rm(fe,t)})}function ri(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Tl(e,t){for(var n=t+"Capture",a=[];e!==null;){var i=e,o=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||o===null||(i=Cs(e,n),i!=null&&a.unshift(ri(e,i,o)),i=Cs(e,t),i!=null&&a.push(ri(e,i,o))),e.tag===3)return a;e=e.return}return[]}function wv(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function om(e,t,n,a,i){for(var o=t._reactName,g=[];n!==null&&n!==a;){var T=n,D=T.alternate,Q=T.stateNode;if(T=T.tag,D!==null&&D===a)break;T!==5&&T!==26&&T!==27||Q===null||(D=Q,i?(Q=Cs(n,o),Q!=null&&g.unshift(ri(n,Q,D))):i||(Q=Cs(n,o),Q!=null&&g.push(ri(n,Q,D)))),n=n.return}g.length!==0&&e.push({event:t,listeners:g})}var Ov=/\r\n?/g,Rv=/\u0000|\uFFFD/g;function cm(e){return(typeof e=="string"?e:""+e).replace(Ov,`
`).replace(Rv,"")}function fm(e,t){return t=cm(t),cm(e)===t}function Qe(e,t,n,a,i,o){switch(n){case"children":typeof a=="string"?t==="body"||t==="textarea"&&a===""||Ba(e,a):(typeof a=="number"||typeof a=="bigint")&&t!=="body"&&Ba(e,""+a);break;case"className":wi(e,"class",a);break;case"tabIndex":wi(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":wi(e,n,a);break;case"style":cc(e,a,o);break;case"data":if(t!=="object"){wi(e,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=Ri(""+a),e.setAttribute(n,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof o=="function"&&(n==="formAction"?(t!=="input"&&Qe(e,t,"name",i.name,i,null),Qe(e,t,"formEncType",i.formEncType,i,null),Qe(e,t,"formMethod",i.formMethod,i,null),Qe(e,t,"formTarget",i.formTarget,i,null)):(Qe(e,t,"encType",i.encType,i,null),Qe(e,t,"method",i.method,i,null),Qe(e,t,"target",i.target,i,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=Ri(""+a),e.setAttribute(n,a);break;case"onClick":a!=null&&(e.onclick=vn);break;case"onScroll":a!=null&&De("scroll",e);break;case"onScrollEnd":a!=null&&De("scrollend",e);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(r(61));if(n=a.__html,n!=null){if(i.children!=null)throw Error(r(60));e.innerHTML=n}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}n=Ri(""+a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""+a):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":a===!0?e.setAttribute(n,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(n,a):e.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(n):e.setAttribute(n,a);break;case"popover":De("beforetoggle",e),De("toggle",e),Ji(e,"popover",a);break;case"xlinkActuate":gn(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":gn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":gn(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":gn(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":gn(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":gn(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":gn(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":gn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":gn(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Ji(e,"is",a);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=lg.get(n)||n,Ji(e,n,a))}}function eo(e,t,n,a,i,o){switch(n){case"style":cc(e,a,o);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(r(61));if(n=a.__html,n!=null){if(i.children!=null)throw Error(r(60));e.innerHTML=n}}break;case"children":typeof a=="string"?Ba(e,a):(typeof a=="number"||typeof a=="bigint")&&Ba(e,""+a);break;case"onScroll":a!=null&&De("scroll",e);break;case"onScrollEnd":a!=null&&De("scrollend",e);break;case"onClick":a!=null&&(e.onclick=vn);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!tc.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(i=n.endsWith("Capture"),t=n.slice(2,i?n.length-7:void 0),o=e[Ct]||null,o=o!=null?o[n]:null,typeof o=="function"&&e.removeEventListener(t,o,i),typeof a=="function")){typeof o!="function"&&o!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,a,i);break e}n in e?e[n]=a:a===!0?e.setAttribute(n,""):Ji(e,n,a)}}}function yt(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":De("error",e),De("load",e);var a=!1,i=!1,o;for(o in n)if(n.hasOwnProperty(o)){var g=n[o];if(g!=null)switch(o){case"src":a=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,t));default:Qe(e,t,o,g,n,null)}}i&&Qe(e,t,"srcSet",n.srcSet,n,null),a&&Qe(e,t,"src",n.src,n,null);return;case"input":De("invalid",e);var T=o=g=i=null,D=null,Q=null;for(a in n)if(n.hasOwnProperty(a)){var se=n[a];if(se!=null)switch(a){case"name":i=se;break;case"type":g=se;break;case"checked":D=se;break;case"defaultChecked":Q=se;break;case"value":o=se;break;case"defaultValue":T=se;break;case"children":case"dangerouslySetInnerHTML":if(se!=null)throw Error(r(137,t));break;default:Qe(e,t,a,se,n,null)}}lc(e,o,T,D,Q,g,i,!1);return;case"select":De("invalid",e),a=g=o=null;for(i in n)if(n.hasOwnProperty(i)&&(T=n[i],T!=null))switch(i){case"value":o=T;break;case"defaultValue":g=T;break;case"multiple":a=T;default:Qe(e,t,i,T,n,null)}t=o,n=g,e.multiple=!!a,t!=null?ka(e,!!a,t,!1):n!=null&&ka(e,!!a,n,!0);return;case"textarea":De("invalid",e),o=i=a=null;for(g in n)if(n.hasOwnProperty(g)&&(T=n[g],T!=null))switch(g){case"value":a=T;break;case"defaultValue":i=T;break;case"children":o=T;break;case"dangerouslySetInnerHTML":if(T!=null)throw Error(r(91));break;default:Qe(e,t,g,T,n,null)}uc(e,a,i,o);return;case"option":for(D in n)if(n.hasOwnProperty(D)&&(a=n[D],a!=null))switch(D){case"selected":e.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:Qe(e,t,D,a,n,null)}return;case"dialog":De("beforetoggle",e),De("toggle",e),De("cancel",e),De("close",e);break;case"iframe":case"object":De("load",e);break;case"video":case"audio":for(a=0;a<li.length;a++)De(li[a],e);break;case"image":De("error",e),De("load",e);break;case"details":De("toggle",e);break;case"embed":case"source":case"link":De("error",e),De("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Q in n)if(n.hasOwnProperty(Q)&&(a=n[Q],a!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,t));default:Qe(e,t,Q,a,n,null)}return;default:if(pr(t)){for(se in n)n.hasOwnProperty(se)&&(a=n[se],a!==void 0&&eo(e,t,se,a,n,void 0));return}}for(T in n)n.hasOwnProperty(T)&&(a=n[T],a!=null&&Qe(e,t,T,a,n,null))}function Mv(e,t,n,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,o=null,g=null,T=null,D=null,Q=null,se=null;for(X in n){var fe=n[X];if(n.hasOwnProperty(X)&&fe!=null)switch(X){case"checked":break;case"value":break;case"defaultValue":D=fe;default:a.hasOwnProperty(X)||Qe(e,t,X,null,a,fe)}}for(var P in a){var X=a[P];if(fe=n[P],a.hasOwnProperty(P)&&(X!=null||fe!=null))switch(P){case"type":o=X;break;case"name":i=X;break;case"checked":Q=X;break;case"defaultChecked":se=X;break;case"value":g=X;break;case"defaultValue":T=X;break;case"children":case"dangerouslySetInnerHTML":if(X!=null)throw Error(r(137,t));break;default:X!==fe&&Qe(e,t,P,X,a,fe)}}dr(e,g,T,D,Q,se,o,i);return;case"select":X=g=T=P=null;for(o in n)if(D=n[o],n.hasOwnProperty(o)&&D!=null)switch(o){case"value":break;case"multiple":X=D;default:a.hasOwnProperty(o)||Qe(e,t,o,null,a,D)}for(i in a)if(o=a[i],D=n[i],a.hasOwnProperty(i)&&(o!=null||D!=null))switch(i){case"value":P=o;break;case"defaultValue":T=o;break;case"multiple":g=o;default:o!==D&&Qe(e,t,i,o,a,D)}t=T,n=g,a=X,P!=null?ka(e,!!n,P,!1):!!a!=!!n&&(t!=null?ka(e,!!n,t,!0):ka(e,!!n,n?[]:"",!1));return;case"textarea":X=P=null;for(T in n)if(i=n[T],n.hasOwnProperty(T)&&i!=null&&!a.hasOwnProperty(T))switch(T){case"value":break;case"children":break;default:Qe(e,t,T,null,a,i)}for(g in a)if(i=a[g],o=n[g],a.hasOwnProperty(g)&&(i!=null||o!=null))switch(g){case"value":P=i;break;case"defaultValue":X=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(r(91));break;default:i!==o&&Qe(e,t,g,i,a,o)}rc(e,P,X);return;case"option":for(var _e in n)if(P=n[_e],n.hasOwnProperty(_e)&&P!=null&&!a.hasOwnProperty(_e))switch(_e){case"selected":e.selected=!1;break;default:Qe(e,t,_e,null,a,P)}for(D in a)if(P=a[D],X=n[D],a.hasOwnProperty(D)&&P!==X&&(P!=null||X!=null))switch(D){case"selected":e.selected=P&&typeof P!="function"&&typeof P!="symbol";break;default:Qe(e,t,D,P,a,X)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Je in n)P=n[Je],n.hasOwnProperty(Je)&&P!=null&&!a.hasOwnProperty(Je)&&Qe(e,t,Je,null,a,P);for(Q in a)if(P=a[Q],X=n[Q],a.hasOwnProperty(Q)&&P!==X&&(P!=null||X!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":if(P!=null)throw Error(r(137,t));break;default:Qe(e,t,Q,P,a,X)}return;default:if(pr(t)){for(var Ze in n)P=n[Ze],n.hasOwnProperty(Ze)&&P!==void 0&&!a.hasOwnProperty(Ze)&&eo(e,t,Ze,void 0,a,P);for(se in a)P=a[se],X=n[se],!a.hasOwnProperty(se)||P===X||P===void 0&&X===void 0||eo(e,t,se,P,a,X);return}}for(var H in n)P=n[H],n.hasOwnProperty(H)&&P!=null&&!a.hasOwnProperty(H)&&Qe(e,t,H,null,a,P);for(fe in a)P=a[fe],X=n[fe],!a.hasOwnProperty(fe)||P===X||P==null&&X==null||Qe(e,t,fe,P,a,X)}function dm(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function zv(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),a=0;a<n.length;a++){var i=n[a],o=i.transferSize,g=i.initiatorType,T=i.duration;if(o&&T&&dm(g)){for(g=0,T=i.responseEnd,a+=1;a<n.length;a++){var D=n[a],Q=D.startTime;if(Q>T)break;var se=D.transferSize,fe=D.initiatorType;se&&dm(fe)&&(D=D.responseEnd,g+=se*(D<T?1:(T-Q)/(D-Q)))}if(--a,t+=8*(o+g)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var to=null,no=null;function ql(e){return e.nodeType===9?e:e.ownerDocument}function mm(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function pm(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function ao(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var so=null;function Dv(){var e=window.event;return e&&e.type==="popstate"?e===so?!1:(so=e,!0):(so=null,!1)}var hm=typeof setTimeout=="function"?setTimeout:void 0,Lv=typeof clearTimeout=="function"?clearTimeout:void 0,gm=typeof Promise=="function"?Promise:void 0,Nv=typeof queueMicrotask=="function"?queueMicrotask:typeof gm<"u"?function(e){return gm.resolve(null).then(e).catch(kv)}:hm;function kv(e){setTimeout(function(){throw e})}function ta(e){return e==="head"}function vm(e,t){var n=t,a=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"||n==="/&"){if(a===0){e.removeChild(i),gs(t);return}a--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")a++;else if(n==="html")ui(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,ui(n);for(var o=n.firstChild;o;){var g=o.nextSibling,T=o.nodeName;o[Ts]||T==="SCRIPT"||T==="STYLE"||T==="LINK"&&o.rel.toLowerCase()==="stylesheet"||n.removeChild(o),o=g}}else n==="body"&&ui(e.ownerDocument.body);n=i}while(n);gs(t)}function Am(e,t){var n=e;e=0;do{var a=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=a}while(n)}function io(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":io(n),cr(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function Bv(e,t,n,a){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[Ts])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(o=e.getAttribute("rel"),o==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(o!==i.rel||e.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute("title")!==(i.title==null?null:i.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(o=e.getAttribute("src"),(o!==(i.src==null?null:i.src)||e.getAttribute("type")!==(i.type==null?null:i.type)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&o&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var o=i.name==null?null:""+i.name;if(i.type==="hidden"&&e.getAttribute("name")===o)return e}else return e;if(e=Wt(e.nextSibling),e===null)break}return null}function Uv(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Wt(e.nextSibling),e===null))return null;return e}function bm(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Wt(e.nextSibling),e===null))return null;return e}function lo(e){return e.data==="$?"||e.data==="$~"}function ro(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Hv(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var a=function(){t(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function Wt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var uo=null;function ym(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return Wt(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function _m(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function jm(e,t,n){switch(t=ql(n),e){case"html":if(e=t.documentElement,!e)throw Error(r(452));return e;case"head":if(e=t.head,!e)throw Error(r(453));return e;case"body":if(e=t.body,!e)throw Error(r(454));return e;default:throw Error(r(451))}}function ui(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);cr(e)}var en=new Map,Sm=new Set;function Cl(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Mn=G.d;G.d={f:Gv,r:Yv,D:Fv,C:Vv,L:Qv,m:Zv,X:Iv,S:Pv,M:Kv};function Gv(){var e=Mn.f(),t=bl();return e||t}function Yv(e){var t=Da(e);t!==null&&t.tag===5&&t.type==="form"?Uf(t):Mn.r(e)}var ms=typeof document>"u"?null:document;function xm(e,t,n){var a=ms;if(a&&typeof t=="string"&&t){var i=Qt(t);i='link[rel="'+e+'"][href="'+i+'"]',typeof n=="string"&&(i+='[crossorigin="'+n+'"]'),Sm.has(i)||(Sm.add(i),e={rel:e,crossOrigin:n,href:t},a.querySelector(i)===null&&(t=a.createElement("link"),yt(t,"link",e),pt(t),a.head.appendChild(t)))}}function Fv(e){Mn.D(e),xm("dns-prefetch",e,null)}function Vv(e,t){Mn.C(e,t),xm("preconnect",e,t)}function Qv(e,t,n){Mn.L(e,t,n);var a=ms;if(a&&e&&t){var i='link[rel="preload"][as="'+Qt(t)+'"]';t==="image"&&n&&n.imageSrcSet?(i+='[imagesrcset="'+Qt(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(i+='[imagesizes="'+Qt(n.imageSizes)+'"]')):i+='[href="'+Qt(e)+'"]';var o=i;switch(t){case"style":o=ps(e);break;case"script":o=hs(e)}en.has(o)||(e=A({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),en.set(o,e),a.querySelector(i)!==null||t==="style"&&a.querySelector(oi(o))||t==="script"&&a.querySelector(ci(o))||(t=a.createElement("link"),yt(t,"link",e),pt(t),a.head.appendChild(t)))}}function Zv(e,t){Mn.m(e,t);var n=ms;if(n&&e){var a=t&&typeof t.as=="string"?t.as:"script",i='link[rel="modulepreload"][as="'+Qt(a)+'"][href="'+Qt(e)+'"]',o=i;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":o=hs(e)}if(!en.has(o)&&(e=A({rel:"modulepreload",href:e},t),en.set(o,e),n.querySelector(i)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(ci(o)))return}a=n.createElement("link"),yt(a,"link",e),pt(a),n.head.appendChild(a)}}}function Pv(e,t,n){Mn.S(e,t,n);var a=ms;if(a&&e){var i=La(a).hoistableStyles,o=ps(e);t=t||"default";var g=i.get(o);if(!g){var T={loading:0,preload:null};if(g=a.querySelector(oi(o)))T.loading=5;else{e=A({rel:"stylesheet",href:e,"data-precedence":t},n),(n=en.get(o))&&oo(e,n);var D=g=a.createElement("link");pt(D),yt(D,"link",e),D._p=new Promise(function(Q,se){D.onload=Q,D.onerror=se}),D.addEventListener("load",function(){T.loading|=1}),D.addEventListener("error",function(){T.loading|=2}),T.loading|=4,Jl(g,t,a)}g={type:"stylesheet",instance:g,count:1,state:T},i.set(o,g)}}}function Iv(e,t){Mn.X(e,t);var n=ms;if(n&&e){var a=La(n).hoistableScripts,i=hs(e),o=a.get(i);o||(o=n.querySelector(ci(i)),o||(e=A({src:e,async:!0},t),(t=en.get(i))&&co(e,t),o=n.createElement("script"),pt(o),yt(o,"link",e),n.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},a.set(i,o))}}function Kv(e,t){Mn.M(e,t);var n=ms;if(n&&e){var a=La(n).hoistableScripts,i=hs(e),o=a.get(i);o||(o=n.querySelector(ci(i)),o||(e=A({src:e,async:!0,type:"module"},t),(t=en.get(i))&&co(e,t),o=n.createElement("script"),pt(o),yt(o,"link",e),n.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},a.set(i,o))}}function Em(e,t,n,a){var i=(i=ye.current)?Cl(i):null;if(!i)throw Error(r(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(t=ps(n.href),n=La(i).hoistableStyles,a=n.get(t),a||(a={type:"style",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=ps(n.href);var o=La(i).hoistableStyles,g=o.get(e);if(g||(i=i.ownerDocument||i,g={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},o.set(e,g),(o=i.querySelector(oi(e)))&&!o._p&&(g.instance=o,g.state.loading=5),en.has(e)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},en.set(e,n),o||Xv(i,e,n,g.state))),t&&a===null)throw Error(r(528,""));return g}if(t&&a!==null)throw Error(r(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=hs(n),n=La(i).hoistableScripts,a=n.get(t),a||(a={type:"script",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,e))}}function ps(e){return'href="'+Qt(e)+'"'}function oi(e){return'link[rel="stylesheet"]['+e+"]"}function Tm(e){return A({},e,{"data-precedence":e.precedence,precedence:null})}function Xv(e,t,n,a){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?a.loading=1:(t=e.createElement("link"),a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2}),yt(t,"link",n),pt(t),e.head.appendChild(t))}function hs(e){return'[src="'+Qt(e)+'"]'}function ci(e){return"script[async]"+e}function qm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var a=e.querySelector('style[data-href~="'+Qt(n.href)+'"]');if(a)return t.instance=a,pt(a),a;var i=A({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),pt(a),yt(a,"style",i),Jl(a,n.precedence,e),t.instance=a;case"stylesheet":i=ps(n.href);var o=e.querySelector(oi(i));if(o)return t.state.loading|=4,t.instance=o,pt(o),o;a=Tm(n),(i=en.get(i))&&oo(a,i),o=(e.ownerDocument||e).createElement("link"),pt(o);var g=o;return g._p=new Promise(function(T,D){g.onload=T,g.onerror=D}),yt(o,"link",a),t.state.loading|=4,Jl(o,n.precedence,e),t.instance=o;case"script":return o=hs(n.src),(i=e.querySelector(ci(o)))?(t.instance=i,pt(i),i):(a=n,(i=en.get(o))&&(a=A({},n),co(a,i)),e=e.ownerDocument||e,i=e.createElement("script"),pt(i),yt(i,"link",a),e.head.appendChild(i),t.instance=i);case"void":return null;default:throw Error(r(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(a=t.instance,t.state.loading|=4,Jl(a,n.precedence,e));return t.instance}function Jl(e,t,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=a.length?a[a.length-1]:null,o=i,g=0;g<a.length;g++){var T=a[g];if(T.dataset.precedence===t)o=T;else if(o!==i)break}o?o.parentNode.insertBefore(e,o.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function oo(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function co(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var wl=null;function Cm(e,t,n){if(wl===null){var a=new Map,i=wl=new Map;i.set(n,a)}else i=wl,a=i.get(n),a||(a=new Map,i.set(n,a));if(a.has(e))return a;for(a.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var o=n[i];if(!(o[Ts]||o[gt]||e==="link"&&o.getAttribute("rel")==="stylesheet")&&o.namespaceURI!=="http://www.w3.org/2000/svg"){var g=o.getAttribute(t)||"";g=e+g;var T=a.get(g);T?T.push(o):a.set(g,[o])}}return a}function Jm(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function $v(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function wm(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Wv(e,t,n,a){if(n.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var i=ps(a.href),o=t.querySelector(oi(i));if(o){t=o._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Ol.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=o,pt(o);return}o=t.ownerDocument||t,a=Tm(a),(i=en.get(i))&&oo(a,i),o=o.createElement("link"),pt(o);var g=o;g._p=new Promise(function(T,D){g.onload=T,g.onerror=D}),yt(o,"link",a),n.instance=o}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=Ol.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var fo=0;function eA(e,t){return e.stylesheets&&e.count===0&&Ml(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var a=setTimeout(function(){if(e.stylesheets&&Ml(e,e.stylesheets),e.unsuspend){var o=e.unsuspend;e.unsuspend=null,o()}},6e4+t);0<e.imgBytes&&fo===0&&(fo=62500*zv());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Ml(e,e.stylesheets),e.unsuspend)){var o=e.unsuspend;e.unsuspend=null,o()}},(e.imgBytes>fo?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(i)}}:null}function Ol(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Ml(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Rl=null;function Ml(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Rl=new Map,t.forEach(tA,e),Rl=null,Ol.call(e))}function tA(e,t){if(!(t.state.loading&4)){var n=Rl.get(e);if(n)var a=n.get(null);else{n=new Map,Rl.set(e,n);for(var i=e.querySelectorAll("link[data-precedence],style[data-precedence]"),o=0;o<i.length;o++){var g=i[o];(g.nodeName==="LINK"||g.getAttribute("media")!=="not all")&&(n.set(g.dataset.precedence,g),a=g)}a&&n.set(null,a)}i=t.instance,g=i.getAttribute("data-precedence"),o=n.get(g)||a,o===a&&n.set(null,i),n.set(g,i),this.count++,a=Ol.bind(this),i.addEventListener("load",a),i.addEventListener("error",a),o?o.parentNode.insertBefore(i,o.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var fi={$$typeof:w,Provider:null,Consumer:null,_currentValue:me,_currentValue2:me,_threadCount:0};function nA(e,t,n,a,i,o,g,T,D){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=lr(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=lr(0),this.hiddenUpdates=lr(null),this.identifierPrefix=a,this.onUncaughtError=i,this.onCaughtError=o,this.onRecoverableError=g,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=D,this.incompleteTransitions=new Map}function Om(e,t,n,a,i,o,g,T,D,Q,se,fe){return e=new nA(e,t,n,g,D,Q,se,fe,T),t=1,o===!0&&(t|=24),o=Lt(3,null,null,t),e.current=o,o.stateNode=e,t=Fr(),t.refCount++,e.pooledCache=t,t.refCount++,o.memoizedState={element:a,isDehydrated:n,cache:t},Pr(o),e}function Rm(e){return e?(e=Qa,e):Qa}function Mm(e,t,n,a,i,o){i=Rm(i),a.context===null?a.context=i:a.pendingContext=i,a=Fn(t),a.payload={element:n},o=o===void 0?null:o,o!==null&&(a.callback=o),n=Vn(e,a,t),n!==null&&(zt(n,e,t),Ys(n,e,t))}function zm(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function mo(e,t){zm(e,t),(e=e.alternate)&&zm(e,t)}function Dm(e){if(e.tag===13||e.tag===31){var t=va(e,67108864);t!==null&&zt(t,e,67108864),mo(e,67108864)}}function Lm(e){if(e.tag===13||e.tag===31){var t=Ht();t=rr(t);var n=va(e,t);n!==null&&zt(n,e,t),mo(e,t)}}var zl=!0;function aA(e,t,n,a){var i=Y.T;Y.T=null;var o=G.p;try{G.p=2,po(e,t,n,a)}finally{G.p=o,Y.T=i}}function sA(e,t,n,a){var i=Y.T;Y.T=null;var o=G.p;try{G.p=8,po(e,t,n,a)}finally{G.p=o,Y.T=i}}function po(e,t,n,a){if(zl){var i=ho(a);if(i===null)Wu(e,t,a,Dl,n),km(e,a);else if(lA(i,e,t,n,a))a.stopPropagation();else if(km(e,a),t&4&&-1<iA.indexOf(e)){for(;i!==null;){var o=Da(i);if(o!==null)switch(o.tag){case 3:if(o=o.stateNode,o.current.memoizedState.isDehydrated){var g=Ft(o.pendingLanes);if(g!==0){var T=o;for(T.pendingLanes|=2,T.entangledLanes|=2;g;){var D=1<<31-nt(g);T.entanglements[1]|=D,g&=~D}dn(o),(He&6)===0&&(vl=ve()+500,ii(0))}}break;case 31:case 13:T=va(o,2),T!==null&&zt(T,o,2),bl(),mo(o,2)}if(o=ho(a),o===null&&Wu(e,t,a,Dl,n),o===i)break;i=o}i!==null&&a.stopPropagation()}else Wu(e,t,a,null,n)}}function ho(e){return e=gr(e),go(e)}var Dl=null;function go(e){if(Dl=null,e=za(e),e!==null){var t=f(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=d(t),e!==null)return e;e=null}else if(n===31){if(e=m(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Dl=e,null}function Nm(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(ge()){case Te:return 2;case Ge:return 8;case Me:case qt:return 32;case Ln:return 268435456;default:return 32}default:return 32}}var vo=!1,na=null,aa=null,sa=null,di=new Map,mi=new Map,ia=[],iA="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function km(e,t){switch(e){case"focusin":case"focusout":na=null;break;case"dragenter":case"dragleave":aa=null;break;case"mouseover":case"mouseout":sa=null;break;case"pointerover":case"pointerout":di.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":mi.delete(t.pointerId)}}function pi(e,t,n,a,i,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:n,eventSystemFlags:a,nativeEvent:o,targetContainers:[i]},t!==null&&(t=Da(t),t!==null&&Dm(t)),e):(e.eventSystemFlags|=a,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function lA(e,t,n,a,i){switch(t){case"focusin":return na=pi(na,e,t,n,a,i),!0;case"dragenter":return aa=pi(aa,e,t,n,a,i),!0;case"mouseover":return sa=pi(sa,e,t,n,a,i),!0;case"pointerover":var o=i.pointerId;return di.set(o,pi(di.get(o)||null,e,t,n,a,i)),!0;case"gotpointercapture":return o=i.pointerId,mi.set(o,pi(mi.get(o)||null,e,t,n,a,i)),!0}return!1}function Bm(e){var t=za(e.target);if(t!==null){var n=f(t);if(n!==null){if(t=n.tag,t===13){if(t=d(n),t!==null){e.blockedOn=t,$o(e.priority,function(){Lm(n)});return}}else if(t===31){if(t=m(n),t!==null){e.blockedOn=t,$o(e.priority,function(){Lm(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ll(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=ho(e.nativeEvent);if(n===null){n=e.nativeEvent;var a=new n.constructor(n.type,n);hr=a,n.target.dispatchEvent(a),hr=null}else return t=Da(n),t!==null&&Dm(t),e.blockedOn=n,!1;t.shift()}return!0}function Um(e,t,n){Ll(e)&&n.delete(t)}function rA(){vo=!1,na!==null&&Ll(na)&&(na=null),aa!==null&&Ll(aa)&&(aa=null),sa!==null&&Ll(sa)&&(sa=null),di.forEach(Um),mi.forEach(Um)}function Nl(e,t){e.blockedOn===t&&(e.blockedOn=null,vo||(vo=!0,u.unstable_scheduleCallback(u.unstable_NormalPriority,rA)))}var kl=null;function Hm(e){kl!==e&&(kl=e,u.unstable_scheduleCallback(u.unstable_NormalPriority,function(){kl===e&&(kl=null);for(var t=0;t<e.length;t+=3){var n=e[t],a=e[t+1],i=e[t+2];if(typeof a!="function"){if(go(a||n)===null)continue;break}var o=Da(n);o!==null&&(e.splice(t,3),t-=3,pu(o,{pending:!0,data:i,method:n.method,action:a},a,i))}}))}function gs(e){function t(D){return Nl(D,e)}na!==null&&Nl(na,e),aa!==null&&Nl(aa,e),sa!==null&&Nl(sa,e),di.forEach(t),mi.forEach(t);for(var n=0;n<ia.length;n++){var a=ia[n];a.blockedOn===e&&(a.blockedOn=null)}for(;0<ia.length&&(n=ia[0],n.blockedOn===null);)Bm(n),n.blockedOn===null&&ia.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var i=n[a],o=n[a+1],g=i[Ct]||null;if(typeof o=="function")g||Hm(n);else if(g){var T=null;if(o&&o.hasAttribute("formAction")){if(i=o,g=o[Ct]||null)T=g.formAction;else if(go(i)!==null)continue}else T=g.action;typeof T=="function"?n[a+1]=T:(n.splice(a,3),a-=3),Hm(n)}}}function Gm(){function e(o){o.canIntercept&&o.info==="react-transition"&&o.intercept({handler:function(){return new Promise(function(g){return i=g})},focusReset:"manual",scroll:"manual"})}function t(){i!==null&&(i(),i=null),a||setTimeout(n,20)}function n(){if(!a&&!navigation.transition){var o=navigation.currentEntry;o&&o.url!=null&&navigation.navigate(o.url,{state:o.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,i=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),i!==null&&(i(),i=null)}}}function Ao(e){this._internalRoot=e}Bl.prototype.render=Ao.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(r(409));var n=t.current,a=Ht();Mm(n,a,e,t,null,null)},Bl.prototype.unmount=Ao.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Mm(e.current,2,null,e,null,null),bl(),t[Ma]=null}};function Bl(e){this._internalRoot=e}Bl.prototype.unstable_scheduleHydration=function(e){if(e){var t=Xo();e={blockedOn:null,target:e,priority:t};for(var n=0;n<ia.length&&t!==0&&t<ia[n].priority;n++);ia.splice(n,0,e),n===0&&Bm(e)}};var Ym=l.version;if(Ym!=="19.2.0")throw Error(r(527,Ym,"19.2.0"));G.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(r(188)):(e=Object.keys(e).join(","),Error(r(268,e)));return e=p(t),e=e!==null?v(e):null,e=e===null?null:e.stateNode,e};var uA={bundleType:0,version:"19.2.0",rendererPackageName:"react-dom",currentDispatcherRef:Y,reconcilerVersion:"19.2.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ul=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ul.isDisabled&&Ul.supportsFiber)try{Pe=Ul.inject(uA),mt=Ul}catch{}}return gi.createRoot=function(e,t){if(!c(e))throw Error(r(299));var n=!1,a="",i=Kf,o=Xf,g=$f;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(g=t.onRecoverableError)),t=Om(e,1,!1,null,null,n,a,null,i,o,g,Gm),e[Ma]=t.current,$u(e),new Ao(t)},gi.hydrateRoot=function(e,t,n){if(!c(e))throw Error(r(299));var a=!1,i="",o=Kf,g=Xf,T=$f,D=null;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onUncaughtError!==void 0&&(o=n.onUncaughtError),n.onCaughtError!==void 0&&(g=n.onCaughtError),n.onRecoverableError!==void 0&&(T=n.onRecoverableError),n.formState!==void 0&&(D=n.formState)),t=Om(e,1,!0,t,n??null,a,i,D,o,g,T,Gm),t.context=Rm(null),n=t.current,a=Ht(),a=rr(a),i=Fn(a),i.callback=null,Vn(n,i,a),n=a,t.current.lanes=n,Es(t,n),dn(t),e[Ma]=t.current,$u(e),new Bl(t)},gi.version="19.2.0",gi}var Wm;function AA(){if(Wm)return _o.exports;Wm=1;function u(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u)}catch(l){console.error(l)}}return u(),_o.exports=vA(),_o.exports}var bA=AA();const yA=ko(bA);var ep="popstate";function _A(u={}){function l(r,c){let{pathname:f,search:d,hash:m}=r.location;return Oo("",{pathname:f,search:d,hash:m},c.state&&c.state.usr||null,c.state&&c.state.key||"default")}function s(r,c){return typeof c=="string"?c:ji(c)}return SA(l,s,null,u)}function at(u,l){if(u===!1||u===null||typeof u>"u")throw new Error(l)}function rn(u,l){if(!u){typeof console<"u"&&console.warn(l);try{throw new Error(l)}catch{}}}function jA(){return Math.random().toString(36).substring(2,10)}function tp(u,l){return{usr:u.state,key:u.key,idx:l}}function Oo(u,l,s=null,r){return{pathname:typeof u=="string"?u:u.pathname,search:"",hash:"",...typeof l=="string"?js(l):l,state:s,key:l&&l.key||r||jA()}}function ji({pathname:u="/",search:l="",hash:s=""}){return l&&l!=="?"&&(u+=l.charAt(0)==="?"?l:"?"+l),s&&s!=="#"&&(u+=s.charAt(0)==="#"?s:"#"+s),u}function js(u){let l={};if(u){let s=u.indexOf("#");s>=0&&(l.hash=u.substring(s),u=u.substring(0,s));let r=u.indexOf("?");r>=0&&(l.search=u.substring(r),u=u.substring(0,r)),u&&(l.pathname=u)}return l}function SA(u,l,s,r={}){let{window:c=document.defaultView,v5Compat:f=!1}=r,d=c.history,m="POP",h=null,p=v();p==null&&(p=0,d.replaceState({...d.state,idx:p},""));function v(){return(d.state||{idx:null}).idx}function A(){m="POP";let C=v(),x=C==null?null:C-p;p=C,h&&h({action:m,location:S.location,delta:x})}function j(C,x){m="PUSH";let J=Oo(S.location,C,x);p=v()+1;let w=tp(J,p),L=S.createHref(J);try{d.pushState(w,"",L)}catch(N){if(N instanceof DOMException&&N.name==="DataCloneError")throw N;c.location.assign(L)}f&&h&&h({action:m,location:S.location,delta:1})}function y(C,x){m="REPLACE";let J=Oo(S.location,C,x);p=v();let w=tp(J,p),L=S.createHref(J);d.replaceState(w,"",L),f&&h&&h({action:m,location:S.location,delta:0})}function E(C){return xA(C)}let S={get action(){return m},get location(){return u(c,d)},listen(C){if(h)throw new Error("A history only accepts one active listener");return c.addEventListener(ep,A),h=C,()=>{c.removeEventListener(ep,A),h=null}},createHref(C){return l(c,C)},createURL:E,encodeLocation(C){let x=E(C);return{pathname:x.pathname,search:x.search,hash:x.hash}},push:j,replace:y,go(C){return d.go(C)}};return S}function xA(u,l=!1){let s="http://localhost";typeof window<"u"&&(s=window.location.origin!=="null"?window.location.origin:window.location.href),at(s,"No window.location.(origin|href) available to create URL");let r=typeof u=="string"?u:ji(u);return r=r.replace(/ $/,"%20"),!l&&r.startsWith("//")&&(r=s+r),new URL(r,s)}function Np(u,l,s="/"){return EA(u,l,s,!1)}function EA(u,l,s,r){let c=typeof l=="string"?js(l):l,f=Dn(c.pathname||"/",s);if(f==null)return null;let d=kp(u);TA(d);let m=null;for(let h=0;m==null&&h<d.length;++h){let p=NA(f);m=DA(d[h],p,r)}return m}function kp(u,l=[],s=[],r="",c=!1){let f=(d,m,h=c,p)=>{let v={relativePath:p===void 0?d.path||"":p,caseSensitive:d.caseSensitive===!0,childrenIndex:m,route:d};if(v.relativePath.startsWith("/")){if(!v.relativePath.startsWith(r)&&h)return;at(v.relativePath.startsWith(r),`Absolute route path "${v.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),v.relativePath=v.relativePath.slice(r.length)}let A=zn([r,v.relativePath]),j=s.concat(v);d.children&&d.children.length>0&&(at(d.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${A}".`),kp(d.children,l,j,A,h)),!(d.path==null&&!d.index)&&l.push({path:A,score:MA(A,d.index),routesMeta:j})};return u.forEach((d,m)=>{if(d.path===""||!d.path?.includes("?"))f(d,m);else for(let h of Bp(d.path))f(d,m,!0,h)}),l}function Bp(u){let l=u.split("/");if(l.length===0)return[];let[s,...r]=l,c=s.endsWith("?"),f=s.replace(/\?$/,"");if(r.length===0)return c?[f,""]:[f];let d=Bp(r.join("/")),m=[];return m.push(...d.map(h=>h===""?f:[f,h].join("/"))),c&&m.push(...d),m.map(h=>u.startsWith("/")&&h===""?"/":h)}function TA(u){u.sort((l,s)=>l.score!==s.score?s.score-l.score:zA(l.routesMeta.map(r=>r.childrenIndex),s.routesMeta.map(r=>r.childrenIndex)))}var qA=/^:[\w-]+$/,CA=3,JA=2,wA=1,OA=10,RA=-2,np=u=>u==="*";function MA(u,l){let s=u.split("/"),r=s.length;return s.some(np)&&(r+=RA),l&&(r+=JA),s.filter(c=>!np(c)).reduce((c,f)=>c+(qA.test(f)?CA:f===""?wA:OA),r)}function zA(u,l){return u.length===l.length&&u.slice(0,-1).every((r,c)=>r===l[c])?u[u.length-1]-l[l.length-1]:0}function DA(u,l,s=!1){let{routesMeta:r}=u,c={},f="/",d=[];for(let m=0;m<r.length;++m){let h=r[m],p=m===r.length-1,v=f==="/"?l:l.slice(f.length)||"/",A=Il({path:h.relativePath,caseSensitive:h.caseSensitive,end:p},v),j=h.route;if(!A&&p&&s&&!r[r.length-1].route.index&&(A=Il({path:h.relativePath,caseSensitive:h.caseSensitive,end:!1},v)),!A)return null;Object.assign(c,A.params),d.push({params:c,pathname:zn([f,A.pathname]),pathnameBase:GA(zn([f,A.pathnameBase])),route:j}),A.pathnameBase!=="/"&&(f=zn([f,A.pathnameBase]))}return d}function Il(u,l){typeof u=="string"&&(u={path:u,caseSensitive:!1,end:!0});let[s,r]=LA(u.path,u.caseSensitive,u.end),c=l.match(s);if(!c)return null;let f=c[0],d=f.replace(/(.)\/+$/,"$1"),m=c.slice(1);return{params:r.reduce((p,{paramName:v,isOptional:A},j)=>{if(v==="*"){let E=m[j]||"";d=f.slice(0,f.length-E.length).replace(/(.)\/+$/,"$1")}const y=m[j];return A&&!y?p[v]=void 0:p[v]=(y||"").replace(/%2F/g,"/"),p},{}),pathname:f,pathnameBase:d,pattern:u}}function LA(u,l=!1,s=!0){rn(u==="*"||!u.endsWith("*")||u.endsWith("/*"),`Route path "${u}" will be treated as if it were "${u.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${u.replace(/\*$/,"/*")}".`);let r=[],c="^"+u.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(d,m,h)=>(r.push({paramName:m,isOptional:h!=null}),h?"/?([^\\/]+)?":"/([^\\/]+)")).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return u.endsWith("*")?(r.push({paramName:"*"}),c+=u==="*"||u==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):s?c+="\\/*$":u!==""&&u!=="/"&&(c+="(?:(?=\\/|$))"),[new RegExp(c,l?void 0:"i"),r]}function NA(u){try{return u.split("/").map(l=>decodeURIComponent(l).replace(/\//g,"%2F")).join("/")}catch(l){return rn(!1,`The URL path "${u}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${l}).`),u}}function Dn(u,l){if(l==="/")return u;if(!u.toLowerCase().startsWith(l.toLowerCase()))return null;let s=l.endsWith("/")?l.length-1:l.length,r=u.charAt(s);return r&&r!=="/"?null:u.slice(s)||"/"}var kA=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,BA=u=>kA.test(u);function UA(u,l="/"){let{pathname:s,search:r="",hash:c=""}=typeof u=="string"?js(u):u,f;if(s)if(BA(s))f=s;else{if(s.includes("//")){let d=s;s=s.replace(/\/\/+/g,"/"),rn(!1,`Pathnames cannot have embedded double slashes - normalizing ${d} -> ${s}`)}s.startsWith("/")?f=ap(s.substring(1),"/"):f=ap(s,l)}else f=l;return{pathname:f,search:YA(r),hash:FA(c)}}function ap(u,l){let s=l.replace(/\/+$/,"").split("/");return u.split("/").forEach(c=>{c===".."?s.length>1&&s.pop():c!=="."&&s.push(c)}),s.length>1?s.join("/"):"/"}function Eo(u,l,s,r){return`Cannot include a '${u}' character in a manually specified \`to.${l}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${s}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function HA(u){return u.filter((l,s)=>s===0||l.route.path&&l.route.path.length>0)}function Up(u){let l=HA(u);return l.map((s,r)=>r===l.length-1?s.pathname:s.pathnameBase)}function Hp(u,l,s,r=!1){let c;typeof u=="string"?c=js(u):(c={...u},at(!c.pathname||!c.pathname.includes("?"),Eo("?","pathname","search",c)),at(!c.pathname||!c.pathname.includes("#"),Eo("#","pathname","hash",c)),at(!c.search||!c.search.includes("#"),Eo("#","search","hash",c)));let f=u===""||c.pathname==="",d=f?"/":c.pathname,m;if(d==null)m=s;else{let A=l.length-1;if(!r&&d.startsWith("..")){let j=d.split("/");for(;j[0]==="..";)j.shift(),A-=1;c.pathname=j.join("/")}m=A>=0?l[A]:"/"}let h=UA(c,m),p=d&&d!=="/"&&d.endsWith("/"),v=(f||d===".")&&s.endsWith("/");return!h.pathname.endsWith("/")&&(p||v)&&(h.pathname+="/"),h}var zn=u=>u.join("/").replace(/\/\/+/g,"/"),GA=u=>u.replace(/\/+$/,"").replace(/^\/*/,"/"),YA=u=>!u||u==="?"?"":u.startsWith("?")?u:"?"+u,FA=u=>!u||u==="#"?"":u.startsWith("#")?u:"#"+u;function VA(u){return u!=null&&typeof u.status=="number"&&typeof u.statusText=="string"&&typeof u.internal=="boolean"&&"data"in u}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var Gp=["POST","PUT","PATCH","DELETE"];new Set(Gp);var QA=["GET",...Gp];new Set(QA);var Ss=$.createContext(null);Ss.displayName="DataRouter";var er=$.createContext(null);er.displayName="DataRouterState";$.createContext(!1);var Yp=$.createContext({isTransitioning:!1});Yp.displayName="ViewTransition";var ZA=$.createContext(new Map);ZA.displayName="Fetchers";var PA=$.createContext(null);PA.displayName="Await";var pn=$.createContext(null);pn.displayName="Navigation";var xi=$.createContext(null);xi.displayName="Location";var hn=$.createContext({outlet:null,matches:[],isDataRoute:!1});hn.displayName="Route";var Uo=$.createContext(null);Uo.displayName="RouteError";function IA(u,{relative:l}={}){at(Ei(),"useHref() may be used only in the context of a <Router> component.");let{basename:s,navigator:r}=$.useContext(pn),{hash:c,pathname:f,search:d}=Ti(u,{relative:l}),m=f;return s!=="/"&&(m=f==="/"?s:zn([s,f])),r.createHref({pathname:m,search:d,hash:c})}function Ei(){return $.useContext(xi)!=null}function ca(){return at(Ei(),"useLocation() may be used only in the context of a <Router> component."),$.useContext(xi).location}var Fp="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function Vp(u){$.useContext(pn).static||$.useLayoutEffect(u)}function KA(){let{isDataRoute:u}=$.useContext(hn);return u?c0():XA()}function XA(){at(Ei(),"useNavigate() may be used only in the context of a <Router> component.");let u=$.useContext(Ss),{basename:l,navigator:s}=$.useContext(pn),{matches:r}=$.useContext(hn),{pathname:c}=ca(),f=JSON.stringify(Up(r)),d=$.useRef(!1);return Vp(()=>{d.current=!0}),$.useCallback((h,p={})=>{if(rn(d.current,Fp),!d.current)return;if(typeof h=="number"){s.go(h);return}let v=Hp(h,JSON.parse(f),c,p.relative==="path");u==null&&l!=="/"&&(v.pathname=v.pathname==="/"?l:zn([l,v.pathname])),(p.replace?s.replace:s.push)(v,p.state,p)},[l,s,f,c,u])}$.createContext(null);function $A(){let{matches:u}=$.useContext(hn),l=u[u.length-1];return l?l.params:{}}function Ti(u,{relative:l}={}){let{matches:s}=$.useContext(hn),{pathname:r}=ca(),c=JSON.stringify(Up(s));return $.useMemo(()=>Hp(u,JSON.parse(c),r,l==="path"),[u,c,r,l])}function WA(u,l){return Qp(u,l)}function Qp(u,l,s,r,c){at(Ei(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:f}=$.useContext(pn),{matches:d}=$.useContext(hn),m=d[d.length-1],h=m?m.params:{},p=m?m.pathname:"/",v=m?m.pathnameBase:"/",A=m&&m.route;{let J=A&&A.path||"";Zp(p,!A||J.endsWith("*")||J.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${p}" (under <Route path="${J}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${J}"> to <Route path="${J==="/"?"*":`${J}/*`}">.`)}let j=ca(),y;if(l){let J=typeof l=="string"?js(l):l;at(v==="/"||J.pathname?.startsWith(v),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${v}" but pathname "${J.pathname}" was given in the \`location\` prop.`),y=J}else y=j;let E=y.pathname||"/",S=E;if(v!=="/"){let J=v.replace(/^\//,"").split("/");S="/"+E.replace(/^\//,"").split("/").slice(J.length).join("/")}let C=Np(u,{pathname:S});rn(A||C!=null,`No routes matched location "${y.pathname}${y.search}${y.hash}" `),rn(C==null||C[C.length-1].route.element!==void 0||C[C.length-1].route.Component!==void 0||C[C.length-1].route.lazy!==void 0,`Matched leaf route at location "${y.pathname}${y.search}${y.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let x=s0(C&&C.map(J=>Object.assign({},J,{params:Object.assign({},h,J.params),pathname:zn([v,f.encodeLocation?f.encodeLocation(J.pathname.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:J.pathname]),pathnameBase:J.pathnameBase==="/"?v:zn([v,f.encodeLocation?f.encodeLocation(J.pathnameBase.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:J.pathnameBase])})),d,s,r,c);return l&&x?$.createElement(xi.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",...y},navigationType:"POP"}},x):x}function e0(){let u=o0(),l=VA(u)?`${u.status} ${u.statusText}`:u instanceof Error?u.message:JSON.stringify(u),s=u instanceof Error?u.stack:null,r="rgba(200,200,200, 0.5)",c={padding:"0.5rem",backgroundColor:r},f={padding:"2px 4px",backgroundColor:r},d=null;return console.error("Error handled by React Router default ErrorBoundary:",u),d=$.createElement($.Fragment,null,$.createElement("p",null,"💿 Hey developer 👋"),$.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",$.createElement("code",{style:f},"ErrorBoundary")," or"," ",$.createElement("code",{style:f},"errorElement")," prop on your route.")),$.createElement($.Fragment,null,$.createElement("h2",null,"Unexpected Application Error!"),$.createElement("h3",{style:{fontStyle:"italic"}},l),s?$.createElement("pre",{style:c},s):null,d)}var t0=$.createElement(e0,null),n0=class extends $.Component{constructor(u){super(u),this.state={location:u.location,revalidation:u.revalidation,error:u.error}}static getDerivedStateFromError(u){return{error:u}}static getDerivedStateFromProps(u,l){return l.location!==u.location||l.revalidation!=="idle"&&u.revalidation==="idle"?{error:u.error,location:u.location,revalidation:u.revalidation}:{error:u.error!==void 0?u.error:l.error,location:l.location,revalidation:u.revalidation||l.revalidation}}componentDidCatch(u,l){this.props.onError?this.props.onError(u,l):console.error("React Router caught the following error during render",u)}render(){return this.state.error!==void 0?$.createElement(hn.Provider,{value:this.props.routeContext},$.createElement(Uo.Provider,{value:this.state.error,children:this.props.component})):this.props.children}};function a0({routeContext:u,match:l,children:s}){let r=$.useContext(Ss);return r&&r.static&&r.staticContext&&(l.route.errorElement||l.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=l.route.id),$.createElement(hn.Provider,{value:u},s)}function s0(u,l=[],s=null,r=null,c=null){if(u==null){if(!s)return null;if(s.errors)u=s.matches;else if(l.length===0&&!s.initialized&&s.matches.length>0)u=s.matches;else return null}let f=u,d=s?.errors;if(d!=null){let v=f.findIndex(A=>A.route.id&&d?.[A.route.id]!==void 0);at(v>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(d).join(",")}`),f=f.slice(0,Math.min(f.length,v+1))}let m=!1,h=-1;if(s)for(let v=0;v<f.length;v++){let A=f[v];if((A.route.HydrateFallback||A.route.hydrateFallbackElement)&&(h=v),A.route.id){let{loaderData:j,errors:y}=s,E=A.route.loader&&!j.hasOwnProperty(A.route.id)&&(!y||y[A.route.id]===void 0);if(A.route.lazy||E){m=!0,h>=0?f=f.slice(0,h+1):f=[f[0]];break}}}let p=s&&r?(v,A)=>{r(v,{location:s.location,params:s.matches?.[0]?.params??{},errorInfo:A})}:void 0;return f.reduceRight((v,A,j)=>{let y,E=!1,S=null,C=null;s&&(y=d&&A.route.id?d[A.route.id]:void 0,S=A.route.errorElement||t0,m&&(h<0&&j===0?(Zp("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),E=!0,C=null):h===j&&(E=!0,C=A.route.hydrateFallbackElement||null)));let x=l.concat(f.slice(0,j+1)),J=()=>{let w;return y?w=S:E?w=C:A.route.Component?w=$.createElement(A.route.Component,null):A.route.element?w=A.route.element:w=v,$.createElement(a0,{match:A,routeContext:{outlet:v,matches:x,isDataRoute:s!=null},children:w})};return s&&(A.route.ErrorBoundary||A.route.errorElement||j===0)?$.createElement(n0,{location:s.location,revalidation:s.revalidation,component:S,error:y,children:J(),routeContext:{outlet:null,matches:x,isDataRoute:!0},onError:p}):J()},null)}function Ho(u){return`${u} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function i0(u){let l=$.useContext(Ss);return at(l,Ho(u)),l}function l0(u){let l=$.useContext(er);return at(l,Ho(u)),l}function r0(u){let l=$.useContext(hn);return at(l,Ho(u)),l}function Go(u){let l=r0(u),s=l.matches[l.matches.length-1];return at(s.route.id,`${u} can only be used on routes that contain a unique "id"`),s.route.id}function u0(){return Go("useRouteId")}function o0(){let u=$.useContext(Uo),l=l0("useRouteError"),s=Go("useRouteError");return u!==void 0?u:l.errors?.[s]}function c0(){let{router:u}=i0("useNavigate"),l=Go("useNavigate"),s=$.useRef(!1);return Vp(()=>{s.current=!0}),$.useCallback(async(c,f={})=>{rn(s.current,Fp),s.current&&(typeof c=="number"?u.navigate(c):await u.navigate(c,{fromRouteId:l,...f}))},[u,l])}var sp={};function Zp(u,l,s){!l&&!sp[u]&&(sp[u]=!0,rn(!1,s))}$.memo(f0);function f0({routes:u,future:l,state:s,unstable_onError:r}){return Qp(u,void 0,s,r,l)}function bs(u){at(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function d0({basename:u="/",children:l=null,location:s,navigationType:r="POP",navigator:c,static:f=!1}){at(!Ei(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let d=u.replace(/^\/*/,"/"),m=$.useMemo(()=>({basename:d,navigator:c,static:f,future:{}}),[d,c,f]);typeof s=="string"&&(s=js(s));let{pathname:h="/",search:p="",hash:v="",state:A=null,key:j="default"}=s,y=$.useMemo(()=>{let E=Dn(h,d);return E==null?null:{location:{pathname:E,search:p,hash:v,state:A,key:j},navigationType:r}},[d,h,p,v,A,j,r]);return rn(y!=null,`<Router basename="${d}"> is not able to match the URL "${h}${p}${v}" because it does not start with the basename, so the <Router> won't render anything.`),y==null?null:$.createElement(pn.Provider,{value:m},$.createElement(xi.Provider,{children:l,value:y}))}function m0({children:u,location:l}){return WA(Ro(u),l)}function Ro(u,l=[]){let s=[];return $.Children.forEach(u,(r,c)=>{if(!$.isValidElement(r))return;let f=[...l,c];if(r.type===$.Fragment){s.push.apply(s,Ro(r.props.children,f));return}at(r.type===bs,`[${typeof r.type=="string"?r.type:r.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),at(!r.props.index||!r.props.children,"An index route cannot have child routes.");let d={id:r.props.id||f.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,middleware:r.props.middleware,loader:r.props.loader,action:r.props.action,hydrateFallbackElement:r.props.hydrateFallbackElement,HydrateFallback:r.props.HydrateFallback,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.hasErrorBoundary===!0||r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(d.children=Ro(r.props.children,f)),s.push(d)}),s}var Vl="get",Ql="application/x-www-form-urlencoded";function tr(u){return u!=null&&typeof u.tagName=="string"}function p0(u){return tr(u)&&u.tagName.toLowerCase()==="button"}function h0(u){return tr(u)&&u.tagName.toLowerCase()==="form"}function g0(u){return tr(u)&&u.tagName.toLowerCase()==="input"}function v0(u){return!!(u.metaKey||u.altKey||u.ctrlKey||u.shiftKey)}function A0(u,l){return u.button===0&&(!l||l==="_self")&&!v0(u)}var Hl=null;function b0(){if(Hl===null)try{new FormData(document.createElement("form"),0),Hl=!1}catch{Hl=!0}return Hl}var y0=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function To(u){return u!=null&&!y0.has(u)?(rn(!1,`"${u}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Ql}"`),null):u}function _0(u,l){let s,r,c,f,d;if(h0(u)){let m=u.getAttribute("action");r=m?Dn(m,l):null,s=u.getAttribute("method")||Vl,c=To(u.getAttribute("enctype"))||Ql,f=new FormData(u)}else if(p0(u)||g0(u)&&(u.type==="submit"||u.type==="image")){let m=u.form;if(m==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let h=u.getAttribute("formaction")||m.getAttribute("action");if(r=h?Dn(h,l):null,s=u.getAttribute("formmethod")||m.getAttribute("method")||Vl,c=To(u.getAttribute("formenctype"))||To(m.getAttribute("enctype"))||Ql,f=new FormData(m,u),!b0()){let{name:p,type:v,value:A}=u;if(v==="image"){let j=p?`${p}.`:"";f.append(`${j}x`,"0"),f.append(`${j}y`,"0")}else p&&f.append(p,A)}}else{if(tr(u))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');s=Vl,r=null,c=Ql,d=u}return f&&c==="text/plain"&&(d=f,f=void 0),{action:r,method:s.toLowerCase(),encType:c,formData:f,body:d}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function Yo(u,l){if(u===!1||u===null||typeof u>"u")throw new Error(l)}function j0(u,l,s){let r=typeof u=="string"?new URL(u,typeof window>"u"?"server://singlefetch/":window.location.origin):u;return r.pathname==="/"?r.pathname=`_root.${s}`:l&&Dn(r.pathname,l)==="/"?r.pathname=`${l.replace(/\/$/,"")}/_root.${s}`:r.pathname=`${r.pathname.replace(/\/$/,"")}.${s}`,r}async function S0(u,l){if(u.id in l)return l[u.id];try{let s=await import(u.module);return l[u.id]=s,s}catch(s){return console.error(`Error loading route module \`${u.module}\`, reloading page...`),console.error(s),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function x0(u){return u==null?!1:u.href==null?u.rel==="preload"&&typeof u.imageSrcSet=="string"&&typeof u.imageSizes=="string":typeof u.rel=="string"&&typeof u.href=="string"}async function E0(u,l,s){let r=await Promise.all(u.map(async c=>{let f=l.routes[c.route.id];if(f){let d=await S0(f,s);return d.links?d.links():[]}return[]}));return J0(r.flat(1).filter(x0).filter(c=>c.rel==="stylesheet"||c.rel==="preload").map(c=>c.rel==="stylesheet"?{...c,rel:"prefetch",as:"style"}:{...c,rel:"prefetch"}))}function ip(u,l,s,r,c,f){let d=(h,p)=>s[p]?h.route.id!==s[p].route.id:!0,m=(h,p)=>s[p].pathname!==h.pathname||s[p].route.path?.endsWith("*")&&s[p].params["*"]!==h.params["*"];return f==="assets"?l.filter((h,p)=>d(h,p)||m(h,p)):f==="data"?l.filter((h,p)=>{let v=r.routes[h.route.id];if(!v||!v.hasLoader)return!1;if(d(h,p)||m(h,p))return!0;if(h.route.shouldRevalidate){let A=h.route.shouldRevalidate({currentUrl:new URL(c.pathname+c.search+c.hash,window.origin),currentParams:s[0]?.params||{},nextUrl:new URL(u,window.origin),nextParams:h.params,defaultShouldRevalidate:!0});if(typeof A=="boolean")return A}return!0}):[]}function T0(u,l,{includeHydrateFallback:s}={}){return q0(u.map(r=>{let c=l.routes[r.route.id];if(!c)return[];let f=[c.module];return c.clientActionModule&&(f=f.concat(c.clientActionModule)),c.clientLoaderModule&&(f=f.concat(c.clientLoaderModule)),s&&c.hydrateFallbackModule&&(f=f.concat(c.hydrateFallbackModule)),c.imports&&(f=f.concat(c.imports)),f}).flat(1))}function q0(u){return[...new Set(u)]}function C0(u){let l={},s=Object.keys(u).sort();for(let r of s)l[r]=u[r];return l}function J0(u,l){let s=new Set;return new Set(l),u.reduce((r,c)=>{let f=JSON.stringify(C0(c));return s.has(f)||(s.add(f),r.push({key:f,link:c})),r},[])}function Pp(){let u=$.useContext(Ss);return Yo(u,"You must render this element inside a <DataRouterContext.Provider> element"),u}function w0(){let u=$.useContext(er);return Yo(u,"You must render this element inside a <DataRouterStateContext.Provider> element"),u}var Fo=$.createContext(void 0);Fo.displayName="FrameworkContext";function Ip(){let u=$.useContext(Fo);return Yo(u,"You must render this element inside a <HydratedRouter> element"),u}function O0(u,l){let s=$.useContext(Fo),[r,c]=$.useState(!1),[f,d]=$.useState(!1),{onFocus:m,onBlur:h,onMouseEnter:p,onMouseLeave:v,onTouchStart:A}=l,j=$.useRef(null);$.useEffect(()=>{if(u==="render"&&d(!0),u==="viewport"){let S=x=>{x.forEach(J=>{d(J.isIntersecting)})},C=new IntersectionObserver(S,{threshold:.5});return j.current&&C.observe(j.current),()=>{C.disconnect()}}},[u]),$.useEffect(()=>{if(r){let S=setTimeout(()=>{d(!0)},100);return()=>{clearTimeout(S)}}},[r]);let y=()=>{c(!0)},E=()=>{c(!1),d(!1)};return s?u!=="intent"?[f,j,{}]:[f,j,{onFocus:vi(m,y),onBlur:vi(h,E),onMouseEnter:vi(p,y),onMouseLeave:vi(v,E),onTouchStart:vi(A,y)}]:[!1,j,{}]}function vi(u,l){return s=>{u&&u(s),s.defaultPrevented||l(s)}}function R0({page:u,...l}){let{router:s}=Pp(),r=$.useMemo(()=>Np(s.routes,u,s.basename),[s.routes,u,s.basename]);return r?$.createElement(z0,{page:u,matches:r,...l}):null}function M0(u){let{manifest:l,routeModules:s}=Ip(),[r,c]=$.useState([]);return $.useEffect(()=>{let f=!1;return E0(u,l,s).then(d=>{f||c(d)}),()=>{f=!0}},[u,l,s]),r}function z0({page:u,matches:l,...s}){let r=ca(),{manifest:c,routeModules:f}=Ip(),{basename:d}=Pp(),{loaderData:m,matches:h}=w0(),p=$.useMemo(()=>ip(u,l,h,c,r,"data"),[u,l,h,c,r]),v=$.useMemo(()=>ip(u,l,h,c,r,"assets"),[u,l,h,c,r]),A=$.useMemo(()=>{if(u===r.pathname+r.search+r.hash)return[];let E=new Set,S=!1;if(l.forEach(x=>{let J=c.routes[x.route.id];!J||!J.hasLoader||(!p.some(w=>w.route.id===x.route.id)&&x.route.id in m&&f[x.route.id]?.shouldRevalidate||J.hasClientLoader?S=!0:E.add(x.route.id))}),E.size===0)return[];let C=j0(u,d,"data");return S&&E.size>0&&C.searchParams.set("_routes",l.filter(x=>E.has(x.route.id)).map(x=>x.route.id).join(",")),[C.pathname+C.search]},[d,m,r,c,p,l,u,f]),j=$.useMemo(()=>T0(v,c),[v,c]),y=M0(v);return $.createElement($.Fragment,null,A.map(E=>$.createElement("link",{key:E,rel:"prefetch",as:"fetch",href:E,...s})),j.map(E=>$.createElement("link",{key:E,rel:"modulepreload",href:E,...s})),y.map(({key:E,link:S})=>$.createElement("link",{key:E,nonce:s.nonce,...S})))}function D0(...u){return l=>{u.forEach(s=>{typeof s=="function"?s(l):s!=null&&(s.current=l)})}}var Kp=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{Kp&&(window.__reactRouterVersion="7.9.6")}catch{}function L0({basename:u,children:l,window:s}){let r=$.useRef();r.current==null&&(r.current=_A({window:s,v5Compat:!0}));let c=r.current,[f,d]=$.useState({action:c.action,location:c.location}),m=$.useCallback(h=>{$.startTransition(()=>d(h))},[d]);return $.useLayoutEffect(()=>c.listen(m),[c,m]),$.createElement(d0,{basename:u,children:l,location:f.location,navigationType:f.action,navigator:c})}var Xp=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,ln=$.forwardRef(function({onClick:l,discover:s="render",prefetch:r="none",relative:c,reloadDocument:f,replace:d,state:m,target:h,to:p,preventScrollReset:v,viewTransition:A,...j},y){let{basename:E}=$.useContext(pn),S=typeof p=="string"&&Xp.test(p),C,x=!1;if(typeof p=="string"&&S&&(C=p,Kp))try{let F=new URL(window.location.href),ce=p.startsWith("//")?new URL(F.protocol+p):new URL(p),Ae=Dn(ce.pathname,E);ce.origin===F.origin&&Ae!=null?p=Ae+ce.search+ce.hash:x=!0}catch{rn(!1,`<Link to="${p}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}let J=IA(p,{relative:c}),[w,L,N]=O0(r,j),I=U0(p,{replace:d,state:m,target:h,preventScrollReset:v,relative:c,viewTransition:A});function B(F){l&&l(F),F.defaultPrevented||I(F)}let le=$.createElement("a",{...j,...N,href:C||J,onClick:x||f?l:B,ref:D0(y,L),target:h,"data-discover":!S&&s==="render"?"true":void 0});return w&&!S?$.createElement($.Fragment,null,le,$.createElement(R0,{page:J})):le});ln.displayName="Link";var N0=$.forwardRef(function({"aria-current":l="page",caseSensitive:s=!1,className:r="",end:c=!1,style:f,to:d,viewTransition:m,children:h,...p},v){let A=Ti(d,{relative:p.relative}),j=ca(),y=$.useContext(er),{navigator:E,basename:S}=$.useContext(pn),C=y!=null&&V0(A)&&m===!0,x=E.encodeLocation?E.encodeLocation(A).pathname:A.pathname,J=j.pathname,w=y&&y.navigation&&y.navigation.location?y.navigation.location.pathname:null;s||(J=J.toLowerCase(),w=w?w.toLowerCase():null,x=x.toLowerCase()),w&&S&&(w=Dn(w,S)||w);const L=x!=="/"&&x.endsWith("/")?x.length-1:x.length;let N=J===x||!c&&J.startsWith(x)&&J.charAt(L)==="/",I=w!=null&&(w===x||!c&&w.startsWith(x)&&w.charAt(x.length)==="/"),B={isActive:N,isPending:I,isTransitioning:C},le=N?l:void 0,F;typeof r=="function"?F=r(B):F=[r,N?"active":null,I?"pending":null,C?"transitioning":null].filter(Boolean).join(" ");let ce=typeof f=="function"?f(B):f;return $.createElement(ln,{...p,"aria-current":le,className:F,ref:v,style:ce,to:d,viewTransition:m},typeof h=="function"?h(B):h)});N0.displayName="NavLink";var k0=$.forwardRef(({discover:u="render",fetcherKey:l,navigate:s,reloadDocument:r,replace:c,state:f,method:d=Vl,action:m,onSubmit:h,relative:p,preventScrollReset:v,viewTransition:A,...j},y)=>{let E=Y0(),S=F0(m,{relative:p}),C=d.toLowerCase()==="get"?"get":"post",x=typeof m=="string"&&Xp.test(m),J=w=>{if(h&&h(w),w.defaultPrevented)return;w.preventDefault();let L=w.nativeEvent.submitter,N=L?.getAttribute("formmethod")||d;E(L||w.currentTarget,{fetcherKey:l,method:N,navigate:s,replace:c,state:f,relative:p,preventScrollReset:v,viewTransition:A})};return $.createElement("form",{ref:y,method:C,action:S,onSubmit:r?h:J,...j,"data-discover":!x&&u==="render"?"true":void 0})});k0.displayName="Form";function B0(u){return`${u} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function $p(u){let l=$.useContext(Ss);return at(l,B0(u)),l}function U0(u,{target:l,replace:s,state:r,preventScrollReset:c,relative:f,viewTransition:d}={}){let m=KA(),h=ca(),p=Ti(u,{relative:f});return $.useCallback(v=>{if(A0(v,l)){v.preventDefault();let A=s!==void 0?s:ji(h)===ji(p);m(u,{replace:A,state:r,preventScrollReset:c,relative:f,viewTransition:d})}},[h,m,p,s,r,l,u,c,f,d])}var H0=0,G0=()=>`__${String(++H0)}__`;function Y0(){let{router:u}=$p("useSubmit"),{basename:l}=$.useContext(pn),s=u0();return $.useCallback(async(r,c={})=>{let{action:f,method:d,encType:m,formData:h,body:p}=_0(r,l);if(c.navigate===!1){let v=c.fetcherKey||G0();await u.fetch(v,s,c.action||f,{preventScrollReset:c.preventScrollReset,formData:h,body:p,formMethod:c.method||d,formEncType:c.encType||m,flushSync:c.flushSync})}else await u.navigate(c.action||f,{preventScrollReset:c.preventScrollReset,formData:h,body:p,formMethod:c.method||d,formEncType:c.encType||m,replace:c.replace,state:c.state,fromRouteId:s,flushSync:c.flushSync,viewTransition:c.viewTransition})},[u,l,s])}function F0(u,{relative:l}={}){let{basename:s}=$.useContext(pn),r=$.useContext(hn);at(r,"useFormAction must be used inside a RouteContext");let[c]=r.matches.slice(-1),f={...Ti(u||".",{relative:l})},d=ca();if(u==null){f.search=d.search;let m=new URLSearchParams(f.search),h=m.getAll("index");if(h.some(v=>v==="")){m.delete("index"),h.filter(A=>A).forEach(A=>m.append("index",A));let v=m.toString();f.search=v?`?${v}`:""}}return(!u||u===".")&&c.route.index&&(f.search=f.search?f.search.replace(/^\?/,"?index&"):"?index"),s!=="/"&&(f.pathname=f.pathname==="/"?s:zn([s,f.pathname])),ji(f)}function V0(u,{relative:l}={}){let s=$.useContext(Yp);at(s!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:r}=$p("useViewTransitionState"),c=Ti(u,{relative:l});if(!s.isTransitioning)return!1;let f=Dn(s.currentLocation.pathname,r)||s.currentLocation.pathname,d=Dn(s.nextLocation.pathname,r)||s.nextLocation.pathname;return Il(c.pathname,d)!=null||Il(c.pathname,f)!=null}const Q0="/seraphin%20stemcorp.png";var Wp={color:void 0,size:void 0,className:void 0,style:void 0,attr:void 0},lp=oa.createContext&&oa.createContext(Wp),Z0=["attr","size","title"];function P0(u,l){if(u==null)return{};var s,r,c=I0(u,l);if(Object.getOwnPropertySymbols){var f=Object.getOwnPropertySymbols(u);for(r=0;r<f.length;r++)s=f[r],l.indexOf(s)===-1&&{}.propertyIsEnumerable.call(u,s)&&(c[s]=u[s])}return c}function I0(u,l){if(u==null)return{};var s={};for(var r in u)if({}.hasOwnProperty.call(u,r)){if(l.indexOf(r)!==-1)continue;s[r]=u[r]}return s}function Kl(){return Kl=Object.assign?Object.assign.bind():function(u){for(var l=1;l<arguments.length;l++){var s=arguments[l];for(var r in s)({}).hasOwnProperty.call(s,r)&&(u[r]=s[r])}return u},Kl.apply(null,arguments)}function rp(u,l){var s=Object.keys(u);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(u);l&&(r=r.filter(function(c){return Object.getOwnPropertyDescriptor(u,c).enumerable})),s.push.apply(s,r)}return s}function Xl(u){for(var l=1;l<arguments.length;l++){var s=arguments[l]!=null?arguments[l]:{};l%2?rp(Object(s),!0).forEach(function(r){K0(u,r,s[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(u,Object.getOwnPropertyDescriptors(s)):rp(Object(s)).forEach(function(r){Object.defineProperty(u,r,Object.getOwnPropertyDescriptor(s,r))})}return u}function K0(u,l,s){return(l=X0(l))in u?Object.defineProperty(u,l,{value:s,enumerable:!0,configurable:!0,writable:!0}):u[l]=s,u}function X0(u){var l=$0(u,"string");return typeof l=="symbol"?l:l+""}function $0(u,l){if(typeof u!="object"||!u)return u;var s=u[Symbol.toPrimitive];if(s!==void 0){var r=s.call(u,l);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(l==="string"?String:Number)(u)}function eh(u){return u&&u.map((l,s)=>oa.createElement(l.tag,Xl({key:s},l.attr),eh(l.child)))}function tn(u){return l=>oa.createElement(W0,Kl({attr:Xl({},u.attr)},l),eh(u.child))}function W0(u){var l=s=>{var{attr:r,size:c,title:f}=u,d=P0(u,Z0),m=c||s.size||"1em",h;return s.className&&(h=s.className),u.className&&(h=(h?h+" ":"")+u.className),oa.createElement("svg",Kl({stroke:"currentColor",fill:"currentColor",strokeWidth:"0"},s.attr,r,d,{className:h,style:Xl(Xl({color:u.color||s.color},s.style),u.style),height:m,width:m,xmlns:"http://www.w3.org/2000/svg"}),f&&oa.createElement("title",null,f),u.children)};return lp!==void 0?oa.createElement(lp.Consumer,null,s=>l(s)):l(Wp)}function eb(u){return tn({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M32 96v64h448V96H32zm0 128v64h448v-64H32zm0 128v64h448v-64H32z"},child:[]}]})(u)}const th=$.createContext(null);function Vo(){const u=$.useContext(th);if(!u)throw new Error("useMusic must be used inside MusicProvider");return u}const We={SINGLE:"Single",ALBUM:"Album",EP:"EP"},Ce=u=>typeof u=="string",Ai=()=>{let u,l;const s=new Promise((r,c)=>{u=r,l=c});return s.resolve=u,s.reject=l,s},bi=u=>u==null?"":String(u),tb=u=>Ce(u)&&/^[A-Za-z0-9_@.-]{1,128}$/.test(u)&&!u.includes("..")&&!["__proto__","constructor","prototype"].includes(u),Mo=u=>u?.callbackApi??u?.constructor?.callbackApi,nb=(u,l,s)=>{u.forEach(r=>{l[r]&&(s[r]=l[r])})},ab=/###/g,up=u=>u&&u.includes("###")?u.replace(ab,"."):u,op=u=>!u||typeof u!="object"&&typeof u!="function",yi=(u,l,s)=>{const r=Ce(l)?l.split("."):l;let c=0;for(;c<r.length-1;){if(op(u))return{};const f=up(r[c]);!u[f]&&s&&(u[f]=new s),Object.prototype.hasOwnProperty.call(u,f)?u=u[f]:u={},++c}return op(u)?{}:{obj:u,k:up(r[c])}},cp=(u,l,s)=>{const{obj:r,k:c}=yi(u,l,Object);if(r!==void 0&&!(Array.isArray(r)&&c==="length")||l.length===1){r[c]=s;return}let f=l[l.length-1],d=l.slice(0,l.length-1),m=yi(u,d,Object);for(;m.obj===void 0&&d.length;)f=`${d[d.length-1]}.${f}`,d=d.slice(0,d.length-1),m=yi(u,d,Object),m?.obj&&typeof m.obj[`${m.k}.${f}`]<"u"&&(m.obj=void 0);m.obj[`${m.k}.${f}`]=s},sb=(u,l,s,r)=>{const{obj:c,k:f}=yi(u,l,Object);(!Object.prototype.hasOwnProperty.call(c,f)||!c[f])&&(c[f]=[]),c[f].push(s)},$l=(u,l)=>{const{obj:s,k:r}=yi(u,l);if(s&&Object.prototype.hasOwnProperty.call(s,r))return s[r]},ib=(u,l,s)=>{const r=$l(u,s);return r!==void 0?r:$l(l,s)},fp=u=>u===null||typeof u!="object"||u instanceof String,nh=(u,l,s)=>{for(const r in l)r!=="__proto__"&&r!=="constructor"&&(Object.prototype.hasOwnProperty.call(u,r)?fp(u[r])||fp(l[r])?s&&(u[r]=l[r]):nh(u[r],l[r],s):u[r]=l[r]);return u},ra=u=>u.replace(/[\-\[\]\/\{\}\(\)\*\+\?\.\\\^\$\|]/g,"\\$&"),lb={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},rb=u=>Ce(u)?u.replace(/[&<>"']/g,l=>lb[l]):u;class ub{constructor(l){this.capacity=l,this.regExpMap=new Map,this.regExpQueue=[]}getRegExp(l){const s=this.regExpMap.get(l);if(s!==void 0)return s;const r=new RegExp(l);return this.regExpQueue.length===this.capacity&&this.regExpMap.delete(this.regExpQueue.shift()),this.regExpMap.set(l,r),this.regExpQueue.push(l),r}}const ob=[" ",",","?","!",";"],cb=new ub(20),fb=(u,l,s)=>{l=l||"",s=s||"";const r=ob.filter(d=>!l.includes(d)&&!s.includes(d));if(r.length===0)return!0;const c=cb.getRegExp(`(${r.map(d=>d==="?"?"\\?":d).join("|")})`);let f=!c.test(u);if(!f){const d=u.indexOf(s);d>0&&!c.test(u.substring(0,d))&&(f=!0)}return f},zo=(u,l,s=".")=>{if(!u)return;if(u[l]||!s)return Object.prototype.hasOwnProperty.call(u,l)?u[l]:void 0;const r=l.split(s);let c=u;for(let f=0;f<r.length;){if(!c||typeof c!="object")return;let d,m="";for(let h=f;h<r.length;++h)if(h!==f&&(m+=s),m+=r[h],d=c[m],(typeof d=="function"||m==="__proto__")&&!Object.prototype.hasOwnProperty.call(c,m)&&(d=void 0),d!==void 0){if(["string","number","boolean"].includes(typeof d)&&h<r.length-1)continue;f+=h-f+1;break}c=d}return c},ys=u=>u?.replace(/_/g,"-"),db={type:"logger",log(u){this.output("log",u)},warn(u){this.output("warn",u)},error(u){this.output("error",u)},output(u,l){console?.[u]?.apply?.(console,l)}};class Si{constructor(l,s={}){this.init(l,s)}init(l,s={}){this.prefix=s.prefix||"i18next:",this.logger=l||db,this.options=s,this.debug=s.debug,this.seen=new Set}log(...l){return this.forward(l,"log","",!0)}warn(...l){return this.forward(l,"warn","",!0)}error(...l){return this.forward(l,"error","")}deprecate(...l){return this.forward(l,"warn","WARNING DEPRECATED: ",!0)}once(l,s,...r){return!this.debug||this.seen.has(l)||this.seen.size>=1e3?null:(this.seen.add(l),this[s](...r))}forward(l,s,r,c){return c&&!this.debug?null:(l=l.map(f=>Ce(f)?f.replace(/[\r\n\x00-\x1F\x7F]/g," "):f),Ce(l[0])&&(l[0]=`${r}${this.prefix} ${l[0]}`),this.logger[s](l))}create(l){return new Si(this.logger,{prefix:`${this.prefix}:${l}:`,...this.options})}clone(l){return l=l||this.options,l.prefix=l.prefix||this.prefix,new Si(this.logger,l)}}var Oa=new Si;const dp=new WeakSet;class nr{constructor(){this.observers={}}on(l,s){return l.split(" ").forEach(r=>{this.observers[r]||(this.observers[r]=new Map);const c=this.observers[r].get(s)||0;this.observers[r].set(s,c+1)}),this}off(l,s){(typeof l=="string"?l.split(" "):[l]).forEach(r=>{if(this.observers[r]){if(!s){delete this.observers[r];return}this.observers[r].delete(s),dp.has(s)&&this.observers[r].forEach((c,f)=>{f.listener===s&&this.observers[r].delete(f)})}})}once(l,s){const r=(...c)=>{this.off(l,r),s(...c)};return r.listener=s,dp.add(s),this.on(l,r),this}emit(l,...s){this.observers[l]&&Array.from(this.observers[l].entries()).forEach(([c,f])=>{for(let d=0;d<f;d++)c(...s)}),this.observers["*"]&&Array.from(this.observers["*"].entries()).forEach(([c,f])=>{for(let d=0;d<f;d++)c(l,...s)})}}const mp=new WeakSet,qo=(u,...l)=>{if(l.some(s=>!Ce(s)))throw new TypeError(`${u}: pass language, namespace${u==="addResource"?" and key":""} as separate strings; the dotted form ('en.translation.key') was removed in i18next v27`)};class pp extends nr{constructor(l,s={ns:["translation"],defaultNS:"translation"},r=Oa){super(),this.data=l||{},this.options=s,this.logger=r.create("resourceStore"),this.options.keySeparator===void 0&&(this.options.keySeparator="."),this.options.ignoreJSONStructure===void 0&&(this.options.ignoreJSONStructure=!0)}addNamespaces(l){this.options.ns.includes(l)||this.options.ns.push(l)}removeNamespaces(l){const s=this.options.ns.indexOf(l);s>-1&&this.options.ns.splice(s,1)}getResource(l,s,r,c={}){const f=c.keySeparator!==void 0?c.keySeparator:this.options.keySeparator,d=c.ignoreJSONStructure!==void 0?c.ignoreJSONStructure:this.options.ignoreJSONStructure,m=[l,s];r&&(Array.isArray(r)?m.push(...r):Ce(r)&&f?m.push(...r.split(f)):m.push(r));const h=$l(this.data,m);return h!=null||!d||!Ce(r)?h:zo(this.data?.[l]?.[s],r,f)}addResource(l,s,r,c,f={silent:!1}){qo("addResource",l,s,r);const d=f.keySeparator!==void 0?f.keySeparator:this.options.keySeparator;let m=[l,s];r&&(m=m.concat(d?r.split(d):r)),this.addNamespaces(s),cp(this.data,m,c),f.silent||this.emit("added",l,s,r,c)}addResources(l,s,r,c={silent:!1}){qo("addResources",l,s),Object.keys(r||{}).forEach(f=>{f==="__proto__"||f==="constructor"||this.addResource(l,s,f,r[f],{silent:!0})}),c.silent||this.emit("added",l,s,r)}addResourceBundle(l,s,r,c,f,d={silent:!1,skipCopy:!1}){qo("addResourceBundle",l,s);const m=[l,s];this.addNamespaces(s);let h=$l(this.data,m)||{};d.skipCopy||(r=JSON.parse(JSON.stringify(r))),c?nh(h,r,f):h={...h,...r},cp(this.data,m,h),d.silent||this.emit("added",l,s,r)}removeResourceBundle(l,s){this.hasResourceBundle(l,s)&&delete this.data[l][s],this.removeNamespaces(s),this.emit("removed",l,s)}hasResourceBundle(l,s){return this.getResource(l,s)!==void 0}getResourceBundle(l,s){return s||(s=this.options.defaultNS),this.getResource(l,s)}getDataByLanguage(l){return this.data[l]}hasLanguageSomeTranslations(l){const s=this.getDataByLanguage(l);return!!(s&&Object.keys(s)||[]).find(c=>{const f=s[c];return mp.has(f)?!0:!f||Object.keys(f).length===0?!1:(typeof f=="object"&&mp.add(f),!0)})}toJSON(){return this.data}}const ah=Symbol("i18next/PATH_KEY");function mb(){const u=[],l=Object.create(null);let s;return l.get=(r,c)=>(s?.revoke?.(),c===ah?u:(u.push(c),s=Proxy.revocable(r,l),s.proxy)),Proxy.revocable(Object.create(null),l).proxy}function wa(u,l){const{[ah]:s}=u(mb()),r=l?.keySeparator||".",c=l?.nsSeparator??":",f=l?.enableSelector==="strict";if(s.length>1&&c){const d=l?.ns,m=f?Array.isArray(d)?d:d?[d]:null:Array.isArray(d)?d:null;if(m&&(f?m:m.length>1?m.slice(1):[]).includes(s[0]))return`${s[0]}${c}${s.slice(1).join(r)}`}return s.join(r)}const hp=u=>u===0||typeof u=="bigint"&&!u,Gl=u=>!Ce(u)&&typeof u!="boolean"&&typeof u!="number";class Wl extends nr{constructor(l,s={}){super(),nb(["resourceStore","languageUtils","pluralResolver","interpolator","backendConnector","i18nFormat","utils","postProcessors"],l,this),this.options=s,this.options.keySeparator===void 0&&(this.options.keySeparator="."),this.logger=(l.logger||Oa).create("translator"),this.checkedLoadedFor={}}changeLanguage(l){l&&(this.language=l)}exists(l,s={interpolation:{}}){const r={...s};if(l==null)return!1;const c=this.resolve(l,r);if(c?.res===void 0)return!1;const f=Gl(c.res);return!(r.returnObjects===!1&&f)}extractFromKey(l,s){let r=s.nsSeparator!==void 0?s.nsSeparator:this.options.nsSeparator;r===void 0&&(r=":");const c=s.keySeparator!==void 0?s.keySeparator:this.options.keySeparator;let f=s.ns||this.options.defaultNS||[];const d=r&&l.includes(r),m=d&&!this.options.userDefinedKeySeparator&&!s.keySeparator&&!this.options.userDefinedNsSeparator&&!s.nsSeparator&&!fb(l,r,c);if(d&&!m){const h=l.match(this.interpolator.nestingRegexp);if(h&&h.length>0)return{key:l,namespaces:Ce(f)?[f]:f};const p=l.split(r);(r!==c||r===c&&this.options.ns.includes(p[0]))&&(f=p.shift()),l=p.join(c===!1?r:c)}return{key:l,namespaces:Ce(f)?[f]:f}}translate(l,s,r){let c=typeof s=="object"?{...s}:s;if(typeof c!="object"&&this.options.overloadTranslationOptionHandler&&(c=this.options.overloadTranslationOptionHandler(arguments)),typeof c=="object"&&(c={...c}),c||(c={}),l==null)return"";typeof l=="function"&&(l=wa(l,{...this.options,...c})),Array.isArray(l)||(l=[String(l)]),l=l.map(me=>typeof me=="function"?wa(me,{...this.options,...c}):String(me));const f=c.returnDetails!==void 0?c.returnDetails:this.options.returnDetails,d=c.keySeparator!==void 0?c.keySeparator:this.options.keySeparator,{key:m,namespaces:h}=this.extractFromKey(l[l.length-1],c),p=h[h.length-1];let v=c.nsSeparator!==void 0?c.nsSeparator:this.options.nsSeparator;v===void 0&&(v=":");const A=c.lng||this.language,j=c.appendNamespaceToCIMode||this.options.appendNamespaceToCIMode;if(A?.toLowerCase()==="cimode")return j?f?{res:`${p}${v}${m}`,usedKey:m,exactUsedKey:m,usedLng:A,usedNS:p,usedParams:this.getUsedParamsDetails(c)}:`${p}${v}${m}`:f?{res:m,usedKey:m,exactUsedKey:m,usedLng:A,usedNS:p,usedParams:this.getUsedParamsDetails(c)}:m;const y=this.resolve(l,c);let E=y?.res;const S=y?.usedKey||m,C=y?.exactUsedKey||m,x=["[object Number]","[object Function]","[object RegExp]"],J=c.joinArrays!==void 0?c.joinArrays:this.options.joinArrays,w=!this.i18nFormat||this.i18nFormat.handleAsObject,L=c.count!==void 0&&!Ce(c.count),N=Wl.hasDefaultValue(c),I=L?this.pluralResolver.getSuffix(A,c.count,c):"",B=c.ordinal&&L?this.pluralResolver.getSuffix(A,c.count,{ordinal:!1}):"",le=L&&!c.ordinal&&hp(c.count),F=this.options.pluralSeparator,ce=c.defaultValue??(L?c[`defaultValue${c.ordinal?`${F}ordinal${F}`:F}other`]:void 0),Ae=c[`defaultValue${I}`]??c[`defaultValue${B}`]??ce,z=(le?c[`defaultValue${F}zero`]:void 0)??Ae;let K=E;w&&!E&&N&&(K=z);const _=Gl(K),ie=Object.prototype.toString.apply(K),Y=w&&K&&_&&!x.includes(ie)&&!(Ce(J)&&Array.isArray(K)),G=Y&&!c.returnObjects&&!this.options.returnObjects;if(G&&this.options.returnedObjectHandler){const me=this.options.returnedObjectHandler(S,K,{...c,ns:h});return f?(y.res=me,y.usedParams=this.getUsedParamsDetails(c),y):me}if(G&&this.logger.warn("accessing an object - but returnObjects options is not enabled!"),Y&&!G){if(d){const me=Array.isArray(K),ae=me?[]:{},be=me?C:S;for(const q in K)if(Object.prototype.hasOwnProperty.call(K,q)){const R=`${be}${d}${q}`;N&&!E?ae[q]=this.translate(R,{...c,defaultValue:Gl(z)?z[q]:void 0,joinArrays:!1,ns:h}):ae[q]=this.translate(R,{...c,joinArrays:!1,ns:h}),ae[q]===R&&(ae[q]=K[q])}E=ae}}else if(w&&Ce(J)&&Array.isArray(E))E=E.join(J),E&&(E=this.extendTranslation(E,l,c,y,r));else{let me=!1,ae=!1;G&&(E=void 0),!this.isValidLookup(E)&&N&&!(G&&Gl(z))&&(me=!0,E=z),!this.isValidLookup(E)&&!(me&&E==="")&&(ae=!0,E=m);const q=(c.missingKeyNoValueFallbackToKey||this.options.missingKeyNoValueFallbackToKey)&&ae?void 0:E,R=N&&z!==E&&this.options.updateMissing;if(!G&&(ae||me||R)){if(this.logger.log(R?"updateKey":"missingKey",A,p,L&&!R?`${m}${this.pluralResolver.getSuffix(A,c.count,c)}`:m,R?z:E),d&&this.logger.debug){const ye=this.resolve(m,{...c,keySeparator:!1});ye&&ye.res&&this.logger.warn("Seems the loaded translations were in flat JSON format instead of nested. Either set keySeparator: false on init or make sure your translations are published in nested format.")}let ne=[];const ee=this.languageUtils.getFallbackCodes(this.options.fallbackLng,c.lng||this.language);if(this.options.saveMissingTo==="fallback"&&ee&&ee[0])for(let ye=0;ye<ee.length;ye++)ne.push(ee[ye]);else this.options.saveMissingTo==="all"?ne=this.languageUtils.toResolveHierarchy(c.lng||this.language):ne.push(c.lng||this.language);const re=(ye,Ee,xe)=>{const Se=N&&xe!==E?xe:q;this.options.missingKeyHandler?this.options.missingKeyHandler(ye,p,Ee,Se,R,c):this.backendConnector?.saveMissing&&this.backendConnector.saveMissing(ye,p,Ee,Se,R,c,void 0,this.utils?.hasLoadedNamespace),this.emit("missingKey",ye,p,Ee,E)};this.options.saveMissing&&(this.options.saveMissingPlurals&&L?ne.forEach(ye=>{const Ee=this.pluralResolver.getSuffixes(ye,c),xe=c[`defaultValue${F}zero`];le&&xe!==void 0&&xe!==null&&!Ee.includes(`${F}zero`)&&Ee.push(`${F}zero`),Ee.forEach(Se=>{re([ye],m+Se,c[`defaultValue${Se}`]??(Se===I?Ae:ce)??z)})}):re(ne,m,z))}E=this.extendTranslation(E,l,c,y,r),ae&&E===m&&this.options.appendNamespaceToMissingKey&&(E=`${p}${v}${m}`),(ae||me)&&this.options.parseMissingKeyHandler&&(E=this.options.parseMissingKeyHandler(this.options.appendNamespaceToMissingKey?`${p}${v}${m}`:m,me?E:void 0,c))}return f?(y.res=E,y.usedParams=this.getUsedParamsDetails(c),y):E}extendTranslation(l,s,r,c,f){if(this.i18nFormat?.parse)l=this.i18nFormat.parse(l,{...this.options.interpolation.defaultVariables,...r},r.lng||this.language||c.usedLng,c.usedNS,c.usedKey,{resolved:c});else if(!r.skipInterpolation){r.interpolation&&this.interpolator.init({...r,interpolation:{...this.options.interpolation,...r.interpolation}});const h=Ce(l)&&(r?.interpolation?.skipOnVariables!==void 0?r.interpolation.skipOnVariables:this.options.interpolation.skipOnVariables);let p;if(h){const A=l.includes(this.interpolator.nestingPrefixText)?l.match(this.interpolator.nestingRegexp):null;p=A&&A.length}let v=r.replace&&!Ce(r.replace)?r.replace:r;if(this.options.interpolation.defaultVariables&&(v={...this.options.interpolation.defaultVariables,...v}),l=this.interpolator.interpolate(l,v,r.lng||this.language||c.usedLng,r),h){const A=l.includes(this.interpolator.nestingPrefixText)?l.match(this.interpolator.nestingRegexp):null,j=A&&A.length;p<j&&(r.nest=!1)}!r.lng&&c&&c.res&&(r.lng=this.language||c.usedLng),r.nest!==!1&&(l=this.interpolator.nest(l,(...A)=>f?.[0]===A[0]&&!r.context?(this.logger.warn(`It seems you are nesting recursively key: ${A[0]} in key: ${s[0]}`),null):this.translate(...A,s),r)),r.interpolation&&this.interpolator.reset()}const d=r.postProcess||this.options.postProcess,m=Ce(d)?[d]:d;if(l!=null&&m?.length&&r.applyPostProcessor!==!1){const h=this.options?.postProcessPassResolved?{i18nResolved:{...c,usedParams:this.getUsedParamsDetails(r)},...r}:r;m.forEach(p=>{const v=this.postProcessors?.[p];if(!v){this.logger.once(`postProcess:${p}`,"warn",`postProcess: '${p}' is not registered on this i18next instance; call use() with it on this instance`);return}l=v.process(l,s,h,this)??l})}return l}resolve(l,s={}){let r,c,f,d,m;return Ce(l)&&(l=[l]),Array.isArray(l)&&(l=l.map(h=>typeof h=="function"?wa(h,{...this.options,...s}):h)),l.forEach(h=>{if(this.isValidLookup(r))return;const p=this.extractFromKey(h,s),v=p.key;c=v;let A=p.namespaces;this.options.fallbackNS&&(A=A.concat(this.options.fallbackNS));const j=s.count!==void 0&&!Ce(s.count),y=j&&!s.ordinal&&hp(s.count),E=s.context!==void 0&&(Ce(s.context)||typeof s.context=="number")&&s.context!=="",S=s.lngs?s.lngs:this.languageUtils.toResolveHierarchy(s.lng||this.language,s.fallbackLng);A.forEach(C=>{this.isValidLookup(r)||(m=C,!this.checkedLoadedFor[`${S[0]}-${C}`]&&this.utils?.hasLoadedNamespace&&!this.utils?.hasLoadedNamespace(m)&&(this.checkedLoadedFor[`${S[0]}-${C}`]=!0,this.logger.warn(`key "${c}" for languages "${S.join(", ")}" won't get resolved as namespace "${m}" was not yet loaded`,"This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!")),S.forEach(x=>{if(this.isValidLookup(r))return;d=x;const J=[v];if(this.i18nFormat?.addLookupKeys)this.i18nFormat.addLookupKeys(J,v,x,C,s);else{let L;j&&(L=this.pluralResolver.getSuffix(x,s.count,s));const N=`${this.options.pluralSeparator}zero`,I=`${this.options.pluralSeparator}ordinal${this.options.pluralSeparator}`;if(j&&(s.ordinal&&L.startsWith(I)&&J.push(v+L.replace(I,this.options.pluralSeparator)),J.push(v+L),y&&J.push(v+N)),E){const B=`${v}${this.options.contextSeparator||"_"}${s.context}`;J.push(B),j&&(s.ordinal&&L.startsWith(I)&&J.push(B+L.replace(I,this.options.pluralSeparator)),J.push(B+L),y&&J.push(B+N))}if(j){const B=`${s.ordinal?I:this.options.pluralSeparator}other`;L!==B&&(E&&J.unshift(`${v}${this.options.contextSeparator||"_"}${s.context}${B}`),J.unshift(v+B))}}let w;for(;w=J.pop();)this.isValidLookup(r)||(f=w,r=this.getResource(x,C,w,s))}))})}),{res:r,usedKey:c,exactUsedKey:f,usedLng:d,usedNS:m}}isValidLookup(l){return l!==void 0&&!(!this.options.returnNull&&l===null)&&!(!this.options.returnEmptyString&&l==="")}getResource(l,s,r,c={}){return this.i18nFormat?.getResource?this.i18nFormat.getResource(l,s,r,c):this.resourceStore.getResource(l,s,r,c)}getUsedParamsDetails(l={}){const s=["defaultValue","ordinal","context","replace","lng","lngs","fallbackLng","ns","keySeparator","nsSeparator","returnObjects","returnDetails","joinArrays","postProcess","interpolation"],r=l.replace&&!Ce(l.replace);let c=r?l.replace:l;if(r&&typeof l.count<"u"&&(c={...c,count:l.count}),this.options.interpolation.defaultVariables&&(c={...this.options.interpolation.defaultVariables,...c}),!r){c={...c};for(const f of s)delete c[f]}return c}static hasDefaultValue(l){const s="defaultValue";for(const r in l)if(Object.prototype.hasOwnProperty.call(l,r)&&r.startsWith(s)&&l[r]!==void 0)return!0;return!1}}class gp{constructor(l,s=Oa){this.options=l,this.supportedLngs=this.options.supportedLngs||!1,this.logger=s.create("languageUtils"),this.resolveHierarchyCache={},this.formattedCodes=new Map}clearCache(){this.resolveHierarchyCache={},this.formattedCodes.clear()}getScriptPartFromCode(l){if(l=ys(l),!l||!l.includes("-"))return null;const s=l.split("-");return s.length===2||(s.pop(),s[s.length-1].toLowerCase()==="x")?null:this.formatLanguageCode(s.join("-"))}getLanguagePartFromCode(l){if(l=ys(l),!l)return l;if(!l.includes("-"))return this.formatLanguageCode(l);const s=l.split("-");return this.formatLanguageCode(s[0])}formatLanguageCode(l){if(!Ce(l))return l;let s=this.formattedCodes.get(l);return s!==void 0||(s=this.formatUncached(l),this.formattedCodes.size>=1e3&&this.formattedCodes.clear(),this.formattedCodes.set(l,s)),s}formatUncached(l){const s=l.includes("-");if(s||this.options.cleanCode!==!1){let r;try{r=Intl.getCanonicalLocales(l)[0]}catch{}if(r&&(s||r.toLowerCase()===l.toLowerCase()))return this.options.lowerCaseLng?r.toLowerCase():r;if(r)return l.toLowerCase()}return this.options.lowerCaseLng||this.options.cleanCode&&!s?l.toLowerCase():l}isSupportedCode(l){if((this.options.load==="languageOnly"||this.options.nonExplicitSupportedLngs)&&(l=this.getLanguagePartFromCode(l)),!this.supportedLngs||!this.supportedLngs.length)return!0;if(!Array.isArray(this.supportedLngs))return this.supportedLngs.includes(l);const s=this.formatLanguageCode(l);return this.supportedLngs.some(r=>this.formatLanguageCode(r)===s)}getBestMatchFromCodes(l){if(!l)return null;let s;return l.forEach(r=>{if(s)return;const c=this.formatLanguageCode(r);(!this.options.supportedLngs||this.isSupportedCode(c))&&(s=c)}),!s&&this.options.supportedLngs&&l.forEach(r=>{if(s)return;const c=this.getScriptPartFromCode(r);if(this.isSupportedCode(c))return s=c;const f=this.getLanguagePartFromCode(r);if(this.isSupportedCode(f))return s=f;s=this.options.supportedLngs.map(d=>this.formatLanguageCode(d)).find(d=>d===f?!0:!d.includes("-")&&!f.includes("-")?!1:!!(d.includes("-")&&!f.includes("-")&&d.slice(0,d.indexOf("-"))===f))}),s||(s=this.getFallbackCodes(this.options.fallbackLng)[0]),s}getFallbackCodes(l,s){if(!l)return[];if(typeof l=="function"&&(l=l(s)),Ce(l)&&(l=[l]),Array.isArray(l))return l;const r=f=>Object.prototype.hasOwnProperty.call(l,f)?l[f]:void 0;if(!s)return r("default")||[];let c=r(s);return c||(c=r(this.getScriptPartFromCode(s))),c||(c=r(this.formatLanguageCode(s))),c||(c=r(this.getLanguagePartFromCode(s))),c||(c=r("default")),c||[]}toResolveHierarchy(l,s){const r=this.options.fallbackLng,c=Array.isArray(r)?r.join("|"):r;c!==this._cachedFallbackLng&&(this.resolveHierarchyCache={},this._cachedFallbackLng=c);const f=s===void 0||s===!1||Ce(s),d=s===void 0&&typeof this.options.fallbackLng=="function",m=Ce(l)&&f&&!d;let h=null;if(m){let j;s===void 0?j="undefined":s===!1?j="boolean:false":j=`string:${s}`,h=`${l.length}:${l}|${j}`}if(h!==null){const j=this.resolveHierarchyCache[h];if(j!==void 0)return j.slice()}const p=this.getFallbackCodes((s===!1?[]:s)||this.options.fallbackLng||[],l),v=[],A=j=>{j&&(this.isSupportedCode(j)?v.push(j):this.logger.warn(`rejecting language code not found in supportedLngs: ${j}`))};return Ce(l)&&(l.includes("-")||l.includes("_"))?(this.options.load!=="languageOnly"&&A(this.formatLanguageCode(l)),this.options.load!=="languageOnly"&&this.options.load!=="currentOnly"&&A(this.getScriptPartFromCode(l)),this.options.load!=="currentOnly"&&A(this.getLanguagePartFromCode(l))):Ce(l)&&A(this.formatLanguageCode(l)),p.forEach(j=>{const y=this.formatLanguageCode(j);v.includes(y)||A(y)}),h!==null?(Object.keys(this.resolveHierarchyCache).length>=1e3&&(this.resolveHierarchyCache={}),this.resolveHierarchyCache[h]=v,v.slice()):v}}const vp={zero:0,one:1,two:2,few:3,many:4,other:5},Ap={select:u=>u===1?"one":"other",resolvedOptions:()=>({pluralCategories:["one","other"]})};class pb{constructor(l,s={},r=Oa){this.languageUtils=l,this.options=s,this.logger=r.create("pluralResolver"),this.pluralRulesCache={}}clearCache(){this.pluralRulesCache={}}getRule(l,s={}){const r=ys(l==="dev"?"en":l),c=s.ordinal?"ordinal":"cardinal",f=JSON.stringify({cleanedCode:r,type:c});if(f in this.pluralRulesCache)return this.pluralRulesCache[f];let d;try{d=new Intl.PluralRules(r,{type:c})}catch{if(typeof Intl>"u")return this.logger.error("No Intl support, please use an Intl polyfill!"),Ap;if(!l.match(/-|_/))return Ap;const h=this.languageUtils.getLanguagePartFromCode(l);d=this.getRule(h,s)}return Object.keys(this.pluralRulesCache).length>=1e3&&(this.pluralRulesCache={}),this.pluralRulesCache[f]=d,d}needsPlural(l,s={}){let r=this.getRule(l,s);return r||(r=this.getRule("dev",s)),r?.resolvedOptions().pluralCategories.length>1}getPluralFormsOfKey(l,s,r={}){return this.getSuffixes(l,r).map(c=>`${s}${c}`)}getSuffixes(l,s={}){let r=this.getRule(l,s);return r||(r=this.getRule("dev",s)),r?r.resolvedOptions().pluralCategories.sort((c,f)=>vp[c]-vp[f]).map(c=>`${this.options.prepend}${s.ordinal?`ordinal${this.options.prepend}`:""}${c}`):[]}getSuffix(l,s,r={}){const c=this.getRule(l,r);if(c){const f=typeof s=="bigint"?Number(s):s;return`${this.options.prepend}${r.ordinal?`ordinal${this.options.prepend}`:""}${c.select(f)}`}return this.logger.warn(`no plural rule found for: ${l}`),this.getSuffix("dev",s,r)}}const bp=(u,l,s,r=".",c=!0)=>{let f=ib(u,l,s);return f==null&&c&&Ce(s)&&(f=zo(u,s,r),f===void 0&&(f=zo(l,s,r))),f},yp=u=>bi(u).replace(/["'\\&<>\u0000-\u001f]/g,l=>`\\u${l.charCodeAt(0).toString(16).padStart(4,"0")}`);class _p{constructor(l={},s=Oa){this.logger=s.create("interpolator"),this.options=l,this.format=l?.interpolation?.format||(r=>r),this.init(l)}init(l={}){l.interpolation||(l.interpolation={escapeValue:!0});const{escape:s,escapeValue:r,useRawValueToEscape:c,prefix:f,suffix:d,formatSeparator:m,unescapeSuffix:h,unescapePrefix:p,nestingPrefix:v,nestingSuffix:A,nestingOptionsSeparator:j,maxReplaces:y,alwaysFormat:E}=l.interpolation;this.escape=s!==void 0?s:rb,this.escapeValue=r!==void 0?r:!0,this.useRawValueToEscape=c!==void 0?c:!1,this.prefix=f?ra(f):"{{",this.suffix=d?ra(d):"}}",this.formatSeparator=m||",",this.unescapePrefix=h?"":p?ra(p):"-",this.unescapeSuffix=this.unescapePrefix?"":h?ra(h):"",this.prefixText=f||"{{",this.nestingPrefixText=v||"$t(",this.nestingPrefix=ra(v||"$t("),this.nestingSuffix=ra(A||")"),this.nestingOptionsSeparator=j||",",this.maxReplaces=y||1e3,this.alwaysFormat=E!==void 0?E:!1,this.resetRegExp()}reset(){this.options&&this.init(this.options)}resetRegExp(){const l=(s,r)=>s?.source===r?(s.lastIndex=0,s):new RegExp(r,"g");this.regexp=l(this.regexp,`${this.prefix}(.+?)${this.suffix}`),this.regexpUnescape=l(this.regexpUnescape,`${this.prefix}${this.unescapePrefix}(.+?)${this.unescapeSuffix}${this.suffix}`),this.nestingRegexp=l(this.nestingRegexp,`${this.nestingPrefix}((?:[^()"']|"[^"]*"|'[^']*'|\\((?:[^()"']|"[^"]*"|'[^']*')*\\))*?)${this.nestingSuffix}`)}interpolate(l,s,r,c,f){let d,m,h;const p=l,v=this.options&&this.options.interpolation&&this.options.interpolation.defaultVariables||{},A=x=>{if(!x.includes(this.formatSeparator)){const N=bp(s,v,x,this.options.keySeparator,this.options.ignoreJSONStructure);return this.alwaysFormat?this.format(N,void 0,r,{...c,...s,interpolationkey:x}):N}const J=x.split(this.formatSeparator),w=J.shift().trim(),L=J.join(this.formatSeparator).trim();return this.format(bp(s,v,w,this.options.keySeparator,this.options.ignoreJSONStructure),L,r,{...c,...s,interpolationkey:w})};this.resetRegExp(),typeof l=="string"&&/\$t\([^)]*\{[^}]*\{\{-/.test(l)&&this.logger.warn("nesting options string contains a variable inserted unescaped with {{- }}: if its value is attacker-controlled it can inject additional nesting options (e.g. redirect lng/ns). Use {{var}} there, which is escaped for the options, or sanitise untrusted input before passing it to t().");const j=c?.missingInterpolationHandler||this.options.missingInterpolationHandler,y=c?.interpolation?.skipOnVariables!==void 0?c.interpolation.skipOnVariables:this.options.interpolation.skipOnVariables;if(Ce(l)&&!l.includes(this.prefixText))return l;if(!f&&(f=x=>this.escapeValue?this.escape(x):x,Ce(l)&&l.includes(this.nestingPrefixText))){const x=new RegExp(this.nestingRegexp),J=new RegExp(`${ra(this.nestingOptionsSeparator)}[ ]*{`);let w="",L=0,N;for(;N=x.exec(l);){const I=N.index+this.nestingPrefixText.length,B=J.exec(N[1]),le=B?I+B.index+B[0].length-1:-1,F=I+N[1].lastIndexOf("}")+1;le!==-1&&F>le&&!l.startsWith(this.prefixText,le)&&(w+=this.interpolate(l.slice(L,le),s,r,c,f)+l.slice(le,F),L=F)}if(L)return w+this.interpolate(l.slice(L),s,r,c,f)}const E=[{regex:this.regexpUnescape,safeValue:x=>x},{regex:this.regexp,safeValue:f}],S=[];let C=0;return E.forEach(x=>{for(h=0;d=x.regex.exec(l);){const J=d.index-C,w=S.find(([I,B])=>J>=I&&J<B);if(w){x.regex.lastIndex=w[1]+C;continue}const L=d[1].trim();if(m=A(L),m===void 0)if(typeof j=="function"){const I=j(l,d,c);m=Ce(I)?I:""}else if(c&&Object.prototype.hasOwnProperty.call(c,L.split(this.formatSeparator)[0].trim()))m="";else if(y){this.logger.debug&&this.logger.once(`${p}\0${d[0]}`,"warn",`missed to pass in variable ${L} for interpolating ${p}`),m=d[0];continue}else this.logger.warn(`missed to pass in variable ${L} for interpolating ${l}`),m="";else!Ce(m)&&!this.useRawValueToEscape&&(m=bi(m));const N=bi(x.safeValue(m));if(l=l.slice(0,d.index)+N+l.slice(d.index+d[0].length),y?(x.regex===this.regexpUnescape?S.push([d.index,d.index+N.length]):C+=N.length-d[0].length,x.regex.lastIndex+=N.length,x.regex.lastIndex-=d[0].length):x.regex.lastIndex=0,h++,h>=this.maxReplaces)break}}),l}nest(l,s,r={}){let c,f,d;const m=(A,j)=>{const y=this.nestingOptionsSeparator;if(!A.includes(y))return A;const E=A.split(new RegExp(`${ra(y)}[ ]*{`)),S=`{${E[1]}`;A=E[0];let C;const x=J=>{C=this.interpolate(S,j,r.lng,r,J);const w=C.match(/'/g),L=C.match(/"/g);return((w?.length??0)%2===0&&!L||(L?.length??0)%2!==0)&&(C=C.replace(/'/g,'"')),JSON.parse(C)};try{const J=x(yp),w=this.escapeValue?Object.keys(J).filter(L=>L.startsWith("defaultValue")||L==="joinArrays"):[];if(w.length){const L=x(N=>yp(this.escape(N)));w.forEach(N=>{J[N]=L[N]})}d=j?{...j,...J}:J}catch(J){return this.logger.warn(`failed parsing options string in nesting for key ${A}`,J),`${A}${y}${C}`}return d.defaultValue&&d.defaultValue.includes(this.prefix)&&delete d.defaultValue,A};if(Ce(l)&&!l.includes(this.nestingPrefixText))return l;const h=new RegExp(this.nestingRegexp);let p="",v=0;for(;c=h.exec(l);){let A=[];d={...r},d=d.replace&&!Ce(d.replace)?d.replace:d,d.applyPostProcessor=!1,delete d.defaultValue;const j=/{.*}/s.test(c[1])?c[1].lastIndexOf("}")+1:c[1].indexOf(this.formatSeparator);if(j!==-1&&(A=c[1].slice(j).split(this.formatSeparator).map(y=>y.trim()).filter(Boolean),c[1]=c[1].slice(0,j)),f=s(m.call(this,c[1].trim(),d),d),f&&c[0]===l&&!Ce(f))return f;Ce(f)||(f=bi(f)),f||(this.logger.warn(`missed to resolve ${c[1]} for nesting ${l}`),f=""),A.length&&(f=A.reduce((y,E)=>this.format(y,E,r.lng,{...r,interpolationkey:c[1].trim()}),f.trim())),p+=l.slice(v,c.index)+bi(f),v=h.lastIndex,this.regexp.lastIndex=0}return v?p+l.slice(v):l}}const hb=u=>{let l=u.toLowerCase().trim();const s={};if(u.includes("(")){const r=u.split("(");l=r[0].toLowerCase().trim();const c=r[1].slice(0,-1);l==="currency"&&!c.includes(":")?s.currency||(s.currency=c.trim()):l==="relativetime"&&!c.includes(":")?s.range||(s.range=c.trim()):c.split(";").forEach(d=>{if(d){const[m,...h]=d.split(":"),p=h.join(":").trim().replace(/^'+|'+$/g,""),v=m.trim();s[v]||(s[v]=p),p==="false"&&(s[v]=!1),p==="true"&&(s[v]=!0),!isNaN(p)&&p.trim()!==""&&(s[v]=parseFloat(p))}})}return{formatName:l,formatOptions:s}},gb=1e3,jp=u=>{const l=new Map;return(s,r,c)=>{let f=c;c&&c.interpolationkey&&c.formatParams&&c.formatParams[c.interpolationkey]&&c[c.interpolationkey]&&(f={...f,[c.interpolationkey]:void 0});let d;try{d=r+JSON.stringify(f)}catch{return u(ys(r),c)(s)}let m=l.get(d);return m||(m=u(ys(r),c),l.size>=gb&&l.delete(l.keys().next().value),l.set(d,m)),m(s)}},vb=u=>(l,s,r)=>u(ys(s),r)(l);class Ab{constructor(l={}){this.logger=Oa.create("formatter"),this.options=l,this.init(l)}init(l,s={interpolation:{}}){l?.logger?.create&&(this.logger=l.logger.create("formatter")),this.formatSeparator=s.interpolation.formatSeparator||",";const r=s.cacheInBuiltFormats?jp:vb;this.formats={number:r((c,f)=>{const d=new Intl.NumberFormat(c,{...f});return m=>d.format(m)}),currency:r((c,f)=>{const d=new Intl.NumberFormat(c,{...f,style:"currency"});return m=>d.format(m)}),datetime:r((c,f)=>{const d=new Intl.DateTimeFormat(c,{...f});return m=>d.format(m)}),relativetime:r((c,f)=>{const d=new Intl.RelativeTimeFormat(c,{...f});return m=>d.format(m,f.range||"day")}),list:r((c,f)=>{const d=new Intl.ListFormat(c,{...f});return m=>d.format(m)})}}add(l,s){this.formats[l.toLowerCase().trim()]=s}addCached(l,s){this.formats[l.toLowerCase().trim()]=jp(s)}format(l,s,r,c={}){if(!s||l==null)return l;const f=s.split(this.formatSeparator),d=[];for(let h=0;h<f.length;h++){let p=f[h];for(;p.indexOf("(")>-1&&!p.includes(")")&&h+1<f.length;)p=`${p}${this.formatSeparator}${f[++h]}`;d.push(p)}return d.reduce((h,p)=>{const{formatName:v,formatOptions:A}=hb(p);if(this.formats[v]){let j=h;try{const y=c?.formatParams?.[c.interpolationkey]||{},E=y.locale||y.lng||c.locale||c.lng||r;j=this.formats[v](h,E,{...A,...c,...y})}catch(y){this.logger.warn(y)}return j}else this.logger.warn(`there was no format function for ${v}`);return h},l)}}const bb=1e3,yb=(u,l)=>{u.pending[l]!==void 0&&(delete u.pending[l],u.pendingCount--)};class _b extends nr{constructor(l,s,r,c={}){super(),this.backend=l,this.store=s,this.services=r,this.languageUtils=r.languageUtils,this.options=c,this.logger=(r.logger||Oa).create("backendConnector"),this.waitingReads=[],this.maxParallelReads=c.maxParallelReads||10,this.readingCalls=0,this.maxRetries=c.maxRetries>=0?c.maxRetries:5,this.retryTimeout=c.retryTimeout>=1?c.retryTimeout:350,this.state={},this.failed=new Set,this.queue=[],this.backend?.init?.(r,c.backend,c),this.callbackApi=Mo(this.backend),this.backend&&this.callbackApi===void 0&&(this.backend.read||this.backend.create)&&this.logger.deprecate("backend: set callbackApi to declare the calling convention (true: read(language, namespace, callback) and create(languages, namespace, key, fallbackValue, callback, options); false: both return a promise or a value); guessing it from the number of parameters is deprecated")}queueLoad(l,s,r,c){const f={},d={},m={},h={};return l.forEach(p=>{let v=!0;s.forEach(A=>{const j=`${p}|${A}`;!r.reload&&this.store.hasResourceBundle(p,A)?this.state[j]=2:!r.reload&&this.state[j]<0||(this.state[j]===1?d[j]===void 0&&(d[j]=!0):(this.state[j]=1,v=!1,d[j]===void 0&&(d[j]=!0),f[j]===void 0&&(f[j]=!0),h[A]===void 0&&(h[A]=!0)))}),v||(m[p]=!0)}),(Object.keys(f).length||Object.keys(d).length)&&this.queue.push({pending:d,pendingCount:Object.keys(d).length,loaded:{},errors:[],callback:c}),{toLoad:Object.keys(f),pending:Object.keys(d),toLoadLanguages:Object.keys(m),toLoadNamespaces:Object.keys(h)}}loaded(l,s,r){const c=l.split("|"),f=c[0],d=c[1];if(s&&this.emit("failedLoading",f,d,s),!s&&r&&this.store.addResourceBundle(f,d,r,void 0,void 0,{skipCopy:!0}),this.state[l]=s?-1:2,s&&r&&(this.state[l]=0),this.failed.delete(l),s&&(this.failed.add(l),this.failed.size>bb)){const p=this.failed.values().next().value;this.failed.delete(p),this.state[p]<1&&delete this.state[p]}const m={},h=[];if(this.queue.forEach(p=>{if(sb(p.loaded,[f],d),yb(p,l),s&&p.errors.push(s),p.pendingCount===0&&!p.done){Object.keys(p.loaded).forEach(v=>{Object.prototype.hasOwnProperty.call(m,v)||(m[v]={});const A=p.loaded[v];A.length&&A.forEach(j=>{m[v][j]===void 0&&(m[v][j]=!0)})}),p.done=!0;try{p.errors.length?p.callback(p.errors):p.callback()}catch(v){h.push(v)}}}),this.queue=this.queue.filter(p=>!p.done),this.emit("loaded",m),h.length)throw h[0]}read(l,s,r,c=0,f=this.retryTimeout,d){if(!l.length)return d(null,{});if(this.readingCalls>=this.maxParallelReads){this.waitingReads.push({lng:l,ns:s,fcName:r,tried:c,wait:f,callback:d});return}this.readingCalls++;const m=(p,v)=>{if(this.readingCalls--,this.waitingReads.length>0){const A=this.waitingReads.shift();this.read(A.lng,A.ns,A.fcName,A.tried,A.wait,A.callback)}if(p&&v&&c<this.maxRetries){setTimeout(()=>{this.read(l,s,r,c+1,f*2,d)},f);return}d(p,v)},h=this.backend[r].bind(this.backend);if(this.callbackApi===!1||this.callbackApi===void 0&&h.length===2){let p;try{p=h(l,s)}catch(v){m(v);return}p&&typeof p.then=="function"?p.then(v=>m(null,v),m):m(null,p);return}return h(l,s,m)}prepareLoading(l,s,r={},c){if(!this.backend)return this.logger.warn("No backend was added via i18next.use. Will not load resources."),c&&c();Ce(l)&&(l=this.languageUtils.toResolveHierarchy(l)),Ce(s)&&(s=[s]);const f=this.queueLoad(l,s,r,c);if(!f.toLoad.length)return f.pending.length||c(),null;f.toLoad.forEach(d=>{this.loadOne(d)})}load(l,s,r){this.prepareLoading(l,s,{},r)}reload(l,s,r){this.prepareLoading(l,s,{reload:!0},r)}loadOne(l,s=""){const r=l.split("|"),c=r[0],f=r[1];this.read(c,f,"read",void 0,void 0,(d,m)=>{d&&this.logger.warn(`${s}loading namespace ${f} for language ${c} failed`,d),!d&&m&&this.logger.log(`${s}loaded namespace ${f} for language ${c}`,m),this.loaded(l,d,m)})}saveMissing(l,s,r,c,f,d={},m=()=>{},h=this.newestCloneHasLoadedNamespace||this.services?.utils?.hasLoadedNamespace){if(h&&!h(s)){this.logger.warn(`did not save key "${r}" as the namespace "${s}" was not yet loaded`,"This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!");return}if(!(r==null||r==="")){if(this.backend?.create){const p={...d,isUpdate:f},v=this.backend.create.bind(this.backend);if(this.callbackApi===!1||this.callbackApi===void 0&&v.length<6)try{let A;this.callbackApi===!1||v.length===5?A=v(l,s,r,c,p):A=v(l,s,r,c),A&&typeof A.then=="function"?A.then(j=>m(null,j)).catch(m):m(null,A)}catch(A){m(A)}else v(l,s,r,c,m,p)}!l||!l[0]||this.store.addResource(l[0],s,r,c)}}}const Do=()=>({debug:!1,initAsync:!0,ns:["translation"],defaultNS:["translation"],fallbackLng:!1,fallbackNS:!1,supportedLngs:!1,nonExplicitSupportedLngs:!1,load:"all",preload:!1,keySeparator:".",nsSeparator:":",pluralSeparator:"_",contextSeparator:"_",enableSelector:!1,partialBundledLanguages:!1,saveMissing:!1,updateMissing:!1,saveMissingTo:"fallback",saveMissingPlurals:!0,missingKeyHandler:!1,missingInterpolationHandler:!1,postProcess:!1,postProcessPassResolved:!1,returnNull:!1,returnEmptyString:!1,returnObjects:!1,joinArrays:!1,returnedObjectHandler:!1,parseMissingKeyHandler:!1,appendNamespaceToMissingKey:!1,appendNamespaceToCIMode:!1,overloadTranslationOptionHandler:u=>{let l={};if(typeof u[1]=="object"&&(l=u[1]),Ce(u[1])&&(l.defaultValue=u[1]),Ce(u[2])&&(l.tDescription=u[2]),typeof u[2]=="object"||typeof u[3]=="object"){const s=u[3]||u[2];Object.keys(s).forEach(r=>{l[r]=s[r]})}return l},interpolation:{escapeValue:!0,prefix:"{{",suffix:"}}",formatSeparator:",",unescapePrefix:"-",nestingPrefix:"$t(",nestingSuffix:")",nestingOptionsSeparator:",",maxReplaces:1e3,skipOnVariables:!0},cacheInBuiltFormats:!0}),Sp=u=>(Ce(u.ns)&&(u.ns=[u.ns]),Ce(u.fallbackLng)&&(u.fallbackLng=[u.fallbackLng]),Ce(u.fallbackNS)&&(u.fallbackNS=[u.fallbackNS]),u.supportedLngs&&!u.supportedLngs.includes("cimode")&&(u.supportedLngs=u.supportedLngs.concat(["cimode"])),u),Yl=()=>{},xp=u=>{const l=Do(),s={...l,...u};return s.interpolation={...l.interpolation,...u.interpolation},typeof s.overloadTranslationOptionHandler!="function"&&(s.overloadTranslationOptionHandler=l.overloadTranslationOptionHandler),s},Ep=u=>{const l=[].concat(u.supportedLngs||[],u.preload||[]);l.push(...Object.keys(u.resources||{}));const s=u.fallbackLng;return Ce(s)||Array.isArray(s)?l.push(...[].concat(s)):s&&typeof s=="object"&&Object.keys(s).forEach(r=>{r!=="default"&&l.push(r),l.push(...[].concat(s[r]))}),l},Co=(u,l)=>!Ce(l)||tb(l)||u.configuredLngs?.has(l)?!1:(u.logger.once(`lng:${l}`,"warn",`refused the language code '${l.slice(0,64)}' from lng, changeLanguage(), the language detector or loadLanguages(): it is not configured and has other characters than letters, digits, '-', '_', '@' and '.' (or '..', or more than 128). List it in supportedLngs to use it`),!0),jb=u=>{Object.getOwnPropertyNames(Object.getPrototypeOf(u)).forEach(s=>{typeof u[s]=="function"&&(u[s]=u[s].bind(u))})};class _i extends nr{constructor(l={},s){if(super(),this.userOptions=Sp(l),this.options=xp(this.userOptions),this.services={postProcessors:Object.create(null)},this.logger=new Si(null,this.options),this.modules={external:[]},jb(this),s&&!this.isInitialized&&!l.isClone){if(!this.userOptions.initAsync)return this.init(l,s),this;setTimeout(()=>{this.init(l,s)},0)}}init(l={},s){this.isInitializing=!0,typeof l=="function"&&(s=l,l={}),l.defaultNS==null&&l.ns&&(Ce(l.ns)?l.defaultNS=l.ns:l.ns.includes("translation")||(l.defaultNS=l.ns[0])),Sp(l);const r={...this.userOptions,...l};this.options=xp({...this.options,...l}),r.keySeparator!==void 0&&(this.options.userDefinedKeySeparator=r.keySeparator),r.nsSeparator!==void 0&&(this.options.userDefinedNsSeparator=r.nsSeparator),this.options.isClone||(this.configuredLngs=new Set([...this.configuredLngs||[],...Ep(r)]));const c=p=>p?typeof p=="function"?new p:p:null;if(!this.options.isClone){this.logger.init(c(this.modules.logger),this.options);const{logger:p}=this;this.pendingWarnings?.forEach(y=>this.logger.warn(y)),this.pendingWarnings=void 0;let v;this.modules.formatter?v=this.modules.formatter:v=Ab;const A=new gp(this.options,p);this.store=new pp(this.options.resources,this.options,p);const j=this.services;j.logger=p,j.resourceStore=this.store,j.languageUtils=A,j.pluralResolver=new pb(A,{prepend:this.options.pluralSeparator},p),v&&(j.formatter=c(v),j.formatter.init&&j.formatter.init(j,this.options),this.options.interpolation.format=j.formatter.format.bind(j.formatter)),j.interpolator=new _p(this.options,p),j.utils={hasLoadedNamespace:this.hasLoadedNamespace.bind(this),reloadResources:this.reloadResources.bind(this)},j.backendConnector=new _b(c(this.modules.backend),j.resourceStore,j,this.options),j.backendConnector.on("*",(y,...E)=>{this.emit(y,...E)}),this.modules.languageDetector&&(j.languageDetector=c(this.modules.languageDetector),j.languageDetector.init&&j.languageDetector.init(j,this.options.detection,this.options),j.languageDetector.async&&Mo(j.languageDetector)===void 0&&this.logger.deprecate("languageDetector: set callbackApi to declare how the async detect() answers (true: detect(callback); false: detect() returns a promise); guessing it from the number of parameters is deprecated")),this.modules.i18nFormat&&(j.i18nFormat=c(this.modules.i18nFormat),j.i18nFormat.init&&j.i18nFormat.init(this)),this.translator=new Wl(this.services,this.options),this.translator.on("*",(y,...E)=>{this.emit(y,...E)}),this.modules.external.forEach(y=>{y.init&&y.init(this)})}if(this.format=this.options.interpolation.format,s||(s=Yl),this.options.fallbackLng&&!this.services.languageDetector&&!this.options.lng){const p=this.services.languageUtils.getFallbackCodes(this.options.fallbackLng);p.length>0&&p[0]!=="dev"&&(this.options.lng=p[0])}!this.services.languageDetector&&!this.options.lng&&this.logger.warn("init: no languageDetector is used and no lng is defined"),["getResource","hasResourceBundle","getResourceBundle","getDataByLanguage"].forEach(p=>{this[p]=(...v)=>this.store[p](...v)}),["addResource","addResources","addResourceBundle","removeResourceBundle"].forEach(p=>{this[p]=(...v)=>(this.store[p](...v),this)});const m=Ai(),h=()=>{const p=(v,A)=>{this.isInitializing=!1,this.isInitialized&&!this.initializedStoreOnce&&this.logger.warn("init: i18next is already initialized. You should call init just once!"),this.isInitialized=!0,this.options.isClone||this.logger.log("initialized",this.options),this.emit("initialized",this.options),m.resolve(A),s(v,A)};if((this.languages||this.isLanguageChangingTo)&&!this.isInitialized)return p(null,this.t.bind(this));this.changeLanguage(this.options.lng,p)};return this.options.resources||!this.options.initAsync?h():setTimeout(h,0),m}loadResources(l,s=Yl){let r=s;const c=Ce(l)?l:this.language;if(typeof l=="function"&&(r=l),!this.options.resources||this.options.partialBundledLanguages){if(c?.toLowerCase()==="cimode"&&(!this.options.preload||this.options.preload.length===0))return r();const f=[],d=m=>{if(!m||m==="cimode")return;this.services.languageUtils.toResolveHierarchy(m).forEach(p=>{p!=="cimode"&&(f.includes(p)||f.push(p))})};c?d(c):this.services.languageUtils.getFallbackCodes(this.options.fallbackLng).forEach(h=>d(h)),this.options.preload?.forEach?.(m=>d(m)),this.services.backendConnector.load(f,this.options.ns,m=>{!m&&!this.resolvedLanguage&&this.language&&this.setResolvedLanguage(this.language),r(m)})}else r(null)}reloadResources(l,s,r){const c=Ai();if(typeof l=="function"&&(r=l,l=void 0),typeof s=="function"&&(r=s,s=void 0),!l){const f=Object.keys(this.services.backendConnector.state).map(d=>d.split("|")[0]);l=[...new Set([...this.languages||[],...f])].filter(d=>d!=="cimode")}return s||(s=this.options.ns),r||(r=Yl),this.services.backendConnector.reload(l,s,f=>{c.resolve(),r(f)}),c}use(l){if(!l)throw new Error("You are passing an undefined module! Please check the object you are passing to i18next.use()");if(!l.type)throw new Error("You are passing a wrong module! Please check the object you are passing to i18next.use()");const s=r=>{if(this.modules[r]&&this.modules[r]!==l){const c=`use: this ${r} replaces the ${r} passed to an earlier use() call; only one ${r} is used per instance`;this.isInitializing||this.isInitialized?this.logger.warn(c):(this.pendingWarnings=this.pendingWarnings||[]).push(c)}this.modules[r]=l};return l.type==="backend"&&s("backend"),(l.type==="logger"||l.log&&l.warn&&l.error)&&(this.modules.logger=l),l.type==="languageDetector"&&s("languageDetector"),l.type==="i18nFormat"&&s("i18nFormat"),l.type==="postProcessor"&&(this.services.postProcessors[l.name]=l),l.type==="formatter"&&s("formatter"),l.type==="3rdParty"&&this.modules.external.push(l),this}hydrate(l,s){return this.options.isClone?this:this.services.resourceStore?(l&&!this.initializedStoreOnce&&(this.services.resourceStore.data=l,Object.values(l).forEach(r=>{Object.keys(r).forEach(c=>{this.options.ns.includes(c)||this.options.ns.push(c)})}),this.initializedStoreOnce=!0,this.isInitialized=!0),s&&!this.initializedLanguageOnce&&(this.changeLanguage(s),this.initializedLanguageOnce=!0),this):(this.logger.warn("hydrate: call init() first, the instance has no resource store yet"),this)}setResolvedLanguage(l){if(!(!l||!this.languages)&&!["cimode","dev"].includes(l)){for(let s=0;s<this.languages.length;s++){const r=this.languages[s];if(!["cimode","dev"].includes(r)&&this.store.hasLanguageSomeTranslations(r)){this.resolvedLanguage=r;break}}!this.resolvedLanguage&&!this.languages.includes(l)&&this.store.hasLanguageSomeTranslations(l)&&(this.resolvedLanguage=l,this.languages.unshift(l))}}changeLanguage(l,s){this.isLanguageChangingTo=l;const r=Ai();this.emit("languageChanging",l);const c=m=>{this.language=m,this.languages=this.services.languageUtils.toResolveHierarchy(m),this.resolvedLanguage=void 0,this.setResolvedLanguage(m)},f=(m,h)=>{h?this.isLanguageChangingTo===l&&(c(h),this.translator.changeLanguage(h),this.isLanguageChangingTo=void 0,this.emit("languageChanged",h),this.logger.log("languageChanged",h)):this.isLanguageChangingTo=void 0,r.resolve((...p)=>this.t(...p)),s&&s(m,(...p)=>this.t(...p))},d=m=>{!l&&!m&&this.services.languageDetector&&(m=[]);const{supportedLngs:h}=this.options;if(m&&!h){const A=[].concat(m).filter(j=>!Co(this,j));A.length<[].concat(m).length&&(m=A)}const p=Ce(m)?m:m&&m[0];let v=this.store.hasLanguageSomeTranslations(p)?p:this.services.languageUtils.getBestMatchFromCodes(Ce(m)?[m]:m);h&&Co(this,v)&&(v=this.services.languageUtils.getBestMatchFromCodes([])),v&&(this.language||c(v),this.translator.language||this.translator.changeLanguage(v),this.services.languageDetector?.cacheUserLanguage?.(v)),this.loadResources(v,A=>{f(A,v)})};if(!l&&this.services.languageDetector&&!this.services.languageDetector.async)d(this.services.languageDetector.detect());else if(!l&&this.services.languageDetector&&this.services.languageDetector.async){const m=Mo(this.services.languageDetector);m===!1||m===void 0&&this.services.languageDetector.detect.length===0?this.services.languageDetector.detect().then(d):this.services.languageDetector.detect(d)}else d(l);return r}getFixedT(l,s,r,c){const f=c?.scopeNs,d=(m,h,...p)=>{let v;typeof h!="object"?v=this.options.overloadTranslationOptionHandler([m,h].concat(p)):v={...h},v.lng=v.lng||d.lng,v.lngs=v.lngs||d.lngs;const A=v.ns!==void 0&&v.ns!==null;v.ns=v.ns||d.ns,v.keyPrefix!==""&&(v.keyPrefix=v.keyPrefix||r||d.keyPrefix);const j={...this.options,...v};Array.isArray(f)&&!A&&(j.ns=f),typeof v.keyPrefix=="function"&&(v.keyPrefix=wa(v.keyPrefix,j));const y=this.options.keySeparator||".";let E;return v.keyPrefix&&Array.isArray(m)?E=m.map(S=>(typeof S=="function"&&(S=wa(S,j)),`${v.keyPrefix}${y}${S}`)):(typeof m=="function"&&(m=wa(m,j)),E=v.keyPrefix?`${v.keyPrefix}${y}${m}`:m),this.t(E,v)};return Ce(l)?d.lng=l:d.lngs=l,d.ns=s,d.keyPrefix=r,d}t(...l){return this.translator?this.translator.translate(...l):(this.logger.warn("t: called before init(); returning an empty string"),"")}exists(...l){return this.translator?.exists(...l)}setDefaultNamespace(l){this.options.defaultNS=l,this.translator?.options&&(this.translator.options.defaultNS=l)}hasLoadedNamespace(l,s={}){if(!this.isInitialized)return this.logger.warn("hasLoadedNamespace: i18next was not initialized",this.languages),!1;if(!this.languages||!this.languages.length)return this.logger.warn("hasLoadedNamespace: i18n.languages were undefined or empty",this.languages),!1;const r=s.lng||this.resolvedLanguage||this.languages[0],c=this.options?this.options.fallbackLng:!1,f=this.languages[this.languages.length-1];if(r.toLowerCase()==="cimode")return!0;const d=(p,v)=>{const A=this.services.backendConnector.state[`${p}|${v}`];return A===-1||A===0||A===2};if(s.precheck){const p=s.precheck(this,d);if(p!==void 0)return p}if(this.hasResourceBundle(r,l)||!this.services.backendConnector.backend||this.options.resources&&!this.options.partialBundledLanguages)return!0;const{languageUtils:m}=this.services,h=s.lng?m.isSupportedCode(r)&&m.toResolveHierarchy(r,!1)[0]:r;return!!((!h||d(h,l))&&(!c||d(f,l)))}loadNamespaces(l,s){const r=Ai();return!this.options.ns||!this.services.backendConnector?(s&&s(),Promise.resolve()):(Ce(l)&&(l=[l]),l.forEach(c=>{this.options.ns.includes(c)||this.options.ns.push(c)}),this.loadResources(c=>{r.resolve(),s&&s(c)}),r)}loadLanguages(l,s){const r=Ai();Ce(l)&&(l=[l]);const c=this.options.preload||[],f=l.filter(d=>!c.includes(d)&&!Co(this,d)&&this.services.languageUtils.isSupportedCode(d));return f.length?(this.options.preload=c.concat(f),this.loadResources(d=>{r.resolve(),s&&s(d)}),r):(s&&s(),Promise.resolve())}dir(l){if(l||(l=this.resolvedLanguage||(this.languages?.length>0?this.languages[0]:this.language)),!l)return"ltr";try{const c=new Intl.Locale(l);if(c&&c.getTextInfo){const f=c.getTextInfo();if(f&&f.direction)return f.direction}}catch{}const s=["ar","shu","sqr","ssh","xaa","yhd","yud","aao","abh","abv","acm","acq","acw","acx","acy","adf","ads","aeb","aec","afb","ajp","apc","apd","arb","arq","ars","ary","arz","auz","avl","ayh","ayl","ayn","ayp","bbz","pga","he","iw","ps","pbt","pbu","pst","prp","prd","ug","ur","ydd","yds","yih","ji","yi","hbo","men","xmn","fa","jpr","peo","pes","prs","dv","sam","ckb"],r=this.services?.languageUtils||new gp(Do());return l.toLowerCase().indexOf("-latn")>1?"ltr":s.includes(r.getLanguagePartFromCode(l)?.toLowerCase())||l.toLowerCase().indexOf("-arab")>1?"rtl":"ltr"}static createInstance(l={},s){const r=new _i(l,s);return r.createInstance=_i.createInstance,r}cloneInstance(l={},s=Yl){const r=l.forkResourceStore;r&&(l={...l},delete l.forkResourceStore);const c={...this.options,preload:!1,...l,isClone:!0},f=new _i(c);if(f.logger=l.debug!==void 0||l.prefix!==void 0?this.logger.clone(l):this.logger,["store","language"].forEach(m=>{f[m]=this[m]}),f.services={...this.services},f.services.postProcessors=Object.create(this.services.postProcessors),f.services.utils={...f.services.utils,hasLoadedNamespace:f.hasLoadedNamespace.bind(f),reloadResources:f.reloadResources.bind(f)},r){const m=p=>{const v=Array.isArray(p)?[...p]:{...p};return Object.keys(v).forEach(A=>{v[A]&&typeof v[A]=="object"&&(v[A]=m(v[A]))}),v},h=m(this.store.data);f.store=new pp(h,c,this.logger),f.services.resourceStore=f.store}if(l.interpolation){const h={...Do().interpolation,...this.options.interpolation,...l.interpolation},p={...c,interpolation:h};f.services.interpolator=new _p(p,this.logger)}return f.configuredLngs=new Set([...this.configuredLngs||[],...Ep(l)]),f.translator=new Wl(f.services,c),f.translator.on("*",(m,...h)=>{f.emit(m,...h)}),f.init(c,s),f.translator.options=c,f.translator.backendConnector.newestCloneHasLoadedNamespace=f.hasLoadedNamespace.bind(f),f}toJSON(){return{options:this.options,store:this.store,language:this.language,languages:this.languages,resolvedLanguage:this.resolvedLanguage}}}const St=_i.createInstance();St.createInstance;St.dir;St.init;St.loadResources;St.reloadResources;St.use;St.changeLanguage;St.getFixedT;St.t;St.exists;St.setDefaultNamespace;St.hasLoadedNamespace;St.loadNamespaces;St.loadLanguages;const Sb=(u,l,s,r)=>{const c=[s,{code:l,...r||{}}];if(u?.services?.logger?.forward)return u.services.logger.forward(c,"warn","react-i18next::",!0);_s(c[0])&&(c[0]=`react-i18next:: ${c[0]}`),u?.services?.logger?.warn?u.services.logger.warn(...c):console?.warn&&console.warn(...c)},Tp=new WeakMap,xb=new Set,Zl=(u,l,s,r)=>{if(_s(s)){let c=xb;const f=u?.services?.logger||u;if(ih(f)&&(c=Tp.get(f),c||Tp.set(f,c=new Set)),c.has(s))return;c.add(s)}Sb(u,l,s,r)},Eb=()=>{try{return!1}catch{return!1}},sh=(u,l)=>()=>{u.isInitialized?l():u.once("initialized",()=>l())},Lo=(u,l,s)=>{u.loadNamespaces(l,sh(u,s))},qp=(u,l,s,r)=>{if(_s(s)&&(s=[s]),u.options.preload&&u.options.preload.indexOf(l)>-1)return Lo(u,s,r);s.forEach(c=>{u.options.ns.indexOf(c)<0&&u.options.ns.push(c)}),u.loadLanguages(l,sh(u,r))},Tb=(u,l,s={})=>!l.languages||!l.languages.length?(Zl(l,"NO_LANGUAGES","i18n.languages were undefined or empty",{languages:l.languages}),!0):l.hasLoadedNamespace(u,{lng:s.lng,precheck:(r,c)=>{if(s.bindI18n&&s.bindI18n.indexOf("languageChanging")>-1&&r.services.backendConnector.backend&&r.isLanguageChangingTo&&!c(r.isLanguageChangingTo,u))return!1}}),_s=u=>typeof u=="string",ih=u=>typeof u=="object"&&u!==null,qb=/&(?:amp|#38|lt|#60|gt|#62|apos|#39|quot|#34|nbsp|#160|copy|#169|reg|#174|hellip|#8230|#x2F|#47);/g,Cb={"&amp;":"&","&#38;":"&","&lt;":"<","&#60;":"<","&gt;":">","&#62;":">","&apos;":"'","&#39;":"'","&quot;":'"',"&#34;":'"',"&nbsp;":" ","&#160;":" ","&copy;":"©","&#169;":"©","&reg;":"®","&#174;":"®","&hellip;":"…","&#8230;":"…","&#x2F;":"/","&#47;":"/"},Jb=u=>Cb[u],wb=u=>u.replace(qb,Jb);let Ob={bindI18n:"languageChanged",bindI18nStore:"",transEmptyNodeValue:"",transSupportBasicHtmlNodes:!0,transWrapTextNodes:"",transKeepBasicHtmlNodesFor:["br","strong","i","p"],useSuspense:!0,unescape:wb,transDefaultProps:void 0};const Rb=()=>Ob;let lh;const Mb=u=>{lh=u},zb=()=>lh,Db={type:"3rdParty",init(u){Mb(u)}},Lb=$.createContext();class Nb{constructor(){this.usedNamespaces={}}addUsedNamespaces(l){l.forEach(s=>{this.usedNamespaces[s]||(this.usedNamespaces[s]=!0)})}getUsedNamespaces(){return Object.keys(this.usedNamespaces)}}const kb=(u,l)=>{if(_s(l))return l;if(ih(l)&&_s(l.defaultValue))return l.defaultValue;if(typeof u=="function")return"";if(Array.isArray(u)){const s=u[u.length-1];return typeof s=="function"?"":s}return u},Bb=u=>`${u.language}|${u.resolvedLanguage}|${u.languages?.join(",")}`,Ub=u=>new Proxy(u,{get:(l,s)=>s==="__original"?l:Reflect.get(l,s)}),Hb={t:kb,ready:!1},Gb=()=>()=>{},Yb=(u,{bindI18n:l,bindI18nStore:s},r)=>(l&&u.on(l,r),s&&u.store.on(s,r),()=>{l&&u.off(l,r),s&&u.store.off(s,r)}),Cp=new WeakMap,Jp=(u,l)=>{if(!l)return 0;let s=Cp.get(u);s||Cp.set(u,s=new Map);let r=0;return l.split(" ").forEach(c=>{s.has(c)||(s.set(c,0),u.on(c,()=>s.set(c,s.get(c)+1))),r+=s.get(c)}),r},Fb=(u,{bindI18n:l,bindI18nStore:s})=>Jp(u,l)+Jp(u.store,s),xt=(u,l={})=>{const{i18n:s}=l,{i18n:r,defaultNS:c}=$.useContext(Lb)||{},f=s||r||zb();f&&!f.reportNamespaces&&(f.reportNamespaces=new Nb),f||Zl(f,"NO_I18NEXT_INSTANCE","useTranslation: You will need to pass in an i18next instance by using initReactI18next or by passing it via props or context. In monorepo setups, make sure there is only one instance of react-i18next.");const d=$.useMemo(()=>({...Rb(),...f?.options?.react,...l}),[f,l]),{useSuspense:m,keyPrefix:h,bindI18n:p,bindI18nStore:v}=d,A=c||f?.options?.defaultNS,j=_s(A)?[A]:A||["translation"],y=JSON.stringify(j),E=$.useMemo(()=>j,[y]);f?.reportNamespaces?.addUsedNamespaces?.(E);const S=$.useCallback(ce=>f?Yb(f,{bindI18n:p,bindI18nStore:v},ce):Gb,[f,p,v]),C=$.useRef(),x=$.useCallback(()=>{if(!f)return Hb;const ce=!!(f.isInitialized||f.initializedStoreOnce)&&E.every(G=>Tb(G,f,d)),Ae=l.lng||f.language,z=Fb(f,d),K=typeof h=="function"?wa(h,{...f.options,ns:E}):h,_=C.current;if(_&&_.i18n===f&&_.ready===ce&&_.lng===Ae&&_.namespaces===E&&_.keyPrefix===K&&_.revision===z)return _;const Y={t:f.getFixedT(Ae,d.nsMode==="fallback"?E:E[0],h,{scopeNs:E}),i18n:f,ready:ce,lng:Ae,namespaces:E,keyPrefix:K,revision:z};return C.current=Y,Y},[f,E,h,d,l.lng]),[J,w]=$.useState(0);let{t:L,ready:N}=$.useSyncExternalStore(S,x,x),I;f&&m&&!N&&(I=new Promise(ce=>{const Ae=()=>ce();l.lng?qp(f,l.lng,E,Ae):Lo(f,E,Ae)}),{t:L,ready:N}=x()),$.useEffect(()=>{if(f&&!N&&!m){const ce=()=>w(Ae=>Ae+1);l.lng?qp(f,l.lng,E,ce):Lo(f,E,ce)}},[f,l.lng,E,N,m,J]);const B=f||{},le=$.useRef(null),F=$.useMemo(()=>{const ce=B,Ae=Bb(ce);(le.current?.original!==ce||le.current.lang!==Ae)&&(le.current={original:ce,lang:Ae,wrapper:Ub(ce)});const z=le.current.wrapper,K=!N&&!m?(...ie)=>(Zl(f,"USE_T_BEFORE_READY","useTranslation: t was called before ready. When using useSuspense: false, make sure to check the ready flag before using t."),L(...ie)):L,_=[K,z,N];return _.t=K,_.i18n=z,_.ready=N,_},[L,B,N,B.resolvedLanguage,B.language,B.languages]);if(f&&m&&!N)throw Eb()&&Zl(f,"SUSPENDED_WHILE_LOADING","useTranslation: suspended while translations are loading (useSuspense is true by default). Add a <Suspense> boundary above this component, or set react.useSuspense: false in the i18next init options. https://react.i18next.com/latest/usetranslation-hook"),I;return F};function Vb(u){return tn({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M405 136.798L375.202 107 256 226.202 136.798 107 107 136.798 226.202 256 107 375.202 136.798 405 256 285.798 375.202 405 405 375.202 285.798 256z"},child:[]}]})(u)}function ar(u,l,s,r){return s&&r?`/songs/${r.toLowerCase()}/${s.toLowerCase()}/${l.toLowerCase()}/${u.toLowerCase()}`:`/songs/${l.toLowerCase()}/${u.toLowerCase()}`}function Qb(){const{t:u,i18n:l}=xt(),s=l.resolvedLanguage?.startsWith("en")?"en":"fr";return te.jsxs("div",{className:"language-switch",role:"group","aria-label":u("language.label"),children:[te.jsx("button",{type:"button","aria-label":u("language.switchToFrench"),"aria-pressed":s==="fr",className:s==="fr"?"active":"",onClick:()=>void l.changeLanguage("fr"),children:"FR"}),te.jsx("button",{type:"button","aria-label":u("language.switchToEnglish"),"aria-pressed":s==="en",className:s==="en"?"active":"",onClick:()=>void l.changeLanguage("en"),children:"EN"})]})}function Zb({isOpen:u,latestRelease:l,onClose:s}){const{t:r}=xt();return te.jsxs(te.Fragment,{children:[u&&te.jsx("button",{type:"button",className:"menu-backdrop","aria-label":r("navigation.closeMenu"),onClick:s}),te.jsxs("aside",{id:"sliding-menu",className:`side-menu ${u?"open":""}`,"aria-hidden":!u,inert:!u,children:[te.jsx("button",{type:"button",className:"close-btn",onClick:s,"aria-label":r("navigation.closeMenu"),children:te.jsx(Vb,{className:"icon-close"})}),te.jsxs("nav",{className:"side-nav",children:[te.jsxs("div",{className:"page-navigator",children:[te.jsx(ln,{to:ar(l?.title||"",l?.type||We.ALBUM),onClick:s,children:te.jsx("span",{className:"latest-release-link",children:r("navigation.latestRelease")})}),te.jsx(ln,{to:"/",onClick:s,children:r("navigation.home")}),te.jsx(ln,{to:"/all-songs",onClick:s,children:r("navigation.allSongs")}),te.jsx(ln,{to:"/contact",onClick:s,children:r("navigation.contact")})]}),te.jsx(Qb,{})]})]})]})}function Pb(u){return[u.get(We.ALBUM)?.[0],u.get(We.EP)?.[0],u.get(We.SINGLE)?.[0]].filter(s=>!!s).sort((s,r)=>new Date(r.releaseDate).getTime()-new Date(s.releaseDate).getTime())[0]}function Ib(){const[u,l]=$.useState(!1),{t:s}=xt(),r=Pb(Vo().musics);return te.jsxs("header",{className:"header",children:[te.jsxs("div",{id:"left-spacer",className:"spacer",children:[te.jsx("button",{className:"menu-toggle",onClick:()=>l(c=>!c),"aria-label":s("navigation.openMenu"),"aria-expanded":u,"aria-controls":"sliding-menu",children:te.jsx(eb,{className:"icon"})}),te.jsx(Zb,{isOpen:u,latestRelease:r,onClose:()=>l(!1)})]}),te.jsx("div",{id:"center-spacer",className:"spacer",children:te.jsx(ln,{to:"/",className:"main-logo-link",children:te.jsx("img",{src:Q0,alt:s("navigation.logoAlt"),id:"mainLogo"})})}),te.jsx("div",{id:"right-spacer",className:"spacer"})]})}function Kb(){const u=new Date().getFullYear(),{t:l}=xt();return te.jsx("footer",{className:"footer",children:te.jsx("p",{children:l("footer.copyright",{year:u})})})}function Xb({title:u,coverUrl:l,type:s}){const r=ar(u,s);return te.jsx("div",{children:te.jsx(ln,{to:r,className:"song-link",title:u,children:te.jsx("img",{src:l,alt:u,className:"song-cover"})})})}const $b="/assets/01_PREPA%20(feat.%20Tim%C3%A9on3X)-a8wDCzOp.flac",Wb="/assets/02_SDA-C_GlQinm.flac",ey="/assets/03_DB%20COOPER-BTAMweSt.flac",ty="/assets/04_R_D%20(feat.%20Teh%20Haar)-mi4c2MwL.flac",ny="/assets/05_CORNUCOPIA-B7Mk1ee3.flac",ay="/assets/06_MOUTON%20NOIR-CnQnWQMn.flac",sy="/assets/07_ENERVE-CeNxYi2v.flac",iy="/assets/08_OVER-BrwA_e00.flac",ly="/assets/09_BEHEMOTH-BhxGD4gk.flac",ry="/assets/10_JEUNE%20STAR-B-UfbiCw.flac",uy="/assets/11_VRAI%20FRERE-J0Nhe2O_.flac",oy="/assets/12_180-BZlrkEKO.flac",cy="/assets/01_SERAPHIN-ByDL-_YT.flac",fy="/assets/02_MONSTER-izLRH9Mu.flac",dy="/assets/03_ZOMBIE-_2mfA8Og.flac",my="/assets/04_MAYBACH-CoUxC_hs.flac",py="/assets/05_21-BJS9s1FY.flac",hy="/assets/06_TENET-D64gWDr8.flac",gy="/assets/07_CROQUEUSE%20DE%20DIAMANTS-gzi8-Ot4.flac",vy="/assets/08_APRES%20LA%20GUERRE-BDPVZp9e.flac",Ay="/assets/09_MONTE%20DANS%20LE%20TRAIN-BcpQlfd5.flac",by="/assets/10_BABEL-C9laFGYK.flac",yy="/assets/11_MEMENTO%20MORI-TkD0AED3.flac",_y="/assets/12_OUTRO-C3-3RtC1.flac",jy="/assets/10_PENITENCE-CIFfhg4g.flac",Sy="/assets/11_LAISSE%20POUR%20MORT-CqD5e_SQ.flac",xy="/assets/12_MOURIR%20SOBRE-COEqDEaH.flac",Ey="/assets/1_DYSTOPIE-PwKqz2P0.flac",Ty="/assets/2_STEMCORP-CqzPxQjP.flac",qy="/assets/3_IL%20FAUT-CJUv864O.flac",Cy="/assets/4_ANGE%20ET%20DEMON-CbfkJpta.flac",Jy="/assets/5_PINNOCHIO-GMif8nmj.flac",wy="/assets/6_ARCTERYX-rqkWILf-.flac",Oy="/assets/7_TOUT%20LES%20HEROS%20NE%20PORTENT%20PAS%20DE%20CAP%20(feat.%20Teh%20Haar)-DSmLnCZc.flac",Ry="/assets/8_LE%20MONDE%20DANS%20LA%20MAIN-kUx6p_u9.flac",My="/assets/9_LES%20ZINCS%20DES%20AUTRES-9JWKH5xQ.flac",zy="/assets/01_Victory%20lap-B2xfrhfM.flac",Dy="/assets/02_Bodybag-SaOagGUJ.flac",Ly="/assets/03_Rock%20band-CzbhNw-S.flac",Ny="/assets/04_Twin%20Tower-DLznMU0_.flac",ky="/assets/05_Eczema-COY9rx3h.flac",By="data:audio/flac;base64,ZkxhQwAAACIQABAAAAAOAAAQCsRC8AABKBUZpoqKt9lOwI/kayOkhEYGhAAAdSAAAAByZWZlcmVuY2UgbGliRkxBQyAxLjMuMSAyMDE0MTEyNQYAAAARAAAARU5DT0RFUj1GTCBTdHVkaW8GAAAAVElUTEU9BgAAAEdFTlJFPQcAAABBUlRJU1Q9CQAAAENPTU1FTlRTPQgAAABDT05UQUNUPf/4yRgAwgAAAAAAALju//jJGAHFAAAAAAAAL5v/+MkYAswAAAAAAAAWAf/4yRgDywAAAAAAAIF0//jJGATeAAAAAAAAZTX/+MkYBdkAAAAAAADyQP/4yRgG0AAAAAAAAMva//jJGAfXAAAAAAAAXK//+MkYCPoAAAAAAACDXf/4yRgJ/QAAAAAAABQo//jJGAr0AAAAAAAALbL/+MkYC/MAAAAAAAC6x//4yRgM5gAAAAAAAF6G//jJGA3hAAAAAAAAyfP/+MkYDugAAAAAAADwaf/4yRgP7wAAAAAAAGcc//jJGBCyAAAAAAAAz4j/+MkYEbUAAAAAAABY/f/4eRgSCBS2AAAAAAAADgg=",Uy="data:audio/flac;base64,ZkxhQwAAACIQABAAAAAOAAAQCsRC8AABKBUZpoqKt9lOwI/kayOkhEYGhAAAdSAAAAByZWZlcmVuY2UgbGliRkxBQyAxLjMuMSAyMDE0MTEyNQYAAAARAAAARU5DT0RFUj1GTCBTdHVkaW8GAAAAVElUTEU9BgAAAEdFTlJFPQcAAABBUlRJU1Q9CQAAAENPTU1FTlRTPQgAAABDT05UQUNUPf/4yRgAwgAAAAAAALju//jJGAHFAAAAAAAAL5v/+MkYAswAAAAAAAAWAf/4yRgDywAAAAAAAIF0//jJGATeAAAAAAAAZTX/+MkYBdkAAAAAAADyQP/4yRgG0AAAAAAAAMva//jJGAfXAAAAAAAAXK//+MkYCPoAAAAAAACDXf/4yRgJ/QAAAAAAABQo//jJGAr0AAAAAAAALbL/+MkYC/MAAAAAAAC6x//4yRgM5gAAAAAAAF6G//jJGA3hAAAAAAAAyfP/+MkYDugAAAAAAADwaf/4yRgP7wAAAAAAAGcc//jJGBCyAAAAAAAAz4j/+MkYEbUAAAAAAABY/f/4eRgSCBS2AAAAAAAADgg=",Hy="data:audio/flac;base64,ZkxhQwAAACIQABAAAAAOAAAQCsRC8AABKBUZpoqKt9lOwI/kayOkhEYGhAAAdSAAAAByZWZlcmVuY2UgbGliRkxBQyAxLjMuMSAyMDE0MTEyNQYAAAARAAAARU5DT0RFUj1GTCBTdHVkaW8GAAAAVElUTEU9BgAAAEdFTlJFPQcAAABBUlRJU1Q9CQAAAENPTU1FTlRTPQgAAABDT05UQUNUPf/4yRgAwgAAAAAAALju//jJGAHFAAAAAAAAL5v/+MkYAswAAAAAAAAWAf/4yRgDywAAAAAAAIF0//jJGATeAAAAAAAAZTX/+MkYBdkAAAAAAADyQP/4yRgG0AAAAAAAAMva//jJGAfXAAAAAAAAXK//+MkYCPoAAAAAAACDXf/4yRgJ/QAAAAAAABQo//jJGAr0AAAAAAAALbL/+MkYC/MAAAAAAAC6x//4yRgM5gAAAAAAAF6G//jJGA3hAAAAAAAAyfP/+MkYDugAAAAAAADwaf/4yRgP7wAAAAAAAGcc//jJGBCyAAAAAAAAz4j/+MkYEbUAAAAAAABY/f/4eRgSCBS2AAAAAAAADgg=",Gy="data:audio/flac;base64,ZkxhQwAAACIQABAAAAAOAAAQCsRC8AABKBUZpoqKt9lOwI/kayOkhEYGhAAAdSAAAAByZWZlcmVuY2UgbGliRkxBQyAxLjMuMSAyMDE0MTEyNQYAAAARAAAARU5DT0RFUj1GTCBTdHVkaW8GAAAAVElUTEU9BgAAAEdFTlJFPQcAAABBUlRJU1Q9CQAAAENPTU1FTlRTPQgAAABDT05UQUNUPf/4yRgAwgAAAAAAALju//jJGAHFAAAAAAAAL5v/+MkYAswAAAAAAAAWAf/4yRgDywAAAAAAAIF0//jJGATeAAAAAAAAZTX/+MkYBdkAAAAAAADyQP/4yRgG0AAAAAAAAMva//jJGAfXAAAAAAAAXK//+MkYCPoAAAAAAACDXf/4yRgJ/QAAAAAAABQo//jJGAr0AAAAAAAALbL/+MkYC/MAAAAAAAC6x//4yRgM5gAAAAAAAF6G//jJGA3hAAAAAAAAyfP/+MkYDugAAAAAAADwaf/4yRgP7wAAAAAAAGcc//jJGBCyAAAAAAAAz4j/+MkYEbUAAAAAAABY/f/4eRgSCBS2AAAAAAAADgg=",Yy="data:audio/flac;base64,ZkxhQwAAACIQABAAAAAOAAAQCsRC8AABKBUZpoqKt9lOwI/kayOkhEYGhAAAdSAAAAByZWZlcmVuY2UgbGliRkxBQyAxLjMuMSAyMDE0MTEyNQYAAAARAAAARU5DT0RFUj1GTCBTdHVkaW8GAAAAVElUTEU9BgAAAEdFTlJFPQcAAABBUlRJU1Q9CQAAAENPTU1FTlRTPQgAAABDT05UQUNUPf/4yRgAwgAAAAAAALju//jJGAHFAAAAAAAAL5v/+MkYAswAAAAAAAAWAf/4yRgDywAAAAAAAIF0//jJGATeAAAAAAAAZTX/+MkYBdkAAAAAAADyQP/4yRgG0AAAAAAAAMva//jJGAfXAAAAAAAAXK//+MkYCPoAAAAAAACDXf/4yRgJ/QAAAAAAABQo//jJGAr0AAAAAAAALbL/+MkYC/MAAAAAAAC6x//4yRgM5gAAAAAAAF6G//jJGA3hAAAAAAAAyfP/+MkYDugAAAAAAADwaf/4yRgP7wAAAAAAAGcc//jJGBCyAAAAAAAAz4j/+MkYEbUAAAAAAABY/f/4eRgSCBS2AAAAAAAADgg=",Fy="data:audio/flac;base64,ZkxhQwAAACIQABAAAAAOAAAQCsRC8AABKBUZpoqKt9lOwI/kayOkhEYGhAAAdSAAAAByZWZlcmVuY2UgbGliRkxBQyAxLjMuMSAyMDE0MTEyNQYAAAARAAAARU5DT0RFUj1GTCBTdHVkaW8GAAAAVElUTEU9BgAAAEdFTlJFPQcAAABBUlRJU1Q9CQAAAENPTU1FTlRTPQgAAABDT05UQUNUPf/4yRgAwgAAAAAAALju//jJGAHFAAAAAAAAL5v/+MkYAswAAAAAAAAWAf/4yRgDywAAAAAAAIF0//jJGATeAAAAAAAAZTX/+MkYBdkAAAAAAADyQP/4yRgG0AAAAAAAAMva//jJGAfXAAAAAAAAXK//+MkYCPoAAAAAAACDXf/4yRgJ/QAAAAAAABQo//jJGAr0AAAAAAAALbL/+MkYC/MAAAAAAAC6x//4yRgM5gAAAAAAAF6G//jJGA3hAAAAAAAAyfP/+MkYDugAAAAAAADwaf/4yRgP7wAAAAAAAGcc//jJGBCyAAAAAAAAz4j/+MkYEbUAAAAAAABY/f/4eRgSCBS2AAAAAAAADgg=",Vy="data:audio/flac;base64,ZkxhQwAAACIQABAAAAAOAAAQCsRC8AABKBUZpoqKt9lOwI/kayOkhEYGhAAAdSAAAAByZWZlcmVuY2UgbGliRkxBQyAxLjMuMSAyMDE0MTEyNQYAAAARAAAARU5DT0RFUj1GTCBTdHVkaW8GAAAAVElUTEU9BgAAAEdFTlJFPQcAAABBUlRJU1Q9CQAAAENPTU1FTlRTPQgAAABDT05UQUNUPf/4yRgAwgAAAAAAALju//jJGAHFAAAAAAAAL5v/+MkYAswAAAAAAAAWAf/4yRgDywAAAAAAAIF0//jJGATeAAAAAAAAZTX/+MkYBdkAAAAAAADyQP/4yRgG0AAAAAAAAMva//jJGAfXAAAAAAAAXK//+MkYCPoAAAAAAACDXf/4yRgJ/QAAAAAAABQo//jJGAr0AAAAAAAALbL/+MkYC/MAAAAAAAC6x//4yRgM5gAAAAAAAF6G//jJGA3hAAAAAAAAyfP/+MkYDugAAAAAAADwaf/4yRgP7wAAAAAAAGcc//jJGBCyAAAAAAAAz4j/+MkYEbUAAAAAAABY/f/4eRgSCBS2AAAAAAAADgg=",Qy="data:audio/flac;base64,ZkxhQwAAACIQABAAAAAOAAAQCsRC8AABKBUZpoqKt9lOwI/kayOkhEYGhAAAdSAAAAByZWZlcmVuY2UgbGliRkxBQyAxLjMuMSAyMDE0MTEyNQYAAAARAAAARU5DT0RFUj1GTCBTdHVkaW8GAAAAVElUTEU9BgAAAEdFTlJFPQcAAABBUlRJU1Q9CQAAAENPTU1FTlRTPQgAAABDT05UQUNUPf/4yRgAwgAAAAAAALju//jJGAHFAAAAAAAAL5v/+MkYAswAAAAAAAAWAf/4yRgDywAAAAAAAIF0//jJGATeAAAAAAAAZTX/+MkYBdkAAAAAAADyQP/4yRgG0AAAAAAAAMva//jJGAfXAAAAAAAAXK//+MkYCPoAAAAAAACDXf/4yRgJ/QAAAAAAABQo//jJGAr0AAAAAAAALbL/+MkYC/MAAAAAAAC6x//4yRgM5gAAAAAAAF6G//jJGA3hAAAAAAAAyfP/+MkYDugAAAAAAADwaf/4yRgP7wAAAAAAAGcc//jJGBCyAAAAAAAAz4j/+MkYEbUAAAAAAABY/f/4eRgSCBS2AAAAAAAADgg=",Zy="/assets/Moonlight%20Sonata-C52qcc9D.flac",Py="data:audio/flac;base64,ZkxhQwAAACIQABAAAAAOAAAQCsRC8AABKBUZpoqKt9lOwI/kayOkhEYGhAAAdSAAAAByZWZlcmVuY2UgbGliRkxBQyAxLjMuMSAyMDE0MTEyNQYAAAARAAAARU5DT0RFUj1GTCBTdHVkaW8GAAAAVElUTEU9BgAAAEdFTlJFPQcAAABBUlRJU1Q9CQAAAENPTU1FTlRTPQgAAABDT05UQUNUPf/4yRgAwgAAAAAAALju//jJGAHFAAAAAAAAL5v/+MkYAswAAAAAAAAWAf/4yRgDywAAAAAAAIF0//jJGATeAAAAAAAAZTX/+MkYBdkAAAAAAADyQP/4yRgG0AAAAAAAAMva//jJGAfXAAAAAAAAXK//+MkYCPoAAAAAAACDXf/4yRgJ/QAAAAAAABQo//jJGAr0AAAAAAAALbL/+MkYC/MAAAAAAAC6x//4yRgM5gAAAAAAAF6G//jJGA3hAAAAAAAAyfP/+MkYDugAAAAAAADwaf/4yRgP7wAAAAAAAGcc//jJGBCyAAAAAAAAz4j/+MkYEbUAAAAAAABY/f/4eRgSCBS2AAAAAAAADgg=",Iy="data:audio/flac;base64,ZkxhQwAAACIQABAAAAAOAAAQCsRC8AABKBUZpoqKt9lOwI/kayOkhEYGhAAAdSAAAAByZWZlcmVuY2UgbGliRkxBQyAxLjMuMSAyMDE0MTEyNQYAAAARAAAARU5DT0RFUj1GTCBTdHVkaW8GAAAAVElUTEU9BgAAAEdFTlJFPQcAAABBUlRJU1Q9CQAAAENPTU1FTlRTPQgAAABDT05UQUNUPf/4yRgAwgAAAAAAALju//jJGAHFAAAAAAAAL5v/+MkYAswAAAAAAAAWAf/4yRgDywAAAAAAAIF0//jJGATeAAAAAAAAZTX/+MkYBdkAAAAAAADyQP/4yRgG0AAAAAAAAMva//jJGAfXAAAAAAAAXK//+MkYCPoAAAAAAACDXf/4yRgJ/QAAAAAAABQo//jJGAr0AAAAAAAALbL/+MkYC/MAAAAAAAC6x//4yRgM5gAAAAAAAF6G//jJGA3hAAAAAAAAyfP/+MkYDugAAAAAAADwaf/4yRgP7wAAAAAAAGcc//jJGBCyAAAAAAAAz4j/+MkYEbUAAAAAAABY/f/4eRgSCBS2AAAAAAAADgg=",Ky="/assets/Phosphore%20(feat.%20Tim%C3%A9on3x)-DcG49lhp.flac",Xy="data:audio/flac;base64,ZkxhQwAAACIQABAAAAAOAAAQCsRC8AABKBUZpoqKt9lOwI/kayOkhEYGhAAAdSAAAAByZWZlcmVuY2UgbGliRkxBQyAxLjMuMSAyMDE0MTEyNQYAAAARAAAARU5DT0RFUj1GTCBTdHVkaW8GAAAAVElUTEU9BgAAAEdFTlJFPQcAAABBUlRJU1Q9CQAAAENPTU1FTlRTPQgAAABDT05UQUNUPf/4yRgAwgAAAAAAALju//jJGAHFAAAAAAAAL5v/+MkYAswAAAAAAAAWAf/4yRgDywAAAAAAAIF0//jJGATeAAAAAAAAZTX/+MkYBdkAAAAAAADyQP/4yRgG0AAAAAAAAMva//jJGAfXAAAAAAAAXK//+MkYCPoAAAAAAACDXf/4yRgJ/QAAAAAAABQo//jJGAr0AAAAAAAALbL/+MkYC/MAAAAAAAC6x//4yRgM5gAAAAAAAF6G//jJGA3hAAAAAAAAyfP/+MkYDugAAAAAAADwaf/4yRgP7wAAAAAAAGcc//jJGBCyAAAAAAAAz4j/+MkYEbUAAAAAAABY/f/4eRgSCBS2AAAAAAAADgg=",$y="/assets/True%20Religion-DUbBtyPS.flac",Wy="/assets/Vaas-CxrqsOT-.flac",e1="/assets/Vorkuta-zkmgnCbH.flac",t1="/assets/cover%20archange-BD9Rqarf.jpg",n1="/assets/seraphin_cover_2_3K-CjeaPCA-.jpg",a1="/assets/COver-BaloPrJc.jpg",s1="/assets/COver-D0bMOEKa.png",i1="/assets/Twin%20Activity%20Cover%2001-DRdslErG.jpg",l1="/assets/BA_3K-CRDJ1r0c.jpg",r1="/assets/cover%20cap-DiMlcy3G.jpg",u1="/assets/DMGCOVERFINALE-bJqtRJRs.jpg",o1="/assets/tim%C3%A9on%20x%20stem2-Txtx21ir.jpg",c1="/assets/COVER_ELEPHANT_3k-DLoulpnc.jpg",f1="/assets/chateau-Ccl_nhk3.jpg",d1="/assets/MTL%20FLAG%203K-CNUcbikn.jpg",m1="/assets/MW3%203K-CfvZhGU9.jpg",p1="/assets/moonlight%20sonata-CIZCV9Tk.jpg",h1="/assets/akira%20julien%20final-CCKtL8ny.jpg",g1="/assets/coverPain-BL4CacNx.jpg",v1="/assets/phosphore%20cover-BTKvH61i.jpg",A1="/assets/rougir%20la%20banque%20cover-BzoIqyGj.jpg",b1="/assets/True_religion_3k-C2q9_Q0K.jpg",y1="/assets/cover-DzBxFLLd.jpg",_1="/assets/Vorkuta%20cover%20t-0JuhsvJK.png",rh={spotify:"https://open.spotify.com/album/2y1XmHsXfi1NPrC0ca8OMU",appleMusic:"https://music.apple.com/fr/album/archange/1667409927",deezer:"https://www.deezer.com/fr/album/399794257",soundcloud:"https://soundcloud.com/user-146029035/sets/archange",youtube:"https://youtu.be/Fvn0u1ZH6U8?si=moZhxZAut3pGAueS"},uh="2023-02-22",j1={platforms:rh,releaseDate:uh},S1=Object.freeze(Object.defineProperty({__proto__:null,default:j1,platforms:rh,releaseDate:uh},Symbol.toStringTag,{value:"Module"})),oh={spotify:"https://open.spotify.com/album/0BYf06Od0AwVaTklcRODKn",appleMusic:"https://music.apple.com/fr/album/seraphin/1880092058",deezer:"https://www.deezer.com/fr/album/925020141",soundcloud:"https://soundcloud.com/user-146029035/sets/seraphin",youtube:"https://youtu.be/8Axd88bb9v8?si=H-UsBJDqVT7eIYsJ"},ch="2026-03-27",x1={platforms:oh,releaseDate:ch},E1=Object.freeze(Object.defineProperty({__proto__:null,default:x1,platforms:oh,releaseDate:ch},Symbol.toStringTag,{value:"Module"})),fh={spotify:"https://open.spotify.com/album/1QZLzHZ6lOy8qINnsrARnD",appleMusic:"https://music.apple.com/fr/album/1755878764",deezer:"https://www.deezer.com/fr/album/611660222",soundcloud:"https://soundcloud.com/user-146029035",youtube:"https://youtu.be/ly0ttXypX2c?si=cA7woaWH3ewrlKdH"},dh="2024-08-23",T1={platforms:fh,releaseDate:dh},q1=Object.freeze(Object.defineProperty({__proto__:null,default:T1,platforms:fh,releaseDate:dh},Symbol.toStringTag,{value:"Module"})),mh={spotify:"https://open.spotify.com/album/2y3WDqJg3qWKtiotftYAtS?si=zmn4Pt3xQ4arVBVB6WZIIQ",appleMusic:"https://music.apple.com/us/album/twin-activity-ep/1827355924",deezer:"https://www.deezer.com/fr/album/789323701",soundcloud:"https://soundcloud.com/user-146029035/sets/twin-activity",youtube:"https://music.youtube.com/playlist?list=OLAK5uy_k3sWmWKOzaWzsXyQKB-ijnK1vWc5LYeDc&si=rgYAhAzgmcg0YAsH"},ph="2025-08-15",C1={platforms:mh,releaseDate:ph},J1=Object.freeze(Object.defineProperty({__proto__:null,default:C1,platforms:mh,releaseDate:ph},Symbol.toStringTag,{value:"Module"})),hh={spotify:"https://open.spotify.com/album/3DERMVUIEw0dSkV6gMSVuR?si=aQ-oO2qsTZGZup1Sv-pdUg",appleMusic:"https://music.apple.com/us/album/bag-single/1852734127",deezer:"https://link.deezer.com/s/32YkqrTHcPIfqFZxahz3D",soundcloud:"https://soundcloud.com/user-146029035/bag",youtube:"https://music.youtube.com/playlist?list=OLAK5uy_me41BQvYBlGrqViip23VusE6EcrTfCjmc&si=YfX2Nihu7cQRlPW1"},gh="2025-11-21",w1={platforms:hh,releaseDate:gh},O1=Object.freeze(Object.defineProperty({__proto__:null,default:w1,platforms:hh,releaseDate:gh},Symbol.toStringTag,{value:"Module"})),vh={spotify:"https://open.spotify.com/album/2WMY2DtOhAt0G3yeScyyp3?si=le0wFEMNTR2n_Mqno8yfpA",appleMusic:"https://music.apple.com/us/album/cap-single/1796246637",deezer:"https://www.deezer.com/fr/album/710802841?host=0&deferredFl=1",soundcloud:"https://soundcloud.com/user-146029035/cap",youtube:"https://music.youtube.com/playlist?list=OLAK5uy_kLGU00o1Pwp6676JozPIY4kYfFNwdzdq4&si=adIiIw58GY7K4OEN"},Ah="2025-02-10",R1={platforms:vh,releaseDate:Ah},M1=Object.freeze(Object.defineProperty({__proto__:null,default:R1,platforms:vh,releaseDate:Ah},Symbol.toStringTag,{value:"Module"})),bh={spotify:"https://open.spotify.com/album/5X3V3X7TRbRZosjyJ32LvT?si=dj0kmTtnQ4mUbihk508fow",appleMusic:"https://music.apple.com/us/album/dieu-me-garde-single/1803018326",deezer:"https://www.deezer.com/fr/album/729564471?host=0&deferredFl=1",soundcloud:"https://soundcloud.com/user-146029035/dieu-me-garde",youtube:"https://music.youtube.com/playlist?list=OLAK5uy_njEexI9PKu8KW5mcs0clATOKQei7WU3Ng"},yh="2025-04-11",z1={platforms:bh,releaseDate:yh},D1=Object.freeze(Object.defineProperty({__proto__:null,default:z1,platforms:bh,releaseDate:yh},Symbol.toStringTag,{value:"Module"})),_h={spotify:"https://open.spotify.com/album/1LvEIoaevQYyYhcn03bh1l?si=upBFQhUxTSGu5UsV8Q0N4g",appleMusic:"https://music.apple.com/us/album/dor%C3%A9mi-feat-timeon3x-teh-haar-single/1795263601",deezer:"https://link.deezer.com/s/32YlsyiDJL7GcKWd03Boe",soundcloud:"https://soundcloud.com/user-146029035/doremi",youtube:"https://music.youtube.com/playlist?list=OLAK5uy_kx9675R39RiMmVDt7KO8GNMPTJjhgGa0A&si=faA8qmGj2nnE1pnT"},jh="2021-06-25",L1={platforms:_h,releaseDate:jh},N1=Object.freeze(Object.defineProperty({__proto__:null,default:L1,platforms:_h,releaseDate:jh},Symbol.toStringTag,{value:"Module"})),Sh={spotify:"https://open.spotify.com/album/76n5MQ7eZ4NxyMqPCQnJhn?si=kYcGz0qsSDe3AFKQmt84XA",appleMusic:"https://music.apple.com/us/album/elephant-single/1866011164",deezer:"https://link.deezer.com/s/32Yk1FRP9Tth2aXQmoMLk",soundcloud:"https://soundcloud.com/user-146029035/elephant",youtube:"https://music.youtube.com/playlist?list=OLAK5uy_k9BnAHM_Wl5PcTIeLYf2jj4kSclqh78uQ&si=sqmHjT1qicDO9w1T"},xh="2026-01-16",k1={platforms:Sh,releaseDate:xh},B1=Object.freeze(Object.defineProperty({__proto__:null,default:k1,platforms:Sh,releaseDate:xh},Symbol.toStringTag,{value:"Module"})),Eh={spotify:"https://open.spotify.com/intl-fr/album/5T7DIm7sJqqlKyK4Ci6rs7?si=p09vcdfnRo-2CI_7TnGMhA",appleMusic:"https://music.apple.com/us/album/la-vie-de-chateau-single/1870098976",deezer:"https://link.deezer.com/s/32YjDp9sH4RfAfn2nXJvc",soundcloud:"https://soundcloud.com/user-146029035/la-vie-de-chateau",youtube:"https://music.youtube.com/playlist?list=OLAK5uy_mUmA3XUbTr9haAF-ZHy2CBuTlbxBPHwlw"},Th="2026-01-03",U1={platforms:Eh,releaseDate:Th},H1=Object.freeze(Object.defineProperty({__proto__:null,default:U1,platforms:Eh,releaseDate:Th},Symbol.toStringTag,{value:"Module"})),qh={spotify:"https://open.spotify.com/album/1Dk1q0Ndp1WaT77qudyale?si=_Me3ECxxTlyI0IcyHqDw_Q",appleMusic:"https://music.apple.com/us/song/mtl/1859474554",deezer:"https://www.deezer.com/fr/artist/112983672?host=0&deferredFl=1",soundcloud:"https://soundcloud.com/user-146029035/mtl",youtube:"https://music.youtube.com/playlist?list=OLAK5uy_mmNALZ1hyVIemifquoskfdsMXPJ-GXA0M&si=J0TrUXkzHum0tzrH"},Ch="2025-12-05",G1={platforms:qh,releaseDate:Ch},Y1=Object.freeze(Object.defineProperty({__proto__:null,default:G1,platforms:qh,releaseDate:Ch},Symbol.toStringTag,{value:"Module"})),Jh={spotify:"https://open.spotify.com/album/2Odabakw7ezdmUM2vGoKqU?si=e5elwI_BQEWvBgeDUQawag",appleMusic:"https://music.apple.com/us/album/mw3-single/1859474552",deezer:"https://link.deezer.com/s/32YkaxqDaPffuG3qj7HNt",soundcloud:"https://soundcloud.com/user-146029035/mw3",youtube:"https://music.youtube.com/playlist?list=OLAK5uy_k6mwGvJQRg6ykux5_8ZJ5CV3OBsmh2CvI&si=ofWq4es1cgdR7eju"},wh="2025-12-19",F1={platforms:Jh,releaseDate:wh},V1=Object.freeze(Object.defineProperty({__proto__:null,default:F1,platforms:Jh,releaseDate:wh},Symbol.toStringTag,{value:"Module"})),Oh={spotify:"https://open.spotify.com/intl-fr/album/3K01K8lZ6evx4bKjbjjVqC?si=R5mYfsEKSFqT7dNy-W-WLA",appleMusic:"https://music.apple.com/fr/song/moonlight-sonata/6786984631",deezer:"https://link.deezer.com/s/33UH03okbIZDhuHKAIxg9",soundcloud:"https://soundcloud.com/user-146029035/moonlight-sonata",youtube:"https://www.youtube.com/watch?v=Pnj76T_SPTk"},Rh="2026-07-24",Q1={platforms:Oh,releaseDate:Rh},Z1=Object.freeze(Object.defineProperty({__proto__:null,default:Q1,platforms:Oh,releaseDate:Rh},Symbol.toStringTag,{value:"Module"})),Mh={spotify:"https://open.spotify.com/album/1xfLjWnzUKUKmvaG7PihNm?si=sc-sQmv2QiiBniQ8lC94ow",appleMusic:"https://music.apple.com/us/album/neon-single/1697732368",deezer:"https://link.deezer.com/s/32YkVXyeKzcZy3mhuHsD9",soundcloud:"https://soundcloud.com/user-146029035/neon",youtube:"https://music.youtube.com/playlist?list=OLAK5uy_lDvvz_KoWENs1-vr3c9XkXFXqf3TuPiCw&si=Nw28-n-UESq_pp-X"},zh="2023-08-05",P1={platforms:Mh,releaseDate:zh},I1=Object.freeze(Object.defineProperty({__proto__:null,default:P1,platforms:Mh,releaseDate:zh},Symbol.toStringTag,{value:"Module"})),Dh={spotify:"https://open.spotify.com/album/5kl1ZGdkQFozEX4A2szMZm?si=PrFqNtrFR7K1h2iy779ccQ",appleMusic:"https://music.apple.com/us/album/pain-single/1727360366",deezer:"https://link.deezer.com/s/32YkCNDkXVf1bAv7VvpNt",soundcloud:"https://soundcloud.com/user-146029035/je-veux-du-pain-master-v1",youtube:"https://music.youtube.com/playlist?list=OLAK5uy_l2TMlJHQFehCxZFL8YP31_plOQ1Lp6D7M&si=uVBXiCBXIJgpGO4G"},Lh="2024-02-09",K1={platforms:Dh,releaseDate:Lh},X1=Object.freeze(Object.defineProperty({__proto__:null,default:K1,platforms:Dh,releaseDate:Lh},Symbol.toStringTag,{value:"Module"})),Nh={spotify:"https://open.spotify.com/album/06lXkUTwQZNeuau3GtVqCP?si=hBGGgX2aT--eTBuBFlgLwA",appleMusic:"https://music.apple.com/us/album/phosphore-feat-timeon3x-single/1560593815",deezer:"https://link.deezer.com/s/32YlCW6vslUthH3tohzAJ",soundcloud:"https://soundcloud.com/user-146029035/phosphore-ft-timeon-pegoretti",youtube:"https://music.youtube.com/playlist?list=OLAK5uy_mtAEo35-tc4nHTJMwNU8M1tu-K6afMQjA&si=NH1stItmAiEog2ly"},kh="2021-04-9",$1={platforms:Nh,releaseDate:kh},W1=Object.freeze(Object.defineProperty({__proto__:null,default:$1,platforms:Nh,releaseDate:kh},Symbol.toStringTag,{value:"Module"})),Bh={spotify:"https://open.spotify.com/album/0dOe3qClYmU58YSaL8jnxF?si=Uoy4Y2X5TIiVTWSEK3vt3Q",appleMusic:"https://music.apple.com/us/album/rougir-la-banque-feat-celll-single/1588996449",deezer:"https://link.deezer.com/s/32YlhtPL1NEH2pHDhiRYR",soundcloud:"https://soundcloud.com/user-146029035/rougir-la-banque-feat-celll",youtube:"https://music.youtube.com/playlist?list=OLAK5uy_lDvvz_KoWENs1-vr3c9XkXFXqf3TuPiCw&si=Nw28-n-UESq_pp-X"},Uh="2021-10-15",e2={platforms:Bh,releaseDate:Uh},t2=Object.freeze(Object.defineProperty({__proto__:null,default:e2,platforms:Bh,releaseDate:Uh},Symbol.toStringTag,{value:"Module"})),Hh={spotify:"https://open.spotify.com/intl-fr/album/77NIGMd6cC6GtMmKQZmNa7?si=cATifMI1Tx2DgeZbmBNlwA",appleMusic:"https://music.apple.com/fr/album/true-religion-single/6820423675",deezer:"https://link.deezer.com/s/34KzQKws95dFVISYP1BK4",soundcloud:"https://soundcloud.com/user-146029035/true-religion",youtube:"https://music.youtube.com/playlist?list=OLAK5uy_naqaF8PsrsoprzlGubrItXIOMbczm8_SY&si=AcjftuxLJVrBLnbW"},Gh="2026-10-23",n2={platforms:Hh,releaseDate:Gh},a2=Object.freeze(Object.defineProperty({__proto__:null,default:n2,platforms:Hh,releaseDate:Gh},Symbol.toStringTag,{value:"Module"})),Yh={spotify:"https://open.spotify.com/intl-fr/album/3LexVKW6yrFLMDV1Iqcr3S?si=_rOuHe-SREah88oxzHPN3Q",appleMusic:"https://music.apple.com/fr/song/vaas/6812019583",deezer:"https://link.deezer.com/s/34uBovk8CfDQtyPhx1586",soundcloud:"https://soundcloud.com/user-146029035/vaas",youtube:"https://youtu.be/IDSCbIPNicM"},Fh="2026-09-23",s2={platforms:Yh,releaseDate:Fh},i2=Object.freeze(Object.defineProperty({__proto__:null,default:s2,platforms:Yh,releaseDate:Fh},Symbol.toStringTag,{value:"Module"})),Vh={spotify:"https://open.spotify.com/album/0dOe3qClYmU58YSaL8jnxF?si=Uoy4Y2X5TIiVTWSEK3vt3Q",appleMusic:"https://music.apple.com/fr/album/vorkuta-single/6792591757",deezer:"https://www.deezer.com/fr/album/1033216892?host=0&deferredFl=1&universal_link=1",soundcloud:"https://soundcloud.com/user-146029035/vorkuta",youtube:"https://www.youtube.com/watch?v=NBnkdO3yKng"},Qh="2026-08-14",l2={platforms:Vh,releaseDate:Qh},r2=Object.freeze(Object.defineProperty({__proto__:null,default:l2,platforms:Vh,releaseDate:Qh},Symbol.toStringTag,{value:"Module"})),u2=`Wow toujours si bon
Toujours si bon la money
Toujours si bon la money
Je veux les billets verts un peu de couleur sinon tout serait ternis
Toujours gamin je crois en mes rêves même si tout s'éternise
Wow toujours si bon
Toujours si bon la money
Toujours si bon la money
Je veux les billets verts un peu de couleur sinon tout serait ternis
Toujours gamin je crois en mes rêves même si tout s'éternise

Putain je grandis vite pourtant j'ai pas le temps de devenir vieux
Cette année j'ai eu le bac 10 ans avant c'était Ratchet sur la ps2
Faut pas perdre espoir je veux remettre de la lueur dans ses yeux
Je pourrais faire tellement mais je reste coincé dans mon pieu
En vrai je veux pas la villa
4 chambres 3 cuisines c'est quoi cette vie-là
Je veux compter le cash je compte même pas mes syllabes
L'année prochaine c'est prépa
Bye bye musique nan j'espère pas
Bientôt y'a tout le groupe qui se sépare
Tout se passe vitesse guépard

Wow toujours si bon
Toujours si bon la money
Toujours si bon la money
Je veux les billets verts un peu de couleur sinon tout serait ternis
Toujours gamin je crois en mes rêves même si tout s'éternise
Wow toujours si bon
Toujours si bon la money
Toujours si bon la money
Je veux les billets verts un peu de couleur sinon tout serait ternis
Toujours gamin je crois en mes rêves même si tout s'éternise

Je pourrais régler tous mes problèmes
Mais j'ai trop peur d'appuyer sur la gâchette
Là je suis grave triste je remets tout à demain
Je mets la faute sur le dos des autres je peux même pas compter sur moi-même
J'ai ce qu'il me porte c'est mes deux mains
Moi je veux l'argent avant tout le bonheur ça s'achète
Je me sens mourir un peu plus chaque jour c'est tes mots qui m'achèvent
Je m'accroche à mes rêves en attendant que le temps passe
Pourquoi se battre quand tout est voué à l'échec au pire nique sa race

Wow toujours si bon
Toujours si bon la money
Toujours si bon la money
Je veux les billets verts un peu de couleur sinon tout serait ternis
Toujours gamin je crois en mes rêves même si tout s'éternise
Wow toujours si bon
Toujours si bon la money
Toujours si bon la money
Je veux les billets verts un peu de couleur sinon tout serait ternis
Toujours gamin je crois en mes rêves même si tout s'éternise

Je suis toujours là
Pour ceux qui m'aiment
Ou pour moi
On sait ce qu'on sème
On sait ce qu'on a
On sait ce qu'on sème
On sait ce qu'on a`,o2=`Sex drogue alcool toujours quelque chose dont l'on abuse
Je me dis que demain ira mieux mais demain je me détruis encore plus
Je me consume à petit feu et ça m'amuse
Je préfère deux personnes qui m'aiment que douze qui me sucent
Sex drogue alcool toujours quelque chose dont l'on abuse
Je me dis que demain ira mieux mais demain je me détruis encore plus
Je me consume à petit feu et ça m'amuse
Je préfère deux personnes qui m'aiment que douze qui me sucent

Autour mon coup ça sera la corde ou le Cubain
Il faut du cash de l'influence et dans le game des chérubins
Ils me demandent pourquoi je veux tout ça je réponds juste que c'est humain
Fuck avec tout le monde bas les couilles de ce qu'elle a fait quand je sers une main
Nique ta daronne
Sur le poignet il me faut la Garonne
Je veux faire du cash pas faire la Sorbonne
Sur les claquettes y'a la gorgone
Gorgonzola dans la pocket j'ai le blue cheese
Emile Zola j'écris des poèmes pour pas que l'on m'oublie
Et dans l'assiette y'a du Gucci
Je suis en roue libre
Qui c'est qui contrôle qui c'est qui roupille
Roupies et dollars
Je m'exporte de Bombay jusqu'à dallas
Je viens de coper du palace
Y'a pas de beau parleur juste des paroles salaces
Sex drogue moula moula flouze
Je préfère être aimé par deux que sucé par douze

Sex drogue alcool toujours quelque chose dont l'on abuse
Je me dis que demain ira mieux mais demain je me détruis encore plus
Je me consume à petit feu et ça m'amuse
Je préfère deux personnes qui m'aiment que douze qui me sucent
Sex drogue alcool toujours quelque chose dont l'on abuse
Je me dis que demain ira mieux mais demain je me détruis encore plus
Je me consume à petit feu et ça m'amuse
Je préfère deux personnes qui m'aiment que douze qui me sucent

Si mon cœur se brise je le remplacerai par celui de chrome
J'ai pas des grosses mains mais mes L tiennent tous dans ma paume
Grosse somme comme si j'avais croqué la pomme Steve Jobs
Je remonte je me noie pas quand je perds je flotte si je flop
La Lorraine m'a bien appris tous les jours je fais ma quiche
Faut que la tête soit mise à prix que finisse sur des fiches
Je me rappelle plus de mes propres paroles je crois j'ai des problèmes de mémoire
Je veux vivre dans la lumière mais je suis convaincu que je mourais dans le noir
Et si je merde et ce que tu viendras toujours me voir
Au moins le daron dit qu'il est fier quoi qu'il en soit
Je dis que croie en mes rêves je n'entends que des soupirs
Et ça me fait mal d'être impuissant quand je la vois souffrir
Sex drogue moula moula flouze
Je préfère être aimé par deux que sucé par douze

Sex drogue alcool toujours quelque chose dont l'on abuse
Je me dis que demain ira mieux mais demain je me détruis encore plus
Je me consume à petit feu et ça m'amuse
Je préfère deux personnes qui m'aiment que douze qui me sucent
Sex drogue alcool toujours quelque chose dont l'on abuse
Je me dis que demain ira mieux mais demain je me détruis encore plus
Je me consume à petit feu et ça m'amuse
Je préfère deux personnes qui m'aiment que douze qui me sucent`,c2=`Six AM je rentre petit matin la nuit est claire
Pas dormi mais la question se pose si je faire
Six AM je rentre la nuit est claire
Je me soucie pas du futur je sais que je vais le faire

Tout va bien si la moula est haute en couleur
On se jette dans l'inconnu saut de l'ange comme DB Cooper
Monte l'alcool bitch et baisse la douleur
Va falloir un van toute l'équipe rentre pas dans la Mini Cooper
Tout va bien si la moula est haute en couleur
On se jette dans l'inconnu saut de l'ange comme DB Cooper
Monte l'alcool bitch et baisse la douleur
Va falloir un van toute l'équipe rentre pas dans la Mini Cooper

Je retourne pas en arrière quand je suis lancé
On les remontera petit à petit on les jog
On les zouk en beauté
Je là pour les sommes
Fuck un problème et une bitch qui fait des mélodrama
Boy tu peux parler mais on t'écoutera pas
Jamais été animalier j'aime ni les chiens ni les rapaces
Cash faut qu'on amasse pas de schlass dans le dos j'ai la carapace
T'inquiète on monte même si ça veut pas me voir gagner
C'est d'en haut qu'on va les regarder caner
Succès c'est ça l'état d'esprit
On fait la tache en despi
Beaucoup a finir avant qu'on respire
Si l'argent est comptant alors je le suis aussi
Recompte le montant si j'ai pas confiance en lui
Je tiens pas tes veuch si tu vomis
Chef cuistot je cook up sans commis

Six AM je rentre petit matin la nuit est claire
Pas dormi mais la question se pose si je faire
Six AM je rentre la nuit est claire
Je me soucie pas du futur je sais que je vais le faire

Tout va bien si la moula est haute en couleur
On se jette dans l'inconnu saut de l'ange comme DB Cooper
Monte l'alcool bitch et baisse la douleur
Va falloir un van toute l'équipe rentre pas dans la Mini Cooper
Tout va bien si la moula est haute en couleur
On se jette dans l'inconnu saut de l'ange comme DB Cooper
Monte l'alcool bitch et baisse la douleur
Va falloir un van toute l'équipe rentre pas dans la Mini Cooper
Tout va bien si la moula est haute en couleur
On se jette dans l'inconnu saut de l'ange comme DB Cooper
Monte l'alcool bitch et baisse la douleur
Va falloir un van toute l'équipe rentre pas dans la Mini Cooper

Elle me trouve paresseux avec elle je me trouve carnassier
Comme mes ancêtres faut que j'investisse dans l'acier
Bien sûr que je connais les fait mais je vais tout nier
Y'a plus d'hésitation c'est décidé je vais tout plier
Faut que j'investisse dans un glock fuck tes années de jujitsu
Nouveau cash nouveau guap il me faut le cash de Picsou
Le gang est éclaté c'est pas pour ça que le gang se dissous
Je sais déjà qui va rester quand je ferais plus de dix sous
Dégaine de skinhead pas les pensées
Numéro 1 la quête dans quoi je me suis lancé
Ils font de la merde ça marche c'est insensé
Viser la terre pas que les Français
Qui croire maintenant les chiffres mentent frèro
Qui croire maintenant les chiffres rentrent frèro
Qui croire maintenant les chiffres mentent frèro
Qui croire maintenant les chiffres rentrent frèro`,f2=`Je sais pas ce que ma mère a élevé mais en tout cas pas une bitch
Je m'endors avec un peu de chance demain soir je suis riche
Elle est loin l'époque où on faisait des SWAT sur Reach
Belle époque yeah simple époque yeah
Maintenant je rêve de la piscine avec la kitchenette
De la lambo avec la teinte 5% sur les fenêtres
Fuck une tradition je lui passe pas l'anneau
Je veux pas habiter au rez-de-chaussée parce que je suis parano

Dans le stud comme au département R&D
Dans ma tête faut faire du cash dans la tienne faut se faire aider
Elle et moi je rêve le plus du sac LV
Pour graille j'attends que la famille soit servie parce que je suis bien élevé
Dans le stud comme au département R&D
Dans ma tête faut faire du cash dans la tienne faut se faire aider
Elle et moi je rêve le plus du sac LV
Pour graille j'attends que la famille soit servie parce que je suis bien élevé

On ira peut-être pas loin mais au moins on ira quelque part
Zéro morale si tu les veux pas je reprends tes parts
Recommandé par 9/10 comme ton dentifrice
Je mourais noyé comme Osiris.
Je suis plus prêt que Cofidis
Dans la casa je veux une panic room
Je suis le père de mes sous baby-boom.
Dans la même pièce que le diable dans ses habits rouges
Et c'est des noms sales pas de baby boo

Pas de baby boo
J'ai du titane dans le skeleton
Et puis quand j'écoute courbe
Je m'évade réel je me sens comme Tron
Nouveau placement qu'est ce que t'en dis
Je flex tandis que ces bandits
Baroude pour des centimes
S'enlise dans des emmerdes sans vie
Th et stem c'est le duo gagnant
R&D pas comme vos ingénieurs allemands
Je suis le ceme qui mets le max dans les quart-temps.
Détruire le beat et tout graille on est partant
Mais j'émets mes distances avec ces mecs qui veulent se rapprocher
Je les renie pas mais les gardons se feront tous graille par le brochet

Dans le stud comme au département R&D
Dans ma tête faut faire du cash dans la tienne faut se faire aider
Elle et moi je rêve le plus du sac LV
Pour graille j'attends que la famille soit servie parce que je suis bien élevé
Dans le stud comme au département R&D
Dans ma tête faut faire du cash dans la tienne faut se faire aider
Elle et moi je rêve le plus du sac LV
Pour graille j'attends que la famille soit servie parce que je suis bien élevé`,d2=`Qu'est ce que nous arrête surement pas la fermeture
Je glisse sur ses vergetures
Toujours dans la lune dans ma bulle un jour faudrait que j'atterrisse
Elle est sauvage elle est Artémis
Taille de guêpe baby vaut plus que tout l'essaim
On le fait dans tous les sens je vais pas te faire un dessin
Sous-vêtements match le vernis
Je peux pas être dernier
On est vernis
Pour l'éternité

Toujours un peu plus jamais rassasier même avec la Cornucopia
La vie qu'on mène folie furieuse
Toute ses bitch sortent de la photocopieuse
Toujours un peu plus jamais rassasier yeah son corps nu me charme
Nouvelle religion et tu sais que ta bitch est pieuse
On fait des envieux on fait des envieuses
Toujours un peu plus jamais rassasier même avec la Cornucopia
La vie qu'on mène folie furieuse
Toute ses bitch sortent de la photocopieuse
Toujours un peu plus jamais rassasier yeah son corps nu me charme
Nouvelle religion et tu sais que ta bitch est pieuse
On fait des envieux on fait des envieuses

Je veux finir dans le Fendi pas dans le déni
Immortel comme Kenny Kenny
On se nique sous Jack ou sous henny henny
Gros c'est un rêve
Zéro problème depuis longtemps
Six pieds sous terre
Je n'aurais pas fait mon temps
On est sur le radeau
Dériver c'est mieux que d'être à l'eau
Vv sur l'anneau
Je suis plein de truc mais pas un salaud
Tête dans les nuages frère je suis ailleurs
Je pense déjà aux mesures pour le tailleur

Toujours un peu plus jamais rassasier même avec la Cornucopia
La vie qu'on mène folie furieuse
Toute ses bitch sortent de la photocopieuse
Toujours un peu plus jamais rassasier yeah son corps nu me charme
Nouvelle religion et tu sais que ta bitch est pieuse
On fait des envieux on fait des envieuses
Toujours un peu plus jamais rassasier même avec la Cornucopia
La vie qu'on mène folie furieuse
Toute ses bitch sortent de la photocopieuse
Toujours un peu plus jamais rassasier yeah son corps nu me charme
Nouvelle religion et tu sais que ta bitch est pieuse
On fait des envieux on fait des envieuses`,m2=`Toujours avec la meute pas de loup solitaire
Ils sont pas prêts ça y est on sort du terrier
On brille de nous-même comme des solitaires
2021 ça pop comme du Perrier
Tout le monde porte des costumes maintenant tout le monde porte des masques
0 limite frèro c'est pour tout que l'on se dépasse
Pas peur de la chute yeah l'équipe porte des casques
On pop puis on verra qui reste qui se casse
Je suis crevé jamais à bout
Objectif viser l'abus
Chez moi rien n'est tabou
Faut que le nom fasse du grabuge
Toujours groupé
Faut les groupies
On a le toupet
J'ai la tête qui tourne comme une toupie
Je crois pas aux fantômes mais je les veux dans le garage.
Où est le fun si y'a pas de barrage
Je vise plus d'eau que Poséidon.
Jamais j'arrête j'ai la tête dans le guidon

Mouton noir traîne avec mouton noir
Je chante ma vie comme les blousons noirs
Blason de maison je porte la famille sur l'étendard
Blason de maison je porte la famille sur l'étendard
Mouton noir traîne avec mouton noir
Je chante ma vie comme les blousons noirs
Blason de maison je porte la famille sur l'étendard
Blason de maison je porte la famille sur l'étendard

Faut le Burberry pattern carré pas le caïman
T'inquiète on trouvera quoi faire si la maille manque
Je parle pas de meuf mais j'aime les Italiennes et les Allemandes.
Très très fort c'est pas moi qui le dis c'est la propagande
Si tu parles mal ferme la boca
Spécimen rare formole dans le bocal
Spé math pour le bénef fait le total
Faut les vitres 5% celles qui sont opaques
Faut les gemmes diamants pas de l'opale
Moula moula j'avoue des fois j'ai que ce mot à la bouche
Vv vv faut plus d'eau que dans la douche
Je veux pas de gamin peine de mort pour ceux qui les attouchent
Célébrité cheatcode faut juste que je trouve la touche
Frèro ça vise pas le Renault Scénic
J'abandonne pas avant de devenir sénile
Petit coup de stress mais jamais de panique
Faut profiter de la vie gros avant que je la nique

Mouton noir traîne avec mouton noir
Je chante ma vie comme les blousons noirs
Blason de maison je porte la famille sur l'étendard
Blason de maison je porte la famille sur l'étendard
Mouton noir traîne avec mouton noir
Je chante ma vie comme les blousons noirs
Blason de maison je porte la famille sur l'étendard
Blason de maison je porte la famille sur l'étendard`,p2=`Elle est énervée ce n'est pas bon signe
Ils aiment me détester c'est leur consigne
Je me suis démené à faire l'impossible
Et les vrais vont me remercier en le faisant aussi
Elle est énervée ce n'est pas bon signe
Ils aiment me détester c'est leur consigne
Je me suis démené à faire l'impossible
Et les vrais vont me remercier en le faisant aussi

Faire du cash c'est le mantra
Ça rêve des contacts et des contrats
Je voudrais avancer mais les reufs mon ancrage
Je vais à la vitesse du plus lent
Si y'en a derrière et bien je ralentis
J'ai regardé le temps qui passe trop longtemps resté immobile
J'ai la vision tunnel
J'ai l'impression de voir déjà la mort au bout du chemin
J'ai l'impression de renaître chaque minute c'est demain
Y'a la team qui graille yeah ils reprennent des couleurs
Sommeil on connait pas on fait le bail à toute heure

Elle est énervée ce n'est pas bon signe
Ils aiment me détester c'est leur consigne
Je me suis démené à faire l'impossible
Et les vrais vont me remercier en le faisant aussi
Elle est énervée ce n'est pas bon signe
Ils aiment me détester c'est leur consigne
Je me suis démené à faire l'impossible
Et les vrais vont me remercier en le faisant aussi

Quand c'est pour aider c'est silencieux
Quand c'est pour profiter ça jacasse
Grosse moula je suis si envieux
Prêts a tout comme dans Jackass
En vrai je les comprends quand y'a pas de rêve y'a pas de désillusion
J'ai choisi mon camp et j'y reste jusqu'à ma destitution
Y'a pas de compte de fée pas de Cendrillon
Ils veulent pas me voir briller prêt a retourner tuer mon embryon
Si ils veulent ma mort les corbeaux chanteront
Requiem aux son des v12 l'Aventador sera ma tombe

Elle est énervée ce n'est pas bon signe
Ils aiment me détester c'est leur consigne
Je me suis démené à faire l'impossible
Et les vrais vont me remercier en le faisant aussi
Elle est énervée ce n'est pas bon signe
Ils aiment me détester c'est leur consigne
Je me suis démené à faire l'impossible
Et les vrais vont me remercier en le faisant aussi`,h2="",g2=`Je veux le pain toutes ces pétasses veulent du bifteck
Ça cherche des gros lick des lick de taille Vteck
Nouvelle casa nouvelle ville je passe les vitesses
Moula béhémoth c'est la vie de rêve
Je veux le pain toutes ces pétasses veulent du bifteck
Ça cherche des gros lick des lick de taille Vteck
Nouvelle casa nouvelle ville je passe les vitesses
Moula béhémoth c'est la vie de rêve

Nouveau drip
Nouveau drip
Nouveau riche
Nouveau riche
Nouvelle ville
Nouvelle ville
Nouveau drip
Nouveau drip
Nouvelle clique
Money counter bip plus qu'un Geiger a Tchernobyl
Je veux la Bugatti quelques millions pour une Batmobile
Tue la prod prémédité mais y'a pas de motif
Je sais pas ce que j'attends tout le temps à regarder mes notifs
J'ai le drip d'un geyser
Quelques fans je me sens aimé comme Césaire
Je suis détruit j'ai l'impression d'être dans les airs
Coupe moi la queue je repousserais comme un lézard.
Et fuck le bifteck il serait temps de poser les armes

Je veux le pain toutes ces pétasses veulent du bifteck
Ça cherche des gros lick des lick de taille Vteck
Nouvelle casa nouvelle ville je passe les vitesses
Moula béhémoth c'est la vie de rêve
Je veux le pain toutes ces pétasses veulent du bifteck
Ça cherche des gros lick des lick de taille Vteck
Nouvelle casa nouvelle ville je passe les vitesses
Moula béhémoth c'est la vie de rêve

Et sous le masque
Gros je suis faceless
On vit mal
On vit reckless
Quand tu bouges y'a que des L
Cavalier
Et le guap reste dans la pocket
Il est casanier
Il faut que je relâche la pression
Il faut que je pop pop pop pop
J'enchaîne les sessions
Que je sois au top top top top
Ils veulent la guerre je leur donne la paix
J'ai donné trop de temps à des gens qui n'en valent pas la peine
Megalophobie je connais pas il faut tout en XL
Tout est carré je vois tout en pixel
Si la prod c'est Rihanna gros je suis Chris Brown
Si la prod c'est Rihanna gros je suis Chris Brown

Je veux le pain toutes ces pétasses veulent du bifteck
Ça cherche des gros lick des lick de taille Vteck
Nouvelle casa nouvelle ville je passe les vitesses
Moula béhémoth c'est la vie de rêve
Je veux le pain toutes ces pétasses veulent du bifteck
Ça cherche des gros lick des lick de taille Vteck
Nouvelle casa nouvelle ville je passe les vitesses
Moula béhémoth c'est la vie de rêve`,v2=`Faut le biff je chante à me faire des angines
Toujours au Ritz que ça devienne la cantine
Tout seul il fait des petits le cash est androgyne
Mes rêves sont sélectifs passe la prod à la mandoline
À toute heure on va les fumer
Tard la nuit quand je parle sort de la fumée
Et fuck un poulet il faut le foie gras et le cash donc on va les plumer
J'ai des connexions qui se sont brûlées
Le cash est de couleur acidulée
Parle bien ou parle pas
J'avoue merci maman et papa
Traitre je les vois en 4 k
Je suis dans cette bitch comme Kafka
Je suis dans cette bitch comme Ovide
Faut la fame du covid
Argent sexe et bolide
Roi de la colline
Mental est solide
Mentale est solide mais je doute
Enchaîne les bouteilles
Mentale est solide mais je doute
Enchaîne les bouteilles

Jeune star de demain
Braquage haut les mains haut les mains
Faut les gains avec tous mes gars
On fait tout alpha oméga faut les sous
Tes potes je connais pas pourtant je connais tout
Pourtant je suis déçu je suis déçu
De tous ces faux qui te suce
Coup bas dans le dos et les rats
Peste et choléra toi t'es tolérable
Et t'as devant toi devant toi devant toi
Jeune star de demain
Braquage haut les mains haut les mains
Faut les gains avec tous mes gars
On fait tout alpha oméga faut les sous
Tes potes je connais pas pourtant je connais tout
Pourtant je suis déçu je suis déçu
De tous ces faux qui te suce
Coup bas dans le dos et les rats
Peste et choléra toi t'es tolérable
Et t'as devant toi devant toi devant toi

On fait le nécessaire
On s'est fait des cernes
Ils veulent me couper les ailes
Je veux monter plus haut que la tour Eiffel
Les faux je les vois clairement
Beaucoup de mots sur des feuilles
Des reuf devenu serpents
Des gens devenus cercueil
REP mamy REP mon oncle
Je gratte tous les jours j'ai de la terre sous les ongles
Fait gaffe à ton cash fait gaffe à ton bleu
Ça va vite de s'éteindre je fais gaffe à mon feu
Je la prends des deux côtés comme un trombone
Tu sais que dieu est trop vu que la bitch est trop bonne
Je peux faire confiance à personne donc je garde un condom
Tu sais qu'on y va à fond tu sais qu'on donne
Il me faut un kingdom
Déso mon foi ça m'étonnerait pas que je meurt d'une cirrhose
Pourquoi j'ai cru que la vie était si rose
Déso mon gars il faut que je ball vraiment vraiment vraiment fort comme D. Rose

Jeune star de demain
Braquage haut les mains haut les mains
Faut les gains avec tous mes gars
On fait tout alpha oméga faut les sous
Tes potes je connais pas pourtant je connais tout
Pourtant je suis déçu je suis déçu
De tous ces faux qui te suce
Coup bas dans le dos et les rats
Peste et choléra toi t'es tolérable
Et t'as devant toi devant toi devant toi
Jeune star de demain
Braquage haut les mains haut les mains
Faut les gains avec tous mes gars
On fait tout alpha oméga faut les sous
Tes potes je connais pas pourtant je connais tout
Pourtant je suis déçu je suis déçu
De tous ces faux qui te suce
Coup bas dans le dos et les rats
Peste et choléra toi t'es tolérable
Et t'as devant toi devant toi devant toi`,A2=`C'est sur les doigts d'une main qu'on compte nos vrais frères
Leurs succès c'est tout ce que j'espère
Vrai frère vrai frère vrai frère vrai frère yeah
Vrai frère vrai frère vrai frère vrai frère yeah
C'est sur les doigts d'une main qu'on compte nos vrais frères
Leurs succès c'est tout ce que j'espère
Vrai frère vrai frère vrai frère vrai frère yeah
Vrai frère vrai frère vrai frère vrai frère yeah

Faux ami désert
Vrai frère vrai sœur
Pas de chien je suis pas dresseur
Tête dans le cul
Réveille 13h
Travaille paie nan je compte plus mes heures
Fuck le moi d'avant j'ai des squelettes dans le dressing
Renouveau ménage de Printemps mental sort du pressing
Jamais on hasta la vista rien que pour une kichta
On va pas se kiffer si t'es là que pour ce qu'il y a dans ma visa
Vv vs nan ici on a pas de défaut
Pas de VS on fait pas de bœuf
Faut les briques pas de Lego

Vrai frère toujours à mes côtés
Vie de rêve on va s'y frotter

C'est sur les doigts d'une main qu'on compte nos vrais frères
Leurs succès c'est tout ce que j'espère
Vrai frère vrai frère vrai frère vrai frère yeah
Vrai frère vrai frère vrai frère vrai frère yeah
C'est sur les doigts d'une main qu'on compte nos vrais frères
Leurs succès c'est tout ce que j'espère
Vrai frère vrai frère vrai frère vrai frère yeah
Vrai frère vrai frère vrai frère vrai frère yeah

Tequila sel citron trinque
C'est la boisson des reufs tu connais les bails
Souder gros on se soutient
Y'a les wagons qui suivent si y'a le train qui déraille
J'écoute ceux qui stream rien à foutre des tollés
Prêts a tout nan t'inquiète j'irais pas jusqu'à m'immoler
Moula fait pas la demi-mole on reste frais on reste vrai on respecte
Oula vrai frère parle cash parle en espèce
Parle mal zéro réduit le bruit Dolby
Call me j'arrive on se capte easy Shining Danny
Fuck un Grammy le biff change pas la liste d'amis

Vrai frère toujours à mes côtés
Vie de rêve on va s'y frotter

C'est sur les doigts d'une main qu'on compte nos vrais frères
Leurs succès c'est tout ce que j'espère
Vrai frère vrai frère vrai frère vrai frère yeah
Vrai frère vrai frère vrai frère vrai frère yeah
C'est sur les doigts d'une main qu'on compte nos vrais frères
Leurs succès c'est tout ce que j'espère
Vrai frère vrai frère vrai frère vrai frère yeah
Vrai frère vrai frère vrai frère vrai frère yeah`,b2=`Stem plus le même 180
Faut vivre sans un besoin
La vie de rêve elle est loin
Prêts à changer du jour au lendemain
Stem plus le même 180
Faut vivre sans un besoin
La vie de rêve elle est loin
Prêts à changer du jour au lendemain

Y'a plus de secret l'homme est mauvais
Pas là pour aider y'a plus rien à sauver
Main du diable gaucher
Je veux vla les cheveux comme un cocher
Topline adlibs je maîtrise
Je regarde les autres je m'attriste
Je veux finesse le game comme Keanu Reeves et Matrix
Ferme les yeux prends le cash sous la table
Pas rien dans ce monde d'être un grain de sable
Y'en a plus beaucoup dans le sablier
Pas de bœuf fuck un billot
Prêt a tellement pour un billet
H24 précision guillaume

Stem plus le même 180
Faut vivre sans un besoin
La vie de rêve elle est loin
Prêts à changer du jour au lendemain
Stem plus le même 180
Faut vivre sans un besoin
La vie de rêve elle est loin
Prêts à changer du jour au lendemain

Merci Niels toujours là depuis la maternelle
Merci pour le mic et le mix merci le paternel
Le son c'est pas de l'obsession mais de l'amour fraternel
Faire du cash c'est bien mais marquer l'histoire c'est éternel
Plus jeune je voulais faire du plateau mais j'ai changé d'avis
Il se passe trop truc de fou pas besoin du plateau de Jumanji
S/o Platon trop longtemps dans ma caverne ça m'est dur d'en sortir
Je suis dans le son dans la tête j'ai les patterns et c'est dur de dormir

Stem plus le même 180
Faut vivre sans un besoin
La vie de rêve elle est loin
Prêts à changer du jour au lendemain
Stem plus le même 180
Faut vivre sans un besoin
La vie de rêve elle est loin
Prêts à changer du jour au lendemain

Baigne dans tous les domaines plus de bras qu'un candélabre
Au fond de l'abdomen c'est là qu'on range les larmes
À la Edward des fois je sens aux bouts de mes doigts des grandes lames
Zéro empreinte le silence c'est le gant de l'âme
Je mourais en martyr archange faut qu'on s'élève
Lèche-cul y'a jamais rien de bon qui sort de ses lèvres
Vivre inconnu nan je préfère mourir riche et célèbre
Vivre inconnu nan je préfère mourir riche et oh oh oh

Stem plus le même 180
Faut vivre sans un besoin
La vie de rêve elle est loin
Prêts à changer du jour au lendemain
Stem plus le même 180
Faut vivre sans un besoin
La vie de rêve elle est loin
Prêts à changer du jour au lendemain`,y2=`J'ai pris 2L, j'en ai fait un W
J'ai la coupe à soulever
Je cuisine une prod, j'ai la recette sous le nez
Tout pour le gang, tout pour le GANG
Dans mes rêves j'ai la gatti, dans mes rêves j'ai l'AMG

Ils ont cru que c'était la fin
Depuis le début ils ont cru que c'était la fin
Ce qui me fait avancer c'est la faim
Archange est devenu séraphin
Archange est devenu séraphin
Archange est devenu séraphin
Ils ont cru que c'était la fin
Depuis le début ils ont cru que c'était la fin
Ce qui me fait avancer c'est la faim
Archange est devenu séraphin
Archange est devenu séraphin
Archange est devenu séraphin

Laisse moi cook il m'a fait confiance il a bien fait
Lui il fait que parler il a rien fait
Je mets un demie polia dans un coca bien frais
Fuck être bleu métal ce soir je suis vanta black
Je me reconnais même plus dans le reflet de la flaque
Fait gaffe tu peux tomber face à la claque
Fait gaffe tu peux tomber
Je regarderais mon reflet face à la plaque
Je suis dans la caisse avec Guigz et Benjamin
Il me faut la quiche remplie de bleus benjamins
Je sais que tu veux tout me prendre donc toi je te tends pas la main
J'ai ma recette du cash je fais ma pâte à pain
On est au début de l'histoire mais je connais déjà la fin
Pas besoin de VVS pour briller
Je recompte la somme tout y est
Je peux pardonner mais pas oublier

Il me faut une kiche grosse comme Danny Devito
Il faut que je remplisse le caddie de Vuitton
Il me faut une kiche grosse comme Danny Devito
Il faut que je remplisse le caddie de Vuitton

Ils ont cru que c'était la fin
Depuis le début ils ont cru que c'était la fin
Ce qui me fait avancer c'est la faim
Archange est devenu séraphin
Archange est devenu séraphin
Archange est devenu séraphin
Ils ont cru que c'était la fin
Depuis le début ils ont cru que c'était la fin
Ce qui me fait avancer c'est la faim
Archange est devenu séraphin
Archange est devenu séraphin
Archange est devenu séraphin

Archange est devenu séraphin
Et séraphin deviendra dieu
Le plaisir est simple
On regarde un docu on fume un dix e
Et les vrais sangs ça se compte sur les doigts de la main
J'ai ce goût de victoire quand je me lève chaque matin
Même quand il pleut on est là
Il faut la Gucci umbrella
Je n'ai pas peur du ice le cœur est froid
Ice ice ice brrrr je frissonne comme Gucci Mane
J'ai la vision Uchiwa
Bitch it's stem you know the name
Il faut des stem type beat une pute taille guêpe et la SACEM de Tyga
Faut le neck on froze plus de glace que dans la taïga
Gros c'est chaud dans les poumons j'ai du magma
Je rêve de faire des AMA y'a 10 ans je dézinguais des gens sur Arma

Il me faut une kiche grosse comme Danny Devito
Il faut que je remplisse le caddie de Vuitton
Il me faut une kiche grosse comme Danny Devito
Il faut que je remplisse le caddie de Vuitton

Ils ont cru que c'était la fin
Depuis le début ils ont cru que c'était la fin
Ce qui me fait avancer c'est la faim
Archange est devenu séraphin
Archange est devenu séraphin
Archange est devenu séraphin
Ils ont cru que c'était la fin
Depuis le début ils ont cru que c'était la fin
Ce qui me fait avancer c'est la faim
Archange est devenu séraphin
Archange est devenu séraphin
Archange est devenu séraphin`,_2=`Faut les VVS qui cerclent la montre
Je suis peut être dure
Je suis peut être dure mais je suis pas un monstre
On regarde pas en bas quand on monte
Je me sens comme Future sur Monster
Je me sens comme Metro sur Monster
Faut les VVS qui cerclent la montre
Je suis peut être dure
Je suis peut être dure mais je suis pas un monstre
On regarde pas en bas quand on monte
Je me sens comme Future sur Monster
Je me sens comme Metro sur Monster

Elle a une pretty face mais une taille XXL
Je m'entraîne pour le Grunt ou le freestyle XXL
J'ai une tête atypique
J'ai une voix atypique
Archange Séraphin bientôt je te fais un triptyque
J'arrive khabat à ton before
Je viens pour baiser ta ressoi
Je suis l'éléphant comme clifford
Je rentre dans la pièce comme chez moi
Le six pack c'est comme le crack ça se fait dans la cuisine
Faut se baigner dans la piscine pas pleurer à l'usine
On s'enfume dans un neuf mètre carré ou peut être moins
J'ai qu'une seule envie c'est de me barrer de partir loin

Fuck la piscine de mail faut la piscine de sky
J'ai du combler les lacunes j'ai dû combler les failles
Fuck la piscine de mail faut la piscine de sky
J'ai du combler les lacunes j'ai dû combler les failles

Faut les VVS qui cerclent la montre
Je suis peut être dure
Je suis peut être dure mais je suis pas un monstre
On regarde pas en bas quand on monte
Je me sens comme Future sur Monster
Je me sens comme Metro sur Monster
Faut les VVS qui cerclent la montre
Je suis peut être dure
Je suis peut être dure mais je suis pas un monstre
On regarde pas en bas quand on monte
Je me sens comme Future sur Monster
Je me sens comme Metro sur Monster`,j2=`Bitch il me faut le pain bitch il me faut le bread
Je marche comme un zombie The Walking Dead
Je cacherais les iébi en dessous du bed
Ils n'ont pas compris ils n'ont pas capté
Je marche comme un zombie comme un macchabée
J'ai des démons pour m'accabler
Bitch il me faut le pain bitch il me faut le bread
Je marche comme un zombie The Walking Dead
Je cacherais les iébi en dessous du bed
Ils n'ont pas compris ils n'ont pas capté
Je marche comme un zombie comme un macchabée
J'ai des démons pour m'accabler

J'ai des pensées c'est macabres
J'ai des démons qui m'accablent
Tout les jours c'est ACAB
Je gratte le texte en acap
Je fais mes propres prod je me sens comme Dems
Je ne t'attendrai pas je me sens comme Tems
A plusieurs vices je suis abonné
Je garde la tête froide sous le bonnet
Tous les traîtres tu les connais
J't'avais prévenu fait pas l'étonné
Le talent je l'ai acquis personne me l'a donné
Je cours après le bag après la money
Tu es qui qui pourquoi tu me connais
Rien a changé depuis King King depuis Rodney
L'ange de gauche a le même avis que le démon de droite
Faut ball comme un cheik en boite
Tu vaux rien comme un chèque en bois
Je recule pas j'avance à l'aveugle dans le brouillard
Je fais tout de A à Z jeune Stem est débrouillard
Je veux ce lifestyle mais j'ai peur de tomber dans les perky
Bébé veux ce lifestyle bébé veux ce Birkin
Je veux ce lifestyle dans le Viano sur le parking
Les chien ne mordent jamais pourtant les chiens font du barking

Bitch il me faut le pain bitch il me faut le bread
Je marche comme un zombie The Walking Dead
Je cacherais les iébi en dessous du bed
Ils n'ont pas compris ils n'ont pas capté
Je marche comme un zombie comme un macchabée
J'ai des démons pour m'accabler
Bitch il me faut le pain bitch il me faut le bread
Je marche comme un zombie The Walking Dead
Je cacherais les iébi en dessous du bed
Ils n'ont pas compris ils n'ont pas capté
Je marche comme un zombie comme un macchabée
J'ai des démons pour m'accabler

En vrai fuck une berline allemande
Je veux juste vivre de la passion je le sais pertinemment
Si je monte j'emporte tout le monde même les homies d'avant
Je vesqui un tas de vautours et un tas de hyenne
Je suis dans la soucoupe jeune Stem est alien
Pourquoi pourquoi pourquoi
Elle me dis si tu t'en fou au moins fait le pour moi
Je suis le chevalier inconnu qui viens baiser le tournois
Money money money bitch je me met l'eau à la bouche
Bouffé d'oxygène dans la purple haze mwaka moon
Je graille de la chèvre je suis cannibale
Ils ont voulu me mettre en cage comme Hannibal
Je me couche a 4 je suis pas matinale
No cap je jette la casquette comme Bobby
Faut la villa de Zack et Cody
Pas le taudi
REP au frère de Toddy

Bitch il me faut le pain bitch il me faut le bread
Je marche comme un zombie The Walking Dead
Je cacherais les iébi en dessous du bed
Ils n'ont pas compris ils n'ont pas capté
Je marche comme un zombie comme un macchabée
J'ai des démons pour m'accabler
Bitch il me faut le pain bitch il me faut le bread
Je marche comme un zombie The Walking Dead
Je cacherais les iébi en dessous du bed
Ils n'ont pas compris ils n'ont pas capté
Je marche comme un zombie comme un macchabée
J'ai des démons pour m'accabler`,S2=`Ça c'est de la musique qui s'écoute dans une Maybach
La bitch connais mes sons elle a pas besoin de playback
Je l'emmènerais voire les étoiles sous la toiture
Je l'emmènerais voire les étoiles dans la voiture
Ça c'est de la musique qui s'écoute dans une Maybach
La bitch connais mes sons elle a pas besoin de playback
Je l'emmènerais voire les étoiles sous la toiture
Je l'emmènerais voire les étoiles dans la voiture

Maybach music comme si j'étais Rick Ross
Je l'emmènerai voir les étoiles dans la Rolls Royce
Faut une quiche grosse comme Rick Ross
Faut une quiche grosse comme Rick Ross
Un homme meurt une légende vit pour toujours
Tu peux être mon zinc et devenir un traître mais tu peux pas l'inverse
Il faut les sièges en cuire pour le pantalon en velours
Sèche tes larmes de croco nan me pleure pas l'averse
Pour faire cette merde il faut le temps
Ça vie pour le flash du Nikon
Pour toucher à ça il faut les gants
Ça vie pour le flash du Canon
Pour l'instant je suis pas géant
Mais je dois changer la donne
Faut viser plus grand
Faut l'interview de Jimmy Fallon

Ça c'est de la musique qui s'écoute dans une Maybach
La bitch connais mes sons elle a pas besoin de playback
Je l'emmènerais voire les étoiles sous la toiture
Je l'emmènerais voire les étoiles dans la voiture
Ça c'est de la musique qui s'écoute dans une Maybach
La bitch connais mes sons elle a pas besoin de playback
Je l'emmènerais voire les étoiles sous la toiture
Je l'emmènerais voire les étoiles dans la voiture

Il faut que je monte il faut que je pop il faut que je fasse des chiffres
Il faut que je monte il faut que je pop il faut que je fasse cette shit
Les échecs ça faisait parti de la route mais les fils de pute à ça non
Encore un soir à pillav dans le salon
Nouveau rappeur cannais
Je fume ce missile et je suis canné
Je m'enfonce dans le matelas
Ce qu'il m'importe c'est pas que je me barre de là
C'est que je l'embellisse
Pour faire cette shit il faut prendre des risques
Il faut faire qu'un avec ses zincs
Et c'est le cas avec les miens
On est des jumeaux mais pas de la même mère
En tout cas dans la même merde
On aura la vue sur la même mer
Ça me rassure je sais je serais pas solo sur le champ de bataille
A quoi bon me battre je sais qu'ils ne sont pas à ma taille

Ça c'est de la musique qui s'écoute dans une Maybach
La bitch connais mes sons elle a pas besoin de playback
Je l'emmènerais voire les étoiles sous la toiture
Je l'emmènerais voire les étoiles dans la voiture
Ça c'est de la musique qui s'écoute dans une Maybach
La bitch connais mes sons elle a pas besoin de playback
Je l'emmènerais voire les étoiles sous la toiture
Je l'emmènerais voire les étoiles dans la voiture`,x2=`Première prod j'avais 16 piges premier clip j'en avais 21
Et pour ton enterrement je me mettrais sur mon 31
J'ai autant de problèmes que 21 des questions j'en ai 21
Je fais avec les aléas je fais mon comeback comme Kanye en 2021
Première prod j'avais 16 piges premier clip j'en avais 21
Et pour ton enterrement je me mettrais sur mon 31
J'ai autant de problèmes que 21 des questions j'en ai 21
Je fais avec les aléas je fais mon comeback comme Kanye en 2021

Découpe la prod comme Benihana
C'est ma Dirty Diana c'est ma baby mama
Je suis avec mes maudits je suis avec mes damnés
Celui qui pourra me faire canner il n'est pas né
Je fume la zaza qui fait planer
Stem jeune trappeur je suis un trappésiste
Toi tu fais que capper t'es un capésiste
Tout pour les tout pour les talbin
Défilé Balmain
On est plus des gamins
J'ai de l'amour pour mon pez gros je lui fait des câlins
La je kick comme un ouf
La je geek comme un ouf
Je m'endors avec un stick plein de kush
J'attire les regard comme un flic dans un four
Je serais a la bourre pour mon propre décès
Au final je suis devenu plus fort grâce a tout ce qui m'a blessé
Je vois la traitrise qui coule en toi j'ai mon propre Byakugan
Stem en haut de la tour comme Sarouman
Je suis dans le ter je pense a la Maybach dans le wagon
Ils ne comprennent les texte ils ne connaissent pas le jargon

Première prod j'avais 16 piges premier clip j'en avais 21
Et pour ton enterrement je me mettrais sur mon 31
J'ai autant de problèmes que 21 des questions j'en ai 21
Je fais avec les aléas je fais mon comeback comme Kanye en 2021
Première prod j'avais 16 piges premier clip j'en avais 21
Et pour ton enterrement je me mettrais sur mon 31
J'ai autant de problèmes que 21 des questions j'en ai 21
Je fais avec les aléas je fais mon comeback comme Kanye en 2021

Jeune sorcier en haut de la tourelle
Je fait ça pour moi et je fais ça pour elle
Je t'éteins avec mes sons poubelle
J'arrive comme Sauron cours rependre la nouvelle
Je venu tout cramé j'ai mis le flow dans le jerrican
Il croit être mon zinc donc je ricane
J'ai des vieux trauma enfoui j'ai des squelettes dans mon placard
Je les calcule plus mais au fond de moi je sais que je veux me venger de ses bâtard
C'est Stem vs the world comme le nain de Philadelphie
J'ai des mauvais penchants tu sais que le malin est perfide
J'm'endors sous taga taga taga je me réveille j'ai gratté
La je suis pas la pas la pas la je retravaille les ratés
Guette ton future ça te fais vraiment kiffer les 35h
Gros j'ai des blessures mais je me relève en vainqueur
Fuck une tana j'ai déjà ma dame
Tu peux sonner l'alarme
Tu peux verser ta larme
Je suis venu donner la gamelle
Donne la manette
Je suis venu saisir la planète
Memento mori sur la prod j'ai mis les cloches d'église
Je n'ai plus peur faut doubler les risques pour doubler les mises

Première prod j'avais 16 piges premier clip j'en avais 21
Et pour ton enterrement je me mettrais sur mon 31
J'ai autant de problèmes que 21 des questions j'en ai 21
Je fais avec les aléas je fais mon comeback comme Kanye en 2021
Première prod j'avais 16 piges premier clip j'en avais 21
Et pour ton enterrement je me mettrais sur mon 31
J'ai autant de problèmes que 21 des questions j'en ai 21
Je fais avec les aléas je fais mon comeback comme Kanye en 2021`,E2=`Je peux pas changer le passer je peux pas retourner en arrière
La vie c'est pas Tenet
Je me dois de t'aimer désolé la j'enchaine les verres
Je vois pas très net
Nan je dois t'aimer
Surtout je dois pas trainer
Je cherche l'amour propre et le respect de mes aînés
Je peux pas changer le passer je peux pas retourner en arrière
La vie c'est pas Tenet
Je me dois de t'aimer désolé la j'enchaine les verres
Je vois pas très net
Nan je dois t'aimer
Surtout je dois pas trainer
Je cherche l'amour propre et le respect de mes aînés

Ça toque à la porte je vérifie que c'est pas un traître à travers le Juda
Je sais qui va s'assoir à ma table et à ma droite je mets mon Juda
Je sais que sans elle j'aurais fini crackhead
Je fait la prod le couplet le mix
J'ai plus de bras que le kraken
J'ai cru que ce frérot était un VVS ce n'est qu'un moissanite
De nombreuses peurs en moi s'abritent
J'arrive dans le jeu comme corbeau oiseau de mauvaise augure
Il me faut l'empire comme le célèbre auguste
Le million au moins et l'infini au plus
Il me faut l'empire comme Khrouchtchev
Le temps c'est de l'argent et rien faire ça coute cher
J'ai voulu prendre le monde sur un coup de tête
Je vois toutes ces bouches s'ouvrir je vais encore devoir toutes les faire taire
C'est l'ambition de cinq hommes que porte chacune de mes vertèbres
Mes rêve de grandeurs ne se payeront pas en vendant des paninis
Tetrai je sais déjà qui ne recevra pas les friends and family
Tais toi rassiez toi j'ai pas fini

Je peux pas changer le passer je peux pas retourner en arrière
La vie c'est pas Tenet
Je me dois de t'aimer désolé la j'enchaine les verres
Je vois pas très net
Nan je dois t'aimer
Surtout je dois pas trainer
Je cherche l'amour propre et le respect de mes aînés
Je peux pas changer le passer je peux pas retourner en arrière
La vie c'est pas Tenet
Je me dois de t'aimer désolé la j'enchaine les verres
Je vois pas très net
Nan je dois t'aimer
Surtout je dois pas trainer
Je cherche l'amour propre et le respect de mes aînés

Il faut la legacy de Nolan
Faut pas se fier aux apparences comme peau d'âne
Je veux juste voir la monde brûler comme dans MWtrois
Fuck aller au stud gros j'ai tout fait chez moi
Pourquoi tu parles gros je t'ai pas demandé
Elle veut savoir des détails que j'ai pas demandés
Encore un texte que je vais psalmodier
Faut nager dans le cash avec des palmes aux pieds
Faut pas finir au shtar et
Faut pas finir chtarbé
J'ai d'autres chats à fouetter
J'ai d'autres chattes à marbrées
Il faut une quiche de plus
J'en peut plus de ce fils de pute
Avec ces deux zincs on est comme les Migos en deuxk17
Faut amasser ce blé en cas de disette
Je suis fatigué j'attends le moment fatidique
Je suis venu tout rafler comme Butch Cassidy

Je peux pas changer le passer je peux pas retourner en arrière
La vie c'est pas Tenet
Je me dois de t'aimer désolé la j'enchaine les verres
Je vois pas très net
Nan je dois t'aimer
Surtout je dois pas trainer
Je cherche l'amour propre et le respect de mes aînés
Je peux pas changer le passer je peux pas retourner en arrière
La vie c'est pas Tenet
Je me dois de t'aimer désolé la j'enchaine les verres
Je vois pas très net
Nan je dois t'aimer
Surtout je dois pas trainer
Je cherche l'amour propre et le respect de mes aînés`,T2=`Elle veut croquer mes diamants
Elle veut croquer mes diamants
L'amour est un poison mais cette meuf est mon médicament
Je veux les diamants VVS bien évidemment
Elle veut croquer mes diamants
Elle veut croquer mes diamants
L'amour est un poison mais cette meuf est mon médicament
Je veux les diamants VVS bien évidemment

Faut la carrière éternelle comme les diamants
Je m'allume sous le ciel étoilé je guette le firmament
Pour elle je pourrais pop le ruinar
Je pourrais chase le milliard
C'est ma ballerina
C'est ma cinderella
Je prend cette shit je m'envole au dessus des toits de la ville
Puis je vois des toxs je me dis éloigne toi de cette vie
Je rêve de Maybach je rêve de hunnids
Le réveil fait mal
Pour ce pez des fois faut le cœur vide
Prêt à tout pour tals
Putain d'époque je me rappelle de quand OF voulait dire Od Future
Le but c'est d'être une légende comme le 3ème Vulture
Jamais je me force à faire du son comme le 3ème Culture
La prod repart avec une dent en moins et des points de suture
J'ai dû couper les ponts c'est un mal pour un bien
Je me dois d'être vrai je ne changerais pour un rien
Ils sont là pour moi donc je suis là pour les miens
Faut savoir pardonner donc je mets du poison et je donne la gamelle à ces chiens

Elle veut croquer mes diamants
Elle veut croquer mes diamants
L'amour est un poison mais cette meuf est mon médicament
Je veux les diamants VVS bien évidemment
Elle veut croquer mes diamants
Elle veut croquer mes diamants
L'amour est un poison mais cette meuf est mon médicament
Je veux les diamants VVS bien évidemment

Mets de l'alcool dans mon verre et du respect sur mon nom
Je suis venu faire cette merde j'ai gratté j'ai gratté j'ai de la terre sous mon ongle
Je suis venu j'ai vu
Je suis venu j'ai vaincu
Je t'avais prévenu
Je suis venu
je suis venu serrer la ceinture
Brabus Maybach AMG que des goûts de luxe
Le drip déborde avec une goute de plus
Je viens pas de la capitale j'ai grandi près du luxe
J'ai grandi depuis qu'on s'est vu
Stem c'est le genre de mec qu'on fait plus
Je dois bien croire en moi si on qui le ferait
Disque d'or au dessus du lit ça je kifferais
J'ai dû dompter mes envies
J'ai dû bloquer les on dit
J'ai dû éteindre l'incendie
J'ai bu j'étais comme zombie
J'étais dans un zion j'errais comme une âme en peine
Allons dépenser toute la SACEM chez le diamantaire
Tu voulais mon temps mais tu n'en vaut pas la peine
J'étais comme un poisson dans l'eau t'étais comme un homme à la mer

Elle veut croquer mes diamants
Elle veut croquer mes diamants
L'amour est un poison mais cette meuf est mon médicament
Je veux les diamants VVS bien évidemment
Elle veut croquer mes diamants
Elle veut croquer mes diamants
L'amour est un poison mais cette meuf est mon médicament
Je veux les diamants VVS bien évidemment`,q2=`Il ne reste que les cendres gros après la guerre
Si c'était facile tu m'aurais déjà vu le faire
Si c'est un traître avant c'était un frère
J'ai coupé les ponts et j'ai clos l'affaire
Il ne reste que les cendre gros après la guerre
On a croisé le fer on a croiser le fer
A la vie à la mort si tu es mon frère
Il ne reste que les cendres gros après la guerre
Si c'était facile tu m'aurais déjà vu le faire
Si c'est un traître avant c'était un frère
J'ai coupé les ponts et j'ai clos l'affaire
Il ne reste que les cendre gros après la guerre
On a croisé le fer on a croiser le fer
A la vie à la mort si tu es mon frère

Il ne reste que les cendres il ne reste que le sang il ne reste que la haine
J'ai pris la couronne comme si elle était mienne
Il avait un rêve maintenant il ne reste que les miettes
J'ai des rêves de gosses et je refuse de grandir
Tu fais mal à la tête arrête de mentir
Mes problèmes je les vesqui en me noyant dans le Brandy
J'ai fumé des fermes comme si j'étais Randy
Comme si j'étais qui qui qui
Le taga me blesse et le taga me tape
Je marche comme Soze comme un humain qui boîte
Comme le loup qui a l'épine dans la pâte
Je suis venu épater
Servir la pâtée
Baiser la prod et
T'es venu mater
Du mal à me flatter
Je repense aux ratés
Haine dans la cornée
Pour toutes ces années
Bitch la vie que je veux c'est la vie qui est trop chère
Fuck un nazi comme si j'étais Kosher
Je veux les ices qui me gèlent je n'ai pas de quoi payer la polaire
Je crache des flammes comme le Sherman crocodile
Je sais où je vais je suis la seule étoile immobile
C'est pas seulement que je veux le faire mais aussi qu'il le faut
Tu me pisseras pas dans le crâne car je sais ce que je vaux
Des fois je me demande si ce n'est pas moi le traître si ce n'est pas moi le faux
Faut que je m'échappe de l'abattoir comme un veau

Il ne reste que les cendres gros après la guerre
Si c'était facile tu m'aurais déjà vu le faire
Si c'est un traître avant c'était un frère
J'ai coupé les ponts et j'ai clos l'affaire
Il ne reste que les cendre gros après la guerre
On a croisé le fer on a croiser le fer
A la vie à la mort si tu es mon frère
Il ne reste que les cendres gros après la guerre
Si c'était facile tu m'aurais déjà vu le faire
Si c'est un traître avant c'était un frère
J'ai coupé les ponts et j'ai clos l'affaire
Il ne reste que les cendre gros après la guerre
On a croisé le fer on a croiser le fer
A la vie à la mort si tu es mon frère

Finesse en finesse il a rien vu comme Stevie ou Ray Charles
J'ai mon j ma cannette je suis laid back
Si la roue tourne ça sera la roue de la Maybach
Tout disparait avec une teille de Jameson
Découpe la prod avec la machette de Jason
Dans ce game faut être rusé
Mon meilleur ami c'est la malice comme si j'étais Pusha T
Je connais mon ABC mon karaté comme un Navy Seal
50% de mes projets ne verrons pas le jour comme Addidon
Même si y'a un mur devant je bombarde comme Hamilton
Je suis comme un enfant à Noël devant ses nudes
Malcom X s'est pas battu pour qu'on diffuse CNEWS
A propos des VVS à propos du ice
Tout les jours fuck les MAGA et fuck le ICE
T'aurais du investir hier ce n'était pas le même price
Gros t'es bête ou quoi
Tu veux que ça crame ou quoi
Tu veux que ça pète ou quoi
Tu veux la guerre ou quoi
Dans le joins y'a pas de tabac
Heny pastaga
T'es pas de la team vas la bas
Elle m'a charmé comme une sorcière Karaba

Il ne reste que les cendres gros après la guerre
Si c'était facile tu m'aurais déjà vu le faire
Si c'est un traître avant c'était un frère
J'ai coupé les ponts et j'ai clos l'affaire
Il ne reste que les cendre gros après la guerre
On a croisé le fer on a croiser le fer
A la vie à la mort si tu es mon frère
Il ne reste que les cendres gros après la guerre
Si c'était facile tu m'aurais déjà vu le faire
Si c'est un traître avant c'était un frère
J'ai coupé les ponts et j'ai clos l'affaire
Il ne reste que les cendre gros après la guerre
On a croisé le fer on a croiser le fer
A la vie à la mort si tu es mon frère`,C2=`Je vérifie le plav avant que je monte dans le train
Je suis jeune et fougueux, plein d'entrain
Je la baise avec des gants sur son cul y'a pas d'empreinte
Ce genre de cash, ça se graille sans faim
T'as lâché ça enfin
Elle fait la manucure comme si c'était la saint Valentin
Je vérifie le plav avant que je monte dans le train
Je suis jeune et fougueux, plein d'entrain
Je la baise avec des gants sur son cul y'a pas d'empreinte
Ce genre de cash, ça se graille sans faim
T'as lâché ça enfin
Elle fait la manucure comme si c'était la saint Valentin

Je dézingue la prod
Stem jeune chasseur de têtes
Avec l'équipe on a gravi la crête
Jeune ivrogne j'suis venu ruiner la fête
Je veux les VVS
Elle veut du Vivienne
Je leur mets une vi-vitesse
Maintenant j'attends qu'il vi-viennent
J'ai rien ramené je fais cadeau de ma présence
Donne le mic je glisse sur la prod avec aisance
Je suis venu sapé tout de noir
Tu n'es pas fait pour ça il a fallu tout revoir
Tu m'a trahi adieux même pas de au revoir
C'est beau de rêver je guette les modèles d'Audemars
Ce dont je rêve pour d'autres ça serait le cauchemar
Je reste méfiant, akimbo, j'ai un fusil sur chaque épaule
Laisse passer igo, mets-toi sur le téco
Je suis venu dans le sous-marin j'entends le chant du loup
Ils sont bon qu'a copier comme Canteloup
J'ai appris des choses sur toi maintenant je te vois en chelou
Je suis le loup sous la peau de chèvre
Je prépare le cou à porter trop de chaînes
Stem nouveau Mister Worldwide
J'ai des comptes à régler je n'attends que la World War
Tu dis que t'es mon frère ça j'en doute
Tu veux mon bien ça j'en doute
Rajoute-moi dans l'équation, ça change tout

Je vérifie le plav avant que je monte dans le train
Je suis jeune et fougueux, plein d'entrain
Je la baise avec des gants sur son cul y'a pas d'empreinte
Ce genre de cash, ça se graille sans faim
T'as lâché ça enfin
Elle fait la manucure comme si c'était la saint Valentin
Je vérifie le plav avant que je monte dans le train
Je suis jeune et fougueux, plein d'entrain
Je la baise avec des gants sur son cul y'a pas d'empreinte
Ce genre de cash, ça se graille sans faim
T'as lâché ça enfin
Elle fait la manucure comme si c'était la saint Valentin`,J2=`J'ai des rêves de grandeur Stemcorp c'est la tour de Babel
Bitch la money me call bitch la money m'appelle
Je veux t'offrir le monde qu'est ce qu'il te faudrait ma belle
Il faut des VVS il faut la SACEM d'Abel
J'ai des rêves de grandeur Stemcorp c'est la tour de Babel
Bitch la money me call bitch la money m'appelle
Je veux t'offrir le monde qu'est ce qu'il te faudrait ma belle
Il faut des VVS il faut la SACEM d'Abel

Shoot un ministre je le fais pour mon pays
Je rentre dans la pièce le temps se fige comme dans les rue de Pompéi
Je respecte tout les drapeau à part le drapeau blanc
PDM pour tout les racistes comme croc blanc
Faut, faut connaître son ennemi pour mieux le schlasser dans son sommeil
Tu sais, tu sais ici tout se monnaie
Avec les adlibs je fais de l'écholocalisation
Je te fume à petit feu comme le plomb dans les canalisations
La je suis trop haut
Donc on ne parle plus les même langues
Je suis parano
Je me méfie des mains qu'ils me tendent
Deviens pas accro
J'ai plusieurs péchés qui me tentent
Shoot dans le dos
J'ai peur qu'ils me vendent
Je suis dans le grand bain bain bain bain
De la maille j'en veux plein plein plein plein
Je me sens comme Midas
Je fait de l'or avec ma voix et mes mains mains mains mains
J'ai une soif de grandeur je ne sais quand je serais calé
Chacun ses gouts mais tu n'as pas de palet

J'ai des rêves de grandeur Stemcorp c'est la tour de Babel
Bitch la money me call bitch la money m'appelle
Je veux t'offrir le monde qu'est ce qu'il te faudrait ma belle
Il faut des VVS il faut la SACEM d'Abel
J'ai des rêves de grandeur Stemcorp c'est la tour de Babel
Bitch la money me call bitch la money m'appelle
Je veux t'offrir le monde qu'est ce qu'il te faudrait ma belle
Il faut des VVS il faut la SACEM d'Abel

J'ai des rêves de grandeur
Qu'il faut que je fasse avant que mon heure vienne
Faut que j'affronte mes peur
Je fume le taga les souvenirs me reviennent
Bitch mes péchés me pèses
Je suis venu chercher le pez
J'ai ravivé les braises
Jeune stem j'ai écris des thèses
Des fois je câble je sais pas à qui m'en prendre
La guerre c'est comme le j à la fin il ne reste que des cendres
Vu la taille de tes beuges je peux te les briser en 2 en 4 ou en 8
J'ai pas aimé ce type donc je l'ai laissé sans suite
Tu n'es plus à la mode comme le Famas
Ils tuent des enfants qu'est ce tu me parle du Hamas
Tout sapé de palace
Une main lave l'autre
Mais les vices ne disparaissent pas
Je vesqui mes fautes
Je suis satellisé je suis dans l'espace
Elle a mes boules au bout de ses main comme le méga chevalier
Je pense pas au lendemain jeune alcoolique médaillé
Il faut des jaunes des verts en tout cas des gros billet
Il faut des jaunes des verts des VVS sur le collier

J'ai des rêves de grandeur Stemcorp c'est la tour de Babel
Bitch la money me call bitch la money m'appelle
Je veux t'offrir le monde qu'est ce qu'il te faudrait ma belle
Il faut des VVS il faut la SACEM d'Abel
J'ai des rêves de grandeur Stemcorp c'est la tour de Babel
Bitch la money me call bitch la money m'appelle
Je veux t'offrir le monde qu'est ce qu'il te faudrait ma belle
Il faut des VVS il faut la SACEM d'Abel`,w2=`La vie de rêve c'est la vie que l'on veut
Donc on fait tout ce qu'on peu
Pour exaucer nos veux
Je me console dans la tise je me console dans la beuh
Je veux pas finir comme lui je veux pas finir comme eux
Je veux pas finir vieux
Je vois mon future dans ses yeux
Hier j'étais pire demain je serais mieux
C'est normal de rater quand tu vise le milieu
STEM je dois me hisser en haut du lot
Des fois le moral est low
Mais si je baisse les bras jamais l'avenir ne sera beau
Je tâtonnerais dans le noir jusqu'à ce que je resplendisse
Même si le démarrage est lent je reste en piste
A tout mes morts je dis reste in peace
J'espère que personne me pleura quand je partirais
Jusqu'à ma mort y'aura que mes parents et mon frère et elle que j'admirerais
Des fois la vie est taciturne
Mais avec elle la vie n'est pas si dure
J'ai des phases qui tuent et
Je ne sais pas qui tu es
Je préfère rester vrai à moi même même si je me ferme des tepor
STEM à la recherche de la poule aux œufs d'or
Il faut que je sorte de la les deux pieds dans la tourbière
A quoi bon le mili mili je redeviendrais poussière

Memento mori
Comme si j'avais oublié une seule seconde de ma vie
Memento mori
Comme si j'avais oublié
Comme si j'avais oublié
Memento mori
Memento mori
Comme si j'avais oublié une seule seconde de ma vie
Memento mori
Comme si j'avais oublié
Comme si j'avais oublié
Memento mori

Tout mes idoles sont devenus des merdes
J'ai retenu la leçon
Y'a que moi qui peu le faire
Je dois me donner à fond
J'aurais pu mal finir on me proposait de la k j'étais mineur
Mais je suis ici et un jour on dira que stem c'est le meilleur
Le malheur des uns fait le bonheur des autres
Et le bonheur de mes zinc fait le bonheur des nôtres
STEM j'ai mes apôtres
Je me vois au sommet depuis le bas de la cote
N'envie pas le voisin tu ne sais pas ce qu'il a enterré sous sa pelouse
J'aime pas les type trop clean je préfère ceux un peu louche
Y'a des barz quand je les écrits c'est comme si je brulais la plaie
Y'a des barz quand je les écrits c'est comme si je crevait l'abcès
Tu rap bien mais c'est plat ta rime riche ne vaut rien
Sans ma mif sans mes gars je suis rien
On était frère tu te souviens
Je rie au nez de la mort quand je pars c'est moi qui décide
Si ça va pas tu me fais signe
Noir est le mouton noir est le cygne
J'avais des potes qui avait besoin de moi
Et j'ai rien fait parce que le morale allait pas
Sur les épaules je pouvais pas rajouter du poids

Memento mori
Comme si j'avais oublié une seule seconde de ma vie
Memento mori
Comme si j'avais oublié
Comme si j'avais oublié
Memento mori
Memento mori
Comme si j'avais oublié une seule seconde de ma vie
Memento mori
Comme si j'avais oublié
Comme si j'avais oublié
Memento mori`,O2=`Je me vois déjà lui tenir le bras à l'avant de la procession
Je veux le monde mais faut que j'apprenne a faire des concessions
Je peux tout rater j'aurais toujours l'amour de mes proches en ma possession
J'ai plus de voix je sors d'une grosse session
Home studio je passe de la chambre au salon du salon à la cuisine
Je me dis qu'il faut marquer l'histoire pas vivre comme un nuisible
De chez moi faut que je sorte faut que je renta Basic Fit
Des sons faut que j'en sorte faut que je renta Distrokid

J'ai encore volé la boucle sur Looperman je me suis pas foulé
Encore un texte à bafouer
Encore des émotions à camoufler
Je repense aux bougies que j'ai déjà soufflé
J'allume le gaz de la gazinière
Je me dis aujourd'hui sera mieux qu'hier
Je n'y crois pas mais des fois je fais une prière
J'allume le gaz au bout de mes lèvres
C'est l'histoire de stem c'est l'histoire d'une chèvre
Avant je m'aimais pas maintenant j'ai fait une trêve
On s'aime quand tout va bien je nous déchire quand tout va mal
Je regarde la montagne que je veux gravir la je suis encore en aval
Je vais pas me laisser abattre mon seum je le ravale
De celui que j'étais avant je me rend compte que je cavale
Encore un roi sans couronne un bouffon sans publique
Y'a que sur la track que je me dévoile un peu sinon je reste pudique
Je n'aime pas beaucoup de gens je me mélange pas
Ce que je ressent la c'est le genre de sentiment qui s'échange pas
Frérot t'inquiète pas tu me dérange pas
Il me faut la villa avec la véranda
Avec la mer en bas
Merci Antares pour l'autotune
Tu sais que je rêve d'avoir trop de tune
Jamais j'arrête même si j'y ai laissé trop de plume
Je suis venu pour toi et pas eux
Il me faut le Bilboard et pas que
En vrai la vie est belle et parce que
Je suis venu pour toi et pas eux
Il me faut le Bilboard et pas que
En vrai la vie est belle et parce que

Je me vois déjà lui tenir le bras à l'avant de la procession
Je veux le monde mais faut que j'apprenne a faire des concessions
Je peux tout rater j'aurais toujours l'amour de mes proches en ma possession
J'ai plus de voix je sors d'une grosse session
Home studio je passe de la chambre au salon du salon à la cuisine
Je me dis qu'il faut marquer l'histoire pas vivre comme un nuisible
De chez moi faut que je sorte faut que je renta Basic Fit
Des sons faut que j'en sorte faut que je renta Distrokid`,R2=`Y'a que l'argent pour me repentir de ma pénitence
Je repense à mes échecs je ressens une peine immense
Qu'est ce que tu fais si ton reuf il ment
Qu'est ce tu fais qu'est ce tu fais si ton reuf il ment
Y'a que l'argent pour me repentir de ma pénitence
Je repense à mes échecs je ressens une peine immense
Qu'est ce que tu fais si ton reuf il ment
Qu'est ce tu fais qu'est ce tu fais si ton reuf il ment

Il est pas de taille
On fini elle a les cheveux en bataille
Je fais genre je n'ai pas de faille
Je pose avec le bras en écharpe
Faut les charts mais je fais gaffe
Y'en a qui sont tombé a cause d'une écharde
Stevie Wonder je pianote au hasard sur le piano
J'ai hâte de mettre le bazar dans un viano
La je suis en 1v1 contre cette pute de vie
Et je peux plus sortir gros je n'ai plus de devise
J'avance avec la peur de l'échec habituel
J'ai peur de vieillir comment sera ma vie a l'age de Patrick Bruel
Repas tel pantagruel
Parano je me méfie de mon ombre dans la ruelle
Après combien de cap ton frère n'est plus ton frère
Après combien de meurtre ton père n'est plus ton père
Après combien de cap ton frère n'est plus ton frère
Après combien de meurtre ton père n'est plus ton père

Y'a que l'argent pour me repentir de ma pénitence
Je repense à mes échecs je ressens une peine immense
Qu'est ce que tu fais si ton reuf il ment
Qu'est ce tu fais qu'est ce tu fais si ton reuf il ment
Y'a que l'argent pour me repentir de ma pénitence
Je repense à mes échecs je ressens une peine immense
Qu'est ce que tu fais si ton reuf il ment
Qu'est ce tu fais qu'est ce tu fais si ton reuf il ment`,M2=`Encore un ami laissé pour mort
Je travail mon mental et mon corps
Après ces années je l'aime encore
Je rêves de grandeurs quand je m'endort

Encore un ami laissé pour mort
C'est loin des yeux loin du cœur
Je travail mon mental et mon corps
Le temps passe et j'ai moins de peur
Après ces années je l'aime encore
Et ça m'attriste quand elle pleure
Je rêves de grandeurs quand je m'endort
Il me faut l'argent et le beurre
Encore un ami laissé pour mort
C'est loin des yeux loin du cœur
Je travail mon mental et mon corps
Le temps passe et j'ai moins de peur
Après ces années je l'aime encore
Et ça m'attriste quand elle pleure
Je rêves de grandeurs quand je m'endort
Il me faut l'argent et le beurre

Encore un ami laissé pour dead dead dead
J'ai du mal à dire quand il me faut de l'aide aide aide
On est fusionnel comme Ed Edd et Eddy
Il faut que je plonge dans le henny
Il me faut la SACEM de NI
Je me sens béni
Je me sens béni
Je suis high je vole avec les rafale
Sur la prod je rafale
Et mon seum je le ravale
All eyes on all eyes on Rafas
Il faut que j'encaisse
Gros le temps presse
L'humain empeste
Laissez moi en paix
Wow Fuck la télé fuck les médias
Wow Faut taffer y'a rien d'immédiat
Wow La dalle digne d'un ténia
Wow Qu'est ce qu'il y a
Elle me manque la maison
Mon daron avait raison
Je vois même plus les jours passer ni changer les saisons
Pour moi 2016 c'était y'a 4 ans je crois que je perds la raison
Je crois que je perds la raison

Encore un ami laissé pour mort
C'est loin des yeux loin du cœur
Je travail mon mental et mon corps
Le temps passe et j'ai moins de peur
Après ces années je l'aime encore
Et ça m'attriste quand elle pleure
Je rêves de grandeurs quand je m'endort
Il me faut l'argent et le beurre
Encore un ami laissé pour mort
C'est loin des yeux loin du cœur
Je travail mon mental et mon corps
Le temps passe et j'ai moins de peur
Après ces années je l'aime encore
Et ça m'attriste quand elle pleure
Je rêves de grandeurs quand je m'endort
Il me faut l'argent et le beurre

Je parle plus pas parce que je t'aime plus mais j'ai juste rien a dire
Ça fait des mois que je l'ai pas vu comme si j'avais a fuir
A l'époque sur Left 4 Dead on shootait du zombie
J'ai du mal à garder le contact je m'en fou des on dit
C'est plus la New Wave c'est le ras de marée
Une carrière c'est dur à démarrer
Tsunami warning comme si j'étais Weezy
Tsunami warning comme si j'étais Weezy
Je cours après le succès c'est le jaguar et la gazelle
Il faut nos noms dans la gazette
Sans signer le pacte d'Azazel
Qu'est ce qu'il y a frérot parle à tes zincs
Bon marché je tise l'alcool de raisins
Numéro 1 je vais pas te faire un dessin
Je préfère être honnête avec toi que de me mentir à moi même
Je me suis levé déçus de moi ce matin j'ai compté mes erreurs toute l'aprem
Je préfère être honnête que de me mentir à moi même
J'ai compté toute l'aprem

Encore un ami laisser pour mort mort mort mort

Encore un ami laissé pour mort
C'est loin des yeux loin du cœur
Je travail mon mental et mon corps
Le temps passe et j'ai moins de peur
Après ces années je l'aime encore
Et ça m'attriste quand elle pleure
Je rêves de grandeurs quand je m'endort
Il me faut l'argent et le beurre
Encore un ami laissé pour mort
C'est loin des yeux loin du cœur
Je travail mon mental et mon corps
Le temps passe et j'ai moins de peur
Après ces années je l'aime encore
Et ça m'attriste quand elle pleure
Je rêves de grandeurs quand je m'endort
Il me faut l'argent et le beurre`,z2=`Je veux pas mourir sobre
Je veux pas mourir seul
Je veux pas mourir sobre
Je veux pas mourir jeune
Je veux pas mourir sobre
Je veux pas mourir seul
Je veux pas mourir sobre
Je veux pas mourir jeune

Je veux pas mourir jeune je veux pas mourir vieux
Et y'a que ma famille qui compte à mes yeux
On se retrouvera à jamais dans les cieux
Je m'améliore chaque jour je fais au mieux
Je veux pas mourir pauvre
Je veux pas mourir sobre
Je veux vivre des choses
Je veux pas de petite somme
Je renie mes fautes
Je ne suis qu'un homme
J'ai rempli mes textes de fautes
Pendant que je fais mes prod
Je veux pas mourir sobre donc je m'allume
Je veux pas toucher le fond je vise la lune
Je m'entraine j'aiguise ma lame et ma plume
Et je ne m'ouvre qu'avec de l'autotune
Je veux pas mourir sans elle
Pas réussir sans aide
Une prod un stylo une feuille et je m'enferme
J'esquiverais surement pas l'enfer
Donc mon paradis je dois le construire sur terre

Je veux pas mourir sobre
Je veux pas mourir seul
Je veux pas mourir sobre
Je veux pas mourir jeune
Je veux pas mourir sobre
Je veux pas mourir seul
Je veux pas mourir sobre
Je veux pas mourir jeune

Je veux mourir en paix
Sans souci ou tracas
Par la grande porte je veux rentrer
Avec grand bruit et fracas
Je reconnais ceux qui me soutiennent
Je reconnais les ingrats
J'attends pas que juste que les sous viennent
Il me faut tout l'or des incas
Je veux mourir comme les méchants dans les films
Tel Scarface jusqu'à la mort faut rester digne
J'écris entre les rimes
Je vois la lumière depuis le fond des abimes
Je veux mourir en dernier
Je n'accepterais pas de voir le chagrin sur le visage de mes proches
Ice ice lunettes Cartier
Je retournerais pas à la maison sans rien dans les proches
Je veux mourir sur scène il faut le succès
Sur mon cou faut l'aquafina pour ça faut déjà le mériter
Je fais des sons qui te font léviter
Je connais déjà la fin
Stemcorp on passera de vendre du rêve à de la réalité

De la réalité
On passera de vendre du rêve à de la réalité
De la réalité
Vendre de la réalité

Je veux pas mourir sobre
Je veux pas mourir seul
Je veux pas mourir sobre
Je veux pas mourir jeune
Je veux pas mourir sobre
Je veux pas mourir seul
Je veux pas mourir sobre
Je veux pas mourir jeune`,D2=`Stem objectif PDG
Élevé comme un homme et je porte du CDG
Direction la lune je m'envole de paris CDG
D&G Comme Des Garçon Simon Raf
Je m'implique si ça parle argent sinon R.A.F

J'attends de pouvoir dire ça y est
Avec la déception je suis marié
Depuis le temps je me suis fait de nouveaux alliés
Je fais mon cash je fume mon hash je recompte le papier
J'ai 5 balles pour vous je me garde la dernière du barillet
Je peux pactiser avec le diable dans tout les cas je vais en enfer
Des fois le morale est bas mais tu sais mon gars faut pas s'en faire
Stemcorp faut toute les richesses de quoi plonger la société en dystopie
Tout ce qu'il faut pour prendre la terre c'est un abonnement Distrokid
Un esprit sain dans un corps sain
Pain fromage j'ai encore faim
Dans une berline dans une murcielago
Lesgui lesgui let's go
J'entasse les briques je joue aux Legos
Stem bitch dans ma fiction
Dans 10 ans je paye l'addition
De l'argent j'ai l'addiction
Je travail mes rimes et ma diction
Je veux rester focus mais je m'étale
Comme la kichta du poignet au coude
Une lotus du papier du métal
Je pense pas demander Beaucoup
Je me suis mis en tête des gens qu'il faut que je régale
Je dois faire belek à tout ces vautours
Il m'a trahis ça m'a fait mal
Comme la chaine qui me pendra au cou
Et lui c'est mon sang c'est mon jumeau
Vie de merde c'est soit l'usine soit le bureau
Lui c'est mon zinc de sang
Parce qu'on a un lien de sang
Serais-je toujours la à 22 ans

Stem objectif PDG
Élevé comme un homme et je porte du CDG
Direction la lune je m'envole de paris CDG
D&G Comme Des Garçon Simon Raf
Je m'implique si ça parle argent sinon R.A.F`,L2=`STEMCORP la plus haute
STEMCORP la plus haute de toute les tours
Je m'arrêterais quand je deviendrais sourd
Faut les sous
Mon zincou je pense à en faire tout les jours
STEMCORP la plus haute
STEMCORP la plus haute de toute les tours
Je m'arrêterais quand je deviendrais sourd
Rien que ça cook
Stemusic le plus chaud de tous les fours

Tu fais que parler j'ai jamais vu quelqu'un d'aussi loquace
Mais tu fais rien tu laisses passer toutes les occases
Fume la loud fume la Butagaz
Tout allait bien jusqu'à ce que cette pute m'agace
J'ai mis trop fort les basses m'agressent
Je l'emmènerais voir l'Italie je l'emmènerais voir la Grèce
Je sors le son la claque retourne ta veste
J'ai des choses a dire donc je l'ouvre
J'attends mon festin comme l'alligator dans les douves
12 prod de foudroyer j'ai bientôt la nuke
Je raconte ma vie je me mets a nu
Avant plongeon je me mouille la nuque
Comme dirait Yeat il me faut un big body il me faut un tonka
A propos des chiffres comme Ivan Monka
Fume la frappe fume la Tsonga
Tu me respecte pas alors moi non plus
Tu respecte pas non zinc alors je te respecte pas non plus
Je crois que t'as pas compris
Des flows j'en ai la panoplie
Je sais qu'il ment il me raconte des calomnies
Une faim de loup je fais pas gaffe au calories

STEMCORP la plus haute
STEMCORP la plus haute de toute les tours
Je m'arrêterais quand je deviendrais sourd
Faut les sous
Mon zincou je pense à en faire tout les jours
STEMCORP la plus haute
STEMCORP la plus haute de toute les tours
Je m'arrêterais quand je deviendrais sourd
Rien que ça cook
Stemusic le plus chaud de tous les fours

Je compte mon cash je fais les sommes
Et sur la prod je fais la différence
Je me focus sur le jetpro j'ai le cœur en itinérance
J'ai fait des choix dans ma vie
J'ai fait des choix dans ma ive
J'ai cru en toi j'étais naïf
J'ai fait des choix j'étais ivre
Et je ne regrette rien
Il faut plus qu'un salaire de médecin
Je l'ai déjà dis mais il y a les autres et mes zincs
Dans la mine d'or je suis le filon
Je fume le pilon
Je déchire son nylon
Je bois le raki le lait du lion
Je fais les choses simplement je fais les choses au calme
Je dis les choses simplement j'ai le rasoir d'Ockam
Je monte difficilement comme Sisyphe
Comme si chaque son était décisif
Je me dis cette fois ci c'est la bonne this is it
Méritocratie j'y ai jamais cru
Le but c'est de faire du jamais vu
Je m'obstine je suis grave têtu
Boire et fumer tue
Mais je continue je préfère mourir jeune que de vivre tristement vieux
J'essaie de vivre sans être envieux


STEMCORP la plus haute
STEMCORP la plus haute de toute les tours
Je m'arrêterais quand je deviendrais sourd
Faut les sous
Mon zincou je pense à en faire tout les jours
STEMCORP la plus haute
STEMCORP la plus haute de toute les tours
Je m'arrêterais quand je deviendrais sourd
Rien que ça cook
Stemusic le plus chaud de tous les fours`,N2=`Il faut une gatti
Donc il me faut le permis
Donc il me faut un garage 12 places comme 21
Il faut être quelque un pas un nobody pas anyone
Il me faut le penthouse avec l'héliport comme dans Saints Row
Il faut que je puisse me dire nan là c'est trop
Comme Hamza faut le urus et faut la santé
Faut que je reste dans les mémoires que je puisse m'absenter
Il faut plus que ça
Que les finances soient plus que stables
Qu'il y est du pain sur la table
Qu'on vive comme dans une fable
Succès, réussir mes rêves que demander d'autre
Peut être une maison sur la côte
Avec terrasse pour trinquer a la notre
Que je vive avec ma gadji que tout aille bien
Que le frigo soit toujours plein
Que la chance se porte sur tout les miens
Il faut les charts les certifications
Ne plus devoir faire les choses avec précipitation
Il faut un sommeil pharaonique
Un écran plat Panasonic
Un contrat qui n'est pas diabolique

Il faut il faut il faut
Je pense donc je suis il faut donc j'aurais
Il faut il faut il faut
La carte de fidélité chez Laforêt
Il faut il faut il faut
Il faut un Glock car l'homme est mauvais
Il faut il faut il faut
Je pense donc je suis il faut donc j'aurais
Il faut Il faut Il faut Il faut Il faut Il faut Il faut
Il faut Il faut Il faut Il faut Il faut Il faut Il faut
Il faut il faut il faut
Je pense donc je suis il faut donc j'aurais
Il faut Il faut Il faut Il faut Il faut Il faut Il faut

La tristesse inhibe la colère
Faut la pluie avant que ne frappe la foudre
Faut une marque de luxe sur la polaire
Que jamais je ne mette mon nez dans la poudre
Il faut les drap en satin avec la couette
La kichta bien grasse avec la couenne
Il faut le pain comme Hjeunecrack et Mairo
Il faut plus de temps que n'affiche une Seiko
Faut surveiller le mental pas devenir psycho
Quitte a prendre du poids faut qu'on graille trop
Faut une empreinte avant que je ne quitte la terre
Il faut que je l'aime avant que je puisse la perdre
Faut des liens indénouables avant qu'on fasse la paire
Comme le prez de la KCORP faut être un jeune CEO
Je reste calme mais je peux m'énerver si il faut
Faut une money long comme Lil Uzi Vert
Pas de pacte avec Lucifer
Faut que je fasse les choses que j'arrête de me demander pourquoi
Il faut que je réalise que je n'aurais pas un dixième de tout ça

Il faut il faut il fautZ
Je pense donc je suis il faut donc j'aurais
La carte de fidélité chez Laforêt
Il faut il faut il faut
Il faut un Glock car l'homme est mauvais
Il faut il faut il faut
Je pense donc je suis il faut donc j'aurais
Il faut Il faut Il faut Il faut Il faut Il faut Il faut
Il faut Il faut Il faut Il faut Il faut Il faut Il faut
Il faut il faut il faut
Je pense donc je suis il faut donc j'aurais
Il faut Il faut Il faut Il faut Il faut Il faut Il faut`,k2=`Il faut des diamants
Il faut des diamants sous mes lèvres

Il me faut des diamants sous mes lèvres
Il me faut des diamants sous mes lèvres
Je prends mon temps c'est la tortue et le lièvre
Gros j'ai le démon
Gros j'ai le démon
Dans ma tête c'est la guerre ange et démon
Il en faut des années des années avant de témon
Il me faut des diamants sous mes lèvres
Il me faut des diamants sous mes lèvres
Je prends mon temps c'est la tortue et le lièvre
Gros j'ai le démon
Gros j'ai le démon
Dans ma tête c'est la guerre ange et démon
Il en faut des années des années avant de témon

En ce moment je suis pas dans mon assiette mais c'est la ive
En ce moment je suis pas au max mais ça arrive
Combien de fois j'ai hésité à regagner la rive
La vie c'est une grosse chienne
Fame en forme de gaussienne
To be or not to be
Tout ce que je sais c'est que je ne veux pas tomber dans l'oublie
Objectif sur les racks ils sont tout petits
Beaucoup chien de mon côté pourtant je n'ai pas fait 12 kills
Faut s'accrocher à ce que t'as avant que tout file
Quand est ce qu'on s'arrête
Quand nos chiffres passent de six à sept
Toute la team mange gucci pas de pique assiette
Y'en a qui rêvent d'être vétérinaire je rêve de faire du game ma petite salope
Ils pensent que j'avance dans le noir mais j'y vois clair comme si j'étais nyctalope
Riche ou pauvre on reste tous des hommes
Lévrier ou Bulldog on reste tous des ienchs
Je donne tout ce que j'ai y'a le travail qui m'assomme
Égoïste ça serait mentir de dire que je fais ça pour les miens

Il me faut des diamants sous mes lèvres
Il me faut des diamants sous mes lèvres
Je prends mon temps c'est la tortue et le lièvre
Gros j'ai le démon
Gros j'ai le démon
Dans ma tête c'est la guerre ange et démon
Il en faut des années des années avant de témon
Il me faut des diamants sous mes lèvres
Il me faut des diamants sous mes lèvres
Je prends mon temps c'est la tortue et le lièvre
Gros j'ai le démon
Gros j'ai le démon
Dans ma tête c'est la guerre ange et démon
Il en faut des années des années avant de témon

Faut des diamants
Faut des diamants
Faut des diamants sous mes lèvres
Faut des diamants sous mes lèvres`,B2=`Je fais attention aux détails le diable se cache dedans
A la prod j'arrache deux dents
Petit ingrat je mange ma soupe et jamais je crache dedans
Je me lève quand le soleil dort
Certifié par la SNEP il me faut les soleils d'or

Je voulais être un vrai petit garçon comme les autres
Je dois bien l'admettre j'ai du mal à reconnaitre mes fautes
Pour cette vie la bien-sur que je ferais ce qu'il faut
Je vesqui ce traitre bien-sur que je vesqui ce faux
Pinocchio je voulais être un vrai petit garçon
Pinocchio juste un vrai petit garçon
Un corps de bois mais j'ai le cœur en glaçon
Pinocchio un vrai petit garçon

Rien qui me parle je vois son nez qui s'allonge
Je voulais juste être un vrai petit garçon
3am sur fl comme Walter je cuisine en caleçon
Je lui ai fait confiance grave erreur mais j'ai retenu la leçon
Je la prend dans mes bras et je pleure
Bébé n'ai pas peur parce que moi j'ai peur
Sur la scène jette des billet je n'ai pas besoin que tu me jette des fleurs
Je repense pas au passé ça me donne des hauts les cœurs
Je serais jamais le plus gros poisson
Tant que je me noie dans la boisson
Je m'administre mon propre poison
Faim de loup faut les quiches a foison
Balenciaga sur la toison
Balenciaga sur la toison
la fierté dans le regard de ma mère
Des vrais frères une villa au bord de la mer
La plume à Baudelaire
Fuck un ennemi d'ennemi je ne traine qu'avec amis d'amis
Bientôt paris j'arrive
Une seule erreur et c'est le charivari

Je voulais être un vrai petit garçon comme les autres
Je dois bien l'admettre j'ai du mal à reconnaitre mes fautes
Pour cette vie la bien-sur que je ferais ce qu'il faut
Je vesqui ce traitre bien-sur que je vesqui ce faux
Pinocchio je voulais être un vrai petit garçon
Pinocchio juste un vrai petit garçon
Un corps de bois mais j'ai le cœur en glaçon
Pinocchio un vrai petit garçon

Comme les autres
Je dois bien l'admettre j'ai du mal à reconnaitre mes fautes
Pour cette vie la bien-sur que je ferais ce qu'il faut
Je vesqui ce traitre bien-sur que je vesqui ce faux`,U2=`Putain d'époque faut des putains de biceps
Des putains de triceps
Un putain de triplex
Mélanger le putain de pyrex
Douce mélodie quand je pianote sa chatte comme un Rhode
Je vois sa lingerie à travers sa robe
Il faut des statues de nous comme a Rhode
Encore un peu plus encore un peu
Sur la prod encore à deux
Complémentaire un corps à deux tête
Nique un peut être
Je sais ce que je peut être
Y'a ta bitch qui prie pour moi elle est à genoux à mes pieds
Parano j'écarte le store pour épier
Un schlass dans la poche j'ai la plume et l'épée
Je rap la BO de ma vie pas de face B
Au bout du chemin c'est fini autant tout donner
Je te laisse sur le bitume la gueule engoudronnée
A quoi bon bouffer Gucci avec des couverts en plastiques
Réduction de bruit j'ai pas à écouter vos cap
Elle m'entoure de ses bras j'entoure les liasses d'un élastique
Je la baise bien elle peu plus marcher je sais tout les héros ne portent pas de capes

Encore un peu plus encore un peu
Sur la prod encore à deux
Complémentaire un corps à deux tête
Nique un peut être

Là c'est le nouveau TH stem
Fuck se mettre sous THC
J'suis de l'époque des VHS
Et j'suis un Vrai V A C
Pas de VVS sur le bracelet
Pas de pacte avec le diable j'kick avec mon casque et
Je cap solo sur mon PC
J'en ai marre d'encaisser
Tout mes démons qui saturent les basses dans mes caissons
J'veux les colis V7 et la SACEM de mes sons
J'ai créé un nouvel élément j'me sens comme Luc Besson
Et j'en ai rien a foutre g
J'suis pas full jean
Faut que je brille jusqu'au Fidjis et je serai Gucci
Pour l'instant ça croule pas sous les coup de fil
Pour ter-mon la pyra ces bâtards ils prennent des coupes files
Lui c'est pas un vrai faut que tu guette ce qu'il ya sous les sourcils
J'assassine avec mes placements et j'ai déjà du sursis
H24 ça dig des prods donc on reste quer-blo sur le site
Back in the days sur MH et frelon c'était sûr que j'geek
Puis j'ai découvert l'art des rimes avec mon stylo Bic
13 piges mes yeux brillaient comme la flamme olympique
Au milieu de la classe et y'avait rien de romantique
Je passais vraiment pour un con quitte à être grave authentique
Au final je sais pas si j'ai pris le bon choix ou pas
Si j'arrête le son maleugeu yaura pas de come back
Toutes façon quand je t'appelle répondeur ya pas de call back
Là j'ai buté le diez le son est mort donc c'est un ghost track`,H2=`Je rêve d'avoir le monde dans la main
D'être le monde de demain
J'ai du mal à entendre mes frères crier à l'aide
Car mon ventre cri qu'il à faim
Je suis sonner par les cris
Sonné par le bruit
Ce petit serpent à voulu me faire croquer dans le fruit
Je rêve d'avoir le monde dans la main
D'être le monde de demain
J'ai du mal à entendre mes frères crier à l'aide
Car mon ventre cri qu'il à faim
Je suis sonner par les cris
Sonné par le bruit
Ce petit serpent à voulu me faire croquer dans le fruit

J'ai du mal à entendre mes frères crier à l'aide
J'imagine ma tête en grand sur un écran à LED
Ce petit serpent a voulu me faire croquer dans la pomme
Le monde à côté du taga dans la paume
Nouvelle saga nouveau tome
Je suis qu'un homme donc je renie mes fautes
Si t'es pas amicale
Le schlass finira dans tes amygdales
Sur ma propre vague amirale
Libérez Thug libérez la mygale
Libérez Thugger
Je fais la prod je rap et je gère le buffer
Succès je suis en route dans le Uber
C'est pas le travail qui paye mais la chance et le talent
Et le travail apporte le talent
Tu mise sur moi tu mise sur le bon étalon
J'avance l'estomac dans les talon
La ça régale y'a Koba qui est libre
et dans mon verre y'a cuba qui est libre
Pourquoi tu copies crois en toi suce ta propre bite
Suis ton propre rythme
Le monde est notre je l'ais vu dans le film avec Tony Montana
Il me faut la SACEM en indé et le buz à Hannah Montana

Je rêve d'avoir le monde dans la main
D'être le monde de demain
J'ai du mal à entendre mes frères crier à l'aide
Car mon ventre cri qu'il à faim
Je suis sonner par les cris
Sonné par le bruit
Ce petit serpent à voulu me faire croquer dans le fruit
Je rêve d'avoir le monde dans la main
D'être le monde de demain
J'ai du mal à entendre mes frères crier à l'aide
Car mon ventre cri qu'il à faim
Je suis sonner par les cris
Sonné par le bruit
Ce petit serpent à voulu me faire croquer dans le fruit

Du mal à comprendre les autres de la plaque je suis a côté
Sur le mur un tableau de oim avec une plaque a côté
Je peins sur la prod comme si je m'appelais Monet
Que dieux me bénisse que jamais je goute à la codé
Que dieux me bénisse
Des parasites
Et des paparazzis
De la maladie
Malheureusement je ne prévenir
Le mal à venir
Elle veut qu'on parle
Mais elle comprend pas
Je rajoute au compte un chiffre tracé au compas
Pour mon petit fils qui n'existera pas
Face à la grandeur de l'univers je me sens dépassé
Pour faire cette merde j'ai des montagnes à déplacer
Des records à casser
J'ai le yeux gonflés il faut un peut de glace sur mes lunettes
Ce qui m'arrive c'est lunaire objectif ne pas vire une vie désuète
Je parle a la lune et je dors au soleil
Je suis peut être pire que demain mais meilleur que la veille
Je changerais pas le monde mais le mood avec un blunt
Maman je l'aurais fait pas quand je serais ingénieur mais quand j'aurais mon Grünt

Je rêve d'avoir le monde dans la main
D'être le monde de demain
J'ai du mal à entendre mes frères crier à l'aide
Car mon ventre cri qu'il à faim
Je suis sonner par les cris
Sonné par le bruit
Ce petit serpent à voulu me faire croquer dans le fruit
Je rêve d'avoir le monde dans la main
D'être le monde de demain
J'ai du mal à entendre mes frères crier à l'aide
Car mon ventre cri qu'il à faim
Je suis sonner par les cris
Sonné par le bruit
Ce petit serpent à voulu me faire croquer dans le fruit`,G2=`Y'a mes zinc et les autres
D'ailleurs je fais pas confiance aux zincs des autres
Faut se différencier les un des autres
Encore un album jamais deux sans trois
Faut que tu comprennes qu'ils t'aiment y'aura jamais d'eux sans toi
Y'a mes zinc et les autres
D'ailleurs je fais pas confiance aux zincs des autres
Faut se différencier les un des autres
Y'a mes zinc et les autres (zinc zinc zinc)
Y'a mes zinc et les autres
Je fais pas confiance aux zincs des autres

Fils de je suis plus un tipeu
Du gâteau j'en veux plus qu'un petit peu
Je te regarde pas toi mais l'infini qu'il y a derrière
Je suis en 2024 depuis l'année dernière
Je suis parano je ferme les portes j'écoute le moindre bruit
C'est un faux je préfère rester loin de lui
Je m'apprête à servir dans le fourneau des sons j'en ai plein de cuits
La plage pour la vue et la piscine pour le bain de nuit
Tu me regarde baiser des prods c'est du voyeurisme
J'avise sur le plan quand je vois le risque
Y'a pas de cap y'a même pas un poil sur le caillou
Apex predator comme l'alligator dans les bayous
Je crève les yeux comme personne
Je suis l'élu comme Percy
Comme Mr. Anderson
Je veux remplir un Bercy
Si je veux être acclamé faut pas passer le temps a glaner
Rappeur de l'année mais les roses on fanées

Y'a mes zinc et les autres
D'ailleurs je fais pas confiance aux zincs des autres
Faut se différencier les un des autres
Encore un album jamais deux sans trois
Faut que tu comprennes qu'ils t'aiment y'aura jamais d'eux sans toi
Y'a mes zinc et les autres
D'ailleurs je fais pas confiance aux zincs des autres
Faut se différencier les un des autres
Y'a mes zinc et les autres (zinc zinc zinc)
Y'a mes zinc et les autres
Je fais pas confiance aux zincs des autres

Les gens deviennent vite envieux
Je ressors victorieux
Retourne faire le tapin dans le glory hole
Moi je me réserve un avenir glorieux
Je fume la frappe je fume la Federer
J'ai un publique à fédérer
Je vois des richesses quand je fais des rêves
Je fais cette merde c'est chaud comme au Guatemala
Je croyais qu'on était frère alors pourquoi t'es pas la
S/O jean j'espère qu'un jour il aura sa Passat
Décevoir ma mif tout mais pas ça
Je fais ce qu'il faut tu fais tout ce qu'ils font
Faut ice VVS ouais tout ce qui fond
J'ai des rêves de grandeur il me faut tout ce biffeton
J'ai tout lâché dans le siphon je suis bleu métal
Je t'aime un peu beaucoup passionnément j'ai compté les pétales
Je suis venu prendre le trophée la coupe et la médaille
Je m'ouvre pas je connais trop de salope
Je fais confiance qu'a ma meuf et celle dont mon œuf provient de ses trompes de Fallope

Y'a mes zinc et les autres
D'ailleurs je fais pas confiance aux zincs des autres
Faut se différencier les un des autres
Encore un album jamais deux sans trois
Faut que tu comprennes qu'ils t'aiment y'aura jamais d'eux sans toi
Y'a mes zinc et les autres
D'ailleurs je fais pas confiance aux zincs des autres
Faut se différencier les un des autres
Y'a mes zinc et les autres (zinc zinc zinc)
Y'a mes zinc et les autres
Je fais pas confiance aux zincs des autres`,Y2=`TH Stem c'est le diamant au fond de la mine
Et Les ops je les lamine
Faut la benz faut l'alpine
Je venu graille comme un porc et pas garder la ligne
Faut les billets de la teinte de la lean
Faut les billets violets
Je grimpe la montagne avec le piolet
Fallait être un pionnier
Maintenant je te ris au nez

Tout est carré comme le burb
Faut l'argent et la beuh dans le beurre
Avant c'était mon blud
Maintenant c'est juste un poignard dans le cœur
Wow
Je vois la lumière depuis le bas de la faille
Je pars à London Victoria
Wow
J'ai pris les devants pas la taille
TH Stem c'est un victory lap
Petit serpent dans le sable a voulu me faire succomber
J'ai toujours voulu des quiches depuis le jour ou j'ai su compter
Il m'a montré j'ai fait mieux
Je suis fait pour cette shit
Quand tu le fais regarde moi dans les yeux
Je suis né pour cette shit

TH Stem c'est le diamant au fond de la mine
Et Les ops je les lamine
Faut la benz faut l'alpine
Je venu graille comme un porc et pas garder la ligne
Faut les billets de la teinte de la lean
Faut les billets violets
Je grimpe la montagne avec le piolet
Fallait être un pionnier
Maintenant je te ris au nez

Dans l'ordi ça stack des Hits sur Hits
J'ai gardé quelques neurones dans le kit
On god
J'ai vu mon corps cryogénisé dans le pod
Vous êtes 10 dans votre équipe personne casse les codes
TH STEM le ying yang c'est la bonne méthode
Mais c'est pas pour autant qu'on a percé
Et mageule si t'as pas la persévérance pourquoi tu mets toute ton âme dans des versets
Yen beaucoup de gens qui dorment sur notre talent
D'autres qui dorment sur des viol dans les établissements
Belek à toi mageule à tout tes agissements
Car pour ce genre de choses j'suis pas compatissant
Avant je taffais de 8 à 16
Mais les patrons mageule ça m'as grave saoulé
Donner son temps pour de la thune c'est de la d
Avec le temps les ambitions s'écroulait
Anti-capitaliste j'ai la vitalité
Il m'as dit d'arrêter
Ma personnalité n'as pas donner naissance
A tout ces fils de timp qui gardent la balle au centre
Donc j'ai fais mon propre sentier
TH Stem cet année on fait tous les chantiers
L'argent je le bouge juste pour faire suer mes banquiers
Mon dû si je le récup je le prendrais qu'entier

TH Stem c'est le diamant au fond de la mine
Et Les ops je les lamine
Faut la benz faut l'alpine
Je venu graille comme un porc et pas garder la ligne
Faut les billets de la teinte de la lean
Faut les billets violets
Je grimpe la montagne avec le piolet
Fallait être un pionnier
Maintenant je te ris au nez`,F2=`Y'a rien à mettre dans le doggybag
Yeah yeah yeah yeah
Le prod repart dans le bodybag
Yeah yeah yeah yeah
La bitch elle a le booty big
Yeah yeah yeah yeah
Elle envoie des booty pics
Yeah yeah yeah yeah
Y'a rien à mettre dans le doggybag
Yeah yeah yeah yeah
Le prod repart dans le bodybag
Yeah yeah yeah yeah
La bitch elle a le booty big
Yeah yeah yeah yeah
Elle envoie des booty pics
Yeah yeah yeah yeah

STEM TH faut qu'on envoie encore plus de tracks
Ils se grattent les veines c'est la danse des cracks
On fait beaucoup de bars on empile des packs
Ya des pointeurs qui méritent des claques
Des violeurs qu'il faut laisser dans des flaques
De sang
Ou bien sous les roues de la 206
Qui débarque en pointe à 210
Nouvel artiste dans la dystopie
J'suis sur Ditto pas sur Distro Kid
J'te laisse collab ça dépends de ton ki
J'fais belek aux piques assiettes
J'ai trop la dalle comme le g d'A7
Géné d'anciens je connais les K7
Un open mic et je crame la scène
Je traverse la plaine comme un chevalier valeureux
J'sais que c'est la liberté qui me rendra bad heureux
Je crois pas que dieu ai décidé qu'il y ai qu'un heureux
Donc j'crame les calories
J'vesqui les obstacles les balles à la Keanu Reeve
J'ai trop ramé je sais pas j'arrive à quelle rive
Je craches ces flammes mais je sais pas c'est quelle ville
TH et STEM zinc on augmente les kelvins


Y'a rien à mettre dans le doggybag
Yeah yeah yeah yeah
Le prod repart dans le bodybag
Yeah yeah yeah yeah
La bitch elle a le booty big
Yeah yeah yeah yeah
Elle envoie des booty pics
Yeah yeah yeah yeah
Y'a rien à mettre dans le doggybag
Yeah yeah yeah yeah
Le prod repart dans le bodybag
Yeah yeah yeah yeah
La bitch elle a le booty big
Yeah yeah yeah yeah
Elle envoie des booty pics
Yeah yeah yeah yeah

Je regarde mon reflet dans la vitre du tram
Fuck le buzz on vit pas pour les cams
Je vais pas m'embrouiller pour une teil ou pour des grammes
De ce taudis faut que je décale
Je vie ma shit pendant que tu décalques
TH Stem nouvelle cargaison pour que tu te régales
J'enfume la pièce je me réveille sur Kralizec je suis dans un zion
Rien a sert de chialer 99 problèmes une teil comme solution
Je suis en déplacement elle envoie des snaps rouges
On est pas fait pour s'aimer fréro dégage bouge
Tu parle beaucoup j'attends encore des actions
Je fais des pompes des tractions
Toujours au dessus comme le numérateur dans la fraction
Je réprime ma haine je laisse parler mes passions
Je crois en l'équipe en la faction
TH Stem une mine d'or en phase d'extraction

Y'a rien à mettre dans le doggybag
Yeah yeah yeah yeah
Le prod repart dans le bodybag
Yeah yeah yeah yeah
La bitch elle a le booty big
Yeah yeah yeah yeah
Elle envoie des booty pics
Yeah yeah yeah yeah
Y'a rien à mettre dans le doggybag
Yeah yeah yeah yeah
Le prod repart dans le bodybag
Yeah yeah yeah yeah
La bitch elle a le booty big
Yeah yeah yeah yeah
Elle envoie des booty pics
Yeah yeah yeah yeah`,V2=`Et moi je peux pas tendre la main
Des fakes gros yen a tellement
J'men branle de faire des tals
"Mais TH tu vis dans quel monde ?"
Tu m'envoie des signes mais je réponds pas
Tu veux que je parle quelle langue
TH STEM c'est plus rap nous c'est un Rock Band
Va chercher le pote de ton pote là je crois bien qu'il ya quelque chose à faire
Que je regarde autour de moi je vois des flammes tout comme en enfer
ça fait des années que je vois ma destinée que je veux la lumière que les portes renferment
Je penses qu'à canner je penses qu'à canner jamais je penserais au long terme

Je suis passé devant
Je suis passé devant
Ma vie
Car j'suis resté devant les écrans
Assis
ça me rends acide
Pour me venger faut que je fasse un classique
Faut monter avec les basiques
Full Etnies j'ai pas de Asics
Et pète ton crâne si tu le veux
Je prends ni alcool ni beuh non
Je te le répète en deux langues
Follo el alcoolo
J'suis dans un train de vie
Où tous les jours c'est comme un jour férié
Ya le diable qui veut me faire des propositions
Mais le guichet est fermé
J'ai la vision dans mon appareil
Tu nous compares mais c'est pas pareil
Dans tout tes clips t'assumes pas tes peurs
T'as peur que tes potes ça les fassent marrer
A l'ancienne moi j'étais ingénieur maintenant faut que je fasse un p'tit truc en plus
Je m'en rappelle j'allais manger au CROUS et le soir j'grattais mes textes dans le bus

Et moi je peux pas tendre la main
Des fakes gros yen a tellement
J'men branle de faire des tals
"Mais TH tu vis dans quel monde ?"
Tu m'envoie des signes mais je réponds pas
Tu veux que je parle quelle langue
TH STEM c'est plus rap nous c'est un Rock Band
Va chercher le pote de ton pote là je crois bien qu'il ya quelque chose à faire
Que je regarde autour de moi je vois des flammes tout comme en enfer
ça fait des années que je vois ma destinée que je veux la lumière que les portes renferment
Je penses qu'à canner je penses qu'à canner jamais je penserais au long terme


Je consomme alcool et beuh
Ouais je mélange les deux
Tout les jour fuck les 22
J'ai bientôt fini mes 22
Combien de temps à vivre
Yeah on est des twin
Comme le yang et le yin
Y'a que des fakes on se croirait chez le faussaire
Toi d'une salle pute t'as un faux air
Je pense au papier quand j'ouvre les paupières
Faut bien plus que des VVS sur les molaires
Je suis dans le bus je m'imagine dans le Viano
Eux c'est des fakes des acteurs comme Cyrano
TH Stem tu cons tu tombe acro
J'en ai rien à foutre de la promo
TH Stem tu cons tu tombe acro
Je vais faire des tals donc j'en ai rien à foutre de la promo`,Q2=`Cours, bitch il faut que tu cours
Je suis comme STEM en haut de la courbe han
J'ai la dalle comme quand j'étais p'tit que je voulais tape les grand de la cours
Je voulais tape les grand de la cours
Maintenant j'ai banger dans le four
Leurs son j'ai fais le tour
J'sais que tous leurs récits c'est du faux
TH Stem on s'aime comme des twin brothers
On saccage la prod comme 2 avions dans les Twin Towers
Je sais que ce brother est un faux
Stem music c'est ce ça qui te faut
Je t'ai jamais vu mordre pourtant tu fais que montrer les crocs

Je fais le jeu du prédateur et de la proie
J'arrive en cheval de Troyes
Je les défonces juste par millier j'me sens comme Bush en 2003
Fuck les ricains moi je les aiment pas parce qu'ils manipulent bien trop de choses
Jordan faisait le grand écart et les politiques c'est bien trop de hoes
Je me sens comme Bush en 2k3 ou Gucci Mane en 2k6
Fuck les politiques pour eux on est que de la pisse
Je déteste les fils de pute et encore plus les vieux racistes
Je repasse le cromis à TH pour qu'il finisse ce classique

J'arrive en BRRRR j'arrive en Yeah yeah
Dans l'auditoire yavait que des sourds
Mais pourtant t'attends le payday
T'aurais jamais dû vesqui les cours
J'baise la pluparts de ces MC pourtant j'fais ça que de temps en temps
Arrête de parler dans le vent là faut que tu choisisses ton camp
Je fais pas confiance à la chance gros j'ai pris les devants
Dans toute les pièces je suis l'éléphant
Et sur la prod je suis dans mon élément
Th stem c'est Gon et Kirua
Y'a personne au dessus de moi
J'ai versé moins d'encre sur la feuille que d'alcool dans mon foie

TH STEM c'est la bonne connexion
2024 on a les bonnes projections
Faut qu'on graille plus en excédent
ça f*** la prod et ça mets pas de protection
On lui claque les seuf en doggy
On a un tour d'avance sorry not sorry
Sorry not sorry

Cours, bitch il faut que tu cours
Je suis comme STEM en haut de la courbe han
J'ai la dalle comme quand j'étais p'tit que je voulais tape les grand de la cours
Je voulais tape les grand de la cours
Maintenant j'ai banger dans le four
Leurs son j'ai fais le tour
J'sais que tous leurs récits c'est du faux
TH Stem on s'aime comme des twin brothers
On saccage la prod comme 2 avions dans les Twin Towers
Je sais que ce brother est un faux
Stem music c'est ce ça qui te faut
Je t'ai jamais vu mordre pourtant tu fais que montrer les crocs`,Z2=`Ya mes démons dans l'appart
C'est eux qui font mes backs
J'ai les mêmes traumas depuis ti-peu mageule c'est comme un impact
J'suis pas solo sur la track TH STEM les twins frère
Faut que tu te souvienne de ces blazes pour les gravés dans la pierre

Faut que je sécurise le périmètre même si y'a personne autour de moi
J'drop des tracks j'drop des bars dans le creux des bras ils ont de l'eczéma
Profite encore tant que les flows sont là
Dans le labo je me sens comme un roi
Toi je te vois comme un rat
Sur qui j'expérimente mes raps
Je fais que try hard gros ya pas d'hollyday
Full énergie non ya pas de mode veille
Nouvelle artiste de l'atlantique bay
26 bientôt je rejoins Kobain
26 bientôt je rejoins Fredo Santana
Tu peux préparer les apparats
J'en ai fais du chemin depuis 100 carats
On va ensemble comme les deux twix
Comme si on était deux twin
Faut rouler dans des Hotwheels
Avec mes anges dans l'appart je noie mes démons dans le verre
Je suis fonscar dans le canap je mesure même plus quand je serre

Ya mes démons dans l'appart
C'est eux qui font mes backs
J'ai les mêmes traumas depuis ti-peu mageule c'est comme un impact
J'suis pas solo sur la track TH STEM les twins frère
Faut que tu te souvienne de ces blazes pour les gravés dans la pierre

Twin activity
On monte jusqu'à l'infinity
T'es un traître c'est définitif
J'écris sous le ciel étoilé
Faut pas que je me voile la face
Dans le marbre le flow est taillé
J'essaie de faire ma place
Je gratte comme si la feuille avec de l'eczéma
Y'a que sur la track que je suis personnel
Y'a que sur la track que je suis chez moi
J'ai soufflé mes 21 bougies je doute déjà de mes poumons
Mais faut vivre donc je pop pop pop le bouchon`,P2=`Ces goofy sont des blagues ces goofy sont des quoi
J'ai voulu prendre le soleil je me suis brûlé les doigts

Avant de partir je n'ai pas pris d'affaire je suis venu remplir le bag
J'avais des choses à dire donc j'ai pris le mic pour vider le mag
J'n'aime pas ce type mais il me colle aux baskets comme un airtag
Ils n'ont pas capté le del ces goofy sont des blagues
Avant de partir je n'ai pas pris d'affaire je suis venu remplir le bag
J'avais des choses à dire donc j'ai pris le mic pour vider le mag
J'n'aime pas ce type mais il me colle aux baskets comme un airtag
Ils n'ont pas capté le del ces goofy sont des blagues

Je suis venu remplir le baguage
Je n'aime pas ta legueu
Je préfère la beugeu
Je préfère le taga
Je suis venu pour le braquage
J'écoute thugger
Fuck les cistera et les maga
J'aspire à changer le mode de vie
Ce con pense qu'on fuck avec lui je suis mort de rire
Quand je rentre dans la pièce c'est all eyes on me
Je vesqui l'alcoolisme et la folie
Stemcorp c'est members only
Je suis arrivé dans le game avant la mort du deuxième couplet
Je n'en n'ai même pas un mais je rêve déjà du deuxième coupé
Je suis pas venu me loupé
Pour la mélo je prendrais tes pleures et je les ferais looper
Il a jamais rien fait
Mais il fait que parler
C'est pas du rap d'assassin c'est du rap d'ingé son
Pourquoi je ne suis pas au sommet je me pose la question
Je téma le bilan de fin d'année
Quand est ce que je pourrai me pavaner
Je me dois de cravacher
Pour être sur le divan affalé

Avant de partir je n'ai pas pris d'affaire je suis venu remplir le bag
J'avais des choses à dire donc j'ai pris le mic pour vider le mag
J'n'aime pas ce type mais il me colle aux baskets comme un airtag
Ils n'ont pas capté le del ces goofy sont des blagues
Avant de partir je n'ai pas pris d'affaire je suis venu remplir le bag
J'avais des choses à dire donc j'ai pris le mic pour vider le mag
J'n'aime pas ce type mais il me colle aux baskets comme un airtag
Ils n'ont pas capté le del ces goofy sont des blagues`,I2=`Faut cette maille
Faut juste le temps qu'ils captent
C'était notre reuf avant qu'il cap
Faut cette maille
Faut juste le temps qu'ils captent
C'était notre reuf avant qu'il cap

C'était notre reuf avant qu'il cap cap cap cap cap
Faut que je rentre cette maille avant que je câble câble câble câble câble
On a l'avance faut le temps qu'ils captent captent captent captent captent
V'la de billets dans le sac
C'était notre reuf avant qu'il cap cap cap cap cap
Faut que je rentre cette maille avant que je câble câble câble câble câble
On a l'avance faut le temps qu'ils captent captent captent captent captent
Birkin pour le sac

A ce rythme la tu passeras pas l'hiver
Je crois ni en la paix ni en tes balivernes
L'enfer est assuré je pacte avec Lucifer
Être aussi chaud il a fallu s'y faire
La nuit m'appelle comme Kavinsky
Fonscar je vie un Kandinsky
Je suis chez oim mais je suis pas d'ici
Je fais des bénefs et des sacrifices
Dans cette merde y'a des sacrés fils de pute
Et cette maille c'est rien qu'un artifice de plus
Regarde moi je prévois déjà la retraite
De cette maille je me vois déjà me repaitre
Et de ces cendres je me vois déjà me renaitre
Je le ferais surement ou je le ferais peu être
Résine sur les doigts
Résille sur les bas
Résine sur les doigts
Résille sur les bas

C'était notre reuf avant qu'il cap cap cap cap cap
Faut que je rentre cette maille avant que je câble câble câble câble câble
On a l'avance faut le temps qu'ils captent captent captent captent captent
V'la de billets dans le sac
C'était notre reuf avant qu'il cap cap cap cap cap
Faut que je rentre cette maille avant que je câble câble câble câble câble
On a l'avance faut le temps qu'ils captent captent captent captent captent
Birkin pour le sac

Faut cette maille
Faut juste le temps qu'ils captent
C'était notre reuf avant qu'il cap
Faut cette maille
Faut juste le temps qu'ils captent
C'était notre reuf avant qu'il cap`,K2=`Baby je ne te ferais pas de mal sauf si tu le veux
Je voulais une bad bitch ou une good girl en un j'ai eu les deux
Baby je ne te ferais pas de mal sauf si tu le veux
Je voulais une bad bitch ou une good girl en un j'ai eu les deux
Fixé sur ses formes
En bas du dos
Do ré mi fa
Je la prend sur le sol
Je sais ce qu'elle aime
Ce qu'il lui faut
Faux semblant sous la
Couette elle devient folle
Fixé sur ses formes
En bas du dos
Do ré mi fa
Je la prend sur le sol
Je sais ce qu'elle aime
Ce qu'il lui faut
Faux semblant sous la
Couette elle devient folle

J'suis content quand j'reçois mon biff
Tu peux pas savoir tout ce que j'ai donné pour cet or
J'ai donné mon temps à des gens qui m'donnaient même pas l'heure
Tu peux parler parler j'écoute pas on a pas les mêmes valeurs
J'reconnais quand j'ai tort
J'peux pas aimer aimer j'sens mon cœur qui s'tord
J'peux pas l'aimer l'aimer l'aimer pour des bijoux
Qui brillent elle crie elle donne son corps
De toute façon pourquoi plaire, pourquoi faire
J'emmènerais personne avec moi à ma mort
Pas de sang pas d'oxygène, moi j'carbure à la haine
De moins en moins d'amis, plus en plus de fers
De plus en plus de succès, moins d'vrais frères
Baby sans toi j'suis pas tendre
Baby pour toi j'peux attendre
Baby sans amour on se portera mieux

Baby je ne te ferais pas de mal sauf si tu le veux
Je voulais une bad bitch ou une good girl en un j'ai eu les deux
Baby je ne te ferais pas de mal sauf si tu le veux
Je voulais une bad bitch ou une good girl en un j'ai eu les deux
Fixé sur ses formes
En bas du dos
Do ré mi fa
Je la prend sur le sol
Je sais ce qu'elle aime
Ce qu'il lui faut
Faux semblant sous la
Couette elle devient folle
Fixé sur ses formes
En bas du dos
Do ré mi fa
Je la prend sur le sol
Je sais ce qu'elle aime
Ce qu'il lui faut
Faux semblant sous la
Couette elle devient folle

Je fais pas que ça pour la monney yeah
J'ai poussé solo parmi les orties
Tout les soirs je me la pète à l'armagnac
Ça boit fort comme si c'était un hostie
J'écoute même plus les infos ni les on dit
Les racks et les skills j'ai déjà tout pris
On a les techniques ainsi que les outils
Ces Mc valent rien c'est des broutilles
Je vois des flammes comme si j'étais en enfer
Mais non c'est moi qui crache le feu tout les jours j'écris enfermé
Ya des ceme que je vais interner je sais que je peut pas alterner
Entre les flows et les cendres
Entre les faux et les membres
De parano je déborde et mes relations je vais devoir fermer
Je crois en mon étoile comme le shérif han
Je sais pas ce que je ferai mais je serais méritant
Dans le sous sol poser avec mes titans
Fume des gnax mon âme est lévitante
H24 sur la west side je me sentirai comme un cainri
Jamais de gold sur les dents je préfère laisser apparaître mes caries

Baby je ne te ferais pas de mal sauf si tu le veux
Je voulais une bad bitch ou une good girl en un j'ai eu les deux
Baby je ne te ferais pas de mal sauf si tu le veux
Je voulais une bad bitch ou une good girl en un j'ai eu les deux
Fixé sur ses formes
En bas du dos
Do ré mi fa
Je la prend sur le sol
Je sais ce qu'elle aime
Ce qu'il lui faut
Faux semblant sous la
Couette elle devient folle
Fixé sur ses formes
En bas du dos
Do ré mi fa
Je la prend sur le sol
Je sais ce qu'elle aime
Ce qu'il lui faut
Faux semblant sous la
Couette elle devient folle

Deux mains je la prends comme mon destin
Demain je verrais si on se rapproche ou si on reste loin`,X2=`Stem mes albums seront mes manifestos
L'avenir appartient à ceux qui se lèvent tôt
Y'en aura toujours un qui se lèvera plus tôt donc je dors sur mes deux oreilles
À la tête de l'organisation comme Jean Morel
J'aimerais pas être toi ta vie elle est Khene
Si c'est un fils de pute je ne respecte pas mon aîné
On s'entretue à petit feu
Quand je me tue ça me fait kiffer
La mala le bif
Je veux pas me salir les mains donc je vais te bifler
Quand je dis que je veux une arme je rigole pas
La vie c'est pas du cinéma
À tout ceux qui m'aident merci les gars
J'ai l'impression que c'est une sale merde parce que sinon il serait rien
Si jamais, si jamais, si jamais, RAH on sait très bien que tu ferais rien
Le renard est dans le poulailler, le loup dans la bergerie
Faut dans le dressing plus de tissu qu'une mercerie
Oui j'ai des problèmes mais on n'en parlera pas
Je veux pas que le moment le plus excitant de ma vie soit quand je vais à Castorama

Il me faut un tec-9 comme dans Elephant
Je suis braconnier si dans la pièce t'es l'éléphant
T'as du Louis, Fendi, tu n'es pas élégant
Je rentre dans ce bourbier avec la cagoule, les bottes et les gants
Il me faut un tec-9 comme dans Elephant
Je suis braconnier si dans la pièce t'es l'éléphant
T'as du Louis, Fendi, tu n'es pas élégant
Je rentre dans ce bourbier avec la cagoule, les bottes et les gants

Si Dieu existe ça fait longtemps qu'il est parti
Que fl soit loué
Mes œufs je les répartis
J'ai pas tout mis dans le même panier
Encore un soir où j'ai les pupilles qui se dilatent
Face à stem t'as les yeux qui s'écarquillent
Je suis pas encore mort c'est ce qu'on appelle un miracle
Le problème c'est ni la beuh ni le shit
Le prix Nobel de la paix faisait des frappes de drones sur les chiites
Plus besoin des diamants de Sierra Leone le sang est dans les sapes de Shein
Les camps de concentration sont aux USA et en Chine
Courbe l'échine
Ça fait froid dans le dos histoire sordide
Je suis zombifié j'ai le regard morbide
Faudra t'y faire
La plupart des chemins sont mortifères
S/O au reuf je suis fière d'être son petit frère
Sur la prod je me parle tout seul comme dans Shining
T'as dit quoi ? Sur la prod je me parle tout seul comme dans Shining
Rêve, réalité, cauchemar des fois je me perds
Je m'en fous de plaire à la masse d'être estampillé marque repère

Il me faut un tec-9 comme dans Elephant
Je suis braconnier si dans la pièce t'es l'éléphant
T'as du Louis, Fendi, tu n'es pas élégant
Je rentre dans ce bourbier avec la cagoule, les bottes et les gants
Il me faut un tec-9 comme dans Elephant
Je suis braconnier si dans la pièce t'es l'éléphant
T'as du Louis, Fendi, tu n'es pas élégant
Je rentre dans ce bourbier avec la cagoule, les bottes et les gants`,$2=`La vie de
La vie de rêve la vie de château
Les pêchés de la veille partent dans la chasse d'eau
La vie de
La vie de stem cette vie est un cadeau
La vie de stem la vie de rêve
Tu mérites le collier la laisse, toi t'es un cabot

De là où je suis toi t'es un nabot
Midas je fais de l'or avec mes manos
Tu n'as pas passé de temps dans mes sabots
Si tout se passe bien je lui passerai l'anneau
La misère est si belle mais tu ne l'aimes que quand elle est romancée
J'ai tellement de choses à dire je ne sais par où commencer
La balance ne penche pas du bon côté entre le vice et la vertu
Je descends la teille la vie n'a plus d'amertume
STEM
De la gloire je suis le sentier
Té-ma la taille des chantiers
J'aime pas les keufs les contrôleurs et les banquiers
La vie de rêve la vie de star
Les tals n'effaceront pas les scars
Même en bas du gouffre je garde espoir
Je save la mise
Comme dirait les ricain c'est la vie
Prince charmant je save la miss
Y'a plus de taga plus de tise c'est la crise

La vie de
La vie de rêve la vie de château
Les pêchés de la veille partent dans la chasse d'eau
La vie de
La vie de stem cette vie est un cadeau
La vie de stem la vie de rêve
Tu mérites le collier la laisse, toi t'es un cabot`,W2=`MTL MTL MTL MTL
MTL MTL MTL MTL

MTL MTL MTL MTL
Trap shit comme à ATL
Faut le papier long comme à CVS
Faut le respect et les VVS
MTL MTL MTL MTL
Jamais je rentre empty handed
Je veux un happy ending et que ces batards ils dead
MTL MTL MTL MTL
Trap shit comme à ATL
Faut le papier long comme à CVS
Faut le respect et les VVS
MTL MTL MTL MTL
Jamais je rentre empty handed
Je veux un happy ending et que ces batards ils dead

J'aime mes sangs j'aime mes brodies
La miss je lui enlève ses sap je lui enlève son body
Bitch c'est stem pas nobody
Je plane au-dessus d'eux dans l'apache
Je le calcule plus je trouve la page
Je suis tendu il me faut un massage
Avec la vue sur la plage
J'ai pas sorti l'album j'ai déjà prevu la suite je suis dans le futur
J'ai pas les gucci flip flop mais je l'ai baisé sur du futur
J'ai un rêve peut-être je me ferais aussi tuer par la CIA
Elle est loin l'époque où en classe ça faisait des papers planes comme MIA
J'ai une dalle digne de Kirby
On avançait ensemble maintenant c'est un derby
Je fais des pompes des burpees
Faut la maison hantée
Phantom Rolls Royce squelette Cartier
Le temps se fait désirer
Je guette avec attention chaque grain du sablier
Je suis dans le 456 je descends à Carlton
Faut que ça cartonne
Dormir au Ritz au Carlton
Je préfère pleurer dans la benz que dans le tromé
Quand il n'y aura plus personne il restera mes trophées

MTL MTL MTL MTL
Trap shit comme à ATL
Faut le papier long comme à CVS
Faut le respect et les VVS
MTL MTL MTL MTL
Jamais je rentre empty handed
Je veux un happy ending et que ces batards ils dead
MTL MTL MTL MTL
Trap shit comme à ATL
Faut le papier long comme à CVS
Faut le respect et les VVS
MTL MTL MTL MTL
Jamais je rentre empty handed
Je veux un happy ending et que ces batards ils dead

Faut tellement de VVS que je peux plus lire l'heure sur la Daytona
Je sais qu'on détonera
Je sais qu'on t'étonnera
J'ai des trucs qui me hantent j'ai mes propres méthodes de thérapie
Je suis venu retourner le game comme si j'étais therapy
Je rentre dans la pièce
Je rentre dans la pièce et tu paniques
Madame veut des talons
Elle veut des Manolo Blahnik
Je peux pas être parfait mme les VVS ont des défauts
Faut la fortune des Bezos
Dollars yen et peso
Je suis venu enfoncer la porte je suis bélier
J'ai ma team j'ai mes ailiers
Stem c'est le bon vin dans le cellier
So mon frère c'est mon mentor
Je pense au papier quand je m'endors
Si j'ouvre le disque dur c'est la boîte de Pandore
Ils en veulent ils en veulent ils veulent un encore
Ils en veulent ils en veulent ils veulent un encore
Il me faut un yacht comme le Noémi
On est pas forcément frère si on partage nos ennemis

MTL MTL MTL MTL
Trap shit comme à ATL
Faut le papier long comme à CVS
Faut le respect et les VVS
MTL MTL MTL MTL
Jamais je rentre empty handed
Je veux un happy ending et que ces batards ils dead
MTL MTL MTL MTL
Trap shit comme à ATL
Faut le papier long comme à CVS
Faut le respect et les VVS
MTL MTL MTL MTL
Jamais je rentre empty handed
Je veux un happy ending et que ces batards ils dead`,e_=`Dernier homme debout comme le capitaine Price
Faut la faut la maille
Faut de quoi ne plus jamais guetter le price
Reflet de sang sur le ice
Avant avant que je die
Je remercie Distro avant que je graille
Je plane au-dessus d'eux comme Nikolaï
Je marche comme un zombie j'ai bu trop de sky
J'ai cru c'était mon allié mais il m'a fait comme Shepherd
Dans le vaisseau comme Shepard
Je prends cette dope ça me rend che-per

Je suis perché dans l'aigle noir
J'ai fait du pera mon exutoire
Histoire de chèvre il était une fois
J'attends le décollage je cuis au soleil sur le tarmac
Je crois en le talent la chance n'est qu'une arnaque
J'essaie de faire place à la vertu mais des vieux démons me hantent
Je me sens comme Sisyphe toujours à remonter la pente
Faut péter la BNP pas la piggybank
Je suis l'inverse de Fifty je veux me faire many men

Gros j'ai la haine j'ai la rage j'ai la dalle j'ai la hargne
Faut les mili mili pour mes petits petits-fils que j'épargne
Ils écoutent du rap mais ils ne l'entendent pas
3am et je plains le voisin d'en bas
Il trahit les siens comme Makarov dans l'attentat
Jeune rappeur de Normandie
Je fume et je plane tout en haut dans le Normandy
Faut un Brabus une Bugatti ou une Bentley
Bref faut une caisse qui commence par B
Ils veulent me garder en cage mais j'ai la pince coupante pour le barbelé
Je suis perdu dans ma traversée du désert les vautours salivent
J'ai fait mon propre chemin je n'ai pas attendu que les planètes s'alignent
Je fais des prod je bois une Mactavish
J'escalade la montagne de glace comme Mactavish
Stem vendetta
Fuck un agent d'état
Je te vois petit comme un têtard
Stemcorp faut peser comme Meta
S/O mon frère qu'est-ce que je serais devenu sans lui
La go a les courbes de la 808
Ça fait 3 ans que je fais du rap à perte
Gros j'ai plus rien à perdre
Je me sors et je me mets tout seul dans la merde
Fuck
Objectif être une cash cow être un money man
Être un monument
Faut au moins la SACEM de Bolémvn
Sur le pas de la porte les pieds dans le sable
Je rêve de l'impensable
J'ai la foi gravée dans l'épine dorsale
Faire cette merde gros  j'adore ça
Faut mettre la famille dans la Bentley pas dans l'Opel Corsa
Spec op balle perforante pour le FN
Fuck un cistera balle dans la tête pour le FN
Faut que je ralentisse avant d'être un fein
Faut que j'accélère pour que la vie soit un film
Quand je m'allume tout disparaît
Mais y'a que cette meuf qui peut faire taire mes songes
J'y vais pas tête baissée je guette la profondeur avant que je plonge

Dernier homme debout comme le capitaine Price
Faut la faut la maille
Faut de quoi ne plus jamais guetter le price
Reflet de sang sur le ice
Avant avant que je die
Je remercie Distro avant que je graille
Je plane au-dessus d'eux comme Nikolaï
Je marche comme un zombie j'ai bu trop de sky
J'ai cru c'était mon allié mais il m'a fait comme Shepherd
Dans le vaisseau comme Shepard
Je prends cette dope ça me rend che-per`,t_=`Je kick sous la lune Moonlight Sonata
Oh je connais mes katas
J'ai fais couler son blush, oh, c'est la cata
Fume la kush, fume la patate
Je n'arrive pas à dormir, oh le passé me rattrape
Oh c'est une chienne de vie donc je l'ai mise à 4 pattes
Je kick sous la lune Moonlight Sonata
Oh je connais mes katas
J'ai fais couler son blush, oh, c'est la cata
Fume la kush, fume la patate
Je n'arrive pas à dormir, oh le passé me rattrape
Oh c'est une chienne de vie donc je l'ai mise à 4 pattes

Je suis venu tout daba
Je suis ni d'ici ni de là bas
Je suis venu remonter la barre
Plata plata plata
Et ce fake je l'ai cala
Money cash
Bouge ton boule comme Monica
Et ta bitch est fornicable
Et je suis sorry je suis encore fort minable
Encore une fois j'ai abusé
Elle mérite sa place dans un musée
Et je crois en mes rêves jeune stem n'est pas encore désabusé
Dans la soucoupe, comme Gagarine dans la fusée
Et la justice protège le banc des accusés
Oh j'en veux
De la money ça j'en veux
Des VVS ça j'en veux
Oh on fait ce qu'on peut
Le reste on en rêve
Money trees, money trees, je suis venu m'abreuver de cette sève

Je kick sous la lune Moonlight Sonata
J'ai fais couler son blush, oh, c'est la cata
Je n'arrive pas à dormir, oh le passé me rattrape
Oh c'est une chienne de vie donc je l'ai mise à 4 pattes

Je kick sous la lune Moonlight Sonata
Oh je connais mes katas
J'ai fais couler son blush, oh, c'est la cata
Fume la kush, fume la patate
Je n'arrive pas à dormir, oh le passé me rattrape
Oh c'est une chienne de vie donc je l'ai mise à 4 pattes
Je kick sous la lune Moonlight Sonata
Oh je connais mes katas
J'ai fais couler son blush, oh, c'est la cata
Fume la kush, fume la patate
Je n'arrive pas à dormir, oh le passé me rattrape
Oh c'est une chienne de vie donc je l'ai mise à 4 pattes`,n_=`Faut qu'on graille
Beaucoup de pain pour l'instant je n'ai que le quignon
Je tiens la prod par le chignon
Faut la maille
Ils pensent au SMIC ils sont mignons
Mais bitch faut les millions

Je vois mon avenir comme Néon
Je vois mon avenir comme Néon
Assis sur le trône comme Néron
Avec le fer comme Léon
Et je vais le faire comme Léo
Et je vais le faire comme Léo
Je glace le sang comme Zéro
J'esquive les balles comme Néo
Je vois mon avenir comme Néon
Je vois mon avenir comme Néon
Assis sur le trône comme Néron
Avec le fer comme Léon
Et je vais le faire comme Léo
Et je vais le faire comme Léo
Je glace le sang comme Zéro
J'esquive les balles comme Néo

Fuck le beef appelle moi Gandhi
J'ai glow up et j'ai grandi
Au mic comme chez Villeneuve y'a l'Incendie
Y'a les reuf qui s'étonnent
Lave la concu à l'acétone
Ça coule en moi comme Venom
Jeune faiseur de cash je me prénomme
Je cours après la fame mais mieux vaut courir que ramper
Faut v'la les Phantomes que le garage sois hanter
Je cours après le cash mais mieux vaut courir que ramper
Si je suis les mains vides mieux vaux mourir que rentrer

Je vois mon avenir comme Néon
Je vois mon avenir comme Néon
Assis sur le trône comme Néron
Avec le fer comme Léon
Et je vais le faire comme Léo
Et je vais le faire comme Léo
Je glace le sang comme Zéro
J'esquive les balles comme Néo
Je vois mon avenir comme Néon
Je vois mon avenir comme Néon
Assis sur le trône comme Néron
Avec le fer comme Léon
Et je vais le faire comme Léo
Et je vais le faire comme Léo
Je glace le sang comme Zéro
J'esquive les balles comme Néo

Comprends bien y'a pas de loi
Faut qu'on le fasse y'a pas le choix
Je la baise bien y'a pas de quoi
Sur le poignet y'a de l'aqua
Faut que je m'endorme dans la soie
Plusieurs flèches dans le carquois
Des bijoux sur la coiffe
Parole divine ma voix
Faut le top 5
Passer sur BFM ou bien FOX 5
Je suis dans le vréel fuck des faux seins
Je reviens plus fort tant que je pars pas en croisière sur le Styx
Et gros c'est fort là qu'est ce t'a mis dans le stick

Je vois mon avenir comme Néon
Je vois mon avenir comme Néon
Assis sur le trône comme Néron
Avec le fer comme Léon
Et je vais le faire comme Léo
Et je vais le faire comme Léo
Je glace le sang comme Zéro
J'esquive les balles comme Néo
Je vois mon avenir comme Néon
Je vois mon avenir comme Néon
Assis sur le trône comme Néron
Avec le fer comme Léon
Et je vais le faire comme Léo
Et je vais le faire comme Léo
Je glace le sang comme Zéro
J'esquive les balles comme Néo`,a_=`Faut du pain fils de pute il me faut du pain
Serpent essaie de passer pour humain
La seul personne qui n'est pas fier de moi c'est celle qui parle actuellement
Elle dis qu'elle t'aime mais fait gaffe la pute elle ment
Faut du pain fils de pute il me faut du pain
Serpent essaie de passer pour humain
La seul personne qui n'est pas fier de moi c'est celle qui parle actuellement
Elle dis qu'elle t'aime mais fait gaffe la pute elle ment

Encore une fois j'ai dis une promesse mais je n'ai pas fait l'action
Y'en a ils pensent trop que se faire des potes ses faire des fellations
Je fini le son je me sens comme dieu devant sa création
Fils de pute c'est la fin de la récréation
Tellement de bars c'est indécent
Je suis patient je sais que ça ne se fera pas en un décembre
La confiance ça ce gagne pas en un présent
La première fois j'ai posé un texte je crois j'avais bien 16 ans
Faut que je travail faut que j'articule
Je prend de la hauteur ils sont petits comme particule
Faut que je travail faut que je change mes habitudes
J'écris trop de textes ils ont des matricules
Libérez Gaza nique un méga sioniste
Si tu crois pas en moi c'est que t'es négationniste
On va te faire comme à la Moscowa je révise les angles d'attaque et la topologie
Gros ther je crois que je comprends l'astrologie

Faut du pain fils de pute il me faut du pain
Serpent essaie de passer pour humain
La seul personne qui n'est pas fier de moi c'est celle qui parle actuellement
Elle dis qu'elle t'aime mais fait gaffe la pute elle ment
Faut du pain fils de pute il me faut du pain
Serpent essaie de passer pour humain
La seul personne qui n'est pas fier de moi c'est celle qui parle actuellement
Elle dis qu'elle t'aime mais fait gaffe la pute elle ment

Je vais pas faire l'ancien je suis pas de l'époque de Project Pat
Mon futur je le vois bien le tient je le projette pas
Sur la prod séisme je suis pas responsable de ce qu'il commettra
C'est un gilet par balle pas une prière qui me protégera
L'argent t'achète tout sauf la loyauté
Je rajoute dans le cocktail une olive dénoyautée
Je frappe fort comme un sort de rage avec 10 pekkas
Que des gamins autour de moi comme un concert de Lujipeka
Merci Looperman pour les boucles
Il se croit original cargo bonnet Arc'teryx sur ses boucles
Dure de voir le vrai du faux ça va jusqu'au grammage du pull
Pour me faire bouger de la faudrait un attelage de bus
Je n'écoute pas tes balbutiements
C'est hallucinant
J'imagine ton cadavre dans une dalle de ciment
On va te faire comme à Austerlitz je révise les angles d'attaque et la topologie
Y'a que de moi même dont je peux faire l'apologie

Faut du pain fils de pute il me faut du pain
Serpent essaie de passer pour humain
La seul personne qui n'est pas fier de moi c'est celle qui parle actuellement
Elle dis qu'elle t'aime mais fait gaffe la pute elle ment
Faut du pain fils de pute il me faut du pain
Serpent essaie de passer pour humain
La seul personne qui n'est pas fier de moi c'est celle qui parle actuellement
Elle dis qu'elle t'aime mais fait gaffe la pute elle ment`,s_=`Crois moi on va pop fort, et ce même si tu voulais pas
Nos sons en enceinte on va brûler ta caisse comme TATP ou comme obus à phosphore
Maman voudrait qu'avec le temps je m'assagisse
Méfie toi d' l'eau qui dort j'reste calme quand la masse s'agite
J'frappe ton équipe j'ai le marteau de Thor et puis basta, masta
J'trouve que tu parle beaucoup pour quelqu'un qu'à que massa et shit
J'ai jamais fait dans le paraître crois moi
J'ai jamais fait semblant
Ces chiens veulent voir ma tête sur le bitume rêvent de me voir sanglant
Donc pour mes reufs faut que j'montre les dents

Fuck Genève bitch on les brûle
Phosphore blanc bitch on pop comme des bulles
Joue avec le feu mais le stress reste nul
Fuck le crack donnez la recette du gaz moutarde
On décolle tôt ou tard
Je vois pas je crois pas c'est pas sorcier
On a les même ambitions et ça bouge pas
On les fouette déjà en solo alors t'imagine pas à deux
Bitch tu sais que dans tout les cas l'avenir sera radieux
C'est pas en y allant mollo mollo que je passerais sur la deux
J'adresse mes prières à la famille nan je parle pas à dieu
Comme le napalm le drip colle à la peau
Stem objectif international comme le Macdo
On veut VVS prêt à lâcher beaucoup pour un anneau
CD faut écouler des camions et des paquebots
Pas tes affaires retire ton museau renard est rusé
Avec le Z dans le gaz discographie mérite un musée
Si j'ai la piscine de cash je me remet à la natation
Si je le fait c'est pour la passion
On s'en fout des frontières chez nous y'a pas de nation
Je vois clair dans ton jeu même avec ma vision de taupe
Je te le jure ça sera pour fraude si je fini en taule
Retiens un truc pour moi y'en a jamais de trop
On t'en met plein les yeux wow wow comme le flashball

Crois moi
Crois moi
Crois moi
Crois moi
Crois moi

Crois moi on va pop fort, et ce même si tu voulais pas
Nos sons en enceinte on va brûler ta caisse comme TATP ou comme obus à phosphore
Maman voudrait qu'avec le temps je m'assagisse
Méfie toi d' l'eau qui dort j'reste calme quand la masse s'agite
J'frappe ton équipe j'ai le marteau de Thor et puis basta, masta
J'trouve que tu parle beaucoup pour quelqu'un qu'à que massa et shit
J'ai jamais fait dans le paraître crois moi
J'ai jamais fait semblant
Ces chiens veulent voir ma tête sur le bitume rêvent de me voir sanglant
Donc pour mes reufs faut que j'montre les dents

Crois moi on va pop fort, et ce même si tu voulais pas
Fuck Genève bitch on les brule
Nos sons en enceinte on va brûler ta caisse comme TATP ou comme obus à phosphore`,i_="",l_=`J'ai les deux pieds dans les timb Les deux couilles dans un True Religion
J'ai les deux pieds dans les timb Les deux couilles dans un True Religion

J'ai les deux pieds dans les timb Les deux couilles dans un True Religion
J'ai les deux pieds dans les timb Les deux couilles dans un True Religion
Je suis pas venu faire bonne figure je suis venu faire ce million
J'suis venu faire ce million

Oh c'est nous la new wave
Je garde la tête froide sous la New Era
Je laisse des empreinte de géant sous mes bas
Je suis à la maison dans ses bras
On s'aimait pas, on s'aimait pas c'est pas si grave
Est ce qu'ils comprendront un jour ce qui m'anime
Est ce que j’arrêterais un jour ce qui m’annihile
Bourré dans la ville
Un peut de sang dans la bile
Un pied dans tout mais j'ai l'équilibre
Enchaine les prods gros je fais des killing
Plus rien dans la teil je suis dans mes feeling
Tout ça pour euro cash money, pour des shillings
S.T.E.M au sommet du building

J'ai les deux pieds dans les timb Les deux couilles dans un True Religion
J'ai les deux pieds dans les timb Les deux couilles dans un True Religion
Je suis pas venu faire bonne figure je suis venu faire ce million
J'suis venu faire ce million
J'ai les deux pieds dans les timb Les deux couilles dans un True Religion
J'ai les deux pieds dans les timb Les deux couilles dans un True Religion
Je suis pas venu faire bonne figure je suis venu faire ce million
J'suis venu faire ce million`,r_=`Je fais les mêmes erreurs comme Vaas
Monte dans le train avant qu'il se casse
Tout les regards se retournent vers nous quand on passe
Marque l'histoire avec un cro-mi un ordi et un casque
Pas de demi tour y'a pas d'impasse
Je fais les mêmes erreurs comme Vaas
Monte dans le train avant qu'il se casse
Tout les regards se retournent vers nous quand on passe
Marque l'histoire avec un cro-mi un ordi et un casque
Pas de demi tour y'a pas d'impasse

Je refais les mêmes erreurs comme Vaas
Les fleurs ont fanées dans le vase
Les deux pieds dans la boue
Les deux pieds dans la vase
Le bonheur dans un buvard
Je plane avec mes buzzard
On va remettre ça à plus tard
J'ai toute ma vie dans un SSD
Je suis dans le ciel je rêve de VVS sous LSD
C'est pas ma guerre je suis comme Rambo sous LMG
Euro dollars USD
Mon futur dans USB
Envole toi comme Icar chute de la même manière
Ça ne tient qu'a un file, ça ne tient qu'a une lanière
On se connait depuis la naissance
Tu me fais des manières
J'ai mis Stemcorp au milieu de la bannière
Est ce que t'as déjà pensé à ce qu'ils écriront sur ta pierre
Faut se mouiller dans le bain d'acide
J'ai mis ta photo sur la cible
Dans le studio whip le pyrex
Fume le cannabis sur du skrillex
J'ai découvert le feu avec un cro-mi pas un silex

Je fais les mêmes erreurs comme Vaas
Monte dans le train avant qu'il se casse
Tout les regards se retournent vers nous quand on passe
Marque l'histoire avec un cro-mi un ordi et un casque
Pas de demi tour y'a pas d'impasse
Je fais les mêmes erreurs comme Vaas
Monte dans le train avant qu'il se casse
Tout les regards se retournent vers nous quand on passe
Marque l'histoire avec un cro-mi un ordi et un casque
Pas de demi tour y'a pas d'impasse`,u_=`Faut que je me tire d'ici
Comme Mason de Vorkuta
Je vesqui les bourbiers, les coups bas
Il donne des leçons de vie mais j'écoute pas
I need to go
Huh
I need to go
Je vesqui les bourbiers, les coups bas
Il donne des leçons de vie mais j'écoute pas
I need to go
(faut que je me tire d'ici)
I need to go
Huh
I need to go
(faut que je me tire d'ici)
I need to go
Huh
I need to go
(faut que je me tire d'ici)
I need to go
Huh
I need to go
(faut que je me tire d'ici)
I need to go

Je veux pas dancer devant les labels comme Bobby Schmurda
I need to
No cap je jette la casquette en l'air comme Bobby Schmurda
I need to go
J'écoute pas tes conseils tu fais que parler
Bitch, je fais cette merde depuis des années, des années
Depuis que t'es pas né
Je traque la maille comme Dragovich, Kravchenko et Steiner
Je peux pas faire confiance à ces types c'est des acteurs
Je dois pas écouter mes détracteurs
Tout les VST viennent de RuTracker
Je la baise sur mes sons elle connait par coeur
Stemcorp ça se propage comme le Nsix
On fait tomber les murs comme sur Rsix
Je suis pas venu faire le singe sur nouvelle école ou Msix
I need to go
Huh
Plus rien ne va
Huh
Plus rien ne va les jeux sont fait
On est meilleur que toi tu peux laisser tomber

Faut que je me tire d'ici
Comme Mason de Vorkuta
Je vesqui les bourbiers, les coups bas
Il donne des leçons de vie mais j'écoute pas
I need to go
Huh
I need to go
Je vesqui les bourbiers, les coups bas
Il donne des leçons de vie mais j'écoute pas
I need to go
(faut que je me tire d'ici)
I need to go
Huh
I need to go
(faut que je me tire d'ici)
I need to go
Huh
I need to go
(faut que je me tire d'ici)
I need to go
Huh
I need to go
(faut que je me tire d'ici)
I need to go`;let Jo;function Zh(){return Jo||(Jo=o_()),Jo}async function o_(){const u=[],l=Object.assign({"../assets/music/album/ARCHANGE/songs/01_PREPA (feat. Timéon3X).flac":$b,"../assets/music/album/ARCHANGE/songs/02_SDA.flac":Wb,"../assets/music/album/ARCHANGE/songs/03_DB COOPER.flac":ey,"../assets/music/album/ARCHANGE/songs/04_R&D (feat. Teh Haar).flac":ty,"../assets/music/album/ARCHANGE/songs/05_CORNUCOPIA.flac":ny,"../assets/music/album/ARCHANGE/songs/06_MOUTON NOIR.flac":ay,"../assets/music/album/ARCHANGE/songs/07_ENERVE.flac":sy,"../assets/music/album/ARCHANGE/songs/08_OVER.flac":iy,"../assets/music/album/ARCHANGE/songs/09_BEHEMOTH.flac":ly,"../assets/music/album/ARCHANGE/songs/10_JEUNE STAR.flac":ry,"../assets/music/album/ARCHANGE/songs/11_VRAI FRERE.flac":uy,"../assets/music/album/ARCHANGE/songs/12_180.flac":oy,"../assets/music/album/SERAPHIN/songs/01_SERAPHIN.flac":cy,"../assets/music/album/SERAPHIN/songs/02_MONSTER.flac":fy,"../assets/music/album/SERAPHIN/songs/03_ZOMBIE.flac":dy,"../assets/music/album/SERAPHIN/songs/04_MAYBACH.flac":my,"../assets/music/album/SERAPHIN/songs/05_21.flac":py,"../assets/music/album/SERAPHIN/songs/06_TENET.flac":hy,"../assets/music/album/SERAPHIN/songs/07_CROQUEUSE DE DIAMANTS.flac":gy,"../assets/music/album/SERAPHIN/songs/08_APRES LA GUERRE.flac":vy,"../assets/music/album/SERAPHIN/songs/09_MONTE DANS LE TRAIN.flac":Ay,"../assets/music/album/SERAPHIN/songs/10_BABEL.flac":by,"../assets/music/album/SERAPHIN/songs/11_MEMENTO MORI.flac":yy,"../assets/music/album/SERAPHIN/songs/12_OUTRO.flac":_y,"../assets/music/album/STEMPCORP/songs/10_PENITENCE.flac":jy,"../assets/music/album/STEMPCORP/songs/11_LAISSE POUR MORT.flac":Sy,"../assets/music/album/STEMPCORP/songs/12_MOURIR SOBRE.flac":xy,"../assets/music/album/STEMPCORP/songs/1_DYSTOPIE.flac":Ey,"../assets/music/album/STEMPCORP/songs/2_STEMCORP.flac":Ty,"../assets/music/album/STEMPCORP/songs/3_IL FAUT.flac":qy,"../assets/music/album/STEMPCORP/songs/4_ANGE ET DEMON.flac":Cy,"../assets/music/album/STEMPCORP/songs/5_PINNOCHIO.flac":Jy,"../assets/music/album/STEMPCORP/songs/6_ARCTERYX.flac":wy,"../assets/music/album/STEMPCORP/songs/7_TOUT LES HEROS NE PORTENT PAS DE CAP (feat. Teh Haar).flac":Oy,"../assets/music/album/STEMPCORP/songs/8_LE MONDE DANS LA MAIN.flac":Ry,"../assets/music/album/STEMPCORP/songs/9_LES ZINCS DES AUTRES.flac":My,"../assets/music/ep/Twin Activity/songs/01_Victory lap.flac":zy,"../assets/music/ep/Twin Activity/songs/02_Bodybag.flac":Dy,"../assets/music/ep/Twin Activity/songs/03_Rock band.flac":Ly,"../assets/music/ep/Twin Activity/songs/04_Twin Tower.flac":Ny,"../assets/music/ep/Twin Activity/songs/05_Eczema.flac":ky,"../assets/music/single/BAG/songs/BAG.flac":By,"../assets/music/single/CAP/songs/CAP.flac":Uy,"../assets/music/single/Dieu me garde/songs/Dieu me garde.flac":Hy,"../assets/music/single/Dorémi/songs/Dorémi (feat. Timéon3x, Teh haar).flac":Gy,"../assets/music/single/ELEPHANT/songs/ELEPHANT.flac":Yy,"../assets/music/single/LA VIE DE CHATEAU/songs/LA VIE DE CHATEAU.flac":Fy,"../assets/music/single/MTL/songs/MTL.flac":Vy,"../assets/music/single/MW3/songs/ELEPHANT.flac":Qy,"../assets/music/single/Moonlight Sonata/songs/Moonlight Sonata.flac":Zy,"../assets/music/single/NEON/songs/NEON.flac":Py,"../assets/music/single/PAIN/songs/PAIN.flac":Iy,"../assets/music/single/Phosphore/songs/Phosphore (feat. Timéon3x).flac":Ky,"../assets/music/single/Rougir la banque/songs/Rougir la banque (feat. CELLL).flac":Xy,"../assets/music/single/True Religion/songs/True Religion.flac":$y,"../assets/music/single/Vaas/songs/Vaas.flac":Wy,"../assets/music/single/Vorkuta/songs/Vorkuta.flac":e1}),s=Object.assign({"../assets/music/album/ARCHANGE/cover/cover archange.jpg":t1,"../assets/music/album/SERAPHIN/cover/seraphin_cover_2_3K.jpg":n1,"../assets/music/album/STEMPCORP/cover/COver.jpg":a1,"../assets/music/album/STEMPCORP/cover/COver.png":s1,"../assets/music/ep/Twin Activity/cover/Twin Activity Cover 01.jpg":i1,"../assets/music/single/BAG/cover/BA_3K.jpg":l1,"../assets/music/single/CAP/cover/cover cap.jpg":r1,"../assets/music/single/Dieu me garde/cover/DMGCOVERFINALE.jpg":u1,"../assets/music/single/Dorémi/cover/timéon x stem2.jpg":o1,"../assets/music/single/ELEPHANT/cover/COVER_ELEPHANT_3k.jpg":c1,"../assets/music/single/LA VIE DE CHATEAU/cover/chateau.jpg":f1,"../assets/music/single/MTL/cover/MTL FLAG 3K.jpg":d1,"../assets/music/single/MW3/cover/MW3 3K.jpg":m1,"../assets/music/single/Moonlight Sonata/cover/moonlight sonata.jpg":p1,"../assets/music/single/NEON/cover/akira julien final.jpg":h1,"../assets/music/single/PAIN/cover/coverPain.jpg":g1,"../assets/music/single/Phosphore/cover/phosphore cover.jpg":v1,"../assets/music/single/Rougir la banque/cover/rougir la banque cover.jpg":A1,"../assets/music/single/True Religion/cover/True_religion_3k.jpg":b1,"../assets/music/single/Vaas/cover/cover.jpg":y1,"../assets/music/single/Vorkuta/cover/Vorkuta cover t.png":_1}),r=Object.assign({"../assets/music/album/ARCHANGE/metadata.json":S1,"../assets/music/album/SERAPHIN/metadata.json":E1,"../assets/music/album/STEMPCORP/metadata.json":q1,"../assets/music/ep/Twin Activity/metadata.json":J1,"../assets/music/single/BAG/metadata.json":O1,"../assets/music/single/CAP/metadata.json":M1,"../assets/music/single/Dieu me garde/metadata.json":D1,"../assets/music/single/Dorémi/metadata.json":N1,"../assets/music/single/ELEPHANT/metadata.json":B1,"../assets/music/single/LA VIE DE CHATEAU/metadata.json":H1,"../assets/music/single/MTL/metadata.json":Y1,"../assets/music/single/MW3/metadata.json":V1,"../assets/music/single/Moonlight Sonata/metadata.json":Z1,"../assets/music/single/NEON/metadata.json":I1,"../assets/music/single/PAIN/metadata.json":X1,"../assets/music/single/Phosphore/metadata.json":W1,"../assets/music/single/Rougir la banque/metadata.json":t2,"../assets/music/single/True Religion/metadata.json":a2,"../assets/music/single/Vaas/metadata.json":i2,"../assets/music/single/Vorkuta/metadata.json":r2}),c=Object.assign({"../assets/music/album/ARCHANGE/lyrics/01_PREPA (feat. Timéon3X).txt":u2,"../assets/music/album/ARCHANGE/lyrics/02_SDA.txt":o2,"../assets/music/album/ARCHANGE/lyrics/03_DB COOPER.txt":c2,"../assets/music/album/ARCHANGE/lyrics/04_R&D (feat. Teh Haar).txt":f2,"../assets/music/album/ARCHANGE/lyrics/05_CORNUCOPIA.txt":d2,"../assets/music/album/ARCHANGE/lyrics/06_MOUTON NOIR.txt":m2,"../assets/music/album/ARCHANGE/lyrics/07_ENERVE.txt":p2,"../assets/music/album/ARCHANGE/lyrics/08_OVER.txt":h2,"../assets/music/album/ARCHANGE/lyrics/09_BEHEMOTH.txt":g2,"../assets/music/album/ARCHANGE/lyrics/10_JEUNE STAR.txt":v2,"../assets/music/album/ARCHANGE/lyrics/11_VRAI FRERE.txt":A2,"../assets/music/album/ARCHANGE/lyrics/12_180.txt":b2,"../assets/music/album/SERAPHIN/lyrics/01_SERAPHIN.txt":y2,"../assets/music/album/SERAPHIN/lyrics/02_MONSTER.txt":_2,"../assets/music/album/SERAPHIN/lyrics/03_ZOMBIE.txt":j2,"../assets/music/album/SERAPHIN/lyrics/04_MAYBACH.txt":S2,"../assets/music/album/SERAPHIN/lyrics/05_21.txt":x2,"../assets/music/album/SERAPHIN/lyrics/06_TENET.txt":E2,"../assets/music/album/SERAPHIN/lyrics/07_CROQUEUSE DE DIAMANTS.txt":T2,"../assets/music/album/SERAPHIN/lyrics/08_APRES LA GUERRE.txt":q2,"../assets/music/album/SERAPHIN/lyrics/09_MONTE DANS LE TRAIN.txt":C2,"../assets/music/album/SERAPHIN/lyrics/10_BABEL.txt":J2,"../assets/music/album/SERAPHIN/lyrics/11_MEMENTO MORI.txt":w2,"../assets/music/album/SERAPHIN/lyrics/12_OUTRO.txt":O2,"../assets/music/album/STEMPCORP/lyrics/10_PENITENCE.txt":R2,"../assets/music/album/STEMPCORP/lyrics/11_LAISSE POUR MORT.txt":M2,"../assets/music/album/STEMPCORP/lyrics/12_MOURIR SOBRE.txt":z2,"../assets/music/album/STEMPCORP/lyrics/1_DYSTOPIE.txt":D2,"../assets/music/album/STEMPCORP/lyrics/2_STEMCORP.txt":L2,"../assets/music/album/STEMPCORP/lyrics/3_IL FAUT.txt":N2,"../assets/music/album/STEMPCORP/lyrics/4_ANGE ET DEMON.txt":k2,"../assets/music/album/STEMPCORP/lyrics/5_PINOCCHIO.txt":B2,"../assets/music/album/STEMPCORP/lyrics/7_TOUT LES HEROS NE PORTENT PAS DE CAP (feat. TEH HAAR).txt":U2,"../assets/music/album/STEMPCORP/lyrics/8_LE MONDE DANS LA MAIN.txt":H2,"../assets/music/album/STEMPCORP/lyrics/9_LES ZINCS DES AUTRES.txt":G2,"../assets/music/ep/Twin Activity/lyrics/01_Victory lap.txt":Y2,"../assets/music/ep/Twin Activity/lyrics/02_Bodybag.txt":F2,"../assets/music/ep/Twin Activity/lyrics/03_Rock band.txt":V2,"../assets/music/ep/Twin Activity/lyrics/04_Twin Tower.txt":Q2,"../assets/music/ep/Twin Activity/lyrics/05_Eczéma.txt":Z2,"../assets/music/single/BAG/lyrics/BAG.txt":P2,"../assets/music/single/CAP/lyrics/CAP.txt":I2,"../assets/music/single/Dorémi/lyrics/Dorémi.txt":K2,"../assets/music/single/ELEPHANT/lyrics/ELEPHANT.txt":X2,"../assets/music/single/LA VIE DE CHATEAU/lyrics/LA VIE DE CHATEAU.txt":$2,"../assets/music/single/MTL/lyrics/MTL.txt":W2,"../assets/music/single/MW3/lyrics/MW3.txt":e_,"../assets/music/single/Moonlight Sonata/lyrics/Moonlight Sonata.txt":t_,"../assets/music/single/NEON/lyrics/NEON.txt":n_,"../assets/music/single/PAIN/lyrics/PAIN.txt":a_,"../assets/music/single/Phosphore/lyrics/Phosphore (feat. Timéon3X).txt":s_,"../assets/music/single/Rougir la banque/lyrics/Rougir la banque (feat. CELLL).txt":i_,"../assets/music/single/True Religion/lyrics/True Religion.txt":l_,"../assets/music/single/Vaas/lyrics/Vaas.txt":r_,"../assets/music/single/Vorkuta/lyrics/Vorkuta.txt":u_}),f=new Map,d=new Map,m=new Map,h=new Map;for(const p in l){const v=p.split("/"),A=v[4],j=v.pop()?.replace(".flac","").trim()||"Unknown";if(!f.has(A)){f.set(A,new Map);const S=p.includes("/album/")?We.ALBUM:p.includes("/ep/")?We.EP:We.SINGLE;m.set(A,S)}const y=l[p],E=typeof y=="string"?y:y.default||"";f.get(A)?.set(j,E)}for(const p in s){const v=p.split("/")[4];if(!d.has(v)){const A=s[p];d.set(v,typeof A=="string"?A:A.default||"")}}for(const p in c){const v=p.split("/").pop()?.replace(".txt","")||p.split("/")[4];h.set(v,c[p])}for(const p of f.keys()){const v=f.get(p);if(v===void 0)return[];const A=d.get(p)||"",j=m.get(p)||We.SINGLE,y=[...v.entries()].sort(([w],[L])=>w.localeCompare(L)).map(([w,L])=>({name:w,lyrics:h.get(w),fileUrl:L})),E=Object.keys(r).find(w=>w.includes(`/${p}/`)),S=E?r[E]:{},J=S.default||S;u.push({title:p,coverUrl:A,tracks:y,type:j,platforms:J.platforms||{spotify:"",appleMusic:"",deezer:"",youtube:"",soundcloud:""},available:!0,releaseDate:J.releaseDate||"2000-01-01"})}return u.sort((p,v)=>new Date(v.releaseDate).getTime()-new Date(p.releaseDate).getTime()),u}function c_(u){return tn({attr:{viewBox:"0 0 496 512"},child:[{tag:"path",attr:{d:"M248 8C111.1 8 0 119.1 0 256s111.1 248 248 248 248-111.1 248-248S384.9 8 248 8zm100.7 364.9c-4.2 0-6.8-1.3-10.7-3.6-62.4-37.6-135-39.2-206.7-24.5-3.9 1-9 2.6-11.9 2.6-9.7 0-15.8-7.7-15.8-15.8 0-10.3 6.1-15.2 13.6-16.8 81.9-18.1 165.6-16.5 237 26.2 6.1 3.9 9.7 7.4 9.7 16.5s-7.1 15.4-15.2 15.4zm26.9-65.6c-5.2 0-8.7-2.3-12.3-4.2-62.5-37-155.7-51.9-238.6-29.4-4.8 1.3-7.4 2.6-11.9 2.6-10.7 0-19.4-8.7-19.4-19.4s5.2-17.8 15.5-20.7c27.8-7.8 56.2-13.6 97.8-13.6 64.9 0 127.6 16.1 177 45.5 8.1 4.8 11.3 11 11.3 19.7-.1 10.8-8.5 19.5-19.4 19.5zm31-76.2c-5.2 0-8.4-1.3-12.9-3.9-71.2-42.5-198.5-52.7-280.9-29.7-3.6 1-8.1 2.6-12.9 2.6-13.2 0-23.3-10.3-23.3-23.6 0-13.6 8.4-21.3 17.4-23.9 35.2-10.3 74.6-15.2 117.5-15.2 73 0 149.5 15.2 205.4 47.8 7.8 4.5 12.9 10.7 12.9 22.6 0 13.6-11 23.3-23.2 23.3z"},child:[]}]})(u)}function f_(u){return tn({attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M111.4 256.3l5.8 65-5.8 68.3c-.3 2.5-2.2 4.4-4.4 4.4s-4.2-1.9-4.2-4.4l-5.6-68.3 5.6-65c0-2.2 1.9-4.2 4.2-4.2 2.2 0 4.1 2 4.4 4.2zm21.4-45.6c-2.8 0-4.7 2.2-5 5l-5 105.6 5 68.3c.3 2.8 2.2 5 5 5 2.5 0 4.7-2.2 4.7-5l5.8-68.3-5.8-105.6c0-2.8-2.2-5-4.7-5zm25.5-24.1c-3.1 0-5.3 2.2-5.6 5.3l-4.4 130 4.4 67.8c.3 3.1 2.5 5.3 5.6 5.3 2.8 0 5.3-2.2 5.3-5.3l5.3-67.8-5.3-130c0-3.1-2.5-5.3-5.3-5.3zM7.2 283.2c-1.4 0-2.2 1.1-2.5 2.5L0 321.3l4.7 35c.3 1.4 1.1 2.5 2.5 2.5s2.2-1.1 2.5-2.5l5.6-35-5.6-35.6c-.3-1.4-1.1-2.5-2.5-2.5zm23.6-21.9c-1.4 0-2.5 1.1-2.5 2.5l-6.4 57.5 6.4 56.1c0 1.7 1.1 2.8 2.5 2.8s2.5-1.1 2.8-2.5l7.2-56.4-7.2-57.5c-.3-1.4-1.4-2.5-2.8-2.5zm25.3-11.4c-1.7 0-3.1 1.4-3.3 3.3L47 321.3l5.8 65.8c.3 1.7 1.7 3.1 3.3 3.1 1.7 0 3.1-1.4 3.1-3.1l6.9-65.8-6.9-68.1c0-1.9-1.4-3.3-3.1-3.3zm25.3-2.2c-1.9 0-3.6 1.4-3.6 3.6l-5.8 70 5.8 67.8c0 2.2 1.7 3.6 3.6 3.6s3.6-1.4 3.9-3.6l6.4-67.8-6.4-70c-.3-2.2-2-3.6-3.9-3.6zm241.4-110.9c-1.1-.8-2.8-1.4-4.2-1.4-2.2 0-4.2.8-5.6 1.9-1.9 1.7-3.1 4.2-3.3 6.7v.8l-3.3 176.7 1.7 32.5 1.7 31.7c.3 4.7 4.2 8.6 8.9 8.6s8.6-3.9 8.6-8.6l3.9-64.2-3.9-177.5c-.4-3-2-5.8-4.5-7.2zm-26.7 15.3c-1.4-.8-2.8-1.4-4.4-1.4s-3.1.6-4.4 1.4c-2.2 1.4-3.6 3.9-3.6 6.7l-.3 1.7-2.8 160.8s0 .3 3.1 65.6v.3c0 1.7.6 3.3 1.7 4.7 1.7 1.9 3.9 3.1 6.4 3.1 2.2 0 4.2-1.1 5.6-2.5 1.7-1.4 2.5-3.3 2.5-5.6l.3-6.7 3.1-58.6-3.3-162.8c-.3-2.8-1.7-5.3-3.9-6.7zm-111.4 22.5c-3.1 0-5.8 2.8-5.8 6.1l-4.4 140.6 4.4 67.2c.3 3.3 2.8 5.8 5.8 5.8 3.3 0 5.8-2.5 6.1-5.8l5-67.2-5-140.6c-.2-3.3-2.7-6.1-6.1-6.1zm376.7 62.8c-10.8 0-21.1 2.2-30.6 6.1-6.4-70.8-65.8-126.4-138.3-126.4-17.8 0-35 3.3-50.3 9.4-6.1 2.2-7.8 4.4-7.8 9.2v249.7c0 5 3.9 8.6 8.6 9.2h218.3c43.3 0 78.6-35 78.6-78.3.1-43.6-35.2-78.9-78.5-78.9zm-296.7-60.3c-4.2 0-7.5 3.3-7.8 7.8l-3.3 136.7 3.3 65.6c.3 4.2 3.6 7.5 7.8 7.5 4.2 0 7.5-3.3 7.5-7.5l3.9-65.6-3.9-136.7c-.3-4.5-3.3-7.8-7.5-7.8zm-53.6-7.8c-3.3 0-6.4 3.1-6.4 6.7l-3.9 145.3 3.9 66.9c.3 3.6 3.1 6.4 6.4 6.4 3.6 0 6.4-2.8 6.7-6.4l4.4-66.9-4.4-145.3c-.3-3.6-3.1-6.7-6.7-6.7zm26.7 3.4c-3.9 0-6.9 3.1-6.9 6.9L227 321.3l3.9 66.4c.3 3.9 3.1 6.9 6.9 6.9s6.9-3.1 6.9-6.9l4.2-66.4-4.2-141.7c0-3.9-3-6.9-6.9-6.9z"},child:[]}]})(u)}function d_(u){return tn({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M224,202.66A53.34,53.34,0,1,0,277.36,256,53.38,53.38,0,0,0,224,202.66Zm124.71-41a54,54,0,0,0-30.41-30.41c-21-8.29-71-6.43-94.3-6.43s-73.25-1.93-94.31,6.43a54,54,0,0,0-30.41,30.41c-8.28,21-6.43,71.05-6.43,94.33S91,329.26,99.32,350.33a54,54,0,0,0,30.41,30.41c21,8.29,71,6.43,94.31,6.43s73.24,1.93,94.3-6.43a54,54,0,0,0,30.41-30.41c8.35-21,6.43-71.05,6.43-94.33S357.1,182.74,348.75,161.67ZM224,338a82,82,0,1,1,82-82A81.9,81.9,0,0,1,224,338Zm85.38-148.3a19.14,19.14,0,1,1,19.13-19.14A19.1,19.1,0,0,1,309.42,189.74ZM400,32H48A48,48,0,0,0,0,80V432a48,48,0,0,0,48,48H400a48,48,0,0,0,48-48V80A48,48,0,0,0,400,32ZM382.88,322c-1.29,25.63-7.14,48.34-25.85,67s-41.4,24.63-67,25.85c-26.41,1.49-105.59,1.49-132,0-25.63-1.29-48.26-7.15-67-25.85s-24.63-41.42-25.85-67c-1.49-26.42-1.49-105.61,0-132,1.29-25.63,7.07-48.34,25.85-67s41.47-24.56,67-25.78c26.41-1.49,105.59-1.49,132,0,25.63,1.29,48.33,7.15,67,25.85s24.63,41.42,25.85,67.05C384.37,216.44,384.37,295.56,382.88,322Z"},child:[]}]})(u)}function m_(u){return tn({attr:{viewBox:"0 0 576 512"},child:[{tag:"path",attr:{d:"M451.46,244.71H576V172H451.46Zm0-173.89v72.67H576V70.82Zm0,275.06H576V273.2H451.46ZM0,447.09H124.54V374.42H0Zm150.47,0H275V374.42H150.47Zm150.52,0H425.53V374.42H301Zm150.47,0H576V374.42H451.46ZM301,345.88H425.53V273.2H301Zm-150.52,0H275V273.2H150.47Zm0-101.17H275V172H150.47Z"},child:[]}]})(u)}function p_(u){return tn({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M34.9 289.5l-22.2-22.2c-9.4-9.4-9.4-24.6 0-33.9L207 39c9.4-9.4 24.6-9.4 33.9 0l194.3 194.3c9.4 9.4 9.4 24.6 0 33.9L413 289.4c-9.5 9.5-25 9.3-34.3-.4L264 168.6V456c0 13.3-10.7 24-24 24h-32c-13.3 0-24-10.7-24-24V168.6L69.2 289.1c-9.3 9.8-24.8 10-34.3.4z"},child:[]}]})(u)}const h_=300;function g_(){const[u,l]=$.useState(!1),{t:s}=xt();return $.useEffect(()=>{const r=()=>{l(window.scrollY>h_)};return window.addEventListener("scroll",r,{passive:!0}),r(),()=>window.removeEventListener("scroll",r)},[]),u?te.jsx("button",{type:"button",className:"scroll-to-top","aria-label":s("scrollToTop.label"),onClick:()=>window.scrollTo({top:0,behavior:"smooth"}),children:te.jsx(p_,{"aria-hidden":"true"})}):null}function wp(){const[u,l]=$.useState([]);return $.useEffect(()=>{Zh().then(s=>l(s))},[]),te.jsxs(te.Fragment,{children:[te.jsx("div",{className:"songs-list",children:u.map(s=>te.jsx(Xb,{title:s.title,coverUrl:s.coverUrl,type:s.type},s.title))}),te.jsx(g_,{})]})}function v_(u){return tn({attr:{fill:"currentColor",viewBox:"0 0 16 16"},child:[{tag:"path",attr:{fillRule:"evenodd",d:"m10.995 0 .573.001q.241 0 .483.007c.35.01.705.03 1.051.093.352.063.68.166.999.329a3.36 3.36 0 0 1 1.47 1.468c.162.32.265.648.328 1 .063.347.084.7.093 1.051q.007.241.007.483l.001.573v5.99l-.001.573q0 .241-.008.483c-.01.35-.03.704-.092 1.05a3.5 3.5 0 0 1-.33 1 3.36 3.36 0 0 1-1.468 1.468 3.5 3.5 0 0 1-1 .33 7 7 0 0 1-1.05.092q-.241.007-.483.008l-.573.001h-5.99l-.573-.001q-.241 0-.483-.008a7 7 0 0 1-1.052-.092 3.6 3.6 0 0 1-.998-.33 3.36 3.36 0 0 1-1.47-1.468 3.6 3.6 0 0 1-.328-1 7 7 0 0 1-.093-1.05Q.002 11.81 0 11.568V5.005l.001-.573q0-.241.007-.483c.01-.35.03-.704.093-1.05a3.6 3.6 0 0 1 .329-1A3.36 3.36 0 0 1 1.9.431 3.5 3.5 0 0 1 2.896.1 7 7 0 0 1 3.95.008Q4.19.002 4.432 0h.573zm-.107 2.518-4.756.959H6.13a.66.66 0 0 0-.296.133.5.5 0 0 0-.16.31c-.004.027-.01.08-.01.16v5.952c0 .14-.012.275-.106.39-.095.115-.21.15-.347.177l-.31.063c-.393.08-.65.133-.881.223a1.4 1.4 0 0 0-.519.333 1.25 1.25 0 0 0-.332.995c.031.297.166.582.395.792.156.142.35.25.578.296.236.047.49.031.858-.043.196-.04.38-.102.555-.205a1.4 1.4 0 0 0 .438-.405 1.5 1.5 0 0 0 .233-.55c.042-.202.052-.386.052-.588V6.347c0-.276.08-.35.302-.404.024-.005 3.954-.797 4.138-.833.257-.049.378.025.378.294v3.524c0 .14-.001.28-.096.396-.094.115-.211.15-.348.178l-.31.062c-.393.08-.649.133-.88.223a1.4 1.4 0 0 0-.52.334 1.26 1.26 0 0 0-.34.994c.03.297.174.582.404.792a1.2 1.2 0 0 0 .577.294c.237.048.49.03.858-.044.197-.04.381-.098.556-.202a1.4 1.4 0 0 0 .438-.405q.173-.252.233-.549a2.7 2.7 0 0 0 .044-.589V2.865c0-.273-.143-.443-.4-.42-.04.003-.383.064-.424.073"},child:[]}]})(u)}function A_(u){return tn({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"path",attr:{d:"M12 0C5.376 0 0 5.376 0 12s5.376 12 12 12 12-5.376 12-12S18.624 0 12 0zm0 19.104c-3.924 0-7.104-3.18-7.104-7.104S8.076 4.896 12 4.896s7.104 3.18 7.104 7.104-3.18 7.104-7.104 7.104zm0-13.332c-3.432 0-6.228 2.796-6.228 6.228S8.568 18.228 12 18.228s6.228-2.796 6.228-6.228S15.432 5.772 12 5.772zM9.684 15.54V8.46L15.816 12l-6.132 3.54z"},child:[]}]})(u)}function No(u){return u.split("_").splice(1).join(" ")}function b_(u){return tn({attr:{viewBox:"0 0 1024 1024",fill:"currentColor",fillRule:"evenodd"},child:[{tag:"path",attr:{d:"M800 112.962C800 50.575 749.425 0 687.038 0H112.962C50.575 0 0 50.575 0 112.962v574.076C0 749.426 50.575 800 112.962 800h574.076C749.425 800 800 749.426 800 687.038zM662.759 348.916c-51.615.577-99.71-15.027-141.938-43.927v202.874c0 90.166-61.72 167.62-148.996 187.848-119.068 27.165-219.864-58.954-232.577-161.835-13.294-102.884 52.322-193.051 152.892-213.281 19.651-4.045 49.209-4.045 64.458-.577v108.661c-4.692-1.153-9.086-2.31-13.709-2.888-39.304-6.937-77.371 12.715-92.977 48.55-15.605 35.838-5.16 77.451 26.629 101.73 26.586 20.806 56.085 23.694 86.14 9.822 30.057-13.291 46.21-37.567 49.676-70.512.578-4.622.546-9.826.546-15.028V110.206c0-10.981.086-10.502 11.068-10.502h86.12c6.36 0 8.673.915 9.25 8.433 4.621 67.047 55.526 124.147 120.838 132.818 6.937 1.155 14.369 1.613 22.58 2.19z",transform:"translate(112 112)"},child:[]}]})(u)}function y_(u){return tn({attr:{viewBox:"0 0 1024 1024"},child:[{tag:"path",attr:{d:"M505.7 661a8 8 0 0 0 12.6 0l112-141.7c4.1-5.2.4-12.9-6.3-12.9h-74.1V168c0-4.4-3.6-8-8-8h-60c-4.4 0-8 3.6-8 8v338.3H400c-6.7 0-10.4 7.7-6.3 12.9l112 141.8zM878 626h-60c-4.4 0-8 3.6-8 8v154H214V634c0-4.4-3.6-8-8-8h-60c-4.4 0-8 3.6-8 8v198c0 17.7 14.3 32 32 32h684c17.7 0 32-14.3 32-32V634c0-4.4-3.6-8-8-8z"},child:[]}]})(u)}function Fl(u){throw new Error('Could not dynamically require "'+u+'". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.')}var wo={exports:{}};var Op;function __(){return Op||(Op=1,(function(u,l){(function(s){u.exports=s()})(function(){return(function s(r,c,f){function d(p,v){if(!c[p]){if(!r[p]){var A=typeof Fl=="function"&&Fl;if(!v&&A)return A(p,!0);if(m)return m(p,!0);var j=new Error("Cannot find module '"+p+"'");throw j.code="MODULE_NOT_FOUND",j}var y=c[p]={exports:{}};r[p][0].call(y.exports,function(E){var S=r[p][1][E];return d(S||E)},y,y.exports,s,r,c,f)}return c[p].exports}for(var m=typeof Fl=="function"&&Fl,h=0;h<f.length;h++)d(f[h]);return d})({1:[function(s,r,c){var f=s("./utils"),d=s("./support"),m="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";c.encode=function(h){for(var p,v,A,j,y,E,S,C=[],x=0,J=h.length,w=J,L=f.getTypeOf(h)!=="string";x<h.length;)w=J-x,A=L?(p=h[x++],v=x<J?h[x++]:0,x<J?h[x++]:0):(p=h.charCodeAt(x++),v=x<J?h.charCodeAt(x++):0,x<J?h.charCodeAt(x++):0),j=p>>2,y=(3&p)<<4|v>>4,E=1<w?(15&v)<<2|A>>6:64,S=2<w?63&A:64,C.push(m.charAt(j)+m.charAt(y)+m.charAt(E)+m.charAt(S));return C.join("")},c.decode=function(h){var p,v,A,j,y,E,S=0,C=0,x="data:";if(h.substr(0,x.length)===x)throw new Error("Invalid base64 input, it looks like a data url.");var J,w=3*(h=h.replace(/[^A-Za-z0-9+/=]/g,"")).length/4;if(h.charAt(h.length-1)===m.charAt(64)&&w--,h.charAt(h.length-2)===m.charAt(64)&&w--,w%1!=0)throw new Error("Invalid base64 input, bad content length.");for(J=d.uint8array?new Uint8Array(0|w):new Array(0|w);S<h.length;)p=m.indexOf(h.charAt(S++))<<2|(j=m.indexOf(h.charAt(S++)))>>4,v=(15&j)<<4|(y=m.indexOf(h.charAt(S++)))>>2,A=(3&y)<<6|(E=m.indexOf(h.charAt(S++))),J[C++]=p,y!==64&&(J[C++]=v),E!==64&&(J[C++]=A);return J}},{"./support":30,"./utils":32}],2:[function(s,r,c){var f=s("./external"),d=s("./stream/DataWorker"),m=s("./stream/Crc32Probe"),h=s("./stream/DataLengthProbe");function p(v,A,j,y,E){this.compressedSize=v,this.uncompressedSize=A,this.crc32=j,this.compression=y,this.compressedContent=E}p.prototype={getContentWorker:function(){var v=new d(f.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new h("data_length")),A=this;return v.on("end",function(){if(this.streamInfo.data_length!==A.uncompressedSize)throw new Error("Bug : uncompressed data size mismatch")}),v},getCompressedWorker:function(){return new d(f.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize",this.compressedSize).withStreamInfo("uncompressedSize",this.uncompressedSize).withStreamInfo("crc32",this.crc32).withStreamInfo("compression",this.compression)}},p.createWorkerFrom=function(v,A,j){return v.pipe(new m).pipe(new h("uncompressedSize")).pipe(A.compressWorker(j)).pipe(new h("compressedSize")).withStreamInfo("compression",A)},r.exports=p},{"./external":6,"./stream/Crc32Probe":25,"./stream/DataLengthProbe":26,"./stream/DataWorker":27}],3:[function(s,r,c){var f=s("./stream/GenericWorker");c.STORE={magic:"\0\0",compressWorker:function(){return new f("STORE compression")},uncompressWorker:function(){return new f("STORE decompression")}},c.DEFLATE=s("./flate")},{"./flate":7,"./stream/GenericWorker":28}],4:[function(s,r,c){var f=s("./utils"),d=(function(){for(var m,h=[],p=0;p<256;p++){m=p;for(var v=0;v<8;v++)m=1&m?3988292384^m>>>1:m>>>1;h[p]=m}return h})();r.exports=function(m,h){return m!==void 0&&m.length?f.getTypeOf(m)!=="string"?(function(p,v,A,j){var y=d,E=j+A;p^=-1;for(var S=j;S<E;S++)p=p>>>8^y[255&(p^v[S])];return-1^p})(0|h,m,m.length,0):(function(p,v,A,j){var y=d,E=j+A;p^=-1;for(var S=j;S<E;S++)p=p>>>8^y[255&(p^v.charCodeAt(S))];return-1^p})(0|h,m,m.length,0):0}},{"./utils":32}],5:[function(s,r,c){c.base64=!1,c.binary=!1,c.dir=!1,c.createFolders=!0,c.date=null,c.compression=null,c.compressionOptions=null,c.comment=null,c.unixPermissions=null,c.dosPermissions=null},{}],6:[function(s,r,c){var f=null;f=typeof Promise<"u"?Promise:s("lie"),r.exports={Promise:f}},{lie:37}],7:[function(s,r,c){var f=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Uint32Array<"u",d=s("pako"),m=s("./utils"),h=s("./stream/GenericWorker"),p=f?"uint8array":"array";function v(A,j){h.call(this,"FlateWorker/"+A),this._pako=null,this._pakoAction=A,this._pakoOptions=j,this.meta={}}c.magic="\b\0",m.inherits(v,h),v.prototype.processChunk=function(A){this.meta=A.meta,this._pako===null&&this._createPako(),this._pako.push(m.transformTo(p,A.data),!1)},v.prototype.flush=function(){h.prototype.flush.call(this),this._pako===null&&this._createPako(),this._pako.push([],!0)},v.prototype.cleanUp=function(){h.prototype.cleanUp.call(this),this._pako=null},v.prototype._createPako=function(){this._pako=new d[this._pakoAction]({raw:!0,level:this._pakoOptions.level||-1});var A=this;this._pako.onData=function(j){A.push({data:j,meta:A.meta})}},c.compressWorker=function(A){return new v("Deflate",A)},c.uncompressWorker=function(){return new v("Inflate",{})}},{"./stream/GenericWorker":28,"./utils":32,pako:38}],8:[function(s,r,c){function f(y,E){var S,C="";for(S=0;S<E;S++)C+=String.fromCharCode(255&y),y>>>=8;return C}function d(y,E,S,C,x,J){var w,L,N=y.file,I=y.compression,B=J!==p.utf8encode,le=m.transformTo("string",J(N.name)),F=m.transformTo("string",p.utf8encode(N.name)),ce=N.comment,Ae=m.transformTo("string",J(ce)),z=m.transformTo("string",p.utf8encode(ce)),K=F.length!==N.name.length,_=z.length!==ce.length,ie="",Y="",G="",me=N.dir,ae=N.date,be={crc32:0,compressedSize:0,uncompressedSize:0};E&&!S||(be.crc32=y.crc32,be.compressedSize=y.compressedSize,be.uncompressedSize=y.uncompressedSize);var q=0;E&&(q|=8),B||!K&&!_||(q|=2048);var R=0,ne=0;me&&(R|=16),x==="UNIX"?(ne=798,R|=(function(re,ye){var Ee=re;return re||(Ee=ye?16893:33204),(65535&Ee)<<16})(N.unixPermissions,me)):(ne=20,R|=(function(re){return 63&(re||0)})(N.dosPermissions)),w=ae.getUTCHours(),w<<=6,w|=ae.getUTCMinutes(),w<<=5,w|=ae.getUTCSeconds()/2,L=ae.getUTCFullYear()-1980,L<<=4,L|=ae.getUTCMonth()+1,L<<=5,L|=ae.getUTCDate(),K&&(Y=f(1,1)+f(v(le),4)+F,ie+="up"+f(Y.length,2)+Y),_&&(G=f(1,1)+f(v(Ae),4)+z,ie+="uc"+f(G.length,2)+G);var ee="";return ee+=`
\0`,ee+=f(q,2),ee+=I.magic,ee+=f(w,2),ee+=f(L,2),ee+=f(be.crc32,4),ee+=f(be.compressedSize,4),ee+=f(be.uncompressedSize,4),ee+=f(le.length,2),ee+=f(ie.length,2),{fileRecord:A.LOCAL_FILE_HEADER+ee+le+ie,dirRecord:A.CENTRAL_FILE_HEADER+f(ne,2)+ee+f(Ae.length,2)+"\0\0\0\0"+f(R,4)+f(C,4)+le+ie+Ae}}var m=s("../utils"),h=s("../stream/GenericWorker"),p=s("../utf8"),v=s("../crc32"),A=s("../signature");function j(y,E,S,C){h.call(this,"ZipFileWorker"),this.bytesWritten=0,this.zipComment=E,this.zipPlatform=S,this.encodeFileName=C,this.streamFiles=y,this.accumulate=!1,this.contentBuffer=[],this.dirRecords=[],this.currentSourceOffset=0,this.entriesCount=0,this.currentFile=null,this._sources=[]}m.inherits(j,h),j.prototype.push=function(y){var E=y.meta.percent||0,S=this.entriesCount,C=this._sources.length;this.accumulate?this.contentBuffer.push(y):(this.bytesWritten+=y.data.length,h.prototype.push.call(this,{data:y.data,meta:{currentFile:this.currentFile,percent:S?(E+100*(S-C-1))/S:100}}))},j.prototype.openedSource=function(y){this.currentSourceOffset=this.bytesWritten,this.currentFile=y.file.name;var E=this.streamFiles&&!y.file.dir;if(E){var S=d(y,E,!1,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);this.push({data:S.fileRecord,meta:{percent:0}})}else this.accumulate=!0},j.prototype.closedSource=function(y){this.accumulate=!1;var E=this.streamFiles&&!y.file.dir,S=d(y,E,!0,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);if(this.dirRecords.push(S.dirRecord),E)this.push({data:(function(C){return A.DATA_DESCRIPTOR+f(C.crc32,4)+f(C.compressedSize,4)+f(C.uncompressedSize,4)})(y),meta:{percent:100}});else for(this.push({data:S.fileRecord,meta:{percent:0}});this.contentBuffer.length;)this.push(this.contentBuffer.shift());this.currentFile=null},j.prototype.flush=function(){for(var y=this.bytesWritten,E=0;E<this.dirRecords.length;E++)this.push({data:this.dirRecords[E],meta:{percent:100}});var S=this.bytesWritten-y,C=(function(x,J,w,L,N){var I=m.transformTo("string",N(L));return A.CENTRAL_DIRECTORY_END+"\0\0\0\0"+f(x,2)+f(x,2)+f(J,4)+f(w,4)+f(I.length,2)+I})(this.dirRecords.length,S,y,this.zipComment,this.encodeFileName);this.push({data:C,meta:{percent:100}})},j.prototype.prepareNextSource=function(){this.previous=this._sources.shift(),this.openedSource(this.previous.streamInfo),this.isPaused?this.previous.pause():this.previous.resume()},j.prototype.registerPrevious=function(y){this._sources.push(y);var E=this;return y.on("data",function(S){E.processChunk(S)}),y.on("end",function(){E.closedSource(E.previous.streamInfo),E._sources.length?E.prepareNextSource():E.end()}),y.on("error",function(S){E.error(S)}),this},j.prototype.resume=function(){return!!h.prototype.resume.call(this)&&(!this.previous&&this._sources.length?(this.prepareNextSource(),!0):this.previous||this._sources.length||this.generatedError?void 0:(this.end(),!0))},j.prototype.error=function(y){var E=this._sources;if(!h.prototype.error.call(this,y))return!1;for(var S=0;S<E.length;S++)try{E[S].error(y)}catch{}return!0},j.prototype.lock=function(){h.prototype.lock.call(this);for(var y=this._sources,E=0;E<y.length;E++)y[E].lock()},r.exports=j},{"../crc32":4,"../signature":23,"../stream/GenericWorker":28,"../utf8":31,"../utils":32}],9:[function(s,r,c){var f=s("../compressions"),d=s("./ZipFileWorker");c.generateWorker=function(m,h,p){var v=new d(h.streamFiles,p,h.platform,h.encodeFileName),A=0;try{m.forEach(function(j,y){A++;var E=(function(J,w){var L=J||w,N=f[L];if(!N)throw new Error(L+" is not a valid compression method !");return N})(y.options.compression,h.compression),S=y.options.compressionOptions||h.compressionOptions||{},C=y.dir,x=y.date;y._compressWorker(E,S).withStreamInfo("file",{name:j,dir:C,date:x,comment:y.comment||"",unixPermissions:y.unixPermissions,dosPermissions:y.dosPermissions}).pipe(v)}),v.entriesCount=A}catch(j){v.error(j)}return v}},{"../compressions":3,"./ZipFileWorker":8}],10:[function(s,r,c){function f(){if(!(this instanceof f))return new f;if(arguments.length)throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");this.files=Object.create(null),this.comment=null,this.root="",this.clone=function(){var d=new f;for(var m in this)typeof this[m]!="function"&&(d[m]=this[m]);return d}}(f.prototype=s("./object")).loadAsync=s("./load"),f.support=s("./support"),f.defaults=s("./defaults"),f.version="3.10.2",f.loadAsync=function(d,m){return new f().loadAsync(d,m)},f.external=s("./external"),r.exports=f},{"./defaults":5,"./external":6,"./load":11,"./object":15,"./support":30}],11:[function(s,r,c){var f=s("./utils"),d=s("./external"),m=s("./utf8"),h=s("./zipEntries"),p=s("./stream/Crc32Probe"),v=s("./nodejsUtils");function A(j){return new d.Promise(function(y,E){var S=j.decompressed.getContentWorker().pipe(new p);S.on("error",function(C){E(C)}).on("end",function(){S.streamInfo.crc32!==j.decompressed.crc32?E(new Error("Corrupted zip : CRC32 mismatch")):y()}).resume()})}r.exports=function(j,y){var E=this;return y=f.extend(y||{},{base64:!1,checkCRC32:!1,optimizedBinaryString:!1,createFolders:!1,decodeFileName:m.utf8decode}),v.isNode&&v.isStream(j)?d.Promise.reject(new Error("JSZip can't accept a stream when loading a zip file.")):f.prepareContent("the loaded zip file",j,!0,y.optimizedBinaryString,y.base64).then(function(S){var C=new h(y);return C.load(S),C}).then(function(S){var C=[d.Promise.resolve(S)],x=S.files;if(y.checkCRC32)for(var J=0;J<x.length;J++)C.push(A(x[J]));return d.Promise.all(C)}).then(function(S){for(var C=S.shift(),x=C.files,J=0;J<x.length;J++){var w=x[J],L=w.fileNameStr,N=f.resolve(w.fileNameStr);E.file(N,w.decompressed,{binary:!0,optimizedBinaryString:!0,date:w.date,dir:w.dir,comment:w.fileCommentStr.length?w.fileCommentStr:null,unixPermissions:w.unixPermissions,dosPermissions:w.dosPermissions,createFolders:y.createFolders}),w.dir||(E.file(N).unsafeOriginalName=L)}return C.zipComment.length&&(E.comment=C.zipComment),E})}},{"./external":6,"./nodejsUtils":14,"./stream/Crc32Probe":25,"./utf8":31,"./utils":32,"./zipEntries":33}],12:[function(s,r,c){var f=s("../utils"),d=s("../stream/GenericWorker");function m(h,p){d.call(this,"Nodejs stream input adapter for "+h),this._upstreamEnded=!1,this._bindStream(p)}f.inherits(m,d),m.prototype._bindStream=function(h){var p=this;(this._stream=h).pause(),h.on("data",function(v){p.push({data:v,meta:{percent:0}})}).on("error",function(v){p.isPaused?this.generatedError=v:p.error(v)}).on("end",function(){p.isPaused?p._upstreamEnded=!0:p.end()})},m.prototype.pause=function(){return!!d.prototype.pause.call(this)&&(this._stream.pause(),!0)},m.prototype.resume=function(){return!!d.prototype.resume.call(this)&&(this._upstreamEnded?this.end():this._stream.resume(),!0)},r.exports=m},{"../stream/GenericWorker":28,"../utils":32}],13:[function(s,r,c){var f=s("readable-stream").Readable;function d(m,h,p){f.call(this,h),this._helper=m;var v=this;m.on("data",function(A,j){v.push(A)||v._helper.pause(),p&&p(j)}).on("error",function(A){v.emit("error",A)}).on("end",function(){v.push(null)})}s("../utils").inherits(d,f),d.prototype._read=function(){this._helper.resume()},r.exports=d},{"../utils":32,"readable-stream":16}],14:[function(s,r,c){r.exports={isNode:typeof Buffer<"u",newBufferFrom:function(f,d){if(Buffer.from&&Buffer.from!==Uint8Array.from)return Buffer.from(f,d);if(typeof f=="number")throw new Error('The "data" argument must not be a number');return new Buffer(f,d)},allocBuffer:function(f){if(Buffer.alloc)return Buffer.alloc(f);var d=new Buffer(f);return d.fill(0),d},isBuffer:function(f){return Buffer.isBuffer(f)},isStream:function(f){return f&&typeof f.on=="function"&&typeof f.pause=="function"&&typeof f.resume=="function"}}},{}],15:[function(s,r,c){function f(N,I,B){var le,F=m.getTypeOf(I),ce=m.extend(B||{},v);ce.date=ce.date||new Date,ce.compression!==null&&(ce.compression=ce.compression.toUpperCase()),typeof ce.unixPermissions=="string"&&(ce.unixPermissions=parseInt(ce.unixPermissions,8)),ce.unixPermissions&&16384&ce.unixPermissions&&(ce.dir=!0),ce.dosPermissions&&16&ce.dosPermissions&&(ce.dir=!0),ce.dir&&(N=x(N)),ce.createFolders&&(le=C(N))&&J.call(this,le,!0);var Ae=F==="string"&&ce.binary===!1&&ce.base64===!1;B&&B.binary!==void 0||(ce.binary=!Ae),(I instanceof A&&I.uncompressedSize===0||ce.dir||!I||I.length===0)&&(ce.base64=!1,ce.binary=!0,I="",ce.compression="STORE",F="string");var z=null;z=I instanceof A||I instanceof h?I:E.isNode&&E.isStream(I)?new S(N,I):m.prepareContent(N,I,ce.binary,ce.optimizedBinaryString,ce.base64);var K=new j(N,z,ce);this.files[N]=K}var d=s("./utf8"),m=s("./utils"),h=s("./stream/GenericWorker"),p=s("./stream/StreamHelper"),v=s("./defaults"),A=s("./compressedObject"),j=s("./zipObject"),y=s("./generate"),E=s("./nodejsUtils"),S=s("./nodejs/NodejsStreamInputAdapter"),C=function(N){N.slice(-1)==="/"&&(N=N.substring(0,N.length-1));var I=N.lastIndexOf("/");return 0<I?N.substring(0,I):""},x=function(N){return N.slice(-1)!=="/"&&(N+="/"),N},J=function(N,I){return I=I!==void 0?I:v.createFolders,N=x(N),this.files[N]||f.call(this,N,null,{dir:!0,createFolders:I}),this.files[N]};function w(N){return Object.prototype.toString.call(N)==="[object RegExp]"}var L={load:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},forEach:function(N){var I,B,le;for(I in this.files)le=this.files[I],(B=I.slice(this.root.length,I.length))&&I.slice(0,this.root.length)===this.root&&N(B,le)},filter:function(N){var I=[];return this.forEach(function(B,le){N(B,le)&&I.push(le)}),I},file:function(N,I,B){if(arguments.length!==1)return N=this.root+N,f.call(this,N,I,B),this;if(w(N)){var le=N;return this.filter(function(ce,Ae){return!Ae.dir&&le.test(ce)})}var F=this.files[this.root+N];return F&&!F.dir?F:null},folder:function(N){if(!N)return this;if(w(N))return this.filter(function(F,ce){return ce.dir&&N.test(F)});var I=this.root+N,B=J.call(this,I),le=this.clone();return le.root=B.name,le},remove:function(N){N=this.root+N;var I=this.files[N];if(I||(N.slice(-1)!=="/"&&(N+="/"),I=this.files[N]),I&&!I.dir)delete this.files[N];else for(var B=this.filter(function(F,ce){return ce.name.slice(0,N.length)===N}),le=0;le<B.length;le++)delete this.files[B[le].name];return this},generate:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},generateInternalStream:function(N){var I,B={};try{if((B=m.extend(N||{},{streamFiles:!1,compression:"STORE",compressionOptions:null,type:"",platform:"DOS",comment:null,mimeType:"application/zip",encodeFileName:d.utf8encode})).type=B.type.toLowerCase(),B.compression=B.compression.toUpperCase(),B.type==="binarystring"&&(B.type="string"),!B.type)throw new Error("No output type specified.");m.checkSupport(B.type),B.platform!=="darwin"&&B.platform!=="freebsd"&&B.platform!=="linux"&&B.platform!=="sunos"||(B.platform="UNIX"),B.platform==="win32"&&(B.platform="DOS");var le=B.comment||this.comment||"";I=y.generateWorker(this,B,le)}catch(F){(I=new h("error")).error(F)}return new p(I,B.type||"string",B.mimeType)},generateAsync:function(N,I){return this.generateInternalStream(N).accumulate(I)},generateNodeStream:function(N,I){return(N=N||{}).type||(N.type="nodebuffer"),this.generateInternalStream(N).toNodejsStream(I)}};r.exports=L},{"./compressedObject":2,"./defaults":5,"./generate":9,"./nodejs/NodejsStreamInputAdapter":12,"./nodejsUtils":14,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31,"./utils":32,"./zipObject":35}],16:[function(s,r,c){r.exports=s("stream")},{stream:void 0}],17:[function(s,r,c){var f=s("./DataReader");function d(m){f.call(this,m);for(var h=0;h<this.data.length;h++)m[h]=255&m[h]}s("../utils").inherits(d,f),d.prototype.byteAt=function(m){return this.data[this.zero+m]},d.prototype.lastIndexOfSignature=function(m){for(var h=m.charCodeAt(0),p=m.charCodeAt(1),v=m.charCodeAt(2),A=m.charCodeAt(3),j=this.length-4;0<=j;--j)if(this.data[j]===h&&this.data[j+1]===p&&this.data[j+2]===v&&this.data[j+3]===A)return j-this.zero;return-1},d.prototype.readAndCheckSignature=function(m){var h=m.charCodeAt(0),p=m.charCodeAt(1),v=m.charCodeAt(2),A=m.charCodeAt(3),j=this.readData(4);return h===j[0]&&p===j[1]&&v===j[2]&&A===j[3]},d.prototype.readData=function(m){if(this.checkOffset(m),m===0)return[];var h=this.data.slice(this.zero+this.index,this.zero+this.index+m);return this.index+=m,h},r.exports=d},{"../utils":32,"./DataReader":18}],18:[function(s,r,c){var f=s("../utils");function d(m){this.data=m,this.length=m.length,this.index=0,this.zero=0}d.prototype={checkOffset:function(m){this.checkIndex(this.index+m)},checkIndex:function(m){if(this.length<this.zero+m||m<0)throw new Error("End of data reached (data length = "+this.length+", asked index = "+m+"). Corrupted zip ?")},setIndex:function(m){this.checkIndex(m),this.index=m},skip:function(m){this.setIndex(this.index+m)},byteAt:function(){},readInt:function(m){var h,p=0;for(this.checkOffset(m),h=this.index+m-1;h>=this.index;h--)p=(p<<8)+this.byteAt(h);return this.index+=m,p},readString:function(m){return f.transformTo("string",this.readData(m))},readData:function(){},lastIndexOfSignature:function(){},readAndCheckSignature:function(){},readDate:function(){var m=this.readInt(4);return new Date(Date.UTC(1980+(m>>25&127),(m>>21&15)-1,m>>16&31,m>>11&31,m>>5&63,(31&m)<<1))}},r.exports=d},{"../utils":32}],19:[function(s,r,c){var f=s("./Uint8ArrayReader");function d(m){f.call(this,m)}s("../utils").inherits(d,f),d.prototype.readData=function(m){this.checkOffset(m);var h=this.data.slice(this.zero+this.index,this.zero+this.index+m);return this.index+=m,h},r.exports=d},{"../utils":32,"./Uint8ArrayReader":21}],20:[function(s,r,c){var f=s("./DataReader");function d(m){f.call(this,m)}s("../utils").inherits(d,f),d.prototype.byteAt=function(m){return this.data.charCodeAt(this.zero+m)},d.prototype.lastIndexOfSignature=function(m){return this.data.lastIndexOf(m)-this.zero},d.prototype.readAndCheckSignature=function(m){return m===this.readData(4)},d.prototype.readData=function(m){this.checkOffset(m);var h=this.data.slice(this.zero+this.index,this.zero+this.index+m);return this.index+=m,h},r.exports=d},{"../utils":32,"./DataReader":18}],21:[function(s,r,c){var f=s("./ArrayReader");function d(m){f.call(this,m)}s("../utils").inherits(d,f),d.prototype.readData=function(m){if(this.checkOffset(m),m===0)return new Uint8Array(0);var h=this.data.subarray(this.zero+this.index,this.zero+this.index+m);return this.index+=m,h},r.exports=d},{"../utils":32,"./ArrayReader":17}],22:[function(s,r,c){var f=s("../utils"),d=s("../support"),m=s("./ArrayReader"),h=s("./StringReader"),p=s("./NodeBufferReader"),v=s("./Uint8ArrayReader");r.exports=function(A){var j=f.getTypeOf(A);return f.checkSupport(j),j!=="string"||d.uint8array?j==="nodebuffer"?new p(A):d.uint8array?new v(f.transformTo("uint8array",A)):new m(f.transformTo("array",A)):new h(A)}},{"../support":30,"../utils":32,"./ArrayReader":17,"./NodeBufferReader":19,"./StringReader":20,"./Uint8ArrayReader":21}],23:[function(s,r,c){c.LOCAL_FILE_HEADER="PK",c.CENTRAL_FILE_HEADER="PK",c.CENTRAL_DIRECTORY_END="PK",c.ZIP64_CENTRAL_DIRECTORY_LOCATOR="PK\x07",c.ZIP64_CENTRAL_DIRECTORY_END="PK",c.DATA_DESCRIPTOR="PK\x07\b"},{}],24:[function(s,r,c){var f=s("./GenericWorker"),d=s("../utils");function m(h){f.call(this,"ConvertWorker to "+h),this.destType=h}d.inherits(m,f),m.prototype.processChunk=function(h){this.push({data:d.transformTo(this.destType,h.data),meta:h.meta})},r.exports=m},{"../utils":32,"./GenericWorker":28}],25:[function(s,r,c){var f=s("./GenericWorker"),d=s("../crc32");function m(){f.call(this,"Crc32Probe"),this.withStreamInfo("crc32",0)}s("../utils").inherits(m,f),m.prototype.processChunk=function(h){this.streamInfo.crc32=d(h.data,this.streamInfo.crc32||0),this.push(h)},r.exports=m},{"../crc32":4,"../utils":32,"./GenericWorker":28}],26:[function(s,r,c){var f=s("../utils"),d=s("./GenericWorker");function m(h){d.call(this,"DataLengthProbe for "+h),this.propName=h,this.withStreamInfo(h,0)}f.inherits(m,d),m.prototype.processChunk=function(h){if(h){var p=this.streamInfo[this.propName]||0;this.streamInfo[this.propName]=p+h.data.length}d.prototype.processChunk.call(this,h)},r.exports=m},{"../utils":32,"./GenericWorker":28}],27:[function(s,r,c){var f=s("../utils"),d=s("./GenericWorker");function m(h){d.call(this,"DataWorker");var p=this;this.dataIsReady=!1,this.index=0,this.max=0,this.data=null,this.type="",this._tickScheduled=!1,h.then(function(v){p.dataIsReady=!0,p.data=v,p.max=v&&v.length||0,p.type=f.getTypeOf(v),p.isPaused||p._tickAndRepeat()},function(v){p.error(v)})}f.inherits(m,d),m.prototype.cleanUp=function(){d.prototype.cleanUp.call(this),this.data=null},m.prototype.resume=function(){return!!d.prototype.resume.call(this)&&(!this._tickScheduled&&this.dataIsReady&&(this._tickScheduled=!0,f.delay(this._tickAndRepeat,[],this)),!0)},m.prototype._tickAndRepeat=function(){this._tickScheduled=!1,this.isPaused||this.isFinished||(this._tick(),this.isFinished||(f.delay(this._tickAndRepeat,[],this),this._tickScheduled=!0))},m.prototype._tick=function(){if(this.isPaused||this.isFinished)return!1;var h=null,p=Math.min(this.max,this.index+16384);if(this.index>=this.max)return this.end();switch(this.type){case"string":h=this.data.substring(this.index,p);break;case"uint8array":h=this.data.subarray(this.index,p);break;case"array":case"nodebuffer":h=this.data.slice(this.index,p)}return this.index=p,this.push({data:h,meta:{percent:this.max?this.index/this.max*100:0}})},r.exports=m},{"../utils":32,"./GenericWorker":28}],28:[function(s,r,c){function f(d){this.name=d||"default",this.streamInfo={},this.generatedError=null,this.extraStreamInfo={},this.isPaused=!0,this.isFinished=!1,this.isLocked=!1,this._listeners={data:[],end:[],error:[]},this.previous=null}f.prototype={push:function(d){this.emit("data",d)},end:function(){if(this.isFinished)return!1;this.flush();try{this.emit("end"),this.cleanUp(),this.isFinished=!0}catch(d){this.emit("error",d)}return!0},error:function(d){return!this.isFinished&&(this.isPaused?this.generatedError=d:(this.isFinished=!0,this.emit("error",d),this.previous&&this.previous.error(d),this.cleanUp()),!0)},on:function(d,m){return this._listeners[d].push(m),this},cleanUp:function(){this.streamInfo=this.generatedError=this.extraStreamInfo=null,this._listeners=[]},emit:function(d,m){if(this._listeners[d])for(var h=0;h<this._listeners[d].length;h++)this._listeners[d][h].call(this,m)},pipe:function(d){return d.registerPrevious(this)},registerPrevious:function(d){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.streamInfo=d.streamInfo,this.mergeStreamInfo(),this.previous=d;var m=this;return d.on("data",function(h){m.processChunk(h)}),d.on("end",function(){m.end()}),d.on("error",function(h){m.error(h)}),this},pause:function(){return!this.isPaused&&!this.isFinished&&(this.isPaused=!0,this.previous&&this.previous.pause(),!0)},resume:function(){if(!this.isPaused||this.isFinished)return!1;var d=this.isPaused=!1;return this.generatedError&&(this.error(this.generatedError),d=!0),this.previous&&this.previous.resume(),!d},flush:function(){},processChunk:function(d){this.push(d)},withStreamInfo:function(d,m){return this.extraStreamInfo[d]=m,this.mergeStreamInfo(),this},mergeStreamInfo:function(){for(var d in this.extraStreamInfo)Object.prototype.hasOwnProperty.call(this.extraStreamInfo,d)&&(this.streamInfo[d]=this.extraStreamInfo[d])},lock:function(){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.isLocked=!0,this.previous&&this.previous.lock()},toString:function(){var d="Worker "+this.name;return this.previous?this.previous+" -> "+d:d}},r.exports=f},{}],29:[function(s,r,c){var f=s("../utils"),d=s("./ConvertWorker"),m=s("./GenericWorker"),h=s("../base64"),p=s("../support"),v=s("../external"),A=null;if(p.nodestream)try{A=s("../nodejs/NodejsStreamOutputAdapter")}catch{}function j(E,S){return new v.Promise(function(C,x){var J=[],w=E._internalType,L=E._outputType,N=E._mimeType;E.on("data",function(I,B){J.push(I),S&&S(B)}).on("error",function(I){J=[],x(I)}).on("end",function(){try{var I=(function(B,le,F){switch(B){case"blob":return f.newBlob(f.transformTo("arraybuffer",le),F);case"base64":return h.encode(le);default:return f.transformTo(B,le)}})(L,(function(B,le){var F,ce=0,Ae=null,z=0;for(F=0;F<le.length;F++)z+=le[F].length;switch(B){case"string":return le.join("");case"array":return Array.prototype.concat.apply([],le);case"uint8array":for(Ae=new Uint8Array(z),F=0;F<le.length;F++)Ae.set(le[F],ce),ce+=le[F].length;return Ae;case"nodebuffer":return Buffer.concat(le);default:throw new Error("concat : unsupported type '"+B+"'")}})(w,J),N);C(I)}catch(B){x(B)}J=[]}).resume()})}function y(E,S,C){var x=S;switch(S){case"blob":case"arraybuffer":x="uint8array";break;case"base64":x="string"}try{this._internalType=x,this._outputType=S,this._mimeType=C,f.checkSupport(x),this._worker=E.pipe(new d(x)),E.lock()}catch(J){this._worker=new m("error"),this._worker.error(J)}}y.prototype={accumulate:function(E){return j(this,E)},on:function(E,S){var C=this;return E==="data"?this._worker.on(E,function(x){S.call(C,x.data,x.meta)}):this._worker.on(E,function(){f.delay(S,arguments,C)}),this},resume:function(){return f.delay(this._worker.resume,[],this._worker),this},pause:function(){return this._worker.pause(),this},toNodejsStream:function(E){if(f.checkSupport("nodestream"),this._outputType!=="nodebuffer")throw new Error(this._outputType+" is not supported by this method");return new A(this,{objectMode:this._outputType!=="nodebuffer"},E)}},r.exports=y},{"../base64":1,"../external":6,"../nodejs/NodejsStreamOutputAdapter":13,"../support":30,"../utils":32,"./ConvertWorker":24,"./GenericWorker":28}],30:[function(s,r,c){if(c.base64=!0,c.array=!0,c.string=!0,c.arraybuffer=typeof ArrayBuffer<"u"&&typeof Uint8Array<"u",c.nodebuffer=typeof Buffer<"u",c.uint8array=typeof Uint8Array<"u",typeof ArrayBuffer>"u")c.blob=!1;else{var f=new ArrayBuffer(0);try{c.blob=new Blob([f],{type:"application/zip"}).size===0}catch{try{var d=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);d.append(f),c.blob=d.getBlob("application/zip").size===0}catch{c.blob=!1}}}try{c.nodestream=!!s("readable-stream").Readable}catch{c.nodestream=!1}},{"readable-stream":16}],31:[function(s,r,c){for(var f=s("./utils"),d=s("./support"),m=s("./nodejsUtils"),h=s("./stream/GenericWorker"),p=new Array(256),v=0;v<256;v++)p[v]=252<=v?6:248<=v?5:240<=v?4:224<=v?3:192<=v?2:1;p[254]=p[254]=1;function A(){h.call(this,"utf-8 decode"),this.leftOver=null}function j(){h.call(this,"utf-8 encode")}c.utf8encode=function(y){return d.nodebuffer?m.newBufferFrom(y,"utf-8"):(function(E){var S,C,x,J,w,L=E.length,N=0;for(J=0;J<L;J++)(64512&(C=E.charCodeAt(J)))==55296&&J+1<L&&(64512&(x=E.charCodeAt(J+1)))==56320&&(C=65536+(C-55296<<10)+(x-56320),J++),N+=C<128?1:C<2048?2:C<65536?3:4;for(S=d.uint8array?new Uint8Array(N):new Array(N),J=w=0;w<N;J++)(64512&(C=E.charCodeAt(J)))==55296&&J+1<L&&(64512&(x=E.charCodeAt(J+1)))==56320&&(C=65536+(C-55296<<10)+(x-56320),J++),C<128?S[w++]=C:(C<2048?S[w++]=192|C>>>6:(C<65536?S[w++]=224|C>>>12:(S[w++]=240|C>>>18,S[w++]=128|C>>>12&63),S[w++]=128|C>>>6&63),S[w++]=128|63&C);return S})(y)},c.utf8decode=function(y){return d.nodebuffer?f.transformTo("nodebuffer",y).toString("utf-8"):(function(E){var S,C,x,J,w=E.length,L=new Array(2*w);for(S=C=0;S<w;)if((x=E[S++])<128)L[C++]=x;else if(4<(J=p[x]))L[C++]=65533,S+=J-1;else{for(x&=J===2?31:J===3?15:7;1<J&&S<w;)x=x<<6|63&E[S++],J--;1<J?L[C++]=65533:x<65536?L[C++]=x:(x-=65536,L[C++]=55296|x>>10&1023,L[C++]=56320|1023&x)}return L.length!==C&&(L.subarray?L=L.subarray(0,C):L.length=C),f.applyFromCharCode(L)})(y=f.transformTo(d.uint8array?"uint8array":"array",y))},f.inherits(A,h),A.prototype.processChunk=function(y){var E=f.transformTo(d.uint8array?"uint8array":"array",y.data);if(this.leftOver&&this.leftOver.length){if(d.uint8array){var S=E;(E=new Uint8Array(S.length+this.leftOver.length)).set(this.leftOver,0),E.set(S,this.leftOver.length)}else E=this.leftOver.concat(E);this.leftOver=null}var C=(function(J,w){var L;for((w=w||J.length)>J.length&&(w=J.length),L=w-1;0<=L&&(192&J[L])==128;)L--;return L<0||L===0?w:L+p[J[L]]>w?L:w})(E),x=E;C!==E.length&&(d.uint8array?(x=E.subarray(0,C),this.leftOver=E.subarray(C,E.length)):(x=E.slice(0,C),this.leftOver=E.slice(C,E.length))),this.push({data:c.utf8decode(x),meta:y.meta})},A.prototype.flush=function(){this.leftOver&&this.leftOver.length&&(this.push({data:c.utf8decode(this.leftOver),meta:{}}),this.leftOver=null)},c.Utf8DecodeWorker=A,f.inherits(j,h),j.prototype.processChunk=function(y){this.push({data:c.utf8encode(y.data),meta:y.meta})},c.Utf8EncodeWorker=j},{"./nodejsUtils":14,"./stream/GenericWorker":28,"./support":30,"./utils":32}],32:[function(s,r,c){var f=s("./support"),d=s("./base64"),m=s("./nodejsUtils"),h=s("./external");function p(S){return S}function v(S,C){for(var x=0;x<S.length;++x)C[x]=255&S.charCodeAt(x);return C}s("setimmediate"),c.newBlob=function(S,C){c.checkSupport("blob");try{return new Blob([S],{type:C})}catch{try{var x=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);return x.append(S),x.getBlob(C)}catch{throw new Error("Bug : can't construct the Blob.")}}};var A={stringifyByChunk:function(S,C,x){var J=[],w=0,L=S.length;if(L<=x)return String.fromCharCode.apply(null,S);for(;w<L;)C==="array"||C==="nodebuffer"?J.push(String.fromCharCode.apply(null,S.slice(w,Math.min(w+x,L)))):J.push(String.fromCharCode.apply(null,S.subarray(w,Math.min(w+x,L)))),w+=x;return J.join("")},stringifyByChar:function(S){for(var C="",x=0;x<S.length;x++)C+=String.fromCharCode(S[x]);return C},applyCanBeUsed:{uint8array:(function(){try{return f.uint8array&&String.fromCharCode.apply(null,new Uint8Array(1)).length===1}catch{return!1}})(),nodebuffer:(function(){try{return f.nodebuffer&&String.fromCharCode.apply(null,m.allocBuffer(1)).length===1}catch{return!1}})()}};function j(S){var C=65536,x=c.getTypeOf(S),J=!0;if(x==="uint8array"?J=A.applyCanBeUsed.uint8array:x==="nodebuffer"&&(J=A.applyCanBeUsed.nodebuffer),J)for(;1<C;)try{return A.stringifyByChunk(S,x,C)}catch{C=Math.floor(C/2)}return A.stringifyByChar(S)}function y(S,C){for(var x=0;x<S.length;x++)C[x]=S[x];return C}c.applyFromCharCode=j;var E={};E.string={string:p,array:function(S){return v(S,new Array(S.length))},arraybuffer:function(S){return E.string.uint8array(S).buffer},uint8array:function(S){return v(S,new Uint8Array(S.length))},nodebuffer:function(S){return v(S,m.allocBuffer(S.length))}},E.array={string:j,array:p,arraybuffer:function(S){return new Uint8Array(S).buffer},uint8array:function(S){return new Uint8Array(S)},nodebuffer:function(S){return m.newBufferFrom(S)}},E.arraybuffer={string:function(S){return j(new Uint8Array(S))},array:function(S){return y(new Uint8Array(S),new Array(S.byteLength))},arraybuffer:p,uint8array:function(S){return new Uint8Array(S)},nodebuffer:function(S){return m.newBufferFrom(new Uint8Array(S))}},E.uint8array={string:j,array:function(S){return y(S,new Array(S.length))},arraybuffer:function(S){return S.buffer},uint8array:p,nodebuffer:function(S){return m.newBufferFrom(S)}},E.nodebuffer={string:j,array:function(S){return y(S,new Array(S.length))},arraybuffer:function(S){return E.nodebuffer.uint8array(S).buffer},uint8array:function(S){return y(S,new Uint8Array(S.length))},nodebuffer:p},c.transformTo=function(S,C){if(C=C||"",!S)return C;c.checkSupport(S);var x=c.getTypeOf(C);return E[x][S](C)},c.resolve=function(S){for(var C=S.split("/"),x=[],J=0;J<C.length;J++){var w=C[J];w==="."||w===""&&J!==0&&J!==C.length-1||(w===".."?x.pop():x.push(w))}return x.join("/")},c.getTypeOf=function(S){if(typeof S=="string")return"string";var C=Object.prototype.toString.call(S);return C==="[object Array]"?"array":f.nodebuffer&&m.isBuffer(S)?"nodebuffer":f.uint8array&&C==="[object Uint8Array]"?"uint8array":f.arraybuffer&&C==="[object ArrayBuffer]"?"arraybuffer":void 0},c.checkSupport=function(S){if(!f[S.toLowerCase()])throw new Error(S+" is not supported by this platform")},c.MAX_VALUE_16BITS=65535,c.MAX_VALUE_32BITS=-1,c.pretty=function(S){var C,x,J="";for(x=0;x<(S||"").length;x++)J+="\\x"+((C=S.charCodeAt(x))<16?"0":"")+C.toString(16).toUpperCase();return J},c.delay=function(S,C,x){setImmediate(function(){S.apply(x||null,C||[])})},c.inherits=function(S,C){function x(){}x.prototype=C.prototype,S.prototype=new x},c.extend=function(){var S,C,x={};for(S=0;S<arguments.length;S++)for(C in arguments[S])Object.prototype.hasOwnProperty.call(arguments[S],C)&&x[C]===void 0&&(x[C]=arguments[S][C]);return x},c.prepareContent=function(S,C,x,J,w){return h.Promise.resolve(C).then(function(L){return f.blob&&(L instanceof Blob||["[object File]","[object Blob]"].indexOf(Object.prototype.toString.call(L))!==-1)?Blob.prototype.arrayBuffer!==void 0?L.arrayBuffer():typeof FileReader<"u"?new h.Promise(function(N,I){var B=new FileReader;B.onload=function(le){N(le.target.result)},B.onerror=function(le){I(le.target.error)},B.readAsArrayBuffer(L)}):h.Promise.reject(new Error(S+" is a Blob, but we have no way of reading it.")):L}).then(function(L){var N=c.getTypeOf(L);return N?(N==="arraybuffer"?L=c.transformTo("uint8array",L):N==="string"&&(w?L=d.decode(L):x&&J!==!0&&(L=(function(I){return v(I,f.uint8array?new Uint8Array(I.length):new Array(I.length))})(L))),L):h.Promise.reject(new Error("Can't read the data of '"+S+"'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"))})}},{"./base64":1,"./external":6,"./nodejsUtils":14,"./support":30,setimmediate:54}],33:[function(s,r,c){var f=s("./reader/readerFor"),d=s("./utils"),m=s("./signature"),h=s("./zipEntry"),p=s("./support");function v(A){this.files=[],this.loadOptions=A}v.prototype={checkSignature:function(A){if(!this.reader.readAndCheckSignature(A)){this.reader.index-=4;var j=this.reader.readString(4);throw new Error("Corrupted zip or bug: unexpected signature ("+d.pretty(j)+", expected "+d.pretty(A)+")")}},isSignature:function(A,j){var y=this.reader.index;this.reader.setIndex(A);var E=this.reader.readString(4)===j;return this.reader.setIndex(y),E},readBlockEndOfCentral:function(){this.diskNumber=this.reader.readInt(2),this.diskWithCentralDirStart=this.reader.readInt(2),this.centralDirRecordsOnThisDisk=this.reader.readInt(2),this.centralDirRecords=this.reader.readInt(2),this.centralDirSize=this.reader.readInt(4),this.centralDirOffset=this.reader.readInt(4),this.zipCommentLength=this.reader.readInt(2);var A=this.reader.readData(this.zipCommentLength),j=p.uint8array?"uint8array":"array",y=d.transformTo(j,A);this.zipComment=this.loadOptions.decodeFileName(y)},readBlockZip64EndOfCentral:function(){this.zip64EndOfCentralSize=this.reader.readInt(8),this.reader.skip(4),this.diskNumber=this.reader.readInt(4),this.diskWithCentralDirStart=this.reader.readInt(4),this.centralDirRecordsOnThisDisk=this.reader.readInt(8),this.centralDirRecords=this.reader.readInt(8),this.centralDirSize=this.reader.readInt(8),this.centralDirOffset=this.reader.readInt(8),this.zip64ExtensibleData={};for(var A,j,y,E=this.zip64EndOfCentralSize-44;0<E;)A=this.reader.readInt(2),j=this.reader.readInt(4),y=this.reader.readData(j),this.zip64ExtensibleData[A]={id:A,length:j,value:y}},readBlockZip64EndOfCentralLocator:function(){if(this.diskWithZip64CentralDirStart=this.reader.readInt(4),this.relativeOffsetEndOfZip64CentralDir=this.reader.readInt(8),this.disksCount=this.reader.readInt(4),1<this.disksCount)throw new Error("Multi-volumes zip are not supported")},readLocalFiles:function(){var A,j;for(A=0;A<this.files.length;A++)j=this.files[A],this.reader.setIndex(j.localHeaderOffset),this.checkSignature(m.LOCAL_FILE_HEADER),j.readLocalPart(this.reader),j.handleUTF8(),j.processAttributes()},readCentralDir:function(){var A;for(this.reader.setIndex(this.centralDirOffset);this.reader.readAndCheckSignature(m.CENTRAL_FILE_HEADER);)(A=new h({zip64:this.zip64},this.loadOptions)).readCentralPart(this.reader),this.files.push(A);if(this.centralDirRecords!==this.files.length&&this.centralDirRecords!==0&&this.files.length===0)throw new Error("Corrupted zip or bug: expected "+this.centralDirRecords+" records in central dir, got "+this.files.length)},readEndOfCentral:function(){var A=this.reader.lastIndexOfSignature(m.CENTRAL_DIRECTORY_END);if(A<0)throw this.isSignature(0,m.LOCAL_FILE_HEADER)?new Error("Corrupted zip: can't find end of central directory"):new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html");this.reader.setIndex(A);var j=A;if(this.checkSignature(m.CENTRAL_DIRECTORY_END),this.readBlockEndOfCentral(),this.diskNumber===d.MAX_VALUE_16BITS||this.diskWithCentralDirStart===d.MAX_VALUE_16BITS||this.centralDirRecordsOnThisDisk===d.MAX_VALUE_16BITS||this.centralDirRecords===d.MAX_VALUE_16BITS||this.centralDirSize===d.MAX_VALUE_32BITS||this.centralDirOffset===d.MAX_VALUE_32BITS){if(this.zip64=!0,(A=this.reader.lastIndexOfSignature(m.ZIP64_CENTRAL_DIRECTORY_LOCATOR))<0)throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");if(this.reader.setIndex(A),this.checkSignature(m.ZIP64_CENTRAL_DIRECTORY_LOCATOR),this.readBlockZip64EndOfCentralLocator(),!this.isSignature(this.relativeOffsetEndOfZip64CentralDir,m.ZIP64_CENTRAL_DIRECTORY_END)&&(this.relativeOffsetEndOfZip64CentralDir=this.reader.lastIndexOfSignature(m.ZIP64_CENTRAL_DIRECTORY_END),this.relativeOffsetEndOfZip64CentralDir<0))throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir),this.checkSignature(m.ZIP64_CENTRAL_DIRECTORY_END),this.readBlockZip64EndOfCentral()}var y=this.centralDirOffset+this.centralDirSize;this.zip64&&(y+=20,y+=12+this.zip64EndOfCentralSize);var E=j-y;if(0<E)this.isSignature(j,m.CENTRAL_FILE_HEADER)||(this.reader.zero=E);else if(E<0)throw new Error("Corrupted zip: missing "+Math.abs(E)+" bytes.")},prepareReader:function(A){this.reader=f(A)},load:function(A){this.prepareReader(A),this.readEndOfCentral(),this.readCentralDir(),this.readLocalFiles()}},r.exports=v},{"./reader/readerFor":22,"./signature":23,"./support":30,"./utils":32,"./zipEntry":34}],34:[function(s,r,c){var f=s("./reader/readerFor"),d=s("./utils"),m=s("./compressedObject"),h=s("./crc32"),p=s("./utf8"),v=s("./compressions"),A=s("./support");function j(y,E){this.options=y,this.loadOptions=E}j.prototype={isEncrypted:function(){return(1&this.bitFlag)==1},useUTF8:function(){return(2048&this.bitFlag)==2048},readLocalPart:function(y){var E,S;if(y.skip(22),this.fileNameLength=y.readInt(2),S=y.readInt(2),this.fileName=y.readData(this.fileNameLength),y.skip(S),this.compressedSize===-1||this.uncompressedSize===-1)throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");if((E=(function(C){for(var x in v)if(Object.prototype.hasOwnProperty.call(v,x)&&v[x].magic===C)return v[x];return null})(this.compressionMethod))===null)throw new Error("Corrupted zip : compression "+d.pretty(this.compressionMethod)+" unknown (inner file : "+d.transformTo("string",this.fileName)+")");this.decompressed=new m(this.compressedSize,this.uncompressedSize,this.crc32,E,y.readData(this.compressedSize))},readCentralPart:function(y){this.versionMadeBy=y.readInt(2),y.skip(2),this.bitFlag=y.readInt(2),this.compressionMethod=y.readString(2),this.date=y.readDate(),this.crc32=y.readInt(4),this.compressedSize=y.readInt(4),this.uncompressedSize=y.readInt(4);var E=y.readInt(2);if(this.extraFieldsLength=y.readInt(2),this.fileCommentLength=y.readInt(2),this.diskNumberStart=y.readInt(2),this.internalFileAttributes=y.readInt(2),this.externalFileAttributes=y.readInt(4),this.localHeaderOffset=y.readInt(4),this.isEncrypted())throw new Error("Encrypted zip are not supported");y.skip(E),this.readExtraFields(y),this.parseZIP64ExtraField(y),this.fileComment=y.readData(this.fileCommentLength)},processAttributes:function(){this.unixPermissions=null,this.dosPermissions=null;var y=this.versionMadeBy>>8;this.dir=!!(16&this.externalFileAttributes),y==0&&(this.dosPermissions=63&this.externalFileAttributes),y==3&&(this.unixPermissions=this.externalFileAttributes>>16&65535),this.dir||this.fileNameStr.slice(-1)!=="/"||(this.dir=!0)},parseZIP64ExtraField:function(){if(this.extraFields[1]){var y=f(this.extraFields[1].value);this.uncompressedSize===d.MAX_VALUE_32BITS&&(this.uncompressedSize=y.readInt(8)),this.compressedSize===d.MAX_VALUE_32BITS&&(this.compressedSize=y.readInt(8)),this.localHeaderOffset===d.MAX_VALUE_32BITS&&(this.localHeaderOffset=y.readInt(8)),this.diskNumberStart===d.MAX_VALUE_32BITS&&(this.diskNumberStart=y.readInt(4))}},readExtraFields:function(y){var E,S,C,x=y.index+this.extraFieldsLength;for(this.extraFields||(this.extraFields={});y.index+4<x;)E=y.readInt(2),S=y.readInt(2),C=y.readData(S),this.extraFields[E]={id:E,length:S,value:C};y.setIndex(x)},handleUTF8:function(){var y=A.uint8array?"uint8array":"array";if(this.useUTF8())this.fileNameStr=p.utf8decode(this.fileName),this.fileCommentStr=p.utf8decode(this.fileComment);else{var E=this.findExtraFieldUnicodePath();if(E!==null)this.fileNameStr=E;else{var S=d.transformTo(y,this.fileName);this.fileNameStr=this.loadOptions.decodeFileName(S)}var C=this.findExtraFieldUnicodeComment();if(C!==null)this.fileCommentStr=C;else{var x=d.transformTo(y,this.fileComment);this.fileCommentStr=this.loadOptions.decodeFileName(x)}}},findExtraFieldUnicodePath:function(){var y=this.extraFields[28789];if(y){var E=f(y.value);return E.readInt(1)!==1||h(this.fileName)!==E.readInt(4)?null:p.utf8decode(E.readData(y.length-5))}return null},findExtraFieldUnicodeComment:function(){var y=this.extraFields[25461];if(y){var E=f(y.value);return E.readInt(1)!==1||h(this.fileComment)!==E.readInt(4)?null:p.utf8decode(E.readData(y.length-5))}return null}},r.exports=j},{"./compressedObject":2,"./compressions":3,"./crc32":4,"./reader/readerFor":22,"./support":30,"./utf8":31,"./utils":32}],35:[function(s,r,c){function f(E,S,C){this.name=E,this.dir=C.dir,this.date=C.date,this.comment=C.comment,this.unixPermissions=C.unixPermissions,this.dosPermissions=C.dosPermissions,this._data=S,this._dataBinary=C.binary,this.options={compression:C.compression,compressionOptions:C.compressionOptions}}var d=s("./stream/StreamHelper"),m=s("./stream/DataWorker"),h=s("./utf8"),p=s("./compressedObject"),v=s("./stream/GenericWorker");f.prototype={internalStream:function(E){var S=null,C="string";try{if(!E)throw new Error("No output type specified.");var x=(C=E.toLowerCase())==="string"||C==="text";C!=="binarystring"&&C!=="text"||(C="string"),S=this._decompressWorker();var J=!this._dataBinary;J&&!x&&(S=S.pipe(new h.Utf8EncodeWorker)),!J&&x&&(S=S.pipe(new h.Utf8DecodeWorker))}catch(w){(S=new v("error")).error(w)}return new d(S,C,"")},async:function(E,S){return this.internalStream(E).accumulate(S)},nodeStream:function(E,S){return this.internalStream(E||"nodebuffer").toNodejsStream(S)},_compressWorker:function(E,S){if(this._data instanceof p&&this._data.compression.magic===E.magic)return this._data.getCompressedWorker();var C=this._decompressWorker();return this._dataBinary||(C=C.pipe(new h.Utf8EncodeWorker)),p.createWorkerFrom(C,E,S)},_decompressWorker:function(){return this._data instanceof p?this._data.getContentWorker():this._data instanceof v?this._data:new m(this._data)}};for(var A=["asText","asBinary","asNodeBuffer","asUint8Array","asArrayBuffer"],j=function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},y=0;y<A.length;y++)f.prototype[A[y]]=j;r.exports=f},{"./compressedObject":2,"./stream/DataWorker":27,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31}],36:[function(s,r,c){(function(f){var d,m,h=f.MutationObserver||f.WebKitMutationObserver;if(h){var p=0,v=new h(E),A=f.document.createTextNode("");v.observe(A,{characterData:!0}),d=function(){A.data=p=++p%2}}else if(f.setImmediate||f.MessageChannel===void 0)d="document"in f&&"onreadystatechange"in f.document.createElement("script")?function(){var S=f.document.createElement("script");S.onreadystatechange=function(){E(),S.onreadystatechange=null,S.parentNode.removeChild(S),S=null},f.document.documentElement.appendChild(S)}:function(){setTimeout(E,0)};else{var j=new f.MessageChannel;j.port1.onmessage=E,d=function(){j.port2.postMessage(0)}}var y=[];function E(){var S,C;m=!0;for(var x=y.length;x;){for(C=y,y=[],S=-1;++S<x;)C[S]();x=y.length}m=!1}r.exports=function(S){y.push(S)!==1||m||d()}}).call(this,typeof ua<"u"?ua:typeof self<"u"?self:typeof window<"u"?window:{})},{}],37:[function(s,r,c){var f=s("immediate");function d(){}var m={},h=["REJECTED"],p=["FULFILLED"],v=["PENDING"];function A(x){if(typeof x!="function")throw new TypeError("resolver must be a function");this.state=v,this.queue=[],this.outcome=void 0,x!==d&&S(this,x)}function j(x,J,w){this.promise=x,typeof J=="function"&&(this.onFulfilled=J,this.callFulfilled=this.otherCallFulfilled),typeof w=="function"&&(this.onRejected=w,this.callRejected=this.otherCallRejected)}function y(x,J,w){f(function(){var L;try{L=J(w)}catch(N){return m.reject(x,N)}L===x?m.reject(x,new TypeError("Cannot resolve promise with itself")):m.resolve(x,L)})}function E(x){var J=x&&x.then;if(x&&(typeof x=="object"||typeof x=="function")&&typeof J=="function")return function(){J.apply(x,arguments)}}function S(x,J){var w=!1;function L(B){w||(w=!0,m.reject(x,B))}function N(B){w||(w=!0,m.resolve(x,B))}var I=C(function(){J(N,L)});I.status==="error"&&L(I.value)}function C(x,J){var w={};try{w.value=x(J),w.status="success"}catch(L){w.status="error",w.value=L}return w}(r.exports=A).prototype.finally=function(x){if(typeof x!="function")return this;var J=this.constructor;return this.then(function(w){return J.resolve(x()).then(function(){return w})},function(w){return J.resolve(x()).then(function(){throw w})})},A.prototype.catch=function(x){return this.then(null,x)},A.prototype.then=function(x,J){if(typeof x!="function"&&this.state===p||typeof J!="function"&&this.state===h)return this;var w=new this.constructor(d);return this.state!==v?y(w,this.state===p?x:J,this.outcome):this.queue.push(new j(w,x,J)),w},j.prototype.callFulfilled=function(x){m.resolve(this.promise,x)},j.prototype.otherCallFulfilled=function(x){y(this.promise,this.onFulfilled,x)},j.prototype.callRejected=function(x){m.reject(this.promise,x)},j.prototype.otherCallRejected=function(x){y(this.promise,this.onRejected,x)},m.resolve=function(x,J){var w=C(E,J);if(w.status==="error")return m.reject(x,w.value);var L=w.value;if(L)S(x,L);else{x.state=p,x.outcome=J;for(var N=-1,I=x.queue.length;++N<I;)x.queue[N].callFulfilled(J)}return x},m.reject=function(x,J){x.state=h,x.outcome=J;for(var w=-1,L=x.queue.length;++w<L;)x.queue[w].callRejected(J);return x},A.resolve=function(x){return x instanceof this?x:m.resolve(new this(d),x)},A.reject=function(x){var J=new this(d);return m.reject(J,x)},A.all=function(x){var J=this;if(Object.prototype.toString.call(x)!=="[object Array]")return this.reject(new TypeError("must be an array"));var w=x.length,L=!1;if(!w)return this.resolve([]);for(var N=new Array(w),I=0,B=-1,le=new this(d);++B<w;)F(x[B],B);return le;function F(ce,Ae){J.resolve(ce).then(function(z){N[Ae]=z,++I!==w||L||(L=!0,m.resolve(le,N))},function(z){L||(L=!0,m.reject(le,z))})}},A.race=function(x){var J=this;if(Object.prototype.toString.call(x)!=="[object Array]")return this.reject(new TypeError("must be an array"));var w=x.length,L=!1;if(!w)return this.resolve([]);for(var N=-1,I=new this(d);++N<w;)B=x[N],J.resolve(B).then(function(le){L||(L=!0,m.resolve(I,le))},function(le){L||(L=!0,m.reject(I,le))});var B;return I}},{immediate:36}],38:[function(s,r,c){var f={};(0,s("./lib/utils/common").assign)(f,s("./lib/deflate"),s("./lib/inflate"),s("./lib/zlib/constants")),r.exports=f},{"./lib/deflate":39,"./lib/inflate":40,"./lib/utils/common":41,"./lib/zlib/constants":44}],39:[function(s,r,c){var f=s("./zlib/deflate"),d=s("./utils/common"),m=s("./utils/strings"),h=s("./zlib/messages"),p=s("./zlib/zstream"),v=Object.prototype.toString,A=0,j=-1,y=0,E=8;function S(x){if(!(this instanceof S))return new S(x);this.options=d.assign({level:j,method:E,chunkSize:16384,windowBits:15,memLevel:8,strategy:y,to:""},x||{});var J=this.options;J.raw&&0<J.windowBits?J.windowBits=-J.windowBits:J.gzip&&0<J.windowBits&&J.windowBits<16&&(J.windowBits+=16),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new p,this.strm.avail_out=0;var w=f.deflateInit2(this.strm,J.level,J.method,J.windowBits,J.memLevel,J.strategy);if(w!==A)throw new Error(h[w]);if(J.header&&f.deflateSetHeader(this.strm,J.header),J.dictionary){var L;if(L=typeof J.dictionary=="string"?m.string2buf(J.dictionary):v.call(J.dictionary)==="[object ArrayBuffer]"?new Uint8Array(J.dictionary):J.dictionary,(w=f.deflateSetDictionary(this.strm,L))!==A)throw new Error(h[w]);this._dict_set=!0}}function C(x,J){var w=new S(J);if(w.push(x,!0),w.err)throw w.msg||h[w.err];return w.result}S.prototype.push=function(x,J){var w,L,N=this.strm,I=this.options.chunkSize;if(this.ended)return!1;L=J===~~J?J:J===!0?4:0,typeof x=="string"?N.input=m.string2buf(x):v.call(x)==="[object ArrayBuffer]"?N.input=new Uint8Array(x):N.input=x,N.next_in=0,N.avail_in=N.input.length;do{if(N.avail_out===0&&(N.output=new d.Buf8(I),N.next_out=0,N.avail_out=I),(w=f.deflate(N,L))!==1&&w!==A)return this.onEnd(w),!(this.ended=!0);N.avail_out!==0&&(N.avail_in!==0||L!==4&&L!==2)||(this.options.to==="string"?this.onData(m.buf2binstring(d.shrinkBuf(N.output,N.next_out))):this.onData(d.shrinkBuf(N.output,N.next_out)))}while((0<N.avail_in||N.avail_out===0)&&w!==1);return L===4?(w=f.deflateEnd(this.strm),this.onEnd(w),this.ended=!0,w===A):L!==2||(this.onEnd(A),!(N.avail_out=0))},S.prototype.onData=function(x){this.chunks.push(x)},S.prototype.onEnd=function(x){x===A&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=d.flattenChunks(this.chunks)),this.chunks=[],this.err=x,this.msg=this.strm.msg},c.Deflate=S,c.deflate=C,c.deflateRaw=function(x,J){return(J=J||{}).raw=!0,C(x,J)},c.gzip=function(x,J){return(J=J||{}).gzip=!0,C(x,J)}},{"./utils/common":41,"./utils/strings":42,"./zlib/deflate":46,"./zlib/messages":51,"./zlib/zstream":53}],40:[function(s,r,c){var f=s("./zlib/inflate"),d=s("./utils/common"),m=s("./utils/strings"),h=s("./zlib/constants"),p=s("./zlib/messages"),v=s("./zlib/zstream"),A=s("./zlib/gzheader"),j=Object.prototype.toString;function y(S){if(!(this instanceof y))return new y(S);this.options=d.assign({chunkSize:16384,windowBits:0,to:""},S||{});var C=this.options;C.raw&&0<=C.windowBits&&C.windowBits<16&&(C.windowBits=-C.windowBits,C.windowBits===0&&(C.windowBits=-15)),!(0<=C.windowBits&&C.windowBits<16)||S&&S.windowBits||(C.windowBits+=32),15<C.windowBits&&C.windowBits<48&&(15&C.windowBits)==0&&(C.windowBits|=15),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new v,this.strm.avail_out=0;var x=f.inflateInit2(this.strm,C.windowBits);if(x!==h.Z_OK)throw new Error(p[x]);this.header=new A,f.inflateGetHeader(this.strm,this.header)}function E(S,C){var x=new y(C);if(x.push(S,!0),x.err)throw x.msg||p[x.err];return x.result}y.prototype.push=function(S,C){var x,J,w,L,N,I,B=this.strm,le=this.options.chunkSize,F=this.options.dictionary,ce=!1;if(this.ended)return!1;J=C===~~C?C:C===!0?h.Z_FINISH:h.Z_NO_FLUSH,typeof S=="string"?B.input=m.binstring2buf(S):j.call(S)==="[object ArrayBuffer]"?B.input=new Uint8Array(S):B.input=S,B.next_in=0,B.avail_in=B.input.length;do{if(B.avail_out===0&&(B.output=new d.Buf8(le),B.next_out=0,B.avail_out=le),(x=f.inflate(B,h.Z_NO_FLUSH))===h.Z_NEED_DICT&&F&&(I=typeof F=="string"?m.string2buf(F):j.call(F)==="[object ArrayBuffer]"?new Uint8Array(F):F,x=f.inflateSetDictionary(this.strm,I)),x===h.Z_BUF_ERROR&&ce===!0&&(x=h.Z_OK,ce=!1),x!==h.Z_STREAM_END&&x!==h.Z_OK)return this.onEnd(x),!(this.ended=!0);B.next_out&&(B.avail_out!==0&&x!==h.Z_STREAM_END&&(B.avail_in!==0||J!==h.Z_FINISH&&J!==h.Z_SYNC_FLUSH)||(this.options.to==="string"?(w=m.utf8border(B.output,B.next_out),L=B.next_out-w,N=m.buf2string(B.output,w),B.next_out=L,B.avail_out=le-L,L&&d.arraySet(B.output,B.output,w,L,0),this.onData(N)):this.onData(d.shrinkBuf(B.output,B.next_out)))),B.avail_in===0&&B.avail_out===0&&(ce=!0)}while((0<B.avail_in||B.avail_out===0)&&x!==h.Z_STREAM_END);return x===h.Z_STREAM_END&&(J=h.Z_FINISH),J===h.Z_FINISH?(x=f.inflateEnd(this.strm),this.onEnd(x),this.ended=!0,x===h.Z_OK):J!==h.Z_SYNC_FLUSH||(this.onEnd(h.Z_OK),!(B.avail_out=0))},y.prototype.onData=function(S){this.chunks.push(S)},y.prototype.onEnd=function(S){S===h.Z_OK&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=d.flattenChunks(this.chunks)),this.chunks=[],this.err=S,this.msg=this.strm.msg},c.Inflate=y,c.inflate=E,c.inflateRaw=function(S,C){return(C=C||{}).raw=!0,E(S,C)},c.ungzip=E},{"./utils/common":41,"./utils/strings":42,"./zlib/constants":44,"./zlib/gzheader":47,"./zlib/inflate":49,"./zlib/messages":51,"./zlib/zstream":53}],41:[function(s,r,c){var f=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Int32Array<"u";c.assign=function(h){for(var p=Array.prototype.slice.call(arguments,1);p.length;){var v=p.shift();if(v){if(typeof v!="object")throw new TypeError(v+"must be non-object");for(var A in v)v.hasOwnProperty(A)&&(h[A]=v[A])}}return h},c.shrinkBuf=function(h,p){return h.length===p?h:h.subarray?h.subarray(0,p):(h.length=p,h)};var d={arraySet:function(h,p,v,A,j){if(p.subarray&&h.subarray)h.set(p.subarray(v,v+A),j);else for(var y=0;y<A;y++)h[j+y]=p[v+y]},flattenChunks:function(h){var p,v,A,j,y,E;for(p=A=0,v=h.length;p<v;p++)A+=h[p].length;for(E=new Uint8Array(A),p=j=0,v=h.length;p<v;p++)y=h[p],E.set(y,j),j+=y.length;return E}},m={arraySet:function(h,p,v,A,j){for(var y=0;y<A;y++)h[j+y]=p[v+y]},flattenChunks:function(h){return[].concat.apply([],h)}};c.setTyped=function(h){h?(c.Buf8=Uint8Array,c.Buf16=Uint16Array,c.Buf32=Int32Array,c.assign(c,d)):(c.Buf8=Array,c.Buf16=Array,c.Buf32=Array,c.assign(c,m))},c.setTyped(f)},{}],42:[function(s,r,c){var f=s("./common"),d=!0,m=!0;try{String.fromCharCode.apply(null,[0])}catch{d=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch{m=!1}for(var h=new f.Buf8(256),p=0;p<256;p++)h[p]=252<=p?6:248<=p?5:240<=p?4:224<=p?3:192<=p?2:1;function v(A,j){if(j<65537&&(A.subarray&&m||!A.subarray&&d))return String.fromCharCode.apply(null,f.shrinkBuf(A,j));for(var y="",E=0;E<j;E++)y+=String.fromCharCode(A[E]);return y}h[254]=h[254]=1,c.string2buf=function(A){var j,y,E,S,C,x=A.length,J=0;for(S=0;S<x;S++)(64512&(y=A.charCodeAt(S)))==55296&&S+1<x&&(64512&(E=A.charCodeAt(S+1)))==56320&&(y=65536+(y-55296<<10)+(E-56320),S++),J+=y<128?1:y<2048?2:y<65536?3:4;for(j=new f.Buf8(J),S=C=0;C<J;S++)(64512&(y=A.charCodeAt(S)))==55296&&S+1<x&&(64512&(E=A.charCodeAt(S+1)))==56320&&(y=65536+(y-55296<<10)+(E-56320),S++),y<128?j[C++]=y:(y<2048?j[C++]=192|y>>>6:(y<65536?j[C++]=224|y>>>12:(j[C++]=240|y>>>18,j[C++]=128|y>>>12&63),j[C++]=128|y>>>6&63),j[C++]=128|63&y);return j},c.buf2binstring=function(A){return v(A,A.length)},c.binstring2buf=function(A){for(var j=new f.Buf8(A.length),y=0,E=j.length;y<E;y++)j[y]=A.charCodeAt(y);return j},c.buf2string=function(A,j){var y,E,S,C,x=j||A.length,J=new Array(2*x);for(y=E=0;y<x;)if((S=A[y++])<128)J[E++]=S;else if(4<(C=h[S]))J[E++]=65533,y+=C-1;else{for(S&=C===2?31:C===3?15:7;1<C&&y<x;)S=S<<6|63&A[y++],C--;1<C?J[E++]=65533:S<65536?J[E++]=S:(S-=65536,J[E++]=55296|S>>10&1023,J[E++]=56320|1023&S)}return v(J,E)},c.utf8border=function(A,j){var y;for((j=j||A.length)>A.length&&(j=A.length),y=j-1;0<=y&&(192&A[y])==128;)y--;return y<0||y===0?j:y+h[A[y]]>j?y:j}},{"./common":41}],43:[function(s,r,c){r.exports=function(f,d,m,h){for(var p=65535&f|0,v=f>>>16&65535|0,A=0;m!==0;){for(m-=A=2e3<m?2e3:m;v=v+(p=p+d[h++]|0)|0,--A;);p%=65521,v%=65521}return p|v<<16|0}},{}],44:[function(s,r,c){r.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}},{}],45:[function(s,r,c){var f=(function(){for(var d,m=[],h=0;h<256;h++){d=h;for(var p=0;p<8;p++)d=1&d?3988292384^d>>>1:d>>>1;m[h]=d}return m})();r.exports=function(d,m,h,p){var v=f,A=p+h;d^=-1;for(var j=p;j<A;j++)d=d>>>8^v[255&(d^m[j])];return-1^d}},{}],46:[function(s,r,c){var f,d=s("../utils/common"),m=s("./trees"),h=s("./adler32"),p=s("./crc32"),v=s("./messages"),A=0,j=4,y=0,E=-2,S=-1,C=4,x=2,J=8,w=9,L=286,N=30,I=19,B=2*L+1,le=15,F=3,ce=258,Ae=ce+F+1,z=42,K=113,_=1,ie=2,Y=3,G=4;function me(b,oe){return b.msg=v[oe],oe}function ae(b){return(b<<1)-(4<b?9:0)}function be(b){for(var oe=b.length;0<=--oe;)b[oe]=0}function q(b){var oe=b.state,W=oe.pending;W>b.avail_out&&(W=b.avail_out),W!==0&&(d.arraySet(b.output,oe.pending_buf,oe.pending_out,W,b.next_out),b.next_out+=W,oe.pending_out+=W,b.total_out+=W,b.avail_out-=W,oe.pending-=W,oe.pending===0&&(oe.pending_out=0))}function R(b,oe){m._tr_flush_block(b,0<=b.block_start?b.block_start:-1,b.strstart-b.block_start,oe),b.block_start=b.strstart,q(b.strm)}function ne(b,oe){b.pending_buf[b.pending++]=oe}function ee(b,oe){b.pending_buf[b.pending++]=oe>>>8&255,b.pending_buf[b.pending++]=255&oe}function re(b,oe){var W,M,O=b.max_chain_length,U=b.strstart,de=b.prev_length,pe=b.nice_match,Z=b.strstart>b.w_size-Ae?b.strstart-(b.w_size-Ae):0,he=b.window,ve=b.w_mask,ge=b.prev,Te=b.strstart+ce,Ge=he[U+de-1],Me=he[U+de];b.prev_length>=b.good_match&&(O>>=2),pe>b.lookahead&&(pe=b.lookahead);do if(he[(W=oe)+de]===Me&&he[W+de-1]===Ge&&he[W]===he[U]&&he[++W]===he[U+1]){U+=2,W++;do;while(he[++U]===he[++W]&&he[++U]===he[++W]&&he[++U]===he[++W]&&he[++U]===he[++W]&&he[++U]===he[++W]&&he[++U]===he[++W]&&he[++U]===he[++W]&&he[++U]===he[++W]&&U<Te);if(M=ce-(Te-U),U=Te-ce,de<M){if(b.match_start=oe,pe<=(de=M))break;Ge=he[U+de-1],Me=he[U+de]}}while((oe=ge[oe&ve])>Z&&--O!=0);return de<=b.lookahead?de:b.lookahead}function ye(b){var oe,W,M,O,U,de,pe,Z,he,ve,ge=b.w_size;do{if(O=b.window_size-b.lookahead-b.strstart,b.strstart>=ge+(ge-Ae)){for(d.arraySet(b.window,b.window,ge,ge,0),b.match_start-=ge,b.strstart-=ge,b.block_start-=ge,oe=W=b.hash_size;M=b.head[--oe],b.head[oe]=ge<=M?M-ge:0,--W;);for(oe=W=ge;M=b.prev[--oe],b.prev[oe]=ge<=M?M-ge:0,--W;);O+=ge}if(b.strm.avail_in===0)break;if(de=b.strm,pe=b.window,Z=b.strstart+b.lookahead,he=O,ve=void 0,ve=de.avail_in,he<ve&&(ve=he),W=ve===0?0:(de.avail_in-=ve,d.arraySet(pe,de.input,de.next_in,ve,Z),de.state.wrap===1?de.adler=h(de.adler,pe,ve,Z):de.state.wrap===2&&(de.adler=p(de.adler,pe,ve,Z)),de.next_in+=ve,de.total_in+=ve,ve),b.lookahead+=W,b.lookahead+b.insert>=F)for(U=b.strstart-b.insert,b.ins_h=b.window[U],b.ins_h=(b.ins_h<<b.hash_shift^b.window[U+1])&b.hash_mask;b.insert&&(b.ins_h=(b.ins_h<<b.hash_shift^b.window[U+F-1])&b.hash_mask,b.prev[U&b.w_mask]=b.head[b.ins_h],b.head[b.ins_h]=U,U++,b.insert--,!(b.lookahead+b.insert<F)););}while(b.lookahead<Ae&&b.strm.avail_in!==0)}function Ee(b,oe){for(var W,M;;){if(b.lookahead<Ae){if(ye(b),b.lookahead<Ae&&oe===A)return _;if(b.lookahead===0)break}if(W=0,b.lookahead>=F&&(b.ins_h=(b.ins_h<<b.hash_shift^b.window[b.strstart+F-1])&b.hash_mask,W=b.prev[b.strstart&b.w_mask]=b.head[b.ins_h],b.head[b.ins_h]=b.strstart),W!==0&&b.strstart-W<=b.w_size-Ae&&(b.match_length=re(b,W)),b.match_length>=F)if(M=m._tr_tally(b,b.strstart-b.match_start,b.match_length-F),b.lookahead-=b.match_length,b.match_length<=b.max_lazy_match&&b.lookahead>=F){for(b.match_length--;b.strstart++,b.ins_h=(b.ins_h<<b.hash_shift^b.window[b.strstart+F-1])&b.hash_mask,W=b.prev[b.strstart&b.w_mask]=b.head[b.ins_h],b.head[b.ins_h]=b.strstart,--b.match_length!=0;);b.strstart++}else b.strstart+=b.match_length,b.match_length=0,b.ins_h=b.window[b.strstart],b.ins_h=(b.ins_h<<b.hash_shift^b.window[b.strstart+1])&b.hash_mask;else M=m._tr_tally(b,0,b.window[b.strstart]),b.lookahead--,b.strstart++;if(M&&(R(b,!1),b.strm.avail_out===0))return _}return b.insert=b.strstart<F-1?b.strstart:F-1,oe===j?(R(b,!0),b.strm.avail_out===0?Y:G):b.last_lit&&(R(b,!1),b.strm.avail_out===0)?_:ie}function xe(b,oe){for(var W,M,O;;){if(b.lookahead<Ae){if(ye(b),b.lookahead<Ae&&oe===A)return _;if(b.lookahead===0)break}if(W=0,b.lookahead>=F&&(b.ins_h=(b.ins_h<<b.hash_shift^b.window[b.strstart+F-1])&b.hash_mask,W=b.prev[b.strstart&b.w_mask]=b.head[b.ins_h],b.head[b.ins_h]=b.strstart),b.prev_length=b.match_length,b.prev_match=b.match_start,b.match_length=F-1,W!==0&&b.prev_length<b.max_lazy_match&&b.strstart-W<=b.w_size-Ae&&(b.match_length=re(b,W),b.match_length<=5&&(b.strategy===1||b.match_length===F&&4096<b.strstart-b.match_start)&&(b.match_length=F-1)),b.prev_length>=F&&b.match_length<=b.prev_length){for(O=b.strstart+b.lookahead-F,M=m._tr_tally(b,b.strstart-1-b.prev_match,b.prev_length-F),b.lookahead-=b.prev_length-1,b.prev_length-=2;++b.strstart<=O&&(b.ins_h=(b.ins_h<<b.hash_shift^b.window[b.strstart+F-1])&b.hash_mask,W=b.prev[b.strstart&b.w_mask]=b.head[b.ins_h],b.head[b.ins_h]=b.strstart),--b.prev_length!=0;);if(b.match_available=0,b.match_length=F-1,b.strstart++,M&&(R(b,!1),b.strm.avail_out===0))return _}else if(b.match_available){if((M=m._tr_tally(b,0,b.window[b.strstart-1]))&&R(b,!1),b.strstart++,b.lookahead--,b.strm.avail_out===0)return _}else b.match_available=1,b.strstart++,b.lookahead--}return b.match_available&&(M=m._tr_tally(b,0,b.window[b.strstart-1]),b.match_available=0),b.insert=b.strstart<F-1?b.strstart:F-1,oe===j?(R(b,!0),b.strm.avail_out===0?Y:G):b.last_lit&&(R(b,!1),b.strm.avail_out===0)?_:ie}function Se(b,oe,W,M,O){this.good_length=b,this.max_lazy=oe,this.nice_length=W,this.max_chain=M,this.func=O}function et(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=J,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new d.Buf16(2*B),this.dyn_dtree=new d.Buf16(2*(2*N+1)),this.bl_tree=new d.Buf16(2*(2*I+1)),be(this.dyn_ltree),be(this.dyn_dtree),be(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new d.Buf16(le+1),this.heap=new d.Buf16(2*L+1),be(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new d.Buf16(2*L+1),be(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}function Ke(b){var oe;return b&&b.state?(b.total_in=b.total_out=0,b.data_type=x,(oe=b.state).pending=0,oe.pending_out=0,oe.wrap<0&&(oe.wrap=-oe.wrap),oe.status=oe.wrap?z:K,b.adler=oe.wrap===2?0:1,oe.last_flush=A,m._tr_init(oe),y):me(b,E)}function Et(b){var oe=Ke(b);return oe===y&&(function(W){W.window_size=2*W.w_size,be(W.head),W.max_lazy_match=f[W.level].max_lazy,W.good_match=f[W.level].good_length,W.nice_match=f[W.level].nice_length,W.max_chain_length=f[W.level].max_chain,W.strstart=0,W.block_start=0,W.lookahead=0,W.insert=0,W.match_length=W.prev_length=F-1,W.match_available=0,W.ins_h=0})(b.state),oe}function Tt(b,oe,W,M,O,U){if(!b)return E;var de=1;if(oe===S&&(oe=6),M<0?(de=0,M=-M):15<M&&(de=2,M-=16),O<1||w<O||W!==J||M<8||15<M||oe<0||9<oe||U<0||C<U)return me(b,E);M===8&&(M=9);var pe=new et;return(b.state=pe).strm=b,pe.wrap=de,pe.gzhead=null,pe.w_bits=M,pe.w_size=1<<pe.w_bits,pe.w_mask=pe.w_size-1,pe.hash_bits=O+7,pe.hash_size=1<<pe.hash_bits,pe.hash_mask=pe.hash_size-1,pe.hash_shift=~~((pe.hash_bits+F-1)/F),pe.window=new d.Buf8(2*pe.w_size),pe.head=new d.Buf16(pe.hash_size),pe.prev=new d.Buf16(pe.w_size),pe.lit_bufsize=1<<O+6,pe.pending_buf_size=4*pe.lit_bufsize,pe.pending_buf=new d.Buf8(pe.pending_buf_size),pe.d_buf=1*pe.lit_bufsize,pe.l_buf=3*pe.lit_bufsize,pe.level=oe,pe.strategy=U,pe.method=W,Et(b)}f=[new Se(0,0,0,0,function(b,oe){var W=65535;for(W>b.pending_buf_size-5&&(W=b.pending_buf_size-5);;){if(b.lookahead<=1){if(ye(b),b.lookahead===0&&oe===A)return _;if(b.lookahead===0)break}b.strstart+=b.lookahead,b.lookahead=0;var M=b.block_start+W;if((b.strstart===0||b.strstart>=M)&&(b.lookahead=b.strstart-M,b.strstart=M,R(b,!1),b.strm.avail_out===0)||b.strstart-b.block_start>=b.w_size-Ae&&(R(b,!1),b.strm.avail_out===0))return _}return b.insert=0,oe===j?(R(b,!0),b.strm.avail_out===0?Y:G):(b.strstart>b.block_start&&(R(b,!1),b.strm.avail_out),_)}),new Se(4,4,8,4,Ee),new Se(4,5,16,8,Ee),new Se(4,6,32,32,Ee),new Se(4,4,16,16,xe),new Se(8,16,32,32,xe),new Se(8,16,128,128,xe),new Se(8,32,128,256,xe),new Se(32,128,258,1024,xe),new Se(32,258,258,4096,xe)],c.deflateInit=function(b,oe){return Tt(b,oe,J,15,8,0)},c.deflateInit2=Tt,c.deflateReset=Et,c.deflateResetKeep=Ke,c.deflateSetHeader=function(b,oe){return b&&b.state?b.state.wrap!==2?E:(b.state.gzhead=oe,y):E},c.deflate=function(b,oe){var W,M,O,U;if(!b||!b.state||5<oe||oe<0)return b?me(b,E):E;if(M=b.state,!b.output||!b.input&&b.avail_in!==0||M.status===666&&oe!==j)return me(b,b.avail_out===0?-5:E);if(M.strm=b,W=M.last_flush,M.last_flush=oe,M.status===z)if(M.wrap===2)b.adler=0,ne(M,31),ne(M,139),ne(M,8),M.gzhead?(ne(M,(M.gzhead.text?1:0)+(M.gzhead.hcrc?2:0)+(M.gzhead.extra?4:0)+(M.gzhead.name?8:0)+(M.gzhead.comment?16:0)),ne(M,255&M.gzhead.time),ne(M,M.gzhead.time>>8&255),ne(M,M.gzhead.time>>16&255),ne(M,M.gzhead.time>>24&255),ne(M,M.level===9?2:2<=M.strategy||M.level<2?4:0),ne(M,255&M.gzhead.os),M.gzhead.extra&&M.gzhead.extra.length&&(ne(M,255&M.gzhead.extra.length),ne(M,M.gzhead.extra.length>>8&255)),M.gzhead.hcrc&&(b.adler=p(b.adler,M.pending_buf,M.pending,0)),M.gzindex=0,M.status=69):(ne(M,0),ne(M,0),ne(M,0),ne(M,0),ne(M,0),ne(M,M.level===9?2:2<=M.strategy||M.level<2?4:0),ne(M,3),M.status=K);else{var de=J+(M.w_bits-8<<4)<<8;de|=(2<=M.strategy||M.level<2?0:M.level<6?1:M.level===6?2:3)<<6,M.strstart!==0&&(de|=32),de+=31-de%31,M.status=K,ee(M,de),M.strstart!==0&&(ee(M,b.adler>>>16),ee(M,65535&b.adler)),b.adler=1}if(M.status===69)if(M.gzhead.extra){for(O=M.pending;M.gzindex<(65535&M.gzhead.extra.length)&&(M.pending!==M.pending_buf_size||(M.gzhead.hcrc&&M.pending>O&&(b.adler=p(b.adler,M.pending_buf,M.pending-O,O)),q(b),O=M.pending,M.pending!==M.pending_buf_size));)ne(M,255&M.gzhead.extra[M.gzindex]),M.gzindex++;M.gzhead.hcrc&&M.pending>O&&(b.adler=p(b.adler,M.pending_buf,M.pending-O,O)),M.gzindex===M.gzhead.extra.length&&(M.gzindex=0,M.status=73)}else M.status=73;if(M.status===73)if(M.gzhead.name){O=M.pending;do{if(M.pending===M.pending_buf_size&&(M.gzhead.hcrc&&M.pending>O&&(b.adler=p(b.adler,M.pending_buf,M.pending-O,O)),q(b),O=M.pending,M.pending===M.pending_buf_size)){U=1;break}U=M.gzindex<M.gzhead.name.length?255&M.gzhead.name.charCodeAt(M.gzindex++):0,ne(M,U)}while(U!==0);M.gzhead.hcrc&&M.pending>O&&(b.adler=p(b.adler,M.pending_buf,M.pending-O,O)),U===0&&(M.gzindex=0,M.status=91)}else M.status=91;if(M.status===91)if(M.gzhead.comment){O=M.pending;do{if(M.pending===M.pending_buf_size&&(M.gzhead.hcrc&&M.pending>O&&(b.adler=p(b.adler,M.pending_buf,M.pending-O,O)),q(b),O=M.pending,M.pending===M.pending_buf_size)){U=1;break}U=M.gzindex<M.gzhead.comment.length?255&M.gzhead.comment.charCodeAt(M.gzindex++):0,ne(M,U)}while(U!==0);M.gzhead.hcrc&&M.pending>O&&(b.adler=p(b.adler,M.pending_buf,M.pending-O,O)),U===0&&(M.status=103)}else M.status=103;if(M.status===103&&(M.gzhead.hcrc?(M.pending+2>M.pending_buf_size&&q(b),M.pending+2<=M.pending_buf_size&&(ne(M,255&b.adler),ne(M,b.adler>>8&255),b.adler=0,M.status=K)):M.status=K),M.pending!==0){if(q(b),b.avail_out===0)return M.last_flush=-1,y}else if(b.avail_in===0&&ae(oe)<=ae(W)&&oe!==j)return me(b,-5);if(M.status===666&&b.avail_in!==0)return me(b,-5);if(b.avail_in!==0||M.lookahead!==0||oe!==A&&M.status!==666){var pe=M.strategy===2?(function(Z,he){for(var ve;;){if(Z.lookahead===0&&(ye(Z),Z.lookahead===0)){if(he===A)return _;break}if(Z.match_length=0,ve=m._tr_tally(Z,0,Z.window[Z.strstart]),Z.lookahead--,Z.strstart++,ve&&(R(Z,!1),Z.strm.avail_out===0))return _}return Z.insert=0,he===j?(R(Z,!0),Z.strm.avail_out===0?Y:G):Z.last_lit&&(R(Z,!1),Z.strm.avail_out===0)?_:ie})(M,oe):M.strategy===3?(function(Z,he){for(var ve,ge,Te,Ge,Me=Z.window;;){if(Z.lookahead<=ce){if(ye(Z),Z.lookahead<=ce&&he===A)return _;if(Z.lookahead===0)break}if(Z.match_length=0,Z.lookahead>=F&&0<Z.strstart&&(ge=Me[Te=Z.strstart-1])===Me[++Te]&&ge===Me[++Te]&&ge===Me[++Te]){Ge=Z.strstart+ce;do;while(ge===Me[++Te]&&ge===Me[++Te]&&ge===Me[++Te]&&ge===Me[++Te]&&ge===Me[++Te]&&ge===Me[++Te]&&ge===Me[++Te]&&ge===Me[++Te]&&Te<Ge);Z.match_length=ce-(Ge-Te),Z.match_length>Z.lookahead&&(Z.match_length=Z.lookahead)}if(Z.match_length>=F?(ve=m._tr_tally(Z,1,Z.match_length-F),Z.lookahead-=Z.match_length,Z.strstart+=Z.match_length,Z.match_length=0):(ve=m._tr_tally(Z,0,Z.window[Z.strstart]),Z.lookahead--,Z.strstart++),ve&&(R(Z,!1),Z.strm.avail_out===0))return _}return Z.insert=0,he===j?(R(Z,!0),Z.strm.avail_out===0?Y:G):Z.last_lit&&(R(Z,!1),Z.strm.avail_out===0)?_:ie})(M,oe):f[M.level].func(M,oe);if(pe!==Y&&pe!==G||(M.status=666),pe===_||pe===Y)return b.avail_out===0&&(M.last_flush=-1),y;if(pe===ie&&(oe===1?m._tr_align(M):oe!==5&&(m._tr_stored_block(M,0,0,!1),oe===3&&(be(M.head),M.lookahead===0&&(M.strstart=0,M.block_start=0,M.insert=0))),q(b),b.avail_out===0))return M.last_flush=-1,y}return oe!==j?y:M.wrap<=0?1:(M.wrap===2?(ne(M,255&b.adler),ne(M,b.adler>>8&255),ne(M,b.adler>>16&255),ne(M,b.adler>>24&255),ne(M,255&b.total_in),ne(M,b.total_in>>8&255),ne(M,b.total_in>>16&255),ne(M,b.total_in>>24&255)):(ee(M,b.adler>>>16),ee(M,65535&b.adler)),q(b),0<M.wrap&&(M.wrap=-M.wrap),M.pending!==0?y:1)},c.deflateEnd=function(b){var oe;return b&&b.state?(oe=b.state.status)!==z&&oe!==69&&oe!==73&&oe!==91&&oe!==103&&oe!==K&&oe!==666?me(b,E):(b.state=null,oe===K?me(b,-3):y):E},c.deflateSetDictionary=function(b,oe){var W,M,O,U,de,pe,Z,he,ve=oe.length;if(!b||!b.state||(U=(W=b.state).wrap)===2||U===1&&W.status!==z||W.lookahead)return E;for(U===1&&(b.adler=h(b.adler,oe,ve,0)),W.wrap=0,ve>=W.w_size&&(U===0&&(be(W.head),W.strstart=0,W.block_start=0,W.insert=0),he=new d.Buf8(W.w_size),d.arraySet(he,oe,ve-W.w_size,W.w_size,0),oe=he,ve=W.w_size),de=b.avail_in,pe=b.next_in,Z=b.input,b.avail_in=ve,b.next_in=0,b.input=oe,ye(W);W.lookahead>=F;){for(M=W.strstart,O=W.lookahead-(F-1);W.ins_h=(W.ins_h<<W.hash_shift^W.window[M+F-1])&W.hash_mask,W.prev[M&W.w_mask]=W.head[W.ins_h],W.head[W.ins_h]=M,M++,--O;);W.strstart=M,W.lookahead=F-1,ye(W)}return W.strstart+=W.lookahead,W.block_start=W.strstart,W.insert=W.lookahead,W.lookahead=0,W.match_length=W.prev_length=F-1,W.match_available=0,b.next_in=pe,b.input=Z,b.avail_in=de,W.wrap=U,y},c.deflateInfo="pako deflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./messages":51,"./trees":52}],47:[function(s,r,c){r.exports=function(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1}},{}],48:[function(s,r,c){r.exports=function(f,d){var m,h,p,v,A,j,y,E,S,C,x,J,w,L,N,I,B,le,F,ce,Ae,z,K,_,ie;m=f.state,h=f.next_in,_=f.input,p=h+(f.avail_in-5),v=f.next_out,ie=f.output,A=v-(d-f.avail_out),j=v+(f.avail_out-257),y=m.dmax,E=m.wsize,S=m.whave,C=m.wnext,x=m.window,J=m.hold,w=m.bits,L=m.lencode,N=m.distcode,I=(1<<m.lenbits)-1,B=(1<<m.distbits)-1;e:do{w<15&&(J+=_[h++]<<w,w+=8,J+=_[h++]<<w,w+=8),le=L[J&I];t:for(;;){if(J>>>=F=le>>>24,w-=F,(F=le>>>16&255)===0)ie[v++]=65535&le;else{if(!(16&F)){if((64&F)==0){le=L[(65535&le)+(J&(1<<F)-1)];continue t}if(32&F){m.mode=12;break e}f.msg="invalid literal/length code",m.mode=30;break e}ce=65535&le,(F&=15)&&(w<F&&(J+=_[h++]<<w,w+=8),ce+=J&(1<<F)-1,J>>>=F,w-=F),w<15&&(J+=_[h++]<<w,w+=8,J+=_[h++]<<w,w+=8),le=N[J&B];n:for(;;){if(J>>>=F=le>>>24,w-=F,!(16&(F=le>>>16&255))){if((64&F)==0){le=N[(65535&le)+(J&(1<<F)-1)];continue n}f.msg="invalid distance code",m.mode=30;break e}if(Ae=65535&le,w<(F&=15)&&(J+=_[h++]<<w,(w+=8)<F&&(J+=_[h++]<<w,w+=8)),y<(Ae+=J&(1<<F)-1)){f.msg="invalid distance too far back",m.mode=30;break e}if(J>>>=F,w-=F,(F=v-A)<Ae){if(S<(F=Ae-F)&&m.sane){f.msg="invalid distance too far back",m.mode=30;break e}if(K=x,(z=0)===C){if(z+=E-F,F<ce){for(ce-=F;ie[v++]=x[z++],--F;);z=v-Ae,K=ie}}else if(C<F){if(z+=E+C-F,(F-=C)<ce){for(ce-=F;ie[v++]=x[z++],--F;);if(z=0,C<ce){for(ce-=F=C;ie[v++]=x[z++],--F;);z=v-Ae,K=ie}}}else if(z+=C-F,F<ce){for(ce-=F;ie[v++]=x[z++],--F;);z=v-Ae,K=ie}for(;2<ce;)ie[v++]=K[z++],ie[v++]=K[z++],ie[v++]=K[z++],ce-=3;ce&&(ie[v++]=K[z++],1<ce&&(ie[v++]=K[z++]))}else{for(z=v-Ae;ie[v++]=ie[z++],ie[v++]=ie[z++],ie[v++]=ie[z++],2<(ce-=3););ce&&(ie[v++]=ie[z++],1<ce&&(ie[v++]=ie[z++]))}break}}break}}while(h<p&&v<j);h-=ce=w>>3,J&=(1<<(w-=ce<<3))-1,f.next_in=h,f.next_out=v,f.avail_in=h<p?p-h+5:5-(h-p),f.avail_out=v<j?j-v+257:257-(v-j),m.hold=J,m.bits=w}},{}],49:[function(s,r,c){var f=s("../utils/common"),d=s("./adler32"),m=s("./crc32"),h=s("./inffast"),p=s("./inftrees"),v=1,A=2,j=0,y=-2,E=1,S=852,C=592;function x(z){return(z>>>24&255)+(z>>>8&65280)+((65280&z)<<8)+((255&z)<<24)}function J(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new f.Buf16(320),this.work=new f.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function w(z){var K;return z&&z.state?(K=z.state,z.total_in=z.total_out=K.total=0,z.msg="",K.wrap&&(z.adler=1&K.wrap),K.mode=E,K.last=0,K.havedict=0,K.dmax=32768,K.head=null,K.hold=0,K.bits=0,K.lencode=K.lendyn=new f.Buf32(S),K.distcode=K.distdyn=new f.Buf32(C),K.sane=1,K.back=-1,j):y}function L(z){var K;return z&&z.state?((K=z.state).wsize=0,K.whave=0,K.wnext=0,w(z)):y}function N(z,K){var _,ie;return z&&z.state?(ie=z.state,K<0?(_=0,K=-K):(_=1+(K>>4),K<48&&(K&=15)),K&&(K<8||15<K)?y:(ie.window!==null&&ie.wbits!==K&&(ie.window=null),ie.wrap=_,ie.wbits=K,L(z))):y}function I(z,K){var _,ie;return z?(ie=new J,(z.state=ie).window=null,(_=N(z,K))!==j&&(z.state=null),_):y}var B,le,F=!0;function ce(z){if(F){var K;for(B=new f.Buf32(512),le=new f.Buf32(32),K=0;K<144;)z.lens[K++]=8;for(;K<256;)z.lens[K++]=9;for(;K<280;)z.lens[K++]=7;for(;K<288;)z.lens[K++]=8;for(p(v,z.lens,0,288,B,0,z.work,{bits:9}),K=0;K<32;)z.lens[K++]=5;p(A,z.lens,0,32,le,0,z.work,{bits:5}),F=!1}z.lencode=B,z.lenbits=9,z.distcode=le,z.distbits=5}function Ae(z,K,_,ie){var Y,G=z.state;return G.window===null&&(G.wsize=1<<G.wbits,G.wnext=0,G.whave=0,G.window=new f.Buf8(G.wsize)),ie>=G.wsize?(f.arraySet(G.window,K,_-G.wsize,G.wsize,0),G.wnext=0,G.whave=G.wsize):(ie<(Y=G.wsize-G.wnext)&&(Y=ie),f.arraySet(G.window,K,_-ie,Y,G.wnext),(ie-=Y)?(f.arraySet(G.window,K,_-ie,ie,0),G.wnext=ie,G.whave=G.wsize):(G.wnext+=Y,G.wnext===G.wsize&&(G.wnext=0),G.whave<G.wsize&&(G.whave+=Y))),0}c.inflateReset=L,c.inflateReset2=N,c.inflateResetKeep=w,c.inflateInit=function(z){return I(z,15)},c.inflateInit2=I,c.inflate=function(z,K){var _,ie,Y,G,me,ae,be,q,R,ne,ee,re,ye,Ee,xe,Se,et,Ke,Et,Tt,b,oe,W,M,O=0,U=new f.Buf8(4),de=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!z||!z.state||!z.output||!z.input&&z.avail_in!==0)return y;(_=z.state).mode===12&&(_.mode=13),me=z.next_out,Y=z.output,be=z.avail_out,G=z.next_in,ie=z.input,ae=z.avail_in,q=_.hold,R=_.bits,ne=ae,ee=be,oe=j;e:for(;;)switch(_.mode){case E:if(_.wrap===0){_.mode=13;break}for(;R<16;){if(ae===0)break e;ae--,q+=ie[G++]<<R,R+=8}if(2&_.wrap&&q===35615){U[_.check=0]=255&q,U[1]=q>>>8&255,_.check=m(_.check,U,2,0),R=q=0,_.mode=2;break}if(_.flags=0,_.head&&(_.head.done=!1),!(1&_.wrap)||(((255&q)<<8)+(q>>8))%31){z.msg="incorrect header check",_.mode=30;break}if((15&q)!=8){z.msg="unknown compression method",_.mode=30;break}if(R-=4,b=8+(15&(q>>>=4)),_.wbits===0)_.wbits=b;else if(b>_.wbits){z.msg="invalid window size",_.mode=30;break}_.dmax=1<<b,z.adler=_.check=1,_.mode=512&q?10:12,R=q=0;break;case 2:for(;R<16;){if(ae===0)break e;ae--,q+=ie[G++]<<R,R+=8}if(_.flags=q,(255&_.flags)!=8){z.msg="unknown compression method",_.mode=30;break}if(57344&_.flags){z.msg="unknown header flags set",_.mode=30;break}_.head&&(_.head.text=q>>8&1),512&_.flags&&(U[0]=255&q,U[1]=q>>>8&255,_.check=m(_.check,U,2,0)),R=q=0,_.mode=3;case 3:for(;R<32;){if(ae===0)break e;ae--,q+=ie[G++]<<R,R+=8}_.head&&(_.head.time=q),512&_.flags&&(U[0]=255&q,U[1]=q>>>8&255,U[2]=q>>>16&255,U[3]=q>>>24&255,_.check=m(_.check,U,4,0)),R=q=0,_.mode=4;case 4:for(;R<16;){if(ae===0)break e;ae--,q+=ie[G++]<<R,R+=8}_.head&&(_.head.xflags=255&q,_.head.os=q>>8),512&_.flags&&(U[0]=255&q,U[1]=q>>>8&255,_.check=m(_.check,U,2,0)),R=q=0,_.mode=5;case 5:if(1024&_.flags){for(;R<16;){if(ae===0)break e;ae--,q+=ie[G++]<<R,R+=8}_.length=q,_.head&&(_.head.extra_len=q),512&_.flags&&(U[0]=255&q,U[1]=q>>>8&255,_.check=m(_.check,U,2,0)),R=q=0}else _.head&&(_.head.extra=null);_.mode=6;case 6:if(1024&_.flags&&(ae<(re=_.length)&&(re=ae),re&&(_.head&&(b=_.head.extra_len-_.length,_.head.extra||(_.head.extra=new Array(_.head.extra_len)),f.arraySet(_.head.extra,ie,G,re,b)),512&_.flags&&(_.check=m(_.check,ie,re,G)),ae-=re,G+=re,_.length-=re),_.length))break e;_.length=0,_.mode=7;case 7:if(2048&_.flags){if(ae===0)break e;for(re=0;b=ie[G+re++],_.head&&b&&_.length<65536&&(_.head.name+=String.fromCharCode(b)),b&&re<ae;);if(512&_.flags&&(_.check=m(_.check,ie,re,G)),ae-=re,G+=re,b)break e}else _.head&&(_.head.name=null);_.length=0,_.mode=8;case 8:if(4096&_.flags){if(ae===0)break e;for(re=0;b=ie[G+re++],_.head&&b&&_.length<65536&&(_.head.comment+=String.fromCharCode(b)),b&&re<ae;);if(512&_.flags&&(_.check=m(_.check,ie,re,G)),ae-=re,G+=re,b)break e}else _.head&&(_.head.comment=null);_.mode=9;case 9:if(512&_.flags){for(;R<16;){if(ae===0)break e;ae--,q+=ie[G++]<<R,R+=8}if(q!==(65535&_.check)){z.msg="header crc mismatch",_.mode=30;break}R=q=0}_.head&&(_.head.hcrc=_.flags>>9&1,_.head.done=!0),z.adler=_.check=0,_.mode=12;break;case 10:for(;R<32;){if(ae===0)break e;ae--,q+=ie[G++]<<R,R+=8}z.adler=_.check=x(q),R=q=0,_.mode=11;case 11:if(_.havedict===0)return z.next_out=me,z.avail_out=be,z.next_in=G,z.avail_in=ae,_.hold=q,_.bits=R,2;z.adler=_.check=1,_.mode=12;case 12:if(K===5||K===6)break e;case 13:if(_.last){q>>>=7&R,R-=7&R,_.mode=27;break}for(;R<3;){if(ae===0)break e;ae--,q+=ie[G++]<<R,R+=8}switch(_.last=1&q,R-=1,3&(q>>>=1)){case 0:_.mode=14;break;case 1:if(ce(_),_.mode=20,K!==6)break;q>>>=2,R-=2;break e;case 2:_.mode=17;break;case 3:z.msg="invalid block type",_.mode=30}q>>>=2,R-=2;break;case 14:for(q>>>=7&R,R-=7&R;R<32;){if(ae===0)break e;ae--,q+=ie[G++]<<R,R+=8}if((65535&q)!=(q>>>16^65535)){z.msg="invalid stored block lengths",_.mode=30;break}if(_.length=65535&q,R=q=0,_.mode=15,K===6)break e;case 15:_.mode=16;case 16:if(re=_.length){if(ae<re&&(re=ae),be<re&&(re=be),re===0)break e;f.arraySet(Y,ie,G,re,me),ae-=re,G+=re,be-=re,me+=re,_.length-=re;break}_.mode=12;break;case 17:for(;R<14;){if(ae===0)break e;ae--,q+=ie[G++]<<R,R+=8}if(_.nlen=257+(31&q),q>>>=5,R-=5,_.ndist=1+(31&q),q>>>=5,R-=5,_.ncode=4+(15&q),q>>>=4,R-=4,286<_.nlen||30<_.ndist){z.msg="too many length or distance symbols",_.mode=30;break}_.have=0,_.mode=18;case 18:for(;_.have<_.ncode;){for(;R<3;){if(ae===0)break e;ae--,q+=ie[G++]<<R,R+=8}_.lens[de[_.have++]]=7&q,q>>>=3,R-=3}for(;_.have<19;)_.lens[de[_.have++]]=0;if(_.lencode=_.lendyn,_.lenbits=7,W={bits:_.lenbits},oe=p(0,_.lens,0,19,_.lencode,0,_.work,W),_.lenbits=W.bits,oe){z.msg="invalid code lengths set",_.mode=30;break}_.have=0,_.mode=19;case 19:for(;_.have<_.nlen+_.ndist;){for(;Se=(O=_.lencode[q&(1<<_.lenbits)-1])>>>16&255,et=65535&O,!((xe=O>>>24)<=R);){if(ae===0)break e;ae--,q+=ie[G++]<<R,R+=8}if(et<16)q>>>=xe,R-=xe,_.lens[_.have++]=et;else{if(et===16){for(M=xe+2;R<M;){if(ae===0)break e;ae--,q+=ie[G++]<<R,R+=8}if(q>>>=xe,R-=xe,_.have===0){z.msg="invalid bit length repeat",_.mode=30;break}b=_.lens[_.have-1],re=3+(3&q),q>>>=2,R-=2}else if(et===17){for(M=xe+3;R<M;){if(ae===0)break e;ae--,q+=ie[G++]<<R,R+=8}R-=xe,b=0,re=3+(7&(q>>>=xe)),q>>>=3,R-=3}else{for(M=xe+7;R<M;){if(ae===0)break e;ae--,q+=ie[G++]<<R,R+=8}R-=xe,b=0,re=11+(127&(q>>>=xe)),q>>>=7,R-=7}if(_.have+re>_.nlen+_.ndist){z.msg="invalid bit length repeat",_.mode=30;break}for(;re--;)_.lens[_.have++]=b}}if(_.mode===30)break;if(_.lens[256]===0){z.msg="invalid code -- missing end-of-block",_.mode=30;break}if(_.lenbits=9,W={bits:_.lenbits},oe=p(v,_.lens,0,_.nlen,_.lencode,0,_.work,W),_.lenbits=W.bits,oe){z.msg="invalid literal/lengths set",_.mode=30;break}if(_.distbits=6,_.distcode=_.distdyn,W={bits:_.distbits},oe=p(A,_.lens,_.nlen,_.ndist,_.distcode,0,_.work,W),_.distbits=W.bits,oe){z.msg="invalid distances set",_.mode=30;break}if(_.mode=20,K===6)break e;case 20:_.mode=21;case 21:if(6<=ae&&258<=be){z.next_out=me,z.avail_out=be,z.next_in=G,z.avail_in=ae,_.hold=q,_.bits=R,h(z,ee),me=z.next_out,Y=z.output,be=z.avail_out,G=z.next_in,ie=z.input,ae=z.avail_in,q=_.hold,R=_.bits,_.mode===12&&(_.back=-1);break}for(_.back=0;Se=(O=_.lencode[q&(1<<_.lenbits)-1])>>>16&255,et=65535&O,!((xe=O>>>24)<=R);){if(ae===0)break e;ae--,q+=ie[G++]<<R,R+=8}if(Se&&(240&Se)==0){for(Ke=xe,Et=Se,Tt=et;Se=(O=_.lencode[Tt+((q&(1<<Ke+Et)-1)>>Ke)])>>>16&255,et=65535&O,!(Ke+(xe=O>>>24)<=R);){if(ae===0)break e;ae--,q+=ie[G++]<<R,R+=8}q>>>=Ke,R-=Ke,_.back+=Ke}if(q>>>=xe,R-=xe,_.back+=xe,_.length=et,Se===0){_.mode=26;break}if(32&Se){_.back=-1,_.mode=12;break}if(64&Se){z.msg="invalid literal/length code",_.mode=30;break}_.extra=15&Se,_.mode=22;case 22:if(_.extra){for(M=_.extra;R<M;){if(ae===0)break e;ae--,q+=ie[G++]<<R,R+=8}_.length+=q&(1<<_.extra)-1,q>>>=_.extra,R-=_.extra,_.back+=_.extra}_.was=_.length,_.mode=23;case 23:for(;Se=(O=_.distcode[q&(1<<_.distbits)-1])>>>16&255,et=65535&O,!((xe=O>>>24)<=R);){if(ae===0)break e;ae--,q+=ie[G++]<<R,R+=8}if((240&Se)==0){for(Ke=xe,Et=Se,Tt=et;Se=(O=_.distcode[Tt+((q&(1<<Ke+Et)-1)>>Ke)])>>>16&255,et=65535&O,!(Ke+(xe=O>>>24)<=R);){if(ae===0)break e;ae--,q+=ie[G++]<<R,R+=8}q>>>=Ke,R-=Ke,_.back+=Ke}if(q>>>=xe,R-=xe,_.back+=xe,64&Se){z.msg="invalid distance code",_.mode=30;break}_.offset=et,_.extra=15&Se,_.mode=24;case 24:if(_.extra){for(M=_.extra;R<M;){if(ae===0)break e;ae--,q+=ie[G++]<<R,R+=8}_.offset+=q&(1<<_.extra)-1,q>>>=_.extra,R-=_.extra,_.back+=_.extra}if(_.offset>_.dmax){z.msg="invalid distance too far back",_.mode=30;break}_.mode=25;case 25:if(be===0)break e;if(re=ee-be,_.offset>re){if((re=_.offset-re)>_.whave&&_.sane){z.msg="invalid distance too far back",_.mode=30;break}ye=re>_.wnext?(re-=_.wnext,_.wsize-re):_.wnext-re,re>_.length&&(re=_.length),Ee=_.window}else Ee=Y,ye=me-_.offset,re=_.length;for(be<re&&(re=be),be-=re,_.length-=re;Y[me++]=Ee[ye++],--re;);_.length===0&&(_.mode=21);break;case 26:if(be===0)break e;Y[me++]=_.length,be--,_.mode=21;break;case 27:if(_.wrap){for(;R<32;){if(ae===0)break e;ae--,q|=ie[G++]<<R,R+=8}if(ee-=be,z.total_out+=ee,_.total+=ee,ee&&(z.adler=_.check=_.flags?m(_.check,Y,ee,me-ee):d(_.check,Y,ee,me-ee)),ee=be,(_.flags?q:x(q))!==_.check){z.msg="incorrect data check",_.mode=30;break}R=q=0}_.mode=28;case 28:if(_.wrap&&_.flags){for(;R<32;){if(ae===0)break e;ae--,q+=ie[G++]<<R,R+=8}if(q!==(4294967295&_.total)){z.msg="incorrect length check",_.mode=30;break}R=q=0}_.mode=29;case 29:oe=1;break e;case 30:oe=-3;break e;case 31:return-4;case 32:default:return y}return z.next_out=me,z.avail_out=be,z.next_in=G,z.avail_in=ae,_.hold=q,_.bits=R,(_.wsize||ee!==z.avail_out&&_.mode<30&&(_.mode<27||K!==4))&&Ae(z,z.output,z.next_out,ee-z.avail_out)?(_.mode=31,-4):(ne-=z.avail_in,ee-=z.avail_out,z.total_in+=ne,z.total_out+=ee,_.total+=ee,_.wrap&&ee&&(z.adler=_.check=_.flags?m(_.check,Y,ee,z.next_out-ee):d(_.check,Y,ee,z.next_out-ee)),z.data_type=_.bits+(_.last?64:0)+(_.mode===12?128:0)+(_.mode===20||_.mode===15?256:0),(ne==0&&ee===0||K===4)&&oe===j&&(oe=-5),oe)},c.inflateEnd=function(z){if(!z||!z.state)return y;var K=z.state;return K.window&&(K.window=null),z.state=null,j},c.inflateGetHeader=function(z,K){var _;return z&&z.state?(2&(_=z.state).wrap)==0?y:((_.head=K).done=!1,j):y},c.inflateSetDictionary=function(z,K){var _,ie=K.length;return z&&z.state?(_=z.state).wrap!==0&&_.mode!==11?y:_.mode===11&&d(1,K,ie,0)!==_.check?-3:Ae(z,K,ie,ie)?(_.mode=31,-4):(_.havedict=1,j):y},c.inflateInfo="pako inflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./inffast":48,"./inftrees":50}],50:[function(s,r,c){var f=s("../utils/common"),d=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],m=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],h=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],p=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];r.exports=function(v,A,j,y,E,S,C,x){var J,w,L,N,I,B,le,F,ce,Ae=x.bits,z=0,K=0,_=0,ie=0,Y=0,G=0,me=0,ae=0,be=0,q=0,R=null,ne=0,ee=new f.Buf16(16),re=new f.Buf16(16),ye=null,Ee=0;for(z=0;z<=15;z++)ee[z]=0;for(K=0;K<y;K++)ee[A[j+K]]++;for(Y=Ae,ie=15;1<=ie&&ee[ie]===0;ie--);if(ie<Y&&(Y=ie),ie===0)return E[S++]=20971520,E[S++]=20971520,x.bits=1,0;for(_=1;_<ie&&ee[_]===0;_++);for(Y<_&&(Y=_),z=ae=1;z<=15;z++)if(ae<<=1,(ae-=ee[z])<0)return-1;if(0<ae&&(v===0||ie!==1))return-1;for(re[1]=0,z=1;z<15;z++)re[z+1]=re[z]+ee[z];for(K=0;K<y;K++)A[j+K]!==0&&(C[re[A[j+K]]++]=K);if(B=v===0?(R=ye=C,19):v===1?(R=d,ne-=257,ye=m,Ee-=257,256):(R=h,ye=p,-1),z=_,I=S,me=K=q=0,L=-1,N=(be=1<<(G=Y))-1,v===1&&852<be||v===2&&592<be)return 1;for(;;){for(le=z-me,ce=C[K]<B?(F=0,C[K]):C[K]>B?(F=ye[Ee+C[K]],R[ne+C[K]]):(F=96,0),J=1<<z-me,_=w=1<<G;E[I+(q>>me)+(w-=J)]=le<<24|F<<16|ce|0,w!==0;);for(J=1<<z-1;q&J;)J>>=1;if(J!==0?(q&=J-1,q+=J):q=0,K++,--ee[z]==0){if(z===ie)break;z=A[j+C[K]]}if(Y<z&&(q&N)!==L){for(me===0&&(me=Y),I+=_,ae=1<<(G=z-me);G+me<ie&&!((ae-=ee[G+me])<=0);)G++,ae<<=1;if(be+=1<<G,v===1&&852<be||v===2&&592<be)return 1;E[L=q&N]=Y<<24|G<<16|I-S|0}}return q!==0&&(E[I+q]=z-me<<24|64<<16|0),x.bits=Y,0}},{"../utils/common":41}],51:[function(s,r,c){r.exports={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"}},{}],52:[function(s,r,c){var f=s("../utils/common"),d=0,m=1;function h(O){for(var U=O.length;0<=--U;)O[U]=0}var p=0,v=29,A=256,j=A+1+v,y=30,E=19,S=2*j+1,C=15,x=16,J=7,w=256,L=16,N=17,I=18,B=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],le=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],F=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],ce=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],Ae=new Array(2*(j+2));h(Ae);var z=new Array(2*y);h(z);var K=new Array(512);h(K);var _=new Array(256);h(_);var ie=new Array(v);h(ie);var Y,G,me,ae=new Array(y);function be(O,U,de,pe,Z){this.static_tree=O,this.extra_bits=U,this.extra_base=de,this.elems=pe,this.max_length=Z,this.has_stree=O&&O.length}function q(O,U){this.dyn_tree=O,this.max_code=0,this.stat_desc=U}function R(O){return O<256?K[O]:K[256+(O>>>7)]}function ne(O,U){O.pending_buf[O.pending++]=255&U,O.pending_buf[O.pending++]=U>>>8&255}function ee(O,U,de){O.bi_valid>x-de?(O.bi_buf|=U<<O.bi_valid&65535,ne(O,O.bi_buf),O.bi_buf=U>>x-O.bi_valid,O.bi_valid+=de-x):(O.bi_buf|=U<<O.bi_valid&65535,O.bi_valid+=de)}function re(O,U,de){ee(O,de[2*U],de[2*U+1])}function ye(O,U){for(var de=0;de|=1&O,O>>>=1,de<<=1,0<--U;);return de>>>1}function Ee(O,U,de){var pe,Z,he=new Array(C+1),ve=0;for(pe=1;pe<=C;pe++)he[pe]=ve=ve+de[pe-1]<<1;for(Z=0;Z<=U;Z++){var ge=O[2*Z+1];ge!==0&&(O[2*Z]=ye(he[ge]++,ge))}}function xe(O){var U;for(U=0;U<j;U++)O.dyn_ltree[2*U]=0;for(U=0;U<y;U++)O.dyn_dtree[2*U]=0;for(U=0;U<E;U++)O.bl_tree[2*U]=0;O.dyn_ltree[2*w]=1,O.opt_len=O.static_len=0,O.last_lit=O.matches=0}function Se(O){8<O.bi_valid?ne(O,O.bi_buf):0<O.bi_valid&&(O.pending_buf[O.pending++]=O.bi_buf),O.bi_buf=0,O.bi_valid=0}function et(O,U,de,pe){var Z=2*U,he=2*de;return O[Z]<O[he]||O[Z]===O[he]&&pe[U]<=pe[de]}function Ke(O,U,de){for(var pe=O.heap[de],Z=de<<1;Z<=O.heap_len&&(Z<O.heap_len&&et(U,O.heap[Z+1],O.heap[Z],O.depth)&&Z++,!et(U,pe,O.heap[Z],O.depth));)O.heap[de]=O.heap[Z],de=Z,Z<<=1;O.heap[de]=pe}function Et(O,U,de){var pe,Z,he,ve,ge=0;if(O.last_lit!==0)for(;pe=O.pending_buf[O.d_buf+2*ge]<<8|O.pending_buf[O.d_buf+2*ge+1],Z=O.pending_buf[O.l_buf+ge],ge++,pe===0?re(O,Z,U):(re(O,(he=_[Z])+A+1,U),(ve=B[he])!==0&&ee(O,Z-=ie[he],ve),re(O,he=R(--pe),de),(ve=le[he])!==0&&ee(O,pe-=ae[he],ve)),ge<O.last_lit;);re(O,w,U)}function Tt(O,U){var de,pe,Z,he=U.dyn_tree,ve=U.stat_desc.static_tree,ge=U.stat_desc.has_stree,Te=U.stat_desc.elems,Ge=-1;for(O.heap_len=0,O.heap_max=S,de=0;de<Te;de++)he[2*de]!==0?(O.heap[++O.heap_len]=Ge=de,O.depth[de]=0):he[2*de+1]=0;for(;O.heap_len<2;)he[2*(Z=O.heap[++O.heap_len]=Ge<2?++Ge:0)]=1,O.depth[Z]=0,O.opt_len--,ge&&(O.static_len-=ve[2*Z+1]);for(U.max_code=Ge,de=O.heap_len>>1;1<=de;de--)Ke(O,he,de);for(Z=Te;de=O.heap[1],O.heap[1]=O.heap[O.heap_len--],Ke(O,he,1),pe=O.heap[1],O.heap[--O.heap_max]=de,O.heap[--O.heap_max]=pe,he[2*Z]=he[2*de]+he[2*pe],O.depth[Z]=(O.depth[de]>=O.depth[pe]?O.depth[de]:O.depth[pe])+1,he[2*de+1]=he[2*pe+1]=Z,O.heap[1]=Z++,Ke(O,he,1),2<=O.heap_len;);O.heap[--O.heap_max]=O.heap[1],(function(Me,qt){var Ln,Gt,fa,Pe,mt,Yt,nt=qt.dyn_tree,qi=qt.max_code,sr=qt.stat_desc.static_tree,ir=qt.stat_desc.has_stree,Ra=qt.stat_desc.extra_bits,da=qt.stat_desc.extra_base,un=qt.stat_desc.max_length,Ft=0;for(Pe=0;Pe<=C;Pe++)Me.bl_count[Pe]=0;for(nt[2*Me.heap[Me.heap_max]+1]=0,Ln=Me.heap_max+1;Ln<S;Ln++)un<(Pe=nt[2*nt[2*(Gt=Me.heap[Ln])+1]+1]+1)&&(Pe=un,Ft++),nt[2*Gt+1]=Pe,qi<Gt||(Me.bl_count[Pe]++,mt=0,da<=Gt&&(mt=Ra[Gt-da]),Yt=nt[2*Gt],Me.opt_len+=Yt*(Pe+mt),ir&&(Me.static_len+=Yt*(sr[2*Gt+1]+mt)));if(Ft!==0){do{for(Pe=un-1;Me.bl_count[Pe]===0;)Pe--;Me.bl_count[Pe]--,Me.bl_count[Pe+1]+=2,Me.bl_count[un]--,Ft-=2}while(0<Ft);for(Pe=un;Pe!==0;Pe--)for(Gt=Me.bl_count[Pe];Gt!==0;)qi<(fa=Me.heap[--Ln])||(nt[2*fa+1]!==Pe&&(Me.opt_len+=(Pe-nt[2*fa+1])*nt[2*fa],nt[2*fa+1]=Pe),Gt--)}})(O,U),Ee(he,Ge,O.bl_count)}function b(O,U,de){var pe,Z,he=-1,ve=U[1],ge=0,Te=7,Ge=4;for(ve===0&&(Te=138,Ge=3),U[2*(de+1)+1]=65535,pe=0;pe<=de;pe++)Z=ve,ve=U[2*(pe+1)+1],++ge<Te&&Z===ve||(ge<Ge?O.bl_tree[2*Z]+=ge:Z!==0?(Z!==he&&O.bl_tree[2*Z]++,O.bl_tree[2*L]++):ge<=10?O.bl_tree[2*N]++:O.bl_tree[2*I]++,he=Z,Ge=(ge=0)===ve?(Te=138,3):Z===ve?(Te=6,3):(Te=7,4))}function oe(O,U,de){var pe,Z,he=-1,ve=U[1],ge=0,Te=7,Ge=4;for(ve===0&&(Te=138,Ge=3),pe=0;pe<=de;pe++)if(Z=ve,ve=U[2*(pe+1)+1],!(++ge<Te&&Z===ve)){if(ge<Ge)for(;re(O,Z,O.bl_tree),--ge!=0;);else Z!==0?(Z!==he&&(re(O,Z,O.bl_tree),ge--),re(O,L,O.bl_tree),ee(O,ge-3,2)):ge<=10?(re(O,N,O.bl_tree),ee(O,ge-3,3)):(re(O,I,O.bl_tree),ee(O,ge-11,7));he=Z,Ge=(ge=0)===ve?(Te=138,3):Z===ve?(Te=6,3):(Te=7,4)}}h(ae);var W=!1;function M(O,U,de,pe){ee(O,(p<<1)+(pe?1:0),3),(function(Z,he,ve,ge){Se(Z),ne(Z,ve),ne(Z,~ve),f.arraySet(Z.pending_buf,Z.window,he,ve,Z.pending),Z.pending+=ve})(O,U,de)}c._tr_init=function(O){W||((function(){var U,de,pe,Z,he,ve=new Array(C+1);for(Z=pe=0;Z<v-1;Z++)for(ie[Z]=pe,U=0;U<1<<B[Z];U++)_[pe++]=Z;for(_[pe-1]=Z,Z=he=0;Z<16;Z++)for(ae[Z]=he,U=0;U<1<<le[Z];U++)K[he++]=Z;for(he>>=7;Z<y;Z++)for(ae[Z]=he<<7,U=0;U<1<<le[Z]-7;U++)K[256+he++]=Z;for(de=0;de<=C;de++)ve[de]=0;for(U=0;U<=143;)Ae[2*U+1]=8,U++,ve[8]++;for(;U<=255;)Ae[2*U+1]=9,U++,ve[9]++;for(;U<=279;)Ae[2*U+1]=7,U++,ve[7]++;for(;U<=287;)Ae[2*U+1]=8,U++,ve[8]++;for(Ee(Ae,j+1,ve),U=0;U<y;U++)z[2*U+1]=5,z[2*U]=ye(U,5);Y=new be(Ae,B,A+1,j,C),G=new be(z,le,0,y,C),me=new be(new Array(0),F,0,E,J)})(),W=!0),O.l_desc=new q(O.dyn_ltree,Y),O.d_desc=new q(O.dyn_dtree,G),O.bl_desc=new q(O.bl_tree,me),O.bi_buf=0,O.bi_valid=0,xe(O)},c._tr_stored_block=M,c._tr_flush_block=function(O,U,de,pe){var Z,he,ve=0;0<O.level?(O.strm.data_type===2&&(O.strm.data_type=(function(ge){var Te,Ge=4093624447;for(Te=0;Te<=31;Te++,Ge>>>=1)if(1&Ge&&ge.dyn_ltree[2*Te]!==0)return d;if(ge.dyn_ltree[18]!==0||ge.dyn_ltree[20]!==0||ge.dyn_ltree[26]!==0)return m;for(Te=32;Te<A;Te++)if(ge.dyn_ltree[2*Te]!==0)return m;return d})(O)),Tt(O,O.l_desc),Tt(O,O.d_desc),ve=(function(ge){var Te;for(b(ge,ge.dyn_ltree,ge.l_desc.max_code),b(ge,ge.dyn_dtree,ge.d_desc.max_code),Tt(ge,ge.bl_desc),Te=E-1;3<=Te&&ge.bl_tree[2*ce[Te]+1]===0;Te--);return ge.opt_len+=3*(Te+1)+5+5+4,Te})(O),Z=O.opt_len+3+7>>>3,(he=O.static_len+3+7>>>3)<=Z&&(Z=he)):Z=he=de+5,de+4<=Z&&U!==-1?M(O,U,de,pe):O.strategy===4||he===Z?(ee(O,2+(pe?1:0),3),Et(O,Ae,z)):(ee(O,4+(pe?1:0),3),(function(ge,Te,Ge,Me){var qt;for(ee(ge,Te-257,5),ee(ge,Ge-1,5),ee(ge,Me-4,4),qt=0;qt<Me;qt++)ee(ge,ge.bl_tree[2*ce[qt]+1],3);oe(ge,ge.dyn_ltree,Te-1),oe(ge,ge.dyn_dtree,Ge-1)})(O,O.l_desc.max_code+1,O.d_desc.max_code+1,ve+1),Et(O,O.dyn_ltree,O.dyn_dtree)),xe(O),pe&&Se(O)},c._tr_tally=function(O,U,de){return O.pending_buf[O.d_buf+2*O.last_lit]=U>>>8&255,O.pending_buf[O.d_buf+2*O.last_lit+1]=255&U,O.pending_buf[O.l_buf+O.last_lit]=255&de,O.last_lit++,U===0?O.dyn_ltree[2*de]++:(O.matches++,U--,O.dyn_ltree[2*(_[de]+A+1)]++,O.dyn_dtree[2*R(U)]++),O.last_lit===O.lit_bufsize-1},c._tr_align=function(O){ee(O,2,3),re(O,w,Ae),(function(U){U.bi_valid===16?(ne(U,U.bi_buf),U.bi_buf=0,U.bi_valid=0):8<=U.bi_valid&&(U.pending_buf[U.pending++]=255&U.bi_buf,U.bi_buf>>=8,U.bi_valid-=8)})(O)}},{"../utils/common":41}],53:[function(s,r,c){r.exports=function(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}},{}],54:[function(s,r,c){(function(f){(function(d,m){if(!d.setImmediate){var h,p,v,A,j=1,y={},E=!1,S=d.document,C=Object.getPrototypeOf&&Object.getPrototypeOf(d);C=C&&C.setTimeout?C:d,h={}.toString.call(d.process)==="[object process]"?function(L){process.nextTick(function(){J(L)})}:(function(){if(d.postMessage&&!d.importScripts){var L=!0,N=d.onmessage;return d.onmessage=function(){L=!1},d.postMessage("","*"),d.onmessage=N,L}})()?(A="setImmediate$"+Math.random()+"$",d.addEventListener?d.addEventListener("message",w,!1):d.attachEvent("onmessage",w),function(L){d.postMessage(A+L,"*")}):d.MessageChannel?((v=new MessageChannel).port1.onmessage=function(L){J(L.data)},function(L){v.port2.postMessage(L)}):S&&"onreadystatechange"in S.createElement("script")?(p=S.documentElement,function(L){var N=S.createElement("script");N.onreadystatechange=function(){J(L),N.onreadystatechange=null,p.removeChild(N),N=null},p.appendChild(N)}):function(L){setTimeout(J,0,L)},C.setImmediate=function(L){typeof L!="function"&&(L=new Function(""+L));for(var N=new Array(arguments.length-1),I=0;I<N.length;I++)N[I]=arguments[I+1];var B={callback:L,args:N};return y[j]=B,h(j),j++},C.clearImmediate=x}function x(L){delete y[L]}function J(L){if(E)setTimeout(J,0,L);else{var N=y[L];if(N){E=!0;try{(function(I){var B=I.callback,le=I.args;switch(le.length){case 0:B();break;case 1:B(le[0]);break;case 2:B(le[0],le[1]);break;case 3:B(le[0],le[1],le[2]);break;default:B.apply(m,le)}})(N)}finally{x(L),E=!1}}}}function w(L){L.source===d&&typeof L.data=="string"&&L.data.indexOf(A)===0&&J(+L.data.slice(A.length))}})(typeof self>"u"?f===void 0?this:f:self)}).call(this,typeof ua<"u"?ua:typeof self<"u"?self:typeof window<"u"?window:{})},{}]},{},[10])(10)})})(wo)),wo.exports}var j_=__();const S_=ko(j_);var Pl={exports:{}},x_=Pl.exports,Rp;function E_(){return Rp||(Rp=1,(function(u,l){(function(s,r){r()})(x_,function(){function s(p,v){return typeof v>"u"?v={autoBom:!1}:typeof v!="object"&&(console.warn("Deprecated: Expected third argument to be a object"),v={autoBom:!v}),v.autoBom&&/^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(p.type)?new Blob(["\uFEFF",p],{type:p.type}):p}function r(p,v,A){var j=new XMLHttpRequest;j.open("GET",p),j.responseType="blob",j.onload=function(){h(j.response,v,A)},j.onerror=function(){console.error("could not download file")},j.send()}function c(p){var v=new XMLHttpRequest;v.open("HEAD",p,!1);try{v.send()}catch{}return 200<=v.status&&299>=v.status}function f(p){try{p.dispatchEvent(new MouseEvent("click"))}catch{var v=document.createEvent("MouseEvents");v.initMouseEvent("click",!0,!0,window,0,0,0,80,20,!1,!1,!1,!1,0,null),p.dispatchEvent(v)}}var d=typeof window=="object"&&window.window===window?window:typeof self=="object"&&self.self===self?self:typeof ua=="object"&&ua.global===ua?ua:void 0,m=d.navigator&&/Macintosh/.test(navigator.userAgent)&&/AppleWebKit/.test(navigator.userAgent)&&!/Safari/.test(navigator.userAgent),h=d.saveAs||(typeof window!="object"||window!==d?function(){}:"download"in HTMLAnchorElement.prototype&&!m?function(p,v,A){var j=d.URL||d.webkitURL,y=document.createElement("a");v=v||p.name||"download",y.download=v,y.rel="noopener",typeof p=="string"?(y.href=p,y.origin===location.origin?f(y):c(y.href)?r(p,v,A):f(y,y.target="_blank")):(y.href=j.createObjectURL(p),setTimeout(function(){j.revokeObjectURL(y.href)},4e4),setTimeout(function(){f(y)},0))}:"msSaveOrOpenBlob"in navigator?function(p,v,A){if(v=v||p.name||"download",typeof p!="string")navigator.msSaveOrOpenBlob(s(p,A),v);else if(c(p))r(p,v,A);else{var j=document.createElement("a");j.href=p,j.target="_blank",setTimeout(function(){f(j)})}}:function(p,v,A,j){if(j=j||open("","_blank"),j&&(j.document.title=j.document.body.innerText="downloading..."),typeof p=="string")return r(p,v,A);var y=p.type==="application/octet-stream",E=/constructor/i.test(d.HTMLElement)||d.safari,S=/CriOS\/[\d]+/.test(navigator.userAgent);if((S||y&&E||m)&&typeof FileReader<"u"){var C=new FileReader;C.onloadend=function(){var w=C.result;w=S?w:w.replace(/^data:[^;]*;/,"data:attachment/file;"),j?j.location.href=w:location=w,j=null},C.readAsDataURL(p)}else{var x=d.URL||d.webkitURL,J=x.createObjectURL(p);j?j.location=J:location.href=J,j=null,setTimeout(function(){x.revokeObjectURL(J)},4e4)}});d.saveAs=h.saveAs=h,u.exports=h})})(Pl)),Pl.exports}var T_=E_();function q_({music:u,children:l}){const[s,r]=$.useState(!1),{t:c}=xt(),f=[{url:u.coverUrl,name:u.coverUrl.split("/").pop()||"cover.png"}];u.tracks.forEach(m=>{f.push({url:m.fileUrl,name:m.name+".flac"})}),console.log(f);const d=async()=>{r(!0);const m=new S_;try{const h=f.map(async v=>{const A=await fetch(v.url);if(!A.ok)throw new Error(`Erreur lors de la récupération de ${v.name}`);const j=await A.blob();m.file(v.name,j)});await Promise.all(h);const p=await m.generateAsync({type:"blob"});T_.saveAs(p,"stemcorp.zip")}catch(h){console.error("Erreur lors de la création du ZIP :",h)}finally{r(!1)}};return te.jsx("button",{className:"download-zip-button","aria-label":c("song.download",{title:u.title}),"aria-busy":s,onClick:d,disabled:s,children:l})}const C_=({song:u})=>{const{t:l}=xt(),s={spotify:te.jsx(c_,{className:"platform-icon"}),applemusic:te.jsx(v_,{className:"platform-icon"}),deezer:te.jsx(m_,{className:"platform-icon"}),youtube:te.jsx(A_,{className:"platform-icon"}),soundcloud:te.jsx(f_,{className:"platform-icon"})};return te.jsxs("div",{className:"song-pages-layout",children:[te.jsxs("div",{className:"main-data",children:[te.jsxs("div",{className:"song-info",children:[te.jsx("img",{src:u.coverUrl,alt:l("song.coverAlt",{title:u.title}),className:"cover-image"}),te.jsx("div",{className:"song-details",children:te.jsxs("div",{className:"song-text-info",children:[te.jsx("h1",{className:"song-title",children:u.title}),te.jsx("p",{className:"song-type",children:l(`musicType.${u.type.toLowerCase()}`)})]})})]}),te.jsxs("div",{className:"platforms",children:[Object.entries(u.platforms).map(([r,c])=>te.jsx(ln,{to:c,target:"_blank",rel:"noopener noreferrer",className:"platform-link",children:s[r.toLowerCase()]||r},r)),te.jsx(q_,{music:u,children:te.jsx(y_,{className:"platform-icon"})})]})]}),te.jsx("div",{className:"bottom-section",children:R_(u)})]})},J_=({lyrics:u})=>{const{t:l}=xt();return te.jsxs("div",{className:"lyrics-container",children:[te.jsx("h2",{children:l("song.lyrics")}),te.jsx("pre",{className:"lyrics",children:u})]})},w_=({parent:u})=>{const{t:l}=xt(),s=u.tracks.map(r=>r.name);return te.jsxs("div",{className:"track-list-container",children:[te.jsx("h2",{children:l("song.trackList")}),te.jsx("div",{className:"track-list",children:s.map((r,c)=>(r=No(r),te.jsx(ln,{to:ar(r,We.SINGLE,u.title,u.type),className:"track",children:r},c)))})]})},O_=()=>{const{t:u}=xt();return te.jsx("p",{className:"no-lyrics",children:u("song.noLyrics")})},R_=u=>u.type!=="Single"?te.jsx(w_,{parent:u}):u.tracks[0].lyrics?te.jsx(J_,{lyrics:u.tracks[0].lyrics}):te.jsx(O_,{});function M_(){const{parentType:u,parentTitle:l,type:s,title:r}=$A(),c=Vo(),{t:f}=xt(),d=()=>te.jsx("div",{className:"song-not-found",children:te.jsx("h1",{children:f("song.notFound")})}),m=p=>{switch(p){case We.ALBUM.toLowerCase():return We.ALBUM;case We.EP.toLowerCase():return We.EP;case We.SINGLE.toLowerCase():return We.SINGLE;default:throw"Type incorecte : "+p}};if(!s)return console.error("Type not found"),d();let h;if(!l||!u)h=c.musics.get(m(s))?.find(p=>p.title.toLowerCase()===r?.toLowerCase());else{const p=c.musics.get(m(u))?.find(A=>A.title.toLowerCase()===l?.toLowerCase());if(!p)return d();const v=p?.tracks.find(A=>No(A.name).toLowerCase()===r?.toLowerCase());v&&(h={title:No(v.name),coverUrl:p.coverUrl,platforms:p.platforms,type:We.SINGLE,releaseDate:p.releaseDate,tracks:[v],available:p.available})}return h?te.jsx("div",{className:"song-pages-detail",children:te.jsx(C_,{song:h})}):(console.error("Song not found"),d())}function z_({song:u}){return te.jsxs(ln,{to:ar(u.title,u.type),className:"song-card",children:[te.jsx("div",{className:"song-cover-wrapper",children:te.jsx("img",{src:u.coverUrl,alt:u.title,className:"song-cover"})}),te.jsx("div",{className:"song-info",children:te.jsx("h3",{className:"song-title",children:u.title})})]})}const mn={All:"All",Album:We.ALBUM,Single:We.SINGLE,EP:We.EP};function D_({currentType:u}){const{loading:l,musics:s}=Vo(),{t:r}=xt();if(l)return te.jsx("div",{className:"loading",children:r("common.loading")});const c=u===mn.All?Array.from(s.values()).flat().sort((f,d)=>{const m=d?.releaseDate?new Date(d.releaseDate).getTime():0,h=f?.releaseDate?new Date(f.releaseDate).getTime():0;return m-h}):s.get(u)||[];return c.length===0?te.jsx("div",{className:"no-songs",children:r("songs.noneFound")}):te.jsx("div",{className:"songs-grid",children:c.map(f=>te.jsx(z_,{song:f},f.title))})}function L_({value:u,onChange:l}){const{t:s}=xt();return te.jsxs("div",{className:"type-selector",children:[te.jsx("button",{className:u===mn.All?"active":"",onClick:()=>l(mn.All),children:s("filter.all")}),te.jsx("button",{className:u===mn.Album?"active":"",onClick:()=>l(mn.Album),children:s("filter.album")}),te.jsx("button",{className:u===mn.Single?"active":"",onClick:()=>l(mn.Single),children:s("filter.single")}),te.jsx("button",{className:u===mn.EP?"active":"",onClick:()=>l(mn.EP),children:s("filter.ep")})]})}function N_(){const[u,l]=$.useState(mn.All);return te.jsxs("div",{className:"songs-list-with-selector",children:[te.jsx(L_,{value:u,onChange:l}),te.jsx(D_,{currentType:u})]})}function k_(u){return tn({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M64 32C28.7 32 0 60.7 0 96V416c0 35.3 28.7 64 64 64H384c35.3 0 64-28.7 64-64V96c0-35.3-28.7-64-64-64H64zm297.1 84L257.3 234.6 379.4 396H283.8L209 298.1 123.3 396H75.8l111-126.9L69.7 116h98l67.7 89.5L313.6 116h47.5zM323.3 367.6L153.4 142.9H125.1L296.9 367.6h26.3z"},child:[]}]})(u)}function B_(){const{t:u}=xt();return te.jsxs("div",{className:"contact-page",children:[te.jsxs("div",{className:"contact-business contact-container",children:[te.jsx("h1",{children:u("contact.business")}),te.jsx("div",{className:"contact-info",children:te.jsxs("p",{children:[u("contact.email")," ",te.jsx("a",{href:"mailto:lilstempro@gmail.com",children:"lilstempro@gmail.com"})]})})]}),te.jsxs("div",{className:"reseaux-sociaux contact-container",children:[te.jsx("h1",{children:u("contact.social")}),te.jsxs("div",{className:"contact-info",children:[te.jsx("p",{children:te.jsx("a",{href:"https://www.instagram.com/stem_dotcom/",target:"_blank",rel:"noopener noreferrer",children:te.jsxs("span",{className:"social-icon-and-text",children:[te.jsx(d_,{}),"Instagram"]})})}),te.jsx("p",{children:te.jsx("a",{href:"https://x.com/lil_stem",target:"_blank",rel:"noopener noreferrer",children:te.jsxs("span",{className:"social-icon-and-text",children:[te.jsx(k_,{}),"X"]})})}),te.jsx("p",{children:te.jsx("a",{href:"https://www.tiktok.com/@stem_dotcom?_r=1&_t=ZN-951PepPPeMw",target:"_blank",rel:"noopener noreferrer",children:te.jsxs("span",{className:"social-icon-and-text",children:[te.jsx(b_,{}),"TikTok"]})})})]})]})]})}const U_=()=>te.jsxs(m0,{children:[te.jsx(bs,{path:"/",element:te.jsx(wp,{})}),te.jsx(bs,{path:"/all-songs",element:te.jsx(N_,{})}),te.jsx(bs,{path:"/contact",element:te.jsx(B_,{})}),te.jsx(bs,{path:"/songs/:parentType?/:parentTitle?/:type/:title",element:te.jsx(M_,{})}),te.jsx(bs,{path:"*",element:te.jsx(wp,{})})]});function H_(){const{i18n:u}=xt(),{pathname:l}=ca();return $.useEffect(()=>{document.documentElement.lang=u.resolvedLanguage||"fr"},[u.resolvedLanguage]),$.useEffect(()=>{window.scrollTo(0,0)},[l]),te.jsxs("main",{children:[te.jsx(Ib,{}),te.jsx("div",{className:"app-content",children:te.jsx(U_,{})}),te.jsx(Kb,{})]})}const{slice:G_,forEach:Y_}=[];function F_(u){return Y_.call(G_.call(arguments,1),l=>{if(l)for(const s in l)u[s]===void 0&&(u[s]=l[s])}),u}function Qo(u){try{return decodeURIComponent(u)}catch{return u}}function V_(u){return typeof u=="string"&&/^[A-Za-z0-9_@.-]{1,128}$/.test(u)&&u.indexOf("..")<0&&["__proto__","constructor","prototype"].indexOf(u)<0}const Mp=/^[\u0009\u0020-\u007e\u0080-\u00ff]+$/,Q_=(u,l,s={path:"/"})=>{const r=s,c=encodeURIComponent(l);let f=`${u}=${c}`;if(r.maxAge>0){const d=r.maxAge-0;if(Number.isNaN(d))throw new Error("maxAge should be a Number");f+=`; Max-Age=${Math.floor(d)}`}if(r.domain){if(!Mp.test(r.domain))throw new TypeError("option domain is invalid");f+=`; Domain=${r.domain}`}if(r.path){if(!Mp.test(r.path))throw new TypeError("option path is invalid");f+=`; Path=${r.path}`}if(r.expires){if(typeof r.expires.toUTCString!="function")throw new TypeError("option expires is invalid");f+=`; Expires=${r.expires.toUTCString()}`}if(r.httpOnly&&(f+="; HttpOnly"),r.secure&&(f+="; Secure"),r.sameSite)switch(typeof r.sameSite=="string"?r.sameSite.toLowerCase():r.sameSite){case!0:f+="; SameSite=Strict";break;case"lax":f+="; SameSite=Lax";break;case"strict":f+="; SameSite=Strict";break;case"none":f+="; SameSite=None";break;default:throw new TypeError("option sameSite is invalid")}return r.partitioned&&(f+="; Partitioned"),f},zp={create(u,l,s,r,c={path:"/",sameSite:"strict"}){s&&(c.expires=new Date,c.expires.setTime(c.expires.getTime()+s*60*1e3)),r&&(c.domain=r),document.cookie=Q_(u,l,c)},read(u){const l=`${u}=`,s=document.cookie.split(";");for(let r=0;r<s.length;r++){let c=s[r];for(;c.charAt(0)===" ";)c=c.substring(1,c.length);if(c.indexOf(l)===0)return Qo(c.substring(l.length,c.length))}return null},remove(u,l){this.create(u,"",-1,l)}};var Z_={name:"cookie",lookup({lookupCookie:u}){if(u&&typeof document<"u")return zp.read(u)||void 0},cacheUserLanguage(u,{lookupCookie:l,cookieMinutes:s,cookieDomain:r,cookieOptions:c}){l&&typeof document<"u"&&zp.create(l,u,s,r,c)}},P_={name:"querystring",lookup({lookupQuerystring:u}){let l;if(typeof window<"u"){let{search:s}=window.location;!window.location.search&&window.location.hash?.indexOf("?")>-1&&(s=window.location.hash.substring(window.location.hash.indexOf("?")));const c=s.substring(1).split("&");for(let f=0;f<c.length;f++){const d=c[f].indexOf("=");d>0&&c[f].substring(0,d)===u&&(l=Qo(c[f].substring(d+1)))}}return l}},I_={name:"hash",lookup({lookupHash:u,lookupFromHashIndex:l}){let s;if(typeof window<"u"){const{hash:r}=window.location;if(r&&r.length>2){const c=r.substring(1);if(u){const f=c.split("&");for(let d=0;d<f.length;d++){const m=f[d].indexOf("=");m>0&&f[d].substring(0,m)===u&&(s=Qo(f[d].substring(m+1)))}}if(s)return s;if(!s&&l>-1){const f=r.match(/\/([a-zA-Z][a-zA-Z0-9-]*)?/g);return Array.isArray(f)?f[typeof l=="number"?l:0]?.replace("/",""):void 0}}}return s}};let vs=null;const Dp=()=>{if(vs!==null)return vs;try{if(vs=typeof window<"u"&&window.localStorage!==null,!vs)return!1;const u="i18next.translate.boo";window.localStorage.setItem(u,"foo"),window.localStorage.removeItem(u)}catch{vs=!1}return vs};var K_={name:"localStorage",lookup({lookupLocalStorage:u}){if(u&&Dp())return window.localStorage.getItem(u)||void 0},cacheUserLanguage(u,{lookupLocalStorage:l}){l&&Dp()&&window.localStorage.setItem(l,u)}};let As=null;const Lp=()=>{if(As!==null)return As;try{if(As=typeof window<"u"&&window.sessionStorage!==null,!As)return!1;const u="i18next.translate.boo";window.sessionStorage.setItem(u,"foo"),window.sessionStorage.removeItem(u)}catch{As=!1}return As};var X_={name:"sessionStorage",lookup({lookupSessionStorage:u}){if(u&&Lp())return window.sessionStorage.getItem(u)||void 0},cacheUserLanguage(u,{lookupSessionStorage:l}){l&&Lp()&&window.sessionStorage.setItem(l,u)}},$_={name:"navigator",lookup(u){const l=[];if(typeof navigator<"u"){const{languages:s,userLanguage:r,language:c}=navigator;if(s)for(let f=0;f<s.length;f++)l.push(s[f]);r&&l.push(r),c&&l.push(c)}return l.length>0?l:void 0}},W_={name:"htmlTag",lookup({htmlTag:u}){let l;const s=u||(typeof document<"u"?document.documentElement:null);return s&&typeof s.getAttribute=="function"&&(l=s.getAttribute("lang")),l}},ej={name:"path",lookup({lookupFromPathIndex:u}){if(typeof window>"u")return;const l=window.location.pathname.match(/\/([a-zA-Z][a-zA-Z0-9-]*)?/g);return Array.isArray(l)?l[typeof u=="number"?u:0]?.replace("/",""):void 0}},tj={name:"subdomain",lookup({lookupFromSubdomainIndex:u}){const l=typeof u=="number"?u:0,s=typeof window<"u"&&window.location?.hostname?.split(".").slice(l).join("."),r=s&&s.match(/^(\w{2,5}(?:-(?:[a-z]{4}|[a-z]{2}|\d{3}))*)\.(([a-z0-9-]{1,63}\.[a-z]{2,6})|localhost)/i);if(r)return r[1]}};let Ph=!1;try{document.cookie,Ph=!0}catch{}const Ih=["querystring","cookie","localStorage","sessionStorage","navigator","htmlTag"];Ph||Ih.splice(1,1);const nj=()=>({order:Ih,lookupQuerystring:"lng",lookupCookie:"i18next",lookupLocalStorage:"i18nextLng",lookupSessionStorage:"i18nextLng",caches:["localStorage"],excludeCacheFor:["cimode"],convertDetectedLanguage:u=>u});class Kh{constructor(l,s={}){this.type="languageDetector",this.detectors={},this.init(l,s)}init(l={languageUtils:{}},s={},r={}){this.services=l,this.options=F_(s,this.options||{},nj()),typeof this.options.convertDetectedLanguage=="string"&&this.options.convertDetectedLanguage.indexOf("15897")>-1&&(this.options.convertDetectedLanguage=c=>c.replace("-","_")),this.options.lookupFromUrlIndex&&(this.options.lookupFromPathIndex=this.options.lookupFromUrlIndex),this.i18nOptions=r,this.addDetector(Z_),this.addDetector(P_),this.addDetector(K_),this.addDetector(X_),this.addDetector($_),this.addDetector(W_),this.addDetector(ej),this.addDetector(tj),this.addDetector(I_)}addDetector(l){return this.detectors[l.name]=l,this}detect(l=this.options.order){let s=[];return l.forEach(r=>{if(this.detectors[r]){let c=this.detectors[r].lookup(this.options);c&&typeof c=="string"&&(c=[c]),c&&(s=s.concat(c))}}),s=s.filter(r=>V_(r)).map(r=>this.options.convertDetectedLanguage(r)),this.services&&this.services.languageUtils&&this.services.languageUtils.getBestMatchFromCodes?s:s.length>0?s[0]:null}cacheUserLanguage(l,s=this.options.caches){s&&(this.options.excludeCacheFor&&this.options.excludeCacheFor.indexOf(l)>-1||s.forEach(r=>{this.detectors[r]&&this.detectors[r].cacheUserLanguage(l,this.options)}))}}Kh.type="languageDetector";const aj={latestRelease:"Latest release",home:"Home",allSongs:"All releases",contact:"Contact",openMenu:"Open menu",closeMenu:"Close menu",logoAlt:"StemCorp logo"},sj={label:"Language",switchToFrench:"Switch to French",switchToEnglish:"Switch to English"},ij={all:"All",album:"Album",single:"Single",ep:"EP"},lj={loading:"Loading..."},rj={noneFound:"No releases found."},uj={label:"Back to top"},oj={notFound:"Release not found",coverAlt:"{{title}} cover",lyrics:"Lyrics",trackList:"Track List",noLyrics:"Lyrics are not available.",download:"Download {{title}}"},cj={album:"Album",single:"Single",ep:"EP"},fj={business:"Business / Production:",email:"Email:",social:"Social media:"},dj={copyright:"© {{year}} StemCorp. All rights reserved."},mj={navigation:aj,language:sj,filter:ij,common:lj,songs:rj,scrollToTop:uj,song:oj,musicType:cj,contact:fj,footer:dj},pj={latestRelease:"Dernière sortie",home:"Accueil",allSongs:"Tous les titres",contact:"Contact",openMenu:"Ouvrir le menu",closeMenu:"Fermer le menu",logoAlt:"Logo StemCorp"},hj={label:"Langue",switchToFrench:"Passer en français",switchToEnglish:"Passer en anglais"},gj={all:"Tout",album:"Album",single:"Single",ep:"EP"},vj={loading:"Chargement..."},Aj={noneFound:"Aucun titre trouvé."},bj={label:"Revenir en haut"},yj={notFound:"Titre introuvable",coverAlt:"Pochette de {{title}}",lyrics:"Paroles",trackList:"Liste des pistes",noLyrics:"Aucune parole disponible.",download:"Télécharger {{title}}"},_j={album:"Album",single:"Single",ep:"EP"},jj={business:"Professionnel / Production :",email:"E-mail :",social:"Réseaux sociaux :"},Sj={copyright:"© {{year}} StemCorp. Tous droits réservés."},xj={navigation:pj,language:hj,filter:gj,common:vj,songs:Aj,scrollToTop:bj,song:yj,musicType:_j,contact:jj,footer:Sj};St.use(Kh).use(Db).init({resources:{en:{translation:mj},fr:{translation:xj}},fallbackLng:"fr",supportedLngs:["en","fr"],load:"languageOnly",interpolation:{escapeValue:!1},detection:{order:["localStorage","navigator"],lookupLocalStorage:"stemcorp-language",caches:["localStorage"]},react:{useSuspense:!1}});function Ej({children:u}){const[l,s]=$.useState(new Map([[We.ALBUM,[]],[We.EP,[]],[We.SINGLE,[]]])),[r,c]=$.useState(!0);return $.useEffect(()=>{Zh().then(f=>{const d=new Map([[We.ALBUM,[]],[We.EP,[]],[We.SINGLE,[]]]);f.forEach(m=>{d.get(m.type)?.push(m)}),s(d),c(!1)})},[]),te.jsx(th.Provider,{value:{musics:l,loading:r},children:u})}yA.createRoot(document.getElementById("root")).render(te.jsx(oa.StrictMode,{children:te.jsx(L0,{children:te.jsx(Ej,{children:te.jsx(H_,{})})})}));

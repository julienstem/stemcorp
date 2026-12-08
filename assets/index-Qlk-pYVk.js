(function(){const i=document.createElement("link").relList;if(i&&i.supports&&i.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))u(c);new MutationObserver(c=>{for(const f of c)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&u(d)}).observe(document,{childList:!0,subtree:!0});function s(c){const f={};return c.integrity&&(f.integrity=c.integrity),c.referrerPolicy&&(f.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?f.credentials="include":c.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function u(c){if(c.ep)return;c.ep=!0;const f=s(c);fetch(c.href,f)}})();var ua=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function Uo(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var _o={exports:{}},hi={};var Qm;function hA(){if(Qm)return hi;Qm=1;var r=Symbol.for("react.transitional.element"),i=Symbol.for("react.fragment");function s(u,c,f){var d=null;if(f!==void 0&&(d=""+f),c.key!==void 0&&(d=""+c.key),"key"in c){f={};for(var m in c)m!=="key"&&(f[m]=c[m])}else f=c;return c=f.ref,{$$typeof:r,type:u,key:d,ref:c!==void 0?c:null,props:f}}return hi.Fragment=i,hi.jsx=s,hi.jsxs=s,hi}var Pm;function gA(){return Pm||(Pm=1,_o.exports=hA()),_o.exports}var Y=gA(),jo={exports:{}},Je={};var Zm;function vA(){if(Zm)return Je;Zm=1;var r=Symbol.for("react.transitional.element"),i=Symbol.for("react.portal"),s=Symbol.for("react.fragment"),u=Symbol.for("react.strict_mode"),c=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),m=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),A=Symbol.for("react.activity"),_=Symbol.iterator;function b(C){return C===null||typeof C!="object"?null:(C=_&&C[_]||C["@@iterator"],typeof C=="function"?C:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,q={};function x(C,R,ae){this.props=C,this.context=R,this.refs=q,this.updater=ae||E}x.prototype.isReactComponent={},x.prototype.setState=function(C,R){if(typeof C!="object"&&typeof C!="function"&&C!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,C,R,"setState")},x.prototype.forceUpdate=function(C){this.updater.enqueueForceUpdate(this,C,"forceUpdate")};function w(){}w.prototype=x.prototype;function J(C,R,ae){this.props=C,this.context=R,this.refs=q,this.updater=ae||E}var M=J.prototype=new w;M.constructor=J,S(M,x.prototype),M.isPureReactComponent=!0;var L=Array.isArray;function Z(){}var B={H:null,A:null,T:null,S:null},te=Object.prototype.hasOwnProperty;function V(C,R,ae){var ne=ae.ref;return{$$typeof:r,type:C,key:R,ref:ne!==void 0?ne:null,props:ae}}function ce(C,R){return V(C.type,R,C.props)}function Ae(C){return typeof C=="object"&&C!==null&&C.$$typeof===r}function D(C){var R={"=":"=0",":":"=2"};return"$"+C.replace(/[=:]/g,function(ae){return R[ae]})}var $=/\/+/g;function j(C,R){return typeof C=="object"&&C!==null&&C.key!=null?D(""+C.key):R.toString(36)}function le(C){switch(C.status){case"fulfilled":return C.value;case"rejected":throw C.reason;default:switch(typeof C.status=="string"?C.then(Z,Z):(C.status="pending",C.then(function(R){C.status==="pending"&&(C.status="fulfilled",C.value=R)},function(R){C.status==="pending"&&(C.status="rejected",C.reason=R)})),C.status){case"fulfilled":return C.value;case"rejected":throw C.reason}}throw C}function F(C,R,ae,ne,re){var be=typeof C;(be==="undefined"||be==="boolean")&&(C=null);var Ee=!1;if(C===null)Ee=!0;else switch(be){case"bigint":case"string":case"number":Ee=!0;break;case"object":switch(C.$$typeof){case r:case i:Ee=!0;break;case v:return Ee=C._init,F(Ee(C._payload),R,ae,ne,re)}}if(Ee)return re=re(C),Ee=ne===""?"."+j(C,0):ne,L(re)?(ae="",Ee!=null&&(ae=Ee.replace($,"$&/")+"/"),F(re,R,ae,"",function(et){return et})):re!=null&&(Ae(re)&&(re=ce(re,ae+(re.key==null||C&&C.key===re.key?"":(""+re.key).replace($,"$&/")+"/")+Ee)),R.push(re)),1;Ee=0;var xe=ne===""?".":ne+":";if(L(C))for(var Se=0;Se<C.length;Se++)ne=C[Se],be=xe+j(ne,Se),Ee+=F(ne,R,ae,be,re);else if(Se=b(C),typeof Se=="function")for(C=Se.call(C),Se=0;!(ne=C.next()).done;)ne=ne.value,be=xe+j(ne,Se++),Ee+=F(ne,R,ae,be,re);else if(be==="object"){if(typeof C.then=="function")return F(le(C),R,ae,ne,re);throw R=String(C),Error("Objects are not valid as a React child (found: "+(R==="[object Object]"?"object with keys {"+Object.keys(C).join(", ")+"}":R)+"). If you meant to render a collection of children, use an array instead.")}return Ee}function G(C,R,ae){if(C==null)return C;var ne=[],re=0;return F(C,ne,"","",function(be){return R.call(ae,be,re++)}),ne}function me(C){if(C._status===-1){var R=C._result;R=R(),R.then(function(ae){(C._status===0||C._status===-1)&&(C._status=1,C._result=ae)},function(ae){(C._status===0||C._status===-1)&&(C._status=2,C._result=ae)}),C._status===-1&&(C._status=0,C._result=R)}if(C._status===1)return C._result.default;throw C._result}var se=typeof reportError=="function"?reportError:function(C){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var R=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof C=="object"&&C!==null&&typeof C.message=="string"?String(C.message):String(C),error:C});if(!window.dispatchEvent(R))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",C);return}console.error(C)},ye={map:G,forEach:function(C,R,ae){G(C,function(){R.apply(this,arguments)},ae)},count:function(C){var R=0;return G(C,function(){R++}),R},toArray:function(C){return G(C,function(R){return R})||[]},only:function(C){if(!Ae(C))throw Error("React.Children.only expected to receive a single React element child.");return C}};return Je.Activity=A,Je.Children=ye,Je.Component=x,Je.Fragment=s,Je.Profiler=c,Je.PureComponent=J,Je.StrictMode=u,Je.Suspense=h,Je.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=B,Je.__COMPILER_RUNTIME={__proto__:null,c:function(C){return B.H.useMemoCache(C)}},Je.cache=function(C){return function(){return C.apply(null,arguments)}},Je.cacheSignal=function(){return null},Je.cloneElement=function(C,R,ae){if(C==null)throw Error("The argument must be a React element, but you passed "+C+".");var ne=S({},C.props),re=C.key;if(R!=null)for(be in R.key!==void 0&&(re=""+R.key),R)!te.call(R,be)||be==="key"||be==="__self"||be==="__source"||be==="ref"&&R.ref===void 0||(ne[be]=R[be]);var be=arguments.length-2;if(be===1)ne.children=ae;else if(1<be){for(var Ee=Array(be),xe=0;xe<be;xe++)Ee[xe]=arguments[xe+2];ne.children=Ee}return V(C.type,re,ne)},Je.createContext=function(C){return C={$$typeof:d,_currentValue:C,_currentValue2:C,_threadCount:0,Provider:null,Consumer:null},C.Provider=C,C.Consumer={$$typeof:f,_context:C},C},Je.createElement=function(C,R,ae){var ne,re={},be=null;if(R!=null)for(ne in R.key!==void 0&&(be=""+R.key),R)te.call(R,ne)&&ne!=="key"&&ne!=="__self"&&ne!=="__source"&&(re[ne]=R[ne]);var Ee=arguments.length-2;if(Ee===1)re.children=ae;else if(1<Ee){for(var xe=Array(Ee),Se=0;Se<Ee;Se++)xe[Se]=arguments[Se+2];re.children=xe}if(C&&C.defaultProps)for(ne in Ee=C.defaultProps,Ee)re[ne]===void 0&&(re[ne]=Ee[ne]);return V(C,be,re)},Je.createRef=function(){return{current:null}},Je.forwardRef=function(C){return{$$typeof:m,render:C}},Je.isValidElement=Ae,Je.lazy=function(C){return{$$typeof:v,_payload:{_status:-1,_result:C},_init:me}},Je.memo=function(C,R){return{$$typeof:p,type:C,compare:R===void 0?null:R}},Je.startTransition=function(C){var R=B.T,ae={};B.T=ae;try{var ne=C(),re=B.S;re!==null&&re(ae,ne),typeof ne=="object"&&ne!==null&&typeof ne.then=="function"&&ne.then(Z,se)}catch(be){se(be)}finally{R!==null&&ae.types!==null&&(R.types=ae.types),B.T=R}},Je.unstable_useCacheRefresh=function(){return B.H.useCacheRefresh()},Je.use=function(C){return B.H.use(C)},Je.useActionState=function(C,R,ae){return B.H.useActionState(C,R,ae)},Je.useCallback=function(C,R){return B.H.useCallback(C,R)},Je.useContext=function(C){return B.H.useContext(C)},Je.useDebugValue=function(){},Je.useDeferredValue=function(C,R){return B.H.useDeferredValue(C,R)},Je.useEffect=function(C,R){return B.H.useEffect(C,R)},Je.useEffectEvent=function(C){return B.H.useEffectEvent(C)},Je.useId=function(){return B.H.useId()},Je.useImperativeHandle=function(C,R,ae){return B.H.useImperativeHandle(C,R,ae)},Je.useInsertionEffect=function(C,R){return B.H.useInsertionEffect(C,R)},Je.useLayoutEffect=function(C,R){return B.H.useLayoutEffect(C,R)},Je.useMemo=function(C,R){return B.H.useMemo(C,R)},Je.useOptimistic=function(C,R){return B.H.useOptimistic(C,R)},Je.useReducer=function(C,R,ae){return B.H.useReducer(C,R,ae)},Je.useRef=function(C){return B.H.useRef(C)},Je.useState=function(C){return B.H.useState(C)},Je.useSyncExternalStore=function(C,R,ae){return B.H.useSyncExternalStore(C,R,ae)},Je.useTransition=function(){return B.H.useTransition()},Je.version="19.2.0",Je}var Im;function Ho(){return Im||(Im=1,jo.exports=vA()),jo.exports}var X=Ho();const oa=Uo(X);var So={exports:{}},gi={},xo={exports:{}},Eo={};var Km;function AA(){return Km||(Km=1,(function(r){function i(F,G){var me=F.length;F.push(G);e:for(;0<me;){var se=me-1>>>1,ye=F[se];if(0<c(ye,G))F[se]=G,F[me]=ye,me=se;else break e}}function s(F){return F.length===0?null:F[0]}function u(F){if(F.length===0)return null;var G=F[0],me=F.pop();if(me!==G){F[0]=me;e:for(var se=0,ye=F.length,C=ye>>>1;se<C;){var R=2*(se+1)-1,ae=F[R],ne=R+1,re=F[ne];if(0>c(ae,me))ne<ye&&0>c(re,ae)?(F[se]=re,F[ne]=me,se=ne):(F[se]=ae,F[R]=me,se=R);else if(ne<ye&&0>c(re,me))F[se]=re,F[ne]=me,se=ne;else break e}}return G}function c(F,G){var me=F.sortIndex-G.sortIndex;return me!==0?me:F.id-G.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;r.unstable_now=function(){return f.now()}}else{var d=Date,m=d.now();r.unstable_now=function(){return d.now()-m}}var h=[],p=[],v=1,A=null,_=3,b=!1,E=!1,S=!1,q=!1,x=typeof setTimeout=="function"?setTimeout:null,w=typeof clearTimeout=="function"?clearTimeout:null,J=typeof setImmediate<"u"?setImmediate:null;function M(F){for(var G=s(p);G!==null;){if(G.callback===null)u(p);else if(G.startTime<=F)u(p),G.sortIndex=G.expirationTime,i(h,G);else break;G=s(p)}}function L(F){if(S=!1,M(F),!E)if(s(h)!==null)E=!0,Z||(Z=!0,D());else{var G=s(p);G!==null&&le(L,G.startTime-F)}}var Z=!1,B=-1,te=5,V=-1;function ce(){return q?!0:!(r.unstable_now()-V<te)}function Ae(){if(q=!1,Z){var F=r.unstable_now();V=F;var G=!0;try{e:{E=!1,S&&(S=!1,w(B),B=-1),b=!0;var me=_;try{t:{for(M(F),A=s(h);A!==null&&!(A.expirationTime>F&&ce());){var se=A.callback;if(typeof se=="function"){A.callback=null,_=A.priorityLevel;var ye=se(A.expirationTime<=F);if(F=r.unstable_now(),typeof ye=="function"){A.callback=ye,M(F),G=!0;break t}A===s(h)&&u(h),M(F)}else u(h);A=s(h)}if(A!==null)G=!0;else{var C=s(p);C!==null&&le(L,C.startTime-F),G=!1}}break e}finally{A=null,_=me,b=!1}G=void 0}}finally{G?D():Z=!1}}}var D;if(typeof J=="function")D=function(){J(Ae)};else if(typeof MessageChannel<"u"){var $=new MessageChannel,j=$.port2;$.port1.onmessage=Ae,D=function(){j.postMessage(null)}}else D=function(){x(Ae,0)};function le(F,G){B=x(function(){F(r.unstable_now())},G)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(F){F.callback=null},r.unstable_forceFrameRate=function(F){0>F||125<F?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):te=0<F?Math.floor(1e3/F):5},r.unstable_getCurrentPriorityLevel=function(){return _},r.unstable_next=function(F){switch(_){case 1:case 2:case 3:var G=3;break;default:G=_}var me=_;_=G;try{return F()}finally{_=me}},r.unstable_requestPaint=function(){q=!0},r.unstable_runWithPriority=function(F,G){switch(F){case 1:case 2:case 3:case 4:case 5:break;default:F=3}var me=_;_=F;try{return G()}finally{_=me}},r.unstable_scheduleCallback=function(F,G,me){var se=r.unstable_now();switch(typeof me=="object"&&me!==null?(me=me.delay,me=typeof me=="number"&&0<me?se+me:se):me=se,F){case 1:var ye=-1;break;case 2:ye=250;break;case 5:ye=1073741823;break;case 4:ye=1e4;break;default:ye=5e3}return ye=me+ye,F={id:v++,callback:G,priorityLevel:F,startTime:me,expirationTime:ye,sortIndex:-1},me>se?(F.sortIndex=me,i(p,F),s(h)===null&&F===s(p)&&(S?(w(B),B=-1):S=!0,le(L,me-se))):(F.sortIndex=ye,i(h,F),E||b||(E=!0,Z||(Z=!0,D()))),F},r.unstable_shouldYield=ce,r.unstable_wrapCallback=function(F){var G=_;return function(){var me=_;_=G;try{return F.apply(this,arguments)}finally{_=me}}}})(Eo)),Eo}var Xm;function yA(){return Xm||(Xm=1,xo.exports=AA()),xo.exports}var To={exports:{}},jt={};var $m;function bA(){if($m)return jt;$m=1;var r=Ho();function i(h){var p="https://react.dev/errors/"+h;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)p+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+h+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function s(){}var u={d:{f:s,r:function(){throw Error(i(522))},D:s,C:s,L:s,m:s,X:s,S:s,M:s},p:0,findDOMNode:null},c=Symbol.for("react.portal");function f(h,p,v){var A=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:c,key:A==null?null:""+A,children:h,containerInfo:p,implementation:v}}var d=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(h,p){if(h==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return jt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=u,jt.createPortal=function(h,p){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(i(299));return f(h,p,null,v)},jt.flushSync=function(h){var p=d.T,v=u.p;try{if(d.T=null,u.p=2,h)return h()}finally{d.T=p,u.p=v,u.d.f()}},jt.preconnect=function(h,p){typeof h=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,u.d.C(h,p))},jt.prefetchDNS=function(h){typeof h=="string"&&u.d.D(h)},jt.preinit=function(h,p){if(typeof h=="string"&&p&&typeof p.as=="string"){var v=p.as,A=m(v,p.crossOrigin),_=typeof p.integrity=="string"?p.integrity:void 0,b=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;v==="style"?u.d.S(h,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:A,integrity:_,fetchPriority:b}):v==="script"&&u.d.X(h,{crossOrigin:A,integrity:_,fetchPriority:b,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},jt.preinitModule=function(h,p){if(typeof h=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var v=m(p.as,p.crossOrigin);u.d.M(h,{crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0})}}else p==null&&u.d.M(h)},jt.preload=function(h,p){if(typeof h=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var v=p.as,A=m(v,p.crossOrigin);u.d.L(h,v,{crossOrigin:A,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},jt.preloadModule=function(h,p){if(typeof h=="string")if(p){var v=m(p.as,p.crossOrigin);u.d.m(h,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0})}else u.d.m(h)},jt.requestFormReset=function(h){u.d.r(h)},jt.unstable_batchedUpdates=function(h,p){return h(p)},jt.useFormState=function(h,p,v){return d.H.useFormState(h,p,v)},jt.useFormStatus=function(){return d.H.useHostTransitionStatus()},jt.version="19.2.0",jt}var Wm;function _A(){if(Wm)return To.exports;Wm=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(i){console.error(i)}}return r(),To.exports=bA(),To.exports}var ep;function jA(){if(ep)return gi;ep=1;var r=yA(),i=Ho(),s=_A();function u(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function c(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function f(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function d(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function m(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function h(e){if(f(e)!==e)throw Error(u(188))}function p(e){var t=e.alternate;if(!t){if(t=f(e),t===null)throw Error(u(188));return t!==e?null:e}for(var n=e,a=t;;){var l=n.return;if(l===null)break;var o=l.alternate;if(o===null){if(a=l.return,a!==null){n=a;continue}break}if(l.child===o.child){for(o=l.child;o;){if(o===n)return h(l),e;if(o===a)return h(l),t;o=o.sibling}throw Error(u(188))}if(n.return!==a.return)n=l,a=o;else{for(var g=!1,T=l.child;T;){if(T===n){g=!0,n=l,a=o;break}if(T===a){g=!0,a=l,n=o;break}T=T.sibling}if(!g){for(T=o.child;T;){if(T===n){g=!0,n=o,a=l;break}if(T===a){g=!0,a=o,n=l;break}T=T.sibling}if(!g)throw Error(u(189))}}if(n.alternate!==a)throw Error(u(190))}if(n.tag!==3)throw Error(u(188));return n.stateNode.current===n?e:t}function v(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=v(e),t!==null)return t;e=e.sibling}return null}var A=Object.assign,_=Symbol.for("react.element"),b=Symbol.for("react.transitional.element"),E=Symbol.for("react.portal"),S=Symbol.for("react.fragment"),q=Symbol.for("react.strict_mode"),x=Symbol.for("react.profiler"),w=Symbol.for("react.consumer"),J=Symbol.for("react.context"),M=Symbol.for("react.forward_ref"),L=Symbol.for("react.suspense"),Z=Symbol.for("react.suspense_list"),B=Symbol.for("react.memo"),te=Symbol.for("react.lazy"),V=Symbol.for("react.activity"),ce=Symbol.for("react.memo_cache_sentinel"),Ae=Symbol.iterator;function D(e){return e===null||typeof e!="object"?null:(e=Ae&&e[Ae]||e["@@iterator"],typeof e=="function"?e:null)}var $=Symbol.for("react.client.reference");function j(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===$?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case S:return"Fragment";case x:return"Profiler";case q:return"StrictMode";case L:return"Suspense";case Z:return"SuspenseList";case V:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case E:return"Portal";case J:return e.displayName||"Context";case w:return(e._context.displayName||"Context")+".Consumer";case M:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case B:return t=e.displayName||null,t!==null?t:j(e.type)||"Memo";case te:t=e._payload,e=e._init;try{return j(e(t))}catch{}}return null}var le=Array.isArray,F=i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,G=s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,me={pending:!1,data:null,method:null,action:null},se=[],ye=-1;function C(e){return{current:e}}function R(e){0>ye||(e.current=se[ye],se[ye]=null,ye--)}function ae(e,t){ye++,se[ye]=e.current,e.current=t}var ne=C(null),re=C(null),be=C(null),Ee=C(null);function xe(e,t){switch(ae(be,t),ae(re,e),ae(ne,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?hm(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=hm(t),e=gm(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}R(ne),ae(ne,e)}function Se(){R(ne),R(re),R(be)}function et(e){e.memoizedState!==null&&ae(Ee,e);var t=ne.current,n=gm(t,e.type);t!==n&&(ae(re,e),ae(ne,n))}function Xe(e){re.current===e&&(R(ne),R(re)),Ee.current===e&&(R(Ee),fi._currentValue=me)}var Tt,qt;function y(e){if(Tt===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Tt=t&&t[1]||"",qt=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Tt+e+qt}var oe=!1;function ee(e,t){if(!e||oe)return"";oe=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var fe=function(){throw Error()};if(Object.defineProperty(fe.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(fe,[])}catch(W){var K=W}Reflect.construct(e,[],fe)}else{try{fe.call()}catch(W){K=W}e.call(fe.prototype)}}else{try{throw Error()}catch(W){K=W}(fe=e())&&typeof fe.catch=="function"&&fe.catch(function(){})}}catch(W){if(W&&K&&typeof W.stack=="string")return[W.stack,K.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var o=a.DetermineComponentFrameRoot(),g=o[0],T=o[1];if(g&&T){var k=g.split(`
`),P=T.split(`
`);for(l=a=0;a<k.length&&!k[a].includes("DetermineComponentFrameRoot");)a++;for(;l<P.length&&!P[l].includes("DetermineComponentFrameRoot");)l++;if(a===k.length||l===P.length)for(a=k.length-1,l=P.length-1;1<=a&&0<=l&&k[a]!==P[l];)l--;for(;1<=a&&0<=l;a--,l--)if(k[a]!==P[l]){if(a!==1||l!==1)do if(a--,l--,0>l||k[a]!==P[l]){var ie=`
`+k[a].replace(" at new "," at ");return e.displayName&&ie.includes("<anonymous>")&&(ie=ie.replace("<anonymous>",e.displayName)),ie}while(1<=a&&0<=l);break}}}finally{oe=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?y(n):""}function z(e,t){switch(e.tag){case 26:case 27:case 5:return y(e.type);case 16:return y("Lazy");case 13:return e.child!==t&&t!==null?y("Suspense Fallback"):y("Suspense");case 19:return y("SuspenseList");case 0:case 15:return ee(e.type,!1);case 11:return ee(e.type.render,!1);case 1:return ee(e.type,!0);case 31:return y("Activity");default:return""}}function O(e){try{var t="",n=null;do t+=z(e,n),n=e,e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var U=Object.prototype.hasOwnProperty,de=r.unstable_scheduleCallback,pe=r.unstable_cancelCallback,I=r.unstable_shouldYield,he=r.unstable_requestPaint,ve=r.unstable_now,ge=r.unstable_getCurrentPriorityLevel,Te=r.unstable_ImmediatePriority,Ge=r.unstable_UserBlockingPriority,Me=r.unstable_NormalPriority,Ct=r.unstable_LowPriority,Dn=r.unstable_IdlePriority,Ft=r.log,fa=r.unstable_setDisableYieldValue,Ie=null,mt=null;function Yt(e){if(typeof Ft=="function"&&fa(e),mt&&typeof mt.setStrictMode=="function")try{mt.setStrictMode(Ie,e)}catch{}}var nt=Math.clz32?Math.clz32:rr,Ci=Math.log,lr=Math.LN2;function rr(e){return e>>>=0,e===0?32:31-(Ci(e)/lr|0)|0}var Ra=256,da=262144,un=4194304;function Vt(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function wi(e,t,n){var a=e.pendingLanes;if(a===0)return 0;var l=0,o=e.suspendedLanes,g=e.pingedLanes;e=e.warmLanes;var T=a&134217727;return T!==0?(a=T&~o,a!==0?l=Vt(a):(g&=T,g!==0?l=Vt(g):n||(n=T&~e,n!==0&&(l=Vt(n))))):(T=a&~o,T!==0?l=Vt(T):g!==0?l=Vt(g):n||(n=a&~e,n!==0&&(l=Vt(n)))),l===0?0:t!==0&&t!==l&&(t&o)===0&&(o=l&-l,n=t&-t,o>=n||o===32&&(n&4194048)!==0)?t:l}function xs(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function ng(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Io(){var e=un;return un<<=1,(un&62914560)===0&&(un=4194304),e}function ur(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Es(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function ag(e,t,n,a,l,o){var g=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var T=e.entanglements,k=e.expirationTimes,P=e.hiddenUpdates;for(n=g&~n;0<n;){var ie=31-nt(n),fe=1<<ie;T[ie]=0,k[ie]=-1;var K=P[ie];if(K!==null)for(P[ie]=null,ie=0;ie<K.length;ie++){var W=K[ie];W!==null&&(W.lane&=-536870913)}n&=~fe}a!==0&&Ko(e,a,0),o!==0&&l===0&&e.tag!==0&&(e.suspendedLanes|=o&~(g&~t))}function Ko(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var a=31-nt(t);e.entangledLanes|=t,e.entanglements[a]=e.entanglements[a]|1073741824|n&261930}function Xo(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var a=31-nt(n),l=1<<a;l&t|e[a]&t&&(e[a]|=t),n&=~l}}function $o(e,t){var n=t&-t;return n=(n&42)!==0?1:or(n),(n&(e.suspendedLanes|t))!==0?0:n}function or(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function cr(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Wo(){var e=G.p;return e!==0?e:(e=window.event,e===void 0?32:Bm(e.type))}function ec(e,t){var n=G.p;try{return G.p=e,t()}finally{G.p=n}}var kn=Math.random().toString(36).slice(2),gt="__reactFiber$"+kn,wt="__reactProps$"+kn,Ma="__reactContainer$"+kn,fr="__reactEvents$"+kn,sg="__reactListeners$"+kn,ig="__reactHandles$"+kn,tc="__reactResources$"+kn,Ts="__reactMarker$"+kn;function dr(e){delete e[gt],delete e[wt],delete e[fr],delete e[sg],delete e[ig]}function za(e){var t=e[gt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Ma]||n[gt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Sm(e);e!==null;){if(n=e[gt])return n;e=Sm(e)}return t}e=n,n=e.parentNode}return null}function La(e){if(e=e[gt]||e[Ma]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function qs(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(u(33))}function Da(e){var t=e[tc];return t||(t=e[tc]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function pt(e){e[Ts]=!0}var nc=new Set,ac={};function ma(e,t){ka(e,t),ka(e+"Capture",t)}function ka(e,t){for(ac[e]=t,e=0;e<t.length;e++)nc.add(t[e])}var lg=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),sc={},ic={};function rg(e){return U.call(ic,e)?!0:U.call(sc,e)?!1:lg.test(e)?ic[e]=!0:(sc[e]=!0,!1)}function Ji(e,t,n){if(rg(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+n)}}function Oi(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+n)}}function gn(e,t,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,""+a)}}function Qt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function lc(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function ug(e,t,n){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var l=a.get,o=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(g){n=""+g,o.call(this,g)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(g){n=""+g},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function mr(e){if(!e._valueTracker){var t=lc(e)?"checked":"value";e._valueTracker=ug(e,t,""+e[t])}}function rc(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),a="";return e&&(a=lc(e)?e.checked?"true":"false":e.value),e=a,e!==n?(t.setValue(e),!0):!1}function Ri(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var og=/[\n"\\]/g;function Pt(e){return e.replace(og,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function pr(e,t,n,a,l,o,g,T){e.name="",g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"?e.type=g:e.removeAttribute("type"),t!=null?g==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Qt(t)):e.value!==""+Qt(t)&&(e.value=""+Qt(t)):g!=="submit"&&g!=="reset"||e.removeAttribute("value"),t!=null?hr(e,g,Qt(t)):n!=null?hr(e,g,Qt(n)):a!=null&&e.removeAttribute("value"),l==null&&o!=null&&(e.defaultChecked=!!o),l!=null&&(e.checked=l&&typeof l!="function"&&typeof l!="symbol"),T!=null&&typeof T!="function"&&typeof T!="symbol"&&typeof T!="boolean"?e.name=""+Qt(T):e.removeAttribute("name")}function uc(e,t,n,a,l,o,g,T){if(o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.type=o),t!=null||n!=null){if(!(o!=="submit"&&o!=="reset"||t!=null)){mr(e);return}n=n!=null?""+Qt(n):"",t=t!=null?""+Qt(t):n,T||t===e.value||(e.value=t),e.defaultValue=t}a=a??l,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=T?e.checked:!!a,e.defaultChecked=!!a,g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"&&(e.name=g),mr(e)}function hr(e,t,n){t==="number"&&Ri(e.ownerDocument)===e||e.defaultValue===""+n||(e.defaultValue=""+n)}function Na(e,t,n,a){if(e=e.options,t){t={};for(var l=0;l<n.length;l++)t["$"+n[l]]=!0;for(n=0;n<e.length;n++)l=t.hasOwnProperty("$"+e[n].value),e[n].selected!==l&&(e[n].selected=l),l&&a&&(e[n].defaultSelected=!0)}else{for(n=""+Qt(n),t=null,l=0;l<e.length;l++){if(e[l].value===n){e[l].selected=!0,a&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function oc(e,t,n){if(t!=null&&(t=""+Qt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+Qt(n):""}function cc(e,t,n,a){if(t==null){if(a!=null){if(n!=null)throw Error(u(92));if(le(a)){if(1<a.length)throw Error(u(93));a=a[0]}n=a}n==null&&(n=""),t=n}n=Qt(t),e.defaultValue=n,a=e.textContent,a===n&&a!==""&&a!==null&&(e.value=a),mr(e)}function Ba(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var cg=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function fc(e,t,n){var a=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?a?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":a?e.setProperty(t,n):typeof n!="number"||n===0||cg.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function dc(e,t,n){if(t!=null&&typeof t!="object")throw Error(u(62));if(e=e.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="");for(var l in t)a=t[l],t.hasOwnProperty(l)&&n[l]!==a&&fc(e,l,a)}else for(var o in t)t.hasOwnProperty(o)&&fc(e,o,t[o])}function gr(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var fg=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),dg=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Mi(e){return dg.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function vn(){}var vr=null;function Ar(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ua=null,Ha=null;function mc(e){var t=La(e);if(t&&(e=t.stateNode)){var n=e[wt]||null;e:switch(e=t.stateNode,t.type){case"input":if(pr(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Pt(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var a=n[t];if(a!==e&&a.form===e.form){var l=a[wt]||null;if(!l)throw Error(u(90));pr(a,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(t=0;t<n.length;t++)a=n[t],a.form===e.form&&rc(a)}break e;case"textarea":oc(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&Na(e,!!n.multiple,t,!1)}}}var yr=!1;function pc(e,t,n){if(yr)return e(t,n);yr=!0;try{var a=e(t);return a}finally{if(yr=!1,(Ua!==null||Ha!==null)&&(bl(),Ua&&(t=Ua,e=Ha,Ha=Ua=null,mc(t),e)))for(t=0;t<e.length;t++)mc(e[t])}}function Cs(e,t){var n=e.stateNode;if(n===null)return null;var a=n[wt]||null;if(a===null)return null;n=a[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(u(231,t,typeof n));return n}var An=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),br=!1;if(An)try{var ws={};Object.defineProperty(ws,"passive",{get:function(){br=!0}}),window.addEventListener("test",ws,ws),window.removeEventListener("test",ws,ws)}catch{br=!1}var Nn=null,_r=null,zi=null;function hc(){if(zi)return zi;var e,t=_r,n=t.length,a,l="value"in Nn?Nn.value:Nn.textContent,o=l.length;for(e=0;e<n&&t[e]===l[e];e++);var g=n-e;for(a=1;a<=g&&t[n-a]===l[o-a];a++);return zi=l.slice(e,1<a?1-a:void 0)}function Li(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Di(){return!0}function gc(){return!1}function Jt(e){function t(n,a,l,o,g){this._reactName=n,this._targetInst=l,this.type=a,this.nativeEvent=o,this.target=g,this.currentTarget=null;for(var T in e)e.hasOwnProperty(T)&&(n=e[T],this[T]=n?n(o):o[T]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?Di:gc,this.isPropagationStopped=gc,this}return A(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Di)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Di)},persist:function(){},isPersistent:Di}),t}var pa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ki=Jt(pa),Js=A({},pa,{view:0,detail:0}),mg=Jt(Js),jr,Sr,Os,Ni=A({},Js,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Er,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Os&&(Os&&e.type==="mousemove"?(jr=e.screenX-Os.screenX,Sr=e.screenY-Os.screenY):Sr=jr=0,Os=e),jr)},movementY:function(e){return"movementY"in e?e.movementY:Sr}}),vc=Jt(Ni),pg=A({},Ni,{dataTransfer:0}),hg=Jt(pg),gg=A({},Js,{relatedTarget:0}),xr=Jt(gg),vg=A({},pa,{animationName:0,elapsedTime:0,pseudoElement:0}),Ag=Jt(vg),yg=A({},pa,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),bg=Jt(yg),_g=A({},pa,{data:0}),Ac=Jt(_g),jg={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Sg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},xg={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Eg(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=xg[e])?!!t[e]:!1}function Er(){return Eg}var Tg=A({},Js,{key:function(e){if(e.key){var t=jg[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Li(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Sg[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Er,charCode:function(e){return e.type==="keypress"?Li(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Li(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),qg=Jt(Tg),Cg=A({},Ni,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),yc=Jt(Cg),wg=A({},Js,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Er}),Jg=Jt(wg),Og=A({},pa,{propertyName:0,elapsedTime:0,pseudoElement:0}),Rg=Jt(Og),Mg=A({},Ni,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),zg=Jt(Mg),Lg=A({},pa,{newState:0,oldState:0}),Dg=Jt(Lg),kg=[9,13,27,32],Tr=An&&"CompositionEvent"in window,Rs=null;An&&"documentMode"in document&&(Rs=document.documentMode);var Ng=An&&"TextEvent"in window&&!Rs,bc=An&&(!Tr||Rs&&8<Rs&&11>=Rs),_c=" ",jc=!1;function Sc(e,t){switch(e){case"keyup":return kg.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function xc(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ga=!1;function Bg(e,t){switch(e){case"compositionend":return xc(t);case"keypress":return t.which!==32?null:(jc=!0,_c);case"textInput":return e=t.data,e===_c&&jc?null:e;default:return null}}function Ug(e,t){if(Ga)return e==="compositionend"||!Tr&&Sc(e,t)?(e=hc(),zi=_r=Nn=null,Ga=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return bc&&t.locale!=="ko"?null:t.data;default:return null}}var Hg={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ec(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Hg[e.type]:t==="textarea"}function Tc(e,t,n,a){Ua?Ha?Ha.push(a):Ha=[a]:Ua=a,t=ql(t,"onChange"),0<t.length&&(n=new ki("onChange","change",null,n,a),e.push({event:n,listeners:t}))}var Ms=null,zs=null;function Gg(e){om(e,0)}function Bi(e){var t=qs(e);if(rc(t))return e}function qc(e,t){if(e==="change")return t}var Cc=!1;if(An){var qr;if(An){var Cr="oninput"in document;if(!Cr){var wc=document.createElement("div");wc.setAttribute("oninput","return;"),Cr=typeof wc.oninput=="function"}qr=Cr}else qr=!1;Cc=qr&&(!document.documentMode||9<document.documentMode)}function Jc(){Ms&&(Ms.detachEvent("onpropertychange",Oc),zs=Ms=null)}function Oc(e){if(e.propertyName==="value"&&Bi(zs)){var t=[];Tc(t,zs,e,Ar(e)),pc(Gg,t)}}function Fg(e,t,n){e==="focusin"?(Jc(),Ms=t,zs=n,Ms.attachEvent("onpropertychange",Oc)):e==="focusout"&&Jc()}function Yg(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Bi(zs)}function Vg(e,t){if(e==="click")return Bi(t)}function Qg(e,t){if(e==="input"||e==="change")return Bi(t)}function Pg(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Dt=typeof Object.is=="function"?Object.is:Pg;function Ls(e,t){if(Dt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),a=Object.keys(t);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var l=n[a];if(!U.call(t,l)||!Dt(e[l],t[l]))return!1}return!0}function Rc(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Mc(e,t){var n=Rc(e);e=0;for(var a;n;){if(n.nodeType===3){if(a=e+n.textContent.length,e<=t&&a>=t)return{node:n,offset:t-e};e=a}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Rc(n)}}function zc(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?zc(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Lc(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Ri(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Ri(e.document)}return t}function wr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Zg=An&&"documentMode"in document&&11>=document.documentMode,Fa=null,Jr=null,Ds=null,Or=!1;function Dc(e,t,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Or||Fa==null||Fa!==Ri(a)||(a=Fa,"selectionStart"in a&&wr(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Ds&&Ls(Ds,a)||(Ds=a,a=ql(Jr,"onSelect"),0<a.length&&(t=new ki("onSelect","select",null,t,n),e.push({event:t,listeners:a}),t.target=Fa)))}function ha(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Ya={animationend:ha("Animation","AnimationEnd"),animationiteration:ha("Animation","AnimationIteration"),animationstart:ha("Animation","AnimationStart"),transitionrun:ha("Transition","TransitionRun"),transitionstart:ha("Transition","TransitionStart"),transitioncancel:ha("Transition","TransitionCancel"),transitionend:ha("Transition","TransitionEnd")},Rr={},kc={};An&&(kc=document.createElement("div").style,"AnimationEvent"in window||(delete Ya.animationend.animation,delete Ya.animationiteration.animation,delete Ya.animationstart.animation),"TransitionEvent"in window||delete Ya.transitionend.transition);function ga(e){if(Rr[e])return Rr[e];if(!Ya[e])return e;var t=Ya[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in kc)return Rr[e]=t[n];return e}var Nc=ga("animationend"),Bc=ga("animationiteration"),Uc=ga("animationstart"),Ig=ga("transitionrun"),Kg=ga("transitionstart"),Xg=ga("transitioncancel"),Hc=ga("transitionend"),Gc=new Map,Mr="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Mr.push("scrollEnd");function an(e,t){Gc.set(e,t),ma(t,[e])}var Ui=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Zt=[],Va=0,zr=0;function Hi(){for(var e=Va,t=zr=Va=0;t<e;){var n=Zt[t];Zt[t++]=null;var a=Zt[t];Zt[t++]=null;var l=Zt[t];Zt[t++]=null;var o=Zt[t];if(Zt[t++]=null,a!==null&&l!==null){var g=a.pending;g===null?l.next=l:(l.next=g.next,g.next=l),a.pending=l}o!==0&&Fc(n,l,o)}}function Gi(e,t,n,a){Zt[Va++]=e,Zt[Va++]=t,Zt[Va++]=n,Zt[Va++]=a,zr|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function Lr(e,t,n,a){return Gi(e,t,n,a),Fi(e)}function va(e,t){return Gi(e,null,null,t),Fi(e)}function Fc(e,t,n){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n);for(var l=!1,o=e.return;o!==null;)o.childLanes|=n,a=o.alternate,a!==null&&(a.childLanes|=n),o.tag===22&&(e=o.stateNode,e===null||e._visibility&1||(l=!0)),e=o,o=o.return;return e.tag===3?(o=e.stateNode,l&&t!==null&&(l=31-nt(n),e=o.hiddenUpdates,a=e[l],a===null?e[l]=[t]:a.push(t),t.lane=n|536870912),o):null}function Fi(e){if(50<si)throw si=0,Yu=null,Error(u(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Qa={};function $g(e,t,n,a){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function kt(e,t,n,a){return new $g(e,t,n,a)}function Dr(e){return e=e.prototype,!(!e||!e.isReactComponent)}function yn(e,t){var n=e.alternate;return n===null?(n=kt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Yc(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Yi(e,t,n,a,l,o){var g=0;if(a=e,typeof e=="function")Dr(e)&&(g=1);else if(typeof e=="string")g=aA(e,n,ne.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case V:return e=kt(31,n,t,l),e.elementType=V,e.lanes=o,e;case S:return Aa(n.children,l,o,t);case q:g=8,l|=24;break;case x:return e=kt(12,n,t,l|2),e.elementType=x,e.lanes=o,e;case L:return e=kt(13,n,t,l),e.elementType=L,e.lanes=o,e;case Z:return e=kt(19,n,t,l),e.elementType=Z,e.lanes=o,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case J:g=10;break e;case w:g=9;break e;case M:g=11;break e;case B:g=14;break e;case te:g=16,a=null;break e}g=29,n=Error(u(130,e===null?"null":typeof e,"")),a=null}return t=kt(g,n,t,l),t.elementType=e,t.type=a,t.lanes=o,t}function Aa(e,t,n,a){return e=kt(7,e,a,t),e.lanes=n,e}function kr(e,t,n){return e=kt(6,e,null,t),e.lanes=n,e}function Vc(e){var t=kt(18,null,null,0);return t.stateNode=e,t}function Nr(e,t,n){return t=kt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Qc=new WeakMap;function It(e,t){if(typeof e=="object"&&e!==null){var n=Qc.get(e);return n!==void 0?n:(t={value:e,source:t,stack:O(t)},Qc.set(e,t),t)}return{value:e,source:t,stack:O(t)}}var Pa=[],Za=0,Vi=null,ks=0,Kt=[],Xt=0,Bn=null,on=1,cn="";function bn(e,t){Pa[Za++]=ks,Pa[Za++]=Vi,Vi=e,ks=t}function Pc(e,t,n){Kt[Xt++]=on,Kt[Xt++]=cn,Kt[Xt++]=Bn,Bn=e;var a=on;e=cn;var l=32-nt(a)-1;a&=~(1<<l),n+=1;var o=32-nt(t)+l;if(30<o){var g=l-l%5;o=(a&(1<<g)-1).toString(32),a>>=g,l-=g,on=1<<32-nt(t)+l|n<<l|a,cn=o+e}else on=1<<o|n<<l|a,cn=e}function Br(e){e.return!==null&&(bn(e,1),Pc(e,1,0))}function Ur(e){for(;e===Vi;)Vi=Pa[--Za],Pa[Za]=null,ks=Pa[--Za],Pa[Za]=null;for(;e===Bn;)Bn=Kt[--Xt],Kt[Xt]=null,cn=Kt[--Xt],Kt[Xt]=null,on=Kt[--Xt],Kt[Xt]=null}function Zc(e,t){Kt[Xt++]=on,Kt[Xt++]=cn,Kt[Xt++]=Bn,on=t.id,cn=t.overflow,Bn=e}var vt=null,$e=null,Ne=!1,Un=null,$t=!1,Hr=Error(u(519));function Hn(e){var t=Error(u(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ns(It(t,e)),Hr}function Ic(e){var t=e.stateNode,n=e.type,a=e.memoizedProps;switch(t[gt]=e,t[wt]=a,n){case"dialog":Le("cancel",t),Le("close",t);break;case"iframe":case"object":case"embed":Le("load",t);break;case"video":case"audio":for(n=0;n<li.length;n++)Le(li[n],t);break;case"source":Le("error",t);break;case"img":case"image":case"link":Le("error",t),Le("load",t);break;case"details":Le("toggle",t);break;case"input":Le("invalid",t),uc(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":Le("invalid",t);break;case"textarea":Le("invalid",t),cc(t,a.value,a.defaultValue,a.children)}n=a.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||a.suppressHydrationWarning===!0||mm(t.textContent,n)?(a.popover!=null&&(Le("beforetoggle",t),Le("toggle",t)),a.onScroll!=null&&Le("scroll",t),a.onScrollEnd!=null&&Le("scrollend",t),a.onClick!=null&&(t.onclick=vn),t=!0):t=!1,t||Hn(e,!0)}function Kc(e){for(vt=e.return;vt;)switch(vt.tag){case 5:case 31:case 13:$t=!1;return;case 27:case 3:$t=!0;return;default:vt=vt.return}}function Ia(e){if(e!==vt)return!1;if(!Ne)return Kc(e),Ne=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||io(e.type,e.memoizedProps)),n=!n),n&&$e&&Hn(e),Kc(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));$e=jm(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));$e=jm(e)}else t===27?(t=$e,ta(e.type)?(e=co,co=null,$e=e):$e=t):$e=vt?en(e.stateNode.nextSibling):null;return!0}function ya(){$e=vt=null,Ne=!1}function Gr(){var e=Un;return e!==null&&(zt===null?zt=e:zt.push.apply(zt,e),Un=null),e}function Ns(e){Un===null?Un=[e]:Un.push(e)}var Fr=C(null),ba=null,_n=null;function Gn(e,t,n){ae(Fr,t._currentValue),t._currentValue=n}function jn(e){e._currentValue=Fr.current,R(Fr)}function Yr(e,t,n){for(;e!==null;){var a=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),e===n)break;e=e.return}}function Vr(e,t,n,a){var l=e.child;for(l!==null&&(l.return=e);l!==null;){var o=l.dependencies;if(o!==null){var g=l.child;o=o.firstContext;e:for(;o!==null;){var T=o;o=l;for(var k=0;k<t.length;k++)if(T.context===t[k]){o.lanes|=n,T=o.alternate,T!==null&&(T.lanes|=n),Yr(o.return,n,e),a||(g=null);break e}o=T.next}}else if(l.tag===18){if(g=l.return,g===null)throw Error(u(341));g.lanes|=n,o=g.alternate,o!==null&&(o.lanes|=n),Yr(g,n,e),g=null}else g=l.child;if(g!==null)g.return=l;else for(g=l;g!==null;){if(g===e){g=null;break}if(l=g.sibling,l!==null){l.return=g.return,g=l;break}g=g.return}l=g}}function Ka(e,t,n,a){e=null;for(var l=t,o=!1;l!==null;){if(!o){if((l.flags&524288)!==0)o=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var g=l.alternate;if(g===null)throw Error(u(387));if(g=g.memoizedProps,g!==null){var T=l.type;Dt(l.pendingProps.value,g.value)||(e!==null?e.push(T):e=[T])}}else if(l===Ee.current){if(g=l.alternate,g===null)throw Error(u(387));g.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(e!==null?e.push(fi):e=[fi])}l=l.return}e!==null&&Vr(t,e,n,a),t.flags|=262144}function Qi(e){for(e=e.firstContext;e!==null;){if(!Dt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function _a(e){ba=e,_n=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function At(e){return Xc(ba,e)}function Pi(e,t){return ba===null&&_a(e),Xc(e,t)}function Xc(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},_n===null){if(e===null)throw Error(u(308));_n=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else _n=_n.next=t;return n}var Wg=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,a){e.push(a)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},ev=r.unstable_scheduleCallback,tv=r.unstable_NormalPriority,ut={$$typeof:J,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Qr(){return{controller:new Wg,data:new Map,refCount:0}}function Bs(e){e.refCount--,e.refCount===0&&ev(tv,function(){e.controller.abort()})}var Us=null,Pr=0,Xa=0,$a=null;function nv(e,t){if(Us===null){var n=Us=[];Pr=0,Xa=Ku(),$a={status:"pending",value:void 0,then:function(a){n.push(a)}}}return Pr++,t.then($c,$c),t}function $c(){if(--Pr===0&&Us!==null){$a!==null&&($a.status="fulfilled");var e=Us;Us=null,Xa=0,$a=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function av(e,t){var n=[],a={status:"pending",value:null,reason:null,then:function(l){n.push(l)}};return e.then(function(){a.status="fulfilled",a.value=t;for(var l=0;l<n.length;l++)(0,n[l])(t)},function(l){for(a.status="rejected",a.reason=l,l=0;l<n.length;l++)(0,n[l])(void 0)}),a}var Wc=F.S;F.S=function(e,t){kd=ve(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&nv(e,t),Wc!==null&&Wc(e,t)};var ja=C(null);function Zr(){var e=ja.current;return e!==null?e:Ke.pooledCache}function Zi(e,t){t===null?ae(ja,ja.current):ae(ja,t.pool)}function ef(){var e=Zr();return e===null?null:{parent:ut._currentValue,pool:e}}var Wa=Error(u(460)),Ir=Error(u(474)),Ii=Error(u(542)),Ki={then:function(){}};function tf(e){return e=e.status,e==="fulfilled"||e==="rejected"}function nf(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(vn,vn),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,sf(e),e;default:if(typeof t.status=="string")t.then(vn,vn);else{if(e=Ke,e!==null&&100<e.shellSuspendCounter)throw Error(u(482));e=t,e.status="pending",e.then(function(a){if(t.status==="pending"){var l=t;l.status="fulfilled",l.value=a}},function(a){if(t.status==="pending"){var l=t;l.status="rejected",l.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,sf(e),e}throw xa=t,Wa}}function Sa(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(xa=n,Wa):n}}var xa=null;function af(){if(xa===null)throw Error(u(459));var e=xa;return xa=null,e}function sf(e){if(e===Wa||e===Ii)throw Error(u(483))}var es=null,Hs=0;function Xi(e){var t=Hs;return Hs+=1,es===null&&(es=[]),nf(es,e,t)}function Gs(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function $i(e,t){throw t.$$typeof===_?Error(u(525)):(e=Object.prototype.toString.call(t),Error(u(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function lf(e){function t(H,N){if(e){var Q=H.deletions;Q===null?(H.deletions=[N],H.flags|=16):Q.push(N)}}function n(H,N){if(!e)return null;for(;N!==null;)t(H,N),N=N.sibling;return null}function a(H){for(var N=new Map;H!==null;)H.key!==null?N.set(H.key,H):N.set(H.index,H),H=H.sibling;return N}function l(H,N){return H=yn(H,N),H.index=0,H.sibling=null,H}function o(H,N,Q){return H.index=Q,e?(Q=H.alternate,Q!==null?(Q=Q.index,Q<N?(H.flags|=67108866,N):Q):(H.flags|=67108866,N)):(H.flags|=1048576,N)}function g(H){return e&&H.alternate===null&&(H.flags|=67108866),H}function T(H,N,Q,ue){return N===null||N.tag!==6?(N=kr(Q,H.mode,ue),N.return=H,N):(N=l(N,Q),N.return=H,N)}function k(H,N,Q,ue){var qe=Q.type;return qe===S?ie(H,N,Q.props.children,ue,Q.key):N!==null&&(N.elementType===qe||typeof qe=="object"&&qe!==null&&qe.$$typeof===te&&Sa(qe)===N.type)?(N=l(N,Q.props),Gs(N,Q),N.return=H,N):(N=Yi(Q.type,Q.key,Q.props,null,H.mode,ue),Gs(N,Q),N.return=H,N)}function P(H,N,Q,ue){return N===null||N.tag!==4||N.stateNode.containerInfo!==Q.containerInfo||N.stateNode.implementation!==Q.implementation?(N=Nr(Q,H.mode,ue),N.return=H,N):(N=l(N,Q.children||[]),N.return=H,N)}function ie(H,N,Q,ue,qe){return N===null||N.tag!==7?(N=Aa(Q,H.mode,ue,qe),N.return=H,N):(N=l(N,Q),N.return=H,N)}function fe(H,N,Q){if(typeof N=="string"&&N!==""||typeof N=="number"||typeof N=="bigint")return N=kr(""+N,H.mode,Q),N.return=H,N;if(typeof N=="object"&&N!==null){switch(N.$$typeof){case b:return Q=Yi(N.type,N.key,N.props,null,H.mode,Q),Gs(Q,N),Q.return=H,Q;case E:return N=Nr(N,H.mode,Q),N.return=H,N;case te:return N=Sa(N),fe(H,N,Q)}if(le(N)||D(N))return N=Aa(N,H.mode,Q,null),N.return=H,N;if(typeof N.then=="function")return fe(H,Xi(N),Q);if(N.$$typeof===J)return fe(H,Pi(H,N),Q);$i(H,N)}return null}function K(H,N,Q,ue){var qe=N!==null?N.key:null;if(typeof Q=="string"&&Q!==""||typeof Q=="number"||typeof Q=="bigint")return qe!==null?null:T(H,N,""+Q,ue);if(typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case b:return Q.key===qe?k(H,N,Q,ue):null;case E:return Q.key===qe?P(H,N,Q,ue):null;case te:return Q=Sa(Q),K(H,N,Q,ue)}if(le(Q)||D(Q))return qe!==null?null:ie(H,N,Q,ue,null);if(typeof Q.then=="function")return K(H,N,Xi(Q),ue);if(Q.$$typeof===J)return K(H,N,Pi(H,Q),ue);$i(H,Q)}return null}function W(H,N,Q,ue,qe){if(typeof ue=="string"&&ue!==""||typeof ue=="number"||typeof ue=="bigint")return H=H.get(Q)||null,T(N,H,""+ue,qe);if(typeof ue=="object"&&ue!==null){switch(ue.$$typeof){case b:return H=H.get(ue.key===null?Q:ue.key)||null,k(N,H,ue,qe);case E:return H=H.get(ue.key===null?Q:ue.key)||null,P(N,H,ue,qe);case te:return ue=Sa(ue),W(H,N,Q,ue,qe)}if(le(ue)||D(ue))return H=H.get(Q)||null,ie(N,H,ue,qe,null);if(typeof ue.then=="function")return W(H,N,Q,Xi(ue),qe);if(ue.$$typeof===J)return W(H,N,Q,Pi(N,ue),qe);$i(N,ue)}return null}function _e(H,N,Q,ue){for(var qe=null,Be=null,je=N,Re=N=0,ke=null;je!==null&&Re<Q.length;Re++){je.index>Re?(ke=je,je=null):ke=je.sibling;var Ue=K(H,je,Q[Re],ue);if(Ue===null){je===null&&(je=ke);break}e&&je&&Ue.alternate===null&&t(H,je),N=o(Ue,N,Re),Be===null?qe=Ue:Be.sibling=Ue,Be=Ue,je=ke}if(Re===Q.length)return n(H,je),Ne&&bn(H,Re),qe;if(je===null){for(;Re<Q.length;Re++)je=fe(H,Q[Re],ue),je!==null&&(N=o(je,N,Re),Be===null?qe=je:Be.sibling=je,Be=je);return Ne&&bn(H,Re),qe}for(je=a(je);Re<Q.length;Re++)ke=W(je,H,Re,Q[Re],ue),ke!==null&&(e&&ke.alternate!==null&&je.delete(ke.key===null?Re:ke.key),N=o(ke,N,Re),Be===null?qe=ke:Be.sibling=ke,Be=ke);return e&&je.forEach(function(la){return t(H,la)}),Ne&&bn(H,Re),qe}function we(H,N,Q,ue){if(Q==null)throw Error(u(151));for(var qe=null,Be=null,je=N,Re=N=0,ke=null,Ue=Q.next();je!==null&&!Ue.done;Re++,Ue=Q.next()){je.index>Re?(ke=je,je=null):ke=je.sibling;var la=K(H,je,Ue.value,ue);if(la===null){je===null&&(je=ke);break}e&&je&&la.alternate===null&&t(H,je),N=o(la,N,Re),Be===null?qe=la:Be.sibling=la,Be=la,je=ke}if(Ue.done)return n(H,je),Ne&&bn(H,Re),qe;if(je===null){for(;!Ue.done;Re++,Ue=Q.next())Ue=fe(H,Ue.value,ue),Ue!==null&&(N=o(Ue,N,Re),Be===null?qe=Ue:Be.sibling=Ue,Be=Ue);return Ne&&bn(H,Re),qe}for(je=a(je);!Ue.done;Re++,Ue=Q.next())Ue=W(je,H,Re,Ue.value,ue),Ue!==null&&(e&&Ue.alternate!==null&&je.delete(Ue.key===null?Re:Ue.key),N=o(Ue,N,Re),Be===null?qe=Ue:Be.sibling=Ue,Be=Ue);return e&&je.forEach(function(pA){return t(H,pA)}),Ne&&bn(H,Re),qe}function Ze(H,N,Q,ue){if(typeof Q=="object"&&Q!==null&&Q.type===S&&Q.key===null&&(Q=Q.props.children),typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case b:e:{for(var qe=Q.key;N!==null;){if(N.key===qe){if(qe=Q.type,qe===S){if(N.tag===7){n(H,N.sibling),ue=l(N,Q.props.children),ue.return=H,H=ue;break e}}else if(N.elementType===qe||typeof qe=="object"&&qe!==null&&qe.$$typeof===te&&Sa(qe)===N.type){n(H,N.sibling),ue=l(N,Q.props),Gs(ue,Q),ue.return=H,H=ue;break e}n(H,N);break}else t(H,N);N=N.sibling}Q.type===S?(ue=Aa(Q.props.children,H.mode,ue,Q.key),ue.return=H,H=ue):(ue=Yi(Q.type,Q.key,Q.props,null,H.mode,ue),Gs(ue,Q),ue.return=H,H=ue)}return g(H);case E:e:{for(qe=Q.key;N!==null;){if(N.key===qe)if(N.tag===4&&N.stateNode.containerInfo===Q.containerInfo&&N.stateNode.implementation===Q.implementation){n(H,N.sibling),ue=l(N,Q.children||[]),ue.return=H,H=ue;break e}else{n(H,N);break}else t(H,N);N=N.sibling}ue=Nr(Q,H.mode,ue),ue.return=H,H=ue}return g(H);case te:return Q=Sa(Q),Ze(H,N,Q,ue)}if(le(Q))return _e(H,N,Q,ue);if(D(Q)){if(qe=D(Q),typeof qe!="function")throw Error(u(150));return Q=qe.call(Q),we(H,N,Q,ue)}if(typeof Q.then=="function")return Ze(H,N,Xi(Q),ue);if(Q.$$typeof===J)return Ze(H,N,Pi(H,Q),ue);$i(H,Q)}return typeof Q=="string"&&Q!==""||typeof Q=="number"||typeof Q=="bigint"?(Q=""+Q,N!==null&&N.tag===6?(n(H,N.sibling),ue=l(N,Q),ue.return=H,H=ue):(n(H,N),ue=kr(Q,H.mode,ue),ue.return=H,H=ue),g(H)):n(H,N)}return function(H,N,Q,ue){try{Hs=0;var qe=Ze(H,N,Q,ue);return es=null,qe}catch(je){if(je===Wa||je===Ii)throw je;var Be=kt(29,je,null,H.mode);return Be.lanes=ue,Be.return=H,Be}finally{}}}var Ea=lf(!0),rf=lf(!1),Fn=!1;function Kr(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Xr(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Yn(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Vn(e,t,n){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(He&2)!==0){var l=a.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),a.pending=t,t=Fi(e),Fc(e,null,n),t}return Gi(e,a,t,n),Fi(e)}function Fs(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,Xo(e,n)}}function $r(e,t){var n=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var l=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var g={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};o===null?l=o=g:o=o.next=g,n=n.next}while(n!==null);o===null?l=o=t:o=o.next=t}else l=o=t;n={baseState:a.baseState,firstBaseUpdate:l,lastBaseUpdate:o,shared:a.shared,callbacks:a.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Wr=!1;function Ys(){if(Wr){var e=$a;if(e!==null)throw e}}function Vs(e,t,n,a){Wr=!1;var l=e.updateQueue;Fn=!1;var o=l.firstBaseUpdate,g=l.lastBaseUpdate,T=l.shared.pending;if(T!==null){l.shared.pending=null;var k=T,P=k.next;k.next=null,g===null?o=P:g.next=P,g=k;var ie=e.alternate;ie!==null&&(ie=ie.updateQueue,T=ie.lastBaseUpdate,T!==g&&(T===null?ie.firstBaseUpdate=P:T.next=P,ie.lastBaseUpdate=k))}if(o!==null){var fe=l.baseState;g=0,ie=P=k=null,T=o;do{var K=T.lane&-536870913,W=K!==T.lane;if(W?(De&K)===K:(a&K)===K){K!==0&&K===Xa&&(Wr=!0),ie!==null&&(ie=ie.next={lane:0,tag:T.tag,payload:T.payload,callback:null,next:null});e:{var _e=e,we=T;K=t;var Ze=n;switch(we.tag){case 1:if(_e=we.payload,typeof _e=="function"){fe=_e.call(Ze,fe,K);break e}fe=_e;break e;case 3:_e.flags=_e.flags&-65537|128;case 0:if(_e=we.payload,K=typeof _e=="function"?_e.call(Ze,fe,K):_e,K==null)break e;fe=A({},fe,K);break e;case 2:Fn=!0}}K=T.callback,K!==null&&(e.flags|=64,W&&(e.flags|=8192),W=l.callbacks,W===null?l.callbacks=[K]:W.push(K))}else W={lane:K,tag:T.tag,payload:T.payload,callback:T.callback,next:null},ie===null?(P=ie=W,k=fe):ie=ie.next=W,g|=K;if(T=T.next,T===null){if(T=l.shared.pending,T===null)break;W=T,T=W.next,W.next=null,l.lastBaseUpdate=W,l.shared.pending=null}}while(!0);ie===null&&(k=fe),l.baseState=k,l.firstBaseUpdate=P,l.lastBaseUpdate=ie,o===null&&(l.shared.lanes=0),Kn|=g,e.lanes=g,e.memoizedState=fe}}function uf(e,t){if(typeof e!="function")throw Error(u(191,e));e.call(t)}function of(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)uf(n[e],t)}var ts=C(null),Wi=C(0);function cf(e,t){e=On,ae(Wi,e),ae(ts,t),On=e|t.baseLanes}function eu(){ae(Wi,On),ae(ts,ts.current)}function tu(){On=Wi.current,R(ts),R(Wi)}var Nt=C(null),Wt=null;function Qn(e){var t=e.alternate;ae(lt,lt.current&1),ae(Nt,e),Wt===null&&(t===null||ts.current!==null||t.memoizedState!==null)&&(Wt=e)}function nu(e){ae(lt,lt.current),ae(Nt,e),Wt===null&&(Wt=e)}function ff(e){e.tag===22?(ae(lt,lt.current),ae(Nt,e),Wt===null&&(Wt=e)):Pn()}function Pn(){ae(lt,lt.current),ae(Nt,Nt.current)}function Bt(e){R(Nt),Wt===e&&(Wt=null),R(lt)}var lt=C(0);function el(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||uo(n)||oo(n)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Sn=0,Oe=null,Qe=null,ot=null,tl=!1,ns=!1,Ta=!1,nl=0,Qs=0,as=null,sv=0;function st(){throw Error(u(321))}function au(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Dt(e[n],t[n]))return!1;return!0}function su(e,t,n,a,l,o){return Sn=o,Oe=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,F.H=e===null||e.memoizedState===null?Zf:yu,Ta=!1,o=n(a,l),Ta=!1,ns&&(o=mf(t,n,a,l)),df(e),o}function df(e){F.H=Is;var t=Qe!==null&&Qe.next!==null;if(Sn=0,ot=Qe=Oe=null,tl=!1,Qs=0,as=null,t)throw Error(u(300));e===null||ct||(e=e.dependencies,e!==null&&Qi(e)&&(ct=!0))}function mf(e,t,n,a){Oe=e;var l=0;do{if(ns&&(as=null),Qs=0,ns=!1,25<=l)throw Error(u(301));if(l+=1,ot=Qe=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}F.H=If,o=t(n,a)}while(ns);return o}function iv(){var e=F.H,t=e.useState()[0];return t=typeof t.then=="function"?Ps(t):t,e=e.useState()[0],(Qe!==null?Qe.memoizedState:null)!==e&&(Oe.flags|=1024),t}function iu(){var e=nl!==0;return nl=0,e}function lu(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function ru(e){if(tl){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}tl=!1}Sn=0,ot=Qe=Oe=null,ns=!1,Qs=nl=0,as=null}function xt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ot===null?Oe.memoizedState=ot=e:ot=ot.next=e,ot}function rt(){if(Qe===null){var e=Oe.alternate;e=e!==null?e.memoizedState:null}else e=Qe.next;var t=ot===null?Oe.memoizedState:ot.next;if(t!==null)ot=t,Qe=e;else{if(e===null)throw Oe.alternate===null?Error(u(467)):Error(u(310));Qe=e,e={memoizedState:Qe.memoizedState,baseState:Qe.baseState,baseQueue:Qe.baseQueue,queue:Qe.queue,next:null},ot===null?Oe.memoizedState=ot=e:ot=ot.next=e}return ot}function al(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ps(e){var t=Qs;return Qs+=1,as===null&&(as=[]),e=nf(as,e,t),t=Oe,(ot===null?t.memoizedState:ot.next)===null&&(t=t.alternate,F.H=t===null||t.memoizedState===null?Zf:yu),e}function sl(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Ps(e);if(e.$$typeof===J)return At(e)}throw Error(u(438,String(e)))}function uu(e){var t=null,n=Oe.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var a=Oe.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(l){return l.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=al(),Oe.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),a=0;a<e;a++)n[a]=ce;return t.index++,n}function xn(e,t){return typeof t=="function"?t(e):t}function il(e){var t=rt();return ou(t,Qe,e)}function ou(e,t,n){var a=e.queue;if(a===null)throw Error(u(311));a.lastRenderedReducer=n;var l=e.baseQueue,o=a.pending;if(o!==null){if(l!==null){var g=l.next;l.next=o.next,o.next=g}t.baseQueue=l=o,a.pending=null}if(o=e.baseState,l===null)e.memoizedState=o;else{t=l.next;var T=g=null,k=null,P=t,ie=!1;do{var fe=P.lane&-536870913;if(fe!==P.lane?(De&fe)===fe:(Sn&fe)===fe){var K=P.revertLane;if(K===0)k!==null&&(k=k.next={lane:0,revertLane:0,gesture:null,action:P.action,hasEagerState:P.hasEagerState,eagerState:P.eagerState,next:null}),fe===Xa&&(ie=!0);else if((Sn&K)===K){P=P.next,K===Xa&&(ie=!0);continue}else fe={lane:0,revertLane:P.revertLane,gesture:null,action:P.action,hasEagerState:P.hasEagerState,eagerState:P.eagerState,next:null},k===null?(T=k=fe,g=o):k=k.next=fe,Oe.lanes|=K,Kn|=K;fe=P.action,Ta&&n(o,fe),o=P.hasEagerState?P.eagerState:n(o,fe)}else K={lane:fe,revertLane:P.revertLane,gesture:P.gesture,action:P.action,hasEagerState:P.hasEagerState,eagerState:P.eagerState,next:null},k===null?(T=k=K,g=o):k=k.next=K,Oe.lanes|=fe,Kn|=fe;P=P.next}while(P!==null&&P!==t);if(k===null?g=o:k.next=T,!Dt(o,e.memoizedState)&&(ct=!0,ie&&(n=$a,n!==null)))throw n;e.memoizedState=o,e.baseState=g,e.baseQueue=k,a.lastRenderedState=o}return l===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function cu(e){var t=rt(),n=t.queue;if(n===null)throw Error(u(311));n.lastRenderedReducer=e;var a=n.dispatch,l=n.pending,o=t.memoizedState;if(l!==null){n.pending=null;var g=l=l.next;do o=e(o,g.action),g=g.next;while(g!==l);Dt(o,t.memoizedState)||(ct=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,a]}function pf(e,t,n){var a=Oe,l=rt(),o=Ne;if(o){if(n===void 0)throw Error(u(407));n=n()}else n=t();var g=!Dt((Qe||l).memoizedState,n);if(g&&(l.memoizedState=n,ct=!0),l=l.queue,mu(vf.bind(null,a,l,e),[e]),l.getSnapshot!==t||g||ot!==null&&ot.memoizedState.tag&1){if(a.flags|=2048,ss(9,{destroy:void 0},gf.bind(null,a,l,n,t),null),Ke===null)throw Error(u(349));o||(Sn&127)!==0||hf(a,t,n)}return n}function hf(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Oe.updateQueue,t===null?(t=al(),Oe.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function gf(e,t,n,a){t.value=n,t.getSnapshot=a,Af(t)&&yf(e)}function vf(e,t,n){return n(function(){Af(t)&&yf(e)})}function Af(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Dt(e,n)}catch{return!0}}function yf(e){var t=va(e,2);t!==null&&Lt(t,e,2)}function fu(e){var t=xt();if(typeof e=="function"){var n=e;if(e=n(),Ta){Yt(!0);try{n()}finally{Yt(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:xn,lastRenderedState:e},t}function bf(e,t,n,a){return e.baseState=n,ou(e,Qe,typeof a=="function"?a:xn)}function lv(e,t,n,a,l){if(ul(e))throw Error(u(485));if(e=t.action,e!==null){var o={payload:l,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(g){o.listeners.push(g)}};F.T!==null?n(!0):o.isTransition=!1,a(o),n=t.pending,n===null?(o.next=t.pending=o,_f(t,o)):(o.next=n.next,t.pending=n.next=o)}}function _f(e,t){var n=t.action,a=t.payload,l=e.state;if(t.isTransition){var o=F.T,g={};F.T=g;try{var T=n(l,a),k=F.S;k!==null&&k(g,T),jf(e,t,T)}catch(P){du(e,t,P)}finally{o!==null&&g.types!==null&&(o.types=g.types),F.T=o}}else try{o=n(l,a),jf(e,t,o)}catch(P){du(e,t,P)}}function jf(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(a){Sf(e,t,a)},function(a){return du(e,t,a)}):Sf(e,t,n)}function Sf(e,t,n){t.status="fulfilled",t.value=n,xf(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,_f(e,n)))}function du(e,t,n){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=n,xf(t),t=t.next;while(t!==a)}e.action=null}function xf(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Ef(e,t){return t}function Tf(e,t){if(Ne){var n=Ke.formState;if(n!==null){e:{var a=Oe;if(Ne){if($e){t:{for(var l=$e,o=$t;l.nodeType!==8;){if(!o){l=null;break t}if(l=en(l.nextSibling),l===null){l=null;break t}}o=l.data,l=o==="F!"||o==="F"?l:null}if(l){$e=en(l.nextSibling),a=l.data==="F!";break e}}Hn(a)}a=!1}a&&(t=n[0])}}return n=xt(),n.memoizedState=n.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ef,lastRenderedState:t},n.queue=a,n=Vf.bind(null,Oe,a),a.dispatch=n,a=fu(!1),o=Au.bind(null,Oe,!1,a.queue),a=xt(),l={state:t,dispatch:null,action:e,pending:null},a.queue=l,n=lv.bind(null,Oe,l,o,n),l.dispatch=n,a.memoizedState=e,[t,n,!1]}function qf(e){var t=rt();return Cf(t,Qe,e)}function Cf(e,t,n){if(t=ou(e,t,Ef)[0],e=il(xn)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=Ps(t)}catch(g){throw g===Wa?Ii:g}else a=t;t=rt();var l=t.queue,o=l.dispatch;return n!==t.memoizedState&&(Oe.flags|=2048,ss(9,{destroy:void 0},rv.bind(null,l,n),null)),[a,o,e]}function rv(e,t){e.action=t}function wf(e){var t=rt(),n=Qe;if(n!==null)return Cf(t,n,e);rt(),t=t.memoizedState,n=rt();var a=n.queue.dispatch;return n.memoizedState=e,[t,a,!1]}function ss(e,t,n,a){return e={tag:e,create:n,deps:a,inst:t,next:null},t=Oe.updateQueue,t===null&&(t=al(),Oe.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(a=n.next,n.next=e,e.next=a,t.lastEffect=e),e}function Jf(){return rt().memoizedState}function ll(e,t,n,a){var l=xt();Oe.flags|=e,l.memoizedState=ss(1|t,{destroy:void 0},n,a===void 0?null:a)}function rl(e,t,n,a){var l=rt();a=a===void 0?null:a;var o=l.memoizedState.inst;Qe!==null&&a!==null&&au(a,Qe.memoizedState.deps)?l.memoizedState=ss(t,o,n,a):(Oe.flags|=e,l.memoizedState=ss(1|t,o,n,a))}function Of(e,t){ll(8390656,8,e,t)}function mu(e,t){rl(2048,8,e,t)}function uv(e){Oe.flags|=4;var t=Oe.updateQueue;if(t===null)t=al(),Oe.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Rf(e){var t=rt().memoizedState;return uv({ref:t,nextImpl:e}),function(){if((He&2)!==0)throw Error(u(440));return t.impl.apply(void 0,arguments)}}function Mf(e,t){return rl(4,2,e,t)}function zf(e,t){return rl(4,4,e,t)}function Lf(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Df(e,t,n){n=n!=null?n.concat([e]):null,rl(4,4,Lf.bind(null,t,e),n)}function pu(){}function kf(e,t){var n=rt();t=t===void 0?null:t;var a=n.memoizedState;return t!==null&&au(t,a[1])?a[0]:(n.memoizedState=[e,t],e)}function Nf(e,t){var n=rt();t=t===void 0?null:t;var a=n.memoizedState;if(t!==null&&au(t,a[1]))return a[0];if(a=e(),Ta){Yt(!0);try{e()}finally{Yt(!1)}}return n.memoizedState=[a,t],a}function hu(e,t,n){return n===void 0||(Sn&1073741824)!==0&&(De&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=Bd(),Oe.lanes|=e,Kn|=e,n)}function Bf(e,t,n,a){return Dt(n,t)?n:ts.current!==null?(e=hu(e,n,a),Dt(e,t)||(ct=!0),e):(Sn&42)===0||(Sn&1073741824)!==0&&(De&261930)===0?(ct=!0,e.memoizedState=n):(e=Bd(),Oe.lanes|=e,Kn|=e,t)}function Uf(e,t,n,a,l){var o=G.p;G.p=o!==0&&8>o?o:8;var g=F.T,T={};F.T=T,Au(e,!1,t,n);try{var k=l(),P=F.S;if(P!==null&&P(T,k),k!==null&&typeof k=="object"&&typeof k.then=="function"){var ie=av(k,a);Zs(e,t,ie,Gt(e))}else Zs(e,t,a,Gt(e))}catch(fe){Zs(e,t,{then:function(){},status:"rejected",reason:fe},Gt())}finally{G.p=o,g!==null&&T.types!==null&&(g.types=T.types),F.T=g}}function ov(){}function gu(e,t,n,a){if(e.tag!==5)throw Error(u(476));var l=Hf(e).queue;Uf(e,l,t,me,n===null?ov:function(){return Gf(e),n(a)})}function Hf(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:me,baseState:me,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:xn,lastRenderedState:me},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:xn,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Gf(e){var t=Hf(e);t.next===null&&(t=e.alternate.memoizedState),Zs(e,t.next.queue,{},Gt())}function vu(){return At(fi)}function Ff(){return rt().memoizedState}function Yf(){return rt().memoizedState}function cv(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Gt();e=Yn(n);var a=Vn(t,e,n);a!==null&&(Lt(a,t,n),Fs(a,t,n)),t={cache:Qr()},e.payload=t;return}t=t.return}}function fv(e,t,n){var a=Gt();n={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},ul(e)?Qf(t,n):(n=Lr(e,t,n,a),n!==null&&(Lt(n,e,a),Pf(n,t,a)))}function Vf(e,t,n){var a=Gt();Zs(e,t,n,a)}function Zs(e,t,n,a){var l={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(ul(e))Qf(t,l);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var g=t.lastRenderedState,T=o(g,n);if(l.hasEagerState=!0,l.eagerState=T,Dt(T,g))return Gi(e,t,l,0),Ke===null&&Hi(),!1}catch{}finally{}if(n=Lr(e,t,l,a),n!==null)return Lt(n,e,a),Pf(n,t,a),!0}return!1}function Au(e,t,n,a){if(a={lane:2,revertLane:Ku(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},ul(e)){if(t)throw Error(u(479))}else t=Lr(e,n,a,2),t!==null&&Lt(t,e,2)}function ul(e){var t=e.alternate;return e===Oe||t!==null&&t===Oe}function Qf(e,t){ns=tl=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Pf(e,t,n){if((n&4194048)!==0){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,Xo(e,n)}}var Is={readContext:At,use:sl,useCallback:st,useContext:st,useEffect:st,useImperativeHandle:st,useLayoutEffect:st,useInsertionEffect:st,useMemo:st,useReducer:st,useRef:st,useState:st,useDebugValue:st,useDeferredValue:st,useTransition:st,useSyncExternalStore:st,useId:st,useHostTransitionStatus:st,useFormState:st,useActionState:st,useOptimistic:st,useMemoCache:st,useCacheRefresh:st};Is.useEffectEvent=st;var Zf={readContext:At,use:sl,useCallback:function(e,t){return xt().memoizedState=[e,t===void 0?null:t],e},useContext:At,useEffect:Of,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,ll(4194308,4,Lf.bind(null,t,e),n)},useLayoutEffect:function(e,t){return ll(4194308,4,e,t)},useInsertionEffect:function(e,t){ll(4,2,e,t)},useMemo:function(e,t){var n=xt();t=t===void 0?null:t;var a=e();if(Ta){Yt(!0);try{e()}finally{Yt(!1)}}return n.memoizedState=[a,t],a},useReducer:function(e,t,n){var a=xt();if(n!==void 0){var l=n(t);if(Ta){Yt(!0);try{n(t)}finally{Yt(!1)}}}else l=t;return a.memoizedState=a.baseState=l,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:l},a.queue=e,e=e.dispatch=fv.bind(null,Oe,e),[a.memoizedState,e]},useRef:function(e){var t=xt();return e={current:e},t.memoizedState=e},useState:function(e){e=fu(e);var t=e.queue,n=Vf.bind(null,Oe,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:pu,useDeferredValue:function(e,t){var n=xt();return hu(n,e,t)},useTransition:function(){var e=fu(!1);return e=Uf.bind(null,Oe,e.queue,!0,!1),xt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var a=Oe,l=xt();if(Ne){if(n===void 0)throw Error(u(407));n=n()}else{if(n=t(),Ke===null)throw Error(u(349));(De&127)!==0||hf(a,t,n)}l.memoizedState=n;var o={value:n,getSnapshot:t};return l.queue=o,Of(vf.bind(null,a,o,e),[e]),a.flags|=2048,ss(9,{destroy:void 0},gf.bind(null,a,o,n,t),null),n},useId:function(){var e=xt(),t=Ke.identifierPrefix;if(Ne){var n=cn,a=on;n=(a&~(1<<32-nt(a)-1)).toString(32)+n,t="_"+t+"R_"+n,n=nl++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=sv++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:vu,useFormState:Tf,useActionState:Tf,useOptimistic:function(e){var t=xt();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Au.bind(null,Oe,!0,n),n.dispatch=t,[e,t]},useMemoCache:uu,useCacheRefresh:function(){return xt().memoizedState=cv.bind(null,Oe)},useEffectEvent:function(e){var t=xt(),n={impl:e};return t.memoizedState=n,function(){if((He&2)!==0)throw Error(u(440));return n.impl.apply(void 0,arguments)}}},yu={readContext:At,use:sl,useCallback:kf,useContext:At,useEffect:mu,useImperativeHandle:Df,useInsertionEffect:Mf,useLayoutEffect:zf,useMemo:Nf,useReducer:il,useRef:Jf,useState:function(){return il(xn)},useDebugValue:pu,useDeferredValue:function(e,t){var n=rt();return Bf(n,Qe.memoizedState,e,t)},useTransition:function(){var e=il(xn)[0],t=rt().memoizedState;return[typeof e=="boolean"?e:Ps(e),t]},useSyncExternalStore:pf,useId:Ff,useHostTransitionStatus:vu,useFormState:qf,useActionState:qf,useOptimistic:function(e,t){var n=rt();return bf(n,Qe,e,t)},useMemoCache:uu,useCacheRefresh:Yf};yu.useEffectEvent=Rf;var If={readContext:At,use:sl,useCallback:kf,useContext:At,useEffect:mu,useImperativeHandle:Df,useInsertionEffect:Mf,useLayoutEffect:zf,useMemo:Nf,useReducer:cu,useRef:Jf,useState:function(){return cu(xn)},useDebugValue:pu,useDeferredValue:function(e,t){var n=rt();return Qe===null?hu(n,e,t):Bf(n,Qe.memoizedState,e,t)},useTransition:function(){var e=cu(xn)[0],t=rt().memoizedState;return[typeof e=="boolean"?e:Ps(e),t]},useSyncExternalStore:pf,useId:Ff,useHostTransitionStatus:vu,useFormState:wf,useActionState:wf,useOptimistic:function(e,t){var n=rt();return Qe!==null?bf(n,Qe,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:uu,useCacheRefresh:Yf};If.useEffectEvent=Rf;function bu(e,t,n,a){t=e.memoizedState,n=n(a,t),n=n==null?t:A({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var _u={enqueueSetState:function(e,t,n){e=e._reactInternals;var a=Gt(),l=Yn(a);l.payload=t,n!=null&&(l.callback=n),t=Vn(e,l,a),t!==null&&(Lt(t,e,a),Fs(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var a=Gt(),l=Yn(a);l.tag=1,l.payload=t,n!=null&&(l.callback=n),t=Vn(e,l,a),t!==null&&(Lt(t,e,a),Fs(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Gt(),a=Yn(n);a.tag=2,t!=null&&(a.callback=t),t=Vn(e,a,n),t!==null&&(Lt(t,e,n),Fs(t,e,n))}};function Kf(e,t,n,a,l,o,g){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,o,g):t.prototype&&t.prototype.isPureReactComponent?!Ls(n,a)||!Ls(l,o):!0}function Xf(e,t,n,a){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,a),t.state!==e&&_u.enqueueReplaceState(t,t.state,null)}function qa(e,t){var n=t;if("ref"in t){n={};for(var a in t)a!=="ref"&&(n[a]=t[a])}if(e=e.defaultProps){n===t&&(n=A({},n));for(var l in e)n[l]===void 0&&(n[l]=e[l])}return n}function $f(e){Ui(e)}function Wf(e){console.error(e)}function ed(e){Ui(e)}function ol(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function td(e,t,n){try{var a=e.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function ju(e,t,n){return n=Yn(n),n.tag=3,n.payload={element:null},n.callback=function(){ol(e,t)},n}function nd(e){return e=Yn(e),e.tag=3,e}function ad(e,t,n,a){var l=n.type.getDerivedStateFromError;if(typeof l=="function"){var o=a.value;e.payload=function(){return l(o)},e.callback=function(){td(t,n,a)}}var g=n.stateNode;g!==null&&typeof g.componentDidCatch=="function"&&(e.callback=function(){td(t,n,a),typeof l!="function"&&(Xn===null?Xn=new Set([this]):Xn.add(this));var T=a.stack;this.componentDidCatch(a.value,{componentStack:T!==null?T:""})})}function dv(e,t,n,a,l){if(n.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=n.alternate,t!==null&&Ka(t,n,l,!0),n=Nt.current,n!==null){switch(n.tag){case 31:case 13:return Wt===null?_l():n.alternate===null&&it===0&&(it=3),n.flags&=-257,n.flags|=65536,n.lanes=l,a===Ki?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([a]):t.add(a),Pu(e,a,l)),!1;case 22:return n.flags|=65536,a===Ki?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([a]):n.add(a)),Pu(e,a,l)),!1}throw Error(u(435,n.tag))}return Pu(e,a,l),_l(),!1}if(Ne)return t=Nt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=l,a!==Hr&&(e=Error(u(422),{cause:a}),Ns(It(e,n)))):(a!==Hr&&(t=Error(u(423),{cause:a}),Ns(It(t,n))),e=e.current.alternate,e.flags|=65536,l&=-l,e.lanes|=l,a=It(a,n),l=ju(e.stateNode,a,l),$r(e,l),it!==4&&(it=2)),!1;var o=Error(u(520),{cause:a});if(o=It(o,n),ai===null?ai=[o]:ai.push(o),it!==4&&(it=2),t===null)return!0;a=It(a,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=l&-l,n.lanes|=e,e=ju(n.stateNode,a,e),$r(n,e),!1;case 1:if(t=n.type,o=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||o!==null&&typeof o.componentDidCatch=="function"&&(Xn===null||!Xn.has(o))))return n.flags|=65536,l&=-l,n.lanes|=l,l=nd(l),ad(l,e,n,a),$r(n,l),!1}n=n.return}while(n!==null);return!1}var Su=Error(u(461)),ct=!1;function yt(e,t,n,a){t.child=e===null?rf(t,null,n,a):Ea(t,e.child,n,a)}function sd(e,t,n,a,l){n=n.render;var o=t.ref;if("ref"in a){var g={};for(var T in a)T!=="ref"&&(g[T]=a[T])}else g=a;return _a(t),a=su(e,t,n,g,o,l),T=iu(),e!==null&&!ct?(lu(e,t,l),En(e,t,l)):(Ne&&T&&Br(t),t.flags|=1,yt(e,t,a,l),t.child)}function id(e,t,n,a,l){if(e===null){var o=n.type;return typeof o=="function"&&!Dr(o)&&o.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=o,ld(e,t,o,a,l)):(e=Yi(n.type,null,a,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,!Ou(e,l)){var g=o.memoizedProps;if(n=n.compare,n=n!==null?n:Ls,n(g,a)&&e.ref===t.ref)return En(e,t,l)}return t.flags|=1,e=yn(o,a),e.ref=t.ref,e.return=t,t.child=e}function ld(e,t,n,a,l){if(e!==null){var o=e.memoizedProps;if(Ls(o,a)&&e.ref===t.ref)if(ct=!1,t.pendingProps=a=o,Ou(e,l))(e.flags&131072)!==0&&(ct=!0);else return t.lanes=e.lanes,En(e,t,l)}return xu(e,t,n,a,l)}function rd(e,t,n,a){var l=a.children,o=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((t.flags&128)!==0){if(o=o!==null?o.baseLanes|n:n,e!==null){for(a=t.child=e.child,l=0;a!==null;)l=l|a.lanes|a.childLanes,a=a.sibling;a=l&~o}else a=0,t.child=null;return ud(e,t,o,n,a)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Zi(t,o!==null?o.cachePool:null),o!==null?cf(t,o):eu(),ff(t);else return a=t.lanes=536870912,ud(e,t,o!==null?o.baseLanes|n:n,n,a)}else o!==null?(Zi(t,o.cachePool),cf(t,o),Pn(),t.memoizedState=null):(e!==null&&Zi(t,null),eu(),Pn());return yt(e,t,l,n),t.child}function Ks(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function ud(e,t,n,a,l){var o=Zr();return o=o===null?null:{parent:ut._currentValue,pool:o},t.memoizedState={baseLanes:n,cachePool:o},e!==null&&Zi(t,null),eu(),ff(t),e!==null&&Ka(e,t,a,!0),t.childLanes=l,null}function cl(e,t){return t=dl({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function od(e,t,n){return Ea(t,e.child,null,n),e=cl(t,t.pendingProps),e.flags|=2,Bt(t),t.memoizedState=null,e}function mv(e,t,n){var a=t.pendingProps,l=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(Ne){if(a.mode==="hidden")return e=cl(t,a),t.lanes=536870912,Ks(null,e);if(nu(t),(e=$e)?(e=_m(e,$t),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Bn!==null?{id:on,overflow:cn}:null,retryLane:536870912,hydrationErrors:null},n=Vc(e),n.return=t,t.child=n,vt=t,$e=null)):e=null,e===null)throw Hn(t);return t.lanes=536870912,null}return cl(t,a)}var o=e.memoizedState;if(o!==null){var g=o.dehydrated;if(nu(t),l)if(t.flags&256)t.flags&=-257,t=od(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(u(558));else if(ct||Ka(e,t,n,!1),l=(n&e.childLanes)!==0,ct||l){if(a=Ke,a!==null&&(g=$o(a,n),g!==0&&g!==o.retryLane))throw o.retryLane=g,va(e,g),Lt(a,e,g),Su;_l(),t=od(e,t,n)}else e=o.treeContext,$e=en(g.nextSibling),vt=t,Ne=!0,Un=null,$t=!1,e!==null&&Zc(t,e),t=cl(t,a),t.flags|=4096;return t}return e=yn(e.child,{mode:a.mode,children:a.children}),e.ref=t.ref,t.child=e,e.return=t,e}function fl(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(u(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function xu(e,t,n,a,l){return _a(t),n=su(e,t,n,a,void 0,l),a=iu(),e!==null&&!ct?(lu(e,t,l),En(e,t,l)):(Ne&&a&&Br(t),t.flags|=1,yt(e,t,n,l),t.child)}function cd(e,t,n,a,l,o){return _a(t),t.updateQueue=null,n=mf(t,a,n,l),df(e),a=iu(),e!==null&&!ct?(lu(e,t,o),En(e,t,o)):(Ne&&a&&Br(t),t.flags|=1,yt(e,t,n,o),t.child)}function fd(e,t,n,a,l){if(_a(t),t.stateNode===null){var o=Qa,g=n.contextType;typeof g=="object"&&g!==null&&(o=At(g)),o=new n(a,o),t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,o.updater=_u,t.stateNode=o,o._reactInternals=t,o=t.stateNode,o.props=a,o.state=t.memoizedState,o.refs={},Kr(t),g=n.contextType,o.context=typeof g=="object"&&g!==null?At(g):Qa,o.state=t.memoizedState,g=n.getDerivedStateFromProps,typeof g=="function"&&(bu(t,n,g,a),o.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(g=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),g!==o.state&&_u.enqueueReplaceState(o,o.state,null),Vs(t,a,o,l),Ys(),o.state=t.memoizedState),typeof o.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(e===null){o=t.stateNode;var T=t.memoizedProps,k=qa(n,T);o.props=k;var P=o.context,ie=n.contextType;g=Qa,typeof ie=="object"&&ie!==null&&(g=At(ie));var fe=n.getDerivedStateFromProps;ie=typeof fe=="function"||typeof o.getSnapshotBeforeUpdate=="function",T=t.pendingProps!==T,ie||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(T||P!==g)&&Xf(t,o,a,g),Fn=!1;var K=t.memoizedState;o.state=K,Vs(t,a,o,l),Ys(),P=t.memoizedState,T||K!==P||Fn?(typeof fe=="function"&&(bu(t,n,fe,a),P=t.memoizedState),(k=Fn||Kf(t,n,k,a,K,P,g))?(ie||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(t.flags|=4194308)):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=P),o.props=a,o.state=P,o.context=g,a=k):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{o=t.stateNode,Xr(e,t),g=t.memoizedProps,ie=qa(n,g),o.props=ie,fe=t.pendingProps,K=o.context,P=n.contextType,k=Qa,typeof P=="object"&&P!==null&&(k=At(P)),T=n.getDerivedStateFromProps,(P=typeof T=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(g!==fe||K!==k)&&Xf(t,o,a,k),Fn=!1,K=t.memoizedState,o.state=K,Vs(t,a,o,l),Ys();var W=t.memoizedState;g!==fe||K!==W||Fn||e!==null&&e.dependencies!==null&&Qi(e.dependencies)?(typeof T=="function"&&(bu(t,n,T,a),W=t.memoizedState),(ie=Fn||Kf(t,n,ie,a,K,W,k)||e!==null&&e.dependencies!==null&&Qi(e.dependencies))?(P||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(a,W,k),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(a,W,k)),typeof o.componentDidUpdate=="function"&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof o.componentDidUpdate!="function"||g===e.memoizedProps&&K===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||g===e.memoizedProps&&K===e.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=W),o.props=a,o.state=W,o.context=k,a=ie):(typeof o.componentDidUpdate!="function"||g===e.memoizedProps&&K===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||g===e.memoizedProps&&K===e.memoizedState||(t.flags|=1024),a=!1)}return o=a,fl(e,t),a=(t.flags&128)!==0,o||a?(o=t.stateNode,n=a&&typeof n.getDerivedStateFromError!="function"?null:o.render(),t.flags|=1,e!==null&&a?(t.child=Ea(t,e.child,null,l),t.child=Ea(t,null,n,l)):yt(e,t,n,l),t.memoizedState=o.state,e=t.child):e=En(e,t,l),e}function dd(e,t,n,a){return ya(),t.flags|=256,yt(e,t,n,a),t.child}var Eu={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Tu(e){return{baseLanes:e,cachePool:ef()}}function qu(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=Ht),e}function md(e,t,n){var a=t.pendingProps,l=!1,o=(t.flags&128)!==0,g;if((g=o)||(g=e!==null&&e.memoizedState===null?!1:(lt.current&2)!==0),g&&(l=!0,t.flags&=-129),g=(t.flags&32)!==0,t.flags&=-33,e===null){if(Ne){if(l?Qn(t):Pn(),(e=$e)?(e=_m(e,$t),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Bn!==null?{id:on,overflow:cn}:null,retryLane:536870912,hydrationErrors:null},n=Vc(e),n.return=t,t.child=n,vt=t,$e=null)):e=null,e===null)throw Hn(t);return oo(e)?t.lanes=32:t.lanes=536870912,null}var T=a.children;return a=a.fallback,l?(Pn(),l=t.mode,T=dl({mode:"hidden",children:T},l),a=Aa(a,l,n,null),T.return=t,a.return=t,T.sibling=a,t.child=T,a=t.child,a.memoizedState=Tu(n),a.childLanes=qu(e,g,n),t.memoizedState=Eu,Ks(null,a)):(Qn(t),Cu(t,T))}var k=e.memoizedState;if(k!==null&&(T=k.dehydrated,T!==null)){if(o)t.flags&256?(Qn(t),t.flags&=-257,t=wu(e,t,n)):t.memoizedState!==null?(Pn(),t.child=e.child,t.flags|=128,t=null):(Pn(),T=a.fallback,l=t.mode,a=dl({mode:"visible",children:a.children},l),T=Aa(T,l,n,null),T.flags|=2,a.return=t,T.return=t,a.sibling=T,t.child=a,Ea(t,e.child,null,n),a=t.child,a.memoizedState=Tu(n),a.childLanes=qu(e,g,n),t.memoizedState=Eu,t=Ks(null,a));else if(Qn(t),oo(T)){if(g=T.nextSibling&&T.nextSibling.dataset,g)var P=g.dgst;g=P,a=Error(u(419)),a.stack="",a.digest=g,Ns({value:a,source:null,stack:null}),t=wu(e,t,n)}else if(ct||Ka(e,t,n,!1),g=(n&e.childLanes)!==0,ct||g){if(g=Ke,g!==null&&(a=$o(g,n),a!==0&&a!==k.retryLane))throw k.retryLane=a,va(e,a),Lt(g,e,a),Su;uo(T)||_l(),t=wu(e,t,n)}else uo(T)?(t.flags|=192,t.child=e.child,t=null):(e=k.treeContext,$e=en(T.nextSibling),vt=t,Ne=!0,Un=null,$t=!1,e!==null&&Zc(t,e),t=Cu(t,a.children),t.flags|=4096);return t}return l?(Pn(),T=a.fallback,l=t.mode,k=e.child,P=k.sibling,a=yn(k,{mode:"hidden",children:a.children}),a.subtreeFlags=k.subtreeFlags&65011712,P!==null?T=yn(P,T):(T=Aa(T,l,n,null),T.flags|=2),T.return=t,a.return=t,a.sibling=T,t.child=a,Ks(null,a),a=t.child,T=e.child.memoizedState,T===null?T=Tu(n):(l=T.cachePool,l!==null?(k=ut._currentValue,l=l.parent!==k?{parent:k,pool:k}:l):l=ef(),T={baseLanes:T.baseLanes|n,cachePool:l}),a.memoizedState=T,a.childLanes=qu(e,g,n),t.memoizedState=Eu,Ks(e.child,a)):(Qn(t),n=e.child,e=n.sibling,n=yn(n,{mode:"visible",children:a.children}),n.return=t,n.sibling=null,e!==null&&(g=t.deletions,g===null?(t.deletions=[e],t.flags|=16):g.push(e)),t.child=n,t.memoizedState=null,n)}function Cu(e,t){return t=dl({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function dl(e,t){return e=kt(22,e,null,t),e.lanes=0,e}function wu(e,t,n){return Ea(t,e.child,null,n),e=Cu(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function pd(e,t,n){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t),Yr(e.return,t,n)}function Ju(e,t,n,a,l,o){var g=e.memoizedState;g===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:l,treeForkCount:o}:(g.isBackwards=t,g.rendering=null,g.renderingStartTime=0,g.last=a,g.tail=n,g.tailMode=l,g.treeForkCount=o)}function hd(e,t,n){var a=t.pendingProps,l=a.revealOrder,o=a.tail;a=a.children;var g=lt.current,T=(g&2)!==0;if(T?(g=g&1|2,t.flags|=128):g&=1,ae(lt,g),yt(e,t,a,n),a=Ne?ks:0,!T&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&pd(e,n,t);else if(e.tag===19)pd(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(l){case"forwards":for(n=t.child,l=null;n!==null;)e=n.alternate,e!==null&&el(e)===null&&(l=n),n=n.sibling;n=l,n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null),Ju(t,!1,l,n,o,a);break;case"backwards":case"unstable_legacy-backwards":for(n=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&el(e)===null){t.child=l;break}e=l.sibling,l.sibling=n,n=l,l=e}Ju(t,!0,n,null,o,a);break;case"together":Ju(t,!1,null,null,void 0,a);break;default:t.memoizedState=null}return t.child}function En(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Kn|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(Ka(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(u(153));if(t.child!==null){for(e=t.child,n=yn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=yn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Ou(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Qi(e)))}function pv(e,t,n){switch(t.tag){case 3:xe(t,t.stateNode.containerInfo),Gn(t,ut,e.memoizedState.cache),ya();break;case 27:case 5:et(t);break;case 4:xe(t,t.stateNode.containerInfo);break;case 10:Gn(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,nu(t),null;break;case 13:var a=t.memoizedState;if(a!==null)return a.dehydrated!==null?(Qn(t),t.flags|=128,null):(n&t.child.childLanes)!==0?md(e,t,n):(Qn(t),e=En(e,t,n),e!==null?e.sibling:null);Qn(t);break;case 19:var l=(e.flags&128)!==0;if(a=(n&t.childLanes)!==0,a||(Ka(e,t,n,!1),a=(n&t.childLanes)!==0),l){if(a)return hd(e,t,n);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),ae(lt,lt.current),a)break;return null;case 22:return t.lanes=0,rd(e,t,n,t.pendingProps);case 24:Gn(t,ut,e.memoizedState.cache)}return En(e,t,n)}function gd(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)ct=!0;else{if(!Ou(e,n)&&(t.flags&128)===0)return ct=!1,pv(e,t,n);ct=(e.flags&131072)!==0}else ct=!1,Ne&&(t.flags&1048576)!==0&&Pc(t,ks,t.index);switch(t.lanes=0,t.tag){case 16:e:{var a=t.pendingProps;if(e=Sa(t.elementType),t.type=e,typeof e=="function")Dr(e)?(a=qa(e,a),t.tag=1,t=fd(null,t,e,a,n)):(t.tag=0,t=xu(null,t,e,a,n));else{if(e!=null){var l=e.$$typeof;if(l===M){t.tag=11,t=sd(null,t,e,a,n);break e}else if(l===B){t.tag=14,t=id(null,t,e,a,n);break e}}throw t=j(e)||e,Error(u(306,t,""))}}return t;case 0:return xu(e,t,t.type,t.pendingProps,n);case 1:return a=t.type,l=qa(a,t.pendingProps),fd(e,t,a,l,n);case 3:e:{if(xe(t,t.stateNode.containerInfo),e===null)throw Error(u(387));a=t.pendingProps;var o=t.memoizedState;l=o.element,Xr(e,t),Vs(t,a,null,n);var g=t.memoizedState;if(a=g.cache,Gn(t,ut,a),a!==o.cache&&Vr(t,[ut],n,!0),Ys(),a=g.element,o.isDehydrated)if(o={element:a,isDehydrated:!1,cache:g.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=dd(e,t,a,n);break e}else if(a!==l){l=It(Error(u(424)),t),Ns(l),t=dd(e,t,a,n);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for($e=en(e.firstChild),vt=t,Ne=!0,Un=null,$t=!0,n=rf(t,null,a,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(ya(),a===l){t=En(e,t,n);break e}yt(e,t,a,n)}t=t.child}return t;case 26:return fl(e,t),e===null?(n=qm(t.type,null,t.pendingProps,null))?t.memoizedState=n:Ne||(n=t.type,e=t.pendingProps,a=Cl(be.current).createElement(n),a[gt]=t,a[wt]=e,bt(a,n,e),pt(a),t.stateNode=a):t.memoizedState=qm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return et(t),e===null&&Ne&&(a=t.stateNode=xm(t.type,t.pendingProps,be.current),vt=t,$t=!0,l=$e,ta(t.type)?(co=l,$e=en(a.firstChild)):$e=l),yt(e,t,t.pendingProps.children,n),fl(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&Ne&&((l=a=$e)&&(a=Yv(a,t.type,t.pendingProps,$t),a!==null?(t.stateNode=a,vt=t,$e=en(a.firstChild),$t=!1,l=!0):l=!1),l||Hn(t)),et(t),l=t.type,o=t.pendingProps,g=e!==null?e.memoizedProps:null,a=o.children,io(l,o)?a=null:g!==null&&io(l,g)&&(t.flags|=32),t.memoizedState!==null&&(l=su(e,t,iv,null,null,n),fi._currentValue=l),fl(e,t),yt(e,t,a,n),t.child;case 6:return e===null&&Ne&&((e=n=$e)&&(n=Vv(n,t.pendingProps,$t),n!==null?(t.stateNode=n,vt=t,$e=null,e=!0):e=!1),e||Hn(t)),null;case 13:return md(e,t,n);case 4:return xe(t,t.stateNode.containerInfo),a=t.pendingProps,e===null?t.child=Ea(t,null,a,n):yt(e,t,a,n),t.child;case 11:return sd(e,t,t.type,t.pendingProps,n);case 7:return yt(e,t,t.pendingProps,n),t.child;case 8:return yt(e,t,t.pendingProps.children,n),t.child;case 12:return yt(e,t,t.pendingProps.children,n),t.child;case 10:return a=t.pendingProps,Gn(t,t.type,a.value),yt(e,t,a.children,n),t.child;case 9:return l=t.type._context,a=t.pendingProps.children,_a(t),l=At(l),a=a(l),t.flags|=1,yt(e,t,a,n),t.child;case 14:return id(e,t,t.type,t.pendingProps,n);case 15:return ld(e,t,t.type,t.pendingProps,n);case 19:return hd(e,t,n);case 31:return mv(e,t,n);case 22:return rd(e,t,n,t.pendingProps);case 24:return _a(t),a=At(ut),e===null?(l=Zr(),l===null&&(l=Ke,o=Qr(),l.pooledCache=o,o.refCount++,o!==null&&(l.pooledCacheLanes|=n),l=o),t.memoizedState={parent:a,cache:l},Kr(t),Gn(t,ut,l)):((e.lanes&n)!==0&&(Xr(e,t),Vs(t,null,null,n),Ys()),l=e.memoizedState,o=t.memoizedState,l.parent!==a?(l={parent:a,cache:a},t.memoizedState=l,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=l),Gn(t,ut,a)):(a=o.cache,Gn(t,ut,a),a!==l.cache&&Vr(t,[ut],n,!0))),yt(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(u(156,t.tag))}function Tn(e){e.flags|=4}function Ru(e,t,n,a,l){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(l&335544128)===l)if(e.stateNode.complete)e.flags|=8192;else if(Fd())e.flags|=8192;else throw xa=Ki,Ir}else e.flags&=-16777217}function vd(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Rm(t))if(Fd())e.flags|=8192;else throw xa=Ki,Ir}function ml(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Io():536870912,e.lanes|=t,us|=t)}function Xs(e,t){if(!Ne)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null}}function We(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,a=0;if(t)for(var l=e.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags&65011712,a|=l.flags&65011712,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags,a|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=a,e.childLanes=n,t}function hv(e,t,n){var a=t.pendingProps;switch(Ur(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return We(t),null;case 1:return We(t),null;case 3:return n=t.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),jn(ut),Se(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Ia(t)?Tn(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Gr())),We(t),null;case 26:var l=t.type,o=t.memoizedState;return e===null?(Tn(t),o!==null?(We(t),vd(t,o)):(We(t),Ru(t,l,null,a,n))):o?o!==e.memoizedState?(Tn(t),We(t),vd(t,o)):(We(t),t.flags&=-16777217):(e=e.memoizedProps,e!==a&&Tn(t),We(t),Ru(t,l,e,a,n)),null;case 27:if(Xe(t),n=be.current,l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&Tn(t);else{if(!a){if(t.stateNode===null)throw Error(u(166));return We(t),null}e=ne.current,Ia(t)?Ic(t):(e=xm(l,a,n),t.stateNode=e,Tn(t))}return We(t),null;case 5:if(Xe(t),l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&Tn(t);else{if(!a){if(t.stateNode===null)throw Error(u(166));return We(t),null}if(o=ne.current,Ia(t))Ic(t);else{var g=Cl(be.current);switch(o){case 1:o=g.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:o=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":o=g.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":o=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":o=g.createElement("div"),o.innerHTML="<script><\/script>",o=o.removeChild(o.firstChild);break;case"select":o=typeof a.is=="string"?g.createElement("select",{is:a.is}):g.createElement("select"),a.multiple?o.multiple=!0:a.size&&(o.size=a.size);break;default:o=typeof a.is=="string"?g.createElement(l,{is:a.is}):g.createElement(l)}}o[gt]=t,o[wt]=a;e:for(g=t.child;g!==null;){if(g.tag===5||g.tag===6)o.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===t)break e;for(;g.sibling===null;){if(g.return===null||g.return===t)break e;g=g.return}g.sibling.return=g.return,g=g.sibling}t.stateNode=o;e:switch(bt(o,l,a),l){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&Tn(t)}}return We(t),Ru(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==a&&Tn(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(u(166));if(e=be.current,Ia(t)){if(e=t.stateNode,n=t.memoizedProps,a=null,l=vt,l!==null)switch(l.tag){case 27:case 5:a=l.memoizedProps}e[gt]=t,e=!!(e.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||mm(e.nodeValue,n)),e||Hn(t,!0)}else e=Cl(e).createTextNode(a),e[gt]=t,t.stateNode=e}return We(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(a=Ia(t),n!==null){if(e===null){if(!a)throw Error(u(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(557));e[gt]=t}else ya(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;We(t),e=!1}else n=Gr(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Bt(t),t):(Bt(t),null);if((t.flags&128)!==0)throw Error(u(558))}return We(t),null;case 13:if(a=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(l=Ia(t),a!==null&&a.dehydrated!==null){if(e===null){if(!l)throw Error(u(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(u(317));l[gt]=t}else ya(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;We(t),l=!1}else l=Gr(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),l=!0;if(!l)return t.flags&256?(Bt(t),t):(Bt(t),null)}return Bt(t),(t.flags&128)!==0?(t.lanes=n,t):(n=a!==null,e=e!==null&&e.memoizedState!==null,n&&(a=t.child,l=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(l=a.alternate.memoizedState.cachePool.pool),o=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(o=a.memoizedState.cachePool.pool),o!==l&&(a.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),ml(t,t.updateQueue),We(t),null);case 4:return Se(),e===null&&eo(t.stateNode.containerInfo),We(t),null;case 10:return jn(t.type),We(t),null;case 19:if(R(lt),a=t.memoizedState,a===null)return We(t),null;if(l=(t.flags&128)!==0,o=a.rendering,o===null)if(l)Xs(a,!1);else{if(it!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(o=el(e),o!==null){for(t.flags|=128,Xs(a,!1),e=o.updateQueue,t.updateQueue=e,ml(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Yc(n,e),n=n.sibling;return ae(lt,lt.current&1|2),Ne&&bn(t,a.treeForkCount),t.child}e=e.sibling}a.tail!==null&&ve()>Al&&(t.flags|=128,l=!0,Xs(a,!1),t.lanes=4194304)}else{if(!l)if(e=el(o),e!==null){if(t.flags|=128,l=!0,e=e.updateQueue,t.updateQueue=e,ml(t,e),Xs(a,!0),a.tail===null&&a.tailMode==="hidden"&&!o.alternate&&!Ne)return We(t),null}else 2*ve()-a.renderingStartTime>Al&&n!==536870912&&(t.flags|=128,l=!0,Xs(a,!1),t.lanes=4194304);a.isBackwards?(o.sibling=t.child,t.child=o):(e=a.last,e!==null?e.sibling=o:t.child=o,a.last=o)}return a.tail!==null?(e=a.tail,a.rendering=e,a.tail=e.sibling,a.renderingStartTime=ve(),e.sibling=null,n=lt.current,ae(lt,l?n&1|2:n&1),Ne&&bn(t,a.treeForkCount),e):(We(t),null);case 22:case 23:return Bt(t),tu(),a=t.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?(n&536870912)!==0&&(t.flags&128)===0&&(We(t),t.subtreeFlags&6&&(t.flags|=8192)):We(t),n=t.updateQueue,n!==null&&ml(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==n&&(t.flags|=2048),e!==null&&R(ja),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),jn(ut),We(t),null;case 25:return null;case 30:return null}throw Error(u(156,t.tag))}function gv(e,t){switch(Ur(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return jn(ut),Se(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Xe(t),null;case 31:if(t.memoizedState!==null){if(Bt(t),t.alternate===null)throw Error(u(340));ya()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Bt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(u(340));ya()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return R(lt),null;case 4:return Se(),null;case 10:return jn(t.type),null;case 22:case 23:return Bt(t),tu(),e!==null&&R(ja),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return jn(ut),null;case 25:return null;default:return null}}function Ad(e,t){switch(Ur(t),t.tag){case 3:jn(ut),Se();break;case 26:case 27:case 5:Xe(t);break;case 4:Se();break;case 31:t.memoizedState!==null&&Bt(t);break;case 13:Bt(t);break;case 19:R(lt);break;case 10:jn(t.type);break;case 22:case 23:Bt(t),tu(),e!==null&&R(ja);break;case 24:jn(ut)}}function $s(e,t){try{var n=t.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var l=a.next;n=l;do{if((n.tag&e)===e){a=void 0;var o=n.create,g=n.inst;a=o(),g.destroy=a}n=n.next}while(n!==l)}}catch(T){Ye(t,t.return,T)}}function Zn(e,t,n){try{var a=t.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var o=l.next;a=o;do{if((a.tag&e)===e){var g=a.inst,T=g.destroy;if(T!==void 0){g.destroy=void 0,l=t;var k=n,P=T;try{P()}catch(ie){Ye(l,k,ie)}}}a=a.next}while(a!==o)}}catch(ie){Ye(t,t.return,ie)}}function yd(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{of(t,n)}catch(a){Ye(e,e.return,a)}}}function bd(e,t,n){n.props=qa(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(a){Ye(e,t,a)}}function Ws(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:a=e.stateNode;break;default:a=e.stateNode}typeof n=="function"?e.refCleanup=n(a):n.current=a}}catch(l){Ye(e,t,l)}}function fn(e,t){var n=e.ref,a=e.refCleanup;if(n!==null)if(typeof a=="function")try{a()}catch(l){Ye(e,t,l)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(l){Ye(e,t,l)}else n.current=null}function _d(e){var t=e.type,n=e.memoizedProps,a=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break e;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(l){Ye(e,e.return,l)}}function Mu(e,t,n){try{var a=e.stateNode;Nv(a,e.type,n,t),a[wt]=t}catch(l){Ye(e,e.return,l)}}function jd(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&ta(e.type)||e.tag===4}function zu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||jd(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&ta(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Lu(e,t,n){var a=e.tag;if(a===5||a===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=vn));else if(a!==4&&(a===27&&ta(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(Lu(e,t,n),e=e.sibling;e!==null;)Lu(e,t,n),e=e.sibling}function pl(e,t,n){var a=e.tag;if(a===5||a===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(a!==4&&(a===27&&ta(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(pl(e,t,n),e=e.sibling;e!==null;)pl(e,t,n),e=e.sibling}function Sd(e){var t=e.stateNode,n=e.memoizedProps;try{for(var a=e.type,l=t.attributes;l.length;)t.removeAttributeNode(l[0]);bt(t,a,n),t[gt]=e,t[wt]=n}catch(o){Ye(e,e.return,o)}}var qn=!1,ft=!1,Du=!1,xd=typeof WeakSet=="function"?WeakSet:Set,ht=null;function vv(e,t){if(e=e.containerInfo,ao=Ll,e=Lc(e),wr(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var a=n.getSelection&&n.getSelection();if(a&&a.rangeCount!==0){n=a.anchorNode;var l=a.anchorOffset,o=a.focusNode;a=a.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break e}var g=0,T=-1,k=-1,P=0,ie=0,fe=e,K=null;t:for(;;){for(var W;fe!==n||l!==0&&fe.nodeType!==3||(T=g+l),fe!==o||a!==0&&fe.nodeType!==3||(k=g+a),fe.nodeType===3&&(g+=fe.nodeValue.length),(W=fe.firstChild)!==null;)K=fe,fe=W;for(;;){if(fe===e)break t;if(K===n&&++P===l&&(T=g),K===o&&++ie===a&&(k=g),(W=fe.nextSibling)!==null)break;fe=K,K=fe.parentNode}fe=W}n=T===-1||k===-1?null:{start:T,end:k}}else n=null}n=n||{start:0,end:0}}else n=null;for(so={focusedElem:e,selectionRange:n},Ll=!1,ht=t;ht!==null;)if(t=ht,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,ht=e;else for(;ht!==null;){switch(t=ht,o=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(n=0;n<e.length;n++)l=e[n],l.ref.impl=l.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&o!==null){e=void 0,n=t,l=o.memoizedProps,o=o.memoizedState,a=n.stateNode;try{var _e=qa(n.type,l);e=a.getSnapshotBeforeUpdate(_e,o),a.__reactInternalSnapshotBeforeUpdate=e}catch(we){Ye(n,n.return,we)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)ro(e);else if(n===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":ro(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(u(163))}if(e=t.sibling,e!==null){e.return=t.return,ht=e;break}ht=t.return}}function Ed(e,t,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:wn(e,n),a&4&&$s(5,n);break;case 1:if(wn(e,n),a&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(g){Ye(n,n.return,g)}else{var l=qa(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(l,t,e.__reactInternalSnapshotBeforeUpdate)}catch(g){Ye(n,n.return,g)}}a&64&&yd(n),a&512&&Ws(n,n.return);break;case 3:if(wn(e,n),a&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{of(e,t)}catch(g){Ye(n,n.return,g)}}break;case 27:t===null&&a&4&&Sd(n);case 26:case 5:wn(e,n),t===null&&a&4&&_d(n),a&512&&Ws(n,n.return);break;case 12:wn(e,n);break;case 31:wn(e,n),a&4&&Cd(e,n);break;case 13:wn(e,n),a&4&&wd(e,n),a&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Tv.bind(null,n),Qv(e,n))));break;case 22:if(a=n.memoizedState!==null||qn,!a){t=t!==null&&t.memoizedState!==null||ft,l=qn;var o=ft;qn=a,(ft=t)&&!o?Jn(e,n,(n.subtreeFlags&8772)!==0):wn(e,n),qn=l,ft=o}break;case 30:break;default:wn(e,n)}}function Td(e){var t=e.alternate;t!==null&&(e.alternate=null,Td(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&dr(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var tt=null,Ot=!1;function Cn(e,t,n){for(n=n.child;n!==null;)qd(e,t,n),n=n.sibling}function qd(e,t,n){if(mt&&typeof mt.onCommitFiberUnmount=="function")try{mt.onCommitFiberUnmount(Ie,n)}catch{}switch(n.tag){case 26:ft||fn(n,t),Cn(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:ft||fn(n,t);var a=tt,l=Ot;ta(n.type)&&(tt=n.stateNode,Ot=!1),Cn(e,t,n),ui(n.stateNode),tt=a,Ot=l;break;case 5:ft||fn(n,t);case 6:if(a=tt,l=Ot,tt=null,Cn(e,t,n),tt=a,Ot=l,tt!==null)if(Ot)try{(tt.nodeType===9?tt.body:tt.nodeName==="HTML"?tt.ownerDocument.body:tt).removeChild(n.stateNode)}catch(o){Ye(n,t,o)}else try{tt.removeChild(n.stateNode)}catch(o){Ye(n,t,o)}break;case 18:tt!==null&&(Ot?(e=tt,ym(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),gs(e)):ym(tt,n.stateNode));break;case 4:a=tt,l=Ot,tt=n.stateNode.containerInfo,Ot=!0,Cn(e,t,n),tt=a,Ot=l;break;case 0:case 11:case 14:case 15:Zn(2,n,t),ft||Zn(4,n,t),Cn(e,t,n);break;case 1:ft||(fn(n,t),a=n.stateNode,typeof a.componentWillUnmount=="function"&&bd(n,t,a)),Cn(e,t,n);break;case 21:Cn(e,t,n);break;case 22:ft=(a=ft)||n.memoizedState!==null,Cn(e,t,n),ft=a;break;default:Cn(e,t,n)}}function Cd(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{gs(e)}catch(n){Ye(t,t.return,n)}}}function wd(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{gs(e)}catch(n){Ye(t,t.return,n)}}function Av(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new xd),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new xd),t;default:throw Error(u(435,e.tag))}}function hl(e,t){var n=Av(e);t.forEach(function(a){if(!n.has(a)){n.add(a);var l=qv.bind(null,e,a);a.then(l,l)}})}function Rt(e,t){var n=t.deletions;if(n!==null)for(var a=0;a<n.length;a++){var l=n[a],o=e,g=t,T=g;e:for(;T!==null;){switch(T.tag){case 27:if(ta(T.type)){tt=T.stateNode,Ot=!1;break e}break;case 5:tt=T.stateNode,Ot=!1;break e;case 3:case 4:tt=T.stateNode.containerInfo,Ot=!0;break e}T=T.return}if(tt===null)throw Error(u(160));qd(o,g,l),tt=null,Ot=!1,o=l.alternate,o!==null&&(o.return=null),l.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Jd(t,e),t=t.sibling}var sn=null;function Jd(e,t){var n=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Rt(t,e),Mt(e),a&4&&(Zn(3,e,e.return),$s(3,e),Zn(5,e,e.return));break;case 1:Rt(t,e),Mt(e),a&512&&(ft||n===null||fn(n,n.return)),a&64&&qn&&(e=e.updateQueue,e!==null&&(a=e.callbacks,a!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?a:n.concat(a))));break;case 26:var l=sn;if(Rt(t,e),Mt(e),a&512&&(ft||n===null||fn(n,n.return)),a&4){var o=n!==null?n.memoizedState:null;if(a=e.memoizedState,n===null)if(a===null)if(e.stateNode===null){e:{a=e.type,n=e.memoizedProps,l=l.ownerDocument||l;t:switch(a){case"title":o=l.getElementsByTagName("title")[0],(!o||o[Ts]||o[gt]||o.namespaceURI==="http://www.w3.org/2000/svg"||o.hasAttribute("itemprop"))&&(o=l.createElement(a),l.head.insertBefore(o,l.querySelector("head > title"))),bt(o,a,n),o[gt]=e,pt(o),a=o;break e;case"link":var g=Jm("link","href",l).get(a+(n.href||""));if(g){for(var T=0;T<g.length;T++)if(o=g[T],o.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&o.getAttribute("rel")===(n.rel==null?null:n.rel)&&o.getAttribute("title")===(n.title==null?null:n.title)&&o.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){g.splice(T,1);break t}}o=l.createElement(a),bt(o,a,n),l.head.appendChild(o);break;case"meta":if(g=Jm("meta","content",l).get(a+(n.content||""))){for(T=0;T<g.length;T++)if(o=g[T],o.getAttribute("content")===(n.content==null?null:""+n.content)&&o.getAttribute("name")===(n.name==null?null:n.name)&&o.getAttribute("property")===(n.property==null?null:n.property)&&o.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&o.getAttribute("charset")===(n.charSet==null?null:n.charSet)){g.splice(T,1);break t}}o=l.createElement(a),bt(o,a,n),l.head.appendChild(o);break;default:throw Error(u(468,a))}o[gt]=e,pt(o),a=o}e.stateNode=a}else Om(l,e.type,e.stateNode);else e.stateNode=wm(l,a,e.memoizedProps);else o!==a?(o===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):o.count--,a===null?Om(l,e.type,e.stateNode):wm(l,a,e.memoizedProps)):a===null&&e.stateNode!==null&&Mu(e,e.memoizedProps,n.memoizedProps)}break;case 27:Rt(t,e),Mt(e),a&512&&(ft||n===null||fn(n,n.return)),n!==null&&a&4&&Mu(e,e.memoizedProps,n.memoizedProps);break;case 5:if(Rt(t,e),Mt(e),a&512&&(ft||n===null||fn(n,n.return)),e.flags&32){l=e.stateNode;try{Ba(l,"")}catch(_e){Ye(e,e.return,_e)}}a&4&&e.stateNode!=null&&(l=e.memoizedProps,Mu(e,l,n!==null?n.memoizedProps:l)),a&1024&&(Du=!0);break;case 6:if(Rt(t,e),Mt(e),a&4){if(e.stateNode===null)throw Error(u(162));a=e.memoizedProps,n=e.stateNode;try{n.nodeValue=a}catch(_e){Ye(e,e.return,_e)}}break;case 3:if(Ol=null,l=sn,sn=wl(t.containerInfo),Rt(t,e),sn=l,Mt(e),a&4&&n!==null&&n.memoizedState.isDehydrated)try{gs(t.containerInfo)}catch(_e){Ye(e,e.return,_e)}Du&&(Du=!1,Od(e));break;case 4:a=sn,sn=wl(e.stateNode.containerInfo),Rt(t,e),Mt(e),sn=a;break;case 12:Rt(t,e),Mt(e);break;case 31:Rt(t,e),Mt(e),a&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,hl(e,a)));break;case 13:Rt(t,e),Mt(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(vl=ve()),a&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,hl(e,a)));break;case 22:l=e.memoizedState!==null;var k=n!==null&&n.memoizedState!==null,P=qn,ie=ft;if(qn=P||l,ft=ie||k,Rt(t,e),ft=ie,qn=P,Mt(e),a&8192)e:for(t=e.stateNode,t._visibility=l?t._visibility&-2:t._visibility|1,l&&(n===null||k||qn||ft||Ca(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){k=n=t;try{if(o=k.stateNode,l)g=o.style,typeof g.setProperty=="function"?g.setProperty("display","none","important"):g.display="none";else{T=k.stateNode;var fe=k.memoizedProps.style,K=fe!=null&&fe.hasOwnProperty("display")?fe.display:null;T.style.display=K==null||typeof K=="boolean"?"":(""+K).trim()}}catch(_e){Ye(k,k.return,_e)}}}else if(t.tag===6){if(n===null){k=t;try{k.stateNode.nodeValue=l?"":k.memoizedProps}catch(_e){Ye(k,k.return,_e)}}}else if(t.tag===18){if(n===null){k=t;try{var W=k.stateNode;l?bm(W,!0):bm(k.stateNode,!1)}catch(_e){Ye(k,k.return,_e)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}a&4&&(a=e.updateQueue,a!==null&&(n=a.retryQueue,n!==null&&(a.retryQueue=null,hl(e,n))));break;case 19:Rt(t,e),Mt(e),a&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,hl(e,a)));break;case 30:break;case 21:break;default:Rt(t,e),Mt(e)}}function Mt(e){var t=e.flags;if(t&2){try{for(var n,a=e.return;a!==null;){if(jd(a)){n=a;break}a=a.return}if(n==null)throw Error(u(160));switch(n.tag){case 27:var l=n.stateNode,o=zu(e);pl(e,o,l);break;case 5:var g=n.stateNode;n.flags&32&&(Ba(g,""),n.flags&=-33);var T=zu(e);pl(e,T,g);break;case 3:case 4:var k=n.stateNode.containerInfo,P=zu(e);Lu(e,P,k);break;default:throw Error(u(161))}}catch(ie){Ye(e,e.return,ie)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Od(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Od(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function wn(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Ed(e,t.alternate,t),t=t.sibling}function Ca(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Zn(4,t,t.return),Ca(t);break;case 1:fn(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount=="function"&&bd(t,t.return,n),Ca(t);break;case 27:ui(t.stateNode);case 26:case 5:fn(t,t.return),Ca(t);break;case 22:t.memoizedState===null&&Ca(t);break;case 30:Ca(t);break;default:Ca(t)}e=e.sibling}}function Jn(e,t,n){for(n=n&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var a=t.alternate,l=e,o=t,g=o.flags;switch(o.tag){case 0:case 11:case 15:Jn(l,o,n),$s(4,o);break;case 1:if(Jn(l,o,n),a=o,l=a.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(P){Ye(a,a.return,P)}if(a=o,l=a.updateQueue,l!==null){var T=a.stateNode;try{var k=l.shared.hiddenCallbacks;if(k!==null)for(l.shared.hiddenCallbacks=null,l=0;l<k.length;l++)uf(k[l],T)}catch(P){Ye(a,a.return,P)}}n&&g&64&&yd(o),Ws(o,o.return);break;case 27:Sd(o);case 26:case 5:Jn(l,o,n),n&&a===null&&g&4&&_d(o),Ws(o,o.return);break;case 12:Jn(l,o,n);break;case 31:Jn(l,o,n),n&&g&4&&Cd(l,o);break;case 13:Jn(l,o,n),n&&g&4&&wd(l,o);break;case 22:o.memoizedState===null&&Jn(l,o,n),Ws(o,o.return);break;case 30:break;default:Jn(l,o,n)}t=t.sibling}}function ku(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Bs(n))}function Nu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Bs(e))}function ln(e,t,n,a){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Rd(e,t,n,a),t=t.sibling}function Rd(e,t,n,a){var l=t.flags;switch(t.tag){case 0:case 11:case 15:ln(e,t,n,a),l&2048&&$s(9,t);break;case 1:ln(e,t,n,a);break;case 3:ln(e,t,n,a),l&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Bs(e)));break;case 12:if(l&2048){ln(e,t,n,a),e=t.stateNode;try{var o=t.memoizedProps,g=o.id,T=o.onPostCommit;typeof T=="function"&&T(g,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(k){Ye(t,t.return,k)}}else ln(e,t,n,a);break;case 31:ln(e,t,n,a);break;case 13:ln(e,t,n,a);break;case 23:break;case 22:o=t.stateNode,g=t.alternate,t.memoizedState!==null?o._visibility&2?ln(e,t,n,a):ei(e,t):o._visibility&2?ln(e,t,n,a):(o._visibility|=2,is(e,t,n,a,(t.subtreeFlags&10256)!==0||!1)),l&2048&&ku(g,t);break;case 24:ln(e,t,n,a),l&2048&&Nu(t.alternate,t);break;default:ln(e,t,n,a)}}function is(e,t,n,a,l){for(l=l&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var o=e,g=t,T=n,k=a,P=g.flags;switch(g.tag){case 0:case 11:case 15:is(o,g,T,k,l),$s(8,g);break;case 23:break;case 22:var ie=g.stateNode;g.memoizedState!==null?ie._visibility&2?is(o,g,T,k,l):ei(o,g):(ie._visibility|=2,is(o,g,T,k,l)),l&&P&2048&&ku(g.alternate,g);break;case 24:is(o,g,T,k,l),l&&P&2048&&Nu(g.alternate,g);break;default:is(o,g,T,k,l)}t=t.sibling}}function ei(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,a=t,l=a.flags;switch(a.tag){case 22:ei(n,a),l&2048&&ku(a.alternate,a);break;case 24:ei(n,a),l&2048&&Nu(a.alternate,a);break;default:ei(n,a)}t=t.sibling}}var ti=8192;function ls(e,t,n){if(e.subtreeFlags&ti)for(e=e.child;e!==null;)Md(e,t,n),e=e.sibling}function Md(e,t,n){switch(e.tag){case 26:ls(e,t,n),e.flags&ti&&e.memoizedState!==null&&sA(n,sn,e.memoizedState,e.memoizedProps);break;case 5:ls(e,t,n);break;case 3:case 4:var a=sn;sn=wl(e.stateNode.containerInfo),ls(e,t,n),sn=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=ti,ti=16777216,ls(e,t,n),ti=a):ls(e,t,n));break;default:ls(e,t,n)}}function zd(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function ni(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];ht=a,Dd(a,e)}zd(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Ld(e),e=e.sibling}function Ld(e){switch(e.tag){case 0:case 11:case 15:ni(e),e.flags&2048&&Zn(9,e,e.return);break;case 3:ni(e);break;case 12:ni(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,gl(e)):ni(e);break;default:ni(e)}}function gl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];ht=a,Dd(a,e)}zd(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Zn(8,t,t.return),gl(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,gl(t));break;default:gl(t)}e=e.sibling}}function Dd(e,t){for(;ht!==null;){var n=ht;switch(n.tag){case 0:case 11:case 15:Zn(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Bs(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,ht=a;else e:for(n=e;ht!==null;){a=ht;var l=a.sibling,o=a.return;if(Td(a),a===n){ht=null;break e}if(l!==null){l.return=o,ht=l;break e}ht=o}}}var yv={getCacheForType:function(e){var t=At(ut),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return At(ut).controller.signal}},bv=typeof WeakMap=="function"?WeakMap:Map,He=0,Ke=null,ze=null,De=0,Fe=0,Ut=null,In=!1,rs=!1,Bu=!1,On=0,it=0,Kn=0,wa=0,Uu=0,Ht=0,us=0,ai=null,zt=null,Hu=!1,vl=0,kd=0,Al=1/0,yl=null,Xn=null,dt=0,$n=null,os=null,Rn=0,Gu=0,Fu=null,Nd=null,si=0,Yu=null;function Gt(){return(He&2)!==0&&De!==0?De&-De:F.T!==null?Ku():Wo()}function Bd(){if(Ht===0)if((De&536870912)===0||Ne){var e=da;da<<=1,(da&3932160)===0&&(da=262144),Ht=e}else Ht=536870912;return e=Nt.current,e!==null&&(e.flags|=32),Ht}function Lt(e,t,n){(e===Ke&&(Fe===2||Fe===9)||e.cancelPendingCommit!==null)&&(cs(e,0),Wn(e,De,Ht,!1)),Es(e,n),((He&2)===0||e!==Ke)&&(e===Ke&&((He&2)===0&&(wa|=n),it===4&&Wn(e,De,Ht,!1)),dn(e))}function Ud(e,t,n){if((He&6)!==0)throw Error(u(327));var a=!n&&(t&127)===0&&(t&e.expiredLanes)===0||xs(e,t),l=a?Sv(e,t):Qu(e,t,!0),o=a;do{if(l===0){rs&&!a&&Wn(e,t,0,!1);break}else{if(n=e.current.alternate,o&&!_v(n)){l=Qu(e,t,!1),o=!1;continue}if(l===2){if(o=t,e.errorRecoveryDisabledLanes&o)var g=0;else g=e.pendingLanes&-536870913,g=g!==0?g:g&536870912?536870912:0;if(g!==0){t=g;e:{var T=e;l=ai;var k=T.current.memoizedState.isDehydrated;if(k&&(cs(T,g).flags|=256),g=Qu(T,g,!1),g!==2){if(Bu&&!k){T.errorRecoveryDisabledLanes|=o,wa|=o,l=4;break e}o=zt,zt=l,o!==null&&(zt===null?zt=o:zt.push.apply(zt,o))}l=g}if(o=!1,l!==2)continue}}if(l===1){cs(e,0),Wn(e,t,0,!0);break}e:{switch(a=e,o=l,o){case 0:case 1:throw Error(u(345));case 4:if((t&4194048)!==t)break;case 6:Wn(a,t,Ht,!In);break e;case 2:zt=null;break;case 3:case 5:break;default:throw Error(u(329))}if((t&62914560)===t&&(l=vl+300-ve(),10<l)){if(Wn(a,t,Ht,!In),wi(a,0,!0)!==0)break e;Rn=t,a.timeoutHandle=vm(Hd.bind(null,a,n,zt,yl,Hu,t,Ht,wa,us,In,o,"Throttled",-0,0),l);break e}Hd(a,n,zt,yl,Hu,t,Ht,wa,us,In,o,null,-0,0)}}break}while(!0);dn(e)}function Hd(e,t,n,a,l,o,g,T,k,P,ie,fe,K,W){if(e.timeoutHandle=-1,fe=t.subtreeFlags,fe&8192||(fe&16785408)===16785408){fe={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:vn},Md(t,o,fe);var _e=(o&62914560)===o?vl-ve():(o&4194048)===o?kd-ve():0;if(_e=iA(fe,_e),_e!==null){Rn=o,e.cancelPendingCommit=_e(Id.bind(null,e,t,o,n,a,l,g,T,k,ie,fe,null,K,W)),Wn(e,o,g,!P);return}}Id(e,t,o,n,a,l,g,T,k)}function _v(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var l=n[a],o=l.getSnapshot;l=l.value;try{if(!Dt(o(),l))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Wn(e,t,n,a){t&=~Uu,t&=~wa,e.suspendedLanes|=t,e.pingedLanes&=~t,a&&(e.warmLanes|=t),a=e.expirationTimes;for(var l=t;0<l;){var o=31-nt(l),g=1<<o;a[o]=-1,l&=~g}n!==0&&Ko(e,n,t)}function bl(){return(He&6)===0?(ii(0),!1):!0}function Vu(){if(ze!==null){if(Fe===0)var e=ze.return;else e=ze,_n=ba=null,ru(e),es=null,Hs=0,e=ze;for(;e!==null;)Ad(e.alternate,e),e=e.return;ze=null}}function cs(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,Hv(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Rn=0,Vu(),Ke=e,ze=n=yn(e.current,null),De=t,Fe=0,Ut=null,In=!1,rs=xs(e,t),Bu=!1,us=Ht=Uu=wa=Kn=it=0,zt=ai=null,Hu=!1,(t&8)!==0&&(t|=t&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=t;0<a;){var l=31-nt(a),o=1<<l;t|=e[l],a&=~o}return On=t,Hi(),n}function Gd(e,t){Oe=null,F.H=Is,t===Wa||t===Ii?(t=af(),Fe=3):t===Ir?(t=af(),Fe=4):Fe=t===Su?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Ut=t,ze===null&&(it=1,ol(e,It(t,e.current)))}function Fd(){var e=Nt.current;return e===null?!0:(De&4194048)===De?Wt===null:(De&62914560)===De||(De&536870912)!==0?e===Wt:!1}function Yd(){var e=F.H;return F.H=Is,e===null?Is:e}function Vd(){var e=F.A;return F.A=yv,e}function _l(){it=4,In||(De&4194048)!==De&&Nt.current!==null||(rs=!0),(Kn&134217727)===0&&(wa&134217727)===0||Ke===null||Wn(Ke,De,Ht,!1)}function Qu(e,t,n){var a=He;He|=2;var l=Yd(),o=Vd();(Ke!==e||De!==t)&&(yl=null,cs(e,t)),t=!1;var g=it;e:do try{if(Fe!==0&&ze!==null){var T=ze,k=Ut;switch(Fe){case 8:Vu(),g=6;break e;case 3:case 2:case 9:case 6:Nt.current===null&&(t=!0);var P=Fe;if(Fe=0,Ut=null,fs(e,T,k,P),n&&rs){g=0;break e}break;default:P=Fe,Fe=0,Ut=null,fs(e,T,k,P)}}jv(),g=it;break}catch(ie){Gd(e,ie)}while(!0);return t&&e.shellSuspendCounter++,_n=ba=null,He=a,F.H=l,F.A=o,ze===null&&(Ke=null,De=0,Hi()),g}function jv(){for(;ze!==null;)Qd(ze)}function Sv(e,t){var n=He;He|=2;var a=Yd(),l=Vd();Ke!==e||De!==t?(yl=null,Al=ve()+500,cs(e,t)):rs=xs(e,t);e:do try{if(Fe!==0&&ze!==null){t=ze;var o=Ut;t:switch(Fe){case 1:Fe=0,Ut=null,fs(e,t,o,1);break;case 2:case 9:if(tf(o)){Fe=0,Ut=null,Pd(t);break}t=function(){Fe!==2&&Fe!==9||Ke!==e||(Fe=7),dn(e)},o.then(t,t);break e;case 3:Fe=7;break e;case 4:Fe=5;break e;case 7:tf(o)?(Fe=0,Ut=null,Pd(t)):(Fe=0,Ut=null,fs(e,t,o,7));break;case 5:var g=null;switch(ze.tag){case 26:g=ze.memoizedState;case 5:case 27:var T=ze;if(g?Rm(g):T.stateNode.complete){Fe=0,Ut=null;var k=T.sibling;if(k!==null)ze=k;else{var P=T.return;P!==null?(ze=P,jl(P)):ze=null}break t}}Fe=0,Ut=null,fs(e,t,o,5);break;case 6:Fe=0,Ut=null,fs(e,t,o,6);break;case 8:Vu(),it=6;break e;default:throw Error(u(462))}}xv();break}catch(ie){Gd(e,ie)}while(!0);return _n=ba=null,F.H=a,F.A=l,He=n,ze!==null?0:(Ke=null,De=0,Hi(),it)}function xv(){for(;ze!==null&&!I();)Qd(ze)}function Qd(e){var t=gd(e.alternate,e,On);e.memoizedProps=e.pendingProps,t===null?jl(e):ze=t}function Pd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=cd(n,t,t.pendingProps,t.type,void 0,De);break;case 11:t=cd(n,t,t.pendingProps,t.type.render,t.ref,De);break;case 5:ru(t);default:Ad(n,t),t=ze=Yc(t,On),t=gd(n,t,On)}e.memoizedProps=e.pendingProps,t===null?jl(e):ze=t}function fs(e,t,n,a){_n=ba=null,ru(t),es=null,Hs=0;var l=t.return;try{if(dv(e,l,t,n,De)){it=1,ol(e,It(n,e.current)),ze=null;return}}catch(o){if(l!==null)throw ze=l,o;it=1,ol(e,It(n,e.current)),ze=null;return}t.flags&32768?(Ne||a===1?e=!0:rs||(De&536870912)!==0?e=!1:(In=e=!0,(a===2||a===9||a===3||a===6)&&(a=Nt.current,a!==null&&a.tag===13&&(a.flags|=16384))),Zd(t,e)):jl(t)}function jl(e){var t=e;do{if((t.flags&32768)!==0){Zd(t,In);return}e=t.return;var n=hv(t.alternate,t,On);if(n!==null){ze=n;return}if(t=t.sibling,t!==null){ze=t;return}ze=t=e}while(t!==null);it===0&&(it=5)}function Zd(e,t){do{var n=gv(e.alternate,e);if(n!==null){n.flags&=32767,ze=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){ze=e;return}ze=e=n}while(e!==null);it=6,ze=null}function Id(e,t,n,a,l,o,g,T,k){e.cancelPendingCommit=null;do Sl();while(dt!==0);if((He&6)!==0)throw Error(u(327));if(t!==null){if(t===e.current)throw Error(u(177));if(o=t.lanes|t.childLanes,o|=zr,ag(e,n,o,g,T,k),e===Ke&&(ze=Ke=null,De=0),os=t,$n=e,Rn=n,Gu=o,Fu=l,Nd=a,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,Cv(Me,function(){return em(),null})):(e.callbackNode=null,e.callbackPriority=0),a=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||a){a=F.T,F.T=null,l=G.p,G.p=2,g=He,He|=4;try{vv(e,t,n)}finally{He=g,G.p=l,F.T=a}}dt=1,Kd(),Xd(),$d()}}function Kd(){if(dt===1){dt=0;var e=$n,t=os,n=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||n){n=F.T,F.T=null;var a=G.p;G.p=2;var l=He;He|=4;try{Jd(t,e);var o=so,g=Lc(e.containerInfo),T=o.focusedElem,k=o.selectionRange;if(g!==T&&T&&T.ownerDocument&&zc(T.ownerDocument.documentElement,T)){if(k!==null&&wr(T)){var P=k.start,ie=k.end;if(ie===void 0&&(ie=P),"selectionStart"in T)T.selectionStart=P,T.selectionEnd=Math.min(ie,T.value.length);else{var fe=T.ownerDocument||document,K=fe&&fe.defaultView||window;if(K.getSelection){var W=K.getSelection(),_e=T.textContent.length,we=Math.min(k.start,_e),Ze=k.end===void 0?we:Math.min(k.end,_e);!W.extend&&we>Ze&&(g=Ze,Ze=we,we=g);var H=Mc(T,we),N=Mc(T,Ze);if(H&&N&&(W.rangeCount!==1||W.anchorNode!==H.node||W.anchorOffset!==H.offset||W.focusNode!==N.node||W.focusOffset!==N.offset)){var Q=fe.createRange();Q.setStart(H.node,H.offset),W.removeAllRanges(),we>Ze?(W.addRange(Q),W.extend(N.node,N.offset)):(Q.setEnd(N.node,N.offset),W.addRange(Q))}}}}for(fe=[],W=T;W=W.parentNode;)W.nodeType===1&&fe.push({element:W,left:W.scrollLeft,top:W.scrollTop});for(typeof T.focus=="function"&&T.focus(),T=0;T<fe.length;T++){var ue=fe[T];ue.element.scrollLeft=ue.left,ue.element.scrollTop=ue.top}}Ll=!!ao,so=ao=null}finally{He=l,G.p=a,F.T=n}}e.current=t,dt=2}}function Xd(){if(dt===2){dt=0;var e=$n,t=os,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=F.T,F.T=null;var a=G.p;G.p=2;var l=He;He|=4;try{Ed(e,t.alternate,t)}finally{He=l,G.p=a,F.T=n}}dt=3}}function $d(){if(dt===4||dt===3){dt=0,he();var e=$n,t=os,n=Rn,a=Nd;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?dt=5:(dt=0,os=$n=null,Wd(e,e.pendingLanes));var l=e.pendingLanes;if(l===0&&(Xn=null),cr(n),t=t.stateNode,mt&&typeof mt.onCommitFiberRoot=="function")try{mt.onCommitFiberRoot(Ie,t,void 0,(t.current.flags&128)===128)}catch{}if(a!==null){t=F.T,l=G.p,G.p=2,F.T=null;try{for(var o=e.onRecoverableError,g=0;g<a.length;g++){var T=a[g];o(T.value,{componentStack:T.stack})}}finally{F.T=t,G.p=l}}(Rn&3)!==0&&Sl(),dn(e),l=e.pendingLanes,(n&261930)!==0&&(l&42)!==0?e===Yu?si++:(si=0,Yu=e):si=0,ii(0)}}function Wd(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Bs(t)))}function Sl(){return Kd(),Xd(),$d(),em()}function em(){if(dt!==5)return!1;var e=$n,t=Gu;Gu=0;var n=cr(Rn),a=F.T,l=G.p;try{G.p=32>n?32:n,F.T=null,n=Fu,Fu=null;var o=$n,g=Rn;if(dt=0,os=$n=null,Rn=0,(He&6)!==0)throw Error(u(331));var T=He;if(He|=4,Ld(o.current),Rd(o,o.current,g,n),He=T,ii(0,!1),mt&&typeof mt.onPostCommitFiberRoot=="function")try{mt.onPostCommitFiberRoot(Ie,o)}catch{}return!0}finally{G.p=l,F.T=a,Wd(e,t)}}function tm(e,t,n){t=It(n,t),t=ju(e.stateNode,t,2),e=Vn(e,t,2),e!==null&&(Es(e,2),dn(e))}function Ye(e,t,n){if(e.tag===3)tm(e,e,n);else for(;t!==null;){if(t.tag===3){tm(t,e,n);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(Xn===null||!Xn.has(a))){e=It(n,e),n=nd(2),a=Vn(t,n,2),a!==null&&(ad(n,a,t,e),Es(a,2),dn(a));break}}t=t.return}}function Pu(e,t,n){var a=e.pingCache;if(a===null){a=e.pingCache=new bv;var l=new Set;a.set(t,l)}else l=a.get(t),l===void 0&&(l=new Set,a.set(t,l));l.has(n)||(Bu=!0,l.add(n),e=Ev.bind(null,e,t,n),t.then(e,e))}function Ev(e,t,n){var a=e.pingCache;a!==null&&a.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Ke===e&&(De&n)===n&&(it===4||it===3&&(De&62914560)===De&&300>ve()-vl?(He&2)===0&&cs(e,0):Uu|=n,us===De&&(us=0)),dn(e)}function nm(e,t){t===0&&(t=Io()),e=va(e,t),e!==null&&(Es(e,t),dn(e))}function Tv(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),nm(e,n)}function qv(e,t){var n=0;switch(e.tag){case 31:case 13:var a=e.stateNode,l=e.memoizedState;l!==null&&(n=l.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(u(314))}a!==null&&a.delete(t),nm(e,n)}function Cv(e,t){return de(e,t)}var xl=null,ds=null,Zu=!1,El=!1,Iu=!1,ea=0;function dn(e){e!==ds&&e.next===null&&(ds===null?xl=ds=e:ds=ds.next=e),El=!0,Zu||(Zu=!0,Jv())}function ii(e,t){if(!Iu&&El){Iu=!0;do for(var n=!1,a=xl;a!==null;){if(e!==0){var l=a.pendingLanes;if(l===0)var o=0;else{var g=a.suspendedLanes,T=a.pingedLanes;o=(1<<31-nt(42|e)+1)-1,o&=l&~(g&~T),o=o&201326741?o&201326741|1:o?o|2:0}o!==0&&(n=!0,lm(a,o))}else o=De,o=wi(a,a===Ke?o:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(o&3)===0||xs(a,o)||(n=!0,lm(a,o));a=a.next}while(n);Iu=!1}}function wv(){am()}function am(){El=Zu=!1;var e=0;ea!==0&&Uv()&&(e=ea);for(var t=ve(),n=null,a=xl;a!==null;){var l=a.next,o=sm(a,t);o===0?(a.next=null,n===null?xl=l:n.next=l,l===null&&(ds=n)):(n=a,(e!==0||(o&3)!==0)&&(El=!0)),a=l}dt!==0&&dt!==5||ii(e),ea!==0&&(ea=0)}function sm(e,t){for(var n=e.suspendedLanes,a=e.pingedLanes,l=e.expirationTimes,o=e.pendingLanes&-62914561;0<o;){var g=31-nt(o),T=1<<g,k=l[g];k===-1?((T&n)===0||(T&a)!==0)&&(l[g]=ng(T,t)):k<=t&&(e.expiredLanes|=T),o&=~T}if(t=Ke,n=De,n=wi(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,n===0||e===t&&(Fe===2||Fe===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&pe(a),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||xs(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(a!==null&&pe(a),cr(n)){case 2:case 8:n=Ge;break;case 32:n=Me;break;case 268435456:n=Dn;break;default:n=Me}return a=im.bind(null,e),n=de(n,a),e.callbackPriority=t,e.callbackNode=n,t}return a!==null&&a!==null&&pe(a),e.callbackPriority=2,e.callbackNode=null,2}function im(e,t){if(dt!==0&&dt!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Sl()&&e.callbackNode!==n)return null;var a=De;return a=wi(e,e===Ke?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(Ud(e,a,t),sm(e,ve()),e.callbackNode!=null&&e.callbackNode===n?im.bind(null,e):null)}function lm(e,t){if(Sl())return null;Ud(e,t,!0)}function Jv(){Gv(function(){(He&6)!==0?de(Te,wv):am()})}function Ku(){if(ea===0){var e=Xa;e===0&&(e=Ra,Ra<<=1,(Ra&261888)===0&&(Ra=256)),ea=e}return ea}function rm(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Mi(""+e)}function um(e,t){var n=t.ownerDocument.createElement("input");return n.name=t.name,n.value=t.value,e.id&&n.setAttribute("form",e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function Ov(e,t,n,a,l){if(t==="submit"&&n&&n.stateNode===l){var o=rm((l[wt]||null).action),g=a.submitter;g&&(t=(t=g[wt]||null)?rm(t.formAction):g.getAttribute("formAction"),t!==null&&(o=t,g=null));var T=new ki("action","action",null,a,l);e.push({event:T,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(ea!==0){var k=g?um(l,g):new FormData(l);gu(n,{pending:!0,data:k,method:l.method,action:o},null,k)}}else typeof o=="function"&&(T.preventDefault(),k=g?um(l,g):new FormData(l),gu(n,{pending:!0,data:k,method:l.method,action:o},o,k))},currentTarget:l}]})}}for(var Xu=0;Xu<Mr.length;Xu++){var $u=Mr[Xu],Rv=$u.toLowerCase(),Mv=$u[0].toUpperCase()+$u.slice(1);an(Rv,"on"+Mv)}an(Nc,"onAnimationEnd"),an(Bc,"onAnimationIteration"),an(Uc,"onAnimationStart"),an("dblclick","onDoubleClick"),an("focusin","onFocus"),an("focusout","onBlur"),an(Ig,"onTransitionRun"),an(Kg,"onTransitionStart"),an(Xg,"onTransitionCancel"),an(Hc,"onTransitionEnd"),ka("onMouseEnter",["mouseout","mouseover"]),ka("onMouseLeave",["mouseout","mouseover"]),ka("onPointerEnter",["pointerout","pointerover"]),ka("onPointerLeave",["pointerout","pointerover"]),ma("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ma("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ma("onBeforeInput",["compositionend","keypress","textInput","paste"]),ma("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ma("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ma("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var li="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),zv=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(li));function om(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var a=e[n],l=a.event;a=a.listeners;e:{var o=void 0;if(t)for(var g=a.length-1;0<=g;g--){var T=a[g],k=T.instance,P=T.currentTarget;if(T=T.listener,k!==o&&l.isPropagationStopped())break e;o=T,l.currentTarget=P;try{o(l)}catch(ie){Ui(ie)}l.currentTarget=null,o=k}else for(g=0;g<a.length;g++){if(T=a[g],k=T.instance,P=T.currentTarget,T=T.listener,k!==o&&l.isPropagationStopped())break e;o=T,l.currentTarget=P;try{o(l)}catch(ie){Ui(ie)}l.currentTarget=null,o=k}}}}function Le(e,t){var n=t[fr];n===void 0&&(n=t[fr]=new Set);var a=e+"__bubble";n.has(a)||(cm(t,e,2,!1),n.add(a))}function Wu(e,t,n){var a=0;t&&(a|=4),cm(n,e,a,t)}var Tl="_reactListening"+Math.random().toString(36).slice(2);function eo(e){if(!e[Tl]){e[Tl]=!0,nc.forEach(function(n){n!=="selectionchange"&&(zv.has(n)||Wu(n,!1,e),Wu(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Tl]||(t[Tl]=!0,Wu("selectionchange",!1,t))}}function cm(e,t,n,a){switch(Bm(t)){case 2:var l=uA;break;case 8:l=oA;break;default:l=go}n=l.bind(null,t,n,e),l=void 0,!br||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),a?l!==void 0?e.addEventListener(t,n,{capture:!0,passive:l}):e.addEventListener(t,n,!0):l!==void 0?e.addEventListener(t,n,{passive:l}):e.addEventListener(t,n,!1)}function to(e,t,n,a,l){var o=a;if((t&1)===0&&(t&2)===0&&a!==null)e:for(;;){if(a===null)return;var g=a.tag;if(g===3||g===4){var T=a.stateNode.containerInfo;if(T===l)break;if(g===4)for(g=a.return;g!==null;){var k=g.tag;if((k===3||k===4)&&g.stateNode.containerInfo===l)return;g=g.return}for(;T!==null;){if(g=za(T),g===null)return;if(k=g.tag,k===5||k===6||k===26||k===27){a=o=g;continue e}T=T.parentNode}}a=a.return}pc(function(){var P=o,ie=Ar(n),fe=[];e:{var K=Gc.get(e);if(K!==void 0){var W=ki,_e=e;switch(e){case"keypress":if(Li(n)===0)break e;case"keydown":case"keyup":W=qg;break;case"focusin":_e="focus",W=xr;break;case"focusout":_e="blur",W=xr;break;case"beforeblur":case"afterblur":W=xr;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":W=vc;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":W=hg;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":W=Jg;break;case Nc:case Bc:case Uc:W=Ag;break;case Hc:W=Rg;break;case"scroll":case"scrollend":W=mg;break;case"wheel":W=zg;break;case"copy":case"cut":case"paste":W=bg;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":W=yc;break;case"toggle":case"beforetoggle":W=Dg}var we=(t&4)!==0,Ze=!we&&(e==="scroll"||e==="scrollend"),H=we?K!==null?K+"Capture":null:K;we=[];for(var N=P,Q;N!==null;){var ue=N;if(Q=ue.stateNode,ue=ue.tag,ue!==5&&ue!==26&&ue!==27||Q===null||H===null||(ue=Cs(N,H),ue!=null&&we.push(ri(N,ue,Q))),Ze)break;N=N.return}0<we.length&&(K=new W(K,_e,null,n,ie),fe.push({event:K,listeners:we}))}}if((t&7)===0){e:{if(K=e==="mouseover"||e==="pointerover",W=e==="mouseout"||e==="pointerout",K&&n!==vr&&(_e=n.relatedTarget||n.fromElement)&&(za(_e)||_e[Ma]))break e;if((W||K)&&(K=ie.window===ie?ie:(K=ie.ownerDocument)?K.defaultView||K.parentWindow:window,W?(_e=n.relatedTarget||n.toElement,W=P,_e=_e?za(_e):null,_e!==null&&(Ze=f(_e),we=_e.tag,_e!==Ze||we!==5&&we!==27&&we!==6)&&(_e=null)):(W=null,_e=P),W!==_e)){if(we=vc,ue="onMouseLeave",H="onMouseEnter",N="mouse",(e==="pointerout"||e==="pointerover")&&(we=yc,ue="onPointerLeave",H="onPointerEnter",N="pointer"),Ze=W==null?K:qs(W),Q=_e==null?K:qs(_e),K=new we(ue,N+"leave",W,n,ie),K.target=Ze,K.relatedTarget=Q,ue=null,za(ie)===P&&(we=new we(H,N+"enter",_e,n,ie),we.target=Q,we.relatedTarget=Ze,ue=we),Ze=ue,W&&_e)t:{for(we=Lv,H=W,N=_e,Q=0,ue=H;ue;ue=we(ue))Q++;ue=0;for(var qe=N;qe;qe=we(qe))ue++;for(;0<Q-ue;)H=we(H),Q--;for(;0<ue-Q;)N=we(N),ue--;for(;Q--;){if(H===N||N!==null&&H===N.alternate){we=H;break t}H=we(H),N=we(N)}we=null}else we=null;W!==null&&fm(fe,K,W,we,!1),_e!==null&&Ze!==null&&fm(fe,Ze,_e,we,!0)}}e:{if(K=P?qs(P):window,W=K.nodeName&&K.nodeName.toLowerCase(),W==="select"||W==="input"&&K.type==="file")var Be=qc;else if(Ec(K))if(Cc)Be=Qg;else{Be=Yg;var je=Fg}else W=K.nodeName,!W||W.toLowerCase()!=="input"||K.type!=="checkbox"&&K.type!=="radio"?P&&gr(P.elementType)&&(Be=qc):Be=Vg;if(Be&&(Be=Be(e,P))){Tc(fe,Be,n,ie);break e}je&&je(e,K,P),e==="focusout"&&P&&K.type==="number"&&P.memoizedProps.value!=null&&hr(K,"number",K.value)}switch(je=P?qs(P):window,e){case"focusin":(Ec(je)||je.contentEditable==="true")&&(Fa=je,Jr=P,Ds=null);break;case"focusout":Ds=Jr=Fa=null;break;case"mousedown":Or=!0;break;case"contextmenu":case"mouseup":case"dragend":Or=!1,Dc(fe,n,ie);break;case"selectionchange":if(Zg)break;case"keydown":case"keyup":Dc(fe,n,ie)}var Re;if(Tr)e:{switch(e){case"compositionstart":var ke="onCompositionStart";break e;case"compositionend":ke="onCompositionEnd";break e;case"compositionupdate":ke="onCompositionUpdate";break e}ke=void 0}else Ga?Sc(e,n)&&(ke="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(ke="onCompositionStart");ke&&(bc&&n.locale!=="ko"&&(Ga||ke!=="onCompositionStart"?ke==="onCompositionEnd"&&Ga&&(Re=hc()):(Nn=ie,_r="value"in Nn?Nn.value:Nn.textContent,Ga=!0)),je=ql(P,ke),0<je.length&&(ke=new Ac(ke,e,null,n,ie),fe.push({event:ke,listeners:je}),Re?ke.data=Re:(Re=xc(n),Re!==null&&(ke.data=Re)))),(Re=Ng?Bg(e,n):Ug(e,n))&&(ke=ql(P,"onBeforeInput"),0<ke.length&&(je=new Ac("onBeforeInput","beforeinput",null,n,ie),fe.push({event:je,listeners:ke}),je.data=Re)),Ov(fe,e,P,n,ie)}om(fe,t)})}function ri(e,t,n){return{instance:e,listener:t,currentTarget:n}}function ql(e,t){for(var n=t+"Capture",a=[];e!==null;){var l=e,o=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||o===null||(l=Cs(e,n),l!=null&&a.unshift(ri(e,l,o)),l=Cs(e,t),l!=null&&a.push(ri(e,l,o))),e.tag===3)return a;e=e.return}return[]}function Lv(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function fm(e,t,n,a,l){for(var o=t._reactName,g=[];n!==null&&n!==a;){var T=n,k=T.alternate,P=T.stateNode;if(T=T.tag,k!==null&&k===a)break;T!==5&&T!==26&&T!==27||P===null||(k=P,l?(P=Cs(n,o),P!=null&&g.unshift(ri(n,P,k))):l||(P=Cs(n,o),P!=null&&g.push(ri(n,P,k)))),n=n.return}g.length!==0&&e.push({event:t,listeners:g})}var Dv=/\r\n?/g,kv=/\u0000|\uFFFD/g;function dm(e){return(typeof e=="string"?e:""+e).replace(Dv,`
`).replace(kv,"")}function mm(e,t){return t=dm(t),dm(e)===t}function Pe(e,t,n,a,l,o){switch(n){case"children":typeof a=="string"?t==="body"||t==="textarea"&&a===""||Ba(e,a):(typeof a=="number"||typeof a=="bigint")&&t!=="body"&&Ba(e,""+a);break;case"className":Oi(e,"class",a);break;case"tabIndex":Oi(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":Oi(e,n,a);break;case"style":dc(e,a,o);break;case"data":if(t!=="object"){Oi(e,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=Mi(""+a),e.setAttribute(n,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof o=="function"&&(n==="formAction"?(t!=="input"&&Pe(e,t,"name",l.name,l,null),Pe(e,t,"formEncType",l.formEncType,l,null),Pe(e,t,"formMethod",l.formMethod,l,null),Pe(e,t,"formTarget",l.formTarget,l,null)):(Pe(e,t,"encType",l.encType,l,null),Pe(e,t,"method",l.method,l,null),Pe(e,t,"target",l.target,l,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=Mi(""+a),e.setAttribute(n,a);break;case"onClick":a!=null&&(e.onclick=vn);break;case"onScroll":a!=null&&Le("scroll",e);break;case"onScrollEnd":a!=null&&Le("scrollend",e);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(u(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(u(60));e.innerHTML=n}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}n=Mi(""+a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""+a):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":a===!0?e.setAttribute(n,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(n,a):e.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(n):e.setAttribute(n,a);break;case"popover":Le("beforetoggle",e),Le("toggle",e),Ji(e,"popover",a);break;case"xlinkActuate":gn(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":gn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":gn(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":gn(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":gn(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":gn(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":gn(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":gn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":gn(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Ji(e,"is",a);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=fg.get(n)||n,Ji(e,n,a))}}function no(e,t,n,a,l,o){switch(n){case"style":dc(e,a,o);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(u(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(u(60));e.innerHTML=n}}break;case"children":typeof a=="string"?Ba(e,a):(typeof a=="number"||typeof a=="bigint")&&Ba(e,""+a);break;case"onScroll":a!=null&&Le("scroll",e);break;case"onScrollEnd":a!=null&&Le("scrollend",e);break;case"onClick":a!=null&&(e.onclick=vn);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!ac.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(l=n.endsWith("Capture"),t=n.slice(2,l?n.length-7:void 0),o=e[wt]||null,o=o!=null?o[n]:null,typeof o=="function"&&e.removeEventListener(t,o,l),typeof a=="function")){typeof o!="function"&&o!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,a,l);break e}n in e?e[n]=a:a===!0?e.setAttribute(n,""):Ji(e,n,a)}}}function bt(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Le("error",e),Le("load",e);var a=!1,l=!1,o;for(o in n)if(n.hasOwnProperty(o)){var g=n[o];if(g!=null)switch(o){case"src":a=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(u(137,t));default:Pe(e,t,o,g,n,null)}}l&&Pe(e,t,"srcSet",n.srcSet,n,null),a&&Pe(e,t,"src",n.src,n,null);return;case"input":Le("invalid",e);var T=o=g=l=null,k=null,P=null;for(a in n)if(n.hasOwnProperty(a)){var ie=n[a];if(ie!=null)switch(a){case"name":l=ie;break;case"type":g=ie;break;case"checked":k=ie;break;case"defaultChecked":P=ie;break;case"value":o=ie;break;case"defaultValue":T=ie;break;case"children":case"dangerouslySetInnerHTML":if(ie!=null)throw Error(u(137,t));break;default:Pe(e,t,a,ie,n,null)}}uc(e,o,T,k,P,g,l,!1);return;case"select":Le("invalid",e),a=g=o=null;for(l in n)if(n.hasOwnProperty(l)&&(T=n[l],T!=null))switch(l){case"value":o=T;break;case"defaultValue":g=T;break;case"multiple":a=T;default:Pe(e,t,l,T,n,null)}t=o,n=g,e.multiple=!!a,t!=null?Na(e,!!a,t,!1):n!=null&&Na(e,!!a,n,!0);return;case"textarea":Le("invalid",e),o=l=a=null;for(g in n)if(n.hasOwnProperty(g)&&(T=n[g],T!=null))switch(g){case"value":a=T;break;case"defaultValue":l=T;break;case"children":o=T;break;case"dangerouslySetInnerHTML":if(T!=null)throw Error(u(91));break;default:Pe(e,t,g,T,n,null)}cc(e,a,l,o);return;case"option":for(k in n)if(n.hasOwnProperty(k)&&(a=n[k],a!=null))switch(k){case"selected":e.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:Pe(e,t,k,a,n,null)}return;case"dialog":Le("beforetoggle",e),Le("toggle",e),Le("cancel",e),Le("close",e);break;case"iframe":case"object":Le("load",e);break;case"video":case"audio":for(a=0;a<li.length;a++)Le(li[a],e);break;case"image":Le("error",e),Le("load",e);break;case"details":Le("toggle",e);break;case"embed":case"source":case"link":Le("error",e),Le("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(P in n)if(n.hasOwnProperty(P)&&(a=n[P],a!=null))switch(P){case"children":case"dangerouslySetInnerHTML":throw Error(u(137,t));default:Pe(e,t,P,a,n,null)}return;default:if(gr(t)){for(ie in n)n.hasOwnProperty(ie)&&(a=n[ie],a!==void 0&&no(e,t,ie,a,n,void 0));return}}for(T in n)n.hasOwnProperty(T)&&(a=n[T],a!=null&&Pe(e,t,T,a,n,null))}function Nv(e,t,n,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,o=null,g=null,T=null,k=null,P=null,ie=null;for(W in n){var fe=n[W];if(n.hasOwnProperty(W)&&fe!=null)switch(W){case"checked":break;case"value":break;case"defaultValue":k=fe;default:a.hasOwnProperty(W)||Pe(e,t,W,null,a,fe)}}for(var K in a){var W=a[K];if(fe=n[K],a.hasOwnProperty(K)&&(W!=null||fe!=null))switch(K){case"type":o=W;break;case"name":l=W;break;case"checked":P=W;break;case"defaultChecked":ie=W;break;case"value":g=W;break;case"defaultValue":T=W;break;case"children":case"dangerouslySetInnerHTML":if(W!=null)throw Error(u(137,t));break;default:W!==fe&&Pe(e,t,K,W,a,fe)}}pr(e,g,T,k,P,ie,o,l);return;case"select":W=g=T=K=null;for(o in n)if(k=n[o],n.hasOwnProperty(o)&&k!=null)switch(o){case"value":break;case"multiple":W=k;default:a.hasOwnProperty(o)||Pe(e,t,o,null,a,k)}for(l in a)if(o=a[l],k=n[l],a.hasOwnProperty(l)&&(o!=null||k!=null))switch(l){case"value":K=o;break;case"defaultValue":T=o;break;case"multiple":g=o;default:o!==k&&Pe(e,t,l,o,a,k)}t=T,n=g,a=W,K!=null?Na(e,!!n,K,!1):!!a!=!!n&&(t!=null?Na(e,!!n,t,!0):Na(e,!!n,n?[]:"",!1));return;case"textarea":W=K=null;for(T in n)if(l=n[T],n.hasOwnProperty(T)&&l!=null&&!a.hasOwnProperty(T))switch(T){case"value":break;case"children":break;default:Pe(e,t,T,null,a,l)}for(g in a)if(l=a[g],o=n[g],a.hasOwnProperty(g)&&(l!=null||o!=null))switch(g){case"value":K=l;break;case"defaultValue":W=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(u(91));break;default:l!==o&&Pe(e,t,g,l,a,o)}oc(e,K,W);return;case"option":for(var _e in n)if(K=n[_e],n.hasOwnProperty(_e)&&K!=null&&!a.hasOwnProperty(_e))switch(_e){case"selected":e.selected=!1;break;default:Pe(e,t,_e,null,a,K)}for(k in a)if(K=a[k],W=n[k],a.hasOwnProperty(k)&&K!==W&&(K!=null||W!=null))switch(k){case"selected":e.selected=K&&typeof K!="function"&&typeof K!="symbol";break;default:Pe(e,t,k,K,a,W)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var we in n)K=n[we],n.hasOwnProperty(we)&&K!=null&&!a.hasOwnProperty(we)&&Pe(e,t,we,null,a,K);for(P in a)if(K=a[P],W=n[P],a.hasOwnProperty(P)&&K!==W&&(K!=null||W!=null))switch(P){case"children":case"dangerouslySetInnerHTML":if(K!=null)throw Error(u(137,t));break;default:Pe(e,t,P,K,a,W)}return;default:if(gr(t)){for(var Ze in n)K=n[Ze],n.hasOwnProperty(Ze)&&K!==void 0&&!a.hasOwnProperty(Ze)&&no(e,t,Ze,void 0,a,K);for(ie in a)K=a[ie],W=n[ie],!a.hasOwnProperty(ie)||K===W||K===void 0&&W===void 0||no(e,t,ie,K,a,W);return}}for(var H in n)K=n[H],n.hasOwnProperty(H)&&K!=null&&!a.hasOwnProperty(H)&&Pe(e,t,H,null,a,K);for(fe in a)K=a[fe],W=n[fe],!a.hasOwnProperty(fe)||K===W||K==null&&W==null||Pe(e,t,fe,K,a,W)}function pm(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Bv(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),a=0;a<n.length;a++){var l=n[a],o=l.transferSize,g=l.initiatorType,T=l.duration;if(o&&T&&pm(g)){for(g=0,T=l.responseEnd,a+=1;a<n.length;a++){var k=n[a],P=k.startTime;if(P>T)break;var ie=k.transferSize,fe=k.initiatorType;ie&&pm(fe)&&(k=k.responseEnd,g+=ie*(k<T?1:(T-P)/(k-P)))}if(--a,t+=8*(o+g)/(l.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var ao=null,so=null;function Cl(e){return e.nodeType===9?e:e.ownerDocument}function hm(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function gm(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function io(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var lo=null;function Uv(){var e=window.event;return e&&e.type==="popstate"?e===lo?!1:(lo=e,!0):(lo=null,!1)}var vm=typeof setTimeout=="function"?setTimeout:void 0,Hv=typeof clearTimeout=="function"?clearTimeout:void 0,Am=typeof Promise=="function"?Promise:void 0,Gv=typeof queueMicrotask=="function"?queueMicrotask:typeof Am<"u"?function(e){return Am.resolve(null).then(e).catch(Fv)}:vm;function Fv(e){setTimeout(function(){throw e})}function ta(e){return e==="head"}function ym(e,t){var n=t,a=0;do{var l=n.nextSibling;if(e.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"||n==="/&"){if(a===0){e.removeChild(l),gs(t);return}a--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")a++;else if(n==="html")ui(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,ui(n);for(var o=n.firstChild;o;){var g=o.nextSibling,T=o.nodeName;o[Ts]||T==="SCRIPT"||T==="STYLE"||T==="LINK"&&o.rel.toLowerCase()==="stylesheet"||n.removeChild(o),o=g}}else n==="body"&&ui(e.ownerDocument.body);n=l}while(n);gs(t)}function bm(e,t){var n=e;e=0;do{var a=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=a}while(n)}function ro(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":ro(n),dr(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function Yv(e,t,n,a){for(;e.nodeType===1;){var l=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[Ts])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(o=e.getAttribute("rel"),o==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(o!==l.rel||e.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||e.getAttribute("title")!==(l.title==null?null:l.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(o=e.getAttribute("src"),(o!==(l.src==null?null:l.src)||e.getAttribute("type")!==(l.type==null?null:l.type)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&o&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var o=l.name==null?null:""+l.name;if(l.type==="hidden"&&e.getAttribute("name")===o)return e}else return e;if(e=en(e.nextSibling),e===null)break}return null}function Vv(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=en(e.nextSibling),e===null))return null;return e}function _m(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=en(e.nextSibling),e===null))return null;return e}function uo(e){return e.data==="$?"||e.data==="$~"}function oo(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Qv(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var a=function(){t(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function en(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var co=null;function jm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return en(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function Sm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function xm(e,t,n){switch(t=Cl(n),e){case"html":if(e=t.documentElement,!e)throw Error(u(452));return e;case"head":if(e=t.head,!e)throw Error(u(453));return e;case"body":if(e=t.body,!e)throw Error(u(454));return e;default:throw Error(u(451))}}function ui(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);dr(e)}var tn=new Map,Em=new Set;function wl(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Mn=G.d;G.d={f:Pv,r:Zv,D:Iv,C:Kv,L:Xv,m:$v,X:eA,S:Wv,M:tA};function Pv(){var e=Mn.f(),t=bl();return e||t}function Zv(e){var t=La(e);t!==null&&t.tag===5&&t.type==="form"?Gf(t):Mn.r(e)}var ms=typeof document>"u"?null:document;function Tm(e,t,n){var a=ms;if(a&&typeof t=="string"&&t){var l=Pt(t);l='link[rel="'+e+'"][href="'+l+'"]',typeof n=="string"&&(l+='[crossorigin="'+n+'"]'),Em.has(l)||(Em.add(l),e={rel:e,crossOrigin:n,href:t},a.querySelector(l)===null&&(t=a.createElement("link"),bt(t,"link",e),pt(t),a.head.appendChild(t)))}}function Iv(e){Mn.D(e),Tm("dns-prefetch",e,null)}function Kv(e,t){Mn.C(e,t),Tm("preconnect",e,t)}function Xv(e,t,n){Mn.L(e,t,n);var a=ms;if(a&&e&&t){var l='link[rel="preload"][as="'+Pt(t)+'"]';t==="image"&&n&&n.imageSrcSet?(l+='[imagesrcset="'+Pt(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(l+='[imagesizes="'+Pt(n.imageSizes)+'"]')):l+='[href="'+Pt(e)+'"]';var o=l;switch(t){case"style":o=ps(e);break;case"script":o=hs(e)}tn.has(o)||(e=A({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),tn.set(o,e),a.querySelector(l)!==null||t==="style"&&a.querySelector(oi(o))||t==="script"&&a.querySelector(ci(o))||(t=a.createElement("link"),bt(t,"link",e),pt(t),a.head.appendChild(t)))}}function $v(e,t){Mn.m(e,t);var n=ms;if(n&&e){var a=t&&typeof t.as=="string"?t.as:"script",l='link[rel="modulepreload"][as="'+Pt(a)+'"][href="'+Pt(e)+'"]',o=l;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":o=hs(e)}if(!tn.has(o)&&(e=A({rel:"modulepreload",href:e},t),tn.set(o,e),n.querySelector(l)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(ci(o)))return}a=n.createElement("link"),bt(a,"link",e),pt(a),n.head.appendChild(a)}}}function Wv(e,t,n){Mn.S(e,t,n);var a=ms;if(a&&e){var l=Da(a).hoistableStyles,o=ps(e);t=t||"default";var g=l.get(o);if(!g){var T={loading:0,preload:null};if(g=a.querySelector(oi(o)))T.loading=5;else{e=A({rel:"stylesheet",href:e,"data-precedence":t},n),(n=tn.get(o))&&fo(e,n);var k=g=a.createElement("link");pt(k),bt(k,"link",e),k._p=new Promise(function(P,ie){k.onload=P,k.onerror=ie}),k.addEventListener("load",function(){T.loading|=1}),k.addEventListener("error",function(){T.loading|=2}),T.loading|=4,Jl(g,t,a)}g={type:"stylesheet",instance:g,count:1,state:T},l.set(o,g)}}}function eA(e,t){Mn.X(e,t);var n=ms;if(n&&e){var a=Da(n).hoistableScripts,l=hs(e),o=a.get(l);o||(o=n.querySelector(ci(l)),o||(e=A({src:e,async:!0},t),(t=tn.get(l))&&mo(e,t),o=n.createElement("script"),pt(o),bt(o,"link",e),n.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},a.set(l,o))}}function tA(e,t){Mn.M(e,t);var n=ms;if(n&&e){var a=Da(n).hoistableScripts,l=hs(e),o=a.get(l);o||(o=n.querySelector(ci(l)),o||(e=A({src:e,async:!0,type:"module"},t),(t=tn.get(l))&&mo(e,t),o=n.createElement("script"),pt(o),bt(o,"link",e),n.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},a.set(l,o))}}function qm(e,t,n,a){var l=(l=be.current)?wl(l):null;if(!l)throw Error(u(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(t=ps(n.href),n=Da(l).hoistableStyles,a=n.get(t),a||(a={type:"style",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=ps(n.href);var o=Da(l).hoistableStyles,g=o.get(e);if(g||(l=l.ownerDocument||l,g={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},o.set(e,g),(o=l.querySelector(oi(e)))&&!o._p&&(g.instance=o,g.state.loading=5),tn.has(e)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},tn.set(e,n),o||nA(l,e,n,g.state))),t&&a===null)throw Error(u(528,""));return g}if(t&&a!==null)throw Error(u(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=hs(n),n=Da(l).hoistableScripts,a=n.get(t),a||(a={type:"script",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(u(444,e))}}function ps(e){return'href="'+Pt(e)+'"'}function oi(e){return'link[rel="stylesheet"]['+e+"]"}function Cm(e){return A({},e,{"data-precedence":e.precedence,precedence:null})}function nA(e,t,n,a){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?a.loading=1:(t=e.createElement("link"),a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2}),bt(t,"link",n),pt(t),e.head.appendChild(t))}function hs(e){return'[src="'+Pt(e)+'"]'}function ci(e){return"script[async]"+e}function wm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var a=e.querySelector('style[data-href~="'+Pt(n.href)+'"]');if(a)return t.instance=a,pt(a),a;var l=A({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),pt(a),bt(a,"style",l),Jl(a,n.precedence,e),t.instance=a;case"stylesheet":l=ps(n.href);var o=e.querySelector(oi(l));if(o)return t.state.loading|=4,t.instance=o,pt(o),o;a=Cm(n),(l=tn.get(l))&&fo(a,l),o=(e.ownerDocument||e).createElement("link"),pt(o);var g=o;return g._p=new Promise(function(T,k){g.onload=T,g.onerror=k}),bt(o,"link",a),t.state.loading|=4,Jl(o,n.precedence,e),t.instance=o;case"script":return o=hs(n.src),(l=e.querySelector(ci(o)))?(t.instance=l,pt(l),l):(a=n,(l=tn.get(o))&&(a=A({},n),mo(a,l)),e=e.ownerDocument||e,l=e.createElement("script"),pt(l),bt(l,"link",a),e.head.appendChild(l),t.instance=l);case"void":return null;default:throw Error(u(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(a=t.instance,t.state.loading|=4,Jl(a,n.precedence,e));return t.instance}function Jl(e,t,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=a.length?a[a.length-1]:null,o=l,g=0;g<a.length;g++){var T=a[g];if(T.dataset.precedence===t)o=T;else if(o!==l)break}o?o.parentNode.insertBefore(e,o.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function fo(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function mo(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Ol=null;function Jm(e,t,n){if(Ol===null){var a=new Map,l=Ol=new Map;l.set(n,a)}else l=Ol,a=l.get(n),a||(a=new Map,l.set(n,a));if(a.has(e))return a;for(a.set(e,null),n=n.getElementsByTagName(e),l=0;l<n.length;l++){var o=n[l];if(!(o[Ts]||o[gt]||e==="link"&&o.getAttribute("rel")==="stylesheet")&&o.namespaceURI!=="http://www.w3.org/2000/svg"){var g=o.getAttribute(t)||"";g=e+g;var T=a.get(g);T?T.push(o):a.set(g,[o])}}return a}function Om(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function aA(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Rm(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function sA(e,t,n,a){if(n.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var l=ps(a.href),o=t.querySelector(oi(l));if(o){t=o._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Rl.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=o,pt(o);return}o=t.ownerDocument||t,a=Cm(a),(l=tn.get(l))&&fo(a,l),o=o.createElement("link"),pt(o);var g=o;g._p=new Promise(function(T,k){g.onload=T,g.onerror=k}),bt(o,"link",a),n.instance=o}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=Rl.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var po=0;function iA(e,t){return e.stylesheets&&e.count===0&&zl(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var a=setTimeout(function(){if(e.stylesheets&&zl(e,e.stylesheets),e.unsuspend){var o=e.unsuspend;e.unsuspend=null,o()}},6e4+t);0<e.imgBytes&&po===0&&(po=62500*Bv());var l=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&zl(e,e.stylesheets),e.unsuspend)){var o=e.unsuspend;e.unsuspend=null,o()}},(e.imgBytes>po?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(l)}}:null}function Rl(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)zl(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Ml=null;function zl(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Ml=new Map,t.forEach(lA,e),Ml=null,Rl.call(e))}function lA(e,t){if(!(t.state.loading&4)){var n=Ml.get(e);if(n)var a=n.get(null);else{n=new Map,Ml.set(e,n);for(var l=e.querySelectorAll("link[data-precedence],style[data-precedence]"),o=0;o<l.length;o++){var g=l[o];(g.nodeName==="LINK"||g.getAttribute("media")!=="not all")&&(n.set(g.dataset.precedence,g),a=g)}a&&n.set(null,a)}l=t.instance,g=l.getAttribute("data-precedence"),o=n.get(g)||a,o===a&&n.set(null,l),n.set(g,l),this.count++,a=Rl.bind(this),l.addEventListener("load",a),l.addEventListener("error",a),o?o.parentNode.insertBefore(l,o.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(l,e.firstChild)),t.state.loading|=4}}var fi={$$typeof:J,Provider:null,Consumer:null,_currentValue:me,_currentValue2:me,_threadCount:0};function rA(e,t,n,a,l,o,g,T,k){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ur(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ur(0),this.hiddenUpdates=ur(null),this.identifierPrefix=a,this.onUncaughtError=l,this.onCaughtError=o,this.onRecoverableError=g,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=k,this.incompleteTransitions=new Map}function Mm(e,t,n,a,l,o,g,T,k,P,ie,fe){return e=new rA(e,t,n,g,k,P,ie,fe,T),t=1,o===!0&&(t|=24),o=kt(3,null,null,t),e.current=o,o.stateNode=e,t=Qr(),t.refCount++,e.pooledCache=t,t.refCount++,o.memoizedState={element:a,isDehydrated:n,cache:t},Kr(o),e}function zm(e){return e?(e=Qa,e):Qa}function Lm(e,t,n,a,l,o){l=zm(l),a.context===null?a.context=l:a.pendingContext=l,a=Yn(t),a.payload={element:n},o=o===void 0?null:o,o!==null&&(a.callback=o),n=Vn(e,a,t),n!==null&&(Lt(n,e,t),Fs(n,e,t))}function Dm(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ho(e,t){Dm(e,t),(e=e.alternate)&&Dm(e,t)}function km(e){if(e.tag===13||e.tag===31){var t=va(e,67108864);t!==null&&Lt(t,e,67108864),ho(e,67108864)}}function Nm(e){if(e.tag===13||e.tag===31){var t=Gt();t=or(t);var n=va(e,t);n!==null&&Lt(n,e,t),ho(e,t)}}var Ll=!0;function uA(e,t,n,a){var l=F.T;F.T=null;var o=G.p;try{G.p=2,go(e,t,n,a)}finally{G.p=o,F.T=l}}function oA(e,t,n,a){var l=F.T;F.T=null;var o=G.p;try{G.p=8,go(e,t,n,a)}finally{G.p=o,F.T=l}}function go(e,t,n,a){if(Ll){var l=vo(a);if(l===null)to(e,t,a,Dl,n),Um(e,a);else if(fA(l,e,t,n,a))a.stopPropagation();else if(Um(e,a),t&4&&-1<cA.indexOf(e)){for(;l!==null;){var o=La(l);if(o!==null)switch(o.tag){case 3:if(o=o.stateNode,o.current.memoizedState.isDehydrated){var g=Vt(o.pendingLanes);if(g!==0){var T=o;for(T.pendingLanes|=2,T.entangledLanes|=2;g;){var k=1<<31-nt(g);T.entanglements[1]|=k,g&=~k}dn(o),(He&6)===0&&(Al=ve()+500,ii(0))}}break;case 31:case 13:T=va(o,2),T!==null&&Lt(T,o,2),bl(),ho(o,2)}if(o=vo(a),o===null&&to(e,t,a,Dl,n),o===l)break;l=o}l!==null&&a.stopPropagation()}else to(e,t,a,null,n)}}function vo(e){return e=Ar(e),Ao(e)}var Dl=null;function Ao(e){if(Dl=null,e=za(e),e!==null){var t=f(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=d(t),e!==null)return e;e=null}else if(n===31){if(e=m(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Dl=e,null}function Bm(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(ge()){case Te:return 2;case Ge:return 8;case Me:case Ct:return 32;case Dn:return 268435456;default:return 32}default:return 32}}var yo=!1,na=null,aa=null,sa=null,di=new Map,mi=new Map,ia=[],cA="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Um(e,t){switch(e){case"focusin":case"focusout":na=null;break;case"dragenter":case"dragleave":aa=null;break;case"mouseover":case"mouseout":sa=null;break;case"pointerover":case"pointerout":di.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":mi.delete(t.pointerId)}}function pi(e,t,n,a,l,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:n,eventSystemFlags:a,nativeEvent:o,targetContainers:[l]},t!==null&&(t=La(t),t!==null&&km(t)),e):(e.eventSystemFlags|=a,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function fA(e,t,n,a,l){switch(t){case"focusin":return na=pi(na,e,t,n,a,l),!0;case"dragenter":return aa=pi(aa,e,t,n,a,l),!0;case"mouseover":return sa=pi(sa,e,t,n,a,l),!0;case"pointerover":var o=l.pointerId;return di.set(o,pi(di.get(o)||null,e,t,n,a,l)),!0;case"gotpointercapture":return o=l.pointerId,mi.set(o,pi(mi.get(o)||null,e,t,n,a,l)),!0}return!1}function Hm(e){var t=za(e.target);if(t!==null){var n=f(t);if(n!==null){if(t=n.tag,t===13){if(t=d(n),t!==null){e.blockedOn=t,ec(e.priority,function(){Nm(n)});return}}else if(t===31){if(t=m(n),t!==null){e.blockedOn=t,ec(e.priority,function(){Nm(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function kl(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=vo(e.nativeEvent);if(n===null){n=e.nativeEvent;var a=new n.constructor(n.type,n);vr=a,n.target.dispatchEvent(a),vr=null}else return t=La(n),t!==null&&km(t),e.blockedOn=n,!1;t.shift()}return!0}function Gm(e,t,n){kl(e)&&n.delete(t)}function dA(){yo=!1,na!==null&&kl(na)&&(na=null),aa!==null&&kl(aa)&&(aa=null),sa!==null&&kl(sa)&&(sa=null),di.forEach(Gm),mi.forEach(Gm)}function Nl(e,t){e.blockedOn===t&&(e.blockedOn=null,yo||(yo=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,dA)))}var Bl=null;function Fm(e){Bl!==e&&(Bl=e,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){Bl===e&&(Bl=null);for(var t=0;t<e.length;t+=3){var n=e[t],a=e[t+1],l=e[t+2];if(typeof a!="function"){if(Ao(a||n)===null)continue;break}var o=La(n);o!==null&&(e.splice(t,3),t-=3,gu(o,{pending:!0,data:l,method:n.method,action:a},a,l))}}))}function gs(e){function t(k){return Nl(k,e)}na!==null&&Nl(na,e),aa!==null&&Nl(aa,e),sa!==null&&Nl(sa,e),di.forEach(t),mi.forEach(t);for(var n=0;n<ia.length;n++){var a=ia[n];a.blockedOn===e&&(a.blockedOn=null)}for(;0<ia.length&&(n=ia[0],n.blockedOn===null);)Hm(n),n.blockedOn===null&&ia.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var l=n[a],o=n[a+1],g=l[wt]||null;if(typeof o=="function")g||Fm(n);else if(g){var T=null;if(o&&o.hasAttribute("formAction")){if(l=o,g=o[wt]||null)T=g.formAction;else if(Ao(l)!==null)continue}else T=g.action;typeof T=="function"?n[a+1]=T:(n.splice(a,3),a-=3),Fm(n)}}}function Ym(){function e(o){o.canIntercept&&o.info==="react-transition"&&o.intercept({handler:function(){return new Promise(function(g){return l=g})},focusReset:"manual",scroll:"manual"})}function t(){l!==null&&(l(),l=null),a||setTimeout(n,20)}function n(){if(!a&&!navigation.transition){var o=navigation.currentEntry;o&&o.url!=null&&navigation.navigate(o.url,{state:o.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,l=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),l!==null&&(l(),l=null)}}}function bo(e){this._internalRoot=e}Ul.prototype.render=bo.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(u(409));var n=t.current,a=Gt();Lm(n,a,e,t,null,null)},Ul.prototype.unmount=bo.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Lm(e.current,2,null,e,null,null),bl(),t[Ma]=null}};function Ul(e){this._internalRoot=e}Ul.prototype.unstable_scheduleHydration=function(e){if(e){var t=Wo();e={blockedOn:null,target:e,priority:t};for(var n=0;n<ia.length&&t!==0&&t<ia[n].priority;n++);ia.splice(n,0,e),n===0&&Hm(e)}};var Vm=i.version;if(Vm!=="19.2.0")throw Error(u(527,Vm,"19.2.0"));G.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(u(188)):(e=Object.keys(e).join(","),Error(u(268,e)));return e=p(t),e=e!==null?v(e):null,e=e===null?null:e.stateNode,e};var mA={bundleType:0,version:"19.2.0",rendererPackageName:"react-dom",currentDispatcherRef:F,reconcilerVersion:"19.2.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Hl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Hl.isDisabled&&Hl.supportsFiber)try{Ie=Hl.inject(mA),mt=Hl}catch{}}return gi.createRoot=function(e,t){if(!c(e))throw Error(u(299));var n=!1,a="",l=$f,o=Wf,g=ed;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(l=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(g=t.onRecoverableError)),t=Mm(e,1,!1,null,null,n,a,null,l,o,g,Ym),e[Ma]=t.current,eo(e),new bo(t)},gi.hydrateRoot=function(e,t,n){if(!c(e))throw Error(u(299));var a=!1,l="",o=$f,g=Wf,T=ed,k=null;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(l=n.identifierPrefix),n.onUncaughtError!==void 0&&(o=n.onUncaughtError),n.onCaughtError!==void 0&&(g=n.onCaughtError),n.onRecoverableError!==void 0&&(T=n.onRecoverableError),n.formState!==void 0&&(k=n.formState)),t=Mm(e,1,!0,t,n??null,a,l,k,o,g,T,Ym),t.context=zm(null),n=t.current,a=Gt(),a=or(a),l=Yn(a),l.callback=null,Vn(n,l,a),n=a,t.current.lanes=n,Es(t,n),dn(t),e[Ma]=t.current,eo(e),new Ul(t)},gi.version="19.2.0",gi}var tp;function SA(){if(tp)return So.exports;tp=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(i){console.error(i)}}return r(),So.exports=jA(),So.exports}var xA=SA();const EA=Uo(xA);var np="popstate";function TA(r={}){function i(u,c){let{pathname:f,search:d,hash:m}=u.location;return Mo("",{pathname:f,search:d,hash:m},c.state&&c.state.usr||null,c.state&&c.state.key||"default")}function s(u,c){return typeof c=="string"?c:ji(c)}return CA(i,s,null,r)}function at(r,i){if(r===!1||r===null||typeof r>"u")throw new Error(i)}function rn(r,i){if(!r){typeof console<"u"&&console.warn(i);try{throw new Error(i)}catch{}}}function qA(){return Math.random().toString(36).substring(2,10)}function ap(r,i){return{usr:r.state,key:r.key,idx:i}}function Mo(r,i,s=null,u){return{pathname:typeof r=="string"?r:r.pathname,search:"",hash:"",...typeof i=="string"?js(i):i,state:s,key:i&&i.key||u||qA()}}function ji({pathname:r="/",search:i="",hash:s=""}){return i&&i!=="?"&&(r+=i.charAt(0)==="?"?i:"?"+i),s&&s!=="#"&&(r+=s.charAt(0)==="#"?s:"#"+s),r}function js(r){let i={};if(r){let s=r.indexOf("#");s>=0&&(i.hash=r.substring(s),r=r.substring(0,s));let u=r.indexOf("?");u>=0&&(i.search=r.substring(u),r=r.substring(0,u)),r&&(i.pathname=r)}return i}function CA(r,i,s,u={}){let{window:c=document.defaultView,v5Compat:f=!1}=u,d=c.history,m="POP",h=null,p=v();p==null&&(p=0,d.replaceState({...d.state,idx:p},""));function v(){return(d.state||{idx:null}).idx}function A(){m="POP";let q=v(),x=q==null?null:q-p;p=q,h&&h({action:m,location:S.location,delta:x})}function _(q,x){m="PUSH";let w=Mo(S.location,q,x);p=v()+1;let J=ap(w,p),M=S.createHref(w);try{d.pushState(J,"",M)}catch(L){if(L instanceof DOMException&&L.name==="DataCloneError")throw L;c.location.assign(M)}f&&h&&h({action:m,location:S.location,delta:1})}function b(q,x){m="REPLACE";let w=Mo(S.location,q,x);p=v();let J=ap(w,p),M=S.createHref(w);d.replaceState(J,"",M),f&&h&&h({action:m,location:S.location,delta:0})}function E(q){return wA(q)}let S={get action(){return m},get location(){return r(c,d)},listen(q){if(h)throw new Error("A history only accepts one active listener");return c.addEventListener(np,A),h=q,()=>{c.removeEventListener(np,A),h=null}},createHref(q){return i(c,q)},createURL:E,encodeLocation(q){let x=E(q);return{pathname:x.pathname,search:x.search,hash:x.hash}},push:_,replace:b,go(q){return d.go(q)}};return S}function wA(r,i=!1){let s="http://localhost";typeof window<"u"&&(s=window.location.origin!=="null"?window.location.origin:window.location.href),at(s,"No window.location.(origin|href) available to create URL");let u=typeof r=="string"?r:ji(r);return u=u.replace(/ $/,"%20"),!i&&u.startsWith("//")&&(u=s+u),new URL(u,s)}function Bp(r,i,s="/"){return JA(r,i,s,!1)}function JA(r,i,s,u){let c=typeof i=="string"?js(i):i,f=Ln(c.pathname||"/",s);if(f==null)return null;let d=Up(r);OA(d);let m=null;for(let h=0;m==null&&h<d.length;++h){let p=GA(f);m=UA(d[h],p,u)}return m}function Up(r,i=[],s=[],u="",c=!1){let f=(d,m,h=c,p)=>{let v={relativePath:p===void 0?d.path||"":p,caseSensitive:d.caseSensitive===!0,childrenIndex:m,route:d};if(v.relativePath.startsWith("/")){if(!v.relativePath.startsWith(u)&&h)return;at(v.relativePath.startsWith(u),`Absolute route path "${v.relativePath}" nested under path "${u}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),v.relativePath=v.relativePath.slice(u.length)}let A=zn([u,v.relativePath]),_=s.concat(v);d.children&&d.children.length>0&&(at(d.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${A}".`),Up(d.children,i,_,A,h)),!(d.path==null&&!d.index)&&i.push({path:A,score:NA(A,d.index),routesMeta:_})};return r.forEach((d,m)=>{if(d.path===""||!d.path?.includes("?"))f(d,m);else for(let h of Hp(d.path))f(d,m,!0,h)}),i}function Hp(r){let i=r.split("/");if(i.length===0)return[];let[s,...u]=i,c=s.endsWith("?"),f=s.replace(/\?$/,"");if(u.length===0)return c?[f,""]:[f];let d=Hp(u.join("/")),m=[];return m.push(...d.map(h=>h===""?f:[f,h].join("/"))),c&&m.push(...d),m.map(h=>r.startsWith("/")&&h===""?"/":h)}function OA(r){r.sort((i,s)=>i.score!==s.score?s.score-i.score:BA(i.routesMeta.map(u=>u.childrenIndex),s.routesMeta.map(u=>u.childrenIndex)))}var RA=/^:[\w-]+$/,MA=3,zA=2,LA=1,DA=10,kA=-2,sp=r=>r==="*";function NA(r,i){let s=r.split("/"),u=s.length;return s.some(sp)&&(u+=kA),i&&(u+=zA),s.filter(c=>!sp(c)).reduce((c,f)=>c+(RA.test(f)?MA:f===""?LA:DA),u)}function BA(r,i){return r.length===i.length&&r.slice(0,-1).every((u,c)=>u===i[c])?r[r.length-1]-i[i.length-1]:0}function UA(r,i,s=!1){let{routesMeta:u}=r,c={},f="/",d=[];for(let m=0;m<u.length;++m){let h=u[m],p=m===u.length-1,v=f==="/"?i:i.slice(f.length)||"/",A=Xl({path:h.relativePath,caseSensitive:h.caseSensitive,end:p},v),_=h.route;if(!A&&p&&s&&!u[u.length-1].route.index&&(A=Xl({path:h.relativePath,caseSensitive:h.caseSensitive,end:!1},v)),!A)return null;Object.assign(c,A.params),d.push({params:c,pathname:zn([f,A.pathname]),pathnameBase:PA(zn([f,A.pathnameBase])),route:_}),A.pathnameBase!=="/"&&(f=zn([f,A.pathnameBase]))}return d}function Xl(r,i){typeof r=="string"&&(r={path:r,caseSensitive:!1,end:!0});let[s,u]=HA(r.path,r.caseSensitive,r.end),c=i.match(s);if(!c)return null;let f=c[0],d=f.replace(/(.)\/+$/,"$1"),m=c.slice(1);return{params:u.reduce((p,{paramName:v,isOptional:A},_)=>{if(v==="*"){let E=m[_]||"";d=f.slice(0,f.length-E.length).replace(/(.)\/+$/,"$1")}const b=m[_];return A&&!b?p[v]=void 0:p[v]=(b||"").replace(/%2F/g,"/"),p},{}),pathname:f,pathnameBase:d,pattern:r}}function HA(r,i=!1,s=!0){rn(r==="*"||!r.endsWith("*")||r.endsWith("/*"),`Route path "${r}" will be treated as if it were "${r.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${r.replace(/\*$/,"/*")}".`);let u=[],c="^"+r.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(d,m,h)=>(u.push({paramName:m,isOptional:h!=null}),h?"/?([^\\/]+)?":"/([^\\/]+)")).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return r.endsWith("*")?(u.push({paramName:"*"}),c+=r==="*"||r==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):s?c+="\\/*$":r!==""&&r!=="/"&&(c+="(?:(?=\\/|$))"),[new RegExp(c,i?void 0:"i"),u]}function GA(r){try{return r.split("/").map(i=>decodeURIComponent(i).replace(/\//g,"%2F")).join("/")}catch(i){return rn(!1,`The URL path "${r}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${i}).`),r}}function Ln(r,i){if(i==="/")return r;if(!r.toLowerCase().startsWith(i.toLowerCase()))return null;let s=i.endsWith("/")?i.length-1:i.length,u=r.charAt(s);return u&&u!=="/"?null:r.slice(s)||"/"}var FA=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,YA=r=>FA.test(r);function VA(r,i="/"){let{pathname:s,search:u="",hash:c=""}=typeof r=="string"?js(r):r,f;if(s)if(YA(s))f=s;else{if(s.includes("//")){let d=s;s=s.replace(/\/\/+/g,"/"),rn(!1,`Pathnames cannot have embedded double slashes - normalizing ${d} -> ${s}`)}s.startsWith("/")?f=ip(s.substring(1),"/"):f=ip(s,i)}else f=i;return{pathname:f,search:ZA(u),hash:IA(c)}}function ip(r,i){let s=i.replace(/\/+$/,"").split("/");return r.split("/").forEach(c=>{c===".."?s.length>1&&s.pop():c!=="."&&s.push(c)}),s.length>1?s.join("/"):"/"}function qo(r,i,s,u){return`Cannot include a '${r}' character in a manually specified \`to.${i}\` field [${JSON.stringify(u)}].  Please separate it out to the \`to.${s}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function QA(r){return r.filter((i,s)=>s===0||i.route.path&&i.route.path.length>0)}function Gp(r){let i=QA(r);return i.map((s,u)=>u===i.length-1?s.pathname:s.pathnameBase)}function Fp(r,i,s,u=!1){let c;typeof r=="string"?c=js(r):(c={...r},at(!c.pathname||!c.pathname.includes("?"),qo("?","pathname","search",c)),at(!c.pathname||!c.pathname.includes("#"),qo("#","pathname","hash",c)),at(!c.search||!c.search.includes("#"),qo("#","search","hash",c)));let f=r===""||c.pathname==="",d=f?"/":c.pathname,m;if(d==null)m=s;else{let A=i.length-1;if(!u&&d.startsWith("..")){let _=d.split("/");for(;_[0]==="..";)_.shift(),A-=1;c.pathname=_.join("/")}m=A>=0?i[A]:"/"}let h=VA(c,m),p=d&&d!=="/"&&d.endsWith("/"),v=(f||d===".")&&s.endsWith("/");return!h.pathname.endsWith("/")&&(p||v)&&(h.pathname+="/"),h}var zn=r=>r.join("/").replace(/\/\/+/g,"/"),PA=r=>r.replace(/\/+$/,"").replace(/^\/*/,"/"),ZA=r=>!r||r==="?"?"":r.startsWith("?")?r:"?"+r,IA=r=>!r||r==="#"?"":r.startsWith("#")?r:"#"+r;function KA(r){return r!=null&&typeof r.status=="number"&&typeof r.statusText=="string"&&typeof r.internal=="boolean"&&"data"in r}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var Yp=["POST","PUT","PATCH","DELETE"];new Set(Yp);var XA=["GET",...Yp];new Set(XA);var Ss=X.createContext(null);Ss.displayName="DataRouter";var ar=X.createContext(null);ar.displayName="DataRouterState";X.createContext(!1);var Vp=X.createContext({isTransitioning:!1});Vp.displayName="ViewTransition";var $A=X.createContext(new Map);$A.displayName="Fetchers";var WA=X.createContext(null);WA.displayName="Await";var pn=X.createContext(null);pn.displayName="Navigation";var xi=X.createContext(null);xi.displayName="Location";var hn=X.createContext({outlet:null,matches:[],isDataRoute:!1});hn.displayName="Route";var Go=X.createContext(null);Go.displayName="RouteError";function e0(r,{relative:i}={}){at(Ei(),"useHref() may be used only in the context of a <Router> component.");let{basename:s,navigator:u}=X.useContext(pn),{hash:c,pathname:f,search:d}=Ti(r,{relative:i}),m=f;return s!=="/"&&(m=f==="/"?s:zn([s,f])),u.createHref({pathname:m,search:d,hash:c})}function Ei(){return X.useContext(xi)!=null}function ca(){return at(Ei(),"useLocation() may be used only in the context of a <Router> component."),X.useContext(xi).location}var Qp="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function Pp(r){X.useContext(pn).static||X.useLayoutEffect(r)}function t0(){let{isDataRoute:r}=X.useContext(hn);return r?h0():n0()}function n0(){at(Ei(),"useNavigate() may be used only in the context of a <Router> component.");let r=X.useContext(Ss),{basename:i,navigator:s}=X.useContext(pn),{matches:u}=X.useContext(hn),{pathname:c}=ca(),f=JSON.stringify(Gp(u)),d=X.useRef(!1);return Pp(()=>{d.current=!0}),X.useCallback((h,p={})=>{if(rn(d.current,Qp),!d.current)return;if(typeof h=="number"){s.go(h);return}let v=Fp(h,JSON.parse(f),c,p.relative==="path");r==null&&i!=="/"&&(v.pathname=v.pathname==="/"?i:zn([i,v.pathname])),(p.replace?s.replace:s.push)(v,p.state,p)},[i,s,f,c,r])}X.createContext(null);function a0(){let{matches:r}=X.useContext(hn),i=r[r.length-1];return i?i.params:{}}function Ti(r,{relative:i}={}){let{matches:s}=X.useContext(hn),{pathname:u}=ca(),c=JSON.stringify(Gp(s));return X.useMemo(()=>Fp(r,JSON.parse(c),u,i==="path"),[r,c,u,i])}function s0(r,i){return Zp(r,i)}function Zp(r,i,s,u,c){at(Ei(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:f}=X.useContext(pn),{matches:d}=X.useContext(hn),m=d[d.length-1],h=m?m.params:{},p=m?m.pathname:"/",v=m?m.pathnameBase:"/",A=m&&m.route;{let w=A&&A.path||"";Ip(p,!A||w.endsWith("*")||w.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${p}" (under <Route path="${w}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${w}"> to <Route path="${w==="/"?"*":`${w}/*`}">.`)}let _=ca(),b;if(i){let w=typeof i=="string"?js(i):i;at(v==="/"||w.pathname?.startsWith(v),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${v}" but pathname "${w.pathname}" was given in the \`location\` prop.`),b=w}else b=_;let E=b.pathname||"/",S=E;if(v!=="/"){let w=v.replace(/^\//,"").split("/");S="/"+E.replace(/^\//,"").split("/").slice(w.length).join("/")}let q=Bp(r,{pathname:S});rn(A||q!=null,`No routes matched location "${b.pathname}${b.search}${b.hash}" `),rn(q==null||q[q.length-1].route.element!==void 0||q[q.length-1].route.Component!==void 0||q[q.length-1].route.lazy!==void 0,`Matched leaf route at location "${b.pathname}${b.search}${b.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let x=o0(q&&q.map(w=>Object.assign({},w,{params:Object.assign({},h,w.params),pathname:zn([v,f.encodeLocation?f.encodeLocation(w.pathname.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:w.pathname]),pathnameBase:w.pathnameBase==="/"?v:zn([v,f.encodeLocation?f.encodeLocation(w.pathnameBase.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:w.pathnameBase])})),d,s,u,c);return i&&x?X.createElement(xi.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",...b},navigationType:"POP"}},x):x}function i0(){let r=p0(),i=KA(r)?`${r.status} ${r.statusText}`:r instanceof Error?r.message:JSON.stringify(r),s=r instanceof Error?r.stack:null,u="rgba(200,200,200, 0.5)",c={padding:"0.5rem",backgroundColor:u},f={padding:"2px 4px",backgroundColor:u},d=null;return console.error("Error handled by React Router default ErrorBoundary:",r),d=X.createElement(X.Fragment,null,X.createElement("p",null,"💿 Hey developer 👋"),X.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",X.createElement("code",{style:f},"ErrorBoundary")," or"," ",X.createElement("code",{style:f},"errorElement")," prop on your route.")),X.createElement(X.Fragment,null,X.createElement("h2",null,"Unexpected Application Error!"),X.createElement("h3",{style:{fontStyle:"italic"}},i),s?X.createElement("pre",{style:c},s):null,d)}var l0=X.createElement(i0,null),r0=class extends X.Component{constructor(r){super(r),this.state={location:r.location,revalidation:r.revalidation,error:r.error}}static getDerivedStateFromError(r){return{error:r}}static getDerivedStateFromProps(r,i){return i.location!==r.location||i.revalidation!=="idle"&&r.revalidation==="idle"?{error:r.error,location:r.location,revalidation:r.revalidation}:{error:r.error!==void 0?r.error:i.error,location:i.location,revalidation:r.revalidation||i.revalidation}}componentDidCatch(r,i){this.props.onError?this.props.onError(r,i):console.error("React Router caught the following error during render",r)}render(){return this.state.error!==void 0?X.createElement(hn.Provider,{value:this.props.routeContext},X.createElement(Go.Provider,{value:this.state.error,children:this.props.component})):this.props.children}};function u0({routeContext:r,match:i,children:s}){let u=X.useContext(Ss);return u&&u.static&&u.staticContext&&(i.route.errorElement||i.route.ErrorBoundary)&&(u.staticContext._deepestRenderedBoundaryId=i.route.id),X.createElement(hn.Provider,{value:r},s)}function o0(r,i=[],s=null,u=null,c=null){if(r==null){if(!s)return null;if(s.errors)r=s.matches;else if(i.length===0&&!s.initialized&&s.matches.length>0)r=s.matches;else return null}let f=r,d=s?.errors;if(d!=null){let v=f.findIndex(A=>A.route.id&&d?.[A.route.id]!==void 0);at(v>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(d).join(",")}`),f=f.slice(0,Math.min(f.length,v+1))}let m=!1,h=-1;if(s)for(let v=0;v<f.length;v++){let A=f[v];if((A.route.HydrateFallback||A.route.hydrateFallbackElement)&&(h=v),A.route.id){let{loaderData:_,errors:b}=s,E=A.route.loader&&!_.hasOwnProperty(A.route.id)&&(!b||b[A.route.id]===void 0);if(A.route.lazy||E){m=!0,h>=0?f=f.slice(0,h+1):f=[f[0]];break}}}let p=s&&u?(v,A)=>{u(v,{location:s.location,params:s.matches?.[0]?.params??{},errorInfo:A})}:void 0;return f.reduceRight((v,A,_)=>{let b,E=!1,S=null,q=null;s&&(b=d&&A.route.id?d[A.route.id]:void 0,S=A.route.errorElement||l0,m&&(h<0&&_===0?(Ip("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),E=!0,q=null):h===_&&(E=!0,q=A.route.hydrateFallbackElement||null)));let x=i.concat(f.slice(0,_+1)),w=()=>{let J;return b?J=S:E?J=q:A.route.Component?J=X.createElement(A.route.Component,null):A.route.element?J=A.route.element:J=v,X.createElement(u0,{match:A,routeContext:{outlet:v,matches:x,isDataRoute:s!=null},children:J})};return s&&(A.route.ErrorBoundary||A.route.errorElement||_===0)?X.createElement(r0,{location:s.location,revalidation:s.revalidation,component:S,error:b,children:w(),routeContext:{outlet:null,matches:x,isDataRoute:!0},onError:p}):w()},null)}function Fo(r){return`${r} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function c0(r){let i=X.useContext(Ss);return at(i,Fo(r)),i}function f0(r){let i=X.useContext(ar);return at(i,Fo(r)),i}function d0(r){let i=X.useContext(hn);return at(i,Fo(r)),i}function Yo(r){let i=d0(r),s=i.matches[i.matches.length-1];return at(s.route.id,`${r} can only be used on routes that contain a unique "id"`),s.route.id}function m0(){return Yo("useRouteId")}function p0(){let r=X.useContext(Go),i=f0("useRouteError"),s=Yo("useRouteError");return r!==void 0?r:i.errors?.[s]}function h0(){let{router:r}=c0("useNavigate"),i=Yo("useNavigate"),s=X.useRef(!1);return Pp(()=>{s.current=!0}),X.useCallback(async(c,f={})=>{rn(s.current,Qp),s.current&&(typeof c=="number"?r.navigate(c):await r.navigate(c,{fromRouteId:i,...f}))},[r,i])}var lp={};function Ip(r,i,s){!i&&!lp[r]&&(lp[r]=!0,rn(!1,s))}X.memo(g0);function g0({routes:r,future:i,state:s,unstable_onError:u}){return Zp(r,void 0,s,u,i)}function ys(r){at(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function v0({basename:r="/",children:i=null,location:s,navigationType:u="POP",navigator:c,static:f=!1}){at(!Ei(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let d=r.replace(/^\/*/,"/"),m=X.useMemo(()=>({basename:d,navigator:c,static:f,future:{}}),[d,c,f]);typeof s=="string"&&(s=js(s));let{pathname:h="/",search:p="",hash:v="",state:A=null,key:_="default"}=s,b=X.useMemo(()=>{let E=Ln(h,d);return E==null?null:{location:{pathname:E,search:p,hash:v,state:A,key:_},navigationType:u}},[d,h,p,v,A,_,u]);return rn(b!=null,`<Router basename="${d}"> is not able to match the URL "${h}${p}${v}" because it does not start with the basename, so the <Router> won't render anything.`),b==null?null:X.createElement(pn.Provider,{value:m},X.createElement(xi.Provider,{children:i,value:b}))}function A0({children:r,location:i}){return s0(zo(r),i)}function zo(r,i=[]){let s=[];return X.Children.forEach(r,(u,c)=>{if(!X.isValidElement(u))return;let f=[...i,c];if(u.type===X.Fragment){s.push.apply(s,zo(u.props.children,f));return}at(u.type===ys,`[${typeof u.type=="string"?u.type:u.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),at(!u.props.index||!u.props.children,"An index route cannot have child routes.");let d={id:u.props.id||f.join("-"),caseSensitive:u.props.caseSensitive,element:u.props.element,Component:u.props.Component,index:u.props.index,path:u.props.path,middleware:u.props.middleware,loader:u.props.loader,action:u.props.action,hydrateFallbackElement:u.props.hydrateFallbackElement,HydrateFallback:u.props.HydrateFallback,errorElement:u.props.errorElement,ErrorBoundary:u.props.ErrorBoundary,hasErrorBoundary:u.props.hasErrorBoundary===!0||u.props.ErrorBoundary!=null||u.props.errorElement!=null,shouldRevalidate:u.props.shouldRevalidate,handle:u.props.handle,lazy:u.props.lazy};u.props.children&&(d.children=zo(u.props.children,f)),s.push(d)}),s}var Pl="get",Zl="application/x-www-form-urlencoded";function sr(r){return r!=null&&typeof r.tagName=="string"}function y0(r){return sr(r)&&r.tagName.toLowerCase()==="button"}function b0(r){return sr(r)&&r.tagName.toLowerCase()==="form"}function _0(r){return sr(r)&&r.tagName.toLowerCase()==="input"}function j0(r){return!!(r.metaKey||r.altKey||r.ctrlKey||r.shiftKey)}function S0(r,i){return r.button===0&&(!i||i==="_self")&&!j0(r)}var Gl=null;function x0(){if(Gl===null)try{new FormData(document.createElement("form"),0),Gl=!1}catch{Gl=!0}return Gl}var E0=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function Co(r){return r!=null&&!E0.has(r)?(rn(!1,`"${r}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Zl}"`),null):r}function T0(r,i){let s,u,c,f,d;if(b0(r)){let m=r.getAttribute("action");u=m?Ln(m,i):null,s=r.getAttribute("method")||Pl,c=Co(r.getAttribute("enctype"))||Zl,f=new FormData(r)}else if(y0(r)||_0(r)&&(r.type==="submit"||r.type==="image")){let m=r.form;if(m==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let h=r.getAttribute("formaction")||m.getAttribute("action");if(u=h?Ln(h,i):null,s=r.getAttribute("formmethod")||m.getAttribute("method")||Pl,c=Co(r.getAttribute("formenctype"))||Co(m.getAttribute("enctype"))||Zl,f=new FormData(m,r),!x0()){let{name:p,type:v,value:A}=r;if(v==="image"){let _=p?`${p}.`:"";f.append(`${_}x`,"0"),f.append(`${_}y`,"0")}else p&&f.append(p,A)}}else{if(sr(r))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');s=Pl,u=null,c=Zl,d=r}return f&&c==="text/plain"&&(d=f,f=void 0),{action:u,method:s.toLowerCase(),encType:c,formData:f,body:d}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function Vo(r,i){if(r===!1||r===null||typeof r>"u")throw new Error(i)}function q0(r,i,s){let u=typeof r=="string"?new URL(r,typeof window>"u"?"server://singlefetch/":window.location.origin):r;return u.pathname==="/"?u.pathname=`_root.${s}`:i&&Ln(u.pathname,i)==="/"?u.pathname=`${i.replace(/\/$/,"")}/_root.${s}`:u.pathname=`${u.pathname.replace(/\/$/,"")}.${s}`,u}async function C0(r,i){if(r.id in i)return i[r.id];try{let s=await import(r.module);return i[r.id]=s,s}catch(s){return console.error(`Error loading route module \`${r.module}\`, reloading page...`),console.error(s),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function w0(r){return r==null?!1:r.href==null?r.rel==="preload"&&typeof r.imageSrcSet=="string"&&typeof r.imageSizes=="string":typeof r.rel=="string"&&typeof r.href=="string"}async function J0(r,i,s){let u=await Promise.all(r.map(async c=>{let f=i.routes[c.route.id];if(f){let d=await C0(f,s);return d.links?d.links():[]}return[]}));return z0(u.flat(1).filter(w0).filter(c=>c.rel==="stylesheet"||c.rel==="preload").map(c=>c.rel==="stylesheet"?{...c,rel:"prefetch",as:"style"}:{...c,rel:"prefetch"}))}function rp(r,i,s,u,c,f){let d=(h,p)=>s[p]?h.route.id!==s[p].route.id:!0,m=(h,p)=>s[p].pathname!==h.pathname||s[p].route.path?.endsWith("*")&&s[p].params["*"]!==h.params["*"];return f==="assets"?i.filter((h,p)=>d(h,p)||m(h,p)):f==="data"?i.filter((h,p)=>{let v=u.routes[h.route.id];if(!v||!v.hasLoader)return!1;if(d(h,p)||m(h,p))return!0;if(h.route.shouldRevalidate){let A=h.route.shouldRevalidate({currentUrl:new URL(c.pathname+c.search+c.hash,window.origin),currentParams:s[0]?.params||{},nextUrl:new URL(r,window.origin),nextParams:h.params,defaultShouldRevalidate:!0});if(typeof A=="boolean")return A}return!0}):[]}function O0(r,i,{includeHydrateFallback:s}={}){return R0(r.map(u=>{let c=i.routes[u.route.id];if(!c)return[];let f=[c.module];return c.clientActionModule&&(f=f.concat(c.clientActionModule)),c.clientLoaderModule&&(f=f.concat(c.clientLoaderModule)),s&&c.hydrateFallbackModule&&(f=f.concat(c.hydrateFallbackModule)),c.imports&&(f=f.concat(c.imports)),f}).flat(1))}function R0(r){return[...new Set(r)]}function M0(r){let i={},s=Object.keys(r).sort();for(let u of s)i[u]=r[u];return i}function z0(r,i){let s=new Set;return new Set(i),r.reduce((u,c)=>{let f=JSON.stringify(M0(c));return s.has(f)||(s.add(f),u.push({key:f,link:c})),u},[])}function Kp(){let r=X.useContext(Ss);return Vo(r,"You must render this element inside a <DataRouterContext.Provider> element"),r}function L0(){let r=X.useContext(ar);return Vo(r,"You must render this element inside a <DataRouterStateContext.Provider> element"),r}var Qo=X.createContext(void 0);Qo.displayName="FrameworkContext";function Xp(){let r=X.useContext(Qo);return Vo(r,"You must render this element inside a <HydratedRouter> element"),r}function D0(r,i){let s=X.useContext(Qo),[u,c]=X.useState(!1),[f,d]=X.useState(!1),{onFocus:m,onBlur:h,onMouseEnter:p,onMouseLeave:v,onTouchStart:A}=i,_=X.useRef(null);X.useEffect(()=>{if(r==="render"&&d(!0),r==="viewport"){let S=x=>{x.forEach(w=>{d(w.isIntersecting)})},q=new IntersectionObserver(S,{threshold:.5});return _.current&&q.observe(_.current),()=>{q.disconnect()}}},[r]),X.useEffect(()=>{if(u){let S=setTimeout(()=>{d(!0)},100);return()=>{clearTimeout(S)}}},[u]);let b=()=>{c(!0)},E=()=>{c(!1),d(!1)};return s?r!=="intent"?[f,_,{}]:[f,_,{onFocus:vi(m,b),onBlur:vi(h,E),onMouseEnter:vi(p,b),onMouseLeave:vi(v,E),onTouchStart:vi(A,b)}]:[!1,_,{}]}function vi(r,i){return s=>{r&&r(s),s.defaultPrevented||i(s)}}function k0({page:r,...i}){let{router:s}=Kp(),u=X.useMemo(()=>Bp(s.routes,r,s.basename),[s.routes,r,s.basename]);return u?X.createElement(B0,{page:r,matches:u,...i}):null}function N0(r){let{manifest:i,routeModules:s}=Xp(),[u,c]=X.useState([]);return X.useEffect(()=>{let f=!1;return J0(r,i,s).then(d=>{f||c(d)}),()=>{f=!0}},[r,i,s]),u}function B0({page:r,matches:i,...s}){let u=ca(),{manifest:c,routeModules:f}=Xp(),{basename:d}=Kp(),{loaderData:m,matches:h}=L0(),p=X.useMemo(()=>rp(r,i,h,c,u,"data"),[r,i,h,c,u]),v=X.useMemo(()=>rp(r,i,h,c,u,"assets"),[r,i,h,c,u]),A=X.useMemo(()=>{if(r===u.pathname+u.search+u.hash)return[];let E=new Set,S=!1;if(i.forEach(x=>{let w=c.routes[x.route.id];!w||!w.hasLoader||(!p.some(J=>J.route.id===x.route.id)&&x.route.id in m&&f[x.route.id]?.shouldRevalidate||w.hasClientLoader?S=!0:E.add(x.route.id))}),E.size===0)return[];let q=q0(r,d,"data");return S&&E.size>0&&q.searchParams.set("_routes",i.filter(x=>E.has(x.route.id)).map(x=>x.route.id).join(",")),[q.pathname+q.search]},[d,m,u,c,p,i,r,f]),_=X.useMemo(()=>O0(v,c),[v,c]),b=N0(v);return X.createElement(X.Fragment,null,A.map(E=>X.createElement("link",{key:E,rel:"prefetch",as:"fetch",href:E,...s})),_.map(E=>X.createElement("link",{key:E,rel:"modulepreload",href:E,...s})),b.map(({key:E,link:S})=>X.createElement("link",{key:E,nonce:s.nonce,...S})))}function U0(...r){return i=>{r.forEach(s=>{typeof s=="function"?s(i):s!=null&&(s.current=i)})}}var $p=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{$p&&(window.__reactRouterVersion="7.9.6")}catch{}function H0({basename:r,children:i,window:s}){let u=X.useRef();u.current==null&&(u.current=TA({window:s,v5Compat:!0}));let c=u.current,[f,d]=X.useState({action:c.action,location:c.location}),m=X.useCallback(h=>{X.startTransition(()=>d(h))},[d]);return X.useLayoutEffect(()=>c.listen(m),[c,m]),X.createElement(v0,{basename:r,children:i,location:f.location,navigationType:f.action,navigator:c})}var Wp=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,nn=X.forwardRef(function({onClick:i,discover:s="render",prefetch:u="none",relative:c,reloadDocument:f,replace:d,state:m,target:h,to:p,preventScrollReset:v,viewTransition:A,..._},b){let{basename:E}=X.useContext(pn),S=typeof p=="string"&&Wp.test(p),q,x=!1;if(typeof p=="string"&&S&&(q=p,$p))try{let V=new URL(window.location.href),ce=p.startsWith("//")?new URL(V.protocol+p):new URL(p),Ae=Ln(ce.pathname,E);ce.origin===V.origin&&Ae!=null?p=Ae+ce.search+ce.hash:x=!0}catch{rn(!1,`<Link to="${p}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}let w=e0(p,{relative:c}),[J,M,L]=D0(u,_),Z=V0(p,{replace:d,state:m,target:h,preventScrollReset:v,relative:c,viewTransition:A});function B(V){i&&i(V),V.defaultPrevented||Z(V)}let te=X.createElement("a",{..._,...L,href:q||w,onClick:x||f?i:B,ref:U0(b,M),target:h,"data-discover":!S&&s==="render"?"true":void 0});return J&&!S?X.createElement(X.Fragment,null,te,X.createElement(k0,{page:w})):te});nn.displayName="Link";var G0=X.forwardRef(function({"aria-current":i="page",caseSensitive:s=!1,className:u="",end:c=!1,style:f,to:d,viewTransition:m,children:h,...p},v){let A=Ti(d,{relative:p.relative}),_=ca(),b=X.useContext(ar),{navigator:E,basename:S}=X.useContext(pn),q=b!=null&&K0(A)&&m===!0,x=E.encodeLocation?E.encodeLocation(A).pathname:A.pathname,w=_.pathname,J=b&&b.navigation&&b.navigation.location?b.navigation.location.pathname:null;s||(w=w.toLowerCase(),J=J?J.toLowerCase():null,x=x.toLowerCase()),J&&S&&(J=Ln(J,S)||J);const M=x!=="/"&&x.endsWith("/")?x.length-1:x.length;let L=w===x||!c&&w.startsWith(x)&&w.charAt(M)==="/",Z=J!=null&&(J===x||!c&&J.startsWith(x)&&J.charAt(x.length)==="/"),B={isActive:L,isPending:Z,isTransitioning:q},te=L?i:void 0,V;typeof u=="function"?V=u(B):V=[u,L?"active":null,Z?"pending":null,q?"transitioning":null].filter(Boolean).join(" ");let ce=typeof f=="function"?f(B):f;return X.createElement(nn,{...p,"aria-current":te,className:V,ref:v,style:ce,to:d,viewTransition:m},typeof h=="function"?h(B):h)});G0.displayName="NavLink";var F0=X.forwardRef(({discover:r="render",fetcherKey:i,navigate:s,reloadDocument:u,replace:c,state:f,method:d=Pl,action:m,onSubmit:h,relative:p,preventScrollReset:v,viewTransition:A,..._},b)=>{let E=Z0(),S=I0(m,{relative:p}),q=d.toLowerCase()==="get"?"get":"post",x=typeof m=="string"&&Wp.test(m),w=J=>{if(h&&h(J),J.defaultPrevented)return;J.preventDefault();let M=J.nativeEvent.submitter,L=M?.getAttribute("formmethod")||d;E(M||J.currentTarget,{fetcherKey:i,method:L,navigate:s,replace:c,state:f,relative:p,preventScrollReset:v,viewTransition:A})};return X.createElement("form",{ref:b,method:q,action:S,onSubmit:u?h:w,..._,"data-discover":!x&&r==="render"?"true":void 0})});F0.displayName="Form";function Y0(r){return`${r} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function eh(r){let i=X.useContext(Ss);return at(i,Y0(r)),i}function V0(r,{target:i,replace:s,state:u,preventScrollReset:c,relative:f,viewTransition:d}={}){let m=t0(),h=ca(),p=Ti(r,{relative:f});return X.useCallback(v=>{if(S0(v,i)){v.preventDefault();let A=s!==void 0?s:ji(h)===ji(p);m(r,{replace:A,state:u,preventScrollReset:c,relative:f,viewTransition:d})}},[h,m,p,s,u,i,r,c,f,d])}var Q0=0,P0=()=>`__${String(++Q0)}__`;function Z0(){let{router:r}=eh("useSubmit"),{basename:i}=X.useContext(pn),s=m0();return X.useCallback(async(u,c={})=>{let{action:f,method:d,encType:m,formData:h,body:p}=T0(u,i);if(c.navigate===!1){let v=c.fetcherKey||P0();await r.fetch(v,s,c.action||f,{preventScrollReset:c.preventScrollReset,formData:h,body:p,formMethod:c.method||d,formEncType:c.encType||m,flushSync:c.flushSync})}else await r.navigate(c.action||f,{preventScrollReset:c.preventScrollReset,formData:h,body:p,formMethod:c.method||d,formEncType:c.encType||m,replace:c.replace,state:c.state,fromRouteId:s,flushSync:c.flushSync,viewTransition:c.viewTransition})},[r,i,s])}function I0(r,{relative:i}={}){let{basename:s}=X.useContext(pn),u=X.useContext(hn);at(u,"useFormAction must be used inside a RouteContext");let[c]=u.matches.slice(-1),f={...Ti(r||".",{relative:i})},d=ca();if(r==null){f.search=d.search;let m=new URLSearchParams(f.search),h=m.getAll("index");if(h.some(v=>v==="")){m.delete("index"),h.filter(A=>A).forEach(A=>m.append("index",A));let v=m.toString();f.search=v?`?${v}`:""}}return(!r||r===".")&&c.route.index&&(f.search=f.search?f.search.replace(/^\?/,"?index&"):"?index"),s!=="/"&&(f.pathname=f.pathname==="/"?s:zn([s,f.pathname])),ji(f)}function K0(r,{relative:i}={}){let s=X.useContext(Vp);at(s!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:u}=eh("useViewTransitionState"),c=Ti(r,{relative:i});if(!s.isTransitioning)return!1;let f=Ln(s.currentLocation.pathname,u)||s.currentLocation.pathname,d=Ln(s.nextLocation.pathname,u)||s.nextLocation.pathname;return Xl(c.pathname,d)!=null||Xl(c.pathname,f)!=null}const X0="/seraphin%20stemcorp.png";var th={color:void 0,size:void 0,className:void 0,style:void 0,attr:void 0},up=oa.createContext&&oa.createContext(th),$0=["attr","size","title"];function W0(r,i){if(r==null)return{};var s,u,c=ey(r,i);if(Object.getOwnPropertySymbols){var f=Object.getOwnPropertySymbols(r);for(u=0;u<f.length;u++)s=f[u],i.indexOf(s)===-1&&{}.propertyIsEnumerable.call(r,s)&&(c[s]=r[s])}return c}function ey(r,i){if(r==null)return{};var s={};for(var u in r)if({}.hasOwnProperty.call(r,u)){if(i.indexOf(u)!==-1)continue;s[u]=r[u]}return s}function $l(){return $l=Object.assign?Object.assign.bind():function(r){for(var i=1;i<arguments.length;i++){var s=arguments[i];for(var u in s)({}).hasOwnProperty.call(s,u)&&(r[u]=s[u])}return r},$l.apply(null,arguments)}function op(r,i){var s=Object.keys(r);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(r);i&&(u=u.filter(function(c){return Object.getOwnPropertyDescriptor(r,c).enumerable})),s.push.apply(s,u)}return s}function Wl(r){for(var i=1;i<arguments.length;i++){var s=arguments[i]!=null?arguments[i]:{};i%2?op(Object(s),!0).forEach(function(u){ty(r,u,s[u])}):Object.getOwnPropertyDescriptors?Object.defineProperties(r,Object.getOwnPropertyDescriptors(s)):op(Object(s)).forEach(function(u){Object.defineProperty(r,u,Object.getOwnPropertyDescriptor(s,u))})}return r}function ty(r,i,s){return(i=ny(i))in r?Object.defineProperty(r,i,{value:s,enumerable:!0,configurable:!0,writable:!0}):r[i]=s,r}function ny(r){var i=ay(r,"string");return typeof i=="symbol"?i:i+""}function ay(r,i){if(typeof r!="object"||!r)return r;var s=r[Symbol.toPrimitive];if(s!==void 0){var u=s.call(r,i);if(typeof u!="object")return u;throw new TypeError("@@toPrimitive must return a primitive value.")}return(i==="string"?String:Number)(r)}function nh(r){return r&&r.map((i,s)=>oa.createElement(i.tag,Wl({key:s},i.attr),nh(i.child)))}function _t(r){return i=>oa.createElement(sy,$l({attr:Wl({},r.attr)},i),nh(r.child))}function sy(r){var i=s=>{var{attr:u,size:c,title:f}=r,d=W0(r,$0),m=c||s.size||"1em",h;return s.className&&(h=s.className),r.className&&(h=(h?h+" ":"")+r.className),oa.createElement("svg",$l({stroke:"currentColor",fill:"currentColor",strokeWidth:"0"},s.attr,u,d,{className:h,style:Wl(Wl({color:r.color||s.color},s.style),r.style),height:m,width:m,xmlns:"http://www.w3.org/2000/svg"}),f&&oa.createElement("title",null,f),r.children)};return up!==void 0?oa.createElement(up.Consumer,null,s=>i(s)):i(th)}function iy(r){return _t({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M32 96v64h448V96H32zm0 128v64h448v-64H32zm0 128v64h448v-64H32z"},child:[]}]})(r)}const Ve={SINGLE:"Single",ALBUM:"Album",EP:"EP"},Ce=r=>typeof r=="string",Ai=()=>{let r,i;const s=new Promise((u,c)=>{r=u,i=c});return s.resolve=r,s.reject=i,s},yi=r=>r==null?"":String(r),ly=r=>Ce(r)&&/^[A-Za-z0-9_@.-]{1,128}$/.test(r)&&!r.includes("..")&&!["__proto__","constructor","prototype"].includes(r),Lo=r=>r?.callbackApi??r?.constructor?.callbackApi,ry=(r,i,s)=>{r.forEach(u=>{i[u]&&(s[u]=i[u])})},uy=/###/g,cp=r=>r&&r.includes("###")?r.replace(uy,"."):r,fp=r=>!r||typeof r!="object"&&typeof r!="function",bi=(r,i,s)=>{const u=Ce(i)?i.split("."):i;let c=0;for(;c<u.length-1;){if(fp(r))return{};const f=cp(u[c]);!r[f]&&s&&(r[f]=new s),Object.prototype.hasOwnProperty.call(r,f)?r=r[f]:r={},++c}return fp(r)?{}:{obj:r,k:cp(u[c])}},dp=(r,i,s)=>{const{obj:u,k:c}=bi(r,i,Object);if(u!==void 0&&!(Array.isArray(u)&&c==="length")||i.length===1){u[c]=s;return}let f=i[i.length-1],d=i.slice(0,i.length-1),m=bi(r,d,Object);for(;m.obj===void 0&&d.length;)f=`${d[d.length-1]}.${f}`,d=d.slice(0,d.length-1),m=bi(r,d,Object),m?.obj&&typeof m.obj[`${m.k}.${f}`]<"u"&&(m.obj=void 0);m.obj[`${m.k}.${f}`]=s},oy=(r,i,s,u)=>{const{obj:c,k:f}=bi(r,i,Object);(!Object.prototype.hasOwnProperty.call(c,f)||!c[f])&&(c[f]=[]),c[f].push(s)},er=(r,i)=>{const{obj:s,k:u}=bi(r,i);if(s&&Object.prototype.hasOwnProperty.call(s,u))return s[u]},cy=(r,i,s)=>{const u=er(r,s);return u!==void 0?u:er(i,s)},mp=r=>r===null||typeof r!="object"||r instanceof String,ah=(r,i,s)=>{for(const u in i)u!=="__proto__"&&u!=="constructor"&&(Object.prototype.hasOwnProperty.call(r,u)?mp(r[u])||mp(i[u])?s&&(r[u]=i[u]):ah(r[u],i[u],s):r[u]=i[u]);return r},ra=r=>r.replace(/[\-\[\]\/\{\}\(\)\*\+\?\.\\\^\$\|]/g,"\\$&"),fy={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},dy=r=>Ce(r)?r.replace(/[&<>"']/g,i=>fy[i]):r;class my{constructor(i){this.capacity=i,this.regExpMap=new Map,this.regExpQueue=[]}getRegExp(i){const s=this.regExpMap.get(i);if(s!==void 0)return s;const u=new RegExp(i);return this.regExpQueue.length===this.capacity&&this.regExpMap.delete(this.regExpQueue.shift()),this.regExpMap.set(i,u),this.regExpQueue.push(i),u}}const py=[" ",",","?","!",";"],hy=new my(20),gy=(r,i,s)=>{i=i||"",s=s||"";const u=py.filter(d=>!i.includes(d)&&!s.includes(d));if(u.length===0)return!0;const c=hy.getRegExp(`(${u.map(d=>d==="?"?"\\?":d).join("|")})`);let f=!c.test(r);if(!f){const d=r.indexOf(s);d>0&&!c.test(r.substring(0,d))&&(f=!0)}return f},Do=(r,i,s=".")=>{if(!r)return;if(r[i]||!s)return Object.prototype.hasOwnProperty.call(r,i)?r[i]:void 0;const u=i.split(s);let c=r;for(let f=0;f<u.length;){if(!c||typeof c!="object")return;let d,m="";for(let h=f;h<u.length;++h)if(h!==f&&(m+=s),m+=u[h],d=c[m],(typeof d=="function"||m==="__proto__")&&!Object.prototype.hasOwnProperty.call(c,m)&&(d=void 0),d!==void 0){if(["string","number","boolean"].includes(typeof d)&&h<u.length-1)continue;f+=h-f+1;break}c=d}return c},bs=r=>r?.replace(/_/g,"-"),vy={type:"logger",log(r){this.output("log",r)},warn(r){this.output("warn",r)},error(r){this.output("error",r)},output(r,i){console?.[r]?.apply?.(console,i)}};class Si{constructor(i,s={}){this.init(i,s)}init(i,s={}){this.prefix=s.prefix||"i18next:",this.logger=i||vy,this.options=s,this.debug=s.debug,this.seen=new Set}log(...i){return this.forward(i,"log","",!0)}warn(...i){return this.forward(i,"warn","",!0)}error(...i){return this.forward(i,"error","")}deprecate(...i){return this.forward(i,"warn","WARNING DEPRECATED: ",!0)}once(i,s,...u){return!this.debug||this.seen.has(i)||this.seen.size>=1e3?null:(this.seen.add(i),this[s](...u))}forward(i,s,u,c){return c&&!this.debug?null:(i=i.map(f=>Ce(f)?f.replace(/[\r\n\x00-\x1F\x7F]/g," "):f),Ce(i[0])&&(i[0]=`${u}${this.prefix} ${i[0]}`),this.logger[s](i))}create(i){return new Si(this.logger,{prefix:`${this.prefix}:${i}:`,...this.options})}clone(i){return i=i||this.options,i.prefix=i.prefix||this.prefix,new Si(this.logger,i)}}var Oa=new Si;const pp=new WeakSet;class ir{constructor(){this.observers={}}on(i,s){return i.split(" ").forEach(u=>{this.observers[u]||(this.observers[u]=new Map);const c=this.observers[u].get(s)||0;this.observers[u].set(s,c+1)}),this}off(i,s){(typeof i=="string"?i.split(" "):[i]).forEach(u=>{if(this.observers[u]){if(!s){delete this.observers[u];return}this.observers[u].delete(s),pp.has(s)&&this.observers[u].forEach((c,f)=>{f.listener===s&&this.observers[u].delete(f)})}})}once(i,s){const u=(...c)=>{this.off(i,u),s(...c)};return u.listener=s,pp.add(s),this.on(i,u),this}emit(i,...s){this.observers[i]&&Array.from(this.observers[i].entries()).forEach(([c,f])=>{for(let d=0;d<f;d++)c(...s)}),this.observers["*"]&&Array.from(this.observers["*"].entries()).forEach(([c,f])=>{for(let d=0;d<f;d++)c(i,...s)})}}const hp=new WeakSet,wo=(r,...i)=>{if(i.some(s=>!Ce(s)))throw new TypeError(`${r}: pass language, namespace${r==="addResource"?" and key":""} as separate strings; the dotted form ('en.translation.key') was removed in i18next v27`)};class gp extends ir{constructor(i,s={ns:["translation"],defaultNS:"translation"},u=Oa){super(),this.data=i||{},this.options=s,this.logger=u.create("resourceStore"),this.options.keySeparator===void 0&&(this.options.keySeparator="."),this.options.ignoreJSONStructure===void 0&&(this.options.ignoreJSONStructure=!0)}addNamespaces(i){this.options.ns.includes(i)||this.options.ns.push(i)}removeNamespaces(i){const s=this.options.ns.indexOf(i);s>-1&&this.options.ns.splice(s,1)}getResource(i,s,u,c={}){const f=c.keySeparator!==void 0?c.keySeparator:this.options.keySeparator,d=c.ignoreJSONStructure!==void 0?c.ignoreJSONStructure:this.options.ignoreJSONStructure,m=[i,s];u&&(Array.isArray(u)?m.push(...u):Ce(u)&&f?m.push(...u.split(f)):m.push(u));const h=er(this.data,m);return h!=null||!d||!Ce(u)?h:Do(this.data?.[i]?.[s],u,f)}addResource(i,s,u,c,f={silent:!1}){wo("addResource",i,s,u);const d=f.keySeparator!==void 0?f.keySeparator:this.options.keySeparator;let m=[i,s];u&&(m=m.concat(d?u.split(d):u)),this.addNamespaces(s),dp(this.data,m,c),f.silent||this.emit("added",i,s,u,c)}addResources(i,s,u,c={silent:!1}){wo("addResources",i,s),Object.keys(u||{}).forEach(f=>{f==="__proto__"||f==="constructor"||this.addResource(i,s,f,u[f],{silent:!0})}),c.silent||this.emit("added",i,s,u)}addResourceBundle(i,s,u,c,f,d={silent:!1,skipCopy:!1}){wo("addResourceBundle",i,s);const m=[i,s];this.addNamespaces(s);let h=er(this.data,m)||{};d.skipCopy||(u=JSON.parse(JSON.stringify(u))),c?ah(h,u,f):h={...h,...u},dp(this.data,m,h),d.silent||this.emit("added",i,s,u)}removeResourceBundle(i,s){this.hasResourceBundle(i,s)&&delete this.data[i][s],this.removeNamespaces(s),this.emit("removed",i,s)}hasResourceBundle(i,s){return this.getResource(i,s)!==void 0}getResourceBundle(i,s){return s||(s=this.options.defaultNS),this.getResource(i,s)}getDataByLanguage(i){return this.data[i]}hasLanguageSomeTranslations(i){const s=this.getDataByLanguage(i);return!!(s&&Object.keys(s)||[]).find(c=>{const f=s[c];return hp.has(f)?!0:!f||Object.keys(f).length===0?!1:(typeof f=="object"&&hp.add(f),!0)})}toJSON(){return this.data}}const sh=Symbol("i18next/PATH_KEY");function Ay(){const r=[],i=Object.create(null);let s;return i.get=(u,c)=>(s?.revoke?.(),c===sh?r:(r.push(c),s=Proxy.revocable(u,i),s.proxy)),Proxy.revocable(Object.create(null),i).proxy}function Ja(r,i){const{[sh]:s}=r(Ay()),u=i?.keySeparator||".",c=i?.nsSeparator??":",f=i?.enableSelector==="strict";if(s.length>1&&c){const d=i?.ns,m=f?Array.isArray(d)?d:d?[d]:null:Array.isArray(d)?d:null;if(m&&(f?m:m.length>1?m.slice(1):[]).includes(s[0]))return`${s[0]}${c}${s.slice(1).join(u)}`}return s.join(u)}const vp=r=>r===0||typeof r=="bigint"&&!r,Fl=r=>!Ce(r)&&typeof r!="boolean"&&typeof r!="number";class tr extends ir{constructor(i,s={}){super(),ry(["resourceStore","languageUtils","pluralResolver","interpolator","backendConnector","i18nFormat","utils","postProcessors"],i,this),this.options=s,this.options.keySeparator===void 0&&(this.options.keySeparator="."),this.logger=(i.logger||Oa).create("translator"),this.checkedLoadedFor={}}changeLanguage(i){i&&(this.language=i)}exists(i,s={interpolation:{}}){const u={...s};if(i==null)return!1;const c=this.resolve(i,u);if(c?.res===void 0)return!1;const f=Fl(c.res);return!(u.returnObjects===!1&&f)}extractFromKey(i,s){let u=s.nsSeparator!==void 0?s.nsSeparator:this.options.nsSeparator;u===void 0&&(u=":");const c=s.keySeparator!==void 0?s.keySeparator:this.options.keySeparator;let f=s.ns||this.options.defaultNS||[];const d=u&&i.includes(u),m=d&&!this.options.userDefinedKeySeparator&&!s.keySeparator&&!this.options.userDefinedNsSeparator&&!s.nsSeparator&&!gy(i,u,c);if(d&&!m){const h=i.match(this.interpolator.nestingRegexp);if(h&&h.length>0)return{key:i,namespaces:Ce(f)?[f]:f};const p=i.split(u);(u!==c||u===c&&this.options.ns.includes(p[0]))&&(f=p.shift()),i=p.join(c===!1?u:c)}return{key:i,namespaces:Ce(f)?[f]:f}}translate(i,s,u){let c=typeof s=="object"?{...s}:s;if(typeof c!="object"&&this.options.overloadTranslationOptionHandler&&(c=this.options.overloadTranslationOptionHandler(arguments)),typeof c=="object"&&(c={...c}),c||(c={}),i==null)return"";typeof i=="function"&&(i=Ja(i,{...this.options,...c})),Array.isArray(i)||(i=[String(i)]),i=i.map(me=>typeof me=="function"?Ja(me,{...this.options,...c}):String(me));const f=c.returnDetails!==void 0?c.returnDetails:this.options.returnDetails,d=c.keySeparator!==void 0?c.keySeparator:this.options.keySeparator,{key:m,namespaces:h}=this.extractFromKey(i[i.length-1],c),p=h[h.length-1];let v=c.nsSeparator!==void 0?c.nsSeparator:this.options.nsSeparator;v===void 0&&(v=":");const A=c.lng||this.language,_=c.appendNamespaceToCIMode||this.options.appendNamespaceToCIMode;if(A?.toLowerCase()==="cimode")return _?f?{res:`${p}${v}${m}`,usedKey:m,exactUsedKey:m,usedLng:A,usedNS:p,usedParams:this.getUsedParamsDetails(c)}:`${p}${v}${m}`:f?{res:m,usedKey:m,exactUsedKey:m,usedLng:A,usedNS:p,usedParams:this.getUsedParamsDetails(c)}:m;const b=this.resolve(i,c);let E=b?.res;const S=b?.usedKey||m,q=b?.exactUsedKey||m,x=["[object Number]","[object Function]","[object RegExp]"],w=c.joinArrays!==void 0?c.joinArrays:this.options.joinArrays,J=!this.i18nFormat||this.i18nFormat.handleAsObject,M=c.count!==void 0&&!Ce(c.count),L=tr.hasDefaultValue(c),Z=M?this.pluralResolver.getSuffix(A,c.count,c):"",B=c.ordinal&&M?this.pluralResolver.getSuffix(A,c.count,{ordinal:!1}):"",te=M&&!c.ordinal&&vp(c.count),V=this.options.pluralSeparator,ce=c.defaultValue??(M?c[`defaultValue${c.ordinal?`${V}ordinal${V}`:V}other`]:void 0),Ae=c[`defaultValue${Z}`]??c[`defaultValue${B}`]??ce,D=(te?c[`defaultValue${V}zero`]:void 0)??Ae;let $=E;J&&!E&&L&&($=D);const j=Fl($),le=Object.prototype.toString.apply($),F=J&&$&&j&&!x.includes(le)&&!(Ce(w)&&Array.isArray($)),G=F&&!c.returnObjects&&!this.options.returnObjects;if(G&&this.options.returnedObjectHandler){const me=this.options.returnedObjectHandler(S,$,{...c,ns:h});return f?(b.res=me,b.usedParams=this.getUsedParamsDetails(c),b):me}if(G&&this.logger.warn("accessing an object - but returnObjects options is not enabled!"),F&&!G){if(d){const me=Array.isArray($),se=me?[]:{},ye=me?q:S;for(const C in $)if(Object.prototype.hasOwnProperty.call($,C)){const R=`${ye}${d}${C}`;L&&!E?se[C]=this.translate(R,{...c,defaultValue:Fl(D)?D[C]:void 0,joinArrays:!1,ns:h}):se[C]=this.translate(R,{...c,joinArrays:!1,ns:h}),se[C]===R&&(se[C]=$[C])}E=se}}else if(J&&Ce(w)&&Array.isArray(E))E=E.join(w),E&&(E=this.extendTranslation(E,i,c,b,u));else{let me=!1,se=!1;G&&(E=void 0),!this.isValidLookup(E)&&L&&!(G&&Fl(D))&&(me=!0,E=D),!this.isValidLookup(E)&&!(me&&E==="")&&(se=!0,E=m);const C=(c.missingKeyNoValueFallbackToKey||this.options.missingKeyNoValueFallbackToKey)&&se?void 0:E,R=L&&D!==E&&this.options.updateMissing;if(!G&&(se||me||R)){if(this.logger.log(R?"updateKey":"missingKey",A,p,M&&!R?`${m}${this.pluralResolver.getSuffix(A,c.count,c)}`:m,R?D:E),d&&this.logger.debug){const be=this.resolve(m,{...c,keySeparator:!1});be&&be.res&&this.logger.warn("Seems the loaded translations were in flat JSON format instead of nested. Either set keySeparator: false on init or make sure your translations are published in nested format.")}let ae=[];const ne=this.languageUtils.getFallbackCodes(this.options.fallbackLng,c.lng||this.language);if(this.options.saveMissingTo==="fallback"&&ne&&ne[0])for(let be=0;be<ne.length;be++)ae.push(ne[be]);else this.options.saveMissingTo==="all"?ae=this.languageUtils.toResolveHierarchy(c.lng||this.language):ae.push(c.lng||this.language);const re=(be,Ee,xe)=>{const Se=L&&xe!==E?xe:C;this.options.missingKeyHandler?this.options.missingKeyHandler(be,p,Ee,Se,R,c):this.backendConnector?.saveMissing&&this.backendConnector.saveMissing(be,p,Ee,Se,R,c,void 0,this.utils?.hasLoadedNamespace),this.emit("missingKey",be,p,Ee,E)};this.options.saveMissing&&(this.options.saveMissingPlurals&&M?ae.forEach(be=>{const Ee=this.pluralResolver.getSuffixes(be,c),xe=c[`defaultValue${V}zero`];te&&xe!==void 0&&xe!==null&&!Ee.includes(`${V}zero`)&&Ee.push(`${V}zero`),Ee.forEach(Se=>{re([be],m+Se,c[`defaultValue${Se}`]??(Se===Z?Ae:ce)??D)})}):re(ae,m,D))}E=this.extendTranslation(E,i,c,b,u),se&&E===m&&this.options.appendNamespaceToMissingKey&&(E=`${p}${v}${m}`),(se||me)&&this.options.parseMissingKeyHandler&&(E=this.options.parseMissingKeyHandler(this.options.appendNamespaceToMissingKey?`${p}${v}${m}`:m,me?E:void 0,c))}return f?(b.res=E,b.usedParams=this.getUsedParamsDetails(c),b):E}extendTranslation(i,s,u,c,f){if(this.i18nFormat?.parse)i=this.i18nFormat.parse(i,{...this.options.interpolation.defaultVariables,...u},u.lng||this.language||c.usedLng,c.usedNS,c.usedKey,{resolved:c});else if(!u.skipInterpolation){u.interpolation&&this.interpolator.init({...u,interpolation:{...this.options.interpolation,...u.interpolation}});const h=Ce(i)&&(u?.interpolation?.skipOnVariables!==void 0?u.interpolation.skipOnVariables:this.options.interpolation.skipOnVariables);let p;if(h){const A=i.includes(this.interpolator.nestingPrefixText)?i.match(this.interpolator.nestingRegexp):null;p=A&&A.length}let v=u.replace&&!Ce(u.replace)?u.replace:u;if(this.options.interpolation.defaultVariables&&(v={...this.options.interpolation.defaultVariables,...v}),i=this.interpolator.interpolate(i,v,u.lng||this.language||c.usedLng,u),h){const A=i.includes(this.interpolator.nestingPrefixText)?i.match(this.interpolator.nestingRegexp):null,_=A&&A.length;p<_&&(u.nest=!1)}!u.lng&&c&&c.res&&(u.lng=this.language||c.usedLng),u.nest!==!1&&(i=this.interpolator.nest(i,(...A)=>f?.[0]===A[0]&&!u.context?(this.logger.warn(`It seems you are nesting recursively key: ${A[0]} in key: ${s[0]}`),null):this.translate(...A,s),u)),u.interpolation&&this.interpolator.reset()}const d=u.postProcess||this.options.postProcess,m=Ce(d)?[d]:d;if(i!=null&&m?.length&&u.applyPostProcessor!==!1){const h=this.options?.postProcessPassResolved?{i18nResolved:{...c,usedParams:this.getUsedParamsDetails(u)},...u}:u;m.forEach(p=>{const v=this.postProcessors?.[p];if(!v){this.logger.once(`postProcess:${p}`,"warn",`postProcess: '${p}' is not registered on this i18next instance; call use() with it on this instance`);return}i=v.process(i,s,h,this)??i})}return i}resolve(i,s={}){let u,c,f,d,m;return Ce(i)&&(i=[i]),Array.isArray(i)&&(i=i.map(h=>typeof h=="function"?Ja(h,{...this.options,...s}):h)),i.forEach(h=>{if(this.isValidLookup(u))return;const p=this.extractFromKey(h,s),v=p.key;c=v;let A=p.namespaces;this.options.fallbackNS&&(A=A.concat(this.options.fallbackNS));const _=s.count!==void 0&&!Ce(s.count),b=_&&!s.ordinal&&vp(s.count),E=s.context!==void 0&&(Ce(s.context)||typeof s.context=="number")&&s.context!=="",S=s.lngs?s.lngs:this.languageUtils.toResolveHierarchy(s.lng||this.language,s.fallbackLng);A.forEach(q=>{this.isValidLookup(u)||(m=q,!this.checkedLoadedFor[`${S[0]}-${q}`]&&this.utils?.hasLoadedNamespace&&!this.utils?.hasLoadedNamespace(m)&&(this.checkedLoadedFor[`${S[0]}-${q}`]=!0,this.logger.warn(`key "${c}" for languages "${S.join(", ")}" won't get resolved as namespace "${m}" was not yet loaded`,"This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!")),S.forEach(x=>{if(this.isValidLookup(u))return;d=x;const w=[v];if(this.i18nFormat?.addLookupKeys)this.i18nFormat.addLookupKeys(w,v,x,q,s);else{let M;_&&(M=this.pluralResolver.getSuffix(x,s.count,s));const L=`${this.options.pluralSeparator}zero`,Z=`${this.options.pluralSeparator}ordinal${this.options.pluralSeparator}`;if(_&&(s.ordinal&&M.startsWith(Z)&&w.push(v+M.replace(Z,this.options.pluralSeparator)),w.push(v+M),b&&w.push(v+L)),E){const B=`${v}${this.options.contextSeparator||"_"}${s.context}`;w.push(B),_&&(s.ordinal&&M.startsWith(Z)&&w.push(B+M.replace(Z,this.options.pluralSeparator)),w.push(B+M),b&&w.push(B+L))}if(_){const B=`${s.ordinal?Z:this.options.pluralSeparator}other`;M!==B&&(E&&w.unshift(`${v}${this.options.contextSeparator||"_"}${s.context}${B}`),w.unshift(v+B))}}let J;for(;J=w.pop();)this.isValidLookup(u)||(f=J,u=this.getResource(x,q,J,s))}))})}),{res:u,usedKey:c,exactUsedKey:f,usedLng:d,usedNS:m}}isValidLookup(i){return i!==void 0&&!(!this.options.returnNull&&i===null)&&!(!this.options.returnEmptyString&&i==="")}getResource(i,s,u,c={}){return this.i18nFormat?.getResource?this.i18nFormat.getResource(i,s,u,c):this.resourceStore.getResource(i,s,u,c)}getUsedParamsDetails(i={}){const s=["defaultValue","ordinal","context","replace","lng","lngs","fallbackLng","ns","keySeparator","nsSeparator","returnObjects","returnDetails","joinArrays","postProcess","interpolation"],u=i.replace&&!Ce(i.replace);let c=u?i.replace:i;if(u&&typeof i.count<"u"&&(c={...c,count:i.count}),this.options.interpolation.defaultVariables&&(c={...this.options.interpolation.defaultVariables,...c}),!u){c={...c};for(const f of s)delete c[f]}return c}static hasDefaultValue(i){const s="defaultValue";for(const u in i)if(Object.prototype.hasOwnProperty.call(i,u)&&u.startsWith(s)&&i[u]!==void 0)return!0;return!1}}class Ap{constructor(i,s=Oa){this.options=i,this.supportedLngs=this.options.supportedLngs||!1,this.logger=s.create("languageUtils"),this.resolveHierarchyCache={},this.formattedCodes=new Map}clearCache(){this.resolveHierarchyCache={},this.formattedCodes.clear()}getScriptPartFromCode(i){if(i=bs(i),!i||!i.includes("-"))return null;const s=i.split("-");return s.length===2||(s.pop(),s[s.length-1].toLowerCase()==="x")?null:this.formatLanguageCode(s.join("-"))}getLanguagePartFromCode(i){if(i=bs(i),!i)return i;if(!i.includes("-"))return this.formatLanguageCode(i);const s=i.split("-");return this.formatLanguageCode(s[0])}formatLanguageCode(i){if(!Ce(i))return i;let s=this.formattedCodes.get(i);return s!==void 0||(s=this.formatUncached(i),this.formattedCodes.size>=1e3&&this.formattedCodes.clear(),this.formattedCodes.set(i,s)),s}formatUncached(i){const s=i.includes("-");if(s||this.options.cleanCode!==!1){let u;try{u=Intl.getCanonicalLocales(i)[0]}catch{}if(u&&(s||u.toLowerCase()===i.toLowerCase()))return this.options.lowerCaseLng?u.toLowerCase():u;if(u)return i.toLowerCase()}return this.options.lowerCaseLng||this.options.cleanCode&&!s?i.toLowerCase():i}isSupportedCode(i){if((this.options.load==="languageOnly"||this.options.nonExplicitSupportedLngs)&&(i=this.getLanguagePartFromCode(i)),!this.supportedLngs||!this.supportedLngs.length)return!0;if(!Array.isArray(this.supportedLngs))return this.supportedLngs.includes(i);const s=this.formatLanguageCode(i);return this.supportedLngs.some(u=>this.formatLanguageCode(u)===s)}getBestMatchFromCodes(i){if(!i)return null;let s;return i.forEach(u=>{if(s)return;const c=this.formatLanguageCode(u);(!this.options.supportedLngs||this.isSupportedCode(c))&&(s=c)}),!s&&this.options.supportedLngs&&i.forEach(u=>{if(s)return;const c=this.getScriptPartFromCode(u);if(this.isSupportedCode(c))return s=c;const f=this.getLanguagePartFromCode(u);if(this.isSupportedCode(f))return s=f;s=this.options.supportedLngs.map(d=>this.formatLanguageCode(d)).find(d=>d===f?!0:!d.includes("-")&&!f.includes("-")?!1:!!(d.includes("-")&&!f.includes("-")&&d.slice(0,d.indexOf("-"))===f))}),s||(s=this.getFallbackCodes(this.options.fallbackLng)[0]),s}getFallbackCodes(i,s){if(!i)return[];if(typeof i=="function"&&(i=i(s)),Ce(i)&&(i=[i]),Array.isArray(i))return i;const u=f=>Object.prototype.hasOwnProperty.call(i,f)?i[f]:void 0;if(!s)return u("default")||[];let c=u(s);return c||(c=u(this.getScriptPartFromCode(s))),c||(c=u(this.formatLanguageCode(s))),c||(c=u(this.getLanguagePartFromCode(s))),c||(c=u("default")),c||[]}toResolveHierarchy(i,s){const u=this.options.fallbackLng,c=Array.isArray(u)?u.join("|"):u;c!==this._cachedFallbackLng&&(this.resolveHierarchyCache={},this._cachedFallbackLng=c);const f=s===void 0||s===!1||Ce(s),d=s===void 0&&typeof this.options.fallbackLng=="function",m=Ce(i)&&f&&!d;let h=null;if(m){let _;s===void 0?_="undefined":s===!1?_="boolean:false":_=`string:${s}`,h=`${i.length}:${i}|${_}`}if(h!==null){const _=this.resolveHierarchyCache[h];if(_!==void 0)return _.slice()}const p=this.getFallbackCodes((s===!1?[]:s)||this.options.fallbackLng||[],i),v=[],A=_=>{_&&(this.isSupportedCode(_)?v.push(_):this.logger.warn(`rejecting language code not found in supportedLngs: ${_}`))};return Ce(i)&&(i.includes("-")||i.includes("_"))?(this.options.load!=="languageOnly"&&A(this.formatLanguageCode(i)),this.options.load!=="languageOnly"&&this.options.load!=="currentOnly"&&A(this.getScriptPartFromCode(i)),this.options.load!=="currentOnly"&&A(this.getLanguagePartFromCode(i))):Ce(i)&&A(this.formatLanguageCode(i)),p.forEach(_=>{const b=this.formatLanguageCode(_);v.includes(b)||A(b)}),h!==null?(Object.keys(this.resolveHierarchyCache).length>=1e3&&(this.resolveHierarchyCache={}),this.resolveHierarchyCache[h]=v,v.slice()):v}}const yp={zero:0,one:1,two:2,few:3,many:4,other:5},bp={select:r=>r===1?"one":"other",resolvedOptions:()=>({pluralCategories:["one","other"]})};class yy{constructor(i,s={},u=Oa){this.languageUtils=i,this.options=s,this.logger=u.create("pluralResolver"),this.pluralRulesCache={}}clearCache(){this.pluralRulesCache={}}getRule(i,s={}){const u=bs(i==="dev"?"en":i),c=s.ordinal?"ordinal":"cardinal",f=JSON.stringify({cleanedCode:u,type:c});if(f in this.pluralRulesCache)return this.pluralRulesCache[f];let d;try{d=new Intl.PluralRules(u,{type:c})}catch{if(typeof Intl>"u")return this.logger.error("No Intl support, please use an Intl polyfill!"),bp;if(!i.match(/-|_/))return bp;const h=this.languageUtils.getLanguagePartFromCode(i);d=this.getRule(h,s)}return Object.keys(this.pluralRulesCache).length>=1e3&&(this.pluralRulesCache={}),this.pluralRulesCache[f]=d,d}needsPlural(i,s={}){let u=this.getRule(i,s);return u||(u=this.getRule("dev",s)),u?.resolvedOptions().pluralCategories.length>1}getPluralFormsOfKey(i,s,u={}){return this.getSuffixes(i,u).map(c=>`${s}${c}`)}getSuffixes(i,s={}){let u=this.getRule(i,s);return u||(u=this.getRule("dev",s)),u?u.resolvedOptions().pluralCategories.sort((c,f)=>yp[c]-yp[f]).map(c=>`${this.options.prepend}${s.ordinal?`ordinal${this.options.prepend}`:""}${c}`):[]}getSuffix(i,s,u={}){const c=this.getRule(i,u);if(c){const f=typeof s=="bigint"?Number(s):s;return`${this.options.prepend}${u.ordinal?`ordinal${this.options.prepend}`:""}${c.select(f)}`}return this.logger.warn(`no plural rule found for: ${i}`),this.getSuffix("dev",s,u)}}const _p=(r,i,s,u=".",c=!0)=>{let f=cy(r,i,s);return f==null&&c&&Ce(s)&&(f=Do(r,s,u),f===void 0&&(f=Do(i,s,u))),f},jp=r=>yi(r).replace(/["'\\&<>\u0000-\u001f]/g,i=>`\\u${i.charCodeAt(0).toString(16).padStart(4,"0")}`);class Sp{constructor(i={},s=Oa){this.logger=s.create("interpolator"),this.options=i,this.format=i?.interpolation?.format||(u=>u),this.init(i)}init(i={}){i.interpolation||(i.interpolation={escapeValue:!0});const{escape:s,escapeValue:u,useRawValueToEscape:c,prefix:f,suffix:d,formatSeparator:m,unescapeSuffix:h,unescapePrefix:p,nestingPrefix:v,nestingSuffix:A,nestingOptionsSeparator:_,maxReplaces:b,alwaysFormat:E}=i.interpolation;this.escape=s!==void 0?s:dy,this.escapeValue=u!==void 0?u:!0,this.useRawValueToEscape=c!==void 0?c:!1,this.prefix=f?ra(f):"{{",this.suffix=d?ra(d):"}}",this.formatSeparator=m||",",this.unescapePrefix=h?"":p?ra(p):"-",this.unescapeSuffix=this.unescapePrefix?"":h?ra(h):"",this.prefixText=f||"{{",this.nestingPrefixText=v||"$t(",this.nestingPrefix=ra(v||"$t("),this.nestingSuffix=ra(A||")"),this.nestingOptionsSeparator=_||",",this.maxReplaces=b||1e3,this.alwaysFormat=E!==void 0?E:!1,this.resetRegExp()}reset(){this.options&&this.init(this.options)}resetRegExp(){const i=(s,u)=>s?.source===u?(s.lastIndex=0,s):new RegExp(u,"g");this.regexp=i(this.regexp,`${this.prefix}(.+?)${this.suffix}`),this.regexpUnescape=i(this.regexpUnescape,`${this.prefix}${this.unescapePrefix}(.+?)${this.unescapeSuffix}${this.suffix}`),this.nestingRegexp=i(this.nestingRegexp,`${this.nestingPrefix}((?:[^()"']|"[^"]*"|'[^']*'|\\((?:[^()"']|"[^"]*"|'[^']*')*\\))*?)${this.nestingSuffix}`)}interpolate(i,s,u,c,f){let d,m,h;const p=i,v=this.options&&this.options.interpolation&&this.options.interpolation.defaultVariables||{},A=x=>{if(!x.includes(this.formatSeparator)){const L=_p(s,v,x,this.options.keySeparator,this.options.ignoreJSONStructure);return this.alwaysFormat?this.format(L,void 0,u,{...c,...s,interpolationkey:x}):L}const w=x.split(this.formatSeparator),J=w.shift().trim(),M=w.join(this.formatSeparator).trim();return this.format(_p(s,v,J,this.options.keySeparator,this.options.ignoreJSONStructure),M,u,{...c,...s,interpolationkey:J})};this.resetRegExp(),typeof i=="string"&&/\$t\([^)]*\{[^}]*\{\{-/.test(i)&&this.logger.warn("nesting options string contains a variable inserted unescaped with {{- }}: if its value is attacker-controlled it can inject additional nesting options (e.g. redirect lng/ns). Use {{var}} there, which is escaped for the options, or sanitise untrusted input before passing it to t().");const _=c?.missingInterpolationHandler||this.options.missingInterpolationHandler,b=c?.interpolation?.skipOnVariables!==void 0?c.interpolation.skipOnVariables:this.options.interpolation.skipOnVariables;if(Ce(i)&&!i.includes(this.prefixText))return i;if(!f&&(f=x=>this.escapeValue?this.escape(x):x,Ce(i)&&i.includes(this.nestingPrefixText))){const x=new RegExp(this.nestingRegexp),w=new RegExp(`${ra(this.nestingOptionsSeparator)}[ ]*{`);let J="",M=0,L;for(;L=x.exec(i);){const Z=L.index+this.nestingPrefixText.length,B=w.exec(L[1]),te=B?Z+B.index+B[0].length-1:-1,V=Z+L[1].lastIndexOf("}")+1;te!==-1&&V>te&&!i.startsWith(this.prefixText,te)&&(J+=this.interpolate(i.slice(M,te),s,u,c,f)+i.slice(te,V),M=V)}if(M)return J+this.interpolate(i.slice(M),s,u,c,f)}const E=[{regex:this.regexpUnescape,safeValue:x=>x},{regex:this.regexp,safeValue:f}],S=[];let q=0;return E.forEach(x=>{for(h=0;d=x.regex.exec(i);){const w=d.index-q,J=S.find(([Z,B])=>w>=Z&&w<B);if(J){x.regex.lastIndex=J[1]+q;continue}const M=d[1].trim();if(m=A(M),m===void 0)if(typeof _=="function"){const Z=_(i,d,c);m=Ce(Z)?Z:""}else if(c&&Object.prototype.hasOwnProperty.call(c,M.split(this.formatSeparator)[0].trim()))m="";else if(b){this.logger.debug&&this.logger.once(`${p}\0${d[0]}`,"warn",`missed to pass in variable ${M} for interpolating ${p}`),m=d[0];continue}else this.logger.warn(`missed to pass in variable ${M} for interpolating ${i}`),m="";else!Ce(m)&&!this.useRawValueToEscape&&(m=yi(m));const L=yi(x.safeValue(m));if(i=i.slice(0,d.index)+L+i.slice(d.index+d[0].length),b?(x.regex===this.regexpUnescape?S.push([d.index,d.index+L.length]):q+=L.length-d[0].length,x.regex.lastIndex+=L.length,x.regex.lastIndex-=d[0].length):x.regex.lastIndex=0,h++,h>=this.maxReplaces)break}}),i}nest(i,s,u={}){let c,f,d;const m=(A,_)=>{const b=this.nestingOptionsSeparator;if(!A.includes(b))return A;const E=A.split(new RegExp(`${ra(b)}[ ]*{`)),S=`{${E[1]}`;A=E[0];let q;const x=w=>{q=this.interpolate(S,_,u.lng,u,w);const J=q.match(/'/g),M=q.match(/"/g);return((J?.length??0)%2===0&&!M||(M?.length??0)%2!==0)&&(q=q.replace(/'/g,'"')),JSON.parse(q)};try{const w=x(jp),J=this.escapeValue?Object.keys(w).filter(M=>M.startsWith("defaultValue")||M==="joinArrays"):[];if(J.length){const M=x(L=>jp(this.escape(L)));J.forEach(L=>{w[L]=M[L]})}d=_?{..._,...w}:w}catch(w){return this.logger.warn(`failed parsing options string in nesting for key ${A}`,w),`${A}${b}${q}`}return d.defaultValue&&d.defaultValue.includes(this.prefix)&&delete d.defaultValue,A};if(Ce(i)&&!i.includes(this.nestingPrefixText))return i;const h=new RegExp(this.nestingRegexp);let p="",v=0;for(;c=h.exec(i);){let A=[];d={...u},d=d.replace&&!Ce(d.replace)?d.replace:d,d.applyPostProcessor=!1,delete d.defaultValue;const _=/{.*}/s.test(c[1])?c[1].lastIndexOf("}")+1:c[1].indexOf(this.formatSeparator);if(_!==-1&&(A=c[1].slice(_).split(this.formatSeparator).map(b=>b.trim()).filter(Boolean),c[1]=c[1].slice(0,_)),f=s(m.call(this,c[1].trim(),d),d),f&&c[0]===i&&!Ce(f))return f;Ce(f)||(f=yi(f)),f||(this.logger.warn(`missed to resolve ${c[1]} for nesting ${i}`),f=""),A.length&&(f=A.reduce((b,E)=>this.format(b,E,u.lng,{...u,interpolationkey:c[1].trim()}),f.trim())),p+=i.slice(v,c.index)+yi(f),v=h.lastIndex,this.regexp.lastIndex=0}return v?p+i.slice(v):i}}const by=r=>{let i=r.toLowerCase().trim();const s={};if(r.includes("(")){const u=r.split("(");i=u[0].toLowerCase().trim();const c=u[1].slice(0,-1);i==="currency"&&!c.includes(":")?s.currency||(s.currency=c.trim()):i==="relativetime"&&!c.includes(":")?s.range||(s.range=c.trim()):c.split(";").forEach(d=>{if(d){const[m,...h]=d.split(":"),p=h.join(":").trim().replace(/^'+|'+$/g,""),v=m.trim();s[v]||(s[v]=p),p==="false"&&(s[v]=!1),p==="true"&&(s[v]=!0),!isNaN(p)&&p.trim()!==""&&(s[v]=parseFloat(p))}})}return{formatName:i,formatOptions:s}},_y=1e3,xp=r=>{const i=new Map;return(s,u,c)=>{let f=c;c&&c.interpolationkey&&c.formatParams&&c.formatParams[c.interpolationkey]&&c[c.interpolationkey]&&(f={...f,[c.interpolationkey]:void 0});let d;try{d=u+JSON.stringify(f)}catch{return r(bs(u),c)(s)}let m=i.get(d);return m||(m=r(bs(u),c),i.size>=_y&&i.delete(i.keys().next().value),i.set(d,m)),m(s)}},jy=r=>(i,s,u)=>r(bs(s),u)(i);class Sy{constructor(i={}){this.logger=Oa.create("formatter"),this.options=i,this.init(i)}init(i,s={interpolation:{}}){i?.logger?.create&&(this.logger=i.logger.create("formatter")),this.formatSeparator=s.interpolation.formatSeparator||",";const u=s.cacheInBuiltFormats?xp:jy;this.formats={number:u((c,f)=>{const d=new Intl.NumberFormat(c,{...f});return m=>d.format(m)}),currency:u((c,f)=>{const d=new Intl.NumberFormat(c,{...f,style:"currency"});return m=>d.format(m)}),datetime:u((c,f)=>{const d=new Intl.DateTimeFormat(c,{...f});return m=>d.format(m)}),relativetime:u((c,f)=>{const d=new Intl.RelativeTimeFormat(c,{...f});return m=>d.format(m,f.range||"day")}),list:u((c,f)=>{const d=new Intl.ListFormat(c,{...f});return m=>d.format(m)})}}add(i,s){this.formats[i.toLowerCase().trim()]=s}addCached(i,s){this.formats[i.toLowerCase().trim()]=xp(s)}format(i,s,u,c={}){if(!s||i==null)return i;const f=s.split(this.formatSeparator),d=[];for(let h=0;h<f.length;h++){let p=f[h];for(;p.indexOf("(")>-1&&!p.includes(")")&&h+1<f.length;)p=`${p}${this.formatSeparator}${f[++h]}`;d.push(p)}return d.reduce((h,p)=>{const{formatName:v,formatOptions:A}=by(p);if(this.formats[v]){let _=h;try{const b=c?.formatParams?.[c.interpolationkey]||{},E=b.locale||b.lng||c.locale||c.lng||u;_=this.formats[v](h,E,{...A,...c,...b})}catch(b){this.logger.warn(b)}return _}else this.logger.warn(`there was no format function for ${v}`);return h},i)}}const xy=1e3,Ey=(r,i)=>{r.pending[i]!==void 0&&(delete r.pending[i],r.pendingCount--)};class Ty extends ir{constructor(i,s,u,c={}){super(),this.backend=i,this.store=s,this.services=u,this.languageUtils=u.languageUtils,this.options=c,this.logger=(u.logger||Oa).create("backendConnector"),this.waitingReads=[],this.maxParallelReads=c.maxParallelReads||10,this.readingCalls=0,this.maxRetries=c.maxRetries>=0?c.maxRetries:5,this.retryTimeout=c.retryTimeout>=1?c.retryTimeout:350,this.state={},this.failed=new Set,this.queue=[],this.backend?.init?.(u,c.backend,c),this.callbackApi=Lo(this.backend),this.backend&&this.callbackApi===void 0&&(this.backend.read||this.backend.create)&&this.logger.deprecate("backend: set callbackApi to declare the calling convention (true: read(language, namespace, callback) and create(languages, namespace, key, fallbackValue, callback, options); false: both return a promise or a value); guessing it from the number of parameters is deprecated")}queueLoad(i,s,u,c){const f={},d={},m={},h={};return i.forEach(p=>{let v=!0;s.forEach(A=>{const _=`${p}|${A}`;!u.reload&&this.store.hasResourceBundle(p,A)?this.state[_]=2:!u.reload&&this.state[_]<0||(this.state[_]===1?d[_]===void 0&&(d[_]=!0):(this.state[_]=1,v=!1,d[_]===void 0&&(d[_]=!0),f[_]===void 0&&(f[_]=!0),h[A]===void 0&&(h[A]=!0)))}),v||(m[p]=!0)}),(Object.keys(f).length||Object.keys(d).length)&&this.queue.push({pending:d,pendingCount:Object.keys(d).length,loaded:{},errors:[],callback:c}),{toLoad:Object.keys(f),pending:Object.keys(d),toLoadLanguages:Object.keys(m),toLoadNamespaces:Object.keys(h)}}loaded(i,s,u){const c=i.split("|"),f=c[0],d=c[1];if(s&&this.emit("failedLoading",f,d,s),!s&&u&&this.store.addResourceBundle(f,d,u,void 0,void 0,{skipCopy:!0}),this.state[i]=s?-1:2,s&&u&&(this.state[i]=0),this.failed.delete(i),s&&(this.failed.add(i),this.failed.size>xy)){const p=this.failed.values().next().value;this.failed.delete(p),this.state[p]<1&&delete this.state[p]}const m={},h=[];if(this.queue.forEach(p=>{if(oy(p.loaded,[f],d),Ey(p,i),s&&p.errors.push(s),p.pendingCount===0&&!p.done){Object.keys(p.loaded).forEach(v=>{Object.prototype.hasOwnProperty.call(m,v)||(m[v]={});const A=p.loaded[v];A.length&&A.forEach(_=>{m[v][_]===void 0&&(m[v][_]=!0)})}),p.done=!0;try{p.errors.length?p.callback(p.errors):p.callback()}catch(v){h.push(v)}}}),this.queue=this.queue.filter(p=>!p.done),this.emit("loaded",m),h.length)throw h[0]}read(i,s,u,c=0,f=this.retryTimeout,d){if(!i.length)return d(null,{});if(this.readingCalls>=this.maxParallelReads){this.waitingReads.push({lng:i,ns:s,fcName:u,tried:c,wait:f,callback:d});return}this.readingCalls++;const m=(p,v)=>{if(this.readingCalls--,this.waitingReads.length>0){const A=this.waitingReads.shift();this.read(A.lng,A.ns,A.fcName,A.tried,A.wait,A.callback)}if(p&&v&&c<this.maxRetries){setTimeout(()=>{this.read(i,s,u,c+1,f*2,d)},f);return}d(p,v)},h=this.backend[u].bind(this.backend);if(this.callbackApi===!1||this.callbackApi===void 0&&h.length===2){let p;try{p=h(i,s)}catch(v){m(v);return}p&&typeof p.then=="function"?p.then(v=>m(null,v),m):m(null,p);return}return h(i,s,m)}prepareLoading(i,s,u={},c){if(!this.backend)return this.logger.warn("No backend was added via i18next.use. Will not load resources."),c&&c();Ce(i)&&(i=this.languageUtils.toResolveHierarchy(i)),Ce(s)&&(s=[s]);const f=this.queueLoad(i,s,u,c);if(!f.toLoad.length)return f.pending.length||c(),null;f.toLoad.forEach(d=>{this.loadOne(d)})}load(i,s,u){this.prepareLoading(i,s,{},u)}reload(i,s,u){this.prepareLoading(i,s,{reload:!0},u)}loadOne(i,s=""){const u=i.split("|"),c=u[0],f=u[1];this.read(c,f,"read",void 0,void 0,(d,m)=>{d&&this.logger.warn(`${s}loading namespace ${f} for language ${c} failed`,d),!d&&m&&this.logger.log(`${s}loaded namespace ${f} for language ${c}`,m),this.loaded(i,d,m)})}saveMissing(i,s,u,c,f,d={},m=()=>{},h=this.newestCloneHasLoadedNamespace||this.services?.utils?.hasLoadedNamespace){if(h&&!h(s)){this.logger.warn(`did not save key "${u}" as the namespace "${s}" was not yet loaded`,"This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!");return}if(!(u==null||u==="")){if(this.backend?.create){const p={...d,isUpdate:f},v=this.backend.create.bind(this.backend);if(this.callbackApi===!1||this.callbackApi===void 0&&v.length<6)try{let A;this.callbackApi===!1||v.length===5?A=v(i,s,u,c,p):A=v(i,s,u,c),A&&typeof A.then=="function"?A.then(_=>m(null,_)).catch(m):m(null,A)}catch(A){m(A)}else v(i,s,u,c,m,p)}!i||!i[0]||this.store.addResource(i[0],s,u,c)}}}const ko=()=>({debug:!1,initAsync:!0,ns:["translation"],defaultNS:["translation"],fallbackLng:!1,fallbackNS:!1,supportedLngs:!1,nonExplicitSupportedLngs:!1,load:"all",preload:!1,keySeparator:".",nsSeparator:":",pluralSeparator:"_",contextSeparator:"_",enableSelector:!1,partialBundledLanguages:!1,saveMissing:!1,updateMissing:!1,saveMissingTo:"fallback",saveMissingPlurals:!0,missingKeyHandler:!1,missingInterpolationHandler:!1,postProcess:!1,postProcessPassResolved:!1,returnNull:!1,returnEmptyString:!1,returnObjects:!1,joinArrays:!1,returnedObjectHandler:!1,parseMissingKeyHandler:!1,appendNamespaceToMissingKey:!1,appendNamespaceToCIMode:!1,overloadTranslationOptionHandler:r=>{let i={};if(typeof r[1]=="object"&&(i=r[1]),Ce(r[1])&&(i.defaultValue=r[1]),Ce(r[2])&&(i.tDescription=r[2]),typeof r[2]=="object"||typeof r[3]=="object"){const s=r[3]||r[2];Object.keys(s).forEach(u=>{i[u]=s[u]})}return i},interpolation:{escapeValue:!0,prefix:"{{",suffix:"}}",formatSeparator:",",unescapePrefix:"-",nestingPrefix:"$t(",nestingSuffix:")",nestingOptionsSeparator:",",maxReplaces:1e3,skipOnVariables:!0},cacheInBuiltFormats:!0}),Ep=r=>(Ce(r.ns)&&(r.ns=[r.ns]),Ce(r.fallbackLng)&&(r.fallbackLng=[r.fallbackLng]),Ce(r.fallbackNS)&&(r.fallbackNS=[r.fallbackNS]),r.supportedLngs&&!r.supportedLngs.includes("cimode")&&(r.supportedLngs=r.supportedLngs.concat(["cimode"])),r),Yl=()=>{},Tp=r=>{const i=ko(),s={...i,...r};return s.interpolation={...i.interpolation,...r.interpolation},typeof s.overloadTranslationOptionHandler!="function"&&(s.overloadTranslationOptionHandler=i.overloadTranslationOptionHandler),s},qp=r=>{const i=[].concat(r.supportedLngs||[],r.preload||[]);i.push(...Object.keys(r.resources||{}));const s=r.fallbackLng;return Ce(s)||Array.isArray(s)?i.push(...[].concat(s)):s&&typeof s=="object"&&Object.keys(s).forEach(u=>{u!=="default"&&i.push(u),i.push(...[].concat(s[u]))}),i},Jo=(r,i)=>!Ce(i)||ly(i)||r.configuredLngs?.has(i)?!1:(r.logger.once(`lng:${i}`,"warn",`refused the language code '${i.slice(0,64)}' from lng, changeLanguage(), the language detector or loadLanguages(): it is not configured and has other characters than letters, digits, '-', '_', '@' and '.' (or '..', or more than 128). List it in supportedLngs to use it`),!0),qy=r=>{Object.getOwnPropertyNames(Object.getPrototypeOf(r)).forEach(s=>{typeof r[s]=="function"&&(r[s]=r[s].bind(r))})};class _i extends ir{constructor(i={},s){if(super(),this.userOptions=Ep(i),this.options=Tp(this.userOptions),this.services={postProcessors:Object.create(null)},this.logger=new Si(null,this.options),this.modules={external:[]},qy(this),s&&!this.isInitialized&&!i.isClone){if(!this.userOptions.initAsync)return this.init(i,s),this;setTimeout(()=>{this.init(i,s)},0)}}init(i={},s){this.isInitializing=!0,typeof i=="function"&&(s=i,i={}),i.defaultNS==null&&i.ns&&(Ce(i.ns)?i.defaultNS=i.ns:i.ns.includes("translation")||(i.defaultNS=i.ns[0])),Ep(i);const u={...this.userOptions,...i};this.options=Tp({...this.options,...i}),u.keySeparator!==void 0&&(this.options.userDefinedKeySeparator=u.keySeparator),u.nsSeparator!==void 0&&(this.options.userDefinedNsSeparator=u.nsSeparator),this.options.isClone||(this.configuredLngs=new Set([...this.configuredLngs||[],...qp(u)]));const c=p=>p?typeof p=="function"?new p:p:null;if(!this.options.isClone){this.logger.init(c(this.modules.logger),this.options);const{logger:p}=this;this.pendingWarnings?.forEach(b=>this.logger.warn(b)),this.pendingWarnings=void 0;let v;this.modules.formatter?v=this.modules.formatter:v=Sy;const A=new Ap(this.options,p);this.store=new gp(this.options.resources,this.options,p);const _=this.services;_.logger=p,_.resourceStore=this.store,_.languageUtils=A,_.pluralResolver=new yy(A,{prepend:this.options.pluralSeparator},p),v&&(_.formatter=c(v),_.formatter.init&&_.formatter.init(_,this.options),this.options.interpolation.format=_.formatter.format.bind(_.formatter)),_.interpolator=new Sp(this.options,p),_.utils={hasLoadedNamespace:this.hasLoadedNamespace.bind(this),reloadResources:this.reloadResources.bind(this)},_.backendConnector=new Ty(c(this.modules.backend),_.resourceStore,_,this.options),_.backendConnector.on("*",(b,...E)=>{this.emit(b,...E)}),this.modules.languageDetector&&(_.languageDetector=c(this.modules.languageDetector),_.languageDetector.init&&_.languageDetector.init(_,this.options.detection,this.options),_.languageDetector.async&&Lo(_.languageDetector)===void 0&&this.logger.deprecate("languageDetector: set callbackApi to declare how the async detect() answers (true: detect(callback); false: detect() returns a promise); guessing it from the number of parameters is deprecated")),this.modules.i18nFormat&&(_.i18nFormat=c(this.modules.i18nFormat),_.i18nFormat.init&&_.i18nFormat.init(this)),this.translator=new tr(this.services,this.options),this.translator.on("*",(b,...E)=>{this.emit(b,...E)}),this.modules.external.forEach(b=>{b.init&&b.init(this)})}if(this.format=this.options.interpolation.format,s||(s=Yl),this.options.fallbackLng&&!this.services.languageDetector&&!this.options.lng){const p=this.services.languageUtils.getFallbackCodes(this.options.fallbackLng);p.length>0&&p[0]!=="dev"&&(this.options.lng=p[0])}!this.services.languageDetector&&!this.options.lng&&this.logger.warn("init: no languageDetector is used and no lng is defined"),["getResource","hasResourceBundle","getResourceBundle","getDataByLanguage"].forEach(p=>{this[p]=(...v)=>this.store[p](...v)}),["addResource","addResources","addResourceBundle","removeResourceBundle"].forEach(p=>{this[p]=(...v)=>(this.store[p](...v),this)});const m=Ai(),h=()=>{const p=(v,A)=>{this.isInitializing=!1,this.isInitialized&&!this.initializedStoreOnce&&this.logger.warn("init: i18next is already initialized. You should call init just once!"),this.isInitialized=!0,this.options.isClone||this.logger.log("initialized",this.options),this.emit("initialized",this.options),m.resolve(A),s(v,A)};if((this.languages||this.isLanguageChangingTo)&&!this.isInitialized)return p(null,this.t.bind(this));this.changeLanguage(this.options.lng,p)};return this.options.resources||!this.options.initAsync?h():setTimeout(h,0),m}loadResources(i,s=Yl){let u=s;const c=Ce(i)?i:this.language;if(typeof i=="function"&&(u=i),!this.options.resources||this.options.partialBundledLanguages){if(c?.toLowerCase()==="cimode"&&(!this.options.preload||this.options.preload.length===0))return u();const f=[],d=m=>{if(!m||m==="cimode")return;this.services.languageUtils.toResolveHierarchy(m).forEach(p=>{p!=="cimode"&&(f.includes(p)||f.push(p))})};c?d(c):this.services.languageUtils.getFallbackCodes(this.options.fallbackLng).forEach(h=>d(h)),this.options.preload?.forEach?.(m=>d(m)),this.services.backendConnector.load(f,this.options.ns,m=>{!m&&!this.resolvedLanguage&&this.language&&this.setResolvedLanguage(this.language),u(m)})}else u(null)}reloadResources(i,s,u){const c=Ai();if(typeof i=="function"&&(u=i,i=void 0),typeof s=="function"&&(u=s,s=void 0),!i){const f=Object.keys(this.services.backendConnector.state).map(d=>d.split("|")[0]);i=[...new Set([...this.languages||[],...f])].filter(d=>d!=="cimode")}return s||(s=this.options.ns),u||(u=Yl),this.services.backendConnector.reload(i,s,f=>{c.resolve(),u(f)}),c}use(i){if(!i)throw new Error("You are passing an undefined module! Please check the object you are passing to i18next.use()");if(!i.type)throw new Error("You are passing a wrong module! Please check the object you are passing to i18next.use()");const s=u=>{if(this.modules[u]&&this.modules[u]!==i){const c=`use: this ${u} replaces the ${u} passed to an earlier use() call; only one ${u} is used per instance`;this.isInitializing||this.isInitialized?this.logger.warn(c):(this.pendingWarnings=this.pendingWarnings||[]).push(c)}this.modules[u]=i};return i.type==="backend"&&s("backend"),(i.type==="logger"||i.log&&i.warn&&i.error)&&(this.modules.logger=i),i.type==="languageDetector"&&s("languageDetector"),i.type==="i18nFormat"&&s("i18nFormat"),i.type==="postProcessor"&&(this.services.postProcessors[i.name]=i),i.type==="formatter"&&s("formatter"),i.type==="3rdParty"&&this.modules.external.push(i),this}hydrate(i,s){return this.options.isClone?this:this.services.resourceStore?(i&&!this.initializedStoreOnce&&(this.services.resourceStore.data=i,Object.values(i).forEach(u=>{Object.keys(u).forEach(c=>{this.options.ns.includes(c)||this.options.ns.push(c)})}),this.initializedStoreOnce=!0,this.isInitialized=!0),s&&!this.initializedLanguageOnce&&(this.changeLanguage(s),this.initializedLanguageOnce=!0),this):(this.logger.warn("hydrate: call init() first, the instance has no resource store yet"),this)}setResolvedLanguage(i){if(!(!i||!this.languages)&&!["cimode","dev"].includes(i)){for(let s=0;s<this.languages.length;s++){const u=this.languages[s];if(!["cimode","dev"].includes(u)&&this.store.hasLanguageSomeTranslations(u)){this.resolvedLanguage=u;break}}!this.resolvedLanguage&&!this.languages.includes(i)&&this.store.hasLanguageSomeTranslations(i)&&(this.resolvedLanguage=i,this.languages.unshift(i))}}changeLanguage(i,s){this.isLanguageChangingTo=i;const u=Ai();this.emit("languageChanging",i);const c=m=>{this.language=m,this.languages=this.services.languageUtils.toResolveHierarchy(m),this.resolvedLanguage=void 0,this.setResolvedLanguage(m)},f=(m,h)=>{h?this.isLanguageChangingTo===i&&(c(h),this.translator.changeLanguage(h),this.isLanguageChangingTo=void 0,this.emit("languageChanged",h),this.logger.log("languageChanged",h)):this.isLanguageChangingTo=void 0,u.resolve((...p)=>this.t(...p)),s&&s(m,(...p)=>this.t(...p))},d=m=>{!i&&!m&&this.services.languageDetector&&(m=[]);const{supportedLngs:h}=this.options;if(m&&!h){const A=[].concat(m).filter(_=>!Jo(this,_));A.length<[].concat(m).length&&(m=A)}const p=Ce(m)?m:m&&m[0];let v=this.store.hasLanguageSomeTranslations(p)?p:this.services.languageUtils.getBestMatchFromCodes(Ce(m)?[m]:m);h&&Jo(this,v)&&(v=this.services.languageUtils.getBestMatchFromCodes([])),v&&(this.language||c(v),this.translator.language||this.translator.changeLanguage(v),this.services.languageDetector?.cacheUserLanguage?.(v)),this.loadResources(v,A=>{f(A,v)})};if(!i&&this.services.languageDetector&&!this.services.languageDetector.async)d(this.services.languageDetector.detect());else if(!i&&this.services.languageDetector&&this.services.languageDetector.async){const m=Lo(this.services.languageDetector);m===!1||m===void 0&&this.services.languageDetector.detect.length===0?this.services.languageDetector.detect().then(d):this.services.languageDetector.detect(d)}else d(i);return u}getFixedT(i,s,u,c){const f=c?.scopeNs,d=(m,h,...p)=>{let v;typeof h!="object"?v=this.options.overloadTranslationOptionHandler([m,h].concat(p)):v={...h},v.lng=v.lng||d.lng,v.lngs=v.lngs||d.lngs;const A=v.ns!==void 0&&v.ns!==null;v.ns=v.ns||d.ns,v.keyPrefix!==""&&(v.keyPrefix=v.keyPrefix||u||d.keyPrefix);const _={...this.options,...v};Array.isArray(f)&&!A&&(_.ns=f),typeof v.keyPrefix=="function"&&(v.keyPrefix=Ja(v.keyPrefix,_));const b=this.options.keySeparator||".";let E;return v.keyPrefix&&Array.isArray(m)?E=m.map(S=>(typeof S=="function"&&(S=Ja(S,_)),`${v.keyPrefix}${b}${S}`)):(typeof m=="function"&&(m=Ja(m,_)),E=v.keyPrefix?`${v.keyPrefix}${b}${m}`:m),this.t(E,v)};return Ce(i)?d.lng=i:d.lngs=i,d.ns=s,d.keyPrefix=u,d}t(...i){return this.translator?this.translator.translate(...i):(this.logger.warn("t: called before init(); returning an empty string"),"")}exists(...i){return this.translator?.exists(...i)}setDefaultNamespace(i){this.options.defaultNS=i,this.translator?.options&&(this.translator.options.defaultNS=i)}hasLoadedNamespace(i,s={}){if(!this.isInitialized)return this.logger.warn("hasLoadedNamespace: i18next was not initialized",this.languages),!1;if(!this.languages||!this.languages.length)return this.logger.warn("hasLoadedNamespace: i18n.languages were undefined or empty",this.languages),!1;const u=s.lng||this.resolvedLanguage||this.languages[0],c=this.options?this.options.fallbackLng:!1,f=this.languages[this.languages.length-1];if(u.toLowerCase()==="cimode")return!0;const d=(p,v)=>{const A=this.services.backendConnector.state[`${p}|${v}`];return A===-1||A===0||A===2};if(s.precheck){const p=s.precheck(this,d);if(p!==void 0)return p}if(this.hasResourceBundle(u,i)||!this.services.backendConnector.backend||this.options.resources&&!this.options.partialBundledLanguages)return!0;const{languageUtils:m}=this.services,h=s.lng?m.isSupportedCode(u)&&m.toResolveHierarchy(u,!1)[0]:u;return!!((!h||d(h,i))&&(!c||d(f,i)))}loadNamespaces(i,s){const u=Ai();return!this.options.ns||!this.services.backendConnector?(s&&s(),Promise.resolve()):(Ce(i)&&(i=[i]),i.forEach(c=>{this.options.ns.includes(c)||this.options.ns.push(c)}),this.loadResources(c=>{u.resolve(),s&&s(c)}),u)}loadLanguages(i,s){const u=Ai();Ce(i)&&(i=[i]);const c=this.options.preload||[],f=i.filter(d=>!c.includes(d)&&!Jo(this,d)&&this.services.languageUtils.isSupportedCode(d));return f.length?(this.options.preload=c.concat(f),this.loadResources(d=>{u.resolve(),s&&s(d)}),u):(s&&s(),Promise.resolve())}dir(i){if(i||(i=this.resolvedLanguage||(this.languages?.length>0?this.languages[0]:this.language)),!i)return"ltr";try{const c=new Intl.Locale(i);if(c&&c.getTextInfo){const f=c.getTextInfo();if(f&&f.direction)return f.direction}}catch{}const s=["ar","shu","sqr","ssh","xaa","yhd","yud","aao","abh","abv","acm","acq","acw","acx","acy","adf","ads","aeb","aec","afb","ajp","apc","apd","arb","arq","ars","ary","arz","auz","avl","ayh","ayl","ayn","ayp","bbz","pga","he","iw","ps","pbt","pbu","pst","prp","prd","ug","ur","ydd","yds","yih","ji","yi","hbo","men","xmn","fa","jpr","peo","pes","prs","dv","sam","ckb"],u=this.services?.languageUtils||new Ap(ko());return i.toLowerCase().indexOf("-latn")>1?"ltr":s.includes(u.getLanguagePartFromCode(i)?.toLowerCase())||i.toLowerCase().indexOf("-arab")>1?"rtl":"ltr"}static createInstance(i={},s){const u=new _i(i,s);return u.createInstance=_i.createInstance,u}cloneInstance(i={},s=Yl){const u=i.forkResourceStore;u&&(i={...i},delete i.forkResourceStore);const c={...this.options,preload:!1,...i,isClone:!0},f=new _i(c);if(f.logger=i.debug!==void 0||i.prefix!==void 0?this.logger.clone(i):this.logger,["store","language"].forEach(m=>{f[m]=this[m]}),f.services={...this.services},f.services.postProcessors=Object.create(this.services.postProcessors),f.services.utils={...f.services.utils,hasLoadedNamespace:f.hasLoadedNamespace.bind(f),reloadResources:f.reloadResources.bind(f)},u){const m=p=>{const v=Array.isArray(p)?[...p]:{...p};return Object.keys(v).forEach(A=>{v[A]&&typeof v[A]=="object"&&(v[A]=m(v[A]))}),v},h=m(this.store.data);f.store=new gp(h,c,this.logger),f.services.resourceStore=f.store}if(i.interpolation){const h={...ko().interpolation,...this.options.interpolation,...i.interpolation},p={...c,interpolation:h};f.services.interpolator=new Sp(p,this.logger)}return f.configuredLngs=new Set([...this.configuredLngs||[],...qp(i)]),f.translator=new tr(f.services,c),f.translator.on("*",(m,...h)=>{f.emit(m,...h)}),f.init(c,s),f.translator.options=c,f.translator.backendConnector.newestCloneHasLoadedNamespace=f.hasLoadedNamespace.bind(f),f}toJSON(){return{options:this.options,store:this.store,language:this.language,languages:this.languages,resolvedLanguage:this.resolvedLanguage}}}const Et=_i.createInstance();Et.createInstance;Et.dir;Et.init;Et.loadResources;Et.reloadResources;Et.use;Et.changeLanguage;Et.getFixedT;Et.t;Et.exists;Et.setDefaultNamespace;Et.hasLoadedNamespace;Et.loadNamespaces;Et.loadLanguages;const Cy=(r,i,s,u)=>{const c=[s,{code:i,...u||{}}];if(r?.services?.logger?.forward)return r.services.logger.forward(c,"warn","react-i18next::",!0);_s(c[0])&&(c[0]=`react-i18next:: ${c[0]}`),r?.services?.logger?.warn?r.services.logger.warn(...c):console?.warn&&console.warn(...c)},Cp=new WeakMap,wy=new Set,Il=(r,i,s,u)=>{if(_s(s)){let c=wy;const f=r?.services?.logger||r;if(lh(f)&&(c=Cp.get(f),c||Cp.set(f,c=new Set)),c.has(s))return;c.add(s)}Cy(r,i,s,u)},Jy=()=>{try{return!1}catch{return!1}},ih=(r,i)=>()=>{r.isInitialized?i():r.once("initialized",()=>i())},No=(r,i,s)=>{r.loadNamespaces(i,ih(r,s))},wp=(r,i,s,u)=>{if(_s(s)&&(s=[s]),r.options.preload&&r.options.preload.indexOf(i)>-1)return No(r,s,u);s.forEach(c=>{r.options.ns.indexOf(c)<0&&r.options.ns.push(c)}),r.loadLanguages(i,ih(r,u))},Oy=(r,i,s={})=>!i.languages||!i.languages.length?(Il(i,"NO_LANGUAGES","i18n.languages were undefined or empty",{languages:i.languages}),!0):i.hasLoadedNamespace(r,{lng:s.lng,precheck:(u,c)=>{if(s.bindI18n&&s.bindI18n.indexOf("languageChanging")>-1&&u.services.backendConnector.backend&&u.isLanguageChangingTo&&!c(u.isLanguageChangingTo,r))return!1}}),_s=r=>typeof r=="string",lh=r=>typeof r=="object"&&r!==null,Ry=/&(?:amp|#38|lt|#60|gt|#62|apos|#39|quot|#34|nbsp|#160|copy|#169|reg|#174|hellip|#8230|#x2F|#47);/g,My={"&amp;":"&","&#38;":"&","&lt;":"<","&#60;":"<","&gt;":">","&#62;":">","&apos;":"'","&#39;":"'","&quot;":'"',"&#34;":'"',"&nbsp;":" ","&#160;":" ","&copy;":"©","&#169;":"©","&reg;":"®","&#174;":"®","&hellip;":"…","&#8230;":"…","&#x2F;":"/","&#47;":"/"},zy=r=>My[r],Ly=r=>r.replace(Ry,zy);let Dy={bindI18n:"languageChanged",bindI18nStore:"",transEmptyNodeValue:"",transSupportBasicHtmlNodes:!0,transWrapTextNodes:"",transKeepBasicHtmlNodesFor:["br","strong","i","p"],useSuspense:!0,unescape:Ly,transDefaultProps:void 0};const ky=()=>Dy;let rh;const Ny=r=>{rh=r},By=()=>rh,Uy={type:"3rdParty",init(r){Ny(r)}},Hy=X.createContext();class Gy{constructor(){this.usedNamespaces={}}addUsedNamespaces(i){i.forEach(s=>{this.usedNamespaces[s]||(this.usedNamespaces[s]=!0)})}getUsedNamespaces(){return Object.keys(this.usedNamespaces)}}const Fy=(r,i)=>{if(_s(i))return i;if(lh(i)&&_s(i.defaultValue))return i.defaultValue;if(typeof r=="function")return"";if(Array.isArray(r)){const s=r[r.length-1];return typeof s=="function"?"":s}return r},Yy=r=>`${r.language}|${r.resolvedLanguage}|${r.languages?.join(",")}`,Vy=r=>new Proxy(r,{get:(i,s)=>s==="__original"?i:Reflect.get(i,s)}),Qy={t:Fy,ready:!1},Py=()=>()=>{},Zy=(r,{bindI18n:i,bindI18nStore:s},u)=>(i&&r.on(i,u),s&&r.store.on(s,u),()=>{i&&r.off(i,u),s&&r.store.off(s,u)}),Jp=new WeakMap,Op=(r,i)=>{if(!i)return 0;let s=Jp.get(r);s||Jp.set(r,s=new Map);let u=0;return i.split(" ").forEach(c=>{s.has(c)||(s.set(c,0),r.on(c,()=>s.set(c,s.get(c)+1))),u+=s.get(c)}),u},Iy=(r,{bindI18n:i,bindI18nStore:s})=>Op(r,i)+Op(r.store,s),St=(r,i={})=>{const{i18n:s}=i,{i18n:u,defaultNS:c}=X.useContext(Hy)||{},f=s||u||By();f&&!f.reportNamespaces&&(f.reportNamespaces=new Gy),f||Il(f,"NO_I18NEXT_INSTANCE","useTranslation: You will need to pass in an i18next instance by using initReactI18next or by passing it via props or context. In monorepo setups, make sure there is only one instance of react-i18next.");const d=X.useMemo(()=>({...ky(),...f?.options?.react,...i}),[f,i]),{useSuspense:m,keyPrefix:h,bindI18n:p,bindI18nStore:v}=d,A=c||f?.options?.defaultNS,_=_s(A)?[A]:A||["translation"],b=JSON.stringify(_),E=X.useMemo(()=>_,[b]);f?.reportNamespaces?.addUsedNamespaces?.(E);const S=X.useCallback(ce=>f?Zy(f,{bindI18n:p,bindI18nStore:v},ce):Py,[f,p,v]),q=X.useRef(),x=X.useCallback(()=>{if(!f)return Qy;const ce=!!(f.isInitialized||f.initializedStoreOnce)&&E.every(G=>Oy(G,f,d)),Ae=i.lng||f.language,D=Iy(f,d),$=typeof h=="function"?Ja(h,{...f.options,ns:E}):h,j=q.current;if(j&&j.i18n===f&&j.ready===ce&&j.lng===Ae&&j.namespaces===E&&j.keyPrefix===$&&j.revision===D)return j;const F={t:f.getFixedT(Ae,d.nsMode==="fallback"?E:E[0],h,{scopeNs:E}),i18n:f,ready:ce,lng:Ae,namespaces:E,keyPrefix:$,revision:D};return q.current=F,F},[f,E,h,d,i.lng]),[w,J]=X.useState(0);let{t:M,ready:L}=X.useSyncExternalStore(S,x,x),Z;f&&m&&!L&&(Z=new Promise(ce=>{const Ae=()=>ce();i.lng?wp(f,i.lng,E,Ae):No(f,E,Ae)}),{t:M,ready:L}=x()),X.useEffect(()=>{if(f&&!L&&!m){const ce=()=>J(Ae=>Ae+1);i.lng?wp(f,i.lng,E,ce):No(f,E,ce)}},[f,i.lng,E,L,m,w]);const B=f||{},te=X.useRef(null),V=X.useMemo(()=>{const ce=B,Ae=Yy(ce);(te.current?.original!==ce||te.current.lang!==Ae)&&(te.current={original:ce,lang:Ae,wrapper:Vy(ce)});const D=te.current.wrapper,$=!L&&!m?(...le)=>(Il(f,"USE_T_BEFORE_READY","useTranslation: t was called before ready. When using useSuspense: false, make sure to check the ready flag before using t."),M(...le)):M,j=[$,D,L];return j.t=$,j.i18n=D,j.ready=L,j},[M,B,L,B.resolvedLanguage,B.language,B.languages]);if(f&&m&&!L)throw Jy()&&Il(f,"SUSPENDED_WHILE_LOADING","useTranslation: suspended while translations are loading (useSuspense is true by default). Add a <Suspense> boundary above this component, or set react.useSuspense: false in the i18next init options. https://react.i18next.com/latest/usetranslation-hook"),Z;return V};function Ky(r){return _t({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M405 136.798L375.202 107 256 226.202 136.798 107 107 136.798 226.202 256 107 375.202 136.798 405 256 285.798 375.202 405 405 375.202 285.798 256z"},child:[]}]})(r)}function qi(r,i,s,u){return s&&u?`/songs/${u.toLowerCase()}/${s.toLowerCase()}/${i.toLowerCase()}/${r.toLowerCase()}`:`/songs/${i.toLowerCase()}/${r.toLowerCase()}`}function Xy(){const{t:r,i18n:i}=St(),s=i.resolvedLanguage?.startsWith("en")?"en":"fr";return Y.jsxs("div",{className:"language-switch",role:"group","aria-label":r("language.label"),children:[Y.jsx("button",{type:"button","aria-label":r("language.switchToFrench"),"aria-pressed":s==="fr",className:s==="fr"?"active":"",onClick:()=>void i.changeLanguage("fr"),children:"FR"}),Y.jsx("button",{type:"button","aria-label":r("language.switchToEnglish"),"aria-pressed":s==="en",className:s==="en"?"active":"",onClick:()=>void i.changeLanguage("en"),children:"EN"})]})}function $y({isOpen:r,latestRelease:i,onClose:s}){const{t:u}=St();return Y.jsxs(Y.Fragment,{children:[r&&Y.jsx("button",{type:"button",className:"menu-backdrop","aria-label":u("navigation.closeMenu"),onClick:s}),Y.jsxs("aside",{id:"sliding-menu",className:`side-menu ${r?"open":""}`,"aria-hidden":!r,inert:!r,children:[Y.jsx("button",{type:"button",className:"close-btn",onClick:s,"aria-label":u("navigation.closeMenu"),children:Y.jsx(Ky,{className:"icon-close"})}),Y.jsxs("nav",{className:"side-nav",children:[Y.jsxs("div",{className:"page-navigator",children:[Y.jsx(nn,{to:qi(i?.title||"",i?.type||Ve.ALBUM),onClick:s,children:Y.jsx("span",{className:"latest-release-link",children:u("navigation.latestRelease")})}),Y.jsx(nn,{to:"/",onClick:s,children:u("navigation.home")}),Y.jsx(nn,{to:"/all-songs",onClick:s,children:u("navigation.allSongs")}),Y.jsx(nn,{to:"/contact",onClick:s,children:u("navigation.contact")})]}),Y.jsx(Xy,{})]})]})]})}const uh=X.createContext(null);function Po(){const r=X.useContext(uh);if(!r)throw new Error("useMusic must be used inside MusicProvider");return r}function Wy(r){return[r.get(Ve.ALBUM)?.[0],r.get(Ve.EP)?.[0],r.get(Ve.SINGLE)?.[0]].filter(s=>!!s).sort((s,u)=>new Date(u.releaseDate).getTime()-new Date(s.releaseDate).getTime())[0]}function eb(){const[r,i]=X.useState(!1),{t:s}=St(),u=Wy(Po().musics);return Y.jsxs("header",{className:"header",children:[Y.jsxs("div",{id:"left-spacer",className:"spacer",children:[Y.jsx("button",{className:"menu-toggle",onClick:()=>i(c=>!c),"aria-label":s("navigation.openMenu"),"aria-expanded":r,"aria-controls":"sliding-menu",children:Y.jsx(iy,{className:"icon"})}),Y.jsx($y,{isOpen:r,latestRelease:u,onClose:()=>i(!1)})]}),Y.jsx("div",{id:"center-spacer",className:"spacer",children:Y.jsx(nn,{to:"/",className:"main-logo-link",children:Y.jsx("img",{src:X0,alt:s("navigation.logoAlt"),id:"mainLogo"})})}),Y.jsx("div",{id:"right-spacer",className:"spacer"})]})}function tb(){const r=new Date().getFullYear(),{t:i}=St();return Y.jsx("footer",{className:"footer",children:Y.jsx("p",{children:i("footer.copyright",{year:r})})})}function nb({title:r,coverUrl:i,type:s}){const u=qi(r,s);return Y.jsx("div",{children:Y.jsx(nn,{to:u,className:"song-link",title:r,children:Y.jsx("img",{src:i,alt:r,className:"song-cover"})})})}const ab="/assets/01_PREPA%20(feat.%20Tim%C3%A9on3X)-a8wDCzOp.flac",sb="/assets/02_SDA-C_GlQinm.flac",ib="/assets/03_DB%20COOPER-BTAMweSt.flac",lb="/assets/04_R_D%20(feat.%20Teh%20Haar)-mi4c2MwL.flac",rb="/assets/05_CORNUCOPIA-B7Mk1ee3.flac",ub="/assets/06_MOUTON%20NOIR-CnQnWQMn.flac",ob="/assets/07_ENERVE-CeNxYi2v.flac",cb="/assets/08_OVER-BrwA_e00.flac",fb="/assets/09_BEHEMOTH-BhxGD4gk.flac",db="/assets/10_JEUNE%20STAR-B-UfbiCw.flac",mb="/assets/11_VRAI%20FRERE-J0Nhe2O_.flac",pb="/assets/12_180-BZlrkEKO.flac",hb="/assets/01_SERAPHIN-ByDL-_YT.flac",gb="/assets/02_MONSTER-izLRH9Mu.flac",vb="/assets/03_ZOMBIE-_2mfA8Og.flac",Ab="/assets/04_MAYBACH-CoUxC_hs.flac",yb="/assets/05_21-BJS9s1FY.flac",bb="/assets/06_TENET-D64gWDr8.flac",_b="/assets/07_CROQUEUSE%20DE%20DIAMANTS-gzi8-Ot4.flac",jb="/assets/08_APRES%20LA%20GUERRE-BDPVZp9e.flac",Sb="/assets/09_MONTE%20DANS%20LE%20TRAIN-BcpQlfd5.flac",xb="/assets/10_BABEL-C9laFGYK.flac",Eb="/assets/11_MEMENTO%20MORI-TkD0AED3.flac",Tb="/assets/12_OUTRO-C3-3RtC1.flac",qb="/assets/10_PENITENCE-CIFfhg4g.flac",Cb="/assets/11_LAISSE%20POUR%20MORT-CqD5e_SQ.flac",wb="/assets/12_MOURIR%20SOBRE-COEqDEaH.flac",Jb="/assets/1_DYSTOPIE-PwKqz2P0.flac",Ob="/assets/2_STEMCORP-CqzPxQjP.flac",Rb="/assets/3_IL%20FAUT-CJUv864O.flac",Mb="/assets/4_ANGE%20ET%20DEMON-CbfkJpta.flac",zb="/assets/5_PINNOCHIO-GMif8nmj.flac",Lb="/assets/6_ARCTERYX-rqkWILf-.flac",Db="/assets/7_TOUT%20LES%20HEROS%20NE%20PORTENT%20PAS%20DE%20CAP%20(feat.%20Teh%20Haar)-DSmLnCZc.flac",kb="/assets/8_LE%20MONDE%20DANS%20LA%20MAIN-kUx6p_u9.flac",Nb="/assets/9_LES%20ZINCS%20DES%20AUTRES-9JWKH5xQ.flac",Bb="/assets/01_Victory%20lap-B2xfrhfM.flac",Ub="/assets/02_Bodybag-SaOagGUJ.flac",Hb="/assets/03_Rock%20band-CzbhNw-S.flac",Gb="/assets/04_Twin%20Tower-DLznMU0_.flac",Fb="/assets/05_Eczema-COY9rx3h.flac",Yb="data:audio/flac;base64,ZkxhQwAAACIQABAAAAAOAAAQCsRC8AABKBUZpoqKt9lOwI/kayOkhEYGhAAAdSAAAAByZWZlcmVuY2UgbGliRkxBQyAxLjMuMSAyMDE0MTEyNQYAAAARAAAARU5DT0RFUj1GTCBTdHVkaW8GAAAAVElUTEU9BgAAAEdFTlJFPQcAAABBUlRJU1Q9CQAAAENPTU1FTlRTPQgAAABDT05UQUNUPf/4yRgAwgAAAAAAALju//jJGAHFAAAAAAAAL5v/+MkYAswAAAAAAAAWAf/4yRgDywAAAAAAAIF0//jJGATeAAAAAAAAZTX/+MkYBdkAAAAAAADyQP/4yRgG0AAAAAAAAMva//jJGAfXAAAAAAAAXK//+MkYCPoAAAAAAACDXf/4yRgJ/QAAAAAAABQo//jJGAr0AAAAAAAALbL/+MkYC/MAAAAAAAC6x//4yRgM5gAAAAAAAF6G//jJGA3hAAAAAAAAyfP/+MkYDugAAAAAAADwaf/4yRgP7wAAAAAAAGcc//jJGBCyAAAAAAAAz4j/+MkYEbUAAAAAAABY/f/4eRgSCBS2AAAAAAAADgg=",Vb="data:audio/flac;base64,ZkxhQwAAACIQABAAAAAOAAAQCsRC8AABKBUZpoqKt9lOwI/kayOkhEYGhAAAdSAAAAByZWZlcmVuY2UgbGliRkxBQyAxLjMuMSAyMDE0MTEyNQYAAAARAAAARU5DT0RFUj1GTCBTdHVkaW8GAAAAVElUTEU9BgAAAEdFTlJFPQcAAABBUlRJU1Q9CQAAAENPTU1FTlRTPQgAAABDT05UQUNUPf/4yRgAwgAAAAAAALju//jJGAHFAAAAAAAAL5v/+MkYAswAAAAAAAAWAf/4yRgDywAAAAAAAIF0//jJGATeAAAAAAAAZTX/+MkYBdkAAAAAAADyQP/4yRgG0AAAAAAAAMva//jJGAfXAAAAAAAAXK//+MkYCPoAAAAAAACDXf/4yRgJ/QAAAAAAABQo//jJGAr0AAAAAAAALbL/+MkYC/MAAAAAAAC6x//4yRgM5gAAAAAAAF6G//jJGA3hAAAAAAAAyfP/+MkYDugAAAAAAADwaf/4yRgP7wAAAAAAAGcc//jJGBCyAAAAAAAAz4j/+MkYEbUAAAAAAABY/f/4eRgSCBS2AAAAAAAADgg=",Qb="data:audio/flac;base64,ZkxhQwAAACIQABAAAAAOAAAQCsRC8AABKBUZpoqKt9lOwI/kayOkhEYGhAAAdSAAAAByZWZlcmVuY2UgbGliRkxBQyAxLjMuMSAyMDE0MTEyNQYAAAARAAAARU5DT0RFUj1GTCBTdHVkaW8GAAAAVElUTEU9BgAAAEdFTlJFPQcAAABBUlRJU1Q9CQAAAENPTU1FTlRTPQgAAABDT05UQUNUPf/4yRgAwgAAAAAAALju//jJGAHFAAAAAAAAL5v/+MkYAswAAAAAAAAWAf/4yRgDywAAAAAAAIF0//jJGATeAAAAAAAAZTX/+MkYBdkAAAAAAADyQP/4yRgG0AAAAAAAAMva//jJGAfXAAAAAAAAXK//+MkYCPoAAAAAAACDXf/4yRgJ/QAAAAAAABQo//jJGAr0AAAAAAAALbL/+MkYC/MAAAAAAAC6x//4yRgM5gAAAAAAAF6G//jJGA3hAAAAAAAAyfP/+MkYDugAAAAAAADwaf/4yRgP7wAAAAAAAGcc//jJGBCyAAAAAAAAz4j/+MkYEbUAAAAAAABY/f/4eRgSCBS2AAAAAAAADgg=",Pb="data:audio/flac;base64,ZkxhQwAAACIQABAAAAAOAAAQCsRC8AABKBUZpoqKt9lOwI/kayOkhEYGhAAAdSAAAAByZWZlcmVuY2UgbGliRkxBQyAxLjMuMSAyMDE0MTEyNQYAAAARAAAARU5DT0RFUj1GTCBTdHVkaW8GAAAAVElUTEU9BgAAAEdFTlJFPQcAAABBUlRJU1Q9CQAAAENPTU1FTlRTPQgAAABDT05UQUNUPf/4yRgAwgAAAAAAALju//jJGAHFAAAAAAAAL5v/+MkYAswAAAAAAAAWAf/4yRgDywAAAAAAAIF0//jJGATeAAAAAAAAZTX/+MkYBdkAAAAAAADyQP/4yRgG0AAAAAAAAMva//jJGAfXAAAAAAAAXK//+MkYCPoAAAAAAACDXf/4yRgJ/QAAAAAAABQo//jJGAr0AAAAAAAALbL/+MkYC/MAAAAAAAC6x//4yRgM5gAAAAAAAF6G//jJGA3hAAAAAAAAyfP/+MkYDugAAAAAAADwaf/4yRgP7wAAAAAAAGcc//jJGBCyAAAAAAAAz4j/+MkYEbUAAAAAAABY/f/4eRgSCBS2AAAAAAAADgg=",Zb="data:audio/flac;base64,ZkxhQwAAACIQABAAAAAOAAAQCsRC8AABKBUZpoqKt9lOwI/kayOkhEYGhAAAdSAAAAByZWZlcmVuY2UgbGliRkxBQyAxLjMuMSAyMDE0MTEyNQYAAAARAAAARU5DT0RFUj1GTCBTdHVkaW8GAAAAVElUTEU9BgAAAEdFTlJFPQcAAABBUlRJU1Q9CQAAAENPTU1FTlRTPQgAAABDT05UQUNUPf/4yRgAwgAAAAAAALju//jJGAHFAAAAAAAAL5v/+MkYAswAAAAAAAAWAf/4yRgDywAAAAAAAIF0//jJGATeAAAAAAAAZTX/+MkYBdkAAAAAAADyQP/4yRgG0AAAAAAAAMva//jJGAfXAAAAAAAAXK//+MkYCPoAAAAAAACDXf/4yRgJ/QAAAAAAABQo//jJGAr0AAAAAAAALbL/+MkYC/MAAAAAAAC6x//4yRgM5gAAAAAAAF6G//jJGA3hAAAAAAAAyfP/+MkYDugAAAAAAADwaf/4yRgP7wAAAAAAAGcc//jJGBCyAAAAAAAAz4j/+MkYEbUAAAAAAABY/f/4eRgSCBS2AAAAAAAADgg=",Ib="data:audio/flac;base64,ZkxhQwAAACIQABAAAAAOAAAQCsRC8AABKBUZpoqKt9lOwI/kayOkhEYGhAAAdSAAAAByZWZlcmVuY2UgbGliRkxBQyAxLjMuMSAyMDE0MTEyNQYAAAARAAAARU5DT0RFUj1GTCBTdHVkaW8GAAAAVElUTEU9BgAAAEdFTlJFPQcAAABBUlRJU1Q9CQAAAENPTU1FTlRTPQgAAABDT05UQUNUPf/4yRgAwgAAAAAAALju//jJGAHFAAAAAAAAL5v/+MkYAswAAAAAAAAWAf/4yRgDywAAAAAAAIF0//jJGATeAAAAAAAAZTX/+MkYBdkAAAAAAADyQP/4yRgG0AAAAAAAAMva//jJGAfXAAAAAAAAXK//+MkYCPoAAAAAAACDXf/4yRgJ/QAAAAAAABQo//jJGAr0AAAAAAAALbL/+MkYC/MAAAAAAAC6x//4yRgM5gAAAAAAAF6G//jJGA3hAAAAAAAAyfP/+MkYDugAAAAAAADwaf/4yRgP7wAAAAAAAGcc//jJGBCyAAAAAAAAz4j/+MkYEbUAAAAAAABY/f/4eRgSCBS2AAAAAAAADgg=",Kb="data:audio/flac;base64,ZkxhQwAAACIQABAAAAAOAAAQCsRC8AABKBUZpoqKt9lOwI/kayOkhEYGhAAAdSAAAAByZWZlcmVuY2UgbGliRkxBQyAxLjMuMSAyMDE0MTEyNQYAAAARAAAARU5DT0RFUj1GTCBTdHVkaW8GAAAAVElUTEU9BgAAAEdFTlJFPQcAAABBUlRJU1Q9CQAAAENPTU1FTlRTPQgAAABDT05UQUNUPf/4yRgAwgAAAAAAALju//jJGAHFAAAAAAAAL5v/+MkYAswAAAAAAAAWAf/4yRgDywAAAAAAAIF0//jJGATeAAAAAAAAZTX/+MkYBdkAAAAAAADyQP/4yRgG0AAAAAAAAMva//jJGAfXAAAAAAAAXK//+MkYCPoAAAAAAACDXf/4yRgJ/QAAAAAAABQo//jJGAr0AAAAAAAALbL/+MkYC/MAAAAAAAC6x//4yRgM5gAAAAAAAF6G//jJGA3hAAAAAAAAyfP/+MkYDugAAAAAAADwaf/4yRgP7wAAAAAAAGcc//jJGBCyAAAAAAAAz4j/+MkYEbUAAAAAAABY/f/4eRgSCBS2AAAAAAAADgg=",Xb="data:audio/flac;base64,ZkxhQwAAACIQABAAAAAOAAAQCsRC8AABKBUZpoqKt9lOwI/kayOkhEYGhAAAdSAAAAByZWZlcmVuY2UgbGliRkxBQyAxLjMuMSAyMDE0MTEyNQYAAAARAAAARU5DT0RFUj1GTCBTdHVkaW8GAAAAVElUTEU9BgAAAEdFTlJFPQcAAABBUlRJU1Q9CQAAAENPTU1FTlRTPQgAAABDT05UQUNUPf/4yRgAwgAAAAAAALju//jJGAHFAAAAAAAAL5v/+MkYAswAAAAAAAAWAf/4yRgDywAAAAAAAIF0//jJGATeAAAAAAAAZTX/+MkYBdkAAAAAAADyQP/4yRgG0AAAAAAAAMva//jJGAfXAAAAAAAAXK//+MkYCPoAAAAAAACDXf/4yRgJ/QAAAAAAABQo//jJGAr0AAAAAAAALbL/+MkYC/MAAAAAAAC6x//4yRgM5gAAAAAAAF6G//jJGA3hAAAAAAAAyfP/+MkYDugAAAAAAADwaf/4yRgP7wAAAAAAAGcc//jJGBCyAAAAAAAAz4j/+MkYEbUAAAAAAABY/f/4eRgSCBS2AAAAAAAADgg=",$b="/assets/Moonlight%20Sonata-C52qcc9D.flac",Wb="data:audio/flac;base64,ZkxhQwAAACIQABAAAAAOAAAQCsRC8AABKBUZpoqKt9lOwI/kayOkhEYGhAAAdSAAAAByZWZlcmVuY2UgbGliRkxBQyAxLjMuMSAyMDE0MTEyNQYAAAARAAAARU5DT0RFUj1GTCBTdHVkaW8GAAAAVElUTEU9BgAAAEdFTlJFPQcAAABBUlRJU1Q9CQAAAENPTU1FTlRTPQgAAABDT05UQUNUPf/4yRgAwgAAAAAAALju//jJGAHFAAAAAAAAL5v/+MkYAswAAAAAAAAWAf/4yRgDywAAAAAAAIF0//jJGATeAAAAAAAAZTX/+MkYBdkAAAAAAADyQP/4yRgG0AAAAAAAAMva//jJGAfXAAAAAAAAXK//+MkYCPoAAAAAAACDXf/4yRgJ/QAAAAAAABQo//jJGAr0AAAAAAAALbL/+MkYC/MAAAAAAAC6x//4yRgM5gAAAAAAAF6G//jJGA3hAAAAAAAAyfP/+MkYDugAAAAAAADwaf/4yRgP7wAAAAAAAGcc//jJGBCyAAAAAAAAz4j/+MkYEbUAAAAAAABY/f/4eRgSCBS2AAAAAAAADgg=",e1="data:audio/flac;base64,ZkxhQwAAACIQABAAAAAOAAAQCsRC8AABKBUZpoqKt9lOwI/kayOkhEYGhAAAdSAAAAByZWZlcmVuY2UgbGliRkxBQyAxLjMuMSAyMDE0MTEyNQYAAAARAAAARU5DT0RFUj1GTCBTdHVkaW8GAAAAVElUTEU9BgAAAEdFTlJFPQcAAABBUlRJU1Q9CQAAAENPTU1FTlRTPQgAAABDT05UQUNUPf/4yRgAwgAAAAAAALju//jJGAHFAAAAAAAAL5v/+MkYAswAAAAAAAAWAf/4yRgDywAAAAAAAIF0//jJGATeAAAAAAAAZTX/+MkYBdkAAAAAAADyQP/4yRgG0AAAAAAAAMva//jJGAfXAAAAAAAAXK//+MkYCPoAAAAAAACDXf/4yRgJ/QAAAAAAABQo//jJGAr0AAAAAAAALbL/+MkYC/MAAAAAAAC6x//4yRgM5gAAAAAAAF6G//jJGA3hAAAAAAAAyfP/+MkYDugAAAAAAADwaf/4yRgP7wAAAAAAAGcc//jJGBCyAAAAAAAAz4j/+MkYEbUAAAAAAABY/f/4eRgSCBS2AAAAAAAADgg=",t1="/assets/Phosphore%20(feat.%20Tim%C3%A9on3x)-DcG49lhp.flac",n1="data:audio/flac;base64,ZkxhQwAAACIQABAAAAAOAAAQCsRC8AABKBUZpoqKt9lOwI/kayOkhEYGhAAAdSAAAAByZWZlcmVuY2UgbGliRkxBQyAxLjMuMSAyMDE0MTEyNQYAAAARAAAARU5DT0RFUj1GTCBTdHVkaW8GAAAAVElUTEU9BgAAAEdFTlJFPQcAAABBUlRJU1Q9CQAAAENPTU1FTlRTPQgAAABDT05UQUNUPf/4yRgAwgAAAAAAALju//jJGAHFAAAAAAAAL5v/+MkYAswAAAAAAAAWAf/4yRgDywAAAAAAAIF0//jJGATeAAAAAAAAZTX/+MkYBdkAAAAAAADyQP/4yRgG0AAAAAAAAMva//jJGAfXAAAAAAAAXK//+MkYCPoAAAAAAACDXf/4yRgJ/QAAAAAAABQo//jJGAr0AAAAAAAALbL/+MkYC/MAAAAAAAC6x//4yRgM5gAAAAAAAF6G//jJGA3hAAAAAAAAyfP/+MkYDugAAAAAAADwaf/4yRgP7wAAAAAAAGcc//jJGBCyAAAAAAAAz4j/+MkYEbUAAAAAAABY/f/4eRgSCBS2AAAAAAAADgg=",a1="/assets/True%20Religion-DUbBtyPS.flac",s1="/assets/Vaas-CxrqsOT-.flac",i1="/assets/Vorkuta-zkmgnCbH.flac",l1="/assets/cover%20archange-BD9Rqarf.jpg",r1="/assets/seraphin_cover_2_3K-CjeaPCA-.jpg",u1="/assets/COver-BaloPrJc.jpg",o1="/assets/COver-D0bMOEKa.png",c1="/assets/Twin%20Activity%20Cover%2001-DRdslErG.jpg",f1="/assets/BA_3K-CRDJ1r0c.jpg",d1="/assets/cover%20cap-DiMlcy3G.jpg",m1="/assets/DMGCOVERFINALE-bJqtRJRs.jpg",p1="/assets/tim%C3%A9on%20x%20stem2-Txtx21ir.jpg",h1="/assets/COVER_ELEPHANT_3k-DLoulpnc.jpg",g1="/assets/chateau-Ccl_nhk3.jpg",v1="/assets/MTL%20FLAG%203K-CNUcbikn.jpg",A1="/assets/MW3%203K-CfvZhGU9.jpg",y1="/assets/moonlight%20sonata-CIZCV9Tk.jpg",b1="/assets/akira%20julien%20final-CCKtL8ny.jpg",_1="/assets/coverPain-BL4CacNx.jpg",j1="/assets/phosphore%20cover-BTKvH61i.jpg",S1="/assets/rougir%20la%20banque%20cover-BzoIqyGj.jpg",x1="/assets/True_religion_3k-C2q9_Q0K.jpg",E1="/assets/cover-DzBxFLLd.jpg",T1="/assets/Vorkuta%20cover%20t-0JuhsvJK.png",oh={spotify:"https://open.spotify.com/album/2y1XmHsXfi1NPrC0ca8OMU",appleMusic:"https://music.apple.com/fr/album/archange/1667409927",deezer:"https://www.deezer.com/fr/album/399794257",soundcloud:"https://soundcloud.com/user-146029035/sets/archange",youtube:"https://youtu.be/Fvn0u1ZH6U8?si=moZhxZAut3pGAueS"},ch="2023-02-22",q1={platforms:oh,releaseDate:ch},C1=Object.freeze(Object.defineProperty({__proto__:null,default:q1,platforms:oh,releaseDate:ch},Symbol.toStringTag,{value:"Module"})),fh={spotify:"https://open.spotify.com/album/0BYf06Od0AwVaTklcRODKn",appleMusic:"https://music.apple.com/fr/album/seraphin/1880092058",deezer:"https://www.deezer.com/fr/album/925020141",soundcloud:"https://soundcloud.com/user-146029035/sets/seraphin",youtube:"https://youtu.be/8Axd88bb9v8?si=H-UsBJDqVT7eIYsJ"},dh="2026-03-27",w1={platforms:fh,releaseDate:dh},J1=Object.freeze(Object.defineProperty({__proto__:null,default:w1,platforms:fh,releaseDate:dh},Symbol.toStringTag,{value:"Module"})),mh={spotify:"https://open.spotify.com/album/1QZLzHZ6lOy8qINnsrARnD",appleMusic:"https://music.apple.com/fr/album/1755878764",deezer:"https://www.deezer.com/fr/album/611660222",soundcloud:"https://soundcloud.com/user-146029035",youtube:"https://youtu.be/ly0ttXypX2c?si=cA7woaWH3ewrlKdH"},ph="2024-08-23",O1={platforms:mh,releaseDate:ph},R1=Object.freeze(Object.defineProperty({__proto__:null,default:O1,platforms:mh,releaseDate:ph},Symbol.toStringTag,{value:"Module"})),hh={spotify:"https://open.spotify.com/album/2y3WDqJg3qWKtiotftYAtS?si=zmn4Pt3xQ4arVBVB6WZIIQ",appleMusic:"https://music.apple.com/us/album/twin-activity-ep/1827355924",deezer:"https://www.deezer.com/fr/album/789323701",soundcloud:"https://soundcloud.com/user-146029035/sets/twin-activity",youtube:"https://music.youtube.com/playlist?list=OLAK5uy_k3sWmWKOzaWzsXyQKB-ijnK1vWc5LYeDc&si=rgYAhAzgmcg0YAsH"},gh="2025-08-15",M1={platforms:hh,releaseDate:gh},z1=Object.freeze(Object.defineProperty({__proto__:null,default:M1,platforms:hh,releaseDate:gh},Symbol.toStringTag,{value:"Module"})),vh={spotify:"https://open.spotify.com/album/3DERMVUIEw0dSkV6gMSVuR?si=aQ-oO2qsTZGZup1Sv-pdUg",appleMusic:"https://music.apple.com/us/album/bag-single/1852734127",deezer:"https://link.deezer.com/s/32YkqrTHcPIfqFZxahz3D",soundcloud:"https://soundcloud.com/user-146029035/bag",youtube:"https://music.youtube.com/playlist?list=OLAK5uy_me41BQvYBlGrqViip23VusE6EcrTfCjmc&si=YfX2Nihu7cQRlPW1"},Ah="2025-11-21",L1={platforms:vh,releaseDate:Ah},D1=Object.freeze(Object.defineProperty({__proto__:null,default:L1,platforms:vh,releaseDate:Ah},Symbol.toStringTag,{value:"Module"})),yh={spotify:"https://open.spotify.com/album/2WMY2DtOhAt0G3yeScyyp3?si=le0wFEMNTR2n_Mqno8yfpA",appleMusic:"https://music.apple.com/us/album/cap-single/1796246637",deezer:"https://www.deezer.com/fr/album/710802841?host=0&deferredFl=1",soundcloud:"https://soundcloud.com/user-146029035/cap",youtube:"https://music.youtube.com/playlist?list=OLAK5uy_kLGU00o1Pwp6676JozPIY4kYfFNwdzdq4&si=adIiIw58GY7K4OEN"},bh="2025-02-10",k1={platforms:yh,releaseDate:bh},N1=Object.freeze(Object.defineProperty({__proto__:null,default:k1,platforms:yh,releaseDate:bh},Symbol.toStringTag,{value:"Module"})),_h={spotify:"https://open.spotify.com/album/5X3V3X7TRbRZosjyJ32LvT?si=dj0kmTtnQ4mUbihk508fow",appleMusic:"https://music.apple.com/us/album/dieu-me-garde-single/1803018326",deezer:"https://www.deezer.com/fr/album/729564471?host=0&deferredFl=1",soundcloud:"https://soundcloud.com/user-146029035/dieu-me-garde",youtube:"https://music.youtube.com/playlist?list=OLAK5uy_njEexI9PKu8KW5mcs0clATOKQei7WU3Ng"},jh="2025-04-11",B1={platforms:_h,releaseDate:jh},U1=Object.freeze(Object.defineProperty({__proto__:null,default:B1,platforms:_h,releaseDate:jh},Symbol.toStringTag,{value:"Module"})),Sh={spotify:"https://open.spotify.com/album/1LvEIoaevQYyYhcn03bh1l?si=upBFQhUxTSGu5UsV8Q0N4g",appleMusic:"https://music.apple.com/us/album/dor%C3%A9mi-feat-timeon3x-teh-haar-single/1795263601",deezer:"https://link.deezer.com/s/32YlsyiDJL7GcKWd03Boe",soundcloud:"https://soundcloud.com/user-146029035/doremi",youtube:"https://music.youtube.com/playlist?list=OLAK5uy_kx9675R39RiMmVDt7KO8GNMPTJjhgGa0A&si=faA8qmGj2nnE1pnT"},xh="2021-06-25",H1={platforms:Sh,releaseDate:xh},G1=Object.freeze(Object.defineProperty({__proto__:null,default:H1,platforms:Sh,releaseDate:xh},Symbol.toStringTag,{value:"Module"})),Eh={spotify:"https://open.spotify.com/album/76n5MQ7eZ4NxyMqPCQnJhn?si=kYcGz0qsSDe3AFKQmt84XA",appleMusic:"https://music.apple.com/us/album/elephant-single/1866011164",deezer:"https://link.deezer.com/s/32Yk1FRP9Tth2aXQmoMLk",soundcloud:"https://soundcloud.com/user-146029035/elephant",youtube:"https://music.youtube.com/playlist?list=OLAK5uy_k9BnAHM_Wl5PcTIeLYf2jj4kSclqh78uQ&si=sqmHjT1qicDO9w1T"},Th="2026-01-16",F1={platforms:Eh,releaseDate:Th},Y1=Object.freeze(Object.defineProperty({__proto__:null,default:F1,platforms:Eh,releaseDate:Th},Symbol.toStringTag,{value:"Module"})),qh={spotify:"https://open.spotify.com/intl-fr/album/5T7DIm7sJqqlKyK4Ci6rs7?si=p09vcdfnRo-2CI_7TnGMhA",appleMusic:"https://music.apple.com/us/album/la-vie-de-chateau-single/1870098976",deezer:"https://link.deezer.com/s/32YjDp9sH4RfAfn2nXJvc",soundcloud:"https://soundcloud.com/user-146029035/la-vie-de-chateau",youtube:"https://music.youtube.com/playlist?list=OLAK5uy_mUmA3XUbTr9haAF-ZHy2CBuTlbxBPHwlw"},Ch="2026-01-03",V1={platforms:qh,releaseDate:Ch},Q1=Object.freeze(Object.defineProperty({__proto__:null,default:V1,platforms:qh,releaseDate:Ch},Symbol.toStringTag,{value:"Module"})),wh={spotify:"https://open.spotify.com/album/1Dk1q0Ndp1WaT77qudyale?si=_Me3ECxxTlyI0IcyHqDw_Q",appleMusic:"https://music.apple.com/us/song/mtl/1859474554",deezer:"https://www.deezer.com/fr/artist/112983672?host=0&deferredFl=1",soundcloud:"https://soundcloud.com/user-146029035/mtl",youtube:"https://music.youtube.com/playlist?list=OLAK5uy_mmNALZ1hyVIemifquoskfdsMXPJ-GXA0M&si=J0TrUXkzHum0tzrH"},Jh="2025-12-05",P1={platforms:wh,releaseDate:Jh},Z1=Object.freeze(Object.defineProperty({__proto__:null,default:P1,platforms:wh,releaseDate:Jh},Symbol.toStringTag,{value:"Module"})),Oh={spotify:"https://open.spotify.com/album/2Odabakw7ezdmUM2vGoKqU?si=e5elwI_BQEWvBgeDUQawag",appleMusic:"https://music.apple.com/us/album/mw3-single/1859474552",deezer:"https://link.deezer.com/s/32YkaxqDaPffuG3qj7HNt",soundcloud:"https://soundcloud.com/user-146029035/mw3",youtube:"https://music.youtube.com/playlist?list=OLAK5uy_k6mwGvJQRg6ykux5_8ZJ5CV3OBsmh2CvI&si=ofWq4es1cgdR7eju"},Rh="2025-12-19",I1={platforms:Oh,releaseDate:Rh},K1=Object.freeze(Object.defineProperty({__proto__:null,default:I1,platforms:Oh,releaseDate:Rh},Symbol.toStringTag,{value:"Module"})),Mh={spotify:"https://open.spotify.com/intl-fr/album/3K01K8lZ6evx4bKjbjjVqC?si=R5mYfsEKSFqT7dNy-W-WLA",appleMusic:"https://music.apple.com/fr/song/moonlight-sonata/6786984631",deezer:"https://link.deezer.com/s/33UH03okbIZDhuHKAIxg9",soundcloud:"https://soundcloud.com/user-146029035/moonlight-sonata",youtube:"https://www.youtube.com/watch?v=Pnj76T_SPTk"},zh="2026-07-24",X1={platforms:Mh,releaseDate:zh},$1=Object.freeze(Object.defineProperty({__proto__:null,default:X1,platforms:Mh,releaseDate:zh},Symbol.toStringTag,{value:"Module"})),Lh={spotify:"https://open.spotify.com/album/1xfLjWnzUKUKmvaG7PihNm?si=sc-sQmv2QiiBniQ8lC94ow",appleMusic:"https://music.apple.com/us/album/neon-single/1697732368",deezer:"https://link.deezer.com/s/32YkVXyeKzcZy3mhuHsD9",soundcloud:"https://soundcloud.com/user-146029035/neon",youtube:"https://music.youtube.com/playlist?list=OLAK5uy_lDvvz_KoWENs1-vr3c9XkXFXqf3TuPiCw&si=Nw28-n-UESq_pp-X"},Dh="2023-08-05",W1={platforms:Lh,releaseDate:Dh},e2=Object.freeze(Object.defineProperty({__proto__:null,default:W1,platforms:Lh,releaseDate:Dh},Symbol.toStringTag,{value:"Module"})),kh={spotify:"https://open.spotify.com/album/5kl1ZGdkQFozEX4A2szMZm?si=PrFqNtrFR7K1h2iy779ccQ",appleMusic:"https://music.apple.com/us/album/pain-single/1727360366",deezer:"https://link.deezer.com/s/32YkCNDkXVf1bAv7VvpNt",soundcloud:"https://soundcloud.com/user-146029035/je-veux-du-pain-master-v1",youtube:"https://music.youtube.com/playlist?list=OLAK5uy_l2TMlJHQFehCxZFL8YP31_plOQ1Lp6D7M&si=uVBXiCBXIJgpGO4G"},Nh="2024-02-09",t2={platforms:kh,releaseDate:Nh},n2=Object.freeze(Object.defineProperty({__proto__:null,default:t2,platforms:kh,releaseDate:Nh},Symbol.toStringTag,{value:"Module"})),Bh={spotify:"https://open.spotify.com/album/06lXkUTwQZNeuau3GtVqCP?si=hBGGgX2aT--eTBuBFlgLwA",appleMusic:"https://music.apple.com/us/album/phosphore-feat-timeon3x-single/1560593815",deezer:"https://link.deezer.com/s/32YlCW6vslUthH3tohzAJ",soundcloud:"https://soundcloud.com/user-146029035/phosphore-ft-timeon-pegoretti",youtube:"https://music.youtube.com/playlist?list=OLAK5uy_mtAEo35-tc4nHTJMwNU8M1tu-K6afMQjA&si=NH1stItmAiEog2ly"},Uh="2021-04-9",a2={platforms:Bh,releaseDate:Uh},s2=Object.freeze(Object.defineProperty({__proto__:null,default:a2,platforms:Bh,releaseDate:Uh},Symbol.toStringTag,{value:"Module"})),Hh={spotify:"https://open.spotify.com/album/0dOe3qClYmU58YSaL8jnxF?si=Uoy4Y2X5TIiVTWSEK3vt3Q",appleMusic:"https://music.apple.com/us/album/rougir-la-banque-feat-celll-single/1588996449",deezer:"https://link.deezer.com/s/32YlhtPL1NEH2pHDhiRYR",soundcloud:"https://soundcloud.com/user-146029035/rougir-la-banque-feat-celll",youtube:"https://music.youtube.com/playlist?list=OLAK5uy_lDvvz_KoWENs1-vr3c9XkXFXqf3TuPiCw&si=Nw28-n-UESq_pp-X"},Gh="2021-10-15",i2={platforms:Hh,releaseDate:Gh},l2=Object.freeze(Object.defineProperty({__proto__:null,default:i2,platforms:Hh,releaseDate:Gh},Symbol.toStringTag,{value:"Module"})),Fh={spotify:"https://open.spotify.com/intl-fr/album/77NIGMd6cC6GtMmKQZmNa7?si=cATifMI1Tx2DgeZbmBNlwA",appleMusic:"https://music.apple.com/fr/album/true-religion-single/6820423675",deezer:"https://link.deezer.com/s/34KzQKws95dFVISYP1BK4",soundcloud:"https://soundcloud.com/user-146029035/true-religion",youtube:"https://music.youtube.com/playlist?list=OLAK5uy_naqaF8PsrsoprzlGubrItXIOMbczm8_SY&si=AcjftuxLJVrBLnbW"},Yh="2026-10-23",r2={platforms:Fh,releaseDate:Yh},u2=Object.freeze(Object.defineProperty({__proto__:null,default:r2,platforms:Fh,releaseDate:Yh},Symbol.toStringTag,{value:"Module"})),Vh={spotify:"https://open.spotify.com/intl-fr/album/3LexVKW6yrFLMDV1Iqcr3S?si=_rOuHe-SREah88oxzHPN3Q",appleMusic:"https://music.apple.com/fr/song/vaas/6812019583",deezer:"https://link.deezer.com/s/34uBovk8CfDQtyPhx1586",soundcloud:"https://soundcloud.com/user-146029035/vaas",youtube:"https://youtu.be/IDSCbIPNicM"},Qh="2026-09-23",o2={platforms:Vh,releaseDate:Qh},c2=Object.freeze(Object.defineProperty({__proto__:null,default:o2,platforms:Vh,releaseDate:Qh},Symbol.toStringTag,{value:"Module"})),Ph={spotify:"https://open.spotify.com/album/0dOe3qClYmU58YSaL8jnxF?si=Uoy4Y2X5TIiVTWSEK3vt3Q",appleMusic:"https://music.apple.com/fr/album/vorkuta-single/6792591757",deezer:"https://www.deezer.com/fr/album/1033216892?host=0&deferredFl=1&universal_link=1",soundcloud:"https://soundcloud.com/user-146029035/vorkuta",youtube:"https://www.youtube.com/watch?v=NBnkdO3yKng"},Zh="2026-08-14",f2={platforms:Ph,releaseDate:Zh},d2=Object.freeze(Object.defineProperty({__proto__:null,default:f2,platforms:Ph,releaseDate:Zh},Symbol.toStringTag,{value:"Module"})),m2=`Wow toujours si bon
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
On sait ce qu'on a`,p2=`Sex drogue alcool toujours quelque chose dont l'on abuse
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
Je préfère deux personnes qui m'aiment que douze qui me sucent`,h2=`Six AM je rentre petit matin la nuit est claire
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
Qui croire maintenant les chiffres rentrent frèro`,g2=`Je sais pas ce que ma mère a élevé mais en tout cas pas une bitch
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
Pour graille j'attends que la famille soit servie parce que je suis bien élevé`,v2=`Qu'est ce que nous arrête surement pas la fermeture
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
On fait des envieux on fait des envieuses`,A2=`Toujours avec la meute pas de loup solitaire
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
Blason de maison je porte la famille sur l'étendard`,y2=`Elle est énervée ce n'est pas bon signe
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
Et les vrais vont me remercier en le faisant aussi`,b2="",_2=`Je veux le pain toutes ces pétasses veulent du bifteck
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
Moula béhémoth c'est la vie de rêve`,j2=`Faut le biff je chante à me faire des angines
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
Et t'as devant toi devant toi devant toi`,S2=`C'est sur les doigts d'une main qu'on compte nos vrais frères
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
Vrai frère vrai frère vrai frère vrai frère yeah`,x2=`Stem plus le même 180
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
Prêts à changer du jour au lendemain`,E2=`J'ai pris 2L, j'en ai fait un W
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
Archange est devenu séraphin`,T2=`Faut les VVS qui cerclent la montre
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
Je me sens comme Metro sur Monster`,q2=`Bitch il me faut le pain bitch il me faut le bread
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
J'ai des démons pour m'accabler`,C2=`Ça c'est de la musique qui s'écoute dans une Maybach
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
Je l'emmènerais voire les étoiles dans la voiture`,w2=`Première prod j'avais 16 piges premier clip j'en avais 21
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
Je fais avec les aléas je fais mon comeback comme Kanye en 2021`,J2=`Je peux pas changer le passer je peux pas retourner en arrière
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
Je cherche l'amour propre et le respect de mes aînés`,O2=`Elle veut croquer mes diamants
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
Je veux les diamants VVS bien évidemment`,R2=`Il ne reste que les cendres gros après la guerre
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
A la vie à la mort si tu es mon frère`,M2=`Je vérifie le plav avant que je monte dans le train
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
Elle fait la manucure comme si c'était la saint Valentin`,z2=`J'ai des rêves de grandeur Stemcorp c'est la tour de Babel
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
Il faut des VVS il faut la SACEM d'Abel`,L2=`La vie de rêve c'est la vie que l'on veut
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
Memento mori`,D2=`Je me vois déjà lui tenir le bras à l'avant de la procession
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
Des sons faut que j'en sorte faut que je renta Distrokid`,k2=`Y'a que l'argent pour me repentir de ma pénitence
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
Qu'est ce tu fais qu'est ce tu fais si ton reuf il ment`,N2=`Encore un ami laissé pour mort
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
Il me faut l'argent et le beurre`,B2=`Je veux pas mourir sobre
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
Je veux pas mourir jeune`,U2=`Stem objectif PDG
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
Je m'implique si ça parle argent sinon R.A.F`,H2=`STEMCORP la plus haute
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
Stemusic le plus chaud de tous les fours`,G2=`Il faut une gatti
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
Il faut Il faut Il faut Il faut Il faut Il faut Il faut`,F2=`Il faut des diamants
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
Faut des diamants sous mes lèvres`,Y2=`Je fais attention aux détails le diable se cache dedans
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
Je vesqui ce traitre bien-sur que je vesqui ce faux`,V2=`Putain d'époque faut des putains de biceps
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
Là j'ai buté le diez le son est mort donc c'est un ghost track`,Q2=`Je rêve d'avoir le monde dans la main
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
Ce petit serpent à voulu me faire croquer dans le fruit`,P2=`Y'a mes zinc et les autres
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
Je fais pas confiance aux zincs des autres`,Z2=`TH Stem c'est le diamant au fond de la mine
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
Maintenant je te ris au nez`,I2=`Y'a rien à mettre dans le doggybag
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
Yeah yeah yeah yeah`,K2=`Et moi je peux pas tendre la main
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
Je vais faire des tals donc j'en ai rien à foutre de la promo`,X2=`Cours, bitch il faut que tu cours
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
Je t'ai jamais vu mordre pourtant tu fais que montrer les crocs`,$2=`Ya mes démons dans l'appart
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
Mais faut vivre donc je pop pop pop le bouchon`,W2=`Ces goofy sont des blagues ces goofy sont des quoi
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
Ils n'ont pas capté le del ces goofy sont des blagues`,e_=`Faut cette maille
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
C'était notre reuf avant qu'il cap`,t_=`Baby je ne te ferais pas de mal sauf si tu le veux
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
Demain je verrais si on se rapproche ou si on reste loin`,n_=`Stem mes albums seront mes manifestos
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
Je rentre dans ce bourbier avec la cagoule, les bottes et les gants`,a_=`La vie de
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
Tu mérites le collier la laisse, toi t'es un cabot`,s_=`MTL MTL MTL MTL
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
Je veux un happy ending et que ces batards ils dead`,i_=`Dernier homme debout comme le capitaine Price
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
Je prends cette dope ça me rend che-per`,l_=`Je kick sous la lune Moonlight Sonata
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
Oh c'est une chienne de vie donc je l'ai mise à 4 pattes`,r_=`Faut qu'on graille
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
J'esquive les balles comme Néo`,u_=`Faut du pain fils de pute il me faut du pain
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
Elle dis qu'elle t'aime mais fait gaffe la pute elle ment`,o_=`Crois moi on va pop fort, et ce même si tu voulais pas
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
Nos sons en enceinte on va brûler ta caisse comme TATP ou comme obus à phosphore`,c_="",f_=`J'ai les deux pieds dans les timb Les deux couilles dans un True Religion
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
J'suis venu faire ce million`,d_=`Je fais les mêmes erreurs comme Vaas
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
Pas de demi tour y'a pas d'impasse`,m_=`Faut que je me tire d'ici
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
I need to go`;let Oo;function Ih(){return Oo||(Oo=p_()),Oo}async function p_(){const r=[],i=Object.assign({"../assets/music/album/ARCHANGE/songs/01_PREPA (feat. Timéon3X).flac":ab,"../assets/music/album/ARCHANGE/songs/02_SDA.flac":sb,"../assets/music/album/ARCHANGE/songs/03_DB COOPER.flac":ib,"../assets/music/album/ARCHANGE/songs/04_R&D (feat. Teh Haar).flac":lb,"../assets/music/album/ARCHANGE/songs/05_CORNUCOPIA.flac":rb,"../assets/music/album/ARCHANGE/songs/06_MOUTON NOIR.flac":ub,"../assets/music/album/ARCHANGE/songs/07_ENERVE.flac":ob,"../assets/music/album/ARCHANGE/songs/08_OVER.flac":cb,"../assets/music/album/ARCHANGE/songs/09_BEHEMOTH.flac":fb,"../assets/music/album/ARCHANGE/songs/10_JEUNE STAR.flac":db,"../assets/music/album/ARCHANGE/songs/11_VRAI FRERE.flac":mb,"../assets/music/album/ARCHANGE/songs/12_180.flac":pb,"../assets/music/album/SERAPHIN/songs/01_SERAPHIN.flac":hb,"../assets/music/album/SERAPHIN/songs/02_MONSTER.flac":gb,"../assets/music/album/SERAPHIN/songs/03_ZOMBIE.flac":vb,"../assets/music/album/SERAPHIN/songs/04_MAYBACH.flac":Ab,"../assets/music/album/SERAPHIN/songs/05_21.flac":yb,"../assets/music/album/SERAPHIN/songs/06_TENET.flac":bb,"../assets/music/album/SERAPHIN/songs/07_CROQUEUSE DE DIAMANTS.flac":_b,"../assets/music/album/SERAPHIN/songs/08_APRES LA GUERRE.flac":jb,"../assets/music/album/SERAPHIN/songs/09_MONTE DANS LE TRAIN.flac":Sb,"../assets/music/album/SERAPHIN/songs/10_BABEL.flac":xb,"../assets/music/album/SERAPHIN/songs/11_MEMENTO MORI.flac":Eb,"../assets/music/album/SERAPHIN/songs/12_OUTRO.flac":Tb,"../assets/music/album/STEMPCORP/songs/10_PENITENCE.flac":qb,"../assets/music/album/STEMPCORP/songs/11_LAISSE POUR MORT.flac":Cb,"../assets/music/album/STEMPCORP/songs/12_MOURIR SOBRE.flac":wb,"../assets/music/album/STEMPCORP/songs/1_DYSTOPIE.flac":Jb,"../assets/music/album/STEMPCORP/songs/2_STEMCORP.flac":Ob,"../assets/music/album/STEMPCORP/songs/3_IL FAUT.flac":Rb,"../assets/music/album/STEMPCORP/songs/4_ANGE ET DEMON.flac":Mb,"../assets/music/album/STEMPCORP/songs/5_PINNOCHIO.flac":zb,"../assets/music/album/STEMPCORP/songs/6_ARCTERYX.flac":Lb,"../assets/music/album/STEMPCORP/songs/7_TOUT LES HEROS NE PORTENT PAS DE CAP (feat. Teh Haar).flac":Db,"../assets/music/album/STEMPCORP/songs/8_LE MONDE DANS LA MAIN.flac":kb,"../assets/music/album/STEMPCORP/songs/9_LES ZINCS DES AUTRES.flac":Nb,"../assets/music/ep/Twin Activity/songs/01_Victory lap.flac":Bb,"../assets/music/ep/Twin Activity/songs/02_Bodybag.flac":Ub,"../assets/music/ep/Twin Activity/songs/03_Rock band.flac":Hb,"../assets/music/ep/Twin Activity/songs/04_Twin Tower.flac":Gb,"../assets/music/ep/Twin Activity/songs/05_Eczema.flac":Fb,"../assets/music/single/BAG/songs/BAG.flac":Yb,"../assets/music/single/CAP/songs/CAP.flac":Vb,"../assets/music/single/Dieu me garde/songs/Dieu me garde.flac":Qb,"../assets/music/single/Dorémi/songs/Dorémi (feat. Timéon3x, Teh haar).flac":Pb,"../assets/music/single/ELEPHANT/songs/ELEPHANT.flac":Zb,"../assets/music/single/LA VIE DE CHATEAU/songs/LA VIE DE CHATEAU.flac":Ib,"../assets/music/single/MTL/songs/MTL.flac":Kb,"../assets/music/single/MW3/songs/ELEPHANT.flac":Xb,"../assets/music/single/Moonlight Sonata/songs/Moonlight Sonata.flac":$b,"../assets/music/single/NEON/songs/NEON.flac":Wb,"../assets/music/single/PAIN/songs/PAIN.flac":e1,"../assets/music/single/Phosphore/songs/Phosphore (feat. Timéon3x).flac":t1,"../assets/music/single/Rougir la banque/songs/Rougir la banque (feat. CELLL).flac":n1,"../assets/music/single/True Religion/songs/True Religion.flac":a1,"../assets/music/single/Vaas/songs/Vaas.flac":s1,"../assets/music/single/Vorkuta/songs/Vorkuta.flac":i1}),s=Object.assign({"../assets/music/album/ARCHANGE/cover/cover archange.jpg":l1,"../assets/music/album/SERAPHIN/cover/seraphin_cover_2_3K.jpg":r1,"../assets/music/album/STEMPCORP/cover/COver.jpg":u1,"../assets/music/album/STEMPCORP/cover/COver.png":o1,"../assets/music/ep/Twin Activity/cover/Twin Activity Cover 01.jpg":c1,"../assets/music/single/BAG/cover/BA_3K.jpg":f1,"../assets/music/single/CAP/cover/cover cap.jpg":d1,"../assets/music/single/Dieu me garde/cover/DMGCOVERFINALE.jpg":m1,"../assets/music/single/Dorémi/cover/timéon x stem2.jpg":p1,"../assets/music/single/ELEPHANT/cover/COVER_ELEPHANT_3k.jpg":h1,"../assets/music/single/LA VIE DE CHATEAU/cover/chateau.jpg":g1,"../assets/music/single/MTL/cover/MTL FLAG 3K.jpg":v1,"../assets/music/single/MW3/cover/MW3 3K.jpg":A1,"../assets/music/single/Moonlight Sonata/cover/moonlight sonata.jpg":y1,"../assets/music/single/NEON/cover/akira julien final.jpg":b1,"../assets/music/single/PAIN/cover/coverPain.jpg":_1,"../assets/music/single/Phosphore/cover/phosphore cover.jpg":j1,"../assets/music/single/Rougir la banque/cover/rougir la banque cover.jpg":S1,"../assets/music/single/True Religion/cover/True_religion_3k.jpg":x1,"../assets/music/single/Vaas/cover/cover.jpg":E1,"../assets/music/single/Vorkuta/cover/Vorkuta cover t.png":T1}),u=Object.assign({"../assets/music/album/ARCHANGE/metadata.json":C1,"../assets/music/album/SERAPHIN/metadata.json":J1,"../assets/music/album/STEMPCORP/metadata.json":R1,"../assets/music/ep/Twin Activity/metadata.json":z1,"../assets/music/single/BAG/metadata.json":D1,"../assets/music/single/CAP/metadata.json":N1,"../assets/music/single/Dieu me garde/metadata.json":U1,"../assets/music/single/Dorémi/metadata.json":G1,"../assets/music/single/ELEPHANT/metadata.json":Y1,"../assets/music/single/LA VIE DE CHATEAU/metadata.json":Q1,"../assets/music/single/MTL/metadata.json":Z1,"../assets/music/single/MW3/metadata.json":K1,"../assets/music/single/Moonlight Sonata/metadata.json":$1,"../assets/music/single/NEON/metadata.json":e2,"../assets/music/single/PAIN/metadata.json":n2,"../assets/music/single/Phosphore/metadata.json":s2,"../assets/music/single/Rougir la banque/metadata.json":l2,"../assets/music/single/True Religion/metadata.json":u2,"../assets/music/single/Vaas/metadata.json":c2,"../assets/music/single/Vorkuta/metadata.json":d2}),c=Object.assign({"../assets/music/album/ARCHANGE/lyrics/01_PREPA (feat. Timéon3X).txt":m2,"../assets/music/album/ARCHANGE/lyrics/02_SDA.txt":p2,"../assets/music/album/ARCHANGE/lyrics/03_DB COOPER.txt":h2,"../assets/music/album/ARCHANGE/lyrics/04_R&D (feat. Teh Haar).txt":g2,"../assets/music/album/ARCHANGE/lyrics/05_CORNUCOPIA.txt":v2,"../assets/music/album/ARCHANGE/lyrics/06_MOUTON NOIR.txt":A2,"../assets/music/album/ARCHANGE/lyrics/07_ENERVE.txt":y2,"../assets/music/album/ARCHANGE/lyrics/08_OVER.txt":b2,"../assets/music/album/ARCHANGE/lyrics/09_BEHEMOTH.txt":_2,"../assets/music/album/ARCHANGE/lyrics/10_JEUNE STAR.txt":j2,"../assets/music/album/ARCHANGE/lyrics/11_VRAI FRERE.txt":S2,"../assets/music/album/ARCHANGE/lyrics/12_180.txt":x2,"../assets/music/album/SERAPHIN/lyrics/01_SERAPHIN.txt":E2,"../assets/music/album/SERAPHIN/lyrics/02_MONSTER.txt":T2,"../assets/music/album/SERAPHIN/lyrics/03_ZOMBIE.txt":q2,"../assets/music/album/SERAPHIN/lyrics/04_MAYBACH.txt":C2,"../assets/music/album/SERAPHIN/lyrics/05_21.txt":w2,"../assets/music/album/SERAPHIN/lyrics/06_TENET.txt":J2,"../assets/music/album/SERAPHIN/lyrics/07_CROQUEUSE DE DIAMANTS.txt":O2,"../assets/music/album/SERAPHIN/lyrics/08_APRES LA GUERRE.txt":R2,"../assets/music/album/SERAPHIN/lyrics/09_MONTE DANS LE TRAIN.txt":M2,"../assets/music/album/SERAPHIN/lyrics/10_BABEL.txt":z2,"../assets/music/album/SERAPHIN/lyrics/11_MEMENTO MORI.txt":L2,"../assets/music/album/SERAPHIN/lyrics/12_OUTRO.txt":D2,"../assets/music/album/STEMPCORP/lyrics/10_PENITENCE.txt":k2,"../assets/music/album/STEMPCORP/lyrics/11_LAISSE POUR MORT.txt":N2,"../assets/music/album/STEMPCORP/lyrics/12_MOURIR SOBRE.txt":B2,"../assets/music/album/STEMPCORP/lyrics/1_DYSTOPIE.txt":U2,"../assets/music/album/STEMPCORP/lyrics/2_STEMCORP.txt":H2,"../assets/music/album/STEMPCORP/lyrics/3_IL FAUT.txt":G2,"../assets/music/album/STEMPCORP/lyrics/4_ANGE ET DEMON.txt":F2,"../assets/music/album/STEMPCORP/lyrics/5_PINOCCHIO.txt":Y2,"../assets/music/album/STEMPCORP/lyrics/7_TOUT LES HEROS NE PORTENT PAS DE CAP (feat. TEH HAAR).txt":V2,"../assets/music/album/STEMPCORP/lyrics/8_LE MONDE DANS LA MAIN.txt":Q2,"../assets/music/album/STEMPCORP/lyrics/9_LES ZINCS DES AUTRES.txt":P2,"../assets/music/ep/Twin Activity/lyrics/01_Victory lap.txt":Z2,"../assets/music/ep/Twin Activity/lyrics/02_Bodybag.txt":I2,"../assets/music/ep/Twin Activity/lyrics/03_Rock band.txt":K2,"../assets/music/ep/Twin Activity/lyrics/04_Twin Tower.txt":X2,"../assets/music/ep/Twin Activity/lyrics/05_Eczéma.txt":$2,"../assets/music/single/BAG/lyrics/BAG.txt":W2,"../assets/music/single/CAP/lyrics/CAP.txt":e_,"../assets/music/single/Dorémi/lyrics/Dorémi.txt":t_,"../assets/music/single/ELEPHANT/lyrics/ELEPHANT.txt":n_,"../assets/music/single/LA VIE DE CHATEAU/lyrics/LA VIE DE CHATEAU.txt":a_,"../assets/music/single/MTL/lyrics/MTL.txt":s_,"../assets/music/single/MW3/lyrics/MW3.txt":i_,"../assets/music/single/Moonlight Sonata/lyrics/Moonlight Sonata.txt":l_,"../assets/music/single/NEON/lyrics/NEON.txt":r_,"../assets/music/single/PAIN/lyrics/PAIN.txt":u_,"../assets/music/single/Phosphore/lyrics/Phosphore (feat. Timéon3X).txt":o_,"../assets/music/single/Rougir la banque/lyrics/Rougir la banque (feat. CELLL).txt":c_,"../assets/music/single/True Religion/lyrics/True Religion.txt":f_,"../assets/music/single/Vaas/lyrics/Vaas.txt":d_,"../assets/music/single/Vorkuta/lyrics/Vorkuta.txt":m_}),f=new Map,d=new Map,m=new Map,h=new Map;for(const p in i){const v=p.split("/"),A=v[4],_=v.pop()?.replace(".flac","").trim()||"Unknown";if(!f.has(A)){f.set(A,new Map);const S=p.includes("/album/")?Ve.ALBUM:p.includes("/ep/")?Ve.EP:Ve.SINGLE;m.set(A,S)}const b=i[p],E=typeof b=="string"?b:b.default||"";f.get(A)?.set(_,E)}for(const p in s){const v=p.split("/")[4];if(!d.has(v)){const A=s[p];d.set(v,typeof A=="string"?A:A.default||"")}}for(const p in c){const v=p.split("/").pop()?.replace(".txt","")||p.split("/")[4];h.set(v,c[p])}for(const p of f.keys()){const v=f.get(p);if(v===void 0)return[];const A=d.get(p)||"",_=m.get(p)||Ve.SINGLE,b=Object.keys(u).find(w=>w.includes(`/${p}/`)),S=b?u[b]:{},q=S.default||S,x=[...v.entries()].sort(([w],[J])=>{const M=/^(\d+)_/.exec(w),L=/^(\d+)_/.exec(J);return M&&L?Number(M[1])-Number(L[1])||w.localeCompare(J):M?-1:L?1:w.localeCompare(J)}).map(([w,J])=>({name:w,lyrics:h.get(w),fileUrl:J}));r.push({title:p,coverUrl:A,tracks:x,type:_,platforms:q.platforms||{spotify:"",appleMusic:"",deezer:"",youtube:"",soundcloud:""},available:!0,releaseDate:q.releaseDate||"2000-01-01"})}return r.sort((p,v)=>new Date(v.releaseDate).getTime()-new Date(p.releaseDate).getTime()),r}function h_(r){return _t({attr:{viewBox:"0 0 496 512"},child:[{tag:"path",attr:{d:"M248 8C111.1 8 0 119.1 0 256s111.1 248 248 248 248-111.1 248-248S384.9 8 248 8zm100.7 364.9c-4.2 0-6.8-1.3-10.7-3.6-62.4-37.6-135-39.2-206.7-24.5-3.9 1-9 2.6-11.9 2.6-9.7 0-15.8-7.7-15.8-15.8 0-10.3 6.1-15.2 13.6-16.8 81.9-18.1 165.6-16.5 237 26.2 6.1 3.9 9.7 7.4 9.7 16.5s-7.1 15.4-15.2 15.4zm26.9-65.6c-5.2 0-8.7-2.3-12.3-4.2-62.5-37-155.7-51.9-238.6-29.4-4.8 1.3-7.4 2.6-11.9 2.6-10.7 0-19.4-8.7-19.4-19.4s5.2-17.8 15.5-20.7c27.8-7.8 56.2-13.6 97.8-13.6 64.9 0 127.6 16.1 177 45.5 8.1 4.8 11.3 11 11.3 19.7-.1 10.8-8.5 19.5-19.4 19.5zm31-76.2c-5.2 0-8.4-1.3-12.9-3.9-71.2-42.5-198.5-52.7-280.9-29.7-3.6 1-8.1 2.6-12.9 2.6-13.2 0-23.3-10.3-23.3-23.6 0-13.6 8.4-21.3 17.4-23.9 35.2-10.3 74.6-15.2 117.5-15.2 73 0 149.5 15.2 205.4 47.8 7.8 4.5 12.9 10.7 12.9 22.6 0 13.6-11 23.3-23.2 23.3z"},child:[]}]})(r)}function g_(r){return _t({attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M111.4 256.3l5.8 65-5.8 68.3c-.3 2.5-2.2 4.4-4.4 4.4s-4.2-1.9-4.2-4.4l-5.6-68.3 5.6-65c0-2.2 1.9-4.2 4.2-4.2 2.2 0 4.1 2 4.4 4.2zm21.4-45.6c-2.8 0-4.7 2.2-5 5l-5 105.6 5 68.3c.3 2.8 2.2 5 5 5 2.5 0 4.7-2.2 4.7-5l5.8-68.3-5.8-105.6c0-2.8-2.2-5-4.7-5zm25.5-24.1c-3.1 0-5.3 2.2-5.6 5.3l-4.4 130 4.4 67.8c.3 3.1 2.5 5.3 5.6 5.3 2.8 0 5.3-2.2 5.3-5.3l5.3-67.8-5.3-130c0-3.1-2.5-5.3-5.3-5.3zM7.2 283.2c-1.4 0-2.2 1.1-2.5 2.5L0 321.3l4.7 35c.3 1.4 1.1 2.5 2.5 2.5s2.2-1.1 2.5-2.5l5.6-35-5.6-35.6c-.3-1.4-1.1-2.5-2.5-2.5zm23.6-21.9c-1.4 0-2.5 1.1-2.5 2.5l-6.4 57.5 6.4 56.1c0 1.7 1.1 2.8 2.5 2.8s2.5-1.1 2.8-2.5l7.2-56.4-7.2-57.5c-.3-1.4-1.4-2.5-2.8-2.5zm25.3-11.4c-1.7 0-3.1 1.4-3.3 3.3L47 321.3l5.8 65.8c.3 1.7 1.7 3.1 3.3 3.1 1.7 0 3.1-1.4 3.1-3.1l6.9-65.8-6.9-68.1c0-1.9-1.4-3.3-3.1-3.3zm25.3-2.2c-1.9 0-3.6 1.4-3.6 3.6l-5.8 70 5.8 67.8c0 2.2 1.7 3.6 3.6 3.6s3.6-1.4 3.9-3.6l6.4-67.8-6.4-70c-.3-2.2-2-3.6-3.9-3.6zm241.4-110.9c-1.1-.8-2.8-1.4-4.2-1.4-2.2 0-4.2.8-5.6 1.9-1.9 1.7-3.1 4.2-3.3 6.7v.8l-3.3 176.7 1.7 32.5 1.7 31.7c.3 4.7 4.2 8.6 8.9 8.6s8.6-3.9 8.6-8.6l3.9-64.2-3.9-177.5c-.4-3-2-5.8-4.5-7.2zm-26.7 15.3c-1.4-.8-2.8-1.4-4.4-1.4s-3.1.6-4.4 1.4c-2.2 1.4-3.6 3.9-3.6 6.7l-.3 1.7-2.8 160.8s0 .3 3.1 65.6v.3c0 1.7.6 3.3 1.7 4.7 1.7 1.9 3.9 3.1 6.4 3.1 2.2 0 4.2-1.1 5.6-2.5 1.7-1.4 2.5-3.3 2.5-5.6l.3-6.7 3.1-58.6-3.3-162.8c-.3-2.8-1.7-5.3-3.9-6.7zm-111.4 22.5c-3.1 0-5.8 2.8-5.8 6.1l-4.4 140.6 4.4 67.2c.3 3.3 2.8 5.8 5.8 5.8 3.3 0 5.8-2.5 6.1-5.8l5-67.2-5-140.6c-.2-3.3-2.7-6.1-6.1-6.1zm376.7 62.8c-10.8 0-21.1 2.2-30.6 6.1-6.4-70.8-65.8-126.4-138.3-126.4-17.8 0-35 3.3-50.3 9.4-6.1 2.2-7.8 4.4-7.8 9.2v249.7c0 5 3.9 8.6 8.6 9.2h218.3c43.3 0 78.6-35 78.6-78.3.1-43.6-35.2-78.9-78.5-78.9zm-296.7-60.3c-4.2 0-7.5 3.3-7.8 7.8l-3.3 136.7 3.3 65.6c.3 4.2 3.6 7.5 7.8 7.5 4.2 0 7.5-3.3 7.5-7.5l3.9-65.6-3.9-136.7c-.3-4.5-3.3-7.8-7.5-7.8zm-53.6-7.8c-3.3 0-6.4 3.1-6.4 6.7l-3.9 145.3 3.9 66.9c.3 3.6 3.1 6.4 6.4 6.4 3.6 0 6.4-2.8 6.7-6.4l4.4-66.9-4.4-145.3c-.3-3.6-3.1-6.7-6.7-6.7zm26.7 3.4c-3.9 0-6.9 3.1-6.9 6.9L227 321.3l3.9 66.4c.3 3.9 3.1 6.9 6.9 6.9s6.9-3.1 6.9-6.9l4.2-66.4-4.2-141.7c0-3.9-3-6.9-6.9-6.9z"},child:[]}]})(r)}function v_(r){return _t({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M224,202.66A53.34,53.34,0,1,0,277.36,256,53.38,53.38,0,0,0,224,202.66Zm124.71-41a54,54,0,0,0-30.41-30.41c-21-8.29-71-6.43-94.3-6.43s-73.25-1.93-94.31,6.43a54,54,0,0,0-30.41,30.41c-8.28,21-6.43,71.05-6.43,94.33S91,329.26,99.32,350.33a54,54,0,0,0,30.41,30.41c21,8.29,71,6.43,94.31,6.43s73.24,1.93,94.3-6.43a54,54,0,0,0,30.41-30.41c8.35-21,6.43-71.05,6.43-94.33S357.1,182.74,348.75,161.67ZM224,338a82,82,0,1,1,82-82A81.9,81.9,0,0,1,224,338Zm85.38-148.3a19.14,19.14,0,1,1,19.13-19.14A19.1,19.1,0,0,1,309.42,189.74ZM400,32H48A48,48,0,0,0,0,80V432a48,48,0,0,0,48,48H400a48,48,0,0,0,48-48V80A48,48,0,0,0,400,32ZM382.88,322c-1.29,25.63-7.14,48.34-25.85,67s-41.4,24.63-67,25.85c-26.41,1.49-105.59,1.49-132,0-25.63-1.29-48.26-7.15-67-25.85s-24.63-41.42-25.85-67c-1.49-26.42-1.49-105.61,0-132,1.29-25.63,7.07-48.34,25.85-67s41.47-24.56,67-25.78c26.41-1.49,105.59-1.49,132,0,25.63,1.29,48.33,7.15,67,25.85s24.63,41.42,25.85,67.05C384.37,216.44,384.37,295.56,382.88,322Z"},child:[]}]})(r)}function A_(r){return _t({attr:{viewBox:"0 0 576 512"},child:[{tag:"path",attr:{d:"M451.46,244.71H576V172H451.46Zm0-173.89v72.67H576V70.82Zm0,275.06H576V273.2H451.46ZM0,447.09H124.54V374.42H0Zm150.47,0H275V374.42H150.47Zm150.52,0H425.53V374.42H301Zm150.47,0H576V374.42H451.46ZM301,345.88H425.53V273.2H301Zm-150.52,0H275V273.2H150.47Zm0-101.17H275V172H150.47Z"},child:[]}]})(r)}function y_(r){return _t({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M384 44v424c0 6.6-5.4 12-12 12h-48c-6.6 0-12-5.4-12-12V291.6l-195.5 181C95.9 489.7 64 475.4 64 448V64c0-27.4 31.9-41.7 52.5-24.6L312 219.3V44c0-6.6 5.4-12 12-12h48c6.6 0 12 5.4 12 12z"},child:[]}]})(r)}function b_(r){return _t({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M64 468V44c0-6.6 5.4-12 12-12h48c6.6 0 12 5.4 12 12v176.4l195.5-181C352.1 22.3 384 36.6 384 64v384c0 27.4-31.9 41.7-52.5 24.6L136 292.7V468c0 6.6-5.4 12-12 12H76c-6.6 0-12-5.4-12-12z"},child:[]}]})(r)}function __(r){return _t({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M424.4 214.7L72.4 6.6C43.8-10.3 0 6.1 0 47.9V464c0 37.5 40.7 60.1 72.4 41.3l352-208c31.4-18.5 31.5-64.1 0-82.6z"},child:[]}]})(r)}function j_(r){return _t({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M144 479H48c-26.5 0-48-21.5-48-48V79c0-26.5 21.5-48 48-48h96c26.5 0 48 21.5 48 48v352c0 26.5-21.5 48-48 48zm304-48V79c0-26.5-21.5-48-48-48h-96c-26.5 0-48 21.5-48 48v352c0 26.5 21.5 48 48 48h96c26.5 0 48-21.5 48-48z"},child:[]}]})(r)}function S_(r){return _t({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M34.9 289.5l-22.2-22.2c-9.4-9.4-9.4-24.6 0-33.9L207 39c9.4-9.4 24.6-9.4 33.9 0l194.3 194.3c9.4 9.4 9.4 24.6 0 33.9L413 289.4c-9.5 9.5-25 9.3-34.3-.4L264 168.6V456c0 13.3-10.7 24-24 24h-32c-13.3 0-24-10.7-24-24V168.6L69.2 289.1c-9.3 9.8-24.8 10-34.3.4z"},child:[]}]})(r)}function x_(r){return _t({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M257.5 445.1l-22.2 22.2c-9.4 9.4-24.6 9.4-33.9 0L7 273c-9.4-9.4-9.4-24.6 0-33.9L201.4 44.7c9.4-9.4 24.6-9.4 33.9 0l22.2 22.2c9.5 9.5 9.3 25-.4 34.3L136.6 216H424c13.3 0 24 10.7 24 24v32c0 13.3-10.7 24-24 24H136.6l120.5 114.8c9.8 9.3 10 24.8.4 34.3z"},child:[]}]})(r)}const E_=300;function T_(){const[r,i]=X.useState(!1),{t:s}=St();return X.useEffect(()=>{const u=()=>{i(window.scrollY>E_)};return window.addEventListener("scroll",u,{passive:!0}),u(),()=>window.removeEventListener("scroll",u)},[]),r?Y.jsx("button",{type:"button",className:"scroll-to-top","aria-label":s("scrollToTop.label"),onClick:()=>window.scrollTo({top:0,behavior:"smooth"}),children:Y.jsx(S_,{"aria-hidden":"true"})}):null}function Rp(){const[r,i]=X.useState([]);return X.useEffect(()=>{Ih().then(s=>i(s))},[]),Y.jsxs(Y.Fragment,{children:[Y.jsx("div",{className:"songs-list",children:r.map(s=>Y.jsx(nb,{title:s.title,coverUrl:s.coverUrl,type:s.type},s.title))}),Y.jsx(T_,{})]})}function nr(r){return r.split("_").splice(1).join(" ")}const Bo=42,q_=0,C_=34,Vl=new Map;function w_(r){const i=Vl.get(r);if(i)return i;const s=O_(r);return Vl.set(r,s),s.catch(()=>{Vl.get(r)===s&&Vl.delete(r)}),s}function J_(r){if(r.length<Bo||String.fromCharCode(...r.subarray(0,4))!=="fLaC"||(r[4]&127)!==q_)throw new Error("Invalid or incomplete FLAC STREAMINFO header");if((r[5]<<16|r[6]<<8|r[7])<C_)throw new Error("FLAC STREAMINFO block is incomplete");const s=r[18]<<12|r[19]<<4|r[20]>>4,u=(r[21]&15)*2**32+r[22]*2**24+r[23]*2**16+r[24]*2**8+r[25];if(s===0||u===0)throw new Error("FLAC STREAMINFO does not contain a duration");return Math.round(u/s)}async function O_(r){const i=await fetch(r,{headers:{Range:`bytes=0-${Bo-1}`}});if(!i.ok)throw new Error(`Unable to read FLAC metadata (${i.status} ${i.statusText})`);if(!i.body)throw new Error("FLAC metadata response has no readable body");const s=i.body.getReader(),u=new Uint8Array(Bo);let c=0;for(;c<u.length;){const{done:f,value:d}=await s.read();if(f)break;const m=Math.min(d.length,u.length-c);u.set(d.subarray(0,m),c),c+=m}return c===u.length&&await s.cancel(),J_(u)}const Kh=X.createContext(null);function Xh(){const r=X.useContext(Kh);if(!r)throw new Error("useAudioPlayer must be used within AudioPlayerProvider");return r}function R_({track:r,title:i,playlist:s,playlistIndex:u}){const{t:c}=St(),{currentTrack:f,isPlaying:d,toggleTrack:m}=Xh(),p=f?.fileUrl===r.fileUrl&&d;return Y.jsx("button",{type:"button",className:"track-play-button","aria-label":p?c("player.pauseTrack",{title:i}):c("player.playTrack",{title:i}),"aria-pressed":p,onClick:()=>m(r,i,s,u),children:p?Y.jsx(j_,{"aria-hidden":"true"}):Y.jsx(__,{"aria-hidden":"true"})})}function $h({track:r,index:i,parent:s}){const[u,c]=X.useState(null),f=nr(r.name)||r.name,d=s?.type===Ve.ALBUM?s.tracks.map(m=>({fileUrl:m.fileUrl,title:nr(m.name)||m.name})):[];return X.useEffect(()=>{let m=!0;return w_(r.fileUrl).then(h=>{m&&c(h)},h=>{m&&(console.error(`Unable to read FLAC duration for "${r.name}"`,h),c(null))}),()=>{m=!1}},[r.fileUrl,r.name]),Y.jsxs("div",{className:"track-card",children:[Y.jsx("span",{className:"track-number",children:String(i+1).padStart(2,"0")}),Y.jsx(R_,{track:r,title:f,playlist:d,playlistIndex:s?.type===Ve.ALBUM?i:-1}),s?Y.jsx(nn,{to:qi(f,Ve.SINGLE,s.title,s.type),className:"track-title",children:f}):Y.jsx("span",{className:"track-title",children:f}),Y.jsx("span",{className:"track-duration",children:u===null?"—":M_(u)})]})}function M_(r){const i=Math.floor(r/60),s=String(r%60).padStart(2,"0");return`${i}:${s}`}function z_({lyrics:r}){const{t:i}=St();return r?Y.jsxs("div",{className:"lyrics-container",children:[Y.jsx("h2",{children:i("song.lyrics")}),Y.jsx("pre",{className:"lyrics",children:r})]}):Y.jsx("p",{className:"no-lyrics",children:i("song.noLyrics")})}function L_(r){return _t({attr:{viewBox:"0 0 1024 1024",fill:"currentColor",fillRule:"evenodd"},child:[{tag:"path",attr:{d:"M800 112.962C800 50.575 749.425 0 687.038 0H112.962C50.575 0 0 50.575 0 112.962v574.076C0 749.426 50.575 800 112.962 800h574.076C749.425 800 800 749.426 800 687.038zM662.759 348.916c-51.615.577-99.71-15.027-141.938-43.927v202.874c0 90.166-61.72 167.62-148.996 187.848-119.068 27.165-219.864-58.954-232.577-161.835-13.294-102.884 52.322-193.051 152.892-213.281 19.651-4.045 49.209-4.045 64.458-.577v108.661c-4.692-1.153-9.086-2.31-13.709-2.888-39.304-6.937-77.371 12.715-92.977 48.55-15.605 35.838-5.16 77.451 26.629 101.73 26.586 20.806 56.085 23.694 86.14 9.822 30.057-13.291 46.21-37.567 49.676-70.512.578-4.622.546-9.826.546-15.028V110.206c0-10.981.086-10.502 11.068-10.502h86.12c6.36 0 8.673.915 9.25 8.433 4.621 67.047 55.526 124.147 120.838 132.818 6.937 1.155 14.369 1.613 22.58 2.19z",transform:"translate(112 112)"},child:[]}]})(r)}function D_(r){return _t({attr:{viewBox:"0 0 1024 1024"},child:[{tag:"path",attr:{d:"M505.7 661a8 8 0 0 0 12.6 0l112-141.7c4.1-5.2.4-12.9-6.3-12.9h-74.1V168c0-4.4-3.6-8-8-8h-60c-4.4 0-8 3.6-8 8v338.3H400c-6.7 0-10.4 7.7-6.3 12.9l112 141.8zM878 626h-60c-4.4 0-8 3.6-8 8v154H214V634c0-4.4-3.6-8-8-8h-60c-4.4 0-8 3.6-8 8v198c0 17.7 14.3 32 32 32h684c17.7 0 32-14.3 32-32V634c0-4.4-3.6-8-8-8z"},child:[]}]})(r)}function k_(r){return _t({attr:{fill:"currentColor",viewBox:"0 0 16 16"},child:[{tag:"path",attr:{fillRule:"evenodd",d:"m10.995 0 .573.001q.241 0 .483.007c.35.01.705.03 1.051.093.352.063.68.166.999.329a3.36 3.36 0 0 1 1.47 1.468c.162.32.265.648.328 1 .063.347.084.7.093 1.051q.007.241.007.483l.001.573v5.99l-.001.573q0 .241-.008.483c-.01.35-.03.704-.092 1.05a3.5 3.5 0 0 1-.33 1 3.36 3.36 0 0 1-1.468 1.468 3.5 3.5 0 0 1-1 .33 7 7 0 0 1-1.05.092q-.241.007-.483.008l-.573.001h-5.99l-.573-.001q-.241 0-.483-.008a7 7 0 0 1-1.052-.092 3.6 3.6 0 0 1-.998-.33 3.36 3.36 0 0 1-1.47-1.468 3.6 3.6 0 0 1-.328-1 7 7 0 0 1-.093-1.05Q.002 11.81 0 11.568V5.005l.001-.573q0-.241.007-.483c.01-.35.03-.704.093-1.05a3.6 3.6 0 0 1 .329-1A3.36 3.36 0 0 1 1.9.431 3.5 3.5 0 0 1 2.896.1 7 7 0 0 1 3.95.008Q4.19.002 4.432 0h.573zm-.107 2.518-4.756.959H6.13a.66.66 0 0 0-.296.133.5.5 0 0 0-.16.31c-.004.027-.01.08-.01.16v5.952c0 .14-.012.275-.106.39-.095.115-.21.15-.347.177l-.31.063c-.393.08-.65.133-.881.223a1.4 1.4 0 0 0-.519.333 1.25 1.25 0 0 0-.332.995c.031.297.166.582.395.792.156.142.35.25.578.296.236.047.49.031.858-.043.196-.04.38-.102.555-.205a1.4 1.4 0 0 0 .438-.405 1.5 1.5 0 0 0 .233-.55c.042-.202.052-.386.052-.588V6.347c0-.276.08-.35.302-.404.024-.005 3.954-.797 4.138-.833.257-.049.378.025.378.294v3.524c0 .14-.001.28-.096.396-.094.115-.211.15-.348.178l-.31.062c-.393.08-.649.133-.88.223a1.4 1.4 0 0 0-.52.334 1.26 1.26 0 0 0-.34.994c.03.297.174.582.404.792a1.2 1.2 0 0 0 .577.294c.237.048.49.03.858-.044.197-.04.381-.098.556-.202a1.4 1.4 0 0 0 .438-.405q.173-.252.233-.549a2.7 2.7 0 0 0 .044-.589V2.865c0-.273-.143-.443-.4-.42-.04.003-.383.064-.424.073"},child:[]}]})(r)}function N_(r){return _t({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"path",attr:{d:"M12 0C5.376 0 0 5.376 0 12s5.376 12 12 12 12-5.376 12-12S18.624 0 12 0zm0 19.104c-3.924 0-7.104-3.18-7.104-7.104S8.076 4.896 12 4.896s7.104 3.18 7.104 7.104-3.18 7.104-7.104 7.104zm0-13.332c-3.432 0-6.228 2.796-6.228 6.228S8.568 18.228 12 18.228s6.228-2.796 6.228-6.228S15.432 5.772 12 5.772zM9.684 15.54V8.46L15.816 12l-6.132 3.54z"},child:[]}]})(r)}function Ql(r){throw new Error('Could not dynamically require "'+r+'". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.')}var Ro={exports:{}};var Mp;function B_(){return Mp||(Mp=1,(function(r,i){(function(s){r.exports=s()})(function(){return(function s(u,c,f){function d(p,v){if(!c[p]){if(!u[p]){var A=typeof Ql=="function"&&Ql;if(!v&&A)return A(p,!0);if(m)return m(p,!0);var _=new Error("Cannot find module '"+p+"'");throw _.code="MODULE_NOT_FOUND",_}var b=c[p]={exports:{}};u[p][0].call(b.exports,function(E){var S=u[p][1][E];return d(S||E)},b,b.exports,s,u,c,f)}return c[p].exports}for(var m=typeof Ql=="function"&&Ql,h=0;h<f.length;h++)d(f[h]);return d})({1:[function(s,u,c){var f=s("./utils"),d=s("./support"),m="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";c.encode=function(h){for(var p,v,A,_,b,E,S,q=[],x=0,w=h.length,J=w,M=f.getTypeOf(h)!=="string";x<h.length;)J=w-x,A=M?(p=h[x++],v=x<w?h[x++]:0,x<w?h[x++]:0):(p=h.charCodeAt(x++),v=x<w?h.charCodeAt(x++):0,x<w?h.charCodeAt(x++):0),_=p>>2,b=(3&p)<<4|v>>4,E=1<J?(15&v)<<2|A>>6:64,S=2<J?63&A:64,q.push(m.charAt(_)+m.charAt(b)+m.charAt(E)+m.charAt(S));return q.join("")},c.decode=function(h){var p,v,A,_,b,E,S=0,q=0,x="data:";if(h.substr(0,x.length)===x)throw new Error("Invalid base64 input, it looks like a data url.");var w,J=3*(h=h.replace(/[^A-Za-z0-9+/=]/g,"")).length/4;if(h.charAt(h.length-1)===m.charAt(64)&&J--,h.charAt(h.length-2)===m.charAt(64)&&J--,J%1!=0)throw new Error("Invalid base64 input, bad content length.");for(w=d.uint8array?new Uint8Array(0|J):new Array(0|J);S<h.length;)p=m.indexOf(h.charAt(S++))<<2|(_=m.indexOf(h.charAt(S++)))>>4,v=(15&_)<<4|(b=m.indexOf(h.charAt(S++)))>>2,A=(3&b)<<6|(E=m.indexOf(h.charAt(S++))),w[q++]=p,b!==64&&(w[q++]=v),E!==64&&(w[q++]=A);return w}},{"./support":30,"./utils":32}],2:[function(s,u,c){var f=s("./external"),d=s("./stream/DataWorker"),m=s("./stream/Crc32Probe"),h=s("./stream/DataLengthProbe");function p(v,A,_,b,E){this.compressedSize=v,this.uncompressedSize=A,this.crc32=_,this.compression=b,this.compressedContent=E}p.prototype={getContentWorker:function(){var v=new d(f.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new h("data_length")),A=this;return v.on("end",function(){if(this.streamInfo.data_length!==A.uncompressedSize)throw new Error("Bug : uncompressed data size mismatch")}),v},getCompressedWorker:function(){return new d(f.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize",this.compressedSize).withStreamInfo("uncompressedSize",this.uncompressedSize).withStreamInfo("crc32",this.crc32).withStreamInfo("compression",this.compression)}},p.createWorkerFrom=function(v,A,_){return v.pipe(new m).pipe(new h("uncompressedSize")).pipe(A.compressWorker(_)).pipe(new h("compressedSize")).withStreamInfo("compression",A)},u.exports=p},{"./external":6,"./stream/Crc32Probe":25,"./stream/DataLengthProbe":26,"./stream/DataWorker":27}],3:[function(s,u,c){var f=s("./stream/GenericWorker");c.STORE={magic:"\0\0",compressWorker:function(){return new f("STORE compression")},uncompressWorker:function(){return new f("STORE decompression")}},c.DEFLATE=s("./flate")},{"./flate":7,"./stream/GenericWorker":28}],4:[function(s,u,c){var f=s("./utils"),d=(function(){for(var m,h=[],p=0;p<256;p++){m=p;for(var v=0;v<8;v++)m=1&m?3988292384^m>>>1:m>>>1;h[p]=m}return h})();u.exports=function(m,h){return m!==void 0&&m.length?f.getTypeOf(m)!=="string"?(function(p,v,A,_){var b=d,E=_+A;p^=-1;for(var S=_;S<E;S++)p=p>>>8^b[255&(p^v[S])];return-1^p})(0|h,m,m.length,0):(function(p,v,A,_){var b=d,E=_+A;p^=-1;for(var S=_;S<E;S++)p=p>>>8^b[255&(p^v.charCodeAt(S))];return-1^p})(0|h,m,m.length,0):0}},{"./utils":32}],5:[function(s,u,c){c.base64=!1,c.binary=!1,c.dir=!1,c.createFolders=!0,c.date=null,c.compression=null,c.compressionOptions=null,c.comment=null,c.unixPermissions=null,c.dosPermissions=null},{}],6:[function(s,u,c){var f=null;f=typeof Promise<"u"?Promise:s("lie"),u.exports={Promise:f}},{lie:37}],7:[function(s,u,c){var f=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Uint32Array<"u",d=s("pako"),m=s("./utils"),h=s("./stream/GenericWorker"),p=f?"uint8array":"array";function v(A,_){h.call(this,"FlateWorker/"+A),this._pako=null,this._pakoAction=A,this._pakoOptions=_,this.meta={}}c.magic="\b\0",m.inherits(v,h),v.prototype.processChunk=function(A){this.meta=A.meta,this._pako===null&&this._createPako(),this._pako.push(m.transformTo(p,A.data),!1)},v.prototype.flush=function(){h.prototype.flush.call(this),this._pako===null&&this._createPako(),this._pako.push([],!0)},v.prototype.cleanUp=function(){h.prototype.cleanUp.call(this),this._pako=null},v.prototype._createPako=function(){this._pako=new d[this._pakoAction]({raw:!0,level:this._pakoOptions.level||-1});var A=this;this._pako.onData=function(_){A.push({data:_,meta:A.meta})}},c.compressWorker=function(A){return new v("Deflate",A)},c.uncompressWorker=function(){return new v("Inflate",{})}},{"./stream/GenericWorker":28,"./utils":32,pako:38}],8:[function(s,u,c){function f(b,E){var S,q="";for(S=0;S<E;S++)q+=String.fromCharCode(255&b),b>>>=8;return q}function d(b,E,S,q,x,w){var J,M,L=b.file,Z=b.compression,B=w!==p.utf8encode,te=m.transformTo("string",w(L.name)),V=m.transformTo("string",p.utf8encode(L.name)),ce=L.comment,Ae=m.transformTo("string",w(ce)),D=m.transformTo("string",p.utf8encode(ce)),$=V.length!==L.name.length,j=D.length!==ce.length,le="",F="",G="",me=L.dir,se=L.date,ye={crc32:0,compressedSize:0,uncompressedSize:0};E&&!S||(ye.crc32=b.crc32,ye.compressedSize=b.compressedSize,ye.uncompressedSize=b.uncompressedSize);var C=0;E&&(C|=8),B||!$&&!j||(C|=2048);var R=0,ae=0;me&&(R|=16),x==="UNIX"?(ae=798,R|=(function(re,be){var Ee=re;return re||(Ee=be?16893:33204),(65535&Ee)<<16})(L.unixPermissions,me)):(ae=20,R|=(function(re){return 63&(re||0)})(L.dosPermissions)),J=se.getUTCHours(),J<<=6,J|=se.getUTCMinutes(),J<<=5,J|=se.getUTCSeconds()/2,M=se.getUTCFullYear()-1980,M<<=4,M|=se.getUTCMonth()+1,M<<=5,M|=se.getUTCDate(),$&&(F=f(1,1)+f(v(te),4)+V,le+="up"+f(F.length,2)+F),j&&(G=f(1,1)+f(v(Ae),4)+D,le+="uc"+f(G.length,2)+G);var ne="";return ne+=`
\0`,ne+=f(C,2),ne+=Z.magic,ne+=f(J,2),ne+=f(M,2),ne+=f(ye.crc32,4),ne+=f(ye.compressedSize,4),ne+=f(ye.uncompressedSize,4),ne+=f(te.length,2),ne+=f(le.length,2),{fileRecord:A.LOCAL_FILE_HEADER+ne+te+le,dirRecord:A.CENTRAL_FILE_HEADER+f(ae,2)+ne+f(Ae.length,2)+"\0\0\0\0"+f(R,4)+f(q,4)+te+le+Ae}}var m=s("../utils"),h=s("../stream/GenericWorker"),p=s("../utf8"),v=s("../crc32"),A=s("../signature");function _(b,E,S,q){h.call(this,"ZipFileWorker"),this.bytesWritten=0,this.zipComment=E,this.zipPlatform=S,this.encodeFileName=q,this.streamFiles=b,this.accumulate=!1,this.contentBuffer=[],this.dirRecords=[],this.currentSourceOffset=0,this.entriesCount=0,this.currentFile=null,this._sources=[]}m.inherits(_,h),_.prototype.push=function(b){var E=b.meta.percent||0,S=this.entriesCount,q=this._sources.length;this.accumulate?this.contentBuffer.push(b):(this.bytesWritten+=b.data.length,h.prototype.push.call(this,{data:b.data,meta:{currentFile:this.currentFile,percent:S?(E+100*(S-q-1))/S:100}}))},_.prototype.openedSource=function(b){this.currentSourceOffset=this.bytesWritten,this.currentFile=b.file.name;var E=this.streamFiles&&!b.file.dir;if(E){var S=d(b,E,!1,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);this.push({data:S.fileRecord,meta:{percent:0}})}else this.accumulate=!0},_.prototype.closedSource=function(b){this.accumulate=!1;var E=this.streamFiles&&!b.file.dir,S=d(b,E,!0,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);if(this.dirRecords.push(S.dirRecord),E)this.push({data:(function(q){return A.DATA_DESCRIPTOR+f(q.crc32,4)+f(q.compressedSize,4)+f(q.uncompressedSize,4)})(b),meta:{percent:100}});else for(this.push({data:S.fileRecord,meta:{percent:0}});this.contentBuffer.length;)this.push(this.contentBuffer.shift());this.currentFile=null},_.prototype.flush=function(){for(var b=this.bytesWritten,E=0;E<this.dirRecords.length;E++)this.push({data:this.dirRecords[E],meta:{percent:100}});var S=this.bytesWritten-b,q=(function(x,w,J,M,L){var Z=m.transformTo("string",L(M));return A.CENTRAL_DIRECTORY_END+"\0\0\0\0"+f(x,2)+f(x,2)+f(w,4)+f(J,4)+f(Z.length,2)+Z})(this.dirRecords.length,S,b,this.zipComment,this.encodeFileName);this.push({data:q,meta:{percent:100}})},_.prototype.prepareNextSource=function(){this.previous=this._sources.shift(),this.openedSource(this.previous.streamInfo),this.isPaused?this.previous.pause():this.previous.resume()},_.prototype.registerPrevious=function(b){this._sources.push(b);var E=this;return b.on("data",function(S){E.processChunk(S)}),b.on("end",function(){E.closedSource(E.previous.streamInfo),E._sources.length?E.prepareNextSource():E.end()}),b.on("error",function(S){E.error(S)}),this},_.prototype.resume=function(){return!!h.prototype.resume.call(this)&&(!this.previous&&this._sources.length?(this.prepareNextSource(),!0):this.previous||this._sources.length||this.generatedError?void 0:(this.end(),!0))},_.prototype.error=function(b){var E=this._sources;if(!h.prototype.error.call(this,b))return!1;for(var S=0;S<E.length;S++)try{E[S].error(b)}catch{}return!0},_.prototype.lock=function(){h.prototype.lock.call(this);for(var b=this._sources,E=0;E<b.length;E++)b[E].lock()},u.exports=_},{"../crc32":4,"../signature":23,"../stream/GenericWorker":28,"../utf8":31,"../utils":32}],9:[function(s,u,c){var f=s("../compressions"),d=s("./ZipFileWorker");c.generateWorker=function(m,h,p){var v=new d(h.streamFiles,p,h.platform,h.encodeFileName),A=0;try{m.forEach(function(_,b){A++;var E=(function(w,J){var M=w||J,L=f[M];if(!L)throw new Error(M+" is not a valid compression method !");return L})(b.options.compression,h.compression),S=b.options.compressionOptions||h.compressionOptions||{},q=b.dir,x=b.date;b._compressWorker(E,S).withStreamInfo("file",{name:_,dir:q,date:x,comment:b.comment||"",unixPermissions:b.unixPermissions,dosPermissions:b.dosPermissions}).pipe(v)}),v.entriesCount=A}catch(_){v.error(_)}return v}},{"../compressions":3,"./ZipFileWorker":8}],10:[function(s,u,c){function f(){if(!(this instanceof f))return new f;if(arguments.length)throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");this.files=Object.create(null),this.comment=null,this.root="",this.clone=function(){var d=new f;for(var m in this)typeof this[m]!="function"&&(d[m]=this[m]);return d}}(f.prototype=s("./object")).loadAsync=s("./load"),f.support=s("./support"),f.defaults=s("./defaults"),f.version="3.10.2",f.loadAsync=function(d,m){return new f().loadAsync(d,m)},f.external=s("./external"),u.exports=f},{"./defaults":5,"./external":6,"./load":11,"./object":15,"./support":30}],11:[function(s,u,c){var f=s("./utils"),d=s("./external"),m=s("./utf8"),h=s("./zipEntries"),p=s("./stream/Crc32Probe"),v=s("./nodejsUtils");function A(_){return new d.Promise(function(b,E){var S=_.decompressed.getContentWorker().pipe(new p);S.on("error",function(q){E(q)}).on("end",function(){S.streamInfo.crc32!==_.decompressed.crc32?E(new Error("Corrupted zip : CRC32 mismatch")):b()}).resume()})}u.exports=function(_,b){var E=this;return b=f.extend(b||{},{base64:!1,checkCRC32:!1,optimizedBinaryString:!1,createFolders:!1,decodeFileName:m.utf8decode}),v.isNode&&v.isStream(_)?d.Promise.reject(new Error("JSZip can't accept a stream when loading a zip file.")):f.prepareContent("the loaded zip file",_,!0,b.optimizedBinaryString,b.base64).then(function(S){var q=new h(b);return q.load(S),q}).then(function(S){var q=[d.Promise.resolve(S)],x=S.files;if(b.checkCRC32)for(var w=0;w<x.length;w++)q.push(A(x[w]));return d.Promise.all(q)}).then(function(S){for(var q=S.shift(),x=q.files,w=0;w<x.length;w++){var J=x[w],M=J.fileNameStr,L=f.resolve(J.fileNameStr);E.file(L,J.decompressed,{binary:!0,optimizedBinaryString:!0,date:J.date,dir:J.dir,comment:J.fileCommentStr.length?J.fileCommentStr:null,unixPermissions:J.unixPermissions,dosPermissions:J.dosPermissions,createFolders:b.createFolders}),J.dir||(E.file(L).unsafeOriginalName=M)}return q.zipComment.length&&(E.comment=q.zipComment),E})}},{"./external":6,"./nodejsUtils":14,"./stream/Crc32Probe":25,"./utf8":31,"./utils":32,"./zipEntries":33}],12:[function(s,u,c){var f=s("../utils"),d=s("../stream/GenericWorker");function m(h,p){d.call(this,"Nodejs stream input adapter for "+h),this._upstreamEnded=!1,this._bindStream(p)}f.inherits(m,d),m.prototype._bindStream=function(h){var p=this;(this._stream=h).pause(),h.on("data",function(v){p.push({data:v,meta:{percent:0}})}).on("error",function(v){p.isPaused?this.generatedError=v:p.error(v)}).on("end",function(){p.isPaused?p._upstreamEnded=!0:p.end()})},m.prototype.pause=function(){return!!d.prototype.pause.call(this)&&(this._stream.pause(),!0)},m.prototype.resume=function(){return!!d.prototype.resume.call(this)&&(this._upstreamEnded?this.end():this._stream.resume(),!0)},u.exports=m},{"../stream/GenericWorker":28,"../utils":32}],13:[function(s,u,c){var f=s("readable-stream").Readable;function d(m,h,p){f.call(this,h),this._helper=m;var v=this;m.on("data",function(A,_){v.push(A)||v._helper.pause(),p&&p(_)}).on("error",function(A){v.emit("error",A)}).on("end",function(){v.push(null)})}s("../utils").inherits(d,f),d.prototype._read=function(){this._helper.resume()},u.exports=d},{"../utils":32,"readable-stream":16}],14:[function(s,u,c){u.exports={isNode:typeof Buffer<"u",newBufferFrom:function(f,d){if(Buffer.from&&Buffer.from!==Uint8Array.from)return Buffer.from(f,d);if(typeof f=="number")throw new Error('The "data" argument must not be a number');return new Buffer(f,d)},allocBuffer:function(f){if(Buffer.alloc)return Buffer.alloc(f);var d=new Buffer(f);return d.fill(0),d},isBuffer:function(f){return Buffer.isBuffer(f)},isStream:function(f){return f&&typeof f.on=="function"&&typeof f.pause=="function"&&typeof f.resume=="function"}}},{}],15:[function(s,u,c){function f(L,Z,B){var te,V=m.getTypeOf(Z),ce=m.extend(B||{},v);ce.date=ce.date||new Date,ce.compression!==null&&(ce.compression=ce.compression.toUpperCase()),typeof ce.unixPermissions=="string"&&(ce.unixPermissions=parseInt(ce.unixPermissions,8)),ce.unixPermissions&&16384&ce.unixPermissions&&(ce.dir=!0),ce.dosPermissions&&16&ce.dosPermissions&&(ce.dir=!0),ce.dir&&(L=x(L)),ce.createFolders&&(te=q(L))&&w.call(this,te,!0);var Ae=V==="string"&&ce.binary===!1&&ce.base64===!1;B&&B.binary!==void 0||(ce.binary=!Ae),(Z instanceof A&&Z.uncompressedSize===0||ce.dir||!Z||Z.length===0)&&(ce.base64=!1,ce.binary=!0,Z="",ce.compression="STORE",V="string");var D=null;D=Z instanceof A||Z instanceof h?Z:E.isNode&&E.isStream(Z)?new S(L,Z):m.prepareContent(L,Z,ce.binary,ce.optimizedBinaryString,ce.base64);var $=new _(L,D,ce);this.files[L]=$}var d=s("./utf8"),m=s("./utils"),h=s("./stream/GenericWorker"),p=s("./stream/StreamHelper"),v=s("./defaults"),A=s("./compressedObject"),_=s("./zipObject"),b=s("./generate"),E=s("./nodejsUtils"),S=s("./nodejs/NodejsStreamInputAdapter"),q=function(L){L.slice(-1)==="/"&&(L=L.substring(0,L.length-1));var Z=L.lastIndexOf("/");return 0<Z?L.substring(0,Z):""},x=function(L){return L.slice(-1)!=="/"&&(L+="/"),L},w=function(L,Z){return Z=Z!==void 0?Z:v.createFolders,L=x(L),this.files[L]||f.call(this,L,null,{dir:!0,createFolders:Z}),this.files[L]};function J(L){return Object.prototype.toString.call(L)==="[object RegExp]"}var M={load:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},forEach:function(L){var Z,B,te;for(Z in this.files)te=this.files[Z],(B=Z.slice(this.root.length,Z.length))&&Z.slice(0,this.root.length)===this.root&&L(B,te)},filter:function(L){var Z=[];return this.forEach(function(B,te){L(B,te)&&Z.push(te)}),Z},file:function(L,Z,B){if(arguments.length!==1)return L=this.root+L,f.call(this,L,Z,B),this;if(J(L)){var te=L;return this.filter(function(ce,Ae){return!Ae.dir&&te.test(ce)})}var V=this.files[this.root+L];return V&&!V.dir?V:null},folder:function(L){if(!L)return this;if(J(L))return this.filter(function(V,ce){return ce.dir&&L.test(V)});var Z=this.root+L,B=w.call(this,Z),te=this.clone();return te.root=B.name,te},remove:function(L){L=this.root+L;var Z=this.files[L];if(Z||(L.slice(-1)!=="/"&&(L+="/"),Z=this.files[L]),Z&&!Z.dir)delete this.files[L];else for(var B=this.filter(function(V,ce){return ce.name.slice(0,L.length)===L}),te=0;te<B.length;te++)delete this.files[B[te].name];return this},generate:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},generateInternalStream:function(L){var Z,B={};try{if((B=m.extend(L||{},{streamFiles:!1,compression:"STORE",compressionOptions:null,type:"",platform:"DOS",comment:null,mimeType:"application/zip",encodeFileName:d.utf8encode})).type=B.type.toLowerCase(),B.compression=B.compression.toUpperCase(),B.type==="binarystring"&&(B.type="string"),!B.type)throw new Error("No output type specified.");m.checkSupport(B.type),B.platform!=="darwin"&&B.platform!=="freebsd"&&B.platform!=="linux"&&B.platform!=="sunos"||(B.platform="UNIX"),B.platform==="win32"&&(B.platform="DOS");var te=B.comment||this.comment||"";Z=b.generateWorker(this,B,te)}catch(V){(Z=new h("error")).error(V)}return new p(Z,B.type||"string",B.mimeType)},generateAsync:function(L,Z){return this.generateInternalStream(L).accumulate(Z)},generateNodeStream:function(L,Z){return(L=L||{}).type||(L.type="nodebuffer"),this.generateInternalStream(L).toNodejsStream(Z)}};u.exports=M},{"./compressedObject":2,"./defaults":5,"./generate":9,"./nodejs/NodejsStreamInputAdapter":12,"./nodejsUtils":14,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31,"./utils":32,"./zipObject":35}],16:[function(s,u,c){u.exports=s("stream")},{stream:void 0}],17:[function(s,u,c){var f=s("./DataReader");function d(m){f.call(this,m);for(var h=0;h<this.data.length;h++)m[h]=255&m[h]}s("../utils").inherits(d,f),d.prototype.byteAt=function(m){return this.data[this.zero+m]},d.prototype.lastIndexOfSignature=function(m){for(var h=m.charCodeAt(0),p=m.charCodeAt(1),v=m.charCodeAt(2),A=m.charCodeAt(3),_=this.length-4;0<=_;--_)if(this.data[_]===h&&this.data[_+1]===p&&this.data[_+2]===v&&this.data[_+3]===A)return _-this.zero;return-1},d.prototype.readAndCheckSignature=function(m){var h=m.charCodeAt(0),p=m.charCodeAt(1),v=m.charCodeAt(2),A=m.charCodeAt(3),_=this.readData(4);return h===_[0]&&p===_[1]&&v===_[2]&&A===_[3]},d.prototype.readData=function(m){if(this.checkOffset(m),m===0)return[];var h=this.data.slice(this.zero+this.index,this.zero+this.index+m);return this.index+=m,h},u.exports=d},{"../utils":32,"./DataReader":18}],18:[function(s,u,c){var f=s("../utils");function d(m){this.data=m,this.length=m.length,this.index=0,this.zero=0}d.prototype={checkOffset:function(m){this.checkIndex(this.index+m)},checkIndex:function(m){if(this.length<this.zero+m||m<0)throw new Error("End of data reached (data length = "+this.length+", asked index = "+m+"). Corrupted zip ?")},setIndex:function(m){this.checkIndex(m),this.index=m},skip:function(m){this.setIndex(this.index+m)},byteAt:function(){},readInt:function(m){var h,p=0;for(this.checkOffset(m),h=this.index+m-1;h>=this.index;h--)p=(p<<8)+this.byteAt(h);return this.index+=m,p},readString:function(m){return f.transformTo("string",this.readData(m))},readData:function(){},lastIndexOfSignature:function(){},readAndCheckSignature:function(){},readDate:function(){var m=this.readInt(4);return new Date(Date.UTC(1980+(m>>25&127),(m>>21&15)-1,m>>16&31,m>>11&31,m>>5&63,(31&m)<<1))}},u.exports=d},{"../utils":32}],19:[function(s,u,c){var f=s("./Uint8ArrayReader");function d(m){f.call(this,m)}s("../utils").inherits(d,f),d.prototype.readData=function(m){this.checkOffset(m);var h=this.data.slice(this.zero+this.index,this.zero+this.index+m);return this.index+=m,h},u.exports=d},{"../utils":32,"./Uint8ArrayReader":21}],20:[function(s,u,c){var f=s("./DataReader");function d(m){f.call(this,m)}s("../utils").inherits(d,f),d.prototype.byteAt=function(m){return this.data.charCodeAt(this.zero+m)},d.prototype.lastIndexOfSignature=function(m){return this.data.lastIndexOf(m)-this.zero},d.prototype.readAndCheckSignature=function(m){return m===this.readData(4)},d.prototype.readData=function(m){this.checkOffset(m);var h=this.data.slice(this.zero+this.index,this.zero+this.index+m);return this.index+=m,h},u.exports=d},{"../utils":32,"./DataReader":18}],21:[function(s,u,c){var f=s("./ArrayReader");function d(m){f.call(this,m)}s("../utils").inherits(d,f),d.prototype.readData=function(m){if(this.checkOffset(m),m===0)return new Uint8Array(0);var h=this.data.subarray(this.zero+this.index,this.zero+this.index+m);return this.index+=m,h},u.exports=d},{"../utils":32,"./ArrayReader":17}],22:[function(s,u,c){var f=s("../utils"),d=s("../support"),m=s("./ArrayReader"),h=s("./StringReader"),p=s("./NodeBufferReader"),v=s("./Uint8ArrayReader");u.exports=function(A){var _=f.getTypeOf(A);return f.checkSupport(_),_!=="string"||d.uint8array?_==="nodebuffer"?new p(A):d.uint8array?new v(f.transformTo("uint8array",A)):new m(f.transformTo("array",A)):new h(A)}},{"../support":30,"../utils":32,"./ArrayReader":17,"./NodeBufferReader":19,"./StringReader":20,"./Uint8ArrayReader":21}],23:[function(s,u,c){c.LOCAL_FILE_HEADER="PK",c.CENTRAL_FILE_HEADER="PK",c.CENTRAL_DIRECTORY_END="PK",c.ZIP64_CENTRAL_DIRECTORY_LOCATOR="PK\x07",c.ZIP64_CENTRAL_DIRECTORY_END="PK",c.DATA_DESCRIPTOR="PK\x07\b"},{}],24:[function(s,u,c){var f=s("./GenericWorker"),d=s("../utils");function m(h){f.call(this,"ConvertWorker to "+h),this.destType=h}d.inherits(m,f),m.prototype.processChunk=function(h){this.push({data:d.transformTo(this.destType,h.data),meta:h.meta})},u.exports=m},{"../utils":32,"./GenericWorker":28}],25:[function(s,u,c){var f=s("./GenericWorker"),d=s("../crc32");function m(){f.call(this,"Crc32Probe"),this.withStreamInfo("crc32",0)}s("../utils").inherits(m,f),m.prototype.processChunk=function(h){this.streamInfo.crc32=d(h.data,this.streamInfo.crc32||0),this.push(h)},u.exports=m},{"../crc32":4,"../utils":32,"./GenericWorker":28}],26:[function(s,u,c){var f=s("../utils"),d=s("./GenericWorker");function m(h){d.call(this,"DataLengthProbe for "+h),this.propName=h,this.withStreamInfo(h,0)}f.inherits(m,d),m.prototype.processChunk=function(h){if(h){var p=this.streamInfo[this.propName]||0;this.streamInfo[this.propName]=p+h.data.length}d.prototype.processChunk.call(this,h)},u.exports=m},{"../utils":32,"./GenericWorker":28}],27:[function(s,u,c){var f=s("../utils"),d=s("./GenericWorker");function m(h){d.call(this,"DataWorker");var p=this;this.dataIsReady=!1,this.index=0,this.max=0,this.data=null,this.type="",this._tickScheduled=!1,h.then(function(v){p.dataIsReady=!0,p.data=v,p.max=v&&v.length||0,p.type=f.getTypeOf(v),p.isPaused||p._tickAndRepeat()},function(v){p.error(v)})}f.inherits(m,d),m.prototype.cleanUp=function(){d.prototype.cleanUp.call(this),this.data=null},m.prototype.resume=function(){return!!d.prototype.resume.call(this)&&(!this._tickScheduled&&this.dataIsReady&&(this._tickScheduled=!0,f.delay(this._tickAndRepeat,[],this)),!0)},m.prototype._tickAndRepeat=function(){this._tickScheduled=!1,this.isPaused||this.isFinished||(this._tick(),this.isFinished||(f.delay(this._tickAndRepeat,[],this),this._tickScheduled=!0))},m.prototype._tick=function(){if(this.isPaused||this.isFinished)return!1;var h=null,p=Math.min(this.max,this.index+16384);if(this.index>=this.max)return this.end();switch(this.type){case"string":h=this.data.substring(this.index,p);break;case"uint8array":h=this.data.subarray(this.index,p);break;case"array":case"nodebuffer":h=this.data.slice(this.index,p)}return this.index=p,this.push({data:h,meta:{percent:this.max?this.index/this.max*100:0}})},u.exports=m},{"../utils":32,"./GenericWorker":28}],28:[function(s,u,c){function f(d){this.name=d||"default",this.streamInfo={},this.generatedError=null,this.extraStreamInfo={},this.isPaused=!0,this.isFinished=!1,this.isLocked=!1,this._listeners={data:[],end:[],error:[]},this.previous=null}f.prototype={push:function(d){this.emit("data",d)},end:function(){if(this.isFinished)return!1;this.flush();try{this.emit("end"),this.cleanUp(),this.isFinished=!0}catch(d){this.emit("error",d)}return!0},error:function(d){return!this.isFinished&&(this.isPaused?this.generatedError=d:(this.isFinished=!0,this.emit("error",d),this.previous&&this.previous.error(d),this.cleanUp()),!0)},on:function(d,m){return this._listeners[d].push(m),this},cleanUp:function(){this.streamInfo=this.generatedError=this.extraStreamInfo=null,this._listeners=[]},emit:function(d,m){if(this._listeners[d])for(var h=0;h<this._listeners[d].length;h++)this._listeners[d][h].call(this,m)},pipe:function(d){return d.registerPrevious(this)},registerPrevious:function(d){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.streamInfo=d.streamInfo,this.mergeStreamInfo(),this.previous=d;var m=this;return d.on("data",function(h){m.processChunk(h)}),d.on("end",function(){m.end()}),d.on("error",function(h){m.error(h)}),this},pause:function(){return!this.isPaused&&!this.isFinished&&(this.isPaused=!0,this.previous&&this.previous.pause(),!0)},resume:function(){if(!this.isPaused||this.isFinished)return!1;var d=this.isPaused=!1;return this.generatedError&&(this.error(this.generatedError),d=!0),this.previous&&this.previous.resume(),!d},flush:function(){},processChunk:function(d){this.push(d)},withStreamInfo:function(d,m){return this.extraStreamInfo[d]=m,this.mergeStreamInfo(),this},mergeStreamInfo:function(){for(var d in this.extraStreamInfo)Object.prototype.hasOwnProperty.call(this.extraStreamInfo,d)&&(this.streamInfo[d]=this.extraStreamInfo[d])},lock:function(){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.isLocked=!0,this.previous&&this.previous.lock()},toString:function(){var d="Worker "+this.name;return this.previous?this.previous+" -> "+d:d}},u.exports=f},{}],29:[function(s,u,c){var f=s("../utils"),d=s("./ConvertWorker"),m=s("./GenericWorker"),h=s("../base64"),p=s("../support"),v=s("../external"),A=null;if(p.nodestream)try{A=s("../nodejs/NodejsStreamOutputAdapter")}catch{}function _(E,S){return new v.Promise(function(q,x){var w=[],J=E._internalType,M=E._outputType,L=E._mimeType;E.on("data",function(Z,B){w.push(Z),S&&S(B)}).on("error",function(Z){w=[],x(Z)}).on("end",function(){try{var Z=(function(B,te,V){switch(B){case"blob":return f.newBlob(f.transformTo("arraybuffer",te),V);case"base64":return h.encode(te);default:return f.transformTo(B,te)}})(M,(function(B,te){var V,ce=0,Ae=null,D=0;for(V=0;V<te.length;V++)D+=te[V].length;switch(B){case"string":return te.join("");case"array":return Array.prototype.concat.apply([],te);case"uint8array":for(Ae=new Uint8Array(D),V=0;V<te.length;V++)Ae.set(te[V],ce),ce+=te[V].length;return Ae;case"nodebuffer":return Buffer.concat(te);default:throw new Error("concat : unsupported type '"+B+"'")}})(J,w),L);q(Z)}catch(B){x(B)}w=[]}).resume()})}function b(E,S,q){var x=S;switch(S){case"blob":case"arraybuffer":x="uint8array";break;case"base64":x="string"}try{this._internalType=x,this._outputType=S,this._mimeType=q,f.checkSupport(x),this._worker=E.pipe(new d(x)),E.lock()}catch(w){this._worker=new m("error"),this._worker.error(w)}}b.prototype={accumulate:function(E){return _(this,E)},on:function(E,S){var q=this;return E==="data"?this._worker.on(E,function(x){S.call(q,x.data,x.meta)}):this._worker.on(E,function(){f.delay(S,arguments,q)}),this},resume:function(){return f.delay(this._worker.resume,[],this._worker),this},pause:function(){return this._worker.pause(),this},toNodejsStream:function(E){if(f.checkSupport("nodestream"),this._outputType!=="nodebuffer")throw new Error(this._outputType+" is not supported by this method");return new A(this,{objectMode:this._outputType!=="nodebuffer"},E)}},u.exports=b},{"../base64":1,"../external":6,"../nodejs/NodejsStreamOutputAdapter":13,"../support":30,"../utils":32,"./ConvertWorker":24,"./GenericWorker":28}],30:[function(s,u,c){if(c.base64=!0,c.array=!0,c.string=!0,c.arraybuffer=typeof ArrayBuffer<"u"&&typeof Uint8Array<"u",c.nodebuffer=typeof Buffer<"u",c.uint8array=typeof Uint8Array<"u",typeof ArrayBuffer>"u")c.blob=!1;else{var f=new ArrayBuffer(0);try{c.blob=new Blob([f],{type:"application/zip"}).size===0}catch{try{var d=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);d.append(f),c.blob=d.getBlob("application/zip").size===0}catch{c.blob=!1}}}try{c.nodestream=!!s("readable-stream").Readable}catch{c.nodestream=!1}},{"readable-stream":16}],31:[function(s,u,c){for(var f=s("./utils"),d=s("./support"),m=s("./nodejsUtils"),h=s("./stream/GenericWorker"),p=new Array(256),v=0;v<256;v++)p[v]=252<=v?6:248<=v?5:240<=v?4:224<=v?3:192<=v?2:1;p[254]=p[254]=1;function A(){h.call(this,"utf-8 decode"),this.leftOver=null}function _(){h.call(this,"utf-8 encode")}c.utf8encode=function(b){return d.nodebuffer?m.newBufferFrom(b,"utf-8"):(function(E){var S,q,x,w,J,M=E.length,L=0;for(w=0;w<M;w++)(64512&(q=E.charCodeAt(w)))==55296&&w+1<M&&(64512&(x=E.charCodeAt(w+1)))==56320&&(q=65536+(q-55296<<10)+(x-56320),w++),L+=q<128?1:q<2048?2:q<65536?3:4;for(S=d.uint8array?new Uint8Array(L):new Array(L),w=J=0;J<L;w++)(64512&(q=E.charCodeAt(w)))==55296&&w+1<M&&(64512&(x=E.charCodeAt(w+1)))==56320&&(q=65536+(q-55296<<10)+(x-56320),w++),q<128?S[J++]=q:(q<2048?S[J++]=192|q>>>6:(q<65536?S[J++]=224|q>>>12:(S[J++]=240|q>>>18,S[J++]=128|q>>>12&63),S[J++]=128|q>>>6&63),S[J++]=128|63&q);return S})(b)},c.utf8decode=function(b){return d.nodebuffer?f.transformTo("nodebuffer",b).toString("utf-8"):(function(E){var S,q,x,w,J=E.length,M=new Array(2*J);for(S=q=0;S<J;)if((x=E[S++])<128)M[q++]=x;else if(4<(w=p[x]))M[q++]=65533,S+=w-1;else{for(x&=w===2?31:w===3?15:7;1<w&&S<J;)x=x<<6|63&E[S++],w--;1<w?M[q++]=65533:x<65536?M[q++]=x:(x-=65536,M[q++]=55296|x>>10&1023,M[q++]=56320|1023&x)}return M.length!==q&&(M.subarray?M=M.subarray(0,q):M.length=q),f.applyFromCharCode(M)})(b=f.transformTo(d.uint8array?"uint8array":"array",b))},f.inherits(A,h),A.prototype.processChunk=function(b){var E=f.transformTo(d.uint8array?"uint8array":"array",b.data);if(this.leftOver&&this.leftOver.length){if(d.uint8array){var S=E;(E=new Uint8Array(S.length+this.leftOver.length)).set(this.leftOver,0),E.set(S,this.leftOver.length)}else E=this.leftOver.concat(E);this.leftOver=null}var q=(function(w,J){var M;for((J=J||w.length)>w.length&&(J=w.length),M=J-1;0<=M&&(192&w[M])==128;)M--;return M<0||M===0?J:M+p[w[M]]>J?M:J})(E),x=E;q!==E.length&&(d.uint8array?(x=E.subarray(0,q),this.leftOver=E.subarray(q,E.length)):(x=E.slice(0,q),this.leftOver=E.slice(q,E.length))),this.push({data:c.utf8decode(x),meta:b.meta})},A.prototype.flush=function(){this.leftOver&&this.leftOver.length&&(this.push({data:c.utf8decode(this.leftOver),meta:{}}),this.leftOver=null)},c.Utf8DecodeWorker=A,f.inherits(_,h),_.prototype.processChunk=function(b){this.push({data:c.utf8encode(b.data),meta:b.meta})},c.Utf8EncodeWorker=_},{"./nodejsUtils":14,"./stream/GenericWorker":28,"./support":30,"./utils":32}],32:[function(s,u,c){var f=s("./support"),d=s("./base64"),m=s("./nodejsUtils"),h=s("./external");function p(S){return S}function v(S,q){for(var x=0;x<S.length;++x)q[x]=255&S.charCodeAt(x);return q}s("setimmediate"),c.newBlob=function(S,q){c.checkSupport("blob");try{return new Blob([S],{type:q})}catch{try{var x=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);return x.append(S),x.getBlob(q)}catch{throw new Error("Bug : can't construct the Blob.")}}};var A={stringifyByChunk:function(S,q,x){var w=[],J=0,M=S.length;if(M<=x)return String.fromCharCode.apply(null,S);for(;J<M;)q==="array"||q==="nodebuffer"?w.push(String.fromCharCode.apply(null,S.slice(J,Math.min(J+x,M)))):w.push(String.fromCharCode.apply(null,S.subarray(J,Math.min(J+x,M)))),J+=x;return w.join("")},stringifyByChar:function(S){for(var q="",x=0;x<S.length;x++)q+=String.fromCharCode(S[x]);return q},applyCanBeUsed:{uint8array:(function(){try{return f.uint8array&&String.fromCharCode.apply(null,new Uint8Array(1)).length===1}catch{return!1}})(),nodebuffer:(function(){try{return f.nodebuffer&&String.fromCharCode.apply(null,m.allocBuffer(1)).length===1}catch{return!1}})()}};function _(S){var q=65536,x=c.getTypeOf(S),w=!0;if(x==="uint8array"?w=A.applyCanBeUsed.uint8array:x==="nodebuffer"&&(w=A.applyCanBeUsed.nodebuffer),w)for(;1<q;)try{return A.stringifyByChunk(S,x,q)}catch{q=Math.floor(q/2)}return A.stringifyByChar(S)}function b(S,q){for(var x=0;x<S.length;x++)q[x]=S[x];return q}c.applyFromCharCode=_;var E={};E.string={string:p,array:function(S){return v(S,new Array(S.length))},arraybuffer:function(S){return E.string.uint8array(S).buffer},uint8array:function(S){return v(S,new Uint8Array(S.length))},nodebuffer:function(S){return v(S,m.allocBuffer(S.length))}},E.array={string:_,array:p,arraybuffer:function(S){return new Uint8Array(S).buffer},uint8array:function(S){return new Uint8Array(S)},nodebuffer:function(S){return m.newBufferFrom(S)}},E.arraybuffer={string:function(S){return _(new Uint8Array(S))},array:function(S){return b(new Uint8Array(S),new Array(S.byteLength))},arraybuffer:p,uint8array:function(S){return new Uint8Array(S)},nodebuffer:function(S){return m.newBufferFrom(new Uint8Array(S))}},E.uint8array={string:_,array:function(S){return b(S,new Array(S.length))},arraybuffer:function(S){return S.buffer},uint8array:p,nodebuffer:function(S){return m.newBufferFrom(S)}},E.nodebuffer={string:_,array:function(S){return b(S,new Array(S.length))},arraybuffer:function(S){return E.nodebuffer.uint8array(S).buffer},uint8array:function(S){return b(S,new Uint8Array(S.length))},nodebuffer:p},c.transformTo=function(S,q){if(q=q||"",!S)return q;c.checkSupport(S);var x=c.getTypeOf(q);return E[x][S](q)},c.resolve=function(S){for(var q=S.split("/"),x=[],w=0;w<q.length;w++){var J=q[w];J==="."||J===""&&w!==0&&w!==q.length-1||(J===".."?x.pop():x.push(J))}return x.join("/")},c.getTypeOf=function(S){if(typeof S=="string")return"string";var q=Object.prototype.toString.call(S);return q==="[object Array]"?"array":f.nodebuffer&&m.isBuffer(S)?"nodebuffer":f.uint8array&&q==="[object Uint8Array]"?"uint8array":f.arraybuffer&&q==="[object ArrayBuffer]"?"arraybuffer":void 0},c.checkSupport=function(S){if(!f[S.toLowerCase()])throw new Error(S+" is not supported by this platform")},c.MAX_VALUE_16BITS=65535,c.MAX_VALUE_32BITS=-1,c.pretty=function(S){var q,x,w="";for(x=0;x<(S||"").length;x++)w+="\\x"+((q=S.charCodeAt(x))<16?"0":"")+q.toString(16).toUpperCase();return w},c.delay=function(S,q,x){setImmediate(function(){S.apply(x||null,q||[])})},c.inherits=function(S,q){function x(){}x.prototype=q.prototype,S.prototype=new x},c.extend=function(){var S,q,x={};for(S=0;S<arguments.length;S++)for(q in arguments[S])Object.prototype.hasOwnProperty.call(arguments[S],q)&&x[q]===void 0&&(x[q]=arguments[S][q]);return x},c.prepareContent=function(S,q,x,w,J){return h.Promise.resolve(q).then(function(M){return f.blob&&(M instanceof Blob||["[object File]","[object Blob]"].indexOf(Object.prototype.toString.call(M))!==-1)?Blob.prototype.arrayBuffer!==void 0?M.arrayBuffer():typeof FileReader<"u"?new h.Promise(function(L,Z){var B=new FileReader;B.onload=function(te){L(te.target.result)},B.onerror=function(te){Z(te.target.error)},B.readAsArrayBuffer(M)}):h.Promise.reject(new Error(S+" is a Blob, but we have no way of reading it.")):M}).then(function(M){var L=c.getTypeOf(M);return L?(L==="arraybuffer"?M=c.transformTo("uint8array",M):L==="string"&&(J?M=d.decode(M):x&&w!==!0&&(M=(function(Z){return v(Z,f.uint8array?new Uint8Array(Z.length):new Array(Z.length))})(M))),M):h.Promise.reject(new Error("Can't read the data of '"+S+"'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"))})}},{"./base64":1,"./external":6,"./nodejsUtils":14,"./support":30,setimmediate:54}],33:[function(s,u,c){var f=s("./reader/readerFor"),d=s("./utils"),m=s("./signature"),h=s("./zipEntry"),p=s("./support");function v(A){this.files=[],this.loadOptions=A}v.prototype={checkSignature:function(A){if(!this.reader.readAndCheckSignature(A)){this.reader.index-=4;var _=this.reader.readString(4);throw new Error("Corrupted zip or bug: unexpected signature ("+d.pretty(_)+", expected "+d.pretty(A)+")")}},isSignature:function(A,_){var b=this.reader.index;this.reader.setIndex(A);var E=this.reader.readString(4)===_;return this.reader.setIndex(b),E},readBlockEndOfCentral:function(){this.diskNumber=this.reader.readInt(2),this.diskWithCentralDirStart=this.reader.readInt(2),this.centralDirRecordsOnThisDisk=this.reader.readInt(2),this.centralDirRecords=this.reader.readInt(2),this.centralDirSize=this.reader.readInt(4),this.centralDirOffset=this.reader.readInt(4),this.zipCommentLength=this.reader.readInt(2);var A=this.reader.readData(this.zipCommentLength),_=p.uint8array?"uint8array":"array",b=d.transformTo(_,A);this.zipComment=this.loadOptions.decodeFileName(b)},readBlockZip64EndOfCentral:function(){this.zip64EndOfCentralSize=this.reader.readInt(8),this.reader.skip(4),this.diskNumber=this.reader.readInt(4),this.diskWithCentralDirStart=this.reader.readInt(4),this.centralDirRecordsOnThisDisk=this.reader.readInt(8),this.centralDirRecords=this.reader.readInt(8),this.centralDirSize=this.reader.readInt(8),this.centralDirOffset=this.reader.readInt(8),this.zip64ExtensibleData={};for(var A,_,b,E=this.zip64EndOfCentralSize-44;0<E;)A=this.reader.readInt(2),_=this.reader.readInt(4),b=this.reader.readData(_),this.zip64ExtensibleData[A]={id:A,length:_,value:b}},readBlockZip64EndOfCentralLocator:function(){if(this.diskWithZip64CentralDirStart=this.reader.readInt(4),this.relativeOffsetEndOfZip64CentralDir=this.reader.readInt(8),this.disksCount=this.reader.readInt(4),1<this.disksCount)throw new Error("Multi-volumes zip are not supported")},readLocalFiles:function(){var A,_;for(A=0;A<this.files.length;A++)_=this.files[A],this.reader.setIndex(_.localHeaderOffset),this.checkSignature(m.LOCAL_FILE_HEADER),_.readLocalPart(this.reader),_.handleUTF8(),_.processAttributes()},readCentralDir:function(){var A;for(this.reader.setIndex(this.centralDirOffset);this.reader.readAndCheckSignature(m.CENTRAL_FILE_HEADER);)(A=new h({zip64:this.zip64},this.loadOptions)).readCentralPart(this.reader),this.files.push(A);if(this.centralDirRecords!==this.files.length&&this.centralDirRecords!==0&&this.files.length===0)throw new Error("Corrupted zip or bug: expected "+this.centralDirRecords+" records in central dir, got "+this.files.length)},readEndOfCentral:function(){var A=this.reader.lastIndexOfSignature(m.CENTRAL_DIRECTORY_END);if(A<0)throw this.isSignature(0,m.LOCAL_FILE_HEADER)?new Error("Corrupted zip: can't find end of central directory"):new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html");this.reader.setIndex(A);var _=A;if(this.checkSignature(m.CENTRAL_DIRECTORY_END),this.readBlockEndOfCentral(),this.diskNumber===d.MAX_VALUE_16BITS||this.diskWithCentralDirStart===d.MAX_VALUE_16BITS||this.centralDirRecordsOnThisDisk===d.MAX_VALUE_16BITS||this.centralDirRecords===d.MAX_VALUE_16BITS||this.centralDirSize===d.MAX_VALUE_32BITS||this.centralDirOffset===d.MAX_VALUE_32BITS){if(this.zip64=!0,(A=this.reader.lastIndexOfSignature(m.ZIP64_CENTRAL_DIRECTORY_LOCATOR))<0)throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");if(this.reader.setIndex(A),this.checkSignature(m.ZIP64_CENTRAL_DIRECTORY_LOCATOR),this.readBlockZip64EndOfCentralLocator(),!this.isSignature(this.relativeOffsetEndOfZip64CentralDir,m.ZIP64_CENTRAL_DIRECTORY_END)&&(this.relativeOffsetEndOfZip64CentralDir=this.reader.lastIndexOfSignature(m.ZIP64_CENTRAL_DIRECTORY_END),this.relativeOffsetEndOfZip64CentralDir<0))throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir),this.checkSignature(m.ZIP64_CENTRAL_DIRECTORY_END),this.readBlockZip64EndOfCentral()}var b=this.centralDirOffset+this.centralDirSize;this.zip64&&(b+=20,b+=12+this.zip64EndOfCentralSize);var E=_-b;if(0<E)this.isSignature(_,m.CENTRAL_FILE_HEADER)||(this.reader.zero=E);else if(E<0)throw new Error("Corrupted zip: missing "+Math.abs(E)+" bytes.")},prepareReader:function(A){this.reader=f(A)},load:function(A){this.prepareReader(A),this.readEndOfCentral(),this.readCentralDir(),this.readLocalFiles()}},u.exports=v},{"./reader/readerFor":22,"./signature":23,"./support":30,"./utils":32,"./zipEntry":34}],34:[function(s,u,c){var f=s("./reader/readerFor"),d=s("./utils"),m=s("./compressedObject"),h=s("./crc32"),p=s("./utf8"),v=s("./compressions"),A=s("./support");function _(b,E){this.options=b,this.loadOptions=E}_.prototype={isEncrypted:function(){return(1&this.bitFlag)==1},useUTF8:function(){return(2048&this.bitFlag)==2048},readLocalPart:function(b){var E,S;if(b.skip(22),this.fileNameLength=b.readInt(2),S=b.readInt(2),this.fileName=b.readData(this.fileNameLength),b.skip(S),this.compressedSize===-1||this.uncompressedSize===-1)throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");if((E=(function(q){for(var x in v)if(Object.prototype.hasOwnProperty.call(v,x)&&v[x].magic===q)return v[x];return null})(this.compressionMethod))===null)throw new Error("Corrupted zip : compression "+d.pretty(this.compressionMethod)+" unknown (inner file : "+d.transformTo("string",this.fileName)+")");this.decompressed=new m(this.compressedSize,this.uncompressedSize,this.crc32,E,b.readData(this.compressedSize))},readCentralPart:function(b){this.versionMadeBy=b.readInt(2),b.skip(2),this.bitFlag=b.readInt(2),this.compressionMethod=b.readString(2),this.date=b.readDate(),this.crc32=b.readInt(4),this.compressedSize=b.readInt(4),this.uncompressedSize=b.readInt(4);var E=b.readInt(2);if(this.extraFieldsLength=b.readInt(2),this.fileCommentLength=b.readInt(2),this.diskNumberStart=b.readInt(2),this.internalFileAttributes=b.readInt(2),this.externalFileAttributes=b.readInt(4),this.localHeaderOffset=b.readInt(4),this.isEncrypted())throw new Error("Encrypted zip are not supported");b.skip(E),this.readExtraFields(b),this.parseZIP64ExtraField(b),this.fileComment=b.readData(this.fileCommentLength)},processAttributes:function(){this.unixPermissions=null,this.dosPermissions=null;var b=this.versionMadeBy>>8;this.dir=!!(16&this.externalFileAttributes),b==0&&(this.dosPermissions=63&this.externalFileAttributes),b==3&&(this.unixPermissions=this.externalFileAttributes>>16&65535),this.dir||this.fileNameStr.slice(-1)!=="/"||(this.dir=!0)},parseZIP64ExtraField:function(){if(this.extraFields[1]){var b=f(this.extraFields[1].value);this.uncompressedSize===d.MAX_VALUE_32BITS&&(this.uncompressedSize=b.readInt(8)),this.compressedSize===d.MAX_VALUE_32BITS&&(this.compressedSize=b.readInt(8)),this.localHeaderOffset===d.MAX_VALUE_32BITS&&(this.localHeaderOffset=b.readInt(8)),this.diskNumberStart===d.MAX_VALUE_32BITS&&(this.diskNumberStart=b.readInt(4))}},readExtraFields:function(b){var E,S,q,x=b.index+this.extraFieldsLength;for(this.extraFields||(this.extraFields={});b.index+4<x;)E=b.readInt(2),S=b.readInt(2),q=b.readData(S),this.extraFields[E]={id:E,length:S,value:q};b.setIndex(x)},handleUTF8:function(){var b=A.uint8array?"uint8array":"array";if(this.useUTF8())this.fileNameStr=p.utf8decode(this.fileName),this.fileCommentStr=p.utf8decode(this.fileComment);else{var E=this.findExtraFieldUnicodePath();if(E!==null)this.fileNameStr=E;else{var S=d.transformTo(b,this.fileName);this.fileNameStr=this.loadOptions.decodeFileName(S)}var q=this.findExtraFieldUnicodeComment();if(q!==null)this.fileCommentStr=q;else{var x=d.transformTo(b,this.fileComment);this.fileCommentStr=this.loadOptions.decodeFileName(x)}}},findExtraFieldUnicodePath:function(){var b=this.extraFields[28789];if(b){var E=f(b.value);return E.readInt(1)!==1||h(this.fileName)!==E.readInt(4)?null:p.utf8decode(E.readData(b.length-5))}return null},findExtraFieldUnicodeComment:function(){var b=this.extraFields[25461];if(b){var E=f(b.value);return E.readInt(1)!==1||h(this.fileComment)!==E.readInt(4)?null:p.utf8decode(E.readData(b.length-5))}return null}},u.exports=_},{"./compressedObject":2,"./compressions":3,"./crc32":4,"./reader/readerFor":22,"./support":30,"./utf8":31,"./utils":32}],35:[function(s,u,c){function f(E,S,q){this.name=E,this.dir=q.dir,this.date=q.date,this.comment=q.comment,this.unixPermissions=q.unixPermissions,this.dosPermissions=q.dosPermissions,this._data=S,this._dataBinary=q.binary,this.options={compression:q.compression,compressionOptions:q.compressionOptions}}var d=s("./stream/StreamHelper"),m=s("./stream/DataWorker"),h=s("./utf8"),p=s("./compressedObject"),v=s("./stream/GenericWorker");f.prototype={internalStream:function(E){var S=null,q="string";try{if(!E)throw new Error("No output type specified.");var x=(q=E.toLowerCase())==="string"||q==="text";q!=="binarystring"&&q!=="text"||(q="string"),S=this._decompressWorker();var w=!this._dataBinary;w&&!x&&(S=S.pipe(new h.Utf8EncodeWorker)),!w&&x&&(S=S.pipe(new h.Utf8DecodeWorker))}catch(J){(S=new v("error")).error(J)}return new d(S,q,"")},async:function(E,S){return this.internalStream(E).accumulate(S)},nodeStream:function(E,S){return this.internalStream(E||"nodebuffer").toNodejsStream(S)},_compressWorker:function(E,S){if(this._data instanceof p&&this._data.compression.magic===E.magic)return this._data.getCompressedWorker();var q=this._decompressWorker();return this._dataBinary||(q=q.pipe(new h.Utf8EncodeWorker)),p.createWorkerFrom(q,E,S)},_decompressWorker:function(){return this._data instanceof p?this._data.getContentWorker():this._data instanceof v?this._data:new m(this._data)}};for(var A=["asText","asBinary","asNodeBuffer","asUint8Array","asArrayBuffer"],_=function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},b=0;b<A.length;b++)f.prototype[A[b]]=_;u.exports=f},{"./compressedObject":2,"./stream/DataWorker":27,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31}],36:[function(s,u,c){(function(f){var d,m,h=f.MutationObserver||f.WebKitMutationObserver;if(h){var p=0,v=new h(E),A=f.document.createTextNode("");v.observe(A,{characterData:!0}),d=function(){A.data=p=++p%2}}else if(f.setImmediate||f.MessageChannel===void 0)d="document"in f&&"onreadystatechange"in f.document.createElement("script")?function(){var S=f.document.createElement("script");S.onreadystatechange=function(){E(),S.onreadystatechange=null,S.parentNode.removeChild(S),S=null},f.document.documentElement.appendChild(S)}:function(){setTimeout(E,0)};else{var _=new f.MessageChannel;_.port1.onmessage=E,d=function(){_.port2.postMessage(0)}}var b=[];function E(){var S,q;m=!0;for(var x=b.length;x;){for(q=b,b=[],S=-1;++S<x;)q[S]();x=b.length}m=!1}u.exports=function(S){b.push(S)!==1||m||d()}}).call(this,typeof ua<"u"?ua:typeof self<"u"?self:typeof window<"u"?window:{})},{}],37:[function(s,u,c){var f=s("immediate");function d(){}var m={},h=["REJECTED"],p=["FULFILLED"],v=["PENDING"];function A(x){if(typeof x!="function")throw new TypeError("resolver must be a function");this.state=v,this.queue=[],this.outcome=void 0,x!==d&&S(this,x)}function _(x,w,J){this.promise=x,typeof w=="function"&&(this.onFulfilled=w,this.callFulfilled=this.otherCallFulfilled),typeof J=="function"&&(this.onRejected=J,this.callRejected=this.otherCallRejected)}function b(x,w,J){f(function(){var M;try{M=w(J)}catch(L){return m.reject(x,L)}M===x?m.reject(x,new TypeError("Cannot resolve promise with itself")):m.resolve(x,M)})}function E(x){var w=x&&x.then;if(x&&(typeof x=="object"||typeof x=="function")&&typeof w=="function")return function(){w.apply(x,arguments)}}function S(x,w){var J=!1;function M(B){J||(J=!0,m.reject(x,B))}function L(B){J||(J=!0,m.resolve(x,B))}var Z=q(function(){w(L,M)});Z.status==="error"&&M(Z.value)}function q(x,w){var J={};try{J.value=x(w),J.status="success"}catch(M){J.status="error",J.value=M}return J}(u.exports=A).prototype.finally=function(x){if(typeof x!="function")return this;var w=this.constructor;return this.then(function(J){return w.resolve(x()).then(function(){return J})},function(J){return w.resolve(x()).then(function(){throw J})})},A.prototype.catch=function(x){return this.then(null,x)},A.prototype.then=function(x,w){if(typeof x!="function"&&this.state===p||typeof w!="function"&&this.state===h)return this;var J=new this.constructor(d);return this.state!==v?b(J,this.state===p?x:w,this.outcome):this.queue.push(new _(J,x,w)),J},_.prototype.callFulfilled=function(x){m.resolve(this.promise,x)},_.prototype.otherCallFulfilled=function(x){b(this.promise,this.onFulfilled,x)},_.prototype.callRejected=function(x){m.reject(this.promise,x)},_.prototype.otherCallRejected=function(x){b(this.promise,this.onRejected,x)},m.resolve=function(x,w){var J=q(E,w);if(J.status==="error")return m.reject(x,J.value);var M=J.value;if(M)S(x,M);else{x.state=p,x.outcome=w;for(var L=-1,Z=x.queue.length;++L<Z;)x.queue[L].callFulfilled(w)}return x},m.reject=function(x,w){x.state=h,x.outcome=w;for(var J=-1,M=x.queue.length;++J<M;)x.queue[J].callRejected(w);return x},A.resolve=function(x){return x instanceof this?x:m.resolve(new this(d),x)},A.reject=function(x){var w=new this(d);return m.reject(w,x)},A.all=function(x){var w=this;if(Object.prototype.toString.call(x)!=="[object Array]")return this.reject(new TypeError("must be an array"));var J=x.length,M=!1;if(!J)return this.resolve([]);for(var L=new Array(J),Z=0,B=-1,te=new this(d);++B<J;)V(x[B],B);return te;function V(ce,Ae){w.resolve(ce).then(function(D){L[Ae]=D,++Z!==J||M||(M=!0,m.resolve(te,L))},function(D){M||(M=!0,m.reject(te,D))})}},A.race=function(x){var w=this;if(Object.prototype.toString.call(x)!=="[object Array]")return this.reject(new TypeError("must be an array"));var J=x.length,M=!1;if(!J)return this.resolve([]);for(var L=-1,Z=new this(d);++L<J;)B=x[L],w.resolve(B).then(function(te){M||(M=!0,m.resolve(Z,te))},function(te){M||(M=!0,m.reject(Z,te))});var B;return Z}},{immediate:36}],38:[function(s,u,c){var f={};(0,s("./lib/utils/common").assign)(f,s("./lib/deflate"),s("./lib/inflate"),s("./lib/zlib/constants")),u.exports=f},{"./lib/deflate":39,"./lib/inflate":40,"./lib/utils/common":41,"./lib/zlib/constants":44}],39:[function(s,u,c){var f=s("./zlib/deflate"),d=s("./utils/common"),m=s("./utils/strings"),h=s("./zlib/messages"),p=s("./zlib/zstream"),v=Object.prototype.toString,A=0,_=-1,b=0,E=8;function S(x){if(!(this instanceof S))return new S(x);this.options=d.assign({level:_,method:E,chunkSize:16384,windowBits:15,memLevel:8,strategy:b,to:""},x||{});var w=this.options;w.raw&&0<w.windowBits?w.windowBits=-w.windowBits:w.gzip&&0<w.windowBits&&w.windowBits<16&&(w.windowBits+=16),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new p,this.strm.avail_out=0;var J=f.deflateInit2(this.strm,w.level,w.method,w.windowBits,w.memLevel,w.strategy);if(J!==A)throw new Error(h[J]);if(w.header&&f.deflateSetHeader(this.strm,w.header),w.dictionary){var M;if(M=typeof w.dictionary=="string"?m.string2buf(w.dictionary):v.call(w.dictionary)==="[object ArrayBuffer]"?new Uint8Array(w.dictionary):w.dictionary,(J=f.deflateSetDictionary(this.strm,M))!==A)throw new Error(h[J]);this._dict_set=!0}}function q(x,w){var J=new S(w);if(J.push(x,!0),J.err)throw J.msg||h[J.err];return J.result}S.prototype.push=function(x,w){var J,M,L=this.strm,Z=this.options.chunkSize;if(this.ended)return!1;M=w===~~w?w:w===!0?4:0,typeof x=="string"?L.input=m.string2buf(x):v.call(x)==="[object ArrayBuffer]"?L.input=new Uint8Array(x):L.input=x,L.next_in=0,L.avail_in=L.input.length;do{if(L.avail_out===0&&(L.output=new d.Buf8(Z),L.next_out=0,L.avail_out=Z),(J=f.deflate(L,M))!==1&&J!==A)return this.onEnd(J),!(this.ended=!0);L.avail_out!==0&&(L.avail_in!==0||M!==4&&M!==2)||(this.options.to==="string"?this.onData(m.buf2binstring(d.shrinkBuf(L.output,L.next_out))):this.onData(d.shrinkBuf(L.output,L.next_out)))}while((0<L.avail_in||L.avail_out===0)&&J!==1);return M===4?(J=f.deflateEnd(this.strm),this.onEnd(J),this.ended=!0,J===A):M!==2||(this.onEnd(A),!(L.avail_out=0))},S.prototype.onData=function(x){this.chunks.push(x)},S.prototype.onEnd=function(x){x===A&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=d.flattenChunks(this.chunks)),this.chunks=[],this.err=x,this.msg=this.strm.msg},c.Deflate=S,c.deflate=q,c.deflateRaw=function(x,w){return(w=w||{}).raw=!0,q(x,w)},c.gzip=function(x,w){return(w=w||{}).gzip=!0,q(x,w)}},{"./utils/common":41,"./utils/strings":42,"./zlib/deflate":46,"./zlib/messages":51,"./zlib/zstream":53}],40:[function(s,u,c){var f=s("./zlib/inflate"),d=s("./utils/common"),m=s("./utils/strings"),h=s("./zlib/constants"),p=s("./zlib/messages"),v=s("./zlib/zstream"),A=s("./zlib/gzheader"),_=Object.prototype.toString;function b(S){if(!(this instanceof b))return new b(S);this.options=d.assign({chunkSize:16384,windowBits:0,to:""},S||{});var q=this.options;q.raw&&0<=q.windowBits&&q.windowBits<16&&(q.windowBits=-q.windowBits,q.windowBits===0&&(q.windowBits=-15)),!(0<=q.windowBits&&q.windowBits<16)||S&&S.windowBits||(q.windowBits+=32),15<q.windowBits&&q.windowBits<48&&(15&q.windowBits)==0&&(q.windowBits|=15),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new v,this.strm.avail_out=0;var x=f.inflateInit2(this.strm,q.windowBits);if(x!==h.Z_OK)throw new Error(p[x]);this.header=new A,f.inflateGetHeader(this.strm,this.header)}function E(S,q){var x=new b(q);if(x.push(S,!0),x.err)throw x.msg||p[x.err];return x.result}b.prototype.push=function(S,q){var x,w,J,M,L,Z,B=this.strm,te=this.options.chunkSize,V=this.options.dictionary,ce=!1;if(this.ended)return!1;w=q===~~q?q:q===!0?h.Z_FINISH:h.Z_NO_FLUSH,typeof S=="string"?B.input=m.binstring2buf(S):_.call(S)==="[object ArrayBuffer]"?B.input=new Uint8Array(S):B.input=S,B.next_in=0,B.avail_in=B.input.length;do{if(B.avail_out===0&&(B.output=new d.Buf8(te),B.next_out=0,B.avail_out=te),(x=f.inflate(B,h.Z_NO_FLUSH))===h.Z_NEED_DICT&&V&&(Z=typeof V=="string"?m.string2buf(V):_.call(V)==="[object ArrayBuffer]"?new Uint8Array(V):V,x=f.inflateSetDictionary(this.strm,Z)),x===h.Z_BUF_ERROR&&ce===!0&&(x=h.Z_OK,ce=!1),x!==h.Z_STREAM_END&&x!==h.Z_OK)return this.onEnd(x),!(this.ended=!0);B.next_out&&(B.avail_out!==0&&x!==h.Z_STREAM_END&&(B.avail_in!==0||w!==h.Z_FINISH&&w!==h.Z_SYNC_FLUSH)||(this.options.to==="string"?(J=m.utf8border(B.output,B.next_out),M=B.next_out-J,L=m.buf2string(B.output,J),B.next_out=M,B.avail_out=te-M,M&&d.arraySet(B.output,B.output,J,M,0),this.onData(L)):this.onData(d.shrinkBuf(B.output,B.next_out)))),B.avail_in===0&&B.avail_out===0&&(ce=!0)}while((0<B.avail_in||B.avail_out===0)&&x!==h.Z_STREAM_END);return x===h.Z_STREAM_END&&(w=h.Z_FINISH),w===h.Z_FINISH?(x=f.inflateEnd(this.strm),this.onEnd(x),this.ended=!0,x===h.Z_OK):w!==h.Z_SYNC_FLUSH||(this.onEnd(h.Z_OK),!(B.avail_out=0))},b.prototype.onData=function(S){this.chunks.push(S)},b.prototype.onEnd=function(S){S===h.Z_OK&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=d.flattenChunks(this.chunks)),this.chunks=[],this.err=S,this.msg=this.strm.msg},c.Inflate=b,c.inflate=E,c.inflateRaw=function(S,q){return(q=q||{}).raw=!0,E(S,q)},c.ungzip=E},{"./utils/common":41,"./utils/strings":42,"./zlib/constants":44,"./zlib/gzheader":47,"./zlib/inflate":49,"./zlib/messages":51,"./zlib/zstream":53}],41:[function(s,u,c){var f=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Int32Array<"u";c.assign=function(h){for(var p=Array.prototype.slice.call(arguments,1);p.length;){var v=p.shift();if(v){if(typeof v!="object")throw new TypeError(v+"must be non-object");for(var A in v)v.hasOwnProperty(A)&&(h[A]=v[A])}}return h},c.shrinkBuf=function(h,p){return h.length===p?h:h.subarray?h.subarray(0,p):(h.length=p,h)};var d={arraySet:function(h,p,v,A,_){if(p.subarray&&h.subarray)h.set(p.subarray(v,v+A),_);else for(var b=0;b<A;b++)h[_+b]=p[v+b]},flattenChunks:function(h){var p,v,A,_,b,E;for(p=A=0,v=h.length;p<v;p++)A+=h[p].length;for(E=new Uint8Array(A),p=_=0,v=h.length;p<v;p++)b=h[p],E.set(b,_),_+=b.length;return E}},m={arraySet:function(h,p,v,A,_){for(var b=0;b<A;b++)h[_+b]=p[v+b]},flattenChunks:function(h){return[].concat.apply([],h)}};c.setTyped=function(h){h?(c.Buf8=Uint8Array,c.Buf16=Uint16Array,c.Buf32=Int32Array,c.assign(c,d)):(c.Buf8=Array,c.Buf16=Array,c.Buf32=Array,c.assign(c,m))},c.setTyped(f)},{}],42:[function(s,u,c){var f=s("./common"),d=!0,m=!0;try{String.fromCharCode.apply(null,[0])}catch{d=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch{m=!1}for(var h=new f.Buf8(256),p=0;p<256;p++)h[p]=252<=p?6:248<=p?5:240<=p?4:224<=p?3:192<=p?2:1;function v(A,_){if(_<65537&&(A.subarray&&m||!A.subarray&&d))return String.fromCharCode.apply(null,f.shrinkBuf(A,_));for(var b="",E=0;E<_;E++)b+=String.fromCharCode(A[E]);return b}h[254]=h[254]=1,c.string2buf=function(A){var _,b,E,S,q,x=A.length,w=0;for(S=0;S<x;S++)(64512&(b=A.charCodeAt(S)))==55296&&S+1<x&&(64512&(E=A.charCodeAt(S+1)))==56320&&(b=65536+(b-55296<<10)+(E-56320),S++),w+=b<128?1:b<2048?2:b<65536?3:4;for(_=new f.Buf8(w),S=q=0;q<w;S++)(64512&(b=A.charCodeAt(S)))==55296&&S+1<x&&(64512&(E=A.charCodeAt(S+1)))==56320&&(b=65536+(b-55296<<10)+(E-56320),S++),b<128?_[q++]=b:(b<2048?_[q++]=192|b>>>6:(b<65536?_[q++]=224|b>>>12:(_[q++]=240|b>>>18,_[q++]=128|b>>>12&63),_[q++]=128|b>>>6&63),_[q++]=128|63&b);return _},c.buf2binstring=function(A){return v(A,A.length)},c.binstring2buf=function(A){for(var _=new f.Buf8(A.length),b=0,E=_.length;b<E;b++)_[b]=A.charCodeAt(b);return _},c.buf2string=function(A,_){var b,E,S,q,x=_||A.length,w=new Array(2*x);for(b=E=0;b<x;)if((S=A[b++])<128)w[E++]=S;else if(4<(q=h[S]))w[E++]=65533,b+=q-1;else{for(S&=q===2?31:q===3?15:7;1<q&&b<x;)S=S<<6|63&A[b++],q--;1<q?w[E++]=65533:S<65536?w[E++]=S:(S-=65536,w[E++]=55296|S>>10&1023,w[E++]=56320|1023&S)}return v(w,E)},c.utf8border=function(A,_){var b;for((_=_||A.length)>A.length&&(_=A.length),b=_-1;0<=b&&(192&A[b])==128;)b--;return b<0||b===0?_:b+h[A[b]]>_?b:_}},{"./common":41}],43:[function(s,u,c){u.exports=function(f,d,m,h){for(var p=65535&f|0,v=f>>>16&65535|0,A=0;m!==0;){for(m-=A=2e3<m?2e3:m;v=v+(p=p+d[h++]|0)|0,--A;);p%=65521,v%=65521}return p|v<<16|0}},{}],44:[function(s,u,c){u.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}},{}],45:[function(s,u,c){var f=(function(){for(var d,m=[],h=0;h<256;h++){d=h;for(var p=0;p<8;p++)d=1&d?3988292384^d>>>1:d>>>1;m[h]=d}return m})();u.exports=function(d,m,h,p){var v=f,A=p+h;d^=-1;for(var _=p;_<A;_++)d=d>>>8^v[255&(d^m[_])];return-1^d}},{}],46:[function(s,u,c){var f,d=s("../utils/common"),m=s("./trees"),h=s("./adler32"),p=s("./crc32"),v=s("./messages"),A=0,_=4,b=0,E=-2,S=-1,q=4,x=2,w=8,J=9,M=286,L=30,Z=19,B=2*M+1,te=15,V=3,ce=258,Ae=ce+V+1,D=42,$=113,j=1,le=2,F=3,G=4;function me(y,oe){return y.msg=v[oe],oe}function se(y){return(y<<1)-(4<y?9:0)}function ye(y){for(var oe=y.length;0<=--oe;)y[oe]=0}function C(y){var oe=y.state,ee=oe.pending;ee>y.avail_out&&(ee=y.avail_out),ee!==0&&(d.arraySet(y.output,oe.pending_buf,oe.pending_out,ee,y.next_out),y.next_out+=ee,oe.pending_out+=ee,y.total_out+=ee,y.avail_out-=ee,oe.pending-=ee,oe.pending===0&&(oe.pending_out=0))}function R(y,oe){m._tr_flush_block(y,0<=y.block_start?y.block_start:-1,y.strstart-y.block_start,oe),y.block_start=y.strstart,C(y.strm)}function ae(y,oe){y.pending_buf[y.pending++]=oe}function ne(y,oe){y.pending_buf[y.pending++]=oe>>>8&255,y.pending_buf[y.pending++]=255&oe}function re(y,oe){var ee,z,O=y.max_chain_length,U=y.strstart,de=y.prev_length,pe=y.nice_match,I=y.strstart>y.w_size-Ae?y.strstart-(y.w_size-Ae):0,he=y.window,ve=y.w_mask,ge=y.prev,Te=y.strstart+ce,Ge=he[U+de-1],Me=he[U+de];y.prev_length>=y.good_match&&(O>>=2),pe>y.lookahead&&(pe=y.lookahead);do if(he[(ee=oe)+de]===Me&&he[ee+de-1]===Ge&&he[ee]===he[U]&&he[++ee]===he[U+1]){U+=2,ee++;do;while(he[++U]===he[++ee]&&he[++U]===he[++ee]&&he[++U]===he[++ee]&&he[++U]===he[++ee]&&he[++U]===he[++ee]&&he[++U]===he[++ee]&&he[++U]===he[++ee]&&he[++U]===he[++ee]&&U<Te);if(z=ce-(Te-U),U=Te-ce,de<z){if(y.match_start=oe,pe<=(de=z))break;Ge=he[U+de-1],Me=he[U+de]}}while((oe=ge[oe&ve])>I&&--O!=0);return de<=y.lookahead?de:y.lookahead}function be(y){var oe,ee,z,O,U,de,pe,I,he,ve,ge=y.w_size;do{if(O=y.window_size-y.lookahead-y.strstart,y.strstart>=ge+(ge-Ae)){for(d.arraySet(y.window,y.window,ge,ge,0),y.match_start-=ge,y.strstart-=ge,y.block_start-=ge,oe=ee=y.hash_size;z=y.head[--oe],y.head[oe]=ge<=z?z-ge:0,--ee;);for(oe=ee=ge;z=y.prev[--oe],y.prev[oe]=ge<=z?z-ge:0,--ee;);O+=ge}if(y.strm.avail_in===0)break;if(de=y.strm,pe=y.window,I=y.strstart+y.lookahead,he=O,ve=void 0,ve=de.avail_in,he<ve&&(ve=he),ee=ve===0?0:(de.avail_in-=ve,d.arraySet(pe,de.input,de.next_in,ve,I),de.state.wrap===1?de.adler=h(de.adler,pe,ve,I):de.state.wrap===2&&(de.adler=p(de.adler,pe,ve,I)),de.next_in+=ve,de.total_in+=ve,ve),y.lookahead+=ee,y.lookahead+y.insert>=V)for(U=y.strstart-y.insert,y.ins_h=y.window[U],y.ins_h=(y.ins_h<<y.hash_shift^y.window[U+1])&y.hash_mask;y.insert&&(y.ins_h=(y.ins_h<<y.hash_shift^y.window[U+V-1])&y.hash_mask,y.prev[U&y.w_mask]=y.head[y.ins_h],y.head[y.ins_h]=U,U++,y.insert--,!(y.lookahead+y.insert<V)););}while(y.lookahead<Ae&&y.strm.avail_in!==0)}function Ee(y,oe){for(var ee,z;;){if(y.lookahead<Ae){if(be(y),y.lookahead<Ae&&oe===A)return j;if(y.lookahead===0)break}if(ee=0,y.lookahead>=V&&(y.ins_h=(y.ins_h<<y.hash_shift^y.window[y.strstart+V-1])&y.hash_mask,ee=y.prev[y.strstart&y.w_mask]=y.head[y.ins_h],y.head[y.ins_h]=y.strstart),ee!==0&&y.strstart-ee<=y.w_size-Ae&&(y.match_length=re(y,ee)),y.match_length>=V)if(z=m._tr_tally(y,y.strstart-y.match_start,y.match_length-V),y.lookahead-=y.match_length,y.match_length<=y.max_lazy_match&&y.lookahead>=V){for(y.match_length--;y.strstart++,y.ins_h=(y.ins_h<<y.hash_shift^y.window[y.strstart+V-1])&y.hash_mask,ee=y.prev[y.strstart&y.w_mask]=y.head[y.ins_h],y.head[y.ins_h]=y.strstart,--y.match_length!=0;);y.strstart++}else y.strstart+=y.match_length,y.match_length=0,y.ins_h=y.window[y.strstart],y.ins_h=(y.ins_h<<y.hash_shift^y.window[y.strstart+1])&y.hash_mask;else z=m._tr_tally(y,0,y.window[y.strstart]),y.lookahead--,y.strstart++;if(z&&(R(y,!1),y.strm.avail_out===0))return j}return y.insert=y.strstart<V-1?y.strstart:V-1,oe===_?(R(y,!0),y.strm.avail_out===0?F:G):y.last_lit&&(R(y,!1),y.strm.avail_out===0)?j:le}function xe(y,oe){for(var ee,z,O;;){if(y.lookahead<Ae){if(be(y),y.lookahead<Ae&&oe===A)return j;if(y.lookahead===0)break}if(ee=0,y.lookahead>=V&&(y.ins_h=(y.ins_h<<y.hash_shift^y.window[y.strstart+V-1])&y.hash_mask,ee=y.prev[y.strstart&y.w_mask]=y.head[y.ins_h],y.head[y.ins_h]=y.strstart),y.prev_length=y.match_length,y.prev_match=y.match_start,y.match_length=V-1,ee!==0&&y.prev_length<y.max_lazy_match&&y.strstart-ee<=y.w_size-Ae&&(y.match_length=re(y,ee),y.match_length<=5&&(y.strategy===1||y.match_length===V&&4096<y.strstart-y.match_start)&&(y.match_length=V-1)),y.prev_length>=V&&y.match_length<=y.prev_length){for(O=y.strstart+y.lookahead-V,z=m._tr_tally(y,y.strstart-1-y.prev_match,y.prev_length-V),y.lookahead-=y.prev_length-1,y.prev_length-=2;++y.strstart<=O&&(y.ins_h=(y.ins_h<<y.hash_shift^y.window[y.strstart+V-1])&y.hash_mask,ee=y.prev[y.strstart&y.w_mask]=y.head[y.ins_h],y.head[y.ins_h]=y.strstart),--y.prev_length!=0;);if(y.match_available=0,y.match_length=V-1,y.strstart++,z&&(R(y,!1),y.strm.avail_out===0))return j}else if(y.match_available){if((z=m._tr_tally(y,0,y.window[y.strstart-1]))&&R(y,!1),y.strstart++,y.lookahead--,y.strm.avail_out===0)return j}else y.match_available=1,y.strstart++,y.lookahead--}return y.match_available&&(z=m._tr_tally(y,0,y.window[y.strstart-1]),y.match_available=0),y.insert=y.strstart<V-1?y.strstart:V-1,oe===_?(R(y,!0),y.strm.avail_out===0?F:G):y.last_lit&&(R(y,!1),y.strm.avail_out===0)?j:le}function Se(y,oe,ee,z,O){this.good_length=y,this.max_lazy=oe,this.nice_length=ee,this.max_chain=z,this.func=O}function et(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=w,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new d.Buf16(2*B),this.dyn_dtree=new d.Buf16(2*(2*L+1)),this.bl_tree=new d.Buf16(2*(2*Z+1)),ye(this.dyn_ltree),ye(this.dyn_dtree),ye(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new d.Buf16(te+1),this.heap=new d.Buf16(2*M+1),ye(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new d.Buf16(2*M+1),ye(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}function Xe(y){var oe;return y&&y.state?(y.total_in=y.total_out=0,y.data_type=x,(oe=y.state).pending=0,oe.pending_out=0,oe.wrap<0&&(oe.wrap=-oe.wrap),oe.status=oe.wrap?D:$,y.adler=oe.wrap===2?0:1,oe.last_flush=A,m._tr_init(oe),b):me(y,E)}function Tt(y){var oe=Xe(y);return oe===b&&(function(ee){ee.window_size=2*ee.w_size,ye(ee.head),ee.max_lazy_match=f[ee.level].max_lazy,ee.good_match=f[ee.level].good_length,ee.nice_match=f[ee.level].nice_length,ee.max_chain_length=f[ee.level].max_chain,ee.strstart=0,ee.block_start=0,ee.lookahead=0,ee.insert=0,ee.match_length=ee.prev_length=V-1,ee.match_available=0,ee.ins_h=0})(y.state),oe}function qt(y,oe,ee,z,O,U){if(!y)return E;var de=1;if(oe===S&&(oe=6),z<0?(de=0,z=-z):15<z&&(de=2,z-=16),O<1||J<O||ee!==w||z<8||15<z||oe<0||9<oe||U<0||q<U)return me(y,E);z===8&&(z=9);var pe=new et;return(y.state=pe).strm=y,pe.wrap=de,pe.gzhead=null,pe.w_bits=z,pe.w_size=1<<pe.w_bits,pe.w_mask=pe.w_size-1,pe.hash_bits=O+7,pe.hash_size=1<<pe.hash_bits,pe.hash_mask=pe.hash_size-1,pe.hash_shift=~~((pe.hash_bits+V-1)/V),pe.window=new d.Buf8(2*pe.w_size),pe.head=new d.Buf16(pe.hash_size),pe.prev=new d.Buf16(pe.w_size),pe.lit_bufsize=1<<O+6,pe.pending_buf_size=4*pe.lit_bufsize,pe.pending_buf=new d.Buf8(pe.pending_buf_size),pe.d_buf=1*pe.lit_bufsize,pe.l_buf=3*pe.lit_bufsize,pe.level=oe,pe.strategy=U,pe.method=ee,Tt(y)}f=[new Se(0,0,0,0,function(y,oe){var ee=65535;for(ee>y.pending_buf_size-5&&(ee=y.pending_buf_size-5);;){if(y.lookahead<=1){if(be(y),y.lookahead===0&&oe===A)return j;if(y.lookahead===0)break}y.strstart+=y.lookahead,y.lookahead=0;var z=y.block_start+ee;if((y.strstart===0||y.strstart>=z)&&(y.lookahead=y.strstart-z,y.strstart=z,R(y,!1),y.strm.avail_out===0)||y.strstart-y.block_start>=y.w_size-Ae&&(R(y,!1),y.strm.avail_out===0))return j}return y.insert=0,oe===_?(R(y,!0),y.strm.avail_out===0?F:G):(y.strstart>y.block_start&&(R(y,!1),y.strm.avail_out),j)}),new Se(4,4,8,4,Ee),new Se(4,5,16,8,Ee),new Se(4,6,32,32,Ee),new Se(4,4,16,16,xe),new Se(8,16,32,32,xe),new Se(8,16,128,128,xe),new Se(8,32,128,256,xe),new Se(32,128,258,1024,xe),new Se(32,258,258,4096,xe)],c.deflateInit=function(y,oe){return qt(y,oe,w,15,8,0)},c.deflateInit2=qt,c.deflateReset=Tt,c.deflateResetKeep=Xe,c.deflateSetHeader=function(y,oe){return y&&y.state?y.state.wrap!==2?E:(y.state.gzhead=oe,b):E},c.deflate=function(y,oe){var ee,z,O,U;if(!y||!y.state||5<oe||oe<0)return y?me(y,E):E;if(z=y.state,!y.output||!y.input&&y.avail_in!==0||z.status===666&&oe!==_)return me(y,y.avail_out===0?-5:E);if(z.strm=y,ee=z.last_flush,z.last_flush=oe,z.status===D)if(z.wrap===2)y.adler=0,ae(z,31),ae(z,139),ae(z,8),z.gzhead?(ae(z,(z.gzhead.text?1:0)+(z.gzhead.hcrc?2:0)+(z.gzhead.extra?4:0)+(z.gzhead.name?8:0)+(z.gzhead.comment?16:0)),ae(z,255&z.gzhead.time),ae(z,z.gzhead.time>>8&255),ae(z,z.gzhead.time>>16&255),ae(z,z.gzhead.time>>24&255),ae(z,z.level===9?2:2<=z.strategy||z.level<2?4:0),ae(z,255&z.gzhead.os),z.gzhead.extra&&z.gzhead.extra.length&&(ae(z,255&z.gzhead.extra.length),ae(z,z.gzhead.extra.length>>8&255)),z.gzhead.hcrc&&(y.adler=p(y.adler,z.pending_buf,z.pending,0)),z.gzindex=0,z.status=69):(ae(z,0),ae(z,0),ae(z,0),ae(z,0),ae(z,0),ae(z,z.level===9?2:2<=z.strategy||z.level<2?4:0),ae(z,3),z.status=$);else{var de=w+(z.w_bits-8<<4)<<8;de|=(2<=z.strategy||z.level<2?0:z.level<6?1:z.level===6?2:3)<<6,z.strstart!==0&&(de|=32),de+=31-de%31,z.status=$,ne(z,de),z.strstart!==0&&(ne(z,y.adler>>>16),ne(z,65535&y.adler)),y.adler=1}if(z.status===69)if(z.gzhead.extra){for(O=z.pending;z.gzindex<(65535&z.gzhead.extra.length)&&(z.pending!==z.pending_buf_size||(z.gzhead.hcrc&&z.pending>O&&(y.adler=p(y.adler,z.pending_buf,z.pending-O,O)),C(y),O=z.pending,z.pending!==z.pending_buf_size));)ae(z,255&z.gzhead.extra[z.gzindex]),z.gzindex++;z.gzhead.hcrc&&z.pending>O&&(y.adler=p(y.adler,z.pending_buf,z.pending-O,O)),z.gzindex===z.gzhead.extra.length&&(z.gzindex=0,z.status=73)}else z.status=73;if(z.status===73)if(z.gzhead.name){O=z.pending;do{if(z.pending===z.pending_buf_size&&(z.gzhead.hcrc&&z.pending>O&&(y.adler=p(y.adler,z.pending_buf,z.pending-O,O)),C(y),O=z.pending,z.pending===z.pending_buf_size)){U=1;break}U=z.gzindex<z.gzhead.name.length?255&z.gzhead.name.charCodeAt(z.gzindex++):0,ae(z,U)}while(U!==0);z.gzhead.hcrc&&z.pending>O&&(y.adler=p(y.adler,z.pending_buf,z.pending-O,O)),U===0&&(z.gzindex=0,z.status=91)}else z.status=91;if(z.status===91)if(z.gzhead.comment){O=z.pending;do{if(z.pending===z.pending_buf_size&&(z.gzhead.hcrc&&z.pending>O&&(y.adler=p(y.adler,z.pending_buf,z.pending-O,O)),C(y),O=z.pending,z.pending===z.pending_buf_size)){U=1;break}U=z.gzindex<z.gzhead.comment.length?255&z.gzhead.comment.charCodeAt(z.gzindex++):0,ae(z,U)}while(U!==0);z.gzhead.hcrc&&z.pending>O&&(y.adler=p(y.adler,z.pending_buf,z.pending-O,O)),U===0&&(z.status=103)}else z.status=103;if(z.status===103&&(z.gzhead.hcrc?(z.pending+2>z.pending_buf_size&&C(y),z.pending+2<=z.pending_buf_size&&(ae(z,255&y.adler),ae(z,y.adler>>8&255),y.adler=0,z.status=$)):z.status=$),z.pending!==0){if(C(y),y.avail_out===0)return z.last_flush=-1,b}else if(y.avail_in===0&&se(oe)<=se(ee)&&oe!==_)return me(y,-5);if(z.status===666&&y.avail_in!==0)return me(y,-5);if(y.avail_in!==0||z.lookahead!==0||oe!==A&&z.status!==666){var pe=z.strategy===2?(function(I,he){for(var ve;;){if(I.lookahead===0&&(be(I),I.lookahead===0)){if(he===A)return j;break}if(I.match_length=0,ve=m._tr_tally(I,0,I.window[I.strstart]),I.lookahead--,I.strstart++,ve&&(R(I,!1),I.strm.avail_out===0))return j}return I.insert=0,he===_?(R(I,!0),I.strm.avail_out===0?F:G):I.last_lit&&(R(I,!1),I.strm.avail_out===0)?j:le})(z,oe):z.strategy===3?(function(I,he){for(var ve,ge,Te,Ge,Me=I.window;;){if(I.lookahead<=ce){if(be(I),I.lookahead<=ce&&he===A)return j;if(I.lookahead===0)break}if(I.match_length=0,I.lookahead>=V&&0<I.strstart&&(ge=Me[Te=I.strstart-1])===Me[++Te]&&ge===Me[++Te]&&ge===Me[++Te]){Ge=I.strstart+ce;do;while(ge===Me[++Te]&&ge===Me[++Te]&&ge===Me[++Te]&&ge===Me[++Te]&&ge===Me[++Te]&&ge===Me[++Te]&&ge===Me[++Te]&&ge===Me[++Te]&&Te<Ge);I.match_length=ce-(Ge-Te),I.match_length>I.lookahead&&(I.match_length=I.lookahead)}if(I.match_length>=V?(ve=m._tr_tally(I,1,I.match_length-V),I.lookahead-=I.match_length,I.strstart+=I.match_length,I.match_length=0):(ve=m._tr_tally(I,0,I.window[I.strstart]),I.lookahead--,I.strstart++),ve&&(R(I,!1),I.strm.avail_out===0))return j}return I.insert=0,he===_?(R(I,!0),I.strm.avail_out===0?F:G):I.last_lit&&(R(I,!1),I.strm.avail_out===0)?j:le})(z,oe):f[z.level].func(z,oe);if(pe!==F&&pe!==G||(z.status=666),pe===j||pe===F)return y.avail_out===0&&(z.last_flush=-1),b;if(pe===le&&(oe===1?m._tr_align(z):oe!==5&&(m._tr_stored_block(z,0,0,!1),oe===3&&(ye(z.head),z.lookahead===0&&(z.strstart=0,z.block_start=0,z.insert=0))),C(y),y.avail_out===0))return z.last_flush=-1,b}return oe!==_?b:z.wrap<=0?1:(z.wrap===2?(ae(z,255&y.adler),ae(z,y.adler>>8&255),ae(z,y.adler>>16&255),ae(z,y.adler>>24&255),ae(z,255&y.total_in),ae(z,y.total_in>>8&255),ae(z,y.total_in>>16&255),ae(z,y.total_in>>24&255)):(ne(z,y.adler>>>16),ne(z,65535&y.adler)),C(y),0<z.wrap&&(z.wrap=-z.wrap),z.pending!==0?b:1)},c.deflateEnd=function(y){var oe;return y&&y.state?(oe=y.state.status)!==D&&oe!==69&&oe!==73&&oe!==91&&oe!==103&&oe!==$&&oe!==666?me(y,E):(y.state=null,oe===$?me(y,-3):b):E},c.deflateSetDictionary=function(y,oe){var ee,z,O,U,de,pe,I,he,ve=oe.length;if(!y||!y.state||(U=(ee=y.state).wrap)===2||U===1&&ee.status!==D||ee.lookahead)return E;for(U===1&&(y.adler=h(y.adler,oe,ve,0)),ee.wrap=0,ve>=ee.w_size&&(U===0&&(ye(ee.head),ee.strstart=0,ee.block_start=0,ee.insert=0),he=new d.Buf8(ee.w_size),d.arraySet(he,oe,ve-ee.w_size,ee.w_size,0),oe=he,ve=ee.w_size),de=y.avail_in,pe=y.next_in,I=y.input,y.avail_in=ve,y.next_in=0,y.input=oe,be(ee);ee.lookahead>=V;){for(z=ee.strstart,O=ee.lookahead-(V-1);ee.ins_h=(ee.ins_h<<ee.hash_shift^ee.window[z+V-1])&ee.hash_mask,ee.prev[z&ee.w_mask]=ee.head[ee.ins_h],ee.head[ee.ins_h]=z,z++,--O;);ee.strstart=z,ee.lookahead=V-1,be(ee)}return ee.strstart+=ee.lookahead,ee.block_start=ee.strstart,ee.insert=ee.lookahead,ee.lookahead=0,ee.match_length=ee.prev_length=V-1,ee.match_available=0,y.next_in=pe,y.input=I,y.avail_in=de,ee.wrap=U,b},c.deflateInfo="pako deflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./messages":51,"./trees":52}],47:[function(s,u,c){u.exports=function(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1}},{}],48:[function(s,u,c){u.exports=function(f,d){var m,h,p,v,A,_,b,E,S,q,x,w,J,M,L,Z,B,te,V,ce,Ae,D,$,j,le;m=f.state,h=f.next_in,j=f.input,p=h+(f.avail_in-5),v=f.next_out,le=f.output,A=v-(d-f.avail_out),_=v+(f.avail_out-257),b=m.dmax,E=m.wsize,S=m.whave,q=m.wnext,x=m.window,w=m.hold,J=m.bits,M=m.lencode,L=m.distcode,Z=(1<<m.lenbits)-1,B=(1<<m.distbits)-1;e:do{J<15&&(w+=j[h++]<<J,J+=8,w+=j[h++]<<J,J+=8),te=M[w&Z];t:for(;;){if(w>>>=V=te>>>24,J-=V,(V=te>>>16&255)===0)le[v++]=65535&te;else{if(!(16&V)){if((64&V)==0){te=M[(65535&te)+(w&(1<<V)-1)];continue t}if(32&V){m.mode=12;break e}f.msg="invalid literal/length code",m.mode=30;break e}ce=65535&te,(V&=15)&&(J<V&&(w+=j[h++]<<J,J+=8),ce+=w&(1<<V)-1,w>>>=V,J-=V),J<15&&(w+=j[h++]<<J,J+=8,w+=j[h++]<<J,J+=8),te=L[w&B];n:for(;;){if(w>>>=V=te>>>24,J-=V,!(16&(V=te>>>16&255))){if((64&V)==0){te=L[(65535&te)+(w&(1<<V)-1)];continue n}f.msg="invalid distance code",m.mode=30;break e}if(Ae=65535&te,J<(V&=15)&&(w+=j[h++]<<J,(J+=8)<V&&(w+=j[h++]<<J,J+=8)),b<(Ae+=w&(1<<V)-1)){f.msg="invalid distance too far back",m.mode=30;break e}if(w>>>=V,J-=V,(V=v-A)<Ae){if(S<(V=Ae-V)&&m.sane){f.msg="invalid distance too far back",m.mode=30;break e}if($=x,(D=0)===q){if(D+=E-V,V<ce){for(ce-=V;le[v++]=x[D++],--V;);D=v-Ae,$=le}}else if(q<V){if(D+=E+q-V,(V-=q)<ce){for(ce-=V;le[v++]=x[D++],--V;);if(D=0,q<ce){for(ce-=V=q;le[v++]=x[D++],--V;);D=v-Ae,$=le}}}else if(D+=q-V,V<ce){for(ce-=V;le[v++]=x[D++],--V;);D=v-Ae,$=le}for(;2<ce;)le[v++]=$[D++],le[v++]=$[D++],le[v++]=$[D++],ce-=3;ce&&(le[v++]=$[D++],1<ce&&(le[v++]=$[D++]))}else{for(D=v-Ae;le[v++]=le[D++],le[v++]=le[D++],le[v++]=le[D++],2<(ce-=3););ce&&(le[v++]=le[D++],1<ce&&(le[v++]=le[D++]))}break}}break}}while(h<p&&v<_);h-=ce=J>>3,w&=(1<<(J-=ce<<3))-1,f.next_in=h,f.next_out=v,f.avail_in=h<p?p-h+5:5-(h-p),f.avail_out=v<_?_-v+257:257-(v-_),m.hold=w,m.bits=J}},{}],49:[function(s,u,c){var f=s("../utils/common"),d=s("./adler32"),m=s("./crc32"),h=s("./inffast"),p=s("./inftrees"),v=1,A=2,_=0,b=-2,E=1,S=852,q=592;function x(D){return(D>>>24&255)+(D>>>8&65280)+((65280&D)<<8)+((255&D)<<24)}function w(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new f.Buf16(320),this.work=new f.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function J(D){var $;return D&&D.state?($=D.state,D.total_in=D.total_out=$.total=0,D.msg="",$.wrap&&(D.adler=1&$.wrap),$.mode=E,$.last=0,$.havedict=0,$.dmax=32768,$.head=null,$.hold=0,$.bits=0,$.lencode=$.lendyn=new f.Buf32(S),$.distcode=$.distdyn=new f.Buf32(q),$.sane=1,$.back=-1,_):b}function M(D){var $;return D&&D.state?(($=D.state).wsize=0,$.whave=0,$.wnext=0,J(D)):b}function L(D,$){var j,le;return D&&D.state?(le=D.state,$<0?(j=0,$=-$):(j=1+($>>4),$<48&&($&=15)),$&&($<8||15<$)?b:(le.window!==null&&le.wbits!==$&&(le.window=null),le.wrap=j,le.wbits=$,M(D))):b}function Z(D,$){var j,le;return D?(le=new w,(D.state=le).window=null,(j=L(D,$))!==_&&(D.state=null),j):b}var B,te,V=!0;function ce(D){if(V){var $;for(B=new f.Buf32(512),te=new f.Buf32(32),$=0;$<144;)D.lens[$++]=8;for(;$<256;)D.lens[$++]=9;for(;$<280;)D.lens[$++]=7;for(;$<288;)D.lens[$++]=8;for(p(v,D.lens,0,288,B,0,D.work,{bits:9}),$=0;$<32;)D.lens[$++]=5;p(A,D.lens,0,32,te,0,D.work,{bits:5}),V=!1}D.lencode=B,D.lenbits=9,D.distcode=te,D.distbits=5}function Ae(D,$,j,le){var F,G=D.state;return G.window===null&&(G.wsize=1<<G.wbits,G.wnext=0,G.whave=0,G.window=new f.Buf8(G.wsize)),le>=G.wsize?(f.arraySet(G.window,$,j-G.wsize,G.wsize,0),G.wnext=0,G.whave=G.wsize):(le<(F=G.wsize-G.wnext)&&(F=le),f.arraySet(G.window,$,j-le,F,G.wnext),(le-=F)?(f.arraySet(G.window,$,j-le,le,0),G.wnext=le,G.whave=G.wsize):(G.wnext+=F,G.wnext===G.wsize&&(G.wnext=0),G.whave<G.wsize&&(G.whave+=F))),0}c.inflateReset=M,c.inflateReset2=L,c.inflateResetKeep=J,c.inflateInit=function(D){return Z(D,15)},c.inflateInit2=Z,c.inflate=function(D,$){var j,le,F,G,me,se,ye,C,R,ae,ne,re,be,Ee,xe,Se,et,Xe,Tt,qt,y,oe,ee,z,O=0,U=new f.Buf8(4),de=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!D||!D.state||!D.output||!D.input&&D.avail_in!==0)return b;(j=D.state).mode===12&&(j.mode=13),me=D.next_out,F=D.output,ye=D.avail_out,G=D.next_in,le=D.input,se=D.avail_in,C=j.hold,R=j.bits,ae=se,ne=ye,oe=_;e:for(;;)switch(j.mode){case E:if(j.wrap===0){j.mode=13;break}for(;R<16;){if(se===0)break e;se--,C+=le[G++]<<R,R+=8}if(2&j.wrap&&C===35615){U[j.check=0]=255&C,U[1]=C>>>8&255,j.check=m(j.check,U,2,0),R=C=0,j.mode=2;break}if(j.flags=0,j.head&&(j.head.done=!1),!(1&j.wrap)||(((255&C)<<8)+(C>>8))%31){D.msg="incorrect header check",j.mode=30;break}if((15&C)!=8){D.msg="unknown compression method",j.mode=30;break}if(R-=4,y=8+(15&(C>>>=4)),j.wbits===0)j.wbits=y;else if(y>j.wbits){D.msg="invalid window size",j.mode=30;break}j.dmax=1<<y,D.adler=j.check=1,j.mode=512&C?10:12,R=C=0;break;case 2:for(;R<16;){if(se===0)break e;se--,C+=le[G++]<<R,R+=8}if(j.flags=C,(255&j.flags)!=8){D.msg="unknown compression method",j.mode=30;break}if(57344&j.flags){D.msg="unknown header flags set",j.mode=30;break}j.head&&(j.head.text=C>>8&1),512&j.flags&&(U[0]=255&C,U[1]=C>>>8&255,j.check=m(j.check,U,2,0)),R=C=0,j.mode=3;case 3:for(;R<32;){if(se===0)break e;se--,C+=le[G++]<<R,R+=8}j.head&&(j.head.time=C),512&j.flags&&(U[0]=255&C,U[1]=C>>>8&255,U[2]=C>>>16&255,U[3]=C>>>24&255,j.check=m(j.check,U,4,0)),R=C=0,j.mode=4;case 4:for(;R<16;){if(se===0)break e;se--,C+=le[G++]<<R,R+=8}j.head&&(j.head.xflags=255&C,j.head.os=C>>8),512&j.flags&&(U[0]=255&C,U[1]=C>>>8&255,j.check=m(j.check,U,2,0)),R=C=0,j.mode=5;case 5:if(1024&j.flags){for(;R<16;){if(se===0)break e;se--,C+=le[G++]<<R,R+=8}j.length=C,j.head&&(j.head.extra_len=C),512&j.flags&&(U[0]=255&C,U[1]=C>>>8&255,j.check=m(j.check,U,2,0)),R=C=0}else j.head&&(j.head.extra=null);j.mode=6;case 6:if(1024&j.flags&&(se<(re=j.length)&&(re=se),re&&(j.head&&(y=j.head.extra_len-j.length,j.head.extra||(j.head.extra=new Array(j.head.extra_len)),f.arraySet(j.head.extra,le,G,re,y)),512&j.flags&&(j.check=m(j.check,le,re,G)),se-=re,G+=re,j.length-=re),j.length))break e;j.length=0,j.mode=7;case 7:if(2048&j.flags){if(se===0)break e;for(re=0;y=le[G+re++],j.head&&y&&j.length<65536&&(j.head.name+=String.fromCharCode(y)),y&&re<se;);if(512&j.flags&&(j.check=m(j.check,le,re,G)),se-=re,G+=re,y)break e}else j.head&&(j.head.name=null);j.length=0,j.mode=8;case 8:if(4096&j.flags){if(se===0)break e;for(re=0;y=le[G+re++],j.head&&y&&j.length<65536&&(j.head.comment+=String.fromCharCode(y)),y&&re<se;);if(512&j.flags&&(j.check=m(j.check,le,re,G)),se-=re,G+=re,y)break e}else j.head&&(j.head.comment=null);j.mode=9;case 9:if(512&j.flags){for(;R<16;){if(se===0)break e;se--,C+=le[G++]<<R,R+=8}if(C!==(65535&j.check)){D.msg="header crc mismatch",j.mode=30;break}R=C=0}j.head&&(j.head.hcrc=j.flags>>9&1,j.head.done=!0),D.adler=j.check=0,j.mode=12;break;case 10:for(;R<32;){if(se===0)break e;se--,C+=le[G++]<<R,R+=8}D.adler=j.check=x(C),R=C=0,j.mode=11;case 11:if(j.havedict===0)return D.next_out=me,D.avail_out=ye,D.next_in=G,D.avail_in=se,j.hold=C,j.bits=R,2;D.adler=j.check=1,j.mode=12;case 12:if($===5||$===6)break e;case 13:if(j.last){C>>>=7&R,R-=7&R,j.mode=27;break}for(;R<3;){if(se===0)break e;se--,C+=le[G++]<<R,R+=8}switch(j.last=1&C,R-=1,3&(C>>>=1)){case 0:j.mode=14;break;case 1:if(ce(j),j.mode=20,$!==6)break;C>>>=2,R-=2;break e;case 2:j.mode=17;break;case 3:D.msg="invalid block type",j.mode=30}C>>>=2,R-=2;break;case 14:for(C>>>=7&R,R-=7&R;R<32;){if(se===0)break e;se--,C+=le[G++]<<R,R+=8}if((65535&C)!=(C>>>16^65535)){D.msg="invalid stored block lengths",j.mode=30;break}if(j.length=65535&C,R=C=0,j.mode=15,$===6)break e;case 15:j.mode=16;case 16:if(re=j.length){if(se<re&&(re=se),ye<re&&(re=ye),re===0)break e;f.arraySet(F,le,G,re,me),se-=re,G+=re,ye-=re,me+=re,j.length-=re;break}j.mode=12;break;case 17:for(;R<14;){if(se===0)break e;se--,C+=le[G++]<<R,R+=8}if(j.nlen=257+(31&C),C>>>=5,R-=5,j.ndist=1+(31&C),C>>>=5,R-=5,j.ncode=4+(15&C),C>>>=4,R-=4,286<j.nlen||30<j.ndist){D.msg="too many length or distance symbols",j.mode=30;break}j.have=0,j.mode=18;case 18:for(;j.have<j.ncode;){for(;R<3;){if(se===0)break e;se--,C+=le[G++]<<R,R+=8}j.lens[de[j.have++]]=7&C,C>>>=3,R-=3}for(;j.have<19;)j.lens[de[j.have++]]=0;if(j.lencode=j.lendyn,j.lenbits=7,ee={bits:j.lenbits},oe=p(0,j.lens,0,19,j.lencode,0,j.work,ee),j.lenbits=ee.bits,oe){D.msg="invalid code lengths set",j.mode=30;break}j.have=0,j.mode=19;case 19:for(;j.have<j.nlen+j.ndist;){for(;Se=(O=j.lencode[C&(1<<j.lenbits)-1])>>>16&255,et=65535&O,!((xe=O>>>24)<=R);){if(se===0)break e;se--,C+=le[G++]<<R,R+=8}if(et<16)C>>>=xe,R-=xe,j.lens[j.have++]=et;else{if(et===16){for(z=xe+2;R<z;){if(se===0)break e;se--,C+=le[G++]<<R,R+=8}if(C>>>=xe,R-=xe,j.have===0){D.msg="invalid bit length repeat",j.mode=30;break}y=j.lens[j.have-1],re=3+(3&C),C>>>=2,R-=2}else if(et===17){for(z=xe+3;R<z;){if(se===0)break e;se--,C+=le[G++]<<R,R+=8}R-=xe,y=0,re=3+(7&(C>>>=xe)),C>>>=3,R-=3}else{for(z=xe+7;R<z;){if(se===0)break e;se--,C+=le[G++]<<R,R+=8}R-=xe,y=0,re=11+(127&(C>>>=xe)),C>>>=7,R-=7}if(j.have+re>j.nlen+j.ndist){D.msg="invalid bit length repeat",j.mode=30;break}for(;re--;)j.lens[j.have++]=y}}if(j.mode===30)break;if(j.lens[256]===0){D.msg="invalid code -- missing end-of-block",j.mode=30;break}if(j.lenbits=9,ee={bits:j.lenbits},oe=p(v,j.lens,0,j.nlen,j.lencode,0,j.work,ee),j.lenbits=ee.bits,oe){D.msg="invalid literal/lengths set",j.mode=30;break}if(j.distbits=6,j.distcode=j.distdyn,ee={bits:j.distbits},oe=p(A,j.lens,j.nlen,j.ndist,j.distcode,0,j.work,ee),j.distbits=ee.bits,oe){D.msg="invalid distances set",j.mode=30;break}if(j.mode=20,$===6)break e;case 20:j.mode=21;case 21:if(6<=se&&258<=ye){D.next_out=me,D.avail_out=ye,D.next_in=G,D.avail_in=se,j.hold=C,j.bits=R,h(D,ne),me=D.next_out,F=D.output,ye=D.avail_out,G=D.next_in,le=D.input,se=D.avail_in,C=j.hold,R=j.bits,j.mode===12&&(j.back=-1);break}for(j.back=0;Se=(O=j.lencode[C&(1<<j.lenbits)-1])>>>16&255,et=65535&O,!((xe=O>>>24)<=R);){if(se===0)break e;se--,C+=le[G++]<<R,R+=8}if(Se&&(240&Se)==0){for(Xe=xe,Tt=Se,qt=et;Se=(O=j.lencode[qt+((C&(1<<Xe+Tt)-1)>>Xe)])>>>16&255,et=65535&O,!(Xe+(xe=O>>>24)<=R);){if(se===0)break e;se--,C+=le[G++]<<R,R+=8}C>>>=Xe,R-=Xe,j.back+=Xe}if(C>>>=xe,R-=xe,j.back+=xe,j.length=et,Se===0){j.mode=26;break}if(32&Se){j.back=-1,j.mode=12;break}if(64&Se){D.msg="invalid literal/length code",j.mode=30;break}j.extra=15&Se,j.mode=22;case 22:if(j.extra){for(z=j.extra;R<z;){if(se===0)break e;se--,C+=le[G++]<<R,R+=8}j.length+=C&(1<<j.extra)-1,C>>>=j.extra,R-=j.extra,j.back+=j.extra}j.was=j.length,j.mode=23;case 23:for(;Se=(O=j.distcode[C&(1<<j.distbits)-1])>>>16&255,et=65535&O,!((xe=O>>>24)<=R);){if(se===0)break e;se--,C+=le[G++]<<R,R+=8}if((240&Se)==0){for(Xe=xe,Tt=Se,qt=et;Se=(O=j.distcode[qt+((C&(1<<Xe+Tt)-1)>>Xe)])>>>16&255,et=65535&O,!(Xe+(xe=O>>>24)<=R);){if(se===0)break e;se--,C+=le[G++]<<R,R+=8}C>>>=Xe,R-=Xe,j.back+=Xe}if(C>>>=xe,R-=xe,j.back+=xe,64&Se){D.msg="invalid distance code",j.mode=30;break}j.offset=et,j.extra=15&Se,j.mode=24;case 24:if(j.extra){for(z=j.extra;R<z;){if(se===0)break e;se--,C+=le[G++]<<R,R+=8}j.offset+=C&(1<<j.extra)-1,C>>>=j.extra,R-=j.extra,j.back+=j.extra}if(j.offset>j.dmax){D.msg="invalid distance too far back",j.mode=30;break}j.mode=25;case 25:if(ye===0)break e;if(re=ne-ye,j.offset>re){if((re=j.offset-re)>j.whave&&j.sane){D.msg="invalid distance too far back",j.mode=30;break}be=re>j.wnext?(re-=j.wnext,j.wsize-re):j.wnext-re,re>j.length&&(re=j.length),Ee=j.window}else Ee=F,be=me-j.offset,re=j.length;for(ye<re&&(re=ye),ye-=re,j.length-=re;F[me++]=Ee[be++],--re;);j.length===0&&(j.mode=21);break;case 26:if(ye===0)break e;F[me++]=j.length,ye--,j.mode=21;break;case 27:if(j.wrap){for(;R<32;){if(se===0)break e;se--,C|=le[G++]<<R,R+=8}if(ne-=ye,D.total_out+=ne,j.total+=ne,ne&&(D.adler=j.check=j.flags?m(j.check,F,ne,me-ne):d(j.check,F,ne,me-ne)),ne=ye,(j.flags?C:x(C))!==j.check){D.msg="incorrect data check",j.mode=30;break}R=C=0}j.mode=28;case 28:if(j.wrap&&j.flags){for(;R<32;){if(se===0)break e;se--,C+=le[G++]<<R,R+=8}if(C!==(4294967295&j.total)){D.msg="incorrect length check",j.mode=30;break}R=C=0}j.mode=29;case 29:oe=1;break e;case 30:oe=-3;break e;case 31:return-4;case 32:default:return b}return D.next_out=me,D.avail_out=ye,D.next_in=G,D.avail_in=se,j.hold=C,j.bits=R,(j.wsize||ne!==D.avail_out&&j.mode<30&&(j.mode<27||$!==4))&&Ae(D,D.output,D.next_out,ne-D.avail_out)?(j.mode=31,-4):(ae-=D.avail_in,ne-=D.avail_out,D.total_in+=ae,D.total_out+=ne,j.total+=ne,j.wrap&&ne&&(D.adler=j.check=j.flags?m(j.check,F,ne,D.next_out-ne):d(j.check,F,ne,D.next_out-ne)),D.data_type=j.bits+(j.last?64:0)+(j.mode===12?128:0)+(j.mode===20||j.mode===15?256:0),(ae==0&&ne===0||$===4)&&oe===_&&(oe=-5),oe)},c.inflateEnd=function(D){if(!D||!D.state)return b;var $=D.state;return $.window&&($.window=null),D.state=null,_},c.inflateGetHeader=function(D,$){var j;return D&&D.state?(2&(j=D.state).wrap)==0?b:((j.head=$).done=!1,_):b},c.inflateSetDictionary=function(D,$){var j,le=$.length;return D&&D.state?(j=D.state).wrap!==0&&j.mode!==11?b:j.mode===11&&d(1,$,le,0)!==j.check?-3:Ae(D,$,le,le)?(j.mode=31,-4):(j.havedict=1,_):b},c.inflateInfo="pako inflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./inffast":48,"./inftrees":50}],50:[function(s,u,c){var f=s("../utils/common"),d=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],m=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],h=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],p=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];u.exports=function(v,A,_,b,E,S,q,x){var w,J,M,L,Z,B,te,V,ce,Ae=x.bits,D=0,$=0,j=0,le=0,F=0,G=0,me=0,se=0,ye=0,C=0,R=null,ae=0,ne=new f.Buf16(16),re=new f.Buf16(16),be=null,Ee=0;for(D=0;D<=15;D++)ne[D]=0;for($=0;$<b;$++)ne[A[_+$]]++;for(F=Ae,le=15;1<=le&&ne[le]===0;le--);if(le<F&&(F=le),le===0)return E[S++]=20971520,E[S++]=20971520,x.bits=1,0;for(j=1;j<le&&ne[j]===0;j++);for(F<j&&(F=j),D=se=1;D<=15;D++)if(se<<=1,(se-=ne[D])<0)return-1;if(0<se&&(v===0||le!==1))return-1;for(re[1]=0,D=1;D<15;D++)re[D+1]=re[D]+ne[D];for($=0;$<b;$++)A[_+$]!==0&&(q[re[A[_+$]]++]=$);if(B=v===0?(R=be=q,19):v===1?(R=d,ae-=257,be=m,Ee-=257,256):(R=h,be=p,-1),D=j,Z=S,me=$=C=0,M=-1,L=(ye=1<<(G=F))-1,v===1&&852<ye||v===2&&592<ye)return 1;for(;;){for(te=D-me,ce=q[$]<B?(V=0,q[$]):q[$]>B?(V=be[Ee+q[$]],R[ae+q[$]]):(V=96,0),w=1<<D-me,j=J=1<<G;E[Z+(C>>me)+(J-=w)]=te<<24|V<<16|ce|0,J!==0;);for(w=1<<D-1;C&w;)w>>=1;if(w!==0?(C&=w-1,C+=w):C=0,$++,--ne[D]==0){if(D===le)break;D=A[_+q[$]]}if(F<D&&(C&L)!==M){for(me===0&&(me=F),Z+=j,se=1<<(G=D-me);G+me<le&&!((se-=ne[G+me])<=0);)G++,se<<=1;if(ye+=1<<G,v===1&&852<ye||v===2&&592<ye)return 1;E[M=C&L]=F<<24|G<<16|Z-S|0}}return C!==0&&(E[Z+C]=D-me<<24|64<<16|0),x.bits=F,0}},{"../utils/common":41}],51:[function(s,u,c){u.exports={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"}},{}],52:[function(s,u,c){var f=s("../utils/common"),d=0,m=1;function h(O){for(var U=O.length;0<=--U;)O[U]=0}var p=0,v=29,A=256,_=A+1+v,b=30,E=19,S=2*_+1,q=15,x=16,w=7,J=256,M=16,L=17,Z=18,B=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],te=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],V=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],ce=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],Ae=new Array(2*(_+2));h(Ae);var D=new Array(2*b);h(D);var $=new Array(512);h($);var j=new Array(256);h(j);var le=new Array(v);h(le);var F,G,me,se=new Array(b);function ye(O,U,de,pe,I){this.static_tree=O,this.extra_bits=U,this.extra_base=de,this.elems=pe,this.max_length=I,this.has_stree=O&&O.length}function C(O,U){this.dyn_tree=O,this.max_code=0,this.stat_desc=U}function R(O){return O<256?$[O]:$[256+(O>>>7)]}function ae(O,U){O.pending_buf[O.pending++]=255&U,O.pending_buf[O.pending++]=U>>>8&255}function ne(O,U,de){O.bi_valid>x-de?(O.bi_buf|=U<<O.bi_valid&65535,ae(O,O.bi_buf),O.bi_buf=U>>x-O.bi_valid,O.bi_valid+=de-x):(O.bi_buf|=U<<O.bi_valid&65535,O.bi_valid+=de)}function re(O,U,de){ne(O,de[2*U],de[2*U+1])}function be(O,U){for(var de=0;de|=1&O,O>>>=1,de<<=1,0<--U;);return de>>>1}function Ee(O,U,de){var pe,I,he=new Array(q+1),ve=0;for(pe=1;pe<=q;pe++)he[pe]=ve=ve+de[pe-1]<<1;for(I=0;I<=U;I++){var ge=O[2*I+1];ge!==0&&(O[2*I]=be(he[ge]++,ge))}}function xe(O){var U;for(U=0;U<_;U++)O.dyn_ltree[2*U]=0;for(U=0;U<b;U++)O.dyn_dtree[2*U]=0;for(U=0;U<E;U++)O.bl_tree[2*U]=0;O.dyn_ltree[2*J]=1,O.opt_len=O.static_len=0,O.last_lit=O.matches=0}function Se(O){8<O.bi_valid?ae(O,O.bi_buf):0<O.bi_valid&&(O.pending_buf[O.pending++]=O.bi_buf),O.bi_buf=0,O.bi_valid=0}function et(O,U,de,pe){var I=2*U,he=2*de;return O[I]<O[he]||O[I]===O[he]&&pe[U]<=pe[de]}function Xe(O,U,de){for(var pe=O.heap[de],I=de<<1;I<=O.heap_len&&(I<O.heap_len&&et(U,O.heap[I+1],O.heap[I],O.depth)&&I++,!et(U,pe,O.heap[I],O.depth));)O.heap[de]=O.heap[I],de=I,I<<=1;O.heap[de]=pe}function Tt(O,U,de){var pe,I,he,ve,ge=0;if(O.last_lit!==0)for(;pe=O.pending_buf[O.d_buf+2*ge]<<8|O.pending_buf[O.d_buf+2*ge+1],I=O.pending_buf[O.l_buf+ge],ge++,pe===0?re(O,I,U):(re(O,(he=j[I])+A+1,U),(ve=B[he])!==0&&ne(O,I-=le[he],ve),re(O,he=R(--pe),de),(ve=te[he])!==0&&ne(O,pe-=se[he],ve)),ge<O.last_lit;);re(O,J,U)}function qt(O,U){var de,pe,I,he=U.dyn_tree,ve=U.stat_desc.static_tree,ge=U.stat_desc.has_stree,Te=U.stat_desc.elems,Ge=-1;for(O.heap_len=0,O.heap_max=S,de=0;de<Te;de++)he[2*de]!==0?(O.heap[++O.heap_len]=Ge=de,O.depth[de]=0):he[2*de+1]=0;for(;O.heap_len<2;)he[2*(I=O.heap[++O.heap_len]=Ge<2?++Ge:0)]=1,O.depth[I]=0,O.opt_len--,ge&&(O.static_len-=ve[2*I+1]);for(U.max_code=Ge,de=O.heap_len>>1;1<=de;de--)Xe(O,he,de);for(I=Te;de=O.heap[1],O.heap[1]=O.heap[O.heap_len--],Xe(O,he,1),pe=O.heap[1],O.heap[--O.heap_max]=de,O.heap[--O.heap_max]=pe,he[2*I]=he[2*de]+he[2*pe],O.depth[I]=(O.depth[de]>=O.depth[pe]?O.depth[de]:O.depth[pe])+1,he[2*de+1]=he[2*pe+1]=I,O.heap[1]=I++,Xe(O,he,1),2<=O.heap_len;);O.heap[--O.heap_max]=O.heap[1],(function(Me,Ct){var Dn,Ft,fa,Ie,mt,Yt,nt=Ct.dyn_tree,Ci=Ct.max_code,lr=Ct.stat_desc.static_tree,rr=Ct.stat_desc.has_stree,Ra=Ct.stat_desc.extra_bits,da=Ct.stat_desc.extra_base,un=Ct.stat_desc.max_length,Vt=0;for(Ie=0;Ie<=q;Ie++)Me.bl_count[Ie]=0;for(nt[2*Me.heap[Me.heap_max]+1]=0,Dn=Me.heap_max+1;Dn<S;Dn++)un<(Ie=nt[2*nt[2*(Ft=Me.heap[Dn])+1]+1]+1)&&(Ie=un,Vt++),nt[2*Ft+1]=Ie,Ci<Ft||(Me.bl_count[Ie]++,mt=0,da<=Ft&&(mt=Ra[Ft-da]),Yt=nt[2*Ft],Me.opt_len+=Yt*(Ie+mt),rr&&(Me.static_len+=Yt*(lr[2*Ft+1]+mt)));if(Vt!==0){do{for(Ie=un-1;Me.bl_count[Ie]===0;)Ie--;Me.bl_count[Ie]--,Me.bl_count[Ie+1]+=2,Me.bl_count[un]--,Vt-=2}while(0<Vt);for(Ie=un;Ie!==0;Ie--)for(Ft=Me.bl_count[Ie];Ft!==0;)Ci<(fa=Me.heap[--Dn])||(nt[2*fa+1]!==Ie&&(Me.opt_len+=(Ie-nt[2*fa+1])*nt[2*fa],nt[2*fa+1]=Ie),Ft--)}})(O,U),Ee(he,Ge,O.bl_count)}function y(O,U,de){var pe,I,he=-1,ve=U[1],ge=0,Te=7,Ge=4;for(ve===0&&(Te=138,Ge=3),U[2*(de+1)+1]=65535,pe=0;pe<=de;pe++)I=ve,ve=U[2*(pe+1)+1],++ge<Te&&I===ve||(ge<Ge?O.bl_tree[2*I]+=ge:I!==0?(I!==he&&O.bl_tree[2*I]++,O.bl_tree[2*M]++):ge<=10?O.bl_tree[2*L]++:O.bl_tree[2*Z]++,he=I,Ge=(ge=0)===ve?(Te=138,3):I===ve?(Te=6,3):(Te=7,4))}function oe(O,U,de){var pe,I,he=-1,ve=U[1],ge=0,Te=7,Ge=4;for(ve===0&&(Te=138,Ge=3),pe=0;pe<=de;pe++)if(I=ve,ve=U[2*(pe+1)+1],!(++ge<Te&&I===ve)){if(ge<Ge)for(;re(O,I,O.bl_tree),--ge!=0;);else I!==0?(I!==he&&(re(O,I,O.bl_tree),ge--),re(O,M,O.bl_tree),ne(O,ge-3,2)):ge<=10?(re(O,L,O.bl_tree),ne(O,ge-3,3)):(re(O,Z,O.bl_tree),ne(O,ge-11,7));he=I,Ge=(ge=0)===ve?(Te=138,3):I===ve?(Te=6,3):(Te=7,4)}}h(se);var ee=!1;function z(O,U,de,pe){ne(O,(p<<1)+(pe?1:0),3),(function(I,he,ve,ge){Se(I),ae(I,ve),ae(I,~ve),f.arraySet(I.pending_buf,I.window,he,ve,I.pending),I.pending+=ve})(O,U,de)}c._tr_init=function(O){ee||((function(){var U,de,pe,I,he,ve=new Array(q+1);for(I=pe=0;I<v-1;I++)for(le[I]=pe,U=0;U<1<<B[I];U++)j[pe++]=I;for(j[pe-1]=I,I=he=0;I<16;I++)for(se[I]=he,U=0;U<1<<te[I];U++)$[he++]=I;for(he>>=7;I<b;I++)for(se[I]=he<<7,U=0;U<1<<te[I]-7;U++)$[256+he++]=I;for(de=0;de<=q;de++)ve[de]=0;for(U=0;U<=143;)Ae[2*U+1]=8,U++,ve[8]++;for(;U<=255;)Ae[2*U+1]=9,U++,ve[9]++;for(;U<=279;)Ae[2*U+1]=7,U++,ve[7]++;for(;U<=287;)Ae[2*U+1]=8,U++,ve[8]++;for(Ee(Ae,_+1,ve),U=0;U<b;U++)D[2*U+1]=5,D[2*U]=be(U,5);F=new ye(Ae,B,A+1,_,q),G=new ye(D,te,0,b,q),me=new ye(new Array(0),V,0,E,w)})(),ee=!0),O.l_desc=new C(O.dyn_ltree,F),O.d_desc=new C(O.dyn_dtree,G),O.bl_desc=new C(O.bl_tree,me),O.bi_buf=0,O.bi_valid=0,xe(O)},c._tr_stored_block=z,c._tr_flush_block=function(O,U,de,pe){var I,he,ve=0;0<O.level?(O.strm.data_type===2&&(O.strm.data_type=(function(ge){var Te,Ge=4093624447;for(Te=0;Te<=31;Te++,Ge>>>=1)if(1&Ge&&ge.dyn_ltree[2*Te]!==0)return d;if(ge.dyn_ltree[18]!==0||ge.dyn_ltree[20]!==0||ge.dyn_ltree[26]!==0)return m;for(Te=32;Te<A;Te++)if(ge.dyn_ltree[2*Te]!==0)return m;return d})(O)),qt(O,O.l_desc),qt(O,O.d_desc),ve=(function(ge){var Te;for(y(ge,ge.dyn_ltree,ge.l_desc.max_code),y(ge,ge.dyn_dtree,ge.d_desc.max_code),qt(ge,ge.bl_desc),Te=E-1;3<=Te&&ge.bl_tree[2*ce[Te]+1]===0;Te--);return ge.opt_len+=3*(Te+1)+5+5+4,Te})(O),I=O.opt_len+3+7>>>3,(he=O.static_len+3+7>>>3)<=I&&(I=he)):I=he=de+5,de+4<=I&&U!==-1?z(O,U,de,pe):O.strategy===4||he===I?(ne(O,2+(pe?1:0),3),Tt(O,Ae,D)):(ne(O,4+(pe?1:0),3),(function(ge,Te,Ge,Me){var Ct;for(ne(ge,Te-257,5),ne(ge,Ge-1,5),ne(ge,Me-4,4),Ct=0;Ct<Me;Ct++)ne(ge,ge.bl_tree[2*ce[Ct]+1],3);oe(ge,ge.dyn_ltree,Te-1),oe(ge,ge.dyn_dtree,Ge-1)})(O,O.l_desc.max_code+1,O.d_desc.max_code+1,ve+1),Tt(O,O.dyn_ltree,O.dyn_dtree)),xe(O),pe&&Se(O)},c._tr_tally=function(O,U,de){return O.pending_buf[O.d_buf+2*O.last_lit]=U>>>8&255,O.pending_buf[O.d_buf+2*O.last_lit+1]=255&U,O.pending_buf[O.l_buf+O.last_lit]=255&de,O.last_lit++,U===0?O.dyn_ltree[2*de]++:(O.matches++,U--,O.dyn_ltree[2*(j[de]+A+1)]++,O.dyn_dtree[2*R(U)]++),O.last_lit===O.lit_bufsize-1},c._tr_align=function(O){ne(O,2,3),re(O,J,Ae),(function(U){U.bi_valid===16?(ae(U,U.bi_buf),U.bi_buf=0,U.bi_valid=0):8<=U.bi_valid&&(U.pending_buf[U.pending++]=255&U.bi_buf,U.bi_buf>>=8,U.bi_valid-=8)})(O)}},{"../utils/common":41}],53:[function(s,u,c){u.exports=function(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}},{}],54:[function(s,u,c){(function(f){(function(d,m){if(!d.setImmediate){var h,p,v,A,_=1,b={},E=!1,S=d.document,q=Object.getPrototypeOf&&Object.getPrototypeOf(d);q=q&&q.setTimeout?q:d,h={}.toString.call(d.process)==="[object process]"?function(M){process.nextTick(function(){w(M)})}:(function(){if(d.postMessage&&!d.importScripts){var M=!0,L=d.onmessage;return d.onmessage=function(){M=!1},d.postMessage("","*"),d.onmessage=L,M}})()?(A="setImmediate$"+Math.random()+"$",d.addEventListener?d.addEventListener("message",J,!1):d.attachEvent("onmessage",J),function(M){d.postMessage(A+M,"*")}):d.MessageChannel?((v=new MessageChannel).port1.onmessage=function(M){w(M.data)},function(M){v.port2.postMessage(M)}):S&&"onreadystatechange"in S.createElement("script")?(p=S.documentElement,function(M){var L=S.createElement("script");L.onreadystatechange=function(){w(M),L.onreadystatechange=null,p.removeChild(L),L=null},p.appendChild(L)}):function(M){setTimeout(w,0,M)},q.setImmediate=function(M){typeof M!="function"&&(M=new Function(""+M));for(var L=new Array(arguments.length-1),Z=0;Z<L.length;Z++)L[Z]=arguments[Z+1];var B={callback:M,args:L};return b[_]=B,h(_),_++},q.clearImmediate=x}function x(M){delete b[M]}function w(M){if(E)setTimeout(w,0,M);else{var L=b[M];if(L){E=!0;try{(function(Z){var B=Z.callback,te=Z.args;switch(te.length){case 0:B();break;case 1:B(te[0]);break;case 2:B(te[0],te[1]);break;case 3:B(te[0],te[1],te[2]);break;default:B.apply(m,te)}})(L)}finally{x(M),E=!1}}}}function J(M){M.source===d&&typeof M.data=="string"&&M.data.indexOf(A)===0&&w(+M.data.slice(A.length))}})(typeof self>"u"?f===void 0?this:f:self)}).call(this,typeof ua<"u"?ua:typeof self<"u"?self:typeof window<"u"?window:{})},{}]},{},[10])(10)})})(Ro)),Ro.exports}var U_=B_();const H_=Uo(U_);var Kl={exports:{}},G_=Kl.exports,zp;function F_(){return zp||(zp=1,(function(r,i){(function(s,u){u()})(G_,function(){function s(p,v){return typeof v>"u"?v={autoBom:!1}:typeof v!="object"&&(console.warn("Deprecated: Expected third argument to be a object"),v={autoBom:!v}),v.autoBom&&/^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(p.type)?new Blob(["\uFEFF",p],{type:p.type}):p}function u(p,v,A){var _=new XMLHttpRequest;_.open("GET",p),_.responseType="blob",_.onload=function(){h(_.response,v,A)},_.onerror=function(){console.error("could not download file")},_.send()}function c(p){var v=new XMLHttpRequest;v.open("HEAD",p,!1);try{v.send()}catch{}return 200<=v.status&&299>=v.status}function f(p){try{p.dispatchEvent(new MouseEvent("click"))}catch{var v=document.createEvent("MouseEvents");v.initMouseEvent("click",!0,!0,window,0,0,0,80,20,!1,!1,!1,!1,0,null),p.dispatchEvent(v)}}var d=typeof window=="object"&&window.window===window?window:typeof self=="object"&&self.self===self?self:typeof ua=="object"&&ua.global===ua?ua:void 0,m=d.navigator&&/Macintosh/.test(navigator.userAgent)&&/AppleWebKit/.test(navigator.userAgent)&&!/Safari/.test(navigator.userAgent),h=d.saveAs||(typeof window!="object"||window!==d?function(){}:"download"in HTMLAnchorElement.prototype&&!m?function(p,v,A){var _=d.URL||d.webkitURL,b=document.createElement("a");v=v||p.name||"download",b.download=v,b.rel="noopener",typeof p=="string"?(b.href=p,b.origin===location.origin?f(b):c(b.href)?u(p,v,A):f(b,b.target="_blank")):(b.href=_.createObjectURL(p),setTimeout(function(){_.revokeObjectURL(b.href)},4e4),setTimeout(function(){f(b)},0))}:"msSaveOrOpenBlob"in navigator?function(p,v,A){if(v=v||p.name||"download",typeof p!="string")navigator.msSaveOrOpenBlob(s(p,A),v);else if(c(p))u(p,v,A);else{var _=document.createElement("a");_.href=p,_.target="_blank",setTimeout(function(){f(_)})}}:function(p,v,A,_){if(_=_||open("","_blank"),_&&(_.document.title=_.document.body.innerText="downloading..."),typeof p=="string")return u(p,v,A);var b=p.type==="application/octet-stream",E=/constructor/i.test(d.HTMLElement)||d.safari,S=/CriOS\/[\d]+/.test(navigator.userAgent);if((S||b&&E||m)&&typeof FileReader<"u"){var q=new FileReader;q.onloadend=function(){var J=q.result;J=S?J:J.replace(/^data:[^;]*;/,"data:attachment/file;"),_?_.location.href=J:location=J,_=null},q.readAsDataURL(p)}else{var x=d.URL||d.webkitURL,w=x.createObjectURL(p);_?_.location=w:location.href=w,_=null,setTimeout(function(){x.revokeObjectURL(w)},4e4)}});d.saveAs=h.saveAs=h,r.exports=h})})(Kl)),Kl.exports}var Y_=F_();function V_({music:r,children:i}){const[s,u]=X.useState(!1),{t:c}=St(),f=[{url:r.coverUrl,name:r.coverUrl.split("/").pop()||"cover.png"}];r.tracks.forEach(m=>{f.push({url:m.fileUrl,name:m.name+".flac"})}),console.log(f);const d=async()=>{u(!0);const m=new H_;try{const h=f.map(async v=>{const A=await fetch(v.url);if(!A.ok)throw new Error(`Erreur lors de la récupération de ${v.name}`);const _=await A.blob();m.file(v.name,_)});await Promise.all(h);const p=await m.generateAsync({type:"blob"});Y_.saveAs(p,"stemcorp.zip")}catch(h){console.error("Erreur lors de la création du ZIP :",h)}finally{u(!1)}};return Y.jsx("button",{className:"download-zip-button","aria-label":c("song.download",{title:r.title}),"aria-busy":s,onClick:d,disabled:s,children:i})}const Q_={spotify:Y.jsx(h_,{className:"platform-icon"}),applemusic:Y.jsx(k_,{className:"platform-icon"}),deezer:Y.jsx(A_,{className:"platform-icon"}),youtube:Y.jsx(N_,{className:"platform-icon"}),soundcloud:Y.jsx(g_,{className:"platform-icon"})};function P_({song:r}){return Y.jsxs("div",{className:"platforms",children:[Object.entries(r.platforms).map(([i,s])=>Y.jsx(nn,{to:s,target:"_blank",rel:"noopener noreferrer",className:"platform-link",children:Q_[i.toLowerCase()]||i},i)),Y.jsx(V_,{music:r,children:Y.jsx(D_,{className:"platform-icon"})})]})}function Z_({song:r,parentProject:i}){const{t:s}=St();return Y.jsxs("div",{className:"main-data-header",children:[Y.jsx("div",{className:"part left-part",children:i&&i.type!==Ve.SINGLE?Y.jsxs(nn,{to:qi(i.title,i.type),className:"back-to-project",children:[Y.jsx(x_,{"aria-hidden":"true"}),i.title]}):Y.jsx("div",{className:"back-to-project-placeholder"})}),Y.jsxs("div",{className:"header-song-info part",children:[Y.jsxs("div",{className:"song-info",children:[Y.jsx("img",{src:r.coverUrl,alt:s("song.coverAlt",{title:r.title}),className:"cover-image"}),Y.jsx("div",{className:"song-details",children:Y.jsxs("div",{className:"song-text-info",children:[Y.jsx("h1",{className:"song-title",children:r.title}),Y.jsx("p",{className:"song-type",children:s(`musicType.${r.type.toLowerCase()}`)})]})})]}),Y.jsx(P_,{song:r})]}),Y.jsx("div",{className:"part"})]})}function I_({parent:r}){const{t:i}=St();return Y.jsxs("div",{className:"track-list-container",children:[Y.jsx("h2",{children:i("song.trackList")}),Y.jsx("div",{className:"track-list",children:r.tracks.map((s,u)=>Y.jsx($h,{track:s,index:u,parent:r},s.name))})]})}const K_=({song:r,parentProject:i})=>{const s=r.type===Ve.SINGLE,u=r.tracks[0];return Y.jsxs("div",{className:`song-pages-layout${s?" single-song-layout":""}`,children:[Y.jsx("div",{className:"main-data",children:Y.jsx(Z_,{song:r,parentProject:i})}),s&&u&&Y.jsx("div",{className:"single-track-section",children:Y.jsx($h,{track:u,index:0})}),Y.jsx("div",{className:`bottom-section${s?" single-lyrics-card":""}`,children:s?Y.jsx(z_,{lyrics:u?.lyrics}):Y.jsx(I_,{parent:r})})]})};function X_(){const{parentType:r,parentTitle:i,type:s,title:u}=a0(),c=Po(),{t:f}=St(),d=()=>Y.jsx("div",{className:"song-not-found",children:Y.jsx("h1",{children:f("song.notFound")})}),m=v=>{switch(v){case Ve.ALBUM.toLowerCase():return Ve.ALBUM;case Ve.EP.toLowerCase():return Ve.EP;case Ve.SINGLE.toLowerCase():return Ve.SINGLE;default:throw"Type incorecte : "+v}};if(!s)return console.error("Type not found"),d();let h,p;if(!i||!r)h=c.musics.get(m(s))?.find(v=>v.title.toLowerCase()===u?.toLowerCase());else{const v=c.musics.get(m(r))?.find(_=>_.title.toLowerCase()===i?.toLowerCase());if(!v)return d();p=v;const A=v?.tracks.find(_=>nr(_.name).toLowerCase()===u?.toLowerCase());A&&(h={title:nr(A.name),coverUrl:v.coverUrl,platforms:v.platforms,type:Ve.SINGLE,releaseDate:v.releaseDate,tracks:[A],available:v.available})}return h?Y.jsx("div",{className:"song-pages-detail",children:Y.jsx(K_,{song:h,parentProject:p})}):(console.error("Song not found"),d())}function $_({song:r}){return Y.jsxs(nn,{to:qi(r.title,r.type),className:"song-card",children:[Y.jsx("div",{className:"song-cover-wrapper",children:Y.jsx("img",{src:r.coverUrl,alt:r.title,className:"song-cover"})}),Y.jsx("div",{className:"song-info",children:Y.jsx("h3",{className:"song-title",children:r.title})})]})}const mn={All:"All",Album:Ve.ALBUM,Single:Ve.SINGLE,EP:Ve.EP};function W_({currentType:r}){const{loading:i,musics:s}=Po(),{t:u}=St();if(i)return Y.jsx("div",{className:"loading",children:u("common.loading")});const c=r===mn.All?Array.from(s.values()).flat().sort((f,d)=>{const m=d?.releaseDate?new Date(d.releaseDate).getTime():0,h=f?.releaseDate?new Date(f.releaseDate).getTime():0;return m-h}):s.get(r)||[];return c.length===0?Y.jsx("div",{className:"no-songs",children:u("songs.noneFound")}):Y.jsx("div",{className:"songs-grid",children:c.map(f=>Y.jsx($_,{song:f},f.title))})}function ej({value:r,onChange:i}){const{t:s}=St();return Y.jsxs("div",{className:"type-selector",children:[Y.jsx("button",{className:r===mn.All?"active":"",onClick:()=>i(mn.All),children:s("filter.all")}),Y.jsx("button",{className:r===mn.Album?"active":"",onClick:()=>i(mn.Album),children:s("filter.album")}),Y.jsx("button",{className:r===mn.Single?"active":"",onClick:()=>i(mn.Single),children:s("filter.single")}),Y.jsx("button",{className:r===mn.EP?"active":"",onClick:()=>i(mn.EP),children:s("filter.ep")})]})}function tj(){const[r,i]=X.useState(mn.All);return Y.jsxs("div",{className:"songs-list-with-selector",children:[Y.jsx(ej,{value:r,onChange:i}),Y.jsx(W_,{currentType:r})]})}function nj(r){return _t({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M64 32C28.7 32 0 60.7 0 96V416c0 35.3 28.7 64 64 64H384c35.3 0 64-28.7 64-64V96c0-35.3-28.7-64-64-64H64zm297.1 84L257.3 234.6 379.4 396H283.8L209 298.1 123.3 396H75.8l111-126.9L69.7 116h98l67.7 89.5L313.6 116h47.5zM323.3 367.6L153.4 142.9H125.1L296.9 367.6h26.3z"},child:[]}]})(r)}function aj(){const{t:r}=St();return Y.jsxs("div",{className:"contact-page",children:[Y.jsxs("div",{className:"contact-business contact-container",children:[Y.jsx("h1",{children:r("contact.business")}),Y.jsx("div",{className:"contact-info",children:Y.jsxs("p",{children:[r("contact.email")," ",Y.jsx("a",{href:"mailto:lilstempro@gmail.com",children:"lilstempro@gmail.com"})]})})]}),Y.jsxs("div",{className:"reseaux-sociaux contact-container",children:[Y.jsx("h1",{children:r("contact.social")}),Y.jsxs("div",{className:"contact-info",children:[Y.jsx("p",{children:Y.jsx("a",{href:"https://www.instagram.com/stem_dotcom/",target:"_blank",rel:"noopener noreferrer",children:Y.jsxs("span",{className:"social-icon-and-text",children:[Y.jsx(v_,{}),"Instagram"]})})}),Y.jsx("p",{children:Y.jsx("a",{href:"https://x.com/lil_stem",target:"_blank",rel:"noopener noreferrer",children:Y.jsxs("span",{className:"social-icon-and-text",children:[Y.jsx(nj,{}),"X"]})})}),Y.jsx("p",{children:Y.jsx("a",{href:"https://www.tiktok.com/@stem_dotcom?_r=1&_t=ZN-951PepPPeMw",target:"_blank",rel:"noopener noreferrer",children:Y.jsxs("span",{className:"social-icon-and-text",children:[Y.jsx(L_,{}),"TikTok"]})})})]})]})]})}const sj=()=>Y.jsxs(A0,{children:[Y.jsx(ys,{path:"/",element:Y.jsx(Rp,{})}),Y.jsx(ys,{path:"/all-songs",element:Y.jsx(tj,{})}),Y.jsx(ys,{path:"/contact",element:Y.jsx(aj,{})}),Y.jsx(ys,{path:"/songs/:parentType?/:parentTitle?/:type/:title",element:Y.jsx(X_,{})}),Y.jsx(ys,{path:"*",element:Y.jsx(Rp,{})})]});function ij(){const{i18n:r}=St(),{pathname:i}=ca(),{currentTrack:s}=Xh();return X.useEffect(()=>{document.documentElement.lang=r.resolvedLanguage||"fr"},[r.resolvedLanguage]),X.useEffect(()=>{window.scrollTo(0,0)},[i]),Y.jsxs("main",{className:s?"has-audio-player":void 0,children:[Y.jsx(eb,{}),Y.jsx("div",{className:"app-content",children:Y.jsx(sj,{})}),Y.jsx(tb,{})]})}const{slice:lj,forEach:rj}=[];function uj(r){return rj.call(lj.call(arguments,1),i=>{if(i)for(const s in i)r[s]===void 0&&(r[s]=i[s])}),r}function Zo(r){try{return decodeURIComponent(r)}catch{return r}}function oj(r){return typeof r=="string"&&/^[A-Za-z0-9_@.-]{1,128}$/.test(r)&&r.indexOf("..")<0&&["__proto__","constructor","prototype"].indexOf(r)<0}const Lp=/^[\u0009\u0020-\u007e\u0080-\u00ff]+$/,cj=(r,i,s={path:"/"})=>{const u=s,c=encodeURIComponent(i);let f=`${r}=${c}`;if(u.maxAge>0){const d=u.maxAge-0;if(Number.isNaN(d))throw new Error("maxAge should be a Number");f+=`; Max-Age=${Math.floor(d)}`}if(u.domain){if(!Lp.test(u.domain))throw new TypeError("option domain is invalid");f+=`; Domain=${u.domain}`}if(u.path){if(!Lp.test(u.path))throw new TypeError("option path is invalid");f+=`; Path=${u.path}`}if(u.expires){if(typeof u.expires.toUTCString!="function")throw new TypeError("option expires is invalid");f+=`; Expires=${u.expires.toUTCString()}`}if(u.httpOnly&&(f+="; HttpOnly"),u.secure&&(f+="; Secure"),u.sameSite)switch(typeof u.sameSite=="string"?u.sameSite.toLowerCase():u.sameSite){case!0:f+="; SameSite=Strict";break;case"lax":f+="; SameSite=Lax";break;case"strict":f+="; SameSite=Strict";break;case"none":f+="; SameSite=None";break;default:throw new TypeError("option sameSite is invalid")}return u.partitioned&&(f+="; Partitioned"),f},Dp={create(r,i,s,u,c={path:"/",sameSite:"strict"}){s&&(c.expires=new Date,c.expires.setTime(c.expires.getTime()+s*60*1e3)),u&&(c.domain=u),document.cookie=cj(r,i,c)},read(r){const i=`${r}=`,s=document.cookie.split(";");for(let u=0;u<s.length;u++){let c=s[u];for(;c.charAt(0)===" ";)c=c.substring(1,c.length);if(c.indexOf(i)===0)return Zo(c.substring(i.length,c.length))}return null},remove(r,i){this.create(r,"",-1,i)}};var fj={name:"cookie",lookup({lookupCookie:r}){if(r&&typeof document<"u")return Dp.read(r)||void 0},cacheUserLanguage(r,{lookupCookie:i,cookieMinutes:s,cookieDomain:u,cookieOptions:c}){i&&typeof document<"u"&&Dp.create(i,r,s,u,c)}},dj={name:"querystring",lookup({lookupQuerystring:r}){let i;if(typeof window<"u"){let{search:s}=window.location;!window.location.search&&window.location.hash?.indexOf("?")>-1&&(s=window.location.hash.substring(window.location.hash.indexOf("?")));const c=s.substring(1).split("&");for(let f=0;f<c.length;f++){const d=c[f].indexOf("=");d>0&&c[f].substring(0,d)===r&&(i=Zo(c[f].substring(d+1)))}}return i}},mj={name:"hash",lookup({lookupHash:r,lookupFromHashIndex:i}){let s;if(typeof window<"u"){const{hash:u}=window.location;if(u&&u.length>2){const c=u.substring(1);if(r){const f=c.split("&");for(let d=0;d<f.length;d++){const m=f[d].indexOf("=");m>0&&f[d].substring(0,m)===r&&(s=Zo(f[d].substring(m+1)))}}if(s)return s;if(!s&&i>-1){const f=u.match(/\/([a-zA-Z][a-zA-Z0-9-]*)?/g);return Array.isArray(f)?f[typeof i=="number"?i:0]?.replace("/",""):void 0}}}return s}};let vs=null;const kp=()=>{if(vs!==null)return vs;try{if(vs=typeof window<"u"&&window.localStorage!==null,!vs)return!1;const r="i18next.translate.boo";window.localStorage.setItem(r,"foo"),window.localStorage.removeItem(r)}catch{vs=!1}return vs};var pj={name:"localStorage",lookup({lookupLocalStorage:r}){if(r&&kp())return window.localStorage.getItem(r)||void 0},cacheUserLanguage(r,{lookupLocalStorage:i}){i&&kp()&&window.localStorage.setItem(i,r)}};let As=null;const Np=()=>{if(As!==null)return As;try{if(As=typeof window<"u"&&window.sessionStorage!==null,!As)return!1;const r="i18next.translate.boo";window.sessionStorage.setItem(r,"foo"),window.sessionStorage.removeItem(r)}catch{As=!1}return As};var hj={name:"sessionStorage",lookup({lookupSessionStorage:r}){if(r&&Np())return window.sessionStorage.getItem(r)||void 0},cacheUserLanguage(r,{lookupSessionStorage:i}){i&&Np()&&window.sessionStorage.setItem(i,r)}},gj={name:"navigator",lookup(r){const i=[];if(typeof navigator<"u"){const{languages:s,userLanguage:u,language:c}=navigator;if(s)for(let f=0;f<s.length;f++)i.push(s[f]);u&&i.push(u),c&&i.push(c)}return i.length>0?i:void 0}},vj={name:"htmlTag",lookup({htmlTag:r}){let i;const s=r||(typeof document<"u"?document.documentElement:null);return s&&typeof s.getAttribute=="function"&&(i=s.getAttribute("lang")),i}},Aj={name:"path",lookup({lookupFromPathIndex:r}){if(typeof window>"u")return;const i=window.location.pathname.match(/\/([a-zA-Z][a-zA-Z0-9-]*)?/g);return Array.isArray(i)?i[typeof r=="number"?r:0]?.replace("/",""):void 0}},yj={name:"subdomain",lookup({lookupFromSubdomainIndex:r}){const i=typeof r=="number"?r:0,s=typeof window<"u"&&window.location?.hostname?.split(".").slice(i).join("."),u=s&&s.match(/^(\w{2,5}(?:-(?:[a-z]{4}|[a-z]{2}|\d{3}))*)\.(([a-z0-9-]{1,63}\.[a-z]{2,6})|localhost)/i);if(u)return u[1]}};let Wh=!1;try{document.cookie,Wh=!0}catch{}const eg=["querystring","cookie","localStorage","sessionStorage","navigator","htmlTag"];Wh||eg.splice(1,1);const bj=()=>({order:eg,lookupQuerystring:"lng",lookupCookie:"i18next",lookupLocalStorage:"i18nextLng",lookupSessionStorage:"i18nextLng",caches:["localStorage"],excludeCacheFor:["cimode"],convertDetectedLanguage:r=>r});class tg{constructor(i,s={}){this.type="languageDetector",this.detectors={},this.init(i,s)}init(i={languageUtils:{}},s={},u={}){this.services=i,this.options=uj(s,this.options||{},bj()),typeof this.options.convertDetectedLanguage=="string"&&this.options.convertDetectedLanguage.indexOf("15897")>-1&&(this.options.convertDetectedLanguage=c=>c.replace("-","_")),this.options.lookupFromUrlIndex&&(this.options.lookupFromPathIndex=this.options.lookupFromUrlIndex),this.i18nOptions=u,this.addDetector(fj),this.addDetector(dj),this.addDetector(pj),this.addDetector(hj),this.addDetector(gj),this.addDetector(vj),this.addDetector(Aj),this.addDetector(yj),this.addDetector(mj)}addDetector(i){return this.detectors[i.name]=i,this}detect(i=this.options.order){let s=[];return i.forEach(u=>{if(this.detectors[u]){let c=this.detectors[u].lookup(this.options);c&&typeof c=="string"&&(c=[c]),c&&(s=s.concat(c))}}),s=s.filter(u=>oj(u)).map(u=>this.options.convertDetectedLanguage(u)),this.services&&this.services.languageUtils&&this.services.languageUtils.getBestMatchFromCodes?s:s.length>0?s[0]:null}cacheUserLanguage(i,s=this.options.caches){s&&(this.options.excludeCacheFor&&this.options.excludeCacheFor.indexOf(i)>-1||s.forEach(u=>{this.detectors[u]&&this.detectors[u].cacheUserLanguage(i,this.options)}))}}tg.type="languageDetector";const _j={latestRelease:"Latest release",home:"Home",allSongs:"All releases",contact:"Contact",openMenu:"Open menu",closeMenu:"Close menu",logoAlt:"StemCorp logo"},jj={label:"Language",switchToFrench:"Switch to French",switchToEnglish:"Switch to English"},Sj={all:"All",album:"Album",single:"Single",ep:"EP"},xj={loading:"Loading..."},Ej={noneFound:"No releases found."},Tj={label:"Back to top"},qj={label:"Audio player",nowPlaying:"Now playing: {{title}}",playTrack:"Play {{title}}",pauseTrack:"Pause {{title}}",previousTrack:"Previous track",nextTrack:"Next track",close:"Close player",error:"This track could not be played in this browser."},Cj={notFound:"Release not found",coverAlt:"{{title}} cover",lyrics:"Lyrics",trackList:"Track List",noLyrics:"Lyrics are not available.",download:"Download {{title}}",backToProject:"Back to {{title}}"},wj={album:"Album",single:"Single",ep:"EP"},Jj={business:"Business / Production:",email:"Email:",social:"Social media:"},Oj={copyright:"© {{year}} StemCorp. All rights reserved."},Rj={navigation:_j,language:jj,filter:Sj,common:xj,songs:Ej,scrollToTop:Tj,player:qj,song:Cj,musicType:wj,contact:Jj,footer:Oj},Mj={latestRelease:"Dernière sortie",home:"Accueil",allSongs:"Tous les titres",contact:"Contact",openMenu:"Ouvrir le menu",closeMenu:"Fermer le menu",logoAlt:"Logo StemCorp"},zj={label:"Langue",switchToFrench:"Passer en français",switchToEnglish:"Passer en anglais"},Lj={all:"Tout",album:"Album",single:"Single",ep:"EP"},Dj={loading:"Chargement..."},kj={noneFound:"Aucun titre trouvé."},Nj={label:"Revenir en haut"},Bj={label:"Lecteur audio",nowPlaying:"En lecture : {{title}}",playTrack:"Lire {{title}}",pauseTrack:"Mettre en pause {{title}}",previousTrack:"Piste précédente",nextTrack:"Piste suivante",close:"Fermer le lecteur",error:"Impossible de lire ce titre dans ce navigateur."},Uj={notFound:"Titre introuvable",coverAlt:"Pochette de {{title}}",lyrics:"Paroles",trackList:"Liste des pistes",noLyrics:"Aucune parole disponible.",download:"Télécharger {{title}}",backToProject:"Retour à {{title}}"},Hj={album:"Album",single:"Single",ep:"EP"},Gj={business:"Professionnel / Production :",email:"E-mail :",social:"Réseaux sociaux :"},Fj={copyright:"© {{year}} StemCorp. Tous droits réservés."},Yj={navigation:Mj,language:zj,filter:Lj,common:Dj,songs:kj,scrollToTop:Nj,player:Bj,song:Uj,musicType:Hj,contact:Gj,footer:Fj};Et.use(tg).use(Uy).init({resources:{en:{translation:Rj},fr:{translation:Yj}},fallbackLng:"fr",supportedLngs:["en","fr"],load:"languageOnly",interpolation:{escapeValue:!1},detection:{order:["localStorage","navigator"],lookupLocalStorage:"stemcorp-language",caches:["localStorage"]},react:{useSuspense:!1}});function Vj({children:r}){const{t:i}=St(),s=X.useRef(null),u=X.useRef(null),[c,f]=X.useState(null),[d,m]=X.useState(!1),[h,p]=X.useState(!1),[v,A]=X.useState(0);X.useEffect(()=>{const M=u.current;if(!M||!c){document.documentElement.style.removeProperty("--audio-player-height");return}const L=()=>{document.documentElement.style.setProperty("--audio-player-height",`${M.getBoundingClientRect().height}px`)},Z=new ResizeObserver(L);return Z.observe(M),L(),()=>{Z.disconnect(),document.documentElement.style.removeProperty("--audio-player-height")}},[c]);const _=X.useCallback(M=>{M instanceof DOMException&&M.name==="AbortError"||(console.error("Audio playback failed",M),m(!1),p(!0))},[]),b=X.useCallback((M,L,Z=[],B=-1)=>{const te=s.current;if(!te){p(!0);return}if(p(!1),c?.fileUrl===M.fileUrl){te.paused?(te.ended&&(te.currentTime=0,A(0)),te.play().catch(_)):te.pause();return}f({fileUrl:M.fileUrl,title:L,playlist:Z,playlistIndex:B}),te.src=M.fileUrl,te.currentTime=0,A(0),te.play().catch(_)},[c,_]),E=X.useCallback(M=>{const L=s.current,Z=c?.playlist[M];!L||!c||!Z||(p(!1),f({...c,...Z,playlistIndex:M}),L.src=Z.fileUrl,L.currentTime=0,A(0),L.play().catch(_))},[c,_]),S=()=>{const M=(c?.playlistIndex??-1)+1;if(!c||M>=c.playlist.length){m(!1);return}E(M)},q=()=>{const M=s.current;if(!(!M||!c)){if(M.currentTime>3){M.currentTime=0,A(0);return}E(c.playlistIndex-1)}},x=c!==null&&(c.playlistIndex>0||v>3),w=c!==null&&c.playlistIndex+1<c.playlist.length,J=()=>{const M=s.current;M&&(M.pause(),M.removeAttribute("src"),M.load()),f(null),m(!1),p(!1),A(0)};return Y.jsxs(Kh.Provider,{value:{currentTrack:c,isPlaying:d,toggleTrack:b},children:[r,Y.jsxs("div",{ref:u,className:`audio-player${c?" audio-player--active":""}`,role:"region","aria-label":i("player.label"),"aria-hidden":!c,children:[c&&Y.jsx("button",{type:"button",className:"audio-player-close","aria-label":i("player.close"),onClick:J,children:Y.jsx("span",{"aria-hidden":"true",children:"×"})}),c&&Y.jsx("span",{className:"audio-player-title",children:i("player.nowPlaying",{title:c.title})}),c&&Y.jsxs("div",{className:"audio-player-track-controls",children:[Y.jsx("button",{type:"button",className:"audio-player-track-control","aria-label":i("player.previousTrack"),disabled:!x,onClick:q,children:Y.jsx(b_,{"aria-hidden":"true"})}),Y.jsx("button",{type:"button",className:"audio-player-track-control","aria-label":i("player.nextTrack"),disabled:!w,onClick:()=>E(c.playlistIndex+1),children:Y.jsx(y_,{"aria-hidden":"true"})})]}),Y.jsx("audio",{ref:s,"aria-label":i("player.label"),controls:!0,preload:"none",onPlay:()=>m(!0),onPause:()=>m(!1),onTimeUpdate:M=>A(M.currentTarget.currentTime),onSeeked:M=>A(M.currentTarget.currentTime),onEnded:S,onError:M=>{const L=M.currentTarget.error;L&&_(L)}}),h&&Y.jsx("span",{className:"audio-player-error",role:"alert",children:i("player.error")})]})]})}function Qj({children:r}){const[i,s]=X.useState(new Map([[Ve.ALBUM,[]],[Ve.EP,[]],[Ve.SINGLE,[]]])),[u,c]=X.useState(!0);return X.useEffect(()=>{Ih().then(f=>{const d=new Map([[Ve.ALBUM,[]],[Ve.EP,[]],[Ve.SINGLE,[]]]);f.forEach(m=>{d.get(m.type)?.push(m)}),s(d),c(!1)})},[]),Y.jsx(uh.Provider,{value:{musics:i,loading:u},children:r})}EA.createRoot(document.getElementById("root")).render(Y.jsx(oa.StrictMode,{children:Y.jsx(H0,{children:Y.jsx(Qj,{children:Y.jsx(Vj,{children:Y.jsx(ij,{})})})})}));

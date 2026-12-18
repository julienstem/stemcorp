(function(){const i=document.createElement("link").relList;if(i&&i.supports&&i.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))u(o);new MutationObserver(o=>{for(const f of o)if(f.type==="childList")for(const m of f.addedNodes)m.tagName==="LINK"&&m.rel==="modulepreload"&&u(m)}).observe(document,{childList:!0,subtree:!0});function s(o){const f={};return o.integrity&&(f.integrity=o.integrity),o.referrerPolicy&&(f.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?f.credentials="include":o.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function u(o){if(o.ep)return;o.ep=!0;const f=s(o);fetch(o.href,f)}})();var oa=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function Io(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var To={exports:{}},vi={};var np;function qA(){if(np)return vi;np=1;var r=Symbol.for("react.transitional.element"),i=Symbol.for("react.fragment");function s(u,o,f){var m=null;if(f!==void 0&&(m=""+f),o.key!==void 0&&(m=""+o.key),"key"in o){f={};for(var d in o)d!=="key"&&(f[d]=o[d])}else f=o;return o=f.ref,{$$typeof:r,type:u,key:m,ref:o!==void 0?o:null,props:f}}return vi.Fragment=i,vi.jsx=s,vi.jsxs=s,vi}var ap;function CA(){return ap||(ap=1,To.exports=qA()),To.exports}var V=CA(),qo={exports:{}},Je={};var sp;function wA(){if(sp)return Je;sp=1;var r=Symbol.for("react.transitional.element"),i=Symbol.for("react.portal"),s=Symbol.for("react.fragment"),u=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),m=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),A=Symbol.for("react.activity"),_=Symbol.iterator;function y(C){return C===null||typeof C!="object"?null:(C=_&&C[_]||C["@@iterator"],typeof C=="function"?C:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,T={};function x(C,R,ae){this.props=C,this.context=R,this.refs=T,this.updater=ae||E}x.prototype.isReactComponent={},x.prototype.setState=function(C,R){if(typeof C!="object"&&typeof C!="function"&&C!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,C,R,"setState")},x.prototype.forceUpdate=function(C){this.updater.enqueueForceUpdate(this,C,"forceUpdate")};function w(){}w.prototype=x.prototype;function J(C,R,ae){this.props=C,this.context=R,this.refs=T,this.updater=ae||E}var O=J.prototype=new w;O.constructor=J,S(O,x.prototype),O.isPureReactComponent=!0;var D=Array.isArray;function I(){}var B={H:null,A:null,T:null,S:null},te=Object.prototype.hasOwnProperty;function Y(C,R,ae){var ne=ae.ref;return{$$typeof:r,type:C,key:R,ref:ne!==void 0?ne:null,props:ae}}function ce(C,R){return Y(C.type,R,C.props)}function Ae(C){return typeof C=="object"&&C!==null&&C.$$typeof===r}function L(C){var R={"=":"=0",":":"=2"};return"$"+C.replace(/[=:]/g,function(ae){return R[ae]})}var $=/\/+/g;function j(C,R){return typeof C=="object"&&C!==null&&C.key!=null?L(""+C.key):R.toString(36)}function le(C){switch(C.status){case"fulfilled":return C.value;case"rejected":throw C.reason;default:switch(typeof C.status=="string"?C.then(I,I):(C.status="pending",C.then(function(R){C.status==="pending"&&(C.status="fulfilled",C.value=R)},function(R){C.status==="pending"&&(C.status="rejected",C.reason=R)})),C.status){case"fulfilled":return C.value;case"rejected":throw C.reason}}throw C}function F(C,R,ae,ne,re){var ye=typeof C;(ye==="undefined"||ye==="boolean")&&(C=null);var Ee=!1;if(C===null)Ee=!0;else switch(ye){case"bigint":case"string":case"number":Ee=!0;break;case"object":switch(C.$$typeof){case r:case i:Ee=!0;break;case v:return Ee=C._init,F(Ee(C._payload),R,ae,ne,re)}}if(Ee)return re=re(C),Ee=ne===""?"."+j(C,0):ne,D(re)?(ae="",Ee!=null&&(ae=Ee.replace($,"$&/")+"/"),F(re,R,ae,"",function(et){return et})):re!=null&&(Ae(re)&&(re=ce(re,ae+(re.key==null||C&&C.key===re.key?"":(""+re.key).replace($,"$&/")+"/")+Ee)),R.push(re)),1;Ee=0;var xe=ne===""?".":ne+":";if(D(C))for(var Se=0;Se<C.length;Se++)ne=C[Se],ye=xe+j(ne,Se),Ee+=F(ne,R,ae,ye,re);else if(Se=y(C),typeof Se=="function")for(C=Se.call(C),Se=0;!(ne=C.next()).done;)ne=ne.value,ye=xe+j(ne,Se++),Ee+=F(ne,R,ae,ye,re);else if(ye==="object"){if(typeof C.then=="function")return F(le(C),R,ae,ne,re);throw R=String(C),Error("Objects are not valid as a React child (found: "+(R==="[object Object]"?"object with keys {"+Object.keys(C).join(", ")+"}":R)+"). If you meant to render a collection of children, use an array instead.")}return Ee}function G(C,R,ae){if(C==null)return C;var ne=[],re=0;return F(C,ne,"","",function(ye){return R.call(ae,ye,re++)}),ne}function me(C){if(C._status===-1){var R=C._result;R=R(),R.then(function(ae){(C._status===0||C._status===-1)&&(C._status=1,C._result=ae)},function(ae){(C._status===0||C._status===-1)&&(C._status=2,C._result=ae)}),C._status===-1&&(C._status=0,C._result=R)}if(C._status===1)return C._result.default;throw C._result}var se=typeof reportError=="function"?reportError:function(C){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var R=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof C=="object"&&C!==null&&typeof C.message=="string"?String(C.message):String(C),error:C});if(!window.dispatchEvent(R))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",C);return}console.error(C)},be={map:G,forEach:function(C,R,ae){G(C,function(){R.apply(this,arguments)},ae)},count:function(C){var R=0;return G(C,function(){R++}),R},toArray:function(C){return G(C,function(R){return R})||[]},only:function(C){if(!Ae(C))throw Error("React.Children.only expected to receive a single React element child.");return C}};return Je.Activity=A,Je.Children=be,Je.Component=x,Je.Fragment=s,Je.Profiler=o,Je.PureComponent=J,Je.StrictMode=u,Je.Suspense=h,Je.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=B,Je.__COMPILER_RUNTIME={__proto__:null,c:function(C){return B.H.useMemoCache(C)}},Je.cache=function(C){return function(){return C.apply(null,arguments)}},Je.cacheSignal=function(){return null},Je.cloneElement=function(C,R,ae){if(C==null)throw Error("The argument must be a React element, but you passed "+C+".");var ne=S({},C.props),re=C.key;if(R!=null)for(ye in R.key!==void 0&&(re=""+R.key),R)!te.call(R,ye)||ye==="key"||ye==="__self"||ye==="__source"||ye==="ref"&&R.ref===void 0||(ne[ye]=R[ye]);var ye=arguments.length-2;if(ye===1)ne.children=ae;else if(1<ye){for(var Ee=Array(ye),xe=0;xe<ye;xe++)Ee[xe]=arguments[xe+2];ne.children=Ee}return Y(C.type,re,ne)},Je.createContext=function(C){return C={$$typeof:m,_currentValue:C,_currentValue2:C,_threadCount:0,Provider:null,Consumer:null},C.Provider=C,C.Consumer={$$typeof:f,_context:C},C},Je.createElement=function(C,R,ae){var ne,re={},ye=null;if(R!=null)for(ne in R.key!==void 0&&(ye=""+R.key),R)te.call(R,ne)&&ne!=="key"&&ne!=="__self"&&ne!=="__source"&&(re[ne]=R[ne]);var Ee=arguments.length-2;if(Ee===1)re.children=ae;else if(1<Ee){for(var xe=Array(Ee),Se=0;Se<Ee;Se++)xe[Se]=arguments[Se+2];re.children=xe}if(C&&C.defaultProps)for(ne in Ee=C.defaultProps,Ee)re[ne]===void 0&&(re[ne]=Ee[ne]);return Y(C,ye,re)},Je.createRef=function(){return{current:null}},Je.forwardRef=function(C){return{$$typeof:d,render:C}},Je.isValidElement=Ae,Je.lazy=function(C){return{$$typeof:v,_payload:{_status:-1,_result:C},_init:me}},Je.memo=function(C,R){return{$$typeof:p,type:C,compare:R===void 0?null:R}},Je.startTransition=function(C){var R=B.T,ae={};B.T=ae;try{var ne=C(),re=B.S;re!==null&&re(ae,ne),typeof ne=="object"&&ne!==null&&typeof ne.then=="function"&&ne.then(I,se)}catch(ye){se(ye)}finally{R!==null&&ae.types!==null&&(R.types=ae.types),B.T=R}},Je.unstable_useCacheRefresh=function(){return B.H.useCacheRefresh()},Je.use=function(C){return B.H.use(C)},Je.useActionState=function(C,R,ae){return B.H.useActionState(C,R,ae)},Je.useCallback=function(C,R){return B.H.useCallback(C,R)},Je.useContext=function(C){return B.H.useContext(C)},Je.useDebugValue=function(){},Je.useDeferredValue=function(C,R){return B.H.useDeferredValue(C,R)},Je.useEffect=function(C,R){return B.H.useEffect(C,R)},Je.useEffectEvent=function(C){return B.H.useEffectEvent(C)},Je.useId=function(){return B.H.useId()},Je.useImperativeHandle=function(C,R,ae){return B.H.useImperativeHandle(C,R,ae)},Je.useInsertionEffect=function(C,R){return B.H.useInsertionEffect(C,R)},Je.useLayoutEffect=function(C,R){return B.H.useLayoutEffect(C,R)},Je.useMemo=function(C,R){return B.H.useMemo(C,R)},Je.useOptimistic=function(C,R){return B.H.useOptimistic(C,R)},Je.useReducer=function(C,R,ae){return B.H.useReducer(C,R,ae)},Je.useRef=function(C){return B.H.useRef(C)},Je.useState=function(C){return B.H.useState(C)},Je.useSyncExternalStore=function(C,R,ae){return B.H.useSyncExternalStore(C,R,ae)},Je.useTransition=function(){return B.H.useTransition()},Je.version="19.2.0",Je}var ip;function Ko(){return ip||(ip=1,qo.exports=wA()),qo.exports}var Z=Ko();const ca=Io(Z);var Co={exports:{}},Ai={},wo={exports:{}},Jo={};var lp;function JA(){return lp||(lp=1,(function(r){function i(F,G){var me=F.length;F.push(G);e:for(;0<me;){var se=me-1>>>1,be=F[se];if(0<o(be,G))F[se]=G,F[me]=be,me=se;else break e}}function s(F){return F.length===0?null:F[0]}function u(F){if(F.length===0)return null;var G=F[0],me=F.pop();if(me!==G){F[0]=me;e:for(var se=0,be=F.length,C=be>>>1;se<C;){var R=2*(se+1)-1,ae=F[R],ne=R+1,re=F[ne];if(0>o(ae,me))ne<be&&0>o(re,ae)?(F[se]=re,F[ne]=me,se=ne):(F[se]=ae,F[R]=me,se=R);else if(ne<be&&0>o(re,me))F[se]=re,F[ne]=me,se=ne;else break e}}return G}function o(F,G){var me=F.sortIndex-G.sortIndex;return me!==0?me:F.id-G.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;r.unstable_now=function(){return f.now()}}else{var m=Date,d=m.now();r.unstable_now=function(){return m.now()-d}}var h=[],p=[],v=1,A=null,_=3,y=!1,E=!1,S=!1,T=!1,x=typeof setTimeout=="function"?setTimeout:null,w=typeof clearTimeout=="function"?clearTimeout:null,J=typeof setImmediate<"u"?setImmediate:null;function O(F){for(var G=s(p);G!==null;){if(G.callback===null)u(p);else if(G.startTime<=F)u(p),G.sortIndex=G.expirationTime,i(h,G);else break;G=s(p)}}function D(F){if(S=!1,O(F),!E)if(s(h)!==null)E=!0,I||(I=!0,L());else{var G=s(p);G!==null&&le(D,G.startTime-F)}}var I=!1,B=-1,te=5,Y=-1;function ce(){return T?!0:!(r.unstable_now()-Y<te)}function Ae(){if(T=!1,I){var F=r.unstable_now();Y=F;var G=!0;try{e:{E=!1,S&&(S=!1,w(B),B=-1),y=!0;var me=_;try{t:{for(O(F),A=s(h);A!==null&&!(A.expirationTime>F&&ce());){var se=A.callback;if(typeof se=="function"){A.callback=null,_=A.priorityLevel;var be=se(A.expirationTime<=F);if(F=r.unstable_now(),typeof be=="function"){A.callback=be,O(F),G=!0;break t}A===s(h)&&u(h),O(F)}else u(h);A=s(h)}if(A!==null)G=!0;else{var C=s(p);C!==null&&le(D,C.startTime-F),G=!1}}break e}finally{A=null,_=me,y=!1}G=void 0}}finally{G?L():I=!1}}}var L;if(typeof J=="function")L=function(){J(Ae)};else if(typeof MessageChannel<"u"){var $=new MessageChannel,j=$.port2;$.port1.onmessage=Ae,L=function(){j.postMessage(null)}}else L=function(){x(Ae,0)};function le(F,G){B=x(function(){F(r.unstable_now())},G)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(F){F.callback=null},r.unstable_forceFrameRate=function(F){0>F||125<F?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):te=0<F?Math.floor(1e3/F):5},r.unstable_getCurrentPriorityLevel=function(){return _},r.unstable_next=function(F){switch(_){case 1:case 2:case 3:var G=3;break;default:G=_}var me=_;_=G;try{return F()}finally{_=me}},r.unstable_requestPaint=function(){T=!0},r.unstable_runWithPriority=function(F,G){switch(F){case 1:case 2:case 3:case 4:case 5:break;default:F=3}var me=_;_=F;try{return G()}finally{_=me}},r.unstable_scheduleCallback=function(F,G,me){var se=r.unstable_now();switch(typeof me=="object"&&me!==null?(me=me.delay,me=typeof me=="number"&&0<me?se+me:se):me=se,F){case 1:var be=-1;break;case 2:be=250;break;case 5:be=1073741823;break;case 4:be=1e4;break;default:be=5e3}return be=me+be,F={id:v++,callback:G,priorityLevel:F,startTime:me,expirationTime:be,sortIndex:-1},me>se?(F.sortIndex=me,i(p,F),s(h)===null&&F===s(p)&&(S?(w(B),B=-1):S=!0,le(D,me-se))):(F.sortIndex=be,i(h,F),E||y||(E=!0,I||(I=!0,L()))),F},r.unstable_shouldYield=ce,r.unstable_wrapCallback=function(F){var G=_;return function(){var me=_;_=G;try{return F.apply(this,arguments)}finally{_=me}}}})(Jo)),Jo}var rp;function MA(){return rp||(rp=1,wo.exports=JA()),wo.exports}var Mo={exports:{}},jt={};var up;function RA(){if(up)return jt;up=1;var r=Ko();function i(h){var p="https://react.dev/errors/"+h;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)p+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+h+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function s(){}var u={d:{f:s,r:function(){throw Error(i(522))},D:s,C:s,L:s,m:s,X:s,S:s,M:s},p:0,findDOMNode:null},o=Symbol.for("react.portal");function f(h,p,v){var A=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:A==null?null:""+A,children:h,containerInfo:p,implementation:v}}var m=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(h,p){if(h==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return jt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=u,jt.createPortal=function(h,p){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(i(299));return f(h,p,null,v)},jt.flushSync=function(h){var p=m.T,v=u.p;try{if(m.T=null,u.p=2,h)return h()}finally{m.T=p,u.p=v,u.d.f()}},jt.preconnect=function(h,p){typeof h=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,u.d.C(h,p))},jt.prefetchDNS=function(h){typeof h=="string"&&u.d.D(h)},jt.preinit=function(h,p){if(typeof h=="string"&&p&&typeof p.as=="string"){var v=p.as,A=d(v,p.crossOrigin),_=typeof p.integrity=="string"?p.integrity:void 0,y=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;v==="style"?u.d.S(h,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:A,integrity:_,fetchPriority:y}):v==="script"&&u.d.X(h,{crossOrigin:A,integrity:_,fetchPriority:y,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},jt.preinitModule=function(h,p){if(typeof h=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var v=d(p.as,p.crossOrigin);u.d.M(h,{crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0})}}else p==null&&u.d.M(h)},jt.preload=function(h,p){if(typeof h=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var v=p.as,A=d(v,p.crossOrigin);u.d.L(h,v,{crossOrigin:A,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},jt.preloadModule=function(h,p){if(typeof h=="string")if(p){var v=d(p.as,p.crossOrigin);u.d.m(h,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0})}else u.d.m(h)},jt.requestFormReset=function(h){u.d.r(h)},jt.unstable_batchedUpdates=function(h,p){return h(p)},jt.useFormState=function(h,p,v){return m.H.useFormState(h,p,v)},jt.useFormStatus=function(){return m.H.useHostTransitionStatus()},jt.version="19.2.0",jt}var op;function OA(){if(op)return Mo.exports;op=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(i){console.error(i)}}return r(),Mo.exports=RA(),Mo.exports}var cp;function zA(){if(cp)return Ai;cp=1;var r=MA(),i=Ko(),s=OA();function u(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function o(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function f(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function m(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function d(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function h(e){if(f(e)!==e)throw Error(u(188))}function p(e){var t=e.alternate;if(!t){if(t=f(e),t===null)throw Error(u(188));return t!==e?null:e}for(var n=e,a=t;;){var l=n.return;if(l===null)break;var c=l.alternate;if(c===null){if(a=l.return,a!==null){n=a;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===n)return h(l),e;if(c===a)return h(l),t;c=c.sibling}throw Error(u(188))}if(n.return!==a.return)n=l,a=c;else{for(var g=!1,q=l.child;q;){if(q===n){g=!0,n=l,a=c;break}if(q===a){g=!0,a=l,n=c;break}q=q.sibling}if(!g){for(q=c.child;q;){if(q===n){g=!0,n=c,a=l;break}if(q===a){g=!0,a=c,n=l;break}q=q.sibling}if(!g)throw Error(u(189))}}if(n.alternate!==a)throw Error(u(190))}if(n.tag!==3)throw Error(u(188));return n.stateNode.current===n?e:t}function v(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=v(e),t!==null)return t;e=e.sibling}return null}var A=Object.assign,_=Symbol.for("react.element"),y=Symbol.for("react.transitional.element"),E=Symbol.for("react.portal"),S=Symbol.for("react.fragment"),T=Symbol.for("react.strict_mode"),x=Symbol.for("react.profiler"),w=Symbol.for("react.consumer"),J=Symbol.for("react.context"),O=Symbol.for("react.forward_ref"),D=Symbol.for("react.suspense"),I=Symbol.for("react.suspense_list"),B=Symbol.for("react.memo"),te=Symbol.for("react.lazy"),Y=Symbol.for("react.activity"),ce=Symbol.for("react.memo_cache_sentinel"),Ae=Symbol.iterator;function L(e){return e===null||typeof e!="object"?null:(e=Ae&&e[Ae]||e["@@iterator"],typeof e=="function"?e:null)}var $=Symbol.for("react.client.reference");function j(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===$?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case S:return"Fragment";case x:return"Profiler";case T:return"StrictMode";case D:return"Suspense";case I:return"SuspenseList";case Y:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case E:return"Portal";case J:return e.displayName||"Context";case w:return(e._context.displayName||"Context")+".Consumer";case O:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case B:return t=e.displayName||null,t!==null?t:j(e.type)||"Memo";case te:t=e._payload,e=e._init;try{return j(e(t))}catch{}}return null}var le=Array.isArray,F=i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,G=s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,me={pending:!1,data:null,method:null,action:null},se=[],be=-1;function C(e){return{current:e}}function R(e){0>be||(e.current=se[be],se[be]=null,be--)}function ae(e,t){be++,se[be]=e.current,e.current=t}var ne=C(null),re=C(null),ye=C(null),Ee=C(null);function xe(e,t){switch(ae(ye,t),ae(re,e),ae(ne,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Em(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Em(t),e=Tm(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}R(ne),ae(ne,e)}function Se(){R(ne),R(re),R(ye)}function et(e){e.memoizedState!==null&&ae(Ee,e);var t=ne.current,n=Tm(t,e.type);t!==n&&(ae(re,e),ae(ne,n))}function Xe(e){re.current===e&&(R(ne),R(re)),Ee.current===e&&(R(Ee),mi._currentValue=me)}var Tt,qt;function b(e){if(Tt===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Tt=t&&t[1]||"",qt=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Tt+e+qt}var oe=!1;function ee(e,t){if(!e||oe)return"";oe=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var fe=function(){throw Error()};if(Object.defineProperty(fe.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(fe,[])}catch(W){var X=W}Reflect.construct(e,[],fe)}else{try{fe.call()}catch(W){X=W}e.call(fe.prototype)}}else{try{throw Error()}catch(W){X=W}(fe=e())&&typeof fe.catch=="function"&&fe.catch(function(){})}}catch(W){if(W&&X&&typeof W.stack=="string")return[W.stack,X.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=a.DetermineComponentFrameRoot(),g=c[0],q=c[1];if(g&&q){var k=g.split(`
`),P=q.split(`
`);for(l=a=0;a<k.length&&!k[a].includes("DetermineComponentFrameRoot");)a++;for(;l<P.length&&!P[l].includes("DetermineComponentFrameRoot");)l++;if(a===k.length||l===P.length)for(a=k.length-1,l=P.length-1;1<=a&&0<=l&&k[a]!==P[l];)l--;for(;1<=a&&0<=l;a--,l--)if(k[a]!==P[l]){if(a!==1||l!==1)do if(a--,l--,0>l||k[a]!==P[l]){var ie=`
`+k[a].replace(" at new "," at ");return e.displayName&&ie.includes("<anonymous>")&&(ie=ie.replace("<anonymous>",e.displayName)),ie}while(1<=a&&0<=l);break}}}finally{oe=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?b(n):""}function z(e,t){switch(e.tag){case 26:case 27:case 5:return b(e.type);case 16:return b("Lazy");case 13:return e.child!==t&&t!==null?b("Suspense Fallback"):b("Suspense");case 19:return b("SuspenseList");case 0:case 15:return ee(e.type,!1);case 11:return ee(e.type.render,!1);case 1:return ee(e.type,!0);case 31:return b("Activity");default:return""}}function M(e){try{var t="",n=null;do t+=z(e,n),n=e,e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var U=Object.prototype.hasOwnProperty,de=r.unstable_scheduleCallback,pe=r.unstable_cancelCallback,K=r.unstable_shouldYield,he=r.unstable_requestPaint,ve=r.unstable_now,ge=r.unstable_getCurrentPriorityLevel,Te=r.unstable_ImmediatePriority,Ge=r.unstable_UserBlockingPriority,Oe=r.unstable_NormalPriority,Ct=r.unstable_LowPriority,kn=r.unstable_IdlePriority,Ft=r.log,fa=r.unstable_setDisableYieldValue,Ie=null,mt=null;function Vt(e){if(typeof Ft=="function"&&fa(e),mt&&typeof mt.setStrictMode=="function")try{mt.setStrictMode(Ie,e)}catch{}}var at=Math.clz32?Math.clz32:dr,Mi=Math.log,fr=Math.LN2;function dr(e){return e>>>=0,e===0?32:31-(Mi(e)/fr|0)|0}var za=256,da=262144,cn=4194304;function Yt(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Ri(e,t,n){var a=e.pendingLanes;if(a===0)return 0;var l=0,c=e.suspendedLanes,g=e.pingedLanes;e=e.warmLanes;var q=a&134217727;return q!==0?(a=q&~c,a!==0?l=Yt(a):(g&=q,g!==0?l=Yt(g):n||(n=q&~e,n!==0&&(l=Yt(n))))):(q=a&~c,q!==0?l=Yt(q):g!==0?l=Yt(g):n||(n=a&~e,n!==0&&(l=Yt(n)))),l===0?0:t!==0&&t!==l&&(t&c)===0&&(c=l&-l,n=t&-t,c>=n||c===32&&(n&4194048)!==0)?t:l}function Ts(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function pg(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ic(){var e=cn;return cn<<=1,(cn&62914560)===0&&(cn=4194304),e}function mr(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function qs(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function hg(e,t,n,a,l,c){var g=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var q=e.entanglements,k=e.expirationTimes,P=e.hiddenUpdates;for(n=g&~n;0<n;){var ie=31-at(n),fe=1<<ie;q[ie]=0,k[ie]=-1;var X=P[ie];if(X!==null)for(P[ie]=null,ie=0;ie<X.length;ie++){var W=X[ie];W!==null&&(W.lane&=-536870913)}n&=~fe}a!==0&&lc(e,a,0),c!==0&&l===0&&e.tag!==0&&(e.suspendedLanes|=c&~(g&~t))}function lc(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var a=31-at(t);e.entangledLanes|=t,e.entanglements[a]=e.entanglements[a]|1073741824|n&261930}function rc(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var a=31-at(n),l=1<<a;l&t|e[a]&t&&(e[a]|=t),n&=~l}}function uc(e,t){var n=t&-t;return n=(n&42)!==0?1:pr(n),(n&(e.suspendedLanes|t))!==0?0:n}function pr(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function hr(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function oc(){var e=G.p;return e!==0?e:(e=window.event,e===void 0?32:Im(e.type))}function cc(e,t){var n=G.p;try{return G.p=e,t()}finally{G.p=n}}var Nn=Math.random().toString(36).slice(2),gt="__reactFiber$"+Nn,wt="__reactProps$"+Nn,Da="__reactContainer$"+Nn,gr="__reactEvents$"+Nn,gg="__reactListeners$"+Nn,vg="__reactHandles$"+Nn,fc="__reactResources$"+Nn,Cs="__reactMarker$"+Nn;function vr(e){delete e[gt],delete e[wt],delete e[gr],delete e[gg],delete e[vg]}function La(e){var t=e[gt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Da]||n[gt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Om(e);e!==null;){if(n=e[gt])return n;e=Om(e)}return t}e=n,n=e.parentNode}return null}function ka(e){if(e=e[gt]||e[Da]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function ws(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(u(33))}function Na(e){var t=e[fc];return t||(t=e[fc]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function pt(e){e[Cs]=!0}var dc=new Set,mc={};function ma(e,t){Ba(e,t),Ba(e+"Capture",t)}function Ba(e,t){for(mc[e]=t,e=0;e<t.length;e++)dc.add(t[e])}var Ag=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),pc={},hc={};function bg(e){return U.call(hc,e)?!0:U.call(pc,e)?!1:Ag.test(e)?hc[e]=!0:(pc[e]=!0,!1)}function Oi(e,t,n){if(bg(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+n)}}function zi(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+n)}}function gn(e,t,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,""+a)}}function Qt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function gc(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function yg(e,t,n){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var l=a.get,c=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(g){n=""+g,c.call(this,g)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(g){n=""+g},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Ar(e){if(!e._valueTracker){var t=gc(e)?"checked":"value";e._valueTracker=yg(e,t,""+e[t])}}function vc(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),a="";return e&&(a=gc(e)?e.checked?"true":"false":e.value),e=a,e!==n?(t.setValue(e),!0):!1}function Di(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var _g=/[\n"\\]/g;function Pt(e){return e.replace(_g,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function br(e,t,n,a,l,c,g,q){e.name="",g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"?e.type=g:e.removeAttribute("type"),t!=null?g==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Qt(t)):e.value!==""+Qt(t)&&(e.value=""+Qt(t)):g!=="submit"&&g!=="reset"||e.removeAttribute("value"),t!=null?yr(e,g,Qt(t)):n!=null?yr(e,g,Qt(n)):a!=null&&e.removeAttribute("value"),l==null&&c!=null&&(e.defaultChecked=!!c),l!=null&&(e.checked=l&&typeof l!="function"&&typeof l!="symbol"),q!=null&&typeof q!="function"&&typeof q!="symbol"&&typeof q!="boolean"?e.name=""+Qt(q):e.removeAttribute("name")}function Ac(e,t,n,a,l,c,g,q){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(e.type=c),t!=null||n!=null){if(!(c!=="submit"&&c!=="reset"||t!=null)){Ar(e);return}n=n!=null?""+Qt(n):"",t=t!=null?""+Qt(t):n,q||t===e.value||(e.value=t),e.defaultValue=t}a=a??l,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=q?e.checked:!!a,e.defaultChecked=!!a,g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"&&(e.name=g),Ar(e)}function yr(e,t,n){t==="number"&&Di(e.ownerDocument)===e||e.defaultValue===""+n||(e.defaultValue=""+n)}function Ua(e,t,n,a){if(e=e.options,t){t={};for(var l=0;l<n.length;l++)t["$"+n[l]]=!0;for(n=0;n<e.length;n++)l=t.hasOwnProperty("$"+e[n].value),e[n].selected!==l&&(e[n].selected=l),l&&a&&(e[n].defaultSelected=!0)}else{for(n=""+Qt(n),t=null,l=0;l<e.length;l++){if(e[l].value===n){e[l].selected=!0,a&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function bc(e,t,n){if(t!=null&&(t=""+Qt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+Qt(n):""}function yc(e,t,n,a){if(t==null){if(a!=null){if(n!=null)throw Error(u(92));if(le(a)){if(1<a.length)throw Error(u(93));a=a[0]}n=a}n==null&&(n=""),t=n}n=Qt(t),e.defaultValue=n,a=e.textContent,a===n&&a!==""&&a!==null&&(e.value=a),Ar(e)}function Ha(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var jg=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function _c(e,t,n){var a=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?a?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":a?e.setProperty(t,n):typeof n!="number"||n===0||jg.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function jc(e,t,n){if(t!=null&&typeof t!="object")throw Error(u(62));if(e=e.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="");for(var l in t)a=t[l],t.hasOwnProperty(l)&&n[l]!==a&&_c(e,l,a)}else for(var c in t)t.hasOwnProperty(c)&&_c(e,c,t[c])}function _r(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Sg=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),xg=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Li(e){return xg.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function vn(){}var jr=null;function Sr(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ga=null,Fa=null;function Sc(e){var t=ka(e);if(t&&(e=t.stateNode)){var n=e[wt]||null;e:switch(e=t.stateNode,t.type){case"input":if(br(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Pt(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var a=n[t];if(a!==e&&a.form===e.form){var l=a[wt]||null;if(!l)throw Error(u(90));br(a,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(t=0;t<n.length;t++)a=n[t],a.form===e.form&&vc(a)}break e;case"textarea":bc(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&Ua(e,!!n.multiple,t,!1)}}}var xr=!1;function xc(e,t,n){if(xr)return e(t,n);xr=!0;try{var a=e(t);return a}finally{if(xr=!1,(Ga!==null||Fa!==null)&&(Sl(),Ga&&(t=Ga,e=Fa,Fa=Ga=null,Sc(t),e)))for(t=0;t<e.length;t++)Sc(e[t])}}function Js(e,t){var n=e.stateNode;if(n===null)return null;var a=n[wt]||null;if(a===null)return null;n=a[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(u(231,t,typeof n));return n}var An=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Er=!1;if(An)try{var Ms={};Object.defineProperty(Ms,"passive",{get:function(){Er=!0}}),window.addEventListener("test",Ms,Ms),window.removeEventListener("test",Ms,Ms)}catch{Er=!1}var Bn=null,Tr=null,ki=null;function Ec(){if(ki)return ki;var e,t=Tr,n=t.length,a,l="value"in Bn?Bn.value:Bn.textContent,c=l.length;for(e=0;e<n&&t[e]===l[e];e++);var g=n-e;for(a=1;a<=g&&t[n-a]===l[c-a];a++);return ki=l.slice(e,1<a?1-a:void 0)}function Ni(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Bi(){return!0}function Tc(){return!1}function Jt(e){function t(n,a,l,c,g){this._reactName=n,this._targetInst=l,this.type=a,this.nativeEvent=c,this.target=g,this.currentTarget=null;for(var q in e)e.hasOwnProperty(q)&&(n=e[q],this[q]=n?n(c):c[q]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Bi:Tc,this.isPropagationStopped=Tc,this}return A(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Bi)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Bi)},persist:function(){},isPersistent:Bi}),t}var pa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ui=Jt(pa),Rs=A({},pa,{view:0,detail:0}),Eg=Jt(Rs),qr,Cr,Os,Hi=A({},Rs,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Jr,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Os&&(Os&&e.type==="mousemove"?(qr=e.screenX-Os.screenX,Cr=e.screenY-Os.screenY):Cr=qr=0,Os=e),qr)},movementY:function(e){return"movementY"in e?e.movementY:Cr}}),qc=Jt(Hi),Tg=A({},Hi,{dataTransfer:0}),qg=Jt(Tg),Cg=A({},Rs,{relatedTarget:0}),wr=Jt(Cg),wg=A({},pa,{animationName:0,elapsedTime:0,pseudoElement:0}),Jg=Jt(wg),Mg=A({},pa,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Rg=Jt(Mg),Og=A({},pa,{data:0}),Cc=Jt(Og),zg={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Dg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Lg={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function kg(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Lg[e])?!!t[e]:!1}function Jr(){return kg}var Ng=A({},Rs,{key:function(e){if(e.key){var t=zg[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Ni(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Dg[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Jr,charCode:function(e){return e.type==="keypress"?Ni(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ni(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Bg=Jt(Ng),Ug=A({},Hi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),wc=Jt(Ug),Hg=A({},Rs,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Jr}),Gg=Jt(Hg),Fg=A({},pa,{propertyName:0,elapsedTime:0,pseudoElement:0}),Vg=Jt(Fg),Yg=A({},Hi,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Qg=Jt(Yg),Pg=A({},pa,{newState:0,oldState:0}),Zg=Jt(Pg),Ig=[9,13,27,32],Mr=An&&"CompositionEvent"in window,zs=null;An&&"documentMode"in document&&(zs=document.documentMode);var Kg=An&&"TextEvent"in window&&!zs,Jc=An&&(!Mr||zs&&8<zs&&11>=zs),Mc=" ",Rc=!1;function Oc(e,t){switch(e){case"keyup":return Ig.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function zc(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Va=!1;function Xg(e,t){switch(e){case"compositionend":return zc(t);case"keypress":return t.which!==32?null:(Rc=!0,Mc);case"textInput":return e=t.data,e===Mc&&Rc?null:e;default:return null}}function $g(e,t){if(Va)return e==="compositionend"||!Mr&&Oc(e,t)?(e=Ec(),ki=Tr=Bn=null,Va=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Jc&&t.locale!=="ko"?null:t.data;default:return null}}var Wg={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Dc(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Wg[e.type]:t==="textarea"}function Lc(e,t,n,a){Ga?Fa?Fa.push(a):Fa=[a]:Ga=a,t=Jl(t,"onChange"),0<t.length&&(n=new Ui("onChange","change",null,n,a),e.push({event:n,listeners:t}))}var Ds=null,Ls=null;function ev(e){bm(e,0)}function Gi(e){var t=ws(e);if(vc(t))return e}function kc(e,t){if(e==="change")return t}var Nc=!1;if(An){var Rr;if(An){var Or="oninput"in document;if(!Or){var Bc=document.createElement("div");Bc.setAttribute("oninput","return;"),Or=typeof Bc.oninput=="function"}Rr=Or}else Rr=!1;Nc=Rr&&(!document.documentMode||9<document.documentMode)}function Uc(){Ds&&(Ds.detachEvent("onpropertychange",Hc),Ls=Ds=null)}function Hc(e){if(e.propertyName==="value"&&Gi(Ls)){var t=[];Lc(t,Ls,e,Sr(e)),xc(ev,t)}}function tv(e,t,n){e==="focusin"?(Uc(),Ds=t,Ls=n,Ds.attachEvent("onpropertychange",Hc)):e==="focusout"&&Uc()}function nv(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Gi(Ls)}function av(e,t){if(e==="click")return Gi(t)}function sv(e,t){if(e==="input"||e==="change")return Gi(t)}function iv(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Lt=typeof Object.is=="function"?Object.is:iv;function ks(e,t){if(Lt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),a=Object.keys(t);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var l=n[a];if(!U.call(t,l)||!Lt(e[l],t[l]))return!1}return!0}function Gc(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Fc(e,t){var n=Gc(e);e=0;for(var a;n;){if(n.nodeType===3){if(a=e+n.textContent.length,e<=t&&a>=t)return{node:n,offset:t-e};e=a}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Gc(n)}}function Vc(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Vc(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Yc(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Di(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Di(e.document)}return t}function zr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var lv=An&&"documentMode"in document&&11>=document.documentMode,Ya=null,Dr=null,Ns=null,Lr=!1;function Qc(e,t,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Lr||Ya==null||Ya!==Di(a)||(a=Ya,"selectionStart"in a&&zr(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Ns&&ks(Ns,a)||(Ns=a,a=Jl(Dr,"onSelect"),0<a.length&&(t=new Ui("onSelect","select",null,t,n),e.push({event:t,listeners:a}),t.target=Ya)))}function ha(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Qa={animationend:ha("Animation","AnimationEnd"),animationiteration:ha("Animation","AnimationIteration"),animationstart:ha("Animation","AnimationStart"),transitionrun:ha("Transition","TransitionRun"),transitionstart:ha("Transition","TransitionStart"),transitioncancel:ha("Transition","TransitionCancel"),transitionend:ha("Transition","TransitionEnd")},kr={},Pc={};An&&(Pc=document.createElement("div").style,"AnimationEvent"in window||(delete Qa.animationend.animation,delete Qa.animationiteration.animation,delete Qa.animationstart.animation),"TransitionEvent"in window||delete Qa.transitionend.transition);function ga(e){if(kr[e])return kr[e];if(!Qa[e])return e;var t=Qa[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Pc)return kr[e]=t[n];return e}var Zc=ga("animationend"),Ic=ga("animationiteration"),Kc=ga("animationstart"),rv=ga("transitionrun"),uv=ga("transitionstart"),ov=ga("transitioncancel"),Xc=ga("transitionend"),$c=new Map,Nr="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Nr.push("scrollEnd");function sn(e,t){$c.set(e,t),ma(t,[e])}var Fi=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Zt=[],Pa=0,Br=0;function Vi(){for(var e=Pa,t=Br=Pa=0;t<e;){var n=Zt[t];Zt[t++]=null;var a=Zt[t];Zt[t++]=null;var l=Zt[t];Zt[t++]=null;var c=Zt[t];if(Zt[t++]=null,a!==null&&l!==null){var g=a.pending;g===null?l.next=l:(l.next=g.next,g.next=l),a.pending=l}c!==0&&Wc(n,l,c)}}function Yi(e,t,n,a){Zt[Pa++]=e,Zt[Pa++]=t,Zt[Pa++]=n,Zt[Pa++]=a,Br|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function Ur(e,t,n,a){return Yi(e,t,n,a),Qi(e)}function va(e,t){return Yi(e,null,null,t),Qi(e)}function Wc(e,t,n){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n);for(var l=!1,c=e.return;c!==null;)c.childLanes|=n,a=c.alternate,a!==null&&(a.childLanes|=n),c.tag===22&&(e=c.stateNode,e===null||e._visibility&1||(l=!0)),e=c,c=c.return;return e.tag===3?(c=e.stateNode,l&&t!==null&&(l=31-at(n),e=c.hiddenUpdates,a=e[l],a===null?e[l]=[t]:a.push(t),t.lane=n|536870912),c):null}function Qi(e){if(50<li)throw li=0,Iu=null,Error(u(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Za={};function cv(e,t,n,a){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function kt(e,t,n,a){return new cv(e,t,n,a)}function Hr(e){return e=e.prototype,!(!e||!e.isReactComponent)}function bn(e,t){var n=e.alternate;return n===null?(n=kt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function ef(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Pi(e,t,n,a,l,c){var g=0;if(a=e,typeof e=="function")Hr(e)&&(g=1);else if(typeof e=="string")g=hA(e,n,ne.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case Y:return e=kt(31,n,t,l),e.elementType=Y,e.lanes=c,e;case S:return Aa(n.children,l,c,t);case T:g=8,l|=24;break;case x:return e=kt(12,n,t,l|2),e.elementType=x,e.lanes=c,e;case D:return e=kt(13,n,t,l),e.elementType=D,e.lanes=c,e;case I:return e=kt(19,n,t,l),e.elementType=I,e.lanes=c,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case J:g=10;break e;case w:g=9;break e;case O:g=11;break e;case B:g=14;break e;case te:g=16,a=null;break e}g=29,n=Error(u(130,e===null?"null":typeof e,"")),a=null}return t=kt(g,n,t,l),t.elementType=e,t.type=a,t.lanes=c,t}function Aa(e,t,n,a){return e=kt(7,e,a,t),e.lanes=n,e}function Gr(e,t,n){return e=kt(6,e,null,t),e.lanes=n,e}function tf(e){var t=kt(18,null,null,0);return t.stateNode=e,t}function Fr(e,t,n){return t=kt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var nf=new WeakMap;function It(e,t){if(typeof e=="object"&&e!==null){var n=nf.get(e);return n!==void 0?n:(t={value:e,source:t,stack:M(t)},nf.set(e,t),t)}return{value:e,source:t,stack:M(t)}}var Ia=[],Ka=0,Zi=null,Bs=0,Kt=[],Xt=0,Un=null,fn=1,dn="";function yn(e,t){Ia[Ka++]=Bs,Ia[Ka++]=Zi,Zi=e,Bs=t}function af(e,t,n){Kt[Xt++]=fn,Kt[Xt++]=dn,Kt[Xt++]=Un,Un=e;var a=fn;e=dn;var l=32-at(a)-1;a&=~(1<<l),n+=1;var c=32-at(t)+l;if(30<c){var g=l-l%5;c=(a&(1<<g)-1).toString(32),a>>=g,l-=g,fn=1<<32-at(t)+l|n<<l|a,dn=c+e}else fn=1<<c|n<<l|a,dn=e}function Vr(e){e.return!==null&&(yn(e,1),af(e,1,0))}function Yr(e){for(;e===Zi;)Zi=Ia[--Ka],Ia[Ka]=null,Bs=Ia[--Ka],Ia[Ka]=null;for(;e===Un;)Un=Kt[--Xt],Kt[Xt]=null,dn=Kt[--Xt],Kt[Xt]=null,fn=Kt[--Xt],Kt[Xt]=null}function sf(e,t){Kt[Xt++]=fn,Kt[Xt++]=dn,Kt[Xt++]=Un,fn=t.id,dn=t.overflow,Un=e}var vt=null,$e=null,Ne=!1,Hn=null,$t=!1,Qr=Error(u(519));function Gn(e){var t=Error(u(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Us(It(t,e)),Qr}function lf(e){var t=e.stateNode,n=e.type,a=e.memoizedProps;switch(t[gt]=e,t[wt]=a,n){case"dialog":De("cancel",t),De("close",t);break;case"iframe":case"object":case"embed":De("load",t);break;case"video":case"audio":for(n=0;n<ui.length;n++)De(ui[n],t);break;case"source":De("error",t);break;case"img":case"image":case"link":De("error",t),De("load",t);break;case"details":De("toggle",t);break;case"input":De("invalid",t),Ac(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":De("invalid",t);break;case"textarea":De("invalid",t),yc(t,a.value,a.defaultValue,a.children)}n=a.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||a.suppressHydrationWarning===!0||Sm(t.textContent,n)?(a.popover!=null&&(De("beforetoggle",t),De("toggle",t)),a.onScroll!=null&&De("scroll",t),a.onScrollEnd!=null&&De("scrollend",t),a.onClick!=null&&(t.onclick=vn),t=!0):t=!1,t||Gn(e,!0)}function rf(e){for(vt=e.return;vt;)switch(vt.tag){case 5:case 31:case 13:$t=!1;return;case 27:case 3:$t=!0;return;default:vt=vt.return}}function Xa(e){if(e!==vt)return!1;if(!Ne)return rf(e),Ne=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||co(e.type,e.memoizedProps)),n=!n),n&&$e&&Gn(e),rf(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));$e=Rm(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));$e=Rm(e)}else t===27?(t=$e,na(e.type)?(e=go,go=null,$e=e):$e=t):$e=vt?en(e.stateNode.nextSibling):null;return!0}function ba(){$e=vt=null,Ne=!1}function Pr(){var e=Hn;return e!==null&&(zt===null?zt=e:zt.push.apply(zt,e),Hn=null),e}function Us(e){Hn===null?Hn=[e]:Hn.push(e)}var Zr=C(null),ya=null,_n=null;function Fn(e,t,n){ae(Zr,t._currentValue),t._currentValue=n}function jn(e){e._currentValue=Zr.current,R(Zr)}function Ir(e,t,n){for(;e!==null;){var a=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),e===n)break;e=e.return}}function Kr(e,t,n,a){var l=e.child;for(l!==null&&(l.return=e);l!==null;){var c=l.dependencies;if(c!==null){var g=l.child;c=c.firstContext;e:for(;c!==null;){var q=c;c=l;for(var k=0;k<t.length;k++)if(q.context===t[k]){c.lanes|=n,q=c.alternate,q!==null&&(q.lanes|=n),Ir(c.return,n,e),a||(g=null);break e}c=q.next}}else if(l.tag===18){if(g=l.return,g===null)throw Error(u(341));g.lanes|=n,c=g.alternate,c!==null&&(c.lanes|=n),Ir(g,n,e),g=null}else g=l.child;if(g!==null)g.return=l;else for(g=l;g!==null;){if(g===e){g=null;break}if(l=g.sibling,l!==null){l.return=g.return,g=l;break}g=g.return}l=g}}function $a(e,t,n,a){e=null;for(var l=t,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var g=l.alternate;if(g===null)throw Error(u(387));if(g=g.memoizedProps,g!==null){var q=l.type;Lt(l.pendingProps.value,g.value)||(e!==null?e.push(q):e=[q])}}else if(l===Ee.current){if(g=l.alternate,g===null)throw Error(u(387));g.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(e!==null?e.push(mi):e=[mi])}l=l.return}e!==null&&Kr(t,e,n,a),t.flags|=262144}function Ii(e){for(e=e.firstContext;e!==null;){if(!Lt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function _a(e){ya=e,_n=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function At(e){return uf(ya,e)}function Ki(e,t){return ya===null&&_a(e),uf(e,t)}function uf(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},_n===null){if(e===null)throw Error(u(308));_n=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else _n=_n.next=t;return n}var fv=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,a){e.push(a)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},dv=r.unstable_scheduleCallback,mv=r.unstable_NormalPriority,ut={$$typeof:J,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Xr(){return{controller:new fv,data:new Map,refCount:0}}function Hs(e){e.refCount--,e.refCount===0&&dv(mv,function(){e.controller.abort()})}var Gs=null,$r=0,Wa=0,es=null;function pv(e,t){if(Gs===null){var n=Gs=[];$r=0,Wa=to(),es={status:"pending",value:void 0,then:function(a){n.push(a)}}}return $r++,t.then(of,of),t}function of(){if(--$r===0&&Gs!==null){es!==null&&(es.status="fulfilled");var e=Gs;Gs=null,Wa=0,es=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function hv(e,t){var n=[],a={status:"pending",value:null,reason:null,then:function(l){n.push(l)}};return e.then(function(){a.status="fulfilled",a.value=t;for(var l=0;l<n.length;l++)(0,n[l])(t)},function(l){for(a.status="rejected",a.reason=l,l=0;l<n.length;l++)(0,n[l])(void 0)}),a}var cf=F.S;F.S=function(e,t){Pd=ve(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&pv(e,t),cf!==null&&cf(e,t)};var ja=C(null);function Wr(){var e=ja.current;return e!==null?e:Ke.pooledCache}function Xi(e,t){t===null?ae(ja,ja.current):ae(ja,t.pool)}function ff(){var e=Wr();return e===null?null:{parent:ut._currentValue,pool:e}}var ts=Error(u(460)),eu=Error(u(474)),$i=Error(u(542)),Wi={then:function(){}};function df(e){return e=e.status,e==="fulfilled"||e==="rejected"}function mf(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(vn,vn),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,hf(e),e;default:if(typeof t.status=="string")t.then(vn,vn);else{if(e=Ke,e!==null&&100<e.shellSuspendCounter)throw Error(u(482));e=t,e.status="pending",e.then(function(a){if(t.status==="pending"){var l=t;l.status="fulfilled",l.value=a}},function(a){if(t.status==="pending"){var l=t;l.status="rejected",l.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,hf(e),e}throw xa=t,ts}}function Sa(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(xa=n,ts):n}}var xa=null;function pf(){if(xa===null)throw Error(u(459));var e=xa;return xa=null,e}function hf(e){if(e===ts||e===$i)throw Error(u(483))}var ns=null,Fs=0;function el(e){var t=Fs;return Fs+=1,ns===null&&(ns=[]),mf(ns,e,t)}function Vs(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function tl(e,t){throw t.$$typeof===_?Error(u(525)):(e=Object.prototype.toString.call(t),Error(u(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function gf(e){function t(H,N){if(e){var Q=H.deletions;Q===null?(H.deletions=[N],H.flags|=16):Q.push(N)}}function n(H,N){if(!e)return null;for(;N!==null;)t(H,N),N=N.sibling;return null}function a(H){for(var N=new Map;H!==null;)H.key!==null?N.set(H.key,H):N.set(H.index,H),H=H.sibling;return N}function l(H,N){return H=bn(H,N),H.index=0,H.sibling=null,H}function c(H,N,Q){return H.index=Q,e?(Q=H.alternate,Q!==null?(Q=Q.index,Q<N?(H.flags|=67108866,N):Q):(H.flags|=67108866,N)):(H.flags|=1048576,N)}function g(H){return e&&H.alternate===null&&(H.flags|=67108866),H}function q(H,N,Q,ue){return N===null||N.tag!==6?(N=Gr(Q,H.mode,ue),N.return=H,N):(N=l(N,Q),N.return=H,N)}function k(H,N,Q,ue){var qe=Q.type;return qe===S?ie(H,N,Q.props.children,ue,Q.key):N!==null&&(N.elementType===qe||typeof qe=="object"&&qe!==null&&qe.$$typeof===te&&Sa(qe)===N.type)?(N=l(N,Q.props),Vs(N,Q),N.return=H,N):(N=Pi(Q.type,Q.key,Q.props,null,H.mode,ue),Vs(N,Q),N.return=H,N)}function P(H,N,Q,ue){return N===null||N.tag!==4||N.stateNode.containerInfo!==Q.containerInfo||N.stateNode.implementation!==Q.implementation?(N=Fr(Q,H.mode,ue),N.return=H,N):(N=l(N,Q.children||[]),N.return=H,N)}function ie(H,N,Q,ue,qe){return N===null||N.tag!==7?(N=Aa(Q,H.mode,ue,qe),N.return=H,N):(N=l(N,Q),N.return=H,N)}function fe(H,N,Q){if(typeof N=="string"&&N!==""||typeof N=="number"||typeof N=="bigint")return N=Gr(""+N,H.mode,Q),N.return=H,N;if(typeof N=="object"&&N!==null){switch(N.$$typeof){case y:return Q=Pi(N.type,N.key,N.props,null,H.mode,Q),Vs(Q,N),Q.return=H,Q;case E:return N=Fr(N,H.mode,Q),N.return=H,N;case te:return N=Sa(N),fe(H,N,Q)}if(le(N)||L(N))return N=Aa(N,H.mode,Q,null),N.return=H,N;if(typeof N.then=="function")return fe(H,el(N),Q);if(N.$$typeof===J)return fe(H,Ki(H,N),Q);tl(H,N)}return null}function X(H,N,Q,ue){var qe=N!==null?N.key:null;if(typeof Q=="string"&&Q!==""||typeof Q=="number"||typeof Q=="bigint")return qe!==null?null:q(H,N,""+Q,ue);if(typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case y:return Q.key===qe?k(H,N,Q,ue):null;case E:return Q.key===qe?P(H,N,Q,ue):null;case te:return Q=Sa(Q),X(H,N,Q,ue)}if(le(Q)||L(Q))return qe!==null?null:ie(H,N,Q,ue,null);if(typeof Q.then=="function")return X(H,N,el(Q),ue);if(Q.$$typeof===J)return X(H,N,Ki(H,Q),ue);tl(H,Q)}return null}function W(H,N,Q,ue,qe){if(typeof ue=="string"&&ue!==""||typeof ue=="number"||typeof ue=="bigint")return H=H.get(Q)||null,q(N,H,""+ue,qe);if(typeof ue=="object"&&ue!==null){switch(ue.$$typeof){case y:return H=H.get(ue.key===null?Q:ue.key)||null,k(N,H,ue,qe);case E:return H=H.get(ue.key===null?Q:ue.key)||null,P(N,H,ue,qe);case te:return ue=Sa(ue),W(H,N,Q,ue,qe)}if(le(ue)||L(ue))return H=H.get(Q)||null,ie(N,H,ue,qe,null);if(typeof ue.then=="function")return W(H,N,Q,el(ue),qe);if(ue.$$typeof===J)return W(H,N,Q,Ki(N,ue),qe);tl(N,ue)}return null}function _e(H,N,Q,ue){for(var qe=null,Be=null,je=N,Re=N=0,ke=null;je!==null&&Re<Q.length;Re++){je.index>Re?(ke=je,je=null):ke=je.sibling;var Ue=X(H,je,Q[Re],ue);if(Ue===null){je===null&&(je=ke);break}e&&je&&Ue.alternate===null&&t(H,je),N=c(Ue,N,Re),Be===null?qe=Ue:Be.sibling=Ue,Be=Ue,je=ke}if(Re===Q.length)return n(H,je),Ne&&yn(H,Re),qe;if(je===null){for(;Re<Q.length;Re++)je=fe(H,Q[Re],ue),je!==null&&(N=c(je,N,Re),Be===null?qe=je:Be.sibling=je,Be=je);return Ne&&yn(H,Re),qe}for(je=a(je);Re<Q.length;Re++)ke=W(je,H,Re,Q[Re],ue),ke!==null&&(e&&ke.alternate!==null&&je.delete(ke.key===null?Re:ke.key),N=c(ke,N,Re),Be===null?qe=ke:Be.sibling=ke,Be=ke);return e&&je.forEach(function(ra){return t(H,ra)}),Ne&&yn(H,Re),qe}function we(H,N,Q,ue){if(Q==null)throw Error(u(151));for(var qe=null,Be=null,je=N,Re=N=0,ke=null,Ue=Q.next();je!==null&&!Ue.done;Re++,Ue=Q.next()){je.index>Re?(ke=je,je=null):ke=je.sibling;var ra=X(H,je,Ue.value,ue);if(ra===null){je===null&&(je=ke);break}e&&je&&ra.alternate===null&&t(H,je),N=c(ra,N,Re),Be===null?qe=ra:Be.sibling=ra,Be=ra,je=ke}if(Ue.done)return n(H,je),Ne&&yn(H,Re),qe;if(je===null){for(;!Ue.done;Re++,Ue=Q.next())Ue=fe(H,Ue.value,ue),Ue!==null&&(N=c(Ue,N,Re),Be===null?qe=Ue:Be.sibling=Ue,Be=Ue);return Ne&&yn(H,Re),qe}for(je=a(je);!Ue.done;Re++,Ue=Q.next())Ue=W(je,H,Re,Ue.value,ue),Ue!==null&&(e&&Ue.alternate!==null&&je.delete(Ue.key===null?Re:Ue.key),N=c(Ue,N,Re),Be===null?qe=Ue:Be.sibling=Ue,Be=Ue);return e&&je.forEach(function(TA){return t(H,TA)}),Ne&&yn(H,Re),qe}function Pe(H,N,Q,ue){if(typeof Q=="object"&&Q!==null&&Q.type===S&&Q.key===null&&(Q=Q.props.children),typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case y:e:{for(var qe=Q.key;N!==null;){if(N.key===qe){if(qe=Q.type,qe===S){if(N.tag===7){n(H,N.sibling),ue=l(N,Q.props.children),ue.return=H,H=ue;break e}}else if(N.elementType===qe||typeof qe=="object"&&qe!==null&&qe.$$typeof===te&&Sa(qe)===N.type){n(H,N.sibling),ue=l(N,Q.props),Vs(ue,Q),ue.return=H,H=ue;break e}n(H,N);break}else t(H,N);N=N.sibling}Q.type===S?(ue=Aa(Q.props.children,H.mode,ue,Q.key),ue.return=H,H=ue):(ue=Pi(Q.type,Q.key,Q.props,null,H.mode,ue),Vs(ue,Q),ue.return=H,H=ue)}return g(H);case E:e:{for(qe=Q.key;N!==null;){if(N.key===qe)if(N.tag===4&&N.stateNode.containerInfo===Q.containerInfo&&N.stateNode.implementation===Q.implementation){n(H,N.sibling),ue=l(N,Q.children||[]),ue.return=H,H=ue;break e}else{n(H,N);break}else t(H,N);N=N.sibling}ue=Fr(Q,H.mode,ue),ue.return=H,H=ue}return g(H);case te:return Q=Sa(Q),Pe(H,N,Q,ue)}if(le(Q))return _e(H,N,Q,ue);if(L(Q)){if(qe=L(Q),typeof qe!="function")throw Error(u(150));return Q=qe.call(Q),we(H,N,Q,ue)}if(typeof Q.then=="function")return Pe(H,N,el(Q),ue);if(Q.$$typeof===J)return Pe(H,N,Ki(H,Q),ue);tl(H,Q)}return typeof Q=="string"&&Q!==""||typeof Q=="number"||typeof Q=="bigint"?(Q=""+Q,N!==null&&N.tag===6?(n(H,N.sibling),ue=l(N,Q),ue.return=H,H=ue):(n(H,N),ue=Gr(Q,H.mode,ue),ue.return=H,H=ue),g(H)):n(H,N)}return function(H,N,Q,ue){try{Fs=0;var qe=Pe(H,N,Q,ue);return ns=null,qe}catch(je){if(je===ts||je===$i)throw je;var Be=kt(29,je,null,H.mode);return Be.lanes=ue,Be.return=H,Be}finally{}}}var Ea=gf(!0),vf=gf(!1),Vn=!1;function tu(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function nu(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Yn(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Qn(e,t,n){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(He&2)!==0){var l=a.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),a.pending=t,t=Qi(e),Wc(e,null,n),t}return Yi(e,a,t,n),Qi(e)}function Ys(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,rc(e,n)}}function au(e,t){var n=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var l=null,c=null;if(n=n.firstBaseUpdate,n!==null){do{var g={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};c===null?l=c=g:c=c.next=g,n=n.next}while(n!==null);c===null?l=c=t:c=c.next=t}else l=c=t;n={baseState:a.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:a.shared,callbacks:a.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var su=!1;function Qs(){if(su){var e=es;if(e!==null)throw e}}function Ps(e,t,n,a){su=!1;var l=e.updateQueue;Vn=!1;var c=l.firstBaseUpdate,g=l.lastBaseUpdate,q=l.shared.pending;if(q!==null){l.shared.pending=null;var k=q,P=k.next;k.next=null,g===null?c=P:g.next=P,g=k;var ie=e.alternate;ie!==null&&(ie=ie.updateQueue,q=ie.lastBaseUpdate,q!==g&&(q===null?ie.firstBaseUpdate=P:q.next=P,ie.lastBaseUpdate=k))}if(c!==null){var fe=l.baseState;g=0,ie=P=k=null,q=c;do{var X=q.lane&-536870913,W=X!==q.lane;if(W?(Le&X)===X:(a&X)===X){X!==0&&X===Wa&&(su=!0),ie!==null&&(ie=ie.next={lane:0,tag:q.tag,payload:q.payload,callback:null,next:null});e:{var _e=e,we=q;X=t;var Pe=n;switch(we.tag){case 1:if(_e=we.payload,typeof _e=="function"){fe=_e.call(Pe,fe,X);break e}fe=_e;break e;case 3:_e.flags=_e.flags&-65537|128;case 0:if(_e=we.payload,X=typeof _e=="function"?_e.call(Pe,fe,X):_e,X==null)break e;fe=A({},fe,X);break e;case 2:Vn=!0}}X=q.callback,X!==null&&(e.flags|=64,W&&(e.flags|=8192),W=l.callbacks,W===null?l.callbacks=[X]:W.push(X))}else W={lane:X,tag:q.tag,payload:q.payload,callback:q.callback,next:null},ie===null?(P=ie=W,k=fe):ie=ie.next=W,g|=X;if(q=q.next,q===null){if(q=l.shared.pending,q===null)break;W=q,q=W.next,W.next=null,l.lastBaseUpdate=W,l.shared.pending=null}}while(!0);ie===null&&(k=fe),l.baseState=k,l.firstBaseUpdate=P,l.lastBaseUpdate=ie,c===null&&(l.shared.lanes=0),Xn|=g,e.lanes=g,e.memoizedState=fe}}function Af(e,t){if(typeof e!="function")throw Error(u(191,e));e.call(t)}function bf(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Af(n[e],t)}var as=C(null),nl=C(0);function yf(e,t){e=Mn,ae(nl,e),ae(as,t),Mn=e|t.baseLanes}function iu(){ae(nl,Mn),ae(as,as.current)}function lu(){Mn=nl.current,R(as),R(nl)}var Nt=C(null),Wt=null;function Pn(e){var t=e.alternate;ae(lt,lt.current&1),ae(Nt,e),Wt===null&&(t===null||as.current!==null||t.memoizedState!==null)&&(Wt=e)}function ru(e){ae(lt,lt.current),ae(Nt,e),Wt===null&&(Wt=e)}function _f(e){e.tag===22?(ae(lt,lt.current),ae(Nt,e),Wt===null&&(Wt=e)):Zn()}function Zn(){ae(lt,lt.current),ae(Nt,Nt.current)}function Bt(e){R(Nt),Wt===e&&(Wt=null),R(lt)}var lt=C(0);function al(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||po(n)||ho(n)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Sn=0,Me=null,Ye=null,ot=null,sl=!1,ss=!1,Ta=!1,il=0,Zs=0,is=null,gv=0;function st(){throw Error(u(321))}function uu(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Lt(e[n],t[n]))return!1;return!0}function ou(e,t,n,a,l,c){return Sn=c,Me=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,F.H=e===null||e.memoizedState===null?sd:xu,Ta=!1,c=n(a,l),Ta=!1,ss&&(c=Sf(t,n,a,l)),jf(e),c}function jf(e){F.H=Xs;var t=Ye!==null&&Ye.next!==null;if(Sn=0,ot=Ye=Me=null,sl=!1,Zs=0,is=null,t)throw Error(u(300));e===null||ct||(e=e.dependencies,e!==null&&Ii(e)&&(ct=!0))}function Sf(e,t,n,a){Me=e;var l=0;do{if(ss&&(is=null),Zs=0,ss=!1,25<=l)throw Error(u(301));if(l+=1,ot=Ye=null,e.updateQueue!=null){var c=e.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}F.H=id,c=t(n,a)}while(ss);return c}function vv(){var e=F.H,t=e.useState()[0];return t=typeof t.then=="function"?Is(t):t,e=e.useState()[0],(Ye!==null?Ye.memoizedState:null)!==e&&(Me.flags|=1024),t}function cu(){var e=il!==0;return il=0,e}function fu(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function du(e){if(sl){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}sl=!1}Sn=0,ot=Ye=Me=null,ss=!1,Zs=il=0,is=null}function xt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ot===null?Me.memoizedState=ot=e:ot=ot.next=e,ot}function rt(){if(Ye===null){var e=Me.alternate;e=e!==null?e.memoizedState:null}else e=Ye.next;var t=ot===null?Me.memoizedState:ot.next;if(t!==null)ot=t,Ye=e;else{if(e===null)throw Me.alternate===null?Error(u(467)):Error(u(310));Ye=e,e={memoizedState:Ye.memoizedState,baseState:Ye.baseState,baseQueue:Ye.baseQueue,queue:Ye.queue,next:null},ot===null?Me.memoizedState=ot=e:ot=ot.next=e}return ot}function ll(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Is(e){var t=Zs;return Zs+=1,is===null&&(is=[]),e=mf(is,e,t),t=Me,(ot===null?t.memoizedState:ot.next)===null&&(t=t.alternate,F.H=t===null||t.memoizedState===null?sd:xu),e}function rl(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Is(e);if(e.$$typeof===J)return At(e)}throw Error(u(438,String(e)))}function mu(e){var t=null,n=Me.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var a=Me.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(l){return l.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=ll(),Me.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),a=0;a<e;a++)n[a]=ce;return t.index++,n}function xn(e,t){return typeof t=="function"?t(e):t}function ul(e){var t=rt();return pu(t,Ye,e)}function pu(e,t,n){var a=e.queue;if(a===null)throw Error(u(311));a.lastRenderedReducer=n;var l=e.baseQueue,c=a.pending;if(c!==null){if(l!==null){var g=l.next;l.next=c.next,c.next=g}t.baseQueue=l=c,a.pending=null}if(c=e.baseState,l===null)e.memoizedState=c;else{t=l.next;var q=g=null,k=null,P=t,ie=!1;do{var fe=P.lane&-536870913;if(fe!==P.lane?(Le&fe)===fe:(Sn&fe)===fe){var X=P.revertLane;if(X===0)k!==null&&(k=k.next={lane:0,revertLane:0,gesture:null,action:P.action,hasEagerState:P.hasEagerState,eagerState:P.eagerState,next:null}),fe===Wa&&(ie=!0);else if((Sn&X)===X){P=P.next,X===Wa&&(ie=!0);continue}else fe={lane:0,revertLane:P.revertLane,gesture:null,action:P.action,hasEagerState:P.hasEagerState,eagerState:P.eagerState,next:null},k===null?(q=k=fe,g=c):k=k.next=fe,Me.lanes|=X,Xn|=X;fe=P.action,Ta&&n(c,fe),c=P.hasEagerState?P.eagerState:n(c,fe)}else X={lane:fe,revertLane:P.revertLane,gesture:P.gesture,action:P.action,hasEagerState:P.hasEagerState,eagerState:P.eagerState,next:null},k===null?(q=k=X,g=c):k=k.next=X,Me.lanes|=fe,Xn|=fe;P=P.next}while(P!==null&&P!==t);if(k===null?g=c:k.next=q,!Lt(c,e.memoizedState)&&(ct=!0,ie&&(n=es,n!==null)))throw n;e.memoizedState=c,e.baseState=g,e.baseQueue=k,a.lastRenderedState=c}return l===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function hu(e){var t=rt(),n=t.queue;if(n===null)throw Error(u(311));n.lastRenderedReducer=e;var a=n.dispatch,l=n.pending,c=t.memoizedState;if(l!==null){n.pending=null;var g=l=l.next;do c=e(c,g.action),g=g.next;while(g!==l);Lt(c,t.memoizedState)||(ct=!0),t.memoizedState=c,t.baseQueue===null&&(t.baseState=c),n.lastRenderedState=c}return[c,a]}function xf(e,t,n){var a=Me,l=rt(),c=Ne;if(c){if(n===void 0)throw Error(u(407));n=n()}else n=t();var g=!Lt((Ye||l).memoizedState,n);if(g&&(l.memoizedState=n,ct=!0),l=l.queue,Au(qf.bind(null,a,l,e),[e]),l.getSnapshot!==t||g||ot!==null&&ot.memoizedState.tag&1){if(a.flags|=2048,ls(9,{destroy:void 0},Tf.bind(null,a,l,n,t),null),Ke===null)throw Error(u(349));c||(Sn&127)!==0||Ef(a,t,n)}return n}function Ef(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Me.updateQueue,t===null?(t=ll(),Me.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Tf(e,t,n,a){t.value=n,t.getSnapshot=a,Cf(t)&&wf(e)}function qf(e,t,n){return n(function(){Cf(t)&&wf(e)})}function Cf(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Lt(e,n)}catch{return!0}}function wf(e){var t=va(e,2);t!==null&&Dt(t,e,2)}function gu(e){var t=xt();if(typeof e=="function"){var n=e;if(e=n(),Ta){Vt(!0);try{n()}finally{Vt(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:xn,lastRenderedState:e},t}function Jf(e,t,n,a){return e.baseState=n,pu(e,Ye,typeof a=="function"?a:xn)}function Av(e,t,n,a,l){if(fl(e))throw Error(u(485));if(e=t.action,e!==null){var c={payload:l,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(g){c.listeners.push(g)}};F.T!==null?n(!0):c.isTransition=!1,a(c),n=t.pending,n===null?(c.next=t.pending=c,Mf(t,c)):(c.next=n.next,t.pending=n.next=c)}}function Mf(e,t){var n=t.action,a=t.payload,l=e.state;if(t.isTransition){var c=F.T,g={};F.T=g;try{var q=n(l,a),k=F.S;k!==null&&k(g,q),Rf(e,t,q)}catch(P){vu(e,t,P)}finally{c!==null&&g.types!==null&&(c.types=g.types),F.T=c}}else try{c=n(l,a),Rf(e,t,c)}catch(P){vu(e,t,P)}}function Rf(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(a){Of(e,t,a)},function(a){return vu(e,t,a)}):Of(e,t,n)}function Of(e,t,n){t.status="fulfilled",t.value=n,zf(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Mf(e,n)))}function vu(e,t,n){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=n,zf(t),t=t.next;while(t!==a)}e.action=null}function zf(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Df(e,t){return t}function Lf(e,t){if(Ne){var n=Ke.formState;if(n!==null){e:{var a=Me;if(Ne){if($e){t:{for(var l=$e,c=$t;l.nodeType!==8;){if(!c){l=null;break t}if(l=en(l.nextSibling),l===null){l=null;break t}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){$e=en(l.nextSibling),a=l.data==="F!";break e}}Gn(a)}a=!1}a&&(t=n[0])}}return n=xt(),n.memoizedState=n.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Df,lastRenderedState:t},n.queue=a,n=td.bind(null,Me,a),a.dispatch=n,a=gu(!1),c=Su.bind(null,Me,!1,a.queue),a=xt(),l={state:t,dispatch:null,action:e,pending:null},a.queue=l,n=Av.bind(null,Me,l,c,n),l.dispatch=n,a.memoizedState=e,[t,n,!1]}function kf(e){var t=rt();return Nf(t,Ye,e)}function Nf(e,t,n){if(t=pu(e,t,Df)[0],e=ul(xn)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=Is(t)}catch(g){throw g===ts?$i:g}else a=t;t=rt();var l=t.queue,c=l.dispatch;return n!==t.memoizedState&&(Me.flags|=2048,ls(9,{destroy:void 0},bv.bind(null,l,n),null)),[a,c,e]}function bv(e,t){e.action=t}function Bf(e){var t=rt(),n=Ye;if(n!==null)return Nf(t,n,e);rt(),t=t.memoizedState,n=rt();var a=n.queue.dispatch;return n.memoizedState=e,[t,a,!1]}function ls(e,t,n,a){return e={tag:e,create:n,deps:a,inst:t,next:null},t=Me.updateQueue,t===null&&(t=ll(),Me.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(a=n.next,n.next=e,e.next=a,t.lastEffect=e),e}function Uf(){return rt().memoizedState}function ol(e,t,n,a){var l=xt();Me.flags|=e,l.memoizedState=ls(1|t,{destroy:void 0},n,a===void 0?null:a)}function cl(e,t,n,a){var l=rt();a=a===void 0?null:a;var c=l.memoizedState.inst;Ye!==null&&a!==null&&uu(a,Ye.memoizedState.deps)?l.memoizedState=ls(t,c,n,a):(Me.flags|=e,l.memoizedState=ls(1|t,c,n,a))}function Hf(e,t){ol(8390656,8,e,t)}function Au(e,t){cl(2048,8,e,t)}function yv(e){Me.flags|=4;var t=Me.updateQueue;if(t===null)t=ll(),Me.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Gf(e){var t=rt().memoizedState;return yv({ref:t,nextImpl:e}),function(){if((He&2)!==0)throw Error(u(440));return t.impl.apply(void 0,arguments)}}function Ff(e,t){return cl(4,2,e,t)}function Vf(e,t){return cl(4,4,e,t)}function Yf(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Qf(e,t,n){n=n!=null?n.concat([e]):null,cl(4,4,Yf.bind(null,t,e),n)}function bu(){}function Pf(e,t){var n=rt();t=t===void 0?null:t;var a=n.memoizedState;return t!==null&&uu(t,a[1])?a[0]:(n.memoizedState=[e,t],e)}function Zf(e,t){var n=rt();t=t===void 0?null:t;var a=n.memoizedState;if(t!==null&&uu(t,a[1]))return a[0];if(a=e(),Ta){Vt(!0);try{e()}finally{Vt(!1)}}return n.memoizedState=[a,t],a}function yu(e,t,n){return n===void 0||(Sn&1073741824)!==0&&(Le&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=Id(),Me.lanes|=e,Xn|=e,n)}function If(e,t,n,a){return Lt(n,t)?n:as.current!==null?(e=yu(e,n,a),Lt(e,t)||(ct=!0),e):(Sn&42)===0||(Sn&1073741824)!==0&&(Le&261930)===0?(ct=!0,e.memoizedState=n):(e=Id(),Me.lanes|=e,Xn|=e,t)}function Kf(e,t,n,a,l){var c=G.p;G.p=c!==0&&8>c?c:8;var g=F.T,q={};F.T=q,Su(e,!1,t,n);try{var k=l(),P=F.S;if(P!==null&&P(q,k),k!==null&&typeof k=="object"&&typeof k.then=="function"){var ie=hv(k,a);Ks(e,t,ie,Gt(e))}else Ks(e,t,a,Gt(e))}catch(fe){Ks(e,t,{then:function(){},status:"rejected",reason:fe},Gt())}finally{G.p=c,g!==null&&q.types!==null&&(g.types=q.types),F.T=g}}function _v(){}function _u(e,t,n,a){if(e.tag!==5)throw Error(u(476));var l=Xf(e).queue;Kf(e,l,t,me,n===null?_v:function(){return $f(e),n(a)})}function Xf(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:me,baseState:me,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:xn,lastRenderedState:me},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:xn,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function $f(e){var t=Xf(e);t.next===null&&(t=e.alternate.memoizedState),Ks(e,t.next.queue,{},Gt())}function ju(){return At(mi)}function Wf(){return rt().memoizedState}function ed(){return rt().memoizedState}function jv(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Gt();e=Yn(n);var a=Qn(t,e,n);a!==null&&(Dt(a,t,n),Ys(a,t,n)),t={cache:Xr()},e.payload=t;return}t=t.return}}function Sv(e,t,n){var a=Gt();n={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},fl(e)?nd(t,n):(n=Ur(e,t,n,a),n!==null&&(Dt(n,e,a),ad(n,t,a)))}function td(e,t,n){var a=Gt();Ks(e,t,n,a)}function Ks(e,t,n,a){var l={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(fl(e))nd(t,l);else{var c=e.alternate;if(e.lanes===0&&(c===null||c.lanes===0)&&(c=t.lastRenderedReducer,c!==null))try{var g=t.lastRenderedState,q=c(g,n);if(l.hasEagerState=!0,l.eagerState=q,Lt(q,g))return Yi(e,t,l,0),Ke===null&&Vi(),!1}catch{}finally{}if(n=Ur(e,t,l,a),n!==null)return Dt(n,e,a),ad(n,t,a),!0}return!1}function Su(e,t,n,a){if(a={lane:2,revertLane:to(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},fl(e)){if(t)throw Error(u(479))}else t=Ur(e,n,a,2),t!==null&&Dt(t,e,2)}function fl(e){var t=e.alternate;return e===Me||t!==null&&t===Me}function nd(e,t){ss=sl=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function ad(e,t,n){if((n&4194048)!==0){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,rc(e,n)}}var Xs={readContext:At,use:rl,useCallback:st,useContext:st,useEffect:st,useImperativeHandle:st,useLayoutEffect:st,useInsertionEffect:st,useMemo:st,useReducer:st,useRef:st,useState:st,useDebugValue:st,useDeferredValue:st,useTransition:st,useSyncExternalStore:st,useId:st,useHostTransitionStatus:st,useFormState:st,useActionState:st,useOptimistic:st,useMemoCache:st,useCacheRefresh:st};Xs.useEffectEvent=st;var sd={readContext:At,use:rl,useCallback:function(e,t){return xt().memoizedState=[e,t===void 0?null:t],e},useContext:At,useEffect:Hf,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,ol(4194308,4,Yf.bind(null,t,e),n)},useLayoutEffect:function(e,t){return ol(4194308,4,e,t)},useInsertionEffect:function(e,t){ol(4,2,e,t)},useMemo:function(e,t){var n=xt();t=t===void 0?null:t;var a=e();if(Ta){Vt(!0);try{e()}finally{Vt(!1)}}return n.memoizedState=[a,t],a},useReducer:function(e,t,n){var a=xt();if(n!==void 0){var l=n(t);if(Ta){Vt(!0);try{n(t)}finally{Vt(!1)}}}else l=t;return a.memoizedState=a.baseState=l,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:l},a.queue=e,e=e.dispatch=Sv.bind(null,Me,e),[a.memoizedState,e]},useRef:function(e){var t=xt();return e={current:e},t.memoizedState=e},useState:function(e){e=gu(e);var t=e.queue,n=td.bind(null,Me,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:bu,useDeferredValue:function(e,t){var n=xt();return yu(n,e,t)},useTransition:function(){var e=gu(!1);return e=Kf.bind(null,Me,e.queue,!0,!1),xt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var a=Me,l=xt();if(Ne){if(n===void 0)throw Error(u(407));n=n()}else{if(n=t(),Ke===null)throw Error(u(349));(Le&127)!==0||Ef(a,t,n)}l.memoizedState=n;var c={value:n,getSnapshot:t};return l.queue=c,Hf(qf.bind(null,a,c,e),[e]),a.flags|=2048,ls(9,{destroy:void 0},Tf.bind(null,a,c,n,t),null),n},useId:function(){var e=xt(),t=Ke.identifierPrefix;if(Ne){var n=dn,a=fn;n=(a&~(1<<32-at(a)-1)).toString(32)+n,t="_"+t+"R_"+n,n=il++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=gv++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:ju,useFormState:Lf,useActionState:Lf,useOptimistic:function(e){var t=xt();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Su.bind(null,Me,!0,n),n.dispatch=t,[e,t]},useMemoCache:mu,useCacheRefresh:function(){return xt().memoizedState=jv.bind(null,Me)},useEffectEvent:function(e){var t=xt(),n={impl:e};return t.memoizedState=n,function(){if((He&2)!==0)throw Error(u(440));return n.impl.apply(void 0,arguments)}}},xu={readContext:At,use:rl,useCallback:Pf,useContext:At,useEffect:Au,useImperativeHandle:Qf,useInsertionEffect:Ff,useLayoutEffect:Vf,useMemo:Zf,useReducer:ul,useRef:Uf,useState:function(){return ul(xn)},useDebugValue:bu,useDeferredValue:function(e,t){var n=rt();return If(n,Ye.memoizedState,e,t)},useTransition:function(){var e=ul(xn)[0],t=rt().memoizedState;return[typeof e=="boolean"?e:Is(e),t]},useSyncExternalStore:xf,useId:Wf,useHostTransitionStatus:ju,useFormState:kf,useActionState:kf,useOptimistic:function(e,t){var n=rt();return Jf(n,Ye,e,t)},useMemoCache:mu,useCacheRefresh:ed};xu.useEffectEvent=Gf;var id={readContext:At,use:rl,useCallback:Pf,useContext:At,useEffect:Au,useImperativeHandle:Qf,useInsertionEffect:Ff,useLayoutEffect:Vf,useMemo:Zf,useReducer:hu,useRef:Uf,useState:function(){return hu(xn)},useDebugValue:bu,useDeferredValue:function(e,t){var n=rt();return Ye===null?yu(n,e,t):If(n,Ye.memoizedState,e,t)},useTransition:function(){var e=hu(xn)[0],t=rt().memoizedState;return[typeof e=="boolean"?e:Is(e),t]},useSyncExternalStore:xf,useId:Wf,useHostTransitionStatus:ju,useFormState:Bf,useActionState:Bf,useOptimistic:function(e,t){var n=rt();return Ye!==null?Jf(n,Ye,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:mu,useCacheRefresh:ed};id.useEffectEvent=Gf;function Eu(e,t,n,a){t=e.memoizedState,n=n(a,t),n=n==null?t:A({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Tu={enqueueSetState:function(e,t,n){e=e._reactInternals;var a=Gt(),l=Yn(a);l.payload=t,n!=null&&(l.callback=n),t=Qn(e,l,a),t!==null&&(Dt(t,e,a),Ys(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var a=Gt(),l=Yn(a);l.tag=1,l.payload=t,n!=null&&(l.callback=n),t=Qn(e,l,a),t!==null&&(Dt(t,e,a),Ys(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Gt(),a=Yn(n);a.tag=2,t!=null&&(a.callback=t),t=Qn(e,a,n),t!==null&&(Dt(t,e,n),Ys(t,e,n))}};function ld(e,t,n,a,l,c,g){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,c,g):t.prototype&&t.prototype.isPureReactComponent?!ks(n,a)||!ks(l,c):!0}function rd(e,t,n,a){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,a),t.state!==e&&Tu.enqueueReplaceState(t,t.state,null)}function qa(e,t){var n=t;if("ref"in t){n={};for(var a in t)a!=="ref"&&(n[a]=t[a])}if(e=e.defaultProps){n===t&&(n=A({},n));for(var l in e)n[l]===void 0&&(n[l]=e[l])}return n}function ud(e){Fi(e)}function od(e){console.error(e)}function cd(e){Fi(e)}function dl(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function fd(e,t,n){try{var a=e.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function qu(e,t,n){return n=Yn(n),n.tag=3,n.payload={element:null},n.callback=function(){dl(e,t)},n}function dd(e){return e=Yn(e),e.tag=3,e}function md(e,t,n,a){var l=n.type.getDerivedStateFromError;if(typeof l=="function"){var c=a.value;e.payload=function(){return l(c)},e.callback=function(){fd(t,n,a)}}var g=n.stateNode;g!==null&&typeof g.componentDidCatch=="function"&&(e.callback=function(){fd(t,n,a),typeof l!="function"&&($n===null?$n=new Set([this]):$n.add(this));var q=a.stack;this.componentDidCatch(a.value,{componentStack:q!==null?q:""})})}function xv(e,t,n,a,l){if(n.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=n.alternate,t!==null&&$a(t,n,l,!0),n=Nt.current,n!==null){switch(n.tag){case 31:case 13:return Wt===null?xl():n.alternate===null&&it===0&&(it=3),n.flags&=-257,n.flags|=65536,n.lanes=l,a===Wi?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([a]):t.add(a),$u(e,a,l)),!1;case 22:return n.flags|=65536,a===Wi?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([a]):n.add(a)),$u(e,a,l)),!1}throw Error(u(435,n.tag))}return $u(e,a,l),xl(),!1}if(Ne)return t=Nt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=l,a!==Qr&&(e=Error(u(422),{cause:a}),Us(It(e,n)))):(a!==Qr&&(t=Error(u(423),{cause:a}),Us(It(t,n))),e=e.current.alternate,e.flags|=65536,l&=-l,e.lanes|=l,a=It(a,n),l=qu(e.stateNode,a,l),au(e,l),it!==4&&(it=2)),!1;var c=Error(u(520),{cause:a});if(c=It(c,n),ii===null?ii=[c]:ii.push(c),it!==4&&(it=2),t===null)return!0;a=It(a,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=l&-l,n.lanes|=e,e=qu(n.stateNode,a,e),au(n,e),!1;case 1:if(t=n.type,c=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&($n===null||!$n.has(c))))return n.flags|=65536,l&=-l,n.lanes|=l,l=dd(l),md(l,e,n,a),au(n,l),!1}n=n.return}while(n!==null);return!1}var Cu=Error(u(461)),ct=!1;function bt(e,t,n,a){t.child=e===null?vf(t,null,n,a):Ea(t,e.child,n,a)}function pd(e,t,n,a,l){n=n.render;var c=t.ref;if("ref"in a){var g={};for(var q in a)q!=="ref"&&(g[q]=a[q])}else g=a;return _a(t),a=ou(e,t,n,g,c,l),q=cu(),e!==null&&!ct?(fu(e,t,l),En(e,t,l)):(Ne&&q&&Vr(t),t.flags|=1,bt(e,t,a,l),t.child)}function hd(e,t,n,a,l){if(e===null){var c=n.type;return typeof c=="function"&&!Hr(c)&&c.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=c,gd(e,t,c,a,l)):(e=Pi(n.type,null,a,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(c=e.child,!Lu(e,l)){var g=c.memoizedProps;if(n=n.compare,n=n!==null?n:ks,n(g,a)&&e.ref===t.ref)return En(e,t,l)}return t.flags|=1,e=bn(c,a),e.ref=t.ref,e.return=t,t.child=e}function gd(e,t,n,a,l){if(e!==null){var c=e.memoizedProps;if(ks(c,a)&&e.ref===t.ref)if(ct=!1,t.pendingProps=a=c,Lu(e,l))(e.flags&131072)!==0&&(ct=!0);else return t.lanes=e.lanes,En(e,t,l)}return wu(e,t,n,a,l)}function vd(e,t,n,a){var l=a.children,c=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((t.flags&128)!==0){if(c=c!==null?c.baseLanes|n:n,e!==null){for(a=t.child=e.child,l=0;a!==null;)l=l|a.lanes|a.childLanes,a=a.sibling;a=l&~c}else a=0,t.child=null;return Ad(e,t,c,n,a)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Xi(t,c!==null?c.cachePool:null),c!==null?yf(t,c):iu(),_f(t);else return a=t.lanes=536870912,Ad(e,t,c!==null?c.baseLanes|n:n,n,a)}else c!==null?(Xi(t,c.cachePool),yf(t,c),Zn(),t.memoizedState=null):(e!==null&&Xi(t,null),iu(),Zn());return bt(e,t,l,n),t.child}function $s(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Ad(e,t,n,a,l){var c=Wr();return c=c===null?null:{parent:ut._currentValue,pool:c},t.memoizedState={baseLanes:n,cachePool:c},e!==null&&Xi(t,null),iu(),_f(t),e!==null&&$a(e,t,a,!0),t.childLanes=l,null}function ml(e,t){return t=hl({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function bd(e,t,n){return Ea(t,e.child,null,n),e=ml(t,t.pendingProps),e.flags|=2,Bt(t),t.memoizedState=null,e}function Ev(e,t,n){var a=t.pendingProps,l=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(Ne){if(a.mode==="hidden")return e=ml(t,a),t.lanes=536870912,$s(null,e);if(ru(t),(e=$e)?(e=Mm(e,$t),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Un!==null?{id:fn,overflow:dn}:null,retryLane:536870912,hydrationErrors:null},n=tf(e),n.return=t,t.child=n,vt=t,$e=null)):e=null,e===null)throw Gn(t);return t.lanes=536870912,null}return ml(t,a)}var c=e.memoizedState;if(c!==null){var g=c.dehydrated;if(ru(t),l)if(t.flags&256)t.flags&=-257,t=bd(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(u(558));else if(ct||$a(e,t,n,!1),l=(n&e.childLanes)!==0,ct||l){if(a=Ke,a!==null&&(g=uc(a,n),g!==0&&g!==c.retryLane))throw c.retryLane=g,va(e,g),Dt(a,e,g),Cu;xl(),t=bd(e,t,n)}else e=c.treeContext,$e=en(g.nextSibling),vt=t,Ne=!0,Hn=null,$t=!1,e!==null&&sf(t,e),t=ml(t,a),t.flags|=4096;return t}return e=bn(e.child,{mode:a.mode,children:a.children}),e.ref=t.ref,t.child=e,e.return=t,e}function pl(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(u(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function wu(e,t,n,a,l){return _a(t),n=ou(e,t,n,a,void 0,l),a=cu(),e!==null&&!ct?(fu(e,t,l),En(e,t,l)):(Ne&&a&&Vr(t),t.flags|=1,bt(e,t,n,l),t.child)}function yd(e,t,n,a,l,c){return _a(t),t.updateQueue=null,n=Sf(t,a,n,l),jf(e),a=cu(),e!==null&&!ct?(fu(e,t,c),En(e,t,c)):(Ne&&a&&Vr(t),t.flags|=1,bt(e,t,n,c),t.child)}function _d(e,t,n,a,l){if(_a(t),t.stateNode===null){var c=Za,g=n.contextType;typeof g=="object"&&g!==null&&(c=At(g)),c=new n(a,c),t.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=Tu,t.stateNode=c,c._reactInternals=t,c=t.stateNode,c.props=a,c.state=t.memoizedState,c.refs={},tu(t),g=n.contextType,c.context=typeof g=="object"&&g!==null?At(g):Za,c.state=t.memoizedState,g=n.getDerivedStateFromProps,typeof g=="function"&&(Eu(t,n,g,a),c.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(g=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),g!==c.state&&Tu.enqueueReplaceState(c,c.state,null),Ps(t,a,c,l),Qs(),c.state=t.memoizedState),typeof c.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(e===null){c=t.stateNode;var q=t.memoizedProps,k=qa(n,q);c.props=k;var P=c.context,ie=n.contextType;g=Za,typeof ie=="object"&&ie!==null&&(g=At(ie));var fe=n.getDerivedStateFromProps;ie=typeof fe=="function"||typeof c.getSnapshotBeforeUpdate=="function",q=t.pendingProps!==q,ie||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(q||P!==g)&&rd(t,c,a,g),Vn=!1;var X=t.memoizedState;c.state=X,Ps(t,a,c,l),Qs(),P=t.memoizedState,q||X!==P||Vn?(typeof fe=="function"&&(Eu(t,n,fe,a),P=t.memoizedState),(k=Vn||ld(t,n,k,a,X,P,g))?(ie||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(t.flags|=4194308)):(typeof c.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=P),c.props=a,c.state=P,c.context=g,a=k):(typeof c.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{c=t.stateNode,nu(e,t),g=t.memoizedProps,ie=qa(n,g),c.props=ie,fe=t.pendingProps,X=c.context,P=n.contextType,k=Za,typeof P=="object"&&P!==null&&(k=At(P)),q=n.getDerivedStateFromProps,(P=typeof q=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(g!==fe||X!==k)&&rd(t,c,a,k),Vn=!1,X=t.memoizedState,c.state=X,Ps(t,a,c,l),Qs();var W=t.memoizedState;g!==fe||X!==W||Vn||e!==null&&e.dependencies!==null&&Ii(e.dependencies)?(typeof q=="function"&&(Eu(t,n,q,a),W=t.memoizedState),(ie=Vn||ld(t,n,ie,a,X,W,k)||e!==null&&e.dependencies!==null&&Ii(e.dependencies))?(P||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(a,W,k),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(a,W,k)),typeof c.componentDidUpdate=="function"&&(t.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof c.componentDidUpdate!="function"||g===e.memoizedProps&&X===e.memoizedState||(t.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||g===e.memoizedProps&&X===e.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=W),c.props=a,c.state=W,c.context=k,a=ie):(typeof c.componentDidUpdate!="function"||g===e.memoizedProps&&X===e.memoizedState||(t.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||g===e.memoizedProps&&X===e.memoizedState||(t.flags|=1024),a=!1)}return c=a,pl(e,t),a=(t.flags&128)!==0,c||a?(c=t.stateNode,n=a&&typeof n.getDerivedStateFromError!="function"?null:c.render(),t.flags|=1,e!==null&&a?(t.child=Ea(t,e.child,null,l),t.child=Ea(t,null,n,l)):bt(e,t,n,l),t.memoizedState=c.state,e=t.child):e=En(e,t,l),e}function jd(e,t,n,a){return ba(),t.flags|=256,bt(e,t,n,a),t.child}var Ju={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Mu(e){return{baseLanes:e,cachePool:ff()}}function Ru(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=Ht),e}function Sd(e,t,n){var a=t.pendingProps,l=!1,c=(t.flags&128)!==0,g;if((g=c)||(g=e!==null&&e.memoizedState===null?!1:(lt.current&2)!==0),g&&(l=!0,t.flags&=-129),g=(t.flags&32)!==0,t.flags&=-33,e===null){if(Ne){if(l?Pn(t):Zn(),(e=$e)?(e=Mm(e,$t),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Un!==null?{id:fn,overflow:dn}:null,retryLane:536870912,hydrationErrors:null},n=tf(e),n.return=t,t.child=n,vt=t,$e=null)):e=null,e===null)throw Gn(t);return ho(e)?t.lanes=32:t.lanes=536870912,null}var q=a.children;return a=a.fallback,l?(Zn(),l=t.mode,q=hl({mode:"hidden",children:q},l),a=Aa(a,l,n,null),q.return=t,a.return=t,q.sibling=a,t.child=q,a=t.child,a.memoizedState=Mu(n),a.childLanes=Ru(e,g,n),t.memoizedState=Ju,$s(null,a)):(Pn(t),Ou(t,q))}var k=e.memoizedState;if(k!==null&&(q=k.dehydrated,q!==null)){if(c)t.flags&256?(Pn(t),t.flags&=-257,t=zu(e,t,n)):t.memoizedState!==null?(Zn(),t.child=e.child,t.flags|=128,t=null):(Zn(),q=a.fallback,l=t.mode,a=hl({mode:"visible",children:a.children},l),q=Aa(q,l,n,null),q.flags|=2,a.return=t,q.return=t,a.sibling=q,t.child=a,Ea(t,e.child,null,n),a=t.child,a.memoizedState=Mu(n),a.childLanes=Ru(e,g,n),t.memoizedState=Ju,t=$s(null,a));else if(Pn(t),ho(q)){if(g=q.nextSibling&&q.nextSibling.dataset,g)var P=g.dgst;g=P,a=Error(u(419)),a.stack="",a.digest=g,Us({value:a,source:null,stack:null}),t=zu(e,t,n)}else if(ct||$a(e,t,n,!1),g=(n&e.childLanes)!==0,ct||g){if(g=Ke,g!==null&&(a=uc(g,n),a!==0&&a!==k.retryLane))throw k.retryLane=a,va(e,a),Dt(g,e,a),Cu;po(q)||xl(),t=zu(e,t,n)}else po(q)?(t.flags|=192,t.child=e.child,t=null):(e=k.treeContext,$e=en(q.nextSibling),vt=t,Ne=!0,Hn=null,$t=!1,e!==null&&sf(t,e),t=Ou(t,a.children),t.flags|=4096);return t}return l?(Zn(),q=a.fallback,l=t.mode,k=e.child,P=k.sibling,a=bn(k,{mode:"hidden",children:a.children}),a.subtreeFlags=k.subtreeFlags&65011712,P!==null?q=bn(P,q):(q=Aa(q,l,n,null),q.flags|=2),q.return=t,a.return=t,a.sibling=q,t.child=a,$s(null,a),a=t.child,q=e.child.memoizedState,q===null?q=Mu(n):(l=q.cachePool,l!==null?(k=ut._currentValue,l=l.parent!==k?{parent:k,pool:k}:l):l=ff(),q={baseLanes:q.baseLanes|n,cachePool:l}),a.memoizedState=q,a.childLanes=Ru(e,g,n),t.memoizedState=Ju,$s(e.child,a)):(Pn(t),n=e.child,e=n.sibling,n=bn(n,{mode:"visible",children:a.children}),n.return=t,n.sibling=null,e!==null&&(g=t.deletions,g===null?(t.deletions=[e],t.flags|=16):g.push(e)),t.child=n,t.memoizedState=null,n)}function Ou(e,t){return t=hl({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function hl(e,t){return e=kt(22,e,null,t),e.lanes=0,e}function zu(e,t,n){return Ea(t,e.child,null,n),e=Ou(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function xd(e,t,n){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t),Ir(e.return,t,n)}function Du(e,t,n,a,l,c){var g=e.memoizedState;g===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:l,treeForkCount:c}:(g.isBackwards=t,g.rendering=null,g.renderingStartTime=0,g.last=a,g.tail=n,g.tailMode=l,g.treeForkCount=c)}function Ed(e,t,n){var a=t.pendingProps,l=a.revealOrder,c=a.tail;a=a.children;var g=lt.current,q=(g&2)!==0;if(q?(g=g&1|2,t.flags|=128):g&=1,ae(lt,g),bt(e,t,a,n),a=Ne?Bs:0,!q&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&xd(e,n,t);else if(e.tag===19)xd(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(l){case"forwards":for(n=t.child,l=null;n!==null;)e=n.alternate,e!==null&&al(e)===null&&(l=n),n=n.sibling;n=l,n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null),Du(t,!1,l,n,c,a);break;case"backwards":case"unstable_legacy-backwards":for(n=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&al(e)===null){t.child=l;break}e=l.sibling,l.sibling=n,n=l,l=e}Du(t,!0,n,null,c,a);break;case"together":Du(t,!1,null,null,void 0,a);break;default:t.memoizedState=null}return t.child}function En(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Xn|=t.lanes,(n&t.childLanes)===0)if(e!==null){if($a(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(u(153));if(t.child!==null){for(e=t.child,n=bn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=bn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Lu(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Ii(e)))}function Tv(e,t,n){switch(t.tag){case 3:xe(t,t.stateNode.containerInfo),Fn(t,ut,e.memoizedState.cache),ba();break;case 27:case 5:et(t);break;case 4:xe(t,t.stateNode.containerInfo);break;case 10:Fn(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,ru(t),null;break;case 13:var a=t.memoizedState;if(a!==null)return a.dehydrated!==null?(Pn(t),t.flags|=128,null):(n&t.child.childLanes)!==0?Sd(e,t,n):(Pn(t),e=En(e,t,n),e!==null?e.sibling:null);Pn(t);break;case 19:var l=(e.flags&128)!==0;if(a=(n&t.childLanes)!==0,a||($a(e,t,n,!1),a=(n&t.childLanes)!==0),l){if(a)return Ed(e,t,n);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),ae(lt,lt.current),a)break;return null;case 22:return t.lanes=0,vd(e,t,n,t.pendingProps);case 24:Fn(t,ut,e.memoizedState.cache)}return En(e,t,n)}function Td(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)ct=!0;else{if(!Lu(e,n)&&(t.flags&128)===0)return ct=!1,Tv(e,t,n);ct=(e.flags&131072)!==0}else ct=!1,Ne&&(t.flags&1048576)!==0&&af(t,Bs,t.index);switch(t.lanes=0,t.tag){case 16:e:{var a=t.pendingProps;if(e=Sa(t.elementType),t.type=e,typeof e=="function")Hr(e)?(a=qa(e,a),t.tag=1,t=_d(null,t,e,a,n)):(t.tag=0,t=wu(null,t,e,a,n));else{if(e!=null){var l=e.$$typeof;if(l===O){t.tag=11,t=pd(null,t,e,a,n);break e}else if(l===B){t.tag=14,t=hd(null,t,e,a,n);break e}}throw t=j(e)||e,Error(u(306,t,""))}}return t;case 0:return wu(e,t,t.type,t.pendingProps,n);case 1:return a=t.type,l=qa(a,t.pendingProps),_d(e,t,a,l,n);case 3:e:{if(xe(t,t.stateNode.containerInfo),e===null)throw Error(u(387));a=t.pendingProps;var c=t.memoizedState;l=c.element,nu(e,t),Ps(t,a,null,n);var g=t.memoizedState;if(a=g.cache,Fn(t,ut,a),a!==c.cache&&Kr(t,[ut],n,!0),Qs(),a=g.element,c.isDehydrated)if(c={element:a,isDehydrated:!1,cache:g.cache},t.updateQueue.baseState=c,t.memoizedState=c,t.flags&256){t=jd(e,t,a,n);break e}else if(a!==l){l=It(Error(u(424)),t),Us(l),t=jd(e,t,a,n);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for($e=en(e.firstChild),vt=t,Ne=!0,Hn=null,$t=!0,n=vf(t,null,a,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(ba(),a===l){t=En(e,t,n);break e}bt(e,t,a,n)}t=t.child}return t;case 26:return pl(e,t),e===null?(n=km(t.type,null,t.pendingProps,null))?t.memoizedState=n:Ne||(n=t.type,e=t.pendingProps,a=Ml(ye.current).createElement(n),a[gt]=t,a[wt]=e,yt(a,n,e),pt(a),t.stateNode=a):t.memoizedState=km(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return et(t),e===null&&Ne&&(a=t.stateNode=zm(t.type,t.pendingProps,ye.current),vt=t,$t=!0,l=$e,na(t.type)?(go=l,$e=en(a.firstChild)):$e=l),bt(e,t,t.pendingProps.children,n),pl(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&Ne&&((l=a=$e)&&(a=nA(a,t.type,t.pendingProps,$t),a!==null?(t.stateNode=a,vt=t,$e=en(a.firstChild),$t=!1,l=!0):l=!1),l||Gn(t)),et(t),l=t.type,c=t.pendingProps,g=e!==null?e.memoizedProps:null,a=c.children,co(l,c)?a=null:g!==null&&co(l,g)&&(t.flags|=32),t.memoizedState!==null&&(l=ou(e,t,vv,null,null,n),mi._currentValue=l),pl(e,t),bt(e,t,a,n),t.child;case 6:return e===null&&Ne&&((e=n=$e)&&(n=aA(n,t.pendingProps,$t),n!==null?(t.stateNode=n,vt=t,$e=null,e=!0):e=!1),e||Gn(t)),null;case 13:return Sd(e,t,n);case 4:return xe(t,t.stateNode.containerInfo),a=t.pendingProps,e===null?t.child=Ea(t,null,a,n):bt(e,t,a,n),t.child;case 11:return pd(e,t,t.type,t.pendingProps,n);case 7:return bt(e,t,t.pendingProps,n),t.child;case 8:return bt(e,t,t.pendingProps.children,n),t.child;case 12:return bt(e,t,t.pendingProps.children,n),t.child;case 10:return a=t.pendingProps,Fn(t,t.type,a.value),bt(e,t,a.children,n),t.child;case 9:return l=t.type._context,a=t.pendingProps.children,_a(t),l=At(l),a=a(l),t.flags|=1,bt(e,t,a,n),t.child;case 14:return hd(e,t,t.type,t.pendingProps,n);case 15:return gd(e,t,t.type,t.pendingProps,n);case 19:return Ed(e,t,n);case 31:return Ev(e,t,n);case 22:return vd(e,t,n,t.pendingProps);case 24:return _a(t),a=At(ut),e===null?(l=Wr(),l===null&&(l=Ke,c=Xr(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=n),l=c),t.memoizedState={parent:a,cache:l},tu(t),Fn(t,ut,l)):((e.lanes&n)!==0&&(nu(e,t),Ps(t,null,null,n),Qs()),l=e.memoizedState,c=t.memoizedState,l.parent!==a?(l={parent:a,cache:a},t.memoizedState=l,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=l),Fn(t,ut,a)):(a=c.cache,Fn(t,ut,a),a!==l.cache&&Kr(t,[ut],n,!0))),bt(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(u(156,t.tag))}function Tn(e){e.flags|=4}function ku(e,t,n,a,l){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(l&335544128)===l)if(e.stateNode.complete)e.flags|=8192;else if(Wd())e.flags|=8192;else throw xa=Wi,eu}else e.flags&=-16777217}function qd(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Gm(t))if(Wd())e.flags|=8192;else throw xa=Wi,eu}function gl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?ic():536870912,e.lanes|=t,cs|=t)}function Ws(e,t){if(!Ne)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null}}function We(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,a=0;if(t)for(var l=e.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags&65011712,a|=l.flags&65011712,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags,a|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=a,e.childLanes=n,t}function qv(e,t,n){var a=t.pendingProps;switch(Yr(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return We(t),null;case 1:return We(t),null;case 3:return n=t.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),jn(ut),Se(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Xa(t)?Tn(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Pr())),We(t),null;case 26:var l=t.type,c=t.memoizedState;return e===null?(Tn(t),c!==null?(We(t),qd(t,c)):(We(t),ku(t,l,null,a,n))):c?c!==e.memoizedState?(Tn(t),We(t),qd(t,c)):(We(t),t.flags&=-16777217):(e=e.memoizedProps,e!==a&&Tn(t),We(t),ku(t,l,e,a,n)),null;case 27:if(Xe(t),n=ye.current,l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&Tn(t);else{if(!a){if(t.stateNode===null)throw Error(u(166));return We(t),null}e=ne.current,Xa(t)?lf(t):(e=zm(l,a,n),t.stateNode=e,Tn(t))}return We(t),null;case 5:if(Xe(t),l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&Tn(t);else{if(!a){if(t.stateNode===null)throw Error(u(166));return We(t),null}if(c=ne.current,Xa(t))lf(t);else{var g=Ml(ye.current);switch(c){case 1:c=g.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=g.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=g.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof a.is=="string"?g.createElement("select",{is:a.is}):g.createElement("select"),a.multiple?c.multiple=!0:a.size&&(c.size=a.size);break;default:c=typeof a.is=="string"?g.createElement(l,{is:a.is}):g.createElement(l)}}c[gt]=t,c[wt]=a;e:for(g=t.child;g!==null;){if(g.tag===5||g.tag===6)c.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===t)break e;for(;g.sibling===null;){if(g.return===null||g.return===t)break e;g=g.return}g.sibling.return=g.return,g=g.sibling}t.stateNode=c;e:switch(yt(c,l,a),l){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&Tn(t)}}return We(t),ku(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==a&&Tn(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(u(166));if(e=ye.current,Xa(t)){if(e=t.stateNode,n=t.memoizedProps,a=null,l=vt,l!==null)switch(l.tag){case 27:case 5:a=l.memoizedProps}e[gt]=t,e=!!(e.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||Sm(e.nodeValue,n)),e||Gn(t,!0)}else e=Ml(e).createTextNode(a),e[gt]=t,t.stateNode=e}return We(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(a=Xa(t),n!==null){if(e===null){if(!a)throw Error(u(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(557));e[gt]=t}else ba(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;We(t),e=!1}else n=Pr(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Bt(t),t):(Bt(t),null);if((t.flags&128)!==0)throw Error(u(558))}return We(t),null;case 13:if(a=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(l=Xa(t),a!==null&&a.dehydrated!==null){if(e===null){if(!l)throw Error(u(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(u(317));l[gt]=t}else ba(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;We(t),l=!1}else l=Pr(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),l=!0;if(!l)return t.flags&256?(Bt(t),t):(Bt(t),null)}return Bt(t),(t.flags&128)!==0?(t.lanes=n,t):(n=a!==null,e=e!==null&&e.memoizedState!==null,n&&(a=t.child,l=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(l=a.alternate.memoizedState.cachePool.pool),c=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(c=a.memoizedState.cachePool.pool),c!==l&&(a.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),gl(t,t.updateQueue),We(t),null);case 4:return Se(),e===null&&io(t.stateNode.containerInfo),We(t),null;case 10:return jn(t.type),We(t),null;case 19:if(R(lt),a=t.memoizedState,a===null)return We(t),null;if(l=(t.flags&128)!==0,c=a.rendering,c===null)if(l)Ws(a,!1);else{if(it!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(c=al(e),c!==null){for(t.flags|=128,Ws(a,!1),e=c.updateQueue,t.updateQueue=e,gl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)ef(n,e),n=n.sibling;return ae(lt,lt.current&1|2),Ne&&yn(t,a.treeForkCount),t.child}e=e.sibling}a.tail!==null&&ve()>_l&&(t.flags|=128,l=!0,Ws(a,!1),t.lanes=4194304)}else{if(!l)if(e=al(c),e!==null){if(t.flags|=128,l=!0,e=e.updateQueue,t.updateQueue=e,gl(t,e),Ws(a,!0),a.tail===null&&a.tailMode==="hidden"&&!c.alternate&&!Ne)return We(t),null}else 2*ve()-a.renderingStartTime>_l&&n!==536870912&&(t.flags|=128,l=!0,Ws(a,!1),t.lanes=4194304);a.isBackwards?(c.sibling=t.child,t.child=c):(e=a.last,e!==null?e.sibling=c:t.child=c,a.last=c)}return a.tail!==null?(e=a.tail,a.rendering=e,a.tail=e.sibling,a.renderingStartTime=ve(),e.sibling=null,n=lt.current,ae(lt,l?n&1|2:n&1),Ne&&yn(t,a.treeForkCount),e):(We(t),null);case 22:case 23:return Bt(t),lu(),a=t.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?(n&536870912)!==0&&(t.flags&128)===0&&(We(t),t.subtreeFlags&6&&(t.flags|=8192)):We(t),n=t.updateQueue,n!==null&&gl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==n&&(t.flags|=2048),e!==null&&R(ja),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),jn(ut),We(t),null;case 25:return null;case 30:return null}throw Error(u(156,t.tag))}function Cv(e,t){switch(Yr(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return jn(ut),Se(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Xe(t),null;case 31:if(t.memoizedState!==null){if(Bt(t),t.alternate===null)throw Error(u(340));ba()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Bt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(u(340));ba()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return R(lt),null;case 4:return Se(),null;case 10:return jn(t.type),null;case 22:case 23:return Bt(t),lu(),e!==null&&R(ja),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return jn(ut),null;case 25:return null;default:return null}}function Cd(e,t){switch(Yr(t),t.tag){case 3:jn(ut),Se();break;case 26:case 27:case 5:Xe(t);break;case 4:Se();break;case 31:t.memoizedState!==null&&Bt(t);break;case 13:Bt(t);break;case 19:R(lt);break;case 10:jn(t.type);break;case 22:case 23:Bt(t),lu(),e!==null&&R(ja);break;case 24:jn(ut)}}function ei(e,t){try{var n=t.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var l=a.next;n=l;do{if((n.tag&e)===e){a=void 0;var c=n.create,g=n.inst;a=c(),g.destroy=a}n=n.next}while(n!==l)}}catch(q){Ve(t,t.return,q)}}function In(e,t,n){try{var a=t.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var c=l.next;a=c;do{if((a.tag&e)===e){var g=a.inst,q=g.destroy;if(q!==void 0){g.destroy=void 0,l=t;var k=n,P=q;try{P()}catch(ie){Ve(l,k,ie)}}}a=a.next}while(a!==c)}}catch(ie){Ve(t,t.return,ie)}}function wd(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{bf(t,n)}catch(a){Ve(e,e.return,a)}}}function Jd(e,t,n){n.props=qa(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(a){Ve(e,t,a)}}function ti(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:a=e.stateNode;break;default:a=e.stateNode}typeof n=="function"?e.refCleanup=n(a):n.current=a}}catch(l){Ve(e,t,l)}}function mn(e,t){var n=e.ref,a=e.refCleanup;if(n!==null)if(typeof a=="function")try{a()}catch(l){Ve(e,t,l)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(l){Ve(e,t,l)}else n.current=null}function Md(e){var t=e.type,n=e.memoizedProps,a=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break e;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(l){Ve(e,e.return,l)}}function Nu(e,t,n){try{var a=e.stateNode;Kv(a,e.type,n,t),a[wt]=t}catch(l){Ve(e,e.return,l)}}function Rd(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&na(e.type)||e.tag===4}function Bu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Rd(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&na(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Uu(e,t,n){var a=e.tag;if(a===5||a===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=vn));else if(a!==4&&(a===27&&na(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(Uu(e,t,n),e=e.sibling;e!==null;)Uu(e,t,n),e=e.sibling}function vl(e,t,n){var a=e.tag;if(a===5||a===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(a!==4&&(a===27&&na(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(vl(e,t,n),e=e.sibling;e!==null;)vl(e,t,n),e=e.sibling}function Od(e){var t=e.stateNode,n=e.memoizedProps;try{for(var a=e.type,l=t.attributes;l.length;)t.removeAttributeNode(l[0]);yt(t,a,n),t[gt]=e,t[wt]=n}catch(c){Ve(e,e.return,c)}}var qn=!1,ft=!1,Hu=!1,zd=typeof WeakSet=="function"?WeakSet:Set,ht=null;function wv(e,t){if(e=e.containerInfo,uo=Nl,e=Yc(e),zr(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var a=n.getSelection&&n.getSelection();if(a&&a.rangeCount!==0){n=a.anchorNode;var l=a.anchorOffset,c=a.focusNode;a=a.focusOffset;try{n.nodeType,c.nodeType}catch{n=null;break e}var g=0,q=-1,k=-1,P=0,ie=0,fe=e,X=null;t:for(;;){for(var W;fe!==n||l!==0&&fe.nodeType!==3||(q=g+l),fe!==c||a!==0&&fe.nodeType!==3||(k=g+a),fe.nodeType===3&&(g+=fe.nodeValue.length),(W=fe.firstChild)!==null;)X=fe,fe=W;for(;;){if(fe===e)break t;if(X===n&&++P===l&&(q=g),X===c&&++ie===a&&(k=g),(W=fe.nextSibling)!==null)break;fe=X,X=fe.parentNode}fe=W}n=q===-1||k===-1?null:{start:q,end:k}}else n=null}n=n||{start:0,end:0}}else n=null;for(oo={focusedElem:e,selectionRange:n},Nl=!1,ht=t;ht!==null;)if(t=ht,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,ht=e;else for(;ht!==null;){switch(t=ht,c=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(n=0;n<e.length;n++)l=e[n],l.ref.impl=l.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&c!==null){e=void 0,n=t,l=c.memoizedProps,c=c.memoizedState,a=n.stateNode;try{var _e=qa(n.type,l);e=a.getSnapshotBeforeUpdate(_e,c),a.__reactInternalSnapshotBeforeUpdate=e}catch(we){Ve(n,n.return,we)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)mo(e);else if(n===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":mo(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(u(163))}if(e=t.sibling,e!==null){e.return=t.return,ht=e;break}ht=t.return}}function Dd(e,t,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:wn(e,n),a&4&&ei(5,n);break;case 1:if(wn(e,n),a&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(g){Ve(n,n.return,g)}else{var l=qa(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(l,t,e.__reactInternalSnapshotBeforeUpdate)}catch(g){Ve(n,n.return,g)}}a&64&&wd(n),a&512&&ti(n,n.return);break;case 3:if(wn(e,n),a&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{bf(e,t)}catch(g){Ve(n,n.return,g)}}break;case 27:t===null&&a&4&&Od(n);case 26:case 5:wn(e,n),t===null&&a&4&&Md(n),a&512&&ti(n,n.return);break;case 12:wn(e,n);break;case 31:wn(e,n),a&4&&Nd(e,n);break;case 13:wn(e,n),a&4&&Bd(e,n),a&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Nv.bind(null,n),sA(e,n))));break;case 22:if(a=n.memoizedState!==null||qn,!a){t=t!==null&&t.memoizedState!==null||ft,l=qn;var c=ft;qn=a,(ft=t)&&!c?Jn(e,n,(n.subtreeFlags&8772)!==0):wn(e,n),qn=l,ft=c}break;case 30:break;default:wn(e,n)}}function Ld(e){var t=e.alternate;t!==null&&(e.alternate=null,Ld(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&vr(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var tt=null,Mt=!1;function Cn(e,t,n){for(n=n.child;n!==null;)kd(e,t,n),n=n.sibling}function kd(e,t,n){if(mt&&typeof mt.onCommitFiberUnmount=="function")try{mt.onCommitFiberUnmount(Ie,n)}catch{}switch(n.tag){case 26:ft||mn(n,t),Cn(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:ft||mn(n,t);var a=tt,l=Mt;na(n.type)&&(tt=n.stateNode,Mt=!1),Cn(e,t,n),ci(n.stateNode),tt=a,Mt=l;break;case 5:ft||mn(n,t);case 6:if(a=tt,l=Mt,tt=null,Cn(e,t,n),tt=a,Mt=l,tt!==null)if(Mt)try{(tt.nodeType===9?tt.body:tt.nodeName==="HTML"?tt.ownerDocument.body:tt).removeChild(n.stateNode)}catch(c){Ve(n,t,c)}else try{tt.removeChild(n.stateNode)}catch(c){Ve(n,t,c)}break;case 18:tt!==null&&(Mt?(e=tt,wm(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),As(e)):wm(tt,n.stateNode));break;case 4:a=tt,l=Mt,tt=n.stateNode.containerInfo,Mt=!0,Cn(e,t,n),tt=a,Mt=l;break;case 0:case 11:case 14:case 15:In(2,n,t),ft||In(4,n,t),Cn(e,t,n);break;case 1:ft||(mn(n,t),a=n.stateNode,typeof a.componentWillUnmount=="function"&&Jd(n,t,a)),Cn(e,t,n);break;case 21:Cn(e,t,n);break;case 22:ft=(a=ft)||n.memoizedState!==null,Cn(e,t,n),ft=a;break;default:Cn(e,t,n)}}function Nd(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{As(e)}catch(n){Ve(t,t.return,n)}}}function Bd(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{As(e)}catch(n){Ve(t,t.return,n)}}function Jv(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new zd),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new zd),t;default:throw Error(u(435,e.tag))}}function Al(e,t){var n=Jv(e);t.forEach(function(a){if(!n.has(a)){n.add(a);var l=Bv.bind(null,e,a);a.then(l,l)}})}function Rt(e,t){var n=t.deletions;if(n!==null)for(var a=0;a<n.length;a++){var l=n[a],c=e,g=t,q=g;e:for(;q!==null;){switch(q.tag){case 27:if(na(q.type)){tt=q.stateNode,Mt=!1;break e}break;case 5:tt=q.stateNode,Mt=!1;break e;case 3:case 4:tt=q.stateNode.containerInfo,Mt=!0;break e}q=q.return}if(tt===null)throw Error(u(160));kd(c,g,l),tt=null,Mt=!1,c=l.alternate,c!==null&&(c.return=null),l.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Ud(t,e),t=t.sibling}var ln=null;function Ud(e,t){var n=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Rt(t,e),Ot(e),a&4&&(In(3,e,e.return),ei(3,e),In(5,e,e.return));break;case 1:Rt(t,e),Ot(e),a&512&&(ft||n===null||mn(n,n.return)),a&64&&qn&&(e=e.updateQueue,e!==null&&(a=e.callbacks,a!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?a:n.concat(a))));break;case 26:var l=ln;if(Rt(t,e),Ot(e),a&512&&(ft||n===null||mn(n,n.return)),a&4){var c=n!==null?n.memoizedState:null;if(a=e.memoizedState,n===null)if(a===null)if(e.stateNode===null){e:{a=e.type,n=e.memoizedProps,l=l.ownerDocument||l;t:switch(a){case"title":c=l.getElementsByTagName("title")[0],(!c||c[Cs]||c[gt]||c.namespaceURI==="http://www.w3.org/2000/svg"||c.hasAttribute("itemprop"))&&(c=l.createElement(a),l.head.insertBefore(c,l.querySelector("head > title"))),yt(c,a,n),c[gt]=e,pt(c),a=c;break e;case"link":var g=Um("link","href",l).get(a+(n.href||""));if(g){for(var q=0;q<g.length;q++)if(c=g[q],c.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&c.getAttribute("rel")===(n.rel==null?null:n.rel)&&c.getAttribute("title")===(n.title==null?null:n.title)&&c.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){g.splice(q,1);break t}}c=l.createElement(a),yt(c,a,n),l.head.appendChild(c);break;case"meta":if(g=Um("meta","content",l).get(a+(n.content||""))){for(q=0;q<g.length;q++)if(c=g[q],c.getAttribute("content")===(n.content==null?null:""+n.content)&&c.getAttribute("name")===(n.name==null?null:n.name)&&c.getAttribute("property")===(n.property==null?null:n.property)&&c.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&c.getAttribute("charset")===(n.charSet==null?null:n.charSet)){g.splice(q,1);break t}}c=l.createElement(a),yt(c,a,n),l.head.appendChild(c);break;default:throw Error(u(468,a))}c[gt]=e,pt(c),a=c}e.stateNode=a}else Hm(l,e.type,e.stateNode);else e.stateNode=Bm(l,a,e.memoizedProps);else c!==a?(c===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):c.count--,a===null?Hm(l,e.type,e.stateNode):Bm(l,a,e.memoizedProps)):a===null&&e.stateNode!==null&&Nu(e,e.memoizedProps,n.memoizedProps)}break;case 27:Rt(t,e),Ot(e),a&512&&(ft||n===null||mn(n,n.return)),n!==null&&a&4&&Nu(e,e.memoizedProps,n.memoizedProps);break;case 5:if(Rt(t,e),Ot(e),a&512&&(ft||n===null||mn(n,n.return)),e.flags&32){l=e.stateNode;try{Ha(l,"")}catch(_e){Ve(e,e.return,_e)}}a&4&&e.stateNode!=null&&(l=e.memoizedProps,Nu(e,l,n!==null?n.memoizedProps:l)),a&1024&&(Hu=!0);break;case 6:if(Rt(t,e),Ot(e),a&4){if(e.stateNode===null)throw Error(u(162));a=e.memoizedProps,n=e.stateNode;try{n.nodeValue=a}catch(_e){Ve(e,e.return,_e)}}break;case 3:if(zl=null,l=ln,ln=Rl(t.containerInfo),Rt(t,e),ln=l,Ot(e),a&4&&n!==null&&n.memoizedState.isDehydrated)try{As(t.containerInfo)}catch(_e){Ve(e,e.return,_e)}Hu&&(Hu=!1,Hd(e));break;case 4:a=ln,ln=Rl(e.stateNode.containerInfo),Rt(t,e),Ot(e),ln=a;break;case 12:Rt(t,e),Ot(e);break;case 31:Rt(t,e),Ot(e),a&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Al(e,a)));break;case 13:Rt(t,e),Ot(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(yl=ve()),a&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Al(e,a)));break;case 22:l=e.memoizedState!==null;var k=n!==null&&n.memoizedState!==null,P=qn,ie=ft;if(qn=P||l,ft=ie||k,Rt(t,e),ft=ie,qn=P,Ot(e),a&8192)e:for(t=e.stateNode,t._visibility=l?t._visibility&-2:t._visibility|1,l&&(n===null||k||qn||ft||Ca(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){k=n=t;try{if(c=k.stateNode,l)g=c.style,typeof g.setProperty=="function"?g.setProperty("display","none","important"):g.display="none";else{q=k.stateNode;var fe=k.memoizedProps.style,X=fe!=null&&fe.hasOwnProperty("display")?fe.display:null;q.style.display=X==null||typeof X=="boolean"?"":(""+X).trim()}}catch(_e){Ve(k,k.return,_e)}}}else if(t.tag===6){if(n===null){k=t;try{k.stateNode.nodeValue=l?"":k.memoizedProps}catch(_e){Ve(k,k.return,_e)}}}else if(t.tag===18){if(n===null){k=t;try{var W=k.stateNode;l?Jm(W,!0):Jm(k.stateNode,!1)}catch(_e){Ve(k,k.return,_e)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}a&4&&(a=e.updateQueue,a!==null&&(n=a.retryQueue,n!==null&&(a.retryQueue=null,Al(e,n))));break;case 19:Rt(t,e),Ot(e),a&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Al(e,a)));break;case 30:break;case 21:break;default:Rt(t,e),Ot(e)}}function Ot(e){var t=e.flags;if(t&2){try{for(var n,a=e.return;a!==null;){if(Rd(a)){n=a;break}a=a.return}if(n==null)throw Error(u(160));switch(n.tag){case 27:var l=n.stateNode,c=Bu(e);vl(e,c,l);break;case 5:var g=n.stateNode;n.flags&32&&(Ha(g,""),n.flags&=-33);var q=Bu(e);vl(e,q,g);break;case 3:case 4:var k=n.stateNode.containerInfo,P=Bu(e);Uu(e,P,k);break;default:throw Error(u(161))}}catch(ie){Ve(e,e.return,ie)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Hd(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Hd(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function wn(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Dd(e,t.alternate,t),t=t.sibling}function Ca(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:In(4,t,t.return),Ca(t);break;case 1:mn(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount=="function"&&Jd(t,t.return,n),Ca(t);break;case 27:ci(t.stateNode);case 26:case 5:mn(t,t.return),Ca(t);break;case 22:t.memoizedState===null&&Ca(t);break;case 30:Ca(t);break;default:Ca(t)}e=e.sibling}}function Jn(e,t,n){for(n=n&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var a=t.alternate,l=e,c=t,g=c.flags;switch(c.tag){case 0:case 11:case 15:Jn(l,c,n),ei(4,c);break;case 1:if(Jn(l,c,n),a=c,l=a.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(P){Ve(a,a.return,P)}if(a=c,l=a.updateQueue,l!==null){var q=a.stateNode;try{var k=l.shared.hiddenCallbacks;if(k!==null)for(l.shared.hiddenCallbacks=null,l=0;l<k.length;l++)Af(k[l],q)}catch(P){Ve(a,a.return,P)}}n&&g&64&&wd(c),ti(c,c.return);break;case 27:Od(c);case 26:case 5:Jn(l,c,n),n&&a===null&&g&4&&Md(c),ti(c,c.return);break;case 12:Jn(l,c,n);break;case 31:Jn(l,c,n),n&&g&4&&Nd(l,c);break;case 13:Jn(l,c,n),n&&g&4&&Bd(l,c);break;case 22:c.memoizedState===null&&Jn(l,c,n),ti(c,c.return);break;case 30:break;default:Jn(l,c,n)}t=t.sibling}}function Gu(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Hs(n))}function Fu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Hs(e))}function rn(e,t,n,a){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Gd(e,t,n,a),t=t.sibling}function Gd(e,t,n,a){var l=t.flags;switch(t.tag){case 0:case 11:case 15:rn(e,t,n,a),l&2048&&ei(9,t);break;case 1:rn(e,t,n,a);break;case 3:rn(e,t,n,a),l&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Hs(e)));break;case 12:if(l&2048){rn(e,t,n,a),e=t.stateNode;try{var c=t.memoizedProps,g=c.id,q=c.onPostCommit;typeof q=="function"&&q(g,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(k){Ve(t,t.return,k)}}else rn(e,t,n,a);break;case 31:rn(e,t,n,a);break;case 13:rn(e,t,n,a);break;case 23:break;case 22:c=t.stateNode,g=t.alternate,t.memoizedState!==null?c._visibility&2?rn(e,t,n,a):ni(e,t):c._visibility&2?rn(e,t,n,a):(c._visibility|=2,rs(e,t,n,a,(t.subtreeFlags&10256)!==0||!1)),l&2048&&Gu(g,t);break;case 24:rn(e,t,n,a),l&2048&&Fu(t.alternate,t);break;default:rn(e,t,n,a)}}function rs(e,t,n,a,l){for(l=l&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var c=e,g=t,q=n,k=a,P=g.flags;switch(g.tag){case 0:case 11:case 15:rs(c,g,q,k,l),ei(8,g);break;case 23:break;case 22:var ie=g.stateNode;g.memoizedState!==null?ie._visibility&2?rs(c,g,q,k,l):ni(c,g):(ie._visibility|=2,rs(c,g,q,k,l)),l&&P&2048&&Gu(g.alternate,g);break;case 24:rs(c,g,q,k,l),l&&P&2048&&Fu(g.alternate,g);break;default:rs(c,g,q,k,l)}t=t.sibling}}function ni(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,a=t,l=a.flags;switch(a.tag){case 22:ni(n,a),l&2048&&Gu(a.alternate,a);break;case 24:ni(n,a),l&2048&&Fu(a.alternate,a);break;default:ni(n,a)}t=t.sibling}}var ai=8192;function us(e,t,n){if(e.subtreeFlags&ai)for(e=e.child;e!==null;)Fd(e,t,n),e=e.sibling}function Fd(e,t,n){switch(e.tag){case 26:us(e,t,n),e.flags&ai&&e.memoizedState!==null&&gA(n,ln,e.memoizedState,e.memoizedProps);break;case 5:us(e,t,n);break;case 3:case 4:var a=ln;ln=Rl(e.stateNode.containerInfo),us(e,t,n),ln=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=ai,ai=16777216,us(e,t,n),ai=a):us(e,t,n));break;default:us(e,t,n)}}function Vd(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function si(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];ht=a,Qd(a,e)}Vd(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Yd(e),e=e.sibling}function Yd(e){switch(e.tag){case 0:case 11:case 15:si(e),e.flags&2048&&In(9,e,e.return);break;case 3:si(e);break;case 12:si(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,bl(e)):si(e);break;default:si(e)}}function bl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];ht=a,Qd(a,e)}Vd(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:In(8,t,t.return),bl(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,bl(t));break;default:bl(t)}e=e.sibling}}function Qd(e,t){for(;ht!==null;){var n=ht;switch(n.tag){case 0:case 11:case 15:In(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Hs(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,ht=a;else e:for(n=e;ht!==null;){a=ht;var l=a.sibling,c=a.return;if(Ld(a),a===n){ht=null;break e}if(l!==null){l.return=c,ht=l;break e}ht=c}}}var Mv={getCacheForType:function(e){var t=At(ut),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return At(ut).controller.signal}},Rv=typeof WeakMap=="function"?WeakMap:Map,He=0,Ke=null,ze=null,Le=0,Fe=0,Ut=null,Kn=!1,os=!1,Vu=!1,Mn=0,it=0,Xn=0,wa=0,Yu=0,Ht=0,cs=0,ii=null,zt=null,Qu=!1,yl=0,Pd=0,_l=1/0,jl=null,$n=null,dt=0,Wn=null,fs=null,Rn=0,Pu=0,Zu=null,Zd=null,li=0,Iu=null;function Gt(){return(He&2)!==0&&Le!==0?Le&-Le:F.T!==null?to():oc()}function Id(){if(Ht===0)if((Le&536870912)===0||Ne){var e=da;da<<=1,(da&3932160)===0&&(da=262144),Ht=e}else Ht=536870912;return e=Nt.current,e!==null&&(e.flags|=32),Ht}function Dt(e,t,n){(e===Ke&&(Fe===2||Fe===9)||e.cancelPendingCommit!==null)&&(ds(e,0),ea(e,Le,Ht,!1)),qs(e,n),((He&2)===0||e!==Ke)&&(e===Ke&&((He&2)===0&&(wa|=n),it===4&&ea(e,Le,Ht,!1)),pn(e))}function Kd(e,t,n){if((He&6)!==0)throw Error(u(327));var a=!n&&(t&127)===0&&(t&e.expiredLanes)===0||Ts(e,t),l=a?Dv(e,t):Xu(e,t,!0),c=a;do{if(l===0){os&&!a&&ea(e,t,0,!1);break}else{if(n=e.current.alternate,c&&!Ov(n)){l=Xu(e,t,!1),c=!1;continue}if(l===2){if(c=t,e.errorRecoveryDisabledLanes&c)var g=0;else g=e.pendingLanes&-536870913,g=g!==0?g:g&536870912?536870912:0;if(g!==0){t=g;e:{var q=e;l=ii;var k=q.current.memoizedState.isDehydrated;if(k&&(ds(q,g).flags|=256),g=Xu(q,g,!1),g!==2){if(Vu&&!k){q.errorRecoveryDisabledLanes|=c,wa|=c,l=4;break e}c=zt,zt=l,c!==null&&(zt===null?zt=c:zt.push.apply(zt,c))}l=g}if(c=!1,l!==2)continue}}if(l===1){ds(e,0),ea(e,t,0,!0);break}e:{switch(a=e,c=l,c){case 0:case 1:throw Error(u(345));case 4:if((t&4194048)!==t)break;case 6:ea(a,t,Ht,!Kn);break e;case 2:zt=null;break;case 3:case 5:break;default:throw Error(u(329))}if((t&62914560)===t&&(l=yl+300-ve(),10<l)){if(ea(a,t,Ht,!Kn),Ri(a,0,!0)!==0)break e;Rn=t,a.timeoutHandle=qm(Xd.bind(null,a,n,zt,jl,Qu,t,Ht,wa,cs,Kn,c,"Throttled",-0,0),l);break e}Xd(a,n,zt,jl,Qu,t,Ht,wa,cs,Kn,c,null,-0,0)}}break}while(!0);pn(e)}function Xd(e,t,n,a,l,c,g,q,k,P,ie,fe,X,W){if(e.timeoutHandle=-1,fe=t.subtreeFlags,fe&8192||(fe&16785408)===16785408){fe={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:vn},Fd(t,c,fe);var _e=(c&62914560)===c?yl-ve():(c&4194048)===c?Pd-ve():0;if(_e=vA(fe,_e),_e!==null){Rn=c,e.cancelPendingCommit=_e(im.bind(null,e,t,c,n,a,l,g,q,k,ie,fe,null,X,W)),ea(e,c,g,!P);return}}im(e,t,c,n,a,l,g,q,k)}function Ov(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var l=n[a],c=l.getSnapshot;l=l.value;try{if(!Lt(c(),l))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function ea(e,t,n,a){t&=~Yu,t&=~wa,e.suspendedLanes|=t,e.pingedLanes&=~t,a&&(e.warmLanes|=t),a=e.expirationTimes;for(var l=t;0<l;){var c=31-at(l),g=1<<c;a[c]=-1,l&=~g}n!==0&&lc(e,n,t)}function Sl(){return(He&6)===0?(ri(0),!1):!0}function Ku(){if(ze!==null){if(Fe===0)var e=ze.return;else e=ze,_n=ya=null,du(e),ns=null,Fs=0,e=ze;for(;e!==null;)Cd(e.alternate,e),e=e.return;ze=null}}function ds(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,Wv(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Rn=0,Ku(),Ke=e,ze=n=bn(e.current,null),Le=t,Fe=0,Ut=null,Kn=!1,os=Ts(e,t),Vu=!1,cs=Ht=Yu=wa=Xn=it=0,zt=ii=null,Qu=!1,(t&8)!==0&&(t|=t&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=t;0<a;){var l=31-at(a),c=1<<l;t|=e[l],a&=~c}return Mn=t,Vi(),n}function $d(e,t){Me=null,F.H=Xs,t===ts||t===$i?(t=pf(),Fe=3):t===eu?(t=pf(),Fe=4):Fe=t===Cu?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Ut=t,ze===null&&(it=1,dl(e,It(t,e.current)))}function Wd(){var e=Nt.current;return e===null?!0:(Le&4194048)===Le?Wt===null:(Le&62914560)===Le||(Le&536870912)!==0?e===Wt:!1}function em(){var e=F.H;return F.H=Xs,e===null?Xs:e}function tm(){var e=F.A;return F.A=Mv,e}function xl(){it=4,Kn||(Le&4194048)!==Le&&Nt.current!==null||(os=!0),(Xn&134217727)===0&&(wa&134217727)===0||Ke===null||ea(Ke,Le,Ht,!1)}function Xu(e,t,n){var a=He;He|=2;var l=em(),c=tm();(Ke!==e||Le!==t)&&(jl=null,ds(e,t)),t=!1;var g=it;e:do try{if(Fe!==0&&ze!==null){var q=ze,k=Ut;switch(Fe){case 8:Ku(),g=6;break e;case 3:case 2:case 9:case 6:Nt.current===null&&(t=!0);var P=Fe;if(Fe=0,Ut=null,ms(e,q,k,P),n&&os){g=0;break e}break;default:P=Fe,Fe=0,Ut=null,ms(e,q,k,P)}}zv(),g=it;break}catch(ie){$d(e,ie)}while(!0);return t&&e.shellSuspendCounter++,_n=ya=null,He=a,F.H=l,F.A=c,ze===null&&(Ke=null,Le=0,Vi()),g}function zv(){for(;ze!==null;)nm(ze)}function Dv(e,t){var n=He;He|=2;var a=em(),l=tm();Ke!==e||Le!==t?(jl=null,_l=ve()+500,ds(e,t)):os=Ts(e,t);e:do try{if(Fe!==0&&ze!==null){t=ze;var c=Ut;t:switch(Fe){case 1:Fe=0,Ut=null,ms(e,t,c,1);break;case 2:case 9:if(df(c)){Fe=0,Ut=null,am(t);break}t=function(){Fe!==2&&Fe!==9||Ke!==e||(Fe=7),pn(e)},c.then(t,t);break e;case 3:Fe=7;break e;case 4:Fe=5;break e;case 7:df(c)?(Fe=0,Ut=null,am(t)):(Fe=0,Ut=null,ms(e,t,c,7));break;case 5:var g=null;switch(ze.tag){case 26:g=ze.memoizedState;case 5:case 27:var q=ze;if(g?Gm(g):q.stateNode.complete){Fe=0,Ut=null;var k=q.sibling;if(k!==null)ze=k;else{var P=q.return;P!==null?(ze=P,El(P)):ze=null}break t}}Fe=0,Ut=null,ms(e,t,c,5);break;case 6:Fe=0,Ut=null,ms(e,t,c,6);break;case 8:Ku(),it=6;break e;default:throw Error(u(462))}}Lv();break}catch(ie){$d(e,ie)}while(!0);return _n=ya=null,F.H=a,F.A=l,He=n,ze!==null?0:(Ke=null,Le=0,Vi(),it)}function Lv(){for(;ze!==null&&!K();)nm(ze)}function nm(e){var t=Td(e.alternate,e,Mn);e.memoizedProps=e.pendingProps,t===null?El(e):ze=t}function am(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=yd(n,t,t.pendingProps,t.type,void 0,Le);break;case 11:t=yd(n,t,t.pendingProps,t.type.render,t.ref,Le);break;case 5:du(t);default:Cd(n,t),t=ze=ef(t,Mn),t=Td(n,t,Mn)}e.memoizedProps=e.pendingProps,t===null?El(e):ze=t}function ms(e,t,n,a){_n=ya=null,du(t),ns=null,Fs=0;var l=t.return;try{if(xv(e,l,t,n,Le)){it=1,dl(e,It(n,e.current)),ze=null;return}}catch(c){if(l!==null)throw ze=l,c;it=1,dl(e,It(n,e.current)),ze=null;return}t.flags&32768?(Ne||a===1?e=!0:os||(Le&536870912)!==0?e=!1:(Kn=e=!0,(a===2||a===9||a===3||a===6)&&(a=Nt.current,a!==null&&a.tag===13&&(a.flags|=16384))),sm(t,e)):El(t)}function El(e){var t=e;do{if((t.flags&32768)!==0){sm(t,Kn);return}e=t.return;var n=qv(t.alternate,t,Mn);if(n!==null){ze=n;return}if(t=t.sibling,t!==null){ze=t;return}ze=t=e}while(t!==null);it===0&&(it=5)}function sm(e,t){do{var n=Cv(e.alternate,e);if(n!==null){n.flags&=32767,ze=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){ze=e;return}ze=e=n}while(e!==null);it=6,ze=null}function im(e,t,n,a,l,c,g,q,k){e.cancelPendingCommit=null;do Tl();while(dt!==0);if((He&6)!==0)throw Error(u(327));if(t!==null){if(t===e.current)throw Error(u(177));if(c=t.lanes|t.childLanes,c|=Br,hg(e,n,c,g,q,k),e===Ke&&(ze=Ke=null,Le=0),fs=t,Wn=e,Rn=n,Pu=c,Zu=l,Zd=a,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,Uv(Oe,function(){return cm(),null})):(e.callbackNode=null,e.callbackPriority=0),a=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||a){a=F.T,F.T=null,l=G.p,G.p=2,g=He,He|=4;try{wv(e,t,n)}finally{He=g,G.p=l,F.T=a}}dt=1,lm(),rm(),um()}}function lm(){if(dt===1){dt=0;var e=Wn,t=fs,n=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||n){n=F.T,F.T=null;var a=G.p;G.p=2;var l=He;He|=4;try{Ud(t,e);var c=oo,g=Yc(e.containerInfo),q=c.focusedElem,k=c.selectionRange;if(g!==q&&q&&q.ownerDocument&&Vc(q.ownerDocument.documentElement,q)){if(k!==null&&zr(q)){var P=k.start,ie=k.end;if(ie===void 0&&(ie=P),"selectionStart"in q)q.selectionStart=P,q.selectionEnd=Math.min(ie,q.value.length);else{var fe=q.ownerDocument||document,X=fe&&fe.defaultView||window;if(X.getSelection){var W=X.getSelection(),_e=q.textContent.length,we=Math.min(k.start,_e),Pe=k.end===void 0?we:Math.min(k.end,_e);!W.extend&&we>Pe&&(g=Pe,Pe=we,we=g);var H=Fc(q,we),N=Fc(q,Pe);if(H&&N&&(W.rangeCount!==1||W.anchorNode!==H.node||W.anchorOffset!==H.offset||W.focusNode!==N.node||W.focusOffset!==N.offset)){var Q=fe.createRange();Q.setStart(H.node,H.offset),W.removeAllRanges(),we>Pe?(W.addRange(Q),W.extend(N.node,N.offset)):(Q.setEnd(N.node,N.offset),W.addRange(Q))}}}}for(fe=[],W=q;W=W.parentNode;)W.nodeType===1&&fe.push({element:W,left:W.scrollLeft,top:W.scrollTop});for(typeof q.focus=="function"&&q.focus(),q=0;q<fe.length;q++){var ue=fe[q];ue.element.scrollLeft=ue.left,ue.element.scrollTop=ue.top}}Nl=!!uo,oo=uo=null}finally{He=l,G.p=a,F.T=n}}e.current=t,dt=2}}function rm(){if(dt===2){dt=0;var e=Wn,t=fs,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=F.T,F.T=null;var a=G.p;G.p=2;var l=He;He|=4;try{Dd(e,t.alternate,t)}finally{He=l,G.p=a,F.T=n}}dt=3}}function um(){if(dt===4||dt===3){dt=0,he();var e=Wn,t=fs,n=Rn,a=Zd;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?dt=5:(dt=0,fs=Wn=null,om(e,e.pendingLanes));var l=e.pendingLanes;if(l===0&&($n=null),hr(n),t=t.stateNode,mt&&typeof mt.onCommitFiberRoot=="function")try{mt.onCommitFiberRoot(Ie,t,void 0,(t.current.flags&128)===128)}catch{}if(a!==null){t=F.T,l=G.p,G.p=2,F.T=null;try{for(var c=e.onRecoverableError,g=0;g<a.length;g++){var q=a[g];c(q.value,{componentStack:q.stack})}}finally{F.T=t,G.p=l}}(Rn&3)!==0&&Tl(),pn(e),l=e.pendingLanes,(n&261930)!==0&&(l&42)!==0?e===Iu?li++:(li=0,Iu=e):li=0,ri(0)}}function om(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Hs(t)))}function Tl(){return lm(),rm(),um(),cm()}function cm(){if(dt!==5)return!1;var e=Wn,t=Pu;Pu=0;var n=hr(Rn),a=F.T,l=G.p;try{G.p=32>n?32:n,F.T=null,n=Zu,Zu=null;var c=Wn,g=Rn;if(dt=0,fs=Wn=null,Rn=0,(He&6)!==0)throw Error(u(331));var q=He;if(He|=4,Yd(c.current),Gd(c,c.current,g,n),He=q,ri(0,!1),mt&&typeof mt.onPostCommitFiberRoot=="function")try{mt.onPostCommitFiberRoot(Ie,c)}catch{}return!0}finally{G.p=l,F.T=a,om(e,t)}}function fm(e,t,n){t=It(n,t),t=qu(e.stateNode,t,2),e=Qn(e,t,2),e!==null&&(qs(e,2),pn(e))}function Ve(e,t,n){if(e.tag===3)fm(e,e,n);else for(;t!==null;){if(t.tag===3){fm(t,e,n);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&($n===null||!$n.has(a))){e=It(n,e),n=dd(2),a=Qn(t,n,2),a!==null&&(md(n,a,t,e),qs(a,2),pn(a));break}}t=t.return}}function $u(e,t,n){var a=e.pingCache;if(a===null){a=e.pingCache=new Rv;var l=new Set;a.set(t,l)}else l=a.get(t),l===void 0&&(l=new Set,a.set(t,l));l.has(n)||(Vu=!0,l.add(n),e=kv.bind(null,e,t,n),t.then(e,e))}function kv(e,t,n){var a=e.pingCache;a!==null&&a.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Ke===e&&(Le&n)===n&&(it===4||it===3&&(Le&62914560)===Le&&300>ve()-yl?(He&2)===0&&ds(e,0):Yu|=n,cs===Le&&(cs=0)),pn(e)}function dm(e,t){t===0&&(t=ic()),e=va(e,t),e!==null&&(qs(e,t),pn(e))}function Nv(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),dm(e,n)}function Bv(e,t){var n=0;switch(e.tag){case 31:case 13:var a=e.stateNode,l=e.memoizedState;l!==null&&(n=l.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(u(314))}a!==null&&a.delete(t),dm(e,n)}function Uv(e,t){return de(e,t)}var ql=null,ps=null,Wu=!1,Cl=!1,eo=!1,ta=0;function pn(e){e!==ps&&e.next===null&&(ps===null?ql=ps=e:ps=ps.next=e),Cl=!0,Wu||(Wu=!0,Gv())}function ri(e,t){if(!eo&&Cl){eo=!0;do for(var n=!1,a=ql;a!==null;){if(e!==0){var l=a.pendingLanes;if(l===0)var c=0;else{var g=a.suspendedLanes,q=a.pingedLanes;c=(1<<31-at(42|e)+1)-1,c&=l&~(g&~q),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(n=!0,gm(a,c))}else c=Le,c=Ri(a,a===Ke?c:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(c&3)===0||Ts(a,c)||(n=!0,gm(a,c));a=a.next}while(n);eo=!1}}function Hv(){mm()}function mm(){Cl=Wu=!1;var e=0;ta!==0&&$v()&&(e=ta);for(var t=ve(),n=null,a=ql;a!==null;){var l=a.next,c=pm(a,t);c===0?(a.next=null,n===null?ql=l:n.next=l,l===null&&(ps=n)):(n=a,(e!==0||(c&3)!==0)&&(Cl=!0)),a=l}dt!==0&&dt!==5||ri(e),ta!==0&&(ta=0)}function pm(e,t){for(var n=e.suspendedLanes,a=e.pingedLanes,l=e.expirationTimes,c=e.pendingLanes&-62914561;0<c;){var g=31-at(c),q=1<<g,k=l[g];k===-1?((q&n)===0||(q&a)!==0)&&(l[g]=pg(q,t)):k<=t&&(e.expiredLanes|=q),c&=~q}if(t=Ke,n=Le,n=Ri(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,n===0||e===t&&(Fe===2||Fe===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&pe(a),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||Ts(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(a!==null&&pe(a),hr(n)){case 2:case 8:n=Ge;break;case 32:n=Oe;break;case 268435456:n=kn;break;default:n=Oe}return a=hm.bind(null,e),n=de(n,a),e.callbackPriority=t,e.callbackNode=n,t}return a!==null&&a!==null&&pe(a),e.callbackPriority=2,e.callbackNode=null,2}function hm(e,t){if(dt!==0&&dt!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Tl()&&e.callbackNode!==n)return null;var a=Le;return a=Ri(e,e===Ke?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(Kd(e,a,t),pm(e,ve()),e.callbackNode!=null&&e.callbackNode===n?hm.bind(null,e):null)}function gm(e,t){if(Tl())return null;Kd(e,t,!0)}function Gv(){eA(function(){(He&6)!==0?de(Te,Hv):mm()})}function to(){if(ta===0){var e=Wa;e===0&&(e=za,za<<=1,(za&261888)===0&&(za=256)),ta=e}return ta}function vm(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Li(""+e)}function Am(e,t){var n=t.ownerDocument.createElement("input");return n.name=t.name,n.value=t.value,e.id&&n.setAttribute("form",e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function Fv(e,t,n,a,l){if(t==="submit"&&n&&n.stateNode===l){var c=vm((l[wt]||null).action),g=a.submitter;g&&(t=(t=g[wt]||null)?vm(t.formAction):g.getAttribute("formAction"),t!==null&&(c=t,g=null));var q=new Ui("action","action",null,a,l);e.push({event:q,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(ta!==0){var k=g?Am(l,g):new FormData(l);_u(n,{pending:!0,data:k,method:l.method,action:c},null,k)}}else typeof c=="function"&&(q.preventDefault(),k=g?Am(l,g):new FormData(l),_u(n,{pending:!0,data:k,method:l.method,action:c},c,k))},currentTarget:l}]})}}for(var no=0;no<Nr.length;no++){var ao=Nr[no],Vv=ao.toLowerCase(),Yv=ao[0].toUpperCase()+ao.slice(1);sn(Vv,"on"+Yv)}sn(Zc,"onAnimationEnd"),sn(Ic,"onAnimationIteration"),sn(Kc,"onAnimationStart"),sn("dblclick","onDoubleClick"),sn("focusin","onFocus"),sn("focusout","onBlur"),sn(rv,"onTransitionRun"),sn(uv,"onTransitionStart"),sn(ov,"onTransitionCancel"),sn(Xc,"onTransitionEnd"),Ba("onMouseEnter",["mouseout","mouseover"]),Ba("onMouseLeave",["mouseout","mouseover"]),Ba("onPointerEnter",["pointerout","pointerover"]),Ba("onPointerLeave",["pointerout","pointerover"]),ma("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ma("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ma("onBeforeInput",["compositionend","keypress","textInput","paste"]),ma("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ma("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ma("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ui="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Qv=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ui));function bm(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var a=e[n],l=a.event;a=a.listeners;e:{var c=void 0;if(t)for(var g=a.length-1;0<=g;g--){var q=a[g],k=q.instance,P=q.currentTarget;if(q=q.listener,k!==c&&l.isPropagationStopped())break e;c=q,l.currentTarget=P;try{c(l)}catch(ie){Fi(ie)}l.currentTarget=null,c=k}else for(g=0;g<a.length;g++){if(q=a[g],k=q.instance,P=q.currentTarget,q=q.listener,k!==c&&l.isPropagationStopped())break e;c=q,l.currentTarget=P;try{c(l)}catch(ie){Fi(ie)}l.currentTarget=null,c=k}}}}function De(e,t){var n=t[gr];n===void 0&&(n=t[gr]=new Set);var a=e+"__bubble";n.has(a)||(ym(t,e,2,!1),n.add(a))}function so(e,t,n){var a=0;t&&(a|=4),ym(n,e,a,t)}var wl="_reactListening"+Math.random().toString(36).slice(2);function io(e){if(!e[wl]){e[wl]=!0,dc.forEach(function(n){n!=="selectionchange"&&(Qv.has(n)||so(n,!1,e),so(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[wl]||(t[wl]=!0,so("selectionchange",!1,t))}}function ym(e,t,n,a){switch(Im(t)){case 2:var l=yA;break;case 8:l=_A;break;default:l=_o}n=l.bind(null,t,n,e),l=void 0,!Er||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),a?l!==void 0?e.addEventListener(t,n,{capture:!0,passive:l}):e.addEventListener(t,n,!0):l!==void 0?e.addEventListener(t,n,{passive:l}):e.addEventListener(t,n,!1)}function lo(e,t,n,a,l){var c=a;if((t&1)===0&&(t&2)===0&&a!==null)e:for(;;){if(a===null)return;var g=a.tag;if(g===3||g===4){var q=a.stateNode.containerInfo;if(q===l)break;if(g===4)for(g=a.return;g!==null;){var k=g.tag;if((k===3||k===4)&&g.stateNode.containerInfo===l)return;g=g.return}for(;q!==null;){if(g=La(q),g===null)return;if(k=g.tag,k===5||k===6||k===26||k===27){a=c=g;continue e}q=q.parentNode}}a=a.return}xc(function(){var P=c,ie=Sr(n),fe=[];e:{var X=$c.get(e);if(X!==void 0){var W=Ui,_e=e;switch(e){case"keypress":if(Ni(n)===0)break e;case"keydown":case"keyup":W=Bg;break;case"focusin":_e="focus",W=wr;break;case"focusout":_e="blur",W=wr;break;case"beforeblur":case"afterblur":W=wr;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":W=qc;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":W=qg;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":W=Gg;break;case Zc:case Ic:case Kc:W=Jg;break;case Xc:W=Vg;break;case"scroll":case"scrollend":W=Eg;break;case"wheel":W=Qg;break;case"copy":case"cut":case"paste":W=Rg;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":W=wc;break;case"toggle":case"beforetoggle":W=Zg}var we=(t&4)!==0,Pe=!we&&(e==="scroll"||e==="scrollend"),H=we?X!==null?X+"Capture":null:X;we=[];for(var N=P,Q;N!==null;){var ue=N;if(Q=ue.stateNode,ue=ue.tag,ue!==5&&ue!==26&&ue!==27||Q===null||H===null||(ue=Js(N,H),ue!=null&&we.push(oi(N,ue,Q))),Pe)break;N=N.return}0<we.length&&(X=new W(X,_e,null,n,ie),fe.push({event:X,listeners:we}))}}if((t&7)===0){e:{if(X=e==="mouseover"||e==="pointerover",W=e==="mouseout"||e==="pointerout",X&&n!==jr&&(_e=n.relatedTarget||n.fromElement)&&(La(_e)||_e[Da]))break e;if((W||X)&&(X=ie.window===ie?ie:(X=ie.ownerDocument)?X.defaultView||X.parentWindow:window,W?(_e=n.relatedTarget||n.toElement,W=P,_e=_e?La(_e):null,_e!==null&&(Pe=f(_e),we=_e.tag,_e!==Pe||we!==5&&we!==27&&we!==6)&&(_e=null)):(W=null,_e=P),W!==_e)){if(we=qc,ue="onMouseLeave",H="onMouseEnter",N="mouse",(e==="pointerout"||e==="pointerover")&&(we=wc,ue="onPointerLeave",H="onPointerEnter",N="pointer"),Pe=W==null?X:ws(W),Q=_e==null?X:ws(_e),X=new we(ue,N+"leave",W,n,ie),X.target=Pe,X.relatedTarget=Q,ue=null,La(ie)===P&&(we=new we(H,N+"enter",_e,n,ie),we.target=Q,we.relatedTarget=Pe,ue=we),Pe=ue,W&&_e)t:{for(we=Pv,H=W,N=_e,Q=0,ue=H;ue;ue=we(ue))Q++;ue=0;for(var qe=N;qe;qe=we(qe))ue++;for(;0<Q-ue;)H=we(H),Q--;for(;0<ue-Q;)N=we(N),ue--;for(;Q--;){if(H===N||N!==null&&H===N.alternate){we=H;break t}H=we(H),N=we(N)}we=null}else we=null;W!==null&&_m(fe,X,W,we,!1),_e!==null&&Pe!==null&&_m(fe,Pe,_e,we,!0)}}e:{if(X=P?ws(P):window,W=X.nodeName&&X.nodeName.toLowerCase(),W==="select"||W==="input"&&X.type==="file")var Be=kc;else if(Dc(X))if(Nc)Be=sv;else{Be=nv;var je=tv}else W=X.nodeName,!W||W.toLowerCase()!=="input"||X.type!=="checkbox"&&X.type!=="radio"?P&&_r(P.elementType)&&(Be=kc):Be=av;if(Be&&(Be=Be(e,P))){Lc(fe,Be,n,ie);break e}je&&je(e,X,P),e==="focusout"&&P&&X.type==="number"&&P.memoizedProps.value!=null&&yr(X,"number",X.value)}switch(je=P?ws(P):window,e){case"focusin":(Dc(je)||je.contentEditable==="true")&&(Ya=je,Dr=P,Ns=null);break;case"focusout":Ns=Dr=Ya=null;break;case"mousedown":Lr=!0;break;case"contextmenu":case"mouseup":case"dragend":Lr=!1,Qc(fe,n,ie);break;case"selectionchange":if(lv)break;case"keydown":case"keyup":Qc(fe,n,ie)}var Re;if(Mr)e:{switch(e){case"compositionstart":var ke="onCompositionStart";break e;case"compositionend":ke="onCompositionEnd";break e;case"compositionupdate":ke="onCompositionUpdate";break e}ke=void 0}else Va?Oc(e,n)&&(ke="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(ke="onCompositionStart");ke&&(Jc&&n.locale!=="ko"&&(Va||ke!=="onCompositionStart"?ke==="onCompositionEnd"&&Va&&(Re=Ec()):(Bn=ie,Tr="value"in Bn?Bn.value:Bn.textContent,Va=!0)),je=Jl(P,ke),0<je.length&&(ke=new Cc(ke,e,null,n,ie),fe.push({event:ke,listeners:je}),Re?ke.data=Re:(Re=zc(n),Re!==null&&(ke.data=Re)))),(Re=Kg?Xg(e,n):$g(e,n))&&(ke=Jl(P,"onBeforeInput"),0<ke.length&&(je=new Cc("onBeforeInput","beforeinput",null,n,ie),fe.push({event:je,listeners:ke}),je.data=Re)),Fv(fe,e,P,n,ie)}bm(fe,t)})}function oi(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jl(e,t){for(var n=t+"Capture",a=[];e!==null;){var l=e,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=Js(e,n),l!=null&&a.unshift(oi(e,l,c)),l=Js(e,t),l!=null&&a.push(oi(e,l,c))),e.tag===3)return a;e=e.return}return[]}function Pv(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function _m(e,t,n,a,l){for(var c=t._reactName,g=[];n!==null&&n!==a;){var q=n,k=q.alternate,P=q.stateNode;if(q=q.tag,k!==null&&k===a)break;q!==5&&q!==26&&q!==27||P===null||(k=P,l?(P=Js(n,c),P!=null&&g.unshift(oi(n,P,k))):l||(P=Js(n,c),P!=null&&g.push(oi(n,P,k)))),n=n.return}g.length!==0&&e.push({event:t,listeners:g})}var Zv=/\r\n?/g,Iv=/\u0000|\uFFFD/g;function jm(e){return(typeof e=="string"?e:""+e).replace(Zv,`
`).replace(Iv,"")}function Sm(e,t){return t=jm(t),jm(e)===t}function Qe(e,t,n,a,l,c){switch(n){case"children":typeof a=="string"?t==="body"||t==="textarea"&&a===""||Ha(e,a):(typeof a=="number"||typeof a=="bigint")&&t!=="body"&&Ha(e,""+a);break;case"className":zi(e,"class",a);break;case"tabIndex":zi(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":zi(e,n,a);break;case"style":jc(e,a,c);break;case"data":if(t!=="object"){zi(e,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=Li(""+a),e.setAttribute(n,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(n==="formAction"?(t!=="input"&&Qe(e,t,"name",l.name,l,null),Qe(e,t,"formEncType",l.formEncType,l,null),Qe(e,t,"formMethod",l.formMethod,l,null),Qe(e,t,"formTarget",l.formTarget,l,null)):(Qe(e,t,"encType",l.encType,l,null),Qe(e,t,"method",l.method,l,null),Qe(e,t,"target",l.target,l,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=Li(""+a),e.setAttribute(n,a);break;case"onClick":a!=null&&(e.onclick=vn);break;case"onScroll":a!=null&&De("scroll",e);break;case"onScrollEnd":a!=null&&De("scrollend",e);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(u(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(u(60));e.innerHTML=n}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}n=Li(""+a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""+a):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":a===!0?e.setAttribute(n,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(n,a):e.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(n):e.setAttribute(n,a);break;case"popover":De("beforetoggle",e),De("toggle",e),Oi(e,"popover",a);break;case"xlinkActuate":gn(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":gn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":gn(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":gn(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":gn(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":gn(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":gn(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":gn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":gn(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Oi(e,"is",a);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=Sg.get(n)||n,Oi(e,n,a))}}function ro(e,t,n,a,l,c){switch(n){case"style":jc(e,a,c);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(u(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(u(60));e.innerHTML=n}}break;case"children":typeof a=="string"?Ha(e,a):(typeof a=="number"||typeof a=="bigint")&&Ha(e,""+a);break;case"onScroll":a!=null&&De("scroll",e);break;case"onScrollEnd":a!=null&&De("scrollend",e);break;case"onClick":a!=null&&(e.onclick=vn);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!mc.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(l=n.endsWith("Capture"),t=n.slice(2,l?n.length-7:void 0),c=e[wt]||null,c=c!=null?c[n]:null,typeof c=="function"&&e.removeEventListener(t,c,l),typeof a=="function")){typeof c!="function"&&c!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,a,l);break e}n in e?e[n]=a:a===!0?e.setAttribute(n,""):Oi(e,n,a)}}}function yt(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":De("error",e),De("load",e);var a=!1,l=!1,c;for(c in n)if(n.hasOwnProperty(c)){var g=n[c];if(g!=null)switch(c){case"src":a=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(u(137,t));default:Qe(e,t,c,g,n,null)}}l&&Qe(e,t,"srcSet",n.srcSet,n,null),a&&Qe(e,t,"src",n.src,n,null);return;case"input":De("invalid",e);var q=c=g=l=null,k=null,P=null;for(a in n)if(n.hasOwnProperty(a)){var ie=n[a];if(ie!=null)switch(a){case"name":l=ie;break;case"type":g=ie;break;case"checked":k=ie;break;case"defaultChecked":P=ie;break;case"value":c=ie;break;case"defaultValue":q=ie;break;case"children":case"dangerouslySetInnerHTML":if(ie!=null)throw Error(u(137,t));break;default:Qe(e,t,a,ie,n,null)}}Ac(e,c,q,k,P,g,l,!1);return;case"select":De("invalid",e),a=g=c=null;for(l in n)if(n.hasOwnProperty(l)&&(q=n[l],q!=null))switch(l){case"value":c=q;break;case"defaultValue":g=q;break;case"multiple":a=q;default:Qe(e,t,l,q,n,null)}t=c,n=g,e.multiple=!!a,t!=null?Ua(e,!!a,t,!1):n!=null&&Ua(e,!!a,n,!0);return;case"textarea":De("invalid",e),c=l=a=null;for(g in n)if(n.hasOwnProperty(g)&&(q=n[g],q!=null))switch(g){case"value":a=q;break;case"defaultValue":l=q;break;case"children":c=q;break;case"dangerouslySetInnerHTML":if(q!=null)throw Error(u(91));break;default:Qe(e,t,g,q,n,null)}yc(e,a,l,c);return;case"option":for(k in n)if(n.hasOwnProperty(k)&&(a=n[k],a!=null))switch(k){case"selected":e.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:Qe(e,t,k,a,n,null)}return;case"dialog":De("beforetoggle",e),De("toggle",e),De("cancel",e),De("close",e);break;case"iframe":case"object":De("load",e);break;case"video":case"audio":for(a=0;a<ui.length;a++)De(ui[a],e);break;case"image":De("error",e),De("load",e);break;case"details":De("toggle",e);break;case"embed":case"source":case"link":De("error",e),De("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(P in n)if(n.hasOwnProperty(P)&&(a=n[P],a!=null))switch(P){case"children":case"dangerouslySetInnerHTML":throw Error(u(137,t));default:Qe(e,t,P,a,n,null)}return;default:if(_r(t)){for(ie in n)n.hasOwnProperty(ie)&&(a=n[ie],a!==void 0&&ro(e,t,ie,a,n,void 0));return}}for(q in n)n.hasOwnProperty(q)&&(a=n[q],a!=null&&Qe(e,t,q,a,n,null))}function Kv(e,t,n,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,g=null,q=null,k=null,P=null,ie=null;for(W in n){var fe=n[W];if(n.hasOwnProperty(W)&&fe!=null)switch(W){case"checked":break;case"value":break;case"defaultValue":k=fe;default:a.hasOwnProperty(W)||Qe(e,t,W,null,a,fe)}}for(var X in a){var W=a[X];if(fe=n[X],a.hasOwnProperty(X)&&(W!=null||fe!=null))switch(X){case"type":c=W;break;case"name":l=W;break;case"checked":P=W;break;case"defaultChecked":ie=W;break;case"value":g=W;break;case"defaultValue":q=W;break;case"children":case"dangerouslySetInnerHTML":if(W!=null)throw Error(u(137,t));break;default:W!==fe&&Qe(e,t,X,W,a,fe)}}br(e,g,q,k,P,ie,c,l);return;case"select":W=g=q=X=null;for(c in n)if(k=n[c],n.hasOwnProperty(c)&&k!=null)switch(c){case"value":break;case"multiple":W=k;default:a.hasOwnProperty(c)||Qe(e,t,c,null,a,k)}for(l in a)if(c=a[l],k=n[l],a.hasOwnProperty(l)&&(c!=null||k!=null))switch(l){case"value":X=c;break;case"defaultValue":q=c;break;case"multiple":g=c;default:c!==k&&Qe(e,t,l,c,a,k)}t=q,n=g,a=W,X!=null?Ua(e,!!n,X,!1):!!a!=!!n&&(t!=null?Ua(e,!!n,t,!0):Ua(e,!!n,n?[]:"",!1));return;case"textarea":W=X=null;for(q in n)if(l=n[q],n.hasOwnProperty(q)&&l!=null&&!a.hasOwnProperty(q))switch(q){case"value":break;case"children":break;default:Qe(e,t,q,null,a,l)}for(g in a)if(l=a[g],c=n[g],a.hasOwnProperty(g)&&(l!=null||c!=null))switch(g){case"value":X=l;break;case"defaultValue":W=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(u(91));break;default:l!==c&&Qe(e,t,g,l,a,c)}bc(e,X,W);return;case"option":for(var _e in n)if(X=n[_e],n.hasOwnProperty(_e)&&X!=null&&!a.hasOwnProperty(_e))switch(_e){case"selected":e.selected=!1;break;default:Qe(e,t,_e,null,a,X)}for(k in a)if(X=a[k],W=n[k],a.hasOwnProperty(k)&&X!==W&&(X!=null||W!=null))switch(k){case"selected":e.selected=X&&typeof X!="function"&&typeof X!="symbol";break;default:Qe(e,t,k,X,a,W)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var we in n)X=n[we],n.hasOwnProperty(we)&&X!=null&&!a.hasOwnProperty(we)&&Qe(e,t,we,null,a,X);for(P in a)if(X=a[P],W=n[P],a.hasOwnProperty(P)&&X!==W&&(X!=null||W!=null))switch(P){case"children":case"dangerouslySetInnerHTML":if(X!=null)throw Error(u(137,t));break;default:Qe(e,t,P,X,a,W)}return;default:if(_r(t)){for(var Pe in n)X=n[Pe],n.hasOwnProperty(Pe)&&X!==void 0&&!a.hasOwnProperty(Pe)&&ro(e,t,Pe,void 0,a,X);for(ie in a)X=a[ie],W=n[ie],!a.hasOwnProperty(ie)||X===W||X===void 0&&W===void 0||ro(e,t,ie,X,a,W);return}}for(var H in n)X=n[H],n.hasOwnProperty(H)&&X!=null&&!a.hasOwnProperty(H)&&Qe(e,t,H,null,a,X);for(fe in a)X=a[fe],W=n[fe],!a.hasOwnProperty(fe)||X===W||X==null&&W==null||Qe(e,t,fe,X,a,W)}function xm(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Xv(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),a=0;a<n.length;a++){var l=n[a],c=l.transferSize,g=l.initiatorType,q=l.duration;if(c&&q&&xm(g)){for(g=0,q=l.responseEnd,a+=1;a<n.length;a++){var k=n[a],P=k.startTime;if(P>q)break;var ie=k.transferSize,fe=k.initiatorType;ie&&xm(fe)&&(k=k.responseEnd,g+=ie*(k<q?1:(q-P)/(k-P)))}if(--a,t+=8*(c+g)/(l.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var uo=null,oo=null;function Ml(e){return e.nodeType===9?e:e.ownerDocument}function Em(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Tm(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function co(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var fo=null;function $v(){var e=window.event;return e&&e.type==="popstate"?e===fo?!1:(fo=e,!0):(fo=null,!1)}var qm=typeof setTimeout=="function"?setTimeout:void 0,Wv=typeof clearTimeout=="function"?clearTimeout:void 0,Cm=typeof Promise=="function"?Promise:void 0,eA=typeof queueMicrotask=="function"?queueMicrotask:typeof Cm<"u"?function(e){return Cm.resolve(null).then(e).catch(tA)}:qm;function tA(e){setTimeout(function(){throw e})}function na(e){return e==="head"}function wm(e,t){var n=t,a=0;do{var l=n.nextSibling;if(e.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"||n==="/&"){if(a===0){e.removeChild(l),As(t);return}a--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")a++;else if(n==="html")ci(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,ci(n);for(var c=n.firstChild;c;){var g=c.nextSibling,q=c.nodeName;c[Cs]||q==="SCRIPT"||q==="STYLE"||q==="LINK"&&c.rel.toLowerCase()==="stylesheet"||n.removeChild(c),c=g}}else n==="body"&&ci(e.ownerDocument.body);n=l}while(n);As(t)}function Jm(e,t){var n=e;e=0;do{var a=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=a}while(n)}function mo(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":mo(n),vr(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function nA(e,t,n,a){for(;e.nodeType===1;){var l=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[Cs])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(c=e.getAttribute("rel"),c==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(c!==l.rel||e.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||e.getAttribute("title")!==(l.title==null?null:l.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(c=e.getAttribute("src"),(c!==(l.src==null?null:l.src)||e.getAttribute("type")!==(l.type==null?null:l.type)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&e.getAttribute("name")===c)return e}else return e;if(e=en(e.nextSibling),e===null)break}return null}function aA(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=en(e.nextSibling),e===null))return null;return e}function Mm(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=en(e.nextSibling),e===null))return null;return e}function po(e){return e.data==="$?"||e.data==="$~"}function ho(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function sA(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var a=function(){t(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function en(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var go=null;function Rm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return en(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function Om(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function zm(e,t,n){switch(t=Ml(n),e){case"html":if(e=t.documentElement,!e)throw Error(u(452));return e;case"head":if(e=t.head,!e)throw Error(u(453));return e;case"body":if(e=t.body,!e)throw Error(u(454));return e;default:throw Error(u(451))}}function ci(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);vr(e)}var tn=new Map,Dm=new Set;function Rl(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var On=G.d;G.d={f:iA,r:lA,D:rA,C:uA,L:oA,m:cA,X:dA,S:fA,M:mA};function iA(){var e=On.f(),t=Sl();return e||t}function lA(e){var t=ka(e);t!==null&&t.tag===5&&t.type==="form"?$f(t):On.r(e)}var hs=typeof document>"u"?null:document;function Lm(e,t,n){var a=hs;if(a&&typeof t=="string"&&t){var l=Pt(t);l='link[rel="'+e+'"][href="'+l+'"]',typeof n=="string"&&(l+='[crossorigin="'+n+'"]'),Dm.has(l)||(Dm.add(l),e={rel:e,crossOrigin:n,href:t},a.querySelector(l)===null&&(t=a.createElement("link"),yt(t,"link",e),pt(t),a.head.appendChild(t)))}}function rA(e){On.D(e),Lm("dns-prefetch",e,null)}function uA(e,t){On.C(e,t),Lm("preconnect",e,t)}function oA(e,t,n){On.L(e,t,n);var a=hs;if(a&&e&&t){var l='link[rel="preload"][as="'+Pt(t)+'"]';t==="image"&&n&&n.imageSrcSet?(l+='[imagesrcset="'+Pt(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(l+='[imagesizes="'+Pt(n.imageSizes)+'"]')):l+='[href="'+Pt(e)+'"]';var c=l;switch(t){case"style":c=gs(e);break;case"script":c=vs(e)}tn.has(c)||(e=A({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),tn.set(c,e),a.querySelector(l)!==null||t==="style"&&a.querySelector(fi(c))||t==="script"&&a.querySelector(di(c))||(t=a.createElement("link"),yt(t,"link",e),pt(t),a.head.appendChild(t)))}}function cA(e,t){On.m(e,t);var n=hs;if(n&&e){var a=t&&typeof t.as=="string"?t.as:"script",l='link[rel="modulepreload"][as="'+Pt(a)+'"][href="'+Pt(e)+'"]',c=l;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=vs(e)}if(!tn.has(c)&&(e=A({rel:"modulepreload",href:e},t),tn.set(c,e),n.querySelector(l)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(di(c)))return}a=n.createElement("link"),yt(a,"link",e),pt(a),n.head.appendChild(a)}}}function fA(e,t,n){On.S(e,t,n);var a=hs;if(a&&e){var l=Na(a).hoistableStyles,c=gs(e);t=t||"default";var g=l.get(c);if(!g){var q={loading:0,preload:null};if(g=a.querySelector(fi(c)))q.loading=5;else{e=A({rel:"stylesheet",href:e,"data-precedence":t},n),(n=tn.get(c))&&vo(e,n);var k=g=a.createElement("link");pt(k),yt(k,"link",e),k._p=new Promise(function(P,ie){k.onload=P,k.onerror=ie}),k.addEventListener("load",function(){q.loading|=1}),k.addEventListener("error",function(){q.loading|=2}),q.loading|=4,Ol(g,t,a)}g={type:"stylesheet",instance:g,count:1,state:q},l.set(c,g)}}}function dA(e,t){On.X(e,t);var n=hs;if(n&&e){var a=Na(n).hoistableScripts,l=vs(e),c=a.get(l);c||(c=n.querySelector(di(l)),c||(e=A({src:e,async:!0},t),(t=tn.get(l))&&Ao(e,t),c=n.createElement("script"),pt(c),yt(c,"link",e),n.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},a.set(l,c))}}function mA(e,t){On.M(e,t);var n=hs;if(n&&e){var a=Na(n).hoistableScripts,l=vs(e),c=a.get(l);c||(c=n.querySelector(di(l)),c||(e=A({src:e,async:!0,type:"module"},t),(t=tn.get(l))&&Ao(e,t),c=n.createElement("script"),pt(c),yt(c,"link",e),n.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},a.set(l,c))}}function km(e,t,n,a){var l=(l=ye.current)?Rl(l):null;if(!l)throw Error(u(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(t=gs(n.href),n=Na(l).hoistableStyles,a=n.get(t),a||(a={type:"style",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=gs(n.href);var c=Na(l).hoistableStyles,g=c.get(e);if(g||(l=l.ownerDocument||l,g={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(e,g),(c=l.querySelector(fi(e)))&&!c._p&&(g.instance=c,g.state.loading=5),tn.has(e)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},tn.set(e,n),c||pA(l,e,n,g.state))),t&&a===null)throw Error(u(528,""));return g}if(t&&a!==null)throw Error(u(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=vs(n),n=Na(l).hoistableScripts,a=n.get(t),a||(a={type:"script",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(u(444,e))}}function gs(e){return'href="'+Pt(e)+'"'}function fi(e){return'link[rel="stylesheet"]['+e+"]"}function Nm(e){return A({},e,{"data-precedence":e.precedence,precedence:null})}function pA(e,t,n,a){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?a.loading=1:(t=e.createElement("link"),a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2}),yt(t,"link",n),pt(t),e.head.appendChild(t))}function vs(e){return'[src="'+Pt(e)+'"]'}function di(e){return"script[async]"+e}function Bm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var a=e.querySelector('style[data-href~="'+Pt(n.href)+'"]');if(a)return t.instance=a,pt(a),a;var l=A({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),pt(a),yt(a,"style",l),Ol(a,n.precedence,e),t.instance=a;case"stylesheet":l=gs(n.href);var c=e.querySelector(fi(l));if(c)return t.state.loading|=4,t.instance=c,pt(c),c;a=Nm(n),(l=tn.get(l))&&vo(a,l),c=(e.ownerDocument||e).createElement("link"),pt(c);var g=c;return g._p=new Promise(function(q,k){g.onload=q,g.onerror=k}),yt(c,"link",a),t.state.loading|=4,Ol(c,n.precedence,e),t.instance=c;case"script":return c=vs(n.src),(l=e.querySelector(di(c)))?(t.instance=l,pt(l),l):(a=n,(l=tn.get(c))&&(a=A({},n),Ao(a,l)),e=e.ownerDocument||e,l=e.createElement("script"),pt(l),yt(l,"link",a),e.head.appendChild(l),t.instance=l);case"void":return null;default:throw Error(u(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(a=t.instance,t.state.loading|=4,Ol(a,n.precedence,e));return t.instance}function Ol(e,t,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=a.length?a[a.length-1]:null,c=l,g=0;g<a.length;g++){var q=a[g];if(q.dataset.precedence===t)c=q;else if(c!==l)break}c?c.parentNode.insertBefore(e,c.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function vo(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Ao(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var zl=null;function Um(e,t,n){if(zl===null){var a=new Map,l=zl=new Map;l.set(n,a)}else l=zl,a=l.get(n),a||(a=new Map,l.set(n,a));if(a.has(e))return a;for(a.set(e,null),n=n.getElementsByTagName(e),l=0;l<n.length;l++){var c=n[l];if(!(c[Cs]||c[gt]||e==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var g=c.getAttribute(t)||"";g=e+g;var q=a.get(g);q?q.push(c):a.set(g,[c])}}return a}function Hm(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function hA(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Gm(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function gA(e,t,n,a){if(n.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var l=gs(a.href),c=t.querySelector(fi(l));if(c){t=c._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Dl.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=c,pt(c);return}c=t.ownerDocument||t,a=Nm(a),(l=tn.get(l))&&vo(a,l),c=c.createElement("link"),pt(c);var g=c;g._p=new Promise(function(q,k){g.onload=q,g.onerror=k}),yt(c,"link",a),n.instance=c}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=Dl.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var bo=0;function vA(e,t){return e.stylesheets&&e.count===0&&kl(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var a=setTimeout(function(){if(e.stylesheets&&kl(e,e.stylesheets),e.unsuspend){var c=e.unsuspend;e.unsuspend=null,c()}},6e4+t);0<e.imgBytes&&bo===0&&(bo=62500*Xv());var l=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&kl(e,e.stylesheets),e.unsuspend)){var c=e.unsuspend;e.unsuspend=null,c()}},(e.imgBytes>bo?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(l)}}:null}function Dl(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)kl(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Ll=null;function kl(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Ll=new Map,t.forEach(AA,e),Ll=null,Dl.call(e))}function AA(e,t){if(!(t.state.loading&4)){var n=Ll.get(e);if(n)var a=n.get(null);else{n=new Map,Ll.set(e,n);for(var l=e.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var g=l[c];(g.nodeName==="LINK"||g.getAttribute("media")!=="not all")&&(n.set(g.dataset.precedence,g),a=g)}a&&n.set(null,a)}l=t.instance,g=l.getAttribute("data-precedence"),c=n.get(g)||a,c===a&&n.set(null,l),n.set(g,l),this.count++,a=Dl.bind(this),l.addEventListener("load",a),l.addEventListener("error",a),c?c.parentNode.insertBefore(l,c.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(l,e.firstChild)),t.state.loading|=4}}var mi={$$typeof:J,Provider:null,Consumer:null,_currentValue:me,_currentValue2:me,_threadCount:0};function bA(e,t,n,a,l,c,g,q,k){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=mr(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=mr(0),this.hiddenUpdates=mr(null),this.identifierPrefix=a,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=g,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=k,this.incompleteTransitions=new Map}function Fm(e,t,n,a,l,c,g,q,k,P,ie,fe){return e=new bA(e,t,n,g,k,P,ie,fe,q),t=1,c===!0&&(t|=24),c=kt(3,null,null,t),e.current=c,c.stateNode=e,t=Xr(),t.refCount++,e.pooledCache=t,t.refCount++,c.memoizedState={element:a,isDehydrated:n,cache:t},tu(c),e}function Vm(e){return e?(e=Za,e):Za}function Ym(e,t,n,a,l,c){l=Vm(l),a.context===null?a.context=l:a.pendingContext=l,a=Yn(t),a.payload={element:n},c=c===void 0?null:c,c!==null&&(a.callback=c),n=Qn(e,a,t),n!==null&&(Dt(n,e,t),Ys(n,e,t))}function Qm(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function yo(e,t){Qm(e,t),(e=e.alternate)&&Qm(e,t)}function Pm(e){if(e.tag===13||e.tag===31){var t=va(e,67108864);t!==null&&Dt(t,e,67108864),yo(e,67108864)}}function Zm(e){if(e.tag===13||e.tag===31){var t=Gt();t=pr(t);var n=va(e,t);n!==null&&Dt(n,e,t),yo(e,t)}}var Nl=!0;function yA(e,t,n,a){var l=F.T;F.T=null;var c=G.p;try{G.p=2,_o(e,t,n,a)}finally{G.p=c,F.T=l}}function _A(e,t,n,a){var l=F.T;F.T=null;var c=G.p;try{G.p=8,_o(e,t,n,a)}finally{G.p=c,F.T=l}}function _o(e,t,n,a){if(Nl){var l=jo(a);if(l===null)lo(e,t,a,Bl,n),Km(e,a);else if(SA(l,e,t,n,a))a.stopPropagation();else if(Km(e,a),t&4&&-1<jA.indexOf(e)){for(;l!==null;){var c=ka(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var g=Yt(c.pendingLanes);if(g!==0){var q=c;for(q.pendingLanes|=2,q.entangledLanes|=2;g;){var k=1<<31-at(g);q.entanglements[1]|=k,g&=~k}pn(c),(He&6)===0&&(_l=ve()+500,ri(0))}}break;case 31:case 13:q=va(c,2),q!==null&&Dt(q,c,2),Sl(),yo(c,2)}if(c=jo(a),c===null&&lo(e,t,a,Bl,n),c===l)break;l=c}l!==null&&a.stopPropagation()}else lo(e,t,a,null,n)}}function jo(e){return e=Sr(e),So(e)}var Bl=null;function So(e){if(Bl=null,e=La(e),e!==null){var t=f(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=m(t),e!==null)return e;e=null}else if(n===31){if(e=d(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Bl=e,null}function Im(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(ge()){case Te:return 2;case Ge:return 8;case Oe:case Ct:return 32;case kn:return 268435456;default:return 32}default:return 32}}var xo=!1,aa=null,sa=null,ia=null,pi=new Map,hi=new Map,la=[],jA="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Km(e,t){switch(e){case"focusin":case"focusout":aa=null;break;case"dragenter":case"dragleave":sa=null;break;case"mouseover":case"mouseout":ia=null;break;case"pointerover":case"pointerout":pi.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":hi.delete(t.pointerId)}}function gi(e,t,n,a,l,c){return e===null||e.nativeEvent!==c?(e={blockedOn:t,domEventName:n,eventSystemFlags:a,nativeEvent:c,targetContainers:[l]},t!==null&&(t=ka(t),t!==null&&Pm(t)),e):(e.eventSystemFlags|=a,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function SA(e,t,n,a,l){switch(t){case"focusin":return aa=gi(aa,e,t,n,a,l),!0;case"dragenter":return sa=gi(sa,e,t,n,a,l),!0;case"mouseover":return ia=gi(ia,e,t,n,a,l),!0;case"pointerover":var c=l.pointerId;return pi.set(c,gi(pi.get(c)||null,e,t,n,a,l)),!0;case"gotpointercapture":return c=l.pointerId,hi.set(c,gi(hi.get(c)||null,e,t,n,a,l)),!0}return!1}function Xm(e){var t=La(e.target);if(t!==null){var n=f(t);if(n!==null){if(t=n.tag,t===13){if(t=m(n),t!==null){e.blockedOn=t,cc(e.priority,function(){Zm(n)});return}}else if(t===31){if(t=d(n),t!==null){e.blockedOn=t,cc(e.priority,function(){Zm(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ul(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=jo(e.nativeEvent);if(n===null){n=e.nativeEvent;var a=new n.constructor(n.type,n);jr=a,n.target.dispatchEvent(a),jr=null}else return t=ka(n),t!==null&&Pm(t),e.blockedOn=n,!1;t.shift()}return!0}function $m(e,t,n){Ul(e)&&n.delete(t)}function xA(){xo=!1,aa!==null&&Ul(aa)&&(aa=null),sa!==null&&Ul(sa)&&(sa=null),ia!==null&&Ul(ia)&&(ia=null),pi.forEach($m),hi.forEach($m)}function Hl(e,t){e.blockedOn===t&&(e.blockedOn=null,xo||(xo=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,xA)))}var Gl=null;function Wm(e){Gl!==e&&(Gl=e,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){Gl===e&&(Gl=null);for(var t=0;t<e.length;t+=3){var n=e[t],a=e[t+1],l=e[t+2];if(typeof a!="function"){if(So(a||n)===null)continue;break}var c=ka(n);c!==null&&(e.splice(t,3),t-=3,_u(c,{pending:!0,data:l,method:n.method,action:a},a,l))}}))}function As(e){function t(k){return Hl(k,e)}aa!==null&&Hl(aa,e),sa!==null&&Hl(sa,e),ia!==null&&Hl(ia,e),pi.forEach(t),hi.forEach(t);for(var n=0;n<la.length;n++){var a=la[n];a.blockedOn===e&&(a.blockedOn=null)}for(;0<la.length&&(n=la[0],n.blockedOn===null);)Xm(n),n.blockedOn===null&&la.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var l=n[a],c=n[a+1],g=l[wt]||null;if(typeof c=="function")g||Wm(n);else if(g){var q=null;if(c&&c.hasAttribute("formAction")){if(l=c,g=c[wt]||null)q=g.formAction;else if(So(l)!==null)continue}else q=g.action;typeof q=="function"?n[a+1]=q:(n.splice(a,3),a-=3),Wm(n)}}}function ep(){function e(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(g){return l=g})},focusReset:"manual",scroll:"manual"})}function t(){l!==null&&(l(),l=null),a||setTimeout(n,20)}function n(){if(!a&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,l=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),l!==null&&(l(),l=null)}}}function Eo(e){this._internalRoot=e}Fl.prototype.render=Eo.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(u(409));var n=t.current,a=Gt();Ym(n,a,e,t,null,null)},Fl.prototype.unmount=Eo.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Ym(e.current,2,null,e,null,null),Sl(),t[Da]=null}};function Fl(e){this._internalRoot=e}Fl.prototype.unstable_scheduleHydration=function(e){if(e){var t=oc();e={blockedOn:null,target:e,priority:t};for(var n=0;n<la.length&&t!==0&&t<la[n].priority;n++);la.splice(n,0,e),n===0&&Xm(e)}};var tp=i.version;if(tp!=="19.2.0")throw Error(u(527,tp,"19.2.0"));G.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(u(188)):(e=Object.keys(e).join(","),Error(u(268,e)));return e=p(t),e=e!==null?v(e):null,e=e===null?null:e.stateNode,e};var EA={bundleType:0,version:"19.2.0",rendererPackageName:"react-dom",currentDispatcherRef:F,reconcilerVersion:"19.2.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Vl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Vl.isDisabled&&Vl.supportsFiber)try{Ie=Vl.inject(EA),mt=Vl}catch{}}return Ai.createRoot=function(e,t){if(!o(e))throw Error(u(299));var n=!1,a="",l=ud,c=od,g=cd;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(l=t.onUncaughtError),t.onCaughtError!==void 0&&(c=t.onCaughtError),t.onRecoverableError!==void 0&&(g=t.onRecoverableError)),t=Fm(e,1,!1,null,null,n,a,null,l,c,g,ep),e[Da]=t.current,io(e),new Eo(t)},Ai.hydrateRoot=function(e,t,n){if(!o(e))throw Error(u(299));var a=!1,l="",c=ud,g=od,q=cd,k=null;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(l=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(g=n.onCaughtError),n.onRecoverableError!==void 0&&(q=n.onRecoverableError),n.formState!==void 0&&(k=n.formState)),t=Fm(e,1,!0,t,n??null,a,l,k,c,g,q,ep),t.context=Vm(null),n=t.current,a=Gt(),a=pr(a),l=Yn(a),l.callback=null,Qn(n,l,a),n=a,t.current.lanes=n,qs(t,n),pn(t),e[Da]=t.current,io(e),new Fl(t)},Ai.version="19.2.0",Ai}var fp;function DA(){if(fp)return Co.exports;fp=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(i){console.error(i)}}return r(),Co.exports=zA(),Co.exports}var LA=DA();const kA=Io(LA);var dp="popstate";function NA(r={}){function i(u,o){let{pathname:f,search:m,hash:d}=u.location;return Ho("",{pathname:f,search:m,hash:d},o.state&&o.state.usr||null,o.state&&o.state.key||"default")}function s(u,o){return typeof o=="string"?o:Ti(o)}return UA(i,s,null,r)}function nt(r,i){if(r===!1||r===null||typeof r>"u")throw new Error(i)}function an(r,i){if(!r){typeof console<"u"&&console.warn(i);try{throw new Error(i)}catch{}}}function BA(){return Math.random().toString(36).substring(2,10)}function mp(r,i){return{usr:r.state,key:r.key,idx:i}}function Ho(r,i,s=null,u){return{pathname:typeof r=="string"?r:r.pathname,search:"",hash:"",...typeof i=="string"?Ss(i):i,state:s,key:i&&i.key||u||BA()}}function Ti({pathname:r="/",search:i="",hash:s=""}){return i&&i!=="?"&&(r+=i.charAt(0)==="?"?i:"?"+i),s&&s!=="#"&&(r+=s.charAt(0)==="#"?s:"#"+s),r}function Ss(r){let i={};if(r){let s=r.indexOf("#");s>=0&&(i.hash=r.substring(s),r=r.substring(0,s));let u=r.indexOf("?");u>=0&&(i.search=r.substring(u),r=r.substring(0,u)),r&&(i.pathname=r)}return i}function UA(r,i,s,u={}){let{window:o=document.defaultView,v5Compat:f=!1}=u,m=o.history,d="POP",h=null,p=v();p==null&&(p=0,m.replaceState({...m.state,idx:p},""));function v(){return(m.state||{idx:null}).idx}function A(){d="POP";let T=v(),x=T==null?null:T-p;p=T,h&&h({action:d,location:S.location,delta:x})}function _(T,x){d="PUSH";let w=Ho(S.location,T,x);p=v()+1;let J=mp(w,p),O=S.createHref(w);try{m.pushState(J,"",O)}catch(D){if(D instanceof DOMException&&D.name==="DataCloneError")throw D;o.location.assign(O)}f&&h&&h({action:d,location:S.location,delta:1})}function y(T,x){d="REPLACE";let w=Ho(S.location,T,x);p=v();let J=mp(w,p),O=S.createHref(w);m.replaceState(J,"",O),f&&h&&h({action:d,location:S.location,delta:0})}function E(T){return HA(T)}let S={get action(){return d},get location(){return r(o,m)},listen(T){if(h)throw new Error("A history only accepts one active listener");return o.addEventListener(dp,A),h=T,()=>{o.removeEventListener(dp,A),h=null}},createHref(T){return i(o,T)},createURL:E,encodeLocation(T){let x=E(T);return{pathname:x.pathname,search:x.search,hash:x.hash}},push:_,replace:y,go(T){return m.go(T)}};return S}function HA(r,i=!1){let s="http://localhost";typeof window<"u"&&(s=window.location.origin!=="null"?window.location.origin:window.location.href),nt(s,"No window.location.(origin|href) available to create URL");let u=typeof r=="string"?r:Ti(r);return u=u.replace(/ $/,"%20"),!i&&u.startsWith("//")&&(u=s+u),new URL(u,s)}function Ip(r,i,s="/"){return GA(r,i,s,!1)}function GA(r,i,s,u){let o=typeof i=="string"?Ss(i):i,f=Dn(o.pathname||"/",s);if(f==null)return null;let m=Kp(r);FA(m);let d=null;for(let h=0;d==null&&h<m.length;++h){let p=e0(f);d=$A(m[h],p,u)}return d}function Kp(r,i=[],s=[],u="",o=!1){let f=(m,d,h=o,p)=>{let v={relativePath:p===void 0?m.path||"":p,caseSensitive:m.caseSensitive===!0,childrenIndex:d,route:m};if(v.relativePath.startsWith("/")){if(!v.relativePath.startsWith(u)&&h)return;nt(v.relativePath.startsWith(u),`Absolute route path "${v.relativePath}" nested under path "${u}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),v.relativePath=v.relativePath.slice(u.length)}let A=zn([u,v.relativePath]),_=s.concat(v);m.children&&m.children.length>0&&(nt(m.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${A}".`),Kp(m.children,i,_,A,h)),!(m.path==null&&!m.index)&&i.push({path:A,score:KA(A,m.index),routesMeta:_})};return r.forEach((m,d)=>{if(m.path===""||!m.path?.includes("?"))f(m,d);else for(let h of Xp(m.path))f(m,d,!0,h)}),i}function Xp(r){let i=r.split("/");if(i.length===0)return[];let[s,...u]=i,o=s.endsWith("?"),f=s.replace(/\?$/,"");if(u.length===0)return o?[f,""]:[f];let m=Xp(u.join("/")),d=[];return d.push(...m.map(h=>h===""?f:[f,h].join("/"))),o&&d.push(...m),d.map(h=>r.startsWith("/")&&h===""?"/":h)}function FA(r){r.sort((i,s)=>i.score!==s.score?s.score-i.score:XA(i.routesMeta.map(u=>u.childrenIndex),s.routesMeta.map(u=>u.childrenIndex)))}var VA=/^:[\w-]+$/,YA=3,QA=2,PA=1,ZA=10,IA=-2,pp=r=>r==="*";function KA(r,i){let s=r.split("/"),u=s.length;return s.some(pp)&&(u+=IA),i&&(u+=QA),s.filter(o=>!pp(o)).reduce((o,f)=>o+(VA.test(f)?YA:f===""?PA:ZA),u)}function XA(r,i){return r.length===i.length&&r.slice(0,-1).every((u,o)=>u===i[o])?r[r.length-1]-i[i.length-1]:0}function $A(r,i,s=!1){let{routesMeta:u}=r,o={},f="/",m=[];for(let d=0;d<u.length;++d){let h=u[d],p=d===u.length-1,v=f==="/"?i:i.slice(f.length)||"/",A=tr({path:h.relativePath,caseSensitive:h.caseSensitive,end:p},v),_=h.route;if(!A&&p&&s&&!u[u.length-1].route.index&&(A=tr({path:h.relativePath,caseSensitive:h.caseSensitive,end:!1},v)),!A)return null;Object.assign(o,A.params),m.push({params:o,pathname:zn([f,A.pathname]),pathnameBase:i0(zn([f,A.pathnameBase])),route:_}),A.pathnameBase!=="/"&&(f=zn([f,A.pathnameBase]))}return m}function tr(r,i){typeof r=="string"&&(r={path:r,caseSensitive:!1,end:!0});let[s,u]=WA(r.path,r.caseSensitive,r.end),o=i.match(s);if(!o)return null;let f=o[0],m=f.replace(/(.)\/+$/,"$1"),d=o.slice(1);return{params:u.reduce((p,{paramName:v,isOptional:A},_)=>{if(v==="*"){let E=d[_]||"";m=f.slice(0,f.length-E.length).replace(/(.)\/+$/,"$1")}const y=d[_];return A&&!y?p[v]=void 0:p[v]=(y||"").replace(/%2F/g,"/"),p},{}),pathname:f,pathnameBase:m,pattern:r}}function WA(r,i=!1,s=!0){an(r==="*"||!r.endsWith("*")||r.endsWith("/*"),`Route path "${r}" will be treated as if it were "${r.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${r.replace(/\*$/,"/*")}".`);let u=[],o="^"+r.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(m,d,h)=>(u.push({paramName:d,isOptional:h!=null}),h?"/?([^\\/]+)?":"/([^\\/]+)")).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return r.endsWith("*")?(u.push({paramName:"*"}),o+=r==="*"||r==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):s?o+="\\/*$":r!==""&&r!=="/"&&(o+="(?:(?=\\/|$))"),[new RegExp(o,i?void 0:"i"),u]}function e0(r){try{return r.split("/").map(i=>decodeURIComponent(i).replace(/\//g,"%2F")).join("/")}catch(i){return an(!1,`The URL path "${r}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${i}).`),r}}function Dn(r,i){if(i==="/")return r;if(!r.toLowerCase().startsWith(i.toLowerCase()))return null;let s=i.endsWith("/")?i.length-1:i.length,u=r.charAt(s);return u&&u!=="/"?null:r.slice(s)||"/"}var t0=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,n0=r=>t0.test(r);function a0(r,i="/"){let{pathname:s,search:u="",hash:o=""}=typeof r=="string"?Ss(r):r,f;if(s)if(n0(s))f=s;else{if(s.includes("//")){let m=s;s=s.replace(/\/\/+/g,"/"),an(!1,`Pathnames cannot have embedded double slashes - normalizing ${m} -> ${s}`)}s.startsWith("/")?f=hp(s.substring(1),"/"):f=hp(s,i)}else f=i;return{pathname:f,search:l0(u),hash:r0(o)}}function hp(r,i){let s=i.replace(/\/+$/,"").split("/");return r.split("/").forEach(o=>{o===".."?s.length>1&&s.pop():o!=="."&&s.push(o)}),s.length>1?s.join("/"):"/"}function Ro(r,i,s,u){return`Cannot include a '${r}' character in a manually specified \`to.${i}\` field [${JSON.stringify(u)}].  Please separate it out to the \`to.${s}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function s0(r){return r.filter((i,s)=>s===0||i.route.path&&i.route.path.length>0)}function Xo(r){let i=s0(r);return i.map((s,u)=>u===i.length-1?s.pathname:s.pathnameBase)}function $o(r,i,s,u=!1){let o;typeof r=="string"?o=Ss(r):(o={...r},nt(!o.pathname||!o.pathname.includes("?"),Ro("?","pathname","search",o)),nt(!o.pathname||!o.pathname.includes("#"),Ro("#","pathname","hash",o)),nt(!o.search||!o.search.includes("#"),Ro("#","search","hash",o)));let f=r===""||o.pathname==="",m=f?"/":o.pathname,d;if(m==null)d=s;else{let A=i.length-1;if(!u&&m.startsWith("..")){let _=m.split("/");for(;_[0]==="..";)_.shift(),A-=1;o.pathname=_.join("/")}d=A>=0?i[A]:"/"}let h=a0(o,d),p=m&&m!=="/"&&m.endsWith("/"),v=(f||m===".")&&s.endsWith("/");return!h.pathname.endsWith("/")&&(p||v)&&(h.pathname+="/"),h}var zn=r=>r.join("/").replace(/\/\/+/g,"/"),i0=r=>r.replace(/\/+$/,"").replace(/^\/*/,"/"),l0=r=>!r||r==="?"?"":r.startsWith("?")?r:"?"+r,r0=r=>!r||r==="#"?"":r.startsWith("#")?r:"#"+r;function u0(r){return r!=null&&typeof r.status=="number"&&typeof r.statusText=="string"&&typeof r.internal=="boolean"&&"data"in r}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var $p=["POST","PUT","PATCH","DELETE"];new Set($p);var o0=["GET",...$p];new Set(o0);var xs=Z.createContext(null);xs.displayName="DataRouter";var rr=Z.createContext(null);rr.displayName="DataRouterState";Z.createContext(!1);var Wp=Z.createContext({isTransitioning:!1});Wp.displayName="ViewTransition";var c0=Z.createContext(new Map);c0.displayName="Fetchers";var f0=Z.createContext(null);f0.displayName="Await";var un=Z.createContext(null);un.displayName="Navigation";var Ci=Z.createContext(null);Ci.displayName="Location";var on=Z.createContext({outlet:null,matches:[],isDataRoute:!1});on.displayName="Route";var Wo=Z.createContext(null);Wo.displayName="RouteError";function d0(r,{relative:i}={}){nt(Es(),"useHref() may be used only in the context of a <Router> component.");let{basename:s,navigator:u}=Z.useContext(un),{hash:o,pathname:f,search:m}=wi(r,{relative:i}),d=f;return s!=="/"&&(d=f==="/"?s:zn([s,f])),u.createHref({pathname:d,search:m,hash:o})}function Es(){return Z.useContext(Ci)!=null}function Ln(){return nt(Es(),"useLocation() may be used only in the context of a <Router> component."),Z.useContext(Ci).location}var eh="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function th(r){Z.useContext(un).static||Z.useLayoutEffect(r)}function nh(){let{isDataRoute:r}=Z.useContext(on);return r?T0():m0()}function m0(){nt(Es(),"useNavigate() may be used only in the context of a <Router> component.");let r=Z.useContext(xs),{basename:i,navigator:s}=Z.useContext(un),{matches:u}=Z.useContext(on),{pathname:o}=Ln(),f=JSON.stringify(Xo(u)),m=Z.useRef(!1);return th(()=>{m.current=!0}),Z.useCallback((h,p={})=>{if(an(m.current,eh),!m.current)return;if(typeof h=="number"){s.go(h);return}let v=$o(h,JSON.parse(f),o,p.relative==="path");r==null&&i!=="/"&&(v.pathname=v.pathname==="/"?i:zn([i,v.pathname])),(p.replace?s.replace:s.push)(v,p.state,p)},[i,s,f,o,r])}Z.createContext(null);function p0(){let{matches:r}=Z.useContext(on),i=r[r.length-1];return i?i.params:{}}function wi(r,{relative:i}={}){let{matches:s}=Z.useContext(on),{pathname:u}=Ln(),o=JSON.stringify(Xo(s));return Z.useMemo(()=>$o(r,JSON.parse(o),u,i==="path"),[r,o,u,i])}function h0(r,i){return ah(r,i)}function ah(r,i,s,u,o){nt(Es(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:f}=Z.useContext(un),{matches:m}=Z.useContext(on),d=m[m.length-1],h=d?d.params:{},p=d?d.pathname:"/",v=d?d.pathnameBase:"/",A=d&&d.route;{let w=A&&A.path||"";sh(p,!A||w.endsWith("*")||w.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${p}" (under <Route path="${w}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${w}"> to <Route path="${w==="/"?"*":`${w}/*`}">.`)}let _=Ln(),y;if(i){let w=typeof i=="string"?Ss(i):i;nt(v==="/"||w.pathname?.startsWith(v),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${v}" but pathname "${w.pathname}" was given in the \`location\` prop.`),y=w}else y=_;let E=y.pathname||"/",S=E;if(v!=="/"){let w=v.replace(/^\//,"").split("/");S="/"+E.replace(/^\//,"").split("/").slice(w.length).join("/")}let T=Ip(r,{pathname:S});an(A||T!=null,`No routes matched location "${y.pathname}${y.search}${y.hash}" `),an(T==null||T[T.length-1].route.element!==void 0||T[T.length-1].route.Component!==void 0||T[T.length-1].route.lazy!==void 0,`Matched leaf route at location "${y.pathname}${y.search}${y.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let x=y0(T&&T.map(w=>Object.assign({},w,{params:Object.assign({},h,w.params),pathname:zn([v,f.encodeLocation?f.encodeLocation(w.pathname.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:w.pathname]),pathnameBase:w.pathnameBase==="/"?v:zn([v,f.encodeLocation?f.encodeLocation(w.pathnameBase.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:w.pathnameBase])})),m,s,u,o);return i&&x?Z.createElement(Ci.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",...y},navigationType:"POP"}},x):x}function g0(){let r=E0(),i=u0(r)?`${r.status} ${r.statusText}`:r instanceof Error?r.message:JSON.stringify(r),s=r instanceof Error?r.stack:null,u="rgba(200,200,200, 0.5)",o={padding:"0.5rem",backgroundColor:u},f={padding:"2px 4px",backgroundColor:u},m=null;return console.error("Error handled by React Router default ErrorBoundary:",r),m=Z.createElement(Z.Fragment,null,Z.createElement("p",null,"💿 Hey developer 👋"),Z.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",Z.createElement("code",{style:f},"ErrorBoundary")," or"," ",Z.createElement("code",{style:f},"errorElement")," prop on your route.")),Z.createElement(Z.Fragment,null,Z.createElement("h2",null,"Unexpected Application Error!"),Z.createElement("h3",{style:{fontStyle:"italic"}},i),s?Z.createElement("pre",{style:o},s):null,m)}var v0=Z.createElement(g0,null),A0=class extends Z.Component{constructor(r){super(r),this.state={location:r.location,revalidation:r.revalidation,error:r.error}}static getDerivedStateFromError(r){return{error:r}}static getDerivedStateFromProps(r,i){return i.location!==r.location||i.revalidation!=="idle"&&r.revalidation==="idle"?{error:r.error,location:r.location,revalidation:r.revalidation}:{error:r.error!==void 0?r.error:i.error,location:i.location,revalidation:r.revalidation||i.revalidation}}componentDidCatch(r,i){this.props.onError?this.props.onError(r,i):console.error("React Router caught the following error during render",r)}render(){return this.state.error!==void 0?Z.createElement(on.Provider,{value:this.props.routeContext},Z.createElement(Wo.Provider,{value:this.state.error,children:this.props.component})):this.props.children}};function b0({routeContext:r,match:i,children:s}){let u=Z.useContext(xs);return u&&u.static&&u.staticContext&&(i.route.errorElement||i.route.ErrorBoundary)&&(u.staticContext._deepestRenderedBoundaryId=i.route.id),Z.createElement(on.Provider,{value:r},s)}function y0(r,i=[],s=null,u=null,o=null){if(r==null){if(!s)return null;if(s.errors)r=s.matches;else if(i.length===0&&!s.initialized&&s.matches.length>0)r=s.matches;else return null}let f=r,m=s?.errors;if(m!=null){let v=f.findIndex(A=>A.route.id&&m?.[A.route.id]!==void 0);nt(v>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(m).join(",")}`),f=f.slice(0,Math.min(f.length,v+1))}let d=!1,h=-1;if(s)for(let v=0;v<f.length;v++){let A=f[v];if((A.route.HydrateFallback||A.route.hydrateFallbackElement)&&(h=v),A.route.id){let{loaderData:_,errors:y}=s,E=A.route.loader&&!_.hasOwnProperty(A.route.id)&&(!y||y[A.route.id]===void 0);if(A.route.lazy||E){d=!0,h>=0?f=f.slice(0,h+1):f=[f[0]];break}}}let p=s&&u?(v,A)=>{u(v,{location:s.location,params:s.matches?.[0]?.params??{},errorInfo:A})}:void 0;return f.reduceRight((v,A,_)=>{let y,E=!1,S=null,T=null;s&&(y=m&&A.route.id?m[A.route.id]:void 0,S=A.route.errorElement||v0,d&&(h<0&&_===0?(sh("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),E=!0,T=null):h===_&&(E=!0,T=A.route.hydrateFallbackElement||null)));let x=i.concat(f.slice(0,_+1)),w=()=>{let J;return y?J=S:E?J=T:A.route.Component?J=Z.createElement(A.route.Component,null):A.route.element?J=A.route.element:J=v,Z.createElement(b0,{match:A,routeContext:{outlet:v,matches:x,isDataRoute:s!=null},children:J})};return s&&(A.route.ErrorBoundary||A.route.errorElement||_===0)?Z.createElement(A0,{location:s.location,revalidation:s.revalidation,component:S,error:y,children:w(),routeContext:{outlet:null,matches:x,isDataRoute:!0},onError:p}):w()},null)}function ec(r){return`${r} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function _0(r){let i=Z.useContext(xs);return nt(i,ec(r)),i}function j0(r){let i=Z.useContext(rr);return nt(i,ec(r)),i}function S0(r){let i=Z.useContext(on);return nt(i,ec(r)),i}function tc(r){let i=S0(r),s=i.matches[i.matches.length-1];return nt(s.route.id,`${r} can only be used on routes that contain a unique "id"`),s.route.id}function x0(){return tc("useRouteId")}function E0(){let r=Z.useContext(Wo),i=j0("useRouteError"),s=tc("useRouteError");return r!==void 0?r:i.errors?.[s]}function T0(){let{router:r}=_0("useNavigate"),i=tc("useNavigate"),s=Z.useRef(!1);return th(()=>{s.current=!0}),Z.useCallback(async(o,f={})=>{an(s.current,eh),s.current&&(typeof o=="number"?r.navigate(o):await r.navigate(o,{fromRouteId:i,...f}))},[r,i])}var gp={};function sh(r,i,s){!i&&!gp[r]&&(gp[r]=!0,an(!1,s))}Z.memo(q0);function q0({routes:r,future:i,state:s,unstable_onError:u}){return ah(r,void 0,s,u,i)}function Go({to:r,replace:i,state:s,relative:u}){nt(Es(),"<Navigate> may be used only in the context of a <Router> component.");let{static:o}=Z.useContext(un);an(!o,"<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.");let{matches:f}=Z.useContext(on),{pathname:m}=Ln(),d=nh(),h=$o(r,Xo(f),m,u==="path"),p=JSON.stringify(h);return Z.useEffect(()=>{d(JSON.parse(p),{replace:i,state:s,relative:u})},[d,p,u,i,s]),null}function Ma(r){nt(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function C0({basename:r="/",children:i=null,location:s,navigationType:u="POP",navigator:o,static:f=!1}){nt(!Es(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let m=r.replace(/^\/*/,"/"),d=Z.useMemo(()=>({basename:m,navigator:o,static:f,future:{}}),[m,o,f]);typeof s=="string"&&(s=Ss(s));let{pathname:h="/",search:p="",hash:v="",state:A=null,key:_="default"}=s,y=Z.useMemo(()=>{let E=Dn(h,m);return E==null?null:{location:{pathname:E,search:p,hash:v,state:A,key:_},navigationType:u}},[m,h,p,v,A,_,u]);return an(y!=null,`<Router basename="${m}"> is not able to match the URL "${h}${p}${v}" because it does not start with the basename, so the <Router> won't render anything.`),y==null?null:Z.createElement(un.Provider,{value:d},Z.createElement(Ci.Provider,{children:i,value:y}))}function w0({children:r,location:i}){return h0(Fo(r),i)}function Fo(r,i=[]){let s=[];return Z.Children.forEach(r,(u,o)=>{if(!Z.isValidElement(u))return;let f=[...i,o];if(u.type===Z.Fragment){s.push.apply(s,Fo(u.props.children,f));return}nt(u.type===Ma,`[${typeof u.type=="string"?u.type:u.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),nt(!u.props.index||!u.props.children,"An index route cannot have child routes.");let m={id:u.props.id||f.join("-"),caseSensitive:u.props.caseSensitive,element:u.props.element,Component:u.props.Component,index:u.props.index,path:u.props.path,middleware:u.props.middleware,loader:u.props.loader,action:u.props.action,hydrateFallbackElement:u.props.hydrateFallbackElement,HydrateFallback:u.props.HydrateFallback,errorElement:u.props.errorElement,ErrorBoundary:u.props.ErrorBoundary,hasErrorBoundary:u.props.hasErrorBoundary===!0||u.props.ErrorBoundary!=null||u.props.errorElement!=null,shouldRevalidate:u.props.shouldRevalidate,handle:u.props.handle,lazy:u.props.lazy};u.props.children&&(m.children=Fo(u.props.children,f)),s.push(m)}),s}var Xl="get",$l="application/x-www-form-urlencoded";function ur(r){return r!=null&&typeof r.tagName=="string"}function J0(r){return ur(r)&&r.tagName.toLowerCase()==="button"}function M0(r){return ur(r)&&r.tagName.toLowerCase()==="form"}function R0(r){return ur(r)&&r.tagName.toLowerCase()==="input"}function O0(r){return!!(r.metaKey||r.altKey||r.ctrlKey||r.shiftKey)}function z0(r,i){return r.button===0&&(!i||i==="_self")&&!O0(r)}var Yl=null;function D0(){if(Yl===null)try{new FormData(document.createElement("form"),0),Yl=!1}catch{Yl=!0}return Yl}var L0=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function Oo(r){return r!=null&&!L0.has(r)?(an(!1,`"${r}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${$l}"`),null):r}function k0(r,i){let s,u,o,f,m;if(M0(r)){let d=r.getAttribute("action");u=d?Dn(d,i):null,s=r.getAttribute("method")||Xl,o=Oo(r.getAttribute("enctype"))||$l,f=new FormData(r)}else if(J0(r)||R0(r)&&(r.type==="submit"||r.type==="image")){let d=r.form;if(d==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let h=r.getAttribute("formaction")||d.getAttribute("action");if(u=h?Dn(h,i):null,s=r.getAttribute("formmethod")||d.getAttribute("method")||Xl,o=Oo(r.getAttribute("formenctype"))||Oo(d.getAttribute("enctype"))||$l,f=new FormData(d,r),!D0()){let{name:p,type:v,value:A}=r;if(v==="image"){let _=p?`${p}.`:"";f.append(`${_}x`,"0"),f.append(`${_}y`,"0")}else p&&f.append(p,A)}}else{if(ur(r))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');s=Xl,u=null,o=$l,m=r}return f&&o==="text/plain"&&(m=f,f=void 0),{action:u,method:s.toLowerCase(),encType:o,formData:f,body:m}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function nc(r,i){if(r===!1||r===null||typeof r>"u")throw new Error(i)}function N0(r,i,s){let u=typeof r=="string"?new URL(r,typeof window>"u"?"server://singlefetch/":window.location.origin):r;return u.pathname==="/"?u.pathname=`_root.${s}`:i&&Dn(u.pathname,i)==="/"?u.pathname=`${i.replace(/\/$/,"")}/_root.${s}`:u.pathname=`${u.pathname.replace(/\/$/,"")}.${s}`,u}async function B0(r,i){if(r.id in i)return i[r.id];try{let s=await import(r.module);return i[r.id]=s,s}catch(s){return console.error(`Error loading route module \`${r.module}\`, reloading page...`),console.error(s),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function U0(r){return r==null?!1:r.href==null?r.rel==="preload"&&typeof r.imageSrcSet=="string"&&typeof r.imageSizes=="string":typeof r.rel=="string"&&typeof r.href=="string"}async function H0(r,i,s){let u=await Promise.all(r.map(async o=>{let f=i.routes[o.route.id];if(f){let m=await B0(f,s);return m.links?m.links():[]}return[]}));return Y0(u.flat(1).filter(U0).filter(o=>o.rel==="stylesheet"||o.rel==="preload").map(o=>o.rel==="stylesheet"?{...o,rel:"prefetch",as:"style"}:{...o,rel:"prefetch"}))}function vp(r,i,s,u,o,f){let m=(h,p)=>s[p]?h.route.id!==s[p].route.id:!0,d=(h,p)=>s[p].pathname!==h.pathname||s[p].route.path?.endsWith("*")&&s[p].params["*"]!==h.params["*"];return f==="assets"?i.filter((h,p)=>m(h,p)||d(h,p)):f==="data"?i.filter((h,p)=>{let v=u.routes[h.route.id];if(!v||!v.hasLoader)return!1;if(m(h,p)||d(h,p))return!0;if(h.route.shouldRevalidate){let A=h.route.shouldRevalidate({currentUrl:new URL(o.pathname+o.search+o.hash,window.origin),currentParams:s[0]?.params||{},nextUrl:new URL(r,window.origin),nextParams:h.params,defaultShouldRevalidate:!0});if(typeof A=="boolean")return A}return!0}):[]}function G0(r,i,{includeHydrateFallback:s}={}){return F0(r.map(u=>{let o=i.routes[u.route.id];if(!o)return[];let f=[o.module];return o.clientActionModule&&(f=f.concat(o.clientActionModule)),o.clientLoaderModule&&(f=f.concat(o.clientLoaderModule)),s&&o.hydrateFallbackModule&&(f=f.concat(o.hydrateFallbackModule)),o.imports&&(f=f.concat(o.imports)),f}).flat(1))}function F0(r){return[...new Set(r)]}function V0(r){let i={},s=Object.keys(r).sort();for(let u of s)i[u]=r[u];return i}function Y0(r,i){let s=new Set;return new Set(i),r.reduce((u,o)=>{let f=JSON.stringify(V0(o));return s.has(f)||(s.add(f),u.push({key:f,link:o})),u},[])}function ih(){let r=Z.useContext(xs);return nc(r,"You must render this element inside a <DataRouterContext.Provider> element"),r}function Q0(){let r=Z.useContext(rr);return nc(r,"You must render this element inside a <DataRouterStateContext.Provider> element"),r}var ac=Z.createContext(void 0);ac.displayName="FrameworkContext";function lh(){let r=Z.useContext(ac);return nc(r,"You must render this element inside a <HydratedRouter> element"),r}function P0(r,i){let s=Z.useContext(ac),[u,o]=Z.useState(!1),[f,m]=Z.useState(!1),{onFocus:d,onBlur:h,onMouseEnter:p,onMouseLeave:v,onTouchStart:A}=i,_=Z.useRef(null);Z.useEffect(()=>{if(r==="render"&&m(!0),r==="viewport"){let S=x=>{x.forEach(w=>{m(w.isIntersecting)})},T=new IntersectionObserver(S,{threshold:.5});return _.current&&T.observe(_.current),()=>{T.disconnect()}}},[r]),Z.useEffect(()=>{if(u){let S=setTimeout(()=>{m(!0)},100);return()=>{clearTimeout(S)}}},[u]);let y=()=>{o(!0)},E=()=>{o(!1),m(!1)};return s?r!=="intent"?[f,_,{}]:[f,_,{onFocus:bi(d,y),onBlur:bi(h,E),onMouseEnter:bi(p,y),onMouseLeave:bi(v,E),onTouchStart:bi(A,y)}]:[!1,_,{}]}function bi(r,i){return s=>{r&&r(s),s.defaultPrevented||i(s)}}function Z0({page:r,...i}){let{router:s}=ih(),u=Z.useMemo(()=>Ip(s.routes,r,s.basename),[s.routes,r,s.basename]);return u?Z.createElement(K0,{page:r,matches:u,...i}):null}function I0(r){let{manifest:i,routeModules:s}=lh(),[u,o]=Z.useState([]);return Z.useEffect(()=>{let f=!1;return H0(r,i,s).then(m=>{f||o(m)}),()=>{f=!0}},[r,i,s]),u}function K0({page:r,matches:i,...s}){let u=Ln(),{manifest:o,routeModules:f}=lh(),{basename:m}=ih(),{loaderData:d,matches:h}=Q0(),p=Z.useMemo(()=>vp(r,i,h,o,u,"data"),[r,i,h,o,u]),v=Z.useMemo(()=>vp(r,i,h,o,u,"assets"),[r,i,h,o,u]),A=Z.useMemo(()=>{if(r===u.pathname+u.search+u.hash)return[];let E=new Set,S=!1;if(i.forEach(x=>{let w=o.routes[x.route.id];!w||!w.hasLoader||(!p.some(J=>J.route.id===x.route.id)&&x.route.id in d&&f[x.route.id]?.shouldRevalidate||w.hasClientLoader?S=!0:E.add(x.route.id))}),E.size===0)return[];let T=N0(r,m,"data");return S&&E.size>0&&T.searchParams.set("_routes",i.filter(x=>E.has(x.route.id)).map(x=>x.route.id).join(",")),[T.pathname+T.search]},[m,d,u,o,p,i,r,f]),_=Z.useMemo(()=>G0(v,o),[v,o]),y=I0(v);return Z.createElement(Z.Fragment,null,A.map(E=>Z.createElement("link",{key:E,rel:"prefetch",as:"fetch",href:E,...s})),_.map(E=>Z.createElement("link",{key:E,rel:"modulepreload",href:E,...s})),y.map(({key:E,link:S})=>Z.createElement("link",{key:E,nonce:s.nonce,...S})))}function X0(...r){return i=>{r.forEach(s=>{typeof s=="function"?s(i):s!=null&&(s.current=i)})}}var rh=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{rh&&(window.__reactRouterVersion="7.9.6")}catch{}function $0({basename:r,children:i,window:s}){let u=Z.useRef();u.current==null&&(u.current=NA({window:s,v5Compat:!0}));let o=u.current,[f,m]=Z.useState({action:o.action,location:o.location}),d=Z.useCallback(h=>{Z.startTransition(()=>m(h))},[m]);return Z.useLayoutEffect(()=>o.listen(d),[o,d]),Z.createElement(C0,{basename:r,children:i,location:f.location,navigationType:f.action,navigator:o})}var uh=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,nn=Z.forwardRef(function({onClick:i,discover:s="render",prefetch:u="none",relative:o,reloadDocument:f,replace:m,state:d,target:h,to:p,preventScrollReset:v,viewTransition:A,..._},y){let{basename:E}=Z.useContext(un),S=typeof p=="string"&&uh.test(p),T,x=!1;if(typeof p=="string"&&S&&(T=p,rh))try{let Y=new URL(window.location.href),ce=p.startsWith("//")?new URL(Y.protocol+p):new URL(p),Ae=Dn(ce.pathname,E);ce.origin===Y.origin&&Ae!=null?p=Ae+ce.search+ce.hash:x=!0}catch{an(!1,`<Link to="${p}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}let w=d0(p,{relative:o}),[J,O,D]=P0(u,_),I=nb(p,{replace:m,state:d,target:h,preventScrollReset:v,relative:o,viewTransition:A});function B(Y){i&&i(Y),Y.defaultPrevented||I(Y)}let te=Z.createElement("a",{..._,...D,href:T||w,onClick:x||f?i:B,ref:X0(y,O),target:h,"data-discover":!S&&s==="render"?"true":void 0});return J&&!S?Z.createElement(Z.Fragment,null,te,Z.createElement(Z0,{page:w})):te});nn.displayName="Link";var W0=Z.forwardRef(function({"aria-current":i="page",caseSensitive:s=!1,className:u="",end:o=!1,style:f,to:m,viewTransition:d,children:h,...p},v){let A=wi(m,{relative:p.relative}),_=Ln(),y=Z.useContext(rr),{navigator:E,basename:S}=Z.useContext(un),T=y!=null&&rb(A)&&d===!0,x=E.encodeLocation?E.encodeLocation(A).pathname:A.pathname,w=_.pathname,J=y&&y.navigation&&y.navigation.location?y.navigation.location.pathname:null;s||(w=w.toLowerCase(),J=J?J.toLowerCase():null,x=x.toLowerCase()),J&&S&&(J=Dn(J,S)||J);const O=x!=="/"&&x.endsWith("/")?x.length-1:x.length;let D=w===x||!o&&w.startsWith(x)&&w.charAt(O)==="/",I=J!=null&&(J===x||!o&&J.startsWith(x)&&J.charAt(x.length)==="/"),B={isActive:D,isPending:I,isTransitioning:T},te=D?i:void 0,Y;typeof u=="function"?Y=u(B):Y=[u,D?"active":null,I?"pending":null,T?"transitioning":null].filter(Boolean).join(" ");let ce=typeof f=="function"?f(B):f;return Z.createElement(nn,{...p,"aria-current":te,className:Y,ref:v,style:ce,to:m,viewTransition:d},typeof h=="function"?h(B):h)});W0.displayName="NavLink";var eb=Z.forwardRef(({discover:r="render",fetcherKey:i,navigate:s,reloadDocument:u,replace:o,state:f,method:m=Xl,action:d,onSubmit:h,relative:p,preventScrollReset:v,viewTransition:A,..._},y)=>{let E=ib(),S=lb(d,{relative:p}),T=m.toLowerCase()==="get"?"get":"post",x=typeof d=="string"&&uh.test(d),w=J=>{if(h&&h(J),J.defaultPrevented)return;J.preventDefault();let O=J.nativeEvent.submitter,D=O?.getAttribute("formmethod")||m;E(O||J.currentTarget,{fetcherKey:i,method:D,navigate:s,replace:o,state:f,relative:p,preventScrollReset:v,viewTransition:A})};return Z.createElement("form",{ref:y,method:T,action:S,onSubmit:u?h:w,..._,"data-discover":!x&&r==="render"?"true":void 0})});eb.displayName="Form";function tb(r){return`${r} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function oh(r){let i=Z.useContext(xs);return nt(i,tb(r)),i}function nb(r,{target:i,replace:s,state:u,preventScrollReset:o,relative:f,viewTransition:m}={}){let d=nh(),h=Ln(),p=wi(r,{relative:f});return Z.useCallback(v=>{if(z0(v,i)){v.preventDefault();let A=s!==void 0?s:Ti(h)===Ti(p);d(r,{replace:A,state:u,preventScrollReset:o,relative:f,viewTransition:m})}},[h,d,p,s,u,i,r,o,f,m])}var ab=0,sb=()=>`__${String(++ab)}__`;function ib(){let{router:r}=oh("useSubmit"),{basename:i}=Z.useContext(un),s=x0();return Z.useCallback(async(u,o={})=>{let{action:f,method:m,encType:d,formData:h,body:p}=k0(u,i);if(o.navigate===!1){let v=o.fetcherKey||sb();await r.fetch(v,s,o.action||f,{preventScrollReset:o.preventScrollReset,formData:h,body:p,formMethod:o.method||m,formEncType:o.encType||d,flushSync:o.flushSync})}else await r.navigate(o.action||f,{preventScrollReset:o.preventScrollReset,formData:h,body:p,formMethod:o.method||m,formEncType:o.encType||d,replace:o.replace,state:o.state,fromRouteId:s,flushSync:o.flushSync,viewTransition:o.viewTransition})},[r,i,s])}function lb(r,{relative:i}={}){let{basename:s}=Z.useContext(un),u=Z.useContext(on);nt(u,"useFormAction must be used inside a RouteContext");let[o]=u.matches.slice(-1),f={...wi(r||".",{relative:i})},m=Ln();if(r==null){f.search=m.search;let d=new URLSearchParams(f.search),h=d.getAll("index");if(h.some(v=>v==="")){d.delete("index"),h.filter(A=>A).forEach(A=>d.append("index",A));let v=d.toString();f.search=v?`?${v}`:""}}return(!r||r===".")&&o.route.index&&(f.search=f.search?f.search.replace(/^\?/,"?index&"):"?index"),s!=="/"&&(f.pathname=f.pathname==="/"?s:zn([s,f.pathname])),Ti(f)}function rb(r,{relative:i}={}){let s=Z.useContext(Wp);nt(s!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:u}=oh("useViewTransitionState"),o=wi(r,{relative:i});if(!s.isTransitioning)return!1;let f=Dn(s.currentLocation.pathname,u)||s.currentLocation.pathname,m=Dn(s.nextLocation.pathname,u)||s.nextLocation.pathname;return tr(o.pathname,m)!=null||tr(o.pathname,f)!=null}const ub="/seraphin%20stemcorp.png";var ch={color:void 0,size:void 0,className:void 0,style:void 0,attr:void 0},Ap=ca.createContext&&ca.createContext(ch),ob=["attr","size","title"];function cb(r,i){if(r==null)return{};var s,u,o=fb(r,i);if(Object.getOwnPropertySymbols){var f=Object.getOwnPropertySymbols(r);for(u=0;u<f.length;u++)s=f[u],i.indexOf(s)===-1&&{}.propertyIsEnumerable.call(r,s)&&(o[s]=r[s])}return o}function fb(r,i){if(r==null)return{};var s={};for(var u in r)if({}.hasOwnProperty.call(r,u)){if(i.indexOf(u)!==-1)continue;s[u]=r[u]}return s}function nr(){return nr=Object.assign?Object.assign.bind():function(r){for(var i=1;i<arguments.length;i++){var s=arguments[i];for(var u in s)({}).hasOwnProperty.call(s,u)&&(r[u]=s[u])}return r},nr.apply(null,arguments)}function bp(r,i){var s=Object.keys(r);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(r);i&&(u=u.filter(function(o){return Object.getOwnPropertyDescriptor(r,o).enumerable})),s.push.apply(s,u)}return s}function ar(r){for(var i=1;i<arguments.length;i++){var s=arguments[i]!=null?arguments[i]:{};i%2?bp(Object(s),!0).forEach(function(u){db(r,u,s[u])}):Object.getOwnPropertyDescriptors?Object.defineProperties(r,Object.getOwnPropertyDescriptors(s)):bp(Object(s)).forEach(function(u){Object.defineProperty(r,u,Object.getOwnPropertyDescriptor(s,u))})}return r}function db(r,i,s){return(i=mb(i))in r?Object.defineProperty(r,i,{value:s,enumerable:!0,configurable:!0,writable:!0}):r[i]=s,r}function mb(r){var i=pb(r,"string");return typeof i=="symbol"?i:i+""}function pb(r,i){if(typeof r!="object"||!r)return r;var s=r[Symbol.toPrimitive];if(s!==void 0){var u=s.call(r,i);if(typeof u!="object")return u;throw new TypeError("@@toPrimitive must return a primitive value.")}return(i==="string"?String:Number)(r)}function fh(r){return r&&r.map((i,s)=>ca.createElement(i.tag,ar({key:s},i.attr),fh(i.child)))}function _t(r){return i=>ca.createElement(hb,nr({attr:ar({},r.attr)},i),fh(r.child))}function hb(r){var i=s=>{var{attr:u,size:o,title:f}=r,m=cb(r,ob),d=o||s.size||"1em",h;return s.className&&(h=s.className),r.className&&(h=(h?h+" ":"")+r.className),ca.createElement("svg",nr({stroke:"currentColor",fill:"currentColor",strokeWidth:"0"},s.attr,u,m,{className:h,style:ar(ar({color:r.color||s.color},s.style),r.style),height:d,width:d,xmlns:"http://www.w3.org/2000/svg"}),f&&ca.createElement("title",null,f),r.children)};return Ap!==void 0?ca.createElement(Ap.Consumer,null,s=>i(s)):i(ch)}function gb(r){return _t({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M32 96v64h448V96H32zm0 128v64h448v-64H32zm0 128v64h448v-64H32z"},child:[]}]})(r)}const Ce=r=>typeof r=="string",yi=()=>{let r,i;const s=new Promise((u,o)=>{r=u,i=o});return s.resolve=r,s.reject=i,s},ji=r=>r==null?"":String(r),vb=r=>Ce(r)&&/^[A-Za-z0-9_@.-]{1,128}$/.test(r)&&!r.includes("..")&&!["__proto__","constructor","prototype"].includes(r),Vo=r=>r?.callbackApi??r?.constructor?.callbackApi,Ab=(r,i,s)=>{r.forEach(u=>{i[u]&&(s[u]=i[u])})},bb=/###/g,yp=r=>r&&r.includes("###")?r.replace(bb,"."):r,_p=r=>!r||typeof r!="object"&&typeof r!="function",xi=(r,i,s)=>{const u=Ce(i)?i.split("."):i;let o=0;for(;o<u.length-1;){if(_p(r))return{};const f=yp(u[o]);!r[f]&&s&&(r[f]=new s),Object.prototype.hasOwnProperty.call(r,f)?r=r[f]:r={},++o}return _p(r)?{}:{obj:r,k:yp(u[o])}},jp=(r,i,s)=>{const{obj:u,k:o}=xi(r,i,Object);if(u!==void 0&&!(Array.isArray(u)&&o==="length")||i.length===1){u[o]=s;return}let f=i[i.length-1],m=i.slice(0,i.length-1),d=xi(r,m,Object);for(;d.obj===void 0&&m.length;)f=`${m[m.length-1]}.${f}`,m=m.slice(0,m.length-1),d=xi(r,m,Object),d?.obj&&typeof d.obj[`${d.k}.${f}`]<"u"&&(d.obj=void 0);d.obj[`${d.k}.${f}`]=s},yb=(r,i,s,u)=>{const{obj:o,k:f}=xi(r,i,Object);(!Object.prototype.hasOwnProperty.call(o,f)||!o[f])&&(o[f]=[]),o[f].push(s)},sr=(r,i)=>{const{obj:s,k:u}=xi(r,i);if(s&&Object.prototype.hasOwnProperty.call(s,u))return s[u]},_b=(r,i,s)=>{const u=sr(r,s);return u!==void 0?u:sr(i,s)},Sp=r=>r===null||typeof r!="object"||r instanceof String,dh=(r,i,s)=>{for(const u in i)u!=="__proto__"&&u!=="constructor"&&(Object.prototype.hasOwnProperty.call(r,u)?Sp(r[u])||Sp(i[u])?s&&(r[u]=i[u]):dh(r[u],i[u],s):r[u]=i[u]);return r},ua=r=>r.replace(/[\-\[\]\/\{\}\(\)\*\+\?\.\\\^\$\|]/g,"\\$&"),jb={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},Sb=r=>Ce(r)?r.replace(/[&<>"']/g,i=>jb[i]):r;class xb{constructor(i){this.capacity=i,this.regExpMap=new Map,this.regExpQueue=[]}getRegExp(i){const s=this.regExpMap.get(i);if(s!==void 0)return s;const u=new RegExp(i);return this.regExpQueue.length===this.capacity&&this.regExpMap.delete(this.regExpQueue.shift()),this.regExpMap.set(i,u),this.regExpQueue.push(i),u}}const Eb=[" ",",","?","!",";"],Tb=new xb(20),qb=(r,i,s)=>{i=i||"",s=s||"";const u=Eb.filter(m=>!i.includes(m)&&!s.includes(m));if(u.length===0)return!0;const o=Tb.getRegExp(`(${u.map(m=>m==="?"?"\\?":m).join("|")})`);let f=!o.test(r);if(!f){const m=r.indexOf(s);m>0&&!o.test(r.substring(0,m))&&(f=!0)}return f},Yo=(r,i,s=".")=>{if(!r)return;if(r[i]||!s)return Object.prototype.hasOwnProperty.call(r,i)?r[i]:void 0;const u=i.split(s);let o=r;for(let f=0;f<u.length;){if(!o||typeof o!="object")return;let m,d="";for(let h=f;h<u.length;++h)if(h!==f&&(d+=s),d+=u[h],m=o[d],(typeof m=="function"||d==="__proto__")&&!Object.prototype.hasOwnProperty.call(o,d)&&(m=void 0),m!==void 0){if(["string","number","boolean"].includes(typeof m)&&h<u.length-1)continue;f+=h-f+1;break}o=m}return o},_s=r=>r?.replace(/_/g,"-"),Cb={type:"logger",log(r){this.output("log",r)},warn(r){this.output("warn",r)},error(r){this.output("error",r)},output(r,i){console?.[r]?.apply?.(console,i)}};class qi{constructor(i,s={}){this.init(i,s)}init(i,s={}){this.prefix=s.prefix||"i18next:",this.logger=i||Cb,this.options=s,this.debug=s.debug,this.seen=new Set}log(...i){return this.forward(i,"log","",!0)}warn(...i){return this.forward(i,"warn","",!0)}error(...i){return this.forward(i,"error","")}deprecate(...i){return this.forward(i,"warn","WARNING DEPRECATED: ",!0)}once(i,s,...u){return!this.debug||this.seen.has(i)||this.seen.size>=1e3?null:(this.seen.add(i),this[s](...u))}forward(i,s,u,o){return o&&!this.debug?null:(i=i.map(f=>Ce(f)?f.replace(/[\r\n\x00-\x1F\x7F]/g," "):f),Ce(i[0])&&(i[0]=`${u}${this.prefix} ${i[0]}`),this.logger[s](i))}create(i){return new qi(this.logger,{prefix:`${this.prefix}:${i}:`,...this.options})}clone(i){return i=i||this.options,i.prefix=i.prefix||this.prefix,new qi(this.logger,i)}}var Oa=new qi;const xp=new WeakSet;class or{constructor(){this.observers={}}on(i,s){return i.split(" ").forEach(u=>{this.observers[u]||(this.observers[u]=new Map);const o=this.observers[u].get(s)||0;this.observers[u].set(s,o+1)}),this}off(i,s){(typeof i=="string"?i.split(" "):[i]).forEach(u=>{if(this.observers[u]){if(!s){delete this.observers[u];return}this.observers[u].delete(s),xp.has(s)&&this.observers[u].forEach((o,f)=>{f.listener===s&&this.observers[u].delete(f)})}})}once(i,s){const u=(...o)=>{this.off(i,u),s(...o)};return u.listener=s,xp.add(s),this.on(i,u),this}emit(i,...s){this.observers[i]&&Array.from(this.observers[i].entries()).forEach(([o,f])=>{for(let m=0;m<f;m++)o(...s)}),this.observers["*"]&&Array.from(this.observers["*"].entries()).forEach(([o,f])=>{for(let m=0;m<f;m++)o(i,...s)})}}const Ep=new WeakSet,zo=(r,...i)=>{if(i.some(s=>!Ce(s)))throw new TypeError(`${r}: pass language, namespace${r==="addResource"?" and key":""} as separate strings; the dotted form ('en.translation.key') was removed in i18next v27`)};class Tp extends or{constructor(i,s={ns:["translation"],defaultNS:"translation"},u=Oa){super(),this.data=i||{},this.options=s,this.logger=u.create("resourceStore"),this.options.keySeparator===void 0&&(this.options.keySeparator="."),this.options.ignoreJSONStructure===void 0&&(this.options.ignoreJSONStructure=!0)}addNamespaces(i){this.options.ns.includes(i)||this.options.ns.push(i)}removeNamespaces(i){const s=this.options.ns.indexOf(i);s>-1&&this.options.ns.splice(s,1)}getResource(i,s,u,o={}){const f=o.keySeparator!==void 0?o.keySeparator:this.options.keySeparator,m=o.ignoreJSONStructure!==void 0?o.ignoreJSONStructure:this.options.ignoreJSONStructure,d=[i,s];u&&(Array.isArray(u)?d.push(...u):Ce(u)&&f?d.push(...u.split(f)):d.push(u));const h=sr(this.data,d);return h!=null||!m||!Ce(u)?h:Yo(this.data?.[i]?.[s],u,f)}addResource(i,s,u,o,f={silent:!1}){zo("addResource",i,s,u);const m=f.keySeparator!==void 0?f.keySeparator:this.options.keySeparator;let d=[i,s];u&&(d=d.concat(m?u.split(m):u)),this.addNamespaces(s),jp(this.data,d,o),f.silent||this.emit("added",i,s,u,o)}addResources(i,s,u,o={silent:!1}){zo("addResources",i,s),Object.keys(u||{}).forEach(f=>{f==="__proto__"||f==="constructor"||this.addResource(i,s,f,u[f],{silent:!0})}),o.silent||this.emit("added",i,s,u)}addResourceBundle(i,s,u,o,f,m={silent:!1,skipCopy:!1}){zo("addResourceBundle",i,s);const d=[i,s];this.addNamespaces(s);let h=sr(this.data,d)||{};m.skipCopy||(u=JSON.parse(JSON.stringify(u))),o?dh(h,u,f):h={...h,...u},jp(this.data,d,h),m.silent||this.emit("added",i,s,u)}removeResourceBundle(i,s){this.hasResourceBundle(i,s)&&delete this.data[i][s],this.removeNamespaces(s),this.emit("removed",i,s)}hasResourceBundle(i,s){return this.getResource(i,s)!==void 0}getResourceBundle(i,s){return s||(s=this.options.defaultNS),this.getResource(i,s)}getDataByLanguage(i){return this.data[i]}hasLanguageSomeTranslations(i){const s=this.getDataByLanguage(i);return!!(s&&Object.keys(s)||[]).find(o=>{const f=s[o];return Ep.has(f)?!0:!f||Object.keys(f).length===0?!1:(typeof f=="object"&&Ep.add(f),!0)})}toJSON(){return this.data}}const mh=Symbol("i18next/PATH_KEY");function wb(){const r=[],i=Object.create(null);let s;return i.get=(u,o)=>(s?.revoke?.(),o===mh?r:(r.push(o),s=Proxy.revocable(u,i),s.proxy)),Proxy.revocable(Object.create(null),i).proxy}function Ra(r,i){const{[mh]:s}=r(wb()),u=i?.keySeparator||".",o=i?.nsSeparator??":",f=i?.enableSelector==="strict";if(s.length>1&&o){const m=i?.ns,d=f?Array.isArray(m)?m:m?[m]:null:Array.isArray(m)?m:null;if(d&&(f?d:d.length>1?d.slice(1):[]).includes(s[0]))return`${s[0]}${o}${s.slice(1).join(u)}`}return s.join(u)}const qp=r=>r===0||typeof r=="bigint"&&!r,Ql=r=>!Ce(r)&&typeof r!="boolean"&&typeof r!="number";class ir extends or{constructor(i,s={}){super(),Ab(["resourceStore","languageUtils","pluralResolver","interpolator","backendConnector","i18nFormat","utils","postProcessors"],i,this),this.options=s,this.options.keySeparator===void 0&&(this.options.keySeparator="."),this.logger=(i.logger||Oa).create("translator"),this.checkedLoadedFor={}}changeLanguage(i){i&&(this.language=i)}exists(i,s={interpolation:{}}){const u={...s};if(i==null)return!1;const o=this.resolve(i,u);if(o?.res===void 0)return!1;const f=Ql(o.res);return!(u.returnObjects===!1&&f)}extractFromKey(i,s){let u=s.nsSeparator!==void 0?s.nsSeparator:this.options.nsSeparator;u===void 0&&(u=":");const o=s.keySeparator!==void 0?s.keySeparator:this.options.keySeparator;let f=s.ns||this.options.defaultNS||[];const m=u&&i.includes(u),d=m&&!this.options.userDefinedKeySeparator&&!s.keySeparator&&!this.options.userDefinedNsSeparator&&!s.nsSeparator&&!qb(i,u,o);if(m&&!d){const h=i.match(this.interpolator.nestingRegexp);if(h&&h.length>0)return{key:i,namespaces:Ce(f)?[f]:f};const p=i.split(u);(u!==o||u===o&&this.options.ns.includes(p[0]))&&(f=p.shift()),i=p.join(o===!1?u:o)}return{key:i,namespaces:Ce(f)?[f]:f}}translate(i,s,u){let o=typeof s=="object"?{...s}:s;if(typeof o!="object"&&this.options.overloadTranslationOptionHandler&&(o=this.options.overloadTranslationOptionHandler(arguments)),typeof o=="object"&&(o={...o}),o||(o={}),i==null)return"";typeof i=="function"&&(i=Ra(i,{...this.options,...o})),Array.isArray(i)||(i=[String(i)]),i=i.map(me=>typeof me=="function"?Ra(me,{...this.options,...o}):String(me));const f=o.returnDetails!==void 0?o.returnDetails:this.options.returnDetails,m=o.keySeparator!==void 0?o.keySeparator:this.options.keySeparator,{key:d,namespaces:h}=this.extractFromKey(i[i.length-1],o),p=h[h.length-1];let v=o.nsSeparator!==void 0?o.nsSeparator:this.options.nsSeparator;v===void 0&&(v=":");const A=o.lng||this.language,_=o.appendNamespaceToCIMode||this.options.appendNamespaceToCIMode;if(A?.toLowerCase()==="cimode")return _?f?{res:`${p}${v}${d}`,usedKey:d,exactUsedKey:d,usedLng:A,usedNS:p,usedParams:this.getUsedParamsDetails(o)}:`${p}${v}${d}`:f?{res:d,usedKey:d,exactUsedKey:d,usedLng:A,usedNS:p,usedParams:this.getUsedParamsDetails(o)}:d;const y=this.resolve(i,o);let E=y?.res;const S=y?.usedKey||d,T=y?.exactUsedKey||d,x=["[object Number]","[object Function]","[object RegExp]"],w=o.joinArrays!==void 0?o.joinArrays:this.options.joinArrays,J=!this.i18nFormat||this.i18nFormat.handleAsObject,O=o.count!==void 0&&!Ce(o.count),D=ir.hasDefaultValue(o),I=O?this.pluralResolver.getSuffix(A,o.count,o):"",B=o.ordinal&&O?this.pluralResolver.getSuffix(A,o.count,{ordinal:!1}):"",te=O&&!o.ordinal&&qp(o.count),Y=this.options.pluralSeparator,ce=o.defaultValue??(O?o[`defaultValue${o.ordinal?`${Y}ordinal${Y}`:Y}other`]:void 0),Ae=o[`defaultValue${I}`]??o[`defaultValue${B}`]??ce,L=(te?o[`defaultValue${Y}zero`]:void 0)??Ae;let $=E;J&&!E&&D&&($=L);const j=Ql($),le=Object.prototype.toString.apply($),F=J&&$&&j&&!x.includes(le)&&!(Ce(w)&&Array.isArray($)),G=F&&!o.returnObjects&&!this.options.returnObjects;if(G&&this.options.returnedObjectHandler){const me=this.options.returnedObjectHandler(S,$,{...o,ns:h});return f?(y.res=me,y.usedParams=this.getUsedParamsDetails(o),y):me}if(G&&this.logger.warn("accessing an object - but returnObjects options is not enabled!"),F&&!G){if(m){const me=Array.isArray($),se=me?[]:{},be=me?T:S;for(const C in $)if(Object.prototype.hasOwnProperty.call($,C)){const R=`${be}${m}${C}`;D&&!E?se[C]=this.translate(R,{...o,defaultValue:Ql(L)?L[C]:void 0,joinArrays:!1,ns:h}):se[C]=this.translate(R,{...o,joinArrays:!1,ns:h}),se[C]===R&&(se[C]=$[C])}E=se}}else if(J&&Ce(w)&&Array.isArray(E))E=E.join(w),E&&(E=this.extendTranslation(E,i,o,y,u));else{let me=!1,se=!1;G&&(E=void 0),!this.isValidLookup(E)&&D&&!(G&&Ql(L))&&(me=!0,E=L),!this.isValidLookup(E)&&!(me&&E==="")&&(se=!0,E=d);const C=(o.missingKeyNoValueFallbackToKey||this.options.missingKeyNoValueFallbackToKey)&&se?void 0:E,R=D&&L!==E&&this.options.updateMissing;if(!G&&(se||me||R)){if(this.logger.log(R?"updateKey":"missingKey",A,p,O&&!R?`${d}${this.pluralResolver.getSuffix(A,o.count,o)}`:d,R?L:E),m&&this.logger.debug){const ye=this.resolve(d,{...o,keySeparator:!1});ye&&ye.res&&this.logger.warn("Seems the loaded translations were in flat JSON format instead of nested. Either set keySeparator: false on init or make sure your translations are published in nested format.")}let ae=[];const ne=this.languageUtils.getFallbackCodes(this.options.fallbackLng,o.lng||this.language);if(this.options.saveMissingTo==="fallback"&&ne&&ne[0])for(let ye=0;ye<ne.length;ye++)ae.push(ne[ye]);else this.options.saveMissingTo==="all"?ae=this.languageUtils.toResolveHierarchy(o.lng||this.language):ae.push(o.lng||this.language);const re=(ye,Ee,xe)=>{const Se=D&&xe!==E?xe:C;this.options.missingKeyHandler?this.options.missingKeyHandler(ye,p,Ee,Se,R,o):this.backendConnector?.saveMissing&&this.backendConnector.saveMissing(ye,p,Ee,Se,R,o,void 0,this.utils?.hasLoadedNamespace),this.emit("missingKey",ye,p,Ee,E)};this.options.saveMissing&&(this.options.saveMissingPlurals&&O?ae.forEach(ye=>{const Ee=this.pluralResolver.getSuffixes(ye,o),xe=o[`defaultValue${Y}zero`];te&&xe!==void 0&&xe!==null&&!Ee.includes(`${Y}zero`)&&Ee.push(`${Y}zero`),Ee.forEach(Se=>{re([ye],d+Se,o[`defaultValue${Se}`]??(Se===I?Ae:ce)??L)})}):re(ae,d,L))}E=this.extendTranslation(E,i,o,y,u),se&&E===d&&this.options.appendNamespaceToMissingKey&&(E=`${p}${v}${d}`),(se||me)&&this.options.parseMissingKeyHandler&&(E=this.options.parseMissingKeyHandler(this.options.appendNamespaceToMissingKey?`${p}${v}${d}`:d,me?E:void 0,o))}return f?(y.res=E,y.usedParams=this.getUsedParamsDetails(o),y):E}extendTranslation(i,s,u,o,f){if(this.i18nFormat?.parse)i=this.i18nFormat.parse(i,{...this.options.interpolation.defaultVariables,...u},u.lng||this.language||o.usedLng,o.usedNS,o.usedKey,{resolved:o});else if(!u.skipInterpolation){u.interpolation&&this.interpolator.init({...u,interpolation:{...this.options.interpolation,...u.interpolation}});const h=Ce(i)&&(u?.interpolation?.skipOnVariables!==void 0?u.interpolation.skipOnVariables:this.options.interpolation.skipOnVariables);let p;if(h){const A=i.includes(this.interpolator.nestingPrefixText)?i.match(this.interpolator.nestingRegexp):null;p=A&&A.length}let v=u.replace&&!Ce(u.replace)?u.replace:u;if(this.options.interpolation.defaultVariables&&(v={...this.options.interpolation.defaultVariables,...v}),i=this.interpolator.interpolate(i,v,u.lng||this.language||o.usedLng,u),h){const A=i.includes(this.interpolator.nestingPrefixText)?i.match(this.interpolator.nestingRegexp):null,_=A&&A.length;p<_&&(u.nest=!1)}!u.lng&&o&&o.res&&(u.lng=this.language||o.usedLng),u.nest!==!1&&(i=this.interpolator.nest(i,(...A)=>f?.[0]===A[0]&&!u.context?(this.logger.warn(`It seems you are nesting recursively key: ${A[0]} in key: ${s[0]}`),null):this.translate(...A,s),u)),u.interpolation&&this.interpolator.reset()}const m=u.postProcess||this.options.postProcess,d=Ce(m)?[m]:m;if(i!=null&&d?.length&&u.applyPostProcessor!==!1){const h=this.options?.postProcessPassResolved?{i18nResolved:{...o,usedParams:this.getUsedParamsDetails(u)},...u}:u;d.forEach(p=>{const v=this.postProcessors?.[p];if(!v){this.logger.once(`postProcess:${p}`,"warn",`postProcess: '${p}' is not registered on this i18next instance; call use() with it on this instance`);return}i=v.process(i,s,h,this)??i})}return i}resolve(i,s={}){let u,o,f,m,d;return Ce(i)&&(i=[i]),Array.isArray(i)&&(i=i.map(h=>typeof h=="function"?Ra(h,{...this.options,...s}):h)),i.forEach(h=>{if(this.isValidLookup(u))return;const p=this.extractFromKey(h,s),v=p.key;o=v;let A=p.namespaces;this.options.fallbackNS&&(A=A.concat(this.options.fallbackNS));const _=s.count!==void 0&&!Ce(s.count),y=_&&!s.ordinal&&qp(s.count),E=s.context!==void 0&&(Ce(s.context)||typeof s.context=="number")&&s.context!=="",S=s.lngs?s.lngs:this.languageUtils.toResolveHierarchy(s.lng||this.language,s.fallbackLng);A.forEach(T=>{this.isValidLookup(u)||(d=T,!this.checkedLoadedFor[`${S[0]}-${T}`]&&this.utils?.hasLoadedNamespace&&!this.utils?.hasLoadedNamespace(d)&&(this.checkedLoadedFor[`${S[0]}-${T}`]=!0,this.logger.warn(`key "${o}" for languages "${S.join(", ")}" won't get resolved as namespace "${d}" was not yet loaded`,"This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!")),S.forEach(x=>{if(this.isValidLookup(u))return;m=x;const w=[v];if(this.i18nFormat?.addLookupKeys)this.i18nFormat.addLookupKeys(w,v,x,T,s);else{let O;_&&(O=this.pluralResolver.getSuffix(x,s.count,s));const D=`${this.options.pluralSeparator}zero`,I=`${this.options.pluralSeparator}ordinal${this.options.pluralSeparator}`;if(_&&(s.ordinal&&O.startsWith(I)&&w.push(v+O.replace(I,this.options.pluralSeparator)),w.push(v+O),y&&w.push(v+D)),E){const B=`${v}${this.options.contextSeparator||"_"}${s.context}`;w.push(B),_&&(s.ordinal&&O.startsWith(I)&&w.push(B+O.replace(I,this.options.pluralSeparator)),w.push(B+O),y&&w.push(B+D))}if(_){const B=`${s.ordinal?I:this.options.pluralSeparator}other`;O!==B&&(E&&w.unshift(`${v}${this.options.contextSeparator||"_"}${s.context}${B}`),w.unshift(v+B))}}let J;for(;J=w.pop();)this.isValidLookup(u)||(f=J,u=this.getResource(x,T,J,s))}))})}),{res:u,usedKey:o,exactUsedKey:f,usedLng:m,usedNS:d}}isValidLookup(i){return i!==void 0&&!(!this.options.returnNull&&i===null)&&!(!this.options.returnEmptyString&&i==="")}getResource(i,s,u,o={}){return this.i18nFormat?.getResource?this.i18nFormat.getResource(i,s,u,o):this.resourceStore.getResource(i,s,u,o)}getUsedParamsDetails(i={}){const s=["defaultValue","ordinal","context","replace","lng","lngs","fallbackLng","ns","keySeparator","nsSeparator","returnObjects","returnDetails","joinArrays","postProcess","interpolation"],u=i.replace&&!Ce(i.replace);let o=u?i.replace:i;if(u&&typeof i.count<"u"&&(o={...o,count:i.count}),this.options.interpolation.defaultVariables&&(o={...this.options.interpolation.defaultVariables,...o}),!u){o={...o};for(const f of s)delete o[f]}return o}static hasDefaultValue(i){const s="defaultValue";for(const u in i)if(Object.prototype.hasOwnProperty.call(i,u)&&u.startsWith(s)&&i[u]!==void 0)return!0;return!1}}class Cp{constructor(i,s=Oa){this.options=i,this.supportedLngs=this.options.supportedLngs||!1,this.logger=s.create("languageUtils"),this.resolveHierarchyCache={},this.formattedCodes=new Map}clearCache(){this.resolveHierarchyCache={},this.formattedCodes.clear()}getScriptPartFromCode(i){if(i=_s(i),!i||!i.includes("-"))return null;const s=i.split("-");return s.length===2||(s.pop(),s[s.length-1].toLowerCase()==="x")?null:this.formatLanguageCode(s.join("-"))}getLanguagePartFromCode(i){if(i=_s(i),!i)return i;if(!i.includes("-"))return this.formatLanguageCode(i);const s=i.split("-");return this.formatLanguageCode(s[0])}formatLanguageCode(i){if(!Ce(i))return i;let s=this.formattedCodes.get(i);return s!==void 0||(s=this.formatUncached(i),this.formattedCodes.size>=1e3&&this.formattedCodes.clear(),this.formattedCodes.set(i,s)),s}formatUncached(i){const s=i.includes("-");if(s||this.options.cleanCode!==!1){let u;try{u=Intl.getCanonicalLocales(i)[0]}catch{}if(u&&(s||u.toLowerCase()===i.toLowerCase()))return this.options.lowerCaseLng?u.toLowerCase():u;if(u)return i.toLowerCase()}return this.options.lowerCaseLng||this.options.cleanCode&&!s?i.toLowerCase():i}isSupportedCode(i){if((this.options.load==="languageOnly"||this.options.nonExplicitSupportedLngs)&&(i=this.getLanguagePartFromCode(i)),!this.supportedLngs||!this.supportedLngs.length)return!0;if(!Array.isArray(this.supportedLngs))return this.supportedLngs.includes(i);const s=this.formatLanguageCode(i);return this.supportedLngs.some(u=>this.formatLanguageCode(u)===s)}getBestMatchFromCodes(i){if(!i)return null;let s;return i.forEach(u=>{if(s)return;const o=this.formatLanguageCode(u);(!this.options.supportedLngs||this.isSupportedCode(o))&&(s=o)}),!s&&this.options.supportedLngs&&i.forEach(u=>{if(s)return;const o=this.getScriptPartFromCode(u);if(this.isSupportedCode(o))return s=o;const f=this.getLanguagePartFromCode(u);if(this.isSupportedCode(f))return s=f;s=this.options.supportedLngs.map(m=>this.formatLanguageCode(m)).find(m=>m===f?!0:!m.includes("-")&&!f.includes("-")?!1:!!(m.includes("-")&&!f.includes("-")&&m.slice(0,m.indexOf("-"))===f))}),s||(s=this.getFallbackCodes(this.options.fallbackLng)[0]),s}getFallbackCodes(i,s){if(!i)return[];if(typeof i=="function"&&(i=i(s)),Ce(i)&&(i=[i]),Array.isArray(i))return i;const u=f=>Object.prototype.hasOwnProperty.call(i,f)?i[f]:void 0;if(!s)return u("default")||[];let o=u(s);return o||(o=u(this.getScriptPartFromCode(s))),o||(o=u(this.formatLanguageCode(s))),o||(o=u(this.getLanguagePartFromCode(s))),o||(o=u("default")),o||[]}toResolveHierarchy(i,s){const u=this.options.fallbackLng,o=Array.isArray(u)?u.join("|"):u;o!==this._cachedFallbackLng&&(this.resolveHierarchyCache={},this._cachedFallbackLng=o);const f=s===void 0||s===!1||Ce(s),m=s===void 0&&typeof this.options.fallbackLng=="function",d=Ce(i)&&f&&!m;let h=null;if(d){let _;s===void 0?_="undefined":s===!1?_="boolean:false":_=`string:${s}`,h=`${i.length}:${i}|${_}`}if(h!==null){const _=this.resolveHierarchyCache[h];if(_!==void 0)return _.slice()}const p=this.getFallbackCodes((s===!1?[]:s)||this.options.fallbackLng||[],i),v=[],A=_=>{_&&(this.isSupportedCode(_)?v.push(_):this.logger.warn(`rejecting language code not found in supportedLngs: ${_}`))};return Ce(i)&&(i.includes("-")||i.includes("_"))?(this.options.load!=="languageOnly"&&A(this.formatLanguageCode(i)),this.options.load!=="languageOnly"&&this.options.load!=="currentOnly"&&A(this.getScriptPartFromCode(i)),this.options.load!=="currentOnly"&&A(this.getLanguagePartFromCode(i))):Ce(i)&&A(this.formatLanguageCode(i)),p.forEach(_=>{const y=this.formatLanguageCode(_);v.includes(y)||A(y)}),h!==null?(Object.keys(this.resolveHierarchyCache).length>=1e3&&(this.resolveHierarchyCache={}),this.resolveHierarchyCache[h]=v,v.slice()):v}}const wp={zero:0,one:1,two:2,few:3,many:4,other:5},Jp={select:r=>r===1?"one":"other",resolvedOptions:()=>({pluralCategories:["one","other"]})};class Jb{constructor(i,s={},u=Oa){this.languageUtils=i,this.options=s,this.logger=u.create("pluralResolver"),this.pluralRulesCache={}}clearCache(){this.pluralRulesCache={}}getRule(i,s={}){const u=_s(i==="dev"?"en":i),o=s.ordinal?"ordinal":"cardinal",f=JSON.stringify({cleanedCode:u,type:o});if(f in this.pluralRulesCache)return this.pluralRulesCache[f];let m;try{m=new Intl.PluralRules(u,{type:o})}catch{if(typeof Intl>"u")return this.logger.error("No Intl support, please use an Intl polyfill!"),Jp;if(!i.match(/-|_/))return Jp;const h=this.languageUtils.getLanguagePartFromCode(i);m=this.getRule(h,s)}return Object.keys(this.pluralRulesCache).length>=1e3&&(this.pluralRulesCache={}),this.pluralRulesCache[f]=m,m}needsPlural(i,s={}){let u=this.getRule(i,s);return u||(u=this.getRule("dev",s)),u?.resolvedOptions().pluralCategories.length>1}getPluralFormsOfKey(i,s,u={}){return this.getSuffixes(i,u).map(o=>`${s}${o}`)}getSuffixes(i,s={}){let u=this.getRule(i,s);return u||(u=this.getRule("dev",s)),u?u.resolvedOptions().pluralCategories.sort((o,f)=>wp[o]-wp[f]).map(o=>`${this.options.prepend}${s.ordinal?`ordinal${this.options.prepend}`:""}${o}`):[]}getSuffix(i,s,u={}){const o=this.getRule(i,u);if(o){const f=typeof s=="bigint"?Number(s):s;return`${this.options.prepend}${u.ordinal?`ordinal${this.options.prepend}`:""}${o.select(f)}`}return this.logger.warn(`no plural rule found for: ${i}`),this.getSuffix("dev",s,u)}}const Mp=(r,i,s,u=".",o=!0)=>{let f=_b(r,i,s);return f==null&&o&&Ce(s)&&(f=Yo(r,s,u),f===void 0&&(f=Yo(i,s,u))),f},Rp=r=>ji(r).replace(/["'\\&<>\u0000-\u001f]/g,i=>`\\u${i.charCodeAt(0).toString(16).padStart(4,"0")}`);class Op{constructor(i={},s=Oa){this.logger=s.create("interpolator"),this.options=i,this.format=i?.interpolation?.format||(u=>u),this.init(i)}init(i={}){i.interpolation||(i.interpolation={escapeValue:!0});const{escape:s,escapeValue:u,useRawValueToEscape:o,prefix:f,suffix:m,formatSeparator:d,unescapeSuffix:h,unescapePrefix:p,nestingPrefix:v,nestingSuffix:A,nestingOptionsSeparator:_,maxReplaces:y,alwaysFormat:E}=i.interpolation;this.escape=s!==void 0?s:Sb,this.escapeValue=u!==void 0?u:!0,this.useRawValueToEscape=o!==void 0?o:!1,this.prefix=f?ua(f):"{{",this.suffix=m?ua(m):"}}",this.formatSeparator=d||",",this.unescapePrefix=h?"":p?ua(p):"-",this.unescapeSuffix=this.unescapePrefix?"":h?ua(h):"",this.prefixText=f||"{{",this.nestingPrefixText=v||"$t(",this.nestingPrefix=ua(v||"$t("),this.nestingSuffix=ua(A||")"),this.nestingOptionsSeparator=_||",",this.maxReplaces=y||1e3,this.alwaysFormat=E!==void 0?E:!1,this.resetRegExp()}reset(){this.options&&this.init(this.options)}resetRegExp(){const i=(s,u)=>s?.source===u?(s.lastIndex=0,s):new RegExp(u,"g");this.regexp=i(this.regexp,`${this.prefix}(.+?)${this.suffix}`),this.regexpUnescape=i(this.regexpUnescape,`${this.prefix}${this.unescapePrefix}(.+?)${this.unescapeSuffix}${this.suffix}`),this.nestingRegexp=i(this.nestingRegexp,`${this.nestingPrefix}((?:[^()"']|"[^"]*"|'[^']*'|\\((?:[^()"']|"[^"]*"|'[^']*')*\\))*?)${this.nestingSuffix}`)}interpolate(i,s,u,o,f){let m,d,h;const p=i,v=this.options&&this.options.interpolation&&this.options.interpolation.defaultVariables||{},A=x=>{if(!x.includes(this.formatSeparator)){const D=Mp(s,v,x,this.options.keySeparator,this.options.ignoreJSONStructure);return this.alwaysFormat?this.format(D,void 0,u,{...o,...s,interpolationkey:x}):D}const w=x.split(this.formatSeparator),J=w.shift().trim(),O=w.join(this.formatSeparator).trim();return this.format(Mp(s,v,J,this.options.keySeparator,this.options.ignoreJSONStructure),O,u,{...o,...s,interpolationkey:J})};this.resetRegExp(),typeof i=="string"&&/\$t\([^)]*\{[^}]*\{\{-/.test(i)&&this.logger.warn("nesting options string contains a variable inserted unescaped with {{- }}: if its value is attacker-controlled it can inject additional nesting options (e.g. redirect lng/ns). Use {{var}} there, which is escaped for the options, or sanitise untrusted input before passing it to t().");const _=o?.missingInterpolationHandler||this.options.missingInterpolationHandler,y=o?.interpolation?.skipOnVariables!==void 0?o.interpolation.skipOnVariables:this.options.interpolation.skipOnVariables;if(Ce(i)&&!i.includes(this.prefixText))return i;if(!f&&(f=x=>this.escapeValue?this.escape(x):x,Ce(i)&&i.includes(this.nestingPrefixText))){const x=new RegExp(this.nestingRegexp),w=new RegExp(`${ua(this.nestingOptionsSeparator)}[ ]*{`);let J="",O=0,D;for(;D=x.exec(i);){const I=D.index+this.nestingPrefixText.length,B=w.exec(D[1]),te=B?I+B.index+B[0].length-1:-1,Y=I+D[1].lastIndexOf("}")+1;te!==-1&&Y>te&&!i.startsWith(this.prefixText,te)&&(J+=this.interpolate(i.slice(O,te),s,u,o,f)+i.slice(te,Y),O=Y)}if(O)return J+this.interpolate(i.slice(O),s,u,o,f)}const E=[{regex:this.regexpUnescape,safeValue:x=>x},{regex:this.regexp,safeValue:f}],S=[];let T=0;return E.forEach(x=>{for(h=0;m=x.regex.exec(i);){const w=m.index-T,J=S.find(([I,B])=>w>=I&&w<B);if(J){x.regex.lastIndex=J[1]+T;continue}const O=m[1].trim();if(d=A(O),d===void 0)if(typeof _=="function"){const I=_(i,m,o);d=Ce(I)?I:""}else if(o&&Object.prototype.hasOwnProperty.call(o,O.split(this.formatSeparator)[0].trim()))d="";else if(y){this.logger.debug&&this.logger.once(`${p}\0${m[0]}`,"warn",`missed to pass in variable ${O} for interpolating ${p}`),d=m[0];continue}else this.logger.warn(`missed to pass in variable ${O} for interpolating ${i}`),d="";else!Ce(d)&&!this.useRawValueToEscape&&(d=ji(d));const D=ji(x.safeValue(d));if(i=i.slice(0,m.index)+D+i.slice(m.index+m[0].length),y?(x.regex===this.regexpUnescape?S.push([m.index,m.index+D.length]):T+=D.length-m[0].length,x.regex.lastIndex+=D.length,x.regex.lastIndex-=m[0].length):x.regex.lastIndex=0,h++,h>=this.maxReplaces)break}}),i}nest(i,s,u={}){let o,f,m;const d=(A,_)=>{const y=this.nestingOptionsSeparator;if(!A.includes(y))return A;const E=A.split(new RegExp(`${ua(y)}[ ]*{`)),S=`{${E[1]}`;A=E[0];let T;const x=w=>{T=this.interpolate(S,_,u.lng,u,w);const J=T.match(/'/g),O=T.match(/"/g);return((J?.length??0)%2===0&&!O||(O?.length??0)%2!==0)&&(T=T.replace(/'/g,'"')),JSON.parse(T)};try{const w=x(Rp),J=this.escapeValue?Object.keys(w).filter(O=>O.startsWith("defaultValue")||O==="joinArrays"):[];if(J.length){const O=x(D=>Rp(this.escape(D)));J.forEach(D=>{w[D]=O[D]})}m=_?{..._,...w}:w}catch(w){return this.logger.warn(`failed parsing options string in nesting for key ${A}`,w),`${A}${y}${T}`}return m.defaultValue&&m.defaultValue.includes(this.prefix)&&delete m.defaultValue,A};if(Ce(i)&&!i.includes(this.nestingPrefixText))return i;const h=new RegExp(this.nestingRegexp);let p="",v=0;for(;o=h.exec(i);){let A=[];m={...u},m=m.replace&&!Ce(m.replace)?m.replace:m,m.applyPostProcessor=!1,delete m.defaultValue;const _=/{.*}/s.test(o[1])?o[1].lastIndexOf("}")+1:o[1].indexOf(this.formatSeparator);if(_!==-1&&(A=o[1].slice(_).split(this.formatSeparator).map(y=>y.trim()).filter(Boolean),o[1]=o[1].slice(0,_)),f=s(d.call(this,o[1].trim(),m),m),f&&o[0]===i&&!Ce(f))return f;Ce(f)||(f=ji(f)),f||(this.logger.warn(`missed to resolve ${o[1]} for nesting ${i}`),f=""),A.length&&(f=A.reduce((y,E)=>this.format(y,E,u.lng,{...u,interpolationkey:o[1].trim()}),f.trim())),p+=i.slice(v,o.index)+ji(f),v=h.lastIndex,this.regexp.lastIndex=0}return v?p+i.slice(v):i}}const Mb=r=>{let i=r.toLowerCase().trim();const s={};if(r.includes("(")){const u=r.split("(");i=u[0].toLowerCase().trim();const o=u[1].slice(0,-1);i==="currency"&&!o.includes(":")?s.currency||(s.currency=o.trim()):i==="relativetime"&&!o.includes(":")?s.range||(s.range=o.trim()):o.split(";").forEach(m=>{if(m){const[d,...h]=m.split(":"),p=h.join(":").trim().replace(/^'+|'+$/g,""),v=d.trim();s[v]||(s[v]=p),p==="false"&&(s[v]=!1),p==="true"&&(s[v]=!0),!isNaN(p)&&p.trim()!==""&&(s[v]=parseFloat(p))}})}return{formatName:i,formatOptions:s}},Rb=1e3,zp=r=>{const i=new Map;return(s,u,o)=>{let f=o;o&&o.interpolationkey&&o.formatParams&&o.formatParams[o.interpolationkey]&&o[o.interpolationkey]&&(f={...f,[o.interpolationkey]:void 0});let m;try{m=u+JSON.stringify(f)}catch{return r(_s(u),o)(s)}let d=i.get(m);return d||(d=r(_s(u),o),i.size>=Rb&&i.delete(i.keys().next().value),i.set(m,d)),d(s)}},Ob=r=>(i,s,u)=>r(_s(s),u)(i);class zb{constructor(i={}){this.logger=Oa.create("formatter"),this.options=i,this.init(i)}init(i,s={interpolation:{}}){i?.logger?.create&&(this.logger=i.logger.create("formatter")),this.formatSeparator=s.interpolation.formatSeparator||",";const u=s.cacheInBuiltFormats?zp:Ob;this.formats={number:u((o,f)=>{const m=new Intl.NumberFormat(o,{...f});return d=>m.format(d)}),currency:u((o,f)=>{const m=new Intl.NumberFormat(o,{...f,style:"currency"});return d=>m.format(d)}),datetime:u((o,f)=>{const m=new Intl.DateTimeFormat(o,{...f});return d=>m.format(d)}),relativetime:u((o,f)=>{const m=new Intl.RelativeTimeFormat(o,{...f});return d=>m.format(d,f.range||"day")}),list:u((o,f)=>{const m=new Intl.ListFormat(o,{...f});return d=>m.format(d)})}}add(i,s){this.formats[i.toLowerCase().trim()]=s}addCached(i,s){this.formats[i.toLowerCase().trim()]=zp(s)}format(i,s,u,o={}){if(!s||i==null)return i;const f=s.split(this.formatSeparator),m=[];for(let h=0;h<f.length;h++){let p=f[h];for(;p.indexOf("(")>-1&&!p.includes(")")&&h+1<f.length;)p=`${p}${this.formatSeparator}${f[++h]}`;m.push(p)}return m.reduce((h,p)=>{const{formatName:v,formatOptions:A}=Mb(p);if(this.formats[v]){let _=h;try{const y=o?.formatParams?.[o.interpolationkey]||{},E=y.locale||y.lng||o.locale||o.lng||u;_=this.formats[v](h,E,{...A,...o,...y})}catch(y){this.logger.warn(y)}return _}else this.logger.warn(`there was no format function for ${v}`);return h},i)}}const Db=1e3,Lb=(r,i)=>{r.pending[i]!==void 0&&(delete r.pending[i],r.pendingCount--)};class kb extends or{constructor(i,s,u,o={}){super(),this.backend=i,this.store=s,this.services=u,this.languageUtils=u.languageUtils,this.options=o,this.logger=(u.logger||Oa).create("backendConnector"),this.waitingReads=[],this.maxParallelReads=o.maxParallelReads||10,this.readingCalls=0,this.maxRetries=o.maxRetries>=0?o.maxRetries:5,this.retryTimeout=o.retryTimeout>=1?o.retryTimeout:350,this.state={},this.failed=new Set,this.queue=[],this.backend?.init?.(u,o.backend,o),this.callbackApi=Vo(this.backend),this.backend&&this.callbackApi===void 0&&(this.backend.read||this.backend.create)&&this.logger.deprecate("backend: set callbackApi to declare the calling convention (true: read(language, namespace, callback) and create(languages, namespace, key, fallbackValue, callback, options); false: both return a promise or a value); guessing it from the number of parameters is deprecated")}queueLoad(i,s,u,o){const f={},m={},d={},h={};return i.forEach(p=>{let v=!0;s.forEach(A=>{const _=`${p}|${A}`;!u.reload&&this.store.hasResourceBundle(p,A)?this.state[_]=2:!u.reload&&this.state[_]<0||(this.state[_]===1?m[_]===void 0&&(m[_]=!0):(this.state[_]=1,v=!1,m[_]===void 0&&(m[_]=!0),f[_]===void 0&&(f[_]=!0),h[A]===void 0&&(h[A]=!0)))}),v||(d[p]=!0)}),(Object.keys(f).length||Object.keys(m).length)&&this.queue.push({pending:m,pendingCount:Object.keys(m).length,loaded:{},errors:[],callback:o}),{toLoad:Object.keys(f),pending:Object.keys(m),toLoadLanguages:Object.keys(d),toLoadNamespaces:Object.keys(h)}}loaded(i,s,u){const o=i.split("|"),f=o[0],m=o[1];if(s&&this.emit("failedLoading",f,m,s),!s&&u&&this.store.addResourceBundle(f,m,u,void 0,void 0,{skipCopy:!0}),this.state[i]=s?-1:2,s&&u&&(this.state[i]=0),this.failed.delete(i),s&&(this.failed.add(i),this.failed.size>Db)){const p=this.failed.values().next().value;this.failed.delete(p),this.state[p]<1&&delete this.state[p]}const d={},h=[];if(this.queue.forEach(p=>{if(yb(p.loaded,[f],m),Lb(p,i),s&&p.errors.push(s),p.pendingCount===0&&!p.done){Object.keys(p.loaded).forEach(v=>{Object.prototype.hasOwnProperty.call(d,v)||(d[v]={});const A=p.loaded[v];A.length&&A.forEach(_=>{d[v][_]===void 0&&(d[v][_]=!0)})}),p.done=!0;try{p.errors.length?p.callback(p.errors):p.callback()}catch(v){h.push(v)}}}),this.queue=this.queue.filter(p=>!p.done),this.emit("loaded",d),h.length)throw h[0]}read(i,s,u,o=0,f=this.retryTimeout,m){if(!i.length)return m(null,{});if(this.readingCalls>=this.maxParallelReads){this.waitingReads.push({lng:i,ns:s,fcName:u,tried:o,wait:f,callback:m});return}this.readingCalls++;const d=(p,v)=>{if(this.readingCalls--,this.waitingReads.length>0){const A=this.waitingReads.shift();this.read(A.lng,A.ns,A.fcName,A.tried,A.wait,A.callback)}if(p&&v&&o<this.maxRetries){setTimeout(()=>{this.read(i,s,u,o+1,f*2,m)},f);return}m(p,v)},h=this.backend[u].bind(this.backend);if(this.callbackApi===!1||this.callbackApi===void 0&&h.length===2){let p;try{p=h(i,s)}catch(v){d(v);return}p&&typeof p.then=="function"?p.then(v=>d(null,v),d):d(null,p);return}return h(i,s,d)}prepareLoading(i,s,u={},o){if(!this.backend)return this.logger.warn("No backend was added via i18next.use. Will not load resources."),o&&o();Ce(i)&&(i=this.languageUtils.toResolveHierarchy(i)),Ce(s)&&(s=[s]);const f=this.queueLoad(i,s,u,o);if(!f.toLoad.length)return f.pending.length||o(),null;f.toLoad.forEach(m=>{this.loadOne(m)})}load(i,s,u){this.prepareLoading(i,s,{},u)}reload(i,s,u){this.prepareLoading(i,s,{reload:!0},u)}loadOne(i,s=""){const u=i.split("|"),o=u[0],f=u[1];this.read(o,f,"read",void 0,void 0,(m,d)=>{m&&this.logger.warn(`${s}loading namespace ${f} for language ${o} failed`,m),!m&&d&&this.logger.log(`${s}loaded namespace ${f} for language ${o}`,d),this.loaded(i,m,d)})}saveMissing(i,s,u,o,f,m={},d=()=>{},h=this.newestCloneHasLoadedNamespace||this.services?.utils?.hasLoadedNamespace){if(h&&!h(s)){this.logger.warn(`did not save key "${u}" as the namespace "${s}" was not yet loaded`,"This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!");return}if(!(u==null||u==="")){if(this.backend?.create){const p={...m,isUpdate:f},v=this.backend.create.bind(this.backend);if(this.callbackApi===!1||this.callbackApi===void 0&&v.length<6)try{let A;this.callbackApi===!1||v.length===5?A=v(i,s,u,o,p):A=v(i,s,u,o),A&&typeof A.then=="function"?A.then(_=>d(null,_)).catch(d):d(null,A)}catch(A){d(A)}else v(i,s,u,o,d,p)}!i||!i[0]||this.store.addResource(i[0],s,u,o)}}}const Qo=()=>({debug:!1,initAsync:!0,ns:["translation"],defaultNS:["translation"],fallbackLng:!1,fallbackNS:!1,supportedLngs:!1,nonExplicitSupportedLngs:!1,load:"all",preload:!1,keySeparator:".",nsSeparator:":",pluralSeparator:"_",contextSeparator:"_",enableSelector:!1,partialBundledLanguages:!1,saveMissing:!1,updateMissing:!1,saveMissingTo:"fallback",saveMissingPlurals:!0,missingKeyHandler:!1,missingInterpolationHandler:!1,postProcess:!1,postProcessPassResolved:!1,returnNull:!1,returnEmptyString:!1,returnObjects:!1,joinArrays:!1,returnedObjectHandler:!1,parseMissingKeyHandler:!1,appendNamespaceToMissingKey:!1,appendNamespaceToCIMode:!1,overloadTranslationOptionHandler:r=>{let i={};if(typeof r[1]=="object"&&(i=r[1]),Ce(r[1])&&(i.defaultValue=r[1]),Ce(r[2])&&(i.tDescription=r[2]),typeof r[2]=="object"||typeof r[3]=="object"){const s=r[3]||r[2];Object.keys(s).forEach(u=>{i[u]=s[u]})}return i},interpolation:{escapeValue:!0,prefix:"{{",suffix:"}}",formatSeparator:",",unescapePrefix:"-",nestingPrefix:"$t(",nestingSuffix:")",nestingOptionsSeparator:",",maxReplaces:1e3,skipOnVariables:!0},cacheInBuiltFormats:!0}),Dp=r=>(Ce(r.ns)&&(r.ns=[r.ns]),Ce(r.fallbackLng)&&(r.fallbackLng=[r.fallbackLng]),Ce(r.fallbackNS)&&(r.fallbackNS=[r.fallbackNS]),r.supportedLngs&&!r.supportedLngs.includes("cimode")&&(r.supportedLngs=r.supportedLngs.concat(["cimode"])),r),Pl=()=>{},Lp=r=>{const i=Qo(),s={...i,...r};return s.interpolation={...i.interpolation,...r.interpolation},typeof s.overloadTranslationOptionHandler!="function"&&(s.overloadTranslationOptionHandler=i.overloadTranslationOptionHandler),s},kp=r=>{const i=[].concat(r.supportedLngs||[],r.preload||[]);i.push(...Object.keys(r.resources||{}));const s=r.fallbackLng;return Ce(s)||Array.isArray(s)?i.push(...[].concat(s)):s&&typeof s=="object"&&Object.keys(s).forEach(u=>{u!=="default"&&i.push(u),i.push(...[].concat(s[u]))}),i},Do=(r,i)=>!Ce(i)||vb(i)||r.configuredLngs?.has(i)?!1:(r.logger.once(`lng:${i}`,"warn",`refused the language code '${i.slice(0,64)}' from lng, changeLanguage(), the language detector or loadLanguages(): it is not configured and has other characters than letters, digits, '-', '_', '@' and '.' (or '..', or more than 128). List it in supportedLngs to use it`),!0),Nb=r=>{Object.getOwnPropertyNames(Object.getPrototypeOf(r)).forEach(s=>{typeof r[s]=="function"&&(r[s]=r[s].bind(r))})};class Ei extends or{constructor(i={},s){if(super(),this.userOptions=Dp(i),this.options=Lp(this.userOptions),this.services={postProcessors:Object.create(null)},this.logger=new qi(null,this.options),this.modules={external:[]},Nb(this),s&&!this.isInitialized&&!i.isClone){if(!this.userOptions.initAsync)return this.init(i,s),this;setTimeout(()=>{this.init(i,s)},0)}}init(i={},s){this.isInitializing=!0,typeof i=="function"&&(s=i,i={}),i.defaultNS==null&&i.ns&&(Ce(i.ns)?i.defaultNS=i.ns:i.ns.includes("translation")||(i.defaultNS=i.ns[0])),Dp(i);const u={...this.userOptions,...i};this.options=Lp({...this.options,...i}),u.keySeparator!==void 0&&(this.options.userDefinedKeySeparator=u.keySeparator),u.nsSeparator!==void 0&&(this.options.userDefinedNsSeparator=u.nsSeparator),this.options.isClone||(this.configuredLngs=new Set([...this.configuredLngs||[],...kp(u)]));const o=p=>p?typeof p=="function"?new p:p:null;if(!this.options.isClone){this.logger.init(o(this.modules.logger),this.options);const{logger:p}=this;this.pendingWarnings?.forEach(y=>this.logger.warn(y)),this.pendingWarnings=void 0;let v;this.modules.formatter?v=this.modules.formatter:v=zb;const A=new Cp(this.options,p);this.store=new Tp(this.options.resources,this.options,p);const _=this.services;_.logger=p,_.resourceStore=this.store,_.languageUtils=A,_.pluralResolver=new Jb(A,{prepend:this.options.pluralSeparator},p),v&&(_.formatter=o(v),_.formatter.init&&_.formatter.init(_,this.options),this.options.interpolation.format=_.formatter.format.bind(_.formatter)),_.interpolator=new Op(this.options,p),_.utils={hasLoadedNamespace:this.hasLoadedNamespace.bind(this),reloadResources:this.reloadResources.bind(this)},_.backendConnector=new kb(o(this.modules.backend),_.resourceStore,_,this.options),_.backendConnector.on("*",(y,...E)=>{this.emit(y,...E)}),this.modules.languageDetector&&(_.languageDetector=o(this.modules.languageDetector),_.languageDetector.init&&_.languageDetector.init(_,this.options.detection,this.options),_.languageDetector.async&&Vo(_.languageDetector)===void 0&&this.logger.deprecate("languageDetector: set callbackApi to declare how the async detect() answers (true: detect(callback); false: detect() returns a promise); guessing it from the number of parameters is deprecated")),this.modules.i18nFormat&&(_.i18nFormat=o(this.modules.i18nFormat),_.i18nFormat.init&&_.i18nFormat.init(this)),this.translator=new ir(this.services,this.options),this.translator.on("*",(y,...E)=>{this.emit(y,...E)}),this.modules.external.forEach(y=>{y.init&&y.init(this)})}if(this.format=this.options.interpolation.format,s||(s=Pl),this.options.fallbackLng&&!this.services.languageDetector&&!this.options.lng){const p=this.services.languageUtils.getFallbackCodes(this.options.fallbackLng);p.length>0&&p[0]!=="dev"&&(this.options.lng=p[0])}!this.services.languageDetector&&!this.options.lng&&this.logger.warn("init: no languageDetector is used and no lng is defined"),["getResource","hasResourceBundle","getResourceBundle","getDataByLanguage"].forEach(p=>{this[p]=(...v)=>this.store[p](...v)}),["addResource","addResources","addResourceBundle","removeResourceBundle"].forEach(p=>{this[p]=(...v)=>(this.store[p](...v),this)});const d=yi(),h=()=>{const p=(v,A)=>{this.isInitializing=!1,this.isInitialized&&!this.initializedStoreOnce&&this.logger.warn("init: i18next is already initialized. You should call init just once!"),this.isInitialized=!0,this.options.isClone||this.logger.log("initialized",this.options),this.emit("initialized",this.options),d.resolve(A),s(v,A)};if((this.languages||this.isLanguageChangingTo)&&!this.isInitialized)return p(null,this.t.bind(this));this.changeLanguage(this.options.lng,p)};return this.options.resources||!this.options.initAsync?h():setTimeout(h,0),d}loadResources(i,s=Pl){let u=s;const o=Ce(i)?i:this.language;if(typeof i=="function"&&(u=i),!this.options.resources||this.options.partialBundledLanguages){if(o?.toLowerCase()==="cimode"&&(!this.options.preload||this.options.preload.length===0))return u();const f=[],m=d=>{if(!d||d==="cimode")return;this.services.languageUtils.toResolveHierarchy(d).forEach(p=>{p!=="cimode"&&(f.includes(p)||f.push(p))})};o?m(o):this.services.languageUtils.getFallbackCodes(this.options.fallbackLng).forEach(h=>m(h)),this.options.preload?.forEach?.(d=>m(d)),this.services.backendConnector.load(f,this.options.ns,d=>{!d&&!this.resolvedLanguage&&this.language&&this.setResolvedLanguage(this.language),u(d)})}else u(null)}reloadResources(i,s,u){const o=yi();if(typeof i=="function"&&(u=i,i=void 0),typeof s=="function"&&(u=s,s=void 0),!i){const f=Object.keys(this.services.backendConnector.state).map(m=>m.split("|")[0]);i=[...new Set([...this.languages||[],...f])].filter(m=>m!=="cimode")}return s||(s=this.options.ns),u||(u=Pl),this.services.backendConnector.reload(i,s,f=>{o.resolve(),u(f)}),o}use(i){if(!i)throw new Error("You are passing an undefined module! Please check the object you are passing to i18next.use()");if(!i.type)throw new Error("You are passing a wrong module! Please check the object you are passing to i18next.use()");const s=u=>{if(this.modules[u]&&this.modules[u]!==i){const o=`use: this ${u} replaces the ${u} passed to an earlier use() call; only one ${u} is used per instance`;this.isInitializing||this.isInitialized?this.logger.warn(o):(this.pendingWarnings=this.pendingWarnings||[]).push(o)}this.modules[u]=i};return i.type==="backend"&&s("backend"),(i.type==="logger"||i.log&&i.warn&&i.error)&&(this.modules.logger=i),i.type==="languageDetector"&&s("languageDetector"),i.type==="i18nFormat"&&s("i18nFormat"),i.type==="postProcessor"&&(this.services.postProcessors[i.name]=i),i.type==="formatter"&&s("formatter"),i.type==="3rdParty"&&this.modules.external.push(i),this}hydrate(i,s){return this.options.isClone?this:this.services.resourceStore?(i&&!this.initializedStoreOnce&&(this.services.resourceStore.data=i,Object.values(i).forEach(u=>{Object.keys(u).forEach(o=>{this.options.ns.includes(o)||this.options.ns.push(o)})}),this.initializedStoreOnce=!0,this.isInitialized=!0),s&&!this.initializedLanguageOnce&&(this.changeLanguage(s),this.initializedLanguageOnce=!0),this):(this.logger.warn("hydrate: call init() first, the instance has no resource store yet"),this)}setResolvedLanguage(i){if(!(!i||!this.languages)&&!["cimode","dev"].includes(i)){for(let s=0;s<this.languages.length;s++){const u=this.languages[s];if(!["cimode","dev"].includes(u)&&this.store.hasLanguageSomeTranslations(u)){this.resolvedLanguage=u;break}}!this.resolvedLanguage&&!this.languages.includes(i)&&this.store.hasLanguageSomeTranslations(i)&&(this.resolvedLanguage=i,this.languages.unshift(i))}}changeLanguage(i,s){this.isLanguageChangingTo=i;const u=yi();this.emit("languageChanging",i);const o=d=>{this.language=d,this.languages=this.services.languageUtils.toResolveHierarchy(d),this.resolvedLanguage=void 0,this.setResolvedLanguage(d)},f=(d,h)=>{h?this.isLanguageChangingTo===i&&(o(h),this.translator.changeLanguage(h),this.isLanguageChangingTo=void 0,this.emit("languageChanged",h),this.logger.log("languageChanged",h)):this.isLanguageChangingTo=void 0,u.resolve((...p)=>this.t(...p)),s&&s(d,(...p)=>this.t(...p))},m=d=>{!i&&!d&&this.services.languageDetector&&(d=[]);const{supportedLngs:h}=this.options;if(d&&!h){const A=[].concat(d).filter(_=>!Do(this,_));A.length<[].concat(d).length&&(d=A)}const p=Ce(d)?d:d&&d[0];let v=this.store.hasLanguageSomeTranslations(p)?p:this.services.languageUtils.getBestMatchFromCodes(Ce(d)?[d]:d);h&&Do(this,v)&&(v=this.services.languageUtils.getBestMatchFromCodes([])),v&&(this.language||o(v),this.translator.language||this.translator.changeLanguage(v),this.services.languageDetector?.cacheUserLanguage?.(v)),this.loadResources(v,A=>{f(A,v)})};if(!i&&this.services.languageDetector&&!this.services.languageDetector.async)m(this.services.languageDetector.detect());else if(!i&&this.services.languageDetector&&this.services.languageDetector.async){const d=Vo(this.services.languageDetector);d===!1||d===void 0&&this.services.languageDetector.detect.length===0?this.services.languageDetector.detect().then(m):this.services.languageDetector.detect(m)}else m(i);return u}getFixedT(i,s,u,o){const f=o?.scopeNs,m=(d,h,...p)=>{let v;typeof h!="object"?v=this.options.overloadTranslationOptionHandler([d,h].concat(p)):v={...h},v.lng=v.lng||m.lng,v.lngs=v.lngs||m.lngs;const A=v.ns!==void 0&&v.ns!==null;v.ns=v.ns||m.ns,v.keyPrefix!==""&&(v.keyPrefix=v.keyPrefix||u||m.keyPrefix);const _={...this.options,...v};Array.isArray(f)&&!A&&(_.ns=f),typeof v.keyPrefix=="function"&&(v.keyPrefix=Ra(v.keyPrefix,_));const y=this.options.keySeparator||".";let E;return v.keyPrefix&&Array.isArray(d)?E=d.map(S=>(typeof S=="function"&&(S=Ra(S,_)),`${v.keyPrefix}${y}${S}`)):(typeof d=="function"&&(d=Ra(d,_)),E=v.keyPrefix?`${v.keyPrefix}${y}${d}`:d),this.t(E,v)};return Ce(i)?m.lng=i:m.lngs=i,m.ns=s,m.keyPrefix=u,m}t(...i){return this.translator?this.translator.translate(...i):(this.logger.warn("t: called before init(); returning an empty string"),"")}exists(...i){return this.translator?.exists(...i)}setDefaultNamespace(i){this.options.defaultNS=i,this.translator?.options&&(this.translator.options.defaultNS=i)}hasLoadedNamespace(i,s={}){if(!this.isInitialized)return this.logger.warn("hasLoadedNamespace: i18next was not initialized",this.languages),!1;if(!this.languages||!this.languages.length)return this.logger.warn("hasLoadedNamespace: i18n.languages were undefined or empty",this.languages),!1;const u=s.lng||this.resolvedLanguage||this.languages[0],o=this.options?this.options.fallbackLng:!1,f=this.languages[this.languages.length-1];if(u.toLowerCase()==="cimode")return!0;const m=(p,v)=>{const A=this.services.backendConnector.state[`${p}|${v}`];return A===-1||A===0||A===2};if(s.precheck){const p=s.precheck(this,m);if(p!==void 0)return p}if(this.hasResourceBundle(u,i)||!this.services.backendConnector.backend||this.options.resources&&!this.options.partialBundledLanguages)return!0;const{languageUtils:d}=this.services,h=s.lng?d.isSupportedCode(u)&&d.toResolveHierarchy(u,!1)[0]:u;return!!((!h||m(h,i))&&(!o||m(f,i)))}loadNamespaces(i,s){const u=yi();return!this.options.ns||!this.services.backendConnector?(s&&s(),Promise.resolve()):(Ce(i)&&(i=[i]),i.forEach(o=>{this.options.ns.includes(o)||this.options.ns.push(o)}),this.loadResources(o=>{u.resolve(),s&&s(o)}),u)}loadLanguages(i,s){const u=yi();Ce(i)&&(i=[i]);const o=this.options.preload||[],f=i.filter(m=>!o.includes(m)&&!Do(this,m)&&this.services.languageUtils.isSupportedCode(m));return f.length?(this.options.preload=o.concat(f),this.loadResources(m=>{u.resolve(),s&&s(m)}),u):(s&&s(),Promise.resolve())}dir(i){if(i||(i=this.resolvedLanguage||(this.languages?.length>0?this.languages[0]:this.language)),!i)return"ltr";try{const o=new Intl.Locale(i);if(o&&o.getTextInfo){const f=o.getTextInfo();if(f&&f.direction)return f.direction}}catch{}const s=["ar","shu","sqr","ssh","xaa","yhd","yud","aao","abh","abv","acm","acq","acw","acx","acy","adf","ads","aeb","aec","afb","ajp","apc","apd","arb","arq","ars","ary","arz","auz","avl","ayh","ayl","ayn","ayp","bbz","pga","he","iw","ps","pbt","pbu","pst","prp","prd","ug","ur","ydd","yds","yih","ji","yi","hbo","men","xmn","fa","jpr","peo","pes","prs","dv","sam","ckb"],u=this.services?.languageUtils||new Cp(Qo());return i.toLowerCase().indexOf("-latn")>1?"ltr":s.includes(u.getLanguagePartFromCode(i)?.toLowerCase())||i.toLowerCase().indexOf("-arab")>1?"rtl":"ltr"}static createInstance(i={},s){const u=new Ei(i,s);return u.createInstance=Ei.createInstance,u}cloneInstance(i={},s=Pl){const u=i.forkResourceStore;u&&(i={...i},delete i.forkResourceStore);const o={...this.options,preload:!1,...i,isClone:!0},f=new Ei(o);if(f.logger=i.debug!==void 0||i.prefix!==void 0?this.logger.clone(i):this.logger,["store","language"].forEach(d=>{f[d]=this[d]}),f.services={...this.services},f.services.postProcessors=Object.create(this.services.postProcessors),f.services.utils={...f.services.utils,hasLoadedNamespace:f.hasLoadedNamespace.bind(f),reloadResources:f.reloadResources.bind(f)},u){const d=p=>{const v=Array.isArray(p)?[...p]:{...p};return Object.keys(v).forEach(A=>{v[A]&&typeof v[A]=="object"&&(v[A]=d(v[A]))}),v},h=d(this.store.data);f.store=new Tp(h,o,this.logger),f.services.resourceStore=f.store}if(i.interpolation){const h={...Qo().interpolation,...this.options.interpolation,...i.interpolation},p={...o,interpolation:h};f.services.interpolator=new Op(p,this.logger)}return f.configuredLngs=new Set([...this.configuredLngs||[],...kp(i)]),f.translator=new ir(f.services,o),f.translator.on("*",(d,...h)=>{f.emit(d,...h)}),f.init(o,s),f.translator.options=o,f.translator.backendConnector.newestCloneHasLoadedNamespace=f.hasLoadedNamespace.bind(f),f}toJSON(){return{options:this.options,store:this.store,language:this.language,languages:this.languages,resolvedLanguage:this.resolvedLanguage}}}const Et=Ei.createInstance();Et.createInstance;Et.dir;Et.init;Et.loadResources;Et.reloadResources;Et.use;Et.changeLanguage;Et.getFixedT;Et.t;Et.exists;Et.setDefaultNamespace;Et.hasLoadedNamespace;Et.loadNamespaces;Et.loadLanguages;const Bb=(r,i,s,u)=>{const o=[s,{code:i,...u||{}}];if(r?.services?.logger?.forward)return r.services.logger.forward(o,"warn","react-i18next::",!0);js(o[0])&&(o[0]=`react-i18next:: ${o[0]}`),r?.services?.logger?.warn?r.services.logger.warn(...o):console?.warn&&console.warn(...o)},Np=new WeakMap,Ub=new Set,Wl=(r,i,s,u)=>{if(js(s)){let o=Ub;const f=r?.services?.logger||r;if(hh(f)&&(o=Np.get(f),o||Np.set(f,o=new Set)),o.has(s))return;o.add(s)}Bb(r,i,s,u)},Hb=()=>{try{return!1}catch{return!1}},ph=(r,i)=>()=>{r.isInitialized?i():r.once("initialized",()=>i())},Po=(r,i,s)=>{r.loadNamespaces(i,ph(r,s))},Bp=(r,i,s,u)=>{if(js(s)&&(s=[s]),r.options.preload&&r.options.preload.indexOf(i)>-1)return Po(r,s,u);s.forEach(o=>{r.options.ns.indexOf(o)<0&&r.options.ns.push(o)}),r.loadLanguages(i,ph(r,u))},Gb=(r,i,s={})=>!i.languages||!i.languages.length?(Wl(i,"NO_LANGUAGES","i18n.languages were undefined or empty",{languages:i.languages}),!0):i.hasLoadedNamespace(r,{lng:s.lng,precheck:(u,o)=>{if(s.bindI18n&&s.bindI18n.indexOf("languageChanging")>-1&&u.services.backendConnector.backend&&u.isLanguageChangingTo&&!o(u.isLanguageChangingTo,r))return!1}}),js=r=>typeof r=="string",hh=r=>typeof r=="object"&&r!==null,Fb=/&(?:amp|#38|lt|#60|gt|#62|apos|#39|quot|#34|nbsp|#160|copy|#169|reg|#174|hellip|#8230|#x2F|#47);/g,Vb={"&amp;":"&","&#38;":"&","&lt;":"<","&#60;":"<","&gt;":">","&#62;":">","&apos;":"'","&#39;":"'","&quot;":'"',"&#34;":'"',"&nbsp;":" ","&#160;":" ","&copy;":"©","&#169;":"©","&reg;":"®","&#174;":"®","&hellip;":"…","&#8230;":"…","&#x2F;":"/","&#47;":"/"},Yb=r=>Vb[r],Qb=r=>r.replace(Fb,Yb);let Pb={bindI18n:"languageChanged",bindI18nStore:"",transEmptyNodeValue:"",transSupportBasicHtmlNodes:!0,transWrapTextNodes:"",transKeepBasicHtmlNodesFor:["br","strong","i","p"],useSuspense:!0,unescape:Qb,transDefaultProps:void 0};const Zb=()=>Pb;let gh;const Ib=r=>{gh=r},Kb=()=>gh,Xb={type:"3rdParty",init(r){Ib(r)}},$b=Z.createContext();class Wb{constructor(){this.usedNamespaces={}}addUsedNamespaces(i){i.forEach(s=>{this.usedNamespaces[s]||(this.usedNamespaces[s]=!0)})}getUsedNamespaces(){return Object.keys(this.usedNamespaces)}}const ey=(r,i)=>{if(js(i))return i;if(hh(i)&&js(i.defaultValue))return i.defaultValue;if(typeof r=="function")return"";if(Array.isArray(r)){const s=r[r.length-1];return typeof s=="function"?"":s}return r},ty=r=>`${r.language}|${r.resolvedLanguage}|${r.languages?.join(",")}`,ny=r=>new Proxy(r,{get:(i,s)=>s==="__original"?i:Reflect.get(i,s)}),ay={t:ey,ready:!1},sy=()=>()=>{},iy=(r,{bindI18n:i,bindI18nStore:s},u)=>(i&&r.on(i,u),s&&r.store.on(s,u),()=>{i&&r.off(i,u),s&&r.store.off(s,u)}),Up=new WeakMap,Hp=(r,i)=>{if(!i)return 0;let s=Up.get(r);s||Up.set(r,s=new Map);let u=0;return i.split(" ").forEach(o=>{s.has(o)||(s.set(o,0),r.on(o,()=>s.set(o,s.get(o)+1))),u+=s.get(o)}),u},ly=(r,{bindI18n:i,bindI18nStore:s})=>Hp(r,i)+Hp(r.store,s),St=(r,i={})=>{const{i18n:s}=i,{i18n:u,defaultNS:o}=Z.useContext($b)||{},f=s||u||Kb();f&&!f.reportNamespaces&&(f.reportNamespaces=new Wb),f||Wl(f,"NO_I18NEXT_INSTANCE","useTranslation: You will need to pass in an i18next instance by using initReactI18next or by passing it via props or context. In monorepo setups, make sure there is only one instance of react-i18next.");const m=Z.useMemo(()=>({...Zb(),...f?.options?.react,...i}),[f,i]),{useSuspense:d,keyPrefix:h,bindI18n:p,bindI18nStore:v}=m,A=o||f?.options?.defaultNS,_=js(A)?[A]:A||["translation"],y=JSON.stringify(_),E=Z.useMemo(()=>_,[y]);f?.reportNamespaces?.addUsedNamespaces?.(E);const S=Z.useCallback(ce=>f?iy(f,{bindI18n:p,bindI18nStore:v},ce):sy,[f,p,v]),T=Z.useRef(),x=Z.useCallback(()=>{if(!f)return ay;const ce=!!(f.isInitialized||f.initializedStoreOnce)&&E.every(G=>Gb(G,f,m)),Ae=i.lng||f.language,L=ly(f,m),$=typeof h=="function"?Ra(h,{...f.options,ns:E}):h,j=T.current;if(j&&j.i18n===f&&j.ready===ce&&j.lng===Ae&&j.namespaces===E&&j.keyPrefix===$&&j.revision===L)return j;const F={t:f.getFixedT(Ae,m.nsMode==="fallback"?E:E[0],h,{scopeNs:E}),i18n:f,ready:ce,lng:Ae,namespaces:E,keyPrefix:$,revision:L};return T.current=F,F},[f,E,h,m,i.lng]),[w,J]=Z.useState(0);let{t:O,ready:D}=Z.useSyncExternalStore(S,x,x),I;f&&d&&!D&&(I=new Promise(ce=>{const Ae=()=>ce();i.lng?Bp(f,i.lng,E,Ae):Po(f,E,Ae)}),{t:O,ready:D}=x()),Z.useEffect(()=>{if(f&&!D&&!d){const ce=()=>J(Ae=>Ae+1);i.lng?Bp(f,i.lng,E,ce):Po(f,E,ce)}},[f,i.lng,E,D,d,w]);const B=f||{},te=Z.useRef(null),Y=Z.useMemo(()=>{const ce=B,Ae=ty(ce);(te.current?.original!==ce||te.current.lang!==Ae)&&(te.current={original:ce,lang:Ae,wrapper:ny(ce)});const L=te.current.wrapper,$=!D&&!d?(...le)=>(Wl(f,"USE_T_BEFORE_READY","useTranslation: t was called before ready. When using useSuspense: false, make sure to check the ready flag before using t."),O(...le)):O,j=[$,L,D];return j.t=$,j.i18n=L,j.ready=D,j},[O,B,D,B.resolvedLanguage,B.language,B.languages]);if(f&&d&&!D)throw Hb()&&Wl(f,"SUSPENDED_WHILE_LOADING","useTranslation: suspended while translations are loading (useSuspense is true by default). Add a <Suspense> boundary above this component, or set react.useSuspense: false in the i18next init options. https://react.i18next.com/latest/usetranslation-hook"),I;return Y};function vh(r){return _t({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M405 136.798L375.202 107 256 226.202 136.798 107 107 136.798 226.202 256 107 375.202 136.798 405 256 285.798 375.202 405 405 375.202 285.798 256z"},child:[]}]})(r)}function ry(){const{t:r,i18n:i}=St(),s=i.resolvedLanguage?.startsWith("en")?"en":"fr";return V.jsxs("div",{className:"language-switch",role:"group","aria-label":r("language.label"),children:[V.jsx("button",{type:"button","aria-label":r("language.switchToFrench"),"aria-pressed":s==="fr",className:s==="fr"?"active":"",onClick:()=>void i.changeLanguage("fr"),children:"FR"}),V.jsx("button",{type:"button","aria-label":r("language.switchToEnglish"),"aria-pressed":s==="en",className:s==="en"?"active":"",onClick:()=>void i.changeLanguage("en"),children:"EN"})]})}function uy({isOpen:r,onClose:i}){const{t:s}=St();return V.jsxs(V.Fragment,{children:[r&&V.jsx("button",{type:"button",className:"menu-backdrop","aria-label":s("navigation.closeMenu"),onClick:i}),V.jsxs("aside",{id:"sliding-menu",className:`side-menu ${r?"open":""}`,"aria-hidden":!r,inert:!r,children:[V.jsx("button",{type:"button",className:"close-btn",onClick:i,"aria-label":s("navigation.closeMenu"),children:V.jsx(vh,{className:"icon-close"})}),V.jsxs("nav",{className:"side-nav",children:[V.jsxs("div",{className:"page-navigator",children:[V.jsx(nn,{to:"/latest",onClick:i,children:V.jsx("span",{className:"latest-release-link",children:s("navigation.latestRelease")})}),V.jsx(nn,{to:"/",onClick:i,children:s("navigation.home")}),V.jsx(nn,{to:"/all-songs",onClick:i,children:s("navigation.allSongs")}),V.jsx(nn,{to:"/contact",onClick:i,children:s("navigation.contact")})]}),V.jsx(ry,{})]})]})]})}const Ah=Z.createContext(null);function cr(){const r=Z.useContext(Ah);if(!r)throw new Error("useMusic must be used inside MusicProvider");return r}function oy(){const[r,i]=Z.useState(!1),{t:s}=St(),{latestRelease:u}=cr();return V.jsxs("header",{className:"header",children:[V.jsxs("div",{id:"left-spacer",className:"spacer",children:[V.jsx("button",{className:"menu-toggle",onClick:()=>i(o=>!o),"aria-label":s("navigation.openMenu"),"aria-expanded":r,"aria-controls":"sliding-menu",children:V.jsx(gb,{className:"icon"})}),V.jsx(uy,{isOpen:r,latestRelease:u,onClose:()=>i(!1)})]}),V.jsx("div",{id:"center-spacer",className:"spacer",children:V.jsx(nn,{to:"/",className:"main-logo-link",children:V.jsx("img",{src:ub,alt:s("navigation.logoAlt"),id:"mainLogo"})})}),V.jsx("div",{id:"right-spacer",className:"spacer"})]})}function cy(){const r=new Date().getFullYear(),{t:i}=St();return V.jsx("footer",{className:"footer",children:V.jsx("p",{children:i("footer.copyright",{year:r})})})}function Zl(r){return r.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")}function Ji(r,i,s,u){const o=Zl(r),f=Zl(i);return s&&u?`/songs/${Zl(u)}/${Zl(s)}/${f}/${o}`:`/songs/${f}/${o}`}function fy({title:r,coverUrl:i,type:s}){const u=Ji(r,s);return V.jsx("div",{children:V.jsx(nn,{to:u,className:"song-link",title:r,children:V.jsx("img",{src:i,alt:r,className:"song-cover"})})})}const dy="/assets/01_PREPA%20(feat.%20Tim%C3%A9on3X)-a8wDCzOp.flac",my="/assets/02_SDA-C_GlQinm.flac",py="/assets/03_DB%20COOPER-BTAMweSt.flac",hy="/assets/04_R_D%20(feat.%20Teh%20Haar)-mi4c2MwL.flac",gy="/assets/05_CORNUCOPIA-B7Mk1ee3.flac",vy="/assets/06_MOUTON%20NOIR-CnQnWQMn.flac",Ay="/assets/07_ENERVE-CeNxYi2v.flac",by="/assets/08_OVER-BrwA_e00.flac",yy="/assets/09_BEHEMOTH-BhxGD4gk.flac",_y="/assets/10_JEUNE%20STAR-B-UfbiCw.flac",jy="/assets/11_VRAI%20FRERE-J0Nhe2O_.flac",Sy="/assets/12_180-BZlrkEKO.flac",xy="/assets/01_SERAPHIN-ByDL-_YT.flac",Ey="/assets/02_MONSTER-izLRH9Mu.flac",Ty="/assets/03_ZOMBIE-_2mfA8Og.flac",qy="/assets/04_MAYBACH-CoUxC_hs.flac",Cy="/assets/05_21-BJS9s1FY.flac",wy="/assets/06_TENET-D64gWDr8.flac",Jy="/assets/07_CROQUEUSE%20DE%20DIAMANTS-gzi8-Ot4.flac",My="/assets/08_APRES%20LA%20GUERRE-BDPVZp9e.flac",Ry="/assets/09_MONTE%20DANS%20LE%20TRAIN-BcpQlfd5.flac",Oy="/assets/10_BABEL-C9laFGYK.flac",zy="/assets/11_MEMENTO%20MORI-TkD0AED3.flac",Dy="/assets/12_OUTRO-C3-3RtC1.flac",Ly="/assets/10_PENITENCE-CIFfhg4g.flac",ky="/assets/11_LAISSE%20POUR%20MORT-CqD5e_SQ.flac",Ny="/assets/12_MOURIR%20SOBRE-COEqDEaH.flac",By="/assets/1_DYSTOPIE-PwKqz2P0.flac",Uy="/assets/2_STEMCORP-CqzPxQjP.flac",Hy="/assets/3_IL%20FAUT-CJUv864O.flac",Gy="/assets/4_ANGE%20ET%20DEMON-CbfkJpta.flac",Fy="/assets/5_PINNOCHIO-GMif8nmj.flac",Vy="/assets/6_ARCTERYX-rqkWILf-.flac",Yy="/assets/7_TOUT%20LES%20HEROS%20NE%20PORTENT%20PAS%20DE%20CAP%20(feat.%20Teh%20Haar)-DSmLnCZc.flac",Qy="/assets/8_LE%20MONDE%20DANS%20LA%20MAIN-kUx6p_u9.flac",Py="/assets/9_LES%20ZINCS%20DES%20AUTRES-9JWKH5xQ.flac",Zy="/assets/01_Victory%20lap-B2xfrhfM.flac",Iy="/assets/02_Bodybag-SaOagGUJ.flac",Ky="/assets/03_Rock%20band-CzbhNw-S.flac",Xy="/assets/04_Twin%20Tower-DLznMU0_.flac",$y="/assets/05_Eczema-COY9rx3h.flac",Wy="data:audio/flac;base64,ZkxhQwAAACIQABAAAAAOAAAQCsRC8AABKBUZpoqKt9lOwI/kayOkhEYGhAAAdSAAAAByZWZlcmVuY2UgbGliRkxBQyAxLjMuMSAyMDE0MTEyNQYAAAARAAAARU5DT0RFUj1GTCBTdHVkaW8GAAAAVElUTEU9BgAAAEdFTlJFPQcAAABBUlRJU1Q9CQAAAENPTU1FTlRTPQgAAABDT05UQUNUPf/4yRgAwgAAAAAAALju//jJGAHFAAAAAAAAL5v/+MkYAswAAAAAAAAWAf/4yRgDywAAAAAAAIF0//jJGATeAAAAAAAAZTX/+MkYBdkAAAAAAADyQP/4yRgG0AAAAAAAAMva//jJGAfXAAAAAAAAXK//+MkYCPoAAAAAAACDXf/4yRgJ/QAAAAAAABQo//jJGAr0AAAAAAAALbL/+MkYC/MAAAAAAAC6x//4yRgM5gAAAAAAAF6G//jJGA3hAAAAAAAAyfP/+MkYDugAAAAAAADwaf/4yRgP7wAAAAAAAGcc//jJGBCyAAAAAAAAz4j/+MkYEbUAAAAAAABY/f/4eRgSCBS2AAAAAAAADgg=",e1="data:audio/flac;base64,ZkxhQwAAACIQABAAAAAOAAAQCsRC8AABKBUZpoqKt9lOwI/kayOkhEYGhAAAdSAAAAByZWZlcmVuY2UgbGliRkxBQyAxLjMuMSAyMDE0MTEyNQYAAAARAAAARU5DT0RFUj1GTCBTdHVkaW8GAAAAVElUTEU9BgAAAEdFTlJFPQcAAABBUlRJU1Q9CQAAAENPTU1FTlRTPQgAAABDT05UQUNUPf/4yRgAwgAAAAAAALju//jJGAHFAAAAAAAAL5v/+MkYAswAAAAAAAAWAf/4yRgDywAAAAAAAIF0//jJGATeAAAAAAAAZTX/+MkYBdkAAAAAAADyQP/4yRgG0AAAAAAAAMva//jJGAfXAAAAAAAAXK//+MkYCPoAAAAAAACDXf/4yRgJ/QAAAAAAABQo//jJGAr0AAAAAAAALbL/+MkYC/MAAAAAAAC6x//4yRgM5gAAAAAAAF6G//jJGA3hAAAAAAAAyfP/+MkYDugAAAAAAADwaf/4yRgP7wAAAAAAAGcc//jJGBCyAAAAAAAAz4j/+MkYEbUAAAAAAABY/f/4eRgSCBS2AAAAAAAADgg=",t1="data:audio/flac;base64,ZkxhQwAAACIQABAAAAAOAAAQCsRC8AABKBUZpoqKt9lOwI/kayOkhEYGhAAAdSAAAAByZWZlcmVuY2UgbGliRkxBQyAxLjMuMSAyMDE0MTEyNQYAAAARAAAARU5DT0RFUj1GTCBTdHVkaW8GAAAAVElUTEU9BgAAAEdFTlJFPQcAAABBUlRJU1Q9CQAAAENPTU1FTlRTPQgAAABDT05UQUNUPf/4yRgAwgAAAAAAALju//jJGAHFAAAAAAAAL5v/+MkYAswAAAAAAAAWAf/4yRgDywAAAAAAAIF0//jJGATeAAAAAAAAZTX/+MkYBdkAAAAAAADyQP/4yRgG0AAAAAAAAMva//jJGAfXAAAAAAAAXK//+MkYCPoAAAAAAACDXf/4yRgJ/QAAAAAAABQo//jJGAr0AAAAAAAALbL/+MkYC/MAAAAAAAC6x//4yRgM5gAAAAAAAF6G//jJGA3hAAAAAAAAyfP/+MkYDugAAAAAAADwaf/4yRgP7wAAAAAAAGcc//jJGBCyAAAAAAAAz4j/+MkYEbUAAAAAAABY/f/4eRgSCBS2AAAAAAAADgg=",n1="data:audio/flac;base64,ZkxhQwAAACIQABAAAAAOAAAQCsRC8AABKBUZpoqKt9lOwI/kayOkhEYGhAAAdSAAAAByZWZlcmVuY2UgbGliRkxBQyAxLjMuMSAyMDE0MTEyNQYAAAARAAAARU5DT0RFUj1GTCBTdHVkaW8GAAAAVElUTEU9BgAAAEdFTlJFPQcAAABBUlRJU1Q9CQAAAENPTU1FTlRTPQgAAABDT05UQUNUPf/4yRgAwgAAAAAAALju//jJGAHFAAAAAAAAL5v/+MkYAswAAAAAAAAWAf/4yRgDywAAAAAAAIF0//jJGATeAAAAAAAAZTX/+MkYBdkAAAAAAADyQP/4yRgG0AAAAAAAAMva//jJGAfXAAAAAAAAXK//+MkYCPoAAAAAAACDXf/4yRgJ/QAAAAAAABQo//jJGAr0AAAAAAAALbL/+MkYC/MAAAAAAAC6x//4yRgM5gAAAAAAAF6G//jJGA3hAAAAAAAAyfP/+MkYDugAAAAAAADwaf/4yRgP7wAAAAAAAGcc//jJGBCyAAAAAAAAz4j/+MkYEbUAAAAAAABY/f/4eRgSCBS2AAAAAAAADgg=",a1="data:audio/flac;base64,ZkxhQwAAACIQABAAAAAOAAAQCsRC8AABKBUZpoqKt9lOwI/kayOkhEYGhAAAdSAAAAByZWZlcmVuY2UgbGliRkxBQyAxLjMuMSAyMDE0MTEyNQYAAAARAAAARU5DT0RFUj1GTCBTdHVkaW8GAAAAVElUTEU9BgAAAEdFTlJFPQcAAABBUlRJU1Q9CQAAAENPTU1FTlRTPQgAAABDT05UQUNUPf/4yRgAwgAAAAAAALju//jJGAHFAAAAAAAAL5v/+MkYAswAAAAAAAAWAf/4yRgDywAAAAAAAIF0//jJGATeAAAAAAAAZTX/+MkYBdkAAAAAAADyQP/4yRgG0AAAAAAAAMva//jJGAfXAAAAAAAAXK//+MkYCPoAAAAAAACDXf/4yRgJ/QAAAAAAABQo//jJGAr0AAAAAAAALbL/+MkYC/MAAAAAAAC6x//4yRgM5gAAAAAAAF6G//jJGA3hAAAAAAAAyfP/+MkYDugAAAAAAADwaf/4yRgP7wAAAAAAAGcc//jJGBCyAAAAAAAAz4j/+MkYEbUAAAAAAABY/f/4eRgSCBS2AAAAAAAADgg=",s1="data:audio/flac;base64,ZkxhQwAAACIQABAAAAAOAAAQCsRC8AABKBUZpoqKt9lOwI/kayOkhEYGhAAAdSAAAAByZWZlcmVuY2UgbGliRkxBQyAxLjMuMSAyMDE0MTEyNQYAAAARAAAARU5DT0RFUj1GTCBTdHVkaW8GAAAAVElUTEU9BgAAAEdFTlJFPQcAAABBUlRJU1Q9CQAAAENPTU1FTlRTPQgAAABDT05UQUNUPf/4yRgAwgAAAAAAALju//jJGAHFAAAAAAAAL5v/+MkYAswAAAAAAAAWAf/4yRgDywAAAAAAAIF0//jJGATeAAAAAAAAZTX/+MkYBdkAAAAAAADyQP/4yRgG0AAAAAAAAMva//jJGAfXAAAAAAAAXK//+MkYCPoAAAAAAACDXf/4yRgJ/QAAAAAAABQo//jJGAr0AAAAAAAALbL/+MkYC/MAAAAAAAC6x//4yRgM5gAAAAAAAF6G//jJGA3hAAAAAAAAyfP/+MkYDugAAAAAAADwaf/4yRgP7wAAAAAAAGcc//jJGBCyAAAAAAAAz4j/+MkYEbUAAAAAAABY/f/4eRgSCBS2AAAAAAAADgg=",i1="data:audio/flac;base64,ZkxhQwAAACIQABAAAAAOAAAQCsRC8AABKBUZpoqKt9lOwI/kayOkhEYGhAAAdSAAAAByZWZlcmVuY2UgbGliRkxBQyAxLjMuMSAyMDE0MTEyNQYAAAARAAAARU5DT0RFUj1GTCBTdHVkaW8GAAAAVElUTEU9BgAAAEdFTlJFPQcAAABBUlRJU1Q9CQAAAENPTU1FTlRTPQgAAABDT05UQUNUPf/4yRgAwgAAAAAAALju//jJGAHFAAAAAAAAL5v/+MkYAswAAAAAAAAWAf/4yRgDywAAAAAAAIF0//jJGATeAAAAAAAAZTX/+MkYBdkAAAAAAADyQP/4yRgG0AAAAAAAAMva//jJGAfXAAAAAAAAXK//+MkYCPoAAAAAAACDXf/4yRgJ/QAAAAAAABQo//jJGAr0AAAAAAAALbL/+MkYC/MAAAAAAAC6x//4yRgM5gAAAAAAAF6G//jJGA3hAAAAAAAAyfP/+MkYDugAAAAAAADwaf/4yRgP7wAAAAAAAGcc//jJGBCyAAAAAAAAz4j/+MkYEbUAAAAAAABY/f/4eRgSCBS2AAAAAAAADgg=",l1="data:audio/flac;base64,ZkxhQwAAACIQABAAAAAOAAAQCsRC8AABKBUZpoqKt9lOwI/kayOkhEYGhAAAdSAAAAByZWZlcmVuY2UgbGliRkxBQyAxLjMuMSAyMDE0MTEyNQYAAAARAAAARU5DT0RFUj1GTCBTdHVkaW8GAAAAVElUTEU9BgAAAEdFTlJFPQcAAABBUlRJU1Q9CQAAAENPTU1FTlRTPQgAAABDT05UQUNUPf/4yRgAwgAAAAAAALju//jJGAHFAAAAAAAAL5v/+MkYAswAAAAAAAAWAf/4yRgDywAAAAAAAIF0//jJGATeAAAAAAAAZTX/+MkYBdkAAAAAAADyQP/4yRgG0AAAAAAAAMva//jJGAfXAAAAAAAAXK//+MkYCPoAAAAAAACDXf/4yRgJ/QAAAAAAABQo//jJGAr0AAAAAAAALbL/+MkYC/MAAAAAAAC6x//4yRgM5gAAAAAAAF6G//jJGA3hAAAAAAAAyfP/+MkYDugAAAAAAADwaf/4yRgP7wAAAAAAAGcc//jJGBCyAAAAAAAAz4j/+MkYEbUAAAAAAABY/f/4eRgSCBS2AAAAAAAADgg=",r1="/assets/Moonlight%20Sonata-C52qcc9D.flac",u1="data:audio/flac;base64,ZkxhQwAAACIQABAAAAAOAAAQCsRC8AABKBUZpoqKt9lOwI/kayOkhEYGhAAAdSAAAAByZWZlcmVuY2UgbGliRkxBQyAxLjMuMSAyMDE0MTEyNQYAAAARAAAARU5DT0RFUj1GTCBTdHVkaW8GAAAAVElUTEU9BgAAAEdFTlJFPQcAAABBUlRJU1Q9CQAAAENPTU1FTlRTPQgAAABDT05UQUNUPf/4yRgAwgAAAAAAALju//jJGAHFAAAAAAAAL5v/+MkYAswAAAAAAAAWAf/4yRgDywAAAAAAAIF0//jJGATeAAAAAAAAZTX/+MkYBdkAAAAAAADyQP/4yRgG0AAAAAAAAMva//jJGAfXAAAAAAAAXK//+MkYCPoAAAAAAACDXf/4yRgJ/QAAAAAAABQo//jJGAr0AAAAAAAALbL/+MkYC/MAAAAAAAC6x//4yRgM5gAAAAAAAF6G//jJGA3hAAAAAAAAyfP/+MkYDugAAAAAAADwaf/4yRgP7wAAAAAAAGcc//jJGBCyAAAAAAAAz4j/+MkYEbUAAAAAAABY/f/4eRgSCBS2AAAAAAAADgg=",o1="data:audio/flac;base64,ZkxhQwAAACIQABAAAAAOAAAQCsRC8AABKBUZpoqKt9lOwI/kayOkhEYGhAAAdSAAAAByZWZlcmVuY2UgbGliRkxBQyAxLjMuMSAyMDE0MTEyNQYAAAARAAAARU5DT0RFUj1GTCBTdHVkaW8GAAAAVElUTEU9BgAAAEdFTlJFPQcAAABBUlRJU1Q9CQAAAENPTU1FTlRTPQgAAABDT05UQUNUPf/4yRgAwgAAAAAAALju//jJGAHFAAAAAAAAL5v/+MkYAswAAAAAAAAWAf/4yRgDywAAAAAAAIF0//jJGATeAAAAAAAAZTX/+MkYBdkAAAAAAADyQP/4yRgG0AAAAAAAAMva//jJGAfXAAAAAAAAXK//+MkYCPoAAAAAAACDXf/4yRgJ/QAAAAAAABQo//jJGAr0AAAAAAAALbL/+MkYC/MAAAAAAAC6x//4yRgM5gAAAAAAAF6G//jJGA3hAAAAAAAAyfP/+MkYDugAAAAAAADwaf/4yRgP7wAAAAAAAGcc//jJGBCyAAAAAAAAz4j/+MkYEbUAAAAAAABY/f/4eRgSCBS2AAAAAAAADgg=",c1="/assets/Phosphore%20(feat.%20Tim%C3%A9on3x)-DcG49lhp.flac",f1="/assets/Rat%20de%20studio-yZNv8qiy.flac",d1="data:audio/flac;base64,ZkxhQwAAACIQABAAAAAOAAAQCsRC8AABKBUZpoqKt9lOwI/kayOkhEYGhAAAdSAAAAByZWZlcmVuY2UgbGliRkxBQyAxLjMuMSAyMDE0MTEyNQYAAAARAAAARU5DT0RFUj1GTCBTdHVkaW8GAAAAVElUTEU9BgAAAEdFTlJFPQcAAABBUlRJU1Q9CQAAAENPTU1FTlRTPQgAAABDT05UQUNUPf/4yRgAwgAAAAAAALju//jJGAHFAAAAAAAAL5v/+MkYAswAAAAAAAAWAf/4yRgDywAAAAAAAIF0//jJGATeAAAAAAAAZTX/+MkYBdkAAAAAAADyQP/4yRgG0AAAAAAAAMva//jJGAfXAAAAAAAAXK//+MkYCPoAAAAAAACDXf/4yRgJ/QAAAAAAABQo//jJGAr0AAAAAAAALbL/+MkYC/MAAAAAAAC6x//4yRgM5gAAAAAAAF6G//jJGA3hAAAAAAAAyfP/+MkYDugAAAAAAADwaf/4yRgP7wAAAAAAAGcc//jJGBCyAAAAAAAAz4j/+MkYEbUAAAAAAABY/f/4eRgSCBS2AAAAAAAADgg=",m1="/assets/True%20Religion-DUbBtyPS.flac",p1="/assets/Vaas-CxrqsOT-.flac",h1="/assets/Vorkuta-zkmgnCbH.flac",g1="/assets/cover%20archange-BD9Rqarf.jpg",v1="/assets/seraphin_cover_2_3K-CjeaPCA-.jpg",A1="/assets/COver-BaloPrJc.jpg",b1="/assets/COver-D0bMOEKa.png",y1="/assets/Twin%20Activity%20Cover%2001-DRdslErG.jpg",_1="/assets/BA_3K-CRDJ1r0c.jpg",j1="/assets/cover%20cap-DiMlcy3G.jpg",S1="/assets/DMGCOVERFINALE-bJqtRJRs.jpg",x1="/assets/tim%C3%A9on%20x%20stem2-Txtx21ir.jpg",E1="/assets/COVER_ELEPHANT_3k-DLoulpnc.jpg",T1="/assets/chateau-Ccl_nhk3.jpg",q1="/assets/MTL%20FLAG%203K-CNUcbikn.jpg",C1="/assets/MW3%203K-CfvZhGU9.jpg",w1="/assets/moonlight%20sonata-CIZCV9Tk.jpg",J1="/assets/akira%20julien%20final-CCKtL8ny.jpg",M1="/assets/coverPain-BL4CacNx.jpg",R1="/assets/phosphore%20cover-BTKvH61i.jpg",O1="/assets/RAT%20DE%20STUDIO-9NcoqCFN.jpg",z1="/assets/rougir%20la%20banque%20cover-BzoIqyGj.jpg",D1="/assets/True_religion_3k-C2q9_Q0K.jpg",L1="/assets/cover-DzBxFLLd.jpg",k1="/assets/Vorkuta%20cover%20t-0JuhsvJK.png",bh={spotify:"https://open.spotify.com/album/2y1XmHsXfi1NPrC0ca8OMU",appleMusic:"https://music.apple.com/fr/album/archange/1667409927",deezer:"https://www.deezer.com/fr/album/399794257",soundcloud:"https://soundcloud.com/user-146029035/sets/archange",youtube:"https://youtu.be/Fvn0u1ZH6U8?si=moZhxZAut3pGAueS"},yh="2023-02-22",N1={platforms:bh,releaseDate:yh},B1=Object.freeze(Object.defineProperty({__proto__:null,default:N1,platforms:bh,releaseDate:yh},Symbol.toStringTag,{value:"Module"})),_h={spotify:"https://open.spotify.com/album/0BYf06Od0AwVaTklcRODKn",appleMusic:"https://music.apple.com/fr/album/seraphin/1880092058",deezer:"https://www.deezer.com/fr/album/925020141",soundcloud:"https://soundcloud.com/user-146029035/sets/seraphin",youtube:"https://youtu.be/8Axd88bb9v8?si=H-UsBJDqVT7eIYsJ"},jh="2026-03-27",U1={platforms:_h,releaseDate:jh},H1=Object.freeze(Object.defineProperty({__proto__:null,default:U1,platforms:_h,releaseDate:jh},Symbol.toStringTag,{value:"Module"})),Sh={spotify:"https://open.spotify.com/album/1QZLzHZ6lOy8qINnsrARnD",appleMusic:"https://music.apple.com/fr/album/1755878764",deezer:"https://www.deezer.com/fr/album/611660222",soundcloud:"https://soundcloud.com/user-146029035",youtube:"https://youtu.be/ly0ttXypX2c?si=cA7woaWH3ewrlKdH"},xh="2024-08-23",G1={platforms:Sh,releaseDate:xh},F1=Object.freeze(Object.defineProperty({__proto__:null,default:G1,platforms:Sh,releaseDate:xh},Symbol.toStringTag,{value:"Module"})),Eh={spotify:"https://open.spotify.com/album/2y3WDqJg3qWKtiotftYAtS?si=zmn4Pt3xQ4arVBVB6WZIIQ",appleMusic:"https://music.apple.com/us/album/twin-activity-ep/1827355924",deezer:"https://www.deezer.com/fr/album/789323701",soundcloud:"https://soundcloud.com/user-146029035/sets/twin-activity",youtube:"https://music.youtube.com/playlist?list=OLAK5uy_k3sWmWKOzaWzsXyQKB-ijnK1vWc5LYeDc&si=rgYAhAzgmcg0YAsH"},Th="2025-08-15",V1={platforms:Eh,releaseDate:Th},Y1=Object.freeze(Object.defineProperty({__proto__:null,default:V1,platforms:Eh,releaseDate:Th},Symbol.toStringTag,{value:"Module"})),qh={spotify:"https://open.spotify.com/album/3DERMVUIEw0dSkV6gMSVuR?si=aQ-oO2qsTZGZup1Sv-pdUg",appleMusic:"https://music.apple.com/us/album/bag-single/1852734127",deezer:"https://link.deezer.com/s/32YkqrTHcPIfqFZxahz3D",soundcloud:"https://soundcloud.com/user-146029035/bag",youtube:"https://music.youtube.com/playlist?list=OLAK5uy_me41BQvYBlGrqViip23VusE6EcrTfCjmc&si=YfX2Nihu7cQRlPW1"},Ch="2025-11-21",Q1={platforms:qh,releaseDate:Ch},P1=Object.freeze(Object.defineProperty({__proto__:null,default:Q1,platforms:qh,releaseDate:Ch},Symbol.toStringTag,{value:"Module"})),wh={spotify:"https://open.spotify.com/album/2WMY2DtOhAt0G3yeScyyp3?si=le0wFEMNTR2n_Mqno8yfpA",appleMusic:"https://music.apple.com/us/album/cap-single/1796246637",deezer:"https://www.deezer.com/fr/album/710802841?host=0&deferredFl=1",soundcloud:"https://soundcloud.com/user-146029035/cap",youtube:"https://music.youtube.com/playlist?list=OLAK5uy_kLGU00o1Pwp6676JozPIY4kYfFNwdzdq4&si=adIiIw58GY7K4OEN"},Jh="2025-02-10",Z1={platforms:wh,releaseDate:Jh},I1=Object.freeze(Object.defineProperty({__proto__:null,default:Z1,platforms:wh,releaseDate:Jh},Symbol.toStringTag,{value:"Module"})),Mh={spotify:"https://open.spotify.com/album/5X3V3X7TRbRZosjyJ32LvT?si=dj0kmTtnQ4mUbihk508fow",appleMusic:"https://music.apple.com/us/album/dieu-me-garde-single/1803018326",deezer:"https://www.deezer.com/fr/album/729564471?host=0&deferredFl=1",soundcloud:"https://soundcloud.com/user-146029035/dieu-me-garde",youtube:"https://music.youtube.com/playlist?list=OLAK5uy_njEexI9PKu8KW5mcs0clATOKQei7WU3Ng"},Rh="2025-04-11",K1={platforms:Mh,releaseDate:Rh},X1=Object.freeze(Object.defineProperty({__proto__:null,default:K1,platforms:Mh,releaseDate:Rh},Symbol.toStringTag,{value:"Module"})),Oh={spotify:"https://open.spotify.com/album/1LvEIoaevQYyYhcn03bh1l?si=upBFQhUxTSGu5UsV8Q0N4g",appleMusic:"https://music.apple.com/us/album/dor%C3%A9mi-feat-timeon3x-teh-haar-single/1795263601",deezer:"https://link.deezer.com/s/32YlsyiDJL7GcKWd03Boe",soundcloud:"https://soundcloud.com/user-146029035/doremi",youtube:"https://music.youtube.com/playlist?list=OLAK5uy_kx9675R39RiMmVDt7KO8GNMPTJjhgGa0A&si=faA8qmGj2nnE1pnT"},zh="2021-06-25",$1={platforms:Oh,releaseDate:zh},W1=Object.freeze(Object.defineProperty({__proto__:null,default:$1,platforms:Oh,releaseDate:zh},Symbol.toStringTag,{value:"Module"})),Dh={spotify:"https://open.spotify.com/album/76n5MQ7eZ4NxyMqPCQnJhn?si=kYcGz0qsSDe3AFKQmt84XA",appleMusic:"https://music.apple.com/us/album/elephant-single/1866011164",deezer:"https://link.deezer.com/s/32Yk1FRP9Tth2aXQmoMLk",soundcloud:"https://soundcloud.com/user-146029035/elephant",youtube:"https://music.youtube.com/playlist?list=OLAK5uy_k9BnAHM_Wl5PcTIeLYf2jj4kSclqh78uQ&si=sqmHjT1qicDO9w1T"},Lh="2026-01-16",e2={platforms:Dh,releaseDate:Lh},t2=Object.freeze(Object.defineProperty({__proto__:null,default:e2,platforms:Dh,releaseDate:Lh},Symbol.toStringTag,{value:"Module"})),kh={spotify:"https://open.spotify.com/intl-fr/album/5T7DIm7sJqqlKyK4Ci6rs7?si=p09vcdfnRo-2CI_7TnGMhA",appleMusic:"https://music.apple.com/us/album/la-vie-de-chateau-single/1870098976",deezer:"https://link.deezer.com/s/32YjDp9sH4RfAfn2nXJvc",soundcloud:"https://soundcloud.com/user-146029035/la-vie-de-chateau",youtube:"https://music.youtube.com/playlist?list=OLAK5uy_mUmA3XUbTr9haAF-ZHy2CBuTlbxBPHwlw"},Nh="2026-01-03",n2={platforms:kh,releaseDate:Nh},a2=Object.freeze(Object.defineProperty({__proto__:null,default:n2,platforms:kh,releaseDate:Nh},Symbol.toStringTag,{value:"Module"})),Bh={spotify:"https://open.spotify.com/album/1Dk1q0Ndp1WaT77qudyale?si=_Me3ECxxTlyI0IcyHqDw_Q",appleMusic:"https://music.apple.com/us/song/mtl/1859474554",deezer:"https://www.deezer.com/fr/artist/112983672?host=0&deferredFl=1",soundcloud:"https://soundcloud.com/user-146029035/mtl",youtube:"https://music.youtube.com/playlist?list=OLAK5uy_mmNALZ1hyVIemifquoskfdsMXPJ-GXA0M&si=J0TrUXkzHum0tzrH"},Uh="2025-12-05",s2={platforms:Bh,releaseDate:Uh},i2=Object.freeze(Object.defineProperty({__proto__:null,default:s2,platforms:Bh,releaseDate:Uh},Symbol.toStringTag,{value:"Module"})),Hh={spotify:"https://open.spotify.com/album/2Odabakw7ezdmUM2vGoKqU?si=e5elwI_BQEWvBgeDUQawag",appleMusic:"https://music.apple.com/us/album/mw3-single/1859474552",deezer:"https://link.deezer.com/s/32YkaxqDaPffuG3qj7HNt",soundcloud:"https://soundcloud.com/user-146029035/mw3",youtube:"https://music.youtube.com/playlist?list=OLAK5uy_k6mwGvJQRg6ykux5_8ZJ5CV3OBsmh2CvI&si=ofWq4es1cgdR7eju"},Gh="2025-12-19",l2={platforms:Hh,releaseDate:Gh},r2=Object.freeze(Object.defineProperty({__proto__:null,default:l2,platforms:Hh,releaseDate:Gh},Symbol.toStringTag,{value:"Module"})),Fh={spotify:"https://open.spotify.com/intl-fr/album/3K01K8lZ6evx4bKjbjjVqC?si=R5mYfsEKSFqT7dNy-W-WLA",appleMusic:"https://music.apple.com/fr/song/moonlight-sonata/6786984631",deezer:"https://link.deezer.com/s/33UH03okbIZDhuHKAIxg9",soundcloud:"https://soundcloud.com/user-146029035/moonlight-sonata",youtube:"https://www.youtube.com/watch?v=Pnj76T_SPTk"},Vh="2026-07-24",u2={platforms:Fh,releaseDate:Vh},o2=Object.freeze(Object.defineProperty({__proto__:null,default:u2,platforms:Fh,releaseDate:Vh},Symbol.toStringTag,{value:"Module"})),Yh={spotify:"https://open.spotify.com/album/1xfLjWnzUKUKmvaG7PihNm?si=sc-sQmv2QiiBniQ8lC94ow",appleMusic:"https://music.apple.com/us/album/neon-single/1697732368",deezer:"https://link.deezer.com/s/32YkVXyeKzcZy3mhuHsD9",soundcloud:"https://soundcloud.com/user-146029035/neon",youtube:"https://music.youtube.com/playlist?list=OLAK5uy_lDvvz_KoWENs1-vr3c9XkXFXqf3TuPiCw&si=Nw28-n-UESq_pp-X"},Qh="2023-08-05",c2={platforms:Yh,releaseDate:Qh},f2=Object.freeze(Object.defineProperty({__proto__:null,default:c2,platforms:Yh,releaseDate:Qh},Symbol.toStringTag,{value:"Module"})),Ph={spotify:"https://open.spotify.com/album/5kl1ZGdkQFozEX4A2szMZm?si=PrFqNtrFR7K1h2iy779ccQ",appleMusic:"https://music.apple.com/us/album/pain-single/1727360366",deezer:"https://link.deezer.com/s/32YkCNDkXVf1bAv7VvpNt",soundcloud:"https://soundcloud.com/user-146029035/je-veux-du-pain-master-v1",youtube:"https://music.youtube.com/playlist?list=OLAK5uy_l2TMlJHQFehCxZFL8YP31_plOQ1Lp6D7M&si=uVBXiCBXIJgpGO4G"},Zh="2024-02-09",d2={platforms:Ph,releaseDate:Zh},m2=Object.freeze(Object.defineProperty({__proto__:null,default:d2,platforms:Ph,releaseDate:Zh},Symbol.toStringTag,{value:"Module"})),Ih={spotify:"https://open.spotify.com/album/06lXkUTwQZNeuau3GtVqCP?si=hBGGgX2aT--eTBuBFlgLwA",appleMusic:"https://music.apple.com/us/album/phosphore-feat-timeon3x-single/1560593815",deezer:"https://link.deezer.com/s/32YlCW6vslUthH3tohzAJ",soundcloud:"https://soundcloud.com/user-146029035/phosphore-ft-timeon-pegoretti",youtube:"https://music.youtube.com/playlist?list=OLAK5uy_mtAEo35-tc4nHTJMwNU8M1tu-K6afMQjA&si=NH1stItmAiEog2ly"},Kh="2021-04-9",p2={platforms:Ih,releaseDate:Kh},h2=Object.freeze(Object.defineProperty({__proto__:null,default:p2,platforms:Ih,releaseDate:Kh},Symbol.toStringTag,{value:"Module"})),Xh={spotify:"https://open.spotify.com/intl-fr/track/0y0W94VTDV2K1X2dzhmn81?si=11d9cf3a3c004c4e",appleMusic:"https://music.apple.com/us/artist/stem/1530472222",deezer:"https://www.deezer.com/fr/album/1162136082?host=0&deferredFl=1&universal_link=1",soundcloud:"https://soundcloud.com/user-146029035/rat-de-studio",youtube:"https://music.youtube.com/watch?v=fEnwJ6XW3gA&si=-qGssmW2F3pxcuso&drli=1"},$h="2026-12-18",g2={platforms:Xh,releaseDate:$h},v2=Object.freeze(Object.defineProperty({__proto__:null,default:g2,platforms:Xh,releaseDate:$h},Symbol.toStringTag,{value:"Module"})),Wh={spotify:"https://open.spotify.com/album/0dOe3qClYmU58YSaL8jnxF?si=Uoy4Y2X5TIiVTWSEK3vt3Q",appleMusic:"https://music.apple.com/us/album/rougir-la-banque-feat-celll-single/1588996449",deezer:"https://link.deezer.com/s/32YlhtPL1NEH2pHDhiRYR",soundcloud:"https://soundcloud.com/user-146029035/rougir-la-banque-feat-celll",youtube:"https://music.youtube.com/playlist?list=OLAK5uy_lDvvz_KoWENs1-vr3c9XkXFXqf3TuPiCw&si=Nw28-n-UESq_pp-X"},eg="2021-10-15",A2={platforms:Wh,releaseDate:eg},b2=Object.freeze(Object.defineProperty({__proto__:null,default:A2,platforms:Wh,releaseDate:eg},Symbol.toStringTag,{value:"Module"})),tg={spotify:"https://open.spotify.com/intl-fr/album/77NIGMd6cC6GtMmKQZmNa7?si=cATifMI1Tx2DgeZbmBNlwA",appleMusic:"https://music.apple.com/fr/album/true-religion-single/6820423675",deezer:"https://link.deezer.com/s/34KzQKws95dFVISYP1BK4",soundcloud:"https://soundcloud.com/user-146029035/true-religion",youtube:"https://music.youtube.com/playlist?list=OLAK5uy_naqaF8PsrsoprzlGubrItXIOMbczm8_SY&si=AcjftuxLJVrBLnbW"},ng="2026-10-23",y2={platforms:tg,releaseDate:ng},_2=Object.freeze(Object.defineProperty({__proto__:null,default:y2,platforms:tg,releaseDate:ng},Symbol.toStringTag,{value:"Module"})),ag={spotify:"https://open.spotify.com/intl-fr/album/3LexVKW6yrFLMDV1Iqcr3S?si=_rOuHe-SREah88oxzHPN3Q",appleMusic:"https://music.apple.com/fr/song/vaas/6812019583",deezer:"https://link.deezer.com/s/34uBovk8CfDQtyPhx1586",soundcloud:"https://soundcloud.com/user-146029035/vaas",youtube:"https://youtu.be/IDSCbIPNicM"},sg="2026-09-23",j2={platforms:ag,releaseDate:sg},S2=Object.freeze(Object.defineProperty({__proto__:null,default:j2,platforms:ag,releaseDate:sg},Symbol.toStringTag,{value:"Module"})),ig={spotify:"https://open.spotify.com/album/0dOe3qClYmU58YSaL8jnxF?si=Uoy4Y2X5TIiVTWSEK3vt3Q",appleMusic:"https://music.apple.com/fr/album/vorkuta-single/6792591757",deezer:"https://www.deezer.com/fr/album/1033216892?host=0&deferredFl=1&universal_link=1",soundcloud:"https://soundcloud.com/user-146029035/vorkuta",youtube:"https://www.youtube.com/watch?v=NBnkdO3yKng"},lg="2026-08-14",x2={platforms:ig,releaseDate:lg},E2=Object.freeze(Object.defineProperty({__proto__:null,default:x2,platforms:ig,releaseDate:lg},Symbol.toStringTag,{value:"Module"})),T2=`Wow toujours si bon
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
On sait ce qu'on a`,q2=`Sex drogue alcool toujours quelque chose dont l'on abuse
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
Je préfère deux personnes qui m'aiment que douze qui me sucent`,C2=`Six AM je rentre petit matin la nuit est claire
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
Qui croire maintenant les chiffres rentrent frèro`,w2=`Je sais pas ce que ma mère a élevé mais en tout cas pas une bitch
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
Pour graille j'attends que la famille soit servie parce que je suis bien élevé`,J2=`Qu'est ce que nous arrête surement pas la fermeture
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
On fait des envieux on fait des envieuses`,M2=`Toujours avec la meute pas de loup solitaire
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
Blason de maison je porte la famille sur l'étendard`,R2=`Elle est énervée ce n'est pas bon signe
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
Et les vrais vont me remercier en le faisant aussi`,O2="",z2=`Je veux le pain toutes ces pétasses veulent du bifteck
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
Moula béhémoth c'est la vie de rêve`,D2=`Faut le biff je chante à me faire des angines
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
Et t'as devant toi devant toi devant toi`,L2=`C'est sur les doigts d'une main qu'on compte nos vrais frères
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
Vrai frère vrai frère vrai frère vrai frère yeah`,k2=`Stem plus le même 180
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
Prêts à changer du jour au lendemain`,N2=`J'ai pris 2L, j'en ai fait un W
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
Archange est devenu séraphin`,B2=`Faut les VVS qui cerclent la montre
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
Je me sens comme Metro sur Monster`,U2=`Bitch il me faut le pain bitch il me faut le bread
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
J'ai des démons pour m'accabler`,H2=`Ça c'est de la musique qui s'écoute dans une Maybach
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
Je l'emmènerais voire les étoiles dans la voiture`,G2=`Première prod j'avais 16 piges premier clip j'en avais 21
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
Je fais avec les aléas je fais mon comeback comme Kanye en 2021`,F2=`Je peux pas changer le passer je peux pas retourner en arrière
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
Je cherche l'amour propre et le respect de mes aînés`,V2=`Elle veut croquer mes diamants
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
Je veux les diamants VVS bien évidemment`,Y2=`Il ne reste que les cendres gros après la guerre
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
A la vie à la mort si tu es mon frère`,Q2=`Je vérifie le plav avant que je monte dans le train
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
Elle fait la manucure comme si c'était la saint Valentin`,P2=`J'ai des rêves de grandeur Stemcorp c'est la tour de Babel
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
Il faut des VVS il faut la SACEM d'Abel`,Z2=`La vie de rêve c'est la vie que l'on veut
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
Memento mori`,I2=`Je me vois déjà lui tenir le bras à l'avant de la procession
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
Des sons faut que j'en sorte faut que je renta Distrokid`,K2=`Y'a que l'argent pour me repentir de ma pénitence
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
Qu'est ce tu fais qu'est ce tu fais si ton reuf il ment`,X2=`Encore un ami laissé pour mort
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
Il me faut l'argent et le beurre`,$2=`Je veux pas mourir sobre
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
Je veux pas mourir jeune`,W2=`Stem objectif PDG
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
Je m'implique si ça parle argent sinon R.A.F`,e_=`STEMCORP la plus haute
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
Stemusic le plus chaud de tous les fours`,t_=`Il faut une gatti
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
Il faut Il faut Il faut Il faut Il faut Il faut Il faut`,n_=`Il faut des diamants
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
Faut des diamants sous mes lèvres`,a_=`Je fais attention aux détails le diable se cache dedans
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
Je vesqui ce traitre bien-sur que je vesqui ce faux`,s_=`Putain d'époque faut des putains de biceps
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
Là j'ai buté le diez le son est mort donc c'est un ghost track`,i_=`Je rêve d'avoir le monde dans la main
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
Ce petit serpent à voulu me faire croquer dans le fruit`,l_=`Y'a mes zinc et les autres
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
Je fais pas confiance aux zincs des autres`,r_=`TH Stem c'est le diamant au fond de la mine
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
Maintenant je te ris au nez`,u_=`Y'a rien à mettre dans le doggybag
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
Yeah yeah yeah yeah`,o_=`Et moi je peux pas tendre la main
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
Je vais faire des tals donc j'en ai rien à foutre de la promo`,c_=`Cours, bitch il faut que tu cours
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
Je t'ai jamais vu mordre pourtant tu fais que montrer les crocs`,f_=`Ya mes démons dans l'appart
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
Mais faut vivre donc je pop pop pop le bouchon`,d_=`Ces goofy sont des blagues ces goofy sont des quoi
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
Ils n'ont pas capté le del ces goofy sont des blagues`,m_=`Faut cette maille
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
C'était notre reuf avant qu'il cap`,p_=`Baby je ne te ferais pas de mal sauf si tu le veux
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
Demain je verrais si on se rapproche ou si on reste loin`,h_=`Stem mes albums seront mes manifestos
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
Je rentre dans ce bourbier avec la cagoule, les bottes et les gants`,g_=`La vie de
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
Tu mérites le collier la laisse, toi t'es un cabot`,v_=`MTL MTL MTL MTL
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
Je veux un happy ending et que ces batards ils dead`,A_=`Dernier homme debout comme le capitaine Price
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
Je prends cette dope ça me rend che-per`,b_=`Je kick sous la lune Moonlight Sonata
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
Oh c'est une chienne de vie donc je l'ai mise à 4 pattes`,y_=`Faut qu'on graille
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
J'esquive les balles comme Néo`,__=`Faut du pain fils de pute il me faut du pain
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
Elle dis qu'elle t'aime mais fait gaffe la pute elle ment`,j_=`Crois moi on va pop fort, et ce même si tu voulais pas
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
Nos sons en enceinte on va brûler ta caisse comme TATP ou comme obus à phosphore`,S_=`Elle a du mal avec ma braguette
Il faut les grills sertis de baguette
L'ancien il boucle il remet sa cassette
Je suis la plus brillante de toutes ces facettes
Jamais je ne casse comme la massette
Je vais le faire passe la manette
Ici la lune je suis sur ma planète
Dans le siphon mes problèmes avec la galette
Je pe-ra pour ce cheese je suis un rat de studio
On est pas fait pour s'aimer je fais le taff et adios
Je bois ce qui tape le crâne je bois pas d-de Don Julio
J'ai du boulot sur les bras je taff mon cardio

Je me sens comme Lil Uzi je la fais crier comme sur Canada Goose
Eux c'est des goofy ils me font rire comme Jamel Debbouze
Et je veux beaucoup de cette shit parce que j'ai gouté la loose
Fils de toi tu serais le traitre dans les douze
Avec ce twin on fait qu'un comme dans Ghost in the Shell
Fuck le patron de Total fuck le patron de Shell
STEM au sommet de la chaine au sommet du triangle isocèle
Faut que je choisisse une vie mais laquelle
Entre nous il n'y a plus de l'averse il a plus de la grêle
Je suis venu pour la revanche je suis venu pour la belle
Je sors un album met les petits plats dans les grands
J'ai les yeux explosés devant l'écran
J'ai donné, j'ai donné mais qui rend
Je me levais la boule dans l'estomac
Je cook comme Ratatouille je suis venu pour ce fromage
Les haters me rendent hommage
Fils de chien je le brosse pas dans le sens du poil
Bitch j'ai mis les voiles
Nique ces fachos ils savent que parler du port du voile

Elle a du mal avec ma braguette
Il faut les grills sertis de baguette
L'ancien il boucle il remet sa cassette
Je suis la plus brillante de toutes ces facettes
Jamais je ne casse comme la massette
Je vais le faire passe la manette
Ici la lune je suis sur ma planète
Dans le siphon mes problèmes avec la galette
Je pe-ra pour ce cheese je suis un rat de studio
On est pas fait pour s'aimer je fais le taff et adios
Je bois ce qui tape le crâne je bois pas d-de Don Julio
J'ai du boulot sur les bras je taff mon cardio`,x_="",E_=`J'ai les deux pieds dans les timb Les deux couilles dans un True Religion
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
J'suis venu faire ce million`,T_=`Je fais les mêmes erreurs comme Vaas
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
Pas de demi tour y'a pas d'impasse`,q_=`Faut que je me tire d'ici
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
I need to go`,Ze={SINGLE:"Single",ALBUM:"Album",EP:"EP"};let Lo;function rg(){return Lo||(Lo=C_()),Lo}async function C_(){const r=[],i=Object.assign({"../assets/music/album/ARCHANGE/songs/01_PREPA (feat. Timéon3X).flac":dy,"../assets/music/album/ARCHANGE/songs/02_SDA.flac":my,"../assets/music/album/ARCHANGE/songs/03_DB COOPER.flac":py,"../assets/music/album/ARCHANGE/songs/04_R&D (feat. Teh Haar).flac":hy,"../assets/music/album/ARCHANGE/songs/05_CORNUCOPIA.flac":gy,"../assets/music/album/ARCHANGE/songs/06_MOUTON NOIR.flac":vy,"../assets/music/album/ARCHANGE/songs/07_ENERVE.flac":Ay,"../assets/music/album/ARCHANGE/songs/08_OVER.flac":by,"../assets/music/album/ARCHANGE/songs/09_BEHEMOTH.flac":yy,"../assets/music/album/ARCHANGE/songs/10_JEUNE STAR.flac":_y,"../assets/music/album/ARCHANGE/songs/11_VRAI FRERE.flac":jy,"../assets/music/album/ARCHANGE/songs/12_180.flac":Sy,"../assets/music/album/SERAPHIN/songs/01_SERAPHIN.flac":xy,"../assets/music/album/SERAPHIN/songs/02_MONSTER.flac":Ey,"../assets/music/album/SERAPHIN/songs/03_ZOMBIE.flac":Ty,"../assets/music/album/SERAPHIN/songs/04_MAYBACH.flac":qy,"../assets/music/album/SERAPHIN/songs/05_21.flac":Cy,"../assets/music/album/SERAPHIN/songs/06_TENET.flac":wy,"../assets/music/album/SERAPHIN/songs/07_CROQUEUSE DE DIAMANTS.flac":Jy,"../assets/music/album/SERAPHIN/songs/08_APRES LA GUERRE.flac":My,"../assets/music/album/SERAPHIN/songs/09_MONTE DANS LE TRAIN.flac":Ry,"../assets/music/album/SERAPHIN/songs/10_BABEL.flac":Oy,"../assets/music/album/SERAPHIN/songs/11_MEMENTO MORI.flac":zy,"../assets/music/album/SERAPHIN/songs/12_OUTRO.flac":Dy,"../assets/music/album/STEMPCORP/songs/10_PENITENCE.flac":Ly,"../assets/music/album/STEMPCORP/songs/11_LAISSE POUR MORT.flac":ky,"../assets/music/album/STEMPCORP/songs/12_MOURIR SOBRE.flac":Ny,"../assets/music/album/STEMPCORP/songs/1_DYSTOPIE.flac":By,"../assets/music/album/STEMPCORP/songs/2_STEMCORP.flac":Uy,"../assets/music/album/STEMPCORP/songs/3_IL FAUT.flac":Hy,"../assets/music/album/STEMPCORP/songs/4_ANGE ET DEMON.flac":Gy,"../assets/music/album/STEMPCORP/songs/5_PINNOCHIO.flac":Fy,"../assets/music/album/STEMPCORP/songs/6_ARCTERYX.flac":Vy,"../assets/music/album/STEMPCORP/songs/7_TOUT LES HEROS NE PORTENT PAS DE CAP (feat. Teh Haar).flac":Yy,"../assets/music/album/STEMPCORP/songs/8_LE MONDE DANS LA MAIN.flac":Qy,"../assets/music/album/STEMPCORP/songs/9_LES ZINCS DES AUTRES.flac":Py,"../assets/music/ep/Twin Activity/songs/01_Victory lap.flac":Zy,"../assets/music/ep/Twin Activity/songs/02_Bodybag.flac":Iy,"../assets/music/ep/Twin Activity/songs/03_Rock band.flac":Ky,"../assets/music/ep/Twin Activity/songs/04_Twin Tower.flac":Xy,"../assets/music/ep/Twin Activity/songs/05_Eczema.flac":$y,"../assets/music/single/BAG/songs/BAG.flac":Wy,"../assets/music/single/CAP/songs/CAP.flac":e1,"../assets/music/single/Dieu me garde/songs/Dieu me garde.flac":t1,"../assets/music/single/Dorémi/songs/Dorémi (feat. Timéon3x, Teh haar).flac":n1,"../assets/music/single/ELEPHANT/songs/ELEPHANT.flac":a1,"../assets/music/single/LA VIE DE CHATEAU/songs/LA VIE DE CHATEAU.flac":s1,"../assets/music/single/MTL/songs/MTL.flac":i1,"../assets/music/single/MW3/songs/ELEPHANT.flac":l1,"../assets/music/single/Moonlight Sonata/songs/Moonlight Sonata.flac":r1,"../assets/music/single/NEON/songs/NEON.flac":u1,"../assets/music/single/PAIN/songs/PAIN.flac":o1,"../assets/music/single/Phosphore/songs/Phosphore (feat. Timéon3x).flac":c1,"../assets/music/single/Rat de studio/songs/Rat de studio.flac":f1,"../assets/music/single/Rougir la banque/songs/Rougir la banque (feat. CELLL).flac":d1,"../assets/music/single/True Religion/songs/True Religion.flac":m1,"../assets/music/single/Vaas/songs/Vaas.flac":p1,"../assets/music/single/Vorkuta/songs/Vorkuta.flac":h1}),s=Object.assign({"../assets/music/album/ARCHANGE/cover/cover archange.jpg":g1,"../assets/music/album/SERAPHIN/cover/seraphin_cover_2_3K.jpg":v1,"../assets/music/album/STEMPCORP/cover/COver.jpg":A1,"../assets/music/album/STEMPCORP/cover/COver.png":b1,"../assets/music/ep/Twin Activity/cover/Twin Activity Cover 01.jpg":y1,"../assets/music/single/BAG/cover/BA_3K.jpg":_1,"../assets/music/single/CAP/cover/cover cap.jpg":j1,"../assets/music/single/Dieu me garde/cover/DMGCOVERFINALE.jpg":S1,"../assets/music/single/Dorémi/cover/timéon x stem2.jpg":x1,"../assets/music/single/ELEPHANT/cover/COVER_ELEPHANT_3k.jpg":E1,"../assets/music/single/LA VIE DE CHATEAU/cover/chateau.jpg":T1,"../assets/music/single/MTL/cover/MTL FLAG 3K.jpg":q1,"../assets/music/single/MW3/cover/MW3 3K.jpg":C1,"../assets/music/single/Moonlight Sonata/cover/moonlight sonata.jpg":w1,"../assets/music/single/NEON/cover/akira julien final.jpg":J1,"../assets/music/single/PAIN/cover/coverPain.jpg":M1,"../assets/music/single/Phosphore/cover/phosphore cover.jpg":R1,"../assets/music/single/Rat de studio/cover/RAT DE STUDIO.jpg":O1,"../assets/music/single/Rougir la banque/cover/rougir la banque cover.jpg":z1,"../assets/music/single/True Religion/cover/True_religion_3k.jpg":D1,"../assets/music/single/Vaas/cover/cover.jpg":L1,"../assets/music/single/Vorkuta/cover/Vorkuta cover t.png":k1}),u=Object.assign({"../assets/music/album/ARCHANGE/metadata.json":B1,"../assets/music/album/SERAPHIN/metadata.json":H1,"../assets/music/album/STEMPCORP/metadata.json":F1,"../assets/music/ep/Twin Activity/metadata.json":Y1,"../assets/music/single/BAG/metadata.json":P1,"../assets/music/single/CAP/metadata.json":I1,"../assets/music/single/Dieu me garde/metadata.json":X1,"../assets/music/single/Dorémi/metadata.json":W1,"../assets/music/single/ELEPHANT/metadata.json":t2,"../assets/music/single/LA VIE DE CHATEAU/metadata.json":a2,"../assets/music/single/MTL/metadata.json":i2,"../assets/music/single/MW3/metadata.json":r2,"../assets/music/single/Moonlight Sonata/metadata.json":o2,"../assets/music/single/NEON/metadata.json":f2,"../assets/music/single/PAIN/metadata.json":m2,"../assets/music/single/Phosphore/metadata.json":h2,"../assets/music/single/Rat de studio/metadata.json":v2,"../assets/music/single/Rougir la banque/metadata.json":b2,"../assets/music/single/True Religion/metadata.json":_2,"../assets/music/single/Vaas/metadata.json":S2,"../assets/music/single/Vorkuta/metadata.json":E2}),o=Object.assign({"../assets/music/album/ARCHANGE/lyrics/01_PREPA (feat. Timéon3X).txt":T2,"../assets/music/album/ARCHANGE/lyrics/02_SDA.txt":q2,"../assets/music/album/ARCHANGE/lyrics/03_DB COOPER.txt":C2,"../assets/music/album/ARCHANGE/lyrics/04_R&D (feat. Teh Haar).txt":w2,"../assets/music/album/ARCHANGE/lyrics/05_CORNUCOPIA.txt":J2,"../assets/music/album/ARCHANGE/lyrics/06_MOUTON NOIR.txt":M2,"../assets/music/album/ARCHANGE/lyrics/07_ENERVE.txt":R2,"../assets/music/album/ARCHANGE/lyrics/08_OVER.txt":O2,"../assets/music/album/ARCHANGE/lyrics/09_BEHEMOTH.txt":z2,"../assets/music/album/ARCHANGE/lyrics/10_JEUNE STAR.txt":D2,"../assets/music/album/ARCHANGE/lyrics/11_VRAI FRERE.txt":L2,"../assets/music/album/ARCHANGE/lyrics/12_180.txt":k2,"../assets/music/album/SERAPHIN/lyrics/01_SERAPHIN.txt":N2,"../assets/music/album/SERAPHIN/lyrics/02_MONSTER.txt":B2,"../assets/music/album/SERAPHIN/lyrics/03_ZOMBIE.txt":U2,"../assets/music/album/SERAPHIN/lyrics/04_MAYBACH.txt":H2,"../assets/music/album/SERAPHIN/lyrics/05_21.txt":G2,"../assets/music/album/SERAPHIN/lyrics/06_TENET.txt":F2,"../assets/music/album/SERAPHIN/lyrics/07_CROQUEUSE DE DIAMANTS.txt":V2,"../assets/music/album/SERAPHIN/lyrics/08_APRES LA GUERRE.txt":Y2,"../assets/music/album/SERAPHIN/lyrics/09_MONTE DANS LE TRAIN.txt":Q2,"../assets/music/album/SERAPHIN/lyrics/10_BABEL.txt":P2,"../assets/music/album/SERAPHIN/lyrics/11_MEMENTO MORI.txt":Z2,"../assets/music/album/SERAPHIN/lyrics/12_OUTRO.txt":I2,"../assets/music/album/STEMPCORP/lyrics/10_PENITENCE.txt":K2,"../assets/music/album/STEMPCORP/lyrics/11_LAISSE POUR MORT.txt":X2,"../assets/music/album/STEMPCORP/lyrics/12_MOURIR SOBRE.txt":$2,"../assets/music/album/STEMPCORP/lyrics/1_DYSTOPIE.txt":W2,"../assets/music/album/STEMPCORP/lyrics/2_STEMCORP.txt":e_,"../assets/music/album/STEMPCORP/lyrics/3_IL FAUT.txt":t_,"../assets/music/album/STEMPCORP/lyrics/4_ANGE ET DEMON.txt":n_,"../assets/music/album/STEMPCORP/lyrics/5_PINOCCHIO.txt":a_,"../assets/music/album/STEMPCORP/lyrics/7_TOUT LES HEROS NE PORTENT PAS DE CAP (feat. TEH HAAR).txt":s_,"../assets/music/album/STEMPCORP/lyrics/8_LE MONDE DANS LA MAIN.txt":i_,"../assets/music/album/STEMPCORP/lyrics/9_LES ZINCS DES AUTRES.txt":l_,"../assets/music/ep/Twin Activity/lyrics/01_Victory lap.txt":r_,"../assets/music/ep/Twin Activity/lyrics/02_Bodybag.txt":u_,"../assets/music/ep/Twin Activity/lyrics/03_Rock band.txt":o_,"../assets/music/ep/Twin Activity/lyrics/04_Twin Tower.txt":c_,"../assets/music/ep/Twin Activity/lyrics/05_Eczéma.txt":f_,"../assets/music/single/BAG/lyrics/BAG.txt":d_,"../assets/music/single/CAP/lyrics/CAP.txt":m_,"../assets/music/single/Dorémi/lyrics/Dorémi.txt":p_,"../assets/music/single/ELEPHANT/lyrics/ELEPHANT.txt":h_,"../assets/music/single/LA VIE DE CHATEAU/lyrics/LA VIE DE CHATEAU.txt":g_,"../assets/music/single/MTL/lyrics/MTL.txt":v_,"../assets/music/single/MW3/lyrics/MW3.txt":A_,"../assets/music/single/Moonlight Sonata/lyrics/Moonlight Sonata.txt":b_,"../assets/music/single/NEON/lyrics/NEON.txt":y_,"../assets/music/single/PAIN/lyrics/PAIN.txt":__,"../assets/music/single/Phosphore/lyrics/Phosphore (feat. Timéon3X).txt":j_,"../assets/music/single/Rat de studio/lyrics/Rat de studio.txt":S_,"../assets/music/single/Rougir la banque/lyrics/Rougir la banque (feat. CELLL).txt":x_,"../assets/music/single/True Religion/lyrics/True Religion.txt":E_,"../assets/music/single/Vaas/lyrics/Vaas.txt":T_,"../assets/music/single/Vorkuta/lyrics/Vorkuta.txt":q_}),f=new Map,m=new Map,d=new Map,h=new Map;for(const p in i){const v=p.split("/"),A=v[4],_=v.pop()?.replace(".flac","").trim()||"Unknown";if(!f.has(A)){f.set(A,new Map);const S=p.includes("/album/")?Ze.ALBUM:p.includes("/ep/")?Ze.EP:Ze.SINGLE;d.set(A,S)}const y=i[p],E=typeof y=="string"?y:y.default||"";f.get(A)?.set(_,E)}for(const p in s){const v=p.split("/")[4];if(!m.has(v)){const A=s[p];m.set(v,typeof A=="string"?A:A.default||"")}}for(const p in o){const v=p.split("/").pop()?.replace(".txt","")||p.split("/")[4];h.set(v,o[p])}for(const p of f.keys()){const v=f.get(p);if(v===void 0)return[];const A=m.get(p)||"",_=d.get(p)||Ze.SINGLE,y=Object.keys(u).find(w=>w.includes(`/${p}/`)),S=y?u[y]:{},T=S.default||S,x=[...v.entries()].sort(([w],[J])=>{const O=/^(\d+)_/.exec(w),D=/^(\d+)_/.exec(J);return O&&D?Number(O[1])-Number(D[1])||w.localeCompare(J):O?-1:D?1:w.localeCompare(J)}).map(([w,J])=>({name:w,lyrics:h.get(w),fileUrl:J}));r.push({title:p,coverUrl:A,tracks:x,type:_,platforms:T.platforms||{spotify:"",appleMusic:"",deezer:"",youtube:"",soundcloud:""},available:!0,releaseDate:T.releaseDate||"2000-01-01"})}return r.sort((p,v)=>new Date(v.releaseDate).getTime()-new Date(p.releaseDate).getTime()),r}function w_(r){return _t({attr:{viewBox:"0 0 496 512"},child:[{tag:"path",attr:{d:"M248 8C111.1 8 0 119.1 0 256s111.1 248 248 248 248-111.1 248-248S384.9 8 248 8zm100.7 364.9c-4.2 0-6.8-1.3-10.7-3.6-62.4-37.6-135-39.2-206.7-24.5-3.9 1-9 2.6-11.9 2.6-9.7 0-15.8-7.7-15.8-15.8 0-10.3 6.1-15.2 13.6-16.8 81.9-18.1 165.6-16.5 237 26.2 6.1 3.9 9.7 7.4 9.7 16.5s-7.1 15.4-15.2 15.4zm26.9-65.6c-5.2 0-8.7-2.3-12.3-4.2-62.5-37-155.7-51.9-238.6-29.4-4.8 1.3-7.4 2.6-11.9 2.6-10.7 0-19.4-8.7-19.4-19.4s5.2-17.8 15.5-20.7c27.8-7.8 56.2-13.6 97.8-13.6 64.9 0 127.6 16.1 177 45.5 8.1 4.8 11.3 11 11.3 19.7-.1 10.8-8.5 19.5-19.4 19.5zm31-76.2c-5.2 0-8.4-1.3-12.9-3.9-71.2-42.5-198.5-52.7-280.9-29.7-3.6 1-8.1 2.6-12.9 2.6-13.2 0-23.3-10.3-23.3-23.6 0-13.6 8.4-21.3 17.4-23.9 35.2-10.3 74.6-15.2 117.5-15.2 73 0 149.5 15.2 205.4 47.8 7.8 4.5 12.9 10.7 12.9 22.6 0 13.6-11 23.3-23.2 23.3z"},child:[]}]})(r)}function J_(r){return _t({attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M111.4 256.3l5.8 65-5.8 68.3c-.3 2.5-2.2 4.4-4.4 4.4s-4.2-1.9-4.2-4.4l-5.6-68.3 5.6-65c0-2.2 1.9-4.2 4.2-4.2 2.2 0 4.1 2 4.4 4.2zm21.4-45.6c-2.8 0-4.7 2.2-5 5l-5 105.6 5 68.3c.3 2.8 2.2 5 5 5 2.5 0 4.7-2.2 4.7-5l5.8-68.3-5.8-105.6c0-2.8-2.2-5-4.7-5zm25.5-24.1c-3.1 0-5.3 2.2-5.6 5.3l-4.4 130 4.4 67.8c.3 3.1 2.5 5.3 5.6 5.3 2.8 0 5.3-2.2 5.3-5.3l5.3-67.8-5.3-130c0-3.1-2.5-5.3-5.3-5.3zM7.2 283.2c-1.4 0-2.2 1.1-2.5 2.5L0 321.3l4.7 35c.3 1.4 1.1 2.5 2.5 2.5s2.2-1.1 2.5-2.5l5.6-35-5.6-35.6c-.3-1.4-1.1-2.5-2.5-2.5zm23.6-21.9c-1.4 0-2.5 1.1-2.5 2.5l-6.4 57.5 6.4 56.1c0 1.7 1.1 2.8 2.5 2.8s2.5-1.1 2.8-2.5l7.2-56.4-7.2-57.5c-.3-1.4-1.4-2.5-2.8-2.5zm25.3-11.4c-1.7 0-3.1 1.4-3.3 3.3L47 321.3l5.8 65.8c.3 1.7 1.7 3.1 3.3 3.1 1.7 0 3.1-1.4 3.1-3.1l6.9-65.8-6.9-68.1c0-1.9-1.4-3.3-3.1-3.3zm25.3-2.2c-1.9 0-3.6 1.4-3.6 3.6l-5.8 70 5.8 67.8c0 2.2 1.7 3.6 3.6 3.6s3.6-1.4 3.9-3.6l6.4-67.8-6.4-70c-.3-2.2-2-3.6-3.9-3.6zm241.4-110.9c-1.1-.8-2.8-1.4-4.2-1.4-2.2 0-4.2.8-5.6 1.9-1.9 1.7-3.1 4.2-3.3 6.7v.8l-3.3 176.7 1.7 32.5 1.7 31.7c.3 4.7 4.2 8.6 8.9 8.6s8.6-3.9 8.6-8.6l3.9-64.2-3.9-177.5c-.4-3-2-5.8-4.5-7.2zm-26.7 15.3c-1.4-.8-2.8-1.4-4.4-1.4s-3.1.6-4.4 1.4c-2.2 1.4-3.6 3.9-3.6 6.7l-.3 1.7-2.8 160.8s0 .3 3.1 65.6v.3c0 1.7.6 3.3 1.7 4.7 1.7 1.9 3.9 3.1 6.4 3.1 2.2 0 4.2-1.1 5.6-2.5 1.7-1.4 2.5-3.3 2.5-5.6l.3-6.7 3.1-58.6-3.3-162.8c-.3-2.8-1.7-5.3-3.9-6.7zm-111.4 22.5c-3.1 0-5.8 2.8-5.8 6.1l-4.4 140.6 4.4 67.2c.3 3.3 2.8 5.8 5.8 5.8 3.3 0 5.8-2.5 6.1-5.8l5-67.2-5-140.6c-.2-3.3-2.7-6.1-6.1-6.1zm376.7 62.8c-10.8 0-21.1 2.2-30.6 6.1-6.4-70.8-65.8-126.4-138.3-126.4-17.8 0-35 3.3-50.3 9.4-6.1 2.2-7.8 4.4-7.8 9.2v249.7c0 5 3.9 8.6 8.6 9.2h218.3c43.3 0 78.6-35 78.6-78.3.1-43.6-35.2-78.9-78.5-78.9zm-296.7-60.3c-4.2 0-7.5 3.3-7.8 7.8l-3.3 136.7 3.3 65.6c.3 4.2 3.6 7.5 7.8 7.5 4.2 0 7.5-3.3 7.5-7.5l3.9-65.6-3.9-136.7c-.3-4.5-3.3-7.8-7.5-7.8zm-53.6-7.8c-3.3 0-6.4 3.1-6.4 6.7l-3.9 145.3 3.9 66.9c.3 3.6 3.1 6.4 6.4 6.4 3.6 0 6.4-2.8 6.7-6.4l4.4-66.9-4.4-145.3c-.3-3.6-3.1-6.7-6.7-6.7zm26.7 3.4c-3.9 0-6.9 3.1-6.9 6.9L227 321.3l3.9 66.4c.3 3.9 3.1 6.9 6.9 6.9s6.9-3.1 6.9-6.9l4.2-66.4-4.2-141.7c0-3.9-3-6.9-6.9-6.9z"},child:[]}]})(r)}function M_(r){return _t({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M224,202.66A53.34,53.34,0,1,0,277.36,256,53.38,53.38,0,0,0,224,202.66Zm124.71-41a54,54,0,0,0-30.41-30.41c-21-8.29-71-6.43-94.3-6.43s-73.25-1.93-94.31,6.43a54,54,0,0,0-30.41,30.41c-8.28,21-6.43,71.05-6.43,94.33S91,329.26,99.32,350.33a54,54,0,0,0,30.41,30.41c21,8.29,71,6.43,94.31,6.43s73.24,1.93,94.3-6.43a54,54,0,0,0,30.41-30.41c8.35-21,6.43-71.05,6.43-94.33S357.1,182.74,348.75,161.67ZM224,338a82,82,0,1,1,82-82A81.9,81.9,0,0,1,224,338Zm85.38-148.3a19.14,19.14,0,1,1,19.13-19.14A19.1,19.1,0,0,1,309.42,189.74ZM400,32H48A48,48,0,0,0,0,80V432a48,48,0,0,0,48,48H400a48,48,0,0,0,48-48V80A48,48,0,0,0,400,32ZM382.88,322c-1.29,25.63-7.14,48.34-25.85,67s-41.4,24.63-67,25.85c-26.41,1.49-105.59,1.49-132,0-25.63-1.29-48.26-7.15-67-25.85s-24.63-41.42-25.85-67c-1.49-26.42-1.49-105.61,0-132,1.29-25.63,7.07-48.34,25.85-67s41.47-24.56,67-25.78c26.41-1.49,105.59-1.49,132,0,25.63,1.29,48.33,7.15,67,25.85s24.63,41.42,25.85,67.05C384.37,216.44,384.37,295.56,382.88,322Z"},child:[]}]})(r)}function R_(r){return _t({attr:{viewBox:"0 0 576 512"},child:[{tag:"path",attr:{d:"M451.46,244.71H576V172H451.46Zm0-173.89v72.67H576V70.82Zm0,275.06H576V273.2H451.46ZM0,447.09H124.54V374.42H0Zm150.47,0H275V374.42H150.47Zm150.52,0H425.53V374.42H301Zm150.47,0H576V374.42H451.46ZM301,345.88H425.53V273.2H301Zm-150.52,0H275V273.2H150.47Zm0-101.17H275V172H150.47Z"},child:[]}]})(r)}function O_(r){return _t({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M384 44v424c0 6.6-5.4 12-12 12h-48c-6.6 0-12-5.4-12-12V291.6l-195.5 181C95.9 489.7 64 475.4 64 448V64c0-27.4 31.9-41.7 52.5-24.6L312 219.3V44c0-6.6 5.4-12 12-12h48c6.6 0 12 5.4 12 12z"},child:[]}]})(r)}function z_(r){return _t({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M64 468V44c0-6.6 5.4-12 12-12h48c6.6 0 12 5.4 12 12v176.4l195.5-181C352.1 22.3 384 36.6 384 64v384c0 27.4-31.9 41.7-52.5 24.6L136 292.7V468c0 6.6-5.4 12-12 12H76c-6.6 0-12-5.4-12-12z"},child:[]}]})(r)}function D_(r){return _t({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M424.4 214.7L72.4 6.6C43.8-10.3 0 6.1 0 47.9V464c0 37.5 40.7 60.1 72.4 41.3l352-208c31.4-18.5 31.5-64.1 0-82.6z"},child:[]}]})(r)}function L_(r){return _t({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M144 479H48c-26.5 0-48-21.5-48-48V79c0-26.5 21.5-48 48-48h96c26.5 0 48 21.5 48 48v352c0 26.5-21.5 48-48 48zm304-48V79c0-26.5-21.5-48-48-48h-96c-26.5 0-48 21.5-48 48v352c0 26.5 21.5 48 48 48h96c26.5 0 48-21.5 48-48z"},child:[]}]})(r)}function k_(r){return _t({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M34.9 289.5l-22.2-22.2c-9.4-9.4-9.4-24.6 0-33.9L207 39c9.4-9.4 24.6-9.4 33.9 0l194.3 194.3c9.4 9.4 9.4 24.6 0 33.9L413 289.4c-9.5 9.5-25 9.3-34.3-.4L264 168.6V456c0 13.3-10.7 24-24 24h-32c-13.3 0-24-10.7-24-24V168.6L69.2 289.1c-9.3 9.8-24.8 10-34.3.4z"},child:[]}]})(r)}function N_(r){return _t({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M257.5 445.1l-22.2 22.2c-9.4 9.4-24.6 9.4-33.9 0L7 273c-9.4-9.4-9.4-24.6 0-33.9L201.4 44.7c9.4-9.4 24.6-9.4 33.9 0l22.2 22.2c9.5 9.5 9.3 25-.4 34.3L136.6 216H424c13.3 0 24 10.7 24 24v32c0 13.3-10.7 24-24 24H136.6l120.5 114.8c9.8 9.3 10 24.8.4 34.3z"},child:[]}]})(r)}const B_=300;function U_(){const[r,i]=Z.useState(!1),{t:s}=St();return Z.useEffect(()=>{const u=()=>{i(window.scrollY>B_)};return window.addEventListener("scroll",u,{passive:!0}),u(),()=>window.removeEventListener("scroll",u)},[]),r?V.jsx("button",{type:"button",className:"scroll-to-top","aria-label":s("scrollToTop.label"),onClick:()=>window.scrollTo({top:0,behavior:"smooth"}),children:V.jsx(k_,{"aria-hidden":"true"})}):null}function H_(){const[r,i]=Z.useState([]);return Z.useEffect(()=>{rg().then(s=>i(s))},[]),V.jsxs(V.Fragment,{children:[V.jsx("div",{className:"songs-list",children:r.map(s=>V.jsx(fy,{title:s.title,coverUrl:s.coverUrl,type:s.type},s.title))}),V.jsx(U_,{})]})}function lr(r){const i=r.trim();return i?i.replace(/^\d+\s*(?:[_.-]+|\s*-\s*)\s*/,"").trim():""}const Zo=42,G_=0,F_=34,Il=new Map;function V_(r){const i=Il.get(r);if(i)return i;const s=Q_(r);return Il.set(r,s),s.catch(()=>{Il.get(r)===s&&Il.delete(r)}),s}function Y_(r){if(r.length<Zo||String.fromCharCode(...r.subarray(0,4))!=="fLaC"||(r[4]&127)!==G_)throw new Error("Invalid or incomplete FLAC STREAMINFO header");if((r[5]<<16|r[6]<<8|r[7])<F_)throw new Error("FLAC STREAMINFO block is incomplete");const s=r[18]<<12|r[19]<<4|r[20]>>4,u=(r[21]&15)*2**32+r[22]*2**24+r[23]*2**16+r[24]*2**8+r[25];if(s===0||u===0)throw new Error("FLAC STREAMINFO does not contain a duration");return Math.round(u/s)}async function Q_(r){const i=await fetch(r,{headers:{Range:`bytes=0-${Zo-1}`}});if(!i.ok)throw new Error(`Unable to read FLAC metadata (${i.status} ${i.statusText})`);if(!i.body)throw new Error("FLAC metadata response has no readable body");const s=i.body.getReader(),u=new Uint8Array(Zo);let o=0;for(;o<u.length;){const{done:f,value:m}=await s.read();if(f)break;const d=Math.min(m.length,u.length-o);u.set(m.subarray(0,d),o),o+=d}return o===u.length&&await s.cancel(),Y_(u)}const ug=Z.createContext(null);function og(){const r=Z.useContext(ug);if(!r)throw new Error("useAudioPlayer must be used within AudioPlayerProvider");return r}function P_({track:r,title:i,playlist:s,playlistIndex:u}){const{t:o}=St(),{currentTrack:f,isPlaying:m,toggleTrack:d}=og(),p=f?.fileUrl===r.fileUrl&&m;return V.jsx("button",{type:"button",className:"track-play-button","aria-label":p?o("player.pauseTrack",{title:i}):o("player.playTrack",{title:i}),"aria-pressed":p,onClick:()=>d(r,i,s,u),children:p?V.jsx(L_,{"aria-hidden":"true"}):V.jsx(D_,{"aria-hidden":"true"})})}function cg({track:r,index:i,parent:s}){const[u,o]=Z.useState(null),f=lr(r.name)||r.name,m=s?.type===Ze.ALBUM?s.tracks.map(d=>({fileUrl:d.fileUrl,title:lr(d.name)||d.name})):[];return Z.useEffect(()=>{let d=!0;return V_(r.fileUrl).then(h=>{d&&o(h)},h=>{d&&(console.error(`Unable to read FLAC duration for "${r.name}"`,h),o(null))}),()=>{d=!1}},[r.fileUrl,r.name]),V.jsxs("div",{className:"track-card",children:[V.jsx("span",{className:"track-number",children:String(i+1).padStart(2,"0")}),V.jsx(P_,{track:r,title:f,playlist:m,playlistIndex:s?.type===Ze.ALBUM?i:-1}),s?V.jsx(nn,{to:Ji(f,Ze.SINGLE,s.title,s.type),className:"track-title",children:f}):V.jsx("span",{className:"track-title",children:f}),V.jsx("span",{className:"track-duration",children:u===null?"—":Z_(u)})]})}function Z_(r){const i=Math.floor(r/60),s=String(r%60).padStart(2,"0");return`${i}:${s}`}function I_({lyrics:r}){const{t:i}=St();return r?V.jsxs("div",{className:"lyrics-container",children:[V.jsx("h2",{children:i("song.lyrics")}),V.jsx("pre",{className:"lyrics",children:r})]}):V.jsx("p",{className:"no-lyrics",children:i("song.noLyrics")})}function K_(r){return _t({attr:{viewBox:"0 0 1024 1024",fill:"currentColor",fillRule:"evenodd"},child:[{tag:"path",attr:{d:"M800 112.962C800 50.575 749.425 0 687.038 0H112.962C50.575 0 0 50.575 0 112.962v574.076C0 749.426 50.575 800 112.962 800h574.076C749.425 800 800 749.426 800 687.038zM662.759 348.916c-51.615.577-99.71-15.027-141.938-43.927v202.874c0 90.166-61.72 167.62-148.996 187.848-119.068 27.165-219.864-58.954-232.577-161.835-13.294-102.884 52.322-193.051 152.892-213.281 19.651-4.045 49.209-4.045 64.458-.577v108.661c-4.692-1.153-9.086-2.31-13.709-2.888-39.304-6.937-77.371 12.715-92.977 48.55-15.605 35.838-5.16 77.451 26.629 101.73 26.586 20.806 56.085 23.694 86.14 9.822 30.057-13.291 46.21-37.567 49.676-70.512.578-4.622.546-9.826.546-15.028V110.206c0-10.981.086-10.502 11.068-10.502h86.12c6.36 0 8.673.915 9.25 8.433 4.621 67.047 55.526 124.147 120.838 132.818 6.937 1.155 14.369 1.613 22.58 2.19z",transform:"translate(112 112)"},child:[]}]})(r)}function X_(r){return _t({attr:{viewBox:"0 0 1024 1024"},child:[{tag:"path",attr:{d:"M505.7 661a8 8 0 0 0 12.6 0l112-141.7c4.1-5.2.4-12.9-6.3-12.9h-74.1V168c0-4.4-3.6-8-8-8h-60c-4.4 0-8 3.6-8 8v338.3H400c-6.7 0-10.4 7.7-6.3 12.9l112 141.8zM878 626h-60c-4.4 0-8 3.6-8 8v154H214V634c0-4.4-3.6-8-8-8h-60c-4.4 0-8 3.6-8 8v198c0 17.7 14.3 32 32 32h684c17.7 0 32-14.3 32-32V634c0-4.4-3.6-8-8-8z"},child:[]}]})(r)}function $_(r){return _t({attr:{fill:"currentColor",viewBox:"0 0 16 16"},child:[{tag:"path",attr:{fillRule:"evenodd",d:"m10.995 0 .573.001q.241 0 .483.007c.35.01.705.03 1.051.093.352.063.68.166.999.329a3.36 3.36 0 0 1 1.47 1.468c.162.32.265.648.328 1 .063.347.084.7.093 1.051q.007.241.007.483l.001.573v5.99l-.001.573q0 .241-.008.483c-.01.35-.03.704-.092 1.05a3.5 3.5 0 0 1-.33 1 3.36 3.36 0 0 1-1.468 1.468 3.5 3.5 0 0 1-1 .33 7 7 0 0 1-1.05.092q-.241.007-.483.008l-.573.001h-5.99l-.573-.001q-.241 0-.483-.008a7 7 0 0 1-1.052-.092 3.6 3.6 0 0 1-.998-.33 3.36 3.36 0 0 1-1.47-1.468 3.6 3.6 0 0 1-.328-1 7 7 0 0 1-.093-1.05Q.002 11.81 0 11.568V5.005l.001-.573q0-.241.007-.483c.01-.35.03-.704.093-1.05a3.6 3.6 0 0 1 .329-1A3.36 3.36 0 0 1 1.9.431 3.5 3.5 0 0 1 2.896.1 7 7 0 0 1 3.95.008Q4.19.002 4.432 0h.573zm-.107 2.518-4.756.959H6.13a.66.66 0 0 0-.296.133.5.5 0 0 0-.16.31c-.004.027-.01.08-.01.16v5.952c0 .14-.012.275-.106.39-.095.115-.21.15-.347.177l-.31.063c-.393.08-.65.133-.881.223a1.4 1.4 0 0 0-.519.333 1.25 1.25 0 0 0-.332.995c.031.297.166.582.395.792.156.142.35.25.578.296.236.047.49.031.858-.043.196-.04.38-.102.555-.205a1.4 1.4 0 0 0 .438-.405 1.5 1.5 0 0 0 .233-.55c.042-.202.052-.386.052-.588V6.347c0-.276.08-.35.302-.404.024-.005 3.954-.797 4.138-.833.257-.049.378.025.378.294v3.524c0 .14-.001.28-.096.396-.094.115-.211.15-.348.178l-.31.062c-.393.08-.649.133-.88.223a1.4 1.4 0 0 0-.52.334 1.26 1.26 0 0 0-.34.994c.03.297.174.582.404.792a1.2 1.2 0 0 0 .577.294c.237.048.49.03.858-.044.197-.04.381-.098.556-.202a1.4 1.4 0 0 0 .438-.405q.173-.252.233-.549a2.7 2.7 0 0 0 .044-.589V2.865c0-.273-.143-.443-.4-.42-.04.003-.383.064-.424.073"},child:[]}]})(r)}function W_(r){return _t({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"path",attr:{d:"M12 0C5.376 0 0 5.376 0 12s5.376 12 12 12 12-5.376 12-12S18.624 0 12 0zm0 19.104c-3.924 0-7.104-3.18-7.104-7.104S8.076 4.896 12 4.896s7.104 3.18 7.104 7.104-3.18 7.104-7.104 7.104zm0-13.332c-3.432 0-6.228 2.796-6.228 6.228S8.568 18.228 12 18.228s6.228-2.796 6.228-6.228S15.432 5.772 12 5.772zM9.684 15.54V8.46L15.816 12l-6.132 3.54z"},child:[]}]})(r)}function Kl(r){throw new Error('Could not dynamically require "'+r+'". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.')}var ko={exports:{}};var Gp;function ej(){return Gp||(Gp=1,(function(r,i){(function(s){r.exports=s()})(function(){return(function s(u,o,f){function m(p,v){if(!o[p]){if(!u[p]){var A=typeof Kl=="function"&&Kl;if(!v&&A)return A(p,!0);if(d)return d(p,!0);var _=new Error("Cannot find module '"+p+"'");throw _.code="MODULE_NOT_FOUND",_}var y=o[p]={exports:{}};u[p][0].call(y.exports,function(E){var S=u[p][1][E];return m(S||E)},y,y.exports,s,u,o,f)}return o[p].exports}for(var d=typeof Kl=="function"&&Kl,h=0;h<f.length;h++)m(f[h]);return m})({1:[function(s,u,o){var f=s("./utils"),m=s("./support"),d="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";o.encode=function(h){for(var p,v,A,_,y,E,S,T=[],x=0,w=h.length,J=w,O=f.getTypeOf(h)!=="string";x<h.length;)J=w-x,A=O?(p=h[x++],v=x<w?h[x++]:0,x<w?h[x++]:0):(p=h.charCodeAt(x++),v=x<w?h.charCodeAt(x++):0,x<w?h.charCodeAt(x++):0),_=p>>2,y=(3&p)<<4|v>>4,E=1<J?(15&v)<<2|A>>6:64,S=2<J?63&A:64,T.push(d.charAt(_)+d.charAt(y)+d.charAt(E)+d.charAt(S));return T.join("")},o.decode=function(h){var p,v,A,_,y,E,S=0,T=0,x="data:";if(h.substr(0,x.length)===x)throw new Error("Invalid base64 input, it looks like a data url.");var w,J=3*(h=h.replace(/[^A-Za-z0-9+/=]/g,"")).length/4;if(h.charAt(h.length-1)===d.charAt(64)&&J--,h.charAt(h.length-2)===d.charAt(64)&&J--,J%1!=0)throw new Error("Invalid base64 input, bad content length.");for(w=m.uint8array?new Uint8Array(0|J):new Array(0|J);S<h.length;)p=d.indexOf(h.charAt(S++))<<2|(_=d.indexOf(h.charAt(S++)))>>4,v=(15&_)<<4|(y=d.indexOf(h.charAt(S++)))>>2,A=(3&y)<<6|(E=d.indexOf(h.charAt(S++))),w[T++]=p,y!==64&&(w[T++]=v),E!==64&&(w[T++]=A);return w}},{"./support":30,"./utils":32}],2:[function(s,u,o){var f=s("./external"),m=s("./stream/DataWorker"),d=s("./stream/Crc32Probe"),h=s("./stream/DataLengthProbe");function p(v,A,_,y,E){this.compressedSize=v,this.uncompressedSize=A,this.crc32=_,this.compression=y,this.compressedContent=E}p.prototype={getContentWorker:function(){var v=new m(f.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new h("data_length")),A=this;return v.on("end",function(){if(this.streamInfo.data_length!==A.uncompressedSize)throw new Error("Bug : uncompressed data size mismatch")}),v},getCompressedWorker:function(){return new m(f.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize",this.compressedSize).withStreamInfo("uncompressedSize",this.uncompressedSize).withStreamInfo("crc32",this.crc32).withStreamInfo("compression",this.compression)}},p.createWorkerFrom=function(v,A,_){return v.pipe(new d).pipe(new h("uncompressedSize")).pipe(A.compressWorker(_)).pipe(new h("compressedSize")).withStreamInfo("compression",A)},u.exports=p},{"./external":6,"./stream/Crc32Probe":25,"./stream/DataLengthProbe":26,"./stream/DataWorker":27}],3:[function(s,u,o){var f=s("./stream/GenericWorker");o.STORE={magic:"\0\0",compressWorker:function(){return new f("STORE compression")},uncompressWorker:function(){return new f("STORE decompression")}},o.DEFLATE=s("./flate")},{"./flate":7,"./stream/GenericWorker":28}],4:[function(s,u,o){var f=s("./utils"),m=(function(){for(var d,h=[],p=0;p<256;p++){d=p;for(var v=0;v<8;v++)d=1&d?3988292384^d>>>1:d>>>1;h[p]=d}return h})();u.exports=function(d,h){return d!==void 0&&d.length?f.getTypeOf(d)!=="string"?(function(p,v,A,_){var y=m,E=_+A;p^=-1;for(var S=_;S<E;S++)p=p>>>8^y[255&(p^v[S])];return-1^p})(0|h,d,d.length,0):(function(p,v,A,_){var y=m,E=_+A;p^=-1;for(var S=_;S<E;S++)p=p>>>8^y[255&(p^v.charCodeAt(S))];return-1^p})(0|h,d,d.length,0):0}},{"./utils":32}],5:[function(s,u,o){o.base64=!1,o.binary=!1,o.dir=!1,o.createFolders=!0,o.date=null,o.compression=null,o.compressionOptions=null,o.comment=null,o.unixPermissions=null,o.dosPermissions=null},{}],6:[function(s,u,o){var f=null;f=typeof Promise<"u"?Promise:s("lie"),u.exports={Promise:f}},{lie:37}],7:[function(s,u,o){var f=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Uint32Array<"u",m=s("pako"),d=s("./utils"),h=s("./stream/GenericWorker"),p=f?"uint8array":"array";function v(A,_){h.call(this,"FlateWorker/"+A),this._pako=null,this._pakoAction=A,this._pakoOptions=_,this.meta={}}o.magic="\b\0",d.inherits(v,h),v.prototype.processChunk=function(A){this.meta=A.meta,this._pako===null&&this._createPako(),this._pako.push(d.transformTo(p,A.data),!1)},v.prototype.flush=function(){h.prototype.flush.call(this),this._pako===null&&this._createPako(),this._pako.push([],!0)},v.prototype.cleanUp=function(){h.prototype.cleanUp.call(this),this._pako=null},v.prototype._createPako=function(){this._pako=new m[this._pakoAction]({raw:!0,level:this._pakoOptions.level||-1});var A=this;this._pako.onData=function(_){A.push({data:_,meta:A.meta})}},o.compressWorker=function(A){return new v("Deflate",A)},o.uncompressWorker=function(){return new v("Inflate",{})}},{"./stream/GenericWorker":28,"./utils":32,pako:38}],8:[function(s,u,o){function f(y,E){var S,T="";for(S=0;S<E;S++)T+=String.fromCharCode(255&y),y>>>=8;return T}function m(y,E,S,T,x,w){var J,O,D=y.file,I=y.compression,B=w!==p.utf8encode,te=d.transformTo("string",w(D.name)),Y=d.transformTo("string",p.utf8encode(D.name)),ce=D.comment,Ae=d.transformTo("string",w(ce)),L=d.transformTo("string",p.utf8encode(ce)),$=Y.length!==D.name.length,j=L.length!==ce.length,le="",F="",G="",me=D.dir,se=D.date,be={crc32:0,compressedSize:0,uncompressedSize:0};E&&!S||(be.crc32=y.crc32,be.compressedSize=y.compressedSize,be.uncompressedSize=y.uncompressedSize);var C=0;E&&(C|=8),B||!$&&!j||(C|=2048);var R=0,ae=0;me&&(R|=16),x==="UNIX"?(ae=798,R|=(function(re,ye){var Ee=re;return re||(Ee=ye?16893:33204),(65535&Ee)<<16})(D.unixPermissions,me)):(ae=20,R|=(function(re){return 63&(re||0)})(D.dosPermissions)),J=se.getUTCHours(),J<<=6,J|=se.getUTCMinutes(),J<<=5,J|=se.getUTCSeconds()/2,O=se.getUTCFullYear()-1980,O<<=4,O|=se.getUTCMonth()+1,O<<=5,O|=se.getUTCDate(),$&&(F=f(1,1)+f(v(te),4)+Y,le+="up"+f(F.length,2)+F),j&&(G=f(1,1)+f(v(Ae),4)+L,le+="uc"+f(G.length,2)+G);var ne="";return ne+=`
\0`,ne+=f(C,2),ne+=I.magic,ne+=f(J,2),ne+=f(O,2),ne+=f(be.crc32,4),ne+=f(be.compressedSize,4),ne+=f(be.uncompressedSize,4),ne+=f(te.length,2),ne+=f(le.length,2),{fileRecord:A.LOCAL_FILE_HEADER+ne+te+le,dirRecord:A.CENTRAL_FILE_HEADER+f(ae,2)+ne+f(Ae.length,2)+"\0\0\0\0"+f(R,4)+f(T,4)+te+le+Ae}}var d=s("../utils"),h=s("../stream/GenericWorker"),p=s("../utf8"),v=s("../crc32"),A=s("../signature");function _(y,E,S,T){h.call(this,"ZipFileWorker"),this.bytesWritten=0,this.zipComment=E,this.zipPlatform=S,this.encodeFileName=T,this.streamFiles=y,this.accumulate=!1,this.contentBuffer=[],this.dirRecords=[],this.currentSourceOffset=0,this.entriesCount=0,this.currentFile=null,this._sources=[]}d.inherits(_,h),_.prototype.push=function(y){var E=y.meta.percent||0,S=this.entriesCount,T=this._sources.length;this.accumulate?this.contentBuffer.push(y):(this.bytesWritten+=y.data.length,h.prototype.push.call(this,{data:y.data,meta:{currentFile:this.currentFile,percent:S?(E+100*(S-T-1))/S:100}}))},_.prototype.openedSource=function(y){this.currentSourceOffset=this.bytesWritten,this.currentFile=y.file.name;var E=this.streamFiles&&!y.file.dir;if(E){var S=m(y,E,!1,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);this.push({data:S.fileRecord,meta:{percent:0}})}else this.accumulate=!0},_.prototype.closedSource=function(y){this.accumulate=!1;var E=this.streamFiles&&!y.file.dir,S=m(y,E,!0,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);if(this.dirRecords.push(S.dirRecord),E)this.push({data:(function(T){return A.DATA_DESCRIPTOR+f(T.crc32,4)+f(T.compressedSize,4)+f(T.uncompressedSize,4)})(y),meta:{percent:100}});else for(this.push({data:S.fileRecord,meta:{percent:0}});this.contentBuffer.length;)this.push(this.contentBuffer.shift());this.currentFile=null},_.prototype.flush=function(){for(var y=this.bytesWritten,E=0;E<this.dirRecords.length;E++)this.push({data:this.dirRecords[E],meta:{percent:100}});var S=this.bytesWritten-y,T=(function(x,w,J,O,D){var I=d.transformTo("string",D(O));return A.CENTRAL_DIRECTORY_END+"\0\0\0\0"+f(x,2)+f(x,2)+f(w,4)+f(J,4)+f(I.length,2)+I})(this.dirRecords.length,S,y,this.zipComment,this.encodeFileName);this.push({data:T,meta:{percent:100}})},_.prototype.prepareNextSource=function(){this.previous=this._sources.shift(),this.openedSource(this.previous.streamInfo),this.isPaused?this.previous.pause():this.previous.resume()},_.prototype.registerPrevious=function(y){this._sources.push(y);var E=this;return y.on("data",function(S){E.processChunk(S)}),y.on("end",function(){E.closedSource(E.previous.streamInfo),E._sources.length?E.prepareNextSource():E.end()}),y.on("error",function(S){E.error(S)}),this},_.prototype.resume=function(){return!!h.prototype.resume.call(this)&&(!this.previous&&this._sources.length?(this.prepareNextSource(),!0):this.previous||this._sources.length||this.generatedError?void 0:(this.end(),!0))},_.prototype.error=function(y){var E=this._sources;if(!h.prototype.error.call(this,y))return!1;for(var S=0;S<E.length;S++)try{E[S].error(y)}catch{}return!0},_.prototype.lock=function(){h.prototype.lock.call(this);for(var y=this._sources,E=0;E<y.length;E++)y[E].lock()},u.exports=_},{"../crc32":4,"../signature":23,"../stream/GenericWorker":28,"../utf8":31,"../utils":32}],9:[function(s,u,o){var f=s("../compressions"),m=s("./ZipFileWorker");o.generateWorker=function(d,h,p){var v=new m(h.streamFiles,p,h.platform,h.encodeFileName),A=0;try{d.forEach(function(_,y){A++;var E=(function(w,J){var O=w||J,D=f[O];if(!D)throw new Error(O+" is not a valid compression method !");return D})(y.options.compression,h.compression),S=y.options.compressionOptions||h.compressionOptions||{},T=y.dir,x=y.date;y._compressWorker(E,S).withStreamInfo("file",{name:_,dir:T,date:x,comment:y.comment||"",unixPermissions:y.unixPermissions,dosPermissions:y.dosPermissions}).pipe(v)}),v.entriesCount=A}catch(_){v.error(_)}return v}},{"../compressions":3,"./ZipFileWorker":8}],10:[function(s,u,o){function f(){if(!(this instanceof f))return new f;if(arguments.length)throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");this.files=Object.create(null),this.comment=null,this.root="",this.clone=function(){var m=new f;for(var d in this)typeof this[d]!="function"&&(m[d]=this[d]);return m}}(f.prototype=s("./object")).loadAsync=s("./load"),f.support=s("./support"),f.defaults=s("./defaults"),f.version="3.10.2",f.loadAsync=function(m,d){return new f().loadAsync(m,d)},f.external=s("./external"),u.exports=f},{"./defaults":5,"./external":6,"./load":11,"./object":15,"./support":30}],11:[function(s,u,o){var f=s("./utils"),m=s("./external"),d=s("./utf8"),h=s("./zipEntries"),p=s("./stream/Crc32Probe"),v=s("./nodejsUtils");function A(_){return new m.Promise(function(y,E){var S=_.decompressed.getContentWorker().pipe(new p);S.on("error",function(T){E(T)}).on("end",function(){S.streamInfo.crc32!==_.decompressed.crc32?E(new Error("Corrupted zip : CRC32 mismatch")):y()}).resume()})}u.exports=function(_,y){var E=this;return y=f.extend(y||{},{base64:!1,checkCRC32:!1,optimizedBinaryString:!1,createFolders:!1,decodeFileName:d.utf8decode}),v.isNode&&v.isStream(_)?m.Promise.reject(new Error("JSZip can't accept a stream when loading a zip file.")):f.prepareContent("the loaded zip file",_,!0,y.optimizedBinaryString,y.base64).then(function(S){var T=new h(y);return T.load(S),T}).then(function(S){var T=[m.Promise.resolve(S)],x=S.files;if(y.checkCRC32)for(var w=0;w<x.length;w++)T.push(A(x[w]));return m.Promise.all(T)}).then(function(S){for(var T=S.shift(),x=T.files,w=0;w<x.length;w++){var J=x[w],O=J.fileNameStr,D=f.resolve(J.fileNameStr);E.file(D,J.decompressed,{binary:!0,optimizedBinaryString:!0,date:J.date,dir:J.dir,comment:J.fileCommentStr.length?J.fileCommentStr:null,unixPermissions:J.unixPermissions,dosPermissions:J.dosPermissions,createFolders:y.createFolders}),J.dir||(E.file(D).unsafeOriginalName=O)}return T.zipComment.length&&(E.comment=T.zipComment),E})}},{"./external":6,"./nodejsUtils":14,"./stream/Crc32Probe":25,"./utf8":31,"./utils":32,"./zipEntries":33}],12:[function(s,u,o){var f=s("../utils"),m=s("../stream/GenericWorker");function d(h,p){m.call(this,"Nodejs stream input adapter for "+h),this._upstreamEnded=!1,this._bindStream(p)}f.inherits(d,m),d.prototype._bindStream=function(h){var p=this;(this._stream=h).pause(),h.on("data",function(v){p.push({data:v,meta:{percent:0}})}).on("error",function(v){p.isPaused?this.generatedError=v:p.error(v)}).on("end",function(){p.isPaused?p._upstreamEnded=!0:p.end()})},d.prototype.pause=function(){return!!m.prototype.pause.call(this)&&(this._stream.pause(),!0)},d.prototype.resume=function(){return!!m.prototype.resume.call(this)&&(this._upstreamEnded?this.end():this._stream.resume(),!0)},u.exports=d},{"../stream/GenericWorker":28,"../utils":32}],13:[function(s,u,o){var f=s("readable-stream").Readable;function m(d,h,p){f.call(this,h),this._helper=d;var v=this;d.on("data",function(A,_){v.push(A)||v._helper.pause(),p&&p(_)}).on("error",function(A){v.emit("error",A)}).on("end",function(){v.push(null)})}s("../utils").inherits(m,f),m.prototype._read=function(){this._helper.resume()},u.exports=m},{"../utils":32,"readable-stream":16}],14:[function(s,u,o){u.exports={isNode:typeof Buffer<"u",newBufferFrom:function(f,m){if(Buffer.from&&Buffer.from!==Uint8Array.from)return Buffer.from(f,m);if(typeof f=="number")throw new Error('The "data" argument must not be a number');return new Buffer(f,m)},allocBuffer:function(f){if(Buffer.alloc)return Buffer.alloc(f);var m=new Buffer(f);return m.fill(0),m},isBuffer:function(f){return Buffer.isBuffer(f)},isStream:function(f){return f&&typeof f.on=="function"&&typeof f.pause=="function"&&typeof f.resume=="function"}}},{}],15:[function(s,u,o){function f(D,I,B){var te,Y=d.getTypeOf(I),ce=d.extend(B||{},v);ce.date=ce.date||new Date,ce.compression!==null&&(ce.compression=ce.compression.toUpperCase()),typeof ce.unixPermissions=="string"&&(ce.unixPermissions=parseInt(ce.unixPermissions,8)),ce.unixPermissions&&16384&ce.unixPermissions&&(ce.dir=!0),ce.dosPermissions&&16&ce.dosPermissions&&(ce.dir=!0),ce.dir&&(D=x(D)),ce.createFolders&&(te=T(D))&&w.call(this,te,!0);var Ae=Y==="string"&&ce.binary===!1&&ce.base64===!1;B&&B.binary!==void 0||(ce.binary=!Ae),(I instanceof A&&I.uncompressedSize===0||ce.dir||!I||I.length===0)&&(ce.base64=!1,ce.binary=!0,I="",ce.compression="STORE",Y="string");var L=null;L=I instanceof A||I instanceof h?I:E.isNode&&E.isStream(I)?new S(D,I):d.prepareContent(D,I,ce.binary,ce.optimizedBinaryString,ce.base64);var $=new _(D,L,ce);this.files[D]=$}var m=s("./utf8"),d=s("./utils"),h=s("./stream/GenericWorker"),p=s("./stream/StreamHelper"),v=s("./defaults"),A=s("./compressedObject"),_=s("./zipObject"),y=s("./generate"),E=s("./nodejsUtils"),S=s("./nodejs/NodejsStreamInputAdapter"),T=function(D){D.slice(-1)==="/"&&(D=D.substring(0,D.length-1));var I=D.lastIndexOf("/");return 0<I?D.substring(0,I):""},x=function(D){return D.slice(-1)!=="/"&&(D+="/"),D},w=function(D,I){return I=I!==void 0?I:v.createFolders,D=x(D),this.files[D]||f.call(this,D,null,{dir:!0,createFolders:I}),this.files[D]};function J(D){return Object.prototype.toString.call(D)==="[object RegExp]"}var O={load:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},forEach:function(D){var I,B,te;for(I in this.files)te=this.files[I],(B=I.slice(this.root.length,I.length))&&I.slice(0,this.root.length)===this.root&&D(B,te)},filter:function(D){var I=[];return this.forEach(function(B,te){D(B,te)&&I.push(te)}),I},file:function(D,I,B){if(arguments.length!==1)return D=this.root+D,f.call(this,D,I,B),this;if(J(D)){var te=D;return this.filter(function(ce,Ae){return!Ae.dir&&te.test(ce)})}var Y=this.files[this.root+D];return Y&&!Y.dir?Y:null},folder:function(D){if(!D)return this;if(J(D))return this.filter(function(Y,ce){return ce.dir&&D.test(Y)});var I=this.root+D,B=w.call(this,I),te=this.clone();return te.root=B.name,te},remove:function(D){D=this.root+D;var I=this.files[D];if(I||(D.slice(-1)!=="/"&&(D+="/"),I=this.files[D]),I&&!I.dir)delete this.files[D];else for(var B=this.filter(function(Y,ce){return ce.name.slice(0,D.length)===D}),te=0;te<B.length;te++)delete this.files[B[te].name];return this},generate:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},generateInternalStream:function(D){var I,B={};try{if((B=d.extend(D||{},{streamFiles:!1,compression:"STORE",compressionOptions:null,type:"",platform:"DOS",comment:null,mimeType:"application/zip",encodeFileName:m.utf8encode})).type=B.type.toLowerCase(),B.compression=B.compression.toUpperCase(),B.type==="binarystring"&&(B.type="string"),!B.type)throw new Error("No output type specified.");d.checkSupport(B.type),B.platform!=="darwin"&&B.platform!=="freebsd"&&B.platform!=="linux"&&B.platform!=="sunos"||(B.platform="UNIX"),B.platform==="win32"&&(B.platform="DOS");var te=B.comment||this.comment||"";I=y.generateWorker(this,B,te)}catch(Y){(I=new h("error")).error(Y)}return new p(I,B.type||"string",B.mimeType)},generateAsync:function(D,I){return this.generateInternalStream(D).accumulate(I)},generateNodeStream:function(D,I){return(D=D||{}).type||(D.type="nodebuffer"),this.generateInternalStream(D).toNodejsStream(I)}};u.exports=O},{"./compressedObject":2,"./defaults":5,"./generate":9,"./nodejs/NodejsStreamInputAdapter":12,"./nodejsUtils":14,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31,"./utils":32,"./zipObject":35}],16:[function(s,u,o){u.exports=s("stream")},{stream:void 0}],17:[function(s,u,o){var f=s("./DataReader");function m(d){f.call(this,d);for(var h=0;h<this.data.length;h++)d[h]=255&d[h]}s("../utils").inherits(m,f),m.prototype.byteAt=function(d){return this.data[this.zero+d]},m.prototype.lastIndexOfSignature=function(d){for(var h=d.charCodeAt(0),p=d.charCodeAt(1),v=d.charCodeAt(2),A=d.charCodeAt(3),_=this.length-4;0<=_;--_)if(this.data[_]===h&&this.data[_+1]===p&&this.data[_+2]===v&&this.data[_+3]===A)return _-this.zero;return-1},m.prototype.readAndCheckSignature=function(d){var h=d.charCodeAt(0),p=d.charCodeAt(1),v=d.charCodeAt(2),A=d.charCodeAt(3),_=this.readData(4);return h===_[0]&&p===_[1]&&v===_[2]&&A===_[3]},m.prototype.readData=function(d){if(this.checkOffset(d),d===0)return[];var h=this.data.slice(this.zero+this.index,this.zero+this.index+d);return this.index+=d,h},u.exports=m},{"../utils":32,"./DataReader":18}],18:[function(s,u,o){var f=s("../utils");function m(d){this.data=d,this.length=d.length,this.index=0,this.zero=0}m.prototype={checkOffset:function(d){this.checkIndex(this.index+d)},checkIndex:function(d){if(this.length<this.zero+d||d<0)throw new Error("End of data reached (data length = "+this.length+", asked index = "+d+"). Corrupted zip ?")},setIndex:function(d){this.checkIndex(d),this.index=d},skip:function(d){this.setIndex(this.index+d)},byteAt:function(){},readInt:function(d){var h,p=0;for(this.checkOffset(d),h=this.index+d-1;h>=this.index;h--)p=(p<<8)+this.byteAt(h);return this.index+=d,p},readString:function(d){return f.transformTo("string",this.readData(d))},readData:function(){},lastIndexOfSignature:function(){},readAndCheckSignature:function(){},readDate:function(){var d=this.readInt(4);return new Date(Date.UTC(1980+(d>>25&127),(d>>21&15)-1,d>>16&31,d>>11&31,d>>5&63,(31&d)<<1))}},u.exports=m},{"../utils":32}],19:[function(s,u,o){var f=s("./Uint8ArrayReader");function m(d){f.call(this,d)}s("../utils").inherits(m,f),m.prototype.readData=function(d){this.checkOffset(d);var h=this.data.slice(this.zero+this.index,this.zero+this.index+d);return this.index+=d,h},u.exports=m},{"../utils":32,"./Uint8ArrayReader":21}],20:[function(s,u,o){var f=s("./DataReader");function m(d){f.call(this,d)}s("../utils").inherits(m,f),m.prototype.byteAt=function(d){return this.data.charCodeAt(this.zero+d)},m.prototype.lastIndexOfSignature=function(d){return this.data.lastIndexOf(d)-this.zero},m.prototype.readAndCheckSignature=function(d){return d===this.readData(4)},m.prototype.readData=function(d){this.checkOffset(d);var h=this.data.slice(this.zero+this.index,this.zero+this.index+d);return this.index+=d,h},u.exports=m},{"../utils":32,"./DataReader":18}],21:[function(s,u,o){var f=s("./ArrayReader");function m(d){f.call(this,d)}s("../utils").inherits(m,f),m.prototype.readData=function(d){if(this.checkOffset(d),d===0)return new Uint8Array(0);var h=this.data.subarray(this.zero+this.index,this.zero+this.index+d);return this.index+=d,h},u.exports=m},{"../utils":32,"./ArrayReader":17}],22:[function(s,u,o){var f=s("../utils"),m=s("../support"),d=s("./ArrayReader"),h=s("./StringReader"),p=s("./NodeBufferReader"),v=s("./Uint8ArrayReader");u.exports=function(A){var _=f.getTypeOf(A);return f.checkSupport(_),_!=="string"||m.uint8array?_==="nodebuffer"?new p(A):m.uint8array?new v(f.transformTo("uint8array",A)):new d(f.transformTo("array",A)):new h(A)}},{"../support":30,"../utils":32,"./ArrayReader":17,"./NodeBufferReader":19,"./StringReader":20,"./Uint8ArrayReader":21}],23:[function(s,u,o){o.LOCAL_FILE_HEADER="PK",o.CENTRAL_FILE_HEADER="PK",o.CENTRAL_DIRECTORY_END="PK",o.ZIP64_CENTRAL_DIRECTORY_LOCATOR="PK\x07",o.ZIP64_CENTRAL_DIRECTORY_END="PK",o.DATA_DESCRIPTOR="PK\x07\b"},{}],24:[function(s,u,o){var f=s("./GenericWorker"),m=s("../utils");function d(h){f.call(this,"ConvertWorker to "+h),this.destType=h}m.inherits(d,f),d.prototype.processChunk=function(h){this.push({data:m.transformTo(this.destType,h.data),meta:h.meta})},u.exports=d},{"../utils":32,"./GenericWorker":28}],25:[function(s,u,o){var f=s("./GenericWorker"),m=s("../crc32");function d(){f.call(this,"Crc32Probe"),this.withStreamInfo("crc32",0)}s("../utils").inherits(d,f),d.prototype.processChunk=function(h){this.streamInfo.crc32=m(h.data,this.streamInfo.crc32||0),this.push(h)},u.exports=d},{"../crc32":4,"../utils":32,"./GenericWorker":28}],26:[function(s,u,o){var f=s("../utils"),m=s("./GenericWorker");function d(h){m.call(this,"DataLengthProbe for "+h),this.propName=h,this.withStreamInfo(h,0)}f.inherits(d,m),d.prototype.processChunk=function(h){if(h){var p=this.streamInfo[this.propName]||0;this.streamInfo[this.propName]=p+h.data.length}m.prototype.processChunk.call(this,h)},u.exports=d},{"../utils":32,"./GenericWorker":28}],27:[function(s,u,o){var f=s("../utils"),m=s("./GenericWorker");function d(h){m.call(this,"DataWorker");var p=this;this.dataIsReady=!1,this.index=0,this.max=0,this.data=null,this.type="",this._tickScheduled=!1,h.then(function(v){p.dataIsReady=!0,p.data=v,p.max=v&&v.length||0,p.type=f.getTypeOf(v),p.isPaused||p._tickAndRepeat()},function(v){p.error(v)})}f.inherits(d,m),d.prototype.cleanUp=function(){m.prototype.cleanUp.call(this),this.data=null},d.prototype.resume=function(){return!!m.prototype.resume.call(this)&&(!this._tickScheduled&&this.dataIsReady&&(this._tickScheduled=!0,f.delay(this._tickAndRepeat,[],this)),!0)},d.prototype._tickAndRepeat=function(){this._tickScheduled=!1,this.isPaused||this.isFinished||(this._tick(),this.isFinished||(f.delay(this._tickAndRepeat,[],this),this._tickScheduled=!0))},d.prototype._tick=function(){if(this.isPaused||this.isFinished)return!1;var h=null,p=Math.min(this.max,this.index+16384);if(this.index>=this.max)return this.end();switch(this.type){case"string":h=this.data.substring(this.index,p);break;case"uint8array":h=this.data.subarray(this.index,p);break;case"array":case"nodebuffer":h=this.data.slice(this.index,p)}return this.index=p,this.push({data:h,meta:{percent:this.max?this.index/this.max*100:0}})},u.exports=d},{"../utils":32,"./GenericWorker":28}],28:[function(s,u,o){function f(m){this.name=m||"default",this.streamInfo={},this.generatedError=null,this.extraStreamInfo={},this.isPaused=!0,this.isFinished=!1,this.isLocked=!1,this._listeners={data:[],end:[],error:[]},this.previous=null}f.prototype={push:function(m){this.emit("data",m)},end:function(){if(this.isFinished)return!1;this.flush();try{this.emit("end"),this.cleanUp(),this.isFinished=!0}catch(m){this.emit("error",m)}return!0},error:function(m){return!this.isFinished&&(this.isPaused?this.generatedError=m:(this.isFinished=!0,this.emit("error",m),this.previous&&this.previous.error(m),this.cleanUp()),!0)},on:function(m,d){return this._listeners[m].push(d),this},cleanUp:function(){this.streamInfo=this.generatedError=this.extraStreamInfo=null,this._listeners=[]},emit:function(m,d){if(this._listeners[m])for(var h=0;h<this._listeners[m].length;h++)this._listeners[m][h].call(this,d)},pipe:function(m){return m.registerPrevious(this)},registerPrevious:function(m){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.streamInfo=m.streamInfo,this.mergeStreamInfo(),this.previous=m;var d=this;return m.on("data",function(h){d.processChunk(h)}),m.on("end",function(){d.end()}),m.on("error",function(h){d.error(h)}),this},pause:function(){return!this.isPaused&&!this.isFinished&&(this.isPaused=!0,this.previous&&this.previous.pause(),!0)},resume:function(){if(!this.isPaused||this.isFinished)return!1;var m=this.isPaused=!1;return this.generatedError&&(this.error(this.generatedError),m=!0),this.previous&&this.previous.resume(),!m},flush:function(){},processChunk:function(m){this.push(m)},withStreamInfo:function(m,d){return this.extraStreamInfo[m]=d,this.mergeStreamInfo(),this},mergeStreamInfo:function(){for(var m in this.extraStreamInfo)Object.prototype.hasOwnProperty.call(this.extraStreamInfo,m)&&(this.streamInfo[m]=this.extraStreamInfo[m])},lock:function(){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.isLocked=!0,this.previous&&this.previous.lock()},toString:function(){var m="Worker "+this.name;return this.previous?this.previous+" -> "+m:m}},u.exports=f},{}],29:[function(s,u,o){var f=s("../utils"),m=s("./ConvertWorker"),d=s("./GenericWorker"),h=s("../base64"),p=s("../support"),v=s("../external"),A=null;if(p.nodestream)try{A=s("../nodejs/NodejsStreamOutputAdapter")}catch{}function _(E,S){return new v.Promise(function(T,x){var w=[],J=E._internalType,O=E._outputType,D=E._mimeType;E.on("data",function(I,B){w.push(I),S&&S(B)}).on("error",function(I){w=[],x(I)}).on("end",function(){try{var I=(function(B,te,Y){switch(B){case"blob":return f.newBlob(f.transformTo("arraybuffer",te),Y);case"base64":return h.encode(te);default:return f.transformTo(B,te)}})(O,(function(B,te){var Y,ce=0,Ae=null,L=0;for(Y=0;Y<te.length;Y++)L+=te[Y].length;switch(B){case"string":return te.join("");case"array":return Array.prototype.concat.apply([],te);case"uint8array":for(Ae=new Uint8Array(L),Y=0;Y<te.length;Y++)Ae.set(te[Y],ce),ce+=te[Y].length;return Ae;case"nodebuffer":return Buffer.concat(te);default:throw new Error("concat : unsupported type '"+B+"'")}})(J,w),D);T(I)}catch(B){x(B)}w=[]}).resume()})}function y(E,S,T){var x=S;switch(S){case"blob":case"arraybuffer":x="uint8array";break;case"base64":x="string"}try{this._internalType=x,this._outputType=S,this._mimeType=T,f.checkSupport(x),this._worker=E.pipe(new m(x)),E.lock()}catch(w){this._worker=new d("error"),this._worker.error(w)}}y.prototype={accumulate:function(E){return _(this,E)},on:function(E,S){var T=this;return E==="data"?this._worker.on(E,function(x){S.call(T,x.data,x.meta)}):this._worker.on(E,function(){f.delay(S,arguments,T)}),this},resume:function(){return f.delay(this._worker.resume,[],this._worker),this},pause:function(){return this._worker.pause(),this},toNodejsStream:function(E){if(f.checkSupport("nodestream"),this._outputType!=="nodebuffer")throw new Error(this._outputType+" is not supported by this method");return new A(this,{objectMode:this._outputType!=="nodebuffer"},E)}},u.exports=y},{"../base64":1,"../external":6,"../nodejs/NodejsStreamOutputAdapter":13,"../support":30,"../utils":32,"./ConvertWorker":24,"./GenericWorker":28}],30:[function(s,u,o){if(o.base64=!0,o.array=!0,o.string=!0,o.arraybuffer=typeof ArrayBuffer<"u"&&typeof Uint8Array<"u",o.nodebuffer=typeof Buffer<"u",o.uint8array=typeof Uint8Array<"u",typeof ArrayBuffer>"u")o.blob=!1;else{var f=new ArrayBuffer(0);try{o.blob=new Blob([f],{type:"application/zip"}).size===0}catch{try{var m=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);m.append(f),o.blob=m.getBlob("application/zip").size===0}catch{o.blob=!1}}}try{o.nodestream=!!s("readable-stream").Readable}catch{o.nodestream=!1}},{"readable-stream":16}],31:[function(s,u,o){for(var f=s("./utils"),m=s("./support"),d=s("./nodejsUtils"),h=s("./stream/GenericWorker"),p=new Array(256),v=0;v<256;v++)p[v]=252<=v?6:248<=v?5:240<=v?4:224<=v?3:192<=v?2:1;p[254]=p[254]=1;function A(){h.call(this,"utf-8 decode"),this.leftOver=null}function _(){h.call(this,"utf-8 encode")}o.utf8encode=function(y){return m.nodebuffer?d.newBufferFrom(y,"utf-8"):(function(E){var S,T,x,w,J,O=E.length,D=0;for(w=0;w<O;w++)(64512&(T=E.charCodeAt(w)))==55296&&w+1<O&&(64512&(x=E.charCodeAt(w+1)))==56320&&(T=65536+(T-55296<<10)+(x-56320),w++),D+=T<128?1:T<2048?2:T<65536?3:4;for(S=m.uint8array?new Uint8Array(D):new Array(D),w=J=0;J<D;w++)(64512&(T=E.charCodeAt(w)))==55296&&w+1<O&&(64512&(x=E.charCodeAt(w+1)))==56320&&(T=65536+(T-55296<<10)+(x-56320),w++),T<128?S[J++]=T:(T<2048?S[J++]=192|T>>>6:(T<65536?S[J++]=224|T>>>12:(S[J++]=240|T>>>18,S[J++]=128|T>>>12&63),S[J++]=128|T>>>6&63),S[J++]=128|63&T);return S})(y)},o.utf8decode=function(y){return m.nodebuffer?f.transformTo("nodebuffer",y).toString("utf-8"):(function(E){var S,T,x,w,J=E.length,O=new Array(2*J);for(S=T=0;S<J;)if((x=E[S++])<128)O[T++]=x;else if(4<(w=p[x]))O[T++]=65533,S+=w-1;else{for(x&=w===2?31:w===3?15:7;1<w&&S<J;)x=x<<6|63&E[S++],w--;1<w?O[T++]=65533:x<65536?O[T++]=x:(x-=65536,O[T++]=55296|x>>10&1023,O[T++]=56320|1023&x)}return O.length!==T&&(O.subarray?O=O.subarray(0,T):O.length=T),f.applyFromCharCode(O)})(y=f.transformTo(m.uint8array?"uint8array":"array",y))},f.inherits(A,h),A.prototype.processChunk=function(y){var E=f.transformTo(m.uint8array?"uint8array":"array",y.data);if(this.leftOver&&this.leftOver.length){if(m.uint8array){var S=E;(E=new Uint8Array(S.length+this.leftOver.length)).set(this.leftOver,0),E.set(S,this.leftOver.length)}else E=this.leftOver.concat(E);this.leftOver=null}var T=(function(w,J){var O;for((J=J||w.length)>w.length&&(J=w.length),O=J-1;0<=O&&(192&w[O])==128;)O--;return O<0||O===0?J:O+p[w[O]]>J?O:J})(E),x=E;T!==E.length&&(m.uint8array?(x=E.subarray(0,T),this.leftOver=E.subarray(T,E.length)):(x=E.slice(0,T),this.leftOver=E.slice(T,E.length))),this.push({data:o.utf8decode(x),meta:y.meta})},A.prototype.flush=function(){this.leftOver&&this.leftOver.length&&(this.push({data:o.utf8decode(this.leftOver),meta:{}}),this.leftOver=null)},o.Utf8DecodeWorker=A,f.inherits(_,h),_.prototype.processChunk=function(y){this.push({data:o.utf8encode(y.data),meta:y.meta})},o.Utf8EncodeWorker=_},{"./nodejsUtils":14,"./stream/GenericWorker":28,"./support":30,"./utils":32}],32:[function(s,u,o){var f=s("./support"),m=s("./base64"),d=s("./nodejsUtils"),h=s("./external");function p(S){return S}function v(S,T){for(var x=0;x<S.length;++x)T[x]=255&S.charCodeAt(x);return T}s("setimmediate"),o.newBlob=function(S,T){o.checkSupport("blob");try{return new Blob([S],{type:T})}catch{try{var x=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);return x.append(S),x.getBlob(T)}catch{throw new Error("Bug : can't construct the Blob.")}}};var A={stringifyByChunk:function(S,T,x){var w=[],J=0,O=S.length;if(O<=x)return String.fromCharCode.apply(null,S);for(;J<O;)T==="array"||T==="nodebuffer"?w.push(String.fromCharCode.apply(null,S.slice(J,Math.min(J+x,O)))):w.push(String.fromCharCode.apply(null,S.subarray(J,Math.min(J+x,O)))),J+=x;return w.join("")},stringifyByChar:function(S){for(var T="",x=0;x<S.length;x++)T+=String.fromCharCode(S[x]);return T},applyCanBeUsed:{uint8array:(function(){try{return f.uint8array&&String.fromCharCode.apply(null,new Uint8Array(1)).length===1}catch{return!1}})(),nodebuffer:(function(){try{return f.nodebuffer&&String.fromCharCode.apply(null,d.allocBuffer(1)).length===1}catch{return!1}})()}};function _(S){var T=65536,x=o.getTypeOf(S),w=!0;if(x==="uint8array"?w=A.applyCanBeUsed.uint8array:x==="nodebuffer"&&(w=A.applyCanBeUsed.nodebuffer),w)for(;1<T;)try{return A.stringifyByChunk(S,x,T)}catch{T=Math.floor(T/2)}return A.stringifyByChar(S)}function y(S,T){for(var x=0;x<S.length;x++)T[x]=S[x];return T}o.applyFromCharCode=_;var E={};E.string={string:p,array:function(S){return v(S,new Array(S.length))},arraybuffer:function(S){return E.string.uint8array(S).buffer},uint8array:function(S){return v(S,new Uint8Array(S.length))},nodebuffer:function(S){return v(S,d.allocBuffer(S.length))}},E.array={string:_,array:p,arraybuffer:function(S){return new Uint8Array(S).buffer},uint8array:function(S){return new Uint8Array(S)},nodebuffer:function(S){return d.newBufferFrom(S)}},E.arraybuffer={string:function(S){return _(new Uint8Array(S))},array:function(S){return y(new Uint8Array(S),new Array(S.byteLength))},arraybuffer:p,uint8array:function(S){return new Uint8Array(S)},nodebuffer:function(S){return d.newBufferFrom(new Uint8Array(S))}},E.uint8array={string:_,array:function(S){return y(S,new Array(S.length))},arraybuffer:function(S){return S.buffer},uint8array:p,nodebuffer:function(S){return d.newBufferFrom(S)}},E.nodebuffer={string:_,array:function(S){return y(S,new Array(S.length))},arraybuffer:function(S){return E.nodebuffer.uint8array(S).buffer},uint8array:function(S){return y(S,new Uint8Array(S.length))},nodebuffer:p},o.transformTo=function(S,T){if(T=T||"",!S)return T;o.checkSupport(S);var x=o.getTypeOf(T);return E[x][S](T)},o.resolve=function(S){for(var T=S.split("/"),x=[],w=0;w<T.length;w++){var J=T[w];J==="."||J===""&&w!==0&&w!==T.length-1||(J===".."?x.pop():x.push(J))}return x.join("/")},o.getTypeOf=function(S){if(typeof S=="string")return"string";var T=Object.prototype.toString.call(S);return T==="[object Array]"?"array":f.nodebuffer&&d.isBuffer(S)?"nodebuffer":f.uint8array&&T==="[object Uint8Array]"?"uint8array":f.arraybuffer&&T==="[object ArrayBuffer]"?"arraybuffer":void 0},o.checkSupport=function(S){if(!f[S.toLowerCase()])throw new Error(S+" is not supported by this platform")},o.MAX_VALUE_16BITS=65535,o.MAX_VALUE_32BITS=-1,o.pretty=function(S){var T,x,w="";for(x=0;x<(S||"").length;x++)w+="\\x"+((T=S.charCodeAt(x))<16?"0":"")+T.toString(16).toUpperCase();return w},o.delay=function(S,T,x){setImmediate(function(){S.apply(x||null,T||[])})},o.inherits=function(S,T){function x(){}x.prototype=T.prototype,S.prototype=new x},o.extend=function(){var S,T,x={};for(S=0;S<arguments.length;S++)for(T in arguments[S])Object.prototype.hasOwnProperty.call(arguments[S],T)&&x[T]===void 0&&(x[T]=arguments[S][T]);return x},o.prepareContent=function(S,T,x,w,J){return h.Promise.resolve(T).then(function(O){return f.blob&&(O instanceof Blob||["[object File]","[object Blob]"].indexOf(Object.prototype.toString.call(O))!==-1)?Blob.prototype.arrayBuffer!==void 0?O.arrayBuffer():typeof FileReader<"u"?new h.Promise(function(D,I){var B=new FileReader;B.onload=function(te){D(te.target.result)},B.onerror=function(te){I(te.target.error)},B.readAsArrayBuffer(O)}):h.Promise.reject(new Error(S+" is a Blob, but we have no way of reading it.")):O}).then(function(O){var D=o.getTypeOf(O);return D?(D==="arraybuffer"?O=o.transformTo("uint8array",O):D==="string"&&(J?O=m.decode(O):x&&w!==!0&&(O=(function(I){return v(I,f.uint8array?new Uint8Array(I.length):new Array(I.length))})(O))),O):h.Promise.reject(new Error("Can't read the data of '"+S+"'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"))})}},{"./base64":1,"./external":6,"./nodejsUtils":14,"./support":30,setimmediate:54}],33:[function(s,u,o){var f=s("./reader/readerFor"),m=s("./utils"),d=s("./signature"),h=s("./zipEntry"),p=s("./support");function v(A){this.files=[],this.loadOptions=A}v.prototype={checkSignature:function(A){if(!this.reader.readAndCheckSignature(A)){this.reader.index-=4;var _=this.reader.readString(4);throw new Error("Corrupted zip or bug: unexpected signature ("+m.pretty(_)+", expected "+m.pretty(A)+")")}},isSignature:function(A,_){var y=this.reader.index;this.reader.setIndex(A);var E=this.reader.readString(4)===_;return this.reader.setIndex(y),E},readBlockEndOfCentral:function(){this.diskNumber=this.reader.readInt(2),this.diskWithCentralDirStart=this.reader.readInt(2),this.centralDirRecordsOnThisDisk=this.reader.readInt(2),this.centralDirRecords=this.reader.readInt(2),this.centralDirSize=this.reader.readInt(4),this.centralDirOffset=this.reader.readInt(4),this.zipCommentLength=this.reader.readInt(2);var A=this.reader.readData(this.zipCommentLength),_=p.uint8array?"uint8array":"array",y=m.transformTo(_,A);this.zipComment=this.loadOptions.decodeFileName(y)},readBlockZip64EndOfCentral:function(){this.zip64EndOfCentralSize=this.reader.readInt(8),this.reader.skip(4),this.diskNumber=this.reader.readInt(4),this.diskWithCentralDirStart=this.reader.readInt(4),this.centralDirRecordsOnThisDisk=this.reader.readInt(8),this.centralDirRecords=this.reader.readInt(8),this.centralDirSize=this.reader.readInt(8),this.centralDirOffset=this.reader.readInt(8),this.zip64ExtensibleData={};for(var A,_,y,E=this.zip64EndOfCentralSize-44;0<E;)A=this.reader.readInt(2),_=this.reader.readInt(4),y=this.reader.readData(_),this.zip64ExtensibleData[A]={id:A,length:_,value:y}},readBlockZip64EndOfCentralLocator:function(){if(this.diskWithZip64CentralDirStart=this.reader.readInt(4),this.relativeOffsetEndOfZip64CentralDir=this.reader.readInt(8),this.disksCount=this.reader.readInt(4),1<this.disksCount)throw new Error("Multi-volumes zip are not supported")},readLocalFiles:function(){var A,_;for(A=0;A<this.files.length;A++)_=this.files[A],this.reader.setIndex(_.localHeaderOffset),this.checkSignature(d.LOCAL_FILE_HEADER),_.readLocalPart(this.reader),_.handleUTF8(),_.processAttributes()},readCentralDir:function(){var A;for(this.reader.setIndex(this.centralDirOffset);this.reader.readAndCheckSignature(d.CENTRAL_FILE_HEADER);)(A=new h({zip64:this.zip64},this.loadOptions)).readCentralPart(this.reader),this.files.push(A);if(this.centralDirRecords!==this.files.length&&this.centralDirRecords!==0&&this.files.length===0)throw new Error("Corrupted zip or bug: expected "+this.centralDirRecords+" records in central dir, got "+this.files.length)},readEndOfCentral:function(){var A=this.reader.lastIndexOfSignature(d.CENTRAL_DIRECTORY_END);if(A<0)throw this.isSignature(0,d.LOCAL_FILE_HEADER)?new Error("Corrupted zip: can't find end of central directory"):new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html");this.reader.setIndex(A);var _=A;if(this.checkSignature(d.CENTRAL_DIRECTORY_END),this.readBlockEndOfCentral(),this.diskNumber===m.MAX_VALUE_16BITS||this.diskWithCentralDirStart===m.MAX_VALUE_16BITS||this.centralDirRecordsOnThisDisk===m.MAX_VALUE_16BITS||this.centralDirRecords===m.MAX_VALUE_16BITS||this.centralDirSize===m.MAX_VALUE_32BITS||this.centralDirOffset===m.MAX_VALUE_32BITS){if(this.zip64=!0,(A=this.reader.lastIndexOfSignature(d.ZIP64_CENTRAL_DIRECTORY_LOCATOR))<0)throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");if(this.reader.setIndex(A),this.checkSignature(d.ZIP64_CENTRAL_DIRECTORY_LOCATOR),this.readBlockZip64EndOfCentralLocator(),!this.isSignature(this.relativeOffsetEndOfZip64CentralDir,d.ZIP64_CENTRAL_DIRECTORY_END)&&(this.relativeOffsetEndOfZip64CentralDir=this.reader.lastIndexOfSignature(d.ZIP64_CENTRAL_DIRECTORY_END),this.relativeOffsetEndOfZip64CentralDir<0))throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir),this.checkSignature(d.ZIP64_CENTRAL_DIRECTORY_END),this.readBlockZip64EndOfCentral()}var y=this.centralDirOffset+this.centralDirSize;this.zip64&&(y+=20,y+=12+this.zip64EndOfCentralSize);var E=_-y;if(0<E)this.isSignature(_,d.CENTRAL_FILE_HEADER)||(this.reader.zero=E);else if(E<0)throw new Error("Corrupted zip: missing "+Math.abs(E)+" bytes.")},prepareReader:function(A){this.reader=f(A)},load:function(A){this.prepareReader(A),this.readEndOfCentral(),this.readCentralDir(),this.readLocalFiles()}},u.exports=v},{"./reader/readerFor":22,"./signature":23,"./support":30,"./utils":32,"./zipEntry":34}],34:[function(s,u,o){var f=s("./reader/readerFor"),m=s("./utils"),d=s("./compressedObject"),h=s("./crc32"),p=s("./utf8"),v=s("./compressions"),A=s("./support");function _(y,E){this.options=y,this.loadOptions=E}_.prototype={isEncrypted:function(){return(1&this.bitFlag)==1},useUTF8:function(){return(2048&this.bitFlag)==2048},readLocalPart:function(y){var E,S;if(y.skip(22),this.fileNameLength=y.readInt(2),S=y.readInt(2),this.fileName=y.readData(this.fileNameLength),y.skip(S),this.compressedSize===-1||this.uncompressedSize===-1)throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");if((E=(function(T){for(var x in v)if(Object.prototype.hasOwnProperty.call(v,x)&&v[x].magic===T)return v[x];return null})(this.compressionMethod))===null)throw new Error("Corrupted zip : compression "+m.pretty(this.compressionMethod)+" unknown (inner file : "+m.transformTo("string",this.fileName)+")");this.decompressed=new d(this.compressedSize,this.uncompressedSize,this.crc32,E,y.readData(this.compressedSize))},readCentralPart:function(y){this.versionMadeBy=y.readInt(2),y.skip(2),this.bitFlag=y.readInt(2),this.compressionMethod=y.readString(2),this.date=y.readDate(),this.crc32=y.readInt(4),this.compressedSize=y.readInt(4),this.uncompressedSize=y.readInt(4);var E=y.readInt(2);if(this.extraFieldsLength=y.readInt(2),this.fileCommentLength=y.readInt(2),this.diskNumberStart=y.readInt(2),this.internalFileAttributes=y.readInt(2),this.externalFileAttributes=y.readInt(4),this.localHeaderOffset=y.readInt(4),this.isEncrypted())throw new Error("Encrypted zip are not supported");y.skip(E),this.readExtraFields(y),this.parseZIP64ExtraField(y),this.fileComment=y.readData(this.fileCommentLength)},processAttributes:function(){this.unixPermissions=null,this.dosPermissions=null;var y=this.versionMadeBy>>8;this.dir=!!(16&this.externalFileAttributes),y==0&&(this.dosPermissions=63&this.externalFileAttributes),y==3&&(this.unixPermissions=this.externalFileAttributes>>16&65535),this.dir||this.fileNameStr.slice(-1)!=="/"||(this.dir=!0)},parseZIP64ExtraField:function(){if(this.extraFields[1]){var y=f(this.extraFields[1].value);this.uncompressedSize===m.MAX_VALUE_32BITS&&(this.uncompressedSize=y.readInt(8)),this.compressedSize===m.MAX_VALUE_32BITS&&(this.compressedSize=y.readInt(8)),this.localHeaderOffset===m.MAX_VALUE_32BITS&&(this.localHeaderOffset=y.readInt(8)),this.diskNumberStart===m.MAX_VALUE_32BITS&&(this.diskNumberStart=y.readInt(4))}},readExtraFields:function(y){var E,S,T,x=y.index+this.extraFieldsLength;for(this.extraFields||(this.extraFields={});y.index+4<x;)E=y.readInt(2),S=y.readInt(2),T=y.readData(S),this.extraFields[E]={id:E,length:S,value:T};y.setIndex(x)},handleUTF8:function(){var y=A.uint8array?"uint8array":"array";if(this.useUTF8())this.fileNameStr=p.utf8decode(this.fileName),this.fileCommentStr=p.utf8decode(this.fileComment);else{var E=this.findExtraFieldUnicodePath();if(E!==null)this.fileNameStr=E;else{var S=m.transformTo(y,this.fileName);this.fileNameStr=this.loadOptions.decodeFileName(S)}var T=this.findExtraFieldUnicodeComment();if(T!==null)this.fileCommentStr=T;else{var x=m.transformTo(y,this.fileComment);this.fileCommentStr=this.loadOptions.decodeFileName(x)}}},findExtraFieldUnicodePath:function(){var y=this.extraFields[28789];if(y){var E=f(y.value);return E.readInt(1)!==1||h(this.fileName)!==E.readInt(4)?null:p.utf8decode(E.readData(y.length-5))}return null},findExtraFieldUnicodeComment:function(){var y=this.extraFields[25461];if(y){var E=f(y.value);return E.readInt(1)!==1||h(this.fileComment)!==E.readInt(4)?null:p.utf8decode(E.readData(y.length-5))}return null}},u.exports=_},{"./compressedObject":2,"./compressions":3,"./crc32":4,"./reader/readerFor":22,"./support":30,"./utf8":31,"./utils":32}],35:[function(s,u,o){function f(E,S,T){this.name=E,this.dir=T.dir,this.date=T.date,this.comment=T.comment,this.unixPermissions=T.unixPermissions,this.dosPermissions=T.dosPermissions,this._data=S,this._dataBinary=T.binary,this.options={compression:T.compression,compressionOptions:T.compressionOptions}}var m=s("./stream/StreamHelper"),d=s("./stream/DataWorker"),h=s("./utf8"),p=s("./compressedObject"),v=s("./stream/GenericWorker");f.prototype={internalStream:function(E){var S=null,T="string";try{if(!E)throw new Error("No output type specified.");var x=(T=E.toLowerCase())==="string"||T==="text";T!=="binarystring"&&T!=="text"||(T="string"),S=this._decompressWorker();var w=!this._dataBinary;w&&!x&&(S=S.pipe(new h.Utf8EncodeWorker)),!w&&x&&(S=S.pipe(new h.Utf8DecodeWorker))}catch(J){(S=new v("error")).error(J)}return new m(S,T,"")},async:function(E,S){return this.internalStream(E).accumulate(S)},nodeStream:function(E,S){return this.internalStream(E||"nodebuffer").toNodejsStream(S)},_compressWorker:function(E,S){if(this._data instanceof p&&this._data.compression.magic===E.magic)return this._data.getCompressedWorker();var T=this._decompressWorker();return this._dataBinary||(T=T.pipe(new h.Utf8EncodeWorker)),p.createWorkerFrom(T,E,S)},_decompressWorker:function(){return this._data instanceof p?this._data.getContentWorker():this._data instanceof v?this._data:new d(this._data)}};for(var A=["asText","asBinary","asNodeBuffer","asUint8Array","asArrayBuffer"],_=function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},y=0;y<A.length;y++)f.prototype[A[y]]=_;u.exports=f},{"./compressedObject":2,"./stream/DataWorker":27,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31}],36:[function(s,u,o){(function(f){var m,d,h=f.MutationObserver||f.WebKitMutationObserver;if(h){var p=0,v=new h(E),A=f.document.createTextNode("");v.observe(A,{characterData:!0}),m=function(){A.data=p=++p%2}}else if(f.setImmediate||f.MessageChannel===void 0)m="document"in f&&"onreadystatechange"in f.document.createElement("script")?function(){var S=f.document.createElement("script");S.onreadystatechange=function(){E(),S.onreadystatechange=null,S.parentNode.removeChild(S),S=null},f.document.documentElement.appendChild(S)}:function(){setTimeout(E,0)};else{var _=new f.MessageChannel;_.port1.onmessage=E,m=function(){_.port2.postMessage(0)}}var y=[];function E(){var S,T;d=!0;for(var x=y.length;x;){for(T=y,y=[],S=-1;++S<x;)T[S]();x=y.length}d=!1}u.exports=function(S){y.push(S)!==1||d||m()}}).call(this,typeof oa<"u"?oa:typeof self<"u"?self:typeof window<"u"?window:{})},{}],37:[function(s,u,o){var f=s("immediate");function m(){}var d={},h=["REJECTED"],p=["FULFILLED"],v=["PENDING"];function A(x){if(typeof x!="function")throw new TypeError("resolver must be a function");this.state=v,this.queue=[],this.outcome=void 0,x!==m&&S(this,x)}function _(x,w,J){this.promise=x,typeof w=="function"&&(this.onFulfilled=w,this.callFulfilled=this.otherCallFulfilled),typeof J=="function"&&(this.onRejected=J,this.callRejected=this.otherCallRejected)}function y(x,w,J){f(function(){var O;try{O=w(J)}catch(D){return d.reject(x,D)}O===x?d.reject(x,new TypeError("Cannot resolve promise with itself")):d.resolve(x,O)})}function E(x){var w=x&&x.then;if(x&&(typeof x=="object"||typeof x=="function")&&typeof w=="function")return function(){w.apply(x,arguments)}}function S(x,w){var J=!1;function O(B){J||(J=!0,d.reject(x,B))}function D(B){J||(J=!0,d.resolve(x,B))}var I=T(function(){w(D,O)});I.status==="error"&&O(I.value)}function T(x,w){var J={};try{J.value=x(w),J.status="success"}catch(O){J.status="error",J.value=O}return J}(u.exports=A).prototype.finally=function(x){if(typeof x!="function")return this;var w=this.constructor;return this.then(function(J){return w.resolve(x()).then(function(){return J})},function(J){return w.resolve(x()).then(function(){throw J})})},A.prototype.catch=function(x){return this.then(null,x)},A.prototype.then=function(x,w){if(typeof x!="function"&&this.state===p||typeof w!="function"&&this.state===h)return this;var J=new this.constructor(m);return this.state!==v?y(J,this.state===p?x:w,this.outcome):this.queue.push(new _(J,x,w)),J},_.prototype.callFulfilled=function(x){d.resolve(this.promise,x)},_.prototype.otherCallFulfilled=function(x){y(this.promise,this.onFulfilled,x)},_.prototype.callRejected=function(x){d.reject(this.promise,x)},_.prototype.otherCallRejected=function(x){y(this.promise,this.onRejected,x)},d.resolve=function(x,w){var J=T(E,w);if(J.status==="error")return d.reject(x,J.value);var O=J.value;if(O)S(x,O);else{x.state=p,x.outcome=w;for(var D=-1,I=x.queue.length;++D<I;)x.queue[D].callFulfilled(w)}return x},d.reject=function(x,w){x.state=h,x.outcome=w;for(var J=-1,O=x.queue.length;++J<O;)x.queue[J].callRejected(w);return x},A.resolve=function(x){return x instanceof this?x:d.resolve(new this(m),x)},A.reject=function(x){var w=new this(m);return d.reject(w,x)},A.all=function(x){var w=this;if(Object.prototype.toString.call(x)!=="[object Array]")return this.reject(new TypeError("must be an array"));var J=x.length,O=!1;if(!J)return this.resolve([]);for(var D=new Array(J),I=0,B=-1,te=new this(m);++B<J;)Y(x[B],B);return te;function Y(ce,Ae){w.resolve(ce).then(function(L){D[Ae]=L,++I!==J||O||(O=!0,d.resolve(te,D))},function(L){O||(O=!0,d.reject(te,L))})}},A.race=function(x){var w=this;if(Object.prototype.toString.call(x)!=="[object Array]")return this.reject(new TypeError("must be an array"));var J=x.length,O=!1;if(!J)return this.resolve([]);for(var D=-1,I=new this(m);++D<J;)B=x[D],w.resolve(B).then(function(te){O||(O=!0,d.resolve(I,te))},function(te){O||(O=!0,d.reject(I,te))});var B;return I}},{immediate:36}],38:[function(s,u,o){var f={};(0,s("./lib/utils/common").assign)(f,s("./lib/deflate"),s("./lib/inflate"),s("./lib/zlib/constants")),u.exports=f},{"./lib/deflate":39,"./lib/inflate":40,"./lib/utils/common":41,"./lib/zlib/constants":44}],39:[function(s,u,o){var f=s("./zlib/deflate"),m=s("./utils/common"),d=s("./utils/strings"),h=s("./zlib/messages"),p=s("./zlib/zstream"),v=Object.prototype.toString,A=0,_=-1,y=0,E=8;function S(x){if(!(this instanceof S))return new S(x);this.options=m.assign({level:_,method:E,chunkSize:16384,windowBits:15,memLevel:8,strategy:y,to:""},x||{});var w=this.options;w.raw&&0<w.windowBits?w.windowBits=-w.windowBits:w.gzip&&0<w.windowBits&&w.windowBits<16&&(w.windowBits+=16),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new p,this.strm.avail_out=0;var J=f.deflateInit2(this.strm,w.level,w.method,w.windowBits,w.memLevel,w.strategy);if(J!==A)throw new Error(h[J]);if(w.header&&f.deflateSetHeader(this.strm,w.header),w.dictionary){var O;if(O=typeof w.dictionary=="string"?d.string2buf(w.dictionary):v.call(w.dictionary)==="[object ArrayBuffer]"?new Uint8Array(w.dictionary):w.dictionary,(J=f.deflateSetDictionary(this.strm,O))!==A)throw new Error(h[J]);this._dict_set=!0}}function T(x,w){var J=new S(w);if(J.push(x,!0),J.err)throw J.msg||h[J.err];return J.result}S.prototype.push=function(x,w){var J,O,D=this.strm,I=this.options.chunkSize;if(this.ended)return!1;O=w===~~w?w:w===!0?4:0,typeof x=="string"?D.input=d.string2buf(x):v.call(x)==="[object ArrayBuffer]"?D.input=new Uint8Array(x):D.input=x,D.next_in=0,D.avail_in=D.input.length;do{if(D.avail_out===0&&(D.output=new m.Buf8(I),D.next_out=0,D.avail_out=I),(J=f.deflate(D,O))!==1&&J!==A)return this.onEnd(J),!(this.ended=!0);D.avail_out!==0&&(D.avail_in!==0||O!==4&&O!==2)||(this.options.to==="string"?this.onData(d.buf2binstring(m.shrinkBuf(D.output,D.next_out))):this.onData(m.shrinkBuf(D.output,D.next_out)))}while((0<D.avail_in||D.avail_out===0)&&J!==1);return O===4?(J=f.deflateEnd(this.strm),this.onEnd(J),this.ended=!0,J===A):O!==2||(this.onEnd(A),!(D.avail_out=0))},S.prototype.onData=function(x){this.chunks.push(x)},S.prototype.onEnd=function(x){x===A&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=m.flattenChunks(this.chunks)),this.chunks=[],this.err=x,this.msg=this.strm.msg},o.Deflate=S,o.deflate=T,o.deflateRaw=function(x,w){return(w=w||{}).raw=!0,T(x,w)},o.gzip=function(x,w){return(w=w||{}).gzip=!0,T(x,w)}},{"./utils/common":41,"./utils/strings":42,"./zlib/deflate":46,"./zlib/messages":51,"./zlib/zstream":53}],40:[function(s,u,o){var f=s("./zlib/inflate"),m=s("./utils/common"),d=s("./utils/strings"),h=s("./zlib/constants"),p=s("./zlib/messages"),v=s("./zlib/zstream"),A=s("./zlib/gzheader"),_=Object.prototype.toString;function y(S){if(!(this instanceof y))return new y(S);this.options=m.assign({chunkSize:16384,windowBits:0,to:""},S||{});var T=this.options;T.raw&&0<=T.windowBits&&T.windowBits<16&&(T.windowBits=-T.windowBits,T.windowBits===0&&(T.windowBits=-15)),!(0<=T.windowBits&&T.windowBits<16)||S&&S.windowBits||(T.windowBits+=32),15<T.windowBits&&T.windowBits<48&&(15&T.windowBits)==0&&(T.windowBits|=15),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new v,this.strm.avail_out=0;var x=f.inflateInit2(this.strm,T.windowBits);if(x!==h.Z_OK)throw new Error(p[x]);this.header=new A,f.inflateGetHeader(this.strm,this.header)}function E(S,T){var x=new y(T);if(x.push(S,!0),x.err)throw x.msg||p[x.err];return x.result}y.prototype.push=function(S,T){var x,w,J,O,D,I,B=this.strm,te=this.options.chunkSize,Y=this.options.dictionary,ce=!1;if(this.ended)return!1;w=T===~~T?T:T===!0?h.Z_FINISH:h.Z_NO_FLUSH,typeof S=="string"?B.input=d.binstring2buf(S):_.call(S)==="[object ArrayBuffer]"?B.input=new Uint8Array(S):B.input=S,B.next_in=0,B.avail_in=B.input.length;do{if(B.avail_out===0&&(B.output=new m.Buf8(te),B.next_out=0,B.avail_out=te),(x=f.inflate(B,h.Z_NO_FLUSH))===h.Z_NEED_DICT&&Y&&(I=typeof Y=="string"?d.string2buf(Y):_.call(Y)==="[object ArrayBuffer]"?new Uint8Array(Y):Y,x=f.inflateSetDictionary(this.strm,I)),x===h.Z_BUF_ERROR&&ce===!0&&(x=h.Z_OK,ce=!1),x!==h.Z_STREAM_END&&x!==h.Z_OK)return this.onEnd(x),!(this.ended=!0);B.next_out&&(B.avail_out!==0&&x!==h.Z_STREAM_END&&(B.avail_in!==0||w!==h.Z_FINISH&&w!==h.Z_SYNC_FLUSH)||(this.options.to==="string"?(J=d.utf8border(B.output,B.next_out),O=B.next_out-J,D=d.buf2string(B.output,J),B.next_out=O,B.avail_out=te-O,O&&m.arraySet(B.output,B.output,J,O,0),this.onData(D)):this.onData(m.shrinkBuf(B.output,B.next_out)))),B.avail_in===0&&B.avail_out===0&&(ce=!0)}while((0<B.avail_in||B.avail_out===0)&&x!==h.Z_STREAM_END);return x===h.Z_STREAM_END&&(w=h.Z_FINISH),w===h.Z_FINISH?(x=f.inflateEnd(this.strm),this.onEnd(x),this.ended=!0,x===h.Z_OK):w!==h.Z_SYNC_FLUSH||(this.onEnd(h.Z_OK),!(B.avail_out=0))},y.prototype.onData=function(S){this.chunks.push(S)},y.prototype.onEnd=function(S){S===h.Z_OK&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=m.flattenChunks(this.chunks)),this.chunks=[],this.err=S,this.msg=this.strm.msg},o.Inflate=y,o.inflate=E,o.inflateRaw=function(S,T){return(T=T||{}).raw=!0,E(S,T)},o.ungzip=E},{"./utils/common":41,"./utils/strings":42,"./zlib/constants":44,"./zlib/gzheader":47,"./zlib/inflate":49,"./zlib/messages":51,"./zlib/zstream":53}],41:[function(s,u,o){var f=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Int32Array<"u";o.assign=function(h){for(var p=Array.prototype.slice.call(arguments,1);p.length;){var v=p.shift();if(v){if(typeof v!="object")throw new TypeError(v+"must be non-object");for(var A in v)v.hasOwnProperty(A)&&(h[A]=v[A])}}return h},o.shrinkBuf=function(h,p){return h.length===p?h:h.subarray?h.subarray(0,p):(h.length=p,h)};var m={arraySet:function(h,p,v,A,_){if(p.subarray&&h.subarray)h.set(p.subarray(v,v+A),_);else for(var y=0;y<A;y++)h[_+y]=p[v+y]},flattenChunks:function(h){var p,v,A,_,y,E;for(p=A=0,v=h.length;p<v;p++)A+=h[p].length;for(E=new Uint8Array(A),p=_=0,v=h.length;p<v;p++)y=h[p],E.set(y,_),_+=y.length;return E}},d={arraySet:function(h,p,v,A,_){for(var y=0;y<A;y++)h[_+y]=p[v+y]},flattenChunks:function(h){return[].concat.apply([],h)}};o.setTyped=function(h){h?(o.Buf8=Uint8Array,o.Buf16=Uint16Array,o.Buf32=Int32Array,o.assign(o,m)):(o.Buf8=Array,o.Buf16=Array,o.Buf32=Array,o.assign(o,d))},o.setTyped(f)},{}],42:[function(s,u,o){var f=s("./common"),m=!0,d=!0;try{String.fromCharCode.apply(null,[0])}catch{m=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch{d=!1}for(var h=new f.Buf8(256),p=0;p<256;p++)h[p]=252<=p?6:248<=p?5:240<=p?4:224<=p?3:192<=p?2:1;function v(A,_){if(_<65537&&(A.subarray&&d||!A.subarray&&m))return String.fromCharCode.apply(null,f.shrinkBuf(A,_));for(var y="",E=0;E<_;E++)y+=String.fromCharCode(A[E]);return y}h[254]=h[254]=1,o.string2buf=function(A){var _,y,E,S,T,x=A.length,w=0;for(S=0;S<x;S++)(64512&(y=A.charCodeAt(S)))==55296&&S+1<x&&(64512&(E=A.charCodeAt(S+1)))==56320&&(y=65536+(y-55296<<10)+(E-56320),S++),w+=y<128?1:y<2048?2:y<65536?3:4;for(_=new f.Buf8(w),S=T=0;T<w;S++)(64512&(y=A.charCodeAt(S)))==55296&&S+1<x&&(64512&(E=A.charCodeAt(S+1)))==56320&&(y=65536+(y-55296<<10)+(E-56320),S++),y<128?_[T++]=y:(y<2048?_[T++]=192|y>>>6:(y<65536?_[T++]=224|y>>>12:(_[T++]=240|y>>>18,_[T++]=128|y>>>12&63),_[T++]=128|y>>>6&63),_[T++]=128|63&y);return _},o.buf2binstring=function(A){return v(A,A.length)},o.binstring2buf=function(A){for(var _=new f.Buf8(A.length),y=0,E=_.length;y<E;y++)_[y]=A.charCodeAt(y);return _},o.buf2string=function(A,_){var y,E,S,T,x=_||A.length,w=new Array(2*x);for(y=E=0;y<x;)if((S=A[y++])<128)w[E++]=S;else if(4<(T=h[S]))w[E++]=65533,y+=T-1;else{for(S&=T===2?31:T===3?15:7;1<T&&y<x;)S=S<<6|63&A[y++],T--;1<T?w[E++]=65533:S<65536?w[E++]=S:(S-=65536,w[E++]=55296|S>>10&1023,w[E++]=56320|1023&S)}return v(w,E)},o.utf8border=function(A,_){var y;for((_=_||A.length)>A.length&&(_=A.length),y=_-1;0<=y&&(192&A[y])==128;)y--;return y<0||y===0?_:y+h[A[y]]>_?y:_}},{"./common":41}],43:[function(s,u,o){u.exports=function(f,m,d,h){for(var p=65535&f|0,v=f>>>16&65535|0,A=0;d!==0;){for(d-=A=2e3<d?2e3:d;v=v+(p=p+m[h++]|0)|0,--A;);p%=65521,v%=65521}return p|v<<16|0}},{}],44:[function(s,u,o){u.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}},{}],45:[function(s,u,o){var f=(function(){for(var m,d=[],h=0;h<256;h++){m=h;for(var p=0;p<8;p++)m=1&m?3988292384^m>>>1:m>>>1;d[h]=m}return d})();u.exports=function(m,d,h,p){var v=f,A=p+h;m^=-1;for(var _=p;_<A;_++)m=m>>>8^v[255&(m^d[_])];return-1^m}},{}],46:[function(s,u,o){var f,m=s("../utils/common"),d=s("./trees"),h=s("./adler32"),p=s("./crc32"),v=s("./messages"),A=0,_=4,y=0,E=-2,S=-1,T=4,x=2,w=8,J=9,O=286,D=30,I=19,B=2*O+1,te=15,Y=3,ce=258,Ae=ce+Y+1,L=42,$=113,j=1,le=2,F=3,G=4;function me(b,oe){return b.msg=v[oe],oe}function se(b){return(b<<1)-(4<b?9:0)}function be(b){for(var oe=b.length;0<=--oe;)b[oe]=0}function C(b){var oe=b.state,ee=oe.pending;ee>b.avail_out&&(ee=b.avail_out),ee!==0&&(m.arraySet(b.output,oe.pending_buf,oe.pending_out,ee,b.next_out),b.next_out+=ee,oe.pending_out+=ee,b.total_out+=ee,b.avail_out-=ee,oe.pending-=ee,oe.pending===0&&(oe.pending_out=0))}function R(b,oe){d._tr_flush_block(b,0<=b.block_start?b.block_start:-1,b.strstart-b.block_start,oe),b.block_start=b.strstart,C(b.strm)}function ae(b,oe){b.pending_buf[b.pending++]=oe}function ne(b,oe){b.pending_buf[b.pending++]=oe>>>8&255,b.pending_buf[b.pending++]=255&oe}function re(b,oe){var ee,z,M=b.max_chain_length,U=b.strstart,de=b.prev_length,pe=b.nice_match,K=b.strstart>b.w_size-Ae?b.strstart-(b.w_size-Ae):0,he=b.window,ve=b.w_mask,ge=b.prev,Te=b.strstart+ce,Ge=he[U+de-1],Oe=he[U+de];b.prev_length>=b.good_match&&(M>>=2),pe>b.lookahead&&(pe=b.lookahead);do if(he[(ee=oe)+de]===Oe&&he[ee+de-1]===Ge&&he[ee]===he[U]&&he[++ee]===he[U+1]){U+=2,ee++;do;while(he[++U]===he[++ee]&&he[++U]===he[++ee]&&he[++U]===he[++ee]&&he[++U]===he[++ee]&&he[++U]===he[++ee]&&he[++U]===he[++ee]&&he[++U]===he[++ee]&&he[++U]===he[++ee]&&U<Te);if(z=ce-(Te-U),U=Te-ce,de<z){if(b.match_start=oe,pe<=(de=z))break;Ge=he[U+de-1],Oe=he[U+de]}}while((oe=ge[oe&ve])>K&&--M!=0);return de<=b.lookahead?de:b.lookahead}function ye(b){var oe,ee,z,M,U,de,pe,K,he,ve,ge=b.w_size;do{if(M=b.window_size-b.lookahead-b.strstart,b.strstart>=ge+(ge-Ae)){for(m.arraySet(b.window,b.window,ge,ge,0),b.match_start-=ge,b.strstart-=ge,b.block_start-=ge,oe=ee=b.hash_size;z=b.head[--oe],b.head[oe]=ge<=z?z-ge:0,--ee;);for(oe=ee=ge;z=b.prev[--oe],b.prev[oe]=ge<=z?z-ge:0,--ee;);M+=ge}if(b.strm.avail_in===0)break;if(de=b.strm,pe=b.window,K=b.strstart+b.lookahead,he=M,ve=void 0,ve=de.avail_in,he<ve&&(ve=he),ee=ve===0?0:(de.avail_in-=ve,m.arraySet(pe,de.input,de.next_in,ve,K),de.state.wrap===1?de.adler=h(de.adler,pe,ve,K):de.state.wrap===2&&(de.adler=p(de.adler,pe,ve,K)),de.next_in+=ve,de.total_in+=ve,ve),b.lookahead+=ee,b.lookahead+b.insert>=Y)for(U=b.strstart-b.insert,b.ins_h=b.window[U],b.ins_h=(b.ins_h<<b.hash_shift^b.window[U+1])&b.hash_mask;b.insert&&(b.ins_h=(b.ins_h<<b.hash_shift^b.window[U+Y-1])&b.hash_mask,b.prev[U&b.w_mask]=b.head[b.ins_h],b.head[b.ins_h]=U,U++,b.insert--,!(b.lookahead+b.insert<Y)););}while(b.lookahead<Ae&&b.strm.avail_in!==0)}function Ee(b,oe){for(var ee,z;;){if(b.lookahead<Ae){if(ye(b),b.lookahead<Ae&&oe===A)return j;if(b.lookahead===0)break}if(ee=0,b.lookahead>=Y&&(b.ins_h=(b.ins_h<<b.hash_shift^b.window[b.strstart+Y-1])&b.hash_mask,ee=b.prev[b.strstart&b.w_mask]=b.head[b.ins_h],b.head[b.ins_h]=b.strstart),ee!==0&&b.strstart-ee<=b.w_size-Ae&&(b.match_length=re(b,ee)),b.match_length>=Y)if(z=d._tr_tally(b,b.strstart-b.match_start,b.match_length-Y),b.lookahead-=b.match_length,b.match_length<=b.max_lazy_match&&b.lookahead>=Y){for(b.match_length--;b.strstart++,b.ins_h=(b.ins_h<<b.hash_shift^b.window[b.strstart+Y-1])&b.hash_mask,ee=b.prev[b.strstart&b.w_mask]=b.head[b.ins_h],b.head[b.ins_h]=b.strstart,--b.match_length!=0;);b.strstart++}else b.strstart+=b.match_length,b.match_length=0,b.ins_h=b.window[b.strstart],b.ins_h=(b.ins_h<<b.hash_shift^b.window[b.strstart+1])&b.hash_mask;else z=d._tr_tally(b,0,b.window[b.strstart]),b.lookahead--,b.strstart++;if(z&&(R(b,!1),b.strm.avail_out===0))return j}return b.insert=b.strstart<Y-1?b.strstart:Y-1,oe===_?(R(b,!0),b.strm.avail_out===0?F:G):b.last_lit&&(R(b,!1),b.strm.avail_out===0)?j:le}function xe(b,oe){for(var ee,z,M;;){if(b.lookahead<Ae){if(ye(b),b.lookahead<Ae&&oe===A)return j;if(b.lookahead===0)break}if(ee=0,b.lookahead>=Y&&(b.ins_h=(b.ins_h<<b.hash_shift^b.window[b.strstart+Y-1])&b.hash_mask,ee=b.prev[b.strstart&b.w_mask]=b.head[b.ins_h],b.head[b.ins_h]=b.strstart),b.prev_length=b.match_length,b.prev_match=b.match_start,b.match_length=Y-1,ee!==0&&b.prev_length<b.max_lazy_match&&b.strstart-ee<=b.w_size-Ae&&(b.match_length=re(b,ee),b.match_length<=5&&(b.strategy===1||b.match_length===Y&&4096<b.strstart-b.match_start)&&(b.match_length=Y-1)),b.prev_length>=Y&&b.match_length<=b.prev_length){for(M=b.strstart+b.lookahead-Y,z=d._tr_tally(b,b.strstart-1-b.prev_match,b.prev_length-Y),b.lookahead-=b.prev_length-1,b.prev_length-=2;++b.strstart<=M&&(b.ins_h=(b.ins_h<<b.hash_shift^b.window[b.strstart+Y-1])&b.hash_mask,ee=b.prev[b.strstart&b.w_mask]=b.head[b.ins_h],b.head[b.ins_h]=b.strstart),--b.prev_length!=0;);if(b.match_available=0,b.match_length=Y-1,b.strstart++,z&&(R(b,!1),b.strm.avail_out===0))return j}else if(b.match_available){if((z=d._tr_tally(b,0,b.window[b.strstart-1]))&&R(b,!1),b.strstart++,b.lookahead--,b.strm.avail_out===0)return j}else b.match_available=1,b.strstart++,b.lookahead--}return b.match_available&&(z=d._tr_tally(b,0,b.window[b.strstart-1]),b.match_available=0),b.insert=b.strstart<Y-1?b.strstart:Y-1,oe===_?(R(b,!0),b.strm.avail_out===0?F:G):b.last_lit&&(R(b,!1),b.strm.avail_out===0)?j:le}function Se(b,oe,ee,z,M){this.good_length=b,this.max_lazy=oe,this.nice_length=ee,this.max_chain=z,this.func=M}function et(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=w,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new m.Buf16(2*B),this.dyn_dtree=new m.Buf16(2*(2*D+1)),this.bl_tree=new m.Buf16(2*(2*I+1)),be(this.dyn_ltree),be(this.dyn_dtree),be(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new m.Buf16(te+1),this.heap=new m.Buf16(2*O+1),be(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new m.Buf16(2*O+1),be(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}function Xe(b){var oe;return b&&b.state?(b.total_in=b.total_out=0,b.data_type=x,(oe=b.state).pending=0,oe.pending_out=0,oe.wrap<0&&(oe.wrap=-oe.wrap),oe.status=oe.wrap?L:$,b.adler=oe.wrap===2?0:1,oe.last_flush=A,d._tr_init(oe),y):me(b,E)}function Tt(b){var oe=Xe(b);return oe===y&&(function(ee){ee.window_size=2*ee.w_size,be(ee.head),ee.max_lazy_match=f[ee.level].max_lazy,ee.good_match=f[ee.level].good_length,ee.nice_match=f[ee.level].nice_length,ee.max_chain_length=f[ee.level].max_chain,ee.strstart=0,ee.block_start=0,ee.lookahead=0,ee.insert=0,ee.match_length=ee.prev_length=Y-1,ee.match_available=0,ee.ins_h=0})(b.state),oe}function qt(b,oe,ee,z,M,U){if(!b)return E;var de=1;if(oe===S&&(oe=6),z<0?(de=0,z=-z):15<z&&(de=2,z-=16),M<1||J<M||ee!==w||z<8||15<z||oe<0||9<oe||U<0||T<U)return me(b,E);z===8&&(z=9);var pe=new et;return(b.state=pe).strm=b,pe.wrap=de,pe.gzhead=null,pe.w_bits=z,pe.w_size=1<<pe.w_bits,pe.w_mask=pe.w_size-1,pe.hash_bits=M+7,pe.hash_size=1<<pe.hash_bits,pe.hash_mask=pe.hash_size-1,pe.hash_shift=~~((pe.hash_bits+Y-1)/Y),pe.window=new m.Buf8(2*pe.w_size),pe.head=new m.Buf16(pe.hash_size),pe.prev=new m.Buf16(pe.w_size),pe.lit_bufsize=1<<M+6,pe.pending_buf_size=4*pe.lit_bufsize,pe.pending_buf=new m.Buf8(pe.pending_buf_size),pe.d_buf=1*pe.lit_bufsize,pe.l_buf=3*pe.lit_bufsize,pe.level=oe,pe.strategy=U,pe.method=ee,Tt(b)}f=[new Se(0,0,0,0,function(b,oe){var ee=65535;for(ee>b.pending_buf_size-5&&(ee=b.pending_buf_size-5);;){if(b.lookahead<=1){if(ye(b),b.lookahead===0&&oe===A)return j;if(b.lookahead===0)break}b.strstart+=b.lookahead,b.lookahead=0;var z=b.block_start+ee;if((b.strstart===0||b.strstart>=z)&&(b.lookahead=b.strstart-z,b.strstart=z,R(b,!1),b.strm.avail_out===0)||b.strstart-b.block_start>=b.w_size-Ae&&(R(b,!1),b.strm.avail_out===0))return j}return b.insert=0,oe===_?(R(b,!0),b.strm.avail_out===0?F:G):(b.strstart>b.block_start&&(R(b,!1),b.strm.avail_out),j)}),new Se(4,4,8,4,Ee),new Se(4,5,16,8,Ee),new Se(4,6,32,32,Ee),new Se(4,4,16,16,xe),new Se(8,16,32,32,xe),new Se(8,16,128,128,xe),new Se(8,32,128,256,xe),new Se(32,128,258,1024,xe),new Se(32,258,258,4096,xe)],o.deflateInit=function(b,oe){return qt(b,oe,w,15,8,0)},o.deflateInit2=qt,o.deflateReset=Tt,o.deflateResetKeep=Xe,o.deflateSetHeader=function(b,oe){return b&&b.state?b.state.wrap!==2?E:(b.state.gzhead=oe,y):E},o.deflate=function(b,oe){var ee,z,M,U;if(!b||!b.state||5<oe||oe<0)return b?me(b,E):E;if(z=b.state,!b.output||!b.input&&b.avail_in!==0||z.status===666&&oe!==_)return me(b,b.avail_out===0?-5:E);if(z.strm=b,ee=z.last_flush,z.last_flush=oe,z.status===L)if(z.wrap===2)b.adler=0,ae(z,31),ae(z,139),ae(z,8),z.gzhead?(ae(z,(z.gzhead.text?1:0)+(z.gzhead.hcrc?2:0)+(z.gzhead.extra?4:0)+(z.gzhead.name?8:0)+(z.gzhead.comment?16:0)),ae(z,255&z.gzhead.time),ae(z,z.gzhead.time>>8&255),ae(z,z.gzhead.time>>16&255),ae(z,z.gzhead.time>>24&255),ae(z,z.level===9?2:2<=z.strategy||z.level<2?4:0),ae(z,255&z.gzhead.os),z.gzhead.extra&&z.gzhead.extra.length&&(ae(z,255&z.gzhead.extra.length),ae(z,z.gzhead.extra.length>>8&255)),z.gzhead.hcrc&&(b.adler=p(b.adler,z.pending_buf,z.pending,0)),z.gzindex=0,z.status=69):(ae(z,0),ae(z,0),ae(z,0),ae(z,0),ae(z,0),ae(z,z.level===9?2:2<=z.strategy||z.level<2?4:0),ae(z,3),z.status=$);else{var de=w+(z.w_bits-8<<4)<<8;de|=(2<=z.strategy||z.level<2?0:z.level<6?1:z.level===6?2:3)<<6,z.strstart!==0&&(de|=32),de+=31-de%31,z.status=$,ne(z,de),z.strstart!==0&&(ne(z,b.adler>>>16),ne(z,65535&b.adler)),b.adler=1}if(z.status===69)if(z.gzhead.extra){for(M=z.pending;z.gzindex<(65535&z.gzhead.extra.length)&&(z.pending!==z.pending_buf_size||(z.gzhead.hcrc&&z.pending>M&&(b.adler=p(b.adler,z.pending_buf,z.pending-M,M)),C(b),M=z.pending,z.pending!==z.pending_buf_size));)ae(z,255&z.gzhead.extra[z.gzindex]),z.gzindex++;z.gzhead.hcrc&&z.pending>M&&(b.adler=p(b.adler,z.pending_buf,z.pending-M,M)),z.gzindex===z.gzhead.extra.length&&(z.gzindex=0,z.status=73)}else z.status=73;if(z.status===73)if(z.gzhead.name){M=z.pending;do{if(z.pending===z.pending_buf_size&&(z.gzhead.hcrc&&z.pending>M&&(b.adler=p(b.adler,z.pending_buf,z.pending-M,M)),C(b),M=z.pending,z.pending===z.pending_buf_size)){U=1;break}U=z.gzindex<z.gzhead.name.length?255&z.gzhead.name.charCodeAt(z.gzindex++):0,ae(z,U)}while(U!==0);z.gzhead.hcrc&&z.pending>M&&(b.adler=p(b.adler,z.pending_buf,z.pending-M,M)),U===0&&(z.gzindex=0,z.status=91)}else z.status=91;if(z.status===91)if(z.gzhead.comment){M=z.pending;do{if(z.pending===z.pending_buf_size&&(z.gzhead.hcrc&&z.pending>M&&(b.adler=p(b.adler,z.pending_buf,z.pending-M,M)),C(b),M=z.pending,z.pending===z.pending_buf_size)){U=1;break}U=z.gzindex<z.gzhead.comment.length?255&z.gzhead.comment.charCodeAt(z.gzindex++):0,ae(z,U)}while(U!==0);z.gzhead.hcrc&&z.pending>M&&(b.adler=p(b.adler,z.pending_buf,z.pending-M,M)),U===0&&(z.status=103)}else z.status=103;if(z.status===103&&(z.gzhead.hcrc?(z.pending+2>z.pending_buf_size&&C(b),z.pending+2<=z.pending_buf_size&&(ae(z,255&b.adler),ae(z,b.adler>>8&255),b.adler=0,z.status=$)):z.status=$),z.pending!==0){if(C(b),b.avail_out===0)return z.last_flush=-1,y}else if(b.avail_in===0&&se(oe)<=se(ee)&&oe!==_)return me(b,-5);if(z.status===666&&b.avail_in!==0)return me(b,-5);if(b.avail_in!==0||z.lookahead!==0||oe!==A&&z.status!==666){var pe=z.strategy===2?(function(K,he){for(var ve;;){if(K.lookahead===0&&(ye(K),K.lookahead===0)){if(he===A)return j;break}if(K.match_length=0,ve=d._tr_tally(K,0,K.window[K.strstart]),K.lookahead--,K.strstart++,ve&&(R(K,!1),K.strm.avail_out===0))return j}return K.insert=0,he===_?(R(K,!0),K.strm.avail_out===0?F:G):K.last_lit&&(R(K,!1),K.strm.avail_out===0)?j:le})(z,oe):z.strategy===3?(function(K,he){for(var ve,ge,Te,Ge,Oe=K.window;;){if(K.lookahead<=ce){if(ye(K),K.lookahead<=ce&&he===A)return j;if(K.lookahead===0)break}if(K.match_length=0,K.lookahead>=Y&&0<K.strstart&&(ge=Oe[Te=K.strstart-1])===Oe[++Te]&&ge===Oe[++Te]&&ge===Oe[++Te]){Ge=K.strstart+ce;do;while(ge===Oe[++Te]&&ge===Oe[++Te]&&ge===Oe[++Te]&&ge===Oe[++Te]&&ge===Oe[++Te]&&ge===Oe[++Te]&&ge===Oe[++Te]&&ge===Oe[++Te]&&Te<Ge);K.match_length=ce-(Ge-Te),K.match_length>K.lookahead&&(K.match_length=K.lookahead)}if(K.match_length>=Y?(ve=d._tr_tally(K,1,K.match_length-Y),K.lookahead-=K.match_length,K.strstart+=K.match_length,K.match_length=0):(ve=d._tr_tally(K,0,K.window[K.strstart]),K.lookahead--,K.strstart++),ve&&(R(K,!1),K.strm.avail_out===0))return j}return K.insert=0,he===_?(R(K,!0),K.strm.avail_out===0?F:G):K.last_lit&&(R(K,!1),K.strm.avail_out===0)?j:le})(z,oe):f[z.level].func(z,oe);if(pe!==F&&pe!==G||(z.status=666),pe===j||pe===F)return b.avail_out===0&&(z.last_flush=-1),y;if(pe===le&&(oe===1?d._tr_align(z):oe!==5&&(d._tr_stored_block(z,0,0,!1),oe===3&&(be(z.head),z.lookahead===0&&(z.strstart=0,z.block_start=0,z.insert=0))),C(b),b.avail_out===0))return z.last_flush=-1,y}return oe!==_?y:z.wrap<=0?1:(z.wrap===2?(ae(z,255&b.adler),ae(z,b.adler>>8&255),ae(z,b.adler>>16&255),ae(z,b.adler>>24&255),ae(z,255&b.total_in),ae(z,b.total_in>>8&255),ae(z,b.total_in>>16&255),ae(z,b.total_in>>24&255)):(ne(z,b.adler>>>16),ne(z,65535&b.adler)),C(b),0<z.wrap&&(z.wrap=-z.wrap),z.pending!==0?y:1)},o.deflateEnd=function(b){var oe;return b&&b.state?(oe=b.state.status)!==L&&oe!==69&&oe!==73&&oe!==91&&oe!==103&&oe!==$&&oe!==666?me(b,E):(b.state=null,oe===$?me(b,-3):y):E},o.deflateSetDictionary=function(b,oe){var ee,z,M,U,de,pe,K,he,ve=oe.length;if(!b||!b.state||(U=(ee=b.state).wrap)===2||U===1&&ee.status!==L||ee.lookahead)return E;for(U===1&&(b.adler=h(b.adler,oe,ve,0)),ee.wrap=0,ve>=ee.w_size&&(U===0&&(be(ee.head),ee.strstart=0,ee.block_start=0,ee.insert=0),he=new m.Buf8(ee.w_size),m.arraySet(he,oe,ve-ee.w_size,ee.w_size,0),oe=he,ve=ee.w_size),de=b.avail_in,pe=b.next_in,K=b.input,b.avail_in=ve,b.next_in=0,b.input=oe,ye(ee);ee.lookahead>=Y;){for(z=ee.strstart,M=ee.lookahead-(Y-1);ee.ins_h=(ee.ins_h<<ee.hash_shift^ee.window[z+Y-1])&ee.hash_mask,ee.prev[z&ee.w_mask]=ee.head[ee.ins_h],ee.head[ee.ins_h]=z,z++,--M;);ee.strstart=z,ee.lookahead=Y-1,ye(ee)}return ee.strstart+=ee.lookahead,ee.block_start=ee.strstart,ee.insert=ee.lookahead,ee.lookahead=0,ee.match_length=ee.prev_length=Y-1,ee.match_available=0,b.next_in=pe,b.input=K,b.avail_in=de,ee.wrap=U,y},o.deflateInfo="pako deflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./messages":51,"./trees":52}],47:[function(s,u,o){u.exports=function(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1}},{}],48:[function(s,u,o){u.exports=function(f,m){var d,h,p,v,A,_,y,E,S,T,x,w,J,O,D,I,B,te,Y,ce,Ae,L,$,j,le;d=f.state,h=f.next_in,j=f.input,p=h+(f.avail_in-5),v=f.next_out,le=f.output,A=v-(m-f.avail_out),_=v+(f.avail_out-257),y=d.dmax,E=d.wsize,S=d.whave,T=d.wnext,x=d.window,w=d.hold,J=d.bits,O=d.lencode,D=d.distcode,I=(1<<d.lenbits)-1,B=(1<<d.distbits)-1;e:do{J<15&&(w+=j[h++]<<J,J+=8,w+=j[h++]<<J,J+=8),te=O[w&I];t:for(;;){if(w>>>=Y=te>>>24,J-=Y,(Y=te>>>16&255)===0)le[v++]=65535&te;else{if(!(16&Y)){if((64&Y)==0){te=O[(65535&te)+(w&(1<<Y)-1)];continue t}if(32&Y){d.mode=12;break e}f.msg="invalid literal/length code",d.mode=30;break e}ce=65535&te,(Y&=15)&&(J<Y&&(w+=j[h++]<<J,J+=8),ce+=w&(1<<Y)-1,w>>>=Y,J-=Y),J<15&&(w+=j[h++]<<J,J+=8,w+=j[h++]<<J,J+=8),te=D[w&B];n:for(;;){if(w>>>=Y=te>>>24,J-=Y,!(16&(Y=te>>>16&255))){if((64&Y)==0){te=D[(65535&te)+(w&(1<<Y)-1)];continue n}f.msg="invalid distance code",d.mode=30;break e}if(Ae=65535&te,J<(Y&=15)&&(w+=j[h++]<<J,(J+=8)<Y&&(w+=j[h++]<<J,J+=8)),y<(Ae+=w&(1<<Y)-1)){f.msg="invalid distance too far back",d.mode=30;break e}if(w>>>=Y,J-=Y,(Y=v-A)<Ae){if(S<(Y=Ae-Y)&&d.sane){f.msg="invalid distance too far back",d.mode=30;break e}if($=x,(L=0)===T){if(L+=E-Y,Y<ce){for(ce-=Y;le[v++]=x[L++],--Y;);L=v-Ae,$=le}}else if(T<Y){if(L+=E+T-Y,(Y-=T)<ce){for(ce-=Y;le[v++]=x[L++],--Y;);if(L=0,T<ce){for(ce-=Y=T;le[v++]=x[L++],--Y;);L=v-Ae,$=le}}}else if(L+=T-Y,Y<ce){for(ce-=Y;le[v++]=x[L++],--Y;);L=v-Ae,$=le}for(;2<ce;)le[v++]=$[L++],le[v++]=$[L++],le[v++]=$[L++],ce-=3;ce&&(le[v++]=$[L++],1<ce&&(le[v++]=$[L++]))}else{for(L=v-Ae;le[v++]=le[L++],le[v++]=le[L++],le[v++]=le[L++],2<(ce-=3););ce&&(le[v++]=le[L++],1<ce&&(le[v++]=le[L++]))}break}}break}}while(h<p&&v<_);h-=ce=J>>3,w&=(1<<(J-=ce<<3))-1,f.next_in=h,f.next_out=v,f.avail_in=h<p?p-h+5:5-(h-p),f.avail_out=v<_?_-v+257:257-(v-_),d.hold=w,d.bits=J}},{}],49:[function(s,u,o){var f=s("../utils/common"),m=s("./adler32"),d=s("./crc32"),h=s("./inffast"),p=s("./inftrees"),v=1,A=2,_=0,y=-2,E=1,S=852,T=592;function x(L){return(L>>>24&255)+(L>>>8&65280)+((65280&L)<<8)+((255&L)<<24)}function w(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new f.Buf16(320),this.work=new f.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function J(L){var $;return L&&L.state?($=L.state,L.total_in=L.total_out=$.total=0,L.msg="",$.wrap&&(L.adler=1&$.wrap),$.mode=E,$.last=0,$.havedict=0,$.dmax=32768,$.head=null,$.hold=0,$.bits=0,$.lencode=$.lendyn=new f.Buf32(S),$.distcode=$.distdyn=new f.Buf32(T),$.sane=1,$.back=-1,_):y}function O(L){var $;return L&&L.state?(($=L.state).wsize=0,$.whave=0,$.wnext=0,J(L)):y}function D(L,$){var j,le;return L&&L.state?(le=L.state,$<0?(j=0,$=-$):(j=1+($>>4),$<48&&($&=15)),$&&($<8||15<$)?y:(le.window!==null&&le.wbits!==$&&(le.window=null),le.wrap=j,le.wbits=$,O(L))):y}function I(L,$){var j,le;return L?(le=new w,(L.state=le).window=null,(j=D(L,$))!==_&&(L.state=null),j):y}var B,te,Y=!0;function ce(L){if(Y){var $;for(B=new f.Buf32(512),te=new f.Buf32(32),$=0;$<144;)L.lens[$++]=8;for(;$<256;)L.lens[$++]=9;for(;$<280;)L.lens[$++]=7;for(;$<288;)L.lens[$++]=8;for(p(v,L.lens,0,288,B,0,L.work,{bits:9}),$=0;$<32;)L.lens[$++]=5;p(A,L.lens,0,32,te,0,L.work,{bits:5}),Y=!1}L.lencode=B,L.lenbits=9,L.distcode=te,L.distbits=5}function Ae(L,$,j,le){var F,G=L.state;return G.window===null&&(G.wsize=1<<G.wbits,G.wnext=0,G.whave=0,G.window=new f.Buf8(G.wsize)),le>=G.wsize?(f.arraySet(G.window,$,j-G.wsize,G.wsize,0),G.wnext=0,G.whave=G.wsize):(le<(F=G.wsize-G.wnext)&&(F=le),f.arraySet(G.window,$,j-le,F,G.wnext),(le-=F)?(f.arraySet(G.window,$,j-le,le,0),G.wnext=le,G.whave=G.wsize):(G.wnext+=F,G.wnext===G.wsize&&(G.wnext=0),G.whave<G.wsize&&(G.whave+=F))),0}o.inflateReset=O,o.inflateReset2=D,o.inflateResetKeep=J,o.inflateInit=function(L){return I(L,15)},o.inflateInit2=I,o.inflate=function(L,$){var j,le,F,G,me,se,be,C,R,ae,ne,re,ye,Ee,xe,Se,et,Xe,Tt,qt,b,oe,ee,z,M=0,U=new f.Buf8(4),de=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!L||!L.state||!L.output||!L.input&&L.avail_in!==0)return y;(j=L.state).mode===12&&(j.mode=13),me=L.next_out,F=L.output,be=L.avail_out,G=L.next_in,le=L.input,se=L.avail_in,C=j.hold,R=j.bits,ae=se,ne=be,oe=_;e:for(;;)switch(j.mode){case E:if(j.wrap===0){j.mode=13;break}for(;R<16;){if(se===0)break e;se--,C+=le[G++]<<R,R+=8}if(2&j.wrap&&C===35615){U[j.check=0]=255&C,U[1]=C>>>8&255,j.check=d(j.check,U,2,0),R=C=0,j.mode=2;break}if(j.flags=0,j.head&&(j.head.done=!1),!(1&j.wrap)||(((255&C)<<8)+(C>>8))%31){L.msg="incorrect header check",j.mode=30;break}if((15&C)!=8){L.msg="unknown compression method",j.mode=30;break}if(R-=4,b=8+(15&(C>>>=4)),j.wbits===0)j.wbits=b;else if(b>j.wbits){L.msg="invalid window size",j.mode=30;break}j.dmax=1<<b,L.adler=j.check=1,j.mode=512&C?10:12,R=C=0;break;case 2:for(;R<16;){if(se===0)break e;se--,C+=le[G++]<<R,R+=8}if(j.flags=C,(255&j.flags)!=8){L.msg="unknown compression method",j.mode=30;break}if(57344&j.flags){L.msg="unknown header flags set",j.mode=30;break}j.head&&(j.head.text=C>>8&1),512&j.flags&&(U[0]=255&C,U[1]=C>>>8&255,j.check=d(j.check,U,2,0)),R=C=0,j.mode=3;case 3:for(;R<32;){if(se===0)break e;se--,C+=le[G++]<<R,R+=8}j.head&&(j.head.time=C),512&j.flags&&(U[0]=255&C,U[1]=C>>>8&255,U[2]=C>>>16&255,U[3]=C>>>24&255,j.check=d(j.check,U,4,0)),R=C=0,j.mode=4;case 4:for(;R<16;){if(se===0)break e;se--,C+=le[G++]<<R,R+=8}j.head&&(j.head.xflags=255&C,j.head.os=C>>8),512&j.flags&&(U[0]=255&C,U[1]=C>>>8&255,j.check=d(j.check,U,2,0)),R=C=0,j.mode=5;case 5:if(1024&j.flags){for(;R<16;){if(se===0)break e;se--,C+=le[G++]<<R,R+=8}j.length=C,j.head&&(j.head.extra_len=C),512&j.flags&&(U[0]=255&C,U[1]=C>>>8&255,j.check=d(j.check,U,2,0)),R=C=0}else j.head&&(j.head.extra=null);j.mode=6;case 6:if(1024&j.flags&&(se<(re=j.length)&&(re=se),re&&(j.head&&(b=j.head.extra_len-j.length,j.head.extra||(j.head.extra=new Array(j.head.extra_len)),f.arraySet(j.head.extra,le,G,re,b)),512&j.flags&&(j.check=d(j.check,le,re,G)),se-=re,G+=re,j.length-=re),j.length))break e;j.length=0,j.mode=7;case 7:if(2048&j.flags){if(se===0)break e;for(re=0;b=le[G+re++],j.head&&b&&j.length<65536&&(j.head.name+=String.fromCharCode(b)),b&&re<se;);if(512&j.flags&&(j.check=d(j.check,le,re,G)),se-=re,G+=re,b)break e}else j.head&&(j.head.name=null);j.length=0,j.mode=8;case 8:if(4096&j.flags){if(se===0)break e;for(re=0;b=le[G+re++],j.head&&b&&j.length<65536&&(j.head.comment+=String.fromCharCode(b)),b&&re<se;);if(512&j.flags&&(j.check=d(j.check,le,re,G)),se-=re,G+=re,b)break e}else j.head&&(j.head.comment=null);j.mode=9;case 9:if(512&j.flags){for(;R<16;){if(se===0)break e;se--,C+=le[G++]<<R,R+=8}if(C!==(65535&j.check)){L.msg="header crc mismatch",j.mode=30;break}R=C=0}j.head&&(j.head.hcrc=j.flags>>9&1,j.head.done=!0),L.adler=j.check=0,j.mode=12;break;case 10:for(;R<32;){if(se===0)break e;se--,C+=le[G++]<<R,R+=8}L.adler=j.check=x(C),R=C=0,j.mode=11;case 11:if(j.havedict===0)return L.next_out=me,L.avail_out=be,L.next_in=G,L.avail_in=se,j.hold=C,j.bits=R,2;L.adler=j.check=1,j.mode=12;case 12:if($===5||$===6)break e;case 13:if(j.last){C>>>=7&R,R-=7&R,j.mode=27;break}for(;R<3;){if(se===0)break e;se--,C+=le[G++]<<R,R+=8}switch(j.last=1&C,R-=1,3&(C>>>=1)){case 0:j.mode=14;break;case 1:if(ce(j),j.mode=20,$!==6)break;C>>>=2,R-=2;break e;case 2:j.mode=17;break;case 3:L.msg="invalid block type",j.mode=30}C>>>=2,R-=2;break;case 14:for(C>>>=7&R,R-=7&R;R<32;){if(se===0)break e;se--,C+=le[G++]<<R,R+=8}if((65535&C)!=(C>>>16^65535)){L.msg="invalid stored block lengths",j.mode=30;break}if(j.length=65535&C,R=C=0,j.mode=15,$===6)break e;case 15:j.mode=16;case 16:if(re=j.length){if(se<re&&(re=se),be<re&&(re=be),re===0)break e;f.arraySet(F,le,G,re,me),se-=re,G+=re,be-=re,me+=re,j.length-=re;break}j.mode=12;break;case 17:for(;R<14;){if(se===0)break e;se--,C+=le[G++]<<R,R+=8}if(j.nlen=257+(31&C),C>>>=5,R-=5,j.ndist=1+(31&C),C>>>=5,R-=5,j.ncode=4+(15&C),C>>>=4,R-=4,286<j.nlen||30<j.ndist){L.msg="too many length or distance symbols",j.mode=30;break}j.have=0,j.mode=18;case 18:for(;j.have<j.ncode;){for(;R<3;){if(se===0)break e;se--,C+=le[G++]<<R,R+=8}j.lens[de[j.have++]]=7&C,C>>>=3,R-=3}for(;j.have<19;)j.lens[de[j.have++]]=0;if(j.lencode=j.lendyn,j.lenbits=7,ee={bits:j.lenbits},oe=p(0,j.lens,0,19,j.lencode,0,j.work,ee),j.lenbits=ee.bits,oe){L.msg="invalid code lengths set",j.mode=30;break}j.have=0,j.mode=19;case 19:for(;j.have<j.nlen+j.ndist;){for(;Se=(M=j.lencode[C&(1<<j.lenbits)-1])>>>16&255,et=65535&M,!((xe=M>>>24)<=R);){if(se===0)break e;se--,C+=le[G++]<<R,R+=8}if(et<16)C>>>=xe,R-=xe,j.lens[j.have++]=et;else{if(et===16){for(z=xe+2;R<z;){if(se===0)break e;se--,C+=le[G++]<<R,R+=8}if(C>>>=xe,R-=xe,j.have===0){L.msg="invalid bit length repeat",j.mode=30;break}b=j.lens[j.have-1],re=3+(3&C),C>>>=2,R-=2}else if(et===17){for(z=xe+3;R<z;){if(se===0)break e;se--,C+=le[G++]<<R,R+=8}R-=xe,b=0,re=3+(7&(C>>>=xe)),C>>>=3,R-=3}else{for(z=xe+7;R<z;){if(se===0)break e;se--,C+=le[G++]<<R,R+=8}R-=xe,b=0,re=11+(127&(C>>>=xe)),C>>>=7,R-=7}if(j.have+re>j.nlen+j.ndist){L.msg="invalid bit length repeat",j.mode=30;break}for(;re--;)j.lens[j.have++]=b}}if(j.mode===30)break;if(j.lens[256]===0){L.msg="invalid code -- missing end-of-block",j.mode=30;break}if(j.lenbits=9,ee={bits:j.lenbits},oe=p(v,j.lens,0,j.nlen,j.lencode,0,j.work,ee),j.lenbits=ee.bits,oe){L.msg="invalid literal/lengths set",j.mode=30;break}if(j.distbits=6,j.distcode=j.distdyn,ee={bits:j.distbits},oe=p(A,j.lens,j.nlen,j.ndist,j.distcode,0,j.work,ee),j.distbits=ee.bits,oe){L.msg="invalid distances set",j.mode=30;break}if(j.mode=20,$===6)break e;case 20:j.mode=21;case 21:if(6<=se&&258<=be){L.next_out=me,L.avail_out=be,L.next_in=G,L.avail_in=se,j.hold=C,j.bits=R,h(L,ne),me=L.next_out,F=L.output,be=L.avail_out,G=L.next_in,le=L.input,se=L.avail_in,C=j.hold,R=j.bits,j.mode===12&&(j.back=-1);break}for(j.back=0;Se=(M=j.lencode[C&(1<<j.lenbits)-1])>>>16&255,et=65535&M,!((xe=M>>>24)<=R);){if(se===0)break e;se--,C+=le[G++]<<R,R+=8}if(Se&&(240&Se)==0){for(Xe=xe,Tt=Se,qt=et;Se=(M=j.lencode[qt+((C&(1<<Xe+Tt)-1)>>Xe)])>>>16&255,et=65535&M,!(Xe+(xe=M>>>24)<=R);){if(se===0)break e;se--,C+=le[G++]<<R,R+=8}C>>>=Xe,R-=Xe,j.back+=Xe}if(C>>>=xe,R-=xe,j.back+=xe,j.length=et,Se===0){j.mode=26;break}if(32&Se){j.back=-1,j.mode=12;break}if(64&Se){L.msg="invalid literal/length code",j.mode=30;break}j.extra=15&Se,j.mode=22;case 22:if(j.extra){for(z=j.extra;R<z;){if(se===0)break e;se--,C+=le[G++]<<R,R+=8}j.length+=C&(1<<j.extra)-1,C>>>=j.extra,R-=j.extra,j.back+=j.extra}j.was=j.length,j.mode=23;case 23:for(;Se=(M=j.distcode[C&(1<<j.distbits)-1])>>>16&255,et=65535&M,!((xe=M>>>24)<=R);){if(se===0)break e;se--,C+=le[G++]<<R,R+=8}if((240&Se)==0){for(Xe=xe,Tt=Se,qt=et;Se=(M=j.distcode[qt+((C&(1<<Xe+Tt)-1)>>Xe)])>>>16&255,et=65535&M,!(Xe+(xe=M>>>24)<=R);){if(se===0)break e;se--,C+=le[G++]<<R,R+=8}C>>>=Xe,R-=Xe,j.back+=Xe}if(C>>>=xe,R-=xe,j.back+=xe,64&Se){L.msg="invalid distance code",j.mode=30;break}j.offset=et,j.extra=15&Se,j.mode=24;case 24:if(j.extra){for(z=j.extra;R<z;){if(se===0)break e;se--,C+=le[G++]<<R,R+=8}j.offset+=C&(1<<j.extra)-1,C>>>=j.extra,R-=j.extra,j.back+=j.extra}if(j.offset>j.dmax){L.msg="invalid distance too far back",j.mode=30;break}j.mode=25;case 25:if(be===0)break e;if(re=ne-be,j.offset>re){if((re=j.offset-re)>j.whave&&j.sane){L.msg="invalid distance too far back",j.mode=30;break}ye=re>j.wnext?(re-=j.wnext,j.wsize-re):j.wnext-re,re>j.length&&(re=j.length),Ee=j.window}else Ee=F,ye=me-j.offset,re=j.length;for(be<re&&(re=be),be-=re,j.length-=re;F[me++]=Ee[ye++],--re;);j.length===0&&(j.mode=21);break;case 26:if(be===0)break e;F[me++]=j.length,be--,j.mode=21;break;case 27:if(j.wrap){for(;R<32;){if(se===0)break e;se--,C|=le[G++]<<R,R+=8}if(ne-=be,L.total_out+=ne,j.total+=ne,ne&&(L.adler=j.check=j.flags?d(j.check,F,ne,me-ne):m(j.check,F,ne,me-ne)),ne=be,(j.flags?C:x(C))!==j.check){L.msg="incorrect data check",j.mode=30;break}R=C=0}j.mode=28;case 28:if(j.wrap&&j.flags){for(;R<32;){if(se===0)break e;se--,C+=le[G++]<<R,R+=8}if(C!==(4294967295&j.total)){L.msg="incorrect length check",j.mode=30;break}R=C=0}j.mode=29;case 29:oe=1;break e;case 30:oe=-3;break e;case 31:return-4;case 32:default:return y}return L.next_out=me,L.avail_out=be,L.next_in=G,L.avail_in=se,j.hold=C,j.bits=R,(j.wsize||ne!==L.avail_out&&j.mode<30&&(j.mode<27||$!==4))&&Ae(L,L.output,L.next_out,ne-L.avail_out)?(j.mode=31,-4):(ae-=L.avail_in,ne-=L.avail_out,L.total_in+=ae,L.total_out+=ne,j.total+=ne,j.wrap&&ne&&(L.adler=j.check=j.flags?d(j.check,F,ne,L.next_out-ne):m(j.check,F,ne,L.next_out-ne)),L.data_type=j.bits+(j.last?64:0)+(j.mode===12?128:0)+(j.mode===20||j.mode===15?256:0),(ae==0&&ne===0||$===4)&&oe===_&&(oe=-5),oe)},o.inflateEnd=function(L){if(!L||!L.state)return y;var $=L.state;return $.window&&($.window=null),L.state=null,_},o.inflateGetHeader=function(L,$){var j;return L&&L.state?(2&(j=L.state).wrap)==0?y:((j.head=$).done=!1,_):y},o.inflateSetDictionary=function(L,$){var j,le=$.length;return L&&L.state?(j=L.state).wrap!==0&&j.mode!==11?y:j.mode===11&&m(1,$,le,0)!==j.check?-3:Ae(L,$,le,le)?(j.mode=31,-4):(j.havedict=1,_):y},o.inflateInfo="pako inflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./inffast":48,"./inftrees":50}],50:[function(s,u,o){var f=s("../utils/common"),m=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],d=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],h=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],p=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];u.exports=function(v,A,_,y,E,S,T,x){var w,J,O,D,I,B,te,Y,ce,Ae=x.bits,L=0,$=0,j=0,le=0,F=0,G=0,me=0,se=0,be=0,C=0,R=null,ae=0,ne=new f.Buf16(16),re=new f.Buf16(16),ye=null,Ee=0;for(L=0;L<=15;L++)ne[L]=0;for($=0;$<y;$++)ne[A[_+$]]++;for(F=Ae,le=15;1<=le&&ne[le]===0;le--);if(le<F&&(F=le),le===0)return E[S++]=20971520,E[S++]=20971520,x.bits=1,0;for(j=1;j<le&&ne[j]===0;j++);for(F<j&&(F=j),L=se=1;L<=15;L++)if(se<<=1,(se-=ne[L])<0)return-1;if(0<se&&(v===0||le!==1))return-1;for(re[1]=0,L=1;L<15;L++)re[L+1]=re[L]+ne[L];for($=0;$<y;$++)A[_+$]!==0&&(T[re[A[_+$]]++]=$);if(B=v===0?(R=ye=T,19):v===1?(R=m,ae-=257,ye=d,Ee-=257,256):(R=h,ye=p,-1),L=j,I=S,me=$=C=0,O=-1,D=(be=1<<(G=F))-1,v===1&&852<be||v===2&&592<be)return 1;for(;;){for(te=L-me,ce=T[$]<B?(Y=0,T[$]):T[$]>B?(Y=ye[Ee+T[$]],R[ae+T[$]]):(Y=96,0),w=1<<L-me,j=J=1<<G;E[I+(C>>me)+(J-=w)]=te<<24|Y<<16|ce|0,J!==0;);for(w=1<<L-1;C&w;)w>>=1;if(w!==0?(C&=w-1,C+=w):C=0,$++,--ne[L]==0){if(L===le)break;L=A[_+T[$]]}if(F<L&&(C&D)!==O){for(me===0&&(me=F),I+=j,se=1<<(G=L-me);G+me<le&&!((se-=ne[G+me])<=0);)G++,se<<=1;if(be+=1<<G,v===1&&852<be||v===2&&592<be)return 1;E[O=C&D]=F<<24|G<<16|I-S|0}}return C!==0&&(E[I+C]=L-me<<24|64<<16|0),x.bits=F,0}},{"../utils/common":41}],51:[function(s,u,o){u.exports={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"}},{}],52:[function(s,u,o){var f=s("../utils/common"),m=0,d=1;function h(M){for(var U=M.length;0<=--U;)M[U]=0}var p=0,v=29,A=256,_=A+1+v,y=30,E=19,S=2*_+1,T=15,x=16,w=7,J=256,O=16,D=17,I=18,B=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],te=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],Y=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],ce=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],Ae=new Array(2*(_+2));h(Ae);var L=new Array(2*y);h(L);var $=new Array(512);h($);var j=new Array(256);h(j);var le=new Array(v);h(le);var F,G,me,se=new Array(y);function be(M,U,de,pe,K){this.static_tree=M,this.extra_bits=U,this.extra_base=de,this.elems=pe,this.max_length=K,this.has_stree=M&&M.length}function C(M,U){this.dyn_tree=M,this.max_code=0,this.stat_desc=U}function R(M){return M<256?$[M]:$[256+(M>>>7)]}function ae(M,U){M.pending_buf[M.pending++]=255&U,M.pending_buf[M.pending++]=U>>>8&255}function ne(M,U,de){M.bi_valid>x-de?(M.bi_buf|=U<<M.bi_valid&65535,ae(M,M.bi_buf),M.bi_buf=U>>x-M.bi_valid,M.bi_valid+=de-x):(M.bi_buf|=U<<M.bi_valid&65535,M.bi_valid+=de)}function re(M,U,de){ne(M,de[2*U],de[2*U+1])}function ye(M,U){for(var de=0;de|=1&M,M>>>=1,de<<=1,0<--U;);return de>>>1}function Ee(M,U,de){var pe,K,he=new Array(T+1),ve=0;for(pe=1;pe<=T;pe++)he[pe]=ve=ve+de[pe-1]<<1;for(K=0;K<=U;K++){var ge=M[2*K+1];ge!==0&&(M[2*K]=ye(he[ge]++,ge))}}function xe(M){var U;for(U=0;U<_;U++)M.dyn_ltree[2*U]=0;for(U=0;U<y;U++)M.dyn_dtree[2*U]=0;for(U=0;U<E;U++)M.bl_tree[2*U]=0;M.dyn_ltree[2*J]=1,M.opt_len=M.static_len=0,M.last_lit=M.matches=0}function Se(M){8<M.bi_valid?ae(M,M.bi_buf):0<M.bi_valid&&(M.pending_buf[M.pending++]=M.bi_buf),M.bi_buf=0,M.bi_valid=0}function et(M,U,de,pe){var K=2*U,he=2*de;return M[K]<M[he]||M[K]===M[he]&&pe[U]<=pe[de]}function Xe(M,U,de){for(var pe=M.heap[de],K=de<<1;K<=M.heap_len&&(K<M.heap_len&&et(U,M.heap[K+1],M.heap[K],M.depth)&&K++,!et(U,pe,M.heap[K],M.depth));)M.heap[de]=M.heap[K],de=K,K<<=1;M.heap[de]=pe}function Tt(M,U,de){var pe,K,he,ve,ge=0;if(M.last_lit!==0)for(;pe=M.pending_buf[M.d_buf+2*ge]<<8|M.pending_buf[M.d_buf+2*ge+1],K=M.pending_buf[M.l_buf+ge],ge++,pe===0?re(M,K,U):(re(M,(he=j[K])+A+1,U),(ve=B[he])!==0&&ne(M,K-=le[he],ve),re(M,he=R(--pe),de),(ve=te[he])!==0&&ne(M,pe-=se[he],ve)),ge<M.last_lit;);re(M,J,U)}function qt(M,U){var de,pe,K,he=U.dyn_tree,ve=U.stat_desc.static_tree,ge=U.stat_desc.has_stree,Te=U.stat_desc.elems,Ge=-1;for(M.heap_len=0,M.heap_max=S,de=0;de<Te;de++)he[2*de]!==0?(M.heap[++M.heap_len]=Ge=de,M.depth[de]=0):he[2*de+1]=0;for(;M.heap_len<2;)he[2*(K=M.heap[++M.heap_len]=Ge<2?++Ge:0)]=1,M.depth[K]=0,M.opt_len--,ge&&(M.static_len-=ve[2*K+1]);for(U.max_code=Ge,de=M.heap_len>>1;1<=de;de--)Xe(M,he,de);for(K=Te;de=M.heap[1],M.heap[1]=M.heap[M.heap_len--],Xe(M,he,1),pe=M.heap[1],M.heap[--M.heap_max]=de,M.heap[--M.heap_max]=pe,he[2*K]=he[2*de]+he[2*pe],M.depth[K]=(M.depth[de]>=M.depth[pe]?M.depth[de]:M.depth[pe])+1,he[2*de+1]=he[2*pe+1]=K,M.heap[1]=K++,Xe(M,he,1),2<=M.heap_len;);M.heap[--M.heap_max]=M.heap[1],(function(Oe,Ct){var kn,Ft,fa,Ie,mt,Vt,at=Ct.dyn_tree,Mi=Ct.max_code,fr=Ct.stat_desc.static_tree,dr=Ct.stat_desc.has_stree,za=Ct.stat_desc.extra_bits,da=Ct.stat_desc.extra_base,cn=Ct.stat_desc.max_length,Yt=0;for(Ie=0;Ie<=T;Ie++)Oe.bl_count[Ie]=0;for(at[2*Oe.heap[Oe.heap_max]+1]=0,kn=Oe.heap_max+1;kn<S;kn++)cn<(Ie=at[2*at[2*(Ft=Oe.heap[kn])+1]+1]+1)&&(Ie=cn,Yt++),at[2*Ft+1]=Ie,Mi<Ft||(Oe.bl_count[Ie]++,mt=0,da<=Ft&&(mt=za[Ft-da]),Vt=at[2*Ft],Oe.opt_len+=Vt*(Ie+mt),dr&&(Oe.static_len+=Vt*(fr[2*Ft+1]+mt)));if(Yt!==0){do{for(Ie=cn-1;Oe.bl_count[Ie]===0;)Ie--;Oe.bl_count[Ie]--,Oe.bl_count[Ie+1]+=2,Oe.bl_count[cn]--,Yt-=2}while(0<Yt);for(Ie=cn;Ie!==0;Ie--)for(Ft=Oe.bl_count[Ie];Ft!==0;)Mi<(fa=Oe.heap[--kn])||(at[2*fa+1]!==Ie&&(Oe.opt_len+=(Ie-at[2*fa+1])*at[2*fa],at[2*fa+1]=Ie),Ft--)}})(M,U),Ee(he,Ge,M.bl_count)}function b(M,U,de){var pe,K,he=-1,ve=U[1],ge=0,Te=7,Ge=4;for(ve===0&&(Te=138,Ge=3),U[2*(de+1)+1]=65535,pe=0;pe<=de;pe++)K=ve,ve=U[2*(pe+1)+1],++ge<Te&&K===ve||(ge<Ge?M.bl_tree[2*K]+=ge:K!==0?(K!==he&&M.bl_tree[2*K]++,M.bl_tree[2*O]++):ge<=10?M.bl_tree[2*D]++:M.bl_tree[2*I]++,he=K,Ge=(ge=0)===ve?(Te=138,3):K===ve?(Te=6,3):(Te=7,4))}function oe(M,U,de){var pe,K,he=-1,ve=U[1],ge=0,Te=7,Ge=4;for(ve===0&&(Te=138,Ge=3),pe=0;pe<=de;pe++)if(K=ve,ve=U[2*(pe+1)+1],!(++ge<Te&&K===ve)){if(ge<Ge)for(;re(M,K,M.bl_tree),--ge!=0;);else K!==0?(K!==he&&(re(M,K,M.bl_tree),ge--),re(M,O,M.bl_tree),ne(M,ge-3,2)):ge<=10?(re(M,D,M.bl_tree),ne(M,ge-3,3)):(re(M,I,M.bl_tree),ne(M,ge-11,7));he=K,Ge=(ge=0)===ve?(Te=138,3):K===ve?(Te=6,3):(Te=7,4)}}h(se);var ee=!1;function z(M,U,de,pe){ne(M,(p<<1)+(pe?1:0),3),(function(K,he,ve,ge){Se(K),ae(K,ve),ae(K,~ve),f.arraySet(K.pending_buf,K.window,he,ve,K.pending),K.pending+=ve})(M,U,de)}o._tr_init=function(M){ee||((function(){var U,de,pe,K,he,ve=new Array(T+1);for(K=pe=0;K<v-1;K++)for(le[K]=pe,U=0;U<1<<B[K];U++)j[pe++]=K;for(j[pe-1]=K,K=he=0;K<16;K++)for(se[K]=he,U=0;U<1<<te[K];U++)$[he++]=K;for(he>>=7;K<y;K++)for(se[K]=he<<7,U=0;U<1<<te[K]-7;U++)$[256+he++]=K;for(de=0;de<=T;de++)ve[de]=0;for(U=0;U<=143;)Ae[2*U+1]=8,U++,ve[8]++;for(;U<=255;)Ae[2*U+1]=9,U++,ve[9]++;for(;U<=279;)Ae[2*U+1]=7,U++,ve[7]++;for(;U<=287;)Ae[2*U+1]=8,U++,ve[8]++;for(Ee(Ae,_+1,ve),U=0;U<y;U++)L[2*U+1]=5,L[2*U]=ye(U,5);F=new be(Ae,B,A+1,_,T),G=new be(L,te,0,y,T),me=new be(new Array(0),Y,0,E,w)})(),ee=!0),M.l_desc=new C(M.dyn_ltree,F),M.d_desc=new C(M.dyn_dtree,G),M.bl_desc=new C(M.bl_tree,me),M.bi_buf=0,M.bi_valid=0,xe(M)},o._tr_stored_block=z,o._tr_flush_block=function(M,U,de,pe){var K,he,ve=0;0<M.level?(M.strm.data_type===2&&(M.strm.data_type=(function(ge){var Te,Ge=4093624447;for(Te=0;Te<=31;Te++,Ge>>>=1)if(1&Ge&&ge.dyn_ltree[2*Te]!==0)return m;if(ge.dyn_ltree[18]!==0||ge.dyn_ltree[20]!==0||ge.dyn_ltree[26]!==0)return d;for(Te=32;Te<A;Te++)if(ge.dyn_ltree[2*Te]!==0)return d;return m})(M)),qt(M,M.l_desc),qt(M,M.d_desc),ve=(function(ge){var Te;for(b(ge,ge.dyn_ltree,ge.l_desc.max_code),b(ge,ge.dyn_dtree,ge.d_desc.max_code),qt(ge,ge.bl_desc),Te=E-1;3<=Te&&ge.bl_tree[2*ce[Te]+1]===0;Te--);return ge.opt_len+=3*(Te+1)+5+5+4,Te})(M),K=M.opt_len+3+7>>>3,(he=M.static_len+3+7>>>3)<=K&&(K=he)):K=he=de+5,de+4<=K&&U!==-1?z(M,U,de,pe):M.strategy===4||he===K?(ne(M,2+(pe?1:0),3),Tt(M,Ae,L)):(ne(M,4+(pe?1:0),3),(function(ge,Te,Ge,Oe){var Ct;for(ne(ge,Te-257,5),ne(ge,Ge-1,5),ne(ge,Oe-4,4),Ct=0;Ct<Oe;Ct++)ne(ge,ge.bl_tree[2*ce[Ct]+1],3);oe(ge,ge.dyn_ltree,Te-1),oe(ge,ge.dyn_dtree,Ge-1)})(M,M.l_desc.max_code+1,M.d_desc.max_code+1,ve+1),Tt(M,M.dyn_ltree,M.dyn_dtree)),xe(M),pe&&Se(M)},o._tr_tally=function(M,U,de){return M.pending_buf[M.d_buf+2*M.last_lit]=U>>>8&255,M.pending_buf[M.d_buf+2*M.last_lit+1]=255&U,M.pending_buf[M.l_buf+M.last_lit]=255&de,M.last_lit++,U===0?M.dyn_ltree[2*de]++:(M.matches++,U--,M.dyn_ltree[2*(j[de]+A+1)]++,M.dyn_dtree[2*R(U)]++),M.last_lit===M.lit_bufsize-1},o._tr_align=function(M){ne(M,2,3),re(M,J,Ae),(function(U){U.bi_valid===16?(ae(U,U.bi_buf),U.bi_buf=0,U.bi_valid=0):8<=U.bi_valid&&(U.pending_buf[U.pending++]=255&U.bi_buf,U.bi_buf>>=8,U.bi_valid-=8)})(M)}},{"../utils/common":41}],53:[function(s,u,o){u.exports=function(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}},{}],54:[function(s,u,o){(function(f){(function(m,d){if(!m.setImmediate){var h,p,v,A,_=1,y={},E=!1,S=m.document,T=Object.getPrototypeOf&&Object.getPrototypeOf(m);T=T&&T.setTimeout?T:m,h={}.toString.call(m.process)==="[object process]"?function(O){process.nextTick(function(){w(O)})}:(function(){if(m.postMessage&&!m.importScripts){var O=!0,D=m.onmessage;return m.onmessage=function(){O=!1},m.postMessage("","*"),m.onmessage=D,O}})()?(A="setImmediate$"+Math.random()+"$",m.addEventListener?m.addEventListener("message",J,!1):m.attachEvent("onmessage",J),function(O){m.postMessage(A+O,"*")}):m.MessageChannel?((v=new MessageChannel).port1.onmessage=function(O){w(O.data)},function(O){v.port2.postMessage(O)}):S&&"onreadystatechange"in S.createElement("script")?(p=S.documentElement,function(O){var D=S.createElement("script");D.onreadystatechange=function(){w(O),D.onreadystatechange=null,p.removeChild(D),D=null},p.appendChild(D)}):function(O){setTimeout(w,0,O)},T.setImmediate=function(O){typeof O!="function"&&(O=new Function(""+O));for(var D=new Array(arguments.length-1),I=0;I<D.length;I++)D[I]=arguments[I+1];var B={callback:O,args:D};return y[_]=B,h(_),_++},T.clearImmediate=x}function x(O){delete y[O]}function w(O){if(E)setTimeout(w,0,O);else{var D=y[O];if(D){E=!0;try{(function(I){var B=I.callback,te=I.args;switch(te.length){case 0:B();break;case 1:B(te[0]);break;case 2:B(te[0],te[1]);break;case 3:B(te[0],te[1],te[2]);break;default:B.apply(d,te)}})(D)}finally{x(O),E=!1}}}}function J(O){O.source===m&&typeof O.data=="string"&&O.data.indexOf(A)===0&&w(+O.data.slice(A.length))}})(typeof self>"u"?f===void 0?this:f:self)}).call(this,typeof oa<"u"?oa:typeof self<"u"?self:typeof window<"u"?window:{})},{}]},{},[10])(10)})})(ko)),ko.exports}var tj=ej();const nj=Io(tj);var er={exports:{}},aj=er.exports,Fp;function sj(){return Fp||(Fp=1,(function(r,i){(function(s,u){u()})(aj,function(){function s(p,v){return typeof v>"u"?v={autoBom:!1}:typeof v!="object"&&(console.warn("Deprecated: Expected third argument to be a object"),v={autoBom:!v}),v.autoBom&&/^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(p.type)?new Blob(["\uFEFF",p],{type:p.type}):p}function u(p,v,A){var _=new XMLHttpRequest;_.open("GET",p),_.responseType="blob",_.onload=function(){h(_.response,v,A)},_.onerror=function(){console.error("could not download file")},_.send()}function o(p){var v=new XMLHttpRequest;v.open("HEAD",p,!1);try{v.send()}catch{}return 200<=v.status&&299>=v.status}function f(p){try{p.dispatchEvent(new MouseEvent("click"))}catch{var v=document.createEvent("MouseEvents");v.initMouseEvent("click",!0,!0,window,0,0,0,80,20,!1,!1,!1,!1,0,null),p.dispatchEvent(v)}}var m=typeof window=="object"&&window.window===window?window:typeof self=="object"&&self.self===self?self:typeof oa=="object"&&oa.global===oa?oa:void 0,d=m.navigator&&/Macintosh/.test(navigator.userAgent)&&/AppleWebKit/.test(navigator.userAgent)&&!/Safari/.test(navigator.userAgent),h=m.saveAs||(typeof window!="object"||window!==m?function(){}:"download"in HTMLAnchorElement.prototype&&!d?function(p,v,A){var _=m.URL||m.webkitURL,y=document.createElement("a");v=v||p.name||"download",y.download=v,y.rel="noopener",typeof p=="string"?(y.href=p,y.origin===location.origin?f(y):o(y.href)?u(p,v,A):f(y,y.target="_blank")):(y.href=_.createObjectURL(p),setTimeout(function(){_.revokeObjectURL(y.href)},4e4),setTimeout(function(){f(y)},0))}:"msSaveOrOpenBlob"in navigator?function(p,v,A){if(v=v||p.name||"download",typeof p!="string")navigator.msSaveOrOpenBlob(s(p,A),v);else if(o(p))u(p,v,A);else{var _=document.createElement("a");_.href=p,_.target="_blank",setTimeout(function(){f(_)})}}:function(p,v,A,_){if(_=_||open("","_blank"),_&&(_.document.title=_.document.body.innerText="downloading..."),typeof p=="string")return u(p,v,A);var y=p.type==="application/octet-stream",E=/constructor/i.test(m.HTMLElement)||m.safari,S=/CriOS\/[\d]+/.test(navigator.userAgent);if((S||y&&E||d)&&typeof FileReader<"u"){var T=new FileReader;T.onloadend=function(){var J=T.result;J=S?J:J.replace(/^data:[^;]*;/,"data:attachment/file;"),_?_.location.href=J:location=J,_=null},T.readAsDataURL(p)}else{var x=m.URL||m.webkitURL,w=x.createObjectURL(p);_?_.location=w:location.href=w,_=null,setTimeout(function(){x.revokeObjectURL(w)},4e4)}});m.saveAs=h.saveAs=h,r.exports=h})})(er)),er.exports}var ij=sj();function lj({music:r,children:i}){const[s,u]=Z.useState(!1),{t:o}=St(),f=[{url:r.coverUrl,name:r.coverUrl.split("/").pop()||"cover.png"}];r.tracks.forEach(d=>{f.push({url:d.fileUrl,name:d.name+".flac"})}),console.log(f);const m=async()=>{u(!0);const d=new nj;try{const h=f.map(async v=>{const A=await fetch(v.url);if(!A.ok)throw new Error(`Erreur lors de la récupération de ${v.name}`);const _=await A.blob();d.file(v.name,_)});await Promise.all(h);const p=await d.generateAsync({type:"blob"});ij.saveAs(p,"stemcorp.zip")}catch(h){console.error("Erreur lors de la création du ZIP :",h)}finally{u(!1)}};return V.jsx("button",{className:"download-zip-button","aria-label":o("song.download",{title:r.title}),"aria-busy":s,onClick:m,disabled:s,children:i})}const rj={spotify:V.jsx(w_,{className:"platform-icon"}),applemusic:V.jsx($_,{className:"platform-icon"}),deezer:V.jsx(R_,{className:"platform-icon"}),youtube:V.jsx(W_,{className:"platform-icon"}),soundcloud:V.jsx(J_,{className:"platform-icon"})};function uj({song:r}){return V.jsxs("div",{className:"platforms",children:[Object.entries(r.platforms).map(([i,s])=>V.jsx(nn,{to:s,target:"_blank",rel:"noopener noreferrer",className:"platform-link",children:rj[i.toLowerCase()]||i},i)),V.jsx(lj,{music:r,children:V.jsx(X_,{className:"platform-icon"})})]})}function oj({song:r,parentProject:i}){const{t:s}=St();return V.jsxs("div",{className:"main-data-header",children:[V.jsx("div",{className:"back-to-project-section",children:i&&i.type!==Ze.SINGLE?V.jsxs(nn,{to:Ji(i.title,i.type),className:"back-to-project",children:[V.jsx(N_,{"aria-hidden":"true"}),i.title]}):V.jsx("div",{className:"back-to-project-placeholder"})}),V.jsxs("div",{className:"header-song-info",children:[V.jsxs("div",{className:"song-info",children:[V.jsx("img",{src:r.coverUrl,alt:s("song.coverAlt",{title:r.title}),className:"cover-image"}),V.jsx("div",{className:"song-details",children:V.jsxs("div",{className:"song-text-info",children:[V.jsx("h1",{className:"song-title",children:r.title}),V.jsx("p",{className:"song-type",children:s(`musicType.${r.type.toLowerCase()}`)})]})})]}),V.jsx(uj,{song:r})]})]})}function cj({parent:r}){const{t:i}=St();return V.jsxs("div",{className:"track-list-container",children:[V.jsx("h2",{children:i("song.trackList")}),V.jsx("div",{className:"track-list",children:r.tracks.map((s,u)=>V.jsx(cg,{track:s,index:u,parent:r},s.name))})]})}const fj=({song:r,parentProject:i})=>{const s=r.type===Ze.SINGLE,u=r.tracks[0];return V.jsxs("div",{className:`song-pages-layout${s?" single-song-layout":""}`,children:[V.jsx("div",{className:"main-data",children:V.jsx(oj,{song:r,parentProject:i})}),s&&u&&V.jsx("div",{className:"single-track-section",children:V.jsx(cg,{track:u,index:0})}),V.jsx("div",{className:`bottom-section${s?" single-lyrics-card":""}`,children:s?V.jsx(I_,{lyrics:u?.lyrics}):V.jsx(cj,{parent:r})})]})},dj=48,No=[41,41,41],Bo=[17,16,19];function mj(r){if(!r.naturalWidth||!r.naturalHeight)return null;const i=Math.min(1,dj/Math.max(r.naturalWidth,r.naturalHeight)),s=Math.max(1,Math.round(r.naturalWidth*i)),u=Math.max(1,Math.round(r.naturalHeight*i)),o=document.createElement("canvas");o.width=s,o.height=u;const f=o.getContext("2d",{willReadFrequently:!0});if(!f)return null;f.drawImage(r,0,0,s,u);try{return pj(f.getImageData(0,0,s,u).data)}catch(m){return console.warn("Could not read pixels from the song cover.",m),null}}function pj(r){const i=new Map,s=[];for(let _=0;_+3<r.length;_+=4){const y=r[_],E=r[_+1],S=r[_+2],T=r[_+3],x=(Math.max(y,E,S)+Math.min(y,E,S))/2;if(T<200||x<18)continue;const w=`${Math.floor(y/32)}-${Math.floor(E/32)}-${Math.floor(S/32)}`,J=i.get(w)??{count:0,red:0,green:0,blue:0};J.count+=1,J.red+=y,J.green+=E,J.blue+=S,i.set(w,J)}const u=[];for(const _ of i.values()){const y=[_.red/_.count,_.green/_.count,_.blue/_.count],E=Math.max(...y),S=Math.min(...y),T=E===0?0:(E-S)/E,x=(E+S)/2;if(x>=190&&(T<.22||x>=235)&&s.push({color:y,score:_.count*(x/255)}),x>245||T<.12)continue;const w=Math.max(.25,1-Math.abs(x-140)/180);u.push({color:y,score:_.count*(.5+T)*w})}u.sort((_,y)=>y.score-_.score);const o=u[0]?.color;if(!o)return null;s.sort((_,y)=>y.score-_.score);const f=u.find(_=>hj(o,_.color)>65)?.color??o,m=s[0]?.color,d=Vp(o),h=Vp(f),p=Uo(d,No,3,[255,255,255]),v=Uo(d,No,4.5,[255,255,255]),A=Uo(d,[255,255,255],4.5,[0,0,0]);return{accent:Ja(p),accentHover:Ja(v),accentStrong:Ja(A),accentSoft:Ja(Si(d,Bo,.8)),accentGlow:`rgba(${p.join(", ")}, 0.45)`,accentSecondary:Ja(h),backgroundStart:Ja(Si(No,d,.4)),backgroundEnd:Ja(m?Si(Bo,m,.38):Si(Bo,h,.32))}}function Vp([r,i,s]){const u=[r,i,s].map(E=>E/255),o=Math.max(...u),f=Math.min(...u),m=(o+f)/2,d=o-f;if(d===0)return[r,i,s];let h;o===u[0]?h=60*((u[1]-u[2])/d%6):o===u[1]?h=60*((u[2]-u[0])/d+2):h=60*((u[0]-u[1])/d+4),h<0&&(h+=360);const p=Math.min(.82,Math.max(.5,d/(1-Math.abs(2*m-1))*1.12)),v=(1-Math.abs(2*m-1))*p,A=v*(1-Math.abs(h/60%2-1)),_=m-v/2;return(h<60?[v,A,0]:h<120?[A,v,0]:h<180?[0,v,A]:h<240?[0,A,v]:h<300?[A,0,v]:[v,0,A]).map(E=>Math.round((E+_)*255))}function hj(r,i){return Math.sqrt((r[0]-i[0])**2+(r[1]-i[1])**2+(r[2]-i[2])**2)}function Uo(r,i,s,u){let o=r;for(let f=0;f<100;f+=1){if(gj(o,i)>=s)return o;o=Si(o,u,.06)}return o}function gj(r,i){const s=f=>{const m=f.map(d=>{const h=d/255;return h<=.04045?h/12.92:((h+.055)/1.055)**2.4});return .2126*m[0]+.7152*m[1]+.0722*m[2]},u=s(r),o=s(i);return(Math.max(u,o)+.05)/(Math.min(u,o)+.05)}function Si(r,i,s){return r.map((u,o)=>Math.round(u*(1-s)+i[o]*s))}function Ja([r,i,s]){return`#${[r,i,s].map(u=>Math.round(u).toString(16).padStart(2,"0")).join("")}`}function _i(r){return r.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")}function vj(){const{parentType:r,parentTitle:i,type:s,title:u}=p0(),o=cr(),{t:f}=St(),m=()=>V.jsx("div",{className:"song-not-found",children:V.jsx("h1",{children:f("song.notFound")})}),d=A=>{switch(A){case Ze.ALBUM.toLowerCase():return Ze.ALBUM;case Ze.EP.toLowerCase():return Ze.EP;case Ze.SINGLE.toLowerCase():return Ze.SINGLE;default:throw"Type incorecte : "+A}};if(!s)return console.error("Type not found"),m();const h=u?_i(u):void 0;let p,v;if(!i||!r)p=o.musics.get(d(s))?.find(A=>_i(A.title)===h);else{const A=_i(i),_=o.musics.get(d(r))?.find(E=>_i(E.title)===A);if(!_)return m();v=_;const y=_?.tracks.find(E=>_i(lr(E.name))===h);y&&(p={title:lr(y.name),coverUrl:_.coverUrl,platforms:_.platforms,type:Ze.SINGLE,releaseDate:_.releaseDate,tracks:[y],available:_.available})}return p?V.jsx(Aj,{song:p,parentProject:v}):(console.error("Song not found"),m())}function Aj({song:r,parentProject:i}){const[s,u]=Z.useState(null),o=s?.coverUrl===r.coverUrl?s.palette:null;Z.useEffect(()=>{if(!r.coverUrl)return;let m=!0;const d=new Image;return d.onload=()=>{const h=mj(d);if(m){if(!h){console.warn(`Could not extract a color palette from "${r.coverUrl}".`);return}u({coverUrl:r.coverUrl,palette:h})}},d.onerror=h=>{m&&console.warn(`Could not load song cover "${r.coverUrl}".`,h)},d.src=r.coverUrl,()=>{m=!1,d.onload=null,d.onerror=null}},[r.coverUrl]);const f=o?{"--color-accent":o.accent,"--color-accent-hover":o.accentHover,"--color-accent-strong":o.accentStrong,"--color-accent-soft":o.accentSoft,"--color-accent-glow":o.accentGlow,"--song-background-start":o.backgroundStart,"--song-background-end":o.backgroundEnd}:void 0;return V.jsx("div",{className:"song-pages-detail",style:f,children:V.jsx(fj,{song:r,parentProject:i})})}function bj({song:r}){return V.jsxs(nn,{to:Ji(r.title,r.type),className:"song-card",children:[V.jsx("div",{className:"song-cover-wrapper",children:V.jsx("img",{src:r.coverUrl,alt:r.title,className:"song-cover"})}),V.jsx("div",{className:"song-info",children:V.jsx("h3",{className:"song-title",children:r.title})})]})}const hn={All:"All",Album:Ze.ALBUM,Single:Ze.SINGLE,EP:Ze.EP};function yj({currentType:r}){const{loading:i,musics:s}=cr(),{t:u}=St();if(i)return V.jsx("div",{className:"loading",children:u("common.loading")});const o=r===hn.All?Array.from(s.values()).flat().sort((f,m)=>{const d=m?.releaseDate?new Date(m.releaseDate).getTime():0,h=f?.releaseDate?new Date(f.releaseDate).getTime():0;return d-h}):s.get(r)||[];return o.length===0?V.jsx("div",{className:"no-songs",children:u("songs.noneFound")}):V.jsx("div",{className:"songs-grid",children:o.map(f=>V.jsx(bj,{song:f},f.title))})}function _j({value:r,onChange:i}){const{t:s}=St();return V.jsxs("div",{className:"type-selector",children:[V.jsx("button",{className:r===hn.All?"active":"",onClick:()=>i(hn.All),children:s("filter.all")}),V.jsx("button",{className:r===hn.Album?"active":"",onClick:()=>i(hn.Album),children:s("filter.album")}),V.jsx("button",{className:r===hn.Single?"active":"",onClick:()=>i(hn.Single),children:s("filter.single")}),V.jsx("button",{className:r===hn.EP?"active":"",onClick:()=>i(hn.EP),children:s("filter.ep")})]})}function jj(){const[r,i]=Z.useState(hn.All);return V.jsxs("div",{className:"songs-list-with-selector",children:[V.jsx(_j,{value:r,onChange:i}),V.jsx(yj,{currentType:r})]})}function Sj(r){return _t({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M64 32C28.7 32 0 60.7 0 96V416c0 35.3 28.7 64 64 64H384c35.3 0 64-28.7 64-64V96c0-35.3-28.7-64-64-64H64zm297.1 84L257.3 234.6 379.4 396H283.8L209 298.1 123.3 396H75.8l111-126.9L69.7 116h98l67.7 89.5L313.6 116h47.5zM323.3 367.6L153.4 142.9H125.1L296.9 367.6h26.3z"},child:[]}]})(r)}function xj(){const{t:r}=St();return V.jsxs("div",{className:"contact-page",children:[V.jsxs("div",{className:"contact-business contact-container",children:[V.jsx("h1",{children:r("contact.business")}),V.jsx("div",{className:"contact-info",children:V.jsxs("p",{children:[r("contact.email")," ",V.jsx("a",{href:"mailto:lilstempro@gmail.com",children:"lilstempro@gmail.com"})]})})]}),V.jsxs("div",{className:"reseaux-sociaux contact-container",children:[V.jsx("h1",{children:r("contact.social")}),V.jsxs("div",{className:"contact-info",children:[V.jsx("p",{children:V.jsx("a",{href:"https://www.instagram.com/stem_dotcom/",target:"_blank",rel:"noopener noreferrer",children:V.jsxs("span",{className:"social-icon-and-text",children:[V.jsx(M_,{}),"Instagram"]})})}),V.jsx("p",{children:V.jsx("a",{href:"https://x.com/lil_stem",target:"_blank",rel:"noopener noreferrer",children:V.jsxs("span",{className:"social-icon-and-text",children:[V.jsx(Sj,{}),"X"]})})}),V.jsx("p",{children:V.jsx("a",{href:"https://www.tiktok.com/@stem_dotcom?_r=1&_t=ZN-951PepPPeMw",target:"_blank",rel:"noopener noreferrer",children:V.jsxs("span",{className:"social-icon-and-text",children:[V.jsx(K_,{}),"TikTok"]})})})]})]})]})}function Ej(){const{latestRelease:r}=cr();return r?V.jsx(Go,{to:Ji(r.title,r.type),replace:!0}):V.jsx(Go,{to:"/",replace:!0})}const Tj=()=>V.jsxs(w0,{children:[V.jsx(Ma,{path:"/",element:V.jsx(H_,{})}),V.jsx(Ma,{path:"/latest",element:V.jsx(Ej,{})}),V.jsx(Ma,{path:"/all-songs",element:V.jsx(jj,{})}),V.jsx(Ma,{path:"/contact",element:V.jsx(xj,{})}),V.jsx(Ma,{path:"/songs/:parentType?/:parentTitle?/:type/:title",element:V.jsx(vj,{})}),V.jsx(Ma,{path:"*",element:V.jsx(Go,{to:"/",replace:!0})})]});function qj(){const{i18n:r}=St(),{pathname:i}=Ln(),{currentTrack:s}=og();return Z.useEffect(()=>{document.documentElement.lang=r.resolvedLanguage||"fr"},[r.resolvedLanguage]),Z.useEffect(()=>{window.scrollTo(0,0)},[i]),V.jsxs("main",{className:s?"has-audio-player":void 0,children:[V.jsx(oy,{}),V.jsx("div",{className:"app-content",children:V.jsx(Tj,{})}),V.jsx(cy,{})]})}const{slice:Cj,forEach:wj}=[];function Jj(r){return wj.call(Cj.call(arguments,1),i=>{if(i)for(const s in i)r[s]===void 0&&(r[s]=i[s])}),r}function sc(r){try{return decodeURIComponent(r)}catch{return r}}function Mj(r){return typeof r=="string"&&/^[A-Za-z0-9_@.-]{1,128}$/.test(r)&&r.indexOf("..")<0&&["__proto__","constructor","prototype"].indexOf(r)<0}const Yp=/^[\u0009\u0020-\u007e\u0080-\u00ff]+$/,Rj=(r,i,s={path:"/"})=>{const u=s,o=encodeURIComponent(i);let f=`${r}=${o}`;if(u.maxAge>0){const m=u.maxAge-0;if(Number.isNaN(m))throw new Error("maxAge should be a Number");f+=`; Max-Age=${Math.floor(m)}`}if(u.domain){if(!Yp.test(u.domain))throw new TypeError("option domain is invalid");f+=`; Domain=${u.domain}`}if(u.path){if(!Yp.test(u.path))throw new TypeError("option path is invalid");f+=`; Path=${u.path}`}if(u.expires){if(typeof u.expires.toUTCString!="function")throw new TypeError("option expires is invalid");f+=`; Expires=${u.expires.toUTCString()}`}if(u.httpOnly&&(f+="; HttpOnly"),u.secure&&(f+="; Secure"),u.sameSite)switch(typeof u.sameSite=="string"?u.sameSite.toLowerCase():u.sameSite){case!0:f+="; SameSite=Strict";break;case"lax":f+="; SameSite=Lax";break;case"strict":f+="; SameSite=Strict";break;case"none":f+="; SameSite=None";break;default:throw new TypeError("option sameSite is invalid")}return u.partitioned&&(f+="; Partitioned"),f},Qp={create(r,i,s,u,o={path:"/",sameSite:"strict"}){s&&(o.expires=new Date,o.expires.setTime(o.expires.getTime()+s*60*1e3)),u&&(o.domain=u),document.cookie=Rj(r,i,o)},read(r){const i=`${r}=`,s=document.cookie.split(";");for(let u=0;u<s.length;u++){let o=s[u];for(;o.charAt(0)===" ";)o=o.substring(1,o.length);if(o.indexOf(i)===0)return sc(o.substring(i.length,o.length))}return null},remove(r,i){this.create(r,"",-1,i)}};var Oj={name:"cookie",lookup({lookupCookie:r}){if(r&&typeof document<"u")return Qp.read(r)||void 0},cacheUserLanguage(r,{lookupCookie:i,cookieMinutes:s,cookieDomain:u,cookieOptions:o}){i&&typeof document<"u"&&Qp.create(i,r,s,u,o)}},zj={name:"querystring",lookup({lookupQuerystring:r}){let i;if(typeof window<"u"){let{search:s}=window.location;!window.location.search&&window.location.hash?.indexOf("?")>-1&&(s=window.location.hash.substring(window.location.hash.indexOf("?")));const o=s.substring(1).split("&");for(let f=0;f<o.length;f++){const m=o[f].indexOf("=");m>0&&o[f].substring(0,m)===r&&(i=sc(o[f].substring(m+1)))}}return i}},Dj={name:"hash",lookup({lookupHash:r,lookupFromHashIndex:i}){let s;if(typeof window<"u"){const{hash:u}=window.location;if(u&&u.length>2){const o=u.substring(1);if(r){const f=o.split("&");for(let m=0;m<f.length;m++){const d=f[m].indexOf("=");d>0&&f[m].substring(0,d)===r&&(s=sc(f[m].substring(d+1)))}}if(s)return s;if(!s&&i>-1){const f=u.match(/\/([a-zA-Z][a-zA-Z0-9-]*)?/g);return Array.isArray(f)?f[typeof i=="number"?i:0]?.replace("/",""):void 0}}}return s}};let bs=null;const Pp=()=>{if(bs!==null)return bs;try{if(bs=typeof window<"u"&&window.localStorage!==null,!bs)return!1;const r="i18next.translate.boo";window.localStorage.setItem(r,"foo"),window.localStorage.removeItem(r)}catch{bs=!1}return bs};var Lj={name:"localStorage",lookup({lookupLocalStorage:r}){if(r&&Pp())return window.localStorage.getItem(r)||void 0},cacheUserLanguage(r,{lookupLocalStorage:i}){i&&Pp()&&window.localStorage.setItem(i,r)}};let ys=null;const Zp=()=>{if(ys!==null)return ys;try{if(ys=typeof window<"u"&&window.sessionStorage!==null,!ys)return!1;const r="i18next.translate.boo";window.sessionStorage.setItem(r,"foo"),window.sessionStorage.removeItem(r)}catch{ys=!1}return ys};var kj={name:"sessionStorage",lookup({lookupSessionStorage:r}){if(r&&Zp())return window.sessionStorage.getItem(r)||void 0},cacheUserLanguage(r,{lookupSessionStorage:i}){i&&Zp()&&window.sessionStorage.setItem(i,r)}},Nj={name:"navigator",lookup(r){const i=[];if(typeof navigator<"u"){const{languages:s,userLanguage:u,language:o}=navigator;if(s)for(let f=0;f<s.length;f++)i.push(s[f]);u&&i.push(u),o&&i.push(o)}return i.length>0?i:void 0}},Bj={name:"htmlTag",lookup({htmlTag:r}){let i;const s=r||(typeof document<"u"?document.documentElement:null);return s&&typeof s.getAttribute=="function"&&(i=s.getAttribute("lang")),i}},Uj={name:"path",lookup({lookupFromPathIndex:r}){if(typeof window>"u")return;const i=window.location.pathname.match(/\/([a-zA-Z][a-zA-Z0-9-]*)?/g);return Array.isArray(i)?i[typeof r=="number"?r:0]?.replace("/",""):void 0}},Hj={name:"subdomain",lookup({lookupFromSubdomainIndex:r}){const i=typeof r=="number"?r:0,s=typeof window<"u"&&window.location?.hostname?.split(".").slice(i).join("."),u=s&&s.match(/^(\w{2,5}(?:-(?:[a-z]{4}|[a-z]{2}|\d{3}))*)\.(([a-z0-9-]{1,63}\.[a-z]{2,6})|localhost)/i);if(u)return u[1]}};let fg=!1;try{document.cookie,fg=!0}catch{}const dg=["querystring","cookie","localStorage","sessionStorage","navigator","htmlTag"];fg||dg.splice(1,1);const Gj=()=>({order:dg,lookupQuerystring:"lng",lookupCookie:"i18next",lookupLocalStorage:"i18nextLng",lookupSessionStorage:"i18nextLng",caches:["localStorage"],excludeCacheFor:["cimode"],convertDetectedLanguage:r=>r});class mg{constructor(i,s={}){this.type="languageDetector",this.detectors={},this.init(i,s)}init(i={languageUtils:{}},s={},u={}){this.services=i,this.options=Jj(s,this.options||{},Gj()),typeof this.options.convertDetectedLanguage=="string"&&this.options.convertDetectedLanguage.indexOf("15897")>-1&&(this.options.convertDetectedLanguage=o=>o.replace("-","_")),this.options.lookupFromUrlIndex&&(this.options.lookupFromPathIndex=this.options.lookupFromUrlIndex),this.i18nOptions=u,this.addDetector(Oj),this.addDetector(zj),this.addDetector(Lj),this.addDetector(kj),this.addDetector(Nj),this.addDetector(Bj),this.addDetector(Uj),this.addDetector(Hj),this.addDetector(Dj)}addDetector(i){return this.detectors[i.name]=i,this}detect(i=this.options.order){let s=[];return i.forEach(u=>{if(this.detectors[u]){let o=this.detectors[u].lookup(this.options);o&&typeof o=="string"&&(o=[o]),o&&(s=s.concat(o))}}),s=s.filter(u=>Mj(u)).map(u=>this.options.convertDetectedLanguage(u)),this.services&&this.services.languageUtils&&this.services.languageUtils.getBestMatchFromCodes?s:s.length>0?s[0]:null}cacheUserLanguage(i,s=this.options.caches){s&&(this.options.excludeCacheFor&&this.options.excludeCacheFor.indexOf(i)>-1||s.forEach(u=>{this.detectors[u]&&this.detectors[u].cacheUserLanguage(i,this.options)}))}}mg.type="languageDetector";const Fj={latestRelease:"Latest release",home:"Home",allSongs:"All releases",contact:"Contact",openMenu:"Open menu",closeMenu:"Close menu",logoAlt:"StemCorp logo"},Vj={label:"Language",switchToFrench:"Switch to French",switchToEnglish:"Switch to English"},Yj={all:"All",album:"Album",single:"Single",ep:"EP"},Qj={loading:"Loading..."},Pj={noneFound:"No releases found."},Zj={label:"Back to top"},Ij={label:"Audio player",nowPlaying:"Now playing: {{title}}",playTrack:"Play {{title}}",pauseTrack:"Pause {{title}}",previousTrack:"Previous track",nextTrack:"Next track",close:"Close player",error:"This track could not be played in this browser."},Kj={notFound:"Release not found",coverAlt:"{{title}} cover",lyrics:"Lyrics",trackList:"Track List",noLyrics:"Lyrics are not available.",download:"Download {{title}}",backToProject:"Back to {{title}}"},Xj={album:"Album",single:"Single",ep:"EP"},$j={business:"Business / Production:",email:"Email:",social:"Social media:"},Wj={copyright:"© {{year}} StemCorp. All rights reserved."},eS={navigation:Fj,language:Vj,filter:Yj,common:Qj,songs:Pj,scrollToTop:Zj,player:Ij,song:Kj,musicType:Xj,contact:$j,footer:Wj},tS={latestRelease:"Dernière sortie",home:"Accueil",allSongs:"Tous les titres",contact:"Contact",openMenu:"Ouvrir le menu",closeMenu:"Fermer le menu",logoAlt:"Logo StemCorp"},nS={label:"Langue",switchToFrench:"Passer en français",switchToEnglish:"Passer en anglais"},aS={all:"Tout",album:"Album",single:"Single",ep:"EP"},sS={loading:"Chargement..."},iS={noneFound:"Aucun titre trouvé."},lS={label:"Revenir en haut"},rS={label:"Lecteur audio",nowPlaying:"En lecture : {{title}}",playTrack:"Lire {{title}}",pauseTrack:"Mettre en pause {{title}}",previousTrack:"Piste précédente",nextTrack:"Piste suivante",close:"Fermer le lecteur",error:"Impossible de lire ce titre dans ce navigateur."},uS={notFound:"Titre introuvable",coverAlt:"Pochette de {{title}}",lyrics:"Paroles",trackList:"Liste des pistes",noLyrics:"Aucune parole disponible.",download:"Télécharger {{title}}",backToProject:"Retour à {{title}}"},oS={album:"Album",single:"Single",ep:"EP"},cS={business:"Professionnel / Production :",email:"E-mail :",social:"Réseaux sociaux :"},fS={copyright:"© {{year}} StemCorp. Tous droits réservés."},dS={navigation:tS,language:nS,filter:aS,common:sS,songs:iS,scrollToTop:lS,player:rS,song:uS,musicType:oS,contact:cS,footer:fS};Et.use(mg).use(Xb).init({resources:{en:{translation:eS},fr:{translation:dS}},fallbackLng:"fr",supportedLngs:["en","fr"],load:"languageOnly",interpolation:{escapeValue:!1},detection:{order:["localStorage","navigator"],lookupLocalStorage:"stemcorp-language",caches:["localStorage"]},react:{useSuspense:!1}});function mS({children:r}){const{t:i}=St(),s=Z.useRef(null),u=Z.useRef(null),[o,f]=Z.useState(null),[m,d]=Z.useState(!1),[h,p]=Z.useState(!1),[v,A]=Z.useState(0);Z.useEffect(()=>{const O=u.current;if(!O||!o){document.documentElement.style.removeProperty("--audio-player-height");return}const D=()=>{document.documentElement.style.setProperty("--audio-player-height",`${O.getBoundingClientRect().height}px`)},I=new ResizeObserver(D);return I.observe(O),D(),()=>{I.disconnect(),document.documentElement.style.removeProperty("--audio-player-height")}},[o]);const _=Z.useCallback(O=>{O instanceof DOMException&&O.name==="AbortError"||(console.error("Audio playback failed",O),d(!1),p(!0))},[]),y=Z.useCallback((O,D,I=[],B=-1)=>{const te=s.current;if(!te){p(!0);return}if(p(!1),o?.fileUrl===O.fileUrl){te.paused?(te.ended&&(te.currentTime=0,A(0)),te.play().catch(_)):te.pause();return}f({fileUrl:O.fileUrl,title:D,playlist:I,playlistIndex:B}),te.src=O.fileUrl,te.currentTime=0,A(0),te.play().catch(_)},[o,_]),E=Z.useCallback(O=>{const D=s.current,I=o?.playlist[O];!D||!o||!I||(p(!1),f({...o,...I,playlistIndex:O}),D.src=I.fileUrl,D.currentTime=0,A(0),D.play().catch(_))},[o,_]),S=()=>{const O=(o?.playlistIndex??-1)+1;if(!o||O>=o.playlist.length){d(!1);return}E(O)},T=()=>{const O=s.current;if(!(!O||!o)){if(O.currentTime>3){O.currentTime=0,A(0);return}E(o.playlistIndex-1)}},x=o!==null&&(o.playlistIndex>0||v>3),w=o!==null&&o.playlistIndex+1<o.playlist.length,J=()=>{const O=s.current;O&&(O.pause(),O.removeAttribute("src"),O.load()),f(null),d(!1),p(!1),A(0)};return V.jsxs(ug.Provider,{value:{currentTrack:o,isPlaying:m,toggleTrack:y},children:[r,V.jsxs("div",{ref:u,className:`audio-player${o?" audio-player--active":""}`,role:"region","aria-label":i("player.label"),"aria-hidden":!o,children:[o&&V.jsx("button",{type:"button",className:"audio-player-close","aria-label":i("player.close"),onClick:J,children:V.jsx(vh,{"aria-hidden":"true"})}),o&&V.jsx("span",{className:"audio-player-title",children:i("player.nowPlaying",{title:o.title})}),o&&V.jsxs("div",{className:"audio-player-track-controls",children:[V.jsx("button",{type:"button",className:"audio-player-track-control","aria-label":i("player.previousTrack"),disabled:!x,onClick:T,children:V.jsx(z_,{"aria-hidden":"true"})}),V.jsx("button",{type:"button",className:"audio-player-track-control","aria-label":i("player.nextTrack"),disabled:!w,onClick:()=>E(o.playlistIndex+1),children:V.jsx(O_,{"aria-hidden":"true"})})]}),V.jsx("audio",{ref:s,"aria-label":i("player.label"),controls:!0,preload:"none",onPlay:()=>d(!0),onPause:()=>d(!1),onTimeUpdate:O=>A(O.currentTarget.currentTime),onSeeked:O=>A(O.currentTarget.currentTime),onEnded:S,onError:O=>{const D=O.currentTarget.error;D&&_(D)}}),h&&V.jsx("span",{className:"audio-player-error",role:"alert",children:i("player.error")})]})]})}function pS(r){return[r.get(Ze.ALBUM)?.[0],r.get(Ze.EP)?.[0],r.get(Ze.SINGLE)?.[0]].filter(s=>!!s).sort((s,u)=>new Date(u.releaseDate).getTime()-new Date(s.releaseDate).getTime())[0]}function hS({children:r}){const[i,s]=Z.useState(new Map([[Ze.ALBUM,[]],[Ze.EP,[]],[Ze.SINGLE,[]]])),[u,o]=Z.useState(!0);Z.useEffect(()=>{rg().then(m=>{const d=new Map([[Ze.ALBUM,[]],[Ze.EP,[]],[Ze.SINGLE,[]]]);m.forEach(h=>{d.get(h.type)?.push(h)}),s(d),o(!1)})},[]);const f=Z.useMemo(()=>pS(i),[i]);return V.jsx(Ah.Provider,{value:{musics:i,loading:u,latestRelease:f},children:r})}kA.createRoot(document.getElementById("root")).render(V.jsx(ca.StrictMode,{children:V.jsx($0,{children:V.jsx(hS,{children:V.jsx(mS,{children:V.jsx(qj,{})})})})}));

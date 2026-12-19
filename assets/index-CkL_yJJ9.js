(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const c of l.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&r(c)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();function Eg(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var $c={exports:{}},xo={},Kc={exports:{}},Dt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var rm;function wg(){if(rm)return Dt;rm=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),c=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),x=Symbol.for("react.lazy"),g=Symbol.iterator;function _(N){return N===null||typeof N!="object"?null:(N=g&&N[g]||N["@@iterator"],typeof N=="function"?N:null)}var S={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},w=Object.assign,b={};function y(N,se,Ie){this.props=N,this.context=se,this.refs=b,this.updater=Ie||S}y.prototype.isReactComponent={},y.prototype.setState=function(N,se){if(typeof N!="object"&&typeof N!="function"&&N!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,N,se,"setState")},y.prototype.forceUpdate=function(N){this.updater.enqueueForceUpdate(this,N,"forceUpdate")};function v(){}v.prototype=y.prototype;function I(N,se,Ie){this.props=N,this.context=se,this.refs=b,this.updater=Ie||S}var D=I.prototype=new v;D.constructor=I,w(D,y.prototype),D.isPureReactComponent=!0;var U=Array.isArray,V=Object.prototype.hasOwnProperty,P={current:null},O={key:!0,ref:!0,__self:!0,__source:!0};function q(N,se,Ie){var ze,Ge={},ee=null,ue=null;if(se!=null)for(ze in se.ref!==void 0&&(ue=se.ref),se.key!==void 0&&(ee=""+se.key),se)V.call(se,ze)&&!O.hasOwnProperty(ze)&&(Ge[ze]=se[ze]);var Se=arguments.length-2;if(Se===1)Ge.children=Ie;else if(1<Se){for(var Ne=Array(Se),Fe=0;Fe<Se;Fe++)Ne[Fe]=arguments[Fe+2];Ge.children=Ne}if(N&&N.defaultProps)for(ze in Se=N.defaultProps,Se)Ge[ze]===void 0&&(Ge[ze]=Se[ze]);return{$$typeof:s,type:N,key:ee,ref:ue,props:Ge,_owner:P.current}}function C(N,se){return{$$typeof:s,type:N.type,key:se,ref:N.ref,props:N.props,_owner:N._owner}}function A(N){return typeof N=="object"&&N!==null&&N.$$typeof===s}function z(N){var se={"=":"=0",":":"=2"};return"$"+N.replace(/[=:]/g,function(Ie){return se[Ie]})}var Y=/\/+/g;function J(N,se){return typeof N=="object"&&N!==null&&N.key!=null?z(""+N.key):se.toString(36)}function ce(N,se,Ie,ze,Ge){var ee=typeof N;(ee==="undefined"||ee==="boolean")&&(N=null);var ue=!1;if(N===null)ue=!0;else switch(ee){case"string":case"number":ue=!0;break;case"object":switch(N.$$typeof){case s:case e:ue=!0}}if(ue)return ue=N,Ge=Ge(ue),N=ze===""?"."+J(ue,0):ze,U(Ge)?(Ie="",N!=null&&(Ie=N.replace(Y,"$&/")+"/"),ce(Ge,se,Ie,"",function(Fe){return Fe})):Ge!=null&&(A(Ge)&&(Ge=C(Ge,Ie+(!Ge.key||ue&&ue.key===Ge.key?"":(""+Ge.key).replace(Y,"$&/")+"/")+N)),se.push(Ge)),1;if(ue=0,ze=ze===""?".":ze+":",U(N))for(var Se=0;Se<N.length;Se++){ee=N[Se];var Ne=ze+J(ee,Se);ue+=ce(ee,se,Ie,Ne,Ge)}else if(Ne=_(N),typeof Ne=="function")for(N=Ne.call(N),Se=0;!(ee=N.next()).done;)ee=ee.value,Ne=ze+J(ee,Se++),ue+=ce(ee,se,Ie,Ne,Ge);else if(ee==="object")throw se=String(N),Error("Objects are not valid as a React child (found: "+(se==="[object Object]"?"object with keys {"+Object.keys(N).join(", ")+"}":se)+"). If you meant to render a collection of children, use an array instead.");return ue}function de(N,se,Ie){if(N==null)return N;var ze=[],Ge=0;return ce(N,ze,"","",function(ee){return se.call(Ie,ee,Ge++)}),ze}function he(N){if(N._status===-1){var se=N._result;se=se(),se.then(function(Ie){(N._status===0||N._status===-1)&&(N._status=1,N._result=Ie)},function(Ie){(N._status===0||N._status===-1)&&(N._status=2,N._result=Ie)}),N._status===-1&&(N._status=0,N._result=se)}if(N._status===1)return N._result.default;throw N._result}var me={current:null},H={transition:null},oe={ReactCurrentDispatcher:me,ReactCurrentBatchConfig:H,ReactCurrentOwner:P};function ne(){throw Error("act(...) is not supported in production builds of React.")}return Dt.Children={map:de,forEach:function(N,se,Ie){de(N,function(){se.apply(this,arguments)},Ie)},count:function(N){var se=0;return de(N,function(){se++}),se},toArray:function(N){return de(N,function(se){return se})||[]},only:function(N){if(!A(N))throw Error("React.Children.only expected to receive a single React element child.");return N}},Dt.Component=y,Dt.Fragment=t,Dt.Profiler=o,Dt.PureComponent=I,Dt.StrictMode=r,Dt.Suspense=h,Dt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=oe,Dt.act=ne,Dt.cloneElement=function(N,se,Ie){if(N==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+N+".");var ze=w({},N.props),Ge=N.key,ee=N.ref,ue=N._owner;if(se!=null){if(se.ref!==void 0&&(ee=se.ref,ue=P.current),se.key!==void 0&&(Ge=""+se.key),N.type&&N.type.defaultProps)var Se=N.type.defaultProps;for(Ne in se)V.call(se,Ne)&&!O.hasOwnProperty(Ne)&&(ze[Ne]=se[Ne]===void 0&&Se!==void 0?Se[Ne]:se[Ne])}var Ne=arguments.length-2;if(Ne===1)ze.children=Ie;else if(1<Ne){Se=Array(Ne);for(var Fe=0;Fe<Ne;Fe++)Se[Fe]=arguments[Fe+2];ze.children=Se}return{$$typeof:s,type:N.type,key:Ge,ref:ee,props:ze,_owner:ue}},Dt.createContext=function(N){return N={$$typeof:c,_currentValue:N,_currentValue2:N,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},N.Provider={$$typeof:l,_context:N},N.Consumer=N},Dt.createElement=q,Dt.createFactory=function(N){var se=q.bind(null,N);return se.type=N,se},Dt.createRef=function(){return{current:null}},Dt.forwardRef=function(N){return{$$typeof:d,render:N}},Dt.isValidElement=A,Dt.lazy=function(N){return{$$typeof:x,_payload:{_status:-1,_result:N},_init:he}},Dt.memo=function(N,se){return{$$typeof:m,type:N,compare:se===void 0?null:se}},Dt.startTransition=function(N){var se=H.transition;H.transition={};try{N()}finally{H.transition=se}},Dt.unstable_act=ne,Dt.useCallback=function(N,se){return me.current.useCallback(N,se)},Dt.useContext=function(N){return me.current.useContext(N)},Dt.useDebugValue=function(){},Dt.useDeferredValue=function(N){return me.current.useDeferredValue(N)},Dt.useEffect=function(N,se){return me.current.useEffect(N,se)},Dt.useId=function(){return me.current.useId()},Dt.useImperativeHandle=function(N,se,Ie){return me.current.useImperativeHandle(N,se,Ie)},Dt.useInsertionEffect=function(N,se){return me.current.useInsertionEffect(N,se)},Dt.useLayoutEffect=function(N,se){return me.current.useLayoutEffect(N,se)},Dt.useMemo=function(N,se){return me.current.useMemo(N,se)},Dt.useReducer=function(N,se,Ie){return me.current.useReducer(N,se,Ie)},Dt.useRef=function(N){return me.current.useRef(N)},Dt.useState=function(N){return me.current.useState(N)},Dt.useSyncExternalStore=function(N,se,Ie){return me.current.useSyncExternalStore(N,se,Ie)},Dt.useTransition=function(){return me.current.useTransition()},Dt.version="18.3.1",Dt}var sm;function Ad(){return sm||(sm=1,Kc.exports=wg()),Kc.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var am;function Tg(){if(am)return xo;am=1;var s=Ad(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function c(d,h,m){var x,g={},_=null,S=null;m!==void 0&&(_=""+m),h.key!==void 0&&(_=""+h.key),h.ref!==void 0&&(S=h.ref);for(x in h)r.call(h,x)&&!l.hasOwnProperty(x)&&(g[x]=h[x]);if(d&&d.defaultProps)for(x in h=d.defaultProps,h)g[x]===void 0&&(g[x]=h[x]);return{$$typeof:e,type:d,key:_,ref:S,props:g,_owner:o.current}}return xo.Fragment=t,xo.jsx=c,xo.jsxs=c,xo}var om;function bg(){return om||(om=1,$c.exports=Tg()),$c.exports}var qe=bg(),Nl={},Zc={exports:{}},Si={},Qc={exports:{}},Jc={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var lm;function Ag(){return lm||(lm=1,(function(s){function e(H,oe){var ne=H.length;H.push(oe);e:for(;0<ne;){var N=ne-1>>>1,se=H[N];if(0<o(se,oe))H[N]=oe,H[ne]=se,ne=N;else break e}}function t(H){return H.length===0?null:H[0]}function r(H){if(H.length===0)return null;var oe=H[0],ne=H.pop();if(ne!==oe){H[0]=ne;e:for(var N=0,se=H.length,Ie=se>>>1;N<Ie;){var ze=2*(N+1)-1,Ge=H[ze],ee=ze+1,ue=H[ee];if(0>o(Ge,ne))ee<se&&0>o(ue,Ge)?(H[N]=ue,H[ee]=ne,N=ee):(H[N]=Ge,H[ze]=ne,N=ze);else if(ee<se&&0>o(ue,ne))H[N]=ue,H[ee]=ne,N=ee;else break e}}return oe}function o(H,oe){var ne=H.sortIndex-oe.sortIndex;return ne!==0?ne:H.id-oe.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var c=Date,d=c.now();s.unstable_now=function(){return c.now()-d}}var h=[],m=[],x=1,g=null,_=3,S=!1,w=!1,b=!1,y=typeof setTimeout=="function"?setTimeout:null,v=typeof clearTimeout=="function"?clearTimeout:null,I=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function D(H){for(var oe=t(m);oe!==null;){if(oe.callback===null)r(m);else if(oe.startTime<=H)r(m),oe.sortIndex=oe.expirationTime,e(h,oe);else break;oe=t(m)}}function U(H){if(b=!1,D(H),!w)if(t(h)!==null)w=!0,he(V);else{var oe=t(m);oe!==null&&me(U,oe.startTime-H)}}function V(H,oe){w=!1,b&&(b=!1,v(q),q=-1),S=!0;var ne=_;try{for(D(oe),g=t(h);g!==null&&(!(g.expirationTime>oe)||H&&!z());){var N=g.callback;if(typeof N=="function"){g.callback=null,_=g.priorityLevel;var se=N(g.expirationTime<=oe);oe=s.unstable_now(),typeof se=="function"?g.callback=se:g===t(h)&&r(h),D(oe)}else r(h);g=t(h)}if(g!==null)var Ie=!0;else{var ze=t(m);ze!==null&&me(U,ze.startTime-oe),Ie=!1}return Ie}finally{g=null,_=ne,S=!1}}var P=!1,O=null,q=-1,C=5,A=-1;function z(){return!(s.unstable_now()-A<C)}function Y(){if(O!==null){var H=s.unstable_now();A=H;var oe=!0;try{oe=O(!0,H)}finally{oe?J():(P=!1,O=null)}}else P=!1}var J;if(typeof I=="function")J=function(){I(Y)};else if(typeof MessageChannel<"u"){var ce=new MessageChannel,de=ce.port2;ce.port1.onmessage=Y,J=function(){de.postMessage(null)}}else J=function(){y(Y,0)};function he(H){O=H,P||(P=!0,J())}function me(H,oe){q=y(function(){H(s.unstable_now())},oe)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(H){H.callback=null},s.unstable_continueExecution=function(){w||S||(w=!0,he(V))},s.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):C=0<H?Math.floor(1e3/H):5},s.unstable_getCurrentPriorityLevel=function(){return _},s.unstable_getFirstCallbackNode=function(){return t(h)},s.unstable_next=function(H){switch(_){case 1:case 2:case 3:var oe=3;break;default:oe=_}var ne=_;_=oe;try{return H()}finally{_=ne}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(H,oe){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var ne=_;_=H;try{return oe()}finally{_=ne}},s.unstable_scheduleCallback=function(H,oe,ne){var N=s.unstable_now();switch(typeof ne=="object"&&ne!==null?(ne=ne.delay,ne=typeof ne=="number"&&0<ne?N+ne:N):ne=N,H){case 1:var se=-1;break;case 2:se=250;break;case 5:se=1073741823;break;case 4:se=1e4;break;default:se=5e3}return se=ne+se,H={id:x++,callback:oe,priorityLevel:H,startTime:ne,expirationTime:se,sortIndex:-1},ne>N?(H.sortIndex=ne,e(m,H),t(h)===null&&H===t(m)&&(b?(v(q),q=-1):b=!0,me(U,ne-N))):(H.sortIndex=se,e(h,H),w||S||(w=!0,he(V))),H},s.unstable_shouldYield=z,s.unstable_wrapCallback=function(H){var oe=_;return function(){var ne=_;_=oe;try{return H.apply(this,arguments)}finally{_=ne}}}})(Jc)),Jc}var um;function Cg(){return um||(um=1,Qc.exports=Ag()),Qc.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cm;function Rg(){if(cm)return Si;cm=1;var s=Ad(),e=Cg();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function l(n,i){c(n,i),c(n+"Capture",i)}function c(n,i){for(o[n]=i,n=0;n<i.length;n++)r.add(i[n])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,m=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,x={},g={};function _(n){return h.call(g,n)?!0:h.call(x,n)?!1:m.test(n)?g[n]=!0:(x[n]=!0,!1)}function S(n,i,a,u){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return u?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function w(n,i,a,u){if(i===null||typeof i>"u"||S(n,i,a,u))return!0;if(u)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function b(n,i,a,u,f,p,M){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=u,this.attributeNamespace=f,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=p,this.removeEmptyString=M}var y={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){y[n]=new b(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];y[i]=new b(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){y[n]=new b(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){y[n]=new b(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){y[n]=new b(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){y[n]=new b(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){y[n]=new b(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){y[n]=new b(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){y[n]=new b(n,5,!1,n.toLowerCase(),null,!1,!1)});var v=/[\-:]([a-z])/g;function I(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(v,I);y[i]=new b(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(v,I);y[i]=new b(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(v,I);y[i]=new b(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){y[n]=new b(n,1,!1,n.toLowerCase(),null,!1,!1)}),y.xlinkHref=new b("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){y[n]=new b(n,1,!1,n.toLowerCase(),null,!0,!0)});function D(n,i,a,u){var f=y.hasOwnProperty(i)?y[i]:null;(f!==null?f.type!==0:u||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(w(i,a,f,u)&&(a=null),u||f===null?_(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):f.mustUseProperty?n[f.propertyName]=a===null?f.type===3?!1:"":a:(i=f.attributeName,u=f.attributeNamespace,a===null?n.removeAttribute(i):(f=f.type,a=f===3||f===4&&a===!0?"":""+a,u?n.setAttributeNS(u,i,a):n.setAttribute(i,a))))}var U=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,V=Symbol.for("react.element"),P=Symbol.for("react.portal"),O=Symbol.for("react.fragment"),q=Symbol.for("react.strict_mode"),C=Symbol.for("react.profiler"),A=Symbol.for("react.provider"),z=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),J=Symbol.for("react.suspense"),ce=Symbol.for("react.suspense_list"),de=Symbol.for("react.memo"),he=Symbol.for("react.lazy"),me=Symbol.for("react.offscreen"),H=Symbol.iterator;function oe(n){return n===null||typeof n!="object"?null:(n=H&&n[H]||n["@@iterator"],typeof n=="function"?n:null)}var ne=Object.assign,N;function se(n){if(N===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);N=i&&i[1]||""}return`
`+N+n}var Ie=!1;function ze(n,i){if(!n||Ie)return"";Ie=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(re){var u=re}Reflect.construct(n,[],i)}else{try{i.call()}catch(re){u=re}n.call(i.prototype)}else{try{throw Error()}catch(re){u=re}n()}}catch(re){if(re&&u&&typeof re.stack=="string"){for(var f=re.stack.split(`
`),p=u.stack.split(`
`),M=f.length-1,L=p.length-1;1<=M&&0<=L&&f[M]!==p[L];)L--;for(;1<=M&&0<=L;M--,L--)if(f[M]!==p[L]){if(M!==1||L!==1)do if(M--,L--,0>L||f[M]!==p[L]){var B=`
`+f[M].replace(" at new "," at ");return n.displayName&&B.includes("<anonymous>")&&(B=B.replace("<anonymous>",n.displayName)),B}while(1<=M&&0<=L);break}}}finally{Ie=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?se(n):""}function Ge(n){switch(n.tag){case 5:return se(n.type);case 16:return se("Lazy");case 13:return se("Suspense");case 19:return se("SuspenseList");case 0:case 2:case 15:return n=ze(n.type,!1),n;case 11:return n=ze(n.type.render,!1),n;case 1:return n=ze(n.type,!0),n;default:return""}}function ee(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case O:return"Fragment";case P:return"Portal";case C:return"Profiler";case q:return"StrictMode";case J:return"Suspense";case ce:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case z:return(n.displayName||"Context")+".Consumer";case A:return(n._context.displayName||"Context")+".Provider";case Y:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case de:return i=n.displayName||null,i!==null?i:ee(n.type)||"Memo";case he:i=n._payload,n=n._init;try{return ee(n(i))}catch{}}return null}function ue(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ee(i);case 8:return i===q?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Se(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Ne(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Fe(n){var i=Ne(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),u=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var f=a.get,p=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return f.call(this)},set:function(M){u=""+M,p.call(this,M)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return u},setValue:function(M){u=""+M},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function yt(n){n._valueTracker||(n._valueTracker=Fe(n))}function ln(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),u="";return n&&(u=Ne(n)?n.checked?"true":"false":n.value),n=u,n!==a?(i.setValue(n),!0):!1}function lt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Xt(n,i){var a=i.checked;return ne({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function F(n,i){var a=i.defaultValue==null?"":i.defaultValue,u=i.checked!=null?i.checked:i.defaultChecked;a=Se(i.value!=null?i.value:a),n._wrapperState={initialChecked:u,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function gt(n,i){i=i.checked,i!=null&&D(n,"checked",i,!1)}function St(n,i){gt(n,i);var a=Se(i.value),u=i.type;if(a!=null)u==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(u==="submit"||u==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?De(n,i.type,a):i.hasOwnProperty("defaultValue")&&De(n,i.type,Se(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function It(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var u=i.type;if(!(u!=="submit"&&u!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function De(n,i,a){(i!=="number"||lt(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var Ot=Array.isArray;function Oe(n,i,a,u){if(n=n.options,i){i={};for(var f=0;f<a.length;f++)i["$"+a[f]]=!0;for(a=0;a<n.length;a++)f=i.hasOwnProperty("$"+n[a].value),n[a].selected!==f&&(n[a].selected=f),f&&u&&(n[a].defaultSelected=!0)}else{for(a=""+Se(a),i=null,f=0;f<n.length;f++){if(n[f].value===a){n[f].selected=!0,u&&(n[f].defaultSelected=!0);return}i!==null||n[f].disabled||(i=n[f])}i!==null&&(i.selected=!0)}}function ot(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return ne({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function R(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(Ot(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:Se(a)}}function E(n,i){var a=Se(i.value),u=Se(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),u!=null&&(n.defaultValue=""+u)}function K(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function xe(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ge(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?xe(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var le,Je=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,u,f){MSApp.execUnsafeLocalFunction(function(){return n(i,a,u,f)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(le=le||document.createElement("div"),le.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=le.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function Ae(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var et={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},$e=["Webkit","ms","Moz","O"];Object.keys(et).forEach(function(n){$e.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),et[i]=et[n]})});function _e(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||et.hasOwnProperty(n)&&et[n]?(""+i).trim():i+"px"}function Te(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var u=a.indexOf("--")===0,f=_e(a,i[a],u);a==="float"&&(a="cssFloat"),u?n.setProperty(a,f):n[a]=f}}var ut=ne({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function rt(n,i){if(i){if(ut[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function Le(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ct=null;function k(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Re=null,te=null,ae=null;function pe(n){if(n=eo(n)){if(typeof Re!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Ko(i),Re(n.stateNode,n.type,i))}}function fe(n){te?ae?ae.push(n):ae=[n]:te=n}function be(){if(te){var n=te,i=ae;if(ae=te=null,pe(n),i)for(n=0;n<i.length;n++)pe(i[n])}}function Qe(n,i){return n(i)}function pt(){}var wt=!1;function Zt(n,i,a){if(wt)return n(i,a);wt=!0;try{return Qe(n,i,a)}finally{wt=!1,(te!==null||ae!==null)&&(pt(),be())}}function Qt(n,i){var a=n.stateNode;if(a===null)return null;var u=Ko(a);if(u===null)return null;a=u[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(u=!u.disabled)||(n=n.type,u=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!u;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var Yt=!1;if(d)try{var bt={};Object.defineProperty(bt,"passive",{get:function(){Yt=!0}}),window.addEventListener("test",bt,bt),window.removeEventListener("test",bt,bt)}catch{Yt=!1}function Gn(n,i,a,u,f,p,M,L,B){var re=Array.prototype.slice.call(arguments,3);try{i.apply(a,re)}catch(ye){this.onError(ye)}}var en=!1,Mn=null,bn=!1,Wn=null,Mt={onError:function(n){en=!0,Mn=n}};function Ut(n,i,a,u,f,p,M,L,B){en=!1,Mn=null,Gn.apply(Mt,arguments)}function Rt(n,i,a,u,f,p,M,L,B){if(Ut.apply(this,arguments),en){if(en){var re=Mn;en=!1,Mn=null}else throw Error(t(198));bn||(bn=!0,Wn=re)}}function Et(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function kt(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function hn(n){if(Et(n)!==n)throw Error(t(188))}function Xi(n){var i=n.alternate;if(!i){if(i=Et(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,u=i;;){var f=a.return;if(f===null)break;var p=f.alternate;if(p===null){if(u=f.return,u!==null){a=u;continue}break}if(f.child===p.child){for(p=f.child;p;){if(p===a)return hn(f),n;if(p===u)return hn(f),i;p=p.sibling}throw Error(t(188))}if(a.return!==u.return)a=f,u=p;else{for(var M=!1,L=f.child;L;){if(L===a){M=!0,a=f,u=p;break}if(L===u){M=!0,u=f,a=p;break}L=L.sibling}if(!M){for(L=p.child;L;){if(L===a){M=!0,a=p,u=f;break}if(L===u){M=!0,u=p,a=f;break}L=L.sibling}if(!M)throw Error(t(189))}}if(a.alternate!==u)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function zt(n){return n=Xi(n),n!==null?En(n):null}function En(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=En(n);if(i!==null)return i;n=n.sibling}return null}var oi=e.unstable_scheduleCallback,li=e.unstable_cancelCallback,T=e.unstable_shouldYield,W=e.unstable_requestPaint,j=e.unstable_now,Q=e.unstable_getCurrentPriorityLevel,X=e.unstable_ImmediatePriority,Ee=e.unstable_UserBlockingPriority,Ce=e.unstable_NormalPriority,Ve=e.unstable_LowPriority,Ue=e.unstable_IdlePriority,We=null,ke=null;function He(n){if(ke&&typeof ke.onCommitFiberRoot=="function")try{ke.onCommitFiberRoot(We,n,void 0,(n.current.flags&128)===128)}catch{}}var st=Math.clz32?Math.clz32:Vt,Nt=Math.log,jt=Math.LN2;function Vt(n){return n>>>=0,n===0?32:31-(Nt(n)/jt|0)|0}var At=64,je=4194304;function Ht(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Pt(n,i){var a=n.pendingLanes;if(a===0)return 0;var u=0,f=n.suspendedLanes,p=n.pingedLanes,M=a&268435455;if(M!==0){var L=M&~f;L!==0?u=Ht(L):(p&=M,p!==0&&(u=Ht(p)))}else M=a&~f,M!==0?u=Ht(M):p!==0&&(u=Ht(p));if(u===0)return 0;if(i!==0&&i!==u&&(i&f)===0&&(f=u&-u,p=i&-i,f>=p||f===16&&(p&4194240)!==0))return i;if((u&4)!==0&&(u|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=u;0<i;)a=31-st(i),f=1<<a,u|=n[a],i&=~f;return u}function An(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function dr(n,i){for(var a=n.suspendedLanes,u=n.pingedLanes,f=n.expirationTimes,p=n.pendingLanes;0<p;){var M=31-st(p),L=1<<M,B=f[M];B===-1?((L&a)===0||(L&u)!==0)&&(f[M]=An(L,i)):B<=i&&(n.expiredLanes|=L),p&=~L}}function wn(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function ji(){var n=At;return At<<=1,(At&4194240)===0&&(At=64),n}function qt(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function pn(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-st(i),n[i]=a}function Nn(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var u=n.eventTimes;for(n=n.expirationTimes;0<a;){var f=31-st(a),p=1<<f;i[f]=0,u[f]=-1,n[f]=-1,a&=~p}}function mn(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var u=31-st(a),f=1<<u;f&i|n[u]&i&&(n[u]|=i),a&=~f}}var vt=0;function Er(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Ke,it,tn,nn,Kn,Zn=!1,Yi=[],ui=null,Fn=null,Cn=null,Xn=new Map,xn=new Map,Qn=[],qi="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function _s(n,i){switch(n){case"focusin":case"focusout":ui=null;break;case"dragenter":case"dragleave":Fn=null;break;case"mouseover":case"mouseout":Cn=null;break;case"pointerover":case"pointerout":Xn.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":xn.delete(i.pointerId)}}function wr(n,i,a,u,f,p){return n===null||n.nativeEvent!==p?(n={blockedOn:i,domEventName:a,eventSystemFlags:u,nativeEvent:p,targetContainers:[f]},i!==null&&(i=eo(i),i!==null&&it(i)),n):(n.eventSystemFlags|=u,i=n.targetContainers,f!==null&&i.indexOf(f)===-1&&i.push(f),n)}function Tr(n,i,a,u,f){switch(i){case"focusin":return ui=wr(ui,n,i,a,u,f),!0;case"dragenter":return Fn=wr(Fn,n,i,a,u,f),!0;case"mouseover":return Cn=wr(Cn,n,i,a,u,f),!0;case"pointerover":var p=f.pointerId;return Xn.set(p,wr(Xn.get(p)||null,n,i,a,u,f)),!0;case"gotpointercapture":return p=f.pointerId,xn.set(p,wr(xn.get(p)||null,n,i,a,u,f)),!0}return!1}function at(n){var i=ys(n.target);if(i!==null){var a=Et(i);if(a!==null){if(i=a.tag,i===13){if(i=kt(a),i!==null){n.blockedOn=i,Kn(n.priority,function(){tn(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function mt(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=Ki(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var u=new a.constructor(a.type,a);ct=u,a.target.dispatchEvent(u),ct=null}else return i=eo(a),i!==null&&it(i),n.blockedOn=a,!1;i.shift()}return!0}function Jt(n,i,a){mt(n)&&a.delete(i)}function gn(){Zn=!1,ui!==null&&mt(ui)&&(ui=null),Fn!==null&&mt(Fn)&&(Fn=null),Cn!==null&&mt(Cn)&&(Cn=null),Xn.forEach(Jt),xn.forEach(Jt)}function jn(n,i){n.blockedOn===i&&(n.blockedOn=null,Zn||(Zn=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,gn)))}function Di(n){function i(f){return jn(f,n)}if(0<Yi.length){jn(Yi[0],n);for(var a=1;a<Yi.length;a++){var u=Yi[a];u.blockedOn===n&&(u.blockedOn=null)}}for(ui!==null&&jn(ui,n),Fn!==null&&jn(Fn,n),Cn!==null&&jn(Cn,n),Xn.forEach(i),xn.forEach(i),a=0;a<Qn.length;a++)u=Qn[a],u.blockedOn===n&&(u.blockedOn=null);for(;0<Qn.length&&(a=Qn[0],a.blockedOn===null);)at(a),a.blockedOn===null&&Qn.shift()}var ci=U.ReactCurrentBatchConfig,rn=!0;function Ui(n,i,a,u){var f=vt,p=ci.transition;ci.transition=null;try{vt=1,$i(n,i,a,u)}finally{vt=f,ci.transition=p}}function Jn(n,i,a,u){var f=vt,p=ci.transition;ci.transition=null;try{vt=4,$i(n,i,a,u)}finally{vt=f,ci.transition=p}}function $i(n,i,a,u){if(rn){var f=Ki(n,i,a,u);if(f===null)Bu(n,i,u,mi,a),_s(n,u);else if(Tr(f,n,i,a,u))u.stopPropagation();else if(_s(n,u),i&4&&-1<qi.indexOf(n)){for(;f!==null;){var p=eo(f);if(p!==null&&Ke(p),p=Ki(n,i,a,u),p===null&&Bu(n,i,u,mi,a),p===f)break;f=p}f!==null&&u.stopPropagation()}else Bu(n,i,u,null,a)}}var mi=null;function Ki(n,i,a,u){if(mi=null,n=k(u),n=ys(n),n!==null)if(i=Et(n),i===null)n=null;else if(a=i.tag,a===13){if(n=kt(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return mi=n,null}function Wd(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Q()){case X:return 1;case Ee:return 4;case Ce:case Ve:return 16;case Ue:return 536870912;default:return 16}default:return 16}}var jr=null,Eu=null,Bo=null;function Xd(){if(Bo)return Bo;var n,i=Eu,a=i.length,u,f="value"in jr?jr.value:jr.textContent,p=f.length;for(n=0;n<a&&i[n]===f[n];n++);var M=a-n;for(u=1;u<=M&&i[a-u]===f[p-u];u++);return Bo=f.slice(n,1<u?1-u:void 0)}function zo(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function Vo(){return!0}function jd(){return!1}function wi(n){function i(a,u,f,p,M){this._reactName=a,this._targetInst=f,this.type=u,this.nativeEvent=p,this.target=M,this.currentTarget=null;for(var L in n)n.hasOwnProperty(L)&&(a=n[L],this[L]=a?a(p):p[L]);return this.isDefaultPrevented=(p.defaultPrevented!=null?p.defaultPrevented:p.returnValue===!1)?Vo:jd,this.isPropagationStopped=jd,this}return ne(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Vo)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Vo)},persist:function(){},isPersistent:Vo}),i}var js={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},wu=wi(js),Ga=ne({},js,{view:0,detail:0}),K0=wi(Ga),Tu,bu,Wa,Ho=ne({},Ga,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Cu,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Wa&&(Wa&&n.type==="mousemove"?(Tu=n.screenX-Wa.screenX,bu=n.screenY-Wa.screenY):bu=Tu=0,Wa=n),Tu)},movementY:function(n){return"movementY"in n?n.movementY:bu}}),Yd=wi(Ho),Z0=ne({},Ho,{dataTransfer:0}),Q0=wi(Z0),J0=ne({},Ga,{relatedTarget:0}),Au=wi(J0),ex=ne({},js,{animationName:0,elapsedTime:0,pseudoElement:0}),tx=wi(ex),nx=ne({},js,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),ix=wi(nx),rx=ne({},js,{data:0}),qd=wi(rx),sx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ax={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ox={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function lx(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=ox[n])?!!i[n]:!1}function Cu(){return lx}var ux=ne({},Ga,{key:function(n){if(n.key){var i=sx[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=zo(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?ax[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Cu,charCode:function(n){return n.type==="keypress"?zo(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?zo(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),cx=wi(ux),fx=ne({},Ho,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),$d=wi(fx),dx=ne({},Ga,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Cu}),hx=wi(dx),px=ne({},js,{propertyName:0,elapsedTime:0,pseudoElement:0}),mx=wi(px),xx=ne({},Ho,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),gx=wi(xx),vx=[9,13,27,32],Ru=d&&"CompositionEvent"in window,Xa=null;d&&"documentMode"in document&&(Xa=document.documentMode);var _x=d&&"TextEvent"in window&&!Xa,Kd=d&&(!Ru||Xa&&8<Xa&&11>=Xa),Zd=" ",Qd=!1;function Jd(n,i){switch(n){case"keyup":return vx.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function eh(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Ys=!1;function yx(n,i){switch(n){case"compositionend":return eh(i);case"keypress":return i.which!==32?null:(Qd=!0,Zd);case"textInput":return n=i.data,n===Zd&&Qd?null:n;default:return null}}function Sx(n,i){if(Ys)return n==="compositionend"||!Ru&&Jd(n,i)?(n=Xd(),Bo=Eu=jr=null,Ys=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Kd&&i.locale!=="ko"?null:i.data;default:return null}}var Mx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function th(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!Mx[n.type]:i==="textarea"}function nh(n,i,a,u){fe(u),i=Yo(i,"onChange"),0<i.length&&(a=new wu("onChange","change",null,a,u),n.push({event:a,listeners:i}))}var ja=null,Ya=null;function Ex(n){yh(n,0)}function Go(n){var i=Qs(n);if(ln(i))return n}function wx(n,i){if(n==="change")return i}var ih=!1;if(d){var Pu;if(d){var Lu="oninput"in document;if(!Lu){var rh=document.createElement("div");rh.setAttribute("oninput","return;"),Lu=typeof rh.oninput=="function"}Pu=Lu}else Pu=!1;ih=Pu&&(!document.documentMode||9<document.documentMode)}function sh(){ja&&(ja.detachEvent("onpropertychange",ah),Ya=ja=null)}function ah(n){if(n.propertyName==="value"&&Go(Ya)){var i=[];nh(i,Ya,n,k(n)),Zt(Ex,i)}}function Tx(n,i,a){n==="focusin"?(sh(),ja=i,Ya=a,ja.attachEvent("onpropertychange",ah)):n==="focusout"&&sh()}function bx(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Go(Ya)}function Ax(n,i){if(n==="click")return Go(i)}function Cx(n,i){if(n==="input"||n==="change")return Go(i)}function Rx(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var Zi=typeof Object.is=="function"?Object.is:Rx;function qa(n,i){if(Zi(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),u=Object.keys(i);if(a.length!==u.length)return!1;for(u=0;u<a.length;u++){var f=a[u];if(!h.call(i,f)||!Zi(n[f],i[f]))return!1}return!0}function oh(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function lh(n,i){var a=oh(n);n=0;for(var u;a;){if(a.nodeType===3){if(u=n+a.textContent.length,n<=i&&u>=i)return{node:a,offset:i-n};n=u}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=oh(a)}}function uh(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?uh(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function ch(){for(var n=window,i=lt();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=lt(n.document)}return i}function Du(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function Px(n){var i=ch(),a=n.focusedElem,u=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&uh(a.ownerDocument.documentElement,a)){if(u!==null&&Du(a)){if(i=u.start,n=u.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var f=a.textContent.length,p=Math.min(u.start,f);u=u.end===void 0?p:Math.min(u.end,f),!n.extend&&p>u&&(f=u,u=p,p=f),f=lh(a,p);var M=lh(a,u);f&&M&&(n.rangeCount!==1||n.anchorNode!==f.node||n.anchorOffset!==f.offset||n.focusNode!==M.node||n.focusOffset!==M.offset)&&(i=i.createRange(),i.setStart(f.node,f.offset),n.removeAllRanges(),p>u?(n.addRange(i),n.extend(M.node,M.offset)):(i.setEnd(M.node,M.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var Lx=d&&"documentMode"in document&&11>=document.documentMode,qs=null,Uu=null,$a=null,Iu=!1;function fh(n,i,a){var u=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Iu||qs==null||qs!==lt(u)||(u=qs,"selectionStart"in u&&Du(u)?u={start:u.selectionStart,end:u.selectionEnd}:(u=(u.ownerDocument&&u.ownerDocument.defaultView||window).getSelection(),u={anchorNode:u.anchorNode,anchorOffset:u.anchorOffset,focusNode:u.focusNode,focusOffset:u.focusOffset}),$a&&qa($a,u)||($a=u,u=Yo(Uu,"onSelect"),0<u.length&&(i=new wu("onSelect","select",null,i,a),n.push({event:i,listeners:u}),i.target=qs)))}function Wo(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var $s={animationend:Wo("Animation","AnimationEnd"),animationiteration:Wo("Animation","AnimationIteration"),animationstart:Wo("Animation","AnimationStart"),transitionend:Wo("Transition","TransitionEnd")},Nu={},dh={};d&&(dh=document.createElement("div").style,"AnimationEvent"in window||(delete $s.animationend.animation,delete $s.animationiteration.animation,delete $s.animationstart.animation),"TransitionEvent"in window||delete $s.transitionend.transition);function Xo(n){if(Nu[n])return Nu[n];if(!$s[n])return n;var i=$s[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in dh)return Nu[n]=i[a];return n}var hh=Xo("animationend"),ph=Xo("animationiteration"),mh=Xo("animationstart"),xh=Xo("transitionend"),gh=new Map,vh="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Yr(n,i){gh.set(n,i),l(i,[n])}for(var Fu=0;Fu<vh.length;Fu++){var Ou=vh[Fu],Dx=Ou.toLowerCase(),Ux=Ou[0].toUpperCase()+Ou.slice(1);Yr(Dx,"on"+Ux)}Yr(hh,"onAnimationEnd"),Yr(ph,"onAnimationIteration"),Yr(mh,"onAnimationStart"),Yr("dblclick","onDoubleClick"),Yr("focusin","onFocus"),Yr("focusout","onBlur"),Yr(xh,"onTransitionEnd"),c("onMouseEnter",["mouseout","mouseover"]),c("onMouseLeave",["mouseout","mouseover"]),c("onPointerEnter",["pointerout","pointerover"]),c("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ka="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Ix=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ka));function _h(n,i,a){var u=n.type||"unknown-event";n.currentTarget=a,Rt(u,i,void 0,n),n.currentTarget=null}function yh(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var u=n[a],f=u.event;u=u.listeners;e:{var p=void 0;if(i)for(var M=u.length-1;0<=M;M--){var L=u[M],B=L.instance,re=L.currentTarget;if(L=L.listener,B!==p&&f.isPropagationStopped())break e;_h(f,L,re),p=B}else for(M=0;M<u.length;M++){if(L=u[M],B=L.instance,re=L.currentTarget,L=L.listener,B!==p&&f.isPropagationStopped())break e;_h(f,L,re),p=B}}}if(bn)throw n=Wn,bn=!1,Wn=null,n}function an(n,i){var a=i[Xu];a===void 0&&(a=i[Xu]=new Set);var u=n+"__bubble";a.has(u)||(Sh(i,n,2,!1),a.add(u))}function ku(n,i,a){var u=0;i&&(u|=4),Sh(a,n,u,i)}var jo="_reactListening"+Math.random().toString(36).slice(2);function Za(n){if(!n[jo]){n[jo]=!0,r.forEach(function(a){a!=="selectionchange"&&(Ix.has(a)||ku(a,!1,n),ku(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[jo]||(i[jo]=!0,ku("selectionchange",!1,i))}}function Sh(n,i,a,u){switch(Wd(i)){case 1:var f=Ui;break;case 4:f=Jn;break;default:f=$i}a=f.bind(null,i,a,n),f=void 0,!Yt||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(f=!0),u?f!==void 0?n.addEventListener(i,a,{capture:!0,passive:f}):n.addEventListener(i,a,!0):f!==void 0?n.addEventListener(i,a,{passive:f}):n.addEventListener(i,a,!1)}function Bu(n,i,a,u,f){var p=u;if((i&1)===0&&(i&2)===0&&u!==null)e:for(;;){if(u===null)return;var M=u.tag;if(M===3||M===4){var L=u.stateNode.containerInfo;if(L===f||L.nodeType===8&&L.parentNode===f)break;if(M===4)for(M=u.return;M!==null;){var B=M.tag;if((B===3||B===4)&&(B=M.stateNode.containerInfo,B===f||B.nodeType===8&&B.parentNode===f))return;M=M.return}for(;L!==null;){if(M=ys(L),M===null)return;if(B=M.tag,B===5||B===6){u=p=M;continue e}L=L.parentNode}}u=u.return}Zt(function(){var re=p,ye=k(a),Me=[];e:{var ve=gh.get(n);if(ve!==void 0){var Be=wu,Ye=n;switch(n){case"keypress":if(zo(a)===0)break e;case"keydown":case"keyup":Be=cx;break;case"focusin":Ye="focus",Be=Au;break;case"focusout":Ye="blur",Be=Au;break;case"beforeblur":case"afterblur":Be=Au;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Be=Yd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Be=Q0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Be=hx;break;case hh:case ph:case mh:Be=tx;break;case xh:Be=mx;break;case"scroll":Be=K0;break;case"wheel":Be=gx;break;case"copy":case"cut":case"paste":Be=ix;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Be=$d}var Ze=(i&4)!==0,Tn=!Ze&&n==="scroll",$=Ze?ve!==null?ve+"Capture":null:ve;Ze=[];for(var G=re,Z;G!==null;){Z=G;var we=Z.stateNode;if(Z.tag===5&&we!==null&&(Z=we,$!==null&&(we=Qt(G,$),we!=null&&Ze.push(Qa(G,we,Z)))),Tn)break;G=G.return}0<Ze.length&&(ve=new Be(ve,Ye,null,a,ye),Me.push({event:ve,listeners:Ze}))}}if((i&7)===0){e:{if(ve=n==="mouseover"||n==="pointerover",Be=n==="mouseout"||n==="pointerout",ve&&a!==ct&&(Ye=a.relatedTarget||a.fromElement)&&(ys(Ye)||Ye[br]))break e;if((Be||ve)&&(ve=ye.window===ye?ye:(ve=ye.ownerDocument)?ve.defaultView||ve.parentWindow:window,Be?(Ye=a.relatedTarget||a.toElement,Be=re,Ye=Ye?ys(Ye):null,Ye!==null&&(Tn=Et(Ye),Ye!==Tn||Ye.tag!==5&&Ye.tag!==6)&&(Ye=null)):(Be=null,Ye=re),Be!==Ye)){if(Ze=Yd,we="onMouseLeave",$="onMouseEnter",G="mouse",(n==="pointerout"||n==="pointerover")&&(Ze=$d,we="onPointerLeave",$="onPointerEnter",G="pointer"),Tn=Be==null?ve:Qs(Be),Z=Ye==null?ve:Qs(Ye),ve=new Ze(we,G+"leave",Be,a,ye),ve.target=Tn,ve.relatedTarget=Z,we=null,ys(ye)===re&&(Ze=new Ze($,G+"enter",Ye,a,ye),Ze.target=Z,Ze.relatedTarget=Tn,we=Ze),Tn=we,Be&&Ye)t:{for(Ze=Be,$=Ye,G=0,Z=Ze;Z;Z=Ks(Z))G++;for(Z=0,we=$;we;we=Ks(we))Z++;for(;0<G-Z;)Ze=Ks(Ze),G--;for(;0<Z-G;)$=Ks($),Z--;for(;G--;){if(Ze===$||$!==null&&Ze===$.alternate)break t;Ze=Ks(Ze),$=Ks($)}Ze=null}else Ze=null;Be!==null&&Mh(Me,ve,Be,Ze,!1),Ye!==null&&Tn!==null&&Mh(Me,Tn,Ye,Ze,!0)}}e:{if(ve=re?Qs(re):window,Be=ve.nodeName&&ve.nodeName.toLowerCase(),Be==="select"||Be==="input"&&ve.type==="file")var tt=wx;else if(th(ve))if(ih)tt=Cx;else{tt=bx;var ft=Tx}else(Be=ve.nodeName)&&Be.toLowerCase()==="input"&&(ve.type==="checkbox"||ve.type==="radio")&&(tt=Ax);if(tt&&(tt=tt(n,re))){nh(Me,tt,a,ye);break e}ft&&ft(n,ve,re),n==="focusout"&&(ft=ve._wrapperState)&&ft.controlled&&ve.type==="number"&&De(ve,"number",ve.value)}switch(ft=re?Qs(re):window,n){case"focusin":(th(ft)||ft.contentEditable==="true")&&(qs=ft,Uu=re,$a=null);break;case"focusout":$a=Uu=qs=null;break;case"mousedown":Iu=!0;break;case"contextmenu":case"mouseup":case"dragend":Iu=!1,fh(Me,a,ye);break;case"selectionchange":if(Lx)break;case"keydown":case"keyup":fh(Me,a,ye)}var dt;if(Ru)e:{switch(n){case"compositionstart":var _t="onCompositionStart";break e;case"compositionend":_t="onCompositionEnd";break e;case"compositionupdate":_t="onCompositionUpdate";break e}_t=void 0}else Ys?Jd(n,a)&&(_t="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(_t="onCompositionStart");_t&&(Kd&&a.locale!=="ko"&&(Ys||_t!=="onCompositionStart"?_t==="onCompositionEnd"&&Ys&&(dt=Xd()):(jr=ye,Eu="value"in jr?jr.value:jr.textContent,Ys=!0)),ft=Yo(re,_t),0<ft.length&&(_t=new qd(_t,n,null,a,ye),Me.push({event:_t,listeners:ft}),dt?_t.data=dt:(dt=eh(a),dt!==null&&(_t.data=dt)))),(dt=_x?yx(n,a):Sx(n,a))&&(re=Yo(re,"onBeforeInput"),0<re.length&&(ye=new qd("onBeforeInput","beforeinput",null,a,ye),Me.push({event:ye,listeners:re}),ye.data=dt))}yh(Me,i)})}function Qa(n,i,a){return{instance:n,listener:i,currentTarget:a}}function Yo(n,i){for(var a=i+"Capture",u=[];n!==null;){var f=n,p=f.stateNode;f.tag===5&&p!==null&&(f=p,p=Qt(n,a),p!=null&&u.unshift(Qa(n,p,f)),p=Qt(n,i),p!=null&&u.push(Qa(n,p,f))),n=n.return}return u}function Ks(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Mh(n,i,a,u,f){for(var p=i._reactName,M=[];a!==null&&a!==u;){var L=a,B=L.alternate,re=L.stateNode;if(B!==null&&B===u)break;L.tag===5&&re!==null&&(L=re,f?(B=Qt(a,p),B!=null&&M.unshift(Qa(a,B,L))):f||(B=Qt(a,p),B!=null&&M.push(Qa(a,B,L)))),a=a.return}M.length!==0&&n.push({event:i,listeners:M})}var Nx=/\r\n?/g,Fx=/\u0000|\uFFFD/g;function Eh(n){return(typeof n=="string"?n:""+n).replace(Nx,`
`).replace(Fx,"")}function qo(n,i,a){if(i=Eh(i),Eh(n)!==i&&a)throw Error(t(425))}function $o(){}var zu=null,Vu=null;function Hu(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Gu=typeof setTimeout=="function"?setTimeout:void 0,Ox=typeof clearTimeout=="function"?clearTimeout:void 0,wh=typeof Promise=="function"?Promise:void 0,kx=typeof queueMicrotask=="function"?queueMicrotask:typeof wh<"u"?function(n){return wh.resolve(null).then(n).catch(Bx)}:Gu;function Bx(n){setTimeout(function(){throw n})}function Wu(n,i){var a=i,u=0;do{var f=a.nextSibling;if(n.removeChild(a),f&&f.nodeType===8)if(a=f.data,a==="/$"){if(u===0){n.removeChild(f),Di(i);return}u--}else a!=="$"&&a!=="$?"&&a!=="$!"||u++;a=f}while(a);Di(i)}function qr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function Th(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var Zs=Math.random().toString(36).slice(2),hr="__reactFiber$"+Zs,Ja="__reactProps$"+Zs,br="__reactContainer$"+Zs,Xu="__reactEvents$"+Zs,zx="__reactListeners$"+Zs,Vx="__reactHandles$"+Zs;function ys(n){var i=n[hr];if(i)return i;for(var a=n.parentNode;a;){if(i=a[br]||a[hr]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=Th(n);n!==null;){if(a=n[hr])return a;n=Th(n)}return i}n=a,a=n.parentNode}return null}function eo(n){return n=n[hr]||n[br],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Qs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Ko(n){return n[Ja]||null}var ju=[],Js=-1;function $r(n){return{current:n}}function on(n){0>Js||(n.current=ju[Js],ju[Js]=null,Js--)}function sn(n,i){Js++,ju[Js]=n.current,n.current=i}var Kr={},ei=$r(Kr),xi=$r(!1),Ss=Kr;function ea(n,i){var a=n.type.contextTypes;if(!a)return Kr;var u=n.stateNode;if(u&&u.__reactInternalMemoizedUnmaskedChildContext===i)return u.__reactInternalMemoizedMaskedChildContext;var f={},p;for(p in a)f[p]=i[p];return u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=f),f}function gi(n){return n=n.childContextTypes,n!=null}function Zo(){on(xi),on(ei)}function bh(n,i,a){if(ei.current!==Kr)throw Error(t(168));sn(ei,i),sn(xi,a)}function Ah(n,i,a){var u=n.stateNode;if(i=i.childContextTypes,typeof u.getChildContext!="function")return a;u=u.getChildContext();for(var f in u)if(!(f in i))throw Error(t(108,ue(n)||"Unknown",f));return ne({},a,u)}function Qo(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Kr,Ss=ei.current,sn(ei,n),sn(xi,xi.current),!0}function Ch(n,i,a){var u=n.stateNode;if(!u)throw Error(t(169));a?(n=Ah(n,i,Ss),u.__reactInternalMemoizedMergedChildContext=n,on(xi),on(ei),sn(ei,n)):on(xi),sn(xi,a)}var Ar=null,Jo=!1,Yu=!1;function Rh(n){Ar===null?Ar=[n]:Ar.push(n)}function Hx(n){Jo=!0,Rh(n)}function Zr(){if(!Yu&&Ar!==null){Yu=!0;var n=0,i=vt;try{var a=Ar;for(vt=1;n<a.length;n++){var u=a[n];do u=u(!0);while(u!==null)}Ar=null,Jo=!1}catch(f){throw Ar!==null&&(Ar=Ar.slice(n+1)),oi(X,Zr),f}finally{vt=i,Yu=!1}}return null}var ta=[],na=0,el=null,tl=0,Ii=[],Ni=0,Ms=null,Cr=1,Rr="";function Es(n,i){ta[na++]=tl,ta[na++]=el,el=n,tl=i}function Ph(n,i,a){Ii[Ni++]=Cr,Ii[Ni++]=Rr,Ii[Ni++]=Ms,Ms=n;var u=Cr;n=Rr;var f=32-st(u)-1;u&=~(1<<f),a+=1;var p=32-st(i)+f;if(30<p){var M=f-f%5;p=(u&(1<<M)-1).toString(32),u>>=M,f-=M,Cr=1<<32-st(i)+f|a<<f|u,Rr=p+n}else Cr=1<<p|a<<f|u,Rr=n}function qu(n){n.return!==null&&(Es(n,1),Ph(n,1,0))}function $u(n){for(;n===el;)el=ta[--na],ta[na]=null,tl=ta[--na],ta[na]=null;for(;n===Ms;)Ms=Ii[--Ni],Ii[Ni]=null,Rr=Ii[--Ni],Ii[Ni]=null,Cr=Ii[--Ni],Ii[Ni]=null}var Ti=null,bi=null,un=!1,Qi=null;function Lh(n,i){var a=Bi(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function Dh(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Ti=n,bi=qr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Ti=n,bi=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=Ms!==null?{id:Cr,overflow:Rr}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=Bi(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,Ti=n,bi=null,!0):!1;default:return!1}}function Ku(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Zu(n){if(un){var i=bi;if(i){var a=i;if(!Dh(n,i)){if(Ku(n))throw Error(t(418));i=qr(a.nextSibling);var u=Ti;i&&Dh(n,i)?Lh(u,a):(n.flags=n.flags&-4097|2,un=!1,Ti=n)}}else{if(Ku(n))throw Error(t(418));n.flags=n.flags&-4097|2,un=!1,Ti=n}}}function Uh(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Ti=n}function nl(n){if(n!==Ti)return!1;if(!un)return Uh(n),un=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Hu(n.type,n.memoizedProps)),i&&(i=bi)){if(Ku(n))throw Ih(),Error(t(418));for(;i;)Lh(n,i),i=qr(i.nextSibling)}if(Uh(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){bi=qr(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}bi=null}}else bi=Ti?qr(n.stateNode.nextSibling):null;return!0}function Ih(){for(var n=bi;n;)n=qr(n.nextSibling)}function ia(){bi=Ti=null,un=!1}function Qu(n){Qi===null?Qi=[n]:Qi.push(n)}var Gx=U.ReactCurrentBatchConfig;function to(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var u=a.stateNode}if(!u)throw Error(t(147,n));var f=u,p=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===p?i.ref:(i=function(M){var L=f.refs;M===null?delete L[p]:L[p]=M},i._stringRef=p,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function il(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function Nh(n){var i=n._init;return i(n._payload)}function Fh(n){function i($,G){if(n){var Z=$.deletions;Z===null?($.deletions=[G],$.flags|=16):Z.push(G)}}function a($,G){if(!n)return null;for(;G!==null;)i($,G),G=G.sibling;return null}function u($,G){for($=new Map;G!==null;)G.key!==null?$.set(G.key,G):$.set(G.index,G),G=G.sibling;return $}function f($,G){return $=ss($,G),$.index=0,$.sibling=null,$}function p($,G,Z){return $.index=Z,n?(Z=$.alternate,Z!==null?(Z=Z.index,Z<G?($.flags|=2,G):Z):($.flags|=2,G)):($.flags|=1048576,G)}function M($){return n&&$.alternate===null&&($.flags|=2),$}function L($,G,Z,we){return G===null||G.tag!==6?(G=Gc(Z,$.mode,we),G.return=$,G):(G=f(G,Z),G.return=$,G)}function B($,G,Z,we){var tt=Z.type;return tt===O?ye($,G,Z.props.children,we,Z.key):G!==null&&(G.elementType===tt||typeof tt=="object"&&tt!==null&&tt.$$typeof===he&&Nh(tt)===G.type)?(we=f(G,Z.props),we.ref=to($,G,Z),we.return=$,we):(we=Al(Z.type,Z.key,Z.props,null,$.mode,we),we.ref=to($,G,Z),we.return=$,we)}function re($,G,Z,we){return G===null||G.tag!==4||G.stateNode.containerInfo!==Z.containerInfo||G.stateNode.implementation!==Z.implementation?(G=Wc(Z,$.mode,we),G.return=$,G):(G=f(G,Z.children||[]),G.return=$,G)}function ye($,G,Z,we,tt){return G===null||G.tag!==7?(G=Ls(Z,$.mode,we,tt),G.return=$,G):(G=f(G,Z),G.return=$,G)}function Me($,G,Z){if(typeof G=="string"&&G!==""||typeof G=="number")return G=Gc(""+G,$.mode,Z),G.return=$,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case V:return Z=Al(G.type,G.key,G.props,null,$.mode,Z),Z.ref=to($,null,G),Z.return=$,Z;case P:return G=Wc(G,$.mode,Z),G.return=$,G;case he:var we=G._init;return Me($,we(G._payload),Z)}if(Ot(G)||oe(G))return G=Ls(G,$.mode,Z,null),G.return=$,G;il($,G)}return null}function ve($,G,Z,we){var tt=G!==null?G.key:null;if(typeof Z=="string"&&Z!==""||typeof Z=="number")return tt!==null?null:L($,G,""+Z,we);if(typeof Z=="object"&&Z!==null){switch(Z.$$typeof){case V:return Z.key===tt?B($,G,Z,we):null;case P:return Z.key===tt?re($,G,Z,we):null;case he:return tt=Z._init,ve($,G,tt(Z._payload),we)}if(Ot(Z)||oe(Z))return tt!==null?null:ye($,G,Z,we,null);il($,Z)}return null}function Be($,G,Z,we,tt){if(typeof we=="string"&&we!==""||typeof we=="number")return $=$.get(Z)||null,L(G,$,""+we,tt);if(typeof we=="object"&&we!==null){switch(we.$$typeof){case V:return $=$.get(we.key===null?Z:we.key)||null,B(G,$,we,tt);case P:return $=$.get(we.key===null?Z:we.key)||null,re(G,$,we,tt);case he:var ft=we._init;return Be($,G,Z,ft(we._payload),tt)}if(Ot(we)||oe(we))return $=$.get(Z)||null,ye(G,$,we,tt,null);il(G,we)}return null}function Ye($,G,Z,we){for(var tt=null,ft=null,dt=G,_t=G=0,Bn=null;dt!==null&&_t<Z.length;_t++){dt.index>_t?(Bn=dt,dt=null):Bn=dt.sibling;var Gt=ve($,dt,Z[_t],we);if(Gt===null){dt===null&&(dt=Bn);break}n&&dt&&Gt.alternate===null&&i($,dt),G=p(Gt,G,_t),ft===null?tt=Gt:ft.sibling=Gt,ft=Gt,dt=Bn}if(_t===Z.length)return a($,dt),un&&Es($,_t),tt;if(dt===null){for(;_t<Z.length;_t++)dt=Me($,Z[_t],we),dt!==null&&(G=p(dt,G,_t),ft===null?tt=dt:ft.sibling=dt,ft=dt);return un&&Es($,_t),tt}for(dt=u($,dt);_t<Z.length;_t++)Bn=Be(dt,$,_t,Z[_t],we),Bn!==null&&(n&&Bn.alternate!==null&&dt.delete(Bn.key===null?_t:Bn.key),G=p(Bn,G,_t),ft===null?tt=Bn:ft.sibling=Bn,ft=Bn);return n&&dt.forEach(function(as){return i($,as)}),un&&Es($,_t),tt}function Ze($,G,Z,we){var tt=oe(Z);if(typeof tt!="function")throw Error(t(150));if(Z=tt.call(Z),Z==null)throw Error(t(151));for(var ft=tt=null,dt=G,_t=G=0,Bn=null,Gt=Z.next();dt!==null&&!Gt.done;_t++,Gt=Z.next()){dt.index>_t?(Bn=dt,dt=null):Bn=dt.sibling;var as=ve($,dt,Gt.value,we);if(as===null){dt===null&&(dt=Bn);break}n&&dt&&as.alternate===null&&i($,dt),G=p(as,G,_t),ft===null?tt=as:ft.sibling=as,ft=as,dt=Bn}if(Gt.done)return a($,dt),un&&Es($,_t),tt;if(dt===null){for(;!Gt.done;_t++,Gt=Z.next())Gt=Me($,Gt.value,we),Gt!==null&&(G=p(Gt,G,_t),ft===null?tt=Gt:ft.sibling=Gt,ft=Gt);return un&&Es($,_t),tt}for(dt=u($,dt);!Gt.done;_t++,Gt=Z.next())Gt=Be(dt,$,_t,Gt.value,we),Gt!==null&&(n&&Gt.alternate!==null&&dt.delete(Gt.key===null?_t:Gt.key),G=p(Gt,G,_t),ft===null?tt=Gt:ft.sibling=Gt,ft=Gt);return n&&dt.forEach(function(Mg){return i($,Mg)}),un&&Es($,_t),tt}function Tn($,G,Z,we){if(typeof Z=="object"&&Z!==null&&Z.type===O&&Z.key===null&&(Z=Z.props.children),typeof Z=="object"&&Z!==null){switch(Z.$$typeof){case V:e:{for(var tt=Z.key,ft=G;ft!==null;){if(ft.key===tt){if(tt=Z.type,tt===O){if(ft.tag===7){a($,ft.sibling),G=f(ft,Z.props.children),G.return=$,$=G;break e}}else if(ft.elementType===tt||typeof tt=="object"&&tt!==null&&tt.$$typeof===he&&Nh(tt)===ft.type){a($,ft.sibling),G=f(ft,Z.props),G.ref=to($,ft,Z),G.return=$,$=G;break e}a($,ft);break}else i($,ft);ft=ft.sibling}Z.type===O?(G=Ls(Z.props.children,$.mode,we,Z.key),G.return=$,$=G):(we=Al(Z.type,Z.key,Z.props,null,$.mode,we),we.ref=to($,G,Z),we.return=$,$=we)}return M($);case P:e:{for(ft=Z.key;G!==null;){if(G.key===ft)if(G.tag===4&&G.stateNode.containerInfo===Z.containerInfo&&G.stateNode.implementation===Z.implementation){a($,G.sibling),G=f(G,Z.children||[]),G.return=$,$=G;break e}else{a($,G);break}else i($,G);G=G.sibling}G=Wc(Z,$.mode,we),G.return=$,$=G}return M($);case he:return ft=Z._init,Tn($,G,ft(Z._payload),we)}if(Ot(Z))return Ye($,G,Z,we);if(oe(Z))return Ze($,G,Z,we);il($,Z)}return typeof Z=="string"&&Z!==""||typeof Z=="number"?(Z=""+Z,G!==null&&G.tag===6?(a($,G.sibling),G=f(G,Z),G.return=$,$=G):(a($,G),G=Gc(Z,$.mode,we),G.return=$,$=G),M($)):a($,G)}return Tn}var ra=Fh(!0),Oh=Fh(!1),rl=$r(null),sl=null,sa=null,Ju=null;function ec(){Ju=sa=sl=null}function tc(n){var i=rl.current;on(rl),n._currentValue=i}function nc(n,i,a){for(;n!==null;){var u=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,u!==null&&(u.childLanes|=i)):u!==null&&(u.childLanes&i)!==i&&(u.childLanes|=i),n===a)break;n=n.return}}function aa(n,i){sl=n,Ju=sa=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(vi=!0),n.firstContext=null)}function Fi(n){var i=n._currentValue;if(Ju!==n)if(n={context:n,memoizedValue:i,next:null},sa===null){if(sl===null)throw Error(t(308));sa=n,sl.dependencies={lanes:0,firstContext:n}}else sa=sa.next=n;return i}var ws=null;function ic(n){ws===null?ws=[n]:ws.push(n)}function kh(n,i,a,u){var f=i.interleaved;return f===null?(a.next=a,ic(i)):(a.next=f.next,f.next=a),i.interleaved=a,Pr(n,u)}function Pr(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var Qr=!1;function rc(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Bh(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Lr(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function Jr(n,i,a){var u=n.updateQueue;if(u===null)return null;if(u=u.shared,(Bt&2)!==0){var f=u.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),u.pending=i,Pr(n,a)}return f=u.interleaved,f===null?(i.next=i,ic(u)):(i.next=f.next,f.next=i),u.interleaved=i,Pr(n,a)}function al(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var u=i.lanes;u&=n.pendingLanes,a|=u,i.lanes=a,mn(n,a)}}function zh(n,i){var a=n.updateQueue,u=n.alternate;if(u!==null&&(u=u.updateQueue,a===u)){var f=null,p=null;if(a=a.firstBaseUpdate,a!==null){do{var M={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};p===null?f=p=M:p=p.next=M,a=a.next}while(a!==null);p===null?f=p=i:p=p.next=i}else f=p=i;a={baseState:u.baseState,firstBaseUpdate:f,lastBaseUpdate:p,shared:u.shared,effects:u.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function ol(n,i,a,u){var f=n.updateQueue;Qr=!1;var p=f.firstBaseUpdate,M=f.lastBaseUpdate,L=f.shared.pending;if(L!==null){f.shared.pending=null;var B=L,re=B.next;B.next=null,M===null?p=re:M.next=re,M=B;var ye=n.alternate;ye!==null&&(ye=ye.updateQueue,L=ye.lastBaseUpdate,L!==M&&(L===null?ye.firstBaseUpdate=re:L.next=re,ye.lastBaseUpdate=B))}if(p!==null){var Me=f.baseState;M=0,ye=re=B=null,L=p;do{var ve=L.lane,Be=L.eventTime;if((u&ve)===ve){ye!==null&&(ye=ye.next={eventTime:Be,lane:0,tag:L.tag,payload:L.payload,callback:L.callback,next:null});e:{var Ye=n,Ze=L;switch(ve=i,Be=a,Ze.tag){case 1:if(Ye=Ze.payload,typeof Ye=="function"){Me=Ye.call(Be,Me,ve);break e}Me=Ye;break e;case 3:Ye.flags=Ye.flags&-65537|128;case 0:if(Ye=Ze.payload,ve=typeof Ye=="function"?Ye.call(Be,Me,ve):Ye,ve==null)break e;Me=ne({},Me,ve);break e;case 2:Qr=!0}}L.callback!==null&&L.lane!==0&&(n.flags|=64,ve=f.effects,ve===null?f.effects=[L]:ve.push(L))}else Be={eventTime:Be,lane:ve,tag:L.tag,payload:L.payload,callback:L.callback,next:null},ye===null?(re=ye=Be,B=Me):ye=ye.next=Be,M|=ve;if(L=L.next,L===null){if(L=f.shared.pending,L===null)break;ve=L,L=ve.next,ve.next=null,f.lastBaseUpdate=ve,f.shared.pending=null}}while(!0);if(ye===null&&(B=Me),f.baseState=B,f.firstBaseUpdate=re,f.lastBaseUpdate=ye,i=f.shared.interleaved,i!==null){f=i;do M|=f.lane,f=f.next;while(f!==i)}else p===null&&(f.shared.lanes=0);As|=M,n.lanes=M,n.memoizedState=Me}}function Vh(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var u=n[i],f=u.callback;if(f!==null){if(u.callback=null,u=a,typeof f!="function")throw Error(t(191,f));f.call(u)}}}var no={},pr=$r(no),io=$r(no),ro=$r(no);function Ts(n){if(n===no)throw Error(t(174));return n}function sc(n,i){switch(sn(ro,i),sn(io,n),sn(pr,no),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:ge(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=ge(i,n)}on(pr),sn(pr,i)}function oa(){on(pr),on(io),on(ro)}function Hh(n){Ts(ro.current);var i=Ts(pr.current),a=ge(i,n.type);i!==a&&(sn(io,n),sn(pr,a))}function ac(n){io.current===n&&(on(pr),on(io))}var cn=$r(0);function ll(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var oc=[];function lc(){for(var n=0;n<oc.length;n++)oc[n]._workInProgressVersionPrimary=null;oc.length=0}var ul=U.ReactCurrentDispatcher,uc=U.ReactCurrentBatchConfig,bs=0,fn=null,Ln=null,On=null,cl=!1,so=!1,ao=0,Wx=0;function ti(){throw Error(t(321))}function cc(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!Zi(n[a],i[a]))return!1;return!0}function fc(n,i,a,u,f,p){if(bs=p,fn=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,ul.current=n===null||n.memoizedState===null?qx:$x,n=a(u,f),so){p=0;do{if(so=!1,ao=0,25<=p)throw Error(t(301));p+=1,On=Ln=null,i.updateQueue=null,ul.current=Kx,n=a(u,f)}while(so)}if(ul.current=hl,i=Ln!==null&&Ln.next!==null,bs=0,On=Ln=fn=null,cl=!1,i)throw Error(t(300));return n}function dc(){var n=ao!==0;return ao=0,n}function mr(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return On===null?fn.memoizedState=On=n:On=On.next=n,On}function Oi(){if(Ln===null){var n=fn.alternate;n=n!==null?n.memoizedState:null}else n=Ln.next;var i=On===null?fn.memoizedState:On.next;if(i!==null)On=i,Ln=n;else{if(n===null)throw Error(t(310));Ln=n,n={memoizedState:Ln.memoizedState,baseState:Ln.baseState,baseQueue:Ln.baseQueue,queue:Ln.queue,next:null},On===null?fn.memoizedState=On=n:On=On.next=n}return On}function oo(n,i){return typeof i=="function"?i(n):i}function hc(n){var i=Oi(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var u=Ln,f=u.baseQueue,p=a.pending;if(p!==null){if(f!==null){var M=f.next;f.next=p.next,p.next=M}u.baseQueue=f=p,a.pending=null}if(f!==null){p=f.next,u=u.baseState;var L=M=null,B=null,re=p;do{var ye=re.lane;if((bs&ye)===ye)B!==null&&(B=B.next={lane:0,action:re.action,hasEagerState:re.hasEagerState,eagerState:re.eagerState,next:null}),u=re.hasEagerState?re.eagerState:n(u,re.action);else{var Me={lane:ye,action:re.action,hasEagerState:re.hasEagerState,eagerState:re.eagerState,next:null};B===null?(L=B=Me,M=u):B=B.next=Me,fn.lanes|=ye,As|=ye}re=re.next}while(re!==null&&re!==p);B===null?M=u:B.next=L,Zi(u,i.memoizedState)||(vi=!0),i.memoizedState=u,i.baseState=M,i.baseQueue=B,a.lastRenderedState=u}if(n=a.interleaved,n!==null){f=n;do p=f.lane,fn.lanes|=p,As|=p,f=f.next;while(f!==n)}else f===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function pc(n){var i=Oi(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var u=a.dispatch,f=a.pending,p=i.memoizedState;if(f!==null){a.pending=null;var M=f=f.next;do p=n(p,M.action),M=M.next;while(M!==f);Zi(p,i.memoizedState)||(vi=!0),i.memoizedState=p,i.baseQueue===null&&(i.baseState=p),a.lastRenderedState=p}return[p,u]}function Gh(){}function Wh(n,i){var a=fn,u=Oi(),f=i(),p=!Zi(u.memoizedState,f);if(p&&(u.memoizedState=f,vi=!0),u=u.queue,mc(Yh.bind(null,a,u,n),[n]),u.getSnapshot!==i||p||On!==null&&On.memoizedState.tag&1){if(a.flags|=2048,lo(9,jh.bind(null,a,u,f,i),void 0,null),kn===null)throw Error(t(349));(bs&30)!==0||Xh(a,i,f)}return f}function Xh(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=fn.updateQueue,i===null?(i={lastEffect:null,stores:null},fn.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function jh(n,i,a,u){i.value=a,i.getSnapshot=u,qh(i)&&$h(n)}function Yh(n,i,a){return a(function(){qh(i)&&$h(n)})}function qh(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!Zi(n,a)}catch{return!0}}function $h(n){var i=Pr(n,1);i!==null&&nr(i,n,1,-1)}function Kh(n){var i=mr();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:oo,lastRenderedState:n},i.queue=n,n=n.dispatch=Yx.bind(null,fn,n),[i.memoizedState,n]}function lo(n,i,a,u){return n={tag:n,create:i,destroy:a,deps:u,next:null},i=fn.updateQueue,i===null?(i={lastEffect:null,stores:null},fn.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(u=a.next,a.next=n,n.next=u,i.lastEffect=n)),n}function Zh(){return Oi().memoizedState}function fl(n,i,a,u){var f=mr();fn.flags|=n,f.memoizedState=lo(1|i,a,void 0,u===void 0?null:u)}function dl(n,i,a,u){var f=Oi();u=u===void 0?null:u;var p=void 0;if(Ln!==null){var M=Ln.memoizedState;if(p=M.destroy,u!==null&&cc(u,M.deps)){f.memoizedState=lo(i,a,p,u);return}}fn.flags|=n,f.memoizedState=lo(1|i,a,p,u)}function Qh(n,i){return fl(8390656,8,n,i)}function mc(n,i){return dl(2048,8,n,i)}function Jh(n,i){return dl(4,2,n,i)}function ep(n,i){return dl(4,4,n,i)}function tp(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function np(n,i,a){return a=a!=null?a.concat([n]):null,dl(4,4,tp.bind(null,i,n),a)}function xc(){}function ip(n,i){var a=Oi();i=i===void 0?null:i;var u=a.memoizedState;return u!==null&&i!==null&&cc(i,u[1])?u[0]:(a.memoizedState=[n,i],n)}function rp(n,i){var a=Oi();i=i===void 0?null:i;var u=a.memoizedState;return u!==null&&i!==null&&cc(i,u[1])?u[0]:(n=n(),a.memoizedState=[n,i],n)}function sp(n,i,a){return(bs&21)===0?(n.baseState&&(n.baseState=!1,vi=!0),n.memoizedState=a):(Zi(a,i)||(a=ji(),fn.lanes|=a,As|=a,n.baseState=!0),i)}function Xx(n,i){var a=vt;vt=a!==0&&4>a?a:4,n(!0);var u=uc.transition;uc.transition={};try{n(!1),i()}finally{vt=a,uc.transition=u}}function ap(){return Oi().memoizedState}function jx(n,i,a){var u=is(n);if(a={lane:u,action:a,hasEagerState:!1,eagerState:null,next:null},op(n))lp(i,a);else if(a=kh(n,i,a,u),a!==null){var f=di();nr(a,n,u,f),up(a,i,u)}}function Yx(n,i,a){var u=is(n),f={lane:u,action:a,hasEagerState:!1,eagerState:null,next:null};if(op(n))lp(i,f);else{var p=n.alternate;if(n.lanes===0&&(p===null||p.lanes===0)&&(p=i.lastRenderedReducer,p!==null))try{var M=i.lastRenderedState,L=p(M,a);if(f.hasEagerState=!0,f.eagerState=L,Zi(L,M)){var B=i.interleaved;B===null?(f.next=f,ic(i)):(f.next=B.next,B.next=f),i.interleaved=f;return}}catch{}finally{}a=kh(n,i,f,u),a!==null&&(f=di(),nr(a,n,u,f),up(a,i,u))}}function op(n){var i=n.alternate;return n===fn||i!==null&&i===fn}function lp(n,i){so=cl=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function up(n,i,a){if((a&4194240)!==0){var u=i.lanes;u&=n.pendingLanes,a|=u,i.lanes=a,mn(n,a)}}var hl={readContext:Fi,useCallback:ti,useContext:ti,useEffect:ti,useImperativeHandle:ti,useInsertionEffect:ti,useLayoutEffect:ti,useMemo:ti,useReducer:ti,useRef:ti,useState:ti,useDebugValue:ti,useDeferredValue:ti,useTransition:ti,useMutableSource:ti,useSyncExternalStore:ti,useId:ti,unstable_isNewReconciler:!1},qx={readContext:Fi,useCallback:function(n,i){return mr().memoizedState=[n,i===void 0?null:i],n},useContext:Fi,useEffect:Qh,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,fl(4194308,4,tp.bind(null,i,n),a)},useLayoutEffect:function(n,i){return fl(4194308,4,n,i)},useInsertionEffect:function(n,i){return fl(4,2,n,i)},useMemo:function(n,i){var a=mr();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var u=mr();return i=a!==void 0?a(i):i,u.memoizedState=u.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},u.queue=n,n=n.dispatch=jx.bind(null,fn,n),[u.memoizedState,n]},useRef:function(n){var i=mr();return n={current:n},i.memoizedState=n},useState:Kh,useDebugValue:xc,useDeferredValue:function(n){return mr().memoizedState=n},useTransition:function(){var n=Kh(!1),i=n[0];return n=Xx.bind(null,n[1]),mr().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var u=fn,f=mr();if(un){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),kn===null)throw Error(t(349));(bs&30)!==0||Xh(u,i,a)}f.memoizedState=a;var p={value:a,getSnapshot:i};return f.queue=p,Qh(Yh.bind(null,u,p,n),[n]),u.flags|=2048,lo(9,jh.bind(null,u,p,a,i),void 0,null),a},useId:function(){var n=mr(),i=kn.identifierPrefix;if(un){var a=Rr,u=Cr;a=(u&~(1<<32-st(u)-1)).toString(32)+a,i=":"+i+"R"+a,a=ao++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=Wx++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},$x={readContext:Fi,useCallback:ip,useContext:Fi,useEffect:mc,useImperativeHandle:np,useInsertionEffect:Jh,useLayoutEffect:ep,useMemo:rp,useReducer:hc,useRef:Zh,useState:function(){return hc(oo)},useDebugValue:xc,useDeferredValue:function(n){var i=Oi();return sp(i,Ln.memoizedState,n)},useTransition:function(){var n=hc(oo)[0],i=Oi().memoizedState;return[n,i]},useMutableSource:Gh,useSyncExternalStore:Wh,useId:ap,unstable_isNewReconciler:!1},Kx={readContext:Fi,useCallback:ip,useContext:Fi,useEffect:mc,useImperativeHandle:np,useInsertionEffect:Jh,useLayoutEffect:ep,useMemo:rp,useReducer:pc,useRef:Zh,useState:function(){return pc(oo)},useDebugValue:xc,useDeferredValue:function(n){var i=Oi();return Ln===null?i.memoizedState=n:sp(i,Ln.memoizedState,n)},useTransition:function(){var n=pc(oo)[0],i=Oi().memoizedState;return[n,i]},useMutableSource:Gh,useSyncExternalStore:Wh,useId:ap,unstable_isNewReconciler:!1};function Ji(n,i){if(n&&n.defaultProps){i=ne({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function gc(n,i,a,u){i=n.memoizedState,a=a(u,i),a=a==null?i:ne({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var pl={isMounted:function(n){return(n=n._reactInternals)?Et(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var u=di(),f=is(n),p=Lr(u,f);p.payload=i,a!=null&&(p.callback=a),i=Jr(n,p,f),i!==null&&(nr(i,n,f,u),al(i,n,f))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var u=di(),f=is(n),p=Lr(u,f);p.tag=1,p.payload=i,a!=null&&(p.callback=a),i=Jr(n,p,f),i!==null&&(nr(i,n,f,u),al(i,n,f))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=di(),u=is(n),f=Lr(a,u);f.tag=2,i!=null&&(f.callback=i),i=Jr(n,f,u),i!==null&&(nr(i,n,u,a),al(i,n,u))}};function cp(n,i,a,u,f,p,M){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(u,p,M):i.prototype&&i.prototype.isPureReactComponent?!qa(a,u)||!qa(f,p):!0}function fp(n,i,a){var u=!1,f=Kr,p=i.contextType;return typeof p=="object"&&p!==null?p=Fi(p):(f=gi(i)?Ss:ei.current,u=i.contextTypes,p=(u=u!=null)?ea(n,f):Kr),i=new i(a,p),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=pl,n.stateNode=i,i._reactInternals=n,u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=f,n.__reactInternalMemoizedMaskedChildContext=p),i}function dp(n,i,a,u){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,u),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,u),i.state!==n&&pl.enqueueReplaceState(i,i.state,null)}function vc(n,i,a,u){var f=n.stateNode;f.props=a,f.state=n.memoizedState,f.refs={},rc(n);var p=i.contextType;typeof p=="object"&&p!==null?f.context=Fi(p):(p=gi(i)?Ss:ei.current,f.context=ea(n,p)),f.state=n.memoizedState,p=i.getDerivedStateFromProps,typeof p=="function"&&(gc(n,i,p,a),f.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(i=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),i!==f.state&&pl.enqueueReplaceState(f,f.state,null),ol(n,a,f,u),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308)}function la(n,i){try{var a="",u=i;do a+=Ge(u),u=u.return;while(u);var f=a}catch(p){f=`
Error generating stack: `+p.message+`
`+p.stack}return{value:n,source:i,stack:f,digest:null}}function _c(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function yc(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var Zx=typeof WeakMap=="function"?WeakMap:Map;function hp(n,i,a){a=Lr(-1,a),a.tag=3,a.payload={element:null};var u=i.value;return a.callback=function(){Sl||(Sl=!0,Nc=u),yc(n,i)},a}function pp(n,i,a){a=Lr(-1,a),a.tag=3;var u=n.type.getDerivedStateFromError;if(typeof u=="function"){var f=i.value;a.payload=function(){return u(f)},a.callback=function(){yc(n,i)}}var p=n.stateNode;return p!==null&&typeof p.componentDidCatch=="function"&&(a.callback=function(){yc(n,i),typeof u!="function"&&(ts===null?ts=new Set([this]):ts.add(this));var M=i.stack;this.componentDidCatch(i.value,{componentStack:M!==null?M:""})}),a}function mp(n,i,a){var u=n.pingCache;if(u===null){u=n.pingCache=new Zx;var f=new Set;u.set(i,f)}else f=u.get(i),f===void 0&&(f=new Set,u.set(i,f));f.has(a)||(f.add(a),n=fg.bind(null,n,i,a),i.then(n,n))}function xp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function gp(n,i,a,u,f){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=Lr(-1,1),i.tag=2,Jr(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=f,n)}var Qx=U.ReactCurrentOwner,vi=!1;function fi(n,i,a,u){i.child=n===null?Oh(i,null,a,u):ra(i,n.child,a,u)}function vp(n,i,a,u,f){a=a.render;var p=i.ref;return aa(i,f),u=fc(n,i,a,u,p,f),a=dc(),n!==null&&!vi?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~f,Dr(n,i,f)):(un&&a&&qu(i),i.flags|=1,fi(n,i,u,f),i.child)}function _p(n,i,a,u,f){if(n===null){var p=a.type;return typeof p=="function"&&!Hc(p)&&p.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=p,yp(n,i,p,u,f)):(n=Al(a.type,null,u,i,i.mode,f),n.ref=i.ref,n.return=i,i.child=n)}if(p=n.child,(n.lanes&f)===0){var M=p.memoizedProps;if(a=a.compare,a=a!==null?a:qa,a(M,u)&&n.ref===i.ref)return Dr(n,i,f)}return i.flags|=1,n=ss(p,u),n.ref=i.ref,n.return=i,i.child=n}function yp(n,i,a,u,f){if(n!==null){var p=n.memoizedProps;if(qa(p,u)&&n.ref===i.ref)if(vi=!1,i.pendingProps=u=p,(n.lanes&f)!==0)(n.flags&131072)!==0&&(vi=!0);else return i.lanes=n.lanes,Dr(n,i,f)}return Sc(n,i,a,u,f)}function Sp(n,i,a){var u=i.pendingProps,f=u.children,p=n!==null?n.memoizedState:null;if(u.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},sn(ca,Ai),Ai|=a;else{if((a&1073741824)===0)return n=p!==null?p.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,sn(ca,Ai),Ai|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},u=p!==null?p.baseLanes:a,sn(ca,Ai),Ai|=u}else p!==null?(u=p.baseLanes|a,i.memoizedState=null):u=a,sn(ca,Ai),Ai|=u;return fi(n,i,f,a),i.child}function Mp(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function Sc(n,i,a,u,f){var p=gi(a)?Ss:ei.current;return p=ea(i,p),aa(i,f),a=fc(n,i,a,u,p,f),u=dc(),n!==null&&!vi?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~f,Dr(n,i,f)):(un&&u&&qu(i),i.flags|=1,fi(n,i,a,f),i.child)}function Ep(n,i,a,u,f){if(gi(a)){var p=!0;Qo(i)}else p=!1;if(aa(i,f),i.stateNode===null)xl(n,i),fp(i,a,u),vc(i,a,u,f),u=!0;else if(n===null){var M=i.stateNode,L=i.memoizedProps;M.props=L;var B=M.context,re=a.contextType;typeof re=="object"&&re!==null?re=Fi(re):(re=gi(a)?Ss:ei.current,re=ea(i,re));var ye=a.getDerivedStateFromProps,Me=typeof ye=="function"||typeof M.getSnapshotBeforeUpdate=="function";Me||typeof M.UNSAFE_componentWillReceiveProps!="function"&&typeof M.componentWillReceiveProps!="function"||(L!==u||B!==re)&&dp(i,M,u,re),Qr=!1;var ve=i.memoizedState;M.state=ve,ol(i,u,M,f),B=i.memoizedState,L!==u||ve!==B||xi.current||Qr?(typeof ye=="function"&&(gc(i,a,ye,u),B=i.memoizedState),(L=Qr||cp(i,a,L,u,ve,B,re))?(Me||typeof M.UNSAFE_componentWillMount!="function"&&typeof M.componentWillMount!="function"||(typeof M.componentWillMount=="function"&&M.componentWillMount(),typeof M.UNSAFE_componentWillMount=="function"&&M.UNSAFE_componentWillMount()),typeof M.componentDidMount=="function"&&(i.flags|=4194308)):(typeof M.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=u,i.memoizedState=B),M.props=u,M.state=B,M.context=re,u=L):(typeof M.componentDidMount=="function"&&(i.flags|=4194308),u=!1)}else{M=i.stateNode,Bh(n,i),L=i.memoizedProps,re=i.type===i.elementType?L:Ji(i.type,L),M.props=re,Me=i.pendingProps,ve=M.context,B=a.contextType,typeof B=="object"&&B!==null?B=Fi(B):(B=gi(a)?Ss:ei.current,B=ea(i,B));var Be=a.getDerivedStateFromProps;(ye=typeof Be=="function"||typeof M.getSnapshotBeforeUpdate=="function")||typeof M.UNSAFE_componentWillReceiveProps!="function"&&typeof M.componentWillReceiveProps!="function"||(L!==Me||ve!==B)&&dp(i,M,u,B),Qr=!1,ve=i.memoizedState,M.state=ve,ol(i,u,M,f);var Ye=i.memoizedState;L!==Me||ve!==Ye||xi.current||Qr?(typeof Be=="function"&&(gc(i,a,Be,u),Ye=i.memoizedState),(re=Qr||cp(i,a,re,u,ve,Ye,B)||!1)?(ye||typeof M.UNSAFE_componentWillUpdate!="function"&&typeof M.componentWillUpdate!="function"||(typeof M.componentWillUpdate=="function"&&M.componentWillUpdate(u,Ye,B),typeof M.UNSAFE_componentWillUpdate=="function"&&M.UNSAFE_componentWillUpdate(u,Ye,B)),typeof M.componentDidUpdate=="function"&&(i.flags|=4),typeof M.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof M.componentDidUpdate!="function"||L===n.memoizedProps&&ve===n.memoizedState||(i.flags|=4),typeof M.getSnapshotBeforeUpdate!="function"||L===n.memoizedProps&&ve===n.memoizedState||(i.flags|=1024),i.memoizedProps=u,i.memoizedState=Ye),M.props=u,M.state=Ye,M.context=B,u=re):(typeof M.componentDidUpdate!="function"||L===n.memoizedProps&&ve===n.memoizedState||(i.flags|=4),typeof M.getSnapshotBeforeUpdate!="function"||L===n.memoizedProps&&ve===n.memoizedState||(i.flags|=1024),u=!1)}return Mc(n,i,a,u,p,f)}function Mc(n,i,a,u,f,p){Mp(n,i);var M=(i.flags&128)!==0;if(!u&&!M)return f&&Ch(i,a,!1),Dr(n,i,p);u=i.stateNode,Qx.current=i;var L=M&&typeof a.getDerivedStateFromError!="function"?null:u.render();return i.flags|=1,n!==null&&M?(i.child=ra(i,n.child,null,p),i.child=ra(i,null,L,p)):fi(n,i,L,p),i.memoizedState=u.state,f&&Ch(i,a,!0),i.child}function wp(n){var i=n.stateNode;i.pendingContext?bh(n,i.pendingContext,i.pendingContext!==i.context):i.context&&bh(n,i.context,!1),sc(n,i.containerInfo)}function Tp(n,i,a,u,f){return ia(),Qu(f),i.flags|=256,fi(n,i,a,u),i.child}var Ec={dehydrated:null,treeContext:null,retryLane:0};function wc(n){return{baseLanes:n,cachePool:null,transitions:null}}function bp(n,i,a){var u=i.pendingProps,f=cn.current,p=!1,M=(i.flags&128)!==0,L;if((L=M)||(L=n!==null&&n.memoizedState===null?!1:(f&2)!==0),L?(p=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(f|=1),sn(cn,f&1),n===null)return Zu(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(M=u.children,n=u.fallback,p?(u=i.mode,p=i.child,M={mode:"hidden",children:M},(u&1)===0&&p!==null?(p.childLanes=0,p.pendingProps=M):p=Cl(M,u,0,null),n=Ls(n,u,a,null),p.return=i,n.return=i,p.sibling=n,i.child=p,i.child.memoizedState=wc(a),i.memoizedState=Ec,n):Tc(i,M));if(f=n.memoizedState,f!==null&&(L=f.dehydrated,L!==null))return Jx(n,i,M,u,L,f,a);if(p){p=u.fallback,M=i.mode,f=n.child,L=f.sibling;var B={mode:"hidden",children:u.children};return(M&1)===0&&i.child!==f?(u=i.child,u.childLanes=0,u.pendingProps=B,i.deletions=null):(u=ss(f,B),u.subtreeFlags=f.subtreeFlags&14680064),L!==null?p=ss(L,p):(p=Ls(p,M,a,null),p.flags|=2),p.return=i,u.return=i,u.sibling=p,i.child=u,u=p,p=i.child,M=n.child.memoizedState,M=M===null?wc(a):{baseLanes:M.baseLanes|a,cachePool:null,transitions:M.transitions},p.memoizedState=M,p.childLanes=n.childLanes&~a,i.memoizedState=Ec,u}return p=n.child,n=p.sibling,u=ss(p,{mode:"visible",children:u.children}),(i.mode&1)===0&&(u.lanes=a),u.return=i,u.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=u,i.memoizedState=null,u}function Tc(n,i){return i=Cl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function ml(n,i,a,u){return u!==null&&Qu(u),ra(i,n.child,null,a),n=Tc(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function Jx(n,i,a,u,f,p,M){if(a)return i.flags&256?(i.flags&=-257,u=_c(Error(t(422))),ml(n,i,M,u)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(p=u.fallback,f=i.mode,u=Cl({mode:"visible",children:u.children},f,0,null),p=Ls(p,f,M,null),p.flags|=2,u.return=i,p.return=i,u.sibling=p,i.child=u,(i.mode&1)!==0&&ra(i,n.child,null,M),i.child.memoizedState=wc(M),i.memoizedState=Ec,p);if((i.mode&1)===0)return ml(n,i,M,null);if(f.data==="$!"){if(u=f.nextSibling&&f.nextSibling.dataset,u)var L=u.dgst;return u=L,p=Error(t(419)),u=_c(p,u,void 0),ml(n,i,M,u)}if(L=(M&n.childLanes)!==0,vi||L){if(u=kn,u!==null){switch(M&-M){case 4:f=2;break;case 16:f=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:f=32;break;case 536870912:f=268435456;break;default:f=0}f=(f&(u.suspendedLanes|M))!==0?0:f,f!==0&&f!==p.retryLane&&(p.retryLane=f,Pr(n,f),nr(u,n,f,-1))}return Vc(),u=_c(Error(t(421))),ml(n,i,M,u)}return f.data==="$?"?(i.flags|=128,i.child=n.child,i=dg.bind(null,n),f._reactRetry=i,null):(n=p.treeContext,bi=qr(f.nextSibling),Ti=i,un=!0,Qi=null,n!==null&&(Ii[Ni++]=Cr,Ii[Ni++]=Rr,Ii[Ni++]=Ms,Cr=n.id,Rr=n.overflow,Ms=i),i=Tc(i,u.children),i.flags|=4096,i)}function Ap(n,i,a){n.lanes|=i;var u=n.alternate;u!==null&&(u.lanes|=i),nc(n.return,i,a)}function bc(n,i,a,u,f){var p=n.memoizedState;p===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:u,tail:a,tailMode:f}:(p.isBackwards=i,p.rendering=null,p.renderingStartTime=0,p.last=u,p.tail=a,p.tailMode=f)}function Cp(n,i,a){var u=i.pendingProps,f=u.revealOrder,p=u.tail;if(fi(n,i,u.children,a),u=cn.current,(u&2)!==0)u=u&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Ap(n,a,i);else if(n.tag===19)Ap(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}u&=1}if(sn(cn,u),(i.mode&1)===0)i.memoizedState=null;else switch(f){case"forwards":for(a=i.child,f=null;a!==null;)n=a.alternate,n!==null&&ll(n)===null&&(f=a),a=a.sibling;a=f,a===null?(f=i.child,i.child=null):(f=a.sibling,a.sibling=null),bc(i,!1,f,a,p);break;case"backwards":for(a=null,f=i.child,i.child=null;f!==null;){if(n=f.alternate,n!==null&&ll(n)===null){i.child=f;break}n=f.sibling,f.sibling=a,a=f,f=n}bc(i,!0,a,null,p);break;case"together":bc(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function xl(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function Dr(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),As|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=ss(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=ss(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function eg(n,i,a){switch(i.tag){case 3:wp(i),ia();break;case 5:Hh(i);break;case 1:gi(i.type)&&Qo(i);break;case 4:sc(i,i.stateNode.containerInfo);break;case 10:var u=i.type._context,f=i.memoizedProps.value;sn(rl,u._currentValue),u._currentValue=f;break;case 13:if(u=i.memoizedState,u!==null)return u.dehydrated!==null?(sn(cn,cn.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?bp(n,i,a):(sn(cn,cn.current&1),n=Dr(n,i,a),n!==null?n.sibling:null);sn(cn,cn.current&1);break;case 19:if(u=(a&i.childLanes)!==0,(n.flags&128)!==0){if(u)return Cp(n,i,a);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),sn(cn,cn.current),u)break;return null;case 22:case 23:return i.lanes=0,Sp(n,i,a)}return Dr(n,i,a)}var Rp,Ac,Pp,Lp;Rp=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},Ac=function(){},Pp=function(n,i,a,u){var f=n.memoizedProps;if(f!==u){n=i.stateNode,Ts(pr.current);var p=null;switch(a){case"input":f=Xt(n,f),u=Xt(n,u),p=[];break;case"select":f=ne({},f,{value:void 0}),u=ne({},u,{value:void 0}),p=[];break;case"textarea":f=ot(n,f),u=ot(n,u),p=[];break;default:typeof f.onClick!="function"&&typeof u.onClick=="function"&&(n.onclick=$o)}rt(a,u);var M;a=null;for(re in f)if(!u.hasOwnProperty(re)&&f.hasOwnProperty(re)&&f[re]!=null)if(re==="style"){var L=f[re];for(M in L)L.hasOwnProperty(M)&&(a||(a={}),a[M]="")}else re!=="dangerouslySetInnerHTML"&&re!=="children"&&re!=="suppressContentEditableWarning"&&re!=="suppressHydrationWarning"&&re!=="autoFocus"&&(o.hasOwnProperty(re)?p||(p=[]):(p=p||[]).push(re,null));for(re in u){var B=u[re];if(L=f!=null?f[re]:void 0,u.hasOwnProperty(re)&&B!==L&&(B!=null||L!=null))if(re==="style")if(L){for(M in L)!L.hasOwnProperty(M)||B&&B.hasOwnProperty(M)||(a||(a={}),a[M]="");for(M in B)B.hasOwnProperty(M)&&L[M]!==B[M]&&(a||(a={}),a[M]=B[M])}else a||(p||(p=[]),p.push(re,a)),a=B;else re==="dangerouslySetInnerHTML"?(B=B?B.__html:void 0,L=L?L.__html:void 0,B!=null&&L!==B&&(p=p||[]).push(re,B)):re==="children"?typeof B!="string"&&typeof B!="number"||(p=p||[]).push(re,""+B):re!=="suppressContentEditableWarning"&&re!=="suppressHydrationWarning"&&(o.hasOwnProperty(re)?(B!=null&&re==="onScroll"&&an("scroll",n),p||L===B||(p=[])):(p=p||[]).push(re,B))}a&&(p=p||[]).push("style",a);var re=p;(i.updateQueue=re)&&(i.flags|=4)}},Lp=function(n,i,a,u){a!==u&&(i.flags|=4)};function uo(n,i){if(!un)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var u=null;a!==null;)a.alternate!==null&&(u=a),a=a.sibling;u===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:u.sibling=null}}function ni(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,u=0;if(i)for(var f=n.child;f!==null;)a|=f.lanes|f.childLanes,u|=f.subtreeFlags&14680064,u|=f.flags&14680064,f.return=n,f=f.sibling;else for(f=n.child;f!==null;)a|=f.lanes|f.childLanes,u|=f.subtreeFlags,u|=f.flags,f.return=n,f=f.sibling;return n.subtreeFlags|=u,n.childLanes=a,i}function tg(n,i,a){var u=i.pendingProps;switch($u(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ni(i),null;case 1:return gi(i.type)&&Zo(),ni(i),null;case 3:return u=i.stateNode,oa(),on(xi),on(ei),lc(),u.pendingContext&&(u.context=u.pendingContext,u.pendingContext=null),(n===null||n.child===null)&&(nl(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,Qi!==null&&(kc(Qi),Qi=null))),Ac(n,i),ni(i),null;case 5:ac(i);var f=Ts(ro.current);if(a=i.type,n!==null&&i.stateNode!=null)Pp(n,i,a,u,f),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!u){if(i.stateNode===null)throw Error(t(166));return ni(i),null}if(n=Ts(pr.current),nl(i)){u=i.stateNode,a=i.type;var p=i.memoizedProps;switch(u[hr]=i,u[Ja]=p,n=(i.mode&1)!==0,a){case"dialog":an("cancel",u),an("close",u);break;case"iframe":case"object":case"embed":an("load",u);break;case"video":case"audio":for(f=0;f<Ka.length;f++)an(Ka[f],u);break;case"source":an("error",u);break;case"img":case"image":case"link":an("error",u),an("load",u);break;case"details":an("toggle",u);break;case"input":F(u,p),an("invalid",u);break;case"select":u._wrapperState={wasMultiple:!!p.multiple},an("invalid",u);break;case"textarea":R(u,p),an("invalid",u)}rt(a,p),f=null;for(var M in p)if(p.hasOwnProperty(M)){var L=p[M];M==="children"?typeof L=="string"?u.textContent!==L&&(p.suppressHydrationWarning!==!0&&qo(u.textContent,L,n),f=["children",L]):typeof L=="number"&&u.textContent!==""+L&&(p.suppressHydrationWarning!==!0&&qo(u.textContent,L,n),f=["children",""+L]):o.hasOwnProperty(M)&&L!=null&&M==="onScroll"&&an("scroll",u)}switch(a){case"input":yt(u),It(u,p,!0);break;case"textarea":yt(u),K(u);break;case"select":case"option":break;default:typeof p.onClick=="function"&&(u.onclick=$o)}u=f,i.updateQueue=u,u!==null&&(i.flags|=4)}else{M=f.nodeType===9?f:f.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=xe(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=M.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof u.is=="string"?n=M.createElement(a,{is:u.is}):(n=M.createElement(a),a==="select"&&(M=n,u.multiple?M.multiple=!0:u.size&&(M.size=u.size))):n=M.createElementNS(n,a),n[hr]=i,n[Ja]=u,Rp(n,i,!1,!1),i.stateNode=n;e:{switch(M=Le(a,u),a){case"dialog":an("cancel",n),an("close",n),f=u;break;case"iframe":case"object":case"embed":an("load",n),f=u;break;case"video":case"audio":for(f=0;f<Ka.length;f++)an(Ka[f],n);f=u;break;case"source":an("error",n),f=u;break;case"img":case"image":case"link":an("error",n),an("load",n),f=u;break;case"details":an("toggle",n),f=u;break;case"input":F(n,u),f=Xt(n,u),an("invalid",n);break;case"option":f=u;break;case"select":n._wrapperState={wasMultiple:!!u.multiple},f=ne({},u,{value:void 0}),an("invalid",n);break;case"textarea":R(n,u),f=ot(n,u),an("invalid",n);break;default:f=u}rt(a,f),L=f;for(p in L)if(L.hasOwnProperty(p)){var B=L[p];p==="style"?Te(n,B):p==="dangerouslySetInnerHTML"?(B=B?B.__html:void 0,B!=null&&Je(n,B)):p==="children"?typeof B=="string"?(a!=="textarea"||B!=="")&&Ae(n,B):typeof B=="number"&&Ae(n,""+B):p!=="suppressContentEditableWarning"&&p!=="suppressHydrationWarning"&&p!=="autoFocus"&&(o.hasOwnProperty(p)?B!=null&&p==="onScroll"&&an("scroll",n):B!=null&&D(n,p,B,M))}switch(a){case"input":yt(n),It(n,u,!1);break;case"textarea":yt(n),K(n);break;case"option":u.value!=null&&n.setAttribute("value",""+Se(u.value));break;case"select":n.multiple=!!u.multiple,p=u.value,p!=null?Oe(n,!!u.multiple,p,!1):u.defaultValue!=null&&Oe(n,!!u.multiple,u.defaultValue,!0);break;default:typeof f.onClick=="function"&&(n.onclick=$o)}switch(a){case"button":case"input":case"select":case"textarea":u=!!u.autoFocus;break e;case"img":u=!0;break e;default:u=!1}}u&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return ni(i),null;case 6:if(n&&i.stateNode!=null)Lp(n,i,n.memoizedProps,u);else{if(typeof u!="string"&&i.stateNode===null)throw Error(t(166));if(a=Ts(ro.current),Ts(pr.current),nl(i)){if(u=i.stateNode,a=i.memoizedProps,u[hr]=i,(p=u.nodeValue!==a)&&(n=Ti,n!==null))switch(n.tag){case 3:qo(u.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&qo(u.nodeValue,a,(n.mode&1)!==0)}p&&(i.flags|=4)}else u=(a.nodeType===9?a:a.ownerDocument).createTextNode(u),u[hr]=i,i.stateNode=u}return ni(i),null;case 13:if(on(cn),u=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(un&&bi!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Ih(),ia(),i.flags|=98560,p=!1;else if(p=nl(i),u!==null&&u.dehydrated!==null){if(n===null){if(!p)throw Error(t(318));if(p=i.memoizedState,p=p!==null?p.dehydrated:null,!p)throw Error(t(317));p[hr]=i}else ia(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;ni(i),p=!1}else Qi!==null&&(kc(Qi),Qi=null),p=!0;if(!p)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(u=u!==null,u!==(n!==null&&n.memoizedState!==null)&&u&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(cn.current&1)!==0?Dn===0&&(Dn=3):Vc())),i.updateQueue!==null&&(i.flags|=4),ni(i),null);case 4:return oa(),Ac(n,i),n===null&&Za(i.stateNode.containerInfo),ni(i),null;case 10:return tc(i.type._context),ni(i),null;case 17:return gi(i.type)&&Zo(),ni(i),null;case 19:if(on(cn),p=i.memoizedState,p===null)return ni(i),null;if(u=(i.flags&128)!==0,M=p.rendering,M===null)if(u)uo(p,!1);else{if(Dn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(M=ll(n),M!==null){for(i.flags|=128,uo(p,!1),u=M.updateQueue,u!==null&&(i.updateQueue=u,i.flags|=4),i.subtreeFlags=0,u=a,a=i.child;a!==null;)p=a,n=u,p.flags&=14680066,M=p.alternate,M===null?(p.childLanes=0,p.lanes=n,p.child=null,p.subtreeFlags=0,p.memoizedProps=null,p.memoizedState=null,p.updateQueue=null,p.dependencies=null,p.stateNode=null):(p.childLanes=M.childLanes,p.lanes=M.lanes,p.child=M.child,p.subtreeFlags=0,p.deletions=null,p.memoizedProps=M.memoizedProps,p.memoizedState=M.memoizedState,p.updateQueue=M.updateQueue,p.type=M.type,n=M.dependencies,p.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return sn(cn,cn.current&1|2),i.child}n=n.sibling}p.tail!==null&&j()>fa&&(i.flags|=128,u=!0,uo(p,!1),i.lanes=4194304)}else{if(!u)if(n=ll(M),n!==null){if(i.flags|=128,u=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),uo(p,!0),p.tail===null&&p.tailMode==="hidden"&&!M.alternate&&!un)return ni(i),null}else 2*j()-p.renderingStartTime>fa&&a!==1073741824&&(i.flags|=128,u=!0,uo(p,!1),i.lanes=4194304);p.isBackwards?(M.sibling=i.child,i.child=M):(a=p.last,a!==null?a.sibling=M:i.child=M,p.last=M)}return p.tail!==null?(i=p.tail,p.rendering=i,p.tail=i.sibling,p.renderingStartTime=j(),i.sibling=null,a=cn.current,sn(cn,u?a&1|2:a&1),i):(ni(i),null);case 22:case 23:return zc(),u=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==u&&(i.flags|=8192),u&&(i.mode&1)!==0?(Ai&1073741824)!==0&&(ni(i),i.subtreeFlags&6&&(i.flags|=8192)):ni(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function ng(n,i){switch($u(i),i.tag){case 1:return gi(i.type)&&Zo(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return oa(),on(xi),on(ei),lc(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return ac(i),null;case 13:if(on(cn),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));ia()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return on(cn),null;case 4:return oa(),null;case 10:return tc(i.type._context),null;case 22:case 23:return zc(),null;case 24:return null;default:return null}}var gl=!1,ii=!1,ig=typeof WeakSet=="function"?WeakSet:Set,Xe=null;function ua(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(u){vn(n,i,u)}else a.current=null}function Cc(n,i,a){try{a()}catch(u){vn(n,i,u)}}var Dp=!1;function rg(n,i){if(zu=rn,n=ch(),Du(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var u=a.getSelection&&a.getSelection();if(u&&u.rangeCount!==0){a=u.anchorNode;var f=u.anchorOffset,p=u.focusNode;u=u.focusOffset;try{a.nodeType,p.nodeType}catch{a=null;break e}var M=0,L=-1,B=-1,re=0,ye=0,Me=n,ve=null;t:for(;;){for(var Be;Me!==a||f!==0&&Me.nodeType!==3||(L=M+f),Me!==p||u!==0&&Me.nodeType!==3||(B=M+u),Me.nodeType===3&&(M+=Me.nodeValue.length),(Be=Me.firstChild)!==null;)ve=Me,Me=Be;for(;;){if(Me===n)break t;if(ve===a&&++re===f&&(L=M),ve===p&&++ye===u&&(B=M),(Be=Me.nextSibling)!==null)break;Me=ve,ve=Me.parentNode}Me=Be}a=L===-1||B===-1?null:{start:L,end:B}}else a=null}a=a||{start:0,end:0}}else a=null;for(Vu={focusedElem:n,selectionRange:a},rn=!1,Xe=i;Xe!==null;)if(i=Xe,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,Xe=n;else for(;Xe!==null;){i=Xe;try{var Ye=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(Ye!==null){var Ze=Ye.memoizedProps,Tn=Ye.memoizedState,$=i.stateNode,G=$.getSnapshotBeforeUpdate(i.elementType===i.type?Ze:Ji(i.type,Ze),Tn);$.__reactInternalSnapshotBeforeUpdate=G}break;case 3:var Z=i.stateNode.containerInfo;Z.nodeType===1?Z.textContent="":Z.nodeType===9&&Z.documentElement&&Z.removeChild(Z.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(we){vn(i,i.return,we)}if(n=i.sibling,n!==null){n.return=i.return,Xe=n;break}Xe=i.return}return Ye=Dp,Dp=!1,Ye}function co(n,i,a){var u=i.updateQueue;if(u=u!==null?u.lastEffect:null,u!==null){var f=u=u.next;do{if((f.tag&n)===n){var p=f.destroy;f.destroy=void 0,p!==void 0&&Cc(i,a,p)}f=f.next}while(f!==u)}}function vl(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var u=a.create;a.destroy=u()}a=a.next}while(a!==i)}}function Rc(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function Up(n){var i=n.alternate;i!==null&&(n.alternate=null,Up(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[hr],delete i[Ja],delete i[Xu],delete i[zx],delete i[Vx])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Ip(n){return n.tag===5||n.tag===3||n.tag===4}function Np(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Ip(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Pc(n,i,a){var u=n.tag;if(u===5||u===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=$o));else if(u!==4&&(n=n.child,n!==null))for(Pc(n,i,a),n=n.sibling;n!==null;)Pc(n,i,a),n=n.sibling}function Lc(n,i,a){var u=n.tag;if(u===5||u===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(u!==4&&(n=n.child,n!==null))for(Lc(n,i,a),n=n.sibling;n!==null;)Lc(n,i,a),n=n.sibling}var Yn=null,er=!1;function es(n,i,a){for(a=a.child;a!==null;)Fp(n,i,a),a=a.sibling}function Fp(n,i,a){if(ke&&typeof ke.onCommitFiberUnmount=="function")try{ke.onCommitFiberUnmount(We,a)}catch{}switch(a.tag){case 5:ii||ua(a,i);case 6:var u=Yn,f=er;Yn=null,es(n,i,a),Yn=u,er=f,Yn!==null&&(er?(n=Yn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):Yn.removeChild(a.stateNode));break;case 18:Yn!==null&&(er?(n=Yn,a=a.stateNode,n.nodeType===8?Wu(n.parentNode,a):n.nodeType===1&&Wu(n,a),Di(n)):Wu(Yn,a.stateNode));break;case 4:u=Yn,f=er,Yn=a.stateNode.containerInfo,er=!0,es(n,i,a),Yn=u,er=f;break;case 0:case 11:case 14:case 15:if(!ii&&(u=a.updateQueue,u!==null&&(u=u.lastEffect,u!==null))){f=u=u.next;do{var p=f,M=p.destroy;p=p.tag,M!==void 0&&((p&2)!==0||(p&4)!==0)&&Cc(a,i,M),f=f.next}while(f!==u)}es(n,i,a);break;case 1:if(!ii&&(ua(a,i),u=a.stateNode,typeof u.componentWillUnmount=="function"))try{u.props=a.memoizedProps,u.state=a.memoizedState,u.componentWillUnmount()}catch(L){vn(a,i,L)}es(n,i,a);break;case 21:es(n,i,a);break;case 22:a.mode&1?(ii=(u=ii)||a.memoizedState!==null,es(n,i,a),ii=u):es(n,i,a);break;default:es(n,i,a)}}function Op(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new ig),i.forEach(function(u){var f=hg.bind(null,n,u);a.has(u)||(a.add(u),u.then(f,f))})}}function tr(n,i){var a=i.deletions;if(a!==null)for(var u=0;u<a.length;u++){var f=a[u];try{var p=n,M=i,L=M;e:for(;L!==null;){switch(L.tag){case 5:Yn=L.stateNode,er=!1;break e;case 3:Yn=L.stateNode.containerInfo,er=!0;break e;case 4:Yn=L.stateNode.containerInfo,er=!0;break e}L=L.return}if(Yn===null)throw Error(t(160));Fp(p,M,f),Yn=null,er=!1;var B=f.alternate;B!==null&&(B.return=null),f.return=null}catch(re){vn(f,i,re)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)kp(i,n),i=i.sibling}function kp(n,i){var a=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(tr(i,n),xr(n),u&4){try{co(3,n,n.return),vl(3,n)}catch(Ze){vn(n,n.return,Ze)}try{co(5,n,n.return)}catch(Ze){vn(n,n.return,Ze)}}break;case 1:tr(i,n),xr(n),u&512&&a!==null&&ua(a,a.return);break;case 5:if(tr(i,n),xr(n),u&512&&a!==null&&ua(a,a.return),n.flags&32){var f=n.stateNode;try{Ae(f,"")}catch(Ze){vn(n,n.return,Ze)}}if(u&4&&(f=n.stateNode,f!=null)){var p=n.memoizedProps,M=a!==null?a.memoizedProps:p,L=n.type,B=n.updateQueue;if(n.updateQueue=null,B!==null)try{L==="input"&&p.type==="radio"&&p.name!=null&&gt(f,p),Le(L,M);var re=Le(L,p);for(M=0;M<B.length;M+=2){var ye=B[M],Me=B[M+1];ye==="style"?Te(f,Me):ye==="dangerouslySetInnerHTML"?Je(f,Me):ye==="children"?Ae(f,Me):D(f,ye,Me,re)}switch(L){case"input":St(f,p);break;case"textarea":E(f,p);break;case"select":var ve=f._wrapperState.wasMultiple;f._wrapperState.wasMultiple=!!p.multiple;var Be=p.value;Be!=null?Oe(f,!!p.multiple,Be,!1):ve!==!!p.multiple&&(p.defaultValue!=null?Oe(f,!!p.multiple,p.defaultValue,!0):Oe(f,!!p.multiple,p.multiple?[]:"",!1))}f[Ja]=p}catch(Ze){vn(n,n.return,Ze)}}break;case 6:if(tr(i,n),xr(n),u&4){if(n.stateNode===null)throw Error(t(162));f=n.stateNode,p=n.memoizedProps;try{f.nodeValue=p}catch(Ze){vn(n,n.return,Ze)}}break;case 3:if(tr(i,n),xr(n),u&4&&a!==null&&a.memoizedState.isDehydrated)try{Di(i.containerInfo)}catch(Ze){vn(n,n.return,Ze)}break;case 4:tr(i,n),xr(n);break;case 13:tr(i,n),xr(n),f=n.child,f.flags&8192&&(p=f.memoizedState!==null,f.stateNode.isHidden=p,!p||f.alternate!==null&&f.alternate.memoizedState!==null||(Ic=j())),u&4&&Op(n);break;case 22:if(ye=a!==null&&a.memoizedState!==null,n.mode&1?(ii=(re=ii)||ye,tr(i,n),ii=re):tr(i,n),xr(n),u&8192){if(re=n.memoizedState!==null,(n.stateNode.isHidden=re)&&!ye&&(n.mode&1)!==0)for(Xe=n,ye=n.child;ye!==null;){for(Me=Xe=ye;Xe!==null;){switch(ve=Xe,Be=ve.child,ve.tag){case 0:case 11:case 14:case 15:co(4,ve,ve.return);break;case 1:ua(ve,ve.return);var Ye=ve.stateNode;if(typeof Ye.componentWillUnmount=="function"){u=ve,a=ve.return;try{i=u,Ye.props=i.memoizedProps,Ye.state=i.memoizedState,Ye.componentWillUnmount()}catch(Ze){vn(u,a,Ze)}}break;case 5:ua(ve,ve.return);break;case 22:if(ve.memoizedState!==null){Vp(Me);continue}}Be!==null?(Be.return=ve,Xe=Be):Vp(Me)}ye=ye.sibling}e:for(ye=null,Me=n;;){if(Me.tag===5){if(ye===null){ye=Me;try{f=Me.stateNode,re?(p=f.style,typeof p.setProperty=="function"?p.setProperty("display","none","important"):p.display="none"):(L=Me.stateNode,B=Me.memoizedProps.style,M=B!=null&&B.hasOwnProperty("display")?B.display:null,L.style.display=_e("display",M))}catch(Ze){vn(n,n.return,Ze)}}}else if(Me.tag===6){if(ye===null)try{Me.stateNode.nodeValue=re?"":Me.memoizedProps}catch(Ze){vn(n,n.return,Ze)}}else if((Me.tag!==22&&Me.tag!==23||Me.memoizedState===null||Me===n)&&Me.child!==null){Me.child.return=Me,Me=Me.child;continue}if(Me===n)break e;for(;Me.sibling===null;){if(Me.return===null||Me.return===n)break e;ye===Me&&(ye=null),Me=Me.return}ye===Me&&(ye=null),Me.sibling.return=Me.return,Me=Me.sibling}}break;case 19:tr(i,n),xr(n),u&4&&Op(n);break;case 21:break;default:tr(i,n),xr(n)}}function xr(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(Ip(a)){var u=a;break e}a=a.return}throw Error(t(160))}switch(u.tag){case 5:var f=u.stateNode;u.flags&32&&(Ae(f,""),u.flags&=-33);var p=Np(n);Lc(n,p,f);break;case 3:case 4:var M=u.stateNode.containerInfo,L=Np(n);Pc(n,L,M);break;default:throw Error(t(161))}}catch(B){vn(n,n.return,B)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function sg(n,i,a){Xe=n,Bp(n)}function Bp(n,i,a){for(var u=(n.mode&1)!==0;Xe!==null;){var f=Xe,p=f.child;if(f.tag===22&&u){var M=f.memoizedState!==null||gl;if(!M){var L=f.alternate,B=L!==null&&L.memoizedState!==null||ii;L=gl;var re=ii;if(gl=M,(ii=B)&&!re)for(Xe=f;Xe!==null;)M=Xe,B=M.child,M.tag===22&&M.memoizedState!==null?Hp(f):B!==null?(B.return=M,Xe=B):Hp(f);for(;p!==null;)Xe=p,Bp(p),p=p.sibling;Xe=f,gl=L,ii=re}zp(n)}else(f.subtreeFlags&8772)!==0&&p!==null?(p.return=f,Xe=p):zp(n)}}function zp(n){for(;Xe!==null;){var i=Xe;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:ii||vl(5,i);break;case 1:var u=i.stateNode;if(i.flags&4&&!ii)if(a===null)u.componentDidMount();else{var f=i.elementType===i.type?a.memoizedProps:Ji(i.type,a.memoizedProps);u.componentDidUpdate(f,a.memoizedState,u.__reactInternalSnapshotBeforeUpdate)}var p=i.updateQueue;p!==null&&Vh(i,p,u);break;case 3:var M=i.updateQueue;if(M!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}Vh(i,M,a)}break;case 5:var L=i.stateNode;if(a===null&&i.flags&4){a=L;var B=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":B.autoFocus&&a.focus();break;case"img":B.src&&(a.src=B.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var re=i.alternate;if(re!==null){var ye=re.memoizedState;if(ye!==null){var Me=ye.dehydrated;Me!==null&&Di(Me)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}ii||i.flags&512&&Rc(i)}catch(ve){vn(i,i.return,ve)}}if(i===n){Xe=null;break}if(a=i.sibling,a!==null){a.return=i.return,Xe=a;break}Xe=i.return}}function Vp(n){for(;Xe!==null;){var i=Xe;if(i===n){Xe=null;break}var a=i.sibling;if(a!==null){a.return=i.return,Xe=a;break}Xe=i.return}}function Hp(n){for(;Xe!==null;){var i=Xe;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{vl(4,i)}catch(B){vn(i,a,B)}break;case 1:var u=i.stateNode;if(typeof u.componentDidMount=="function"){var f=i.return;try{u.componentDidMount()}catch(B){vn(i,f,B)}}var p=i.return;try{Rc(i)}catch(B){vn(i,p,B)}break;case 5:var M=i.return;try{Rc(i)}catch(B){vn(i,M,B)}}}catch(B){vn(i,i.return,B)}if(i===n){Xe=null;break}var L=i.sibling;if(L!==null){L.return=i.return,Xe=L;break}Xe=i.return}}var ag=Math.ceil,_l=U.ReactCurrentDispatcher,Dc=U.ReactCurrentOwner,ki=U.ReactCurrentBatchConfig,Bt=0,kn=null,Rn=null,qn=0,Ai=0,ca=$r(0),Dn=0,fo=null,As=0,yl=0,Uc=0,ho=null,_i=null,Ic=0,fa=1/0,Ur=null,Sl=!1,Nc=null,ts=null,Ml=!1,ns=null,El=0,po=0,Fc=null,wl=-1,Tl=0;function di(){return(Bt&6)!==0?j():wl!==-1?wl:wl=j()}function is(n){return(n.mode&1)===0?1:(Bt&2)!==0&&qn!==0?qn&-qn:Gx.transition!==null?(Tl===0&&(Tl=ji()),Tl):(n=vt,n!==0||(n=window.event,n=n===void 0?16:Wd(n.type)),n)}function nr(n,i,a,u){if(50<po)throw po=0,Fc=null,Error(t(185));pn(n,a,u),((Bt&2)===0||n!==kn)&&(n===kn&&((Bt&2)===0&&(yl|=a),Dn===4&&rs(n,qn)),yi(n,u),a===1&&Bt===0&&(i.mode&1)===0&&(fa=j()+500,Jo&&Zr()))}function yi(n,i){var a=n.callbackNode;dr(n,i);var u=Pt(n,n===kn?qn:0);if(u===0)a!==null&&li(a),n.callbackNode=null,n.callbackPriority=0;else if(i=u&-u,n.callbackPriority!==i){if(a!=null&&li(a),i===1)n.tag===0?Hx(Wp.bind(null,n)):Rh(Wp.bind(null,n)),kx(function(){(Bt&6)===0&&Zr()}),a=null;else{switch(Er(u)){case 1:a=X;break;case 4:a=Ee;break;case 16:a=Ce;break;case 536870912:a=Ue;break;default:a=Ce}a=Qp(a,Gp.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function Gp(n,i){if(wl=-1,Tl=0,(Bt&6)!==0)throw Error(t(327));var a=n.callbackNode;if(da()&&n.callbackNode!==a)return null;var u=Pt(n,n===kn?qn:0);if(u===0)return null;if((u&30)!==0||(u&n.expiredLanes)!==0||i)i=bl(n,u);else{i=u;var f=Bt;Bt|=2;var p=jp();(kn!==n||qn!==i)&&(Ur=null,fa=j()+500,Rs(n,i));do try{ug();break}catch(L){Xp(n,L)}while(!0);ec(),_l.current=p,Bt=f,Rn!==null?i=0:(kn=null,qn=0,i=Dn)}if(i!==0){if(i===2&&(f=wn(n),f!==0&&(u=f,i=Oc(n,f))),i===1)throw a=fo,Rs(n,0),rs(n,u),yi(n,j()),a;if(i===6)rs(n,u);else{if(f=n.current.alternate,(u&30)===0&&!og(f)&&(i=bl(n,u),i===2&&(p=wn(n),p!==0&&(u=p,i=Oc(n,p))),i===1))throw a=fo,Rs(n,0),rs(n,u),yi(n,j()),a;switch(n.finishedWork=f,n.finishedLanes=u,i){case 0:case 1:throw Error(t(345));case 2:Ps(n,_i,Ur);break;case 3:if(rs(n,u),(u&130023424)===u&&(i=Ic+500-j(),10<i)){if(Pt(n,0)!==0)break;if(f=n.suspendedLanes,(f&u)!==u){di(),n.pingedLanes|=n.suspendedLanes&f;break}n.timeoutHandle=Gu(Ps.bind(null,n,_i,Ur),i);break}Ps(n,_i,Ur);break;case 4:if(rs(n,u),(u&4194240)===u)break;for(i=n.eventTimes,f=-1;0<u;){var M=31-st(u);p=1<<M,M=i[M],M>f&&(f=M),u&=~p}if(u=f,u=j()-u,u=(120>u?120:480>u?480:1080>u?1080:1920>u?1920:3e3>u?3e3:4320>u?4320:1960*ag(u/1960))-u,10<u){n.timeoutHandle=Gu(Ps.bind(null,n,_i,Ur),u);break}Ps(n,_i,Ur);break;case 5:Ps(n,_i,Ur);break;default:throw Error(t(329))}}}return yi(n,j()),n.callbackNode===a?Gp.bind(null,n):null}function Oc(n,i){var a=ho;return n.current.memoizedState.isDehydrated&&(Rs(n,i).flags|=256),n=bl(n,i),n!==2&&(i=_i,_i=a,i!==null&&kc(i)),n}function kc(n){_i===null?_i=n:_i.push.apply(_i,n)}function og(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var u=0;u<a.length;u++){var f=a[u],p=f.getSnapshot;f=f.value;try{if(!Zi(p(),f))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function rs(n,i){for(i&=~Uc,i&=~yl,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-st(i),u=1<<a;n[a]=-1,i&=~u}}function Wp(n){if((Bt&6)!==0)throw Error(t(327));da();var i=Pt(n,0);if((i&1)===0)return yi(n,j()),null;var a=bl(n,i);if(n.tag!==0&&a===2){var u=wn(n);u!==0&&(i=u,a=Oc(n,u))}if(a===1)throw a=fo,Rs(n,0),rs(n,i),yi(n,j()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,Ps(n,_i,Ur),yi(n,j()),null}function Bc(n,i){var a=Bt;Bt|=1;try{return n(i)}finally{Bt=a,Bt===0&&(fa=j()+500,Jo&&Zr())}}function Cs(n){ns!==null&&ns.tag===0&&(Bt&6)===0&&da();var i=Bt;Bt|=1;var a=ki.transition,u=vt;try{if(ki.transition=null,vt=1,n)return n()}finally{vt=u,ki.transition=a,Bt=i,(Bt&6)===0&&Zr()}}function zc(){Ai=ca.current,on(ca)}function Rs(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,Ox(a)),Rn!==null)for(a=Rn.return;a!==null;){var u=a;switch($u(u),u.tag){case 1:u=u.type.childContextTypes,u!=null&&Zo();break;case 3:oa(),on(xi),on(ei),lc();break;case 5:ac(u);break;case 4:oa();break;case 13:on(cn);break;case 19:on(cn);break;case 10:tc(u.type._context);break;case 22:case 23:zc()}a=a.return}if(kn=n,Rn=n=ss(n.current,null),qn=Ai=i,Dn=0,fo=null,Uc=yl=As=0,_i=ho=null,ws!==null){for(i=0;i<ws.length;i++)if(a=ws[i],u=a.interleaved,u!==null){a.interleaved=null;var f=u.next,p=a.pending;if(p!==null){var M=p.next;p.next=f,u.next=M}a.pending=u}ws=null}return n}function Xp(n,i){do{var a=Rn;try{if(ec(),ul.current=hl,cl){for(var u=fn.memoizedState;u!==null;){var f=u.queue;f!==null&&(f.pending=null),u=u.next}cl=!1}if(bs=0,On=Ln=fn=null,so=!1,ao=0,Dc.current=null,a===null||a.return===null){Dn=1,fo=i,Rn=null;break}e:{var p=n,M=a.return,L=a,B=i;if(i=qn,L.flags|=32768,B!==null&&typeof B=="object"&&typeof B.then=="function"){var re=B,ye=L,Me=ye.tag;if((ye.mode&1)===0&&(Me===0||Me===11||Me===15)){var ve=ye.alternate;ve?(ye.updateQueue=ve.updateQueue,ye.memoizedState=ve.memoizedState,ye.lanes=ve.lanes):(ye.updateQueue=null,ye.memoizedState=null)}var Be=xp(M);if(Be!==null){Be.flags&=-257,gp(Be,M,L,p,i),Be.mode&1&&mp(p,re,i),i=Be,B=re;var Ye=i.updateQueue;if(Ye===null){var Ze=new Set;Ze.add(B),i.updateQueue=Ze}else Ye.add(B);break e}else{if((i&1)===0){mp(p,re,i),Vc();break e}B=Error(t(426))}}else if(un&&L.mode&1){var Tn=xp(M);if(Tn!==null){(Tn.flags&65536)===0&&(Tn.flags|=256),gp(Tn,M,L,p,i),Qu(la(B,L));break e}}p=B=la(B,L),Dn!==4&&(Dn=2),ho===null?ho=[p]:ho.push(p),p=M;do{switch(p.tag){case 3:p.flags|=65536,i&=-i,p.lanes|=i;var $=hp(p,B,i);zh(p,$);break e;case 1:L=B;var G=p.type,Z=p.stateNode;if((p.flags&128)===0&&(typeof G.getDerivedStateFromError=="function"||Z!==null&&typeof Z.componentDidCatch=="function"&&(ts===null||!ts.has(Z)))){p.flags|=65536,i&=-i,p.lanes|=i;var we=pp(p,L,i);zh(p,we);break e}}p=p.return}while(p!==null)}qp(a)}catch(tt){i=tt,Rn===a&&a!==null&&(Rn=a=a.return);continue}break}while(!0)}function jp(){var n=_l.current;return _l.current=hl,n===null?hl:n}function Vc(){(Dn===0||Dn===3||Dn===2)&&(Dn=4),kn===null||(As&268435455)===0&&(yl&268435455)===0||rs(kn,qn)}function bl(n,i){var a=Bt;Bt|=2;var u=jp();(kn!==n||qn!==i)&&(Ur=null,Rs(n,i));do try{lg();break}catch(f){Xp(n,f)}while(!0);if(ec(),Bt=a,_l.current=u,Rn!==null)throw Error(t(261));return kn=null,qn=0,Dn}function lg(){for(;Rn!==null;)Yp(Rn)}function ug(){for(;Rn!==null&&!T();)Yp(Rn)}function Yp(n){var i=Zp(n.alternate,n,Ai);n.memoizedProps=n.pendingProps,i===null?qp(n):Rn=i,Dc.current=null}function qp(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=tg(a,i,Ai),a!==null){Rn=a;return}}else{if(a=ng(a,i),a!==null){a.flags&=32767,Rn=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{Dn=6,Rn=null;return}}if(i=i.sibling,i!==null){Rn=i;return}Rn=i=n}while(i!==null);Dn===0&&(Dn=5)}function Ps(n,i,a){var u=vt,f=ki.transition;try{ki.transition=null,vt=1,cg(n,i,a,u)}finally{ki.transition=f,vt=u}return null}function cg(n,i,a,u){do da();while(ns!==null);if((Bt&6)!==0)throw Error(t(327));a=n.finishedWork;var f=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var p=a.lanes|a.childLanes;if(Nn(n,p),n===kn&&(Rn=kn=null,qn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||Ml||(Ml=!0,Qp(Ce,function(){return da(),null})),p=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||p){p=ki.transition,ki.transition=null;var M=vt;vt=1;var L=Bt;Bt|=4,Dc.current=null,rg(n,a),kp(a,n),Px(Vu),rn=!!zu,Vu=zu=null,n.current=a,sg(a),W(),Bt=L,vt=M,ki.transition=p}else n.current=a;if(Ml&&(Ml=!1,ns=n,El=f),p=n.pendingLanes,p===0&&(ts=null),He(a.stateNode),yi(n,j()),i!==null)for(u=n.onRecoverableError,a=0;a<i.length;a++)f=i[a],u(f.value,{componentStack:f.stack,digest:f.digest});if(Sl)throw Sl=!1,n=Nc,Nc=null,n;return(El&1)!==0&&n.tag!==0&&da(),p=n.pendingLanes,(p&1)!==0?n===Fc?po++:(po=0,Fc=n):po=0,Zr(),null}function da(){if(ns!==null){var n=Er(El),i=ki.transition,a=vt;try{if(ki.transition=null,vt=16>n?16:n,ns===null)var u=!1;else{if(n=ns,ns=null,El=0,(Bt&6)!==0)throw Error(t(331));var f=Bt;for(Bt|=4,Xe=n.current;Xe!==null;){var p=Xe,M=p.child;if((Xe.flags&16)!==0){var L=p.deletions;if(L!==null){for(var B=0;B<L.length;B++){var re=L[B];for(Xe=re;Xe!==null;){var ye=Xe;switch(ye.tag){case 0:case 11:case 15:co(8,ye,p)}var Me=ye.child;if(Me!==null)Me.return=ye,Xe=Me;else for(;Xe!==null;){ye=Xe;var ve=ye.sibling,Be=ye.return;if(Up(ye),ye===re){Xe=null;break}if(ve!==null){ve.return=Be,Xe=ve;break}Xe=Be}}}var Ye=p.alternate;if(Ye!==null){var Ze=Ye.child;if(Ze!==null){Ye.child=null;do{var Tn=Ze.sibling;Ze.sibling=null,Ze=Tn}while(Ze!==null)}}Xe=p}}if((p.subtreeFlags&2064)!==0&&M!==null)M.return=p,Xe=M;else e:for(;Xe!==null;){if(p=Xe,(p.flags&2048)!==0)switch(p.tag){case 0:case 11:case 15:co(9,p,p.return)}var $=p.sibling;if($!==null){$.return=p.return,Xe=$;break e}Xe=p.return}}var G=n.current;for(Xe=G;Xe!==null;){M=Xe;var Z=M.child;if((M.subtreeFlags&2064)!==0&&Z!==null)Z.return=M,Xe=Z;else e:for(M=G;Xe!==null;){if(L=Xe,(L.flags&2048)!==0)try{switch(L.tag){case 0:case 11:case 15:vl(9,L)}}catch(tt){vn(L,L.return,tt)}if(L===M){Xe=null;break e}var we=L.sibling;if(we!==null){we.return=L.return,Xe=we;break e}Xe=L.return}}if(Bt=f,Zr(),ke&&typeof ke.onPostCommitFiberRoot=="function")try{ke.onPostCommitFiberRoot(We,n)}catch{}u=!0}return u}finally{vt=a,ki.transition=i}}return!1}function $p(n,i,a){i=la(a,i),i=hp(n,i,1),n=Jr(n,i,1),i=di(),n!==null&&(pn(n,1,i),yi(n,i))}function vn(n,i,a){if(n.tag===3)$p(n,n,a);else for(;i!==null;){if(i.tag===3){$p(i,n,a);break}else if(i.tag===1){var u=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof u.componentDidCatch=="function"&&(ts===null||!ts.has(u))){n=la(a,n),n=pp(i,n,1),i=Jr(i,n,1),n=di(),i!==null&&(pn(i,1,n),yi(i,n));break}}i=i.return}}function fg(n,i,a){var u=n.pingCache;u!==null&&u.delete(i),i=di(),n.pingedLanes|=n.suspendedLanes&a,kn===n&&(qn&a)===a&&(Dn===4||Dn===3&&(qn&130023424)===qn&&500>j()-Ic?Rs(n,0):Uc|=a),yi(n,i)}function Kp(n,i){i===0&&((n.mode&1)===0?i=1:(i=je,je<<=1,(je&130023424)===0&&(je=4194304)));var a=di();n=Pr(n,i),n!==null&&(pn(n,i,a),yi(n,a))}function dg(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),Kp(n,a)}function hg(n,i){var a=0;switch(n.tag){case 13:var u=n.stateNode,f=n.memoizedState;f!==null&&(a=f.retryLane);break;case 19:u=n.stateNode;break;default:throw Error(t(314))}u!==null&&u.delete(i),Kp(n,a)}var Zp;Zp=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||xi.current)vi=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return vi=!1,eg(n,i,a);vi=(n.flags&131072)!==0}else vi=!1,un&&(i.flags&1048576)!==0&&Ph(i,tl,i.index);switch(i.lanes=0,i.tag){case 2:var u=i.type;xl(n,i),n=i.pendingProps;var f=ea(i,ei.current);aa(i,a),f=fc(null,i,u,n,f,a);var p=dc();return i.flags|=1,typeof f=="object"&&f!==null&&typeof f.render=="function"&&f.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,gi(u)?(p=!0,Qo(i)):p=!1,i.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,rc(i),f.updater=pl,i.stateNode=f,f._reactInternals=i,vc(i,u,n,a),i=Mc(null,i,u,!0,p,a)):(i.tag=0,un&&p&&qu(i),fi(null,i,f,a),i=i.child),i;case 16:u=i.elementType;e:{switch(xl(n,i),n=i.pendingProps,f=u._init,u=f(u._payload),i.type=u,f=i.tag=mg(u),n=Ji(u,n),f){case 0:i=Sc(null,i,u,n,a);break e;case 1:i=Ep(null,i,u,n,a);break e;case 11:i=vp(null,i,u,n,a);break e;case 14:i=_p(null,i,u,Ji(u.type,n),a);break e}throw Error(t(306,u,""))}return i;case 0:return u=i.type,f=i.pendingProps,f=i.elementType===u?f:Ji(u,f),Sc(n,i,u,f,a);case 1:return u=i.type,f=i.pendingProps,f=i.elementType===u?f:Ji(u,f),Ep(n,i,u,f,a);case 3:e:{if(wp(i),n===null)throw Error(t(387));u=i.pendingProps,p=i.memoizedState,f=p.element,Bh(n,i),ol(i,u,null,a);var M=i.memoizedState;if(u=M.element,p.isDehydrated)if(p={element:u,isDehydrated:!1,cache:M.cache,pendingSuspenseBoundaries:M.pendingSuspenseBoundaries,transitions:M.transitions},i.updateQueue.baseState=p,i.memoizedState=p,i.flags&256){f=la(Error(t(423)),i),i=Tp(n,i,u,a,f);break e}else if(u!==f){f=la(Error(t(424)),i),i=Tp(n,i,u,a,f);break e}else for(bi=qr(i.stateNode.containerInfo.firstChild),Ti=i,un=!0,Qi=null,a=Oh(i,null,u,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(ia(),u===f){i=Dr(n,i,a);break e}fi(n,i,u,a)}i=i.child}return i;case 5:return Hh(i),n===null&&Zu(i),u=i.type,f=i.pendingProps,p=n!==null?n.memoizedProps:null,M=f.children,Hu(u,f)?M=null:p!==null&&Hu(u,p)&&(i.flags|=32),Mp(n,i),fi(n,i,M,a),i.child;case 6:return n===null&&Zu(i),null;case 13:return bp(n,i,a);case 4:return sc(i,i.stateNode.containerInfo),u=i.pendingProps,n===null?i.child=ra(i,null,u,a):fi(n,i,u,a),i.child;case 11:return u=i.type,f=i.pendingProps,f=i.elementType===u?f:Ji(u,f),vp(n,i,u,f,a);case 7:return fi(n,i,i.pendingProps,a),i.child;case 8:return fi(n,i,i.pendingProps.children,a),i.child;case 12:return fi(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(u=i.type._context,f=i.pendingProps,p=i.memoizedProps,M=f.value,sn(rl,u._currentValue),u._currentValue=M,p!==null)if(Zi(p.value,M)){if(p.children===f.children&&!xi.current){i=Dr(n,i,a);break e}}else for(p=i.child,p!==null&&(p.return=i);p!==null;){var L=p.dependencies;if(L!==null){M=p.child;for(var B=L.firstContext;B!==null;){if(B.context===u){if(p.tag===1){B=Lr(-1,a&-a),B.tag=2;var re=p.updateQueue;if(re!==null){re=re.shared;var ye=re.pending;ye===null?B.next=B:(B.next=ye.next,ye.next=B),re.pending=B}}p.lanes|=a,B=p.alternate,B!==null&&(B.lanes|=a),nc(p.return,a,i),L.lanes|=a;break}B=B.next}}else if(p.tag===10)M=p.type===i.type?null:p.child;else if(p.tag===18){if(M=p.return,M===null)throw Error(t(341));M.lanes|=a,L=M.alternate,L!==null&&(L.lanes|=a),nc(M,a,i),M=p.sibling}else M=p.child;if(M!==null)M.return=p;else for(M=p;M!==null;){if(M===i){M=null;break}if(p=M.sibling,p!==null){p.return=M.return,M=p;break}M=M.return}p=M}fi(n,i,f.children,a),i=i.child}return i;case 9:return f=i.type,u=i.pendingProps.children,aa(i,a),f=Fi(f),u=u(f),i.flags|=1,fi(n,i,u,a),i.child;case 14:return u=i.type,f=Ji(u,i.pendingProps),f=Ji(u.type,f),_p(n,i,u,f,a);case 15:return yp(n,i,i.type,i.pendingProps,a);case 17:return u=i.type,f=i.pendingProps,f=i.elementType===u?f:Ji(u,f),xl(n,i),i.tag=1,gi(u)?(n=!0,Qo(i)):n=!1,aa(i,a),fp(i,u,f),vc(i,u,f,a),Mc(null,i,u,!0,n,a);case 19:return Cp(n,i,a);case 22:return Sp(n,i,a)}throw Error(t(156,i.tag))};function Qp(n,i){return oi(n,i)}function pg(n,i,a,u){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=u,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Bi(n,i,a,u){return new pg(n,i,a,u)}function Hc(n){return n=n.prototype,!(!n||!n.isReactComponent)}function mg(n){if(typeof n=="function")return Hc(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Y)return 11;if(n===de)return 14}return 2}function ss(n,i){var a=n.alternate;return a===null?(a=Bi(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function Al(n,i,a,u,f,p){var M=2;if(u=n,typeof n=="function")Hc(n)&&(M=1);else if(typeof n=="string")M=5;else e:switch(n){case O:return Ls(a.children,f,p,i);case q:M=8,f|=8;break;case C:return n=Bi(12,a,i,f|2),n.elementType=C,n.lanes=p,n;case J:return n=Bi(13,a,i,f),n.elementType=J,n.lanes=p,n;case ce:return n=Bi(19,a,i,f),n.elementType=ce,n.lanes=p,n;case me:return Cl(a,f,p,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case A:M=10;break e;case z:M=9;break e;case Y:M=11;break e;case de:M=14;break e;case he:M=16,u=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=Bi(M,a,i,f),i.elementType=n,i.type=u,i.lanes=p,i}function Ls(n,i,a,u){return n=Bi(7,n,u,i),n.lanes=a,n}function Cl(n,i,a,u){return n=Bi(22,n,u,i),n.elementType=me,n.lanes=a,n.stateNode={isHidden:!1},n}function Gc(n,i,a){return n=Bi(6,n,null,i),n.lanes=a,n}function Wc(n,i,a){return i=Bi(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function xg(n,i,a,u,f){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=qt(0),this.expirationTimes=qt(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=qt(0),this.identifierPrefix=u,this.onRecoverableError=f,this.mutableSourceEagerHydrationData=null}function Xc(n,i,a,u,f,p,M,L,B){return n=new xg(n,i,a,L,B),i===1?(i=1,p===!0&&(i|=8)):i=0,p=Bi(3,null,null,i),n.current=p,p.stateNode=n,p.memoizedState={element:u,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},rc(p),n}function gg(n,i,a){var u=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:P,key:u==null?null:""+u,children:n,containerInfo:i,implementation:a}}function Jp(n){if(!n)return Kr;n=n._reactInternals;e:{if(Et(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(gi(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(gi(a))return Ah(n,a,i)}return i}function em(n,i,a,u,f,p,M,L,B){return n=Xc(a,u,!0,n,f,p,M,L,B),n.context=Jp(null),a=n.current,u=di(),f=is(a),p=Lr(u,f),p.callback=i??null,Jr(a,p,f),n.current.lanes=f,pn(n,f,u),yi(n,u),n}function Rl(n,i,a,u){var f=i.current,p=di(),M=is(f);return a=Jp(a),i.context===null?i.context=a:i.pendingContext=a,i=Lr(p,M),i.payload={element:n},u=u===void 0?null:u,u!==null&&(i.callback=u),n=Jr(f,i,M),n!==null&&(nr(n,f,M,p),al(n,f,M)),M}function Pl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function tm(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function jc(n,i){tm(n,i),(n=n.alternate)&&tm(n,i)}function vg(){return null}var nm=typeof reportError=="function"?reportError:function(n){console.error(n)};function Yc(n){this._internalRoot=n}Ll.prototype.render=Yc.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));Rl(n,i,null,null)},Ll.prototype.unmount=Yc.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;Cs(function(){Rl(null,n,null,null)}),i[br]=null}};function Ll(n){this._internalRoot=n}Ll.prototype.unstable_scheduleHydration=function(n){if(n){var i=nn();n={blockedOn:null,target:n,priority:i};for(var a=0;a<Qn.length&&i!==0&&i<Qn[a].priority;a++);Qn.splice(a,0,n),a===0&&at(n)}};function qc(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Dl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function im(){}function _g(n,i,a,u,f){if(f){if(typeof u=="function"){var p=u;u=function(){var re=Pl(M);p.call(re)}}var M=em(i,u,n,0,null,!1,!1,"",im);return n._reactRootContainer=M,n[br]=M.current,Za(n.nodeType===8?n.parentNode:n),Cs(),M}for(;f=n.lastChild;)n.removeChild(f);if(typeof u=="function"){var L=u;u=function(){var re=Pl(B);L.call(re)}}var B=Xc(n,0,!1,null,null,!1,!1,"",im);return n._reactRootContainer=B,n[br]=B.current,Za(n.nodeType===8?n.parentNode:n),Cs(function(){Rl(i,B,a,u)}),B}function Ul(n,i,a,u,f){var p=a._reactRootContainer;if(p){var M=p;if(typeof f=="function"){var L=f;f=function(){var B=Pl(M);L.call(B)}}Rl(i,M,n,f)}else M=_g(a,i,n,f,u);return Pl(M)}Ke=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=Ht(i.pendingLanes);a!==0&&(mn(i,a|1),yi(i,j()),(Bt&6)===0&&(fa=j()+500,Zr()))}break;case 13:Cs(function(){var u=Pr(n,1);if(u!==null){var f=di();nr(u,n,1,f)}}),jc(n,1)}},it=function(n){if(n.tag===13){var i=Pr(n,134217728);if(i!==null){var a=di();nr(i,n,134217728,a)}jc(n,134217728)}},tn=function(n){if(n.tag===13){var i=is(n),a=Pr(n,i);if(a!==null){var u=di();nr(a,n,i,u)}jc(n,i)}},nn=function(){return vt},Kn=function(n,i){var a=vt;try{return vt=n,i()}finally{vt=a}},Re=function(n,i,a){switch(i){case"input":if(St(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var u=a[i];if(u!==n&&u.form===n.form){var f=Ko(u);if(!f)throw Error(t(90));ln(u),St(u,f)}}}break;case"textarea":E(n,a);break;case"select":i=a.value,i!=null&&Oe(n,!!a.multiple,i,!1)}},Qe=Bc,pt=Cs;var yg={usingClientEntryPoint:!1,Events:[eo,Qs,Ko,fe,be,Bc]},mo={findFiberByHostInstance:ys,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Sg={bundleType:mo.bundleType,version:mo.version,rendererPackageName:mo.rendererPackageName,rendererConfig:mo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:U.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=zt(n),n===null?null:n.stateNode},findFiberByHostInstance:mo.findFiberByHostInstance||vg,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Il=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Il.isDisabled&&Il.supportsFiber)try{We=Il.inject(Sg),ke=Il}catch{}}return Si.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=yg,Si.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!qc(i))throw Error(t(200));return gg(n,i,null,a)},Si.createRoot=function(n,i){if(!qc(n))throw Error(t(299));var a=!1,u="",f=nm;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(u=i.identifierPrefix),i.onRecoverableError!==void 0&&(f=i.onRecoverableError)),i=Xc(n,1,!1,null,null,a,!1,u,f),n[br]=i.current,Za(n.nodeType===8?n.parentNode:n),new Yc(i)},Si.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=zt(i),n=n===null?null:n.stateNode,n},Si.flushSync=function(n){return Cs(n)},Si.hydrate=function(n,i,a){if(!Dl(i))throw Error(t(200));return Ul(null,n,i,!0,a)},Si.hydrateRoot=function(n,i,a){if(!qc(n))throw Error(t(405));var u=a!=null&&a.hydratedSources||null,f=!1,p="",M=nm;if(a!=null&&(a.unstable_strictMode===!0&&(f=!0),a.identifierPrefix!==void 0&&(p=a.identifierPrefix),a.onRecoverableError!==void 0&&(M=a.onRecoverableError)),i=em(i,null,n,1,a??null,f,!1,p,M),n[br]=i.current,Za(n),u)for(n=0;n<u.length;n++)a=u[n],f=a._getVersion,f=f(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,f]:i.mutableSourceEagerHydrationData.push(a,f);return new Ll(i)},Si.render=function(n,i,a){if(!Dl(i))throw Error(t(200));return Ul(null,n,i,!1,a)},Si.unmountComponentAtNode=function(n){if(!Dl(n))throw Error(t(40));return n._reactRootContainer?(Cs(function(){Ul(null,null,n,!1,function(){n._reactRootContainer=null,n[br]=null})}),!0):!1},Si.unstable_batchedUpdates=Bc,Si.unstable_renderSubtreeIntoContainer=function(n,i,a,u){if(!Dl(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return Ul(n,i,a,!1,u)},Si.version="18.3.1-next-f1338f8080-20240426",Si}var fm;function Pg(){if(fm)return Zc.exports;fm=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Zc.exports=Rg(),Zc.exports}var dm;function Lg(){if(dm)return Nl;dm=1;var s=Pg();return Nl.createRoot=s.createRoot,Nl.hydrateRoot=s.hydrateRoot,Nl}var Dg=Lg();const Ug=Eg(Dg);var nt=Ad();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Cd="181",Ig=0,hm=1,Ng=2,x0=1,Fg=2,zr=3,vs=0,Ei=1,Vr=2,_r=0,Ua=1,hs=2,pm=3,mm=4,Og=5,zs=100,kg=101,Bg=102,zg=103,Vg=104,Hg=200,Gg=201,Wg=202,Xg=203,Ff=204,Of=205,jg=206,Yg=207,qg=208,$g=209,Kg=210,Zg=211,Qg=212,Jg=213,ev=214,kf=0,Bf=1,zf=2,Na=3,Vf=4,Hf=5,Gf=6,Wf=7,g0=0,tv=1,nv=2,xs=0,iv=1,rv=2,sv=3,av=4,ov=5,lv=6,uv=7,v0=300,Fa=301,Oa=302,Xf=303,jf=304,_u=306,Yf=1e3,Hr=1001,qf=1002,Li=1003,cv=1004,Fl=1005,Gi=1006,ef=1007,Hs=1008,Sr=1009,_0=1010,y0=1011,Co=1012,Rd=1013,Ws=1014,Gr=1015,yr=1016,Pd=1017,Ld=1018,Ro=1020,S0=35902,M0=35899,E0=1021,w0=1022,cr=1023,Po=1026,Lo=1027,T0=1028,Dd=1029,Ud=1030,Id=1031,Nd=1033,lu=33776,uu=33777,cu=33778,fu=33779,$f=35840,Kf=35841,Zf=35842,Qf=35843,Jf=36196,ed=37492,td=37496,nd=37808,id=37809,rd=37810,sd=37811,ad=37812,od=37813,ld=37814,ud=37815,cd=37816,fd=37817,dd=37818,hd=37819,pd=37820,md=37821,xd=36492,gd=36494,vd=36495,_d=36283,yd=36284,Sd=36285,Md=36286,fv=3200,dv=3201,b0=0,hv=1,ps="",Pi="srgb",ka="srgb-linear",pu="linear",Kt="srgb",ha=7680,xm=519,pv=512,mv=513,xv=514,A0=515,gv=516,vv=517,_v=518,yv=519,Ed=35044,tf=35048,gm="300 es",vr=2e3,mu=2001;function C0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Do(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Sv(){const s=Do("canvas");return s.style.display="block",s}const vm={};function xu(...s){const e="THREE."+s.shift();console.log(e,...s)}function Tt(...s){const e="THREE."+s.shift();console.warn(e,...s)}function yn(...s){const e="THREE."+s.shift();console.error(e,...s)}function Uo(...s){const e=s.join(" ");e in vm||(vm[e]=!0,Tt(...s))}function Mv(s,e,t){return new Promise(function(r,o){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}class Va{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){const r=this._listeners;if(r===void 0)return;const o=r[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const r=t[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let l=0,c=o.length;l<c;l++)o[l].call(this,e);e.target=null}}}const ri=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let _m=1234567;const bo=Math.PI/180,Io=180/Math.PI;function Wr(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(ri[s&255]+ri[s>>8&255]+ri[s>>16&255]+ri[s>>24&255]+"-"+ri[e&255]+ri[e>>8&255]+"-"+ri[e>>16&15|64]+ri[e>>24&255]+"-"+ri[t&63|128]+ri[t>>8&255]+"-"+ri[t>>16&255]+ri[t>>24&255]+ri[r&255]+ri[r>>8&255]+ri[r>>16&255]+ri[r>>24&255]).toLowerCase()}function Ft(s,e,t){return Math.max(e,Math.min(t,s))}function Fd(s,e){return(s%e+e)%e}function Ev(s,e,t,r,o){return r+(s-e)*(o-r)/(t-e)}function wv(s,e,t){return s!==e?(t-s)/(e-s):0}function Ao(s,e,t){return(1-t)*s+t*e}function Tv(s,e,t,r){return Ao(s,e,1-Math.exp(-t*r))}function bv(s,e=1){return e-Math.abs(Fd(s,e*2)-e)}function Av(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Cv(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Rv(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Pv(s,e){return s+Math.random()*(e-s)}function Lv(s){return s*(.5-Math.random())}function Dv(s){s!==void 0&&(_m=s);let e=_m+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Uv(s){return s*bo}function Iv(s){return s*Io}function Nv(s){return(s&s-1)===0&&s!==0}function Fv(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Ov(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function kv(s,e,t,r,o){const l=Math.cos,c=Math.sin,d=l(t/2),h=c(t/2),m=l((e+r)/2),x=c((e+r)/2),g=l((e-r)/2),_=c((e-r)/2),S=l((r-e)/2),w=c((r-e)/2);switch(o){case"XYX":s.set(d*x,h*g,h*_,d*m);break;case"YZY":s.set(h*_,d*x,h*g,d*m);break;case"ZXZ":s.set(h*g,h*_,d*x,d*m);break;case"XZX":s.set(d*x,h*w,h*S,d*m);break;case"YXY":s.set(h*S,d*x,h*w,d*m);break;case"ZYZ":s.set(h*w,h*S,d*x,d*m);break;default:Tt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function ur(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function $t(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const pa={DEG2RAD:bo,RAD2DEG:Io,generateUUID:Wr,clamp:Ft,euclideanModulo:Fd,mapLinear:Ev,inverseLerp:wv,lerp:Ao,damp:Tv,pingpong:bv,smoothstep:Av,smootherstep:Cv,randInt:Rv,randFloat:Pv,randFloatSpread:Lv,seededRandom:Dv,degToRad:Uv,radToDeg:Iv,isPowerOfTwo:Nv,ceilPowerOfTwo:Fv,floorPowerOfTwo:Ov,setQuaternionFromProperEuler:kv,normalize:$t,denormalize:ur};class ht{constructor(e=0,t=0){ht.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ft(this.x,e.x,t.x),this.y=Ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ft(this.x,e,t),this.y=Ft(this.y,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ft(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Ft(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),l=this.x-e.x,c=this.y-e.y;return this.x=l*r-c*o+e.x,this.y=l*o+c*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class No{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,l,c,d){let h=r[o+0],m=r[o+1],x=r[o+2],g=r[o+3],_=l[c+0],S=l[c+1],w=l[c+2],b=l[c+3];if(d<=0){e[t+0]=h,e[t+1]=m,e[t+2]=x,e[t+3]=g;return}if(d>=1){e[t+0]=_,e[t+1]=S,e[t+2]=w,e[t+3]=b;return}if(g!==b||h!==_||m!==S||x!==w){let y=h*_+m*S+x*w+g*b;y<0&&(_=-_,S=-S,w=-w,b=-b,y=-y);let v=1-d;if(y<.9995){const I=Math.acos(y),D=Math.sin(I);v=Math.sin(v*I)/D,d=Math.sin(d*I)/D,h=h*v+_*d,m=m*v+S*d,x=x*v+w*d,g=g*v+b*d}else{h=h*v+_*d,m=m*v+S*d,x=x*v+w*d,g=g*v+b*d;const I=1/Math.sqrt(h*h+m*m+x*x+g*g);h*=I,m*=I,x*=I,g*=I}}e[t]=h,e[t+1]=m,e[t+2]=x,e[t+3]=g}static multiplyQuaternionsFlat(e,t,r,o,l,c){const d=r[o],h=r[o+1],m=r[o+2],x=r[o+3],g=l[c],_=l[c+1],S=l[c+2],w=l[c+3];return e[t]=d*w+x*g+h*S-m*_,e[t+1]=h*w+x*_+m*g-d*S,e[t+2]=m*w+x*S+d*_-h*g,e[t+3]=x*w-d*g-h*_-m*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,l=e._z,c=e._order,d=Math.cos,h=Math.sin,m=d(r/2),x=d(o/2),g=d(l/2),_=h(r/2),S=h(o/2),w=h(l/2);switch(c){case"XYZ":this._x=_*x*g+m*S*w,this._y=m*S*g-_*x*w,this._z=m*x*w+_*S*g,this._w=m*x*g-_*S*w;break;case"YXZ":this._x=_*x*g+m*S*w,this._y=m*S*g-_*x*w,this._z=m*x*w-_*S*g,this._w=m*x*g+_*S*w;break;case"ZXY":this._x=_*x*g-m*S*w,this._y=m*S*g+_*x*w,this._z=m*x*w+_*S*g,this._w=m*x*g-_*S*w;break;case"ZYX":this._x=_*x*g-m*S*w,this._y=m*S*g+_*x*w,this._z=m*x*w-_*S*g,this._w=m*x*g+_*S*w;break;case"YZX":this._x=_*x*g+m*S*w,this._y=m*S*g+_*x*w,this._z=m*x*w-_*S*g,this._w=m*x*g-_*S*w;break;case"XZY":this._x=_*x*g-m*S*w,this._y=m*S*g-_*x*w,this._z=m*x*w+_*S*g,this._w=m*x*g+_*S*w;break;default:Tt("Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],l=t[8],c=t[1],d=t[5],h=t[9],m=t[2],x=t[6],g=t[10],_=r+d+g;if(_>0){const S=.5/Math.sqrt(_+1);this._w=.25/S,this._x=(x-h)*S,this._y=(l-m)*S,this._z=(c-o)*S}else if(r>d&&r>g){const S=2*Math.sqrt(1+r-d-g);this._w=(x-h)/S,this._x=.25*S,this._y=(o+c)/S,this._z=(l+m)/S}else if(d>g){const S=2*Math.sqrt(1+d-r-g);this._w=(l-m)/S,this._x=(o+c)/S,this._y=.25*S,this._z=(h+x)/S}else{const S=2*Math.sqrt(1+g-r-d);this._w=(c-o)/S,this._x=(l+m)/S,this._y=(h+x)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ft(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,l=e._z,c=e._w,d=t._x,h=t._y,m=t._z,x=t._w;return this._x=r*x+c*d+o*m-l*h,this._y=o*x+c*h+l*d-r*m,this._z=l*x+c*m+r*h-o*d,this._w=c*x-r*d-o*h-l*m,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let r=e._x,o=e._y,l=e._z,c=e._w,d=this.dot(e);d<0&&(r=-r,o=-o,l=-l,c=-c,d=-d);let h=1-t;if(d<.9995){const m=Math.acos(d),x=Math.sin(m);h=Math.sin(h*m)/x,t=Math.sin(t*m)/x,this._x=this._x*h+r*t,this._y=this._y*h+o*t,this._z=this._z*h+l*t,this._w=this._w*h+c*t,this._onChangeCallback()}else this._x=this._x*h+r*t,this._y=this._y*h+o*t,this._z=this._z*h+l*t,this._w=this._w*h+c*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ie{constructor(e=0,t=0,r=0){ie.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ym.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ym.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*o,this.y=l[1]*t+l[4]*r+l[7]*o,this.z=l[2]*t+l[5]*r+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=e.elements,c=1/(l[3]*t+l[7]*r+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*o+l[12])*c,this.y=(l[1]*t+l[5]*r+l[9]*o+l[13])*c,this.z=(l[2]*t+l[6]*r+l[10]*o+l[14])*c,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,l=e.x,c=e.y,d=e.z,h=e.w,m=2*(c*o-d*r),x=2*(d*t-l*o),g=2*(l*r-c*t);return this.x=t+h*m+c*g-d*x,this.y=r+h*x+d*m-l*g,this.z=o+h*g+l*x-c*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*o,this.y=l[1]*t+l[5]*r+l[9]*o,this.z=l[2]*t+l[6]*r+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ft(this.x,e.x,t.x),this.y=Ft(this.y,e.y,t.y),this.z=Ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ft(this.x,e,t),this.y=Ft(this.y,e,t),this.z=Ft(this.z,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ft(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,l=e.z,c=t.x,d=t.y,h=t.z;return this.x=o*h-l*d,this.y=l*c-r*h,this.z=r*d-o*c,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return nf.copy(this).projectOnVector(e),this.sub(nf)}reflect(e){return this.sub(nf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Ft(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const nf=new ie,ym=new No;class Ct{constructor(e,t,r,o,l,c,d,h,m){Ct.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,c,d,h,m)}set(e,t,r,o,l,c,d,h,m){const x=this.elements;return x[0]=e,x[1]=o,x[2]=d,x[3]=t,x[4]=l,x[5]=h,x[6]=r,x[7]=c,x[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,c=r[0],d=r[3],h=r[6],m=r[1],x=r[4],g=r[7],_=r[2],S=r[5],w=r[8],b=o[0],y=o[3],v=o[6],I=o[1],D=o[4],U=o[7],V=o[2],P=o[5],O=o[8];return l[0]=c*b+d*I+h*V,l[3]=c*y+d*D+h*P,l[6]=c*v+d*U+h*O,l[1]=m*b+x*I+g*V,l[4]=m*y+x*D+g*P,l[7]=m*v+x*U+g*O,l[2]=_*b+S*I+w*V,l[5]=_*y+S*D+w*P,l[8]=_*v+S*U+w*O,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],c=e[4],d=e[5],h=e[6],m=e[7],x=e[8];return t*c*x-t*d*m-r*l*x+r*d*h+o*l*m-o*c*h}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],c=e[4],d=e[5],h=e[6],m=e[7],x=e[8],g=x*c-d*m,_=d*h-x*l,S=m*l-c*h,w=t*g+r*_+o*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/w;return e[0]=g*b,e[1]=(o*m-x*r)*b,e[2]=(d*r-o*c)*b,e[3]=_*b,e[4]=(x*t-o*h)*b,e[5]=(o*l-d*t)*b,e[6]=S*b,e[7]=(r*h-m*t)*b,e[8]=(c*t-r*l)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,l,c,d){const h=Math.cos(l),m=Math.sin(l);return this.set(r*h,r*m,-r*(h*c+m*d)+c+e,-o*m,o*h,-o*(-m*c+h*d)+d+t,0,0,1),this}scale(e,t){return this.premultiply(rf.makeScale(e,t)),this}rotate(e){return this.premultiply(rf.makeRotation(-e)),this}translate(e,t){return this.premultiply(rf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const rf=new Ct,Sm=new Ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mm=new Ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bv(){const s={enabled:!0,workingColorSpace:ka,spaces:{},convert:function(o,l,c){return this.enabled===!1||l===c||!l||!c||(this.spaces[l].transfer===Kt&&(o.r=Xr(o.r),o.g=Xr(o.g),o.b=Xr(o.b)),this.spaces[l].primaries!==this.spaces[c].primaries&&(o.applyMatrix3(this.spaces[l].toXYZ),o.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===Kt&&(o.r=Ia(o.r),o.g=Ia(o.g),o.b=Ia(o.b))),o},workingToColorSpace:function(o,l){return this.convert(o,this.workingColorSpace,l)},colorSpaceToWorking:function(o,l){return this.convert(o,l,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===ps?pu:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,l=this.workingColorSpace){return o.fromArray(this.spaces[l].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,l,c){return o.copy(this.spaces[l].toXYZ).multiply(this.spaces[c].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(o,l){return Uo("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(o,l)},toWorkingColorSpace:function(o,l){return Uo("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(o,l)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[ka]:{primaries:e,whitePoint:r,transfer:pu,toXYZ:Sm,fromXYZ:Mm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pi},outputColorSpaceConfig:{drawingBufferColorSpace:Pi}},[Pi]:{primaries:e,whitePoint:r,transfer:Kt,toXYZ:Sm,fromXYZ:Mm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pi}}}),s}const Wt=Bv();function Xr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ia(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ma;class zv{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{ma===void 0&&(ma=Do("canvas")),ma.width=e.width,ma.height=e.height;const o=ma.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),r=ma}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Do("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),l=o.data;for(let c=0;c<l.length;c++)l[c]=Xr(l[c]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(Xr(t[r]/255)*255):t[r]=Xr(t[r]);return{data:t,width:e.width,height:e.height}}else return Tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Vv=0;class Od{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vv++}),this.uuid=Wr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let c=0,d=o.length;c<d;c++)o[c].isDataTexture?l.push(sf(o[c].image)):l.push(sf(o[c]))}else l=sf(o);r.url=l}return t||(e.images[this.uuid]=r),r}}function sf(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?zv.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Tt("Texture: Unable to serialize Texture."),{})}let Hv=0;const af=new ie;class $n extends Va{constructor(e=$n.DEFAULT_IMAGE,t=$n.DEFAULT_MAPPING,r=Hr,o=Hr,l=Gi,c=Hs,d=cr,h=Sr,m=$n.DEFAULT_ANISOTROPY,x=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hv++}),this.uuid=Wr(),this.name="",this.source=new Od(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=l,this.minFilter=c,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=h,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=x,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(af).x}get height(){return this.source.getSize(af).y}get depth(){return this.source.getSize(af).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const r=e[t];if(r===void 0){Tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){Tt(`Texture.setValues(): property '${t}' does not exist.`);continue}o&&r&&o.isVector2&&r.isVector2||o&&r&&o.isVector3&&r.isVector3||o&&r&&o.isMatrix3&&r.isMatrix3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==v0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yf:e.x=e.x-Math.floor(e.x);break;case Hr:e.x=e.x<0?0:1;break;case qf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yf:e.y=e.y-Math.floor(e.y);break;case Hr:e.y=e.y<0?0:1;break;case qf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=v0;$n.DEFAULT_ANISOTROPY=1;class Sn{constructor(e=0,t=0,r=0,o=1){Sn.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=this.w,c=e.elements;return this.x=c[0]*t+c[4]*r+c[8]*o+c[12]*l,this.y=c[1]*t+c[5]*r+c[9]*o+c[13]*l,this.z=c[2]*t+c[6]*r+c[10]*o+c[14]*l,this.w=c[3]*t+c[7]*r+c[11]*o+c[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,l;const h=e.elements,m=h[0],x=h[4],g=h[8],_=h[1],S=h[5],w=h[9],b=h[2],y=h[6],v=h[10];if(Math.abs(x-_)<.01&&Math.abs(g-b)<.01&&Math.abs(w-y)<.01){if(Math.abs(x+_)<.1&&Math.abs(g+b)<.1&&Math.abs(w+y)<.1&&Math.abs(m+S+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const D=(m+1)/2,U=(S+1)/2,V=(v+1)/2,P=(x+_)/4,O=(g+b)/4,q=(w+y)/4;return D>U&&D>V?D<.01?(r=0,o=.707106781,l=.707106781):(r=Math.sqrt(D),o=P/r,l=O/r):U>V?U<.01?(r=.707106781,o=0,l=.707106781):(o=Math.sqrt(U),r=P/o,l=q/o):V<.01?(r=.707106781,o=.707106781,l=0):(l=Math.sqrt(V),r=O/l,o=q/l),this.set(r,o,l,t),this}let I=Math.sqrt((y-w)*(y-w)+(g-b)*(g-b)+(_-x)*(_-x));return Math.abs(I)<.001&&(I=1),this.x=(y-w)/I,this.y=(g-b)/I,this.z=(_-x)/I,this.w=Math.acos((m+S+v-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ft(this.x,e.x,t.x),this.y=Ft(this.y,e.y,t.y),this.z=Ft(this.z,e.z,t.z),this.w=Ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ft(this.x,e,t),this.y=Ft(this.y,e,t),this.z=Ft(this.z,e,t),this.w=Ft(this.w,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ft(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Gv extends Va{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new Sn(0,0,e,t),this.scissorTest=!1,this.viewport=new Sn(0,0,e,t);const o={width:e,height:t,depth:r.depth},l=new $n(o);this.textures=[];const c=r.count;for(let d=0;d<c;d++)this.textures[d]=l.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(e={}){const t={minFilter:Gi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=r,this.textures[o].isData3DTexture!==!0&&(this.textures[o].isArrayTexture=this.textures[o].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new Od(o)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fr extends Gv{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class R0 extends $n{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Li,this.minFilter=Li,this.wrapR=Hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Wv extends $n{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Li,this.minFilter=Li,this.wrapR=Hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fo{constructor(e=new ie(1/0,1/0,1/0),t=new ie(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(ir.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(ir.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=ir.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let c=0,d=l.count;c<d;c++)e.isMesh===!0?e.getVertexPosition(c,ir):ir.fromBufferAttribute(l,c),ir.applyMatrix4(e.matrixWorld),this.expandByPoint(ir);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ol.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Ol.copy(r.boundingBox)),Ol.applyMatrix4(e.matrixWorld),this.union(Ol)}const o=e.children;for(let l=0,c=o.length;l<c;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ir),ir.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(go),kl.subVectors(this.max,go),xa.subVectors(e.a,go),ga.subVectors(e.b,go),va.subVectors(e.c,go),os.subVectors(ga,xa),ls.subVectors(va,ga),Ds.subVectors(xa,va);let t=[0,-os.z,os.y,0,-ls.z,ls.y,0,-Ds.z,Ds.y,os.z,0,-os.x,ls.z,0,-ls.x,Ds.z,0,-Ds.x,-os.y,os.x,0,-ls.y,ls.x,0,-Ds.y,Ds.x,0];return!of(t,xa,ga,va,kl)||(t=[1,0,0,0,1,0,0,0,1],!of(t,xa,ga,va,kl))?!1:(Bl.crossVectors(os,ls),t=[Bl.x,Bl.y,Bl.z],of(t,xa,ga,va,kl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ir).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ir).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ir[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ir[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ir[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ir[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ir[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ir[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ir[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ir[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ir),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ir=[new ie,new ie,new ie,new ie,new ie,new ie,new ie,new ie],ir=new ie,Ol=new Fo,xa=new ie,ga=new ie,va=new ie,os=new ie,ls=new ie,Ds=new ie,go=new ie,kl=new ie,Bl=new ie,Us=new ie;function of(s,e,t,r,o){for(let l=0,c=s.length-3;l<=c;l+=3){Us.fromArray(s,l);const d=o.x*Math.abs(Us.x)+o.y*Math.abs(Us.y)+o.z*Math.abs(Us.z),h=e.dot(Us),m=t.dot(Us),x=r.dot(Us);if(Math.max(-Math.max(h,m,x),Math.min(h,m,x))>d)return!1}return!0}const Xv=new Fo,vo=new ie,lf=new ie;class yu{constructor(e=new ie,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):Xv.setFromPoints(e).getCenter(r);let o=0;for(let l=0,c=e.length;l<c;l++)o=Math.max(o,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vo.subVectors(e,this.center);const t=vo.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(vo,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vo.copy(e.center).add(lf)),this.expandByPoint(vo.copy(e.center).sub(lf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Nr=new ie,uf=new ie,zl=new ie,us=new ie,cf=new ie,Vl=new ie,ff=new ie;class P0{constructor(e=new ie,t=new ie(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Nr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Nr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Nr.copy(this.origin).addScaledVector(this.direction,t),Nr.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){uf.copy(e).add(t).multiplyScalar(.5),zl.copy(t).sub(e).normalize(),us.copy(this.origin).sub(uf);const l=e.distanceTo(t)*.5,c=-this.direction.dot(zl),d=us.dot(this.direction),h=-us.dot(zl),m=us.lengthSq(),x=Math.abs(1-c*c);let g,_,S,w;if(x>0)if(g=c*h-d,_=c*d-h,w=l*x,g>=0)if(_>=-w)if(_<=w){const b=1/x;g*=b,_*=b,S=g*(g+c*_+2*d)+_*(c*g+_+2*h)+m}else _=l,g=Math.max(0,-(c*_+d)),S=-g*g+_*(_+2*h)+m;else _=-l,g=Math.max(0,-(c*_+d)),S=-g*g+_*(_+2*h)+m;else _<=-w?(g=Math.max(0,-(-c*l+d)),_=g>0?-l:Math.min(Math.max(-l,-h),l),S=-g*g+_*(_+2*h)+m):_<=w?(g=0,_=Math.min(Math.max(-l,-h),l),S=_*(_+2*h)+m):(g=Math.max(0,-(c*l+d)),_=g>0?l:Math.min(Math.max(-l,-h),l),S=-g*g+_*(_+2*h)+m);else _=c>0?-l:l,g=Math.max(0,-(c*_+d)),S=-g*g+_*(_+2*h)+m;return r&&r.copy(this.origin).addScaledVector(this.direction,g),o&&o.copy(uf).addScaledVector(zl,_),S}intersectSphere(e,t){Nr.subVectors(e.center,this.origin);const r=Nr.dot(this.direction),o=Nr.dot(Nr)-r*r,l=e.radius*e.radius;if(o>l)return null;const c=Math.sqrt(l-o),d=r-c,h=r+c;return h<0?null:d<0?this.at(h,t):this.at(d,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,l,c,d,h;const m=1/this.direction.x,x=1/this.direction.y,g=1/this.direction.z,_=this.origin;return m>=0?(r=(e.min.x-_.x)*m,o=(e.max.x-_.x)*m):(r=(e.max.x-_.x)*m,o=(e.min.x-_.x)*m),x>=0?(l=(e.min.y-_.y)*x,c=(e.max.y-_.y)*x):(l=(e.max.y-_.y)*x,c=(e.min.y-_.y)*x),r>c||l>o||((l>r||isNaN(r))&&(r=l),(c<o||isNaN(o))&&(o=c),g>=0?(d=(e.min.z-_.z)*g,h=(e.max.z-_.z)*g):(d=(e.max.z-_.z)*g,h=(e.min.z-_.z)*g),r>h||d>o)||((d>r||r!==r)&&(r=d),(h<o||o!==o)&&(o=h),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,Nr)!==null}intersectTriangle(e,t,r,o,l){cf.subVectors(t,e),Vl.subVectors(r,e),ff.crossVectors(cf,Vl);let c=this.direction.dot(ff),d;if(c>0){if(o)return null;d=1}else if(c<0)d=-1,c=-c;else return null;us.subVectors(this.origin,e);const h=d*this.direction.dot(Vl.crossVectors(us,Vl));if(h<0)return null;const m=d*this.direction.dot(cf.cross(us));if(m<0||h+m>c)return null;const x=-d*us.dot(ff);return x<0?null:this.at(x/c,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class dn{constructor(e,t,r,o,l,c,d,h,m,x,g,_,S,w,b,y){dn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,c,d,h,m,x,g,_,S,w,b,y)}set(e,t,r,o,l,c,d,h,m,x,g,_,S,w,b,y){const v=this.elements;return v[0]=e,v[4]=t,v[8]=r,v[12]=o,v[1]=l,v[5]=c,v[9]=d,v[13]=h,v[2]=m,v[6]=x,v[10]=g,v[14]=_,v[3]=S,v[7]=w,v[11]=b,v[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new dn().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,o=1/_a.setFromMatrixColumn(e,0).length(),l=1/_a.setFromMatrixColumn(e,1).length(),c=1/_a.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*c,t[9]=r[9]*c,t[10]=r[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,l=e.z,c=Math.cos(r),d=Math.sin(r),h=Math.cos(o),m=Math.sin(o),x=Math.cos(l),g=Math.sin(l);if(e.order==="XYZ"){const _=c*x,S=c*g,w=d*x,b=d*g;t[0]=h*x,t[4]=-h*g,t[8]=m,t[1]=S+w*m,t[5]=_-b*m,t[9]=-d*h,t[2]=b-_*m,t[6]=w+S*m,t[10]=c*h}else if(e.order==="YXZ"){const _=h*x,S=h*g,w=m*x,b=m*g;t[0]=_+b*d,t[4]=w*d-S,t[8]=c*m,t[1]=c*g,t[5]=c*x,t[9]=-d,t[2]=S*d-w,t[6]=b+_*d,t[10]=c*h}else if(e.order==="ZXY"){const _=h*x,S=h*g,w=m*x,b=m*g;t[0]=_-b*d,t[4]=-c*g,t[8]=w+S*d,t[1]=S+w*d,t[5]=c*x,t[9]=b-_*d,t[2]=-c*m,t[6]=d,t[10]=c*h}else if(e.order==="ZYX"){const _=c*x,S=c*g,w=d*x,b=d*g;t[0]=h*x,t[4]=w*m-S,t[8]=_*m+b,t[1]=h*g,t[5]=b*m+_,t[9]=S*m-w,t[2]=-m,t[6]=d*h,t[10]=c*h}else if(e.order==="YZX"){const _=c*h,S=c*m,w=d*h,b=d*m;t[0]=h*x,t[4]=b-_*g,t[8]=w*g+S,t[1]=g,t[5]=c*x,t[9]=-d*x,t[2]=-m*x,t[6]=S*g+w,t[10]=_-b*g}else if(e.order==="XZY"){const _=c*h,S=c*m,w=d*h,b=d*m;t[0]=h*x,t[4]=-g,t[8]=m*x,t[1]=_*g+b,t[5]=c*x,t[9]=S*g-w,t[2]=w*g-S,t[6]=d*x,t[10]=b*g+_}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jv,e,Yv)}lookAt(e,t,r){const o=this.elements;return Ci.subVectors(e,t),Ci.lengthSq()===0&&(Ci.z=1),Ci.normalize(),cs.crossVectors(r,Ci),cs.lengthSq()===0&&(Math.abs(r.z)===1?Ci.x+=1e-4:Ci.z+=1e-4,Ci.normalize(),cs.crossVectors(r,Ci)),cs.normalize(),Hl.crossVectors(Ci,cs),o[0]=cs.x,o[4]=Hl.x,o[8]=Ci.x,o[1]=cs.y,o[5]=Hl.y,o[9]=Ci.y,o[2]=cs.z,o[6]=Hl.z,o[10]=Ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,c=r[0],d=r[4],h=r[8],m=r[12],x=r[1],g=r[5],_=r[9],S=r[13],w=r[2],b=r[6],y=r[10],v=r[14],I=r[3],D=r[7],U=r[11],V=r[15],P=o[0],O=o[4],q=o[8],C=o[12],A=o[1],z=o[5],Y=o[9],J=o[13],ce=o[2],de=o[6],he=o[10],me=o[14],H=o[3],oe=o[7],ne=o[11],N=o[15];return l[0]=c*P+d*A+h*ce+m*H,l[4]=c*O+d*z+h*de+m*oe,l[8]=c*q+d*Y+h*he+m*ne,l[12]=c*C+d*J+h*me+m*N,l[1]=x*P+g*A+_*ce+S*H,l[5]=x*O+g*z+_*de+S*oe,l[9]=x*q+g*Y+_*he+S*ne,l[13]=x*C+g*J+_*me+S*N,l[2]=w*P+b*A+y*ce+v*H,l[6]=w*O+b*z+y*de+v*oe,l[10]=w*q+b*Y+y*he+v*ne,l[14]=w*C+b*J+y*me+v*N,l[3]=I*P+D*A+U*ce+V*H,l[7]=I*O+D*z+U*de+V*oe,l[11]=I*q+D*Y+U*he+V*ne,l[15]=I*C+D*J+U*me+V*N,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[12],c=e[1],d=e[5],h=e[9],m=e[13],x=e[2],g=e[6],_=e[10],S=e[14],w=e[3],b=e[7],y=e[11],v=e[15];return w*(+l*h*g-o*m*g-l*d*_+r*m*_+o*d*S-r*h*S)+b*(+t*h*S-t*m*_+l*c*_-o*c*S+o*m*x-l*h*x)+y*(+t*m*g-t*d*S-l*c*g+r*c*S+l*d*x-r*m*x)+v*(-o*d*x-t*h*g+t*d*_+o*c*g-r*c*_+r*h*x)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],c=e[4],d=e[5],h=e[6],m=e[7],x=e[8],g=e[9],_=e[10],S=e[11],w=e[12],b=e[13],y=e[14],v=e[15],I=g*y*m-b*_*m+b*h*S-d*y*S-g*h*v+d*_*v,D=w*_*m-x*y*m-w*h*S+c*y*S+x*h*v-c*_*v,U=x*b*m-w*g*m+w*d*S-c*b*S-x*d*v+c*g*v,V=w*g*h-x*b*h-w*d*_+c*b*_+x*d*y-c*g*y,P=t*I+r*D+o*U+l*V;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/P;return e[0]=I*O,e[1]=(b*_*l-g*y*l-b*o*S+r*y*S+g*o*v-r*_*v)*O,e[2]=(d*y*l-b*h*l+b*o*m-r*y*m-d*o*v+r*h*v)*O,e[3]=(g*h*l-d*_*l-g*o*m+r*_*m+d*o*S-r*h*S)*O,e[4]=D*O,e[5]=(x*y*l-w*_*l+w*o*S-t*y*S-x*o*v+t*_*v)*O,e[6]=(w*h*l-c*y*l-w*o*m+t*y*m+c*o*v-t*h*v)*O,e[7]=(c*_*l-x*h*l+x*o*m-t*_*m-c*o*S+t*h*S)*O,e[8]=U*O,e[9]=(w*g*l-x*b*l-w*r*S+t*b*S+x*r*v-t*g*v)*O,e[10]=(c*b*l-w*d*l+w*r*m-t*b*m-c*r*v+t*d*v)*O,e[11]=(x*d*l-c*g*l-x*r*m+t*g*m+c*r*S-t*d*S)*O,e[12]=V*O,e[13]=(x*b*o-w*g*o+w*r*_-t*b*_-x*r*y+t*g*y)*O,e[14]=(w*d*o-c*b*o-w*r*h+t*b*h+c*r*y-t*d*y)*O,e[15]=(c*g*o-x*d*o+x*r*h-t*g*h-c*r*_+t*d*_)*O,this}scale(e){const t=this.elements,r=e.x,o=e.y,l=e.z;return t[0]*=r,t[4]*=o,t[8]*=l,t[1]*=r,t[5]*=o,t[9]*=l,t[2]*=r,t[6]*=o,t[10]*=l,t[3]*=r,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),l=1-r,c=e.x,d=e.y,h=e.z,m=l*c,x=l*d;return this.set(m*c+r,m*d-o*h,m*h+o*d,0,m*d+o*h,x*d+r,x*h-o*c,0,m*h-o*d,x*h+o*c,l*h*h+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,l,c){return this.set(1,r,l,0,e,1,c,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,l=t._x,c=t._y,d=t._z,h=t._w,m=l+l,x=c+c,g=d+d,_=l*m,S=l*x,w=l*g,b=c*x,y=c*g,v=d*g,I=h*m,D=h*x,U=h*g,V=r.x,P=r.y,O=r.z;return o[0]=(1-(b+v))*V,o[1]=(S+U)*V,o[2]=(w-D)*V,o[3]=0,o[4]=(S-U)*P,o[5]=(1-(_+v))*P,o[6]=(y+I)*P,o[7]=0,o[8]=(w+D)*O,o[9]=(y-I)*O,o[10]=(1-(_+b))*O,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;let l=_a.set(o[0],o[1],o[2]).length();const c=_a.set(o[4],o[5],o[6]).length(),d=_a.set(o[8],o[9],o[10]).length();this.determinant()<0&&(l=-l),e.x=o[12],e.y=o[13],e.z=o[14],rr.copy(this);const m=1/l,x=1/c,g=1/d;return rr.elements[0]*=m,rr.elements[1]*=m,rr.elements[2]*=m,rr.elements[4]*=x,rr.elements[5]*=x,rr.elements[6]*=x,rr.elements[8]*=g,rr.elements[9]*=g,rr.elements[10]*=g,t.setFromRotationMatrix(rr),r.x=l,r.y=c,r.z=d,this}makePerspective(e,t,r,o,l,c,d=vr,h=!1){const m=this.elements,x=2*l/(t-e),g=2*l/(r-o),_=(t+e)/(t-e),S=(r+o)/(r-o);let w,b;if(h)w=l/(c-l),b=c*l/(c-l);else if(d===vr)w=-(c+l)/(c-l),b=-2*c*l/(c-l);else if(d===mu)w=-c/(c-l),b=-c*l/(c-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=x,m[4]=0,m[8]=_,m[12]=0,m[1]=0,m[5]=g,m[9]=S,m[13]=0,m[2]=0,m[6]=0,m[10]=w,m[14]=b,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,t,r,o,l,c,d=vr,h=!1){const m=this.elements,x=2/(t-e),g=2/(r-o),_=-(t+e)/(t-e),S=-(r+o)/(r-o);let w,b;if(h)w=1/(c-l),b=c/(c-l);else if(d===vr)w=-2/(c-l),b=-(c+l)/(c-l);else if(d===mu)w=-1/(c-l),b=-l/(c-l);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=x,m[4]=0,m[8]=0,m[12]=_,m[1]=0,m[5]=g,m[9]=0,m[13]=S,m[2]=0,m[6]=0,m[10]=w,m[14]=b,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const _a=new ie,rr=new dn,jv=new ie(0,0,0),Yv=new ie(1,1,1),cs=new ie,Hl=new ie,Ci=new ie,Em=new dn,wm=new No;class Mr{constructor(e=0,t=0,r=0,o=Mr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,l=o[0],c=o[4],d=o[8],h=o[1],m=o[5],x=o[9],g=o[2],_=o[6],S=o[10];switch(t){case"XYZ":this._y=Math.asin(Ft(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-x,S),this._z=Math.atan2(-c,l)):(this._x=Math.atan2(_,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Ft(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(d,S),this._z=Math.atan2(h,m)):(this._y=Math.atan2(-g,l),this._z=0);break;case"ZXY":this._x=Math.asin(Ft(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-g,S),this._z=Math.atan2(-c,m)):(this._y=0,this._z=Math.atan2(h,l));break;case"ZYX":this._y=Math.asin(-Ft(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(_,S),this._z=Math.atan2(h,l)):(this._x=0,this._z=Math.atan2(-c,m));break;case"YZX":this._z=Math.asin(Ft(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-x,m),this._y=Math.atan2(-g,l)):(this._x=0,this._y=Math.atan2(d,S));break;case"XZY":this._z=Math.asin(-Ft(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(_,m),this._y=Math.atan2(d,l)):(this._x=Math.atan2(-x,S),this._y=0);break;default:Tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return Em.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Em,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wm.setFromEuler(this),this.setFromQuaternion(wm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Mr.DEFAULT_ORDER="XYZ";class L0{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let qv=0;const Tm=new ie,ya=new No,Fr=new dn,Gl=new ie,_o=new ie,$v=new ie,Kv=new No,bm=new ie(1,0,0),Am=new ie(0,1,0),Cm=new ie(0,0,1),Rm={type:"added"},Zv={type:"removed"},Sa={type:"childadded",child:null},df={type:"childremoved",child:null};class Hn extends Va{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qv++}),this.uuid=Wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Hn.DEFAULT_UP.clone();const e=new ie,t=new Mr,r=new No,o=new ie(1,1,1);function l(){r.setFromEuler(t,!1)}function c(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new dn},normalMatrix:{value:new Ct}}),this.matrix=new dn,this.matrixWorld=new dn,this.matrixAutoUpdate=Hn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new L0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ya.setFromAxisAngle(e,t),this.quaternion.multiply(ya),this}rotateOnWorldAxis(e,t){return ya.setFromAxisAngle(e,t),this.quaternion.premultiply(ya),this}rotateX(e){return this.rotateOnAxis(bm,e)}rotateY(e){return this.rotateOnAxis(Am,e)}rotateZ(e){return this.rotateOnAxis(Cm,e)}translateOnAxis(e,t){return Tm.copy(e).applyQuaternion(this.quaternion),this.position.add(Tm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bm,e)}translateY(e){return this.translateOnAxis(Am,e)}translateZ(e){return this.translateOnAxis(Cm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fr.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?Gl.copy(e):Gl.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),_o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fr.lookAt(_o,Gl,this.up):Fr.lookAt(Gl,_o,this.up),this.quaternion.setFromRotationMatrix(Fr),o&&(Fr.extractRotation(o.matrixWorld),ya.setFromRotationMatrix(Fr),this.quaternion.premultiply(ya.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(yn("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rm),Sa.child=e,this.dispatchEvent(Sa),Sa.child=null):yn("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zv),df.child=e,this.dispatchEvent(df),df.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rm),Sa.child=e,this.dispatchEvent(Sa),Sa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const c=this.children[r].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let l=0,c=o.length;l<c;l++)o[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,e,$v),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,Kv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let l=0,c=o.length;l<c;l++)o[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(d=>({...d})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function l(d,h){return d[h.uuid]===void 0&&(d[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const h=d.shapes;if(Array.isArray(h))for(let m=0,x=h.length;m<x;m++){const g=h[m];l(e.shapes,g)}else l(e.shapes,h)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let h=0,m=this.material.length;h<m;h++)d.push(l(e.materials,this.material[h]));o.material=d}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let d=0;d<this.children.length;d++)o.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let d=0;d<this.animations.length;d++){const h=this.animations[d];o.animations.push(l(e.animations,h))}}if(t){const d=c(e.geometries),h=c(e.materials),m=c(e.textures),x=c(e.images),g=c(e.shapes),_=c(e.skeletons),S=c(e.animations),w=c(e.nodes);d.length>0&&(r.geometries=d),h.length>0&&(r.materials=h),m.length>0&&(r.textures=m),x.length>0&&(r.images=x),g.length>0&&(r.shapes=g),_.length>0&&(r.skeletons=_),S.length>0&&(r.animations=S),w.length>0&&(r.nodes=w)}return r.object=o,r;function c(d){const h=[];for(const m in d){const x=d[m];delete x.metadata,h.push(x)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}}Hn.DEFAULT_UP=new ie(0,1,0);Hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const sr=new ie,Or=new ie,hf=new ie,kr=new ie,Ma=new ie,Ea=new ie,Pm=new ie,pf=new ie,mf=new ie,xf=new ie,gf=new Sn,vf=new Sn,_f=new Sn;class Hi{constructor(e=new ie,t=new ie,r=new ie){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),sr.subVectors(e,t),o.cross(sr);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,r,o,l){sr.subVectors(o,t),Or.subVectors(r,t),hf.subVectors(e,t);const c=sr.dot(sr),d=sr.dot(Or),h=sr.dot(hf),m=Or.dot(Or),x=Or.dot(hf),g=c*m-d*d;if(g===0)return l.set(0,0,0),null;const _=1/g,S=(m*h-d*x)*_,w=(c*x-d*h)*_;return l.set(1-S-w,w,S)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,kr)===null?!1:kr.x>=0&&kr.y>=0&&kr.x+kr.y<=1}static getInterpolation(e,t,r,o,l,c,d,h){return this.getBarycoord(e,t,r,o,kr)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(l,kr.x),h.addScaledVector(c,kr.y),h.addScaledVector(d,kr.z),h)}static getInterpolatedAttribute(e,t,r,o,l,c){return gf.setScalar(0),vf.setScalar(0),_f.setScalar(0),gf.fromBufferAttribute(e,t),vf.fromBufferAttribute(e,r),_f.fromBufferAttribute(e,o),c.setScalar(0),c.addScaledVector(gf,l.x),c.addScaledVector(vf,l.y),c.addScaledVector(_f,l.z),c}static isFrontFacing(e,t,r,o){return sr.subVectors(r,t),Or.subVectors(e,t),sr.cross(Or).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return sr.subVectors(this.c,this.b),Or.subVectors(this.a,this.b),sr.cross(Or).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Hi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Hi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,l){return Hi.getInterpolation(e,this.a,this.b,this.c,t,r,o,l)}containsPoint(e){return Hi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Hi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,l=this.c;let c,d;Ma.subVectors(o,r),Ea.subVectors(l,r),pf.subVectors(e,r);const h=Ma.dot(pf),m=Ea.dot(pf);if(h<=0&&m<=0)return t.copy(r);mf.subVectors(e,o);const x=Ma.dot(mf),g=Ea.dot(mf);if(x>=0&&g<=x)return t.copy(o);const _=h*g-x*m;if(_<=0&&h>=0&&x<=0)return c=h/(h-x),t.copy(r).addScaledVector(Ma,c);xf.subVectors(e,l);const S=Ma.dot(xf),w=Ea.dot(xf);if(w>=0&&S<=w)return t.copy(l);const b=S*m-h*w;if(b<=0&&m>=0&&w<=0)return d=m/(m-w),t.copy(r).addScaledVector(Ea,d);const y=x*w-S*g;if(y<=0&&g-x>=0&&S-w>=0)return Pm.subVectors(l,o),d=(g-x)/(g-x+(S-w)),t.copy(o).addScaledVector(Pm,d);const v=1/(y+b+_);return c=b*v,d=_*v,t.copy(r).addScaledVector(Ma,c).addScaledVector(Ea,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const D0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fs={h:0,s:0,l:0},Wl={h:0,s:0,l:0};function yf(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class xt{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Wt.colorSpaceToWorking(this,t),this}setRGB(e,t,r,o=Wt.workingColorSpace){return this.r=e,this.g=t,this.b=r,Wt.colorSpaceToWorking(this,o),this}setHSL(e,t,r,o=Wt.workingColorSpace){if(e=Fd(e,1),t=Ft(t,0,1),r=Ft(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,c=2*r-l;this.r=yf(c,l,e+1/3),this.g=yf(c,l,e),this.b=yf(c,l,e-1/3)}return Wt.colorSpaceToWorking(this,o),this}setStyle(e,t=Pi){function r(l){l!==void 0&&parseFloat(l)<1&&Tt("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const c=o[1],d=o[2];switch(c){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:Tt("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],c=l.length;if(c===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(l,16),t);Tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pi){const r=D0[e.toLowerCase()];return r!==void 0?this.setHex(r,t):Tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xr(e.r),this.g=Xr(e.g),this.b=Xr(e.b),this}copyLinearToSRGB(e){return this.r=Ia(e.r),this.g=Ia(e.g),this.b=Ia(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pi){return Wt.workingToColorSpace(si.copy(this),e),Math.round(Ft(si.r*255,0,255))*65536+Math.round(Ft(si.g*255,0,255))*256+Math.round(Ft(si.b*255,0,255))}getHexString(e=Pi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Wt.workingColorSpace){Wt.workingToColorSpace(si.copy(this),t);const r=si.r,o=si.g,l=si.b,c=Math.max(r,o,l),d=Math.min(r,o,l);let h,m;const x=(d+c)/2;if(d===c)h=0,m=0;else{const g=c-d;switch(m=x<=.5?g/(c+d):g/(2-c-d),c){case r:h=(o-l)/g+(o<l?6:0);break;case o:h=(l-r)/g+2;break;case l:h=(r-o)/g+4;break}h/=6}return e.h=h,e.s=m,e.l=x,e}getRGB(e,t=Wt.workingColorSpace){return Wt.workingToColorSpace(si.copy(this),t),e.r=si.r,e.g=si.g,e.b=si.b,e}getStyle(e=Pi){Wt.workingToColorSpace(si.copy(this),e);const t=si.r,r=si.g,o=si.b;return e!==Pi?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(fs),this.setHSL(fs.h+e,fs.s+t,fs.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(fs),e.getHSL(Wl);const r=Ao(fs.h,Wl.h,t),o=Ao(fs.s,Wl.s,t),l=Ao(fs.l,Wl.l,t);return this.setHSL(r,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*o,this.g=l[1]*t+l[4]*r+l[7]*o,this.b=l[2]*t+l[5]*r+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const si=new xt;xt.NAMES=D0;let Qv=0;class Xs extends Va{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qv++}),this.uuid=Wr(),this.name="",this.type="Material",this.blending=Ua,this.side=vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ff,this.blendDst=Of,this.blendEquation=zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=Na,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ha,this.stencilZFail=ha,this.stencilZPass=ha,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){Tt(`Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){Tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Ua&&(r.blending=this.blending),this.side!==vs&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Ff&&(r.blendSrc=this.blendSrc),this.blendDst!==Of&&(r.blendDst=this.blendDst),this.blendEquation!==zs&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Na&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xm&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ha&&(r.stencilFail=this.stencilFail),this.stencilZFail!==ha&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==ha&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(l){const c=[];for(const d in l){const h=l[d];delete h.metadata,c.push(h)}return c}if(t){const l=o(e.textures),c=o(e.images);l.length>0&&(r.textures=l),c.length>0&&(r.images=c)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let l=0;l!==o;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class kd extends Xs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mr,this.combine=g0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Pn=new ie,Xl=new ht;let Jv=0;class _n{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=Ed,this.updateRanges=[],this.gpuType=Gr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Xl.fromBufferAttribute(this,t),Xl.applyMatrix3(e),this.setXY(t,Xl.x,Xl.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix3(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix4(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Pn.fromBufferAttribute(this,t),Pn.applyNormalMatrix(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Pn.fromBufferAttribute(this,t),Pn.transformDirection(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=ur(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=$t(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ur(t,this.array)),t}setX(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ur(t,this.array)),t}setY(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ur(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ur(t,this.array)),t}setW(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),r=$t(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),r=$t(r,this.array),o=$t(o,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),r=$t(r,this.array),o=$t(o,this.array),l=$t(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ed&&(e.usage=this.usage),e}}class U0 extends _n{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class I0 extends _n{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class Wi extends _n{constructor(e,t,r){super(new Float32Array(e),t,r)}}let e_=0;const zi=new dn,Sf=new Hn,wa=new ie,Ri=new Fo,yo=new Fo,zn=new ie;class ai extends Va{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:e_++}),this.uuid=Wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(C0(e)?I0:U0)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new Ct().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return zi.makeRotationFromQuaternion(e),this.applyMatrix4(zi),this}rotateX(e){return zi.makeRotationX(e),this.applyMatrix4(zi),this}rotateY(e){return zi.makeRotationY(e),this.applyMatrix4(zi),this}rotateZ(e){return zi.makeRotationZ(e),this.applyMatrix4(zi),this}translate(e,t,r){return zi.makeTranslation(e,t,r),this.applyMatrix4(zi),this}scale(e,t,r){return zi.makeScale(e,t,r),this.applyMatrix4(zi),this}lookAt(e){return Sf.lookAt(e),Sf.updateMatrix(),this.applyMatrix4(Sf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wa).negate(),this.translate(wa.x,wa.y,wa.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];r.push(c.x,c.y,c.z||0)}this.setAttribute("position",new Wi(r,3))}else{const r=Math.min(e.length,t.count);for(let o=0;o<r;o++){const l=e[o];t.setXYZ(o,l.x,l.y,l.z||0)}e.length>t.count&&Tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yn("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ie(-1/0,-1/0,-1/0),new ie(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];Ri.setFromBufferAttribute(l),this.morphTargetsRelative?(zn.addVectors(this.boundingBox.min,Ri.min),this.boundingBox.expandByPoint(zn),zn.addVectors(this.boundingBox.max,Ri.max),this.boundingBox.expandByPoint(zn)):(this.boundingBox.expandByPoint(Ri.min),this.boundingBox.expandByPoint(Ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&yn('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yu);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yn("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ie,1/0);return}if(e){const r=this.boundingSphere.center;if(Ri.setFromBufferAttribute(e),t)for(let l=0,c=t.length;l<c;l++){const d=t[l];yo.setFromBufferAttribute(d),this.morphTargetsRelative?(zn.addVectors(Ri.min,yo.min),Ri.expandByPoint(zn),zn.addVectors(Ri.max,yo.max),Ri.expandByPoint(zn)):(Ri.expandByPoint(yo.min),Ri.expandByPoint(yo.max))}Ri.getCenter(r);let o=0;for(let l=0,c=e.count;l<c;l++)zn.fromBufferAttribute(e,l),o=Math.max(o,r.distanceToSquared(zn));if(t)for(let l=0,c=t.length;l<c;l++){const d=t[l],h=this.morphTargetsRelative;for(let m=0,x=d.count;m<x;m++)zn.fromBufferAttribute(d,m),h&&(wa.fromBufferAttribute(e,m),zn.add(wa)),o=Math.max(o,r.distanceToSquared(zn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&yn('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){yn("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _n(new Float32Array(4*r.count),4));const c=this.getAttribute("tangent"),d=[],h=[];for(let q=0;q<r.count;q++)d[q]=new ie,h[q]=new ie;const m=new ie,x=new ie,g=new ie,_=new ht,S=new ht,w=new ht,b=new ie,y=new ie;function v(q,C,A){m.fromBufferAttribute(r,q),x.fromBufferAttribute(r,C),g.fromBufferAttribute(r,A),_.fromBufferAttribute(l,q),S.fromBufferAttribute(l,C),w.fromBufferAttribute(l,A),x.sub(m),g.sub(m),S.sub(_),w.sub(_);const z=1/(S.x*w.y-w.x*S.y);isFinite(z)&&(b.copy(x).multiplyScalar(w.y).addScaledVector(g,-S.y).multiplyScalar(z),y.copy(g).multiplyScalar(S.x).addScaledVector(x,-w.x).multiplyScalar(z),d[q].add(b),d[C].add(b),d[A].add(b),h[q].add(y),h[C].add(y),h[A].add(y))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let q=0,C=I.length;q<C;++q){const A=I[q],z=A.start,Y=A.count;for(let J=z,ce=z+Y;J<ce;J+=3)v(e.getX(J+0),e.getX(J+1),e.getX(J+2))}const D=new ie,U=new ie,V=new ie,P=new ie;function O(q){V.fromBufferAttribute(o,q),P.copy(V);const C=d[q];D.copy(C),D.sub(V.multiplyScalar(V.dot(C))).normalize(),U.crossVectors(P,C);const z=U.dot(h[q])<0?-1:1;c.setXYZW(q,D.x,D.y,D.z,z)}for(let q=0,C=I.length;q<C;++q){const A=I[q],z=A.start,Y=A.count;for(let J=z,ce=z+Y;J<ce;J+=3)O(e.getX(J+0)),O(e.getX(J+1)),O(e.getX(J+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new _n(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let _=0,S=r.count;_<S;_++)r.setXYZ(_,0,0,0);const o=new ie,l=new ie,c=new ie,d=new ie,h=new ie,m=new ie,x=new ie,g=new ie;if(e)for(let _=0,S=e.count;_<S;_+=3){const w=e.getX(_+0),b=e.getX(_+1),y=e.getX(_+2);o.fromBufferAttribute(t,w),l.fromBufferAttribute(t,b),c.fromBufferAttribute(t,y),x.subVectors(c,l),g.subVectors(o,l),x.cross(g),d.fromBufferAttribute(r,w),h.fromBufferAttribute(r,b),m.fromBufferAttribute(r,y),d.add(x),h.add(x),m.add(x),r.setXYZ(w,d.x,d.y,d.z),r.setXYZ(b,h.x,h.y,h.z),r.setXYZ(y,m.x,m.y,m.z)}else for(let _=0,S=t.count;_<S;_+=3)o.fromBufferAttribute(t,_+0),l.fromBufferAttribute(t,_+1),c.fromBufferAttribute(t,_+2),x.subVectors(c,l),g.subVectors(o,l),x.cross(g),r.setXYZ(_+0,x.x,x.y,x.z),r.setXYZ(_+1,x.x,x.y,x.z),r.setXYZ(_+2,x.x,x.y,x.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)zn.fromBufferAttribute(e,t),zn.normalize(),e.setXYZ(t,zn.x,zn.y,zn.z)}toNonIndexed(){function e(d,h){const m=d.array,x=d.itemSize,g=d.normalized,_=new m.constructor(h.length*x);let S=0,w=0;for(let b=0,y=h.length;b<y;b++){d.isInterleavedBufferAttribute?S=h[b]*d.data.stride+d.offset:S=h[b]*x;for(let v=0;v<x;v++)_[w++]=m[S++]}return new _n(_,x,g)}if(this.index===null)return Tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ai,r=this.index.array,o=this.attributes;for(const d in o){const h=o[d],m=e(h,r);t.setAttribute(d,m)}const l=this.morphAttributes;for(const d in l){const h=[],m=l[d];for(let x=0,g=m.length;x<g;x++){const _=m[x],S=e(_,r);h.push(S)}t.morphAttributes[d]=h}t.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let d=0,h=c.length;d<h;d++){const m=c[d];t.addGroup(m.start,m.count,m.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const m in h)h[m]!==void 0&&(e[m]=h[m]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const h in r){const m=r[h];e.data.attributes[h]=m.toJSON(e.data)}const o={};let l=!1;for(const h in this.morphAttributes){const m=this.morphAttributes[h],x=[];for(let g=0,_=m.length;g<_;g++){const S=m[g];x.push(S.toJSON(e.data))}x.length>0&&(o[h]=x,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const o=e.attributes;for(const m in o){const x=o[m];this.setAttribute(m,x.clone(t))}const l=e.morphAttributes;for(const m in l){const x=[],g=l[m];for(let _=0,S=g.length;_<S;_++)x.push(g[_].clone(t));this.morphAttributes[m]=x}this.morphTargetsRelative=e.morphTargetsRelative;const c=e.groups;for(let m=0,x=c.length;m<x;m++){const g=c[m];this.addGroup(g.start,g.count,g.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Lm=new dn,Is=new P0,jl=new yu,Dm=new ie,Yl=new ie,ql=new ie,$l=new ie,Mf=new ie,Kl=new ie,Um=new ie,Zl=new ie;class Mi extends Hn{constructor(e=new ai,t=new kd){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=o.length;l<c;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,l=r.morphAttributes.position,c=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const d=this.morphTargetInfluences;if(l&&d){Kl.set(0,0,0);for(let h=0,m=l.length;h<m;h++){const x=d[h],g=l[h];x!==0&&(Mf.fromBufferAttribute(g,e),c?Kl.addScaledVector(Mf,x):Kl.addScaledVector(Mf.sub(t),x))}t.add(Kl)}return t}raycast(e,t){const r=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),jl.copy(r.boundingSphere),jl.applyMatrix4(l),Is.copy(e.ray).recast(e.near),!(jl.containsPoint(Is.origin)===!1&&(Is.intersectSphere(jl,Dm)===null||Is.origin.distanceToSquared(Dm)>(e.far-e.near)**2))&&(Lm.copy(l).invert(),Is.copy(e.ray).applyMatrix4(Lm),!(r.boundingBox!==null&&Is.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Is)))}_computeIntersections(e,t,r){let o;const l=this.geometry,c=this.material,d=l.index,h=l.attributes.position,m=l.attributes.uv,x=l.attributes.uv1,g=l.attributes.normal,_=l.groups,S=l.drawRange;if(d!==null)if(Array.isArray(c))for(let w=0,b=_.length;w<b;w++){const y=_[w],v=c[y.materialIndex],I=Math.max(y.start,S.start),D=Math.min(d.count,Math.min(y.start+y.count,S.start+S.count));for(let U=I,V=D;U<V;U+=3){const P=d.getX(U),O=d.getX(U+1),q=d.getX(U+2);o=Ql(this,v,e,r,m,x,g,P,O,q),o&&(o.faceIndex=Math.floor(U/3),o.face.materialIndex=y.materialIndex,t.push(o))}}else{const w=Math.max(0,S.start),b=Math.min(d.count,S.start+S.count);for(let y=w,v=b;y<v;y+=3){const I=d.getX(y),D=d.getX(y+1),U=d.getX(y+2);o=Ql(this,c,e,r,m,x,g,I,D,U),o&&(o.faceIndex=Math.floor(y/3),t.push(o))}}else if(h!==void 0)if(Array.isArray(c))for(let w=0,b=_.length;w<b;w++){const y=_[w],v=c[y.materialIndex],I=Math.max(y.start,S.start),D=Math.min(h.count,Math.min(y.start+y.count,S.start+S.count));for(let U=I,V=D;U<V;U+=3){const P=U,O=U+1,q=U+2;o=Ql(this,v,e,r,m,x,g,P,O,q),o&&(o.faceIndex=Math.floor(U/3),o.face.materialIndex=y.materialIndex,t.push(o))}}else{const w=Math.max(0,S.start),b=Math.min(h.count,S.start+S.count);for(let y=w,v=b;y<v;y+=3){const I=y,D=y+1,U=y+2;o=Ql(this,c,e,r,m,x,g,I,D,U),o&&(o.faceIndex=Math.floor(y/3),t.push(o))}}}}function t_(s,e,t,r,o,l,c,d){let h;if(e.side===Ei?h=r.intersectTriangle(c,l,o,!0,d):h=r.intersectTriangle(o,l,c,e.side===vs,d),h===null)return null;Zl.copy(d),Zl.applyMatrix4(s.matrixWorld);const m=t.ray.origin.distanceTo(Zl);return m<t.near||m>t.far?null:{distance:m,point:Zl.clone(),object:s}}function Ql(s,e,t,r,o,l,c,d,h,m){s.getVertexPosition(d,Yl),s.getVertexPosition(h,ql),s.getVertexPosition(m,$l);const x=t_(s,e,t,r,Yl,ql,$l,Um);if(x){const g=new ie;Hi.getBarycoord(Um,Yl,ql,$l,g),o&&(x.uv=Hi.getInterpolatedAttribute(o,d,h,m,g,new ht)),l&&(x.uv1=Hi.getInterpolatedAttribute(l,d,h,m,g,new ht)),c&&(x.normal=Hi.getInterpolatedAttribute(c,d,h,m,g,new ie),x.normal.dot(r.direction)>0&&x.normal.multiplyScalar(-1));const _={a:d,b:h,c:m,normal:new ie,materialIndex:0};Hi.getNormal(Yl,ql,$l,_.normal),x.face=_,x.barycoord=g}return x}class gs extends ai{constructor(e=1,t=1,r=1,o=1,l=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:l,depthSegments:c};const d=this;o=Math.floor(o),l=Math.floor(l),c=Math.floor(c);const h=[],m=[],x=[],g=[];let _=0,S=0;w("z","y","x",-1,-1,r,t,e,c,l,0),w("z","y","x",1,-1,r,t,-e,c,l,1),w("x","z","y",1,1,e,r,t,o,c,2),w("x","z","y",1,-1,e,r,-t,o,c,3),w("x","y","z",1,-1,e,t,r,o,l,4),w("x","y","z",-1,-1,e,t,-r,o,l,5),this.setIndex(h),this.setAttribute("position",new Wi(m,3)),this.setAttribute("normal",new Wi(x,3)),this.setAttribute("uv",new Wi(g,2));function w(b,y,v,I,D,U,V,P,O,q,C){const A=U/O,z=V/q,Y=U/2,J=V/2,ce=P/2,de=O+1,he=q+1;let me=0,H=0;const oe=new ie;for(let ne=0;ne<he;ne++){const N=ne*z-J;for(let se=0;se<de;se++){const Ie=se*A-Y;oe[b]=Ie*I,oe[y]=N*D,oe[v]=ce,m.push(oe.x,oe.y,oe.z),oe[b]=0,oe[y]=0,oe[v]=P>0?1:-1,x.push(oe.x,oe.y,oe.z),g.push(se/O),g.push(1-ne/q),me+=1}}for(let ne=0;ne<q;ne++)for(let N=0;N<O;N++){const se=_+N+de*ne,Ie=_+N+de*(ne+1),ze=_+(N+1)+de*(ne+1),Ge=_+(N+1)+de*ne;h.push(se,Ie,Ge),h.push(Ie,ze,Ge),H+=6}d.addGroup(S,H,C),S+=H,_+=me}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ba(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const o=s[t][r];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(Tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone():Array.isArray(o)?e[t][r]=o.slice():e[t][r]=o}}return e}function pi(s){const e={};for(let t=0;t<s.length;t++){const r=Ba(s[t]);for(const o in r)e[o]=r[o]}return e}function n_(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function N0(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Wt.workingColorSpace}const gu={clone:Ba,merge:pi};var i_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,r_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Vn extends Xs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=i_,this.fragmentShader=r_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ba(e.uniforms),this.uniformsGroups=n_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const c=this.uniforms[o].value;c&&c.isTexture?t.uniforms[o]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[o]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[o]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[o]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[o]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[o]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[o]={type:"m4",value:c.toArray()}:t.uniforms[o]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class F0 extends Hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dn,this.projectionMatrix=new dn,this.projectionMatrixInverse=new dn,this.coordinateSystem=vr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ds=new ie,Im=new ht,Nm=new ht;class Vi extends F0{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Io*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(bo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Io*2*Math.atan(Math.tan(bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ds.x,ds.y).multiplyScalar(-e/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(ds.x,ds.y).multiplyScalar(-e/ds.z)}getViewSize(e,t){return this.getViewBounds(e,Im,Nm),t.subVectors(Nm,Im)}setViewOffset(e,t,r,o,l,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(bo*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,l=-.5*o;const c=this.view;if(this.view!==null&&this.view.enabled){const h=c.fullWidth,m=c.fullHeight;l+=c.offsetX*o/h,t-=c.offsetY*r/m,o*=c.width/h,r*=c.height/m}const d=this.filmOffset;d!==0&&(l+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ta=-90,ba=1;class s_ extends Hn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Vi(Ta,ba,e,t);o.layers=this.layers,this.add(o);const l=new Vi(Ta,ba,e,t);l.layers=this.layers,this.add(l);const c=new Vi(Ta,ba,e,t);c.layers=this.layers,this.add(c);const d=new Vi(Ta,ba,e,t);d.layers=this.layers,this.add(d);const h=new Vi(Ta,ba,e,t);h.layers=this.layers,this.add(h);const m=new Vi(Ta,ba,e,t);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,l,c,d,h]=t;for(const m of t)this.remove(m);if(e===vr)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===mu)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of t)this.add(m),m.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,c,d,h,m,x]=this.children,g=e.getRenderTarget(),_=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;const b=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,o),e.render(t,l),e.setRenderTarget(r,1,o),e.render(t,c),e.setRenderTarget(r,2,o),e.render(t,d),e.setRenderTarget(r,3,o),e.render(t,h),e.setRenderTarget(r,4,o),e.render(t,m),r.texture.generateMipmaps=b,e.setRenderTarget(r,5,o),e.render(t,x),e.setRenderTarget(g,_,S),e.xr.enabled=w,r.texture.needsPMREMUpdate=!0}}class O0 extends $n{constructor(e=[],t=Fa,r,o,l,c,d,h,m,x){super(e,t,r,o,l,c,d,h,m,x),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class a_ extends fr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new O0(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new gs(5,5,5),l=new Vn({name:"CubemapFromEquirect",uniforms:Ba(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Ei,blending:_r});l.uniforms.tEquirect.value=t;const c=new Mi(o,l),d=t.minFilter;return t.minFilter===Hs&&(t.minFilter=Gi),new s_(1,10,this).update(e,c),t.minFilter=d,c.geometry.dispose(),c.material.dispose(),this}clear(e,t=!0,r=!0,o=!0){const l=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,r,o);e.setRenderTarget(l)}}class Gs extends Hn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const o_={type:"move"};class Ef{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ie,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ie),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ie,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ie),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,l=null,c=null;const d=this._targetRay,h=this._grip,m=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(m&&e.hand){c=!0;for(const b of e.hand.values()){const y=t.getJointPose(b,r),v=this._getHandJoint(m,b);y!==null&&(v.matrix.fromArray(y.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=y.radius),v.visible=y!==null}const x=m.joints["index-finger-tip"],g=m.joints["thumb-tip"],_=x.position.distanceTo(g.position),S=.02,w=.005;m.inputState.pinching&&_>S+w?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&_<=S-w&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1));d!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&l!==null&&(o=l),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(o_)))}return d!==null&&(d.visible=o!==null),h!==null&&(h.visible=l!==null),m!==null&&(m.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new Gs;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}class Bd{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new xt(e),this.density=t}clone(){return new Bd(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class l_ extends Hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mr,this.environmentIntensity=1,this.environmentRotation=new Mr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class u_{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ed,this.updateRanges=[],this.version=0,this.uuid=Wr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,r){e*=this.stride,r*=t.stride;for(let o=0,l=this.stride;o<l;o++)this.array[e+o]=t.array[r+o];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),r=new this.constructor(t,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const hi=new ie;class vu{constructor(e,t,r,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=r,this.normalized=o}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,r=this.data.count;t<r;t++)hi.fromBufferAttribute(this,t),hi.applyMatrix4(e),this.setXYZ(t,hi.x,hi.y,hi.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)hi.fromBufferAttribute(this,t),hi.applyNormalMatrix(e),this.setXYZ(t,hi.x,hi.y,hi.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)hi.fromBufferAttribute(this,t),hi.transformDirection(e),this.setXYZ(t,hi.x,hi.y,hi.z);return this}getComponent(e,t){let r=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(r=ur(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=$t(r,this.array)),this.data.array[e*this.data.stride+this.offset+t]=r,this}setX(e,t){return this.normalized&&(t=$t(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=$t(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=$t(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=$t(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ur(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ur(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ur(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ur(t,this.array)),t}setXY(e,t,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=$t(t,this.array),r=$t(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this}setXYZ(e,t,r,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=$t(t,this.array),r=$t(r,this.array),o=$t(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e=e*this.data.stride+this.offset,this.normalized&&(t=$t(t,this.array),r=$t(r,this.array),o=$t(o,this.array),l=$t(l,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=o,this.data.array[e+3]=l,this}clone(e){if(e===void 0){xu("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const o=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[o+l])}return new _n(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new vu(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){xu("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const o=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[o+l])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class k0 extends Xs{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Aa;const So=new ie,Ca=new ie,Ra=new ie,Pa=new ht,Mo=new ht,B0=new dn,Jl=new ie,Eo=new ie,eu=new ie,Fm=new ht,wf=new ht,Om=new ht;class c_ extends Hn{constructor(e=new k0){if(super(),this.isSprite=!0,this.type="Sprite",Aa===void 0){Aa=new ai;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new u_(t,5);Aa.setIndex([0,1,2,0,2,3]),Aa.setAttribute("position",new vu(r,3,0,!1)),Aa.setAttribute("uv",new vu(r,2,3,!1))}this.geometry=Aa,this.material=e,this.center=new ht(.5,.5),this.count=1}raycast(e,t){e.camera===null&&yn('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ca.setFromMatrixScale(this.matrixWorld),B0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ra.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ca.multiplyScalar(-Ra.z);const r=this.material.rotation;let o,l;r!==0&&(l=Math.cos(r),o=Math.sin(r));const c=this.center;tu(Jl.set(-.5,-.5,0),Ra,c,Ca,o,l),tu(Eo.set(.5,-.5,0),Ra,c,Ca,o,l),tu(eu.set(.5,.5,0),Ra,c,Ca,o,l),Fm.set(0,0),wf.set(1,0),Om.set(1,1);let d=e.ray.intersectTriangle(Jl,Eo,eu,!1,So);if(d===null&&(tu(Eo.set(-.5,.5,0),Ra,c,Ca,o,l),wf.set(0,1),d=e.ray.intersectTriangle(Jl,eu,Eo,!1,So),d===null))return;const h=e.ray.origin.distanceTo(So);h<e.near||h>e.far||t.push({distance:h,point:So.clone(),uv:Hi.getInterpolation(So,Jl,Eo,eu,Fm,wf,Om,new ht),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function tu(s,e,t,r,o,l){Pa.subVectors(s,t).addScalar(.5).multiply(r),o!==void 0?(Mo.x=l*Pa.x-o*Pa.y,Mo.y=o*Pa.x+l*Pa.y):Mo.copy(Pa),s.copy(e),s.x+=Mo.x,s.y+=Mo.y,s.applyMatrix4(B0)}class f_ extends $n{constructor(e=null,t=1,r=1,o,l,c,d,h,m=Li,x=Li,g,_){super(null,c,d,h,m,x,o,l,g,_),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Tf=new ie,d_=new ie,h_=new Ct;class Bs{constructor(e=new ie(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=Tf.subVectors(r,t).cross(d_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(Tf),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/o;return l<0||l>1?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||h_.getNormalMatrix(e),o=this.coplanarPoint(Tf).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ns=new yu,p_=new ht(.5,.5),nu=new ie;class zd{constructor(e=new Bs,t=new Bs,r=new Bs,o=new Bs,l=new Bs,c=new Bs){this.planes=[e,t,r,o,l,c]}set(e,t,r,o,l,c){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(r),d[3].copy(o),d[4].copy(l),d[5].copy(c),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=vr,r=!1){const o=this.planes,l=e.elements,c=l[0],d=l[1],h=l[2],m=l[3],x=l[4],g=l[5],_=l[6],S=l[7],w=l[8],b=l[9],y=l[10],v=l[11],I=l[12],D=l[13],U=l[14],V=l[15];if(o[0].setComponents(m-c,S-x,v-w,V-I).normalize(),o[1].setComponents(m+c,S+x,v+w,V+I).normalize(),o[2].setComponents(m+d,S+g,v+b,V+D).normalize(),o[3].setComponents(m-d,S-g,v-b,V-D).normalize(),r)o[4].setComponents(h,_,y,U).normalize(),o[5].setComponents(m-h,S-_,v-y,V-U).normalize();else if(o[4].setComponents(m-h,S-_,v-y,V-U).normalize(),t===vr)o[5].setComponents(m+h,S+_,v+y,V+U).normalize();else if(t===mu)o[5].setComponents(h,_,y,U).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(e){Ns.center.set(0,0,0);const t=p_.distanceTo(e.center);return Ns.radius=.7071067811865476+t,Ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(nu.x=o.normal.x>0?e.max.x:e.min.x,nu.y=o.normal.y>0?e.max.y:e.min.y,nu.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(nu)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class wd extends Xs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const km=new dn,Td=new P0,iu=new yu,ru=new ie;class su extends Hn{constructor(e=new ai,t=new wd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const r=this.geometry,o=this.matrixWorld,l=e.params.Points.threshold,c=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),iu.copy(r.boundingSphere),iu.applyMatrix4(o),iu.radius+=l,e.ray.intersectsSphere(iu)===!1)return;km.copy(o).invert(),Td.copy(e.ray).applyMatrix4(km);const d=l/((this.scale.x+this.scale.y+this.scale.z)/3),h=d*d,m=r.index,g=r.attributes.position;if(m!==null){const _=Math.max(0,c.start),S=Math.min(m.count,c.start+c.count);for(let w=_,b=S;w<b;w++){const y=m.getX(w);ru.fromBufferAttribute(g,y),Bm(ru,y,h,o,e,t,this)}}else{const _=Math.max(0,c.start),S=Math.min(g.count,c.start+c.count);for(let w=_,b=S;w<b;w++)ru.fromBufferAttribute(g,w),Bm(ru,w,h,o,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=o.length;l<c;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}function Bm(s,e,t,r,o,l,c){const d=Td.distanceSqToPoint(s);if(d<t){const h=new ie;Td.closestPointToPoint(s,h),h.applyMatrix4(r);const m=o.ray.origin.distanceTo(h);if(m<o.near||m>o.far)return;l.push({distance:m,distanceToRay:Math.sqrt(d),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:c})}}class m_ extends $n{constructor(e,t,r,o,l,c,d,h,m){super(e,t,r,o,l,c,d,h,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class z0 extends $n{constructor(e,t,r=Ws,o,l,c,d=Li,h=Li,m,x=Po,g=1){if(x!==Po&&x!==Lo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const _={width:e,height:t,depth:g};super(_,o,l,c,d,h,x,r,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Od(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class V0 extends $n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Vd extends ai{constructor(e=1,t=1,r=1,o=32,l=1,c=!1,d=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:o,heightSegments:l,openEnded:c,thetaStart:d,thetaLength:h};const m=this;o=Math.floor(o),l=Math.floor(l);const x=[],g=[],_=[],S=[];let w=0;const b=[],y=r/2;let v=0;I(),c===!1&&(e>0&&D(!0),t>0&&D(!1)),this.setIndex(x),this.setAttribute("position",new Wi(g,3)),this.setAttribute("normal",new Wi(_,3)),this.setAttribute("uv",new Wi(S,2));function I(){const U=new ie,V=new ie;let P=0;const O=(t-e)/r;for(let q=0;q<=l;q++){const C=[],A=q/l,z=A*(t-e)+e;for(let Y=0;Y<=o;Y++){const J=Y/o,ce=J*h+d,de=Math.sin(ce),he=Math.cos(ce);V.x=z*de,V.y=-A*r+y,V.z=z*he,g.push(V.x,V.y,V.z),U.set(de,O,he).normalize(),_.push(U.x,U.y,U.z),S.push(J,1-A),C.push(w++)}b.push(C)}for(let q=0;q<o;q++)for(let C=0;C<l;C++){const A=b[C][q],z=b[C+1][q],Y=b[C+1][q+1],J=b[C][q+1];(e>0||C!==0)&&(x.push(A,z,J),P+=3),(t>0||C!==l-1)&&(x.push(z,Y,J),P+=3)}m.addGroup(v,P,0),v+=P}function D(U){const V=w,P=new ht,O=new ie;let q=0;const C=U===!0?e:t,A=U===!0?1:-1;for(let Y=1;Y<=o;Y++)g.push(0,y*A,0),_.push(0,A,0),S.push(.5,.5),w++;const z=w;for(let Y=0;Y<=o;Y++){const ce=Y/o*h+d,de=Math.cos(ce),he=Math.sin(ce);O.x=C*he,O.y=y*A,O.z=C*de,g.push(O.x,O.y,O.z),_.push(0,A,0),P.x=de*.5+.5,P.y=he*.5*A+.5,S.push(P.x,P.y),w++}for(let Y=0;Y<o;Y++){const J=V+Y,ce=z+Y;U===!0?x.push(ce,ce+1,J):x.push(ce+1,ce,J),q+=3}m.addGroup(v,q,U===!0?1:2),v+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vd(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Oo extends ai{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const l=e/2,c=t/2,d=Math.floor(r),h=Math.floor(o),m=d+1,x=h+1,g=e/d,_=t/h,S=[],w=[],b=[],y=[];for(let v=0;v<x;v++){const I=v*_-c;for(let D=0;D<m;D++){const U=D*g-l;w.push(U,-I,0),b.push(0,0,1),y.push(D/d),y.push(1-v/h)}}for(let v=0;v<h;v++)for(let I=0;I<d;I++){const D=I+m*v,U=I+m*(v+1),V=I+1+m*(v+1),P=I+1+m*v;S.push(D,U,P),S.push(U,V,P)}this.setIndex(S),this.setAttribute("position",new Wi(w,3)),this.setAttribute("normal",new Wi(b,3)),this.setAttribute("uv",new Wi(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oo(e.width,e.height,e.widthSegments,e.heightSegments)}}class bf extends Xs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=b0,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class x_ extends Xs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class g_ extends Xs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Af={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class v_{constructor(e,t,r){const o=this;let l=!1,c=0,d=0,h;const m=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=r,this._abortController=null,this.itemStart=function(x){d++,l===!1&&o.onStart!==void 0&&o.onStart(x,c,d),l=!0},this.itemEnd=function(x){c++,o.onProgress!==void 0&&o.onProgress(x,c,d),c===d&&(l=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(x){o.onError!==void 0&&o.onError(x)},this.resolveURL=function(x){return h?h(x):x},this.setURLModifier=function(x){return h=x,this},this.addHandler=function(x,g){return m.push(x,g),this},this.removeHandler=function(x){const g=m.indexOf(x);return g!==-1&&m.splice(g,2),this},this.getHandler=function(x){for(let g=0,_=m.length;g<_;g+=2){const S=m[g],w=m[g+1];if(S.global&&(S.lastIndex=0),S.test(x))return w}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const __=new v_;class Hd{constructor(e){this.manager=e!==void 0?e:__,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const r=this;return new Promise(function(o,l){r.load(e,o,t,l)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Hd.DEFAULT_MATERIAL_NAME="__DEFAULT";const La=new WeakMap;class y_ extends Hd{constructor(e){super(e)}load(e,t,r,o){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const l=this,c=Af.get(`image:${e}`);if(c!==void 0){if(c.complete===!0)l.manager.itemStart(e),setTimeout(function(){t&&t(c),l.manager.itemEnd(e)},0);else{let g=La.get(c);g===void 0&&(g=[],La.set(c,g)),g.push({onLoad:t,onError:o})}return c}const d=Do("img");function h(){x(),t&&t(this);const g=La.get(this)||[];for(let _=0;_<g.length;_++){const S=g[_];S.onLoad&&S.onLoad(this)}La.delete(this),l.manager.itemEnd(e)}function m(g){x(),o&&o(g),Af.remove(`image:${e}`);const _=La.get(this)||[];for(let S=0;S<_.length;S++){const w=_[S];w.onError&&w.onError(g)}La.delete(this),l.manager.itemError(e),l.manager.itemEnd(e)}function x(){d.removeEventListener("load",h,!1),d.removeEventListener("error",m,!1)}return d.addEventListener("load",h,!1),d.addEventListener("error",m,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(d.crossOrigin=this.crossOrigin),Af.add(`image:${e}`,d),l.manager.itemStart(e),d.src=e,d}}class S_ extends Hd{constructor(e){super(e)}load(e,t,r,o){const l=new $n,c=new y_(this.manager);return c.setCrossOrigin(this.crossOrigin),c.setPath(this.path),c.load(e,function(d){l.image=d,l.needsUpdate=!0,t!==void 0&&t(l)},r,o),l}}class H0 extends Hn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const Cf=new dn,zm=new ie,Vm=new ie;class M_{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=Sr,this.map=null,this.mapPass=null,this.matrix=new dn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zd,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new Sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;zm.setFromMatrixPosition(e.matrixWorld),t.position.copy(zm),Vm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vm),t.updateMatrixWorld(),Cf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Cf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Gd extends F0{constructor(e=-1,t=1,r=1,o=-1,l=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=l,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,l,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=r-e,c=r+e,d=o+t,h=o-t;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,x=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=m*this.view.offsetX,c=l+m*this.view.width,d-=x*this.view.offsetY,h=d-x*this.view.height}this.projectionMatrix.makeOrthographic(l,c,d,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class E_ extends M_{constructor(){super(new Gd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class w_ extends H0{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.target=new Hn,this.shadow=new E_}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class T_ extends H0{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class b_ extends Vi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class A_{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Hm(s,e,t,r){const o=C_(r);switch(t){case E0:return s*e;case T0:return s*e/o.components*o.byteLength;case Dd:return s*e/o.components*o.byteLength;case Ud:return s*e*2/o.components*o.byteLength;case Id:return s*e*2/o.components*o.byteLength;case w0:return s*e*3/o.components*o.byteLength;case cr:return s*e*4/o.components*o.byteLength;case Nd:return s*e*4/o.components*o.byteLength;case lu:case uu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case cu:case fu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Kf:case Qf:return Math.max(s,16)*Math.max(e,8)/4;case $f:case Zf:return Math.max(s,8)*Math.max(e,8)/2;case Jf:case ed:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case td:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case nd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case id:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case rd:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case sd:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case ad:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case od:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case ld:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case ud:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case cd:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case fd:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case dd:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case hd:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case pd:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case md:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case xd:case gd:case vd:return Math.ceil(s/4)*Math.ceil(e/4)*16;case _d:case yd:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Sd:case Md:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function C_(s){switch(s){case Sr:case _0:return{byteLength:1,components:1};case Co:case y0:case yr:return{byteLength:2,components:1};case Pd:case Ld:return{byteLength:2,components:4};case Ws:case Rd:case Gr:return{byteLength:4,components:1};case S0:case M0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Cd}}));typeof window<"u"&&(window.__THREE__?Tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Cd);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function G0(){let s=null,e=!1,t=null,r=null;function o(l,c){t(l,c),r=s.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function R_(s){const e=new WeakMap;function t(d,h){const m=d.array,x=d.usage,g=m.byteLength,_=s.createBuffer();s.bindBuffer(h,_),s.bufferData(h,m,x),d.onUploadCallback();let S;if(m instanceof Float32Array)S=s.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)S=s.HALF_FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?S=s.HALF_FLOAT:S=s.UNSIGNED_SHORT;else if(m instanceof Int16Array)S=s.SHORT;else if(m instanceof Uint32Array)S=s.UNSIGNED_INT;else if(m instanceof Int32Array)S=s.INT;else if(m instanceof Int8Array)S=s.BYTE;else if(m instanceof Uint8Array)S=s.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)S=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:_,type:S,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:g}}function r(d,h,m){const x=h.array,g=h.updateRanges;if(s.bindBuffer(m,d),g.length===0)s.bufferSubData(m,0,x);else{g.sort((S,w)=>S.start-w.start);let _=0;for(let S=1;S<g.length;S++){const w=g[_],b=g[S];b.start<=w.start+w.count+1?w.count=Math.max(w.count,b.start+b.count-w.start):(++_,g[_]=b)}g.length=_+1;for(let S=0,w=g.length;S<w;S++){const b=g[S];s.bufferSubData(m,b.start*x.BYTES_PER_ELEMENT,x,b.start,b.count)}h.clearUpdateRanges()}h.onUploadCallback()}function o(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function l(d){d.isInterleavedBufferAttribute&&(d=d.data);const h=e.get(d);h&&(s.deleteBuffer(h.buffer),e.delete(d))}function c(d,h){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const x=e.get(d);(!x||x.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=e.get(d);if(m===void 0)e.set(d,t(d,h));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(m.buffer,d,h),m.version=d.version}}return{get:o,remove:l,update:c}}var P_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,L_=`#ifdef USE_ALPHAHASH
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
#endif`,D_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,U_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,I_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,N_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,F_=`#ifdef USE_AOMAP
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
#endif`,O_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,k_=`#ifdef USE_BATCHING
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
#endif`,B_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,V_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,H_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,G_=`#ifdef USE_IRIDESCENCE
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
#endif`,W_=`#ifdef USE_BUMPMAP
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
#endif`,X_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,j_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Y_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,q_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,K_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Z_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Q_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,J_=`#define PI 3.141592653589793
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
} // validated`,ey=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ty=`vec3 transformedNormal = objectNormal;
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
#endif`,ny=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,iy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ry=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ay="gl_FragColor = linearToOutputTexel( gl_FragColor );",oy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ly=`#ifdef USE_ENVMAP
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
#endif`,uy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,cy=`#ifdef USE_ENVMAP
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
#endif`,fy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dy=`#ifdef USE_ENVMAP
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
#endif`,hy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,py=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,my=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gy=`#ifdef USE_GRADIENTMAP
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
}`,vy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_y=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sy=`uniform bool receiveShadow;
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
#endif`,My=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,Ey=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ty=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,by=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ay=`PhysicalMaterial material;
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
#endif`,Cy=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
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
}`,Ry=`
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
#endif`,Py=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ly=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Uy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Iy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ny=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Oy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ky=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,By=`#if defined( USE_POINTS_UV )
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
#endif`,zy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xy=`#ifdef USE_MORPHTARGETS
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
#endif`,jy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$y=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ky=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qy=`#ifdef USE_NORMALMAP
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
#endif`,Jy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,eS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,iS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,aS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,oS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,uS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,dS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pS=`float getShadowMask() {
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
}`,mS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xS=`#ifdef USE_SKINNING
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
#endif`,gS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vS=`#ifdef USE_SKINNING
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
#endif`,_S=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,SS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,MS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ES=`#ifdef USE_TRANSMISSION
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
#endif`,wS=`#ifdef USE_TRANSMISSION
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
#endif`,TS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,AS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,CS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const RS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,PS=`uniform sampler2D t2D;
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
}`,LS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,DS=`#ifdef ENVMAP_TYPE_CUBE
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
}`,US=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,IS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,NS=`#include <common>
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
}`,FS=`#if DEPTH_PACKING == 3200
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
}`,OS=`#define DISTANCE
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
}`,kS=`#define DISTANCE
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
}`,BS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,VS=`uniform float scale;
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
}`,HS=`uniform vec3 diffuse;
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
}`,GS=`#include <common>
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
}`,WS=`uniform vec3 diffuse;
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
}`,XS=`#define LAMBERT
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
}`,jS=`#define LAMBERT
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
}`,YS=`#define MATCAP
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
}`,qS=`#define MATCAP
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
}`,$S=`#define NORMAL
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
}`,KS=`#define NORMAL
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
}`,ZS=`#define PHONG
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
}`,QS=`#define PHONG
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
}`,JS=`#define STANDARD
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
}`,eM=`#define STANDARD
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
}`,tM=`#define TOON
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
}`,nM=`#define TOON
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
}`,iM=`uniform float size;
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
}`,rM=`uniform vec3 diffuse;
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
}`,sM=`#include <common>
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
}`,aM=`uniform vec3 color;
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
}`,oM=`uniform float rotation;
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
}`,lM=`uniform vec3 diffuse;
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
}`,Lt={alphahash_fragment:P_,alphahash_pars_fragment:L_,alphamap_fragment:D_,alphamap_pars_fragment:U_,alphatest_fragment:I_,alphatest_pars_fragment:N_,aomap_fragment:F_,aomap_pars_fragment:O_,batching_pars_vertex:k_,batching_vertex:B_,begin_vertex:z_,beginnormal_vertex:V_,bsdfs:H_,iridescence_fragment:G_,bumpmap_pars_fragment:W_,clipping_planes_fragment:X_,clipping_planes_pars_fragment:j_,clipping_planes_pars_vertex:Y_,clipping_planes_vertex:q_,color_fragment:$_,color_pars_fragment:K_,color_pars_vertex:Z_,color_vertex:Q_,common:J_,cube_uv_reflection_fragment:ey,defaultnormal_vertex:ty,displacementmap_pars_vertex:ny,displacementmap_vertex:iy,emissivemap_fragment:ry,emissivemap_pars_fragment:sy,colorspace_fragment:ay,colorspace_pars_fragment:oy,envmap_fragment:ly,envmap_common_pars_fragment:uy,envmap_pars_fragment:cy,envmap_pars_vertex:fy,envmap_physical_pars_fragment:My,envmap_vertex:dy,fog_vertex:hy,fog_pars_vertex:py,fog_fragment:my,fog_pars_fragment:xy,gradientmap_pars_fragment:gy,lightmap_pars_fragment:vy,lights_lambert_fragment:_y,lights_lambert_pars_fragment:yy,lights_pars_begin:Sy,lights_toon_fragment:Ey,lights_toon_pars_fragment:wy,lights_phong_fragment:Ty,lights_phong_pars_fragment:by,lights_physical_fragment:Ay,lights_physical_pars_fragment:Cy,lights_fragment_begin:Ry,lights_fragment_maps:Py,lights_fragment_end:Ly,logdepthbuf_fragment:Dy,logdepthbuf_pars_fragment:Uy,logdepthbuf_pars_vertex:Iy,logdepthbuf_vertex:Ny,map_fragment:Fy,map_pars_fragment:Oy,map_particle_fragment:ky,map_particle_pars_fragment:By,metalnessmap_fragment:zy,metalnessmap_pars_fragment:Vy,morphinstance_vertex:Hy,morphcolor_vertex:Gy,morphnormal_vertex:Wy,morphtarget_pars_vertex:Xy,morphtarget_vertex:jy,normal_fragment_begin:Yy,normal_fragment_maps:qy,normal_pars_fragment:$y,normal_pars_vertex:Ky,normal_vertex:Zy,normalmap_pars_fragment:Qy,clearcoat_normal_fragment_begin:Jy,clearcoat_normal_fragment_maps:eS,clearcoat_pars_fragment:tS,iridescence_pars_fragment:nS,opaque_fragment:iS,packing:rS,premultiplied_alpha_fragment:sS,project_vertex:aS,dithering_fragment:oS,dithering_pars_fragment:lS,roughnessmap_fragment:uS,roughnessmap_pars_fragment:cS,shadowmap_pars_fragment:fS,shadowmap_pars_vertex:dS,shadowmap_vertex:hS,shadowmask_pars_fragment:pS,skinbase_vertex:mS,skinning_pars_vertex:xS,skinning_vertex:gS,skinnormal_vertex:vS,specularmap_fragment:_S,specularmap_pars_fragment:yS,tonemapping_fragment:SS,tonemapping_pars_fragment:MS,transmission_fragment:ES,transmission_pars_fragment:wS,uv_pars_fragment:TS,uv_pars_vertex:bS,uv_vertex:AS,worldpos_vertex:CS,background_vert:RS,background_frag:PS,backgroundCube_vert:LS,backgroundCube_frag:DS,cube_vert:US,cube_frag:IS,depth_vert:NS,depth_frag:FS,distanceRGBA_vert:OS,distanceRGBA_frag:kS,equirect_vert:BS,equirect_frag:zS,linedashed_vert:VS,linedashed_frag:HS,meshbasic_vert:GS,meshbasic_frag:WS,meshlambert_vert:XS,meshlambert_frag:jS,meshmatcap_vert:YS,meshmatcap_frag:qS,meshnormal_vert:$S,meshnormal_frag:KS,meshphong_vert:ZS,meshphong_frag:QS,meshphysical_vert:JS,meshphysical_frag:eM,meshtoon_vert:tM,meshtoon_frag:nM,points_vert:iM,points_frag:rM,shadow_vert:sM,shadow_frag:aM,sprite_vert:oM,sprite_frag:lM},Pe={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ct}},envmap:{envMap:{value:null},envMapRotation:{value:new Ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ct},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0},uvTransform:{value:new Ct}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}}},gr={basic:{uniforms:pi([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:Lt.meshbasic_vert,fragmentShader:Lt.meshbasic_frag},lambert:{uniforms:pi([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new xt(0)}}]),vertexShader:Lt.meshlambert_vert,fragmentShader:Lt.meshlambert_frag},phong:{uniforms:pi([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30}}]),vertexShader:Lt.meshphong_vert,fragmentShader:Lt.meshphong_frag},standard:{uniforms:pi([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag},toon:{uniforms:pi([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new xt(0)}}]),vertexShader:Lt.meshtoon_vert,fragmentShader:Lt.meshtoon_frag},matcap:{uniforms:pi([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:Lt.meshmatcap_vert,fragmentShader:Lt.meshmatcap_frag},points:{uniforms:pi([Pe.points,Pe.fog]),vertexShader:Lt.points_vert,fragmentShader:Lt.points_frag},dashed:{uniforms:pi([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lt.linedashed_vert,fragmentShader:Lt.linedashed_frag},depth:{uniforms:pi([Pe.common,Pe.displacementmap]),vertexShader:Lt.depth_vert,fragmentShader:Lt.depth_frag},normal:{uniforms:pi([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:Lt.meshnormal_vert,fragmentShader:Lt.meshnormal_frag},sprite:{uniforms:pi([Pe.sprite,Pe.fog]),vertexShader:Lt.sprite_vert,fragmentShader:Lt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lt.background_vert,fragmentShader:Lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ct}},vertexShader:Lt.backgroundCube_vert,fragmentShader:Lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lt.cube_vert,fragmentShader:Lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lt.equirect_vert,fragmentShader:Lt.equirect_frag},distanceRGBA:{uniforms:pi([Pe.common,Pe.displacementmap,{referencePosition:{value:new ie},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Lt.distanceRGBA_vert,fragmentShader:Lt.distanceRGBA_frag},shadow:{uniforms:pi([Pe.lights,Pe.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:Lt.shadow_vert,fragmentShader:Lt.shadow_frag}};gr.physical={uniforms:pi([gr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ct},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ct},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ct},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ct},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ct},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ct}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag};const au={r:0,b:0,g:0},Fs=new Mr,uM=new dn;function cM(s,e,t,r,o,l,c){const d=new xt(0);let h=l===!0?0:1,m,x,g=null,_=0,S=null;function w(D){let U=D.isScene===!0?D.background:null;return U&&U.isTexture&&(U=(D.backgroundBlurriness>0?t:e).get(U)),U}function b(D){let U=!1;const V=w(D);V===null?v(d,h):V&&V.isColor&&(v(V,1),U=!0);const P=s.xr.getEnvironmentBlendMode();P==="additive"?r.buffers.color.setClear(0,0,0,1,c):P==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,c),(s.autoClear||U)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(D,U){const V=w(U);V&&(V.isCubeTexture||V.mapping===_u)?(x===void 0&&(x=new Mi(new gs(1,1,1),new Vn({name:"BackgroundCubeMaterial",uniforms:Ba(gr.backgroundCube.uniforms),vertexShader:gr.backgroundCube.vertexShader,fragmentShader:gr.backgroundCube.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),x.geometry.deleteAttribute("normal"),x.geometry.deleteAttribute("uv"),x.onBeforeRender=function(P,O,q){this.matrixWorld.copyPosition(q.matrixWorld)},Object.defineProperty(x.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(x)),Fs.copy(U.backgroundRotation),Fs.x*=-1,Fs.y*=-1,Fs.z*=-1,V.isCubeTexture&&V.isRenderTargetTexture===!1&&(Fs.y*=-1,Fs.z*=-1),x.material.uniforms.envMap.value=V,x.material.uniforms.flipEnvMap.value=V.isCubeTexture&&V.isRenderTargetTexture===!1?-1:1,x.material.uniforms.backgroundBlurriness.value=U.backgroundBlurriness,x.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,x.material.uniforms.backgroundRotation.value.setFromMatrix4(uM.makeRotationFromEuler(Fs)),x.material.toneMapped=Wt.getTransfer(V.colorSpace)!==Kt,(g!==V||_!==V.version||S!==s.toneMapping)&&(x.material.needsUpdate=!0,g=V,_=V.version,S=s.toneMapping),x.layers.enableAll(),D.unshift(x,x.geometry,x.material,0,0,null)):V&&V.isTexture&&(m===void 0&&(m=new Mi(new Oo(2,2),new Vn({name:"BackgroundMaterial",uniforms:Ba(gr.background.uniforms),vertexShader:gr.background.vertexShader,fragmentShader:gr.background.fragmentShader,side:vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(m)),m.material.uniforms.t2D.value=V,m.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,m.material.toneMapped=Wt.getTransfer(V.colorSpace)!==Kt,V.matrixAutoUpdate===!0&&V.updateMatrix(),m.material.uniforms.uvTransform.value.copy(V.matrix),(g!==V||_!==V.version||S!==s.toneMapping)&&(m.material.needsUpdate=!0,g=V,_=V.version,S=s.toneMapping),m.layers.enableAll(),D.unshift(m,m.geometry,m.material,0,0,null))}function v(D,U){D.getRGB(au,N0(s)),r.buffers.color.setClear(au.r,au.g,au.b,U,c)}function I(){x!==void 0&&(x.geometry.dispose(),x.material.dispose(),x=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return d},setClearColor:function(D,U=1){d.set(D),h=U,v(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(D){h=D,v(d,h)},render:b,addToRenderList:y,dispose:I}}function fM(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},o=_(null);let l=o,c=!1;function d(A,z,Y,J,ce){let de=!1;const he=g(J,Y,z);l!==he&&(l=he,m(l.object)),de=S(A,J,Y,ce),de&&w(A,J,Y,ce),ce!==null&&e.update(ce,s.ELEMENT_ARRAY_BUFFER),(de||c)&&(c=!1,U(A,z,Y,J),ce!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(ce).buffer))}function h(){return s.createVertexArray()}function m(A){return s.bindVertexArray(A)}function x(A){return s.deleteVertexArray(A)}function g(A,z,Y){const J=Y.wireframe===!0;let ce=r[A.id];ce===void 0&&(ce={},r[A.id]=ce);let de=ce[z.id];de===void 0&&(de={},ce[z.id]=de);let he=de[J];return he===void 0&&(he=_(h()),de[J]=he),he}function _(A){const z=[],Y=[],J=[];for(let ce=0;ce<t;ce++)z[ce]=0,Y[ce]=0,J[ce]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:Y,attributeDivisors:J,object:A,attributes:{},index:null}}function S(A,z,Y,J){const ce=l.attributes,de=z.attributes;let he=0;const me=Y.getAttributes();for(const H in me)if(me[H].location>=0){const ne=ce[H];let N=de[H];if(N===void 0&&(H==="instanceMatrix"&&A.instanceMatrix&&(N=A.instanceMatrix),H==="instanceColor"&&A.instanceColor&&(N=A.instanceColor)),ne===void 0||ne.attribute!==N||N&&ne.data!==N.data)return!0;he++}return l.attributesNum!==he||l.index!==J}function w(A,z,Y,J){const ce={},de=z.attributes;let he=0;const me=Y.getAttributes();for(const H in me)if(me[H].location>=0){let ne=de[H];ne===void 0&&(H==="instanceMatrix"&&A.instanceMatrix&&(ne=A.instanceMatrix),H==="instanceColor"&&A.instanceColor&&(ne=A.instanceColor));const N={};N.attribute=ne,ne&&ne.data&&(N.data=ne.data),ce[H]=N,he++}l.attributes=ce,l.attributesNum=he,l.index=J}function b(){const A=l.newAttributes;for(let z=0,Y=A.length;z<Y;z++)A[z]=0}function y(A){v(A,0)}function v(A,z){const Y=l.newAttributes,J=l.enabledAttributes,ce=l.attributeDivisors;Y[A]=1,J[A]===0&&(s.enableVertexAttribArray(A),J[A]=1),ce[A]!==z&&(s.vertexAttribDivisor(A,z),ce[A]=z)}function I(){const A=l.newAttributes,z=l.enabledAttributes;for(let Y=0,J=z.length;Y<J;Y++)z[Y]!==A[Y]&&(s.disableVertexAttribArray(Y),z[Y]=0)}function D(A,z,Y,J,ce,de,he){he===!0?s.vertexAttribIPointer(A,z,Y,ce,de):s.vertexAttribPointer(A,z,Y,J,ce,de)}function U(A,z,Y,J){b();const ce=J.attributes,de=Y.getAttributes(),he=z.defaultAttributeValues;for(const me in de){const H=de[me];if(H.location>=0){let oe=ce[me];if(oe===void 0&&(me==="instanceMatrix"&&A.instanceMatrix&&(oe=A.instanceMatrix),me==="instanceColor"&&A.instanceColor&&(oe=A.instanceColor)),oe!==void 0){const ne=oe.normalized,N=oe.itemSize,se=e.get(oe);if(se===void 0)continue;const Ie=se.buffer,ze=se.type,Ge=se.bytesPerElement,ee=ze===s.INT||ze===s.UNSIGNED_INT||oe.gpuType===Rd;if(oe.isInterleavedBufferAttribute){const ue=oe.data,Se=ue.stride,Ne=oe.offset;if(ue.isInstancedInterleavedBuffer){for(let Fe=0;Fe<H.locationSize;Fe++)v(H.location+Fe,ue.meshPerAttribute);A.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Fe=0;Fe<H.locationSize;Fe++)y(H.location+Fe);s.bindBuffer(s.ARRAY_BUFFER,Ie);for(let Fe=0;Fe<H.locationSize;Fe++)D(H.location+Fe,N/H.locationSize,ze,ne,Se*Ge,(Ne+N/H.locationSize*Fe)*Ge,ee)}else{if(oe.isInstancedBufferAttribute){for(let ue=0;ue<H.locationSize;ue++)v(H.location+ue,oe.meshPerAttribute);A.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let ue=0;ue<H.locationSize;ue++)y(H.location+ue);s.bindBuffer(s.ARRAY_BUFFER,Ie);for(let ue=0;ue<H.locationSize;ue++)D(H.location+ue,N/H.locationSize,ze,ne,N*Ge,N/H.locationSize*ue*Ge,ee)}}else if(he!==void 0){const ne=he[me];if(ne!==void 0)switch(ne.length){case 2:s.vertexAttrib2fv(H.location,ne);break;case 3:s.vertexAttrib3fv(H.location,ne);break;case 4:s.vertexAttrib4fv(H.location,ne);break;default:s.vertexAttrib1fv(H.location,ne)}}}}I()}function V(){q();for(const A in r){const z=r[A];for(const Y in z){const J=z[Y];for(const ce in J)x(J[ce].object),delete J[ce];delete z[Y]}delete r[A]}}function P(A){if(r[A.id]===void 0)return;const z=r[A.id];for(const Y in z){const J=z[Y];for(const ce in J)x(J[ce].object),delete J[ce];delete z[Y]}delete r[A.id]}function O(A){for(const z in r){const Y=r[z];if(Y[A.id]===void 0)continue;const J=Y[A.id];for(const ce in J)x(J[ce].object),delete J[ce];delete Y[A.id]}}function q(){C(),c=!0,l!==o&&(l=o,m(l.object))}function C(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:d,reset:q,resetDefaultState:C,dispose:V,releaseStatesOfGeometry:P,releaseStatesOfProgram:O,initAttributes:b,enableAttribute:y,disableUnusedAttributes:I}}function dM(s,e,t){let r;function o(m){r=m}function l(m,x){s.drawArrays(r,m,x),t.update(x,r,1)}function c(m,x,g){g!==0&&(s.drawArraysInstanced(r,m,x,g),t.update(x,r,g))}function d(m,x,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,x,0,g);let S=0;for(let w=0;w<g;w++)S+=x[w];t.update(S,r,1)}function h(m,x,g,_){if(g===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let w=0;w<m.length;w++)c(m[w],x[w],_[w]);else{S.multiDrawArraysInstancedWEBGL(r,m,0,x,0,_,0,g);let w=0;for(let b=0;b<g;b++)w+=x[b]*_[b];t.update(w,r,1)}}this.setMode=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function hM(s,e,t,r){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const O=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function c(O){return!(O!==cr&&r.convert(O)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(O){const q=O===yr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==Sr&&r.convert(O)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==Gr&&!q)}function h(O){if(O==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=t.precision!==void 0?t.precision:"highp";const x=h(m);x!==m&&(Tt("WebGLRenderer:",m,"not supported, using",x,"instead."),m=x);const g=t.logarithmicDepthBuffer===!0,_=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),S=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_TEXTURE_SIZE),y=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),v=s.getParameter(s.MAX_VERTEX_ATTRIBS),I=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),D=s.getParameter(s.MAX_VARYING_VECTORS),U=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),V=w>0,P=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:h,textureFormatReadable:c,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:g,reversedDepthBuffer:_,maxTextures:S,maxVertexTextures:w,maxTextureSize:b,maxCubemapSize:y,maxAttributes:v,maxVertexUniforms:I,maxVaryings:D,maxFragmentUniforms:U,vertexTextures:V,maxSamples:P}}function pM(s){const e=this;let t=null,r=0,o=!1,l=!1;const c=new Bs,d=new Ct,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(g,_){const S=g.length!==0||_||r!==0||o;return o=_,r=g.length,S},this.beginShadows=function(){l=!0,x(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(g,_){t=x(g,_,0)},this.setState=function(g,_,S){const w=g.clippingPlanes,b=g.clipIntersection,y=g.clipShadows,v=s.get(g);if(!o||w===null||w.length===0||l&&!y)l?x(null):m();else{const I=l?0:r,D=I*4;let U=v.clippingState||null;h.value=U,U=x(w,_,D,S);for(let V=0;V!==D;++V)U[V]=t[V];v.clippingState=U,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=I}};function m(){h.value!==t&&(h.value=t,h.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function x(g,_,S,w){const b=g!==null?g.length:0;let y=null;if(b!==0){if(y=h.value,w!==!0||y===null){const v=S+b*4,I=_.matrixWorldInverse;d.getNormalMatrix(I),(y===null||y.length<v)&&(y=new Float32Array(v));for(let D=0,U=S;D!==b;++D,U+=4)c.copy(g[D]).applyMatrix4(I,d),c.normal.toArray(y,U),y[U+3]=c.constant}h.value=y,h.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,y}}function mM(s){let e=new WeakMap;function t(c,d){return d===Xf?c.mapping=Fa:d===jf&&(c.mapping=Oa),c}function r(c){if(c&&c.isTexture){const d=c.mapping;if(d===Xf||d===jf)if(e.has(c)){const h=e.get(c).texture;return t(h,c.mapping)}else{const h=c.image;if(h&&h.height>0){const m=new a_(h.height);return m.fromEquirectangularTexture(s,c),e.set(c,m),c.addEventListener("dispose",o),t(m.texture,c.mapping)}else return null}}return c}function o(c){const d=c.target;d.removeEventListener("dispose",o);const h=e.get(d);h!==void 0&&(e.delete(d),h.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}const ms=4,Gm=[.125,.215,.35,.446,.526,.582],Vs=20,xM=256,wo=new Gd,Wm=new xt;let Rf=null,Pf=0,Lf=0,Df=!1;const gM=new ie;class Xm{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,r=.1,o=100,l={}){const{size:c=256,position:d=gM}=l;Rf=this._renderer.getRenderTarget(),Pf=this._renderer.getActiveCubeFace(),Lf=this._renderer.getActiveMipmapLevel(),Df=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(c);const h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,r,o,h,d),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ym(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Rf,Pf,Lf),this._renderer.xr.enabled=Df,e.scissorTest=!1,Da(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Fa||e.mapping===Oa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Rf=this._renderer.getRenderTarget(),Pf=this._renderer.getActiveCubeFace(),Lf=this._renderer.getActiveMipmapLevel(),Df=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:Gi,minFilter:Gi,generateMipmaps:!1,type:yr,format:cr,colorSpace:ka,depthBuffer:!1},o=jm(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jm(e,t,r);const{_lodMax:l}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=vM(l)),this._blurMaterial=yM(l,e,t),this._ggxMaterial=_M(l,e,t)}return o}_compileMaterial(e){const t=new Mi(new ai,e);this._renderer.compile(t,wo)}_sceneToCubeUV(e,t,r,o,l){const h=new Vi(90,1,t,r),m=[1,-1,1,1,1,1],x=[1,1,1,-1,-1,-1],g=this._renderer,_=g.autoClear,S=g.toneMapping;g.getClearColor(Wm),g.toneMapping=xs,g.autoClear=!1,g.state.buffers.depth.getReversed()&&(g.setRenderTarget(o),g.clearDepth(),g.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Mi(new gs,new kd({name:"PMREM.Background",side:Ei,depthWrite:!1,depthTest:!1})));const b=this._backgroundBox,y=b.material;let v=!1;const I=e.background;I?I.isColor&&(y.color.copy(I),e.background=null,v=!0):(y.color.copy(Wm),v=!0);for(let D=0;D<6;D++){const U=D%3;U===0?(h.up.set(0,m[D],0),h.position.set(l.x,l.y,l.z),h.lookAt(l.x+x[D],l.y,l.z)):U===1?(h.up.set(0,0,m[D]),h.position.set(l.x,l.y,l.z),h.lookAt(l.x,l.y+x[D],l.z)):(h.up.set(0,m[D],0),h.position.set(l.x,l.y,l.z),h.lookAt(l.x,l.y,l.z+x[D]));const V=this._cubeSize;Da(o,U*V,D>2?V:0,V,V),g.setRenderTarget(o),v&&g.render(b,h),g.render(e,h)}g.toneMapping=S,g.autoClear=_,e.background=I}_textureToCubeUV(e,t){const r=this._renderer,o=e.mapping===Fa||e.mapping===Oa;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=qm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ym());const l=o?this._cubemapMaterial:this._equirectMaterial,c=this._lodMeshes[0];c.material=l;const d=l.uniforms;d.envMap.value=e;const h=this._cubeSize;Da(t,0,0,3*h,2*h),r.setRenderTarget(t),r.render(c,wo)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const o=this._lodMeshes.length;for(let l=1;l<o;l++)this._applyGGXFilter(e,l-1,l);t.autoClear=r}_applyGGXFilter(e,t,r){const o=this._renderer,l=this._pingPongRenderTarget,c=this._ggxMaterial,d=this._lodMeshes[r];d.material=c;const h=c.uniforms,m=r/(this._lodMeshes.length-1),x=t/(this._lodMeshes.length-1),g=Math.sqrt(m*m-x*x),_=.05+m*.95,S=g*_,{_lodMax:w}=this,b=this._sizeLods[r],y=3*b*(r>w-ms?r-w+ms:0),v=4*(this._cubeSize-b);h.envMap.value=e.texture,h.roughness.value=S,h.mipInt.value=w-t,Da(l,y,v,3*b,2*b),o.setRenderTarget(l),o.render(d,wo),h.envMap.value=l.texture,h.roughness.value=0,h.mipInt.value=w-r,Da(e,y,v,3*b,2*b),o.setRenderTarget(e),o.render(d,wo)}_blur(e,t,r,o,l){const c=this._pingPongRenderTarget;this._halfBlur(e,c,t,r,o,"latitudinal",l),this._halfBlur(c,e,r,r,o,"longitudinal",l)}_halfBlur(e,t,r,o,l,c,d){const h=this._renderer,m=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&yn("blur direction must be either latitudinal or longitudinal!");const x=3,g=this._lodMeshes[o];g.material=m;const _=m.uniforms,S=this._sizeLods[r]-1,w=isFinite(l)?Math.PI/(2*S):2*Math.PI/(2*Vs-1),b=l/w,y=isFinite(l)?1+Math.floor(x*b):Vs;y>Vs&&Tt(`sigmaRadians, ${l}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Vs}`);const v=[];let I=0;for(let O=0;O<Vs;++O){const q=O/b,C=Math.exp(-q*q/2);v.push(C),O===0?I+=C:O<y&&(I+=2*C)}for(let O=0;O<v.length;O++)v[O]=v[O]/I;_.envMap.value=e.texture,_.samples.value=y,_.weights.value=v,_.latitudinal.value=c==="latitudinal",d&&(_.poleAxis.value=d);const{_lodMax:D}=this;_.dTheta.value=w,_.mipInt.value=D-r;const U=this._sizeLods[o],V=3*U*(o>D-ms?o-D+ms:0),P=4*(this._cubeSize-U);Da(t,V,P,3*U,2*U),h.setRenderTarget(t),h.render(g,wo)}}function vM(s){const e=[],t=[],r=[];let o=s;const l=s-ms+1+Gm.length;for(let c=0;c<l;c++){const d=Math.pow(2,o);e.push(d);let h=1/d;c>s-ms?h=Gm[c-s+ms-1]:c===0&&(h=0),t.push(h);const m=1/(d-2),x=-m,g=1+m,_=[x,x,g,x,g,g,x,x,g,g,x,g],S=6,w=6,b=3,y=2,v=1,I=new Float32Array(b*w*S),D=new Float32Array(y*w*S),U=new Float32Array(v*w*S);for(let P=0;P<S;P++){const O=P%3*2/3-1,q=P>2?0:-1,C=[O,q,0,O+2/3,q,0,O+2/3,q+1,0,O,q,0,O+2/3,q+1,0,O,q+1,0];I.set(C,b*w*P),D.set(_,y*w*P);const A=[P,P,P,P,P,P];U.set(A,v*w*P)}const V=new ai;V.setAttribute("position",new _n(I,b)),V.setAttribute("uv",new _n(D,y)),V.setAttribute("faceIndex",new _n(U,v)),r.push(new Mi(V,null)),o>ms&&o--}return{lodMeshes:r,sizeLods:e,sigmas:t}}function jm(s,e,t){const r=new fr(s,e,t);return r.texture.mapping=_u,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Da(s,e,t,r,o){s.viewport.set(e,t,r,o),s.scissor.set(e,t,r,o)}function _M(s,e,t){return new Vn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:xM,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Su(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:_r,depthTest:!1,depthWrite:!1})}function yM(s,e,t){const r=new Float32Array(Vs),o=new ie(0,1,0);return new Vn({name:"SphericalGaussianBlur",defines:{n:Vs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Su(),fragmentShader:`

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
		`,blending:_r,depthTest:!1,depthWrite:!1})}function Ym(){return new Vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Su(),fragmentShader:`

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
		`,blending:_r,depthTest:!1,depthWrite:!1})}function qm(){return new Vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_r,depthTest:!1,depthWrite:!1})}function Su(){return`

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
	`}function SM(s){let e=new WeakMap,t=null;function r(d){if(d&&d.isTexture){const h=d.mapping,m=h===Xf||h===jf,x=h===Fa||h===Oa;if(m||x){let g=e.get(d);const _=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return t===null&&(t=new Xm(s)),g=m?t.fromEquirectangular(d,g):t.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{const S=d.image;return m&&S&&S.height>0||x&&S&&o(S)?(t===null&&(t=new Xm(s)),g=m?t.fromEquirectangular(d):t.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",l),g.texture):null}}}return d}function o(d){let h=0;const m=6;for(let x=0;x<m;x++)d[x]!==void 0&&h++;return h===m}function l(d){const h=d.target;h.removeEventListener("dispose",l);const m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function c(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:c}}function MM(s){const e={};function t(r){if(e[r]!==void 0)return e[r];const o=s.getExtension(r);return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&Uo("WebGLRenderer: "+r+" extension not supported."),o}}}function EM(s,e,t,r){const o={},l=new WeakMap;function c(g){const _=g.target;_.index!==null&&e.remove(_.index);for(const w in _.attributes)e.remove(_.attributes[w]);_.removeEventListener("dispose",c),delete o[_.id];const S=l.get(_);S&&(e.remove(S),l.delete(_)),r.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function d(g,_){return o[_.id]===!0||(_.addEventListener("dispose",c),o[_.id]=!0,t.memory.geometries++),_}function h(g){const _=g.attributes;for(const S in _)e.update(_[S],s.ARRAY_BUFFER)}function m(g){const _=[],S=g.index,w=g.attributes.position;let b=0;if(S!==null){const I=S.array;b=S.version;for(let D=0,U=I.length;D<U;D+=3){const V=I[D+0],P=I[D+1],O=I[D+2];_.push(V,P,P,O,O,V)}}else if(w!==void 0){const I=w.array;b=w.version;for(let D=0,U=I.length/3-1;D<U;D+=3){const V=D+0,P=D+1,O=D+2;_.push(V,P,P,O,O,V)}}else return;const y=new(C0(_)?I0:U0)(_,1);y.version=b;const v=l.get(g);v&&e.remove(v),l.set(g,y)}function x(g){const _=l.get(g);if(_){const S=g.index;S!==null&&_.version<S.version&&m(g)}else m(g);return l.get(g)}return{get:d,update:h,getWireframeAttribute:x}}function wM(s,e,t){let r;function o(_){r=_}let l,c;function d(_){l=_.type,c=_.bytesPerElement}function h(_,S){s.drawElements(r,S,l,_*c),t.update(S,r,1)}function m(_,S,w){w!==0&&(s.drawElementsInstanced(r,S,l,_*c,w),t.update(S,r,w))}function x(_,S,w){if(w===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,S,0,l,_,0,w);let y=0;for(let v=0;v<w;v++)y+=S[v];t.update(y,r,1)}function g(_,S,w,b){if(w===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let v=0;v<_.length;v++)m(_[v]/c,S[v],b[v]);else{y.multiDrawElementsInstancedWEBGL(r,S,0,l,_,0,b,0,w);let v=0;for(let I=0;I<w;I++)v+=S[I]*b[I];t.update(v,r,1)}}this.setMode=o,this.setIndex=d,this.render=h,this.renderInstances=m,this.renderMultiDraw=x,this.renderMultiDrawInstances=g}function TM(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,c,d){switch(t.calls++,c){case s.TRIANGLES:t.triangles+=d*(l/3);break;case s.LINES:t.lines+=d*(l/2);break;case s.LINE_STRIP:t.lines+=d*(l-1);break;case s.LINE_LOOP:t.lines+=d*l;break;case s.POINTS:t.points+=d*l;break;default:yn("WebGLInfo: Unknown draw mode:",c);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function bM(s,e,t){const r=new WeakMap,o=new Sn;function l(c,d,h){const m=c.morphTargetInfluences,x=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=x!==void 0?x.length:0;let _=r.get(d);if(_===void 0||_.count!==g){let A=function(){q.dispose(),r.delete(d),d.removeEventListener("dispose",A)};var S=A;_!==void 0&&_.texture.dispose();const w=d.morphAttributes.position!==void 0,b=d.morphAttributes.normal!==void 0,y=d.morphAttributes.color!==void 0,v=d.morphAttributes.position||[],I=d.morphAttributes.normal||[],D=d.morphAttributes.color||[];let U=0;w===!0&&(U=1),b===!0&&(U=2),y===!0&&(U=3);let V=d.attributes.position.count*U,P=1;V>e.maxTextureSize&&(P=Math.ceil(V/e.maxTextureSize),V=e.maxTextureSize);const O=new Float32Array(V*P*4*g),q=new R0(O,V,P,g);q.type=Gr,q.needsUpdate=!0;const C=U*4;for(let z=0;z<g;z++){const Y=v[z],J=I[z],ce=D[z],de=V*P*4*z;for(let he=0;he<Y.count;he++){const me=he*C;w===!0&&(o.fromBufferAttribute(Y,he),O[de+me+0]=o.x,O[de+me+1]=o.y,O[de+me+2]=o.z,O[de+me+3]=0),b===!0&&(o.fromBufferAttribute(J,he),O[de+me+4]=o.x,O[de+me+5]=o.y,O[de+me+6]=o.z,O[de+me+7]=0),y===!0&&(o.fromBufferAttribute(ce,he),O[de+me+8]=o.x,O[de+me+9]=o.y,O[de+me+10]=o.z,O[de+me+11]=ce.itemSize===4?o.w:1)}}_={count:g,texture:q,size:new ht(V,P)},r.set(d,_),d.addEventListener("dispose",A)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)h.getUniforms().setValue(s,"morphTexture",c.morphTexture,t);else{let w=0;for(let y=0;y<m.length;y++)w+=m[y];const b=d.morphTargetsRelative?1:1-w;h.getUniforms().setValue(s,"morphTargetBaseInfluence",b),h.getUniforms().setValue(s,"morphTargetInfluences",m)}h.getUniforms().setValue(s,"morphTargetsTexture",_.texture,t),h.getUniforms().setValue(s,"morphTargetsTextureSize",_.size)}return{update:l}}function AM(s,e,t,r){let o=new WeakMap;function l(h){const m=r.render.frame,x=h.geometry,g=e.get(h,x);if(o.get(g)!==m&&(e.update(g),o.set(g,m)),h.isInstancedMesh&&(h.hasEventListener("dispose",d)===!1&&h.addEventListener("dispose",d),o.get(h)!==m&&(t.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,s.ARRAY_BUFFER),o.set(h,m))),h.isSkinnedMesh){const _=h.skeleton;o.get(_)!==m&&(_.update(),o.set(_,m))}return g}function c(){o=new WeakMap}function d(h){const m=h.target;m.removeEventListener("dispose",d),t.remove(m.instanceMatrix),m.instanceColor!==null&&t.remove(m.instanceColor)}return{update:l,dispose:c}}const W0=new $n,$m=new z0(1,1),X0=new R0,j0=new Wv,Y0=new O0,Km=[],Zm=[],Qm=new Float32Array(16),Jm=new Float32Array(9),e0=new Float32Array(4);function Ha(s,e,t){const r=s[0];if(r<=0||r>0)return s;const o=e*t;let l=Km[o];if(l===void 0&&(l=new Float32Array(o),Km[o]=l),e!==0){r.toArray(l,0);for(let c=1,d=0;c!==e;++c)d+=t,s[c].toArray(l,d)}return l}function Un(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function In(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function Mu(s,e){let t=Zm[e];t===void 0&&(t=new Int32Array(e),Zm[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function CM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function RM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Un(t,e))return;s.uniform2fv(this.addr,e),In(t,e)}}function PM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Un(t,e))return;s.uniform3fv(this.addr,e),In(t,e)}}function LM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Un(t,e))return;s.uniform4fv(this.addr,e),In(t,e)}}function DM(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(Un(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),In(t,e)}else{if(Un(t,r))return;e0.set(r),s.uniformMatrix2fv(this.addr,!1,e0),In(t,r)}}function UM(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(Un(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),In(t,e)}else{if(Un(t,r))return;Jm.set(r),s.uniformMatrix3fv(this.addr,!1,Jm),In(t,r)}}function IM(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(Un(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),In(t,e)}else{if(Un(t,r))return;Qm.set(r),s.uniformMatrix4fv(this.addr,!1,Qm),In(t,r)}}function NM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function FM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Un(t,e))return;s.uniform2iv(this.addr,e),In(t,e)}}function OM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Un(t,e))return;s.uniform3iv(this.addr,e),In(t,e)}}function kM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Un(t,e))return;s.uniform4iv(this.addr,e),In(t,e)}}function BM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function zM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Un(t,e))return;s.uniform2uiv(this.addr,e),In(t,e)}}function VM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Un(t,e))return;s.uniform3uiv(this.addr,e),In(t,e)}}function HM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Un(t,e))return;s.uniform4uiv(this.addr,e),In(t,e)}}function GM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let l;this.type===s.SAMPLER_2D_SHADOW?($m.compareFunction=A0,l=$m):l=W0,t.setTexture2D(e||l,o)}function WM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||j0,o)}function XM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTextureCube(e||Y0,o)}function jM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||X0,o)}function YM(s){switch(s){case 5126:return CM;case 35664:return RM;case 35665:return PM;case 35666:return LM;case 35674:return DM;case 35675:return UM;case 35676:return IM;case 5124:case 35670:return NM;case 35667:case 35671:return FM;case 35668:case 35672:return OM;case 35669:case 35673:return kM;case 5125:return BM;case 36294:return zM;case 36295:return VM;case 36296:return HM;case 35678:case 36198:case 36298:case 36306:case 35682:return GM;case 35679:case 36299:case 36307:return WM;case 35680:case 36300:case 36308:case 36293:return XM;case 36289:case 36303:case 36311:case 36292:return jM}}function qM(s,e){s.uniform1fv(this.addr,e)}function $M(s,e){const t=Ha(e,this.size,2);s.uniform2fv(this.addr,t)}function KM(s,e){const t=Ha(e,this.size,3);s.uniform3fv(this.addr,t)}function ZM(s,e){const t=Ha(e,this.size,4);s.uniform4fv(this.addr,t)}function QM(s,e){const t=Ha(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function JM(s,e){const t=Ha(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function e1(s,e){const t=Ha(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function t1(s,e){s.uniform1iv(this.addr,e)}function n1(s,e){s.uniform2iv(this.addr,e)}function i1(s,e){s.uniform3iv(this.addr,e)}function r1(s,e){s.uniform4iv(this.addr,e)}function s1(s,e){s.uniform1uiv(this.addr,e)}function a1(s,e){s.uniform2uiv(this.addr,e)}function o1(s,e){s.uniform3uiv(this.addr,e)}function l1(s,e){s.uniform4uiv(this.addr,e)}function u1(s,e,t){const r=this.cache,o=e.length,l=Mu(t,o);Un(r,l)||(s.uniform1iv(this.addr,l),In(r,l));for(let c=0;c!==o;++c)t.setTexture2D(e[c]||W0,l[c])}function c1(s,e,t){const r=this.cache,o=e.length,l=Mu(t,o);Un(r,l)||(s.uniform1iv(this.addr,l),In(r,l));for(let c=0;c!==o;++c)t.setTexture3D(e[c]||j0,l[c])}function f1(s,e,t){const r=this.cache,o=e.length,l=Mu(t,o);Un(r,l)||(s.uniform1iv(this.addr,l),In(r,l));for(let c=0;c!==o;++c)t.setTextureCube(e[c]||Y0,l[c])}function d1(s,e,t){const r=this.cache,o=e.length,l=Mu(t,o);Un(r,l)||(s.uniform1iv(this.addr,l),In(r,l));for(let c=0;c!==o;++c)t.setTexture2DArray(e[c]||X0,l[c])}function h1(s){switch(s){case 5126:return qM;case 35664:return $M;case 35665:return KM;case 35666:return ZM;case 35674:return QM;case 35675:return JM;case 35676:return e1;case 5124:case 35670:return t1;case 35667:case 35671:return n1;case 35668:case 35672:return i1;case 35669:case 35673:return r1;case 5125:return s1;case 36294:return a1;case 36295:return o1;case 36296:return l1;case 35678:case 36198:case 36298:case 36306:case 35682:return u1;case 35679:case 36299:case 36307:return c1;case 35680:case 36300:case 36308:case 36293:return f1;case 36289:case 36303:case 36311:case 36292:return d1}}class p1{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=YM(t.type)}}class m1{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=h1(t.type)}}class x1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let l=0,c=o.length;l!==c;++l){const d=o[l];d.setValue(e,t[d.id],r)}}}const Uf=/(\w+)(\])?(\[|\.)?/g;function t0(s,e){s.seq.push(e),s.map[e.id]=e}function g1(s,e,t){const r=s.name,o=r.length;for(Uf.lastIndex=0;;){const l=Uf.exec(r),c=Uf.lastIndex;let d=l[1];const h=l[2]==="]",m=l[3];if(h&&(d=d|0),m===void 0||m==="["&&c+2===o){t0(t,m===void 0?new p1(d,s,e):new m1(d,s,e));break}else{let g=t.map[d];g===void 0&&(g=new x1(d),t0(t,g)),t=g}}}class du{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<r;++o){const l=e.getActiveUniform(t,o),c=e.getUniformLocation(t,l.name);g1(l,c,this)}}setValue(e,t,r,o){const l=this.map[t];l!==void 0&&l.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let l=0,c=t.length;l!==c;++l){const d=t[l],h=r[d.id];h.needsUpdate!==!1&&d.setValue(e,h.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,l=e.length;o!==l;++o){const c=e[o];c.id in t&&r.push(c)}return r}}function n0(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const v1=37297;let _1=0;function y1(s,e){const t=s.split(`
`),r=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let c=o;c<l;c++){const d=c+1;r.push(`${d===e?">":" "} ${d}: ${t[c]}`)}return r.join(`
`)}const i0=new Ct;function S1(s){Wt._getMatrix(i0,Wt.workingColorSpace,s);const e=`mat3( ${i0.elements.map(t=>t.toFixed(4))} )`;switch(Wt.getTransfer(s)){case pu:return[e,"LinearTransferOETF"];case Kt:return[e,"sRGBTransferOETF"];default:return Tt("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function r0(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),l=(s.getShaderInfoLog(e)||"").trim();if(r&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const d=parseInt(c[1]);return t.toUpperCase()+`

`+l+`

`+y1(s.getShaderSource(e),d)}else return l}function M1(s,e){const t=S1(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function E1(s,e){let t;switch(e){case iv:t="Linear";break;case rv:t="Reinhard";break;case sv:t="Cineon";break;case av:t="ACESFilmic";break;case lv:t="AgX";break;case uv:t="Neutral";break;case ov:t="Custom";break;default:Tt("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ou=new ie;function w1(){Wt.getLuminanceCoefficients(ou);const s=ou.x.toFixed(4),e=ou.y.toFixed(4),t=ou.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function T1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(To).join(`
`)}function b1(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function A1(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const l=s.getActiveAttrib(e,o),c=l.name;let d=1;l.type===s.FLOAT_MAT2&&(d=2),l.type===s.FLOAT_MAT3&&(d=3),l.type===s.FLOAT_MAT4&&(d=4),t[c]={type:l.type,location:s.getAttribLocation(e,c),locationSize:d}}return t}function To(s){return s!==""}function s0(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function a0(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const C1=/^[ \t]*#include +<([\w\d./]+)>/gm;function bd(s){return s.replace(C1,P1)}const R1=new Map;function P1(s,e){let t=Lt[e];if(t===void 0){const r=R1.get(e);if(r!==void 0)t=Lt[r],Tt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return bd(t)}const L1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function o0(s){return s.replace(L1,D1)}function D1(s,e,t,r){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function l0(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function U1(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===x0?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Fg?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===zr&&(e="SHADOWMAP_TYPE_VSM"),e}function I1(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Fa:case Oa:e="ENVMAP_TYPE_CUBE";break;case _u:e="ENVMAP_TYPE_CUBE_UV";break}return e}function N1(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Oa:e="ENVMAP_MODE_REFRACTION";break}return e}function F1(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case g0:e="ENVMAP_BLENDING_MULTIPLY";break;case tv:e="ENVMAP_BLENDING_MIX";break;case nv:e="ENVMAP_BLENDING_ADD";break}return e}function O1(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function k1(s,e,t,r){const o=s.getContext(),l=t.defines;let c=t.vertexShader,d=t.fragmentShader;const h=U1(t),m=I1(t),x=N1(t),g=F1(t),_=O1(t),S=T1(t),w=b1(l),b=o.createProgram();let y,v,I=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(To).join(`
`),y.length>0&&(y+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(To).join(`
`),v.length>0&&(v+=`
`)):(y=[l0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+x:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(To).join(`
`),v=[l0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.envMap?"#define "+x:"",t.envMap?"#define "+g:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xs?"#define TONE_MAPPING":"",t.toneMapping!==xs?Lt.tonemapping_pars_fragment:"",t.toneMapping!==xs?E1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Lt.colorspace_pars_fragment,M1("linearToOutputTexel",t.outputColorSpace),w1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(To).join(`
`)),c=bd(c),c=s0(c,t),c=a0(c,t),d=bd(d),d=s0(d,t),d=a0(d,t),c=o0(c),d=o0(d),t.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,y=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,v=["#define varying in",t.glslVersion===gm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const D=I+y+c,U=I+v+d,V=n0(o,o.VERTEX_SHADER,D),P=n0(o,o.FRAGMENT_SHADER,U);o.attachShader(b,V),o.attachShader(b,P),t.index0AttributeName!==void 0?o.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(b,0,"position"),o.linkProgram(b);function O(z){if(s.debug.checkShaderErrors){const Y=o.getProgramInfoLog(b)||"",J=o.getShaderInfoLog(V)||"",ce=o.getShaderInfoLog(P)||"",de=Y.trim(),he=J.trim(),me=ce.trim();let H=!0,oe=!0;if(o.getProgramParameter(b,o.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,b,V,P);else{const ne=r0(o,V,"vertex"),N=r0(o,P,"fragment");yn("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(b,o.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+de+`
`+ne+`
`+N)}else de!==""?Tt("WebGLProgram: Program Info Log:",de):(he===""||me==="")&&(oe=!1);oe&&(z.diagnostics={runnable:H,programLog:de,vertexShader:{log:he,prefix:y},fragmentShader:{log:me,prefix:v}})}o.deleteShader(V),o.deleteShader(P),q=new du(o,b),C=A1(o,b)}let q;this.getUniforms=function(){return q===void 0&&O(this),q};let C;this.getAttributes=function(){return C===void 0&&O(this),C};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=o.getProgramParameter(b,v1)),A},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_1++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=V,this.fragmentShader=P,this}let B1=0;class z1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,o=this._getShaderStage(t),l=this._getShaderStage(r),c=this._getShaderCacheForMaterial(e);return c.has(o)===!1&&(c.add(o),o.usedTimes++),c.has(l)===!1&&(c.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new V1(e),t.set(e,r)),r}}class V1{constructor(e){this.id=B1++,this.code=e,this.usedTimes=0}}function H1(s,e,t,r,o,l,c){const d=new L0,h=new z1,m=new Set,x=[],g=o.logarithmicDepthBuffer,_=o.vertexTextures;let S=o.precision;const w={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(C){return m.add(C),C===0?"uv":`uv${C}`}function y(C,A,z,Y,J){const ce=Y.fog,de=J.geometry,he=C.isMeshStandardMaterial?Y.environment:null,me=(C.isMeshStandardMaterial?t:e).get(C.envMap||he),H=me&&me.mapping===_u?me.image.height:null,oe=w[C.type];C.precision!==null&&(S=o.getMaxPrecision(C.precision),S!==C.precision&&Tt("WebGLProgram.getParameters:",C.precision,"not supported, using",S,"instead."));const ne=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,N=ne!==void 0?ne.length:0;let se=0;de.morphAttributes.position!==void 0&&(se=1),de.morphAttributes.normal!==void 0&&(se=2),de.morphAttributes.color!==void 0&&(se=3);let Ie,ze,Ge,ee;if(oe){const wt=gr[oe];Ie=wt.vertexShader,ze=wt.fragmentShader}else Ie=C.vertexShader,ze=C.fragmentShader,h.update(C),Ge=h.getVertexShaderID(C),ee=h.getFragmentShaderID(C);const ue=s.getRenderTarget(),Se=s.state.buffers.depth.getReversed(),Ne=J.isInstancedMesh===!0,Fe=J.isBatchedMesh===!0,yt=!!C.map,ln=!!C.matcap,lt=!!me,Xt=!!C.aoMap,F=!!C.lightMap,gt=!!C.bumpMap,St=!!C.normalMap,It=!!C.displacementMap,De=!!C.emissiveMap,Ot=!!C.metalnessMap,Oe=!!C.roughnessMap,ot=C.anisotropy>0,R=C.clearcoat>0,E=C.dispersion>0,K=C.iridescence>0,xe=C.sheen>0,ge=C.transmission>0,le=ot&&!!C.anisotropyMap,Je=R&&!!C.clearcoatMap,Ae=R&&!!C.clearcoatNormalMap,et=R&&!!C.clearcoatRoughnessMap,$e=K&&!!C.iridescenceMap,_e=K&&!!C.iridescenceThicknessMap,Te=xe&&!!C.sheenColorMap,ut=xe&&!!C.sheenRoughnessMap,rt=!!C.specularMap,Le=!!C.specularColorMap,ct=!!C.specularIntensityMap,k=ge&&!!C.transmissionMap,Re=ge&&!!C.thicknessMap,te=!!C.gradientMap,ae=!!C.alphaMap,pe=C.alphaTest>0,fe=!!C.alphaHash,be=!!C.extensions;let Qe=xs;C.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(Qe=s.toneMapping);const pt={shaderID:oe,shaderType:C.type,shaderName:C.name,vertexShader:Ie,fragmentShader:ze,defines:C.defines,customVertexShaderID:Ge,customFragmentShaderID:ee,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:S,batching:Fe,batchingColor:Fe&&J._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&J.instanceColor!==null,instancingMorph:Ne&&J.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:ue===null?s.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:ka,alphaToCoverage:!!C.alphaToCoverage,map:yt,matcap:ln,envMap:lt,envMapMode:lt&&me.mapping,envMapCubeUVHeight:H,aoMap:Xt,lightMap:F,bumpMap:gt,normalMap:St,displacementMap:_&&It,emissiveMap:De,normalMapObjectSpace:St&&C.normalMapType===hv,normalMapTangentSpace:St&&C.normalMapType===b0,metalnessMap:Ot,roughnessMap:Oe,anisotropy:ot,anisotropyMap:le,clearcoat:R,clearcoatMap:Je,clearcoatNormalMap:Ae,clearcoatRoughnessMap:et,dispersion:E,iridescence:K,iridescenceMap:$e,iridescenceThicknessMap:_e,sheen:xe,sheenColorMap:Te,sheenRoughnessMap:ut,specularMap:rt,specularColorMap:Le,specularIntensityMap:ct,transmission:ge,transmissionMap:k,thicknessMap:Re,gradientMap:te,opaque:C.transparent===!1&&C.blending===Ua&&C.alphaToCoverage===!1,alphaMap:ae,alphaTest:pe,alphaHash:fe,combine:C.combine,mapUv:yt&&b(C.map.channel),aoMapUv:Xt&&b(C.aoMap.channel),lightMapUv:F&&b(C.lightMap.channel),bumpMapUv:gt&&b(C.bumpMap.channel),normalMapUv:St&&b(C.normalMap.channel),displacementMapUv:It&&b(C.displacementMap.channel),emissiveMapUv:De&&b(C.emissiveMap.channel),metalnessMapUv:Ot&&b(C.metalnessMap.channel),roughnessMapUv:Oe&&b(C.roughnessMap.channel),anisotropyMapUv:le&&b(C.anisotropyMap.channel),clearcoatMapUv:Je&&b(C.clearcoatMap.channel),clearcoatNormalMapUv:Ae&&b(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&b(C.clearcoatRoughnessMap.channel),iridescenceMapUv:$e&&b(C.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&b(C.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&b(C.sheenColorMap.channel),sheenRoughnessMapUv:ut&&b(C.sheenRoughnessMap.channel),specularMapUv:rt&&b(C.specularMap.channel),specularColorMapUv:Le&&b(C.specularColorMap.channel),specularIntensityMapUv:ct&&b(C.specularIntensityMap.channel),transmissionMapUv:k&&b(C.transmissionMap.channel),thicknessMapUv:Re&&b(C.thicknessMap.channel),alphaMapUv:ae&&b(C.alphaMap.channel),vertexTangents:!!de.attributes.tangent&&(St||ot),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!de.attributes.uv&&(yt||ae),fog:!!ce,useFog:C.fog===!0,fogExp2:!!ce&&ce.isFogExp2,flatShading:C.flatShading===!0&&C.wireframe===!1,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Se,skinning:J.isSkinnedMesh===!0,morphTargets:de.morphAttributes.position!==void 0,morphNormals:de.morphAttributes.normal!==void 0,morphColors:de.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:se,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:C.dithering,shadowMapEnabled:s.shadowMap.enabled&&z.length>0,shadowMapType:s.shadowMap.type,toneMapping:Qe,decodeVideoTexture:yt&&C.map.isVideoTexture===!0&&Wt.getTransfer(C.map.colorSpace)===Kt,decodeVideoTextureEmissive:De&&C.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(C.emissiveMap.colorSpace)===Kt,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===Vr,flipSided:C.side===Ei,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:be&&C.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&C.extensions.multiDraw===!0||Fe)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return pt.vertexUv1s=m.has(1),pt.vertexUv2s=m.has(2),pt.vertexUv3s=m.has(3),m.clear(),pt}function v(C){const A=[];if(C.shaderID?A.push(C.shaderID):(A.push(C.customVertexShaderID),A.push(C.customFragmentShaderID)),C.defines!==void 0)for(const z in C.defines)A.push(z),A.push(C.defines[z]);return C.isRawShaderMaterial===!1&&(I(A,C),D(A,C),A.push(s.outputColorSpace)),A.push(C.customProgramCacheKey),A.join()}function I(C,A){C.push(A.precision),C.push(A.outputColorSpace),C.push(A.envMapMode),C.push(A.envMapCubeUVHeight),C.push(A.mapUv),C.push(A.alphaMapUv),C.push(A.lightMapUv),C.push(A.aoMapUv),C.push(A.bumpMapUv),C.push(A.normalMapUv),C.push(A.displacementMapUv),C.push(A.emissiveMapUv),C.push(A.metalnessMapUv),C.push(A.roughnessMapUv),C.push(A.anisotropyMapUv),C.push(A.clearcoatMapUv),C.push(A.clearcoatNormalMapUv),C.push(A.clearcoatRoughnessMapUv),C.push(A.iridescenceMapUv),C.push(A.iridescenceThicknessMapUv),C.push(A.sheenColorMapUv),C.push(A.sheenRoughnessMapUv),C.push(A.specularMapUv),C.push(A.specularColorMapUv),C.push(A.specularIntensityMapUv),C.push(A.transmissionMapUv),C.push(A.thicknessMapUv),C.push(A.combine),C.push(A.fogExp2),C.push(A.sizeAttenuation),C.push(A.morphTargetsCount),C.push(A.morphAttributeCount),C.push(A.numDirLights),C.push(A.numPointLights),C.push(A.numSpotLights),C.push(A.numSpotLightMaps),C.push(A.numHemiLights),C.push(A.numRectAreaLights),C.push(A.numDirLightShadows),C.push(A.numPointLightShadows),C.push(A.numSpotLightShadows),C.push(A.numSpotLightShadowsWithMaps),C.push(A.numLightProbes),C.push(A.shadowMapType),C.push(A.toneMapping),C.push(A.numClippingPlanes),C.push(A.numClipIntersection),C.push(A.depthPacking)}function D(C,A){d.disableAll(),A.supportsVertexTextures&&d.enable(0),A.instancing&&d.enable(1),A.instancingColor&&d.enable(2),A.instancingMorph&&d.enable(3),A.matcap&&d.enable(4),A.envMap&&d.enable(5),A.normalMapObjectSpace&&d.enable(6),A.normalMapTangentSpace&&d.enable(7),A.clearcoat&&d.enable(8),A.iridescence&&d.enable(9),A.alphaTest&&d.enable(10),A.vertexColors&&d.enable(11),A.vertexAlphas&&d.enable(12),A.vertexUv1s&&d.enable(13),A.vertexUv2s&&d.enable(14),A.vertexUv3s&&d.enable(15),A.vertexTangents&&d.enable(16),A.anisotropy&&d.enable(17),A.alphaHash&&d.enable(18),A.batching&&d.enable(19),A.dispersion&&d.enable(20),A.batchingColor&&d.enable(21),A.gradientMap&&d.enable(22),C.push(d.mask),d.disableAll(),A.fog&&d.enable(0),A.useFog&&d.enable(1),A.flatShading&&d.enable(2),A.logarithmicDepthBuffer&&d.enable(3),A.reversedDepthBuffer&&d.enable(4),A.skinning&&d.enable(5),A.morphTargets&&d.enable(6),A.morphNormals&&d.enable(7),A.morphColors&&d.enable(8),A.premultipliedAlpha&&d.enable(9),A.shadowMapEnabled&&d.enable(10),A.doubleSided&&d.enable(11),A.flipSided&&d.enable(12),A.useDepthPacking&&d.enable(13),A.dithering&&d.enable(14),A.transmission&&d.enable(15),A.sheen&&d.enable(16),A.opaque&&d.enable(17),A.pointsUvs&&d.enable(18),A.decodeVideoTexture&&d.enable(19),A.decodeVideoTextureEmissive&&d.enable(20),A.alphaToCoverage&&d.enable(21),C.push(d.mask)}function U(C){const A=w[C.type];let z;if(A){const Y=gr[A];z=gu.clone(Y.uniforms)}else z=C.uniforms;return z}function V(C,A){let z;for(let Y=0,J=x.length;Y<J;Y++){const ce=x[Y];if(ce.cacheKey===A){z=ce,++z.usedTimes;break}}return z===void 0&&(z=new k1(s,A,C,l),x.push(z)),z}function P(C){if(--C.usedTimes===0){const A=x.indexOf(C);x[A]=x[x.length-1],x.pop(),C.destroy()}}function O(C){h.remove(C)}function q(){h.dispose()}return{getParameters:y,getProgramCacheKey:v,getUniforms:U,acquireProgram:V,releaseProgram:P,releaseShaderCache:O,programs:x,dispose:q}}function G1(){let s=new WeakMap;function e(c){return s.has(c)}function t(c){let d=s.get(c);return d===void 0&&(d={},s.set(c,d)),d}function r(c){s.delete(c)}function o(c,d,h){s.get(c)[d]=h}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:l}}function W1(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function u0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function c0(){const s=[];let e=0;const t=[],r=[],o=[];function l(){e=0,t.length=0,r.length=0,o.length=0}function c(g,_,S,w,b,y){let v=s[e];return v===void 0?(v={id:g.id,object:g,geometry:_,material:S,groupOrder:w,renderOrder:g.renderOrder,z:b,group:y},s[e]=v):(v.id=g.id,v.object=g,v.geometry=_,v.material=S,v.groupOrder=w,v.renderOrder=g.renderOrder,v.z=b,v.group=y),e++,v}function d(g,_,S,w,b,y){const v=c(g,_,S,w,b,y);S.transmission>0?r.push(v):S.transparent===!0?o.push(v):t.push(v)}function h(g,_,S,w,b,y){const v=c(g,_,S,w,b,y);S.transmission>0?r.unshift(v):S.transparent===!0?o.unshift(v):t.unshift(v)}function m(g,_){t.length>1&&t.sort(g||W1),r.length>1&&r.sort(_||u0),o.length>1&&o.sort(_||u0)}function x(){for(let g=e,_=s.length;g<_;g++){const S=s[g];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:t,transmissive:r,transparent:o,init:l,push:d,unshift:h,finish:x,sort:m}}function X1(){let s=new WeakMap;function e(r,o){const l=s.get(r);let c;return l===void 0?(c=new c0,s.set(r,[c])):o>=l.length?(c=new c0,l.push(c)):c=l[o],c}function t(){s=new WeakMap}return{get:e,dispose:t}}function j1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new ie,color:new xt};break;case"SpotLight":t={position:new ie,direction:new ie,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ie,color:new xt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ie,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":t={color:new xt,position:new ie,halfWidth:new ie,halfHeight:new ie};break}return s[e.id]=t,t}}}function Y1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let q1=0;function $1(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function K1(s){const e=new j1,t=Y1(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)r.probe.push(new ie);const o=new ie,l=new dn,c=new dn;function d(m){let x=0,g=0,_=0;for(let C=0;C<9;C++)r.probe[C].set(0,0,0);let S=0,w=0,b=0,y=0,v=0,I=0,D=0,U=0,V=0,P=0,O=0;m.sort($1);for(let C=0,A=m.length;C<A;C++){const z=m[C],Y=z.color,J=z.intensity,ce=z.distance,de=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)x+=Y.r*J,g+=Y.g*J,_+=Y.b*J;else if(z.isLightProbe){for(let he=0;he<9;he++)r.probe[he].addScaledVector(z.sh.coefficients[he],J);O++}else if(z.isDirectionalLight){const he=e.get(z);if(he.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const me=z.shadow,H=t.get(z);H.shadowIntensity=me.intensity,H.shadowBias=me.bias,H.shadowNormalBias=me.normalBias,H.shadowRadius=me.radius,H.shadowMapSize=me.mapSize,r.directionalShadow[S]=H,r.directionalShadowMap[S]=de,r.directionalShadowMatrix[S]=z.shadow.matrix,I++}r.directional[S]=he,S++}else if(z.isSpotLight){const he=e.get(z);he.position.setFromMatrixPosition(z.matrixWorld),he.color.copy(Y).multiplyScalar(J),he.distance=ce,he.coneCos=Math.cos(z.angle),he.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),he.decay=z.decay,r.spot[b]=he;const me=z.shadow;if(z.map&&(r.spotLightMap[V]=z.map,V++,me.updateMatrices(z),z.castShadow&&P++),r.spotLightMatrix[b]=me.matrix,z.castShadow){const H=t.get(z);H.shadowIntensity=me.intensity,H.shadowBias=me.bias,H.shadowNormalBias=me.normalBias,H.shadowRadius=me.radius,H.shadowMapSize=me.mapSize,r.spotShadow[b]=H,r.spotShadowMap[b]=de,U++}b++}else if(z.isRectAreaLight){const he=e.get(z);he.color.copy(Y).multiplyScalar(J),he.halfWidth.set(z.width*.5,0,0),he.halfHeight.set(0,z.height*.5,0),r.rectArea[y]=he,y++}else if(z.isPointLight){const he=e.get(z);if(he.color.copy(z.color).multiplyScalar(z.intensity),he.distance=z.distance,he.decay=z.decay,z.castShadow){const me=z.shadow,H=t.get(z);H.shadowIntensity=me.intensity,H.shadowBias=me.bias,H.shadowNormalBias=me.normalBias,H.shadowRadius=me.radius,H.shadowMapSize=me.mapSize,H.shadowCameraNear=me.camera.near,H.shadowCameraFar=me.camera.far,r.pointShadow[w]=H,r.pointShadowMap[w]=de,r.pointShadowMatrix[w]=z.shadow.matrix,D++}r.point[w]=he,w++}else if(z.isHemisphereLight){const he=e.get(z);he.skyColor.copy(z.color).multiplyScalar(J),he.groundColor.copy(z.groundColor).multiplyScalar(J),r.hemi[v]=he,v++}}y>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Pe.LTC_FLOAT_1,r.rectAreaLTC2=Pe.LTC_FLOAT_2):(r.rectAreaLTC1=Pe.LTC_HALF_1,r.rectAreaLTC2=Pe.LTC_HALF_2)),r.ambient[0]=x,r.ambient[1]=g,r.ambient[2]=_;const q=r.hash;(q.directionalLength!==S||q.pointLength!==w||q.spotLength!==b||q.rectAreaLength!==y||q.hemiLength!==v||q.numDirectionalShadows!==I||q.numPointShadows!==D||q.numSpotShadows!==U||q.numSpotMaps!==V||q.numLightProbes!==O)&&(r.directional.length=S,r.spot.length=b,r.rectArea.length=y,r.point.length=w,r.hemi.length=v,r.directionalShadow.length=I,r.directionalShadowMap.length=I,r.pointShadow.length=D,r.pointShadowMap.length=D,r.spotShadow.length=U,r.spotShadowMap.length=U,r.directionalShadowMatrix.length=I,r.pointShadowMatrix.length=D,r.spotLightMatrix.length=U+V-P,r.spotLightMap.length=V,r.numSpotLightShadowsWithMaps=P,r.numLightProbes=O,q.directionalLength=S,q.pointLength=w,q.spotLength=b,q.rectAreaLength=y,q.hemiLength=v,q.numDirectionalShadows=I,q.numPointShadows=D,q.numSpotShadows=U,q.numSpotMaps=V,q.numLightProbes=O,r.version=q1++)}function h(m,x){let g=0,_=0,S=0,w=0,b=0;const y=x.matrixWorldInverse;for(let v=0,I=m.length;v<I;v++){const D=m[v];if(D.isDirectionalLight){const U=r.directional[g];U.direction.setFromMatrixPosition(D.matrixWorld),o.setFromMatrixPosition(D.target.matrixWorld),U.direction.sub(o),U.direction.transformDirection(y),g++}else if(D.isSpotLight){const U=r.spot[S];U.position.setFromMatrixPosition(D.matrixWorld),U.position.applyMatrix4(y),U.direction.setFromMatrixPosition(D.matrixWorld),o.setFromMatrixPosition(D.target.matrixWorld),U.direction.sub(o),U.direction.transformDirection(y),S++}else if(D.isRectAreaLight){const U=r.rectArea[w];U.position.setFromMatrixPosition(D.matrixWorld),U.position.applyMatrix4(y),c.identity(),l.copy(D.matrixWorld),l.premultiply(y),c.extractRotation(l),U.halfWidth.set(D.width*.5,0,0),U.halfHeight.set(0,D.height*.5,0),U.halfWidth.applyMatrix4(c),U.halfHeight.applyMatrix4(c),w++}else if(D.isPointLight){const U=r.point[_];U.position.setFromMatrixPosition(D.matrixWorld),U.position.applyMatrix4(y),_++}else if(D.isHemisphereLight){const U=r.hemi[b];U.direction.setFromMatrixPosition(D.matrixWorld),U.direction.transformDirection(y),b++}}}return{setup:d,setupView:h,state:r}}function f0(s){const e=new K1(s),t=[],r=[];function o(x){m.camera=x,t.length=0,r.length=0}function l(x){t.push(x)}function c(x){r.push(x)}function d(){e.setup(t)}function h(x){e.setupView(t,x)}const m={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:m,setupLights:d,setupLightsView:h,pushLight:l,pushShadow:c}}function Z1(s){let e=new WeakMap;function t(o,l=0){const c=e.get(o);let d;return c===void 0?(d=new f0(s),e.set(o,[d])):l>=c.length?(d=new f0(s),c.push(d)):d=c[l],d}function r(){e=new WeakMap}return{get:t,dispose:r}}const Q1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J1=`uniform sampler2D shadow_pass;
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
}`;function e3(s,e,t){let r=new zd;const o=new ht,l=new ht,c=new Sn,d=new x_({depthPacking:dv}),h=new g_,m={},x=t.maxTextureSize,g={[vs]:Ei,[Ei]:vs,[Vr]:Vr},_=new Vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:Q1,fragmentShader:J1}),S=_.clone();S.defines.HORIZONTAL_PASS=1;const w=new ai;w.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new Mi(w,_),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=x0;let v=this.type;this.render=function(P,O,q){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||P.length===0)return;const C=s.getRenderTarget(),A=s.getActiveCubeFace(),z=s.getActiveMipmapLevel(),Y=s.state;Y.setBlending(_r),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);const J=v!==zr&&this.type===zr,ce=v===zr&&this.type!==zr;for(let de=0,he=P.length;de<he;de++){const me=P[de],H=me.shadow;if(H===void 0){Tt("WebGLShadowMap:",me,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;o.copy(H.mapSize);const oe=H.getFrameExtents();if(o.multiply(oe),l.copy(H.mapSize),(o.x>x||o.y>x)&&(o.x>x&&(l.x=Math.floor(x/oe.x),o.x=l.x*oe.x,H.mapSize.x=l.x),o.y>x&&(l.y=Math.floor(x/oe.y),o.y=l.y*oe.y,H.mapSize.y=l.y)),H.map===null||J===!0||ce===!0){const N=this.type!==zr?{minFilter:Li,magFilter:Li}:{};H.map!==null&&H.map.dispose(),H.map=new fr(o.x,o.y,N),H.map.texture.name=me.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();const ne=H.getViewportCount();for(let N=0;N<ne;N++){const se=H.getViewport(N);c.set(l.x*se.x,l.y*se.y,l.x*se.z,l.y*se.w),Y.viewport(c),H.updateMatrices(me,N),r=H.getFrustum(),U(O,q,H.camera,me,this.type)}H.isPointLightShadow!==!0&&this.type===zr&&I(H,q),H.needsUpdate=!1}v=this.type,y.needsUpdate=!1,s.setRenderTarget(C,A,z)};function I(P,O){const q=e.update(b);_.defines.VSM_SAMPLES!==P.blurSamples&&(_.defines.VSM_SAMPLES=P.blurSamples,S.defines.VSM_SAMPLES=P.blurSamples,_.needsUpdate=!0,S.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new fr(o.x,o.y)),_.uniforms.shadow_pass.value=P.map.texture,_.uniforms.resolution.value=P.mapSize,_.uniforms.radius.value=P.radius,s.setRenderTarget(P.mapPass),s.clear(),s.renderBufferDirect(O,null,q,_,b,null),S.uniforms.shadow_pass.value=P.mapPass.texture,S.uniforms.resolution.value=P.mapSize,S.uniforms.radius.value=P.radius,s.setRenderTarget(P.map),s.clear(),s.renderBufferDirect(O,null,q,S,b,null)}function D(P,O,q,C){let A=null;const z=q.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(z!==void 0)A=z;else if(A=q.isPointLight===!0?h:d,s.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){const Y=A.uuid,J=O.uuid;let ce=m[Y];ce===void 0&&(ce={},m[Y]=ce);let de=ce[J];de===void 0&&(de=A.clone(),ce[J]=de,O.addEventListener("dispose",V)),A=de}if(A.visible=O.visible,A.wireframe=O.wireframe,C===zr?A.side=O.shadowSide!==null?O.shadowSide:O.side:A.side=O.shadowSide!==null?O.shadowSide:g[O.side],A.alphaMap=O.alphaMap,A.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,A.map=O.map,A.clipShadows=O.clipShadows,A.clippingPlanes=O.clippingPlanes,A.clipIntersection=O.clipIntersection,A.displacementMap=O.displacementMap,A.displacementScale=O.displacementScale,A.displacementBias=O.displacementBias,A.wireframeLinewidth=O.wireframeLinewidth,A.linewidth=O.linewidth,q.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const Y=s.properties.get(A);Y.light=q}return A}function U(P,O,q,C,A){if(P.visible===!1)return;if(P.layers.test(O.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&A===zr)&&(!P.frustumCulled||r.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,P.matrixWorld);const J=e.update(P),ce=P.material;if(Array.isArray(ce)){const de=J.groups;for(let he=0,me=de.length;he<me;he++){const H=de[he],oe=ce[H.materialIndex];if(oe&&oe.visible){const ne=D(P,oe,C,A);P.onBeforeShadow(s,P,O,q,J,ne,H),s.renderBufferDirect(q,null,J,ne,P,H),P.onAfterShadow(s,P,O,q,J,ne,H)}}}else if(ce.visible){const de=D(P,ce,C,A);P.onBeforeShadow(s,P,O,q,J,de,null),s.renderBufferDirect(q,null,J,de,P,null),P.onAfterShadow(s,P,O,q,J,de,null)}}const Y=P.children;for(let J=0,ce=Y.length;J<ce;J++)U(Y[J],O,q,C,A)}function V(P){P.target.removeEventListener("dispose",V);for(const q in m){const C=m[q],A=P.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}const t3={[kf]:Bf,[zf]:Gf,[Vf]:Wf,[Na]:Hf,[Bf]:kf,[Gf]:zf,[Wf]:Vf,[Hf]:Na};function n3(s,e){function t(){let k=!1;const Re=new Sn;let te=null;const ae=new Sn(0,0,0,0);return{setMask:function(pe){te!==pe&&!k&&(s.colorMask(pe,pe,pe,pe),te=pe)},setLocked:function(pe){k=pe},setClear:function(pe,fe,be,Qe,pt){pt===!0&&(pe*=Qe,fe*=Qe,be*=Qe),Re.set(pe,fe,be,Qe),ae.equals(Re)===!1&&(s.clearColor(pe,fe,be,Qe),ae.copy(Re))},reset:function(){k=!1,te=null,ae.set(-1,0,0,0)}}}function r(){let k=!1,Re=!1,te=null,ae=null,pe=null;return{setReversed:function(fe){if(Re!==fe){const be=e.get("EXT_clip_control");fe?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),Re=fe;const Qe=pe;pe=null,this.setClear(Qe)}},getReversed:function(){return Re},setTest:function(fe){fe?ue(s.DEPTH_TEST):Se(s.DEPTH_TEST)},setMask:function(fe){te!==fe&&!k&&(s.depthMask(fe),te=fe)},setFunc:function(fe){if(Re&&(fe=t3[fe]),ae!==fe){switch(fe){case kf:s.depthFunc(s.NEVER);break;case Bf:s.depthFunc(s.ALWAYS);break;case zf:s.depthFunc(s.LESS);break;case Na:s.depthFunc(s.LEQUAL);break;case Vf:s.depthFunc(s.EQUAL);break;case Hf:s.depthFunc(s.GEQUAL);break;case Gf:s.depthFunc(s.GREATER);break;case Wf:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ae=fe}},setLocked:function(fe){k=fe},setClear:function(fe){pe!==fe&&(Re&&(fe=1-fe),s.clearDepth(fe),pe=fe)},reset:function(){k=!1,te=null,ae=null,pe=null,Re=!1}}}function o(){let k=!1,Re=null,te=null,ae=null,pe=null,fe=null,be=null,Qe=null,pt=null;return{setTest:function(wt){k||(wt?ue(s.STENCIL_TEST):Se(s.STENCIL_TEST))},setMask:function(wt){Re!==wt&&!k&&(s.stencilMask(wt),Re=wt)},setFunc:function(wt,Zt,Qt){(te!==wt||ae!==Zt||pe!==Qt)&&(s.stencilFunc(wt,Zt,Qt),te=wt,ae=Zt,pe=Qt)},setOp:function(wt,Zt,Qt){(fe!==wt||be!==Zt||Qe!==Qt)&&(s.stencilOp(wt,Zt,Qt),fe=wt,be=Zt,Qe=Qt)},setLocked:function(wt){k=wt},setClear:function(wt){pt!==wt&&(s.clearStencil(wt),pt=wt)},reset:function(){k=!1,Re=null,te=null,ae=null,pe=null,fe=null,be=null,Qe=null,pt=null}}}const l=new t,c=new r,d=new o,h=new WeakMap,m=new WeakMap;let x={},g={},_=new WeakMap,S=[],w=null,b=!1,y=null,v=null,I=null,D=null,U=null,V=null,P=null,O=new xt(0,0,0),q=0,C=!1,A=null,z=null,Y=null,J=null,ce=null;const de=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let he=!1,me=0;const H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(me=parseFloat(/^WebGL (\d)/.exec(H)[1]),he=me>=1):H.indexOf("OpenGL ES")!==-1&&(me=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),he=me>=2);let oe=null,ne={};const N=s.getParameter(s.SCISSOR_BOX),se=s.getParameter(s.VIEWPORT),Ie=new Sn().fromArray(N),ze=new Sn().fromArray(se);function Ge(k,Re,te,ae){const pe=new Uint8Array(4),fe=s.createTexture();s.bindTexture(k,fe),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let be=0;be<te;be++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(Re,0,s.RGBA,1,1,ae,0,s.RGBA,s.UNSIGNED_BYTE,pe):s.texImage2D(Re+be,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,pe);return fe}const ee={};ee[s.TEXTURE_2D]=Ge(s.TEXTURE_2D,s.TEXTURE_2D,1),ee[s.TEXTURE_CUBE_MAP]=Ge(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[s.TEXTURE_2D_ARRAY]=Ge(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ee[s.TEXTURE_3D]=Ge(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),c.setClear(1),d.setClear(0),ue(s.DEPTH_TEST),c.setFunc(Na),gt(!1),St(hm),ue(s.CULL_FACE),Xt(_r);function ue(k){x[k]!==!0&&(s.enable(k),x[k]=!0)}function Se(k){x[k]!==!1&&(s.disable(k),x[k]=!1)}function Ne(k,Re){return g[k]!==Re?(s.bindFramebuffer(k,Re),g[k]=Re,k===s.DRAW_FRAMEBUFFER&&(g[s.FRAMEBUFFER]=Re),k===s.FRAMEBUFFER&&(g[s.DRAW_FRAMEBUFFER]=Re),!0):!1}function Fe(k,Re){let te=S,ae=!1;if(k){te=_.get(Re),te===void 0&&(te=[],_.set(Re,te));const pe=k.textures;if(te.length!==pe.length||te[0]!==s.COLOR_ATTACHMENT0){for(let fe=0,be=pe.length;fe<be;fe++)te[fe]=s.COLOR_ATTACHMENT0+fe;te.length=pe.length,ae=!0}}else te[0]!==s.BACK&&(te[0]=s.BACK,ae=!0);ae&&s.drawBuffers(te)}function yt(k){return w!==k?(s.useProgram(k),w=k,!0):!1}const ln={[zs]:s.FUNC_ADD,[kg]:s.FUNC_SUBTRACT,[Bg]:s.FUNC_REVERSE_SUBTRACT};ln[zg]=s.MIN,ln[Vg]=s.MAX;const lt={[Hg]:s.ZERO,[Gg]:s.ONE,[Wg]:s.SRC_COLOR,[Ff]:s.SRC_ALPHA,[Kg]:s.SRC_ALPHA_SATURATE,[qg]:s.DST_COLOR,[jg]:s.DST_ALPHA,[Xg]:s.ONE_MINUS_SRC_COLOR,[Of]:s.ONE_MINUS_SRC_ALPHA,[$g]:s.ONE_MINUS_DST_COLOR,[Yg]:s.ONE_MINUS_DST_ALPHA,[Zg]:s.CONSTANT_COLOR,[Qg]:s.ONE_MINUS_CONSTANT_COLOR,[Jg]:s.CONSTANT_ALPHA,[ev]:s.ONE_MINUS_CONSTANT_ALPHA};function Xt(k,Re,te,ae,pe,fe,be,Qe,pt,wt){if(k===_r){b===!0&&(Se(s.BLEND),b=!1);return}if(b===!1&&(ue(s.BLEND),b=!0),k!==Og){if(k!==y||wt!==C){if((v!==zs||U!==zs)&&(s.blendEquation(s.FUNC_ADD),v=zs,U=zs),wt)switch(k){case Ua:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case hs:s.blendFunc(s.ONE,s.ONE);break;case pm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case mm:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:yn("WebGLState: Invalid blending: ",k);break}else switch(k){case Ua:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case hs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case pm:yn("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mm:yn("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:yn("WebGLState: Invalid blending: ",k);break}I=null,D=null,V=null,P=null,O.set(0,0,0),q=0,y=k,C=wt}return}pe=pe||Re,fe=fe||te,be=be||ae,(Re!==v||pe!==U)&&(s.blendEquationSeparate(ln[Re],ln[pe]),v=Re,U=pe),(te!==I||ae!==D||fe!==V||be!==P)&&(s.blendFuncSeparate(lt[te],lt[ae],lt[fe],lt[be]),I=te,D=ae,V=fe,P=be),(Qe.equals(O)===!1||pt!==q)&&(s.blendColor(Qe.r,Qe.g,Qe.b,pt),O.copy(Qe),q=pt),y=k,C=!1}function F(k,Re){k.side===Vr?Se(s.CULL_FACE):ue(s.CULL_FACE);let te=k.side===Ei;Re&&(te=!te),gt(te),k.blending===Ua&&k.transparent===!1?Xt(_r):Xt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),c.setFunc(k.depthFunc),c.setTest(k.depthTest),c.setMask(k.depthWrite),l.setMask(k.colorWrite);const ae=k.stencilWrite;d.setTest(ae),ae&&(d.setMask(k.stencilWriteMask),d.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),d.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),De(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ue(s.SAMPLE_ALPHA_TO_COVERAGE):Se(s.SAMPLE_ALPHA_TO_COVERAGE)}function gt(k){A!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),A=k)}function St(k){k!==Ig?(ue(s.CULL_FACE),k!==z&&(k===hm?s.cullFace(s.BACK):k===Ng?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Se(s.CULL_FACE),z=k}function It(k){k!==Y&&(he&&s.lineWidth(k),Y=k)}function De(k,Re,te){k?(ue(s.POLYGON_OFFSET_FILL),(J!==Re||ce!==te)&&(s.polygonOffset(Re,te),J=Re,ce=te)):Se(s.POLYGON_OFFSET_FILL)}function Ot(k){k?ue(s.SCISSOR_TEST):Se(s.SCISSOR_TEST)}function Oe(k){k===void 0&&(k=s.TEXTURE0+de-1),oe!==k&&(s.activeTexture(k),oe=k)}function ot(k,Re,te){te===void 0&&(oe===null?te=s.TEXTURE0+de-1:te=oe);let ae=ne[te];ae===void 0&&(ae={type:void 0,texture:void 0},ne[te]=ae),(ae.type!==k||ae.texture!==Re)&&(oe!==te&&(s.activeTexture(te),oe=te),s.bindTexture(k,Re||ee[k]),ae.type=k,ae.texture=Re)}function R(){const k=ne[oe];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function E(){try{s.compressedTexImage2D(...arguments)}catch(k){k("WebGLState:",k)}}function K(){try{s.compressedTexImage3D(...arguments)}catch(k){k("WebGLState:",k)}}function xe(){try{s.texSubImage2D(...arguments)}catch(k){k("WebGLState:",k)}}function ge(){try{s.texSubImage3D(...arguments)}catch(k){k("WebGLState:",k)}}function le(){try{s.compressedTexSubImage2D(...arguments)}catch(k){k("WebGLState:",k)}}function Je(){try{s.compressedTexSubImage3D(...arguments)}catch(k){k("WebGLState:",k)}}function Ae(){try{s.texStorage2D(...arguments)}catch(k){k("WebGLState:",k)}}function et(){try{s.texStorage3D(...arguments)}catch(k){k("WebGLState:",k)}}function $e(){try{s.texImage2D(...arguments)}catch(k){k("WebGLState:",k)}}function _e(){try{s.texImage3D(...arguments)}catch(k){k("WebGLState:",k)}}function Te(k){Ie.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),Ie.copy(k))}function ut(k){ze.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),ze.copy(k))}function rt(k,Re){let te=m.get(Re);te===void 0&&(te=new WeakMap,m.set(Re,te));let ae=te.get(k);ae===void 0&&(ae=s.getUniformBlockIndex(Re,k.name),te.set(k,ae))}function Le(k,Re){const ae=m.get(Re).get(k);h.get(Re)!==ae&&(s.uniformBlockBinding(Re,ae,k.__bindingPointIndex),h.set(Re,ae))}function ct(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),c.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),x={},oe=null,ne={},g={},_=new WeakMap,S=[],w=null,b=!1,y=null,v=null,I=null,D=null,U=null,V=null,P=null,O=new xt(0,0,0),q=0,C=!1,A=null,z=null,Y=null,J=null,ce=null,Ie.set(0,0,s.canvas.width,s.canvas.height),ze.set(0,0,s.canvas.width,s.canvas.height),l.reset(),c.reset(),d.reset()}return{buffers:{color:l,depth:c,stencil:d},enable:ue,disable:Se,bindFramebuffer:Ne,drawBuffers:Fe,useProgram:yt,setBlending:Xt,setMaterial:F,setFlipSided:gt,setCullFace:St,setLineWidth:It,setPolygonOffset:De,setScissorTest:Ot,activeTexture:Oe,bindTexture:ot,unbindTexture:R,compressedTexImage2D:E,compressedTexImage3D:K,texImage2D:$e,texImage3D:_e,updateUBOMapping:rt,uniformBlockBinding:Le,texStorage2D:Ae,texStorage3D:et,texSubImage2D:xe,texSubImage3D:ge,compressedTexSubImage2D:le,compressedTexSubImage3D:Je,scissor:Te,viewport:ut,reset:ct}}function i3(s,e,t,r,o,l,c){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new ht,x=new WeakMap;let g;const _=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function w(R,E){return S?new OffscreenCanvas(R,E):Do("canvas")}function b(R,E,K){let xe=1;const ge=ot(R);if((ge.width>K||ge.height>K)&&(xe=K/Math.max(ge.width,ge.height)),xe<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const le=Math.floor(xe*ge.width),Je=Math.floor(xe*ge.height);g===void 0&&(g=w(le,Je));const Ae=E?w(le,Je):g;return Ae.width=le,Ae.height=Je,Ae.getContext("2d").drawImage(R,0,0,le,Je),Tt("WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+le+"x"+Je+")."),Ae}else return"data"in R&&Tt("WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),R;return R}function y(R){return R.generateMipmaps}function v(R){s.generateMipmap(R)}function I(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function D(R,E,K,xe,ge=!1){if(R!==null){if(s[R]!==void 0)return s[R];Tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let le=E;if(E===s.RED&&(K===s.FLOAT&&(le=s.R32F),K===s.HALF_FLOAT&&(le=s.R16F),K===s.UNSIGNED_BYTE&&(le=s.R8)),E===s.RED_INTEGER&&(K===s.UNSIGNED_BYTE&&(le=s.R8UI),K===s.UNSIGNED_SHORT&&(le=s.R16UI),K===s.UNSIGNED_INT&&(le=s.R32UI),K===s.BYTE&&(le=s.R8I),K===s.SHORT&&(le=s.R16I),K===s.INT&&(le=s.R32I)),E===s.RG&&(K===s.FLOAT&&(le=s.RG32F),K===s.HALF_FLOAT&&(le=s.RG16F),K===s.UNSIGNED_BYTE&&(le=s.RG8)),E===s.RG_INTEGER&&(K===s.UNSIGNED_BYTE&&(le=s.RG8UI),K===s.UNSIGNED_SHORT&&(le=s.RG16UI),K===s.UNSIGNED_INT&&(le=s.RG32UI),K===s.BYTE&&(le=s.RG8I),K===s.SHORT&&(le=s.RG16I),K===s.INT&&(le=s.RG32I)),E===s.RGB_INTEGER&&(K===s.UNSIGNED_BYTE&&(le=s.RGB8UI),K===s.UNSIGNED_SHORT&&(le=s.RGB16UI),K===s.UNSIGNED_INT&&(le=s.RGB32UI),K===s.BYTE&&(le=s.RGB8I),K===s.SHORT&&(le=s.RGB16I),K===s.INT&&(le=s.RGB32I)),E===s.RGBA_INTEGER&&(K===s.UNSIGNED_BYTE&&(le=s.RGBA8UI),K===s.UNSIGNED_SHORT&&(le=s.RGBA16UI),K===s.UNSIGNED_INT&&(le=s.RGBA32UI),K===s.BYTE&&(le=s.RGBA8I),K===s.SHORT&&(le=s.RGBA16I),K===s.INT&&(le=s.RGBA32I)),E===s.RGB&&(K===s.UNSIGNED_INT_5_9_9_9_REV&&(le=s.RGB9_E5),K===s.UNSIGNED_INT_10F_11F_11F_REV&&(le=s.R11F_G11F_B10F)),E===s.RGBA){const Je=ge?pu:Wt.getTransfer(xe);K===s.FLOAT&&(le=s.RGBA32F),K===s.HALF_FLOAT&&(le=s.RGBA16F),K===s.UNSIGNED_BYTE&&(le=Je===Kt?s.SRGB8_ALPHA8:s.RGBA8),K===s.UNSIGNED_SHORT_4_4_4_4&&(le=s.RGBA4),K===s.UNSIGNED_SHORT_5_5_5_1&&(le=s.RGB5_A1)}return(le===s.R16F||le===s.R32F||le===s.RG16F||le===s.RG32F||le===s.RGBA16F||le===s.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function U(R,E){let K;return R?E===null||E===Ws||E===Ro?K=s.DEPTH24_STENCIL8:E===Gr?K=s.DEPTH32F_STENCIL8:E===Co&&(K=s.DEPTH24_STENCIL8,Tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ws||E===Ro?K=s.DEPTH_COMPONENT24:E===Gr?K=s.DEPTH_COMPONENT32F:E===Co&&(K=s.DEPTH_COMPONENT16),K}function V(R,E){return y(R)===!0||R.isFramebufferTexture&&R.minFilter!==Li&&R.minFilter!==Gi?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function P(R){const E=R.target;E.removeEventListener("dispose",P),q(E),E.isVideoTexture&&x.delete(E)}function O(R){const E=R.target;E.removeEventListener("dispose",O),A(E)}function q(R){const E=r.get(R);if(E.__webglInit===void 0)return;const K=R.source,xe=_.get(K);if(xe){const ge=xe[E.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&C(R),Object.keys(xe).length===0&&_.delete(K)}r.remove(R)}function C(R){const E=r.get(R);s.deleteTexture(E.__webglTexture);const K=R.source,xe=_.get(K);delete xe[E.__cacheKey],c.memory.textures--}function A(R){const E=r.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),r.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let xe=0;xe<6;xe++){if(Array.isArray(E.__webglFramebuffer[xe]))for(let ge=0;ge<E.__webglFramebuffer[xe].length;ge++)s.deleteFramebuffer(E.__webglFramebuffer[xe][ge]);else s.deleteFramebuffer(E.__webglFramebuffer[xe]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[xe])}else{if(Array.isArray(E.__webglFramebuffer))for(let xe=0;xe<E.__webglFramebuffer.length;xe++)s.deleteFramebuffer(E.__webglFramebuffer[xe]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let xe=0;xe<E.__webglColorRenderbuffer.length;xe++)E.__webglColorRenderbuffer[xe]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[xe]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const K=R.textures;for(let xe=0,ge=K.length;xe<ge;xe++){const le=r.get(K[xe]);le.__webglTexture&&(s.deleteTexture(le.__webglTexture),c.memory.textures--),r.remove(K[xe])}r.remove(R)}let z=0;function Y(){z=0}function J(){const R=z;return R>=o.maxTextures&&Tt("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+o.maxTextures),z+=1,R}function ce(R){const E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function de(R,E){const K=r.get(R);if(R.isVideoTexture&&Ot(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&K.__version!==R.version){const xe=R.image;if(xe===null)Tt("WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)Tt("WebGLRenderer: Texture marked for update but image is incomplete");else{ee(K,R,E);return}}else R.isExternalTexture&&(K.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,K.__webglTexture,s.TEXTURE0+E)}function he(R,E){const K=r.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&K.__version!==R.version){ee(K,R,E);return}else R.isExternalTexture&&(K.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,K.__webglTexture,s.TEXTURE0+E)}function me(R,E){const K=r.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&K.__version!==R.version){ee(K,R,E);return}t.bindTexture(s.TEXTURE_3D,K.__webglTexture,s.TEXTURE0+E)}function H(R,E){const K=r.get(R);if(R.version>0&&K.__version!==R.version){ue(K,R,E);return}t.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture,s.TEXTURE0+E)}const oe={[Yf]:s.REPEAT,[Hr]:s.CLAMP_TO_EDGE,[qf]:s.MIRRORED_REPEAT},ne={[Li]:s.NEAREST,[cv]:s.NEAREST_MIPMAP_NEAREST,[Fl]:s.NEAREST_MIPMAP_LINEAR,[Gi]:s.LINEAR,[ef]:s.LINEAR_MIPMAP_NEAREST,[Hs]:s.LINEAR_MIPMAP_LINEAR},N={[pv]:s.NEVER,[yv]:s.ALWAYS,[mv]:s.LESS,[A0]:s.LEQUAL,[xv]:s.EQUAL,[_v]:s.GEQUAL,[gv]:s.GREATER,[vv]:s.NOTEQUAL};function se(R,E){if(E.type===Gr&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Gi||E.magFilter===ef||E.magFilter===Fl||E.magFilter===Hs||E.minFilter===Gi||E.minFilter===ef||E.minFilter===Fl||E.minFilter===Hs)&&Tt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,oe[E.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,oe[E.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,oe[E.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,ne[E.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,ne[E.minFilter]),E.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,N[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Li||E.minFilter!==Fl&&E.minFilter!==Hs||E.type===Gr&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||r.get(E).__currentAnisotropy){const K=e.get("EXT_texture_filter_anisotropic");s.texParameterf(R,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,o.getMaxAnisotropy())),r.get(E).__currentAnisotropy=E.anisotropy}}}function Ie(R,E){let K=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",P));const xe=E.source;let ge=_.get(xe);ge===void 0&&(ge={},_.set(xe,ge));const le=ce(E);if(le!==R.__cacheKey){ge[le]===void 0&&(ge[le]={texture:s.createTexture(),usedTimes:0},c.memory.textures++,K=!0),ge[le].usedTimes++;const Je=ge[R.__cacheKey];Je!==void 0&&(ge[R.__cacheKey].usedTimes--,Je.usedTimes===0&&C(E)),R.__cacheKey=le,R.__webglTexture=ge[le].texture}return K}function ze(R,E,K){return Math.floor(Math.floor(R/K)/E)}function Ge(R,E,K,xe){const le=R.updateRanges;if(le.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,K,xe,E.data);else{le.sort((_e,Te)=>_e.start-Te.start);let Je=0;for(let _e=1;_e<le.length;_e++){const Te=le[Je],ut=le[_e],rt=Te.start+Te.count,Le=ze(ut.start,E.width,4),ct=ze(Te.start,E.width,4);ut.start<=rt+1&&Le===ct&&ze(ut.start+ut.count-1,E.width,4)===Le?Te.count=Math.max(Te.count,ut.start+ut.count-Te.start):(++Je,le[Je]=ut)}le.length=Je+1;const Ae=s.getParameter(s.UNPACK_ROW_LENGTH),et=s.getParameter(s.UNPACK_SKIP_PIXELS),$e=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let _e=0,Te=le.length;_e<Te;_e++){const ut=le[_e],rt=Math.floor(ut.start/4),Le=Math.ceil(ut.count/4),ct=rt%E.width,k=Math.floor(rt/E.width),Re=Le,te=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,ct),s.pixelStorei(s.UNPACK_SKIP_ROWS,k),t.texSubImage2D(s.TEXTURE_2D,0,ct,k,Re,te,K,xe,E.data)}R.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,Ae),s.pixelStorei(s.UNPACK_SKIP_PIXELS,et),s.pixelStorei(s.UNPACK_SKIP_ROWS,$e)}}function ee(R,E,K){let xe=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(xe=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(xe=s.TEXTURE_3D);const ge=Ie(R,E),le=E.source;t.bindTexture(xe,R.__webglTexture,s.TEXTURE0+K);const Je=r.get(le);if(le.version!==Je.__version||ge===!0){t.activeTexture(s.TEXTURE0+K);const Ae=Wt.getPrimaries(Wt.workingColorSpace),et=E.colorSpace===ps?null:Wt.getPrimaries(E.colorSpace),$e=E.colorSpace===ps||Ae===et?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let _e=b(E.image,!1,o.maxTextureSize);_e=Oe(E,_e);const Te=l.convert(E.format,E.colorSpace),ut=l.convert(E.type);let rt=D(E.internalFormat,Te,ut,E.colorSpace,E.isVideoTexture);se(xe,E);let Le;const ct=E.mipmaps,k=E.isVideoTexture!==!0,Re=Je.__version===void 0||ge===!0,te=le.dataReady,ae=V(E,_e);if(E.isDepthTexture)rt=U(E.format===Lo,E.type),Re&&(k?t.texStorage2D(s.TEXTURE_2D,1,rt,_e.width,_e.height):t.texImage2D(s.TEXTURE_2D,0,rt,_e.width,_e.height,0,Te,ut,null));else if(E.isDataTexture)if(ct.length>0){k&&Re&&t.texStorage2D(s.TEXTURE_2D,ae,rt,ct[0].width,ct[0].height);for(let pe=0,fe=ct.length;pe<fe;pe++)Le=ct[pe],k?te&&t.texSubImage2D(s.TEXTURE_2D,pe,0,0,Le.width,Le.height,Te,ut,Le.data):t.texImage2D(s.TEXTURE_2D,pe,rt,Le.width,Le.height,0,Te,ut,Le.data);E.generateMipmaps=!1}else k?(Re&&t.texStorage2D(s.TEXTURE_2D,ae,rt,_e.width,_e.height),te&&Ge(E,_e,Te,ut)):t.texImage2D(s.TEXTURE_2D,0,rt,_e.width,_e.height,0,Te,ut,_e.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){k&&Re&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ae,rt,ct[0].width,ct[0].height,_e.depth);for(let pe=0,fe=ct.length;pe<fe;pe++)if(Le=ct[pe],E.format!==cr)if(Te!==null)if(k){if(te)if(E.layerUpdates.size>0){const be=Hm(Le.width,Le.height,E.format,E.type);for(const Qe of E.layerUpdates){const pt=Le.data.subarray(Qe*be/Le.data.BYTES_PER_ELEMENT,(Qe+1)*be/Le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,pe,0,0,Qe,Le.width,Le.height,1,Te,pt)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,pe,0,0,0,Le.width,Le.height,_e.depth,Te,Le.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,pe,rt,Le.width,Le.height,_e.depth,0,Le.data,0,0);else Tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?te&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,pe,0,0,0,Le.width,Le.height,_e.depth,Te,ut,Le.data):t.texImage3D(s.TEXTURE_2D_ARRAY,pe,rt,Le.width,Le.height,_e.depth,0,Te,ut,Le.data)}else{k&&Re&&t.texStorage2D(s.TEXTURE_2D,ae,rt,ct[0].width,ct[0].height);for(let pe=0,fe=ct.length;pe<fe;pe++)Le=ct[pe],E.format!==cr?Te!==null?k?te&&t.compressedTexSubImage2D(s.TEXTURE_2D,pe,0,0,Le.width,Le.height,Te,Le.data):t.compressedTexImage2D(s.TEXTURE_2D,pe,rt,Le.width,Le.height,0,Le.data):Tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?te&&t.texSubImage2D(s.TEXTURE_2D,pe,0,0,Le.width,Le.height,Te,ut,Le.data):t.texImage2D(s.TEXTURE_2D,pe,rt,Le.width,Le.height,0,Te,ut,Le.data)}else if(E.isDataArrayTexture)if(k){if(Re&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ae,rt,_e.width,_e.height,_e.depth),te)if(E.layerUpdates.size>0){const pe=Hm(_e.width,_e.height,E.format,E.type);for(const fe of E.layerUpdates){const be=_e.data.subarray(fe*pe/_e.data.BYTES_PER_ELEMENT,(fe+1)*pe/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,fe,_e.width,_e.height,1,Te,ut,be)}E.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Te,ut,_e.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,rt,_e.width,_e.height,_e.depth,0,Te,ut,_e.data);else if(E.isData3DTexture)k?(Re&&t.texStorage3D(s.TEXTURE_3D,ae,rt,_e.width,_e.height,_e.depth),te&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Te,ut,_e.data)):t.texImage3D(s.TEXTURE_3D,0,rt,_e.width,_e.height,_e.depth,0,Te,ut,_e.data);else if(E.isFramebufferTexture){if(Re)if(k)t.texStorage2D(s.TEXTURE_2D,ae,rt,_e.width,_e.height);else{let pe=_e.width,fe=_e.height;for(let be=0;be<ae;be++)t.texImage2D(s.TEXTURE_2D,be,rt,pe,fe,0,Te,ut,null),pe>>=1,fe>>=1}}else if(ct.length>0){if(k&&Re){const pe=ot(ct[0]);t.texStorage2D(s.TEXTURE_2D,ae,rt,pe.width,pe.height)}for(let pe=0,fe=ct.length;pe<fe;pe++)Le=ct[pe],k?te&&t.texSubImage2D(s.TEXTURE_2D,pe,0,0,Te,ut,Le):t.texImage2D(s.TEXTURE_2D,pe,rt,Te,ut,Le);E.generateMipmaps=!1}else if(k){if(Re){const pe=ot(_e);t.texStorage2D(s.TEXTURE_2D,ae,rt,pe.width,pe.height)}te&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Te,ut,_e)}else t.texImage2D(s.TEXTURE_2D,0,rt,Te,ut,_e);y(E)&&v(xe),Je.__version=le.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function ue(R,E,K){if(E.image.length!==6)return;const xe=Ie(R,E),ge=E.source;t.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+K);const le=r.get(ge);if(ge.version!==le.__version||xe===!0){t.activeTexture(s.TEXTURE0+K);const Je=Wt.getPrimaries(Wt.workingColorSpace),Ae=E.colorSpace===ps?null:Wt.getPrimaries(E.colorSpace),et=E.colorSpace===ps||Je===Ae?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);const $e=E.isCompressedTexture||E.image[0].isCompressedTexture,_e=E.image[0]&&E.image[0].isDataTexture,Te=[];for(let fe=0;fe<6;fe++)!$e&&!_e?Te[fe]=b(E.image[fe],!0,o.maxCubemapSize):Te[fe]=_e?E.image[fe].image:E.image[fe],Te[fe]=Oe(E,Te[fe]);const ut=Te[0],rt=l.convert(E.format,E.colorSpace),Le=l.convert(E.type),ct=D(E.internalFormat,rt,Le,E.colorSpace),k=E.isVideoTexture!==!0,Re=le.__version===void 0||xe===!0,te=ge.dataReady;let ae=V(E,ut);se(s.TEXTURE_CUBE_MAP,E);let pe;if($e){k&&Re&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ae,ct,ut.width,ut.height);for(let fe=0;fe<6;fe++){pe=Te[fe].mipmaps;for(let be=0;be<pe.length;be++){const Qe=pe[be];E.format!==cr?rt!==null?k?te&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,be,0,0,Qe.width,Qe.height,rt,Qe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,be,ct,Qe.width,Qe.height,0,Qe.data):Tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,be,0,0,Qe.width,Qe.height,rt,Le,Qe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,be,ct,Qe.width,Qe.height,0,rt,Le,Qe.data)}}}else{if(pe=E.mipmaps,k&&Re){pe.length>0&&ae++;const fe=ot(Te[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ae,ct,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(_e){k?te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Te[fe].width,Te[fe].height,rt,Le,Te[fe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,ct,Te[fe].width,Te[fe].height,0,rt,Le,Te[fe].data);for(let be=0;be<pe.length;be++){const pt=pe[be].image[fe].image;k?te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,be+1,0,0,pt.width,pt.height,rt,Le,pt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,be+1,ct,pt.width,pt.height,0,rt,Le,pt.data)}}else{k?te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,rt,Le,Te[fe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,ct,rt,Le,Te[fe]);for(let be=0;be<pe.length;be++){const Qe=pe[be];k?te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,be+1,0,0,rt,Le,Qe.image[fe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,be+1,ct,rt,Le,Qe.image[fe])}}}y(E)&&v(s.TEXTURE_CUBE_MAP),le.__version=ge.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Se(R,E,K,xe,ge,le){const Je=l.convert(K.format,K.colorSpace),Ae=l.convert(K.type),et=D(K.internalFormat,Je,Ae,K.colorSpace),$e=r.get(E),_e=r.get(K);if(_e.__renderTarget=E,!$e.__hasExternalTextures){const Te=Math.max(1,E.width>>le),ut=Math.max(1,E.height>>le);ge===s.TEXTURE_3D||ge===s.TEXTURE_2D_ARRAY?t.texImage3D(ge,le,et,Te,ut,E.depth,0,Je,Ae,null):t.texImage2D(ge,le,et,Te,ut,0,Je,Ae,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),De(E)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xe,ge,_e.__webglTexture,0,It(E)):(ge===s.TEXTURE_2D||ge>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,xe,ge,_e.__webglTexture,le),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ne(R,E,K){if(s.bindRenderbuffer(s.RENDERBUFFER,R),E.depthBuffer){const xe=E.depthTexture,ge=xe&&xe.isDepthTexture?xe.type:null,le=U(E.stencilBuffer,ge),Je=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ae=It(E);De(E)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ae,le,E.width,E.height):K?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ae,le,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,le,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Je,s.RENDERBUFFER,R)}else{const xe=E.textures;for(let ge=0;ge<xe.length;ge++){const le=xe[ge],Je=l.convert(le.format,le.colorSpace),Ae=l.convert(le.type),et=D(le.internalFormat,Je,Ae,le.colorSpace),$e=It(E);K&&De(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,$e,et,E.width,E.height):De(E)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,$e,et,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,et,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Fe(R,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const xe=r.get(E.depthTexture);xe.__renderTarget=E,(!xe.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),de(E.depthTexture,0);const ge=xe.__webglTexture,le=It(E);if(E.depthTexture.format===Po)De(E)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ge,0,le):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ge,0);else if(E.depthTexture.format===Lo)De(E)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ge,0,le):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ge,0);else throw new Error("Unknown depthTexture format")}function yt(R){const E=r.get(R),K=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){const xe=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),xe){const ge=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,xe.removeEventListener("dispose",ge)};xe.addEventListener("dispose",ge),E.__depthDisposeCallback=ge}E.__boundDepthTexture=xe}if(R.depthTexture&&!E.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");const xe=R.texture.mipmaps;xe&&xe.length>0?Fe(E.__webglFramebuffer[0],R):Fe(E.__webglFramebuffer,R)}else if(K){E.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[xe]),E.__webglDepthbuffer[xe]===void 0)E.__webglDepthbuffer[xe]=s.createRenderbuffer(),Ne(E.__webglDepthbuffer[xe],R,!1);else{const ge=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=E.__webglDepthbuffer[xe];s.bindRenderbuffer(s.RENDERBUFFER,le),s.framebufferRenderbuffer(s.FRAMEBUFFER,ge,s.RENDERBUFFER,le)}}else{const xe=R.texture.mipmaps;if(xe&&xe.length>0?t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),Ne(E.__webglDepthbuffer,R,!1);else{const ge=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,le),s.framebufferRenderbuffer(s.FRAMEBUFFER,ge,s.RENDERBUFFER,le)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ln(R,E,K){const xe=r.get(R);E!==void 0&&Se(xe.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),K!==void 0&&yt(R)}function lt(R){const E=R.texture,K=r.get(R),xe=r.get(E);R.addEventListener("dispose",O);const ge=R.textures,le=R.isWebGLCubeRenderTarget===!0,Je=ge.length>1;if(Je||(xe.__webglTexture===void 0&&(xe.__webglTexture=s.createTexture()),xe.__version=E.version,c.memory.textures++),le){K.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)if(E.mipmaps&&E.mipmaps.length>0){K.__webglFramebuffer[Ae]=[];for(let et=0;et<E.mipmaps.length;et++)K.__webglFramebuffer[Ae][et]=s.createFramebuffer()}else K.__webglFramebuffer[Ae]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){K.__webglFramebuffer=[];for(let Ae=0;Ae<E.mipmaps.length;Ae++)K.__webglFramebuffer[Ae]=s.createFramebuffer()}else K.__webglFramebuffer=s.createFramebuffer();if(Je)for(let Ae=0,et=ge.length;Ae<et;Ae++){const $e=r.get(ge[Ae]);$e.__webglTexture===void 0&&($e.__webglTexture=s.createTexture(),c.memory.textures++)}if(R.samples>0&&De(R)===!1){K.__webglMultisampledFramebuffer=s.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Ae=0;Ae<ge.length;Ae++){const et=ge[Ae];K.__webglColorRenderbuffer[Ae]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,K.__webglColorRenderbuffer[Ae]);const $e=l.convert(et.format,et.colorSpace),_e=l.convert(et.type),Te=D(et.internalFormat,$e,_e,et.colorSpace,R.isXRRenderTarget===!0),ut=It(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,ut,Te,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.RENDERBUFFER,K.__webglColorRenderbuffer[Ae])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(K.__webglDepthRenderbuffer=s.createRenderbuffer(),Ne(K.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(le){t.bindTexture(s.TEXTURE_CUBE_MAP,xe.__webglTexture),se(s.TEXTURE_CUBE_MAP,E);for(let Ae=0;Ae<6;Ae++)if(E.mipmaps&&E.mipmaps.length>0)for(let et=0;et<E.mipmaps.length;et++)Se(K.__webglFramebuffer[Ae][et],R,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,et);else Se(K.__webglFramebuffer[Ae],R,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0);y(E)&&v(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Je){for(let Ae=0,et=ge.length;Ae<et;Ae++){const $e=ge[Ae],_e=r.get($e);let Te=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Te=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Te,_e.__webglTexture),se(Te,$e),Se(K.__webglFramebuffer,R,$e,s.COLOR_ATTACHMENT0+Ae,Te,0),y($e)&&v(Te)}t.unbindTexture()}else{let Ae=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Ae=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Ae,xe.__webglTexture),se(Ae,E),E.mipmaps&&E.mipmaps.length>0)for(let et=0;et<E.mipmaps.length;et++)Se(K.__webglFramebuffer[et],R,E,s.COLOR_ATTACHMENT0,Ae,et);else Se(K.__webglFramebuffer,R,E,s.COLOR_ATTACHMENT0,Ae,0);y(E)&&v(Ae),t.unbindTexture()}R.depthBuffer&&yt(R)}function Xt(R){const E=R.textures;for(let K=0,xe=E.length;K<xe;K++){const ge=E[K];if(y(ge)){const le=I(R),Je=r.get(ge).__webglTexture;t.bindTexture(le,Je),v(le),t.unbindTexture()}}}const F=[],gt=[];function St(R){if(R.samples>0){if(De(R)===!1){const E=R.textures,K=R.width,xe=R.height;let ge=s.COLOR_BUFFER_BIT;const le=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Je=r.get(R),Ae=E.length>1;if(Ae)for(let $e=0;$e<E.length;$e++)t.bindFramebuffer(s.FRAMEBUFFER,Je.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+$e,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Je.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+$e,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Je.__webglMultisampledFramebuffer);const et=R.texture.mipmaps;et&&et.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Je.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let $e=0;$e<E.length;$e++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ge|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ge|=s.STENCIL_BUFFER_BIT)),Ae){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Je.__webglColorRenderbuffer[$e]);const _e=r.get(E[$e]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,_e,0)}s.blitFramebuffer(0,0,K,xe,0,0,K,xe,ge,s.NEAREST),h===!0&&(F.length=0,gt.length=0,F.push(s.COLOR_ATTACHMENT0+$e),R.depthBuffer&&R.resolveDepthBuffer===!1&&(F.push(le),gt.push(le),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,gt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,F))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Ae)for(let $e=0;$e<E.length;$e++){t.bindFramebuffer(s.FRAMEBUFFER,Je.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+$e,s.RENDERBUFFER,Je.__webglColorRenderbuffer[$e]);const _e=r.get(E[$e]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Je.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+$e,s.TEXTURE_2D,_e,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Je.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&h){const E=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function It(R){return Math.min(o.maxSamples,R.samples)}function De(R){const E=r.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ot(R){const E=c.render.frame;x.get(R)!==E&&(x.set(R,E),R.update())}function Oe(R,E){const K=R.colorSpace,xe=R.format,ge=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||K!==ka&&K!==ps&&(Wt.getTransfer(K)===Kt?(xe!==cr||ge!==Sr)&&Tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):yn("WebGLTextures: Unsupported texture color space:",K)),E}function ot(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(m.width=R.naturalWidth||R.width,m.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(m.width=R.displayWidth,m.height=R.displayHeight):(m.width=R.width,m.height=R.height),m}this.allocateTextureUnit=J,this.resetTextureUnits=Y,this.setTexture2D=de,this.setTexture2DArray=he,this.setTexture3D=me,this.setTextureCube=H,this.rebindTextures=ln,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=Xt,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=De}function r3(s,e){function t(r,o=ps){let l;const c=Wt.getTransfer(o);if(r===Sr)return s.UNSIGNED_BYTE;if(r===Pd)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Ld)return s.UNSIGNED_SHORT_5_5_5_1;if(r===S0)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===M0)return s.UNSIGNED_INT_10F_11F_11F_REV;if(r===_0)return s.BYTE;if(r===y0)return s.SHORT;if(r===Co)return s.UNSIGNED_SHORT;if(r===Rd)return s.INT;if(r===Ws)return s.UNSIGNED_INT;if(r===Gr)return s.FLOAT;if(r===yr)return s.HALF_FLOAT;if(r===E0)return s.ALPHA;if(r===w0)return s.RGB;if(r===cr)return s.RGBA;if(r===Po)return s.DEPTH_COMPONENT;if(r===Lo)return s.DEPTH_STENCIL;if(r===T0)return s.RED;if(r===Dd)return s.RED_INTEGER;if(r===Ud)return s.RG;if(r===Id)return s.RG_INTEGER;if(r===Nd)return s.RGBA_INTEGER;if(r===lu||r===uu||r===cu||r===fu)if(c===Kt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===lu)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===uu)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===cu)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===fu)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===lu)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===uu)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===cu)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===fu)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===$f||r===Kf||r===Zf||r===Qf)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===$f)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Kf)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Zf)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Qf)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Jf||r===ed||r===td)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===Jf||r===ed)return c===Kt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===td)return c===Kt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===nd||r===id||r===rd||r===sd||r===ad||r===od||r===ld||r===ud||r===cd||r===fd||r===dd||r===hd||r===pd||r===md)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===nd)return c===Kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===id)return c===Kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===rd)return c===Kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===sd)return c===Kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===ad)return c===Kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===od)return c===Kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ld)return c===Kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===ud)return c===Kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===cd)return c===Kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===fd)return c===Kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===dd)return c===Kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===hd)return c===Kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===pd)return c===Kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===md)return c===Kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===xd||r===gd||r===vd)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===xd)return c===Kt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===gd)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===vd)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===_d||r===yd||r===Sd||r===Md)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===_d)return l.COMPRESSED_RED_RGTC1_EXT;if(r===yd)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Sd)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Md)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ro?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}const s3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a3=`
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

}`;class o3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const r=new V0(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new Vn({vertexShader:s3,fragmentShader:a3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mi(new Oo(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class l3 extends Va{constructor(e,t){super();const r=this;let o=null,l=1,c=null,d="local-floor",h=1,m=null,x=null,g=null,_=null,S=null,w=null;const b=typeof XRWebGLBinding<"u",y=new o3,v={},I=t.getContextAttributes();let D=null,U=null;const V=[],P=[],O=new ht;let q=null;const C=new Vi;C.viewport=new Sn;const A=new Vi;A.viewport=new Sn;const z=[C,A],Y=new b_;let J=null,ce=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let ue=V[ee];return ue===void 0&&(ue=new Ef,V[ee]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(ee){let ue=V[ee];return ue===void 0&&(ue=new Ef,V[ee]=ue),ue.getGripSpace()},this.getHand=function(ee){let ue=V[ee];return ue===void 0&&(ue=new Ef,V[ee]=ue),ue.getHandSpace()};function de(ee){const ue=P.indexOf(ee.inputSource);if(ue===-1)return;const Se=V[ue];Se!==void 0&&(Se.update(ee.inputSource,ee.frame,m||c),Se.dispatchEvent({type:ee.type,data:ee.inputSource}))}function he(){o.removeEventListener("select",de),o.removeEventListener("selectstart",de),o.removeEventListener("selectend",de),o.removeEventListener("squeeze",de),o.removeEventListener("squeezestart",de),o.removeEventListener("squeezeend",de),o.removeEventListener("end",he),o.removeEventListener("inputsourceschange",me);for(let ee=0;ee<V.length;ee++){const ue=P[ee];ue!==null&&(P[ee]=null,V[ee].disconnect(ue))}J=null,ce=null,y.reset();for(const ee in v)delete v[ee];e.setRenderTarget(D),S=null,_=null,g=null,o=null,U=null,Ge.stop(),r.isPresenting=!1,e.setPixelRatio(q),e.setSize(O.width,O.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){l=ee,r.isPresenting===!0&&Tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){d=ee,r.isPresenting===!0&&Tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||c},this.setReferenceSpace=function(ee){m=ee},this.getBaseLayer=function(){return _!==null?_:S},this.getBinding=function(){return g===null&&b&&(g=new XRWebGLBinding(o,t)),g},this.getFrame=function(){return w},this.getSession=function(){return o},this.setSession=async function(ee){if(o=ee,o!==null){if(D=e.getRenderTarget(),o.addEventListener("select",de),o.addEventListener("selectstart",de),o.addEventListener("selectend",de),o.addEventListener("squeeze",de),o.addEventListener("squeezestart",de),o.addEventListener("squeezeend",de),o.addEventListener("end",he),o.addEventListener("inputsourceschange",me),I.xrCompatible!==!0&&await t.makeXRCompatible(),q=e.getPixelRatio(),e.getSize(O),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Ne=null,Fe=null;I.depth&&(Fe=I.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=I.stencil?Lo:Po,Ne=I.stencil?Ro:Ws);const yt={colorFormat:t.RGBA8,depthFormat:Fe,scaleFactor:l};g=this.getBinding(),_=g.createProjectionLayer(yt),o.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),U=new fr(_.textureWidth,_.textureHeight,{format:cr,type:Sr,depthTexture:new z0(_.textureWidth,_.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:I.stencil,colorSpace:e.outputColorSpace,samples:I.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}else{const Se={antialias:I.antialias,alpha:!0,depth:I.depth,stencil:I.stencil,framebufferScaleFactor:l};S=new XRWebGLLayer(o,t,Se),o.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),U=new fr(S.framebufferWidth,S.framebufferHeight,{format:cr,type:Sr,colorSpace:e.outputColorSpace,stencilBuffer:I.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(h),m=null,c=await o.requestReferenceSpace(d),Ge.setContext(o),Ge.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function me(ee){for(let ue=0;ue<ee.removed.length;ue++){const Se=ee.removed[ue],Ne=P.indexOf(Se);Ne>=0&&(P[Ne]=null,V[Ne].disconnect(Se))}for(let ue=0;ue<ee.added.length;ue++){const Se=ee.added[ue];let Ne=P.indexOf(Se);if(Ne===-1){for(let yt=0;yt<V.length;yt++)if(yt>=P.length){P.push(Se),Ne=yt;break}else if(P[yt]===null){P[yt]=Se,Ne=yt;break}if(Ne===-1)break}const Fe=V[Ne];Fe&&Fe.connect(Se)}}const H=new ie,oe=new ie;function ne(ee,ue,Se){H.setFromMatrixPosition(ue.matrixWorld),oe.setFromMatrixPosition(Se.matrixWorld);const Ne=H.distanceTo(oe),Fe=ue.projectionMatrix.elements,yt=Se.projectionMatrix.elements,ln=Fe[14]/(Fe[10]-1),lt=Fe[14]/(Fe[10]+1),Xt=(Fe[9]+1)/Fe[5],F=(Fe[9]-1)/Fe[5],gt=(Fe[8]-1)/Fe[0],St=(yt[8]+1)/yt[0],It=ln*gt,De=ln*St,Ot=Ne/(-gt+St),Oe=Ot*-gt;if(ue.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(Oe),ee.translateZ(Ot),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),Fe[10]===-1)ee.projectionMatrix.copy(ue.projectionMatrix),ee.projectionMatrixInverse.copy(ue.projectionMatrixInverse);else{const ot=ln+Ot,R=lt+Ot,E=It-Oe,K=De+(Ne-Oe),xe=Xt*lt/R*ot,ge=F*lt/R*ot;ee.projectionMatrix.makePerspective(E,K,xe,ge,ot,R),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function N(ee,ue){ue===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(ue.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(o===null)return;let ue=ee.near,Se=ee.far;y.texture!==null&&(y.depthNear>0&&(ue=y.depthNear),y.depthFar>0&&(Se=y.depthFar)),Y.near=A.near=C.near=ue,Y.far=A.far=C.far=Se,(J!==Y.near||ce!==Y.far)&&(o.updateRenderState({depthNear:Y.near,depthFar:Y.far}),J=Y.near,ce=Y.far),Y.layers.mask=ee.layers.mask|6,C.layers.mask=Y.layers.mask&3,A.layers.mask=Y.layers.mask&5;const Ne=ee.parent,Fe=Y.cameras;N(Y,Ne);for(let yt=0;yt<Fe.length;yt++)N(Fe[yt],Ne);Fe.length===2?ne(Y,C,A):Y.projectionMatrix.copy(C.projectionMatrix),se(ee,Y,Ne)};function se(ee,ue,Se){Se===null?ee.matrix.copy(ue.matrixWorld):(ee.matrix.copy(Se.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(ue.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(ue.projectionMatrix),ee.projectionMatrixInverse.copy(ue.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Io*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(_===null&&S===null))return h},this.setFoveation=function(ee){h=ee,_!==null&&(_.fixedFoveation=ee),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=ee)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(Y)},this.getCameraTexture=function(ee){return v[ee]};let Ie=null;function ze(ee,ue){if(x=ue.getViewerPose(m||c),w=ue,x!==null){const Se=x.views;S!==null&&(e.setRenderTargetFramebuffer(U,S.framebuffer),e.setRenderTarget(U));let Ne=!1;Se.length!==Y.cameras.length&&(Y.cameras.length=0,Ne=!0);for(let lt=0;lt<Se.length;lt++){const Xt=Se[lt];let F=null;if(S!==null)F=S.getViewport(Xt);else{const St=g.getViewSubImage(_,Xt);F=St.viewport,lt===0&&(e.setRenderTargetTextures(U,St.colorTexture,St.depthStencilTexture),e.setRenderTarget(U))}let gt=z[lt];gt===void 0&&(gt=new Vi,gt.layers.enable(lt),gt.viewport=new Sn,z[lt]=gt),gt.matrix.fromArray(Xt.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(Xt.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(F.x,F.y,F.width,F.height),lt===0&&(Y.matrix.copy(gt.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),Ne===!0&&Y.cameras.push(gt)}const Fe=o.enabledFeatures;if(Fe&&Fe.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&b){g=r.getBinding();const lt=g.getDepthInformation(Se[0]);lt&&lt.isValid&&lt.texture&&y.init(lt,o.renderState)}if(Fe&&Fe.includes("camera-access")&&b){e.state.unbindTexture(),g=r.getBinding();for(let lt=0;lt<Se.length;lt++){const Xt=Se[lt].camera;if(Xt){let F=v[Xt];F||(F=new V0,v[Xt]=F);const gt=g.getCameraImage(Xt);F.sourceTexture=gt}}}}for(let Se=0;Se<V.length;Se++){const Ne=P[Se],Fe=V[Se];Ne!==null&&Fe!==void 0&&Fe.update(Ne,ue,m||c)}Ie&&Ie(ee,ue),ue.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ue}),w=null}const Ge=new G0;Ge.setAnimationLoop(ze),this.setAnimationLoop=function(ee){Ie=ee},this.dispose=function(){}}}const Os=new Mr,u3=new dn;function c3(s,e){function t(y,v){y.matrixAutoUpdate===!0&&y.updateMatrix(),v.value.copy(y.matrix)}function r(y,v){v.color.getRGB(y.fogColor.value,N0(s)),v.isFog?(y.fogNear.value=v.near,y.fogFar.value=v.far):v.isFogExp2&&(y.fogDensity.value=v.density)}function o(y,v,I,D,U){v.isMeshBasicMaterial||v.isMeshLambertMaterial?l(y,v):v.isMeshToonMaterial?(l(y,v),g(y,v)):v.isMeshPhongMaterial?(l(y,v),x(y,v)):v.isMeshStandardMaterial?(l(y,v),_(y,v),v.isMeshPhysicalMaterial&&S(y,v,U)):v.isMeshMatcapMaterial?(l(y,v),w(y,v)):v.isMeshDepthMaterial?l(y,v):v.isMeshDistanceMaterial?(l(y,v),b(y,v)):v.isMeshNormalMaterial?l(y,v):v.isLineBasicMaterial?(c(y,v),v.isLineDashedMaterial&&d(y,v)):v.isPointsMaterial?h(y,v,I,D):v.isSpriteMaterial?m(y,v):v.isShadowMaterial?(y.color.value.copy(v.color),y.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function l(y,v){y.opacity.value=v.opacity,v.color&&y.diffuse.value.copy(v.color),v.emissive&&y.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(y.map.value=v.map,t(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,t(v.alphaMap,y.alphaMapTransform)),v.bumpMap&&(y.bumpMap.value=v.bumpMap,t(v.bumpMap,y.bumpMapTransform),y.bumpScale.value=v.bumpScale,v.side===Ei&&(y.bumpScale.value*=-1)),v.normalMap&&(y.normalMap.value=v.normalMap,t(v.normalMap,y.normalMapTransform),y.normalScale.value.copy(v.normalScale),v.side===Ei&&y.normalScale.value.negate()),v.displacementMap&&(y.displacementMap.value=v.displacementMap,t(v.displacementMap,y.displacementMapTransform),y.displacementScale.value=v.displacementScale,y.displacementBias.value=v.displacementBias),v.emissiveMap&&(y.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,y.emissiveMapTransform)),v.specularMap&&(y.specularMap.value=v.specularMap,t(v.specularMap,y.specularMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest);const I=e.get(v),D=I.envMap,U=I.envMapRotation;D&&(y.envMap.value=D,Os.copy(U),Os.x*=-1,Os.y*=-1,Os.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(Os.y*=-1,Os.z*=-1),y.envMapRotation.value.setFromMatrix4(u3.makeRotationFromEuler(Os)),y.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=v.reflectivity,y.ior.value=v.ior,y.refractionRatio.value=v.refractionRatio),v.lightMap&&(y.lightMap.value=v.lightMap,y.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,y.lightMapTransform)),v.aoMap&&(y.aoMap.value=v.aoMap,y.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,y.aoMapTransform))}function c(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,v.map&&(y.map.value=v.map,t(v.map,y.mapTransform))}function d(y,v){y.dashSize.value=v.dashSize,y.totalSize.value=v.dashSize+v.gapSize,y.scale.value=v.scale}function h(y,v,I,D){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.size.value=v.size*I,y.scale.value=D*.5,v.map&&(y.map.value=v.map,t(v.map,y.uvTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,t(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function m(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.rotation.value=v.rotation,v.map&&(y.map.value=v.map,t(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,t(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function x(y,v){y.specular.value.copy(v.specular),y.shininess.value=Math.max(v.shininess,1e-4)}function g(y,v){v.gradientMap&&(y.gradientMap.value=v.gradientMap)}function _(y,v){y.metalness.value=v.metalness,v.metalnessMap&&(y.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,y.metalnessMapTransform)),y.roughness.value=v.roughness,v.roughnessMap&&(y.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,y.roughnessMapTransform)),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)}function S(y,v,I){y.ior.value=v.ior,v.sheen>0&&(y.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),y.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(y.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,y.sheenColorMapTransform)),v.sheenRoughnessMap&&(y.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,y.sheenRoughnessMapTransform))),v.clearcoat>0&&(y.clearcoat.value=v.clearcoat,y.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(y.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,y.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(y.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Ei&&y.clearcoatNormalScale.value.negate())),v.dispersion>0&&(y.dispersion.value=v.dispersion),v.iridescence>0&&(y.iridescence.value=v.iridescence,y.iridescenceIOR.value=v.iridescenceIOR,y.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(y.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,y.iridescenceMapTransform)),v.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),v.transmission>0&&(y.transmission.value=v.transmission,y.transmissionSamplerMap.value=I.texture,y.transmissionSamplerSize.value.set(I.width,I.height),v.transmissionMap&&(y.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,y.transmissionMapTransform)),y.thickness.value=v.thickness,v.thicknessMap&&(y.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=v.attenuationDistance,y.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(y.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(y.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=v.specularIntensity,y.specularColor.value.copy(v.specularColor),v.specularColorMap&&(y.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,y.specularColorMapTransform)),v.specularIntensityMap&&(y.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,y.specularIntensityMapTransform))}function w(y,v){v.matcap&&(y.matcap.value=v.matcap)}function b(y,v){const I=e.get(v).light;y.referencePosition.value.setFromMatrixPosition(I.matrixWorld),y.nearDistance.value=I.shadow.camera.near,y.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function f3(s,e,t,r){let o={},l={},c=[];const d=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function h(I,D){const U=D.program;r.uniformBlockBinding(I,U)}function m(I,D){let U=o[I.id];U===void 0&&(w(I),U=x(I),o[I.id]=U,I.addEventListener("dispose",y));const V=D.program;r.updateUBOMapping(I,V);const P=e.render.frame;l[I.id]!==P&&(_(I),l[I.id]=P)}function x(I){const D=g();I.__bindingPointIndex=D;const U=s.createBuffer(),V=I.__size,P=I.usage;return s.bindBuffer(s.UNIFORM_BUFFER,U),s.bufferData(s.UNIFORM_BUFFER,V,P),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,D,U),U}function g(){for(let I=0;I<d;I++)if(c.indexOf(I)===-1)return c.push(I),I;return yn("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(I){const D=o[I.id],U=I.uniforms,V=I.__cache;s.bindBuffer(s.UNIFORM_BUFFER,D);for(let P=0,O=U.length;P<O;P++){const q=Array.isArray(U[P])?U[P]:[U[P]];for(let C=0,A=q.length;C<A;C++){const z=q[C];if(S(z,P,C,V)===!0){const Y=z.__offset,J=Array.isArray(z.value)?z.value:[z.value];let ce=0;for(let de=0;de<J.length;de++){const he=J[de],me=b(he);typeof he=="number"||typeof he=="boolean"?(z.__data[0]=he,s.bufferSubData(s.UNIFORM_BUFFER,Y+ce,z.__data)):he.isMatrix3?(z.__data[0]=he.elements[0],z.__data[1]=he.elements[1],z.__data[2]=he.elements[2],z.__data[3]=0,z.__data[4]=he.elements[3],z.__data[5]=he.elements[4],z.__data[6]=he.elements[5],z.__data[7]=0,z.__data[8]=he.elements[6],z.__data[9]=he.elements[7],z.__data[10]=he.elements[8],z.__data[11]=0):(he.toArray(z.__data,ce),ce+=me.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,Y,z.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function S(I,D,U,V){const P=I.value,O=D+"_"+U;if(V[O]===void 0)return typeof P=="number"||typeof P=="boolean"?V[O]=P:V[O]=P.clone(),!0;{const q=V[O];if(typeof P=="number"||typeof P=="boolean"){if(q!==P)return V[O]=P,!0}else if(q.equals(P)===!1)return q.copy(P),!0}return!1}function w(I){const D=I.uniforms;let U=0;const V=16;for(let O=0,q=D.length;O<q;O++){const C=Array.isArray(D[O])?D[O]:[D[O]];for(let A=0,z=C.length;A<z;A++){const Y=C[A],J=Array.isArray(Y.value)?Y.value:[Y.value];for(let ce=0,de=J.length;ce<de;ce++){const he=J[ce],me=b(he),H=U%V,oe=H%me.boundary,ne=H+oe;U+=oe,ne!==0&&V-ne<me.storage&&(U+=V-ne),Y.__data=new Float32Array(me.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=U,U+=me.storage}}}const P=U%V;return P>0&&(U+=V-P),I.__size=U,I.__cache={},this}function b(I){const D={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(D.boundary=4,D.storage=4):I.isVector2?(D.boundary=8,D.storage=8):I.isVector3||I.isColor?(D.boundary=16,D.storage=12):I.isVector4?(D.boundary=16,D.storage=16):I.isMatrix3?(D.boundary=48,D.storage=48):I.isMatrix4?(D.boundary=64,D.storage=64):I.isTexture?Tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Tt("WebGLRenderer: Unsupported uniform value type.",I),D}function y(I){const D=I.target;D.removeEventListener("dispose",y);const U=c.indexOf(D.__bindingPointIndex);c.splice(U,1),s.deleteBuffer(o[D.id]),delete o[D.id],delete l[D.id]}function v(){for(const I in o)s.deleteBuffer(o[I]);c=[],o={},l={}}return{bind:h,update:m,dispose:v}}const d3=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let Br=null;function h3(){return Br===null&&(Br=new f_(d3,32,32,Ud,yr),Br.minFilter=Gi,Br.magFilter=Gi,Br.wrapS=Hr,Br.wrapT=Hr,Br.generateMipmaps=!1,Br.needsUpdate=!0),Br}class p3{constructor(e={}){const{canvas:t=Sv(),context:r=null,depth:o=!0,stencil:l=!1,alpha:c=!1,antialias:d=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:m=!1,powerPreference:x="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:_=!1}=e;this.isWebGLRenderer=!0;let S;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=r.getContextAttributes().alpha}else S=c;const w=new Set([Nd,Id,Dd]),b=new Set([Sr,Ws,Co,Ro,Pd,Ld]),y=new Uint32Array(4),v=new Int32Array(4);let I=null,D=null;const U=[],V=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let O=!1;this._outputColorSpace=Pi;let q=0,C=0,A=null,z=-1,Y=null;const J=new Sn,ce=new Sn;let de=null;const he=new xt(0);let me=0,H=t.width,oe=t.height,ne=1,N=null,se=null;const Ie=new Sn(0,0,H,oe),ze=new Sn(0,0,H,oe);let Ge=!1;const ee=new zd;let ue=!1,Se=!1;const Ne=new dn,Fe=new ie,yt=new Sn,ln={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let lt=!1;function Xt(){return A===null?ne:1}let F=r;function gt(T,W){return t.getContext(T,W)}try{const T={alpha:!0,depth:o,stencil:l,antialias:d,premultipliedAlpha:h,preserveDrawingBuffer:m,powerPreference:x,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Cd}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",be,!1),F===null){const W="webgl2";if(F=gt(W,T),F===null)throw gt(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw T("WebGLRenderer: "+T.message),T}let St,It,De,Ot,Oe,ot,R,E,K,xe,ge,le,Je,Ae,et,$e,_e,Te,ut,rt,Le,ct,k,Re;function te(){St=new MM(F),St.init(),ct=new r3(F,St),It=new hM(F,St,e,ct),De=new n3(F,St),It.reversedDepthBuffer&&_&&De.buffers.depth.setReversed(!0),Ot=new TM(F),Oe=new G1,ot=new i3(F,St,De,Oe,It,ct,Ot),R=new mM(P),E=new SM(P),K=new R_(F),k=new fM(F,K),xe=new EM(F,K,Ot,k),ge=new AM(F,xe,K,Ot),ut=new bM(F,It,ot),$e=new pM(Oe),le=new H1(P,R,E,St,It,k,$e),Je=new c3(P,Oe),Ae=new X1,et=new Z1(St),Te=new cM(P,R,E,De,ge,S,h),_e=new e3(P,ge,It),Re=new f3(F,Ot,It,De),rt=new dM(F,St,Ot),Le=new wM(F,St,Ot),Ot.programs=le.programs,P.capabilities=It,P.extensions=St,P.properties=Oe,P.renderLists=Ae,P.shadowMap=_e,P.state=De,P.info=Ot}te();const ae=new l3(P,F);this.xr=ae,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const T=St.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=St.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(T){T!==void 0&&(ne=T,this.setSize(H,oe,!1))},this.getSize=function(T){return T.set(H,oe)},this.setSize=function(T,W,j=!0){if(ae.isPresenting){Tt("WebGLRenderer: Can't change size while VR device is presenting.");return}H=T,oe=W,t.width=Math.floor(T*ne),t.height=Math.floor(W*ne),j===!0&&(t.style.width=T+"px",t.style.height=W+"px"),this.setViewport(0,0,T,W)},this.getDrawingBufferSize=function(T){return T.set(H*ne,oe*ne).floor()},this.setDrawingBufferSize=function(T,W,j){H=T,oe=W,ne=j,t.width=Math.floor(T*j),t.height=Math.floor(W*j),this.setViewport(0,0,T,W)},this.getCurrentViewport=function(T){return T.copy(J)},this.getViewport=function(T){return T.copy(Ie)},this.setViewport=function(T,W,j,Q){T.isVector4?Ie.set(T.x,T.y,T.z,T.w):Ie.set(T,W,j,Q),De.viewport(J.copy(Ie).multiplyScalar(ne).round())},this.getScissor=function(T){return T.copy(ze)},this.setScissor=function(T,W,j,Q){T.isVector4?ze.set(T.x,T.y,T.z,T.w):ze.set(T,W,j,Q),De.scissor(ce.copy(ze).multiplyScalar(ne).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(T){De.setScissorTest(Ge=T)},this.setOpaqueSort=function(T){N=T},this.setTransparentSort=function(T){se=T},this.getClearColor=function(T){return T.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(T=!0,W=!0,j=!0){let Q=0;if(T){let X=!1;if(A!==null){const Ee=A.texture.format;X=w.has(Ee)}if(X){const Ee=A.texture.type,Ce=b.has(Ee),Ve=Te.getClearColor(),Ue=Te.getClearAlpha(),We=Ve.r,ke=Ve.g,He=Ve.b;Ce?(y[0]=We,y[1]=ke,y[2]=He,y[3]=Ue,F.clearBufferuiv(F.COLOR,0,y)):(v[0]=We,v[1]=ke,v[2]=He,v[3]=Ue,F.clearBufferiv(F.COLOR,0,v))}else Q|=F.COLOR_BUFFER_BIT}W&&(Q|=F.DEPTH_BUFFER_BIT),j&&(Q|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Te.dispose(),Ae.dispose(),et.dispose(),Oe.dispose(),R.dispose(),E.dispose(),ge.dispose(),k.dispose(),Re.dispose(),le.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",bt),ae.removeEventListener("sessionend",Gn),en.stop()};function pe(T){T.preventDefault(),xu("WebGLRenderer: Context Lost."),O=!0}function fe(){xu("WebGLRenderer: Context Restored."),O=!1;const T=Ot.autoReset,W=_e.enabled,j=_e.autoUpdate,Q=_e.needsUpdate,X=_e.type;te(),Ot.autoReset=T,_e.enabled=W,_e.autoUpdate=j,_e.needsUpdate=Q,_e.type=X}function be(T){yn("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Qe(T){const W=T.target;W.removeEventListener("dispose",Qe),pt(W)}function pt(T){wt(T),Oe.remove(T)}function wt(T){const W=Oe.get(T).programs;W!==void 0&&(W.forEach(function(j){le.releaseProgram(j)}),T.isShaderMaterial&&le.releaseShaderCache(T))}this.renderBufferDirect=function(T,W,j,Q,X,Ee){W===null&&(W=ln);const Ce=X.isMesh&&X.matrixWorld.determinant()<0,Ve=hn(T,W,j,Q,X);De.setMaterial(Q,Ce);let Ue=j.index,We=1;if(Q.wireframe===!0){if(Ue=xe.getWireframeAttribute(j),Ue===void 0)return;We=2}const ke=j.drawRange,He=j.attributes.position;let st=ke.start*We,Nt=(ke.start+ke.count)*We;Ee!==null&&(st=Math.max(st,Ee.start*We),Nt=Math.min(Nt,(Ee.start+Ee.count)*We)),Ue!==null?(st=Math.max(st,0),Nt=Math.min(Nt,Ue.count)):He!=null&&(st=Math.max(st,0),Nt=Math.min(Nt,He.count));const jt=Nt-st;if(jt<0||jt===1/0)return;k.setup(X,Q,Ve,j,Ue);let Vt,At=rt;if(Ue!==null&&(Vt=K.get(Ue),At=Le,At.setIndex(Vt)),X.isMesh)Q.wireframe===!0?(De.setLineWidth(Q.wireframeLinewidth*Xt()),At.setMode(F.LINES)):At.setMode(F.TRIANGLES);else if(X.isLine){let je=Q.linewidth;je===void 0&&(je=1),De.setLineWidth(je*Xt()),X.isLineSegments?At.setMode(F.LINES):X.isLineLoop?At.setMode(F.LINE_LOOP):At.setMode(F.LINE_STRIP)}else X.isPoints?At.setMode(F.POINTS):X.isSprite&&At.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Uo("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),At.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(St.get("WEBGL_multi_draw"))At.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const je=X._multiDrawStarts,Ht=X._multiDrawCounts,Pt=X._multiDrawCount,An=Ue?K.get(Ue).bytesPerElement:1,dr=Oe.get(Q).currentProgram.getUniforms();for(let wn=0;wn<Pt;wn++)dr.setValue(F,"_gl_DrawID",wn),At.render(je[wn]/An,Ht[wn])}else if(X.isInstancedMesh)At.renderInstances(st,jt,X.count);else if(j.isInstancedBufferGeometry){const je=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ht=Math.min(j.instanceCount,je);At.renderInstances(st,jt,Ht)}else At.render(st,jt)};function Zt(T,W,j){T.transparent===!0&&T.side===Vr&&T.forceSinglePass===!1?(T.side=Ei,T.needsUpdate=!0,Rt(T,W,j),T.side=vs,T.needsUpdate=!0,Rt(T,W,j),T.side=Vr):Rt(T,W,j)}this.compile=function(T,W,j=null){j===null&&(j=T),D=et.get(j),D.init(W),V.push(D),j.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(D.pushLight(X),X.castShadow&&D.pushShadow(X))}),T!==j&&T.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(D.pushLight(X),X.castShadow&&D.pushShadow(X))}),D.setupLights();const Q=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const Ee=X.material;if(Ee)if(Array.isArray(Ee))for(let Ce=0;Ce<Ee.length;Ce++){const Ve=Ee[Ce];Zt(Ve,j,X),Q.add(Ve)}else Zt(Ee,j,X),Q.add(Ee)}),D=V.pop(),Q},this.compileAsync=function(T,W,j=null){const Q=this.compile(T,W,j);return new Promise(X=>{function Ee(){if(Q.forEach(function(Ce){Oe.get(Ce).currentProgram.isReady()&&Q.delete(Ce)}),Q.size===0){X(T);return}setTimeout(Ee,10)}St.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Qt=null;function Yt(T){Qt&&Qt(T)}function bt(){en.stop()}function Gn(){en.start()}const en=new G0;en.setAnimationLoop(Yt),typeof self<"u"&&en.setContext(self),this.setAnimationLoop=function(T){Qt=T,ae.setAnimationLoop(T),T===null?en.stop():en.start()},ae.addEventListener("sessionstart",bt),ae.addEventListener("sessionend",Gn),this.render=function(T,W){if(W!==void 0&&W.isCamera!==!0){yn("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(W),W=ae.getCamera()),T.isScene===!0&&T.onBeforeRender(P,T,W,A),D=et.get(T,V.length),D.init(W),V.push(D),Ne.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),ee.setFromProjectionMatrix(Ne,vr,W.reversedDepth),Se=this.localClippingEnabled,ue=$e.init(this.clippingPlanes,Se),I=Ae.get(T,U.length),I.init(),U.push(I),ae.enabled===!0&&ae.isPresenting===!0){const Ee=P.xr.getDepthSensingMesh();Ee!==null&&Mn(Ee,W,-1/0,P.sortObjects)}Mn(T,W,0,P.sortObjects),I.finish(),P.sortObjects===!0&&I.sort(N,se),lt=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,lt&&Te.addToRenderList(I,T),this.info.render.frame++,ue===!0&&$e.beginShadows();const j=D.state.shadowsArray;_e.render(j,T,W),ue===!0&&$e.endShadows(),this.info.autoReset===!0&&this.info.reset();const Q=I.opaque,X=I.transmissive;if(D.setupLights(),W.isArrayCamera){const Ee=W.cameras;if(X.length>0)for(let Ce=0,Ve=Ee.length;Ce<Ve;Ce++){const Ue=Ee[Ce];Wn(Q,X,T,Ue)}lt&&Te.render(T);for(let Ce=0,Ve=Ee.length;Ce<Ve;Ce++){const Ue=Ee[Ce];bn(I,T,Ue,Ue.viewport)}}else X.length>0&&Wn(Q,X,T,W),lt&&Te.render(T),bn(I,T,W);A!==null&&C===0&&(ot.updateMultisampleRenderTarget(A),ot.updateRenderTargetMipmap(A)),T.isScene===!0&&T.onAfterRender(P,T,W),k.resetDefaultState(),z=-1,Y=null,V.pop(),V.length>0?(D=V[V.length-1],ue===!0&&$e.setGlobalState(P.clippingPlanes,D.state.camera)):D=null,U.pop(),U.length>0?I=U[U.length-1]:I=null};function Mn(T,W,j,Q){if(T.visible===!1)return;if(T.layers.test(W.layers)){if(T.isGroup)j=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(W);else if(T.isLight)D.pushLight(T),T.castShadow&&D.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||ee.intersectsSprite(T)){Q&&yt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ne);const Ce=ge.update(T),Ve=T.material;Ve.visible&&I.push(T,Ce,Ve,j,yt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||ee.intersectsObject(T))){const Ce=ge.update(T),Ve=T.material;if(Q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),yt.copy(T.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),yt.copy(Ce.boundingSphere.center)),yt.applyMatrix4(T.matrixWorld).applyMatrix4(Ne)),Array.isArray(Ve)){const Ue=Ce.groups;for(let We=0,ke=Ue.length;We<ke;We++){const He=Ue[We],st=Ve[He.materialIndex];st&&st.visible&&I.push(T,Ce,st,j,yt.z,He)}}else Ve.visible&&I.push(T,Ce,Ve,j,yt.z,null)}}const Ee=T.children;for(let Ce=0,Ve=Ee.length;Ce<Ve;Ce++)Mn(Ee[Ce],W,j,Q)}function bn(T,W,j,Q){const{opaque:X,transmissive:Ee,transparent:Ce}=T;D.setupLightsView(j),ue===!0&&$e.setGlobalState(P.clippingPlanes,j),Q&&De.viewport(J.copy(Q)),X.length>0&&Mt(X,W,j),Ee.length>0&&Mt(Ee,W,j),Ce.length>0&&Mt(Ce,W,j),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function Wn(T,W,j,Q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;D.state.transmissionRenderTarget[Q.id]===void 0&&(D.state.transmissionRenderTarget[Q.id]=new fr(1,1,{generateMipmaps:!0,type:St.has("EXT_color_buffer_half_float")||St.has("EXT_color_buffer_float")?yr:Sr,minFilter:Hs,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Wt.workingColorSpace}));const Ee=D.state.transmissionRenderTarget[Q.id],Ce=Q.viewport||J;Ee.setSize(Ce.z*P.transmissionResolutionScale,Ce.w*P.transmissionResolutionScale);const Ve=P.getRenderTarget(),Ue=P.getActiveCubeFace(),We=P.getActiveMipmapLevel();P.setRenderTarget(Ee),P.getClearColor(he),me=P.getClearAlpha(),me<1&&P.setClearColor(16777215,.5),P.clear(),lt&&Te.render(j);const ke=P.toneMapping;P.toneMapping=xs;const He=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),D.setupLightsView(Q),ue===!0&&$e.setGlobalState(P.clippingPlanes,Q),Mt(T,j,Q),ot.updateMultisampleRenderTarget(Ee),ot.updateRenderTargetMipmap(Ee),St.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let Nt=0,jt=W.length;Nt<jt;Nt++){const Vt=W[Nt],{object:At,geometry:je,material:Ht,group:Pt}=Vt;if(Ht.side===Vr&&At.layers.test(Q.layers)){const An=Ht.side;Ht.side=Ei,Ht.needsUpdate=!0,Ut(At,j,Q,je,Ht,Pt),Ht.side=An,Ht.needsUpdate=!0,st=!0}}st===!0&&(ot.updateMultisampleRenderTarget(Ee),ot.updateRenderTargetMipmap(Ee))}P.setRenderTarget(Ve,Ue,We),P.setClearColor(he,me),He!==void 0&&(Q.viewport=He),P.toneMapping=ke}function Mt(T,W,j){const Q=W.isScene===!0?W.overrideMaterial:null;for(let X=0,Ee=T.length;X<Ee;X++){const Ce=T[X],{object:Ve,geometry:Ue,group:We}=Ce;let ke=Ce.material;ke.allowOverride===!0&&Q!==null&&(ke=Q),Ve.layers.test(j.layers)&&Ut(Ve,W,j,Ue,ke,We)}}function Ut(T,W,j,Q,X,Ee){T.onBeforeRender(P,W,j,Q,X,Ee),T.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(P,W,j,Q,T,Ee),X.transparent===!0&&X.side===Vr&&X.forceSinglePass===!1?(X.side=Ei,X.needsUpdate=!0,P.renderBufferDirect(j,W,Q,X,T,Ee),X.side=vs,X.needsUpdate=!0,P.renderBufferDirect(j,W,Q,X,T,Ee),X.side=Vr):P.renderBufferDirect(j,W,Q,X,T,Ee),T.onAfterRender(P,W,j,Q,X,Ee)}function Rt(T,W,j){W.isScene!==!0&&(W=ln);const Q=Oe.get(T),X=D.state.lights,Ee=D.state.shadowsArray,Ce=X.state.version,Ve=le.getParameters(T,X.state,Ee,W,j),Ue=le.getProgramCacheKey(Ve);let We=Q.programs;Q.environment=T.isMeshStandardMaterial?W.environment:null,Q.fog=W.fog,Q.envMap=(T.isMeshStandardMaterial?E:R).get(T.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&T.envMap===null?W.environmentRotation:T.envMapRotation,We===void 0&&(T.addEventListener("dispose",Qe),We=new Map,Q.programs=We);let ke=We.get(Ue);if(ke!==void 0){if(Q.currentProgram===ke&&Q.lightsStateVersion===Ce)return kt(T,Ve),ke}else Ve.uniforms=le.getUniforms(T),T.onBeforeCompile(Ve,P),ke=le.acquireProgram(Ve,Ue),We.set(Ue,ke),Q.uniforms=Ve.uniforms;const He=Q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(He.clippingPlanes=$e.uniform),kt(T,Ve),Q.needsLights=zt(T),Q.lightsStateVersion=Ce,Q.needsLights&&(He.ambientLightColor.value=X.state.ambient,He.lightProbe.value=X.state.probe,He.directionalLights.value=X.state.directional,He.directionalLightShadows.value=X.state.directionalShadow,He.spotLights.value=X.state.spot,He.spotLightShadows.value=X.state.spotShadow,He.rectAreaLights.value=X.state.rectArea,He.ltc_1.value=X.state.rectAreaLTC1,He.ltc_2.value=X.state.rectAreaLTC2,He.pointLights.value=X.state.point,He.pointLightShadows.value=X.state.pointShadow,He.hemisphereLights.value=X.state.hemi,He.directionalShadowMap.value=X.state.directionalShadowMap,He.directionalShadowMatrix.value=X.state.directionalShadowMatrix,He.spotShadowMap.value=X.state.spotShadowMap,He.spotLightMatrix.value=X.state.spotLightMatrix,He.spotLightMap.value=X.state.spotLightMap,He.pointShadowMap.value=X.state.pointShadowMap,He.pointShadowMatrix.value=X.state.pointShadowMatrix),Q.currentProgram=ke,Q.uniformsList=null,ke}function Et(T){if(T.uniformsList===null){const W=T.currentProgram.getUniforms();T.uniformsList=du.seqWithValue(W.seq,T.uniforms)}return T.uniformsList}function kt(T,W){const j=Oe.get(T);j.outputColorSpace=W.outputColorSpace,j.batching=W.batching,j.batchingColor=W.batchingColor,j.instancing=W.instancing,j.instancingColor=W.instancingColor,j.instancingMorph=W.instancingMorph,j.skinning=W.skinning,j.morphTargets=W.morphTargets,j.morphNormals=W.morphNormals,j.morphColors=W.morphColors,j.morphTargetsCount=W.morphTargetsCount,j.numClippingPlanes=W.numClippingPlanes,j.numIntersection=W.numClipIntersection,j.vertexAlphas=W.vertexAlphas,j.vertexTangents=W.vertexTangents,j.toneMapping=W.toneMapping}function hn(T,W,j,Q,X){W.isScene!==!0&&(W=ln),ot.resetTextureUnits();const Ee=W.fog,Ce=Q.isMeshStandardMaterial?W.environment:null,Ve=A===null?P.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ka,Ue=(Q.isMeshStandardMaterial?E:R).get(Q.envMap||Ce),We=Q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ke=!!j.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),He=!!j.morphAttributes.position,st=!!j.morphAttributes.normal,Nt=!!j.morphAttributes.color;let jt=xs;Q.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(jt=P.toneMapping);const Vt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,At=Vt!==void 0?Vt.length:0,je=Oe.get(Q),Ht=D.state.lights;if(ue===!0&&(Se===!0||T!==Y)){const mn=T===Y&&Q.id===z;$e.setState(Q,T,mn)}let Pt=!1;Q.version===je.__version?(je.needsLights&&je.lightsStateVersion!==Ht.state.version||je.outputColorSpace!==Ve||X.isBatchedMesh&&je.batching===!1||!X.isBatchedMesh&&je.batching===!0||X.isBatchedMesh&&je.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&je.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&je.instancing===!1||!X.isInstancedMesh&&je.instancing===!0||X.isSkinnedMesh&&je.skinning===!1||!X.isSkinnedMesh&&je.skinning===!0||X.isInstancedMesh&&je.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&je.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&je.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&je.instancingMorph===!1&&X.morphTexture!==null||je.envMap!==Ue||Q.fog===!0&&je.fog!==Ee||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==$e.numPlanes||je.numIntersection!==$e.numIntersection)||je.vertexAlphas!==We||je.vertexTangents!==ke||je.morphTargets!==He||je.morphNormals!==st||je.morphColors!==Nt||je.toneMapping!==jt||je.morphTargetsCount!==At)&&(Pt=!0):(Pt=!0,je.__version=Q.version);let An=je.currentProgram;Pt===!0&&(An=Rt(Q,W,X));let dr=!1,wn=!1,ji=!1;const qt=An.getUniforms(),pn=je.uniforms;if(De.useProgram(An.program)&&(dr=!0,wn=!0,ji=!0),Q.id!==z&&(z=Q.id,wn=!0),dr||Y!==T){De.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),qt.setValue(F,"projectionMatrix",T.projectionMatrix),qt.setValue(F,"viewMatrix",T.matrixWorldInverse);const vt=qt.map.cameraPosition;vt!==void 0&&vt.setValue(F,Fe.setFromMatrixPosition(T.matrixWorld)),It.logarithmicDepthBuffer&&qt.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&qt.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),Y!==T&&(Y=T,wn=!0,ji=!0)}if(X.isSkinnedMesh){qt.setOptional(F,X,"bindMatrix"),qt.setOptional(F,X,"bindMatrixInverse");const mn=X.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),qt.setValue(F,"boneTexture",mn.boneTexture,ot))}X.isBatchedMesh&&(qt.setOptional(F,X,"batchingTexture"),qt.setValue(F,"batchingTexture",X._matricesTexture,ot),qt.setOptional(F,X,"batchingIdTexture"),qt.setValue(F,"batchingIdTexture",X._indirectTexture,ot),qt.setOptional(F,X,"batchingColorTexture"),X._colorsTexture!==null&&qt.setValue(F,"batchingColorTexture",X._colorsTexture,ot));const Nn=j.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&ut.update(X,j,An),(wn||je.receiveShadow!==X.receiveShadow)&&(je.receiveShadow=X.receiveShadow,qt.setValue(F,"receiveShadow",X.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(pn.envMap.value=Ue,pn.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&W.environment!==null&&(pn.envMapIntensity.value=W.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=h3()),wn&&(qt.setValue(F,"toneMappingExposure",P.toneMappingExposure),je.needsLights&&Xi(pn,ji),Ee&&Q.fog===!0&&Je.refreshFogUniforms(pn,Ee),Je.refreshMaterialUniforms(pn,Q,ne,oe,D.state.transmissionRenderTarget[T.id]),du.upload(F,Et(je),pn,ot)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(du.upload(F,Et(je),pn,ot),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&qt.setValue(F,"center",X.center),qt.setValue(F,"modelViewMatrix",X.modelViewMatrix),qt.setValue(F,"normalMatrix",X.normalMatrix),qt.setValue(F,"modelMatrix",X.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){const mn=Q.uniformsGroups;for(let vt=0,Er=mn.length;vt<Er;vt++){const Ke=mn[vt];Re.update(Ke,An),Re.bind(Ke,An)}}return An}function Xi(T,W){T.ambientLightColor.needsUpdate=W,T.lightProbe.needsUpdate=W,T.directionalLights.needsUpdate=W,T.directionalLightShadows.needsUpdate=W,T.pointLights.needsUpdate=W,T.pointLightShadows.needsUpdate=W,T.spotLights.needsUpdate=W,T.spotLightShadows.needsUpdate=W,T.rectAreaLights.needsUpdate=W,T.hemisphereLights.needsUpdate=W}function zt(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(T,W,j){const Q=Oe.get(T);Q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Oe.get(T.texture).__webglTexture=W,Oe.get(T.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:j,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,W){const j=Oe.get(T);j.__webglFramebuffer=W,j.__useDefaultFramebuffer=W===void 0};const En=F.createFramebuffer();this.setRenderTarget=function(T,W=0,j=0){A=T,q=W,C=j;let Q=!0,X=null,Ee=!1,Ce=!1;if(T){const Ue=Oe.get(T);if(Ue.__useDefaultFramebuffer!==void 0)De.bindFramebuffer(F.FRAMEBUFFER,null),Q=!1;else if(Ue.__webglFramebuffer===void 0)ot.setupRenderTarget(T);else if(Ue.__hasExternalTextures)ot.rebindTextures(T,Oe.get(T.texture).__webglTexture,Oe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const He=T.depthTexture;if(Ue.__boundDepthTexture!==He){if(He!==null&&Oe.has(He)&&(T.width!==He.image.width||T.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ot.setupDepthRenderbuffer(T)}}const We=T.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Ce=!0);const ke=Oe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ke[W])?X=ke[W][j]:X=ke[W],Ee=!0):T.samples>0&&ot.useMultisampledRTT(T)===!1?X=Oe.get(T).__webglMultisampledFramebuffer:Array.isArray(ke)?X=ke[j]:X=ke,J.copy(T.viewport),ce.copy(T.scissor),de=T.scissorTest}else J.copy(Ie).multiplyScalar(ne).floor(),ce.copy(ze).multiplyScalar(ne).floor(),de=Ge;if(j!==0&&(X=En),De.bindFramebuffer(F.FRAMEBUFFER,X)&&Q&&De.drawBuffers(T,X),De.viewport(J),De.scissor(ce),De.setScissorTest(de),Ee){const Ue=Oe.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ue.__webglTexture,j)}else if(Ce){const Ue=W;for(let We=0;We<T.textures.length;We++){const ke=Oe.get(T.textures[We]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+We,ke.__webglTexture,j,Ue)}}else if(T!==null&&j!==0){const Ue=Oe.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ue.__webglTexture,j)}z=-1},this.readRenderTargetPixels=function(T,W,j,Q,X,Ee,Ce,Ve=0){if(!(T&&T.isWebGLRenderTarget)){yn("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Oe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ue=Ue[Ce]),Ue){De.bindFramebuffer(F.FRAMEBUFFER,Ue);try{const We=T.textures[Ve],ke=We.format,He=We.type;if(!It.textureFormatReadable(ke)){yn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!It.textureTypeReadable(He)){yn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=T.width-Q&&j>=0&&j<=T.height-X&&(T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ve),F.readPixels(W,j,Q,X,ct.convert(ke),ct.convert(He),Ee))}finally{const We=A!==null?Oe.get(A).__webglFramebuffer:null;De.bindFramebuffer(F.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(T,W,j,Q,X,Ee,Ce,Ve=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Oe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ue=Ue[Ce]),Ue)if(W>=0&&W<=T.width-Q&&j>=0&&j<=T.height-X){De.bindFramebuffer(F.FRAMEBUFFER,Ue);const We=T.textures[Ve],ke=We.format,He=We.type;if(!It.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!It.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const st=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,st),F.bufferData(F.PIXEL_PACK_BUFFER,Ee.byteLength,F.STREAM_READ),T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ve),F.readPixels(W,j,Q,X,ct.convert(ke),ct.convert(He),0);const Nt=A!==null?Oe.get(A).__webglFramebuffer:null;De.bindFramebuffer(F.FRAMEBUFFER,Nt);const jt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Mv(F,jt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,st),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Ee),F.deleteBuffer(st),F.deleteSync(jt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,W=null,j=0){const Q=Math.pow(2,-j),X=Math.floor(T.image.width*Q),Ee=Math.floor(T.image.height*Q),Ce=W!==null?W.x:0,Ve=W!==null?W.y:0;ot.setTexture2D(T,0),F.copyTexSubImage2D(F.TEXTURE_2D,j,0,0,Ce,Ve,X,Ee),De.unbindTexture()};const oi=F.createFramebuffer(),li=F.createFramebuffer();this.copyTextureToTexture=function(T,W,j=null,Q=null,X=0,Ee=null){Ee===null&&(X!==0?(Uo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ee=X,X=0):Ee=0);let Ce,Ve,Ue,We,ke,He,st,Nt,jt;const Vt=T.isCompressedTexture?T.mipmaps[Ee]:T.image;if(j!==null)Ce=j.max.x-j.min.x,Ve=j.max.y-j.min.y,Ue=j.isBox3?j.max.z-j.min.z:1,We=j.min.x,ke=j.min.y,He=j.isBox3?j.min.z:0;else{const Nn=Math.pow(2,-X);Ce=Math.floor(Vt.width*Nn),Ve=Math.floor(Vt.height*Nn),T.isDataArrayTexture?Ue=Vt.depth:T.isData3DTexture?Ue=Math.floor(Vt.depth*Nn):Ue=1,We=0,ke=0,He=0}Q!==null?(st=Q.x,Nt=Q.y,jt=Q.z):(st=0,Nt=0,jt=0);const At=ct.convert(W.format),je=ct.convert(W.type);let Ht;W.isData3DTexture?(ot.setTexture3D(W,0),Ht=F.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(ot.setTexture2DArray(W,0),Ht=F.TEXTURE_2D_ARRAY):(ot.setTexture2D(W,0),Ht=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,W.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,W.unpackAlignment);const Pt=F.getParameter(F.UNPACK_ROW_LENGTH),An=F.getParameter(F.UNPACK_IMAGE_HEIGHT),dr=F.getParameter(F.UNPACK_SKIP_PIXELS),wn=F.getParameter(F.UNPACK_SKIP_ROWS),ji=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Vt.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Vt.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,We),F.pixelStorei(F.UNPACK_SKIP_ROWS,ke),F.pixelStorei(F.UNPACK_SKIP_IMAGES,He);const qt=T.isDataArrayTexture||T.isData3DTexture,pn=W.isDataArrayTexture||W.isData3DTexture;if(T.isDepthTexture){const Nn=Oe.get(T),mn=Oe.get(W),vt=Oe.get(Nn.__renderTarget),Er=Oe.get(mn.__renderTarget);De.bindFramebuffer(F.READ_FRAMEBUFFER,vt.__webglFramebuffer),De.bindFramebuffer(F.DRAW_FRAMEBUFFER,Er.__webglFramebuffer);for(let Ke=0;Ke<Ue;Ke++)qt&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Oe.get(T).__webglTexture,X,He+Ke),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Oe.get(W).__webglTexture,Ee,jt+Ke)),F.blitFramebuffer(We,ke,Ce,Ve,st,Nt,Ce,Ve,F.DEPTH_BUFFER_BIT,F.NEAREST);De.bindFramebuffer(F.READ_FRAMEBUFFER,null),De.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||Oe.has(T)){const Nn=Oe.get(T),mn=Oe.get(W);De.bindFramebuffer(F.READ_FRAMEBUFFER,oi),De.bindFramebuffer(F.DRAW_FRAMEBUFFER,li);for(let vt=0;vt<Ue;vt++)qt?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Nn.__webglTexture,X,He+vt):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Nn.__webglTexture,X),pn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,mn.__webglTexture,Ee,jt+vt):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,mn.__webglTexture,Ee),X!==0?F.blitFramebuffer(We,ke,Ce,Ve,st,Nt,Ce,Ve,F.COLOR_BUFFER_BIT,F.NEAREST):pn?F.copyTexSubImage3D(Ht,Ee,st,Nt,jt+vt,We,ke,Ce,Ve):F.copyTexSubImage2D(Ht,Ee,st,Nt,We,ke,Ce,Ve);De.bindFramebuffer(F.READ_FRAMEBUFFER,null),De.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else pn?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(Ht,Ee,st,Nt,jt,Ce,Ve,Ue,At,je,Vt.data):W.isCompressedArrayTexture?F.compressedTexSubImage3D(Ht,Ee,st,Nt,jt,Ce,Ve,Ue,At,Vt.data):F.texSubImage3D(Ht,Ee,st,Nt,jt,Ce,Ve,Ue,At,je,Vt):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Ee,st,Nt,Ce,Ve,At,je,Vt.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Ee,st,Nt,Vt.width,Vt.height,At,Vt.data):F.texSubImage2D(F.TEXTURE_2D,Ee,st,Nt,Ce,Ve,At,je,Vt);F.pixelStorei(F.UNPACK_ROW_LENGTH,Pt),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,An),F.pixelStorei(F.UNPACK_SKIP_PIXELS,dr),F.pixelStorei(F.UNPACK_SKIP_ROWS,wn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ji),Ee===0&&W.generateMipmaps&&F.generateMipmap(Ht),De.unbindTexture()},this.initRenderTarget=function(T){Oe.get(T).__webglFramebuffer===void 0&&ot.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ot.setTextureCube(T,0):T.isData3DTexture?ot.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ot.setTexture2DArray(T,0):ot.setTexture2D(T,0),De.unbindTexture()},this.resetState=function(){q=0,C=0,A=null,De.reset(),k.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Wt._getUnpackColorSpace()}}const hu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class ko{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const m3=new Gd(-1,1,1,-1,0,1);class x3 extends ai{constructor(){super(),this.setAttribute("position",new Wi([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Wi([0,2,0,0,2,0],2))}}const g3=new x3;class q0{constructor(e){this._mesh=new Mi(g3,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,m3)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class v3 extends ko{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Vn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=gu.clone(e.uniforms),this.material=new Vn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new q0(this.material)}render(e,t,r){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=r.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class d0 extends ko{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,r){const o=e.getContext(),l=e.state;l.buffers.color.setMask(!1),l.buffers.depth.setMask(!1),l.buffers.color.setLocked(!0),l.buffers.depth.setLocked(!0);let c,d;this.inverse?(c=0,d=1):(c=1,d=0),l.buffers.stencil.setTest(!0),l.buffers.stencil.setOp(o.REPLACE,o.REPLACE,o.REPLACE),l.buffers.stencil.setFunc(o.ALWAYS,c,4294967295),l.buffers.stencil.setClear(d),l.buffers.stencil.setLocked(!0),e.setRenderTarget(r),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),l.buffers.color.setLocked(!1),l.buffers.depth.setLocked(!1),l.buffers.color.setMask(!0),l.buffers.depth.setMask(!0),l.buffers.stencil.setLocked(!1),l.buffers.stencil.setFunc(o.EQUAL,1,4294967295),l.buffers.stencil.setOp(o.KEEP,o.KEEP,o.KEEP),l.buffers.stencil.setLocked(!0)}}class _3 extends ko{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class y3{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const r=e.getSize(new ht);this._width=r.width,this._height=r.height,t=new fr(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:yr}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new v3(hu),this.copyPass.material.blending=_r,this.clock=new A_}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let r=!1;for(let o=0,l=this.passes.length;o<l;o++){const c=this.passes[o];if(c.enabled!==!1){if(c.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(o),c.render(this.renderer,this.writeBuffer,this.readBuffer,e,r),c.needsSwap){if(r){const d=this.renderer.getContext(),h=this.renderer.state.buffers.stencil;h.setFunc(d.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),h.setFunc(d.EQUAL,1,4294967295)}this.swapBuffers()}d0!==void 0&&(c instanceof d0?r=!0:c instanceof _3&&(r=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ht);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const r=this._width*this._pixelRatio,o=this._height*this._pixelRatio;this.renderTarget1.setSize(r,o),this.renderTarget2.setSize(r,o);for(let l=0;l<this.passes.length;l++)this.passes[l].setSize(r,o)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class S3 extends ko{constructor(e,t,r=null,o=null,l=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=r,this.clearColor=o,this.clearAlpha=l,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new xt}render(e,t,r){const o=e.autoClear;e.autoClear=!1;let l,c;this.overrideMaterial!==null&&(c=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(l=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:r),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(l),this.overrideMaterial!==null&&(this.scene.overrideMaterial=c),e.autoClear=o}}const M3={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new xt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class za extends ko{constructor(e,t=1,r,o){super(),this.strength=t,this.radius=r,this.threshold=o,this.resolution=e!==void 0?new ht(e.x,e.y):new ht(256,256),this.clearColor=new xt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let l=Math.round(this.resolution.x/2),c=Math.round(this.resolution.y/2);this.renderTargetBright=new fr(l,c,{type:yr}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let x=0;x<this.nMips;x++){const g=new fr(l,c,{type:yr});g.texture.name="UnrealBloomPass.h"+x,g.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(g);const _=new fr(l,c,{type:yr});_.texture.name="UnrealBloomPass.v"+x,_.texture.generateMipmaps=!1,this.renderTargetsVertical.push(_),l=Math.round(l/2),c=Math.round(c/2)}const d=M3;this.highPassUniforms=gu.clone(d.uniforms),this.highPassUniforms.luminosityThreshold.value=o,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Vn({uniforms:this.highPassUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader}),this.separableBlurMaterials=[];const h=[6,10,14,18,22];l=Math.round(this.resolution.x/2),c=Math.round(this.resolution.y/2);for(let x=0;x<this.nMips;x++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(h[x])),this.separableBlurMaterials[x].uniforms.invSize.value=new ht(1/l,1/c),l=Math.round(l/2),c=Math.round(c/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const m=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=m,this.bloomTintColors=[new ie(1,1,1),new ie(1,1,1),new ie(1,1,1),new ie(1,1,1),new ie(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=gu.clone(hu.uniforms),this.blendMaterial=new Vn({uniforms:this.copyUniforms,vertexShader:hu.vertexShader,fragmentShader:hu.fragmentShader,blending:hs,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new xt,this._oldClearAlpha=1,this._basic=new kd,this._fsQuad=new q0(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let r=Math.round(e/2),o=Math.round(t/2);this.renderTargetBright.setSize(r,o);for(let l=0;l<this.nMips;l++)this.renderTargetsHorizontal[l].setSize(r,o),this.renderTargetsVertical[l].setSize(r,o),this.separableBlurMaterials[l].uniforms.invSize.value=new ht(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2)}render(e,t,r,o,l){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const c=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),l&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let d=this.renderTargetBright;for(let h=0;h<this.nMips;h++)this._fsQuad.material=this.separableBlurMaterials[h],this.separableBlurMaterials[h].uniforms.colorTexture.value=d.texture,this.separableBlurMaterials[h].uniforms.direction.value=za.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[h]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[h].uniforms.colorTexture.value=this.renderTargetsHorizontal[h].texture,this.separableBlurMaterials[h].uniforms.direction.value=za.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[h]),e.clear(),this._fsQuad.render(e),d=this.renderTargetsVertical[h];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,l&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(r),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=c}_getSeparableBlurMaterial(e){const t=[],r=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(r*r))/r);return new Vn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ht(.5,.5)},direction:{value:new ht(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * w;
					}
					gl_FragColor = vec4( diffuseSum, 1.0 );
				}`})}_getCompositeMaterial(e){return new Vn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}za.BlurDirectionX=new ht(1,0);za.BlurDirectionY=new ht(0,1);var m0;const ks=typeof window<"u"&&(((m0=window.matchMedia)==null?void 0:m0.call(window,"(pointer: coarse)").matches)||Math.min(window.innerWidth,window.innerHeight)<=600),h0=typeof navigator<"u"&&/MicroMessenger|QQ\/|MQQBrowser|QQBrowser|UCBrowser|Quark|baiduboxapp|Weibo|DingTalk|Alipay/i.test(navigator.userAgent),ar=5e3,or=25,If=10,lr=[{name:"经典圣诞",accent:16766720,palette:[{hex:16766720,weight:.35,boost:1.5},{hex:16777215,weight:.25,boost:1.3},{hex:16739179,weight:.2,boost:1.2},{hex:5164484,weight:.2,boost:1}]},{name:"冰雪奇缘",accent:8900346,palette:[{hex:16777215,weight:.4,boost:1.4},{hex:4286945,weight:.3,boost:1.5},{hex:12632256,weight:.3,boost:1.3}]},{name:"梦幻粉紫",accent:16738740,palette:[{hex:16738740,weight:.4,boost:1.5},{hex:9662683,weight:.3,boost:1.3},{hex:16777215,weight:.3,boost:1.4}]},{name:"暖金日落",accent:16753920,palette:[{hex:16766720,weight:.4,boost:1.5},{hex:16753920,weight:.3,boost:1.4},{hex:16739179,weight:.2,boost:1.2},{hex:16777215,weight:.1,boost:1.3}]},{name:"森林秘境",accent:5164484,palette:[{hex:3050327,weight:.4,boost:1.3},{hex:10145074,weight:.2,boost:1.3},{hex:16766720,weight:.2,boost:1.4},{hex:16777215,weight:.2,boost:1.2}]},{name:"糖果童话",accent:16758465,palette:[{hex:16738740,weight:.3,boost:1.4},{hex:65535,weight:.25,boost:1.3},{hex:16770816,weight:.25,boost:1.4},{hex:16777215,weight:.2,boost:1.3}]},{name:"深海蓝调",accent:49151,palette:[{hex:4286945,weight:.4,boost:1.4},{hex:49151,weight:.25,boost:1.4},{hex:9662683,weight:.2,boost:1.3},{hex:16777215,weight:.15,boost:1.3}]},{name:"霓虹幻彩",accent:16711935,palette:[{hex:16711935,weight:.25,boost:1.4},{hex:65535,weight:.25,boost:1.4},{hex:10145074,weight:.25,boost:1.3},{hex:16766720,weight:.25,boost:1.4}]}];function p0(s,e){const t=lr[(s%lr.length+lr.length)%lr.length];let r=e;for(const l of t.palette)if(r-=l.weight,r<=0)return new xt(l.hex).multiplyScalar(l.boost);const o=t.palette[t.palette.length-1];return new xt(o.hex).multiplyScalar(o.boost)}const E3=`
  attribute float size;
  attribute float alpha;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSize;
  
  void main() {
    vColor = color;
    vAlpha = alpha;
    vSize = size;
    
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = size * (210.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`,w3=`
  uniform float time;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSize;
  
  void main() {
    vec2 center = gl_PointCoord - vec2(0.5);
    float dist = length(center);
    
    // Enhanced glowing effect with softer, brighter edges
    float alpha = vAlpha * 0.7 * (1.0 - smoothstep(0.0, 0.6, dist));
    
    // Multiple twinkle frequencies for rich sparkle effect
    float twinkle1 = sin(time * 4.0 + vSize * 15.0) * 0.4 + 0.6;
    float twinkle2 = sin(time * 6.5 + vSize * 8.0) * 0.3 + 0.7;
    float twinkle3 = sin(time * 2.0 + vSize * 20.0) * 0.2 + 0.8;
    float combinedTwinkle = (twinkle1 + twinkle2 + twinkle3) / 3.0;
    
    // Preserve original colors while adding sparkle
    // Only apply golden tint to particles that are already gold/yellow
    float isGold = step(0.5, vColor.r + vColor.g - vColor.b); // Detect gold/yellow colors
    vec3 goldenBoost = vec3(1.0, 0.9, 0.6);
    vec3 colorBoost = mix(vColor, vColor * goldenBoost, isGold * 0.6); // Only boost gold colors
    
    vec3 sparkleColor = colorBoost * (0.55 + combinedTwinkle * 0.45);
    
    // Add inner glow for extra shine (white glow, preserves color)
    float innerGlow = 1.0 - smoothstep(0.0, 0.3, dist);
    sparkleColor += vec3(1.0, 1.0, 1.0) * innerGlow * 0.3; // White glow, less intense
    
    alpha *= (0.8 + combinedTwinkle * 0.4);
    
    gl_FragColor = vec4(sparkleColor, alpha);
  }
`;function Nf(s,e,t){const r=Math.sin(s*12.9898+e*78.233+t*37.719)*43758.5453;return r-Math.floor(r)}const T3=`
  attribute float sparkle;
  attribute float phase;
  uniform float time;
  uniform float uFade;
  varying float vSparkle;
  void main() {
    vSparkle = sparkle * (0.42 + 0.38 * sin(time * 2.4 + phase)) * uFade;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = (0.32 + vSparkle * 0.42) * (240.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`,b3=`
  varying float vSparkle;
  uniform float uFade;
  void main() {
    vec2 c = gl_PointCoord - vec2(0.5);
    float d = length(c);
    if (d > 0.5) discard;
    float core = 1.0 - smoothstep(0.0, 0.18, d);
    float halo = 1.0 - smoothstep(0.1, 0.5, d);
    vec3 col = mix(vec3(0.55, 0.68, 0.9), vec3(0.95, 0.97, 1.0), core);
    gl_FragColor = vec4(col * (0.32 + vSparkle * 0.42), halo * 0.22 * (0.35 + vSparkle * 0.65)) * uFade;
  }
`,A3=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,C3=`
  uniform sampler2D uImage;
  uniform vec2 uViewport;
  uniform vec2 uImageSize;
  varying vec2 vUv;
  void main() {
    float screenAspect = uViewport.x / max(uViewport.y, 1.0);
    float imageAspect = uImageSize.x / max(uImageSize.y, 1.0);
    vec2 scale = vec2(1.0);
    vec2 offset = vec2(0.0);
    if (screenAspect > imageAspect) {
      scale.y = imageAspect / screenAspect;
      offset.y = (1.0 - scale.y) * 0.5;
    } else {
      scale.x = screenAspect / imageAspect;
      offset.x = (1.0 - scale.x) * 0.5;
    }
    vec2 uv = vUv * scale + offset;
    vec3 col = texture2D(uImage, uv).rgb;
    col = (col - 0.5) * 1.06 + 0.5;   // 轻微对比度
    col *= 0.62;                       // 压暗，突出粒子树
    float top = smoothstep(0.55, 1.0, vUv.y) * 0.30;
    float bottom = (1.0 - smoothstep(0.0, 0.55, vUv.y)) * 0.50;
    float veil = max(0.12, max(top, bottom));
    gl_FragColor = vec4(col * (1.0 - veil), 1.0);
  }
`,R3=()=>{const s=nt.useRef(null),e=nt.useRef(null),[t,r]=nt.useState("LOADING"),[o,l]=nt.useState("IDLE"),[c,d]=nt.useState(null),[h,m]=nt.useState(lr[0].name),[x,g]=nt.useState(!1),[_,S]=nt.useState(!1),[w,b]=nt.useState("等待摄像头…"),[y,v]=nt.useState(!1),[I,D]=nt.useState(!0),[U,V]=nt.useState(!1),[P,O]=nt.useState(!1),[q,C]=nt.useState(!0),A=nt.useRef(null),z=nt.useRef(!1),Y=nt.useRef(0),J=nt.useRef(0),ce=nt.useRef({key:"",count:0}),de=nt.useRef(null),he=nt.useRef(null),me=nt.useRef(null),H=nt.useRef(0),oe=nt.useRef(!1),ne=nt.useRef(0),N=nt.useRef(0),se=nt.useRef(0),Ie=nt.useRef(0),ze=nt.useRef(1),Ge=nt.useRef({x:0,y:0}),ee=nt.useRef({x:0,y:0}),ue=nt.useRef(0),Se=nt.useRef(0),Ne=nt.useRef(!1),Fe=nt.useRef(!1),yt=nt.useRef(!1),ln=nt.useRef(!1),lt=nt.useRef(null),Xt=nt.useRef(null),F=nt.useRef(null),gt=nt.useRef(null),St=nt.useRef(null),It=nt.useRef(null),De=nt.useRef(null),Ot=nt.useRef(null),Oe=nt.useRef(null),ot=nt.useRef(null),R=nt.useRef(null),E=nt.useRef([]),K=nt.useRef(null),xe=nt.useRef(null),ge=nt.useRef(null),le=nt.useRef(null),Je=nt.useRef(null),Ae=nt.useRef(null),et=te=>{const ae=(te%lr.length+lr.length)%lr.length;Se.current=ae,m(lr[ae].name);const pe=St.current;if(pe){const fe=pe.geometry.attributes.color.array,be=new xt;for(let Qe=0;Qe<ar;Qe++){const pt=Qe*3;be.copy(p0(ae,Math.random())),fe[pt]=be.r,fe[pt+1]=be.g,fe[pt+2]=be.b}pe.geometry.attributes.color.needsUpdate=!0}De.current&&De.current.material.color.setHex(lr[ae].accent)},$e=(te,ae)=>{const pe={x:(te-.5)*40,y:(ae-.5)*-30+10,z:0};[{count:200,speed:.8,size:.8,delay:0},{count:150,speed:.5,size:.6,delay:.1},{count:100,speed:.3,size:.4,delay:.2}].forEach((be,Qe)=>{setTimeout(()=>{var Wn;const pt=be.count,wt=new ai,Zt=new Float32Array(pt*3),Qt=new Float32Array(pt*3),Yt=new Float32Array(pt*3),bt=new Float32Array(pt),Gn=new xt,en=new xt;Gn.setHSL(Math.random(),1,.6),en.setHSL((Math.random()+.3)%1,1,.7);for(let Mt=0;Mt<pt;Mt++){Zt[Mt*3]=pe.x,Zt[Mt*3+1]=pe.y,Zt[Mt*3+2]=pe.z;const Ut=Math.random()*Math.PI*2,Rt=Math.acos(2*Math.random()-1),Et=(Math.random()*.4+.8)*be.speed;Qt[Mt*3]=Math.sin(Rt)*Math.cos(Ut)*Et,Qt[Mt*3+1]=Math.sin(Rt)*Math.sin(Ut)*Et,Qt[Mt*3+2]=Math.cos(Rt)*Et;const kt=Mt/pt,hn=new xt().lerpColors(Gn,en,kt);Yt[Mt*3]=hn.r,Yt[Mt*3+1]=hn.g,Yt[Mt*3+2]=hn.b,bt[Mt]=be.size*(.8+Math.random()*.4)}wt.setAttribute("position",new _n(Zt,3).setUsage(tf)),wt.setAttribute("color",new _n(Yt,3)),wt.setAttribute("size",new _n(bt,1));const Mn=new wd({size:be.size,vertexColors:!0,blending:hs,transparent:!0,sizeAttenuation:!0}),bn=new su(wt,Mn);(Wn=Xt.current)==null||Wn.add(bn),E.current.push({particles:bn,velocities:Qt,age:0,lifetime:3,active:!0,layerIndex:Qe})},be.delay*1e3)})};nt.useEffect(()=>{const te=A.current;if(!te)return;te.volume=.45;const ae=()=>{q&&te.paused&&te.play().catch(()=>{})};return ae(),window.addEventListener("pointerdown",ae,{passive:!0}),window.addEventListener("keydown",ae),()=>{window.removeEventListener("pointerdown",ae),window.removeEventListener("keydown",ae)}},[q]);const _e=()=>{const te=A.current;C(ae=>{const pe=!ae;return te&&(pe?te.play().catch(()=>{}):te.pause()),pe})},Te=()=>{ln.current=!0,Oe.current&&(Oe.current.visible=!0),v(!0)},ut=()=>{if(ln.current=!1,Oe.current){Oe.current.visible=!1;const te=Oe.current.geometry.attributes.position.array;for(let ae=0;ae<te.length/3;ae++){const pe=ae*3;te[pe]=(Math.random()-.5)*60,te[pe+1]=Math.random()*40+10,te[pe+2]=(Math.random()-.5)*60}Oe.current.geometry.attributes.position.needsUpdate=!0}v(!1)};nt.useEffect(()=>{if(!s.current)return;const te=new l_;te.background=null,te.fog=new Bd(329484,.012),Xt.current=te;const ae=new Vi(60,window.innerWidth/window.innerHeight,.1,1e3),pe=window.innerWidth/Math.max(window.innerHeight,1);ae.position.set(0,0,ks?pe<.75?50:42:35),ae.lookAt(0,0,0),F.current=ae;const fe=new p3({antialias:!0,powerPreference:"high-performance",alpha:!0});fe.setSize(window.innerWidth,window.innerHeight),fe.setPixelRatio(Math.min(window.devicePixelRatio,ks?1.25:2)),fe.setClearColor(0,0),s.current.appendChild(fe.domElement),lt.current=fe;const be=new Vn({uniforms:{uImage:{value:null},uViewport:{value:new ht(window.innerWidth,window.innerHeight)},uImageSize:{value:new ht(1706,1280)}},vertexShader:A3,fragmentShader:C3,depthWrite:!1,depthTest:!1}),Qe=new S_().load("/gesture-christmas-tree-2/media/bg-tree.jpg",Ke=>{const it=Ke.image;it!=null&&it.width&&(it!=null&&it.height)&&be.uniforms.uImageSize.value.set(it.width,it.height)});Qe.colorSpace=Pi,be.uniforms.uImage.value=Qe;const pt=new Mi(new Oo(1,1),be);pt.position.set(0,0,-100),pt.renderOrder=-1e3,te.add(pt);const wt=()=>{const Ke=ae.position.z-pt.position.z,it=2*Math.tan(pa.degToRad(ae.fov/2))*Ke,tn=it*ae.aspect;pt.scale.set(tn,it,1),be.uniforms.uViewport.value.set(window.innerWidth,window.innerHeight)};wt();const Zt=new y3(fe),Qt=new S3(te,ae);Zt.addPass(Qt);const Yt=new za(new ht(window.innerWidth,window.innerHeight),.42,.25,.9);Zt.addPass(Yt),gt.current=Zt;const bt=new ai,Gn=new Float32Array(ar*3),en=new Float32Array(ar*3),Mn=new Float32Array(ar*3),bn=new Float32Array(ar*3),Wn=new Float32Array(ar*3),Mt=new Float32Array(ar),Ut=new Float32Array(ar);new xt(16766720),new xt(16777215),new xt(16739179),new xt(5164484);const Rt=new xt;for(let Ke=0;Ke<ar;Ke++){const it=Ke*3,tn=Math.random(),nn=Ke/ar;if(tn>1-nn*.7){const Cn=Math.random()*.5,xn=Math.floor(Cn*12)/12,Qn=1-xn,qi=Math.pow(1-xn,1.3),_s=If*(Qn*.8+qi*.2),Tr=Ke*2.399963229728653,at=_s*Math.sqrt(Math.random());let mt=-or/2+xn*or;const Jt=at*.4;mt-=Jt;const gn=(Math.random()-.5)*.6,jn=(Math.random()-.5)*(.8+xn*1.2);Mn[it]=Math.cos(Tr)*at+jn*.3,Mn[it+1]=mt+gn,Mn[it+2]=Math.sin(Tr)*at+jn*.3}else{const Cn=Math.floor(nn*12)/12,Xn=1-Cn,xn=Math.pow(1-Cn,1.3),Qn=If*(Xn*.8+xn*.2),_s=Math.max(.2,Qn),Tr=Ke*2.399963229728653,at=_s*Math.sqrt(Math.random());let mt=-or/2+Cn*or;const Jt=at*.4;mt-=Jt;const gn=(Math.random()-.5)*.6,jn=(Math.random()-.5)*(.8+Cn*1.2);Mn[it]=Math.cos(Tr)*at+jn*.3,Mn[it+1]=mt+gn,Mn[it+2]=Math.sin(Tr)*at+jn*.3}const Kn=60,Zn=Nf(Ke,0,0),Yi=Nf(0,Ke,0),ui=Nf(0,0,Ke);bn[it]=(Zn-.5)*Kn,bn[it+1]=(Yi-.5)*Kn,bn[it+2]=(ui-.5)*Kn,Gn[it]=bn[it],Gn[it+1]=bn[it+1],Gn[it+2]=bn[it+2],en[it]=0,en[it+1]=0,en[it+2]=0,Rt.copy(p0(0,Math.random())),Wn[it]=Rt.r,Wn[it+1]=Rt.g,Wn[it+2]=Rt.b,Mt[Ke]=.8+Math.random()*.6,Ut[Ke]=.7+Math.random()*.3}bt.setAttribute("position",new _n(Gn,3).setUsage(tf)),bt.setAttribute("color",new _n(Wn,3)),bt.setAttribute("size",new _n(Mt,1)),bt.setAttribute("alpha",new _n(Ut,1));const Et=new Vn({uniforms:{time:{value:0}},vertexShader:E3,fragmentShader:w3,blending:hs,depthWrite:!1,transparent:!0,vertexColors:!0}),kt=new su(bt,Et);St.current=kt;const hn=new Gs;hn.add(kt),hn.position.y=2,te.add(hn),It.current=hn,K.current=Gn,xe.current=en,ge.current=Mn,le.current=bn,Je.current=Mt,Ae.current=Ut;const Xi=document.createElement("canvas");Xi.width=128,Xi.height=128;const zt=Xi.getContext("2d");if(zt){const Ke=zt.createRadialGradient(64,64,0,64,64,64);Ke.addColorStop(0,"rgba(255, 255, 255, 1)"),Ke.addColorStop(.3,"rgba(255, 215, 0, 0.9)"),Ke.addColorStop(.6,"rgba(255, 215, 0, 0.3)"),Ke.addColorStop(1,"rgba(0, 0, 0, 0)"),zt.fillStyle=Ke,zt.fillRect(0,0,128,128)}const En=new m_(Xi),oi=new k0({map:En,blending:hs,transparent:!0}),li=new c_(oi);li.scale.set(0,0,1),li.position.set(0,or/2+.5,0),hn.add(li),De.current=li;const T=new Vd(1,1.6,9,16),W=new bf({color:4859153,roughness:.9,metalness:.1,transparent:!0,opacity:1}),j=new Mi(T,W);j.position.set(0,-or/2-4.5,0),j.visible=!1,hn.add(j),Ot.current=j;const Q=new Gs,X=[13840175,1402304,3046706,16766720,9315498,16777215],Ee=new gs(1,1,1),Ce=new gs(1.08,.14,1.08),Ve=new gs(.14,1.08,1.08),Ue=ks?6:9;for(let Ke=0;Ke<Ue;Ke++){const it=new Gs,tn=1.3+Math.random()*1.1,nn=X[Ke%X.length],Kn=new Mi(Ee,new bf({color:nn,roughness:.45,metalness:.15,transparent:!0,opacity:1}));Kn.scale.set(tn,tn*(.7+Math.random()*.5),tn),it.add(Kn);const Zn=new bf({color:Ke%2?16766720:16777215,roughness:.3,metalness:.5,transparent:!0,opacity:1}),Yi=new Mi(Ce,Zn),ui=new Mi(Ve,Zn),Fn=tn*(.7+Math.random()*.5);Yi.scale.set(tn,tn*Fn,tn),ui.scale.set(tn,tn*Fn,tn),it.add(Yi),it.add(ui);const Cn=Ke/Ue*Math.PI*2+Math.random()*.3,Xn=10.5+Math.random()*2.5;it.position.set(Math.cos(Cn)*Xn,-or/2-2+Math.random()*1.5,Math.sin(Cn)*Xn),it.rotation.y=Math.random()*Math.PI,Q.add(it)}Q.visible=!1,te.add(Q),ot.current=Q;const We=ks?1400:3e3,ke=new ai,He=new Float32Array(We*3),st=new Float32Array(We),Nt=new Float32Array(We);for(let Ke=0;Ke<We;Ke++){const it=-or/2+Math.random()*or,tn=(it+or/2)/or,nn=If*Math.pow(1-tn,1.15)+.65+Math.random()*.35,Kn=Ke*2.399963229728653+Math.random()*.25,Zn=Ke*3;He[Zn]=Math.cos(Kn)*nn,He[Zn+1]=it,He[Zn+2]=Math.sin(Kn)*nn,st[Ke]=.35+Math.random()*.85,Nt[Ke]=Math.random()*Math.PI*2}ke.setAttribute("position",new _n(He,3)),ke.setAttribute("sparkle",new _n(st,1)),ke.setAttribute("phase",new _n(Nt,1));const jt=new Vn({uniforms:{time:{value:0},uFade:{value:0}},vertexShader:T3,fragmentShader:b3,blending:hs,depthWrite:!1,transparent:!0}),Vt=new su(ke,jt);Vt.visible=!1,hn.add(Vt),R.current=Vt;const At=new T_(16777215,.3);te.add(At);const je=new w_(16777215,.5);je.position.set(5,10,5),te.add(je);const Ht=1e3,Pt=new ai,An=new Float32Array(Ht*3);for(let Ke=0;Ke<Ht;Ke++)An[Ke*3]=(Math.random()-.5)*60,An[Ke*3+1]=Math.random()*40+10,An[Ke*3+2]=(Math.random()-.5)*60;Pt.setAttribute("position",new _n(An,3).setUsage(tf));const dr=new wd({size:.3,color:16777215,transparent:!0,opacity:.8,blending:hs}),wn=new su(Pt,dr);wn.visible=!1,te.add(wn),Oe.current=wn;let ji;const qt=.35,pn=.25,Nn=.03;let mn=performance.now();const vt=()=>{if(ji=requestAnimationFrame(vt),!lt.current||!gt.current)return;const Ke=performance.now(),it=Math.min(.1,Math.max(.001,(Ke-mn)/1e3));mn=Ke,ue.current+=it;const tn=K.current,nn=xe.current,Kn=ge.current,Zn=le.current,Yi=St.current.material;Yi.uniforms.time.value=ue.current;const ui=oe.current,Fn=N.current,Cn=Fn>ne.current?22:16;ne.current=pa.damp(ne.current,Fn,Cn,it),Fn===0&&ne.current<.001&&(ne.current=0);const Xn=ne.current,xn=Math.min(3,Math.max(.5,it*60)),Qn=Math.pow(.9,xn);for(let at=0;at<ar;at++){const mt=at*3,Jt=tn[mt],gn=tn[mt+1],jn=tn[mt+2];let Di,ci,rn;if(Xn>.01){Di=Kn[mt],ci=Kn[mt+1],rn=Kn[mt+2];const Ui=Di-Jt,Jn=ci-gn,$i=rn-jn,mi=Math.sqrt(Ui*Ui+Jn*Jn+$i*$i);if(mi>.01){const Ki=qt*Xn*xn;nn[mt]+=Ui/mi*Ki,nn[mt+1]+=Jn/mi*Ki,nn[mt+2]+=$i/mi*Ki}}else{Di=Zn[mt],ci=Zn[mt+1],rn=Zn[mt+2];const Ui=Di-Jt,Jn=ci-gn,$i=rn-jn,mi=Math.sqrt(Ui*Ui+Jn*Jn+$i*$i);if(mi>.01){const Ki=pn*xn;nn[mt]+=Ui/mi*Ki,nn[mt+1]+=Jn/mi*Ki,nn[mt+2]+=$i/mi*Ki}nn[mt]+=(Math.random()-.5)*Nn*xn,nn[mt+1]+=(Math.random()-.5)*Nn*xn,nn[mt+2]+=(Math.random()-.5)*Nn*xn}nn[mt]*=Qn,nn[mt+1]*=Qn,nn[mt+2]*=Qn,tn[mt]+=nn[mt]*xn,tn[mt+1]+=nn[mt+1]*xn,tn[mt+2]+=nn[mt+2]*xn}bt.attributes.position.needsUpdate=!0;const qi=Math.min(1,Math.max(0,(Xn-.05)/.75));if(De.current){ze.current=pa.damp(ze.current,1,5,it);const at=Fn>0||Xn>.02?Xn*(5+Math.sin(ue.current*4)*1.5)*ze.current:0,mt=De.current.scale.x,Jt=pa.damp(mt,at,11,it);De.current.scale.set(Jt,Jt,1),De.current.visible=Jt>.01}if(Ot.current){const at=Ot.current.material;at.opacity=qi,Ot.current.visible=qi>.01,Ot.current.rotation.y+=it*.06}if(ot.current&&(ot.current.visible=qi>.01,ot.current.traverse(at=>{if(at.isMesh){const mt=at.material;mt&&(mt.opacity=qi)}}),ot.current.rotation.y=It.current?It.current.rotation.y*.35:0),R.current){const at=R.current.material;at.uniforms.time.value=ue.current,at.uniforms.uFade.value=qi,R.current.visible=qi>.01}if(Oe.current&&Oe.current.visible){const at=Oe.current.geometry.attributes.position.array,mt=at.length/3;for(let Jt=0;Jt<mt;Jt++){const gn=Jt*3;at[gn+1]-=.05+Math.sin(ue.current+Jt)*.02,at[gn]+=Math.sin(ue.current*.5+Jt)*.02,at[gn+1]<-15&&(at[gn+1]=40,at[gn]=(Math.random()-.5)*60,at[gn+2]=(Math.random()-.5)*60)}Oe.current.geometry.attributes.position.needsUpdate=!0}E.current.filter(at=>at.active).forEach(at=>{if(at.age+=.016,at.age>at.lifetime){at.active=!1,at.particles&&(te.remove(at.particles),at.particles.geometry.dispose(),at.particles.material.dispose());return}if(at.particles){const mt=at.particles.geometry.attributes.position.array,Jt=at.velocities,gn=at.particles.geometry.attributes.color.array;for(let ci=0;ci<mt.length/3;ci++){const rn=ci*3;mt[rn]+=Jt[rn],mt[rn+1]+=Jt[rn+1],mt[rn+2]+=Jt[rn+2],Jt[rn+1]-=.015,Jt[rn]*=.97,Jt[rn+1]*=.97,Jt[rn+2]*=.97;const Ui=at.age/at.lifetime;if(Ui>.5){const Jn=(Ui-.5)*.6;gn[rn]=gn[rn]*(1-Jn)+Jn,gn[rn+1]=gn[rn+1]*(1-Jn)+Jn,gn[rn+2]=gn[rn+2]*(1-Jn)+Jn}}at.particles.geometry.attributes.position.needsUpdate=!0,at.particles.geometry.attributes.color.needsUpdate=!0;const jn=at.age/at.lifetime,Di=jn<.7?1:1-(jn-.7)/.3;at.particles.material.opacity=Di}});const wr=Ge.current.y*1.8,Tr=-Ge.current.x*2.5;ui?(ee.current.x=pa.damp(ee.current.x,wr,9,it),ee.current.y=pa.damp(ee.current.y,Tr,9,it)):ee.current.y+=.12*it,It.current&&(It.current.rotation.x=ee.current.x,It.current.rotation.y=ee.current.y),Zt.render()};vt();const Er=()=>{if(!F.current||!lt.current||!gt.current)return;const Ke=window.innerWidth/Math.max(window.innerHeight,1);F.current.aspect=Ke,F.current.position.z=ks?Ke<.75?50:42:35,F.current.updateProjectionMatrix(),wt(),lt.current.setSize(window.innerWidth,window.innerHeight),lt.current.setPixelRatio(Math.min(window.devicePixelRatio,ks?1.25:2)),gt.current.setSize(window.innerWidth,window.innerHeight)};return window.addEventListener("resize",Er),()=>{if(window.removeEventListener("resize",Er),cancelAnimationFrame(ji),lt.current){const Ke=lt.current.domElement;Ke&&Ke.parentNode&&Ke.parentNode.removeChild(Ke),lt.current.dispose(),lt.current=null}gt.current&&(gt.current.dispose(),gt.current=null),bt.dispose(),Et.dispose(),pt.geometry.dispose(),be.dispose(),Qe.dispose(),oi.dispose(),En.dispose()}},[]),nt.useEffect(()=>{let te=null,ae=!0,pe=null,fe=0,be=0,Qe=!1,pt=0,wt=!1;const Zt=()=>{fe&&(cancelAnimationFrame(fe),fe=0),pe&&(pe.getTracks().forEach(bt=>bt.stop()),pe=null);const Yt=e.current;if(Yt){try{Yt.pause()}catch{}Yt.srcObject=null}},Qt=async()=>{try{if(!ae)return;if(Zt(),d(null),r("LOADING"),b("正在加载手势模型…"),!te){let Mt=0;for(;!window.Hands&&Mt<100;)await new Promise(Ut=>setTimeout(Ut,50)),Mt++;if(!ae)return;if(!window.Hands){d("MediaPipe 脚本加载失败，请刷新页面重试。"),r("ERROR"),b("手势库未加载");return}te=new window.Hands({locateFile:Ut=>`/gesture-christmas-tree-2/mediapipe/${Ut}`}),te.setOptions({maxNumHands:1,modelComplexity:0,minDetectionConfidence:.4,minTrackingConfidence:.4,selfieMode:!0,useCpuInference:ks})}const Yt=Mt=>{try{const Ut=Mt;if(!ae)return;const Rt=!!(Ut.multiHandLandmarks&&Ut.multiHandLandmarks.length>0);if(z.current){if(!Rt)return;z.current=!1,S(!1)}const Et=performance.now();if(Rt){Ie.current=Et;const kt=Ut.multiHandLandmarks[0],hn=kt[0],Xi=kt[4],zt=kt[8],En=kt[12],oi=kt[16],li=kt[20],T=kt[9],W=(At,je)=>Math.hypot(At.x-je.x,At.y-je.y,(At.z??0)-(je.z??0)),j=(At,je)=>W(At,hn)>W(je,hn)*1.12,Q=j(zt,kt[6]),X=j(En,kt[10]),Ee=j(oi,kt[14]),Ce=j(li,kt[18]),Ve=[Q,X,Ee,Ce].filter(Boolean).length,Ue=4-Ve,We=Q&&!X&&!Ee&&!Ce,ke=Q&&X&&!Ee&&!Ce,He=Q&&X&&Ee&&!Ce,st=Ve<=1&&!We&&!ke&&!He;Et-J.current>200&&(J.current=Et,b(`手 1 · ${We?"1指":ke?"2指":He?"3指":st?"握拳":"张开/其他"} · 伸指 ${Ve}`));const Nt=We?"one":ke?"two":He?"three":"";Nt!==ce.current.key?ce.current={key:Nt,count:1}:ce.current.count+=1;const jt=ce.current.count>=3,Vt=Et-Y.current>300;We&&jt&&!Ne.current&&Vt?(Y.current=Et,Ne.current=!0,et(Se.current+1)):We||(Ne.current=!1),ke&&jt&&!Fe.current&&!ln.current&&Vt?(Y.current=Et,Fe.current=!0,Te()):ke||(Fe.current=!1),He&&jt&&!yt.current&&Vt?(Y.current=Et,yt.current=!0,$e(T.x,T.y),oe.current&&(ze.current=1.55)):He||(yt.current=!1),st?(se.current=Et,N.current=1,oe.current=!0,l("PINCHING"),Ge.current={x:(T.x-.5)*2,y:(T.y-.5)*2}):!We&&!ke&&!He&&Et-se.current>50&&(N.current=0,oe.current=!1,l("IDLE"))}else Et-J.current>200&&(J.current=Et,b("未检测到手")),Et-Ie.current>300&&(N.current=0,oe.current=!1,l("IDLE"))}catch(Ut){console.warn("[gesture] handleResults error",Ut),window.__gestureHandlerError=String((Ut==null?void 0:Ut.message)||Ut)}};if(de.current=Yt,te.onResults(Yt),!wt&&typeof te.initialize=="function"){const Mt="/gesture-christmas-tree-2/mediapipe/",Ut=[["hands_solution_simd_wasm_bin.js",276479],["hands_solution_simd_wasm_bin.wasm",6026259],["hands_solution_packed_assets_loader.js",8327],["hands_solution_packed_assets.data",4326731],["hands.binarypb",550],["hand_landmark_lite.tflite",2071408]],Rt=Ut.reduce((zt,[,En])=>zt+En,0);let Et=0;const kt=performance.now(),hn=window.setInterval(()=>{if(!ae)return;const zt=Math.round((performance.now()-kt)/1e3),En=(Math.min(Et,Rt)/1048576).toFixed(1);b(`正在加载手势模型 ${En}/${(Rt/1048576).toFixed(0)}MB · ${zt}s`)},400);b(`正在加载手势模型 0.0/${(Rt/1048576).toFixed(0)}MB · 0s`);const Xi=async(zt,En=2)=>{var oi;for(let li=0;li<=En;li++)try{const T=await fetch(zt,{cache:"default"});if(!T.ok)throw new Error(`HTTP ${T.status}`);const W=(oi=T.body)==null?void 0:oi.getReader();if(W)for(;;){const{done:j,value:Q}=await W.read();if(j)break;Et+=(Q==null?void 0:Q.length)??0}else await T.arrayBuffer(),Et+=Number(T.headers.get("content-length")||0);return}catch(T){if(li===En)throw T;await new Promise(W=>setTimeout(W,500))}};try{await Promise.all(Ut.map(([zt])=>Xi(`${Mt}${zt}`)))}catch{clearInterval(hn);const zt=new Error("MODEL_NETWORK_FAILED");throw zt.name="MODEL_NETWORK_FAILED",zt}clearInterval(hn),b("模型文件已下载，正在初始化…");try{await Promise.race([te.initialize(),new Promise((zt,En)=>window.setTimeout(()=>{const oi=new Error("MODEL_TIMEOUT");oi.name="MODEL_TIMEOUT",En(oi)},9e4))]),wt=!0}catch(zt){const En=new Error((zt==null?void 0:zt.message)||"MODEL_LOAD_FAILED");throw En.name=zt!=null&&zt.name&&zt.name!=="Error"?zt.name:"MODEL_LOAD_FAILED",En}}if(!ae)return;const bt=e.current;if(!bt)return;b("模型就绪，请在弹窗中允许使用摄像头…");const Gn=async()=>{const Mt=navigator.mediaDevices;if(!(Mt!=null&&Mt.getUserMedia)){const Et=new Error("INSECURE_CONTEXT");throw Et.name="SecurityError",Et}const Ut=[{video:{facingMode:"user",width:{ideal:640},height:{ideal:480}},audio:!1},{video:{facingMode:"user"},audio:!1},{video:!0,audio:!1}];let Rt=null;for(const Et of Ut)try{return await Mt.getUserMedia(Et)}catch(kt){if(Rt=kt,(kt==null?void 0:kt.name)==="NotAllowedError"||(kt==null?void 0:kt.name)==="NotFoundError")break}throw Rt??new Error("CAMERA_UNAVAILABLE")},en=await Promise.race([Gn(),new Promise((Mt,Ut)=>window.setTimeout(()=>{const Rt=new Error("CAMERA_TIMEOUT");Rt.name="CAMERA_TIMEOUT",Ut(Rt)},25e3))]);if(!ae){en.getTracks().forEach(Mt=>Mt.stop());return}pe=en,bt.srcObject=en,bt.muted=!0;try{await bt.play()}catch{}if(await new Promise((Mt,Ut)=>{const Rt=performance.now(),Et=()=>{if(!ae)return Ut(new Error("UNMOUNTED"));if(bt.readyState>=2&&bt.videoWidth>0)return Mt();if(performance.now()-Rt>8e3){const kt=new Error("NO_FRAMES");return kt.name="NO_FRAMES",Ut(kt)}window.setTimeout(Et,100)};Et()}),!ae)return;r("ACTIVE"),b("摄像头已就绪，请把手放进画面");let Mn=-1;const bn=16,Wn=async()=>{if(!ae||!te)return;if(bt.paused)try{await bt.play()}catch{}const Mt=performance.now(),Ut=bt.readyState>=2&&bt.videoWidth>0&&bt.videoHeight>0&&bt.currentTime!==Mn;if(!Qe&&Ut&&Mt-be>=bn){be=Mt,Mn=bt.currentTime,Qe=!0;try{await te.send({image:bt}),pt=0}catch(Rt){if(pt+=1,pt===1||pt===3){console.warn("[gesture] send failed",Rt);const Et=String((Rt==null?void 0:Rt.message)||Rt||"unknown").slice(0,46);b(`识别失败: ${Et}`),window.__gestureSendError=String((Rt==null?void 0:Rt.message)||Rt)}}finally{Qe=!1}}fe=requestAnimationFrame(()=>{Wn()})};fe=requestAnimationFrame(()=>{Wn()})}catch(Yt){if(console.error(Yt),Zt(),ae){r("ERROR");const bt=(Yt==null?void 0:Yt.name)||"Error",Gn=Yt!=null&&Yt.message&&Yt.message!==bt?`：${String(Yt.message).slice(0,90)}`:"";d(`${{NotAllowedError:"摄像头权限被拒绝。请在地址栏锁形图标里允许摄像头；OPPO 手机还要在「设置 → 应用 → 浏览器/微信 → 权限 → 相机」里开启，然后点「重试摄像头」。",NotFoundError:"没有找到摄像头设备。请确认设备有可用摄像头，或改用下方按钮操作。",NotReadableError:"摄像头被其他程序占用（如相机、会议软件、扫码）。关闭后点「重试摄像头」。",OverconstrainedError:"摄像头不支持请求的分辨率，请重试或改用系统浏览器打开。",SecurityError:"浏览器阻止了摄像头访问。页面必须通过 https 打开，且不能在受限的内嵌页面中。请用系统浏览器打开本链接。",CAMERA_TIMEOUT:"摄像头 25 秒内未响应（权限弹窗未确认，或系统禁止了该应用的相机权限）。请确认弹窗已点「允许」，再点「重试摄像头」。",NO_FRAMES:"摄像头已打开但没有画面（可能被其他程序占用或被系统禁止）。关闭占用程序后重试。",MODEL_TIMEOUT:"模型文件已下载，但初始化超时（手机性能或浏览器兼容问题）。请点「重试摄像头」，或换 Chrome/系统浏览器打开。",MODEL_NETWORK_FAILED:"模型文件下载失败（网络中断或当前网络访问 GitHub Pages 过慢）。请切换 Wi-Fi/5G 后点「重试摄像头」，或使用国内镜像链接。",MODEL_LOAD_FAILED:"手势模型初始化失败。请刷新页面重试；若仍失败，可能是当前浏览器不支持 WebAssembly，请改用系统浏览器打开。",Error:"摄像头启动失败。若在微信/QQ 等应用内打开，请复制链接改用系统浏览器；同时确认系统已给该应用开启相机权限。"}[bt]||"摄像头启动失败"}（${bt}${Gn}）`),b(`摄像头失败: ${bt}`)}}};return he.current=()=>{Qt()},Qt(),()=>{if(ae=!1,Zt(),te)try{te.close()}catch{}}},[]);const rt=()=>{const te=!_;S(te),z.current=!0,N.current=te?1:0,oe.current=te,l("IDLE")},Le=()=>{z.current=!1,S(!1)},ct=te=>{var ae,pe;te.button===0&&(me.current={active:!0,x:te.clientX,y:te.clientY},(pe=(ae=te.currentTarget).setPointerCapture)==null||pe.call(ae,te.pointerId))},k=te=>{const ae=me.current;if(!(ae!=null&&ae.active))return;const pe=te.clientX-ae.x,fe=te.clientY-ae.y;Ge.current={x:Ge.current.x+pe*.006,y:Ge.current.y+fe*.006},ae.x=te.clientX,ae.y=te.clientY,H.current=performance.now()},Re=()=>{me.current&&(me.current.active=!1)};return qe.jsxs("div",{className:"relative w-full h-full bg-black",children:[qe.jsx("div",{className:"page-bg",style:{backgroundImage:'url("/gesture-christmas-tree-2/media/bg-tree.jpg")'}}),qe.jsx("div",{ref:s,className:"absolute inset-0 z-[1] overflow-hidden cursor-grab active:cursor-grabbing",onPointerDown:ct,onPointerMove:k,onPointerUp:Re,onPointerCancel:Re}),qe.jsx("video",{ref:e,className:`camera-feed${I?" on":""}`,playsInline:!0,muted:!0,autoPlay:!0}),qe.jsx("audio",{ref:A,src:"/gesture-christmas-tree-2/media/bgm.mp3",loop:!0,preload:"auto"}),qe.jsxs("div",{className:"absolute top-0 left-0 w-full h-full z-10 pointer-events-none p-6 flex flex-col justify-between",children:[qe.jsxs("div",{className:"flex justify-between items-start w-full",children:[qe.jsxs("div",{className:"intro-panel bg-black/60 backdrop-blur-md p-4 rounded-xl border border-white/10 shadow-xl",children:[qe.jsx("h1",{className:"text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-600",children:"Gesture Christmas Tree"}),qe.jsxs("div",{className:"mt-2 text-sm text-gray-300 font-mono",children:[qe.jsxs("div",{className:"flex items-center gap-2",children:[qe.jsx("span",{className:"text-xl",children:"✊"}),qe.jsx("span",{children:"握拳形成圣诞树并旋转"})]}),qe.jsxs("div",{className:"flex items-center gap-2 mt-1",children:[qe.jsx("span",{className:"text-xl",children:"🖐️"}),qe.jsx("span",{children:"张开手爆炸散开"})]}),qe.jsxs("div",{className:"mt-3 pt-2 border-t border-white/10",children:[qe.jsx("div",{className:"text-xs text-gray-400 mb-1",children:"手指数量："}),qe.jsxs("div",{className:"flex items-center gap-2",children:[qe.jsx("span",{className:"text-xl",children:"☝️"}),qe.jsx("span",{children:"1根手指切换颜色"})]}),qe.jsxs("div",{className:"flex items-center gap-2 mt-1",children:[qe.jsx("span",{className:"text-xl",children:"✌️"}),qe.jsx("span",{children:"2根手指飘雪"})]}),qe.jsxs("div",{className:"flex items-center gap-2 mt-1",children:[qe.jsx("span",{className:"text-xl",children:"🤟"}),qe.jsx("span",{children:"3根手指烟花"})]})]})]})]}),qe.jsxs("div",{className:"control-panel flex flex-col gap-2 items-end",children:[qe.jsxs("div",{className:"flex flex-col gap-2 pointer-events-auto",children:[qe.jsx("button",{onClick:rt,className:"px-4 py-2 rounded-full border border-yellow-500/40 bg-yellow-900/40 backdrop-blur-md text-yellow-200 font-bold text-xs tracking-wider hover:bg-yellow-800/60",children:_?"💥 散开粒子":"🎄 形成圣诞树"}),qe.jsx("button",{onClick:()=>$e(.5,.45),className:"px-4 py-2 rounded-full border border-fuchsia-500/40 bg-fuchsia-900/40 backdrop-blur-md text-fuchsia-200 font-bold text-xs hover:bg-fuchsia-800/60",children:"🎆 烟花"}),y?qe.jsx("button",{onClick:ut,className:"px-4 py-2 rounded-full border border-sky-400/70 bg-sky-700/60 text-white font-bold text-xs hover:bg-sky-600/70",children:"⏹ 关闭飘雪"}):qe.jsx("button",{onClick:Te,className:"px-4 py-2 rounded-full border border-sky-500/40 bg-sky-900/40 backdrop-blur-md text-sky-200 font-bold text-xs hover:bg-sky-800/60",children:"❄️ 开始飘雪"}),qe.jsx("button",{onClick:()=>D(te=>!te),className:`px-4 py-2 rounded-full border font-bold text-xs backdrop-blur-md ${I?"border-cyan-400/70 bg-cyan-700/50 text-white hover:bg-cyan-600/60":"border-cyan-500/40 bg-cyan-900/40 text-cyan-200 hover:bg-cyan-800/60"}`,children:I?"📷 关闭画面":"📷 摄像头"}),t==="ERROR"&&qe.jsx("button",{onClick:()=>{var te;return(te=he.current)==null?void 0:te.call(he)},className:"px-4 py-2 rounded-full border border-red-500/50 bg-red-900/50 text-red-200 font-bold text-xs hover:bg-red-800/60",children:"📷 重试摄像头"}),z.current&&qe.jsx("button",{onClick:Le,className:"px-3 py-1 rounded-full border border-white/20 bg-white/10 text-white/70 text-xs hover:bg-white/20",children:"恢复手势控制"})]}),qe.jsxs("div",{className:`
                flex items-center gap-2 px-4 py-2 rounded-full border backdrop-blur-md font-bold text-xs tracking-wider shadow-lg
                ${t==="ACTIVE"?"border-green-500/30 bg-green-900/30 text-green-400":""}
                ${t==="LOADING"?"border-blue-500/30 bg-blue-900/30 text-blue-400":""}
                ${t==="ERROR"?"border-red-500/30 bg-red-900/30 text-red-400":""}
              `,children:[qe.jsxs("span",{className:"flex h-3 w-3 relative",children:[qe.jsx("span",{className:`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${t==="ACTIVE"?"bg-green-400":t==="LOADING"?"bg-blue-400":"bg-red-400"}`}),qe.jsx("span",{className:`relative inline-flex rounded-full h-3 w-3 ${t==="ACTIVE"?"bg-green-500":t==="LOADING"?"bg-blue-500":"bg-red-500"}`})]}),t==="LOADING"?"INITIALIZING VISION...":t==="ACTIVE"?"VISION ACTIVE":"VISION FAILED"]}),qe.jsxs("div",{className:"px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-900/30 backdrop-blur-md text-cyan-200 font-mono text-xs",children:["识别: ",w,z.current?" · 手动模式":""]}),qe.jsxs("div",{className:"px-4 py-2 rounded-full border border-purple-500/30 bg-purple-900/30 backdrop-blur-md font-bold text-xs tracking-wider shadow-lg text-purple-300",children:["当前主题: ",h]}),qe.jsxs("div",{className:"flex flex-col items-end gap-1 pointer-events-auto",children:[qe.jsxs("div",{className:"flex gap-1",children:[qe.jsx("button",{onClick:_e,className:`px-3 py-1 rounded-full border text-[10px] font-bold backdrop-blur-md ${q?"border-yellow-400/60 bg-yellow-500/25 text-yellow-100":"border-white/20 bg-black/50 text-white/50"}`,children:q?"🎵 音乐开":"🔇 音乐关"}),qe.jsxs("button",{onClick:()=>g(te=>!te),className:"px-3 py-1 rounded-full border border-purple-400/50 bg-purple-900/40 text-purple-100 text-[10px] font-bold backdrop-blur-md",children:["🎨 主题 ",x?"▲":"▼"]})]}),x&&qe.jsx("div",{className:"flex flex-wrap gap-1 justify-end max-w-[280px] rounded-lg bg-black/40 p-1.5 border border-white/10",children:lr.map((te,ae)=>qe.jsx("button",{onClick:()=>{et(ae),window.innerWidth<=720&&g(!1)},className:`px-2 py-1 rounded text-[10px] border backdrop-blur-md transition-colors ${ae===Se.current?"border-yellow-400 bg-yellow-500/30 text-yellow-100":"border-white/15 bg-black/50 text-white/60 hover:text-white hover:border-white/40"}`,children:te.name},te.name))})]})]})]}),qe.jsx("div",{className:`
            absolute top-10 left-1/2 transform -translate-x-1/2
            transition-all duration-500 ease-out pointer-events-none
            ${o==="PINCHING"?"scale-110 opacity-100":"scale-50 opacity-0"}
        `,children:qe.jsx("div",{className:"merry-banner text-6xl font-black text-yellow-100 drop-shadow-[0_0_30px_rgba(255,215,0,0.8)] tracking-tighter mix-blend-screen",children:"MERRY CHRISTMAS"})}),c&&qe.jsxs("div",{className:"absolute bottom-24 left-6 bg-red-950/90 text-white p-4 rounded-xl border border-red-500 shadow-2xl pointer-events-auto max-w-sm text-left",children:[qe.jsx("div",{className:"text-4xl mb-2",children:"⚠️"}),qe.jsx("h3",{className:"font-bold text-lg mb-2",children:"System Error"}),qe.jsx("p",{className:"text-red-200 mb-2 break-words",children:c}),h0&&qe.jsx("p",{className:"text-yellow-200 text-xs mb-3 leading-relaxed",children:"检测到应用内浏览器：摄像头权限受宿主 App 限制，建议点上方「复制链接」到系统浏览器（OPPO 自带浏览器/Chrome）打开。"}),qe.jsx("button",{onClick:()=>window.location.reload(),className:"bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded transition-colors w-full font-bold",children:"刷新页面重试"})]})]}),h0&&!U&&!c&&qe.jsxs("div",{className:"app-browser-hint",children:[qe.jsx("span",{children:"应用内浏览器可能无法使用摄像头，建议到系统浏览器打开"}),qe.jsx("button",{onClick:async()=>{try{await navigator.clipboard.writeText(location.href)}catch{window.prompt("请复制链接到系统浏览器打开：",location.href)}O(!0)},children:P?"已复制，去浏览器粘贴":"复制链接"}),qe.jsx("button",{className:"close","aria-label":"关闭",onClick:()=>V(!0),children:"×"})]})]})},P3=()=>qe.jsx("div",{className:"relative w-full h-screen bg-black text-white overflow-hidden",children:qe.jsx(R3,{})}),$0=document.getElementById("root");if(!$0)throw new Error("Could not find root element to mount to");const L3=Ug.createRoot($0);L3.render(qe.jsx(P3,{}));

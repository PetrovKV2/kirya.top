(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();var wf={exports:{}},jo={},Tf={exports:{}},Ct={};var Jm;function hx(){if(Jm)return Ct;Jm=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),d=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),m=Symbol.for("react.lazy"),_=Symbol.iterator;function v(P){return P===null||typeof P!="object"?null:(P=_&&P[_]||P["@@iterator"],typeof P=="function"?P:null)}var y={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,w={};function x(P,J,_e){this.props=P,this.context=J,this.refs=w,this.updater=_e||y}x.prototype.isReactComponent={},x.prototype.setState=function(P,J){if(typeof P!="object"&&typeof P!="function"&&P!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,P,J,"setState")},x.prototype.forceUpdate=function(P){this.updater.enqueueForceUpdate(this,P,"forceUpdate")};function S(){}S.prototype=x.prototype;function L(P,J,_e){this.props=P,this.context=J,this.refs=w,this.updater=_e||y}var N=L.prototype=new S;N.constructor=L,M(N,x.prototype),N.isPureReactComponent=!0;var C=Array.isArray,U=Object.prototype.hasOwnProperty,I={current:null},E={key:!0,ref:!0,__self:!0,__source:!0};function b(P,J,_e){var q,ne={},xe=null,ze=null;if(J!=null)for(q in J.ref!==void 0&&(ze=J.ref),J.key!==void 0&&(xe=""+J.key),J)U.call(J,q)&&!E.hasOwnProperty(q)&&(ne[q]=J[q]);var me=arguments.length-2;if(me===1)ne.children=_e;else if(1<me){for(var Pe=Array(me),Et=0;Et<me;Et++)Pe[Et]=arguments[Et+2];ne.children=Pe}if(P&&P.defaultProps)for(q in me=P.defaultProps,me)ne[q]===void 0&&(ne[q]=me[q]);return{$$typeof:s,type:P,key:xe,ref:ze,props:ne,_owner:I.current}}function $(P,J){return{$$typeof:s,type:P.type,key:J,ref:P.ref,props:P.props,_owner:P._owner}}function B(P){return typeof P=="object"&&P!==null&&P.$$typeof===s}function H(P){var J={"=":"=0",":":"=2"};return"$"+P.replace(/[=:]/g,function(_e){return J[_e]})}var Z=/\/+/g;function ae(P,J){return typeof P=="object"&&P!==null&&P.key!=null?H(""+P.key):J.toString(36)}function z(P,J,_e,q,ne){var xe=typeof P;(xe==="undefined"||xe==="boolean")&&(P=null);var ze=!1;if(P===null)ze=!0;else switch(xe){case"string":case"number":ze=!0;break;case"object":switch(P.$$typeof){case s:case e:ze=!0}}if(ze)return ze=P,ne=ne(ze),P=q===""?"."+ae(ze,0):q,C(ne)?(_e="",P!=null&&(_e=P.replace(Z,"$&/")+"/"),z(ne,J,_e,"",function(Et){return Et})):ne!=null&&(B(ne)&&(ne=$(ne,_e+(!ne.key||ze&&ze.key===ne.key?"":(""+ne.key).replace(Z,"$&/")+"/")+P)),J.push(ne)),1;if(ze=0,q=q===""?".":q+":",C(P))for(var me=0;me<P.length;me++){xe=P[me];var Pe=q+ae(xe,me);ze+=z(xe,J,_e,Pe,ne)}else if(Pe=v(P),typeof Pe=="function")for(P=Pe.call(P),me=0;!(xe=P.next()).done;)xe=xe.value,Pe=q+ae(xe,me++),ze+=z(xe,J,_e,Pe,ne);else if(xe==="object")throw J=String(P),Error("Objects are not valid as a React child (found: "+(J==="[object Object]"?"object with keys {"+Object.keys(P).join(", ")+"}":J)+"). If you meant to render a collection of children, use an array instead.");return ze}function te(P,J,_e){if(P==null)return P;var q=[],ne=0;return z(P,q,"","",function(xe){return J.call(_e,xe,ne++)}),q}function ce(P){if(P._status===-1){var J=P._result;J=J(),J.then(function(_e){(P._status===0||P._status===-1)&&(P._status=1,P._result=_e)},function(_e){(P._status===0||P._status===-1)&&(P._status=2,P._result=_e)}),P._status===-1&&(P._status=0,P._result=J)}if(P._status===1)return P._result.default;throw P._result}var W={current:null},ee={transition:null},Y={ReactCurrentDispatcher:W,ReactCurrentBatchConfig:ee,ReactCurrentOwner:I};function Q(){throw Error("act(...) is not supported in production builds of React.")}return Ct.Children={map:te,forEach:function(P,J,_e){te(P,function(){J.apply(this,arguments)},_e)},count:function(P){var J=0;return te(P,function(){J++}),J},toArray:function(P){return te(P,function(J){return J})||[]},only:function(P){if(!B(P))throw Error("React.Children.only expected to receive a single React element child.");return P}},Ct.Component=x,Ct.Fragment=t,Ct.Profiler=o,Ct.PureComponent=L,Ct.StrictMode=r,Ct.Suspense=d,Ct.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Y,Ct.act=Q,Ct.cloneElement=function(P,J,_e){if(P==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+P+".");var q=M({},P.props),ne=P.key,xe=P.ref,ze=P._owner;if(J!=null){if(J.ref!==void 0&&(xe=J.ref,ze=I.current),J.key!==void 0&&(ne=""+J.key),P.type&&P.type.defaultProps)var me=P.type.defaultProps;for(Pe in J)U.call(J,Pe)&&!E.hasOwnProperty(Pe)&&(q[Pe]=J[Pe]===void 0&&me!==void 0?me[Pe]:J[Pe])}var Pe=arguments.length-2;if(Pe===1)q.children=_e;else if(1<Pe){me=Array(Pe);for(var Et=0;Et<Pe;Et++)me[Et]=arguments[Et+2];q.children=me}return{$$typeof:s,type:P.type,key:ne,ref:xe,props:q,_owner:ze}},Ct.createContext=function(P){return P={$$typeof:u,_currentValue:P,_currentValue2:P,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},P.Provider={$$typeof:l,_context:P},P.Consumer=P},Ct.createElement=b,Ct.createFactory=function(P){var J=b.bind(null,P);return J.type=P,J},Ct.createRef=function(){return{current:null}},Ct.forwardRef=function(P){return{$$typeof:f,render:P}},Ct.isValidElement=B,Ct.lazy=function(P){return{$$typeof:m,_payload:{_status:-1,_result:P},_init:ce}},Ct.memo=function(P,J){return{$$typeof:h,type:P,compare:J===void 0?null:J}},Ct.startTransition=function(P){var J=ee.transition;ee.transition={};try{P()}finally{ee.transition=J}},Ct.unstable_act=Q,Ct.useCallback=function(P,J){return W.current.useCallback(P,J)},Ct.useContext=function(P){return W.current.useContext(P)},Ct.useDebugValue=function(){},Ct.useDeferredValue=function(P){return W.current.useDeferredValue(P)},Ct.useEffect=function(P,J){return W.current.useEffect(P,J)},Ct.useId=function(){return W.current.useId()},Ct.useImperativeHandle=function(P,J,_e){return W.current.useImperativeHandle(P,J,_e)},Ct.useInsertionEffect=function(P,J){return W.current.useInsertionEffect(P,J)},Ct.useLayoutEffect=function(P,J){return W.current.useLayoutEffect(P,J)},Ct.useMemo=function(P,J){return W.current.useMemo(P,J)},Ct.useReducer=function(P,J,_e){return W.current.useReducer(P,J,_e)},Ct.useRef=function(P){return W.current.useRef(P)},Ct.useState=function(P){return W.current.useState(P)},Ct.useSyncExternalStore=function(P,J,_e){return W.current.useSyncExternalStore(P,J,_e)},Ct.useTransition=function(){return W.current.useTransition()},Ct.version="18.3.1",Ct}var Qm;function nh(){return Qm||(Qm=1,Tf.exports=hx()),Tf.exports}var jm;function px(){if(jm)return jo;jm=1;var s=nh(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(f,d,h){var m,_={},v=null,y=null;h!==void 0&&(v=""+h),d.key!==void 0&&(v=""+d.key),d.ref!==void 0&&(y=d.ref);for(m in d)r.call(d,m)&&!l.hasOwnProperty(m)&&(_[m]=d[m]);if(f&&f.defaultProps)for(m in d=f.defaultProps,d)_[m]===void 0&&(_[m]=d[m]);return{$$typeof:e,type:f,key:v,ref:y,props:_,_owner:o.current}}return jo.Fragment=t,jo.jsx=u,jo.jsxs=u,jo}var eg;function mx(){return eg||(eg=1,wf.exports=px()),wf.exports}var pi=mx(),Vi=nh(),Ol={},Af={exports:{}},Kn={},Rf={exports:{}},Cf={};var tg;function gx(){return tg||(tg=1,(function(s){function e(ee,Y){var Q=ee.length;ee.push(Y);e:for(;0<Q;){var P=Q-1>>>1,J=ee[P];if(0<o(J,Y))ee[P]=Y,ee[Q]=J,Q=P;else break e}}function t(ee){return ee.length===0?null:ee[0]}function r(ee){if(ee.length===0)return null;var Y=ee[0],Q=ee.pop();if(Q!==Y){ee[0]=Q;e:for(var P=0,J=ee.length,_e=J>>>1;P<_e;){var q=2*(P+1)-1,ne=ee[q],xe=q+1,ze=ee[xe];if(0>o(ne,Q))xe<J&&0>o(ze,ne)?(ee[P]=ze,ee[xe]=Q,P=xe):(ee[P]=ne,ee[q]=Q,P=q);else if(xe<J&&0>o(ze,Q))ee[P]=ze,ee[xe]=Q,P=xe;else break e}}return Y}function o(ee,Y){var Q=ee.sortIndex-Y.sortIndex;return Q!==0?Q:ee.id-Y.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var u=Date,f=u.now();s.unstable_now=function(){return u.now()-f}}var d=[],h=[],m=1,_=null,v=3,y=!1,M=!1,w=!1,x=typeof setTimeout=="function"?setTimeout:null,S=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function N(ee){for(var Y=t(h);Y!==null;){if(Y.callback===null)r(h);else if(Y.startTime<=ee)r(h),Y.sortIndex=Y.expirationTime,e(d,Y);else break;Y=t(h)}}function C(ee){if(w=!1,N(ee),!M)if(t(d)!==null)M=!0,ce(U);else{var Y=t(h);Y!==null&&W(C,Y.startTime-ee)}}function U(ee,Y){M=!1,w&&(w=!1,S(b),b=-1),y=!0;var Q=v;try{for(N(Y),_=t(d);_!==null&&(!(_.expirationTime>Y)||ee&&!H());){var P=_.callback;if(typeof P=="function"){_.callback=null,v=_.priorityLevel;var J=P(_.expirationTime<=Y);Y=s.unstable_now(),typeof J=="function"?_.callback=J:_===t(d)&&r(d),N(Y)}else r(d);_=t(d)}if(_!==null)var _e=!0;else{var q=t(h);q!==null&&W(C,q.startTime-Y),_e=!1}return _e}finally{_=null,v=Q,y=!1}}var I=!1,E=null,b=-1,$=5,B=-1;function H(){return!(s.unstable_now()-B<$)}function Z(){if(E!==null){var ee=s.unstable_now();B=ee;var Y=!0;try{Y=E(!0,ee)}finally{Y?ae():(I=!1,E=null)}}else I=!1}var ae;if(typeof L=="function")ae=function(){L(Z)};else if(typeof MessageChannel<"u"){var z=new MessageChannel,te=z.port2;z.port1.onmessage=Z,ae=function(){te.postMessage(null)}}else ae=function(){x(Z,0)};function ce(ee){E=ee,I||(I=!0,ae())}function W(ee,Y){b=x(function(){ee(s.unstable_now())},Y)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(ee){ee.callback=null},s.unstable_continueExecution=function(){M||y||(M=!0,ce(U))},s.unstable_forceFrameRate=function(ee){0>ee||125<ee?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):$=0<ee?Math.floor(1e3/ee):5},s.unstable_getCurrentPriorityLevel=function(){return v},s.unstable_getFirstCallbackNode=function(){return t(d)},s.unstable_next=function(ee){switch(v){case 1:case 2:case 3:var Y=3;break;default:Y=v}var Q=v;v=Y;try{return ee()}finally{v=Q}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(ee,Y){switch(ee){case 1:case 2:case 3:case 4:case 5:break;default:ee=3}var Q=v;v=ee;try{return Y()}finally{v=Q}},s.unstable_scheduleCallback=function(ee,Y,Q){var P=s.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?P+Q:P):Q=P,ee){case 1:var J=-1;break;case 2:J=250;break;case 5:J=1073741823;break;case 4:J=1e4;break;default:J=5e3}return J=Q+J,ee={id:m++,callback:Y,priorityLevel:ee,startTime:Q,expirationTime:J,sortIndex:-1},Q>P?(ee.sortIndex=Q,e(h,ee),t(d)===null&&ee===t(h)&&(w?(S(b),b=-1):w=!0,W(C,Q-P))):(ee.sortIndex=J,e(d,ee),M||y||(M=!0,ce(U))),ee},s.unstable_shouldYield=H,s.unstable_wrapCallback=function(ee){var Y=v;return function(){var Q=v;v=Y;try{return ee.apply(this,arguments)}finally{v=Q}}}})(Cf)),Cf}var ng;function vx(){return ng||(ng=1,Rf.exports=gx()),Rf.exports}var ig;function _x(){if(ig)return Kn;ig=1;var s=nh(),e=vx();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(o[n]=i,n=0;n<i.length;n++)r.add(i[n])}var f=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),d=Object.prototype.hasOwnProperty,h=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,m={},_={};function v(n){return d.call(_,n)?!0:d.call(m,n)?!1:h.test(n)?_[n]=!0:(m[n]=!0,!1)}function y(n,i,a,c){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function M(n,i,a,c){if(i===null||typeof i>"u"||y(n,i,a,c))return!0;if(c)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function w(n,i,a,c,p,g,A){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=p,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=g,this.removeEmptyString=A}var x={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){x[n]=new w(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];x[i]=new w(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){x[n]=new w(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){x[n]=new w(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){x[n]=new w(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){x[n]=new w(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){x[n]=new w(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){x[n]=new w(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){x[n]=new w(n,5,!1,n.toLowerCase(),null,!1,!1)});var S=/[\-:]([a-z])/g;function L(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(S,L);x[i]=new w(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(S,L);x[i]=new w(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(S,L);x[i]=new w(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){x[n]=new w(n,1,!1,n.toLowerCase(),null,!1,!1)}),x.xlinkHref=new w("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){x[n]=new w(n,1,!1,n.toLowerCase(),null,!0,!0)});function N(n,i,a,c){var p=x.hasOwnProperty(i)?x[i]:null;(p!==null?p.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(M(i,a,p,c)&&(a=null),c||p===null?v(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):p.mustUseProperty?n[p.propertyName]=a===null?p.type===3?!1:"":a:(i=p.attributeName,c=p.attributeNamespace,a===null?n.removeAttribute(i):(p=p.type,a=p===3||p===4&&a===!0?"":""+a,c?n.setAttributeNS(c,i,a):n.setAttribute(i,a))))}var C=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,U=Symbol.for("react.element"),I=Symbol.for("react.portal"),E=Symbol.for("react.fragment"),b=Symbol.for("react.strict_mode"),$=Symbol.for("react.profiler"),B=Symbol.for("react.provider"),H=Symbol.for("react.context"),Z=Symbol.for("react.forward_ref"),ae=Symbol.for("react.suspense"),z=Symbol.for("react.suspense_list"),te=Symbol.for("react.memo"),ce=Symbol.for("react.lazy"),W=Symbol.for("react.offscreen"),ee=Symbol.iterator;function Y(n){return n===null||typeof n!="object"?null:(n=ee&&n[ee]||n["@@iterator"],typeof n=="function"?n:null)}var Q=Object.assign,P;function J(n){if(P===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);P=i&&i[1]||""}return`
`+P+n}var _e=!1;function q(n,i){if(!n||_e)return"";_e=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(fe){var c=fe}Reflect.construct(n,[],i)}else{try{i.call()}catch(fe){c=fe}n.call(i.prototype)}else{try{throw Error()}catch(fe){c=fe}n()}}catch(fe){if(fe&&c&&typeof fe.stack=="string"){for(var p=fe.stack.split(`
`),g=c.stack.split(`
`),A=p.length-1,F=g.length-1;1<=A&&0<=F&&p[A]!==g[F];)F--;for(;1<=A&&0<=F;A--,F--)if(p[A]!==g[F]){if(A!==1||F!==1)do if(A--,F--,0>F||p[A]!==g[F]){var V=`
`+p[A].replace(" at new "," at ");return n.displayName&&V.includes("<anonymous>")&&(V=V.replace("<anonymous>",n.displayName)),V}while(1<=A&&0<=F);break}}}finally{_e=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?J(n):""}function ne(n){switch(n.tag){case 5:return J(n.type);case 16:return J("Lazy");case 13:return J("Suspense");case 19:return J("SuspenseList");case 0:case 2:case 15:return n=q(n.type,!1),n;case 11:return n=q(n.type.render,!1),n;case 1:return n=q(n.type,!0),n;default:return""}}function xe(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case E:return"Fragment";case I:return"Portal";case $:return"Profiler";case b:return"StrictMode";case ae:return"Suspense";case z:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case H:return(n.displayName||"Context")+".Consumer";case B:return(n._context.displayName||"Context")+".Provider";case Z:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case te:return i=n.displayName||null,i!==null?i:xe(n.type)||"Memo";case ce:i=n._payload,n=n._init;try{return xe(n(i))}catch{}}return null}function ze(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return xe(i);case 8:return i===b?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function me(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Pe(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Et(n){var i=Pe(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var p=a.get,g=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return p.call(this)},set:function(A){c=""+A,g.call(this,A)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return c},setValue:function(A){c=""+A},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function ut(n){n._valueTracker||(n._valueTracker=Et(n))}function mt(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),c="";return n&&(c=Pe(n)?n.checked?"true":"false":n.value),n=c,n!==a?(i.setValue(n),!0):!1}function xt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function j(n,i){var a=i.checked;return Q({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function Se(n,i){var a=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;a=me(i.value!=null?i.value:a),n._wrapperState={initialChecked:c,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function ye(n,i){i=i.checked,i!=null&&N(n,"checked",i,!1)}function we(n,i){ye(n,i);var a=me(i.value),c=i.type;if(a!=null)c==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?it(n,i.type,a):i.hasOwnProperty("defaultValue")&&it(n,i.type,me(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Te(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function it(n,i,a){(i!=="number"||xt(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var Ye=Array.isArray;function st(n,i,a,c){if(n=n.options,i){i={};for(var p=0;p<a.length;p++)i["$"+a[p]]=!0;for(a=0;a<n.length;a++)p=i.hasOwnProperty("$"+n[a].value),n[a].selected!==p&&(n[a].selected=p),p&&c&&(n[a].defaultSelected=!0)}else{for(a=""+me(a),i=null,p=0;p<n.length;p++){if(n[p].value===a){n[p].selected=!0,c&&(n[p].defaultSelected=!0);return}i!==null||n[p].disabled||(i=n[p])}i!==null&&(i.selected=!0)}}function Ge(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return Q({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function gt(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(Ye(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:me(a)}}function G(n,i){var a=me(i.value),c=me(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),c!=null&&(n.defaultValue=""+c)}function Bt(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function yt(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function At(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?yt(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var be,Ut=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,c,p){MSApp.execUnsafeLocalFunction(function(){return n(i,a,c,p)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(be=be||document.createElement("div"),be.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=be.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function Ke(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var $e={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},D=["Webkit","ms","Moz","O"];Object.keys($e).forEach(function(n){D.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),$e[i]=$e[n]})});function T(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||$e.hasOwnProperty(n)&&$e[n]?(""+i).trim():i+"px"}function re(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var c=a.indexOf("--")===0,p=T(a,i[a],c);a==="float"&&(a="cssFloat"),c?n.setProperty(a,p):n[a]=p}}var Me=Q({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ge(n,i){if(i){if(Me[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function Ie(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Be=null;function he(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var pe=null,Ne=null,O=null;function ve(n){if(n=Bo(n)){if(typeof pe!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Qa(i),pe(n.stateNode,n.type,i))}}function de(n){Ne?O?O.push(n):O=[n]:Ne=n}function Oe(){if(Ne){var n=Ne,i=O;if(O=Ne=null,ve(n),i)for(n=0;n<i.length;n++)ve(i[n])}}function Le(n,i){return n(i)}function Ue(){}var ot=!1;function Mt(n,i,a){if(ot)return n(i,a);ot=!0;try{return Le(n,i,a)}finally{ot=!1,(Ne!==null||O!==null)&&(Ue(),Oe())}}function Re(n,i){var a=n.stateNode;if(a===null)return null;var c=Qa(a);if(c===null)return null;a=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var ct=!1;if(f)try{var vt={};Object.defineProperty(vt,"passive",{get:function(){ct=!0}}),window.addEventListener("test",vt,vt),window.removeEventListener("test",vt,vt)}catch{ct=!1}function We(n,i,a,c,p,g,A,F,V){var fe=Array.prototype.slice.call(arguments,3);try{i.apply(a,fe)}catch(Ae){this.onError(Ae)}}var Lt=!1,Jt=null,Qn=!1,vs=null,_o={onError:function(n){Lt=!0,Jt=n}};function Yu(n,i,a,c,p,g,A,F,V){Lt=!1,Jt=null,We.apply(_o,arguments)}function Da(n,i,a,c,p,g,A,F,V){if(Yu.apply(this,arguments),Lt){if(Lt){var fe=Jt;Lt=!1,Jt=null}else throw Error(t(198));Qn||(Qn=!0,vs=fe)}}function Li(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function Ni(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function _s(n){if(Li(n)!==n)throw Error(t(188))}function Ia(n){var i=n.alternate;if(!i){if(i=Li(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,c=i;;){var p=a.return;if(p===null)break;var g=p.alternate;if(g===null){if(c=p.return,c!==null){a=c;continue}break}if(p.child===g.child){for(g=p.child;g;){if(g===a)return _s(p),n;if(g===c)return _s(p),i;g=g.sibling}throw Error(t(188))}if(a.return!==c.return)a=p,c=g;else{for(var A=!1,F=p.child;F;){if(F===a){A=!0,a=p,c=g;break}if(F===c){A=!0,c=p,a=g;break}F=F.sibling}if(!A){for(F=g.child;F;){if(F===a){A=!0,a=g,c=p;break}if(F===c){A=!0,c=g,a=p;break}F=F.sibling}if(!A)throw Error(t(189))}}if(a.alternate!==c)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function xo(n){return n=Ia(n),n!==null?Xr(n):null}function Xr(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=Xr(n);if(i!==null)return i;n=n.sibling}return null}var yo=e.unstable_scheduleCallback,So=e.unstable_cancelCallback,qr=e.unstable_shouldYield,$u=e.unstable_requestPaint,$t=e.unstable_now,Ua=e.unstable_getCurrentPriorityLevel,Mo=e.unstable_ImmediatePriority,Fa=e.unstable_UserBlockingPriority,xs=e.unstable_NormalPriority,Oa=e.unstable_LowPriority,R=e.unstable_IdlePriority,k=null,le=null;function se(n){if(le&&typeof le.onCommitFiberRoot=="function")try{le.onCommitFiberRoot(k,n,void 0,(n.current.flags&128)===128)}catch{}}var ie=Math.clz32?Math.clz32:ke,He=Math.log,Je=Math.LN2;function ke(n){return n>>>=0,n===0?32:31-(He(n)/Je|0)|0}var Ve=64,je=4194304;function pt(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function wt(n,i){var a=n.pendingLanes;if(a===0)return 0;var c=0,p=n.suspendedLanes,g=n.pingedLanes,A=a&268435455;if(A!==0){var F=A&~p;F!==0?c=pt(F):(g&=A,g!==0&&(c=pt(g)))}else A=a&~p,A!==0?c=pt(A):g!==0&&(c=pt(g));if(c===0)return 0;if(i!==0&&i!==c&&(i&p)===0&&(p=c&-c,g=i&-i,p>=g||p===16&&(g&4194240)!==0))return i;if((c&4)!==0&&(c|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)a=31-ie(i),p=1<<a,c|=n[a],i&=~p;return c}function et(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Rt(n,i){for(var a=n.suspendedLanes,c=n.pingedLanes,p=n.expirationTimes,g=n.pendingLanes;0<g;){var A=31-ie(g),F=1<<A,V=p[A];V===-1?((F&a)===0||(F&c)!==0)&&(p[A]=et(F,i)):V<=i&&(n.expiredLanes|=F),g&=~F}}function Kt(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Gt(){var n=Ve;return Ve<<=1,(Ve&4194240)===0&&(Ve=64),n}function zt(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function rn(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-ie(i),n[i]=a}function tt(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<a;){var p=31-ie(a),g=1<<p;i[p]=0,c[p]=-1,n[p]=-1,a&=~g}}function gn(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var c=31-ie(a),p=1<<c;p&i|n[c]&i&&(n[c]|=i),a&=~p}}var at=0;function Di(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var vn,pr,vi,Ii,Pt,on=!1,Nn=[],Ft=null,Wt=null,En=null,mr=new Map,Eo=new Map,gr=[],Uv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Ih(n,i){switch(n){case"focusin":case"focusout":Ft=null;break;case"dragenter":case"dragleave":Wt=null;break;case"mouseover":case"mouseout":En=null;break;case"pointerover":case"pointerout":mr.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":Eo.delete(i.pointerId)}}function wo(n,i,a,c,p,g){return n===null||n.nativeEvent!==g?(n={blockedOn:i,domEventName:a,eventSystemFlags:c,nativeEvent:g,targetContainers:[p]},i!==null&&(i=Bo(i),i!==null&&pr(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,p!==null&&i.indexOf(p)===-1&&i.push(p),n)}function Fv(n,i,a,c,p){switch(i){case"focusin":return Ft=wo(Ft,n,i,a,c,p),!0;case"dragenter":return Wt=wo(Wt,n,i,a,c,p),!0;case"mouseover":return En=wo(En,n,i,a,c,p),!0;case"pointerover":var g=p.pointerId;return mr.set(g,wo(mr.get(g)||null,n,i,a,c,p)),!0;case"gotpointercapture":return g=p.pointerId,Eo.set(g,wo(Eo.get(g)||null,n,i,a,c,p)),!0}return!1}function Uh(n){var i=Yr(n.target);if(i!==null){var a=Li(i);if(a!==null){if(i=a.tag,i===13){if(i=Ni(a),i!==null){n.blockedOn=i,Pt(n.priority,function(){vi(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Ba(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=Zu(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var c=new a.constructor(a.type,a);Be=c,a.target.dispatchEvent(c),Be=null}else return i=Bo(a),i!==null&&pr(i),n.blockedOn=a,!1;i.shift()}return!0}function Fh(n,i,a){Ba(n)&&a.delete(i)}function Ov(){on=!1,Ft!==null&&Ba(Ft)&&(Ft=null),Wt!==null&&Ba(Wt)&&(Wt=null),En!==null&&Ba(En)&&(En=null),mr.forEach(Fh),Eo.forEach(Fh)}function To(n,i){n.blockedOn===i&&(n.blockedOn=null,on||(on=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Ov)))}function Ao(n){function i(p){return To(p,n)}if(0<Nn.length){To(Nn[0],n);for(var a=1;a<Nn.length;a++){var c=Nn[a];c.blockedOn===n&&(c.blockedOn=null)}}for(Ft!==null&&To(Ft,n),Wt!==null&&To(Wt,n),En!==null&&To(En,n),mr.forEach(i),Eo.forEach(i),a=0;a<gr.length;a++)c=gr[a],c.blockedOn===n&&(c.blockedOn=null);for(;0<gr.length&&(a=gr[0],a.blockedOn===null);)Uh(a),a.blockedOn===null&&gr.shift()}var ys=C.ReactCurrentBatchConfig,za=!0;function Bv(n,i,a,c){var p=at,g=ys.transition;ys.transition=null;try{at=1,Ku(n,i,a,c)}finally{at=p,ys.transition=g}}function zv(n,i,a,c){var p=at,g=ys.transition;ys.transition=null;try{at=4,Ku(n,i,a,c)}finally{at=p,ys.transition=g}}function Ku(n,i,a,c){if(za){var p=Zu(n,i,a,c);if(p===null)hc(n,i,c,ka,a),Ih(n,c);else if(Fv(p,n,i,a,c))c.stopPropagation();else if(Ih(n,c),i&4&&-1<Uv.indexOf(n)){for(;p!==null;){var g=Bo(p);if(g!==null&&vn(g),g=Zu(n,i,a,c),g===null&&hc(n,i,c,ka,a),g===p)break;p=g}p!==null&&c.stopPropagation()}else hc(n,i,c,null,a)}}var ka=null;function Zu(n,i,a,c){if(ka=null,n=he(c),n=Yr(n),n!==null)if(i=Li(n),i===null)n=null;else if(a=i.tag,a===13){if(n=Ni(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return ka=n,null}function Oh(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Ua()){case Mo:return 1;case Fa:return 4;case xs:case Oa:return 16;case R:return 536870912;default:return 16}default:return 16}}var vr=null,Ju=null,Ha=null;function Bh(){if(Ha)return Ha;var n,i=Ju,a=i.length,c,p="value"in vr?vr.value:vr.textContent,g=p.length;for(n=0;n<a&&i[n]===p[n];n++);var A=a-n;for(c=1;c<=A&&i[a-c]===p[g-c];c++);return Ha=p.slice(n,1<c?1-c:void 0)}function Ga(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function Va(){return!0}function zh(){return!1}function jn(n){function i(a,c,p,g,A){this._reactName=a,this._targetInst=p,this.type=c,this.nativeEvent=g,this.target=A,this.currentTarget=null;for(var F in n)n.hasOwnProperty(F)&&(a=n[F],this[F]=a?a(g):g[F]);return this.isDefaultPrevented=(g.defaultPrevented!=null?g.defaultPrevented:g.returnValue===!1)?Va:zh,this.isPropagationStopped=zh,this}return Q(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Va)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Va)},persist:function(){},isPersistent:Va}),i}var Ss={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Qu=jn(Ss),Ro=Q({},Ss,{view:0,detail:0}),kv=jn(Ro),ju,ec,Co,Wa=Q({},Ro,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:nc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Co&&(Co&&n.type==="mousemove"?(ju=n.screenX-Co.screenX,ec=n.screenY-Co.screenY):ec=ju=0,Co=n),ju)},movementY:function(n){return"movementY"in n?n.movementY:ec}}),kh=jn(Wa),Hv=Q({},Wa,{dataTransfer:0}),Gv=jn(Hv),Vv=Q({},Ro,{relatedTarget:0}),tc=jn(Vv),Wv=Q({},Ss,{animationName:0,elapsedTime:0,pseudoElement:0}),Xv=jn(Wv),qv=Q({},Ss,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Yv=jn(qv),$v=Q({},Ss,{data:0}),Hh=jn($v),Kv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Zv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Jv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Qv(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=Jv[n])?!!i[n]:!1}function nc(){return Qv}var jv=Q({},Ro,{key:function(n){if(n.key){var i=Kv[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=Ga(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Zv[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:nc,charCode:function(n){return n.type==="keypress"?Ga(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Ga(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),e_=jn(jv),t_=Q({},Wa,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Gh=jn(t_),n_=Q({},Ro,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:nc}),i_=jn(n_),r_=Q({},Ss,{propertyName:0,elapsedTime:0,pseudoElement:0}),s_=jn(r_),o_=Q({},Wa,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),a_=jn(o_),l_=[9,13,27,32],ic=f&&"CompositionEvent"in window,bo=null;f&&"documentMode"in document&&(bo=document.documentMode);var u_=f&&"TextEvent"in window&&!bo,Vh=f&&(!ic||bo&&8<bo&&11>=bo),Wh=" ",Xh=!1;function qh(n,i){switch(n){case"keyup":return l_.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Yh(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Ms=!1;function c_(n,i){switch(n){case"compositionend":return Yh(i);case"keypress":return i.which!==32?null:(Xh=!0,Wh);case"textInput":return n=i.data,n===Wh&&Xh?null:n;default:return null}}function f_(n,i){if(Ms)return n==="compositionend"||!ic&&qh(n,i)?(n=Bh(),Ha=Ju=vr=null,Ms=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Vh&&i.locale!=="ko"?null:i.data;default:return null}}var d_={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function $h(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!d_[n.type]:i==="textarea"}function Kh(n,i,a,c){de(c),i=Ka(i,"onChange"),0<i.length&&(a=new Qu("onChange","change",null,a,c),n.push({event:a,listeners:i}))}var Po=null,Lo=null;function h_(n){hp(n,0)}function Xa(n){var i=Rs(n);if(mt(i))return n}function p_(n,i){if(n==="change")return i}var Zh=!1;if(f){var rc;if(f){var sc="oninput"in document;if(!sc){var Jh=document.createElement("div");Jh.setAttribute("oninput","return;"),sc=typeof Jh.oninput=="function"}rc=sc}else rc=!1;Zh=rc&&(!document.documentMode||9<document.documentMode)}function Qh(){Po&&(Po.detachEvent("onpropertychange",jh),Lo=Po=null)}function jh(n){if(n.propertyName==="value"&&Xa(Lo)){var i=[];Kh(i,Lo,n,he(n)),Mt(h_,i)}}function m_(n,i,a){n==="focusin"?(Qh(),Po=i,Lo=a,Po.attachEvent("onpropertychange",jh)):n==="focusout"&&Qh()}function g_(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Xa(Lo)}function v_(n,i){if(n==="click")return Xa(i)}function __(n,i){if(n==="input"||n==="change")return Xa(i)}function x_(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var _i=typeof Object.is=="function"?Object.is:x_;function No(n,i){if(_i(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),c=Object.keys(i);if(a.length!==c.length)return!1;for(c=0;c<a.length;c++){var p=a[c];if(!d.call(i,p)||!_i(n[p],i[p]))return!1}return!0}function ep(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function tp(n,i){var a=ep(n);n=0;for(var c;a;){if(a.nodeType===3){if(c=n+a.textContent.length,n<=i&&c>=i)return{node:a,offset:i-n};n=c}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=ep(a)}}function np(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?np(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function ip(){for(var n=window,i=xt();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=xt(n.document)}return i}function oc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function y_(n){var i=ip(),a=n.focusedElem,c=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&np(a.ownerDocument.documentElement,a)){if(c!==null&&oc(a)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var p=a.textContent.length,g=Math.min(c.start,p);c=c.end===void 0?g:Math.min(c.end,p),!n.extend&&g>c&&(p=c,c=g,g=p),p=tp(a,g);var A=tp(a,c);p&&A&&(n.rangeCount!==1||n.anchorNode!==p.node||n.anchorOffset!==p.offset||n.focusNode!==A.node||n.focusOffset!==A.offset)&&(i=i.createRange(),i.setStart(p.node,p.offset),n.removeAllRanges(),g>c?(n.addRange(i),n.extend(A.node,A.offset)):(i.setEnd(A.node,A.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var S_=f&&"documentMode"in document&&11>=document.documentMode,Es=null,ac=null,Do=null,lc=!1;function rp(n,i,a){var c=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;lc||Es==null||Es!==xt(c)||(c=Es,"selectionStart"in c&&oc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),Do&&No(Do,c)||(Do=c,c=Ka(ac,"onSelect"),0<c.length&&(i=new Qu("onSelect","select",null,i,a),n.push({event:i,listeners:c}),i.target=Es)))}function qa(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var ws={animationend:qa("Animation","AnimationEnd"),animationiteration:qa("Animation","AnimationIteration"),animationstart:qa("Animation","AnimationStart"),transitionend:qa("Transition","TransitionEnd")},uc={},sp={};f&&(sp=document.createElement("div").style,"AnimationEvent"in window||(delete ws.animationend.animation,delete ws.animationiteration.animation,delete ws.animationstart.animation),"TransitionEvent"in window||delete ws.transitionend.transition);function Ya(n){if(uc[n])return uc[n];if(!ws[n])return n;var i=ws[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in sp)return uc[n]=i[a];return n}var op=Ya("animationend"),ap=Ya("animationiteration"),lp=Ya("animationstart"),up=Ya("transitionend"),cp=new Map,fp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function _r(n,i){cp.set(n,i),l(i,[n])}for(var cc=0;cc<fp.length;cc++){var fc=fp[cc],M_=fc.toLowerCase(),E_=fc[0].toUpperCase()+fc.slice(1);_r(M_,"on"+E_)}_r(op,"onAnimationEnd"),_r(ap,"onAnimationIteration"),_r(lp,"onAnimationStart"),_r("dblclick","onDoubleClick"),_r("focusin","onFocus"),_r("focusout","onBlur"),_r(up,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Io="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),w_=new Set("cancel close invalid load scroll toggle".split(" ").concat(Io));function dp(n,i,a){var c=n.type||"unknown-event";n.currentTarget=a,Da(c,i,void 0,n),n.currentTarget=null}function hp(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var c=n[a],p=c.event;c=c.listeners;e:{var g=void 0;if(i)for(var A=c.length-1;0<=A;A--){var F=c[A],V=F.instance,fe=F.currentTarget;if(F=F.listener,V!==g&&p.isPropagationStopped())break e;dp(p,F,fe),g=V}else for(A=0;A<c.length;A++){if(F=c[A],V=F.instance,fe=F.currentTarget,F=F.listener,V!==g&&p.isPropagationStopped())break e;dp(p,F,fe),g=V}}}if(Qn)throw n=vs,Qn=!1,vs=null,n}function qt(n,i){var a=i[xc];a===void 0&&(a=i[xc]=new Set);var c=n+"__bubble";a.has(c)||(pp(i,n,2,!1),a.add(c))}function dc(n,i,a){var c=0;i&&(c|=4),pp(a,n,c,i)}var $a="_reactListening"+Math.random().toString(36).slice(2);function Uo(n){if(!n[$a]){n[$a]=!0,r.forEach(function(a){a!=="selectionchange"&&(w_.has(a)||dc(a,!1,n),dc(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[$a]||(i[$a]=!0,dc("selectionchange",!1,i))}}function pp(n,i,a,c){switch(Oh(i)){case 1:var p=Bv;break;case 4:p=zv;break;default:p=Ku}a=p.bind(null,i,a,n),p=void 0,!ct||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(p=!0),c?p!==void 0?n.addEventListener(i,a,{capture:!0,passive:p}):n.addEventListener(i,a,!0):p!==void 0?n.addEventListener(i,a,{passive:p}):n.addEventListener(i,a,!1)}function hc(n,i,a,c,p){var g=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var A=c.tag;if(A===3||A===4){var F=c.stateNode.containerInfo;if(F===p||F.nodeType===8&&F.parentNode===p)break;if(A===4)for(A=c.return;A!==null;){var V=A.tag;if((V===3||V===4)&&(V=A.stateNode.containerInfo,V===p||V.nodeType===8&&V.parentNode===p))return;A=A.return}for(;F!==null;){if(A=Yr(F),A===null)return;if(V=A.tag,V===5||V===6){c=g=A;continue e}F=F.parentNode}}c=c.return}Mt(function(){var fe=g,Ae=he(a),Ce=[];e:{var Ee=cp.get(n);if(Ee!==void 0){var Ze=Qu,nt=n;switch(n){case"keypress":if(Ga(a)===0)break e;case"keydown":case"keyup":Ze=e_;break;case"focusin":nt="focus",Ze=tc;break;case"focusout":nt="blur",Ze=tc;break;case"beforeblur":case"afterblur":Ze=tc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Ze=kh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Ze=Gv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Ze=i_;break;case op:case ap:case lp:Ze=Xv;break;case up:Ze=s_;break;case"scroll":Ze=kv;break;case"wheel":Ze=a_;break;case"copy":case"cut":case"paste":Ze=Yv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Ze=Gh}var rt=(i&4)!==0,an=!rt&&n==="scroll",oe=rt?Ee!==null?Ee+"Capture":null:Ee;rt=[];for(var K=fe,ue;K!==null;){ue=K;var De=ue.stateNode;if(ue.tag===5&&De!==null&&(ue=De,oe!==null&&(De=Re(K,oe),De!=null&&rt.push(Fo(K,De,ue)))),an)break;K=K.return}0<rt.length&&(Ee=new Ze(Ee,nt,null,a,Ae),Ce.push({event:Ee,listeners:rt}))}}if((i&7)===0){e:{if(Ee=n==="mouseover"||n==="pointerover",Ze=n==="mouseout"||n==="pointerout",Ee&&a!==Be&&(nt=a.relatedTarget||a.fromElement)&&(Yr(nt)||nt[$i]))break e;if((Ze||Ee)&&(Ee=Ae.window===Ae?Ae:(Ee=Ae.ownerDocument)?Ee.defaultView||Ee.parentWindow:window,Ze?(nt=a.relatedTarget||a.toElement,Ze=fe,nt=nt?Yr(nt):null,nt!==null&&(an=Li(nt),nt!==an||nt.tag!==5&&nt.tag!==6)&&(nt=null)):(Ze=null,nt=fe),Ze!==nt)){if(rt=kh,De="onMouseLeave",oe="onMouseEnter",K="mouse",(n==="pointerout"||n==="pointerover")&&(rt=Gh,De="onPointerLeave",oe="onPointerEnter",K="pointer"),an=Ze==null?Ee:Rs(Ze),ue=nt==null?Ee:Rs(nt),Ee=new rt(De,K+"leave",Ze,a,Ae),Ee.target=an,Ee.relatedTarget=ue,De=null,Yr(Ae)===fe&&(rt=new rt(oe,K+"enter",nt,a,Ae),rt.target=ue,rt.relatedTarget=an,De=rt),an=De,Ze&&nt)t:{for(rt=Ze,oe=nt,K=0,ue=rt;ue;ue=Ts(ue))K++;for(ue=0,De=oe;De;De=Ts(De))ue++;for(;0<K-ue;)rt=Ts(rt),K--;for(;0<ue-K;)oe=Ts(oe),ue--;for(;K--;){if(rt===oe||oe!==null&&rt===oe.alternate)break t;rt=Ts(rt),oe=Ts(oe)}rt=null}else rt=null;Ze!==null&&mp(Ce,Ee,Ze,rt,!1),nt!==null&&an!==null&&mp(Ce,an,nt,rt,!0)}}e:{if(Ee=fe?Rs(fe):window,Ze=Ee.nodeName&&Ee.nodeName.toLowerCase(),Ze==="select"||Ze==="input"&&Ee.type==="file")var lt=p_;else if($h(Ee))if(Zh)lt=__;else{lt=g_;var dt=m_}else(Ze=Ee.nodeName)&&Ze.toLowerCase()==="input"&&(Ee.type==="checkbox"||Ee.type==="radio")&&(lt=v_);if(lt&&(lt=lt(n,fe))){Kh(Ce,lt,a,Ae);break e}dt&&dt(n,Ee,fe),n==="focusout"&&(dt=Ee._wrapperState)&&dt.controlled&&Ee.type==="number"&&it(Ee,"number",Ee.value)}switch(dt=fe?Rs(fe):window,n){case"focusin":($h(dt)||dt.contentEditable==="true")&&(Es=dt,ac=fe,Do=null);break;case"focusout":Do=ac=Es=null;break;case"mousedown":lc=!0;break;case"contextmenu":case"mouseup":case"dragend":lc=!1,rp(Ce,a,Ae);break;case"selectionchange":if(S_)break;case"keydown":case"keyup":rp(Ce,a,Ae)}var ht;if(ic)e:{switch(n){case"compositionstart":var _t="onCompositionStart";break e;case"compositionend":_t="onCompositionEnd";break e;case"compositionupdate":_t="onCompositionUpdate";break e}_t=void 0}else Ms?qh(n,a)&&(_t="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(_t="onCompositionStart");_t&&(Vh&&a.locale!=="ko"&&(Ms||_t!=="onCompositionStart"?_t==="onCompositionEnd"&&Ms&&(ht=Bh()):(vr=Ae,Ju="value"in vr?vr.value:vr.textContent,Ms=!0)),dt=Ka(fe,_t),0<dt.length&&(_t=new Hh(_t,n,null,a,Ae),Ce.push({event:_t,listeners:dt}),ht?_t.data=ht:(ht=Yh(a),ht!==null&&(_t.data=ht)))),(ht=u_?c_(n,a):f_(n,a))&&(fe=Ka(fe,"onBeforeInput"),0<fe.length&&(Ae=new Hh("onBeforeInput","beforeinput",null,a,Ae),Ce.push({event:Ae,listeners:fe}),Ae.data=ht))}hp(Ce,i)})}function Fo(n,i,a){return{instance:n,listener:i,currentTarget:a}}function Ka(n,i){for(var a=i+"Capture",c=[];n!==null;){var p=n,g=p.stateNode;p.tag===5&&g!==null&&(p=g,g=Re(n,a),g!=null&&c.unshift(Fo(n,g,p)),g=Re(n,i),g!=null&&c.push(Fo(n,g,p))),n=n.return}return c}function Ts(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function mp(n,i,a,c,p){for(var g=i._reactName,A=[];a!==null&&a!==c;){var F=a,V=F.alternate,fe=F.stateNode;if(V!==null&&V===c)break;F.tag===5&&fe!==null&&(F=fe,p?(V=Re(a,g),V!=null&&A.unshift(Fo(a,V,F))):p||(V=Re(a,g),V!=null&&A.push(Fo(a,V,F)))),a=a.return}A.length!==0&&n.push({event:i,listeners:A})}var T_=/\r\n?/g,A_=/\u0000|\uFFFD/g;function gp(n){return(typeof n=="string"?n:""+n).replace(T_,`
`).replace(A_,"")}function Za(n,i,a){if(i=gp(i),gp(n)!==i&&a)throw Error(t(425))}function Ja(){}var pc=null,mc=null;function gc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var vc=typeof setTimeout=="function"?setTimeout:void 0,R_=typeof clearTimeout=="function"?clearTimeout:void 0,vp=typeof Promise=="function"?Promise:void 0,C_=typeof queueMicrotask=="function"?queueMicrotask:typeof vp<"u"?function(n){return vp.resolve(null).then(n).catch(b_)}:vc;function b_(n){setTimeout(function(){throw n})}function _c(n,i){var a=i,c=0;do{var p=a.nextSibling;if(n.removeChild(a),p&&p.nodeType===8)if(a=p.data,a==="/$"){if(c===0){n.removeChild(p),Ao(i);return}c--}else a!=="$"&&a!=="$?"&&a!=="$!"||c++;a=p}while(a);Ao(i)}function xr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function _p(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var As=Math.random().toString(36).slice(2),Ui="__reactFiber$"+As,Oo="__reactProps$"+As,$i="__reactContainer$"+As,xc="__reactEvents$"+As,P_="__reactListeners$"+As,L_="__reactHandles$"+As;function Yr(n){var i=n[Ui];if(i)return i;for(var a=n.parentNode;a;){if(i=a[$i]||a[Ui]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=_p(n);n!==null;){if(a=n[Ui])return a;n=_p(n)}return i}n=a,a=n.parentNode}return null}function Bo(n){return n=n[Ui]||n[$i],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Rs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Qa(n){return n[Oo]||null}var yc=[],Cs=-1;function yr(n){return{current:n}}function Yt(n){0>Cs||(n.current=yc[Cs],yc[Cs]=null,Cs--)}function Xt(n,i){Cs++,yc[Cs]=n.current,n.current=i}var Sr={},Dn=yr(Sr),Wn=yr(!1),$r=Sr;function bs(n,i){var a=n.type.contextTypes;if(!a)return Sr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var p={},g;for(g in a)p[g]=i[g];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=p),p}function Xn(n){return n=n.childContextTypes,n!=null}function ja(){Yt(Wn),Yt(Dn)}function xp(n,i,a){if(Dn.current!==Sr)throw Error(t(168));Xt(Dn,i),Xt(Wn,a)}function yp(n,i,a){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return a;c=c.getChildContext();for(var p in c)if(!(p in i))throw Error(t(108,ze(n)||"Unknown",p));return Q({},a,c)}function el(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Sr,$r=Dn.current,Xt(Dn,n),Xt(Wn,Wn.current),!0}function Sp(n,i,a){var c=n.stateNode;if(!c)throw Error(t(169));a?(n=yp(n,i,$r),c.__reactInternalMemoizedMergedChildContext=n,Yt(Wn),Yt(Dn),Xt(Dn,n)):Yt(Wn),Xt(Wn,a)}var Ki=null,tl=!1,Sc=!1;function Mp(n){Ki===null?Ki=[n]:Ki.push(n)}function N_(n){tl=!0,Mp(n)}function Mr(){if(!Sc&&Ki!==null){Sc=!0;var n=0,i=at;try{var a=Ki;for(at=1;n<a.length;n++){var c=a[n];do c=c(!0);while(c!==null)}Ki=null,tl=!1}catch(p){throw Ki!==null&&(Ki=Ki.slice(n+1)),yo(Mo,Mr),p}finally{at=i,Sc=!1}}return null}var Ps=[],Ls=0,nl=null,il=0,ai=[],li=0,Kr=null,Zi=1,Ji="";function Zr(n,i){Ps[Ls++]=il,Ps[Ls++]=nl,nl=n,il=i}function Ep(n,i,a){ai[li++]=Zi,ai[li++]=Ji,ai[li++]=Kr,Kr=n;var c=Zi;n=Ji;var p=32-ie(c)-1;c&=~(1<<p),a+=1;var g=32-ie(i)+p;if(30<g){var A=p-p%5;g=(c&(1<<A)-1).toString(32),c>>=A,p-=A,Zi=1<<32-ie(i)+p|a<<p|c,Ji=g+n}else Zi=1<<g|a<<p|c,Ji=n}function Mc(n){n.return!==null&&(Zr(n,1),Ep(n,1,0))}function Ec(n){for(;n===nl;)nl=Ps[--Ls],Ps[Ls]=null,il=Ps[--Ls],Ps[Ls]=null;for(;n===Kr;)Kr=ai[--li],ai[li]=null,Ji=ai[--li],ai[li]=null,Zi=ai[--li],ai[li]=null}var ei=null,ti=null,Zt=!1,xi=null;function wp(n,i){var a=di(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function Tp(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,ei=n,ti=xr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,ei=n,ti=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=Kr!==null?{id:Zi,overflow:Ji}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=di(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,ei=n,ti=null,!0):!1;default:return!1}}function wc(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Tc(n){if(Zt){var i=ti;if(i){var a=i;if(!Tp(n,i)){if(wc(n))throw Error(t(418));i=xr(a.nextSibling);var c=ei;i&&Tp(n,i)?wp(c,a):(n.flags=n.flags&-4097|2,Zt=!1,ei=n)}}else{if(wc(n))throw Error(t(418));n.flags=n.flags&-4097|2,Zt=!1,ei=n}}}function Ap(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;ei=n}function rl(n){if(n!==ei)return!1;if(!Zt)return Ap(n),Zt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!gc(n.type,n.memoizedProps)),i&&(i=ti)){if(wc(n))throw Rp(),Error(t(418));for(;i;)wp(n,i),i=xr(i.nextSibling)}if(Ap(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){ti=xr(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}ti=null}}else ti=ei?xr(n.stateNode.nextSibling):null;return!0}function Rp(){for(var n=ti;n;)n=xr(n.nextSibling)}function Ns(){ti=ei=null,Zt=!1}function Ac(n){xi===null?xi=[n]:xi.push(n)}var D_=C.ReactCurrentBatchConfig;function zo(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var c=a.stateNode}if(!c)throw Error(t(147,n));var p=c,g=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===g?i.ref:(i=function(A){var F=p.refs;A===null?delete F[g]:F[g]=A},i._stringRef=g,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function sl(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function Cp(n){var i=n._init;return i(n._payload)}function bp(n){function i(oe,K){if(n){var ue=oe.deletions;ue===null?(oe.deletions=[K],oe.flags|=16):ue.push(K)}}function a(oe,K){if(!n)return null;for(;K!==null;)i(oe,K),K=K.sibling;return null}function c(oe,K){for(oe=new Map;K!==null;)K.key!==null?oe.set(K.key,K):oe.set(K.index,K),K=K.sibling;return oe}function p(oe,K){return oe=Pr(oe,K),oe.index=0,oe.sibling=null,oe}function g(oe,K,ue){return oe.index=ue,n?(ue=oe.alternate,ue!==null?(ue=ue.index,ue<K?(oe.flags|=2,K):ue):(oe.flags|=2,K)):(oe.flags|=1048576,K)}function A(oe){return n&&oe.alternate===null&&(oe.flags|=2),oe}function F(oe,K,ue,De){return K===null||K.tag!==6?(K=_f(ue,oe.mode,De),K.return=oe,K):(K=p(K,ue),K.return=oe,K)}function V(oe,K,ue,De){var lt=ue.type;return lt===E?Ae(oe,K,ue.props.children,De,ue.key):K!==null&&(K.elementType===lt||typeof lt=="object"&&lt!==null&&lt.$$typeof===ce&&Cp(lt)===K.type)?(De=p(K,ue.props),De.ref=zo(oe,K,ue),De.return=oe,De):(De=bl(ue.type,ue.key,ue.props,null,oe.mode,De),De.ref=zo(oe,K,ue),De.return=oe,De)}function fe(oe,K,ue,De){return K===null||K.tag!==4||K.stateNode.containerInfo!==ue.containerInfo||K.stateNode.implementation!==ue.implementation?(K=xf(ue,oe.mode,De),K.return=oe,K):(K=p(K,ue.children||[]),K.return=oe,K)}function Ae(oe,K,ue,De,lt){return K===null||K.tag!==7?(K=rs(ue,oe.mode,De,lt),K.return=oe,K):(K=p(K,ue),K.return=oe,K)}function Ce(oe,K,ue){if(typeof K=="string"&&K!==""||typeof K=="number")return K=_f(""+K,oe.mode,ue),K.return=oe,K;if(typeof K=="object"&&K!==null){switch(K.$$typeof){case U:return ue=bl(K.type,K.key,K.props,null,oe.mode,ue),ue.ref=zo(oe,null,K),ue.return=oe,ue;case I:return K=xf(K,oe.mode,ue),K.return=oe,K;case ce:var De=K._init;return Ce(oe,De(K._payload),ue)}if(Ye(K)||Y(K))return K=rs(K,oe.mode,ue,null),K.return=oe,K;sl(oe,K)}return null}function Ee(oe,K,ue,De){var lt=K!==null?K.key:null;if(typeof ue=="string"&&ue!==""||typeof ue=="number")return lt!==null?null:F(oe,K,""+ue,De);if(typeof ue=="object"&&ue!==null){switch(ue.$$typeof){case U:return ue.key===lt?V(oe,K,ue,De):null;case I:return ue.key===lt?fe(oe,K,ue,De):null;case ce:return lt=ue._init,Ee(oe,K,lt(ue._payload),De)}if(Ye(ue)||Y(ue))return lt!==null?null:Ae(oe,K,ue,De,null);sl(oe,ue)}return null}function Ze(oe,K,ue,De,lt){if(typeof De=="string"&&De!==""||typeof De=="number")return oe=oe.get(ue)||null,F(K,oe,""+De,lt);if(typeof De=="object"&&De!==null){switch(De.$$typeof){case U:return oe=oe.get(De.key===null?ue:De.key)||null,V(K,oe,De,lt);case I:return oe=oe.get(De.key===null?ue:De.key)||null,fe(K,oe,De,lt);case ce:var dt=De._init;return Ze(oe,K,ue,dt(De._payload),lt)}if(Ye(De)||Y(De))return oe=oe.get(ue)||null,Ae(K,oe,De,lt,null);sl(K,De)}return null}function nt(oe,K,ue,De){for(var lt=null,dt=null,ht=K,_t=K=0,An=null;ht!==null&&_t<ue.length;_t++){ht.index>_t?(An=ht,ht=null):An=ht.sibling;var Ot=Ee(oe,ht,ue[_t],De);if(Ot===null){ht===null&&(ht=An);break}n&&ht&&Ot.alternate===null&&i(oe,ht),K=g(Ot,K,_t),dt===null?lt=Ot:dt.sibling=Ot,dt=Ot,ht=An}if(_t===ue.length)return a(oe,ht),Zt&&Zr(oe,_t),lt;if(ht===null){for(;_t<ue.length;_t++)ht=Ce(oe,ue[_t],De),ht!==null&&(K=g(ht,K,_t),dt===null?lt=ht:dt.sibling=ht,dt=ht);return Zt&&Zr(oe,_t),lt}for(ht=c(oe,ht);_t<ue.length;_t++)An=Ze(ht,oe,_t,ue[_t],De),An!==null&&(n&&An.alternate!==null&&ht.delete(An.key===null?_t:An.key),K=g(An,K,_t),dt===null?lt=An:dt.sibling=An,dt=An);return n&&ht.forEach(function(Lr){return i(oe,Lr)}),Zt&&Zr(oe,_t),lt}function rt(oe,K,ue,De){var lt=Y(ue);if(typeof lt!="function")throw Error(t(150));if(ue=lt.call(ue),ue==null)throw Error(t(151));for(var dt=lt=null,ht=K,_t=K=0,An=null,Ot=ue.next();ht!==null&&!Ot.done;_t++,Ot=ue.next()){ht.index>_t?(An=ht,ht=null):An=ht.sibling;var Lr=Ee(oe,ht,Ot.value,De);if(Lr===null){ht===null&&(ht=An);break}n&&ht&&Lr.alternate===null&&i(oe,ht),K=g(Lr,K,_t),dt===null?lt=Lr:dt.sibling=Lr,dt=Lr,ht=An}if(Ot.done)return a(oe,ht),Zt&&Zr(oe,_t),lt;if(ht===null){for(;!Ot.done;_t++,Ot=ue.next())Ot=Ce(oe,Ot.value,De),Ot!==null&&(K=g(Ot,K,_t),dt===null?lt=Ot:dt.sibling=Ot,dt=Ot);return Zt&&Zr(oe,_t),lt}for(ht=c(oe,ht);!Ot.done;_t++,Ot=ue.next())Ot=Ze(ht,oe,_t,Ot.value,De),Ot!==null&&(n&&Ot.alternate!==null&&ht.delete(Ot.key===null?_t:Ot.key),K=g(Ot,K,_t),dt===null?lt=Ot:dt.sibling=Ot,dt=Ot);return n&&ht.forEach(function(dx){return i(oe,dx)}),Zt&&Zr(oe,_t),lt}function an(oe,K,ue,De){if(typeof ue=="object"&&ue!==null&&ue.type===E&&ue.key===null&&(ue=ue.props.children),typeof ue=="object"&&ue!==null){switch(ue.$$typeof){case U:e:{for(var lt=ue.key,dt=K;dt!==null;){if(dt.key===lt){if(lt=ue.type,lt===E){if(dt.tag===7){a(oe,dt.sibling),K=p(dt,ue.props.children),K.return=oe,oe=K;break e}}else if(dt.elementType===lt||typeof lt=="object"&&lt!==null&&lt.$$typeof===ce&&Cp(lt)===dt.type){a(oe,dt.sibling),K=p(dt,ue.props),K.ref=zo(oe,dt,ue),K.return=oe,oe=K;break e}a(oe,dt);break}else i(oe,dt);dt=dt.sibling}ue.type===E?(K=rs(ue.props.children,oe.mode,De,ue.key),K.return=oe,oe=K):(De=bl(ue.type,ue.key,ue.props,null,oe.mode,De),De.ref=zo(oe,K,ue),De.return=oe,oe=De)}return A(oe);case I:e:{for(dt=ue.key;K!==null;){if(K.key===dt)if(K.tag===4&&K.stateNode.containerInfo===ue.containerInfo&&K.stateNode.implementation===ue.implementation){a(oe,K.sibling),K=p(K,ue.children||[]),K.return=oe,oe=K;break e}else{a(oe,K);break}else i(oe,K);K=K.sibling}K=xf(ue,oe.mode,De),K.return=oe,oe=K}return A(oe);case ce:return dt=ue._init,an(oe,K,dt(ue._payload),De)}if(Ye(ue))return nt(oe,K,ue,De);if(Y(ue))return rt(oe,K,ue,De);sl(oe,ue)}return typeof ue=="string"&&ue!==""||typeof ue=="number"?(ue=""+ue,K!==null&&K.tag===6?(a(oe,K.sibling),K=p(K,ue),K.return=oe,oe=K):(a(oe,K),K=_f(ue,oe.mode,De),K.return=oe,oe=K),A(oe)):a(oe,K)}return an}var Ds=bp(!0),Pp=bp(!1),ol=yr(null),al=null,Is=null,Rc=null;function Cc(){Rc=Is=al=null}function bc(n){var i=ol.current;Yt(ol),n._currentValue=i}function Pc(n,i,a){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===a)break;n=n.return}}function Us(n,i){al=n,Rc=Is=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(qn=!0),n.firstContext=null)}function ui(n){var i=n._currentValue;if(Rc!==n)if(n={context:n,memoizedValue:i,next:null},Is===null){if(al===null)throw Error(t(308));Is=n,al.dependencies={lanes:0,firstContext:n}}else Is=Is.next=n;return i}var Jr=null;function Lc(n){Jr===null?Jr=[n]:Jr.push(n)}function Lp(n,i,a,c){var p=i.interleaved;return p===null?(a.next=a,Lc(i)):(a.next=p.next,p.next=a),i.interleaved=a,Qi(n,c)}function Qi(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var Er=!1;function Nc(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Np(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function ji(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function wr(n,i,a){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(It&2)!==0){var p=c.pending;return p===null?i.next=i:(i.next=p.next,p.next=i),c.pending=i,Qi(n,a)}return p=c.interleaved,p===null?(i.next=i,Lc(c)):(i.next=p.next,p.next=i),c.interleaved=i,Qi(n,a)}function ll(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,gn(n,a)}}function Dp(n,i){var a=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,a===c)){var p=null,g=null;if(a=a.firstBaseUpdate,a!==null){do{var A={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};g===null?p=g=A:g=g.next=A,a=a.next}while(a!==null);g===null?p=g=i:g=g.next=i}else p=g=i;a={baseState:c.baseState,firstBaseUpdate:p,lastBaseUpdate:g,shared:c.shared,effects:c.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function ul(n,i,a,c){var p=n.updateQueue;Er=!1;var g=p.firstBaseUpdate,A=p.lastBaseUpdate,F=p.shared.pending;if(F!==null){p.shared.pending=null;var V=F,fe=V.next;V.next=null,A===null?g=fe:A.next=fe,A=V;var Ae=n.alternate;Ae!==null&&(Ae=Ae.updateQueue,F=Ae.lastBaseUpdate,F!==A&&(F===null?Ae.firstBaseUpdate=fe:F.next=fe,Ae.lastBaseUpdate=V))}if(g!==null){var Ce=p.baseState;A=0,Ae=fe=V=null,F=g;do{var Ee=F.lane,Ze=F.eventTime;if((c&Ee)===Ee){Ae!==null&&(Ae=Ae.next={eventTime:Ze,lane:0,tag:F.tag,payload:F.payload,callback:F.callback,next:null});e:{var nt=n,rt=F;switch(Ee=i,Ze=a,rt.tag){case 1:if(nt=rt.payload,typeof nt=="function"){Ce=nt.call(Ze,Ce,Ee);break e}Ce=nt;break e;case 3:nt.flags=nt.flags&-65537|128;case 0:if(nt=rt.payload,Ee=typeof nt=="function"?nt.call(Ze,Ce,Ee):nt,Ee==null)break e;Ce=Q({},Ce,Ee);break e;case 2:Er=!0}}F.callback!==null&&F.lane!==0&&(n.flags|=64,Ee=p.effects,Ee===null?p.effects=[F]:Ee.push(F))}else Ze={eventTime:Ze,lane:Ee,tag:F.tag,payload:F.payload,callback:F.callback,next:null},Ae===null?(fe=Ae=Ze,V=Ce):Ae=Ae.next=Ze,A|=Ee;if(F=F.next,F===null){if(F=p.shared.pending,F===null)break;Ee=F,F=Ee.next,Ee.next=null,p.lastBaseUpdate=Ee,p.shared.pending=null}}while(!0);if(Ae===null&&(V=Ce),p.baseState=V,p.firstBaseUpdate=fe,p.lastBaseUpdate=Ae,i=p.shared.interleaved,i!==null){p=i;do A|=p.lane,p=p.next;while(p!==i)}else g===null&&(p.shared.lanes=0);es|=A,n.lanes=A,n.memoizedState=Ce}}function Ip(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],p=c.callback;if(p!==null){if(c.callback=null,c=a,typeof p!="function")throw Error(t(191,p));p.call(c)}}}var ko={},Fi=yr(ko),Ho=yr(ko),Go=yr(ko);function Qr(n){if(n===ko)throw Error(t(174));return n}function Dc(n,i){switch(Xt(Go,i),Xt(Ho,n),Xt(Fi,ko),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:At(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=At(i,n)}Yt(Fi),Xt(Fi,i)}function Fs(){Yt(Fi),Yt(Ho),Yt(Go)}function Up(n){Qr(Go.current);var i=Qr(Fi.current),a=At(i,n.type);i!==a&&(Xt(Ho,n),Xt(Fi,a))}function Ic(n){Ho.current===n&&(Yt(Fi),Yt(Ho))}var Qt=yr(0);function cl(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Uc=[];function Fc(){for(var n=0;n<Uc.length;n++)Uc[n]._workInProgressVersionPrimary=null;Uc.length=0}var fl=C.ReactCurrentDispatcher,Oc=C.ReactCurrentBatchConfig,jr=0,jt=null,_n=null,wn=null,dl=!1,Vo=!1,Wo=0,I_=0;function In(){throw Error(t(321))}function Bc(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!_i(n[a],i[a]))return!1;return!0}function zc(n,i,a,c,p,g){if(jr=g,jt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,fl.current=n===null||n.memoizedState===null?B_:z_,n=a(c,p),Vo){g=0;do{if(Vo=!1,Wo=0,25<=g)throw Error(t(301));g+=1,wn=_n=null,i.updateQueue=null,fl.current=k_,n=a(c,p)}while(Vo)}if(fl.current=ml,i=_n!==null&&_n.next!==null,jr=0,wn=_n=jt=null,dl=!1,i)throw Error(t(300));return n}function kc(){var n=Wo!==0;return Wo=0,n}function Oi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return wn===null?jt.memoizedState=wn=n:wn=wn.next=n,wn}function ci(){if(_n===null){var n=jt.alternate;n=n!==null?n.memoizedState:null}else n=_n.next;var i=wn===null?jt.memoizedState:wn.next;if(i!==null)wn=i,_n=n;else{if(n===null)throw Error(t(310));_n=n,n={memoizedState:_n.memoizedState,baseState:_n.baseState,baseQueue:_n.baseQueue,queue:_n.queue,next:null},wn===null?jt.memoizedState=wn=n:wn=wn.next=n}return wn}function Xo(n,i){return typeof i=="function"?i(n):i}function Hc(n){var i=ci(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=_n,p=c.baseQueue,g=a.pending;if(g!==null){if(p!==null){var A=p.next;p.next=g.next,g.next=A}c.baseQueue=p=g,a.pending=null}if(p!==null){g=p.next,c=c.baseState;var F=A=null,V=null,fe=g;do{var Ae=fe.lane;if((jr&Ae)===Ae)V!==null&&(V=V.next={lane:0,action:fe.action,hasEagerState:fe.hasEagerState,eagerState:fe.eagerState,next:null}),c=fe.hasEagerState?fe.eagerState:n(c,fe.action);else{var Ce={lane:Ae,action:fe.action,hasEagerState:fe.hasEagerState,eagerState:fe.eagerState,next:null};V===null?(F=V=Ce,A=c):V=V.next=Ce,jt.lanes|=Ae,es|=Ae}fe=fe.next}while(fe!==null&&fe!==g);V===null?A=c:V.next=F,_i(c,i.memoizedState)||(qn=!0),i.memoizedState=c,i.baseState=A,i.baseQueue=V,a.lastRenderedState=c}if(n=a.interleaved,n!==null){p=n;do g=p.lane,jt.lanes|=g,es|=g,p=p.next;while(p!==n)}else p===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function Gc(n){var i=ci(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=a.dispatch,p=a.pending,g=i.memoizedState;if(p!==null){a.pending=null;var A=p=p.next;do g=n(g,A.action),A=A.next;while(A!==p);_i(g,i.memoizedState)||(qn=!0),i.memoizedState=g,i.baseQueue===null&&(i.baseState=g),a.lastRenderedState=g}return[g,c]}function Fp(){}function Op(n,i){var a=jt,c=ci(),p=i(),g=!_i(c.memoizedState,p);if(g&&(c.memoizedState=p,qn=!0),c=c.queue,Vc(kp.bind(null,a,c,n),[n]),c.getSnapshot!==i||g||wn!==null&&wn.memoizedState.tag&1){if(a.flags|=2048,qo(9,zp.bind(null,a,c,p,i),void 0,null),Tn===null)throw Error(t(349));(jr&30)!==0||Bp(a,i,p)}return p}function Bp(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=jt.updateQueue,i===null?(i={lastEffect:null,stores:null},jt.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function zp(n,i,a,c){i.value=a,i.getSnapshot=c,Hp(i)&&Gp(n)}function kp(n,i,a){return a(function(){Hp(i)&&Gp(n)})}function Hp(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!_i(n,a)}catch{return!0}}function Gp(n){var i=Qi(n,1);i!==null&&Ei(i,n,1,-1)}function Vp(n){var i=Oi();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Xo,lastRenderedState:n},i.queue=n,n=n.dispatch=O_.bind(null,jt,n),[i.memoizedState,n]}function qo(n,i,a,c){return n={tag:n,create:i,destroy:a,deps:c,next:null},i=jt.updateQueue,i===null?(i={lastEffect:null,stores:null},jt.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(c=a.next,a.next=n,n.next=c,i.lastEffect=n)),n}function Wp(){return ci().memoizedState}function hl(n,i,a,c){var p=Oi();jt.flags|=n,p.memoizedState=qo(1|i,a,void 0,c===void 0?null:c)}function pl(n,i,a,c){var p=ci();c=c===void 0?null:c;var g=void 0;if(_n!==null){var A=_n.memoizedState;if(g=A.destroy,c!==null&&Bc(c,A.deps)){p.memoizedState=qo(i,a,g,c);return}}jt.flags|=n,p.memoizedState=qo(1|i,a,g,c)}function Xp(n,i){return hl(8390656,8,n,i)}function Vc(n,i){return pl(2048,8,n,i)}function qp(n,i){return pl(4,2,n,i)}function Yp(n,i){return pl(4,4,n,i)}function $p(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function Kp(n,i,a){return a=a!=null?a.concat([n]):null,pl(4,4,$p.bind(null,i,n),a)}function Wc(){}function Zp(n,i){var a=ci();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&Bc(i,c[1])?c[0]:(a.memoizedState=[n,i],n)}function Jp(n,i){var a=ci();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&Bc(i,c[1])?c[0]:(n=n(),a.memoizedState=[n,i],n)}function Qp(n,i,a){return(jr&21)===0?(n.baseState&&(n.baseState=!1,qn=!0),n.memoizedState=a):(_i(a,i)||(a=Gt(),jt.lanes|=a,es|=a,n.baseState=!0),i)}function U_(n,i){var a=at;at=a!==0&&4>a?a:4,n(!0);var c=Oc.transition;Oc.transition={};try{n(!1),i()}finally{at=a,Oc.transition=c}}function jp(){return ci().memoizedState}function F_(n,i,a){var c=Cr(n);if(a={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null},em(n))tm(i,a);else if(a=Lp(n,i,a,c),a!==null){var p=Hn();Ei(a,n,c,p),nm(a,i,c)}}function O_(n,i,a){var c=Cr(n),p={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null};if(em(n))tm(i,p);else{var g=n.alternate;if(n.lanes===0&&(g===null||g.lanes===0)&&(g=i.lastRenderedReducer,g!==null))try{var A=i.lastRenderedState,F=g(A,a);if(p.hasEagerState=!0,p.eagerState=F,_i(F,A)){var V=i.interleaved;V===null?(p.next=p,Lc(i)):(p.next=V.next,V.next=p),i.interleaved=p;return}}catch{}a=Lp(n,i,p,c),a!==null&&(p=Hn(),Ei(a,n,c,p),nm(a,i,c))}}function em(n){var i=n.alternate;return n===jt||i!==null&&i===jt}function tm(n,i){Vo=dl=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function nm(n,i,a){if((a&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,gn(n,a)}}var ml={readContext:ui,useCallback:In,useContext:In,useEffect:In,useImperativeHandle:In,useInsertionEffect:In,useLayoutEffect:In,useMemo:In,useReducer:In,useRef:In,useState:In,useDebugValue:In,useDeferredValue:In,useTransition:In,useMutableSource:In,useSyncExternalStore:In,useId:In,unstable_isNewReconciler:!1},B_={readContext:ui,useCallback:function(n,i){return Oi().memoizedState=[n,i===void 0?null:i],n},useContext:ui,useEffect:Xp,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,hl(4194308,4,$p.bind(null,i,n),a)},useLayoutEffect:function(n,i){return hl(4194308,4,n,i)},useInsertionEffect:function(n,i){return hl(4,2,n,i)},useMemo:function(n,i){var a=Oi();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var c=Oi();return i=a!==void 0?a(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=F_.bind(null,jt,n),[c.memoizedState,n]},useRef:function(n){var i=Oi();return n={current:n},i.memoizedState=n},useState:Vp,useDebugValue:Wc,useDeferredValue:function(n){return Oi().memoizedState=n},useTransition:function(){var n=Vp(!1),i=n[0];return n=U_.bind(null,n[1]),Oi().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var c=jt,p=Oi();if(Zt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),Tn===null)throw Error(t(349));(jr&30)!==0||Bp(c,i,a)}p.memoizedState=a;var g={value:a,getSnapshot:i};return p.queue=g,Xp(kp.bind(null,c,g,n),[n]),c.flags|=2048,qo(9,zp.bind(null,c,g,a,i),void 0,null),a},useId:function(){var n=Oi(),i=Tn.identifierPrefix;if(Zt){var a=Ji,c=Zi;a=(c&~(1<<32-ie(c)-1)).toString(32)+a,i=":"+i+"R"+a,a=Wo++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=I_++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},z_={readContext:ui,useCallback:Zp,useContext:ui,useEffect:Vc,useImperativeHandle:Kp,useInsertionEffect:qp,useLayoutEffect:Yp,useMemo:Jp,useReducer:Hc,useRef:Wp,useState:function(){return Hc(Xo)},useDebugValue:Wc,useDeferredValue:function(n){var i=ci();return Qp(i,_n.memoizedState,n)},useTransition:function(){var n=Hc(Xo)[0],i=ci().memoizedState;return[n,i]},useMutableSource:Fp,useSyncExternalStore:Op,useId:jp,unstable_isNewReconciler:!1},k_={readContext:ui,useCallback:Zp,useContext:ui,useEffect:Vc,useImperativeHandle:Kp,useInsertionEffect:qp,useLayoutEffect:Yp,useMemo:Jp,useReducer:Gc,useRef:Wp,useState:function(){return Gc(Xo)},useDebugValue:Wc,useDeferredValue:function(n){var i=ci();return _n===null?i.memoizedState=n:Qp(i,_n.memoizedState,n)},useTransition:function(){var n=Gc(Xo)[0],i=ci().memoizedState;return[n,i]},useMutableSource:Fp,useSyncExternalStore:Op,useId:jp,unstable_isNewReconciler:!1};function yi(n,i){if(n&&n.defaultProps){i=Q({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function Xc(n,i,a,c){i=n.memoizedState,a=a(c,i),a=a==null?i:Q({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var gl={isMounted:function(n){return(n=n._reactInternals)?Li(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var c=Hn(),p=Cr(n),g=ji(c,p);g.payload=i,a!=null&&(g.callback=a),i=wr(n,g,p),i!==null&&(Ei(i,n,p,c),ll(i,n,p))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var c=Hn(),p=Cr(n),g=ji(c,p);g.tag=1,g.payload=i,a!=null&&(g.callback=a),i=wr(n,g,p),i!==null&&(Ei(i,n,p,c),ll(i,n,p))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=Hn(),c=Cr(n),p=ji(a,c);p.tag=2,i!=null&&(p.callback=i),i=wr(n,p,c),i!==null&&(Ei(i,n,c,a),ll(i,n,c))}};function im(n,i,a,c,p,g,A){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,g,A):i.prototype&&i.prototype.isPureReactComponent?!No(a,c)||!No(p,g):!0}function rm(n,i,a){var c=!1,p=Sr,g=i.contextType;return typeof g=="object"&&g!==null?g=ui(g):(p=Xn(i)?$r:Dn.current,c=i.contextTypes,g=(c=c!=null)?bs(n,p):Sr),i=new i(a,g),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=gl,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=p,n.__reactInternalMemoizedMaskedChildContext=g),i}function sm(n,i,a,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,c),i.state!==n&&gl.enqueueReplaceState(i,i.state,null)}function qc(n,i,a,c){var p=n.stateNode;p.props=a,p.state=n.memoizedState,p.refs={},Nc(n);var g=i.contextType;typeof g=="object"&&g!==null?p.context=ui(g):(g=Xn(i)?$r:Dn.current,p.context=bs(n,g)),p.state=n.memoizedState,g=i.getDerivedStateFromProps,typeof g=="function"&&(Xc(n,i,g,a),p.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof p.getSnapshotBeforeUpdate=="function"||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(i=p.state,typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount(),i!==p.state&&gl.enqueueReplaceState(p,p.state,null),ul(n,a,p,c),p.state=n.memoizedState),typeof p.componentDidMount=="function"&&(n.flags|=4194308)}function Os(n,i){try{var a="",c=i;do a+=ne(c),c=c.return;while(c);var p=a}catch(g){p=`
Error generating stack: `+g.message+`
`+g.stack}return{value:n,source:i,stack:p,digest:null}}function Yc(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function $c(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var H_=typeof WeakMap=="function"?WeakMap:Map;function om(n,i,a){a=ji(-1,a),a.tag=3,a.payload={element:null};var c=i.value;return a.callback=function(){El||(El=!0,cf=c),$c(n,i)},a}function am(n,i,a){a=ji(-1,a),a.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var p=i.value;a.payload=function(){return c(p)},a.callback=function(){$c(n,i)}}var g=n.stateNode;return g!==null&&typeof g.componentDidCatch=="function"&&(a.callback=function(){$c(n,i),typeof c!="function"&&(Ar===null?Ar=new Set([this]):Ar.add(this));var A=i.stack;this.componentDidCatch(i.value,{componentStack:A!==null?A:""})}),a}function lm(n,i,a){var c=n.pingCache;if(c===null){c=n.pingCache=new H_;var p=new Set;c.set(i,p)}else p=c.get(i),p===void 0&&(p=new Set,c.set(i,p));p.has(a)||(p.add(a),n=tx.bind(null,n,i,a),i.then(n,n))}function um(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function cm(n,i,a,c,p){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=ji(-1,1),i.tag=2,wr(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=p,n)}var G_=C.ReactCurrentOwner,qn=!1;function kn(n,i,a,c){i.child=n===null?Pp(i,null,a,c):Ds(i,n.child,a,c)}function fm(n,i,a,c,p){a=a.render;var g=i.ref;return Us(i,p),c=zc(n,i,a,c,g,p),a=kc(),n!==null&&!qn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~p,er(n,i,p)):(Zt&&a&&Mc(i),i.flags|=1,kn(n,i,c,p),i.child)}function dm(n,i,a,c,p){if(n===null){var g=a.type;return typeof g=="function"&&!vf(g)&&g.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=g,hm(n,i,g,c,p)):(n=bl(a.type,null,c,i,i.mode,p),n.ref=i.ref,n.return=i,i.child=n)}if(g=n.child,(n.lanes&p)===0){var A=g.memoizedProps;if(a=a.compare,a=a!==null?a:No,a(A,c)&&n.ref===i.ref)return er(n,i,p)}return i.flags|=1,n=Pr(g,c),n.ref=i.ref,n.return=i,i.child=n}function hm(n,i,a,c,p){if(n!==null){var g=n.memoizedProps;if(No(g,c)&&n.ref===i.ref)if(qn=!1,i.pendingProps=c=g,(n.lanes&p)!==0)(n.flags&131072)!==0&&(qn=!0);else return i.lanes=n.lanes,er(n,i,p)}return Kc(n,i,a,c,p)}function pm(n,i,a){var c=i.pendingProps,p=c.children,g=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Xt(zs,ni),ni|=a;else{if((a&1073741824)===0)return n=g!==null?g.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Xt(zs,ni),ni|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=g!==null?g.baseLanes:a,Xt(zs,ni),ni|=c}else g!==null?(c=g.baseLanes|a,i.memoizedState=null):c=a,Xt(zs,ni),ni|=c;return kn(n,i,p,a),i.child}function mm(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function Kc(n,i,a,c,p){var g=Xn(a)?$r:Dn.current;return g=bs(i,g),Us(i,p),a=zc(n,i,a,c,g,p),c=kc(),n!==null&&!qn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~p,er(n,i,p)):(Zt&&c&&Mc(i),i.flags|=1,kn(n,i,a,p),i.child)}function gm(n,i,a,c,p){if(Xn(a)){var g=!0;el(i)}else g=!1;if(Us(i,p),i.stateNode===null)_l(n,i),rm(i,a,c),qc(i,a,c,p),c=!0;else if(n===null){var A=i.stateNode,F=i.memoizedProps;A.props=F;var V=A.context,fe=a.contextType;typeof fe=="object"&&fe!==null?fe=ui(fe):(fe=Xn(a)?$r:Dn.current,fe=bs(i,fe));var Ae=a.getDerivedStateFromProps,Ce=typeof Ae=="function"||typeof A.getSnapshotBeforeUpdate=="function";Ce||typeof A.UNSAFE_componentWillReceiveProps!="function"&&typeof A.componentWillReceiveProps!="function"||(F!==c||V!==fe)&&sm(i,A,c,fe),Er=!1;var Ee=i.memoizedState;A.state=Ee,ul(i,c,A,p),V=i.memoizedState,F!==c||Ee!==V||Wn.current||Er?(typeof Ae=="function"&&(Xc(i,a,Ae,c),V=i.memoizedState),(F=Er||im(i,a,F,c,Ee,V,fe))?(Ce||typeof A.UNSAFE_componentWillMount!="function"&&typeof A.componentWillMount!="function"||(typeof A.componentWillMount=="function"&&A.componentWillMount(),typeof A.UNSAFE_componentWillMount=="function"&&A.UNSAFE_componentWillMount()),typeof A.componentDidMount=="function"&&(i.flags|=4194308)):(typeof A.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=V),A.props=c,A.state=V,A.context=fe,c=F):(typeof A.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{A=i.stateNode,Np(n,i),F=i.memoizedProps,fe=i.type===i.elementType?F:yi(i.type,F),A.props=fe,Ce=i.pendingProps,Ee=A.context,V=a.contextType,typeof V=="object"&&V!==null?V=ui(V):(V=Xn(a)?$r:Dn.current,V=bs(i,V));var Ze=a.getDerivedStateFromProps;(Ae=typeof Ze=="function"||typeof A.getSnapshotBeforeUpdate=="function")||typeof A.UNSAFE_componentWillReceiveProps!="function"&&typeof A.componentWillReceiveProps!="function"||(F!==Ce||Ee!==V)&&sm(i,A,c,V),Er=!1,Ee=i.memoizedState,A.state=Ee,ul(i,c,A,p);var nt=i.memoizedState;F!==Ce||Ee!==nt||Wn.current||Er?(typeof Ze=="function"&&(Xc(i,a,Ze,c),nt=i.memoizedState),(fe=Er||im(i,a,fe,c,Ee,nt,V)||!1)?(Ae||typeof A.UNSAFE_componentWillUpdate!="function"&&typeof A.componentWillUpdate!="function"||(typeof A.componentWillUpdate=="function"&&A.componentWillUpdate(c,nt,V),typeof A.UNSAFE_componentWillUpdate=="function"&&A.UNSAFE_componentWillUpdate(c,nt,V)),typeof A.componentDidUpdate=="function"&&(i.flags|=4),typeof A.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof A.componentDidUpdate!="function"||F===n.memoizedProps&&Ee===n.memoizedState||(i.flags|=4),typeof A.getSnapshotBeforeUpdate!="function"||F===n.memoizedProps&&Ee===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=nt),A.props=c,A.state=nt,A.context=V,c=fe):(typeof A.componentDidUpdate!="function"||F===n.memoizedProps&&Ee===n.memoizedState||(i.flags|=4),typeof A.getSnapshotBeforeUpdate!="function"||F===n.memoizedProps&&Ee===n.memoizedState||(i.flags|=1024),c=!1)}return Zc(n,i,a,c,g,p)}function Zc(n,i,a,c,p,g){mm(n,i);var A=(i.flags&128)!==0;if(!c&&!A)return p&&Sp(i,a,!1),er(n,i,g);c=i.stateNode,G_.current=i;var F=A&&typeof a.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&A?(i.child=Ds(i,n.child,null,g),i.child=Ds(i,null,F,g)):kn(n,i,F,g),i.memoizedState=c.state,p&&Sp(i,a,!0),i.child}function vm(n){var i=n.stateNode;i.pendingContext?xp(n,i.pendingContext,i.pendingContext!==i.context):i.context&&xp(n,i.context,!1),Dc(n,i.containerInfo)}function _m(n,i,a,c,p){return Ns(),Ac(p),i.flags|=256,kn(n,i,a,c),i.child}var Jc={dehydrated:null,treeContext:null,retryLane:0};function Qc(n){return{baseLanes:n,cachePool:null,transitions:null}}function xm(n,i,a){var c=i.pendingProps,p=Qt.current,g=!1,A=(i.flags&128)!==0,F;if((F=A)||(F=n!==null&&n.memoizedState===null?!1:(p&2)!==0),F?(g=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(p|=1),Xt(Qt,p&1),n===null)return Tc(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(A=c.children,n=c.fallback,g?(c=i.mode,g=i.child,A={mode:"hidden",children:A},(c&1)===0&&g!==null?(g.childLanes=0,g.pendingProps=A):g=Pl(A,c,0,null),n=rs(n,c,a,null),g.return=i,n.return=i,g.sibling=n,i.child=g,i.child.memoizedState=Qc(a),i.memoizedState=Jc,n):jc(i,A));if(p=n.memoizedState,p!==null&&(F=p.dehydrated,F!==null))return V_(n,i,A,c,F,p,a);if(g){g=c.fallback,A=i.mode,p=n.child,F=p.sibling;var V={mode:"hidden",children:c.children};return(A&1)===0&&i.child!==p?(c=i.child,c.childLanes=0,c.pendingProps=V,i.deletions=null):(c=Pr(p,V),c.subtreeFlags=p.subtreeFlags&14680064),F!==null?g=Pr(F,g):(g=rs(g,A,a,null),g.flags|=2),g.return=i,c.return=i,c.sibling=g,i.child=c,c=g,g=i.child,A=n.child.memoizedState,A=A===null?Qc(a):{baseLanes:A.baseLanes|a,cachePool:null,transitions:A.transitions},g.memoizedState=A,g.childLanes=n.childLanes&~a,i.memoizedState=Jc,c}return g=n.child,n=g.sibling,c=Pr(g,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=a),c.return=i,c.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=c,i.memoizedState=null,c}function jc(n,i){return i=Pl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function vl(n,i,a,c){return c!==null&&Ac(c),Ds(i,n.child,null,a),n=jc(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function V_(n,i,a,c,p,g,A){if(a)return i.flags&256?(i.flags&=-257,c=Yc(Error(t(422))),vl(n,i,A,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(g=c.fallback,p=i.mode,c=Pl({mode:"visible",children:c.children},p,0,null),g=rs(g,p,A,null),g.flags|=2,c.return=i,g.return=i,c.sibling=g,i.child=c,(i.mode&1)!==0&&Ds(i,n.child,null,A),i.child.memoizedState=Qc(A),i.memoizedState=Jc,g);if((i.mode&1)===0)return vl(n,i,A,null);if(p.data==="$!"){if(c=p.nextSibling&&p.nextSibling.dataset,c)var F=c.dgst;return c=F,g=Error(t(419)),c=Yc(g,c,void 0),vl(n,i,A,c)}if(F=(A&n.childLanes)!==0,qn||F){if(c=Tn,c!==null){switch(A&-A){case 4:p=2;break;case 16:p=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:p=32;break;case 536870912:p=268435456;break;default:p=0}p=(p&(c.suspendedLanes|A))!==0?0:p,p!==0&&p!==g.retryLane&&(g.retryLane=p,Qi(n,p),Ei(c,n,p,-1))}return gf(),c=Yc(Error(t(421))),vl(n,i,A,c)}return p.data==="$?"?(i.flags|=128,i.child=n.child,i=nx.bind(null,n),p._reactRetry=i,null):(n=g.treeContext,ti=xr(p.nextSibling),ei=i,Zt=!0,xi=null,n!==null&&(ai[li++]=Zi,ai[li++]=Ji,ai[li++]=Kr,Zi=n.id,Ji=n.overflow,Kr=i),i=jc(i,c.children),i.flags|=4096,i)}function ym(n,i,a){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),Pc(n.return,i,a)}function ef(n,i,a,c,p){var g=n.memoizedState;g===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:a,tailMode:p}:(g.isBackwards=i,g.rendering=null,g.renderingStartTime=0,g.last=c,g.tail=a,g.tailMode=p)}function Sm(n,i,a){var c=i.pendingProps,p=c.revealOrder,g=c.tail;if(kn(n,i,c.children,a),c=Qt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&ym(n,a,i);else if(n.tag===19)ym(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(Xt(Qt,c),(i.mode&1)===0)i.memoizedState=null;else switch(p){case"forwards":for(a=i.child,p=null;a!==null;)n=a.alternate,n!==null&&cl(n)===null&&(p=a),a=a.sibling;a=p,a===null?(p=i.child,i.child=null):(p=a.sibling,a.sibling=null),ef(i,!1,p,a,g);break;case"backwards":for(a=null,p=i.child,i.child=null;p!==null;){if(n=p.alternate,n!==null&&cl(n)===null){i.child=p;break}n=p.sibling,p.sibling=a,a=p,p=n}ef(i,!0,a,null,g);break;case"together":ef(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function _l(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function er(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),es|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=Pr(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=Pr(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function W_(n,i,a){switch(i.tag){case 3:vm(i),Ns();break;case 5:Up(i);break;case 1:Xn(i.type)&&el(i);break;case 4:Dc(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,p=i.memoizedProps.value;Xt(ol,c._currentValue),c._currentValue=p;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(Xt(Qt,Qt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?xm(n,i,a):(Xt(Qt,Qt.current&1),n=er(n,i,a),n!==null?n.sibling:null);Xt(Qt,Qt.current&1);break;case 19:if(c=(a&i.childLanes)!==0,(n.flags&128)!==0){if(c)return Sm(n,i,a);i.flags|=128}if(p=i.memoizedState,p!==null&&(p.rendering=null,p.tail=null,p.lastEffect=null),Xt(Qt,Qt.current),c)break;return null;case 22:case 23:return i.lanes=0,pm(n,i,a)}return er(n,i,a)}var Mm,tf,Em,wm;Mm=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},tf=function(){},Em=function(n,i,a,c){var p=n.memoizedProps;if(p!==c){n=i.stateNode,Qr(Fi.current);var g=null;switch(a){case"input":p=j(n,p),c=j(n,c),g=[];break;case"select":p=Q({},p,{value:void 0}),c=Q({},c,{value:void 0}),g=[];break;case"textarea":p=Ge(n,p),c=Ge(n,c),g=[];break;default:typeof p.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=Ja)}ge(a,c);var A;a=null;for(fe in p)if(!c.hasOwnProperty(fe)&&p.hasOwnProperty(fe)&&p[fe]!=null)if(fe==="style"){var F=p[fe];for(A in F)F.hasOwnProperty(A)&&(a||(a={}),a[A]="")}else fe!=="dangerouslySetInnerHTML"&&fe!=="children"&&fe!=="suppressContentEditableWarning"&&fe!=="suppressHydrationWarning"&&fe!=="autoFocus"&&(o.hasOwnProperty(fe)?g||(g=[]):(g=g||[]).push(fe,null));for(fe in c){var V=c[fe];if(F=p?.[fe],c.hasOwnProperty(fe)&&V!==F&&(V!=null||F!=null))if(fe==="style")if(F){for(A in F)!F.hasOwnProperty(A)||V&&V.hasOwnProperty(A)||(a||(a={}),a[A]="");for(A in V)V.hasOwnProperty(A)&&F[A]!==V[A]&&(a||(a={}),a[A]=V[A])}else a||(g||(g=[]),g.push(fe,a)),a=V;else fe==="dangerouslySetInnerHTML"?(V=V?V.__html:void 0,F=F?F.__html:void 0,V!=null&&F!==V&&(g=g||[]).push(fe,V)):fe==="children"?typeof V!="string"&&typeof V!="number"||(g=g||[]).push(fe,""+V):fe!=="suppressContentEditableWarning"&&fe!=="suppressHydrationWarning"&&(o.hasOwnProperty(fe)?(V!=null&&fe==="onScroll"&&qt("scroll",n),g||F===V||(g=[])):(g=g||[]).push(fe,V))}a&&(g=g||[]).push("style",a);var fe=g;(i.updateQueue=fe)&&(i.flags|=4)}},wm=function(n,i,a,c){a!==c&&(i.flags|=4)};function Yo(n,i){if(!Zt)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var c=null;a!==null;)a.alternate!==null&&(c=a),a=a.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function Un(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,c=0;if(i)for(var p=n.child;p!==null;)a|=p.lanes|p.childLanes,c|=p.subtreeFlags&14680064,c|=p.flags&14680064,p.return=n,p=p.sibling;else for(p=n.child;p!==null;)a|=p.lanes|p.childLanes,c|=p.subtreeFlags,c|=p.flags,p.return=n,p=p.sibling;return n.subtreeFlags|=c,n.childLanes=a,i}function X_(n,i,a){var c=i.pendingProps;switch(Ec(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Un(i),null;case 1:return Xn(i.type)&&ja(),Un(i),null;case 3:return c=i.stateNode,Fs(),Yt(Wn),Yt(Dn),Fc(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(rl(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,xi!==null&&(hf(xi),xi=null))),tf(n,i),Un(i),null;case 5:Ic(i);var p=Qr(Go.current);if(a=i.type,n!==null&&i.stateNode!=null)Em(n,i,a,c,p),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return Un(i),null}if(n=Qr(Fi.current),rl(i)){c=i.stateNode,a=i.type;var g=i.memoizedProps;switch(c[Ui]=i,c[Oo]=g,n=(i.mode&1)!==0,a){case"dialog":qt("cancel",c),qt("close",c);break;case"iframe":case"object":case"embed":qt("load",c);break;case"video":case"audio":for(p=0;p<Io.length;p++)qt(Io[p],c);break;case"source":qt("error",c);break;case"img":case"image":case"link":qt("error",c),qt("load",c);break;case"details":qt("toggle",c);break;case"input":Se(c,g),qt("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!g.multiple},qt("invalid",c);break;case"textarea":gt(c,g),qt("invalid",c)}ge(a,g),p=null;for(var A in g)if(g.hasOwnProperty(A)){var F=g[A];A==="children"?typeof F=="string"?c.textContent!==F&&(g.suppressHydrationWarning!==!0&&Za(c.textContent,F,n),p=["children",F]):typeof F=="number"&&c.textContent!==""+F&&(g.suppressHydrationWarning!==!0&&Za(c.textContent,F,n),p=["children",""+F]):o.hasOwnProperty(A)&&F!=null&&A==="onScroll"&&qt("scroll",c)}switch(a){case"input":ut(c),Te(c,g,!0);break;case"textarea":ut(c),Bt(c);break;case"select":case"option":break;default:typeof g.onClick=="function"&&(c.onclick=Ja)}c=p,i.updateQueue=c,c!==null&&(i.flags|=4)}else{A=p.nodeType===9?p:p.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=yt(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=A.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=A.createElement(a,{is:c.is}):(n=A.createElement(a),a==="select"&&(A=n,c.multiple?A.multiple=!0:c.size&&(A.size=c.size))):n=A.createElementNS(n,a),n[Ui]=i,n[Oo]=c,Mm(n,i,!1,!1),i.stateNode=n;e:{switch(A=Ie(a,c),a){case"dialog":qt("cancel",n),qt("close",n),p=c;break;case"iframe":case"object":case"embed":qt("load",n),p=c;break;case"video":case"audio":for(p=0;p<Io.length;p++)qt(Io[p],n);p=c;break;case"source":qt("error",n),p=c;break;case"img":case"image":case"link":qt("error",n),qt("load",n),p=c;break;case"details":qt("toggle",n),p=c;break;case"input":Se(n,c),p=j(n,c),qt("invalid",n);break;case"option":p=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},p=Q({},c,{value:void 0}),qt("invalid",n);break;case"textarea":gt(n,c),p=Ge(n,c),qt("invalid",n);break;default:p=c}ge(a,p),F=p;for(g in F)if(F.hasOwnProperty(g)){var V=F[g];g==="style"?re(n,V):g==="dangerouslySetInnerHTML"?(V=V?V.__html:void 0,V!=null&&Ut(n,V)):g==="children"?typeof V=="string"?(a!=="textarea"||V!=="")&&Ke(n,V):typeof V=="number"&&Ke(n,""+V):g!=="suppressContentEditableWarning"&&g!=="suppressHydrationWarning"&&g!=="autoFocus"&&(o.hasOwnProperty(g)?V!=null&&g==="onScroll"&&qt("scroll",n):V!=null&&N(n,g,V,A))}switch(a){case"input":ut(n),Te(n,c,!1);break;case"textarea":ut(n),Bt(n);break;case"option":c.value!=null&&n.setAttribute("value",""+me(c.value));break;case"select":n.multiple=!!c.multiple,g=c.value,g!=null?st(n,!!c.multiple,g,!1):c.defaultValue!=null&&st(n,!!c.multiple,c.defaultValue,!0);break;default:typeof p.onClick=="function"&&(n.onclick=Ja)}switch(a){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return Un(i),null;case 6:if(n&&i.stateNode!=null)wm(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(a=Qr(Go.current),Qr(Fi.current),rl(i)){if(c=i.stateNode,a=i.memoizedProps,c[Ui]=i,(g=c.nodeValue!==a)&&(n=ei,n!==null))switch(n.tag){case 3:Za(c.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Za(c.nodeValue,a,(n.mode&1)!==0)}g&&(i.flags|=4)}else c=(a.nodeType===9?a:a.ownerDocument).createTextNode(c),c[Ui]=i,i.stateNode=c}return Un(i),null;case 13:if(Yt(Qt),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Zt&&ti!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Rp(),Ns(),i.flags|=98560,g=!1;else if(g=rl(i),c!==null&&c.dehydrated!==null){if(n===null){if(!g)throw Error(t(318));if(g=i.memoizedState,g=g!==null?g.dehydrated:null,!g)throw Error(t(317));g[Ui]=i}else Ns(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Un(i),g=!1}else xi!==null&&(hf(xi),xi=null),g=!0;if(!g)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(Qt.current&1)!==0?xn===0&&(xn=3):gf())),i.updateQueue!==null&&(i.flags|=4),Un(i),null);case 4:return Fs(),tf(n,i),n===null&&Uo(i.stateNode.containerInfo),Un(i),null;case 10:return bc(i.type._context),Un(i),null;case 17:return Xn(i.type)&&ja(),Un(i),null;case 19:if(Yt(Qt),g=i.memoizedState,g===null)return Un(i),null;if(c=(i.flags&128)!==0,A=g.rendering,A===null)if(c)Yo(g,!1);else{if(xn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(A=cl(n),A!==null){for(i.flags|=128,Yo(g,!1),c=A.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=a,a=i.child;a!==null;)g=a,n=c,g.flags&=14680066,A=g.alternate,A===null?(g.childLanes=0,g.lanes=n,g.child=null,g.subtreeFlags=0,g.memoizedProps=null,g.memoizedState=null,g.updateQueue=null,g.dependencies=null,g.stateNode=null):(g.childLanes=A.childLanes,g.lanes=A.lanes,g.child=A.child,g.subtreeFlags=0,g.deletions=null,g.memoizedProps=A.memoizedProps,g.memoizedState=A.memoizedState,g.updateQueue=A.updateQueue,g.type=A.type,n=A.dependencies,g.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return Xt(Qt,Qt.current&1|2),i.child}n=n.sibling}g.tail!==null&&$t()>ks&&(i.flags|=128,c=!0,Yo(g,!1),i.lanes=4194304)}else{if(!c)if(n=cl(A),n!==null){if(i.flags|=128,c=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),Yo(g,!0),g.tail===null&&g.tailMode==="hidden"&&!A.alternate&&!Zt)return Un(i),null}else 2*$t()-g.renderingStartTime>ks&&a!==1073741824&&(i.flags|=128,c=!0,Yo(g,!1),i.lanes=4194304);g.isBackwards?(A.sibling=i.child,i.child=A):(a=g.last,a!==null?a.sibling=A:i.child=A,g.last=A)}return g.tail!==null?(i=g.tail,g.rendering=i,g.tail=i.sibling,g.renderingStartTime=$t(),i.sibling=null,a=Qt.current,Xt(Qt,c?a&1|2:a&1),i):(Un(i),null);case 22:case 23:return mf(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(ni&1073741824)!==0&&(Un(i),i.subtreeFlags&6&&(i.flags|=8192)):Un(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function q_(n,i){switch(Ec(i),i.tag){case 1:return Xn(i.type)&&ja(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Fs(),Yt(Wn),Yt(Dn),Fc(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return Ic(i),null;case 13:if(Yt(Qt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));Ns()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Yt(Qt),null;case 4:return Fs(),null;case 10:return bc(i.type._context),null;case 22:case 23:return mf(),null;case 24:return null;default:return null}}var xl=!1,Fn=!1,Y_=typeof WeakSet=="function"?WeakSet:Set,Qe=null;function Bs(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(c){sn(n,i,c)}else a.current=null}function nf(n,i,a){try{a()}catch(c){sn(n,i,c)}}var Tm=!1;function $_(n,i){if(pc=za,n=ip(),oc(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var c=a.getSelection&&a.getSelection();if(c&&c.rangeCount!==0){a=c.anchorNode;var p=c.anchorOffset,g=c.focusNode;c=c.focusOffset;try{a.nodeType,g.nodeType}catch{a=null;break e}var A=0,F=-1,V=-1,fe=0,Ae=0,Ce=n,Ee=null;t:for(;;){for(var Ze;Ce!==a||p!==0&&Ce.nodeType!==3||(F=A+p),Ce!==g||c!==0&&Ce.nodeType!==3||(V=A+c),Ce.nodeType===3&&(A+=Ce.nodeValue.length),(Ze=Ce.firstChild)!==null;)Ee=Ce,Ce=Ze;for(;;){if(Ce===n)break t;if(Ee===a&&++fe===p&&(F=A),Ee===g&&++Ae===c&&(V=A),(Ze=Ce.nextSibling)!==null)break;Ce=Ee,Ee=Ce.parentNode}Ce=Ze}a=F===-1||V===-1?null:{start:F,end:V}}else a=null}a=a||{start:0,end:0}}else a=null;for(mc={focusedElem:n,selectionRange:a},za=!1,Qe=i;Qe!==null;)if(i=Qe,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,Qe=n;else for(;Qe!==null;){i=Qe;try{var nt=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(nt!==null){var rt=nt.memoizedProps,an=nt.memoizedState,oe=i.stateNode,K=oe.getSnapshotBeforeUpdate(i.elementType===i.type?rt:yi(i.type,rt),an);oe.__reactInternalSnapshotBeforeUpdate=K}break;case 3:var ue=i.stateNode.containerInfo;ue.nodeType===1?ue.textContent="":ue.nodeType===9&&ue.documentElement&&ue.removeChild(ue.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(De){sn(i,i.return,De)}if(n=i.sibling,n!==null){n.return=i.return,Qe=n;break}Qe=i.return}return nt=Tm,Tm=!1,nt}function $o(n,i,a){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var p=c=c.next;do{if((p.tag&n)===n){var g=p.destroy;p.destroy=void 0,g!==void 0&&nf(i,a,g)}p=p.next}while(p!==c)}}function yl(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var c=a.create;a.destroy=c()}a=a.next}while(a!==i)}}function rf(n){var i=n.ref;if(i!==null){var a=n.stateNode;n.tag,n=a,typeof i=="function"?i(n):i.current=n}}function Am(n){var i=n.alternate;i!==null&&(n.alternate=null,Am(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Ui],delete i[Oo],delete i[xc],delete i[P_],delete i[L_])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Rm(n){return n.tag===5||n.tag===3||n.tag===4}function Cm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Rm(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function sf(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=Ja));else if(c!==4&&(n=n.child,n!==null))for(sf(n,i,a),n=n.sibling;n!==null;)sf(n,i,a),n=n.sibling}function of(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(of(n,i,a),n=n.sibling;n!==null;)of(n,i,a),n=n.sibling}var Cn=null,Si=!1;function Tr(n,i,a){for(a=a.child;a!==null;)bm(n,i,a),a=a.sibling}function bm(n,i,a){if(le&&typeof le.onCommitFiberUnmount=="function")try{le.onCommitFiberUnmount(k,a)}catch{}switch(a.tag){case 5:Fn||Bs(a,i);case 6:var c=Cn,p=Si;Cn=null,Tr(n,i,a),Cn=c,Si=p,Cn!==null&&(Si?(n=Cn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):Cn.removeChild(a.stateNode));break;case 18:Cn!==null&&(Si?(n=Cn,a=a.stateNode,n.nodeType===8?_c(n.parentNode,a):n.nodeType===1&&_c(n,a),Ao(n)):_c(Cn,a.stateNode));break;case 4:c=Cn,p=Si,Cn=a.stateNode.containerInfo,Si=!0,Tr(n,i,a),Cn=c,Si=p;break;case 0:case 11:case 14:case 15:if(!Fn&&(c=a.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){p=c=c.next;do{var g=p,A=g.destroy;g=g.tag,A!==void 0&&((g&2)!==0||(g&4)!==0)&&nf(a,i,A),p=p.next}while(p!==c)}Tr(n,i,a);break;case 1:if(!Fn&&(Bs(a,i),c=a.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=a.memoizedProps,c.state=a.memoizedState,c.componentWillUnmount()}catch(F){sn(a,i,F)}Tr(n,i,a);break;case 21:Tr(n,i,a);break;case 22:a.mode&1?(Fn=(c=Fn)||a.memoizedState!==null,Tr(n,i,a),Fn=c):Tr(n,i,a);break;default:Tr(n,i,a)}}function Pm(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new Y_),i.forEach(function(c){var p=ix.bind(null,n,c);a.has(c)||(a.add(c),c.then(p,p))})}}function Mi(n,i){var a=i.deletions;if(a!==null)for(var c=0;c<a.length;c++){var p=a[c];try{var g=n,A=i,F=A;e:for(;F!==null;){switch(F.tag){case 5:Cn=F.stateNode,Si=!1;break e;case 3:Cn=F.stateNode.containerInfo,Si=!0;break e;case 4:Cn=F.stateNode.containerInfo,Si=!0;break e}F=F.return}if(Cn===null)throw Error(t(160));bm(g,A,p),Cn=null,Si=!1;var V=p.alternate;V!==null&&(V.return=null),p.return=null}catch(fe){sn(p,i,fe)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)Lm(i,n),i=i.sibling}function Lm(n,i){var a=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Mi(i,n),Bi(n),c&4){try{$o(3,n,n.return),yl(3,n)}catch(rt){sn(n,n.return,rt)}try{$o(5,n,n.return)}catch(rt){sn(n,n.return,rt)}}break;case 1:Mi(i,n),Bi(n),c&512&&a!==null&&Bs(a,a.return);break;case 5:if(Mi(i,n),Bi(n),c&512&&a!==null&&Bs(a,a.return),n.flags&32){var p=n.stateNode;try{Ke(p,"")}catch(rt){sn(n,n.return,rt)}}if(c&4&&(p=n.stateNode,p!=null)){var g=n.memoizedProps,A=a!==null?a.memoizedProps:g,F=n.type,V=n.updateQueue;if(n.updateQueue=null,V!==null)try{F==="input"&&g.type==="radio"&&g.name!=null&&ye(p,g),Ie(F,A);var fe=Ie(F,g);for(A=0;A<V.length;A+=2){var Ae=V[A],Ce=V[A+1];Ae==="style"?re(p,Ce):Ae==="dangerouslySetInnerHTML"?Ut(p,Ce):Ae==="children"?Ke(p,Ce):N(p,Ae,Ce,fe)}switch(F){case"input":we(p,g);break;case"textarea":G(p,g);break;case"select":var Ee=p._wrapperState.wasMultiple;p._wrapperState.wasMultiple=!!g.multiple;var Ze=g.value;Ze!=null?st(p,!!g.multiple,Ze,!1):Ee!==!!g.multiple&&(g.defaultValue!=null?st(p,!!g.multiple,g.defaultValue,!0):st(p,!!g.multiple,g.multiple?[]:"",!1))}p[Oo]=g}catch(rt){sn(n,n.return,rt)}}break;case 6:if(Mi(i,n),Bi(n),c&4){if(n.stateNode===null)throw Error(t(162));p=n.stateNode,g=n.memoizedProps;try{p.nodeValue=g}catch(rt){sn(n,n.return,rt)}}break;case 3:if(Mi(i,n),Bi(n),c&4&&a!==null&&a.memoizedState.isDehydrated)try{Ao(i.containerInfo)}catch(rt){sn(n,n.return,rt)}break;case 4:Mi(i,n),Bi(n);break;case 13:Mi(i,n),Bi(n),p=n.child,p.flags&8192&&(g=p.memoizedState!==null,p.stateNode.isHidden=g,!g||p.alternate!==null&&p.alternate.memoizedState!==null||(uf=$t())),c&4&&Pm(n);break;case 22:if(Ae=a!==null&&a.memoizedState!==null,n.mode&1?(Fn=(fe=Fn)||Ae,Mi(i,n),Fn=fe):Mi(i,n),Bi(n),c&8192){if(fe=n.memoizedState!==null,(n.stateNode.isHidden=fe)&&!Ae&&(n.mode&1)!==0)for(Qe=n,Ae=n.child;Ae!==null;){for(Ce=Qe=Ae;Qe!==null;){switch(Ee=Qe,Ze=Ee.child,Ee.tag){case 0:case 11:case 14:case 15:$o(4,Ee,Ee.return);break;case 1:Bs(Ee,Ee.return);var nt=Ee.stateNode;if(typeof nt.componentWillUnmount=="function"){c=Ee,a=Ee.return;try{i=c,nt.props=i.memoizedProps,nt.state=i.memoizedState,nt.componentWillUnmount()}catch(rt){sn(c,a,rt)}}break;case 5:Bs(Ee,Ee.return);break;case 22:if(Ee.memoizedState!==null){Im(Ce);continue}}Ze!==null?(Ze.return=Ee,Qe=Ze):Im(Ce)}Ae=Ae.sibling}e:for(Ae=null,Ce=n;;){if(Ce.tag===5){if(Ae===null){Ae=Ce;try{p=Ce.stateNode,fe?(g=p.style,typeof g.setProperty=="function"?g.setProperty("display","none","important"):g.display="none"):(F=Ce.stateNode,V=Ce.memoizedProps.style,A=V!=null&&V.hasOwnProperty("display")?V.display:null,F.style.display=T("display",A))}catch(rt){sn(n,n.return,rt)}}}else if(Ce.tag===6){if(Ae===null)try{Ce.stateNode.nodeValue=fe?"":Ce.memoizedProps}catch(rt){sn(n,n.return,rt)}}else if((Ce.tag!==22&&Ce.tag!==23||Ce.memoizedState===null||Ce===n)&&Ce.child!==null){Ce.child.return=Ce,Ce=Ce.child;continue}if(Ce===n)break e;for(;Ce.sibling===null;){if(Ce.return===null||Ce.return===n)break e;Ae===Ce&&(Ae=null),Ce=Ce.return}Ae===Ce&&(Ae=null),Ce.sibling.return=Ce.return,Ce=Ce.sibling}}break;case 19:Mi(i,n),Bi(n),c&4&&Pm(n);break;case 21:break;default:Mi(i,n),Bi(n)}}function Bi(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(Rm(a)){var c=a;break e}a=a.return}throw Error(t(160))}switch(c.tag){case 5:var p=c.stateNode;c.flags&32&&(Ke(p,""),c.flags&=-33);var g=Cm(n);of(n,g,p);break;case 3:case 4:var A=c.stateNode.containerInfo,F=Cm(n);sf(n,F,A);break;default:throw Error(t(161))}}catch(V){sn(n,n.return,V)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function K_(n,i,a){Qe=n,Nm(n)}function Nm(n,i,a){for(var c=(n.mode&1)!==0;Qe!==null;){var p=Qe,g=p.child;if(p.tag===22&&c){var A=p.memoizedState!==null||xl;if(!A){var F=p.alternate,V=F!==null&&F.memoizedState!==null||Fn;F=xl;var fe=Fn;if(xl=A,(Fn=V)&&!fe)for(Qe=p;Qe!==null;)A=Qe,V=A.child,A.tag===22&&A.memoizedState!==null?Um(p):V!==null?(V.return=A,Qe=V):Um(p);for(;g!==null;)Qe=g,Nm(g),g=g.sibling;Qe=p,xl=F,Fn=fe}Dm(n)}else(p.subtreeFlags&8772)!==0&&g!==null?(g.return=p,Qe=g):Dm(n)}}function Dm(n){for(;Qe!==null;){var i=Qe;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:Fn||yl(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!Fn)if(a===null)c.componentDidMount();else{var p=i.elementType===i.type?a.memoizedProps:yi(i.type,a.memoizedProps);c.componentDidUpdate(p,a.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var g=i.updateQueue;g!==null&&Ip(i,g,c);break;case 3:var A=i.updateQueue;if(A!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}Ip(i,A,a)}break;case 5:var F=i.stateNode;if(a===null&&i.flags&4){a=F;var V=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":V.autoFocus&&a.focus();break;case"img":V.src&&(a.src=V.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var fe=i.alternate;if(fe!==null){var Ae=fe.memoizedState;if(Ae!==null){var Ce=Ae.dehydrated;Ce!==null&&Ao(Ce)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Fn||i.flags&512&&rf(i)}catch(Ee){sn(i,i.return,Ee)}}if(i===n){Qe=null;break}if(a=i.sibling,a!==null){a.return=i.return,Qe=a;break}Qe=i.return}}function Im(n){for(;Qe!==null;){var i=Qe;if(i===n){Qe=null;break}var a=i.sibling;if(a!==null){a.return=i.return,Qe=a;break}Qe=i.return}}function Um(n){for(;Qe!==null;){var i=Qe;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{yl(4,i)}catch(V){sn(i,a,V)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var p=i.return;try{c.componentDidMount()}catch(V){sn(i,p,V)}}var g=i.return;try{rf(i)}catch(V){sn(i,g,V)}break;case 5:var A=i.return;try{rf(i)}catch(V){sn(i,A,V)}}}catch(V){sn(i,i.return,V)}if(i===n){Qe=null;break}var F=i.sibling;if(F!==null){F.return=i.return,Qe=F;break}Qe=i.return}}var Z_=Math.ceil,Sl=C.ReactCurrentDispatcher,af=C.ReactCurrentOwner,fi=C.ReactCurrentBatchConfig,It=0,Tn=null,un=null,bn=0,ni=0,zs=yr(0),xn=0,Ko=null,es=0,Ml=0,lf=0,Zo=null,Yn=null,uf=0,ks=1/0,tr=null,El=!1,cf=null,Ar=null,wl=!1,Rr=null,Tl=0,Jo=0,ff=null,Al=-1,Rl=0;function Hn(){return(It&6)!==0?$t():Al!==-1?Al:Al=$t()}function Cr(n){return(n.mode&1)===0?1:(It&2)!==0&&bn!==0?bn&-bn:D_.transition!==null?(Rl===0&&(Rl=Gt()),Rl):(n=at,n!==0||(n=window.event,n=n===void 0?16:Oh(n.type)),n)}function Ei(n,i,a,c){if(50<Jo)throw Jo=0,ff=null,Error(t(185));rn(n,a,c),((It&2)===0||n!==Tn)&&(n===Tn&&((It&2)===0&&(Ml|=a),xn===4&&br(n,bn)),$n(n,c),a===1&&It===0&&(i.mode&1)===0&&(ks=$t()+500,tl&&Mr()))}function $n(n,i){var a=n.callbackNode;Rt(n,i);var c=wt(n,n===Tn?bn:0);if(c===0)a!==null&&So(a),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(a!=null&&So(a),i===1)n.tag===0?N_(Om.bind(null,n)):Mp(Om.bind(null,n)),C_(function(){(It&6)===0&&Mr()}),a=null;else{switch(Di(c)){case 1:a=Mo;break;case 4:a=Fa;break;case 16:a=xs;break;case 536870912:a=R;break;default:a=xs}a=Xm(a,Fm.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function Fm(n,i){if(Al=-1,Rl=0,(It&6)!==0)throw Error(t(327));var a=n.callbackNode;if(Hs()&&n.callbackNode!==a)return null;var c=wt(n,n===Tn?bn:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=Cl(n,c);else{i=c;var p=It;It|=2;var g=zm();(Tn!==n||bn!==i)&&(tr=null,ks=$t()+500,ns(n,i));do try{j_();break}catch(F){Bm(n,F)}while(!0);Cc(),Sl.current=g,It=p,un!==null?i=0:(Tn=null,bn=0,i=xn)}if(i!==0){if(i===2&&(p=Kt(n),p!==0&&(c=p,i=df(n,p))),i===1)throw a=Ko,ns(n,0),br(n,c),$n(n,$t()),a;if(i===6)br(n,c);else{if(p=n.current.alternate,(c&30)===0&&!J_(p)&&(i=Cl(n,c),i===2&&(g=Kt(n),g!==0&&(c=g,i=df(n,g))),i===1))throw a=Ko,ns(n,0),br(n,c),$n(n,$t()),a;switch(n.finishedWork=p,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:is(n,Yn,tr);break;case 3:if(br(n,c),(c&130023424)===c&&(i=uf+500-$t(),10<i)){if(wt(n,0)!==0)break;if(p=n.suspendedLanes,(p&c)!==c){Hn(),n.pingedLanes|=n.suspendedLanes&p;break}n.timeoutHandle=vc(is.bind(null,n,Yn,tr),i);break}is(n,Yn,tr);break;case 4:if(br(n,c),(c&4194240)===c)break;for(i=n.eventTimes,p=-1;0<c;){var A=31-ie(c);g=1<<A,A=i[A],A>p&&(p=A),c&=~g}if(c=p,c=$t()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*Z_(c/1960))-c,10<c){n.timeoutHandle=vc(is.bind(null,n,Yn,tr),c);break}is(n,Yn,tr);break;case 5:is(n,Yn,tr);break;default:throw Error(t(329))}}}return $n(n,$t()),n.callbackNode===a?Fm.bind(null,n):null}function df(n,i){var a=Zo;return n.current.memoizedState.isDehydrated&&(ns(n,i).flags|=256),n=Cl(n,i),n!==2&&(i=Yn,Yn=a,i!==null&&hf(i)),n}function hf(n){Yn===null?Yn=n:Yn.push.apply(Yn,n)}function J_(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var c=0;c<a.length;c++){var p=a[c],g=p.getSnapshot;p=p.value;try{if(!_i(g(),p))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function br(n,i){for(i&=~lf,i&=~Ml,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-ie(i),c=1<<a;n[a]=-1,i&=~c}}function Om(n){if((It&6)!==0)throw Error(t(327));Hs();var i=wt(n,0);if((i&1)===0)return $n(n,$t()),null;var a=Cl(n,i);if(n.tag!==0&&a===2){var c=Kt(n);c!==0&&(i=c,a=df(n,c))}if(a===1)throw a=Ko,ns(n,0),br(n,i),$n(n,$t()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,is(n,Yn,tr),$n(n,$t()),null}function pf(n,i){var a=It;It|=1;try{return n(i)}finally{It=a,It===0&&(ks=$t()+500,tl&&Mr())}}function ts(n){Rr!==null&&Rr.tag===0&&(It&6)===0&&Hs();var i=It;It|=1;var a=fi.transition,c=at;try{if(fi.transition=null,at=1,n)return n()}finally{at=c,fi.transition=a,It=i,(It&6)===0&&Mr()}}function mf(){ni=zs.current,Yt(zs)}function ns(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,R_(a)),un!==null)for(a=un.return;a!==null;){var c=a;switch(Ec(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&ja();break;case 3:Fs(),Yt(Wn),Yt(Dn),Fc();break;case 5:Ic(c);break;case 4:Fs();break;case 13:Yt(Qt);break;case 19:Yt(Qt);break;case 10:bc(c.type._context);break;case 22:case 23:mf()}a=a.return}if(Tn=n,un=n=Pr(n.current,null),bn=ni=i,xn=0,Ko=null,lf=Ml=es=0,Yn=Zo=null,Jr!==null){for(i=0;i<Jr.length;i++)if(a=Jr[i],c=a.interleaved,c!==null){a.interleaved=null;var p=c.next,g=a.pending;if(g!==null){var A=g.next;g.next=p,c.next=A}a.pending=c}Jr=null}return n}function Bm(n,i){do{var a=un;try{if(Cc(),fl.current=ml,dl){for(var c=jt.memoizedState;c!==null;){var p=c.queue;p!==null&&(p.pending=null),c=c.next}dl=!1}if(jr=0,wn=_n=jt=null,Vo=!1,Wo=0,af.current=null,a===null||a.return===null){xn=1,Ko=i,un=null;break}e:{var g=n,A=a.return,F=a,V=i;if(i=bn,F.flags|=32768,V!==null&&typeof V=="object"&&typeof V.then=="function"){var fe=V,Ae=F,Ce=Ae.tag;if((Ae.mode&1)===0&&(Ce===0||Ce===11||Ce===15)){var Ee=Ae.alternate;Ee?(Ae.updateQueue=Ee.updateQueue,Ae.memoizedState=Ee.memoizedState,Ae.lanes=Ee.lanes):(Ae.updateQueue=null,Ae.memoizedState=null)}var Ze=um(A);if(Ze!==null){Ze.flags&=-257,cm(Ze,A,F,g,i),Ze.mode&1&&lm(g,fe,i),i=Ze,V=fe;var nt=i.updateQueue;if(nt===null){var rt=new Set;rt.add(V),i.updateQueue=rt}else nt.add(V);break e}else{if((i&1)===0){lm(g,fe,i),gf();break e}V=Error(t(426))}}else if(Zt&&F.mode&1){var an=um(A);if(an!==null){(an.flags&65536)===0&&(an.flags|=256),cm(an,A,F,g,i),Ac(Os(V,F));break e}}g=V=Os(V,F),xn!==4&&(xn=2),Zo===null?Zo=[g]:Zo.push(g),g=A;do{switch(g.tag){case 3:g.flags|=65536,i&=-i,g.lanes|=i;var oe=om(g,V,i);Dp(g,oe);break e;case 1:F=V;var K=g.type,ue=g.stateNode;if((g.flags&128)===0&&(typeof K.getDerivedStateFromError=="function"||ue!==null&&typeof ue.componentDidCatch=="function"&&(Ar===null||!Ar.has(ue)))){g.flags|=65536,i&=-i,g.lanes|=i;var De=am(g,F,i);Dp(g,De);break e}}g=g.return}while(g!==null)}Hm(a)}catch(lt){i=lt,un===a&&a!==null&&(un=a=a.return);continue}break}while(!0)}function zm(){var n=Sl.current;return Sl.current=ml,n===null?ml:n}function gf(){(xn===0||xn===3||xn===2)&&(xn=4),Tn===null||(es&268435455)===0&&(Ml&268435455)===0||br(Tn,bn)}function Cl(n,i){var a=It;It|=2;var c=zm();(Tn!==n||bn!==i)&&(tr=null,ns(n,i));do try{Q_();break}catch(p){Bm(n,p)}while(!0);if(Cc(),It=a,Sl.current=c,un!==null)throw Error(t(261));return Tn=null,bn=0,xn}function Q_(){for(;un!==null;)km(un)}function j_(){for(;un!==null&&!qr();)km(un)}function km(n){var i=Wm(n.alternate,n,ni);n.memoizedProps=n.pendingProps,i===null?Hm(n):un=i,af.current=null}function Hm(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=X_(a,i,ni),a!==null){un=a;return}}else{if(a=q_(a,i),a!==null){a.flags&=32767,un=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{xn=6,un=null;return}}if(i=i.sibling,i!==null){un=i;return}un=i=n}while(i!==null);xn===0&&(xn=5)}function is(n,i,a){var c=at,p=fi.transition;try{fi.transition=null,at=1,ex(n,i,a,c)}finally{fi.transition=p,at=c}return null}function ex(n,i,a,c){do Hs();while(Rr!==null);if((It&6)!==0)throw Error(t(327));a=n.finishedWork;var p=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var g=a.lanes|a.childLanes;if(tt(n,g),n===Tn&&(un=Tn=null,bn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||wl||(wl=!0,Xm(xs,function(){return Hs(),null})),g=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||g){g=fi.transition,fi.transition=null;var A=at;at=1;var F=It;It|=4,af.current=null,$_(n,a),Lm(a,n),y_(mc),za=!!pc,mc=pc=null,n.current=a,K_(a),$u(),It=F,at=A,fi.transition=g}else n.current=a;if(wl&&(wl=!1,Rr=n,Tl=p),g=n.pendingLanes,g===0&&(Ar=null),se(a.stateNode),$n(n,$t()),i!==null)for(c=n.onRecoverableError,a=0;a<i.length;a++)p=i[a],c(p.value,{componentStack:p.stack,digest:p.digest});if(El)throw El=!1,n=cf,cf=null,n;return(Tl&1)!==0&&n.tag!==0&&Hs(),g=n.pendingLanes,(g&1)!==0?n===ff?Jo++:(Jo=0,ff=n):Jo=0,Mr(),null}function Hs(){if(Rr!==null){var n=Di(Tl),i=fi.transition,a=at;try{if(fi.transition=null,at=16>n?16:n,Rr===null)var c=!1;else{if(n=Rr,Rr=null,Tl=0,(It&6)!==0)throw Error(t(331));var p=It;for(It|=4,Qe=n.current;Qe!==null;){var g=Qe,A=g.child;if((Qe.flags&16)!==0){var F=g.deletions;if(F!==null){for(var V=0;V<F.length;V++){var fe=F[V];for(Qe=fe;Qe!==null;){var Ae=Qe;switch(Ae.tag){case 0:case 11:case 15:$o(8,Ae,g)}var Ce=Ae.child;if(Ce!==null)Ce.return=Ae,Qe=Ce;else for(;Qe!==null;){Ae=Qe;var Ee=Ae.sibling,Ze=Ae.return;if(Am(Ae),Ae===fe){Qe=null;break}if(Ee!==null){Ee.return=Ze,Qe=Ee;break}Qe=Ze}}}var nt=g.alternate;if(nt!==null){var rt=nt.child;if(rt!==null){nt.child=null;do{var an=rt.sibling;rt.sibling=null,rt=an}while(rt!==null)}}Qe=g}}if((g.subtreeFlags&2064)!==0&&A!==null)A.return=g,Qe=A;else e:for(;Qe!==null;){if(g=Qe,(g.flags&2048)!==0)switch(g.tag){case 0:case 11:case 15:$o(9,g,g.return)}var oe=g.sibling;if(oe!==null){oe.return=g.return,Qe=oe;break e}Qe=g.return}}var K=n.current;for(Qe=K;Qe!==null;){A=Qe;var ue=A.child;if((A.subtreeFlags&2064)!==0&&ue!==null)ue.return=A,Qe=ue;else e:for(A=K;Qe!==null;){if(F=Qe,(F.flags&2048)!==0)try{switch(F.tag){case 0:case 11:case 15:yl(9,F)}}catch(lt){sn(F,F.return,lt)}if(F===A){Qe=null;break e}var De=F.sibling;if(De!==null){De.return=F.return,Qe=De;break e}Qe=F.return}}if(It=p,Mr(),le&&typeof le.onPostCommitFiberRoot=="function")try{le.onPostCommitFiberRoot(k,n)}catch{}c=!0}return c}finally{at=a,fi.transition=i}}return!1}function Gm(n,i,a){i=Os(a,i),i=om(n,i,1),n=wr(n,i,1),i=Hn(),n!==null&&(rn(n,1,i),$n(n,i))}function sn(n,i,a){if(n.tag===3)Gm(n,n,a);else for(;i!==null;){if(i.tag===3){Gm(i,n,a);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(Ar===null||!Ar.has(c))){n=Os(a,n),n=am(i,n,1),i=wr(i,n,1),n=Hn(),i!==null&&(rn(i,1,n),$n(i,n));break}}i=i.return}}function tx(n,i,a){var c=n.pingCache;c!==null&&c.delete(i),i=Hn(),n.pingedLanes|=n.suspendedLanes&a,Tn===n&&(bn&a)===a&&(xn===4||xn===3&&(bn&130023424)===bn&&500>$t()-uf?ns(n,0):lf|=a),$n(n,i)}function Vm(n,i){i===0&&((n.mode&1)===0?i=1:(i=je,je<<=1,(je&130023424)===0&&(je=4194304)));var a=Hn();n=Qi(n,i),n!==null&&(rn(n,i,a),$n(n,a))}function nx(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),Vm(n,a)}function ix(n,i){var a=0;switch(n.tag){case 13:var c=n.stateNode,p=n.memoizedState;p!==null&&(a=p.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),Vm(n,a)}var Wm;Wm=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||Wn.current)qn=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return qn=!1,W_(n,i,a);qn=(n.flags&131072)!==0}else qn=!1,Zt&&(i.flags&1048576)!==0&&Ep(i,il,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;_l(n,i),n=i.pendingProps;var p=bs(i,Dn.current);Us(i,a),p=zc(null,i,c,n,p,a);var g=kc();return i.flags|=1,typeof p=="object"&&p!==null&&typeof p.render=="function"&&p.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Xn(c)?(g=!0,el(i)):g=!1,i.memoizedState=p.state!==null&&p.state!==void 0?p.state:null,Nc(i),p.updater=gl,i.stateNode=p,p._reactInternals=i,qc(i,c,n,a),i=Zc(null,i,c,!0,g,a)):(i.tag=0,Zt&&g&&Mc(i),kn(null,i,p,a),i=i.child),i;case 16:c=i.elementType;e:{switch(_l(n,i),n=i.pendingProps,p=c._init,c=p(c._payload),i.type=c,p=i.tag=sx(c),n=yi(c,n),p){case 0:i=Kc(null,i,c,n,a);break e;case 1:i=gm(null,i,c,n,a);break e;case 11:i=fm(null,i,c,n,a);break e;case 14:i=dm(null,i,c,yi(c.type,n),a);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,p=i.pendingProps,p=i.elementType===c?p:yi(c,p),Kc(n,i,c,p,a);case 1:return c=i.type,p=i.pendingProps,p=i.elementType===c?p:yi(c,p),gm(n,i,c,p,a);case 3:e:{if(vm(i),n===null)throw Error(t(387));c=i.pendingProps,g=i.memoizedState,p=g.element,Np(n,i),ul(i,c,null,a);var A=i.memoizedState;if(c=A.element,g.isDehydrated)if(g={element:c,isDehydrated:!1,cache:A.cache,pendingSuspenseBoundaries:A.pendingSuspenseBoundaries,transitions:A.transitions},i.updateQueue.baseState=g,i.memoizedState=g,i.flags&256){p=Os(Error(t(423)),i),i=_m(n,i,c,a,p);break e}else if(c!==p){p=Os(Error(t(424)),i),i=_m(n,i,c,a,p);break e}else for(ti=xr(i.stateNode.containerInfo.firstChild),ei=i,Zt=!0,xi=null,a=Pp(i,null,c,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Ns(),c===p){i=er(n,i,a);break e}kn(n,i,c,a)}i=i.child}return i;case 5:return Up(i),n===null&&Tc(i),c=i.type,p=i.pendingProps,g=n!==null?n.memoizedProps:null,A=p.children,gc(c,p)?A=null:g!==null&&gc(c,g)&&(i.flags|=32),mm(n,i),kn(n,i,A,a),i.child;case 6:return n===null&&Tc(i),null;case 13:return xm(n,i,a);case 4:return Dc(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=Ds(i,null,c,a):kn(n,i,c,a),i.child;case 11:return c=i.type,p=i.pendingProps,p=i.elementType===c?p:yi(c,p),fm(n,i,c,p,a);case 7:return kn(n,i,i.pendingProps,a),i.child;case 8:return kn(n,i,i.pendingProps.children,a),i.child;case 12:return kn(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(c=i.type._context,p=i.pendingProps,g=i.memoizedProps,A=p.value,Xt(ol,c._currentValue),c._currentValue=A,g!==null)if(_i(g.value,A)){if(g.children===p.children&&!Wn.current){i=er(n,i,a);break e}}else for(g=i.child,g!==null&&(g.return=i);g!==null;){var F=g.dependencies;if(F!==null){A=g.child;for(var V=F.firstContext;V!==null;){if(V.context===c){if(g.tag===1){V=ji(-1,a&-a),V.tag=2;var fe=g.updateQueue;if(fe!==null){fe=fe.shared;var Ae=fe.pending;Ae===null?V.next=V:(V.next=Ae.next,Ae.next=V),fe.pending=V}}g.lanes|=a,V=g.alternate,V!==null&&(V.lanes|=a),Pc(g.return,a,i),F.lanes|=a;break}V=V.next}}else if(g.tag===10)A=g.type===i.type?null:g.child;else if(g.tag===18){if(A=g.return,A===null)throw Error(t(341));A.lanes|=a,F=A.alternate,F!==null&&(F.lanes|=a),Pc(A,a,i),A=g.sibling}else A=g.child;if(A!==null)A.return=g;else for(A=g;A!==null;){if(A===i){A=null;break}if(g=A.sibling,g!==null){g.return=A.return,A=g;break}A=A.return}g=A}kn(n,i,p.children,a),i=i.child}return i;case 9:return p=i.type,c=i.pendingProps.children,Us(i,a),p=ui(p),c=c(p),i.flags|=1,kn(n,i,c,a),i.child;case 14:return c=i.type,p=yi(c,i.pendingProps),p=yi(c.type,p),dm(n,i,c,p,a);case 15:return hm(n,i,i.type,i.pendingProps,a);case 17:return c=i.type,p=i.pendingProps,p=i.elementType===c?p:yi(c,p),_l(n,i),i.tag=1,Xn(c)?(n=!0,el(i)):n=!1,Us(i,a),rm(i,c,p),qc(i,c,p,a),Zc(null,i,c,!0,n,a);case 19:return Sm(n,i,a);case 22:return pm(n,i,a)}throw Error(t(156,i.tag))};function Xm(n,i){return yo(n,i)}function rx(n,i,a,c){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function di(n,i,a,c){return new rx(n,i,a,c)}function vf(n){return n=n.prototype,!(!n||!n.isReactComponent)}function sx(n){if(typeof n=="function")return vf(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Z)return 11;if(n===te)return 14}return 2}function Pr(n,i){var a=n.alternate;return a===null?(a=di(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function bl(n,i,a,c,p,g){var A=2;if(c=n,typeof n=="function")vf(n)&&(A=1);else if(typeof n=="string")A=5;else e:switch(n){case E:return rs(a.children,p,g,i);case b:A=8,p|=8;break;case $:return n=di(12,a,i,p|2),n.elementType=$,n.lanes=g,n;case ae:return n=di(13,a,i,p),n.elementType=ae,n.lanes=g,n;case z:return n=di(19,a,i,p),n.elementType=z,n.lanes=g,n;case W:return Pl(a,p,g,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case B:A=10;break e;case H:A=9;break e;case Z:A=11;break e;case te:A=14;break e;case ce:A=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=di(A,a,i,p),i.elementType=n,i.type=c,i.lanes=g,i}function rs(n,i,a,c){return n=di(7,n,c,i),n.lanes=a,n}function Pl(n,i,a,c){return n=di(22,n,c,i),n.elementType=W,n.lanes=a,n.stateNode={isHidden:!1},n}function _f(n,i,a){return n=di(6,n,null,i),n.lanes=a,n}function xf(n,i,a){return i=di(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function ox(n,i,a,c,p){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=zt(0),this.expirationTimes=zt(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=zt(0),this.identifierPrefix=c,this.onRecoverableError=p,this.mutableSourceEagerHydrationData=null}function yf(n,i,a,c,p,g,A,F,V){return n=new ox(n,i,a,F,V),i===1?(i=1,g===!0&&(i|=8)):i=0,g=di(3,null,null,i),n.current=g,g.stateNode=n,g.memoizedState={element:c,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},Nc(g),n}function ax(n,i,a){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:I,key:c==null?null:""+c,children:n,containerInfo:i,implementation:a}}function qm(n){if(!n)return Sr;n=n._reactInternals;e:{if(Li(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Xn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(Xn(a))return yp(n,a,i)}return i}function Ym(n,i,a,c,p,g,A,F,V){return n=yf(a,c,!0,n,p,g,A,F,V),n.context=qm(null),a=n.current,c=Hn(),p=Cr(a),g=ji(c,p),g.callback=i??null,wr(a,g,p),n.current.lanes=p,rn(n,p,c),$n(n,c),n}function Ll(n,i,a,c){var p=i.current,g=Hn(),A=Cr(p);return a=qm(a),i.context===null?i.context=a:i.pendingContext=a,i=ji(g,A),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=wr(p,i,A),n!==null&&(Ei(n,p,A,g),ll(n,p,A)),A}function Nl(n){return n=n.current,n.child?(n.child.tag===5,n.child.stateNode):null}function $m(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function Sf(n,i){$m(n,i),(n=n.alternate)&&$m(n,i)}function lx(){return null}var Km=typeof reportError=="function"?reportError:function(n){console.error(n)};function Mf(n){this._internalRoot=n}Dl.prototype.render=Mf.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));Ll(n,i,null,null)},Dl.prototype.unmount=Mf.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;ts(function(){Ll(null,n,null,null)}),i[$i]=null}};function Dl(n){this._internalRoot=n}Dl.prototype.unstable_scheduleHydration=function(n){if(n){var i=Ii();n={blockedOn:null,target:n,priority:i};for(var a=0;a<gr.length&&i!==0&&i<gr[a].priority;a++);gr.splice(a,0,n),a===0&&Uh(n)}};function Ef(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Il(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Zm(){}function ux(n,i,a,c,p){if(p){if(typeof c=="function"){var g=c;c=function(){var fe=Nl(A);g.call(fe)}}var A=Ym(i,c,n,0,null,!1,!1,"",Zm);return n._reactRootContainer=A,n[$i]=A.current,Uo(n.nodeType===8?n.parentNode:n),ts(),A}for(;p=n.lastChild;)n.removeChild(p);if(typeof c=="function"){var F=c;c=function(){var fe=Nl(V);F.call(fe)}}var V=yf(n,0,!1,null,null,!1,!1,"",Zm);return n._reactRootContainer=V,n[$i]=V.current,Uo(n.nodeType===8?n.parentNode:n),ts(function(){Ll(i,V,a,c)}),V}function Ul(n,i,a,c,p){var g=a._reactRootContainer;if(g){var A=g;if(typeof p=="function"){var F=p;p=function(){var V=Nl(A);F.call(V)}}Ll(i,A,n,p)}else A=ux(a,i,n,p,c);return Nl(A)}vn=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=pt(i.pendingLanes);a!==0&&(gn(i,a|1),$n(i,$t()),(It&6)===0&&(ks=$t()+500,Mr()))}break;case 13:ts(function(){var c=Qi(n,1);if(c!==null){var p=Hn();Ei(c,n,1,p)}}),Sf(n,1)}},pr=function(n){if(n.tag===13){var i=Qi(n,134217728);if(i!==null){var a=Hn();Ei(i,n,134217728,a)}Sf(n,134217728)}},vi=function(n){if(n.tag===13){var i=Cr(n),a=Qi(n,i);if(a!==null){var c=Hn();Ei(a,n,i,c)}Sf(n,i)}},Ii=function(){return at},Pt=function(n,i){var a=at;try{return at=n,i()}finally{at=a}},pe=function(n,i,a){switch(i){case"input":if(we(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var c=a[i];if(c!==n&&c.form===n.form){var p=Qa(c);if(!p)throw Error(t(90));mt(c),we(c,p)}}}break;case"textarea":G(n,a);break;case"select":i=a.value,i!=null&&st(n,!!a.multiple,i,!1)}},Le=pf,Ue=ts;var cx={usingClientEntryPoint:!1,Events:[Bo,Rs,Qa,de,Oe,pf]},Qo={findFiberByHostInstance:Yr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},fx={bundleType:Qo.bundleType,version:Qo.version,rendererPackageName:Qo.rendererPackageName,rendererConfig:Qo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:C.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=xo(n),n===null?null:n.stateNode},findFiberByHostInstance:Qo.findFiberByHostInstance||lx,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Fl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Fl.isDisabled&&Fl.supportsFiber)try{k=Fl.inject(fx),le=Fl}catch{}}return Kn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=cx,Kn.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Ef(i))throw Error(t(200));return ax(n,i,null,a)},Kn.createRoot=function(n,i){if(!Ef(n))throw Error(t(299));var a=!1,c="",p=Km;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(p=i.onRecoverableError)),i=yf(n,1,!1,null,null,a,!1,c,p),n[$i]=i.current,Uo(n.nodeType===8?n.parentNode:n),new Mf(i)},Kn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=xo(i),n=n===null?null:n.stateNode,n},Kn.flushSync=function(n){return ts(n)},Kn.hydrate=function(n,i,a){if(!Il(i))throw Error(t(200));return Ul(null,n,i,!0,a)},Kn.hydrateRoot=function(n,i,a){if(!Ef(n))throw Error(t(405));var c=a!=null&&a.hydratedSources||null,p=!1,g="",A=Km;if(a!=null&&(a.unstable_strictMode===!0&&(p=!0),a.identifierPrefix!==void 0&&(g=a.identifierPrefix),a.onRecoverableError!==void 0&&(A=a.onRecoverableError)),i=Ym(i,null,n,1,a??null,p,!1,g,A),n[$i]=i.current,Uo(n),c)for(n=0;n<c.length;n++)a=c[n],p=a._getVersion,p=p(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,p]:i.mutableSourceEagerHydrationData.push(a,p);return new Dl(i)},Kn.render=function(n,i,a){if(!Il(i))throw Error(t(200));return Ul(null,n,i,!1,a)},Kn.unmountComponentAtNode=function(n){if(!Il(n))throw Error(t(40));return n._reactRootContainer?(ts(function(){Ul(null,null,n,!1,function(){n._reactRootContainer=null,n[$i]=null})}),!0):!1},Kn.unstable_batchedUpdates=pf,Kn.unstable_renderSubtreeIntoContainer=function(n,i,a,c){if(!Il(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return Ul(n,i,a,!1,c)},Kn.version="18.3.1-next-f1338f8080-20240426",Kn}var rg;function xx(){if(rg)return Af.exports;rg=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Af.exports=_x(),Af.exports}var sg;function yx(){if(sg)return Ol;sg=1;var s=xx();return Ol.createRoot=s.createRoot,Ol.hydrateRoot=s.hydrateRoot,Ol}var Sx=yx();const Mx=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),C0=(...s)=>s.filter((e,t,r)=>!!e&&r.indexOf(e)===t).join(" ");var Ex={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const wx=Vi.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:o="",children:l,iconNode:u,...f},d)=>Vi.createElement("svg",{ref:d,...Ex,width:e,height:e,stroke:s,strokeWidth:r?Number(t)*24/Number(e):t,className:C0("lucide",o),...f},[...u.map(([h,m])=>Vi.createElement(h,m)),...Array.isArray(l)?l:[l]]));const Hu=(s,e)=>{const t=Vi.forwardRef(({className:r,...o},l)=>Vi.createElement(wx,{ref:l,iconNode:e,className:C0(`lucide-${Mx(s)}`,r),...o}));return t.displayName=`${s}`,t};const Tx=Hu("CloudRain",[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242",key:"1pljnt"}],["path",{d:"M16 14v6",key:"1j4efv"}],["path",{d:"M8 14v6",key:"17c4r9"}],["path",{d:"M12 16v6",key:"c8a4gj"}]]);const Ax=Hu("Snowflake",[["line",{x1:"2",x2:"22",y1:"12",y2:"12",key:"1dnqot"}],["line",{x1:"12",x2:"12",y1:"2",y2:"22",key:"7eqyqh"}],["path",{d:"m20 16-4-4 4-4",key:"rquw4f"}],["path",{d:"m4 8 4 4-4 4",key:"12s3z9"}],["path",{d:"m16 4-4 4-4-4",key:"1tumq1"}],["path",{d:"m8 20 4-4 4 4",key:"9p200w"}]]);const Rx=Hu("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);const Cx=Hu("Wind",[["path",{d:"M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2",key:"1k4u03"}],["path",{d:"M9.6 4.6A2 2 0 1 1 11 8H2",key:"b7d0fd"}],["path",{d:"M12.6 19.4A2 2 0 1 0 14 16H2",key:"1p5cb3"}]]);const ih="187",bx=0,og=1,Px=2,_u=1,Lx=2,fa=3,fs=0,Jn=1,Ri=2,lo=0,pa=1,Pi=2,ag=3,lg=4,Nx=5,ao=100,Dx=101,Ix=102,Ux=103,Fx=104,Ox=200,Bx=201,zx=202,kx=203,b0=204,P0=205,Hx=206,Gx=207,Vx=208,Wx=209,Xx=210,qx=211,Yx=212,$x=213,Kx=214,ud=0,cd=1,fd=2,ya=3,dd=4,hd=5,pd=6,md=7,L0=0,Zx=1,Jx=2,ur=0,N0=1,D0=2,I0=3,rh=4,U0=5,F0=6,O0=7,B0=300,co=301,Sa=302,bf=303,Pf=304,gd=1e3,lr=1001,vd=1002,Ln=1003,Qx=1004,Bl=1005,Zn=1006,Lf=1007,zr=1008,oi=1009,z0=1010,k0=1011,Ma=1012,sh=1013,Xi=1014,Ci=1015,qi=1016,oh=1017,ah=1018,fo=1020,H0=35902,G0=35899,V0=1021,W0=1022,Gi=1023,Hr=1026,kr=1027,lh=1028,uh=1029,ds=1030,ch=1031,fh=1033,xu=33776,yu=33777,Su=33778,Mu=33779,_d=35840,xd=35841,yd=35842,Sd=35843,Md=36196,Ed=37492,wd=37496,Td=37488,Ad=37489,Ru=37490,Rd=37491,Cd=37808,bd=37809,Pd=37810,Ld=37811,Nd=37812,Dd=37813,Id=37814,Ud=37815,Fd=37816,Od=37817,Bd=37818,zd=37819,kd=37820,Hd=37821,Gd=36492,Vd=36494,Wd=36495,Xd=36283,qd=36284,Cu=36285,Yd=36286,jx=3200,$d=0,ey=1,Br="",si="srgb",bu="srgb-linear",Pu="linear",Vt="srgb",Nf=7680,ty=519,ny=512,iy=513,ry=514,X0=515,sy=516,oy=517,q0=518,Y0=519,$0=35044,ug="300 es",bi=2e3,Ea=2001;function ay(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Lu(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ly(){const s=Lu("canvas");return s.style.display="block",s}const cg={};function Nu(...s){const e="THREE."+s.shift();console.log(e,...s)}function K0(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ft(...s){s=K0(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Dt(...s){s=K0(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Eu(...s){const e=s.join(" ");e in cg||(cg[e]=!0,ft(...s))}function uy(s,e,t){return new Promise(function(r,o){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}const cy={[ud]:ud,[fd]:pd,[dd]:dd,[ya]:hd,[cd]:cd,[pd]:fd,[md]:md,[hd]:ya};class ps{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){const r=this._listeners;if(r===void 0)return;const o=r[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const r=t[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let l=0,u=o.length;l<u;l++)o[l].call(this,e);e.target=null}}}const On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let fg=1234567;const ma=Math.PI/180,wa=180/Math.PI;function hr(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(On[s&255]+On[s>>8&255]+On[s>>16&255]+On[s>>24&255]+"-"+On[e&255]+On[e>>8&255]+"-"+On[e>>16&15|64]+On[e>>24&255]+"-"+On[t&63|128]+On[t>>8&255]+"-"+On[t>>16&255]+On[t>>24&255]+On[r&255]+On[r>>8&255]+On[r>>16&255]+On[r>>24&255]).toLowerCase()}function bt(s,e,t){return Math.max(e,Math.min(t,s))}function dh(s,e){return(s%e+e)%e}function fy(s,e,t,r,o){return r+(s-e)*(o-r)/(t-e)}function dy(s,e,t){return s!==e?(t-s)/(e-s):0}function ga(s,e,t){return(1-t)*s+t*e}function hy(s,e,t,r){return ga(s,e,1-Math.exp(-t*r))}function py(s,e=1){return e-Math.abs(dh(s,e*2)-e)}function my(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function gy(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function vy(s,e){return s+Math.floor(Math.random()*(e-s+1))}function _y(s,e){return s+Math.random()*(e-s)}function xy(s){return s*(.5-Math.random())}function yy(s){s!==void 0&&(fg=s);let e=fg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Sy(s){return s*ma}function My(s){return s*wa}function Ey(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function wy(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Z0(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ty(s,e,t,r,o){const l=Math.cos,u=Math.sin,f=l(t/2),d=u(t/2),h=l((e+r)/2),m=u((e+r)/2),_=l((e-r)/2),v=u((e-r)/2),y=l((r-e)/2),M=u((r-e)/2);switch(o){case"XYX":s.set(f*m,d*_,d*v,f*h);break;case"YZY":s.set(d*v,f*m,d*_,f*h);break;case"ZXZ":s.set(d*_,d*v,f*m,f*h);break;case"XZX":s.set(f*m,d*M,d*y,f*h);break;case"YXY":s.set(d*y,f*m,d*M,f*h);break;case"ZYZ":s.set(d*M,d*y,f*m,f*h);break;default:ft("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function Gu(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hh(s,e){if(e.constructor===Float32Array)return s;const t=Gu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function ph(s,e){if(e.constructor===Float32Array)return s;const t=Gu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const ln={DEG2RAD:ma,RAD2DEG:wa,generateUUID:hr,clamp:bt,euclideanModulo:dh,mapLinear:fy,inverseLerp:dy,lerp:ga,damp:hy,pingpong:py,smoothstep:my,smootherstep:gy,randInt:vy,randFloat:_y,randFloatSpread:xy,seededRandom:yy,degToRad:Sy,radToDeg:My,isPowerOfTwo:Ey,ceilPowerOfTwo:wy,floorPowerOfTwo:Z0,setQuaternionFromProperEuler:Ty,normalize:ph,denormalize:hh},Ph=class Ph{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(bt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(bt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*r-u*o+e.x,this.y=l*o+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ph.prototype.isVector2=!0;let Fe=Ph;class go{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,l,u,f){let d=r[o+0],h=r[o+1],m=r[o+2],_=r[o+3],v=l[u+0],y=l[u+1],M=l[u+2],w=l[u+3];if(_!==w||d!==v||h!==y||m!==M){let x=d*v+h*y+m*M+_*w;x<0&&(v=-v,y=-y,M=-M,w=-w,x=-x);let S=1-f;if(x<.9995){const L=Math.acos(x),N=Math.sin(L);S=Math.sin(S*L)/N,f=Math.sin(f*L)/N,d=d*S+v*f,h=h*S+y*f,m=m*S+M*f,_=_*S+w*f}else{d=d*S+v*f,h=h*S+y*f,m=m*S+M*f,_=_*S+w*f;const L=1/Math.sqrt(d*d+h*h+m*m+_*_);d*=L,h*=L,m*=L,_*=L}}e[t]=d,e[t+1]=h,e[t+2]=m,e[t+3]=_}static multiplyQuaternionsFlat(e,t,r,o,l,u){const f=r[o],d=r[o+1],h=r[o+2],m=r[o+3],_=l[u],v=l[u+1],y=l[u+2],M=l[u+3];return e[t]=f*M+m*_+d*y-h*v,e[t+1]=d*M+m*v+h*_-f*y,e[t+2]=h*M+m*y+f*v-d*_,e[t+3]=m*M-f*_-d*v-h*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,l=e._z,u=e._order,f=Math.cos,d=Math.sin,h=f(r/2),m=f(o/2),_=f(l/2),v=d(r/2),y=d(o/2),M=d(l/2);switch(u){case"XYZ":this._x=v*m*_+h*y*M,this._y=h*y*_-v*m*M,this._z=h*m*M+v*y*_,this._w=h*m*_-v*y*M;break;case"YXZ":this._x=v*m*_+h*y*M,this._y=h*y*_-v*m*M,this._z=h*m*M-v*y*_,this._w=h*m*_+v*y*M;break;case"ZXY":this._x=v*m*_-h*y*M,this._y=h*y*_+v*m*M,this._z=h*m*M+v*y*_,this._w=h*m*_-v*y*M;break;case"ZYX":this._x=v*m*_-h*y*M,this._y=h*y*_+v*m*M,this._z=h*m*M-v*y*_,this._w=h*m*_+v*y*M;break;case"YZX":this._x=v*m*_+h*y*M,this._y=h*y*_+v*m*M,this._z=h*m*M-v*y*_,this._w=h*m*_-v*y*M;break;case"XZY":this._x=v*m*_-h*y*M,this._y=h*y*_-v*m*M,this._z=h*m*M+v*y*_,this._w=h*m*_+v*y*M;break;default:ft("Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],l=t[8],u=t[1],f=t[5],d=t[9],h=t[2],m=t[6],_=t[10],v=r+f+_;if(v>0){const y=.5/Math.sqrt(v+1);this._w=.25/y,this._x=(m-d)*y,this._y=(l-h)*y,this._z=(u-o)*y}else if(r>f&&r>_){const y=2*Math.sqrt(1+r-f-_);this._w=(m-d)/y,this._x=.25*y,this._y=(o+u)/y,this._z=(l+h)/y}else if(f>_){const y=2*Math.sqrt(1+f-r-_);this._w=(l-h)/y,this._x=(o+u)/y,this._y=.25*y,this._z=(d+m)/y}else{const y=2*Math.sqrt(1+_-r-f);this._w=(u-o)/y,this._x=(l+h)/y,this._y=(d+m)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bt(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,l=e._z,u=e._w,f=t._x,d=t._y,h=t._z,m=t._w;return this._x=r*m+u*f+o*h-l*d,this._y=o*m+u*d+l*f-r*h,this._z=l*m+u*h+r*d-o*f,this._w=u*m-r*f-o*d-l*h,this._onChangeCallback(),this}slerp(e,t){let r=e._x,o=e._y,l=e._z,u=e._w,f=this.dot(e);f<0&&(r=-r,o=-o,l=-l,u=-u,f=-f);let d=1-t;if(f<.9995){const h=Math.acos(f),m=Math.sin(h);d=Math.sin(d*h)/m,t=Math.sin(t*h)/m,this._x=this._x*d+r*t,this._y=this._y*d+o*t,this._z=this._z*d+l*t,this._w=this._w*d+u*t,this._onChangeCallback()}else this._x=this._x*d+r*t,this._y=this._y*d+o*t,this._z=this._z*d+l*t,this._w=this._w*d+u*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Lh=class Lh{constructor(e=0,t=0,r=0){this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*o,this.y=l[1]*t+l[4]*r+l[7]*o,this.z=l[2]*t+l[5]*r+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=e.elements,u=1/(l[3]*t+l[7]*r+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*o+l[12])*u,this.y=(l[1]*t+l[5]*r+l[9]*o+l[13])*u,this.z=(l[2]*t+l[6]*r+l[10]*o+l[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,l=e.x,u=e.y,f=e.z,d=e.w,h=2*(u*o-f*r),m=2*(f*t-l*o),_=2*(l*r-u*t);return this.x=t+d*h+u*_-f*m,this.y=r+d*m+f*h-l*_,this.z=o+d*_+l*m-u*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*o,this.y=l[1]*t+l[5]*r+l[9]*o,this.z=l[2]*t+l[6]*r+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(bt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,l=e.z,u=t.x,f=t.y,d=t.z;return this.x=o*d-l*f,this.y=l*u-r*d,this.z=r*f-o*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Df.copy(this).projectOnVector(e),this.sub(Df)}reflect(e){return this.sub(Df.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(bt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Lh.prototype.isVector3=!0;let X=Lh;const Df=new X,dg=new go,Nh=class Nh{constructor(e,t,r,o,l,u,f,d,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,f,d,h)}set(e,t,r,o,l,u,f,d,h){const m=this.elements;return m[0]=e,m[1]=o,m[2]=f,m[3]=t,m[4]=l,m[5]=d,m[6]=r,m[7]=u,m[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],f=r[3],d=r[6],h=r[1],m=r[4],_=r[7],v=r[2],y=r[5],M=r[8],w=o[0],x=o[3],S=o[6],L=o[1],N=o[4],C=o[7],U=o[2],I=o[5],E=o[8];return l[0]=u*w+f*L+d*U,l[3]=u*x+f*N+d*I,l[6]=u*S+f*C+d*E,l[1]=h*w+m*L+_*U,l[4]=h*x+m*N+_*I,l[7]=h*S+m*C+_*E,l[2]=v*w+y*L+M*U,l[5]=v*x+y*N+M*I,l[8]=v*S+y*C+M*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],f=e[5],d=e[6],h=e[7],m=e[8];return t*u*m-t*f*h-r*l*m+r*f*d+o*l*h-o*u*d}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],f=e[5],d=e[6],h=e[7],m=e[8],_=m*u-f*h,v=f*d-m*l,y=h*l-u*d,M=t*_+r*v+o*y;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/M;return e[0]=_*w,e[1]=(o*h-m*r)*w,e[2]=(f*r-o*u)*w,e[3]=v*w,e[4]=(m*t-o*d)*w,e[5]=(o*l-f*t)*w,e[6]=y*w,e[7]=(r*d-h*t)*w,e[8]=(u*t-r*l)*w,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,l,u,f){const d=Math.cos(l),h=Math.sin(l);return this.set(r*d,r*h,-r*(d*u+h*f)+u+e,-o*h,o*d,-o*(-h*u+d*f)+f+t,0,0,1),this}scale(e,t){return Eu("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(If.makeScale(e,t)),this}rotate(e){return Eu("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(If.makeRotation(-e)),this}translate(e,t){return Eu("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(If.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Nh.prototype.isMatrix3=!0;let St=Nh;const If=new St,hg=new St().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pg=new St().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ay(){const s={enabled:!0,workingColorSpace:bu,spaces:{},convert:function(o,l,u){return this.enabled===!1||l===u||!l||!u||(this.spaces[l].transfer===Vt&&(o.r=cr(o.r),o.g=cr(o.g),o.b=cr(o.b)),this.spaces[l].primaries!==this.spaces[u].primaries&&(o.applyMatrix3(this.spaces[l].toXYZ),o.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===Vt&&(o.r=uo(o.r),o.g=uo(o.g),o.b=uo(o.b))),o},workingToColorSpace:function(o,l){return this.convert(o,this.workingColorSpace,l)},colorSpaceToWorking:function(o,l){return this.convert(o,l,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Br?Pu:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,l=this.workingColorSpace){return o.fromArray(this.spaces[l].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,l,u){return o.copy(this.spaces[u].fromXYZ).multiply(this.spaces[l].toXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[bu]:{primaries:e,whitePoint:r,transfer:Pu,toXYZ:hg,fromXYZ:pg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:si},outputColorSpaceConfig:{drawingBufferColorSpace:si}},[si]:{primaries:e,whitePoint:r,transfer:Vt,toXYZ:hg,fromXYZ:pg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:si}}}),s}const Nt=Ay();function cr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function uo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Gs;class Ry{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Gs===void 0&&(Gs=Lu("canvas")),Gs.width=e.width,Gs.height=e.height;const o=Gs.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),r=Gs}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Lu("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),l=o.data;for(let u=0;u<l.length;u++)l[u]=cr(l[u]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(cr(t[r]/255)*255):t[r]=cr(t[r]);return{data:t,width:e.width,height:e.height}}else return ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Cy=0;class mh{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cy++}),this.uuid=hr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let u=0,f=o.length;u<f;u++)o[u].isDataTexture?l.push(Uf(o[u].image)):l.push(Uf(o[u]))}else l=Uf(o);r.url=l}return t||(e.images[this.uuid]=r),r}}function Uf(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ry.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ft("Texture: Unable to serialize Texture."),{})}let by=0;const Ff=new X;class zn extends ps{constructor(e=zn.DEFAULT_IMAGE,t=zn.DEFAULT_MAPPING,r=lr,o=lr,l=Zn,u=zr,f=Gi,d=oi,h=zn.DEFAULT_ANISOTROPY,m=Br){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:by++}),this.uuid=hr(),this.name="",this.source=new mh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=l,this.minFilter=u,this.anisotropy=h,this.format=f,this.internalFormat=null,this.type=d,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ff).x}get height(){return this.source.getSize(Ff).y}get depth(){return this.source.getSize(Ff).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const r=e[t];if(r===void 0){ft(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){ft(`Texture.setValues(): property '${t}' does not exist.`);continue}o&&r&&o.isVector2&&r.isVector2||o&&r&&o.isVector3&&r.isVector3||o&&r&&o.isMatrix3&&r.isMatrix3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==B0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gd:e.x=e.x-Math.floor(e.x);break;case lr:e.x=e.x<0?0:1;break;case vd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gd:e.y=e.y-Math.floor(e.y);break;case lr:e.y=e.y<0?0:1;break;case vd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=B0;zn.DEFAULT_ANISOTROPY=1;const Dh=class Dh{constructor(e=0,t=0,r=0,o=1){this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*o+u[12]*l,this.y=u[1]*t+u[5]*r+u[9]*o+u[13]*l,this.z=u[2]*t+u[6]*r+u[10]*o+u[14]*l,this.w=u[3]*t+u[7]*r+u[11]*o+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,l;const d=e.elements,h=d[0],m=d[4],_=d[8],v=d[1],y=d[5],M=d[9],w=d[2],x=d[6],S=d[10];if(Math.abs(m-v)<.01&&Math.abs(_-w)<.01&&Math.abs(M-x)<.01){if(Math.abs(m+v)<.1&&Math.abs(_+w)<.1&&Math.abs(M+x)<.1&&Math.abs(h+y+S-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const N=(h+1)/2,C=(y+1)/2,U=(S+1)/2,I=(m+v)/4,E=(_+w)/4,b=(M+x)/4;return N>C&&N>U?N<.01?(r=0,o=.707106781,l=.707106781):(r=Math.sqrt(N),o=I/r,l=E/r):C>U?C<.01?(r=.707106781,o=0,l=.707106781):(o=Math.sqrt(C),r=I/o,l=b/o):U<.01?(r=.707106781,o=.707106781,l=0):(l=Math.sqrt(U),r=E/l,o=b/l),this.set(r,o,l,t),this}let L=Math.sqrt((x-M)*(x-M)+(_-w)*(_-w)+(v-m)*(v-m));return Math.abs(L)<.001&&(L=1),this.x=(x-M)/L,this.y=(_-w)/L,this.z=(v-m)/L,this.w=Math.acos((h+y+S-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this.w=bt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this.w=bt(this.w,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(bt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Dh.prototype.isVector4=!0;let tn=Dh;class Py extends ps{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new tn(0,0,e,t),this.scissorTest=!1,this.viewport=new tn(0,0,e,t),this.textures=[];const o=r.count;for(let l=0;l<o;l++)this.textures[l]=new zn({width:e,height:t,depth:r.depth}),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Zn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=r,this.textures[o].isData3DTexture!==!0&&(this.textures[o].isArrayTexture=this.textures[o].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new mh(o)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Wi extends Py{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class J0 extends zn{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=lr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ly extends zn{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=lr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const ku=class ku{constructor(e,t,r,o,l,u,f,d,h,m,_,v,y,M,w,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,f,d,h,m,_,v,y,M,w,x)}set(e,t,r,o,l,u,f,d,h,m,_,v,y,M,w,x){const S=this.elements;return S[0]=e,S[4]=t,S[8]=r,S[12]=o,S[1]=l,S[5]=u,S[9]=f,S[13]=d,S[2]=h,S[6]=m,S[10]=_,S[14]=v,S[3]=y,S[7]=M,S[11]=w,S[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ku().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,r=e.elements,o=1/Vs.setFromMatrixColumn(e,0).length(),l=1/Vs.setFromMatrixColumn(e,1).length(),u=1/Vs.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,l=e.z,u=Math.cos(r),f=Math.sin(r),d=Math.cos(o),h=Math.sin(o),m=Math.cos(l),_=Math.sin(l);if(e.order==="XYZ"){const v=u*m,y=u*_,M=f*m,w=f*_;t[0]=d*m,t[4]=-d*_,t[8]=h,t[1]=y+M*h,t[5]=v-w*h,t[9]=-f*d,t[2]=w-v*h,t[6]=M+y*h,t[10]=u*d}else if(e.order==="YXZ"){const v=d*m,y=d*_,M=h*m,w=h*_;t[0]=v+w*f,t[4]=M*f-y,t[8]=u*h,t[1]=u*_,t[5]=u*m,t[9]=-f,t[2]=y*f-M,t[6]=w+v*f,t[10]=u*d}else if(e.order==="ZXY"){const v=d*m,y=d*_,M=h*m,w=h*_;t[0]=v-w*f,t[4]=-u*_,t[8]=M+y*f,t[1]=y+M*f,t[5]=u*m,t[9]=w-v*f,t[2]=-u*h,t[6]=f,t[10]=u*d}else if(e.order==="ZYX"){const v=u*m,y=u*_,M=f*m,w=f*_;t[0]=d*m,t[4]=M*h-y,t[8]=v*h+w,t[1]=d*_,t[5]=w*h+v,t[9]=y*h-M,t[2]=-h,t[6]=f*d,t[10]=u*d}else if(e.order==="YZX"){const v=u*d,y=u*h,M=f*d,w=f*h;t[0]=d*m,t[4]=w-v*_,t[8]=M*_+y,t[1]=_,t[5]=u*m,t[9]=-f*m,t[2]=-h*m,t[6]=y*_+M,t[10]=v-w*_}else if(e.order==="XZY"){const v=u*d,y=u*h,M=f*d,w=f*h;t[0]=d*m,t[4]=-_,t[8]=h*m,t[1]=v*_+w,t[5]=u*m,t[9]=y*_-M,t[2]=M*_-y,t[6]=f*m,t[10]=w*_+v}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ny,e,Dy)}lookAt(e,t,r){const o=this.elements;return ii.subVectors(e,t),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),Nr.crossVectors(r,ii),Nr.lengthSq()===0&&(Math.abs(r.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),Nr.crossVectors(r,ii)),Nr.normalize(),zl.crossVectors(ii,Nr),o[0]=Nr.x,o[4]=zl.x,o[8]=ii.x,o[1]=Nr.y,o[5]=zl.y,o[9]=ii.y,o[2]=Nr.z,o[6]=zl.z,o[10]=ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],f=r[4],d=r[8],h=r[12],m=r[1],_=r[5],v=r[9],y=r[13],M=r[2],w=r[6],x=r[10],S=r[14],L=r[3],N=r[7],C=r[11],U=r[15],I=o[0],E=o[4],b=o[8],$=o[12],B=o[1],H=o[5],Z=o[9],ae=o[13],z=o[2],te=o[6],ce=o[10],W=o[14],ee=o[3],Y=o[7],Q=o[11],P=o[15];return l[0]=u*I+f*B+d*z+h*ee,l[4]=u*E+f*H+d*te+h*Y,l[8]=u*b+f*Z+d*ce+h*Q,l[12]=u*$+f*ae+d*W+h*P,l[1]=m*I+_*B+v*z+y*ee,l[5]=m*E+_*H+v*te+y*Y,l[9]=m*b+_*Z+v*ce+y*Q,l[13]=m*$+_*ae+v*W+y*P,l[2]=M*I+w*B+x*z+S*ee,l[6]=M*E+w*H+x*te+S*Y,l[10]=M*b+w*Z+x*ce+S*Q,l[14]=M*$+w*ae+x*W+S*P,l[3]=L*I+N*B+C*z+U*ee,l[7]=L*E+N*H+C*te+U*Y,l[11]=L*b+N*Z+C*ce+U*Q,l[15]=L*$+N*ae+C*W+U*P,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[12],u=e[1],f=e[5],d=e[9],h=e[13],m=e[2],_=e[6],v=e[10],y=e[14],M=e[3],w=e[7],x=e[11],S=e[15],L=d*y-h*v,N=f*y-h*_,C=f*v-d*_,U=u*y-h*m,I=u*v-d*m,E=u*_-f*m;return t*(w*L-x*N+S*C)-r*(M*L-x*U+S*I)+o*(M*N-w*U+S*E)-l*(M*C-w*I+x*E)}determinantAffine(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[1],u=e[5],f=e[9],d=e[2],h=e[6],m=e[10];return t*(u*m-f*h)-r*(l*m-f*d)+o*(l*h-u*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],f=e[5],d=e[6],h=e[7],m=e[8],_=e[9],v=e[10],y=e[11],M=e[12],w=e[13],x=e[14],S=e[15],L=t*f-r*u,N=t*d-o*u,C=t*h-l*u,U=r*d-o*f,I=r*h-l*f,E=o*h-l*d,b=m*w-_*M,$=m*x-v*M,B=m*S-y*M,H=_*x-v*w,Z=_*S-y*w,ae=v*S-y*x,z=L*ae-N*Z+C*H+U*B-I*$+E*b;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const te=1/z;return e[0]=(f*ae-d*Z+h*H)*te,e[1]=(o*Z-r*ae-l*H)*te,e[2]=(w*E-x*I+S*U)*te,e[3]=(v*I-_*E-y*U)*te,e[4]=(d*B-u*ae-h*$)*te,e[5]=(t*ae-o*B+l*$)*te,e[6]=(x*C-M*E-S*N)*te,e[7]=(m*E-v*C+y*N)*te,e[8]=(u*Z-f*B+h*b)*te,e[9]=(r*B-t*Z-l*b)*te,e[10]=(M*I-w*C+S*L)*te,e[11]=(_*C-m*I-y*L)*te,e[12]=(f*$-u*H-d*b)*te,e[13]=(t*H-r*$+o*b)*te,e[14]=(w*N-M*U-x*L)*te,e[15]=(m*U-_*N+v*L)*te,this}scale(e){const t=this.elements,r=e.x,o=e.y,l=e.z;return t[0]*=r,t[4]*=o,t[8]*=l,t[1]*=r,t[5]*=o,t[9]*=l,t[2]*=r,t[6]*=o,t[10]*=l,t[3]*=r,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),l=1-r,u=e.x,f=e.y,d=e.z,h=l*u,m=l*f;return this.set(h*u+r,h*f-o*d,h*d+o*f,0,h*f+o*d,m*f+r,m*d-o*u,0,h*d-o*f,m*d+o*u,l*d*d+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,l,u){return this.set(1,r,l,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,l=t._x,u=t._y,f=t._z,d=t._w,h=l+l,m=u+u,_=f+f,v=l*h,y=l*m,M=l*_,w=u*m,x=u*_,S=f*_,L=d*h,N=d*m,C=d*_,U=r.x,I=r.y,E=r.z;return o[0]=(1-(w+S))*U,o[1]=(y+C)*U,o[2]=(M-N)*U,o[3]=0,o[4]=(y-C)*I,o[5]=(1-(v+S))*I,o[6]=(x+L)*I,o[7]=0,o[8]=(M+N)*E,o[9]=(x-L)*E,o[10]=(1-(v+w))*E,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;e.x=o[12],e.y=o[13],e.z=o[14];const l=this.determinantAffine();if(l===0)return r.set(1,1,1),t.identity(),this;let u=Vs.set(o[0],o[1],o[2]).length();const f=Vs.set(o[4],o[5],o[6]).length(),d=Vs.set(o[8],o[9],o[10]).length();l<0&&(u=-u),wi.copy(this);const h=1/u,m=1/f,_=1/d;return wi.elements[0]*=h,wi.elements[1]*=h,wi.elements[2]*=h,wi.elements[4]*=m,wi.elements[5]*=m,wi.elements[6]*=m,wi.elements[8]*=_,wi.elements[9]*=_,wi.elements[10]*=_,t.setFromRotationMatrix(wi),r.x=u,r.y=f,r.z=d,this}makePerspective(e,t,r,o,l,u,f=bi,d=!1){const h=this.elements,m=2*l/(t-e),_=2*l/(r-o),v=(t+e)/(t-e),y=(r+o)/(r-o);let M,w;if(d)M=l/(u-l),w=u*l/(u-l);else if(f===bi)M=-(u+l)/(u-l),w=-2*u*l/(u-l);else if(f===Ea)M=-u/(u-l),w=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+f);return h[0]=m,h[4]=0,h[8]=v,h[12]=0,h[1]=0,h[5]=_,h[9]=y,h[13]=0,h[2]=0,h[6]=0,h[10]=M,h[14]=w,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,r,o,l,u,f=bi,d=!1){const h=this.elements,m=2/(t-e),_=2/(r-o),v=-(t+e)/(t-e),y=-(r+o)/(r-o);let M,w;if(d)M=1/(u-l),w=u/(u-l);else if(f===bi)M=-2/(u-l),w=-(u+l)/(u-l);else if(f===Ea)M=-1/(u-l),w=-l/(u-l);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+f);return h[0]=m,h[4]=0,h[8]=0,h[12]=v,h[1]=0,h[5]=_,h[9]=0,h[13]=y,h[2]=0,h[6]=0,h[10]=M,h[14]=w,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}};ku.prototype.isMatrix4=!0;let Ht=ku;const Vs=new X,wi=new Ht,Ny=new X(0,0,0),Dy=new X(1,1,1),Nr=new X,zl=new X,ii=new X,mg=new Ht,gg=new go;class Gr{constructor(e=0,t=0,r=0,o=Gr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,l=o[0],u=o[4],f=o[8],d=o[1],h=o[5],m=o[9],_=o[2],v=o[6],y=o[10];switch(t){case"XYZ":this._y=Math.asin(bt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-m,y),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(v,h),this._z=0);break;case"YXZ":this._x=Math.asin(-bt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(f,y),this._z=Math.atan2(d,h)):(this._y=Math.atan2(-_,l),this._z=0);break;case"ZXY":this._x=Math.asin(bt(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-_,y),this._z=Math.atan2(-u,h)):(this._y=0,this._z=Math.atan2(d,l));break;case"ZYX":this._y=Math.asin(-bt(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(v,y),this._z=Math.atan2(d,l)):(this._x=0,this._z=Math.atan2(-u,h));break;case"YZX":this._z=Math.asin(bt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-m,h),this._y=Math.atan2(-_,l)):(this._x=0,this._y=Math.atan2(f,y));break;case"XZY":this._z=Math.asin(-bt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(v,h),this._y=Math.atan2(f,l)):(this._x=Math.atan2(-m,y),this._y=0);break;default:ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return mg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mg,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gg.setFromEuler(this),this.setFromQuaternion(gg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gr.DEFAULT_ORDER="XYZ";class gh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Iy=0;const vg=new X,Ws=new go,nr=new Ht,kl=new X,ea=new X,Uy=new X,Fy=new go,_g=new X(1,0,0),xg=new X(0,1,0),yg=new X(0,0,1),Sg={type:"added"},Oy={type:"removed"},Xs={type:"childadded",child:null},Of={type:"childremoved",child:null};class mn extends ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Iy++}),this.uuid=hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=mn.DEFAULT_UP.clone();const e=new X,t=new Gr,r=new go,o=new X(1,1,1);function l(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Ht},normalMatrix:{value:new St}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=mn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.premultiply(Ws),this}rotateX(e){return this.rotateOnAxis(_g,e)}rotateY(e){return this.rotateOnAxis(xg,e)}rotateZ(e){return this.rotateOnAxis(yg,e)}translateOnAxis(e,t){return vg.copy(e).applyQuaternion(this.quaternion),this.position.add(vg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_g,e)}translateY(e){return this.translateOnAxis(xg,e)}translateZ(e){return this.translateOnAxis(yg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(nr.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?kl.copy(e):kl.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nr.lookAt(ea,kl,this.up):nr.lookAt(kl,ea,this.up),this.quaternion.setFromRotationMatrix(nr),o&&(nr.extractRotation(o.matrixWorld),Ws.setFromRotationMatrix(nr),this.quaternion.premultiply(Ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sg),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null):Dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Oy),Of.child=e,this.dispatchEvent(Of),Of.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),nr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),nr.multiply(e.parent.matrixWorld)),e.applyMatrix4(nr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sg),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,e,Uy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,Fy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,r=e.y,o=e.z,l=this.matrix.elements;l[12]+=t-l[0]*t-l[4]*r-l[8]*o,l[13]+=r-l[1]*t-l[5]*r-l[9]*o,l[14]+=o-l[2]*t-l[6]*r-l[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t,r=!1){const o=this.parent;if(e===!0&&o!==null&&o.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),t===!0){const l=this.children;for(let u=0,f=l.length;u<f;u++)l[u].updateWorldMatrix(!1,!0,r)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(f=>({...f,boundingBox:f.boundingBox?f.boundingBox.toJSON():void 0,boundingSphere:f.boundingSphere?f.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(f=>({...f})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function l(f,d){return f[d.uuid]===void 0&&(f[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const f=this.geometry.parameters;if(f!==void 0&&f.shapes!==void 0){const d=f.shapes;if(Array.isArray(d))for(let h=0,m=d.length;h<m;h++){const _=d[h];l(e.shapes,_)}else l(e.shapes,d)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const f=[];for(let d=0,h=this.material.length;d<h;d++)f.push(l(e.materials,this.material[d]));o.material=f}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let f=0;f<this.children.length;f++)o.children.push(this.children[f].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let f=0;f<this.animations.length;f++){const d=this.animations[f];o.animations.push(l(e.animations,d))}}if(t){const f=u(e.geometries),d=u(e.materials),h=u(e.textures),m=u(e.images),_=u(e.shapes),v=u(e.skeletons),y=u(e.animations),M=u(e.nodes);f.length>0&&(r.geometries=f),d.length>0&&(r.materials=d),h.length>0&&(r.textures=h),m.length>0&&(r.images=m),_.length>0&&(r.shapes=_),v.length>0&&(r.skeletons=v),y.length>0&&(r.animations=y),M.length>0&&(r.nodes=M)}return r.object=o,r;function u(f){const d=[];for(const h in f){const m=f[h];delete m.metadata,d.push(m)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}mn.DEFAULT_UP=new X(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class fn extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const By={type:"move"};class Bf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,l=null,u=null;const f=this._targetRay,d=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){u=!0;for(const w of e.hand.values()){const x=t.getJointPose(w,r),S=this._getHandJoint(h,w);x!==null&&(S.matrix.fromArray(x.transform.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=x.radius),S.visible=x!==null}const m=h.joints["index-finger-tip"],_=h.joints["thumb-tip"],v=m.position.distanceTo(_.position),y=.02,M=.005;h.inputState.pinching&&v>y+M?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&v<=y-M&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,d.eventsEnabled&&d.dispatchEvent({type:"gripUpdated",data:e,target:this})));f!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&l!==null&&(o=l),o!==null&&(f.matrix.fromArray(o.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,o.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(o.linearVelocity)):f.hasLinearVelocity=!1,o.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(o.angularVelocity)):f.hasAngularVelocity=!1,this.dispatchEvent(By)))}return f!==null&&(f.visible=o!==null),d!==null&&(d.visible=l!==null),h!==null&&(h.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new fn;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const Q0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dr={h:0,s:0,l:0},Hl={h:0,s:0,l:0};function zf(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Xe{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=si){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Nt.colorSpaceToWorking(this,t),this}setRGB(e,t,r,o=Nt.workingColorSpace){return this.r=e,this.g=t,this.b=r,Nt.colorSpaceToWorking(this,o),this}setHSL(e,t,r,o=Nt.workingColorSpace){if(e=dh(e,1),t=bt(t,0,1),r=bt(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,u=2*r-l;this.r=zf(u,l,e+1/3),this.g=zf(u,l,e),this.b=zf(u,l,e-1/3)}return Nt.colorSpaceToWorking(this,o),this}setStyle(e,t=si){function r(l){l!==void 0&&parseFloat(l)<1&&ft("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=o[1],f=o[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return r(l[4]),this.setRGB(Math.min(100,parseFloat(l[1]))/100,Math.min(100,parseFloat(l[2]))/100,Math.min(100,parseFloat(l[3]))/100,t);break;case"hsl":case"hsla":if(l=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:ft("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);ft("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=si){const r=Q0[e.toLowerCase()];return r!==void 0?this.setHex(r,t):ft("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}copyLinearToSRGB(e){return this.r=uo(e.r),this.g=uo(e.g),this.b=uo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=si){return Nt.workingToColorSpace(Bn.copy(this),e),Math.round(bt(Bn.r*255,0,255))*65536+Math.round(bt(Bn.g*255,0,255))*256+Math.round(bt(Bn.b*255,0,255))}getHexString(e=si){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Nt.workingColorSpace){Nt.workingToColorSpace(Bn.copy(this),t);const r=Bn.r,o=Bn.g,l=Bn.b,u=Math.max(r,o,l),f=Math.min(r,o,l);let d,h;const m=(f+u)/2;if(f===u)d=0,h=0;else{const _=u-f;switch(h=m<=.5?_/(u+f):_/(2-u-f),u){case r:d=(o-l)/_+(o<l?6:0);break;case o:d=(l-r)/_+2;break;case l:d=(r-o)/_+4;break}d/=6}return e.h=d,e.s=h,e.l=m,e}getRGB(e,t=Nt.workingColorSpace){return Nt.workingToColorSpace(Bn.copy(this),t),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=si){Nt.workingToColorSpace(Bn.copy(this),e);const t=Bn.r,r=Bn.g,o=Bn.b;return e!==si?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(Dr),this.setHSL(Dr.h+e,Dr.s+t,Dr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Dr),e.getHSL(Hl);const r=ga(Dr.h,Hl.h,t),o=ga(Dr.s,Hl.s,t),l=ga(Dr.l,Hl.l,t);return this.setHSL(r,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*o,this.g=l[1]*t+l[4]*r+l[7]*o,this.b=l[2]*t+l[5]*r+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bn=new Xe;Xe.NAMES=Q0;class Du{constructor(e,t=1,r=1e3){this.isFog=!0,this.name="",this.color=new Xe(e),this.near=t,this.far=r}clone(){return new Du(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class zy extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gr,this.environmentIntensity=1,this.environmentRotation=new Gr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ti=new X,ir=new X,kf=new X,rr=new X,qs=new X,Ys=new X,Mg=new X,Hf=new X,Gf=new X,Vf=new X,Wf=new tn,Xf=new tn,qf=new tn;class gi{constructor(e=new X,t=new X,r=new X){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),Ti.subVectors(e,t),o.cross(Ti);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,r,o,l){Ti.subVectors(o,t),ir.subVectors(r,t),kf.subVectors(e,t);const u=Ti.dot(Ti),f=Ti.dot(ir),d=Ti.dot(kf),h=ir.dot(ir),m=ir.dot(kf),_=u*h-f*f;if(_===0)return l.set(0,0,0),null;const v=1/_,y=(h*d-f*m)*v,M=(u*m-f*d)*v;return l.set(1-y-M,M,y)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,rr)===null?!1:rr.x>=0&&rr.y>=0&&rr.x+rr.y<=1}static getInterpolation(e,t,r,o,l,u,f,d){return this.getBarycoord(e,t,r,o,rr)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(l,rr.x),d.addScaledVector(u,rr.y),d.addScaledVector(f,rr.z),d)}static getInterpolatedAttribute(e,t,r,o,l,u){return Wf.setScalar(0),Xf.setScalar(0),qf.setScalar(0),Wf.fromBufferAttribute(e,t),Xf.fromBufferAttribute(e,r),qf.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(Wf,l.x),u.addScaledVector(Xf,l.y),u.addScaledVector(qf,l.z),u}static isFrontFacing(e,t,r,o){return Ti.subVectors(r,t),ir.subVectors(e,t),Ti.cross(ir).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),ir.subVectors(this.a,this.b),Ti.cross(ir).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return gi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return gi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,l){return gi.getInterpolation(e,this.a,this.b,this.c,t,r,o,l)}containsPoint(e){return gi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return gi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,l=this.c;let u,f;qs.subVectors(o,r),Ys.subVectors(l,r),Hf.subVectors(e,r);const d=qs.dot(Hf),h=Ys.dot(Hf);if(d<=0&&h<=0)return t.copy(r);Gf.subVectors(e,o);const m=qs.dot(Gf),_=Ys.dot(Gf);if(m>=0&&_<=m)return t.copy(o);const v=d*_-m*h;if(v<=0&&d>=0&&m<=0&&d-m>0)return u=d/(d-m),t.copy(r).addScaledVector(qs,u);Vf.subVectors(e,l);const y=qs.dot(Vf),M=Ys.dot(Vf);if(M>=0&&y<=M)return t.copy(l);const w=y*h-d*M;if(w<=0&&h>=0&&M<=0)return f=h/(h-M),t.copy(r).addScaledVector(Ys,f);const x=m*M-y*_;if(x<=0&&_-m>=0&&y-M>=0)return Mg.subVectors(l,o),f=(_-m)/(_-m+(y-M)),t.copy(o).addScaledVector(Mg,f);const S=1/(x+w+v);return u=w*S,f=v*S,t.copy(r).addScaledVector(qs,u).addScaledVector(Ys,f)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Vr{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(Ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(Ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=Ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let u=0,f=l.count;u<f;u++)e.isMesh===!0?e.getVertexPosition(u,Ai):Ai.fromBufferAttribute(l,u),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Gl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Gl.copy(r.boundingBox)),Gl.applyMatrix4(e.matrixWorld),this.union(Gl)}const o=e.children;for(let l=0,u=o.length;l<u;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ta),Vl.subVectors(this.max,ta),$s.subVectors(e.a,ta),Ks.subVectors(e.b,ta),Zs.subVectors(e.c,ta),Ir.subVectors(Ks,$s),Ur.subVectors(Zs,Ks),ss.subVectors($s,Zs);let t=[0,-Ir.z,Ir.y,0,-Ur.z,Ur.y,0,-ss.z,ss.y,Ir.z,0,-Ir.x,Ur.z,0,-Ur.x,ss.z,0,-ss.x,-Ir.y,Ir.x,0,-Ur.y,Ur.x,0,-ss.y,ss.x,0];return!Yf(t,$s,Ks,Zs,Vl)||(t=[1,0,0,0,1,0,0,0,1],!Yf(t,$s,Ks,Zs,Vl))?!1:(Wl.crossVectors(Ir,Ur),t=[Wl.x,Wl.y,Wl.z],Yf(t,$s,Ks,Zs,Vl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(sr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),sr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),sr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),sr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),sr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),sr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),sr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),sr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(sr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const sr=[new X,new X,new X,new X,new X,new X,new X,new X],Ai=new X,Gl=new Vr,$s=new X,Ks=new X,Zs=new X,Ir=new X,Ur=new X,ss=new X,ta=new X,Vl=new X,Wl=new X,os=new X;function Yf(s,e,t,r,o){for(let l=0,u=s.length-3;l<=u;l+=3){os.fromArray(s,l);const f=o.x*Math.abs(os.x)+o.y*Math.abs(os.y)+o.z*Math.abs(os.z),d=e.dot(os),h=t.dot(os),m=r.dot(os);if(Math.max(-Math.max(d,h,m),Math.min(d,h,m))>f)return!1}return!0}const cn=new X,Xl=new Fe;let ky=0;class dn extends ps{constructor(e,t,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ky++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=$0,this.updateRanges=[],this.gpuType=Ci,this.version=0,this._normalizationScale=e!==void 0?Gu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Xl.fromBufferAttribute(this,t),Xl.applyMatrix3(e),this.setXY(t,Xl.x,Xl.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,t,r){return this.normalized&&(r=this._normalize(r)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o),l=this._normalize(l)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):hh(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):ph(e,this.array)}}class j0 extends dn{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class ev extends dn{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class yn extends dn{constructor(e,t,r){super(new Float32Array(e),t,r)}}const Hy=new Vr,na=new X,$f=new X;class ms{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):Hy.setFromPoints(e).getCenter(r);let o=0;for(let l=0,u=e.length;l<u;l++)o=Math.max(o,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;na.subVectors(e,this.center);const t=na.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(na,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($f.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(na.copy(e.center).add($f)),this.expandByPoint(na.copy(e.center).sub($f))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Gy=0;const hi=new Ht,Kf=new mn,Js=new X,ri=new Vr,ia=new Vr,Rn=new X;class hn extends ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gy++}),this.uuid=hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ay(e)?ev:j0)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new St().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hi.makeRotationFromQuaternion(e),this.applyMatrix4(hi),this}rotateX(e){return hi.makeRotationX(e),this.applyMatrix4(hi),this}rotateY(e){return hi.makeRotationY(e),this.applyMatrix4(hi),this}rotateZ(e){return hi.makeRotationZ(e),this.applyMatrix4(hi),this}translate(e,t,r){return hi.makeTranslation(e,t,r),this.applyMatrix4(hi),this}scale(e,t,r){return hi.makeScale(e,t,r),this.applyMatrix4(hi),this}lookAt(e){return Kf.lookAt(e),Kf.updateMatrix(),this.applyMatrix4(Kf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,l=e.length;o<l;o++){const u=e[o];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new yn(r,3))}else{const r=Math.min(e.length,t.count);for(let o=0;o<r;o++){const l=e[o];t.setXYZ(o,l.x,l.y,l.z||0)}e.length>t.count&&ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];ri.setFromBufferAttribute(l),this.morphTargetsRelative?(Rn.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(Rn),Rn.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(Rn)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ms);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const r=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const f=t[l];ia.setFromBufferAttribute(f),this.morphTargetsRelative?(Rn.addVectors(ri.min,ia.min),ri.expandByPoint(Rn),Rn.addVectors(ri.max,ia.max),ri.expandByPoint(Rn)):(ri.expandByPoint(ia.min),ri.expandByPoint(ia.max))}ri.getCenter(r);let o=0;for(let l=0,u=e.count;l<u;l++)Rn.fromBufferAttribute(e,l),o=Math.max(o,r.distanceToSquared(Rn));if(t)for(let l=0,u=t.length;l<u;l++){const f=t[l],d=this.morphTargetsRelative;for(let h=0,m=f.count;h<m;h++)Rn.fromBufferAttribute(f,h),d&&(Js.fromBufferAttribute(e,h),Rn.add(Js)),o=Math.max(o,r.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&Dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,l=t.uv;let u=this.getAttribute("tangent");(u===void 0||u.count!==r.count)&&(u=new dn(new Float32Array(4*r.count),4),this.setAttribute("tangent",u));const f=[],d=[],h=new Uint8Array(r.count);for(let $=0;$<r.count;$++)f[$]=new X,d[$]=new X;const m=new X,_=new X,v=new X,y=new Fe,M=new Fe,w=new Fe,x=new X,S=new X;function L($,B,H){h[$]=h[B]=h[H]=1,m.fromBufferAttribute(r,$),_.fromBufferAttribute(r,B),v.fromBufferAttribute(r,H),y.fromBufferAttribute(l,$),M.fromBufferAttribute(l,B),w.fromBufferAttribute(l,H),_.sub(m),v.sub(m),M.sub(y),w.sub(y);const Z=1/(M.x*w.y-w.x*M.y);isFinite(Z)&&(x.copy(_).multiplyScalar(w.y).addScaledVector(v,-M.y).multiplyScalar(Z),S.copy(v).multiplyScalar(M.x).addScaledVector(_,-w.x).multiplyScalar(Z),f[$].add(x),f[B].add(x),f[H].add(x),d[$].add(S),d[B].add(S),d[H].add(S))}let N=this.groups;N.length===0&&(N=[{start:0,count:e.count}]);for(let $=0,B=N.length;$<B;++$){const H=N[$],Z=H.start,ae=H.count;for(let z=Z,te=Z+ae;z<te;z+=3)L(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const C=new X,U=new X,I=new X,E=new X;function b($){I.fromBufferAttribute(o,$),E.copy(I);const B=f[$];C.copy(B),C.sub(I.multiplyScalar(I.dot(B))).normalize(),U.crossVectors(E,B);const Z=U.dot(d[$])<0?-1:1;u.setXYZW($,C.x,C.y,C.z,Z)}for(let $=0,B=r.count;$<B;++$)h[$]&&b($);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==t.count)r=new dn(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let v=0,y=r.count;v<y;v++)r.setXYZ(v,0,0,0);const o=new X,l=new X,u=new X,f=new X,d=new X,h=new X,m=new X,_=new X;if(e)for(let v=0,y=e.count;v<y;v+=3){const M=e.getX(v+0),w=e.getX(v+1),x=e.getX(v+2);o.fromBufferAttribute(t,M),l.fromBufferAttribute(t,w),u.fromBufferAttribute(t,x),m.subVectors(u,l),_.subVectors(o,l),m.cross(_),f.fromBufferAttribute(r,M),d.fromBufferAttribute(r,w),h.fromBufferAttribute(r,x),f.add(m),d.add(m),h.add(m),r.setXYZ(M,f.x,f.y,f.z),r.setXYZ(w,d.x,d.y,d.z),r.setXYZ(x,h.x,h.y,h.z)}else for(let v=0,y=t.count;v<y;v+=3)o.fromBufferAttribute(t,v+0),l.fromBufferAttribute(t,v+1),u.fromBufferAttribute(t,v+2),m.subVectors(u,l),_.subVectors(o,l),m.cross(_),r.setXYZ(v+0,m.x,m.y,m.z),r.setXYZ(v+1,m.x,m.y,m.z),r.setXYZ(v+2,m.x,m.y,m.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)Rn.fromBufferAttribute(e,t),Rn.normalize(),e.setXYZ(t,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function e(f,d){const h=f.array,m=f.itemSize,_=f.normalized,v=new h.constructor(d.length*m);let y=0,M=0;for(let w=0,x=d.length;w<x;w++){f.isInterleavedBufferAttribute?y=d[w]*f.data.stride+f.offset:y=d[w]*m;for(let S=0;S<m;S++)v[M++]=h[y++]}return new dn(v,m,_)}if(this.index===null)return ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new hn,r=this.index.array,o=this.attributes;for(const f in o){const d=o[f],h=e(d,r);t.setAttribute(f,h)}const l=this.morphAttributes;for(const f in l){const d=[],h=l[f];for(let m=0,_=h.length;m<_;m++){const v=h[m],y=e(v,r);d.push(y)}t.morphAttributes[f]=d}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let f=0,d=u.length;f<d;f++){const h=u[f];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const d=this.parameters;for(const h in d)d[h]!==void 0&&(e[h]=d[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const d in r){const h=r[d];e.data.attributes[d]=h.toJSON(e.data)}const o={};let l=!1;for(const d in this.morphAttributes){const h=this.morphAttributes[d],m=[];for(let _=0,v=h.length;_<v;_++){const y=h[_];m.push(y.toJSON(e.data))}m.length>0&&(o[d]=m,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const f=this.boundingSphere;return f!==null&&(e.data.boundingSphere=f.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const o=e.attributes;for(const h in o){const m=o[h];this.setAttribute(h,m.clone(t))}const l=e.morphAttributes;for(const h in l){const m=[],_=l[h];for(let v=0,y=_.length;v<y;v++)m.push(_[v].clone(t));this.morphAttributes[h]=m}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let h=0,m=u.length;h<m;h++){const _=u[h];this.addGroup(_.start,_.count,_.materialIndex)}const f=e.boundingBox;f!==null&&(this.boundingBox=f.clone());const d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vy{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=$0,this.updateRanges=[],this.version=0,this.uuid=hr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,r){e*=this.stride,r*=t.stride;for(let o=0,l=this.stride;o<l;o++)this.array[e+o]=t.array[r+o];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Eg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const r=new this.array.constructor(e.arrayBuffers[t]),o=new this.constructor(r,this.stride);return o.setUsage(this.usage),o}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Eg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const r={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return r.usage=this.usage,r}}function Eg(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=hr()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const Gn=new X;class Iu{constructor(e,t,r,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=r,this.normalized=o,this._normalizationScale=e!==void 0?Gu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,r=this.data.count;t<r;t++)Gn.fromBufferAttribute(this,t),Gn.applyMatrix4(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Gn.fromBufferAttribute(this,t),Gn.applyNormalMatrix(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Gn.fromBufferAttribute(this,t),Gn.transformDirection(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}getComponent(e,t){let r=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,t,r){return this.normalized&&(r=this._normalize(r)),this.data.array[e*this.data.stride+this.offset+t]=r,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=r,this}setXYZ(e,t,r,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o),l=this._normalize(l)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=o,this.data.array[e+3]=l,this}clone(e){if(e===void 0){Nu("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const o=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[o+l])}return new dn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Iu(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Nu("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const o=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[o+l])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):hh(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):ph(e,this.data.array)}}const Zf=new X,Wy=new X,Xy=new St;class Or{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=Zf.subVectors(r,t).cross(Wy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,r=!0){const o=e.delta(Zf),l=this.normal.dot(o);if(l===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/l;return r===!0&&(u<0||u>1)?null:t.copy(e.start).addScaledVector(o,u)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||Xy.getNormalMatrix(e),o=this.coplanarPoint(Zf).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let qy=0;class Wr extends ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qy++}),this.uuid=hr(),this.name="",this.type="Material",this.blending=pa,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=b0,this.blendDst=P0,this.blendEquation=ao,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=ya,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ty,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Nf,this.stencilZFail=Nf,this.stencilZPass=Nf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){ft(`Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){ft(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector2&&r&&r.isVector2||o&&o.isEuler&&r&&r.isEuler||o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(l=>l.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(l){const u=[];for(const f in l){const d=l[f];delete d.metadata,u.push(d)}return u}if(t){const l=o(e.textures),u=o(e.images);l.length>0&&(r.textures=l),u.length>0&&(r.images=u)}return r}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new Or().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new Fe().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let l=0;l!==o;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class vh extends Wr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Qs;const ra=new X,js=new X,eo=new X,to=new Fe,sa=new Fe,tv=new Ht,ql=new X,oa=new X,Yl=new X,wg=new Fe,Jf=new Fe,Tg=new Fe;class wu extends mn{constructor(e=new vh){if(super(),this.isSprite=!0,this.type="Sprite",Qs===void 0){Qs=new hn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new Vy(t,5);Qs.setIndex([0,1,2,0,2,3]),Qs.setAttribute("position",new Iu(r,3,0,!1)),Qs.setAttribute("uv",new Iu(r,2,3,!1))}this.geometry=Qs,this.material=e,this.center=new Fe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Dt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),js.setFromMatrixScale(this.matrixWorld),tv.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),eo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&js.multiplyScalar(-eo.z);const r=this.material.rotation;let o,l;r!==0&&(l=Math.cos(r),o=Math.sin(r));const u=this.center;$l(ql.set(-.5,-.5,0),eo,u,js,o,l),$l(oa.set(.5,-.5,0),eo,u,js,o,l),$l(Yl.set(.5,.5,0),eo,u,js,o,l),wg.set(0,0),Jf.set(1,0),Tg.set(1,1);let f=e.ray.intersectTriangle(ql,oa,Yl,!1,ra);if(f===null&&($l(oa.set(-.5,.5,0),eo,u,js,o,l),Jf.set(0,1),f=e.ray.intersectTriangle(ql,Yl,oa,!1,ra),f===null))return;const d=e.ray.origin.distanceTo(ra);d<e.near||d>e.far||t.push({distance:d,point:ra.clone(),uv:gi.getInterpolation(ra,ql,oa,Yl,wg,Jf,Tg,new Fe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function $l(s,e,t,r,o,l){to.subVectors(s,t).addScalar(.5).multiply(r),o!==void 0?(sa.x=l*to.x-o*to.y,sa.y=o*to.x+l*to.y):sa.copy(to),s.copy(e),s.x+=sa.x,s.y+=sa.y,s.applyMatrix4(tv)}const or=new X,Qf=new X,Kl=new X,Zl=new X;class Vu{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,or)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=or.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(or.copy(this.origin).addScaledVector(this.direction,t),or.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){Qf.copy(e).add(t).multiplyScalar(.5),Kl.copy(t).sub(e).normalize(),Zl.copy(this.origin).sub(Qf);const l=e.distanceTo(t)*.5,u=-this.direction.dot(Kl),f=Zl.dot(this.direction),d=-Zl.dot(Kl),h=Zl.lengthSq(),m=Math.abs(1-u*u);let _,v,y,M;if(m>0)if(_=u*d-f,v=u*f-d,M=l*m,_>=0)if(v>=-M)if(v<=M){const w=1/m;_*=w,v*=w,y=_*(_+u*v+2*f)+v*(u*_+v+2*d)+h}else v=l,_=Math.max(0,-(u*v+f)),y=-_*_+v*(v+2*d)+h;else v=-l,_=Math.max(0,-(u*v+f)),y=-_*_+v*(v+2*d)+h;else v<=-M?(_=Math.max(0,-(-u*l+f)),v=_>0?-l:Math.min(Math.max(-l,-d),l),y=-_*_+v*(v+2*d)+h):v<=M?(_=0,v=Math.min(Math.max(-l,-d),l),y=v*(v+2*d)+h):(_=Math.max(0,-(u*l+f)),v=_>0?l:Math.min(Math.max(-l,-d),l),y=-_*_+v*(v+2*d)+h);else v=u>0?-l:l,_=Math.max(0,-(u*v+f)),y=-_*_+v*(v+2*d)+h;return r&&r.copy(this.origin).addScaledVector(this.direction,_),o&&o.copy(Qf).addScaledVector(Kl,v),y}intersectSphere(e,t){if(e.radius<0)return null;or.subVectors(e.center,this.origin);const r=or.dot(this.direction),o=or.dot(or)-r*r,l=e.radius*e.radius;if(o>l)return null;const u=Math.sqrt(l-o),f=r-u,d=r+u;return d<0?null:f<0?this.at(d,t):this.at(f,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,l,u,f,d;const h=1/this.direction.x,m=1/this.direction.y,_=1/this.direction.z,v=this.origin;return h>=0?(r=(e.min.x-v.x)*h,o=(e.max.x-v.x)*h):(r=(e.max.x-v.x)*h,o=(e.min.x-v.x)*h),m>=0?(l=(e.min.y-v.y)*m,u=(e.max.y-v.y)*m):(l=(e.max.y-v.y)*m,u=(e.min.y-v.y)*m),r>u||l>o||((l>r||isNaN(r))&&(r=l),(u<o||isNaN(o))&&(o=u),_>=0?(f=(e.min.z-v.z)*_,d=(e.max.z-v.z)*_):(f=(e.max.z-v.z)*_,d=(e.min.z-v.z)*_),r>d||f>o)||((f>r||r!==r)&&(r=f),(d<o||o!==o)&&(o=d),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,or)!==null}intersectTriangle(e,t,r,o,l){const u=this.origin,f=this.direction,d=f.x,h=f.y,m=f.z,_=e.x-u.x,v=e.y-u.y,y=e.z-u.z,M=t.x-u.x,w=t.y-u.y,x=t.z-u.z,S=r.x-u.x,L=r.y-u.y,N=r.z-u.z,C=Math.abs(d),U=Math.abs(h),I=Math.abs(m);let E,b,$,B,H,Z,ae,z,te,ce,W,ee;if(C>=U&&C>=I?($=d,Z=_,te=M,ee=S,d>=0?(E=h,b=m,B=v,H=y,ae=w,z=x,ce=L,W=N):(E=m,b=h,B=y,H=v,ae=x,z=w,ce=N,W=L)):U>=I?($=h,Z=v,te=w,ee=L,h>=0?(E=m,b=d,B=y,H=_,ae=x,z=M,ce=N,W=S):(E=d,b=m,B=_,H=y,ae=M,z=x,ce=S,W=N)):($=m,Z=y,te=x,ee=N,m>=0?(E=d,b=h,B=_,H=v,ae=M,z=w,ce=S,W=L):(E=h,b=d,B=v,H=_,ae=w,z=M,ce=L,W=S)),$===0)return null;const Y=E/$,Q=b/$,P=1/$,J=B-Y*Z,_e=H-Q*Z,q=ae-Y*te,ne=z-Q*te,xe=ce-Y*ee,ze=W-Q*ee,me=xe*ne-ze*q,Pe=J*ze-_e*xe,Et=q*_e-ne*J;if(o){if(me<0||Pe<0||Et<0)return null}else if((me<0||Pe<0||Et<0)&&(me>0||Pe>0||Et>0))return null;const ut=me+Pe+Et;if(ut===0)return null;const mt=P*(me*Z+Pe*te+Et*ee);return(ut>0?mt<0:mt>0)?null:this.at(mt/ut,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _h extends Wr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gr,this.combine=L0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ag=new Ht,as=new Vu,Jl=new ms,Rg=new X,Ql=new X,jl=new X,eu=new X,jf=new X,tu=new X,Cg=new X,nu=new X;class pn extends mn{constructor(e=new hn,t=new _h){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const f=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=l}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,l=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const f=this.morphTargetInfluences;if(l&&f){tu.set(0,0,0);for(let d=0,h=l.length;d<h;d++){const m=f[d],_=l[d];m!==0&&(jf.fromBufferAttribute(_,e),u?tu.addScaledVector(jf,m):tu.addScaledVector(jf.sub(t),m))}t.add(tu)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const r=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Jl.copy(r.boundingSphere),Jl.applyMatrix4(l),as.copy(e.ray).recast(e.near),!(Jl.containsPoint(as.origin)===!1&&(as.intersectSphere(Jl,Rg)===null||as.origin.distanceToSquared(Rg)>(e.far-e.near)**2))&&(Ag.copy(l).invert(),as.copy(e.ray).applyMatrix4(Ag),!(r.boundingBox!==null&&as.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,as)))}_computeIntersections(e,t,r){let o;const l=this.geometry,u=this.material,f=l.index,d=l.attributes.position,h=l.attributes.uv,m=l.attributes.uv1,_=l.attributes.normal,v=l.groups,y=l.drawRange;if(f!==null)if(Array.isArray(u))for(let M=0,w=v.length;M<w;M++){const x=v[M],S=u[x.materialIndex],L=Math.max(x.start,y.start),N=Math.min(f.count,Math.min(x.start+x.count,y.start+y.count));for(let C=L,U=N;C<U;C+=3){const I=f.getX(C),E=f.getX(C+1),b=f.getX(C+2);o=iu(this,S,e,r,h,m,_,I,E,b),o&&(o.faceIndex=Math.floor(C/3),o.face.materialIndex=x.materialIndex,t.push(o))}}else{const M=Math.max(0,y.start),w=Math.min(f.count,y.start+y.count);for(let x=M,S=w;x<S;x+=3){const L=f.getX(x),N=f.getX(x+1),C=f.getX(x+2);o=iu(this,u,e,r,h,m,_,L,N,C),o&&(o.faceIndex=Math.floor(x/3),t.push(o))}}else if(d!==void 0)if(Array.isArray(u))for(let M=0,w=v.length;M<w;M++){const x=v[M],S=u[x.materialIndex],L=Math.max(x.start,y.start),N=Math.min(d.count,Math.min(x.start+x.count,y.start+y.count));for(let C=L,U=N;C<U;C+=3){const I=C,E=C+1,b=C+2;o=iu(this,S,e,r,h,m,_,I,E,b),o&&(o.faceIndex=Math.floor(C/3),o.face.materialIndex=x.materialIndex,t.push(o))}}else{const M=Math.max(0,y.start),w=Math.min(d.count,y.start+y.count);for(let x=M,S=w;x<S;x+=3){const L=x,N=x+1,C=x+2;o=iu(this,u,e,r,h,m,_,L,N,C),o&&(o.faceIndex=Math.floor(x/3),t.push(o))}}}}function Yy(s,e,t,r,o,l,u,f){let d;if(e.side===Jn?d=r.intersectTriangle(u,l,o,!0,f):d=r.intersectTriangle(o,l,u,e.side===fs,f),d===null)return null;nu.copy(f),nu.applyMatrix4(s.matrixWorld);const h=t.ray.origin.distanceTo(nu);return h<t.near||h>t.far?null:{distance:h,point:nu.clone(),object:s}}function iu(s,e,t,r,o,l,u,f,d,h){s.getVertexPosition(f,Ql),s.getVertexPosition(d,jl),s.getVertexPosition(h,eu);const m=Yy(s,e,t,r,Ql,jl,eu,Cg);if(m){const _=new X;gi.getBarycoord(Cg,Ql,jl,eu,_),o&&(m.uv=gi.getInterpolatedAttribute(o,f,d,h,_,new Fe)),l&&(m.uv1=gi.getInterpolatedAttribute(l,f,d,h,_,new Fe)),u&&(m.normal=gi.getInterpolatedAttribute(u,f,d,h,_,new X),m.normal.dot(r.direction)>0&&m.normal.multiplyScalar(-1));const v={a:f,b:d,c:h,normal:new X,materialIndex:0};gi.getNormal(Ql,jl,eu,v.normal),m.face=v,m.barycoord=_}return m}class nv extends zn{constructor(e=null,t=1,r=1,o,l,u,f,d,h=Ln,m=Ln,_,v){super(null,u,f,d,h,m,o,l,_,v),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bg extends dn{constructor(e,t,r,o=1){super(e,t,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const no=new Ht,Pg=new Ht,ru=[],Lg=new Vr,$y=new Ht,aa=new pn,la=new ms;class iv extends pn{constructor(e,t,r){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bg(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<r;o++)this.setMatrixAt(o,$y)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,no),Lg.copy(e.boundingBox).applyMatrix4(no),this.boundingBox.union(Lg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ms),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,no),la.copy(e.boundingSphere).applyMatrix4(no),this.boundingSphere.union(la)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const r=t.morphTargetInfluences,o=this.morphTexture.source.data.data,l=r.length+1,u=e*l+1;for(let f=0;f<r.length;f++)r[f]=o[u+f]}raycast(e,t){const r=this.matrixWorld,o=this.count;if(aa.geometry=this.geometry,aa.material=this.material,aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),la.copy(this.boundingSphere),la.applyMatrix4(r),e.ray.intersectsSphere(la)!==!1))for(let l=0;l<o;l++){this.getMatrixAt(l,no),Pg.multiplyMatrices(r,no),aa.matrixWorld=Pg,aa.raycast(e,ru);for(let u=0,f=ru.length;u<f;u++){const d=ru[u];d.instanceId=l,d.object=this,t.push(d)}ru.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new bg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const r=t.morphTargetInfluences,o=r.length+1;this.morphTexture===null&&(this.morphTexture=new nv(new Float32Array(o*this.count),o,this.count,lh,Ci));const l=this.morphTexture.source.data.data;let u=0;for(let h=0;h<r.length;h++)u+=r[h];const f=this.geometry.morphTargetsRelative?1:1-u,d=o*e;return l[d]=f,l.set(r,d+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ls=new ms,Ky=new Fe(.5,.5),su=new X;class Ta{constructor(e=new Or,t=new Or,r=new Or,o=new Or,l=new Or,u=new Or){this.planes=[e,t,r,o,l,u]}set(e,t,r,o,l,u){const f=this.planes;return f[0].copy(e),f[1].copy(t),f[2].copy(r),f[3].copy(o),f[4].copy(l),f[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=bi,r=!1){const o=this.planes,l=e.elements,u=l[0],f=l[1],d=l[2],h=l[3],m=l[4],_=l[5],v=l[6],y=l[7],M=l[8],w=l[9],x=l[10],S=l[11],L=l[12],N=l[13],C=l[14],U=l[15];if(o[0].setComponents(h-u,y-m,S-M,U-L).normalize(),o[1].setComponents(h+u,y+m,S+M,U+L).normalize(),o[2].setComponents(h+f,y+_,S+w,U+N).normalize(),o[3].setComponents(h-f,y-_,S-w,U-N).normalize(),r)o[4].setComponents(d,v,x,C).normalize(),o[5].setComponents(h-d,y-v,S-x,U-C).normalize();else if(o[4].setComponents(h-d,y-v,S-x,U-C).normalize(),t===bi)o[5].setComponents(h+d,y+v,S+x,U+C).normalize();else if(t===Ea)o[5].setComponents(d,v,x,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(e){ls.center.set(0,0,0);const t=Ky.distanceTo(e.center);return ls.radius=.7071067811865476+t,ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(su.x=o.normal.x>0?e.max.x:e.min.x,su.y=o.normal.y>0?e.max.y:e.min.y,su.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(su)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Ng=new Ht;class xh{constructor(){this.coordinateSystem=bi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,r=this._frustums;for(let o=0;o<t.length;o++){const l=t[o];Ng.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),r[o]===void 0&&(r[o]=new Ta),r[o].setFromProjectionMatrix(Ng,l.coordinateSystem,l.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,r=e._frustums;for(let o=0;o<e._count;o++)t[o]===void 0&&(t[o]=new Ta),t[o].copy(r[o]);return this._count=e._count,this}clone(){return new xh().copy(this)}}class Aa extends Wr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Uu=new X,Fu=new X,Dg=new Ht,ua=new Vu,ou=new ms,ed=new X,Ig=new X;class Zy extends mn{constructor(e=new hn,t=new Aa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[0];for(let o=1,l=t.count;o<l;o++)Uu.fromBufferAttribute(t,o-1),Fu.fromBufferAttribute(t,o),r[o]=r[o-1],r[o]+=Uu.distanceTo(Fu);e.setAttribute("lineDistance",new yn(r,1))}else ft("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const r=this.geometry,o=this.matrixWorld,l=e.params.Line.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),ou.copy(r.boundingSphere),ou.applyMatrix4(o),ou.radius+=l,e.ray.intersectsSphere(ou)===!1)return;Dg.copy(o).invert(),ua.copy(e.ray).applyMatrix4(Dg);const f=l/((this.scale.x+this.scale.y+this.scale.z)/3),d=f*f,h=this.isLineSegments?2:1,m=r.index,v=r.attributes.position;if(m!==null){const y=Math.max(0,u.start),M=Math.min(m.count,u.start+u.count);for(let w=y,x=M-1;w<x;w+=h){const S=m.getX(w),L=m.getX(w+1),N=au(this,e,ua,d,S,L,w);N&&t.push(N)}if(this.isLineLoop){const w=m.getX(M-1),x=m.getX(y),S=au(this,e,ua,d,w,x,M-1);S&&t.push(S)}}else{const y=Math.max(0,u.start),M=Math.min(v.count,u.start+u.count);for(let w=y,x=M-1;w<x;w+=h){const S=au(this,e,ua,d,w,w+1,w);S&&t.push(S)}if(this.isLineLoop){const w=au(this,e,ua,d,M-1,y,M-1);w&&t.push(w)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const f=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=l}}}}}function au(s,e,t,r,o,l,u){const f=s.geometry.attributes.position;if(Uu.fromBufferAttribute(f,o),Fu.fromBufferAttribute(f,l),t.distanceSqToSegment(Uu,Fu,ed,Ig)>r)return;ed.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(ed);if(!(h<e.near||h>e.far))return{distance:h,point:Ig.clone().applyMatrix4(s.matrixWorld),index:u,face:null,faceIndex:null,barycoord:null,object:s}}const Ug=new X,Fg=new X;class Ra extends Zy{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[];for(let o=0,l=t.count;o<l;o+=2)Ug.fromBufferAttribute(t,o),Fg.fromBufferAttribute(t,o+1),r[o]=o===0?0:r[o-1],r[o+1]=r[o]+Ug.distanceTo(Fg);e.setAttribute("lineDistance",new yn(r,1))}else ft("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Tu extends Wr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Og=new Ht,Kd=new Vu,lu=new ms,uu=new X;class va extends mn{constructor(e=new hn,t=new Tu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const r=this.geometry,o=this.matrixWorld,l=e.params.Points.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),lu.copy(r.boundingSphere),lu.applyMatrix4(o),lu.radius+=l,e.ray.intersectsSphere(lu)===!1)return;Og.copy(o).invert(),Kd.copy(e.ray).applyMatrix4(Og);const f=l/((this.scale.x+this.scale.y+this.scale.z)/3),d=f*f,h=r.index,_=r.attributes.position;if(h!==null){const v=Math.max(0,u.start),y=Math.min(h.count,u.start+u.count);for(let M=v,w=y;M<w;M++){const x=h.getX(M);uu.fromBufferAttribute(_,x),Bg(uu,x,d,o,e,t,this)}}else{const v=Math.max(0,u.start),y=Math.min(_.count,u.start+u.count);for(let M=v,w=y;M<w;M++)uu.fromBufferAttribute(_,M),Bg(uu,M,d,o,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const f=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=l}}}}}function Bg(s,e,t,r,o,l,u){const f=Kd.distanceSqToPoint(s);if(f<t){const d=new X;Kd.closestPointToPoint(s,d),d.applyMatrix4(r);const h=o.ray.origin.distanceTo(d);if(h<o.near||h>o.far)return;l.push({distance:h,distanceToRay:Math.sqrt(f),point:d,index:e,face:null,faceIndex:null,barycoord:null,object:u})}}class rv extends zn{constructor(e=[],t=co,r,o,l,u,f,d,h,m){super(e,t,r,o,l,u,f,d,h,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class sv extends zn{constructor(e,t,r,o,l,u,f,d,h){super(e,t,r,o,l,u,f,d,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ho extends zn{constructor(e,t,r=Xi,o,l,u,f=Ln,d=Ln,h,m=Hr,_=1){if(m!==Hr&&m!==kr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:e,height:t,depth:_};super(v,o,l,u,f,d,m,r,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class ov extends ho{constructor(e,t=Xi,r=co,o,l,u=Ln,f=Ln,d,h=Hr){const m={width:e,height:e,depth:1},_=[m,m,m,m,m,m];super(e,e,t,r,o,l,u,f,d,h),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class av extends zn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class La extends hn{constructor(e=1,t=1,r=1,o=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:l,depthSegments:u};const f=this;o=Math.floor(o),l=Math.floor(l),u=Math.floor(u);const d=[],h=[],m=[],_=[];let v=0,y=0;M("z","y","x",-1,-1,r,t,e,u,l,0),M("z","y","x",1,-1,r,t,-e,u,l,1),M("x","z","y",1,1,e,r,t,o,u,2),M("x","z","y",1,-1,e,r,-t,o,u,3),M("x","y","z",1,-1,e,t,r,o,l,4),M("x","y","z",-1,-1,e,t,-r,o,l,5),this.setIndex(d),this.setAttribute("position",new yn(h,3)),this.setAttribute("normal",new yn(m,3)),this.setAttribute("uv",new yn(_,2));function M(w,x,S,L,N,C,U,I,E,b,$){const B=C/E,H=U/b,Z=C/2,ae=U/2,z=I/2,te=E+1,ce=b+1;let W=0,ee=0;const Y=new X;for(let Q=0;Q<ce;Q++){const P=Q*H-ae;for(let J=0;J<te;J++){const _e=J*B-Z;Y[w]=_e*L,Y[x]=P*N,Y[S]=z,h.push(Y.x,Y.y,Y.z),Y[w]=0,Y[x]=0,Y[S]=I>0?1:-1,m.push(Y.x,Y.y,Y.z),_.push(J/E),_.push(1-Q/b),W+=1}}for(let Q=0;Q<b;Q++)for(let P=0;P<E;P++){const J=v+P+te*Q,_e=v+P+te*(Q+1),q=v+(P+1)+te*(Q+1),ne=v+(P+1)+te*Q;d.push(J,_e,ne),d.push(_e,q,ne),ee+=6}f.addGroup(y,ee,$),y+=ee,v+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new La(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Yi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ft("Curve: .getPoint() not implemented.")}getPointAt(e,t){const r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let r,o=this.getPoint(0),l=0;t.push(0);for(let u=1;u<=e;u++)r=this.getPoint(u/e),l+=r.distanceTo(o),t.push(l),o=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const r=this.getLengths();let o=0;const l=r.length;let u;t?u=t:u=e*r[l-1];let f=0,d=l-1,h;for(;f<=d;)if(o=Math.floor(f+(d-f)/2),h=r[o]-u,h<0)f=o+1;else if(h>0)d=o-1;else{d=o;break}if(o=d,r[o]===u)return o/(l-1);const m=r[o],v=r[o+1]-m,y=(u-m)/v;return(o+y)/(l-1)}getTangent(e,t){let o=e-1e-4,l=e+1e-4;o<0&&(o=0),l>1&&(l=1);const u=this.getPoint(o),f=this.getPoint(l),d=t||(u.isVector2?new Fe:new X);return d.copy(f).sub(u).normalize(),d}getTangentAt(e,t){const r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t=!1){const r=new X,o=[],l=[],u=[],f=new X,d=new Ht;for(let y=0;y<=e;y++){const M=y/e;o[y]=this.getTangentAt(M,new X)}l[0]=new X,u[0]=new X;let h=Number.MAX_VALUE;const m=Math.abs(o[0].x),_=Math.abs(o[0].y),v=Math.abs(o[0].z);m<=h&&(h=m,r.set(1,0,0)),_<=h&&(h=_,r.set(0,1,0)),v<=h&&r.set(0,0,1),f.crossVectors(o[0],r).normalize(),l[0].crossVectors(o[0],f),u[0].crossVectors(o[0],l[0]);for(let y=1;y<=e;y++){if(l[y]=l[y-1].clone(),u[y]=u[y-1].clone(),f.crossVectors(o[y-1],o[y]),f.length()>Number.EPSILON){f.normalize();const M=Math.acos(bt(o[y-1].dot(o[y]),-1,1));l[y].applyMatrix4(d.makeRotationAxis(f,M))}u[y].crossVectors(o[y],l[y])}if(t===!0){let y=Math.acos(bt(l[0].dot(l[e]),-1,1));y/=e,o[0].dot(f.crossVectors(l[0],l[e]))>0&&(y=-y);for(let M=1;M<=e;M++)l[M].applyMatrix4(d.makeRotationAxis(o[M],y*M)),u[M].crossVectors(o[M],l[M])}return{tangents:o,normals:l,binormals:u}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class yh extends Yi{constructor(e=0,t=0,r=1,o=1,l=0,u=Math.PI*2,f=!1,d=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=r,this.yRadius=o,this.aStartAngle=l,this.aEndAngle=u,this.aClockwise=f,this.aRotation=d}getPoint(e,t=new Fe){const r=t,o=Math.PI*2;let l=this.aEndAngle-this.aStartAngle;const u=Math.abs(l)<Number.EPSILON;for(;l<0;)l+=o;for(;l>o;)l-=o;l<Number.EPSILON&&(u?l=0:l=o),this.aClockwise===!0&&!u&&(l===o?l=-o:l=l-o);const f=this.aStartAngle+e*l;let d=this.aX+this.xRadius*Math.cos(f),h=this.aY+this.yRadius*Math.sin(f);if(this.aRotation!==0){const m=Math.cos(this.aRotation),_=Math.sin(this.aRotation),v=d-this.aX,y=h-this.aY;d=v*m-y*_+this.aX,h=v*_+y*m+this.aY}return r.set(d,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Jy extends yh{constructor(e,t,r,o,l,u){super(e,t,r,r,o,l,u),this.isArcCurve=!0,this.type="ArcCurve"}}function Sh(){let s=0,e=0,t=0,r=0;function o(l,u,f,d){s=l,e=f,t=-3*l+3*u-2*f-d,r=2*l-2*u+f+d}return{initCatmullRom:function(l,u,f,d,h){o(u,f,h*(f-l),h*(d-u))},initNonuniformCatmullRom:function(l,u,f,d,h,m,_){let v=(u-l)/h-(f-l)/(h+m)+(f-u)/m,y=(f-u)/m-(d-u)/(m+_)+(d-f)/_;v*=m,y*=m,o(u,f,v,y)},calc:function(l){const u=l*l,f=u*l;return s+e*l+t*u+r*f}}}const zg=new X,kg=new X,td=new Sh,nd=new Sh,id=new Sh;class Mh extends Yi{constructor(e=[],t=!1,r="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=r,this.tension=o}getPoint(e,t=new X){const r=t,o=this.points,l=o.length,u=(l-(this.closed?0:1))*e;let f=Math.floor(u),d=u-f;this.closed?f+=f>0?0:(Math.floor(Math.abs(f)/l)+1)*l:d===0&&f===l-1&&(f=l-2,d=1);let h,m;this.closed||f>0?h=o[(f-1)%l]:(kg.subVectors(o[0],o[1]).add(o[0]),h=kg);const _=o[f%l],v=o[(f+1)%l];if(this.closed||f+2<l?m=o[(f+2)%l]:(zg.subVectors(o[l-1],o[l-2]).add(o[l-1]),m=zg),this.curveType==="centripetal"||this.curveType==="chordal"){const y=this.curveType==="chordal"?.5:.25;let M=Math.pow(h.distanceToSquared(_),y),w=Math.pow(_.distanceToSquared(v),y),x=Math.pow(v.distanceToSquared(m),y);w<1e-4&&(w=1),M<1e-4&&(M=w),x<1e-4&&(x=w),td.initNonuniformCatmullRom(h.x,_.x,v.x,m.x,M,w,x),nd.initNonuniformCatmullRom(h.y,_.y,v.y,m.y,M,w,x),id.initNonuniformCatmullRom(h.z,_.z,v.z,m.z,M,w,x)}else this.curveType==="catmullrom"&&(td.initCatmullRom(h.x,_.x,v.x,m.x,this.tension),nd.initCatmullRom(h.y,_.y,v.y,m.y,this.tension),id.initCatmullRom(h.z,_.z,v.z,m.z,this.tension));return r.set(td.calc(d),nd.calc(d),id.calc(d)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(o.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const o=this.points[t];e.points.push(o.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(new X().fromArray(o))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Hg(s,e,t,r,o){const l=(r-e)*.5,u=(o-t)*.5,f=s*s,d=s*f;return(2*t-2*r+l+u)*d+(-3*t+3*r-2*l-u)*f+l*s+t}function Qy(s,e){const t=1-s;return t*t*e}function jy(s,e){return 2*(1-s)*s*e}function eS(s,e){return s*s*e}function _a(s,e,t,r){return Qy(s,e)+jy(s,t)+eS(s,r)}function tS(s,e){const t=1-s;return t*t*t*e}function nS(s,e){const t=1-s;return 3*t*t*s*e}function iS(s,e){return 3*(1-s)*s*s*e}function rS(s,e){return s*s*s*e}function xa(s,e,t,r,o){return tS(s,e)+nS(s,t)+iS(s,r)+rS(s,o)}class lv extends Yi{constructor(e=new Fe,t=new Fe,r=new Fe,o=new Fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=r,this.v3=o}getPoint(e,t=new Fe){const r=t,o=this.v0,l=this.v1,u=this.v2,f=this.v3;return r.set(xa(e,o.x,l.x,u.x,f.x),xa(e,o.y,l.y,u.y,f.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class sS extends Yi{constructor(e=new X,t=new X,r=new X,o=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=r,this.v3=o}getPoint(e,t=new X){const r=t,o=this.v0,l=this.v1,u=this.v2,f=this.v3;return r.set(xa(e,o.x,l.x,u.x,f.x),xa(e,o.y,l.y,u.y,f.y),xa(e,o.z,l.z,u.z,f.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class uv extends Yi{constructor(e=new Fe,t=new Fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Fe){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class oS extends Yi{constructor(e=new X,t=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new X){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new X){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class cv extends Yi{constructor(e=new Fe,t=new Fe,r=new Fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new Fe){const r=t,o=this.v0,l=this.v1,u=this.v2;return r.set(_a(e,o.x,l.x,u.x),_a(e,o.y,l.y,u.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class fv extends Yi{constructor(e=new X,t=new X,r=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new X){const r=t,o=this.v0,l=this.v1,u=this.v2;return r.set(_a(e,o.x,l.x,u.x),_a(e,o.y,l.y,u.y),_a(e,o.z,l.z,u.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class dv extends Yi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Fe){const r=t,o=this.points,l=(o.length-1)*e,u=Math.floor(l),f=l-u,d=o[u===0?u:u-1],h=o[u],m=o[u>o.length-2?o.length-1:u+1],_=o[u>o.length-3?o.length-1:u+2];return r.set(Hg(f,d.x,h.x,m.x,_.x),Hg(f,d.y,h.y,m.y,_.y)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const o=this.points[t];e.points.push(o.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(new Fe().fromArray(o))}return this}}var Ou=Object.freeze({__proto__:null,ArcCurve:Jy,CatmullRomCurve3:Mh,CubicBezierCurve:lv,CubicBezierCurve3:sS,EllipseCurve:yh,LineCurve:uv,LineCurve3:oS,QuadraticBezierCurve:cv,QuadraticBezierCurve3:fv,SplineCurve:dv});class aS extends Yi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const r=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ou[r](t,e))}return this}getPoint(e,t){const r=e*this.getLength(),o=this.getCurveLengths();let l=0;for(;l<o.length;){if(o[l]>=r){const u=o[l]-r,f=this.curves[l],d=f.getLength(),h=d===0?0:1-u/d;return f.getPointAt(h,t)}l++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let r=0,o=this.curves.length;r<o;r++)t+=this.curves[r].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let r;for(let o=0,l=this.curves;o<l.length;o++){const u=l[o],f=u.isEllipseCurve?e*2:u.isLineCurve||u.isLineCurve3?1:u.isSplineCurve?e*u.points.length:e,d=u.getPoints(f);for(let h=0;h<d.length;h++){const m=d[h];r&&r.equals(m)||(t.push(m),r=m)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){const o=e.curves[t];this.curves.push(o.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,r=this.curves.length;t<r;t++){const o=this.curves[t];e.curves.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){const o=e.curves[t];this.curves.push(new Ou[o.type]().fromJSON(o))}return this.cacheLengths=null,this}}class Bu extends aS{constructor(e){super(),this.type="Path",this.currentPoint=new Fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,r=e.length;t<r;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const r=new uv(this.currentPoint.clone(),new Fe(e,t));return this.curves.push(r),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,r,o){const l=new cv(this.currentPoint.clone(),new Fe(e,t),new Fe(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}bezierCurveTo(e,t,r,o,l,u){const f=new lv(this.currentPoint.clone(),new Fe(e,t),new Fe(r,o),new Fe(l,u));return this.curves.push(f),this.currentPoint.set(l,u),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),r=new dv(t);return this.curves.push(r),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,r,o,l,u){const f=this.currentPoint.x,d=this.currentPoint.y;return this.absarc(e+f,t+d,r,o,l,u),this}absarc(e,t,r,o,l,u){return this.absellipse(e,t,r,r,o,l,u),this}ellipse(e,t,r,o,l,u,f,d){const h=this.currentPoint.x,m=this.currentPoint.y;return this.absellipse(e+h,t+m,r,o,l,u,f,d),this}absellipse(e,t,r,o,l,u,f,d){const h=new yh(e,t,r,o,l,u,f,d);if(this.curves.length>0){const _=h.getPoint(0);_.equals(this.currentPoint)||this.lineTo(_.x,_.y)}this.curves.push(h);const m=h.getPoint(1);return this.currentPoint.copy(m),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class hv extends Bu{constructor(e){super(e),this.uuid=hr(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let r=0,o=this.holes.length;r<o;r++)t[r]=this.holes[r].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){const o=e.holes[t];this.holes.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,r=this.holes.length;t<r;t++){const o=this.holes[t];e.holes.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){const o=e.holes[t];this.holes.push(new Bu().fromJSON(o))}return this}}function lS(s,e,t=2){const r=e&&e.length,o=r?e[0]*t:s.length;let l=pv(s,0,o,t,!0);const u=[];if(!l||l.next===l.prev)return u;let f,d,h;if(r&&(l=hS(s,e,l,t)),s.length>80*t){f=s[0],d=s[1];let m=f,_=d;for(let v=t;v<o;v+=t){const y=s[v],M=s[v+1];y<f&&(f=y),M<d&&(d=M),y>m&&(m=y),M>_&&(_=M)}h=Math.max(m-f,_-d),h=h!==0?32767/h:0}return Ca(l,u,t,f,d,h,0),u}function pv(s,e,t,r,o){let l;if(o===wS(s,e,t,r)>0)for(let u=e;u<t;u+=r)l=Gg(u/r|0,s[u],s[u+1],l);else for(let u=t-r;u>=e;u-=r)l=Gg(u/r|0,s[u],s[u+1],l);return l&&po(l,l.next)&&(Pa(l),l=l.next),l}function hs(s,e){if(!s)return s;e||(e=s);let t=s,r;do if(r=!1,!t.steiner&&(po(t,t.next)||nn(t.prev,t,t.next)===0)){if(Pa(t),t=e=t.prev,t===t.next)break;r=!0}else t=t.next;while(r||t!==e);return e}function Ca(s,e,t,r,o,l,u){if(!s)return;!u&&l&&_S(s,r,o,l);let f=s;for(;s.prev!==s.next;){const d=s.prev,h=s.next;if(l?cS(s,r,o,l):uS(s)){e.push(d.i,s.i,h.i),Pa(s),s=h.next,f=h.next;continue}if(s=h,s===f){u?u===1?(s=fS(hs(s),e),Ca(s,e,t,r,o,l,2)):u===2&&dS(s,e,t,r,o,l):Ca(hs(s),e,t,r,o,l,1);break}}}function uS(s){const e=s.prev,t=s,r=s.next;if(nn(e,t,r)>=0)return!1;const o=e.x,l=t.x,u=r.x,f=e.y,d=t.y,h=r.y,m=Math.min(o,l,u),_=Math.min(f,d,h),v=Math.max(o,l,u),y=Math.max(f,d,h);let M=r.next;for(;M!==e;){if(M.x>=m&&M.x<=v&&M.y>=_&&M.y<=y&&da(o,f,l,d,u,h,M.x,M.y)&&nn(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function cS(s,e,t,r){const o=s.prev,l=s,u=s.next;if(nn(o,l,u)>=0)return!1;const f=o.x,d=l.x,h=u.x,m=o.y,_=l.y,v=u.y,y=Math.min(f,d,h),M=Math.min(m,_,v),w=Math.max(f,d,h),x=Math.max(m,_,v),S=Zd(y,M,e,t,r),L=Zd(w,x,e,t,r);let N=s.prevZ,C=s.nextZ;for(;N&&N.z>=S&&C&&C.z<=L;){if(N.x>=y&&N.x<=w&&N.y>=M&&N.y<=x&&N!==o&&N!==u&&da(f,m,d,_,h,v,N.x,N.y)&&nn(N.prev,N,N.next)>=0||(N=N.prevZ,C.x>=y&&C.x<=w&&C.y>=M&&C.y<=x&&C!==o&&C!==u&&da(f,m,d,_,h,v,C.x,C.y)&&nn(C.prev,C,C.next)>=0))return!1;C=C.nextZ}for(;N&&N.z>=S;){if(N.x>=y&&N.x<=w&&N.y>=M&&N.y<=x&&N!==o&&N!==u&&da(f,m,d,_,h,v,N.x,N.y)&&nn(N.prev,N,N.next)>=0)return!1;N=N.prevZ}for(;C&&C.z<=L;){if(C.x>=y&&C.x<=w&&C.y>=M&&C.y<=x&&C!==o&&C!==u&&da(f,m,d,_,h,v,C.x,C.y)&&nn(C.prev,C,C.next)>=0)return!1;C=C.nextZ}return!0}function fS(s,e){let t=s;do{const r=t.prev,o=t.next.next;!po(r,o)&&gv(r,t,t.next,o)&&ba(r,o)&&ba(o,r)&&(e.push(r.i,t.i,o.i),Pa(t),Pa(t.next),t=s=o),t=t.next}while(t!==s);return hs(t)}function dS(s,e,t,r,o,l){let u=s;do{let f=u.next.next;for(;f!==u.prev;){if(u.i!==f.i&&SS(u,f)){let d=vv(u,f);u=hs(u,u.next),d=hs(d,d.next),Ca(u,e,t,r,o,l,0),Ca(d,e,t,r,o,l,0);return}f=f.next}u=u.next}while(u!==s)}function hS(s,e,t,r){const o=[];for(let l=0,u=e.length;l<u;l++){const f=e[l]*r,d=l<u-1?e[l+1]*r:s.length,h=pv(s,f,d,r,!1);h===h.next&&(h.steiner=!0),o.push(yS(h))}o.sort(pS);for(let l=0;l<o.length;l++)t=mS(o[l],t);return t}function pS(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){const r=(s.next.y-s.y)/(s.next.x-s.x),o=(e.next.y-e.y)/(e.next.x-e.x);t=r-o}return t}function mS(s,e){const t=gS(s,e);if(!t)return e;const r=vv(t,s);return hs(r,r.next),hs(t,t.next)}function gS(s,e){let t=e;const r=s.x,o=s.y;let l=-1/0,u;if(po(s,t))return t;do{if(po(s,t.next))return t.next;if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const _=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(_<=r&&_>l&&(l=_,u=t.x<t.next.x?t:t.next,_===r))return u}t=t.next}while(t!==e);if(!u)return null;const f=u,d=u.x,h=u.y;let m=1/0;t=u;do{if(r>=t.x&&t.x>=d&&r!==t.x&&mv(o<h?r:l,o,d,h,o<h?l:r,o,t.x,t.y)){const _=Math.abs(o-t.y)/(r-t.x);ba(t,s)&&(_<m||_===m&&(t.x>u.x||t.x===u.x&&vS(u,t)))&&(u=t,m=_)}t=t.next}while(t!==f);return u}function vS(s,e){return nn(s.prev,s,e.prev)<0&&nn(e.next,s,s.next)<0}function _S(s,e,t,r){let o=s;do o.z===0&&(o.z=Zd(o.x,o.y,e,t,r)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==s);o.prevZ.nextZ=null,o.prevZ=null,xS(o)}function xS(s){let e,t=1;do{let r=s,o;s=null;let l=null;for(e=0;r;){e++;let u=r,f=0;for(let h=0;h<t&&(f++,u=u.nextZ,!!u);h++);let d=t;for(;f>0||d>0&&u;)f!==0&&(d===0||!u||r.z<=u.z)?(o=r,r=r.nextZ,f--):(o=u,u=u.nextZ,d--),l?l.nextZ=o:s=o,o.prevZ=l,l=o;r=u}l.nextZ=null,t*=2}while(e>1);return s}function Zd(s,e,t,r,o){return s=(s-t)*o|0,e=(e-r)*o|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function yS(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function mv(s,e,t,r,o,l,u,f){return(o-u)*(e-f)>=(s-u)*(l-f)&&(s-u)*(r-f)>=(t-u)*(e-f)&&(t-u)*(l-f)>=(o-u)*(r-f)}function da(s,e,t,r,o,l,u,f){return!(s===u&&e===f)&&mv(s,e,t,r,o,l,u,f)}function SS(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!MS(s,e)&&(ba(s,e)&&ba(e,s)&&ES(s,e)&&(nn(s.prev,s,e.prev)||nn(s,e.prev,e))||po(s,e)&&nn(s.prev,s,s.next)>0&&nn(e.prev,e,e.next)>0)}function nn(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function po(s,e){return s.x===e.x&&s.y===e.y}function gv(s,e,t,r){const o=fu(nn(s,e,t)),l=fu(nn(s,e,r)),u=fu(nn(t,r,s)),f=fu(nn(t,r,e));return!!(o!==l&&u!==f||o===0&&cu(s,t,e)||l===0&&cu(s,r,e)||u===0&&cu(t,s,r)||f===0&&cu(t,e,r))}function cu(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function fu(s){return s>0?1:s<0?-1:0}function MS(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&gv(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function ba(s,e){return nn(s.prev,s,s.next)<0?nn(s,e,s.next)>=0&&nn(s,s.prev,e)>=0:nn(s,e,s.prev)<0||nn(s,s.next,e)<0}function ES(s,e){let t=s,r=!1;const o=(s.x+e.x)/2,l=(s.y+e.y)/2;do t.y>l!=t.next.y>l&&t.next.y!==t.y&&o<(t.next.x-t.x)*(l-t.y)/(t.next.y-t.y)+t.x&&(r=!r),t=t.next;while(t!==s);return r}function vv(s,e){const t=Jd(s.i,s.x,s.y),r=Jd(e.i,e.x,e.y),o=s.next,l=e.prev;return s.next=e,e.prev=s,t.next=o,o.prev=t,r.next=t,t.prev=r,l.next=r,r.prev=l,r}function Gg(s,e,t,r){const o=Jd(s,e,t);return r?(o.next=r.next,o.prev=r,r.next.prev=o,r.next=o):(o.prev=o,o.next=o),o}function Pa(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Jd(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wS(s,e,t,r){let o=0;for(let l=e,u=t-r;l<t;l+=r)o+=(s[u]-s[l])*(s[l+1]+s[u+1]),u=l;return o}class TS{static triangulate(e,t,r=2){return lS(e,t,r)}}class us{static area(e){const t=e.length;let r=0;for(let o=t-1,l=0;l<t;o=l++)r+=e[o].x*e[l].y-e[l].x*e[o].y;return r*.5}static isClockWise(e){return us.area(e)<0}static triangulateShape(e,t){const r=[],o=[],l=[];Vg(e),Wg(r,e);let u=e.length;t.forEach(Vg);for(let d=0;d<t.length;d++)o.push(u),u+=t[d].length,Wg(r,t[d]);const f=TS.triangulate(r,o);for(let d=0;d<f.length;d+=3)l.push(f.slice(d,d+3));return l}}function Vg(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Wg(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class Eh extends hn{constructor(e=new hv([new Fe(.5,.5),new Fe(-.5,.5),new Fe(-.5,-.5),new Fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const r=this,o=[],l=[];for(let f=0,d=e.length;f<d;f++){const h=e[f];u(h)}this.setAttribute("position",new yn(o,3)),this.setAttribute("uv",new yn(l,2)),this.computeVertexNormals();function u(f){const d=[],h=t.curveSegments!==void 0?t.curveSegments:12,m=t.steps!==void 0?t.steps:1,_=t.depth!==void 0?t.depth:1;let v=t.bevelEnabled!==void 0?t.bevelEnabled:!0,y=t.bevelThickness!==void 0?t.bevelThickness:.2,M=t.bevelSize!==void 0?t.bevelSize:y-.1,w=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3;const S=t.extrudePath,L=t.UVGenerator!==void 0?t.UVGenerator:AS;let N,C=!1,U,I,E,b;if(S){N=S.getSpacedPoints(m),C=!0,v=!1;const j=S.isCatmullRomCurve3?S.closed:!1;U=S.computeFrenetFrames(m,j),I=new X,E=new X,b=new X}v||(x=0,y=0,M=0,w=0);const $=f.extractPoints(h);let B=$.shape;const H=$.holes;if(!us.isClockWise(B)){B=B.reverse();for(let j=0,Se=H.length;j<Se;j++){const ye=H[j];us.isClockWise(ye)&&(H[j]=ye.reverse())}}function ae(j){const ye=10000000000000001e-36;let we=j[0];for(let Te=1;Te<=j.length;Te++){const it=Te%j.length,Ye=j[it],st=Ye.x-we.x,Ge=Ye.y-we.y,gt=st*st+Ge*Ge,G=Math.max(Math.abs(Ye.x),Math.abs(Ye.y),Math.abs(we.x),Math.abs(we.y)),Bt=ye*G*G;if(gt<=Bt){j.splice(it,1),Te--;continue}we=Ye}}ae(B),H.forEach(ae);const z=H.length,te=B;for(let j=0;j<z;j++){const Se=H[j];B=B.concat(Se)}function ce(j,Se,ye){return Se||Dt("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(Se,ye)}const W=B.length;function ee(j,Se,ye){let we,Te,it;const Ye=j.x-Se.x,st=j.y-Se.y,Ge=ye.x-j.x,gt=ye.y-j.y,G=Ye*Ye+st*st,Bt=Ye*gt-st*Ge;if(Math.abs(Bt)>Number.EPSILON){const yt=Math.sqrt(G),At=Math.sqrt(Ge*Ge+gt*gt),be=Se.x-st/yt,Ut=Se.y+Ye/yt,Ke=ye.x-gt/At,$e=ye.y+Ge/At,D=((Ke-be)*gt-($e-Ut)*Ge)/(Ye*gt-st*Ge);we=be+Ye*D-j.x,Te=Ut+st*D-j.y;const T=we*we+Te*Te;if(T<=2)return new Fe(we,Te);it=Math.sqrt(T/2)}else{let yt=!1;Ye>Number.EPSILON?Ge>Number.EPSILON&&(yt=!0):Ye<-Number.EPSILON?Ge<-Number.EPSILON&&(yt=!0):Math.sign(st)===Math.sign(gt)&&(yt=!0),yt?(we=-st,Te=Ye,it=Math.sqrt(G)):(we=Ye,Te=st,it=Math.sqrt(G/2))}return new Fe(we/it,Te/it)}const Y=[];for(let j=0,Se=te.length,ye=Se-1,we=j+1;j<Se;j++,ye++,we++)ye===Se&&(ye=0),we===Se&&(we=0),Y[j]=ee(te[j],te[ye],te[we]);const Q=[];let P,J=Y.concat();for(let j=0,Se=z;j<Se;j++){const ye=H[j];P=[];for(let we=0,Te=ye.length,it=Te-1,Ye=we+1;we<Te;we++,it++,Ye++)it===Te&&(it=0),Ye===Te&&(Ye=0),P[we]=ee(ye[we],ye[it],ye[Ye]);Q.push(P),J=J.concat(P)}let _e;if(x===0)_e=us.triangulateShape(te,H);else{const j=[],Se=[];for(let ye=0;ye<x;ye++){const we=ye/x,Te=y*Math.cos(we*Math.PI/2),it=M*Math.sin(we*Math.PI/2)+w;for(let Ye=0,st=te.length;Ye<st;Ye++){const Ge=ce(te[Ye],Y[Ye],it);Pe(Ge.x,Ge.y,-Te),we===0&&j.push(Ge)}for(let Ye=0,st=z;Ye<st;Ye++){const Ge=H[Ye];P=Q[Ye];const gt=[];for(let G=0,Bt=Ge.length;G<Bt;G++){const yt=ce(Ge[G],P[G],it);Pe(yt.x,yt.y,-Te),we===0&&gt.push(yt)}we===0&&Se.push(gt)}}_e=us.triangulateShape(j,Se)}const q=_e.length,ne=M+w;for(let j=0;j<W;j++){const Se=v?ce(B[j],J[j],ne):B[j];C?(E.copy(U.normals[0]).multiplyScalar(Se.x),I.copy(U.binormals[0]).multiplyScalar(Se.y),b.copy(N[0]).add(E).add(I),Pe(b.x,b.y,b.z)):Pe(Se.x,Se.y,0)}for(let j=1;j<=m;j++)for(let Se=0;Se<W;Se++){const ye=v?ce(B[Se],J[Se],ne):B[Se];C?(E.copy(U.normals[j]).multiplyScalar(ye.x),I.copy(U.binormals[j]).multiplyScalar(ye.y),b.copy(N[j]).add(E).add(I),Pe(b.x,b.y,b.z)):Pe(ye.x,ye.y,_/m*j)}for(let j=x-1;j>=0;j--){const Se=j/x,ye=y*Math.cos(Se*Math.PI/2),we=M*Math.sin(Se*Math.PI/2)+w;for(let Te=0,it=te.length;Te<it;Te++){const Ye=ce(te[Te],Y[Te],we);Pe(Ye.x,Ye.y,_+ye)}for(let Te=0,it=H.length;Te<it;Te++){const Ye=H[Te];P=Q[Te];for(let st=0,Ge=Ye.length;st<Ge;st++){const gt=ce(Ye[st],P[st],we);C?Pe(gt.x,gt.y+N[m-1].y,N[m-1].x+ye):Pe(gt.x,gt.y,_+ye)}}}xe(),ze();function xe(){const j=o.length/3;if(v){let Se=0,ye=W*Se;for(let we=0;we<q;we++){const Te=_e[we];Et(Te[2]+ye,Te[1]+ye,Te[0]+ye)}Se=m+x*2,ye=W*Se;for(let we=0;we<q;we++){const Te=_e[we];Et(Te[0]+ye,Te[1]+ye,Te[2]+ye)}}else{for(let Se=0;Se<q;Se++){const ye=_e[Se];Et(ye[2],ye[1],ye[0])}for(let Se=0;Se<q;Se++){const ye=_e[Se];Et(ye[0]+W*m,ye[1]+W*m,ye[2]+W*m)}}r.addGroup(j,o.length/3-j,0)}function ze(){const j=o.length/3;let Se=0;me(te,Se),Se+=te.length;for(let ye=0,we=H.length;ye<we;ye++){const Te=H[ye];me(Te,Se),Se+=Te.length}r.addGroup(j,o.length/3-j,1)}function me(j,Se){let ye=j.length;for(;--ye>=0;){const we=ye;let Te=ye-1;Te<0&&(Te=j.length-1);for(let it=0,Ye=m+x*2;it<Ye;it++){const st=W*it,Ge=W*(it+1),gt=Se+we+st,G=Se+Te+st,Bt=Se+Te+Ge,yt=Se+we+Ge;ut(gt,G,Bt,yt)}}}function Pe(j,Se,ye){d.push(j),d.push(Se),d.push(ye)}function Et(j,Se,ye){mt(j),mt(Se),mt(ye);const we=o.length/3,Te=L.generateTopUV(r,o,we-3,we-2,we-1);xt(Te[0]),xt(Te[1]),xt(Te[2])}function ut(j,Se,ye,we){mt(j),mt(Se),mt(we),mt(Se),mt(ye),mt(we);const Te=o.length/3,it=L.generateSideWallUV(r,o,Te-6,Te-3,Te-2,Te-1);xt(it[0]),xt(it[1]),xt(it[3]),xt(it[1]),xt(it[2]),xt(it[3])}function mt(j){o.push(d[j*3+0]),o.push(d[j*3+1]),o.push(d[j*3+2])}function xt(j){l.push(j.x),l.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,r=this.parameters.options;return RS(t,r,e)}static fromJSON(e,t){const r=[];for(let l=0,u=e.shapes.length;l<u;l++){const f=t[e.shapes[l]];r.push(f)}const o=e.options.extrudePath;return o!==void 0&&(e.options.extrudePath=new Ou[o.type]().fromJSON(o)),new Eh(r,e.options)}}const AS={generateTopUV:function(s,e,t,r,o){const l=e[t*3],u=e[t*3+1],f=e[r*3],d=e[r*3+1],h=e[o*3],m=e[o*3+1];return[new Fe(l,u),new Fe(f,d),new Fe(h,m)]},generateSideWallUV:function(s,e,t,r,o,l){const u=e[t*3],f=e[t*3+1],d=e[t*3+2],h=e[r*3],m=e[r*3+1],_=e[r*3+2],v=e[o*3],y=e[o*3+1],M=e[o*3+2],w=e[l*3],x=e[l*3+1],S=e[l*3+2];return Math.abs(f-m)<Math.abs(u-h)?[new Fe(u,1-d),new Fe(h,1-_),new Fe(v,1-M),new Fe(w,1-S)]:[new Fe(f,1-d),new Fe(m,1-_),new Fe(y,1-M),new Fe(x,1-S)]}};function RS(s,e,t){if(t.shapes=[],Array.isArray(s))for(let r=0,o=s.length;r<o;r++){const l=s[r];t.shapes.push(l.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class gs extends hn{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const l=e/2,u=t/2,f=Math.floor(r),d=Math.floor(o),h=f+1,m=d+1,_=e/f,v=t/d,y=[],M=[],w=[],x=[];for(let S=0;S<m;S++){const L=S*v-u;for(let N=0;N<h;N++){const C=N*_-l;M.push(C,-L,0),w.push(0,0,1),x.push(N/f),x.push(1-S/d)}}for(let S=0;S<d;S++)for(let L=0;L<f;L++){const N=L+h*S,C=L+h*(S+1),U=L+1+h*(S+1),I=L+1+h*S;y.push(N,C,I),y.push(C,U,I)}this.setIndex(y),this.setAttribute("position",new yn(M,3)),this.setAttribute("normal",new yn(w,3)),this.setAttribute("uv",new yn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gs(e.width,e.height,e.widthSegments,e.heightSegments)}}class cs extends hn{constructor(e=1,t=32,r=16,o=0,l=Math.PI*2,u=0,f=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:o,phiLength:l,thetaStart:u,thetaLength:f},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const d=Math.min(u+f,Math.PI);let h=0;const m=[],_=new X,v=new X,y=[],M=[],w=[],x=[];for(let S=0;S<=r;S++){const L=[],N=S/r,C=u+N*f,U=e*Math.cos(C),I=Math.sqrt(e*e-U*U);let E=0;S===0&&u===0?E=.5/t:S===r&&d===Math.PI&&(E=-.5/t);for(let b=0;b<=t;b++){const $=b/t,B=o+$*l;_.x=-I*Math.cos(B),_.y=U,_.z=I*Math.sin(B),M.push(_.x,_.y,_.z),v.copy(_).normalize(),w.push(v.x,v.y,v.z),x.push($+E,1-N),L.push(h++)}m.push(L)}for(let S=0;S<r;S++)for(let L=0;L<t;L++){const N=m[S][L+1],C=m[S][L],U=m[S+1][L],I=m[S+1][L+1];(S!==0||u>0)&&y.push(N,C,I),(S!==r-1||d<Math.PI)&&y.push(C,U,I)}this.setIndex(y),this.setAttribute("position",new yn(M,3)),this.setAttribute("normal",new yn(w,3)),this.setAttribute("uv",new yn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cs(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Wu extends hn{constructor(e=new fv(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),t=64,r=1,o=8,l=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:r,radialSegments:o,closed:l};const u=e.computeFrenetFrames(t,l);this.tangents=u.tangents,this.normals=u.normals,this.binormals=u.binormals;const f=new X,d=new X,h=new Fe;let m=new X;const _=[],v=[],y=[],M=[];w(),this.setIndex(M),this.setAttribute("position",new yn(_,3)),this.setAttribute("normal",new yn(v,3)),this.setAttribute("uv",new yn(y,2));function w(){for(let N=0;N<t;N++)x(N);x(l===!1?t:0),L(),S()}function x(N){m=e.getPointAt(N/t,m);const C=u.normals[N],U=u.binormals[N];for(let I=0;I<=o;I++){const E=I/o*Math.PI*2,b=Math.sin(E),$=-Math.cos(E);d.x=$*C.x+b*U.x,d.y=$*C.y+b*U.y,d.z=$*C.z+b*U.z,d.normalize(),v.push(d.x,d.y,d.z),f.x=m.x+r*d.x,f.y=m.y+r*d.y,f.z=m.z+r*d.z,_.push(f.x,f.y,f.z)}}function S(){for(let N=1;N<=t;N++)for(let C=1;C<=o;C++){const U=(o+1)*(N-1)+(C-1),I=(o+1)*N+(C-1),E=(o+1)*N+C,b=(o+1)*(N-1)+C;M.push(U,I,b),M.push(I,E,b)}}function L(){for(let N=0;N<=t;N++)for(let C=0;C<=o;C++)h.x=N/t,h.y=C/o,y.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Wu(new Ou[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function mo(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const o=s[t][r];if(Xg(o))o.isRenderTargetTexture?(ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone();else if(Array.isArray(o))if(Xg(o[0])){const l=[];for(let u=0,f=o.length;u<f;u++)l[u]=o[u].clone();e[t][r]=l}else e[t][r]=o.slice();else e[t][r]=o}}return e}function Vn(s){const e={};for(let t=0;t<s.length;t++){const r=mo(s[t]);for(const o in r)e[o]=r[o]}return e}function Xg(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function CS(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function _v(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Nt.workingColorSpace}const bS={clone:mo,merge:Vn};var PS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,LS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class dr extends Wr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=PS,this.fragmentShader=LS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mo(e.uniforms),this.uniformsGroups=CS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const r in e.uniforms){const o=e.uniforms[r];switch(this.uniforms[r]={},o.type){case"t":this.uniforms[r].value=t[o.value]||null;break;case"c":this.uniforms[r].value=new Xe().setHex(o.value);break;case"v2":this.uniforms[r].value=new Fe().fromArray(o.value);break;case"v3":this.uniforms[r].value=new X().fromArray(o.value);break;case"v4":this.uniforms[r].value=new tn().fromArray(o.value);break;case"m3":this.uniforms[r].value=new St().fromArray(o.value);break;case"m4":this.uniforms[r].value=new Ht().fromArray(o.value);break;default:this.uniforms[r].value=o.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class NS extends dr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class fr extends Wr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$d,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class DS extends Wr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class IS extends Wr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const qg={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Yg(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Yg(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Yg(s){try{const e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class US{constructor(e,t,r){const o=this;let l=!1,u=0,f=0,d;const h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=r,this._abortController=null,this.itemStart=function(m){f++,l===!1&&o.onStart!==void 0&&o.onStart(m,u,f),l=!0},this.itemEnd=function(m){u++,o.onProgress!==void 0&&o.onProgress(m,u,f),u===f&&(l=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(m){o.onError!==void 0&&o.onError(m)},this.resolveURL=function(m){return m=m.normalize("NFC"),d?d(m):m},this.setURLModifier=function(m){return d=m,this},this.addHandler=function(m,_){return h.push(m,_),this},this.removeHandler=function(m){const _=h.indexOf(m);return _!==-1&&h.splice(_,2),this},this.getHandler=function(m){for(let _=0,v=h.length;_<v;_+=2){const y=h[_],M=h[_+1];if(y.global&&(y.lastIndex=0),y.test(m))return M}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const FS=new US;class wh{constructor(e){this.manager=e!==void 0?e:FS,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const r=this;return new Promise(function(o,l){r.load(e,o,t,l)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}wh.DEFAULT_MATERIAL_NAME="__DEFAULT";const ar={};class OS extends Error{constructor(e,t){super(e),this.response=t}}class BS extends wh{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,r,o){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const l=qg.get(`file:${e}`);if(l!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(l),this.manager.itemEnd(e)},0);return}if(ar[e]!==void 0){ar[e].push({onLoad:t,onProgress:r,onError:o});return}ar[e]=[],ar[e].push({onLoad:t,onProgress:r,onError:o});const u=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),f=this.mimeType,d=this.responseType;fetch(u).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&ft("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;const m=ar[e],_=h.body.getReader(),v=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),y=v?parseInt(v):0,M=y!==0;let w=0;const x=new ReadableStream({start(S){L();function L(){_.read().then(({done:N,value:C})=>{if(N)S.close();else{w+=C.byteLength;const U=new ProgressEvent("progress",{lengthComputable:M,loaded:w,total:y});for(let I=0,E=m.length;I<E;I++){const b=m[I];b.onProgress&&b.onProgress(U)}S.enqueue(C),L()}},N=>{S.error(N)})}}});return new Response(x)}else throw new OS(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(d){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(m=>new DOMParser().parseFromString(m,f));case"json":return h.json();default:if(f==="")return h.text();{const _=/charset="?([^;"\s]*)"?/i.exec(f),v=_&&_[1]?_[1].toLowerCase():void 0,y=new TextDecoder(v);return h.arrayBuffer().then(M=>y.decode(M))}}}).then(h=>{qg.add(`file:${e}`,h);const m=ar[e];delete ar[e];for(let _=0,v=m.length;_<v;_++){const y=m[_];y.onLoad&&y.onLoad(h)}}).catch(h=>{const m=ar[e];if(m===void 0)throw this.manager.itemError(e),h;delete ar[e];for(let _=0,v=m.length;_<v;_++){const y=m[_];y.onError&&y.onError(h)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Th extends mn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const rd=new Ht,$g=new X,Kg=new X;class xv{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ta,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;$g.setFromMatrixPosition(e.matrixWorld),t.position.copy($g),Kg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,r,o){rd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.setFromProjectionMatrix(rd,e.coordinateSystem,e.reversedDepth);const l=this._frameExtents,u=o?o.z/l.x:1,f=o?o.w/l.y:1,d=o?o.x/l.x:0,h=o?o.y/l.y:0;e.coordinateSystem===Ea||e.reversedDepth?t.set(.5*u,0,0,.5*u+d,0,.5*f,0,.5*f+h,0,0,1,0,0,0,0,1):t.set(.5*u,0,0,.5*u+d,0,.5*f,0,.5*f+h,0,0,.5,.5,0,0,0,1),t.multiply(rd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const du=new X,hu=new go,zi=new X;class yv extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(du,hu,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(du,hu,zi.set(1,1,1)).invert()}updateWorldMatrix(e,t,r=!1){super.updateWorldMatrix(e,t,r),this.matrixWorld.decompose(du,hu,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(du,hu,zi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Fr=new X,Zg=new Fe,Jg=new Fe;class mi extends yv{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=wa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ma*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wa*2*Math.atan(Math.tan(ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Fr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fr.x,Fr.y).multiplyScalar(-e/Fr.z),Fr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Fr.x,Fr.y).multiplyScalar(-e/Fr.z)}getViewSize(e,t){return this.getViewBounds(e,Zg,Jg),t.subVectors(Jg,Zg)}setViewOffset(e,t,r,o,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ma*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,l=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const d=u.fullWidth,h=u.fullHeight;l+=u.offsetX*o/d,t-=u.offsetY*r/h,o*=u.width/d,r*=u.height/h}const f=this.filmOffset;f!==0&&(l+=e*f/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class zS extends xv{constructor(){super(new mi(90,1,.5,500)),this.isPointLightShadow=!0}}class Qd extends Th{constructor(e,t,r=0,o=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=o,this.shadow=new zS}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Sv extends yv{constructor(e=-1,t=1,r=1,o=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=r-e,u=r+e,f=o+t,d=o-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=h*this.view.offsetX,u=l+h*this.view.width,f-=m*this.view.offsetY,d=f-m*this.view.height}this.projectionMatrix.makeOrthographic(l,u,f,d,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class kS extends xv{constructor(){super(new Sv(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Qg extends Th{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new kS}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class HS extends Th{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const io=-90,ro=1;class jd extends mn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new mi(io,ro,e,t);o.layers=this.layers,this.add(o);const l=new mi(io,ro,e,t);l.layers=this.layers,this.add(l);const u=new mi(io,ro,e,t);u.layers=this.layers,this.add(u);const f=new mi(io,ro,e,t);f.layers=this.layers,this.add(f);const d=new mi(io,ro,e,t);d.layers=this.layers,this.add(d);const h=new mi(io,ro,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,l,u,f,d]=t;for(const h of t)this.remove(h);if(e===bi)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),f.up.set(0,1,0),f.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===Ea)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),f.up.set(0,-1,0),f.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,f,d,h,m]=this.children,_=e.getRenderTarget(),v=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const w=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(r,0,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(r,1,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(r,2,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(r,3,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(r,4,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),r.texture.mipmapsAutoUpdate=w,e.setRenderTarget(r,5,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,m),e.setRenderTarget(_,v,y),e.xr.enabled=M,r.texture.needsPMREMUpdate=!0}}class GS extends mi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const jg=new Ht;class Ah{constructor(e,t,r=0,o=1/0){this.ray=new Vu(e,t),this.near=r,this.far=o,this.camera=null,this.layers=new gh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Dt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return jg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jg),this}intersectObject(e,t=!0,r=[]){return eh(e,this,r,t),r.sort(e0),r}intersectObjects(e,t=!0,r=[]){for(let o=0,l=e.length;o<l;o++)eh(e[o],this,r,t);return r.sort(e0),r}}function e0(s,e){return s.distance-e.distance}function eh(s,e,t,r){let o=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(o=!1),o===!0&&r===!0){const l=s.children;for(let u=0,f=l.length;u<f;u++)eh(l[u],e,t,!0)}}class VS{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,ft("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const t0=new Fe;class WS{constructor(e=new Fe(1/0,1/0),t=new Fe(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=t0.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,t0).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}class XS{constructor(){this.type="ShapePath",this.color=new Xe,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new Bu,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,r,o){return this.currentPath.quadraticCurveTo(e,t,r,o),this}bezierCurveTo(e,t,r,o,l,u){return this.currentPath.bezierCurveTo(e,t,r,o,l,u),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(d,h){let m=!1;const _=h.length;for(let v=0,y=_-1;v<_;y=v++){const M=h[v],w=h[y];M.y>d.y!=w.y>d.y&&d.x<(w.x-M.x)*(d.y-M.y)/(w.y-M.y)+M.x&&(m=!m)}return m}function t(d,h){const m=h.getCenter(new Fe);if(e(m,d))return m;const _=m.y,v=[],y=d.length;for(let M=0;M<y;M++){const w=d[M],x=d[(M+1)%y];if(w.y>_!=x.y>_){const S=w.x+(_-w.y)*(x.x-w.x)/(x.y-w.y);v.push(S)}}return v.length>1&&(v.sort((M,w)=>M-w),m.x=(v[0]+v[1])/2),m}let r=this.userData.style&&this.userData.style.fillRule||"nonzero";r!=="nonzero"&&r!=="evenodd"&&(ft('Fill-rule "'+r+'" is not supported, falling back to "nonzero".'),r="nonzero");const o=r==="nonzero"?(d=>d!==0):(d=>(d&1)!==0),l=[];for(const d of this.subPaths){const h=d.getPoints();if(h.length<3)continue;const m=us.area(h);if(m===0)continue;const _=new WS;for(let v=0;v<h.length;v++)_.expandByPoint(h[v]);l.push({subPath:d,points:h,boundingBox:_,interiorPoint:t(h,_),absArea:Math.abs(m),winding:m<0?-1:1,container:null,exclude:!1,role:null})}l.sort((d,h)=>h.absArea-d.absArea);for(let d=0;d<l.length;d++){const h=l[d];let m=0;for(let _=d-1;_>=0;_--){const v=l[_];if(v.boundingBox.containsBox(h.boundingBox)&&e(h.interiorPoint,v.points)){h.container=v.exclude?v.container:v,m=v.winding,h.winding+=m;break}}o(h.winding)===o(m)&&(h.exclude=!0)}for(const d of l)d.exclude||(d.role=d.container===null||d.container.role==="hole"?"outer":"hole");const u=[],f=new Map;for(const d of l){if(d.exclude||d.role!=="outer")continue;const h=new hv;h.curves=d.subPath.curves,u.push(h),f.set(d,h)}for(const d of l){if(d.exclude||d.role!=="hole")continue;const h=f.get(d.container);if(!h)continue;const m=new Bu;m.curves=d.subPath.curves,h.holes.push(m)}return u}}function n0(s,e,t,r){const o=qS(r);switch(t){case V0:return s*e;case lh:return s*e/o.components*o.byteLength;case uh:return s*e/o.components*o.byteLength;case ds:return s*e*2/o.components*o.byteLength;case ch:return s*e*2/o.components*o.byteLength;case W0:return s*e*3/o.components*o.byteLength;case Gi:return s*e*4/o.components*o.byteLength;case fh:return s*e*4/o.components*o.byteLength;case xu:case yu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Su:case Mu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case xd:case Sd:return Math.max(s,16)*Math.max(e,8)/4;case _d:case yd:return Math.max(s,8)*Math.max(e,8)/2;case Md:case Ed:case Td:case Ad:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case wd:case Ru:case Rd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Cd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case bd:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Pd:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ld:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Nd:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Dd:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Id:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ud:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Fd:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Od:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Bd:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case zd:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case kd:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Hd:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Gd:case Vd:case Wd:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Xd:case qd:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Cu:case Yd:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qS(s){switch(s){case oi:case z0:return{byteLength:1,components:1};case Ma:case k0:case qi:return{byteLength:2,components:1};case oh:case ah:return{byteLength:2,components:4};case Xi:case sh:case Ci:return{byteLength:4,components:1};case H0:case G0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ih}}));typeof window<"u"&&(window.__THREE__?ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ih);function Mv(){let s=null,e=!1,t=null,r=null;function o(l,u){r=s.requestAnimationFrame(o),t(l,u)}return{start:function(){e!==!0&&t!==null&&s!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function YS(s){const e=new WeakMap;function t(f,d){const h=f.array,m=f.usage,_=h.byteLength,v=s.createBuffer();s.bindBuffer(d,v),s.bufferData(d,h,m),f.onUploadCallback();let y;if(h instanceof Float32Array)y=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)y=s.HALF_FLOAT;else if(h instanceof Uint16Array)f.isFloat16BufferAttribute?y=s.HALF_FLOAT:y=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)y=s.SHORT;else if(h instanceof Uint32Array)y=s.UNSIGNED_INT;else if(h instanceof Int32Array)y=s.INT;else if(h instanceof Int8Array)y=s.BYTE;else if(h instanceof Uint8Array)y=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)y=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:v,type:y,bytesPerElement:h.BYTES_PER_ELEMENT,version:f.version,size:_}}function r(f,d,h){const m=d.array,_=d.updateRanges;if(s.bindBuffer(h,f),_.length===0)s.bufferSubData(h,0,m);else{_.sort((y,M)=>y.start-M.start);let v=0;for(let y=1;y<_.length;y++){const M=_[v],w=_[y];w.start<=M.start+M.count+1?M.count=Math.max(M.count,w.start+w.count-M.start):(++v,_[v]=w)}_.length=v+1;for(let y=0,M=_.length;y<M;y++){const w=_[y];s.bufferSubData(h,w.start*m.BYTES_PER_ELEMENT,m,w.start,w.count)}d.clearUpdateRanges()}d.onUploadCallback()}function o(f){return f.isInterleavedBufferAttribute&&(f=f.data),e.get(f)}function l(f){f.isInterleavedBufferAttribute&&(f=f.data);const d=e.get(f);d&&(s.deleteBuffer(d.buffer),e.delete(f))}function u(f,d){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){const m=e.get(f);(!m||m.version<f.version)&&e.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}const h=e.get(f);if(h===void 0)e.set(f,t(f,d));else if(h.version<f.version){if(h.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,f,d),h.version=f.version}}return{get:o,remove:l,update:u}}var $S=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,KS=`#ifdef USE_ALPHAHASH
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
#endif`,ZS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,JS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,QS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,eM=`#ifdef USE_AOMAP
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
#endif`,tM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nM=`#ifdef USE_BATCHING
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
#endif`,iM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,oM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,aM=`#ifdef USE_IRIDESCENCE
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
#endif`,lM=`#ifdef USE_BUMPMAP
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
#endif`,uM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,vM=`#define PI 3.141592653589793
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
} // validated`,_M=`vec3 transformedNormal = objectNormal;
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
#endif`,xM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,SM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,MM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,EM="gl_FragColor = linearToOutputTexel( gl_FragColor );",wM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,TM=`#ifdef USE_ENVMAP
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
#endif`,AM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,RM=`#ifdef USE_ENVMAP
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
#endif`,CM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bM=`#ifdef USE_ENVMAP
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
#endif`,PM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,LM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,NM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,DM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,IM=`#ifdef USE_GRADIENTMAP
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
}`,UM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,FM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,OM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,BM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,zM=`#ifdef USE_ENVMAP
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
#endif`,kM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,HM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,GM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,VM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,WM=`PhysicalMaterial material;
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
#endif`,XM=`uniform sampler2D dfgLUT;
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
}`,qM=`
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
#endif`,YM=`#if defined( RE_IndirectDiffuse )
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
#endif`,$M=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,KM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ZM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,JM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,QM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,eE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,iE=`#if defined( USE_POINTS_UV )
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
#endif`,rE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,oE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,aE=`#if defined( USE_MORPHCOLORS )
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
#endif`,lE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uE=`#ifdef USE_MORPHTARGETS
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
#endif`,cE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gE=`#ifdef USE_NORMALMAP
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
#endif`,vE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_E=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,SE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ME=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,EE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,TE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,AE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,RE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,CE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,PE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,LE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,NE=`float getShadowMask() {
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
}`,DE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,IE=`#ifdef USE_SKINNING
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
#endif`,UE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,FE=`#ifdef USE_SKINNING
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
#endif`,OE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,BE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,HE=`#ifdef USE_TRANSMISSION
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
#endif`,GE=`#ifdef USE_TRANSMISSION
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
#endif`,VE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,WE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const YE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$E=`uniform sampler2D t2D;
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
}`,KE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ZE=`uniform float backgroundBlurriness;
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
}`,JE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,QE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jE=`#include <common>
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
}`,e1=`#if DEPTH_PACKING == 3200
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
}`,t1=`#define DISTANCE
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
}`,n1=`#define DISTANCE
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
}`,i1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,r1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s1=`uniform float scale;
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
}`,o1=`uniform vec3 diffuse;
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
}`,a1=`#include <common>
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
}`,l1=`uniform vec3 diffuse;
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
}`,u1=`#define LAMBERT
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
}`,c1=`#define LAMBERT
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
}`,f1=`#define MATCAP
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
}`,d1=`#define MATCAP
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
}`,h1=`#define NORMAL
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
}`,p1=`#define NORMAL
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
}`,m1=`#define PHONG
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
}`,g1=`#define PHONG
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
}`,v1=`#define STANDARD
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
}`,_1=`#define STANDARD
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
}`,x1=`#define TOON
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
}`,y1=`#define TOON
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
}`,S1=`uniform float size;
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
}`,M1=`uniform vec3 diffuse;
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
}`,E1=`#include <common>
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
}`,w1=`uniform vec3 color;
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
}`,T1=`uniform float rotation;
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
}`,A1=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:$S,alphahash_pars_fragment:KS,alphamap_fragment:ZS,alphamap_pars_fragment:JS,alphatest_fragment:QS,alphatest_pars_fragment:jS,aomap_fragment:eM,aomap_pars_fragment:tM,batching_pars_vertex:nM,batching_vertex:iM,begin_vertex:rM,beginnormal_vertex:sM,bsdfs:oM,iridescence_fragment:aM,bumpmap_pars_fragment:lM,clipping_planes_fragment:uM,clipping_planes_pars_fragment:cM,clipping_planes_pars_vertex:fM,clipping_planes_vertex:dM,color_fragment:hM,color_pars_fragment:pM,color_pars_vertex:mM,color_vertex:gM,common:vM,defaultnormal_vertex:_M,displacementmap_pars_vertex:xM,displacementmap_vertex:yM,emissivemap_fragment:SM,emissivemap_pars_fragment:MM,colorspace_fragment:EM,colorspace_pars_fragment:wM,envmap_fragment:TM,envmap_common_pars_fragment:AM,envmap_pars_fragment:RM,envmap_pars_vertex:CM,envmap_physical_pars_fragment:zM,envmap_vertex:bM,fog_vertex:PM,fog_pars_vertex:LM,fog_fragment:NM,fog_pars_fragment:DM,gradientmap_pars_fragment:IM,lightmap_pars_fragment:UM,lights_lambert_fragment:FM,lights_lambert_pars_fragment:OM,lights_pars_begin:BM,lights_toon_fragment:kM,lights_toon_pars_fragment:HM,lights_phong_fragment:GM,lights_phong_pars_fragment:VM,lights_physical_fragment:WM,lights_physical_pars_fragment:XM,lights_fragment_begin:qM,lights_fragment_maps:YM,lights_fragment_end:$M,lightprobes_pars_fragment:KM,logdepthbuf_fragment:ZM,logdepthbuf_pars_fragment:JM,logdepthbuf_pars_vertex:QM,logdepthbuf_vertex:jM,map_fragment:eE,map_pars_fragment:tE,map_particle_fragment:nE,map_particle_pars_fragment:iE,metalnessmap_fragment:rE,metalnessmap_pars_fragment:sE,morphinstance_vertex:oE,morphcolor_vertex:aE,morphnormal_vertex:lE,morphtarget_pars_vertex:uE,morphtarget_vertex:cE,normal_fragment_begin:fE,normal_fragment_maps:dE,normal_pars_fragment:hE,normal_pars_vertex:pE,normal_vertex:mE,normalmap_pars_fragment:gE,clearcoat_normal_fragment_begin:vE,clearcoat_normal_fragment_maps:_E,clearcoat_pars_fragment:xE,iridescence_pars_fragment:yE,opaque_fragment:SE,packing:ME,premultiplied_alpha_fragment:EE,project_vertex:wE,dithering_fragment:TE,dithering_pars_fragment:AE,roughnessmap_fragment:RE,roughnessmap_pars_fragment:CE,shadowmap_pars_fragment:bE,shadowmap_pars_vertex:PE,shadowmap_vertex:LE,shadowmask_pars_fragment:NE,skinbase_vertex:DE,skinning_pars_vertex:IE,skinning_vertex:UE,skinnormal_vertex:FE,specularmap_fragment:OE,specularmap_pars_fragment:BE,tonemapping_fragment:zE,tonemapping_pars_fragment:kE,transmission_fragment:HE,transmission_pars_fragment:GE,uv_pars_fragment:VE,uv_pars_vertex:WE,uv_vertex:XE,worldpos_vertex:qE,background_vert:YE,background_frag:$E,backgroundCube_vert:KE,backgroundCube_frag:ZE,cube_vert:JE,cube_frag:QE,depth_vert:jE,depth_frag:e1,distance_vert:t1,distance_frag:n1,equirect_vert:i1,equirect_frag:r1,linedashed_vert:s1,linedashed_frag:o1,meshbasic_vert:a1,meshbasic_frag:l1,meshlambert_vert:u1,meshlambert_frag:c1,meshmatcap_vert:f1,meshmatcap_frag:d1,meshnormal_vert:h1,meshnormal_frag:p1,meshphong_vert:m1,meshphong_frag:g1,meshphysical_vert:v1,meshphysical_frag:_1,meshtoon_vert:x1,meshtoon_frag:y1,points_vert:S1,points_frag:M1,shadow_vert:E1,shadow_frag:w1,sprite_vert:T1,sprite_frag:A1},qe={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},envMapRotation:{value:new St},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},Hi={basic:{uniforms:Vn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:Vn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:Vn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:Vn([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:Vn([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:Vn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:Vn([qe.points,qe.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:Vn([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:Vn([qe.common,qe.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:Vn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:Vn([qe.sprite,qe.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new St}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distance:{uniforms:Vn([qe.common,qe.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distance_vert,fragmentShader:Tt.distance_frag},shadow:{uniforms:Vn([qe.lights,qe.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};Hi.physical={uniforms:Vn([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new St},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};const pu={r:0,b:0,g:0},R1=new Ht,Ev=new St;Ev.set(-1,0,0,0,1,0,0,0,1);function C1(s,e,t,r,o,l){const u=new Xe(0);let f=o===!0?0:1,d,h,m=null,_=0,v=null;function y(L){let N=L.isScene===!0?L.background:null;if(N&&N.isTexture){const C=L.backgroundBlurriness>0;N=e.get(N,C)}return N}function M(L){let N=!1;const C=y(L);C===null?x(u,f):C&&C.isColor&&(x(C,1),N=!0);const U=s.xr.getEnvironmentBlendMode();U==="additive"?t.buffers.color.setClear(0,0,0,1,l):U==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,l),(s.autoClear||N)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function w(L,N){const C=y(N);C&&C.isCubeTexture?(h===void 0&&(h=new pn(new La(1,1,1),new dr({name:"BackgroundCubeMaterial",uniforms:mo(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,I,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),h.material.uniforms.envMap.value=C,h.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(R1.makeRotationFromEuler(N.backgroundRotation)).transpose(),C.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Ev),h.material.toneMapped=Nt.getTransfer(C.colorSpace)!==Vt,(m!==C||_!==C.version||v!==s.toneMapping)&&(h.material.needsUpdate=!0,m=C,_=C.version,v=s.toneMapping),h.layers.enableAll(),L.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(d===void 0&&(d=new pn(new gs(2,2),new dr({name:"BackgroundMaterial",uniforms:mo(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(d)),d.material.uniforms.t2D.value=C,d.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,d.material.toneMapped=Nt.getTransfer(C.colorSpace)!==Vt,C.matrixAutoUpdate===!0&&C.updateMatrix(),d.material.uniforms.uvTransform.value.copy(C.matrix),(m!==C||_!==C.version||v!==s.toneMapping)&&(d.material.needsUpdate=!0,m=C,_=C.version,v=s.toneMapping),d.layers.enableAll(),L.unshift(d,d.geometry,d.material,0,0,null))}function x(L,N){L.getRGB(pu,_v(s)),t.buffers.color.setClear(pu.r,pu.g,pu.b,N,l)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return u},setClearColor:function(L,N=1){u.set(L),f=N,x(u,f)},getClearAlpha:function(){return f},setClearAlpha:function(L){f=L,x(u,f)},render:M,addToRenderList:w,dispose:S}}function b1(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},o=v(null);let l=o,u=!1;function f(H,Z,ae,z,te){let ce=!1;const W=_(H,z,ae,Z);l!==W&&(l=W,h(l.object)),ce=y(H,z,ae,te),ce&&M(H,z,ae,te),te!==null&&e.update(te,s.ELEMENT_ARRAY_BUFFER),(ce||u)&&(u=!1,C(H,Z,ae,z),te!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(te).buffer))}function d(){return s.createVertexArray()}function h(H){return s.bindVertexArray(H)}function m(H){return s.deleteVertexArray(H)}function _(H,Z,ae,z){const te=z.wireframe===!0;let ce=r[Z.id];ce===void 0&&(ce={},r[Z.id]=ce);const W=H.isInstancedMesh===!0?H.id:0;let ee=ce[W];ee===void 0&&(ee={},ce[W]=ee);let Y=ee[ae.id];Y===void 0&&(Y={},ee[ae.id]=Y);let Q=Y[te];return Q===void 0&&(Q=v(d()),Y[te]=Q),Q}function v(H){const Z=[],ae=[],z=[];for(let te=0;te<t;te++)Z[te]=0,ae[te]=0,z[te]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:ae,attributeDivisors:z,object:H,attributes:{},index:null}}function y(H,Z,ae,z){const te=l.attributes,ce=Z.attributes;let W=0;const ee=ae.getAttributes();for(const Y in ee)if(ee[Y].location>=0){const P=te[Y];let J=ce[Y];if(J===void 0&&(Y==="instanceMatrix"&&H.instanceMatrix&&(J=H.instanceMatrix),Y==="instanceColor"&&H.instanceColor&&(J=H.instanceColor)),P===void 0||P.attribute!==J||J&&P.data!==J.data)return!0;W++}return l.attributesNum!==W||l.index!==z}function M(H,Z,ae,z){const te={},ce=Z.attributes;let W=0;const ee=ae.getAttributes();for(const Y in ee)if(ee[Y].location>=0){let P=ce[Y];P===void 0&&(Y==="instanceMatrix"&&H.instanceMatrix&&(P=H.instanceMatrix),Y==="instanceColor"&&H.instanceColor&&(P=H.instanceColor));const J={};J.attribute=P,P&&P.data&&(J.data=P.data),te[Y]=J,W++}l.attributes=te,l.attributesNum=W,l.index=z}function w(){const H=l.newAttributes;for(let Z=0,ae=H.length;Z<ae;Z++)H[Z]=0}function x(H){S(H,0)}function S(H,Z){const ae=l.newAttributes,z=l.enabledAttributes,te=l.attributeDivisors;ae[H]=1,z[H]===0&&(s.enableVertexAttribArray(H),z[H]=1),te[H]!==Z&&(s.vertexAttribDivisor(H,Z),te[H]=Z)}function L(){const H=l.newAttributes,Z=l.enabledAttributes;for(let ae=0,z=Z.length;ae<z;ae++)Z[ae]!==H[ae]&&(s.disableVertexAttribArray(ae),Z[ae]=0)}function N(H,Z,ae,z,te,ce,W){W===!0?s.vertexAttribIPointer(H,Z,ae,te,ce):s.vertexAttribPointer(H,Z,ae,z,te,ce)}function C(H,Z,ae,z){w();const te=z.attributes,ce=ae.getAttributes(),W=Z.defaultAttributeValues;for(const ee in ce){const Y=ce[ee];if(Y.location>=0){let Q=te[ee];if(Q===void 0&&(ee==="instanceMatrix"&&H.instanceMatrix&&(Q=H.instanceMatrix),ee==="instanceColor"&&H.instanceColor&&(Q=H.instanceColor)),Q!==void 0){const P=Q.normalized,J=Q.itemSize,_e=e.get(Q);if(_e===void 0)continue;const q=_e.buffer,ne=_e.type,xe=_e.bytesPerElement,ze=ne===s.INT||ne===s.UNSIGNED_INT||Q.gpuType===sh;if(Q.isInterleavedBufferAttribute){const me=Q.data,Pe=me.isInterleavedBuffer===!0?me.stride:me.itemSize,Et=Q.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let ut=0;ut<Y.locationSize;ut++)S(Y.location+ut,me.meshPerAttribute);H.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let ut=0;ut<Y.locationSize;ut++)x(Y.location+ut);s.bindBuffer(s.ARRAY_BUFFER,q);for(let ut=0;ut<Y.locationSize;ut++)N(Y.location+ut,J/Y.locationSize,ne,P,Pe*xe,(Et+J/Y.locationSize*ut)*xe,ze)}else{if(Q.isInstancedBufferAttribute){for(let me=0;me<Y.locationSize;me++)S(Y.location+me,Q.meshPerAttribute);H.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let me=0;me<Y.locationSize;me++)x(Y.location+me);s.bindBuffer(s.ARRAY_BUFFER,q);for(let me=0;me<Y.locationSize;me++)N(Y.location+me,J/Y.locationSize,ne,P,J*xe,J/Y.locationSize*me*xe,ze)}}else if(W!==void 0){const P=W[ee];if(P!==void 0)switch(P.length){case 2:s.vertexAttrib2fv(Y.location,P);break;case 3:s.vertexAttrib3fv(Y.location,P);break;case 4:s.vertexAttrib4fv(Y.location,P);break;default:s.vertexAttrib1fv(Y.location,P)}}}}L()}function U(){$();for(const H in r){const Z=r[H];for(const ae in Z){const z=Z[ae];for(const te in z){const ce=z[te];for(const W in ce)m(ce[W].object),delete ce[W];delete z[te]}}delete r[H]}}function I(H){if(r[H.id]===void 0)return;const Z=r[H.id];for(const ae in Z){const z=Z[ae];for(const te in z){const ce=z[te];for(const W in ce)m(ce[W].object),delete ce[W];delete z[te]}}delete r[H.id]}function E(H){for(const Z in r){const ae=r[Z];for(const z in ae){const te=ae[z];if(te[H.id]===void 0)continue;const ce=te[H.id];for(const W in ce)m(ce[W].object),delete ce[W];delete te[H.id]}}}function b(H){for(const Z in r){const ae=r[Z],z=H.isInstancedMesh===!0?H.id:0,te=ae[z];if(te!==void 0){for(const ce in te){const W=te[ce];for(const ee in W)m(W[ee].object),delete W[ee];delete te[ce]}delete ae[z],Object.keys(ae).length===0&&delete r[Z]}}}function $(){B(),u=!0,l!==o&&(l=o,h(l.object))}function B(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:f,reset:$,resetDefaultState:B,dispose:U,releaseStatesOfGeometry:I,releaseStatesOfObject:b,releaseStatesOfProgram:E,initAttributes:w,enableAttribute:x,disableUnusedAttributes:L}}function P1(s,e,t){let r;function o(d){r=d}function l(d,h){s.drawArrays(r,d,h),t.update(h,r,1)}function u(d,h,m){m!==0&&(s.drawArraysInstanced(r,d,h,m),t.update(h,r,m))}function f(d,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,d,0,h,0,m);let v=0;for(let y=0;y<m;y++)v+=h[y];t.update(v,r,1)}this.setMode=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=f}function L1(s,e,t,r){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(E){return!(E!==Gi&&r.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(E){const b=E===qi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==oi&&E!==Ci&&!b&&r.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function d(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const m=d(h);m!==h&&(ft("WebGLRenderer:",h,"not supported, using",m,"instead."),h=m);const _=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),v=t.logarithmicDepthBuffer===!0&&_===!1;t.reversedDepthBuffer===!0&&_===!1&&ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&_===!0&&ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const y=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),S=s.getParameter(s.MAX_VERTEX_ATTRIBS),L=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),N=s.getParameter(s.MAX_VARYING_VECTORS),C=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),U=s.getParameter(s.MAX_SAMPLES),I=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:d,textureFormatReadable:u,textureTypeReadable:f,precision:h,logarithmicDepthBuffer:v,reversedDepthBuffer:_,maxTextures:y,maxVertexTextures:M,maxTextureSize:w,maxCubemapSize:x,maxAttributes:S,maxVertexUniforms:L,maxVaryings:N,maxFragmentUniforms:C,maxSamples:U,samples:I}}function N1(s){const e=this;let t=null,r=0,o=!1,l=!1;const u=new Or,f=new St,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(_,v){const y=_.length!==0||v||r!==0||o;return o=v,r=_.length,y},this.beginShadows=function(){l=!0,m(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(_,v){t=m(_,v,0)},this.setState=function(_,v,y){const M=_.clippingPlanes,w=_.clipIntersection,x=_.clipShadows,S=s.get(_);if(!o||M===null||M.length===0||l&&!x)l?m(null):h();else{const L=l?0:r,N=L*4;let C=S.clippingState||null;d.value=C,C=m(M,v,N,y);for(let U=0;U!==N;++U)C[U]=t[U];S.clippingState=C,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=L}};function h(){d.value!==t&&(d.value=t,d.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function m(_,v,y,M){const w=_!==null?_.length:0;let x=null;if(w!==0){if(x=d.value,M!==!0||x===null){const S=y+w*4,L=v.matrixWorldInverse;f.getNormalMatrix(L),(x===null||x.length<S)&&(x=new Float32Array(S));for(let N=0,C=y;N!==w;++N,C+=4)u.copy(_[N]).applyMatrix4(L,f),u.normal.toArray(x,C),x[C+3]=u.constant}d.value=x,d.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,x}}class Rh extends Wi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new rv(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new La(5,5,5),l=new dr({name:"CubemapFromEquirect",uniforms:mo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Jn,blending:lo});l.uniforms.tEquirect.value=t;const u=new pn(o,l),f=t.minFilter;return t.minFilter===zr&&(t.minFilter=Zn),new jd(1,10,this).update(e,u),t.minFilter=f,u.geometry.dispose(),u.material.dispose(),this}clear(e,t=!0,r=!0,o=!0){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,o);e.setRenderTarget(l)}}const i0=256,D1=3,I1=20,wv=256,Tv=16,U1=3,F1=new X,O1=new Xe;class zu{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new jd(1,10,null),this._boxMesh=new pn(new La(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,r=.1,o=100,l={}){const{size:u=256,position:f=F1}=l,d=this._renderer;this._setSize(u);const h=this._allocateTarget(),m=this._getSourceTarget(!0);t>0&&(m.texture.mipmapsAutoUpdate=!1);const _=d.autoClear,v=d.autoClearColor,y=d.autoClearDepth,M=d.autoClearStencil,w=e.background;d.autoClear=!0,d.autoClearColor=!0,d.autoClearDepth=!0,d.autoClearStencil=!0,w===null&&(e.background=d.getClearColor(O1));const x=new jd(r,o,m);return x.position.copy(f),x.update(d,e),d.autoClear=_,d.autoClearColor=v,d.autoClearDepth=y,d.autoClearStencil=M,e.background=w,t>0&&(m.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=o0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=s0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(i0,Z0(e))}_fromTexture(e,t){e.mapping===co||e.mapping===Sa?this._setSize(e.image.length===0?i0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const r=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(r),r}_allocateTarget(){const e=this._cubeSize,t=r0(e,!1,!1),r=Math.log2(e)-D1;for(let o=0;o<=r;o++)t.texture.mipmaps.push({width:e>>o,height:e>>o});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==t||e&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=r0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,r){const o=this._boxMesh,l=this._cubeCamera;o.material=r,l.renderTarget=e,l.activeMipmapLevel=t;const u=e.width>>t;e.viewport.set(0,0,u,u),l.update(this._renderer,o),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===co||e.mapping===Sa?(this._cubemapMaterial===null&&(this._cubemapMaterial=o0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=s0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=B1(),this._integrationMaterial=z1());const t=this._cubeSize,r=e.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;const l=this._integrationMaterial.uniforms;l.envMap.value=this._sourceTarget.texture,l.sourceLod.value=Math.log2(t/Tv);for(let u=0;u<=r;u++){const f=zu.lodToRoughness(u,r);if(u>r-U1)l.roughness.value=f,this._renderCube(e,u,this._integrationMaterial);else{const d=f>0?Math.log2(t)+.5*Math.log2(6/(wv*Math.pow(f,4)))+.5:0;o.roughness.value=f,o.lodBias.value=d,this._renderCube(e,u,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=k1());const r=this._blurMaterial,o=r.uniforms,l=this._sourceTarget;o.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,o.envMap.value=l.texture,this._renderCube(e,0,r),o.envMap.value=e.texture,this._renderCube(l,0,r)}}function r0(s,e,t){return new Rh(s,{minFilter:zr,generateMipmaps:e,type:qi,colorSpace:bu,depthBuffer:t})}function Na(s,e,t){return new dr({name:s,uniforms:e,vertexShader:Tt.cube_vert,fragmentShader:t,side:Jn,blending:lo,depthTest:!1,depthWrite:!1})}function B1(){return Na("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wv}u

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
	`)}function z1(){return Na("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tv}},`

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
	`)}function k1(){return Na("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${I1}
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
	`)}function s0(){return Na("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function o0(){return Na("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function H1(s){let e=new WeakMap,t=new WeakMap,r=null;function o(v,y=!1){return v==null?null:y?u(v):l(v)}function l(v){if(v&&v.isTexture){const y=v.mapping;if(y===bf||y===Pf)if(e.has(v)){const M=e.get(v).texture;return f(M,v.mapping)}else{const M=v.image;if(M&&M.height>0){const w=new Rh(M.height);return w.fromEquirectangularTexture(s,v),e.set(v,w),v.addEventListener("dispose",h),f(w.texture,v.mapping)}else return null}}return v}function u(v){if(v&&v.isTexture&&v.isPMREMTexture!==!0){const y=v.mapping,M=y===bf||y===Pf,w=y===co||y===Sa;if(M||w){let x=t.get(v);const S=x!==void 0?x.texture.pmremVersion:0;if(v.isRenderTargetTexture&&v.pmremVersion!==S)return r===null&&(r=new zu(s)),x=M?r.fromEquirectangular(v,x):r.fromCubemap(v,x),x.texture.pmremVersion=v.pmremVersion,t.set(v,x),x.texture;if(x!==void 0)return x.texture;{const L=v.image;return M&&L&&L.height>0||w&&L&&d(L)?(r===null&&(r=new zu(s)),x=M?r.fromEquirectangular(v):r.fromCubemap(v),x.texture.pmremVersion=v.pmremVersion,t.set(v,x),v.addEventListener("dispose",m),x.texture):null}}}return v}function f(v,y){return y===bf?v.mapping=co:y===Pf&&(v.mapping=Sa),v}function d(v){let y=0;const M=6;for(let w=0;w<M;w++)v[w]!==void 0&&y++;return y===M}function h(v){const y=v.target;y.removeEventListener("dispose",h);const M=e.get(y);M!==void 0&&(e.delete(y),M.dispose())}function m(v){const y=v.target;y.removeEventListener("dispose",m);const M=t.get(y);M!==void 0&&(t.delete(y),M.dispose())}function _(){e=new WeakMap,t=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:o,dispose:_}}function G1(s){const e={};function t(r){if(e[r]!==void 0)return e[r];const o=s.getExtension(r);return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&Eu("WebGLRenderer: "+r+" extension not supported."),o}}}function V1(s,e,t,r){const o={},l=new WeakMap,u=new FinalizationRegistry(M=>delete o[M]);function f(M){d(M.target)}function d(M){M.index!==null&&e.remove(M.index);for(const x in M.attributes)e.remove(M.attributes[x]);M.removeEventListener("dispose",f),delete o[M.id],u.unregister(M);const w=l.get(M);w&&(e.remove(w),l.delete(M)),r.releaseStatesOfGeometry(M),M.isInstancedBufferGeometry===!0&&delete M._maxInstanceCount,t.memory.geometries--}function h(M,w){return o[w.id]!==void 0||(w.addEventListener("dispose",f),o[w.id]=new WeakRef(w),u.register(w,w.id,w),t.memory.geometries++),w}function m(M){const w=M.attributes;for(const x in w)e.update(w[x],s.ARRAY_BUFFER)}function _(M){const w=M.index,x=M.attributes.position;let S=0;if(x===void 0)return;const L=w!==null?w.array.length:x.array.length/3-1,N=x.count>=65535?ev:j0,C=new N(Math.ceil(L/3)*6,1),U=C.array;if(w!==null){const E=w.array;S=w.version;for(let b=0,$=0;b<L;b+=3){const B=E[b+0],H=E[b+1],Z=E[b+2];U[$++]=B,U[$++]=H,U[$++]=H,U[$++]=Z,U[$++]=Z,U[$++]=B}}else{S=x.version;for(let E=0,b=0;E<L;E+=3){const $=E+0,B=E+1,H=E+2;U[b++]=$,U[b++]=B,U[b++]=B,U[b++]=H,U[b++]=H,U[b++]=$}}C.version=S;const I=l.get(M);I&&e.remove(I),l.set(M,C)}function v(M){const w=l.get(M);if(w){const x=M.index;x!==null&&w.version<x.version&&_(M)}else _(M);return l.get(M)}function y(){for(const M in o){const w=o[M].deref();w!==void 0&&d(w)}}return{get:h,update:m,getWireframeAttribute:v,dispose:y}}function W1(s,e,t){let r;function o(_){r=_}let l,u;function f(_){l=_.type,u=_.bytesPerElement}function d(_,v){s.drawElements(r,v,l,_*u),t.update(v,r,1)}function h(_,v,y){y!==0&&(s.drawElementsInstanced(r,v,l,_*u,y),t.update(v,r,y))}function m(_,v,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,v,0,l,_,0,y);let w=0;for(let x=0;x<y;x++)w+=v[x];t.update(w,r,1)}this.setMode=o,this.setIndex=f,this.render=d,this.renderInstances=h,this.renderMultiDraw=m}function X1(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,u,f){switch(t.calls++,u){case s.TRIANGLES:t.triangles+=f*(l/3);break;case s.LINES:t.lines+=f*(l/2);break;case s.LINE_STRIP:t.lines+=f*(l-1);break;case s.LINE_LOOP:t.lines+=f*l;break;case s.POINTS:t.points+=f*l;break;default:Dt("WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function q1(s,e,t){const r=new WeakMap,o=new tn;function l(u,f,d){const h=u.morphTargetInfluences,m=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,_=m!==void 0?m.length:0;let v=r.get(f);if(v===void 0||v.count!==_){let B=function(){b.dispose(),r.delete(f),f.removeEventListener("dispose",B)};var y=B;v!==void 0&&v.texture.dispose();const M=f.morphAttributes.position!==void 0,w=f.morphAttributes.normal!==void 0,x=f.morphAttributes.color!==void 0,S=f.morphAttributes.position||[],L=f.morphAttributes.normal||[],N=f.morphAttributes.color||[];let C=0;M===!0&&(C=1),w===!0&&(C=2),x===!0&&(C=3);let U=f.attributes.position.count*C,I=1;U>e.maxTextureSize&&(I=Math.ceil(U/e.maxTextureSize),U=e.maxTextureSize);const E=new Float32Array(U*I*4*_),b=new J0(E,U,I,_);b.type=Ci,b.needsUpdate=!0;const $=C*4;for(let H=0;H<_;H++){const Z=S[H],ae=L[H],z=N[H],te=U*I*4*H;for(let ce=0;ce<Z.count;ce++){const W=ce*$;M===!0&&(o.fromBufferAttribute(Z,ce),E[te+W+0]=o.x,E[te+W+1]=o.y,E[te+W+2]=o.z,E[te+W+3]=0),w===!0&&(o.fromBufferAttribute(ae,ce),E[te+W+4]=o.x,E[te+W+5]=o.y,E[te+W+6]=o.z,E[te+W+7]=0),x===!0&&(o.fromBufferAttribute(z,ce),E[te+W+8]=o.x,E[te+W+9]=o.y,E[te+W+10]=o.z,E[te+W+11]=z.itemSize===4?o.w:1)}}v={count:_,texture:b,size:new Fe(U,I)},r.set(f,v),f.addEventListener("dispose",B)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)d.getUniforms().setValue(s,"morphTexture",u.morphTexture,t);else{let M=0;for(let x=0;x<h.length;x++)M+=h[x];const w=f.morphTargetsRelative?1:1-M;d.getUniforms().setValue(s,"morphTargetBaseInfluence",w),d.getUniforms().setValue(s,"morphTargetInfluences",h)}d.getUniforms().setValue(s,"morphTargetsTexture",v.texture,t),d.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}return{update:l}}function Y1(s,e,t,r,o){let l=new WeakMap;function u(h){const m=o.render.frame,_=h.geometry,v=e.get(h,_);if(l.get(v)!==m&&(e.update(v),l.set(v,m)),h.isInstancedMesh&&(h.hasEventListener("dispose",d)===!1&&h.addEventListener("dispose",d),l.get(h)!==m&&(t.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,s.ARRAY_BUFFER),l.set(h,m))),h.isSkinnedMesh){const y=h.skeleton;l.get(y)!==m&&(y.update(),l.set(y,m))}return v}function f(){l=new WeakMap}function d(h){const m=h.target;m.removeEventListener("dispose",d),r.releaseStatesOfObject(m),t.remove(m.instanceMatrix),m.instanceColor!==null&&t.remove(m.instanceColor)}return{update:u,dispose:f}}const $1={[N0]:"LINEAR_TONE_MAPPING",[D0]:"REINHARD_TONE_MAPPING",[I0]:"CINEON_TONE_MAPPING",[rh]:"ACES_FILMIC_TONE_MAPPING",[F0]:"AGX_TONE_MAPPING",[O0]:"NEUTRAL_TONE_MAPPING",[U0]:"CUSTOM_TONE_MAPPING"};function K1(s,e,t,r,o,l){const u=new Wi(e,t,{type:s,depthBuffer:o,stencilBuffer:l,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let f=null,d=null,h=null;const m=new hn;m.setAttribute("position",new yn([-1,3,0,-1,-1,0,3,-1,0],3)),m.setAttribute("uv",new yn([0,2,0,0,2,0],2));const _=new NS({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),v=new pn(m,_),y=new Sv(-1,1,1,-1,0,1);let M=null,w=null,x=!1,S,L=null,N=[],C=!1;this.setSize=function(U,I){u.setSize(U,I),f!==null&&f.setSize(U,I),d!==null&&d.setSize(U,I);for(let E=0;E<N.length;E++){const b=N[E];b.setSize&&b.setSize(U,I)}},this.setEffects=function(U){N=U,C=N.length>0&&N[0].isRenderPass===!0;const I=u.width,E=u.height;N.length>0&&f===null&&(f=new Wi(I,E,{type:qi,depthBuffer:!1,stencilBuffer:!1}),d=new Wi(I,E,{type:qi,depthBuffer:!1,stencilBuffer:!1}));const b=o===!0&&N.some($=>$.needsDepthTexture===!0);b!==(u.depthTexture!==null)&&(b===!0&&h===null&&(h=new ho(I,E),l===!0&&(h.format=kr,h.type=fo)),u.dispose(),u.depthTexture=b?h:null,u.resolveDepthBuffer=b,u.storeMultisampledDepthBuffer=b);for(let $=0;$<N.length;$++){const B=N[$];B.setSize&&B.setSize(I,E),b&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(h)}},this.begin=function(U,I){if(x||U.toneMapping===ur&&N.length===0)return!1;if(L=I,I!==null){const E=I.width,b=I.height;(u.width!==E||u.height!==b)&&this.setSize(E,b)}return C===!1&&U.setRenderTarget(u),S=U.toneMapping,U.toneMapping=ur,!0},this.hasRenderPass=function(){return C},this.end=function(U,I){U.toneMapping=S,x=!0;let E=u,b=f;for(let $=0;$<N.length;$++){const B=N[$];B.enabled!==!1&&(B.render(U,b,E,I),B.needsSwap!==!1&&(E=b,b=b===f?d:f))}if(M!==U.outputColorSpace||w!==U.toneMapping){M=U.outputColorSpace,w=U.toneMapping,_.defines={},Nt.getTransfer(M)===Vt&&(_.defines.SRGB_TRANSFER="");const $=$1[w];$&&(_.defines[$]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=E.texture,U.setRenderTarget(L),U.render(v,y),L=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){u.dispose(),f!==null&&f.dispose(),d!==null&&d.dispose(),m.dispose(),_.dispose()}}const Av=new zn,Rv=new ho(1,1),Cv=new ov(1),bv=new J0,Pv=new Ly,Lv=new rv,a0=[],l0=[],u0=new Float32Array(16),c0=new Float32Array(9),f0=new Float32Array(4);function vo(s,e,t){const r=s[0];if(r<=0||r>0)return s;const o=e*t;let l=a0[o];if(l===void 0&&(l=new Float32Array(o),a0[o]=l),e!==0){r.toArray(l,0);for(let u=1,f=0;u!==e;++u)f+=t,s[u].toArray(l,f)}return l}function Sn(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function Mn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function Xu(s,e){let t=l0[e];t===void 0&&(t=new Int32Array(e),l0[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function Z1(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function J1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;s.uniform2fv(this.addr,e),Mn(t,e)}}function Q1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Sn(t,e))return;s.uniform3fv(this.addr,e),Mn(t,e)}}function j1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;s.uniform4fv(this.addr,e),Mn(t,e)}}function ew(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(Sn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Mn(t,e)}else{if(Sn(t,r))return;f0.set(r),s.uniformMatrix2fv(this.addr,!1,f0),Mn(t,r)}}function tw(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(Sn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Mn(t,e)}else{if(Sn(t,r))return;c0.set(r),s.uniformMatrix3fv(this.addr,!1,c0),Mn(t,r)}}function nw(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(Sn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Mn(t,e)}else{if(Sn(t,r))return;u0.set(r),s.uniformMatrix4fv(this.addr,!1,u0),Mn(t,r)}}function iw(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function rw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;s.uniform2iv(this.addr,e),Mn(t,e)}}function sw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;s.uniform3iv(this.addr,e),Mn(t,e)}}function ow(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;s.uniform4iv(this.addr,e),Mn(t,e)}}function aw(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function lw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;s.uniform2uiv(this.addr,e),Mn(t,e)}}function uw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;s.uniform3uiv(this.addr,e),Mn(t,e)}}function cw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;s.uniform4uiv(this.addr,e),Mn(t,e)}}function qu(s){return s.version===0&&(s.compareFunction=Y0,s.needsUpdate=!0),s}function fw(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let l;this.type===s.SAMPLER_2D_SHADOW?l=qu(Rv):l=Av,t.setTexture2D(e||l,o)}function dw(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||Pv,o)}function hw(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let l;this.type===s.SAMPLER_CUBE_SHADOW?l=qu(Cv):l=Lv,t.setTextureCube(e||l,o)}function pw(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||bv,o)}function mw(s){switch(s){case 5126:return Z1;case 35664:return J1;case 35665:return Q1;case 35666:return j1;case 35674:return ew;case 35675:return tw;case 35676:return nw;case 5124:case 35670:return iw;case 35667:case 35671:return rw;case 35668:case 35672:return sw;case 35669:case 35673:return ow;case 5125:return aw;case 36294:return lw;case 36295:return uw;case 36296:return cw;case 35678:case 36198:case 36298:case 36306:case 35682:return fw;case 35679:case 36299:case 36307:return dw;case 35680:case 36300:case 36308:case 36293:return hw;case 36289:case 36303:case 36311:case 36292:return pw}}function gw(s,e){s.uniform1fv(this.addr,e)}function vw(s,e){const t=vo(e,this.size,2);s.uniform2fv(this.addr,t)}function _w(s,e){const t=vo(e,this.size,3);s.uniform3fv(this.addr,t)}function xw(s,e){const t=vo(e,this.size,4);s.uniform4fv(this.addr,t)}function yw(s,e){const t=vo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Sw(s,e){const t=vo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Mw(s,e){const t=vo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Ew(s,e){s.uniform1iv(this.addr,e)}function ww(s,e){s.uniform2iv(this.addr,e)}function Tw(s,e){s.uniform3iv(this.addr,e)}function Aw(s,e){s.uniform4iv(this.addr,e)}function Rw(s,e){s.uniform1uiv(this.addr,e)}function Cw(s,e){s.uniform2uiv(this.addr,e)}function bw(s,e){s.uniform3uiv(this.addr,e)}function Pw(s,e){s.uniform4uiv(this.addr,e)}function Lw(s,e,t){const r=this.cache,o=e.length,l=Xu(t,o);Sn(r,l)||(s.uniform1iv(this.addr,l),Mn(r,l));let u;this.type===s.SAMPLER_2D_SHADOW?u=qu(Rv):u=Av;for(let f=0;f!==o;++f)t.setTexture2D(e[f]||u,l[f])}function Nw(s,e,t){const r=this.cache,o=e.length,l=Xu(t,o);Sn(r,l)||(s.uniform1iv(this.addr,l),Mn(r,l));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||Pv,l[u])}function Dw(s,e,t){const r=this.cache,o=e.length,l=Xu(t,o);Sn(r,l)||(s.uniform1iv(this.addr,l),Mn(r,l));let u;this.type===s.SAMPLER_CUBE_SHADOW?u=qu(Cv):u=Lv;for(let f=0;f!==o;++f)t.setTextureCube(e[f]||u,l[f])}function Iw(s,e,t){const r=this.cache,o=e.length,l=Xu(t,o);Sn(r,l)||(s.uniform1iv(this.addr,l),Mn(r,l));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||bv,l[u])}function Uw(s){switch(s){case 5126:return gw;case 35664:return vw;case 35665:return _w;case 35666:return xw;case 35674:return yw;case 35675:return Sw;case 35676:return Mw;case 5124:case 35670:return Ew;case 35667:case 35671:return ww;case 35668:case 35672:return Tw;case 35669:case 35673:return Aw;case 5125:return Rw;case 36294:return Cw;case 36295:return bw;case 36296:return Pw;case 35678:case 36198:case 36298:case 36306:case 35682:return Lw;case 35679:case 36299:case 36307:return Nw;case 35680:case 36300:case 36308:case 36293:return Dw;case 36289:case 36303:case 36311:case 36292:return Iw}}class Fw{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=mw(t.type)}}class Ow{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Uw(t.type)}}class Bw{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let l=0,u=o.length;l!==u;++l){const f=o[l];f.setValue(e,t[f.id],r)}}}const sd=/(\w+)(\])?(\[|\.)?/g;function d0(s,e){s.seq.push(e),s.map[e.id]=e}function zw(s,e,t){const r=s.name,o=r.length;for(sd.lastIndex=0;;){const l=sd.exec(r),u=sd.lastIndex;let f=l[1];const d=l[2]==="]",h=l[3];if(d&&(f=f|0),h===void 0||h==="["&&u+2===o){d0(t,h===void 0?new Fw(f,s,e):new Ow(f,s,e));break}else{let _=t.map[f];_===void 0&&(_=new Bw(f),d0(t,_)),t=_}}}class Au{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let u=0;u<r;++u){const f=e.getActiveUniform(t,u),d=e.getUniformLocation(t,f.name);zw(f,d,this)}const o=[],l=[];for(const u of this.seq)u.type===e.SAMPLER_2D_SHADOW||u.type===e.SAMPLER_CUBE_SHADOW||u.type===e.SAMPLER_2D_ARRAY_SHADOW?o.push(u):l.push(u);o.length>0&&(this.seq=o.concat(l))}setValue(e,t,r,o){const l=this.map[t];l!==void 0&&l.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let l=0,u=t.length;l!==u;++l){const f=t[l],d=r[f.id];d.needsUpdate!==!1&&f.setValue(e,d.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,l=e.length;o!==l;++o){const u=e[o];u.id in t&&r.push(u)}return r}}function h0(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const kw=37297;let Hw=0;function Gw(s,e){const t=s.split(`
`),r=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=o;u<l;u++){const f=u+1;r.push(`${f===e?">":" "} ${f}: ${t[u]}`)}return r.join(`
`)}const p0=new St;function Vw(s){Nt._getMatrix(p0,Nt.workingColorSpace,s);const e=`mat3( ${p0.elements.map(t=>t.toFixed(4))} )`;switch(Nt.getTransfer(s)){case Pu:return[e,"LinearTransferOETF"];case Vt:return[e,"sRGBTransferOETF"];default:return ft("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function m0(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),l=(s.getShaderInfoLog(e)||"").trim();if(r&&l==="")return"";const u=/ERROR: 0:(\d+)/.exec(l);if(u){const f=parseInt(u[1]);return t.toUpperCase()+`

`+l+`

`+Gw(s.getShaderSource(e),f)}else return l}function Ww(s,e){const t=Vw(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Xw={[N0]:"Linear",[D0]:"Reinhard",[I0]:"Cineon",[rh]:"ACESFilmic",[F0]:"AgX",[O0]:"Neutral",[U0]:"Custom"};function qw(s,e){const t=Xw[e];return t===void 0?(ft("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const mu=new X;function Yw(){Nt.getLuminanceCoefficients(mu);const s=mu.x.toFixed(4),e=mu.y.toFixed(4),t=mu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $w(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function Kw(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function Zw(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const l=s.getActiveAttrib(e,o),u=l.name;let f=1;l.type===s.FLOAT_MAT2&&(f=2),l.type===s.FLOAT_MAT3&&(f=3),l.type===s.FLOAT_MAT4&&(f=4),t[u]={type:l.type,location:s.getAttribLocation(e,u),locationSize:f}}return t}function ha(s){return s!==""}function g0(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function v0(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Jw=/^[ \t]*#include +<([\w\d./]+)>/gm;function th(s){return s.replace(Jw,Qw)}function Qw(s,e){const t=Tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return th(t)}const jw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _0(s){return s.replace(jw,eT)}function eT(s,e,t,r){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function x0(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}const tT={[_u]:"SHADOWMAP_TYPE_PCF",[fa]:"SHADOWMAP_TYPE_VSM"};function nT(s){return tT[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const iT={[Sa]:"ENVMAP_MODE_REFRACTION"};function rT(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":iT[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const sT={[L0]:"ENVMAP_BLENDING_MULTIPLY",[Zx]:"ENVMAP_BLENDING_MIX",[Jx]:"ENVMAP_BLENDING_ADD"};function oT(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":sT[s.combine]||"ENVMAP_BLENDING_NONE"}function aT(s,e,t,r){const o=s.getContext(),l=t.defines;let u=t.vertexShader,f=t.fragmentShader;const d=nT(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",m=rT(t),_=oT(t),v=$w(t),y=Kw(l),M=o.createProgram();let w,x,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(w=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(ha).join(`
`),w.length>0&&(w+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(ha).join(`
`),x.length>0&&(x+=`
`)):(w=[x0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),x=[x0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+m:"",t.envMap?"#define "+_:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ur?"#define TONE_MAPPING":"",t.toneMapping!==ur?Tt.tonemapping_pars_fragment:"",t.toneMapping!==ur?qw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,Ww("linearToOutputTexel",t.outputColorSpace),Yw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ha).join(`
`)),u=th(u),u=g0(u,t),u=v0(u,t),f=th(f),f=g0(f,t),f=v0(f,t),u=_0(u),f=_0(f),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,w=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,x=["#define varying in",t.glslVersion===ug?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ug?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const L=S+w+u,N=S+x+f,C=h0(o,o.VERTEX_SHADER,L),U=h0(o,o.FRAGMENT_SHADER,N);o.attachShader(M,C),o.attachShader(M,U),t.index0AttributeName!==void 0?o.bindAttribLocation(M,0,t.index0AttributeName):t.hasPositionAttribute===!0&&o.bindAttribLocation(M,0,"position"),o.linkProgram(M);function I(B){if(s.debug.checkShaderErrors){const H=o.getProgramInfoLog(M)||"",Z=o.getShaderInfoLog(C)||"",ae=o.getShaderInfoLog(U)||"",z=H.trim(),te=Z.trim(),ce=ae.trim();let W=!0,ee=!0;if(o.getProgramParameter(M,o.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,M,C,U);else{const Y=m0(o,C,"vertex"),Q=m0(o,U,"fragment");Dt("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(M,o.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+z+`
`+Y+`
`+Q)}else z!==""?ft("WebGLProgram: Program Info Log:",z):(te===""||ce==="")&&(ee=!1);ee&&(B.diagnostics={runnable:W,programLog:z,vertexShader:{log:te,prefix:w},fragmentShader:{log:ce,prefix:x}})}o.deleteShader(C),o.deleteShader(U),E=new Au(o,M),b=Zw(o,M)}let E;this.getUniforms=function(){return E===void 0&&I(this),E};let b;this.getAttributes=function(){return b===void 0&&I(this),b};let $=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return $===!1&&($=o.getProgramParameter(M,kw)),$},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Hw++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=C,this.fragmentShader=U,this}let lT=0;class uT{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,r){const o=this._getShaderCacheForMaterial(e);return o.has(t)===!1&&(o.add(t),t.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new cT(e),t.set(e,r)),r}}class cT{constructor(e){this.id=lT++,this.code=e,this.usedTimes=0}}function fT(s){return s===ds||s===Ru||s===Cu}function dT(s,e,t,r,o,l){const u=new gh,f=new uT,d=new Set,h=[],m=new Map,_=r.logarithmicDepthBuffer,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(E){return d.add(E),E===0?"uv":`uv${E}`}function M(E,b,$,B,H,Z){const ae=B.fog,z=H.geometry,te=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,ce=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,W=e.get(E.envMap||te,ce),ee=v[E.type];let Y=r.precision;E.precision!==null&&(Y=r.getMaxPrecision(E.precision),Y!==E.precision&&ft("WebGLProgram.getParameters:",E.precision,"not supported, using",Y,"instead."));const Q=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,P=Q!==void 0?Q.length:0;let J=0;z.morphAttributes.position!==void 0&&(J=1),z.morphAttributes.normal!==void 0&&(J=2),z.morphAttributes.color!==void 0&&(J=3);let _e,q,ne,xe;if(ee){const We=Hi[ee];_e=We.vertexShader,q=We.fragmentShader}else{_e=E.vertexShader,q=E.fragmentShader;const We=f.getVertexShaderStage(E),Lt=f.getFragmentShaderStage(E);f.update(E,We,Lt),ne=We.id,xe=Lt.id}const ze=s.getRenderTarget(),me=s.state.buffers.depth.getReversed(),Pe=H.isInstancedMesh===!0,Et=H.isBatchedMesh===!0,ut=!!E.map,mt=!!E.matcap,xt=!!W,j=xt&&W.isPMREMTexture===!0,Se=!!E.aoMap,ye=!!E.lightMap,we=!!E.bumpMap&&E.wireframe===!1,Te=!!E.normalMap,it=!!E.displacementMap,Ye=!!E.emissiveMap,st=!!E.metalnessMap,Ge=!!E.roughnessMap,gt=E.anisotropy>0,G=E.clearcoat>0,Bt=E.diffuseRoughness>0,yt=E.dispersion>0,At=E.retroreflectivity>0,be=E.iridescence>0,Ut=E.sheen>0,Ke=E.transmission>0,$e=gt&&!!E.anisotropyMap,D=G&&!!E.clearcoatMap,T=G&&!!E.clearcoatNormalMap,re=G&&!!E.clearcoatRoughnessMap,Me=Bt&&!!E.diffuseRoughnessMap,ge=be&&!!E.iridescenceMap,Ie=be&&!!E.iridescenceThicknessMap,Be=Ut&&!!E.sheenColorMap,he=Ut&&!!E.sheenRoughnessMap,pe=!!E.specularMap,Ne=!!E.specularColorMap,O=!!E.specularIntensityMap,ve=Ke&&!!E.transmissionMap,de=Ke&&!!E.thicknessMap,Oe=!!E.gradientMap,Le=!!E.alphaMap,Ue=E.alphaTest>0,ot=!!E.alphaHash,Mt=!!E.extensions;let Re=ur;E.toneMapped&&(ze===null||ze.isXRRenderTarget===!0)&&(Re=s.toneMapping);const ct=j?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,vt={shaderID:ee,shaderType:E.type,shaderName:E.name,vertexShader:_e,fragmentShader:q,defines:E.defines,customVertexShaderID:ne,customFragmentShaderID:xe,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:Y,batching:Et,batchingColor:Et&&H._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&H.instanceColor!==null,instancingMorph:Pe&&H.morphTexture!==null,outputColorSpace:ze===null?s.outputColorSpace:ze.isXRRenderTarget===!0?ze.texture.colorSpace:Nt.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:ut,matcap:mt,envMap:xt,envMapMode:xt&&W.mapping,envMapPMREM:j,envMapMaxLod:j?ct.length-1:null,envMapSize:j?ct[0].width:null,aoMap:Se,lightMap:ye,bumpMap:we,normalMap:Te,displacementMap:it,emissiveMap:Ye,normalMapObjectSpace:Te&&E.normalMapType===ey,normalMapTangentSpace:Te&&E.normalMapType===$d,packedNormalMap:Te&&E.normalMapType===$d&&fT(E.normalMap.format),metalnessMap:st,roughnessMap:Ge,anisotropy:gt,anisotropyMap:$e,clearcoat:G,clearcoatMap:D,clearcoatNormalMap:T,clearcoatRoughnessMap:re,diffuseRoughness:Bt,diffuseRoughnessMap:Me,dispersion:yt,retroreflection:At,iridescence:be,iridescenceMap:ge,iridescenceThicknessMap:Ie,sheen:Ut,sheenColorMap:Be,sheenRoughnessMap:he,specularMap:pe,specularColorMap:Ne,specularIntensityMap:O,transmission:Ke,transmissionMap:ve,thicknessMap:de,gradientMap:Oe,opaque:E.transparent===!1&&E.blending===pa&&E.alphaToCoverage===!1,alphaMap:Le,alphaTest:Ue,alphaHash:ot,combine:E.combine,mapUv:ut&&y(E.map.channel),aoMapUv:Se&&y(E.aoMap.channel),lightMapUv:ye&&y(E.lightMap.channel),bumpMapUv:we&&y(E.bumpMap.channel),normalMapUv:Te&&y(E.normalMap.channel),displacementMapUv:it&&y(E.displacementMap.channel),emissiveMapUv:Ye&&y(E.emissiveMap.channel),metalnessMapUv:st&&y(E.metalnessMap.channel),roughnessMapUv:Ge&&y(E.roughnessMap.channel),anisotropyMapUv:$e&&y(E.anisotropyMap.channel),clearcoatMapUv:D&&y(E.clearcoatMap.channel),clearcoatNormalMapUv:T&&y(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&y(E.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Me&&y(E.diffuseRoughnessMap.channel),iridescenceMapUv:ge&&y(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&y(E.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&y(E.sheenColorMap.channel),sheenRoughnessMapUv:he&&y(E.sheenRoughnessMap.channel),specularMapUv:pe&&y(E.specularMap.channel),specularColorMapUv:Ne&&y(E.specularColorMap.channel),specularIntensityMapUv:O&&y(E.specularIntensityMap.channel),transmissionMapUv:ve&&y(E.transmissionMap.channel),thicknessMapUv:de&&y(E.thicknessMap.channel),alphaMapUv:Le&&y(E.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Te||gt),vertexNormals:!!z.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!z.attributes.uv&&(ut||Le),fog:!!ae,useFog:E.fog===!0,fogExp2:!!ae&&ae.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||z.attributes.normal===void 0&&Te===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:me,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:P,morphTextureStride:J,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:Z.filter(We=>We.texture!==null).length,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&$.length>0,shadowMapType:s.shadowMap.type,toneMapping:Re,decodeVideoTexture:ut&&E.map.isVideoTexture===!0&&Nt.getTransfer(E.map.colorSpace)===Vt,decodeVideoTextureEmissive:Ye&&E.emissiveMap.isVideoTexture===!0&&Nt.getTransfer(E.emissiveMap.colorSpace)===Vt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Ri,flipSided:E.side===Jn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Mt&&E.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&E.extensions.multiDraw===!0||Et)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return vt.vertexUv1s=d.has(1),vt.vertexUv2s=d.has(2),vt.vertexUv3s=d.has(3),d.clear(),vt}function w(E){const b=[];if(E.shaderID?b.push(E.shaderID):(b.push(E.customVertexShaderID),b.push(E.customFragmentShaderID)),E.defines!==void 0)for(const $ in E.defines)b.push($),b.push(E.defines[$]);return E.isRawShaderMaterial===!1&&(x(b,E),S(b,E),b.push(s.outputColorSpace)),b.push(E.customProgramCacheKey),b.join()}function x(E,b){E.push(b.precision),E.push(b.outputColorSpace),E.push(b.envMapMode),E.push(b.envMapPMREM),E.push(b.envMapMaxLod),E.push(b.envMapSize),E.push(b.mapUv),E.push(b.alphaMapUv),E.push(b.lightMapUv),E.push(b.aoMapUv),E.push(b.bumpMapUv),E.push(b.normalMapUv),E.push(b.displacementMapUv),E.push(b.emissiveMapUv),E.push(b.metalnessMapUv),E.push(b.roughnessMapUv),E.push(b.anisotropyMapUv),E.push(b.clearcoatMapUv),E.push(b.clearcoatNormalMapUv),E.push(b.clearcoatRoughnessMapUv),E.push(b.diffuseRoughnessMapUv),E.push(b.iridescenceMapUv),E.push(b.iridescenceThicknessMapUv),E.push(b.sheenColorMapUv),E.push(b.sheenRoughnessMapUv),E.push(b.specularMapUv),E.push(b.specularColorMapUv),E.push(b.specularIntensityMapUv),E.push(b.transmissionMapUv),E.push(b.thicknessMapUv),E.push(b.combine),E.push(b.fogExp2),E.push(b.sizeAttenuation),E.push(b.morphTargetsCount),E.push(b.numSunLights),E.push(b.numDirLights),E.push(b.numPointLights),E.push(b.numSpotLights),E.push(b.numSpotLightMaps),E.push(b.numHemiLights),E.push(b.numRectAreaLights),E.push(b.numSunLightShadows),E.push(b.numDirLightShadows),E.push(b.numPointLightShadows),E.push(b.numSpotLightShadows),E.push(b.numSpotLightShadowsWithMaps),E.push(b.numLightProbes),E.push(b.numLightProbeGrids),E.push(b.shadowMapType),E.push(b.toneMapping),E.push(b.numClippingPlanes),E.push(b.numClipIntersection),E.push(b.depthPacking)}function S(E,b){u.disableAll(),b.instancing&&u.enable(0),b.instancingColor&&u.enable(1),b.instancingMorph&&u.enable(2),b.matcap&&u.enable(3),b.envMap&&u.enable(4),b.normalMapObjectSpace&&u.enable(5),b.normalMapTangentSpace&&u.enable(6),b.clearcoat&&u.enable(7),b.iridescence&&u.enable(8),b.alphaTest&&u.enable(9),b.vertexColors&&u.enable(10),b.vertexAlphas&&u.enable(11),b.vertexUv1s&&u.enable(12),b.vertexUv2s&&u.enable(13),b.vertexUv3s&&u.enable(14),b.vertexTangents&&u.enable(15),b.anisotropy&&u.enable(16),b.alphaHash&&u.enable(17),b.batching&&u.enable(18),b.dispersion&&u.enable(19),b.retroreflection&&u.enable(24),b.diffuseRoughness&&u.enable(25),b.batchingColor&&u.enable(20),b.gradientMap&&u.enable(21),b.packedNormalMap&&u.enable(22),b.vertexNormals&&u.enable(23),E.push(u.mask),u.disableAll(),b.fog&&u.enable(0),b.useFog&&u.enable(1),b.flatShading&&u.enable(2),b.logarithmicDepthBuffer&&u.enable(3),b.reversedDepthBuffer&&u.enable(4),b.skinning&&u.enable(5),b.morphTargets&&u.enable(6),b.morphNormals&&u.enable(7),b.morphColors&&u.enable(8),b.premultipliedAlpha&&u.enable(9),b.shadowMapEnabled&&u.enable(10),b.doubleSided&&u.enable(11),b.flipSided&&u.enable(12),b.useDepthPacking&&u.enable(13),b.dithering&&u.enable(14),b.transmission&&u.enable(15),b.sheen&&u.enable(16),b.opaque&&u.enable(17),b.pointsUvs&&u.enable(18),b.decodeVideoTexture&&u.enable(19),b.decodeVideoTextureEmissive&&u.enable(20),b.alphaToCoverage&&u.enable(21),b.numLightProbeGrids>0&&u.enable(22),b.hasPositionAttribute&&u.enable(23),E.push(u.mask)}function L(E){const b=v[E.type];let $;if(b){const B=Hi[b];$=bS.clone(B.uniforms)}else $=E.uniforms;return $}function N(E,b){let $=m.get(b);return $!==void 0?++$.usedTimes:($=new aT(s,b,E,o),h.push($),m.set(b,$)),$}function C(E){if(--E.usedTimes===0){const b=h.indexOf(E);h[b]=h[h.length-1],h.pop(),m.delete(E.cacheKey),E.destroy()}}function U(E){f.remove(E)}function I(){f.dispose()}return{getParameters:M,getProgramCacheKey:w,getUniforms:L,acquireProgram:N,releaseProgram:C,releaseShaderCache:U,programs:h,dispose:I}}function hT(){let s=new WeakMap;function e(u){return s.has(u)}function t(u){let f=s.get(u);return f===void 0&&(f={},s.set(u,f)),f}function r(u){s.delete(u)}function o(u,f,d){s.get(u)[f]=d}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:l}}function pT(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function y0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function S0(){const s=[];let e=0;const t=[],r=[],o=[];function l(){e=0,t.length=0,r.length=0,o.length=0}function u(v){let y=0;return v.isInstancedMesh&&(y+=2),v.isSkinnedMesh&&(y+=1),y}function f(v,y,M,w,x,S){let L=s[e];return L===void 0?(L={id:v.id,object:v,geometry:y,material:M,materialVariant:u(v),groupOrder:w,renderOrder:v.renderOrder,z:x,group:S},s[e]=L):(L.id=v.id,L.object=v,L.geometry=y,L.material=M,L.materialVariant=u(v),L.groupOrder=w,L.renderOrder=v.renderOrder,L.z=x,L.group=S),e++,L}function d(v,y,M,w,x,S,L){L.reversedDepth===!0&&(x=-x);const N=f(v,y,M,w,x,S);M.transmission>0?r.push(N):M.transparent===!0?o.push(N):t.push(N)}function h(v,y,M,w,x,S){const L=f(v,y,M,w,x,S);M.transmission>0?r.unshift(L):M.transparent===!0?o.unshift(L):t.unshift(L)}function m(v,y){t.length>1&&t.sort(v||pT),r.length>1&&r.sort(y||y0),o.length>1&&o.sort(y||y0)}function _(){for(let v=e,y=s.length;v<y;v++){const M=s[v];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:r,transparent:o,init:l,push:d,unshift:h,finish:_,sort:m}}function mT(){let s=new WeakMap;function e(r,o){const l=s.get(r);let u;return l===void 0?(u=new S0,s.set(r,[u])):o>=l.length?(u=new S0,l.push(u)):u=l[o],u}function t(){s=new WeakMap}return{get:e,dispose:t}}function gT(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new Xe};break;case"SpotLight":t={position:new X,direction:new X,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new X,halfWidth:new X,halfHeight:new X};break}return s[e.id]=t,t}}}function vT(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let _T=0;function xT(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function yT(s){const e=new gT,t=vT(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new X);const o=new X,l=new Ht,u=new Ht;function f(h){let m=0,_=0,v=0;for(let Z=0;Z<9;Z++)r.probe[Z].set(0,0,0);let y=0,M=0,w=0,x=0,S=0,L=0,N=0,C=0,U=0,I=0,E=0,b=0,$=0,B=0;h.sort(xT);for(let Z=0,ae=h.length;Z<ae;Z++){const z=h[Z],te=z.color,ce=z.intensity,W=z.distance;let ee=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===ds?ee=z.shadow.map.texture:ee=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)m+=te.r*ce,_+=te.g*ce,v+=te.b*ce;else if(z.isLightProbe){for(let Y=0;Y<9;Y++)r.probe[Y].addScaledVector(z.sh.coefficients[Y],ce);B++}else if(z.isSunLight){const Y=e.get(z);if(Y.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const Q=z.shadow,P=t.get(z);P.shadowIntensity=Q.intensity,P.shadowBias=Q.bias,P.shadowNormalBias=Q.normalBias,P.shadowRadius=Q.radius,P.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),r.sunShadow[M]=P,r.sunShadowMap[M]=ee;const J=Q.getViewportCount();for(let _e=0;_e<J;_e++)r.sunShadowMatrix[w+_e]=Q.getMatrix(_e),r.sunShadowCascade[w+_e]=Q._cascadeData[_e];w+=J,M++}r.sun[y]=Y,y++}else if(z.isDirectionalLight){const Y=e.get(z);if(Y.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const Q=z.shadow,P=t.get(z);P.shadowIntensity=Q.intensity,P.shadowBias=Q.bias,P.shadowNormalBias=Q.normalBias,P.shadowRadius=Q.radius,P.shadowMapSize=Q.mapSize,r.directionalShadow[x]=P,r.directionalShadowMap[x]=ee,r.directionalShadowMatrix[x]=z.shadow.matrix,U++}r.directional[x]=Y,x++}else if(z.isSpotLight){const Y=e.get(z);Y.position.setFromMatrixPosition(z.matrixWorld),Y.color.copy(te).multiplyScalar(ce),Y.distance=W,Y.coneCos=Math.cos(z.angle),Y.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),Y.decay=z.decay,r.spot[L]=Y;const Q=z.shadow;if(z.map&&(r.spotLightMap[b]=z.map,b++,Q.updateMatrices(z),z.castShadow&&$++),r.spotLightMatrix[L]=Q.matrix,z.castShadow){const P=t.get(z);P.shadowIntensity=Q.intensity,P.shadowBias=Q.bias,P.shadowNormalBias=Q.normalBias,P.shadowRadius=Q.radius,P.shadowMapSize=Q.mapSize,r.spotShadow[L]=P,r.spotShadowMap[L]=ee,E++}L++}else if(z.isRectAreaLight){const Y=e.get(z);Y.color.copy(te).multiplyScalar(ce),Y.halfWidth.set(z.width*.5,0,0),Y.halfHeight.set(0,z.height*.5,0),r.rectArea[N]=Y,N++}else if(z.isPointLight){const Y=e.get(z);if(Y.color.copy(z.color).multiplyScalar(z.intensity),Y.distance=z.distance,Y.decay=z.decay,z.castShadow){const Q=z.shadow,P=t.get(z);P.shadowIntensity=Q.intensity,P.shadowBias=Q.bias,P.shadowNormalBias=Q.normalBias,P.shadowRadius=Q.radius,P.shadowMapSize=Q.mapSize,P.shadowCameraNear=Q.camera.near,P.shadowCameraFar=Q.camera.far,r.pointShadow[S]=P,r.pointShadowMap[S]=ee,r.pointShadowMatrix[S]=z.shadow.matrix,I++}r.point[S]=Y,S++}else if(z.isHemisphereLight){const Y=e.get(z);Y.skyColor.copy(z.color).multiplyScalar(ce),Y.groundColor.copy(z.groundColor).multiplyScalar(ce),r.hemi[C]=Y,C++}}N>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=qe.LTC_FLOAT_1,r.rectAreaLTC2=qe.LTC_FLOAT_2):(r.rectAreaLTC1=qe.LTC_HALF_1,r.rectAreaLTC2=qe.LTC_HALF_2)),r.ambient[0]=m,r.ambient[1]=_,r.ambient[2]=v;const H=r.hash;(H.sunLength!==y||H.directionalLength!==x||H.pointLength!==S||H.spotLength!==L||H.rectAreaLength!==N||H.hemiLength!==C||H.numSunShadows!==M||H.numDirectionalShadows!==U||H.numPointShadows!==I||H.numSpotShadows!==E||H.numSpotMaps!==b||H.numLightProbes!==B)&&(r.sun.length=y,r.directional.length=x,r.spot.length=L,r.rectArea.length=N,r.point.length=S,r.hemi.length=C,r.sunShadow.length=M,r.sunShadowMap.length=M,r.sunShadowMatrix.length=w,r.sunShadowCascade.length=w,r.directionalShadow.length=U,r.directionalShadowMap.length=U,r.directionalShadowMatrix.length=U,r.pointShadow.length=I,r.pointShadowMap.length=I,r.pointShadowMatrix.length=I,r.spotShadow.length=E,r.spotShadowMap.length=E,r.spotLightMatrix.length=E+b-$,r.spotLightMap.length=b,r.numSpotLightShadowsWithMaps=$,r.numLightProbes=B,H.sunLength=y,H.directionalLength=x,H.pointLength=S,H.spotLength=L,H.rectAreaLength=N,H.hemiLength=C,H.numSunShadows=M,H.numDirectionalShadows=U,H.numPointShadows=I,H.numSpotShadows=E,H.numSpotMaps=b,H.numLightProbes=B,r.version=_T++)}function d(h,m){let _=0,v=0,y=0,M=0,w=0,x=0;const S=m.matrixWorldInverse;for(let L=0,N=h.length;L<N;L++){const C=h[L];if(C.isSunLight){const U=r.sun[_];U.direction.setFromMatrixPosition(C.matrixWorld),U.direction.transformDirection(S),_++}else if(C.isDirectionalLight){const U=r.directional[v];U.direction.setFromMatrixPosition(C.matrixWorld),o.setFromMatrixPosition(C.target.matrixWorld),U.direction.sub(o),U.direction.transformDirection(S),v++}else if(C.isSpotLight){const U=r.spot[M];U.position.setFromMatrixPosition(C.matrixWorld),U.position.applyMatrix4(S),U.direction.setFromMatrixPosition(C.matrixWorld),o.setFromMatrixPosition(C.target.matrixWorld),U.direction.sub(o),U.direction.transformDirection(S),M++}else if(C.isRectAreaLight){const U=r.rectArea[w];U.position.setFromMatrixPosition(C.matrixWorld),U.position.applyMatrix4(S),u.identity(),l.copy(C.matrixWorld),l.premultiply(S),u.extractRotation(l),U.halfWidth.set(C.width*.5,0,0),U.halfHeight.set(0,C.height*.5,0),U.halfWidth.applyMatrix4(u),U.halfHeight.applyMatrix4(u),w++}else if(C.isPointLight){const U=r.point[y];U.position.setFromMatrixPosition(C.matrixWorld),U.position.applyMatrix4(S),y++}else if(C.isHemisphereLight){const U=r.hemi[x];U.direction.setFromMatrixPosition(C.matrixWorld),U.direction.transformDirection(S),x++}}}return{setup:f,setupView:d,state:r}}function M0(s){const e=new yT(s),t=[],r=[],o=[];function l(_){m.camera=_,t.length=0,r.length=0,o.length=0}function u(_){_.isLightProbeGrid?o.push(_):t.push(_)}function f(_){r.push(_)}function d(){e.setup(t),o.sort((_,v)=>_.priority-v.priority||_.id-v.id)}function h(_){e.setupView(t,_)}const m={lightsArray:t,shadowsArray:r,lightProbeGridArray:o,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:l,state:m,setupLights:d,setupLightsView:h,pushLight:u,pushShadow:f}}function ST(s){let e=new WeakMap;function t(o,l=0){const u=e.get(o);let f;return u===void 0?(f=new M0(s),e.set(o,[f])):l>=u.length?(f=new M0(s),u.push(f)):f=u[l],f}function r(){e=new WeakMap}return{get:t,dispose:r}}const MT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ET=`uniform sampler2D shadow_pass;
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
}`,wT=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],TT=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],E0=new Ht,ca=new X,od=new X;function AT(s,e,t){let r=new Ta;const o=new Fe,l=new Fe,u=new tn,f=new DS,d=new IS,h={},m=t.maxTextureSize,_={[fs]:Jn,[Jn]:fs,[Ri]:Ri},v=new dr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:MT,fragmentShader:ET}),y=v.clone();y.defines.HORIZONTAL_PASS=1;const M=new hn;M.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new pn(M,v),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_u;let S=this.type;this.render=function(I,E,b){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||I.length===0)return;this.type===Lx&&(ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_u);const $=s.getRenderTarget(),B=s.getActiveCubeFace(),H=s.getActiveMipmapLevel(),Z=s.state;Z.setBlending(lo),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);const ae=S!==this.type;ae&&E.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(te=>te.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,te=I.length;z<te;z++){const ce=I[z],W=ce.shadow;if(W===void 0){ft("WebGLShadowMap:",ce,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;o.copy(W.mapSize);const ee=W.getFrameExtents();o.multiply(ee),l.copy(W.mapSize),(o.x>m||o.y>m)&&(o.x>m&&(l.x=Math.floor(m/ee.x),o.x=l.x*ee.x,W.mapSize.x=l.x),o.y>m&&(l.y=Math.floor(m/ee.y),o.y=l.y*ee.y,W.mapSize.y=l.y));const Y=s.state.buffers.depth.getReversed();if(W.camera._reversedDepth=Y,W.map===null||ae===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===fa){if(ce.isPointLight){ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Wi(o.x,o.y,{format:ds,type:qi,minFilter:Zn,magFilter:Zn,generateMipmaps:!1}),W.map.texture.name=ce.name+".shadowMap",W.map.depthTexture=new ho(o.x,o.y,Ci),W.map.depthTexture.name=ce.name+".shadowMapDepth",W.map.depthTexture.format=Hr,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ln,W.map.depthTexture.magFilter=Ln}else ce.isPointLight?(W.map=new Rh(o.x),W.map.depthTexture=new ov(o.x,Xi)):(W.map=new Wi(o.x,o.y),W.map.depthTexture=new ho(o.x,o.y,Xi)),W.map.depthTexture.name=ce.name+".shadowMap",W.map.depthTexture.format=Hr,this.type===_u?(W.map.depthTexture.compareFunction=Y?q0:X0,W.map.depthTexture.minFilter=Zn,W.map.depthTexture.magFilter=Zn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ln,W.map.depthTexture.magFilter=Ln);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==o.x||W.map.height!==o.y)&&W.map.setSize(o.x,o.y);const Q=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();ce.isPointLight!==!0&&W.updateMatrices(ce,b);const P=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:b.layers;for(let J=0;J<Q;J++){const _e=W.getCamera(J);if(ce.isPointLight){const q=W.camera,ne=W.matrix,xe=ce.distance||q.far;xe!==q.far&&(q.far=xe,q.updateProjectionMatrix()),ca.setFromMatrixPosition(ce.matrixWorld),q.position.copy(ca),od.copy(q.position),od.add(wT[J]),q.up.copy(TT[J]),q.lookAt(od),q.updateMatrixWorld(),ne.makeTranslation(-ca.x,-ca.y,-ca.z),E0.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),W._frustum.setFromProjectionMatrix(E0,q.coordinateSystem,q.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)s.setRenderTarget(W.map,J),s.clear();else{J===0&&(s.setRenderTarget(W.map),s.clear());const q=W.getViewport(J);u.set(l.x*q.x,l.y*q.y,l.x*q.z,l.y*q.w),Z.viewport(u)}r=W.getFrustum(J),C(E,b,_e,ce,P,this.type)}W.isPointLightShadow!==!0&&this.type===fa&&L(W,b),W.needsUpdate=!1}S=this.type,x.needsUpdate=!1,s.setRenderTarget($,B,H)};function L(I,E){const b=e.update(w);v.defines.VSM_SAMPLES!==I.blurSamples&&(v.defines.VSM_SAMPLES=I.blurSamples,y.defines.VSM_SAMPLES=I.blurSamples,v.needsUpdate=!0,y.needsUpdate=!0),I.mapPass===null?I.mapPass=new Wi(o.x,o.y,{format:ds,type:qi}):(I.mapPass.width!==I.map.width||I.mapPass.height!==I.map.height)&&I.mapPass.setSize(I.map.width,I.map.height),v.uniforms.shadow_pass.value=I.map.depthTexture,v.uniforms.resolution.value.set(I.map.width,I.map.height),v.uniforms.radius.value=I.radius,s.setRenderTarget(I.mapPass),s.clear(),s.renderBufferDirect(E,null,b,v,w,null),y.uniforms.shadow_pass.value=I.mapPass.texture,y.uniforms.resolution.value.set(I.map.width,I.map.height),y.uniforms.radius.value=I.radius,s.setRenderTarget(I.map),s.clear(),s.renderBufferDirect(E,null,b,y,w,null)}function N(I,E,b,$){let B=null;const H=b.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(H!==void 0)B=H;else if(B=b.isPointLight===!0?d:f,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const Z=B.uuid,ae=E.uuid;let z=h[Z];z===void 0&&(z={},h[Z]=z);let te=z[ae];te===void 0&&(te=B.clone(),z[ae]=te,E.addEventListener("dispose",U)),B=te}if(B.visible=E.visible,B.wireframe=E.wireframe,$===fa?B.side=E.shadowSide!==null?E.shadowSide:E.side:B.side=E.shadowSide!==null?E.shadowSide:_[E.side],B.alphaMap=E.alphaMap,B.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,B.map=E.map,B.clipShadows=E.clipShadows,B.clippingPlanes=E.clippingPlanes,B.clipIntersection=E.clipIntersection,B.displacementMap=E.displacementMap,B.displacementScale=E.displacementScale,B.displacementBias=E.displacementBias,B.wireframeLinewidth=E.wireframeLinewidth,B.linewidth=E.linewidth,b.isPointLight===!0&&B.isMeshDistanceMaterial===!0){const Z=s.properties.get(B);Z.light=b}return B}function C(I,E,b,$,B,H){if(I.visible===!1)return;if(I.layers.test(B)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&H===fa)&&(!I.frustumCulled||I.intersectsFrustum(r))){I.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,I.matrixWorld);const z=e.update(I),te=I.material;if(Array.isArray(te)){const ce=z.groups;for(let W=0,ee=ce.length;W<ee;W++){const Y=ce[W],Q=te[Y.materialIndex];if(Q&&Q.visible){const P=N(I,Q,$,H);I.onBeforeShadow(s,I,E,b,z,P,Y),s.renderBufferDirect(b,null,z,P,I,Y),I.onAfterShadow(s,I,E,b,z,P,Y)}}}else if(te.visible){const ce=N(I,te,$,H);I.onBeforeShadow(s,I,E,b,z,ce,null),s.renderBufferDirect(b,null,z,ce,I,null),I.onAfterShadow(s,I,E,b,z,ce,null)}}const ae=I.children;for(let z=0,te=ae.length;z<te;z++)C(ae[z],E,b,$,B,H)}function U(I){I.target.removeEventListener("dispose",U);for(const b in h){const $=h[b],B=I.target.uuid;B in $&&($[B].dispose(),delete $[B])}}}function RT(s,e){function t(){let O=!1;const ve=new tn;let de=null;const Oe=new tn(0,0,0,0);return{setMask:function(Le){de!==Le&&!O&&(s.colorMask(Le,Le,Le,Le),de=Le)},setLocked:function(Le){O=Le},setClear:function(Le,Ue,ot,Mt,Re){Re===!0&&(Le*=Mt,Ue*=Mt,ot*=Mt),ve.set(Le,Ue,ot,Mt),Oe.equals(ve)===!1&&(s.clearColor(Le,Ue,ot,Mt),Oe.copy(ve))},reset:function(){O=!1,de=null,Oe.set(-1,0,0,0)}}}function r(){let O=!1,ve=!1,de=null,Oe=null,Le=null;return{setReversed:function(Ue){if(ve!==Ue){const ot=e.get("EXT_clip_control");Ue?ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.ZERO_TO_ONE_EXT):ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.NEGATIVE_ONE_TO_ONE_EXT),ve=Ue;const Mt=Le;Le=null,this.setClear(Mt)}},getReversed:function(){return ve},setTest:function(Ue){Ue?me(s.DEPTH_TEST):Pe(s.DEPTH_TEST)},setMask:function(Ue){de!==Ue&&!O&&(s.depthMask(Ue),de=Ue)},setFunc:function(Ue){if(ve&&(Ue=cy[Ue]),Oe!==Ue){switch(Ue){case ud:s.depthFunc(s.NEVER);break;case cd:s.depthFunc(s.ALWAYS);break;case fd:s.depthFunc(s.LESS);break;case ya:s.depthFunc(s.LEQUAL);break;case dd:s.depthFunc(s.EQUAL);break;case hd:s.depthFunc(s.GEQUAL);break;case pd:s.depthFunc(s.GREATER);break;case md:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Oe=Ue}},setLocked:function(Ue){O=Ue},setClear:function(Ue){Le!==Ue&&(Le=Ue,ve&&(Ue=1-Ue),s.clearDepth(Ue))},reset:function(){O=!1,de=null,Oe=null,Le=null,ve=!1}}}function o(){let O=!1,ve=null,de=null,Oe=null,Le=null,Ue=null,ot=null,Mt=null,Re=null;return{setTest:function(ct){O||(ct?me(s.STENCIL_TEST):Pe(s.STENCIL_TEST))},setMask:function(ct){ve!==ct&&!O&&(s.stencilMask(ct),ve=ct)},setFunc:function(ct,vt,We){(de!==ct||Oe!==vt||Le!==We)&&(s.stencilFunc(ct,vt,We),de=ct,Oe=vt,Le=We)},setOp:function(ct,vt,We){(Ue!==ct||ot!==vt||Mt!==We)&&(s.stencilOp(ct,vt,We),Ue=ct,ot=vt,Mt=We)},setLocked:function(ct){O=ct},setClear:function(ct){Re!==ct&&(s.clearStencil(ct),Re=ct)},reset:function(){O=!1,ve=null,de=null,Oe=null,Le=null,Ue=null,ot=null,Mt=null,Re=null}}}const l=new t,u=new r,f=new o;let d={};const h=new WeakMap;let m={},_={},v={},y=new WeakMap,M=[],w=null,x=!1,S=null,L=null,N=null,C=null,U=null,I=null,E=null,b=new Xe(0,0,0),$=0,B=!1,H=null,Z=null,ae=null,z=null,te=null;const ce=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,ee=0;const Y=s.getParameter(s.VERSION);Y.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(Y)[1]),W=ee>=1):Y.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),W=ee>=2);let Q=null,P={};const J=s.getParameter(s.SCISSOR_BOX),_e=s.getParameter(s.VIEWPORT),q=new tn().fromArray(J),ne=new tn().fromArray(_e);function xe(O,ve,de,Oe){const Le=new Uint8Array(4),Ue=s.createTexture();s.bindTexture(O,Ue),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ot=0;ot<de;ot++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(ve,0,s.RGBA,1,1,Oe,0,s.RGBA,s.UNSIGNED_BYTE,Le):s.texImage2D(ve+ot,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Le);return Ue}const ze={};ze[s.TEXTURE_2D]=xe(s.TEXTURE_2D,s.TEXTURE_2D,1),ze[s.TEXTURE_CUBE_MAP]=xe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ze[s.TEXTURE_2D_ARRAY]=xe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ze[s.TEXTURE_3D]=xe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),f.setClear(0),me(s.DEPTH_TEST),u.setFunc(ya),we(!1),Te(og),me(s.CULL_FACE),Se(lo);function me(O){m[O]!==!0&&(s.enable(O),m[O]=!0)}function Pe(O){m[O]!==!1&&(s.disable(O),m[O]=!1)}function Et(O,ve){return v[O]!==ve?(s.bindFramebuffer(O,ve),v[O]=ve,O===s.DRAW_FRAMEBUFFER&&(v[s.FRAMEBUFFER]=ve),O===s.FRAMEBUFFER&&(v[s.DRAW_FRAMEBUFFER]=ve),!0):!1}function ut(O,ve){let de=M,Oe=!1;if(O){de=y.get(ve),de===void 0&&(de=[],y.set(ve,de));const Le=O.textures;if(de.length!==Le.length||de[0]!==s.COLOR_ATTACHMENT0){for(let Ue=0,ot=Le.length;Ue<ot;Ue++)de[Ue]=s.COLOR_ATTACHMENT0+Ue;de.length=Le.length,Oe=!0}}else de[0]!==s.BACK&&(de[0]=s.BACK,Oe=!0);Oe&&s.drawBuffers(de)}function mt(O){return w!==O?(s.useProgram(O),w=O,!0):!1}const xt={[ao]:s.FUNC_ADD,[Dx]:s.FUNC_SUBTRACT,[Ix]:s.FUNC_REVERSE_SUBTRACT};xt[Ux]=s.MIN,xt[Fx]=s.MAX;const j={[Ox]:s.ZERO,[Bx]:s.ONE,[zx]:s.SRC_COLOR,[b0]:s.SRC_ALPHA,[Xx]:s.SRC_ALPHA_SATURATE,[Vx]:s.DST_COLOR,[Hx]:s.DST_ALPHA,[kx]:s.ONE_MINUS_SRC_COLOR,[P0]:s.ONE_MINUS_SRC_ALPHA,[Wx]:s.ONE_MINUS_DST_COLOR,[Gx]:s.ONE_MINUS_DST_ALPHA,[qx]:s.CONSTANT_COLOR,[Yx]:s.ONE_MINUS_CONSTANT_COLOR,[$x]:s.CONSTANT_ALPHA,[Kx]:s.ONE_MINUS_CONSTANT_ALPHA};function Se(O,ve,de,Oe,Le,Ue,ot,Mt,Re,ct){if(O===lo){x===!0&&(Pe(s.BLEND),x=!1);return}if(x===!1&&(me(s.BLEND),x=!0),O!==Nx){if(O!==S||ct!==B){if((L!==ao||U!==ao)&&(s.blendEquation(s.FUNC_ADD),L=ao,U=ao),ct)switch(O){case pa:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Pi:s.blendFunc(s.ONE,s.ONE);break;case ag:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case lg:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Dt("WebGLState: Invalid blending: ",O);break}else switch(O){case pa:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Pi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ag:Dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lg:Dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Dt("WebGLState: Invalid blending: ",O);break}N=null,C=null,I=null,E=null,b.set(0,0,0),$=0,S=O,B=ct}return}Le=Le||ve,Ue=Ue||de,ot=ot||Oe,(ve!==L||Le!==U)&&(s.blendEquationSeparate(xt[ve],xt[Le]),L=ve,U=Le),(de!==N||Oe!==C||Ue!==I||ot!==E)&&(s.blendFuncSeparate(j[de],j[Oe],j[Ue],j[ot]),N=de,C=Oe,I=Ue,E=ot),(Mt.equals(b)===!1||Re!==$)&&(s.blendColor(Mt.r,Mt.g,Mt.b,Re),b.copy(Mt),$=Re),S=O,B=!1}function ye(O,ve){O.side===Ri?Pe(s.CULL_FACE):me(s.CULL_FACE);let de=O.side===Jn;ve&&(de=!de),we(de),O.blending===pa&&O.transparent===!1?Se(lo):Se(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),u.setFunc(O.depthFunc),u.setTest(O.depthTest),u.setMask(O.depthWrite),l.setMask(O.colorWrite);const Oe=O.stencilWrite;f.setTest(Oe),Oe&&(f.setMask(O.stencilWriteMask),f.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),f.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ye(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?me(s.SAMPLE_ALPHA_TO_COVERAGE):Pe(s.SAMPLE_ALPHA_TO_COVERAGE)}function we(O){H!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),H=O)}function Te(O){O!==bx?(me(s.CULL_FACE),O!==Z&&(O===og?s.cullFace(s.BACK):O===Px?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Pe(s.CULL_FACE),Z=O}function it(O){O!==ae&&(W&&s.lineWidth(O),ae=O)}function Ye(O,ve,de){O?(me(s.POLYGON_OFFSET_FILL),(z!==ve||te!==de)&&(z=ve,te=de,u.getReversed()&&(ve=-ve,de=-de),s.polygonOffset(ve,de))):Pe(s.POLYGON_OFFSET_FILL)}function st(O){O?me(s.SCISSOR_TEST):Pe(s.SCISSOR_TEST)}function Ge(O){O===void 0&&(O=s.TEXTURE0+ce-1),Q!==O&&(s.activeTexture(O),Q=O)}function gt(O,ve,de){de===void 0&&(Q===null?de=s.TEXTURE0+ce-1:de=Q);let Oe=P[de];Oe===void 0&&(Oe={type:void 0,texture:void 0},P[de]=Oe),(Oe.type!==O||Oe.texture!==ve)&&(Q!==de&&(s.activeTexture(de),Q=de),s.bindTexture(O,ve||ze[O]),Oe.type=O,Oe.texture=ve)}function G(){const O=P[Q];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Bt(){try{s.compressedTexImage2D(...arguments)}catch(O){Dt("WebGLState:",O)}}function yt(){try{s.compressedTexImage3D(...arguments)}catch(O){Dt("WebGLState:",O)}}function At(){try{s.texSubImage2D(...arguments)}catch(O){Dt("WebGLState:",O)}}function be(){try{s.texSubImage3D(...arguments)}catch(O){Dt("WebGLState:",O)}}function Ut(){try{s.compressedTexSubImage2D(...arguments)}catch(O){Dt("WebGLState:",O)}}function Ke(){try{s.compressedTexSubImage3D(...arguments)}catch(O){Dt("WebGLState:",O)}}function $e(){try{s.texStorage2D(...arguments)}catch(O){Dt("WebGLState:",O)}}function D(){try{s.texStorage3D(...arguments)}catch(O){Dt("WebGLState:",O)}}function T(){try{s.texImage2D(...arguments)}catch(O){Dt("WebGLState:",O)}}function re(){try{s.texImage3D(...arguments)}catch(O){Dt("WebGLState:",O)}}function Me(O){return _[O]!==void 0?_[O]:s.getParameter(O)}function ge(O,ve){_[O]!==ve&&(s.pixelStorei(O,ve),_[O]=ve)}function Ie(O){q.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),q.copy(O))}function Be(O){ne.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),ne.copy(O))}function he(O,ve){let de=h.get(ve);de===void 0&&(de=new WeakMap,h.set(ve,de));let Oe=de.get(O);Oe===void 0&&(Oe=s.getUniformBlockIndex(ve,O.name),s.uniformBlockBinding(ve,Oe,Oe),de.set(O,Oe))}function pe(O,ve,de){const Le=h.get(ve).get(O);d[Le]!==de&&(s.bindBufferBase(s.UNIFORM_BUFFER,Le,de),d[Le]=de)}function Ne(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),m={},_={},Q=null,P={},v={},d={},y=new WeakMap,M=[],w=null,x=!1,S=null,L=null,N=null,C=null,U=null,I=null,E=null,b=new Xe(0,0,0),$=0,B=!1,H=null,Z=null,ae=null,z=null,te=null,q.set(0,0,s.canvas.width,s.canvas.height),ne.set(0,0,s.canvas.width,s.canvas.height),l.reset(),u.reset(),f.reset()}return{buffers:{color:l,depth:u,stencil:f},enable:me,disable:Pe,bindFramebuffer:Et,drawBuffers:ut,useProgram:mt,setBlending:Se,setMaterial:ye,setFlipSided:we,setCullFace:Te,setLineWidth:it,setPolygonOffset:Ye,setScissorTest:st,activeTexture:Ge,bindTexture:gt,unbindTexture:G,compressedTexImage2D:Bt,compressedTexImage3D:yt,texImage2D:T,texImage3D:re,pixelStorei:ge,getParameter:Me,updateUBOMapping:he,uniformBlockBinding:pe,texStorage2D:$e,texStorage3D:D,texSubImage2D:At,texSubImage3D:be,compressedTexSubImage2D:Ut,compressedTexSubImage3D:Ke,scissor:Ie,viewport:Be,reset:Ne}}function CT(s,e,t,r,o,l,u){const f=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Fe,m=new WeakMap,_=new Set;let v;const y=new WeakMap,M=new Set,w=new FinalizationRegistry(D=>M.delete(D));let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(D,T){return x?new OffscreenCanvas(D,T):Lu("canvas")}function L(D,T,re){let Me=1;const ge=$e(D);if((ge.width>re||ge.height>re)&&(Me=re/Math.max(ge.width,ge.height)),Me<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const Ie=Math.floor(Me*ge.width),Be=Math.floor(Me*ge.height);v===void 0&&(v=S(Ie,Be));const he=T?S(Ie,Be):v;return he.width=Ie,he.height=Be,he.getContext("2d").drawImage(D,0,0,Ie,Be),ft("WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+Ie+"x"+Be+")."),he}else return"data"in D&&ft("WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),D;return D}function N(D){return D.generateMipmaps}function C(D){s.generateMipmap(D)}function U(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function I(D,T,re,Me,ge,Ie=!1){if(D!==null){if(s[D]!==void 0)return s[D];ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Be;Me&&(Be=e.get("EXT_texture_norm16"),Be||ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let he=T;if(T===s.RED&&(re===s.FLOAT&&(he=s.R32F),re===s.HALF_FLOAT&&(he=s.R16F),re===s.UNSIGNED_BYTE&&(he=s.R8),re===s.UNSIGNED_SHORT&&Be&&(he=Be.R16_EXT),re===s.SHORT&&Be&&(he=Be.R16_SNORM_EXT)),T===s.RED_INTEGER&&(re===s.UNSIGNED_BYTE&&(he=s.R8UI),re===s.UNSIGNED_SHORT&&(he=s.R16UI),re===s.UNSIGNED_INT&&(he=s.R32UI),re===s.BYTE&&(he=s.R8I),re===s.SHORT&&(he=s.R16I),re===s.INT&&(he=s.R32I)),T===s.RG&&(re===s.FLOAT&&(he=s.RG32F),re===s.HALF_FLOAT&&(he=s.RG16F),re===s.UNSIGNED_BYTE&&(he=s.RG8),re===s.UNSIGNED_SHORT&&Be&&(he=Be.RG16_EXT),re===s.SHORT&&Be&&(he=Be.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(re===s.UNSIGNED_BYTE&&(he=s.RG8UI),re===s.UNSIGNED_SHORT&&(he=s.RG16UI),re===s.UNSIGNED_INT&&(he=s.RG32UI),re===s.BYTE&&(he=s.RG8I),re===s.SHORT&&(he=s.RG16I),re===s.INT&&(he=s.RG32I)),T===s.RGB_INTEGER&&(re===s.UNSIGNED_BYTE&&(he=s.RGB8UI),re===s.UNSIGNED_SHORT&&(he=s.RGB16UI),re===s.UNSIGNED_INT&&(he=s.RGB32UI),re===s.BYTE&&(he=s.RGB8I),re===s.SHORT&&(he=s.RGB16I),re===s.INT&&(he=s.RGB32I)),T===s.RGBA_INTEGER&&(re===s.UNSIGNED_BYTE&&(he=s.RGBA8UI),re===s.UNSIGNED_SHORT&&(he=s.RGBA16UI),re===s.UNSIGNED_INT&&(he=s.RGBA32UI),re===s.BYTE&&(he=s.RGBA8I),re===s.SHORT&&(he=s.RGBA16I),re===s.INT&&(he=s.RGBA32I)),T===s.RGB&&(re===s.UNSIGNED_SHORT&&Be&&(he=Be.RGB16_EXT),re===s.SHORT&&Be&&(he=Be.RGB16_SNORM_EXT),re===s.UNSIGNED_INT_5_9_9_9_REV&&(he=s.RGB9_E5),re===s.UNSIGNED_INT_10F_11F_11F_REV&&(he=s.R11F_G11F_B10F)),T===s.RGBA){const pe=Ie?Pu:Nt.getTransfer(ge);re===s.FLOAT&&(he=s.RGBA32F),re===s.HALF_FLOAT&&(he=s.RGBA16F),re===s.UNSIGNED_BYTE&&(he=pe===Vt?s.SRGB8_ALPHA8:s.RGBA8),re===s.UNSIGNED_SHORT&&Be&&(he=Be.RGBA16_EXT),re===s.SHORT&&Be&&(he=Be.RGBA16_SNORM_EXT),re===s.UNSIGNED_SHORT_4_4_4_4&&(he=s.RGBA4),re===s.UNSIGNED_SHORT_5_5_5_1&&(he=s.RGB5_A1)}return(he===s.R16F||he===s.R32F||he===s.RG16F||he===s.RG32F||he===s.RGBA16F||he===s.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function E(D,T){let re;return D?T===null||T===Xi||T===fo?re=s.DEPTH24_STENCIL8:T===Ci?re=s.DEPTH32F_STENCIL8:T===Ma&&(re=s.DEPTH24_STENCIL8,ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Xi||T===fo?re=s.DEPTH_COMPONENT24:T===Ci?re=s.DEPTH_COMPONENT32F:T===Ma&&(re=s.DEPTH_COMPONENT16),re}function b(D,T){return N(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ln&&D.minFilter!==Zn?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function $(D){const T=new WeakRef(D);r.get(D).__ref=T,M.add(T),w.register(D,T,T)}function B(D){const T=r.get(D).__ref;T!==void 0&&(M.delete(T),w.unregister(T))}function H(D){ae(D.target)}function Z(D){z(D.target)}function ae(D){D.removeEventListener("dispose",H),B(D),ce(D),D.isVideoTexture&&m.delete(D),D.isHTMLTexture&&_.delete(D)}function z(D){D.removeEventListener("dispose",Z),B(D),ee(D)}function te(){for(const D of M){const T=D.deref();T!==void 0&&(T.isRenderTarget===!0?z(T):ae(T))}M.clear(),_.clear()}function ce(D){const T=r.get(D);if(T.__webglInit===void 0)return;const re=D.source,Me=y.get(re);if(Me){const ge=Me[T.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&W(D),Object.keys(Me).length===0&&y.delete(re)}r.remove(D)}function W(D){const T=r.get(D);s.deleteTexture(T.__webglTexture);const re=D.source,Me=y.get(re);delete Me[T.__cacheKey],u.memory.textures--}function ee(D){const T=r.get(D);T.__depthDisposeCallback&&T.__depthDisposeCallback();const re=D.depthTexture;if(re&&re.renderTarget===D&&ae(re),D.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(T.__webglFramebuffer[ge]))for(let Ie=0;Ie<T.__webglFramebuffer[ge].length;Ie++)s.deleteFramebuffer(T.__webglFramebuffer[ge][Ie]);else s.deleteFramebuffer(T.__webglFramebuffer[ge]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[ge])}else{if(Array.isArray(T.__webglFramebuffer))for(let ge=0;ge<T.__webglFramebuffer.length;ge++)s.deleteFramebuffer(T.__webglFramebuffer[ge]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ge=0;ge<T.__webglColorRenderbuffer.length;ge++)T.__webglColorRenderbuffer[ge]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[ge]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const Me=D.textures;for(let ge=0,Ie=Me.length;ge<Ie;ge++){const Be=r.get(Me[ge]);Be.__webglTexture&&(s.deleteTexture(Be.__webglTexture),u.memory.textures--),r.remove(Me[ge])}r.remove(D)}let Y=0;function Q(){Y=0}function P(){return Y}function J(D){Y=D}function _e(){const D=Y;return D>=o.maxTextures&&ft("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+o.maxTextures),Y+=1,D}function q(D){const T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.mipmapsAutoUpdate),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function ne(D,T){const re=r.get(D);if(D.isVideoTexture&&Ut(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&re.__version!==D.version){const Me=D.image;if(Me===null)ft("WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)ft("WebGLRenderer: Texture marked for update but image is incomplete");else{ye(re,D,T);return}}else D.isExternalTexture&&(re.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,re.__webglTexture,s.TEXTURE0+T)}function xe(D,T){const re=r.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&re.__version!==D.version){ye(re,D,T);return}else D.isExternalTexture&&(re.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,re.__webglTexture,s.TEXTURE0+T)}function ze(D,T){const re=r.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&re.__version!==D.version){ye(re,D,T);return}t.bindTexture(s.TEXTURE_3D,re.__webglTexture,s.TEXTURE0+T)}function me(D,T){const re=r.get(D);if(D.version>0&&re.__version!==D.version){we(re,D,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,re.__webglTexture,s.TEXTURE0+T)}const Pe={[gd]:s.REPEAT,[lr]:s.CLAMP_TO_EDGE,[vd]:s.MIRRORED_REPEAT},Et={[Ln]:s.NEAREST,[Qx]:s.NEAREST_MIPMAP_NEAREST,[Bl]:s.NEAREST_MIPMAP_LINEAR,[Zn]:s.LINEAR,[Lf]:s.LINEAR_MIPMAP_NEAREST,[zr]:s.LINEAR_MIPMAP_LINEAR},ut={[ny]:s.NEVER,[Y0]:s.ALWAYS,[iy]:s.LESS,[X0]:s.LEQUAL,[ry]:s.EQUAL,[q0]:s.GEQUAL,[sy]:s.GREATER,[oy]:s.NOTEQUAL};function mt(D,T){if(T.type===Ci&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Zn||T.magFilter===Lf||T.magFilter===Bl||T.magFilter===zr||T.minFilter===Zn||T.minFilter===Lf||T.minFilter===Bl||T.minFilter===zr)&&ft("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,Pe[T.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,Pe[T.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,Pe[T.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,Et[T.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,Et[T.minFilter]),T.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,ut[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ln||T.minFilter!==Bl&&T.minFilter!==zr||T.type===Ci&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||r.get(T).__currentAnisotropy){const re=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,o.getMaxAnisotropy())),r.get(T).__currentAnisotropy=T.anisotropy}}}function xt(D,T){let re=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",H),$(T));const Me=T.source;let ge=y.get(Me);ge===void 0&&(ge={},y.set(Me,ge));const Ie=q(T);if(Ie!==D.__cacheKey){ge[Ie]===void 0&&(ge[Ie]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,re=!0),ge[Ie].usedTimes++;const Be=ge[D.__cacheKey];Be!==void 0&&(ge[D.__cacheKey].usedTimes--,Be.usedTimes===0&&W(T)),D.__cacheKey=Ie,D.__webglTexture=ge[Ie].texture}return re}function j(D,T,re){return Math.floor(Math.floor(D/re)/T)}function Se(D,T,re,Me){const Ie=D.updateRanges;if(Ie.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,re,Me,T.data);else{Ie.sort((O,ve)=>O.start-ve.start);let Be=0;for(let O=1;O<Ie.length;O++){const ve=Ie[Be],de=Ie[O],Oe=ve.start+ve.count,Le=j(de.start,T.width,4),Ue=j(ve.start,T.width,4);de.start<=Oe+1&&Le===Ue&&j(de.start+de.count-1,T.width,4)===Le?ve.count=Math.max(ve.count,de.start+de.count-ve.start):(++Be,Ie[Be]=de)}Ie.length=Be+1;const he=t.getParameter(s.UNPACK_ROW_LENGTH),pe=t.getParameter(s.UNPACK_SKIP_PIXELS),Ne=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let O=0,ve=Ie.length;O<ve;O++){const de=Ie[O],Oe=Math.floor(de.start/4),Le=Math.ceil(de.count/4),Ue=Oe%T.width,ot=Math.floor(Oe/T.width),Mt=Le,Re=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Ue),t.pixelStorei(s.UNPACK_SKIP_ROWS,ot),t.texSubImage2D(s.TEXTURE_2D,0,Ue,ot,Mt,Re,re,Me,T.data)}D.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,he),t.pixelStorei(s.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ne)}}function ye(D,T,re){let Me=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Me=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Me=s.TEXTURE_3D);const ge=xt(D,T),Ie=T.source;t.bindTexture(Me,D.__webglTexture,s.TEXTURE0+re);const Be=r.get(Ie);if(Ie.version!==Be.__version||ge===!0){if(t.activeTexture(s.TEXTURE0+re),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const Re=Nt.getPrimaries(Nt.workingColorSpace),ct=T.colorSpace===Br?null:Nt.getPrimaries(T.colorSpace),vt=T.colorSpace===Br||Re===ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt)}t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let pe=L(T.image,!1,o.maxTextureSize);pe=Ke(T,pe);const Ne=l.convert(T.format,T.colorSpace),O=l.convert(T.type);let ve=I(T.internalFormat,Ne,O,T.normalized,T.colorSpace,T.isVideoTexture);mt(Me,T);let de;const Oe=T.mipmaps,Le=T.isVideoTexture!==!0,Ue=Be.__version===void 0||ge===!0,ot=Ie.dataReady,Mt=b(T,pe);if(T.isDepthTexture)ve=E(T.format===kr,T.type),Ue&&(Le?t.texStorage2D(s.TEXTURE_2D,1,ve,pe.width,pe.height):t.texImage2D(s.TEXTURE_2D,0,ve,pe.width,pe.height,0,Ne,O,null));else if(T.isDataTexture)if(Oe.length>0){Le&&Ue&&t.texStorage2D(s.TEXTURE_2D,Mt,ve,Oe[0].width,Oe[0].height);for(let Re=0,ct=Oe.length;Re<ct;Re++)de=Oe[Re],Le?ot&&t.texSubImage2D(s.TEXTURE_2D,Re,0,0,de.width,de.height,Ne,O,de.data):t.texImage2D(s.TEXTURE_2D,Re,ve,de.width,de.height,0,Ne,O,de.data);T.generateMipmaps=!1}else Le?(Ue&&t.texStorage2D(s.TEXTURE_2D,Mt,ve,pe.width,pe.height),ot&&Se(T,pe,Ne,O)):t.texImage2D(s.TEXTURE_2D,0,ve,pe.width,pe.height,0,Ne,O,pe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Le&&Ue&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Mt,ve,Oe[0].width,Oe[0].height,pe.depth);for(let Re=0,ct=Oe.length;Re<ct;Re++)if(de=Oe[Re],T.format!==Gi)if(Ne!==null)if(Le){if(ot)if(T.layerUpdates.size>0){const vt=n0(de.width,de.height,T.format,T.type);for(const We of T.layerUpdates){const Lt=de.data.subarray(We*vt/de.data.BYTES_PER_ELEMENT,(We+1)*vt/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Re,0,0,We,de.width,de.height,1,Ne,Lt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Re,0,0,0,de.width,de.height,pe.depth,Ne,de.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Re,ve,de.width,de.height,pe.depth,0,de.data,0,0);else ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Le?ot&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Re,0,0,0,de.width,de.height,pe.depth,Ne,O,de.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Re,ve,de.width,de.height,pe.depth,0,Ne,O,de.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Le&&Ue&&t.texStorage2D(s.TEXTURE_2D,Mt,ve,Oe[0].width,Oe[0].height);for(let Re=0,ct=Oe.length;Re<ct;Re++)de=Oe[Re],T.format!==Gi?Ne!==null?Le?ot&&t.compressedTexSubImage2D(s.TEXTURE_2D,Re,0,0,de.width,de.height,Ne,de.data):t.compressedTexImage2D(s.TEXTURE_2D,Re,ve,de.width,de.height,0,de.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Le?ot&&t.texSubImage2D(s.TEXTURE_2D,Re,0,0,de.width,de.height,Ne,O,de.data):t.texImage2D(s.TEXTURE_2D,Re,ve,de.width,de.height,0,Ne,O,de.data)}else if(T.isDataArrayTexture)if(Le){if(Ue&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Mt,ve,pe.width,pe.height,pe.depth),ot)if(T.layerUpdates.size>0){const Re=n0(pe.width,pe.height,T.format,T.type);for(const ct of T.layerUpdates){const vt=pe.data.subarray(ct*Re/pe.data.BYTES_PER_ELEMENT,(ct+1)*Re/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ct,pe.width,pe.height,1,Ne,O,vt)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Ne,O,pe.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ve,pe.width,pe.height,pe.depth,0,Ne,O,pe.data);else if(T.isData3DTexture)Le?(Ue&&t.texStorage3D(s.TEXTURE_3D,Mt,ve,pe.width,pe.height,pe.depth),ot&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Ne,O,pe.data)):t.texImage3D(s.TEXTURE_3D,0,ve,pe.width,pe.height,pe.depth,0,Ne,O,pe.data);else if(T.isFramebufferTexture){if(Ue)if(Le)t.texStorage2D(s.TEXTURE_2D,Mt,ve,pe.width,pe.height);else{let Re=pe.width,ct=pe.height;for(let vt=0;vt<Mt;vt++)t.texImage2D(s.TEXTURE_2D,vt,ve,Re,ct,0,Ne,O,null),Re>>=1,ct>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in s){const Re=s.canvas;if(Re.hasAttribute("layoutsubtree")||Re.setAttribute("layoutsubtree","true"),pe.parentNode!==Re){Re.appendChild(pe),_.add(T),Re.onpaint=ct=>{const vt=ct.changedElements;for(const We of _)vt.includes(We.image)&&(We.needsUpdate=!0)},Re.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,pe);else{const vt=s.RGBA,We=s.RGBA,Lt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,vt,We,Lt,pe)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Oe.length>0){if(Le&&Ue){const Re=$e(Oe[0]);t.texStorage2D(s.TEXTURE_2D,Mt,ve,Re.width,Re.height)}for(let Re=0,ct=Oe.length;Re<ct;Re++)de=Oe[Re],Le?ot&&t.texSubImage2D(s.TEXTURE_2D,Re,0,0,Ne,O,de):t.texImage2D(s.TEXTURE_2D,Re,ve,Ne,O,de);T.generateMipmaps=!1}else if(Le){if(Ue){const Re=$e(pe);t.texStorage2D(s.TEXTURE_2D,Mt,ve,Re.width,Re.height)}ot&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ne,O,pe)}else t.texImage2D(s.TEXTURE_2D,0,ve,Ne,O,pe);N(T)&&T.mipmapsAutoUpdate===!0&&C(Me),Be.__version=Ie.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function we(D,T,re){if(T.image.length!==6)return;const Me=xt(D,T),ge=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+re);const Ie=r.get(ge);if(ge.version!==Ie.__version||Me===!0){t.activeTexture(s.TEXTURE0+re);const Be=Nt.getPrimaries(Nt.workingColorSpace),he=T.colorSpace===Br?null:Nt.getPrimaries(T.colorSpace),pe=T.colorSpace===Br||Be===he?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);const Ne=T.isCompressedTexture||T.image[0].isCompressedTexture,O=T.image[0]&&T.image[0].isDataTexture,ve=[];for(let We=0;We<6;We++)!Ne&&!O?ve[We]=L(T.image[We],!0,o.maxCubemapSize):ve[We]=O?T.image[We].image:T.image[We],ve[We]=Ke(T,ve[We]);const de=ve[0],Oe=l.convert(T.format,T.colorSpace),Le=l.convert(T.type);let Ue=I(T.internalFormat,Oe,Le,T.normalized,T.colorSpace);const ot=T.isVideoTexture!==!0,Mt=Ie.__version===void 0||Me===!0,Re=ge.dataReady;let ct=b(T,de);mt(s.TEXTURE_CUBE_MAP,T);let vt;if(T.isDepthTexture){if(Ue=E(T.format===kr,T.type),Mt)if(ot)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Ue,de.width,de.height);else for(let We=0;We<6;We++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,Ue,de.width,de.height,0,Oe,Le,null)}else if(Ne){ot&&Mt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ct,Ue,de.width,de.height);for(let We=0;We<6;We++){vt=ve[We].mipmaps;for(let Lt=0;Lt<vt.length;Lt++){const Jt=vt[Lt];T.format!==Gi?Oe!==null?ot?Re&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+We,Lt,0,0,Jt.width,Jt.height,Oe,Jt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+We,Lt,Ue,Jt.width,Jt.height,0,Jt.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ot?Re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+We,Lt,0,0,Jt.width,Jt.height,Oe,Le,Jt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+We,Lt,Ue,Jt.width,Jt.height,0,Oe,Le,Jt.data)}}}else{if(vt=T.mipmaps,ot&&Mt){vt.length>0&&ct++;const We=$e(ve[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ct,Ue,We.width,We.height)}for(let We=0;We<6;We++)if(O){ot?Re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,0,0,ve[We].width,ve[We].height,Oe,Le,ve[We].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,Ue,ve[We].width,ve[We].height,0,Oe,Le,ve[We].data);for(let Lt=0;Lt<vt.length;Lt++){const Qn=vt[Lt].image[We].image;ot?Re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+We,Lt+1,0,0,Qn.width,Qn.height,Oe,Le,Qn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+We,Lt+1,Ue,Qn.width,Qn.height,0,Oe,Le,Qn.data)}}else{ot?Re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,0,0,Oe,Le,ve[We]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,Ue,Oe,Le,ve[We]);for(let Lt=0;Lt<vt.length;Lt++){const Jt=vt[Lt];ot?Re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+We,Lt+1,0,0,Oe,Le,Jt.image[We]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+We,Lt+1,Ue,Oe,Le,Jt.image[We])}}}N(T)&&T.mipmapsAutoUpdate===!0&&C(s.TEXTURE_CUBE_MAP),Ie.__version=ge.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function Te(D,T,re,Me,ge,Ie){const Be=l.convert(re.format,re.colorSpace),he=l.convert(re.type),pe=I(re.internalFormat,Be,he,re.normalized,re.colorSpace),Ne=r.get(T),O=r.get(re);if(O.__renderTarget=T,!Ne.__hasExternalTextures){const ve=Math.max(1,T.width>>Ie),de=Math.max(1,T.height>>Ie);ge===s.TEXTURE_3D||ge===s.TEXTURE_2D_ARRAY?t.texImage3D(ge,Ie,pe,ve,de,T.depth,0,Be,he,null):t.texImage2D(ge,Ie,pe,ve,de,0,Be,he,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),be(T)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Me,ge,O.__webglTexture,0,At(T)):(ge===s.TEXTURE_2D||ge>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Me,ge,O.__webglTexture,Ie),t.bindFramebuffer(s.FRAMEBUFFER,null)}function it(D,T,re){if(s.bindRenderbuffer(s.RENDERBUFFER,D),T.depthBuffer){const Me=T.depthTexture,ge=Me&&Me.isDepthTexture?Me.type:null,Ie=E(T.stencilBuffer,ge),Be=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;be(T)?f.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,At(T),Ie,T.width,T.height):re?s.renderbufferStorageMultisample(s.RENDERBUFFER,At(T),Ie,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Ie,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Be,s.RENDERBUFFER,D)}else{const Me=T.textures;for(let ge=0;ge<Me.length;ge++){const Ie=Me[ge],Be=l.convert(Ie.format,Ie.colorSpace),he=l.convert(Ie.type),pe=I(Ie.internalFormat,Be,he,Ie.normalized,Ie.colorSpace);be(T)?f.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,At(T),pe,T.width,T.height):re?s.renderbufferStorageMultisample(s.RENDERBUFFER,At(T),pe,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,pe,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ye(D,T,re){const Me=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ge=r.get(T.depthTexture);ge.__renderTarget=T;const Ie=Me?T.depthTexture.image[0]:T.depthTexture.image;(!ge.__webglTexture||Ie.width!==T.width||Ie.height!==T.height)&&(Ie.width=T.width,Ie.height=T.height,T.depthTexture.needsUpdate=!0),Me?me(T.depthTexture,0):ne(T.depthTexture,0);const Be=ge.__webglTexture,he=At(T),pe=Me?s.TEXTURE_CUBE_MAP_POSITIVE_X+re:s.TEXTURE_2D,Ne=T.depthTexture.format===kr?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===Hr)be(T)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ne,pe,Be,0,he):s.framebufferTexture2D(s.FRAMEBUFFER,Ne,pe,Be,0);else if(T.depthTexture.format===kr)be(T)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ne,pe,Be,0,he):s.framebufferTexture2D(s.FRAMEBUFFER,Ne,pe,Be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(D){const T=r.get(D),re=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){const Me=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Me){const ge=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Me.removeEventListener("dispose",ge)};Me.addEventListener("dispose",ge),T.__depthDisposeCallback=ge}T.__boundDepthTexture=Me}if(D.depthTexture&&!T.__autoAllocateDepthBuffer)if(re)for(let Me=0;Me<6;Me++)Ye(T.__webglFramebuffer[Me],D,Me);else D.texture.mipmaps.length>0?Ye(T.__webglFramebuffer[0],D,0):Ye(T.__webglFramebuffer,D,0);else if(re){T.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[Me]),T.__webglDepthbuffer[Me]===void 0)T.__webglDepthbuffer[Me]=s.createRenderbuffer(),it(T.__webglDepthbuffer[Me],D,!1);else{const ge=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ie=T.__webglDepthbuffer[Me];s.bindRenderbuffer(s.RENDERBUFFER,Ie),s.framebufferRenderbuffer(s.FRAMEBUFFER,ge,s.RENDERBUFFER,Ie)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),it(T.__webglDepthbuffer,D,!1);else{const ge=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ie=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ie),s.framebufferRenderbuffer(s.FRAMEBUFFER,ge,s.RENDERBUFFER,Ie)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ge(D,T,re){const Me=r.get(D);T!==void 0&&Te(Me.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),re!==void 0&&st(D)}function gt(D){const T=D.texture,re=r.get(D),Me=r.get(T);D.addEventListener("dispose",Z),$(D);const ge=D.textures,Ie=D.isWebGLCubeRenderTarget===!0,Be=ge.length>1;if(Be||(Me.__webglTexture===void 0&&(Me.__webglTexture=s.createTexture()),Me.__version=T.version,u.memory.textures++),Ie){re.__webglFramebuffer=[];for(let he=0;he<6;he++)if(T.mipmaps.length>0){re.__webglFramebuffer[he]=[];for(let pe=0;pe<T.mipmaps.length;pe++)re.__webglFramebuffer[he][pe]=s.createFramebuffer()}else re.__webglFramebuffer[he]=s.createFramebuffer()}else{if(T.mipmaps.length>0){re.__webglFramebuffer=[];for(let he=0;he<T.mipmaps.length;he++)re.__webglFramebuffer[he]=s.createFramebuffer()}else re.__webglFramebuffer=s.createFramebuffer();if(Be)for(let he=0,pe=ge.length;he<pe;he++){const Ne=r.get(ge[he]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=s.createTexture(),u.memory.textures++)}if(D.samples>0&&be(D)===!1){re.__webglMultisampledFramebuffer=s.createFramebuffer(),re.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,re.__webglMultisampledFramebuffer);for(let he=0;he<ge.length;he++){const pe=ge[he];re.__webglColorRenderbuffer[he]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,re.__webglColorRenderbuffer[he]);const Ne=l.convert(pe.format,pe.colorSpace),O=l.convert(pe.type),ve=I(pe.internalFormat,Ne,O,pe.normalized,pe.colorSpace,D.isXRRenderTarget===!0),de=At(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,de,ve,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.RENDERBUFFER,re.__webglColorRenderbuffer[he])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(re.__webglDepthRenderbuffer=s.createRenderbuffer(),it(re.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Ie){t.bindTexture(s.TEXTURE_CUBE_MAP,Me.__webglTexture),mt(s.TEXTURE_CUBE_MAP,T);for(let he=0;he<6;he++)if(T.mipmaps.length>0)for(let pe=0;pe<T.mipmaps.length;pe++)Te(re.__webglFramebuffer[he][pe],D,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+he,pe);else Te(re.__webglFramebuffer[he],D,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);N(T)?C(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Be){for(let he=0,pe=ge.length;he<pe;he++){const Ne=ge[he],O=r.get(Ne);let ve=s.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ve=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ve,O.__webglTexture),mt(ve,Ne),Te(re.__webglFramebuffer,D,Ne,s.COLOR_ATTACHMENT0+he,ve,0),N(Ne)&&C(ve)}t.unbindTexture()}else{let he=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(he=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(he,Me.__webglTexture),mt(he,T),T.mipmaps.length>0)for(let pe=0;pe<T.mipmaps.length;pe++)Te(re.__webglFramebuffer[pe],D,T,s.COLOR_ATTACHMENT0,he,pe);else Te(re.__webglFramebuffer,D,T,s.COLOR_ATTACHMENT0,he,0);N(T)?C(he):T.mipmaps.length>0&&s.texParameteri(he,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&st(D)}function G(D){const T=D.textures;for(let re=0,Me=T.length;re<Me;re++){const ge=T[re];if(N(ge)&&ge.mipmapsAutoUpdate===!0){const Ie=U(D),Be=r.get(ge).__webglTexture;t.bindTexture(Ie,Be),C(Ie),t.unbindTexture()}}}const Bt=[];function yt(D){if(D.samples>0){if(be(D)===!1){const T=D.textures,re=D.width,Me=D.height;let ge=s.COLOR_BUFFER_BIT;const Ie=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Be=r.get(D),he=T.length>1;if(he)for(let Ne=0;Ne<T.length;Ne++)t.bindFramebuffer(s.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Be.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Be.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let Ne=0;Ne<T.length;Ne++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ge|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ge|=s.STENCIL_BUFFER_BIT)),he){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Be.__webglColorRenderbuffer[Ne]);const O=r.get(T[Ne]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,O,0)}s.blitFramebuffer(0,0,re,Me,0,0,re,Me,ge,s.NEAREST),d===!0&&(Bt.length=0,Bt.push(s.COLOR_ATTACHMENT0+Ne),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Bt.push(Ie),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Bt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),he)for(let Ne=0;Ne<T.length;Ne++){t.bindFramebuffer(s.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.RENDERBUFFER,Be.__webglColorRenderbuffer[Ne]);const O=r.get(T[Ne]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Be.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.TEXTURE_2D,O,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&d){const T=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function At(D){return Math.min(o.maxSamples,D.samples)}function be(D){const T=r.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ut(D){const T=u.render.frame;m.get(D)!==T&&(m.set(D,T),D.update())}function Ke(D,T){const re=D.colorSpace,Me=D.format,ge=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||re!==bu&&re!==Br&&(Nt.getTransfer(re)===Vt?(Me!==Gi||ge!==oi)&&ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Dt("WebGLTextures: Unsupported texture color space:",re)),T}function $e(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(h.width=D.naturalWidth||D.width,h.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(h.width=D.displayWidth,h.height=D.displayHeight):(h.width=D.width,h.height=D.height),h}this.allocateTextureUnit=_e,this.resetTextureUnits=Q,this.getTextureUnits=P,this.setTextureUnits=J,this.setTexture2D=ne,this.setTexture2DArray=xe,this.setTexture3D=ze,this.setTextureCube=me,this.rebindTextures=Ge,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=be,this.dispose=te}function bT(s,e){function t(r,o=Br){let l;const u=Nt.getTransfer(o);if(r===oi)return s.UNSIGNED_BYTE;if(r===oh)return s.UNSIGNED_SHORT_4_4_4_4;if(r===ah)return s.UNSIGNED_SHORT_5_5_5_1;if(r===H0)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===G0)return s.UNSIGNED_INT_10F_11F_11F_REV;if(r===z0)return s.BYTE;if(r===k0)return s.SHORT;if(r===Ma)return s.UNSIGNED_SHORT;if(r===sh)return s.INT;if(r===Xi)return s.UNSIGNED_INT;if(r===Ci)return s.FLOAT;if(r===qi)return s.HALF_FLOAT;if(r===V0)return s.ALPHA;if(r===W0)return s.RGB;if(r===Gi)return s.RGBA;if(r===Hr)return s.DEPTH_COMPONENT;if(r===kr)return s.DEPTH_STENCIL;if(r===lh)return s.RED;if(r===uh)return s.RED_INTEGER;if(r===ds)return s.RG;if(r===ch)return s.RG_INTEGER;if(r===fh)return s.RGBA_INTEGER;if(r===xu||r===yu||r===Su||r===Mu)if(u===Vt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===xu)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===yu)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Su)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Mu)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===xu)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===yu)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Su)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Mu)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===_d||r===xd||r===yd||r===Sd)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===_d)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===xd)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===yd)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Sd)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Md||r===Ed||r===wd||r===Td||r===Ad||r===Ru||r===Rd)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===Md||r===Ed)return u===Vt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===wd)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC;if(r===Td)return l.COMPRESSED_R11_EAC;if(r===Ad)return l.COMPRESSED_SIGNED_R11_EAC;if(r===Ru)return l.COMPRESSED_RG11_EAC;if(r===Rd)return l.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Cd||r===bd||r===Pd||r===Ld||r===Nd||r===Dd||r===Id||r===Ud||r===Fd||r===Od||r===Bd||r===zd||r===kd||r===Hd)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===Cd)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===bd)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Pd)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Ld)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Nd)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Dd)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Id)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ud)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Fd)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Od)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Bd)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===zd)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===kd)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Hd)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Gd||r===Vd||r===Wd)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===Gd)return u===Vt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Vd)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Wd)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Xd||r===qd||r===Cu||r===Yd)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===Xd)return l.COMPRESSED_RED_RGTC1_EXT;if(r===qd)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Cu)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Yd)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===fo?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}const PT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,LT=`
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

}`;class NT{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const r=new av(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new dr({vertexShader:PT,fragmentShader:LT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pn(new gs(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class DT extends ps{constructor(e,t){super();const r=this;let o=null,l=1,u=null,f="local-floor",d=1,h=null,m=null,_=null,v=null,y=null,M=null;const w=typeof XRWebGLBinding<"u",x=new NT,S={},L=t.getContextAttributes();let N=null,C=null;const U=[],I=[],E=new Fe;let b=null,$=null;const B=new mi;B.viewport=new tn;const H=new mi;H.viewport=new tn;const Z=[B,H],ae=new GS;let z=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ne=U[q];return ne===void 0&&(ne=new Bf,U[q]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(q){let ne=U[q];return ne===void 0&&(ne=new Bf,U[q]=ne),ne.getGripSpace()},this.getHand=function(q){let ne=U[q];return ne===void 0&&(ne=new Bf,U[q]=ne),ne.getHandSpace()};function ce(q){const ne=I.indexOf(q.inputSource);if(ne===-1)return;const xe=U[ne];xe!==void 0&&(xe.update(q.inputSource,q.frame,h||u),xe.dispatchEvent({type:q.type,data:q.inputSource}))}function W(){o.removeEventListener("select",ce),o.removeEventListener("selectstart",ce),o.removeEventListener("selectend",ce),o.removeEventListener("squeeze",ce),o.removeEventListener("squeezestart",ce),o.removeEventListener("squeezeend",ce),o.removeEventListener("end",W),o.removeEventListener("inputsourceschange",ee);for(let q=0;q<U.length;q++){const ne=I[q];ne!==null&&(I[q]=null,U[q].disconnect(ne))}z=null,te=null,x.reset();for(const q in S)delete S[q];if(e.setRenderTarget(N),y=null,v=null,_=null,o=null,C=null,_e.stop(),r.isPresenting=!1,e.setPixelRatio(b),e.setSize(E.width,E.height,!1),$!==null){const q=$.camera;q.fov=$.fov,q.zoom=$.zoom,q.updateProjectionMatrix(),$=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){l=q,r.isPresenting===!0&&ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){f=q,r.isPresenting===!0&&ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||u},this.setReferenceSpace=function(q){h=q},this.getBaseLayer=function(){return v!==null?v:y},this.getBinding=function(){return _===null&&w&&(_=new XRWebGLBinding(o,t)),_},this.getFrame=function(){return M},this.getSession=function(){return o},this.setSession=async function(q){if(o=q,o!==null){if(N=e.getRenderTarget(),o.addEventListener("select",ce),o.addEventListener("selectstart",ce),o.addEventListener("selectend",ce),o.addEventListener("squeeze",ce),o.addEventListener("squeezestart",ce),o.addEventListener("squeezeend",ce),o.addEventListener("end",W),o.addEventListener("inputsourceschange",ee),L.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(E),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,ze=null,me=null;L.depth&&(me=L.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=L.stencil?kr:Hr,ze=L.stencil?fo:Xi);const Pe={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:l};_=this.getBinding(),v=_.createProjectionLayer(Pe),o.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),C=new Wi(v.textureWidth,v.textureHeight,{format:Gi,type:oi,depthTexture:new ho(v.textureWidth,v.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:L.stencil,colorSpace:e.outputColorSpace,samples:L.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}else{const xe={antialias:L.antialias,alpha:!0,depth:L.depth,stencil:L.stencil,framebufferScaleFactor:l};y=new XRWebGLLayer(o,t,xe),o.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),C=new Wi(y.framebufferWidth,y.framebufferHeight,{format:Gi,type:oi,colorSpace:e.outputColorSpace,stencilBuffer:L.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1,storeMultisampledDepthBuffer:y.ignoreDepthValues===!1,storeMultisampledStencilBuffer:y.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(d),h=null,u=await o.requestReferenceSpace(f),_e.setContext(o),_e.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ee(q){for(let ne=0;ne<q.removed.length;ne++){const xe=q.removed[ne],ze=I.indexOf(xe);ze>=0&&(I[ze]=null,U[ze].disconnect(xe))}for(let ne=0;ne<q.added.length;ne++){const xe=q.added[ne];let ze=I.indexOf(xe);if(ze===-1){for(let Pe=0;Pe<U.length;Pe++)if(Pe>=I.length){I.push(xe),ze=Pe;break}else if(I[Pe]===null){I[Pe]=xe,ze=Pe;break}if(ze===-1)break}const me=U[ze];me&&me.connect(xe)}}function Y(q,ne){ne===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ne.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(o===null)return;let ne=q.near,xe=q.far;x.texture!==null&&(x.depthNear>0&&(ne=x.depthNear),x.depthFar>0&&(xe=x.depthFar)),ae.near=H.near=B.near=ne,ae.far=H.far=B.far=xe,(z!==ae.near||te!==ae.far)&&(o.updateRenderState({depthNear:ae.near,depthFar:ae.far}),z=ae.near,te=ae.far),ae.layers.mask=q.layers.mask|6,B.layers.mask=ae.layers.mask&-5,H.layers.mask=ae.layers.mask&-3;const ze=q.parent,me=ae.cameras;Y(ae,ze);for(let Pe=0;Pe<me.length;Pe++)Y(me[Pe],ze);ae.projectionMatrix.copy(B.projectionMatrix),ae.projectionMatrixInverse.copy(B.projectionMatrixInverse),$===null&&q.isPerspectiveCamera&&($={camera:q,fov:q.fov,zoom:q.zoom}),Q(q,ae,ze)};function Q(q,ne,xe){xe===null?q.matrix.copy(ne.matrixWorld):(q.matrix.copy(xe.matrixWorld),q.matrix.invert(),q.matrix.multiply(ne.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ne.projectionMatrix),q.projectionMatrixInverse.copy(ne.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=wa*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return ae},this.getFoveation=function(){if(!(v===null&&y===null))return d},this.setFoveation=function(q){d=q,v!==null&&(v.fixedFoveation=q),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(ae)},this.getCameraTexture=function(q){return S[q]};let P=null;function J(q,ne){if(m=ne.getViewerPose(h||u),M=ne,m!==null){const xe=m.views;y!==null&&(e.setRenderTargetFramebuffer(C,y.framebuffer),e.setRenderTarget(C));let ze=!1;xe.length!==ae.cameras.length&&(ae.cameras.length=0,ze=!0);for(let ut=0;ut<xe.length;ut++){const mt=xe[ut];let xt=null;if(y!==null)xt=y.getViewport(mt);else{const Se=_.getViewSubImage(v,mt);xt=Se.viewport,ut===0&&(e.setRenderTargetTextures(C,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(C))}let j=Z[ut];j===void 0&&(j=new mi,j.layers.enable(ut),j.viewport=new tn,Z[ut]=j),j.matrix.fromArray(mt.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(mt.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(xt.x,xt.y,xt.width,xt.height),ut===0&&(ae.matrix.copy(j.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale)),ze===!0&&ae.cameras.push(j)}const me=o.enabledFeatures;if(me&&me.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&w){_=r.getBinding();const ut=_.getDepthInformation(xe[0]);ut&&ut.isValid&&ut.texture&&x.init(ut,o.renderState)}if(me&&me.includes("camera-access")&&w){e.state.unbindTexture(),_=r.getBinding();for(let ut=0;ut<xe.length;ut++){const mt=xe[ut].camera;if(mt){let xt=S[mt];xt||(xt=new av,S[mt]=xt);const j=_.getCameraImage(mt);xt.sourceTexture=j}}}}for(let xe=0;xe<U.length;xe++){const ze=I[xe],me=U[xe];ze!==null&&me!==void 0&&me.update(ze,ne,h||u)}P&&P(q,ne),ne.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ne}),M=null}const _e=new Mv;_e.setAnimationLoop(J),this.setAnimationLoop=function(q){P=q},this.dispose=function(){}}}const IT=new Ht,Nv=new St;Nv.set(-1,0,0,0,1,0,0,0,1);function UT(s,e){function t(x,S){x.matrixAutoUpdate===!0&&x.updateMatrix(),S.value.copy(x.matrix)}function r(x,S){S.color.getRGB(x.fogColor.value,_v(s)),S.isFog?(x.fogNear.value=S.near,x.fogFar.value=S.far):S.isFogExp2&&(x.fogDensity.value=S.density)}function o(x,S,L,N,C){S.isNodeMaterial?S.uniformsNeedUpdate=!1:S.isMeshBasicMaterial?l(x,S):S.isMeshLambertMaterial?(l(x,S),S.envMap&&(x.envMapIntensity.value=S.envMapIntensity)):S.isMeshToonMaterial?(l(x,S),_(x,S)):S.isMeshPhongMaterial?(l(x,S),m(x,S),S.envMap&&(x.envMapIntensity.value=S.envMapIntensity)):S.isMeshStandardMaterial?(l(x,S),v(x,S),S.isMeshPhysicalMaterial&&y(x,S,C)):S.isMeshMatcapMaterial?(l(x,S),M(x,S)):S.isMeshDepthMaterial?l(x,S):S.isMeshDistanceMaterial?(l(x,S),w(x,S)):S.isMeshNormalMaterial?l(x,S):S.isLineBasicMaterial?(u(x,S),S.isLineDashedMaterial&&f(x,S)):S.isPointsMaterial?d(x,S,L,N):S.isSpriteMaterial?h(x,S):S.isShadowMaterial?(x.color.value.copy(S.color),x.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function l(x,S){x.opacity.value=S.opacity,S.color&&x.diffuse.value.copy(S.color),S.emissive&&x.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(x.map.value=S.map,t(S.map,x.mapTransform)),S.alphaMap&&(x.alphaMap.value=S.alphaMap,t(S.alphaMap,x.alphaMapTransform)),S.bumpMap&&(x.bumpMap.value=S.bumpMap,t(S.bumpMap,x.bumpMapTransform),x.bumpScale.value=S.bumpScale,S.side===Jn&&(x.bumpScale.value*=-1)),S.normalMap&&(x.normalMap.value=S.normalMap,t(S.normalMap,x.normalMapTransform),x.normalScale.value.copy(S.normalScale),S.side===Jn&&x.normalScale.value.negate()),S.displacementMap&&(x.displacementMap.value=S.displacementMap,t(S.displacementMap,x.displacementMapTransform),x.displacementScale.value=S.displacementScale,x.displacementBias.value=S.displacementBias),S.emissiveMap&&(x.emissiveMap.value=S.emissiveMap,t(S.emissiveMap,x.emissiveMapTransform)),S.specularMap&&(x.specularMap.value=S.specularMap,t(S.specularMap,x.specularMapTransform)),S.alphaTest>0&&(x.alphaTest.value=S.alphaTest);const L=e.get(S),N=L.envMap,C=L.envMapRotation;N&&(x.envMap.value=N,x.envMapRotation.value.setFromMatrix4(IT.makeRotationFromEuler(C)).transpose(),N.isCubeTexture&&N.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Nv),x.reflectivity.value=S.reflectivity,x.ior.value=S.ior,x.refractionRatio.value=S.refractionRatio),S.lightMap&&(x.lightMap.value=S.lightMap,x.lightMapIntensity.value=S.lightMapIntensity,t(S.lightMap,x.lightMapTransform)),S.aoMap&&(x.aoMap.value=S.aoMap,x.aoMapIntensity.value=S.aoMapIntensity,t(S.aoMap,x.aoMapTransform))}function u(x,S){x.diffuse.value.copy(S.color),x.opacity.value=S.opacity,S.map&&(x.map.value=S.map,t(S.map,x.mapTransform))}function f(x,S){x.dashSize.value=S.dashSize,x.totalSize.value=S.dashSize+S.gapSize,x.scale.value=S.scale}function d(x,S,L,N){x.diffuse.value.copy(S.color),x.opacity.value=S.opacity,x.size.value=S.size*L,x.scale.value=N*.5,S.map&&(x.map.value=S.map,t(S.map,x.uvTransform)),S.alphaMap&&(x.alphaMap.value=S.alphaMap,t(S.alphaMap,x.alphaMapTransform)),S.alphaTest>0&&(x.alphaTest.value=S.alphaTest)}function h(x,S){x.diffuse.value.copy(S.color),x.opacity.value=S.opacity,x.rotation.value=S.rotation,S.map&&(x.map.value=S.map,t(S.map,x.mapTransform)),S.alphaMap&&(x.alphaMap.value=S.alphaMap,t(S.alphaMap,x.alphaMapTransform)),S.alphaTest>0&&(x.alphaTest.value=S.alphaTest)}function m(x,S){x.specular.value.copy(S.specular),x.shininess.value=Math.max(S.shininess,1e-4)}function _(x,S){S.gradientMap&&(x.gradientMap.value=S.gradientMap)}function v(x,S){x.metalness.value=S.metalness,S.metalnessMap&&(x.metalnessMap.value=S.metalnessMap,t(S.metalnessMap,x.metalnessMapTransform)),x.roughness.value=S.roughness,S.roughnessMap&&(x.roughnessMap.value=S.roughnessMap,t(S.roughnessMap,x.roughnessMapTransform)),S.envMap&&(x.envMapIntensity.value=S.envMapIntensity)}function y(x,S,L){x.ior.value=S.ior,S.diffuseRoughness>0&&(x.diffuseRoughness.value=S.diffuseRoughness,S.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=S.diffuseRoughnessMap,t(S.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),S.sheen>0&&(x.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),x.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(x.sheenColorMap.value=S.sheenColorMap,t(S.sheenColorMap,x.sheenColorMapTransform)),S.sheenRoughnessMap&&(x.sheenRoughnessMap.value=S.sheenRoughnessMap,t(S.sheenRoughnessMap,x.sheenRoughnessMapTransform))),S.clearcoat>0&&(x.clearcoat.value=S.clearcoat,x.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(x.clearcoatMap.value=S.clearcoatMap,t(S.clearcoatMap,x.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,t(S.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(x.clearcoatNormalMap.value=S.clearcoatNormalMap,t(S.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===Jn&&x.clearcoatNormalScale.value.negate())),S.dispersion>0&&(x.dispersion.value=S.dispersion),S.retroreflectivity>0&&(x.retroreflectivity.value=S.retroreflectivity),S.iridescence>0&&(x.iridescence.value=S.iridescence,x.iridescenceIOR.value=S.iridescenceIOR,x.iridescenceThicknessMinimum.value=S.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=S.iridescenceThicknessMaximum,S.iridescenceMap&&(x.iridescenceMap.value=S.iridescenceMap,t(S.iridescenceMap,x.iridescenceMapTransform)),S.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=S.iridescenceThicknessMap,t(S.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),S.transmission>0&&(x.transmission.value=S.transmission,x.transmissionSamplerMap.value=L.texture,x.transmissionSamplerSize.value.set(L.width,L.height),S.transmissionMap&&(x.transmissionMap.value=S.transmissionMap,t(S.transmissionMap,x.transmissionMapTransform)),x.thickness.value=S.thickness,S.thicknessMap&&(x.thicknessMap.value=S.thicknessMap,t(S.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=S.attenuationDistance,x.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(x.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(x.anisotropyMap.value=S.anisotropyMap,t(S.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=S.specularIntensity,x.specularColor.value.copy(S.specularColor),S.specularColorMap&&(x.specularColorMap.value=S.specularColorMap,t(S.specularColorMap,x.specularColorMapTransform)),S.specularIntensityMap&&(x.specularIntensityMap.value=S.specularIntensityMap,t(S.specularIntensityMap,x.specularIntensityMapTransform))}function M(x,S){S.matcap&&(x.matcap.value=S.matcap)}function w(x,S){const L=e.get(S).light;x.referencePosition.value.setFromMatrixPosition(L.matrixWorld),x.nearDistance.value=L.shadow.camera.near,x.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function FT(s,e,t,r){let o={},l={};function u(L,N){const C=N.program;r.uniformBlockBinding(L,C,o[L.id])}function f(L,N){let C=o[L.id];C===void 0&&(M(L),C=d(L),o[L.id]=C,L.addEventListener("dispose",x));const U=N.program;r.updateUBOMapping(L,U);const I=e.render.frame;l[L.id]!==I&&(h(L),l[L.id]=I)}function d(L){const N=s.createBuffer(),C=L.__size,U=L.usage;return s.bindBuffer(s.UNIFORM_BUFFER,N),s.bufferData(s.UNIFORM_BUFFER,C,U),s.bindBuffer(s.UNIFORM_BUFFER,null),N}function h(L){const N=o[L.id],C=L.uniforms,U=L.__cache;s.bindBuffer(s.UNIFORM_BUFFER,N);for(let I=0,E=C.length;I<E;I++){const b=C[I];if(Array.isArray(b))for(let $=0,B=b.length;$<B;$++)m(b[$],I,$,U);else m(b,I,0,U)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(L,N,C,U){if(v(L,N,C,U)===!0){const I=L.__offset,E=L.value;if(Array.isArray(E)){let b=0;for(let $=0;$<E.length;$++){const B=E[$],H=w(B,!0);_(B,L.__data,b),b+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else _(E,L.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,I,L.__data)}}function _(L,N,C){typeof L=="number"||typeof L=="boolean"?N[C]=L:L.isMatrix3?(N[C]=L.elements[0],N[C+1]=L.elements[1],N[C+2]=L.elements[2],N[C+3]=0,N[C+4]=L.elements[3],N[C+5]=L.elements[4],N[C+6]=L.elements[5],N[C+7]=0,N[C+8]=L.elements[6],N[C+9]=L.elements[7],N[C+10]=L.elements[8],N[C+11]=0):ArrayBuffer.isView(L)?N.set(L.subarray(0,N.length-C),C):L.toArray(N,C)}function v(L,N,C,U){const I=L.value,E=N+"_"+C;if(Array.isArray(I)){U[E]===void 0&&(U[E]=[]);const b=U[E];let $=!1;for(let B=0;B<I.length;B++)y(I[B],b,B)===!0&&($=!0);return $}return y(I,U,E)}function y(L,N,C){if(N[C]===void 0)return typeof L=="number"||typeof L=="boolean"?N[C]=L:ArrayBuffer.isView(L)?N[C]=L.slice():N[C]=L.clone(),!0;{const U=N[C];if(typeof L=="number"||typeof L=="boolean"){if(U!==L)return N[C]=L,!0}else{if(ArrayBuffer.isView(L))return!0;if(U.equals(L)===!1)return U.copy(L),!0}}return!1}function M(L){const N=L.uniforms;let C=0;const U=16;for(let E=0,b=N.length;E<b;E++){const $=Array.isArray(N[E])?N[E]:[N[E]];for(let B=0,H=$.length;B<H;B++){const Z=$[B],ae=Array.isArray(Z.value)?Z.value:[Z.value],z=Array.isArray(N[E])||Array.isArray(Z.value);let te=C;for(let W=0,ee=ae.length;W<ee;W++){const Y=ae[W],Q=w(Y,z),P=C%U,J=P%Q.boundary,_e=P+J;C+=J,_e!==0&&U-_e<Q.storage&&(C+=U-_e),W===0&&(te=C),C+=Q.storage}const ce=Z.type==="int"?Int32Array:Z.type==="uint"?Uint32Array:Float32Array;Z.__data=new ce((C-te)/Float32Array.BYTES_PER_ELEMENT),Z.__offset=te}}const I=C%U;return I>0&&(C+=U-I),L.__size=C,L.__cache={},this}function w(L,N){const C={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(C.boundary=4,C.storage=4):L.isVector2?(C.boundary=8,C.storage=8):L.isVector3||L.isColor?(C.boundary=16,C.storage=12):L.isVector4?(C.boundary=16,C.storage=16):L.isMatrix3?(C.boundary=16,C.storage=48):L.isMatrix4?(C.boundary=16,C.storage=64):L.isTexture?ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(L)?(C.boundary=16,C.storage=L.byteLength):ft("WebGLRenderer: Unsupported uniform value type.",L),N===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function x(L){const N=L.target;N.removeEventListener("dispose",x),s.deleteBuffer(o[N.id]),delete o[N.id],delete l[N.id]}function S(){for(const L in o)s.deleteBuffer(o[L]);o={},l={}}return{bind:u,update:f,dispose:S}}const OT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ki=null;function BT(){return ki===null&&(ki=new nv(OT,16,16,ds,qi),ki.name="DFG_LUT",ki.minFilter=Zn,ki.magFilter=Zn,ki.wrapS=lr,ki.wrapT=lr,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}class zT{constructor(e={}){const{canvas:t=ly(),context:r=null,depth:o=!0,stencil:l=!1,alpha:u=!1,antialias:f=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:h=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:v=!1,outputBufferType:y=oi}=e;this.isWebGLRenderer=!0;let M;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=r.getContextAttributes().alpha}else M=u;const w=y,x=new Set([fh,ch,uh]),S=new Set([oi,Xi,Ma,fo,oh,ah]),L=new Uint32Array(4),N=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[]};let U=null,I=null;const E=[],b=[];let $=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ur,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const B=this;let H=!1,Z=null,ae=null,z=null,te=null;this._outputColorSpace=si;let ce=0,W=0,ee=null,Y=-1,Q=null;const P=new tn,J=new tn;let _e=null;const q=new Xe(0);let ne=0,xe=t.width,ze=t.height,me=1,Pe=null,Et=null;const ut=new tn(0,0,xe,ze),mt=new tn(0,0,xe,ze);let xt=!1;const j=new Ta,Se=new xh;let ye=!1,we=!1;const Te=new Ht,it=new X,Ye=new tn,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ge=!1;function gt(){return ee===null?me:1}let G=r;function Bt(R,k){return t.getContext(R,k)}let yt,At,be,Ut,Ke,$e,D,T,re,Me,ge,Ie,Be,he,pe,Ne,O,ve,de,Oe,Le,Ue,ot;try{const R={alpha:!0,depth:o,stencil:l,antialias:f,premultipliedAlpha:d,preserveDrawingBuffer:h,powerPreference:m,failIfMajorPerformanceCaveat:_};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ih}`),t.addEventListener("webglcontextlost",ct,!1),t.addEventListener("webglcontextrestored",vt,!1),t.addEventListener("webglcontextcreationerror",We,!1),G===null){const k="webgl2";if(G=Bt(k,R),G===null)throw Bt(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Mt()}catch(R){throw t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",vt,!1),t.removeEventListener("webglcontextcreationerror",We,!1),Dt("WebGLRenderer: "+R.message),R}function Mt(){yt=new G1(G),yt.init(),Le=new bT(G,yt),At=new L1(G,yt,e,Le),be=new RT(G,yt),At.reversedDepthBuffer&&v&&be.buffers.depth.setReversed(!0),ae=G.createFramebuffer(),z=G.createFramebuffer(),te=G.createFramebuffer(),Ut=new X1(G),Ke=new hT,$e=new CT(G,yt,be,Ke,At,Le,Ut),D=new H1(B),T=new YS(G),Ue=new b1(G,T),re=new V1(G,T,Ut,Ue),Me=new Y1(G,re,T,Ue,Ut),ve=new q1(G,At,$e),pe=new N1(Ke),ge=new dT(B,D,yt,At,Ue,pe),Ie=new UT(B,Ke),Be=new mT,he=new ST(yt),O=new C1(B,D,be,Me,M,d),Ne=new AT(B,Me,At),ot=new FT(G,Ut,At,be),de=new P1(G,yt,Ut),Oe=new W1(G,yt,Ut),Ut.programs=ge.programs,B.capabilities=At,B.extensions=yt,B.properties=Ke,B.renderLists=Be,B.shadowMap=Ne,B.state=be,B.info=Ut}w!==oi&&($=new K1(w,t.width,t.height,f,o,l));const Re=new DT(B,G);this.xr=Re,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const R=yt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=yt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(R){R!==void 0&&(me=R,this.setSize(xe,ze,!1))},this.getSize=function(R){return R.set(xe,ze)},this.setSize=function(R,k,le=!0){if(Re.isPresenting){ft("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=R,ze=k,t.width=Math.floor(R*me),t.height=Math.floor(k*me),le===!0&&(t.style.width=R+"px",t.style.height=k+"px"),$!==null&&$.setSize(t.width,t.height),this.setViewport(0,0,R,k)},this.getDrawingBufferSize=function(R){return R.set(xe*me,ze*me).floor()},this.setDrawingBufferSize=function(R,k,le){xe=R,ze=k,me=le,t.width=Math.floor(R*le),t.height=Math.floor(k*le),this.setViewport(0,0,R,k)},this.setEffects=function(R){if(w===oi){Dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let k=0;k<R.length;k++)if(R[k].isOutputPass===!0){ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}$.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(P)},this.getViewport=function(R){return R.copy(ut)},this.setViewport=function(R,k,le,se){R.isVector4?ut.set(R.x,R.y,R.z,R.w):ut.set(R,k,le,se),be.viewport(P.copy(ut).multiplyScalar(gt()).round())},this.getScissor=function(R){return R.copy(mt)},this.setScissor=function(R,k,le,se){R.isVector4?mt.set(R.x,R.y,R.z,R.w):mt.set(R,k,le,se),be.scissor(J.copy(mt).multiplyScalar(gt()).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(R){be.setScissorTest(xt=R)},this.setOpaqueSort=function(R){Pe=R},this.setTransparentSort=function(R){Et=R},this.getClearColor=function(R){return R.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(R=!0,k=!0,le=!0){let se=0;if(R){let ie=!1;if(ee!==null){const He=ee.texture.format;ie=x.has(He)}if(ie){const He=ee.texture.type,Je=S.has(He),ke=O.getClearColor(),Ve=O.getClearAlpha(),je=ke.r,pt=ke.g,wt=ke.b;Je?(L[0]=je,L[1]=pt,L[2]=wt,L[3]=Ve,G.clearBufferuiv(G.COLOR,0,L)):(N[0]=je,N[1]=pt,N[2]=wt,N[3]=Ve,G.clearBufferiv(G.COLOR,0,N))}else se|=G.COLOR_BUFFER_BIT}k&&(se|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),le&&(se|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),se!==0&&G.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),Z=R},this.dispose=function(){t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",vt,!1),t.removeEventListener("webglcontextcreationerror",We,!1),O.dispose(),Be.dispose(),he.dispose(),$e.dispose(),Ke.dispose(),D.dispose(),Me.dispose(),re.dispose(),Ue.dispose(),ot.dispose(),ge.dispose(),Re.dispose(),Re.removeEventListener("sessionstart",Da),Re.removeEventListener("sessionend",Li),Ni.stop()};function ct(R){R.preventDefault(),Nu("WebGLRenderer: Context Lost."),H=!0}function vt(){Nu("WebGLRenderer: Context Restored."),H=!1;const R=Ut.autoReset,k=Ne.enabled,le=Ne.autoUpdate,se=Ne.needsUpdate,ie=Ne.type;Mt(),Ut.autoReset=R,Ne.enabled=k,Ne.autoUpdate=le,Ne.needsUpdate=se,Ne.type=ie}function We(R){Dt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Lt(R){const k=R.target;k.removeEventListener("dispose",Lt),Jt(k)}function Jt(R){Qn(R),Ke.remove(R)}function Qn(R){const k=Ke.get(R).programs;k!==void 0&&(k.forEach(function(le){ge.releaseProgram(le)}),R.isShaderMaterial&&ge.releaseShaderCache(R))}this.renderBufferDirect=function(R,k,le,se,ie,He){k===null&&(k=st);const Je=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,ke=Mo(R,k,le,se,ie);be.setMaterial(se,Je);let Ve=le.index,je=1;if(se.wireframe===!0){if(Ve=re.getWireframeAttribute(le),Ve===void 0)return;je=2}const pt=le.drawRange,wt=le.attributes.position;let et=pt.start*je,Rt=(pt.start+pt.count)*je;He!==null&&(et=Math.max(et,He.start*je),Rt=Math.min(Rt,(He.start+He.count)*je)),Ve!==null?(et=Math.max(et,0),Rt=Math.min(Rt,Ve.count)):wt!=null&&(et=Math.max(et,0),Rt=Math.min(Rt,wt.count));const Kt=Rt-et;if(Kt<0||Kt===1/0)return;Ue.setup(ie,se,ke,le,Ve);let Gt,zt=de;if(Ve!==null&&(Gt=T.get(Ve),zt=Oe,zt.setIndex(Gt)),ie.isMesh)se.wireframe===!0?(be.setLineWidth(se.wireframeLinewidth*gt()),zt.setMode(G.LINES)):zt.setMode(G.TRIANGLES);else if(ie.isLine){let rn=se.linewidth;rn===void 0&&(rn=1),be.setLineWidth(rn*gt()),ie.isLineSegments?zt.setMode(G.LINES):ie.isLineLoop?zt.setMode(G.LINE_LOOP):zt.setMode(G.LINE_STRIP)}else ie.isPoints?zt.setMode(G.POINTS):ie.isSprite&&zt.setMode(G.TRIANGLES);if(ie.isBatchedMesh)if(yt.get("WEBGL_multi_draw"))zt.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{const rn=ie._multiDrawStarts,tt=ie._multiDrawCounts,gn=ie._multiDrawCount,at=Ve?T.get(Ve).bytesPerElement:1,Di=Ke.get(se).currentProgram.getUniforms();for(let vn=0;vn<gn;vn++)Di.setValue(G,"_gl_DrawID",vn),zt.render(rn[vn]/at,tt[vn])}else if(ie.isInstancedMesh)zt.renderInstances(et,Kt,ie.count);else if(le.isInstancedBufferGeometry){const rn=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,tt=Math.min(le.instanceCount,rn);zt.renderInstances(et,Kt,tt)}else zt.render(et,Kt)};function vs(R,k,le,se){Z!==null&&R.isNodeMaterial&&Z.setObject(se,R),ye===!0&&pe.setState(R,le,!1),R.transparent===!0&&R.side===Ri&&R.forceSinglePass===!1?(R.side=Jn,R.needsUpdate=!0,qr(R,k,se),R.side=fs,R.needsUpdate=!0,qr(R,k,se),R.side=Ri):qr(R,k,se)}this.compile=function(R,k,le=null){le===null&&(le=R),Z!==null&&Z.renderStart(R,k,le),I=he.get(le),I.init(k),b.push(I),le.traverseVisible(function(ie){ie.isLight&&ie.layers.test(k.layers)&&(I.pushLight(ie),ie.castShadow&&I.pushShadow(ie))}),R!==le&&R.traverseVisible(function(ie){ie.isLight&&ie.layers.test(k.layers)&&(I.pushLight(ie),ie.castShadow&&I.pushShadow(ie))}),I.setupLights(),Z!==null&&Z.updateLights(I.state.lightsArray),we=this.localClippingEnabled,ye=pe.init(this.clippingPlanes,we),ye===!0&&pe.setGlobalState(this.clippingPlanes,k),Z!==null&&Ne.render(I.state.shadowsArray,le,k);const se=new Set;return R.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;const He=ie.material;if(He)if(Array.isArray(He))for(let Je=0;Je<He.length;Je++){const ke=He[Je];vs(ke,le,k,ie),se.add(ke)}else vs(He,le,k,ie),se.add(He)}),I=b.pop(),Z!==null&&Z.renderEnd(),se},this.compileAsync=function(R,k,le=null){const se=this.compile(R,k,le);return new Promise(ie=>{function He(){if(se.forEach(function(Je){const Ve=Ke.get(Je).currentProgram;(Ve===void 0||Ve.isReady())&&se.delete(Je)}),se.size===0){ie(R);return}setTimeout(He,10)}yt.get("KHR_parallel_shader_compile")!==null?He():setTimeout(He,10)})};let _o=null;function Yu(R){_o&&_o(R)}function Da(){Ni.stop()}function Li(){Ni.start()}const Ni=new Mv;Ni.setAnimationLoop(Yu),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(R){_o=R,Re.setAnimationLoop(R),R===null?Ni.stop():Ni.start()},Re.addEventListener("sessionstart",Da),Re.addEventListener("sessionend",Li),this.render=function(R,k){if(k!==void 0&&k.isCamera!==!0){Dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;Z!==null&&Z.renderStart(R,k);const le=Re.enabled===!0&&Re.isPresenting===!0,se=$!==null&&(ee===null||le)&&$.begin(B,ee);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Re.enabled===!0&&Re.isPresenting===!0&&($===null||$.isCompositing()===!1)&&(Re.cameraAutoUpdate===!0&&Re.updateCamera(k),k=Re.getCamera()),R.isScene===!0&&R.onBeforeRender(B,R,k,ee),I=he.get(R,b.length),I.init(k),I.state.textureUnits=$e.getTextureUnits(),b.push(I),Te.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Se.setFromArrayCamera(k):j.setFromProjectionMatrix(Te,bi,k.reversedDepth),we=this.localClippingEnabled,ye=pe.init(this.clippingPlanes,we),U=Be.get(R,E.length),U.init(),E.push(U),this.info.render.frame++,Re.enabled===!0&&Re.isPresenting===!0){const Je=B.xr.getDepthSensingMesh();Je!==null&&_s(Je,k,-1/0,B.sortObjects)}_s(R,k,0,B.sortObjects),U.finish(),Z!==null&&Z.updateLights(I.state.lightsArray),B.sortObjects===!0&&U.sort(Pe,Et),Ge=Re.enabled===!1||Re.isPresenting===!1||Re.hasDepthSensing()===!1,Ge&&O.addToRenderList(U,R),this.info.autoReset===!0&&this.info.reset(),ye===!0&&pe.beginShadows();const ie=I.state.shadowsArray;if(Ne.render(ie,R,k),ye===!0&&pe.endShadows(),(se&&$.hasRenderPass())===!1){const Je=U.opaque,ke=U.transmissive;if(I.setupLights(),k.isArrayCamera){const Ve=k.cameras;if(ke.length>0)for(let je=0,pt=Ve.length;je<pt;je++){const wt=Ve[je];xo(Je,ke,R,wt)}Ge&&O.render(R);for(let je=0,pt=Ve.length;je<pt;je++){const wt=Ve[je];Ia(U,R,wt,wt.viewport)}}else ke.length>0&&xo(Je,ke,R,k),Ge&&O.render(R),Ia(U,R,k)}ee!==null&&W===0&&($e.updateMultisampleRenderTarget(ee),$e.updateRenderTargetMipmap(ee)),se&&$.end(B),R.isScene===!0&&R.onAfterRender(B,R,k),Ue.resetDefaultState(),Y=-1,Q=null,b.pop(),b.length>0?(I=b[b.length-1],$e.setTextureUnits(I.state.textureUnits),ye===!0&&pe.setGlobalState(B.clippingPlanes,I.state.camera)):I=null,E.pop(),E.length>0?U=E[E.length-1]:U=null,Z!==null&&Z.renderEnd()};function _s(R,k,le,se){if(R.visible===!1)return;if(R.layers.test(k.layers)){if(R.isGroup)le=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(k);else if(R.isLight)I.pushLight(R),R.castShadow&&I.pushShadow(R);else if(R.isSprite){const Je=k.isArrayCamera?Se:j;if(!R.frustumCulled||R.intersectsFrustum(Je)){se&&Ye.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Te);const ke=Me.update(R),Ve=R.material;Ve.visible&&U.push(R,ke,Ve,le,Ye.z,null,k)}}else if(R.isMesh||R.isLine||R.isPoints){const Je=k.isArrayCamera?Se:j;if(!R.frustumCulled||R.intersectsFrustum(Je)){const ke=Me.update(R),Ve=R.material;if(se&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ye.copy(R.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),Ye.copy(ke.boundingSphere.center)),Ye.applyMatrix4(R.matrixWorld).applyMatrix4(Te)),Array.isArray(Ve)){const je=ke.groups;for(let pt=0,wt=je.length;pt<wt;pt++){const et=je[pt],Rt=Ve[et.materialIndex];Rt&&Rt.visible&&U.push(R,ke,Rt,le,Ye.z,et,k)}}else Ve.visible&&U.push(R,ke,Ve,le,Ye.z,null,k)}}}const He=R.children;for(let Je=0,ke=He.length;Je<ke;Je++)_s(He[Je],k,le,se)}function Ia(R,k,le,se){const{opaque:ie,transmissive:He,transparent:Je}=R;I.setupLightsView(le),ye===!0&&pe.setGlobalState(B.clippingPlanes,le),se&&be.viewport(P.copy(se)),ie.length>0&&Xr(ie,k,le),He.length>0&&Xr(He,k,le),Je.length>0&&Xr(Je,k,le),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function xo(R,k,le,se){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[se.id]===void 0){const et=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[se.id]=new Wi(1,1,{generateMipmaps:!0,type:et?qi:oi,minFilter:zr,samples:Math.max(4,At.samples),stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Nt.workingColorSpace})}const He=I.state.transmissionRenderTarget[se.id],Je=se.viewport||P;He.setSize(Je.z*B.transmissionResolutionScale,Je.w*B.transmissionResolutionScale);const ke=B.getRenderTarget(),Ve=B.getActiveCubeFace(),je=B.getActiveMipmapLevel();B.setRenderTarget(He),B.getClearColor(q),ne=B.getClearAlpha(),ne<1&&B.setClearColor(16777215,.5),B.clear(),Ge&&O.render(le);const pt=B.toneMapping;B.toneMapping=ur;const wt=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),I.setupLightsView(se),ye===!0&&pe.setGlobalState(B.clippingPlanes,se),Xr(R,le,se),$e.updateMultisampleRenderTarget(He),$e.updateRenderTargetMipmap(He),yt.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let Rt=0,Kt=k.length;Rt<Kt;Rt++){const Gt=k[Rt],{object:zt,geometry:rn,material:tt,group:gn}=Gt;if(tt.side===Ri&&zt.layers.test(se.layers)){const at=tt.side;tt.side=Jn,tt.needsUpdate=!0,yo(zt,le,se,rn,tt,gn),tt.side=at,tt.needsUpdate=!0,et=!0}}et===!0&&($e.updateMultisampleRenderTarget(He),$e.updateRenderTargetMipmap(He))}B.setRenderTarget(ke,Ve,je),B.setClearColor(q,ne),wt!==void 0&&(se.viewport=wt),B.toneMapping=pt}function Xr(R,k,le){const se=k.isScene===!0?k.overrideMaterial:null;for(let ie=0,He=R.length;ie<He;ie++){const Je=R[ie],{object:ke,geometry:Ve,group:je}=Je;let pt=Je.material;pt.allowOverride===!0&&se!==null&&(pt=se),ke.layers.test(le.layers)&&yo(ke,k,le,Ve,pt,je)}}function yo(R,k,le,se,ie,He){Z!==null&&ie.isNodeMaterial&&Z.setObject(R,ie),R.onBeforeRender(B,k,le,se,ie,He),R.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ie.onBeforeRender(B,k,le,se,R,He),ie.transparent===!0&&ie.side===Ri&&ie.forceSinglePass===!1?(ie.side=Jn,ie.needsUpdate=!0,B.renderBufferDirect(le,k,se,ie,R,He),ie.side=fs,ie.needsUpdate=!0,B.renderBufferDirect(le,k,se,ie,R,He),ie.side=Ri):B.renderBufferDirect(le,k,se,ie,R,He),R.onAfterRender(B,k,le,se,ie,He)}function So(R){let k=0;for(const le of R)le.texture!==null&&k++;return k}function qr(R,k,le){k.isScene!==!0&&(k=st);const se=Ke.get(R),ie=I.state.lights,He=I.state.shadowsArray,Je=ie.state.version,ke=ge.getParameters(R,ie.state,He,k,le,I.state.lightProbeGridArray),Ve=ge.getProgramCacheKey(ke);let je=se.programs;se.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?k.environment:null,se.fog=k.fog;const pt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;se.envMap=D.get(R.envMap||se.environment,pt),se.envMapRotation=se.environment!==null&&R.envMap===null?k.environmentRotation:R.envMapRotation,je===void 0&&(R.addEventListener("dispose",Lt),je=new Map,se.programs=je,se.programVariants=new Map);let wt=je.get(Ve);if(wt!==void 0){if(se.currentProgram===wt&&se.lightsStateVersion===Je)return Ua(R,ke),wt}else ke.uniforms=ge.getUniforms(R),Z!==null&&R.isNodeMaterial&&Z.build(R,le,ke),R.onBeforeCompile(ke,B),wt=ge.acquireProgram(ke,Ve),je.set(Ve,wt),se.uniforms=ke.uniforms;const et=se.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(et.clippingPlanes=pe.uniform),Ua(R,ke),se.needsLights=xs(R),se.lightsStateVersion=Je,se.needsLights&&(et.ambientLightColor.value=ie.state.ambient,et.lightProbe.value=ie.state.probe,et.sunLights.value=ie.state.sun,et.sunLightShadows.value=ie.state.sunShadow,et.directionalLights.value=ie.state.directional,et.directionalLightShadows.value=ie.state.directionalShadow,et.spotLights.value=ie.state.spot,et.spotLightShadows.value=ie.state.spotShadow,et.rectAreaLights.value=ie.state.rectArea,et.ltc_1.value=ie.state.rectAreaLTC1,et.ltc_2.value=ie.state.rectAreaLTC2,et.pointLights.value=ie.state.point,et.pointLightShadows.value=ie.state.pointShadow,et.hemisphereLights.value=ie.state.hemi,et.sunShadowMatrix.value=ie.state.sunShadowMatrix,et.sunShadowCascade.value=ie.state.sunShadowCascade,et.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,et.spotLightMatrix.value=ie.state.spotLightMatrix,et.spotLightMap.value=ie.state.spotLightMap,et.pointShadowMatrix.value=ie.state.pointShadowMatrix),se.numLightProbeGrids=So(I.state.lightProbeGridArray),se.currentProgram=wt,se.uniformsList=null,wt}function $u(R,k,le,se,ie){const He=Ke.get(R),Je=He.currentProgram.id+","+se+","+ie;let ke=He.programVariants.get(Je);return ke===void 0?(ke=qr(R,k,le),He.programVariants.set(Je,ke)):(He.currentProgram=ke,He.uniformsList=null,He.outputColorSpace=se,He.toneMapping=ie),ke}function $t(R){if(R.uniformsList===null){const k=R.currentProgram.getUniforms();R.uniformsList=Au.seqWithValue(k.seq,R.uniforms)}return R.uniformsList}function Ua(R,k){const le=Ke.get(R);le.outputColorSpace=k.outputColorSpace,le.batching=k.batching,le.batchingColor=k.batchingColor,le.instancing=k.instancing,le.instancingColor=k.instancingColor,le.instancingMorph=k.instancingMorph,le.skinning=k.skinning,le.morphTargets=k.morphTargets,le.morphNormals=k.morphNormals,le.morphColors=k.morphColors,le.morphTargetsCount=k.morphTargetsCount,le.numClippingPlanes=k.numClippingPlanes,le.numIntersection=k.numClipIntersection,le.vertexAlphas=k.vertexAlphas,le.vertexTangents=k.vertexTangents,le.toneMapping=k.toneMapping}function Mo(R,k,le,se,ie){k.isScene!==!0&&(k=st),$e.resetTextureUnits();const He=k.fog,Je=se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial?k.environment:null,ke=ee===null?B.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Nt.workingColorSpace,Ve=se.isMeshStandardMaterial||se.isMeshLambertMaterial&&!se.envMap||se.isMeshPhongMaterial&&!se.envMap,je=D.get(se.envMap||Je,Ve),pt=se.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,wt=!!le.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),et=!!le.morphAttributes.position,Rt=!!le.morphAttributes.normal,Kt=!!le.morphAttributes.color;let Gt=ur;se.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Gt=B.toneMapping);const zt=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,rn=zt!==void 0?zt.length:0,tt=Ke.get(se),gn=I.state.lights;if(ye===!0&&(we===!0||R!==Q)){const Ft=R===Q&&se.id===Y;pe.setState(se,R,Ft)}let at=!1,Di=!1;se.version===tt.__version?tt.needsLights&&tt.lightsStateVersion!==gn.state.version||ie.isBatchedMesh&&tt.batching===!1||!ie.isBatchedMesh&&tt.batching===!0||ie.isBatchedMesh&&tt.batchingColor===!0&&ie._colorsTexture===null||ie.isBatchedMesh&&tt.batchingColor===!1&&ie._colorsTexture!==null||ie.isInstancedMesh&&tt.instancing===!1||!ie.isInstancedMesh&&tt.instancing===!0||ie.isSkinnedMesh&&tt.skinning===!1||!ie.isSkinnedMesh&&tt.skinning===!0||ie.isInstancedMesh&&tt.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&tt.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&tt.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&tt.instancingMorph===!1&&ie.morphTexture!==null||tt.envMap!==je||se.fog===!0&&tt.fog!==He||tt.numClippingPlanes!==void 0&&(tt.numClippingPlanes!==pe.numPlanes||tt.numIntersection!==pe.numIntersection)||tt.vertexAlphas!==pt||tt.vertexTangents!==wt||tt.morphTargets!==et||tt.morphNormals!==Rt||tt.morphColors!==Kt||tt.morphTargetsCount!==rn||tt.numLightProbeGrids!==So(I.state.lightProbeGridArray)?at=!0:(tt.outputColorSpace!==ke||tt.toneMapping!==Gt)&&(Di=!0):(at=!0,tt.__version=se.version);let vn=tt.currentProgram;(at===!0||Di===!0)&&(vn=Di===!0?$u(se,k,ie,ke,Gt):qr(se,k,ie),Z&&se.isNodeMaterial&&Z.onUpdateProgram(se,vn,tt));let pr=!1,vi=!1,Ii=!1;const Pt=vn.getUniforms(),on=tt.uniforms;if(be.useProgram(vn.program)&&(pr=!0,vi=!0,Ii=!0),se.id!==Y&&(Y=se.id,vi=!0),pr||Q!==R){be.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Pt.setValue(G,"projectionMatrix",R.projectionMatrix),Pt.setValue(G,"viewMatrix",R.matrixWorldInverse);const Wt=Pt.map.cameraPosition;Wt!==void 0&&Wt.setValue(G,it.setFromMatrixPosition(R.matrixWorld)),At.logarithmicDepthBuffer&&Pt.setValue(G,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&Pt.setValue(G,"isOrthographic",R.isOrthographicCamera===!0),Q!==R&&(Q=R,vi=!0,Ii=!0)}if(tt.needsLights&&(gn.state.sunShadowMap.length>0&&Pt.setValue(G,"sunShadowMap",gn.state.sunShadowMap,$e),gn.state.directionalShadowMap.length>0&&Pt.setValue(G,"directionalShadowMap",gn.state.directionalShadowMap,$e),gn.state.spotShadowMap.length>0&&Pt.setValue(G,"spotShadowMap",gn.state.spotShadowMap,$e),gn.state.pointShadowMap.length>0&&Pt.setValue(G,"pointShadowMap",gn.state.pointShadowMap,$e)),ie.isSkinnedMesh){Pt.setOptional(G,ie,"bindMatrix"),Pt.setOptional(G,ie,"bindMatrixInverse");const Ft=ie.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),Pt.setValue(G,"boneTexture",Ft.boneTexture,$e))}ie.isBatchedMesh&&(Pt.setOptional(G,ie,"batchingTexture"),Pt.setValue(G,"batchingTexture",ie._matricesTexture,$e),Pt.setOptional(G,ie,"batchingIdTexture"),Pt.setValue(G,"batchingIdTexture",ie._indirectTexture,$e),Pt.setOptional(G,ie,"batchingColorTexture"),ie._colorsTexture!==null&&Pt.setValue(G,"batchingColorTexture",ie._colorsTexture,$e));const Nn=le.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&ve.update(ie,le,vn),(vi||tt.receiveShadow!==ie.receiveShadow)&&(tt.receiveShadow=ie.receiveShadow,Pt.setValue(G,"receiveShadow",ie.receiveShadow)),(se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial)&&se.envMap===null&&k.environment!==null&&(on.envMapIntensity.value=k.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=BT()),vi){if(Pt.setValue(G,"toneMappingExposure",B.toneMappingExposure),tt.needsLights&&Fa(on,Ii),He&&se.fog===!0&&Ie.refreshFogUniforms(on,He),Ie.refreshMaterialUniforms(on,se,me,ze,I.state.transmissionRenderTarget[R.id]),tt.needsLights&&tt.numLightProbeGrids>0){const Ft=C;let Wt=0;for(const En of I.state.lightProbeGridArray)En.texture!==null&&(Ft.textures[Wt]=En.texture,Ft.min[Wt]=En.boundingBox.min,Ft.max[Wt]=En.boundingBox.max,Ft.resolution[Wt]=En.resolution,Wt++);for(const En in Ft)Ft[En].length=Wt;on.probesSH.value=Ft.textures,on.probesMin.value=Ft.min,on.probesMax.value=Ft.max,on.probesResolution.value=Ft.resolution}Au.upload(G,$t(tt),on,$e)}if(se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(Au.upload(G,$t(tt),on,$e),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&Pt.setValue(G,"center",ie.center),Pt.setValue(G,"modelViewMatrix",ie.modelViewMatrix),Pt.setValue(G,"normalMatrix",ie.normalMatrix),Pt.setValue(G,"modelMatrix",ie.matrixWorld),se.uniformsGroups!==void 0){const Ft=se.uniformsGroups;for(let Wt=0,En=Ft.length;Wt<En;Wt++){const mr=Ft[Wt];ot.update(mr,vn),ot.bind(mr,vn)}}return vn}function Fa(R,k){R.ambientLightColor.needsUpdate=k,R.lightProbe.needsUpdate=k,R.sunLights.needsUpdate=k,R.sunLightShadows.needsUpdate=k,R.directionalLights.needsUpdate=k,R.directionalLightShadows.needsUpdate=k,R.pointLights.needsUpdate=k,R.pointLightShadows.needsUpdate=k,R.spotLights.needsUpdate=k,R.spotLightShadows.needsUpdate=k,R.rectAreaLights.needsUpdate=k,R.hemisphereLights.needsUpdate=k}function xs(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(R,k,le){const se=Ke.get(R);se.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),Ke.get(R.texture).__webglTexture=k,Ke.get(R.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:le,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,k){const le=Ke.get(R);le.__webglFramebuffer=k,le.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(R,k=0,le=0){ee=R,ce=k,W=le;let se=null,ie=!1,He=!1;if(R){const ke=Ke.get(R);if(ke.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(G.FRAMEBUFFER,ke.__webglFramebuffer),P.copy(R.viewport),J.copy(R.scissor),_e=R.scissorTest,be.viewport(P),be.scissor(J),be.setScissorTest(_e),Y=-1;return}else if(ke.__webglFramebuffer===void 0)$e.setupRenderTarget(R);else if(ke.__hasExternalTextures)$e.rebindTextures(R,Ke.get(R.texture).__webglTexture,Ke.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const pt=R.depthTexture;if(ke.__boundDepthTexture!==pt){if(pt!==null&&Ke.has(pt)&&(R.width!==pt.image.width||R.height!==pt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(R)}}const Ve=R.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(He=!0);const je=Ke.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(je[k])?se=je[k][le]:se=je[k],ie=!0):R.samples>0&&$e.useMultisampledRTT(R)===!1?se=Ke.get(R).__webglMultisampledFramebuffer:Array.isArray(je)?se=je[le]:se=je,P.copy(R.viewport),J.copy(R.scissor),_e=R.scissorTest}else P.copy(ut).multiplyScalar(me).floor(),J.copy(mt).multiplyScalar(me).floor(),_e=xt;if(le!==0&&(se=ae),be.bindFramebuffer(G.FRAMEBUFFER,se)&&be.drawBuffers(R,se),be.viewport(P),be.scissor(J),be.setScissorTest(_e),ie){const ke=Ke.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+k,ke.__webglTexture,le)}else if(He){const ke=k;for(let Ve=0;Ve<R.textures.length;Ve++){const je=Ke.get(R.textures[Ve]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ve,je.__webglTexture,le,ke)}}else if(R!==null&&le!==0){const ke=Ke.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ke.__webglTexture,le)}Y=-1};function Oa(R){const k=Ke.get(R);return(k.__readFormat!==R.format||k.__readType!==R.type)&&(k.__readFormat=R.format,k.__readType=R.type,k.__formatReadable=At.textureFormatReadable(R.format),k.__typeReadable=At.textureTypeReadable(R.type)),k}this.readRenderTargetPixels=function(R,k,le,se,ie,He,Je,ke=0){if(!(R&&R.isWebGLRenderTarget)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=Ke.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Je!==void 0&&(Ve=Ve[Je],Array.isArray(Ve)&&(Ve=Ve[0])),Ve){be.bindFramebuffer(G.FRAMEBUFFER,Ve);try{const je=R.textures[ke],pt=je.format,wt=je.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+ke);const et=Oa(je);if(et.__formatReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(et.__typeReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=R.width-se&&le>=0&&le<=R.height-ie&&G.readPixels(k,le,se,ie,Le.convert(pt),Le.convert(wt),He)}finally{const je=ee!==null?Ke.get(ee).__webglFramebuffer:null;be.bindFramebuffer(G.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(R,k,le,se,ie,He,Je,ke=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=Ke.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Je!==void 0&&(Ve=Ve[Je],Array.isArray(Ve)&&(Ve=Ve[0])),Ve)if(k>=0&&k<=R.width-se&&le>=0&&le<=R.height-ie){be.bindFramebuffer(G.FRAMEBUFFER,Ve);const je=R.textures[ke],pt=je.format,wt=je.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+ke);const et=Oa(je);if(et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Rt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Rt),G.bufferData(G.PIXEL_PACK_BUFFER,He.byteLength,G.STREAM_READ),G.readPixels(k,le,se,ie,Le.convert(pt),Le.convert(wt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);const Kt=ee!==null?Ke.get(ee).__webglFramebuffer:null;be.bindFramebuffer(G.FRAMEBUFFER,Kt);const Gt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await uy(G,Gt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Rt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,He),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Rt),G.deleteSync(Gt),He}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,k=null,le=0){const se=Math.pow(2,-le),ie=Math.floor(R.image.width*se),He=Math.floor(R.image.height*se),Je=k!==null?k.x:0,ke=k!==null?k.y:0;$e.setTexture2D(R,0),G.copyTexSubImage2D(G.TEXTURE_2D,le,0,0,Je,ke,ie,He),be.unbindTexture()},this.copyTextureToTexture=function(R,k,le=null,se=null,ie=0,He=0){let Je,ke,Ve,je,pt,wt,et,Rt,Kt;const Gt=R.isCompressedTexture?R.mipmaps[He]:R.image;if(le!==null)Je=le.max.x-le.min.x,ke=le.max.y-le.min.y,Ve=le.isBox3?le.max.z-le.min.z:1,je=le.min.x,pt=le.min.y,wt=le.isBox3?le.min.z:0;else{const Pt=Math.pow(2,-ie);Je=Math.floor(Gt.width*Pt),ke=Math.floor(Gt.height*Pt),R.isDataArrayTexture?Ve=Gt.depth:R.isData3DTexture?Ve=Math.floor(Gt.depth*Pt):Ve=1,je=0,pt=0,wt=0}se!==null?(et=se.x,Rt=se.y,Kt=se.z):(et=0,Rt=0,Kt=0);const zt=Le.convert(k.format),rn=Le.convert(k.type);let tt;k.isData3DTexture?($e.setTexture3D(k,0),tt=G.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?($e.setTexture2DArray(k,0),tt=G.TEXTURE_2D_ARRAY):($e.setTexture2D(k,0),tt=G.TEXTURE_2D),be.activeTexture(G.TEXTURE0),be.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,k.flipY),be.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),be.pixelStorei(G.UNPACK_ALIGNMENT,k.unpackAlignment);const gn=be.getParameter(G.UNPACK_ROW_LENGTH),at=be.getParameter(G.UNPACK_IMAGE_HEIGHT),Di=be.getParameter(G.UNPACK_SKIP_PIXELS),vn=be.getParameter(G.UNPACK_SKIP_ROWS),pr=be.getParameter(G.UNPACK_SKIP_IMAGES);be.pixelStorei(G.UNPACK_ROW_LENGTH,Gt.width),be.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Gt.height),be.pixelStorei(G.UNPACK_SKIP_PIXELS,je),be.pixelStorei(G.UNPACK_SKIP_ROWS,pt),be.pixelStorei(G.UNPACK_SKIP_IMAGES,wt);const vi=R.isDataArrayTexture||R.isData3DTexture,Ii=k.isDataArrayTexture||k.isData3DTexture;if(R.isDepthTexture){const Pt=Ke.get(R),on=Ke.get(k),Nn=Ke.get(Pt.__renderTarget),Ft=Ke.get(on.__renderTarget);be.bindFramebuffer(G.READ_FRAMEBUFFER,Nn.__webglFramebuffer),be.bindFramebuffer(G.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Wt=0;Wt<Ve;Wt++)vi&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ke.get(R).__webglTexture,ie,wt+Wt),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ke.get(k).__webglTexture,He,Kt+Wt)),G.blitFramebuffer(je,pt,je+Je,pt+ke,et,Rt,et+Je,Rt+ke,G.DEPTH_BUFFER_BIT,G.NEAREST);be.bindFramebuffer(G.READ_FRAMEBUFFER,null),be.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(ie!==0||R.isRenderTargetTexture||Ke.has(R)){const Pt=Ke.get(R),on=Ke.get(k);be.bindFramebuffer(G.READ_FRAMEBUFFER,z),be.bindFramebuffer(G.DRAW_FRAMEBUFFER,te);for(let Nn=0;Nn<Ve;Nn++)vi?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Pt.__webglTexture,ie,wt+Nn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Pt.__webglTexture,ie),Ii?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,on.__webglTexture,He,Kt+Nn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,on.__webglTexture,He),ie!==0?G.blitFramebuffer(je,pt,je+Je,pt+ke,et,Rt,et+Je,Rt+ke,G.COLOR_BUFFER_BIT,G.NEAREST):Ii?G.copyTexSubImage3D(tt,He,et,Rt,Kt+Nn,je,pt,Je,ke):G.copyTexSubImage2D(tt,He,et,Rt,je,pt,Je,ke);be.bindFramebuffer(G.READ_FRAMEBUFFER,null),be.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Ii?R.isDataTexture||R.isData3DTexture?G.texSubImage3D(tt,He,et,Rt,Kt,Je,ke,Ve,zt,rn,Gt.data):k.isCompressedArrayTexture?G.compressedTexSubImage3D(tt,He,et,Rt,Kt,Je,ke,Ve,zt,Gt.data):G.texSubImage3D(tt,He,et,Rt,Kt,Je,ke,Ve,zt,rn,Gt):R.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,He,et,Rt,Je,ke,zt,rn,Gt.data):R.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,He,et,Rt,Gt.width,Gt.height,zt,Gt.data):G.texSubImage2D(G.TEXTURE_2D,He,et,Rt,Je,ke,zt,rn,Gt);be.pixelStorei(G.UNPACK_ROW_LENGTH,gn),be.pixelStorei(G.UNPACK_IMAGE_HEIGHT,at),be.pixelStorei(G.UNPACK_SKIP_PIXELS,Di),be.pixelStorei(G.UNPACK_SKIP_ROWS,vn),be.pixelStorei(G.UNPACK_SKIP_IMAGES,pr),He===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&G.generateMipmap(tt),be.unbindTexture()},this.initRenderTarget=function(R){Ke.get(R).__webglFramebuffer===void 0&&$e.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?$e.setTextureCube(R,0):R.isData3DTexture?$e.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?$e.setTexture2DArray(R,0):$e.setTexture2D(R,0),be.unbindTexture()},this.resetState=function(){ce=0,W=0,ee=null,be.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Nt._getUnpackColorSpace()}}class kT extends wh{constructor(e){super(e)}load(e,t,r,o){const l=this,u=new BS(this.manager);u.setPriority(this.priority),u.setCache(this.cache),u.setPath(this.path),u.setRequestHeader(this.requestHeader),u.setWithCredentials(this.withCredentials),u.load(e,function(f){const d=l.parse(JSON.parse(f));t&&t(d)},r,o)}parse(e){return new Dv(e)}}class Dv{constructor(e){this.isFont=!0,this.type="Font",this.data=e}generateShapes(e,t=100,r="ltr"){const o=[],l=HT(e,t,this.data,r);for(let u=0,f=l.length;u<f;u++)o.push(...l[u].toShapes());return o}}function HT(s,e,t,r){const o=Array.from(s),l=e/t.resolution,u=(t.boundingBox.yMax-t.boundingBox.yMin+t.underlineThickness)*l,f=[];let d=0,h=0;(r=="rtl"||r=="tb")&&o.reverse();for(let m=0;m<o.length;m++){const _=o[m];if(_===`
`)d=0,h-=u;else{const v=GT(_,l,d,h,t);r=="tb"?(d=0,h+=t.ascender*l):d+=v.offsetX,f.push(v.path)}}return f}function GT(s,e,t,r,o){const l=o.glyphs[s]||o.glyphs["?"];if(!l){console.error('THREE.Font: character "'+s+'" does not exists in font family '+o.familyName+".");return}const u=new XS;let f,d,h,m,_,v,y,M;if(l.o){const w=l._cachedOutline||(l._cachedOutline=l.o.split(" "));for(let x=0,S=w.length;x<S;)switch(w[x++]){case"m":f=w[x++]*e+t,d=w[x++]*e+r,u.moveTo(f,d);break;case"l":f=w[x++]*e+t,d=w[x++]*e+r,u.lineTo(f,d);break;case"q":h=w[x++]*e+t,m=w[x++]*e+r,_=w[x++]*e+t,v=w[x++]*e+r,u.quadraticCurveTo(_,v,h,m);break;case"b":h=w[x++]*e+t,m=w[x++]*e+r,_=w[x++]*e+t,v=w[x++]*e+r,y=w[x++]*e+t,M=w[x++]*e+r,u.bezierCurveTo(_,v,y,M,h,m);break}}return{offsetX:l.ha*e,path:u}}class Ch extends Eh{constructor(e,t={}){const r=t.font;if(r===void 0)super();else{const o=r.generateShapes(e,t.size,t.direction);t.depth===void 0&&(t.depth=50),t.bevelThickness===void 0&&(t.bevelThickness=10),t.bevelSize===void 0&&(t.bevelSize=8),t.bevelEnabled===void 0&&(t.bevelEnabled=!1),super(o,t)}this.type="TextGeometry"}toJSON(){return super.toJSON()}static fromJSON(e){const t=e.options;return t.font=new Dv(t.font.data),new Ch(t.text,t)}}const Iv=["sun","rain","wind","snow"],VT={sun:{background:new Xe(1511432),fog:new Xe(2824972),fogNear:38,fogFar:105,ambientColor:new Xe(7162663),ambientIntensity:1.45,keyColor:new Xe(16764806),keyIntensity:3.2,rimColor:new Xe(16751949),rimIntensity:1.8,fillColor:new Xe(16759656),fillIntensity:65,letterTint:new Xe(16769709),letterEmissive:new Xe(16752453),letterRoughness:.25},rain:{background:new Xe(330516),fog:new Xe(793389),fogNear:26,fogFar:70,ambientColor:new Xe(1784920),ambientIntensity:1.1,keyColor:new Xe(10209774),keyIntensity:1.15,rimColor:new Xe(3054288),rimIntensity:2.8,fillColor:new Xe(2382724),fillIntensity:52,letterTint:new Xe(9418960),letterEmissive:new Xe(2723019),letterRoughness:.08},wind:{background:new Xe(528664),fog:new Xe(1125179),fogNear:34,fogFar:95,ambientColor:new Xe(3429479),ambientIntensity:1.35,keyColor:new Xe(14282751),keyIntensity:1.9,rimColor:new Xe(7919359),rimIntensity:2.6,fillColor:new Xe(6601435),fillIntensity:56,letterTint:new Xe(12182766),letterEmissive:new Xe(4966366),letterRoughness:.2},snow:{background:new Xe(132105),fog:new Xe(661030),fogNear:30,fogFar:92,ambientColor:new Xe(1323594),ambientIntensity:1.2,keyColor:new Xe(13625599),keyIntensity:1.6,rimColor:new Xe(4188320),rimIntensity:2.6,fillColor:new Xe(2784668),fillIntensity:46,letterTint:new Xe(12575968),letterEmissive:new Xe(3135140),letterRoughness:.4}};function kt(s,e){return s+Math.random()*(e-s)}function so(s,e){s.userData.baseOpacity=e}function WT(s,e){s.group.visible=e>.001,s.materials.forEach(t=>{t.opacity=t.userData.baseOpacity*e})}function w0(s,e,t,r){for(const o of r.targets){if(s<o.bounds.min.x||s>o.bounds.max.x||t<o.bounds.min.z||t>o.bounds.max.z||e<o.bounds.min.y-.5||e>o.bounds.max.y+.8)continue;r.raycaster.set(new X(s,e+.6,t),new X(0,-1,0));const l=r.raycaster.intersectObject(o.mesh,!1).find(f=>{const d=f.face?.normal;return!!(d&&d.y>.25)});if(!l?.face||l.point.y<e-.45||l.point.y>e+.65)continue;const u=l.face.normal.clone().normalize();return u.transformDirection(o.mesh.matrixWorld),{point:l.point.clone(),normal:u}}return null}function XT(s){const e=[],t=new fn,r=110,o=new Float32Array(r*3),l=[];for(let P=0;P<r;P+=1)o[P*3]=kt(-24,24),o[P*3+1]=kt(-14,16),o[P*3+2]=kt(-12,28),l.push(kt(.04,.12));const u=new hn;u.setAttribute("position",new dn(o,3));const f=new Tu({color:16766606,size:.14,transparent:!0,opacity:.72,depthWrite:!1,blending:Pi});so(f,.72),t.add(new va(u,f)),s.add(t),e.push({mode:"sun",group:t,materials:[f],update:(P,J)=>{if(!J){for(let _e=0;_e<r;_e+=1){const q=_e*3+1;o[q]+=l[_e],o[q]>18&&(o[q]=-14)}u.attributes.position.needsUpdate=!0}}});const d=new fn,h=260,m=new Float32Array(h*6),_=[];for(let P=0;P<h;P+=1){const J=kt(-25,25),_e=kt(-15,18),q=kt(-12,26),ne=P*6;m[ne]=J,m[ne+1]=_e,m[ne+2]=q,m[ne+3]=J-.12,m[ne+4]=_e-kt(.75,1.5),m[ne+5]=q,_.push(kt(12,21))}const v=new hn;v.setAttribute("position",new dn(m,3));const y=new Aa({color:7849967,transparent:!0,opacity:.5,depthWrite:!1,blending:Pi});so(y,.5),d.add(new Ra(v,y)),s.add(d),e.push({mode:"rain",group:d,materials:[y],update:(P,J)=>{if(!J){for(let _e=0;_e<h;_e+=1){const q=_e*6,ne=_[_e]*P;if(m[q+1]-=ne,m[q+4]-=ne,m[q+1]<-18){const xe=kt(16,24);m[q+1]=xe,m[q+4]=xe-1}}v.attributes.position.needsUpdate=!0}}});const M=new fn,w=75,x=new Float32Array(w*6),S=[];for(let P=0;P<w;P+=1){const J=P*6,_e=kt(-28,24),q=kt(-15,16),ne=kt(-10,24);x[J]=_e,x[J+1]=q,x[J+2]=ne,x[J+3]=_e+kt(1.5,4.5),x[J+4]=q+kt(-.15,.15),x[J+5]=ne,S.push(kt(3,7))}const L=new hn;L.setAttribute("position",new dn(x,3));const N=new Aa({color:9165042,transparent:!0,opacity:.28,depthWrite:!1,blending:Pi});so(N,.28),M.add(new Ra(L,N));const C=95,U=new Float32Array(C*3);for(let P=0;P<C;P+=1)U[P*3]=kt(-25,25),U[P*3+1]=kt(-16,16),U[P*3+2]=kt(-10,25);const I=new hn;I.setAttribute("position",new dn(U,3));const E=new Tu({color:14283764,size:.06,transparent:!0,opacity:.34,depthWrite:!1});so(E,.34),M.add(new va(I,E)),s.add(M),e.push({mode:"wind",group:M,materials:[N,E],update:(P,J,_e)=>{if(!J){for(let q=0;q<w;q+=1){const ne=q*6,xe=S[q]*P;x[ne]+=xe,x[ne+3]+=xe,x[ne]>28&&(x[ne]=-28,x[ne+3]=-28+kt(1.5,4.5))}L.attributes.position.needsUpdate=!0;for(let q=0;q<C;q+=1){const ne=q*3;U[ne]+=P*3.4,U[ne]>27&&(U[ne]=-27);const xe=w0(U[ne],U[ne+1],U[ne+2],_e);xe&&(U[ne]+=.35+xe.normal.x*.2,U[ne+1]+=.35+Math.abs(xe.normal.y)*.2,U[ne+2]+=xe.normal.z*.35)}I.attributes.position.needsUpdate=!0}}});const b=new fn,$=28,B=new gs(.48,.25),H=new _h({color:13732680,transparent:!0,opacity:.82,side:Ri,depthWrite:!1});so(H,.82);const Z=new iv(B,H,$),ae=[],z=new mn;for(let P=0;P<$;P+=1)ae.push({x:kt(-27,27),y:kt(-15,16),z:kt(-8,22),speed:kt(2,5),phase:kt(0,Math.PI*2),verticalVelocity:0,depthVelocity:0}),z.position.set(ae[P].x,ae[P].y,ae[P].z),z.rotation.z=ae[P].phase,z.updateMatrix(),Z.setMatrixAt(P,z.matrix);Z.instanceMatrix.needsUpdate=!0,b.add(Z),M.add(b),e.push({mode:"wind",group:b,materials:[H],update:(P,J,_e)=>{if(!J){for(let q=0;q<$;q+=1){const ne=ae[q];ne.x+=ne.speed*P,ne.y+=(Math.sin(ne.phase+ne.x*.18)*.7+ne.verticalVelocity)*P,ne.z+=ne.depthVelocity*P,ne.verticalVelocity*=Math.exp(-P*2.8),ne.depthVelocity*=Math.exp(-P*2.8),ne.x>29&&(ne.x=-29);const xe=w0(ne.x,ne.y,ne.z,_e);xe&&(ne.verticalVelocity=1.1+Math.abs(xe.normal.y)*.8,ne.depthVelocity=xe.normal.z*1.8+kt(-.5,.5),ne.x+=.25+xe.normal.x*.3,ne.y+=.25),z.position.set(ne.x,ne.y,ne.z),z.rotation.set(0,0,ne.phase+ne.x*.12),z.updateMatrix(),Z.setMatrixAt(q,z.matrix)}Z.instanceMatrix.needsUpdate=!0}}});const te=new fn,ce=180,W=new Float32Array(ce*3),ee=[];for(let P=0;P<ce;P+=1)W[P*3]=kt(-25,25),W[P*3+1]=kt(-16,18),W[P*3+2]=kt(-10,24),ee.push(kt(.7,2.1));const Y=new hn;Y.setAttribute("position",new dn(W,3));const Q=new Tu({color:15268095,size:.22,transparent:!0,opacity:.88,depthWrite:!1});return so(Q,.88),te.add(new va(Y,Q)),s.add(te),e.push({mode:"snow",group:te,materials:[Q],update:(P,J)=>{if(!J){for(let _e=0;_e<ce;_e+=1){const q=_e*3+1,ne=_e*3;W[q]-=ee[_e]*P,W[ne]+=Math.sin(_e+W[q])*P*.12,W[q]<-18&&(W[q]=18,W[ne]=kt(-25,25))}Y.attributes.position.needsUpdate=!0}}}),e}function qT(s,e,t,r,o){const l=o.meshes.map(f=>({mesh:f,bounds:new Vr().setFromObject(f)})),u=new Ah;s.forEach(f=>{const d=e[f.mode];WT(f,d),f.update(t,r,{amount:d,targets:l,raycaster:u})})}const bh=new X(0,1,0);function Pn(s,e){return s+Math.random()*(e-s)}function T0(s,e,t){const r=new Ah,o=[],l=e.max.x-e.min.x,u=e.max.z-e.min.z;s.updateMatrixWorld(!0);for(let f=0;f<t*16&&o.length<t;f+=1){const d=new X(Pn(e.min.x,e.max.x),e.max.y+3,Pn(e.min.z-.08,e.max.z+.08)),h=s.localToWorld(d.clone()),m=new X(0,-1,0).transformDirection(s.matrixWorld);r.set(h,m);const _=r.intersectObject(s,!1).find(w=>{const x=w.face?.normal;return!!(x&&x.y>.45)});if(!_?.face)continue;const v=s.worldToLocal(_.point.clone()),y=_.face.normal.clone().normalize();o.some(w=>w.point.distanceTo(v)<Math.min(l,u)*.18)||o.push({point:v,normal:y})}return o}function YT(s,e,t,r){const o=new Ah,l=s.localToWorld(new X(e,t,r)),u=new X(0,-1,0).transformDirection(s.matrixWorld);o.set(l,u);const f=o.intersectObject(s,!1).find(d=>{const h=d.face?.normal;return!!(h&&h.y>.35)});return f?.face?{point:s.worldToLocal(f.point.clone()),normal:f.face.normal.clone().normalize()}:null}function $T(s,e,t){const r=new fr({color:5020252,roughness:.92,metalness:0,transparent:!0,opacity:0}),o=new fr({color:10144615,roughness:.86,metalness:0,transparent:!0,opacity:0});e.push(r,o);const l=new cs(.13,6,4);t.forEach((u,f)=>{const d=new fn;d.position.copy(u.point).addScaledVector(u.normal,.045),d.quaternion.setFromUnitVectors(bh,u.normal),d.userData.delay=.08+f%6*.055;const h=4+f%3;for(let m=0;m<h;m+=1){const _=new pn(l,m%3===0?o:r);_.position.set(Pn(-.23,.23),Pn(.01,.07),Pn(-.18,.18)),_.scale.set(Pn(.65,1.35),Pn(.45,.8),Pn(.65,1.2)),_.userData.baseScale=_.scale.clone(),d.add(_)}s.add(d)})}function KT(s,e,t,r,o){const l=new fr({color:4030024,roughness:.8,metalness:0,transparent:!0,opacity:0});r.push(l),o.slice(0,7).forEach((u,f)=>{const d=f%2===0?1:-1,h=[u.point.clone().addScaledVector(u.normal,.06)],m=Math.max(.45,(e.max.x-e.min.x)/12);for(let y=1;y<5;y+=1){const M=u.point.x+d*m*y,w=YT(s,M,e.max.y+3,u.point.z+Pn(-.04,.04));if(!w)break;h.push(w.point.clone().addScaledVector(w.normal,.06))}if(h.length<2)return;const _=new Mh(h),v=new pn(new Wu(_,h.length*5,.045,5,!1),l);v.userData.delay=.2+f*.045,v.userData.baseScale=new X(1,1,1),t.add(v)})}function ZT(s,e,t,r,o){const l=new fr({color:6135643,roughness:.55,transparent:!0,opacity:0}),u=[16763755,16775920,13870847,16748419,8637684],f=new fr({color:u[e%u.length],roughness:.38,emissive:u[e%u.length],emissiveIntensity:.08,transparent:!0,opacity:0}),d=new fr({color:7715182,roughness:.62,transparent:!0,opacity:0});o.push(l,f,d);const h=new fn;h.position.copy(s.point).addScaledVector(s.normal,.06),h.quaternion.setFromUnitVectors(bh,s.normal),h.userData.delay=.25+e/Math.max(t,1)*.16;const m=Pn(.65,1.15),_=Pn(-.14,.14),v=new Mh([new X(0,0,0),new X(_*.35,m*.42,0),new X(_,m,0)]);h.add(new pn(new Wu(v,8,.035,5,!1),l));const y=new pn(new cs(.13,7,5),d);y.position.set(-.13,m*.45,0),y.scale.set(.55,1.2,.28),y.rotation.z=-.7,h.add(y);const M=4+e%3,w=e%3===0?.24:.19;for(let S=0;S<M;S+=1){const L=S/M*Math.PI*2,N=new pn(new cs(.16,7,5),f);N.position.set(Math.cos(L)*w,m+Math.sin(L)*.06,Math.sin(L)*w),N.scale.set(.72,1.28,.3),N.rotation.y=-L,h.add(N)}const x=new pn(new cs(.11,7,5),f);x.position.y=m,h.add(x),r.add(h)}function JT(s,e,t){const r=new fr({color:15399167,roughness:.72,metalness:.03,emissive:8960210,emissiveIntensity:.08,transparent:!0,opacity:0});e.push(r);const o=new cs(.34,8,6);t.forEach((l,u)=>{const f=new fn;f.position.copy(l.point).addScaledVector(l.normal,.04),f.quaternion.setFromUnitVectors(bh,l.normal),f.userData.delay=u%8*.035;const d=3+u%3;for(let h=0;h<d;h+=1){const m=new pn(o,r);m.position.set(Pn(-.28,.28),Pn(.05,.17),Pn(-.22,.22)),m.scale.set(Pn(.72,1.35),Pn(.32,.7),Pn(.65,1.15)),m.userData.baseScale=m.scale.clone(),f.add(m)}s.add(f)})}function QT(s,e,t){const r=new fn,o=[],l=new fn,u=[],f=T0(s,e,36),d=T0(s,e,72);return $T(r,o,f),KT(s,e,r,o,f),f.filter((m,_)=>_%3===(t?0:1)).slice(0,7).forEach((m,_)=>{ZT(m,_,e.max.x-e.min.x,r,o)}),JT(l,u,d),{floraGroup:r,floraMaterials:o,snowGroup:l,snowMaterials:u}}const gu=240;function en(s,e){return s+Math.random()*(e-s)}function jT(){const s=document.createElement("canvas");s.width=s.height=128;const e=s.getContext("2d");if(e){const t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(224,240,255,0.9)"),t.addColorStop(.35,"rgba(130,195,255,0.34)"),t.addColorStop(1,"rgba(90,155,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128)}return new sv(s)}function eA(s){const e=new fn;e.visible=!1;const t=new Float32Array(gu*6),r=new Uint16Array(gu*2);for(let E=0;E<gu;E+=1)r[E*2]=E*2,r[E*2+1]=E*2+1;const o=new hn;o.setAttribute("position",new dn(t,3)),o.setIndex(new dn(r,1)),o.setDrawRange(0,0);const l=new Aa({color:15923967,transparent:!0,opacity:0,blending:Pi,depthWrite:!1}),u=new Aa({color:7321343,transparent:!0,opacity:0,blending:Pi,depthWrite:!1}),f=new Ra(o,l),d=new Ra(o,u);d.scale.set(1.015,1.015,1.015),e.add(d,f);const h=jT(),m=[];for(let E=0;E<7;E+=1){const b=new vh({map:h,color:10473727,transparent:!0,opacity:0,blending:Pi,depthWrite:!1}),$=new wu(b);$.visible=!1,e.add($),m.push($)}const _=new Qd(12574975,0,200,2);e.add(_),s.add(e);let v=0,y=0,M=-1,w=2.2,x=0;const S=[];function L(E,b){if(v>=gu)return;const $=v*6;t[$]=E.x,t[$+1]=E.y,t[$+2]=E.z,t[$+3]=b.x,t[$+4]=b.y,t[$+5]=b.z,v+=1}function N(E,b,$,B){let H=E.clone();const Z=b.clone().normalize(),ae=3+Math.floor(Math.random()*3);for(let z=0;z<ae&&$>.4;z+=1){const te=H.clone().addScaledVector(Z,$/ae);if(te.x+=en(-.9,.9),te.y+=en(-.6,.3),te.z+=en(-.7,.7),L(H,te),B<2&&Math.random()<.45){const ce=new X(Z.x+en(-.9,.9),Z.y*.5+en(-.2,.4),Z.z+en(-.9,.9));N(te,ce,$*en(.35,.6),B+1)}Z.x+=en(-.3,.3),Z.y+=en(-.1,.2),Z.z+=en(-.3,.3),Z.normalize(),H=te}}function C(){v=0,S.length=0;const E=new X(en(-19,19),en(17,23),en(-40,-26)),b=en(-17,-11),$=13+Math.floor(Math.random()*5),B=(b-E.y)/$;S.push(E.clone());for(let Z=0;Z<$;Z+=1){const ae=E.clone();if(ae.y+=B*en(.7,1.3),ae.x+=en(-2.4,2.4),ae.z+=en(-1.5,1.5),L(E,ae),Math.random()<.65){const z=new X(en(-1,1),en(-.7,.1),en(-.6,.6));N(ae,z,en(2.5,5.5),1)}S.push(ae.clone()),E.copy(ae)}o.attributes.position.needsUpdate=!0,y=0,m.forEach((Z,ae)=>{const z=(ae+.5)/m.length,te=S[Math.min(S.length-1,Math.floor(z*S.length))];Z.position.copy(te);const ce=3.2+3.6*Math.sin(Math.PI*z);Z.scale.set(ce,ce*en(1.4,2.2),1),Z.visible=!0});const H=S[Math.floor(S.length/2)];_.position.set(H.x*.7,H.y,H.z+9)}function U(){M=-1,x=0,o.setDrawRange(0,0),m.forEach(E=>{E.visible=!1,E.material.opacity=0}),_.intensity=0,w=en(3.5,9)/Math.max(I,.5)}let I=1;return{update:(E,b,$)=>{if($||b<=.5)return(x>0||e.visible)&&(x=0,e.visible=!1,U()),0;if(e.visible=!0,I=b,w-=E,w<=0&&M<0&&(C(),M=0),M>=0){M+=E,y=Math.min(1,y+E/.09),o.setDrawRange(0,Math.floor(v*y)*2);const B=M;B<.06?x=B/.06:B<.13?x=1-(B-.06)/.07*.5:B<.19?x=.5+(B-.13)/.06*.45:x=.95*Math.exp(-(B-.19)*5.2),B>1.5&&U()}else x*=Math.exp(-E*20);return l.opacity=x*.95,u.opacity=x*.4,m.forEach(B=>{B.material.opacity=x*.5}),_.intensity=x*2600,x}}}const tA=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,nA=`
  precision highp float;
  varying vec2 vUv;

  uniform float uTime;
  uniform float uIntensity;
  uniform float uSeed;

  float hashNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5453);
    float b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5453);
    float c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5453);
    float d = fract(sin(dot(i + vec2(1.0, 1.0), vec2(127.1, 311.7))) * 43758.5453);
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int k = 0; k < 4; k += 1) {
      value += amplitude * hashNoise(p);
      p = p * 2.1 + vec2(17.3, 9.1);
      amplitude *= 0.5;
    }
    return value;
  }

  void main() {
    float t = uTime * 0.11 + uSeed * 37.0;

    // Slow horizontal drift plus large-scale warping of the curtain.
    float drift = t * 0.14;
    float fold = fbm(vec2(vUv.x * 1.6 + drift, uSeed * 5.0 + t * 0.2));
    float warp = fbm(vec2(vUv.x * 3.2 - drift * 1.8, uSeed * 3.0 + t * 0.27));
    float sway = fbm(vec2(vUv.x * 0.8 + drift * 0.6, uSeed * 9.0 + t * 0.15));

    // Undulating ribbon spine: layered low-frequency waves over multi-octave
    // noise, continuous across the whole width (no column spacing).
    float spine = 0.62
      + 0.045 * sin(vUv.x * 2.1 + uSeed * 3.1 + t * 0.4)
      + 0.03 * sin(vUv.x * 3.7 - t * 0.31 + uSeed * 1.7)
      + (fold - 0.5) * 0.18 + (warp - 0.5) * 0.09 + (sway - 0.5) * 0.07;

    // Curtain coordinates relative to the spine: emission hangs below the
    // spine, feathering upward and fading with depth.
    float d = spine - vUv.y;
    float band = exp(-pow(d * 5.5, 2.0)) * smoothstep(-0.3, -0.02, d);

    // Fine, dense vertical striations. Their floor stays well above zero so
    // the curtain reads as one seamless sheet, never discrete pillars.
    float rayPhase = vUv.x * 150.0 + fold * 18.0 + warp * 9.0
      + d * 9.0 * (warp - 0.5) * 2.0 + t * 1.6 + uSeed;
    float rays = 0.5 + 0.5 * sin(rayPhase);
    rays = 0.62 + 0.38 * pow(rays, 1.6);
    rays *= 0.7 + 0.3 * (0.5 + 0.5 * sin(vUv.x * 61.0 - fold * 12.0 + t * 1.05));

    // Vertical decay: emission fades with distance below the spine.
    float depth = max(d, 0.0);
    float stretch = exp(-depth * 5.2);

    // Long-form evolution: gentle brightening and dimming across the sky,
    // low-frequency only so the sheet never breaks into blobs.
    float envelope = fbm(vec2(vUv.x * 0.9 + uSeed * 7.0, t * 0.3));
    envelope = 0.45 + 0.55 * smoothstep(0.15, 0.75, envelope);

    // Gentle horizontal falloff only at the far left/right edges of the sky.
    float edge = smoothstep(0.0, 0.09, vUv.x) * smoothstep(1.0, 0.91, vUv.x);

    float glow = band * rays * stretch * envelope * edge * 2.1;
    glow = max(glow, 0.0);

    // Palette: emerald/teal at the lower edge rising into violet/lavender fringes.
    vec3 emerald = vec3(0.176, 0.831, 0.749); // #2dd4bf
    vec3 green = vec3(0.063, 0.725, 0.506);   // #10b981
    vec3 violet = vec3(0.545, 0.361, 0.965);  // #8b5cf6
    vec3 magenta = vec3(0.659, 0.333, 0.968); // #a855f7

    float h = clamp(vUv.y + fold * 0.2, 0.0, 1.0);
    vec3 color = mix(green, emerald, smoothstep(0.3, 0.55, h));
    color = mix(color, violet, smoothstep(0.5, 0.8, h));
    color = mix(color, magenta, smoothstep(0.75, 0.98, h) * 0.7);

    vec3 aurora = color * glow;
    // Faint hot core, kept subtle for a translucent feel.
    aurora += vec3(0.85, 1.0, 0.95) * pow(clamp(glow - 0.5, 0.0, 1.0), 1.8) * 0.28;

    float alpha = clamp(glow * 0.8, 0.0, 0.6);
    gl_FragColor = vec4(aurora, alpha);
  }
`,iA=`
  uniform float uTime;
  uniform float uPixelRatio;
  attribute float aScale;
  attribute float aPhase;
  attribute float aTint;
  varying float vAlpha;
  varying float vTint;

  void main() {
    vTint = aTint;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    float twinkle = 0.55 + 0.45 * sin(uTime * (0.6 + aPhase * 1.4) + aPhase * 40.0);
    vAlpha = twinkle;
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = aScale * uPixelRatio * (34.0 / -mvPosition.z) * (0.7 + 0.3 * twinkle);
  }
`,rA=`
  precision mediump float;
  uniform float uIntensity;
  varying float vAlpha;
  varying float vTint;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    float core = smoothstep(0.5, 0.0, d);
    float glow = core * core;
    vec3 cool = vec3(0.72, 0.84, 1.0);
    vec3 warm = vec3(1.0, 0.93, 0.8);
    vec3 color = mix(cool, warm, vTint);
    gl_FragColor = vec4(color, glow * vAlpha * uIntensity);
  }
`;function sA(s){return new dr({vertexShader:tA,fragmentShader:nA,uniforms:{uTime:{value:0},uIntensity:{value:0},uSeed:{value:s}},transparent:!0,depthWrite:!1,depthTest:!1,fog:!1,blending:Pi,side:Ri})}function oA(s){const e=new fn;e.visible=!1;const t=[],r=[],o=[],l=4;for(let M=0;M<l;M+=1){const w=sA(M*.37+.11),x=48+M*6,S=new gs(190+M*24,x,1,1),L=new pn(S,w);L.position.set(Math.sin(M*2.1)*12,14+M*3,-22-M*2.6),L.rotation.z=(M-1.5)*.04,L.renderOrder=-20+M,e.add(L),t.push(L),r.push(x),o.push(w)}const u=420,f=new Float32Array(u*3),d=new Float32Array(u),h=new Float32Array(u),m=new Float32Array(u);for(let M=0;M<u;M+=1)f[M*3]=(Math.random()-.5)*200,f[M*3+1]=Math.random()*100-14,f[M*3+2]=-30-Math.random()*10,d[M]=.5+Math.pow(Math.random(),2.4)*2.1,h[M]=Math.random(),m[M]=Math.random();const _=new hn;_.setAttribute("position",new dn(f,3)),_.setAttribute("aScale",new dn(d,1)),_.setAttribute("aPhase",new dn(h,1)),_.setAttribute("aTint",new dn(m,1));const v=new dr({vertexShader:iA,fragmentShader:rA,uniforms:{uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio,2)},uIntensity:{value:0}},transparent:!0,depthWrite:!1,depthTest:!1,fog:!1,blending:Pi});o.push(v),e.add(new va(_,v)),s.add(e);const y=.62;return{update:(M,w,x)=>{const S=performance.now()/1e3;o.forEach(N=>{N.uniforms.uTime.value=S,N.uniforms.uIntensity.value=ln.damp(N.uniforms.uIntensity.value,w,3.2,M)}),e.visible=o[0].uniforms.uIntensity.value>.001;const L=Math.tan(ln.degToRad(x.fov/2));t.forEach((N,C)=>{const U=Math.max(x.position.z-N.position.z,10),E=L*U*(.55+C*.07);N.position.y=E-(y-.5)*r[C],N.position.x=Math.sin(S*.032+C*2.1)*(14+C*3),N.rotation.z=(C-1.5)*.04+Math.sin(S*.04+C)*.03})},dispose:()=>{t.forEach(M=>M.geometry.dispose()),_.dispose(),o.forEach(M=>M.dispose())}}}const A0=new Xe(10471656),aA=new Xe(4188320),ad=new Xe(6094788),lA="/fonts/helvetiker_bold.typeface.json",ld=["Kirya","top"],oo=13,vu=-.55,R0=2.4;function uA({weather:s}){const e=Vi.useRef(null),t=Vi.useRef(s);return t.current=s,Vi.useEffect(()=>{const r=e.current;if(!r)return;const o=r;let l=!1,u=0,f=0,d=0;const h=[],m=window.matchMedia("(prefers-reduced-motion: reduce)").matches,_={width:r.clientWidth||window.innerWidth,height:r.clientHeight||window.innerHeight},v=new zT({antialias:!0,alpha:!1});v.setPixelRatio(Math.min(window.devicePixelRatio,2)),v.setSize(_.width,_.height),v.toneMapping=rh,v.toneMappingExposure=1.15,v.outputColorSpace=si,r.appendChild(v.domElement);const y=new zy,M=new Xe(329483);y.background=M,y.fog=new Du(329483,45,95);const w=new mi(42,_.width/_.height,.1,200);w.position.set(0,0,36);let x=18;function S(j,Se){const ye=j/Math.max(Se,1),we=ye<1||j<768;if(w.aspect=ye,we){const Te=ln.degToRad(w.fov/2),it=Math.atan(Math.tan(Te)*ye),Ye=x/2+2.6,st=oo+Ye/Math.tan(it),Ge=(oo+3.2)/Math.tan(Te);w.position.z=Math.max(36,st,Ge)}else w.position.z=36;w.updateProjectionMatrix()}S(_.width,_.height);const L=new HS(2241348,1.2),N=new Qg(16777215,2.2),C=new Qg(4184319,2),U=new Qd(8191977,60,60,2);N.position.set(6,8,10),C.position.set(-8,4,-6),U.position.set(0,-6,8),y.add(L,N,C,U);const I=new fn;y.add(I);const E=[],b=[],$=XT(y),B=eA(y),H=oA(y),Z={sun:0,rain:0,wind:0,snow:0},ae=new gs(300,300),z=new _h({color:461586}),te=new pn(ae,z);te.position.z=-60,y.add(te);const ce=new Qd(aA,0,90,2);ce.position.set(0,26,-30),y.add(ce);const W={enabled:!1,glow:0},ee={x:0,y:0},Y={x:0,y:0};function Q(j,Se){const ye=Se===0,we=new Xe(ye?14214382:12111064),Te=new Xe(1713456),it=new fr({color:we,metalness:.92,roughness:.22,emissive:ye?4184319:8191977,emissiveIntensity:.05,transparent:!0}),Ye=new fr({color:Te,metalness:.85,roughness:.45,emissive:ye?4184319:8191977,emissiveIntensity:.03,transparent:!0}),st=[it,Ye],Ge=new fn,gt={text:j,group:Ge,materials:st,baseColor:we,currentFaceColor:we.clone(),currentSideColor:Te.clone(),floraGroup:new fn,floraMaterials:[],snowGroup:new fn,snowMaterials:[]};new kT().load(lA,yt=>{if(l)return;const At=new Ch(j,{font:yt,size:4.8,depth:1.2,curveSegments:10,bevelEnabled:!0,bevelThickness:.28,bevelSize:.22,bevelSegments:4});At.center(),At.computeBoundingBox();const be=At.boundingBox;if(!be)return;x=Math.max(x,be.max.x-be.min.x),S(o.clientWidth||window.innerWidth,o.clientHeight||window.innerHeight);const Ut=new pn(At,st);Ge.add(Ut),b.push(Ut);const Ke=document.createElement("canvas");Ke.width=Ke.height=128;const $e=Ke.getContext("2d");if($e){const ge=$e.createRadialGradient(64,64,0,64,64,64);ge.addColorStop(0,"rgba(63,216,255,0.5)"),ge.addColorStop(1,"rgba(63,216,255,0)"),$e.fillStyle=ge,$e.fillRect(0,0,128,128)}const D=new sv(Ke),T=new vh({map:D,color:ye?4184319:8191977,transparent:!0,opacity:.02,blending:Pi,depthWrite:!1}),re=new wu(T);re.scale.set(25,13,1),Ge.add(re);const Me=QT(Ut,be,ye);gt.floraGroup=Me.floraGroup,gt.floraMaterials=Me.floraMaterials,gt.snowGroup=Me.snowGroup,gt.snowMaterials=Me.snowMaterials,Ge.add(gt.snowGroup,gt.floraGroup)});const Bt=Se/ld.length*Math.PI*2;return Ge.position.set(0,Math.sin(Bt)*oo,Math.cos(Bt)*oo),I.add(Ge),gt}E.push(Q(ld[0],0)),E.push(Q(ld[1],1));function P(){const j=o.clientWidth||window.innerWidth,Se=o.clientHeight||window.innerHeight;v.setPixelRatio(Math.min(window.devicePixelRatio,2)),v.setSize(j,Se),S(j,Se)}window.addEventListener("resize",P),window.visualViewport?.addEventListener("resize",P),h.push(()=>{window.removeEventListener("resize",P),window.visualViewport?.removeEventListener("resize",P)});function J(j){const Se=o.clientWidth||window.innerWidth,ye=o.clientHeight||window.innerHeight;ee.x=j.clientX/Se*2-1,ee.y=j.clientY/ye*2-1}window.addEventListener("pointermove",J,{passive:!0}),h.push(()=>window.removeEventListener("pointermove",J));const _e=new VS,q=new X;let ne=Math.PI/2,xe=vu,ze=vu;const me={active:!1,pointerId:null,lastY:0,lastTime:0,velocity:0},Pe=v.domElement;Pe.style.touchAction="none";function Et(j){j.pointerType==="mouse"&&j.button!==0||(me.active=!0,me.pointerId=j.pointerId,me.lastY=j.clientY,me.lastTime=performance.now(),me.velocity=0,xe=0,Pe.setPointerCapture(j.pointerId),j.preventDefault())}function ut(j){if(!me.active||me.pointerId!==j.pointerId)return;const Se=performance.now(),ye=Math.max((Se-me.lastTime)/1e3,1/120),we=j.clientY-me.lastY;ne+=we*.009,I.rotation.x=ne,me.velocity=ln.clamp(we/ye*.006,-3.5,3.5),me.lastY=j.clientY,me.lastTime=Se,j.preventDefault()}function mt(j){if(!me.active||me.pointerId!==j.pointerId)return;me.active=!1,me.pointerId=null;const Se=Math.abs(me.velocity)>.12?me.velocity:vu;ze=Math.sign(Se)*Math.abs(vu),xe=ln.clamp(Se,-3.5,3.5),Pe.hasPointerCapture(j.pointerId)&&Pe.releasePointerCapture(j.pointerId),j.preventDefault()}Pe.addEventListener("pointerdown",Et),Pe.addEventListener("pointermove",ut),Pe.addEventListener("pointerup",mt),Pe.addEventListener("pointercancel",mt),h.push(()=>{Pe.removeEventListener("pointerdown",Et),Pe.removeEventListener("pointermove",ut),Pe.removeEventListener("pointerup",mt),Pe.removeEventListener("pointercancel",mt)});function xt(){u=requestAnimationFrame(xt);const j=Math.min(_e.getDelta(),.05),Se=_e.elapsedTime,ye=t.current,we=VT[ye],Te=1-Math.exp(-j*3.5);for(const st of Iv){const Ge=st===ye?1:0;Z[st]=ln.damp(Z[st],Ge,3.2,j)}qT($,Z,j,m,{meshes:b}),W.enabled=!0,W.glow=ln.damp(W.glow,Z.snow,2.8,j),W.glow<.003&&(W.enabled=!1);const it=B.update(j,Z.rain,m);H.update(j,Z.snow,w);const Ye=m?.5:.55+.45*Math.sin(_e.elapsedTime*.7)*Math.sin(_e.elapsedTime*.23+1.7);if(M.lerp(we.background,Te),it>.01){const st=it*Te*4;M.lerp(A0,Math.min(st,1)),z.color.lerp(A0,Math.min(st,1))}y.fog instanceof Du&&(y.fog.color.lerp(we.fog,Te),y.fog.near=ln.damp(y.fog.near,we.fogNear,3.2,j),y.fog.far=ln.damp(y.fog.far,we.fogFar,3.2,j)),z.color.lerp(we.background,Te),L.color.lerp(we.ambientColor,Te),L.intensity=ln.damp(L.intensity,we.ambientIntensity,3.2,j)+it*2.4,N.color.lerp(we.keyColor,Te),C.color.lerp(we.rimColor,Te),U.color.lerp(we.fillColor,Te),C.intensity=ln.damp(C.intensity,we.rimIntensity,3.2,j)+it*3.2,U.intensity=ln.damp(U.intensity,we.fillIntensity,3.2,j)+it*130,N.intensity=ln.damp(N.intensity,we.keyIntensity,3.2,j)+it*6.5,W.enabled&&(ce.intensity=34*Ye*Z.snow,L.intensity+=Ye*.7*Z.snow,C.intensity+=Ye*1.4*Z.snow),f=ln.damp(f,Z.sun,.18,j),d=ln.damp(d,Z.snow,.38,j),Y.x+=(ee.x-Y.x)*.05,Y.y+=(ee.y-Y.y)*.05,w.position.x=Y.x*4,w.position.y=-Y.y*2.5,w.lookAt(0,0,0),!m&&!me.active&&(xe=ln.damp(xe,ze,1.8,j),ne+=xe*j,I.rotation.x=ne);for(let st=0;st<E.length;st+=1){const Ge=E[st];Ge.group.getWorldPosition(q);const gt=ln.clamp((q.z+oo)/(oo*2),0,1),G=Math.pow(gt,8),Bt=.012+.988*Math.pow(gt,5),yt=1+.055*Math.sin(Se*R0)*G;if(Ge.group.quaternion.copy(I.quaternion).invert().multiply(w.quaternion),m||Ge.group.rotateZ(Math.sin(Se*2.1+st)*Z.wind*.035),Ge.group.scale.setScalar(yt),Ge.currentFaceColor.lerp(we.letterTint,Te),Ge.currentSideColor.lerp(we.letterTint,Te*.5),Ge.materials[0].color.copy(Ge.currentFaceColor),Ge.materials[1].color.copy(Ge.currentSideColor),Ge.materials[0].emissive.lerp(we.letterEmissive,Te),Ge.materials[1].emissive.lerp(we.letterEmissive,Te),W.glow>.003){const $e=W.glow*(.55+.45*Ye);Ge.materials[0].emissive.lerp(ad,$e*.4),Ge.materials[1].emissive.lerp(ad,$e*.55)}Ge.materials[0].roughness=ln.damp(Ge.materials[0].roughness,we.letterRoughness,4,j),Ge.materials[1].roughness=ln.damp(Ge.materials[1].roughness,we.letterRoughness+.18,4,j);const At=it*(1-gt),be=Math.min(1,Bt+At*.45);Ge.materials[0].opacity=be,Ge.materials[1].opacity=be;const Ut=.04+.7*G*(.5+.5*Math.sin(Se*R0));Ge.materials[0].emissiveIntensity=Ut+it*1.5,Ge.materials[1].emissiveIntensity=Ut*.45+it*1.2;const Ke=Ge.group.children.find($e=>$e instanceof wu);Ke&&(Ke.material.color.lerp(we.letterEmissive,Te),Ke.material.opacity=Bt*(.02+.8*G)+it*.3,W.glow>.003&&(Ke.material.color.lerp(ad,W.glow*.35),Ke.material.opacity+=W.glow*Ye*.12)),Ge.floraGroup.children.forEach($e=>{const D=$e.userData.delay??0,T=ln.clamp((f-D)/(1-D),0,1);$e.scale.setScalar(T)}),Ge.floraMaterials.forEach($e=>{$e.opacity=Bt*Z.sun*.9}),Ge.snowGroup.children.forEach($e=>{const D=$e.userData.delay??0,T=ln.clamp((d-D)/(1-D),0,1);$e.children.forEach(re=>{const Me=re.userData.baseScale;re.scale.set(Me.x*T,Me.y*T,Me.z*T)})}),Ge.snowMaterials.forEach($e=>{$e.opacity=Bt*d*.94})}v.render(y,w)}return xt(),h.push(()=>{cancelAnimationFrame(u),v.dispose(),y.traverse(j=>{(j instanceof pn||j instanceof wu||j instanceof Ra||j instanceof va||j instanceof iv)&&(j.geometry?.dispose?.(),(Array.isArray(j.material)?j.material:[j.material]).forEach(ye=>{ye?.dispose?.(),ye&&"map"in ye&&ye.map&&ye.map.dispose()}))}),v.domElement.parentElement===o&&o.removeChild(v.domElement)}),()=>{l=!0,h.forEach(j=>j())}},[]),pi.jsx("div",{ref:e,className:"kinetic-scene","aria-label":"3D kinetic typography: Kirya, top"})}const cA=[{mode:"sun",label:"Sun",Icon:Rx},{mode:"rain",label:"Rain",Icon:Tx},{mode:"wind",label:"Wind",Icon:Cx},{mode:"snow",label:"Snow",Icon:Ax}];function fA(){const[s,e]=Vi.useState(Iv[0]);return pi.jsxs("main",{className:"app-shell fixed inset-0 w-screen overflow-hidden bg-[#05070b]","aria-label":"3D kinetic typography with interactive weather",children:[pi.jsx(uA,{weather:s}),pi.jsx("h1",{className:"sr-only",children:"Kirya top"}),pi.jsxs("nav",{className:"weather-dock","aria-label":"Weather mode",children:[pi.jsx("span",{className:"weather-dock__label",children:"Atmosphere"}),pi.jsx("div",{className:"weather-dock__options",children:cA.map(({mode:t,label:r,Icon:o})=>pi.jsxs("button",{type:"button",className:`weather-dock__button weather-dock__button--${t}`,"data-active":s===t,"aria-pressed":s===t,onClick:()=>e(t),children:[pi.jsx(o,{size:15,strokeWidth:1.8,"aria-hidden":"true"}),pi.jsx("span",{children:r})]},t))})]})]})}Sx.createRoot(document.getElementById("root")).render(pi.jsx(Vi.StrictMode,{children:pi.jsx(fA,{})}));

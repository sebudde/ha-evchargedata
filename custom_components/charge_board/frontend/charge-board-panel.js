var Se=globalThis,Ae=Se.ShadowRoot&&(Se.ShadyCSS===void 0||Se.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,We=Symbol(),Ut=new WeakMap,ae=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==We)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(Ae&&t===void 0){let s=e!==void 0&&e.length===1;s&&(t=Ut.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&Ut.set(e,t))}return t}toString(){return this.cssText}},Vt=n=>new ae(typeof n=="string"?n:n+"",void 0,We),P=(n,...t)=>{let e=n.length===1?n[0]:t.reduce((s,r,i)=>s+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+n[i+1],n[0]);return new ae(e,n,We)},jt=(n,t)=>{if(Ae)n.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let s=document.createElement("style"),r=Se.litNonce;r!==void 0&&s.setAttribute("nonce",r),s.textContent=e.cssText,n.appendChild(s)}},qe=Ae?n=>n:n=>n instanceof CSSStyleSheet?(t=>{let e="";for(let s of t.cssRules)e+=s.cssText;return Vt(e)})(n):n;var{is:sr,defineProperty:rr,getOwnPropertyDescriptor:nr,getOwnPropertyNames:ir,getOwnPropertySymbols:or,getPrototypeOf:ar}=Object,Ee=globalThis,Wt=Ee.trustedTypes,lr=Wt?Wt.emptyScript:"",cr=Ee.reactiveElementPolyfillSupport,le=(n,t)=>n,Ze={toAttribute(n,t){switch(t){case Boolean:n=n?lr:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,t){let e=n;switch(t){case Boolean:e=n!==null;break;case Number:e=n===null?null:Number(n);break;case Object:case Array:try{e=JSON.parse(n)}catch{e=null}}return e}},Zt=(n,t)=>!sr(n,t),qt={attribute:!0,type:String,converter:Ze,reflect:!1,useDefault:!1,hasChanged:Zt};Symbol.metadata??=Symbol("metadata"),Ee.litPropertyMetadata??=new WeakMap;var D=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=qt){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let s=Symbol(),r=this.getPropertyDescriptor(t,s,e);r!==void 0&&rr(this.prototype,t,r)}}static getPropertyDescriptor(t,e,s){let{get:r,set:i}=nr(this.prototype,t)??{get(){return this[e]},set(o){this[e]=o}};return{get:r,set(o){let a=r?.call(this);i?.call(this,o),this.requestUpdate(t,a,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??qt}static _$Ei(){if(this.hasOwnProperty(le("elementProperties")))return;let t=ar(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(le("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(le("properties"))){let e=this.properties,s=[...ir(e),...or(e)];for(let r of s)this.createProperty(r,e[r])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[s,r]of e)this.elementProperties.set(s,r)}this._$Eh=new Map;for(let[e,s]of this.elementProperties){let r=this._$Eu(e,s);r!==void 0&&this._$Eh.set(r,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let s=new Set(t.flat(1/0).reverse());for(let r of s)e.unshift(qe(r))}else t!==void 0&&e.push(qe(t));return e}static _$Eu(t,e){let s=e.attribute;return s===!1?void 0:typeof s=="string"?s:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return jt(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){let s=this.constructor.elementProperties.get(t),r=this.constructor._$Eu(t,s);if(r!==void 0&&s.reflect===!0){let i=(s.converter?.toAttribute!==void 0?s.converter:Ze).toAttribute(e,s.type);this._$Em=t,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(t,e){let s=this.constructor,r=s._$Eh.get(t);if(r!==void 0&&this._$Em!==r){let i=s.getPropertyOptions(r),o=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:Ze;this._$Em=r;let a=o.fromAttribute(e,i.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(t,e,s,r=!1,i){if(t!==void 0){let o=this.constructor;if(r===!1&&(i=this[t]),s??=o.getPropertyOptions(t),!((s.hasChanged??Zt)(i,e)||s.useDefault&&s.reflect&&i===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,s))))return;this.C(t,e,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:r,wrapped:i},o){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),i!==!0||o!==void 0)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),r===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,i]of this._$Ep)this[r]=i;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[r,i]of s){let{wrapped:o}=i,a=this[r];o!==!0||this._$AL.has(r)||a===void 0||this.C(r,void 0,i,a)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(e)):this._$EM()}catch(s){throw t=!1,this._$EM(),s}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};D.elementStyles=[],D.shadowRootOptions={mode:"open"},D[le("elementProperties")]=new Map,D[le("finalized")]=new Map,cr?.({ReactiveElement:D}),(Ee.reactiveElementVersions??=[]).push("2.1.2");var tt=globalThis,Gt=n=>n,Ce=tt.trustedTypes,Yt=Ce?Ce.createPolicy("lit-html",{createHTML:n=>n}):void 0,ss="$lit$",I=`lit$${Math.random().toFixed(9).slice(2)}$`,rs="?"+I,hr=`<${rs}>`,Y=document,he=()=>Y.createComment(""),de=n=>n===null||typeof n!="object"&&typeof n!="function",st=Array.isArray,dr=n=>st(n)||typeof n?.[Symbol.iterator]=="function",Ge=`[ 	
\f\r]`,ce=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Xt=/-->/g,Jt=/>/g,Z=RegExp(`>|${Ge}(?:([^\\s"'>=/]+)(${Ge}*=${Ge}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Qt=/'/g,es=/"/g,ns=/^(?:script|style|textarea|title)$/i,rt=n=>(t,...e)=>({_$litType$:n,strings:t,values:e}),h=rt(1),K=rt(2),sn=rt(3),X=Symbol.for("lit-noChange"),m=Symbol.for("lit-nothing"),ts=new WeakMap,G=Y.createTreeWalker(Y,129);function is(n,t){if(!st(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return Yt!==void 0?Yt.createHTML(t):t}var ur=(n,t)=>{let e=n.length-1,s=[],r,i=t===2?"<svg>":t===3?"<math>":"",o=ce;for(let a=0;a<e;a++){let l=n[a],c,u,p=-1,d=0;for(;d<l.length&&(o.lastIndex=d,u=o.exec(l),u!==null);)d=o.lastIndex,o===ce?u[1]==="!--"?o=Xt:u[1]!==void 0?o=Jt:u[2]!==void 0?(ns.test(u[2])&&(r=RegExp("</"+u[2],"g")),o=Z):u[3]!==void 0&&(o=Z):o===Z?u[0]===">"?(o=r??ce,p=-1):u[1]===void 0?p=-2:(p=o.lastIndex-u[2].length,c=u[1],o=u[3]===void 0?Z:u[3]==='"'?es:Qt):o===es||o===Qt?o=Z:o===Xt||o===Jt?o=ce:(o=Z,r=void 0);let y=o===Z&&n[a+1].startsWith("/>")?" ":"";i+=o===ce?l+hr:p>=0?(s.push(c),l.slice(0,p)+ss+l.slice(p)+I+y):l+I+(p===-2?a:y)}return[is(n,i+(n[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),s]},ue=class n{constructor({strings:t,_$litType$:e},s){let r;this.parts=[];let i=0,o=0,a=t.length-1,l=this.parts,[c,u]=ur(t,e);if(this.el=n.createElement(c,s),G.currentNode=this.el.content,e===2||e===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(r=G.nextNode())!==null&&l.length<a;){if(r.nodeType===1){if(r.hasAttributes())for(let p of r.getAttributeNames())if(p.endsWith(ss)){let d=u[o++],y=r.getAttribute(p).split(I),$=/([.?@])?(.*)/.exec(d);l.push({type:1,index:i,name:$[2],strings:y,ctor:$[1]==="."?Xe:$[1]==="?"?Je:$[1]==="@"?Qe:ee}),r.removeAttribute(p)}else p.startsWith(I)&&(l.push({type:6,index:i}),r.removeAttribute(p));if(ns.test(r.tagName)){let p=r.textContent.split(I),d=p.length-1;if(d>0){r.textContent=Ce?Ce.emptyScript:"";for(let y=0;y<d;y++)r.append(p[y],he()),G.nextNode(),l.push({type:2,index:++i});r.append(p[d],he())}}}else if(r.nodeType===8)if(r.data===rs)l.push({type:2,index:i});else{let p=-1;for(;(p=r.data.indexOf(I,p+1))!==-1;)l.push({type:7,index:i}),p+=I.length-1}i++}}static createElement(t,e){let s=Y.createElement("template");return s.innerHTML=t,s}};function Q(n,t,e=n,s){if(t===X)return t;let r=s!==void 0?e._$Co?.[s]:e._$Cl,i=de(t)?void 0:t._$litDirective$;return r?.constructor!==i&&(r?._$AO?.(!1),i===void 0?r=void 0:(r=new i(n),r._$AT(n,e,s)),s!==void 0?(e._$Co??=[])[s]=r:e._$Cl=r),r!==void 0&&(t=Q(n,r._$AS(n,t.values),r,s)),t}var Ye=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:s}=this._$AD,r=(t?.creationScope??Y).importNode(e,!0);G.currentNode=r;let i=G.nextNode(),o=0,a=0,l=s[0];for(;l!==void 0;){if(o===l.index){let c;l.type===2?c=new pe(i,i.nextSibling,this,t):l.type===1?c=new l.ctor(i,l.name,l.strings,this,t):l.type===6&&(c=new et(i,this,t)),this._$AV.push(c),l=s[++a]}o!==l?.index&&(i=G.nextNode(),o++)}return G.currentNode=Y,r}p(t){let e=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}},pe=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,r){this.type=2,this._$AH=m,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Q(this,t,e),de(t)?t===m||t==null||t===""?(this._$AH!==m&&this._$AR(),this._$AH=m):t!==this._$AH&&t!==X&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):dr(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==m&&de(this._$AH)?this._$AA.nextSibling.data=t:this.T(Y.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:s}=t,r=typeof s=="number"?this._$AC(t):(s.el===void 0&&(s.el=ue.createElement(is(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===r)this._$AH.p(e);else{let i=new Ye(r,this),o=i.u(this.options);i.p(e),this.T(o),this._$AH=i}}_$AC(t){let e=ts.get(t.strings);return e===void 0&&ts.set(t.strings,e=new ue(t)),e}k(t){st(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,s,r=0;for(let i of t)r===e.length?e.push(s=new n(this.O(he()),this.O(he()),this,this.options)):s=e[r],s._$AI(i),r++;r<e.length&&(this._$AR(s&&s._$AB.nextSibling,r),e.length=r)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let s=Gt(t).nextSibling;Gt(t).remove(),t=s}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},ee=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,r,i){this.type=1,this._$AH=m,this._$AN=void 0,this.element=t,this.name=e,this._$AM=r,this.options=i,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=m}_$AI(t,e=this,s,r){let i=this.strings,o=!1;if(i===void 0)t=Q(this,t,e,0),o=!de(t)||t!==this._$AH&&t!==X,o&&(this._$AH=t);else{let a=t,l,c;for(t=i[0],l=0;l<i.length-1;l++)c=Q(this,a[s+l],e,l),c===X&&(c=this._$AH[l]),o||=!de(c)||c!==this._$AH[l],c===m?t=m:t!==m&&(t+=(c??"")+i[l+1]),this._$AH[l]=c}o&&!r&&this.j(t)}j(t){t===m?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},Xe=class extends ee{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===m?void 0:t}},Je=class extends ee{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==m)}},Qe=class extends ee{constructor(t,e,s,r,i){super(t,e,s,r,i),this.type=5}_$AI(t,e=this){if((t=Q(this,t,e,0)??m)===X)return;let s=this._$AH,r=t===m&&s!==m||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,i=t!==m&&(s===m||r);r&&this.element.removeEventListener(this.name,this,s),i&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},et=class{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){Q(this,t)}};var pr=tt.litHtmlPolyfillSupport;pr?.(ue,pe),(tt.litHtmlVersions??=[]).push("3.3.3");var os=(n,t,e)=>{let s=e?.renderBefore??t,r=s._$litPart$;if(r===void 0){let i=e?.renderBefore??null;s._$litPart$=r=new pe(t.insertBefore(he(),i),i,void 0,e??{})}return r._$AI(n),r};var nt=globalThis,S=class extends D{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=os(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return X}};S._$litElement$=!0,S.finalized=!0,nt.litElementHydrateSupport?.({LitElement:S});var gr=nt.litElementPolyfillSupport;gr?.({LitElement:S});(nt.litElementVersions??=[]).push("4.2.2");var O=(n,t,e={})=>n.connection.sendMessagePromise({type:`charge_board/${t}`,...e}),U=n=>O(n,"overview"),te=(n,t={})=>O(n,"sessions",{...t}),as=(n,t)=>O(n,"session",{session_id:t}),ls=(n,t,e)=>O(n,"set_vehicle",{session_id:t,vehicle_id:e}),cs=(n,t)=>O(n,"delete",{session_id:t}),it=(n,t,e)=>O(n,"merge",{session_id:t,other_id:e}),hs=(n,t,e)=>O(n,"split",{session_id:t,at:e}),ds=(n,t,e)=>O(n,"stats",{year:t,...e&&{vehicle_id:e}}),us=(n,t)=>O(n,"vehicle",{vehicle_id:t});async function ps(n,t,e,s){return((await n.connection.sendMessagePromise({type:"recorder/statistics_during_period",start_time:new Date(e*1e3).toISOString(),end_time:new Date(s*1e3).toISOString(),statistic_ids:[t],period:"hour",types:["mean"]}))[t]??[]).filter(i=>i.mean!=null).map(i=>({t:(typeof i.start=="number"?i.start:Date.parse(i.start))/1e3,v:i.mean}))}var gs=(n,t)=>n.connection.subscribeMessage(t,{type:"charge_board/subscribe"});var mr={title:"EVChargeData",tab_overview:"Aper\xE7u",tab_sessions:"Sessions",loading:"Chargement\u2026",error:"Impossible de charger les donn\xE9es",not_loaded:"EVChargeData n'est pas charg\xE9",no_chargers:"Aucun chargeur configur\xE9. Ajoutez-en un dans les param\xE8tres de l'int\xE9gration EVChargeData.",charging:"En charge",plugged:"Branch\xE9",free:"Libre",power:"puissance",session:"session",cost:"co\xFBt",end:"fin estim\xE9e",end_short:"fin {time}",plugged_since:"Branch\xE9e depuis {time}",charging_since:"en charge depuis {time}",charge_started:"d\xE9but de charge {time}",off_peak:"{share} heures creuses",last_session:"Derni\xE8re session : {summary}",plug_tonight:"Brancher ce soir",no_need:"Pas besoin",plugged_badge:"Branch\xE9e",charging_badge:"En charge",recharge_to:"Recharge jusqu'\xE0 {target} : ~{energy} \xB7 ~{cost}",battery_full:"Batterie pleine",no_session:"Aucune session enregistr\xE9e",no_vehicle:"aucun v\xE9hicule",menu:"Menu",close:"Fermer",all_vehicles:"Tous les v\xE9hicules",all_chargers:"Tous les chargeurs",month:"Mois",sessions_count:"{n} sessions",off_peak_short:"{share} HC",col_start:"D\xE9but",col_end:"Fin",col_vehicle:"V\xE9hicule",col_battery:"Batterie",col_kwh:"kWh",col_duration:"Dur\xE9e de charge",col_cost:"Co\xFBt",edited:"modifi\xE9e",estimated_note:"* co\xFBt estim\xE9",unpriced_note:"\u2265 : {n} session(s) sans prix",no_sessions:"Aucune session pour ces filtres",back:"Retour",session_of:"Session du {day}",energy:"\xE9nergie",battery:"batterie",average:"moyenne",chart_hint:"Touchez le graphique pour choisir o\xF9 couper la session.",plugged_at:"Branch\xE9e",charge:"Charge",unplugged_at:"D\xE9branch\xE9e",off_peak_slice:"Heures creuses",peak_slice:"Heures pleines",base:"Base",price_slice:"{price} /kWh",unknown_price:"Prix inconnu",charging_time:"Temps de charge",plugged_time:"{time} branch\xE9e",vehicle:"V\xE9hicule",delete:"Supprimer",merge_prev:"Fusionner avec la pr\xE9c\xE9dente",merge_next:"Fusionner avec la suivante",split:"Couper",confirm_delete:"Supprimer d\xE9finitivement cette session ?",confirm_split:"Couper la session \xE0 {time} ?",confirm:"Confirmer",cancel:"Annuler",in_progress_note:"Session en cours : corrections impossibles.",err_invalid:"Correction refus\xE9e : op\xE9ration invalide pour cette session.",err_in_progress:"Correction refus\xE9e : la session est encore en cours.",err_not_found:"Cette session n'existe plus.",tab_vehicles:"V\xE9hicules",tab_stats:"Statistiques",year:"Ann\xE9e",current_month:"{month} (en cours)",vs_prev:"vs mois pr\xE9c\xE9dent",last_30_days:"30 derniers jours",vs_prev_30:"vs 30 jours pr\xE9c\xE9dents",sessions_n:"{n} sessions",off_peak_label:"heures creuses",per_100km:"aux 100 km",km_n:"{km} km",vs_petrol:"vs essence",petrol_ref:"{l100} L/100 \xB7 {price}/L",cost_by_month:"Co\xFBt par mois",col_month:"Mois",col_sessions:"Sessions",col_hc:"HC",col_km:"km",col_per_100:"\u20AC/100 km",col_vs_petrol:"vs essence",col_kwh_100:"kWh/100 km",total_year:"Total {year}",km_note:"* km partiels : le compteur n'est suivi que depuis une partie du mois.",stats_settings_note:"Kilom\xE9trage et consommation essence de r\xE9f\xE9rence dans la fiche du v\xE9hicule ; prix de l'essence et prix de remboursement dans les options de EVChargeData.",no_vehicles:"Aucun v\xE9hicule configur\xE9.",battery_now:"batterie",target_n:"objectif {n} %",consumption_30d:"aux 100 km (30 j)",odometer:"compteur",autonomy:"autonomie estim\xE9e",battery_30d:"Batterie sur 30 jours",recharges:"recharges",consumption_by_month:"Consommation par mois (\xE9nergie recharg\xE9e \xF7 km)",consumption_since:"Depuis la derni\xE8re recharge : {value} kWh/100 km (c\xF4t\xE9 batterie)",configuration:"Configuration",edit:"Modifier",cfg_soc_entity:"Batterie",cfg_target:"Objectif",cfg_odometer_entity:"Kilom\xE9trage",cfg_fuel_price:"Prix de l'essence",cfg_fuel_l100:"Essence de r\xE9f\xE9rence",cfg_capacity:"Capacit\xE9",target_vehicle:"fix\xE9 par le v\xE9hicule",target_home:"maison : EVChargeData coupe la charge",cut_ignored:"Objectif maison sans effet : aucun chargeur n'a \xE0 la fois une entit\xE9 de branchement et un interrupteur.",fixed_value:"valeur fixe",col_reimbursement:"Remboursement",col_export:"Export",export_reimbursement:"PDF employeur",export_cost:"PDF propri\xE9taire",pdf_title_reimbursement:"Remboursement de la recharge",pdf_title_cost:"Relev\xE9 de la recharge",pdf_name:"Nom",pdf_plate:"Immatriculation",pdf_vehicle:"V\xE9hicule",pdf_charger:"Chargeur",pdf_period:"P\xE9riode",pdf_rate:"Taux de remboursement",pdf_rate_value:"{price} par kWh",pdf_created:"\xC9tabli le",col_nr:"N\xB0",col_price:"Prix/kWh",col_amount:"Montant",pdf_total:"Total",pdf_note_reimbursement:"Montant par session : \xE9nergie recharg\xE9e \xD7 taux de remboursement. \xC9nergie mesur\xE9e au chargeur.",pdf_note_cost:"Co\xFBt au prix de l'\xE9lectricit\xE9 en vigueur pendant la recharge ; prix/kWh moyen de chaque session.",pdf_unpriced:"{n} session(s) sans prix, non comprise(s) dans le total.",pdf_page:"Page {n} sur {total}",pdf_no_sessions:"Aucune session ce mois-ci.",pdf_signature:"Signature",pdf_payment:"Virement",pdf_payment_reference:"Recharge {month}",pdf_payee:"B\xE9n\xE9ficiaire",pdf_iban:"IBAN",pdf_bic:"BIC",pdf_reference:"R\xE9f\xE9rence",pdf_qr_hint:"Scanner avec l'application bancaire (QR code de virement EPC).",pdf_qr_caption:"QR code de virement (EPC)",transfer:"Virement",export_failed:"Impossible de cr\xE9er le PDF."},_r={title:"EVChargeData",tab_overview:"Overview",tab_sessions:"Sessions",loading:"Loading\u2026",error:"Could not load the data",not_loaded:"EVChargeData is not loaded",no_chargers:"No charger configured. Add one in the EVChargeData integration settings.",charging:"Charging",plugged:"Plugged in",free:"Free",power:"power",session:"session",cost:"cost",end:"estimated end",end_short:"end {time}",plugged_since:"Plugged in since {time}",charging_since:"charging since {time}",charge_started:"charge started {time}",off_peak:"{share} off-peak",last_session:"Last session: {summary}",plug_tonight:"Plug in tonight",no_need:"No need",plugged_badge:"Plugged in",charging_badge:"Charging",recharge_to:"Charge to {target}: ~{energy} \xB7 ~{cost}",battery_full:"Battery full",no_session:"No session recorded",no_vehicle:"no vehicle",menu:"Menu",close:"Close",all_vehicles:"All vehicles",all_chargers:"All chargers",month:"Month",sessions_count:"{n} sessions",off_peak_short:"{share} off-peak",col_start:"Start",col_end:"End",col_vehicle:"Vehicle",col_battery:"Battery",col_kwh:"kWh",col_duration:"Charging time",col_cost:"Cost",edited:"edited",estimated_note:"* estimated cost",unpriced_note:"\u2265: {n} session(s) without a price",no_sessions:"No session for these filters",back:"Back",session_of:"Session of {day}",energy:"energy",battery:"battery",average:"average",chart_hint:"Tap the chart to choose where to split the session.",plugged_at:"Plugged in",charge:"Charge",unplugged_at:"Unplugged",off_peak_slice:"Off-peak",peak_slice:"Peak",base:"Base",price_slice:"{price} /kWh",unknown_price:"Unknown price",charging_time:"Charging time",plugged_time:"{time} plugged in",vehicle:"Vehicle",delete:"Delete",merge_prev:"Merge with previous",merge_next:"Merge with next",split:"Split",confirm_delete:"Delete this session permanently?",confirm_split:"Split the session at {time}?",confirm:"Confirm",cancel:"Cancel",in_progress_note:"Session in progress: no corrections.",err_invalid:"Correction refused: invalid operation for this session.",err_in_progress:"Correction refused: the session is still in progress.",err_not_found:"This session no longer exists.",tab_vehicles:"Vehicles",tab_stats:"Statistics",year:"Year",current_month:"{month} (in progress)",vs_prev:"vs previous month",last_30_days:"Last 30 days",vs_prev_30:"vs previous 30 days",sessions_n:"{n} sessions",off_peak_label:"off-peak",per_100km:"per 100 km",km_n:"{km} km",vs_petrol:"vs petrol",petrol_ref:"{l100} L/100 \xB7 {price}/L",cost_by_month:"Cost per month",col_month:"Month",col_sessions:"Sessions",col_hc:"Off-peak",col_km:"km",col_per_100:"/100 km",col_vs_petrol:"vs petrol",col_kwh_100:"kWh/100 km",total_year:"Total {year}",km_note:"* partial km: the odometer is tracked for part of the month only.",stats_settings_note:"Odometer and reference petrol consumption in the vehicle settings; petrol price and reimbursement price in the EVChargeData options.",no_vehicles:"No vehicle configured.",battery_now:"battery",target_n:"target {n}%",consumption_30d:"per 100 km (30 d)",odometer:"odometer",autonomy:"estimated range",battery_30d:"Battery over 30 days",recharges:"charges",consumption_by_month:"Consumption per month (energy charged \xF7 km)",consumption_since:"Since the last charge: {value} kWh/100 km (battery side)",configuration:"Settings",edit:"Edit",cfg_soc_entity:"Battery",cfg_target:"Target",cfg_odometer_entity:"Odometer",cfg_fuel_price:"Petrol price",cfg_fuel_l100:"Reference petrol car",cfg_capacity:"Capacity",target_vehicle:"set by the vehicle",target_home:"home: EVChargeData stops the charge",cut_ignored:"Home target has no effect: no charger has both a plug entity and a switch.",fixed_value:"fixed value",col_reimbursement:"Reimbursement",col_export:"Export",export_reimbursement:"Employer PDF",export_cost:"Landlord PDF",pdf_title_reimbursement:"Charging reimbursement",pdf_title_cost:"Charging cost statement",pdf_name:"Name",pdf_plate:"License plate",pdf_vehicle:"Vehicle",pdf_charger:"Charger",pdf_period:"Period",pdf_rate:"Reimbursement rate",pdf_rate_value:"{price} per kWh",pdf_created:"Created on",col_nr:"No.",col_price:"Price/kWh",col_amount:"Amount",pdf_total:"Total",pdf_note_reimbursement:"Amount per session: energy charged \xD7 reimbursement rate. Energy measured at the charger.",pdf_note_cost:"Cost at the electricity price in force while charging; price/kWh is each session's average.",pdf_unpriced:"{n} session(s) without a price, not included in the total.",pdf_page:"Page {n} of {total}",pdf_no_sessions:"No sessions this month.",pdf_signature:"Signature",pdf_payment:"Bank transfer",pdf_payment_reference:"EV charging {month}",pdf_payee:"Payee",pdf_iban:"IBAN",pdf_bic:"BIC",pdf_reference:"Reference",pdf_qr_hint:"Scan with your banking app (EPC payment QR code).",pdf_qr_caption:"Payment QR code (EPC)",transfer:"Transfer",export_failed:"Could not create the PDF."},fr={title:"EVChargeData",tab_overview:"\xDCbersicht",tab_sessions:"Ladevorg\xE4nge",loading:"Wird geladen\u2026",error:"Daten konnten nicht geladen werden",not_loaded:"EVChargeData ist nicht geladen",no_chargers:"Kein Ladepunkt eingerichtet. F\xFCge einen in den Einstellungen der Integration EVChargeData hinzu.",charging:"L\xE4dt",plugged:"Eingesteckt",free:"Frei",power:"Leistung",session:"Ladevorgang",cost:"Kosten",end:"voraussichtliches Ende",end_short:"Ende {time}",plugged_since:"Eingesteckt seit {time}",charging_since:"l\xE4dt seit {time}",charge_started:"Ladebeginn {time}",off_peak:"{share} Nebenzeit",last_session:"Letzter Ladevorgang: {summary}",no_session:"Kein Ladevorgang aufgezeichnet",no_vehicle:"kein Fahrzeug",menu:"Men\xFC",close:"Schlie\xDFen",all_vehicles:"Alle Fahrzeuge",all_chargers:"Alle Ladepunkte",month:"Monat",sessions_count:"{n} Ladevorg\xE4nge",off_peak_short:"{share} NT",col_start:"Beginn",col_end:"Ende",col_vehicle:"Fahrzeug",col_battery:"Akku",col_kwh:"kWh",col_duration:"Ladedauer",col_cost:"Kosten",edited:"bearbeitet",estimated_note:"* gesch\xE4tzte Kosten",unpriced_note:"\u2265: {n} Ladevorgang/-vorg\xE4nge ohne Preis",no_sessions:"Keine Ladevorg\xE4nge f\xFCr diese Filter",back:"Zur\xFCck",session_of:"Ladevorgang vom {day}",energy:"Energie",battery:"Akku",average:"Durchschnitt",chart_hint:"Tippe in die Grafik, um zu w\xE4hlen, wo der Ladevorgang geteilt wird.",plugged_at:"Eingesteckt",charge:"Laden",unplugged_at:"Ausgesteckt",off_peak_slice:"Nebenzeit",peak_slice:"Hauptzeit",base:"Einheitstarif",price_slice:"{price} /kWh",unknown_price:"Preis unbekannt",charging_time:"Ladedauer",plugged_time:"{time} eingesteckt",vehicle:"Fahrzeug",delete:"L\xF6schen",merge_prev:"Mit vorherigem zusammenf\xFChren",merge_next:"Mit n\xE4chstem zusammenf\xFChren",split:"Teilen",confirm_delete:"Diesen Ladevorgang endg\xFCltig l\xF6schen?",confirm_split:"Ladevorgang um {time} teilen?",confirm:"Best\xE4tigen",cancel:"Abbrechen",in_progress_note:"Ladevorgang l\xE4uft: keine Korrekturen m\xF6glich.",err_invalid:"Korrektur abgelehnt: f\xFCr diesen Ladevorgang nicht m\xF6glich.",err_in_progress:"Korrektur abgelehnt: Der Ladevorgang l\xE4uft noch.",err_not_found:"Diesen Ladevorgang gibt es nicht mehr.",tab_vehicles:"Fahrzeuge",tab_stats:"Statistik",year:"Jahr",current_month:"{month} (laufend)",vs_prev:"gg\xFC. Vormonat",last_30_days:"Letzte 30 Tage",vs_prev_30:"gg\xFC. den 30 Tagen davor",sessions_n:"{n} Ladevorg\xE4nge",off_peak_label:"Nebenzeit",per_100km:"pro 100 km",km_n:"{km} km",vs_petrol:"gg\xFC. Benziner",petrol_ref:"{l100} L/100 \xB7 {price}/L",cost_by_month:"Kosten pro Monat",col_month:"Monat",col_sessions:"Ladevorg\xE4nge",col_hc:"Nebenzeit",col_km:"km",col_per_100:"/100 km",col_vs_petrol:"gg\xFC. Benziner",col_kwh_100:"kWh/100 km",total_year:"Summe {year}",km_note:"* km unvollst\xE4ndig: Der Kilometerstand wird erst seit einem Teil des Monats erfasst.",stats_settings_note:"Kilometerstand und Vergleichsverbrauch in den Fahrzeugeinstellungen; Benzinpreis und Erstattungspreis in den Optionen von EVChargeData.",no_vehicles:"Kein Fahrzeug eingerichtet.",battery_now:"Akku",target_n:"Ziel {n} %",consumption_30d:"pro 100 km (30 T.)",odometer:"Kilometerstand",autonomy:"gesch\xE4tzte Reichweite",battery_30d:"Akku \xFCber 30 Tage",recharges:"Ladevorg\xE4nge",consumption_by_month:"Verbrauch pro Monat (geladene Energie \xF7 km)",consumption_since:"Seit dem letzten Laden: {value} kWh/100 km (akkuseitig)",configuration:"Einstellungen",edit:"Bearbeiten",cfg_soc_entity:"Akku",cfg_target:"Ziel",cfg_odometer_entity:"Kilometerstand",cfg_fuel_price:"Benzinpreis",cfg_fuel_l100:"Vergleichs-Benziner",cfg_capacity:"Kapazit\xE4t",target_vehicle:"vom Fahrzeug festgelegt",target_home:"Zuhause: EVChargeData stoppt das Laden",cut_ignored:"Ziel \u201EZuhause\u201C ohne Wirkung: Kein Ladepunkt hat sowohl eine Stecker-Entit\xE4t als auch einen Schalter.",fixed_value:"fester Wert",plug_tonight:"Heute Abend anstecken",no_need:"Nicht n\xF6tig",plugged_badge:"Eingesteckt",charging_badge:"L\xE4dt",recharge_to:"Laden bis {target}: ~{energy} \xB7 ~{cost}",battery_full:"Akku voll",col_reimbursement:"Erstattung",col_export:"Export",export_reimbursement:"PDF Arbeitgeber",export_cost:"PDF Vermieter",pdf_title_reimbursement:"Ladestrom-Erstattung",pdf_title_cost:"Ladestrom-Abrechnung",pdf_name:"Name",pdf_plate:"Kennzeichen",pdf_vehicle:"Fahrzeug",pdf_charger:"Ladepunkt",pdf_period:"Zeitraum",pdf_rate:"Erstattungssatz",pdf_rate_value:"{price} pro kWh",pdf_created:"Erstellt am",col_nr:"Nr.",col_price:"Preis/kWh",col_amount:"Betrag",pdf_total:"Summe",pdf_note_reimbursement:"Betrag je Ladevorgang: geladene Energie \xD7 Erstattungssatz. Energie gemessen am Ladepunkt.",pdf_note_cost:"Kosten nach dem beim Laden g\xFCltigen Strompreis; Preis/kWh als Durchschnitt je Ladevorgang.",pdf_unpriced:"{n} Ladevorgang/-vorg\xE4nge ohne Preis, nicht in der Summe enthalten.",pdf_page:"Seite {n} von {total}",pdf_no_sessions:"Keine Ladevorg\xE4nge in diesem Monat.",pdf_signature:"Unterschrift",pdf_payment:"\xDCberweisung",pdf_payment_reference:"Ladestrom {month}",pdf_payee:"Empf\xE4nger",pdf_iban:"IBAN",pdf_bic:"BIC",pdf_reference:"Verwendungszweck",pdf_qr_hint:"Mit der Banking-App scannen (GiroCode).",pdf_qr_caption:"GiroCode zur \xDCberweisung",transfer:"\xDCberweisen",export_failed:"PDF konnte nicht erstellt werden."},br={fr:mr,en:_r,de:fr},E=n=>n.language?.startsWith("fr")?"fr":n.language?.startsWith("de")?"de":"en",k=n=>n.locale?.language??n.language??"en";function C(n,t,e={}){return br[n][t].replace(/\{(\w+)\}/g,(s,r)=>e[r]??"")}function R(n){let t=n?.code;return t==="not_loaded"?"not_loaded":t==="invalid"||t==="in_progress"||t==="not_found"?`err_${t}`:"error"}var vr={bleu:{hc:"#88c2e3",hp:"#1999e2",rank:0},blanc:{hc:"#8f8f8f",hp:"#e0e0e0",rank:1},rouge:{hc:"#e38888",hp:"#e42323",rank:2}},yr={blue:"bleu",white:"blanc",red:"rouge"},ot=n=>{let t=n.lastIndexOf("|");return{day:n.slice(0,t),part:n.slice(t+1)}},ms=n=>vr[yr[n.toLowerCase()]??n.toLowerCase()];function $r(n){let t=0;for(let e of n)t=(t*31+e.charCodeAt(0))%360;return t}function at(n){let{day:t,part:e}=ot(n);if(!t)return e==="hc"?"var(--info-color, #3b82f6)":e==="hp"?"var(--warning-color, #f59e0b)":"var(--primary-color, #03a9f4)";let s=ms(t);return s?e==="hc"?s.hc:s.hp:`hsl(${$r(t)} 60% ${e==="hc"?70:42}%)`}function Pe(n){let t=e=>{let{day:s,part:r}=ot(e),i=s?ms(s):void 0;return[i?i.rank:s?3:4,s,r==="hc"?0:r==="hp"?1:2]};return[...n].sort((e,s)=>{let[r,i,o]=t(e),[a,l,c]=t(s);return r-a||i.localeCompare(l)||o-c})}function Me(n,t){let{day:e,part:s}=ot(n);return e?s?`${e} ${s.toUpperCase()}`:e:t(s==="hc"?"off_peak_slice":s==="hp"?"peak_slice":"base")}var lt=n=>n.replace(/[  ]/g," "),_s=(n,t,e)=>lt(n.toLocaleString(t,{minimumFractionDigits:e,maximumFractionDigits:e}));function L(n,t){return n==null?"\u2014":`${_s(n,t,1)} kWh`}function se(n,t){return n==null?"\u2014":`${_s(n/1e3,t,1)} kW`}function x(n,t,e){return n==null?"\u2014":lt(new Intl.NumberFormat(e,{style:"currency",currency:t}).format(n))}function ge(n,t){let e=Math.round(n/60),s=Math.floor(e/60),r=e%60;if(s===0)return`${r} min`;let i=String(r).padStart(2,"0");return t==="fr"?`${s} h ${i}`:`${s} h ${i} min`}function re(n,t){if(n==null&&t==null)return"\u2014";let e=s=>s==null?"\u2014":String(Math.round(s));return`${e(n)} \u2192 ${e(t)} %`}function j(n,t){return lt(n.toLocaleString(t,{style:"percent",maximumFractionDigits:0}))}var Le=(n,t,e,s)=>new Intl.DateTimeFormat(t,{timeZone:e,...s}).format(new Date(n*1e3));function F(n,t,e){return Le(n,t,e,{hour:"2-digit",minute:"2-digit"})}function V(n,t,e){return Le(n,t,e,{day:"2-digit",month:"2-digit"})}function me(n,t,e,s=Date.now()/1e3){let r=F(n,t,e),i=V(n,t,e);return i===V(s,t,e)?r:`${i} ${r}`}function Re(n,t,e){return`${Le(n,t,e,{weekday:"short"})} ${V(n,t,e)} ${F(n,t,e)}`}function _e(n,t){return Le(n,"en-CA",t,{year:"numeric",month:"2-digit"})}function fs(n,t){return`${n<0?"\u25BC":"\u25B2"} ${j(Math.abs(n),t)}`}function bs(n,t){return n.plugged_on?t==="charging"?"charging_badge":"plugged_badge":n.to_plug===!0?"plug_tonight":n.to_plug===!1?"no_need":null}var fe={charging:"var(--success-color, #43a047)",plugged:"var(--info-color, #039be5)",free:"var(--disabled-text-color, #9e9e9e)"},xr={plug_tonight:"var(--warning-color, #ffa600)",no_need:"var(--success-color, #43a047)",plugged_badge:fe.plugged,charging_badge:fe.charging},ct=class extends S{constructor(){super(...arguments);this.version=0;this._req=0}static{this.properties={hass:{attribute:!1},version:{type:Number},_data:{state:!0},_error:{state:!0},_open:{state:!0}}}updated(e){e.has("version")&&this.hass&&this._fetch(),e.has("_open")&&this._open&&this.renderRoot.querySelector("dialog")?.showModal()}async _fetch(){let e=++this._req;try{let s=await U(this.hass);if(e!==this._req)return;this._data=s,this._error=void 0}catch(s){e===this._req&&(this._error=R(s))}}_t(e,s){return C(E(this.hass),e,s)}render(){if(this._error)return h`<p class="message">${this._t(this._error)}</p>`;if(!this._data)return h`<p class="message">${this._t("loading")}</p>`;let{chargers:e,style:s,vehicles:r}=this._data;if(!e.length)return h`<p class="message">${this._t("no_chargers")}</p>`;let i=h`${r.map(a=>this._vehicle(a))}`;if(s!=="compact")return h`<div class="grid">${i}${e.map(a=>this._card(a))}</div>`;let o=e.find(a=>a.id===this._open);return h`
      <div class="grid">${i}</div>
      <div class="grid compact">${e.map(a=>this._tile(a))}</div>
      ${o?h`<dialog @close=${()=>this._open=void 0} @click=${this._backdropClose}>
            <div class="dialog-bar">
              <button aria-label=${this._t("close")} @click=${this._close}>×</button>
            </div>
            ${this._card(o)}
          </dialog>`:m}
    `}_backdropClose(e){e.target===e.currentTarget&&this._close()}_close(){this.renderRoot.querySelector("dialog")?.close()}get _fmt(){let e=k(this.hass),s=this.hass.config.time_zone;return{locale:e,when:r=>me(r,e,s),time:r=>F(r,e,s),day:r=>V(r,e,s),cost:r=>x(r,this._data.currency,e)}}_vehicle(e){let s=this._fmt,r=this._data.chargers.find(l=>l.id===e.plugged_on),i=bs(e,r?.state),o=[e.soc==null?"\u2014":`${Math.round(e.soc)} %`,e.autonomy_km==null?null:`~${Math.round(e.autonomy_km)} km`].filter(Boolean),a=null;if(e.energy_kwh===0)a=this._t("battery_full");else if(e.cost!=null&&e.energy_kwh!=null&&e.target!=null){let l=e.band&&e.band!=="|"?Me(e.band,c=>this._t(c)):null;a=this._t("recharge_to",{target:`${Math.round(e.target)} %`,energy:L(e.energy_kwh,s.locale),cost:s.cost(e.cost)}),l&&(a+=` (${l})`)}return h`
      <ha-card class="card" style="--state:${i?xr[i]:fe.free}">
        <div class="head">
          <span class="name"><ha-icon icon="mdi:car-electric"></ha-icon>${e.name}</span>
          ${i?h`<span class="state">${this._t(i)}</span>`:m}
        </div>
        ${e.soc==null?m:h`<div class="bar"><div style="width:${Math.min(100,Math.max(0,e.soc))}%"></div></div>`}
        <div class="level">${o.join(" \xB7 ")}</div>
        ${a?h`<div class="muted">${a}</div>`:m}
      </ha-card>
    `}_stateLabel(e){return this._t(e.state)}_idle(e){return e.state==="free"&&!e.session}_card(e){let s=this._fmt,r=e.session,i=e.vehicle?.soc??null,o=r?[r.plugged_at!=null?this._t("plugged_since",{time:s.when(r.plugged_at)}):null,r.charge_start!=null?this._t(e.state==="charging"?"charging_since":"charge_started",{time:s.when(r.charge_start)}):null,r.has_off_peak_source&&r.energy_kwh>0?this._t("off_peak",{share:j(r.off_peak.kwh/r.energy_kwh,s.locale)}):null].filter(Boolean):[];return h`
      <ha-card class="card" style="--state:${fe[e.state]}">
        <div class="head">
          <span class="name"><ha-icon icon="mdi:ev-station"></ha-icon>${e.name}</span>
          <span class="state">${this._stateLabel(e)}</span>
        </div>
        ${this._idle(e)?h`<div class="muted">${this._lastSession(e)}</div>`:h`
              <div class="vehicle">
                <ha-icon icon="mdi:car-electric"></ha-icon>
                <b>${e.vehicle?.name??"\u2014"}</b> ·
                ${i==null?"\u2014":re(i,e.vehicle?.target)}
              </div>
              ${i==null?m:h`<div class="bar"><div style="width:${Math.min(100,Math.max(0,i))}%"></div></div>`}
              <div class="stats">
                ${this._stat(se(e.power_w,s.locale),"power")}
                ${this._stat(L(r?.energy_kwh,s.locale),"session")}
                ${this._stat(s.cost(r?.cost),"cost")}
                ${e.estimated_end==null?m:this._stat(s.time(e.estimated_end),"end")}
              </div>
              ${o.length?h`<div class="muted">${o.join(" \xB7 ")}</div>`:m}
            `}
      </ha-card>
    `}_stat(e,s){return h`<div><div class="value">${e}</div><div class="muted">${this._t(s)}</div></div>`}_lastSession(e){let s=e.last_session;if(!s)return this._t("no_session");let r=this._fmt,i=s.charge_start??s.plugged_at,o=[s.vehicle_name??"\u2014",i!=null?r.day(i):null,L(s.energy_kwh,r.locale),r.cost(s.cost)].filter(Boolean);return this._t("last_session",{summary:o.join(" \xB7 ")})}_tile(e){let s=this._fmt,r=this._idle(e)?null:e.vehicle?.soc??null,i=r==null?"0":String(Math.min(100,Math.max(0,r))),o=this._idle(e)?this._t("free").toLowerCase():r==null?"\u2014":`${Math.round(r)} %`,a=[se(e.power_w,s.locale),s.cost(e.session?.cost),e.estimated_end==null?null:this._t("end_short",{time:s.time(e.estimated_end)})].filter(Boolean);return h`
      <ha-card class="tile" style="--state:${fe[e.state]}">
        <button @click=${()=>this._open=e.id}>
          <div class="gauge" style="--soc:${i}%"><span>${o}</span></div>
          <b>${e.name}</b>
          ${this._idle(e)?h`<div class="muted">${this._t("no_vehicle")}</div>`:h`
                <div>${e.vehicle?.name??"\u2014"} · ${this._stateLabel(e).toLowerCase()}</div>
                <div class="muted">${a.join(" \xB7 ")}</div>
              `}
        </button>
      </ha-card>
    `}static{this.styles=P`
    :host {
      display: block;
      padding: 16px;
    }
    .message {
      color: var(--secondary-text-color);
      text-align: center;
    }
    .grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 16px;
    }
    .grid + .grid {
      margin-top: 16px;
    }
    .grid.compact {
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    }
    @media (max-width: 600px) {
      :host {
        padding: 8px;
      }
      .grid,
      .grid.compact {
        grid-template-columns: 1fr;
        gap: 8px;
      }
      .grid + .grid {
        margin-top: 8px;
      }
    }
    ha-card {
      display: block;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      border-radius: var(--ha-card-border-radius, 12px);
      box-shadow: var(--ha-card-box-shadow, none);
      border: 1px solid var(--divider-color, #e0e0e0);
    }
    .card {
      padding: 16px;
    }
    .card .bar {
      margin-top: 12px;
    }
    .level {
      margin-top: 8px;
      font-size: 1.15em;
      font-weight: 600;
    }
    .head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      font-weight: 500;
    }
    .name,
    .vehicle {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .state {
      color: var(--state);
      white-space: nowrap;
    }
    .state::before {
      content: "● ";
    }
    .vehicle {
      margin: 12px 0 6px;
    }
    ha-icon {
      --mdc-icon-size: 20px;
      color: var(--secondary-text-color);
    }
    .bar {
      height: 10px;
      border-radius: 5px;
      background: var(--divider-color, #e0e0e0);
      overflow: hidden;
    }
    .bar > div {
      height: 100%;
      background: var(--state);
    }
    .stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(70px, 1fr));
      gap: 8px;
      margin: 12px 0 8px;
      text-align: center;
    }
    .value {
      font-size: 1.15em;
      font-weight: 600;
      white-space: nowrap;
    }
    .muted {
      color: var(--secondary-text-color);
      font-size: 0.9em;
      margin-top: 4px;
    }
    .tile > button {
      all: unset;
      box-sizing: border-box;
      display: block;
      width: 100%;
      padding: 16px;
      text-align: center;
      cursor: pointer;
      border-radius: inherit;
    }
    .tile > button:focus-visible {
      outline: 2px solid var(--primary-color);
    }
    .gauge {
      width: 72px;
      height: 72px;
      margin: 0 auto 8px;
      border-radius: 50%;
      background: conic-gradient(var(--state) var(--soc), var(--divider-color, #e0e0e0) 0);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .gauge span {
      width: 56px;
      height: 56px;
      border-radius: 50%;
      background: var(--card-background-color, #fff);
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
    }
    dialog {
      border: none;
      padding: 0;
      width: min(480px, calc(100vw - 32px));
      background: transparent;
      color: var(--primary-text-color);
    }
    dialog::backdrop {
      background: rgba(0, 0, 0, 0.5);
    }
    .dialog-bar {
      text-align: right;
    }
    .dialog-bar button {
      all: unset;
      cursor: pointer;
      font-size: 28px;
      line-height: 1;
      padding: 4px 8px;
      color: #fff;
    }
  `}};customElements.get("charge-board-overview")||customElements.define("charge-board-overview",ct);function vs(n,t,e,s){return e+Math.min(Math.max(n,0),t)/t*(s-e)}var wr=360,ys=(n,t,e)=>Math.max(Math.min(t+1<n.length?n[t+1].t:e,n[t].t+wr),n[t].t),W=n=>Math.round(n*10)/10;function $s(n,t,e,s=n[0]?.t??0,r=n[n.length-1]?.t??0){if(!n.length)return"";let i=Math.max(...n.map(u=>u.w),1),o=r-s||1,a=u=>W((u-s)/o*t),l=u=>W(e-Math.max(u,0)/i*e);return n.map((u,p)=>{let d=ys(n,p,r),y=p+1<n.length?n[p+1].t:r,$=`${p?"L":"M"}${a(u.t)} ${l(u.w)} L${a(d)} ${l(u.w)}`;return d<y?`${$} L${a(d)} ${l(0)} L${a(y)} ${l(0)}`:$}).join(" ")}function xs(n,t){let e=[];return n.forEach((s,r)=>{if(!s.off_peak)return;let i=ys(n,r,t),o=e[e.length-1];o&&o.to===s.t?o.to=i:e.push({from:s.t,to:i})}),e}function ws(n,t){let e=i=>Object.values(i.band_cost).reduce((o,a)=>o+a,0),s=Math.max(...n.map(e),0)||1,r=100/(n.length||1);return n.map((i,o)=>{let a=t,l=Pe(Object.keys(i.band_cost).filter(c=>i.band_cost[c]>0)).map(c=>{let u=i.band_cost[c]/s*t;return a-=u,{key:c,y:W(a),h:W(u)}});return{x:W(o*r+r*.15),w:W(r*.7),parts:l}})}function ks(n,t,e,s,r,i=100){if(!n.length)return"";let o=r-s||1;return n.map((a,l)=>`${l?"L":"M"}${W((a.t-s)/o*t)} ${W(e-a.v/i*e)}`).join(" ")}var Te=600,be=160,ht=class extends S{constructor(){super(...arguments);this.version=0;this.currency="EUR";this.vehicles=[];this._busy=!1;this._req=0}static{this.properties={hass:{attribute:!1},sessionId:{attribute:!1},version:{type:Number},currency:{attribute:!1},vehicles:{attribute:!1},_s:{state:!0},_prev:{state:!0},_next:{state:!0},_pending:{state:!0},_busy:{state:!0}}}updated(e){e.has("sessionId")&&(this._s=void 0,this._pending=void 0),(e.has("sessionId")||e.has("version"))&&this.hass&&this._fetch()}async _fetch(){let e=++this._req;try{let s=await as(this.hass,this.sessionId),{sessions:r}=await te(this.hass,{charger_id:s.charger_id});if(e!==this._req)return;let i=l=>l.charge_start??l.plugged_at??0,o=[...r].sort((l,c)=>i(l)-i(c)),a=o.findIndex(l=>l.id===s.id);this._prev=a>0?o[a-1].id:void 0,this._next=a>=0&&a+1<o.length?o[a+1].id:void 0,this._s=s}catch(s){e===this._req&&this._emit("session-changed",{id:void 0,error:R(s)})}}_emit(e,s){this.dispatchEvent(new CustomEvent(e,{detail:s,bubbles:!0,composed:!0}))}async _run(e){this._pending=void 0,this._busy=!0;try{let{sessions:s}=await e();this._emit("session-changed",{id:s[0]}),s[0]===this.sessionId&&this._fetch()}catch(s){let r=R(s);this._emit("session-changed",{id:r==="err_not_found"?void 0:this.sessionId,error:r}),this._fetch()}finally{this._busy=!1}}_t(e,s){return C(E(this.hass),e,s)}get _range(){let e=this._s,s=e.charge_start??e.curve[0]?.t??0;return{start:s,end:Math.max(e.charge_end??s,s+1)}}_chartClick(e){if(this._s.open)return;let r=e.currentTarget.getBoundingClientRect(),{start:i,end:o}=this._range,a=Math.round(vs(e.clientX-r.left,r.width,i,o));i<a&&a<o&&(this._pending={kind:"split",at:a})}render(){if(!this._s)return h`<div class="card"><p class="muted">${this._t("loading")}</p></div>`;let e=this._s,s=k(this.hass),r=this.hass.config.time_zone,i=e.charge_start??void 0,o=d=>d==null?"\u2014":me(d,s,r,i),a=d=>x(d,this.currency,s),l=e.charging_s>0?e.energy_kwh*36e5/e.charging_s:null,c=e.plugged_at!=null&&e.unplugged_at!=null?e.unplugged_at-e.plugged_at:null,u=E(this.hass),p=[e.charge_start!=null?this._t("session_of",{day:Re(e.charge_start,s,r)}):null,e.vehicle_name,e.charger_name].filter(Boolean);return h`
      <div class="card">
        <button class="back" @click=${()=>this._emit("back")}>← ${this._t("back")}</button>
        <div class="head">
          <b>${p.join(" \xB7 ")}</b>
          ${e.edited?h`<span class="badge">${this._t("edited")}</span>`:m}
        </div>
        <div class="figures">
          ${this._figure(L(e.energy_kwh,s),"energy")}
          ${this._figure(`${a(e.cost)}${e.estimated?" *":""}`,"cost")}
          ${this._figure(re(e.soc_start,e.soc_end),"battery")}
          ${this._figure(se(l,s),"average")}
        </div>
        ${this._chart()}
        <table class="facts">
          <tr><td>${this._t("plugged_at")}</td><td>${o(e.plugged_at)}</td></tr>
          <tr><td>${this._t("charge")}</td><td>${o(e.charge_start)} → ${o(e.charge_end)}</td></tr>
          <tr><td>${this._t("unplugged_at")}</td><td>${o(e.unplugged_at)}</td></tr>
          ${this._slices(s).map(([d,y])=>h`<tr><td>${d}</td><td>${L(y.kwh,s)} · ${a(y.cost)}</td></tr>`)}
          <tr>
            <td>${this._t("charging_time")}</td>
            <td>
              ${ge(e.charging_s,u)}
              ${c==null?m:h` / ${this._t("plugged_time",{time:ge(c,u)})}`}
            </td>
          </tr>
        </table>
        ${e.open?h`<p class="muted">${this._t("in_progress_note")}</p>`:this._actions()}
      </div>
    `}_figure(e,s){return h`<div><div class="value">${e}</div><div class="muted">${this._t(s)}</div></div>`}_slices(e){let s=this._s;return s.has_off_peak_source?[[this._t("off_peak_slice"),s.off_peak],[this._t("peak_slice"),s.peak]]:Object.entries(s.by_price).map(([r,i])=>[r==="none"?this._t("unknown_price"):this._t("price_slice",{price:new Intl.NumberFormat(e,{style:"currency",currency:this.currency,maximumFractionDigits:4}).format(Number(r))}),i])}_chart(){let e=this._s,{start:s,end:r}=this._range,i=u=>(u-s)/(r-s)*Te,o=k(this.hass),a=this.hass.config.time_zone,l=Math.max(0,...e.curve.map(u=>u.w)),c=this._pending?.kind==="split"?this._pending.at:void 0;return h`
      <svg
        class="chart ${e.open?"":"clickable"}"
        viewBox="0 0 ${Te} ${be}"
        preserveAspectRatio="none"
        role="img"
        @click=${this._chartClick}
      >
        ${e.has_off_peak_source?K`<rect class="peak" x="0" y="0" width=${Te} height=${be}></rect>
              ${xs(e.curve,r).map(u=>K`<rect class="off-peak" x=${i(u.from)} y="0" width=${i(u.to)-i(u.from)} height=${be}></rect>`)}`:m}
        <path class="line" d=${$s(e.curve,Te,be-4,s,r)} transform="translate(0 4)"></path>
        ${c==null?m:K`<line class="cut" x1=${i(c)} x2=${i(c)} y1="0" y2=${be}></line>`}
      </svg>
      <div class="axis muted">
        <span>${F(s,o,a)}</span>
        <span>${l?`max ${se(l,o)}`:""}</span>
        <span>${F(r,o,a)}</span>
      </div>
      ${e.has_off_peak_source?h`<div class="legend muted">
            <span><i class="off-peak"></i>${this._t("off_peak_slice")}</span>
            <span><i class="peak"></i>${this._t("peak_slice")}</span>
          </div>`:m}
    `}_actions(){let e=this._s,s=e.id,r=this._pending,i=this.hass.config.time_zone,o=(a,l)=>h`
      <div class="confirm">
        <span>${a}</span>
        <button class="primary" ?disabled=${this._busy} @click=${()=>this._run(l)}>${this._t("confirm")}</button>
        <button @click=${()=>this._pending=void 0}>${this._t("cancel")}</button>
      </div>
    `;return h`
      <p class="muted">${this._t("chart_hint")}</p>
      ${r?.kind==="split"?o(this._t("confirm_split",{time:me(r.at,k(this.hass),i,e.charge_start??void 0)}),()=>hs(this.hass,s,r.at)):m}
      ${r?.kind==="delete"?o(this._t("confirm_delete"),()=>cs(this.hass,s)):m}
      <div class="actions">
        <label>
          ${this._t("vehicle")}
          <select
            ?disabled=${this._busy}
            @change=${a=>{let l=a.target,c=l.value;l.value=e.vehicle_id??"",c&&c!==e.vehicle_id&&this._run(()=>ls(this.hass,s,c))}}
          >
            ${e.vehicle_id==null?h`<option value="" selected>${"\u2014"}</option>`:m}
            ${this.vehicles.map(a=>h`<option value=${a.id} .selected=${a.id===e.vehicle_id}>${a.name}</option>`)}
          </select>
        </label>
        <button
          ?disabled=${this._busy||!this._prev}
          @click=${()=>this._run(()=>it(this.hass,s,this._prev))}
        >
          ${this._t("merge_prev")}
        </button>
        <button
          ?disabled=${this._busy||!this._next}
          @click=${()=>this._run(()=>it(this.hass,s,this._next))}
        >
          ${this._t("merge_next")}
        </button>
        <button class="danger" ?disabled=${this._busy} @click=${()=>this._pending={kind:"delete"}}>
          ${this._t("delete")}
        </button>
      </div>
    `}static{this.styles=P`
    :host {
      display: block;
      --cb-off-peak: rgba(3, 155, 229, 0.15);
      --cb-peak: rgba(255, 166, 0, 0.18);
    }
    .card {
      background: var(--card-background-color, #fff);
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: var(--ha-card-border-radius, 12px);
      padding: 16px;
    }
    .muted {
      color: var(--secondary-text-color);
      font-size: 0.9em;
    }
    .head {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      margin-bottom: 12px;
    }
    .badge {
      padding: 1px 6px;
      border-radius: 8px;
      font-size: 0.8em;
      background: var(--warning-color, #ffa600);
      color: var(--text-primary-color, #fff);
    }
    .figures {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 8px;
      text-align: center;
      margin-bottom: 12px;
    }
    .value {
      font-size: 1.1em;
      font-weight: 600;
      white-space: nowrap;
    }
    .chart {
      display: block;
      width: 100%;
      height: 160px;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
    }
    .chart.clickable {
      cursor: crosshair;
    }
    .line {
      fill: none;
      stroke: var(--primary-color, #03a9f4);
      stroke-width: 2;
      vector-effect: non-scaling-stroke;
    }
    rect.off-peak,
    i.off-peak {
      fill: var(--cb-off-peak);
      background: var(--cb-off-peak);
    }
    rect.peak,
    i.peak {
      fill: var(--cb-peak);
      background: var(--cb-peak);
    }
    .cut {
      stroke: var(--error-color, #db4437);
      stroke-width: 2;
      stroke-dasharray: 4 3;
      vector-effect: non-scaling-stroke;
    }
    .axis,
    .legend {
      display: flex;
      justify-content: space-between;
      margin-top: 4px;
    }
    .legend {
      justify-content: flex-start;
      gap: 16px;
    }
    .legend i {
      display: inline-block;
      width: 12px;
      height: 12px;
      margin-right: 4px;
      vertical-align: middle;
      border: 1px solid var(--divider-color, #e0e0e0);
    }
    .facts {
      width: 100%;
      margin: 12px 0;
      border-collapse: collapse;
    }
    .facts td {
      padding: 4px 0;
    }
    .facts td:first-child {
      color: var(--secondary-text-color);
      padding-right: 12px;
    }
    .actions,
    .confirm {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
    }
    .confirm {
      padding: 8px;
      margin-bottom: 8px;
      border-radius: 8px;
      background: var(--secondary-background-color, #f5f5f5);
    }
    .confirm span {
      flex: 1 1 100%;
    }
    button,
    select {
      font: inherit;
      padding: 6px 12px;
      border-radius: 6px;
      border: 1px solid var(--divider-color, #e0e0e0);
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      cursor: pointer;
    }
    select {
      margin-left: 4px;
    }
    button:disabled {
      opacity: 0.5;
      cursor: default;
    }
    button.primary {
      background: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #fff);
      border-color: transparent;
    }
    button.danger {
      color: var(--error-color, #db4437);
    }
    .back {
      display: none;
      margin-bottom: 8px;
    }
    @media (max-width: 900px) {
      .back {
        display: inline-block;
      }
    }
    @media (max-width: 600px) {
      .figures {
        grid-template-columns: repeat(2, 1fr);
      }
    }
  `}};customElements.get("charge-board-session-detail")||customElements.define("charge-board-session-detail",ht);var dt=class extends S{constructor(){super(...arguments);this.version=0;this._vehicle="";this._charger="";this._req=0}static{this.properties={hass:{attribute:!1},version:{type:Number},_sessions:{state:!0},_summary:{state:!0},_overview:{state:!0},_error:{state:!0},_message:{state:!0},_vehicle:{state:!0},_charger:{state:!0},_month:{state:!0},_selected:{state:!0}}}willUpdate(){this._month===void 0&&this.hass&&(this._month=_e(Date.now()/1e3,this.hass.config.time_zone))}updated(e){["version","_vehicle","_charger","_month"].some(s=>e.has(s))&&this.hass&&this._fetch()}async _fetch(){let e=++this._req,s={...this._vehicle&&{vehicle_id:this._vehicle},...this._charger&&{charger_id:this._charger},...this._month&&{month:this._month}};try{let[r,i]=await Promise.all([te(this.hass,s),U(this.hass)]);if(e!==this._req)return;this._sessions=r.sessions,this._summary=r.summary,this._overview=i,this._error=void 0}catch(r){e===this._req&&(this._error=R(r))}}_t(e,s){return C(E(this.hass),e,s)}_changed(e){this._selected=e.detail.id,this._message=e.detail.error,this._fetch()}render(){if(this._error&&!this._sessions)return h`<p class="message">${this._t(this._error)}</p>`;if(!this._sessions||!this._overview)return h`<p class="message">${this._t("loading")}</p>`;let e=this._overview,s=(r,i,o,a)=>h`<select @change=${l=>a(l.target.value)}>
        <option value="" ?selected=${!r}>${this._t(i)}</option>
        ${o.map(l=>h`<option value=${l.id} ?selected=${l.id===r}>${l.name}</option>`)}
      </select>`;return h`
      <div class="filters">
        ${s(this._vehicle,"all_vehicles",e.vehicles,r=>this._vehicle=r)}
        ${s(this._charger,"all_chargers",e.chargers,r=>this._charger=r)}
        <input
          type="month"
          aria-label=${this._t("month")}
          .value=${this._month??""}
          @change=${r=>this._month=r.target.value}
        />
      </div>
      ${this._error?h`<p class="error">${this._t(this._error)}</p>`:m}
      ${this._message?h`<p class="error">${this._t(this._message)}</p>`:m}
      <div class="layout ${this._selected?"has-detail":""}">
        <div class="list">${this._banner()} ${this._table()}</div>
        ${this._selected?h`<charge-board-session-detail
              .hass=${this.hass}
              .sessionId=${this._selected}
              .version=${this.version}
              .currency=${e.currency}
              .vehicles=${e.vehicles}
              @session-changed=${this._changed}
              @back=${()=>this._selected=void 0}
            ></charge-board-session-detail>`:m}
      </div>
    `}_banner(){let e=this._summary,s=k(this.hass),r=x(e.cost,this._overview.currency,s);e.cost!=null&&e.unpriced_count>0&&(r=`\u2265 ${r}`);let o=[this._month?new Date(`${this._month}-15T12:00:00Z`).toLocaleString(s,{month:"long",year:"numeric",timeZone:"UTC"}):null,this._t("sessions_count",{n:String(e.count)}),L(e.energy_kwh,s),h`<b>${r}</b>`,e.off_peak_share==null?"\u2014":this._t("off_peak_short",{share:j(e.off_peak_share,s)})].filter(a=>a!=null);return h`<div class="banner">${o.map((a,l)=>h`${l?" \xB7 ":""}${a}`)}</div>`}_table(){let e=this._sessions;if(!e.length)return h`<p class="message">${this._t("no_sessions")}</p>`;let s=k(this.hass),r=this.hass.config.time_zone,i=l=>l==null?"\u2014":Re(l,s,r),o=["col_start","col_end","col_vehicle","col_battery","col_kwh","col_duration","col_cost"],a=this._summary.unpriced_count;return h`
      <div class="scroll">
        <table>
          <thead>
            <tr>${o.map(l=>h`<th>${this._t(l)}</th>`)}</tr>
          </thead>
          <tbody>
            ${e.map(l=>h`<tr
                class=${l.id===this._selected?"selected":""}
                tabindex="0"
                @click=${()=>this._selected=l.id}
                @keydown=${c=>c.key==="Enter"&&(this._selected=l.id)}
              >
                <td>${i(l.charge_start)}</td>
                <td>${i(l.charge_end)}</td>
                <td>${l.vehicle_name??"\u2014"}</td>
                <td>${re(l.soc_start,l.soc_end)}</td>
                <td>${l.energy_kwh.toLocaleString(s,{minimumFractionDigits:1,maximumFractionDigits:1})}</td>
                <td>${ge(l.charging_s,E(this.hass))}</td>
                <td>
                  ${x(l.cost,this._overview.currency,s)}${l.estimated?" *":""}
                  ${l.edited?h`<span class="badge">${this._t("edited")}</span>`:m}
                </td>
              </tr>`)}
          </tbody>
        </table>
      </div>
      <div class="note">
        ${this._t("estimated_note")}${a?h` · ${this._t("unpriced_note",{n:String(a)})}`:m}
      </div>
    `}static{this.styles=P`
    :host {
      display: block;
      padding: 16px;
      max-width: 1400px;
      margin: 0 auto;
    }
    .message,
    .note {
      color: var(--secondary-text-color);
    }
    .message {
      text-align: center;
    }
    .note {
      font-size: 0.85em;
      margin-top: 6px;
    }
    .error {
      color: var(--error-color, #db4437);
    }
    .filters {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 12px;
    }
    select,
    input {
      font: inherit;
      padding: 6px 8px;
      border-radius: 6px;
      border: 1px solid var(--divider-color, #e0e0e0);
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
    }
    .layout {
      display: grid;
      gap: 16px;
      align-items: start;
    }
    .layout.has-detail {
      grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
    }
    .banner,
    .scroll {
      background: var(--card-background-color, #fff);
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: var(--ha-card-border-radius, 12px);
    }
    .banner {
      padding: 12px;
      margin-bottom: 8px;
    }
    .scroll {
      overflow-x: auto;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.95em;
    }
    th {
      text-align: left;
      color: var(--secondary-text-color);
      font-weight: 500;
    }
    th,
    td {
      padding: 8px;
      white-space: nowrap;
    }
    tbody tr {
      border-top: 1px solid var(--divider-color, #e0e0e0);
      cursor: pointer;
    }
    tbody tr:hover,
    tbody tr.selected {
      background: var(--secondary-background-color, #f5f5f5);
    }
    tbody tr:focus-visible {
      outline: 2px solid var(--primary-color);
    }
    .badge {
      margin-left: 4px;
      padding: 1px 6px;
      border-radius: 8px;
      font-size: 0.8em;
      background: var(--warning-color, #ffa600);
      color: var(--text-primary-color, #fff);
    }
    /* One column: the detail replaces the list (back button in the detail). */
    @media (max-width: 900px) {
      .layout.has-detail {
        grid-template-columns: 1fr;
      }
      .layout.has-detail .list {
        display: none;
      }
    }
    @media (max-width: 600px) {
      :host {
        padding: 8px;
      }
    }
  `}};customElements.get("charge-board-sessions")||customElements.define("charge-board-sessions",dt);var J=(n=>(n[n.Border=-1]="Border",n[n.Data=0]="Data",n[n.Function=1]="Function",n[n.Position=2]="Position",n[n.Timing=3]="Timing",n[n.Alignment=4]="Alignment",n))(J||{}),kr=[0,1],As=[1,0],Es=[2,3],Cs=[3,2],Sr={L:kr,M:As,Q:Es,H:Cs},Ar=/^\d*$/,Er=/^[A-Z0-9 $%*+./:-]*$/,ut="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",_t=1,ft=40,Ss=3,Cr=3,ze=40,Pr=10,Ps=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],Ms=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],pt=class{constructor(t,e,s,r){if(this.version=t,this.ecc=e,t<_t||t>ft)throw new RangeError("Version value out of range");if(r<-1||r>7)throw new RangeError("Mask value out of range");this.size=t*4+17;let i=Array.from({length:this.size}).fill(!1);for(let a=0;a<this.size;a++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let o=this.addEccAndInterleave(s);if(this.drawCodewords(o),r===-1){let a=1e9;for(let l=0;l<8;l++){this.applyMask(l),this.drawFormatBits(l);let c=this.getPenaltyScore();c<a&&(r=l,a=c),this.applyMask(l)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(t,e){return t>=0&&t<this.size&&e>=0&&e<this.size&&this.modules[e][t]}drawFunctionPatterns(){for(let s=0;s<this.size;s++)this.setFunctionModule(6,s,s%2===0,J.Timing),this.setFunctionModule(s,6,s%2===0,J.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let t=this.getAlignmentPatternPositions(),e=t.length;for(let s=0;s<e;s++)for(let r=0;r<e;r++)s===0&&r===0||s===0&&r===e-1||s===e-1&&r===0||this.drawAlignmentPattern(t[s],t[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(t){let e=this.ecc[1]<<3|t,s=e;for(let i=0;i<10;i++)s=s<<1^(s>>>9)*1335;let r=(e<<10|s)^21522;for(let i=0;i<=5;i++)this.setFunctionModule(8,i,B(r,i));this.setFunctionModule(8,7,B(r,6)),this.setFunctionModule(8,8,B(r,7)),this.setFunctionModule(7,8,B(r,8));for(let i=9;i<15;i++)this.setFunctionModule(14-i,8,B(r,i));for(let i=0;i<8;i++)this.setFunctionModule(this.size-1-i,8,B(r,i));for(let i=8;i<15;i++)this.setFunctionModule(8,this.size-15+i,B(r,i));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let t=this.version;for(let s=0;s<12;s++)t=t<<1^(t>>>11)*7973;let e=this.version<<12|t;for(let s=0;s<18;s++){let r=B(e,s),i=this.size-11+s%3,o=Math.floor(s/3);this.setFunctionModule(i,o,r),this.setFunctionModule(o,i,r)}}drawFinderPattern(t,e){for(let s=-4;s<=4;s++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(s)),o=t+r,a=e+s;o>=0&&o<this.size&&a>=0&&a<this.size&&this.setFunctionModule(o,a,i!==2&&i!==4,J.Position)}}drawAlignmentPattern(t,e){for(let s=-2;s<=2;s++)for(let r=-2;r<=2;r++)this.setFunctionModule(t+r,e+s,Math.max(Math.abs(r),Math.abs(s))!==1,J.Alignment)}setFunctionModule(t,e,s,r=J.Function){this.modules[e][t]=s,this.types[e][t]=r}addEccAndInterleave(t){let e=this.version,s=this.ecc;if(t.length!==De(e,s))throw new RangeError("Invalid argument");let r=Ms[s[0]][e],i=Ps[s[0]][e],o=Math.floor(gt(e)/8),a=r-o%r,l=Math.floor(o/r),c=[],u=Br(i);for(let d=0,y=0;d<r;d++){let $=t.slice(y,y+l-i+(d<a?0:1));y+=$.length;let T=Hr($,u);d<a&&$.push(0),c.push($.concat(T))}let p=[];for(let d=0;d<c[0].length;d++)c.forEach((y,$)=>{(d!==l-i||$>=a)&&p.push(y[d])});return p}drawCodewords(t){if(t.length!==Math.floor(gt(this.version)/8))throw new RangeError("Invalid argument");let e=0;for(let s=this.size-1;s>=1;s-=2){s===6&&(s=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let o=s-i,l=(s+1&2)===0?this.size-1-r:r;!this.types[l][o]&&e<t.length*8&&(this.modules[l][o]=B(t[e>>>3],7-(e&7)),e++)}}}applyMask(t){if(t<0||t>7)throw new RangeError("Mask value out of range");for(let e=0;e<this.size;e++)for(let s=0;s<this.size;s++){let r;switch(t){case 0:r=(s+e)%2===0;break;case 1:r=e%2===0;break;case 2:r=s%3===0;break;case 3:r=(s+e)%3===0;break;case 4:r=(Math.floor(s/3)+Math.floor(e/2))%2===0;break;case 5:r=s*e%2+s*e%3===0;break;case 6:r=(s*e%2+s*e%3)%2===0;break;case 7:r=((s+e)%2+s*e%3)%2===0;break;default:throw new Error("Unreachable")}!this.types[e][s]&&r&&(this.modules[e][s]=!this.modules[e][s])}}getPenaltyScore(){let t=0;for(let i=0;i<this.size;i++){let o=!1,a=0,l=[0,0,0,0,0,0,0];for(let c=0;c<this.size;c++)this.modules[i][c]===o?(a++,a===5?t+=Ss:a>5&&t++):(this.finderPenaltyAddHistory(a,l),o||(t+=this.finderPenaltyCountPatterns(l)*ze),o=this.modules[i][c],a=1);t+=this.finderPenaltyTerminateAndCount(o,a,l)*ze}for(let i=0;i<this.size;i++){let o=!1,a=0,l=[0,0,0,0,0,0,0];for(let c=0;c<this.size;c++)this.modules[c][i]===o?(a++,a===5?t+=Ss:a>5&&t++):(this.finderPenaltyAddHistory(a,l),o||(t+=this.finderPenaltyCountPatterns(l)*ze),o=this.modules[c][i],a=1);t+=this.finderPenaltyTerminateAndCount(o,a,l)*ze}for(let i=0;i<this.size-1;i++)for(let o=0;o<this.size-1;o++){let a=this.modules[i][o];a===this.modules[i][o+1]&&a===this.modules[i+1][o]&&a===this.modules[i+1][o+1]&&(t+=Cr)}let e=0;for(let i of this.modules)e=i.reduce((o,a)=>o+(a?1:0),e);let s=this.size*this.size,r=Math.ceil(Math.abs(e*20-s*10)/s)-1;return t+=r*Pr,t}getAlignmentPatternPositions(){if(this.version===1)return[];{let t=Math.floor(this.version/7)+2,e=this.version===32?26:Math.ceil((this.version*4+4)/(t*2-2))*2,s=[6];for(let r=this.size-7;s.length<t;r-=e)s.splice(1,0,r);return s}}finderPenaltyCountPatterns(t){let e=t[1],s=e>0&&t[2]===e&&t[3]===e*3&&t[4]===e&&t[5]===e;return(s&&t[0]>=e*4&&t[6]>=e?1:0)+(s&&t[6]>=e*4&&t[0]>=e?1:0)}finderPenaltyTerminateAndCount(t,e,s){return t&&(this.finderPenaltyAddHistory(e,s),e=0),e+=this.size,this.finderPenaltyAddHistory(e,s),this.finderPenaltyCountPatterns(s)}finderPenaltyAddHistory(t,e){e[0]===0&&(t+=this.size),e.pop(),e.unshift(t)}};function H(n,t,e){if(t<0||t>31||n>>>t)throw new RangeError("Value out of range");for(let s=t-1;s>=0;s--)e.push(n>>>s&1)}function B(n,t){return(n>>>t&1)!==0}var ve=class{constructor(t,e,s){if(this.mode=t,this.numChars=e,this.bitData=s,e<0)throw new RangeError("Invalid argument");this.bitData=s.slice()}getData(){return this.bitData.slice()}},Mr=[1,10,12,14],Lr=[2,9,11,13],Rr=[4,8,16,16];function Ls(n,t){return n[Math.floor((t+7)/17)+1]}function Rs(n){let t=[];for(let e of n)H(e,8,t);return new ve(Rr,n.length,t)}function Tr(n){if(!Ts(n))throw new RangeError("String contains non-numeric characters");let t=[];for(let e=0;e<n.length;){let s=Math.min(n.length-e,3);H(Number.parseInt(n.substring(e,e+s),10),s*3+1,t),e+=s}return new ve(Mr,n.length,t)}function zr(n){if(!zs(n))throw new RangeError("String contains unencodable characters in alphanumeric mode");let t=[],e;for(e=0;e+2<=n.length;e+=2){let s=ut.indexOf(n.charAt(e))*45;s+=ut.indexOf(n.charAt(e+1)),H(s,11,t)}return e<n.length&&H(ut.indexOf(n.charAt(e)),6,t),new ve(Lr,n.length,t)}function Dr(n){return n===""?[]:Ts(n)?[Tr(n)]:zs(n)?[zr(n)]:[Rs(Fr(n))]}function Ts(n){return Ar.test(n)}function zs(n){return Er.test(n)}function Or(n,t){let e=0;for(let s of n){let r=Ls(s.mode,t);if(s.numChars>=1<<r)return Number.POSITIVE_INFINITY;e+=4+r+s.bitData.length}return e}function Fr(n){n=encodeURI(n);let t=[];for(let e=0;e<n.length;e++)n.charAt(e)!=="%"?t.push(n.charCodeAt(e)):(t.push(Number.parseInt(n.substring(e+1,e+3),16)),e+=2);return t}function gt(n){if(n<_t||n>ft)throw new RangeError("Version number out of range");let t=(16*n+128)*n+64;if(n>=2){let e=Math.floor(n/7)+2;t-=(25*e-10)*e-55,n>=7&&(t-=36)}return t}function De(n,t){return Math.floor(gt(n)/8)-Ps[t[0]][n]*Ms[t[0]][n]}function Br(n){if(n<1||n>255)throw new RangeError("Degree out of range");let t=[];for(let s=0;s<n-1;s++)t.push(0);t.push(1);let e=1;for(let s=0;s<n;s++){for(let r=0;r<t.length;r++)t[r]=mt(t[r],e),r+1<t.length&&(t[r]^=t[r+1]);e=mt(e,2)}return t}function Hr(n,t){let e=t.map(s=>0);for(let s of n){let r=s^e.shift();e.push(0),t.forEach((i,o)=>e[o]^=mt(i,r))}return e}function mt(n,t){if(n>>>8||t>>>8)throw new RangeError("Byte out of range");let e=0;for(let s=7;s>=0;s--)e=e<<1^(e>>>7)*285,e^=(t>>>s&1)*n;return e}function Nr(n,t,e=1,s=40,r=-1,i=!0){if(!(_t<=e&&e<=s&&s<=ft)||r<-1||r>7)throw new RangeError("Invalid value");let o,a;for(o=e;;o++){let p=De(o,t)*8,d=Or(n,o);if(d<=p){a=d;break}if(o>=s)throw new RangeError("Data too long")}for(let p of[As,Es,Cs])i&&a<=De(o,p)*8&&(t=p);let l=[];for(let p of n){H(p.mode[0],4,l),H(p.numChars,Ls(p.mode,o),l);for(let d of p.getData())l.push(d)}let c=De(o,t)*8;H(0,Math.min(4,c-l.length),l),H(0,(8-l.length%8)%8,l);for(let p=236;l.length<c;p^=253)H(p,8,l);let u=Array.from({length:Math.ceil(l.length/8)},()=>0);return l.forEach((p,d)=>u[d>>>3]|=p<<7-(d&7)),new pt(o,t,u,r)}function Ds(n,t){let{ecc:e="L",boostEcc:s=!1,minVersion:r=1,maxVersion:i=40,maskPattern:o=-1,border:a=1}=t||{},l=typeof n=="string"?Dr(n):Array.isArray(n)?[Rs(n)]:void 0;if(!l)throw new Error(`uqr only supports encoding string and binary data, but got: ${typeof n}`);let c=Nr(l,Sr[e],r,i,o,s),u=Ir({version:c.version,maskPattern:c.mask,size:c.size,data:c.modules,types:c.types},a);return t?.invert&&(u.data=u.data.map(p=>p.map(d=>!d))),t?.onEncoded?.(u),u}function Ir(n,t=1){if(!t)return n;let{size:e}=n,s=e+t*2;n.size=s,n.data.forEach(i=>{for(let o=0;o<t;o++)i.unshift(!1),i.push(!1)});for(let i=0;i<t;i++)n.data.unshift(Array.from({length:s},o=>!1)),n.data.push(Array.from({length:s},o=>!1));let r=J.Border;n.types.forEach(i=>{for(let o=0;o<t;o++)i.unshift(r),i.push(r)});for(let i=0;i<t;i++)n.types.unshift(Array.from({length:s},o=>r)),n.types.push(Array.from({length:s},o=>r));return n}var Os=(n,t)=>Array.from(n.trim()).slice(0,t).join("");function Oe(n,t,e){let s=t==null?0:Math.round(t*100);return["BCD","002","1","SCT",(n.bic??"").replace(/\s+/g,"").toUpperCase(),Os(n.name,70),n.iban.replace(/\s+/g,"").toUpperCase(),s>=1&&s<=99999999999?`EUR${(s/100).toFixed(2)}`:"","","",Os(e,140)].join(`
`)}function Fe(n){return Ds(n,{ecc:"M",boostEcc:!1,border:0,maxVersion:13}).data}var Fs=n=>n.replace(/\s+/g,"").replace(/(.{4})(?=.)/g,"$1 ");function Bs(n){let t=[];return n.forEach((e,s)=>{for(let r=0;r<e.length;){if(!e[r]){r++;continue}let i=r;for(;i<e.length&&e[i];)i++;t.push(`M${r} ${s}h${i-r}v1h${r-i}z`),r=i}}),t.join("")}var Kr=[278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584,761,556,0,222,556,333,1e3,556,556,333,1e3,667,333,1e3,0,611,0,0,222,222,333,333,350,556,1e3,333,1e3,500,333,944,0,500,667,278,333,556,556,556,556,260,556,333,737,370,556,584,333,737,333,400,584,333,333,333,556,537,278,333,333,365,556,834,834,834,611,667,667,667,667,667,667,1e3,722,667,667,667,667,278,278,278,278,722,722,778,778,778,778,778,584,778,722,722,722,722,667,667,611,556,556,556,556,556,556,889,500,556,556,556,556,278,278,278,278,556,556,556,556,556,556,556,584,611,556,556,556,556,500,556,500],Ur=[278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584,761,556,0,278,556,500,1e3,556,556,333,1e3,667,333,1e3,0,611,0,0,278,278,500,500,350,556,1e3,333,1e3,556,333,944,0,500,667,278,333,556,556,556,556,280,556,333,737,370,556,584,333,737,333,400,584,333,333,333,611,556,278,333,333,365,556,834,834,834,611,722,722,722,722,722,722,1e3,722,667,667,667,667,278,278,278,278,722,722,778,778,778,778,778,584,778,722,722,722,722,667,667,611,556,556,556,556,556,556,889,556,556,556,556,556,278,278,278,278,611,611,611,611,611,611,611,584,611,611,611,611,611,556,611,556],Vr=[8364,0,8218,402,8222,8230,8224,8225,710,8240,352,8249,338,0,381,0,0,8216,8217,8220,8221,8226,8211,8212,732,8482,353,8250,339,0,382,376],jr=new Set([9,10,13,8199,8201,8239]),Wr=63;function qr(n){if(n>=32&&n<=126||n>=160&&n<=255)return n;if(jr.has(n))return 32;let t=Vr.indexOf(n);return n>0&&t>=0?128+t:Wr}function Hs(n){return Array.from(n,t=>qr(t.codePointAt(0)))}function ne(n,t="regular",e=10){let s=t==="bold"?Ur:Kr;return Hs(n).reduce((r,i)=>r+s[i-32],0)*e/1e3}function vt(n,t,e="regular",s=10){if(ne(n,e,s)<=t)return n;let r=n;for(;r&&ne(`${r}\u2026`,e,s)>t;)r=r.slice(0,-1);return`${r.trimEnd()}\u2026`}var Ns=n=>n.map(t=>t.toString(16).padStart(2,"0")).join(""),A=n=>String(Math.round(n*100)/100),bt=n=>{let t=[254,255];for(let e=0;e<n.length;e++)t.push(n.charCodeAt(e)>>8,n.charCodeAt(e)&255);return`<${Ns(t)}>`},Be=class{constructor(t=""){this.title=t;this.width=595.28;this.height=841.89;this.pages=[];this.fields=[]}get pageCount(){return this.pages.length}addPage(){this.pages.push([])}ops(t){return this.pages.length||this.addPage(),this.pages[t??this.pages.length-1]}text(t,e,s,r={},i){let{font:o="regular",size:a=10,align:l="left",gray:c=0}=r,u=l==="right"?t-ne(s,o,a):t,p=o==="bold"?"F2":"F1";this.ops(i).push(`BT ${A(c)} g /${p} ${A(a)} Tf ${A(u)} ${A(this.height-e)} Td <${Ns(Hs(s))}> Tj ET`)}line(t,e,s,r,i=.5,o=.6,a){let l=this.height;this.ops(a).push(`${A(o)} G ${A(i)} w ${A(t)} ${A(l-e)} m ${A(s)} ${A(l-r)} l S`)}box(t,e,s,r,i=.93,o){this.ops(o).push(`${A(i)} g ${A(t)} ${A(this.height-e-r)} ${A(s)} ${A(r)} re f`)}signatureField(t,e,s,r,i="Signature",o){this.pages.length||this.addPage();let a=o??this.pages.length-1,l=this.height-e-r;this.fields.push({page:a,name:i,rect:[t,l,t+s,l+r]})}output(){this.pages.length||this.addPage();let t=[],e=u=>t.push(u),s=this.pages.length,r=Array.from({length:s},(u,p)=>`${6+2*p} 0 R`).join(" "),i=u=>`${6+2*s+u} 0 R`,o=this.fields.length?` /AcroForm << /Fields [${this.fields.map((u,p)=>i(p)).join(" ")}] /SigFlags 1 >>`:"";e(`<< /Type /Catalog /Pages 2 0 R${o} >>`),e(`<< /Type /Pages /Kids [${r}] /Count ${s} >>`),e("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>"),e("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>"),e(`<< /Producer ${bt("EVChargeData")} /Title ${bt(this.title)} >>`),this.pages.forEach((u,p)=>{let d=u.join(`
`),y=this.fields.flatMap(($,T)=>$.page===p?[i(T)]:[]);e(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${A(this.width)} ${A(this.height)}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${7+2*p} 0 R${y.length?` /Annots [${y.join(" ")}]`:""} >>`),e(`<< /Length ${d.length} >>
stream
${d}
endstream`)}),this.fields.forEach(u=>{e(`<< /Type /Annot /Subtype /Widget /FT /Sig /T ${bt(u.name)} /F 4 /Rect [${u.rect.map(A).join(" ")}] /P ${6+2*u.page} 0 R >>`)});let a=`%PDF-1.4
`,l=t.map((u,p)=>{let d=a.length;return a+=`${p+1} 0 obj
${u}
endobj
`,d}),c=a.length;return a+=`xref
0 ${t.length+1}
0000000000 65535 f 
`,a+=l.map(u=>`${String(u).padStart(10,"0")} 00000 n 
`).join(""),a+=`trailer
<< /Size ${t.length+1} /Root 1 0 R /Info 5 0 R >>
startxref
${c}
%%EOF
`,new TextEncoder().encode(a)}};var yt=n=>n.charge_start??n.plugged_at;function Zr(n,t,e){let r=t.filter(l=>l.energy_kwh>0).sort((l,c)=>(yt(l)??0)-(yt(c)??0)).map(l=>{let c={start:yt(l),end:l.charge_end??l.unplugged_at,vehicle:l.vehicle_name??null,vehicleId:l.vehicle_id,charger:l.charger_name??null,kwh:l.energy_kwh};return n==="reimbursement"?{...c,price:e,amount:e==null?null:l.energy_kwh*e,estimated:!1}:{...c,price:l.cost==null?null:l.cost/l.energy_kwh,amount:l.cost,estimated:l.cost!=null&&l.estimated}}),i=r.reduce((l,c)=>l+c.kwh,0),o=r.filter(l=>l.amount!=null),a=n==="reimbursement"?e==null?null:i*e:o.length?o.reduce((l,c)=>l+c.amount,0):null;return{lines:r,kwh:i,amount:a,unpriced:r.length-o.length,estimated:r.some(l=>l.estimated)}}function xt(n,t,e){let s=new Date(`${t}-15T12:00:00Z`).toLocaleString(e,{month:"long",year:"numeric",timeZone:"UTC"});return C(n,"pdf_payment_reference",{month:s})}var Is={reimbursement:"pdf_title_reimbursement",cost:"pdf_title_cost"};function Ks(n,t,e){return`${C(e,Is[n]).replace(/[\s/]+/g,"-")}-${t}.pdf`}var w=50,ie=17,N=9.5,$t=70;function Us(n){let{kind:t,month:e,lang:s,locale:r,timeZone:i,currency:o}=n,a=(g,v)=>C(s,g,v),l=Zr(t,n.sessions,n.price),c=a(Is[t]),u=new Date(`${e}-15T12:00:00Z`).toLocaleString(r,{month:"long",year:"numeric",timeZone:"UTC"}),p=g=>g.replace(/[  ]/g," "),d=g=>p(g.toLocaleString(r,{minimumFractionDigits:2,maximumFractionDigits:2})),y=g=>x(g,o,r),$=g=>x(g,o,r),T=(g,v=i)=>new Intl.DateTimeFormat(r,{day:"2-digit",month:"2-digit",year:"numeric",timeZone:v}).format(new Date(g*1e3)),Pt=g=>g==null?"\u2014":`${T(g)} ${F(g,r,i)}`,Mt=g=>t==="reimbursement"&&g&&n.plates?.[g]?.trim()||null,Ws=g=>Mt(g.vehicleId)??g.vehicle??"\u2014",Ne=[{label:"col_nr",width:24,align:"right",cell:(g,v)=>String(v+1)},{label:"col_start",width:92,align:"left",cell:g=>Pt(g.start)},{label:"col_end",width:n.vehicle==null?92:0,align:"left",cell:g=>Pt(g.end)},...n.vehicle==null?[{label:"col_vehicle",width:0,align:"left",cell:Ws}]:[],{label:"col_kwh",width:54,align:"right",cell:g=>d(g.kwh)},{label:"col_price",width:64,align:"right",cell:g=>$(g.price)},{label:"col_amount",width:68,align:"right",cell:g=>g.amount==null?"\u2014":`${y(g.amount)}${g.estimated?" *":""}`}],f=new Be(`${c} ${u}`),z=f.width-2*w,qs=Ne.reduce((g,v)=>g+v.width,0),Zs=Ne.filter(g=>!g.width).length,Lt=w,Ie=Ne.map(g=>{let v=g.width||(z-qs)/Zs,M={...g,x:Lt,width:v};return Lt+=v,M}),ye=g=>g.align==="right"?g.x+g.width-4:g.x+4,Gs=(g,v,M="regular")=>g.align==="right"?v:vt(v,g.width-8,M,N);f.addPage(),f.text(w,72,c,{font:"bold",size:18}),f.text(w,94,u,{size:13,gray:.25});let[Rt,Tt]=e.split("-").map(Number),Ys=Date.UTC(Rt,Tt-1,1)/1e3,Xs=Date.UTC(Rt,Tt,0,12)/1e3,zt=[...new Set(l.lines.map(g=>g.charger).filter(g=>!!g))],Dt=n.holder?.trim(),Ot=n.vehicle==null?null:Mt(n.vehicleId),Js=[...Dt?[["pdf_name",Dt]]:[],["pdf_vehicle",n.vehicle??a("all_vehicles")],...Ot?[["pdf_plate",Ot]]:[],["pdf_charger",zt.length?zt.join(", "):"\u2014"],["pdf_period",`${T(Ys,"UTC")} \u2013 ${T(Xs,"UTC")}`],...t==="reimbursement"?[["pdf_rate",a("pdf_rate_value",{price:$(n.price)})]]:[],["pdf_created",T(n.now)]],b=124;for(let[g,v]of Js)f.text(w,b,`${a(g)}:`,{size:10,gray:.4}),f.text(w+110,b,vt(v,z-110,"regular",10),{size:10}),b+=15;b+=14;let Ft=()=>{f.box(w,b,z,ie+2,.92);for(let g of Ie)f.text(ye(g),b+12.5,a(g.label),{font:"bold",size:N,align:g.align});b+=ie+2};Ft(),l.lines.length||(b+=14,f.text(w+4,b,a("pdf_no_sessions"),{size:N,gray:.4})),l.lines.forEach((g,v)=>{b+ie>f.height-$t&&(f.addPage(),b=60,Ft());for(let M of Ie)f.text(ye(M),b+12,Gs(M,M.cell(g,v)),{size:N,align:M.align});b+=ie,f.line(w,b,w+z,b,.3,.85)}),b+ie+60>f.height-$t&&(f.addPage(),b=60),f.line(w,b,w+z,b,.8,.2);let Bt=g=>Ie.find(v=>v.label===g),$e=b+13,Ht=a("pdf_total");f.text(w+4,$e,Ht,{font:"bold",size:N+.5});let Qs=w+4+ne(Ht,"bold",N+.5)+8;f.text(Qs,$e,`(${a("sessions_n",{n:String(l.lines.length)})})`,{size:N,gray:.3}),f.text(ye(Bt("col_kwh")),$e,d(l.kwh),{font:"bold",size:N+.5,align:"right"});let xe=l.amount==null?null:Math.round(l.amount*100)/100;f.text(ye(Bt("col_amount")),$e,y(xe),{font:"bold",size:N+.5,align:"right"}),b+=ie+22;let Ke=[a(t==="reimbursement"?"pdf_note_reimbursement":"pdf_note_cost")];l.unpriced&&Ke.push(a("pdf_unpriced",{n:String(l.unpriced)})),l.estimated&&Ke.push(a("estimated_note"));for(let g of Ke)for(let v of Gr(g,z,8.5))f.text(w,b,v,{size:8.5,gray:.35}),b+=12;let Ue=46,Ve=220,je=42,Nt=f.height-54-je,It=n.payee,we=t==="cost"&&It?.iban&&o==="EUR"&&xe!=null&&xe>=.01?Fe(Oe(It,xe,xt(s,e,r))):null,er=we?Nt-12:f.height-$t;b+30+Ue+14>er&&(f.addPage(),b=60),b+=30;let ke=w+z-Ve;if(f.signatureField(ke,b,Ve,Ue,a("pdf_signature")),b+=Ue,f.line(ke,b,ke+Ve,b,.5,.3),f.text(ke,b+11,a("pdf_signature"),{size:8.5,gray:.35}),we){let g=w+z-je,v=je/we.length;we.forEach((M,tr)=>{for(let q=0;q<M.length;){if(!M[q]){q++;continue}let oe=q;for(;oe<M.length&&M[oe];)oe++;f.box(g+q*v,Nt+tr*v,(oe-q)*v+.02,v+.02,0),q=oe}})}let Kt=f.pageCount;for(let g=0;g<Kt;g++){let v=f.height-36;f.line(w,v-12,w+z,v-12,.3,.8,g),f.text(w,v,`${c} \xB7 ${u}`,{size:8,gray:.5},g),f.text(w+z,v,a("pdf_page",{n:String(g+1),total:String(Kt)}),{size:8,gray:.5,align:"right"},g)}return f.output()}function Gr(n,t,e){let s=[],r="";for(let i of n.split(" ")){let o=r?`${r} ${i}`:i;r&&ne(o,"regular",e)>t?(s.push(r),r=i):r=o}return r&&s.push(r),s}var He=P`
  :host {
    display: block;
    padding: 16px;
    max-width: 1100px;
    margin: 0 auto;
  }
  .message,
  .note,
  .label,
  small {
    color: var(--secondary-text-color);
  }
  .message {
    text-align: center;
  }
  .note {
    font-size: 0.85em;
    margin-top: 6px;
  }
  .error {
    color: var(--error-color, #db4437);
  }
  .filters {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 12px;
  }
  select,
  button.chip {
    font: inherit;
    padding: 6px 10px;
    border-radius: 6px;
    border: 1px solid var(--divider-color, #e0e0e0);
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color);
    cursor: pointer;
  }
  button.chip[aria-pressed="true"] {
    border-color: var(--primary-color);
    color: var(--primary-color);
  }
  .card,
  .scroll {
    background: var(--card-background-color, #fff);
    border: 1px solid var(--divider-color, #e0e0e0);
    border-radius: var(--ha-card-border-radius, 12px);
    margin-bottom: 12px;
  }
  .card {
    padding: 12px;
  }
  .label {
    margin-bottom: 8px;
  }
  .figs {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
    gap: 8px;
    text-align: center;
  }
  .fig b {
    display: block;
    font-size: 1.3em;
  }
  .fig span,
  .fig small {
    display: block;
    font-size: 0.85em;
  }
  .good {
    color: var(--success-color, #16a34a);
  }
  .bad {
    color: var(--error-color, #db4437);
  }
  .scroll {
    overflow-x: auto;
  }
  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.95em;
  }
  th {
    text-align: left;
    color: var(--secondary-text-color);
    font-weight: 500;
  }
  th,
  td {
    padding: 8px;
    white-space: nowrap;
  }
  tbody tr {
    border-top: 1px solid var(--divider-color, #e0e0e0);
  }
  @media (max-width: 600px) {
    :host {
      padding: 8px;
    }
  }
`;var wt=110,kt=class extends S{constructor(){super(...arguments);this.version=0;this._year=new Date().getFullYear();this._req=0;this._exportFailed=!1}static{this.properties={hass:{attribute:!1},version:{type:Number},_stats:{state:!0},_overview:{state:!0},_error:{state:!0},_vehicle:{state:!0},_year:{state:!0},_exporting:{state:!0},_exportFailed:{state:!0},_transfer:{state:!0}}}updated(e){["version","_vehicle","_year"].some(s=>e.has(s))&&this.hass&&this._fetch(),e.has("_transfer")&&this._transfer&&this.renderRoot.querySelector("dialog")?.showModal()}async _fetch(){let e=++this._req;try{let s=this._overview??await U(this.hass);this._vehicle===void 0&&(this._vehicle=s.vehicles[0]?.id??"");let r=await ds(this.hass,this._year,this._vehicle||void 0);if(e!==this._req)return;this._overview=s,this._stats=r,this._error=void 0}catch(s){e===this._req&&(this._error=R(s))}}_t(e,s){return C(E(this.hass),e,s)}_monthName(e,s="long"){return new Date(`${e}-15T12:00:00Z`).toLocaleString(k(this.hass),{month:s,...s==="long"&&{year:"numeric"},timeZone:"UTC"})}render(){if(this._error&&!this._stats)return h`<p class="message">${this._t(this._error)}</p>`;if(!this._stats||!this._overview)return h`<p class="message">${this._t("loading")}</p>`;let e=Array.from({length:5},(s,r)=>new Date().getFullYear()-r);return h`
      <div class="filters">
        <select @change=${s=>this._vehicle=s.target.value}>
          ${this._overview.vehicles.map(s=>h`<option value=${s.id} ?selected=${s.id===this._vehicle}>${s.name}</option>`)}
          <option value="" ?selected=${this._vehicle===""}>${this._t("all_vehicles")}</option>
        </select>
        <select
          aria-label=${this._t("year")}
          @change=${s=>this._year=Number(s.target.value)}
        >
          ${e.map(s=>h`<option value=${s} ?selected=${s===this._year}>${s}</option>`)}
        </select>
      </div>
      ${this._error?h`<p class="error">${this._t(this._error)}</p>`:m} ${this._rolling()} ${this._head()} ${this._bars()}
      ${this._table()}
      <div class="note">${this._t("km_note")}<br />${this._t("stats_settings_note")}</div>
      ${this._transferDialog()}
    `}_rolling(){let{current:e,previous:s}=this._stats.rolling;return this._figures(this._t("last_30_days"),e,s,"vs_prev_30")}_head(){let{rows:e,total:s}=this._stats,r=_e(Date.now()/1e3,this.hass.config.time_zone),i=e.findIndex(a=>a.month===r),o=i>=0?this._t("current_month",{month:this._monthName(r)}):this._t("total_year",{year:String(this._year)});return this._figures(o,i>=0?e[i]:s,i>0?e[i-1]:null,"vs_prev")}_figures(e,s,r,i){let{currency:o}=this._stats,a=k(this.hass),l=r&&r.cost&&s.cost!=null?h`<small class="delta ${s.cost<=r.cost?"good":"bad"}"
          >${fs(s.cost/r.cost-1,a)} ${this._t(i)}</small
        >`:m,c=(d,y,$=m,T="")=>h`<div class="fig"><b class=${T}>${d}</b><span>${y}</span>${$}</div>`,u=s.fuel_l100!=null&&s.fuel_price!=null?h`<small
            >${this._t("petrol_ref",{l100:s.fuel_l100.toLocaleString(a,{maximumFractionDigits:1}),price:x(s.fuel_price,o,a)})}</small
          >`:m,p=s.savings==null?"\u2014":x(-s.savings,o,a);return h`<div class="card">
      <div class="label">${e}</div>
      <div class="figs">
        ${c(x(s.cost,o,a),this._t("cost"),l)}
        ${c(L(s.energy_kwh,a),this._t("sessions_n",{n:String(s.sessions)}))}
        ${c(s.off_peak_share==null?"\u2014":j(s.off_peak_share,a),this._t("off_peak_label"))}
        ${c(x(s.cost_per_100km,o,a),this._t("per_100km"),s.km==null?m:h`<small>${this._t("km_n",{km:Math.round(s.km).toLocaleString(a)})}</small>`)}
        ${c(p,this._t("vs_petrol"),u,s.savings!=null&&s.savings>0?"good":"")}
      </div>
    </div>`}_bars(){let e=this._stats.rows,s=ws(e,wt),r=Pe([...new Set(s.flatMap(i=>i.parts.map(o=>o.key)))]);return h`<div class="card">
      <div class="label">
        ${this._t("cost_by_month")}
        <span class="legend">
          ${r.map(i=>h`<span><i style="background:${at(i)}"></i>${Me(i,o=>this._t(o))}</span>`)}
        </span>
      </div>
      <svg viewBox="0 0 100 ${wt}" preserveAspectRatio="none" class="bars" role="img">
        ${s.map(i=>i.parts.map(o=>K`<rect x=${i.x} width=${i.w} y=${o.y} height=${o.h} style="fill:${at(o.key)}"></rect>`))}
      </svg>
      <div class="months">${e.map(i=>h`<span>${this._monthName(i.month,"short")}</span>`)}</div>
    </div>`}_table(){let{rows:e,total:s,currency:r}=this._stats,i=k(this.hass),o=_e(Date.now()/1e3,this.hass.config.time_zone),a=e.filter(d=>d.month<=o&&(d.sessions||d.km!=null)),l=d=>d.toLocaleString(i,{minimumFractionDigits:1,maximumFractionDigits:1}),c=this._stats.reimbursement_price,u=(d,y,$="")=>h`<tr class=${$}>
      <td>${y}</td>
      <td>${d.sessions}</td>
      <td>${l(d.energy_kwh)}</td>
      <td><b>${x(d.cost,r,i)}</b></td>
      ${c==null?m:h`<td>${x(d.reimbursement,r,i)}</td>`}
      <td>${d.off_peak_share==null?"\u2014":j(d.off_peak_share,i)}</td>
      <td>
        ${d.km==null?"\u2014":Math.round(d.km).toLocaleString(i)}${d.km_partial?" *":""}
      </td>
      <td>${d.cost_per_100km==null?"\u2014":x(d.cost_per_100km,r,i)}</td>
      <td class=${d.savings!=null&&d.savings>0?"good":""}>
        ${d.savings==null?"\u2014":x(-d.savings,r,i)}
      </td>
      <td>
        ${d.month&&d.sessions?h`<span class="export">${this._exportButtons(d.month,c!=null)}${this._transferButton(d)}</span>`:m}
      </td>
    </tr>`,p=["col_month","col_sessions","col_kwh","col_cost",...c==null?[]:["col_reimbursement"],"col_hc","col_km","col_per_100","col_vs_petrol","col_export"];return h`${this._exportFailed?h`<p class="error">${this._t("export_failed")}</p>`:m}
      <div class="scroll">
      <table>
        <thead>
          <tr>${p.map(d=>h`<th>${this._t(d)}</th>`)}</tr>
        </thead>
        <tbody>
          ${a.reverse().map(d=>u(d,this._monthName(d.month)))}
          ${u(s,this._t("total_year",{year:String(this._year)}),"total")}
        </tbody>
      </table>
    </div>`}_exportButtons(e,s){return[...s?[["reimbursement","export_reimbursement"]]:[],["cost","export_cost"]].map(([i,o])=>h`<button
        class="chip"
        ?disabled=${this._exporting!==void 0}
        aria-busy=${this._exporting===`${e}|${i}`}
        @click=${()=>this._export(e,i)}
      >
        ${this._t(o)}
      </button>`)}_transferButton(e){let s=e.cost==null?null:Math.round(e.cost*100)/100;return!this._stats.payee?.iban||this._stats.currency!=="EUR"||s==null||s<.01?m:h`<button class="chip" @click=${()=>this._transfer={month:e.month,amount:s}}>
      ${this._t("transfer")}
    </button>`}_transferDialog(){let e=this._stats?.payee;if(!this._transfer||!e)return m;let{month:s,amount:r}=this._transfer,i=k(this.hass),o=xt(E(this.hass),s,i),a=Fe(Oe(e,r,o)),l=4,c=a.length+2*l,u=[["pdf_payee",e.name],["pdf_iban",Fs(e.iban)],...e.bic?[["pdf_bic",e.bic]]:[],["col_amount",x(r,this._stats.currency,i)],["pdf_reference",o]];return h`<dialog
      @close=${()=>this._transfer=void 0}
      @click=${p=>p.target===p.currentTarget&&p.currentTarget.close()}
    >
      <div class="transfer">
        <div class="transfer-head">
          <b>${this._t("pdf_payment")} · ${this._monthName(s)}</b>
          <button aria-label=${this._t("close")} @click=${()=>this.renderRoot.querySelector("dialog")?.close()}>×</button>
        </div>
        <svg class="qr" viewBox="0 0 ${c} ${c}" role="img" aria-label=${this._t("pdf_qr_caption")}>
          <rect width=${c} height=${c} fill="#fff"></rect>
          <path transform="translate(${l} ${l})" d=${Bs(a)} fill="#000"></path>
        </svg>
        <table class="details">
          ${u.map(([p,d])=>h`<tr><td>${this._t(p)}</td><td>${d}</td></tr>`)}
        </table>
        <div class="note">${this._t("pdf_qr_hint")}</div>
      </div>
    </dialog>`}async _export(e,s){if(this._exporting===void 0){this._exporting=`${e}|${s}`;try{let r=this._vehicle||void 0,{sessions:i}=await te(this.hass,{month:e,...r&&{vehicle_id:r}}),o=E(this.hass),a=this._overview?.vehicles??[],l=Us({kind:s,month:e,sessions:i,vehicle:r?a.find(c=>c.id===r)?.name??null:null,vehicleId:r??null,plates:Object.fromEntries(a.map(c=>[c.id,c.plate])),holder:this._stats.statement_name,payee:this._stats.payee??null,price:this._stats.reimbursement_price,currency:this._stats.currency,lang:o,locale:k(this.hass),timeZone:this.hass.config.time_zone,now:Date.now()/1e3});Yr(l,Ks(s,e,o)),this._exportFailed=!1}catch{this._exportFailed=!0}finally{this._exporting=void 0}}}static{this.styles=[He,P`
      .bars {
        width: 100%;
        height: ${wt}px;
        border-bottom: 1px solid var(--divider-color, #e0e0e0);
      }
      .legend {
        display: inline-flex;
        flex-wrap: wrap;
        gap: 4px 12px;
        margin-left: 8px;
      }
      .legend i {
        display: inline-block;
        width: 10px;
        height: 10px;
        margin-right: 4px;
        border-radius: 2px;
        outline: 1px solid var(--divider-color, #e0e0e0);
        vertical-align: -1px;
      }
      .months {
        display: grid;
        grid-template-columns: repeat(12, 1fr);
        text-align: center;
        font-size: 0.75em;
        color: var(--secondary-text-color);
      }
      tr.total {
        font-weight: 600;
      }
      .export {
        display: inline-flex;
        gap: 6px;
      }
      .export button.chip {
        font-size: 0.85em;
        padding: 3px 8px;
      }
      button.chip:disabled {
        opacity: 0.6;
        cursor: default;
      }
      button.chip[aria-busy="true"] {
        cursor: progress;
      }
      dialog {
        border: none;
        border-radius: 12px;
        padding: 0;
        width: min(380px, calc(100vw - 32px));
        background: var(--card-background-color, #fff);
        color: var(--primary-text-color);
      }
      dialog::backdrop {
        background: rgba(0, 0, 0, 0.5);
      }
      .transfer {
        padding: 16px;
      }
      .transfer-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 8px;
      }
      .transfer-head button {
        all: unset;
        cursor: pointer;
        font-size: 24px;
        line-height: 1;
        padding: 0 4px;
      }
      .qr {
        display: block;
        width: 240px;
        height: 240px;
        margin: 16px auto;
      }
      .details td {
        padding: 2px 8px 2px 0;
        text-align: left;
        vertical-align: top;
      }
      .details td:first-child {
        color: var(--secondary-text-color);
        white-space: nowrap;
      }
    `]}};function Yr(n,t){let e=URL.createObjectURL(new Blob([n],{type:"application/pdf"})),s=document.createElement("a");s.href=e,s.download=t,document.body.appendChild(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(e),1e4)}customElements.get("charge-board-stats")||customElements.define("charge-board-stats",kt);var Vs=30,St=300,At=80,Et=class extends S{constructor(){super(...arguments);this.version=0;this._soc=[];this._req=0}static{this.properties={hass:{attribute:!1},version:{type:Number},_overview:{state:!0},_card:{state:!0},_soc:{state:!0},_error:{state:!0},_vehicle:{state:!0}}}updated(e){["version","_vehicle"].some(s=>e.has(s))&&this.hass&&this._fetch()}async _fetch(){let e=++this._req;try{let s=await U(this.hass);if(e!==this._req||(this._overview=s,(!this._vehicle||!s.vehicles.some(o=>o.id===this._vehicle))&&(this._vehicle=s.vehicles[0]?.id,!this._vehicle)))return;let r=await us(this.hass,this._vehicle);if(e!==this._req)return;this._card=r,this._error=void 0;let i=r.config.find(o=>o.key==="soc_entity")?.entity_id;if(i&&this._socFor!==r.id){let o=Date.now()/1e3;this._soc=await ps(this.hass,i,o-Vs*86400,o).catch(()=>[]),this._socFor=r.id}}catch(s){e===this._req&&(this._error=R(s))}}_t(e,s){return C(E(this.hass),e,s)}render(){return this._error&&!this._card?h`<p class="message">${this._t(this._error)}</p>`:this._overview&&!this._overview.vehicles.length?h`<p class="message">${this._t("no_vehicles")}</p>`:!this._card||!this._overview?h`<p class="message">${this._t("loading")}</p>`:h`
      <div class="filters">
        ${this._overview.vehicles.map(e=>h`<button
            class="chip"
            aria-pressed=${e.id===this._vehicle}
            @click=${()=>{e.id!==this._vehicle&&(this._vehicle=e.id,this._soc=[])}}
          >
            ${e.name}
          </button>`)}
      </div>
      ${this._card.cut_ignored&&this._card.target_source==="home"?h`<p class="error">${this._t("cut_ignored")}</p>`:m}
      ${this._figures()} ${this._chart()} ${this._table()} ${this._config()}
    `}_figures(){let e=this._card,s=k(this.hass),r=(o,a=0)=>o==null?"\u2014":o.toLocaleString(s,{maximumFractionDigits:a,minimumFractionDigits:a}),i=(o,a,l)=>h`<div class="fig"><b>${o}</b><span>${a}</span>${l?h`<small>${l}</small>`:m}</div>`;return h`<div class="card">
      <div class="figs">
        ${i(e.soc==null?"\u2014":`${r(e.soc)} %`,this._t("battery_now"),e.target==null?void 0:this._t("target_n",{n:r(e.target)}))}
        ${i(e.consumption_30d==null?"\u2014":`${r(e.consumption_30d,1)} kWh`,this._t("consumption_30d"))}
        ${i(e.odometer==null?"\u2014":`${r(e.odometer)} km`,this._t("odometer"))}
        ${i(e.autonomy_km==null?"\u2014":`\u2248 ${r(e.autonomy_km)} km`,this._t("autonomy"))}
      </div>
      ${e.consumption_since==null?m:h`<div class="note">${this._t("consumption_since",{value:r(e.consumption_since,1)})}</div>`}
    </div>`}_chart(){let e=Date.now()/1e3,s=e-Vs*86400,r=this.hass.config.time_zone,i=k(this.hass),o=a=>(Math.max(a,s)-s)/(e-s)*St;return h`<div class="card">
      <div class="label">${this._t("battery_30d")} · <span class="band">▮</span> ${this._t("recharges")}</div>
      <svg viewBox="0 0 ${St} ${At}" preserveAspectRatio="none" class="line" role="img">
        ${this._card.sessions.map(a=>K`<rect class="band" x=${o(a.start)} y="0" height=${At}
            width=${Math.max(o(a.end??e)-o(a.start),1.5)}></rect>`)}
        <path d=${ks(this._soc,St,At,s,e)}></path>
      </svg>
      <div class="axis">
        <span>${V(s,i,r)}</span><span>${V(e,i,r)}</span>
      </div>
    </div>`}_table(){let e=this._card,s=k(this.hass),r=e.rows.filter(a=>a.sessions||a.km!=null).reverse();if(!r.length)return m;let i=a=>new Date(`${a}-15T12:00:00Z`).toLocaleString(s,{month:"long",year:"numeric",timeZone:"UTC"}),o=["col_month","col_km","col_kwh","col_kwh_100","col_per_100"];return h`<div class="card">
      <div class="label">${this._t("consumption_by_month")}</div>
      <div class="scroll flat">
        <table>
          <thead>
            <tr>${o.map(a=>h`<th>${this._t(a)}</th>`)}</tr>
          </thead>
          <tbody>
            ${r.map(a=>h`<tr>
                <td>${i(a.month)}</td>
                <td>
                  ${a.km==null?"\u2014":Math.round(a.km).toLocaleString(s)}${a.km_partial?" *":""}
                </td>
                <td>${L(a.energy_kwh,s)}</td>
                <td>${a.kwh_100km==null?"\u2014":a.kwh_100km.toLocaleString(s,{maximumFractionDigits:1})}</td>
                <td>${x(a.cost_per_100km,e.currency,s)}</td>
              </tr>`)}
          </tbody>
        </table>
      </div>
    </div>`}_config(){let e=this._card,s=k(this.hass),r=a=>h`<span class=${a.ok?"good":"bad"}>●</span> ${a.value==null?"\u2014":a.value.toLocaleString(s,{maximumFractionDigits:3})}`,i=(a,l,c)=>h`<tr>
      <td>${this._t(a)}</td>
      <td>
        ${l.entity_id??(l.key==="target"||l.key==="fuel_price"?this._t("fixed_value"):"\u2014")}
        ${r(l)}${c?h` <small>${c}</small>`:m}</td>
    </tr>`,o=a=>e.config.find(l=>l.key===a);return h`<div class="card">
      <div class="head">
        <span class="label">${this._t("configuration")}</span>
        <a href="/config/integrations/integration/charge_board">${this._t("edit")} ↗</a>
      </div>
      <table class="cfg">
        <tbody>
          <tr>
            <td>${this._t("cfg_capacity")}</td>
            <td>${e.capacity_kwh==null?"\u2014":`${e.capacity_kwh.toLocaleString(s)} kWh`}</td>
          </tr>
          ${i("cfg_soc_entity",o("soc_entity"))}
          ${i("cfg_target",o("target"),this._t(e.target_source==="home"?"target_home":"target_vehicle"))}
          ${i("cfg_odometer_entity",o("odometer_entity"))} ${i("cfg_fuel_price",o("fuel_price"))}
          <tr>
            <td>${this._t("cfg_fuel_l100")}</td>
            <td>${e.fuel_l100==null?"\u2014":`${e.fuel_l100.toLocaleString(s)} L/100 km`}</td>
          </tr>
        </tbody>
      </table>
    </div>`}static{this.styles=[He,P`
      .line {
        width: 100%;
        height: 90px;
      }
      .line path {
        fill: none;
        stroke: var(--info-color, #3b82f6);
        stroke-width: 2;
        vector-effect: non-scaling-stroke;
      }
      rect.band {
        fill: var(--success-color, #22c55e);
        opacity: 0.25;
      }
      span.band {
        color: var(--success-color, #22c55e);
      }
      .axis,
      .head {
        display: flex;
        justify-content: space-between;
      }
      .axis {
        font-size: 0.75em;
        color: var(--secondary-text-color);
      }
      .head a {
        color: var(--primary-color);
        text-decoration: none;
      }
      .flat {
        border: none;
        margin: 0;
      }
      table.cfg td:first-child {
        color: var(--secondary-text-color);
      }
      table.cfg tr {
        border: none;
      }
    `]}};customElements.get("charge-board-vehicles")||customElements.define("charge-board-vehicles",Et);var Xr="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z",js={overview:"tab_overview",sessions:"tab_sessions",vehicles:"tab_vehicles",stats:"tab_stats"},Ct=class extends S{constructor(){super(...arguments);this.narrow=!1;this._tab="overview";this._version=0}static{this.properties={hass:{attribute:!1},narrow:{type:Boolean},route:{attribute:!1},panel:{attribute:!1},_tab:{state:!0},_version:{state:!0}}}connectedCallback(){super.connectedCallback(),this._subscribe()}disconnectedCallback(){super.disconnectedCallback(),this._unsub?.then(e=>e()).catch(()=>{}),this._unsub=void 0}updated(e){e.has("hass")&&this._subscribe()}_subscribe(){if(!this.hass||this._unsub)return;let e=gs(this.hass,()=>this._version++);this._unsub=e,e.then(()=>this._version++).catch(()=>{this._unsub===e&&(this._unsub=void 0)})}_t(e){return C(E(this.hass),e)}_toggleMenu(){this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))}render(){return this.hass?h`
      <header>
        <div class="toolbar">
          ${this.narrow?h`<button class="menu" aria-label=${this._t("menu")} @click=${this._toggleMenu}>
                <svg viewBox="0 0 24 24"><path d=${Xr}></path></svg>
              </button>`:h``}
          <div class="title">${this._t("title")}</div>
        </div>
        <nav role="tablist">
          ${Object.keys(js).map(e=>h`<button
              role="tab"
              aria-selected=${this._tab===e}
              @click=${()=>this._tab=e}
            >
              ${this._t(js[e])}
            </button>`)}
        </nav>
      </header>
      <main>
        ${this._content()}
      </main>
    `:h``}_content(){let e={hass:this.hass,version:this._version};switch(this._tab){case"sessions":return h`<charge-board-sessions .hass=${e.hass} .version=${e.version}></charge-board-sessions>`;case"vehicles":return h`<charge-board-vehicles .hass=${e.hass} .version=${e.version}></charge-board-vehicles>`;case"stats":return h`<charge-board-stats .hass=${e.hass} .version=${e.version}></charge-board-stats>`;default:return h`<charge-board-overview .hass=${e.hass} .version=${e.version}></charge-board-overview>`}}static{this.styles=P`
    :host {
      display: block;
      min-height: 100vh;
      background: var(--primary-background-color);
      color: var(--primary-text-color);
      font-family: var(--paper-font-body1_-_font-family, inherit);
    }
    header {
      position: sticky;
      top: 0;
      z-index: 2;
      background: var(--app-header-background-color, var(--primary-color));
      color: var(--app-header-text-color, var(--text-primary-color, #fff));
      border-bottom: var(--app-header-border-bottom, none);
      /* No top inset here: HA's ha-panel-custom already pads the panel by --safe-area-inset-top. */
    }
    .toolbar {
      display: flex;
      align-items: center;
      height: 56px;
      padding: 0 12px;
      gap: 12px;
    }
    .title {
      font-size: 20px;
      font-weight: 400;
      margin-left: 12px;
    }
    .menu + .title {
      margin-left: 0;
    }
    button {
      all: unset;
      cursor: pointer;
    }
    button:focus-visible {
      outline: 2px solid currentColor;
    }
    .menu {
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
    }
    .menu svg {
      width: 24px;
      height: 24px;
      fill: currentColor;
    }
    nav {
      display: flex;
      padding: 0 12px;
      overflow-x: auto;
    }
    nav button {
      padding: 12px 16px;
      text-transform: uppercase;
      font-size: 14px;
      font-weight: 500;
      opacity: 0.7;
      border-bottom: 2px solid transparent;
    }
    nav button[aria-selected="true"] {
      opacity: 1;
      border-bottom-color: currentColor;
    }
    @media (max-width: 600px) {
      /* The four tabs fit on a 375 px phone. */
      nav {
        padding: 0 4px;
      }
      nav button {
        padding: 12px 8px;
        font-size: 13px;
      }
    }
  `}};customElements.get("charge-board-panel")||customElements.define("charge-board-panel",Ct);
/*! QR encoder: uqr (https://github.com/unjs/uqr), MIT License,
 * Copyright (c) Project Nayuki, Copyright (c) 2023 Anthony Fu */
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/

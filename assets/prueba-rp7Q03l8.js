import{S as F,M as k,U as B,a as m,C as G,b as z,P as H,Q as q,T as w,c as A,N as W,R as X,D as V,V as R,d as K,e as J}from"./index-K6WQwPGl.js";const Y={uniforms:B.merge([m.common,m.specularmap,m.envmap,m.aomap,m.lightmap,m.emissivemap,m.fog,m.lights,{emissive:{value:new G(0)}}]),vertexShader:`

		#define GOURAUD

		varying vec3 vLightFront;
		varying vec3 vIndirectFront;

		#ifdef DOUBLE_SIDED
			varying vec3 vLightBack;
			varying vec3 vIndirectBack;
		#endif

		#include <common>
		#include <uv_pars_vertex>
		#include <envmap_pars_vertex>
		#include <bsdfs>
		#include <lights_pars_begin>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <morphtarget_pars_vertex>
		#include <skinning_pars_vertex>
		#include <shadowmap_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		void main() {

			#include <uv_vertex>
			#include <color_vertex>
			#include <morphcolor_vertex>

			#include <beginnormal_vertex>
			#include <morphnormal_vertex>
			#include <skinbase_vertex>
			#include <skinnormal_vertex>
			#include <defaultnormal_vertex>

			#include <begin_vertex>
			#include <morphtarget_vertex>
			#include <skinning_vertex>
			#include <project_vertex>
			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>

			#include <worldpos_vertex>
			#include <envmap_vertex>

			// inlining legacy <lights_lambert_vertex>

			vec3 diffuse = vec3( 1.0 );

			vec3 geometryPosition = mvPosition.xyz;
			vec3 geometryNormal = normalize( transformedNormal );
			vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( -mvPosition.xyz );

			vec3 backGeometryNormal = - geometryNormal;

			vLightFront = vec3( 0.0 );
			vIndirectFront = vec3( 0.0 );
			#ifdef DOUBLE_SIDED
				vLightBack = vec3( 0.0 );
				vIndirectBack = vec3( 0.0 );
			#endif

			IncidentLight directLight;
			float dotNL;
			vec3 directLightColor_Diffuse;

			vIndirectFront += getAmbientLightIrradiance( ambientLightColor );

			#if defined( USE_LIGHT_PROBES )

				vIndirectFront += getLightProbeIrradiance( lightProbe, geometryNormal );

			#endif

			#ifdef DOUBLE_SIDED

				vIndirectBack += getAmbientLightIrradiance( ambientLightColor );

				#if defined( USE_LIGHT_PROBES )

					vIndirectBack += getLightProbeIrradiance( lightProbe, backGeometryNormal );

				#endif

			#endif

			#if NUM_POINT_LIGHTS > 0

				#pragma unroll_loop_start
				for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {

					getPointLightInfo( pointLights[ i ], geometryPosition, directLight );

					dotNL = dot( geometryNormal, directLight.direction );
					directLightColor_Diffuse = directLight.color;

					vLightFront += saturate( dotNL ) * directLightColor_Diffuse;

					#ifdef DOUBLE_SIDED

						vLightBack += saturate( - dotNL ) * directLightColor_Diffuse;

					#endif

				}
				#pragma unroll_loop_end

			#endif

			#if NUM_SPOT_LIGHTS > 0

				#pragma unroll_loop_start
				for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {

					getSpotLightInfo( spotLights[ i ], geometryPosition, directLight );

					dotNL = dot( geometryNormal, directLight.direction );
					directLightColor_Diffuse = directLight.color;

					vLightFront += saturate( dotNL ) * directLightColor_Diffuse;

					#ifdef DOUBLE_SIDED

						vLightBack += saturate( - dotNL ) * directLightColor_Diffuse;

					#endif
				}
				#pragma unroll_loop_end

			#endif

			#if NUM_DIR_LIGHTS > 0

				#pragma unroll_loop_start
				for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

					getDirectionalLightInfo( directionalLights[ i ], directLight );

					dotNL = dot( geometryNormal, directLight.direction );
					directLightColor_Diffuse = directLight.color;

					vLightFront += saturate( dotNL ) * directLightColor_Diffuse;

					#ifdef DOUBLE_SIDED

						vLightBack += saturate( - dotNL ) * directLightColor_Diffuse;

					#endif

				}
				#pragma unroll_loop_end

			#endif

			#if NUM_HEMI_LIGHTS > 0

				#pragma unroll_loop_start
				for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {

					vIndirectFront += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );

					#ifdef DOUBLE_SIDED

						vIndirectBack += getHemisphereLightIrradiance( hemisphereLights[ i ], backGeometryNormal );

					#endif

				}
				#pragma unroll_loop_end

			#endif

			#include <shadowmap_vertex>
			#include <fog_vertex>

		}`,fragmentShader:`

		#define GOURAUD

		uniform vec3 diffuse;
		uniform vec3 emissive;
		uniform float opacity;

		varying vec3 vLightFront;
		varying vec3 vIndirectFront;

		#ifdef DOUBLE_SIDED
			varying vec3 vLightBack;
			varying vec3 vIndirectBack;
		#endif

		#include <common>
		#include <packing>
		#include <dithering_pars_fragment>
		#include <color_pars_fragment>
		#include <uv_pars_fragment>
		#include <map_pars_fragment>
		#include <alphamap_pars_fragment>
		#include <alphatest_pars_fragment>
		#include <aomap_pars_fragment>
		#include <lightmap_pars_fragment>
		#include <emissivemap_pars_fragment>
		#include <envmap_common_pars_fragment>
		#include <envmap_pars_fragment>
		#include <bsdfs>
		#include <lights_pars_begin>
		#include <fog_pars_fragment>
		#include <shadowmap_pars_fragment>
		#include <shadowmask_pars_fragment>
		#include <specularmap_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		void main() {

			#include <clipping_planes_fragment>

			vec4 diffuseColor = vec4( diffuse, opacity );
			ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
			vec3 totalEmissiveRadiance = emissive;

			#include <logdepthbuf_fragment>
			#include <map_fragment>
			#include <color_fragment>
			#include <alphamap_fragment>
			#include <alphatest_fragment>
			#include <specularmap_fragment>
			#include <emissivemap_fragment>

			// accumulation

			#ifdef DOUBLE_SIDED

				reflectedLight.indirectDiffuse += ( gl_FrontFacing ) ? vIndirectFront : vIndirectBack;

			#else

				reflectedLight.indirectDiffuse += vIndirectFront;

			#endif

			#ifdef USE_LIGHTMAP

				vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
				vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
				reflectedLight.indirectDiffuse += lightMapIrradiance;

			#endif

			reflectedLight.indirectDiffuse *= BRDF_Lambert( diffuseColor.rgb );

			#ifdef DOUBLE_SIDED

				reflectedLight.directDiffuse = ( gl_FrontFacing ) ? vLightFront : vLightBack;

			#else

				reflectedLight.directDiffuse = vLightFront;

			#endif

			reflectedLight.directDiffuse *= BRDF_Lambert( diffuseColor.rgb ) * getShadowMask();

			// modulation

			#include <aomap_fragment>

			vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;

			#include <envmap_fragment>

			#include <opaque_fragment>
			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>
			#include <dithering_fragment>

		}`};class Q extends F{static get type(){return"MeshGouraudMaterial"}constructor(e){super(),this.isMeshGouraudMaterial=!0,this.combine=k,this.fog=!1,this.lights=!0,this.clipping=!1;const t=Y;this.defines=Object.assign({},t.defines),this.uniforms=B.clone(t.uniforms),this.vertexShader=t.vertexShader,this.fragmentShader=t.fragmentShader;const r=["map","lightMap","lightMapIntensity","aoMap","aoMapIntensity","emissive","emissiveIntensity","emissiveMap","specularMap","alphaMap","envMap","reflectivity","refractionRatio","opacity","diffuse"];for(const s of r)Object.defineProperty(this,s,{get:function(){return this.uniforms[s].value},set:function(a){this.uniforms[s].value=a}});Object.defineProperty(this,"color",Object.getOwnPropertyDescriptor(this,"diffuse")),this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const P="superkart-pro:prueba",j=1,I=/[?&]rapida\b/.test(location.search||""),C=I?1:4,Z=I?2:18,N=8e4,ee=1024*576,te=["Champ","Desie","Galax","Minec","Nevad","Picos"],_={pintura:"esquinas",tono:!1,filtro:1},M=[{c:0,j:1},{c:0,j:2},{c:0,j:4},{c:3,j:1},{c:3,j:2},{c:3,j:4},{c:1,j:2},{c:2,j:2},{c:4,j:2},{c:5,j:2},{c:0,j:2,pintura:"sencilla"},{c:0,j:2,pintura:"esquinas"},{c:0,j:2,tono:!1},{c:0,j:2,filtro:1},{c:0,j:2,puntos:[854,480]},{c:0,j:2,puntos:[1280,720]},{c:0,j:2,..._},{c:0,j:2,..._,puntos:[1280,720]},{c:3,j:2,..._},{c:0,j:4,..._},{c:0,j:1,todos:!0},{c:0,j:2,todos:!0},{c:0,j:4,todos:!0},{c:0,j:1,fps:60},{c:0,j:1,fps:60,..._},{c:0,j:1,fps:60,..._,puntos:[854,480]},{c:0,j:1,aa:!0},{c:0,j:2,aa:!0},{c:0,j:4,aa:!0},{c:0,j:2,aa:!0,..._},{c:0,j:2,aa:!0,..._,puntos:[1280,720]},{c:3,j:2,aa:!0},{c:0,j:1,repetida:!0}];function D(c){const e=[];c.pintura==="esquinas"&&c.tono===!1&&c.filtro===1?e.push("barato"):(c.pintura==="sencilla"&&e.push("p.sencilla"),c.pintura==="esquinas"&&e.push("p.esquinas"),c.tono===!1&&e.push("sin tono"),c.filtro===1&&e.push("filtro x1")),c.puntos&&e.push(String(c.puntos[1])),c.aa&&e.push("bordes"),c.todos&&e.push("todos karts");let r=e.join("+")||"normal";return c.fps===60&&(r+=" a 60"),c.repetida&&(r+=" (otra vez)"),`${te[c.c]} ${c.j}J ${r}`}function O(c){return()=>{c|=0,c=c+1831565813|0;let e=Math.imul(c^c>>>15,1|c);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const E=4096;class U{constructor(){this.dt=new Float32Array(E),this.pensar=new Float32Array(E),this.dibujar=new Float32Array(E),this.dibujos=new Float32Array(E),this.tris=new Float32Array(E),this.borrar()}borrar(){this.n=0,this.sondas=0,this.sondaTotal=0,this.sondaProc=0}apuntar(e,t,r,s,a){if(this.n>=E)return;const i=this.n++;this.dt[i]=e,this.pensar[i]=t,this.dibujar[i]=r,this.dibujos[i]=s,this.tris[i]=a}resumen(e){const t=this.n;if(t<5)return null;const r=n=>Array.from(n.subarray(0,t)),s=n=>n.reduce((p,$)=>p+$,0)/n.length,a=n=>[...n].sort((p,$)=>p-$)[Math.floor(n.length*.95)],i=r(this.dt),l=r(this.pensar),h=r(this.dibujar),d=r(this.dibujos),u=r(this.tris),v=i.reduce((n,p)=>n+p,0);let b=0,f=0,L=0;for(const n of i)n<e*1.25?b++:n<e*1.75?f++:L++;let g=1/0,x=0,S=0;for(const n of i)x+=n,S++,x>=1e3&&(g=Math.min(g,S*1e3/x),x=0,S=0);const o=n=>Math.round(n*10)/10;return{n:t,fps:o(t*1e3/v),tarde:Math.round((f+L)*100/t),bien:Math.round(b*100/t),tarde1:Math.round(f*100/t),tarde2:Math.round(L*100/t),p95:Math.round(a(i)),max:Math.round(Math.max(...i)),peorSeg:g===1/0?null:o(g),pensar:o(s(l)),pensar95:o(a(l)),dibujar:o(s(h)),dibujar95:o(a(h)),dibujos:Math.round(s(d)),dibujosMax:Math.max(...d),trisK:Math.round(s(u)/1e3),trisMaxK:Math.round(Math.max(...u)/1e3),sonda:this.sondas?o(this.sondaTotal/this.sondas):null,sondaProc:this.sondas?o(this.sondaProc/this.sondas):null}}}class ie{constructor(e){this.game=e,this.gs=e.gameScene,this.salida=new U,this.enCarrera=new U,this.actual=null,this.saltar=!1,this.px=new Uint8Array(4),this.deshacer=[],this.pagina=0,this.arribas=0,this.estado=this.leer(),(!this.estado||this.estado.version!==j)&&(this.estado={version:j,i:0,empezada:null,resultados:[],errores:[],ficha:null,inicio:Date.now(),fin:null}),this.gs.setAutoResolution(!1),window.addEventListener("error",t=>{this.estado.errores.length<6&&this.estado.errores.push(String(t.message||t).slice(0,120))}),this.crearCartel(),window.addEventListener("keydown",t=>this.tecla(t),!0),this.estado.fin?this.mostrarResultados():setTimeout(()=>this.empezar(),1200)}leer(){try{return JSON.parse(localStorage.getItem(P))}catch{return null}}guardar(){try{localStorage.setItem(P,JSON.stringify(this.estado))}catch{}}crearCartel(){const e=document.createElement("div");e.id="prueba",e.style.cssText='position:fixed;left:0;right:0;top:0;z-index:99999;color:#fff;font-family:"Droid Sans Mono","DejaVu Sans Mono",monospace;font-size:20px;line-height:1.3;',document.body.appendChild(e),this.el=e}avisar(e){this.el.style.bottom="auto",this.el.style.background="rgba(0,0,0,0.72)",this.el.style.padding="30px 70px 8px",this.el.textContent=e}async empezar(){this.estado.ficha||(this.avisar("🔬 PRUEBA DE LA TELE · mirando cómo es el aparato… no toques nada"),this.estado.ficha=await this.hacerFicha(),this.guardar()),this.siguiente()}siguiente(){const e=this.estado;if(e.empezada!==null&&e.empezada===e.i&&(e.resultados.push({i:e.i,nombre:D(M[e.i]),fallo:!0,motivo:"colgó la app"}),e.i++,e.empezada=null,this.guardar()),e.i>=M.length){e.fin=Date.now(),this.guardar(),this.game.backToTitle(),z.stopMusic(),this.mostrarResultados();return}const t=M[e.i];if(!!t.aa!==H){this.avisar("🔬 PRUEBA DE LA TELE · cambiando los bordes suavizados…"),location.replace(location.pathname+"?tele&prueba"+(t.aa?"&aa=1":"")+(I?"&rapida":""));return}const r=Math.ceil((M.length-e.i)*.5);this.avisar(`🔬 PRUEBA ${e.i+1} de ${M.length} · ${D(t)} · no toques nada (quedan unos ${r} min)`),e.empezada=e.i,this.guardar(),setTimeout(()=>{try{this.prepararCarrera(t)}catch(s){this.abandonar("error: "+String(s&&s.message||s).slice(0,60))}},120),clearTimeout(this.vigilante),this.vigilante=setTimeout(()=>this.abandonar("no terminó"),N+45e3)}abandonar(e){clearTimeout(this.vigilante),this.actual=null,this.deshacerCambios();const t=this.estado;t.resultados.push({i:t.i,nombre:D(M[t.i]),fallo:!0,motivo:e}),t.errores.length<6&&t.errores.push(`${D(M[t.i])}: ${e}`),t.i++,t.empezada=null,this.guardar(),setTimeout(()=>this.siguiente(),300)}deshacerCambios(){for(const e of this.deshacer.reverse())try{e()}catch{}this.deshacer=[],q.tele.maxPixels=ee,this.gs.applyPixelRatio()}prepararCarrera(e){const t=this.game,r=this.gs;if(this.deshacer=[],Math.random=O(20261112),e.todos){const i=w[e.j],l=i.rivals;i.rivals=11,this.deshacer.push(()=>{i.rivals=l})}if(e.fps){const i=A.fps;A.fps=e.fps,this.deshacer.push(()=>{A.fps=i})}if(e.puntos){const i=w[e.j],l=i.pixels;i.pixels=e.puntos[0]*e.puntos[1],this.deshacer.push(()=>{i.pixels=l})}t.setup.players=e.j,t.setup.mode="vs",t.setup.cc=100,t.setup.drivers=["mario","luigi","peach","toad"].slice(0,e.j),t.setup.vehicles=["standard","standard","standard","standard"].slice(0,e.j),t.startRace(e.c,!0);const s=t.race,a=[];if(t.input.getPlayerControls=i=>{if(s.state==="COUNTDOWN")return{};const l=s.humans[i];return l?a[i]&&(s.stepCount+i)%3!==0?(a[i].item=!1,a[i]):(a[i]={...l.ai.compute(3/120,s)},a[i]):{}},e.pintura&&this.cambiarPintura(e.pintura),e.tono===!1){const i=r.renderer.toneMapping;r.renderer.toneMapping=W,this.deshacer.push(()=>{r.renderer.toneMapping=i})}e.filtro&&this.cambiarFiltro(e.filtro),r.warmUp(t.views[0].chase.camera),this.salida.borrar(),this.enCarrera.borrar(),this.saltar=!0,this.actual={p:e,cuenta:0,empezo:performance.now()}}cambiarPintura(e){const t=new Map,r=[],s=a=>{if(!a||!a.isMeshStandardMaterial||Object.prototype.hasOwnProperty.call(a,"onBeforeCompile"))return a;if(!t.has(a)){const i={color:a.color,map:a.map,vertexColors:a.vertexColors,transparent:a.transparent,opacity:a.opacity,side:a.side,alphaTest:a.alphaTest,fog:a.fog,depthWrite:a.depthWrite,depthTest:a.depthTest,emissiveMap:a.emissiveMap},l=e==="esquinas"?new Q({...i,emissive:a.emissive.clone().multiplyScalar(a.emissiveIntensity)}):new J({...i,emissive:a.emissive,emissiveIntensity:a.emissiveIntensity,flatShading:a.flatShading});l.polygonOffset=a.polygonOffset,l.polygonOffsetFactor=a.polygonOffsetFactor,l.polygonOffsetUnits=a.polygonOffsetUnits,l.toneMapped=a.toneMapped,e==="esquinas"&&a.map&&l.uniforms.mapTransform&&(a.map.updateMatrix(),l.uniforms.mapTransform.value.copy(a.map.matrix)),t.set(a,l)}return t.get(a)};this.game.scene.traverse(a=>{!a.isMesh||!a.material||(r.push([a,a.material]),a.material=Array.isArray(a.material)?a.material.map(s):s(a.material))}),this.deshacer.push(()=>{for(const[a,i]of r)a.material=i;for(const a of t.values())a.dispose()})}cambiarFiltro(e){const t=new Map;this.game.scene.traverse(r=>{if(r.material)for(const s of[].concat(r.material)){const a=s&&s.map;!a||a.isDataArrayTexture||t.has(a)||!(a.anisotropy>e)||(t.set(a,a.anisotropy),a.anisotropy=e,a.needsUpdate=!0)}}),this.deshacer.push(()=>{for(const[r,s]of t)r.anisotropy=s,r.needsUpdate=!0})}imagen(e,t,r,s){const a=this.actual,i=this.game.race;if(!a||!i||!s||this.game.state!=="RACE")return;let l=null;i.state==="COUNTDOWN"?i.countdown<=2.5&&(l=this.salida):i.time<C?l=this.salida:i.time<C+Z&&(l=this.enCarrera);const h=performance.now()-a.empezo>N;if(i.state!=="COUNTDOWN"&&!l||h){this.terminarCarrera(h);return}if(l){if(this.saltar){this.saltar=!1;return}l.apuntar(e,t,r,this.gs.frameCalls,this.gs.frameTris),++a.cuenta%40===8&&(this.sonda(l,s),this.saltar=!0)}}sonda(e,t){const r=this.gs.renderer.getContext();r.readPixels(0,0,1,1,r.RGBA,r.UNSIGNED_BYTE,this.px);const s=performance.now();this.gs.render(t);const a=performance.now();r.readPixels(0,0,1,1,r.RGBA,r.UNSIGNED_BYTE,this.px);const i=performance.now();e.sondas++,e.sondaProc+=a-s,e.sondaTotal+=i-s}terminarCarrera(e){const t=this.actual;this.actual=null;const r=1e3/A.fps,s=this.gs.renderer.domElement,a=performance.memory?Math.round(performance.memory.usedJSHeapSize/1048576):null;this.estado.resultados.push({i:this.estado.i,nombre:D(t.p),cortada:!!e,res:`${s.width}x${s.height}${this.gs.renderer.getContext().getContextAttributes().antialias?"*":""}`,karts:this.game.race?this.game.race.karts.length:0,memoria:a,carrera:this.enCarrera.resumen(r),salida:this.salida.resumen(r)}),clearTimeout(this.vigilante),this.deshacerCambios(),this.estado.i++,this.estado.empezada=null,this.guardar(),setTimeout(()=>this.siguiente(),300)}async hacerFicha(){const e=this.gs,t=e.renderer.getContext(),r={},s=d=>t.getExtension(d),a=s("WEBGL_debug_renderer_info");r.grafica=a?t.getParameter(a.UNMASKED_RENDERER_WEBGL):t.getParameter(t.RENDERER),r.fabricante=a?t.getParameter(a.UNMASKED_VENDOR_WEBGL):t.getParameter(t.VENDOR),r.webgl=t.getParameter(t.VERSION),r.imagenMax=t.getParameter(t.MAX_TEXTURE_SIZE),r.muestrasMax=t.MAX_SAMPLES?t.getParameter(t.MAX_SAMPLES):"-";const i=s("EXT_texture_filter_anisotropic");r.filtroMax=i?t.getParameter(i.MAX_TEXTURE_MAX_ANISOTROPY_EXT):1;const l=t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT);r.precisionAlta=l?l.precision:0;const h=["WEBGL_multi_draw","EXT_disjoint_timer_query_webgl2","KHR_parallel_shader_compile","WEBGL_compressed_texture_astc","WEBGL_compressed_texture_etc","EXT_color_buffer_float","EXT_color_buffer_half_float","OES_texture_float_linear","WEBGL_provoking_vertex"];return r.extras=h.map(d=>`${s(d)?"SI":"no"} ${d.replace(/^(WEBGL|EXT|KHR|OES)_/,"")}`),r.bordesSuaves=t.getContextAttributes().antialias,r.navegador=navigator.userAgent,r.nucleos=navigator.hardwareConcurrency||"?",r.memoriaGB=navigator.deviceMemory||"?",r.pantalla=`${screen.width}x${screen.height} · ventana ${window.innerWidth}x${window.innerHeight} · zoom ${window.devicePixelRatio}`,r.lienzo=`${e.renderer.domElement.width}x${e.renderer.domElement.height}`,r.pantallaMs=await new Promise(d=>{const u=[];let v=0;const b=f=>{v&&u.push(f-v),v=f,u.length<90?requestAnimationFrame(b):d(Math.round(u.sort((L,g)=>L-g)[45]*10)/10)};requestAnimationFrame(b)}),r.pasoChamp=this.medirPaso(0),r.pasoMinec=this.medirPaso(3),r}medirPaso(e){try{const t=new X(null,e),r=V.slice(0,7).map((l,h)=>({profile:l,vehicle:R[h%R.length],isPlayer:!1})),s=new K({track:t,participants:r,cc:100,laps:3,rng:O(7),aiEvery:3});for(;s.state==="COUNTDOWN";)s.step(1/120);for(let l=0;l<240;l++)s.step(1/120);const a=720,i=performance.now();for(let l=0;l<a;l++)s.step(1/120);return Math.round((performance.now()-i)*1e3/a)}catch(t){return"error: "+String(t.message||t).slice(0,40)}}mostrarResultados(){const e=this.estado,t=e.ficha||{},r=e.fin?Math.round((e.fin-e.inicio)/6e4):"?",s=[],a=[`Gráfica:      ${t.grafica}  (${t.fabricante})`,`WebGL:        ${t.webgl}`,`Navegador:    ${String(t.navegador||"").slice(0,78)}`,`              ${String(t.navegador||"").slice(78,160)}`,`Procesador:   ${t.nucleos} núcleos · memoria ${t.memoriaGB} GB`,`Pantalla:     ${t.pantalla}`,`Se dibuja a:  ${t.lienzo} · la tele pinta cada ${t.pantallaMs} ms`,`Imagen máx:   ${t.imagenMax} · muestras máx ${t.muestrasMax} · filtro máx ${t.filtroMax} · precisión alta ${t.precisionAlta}`,`Pensar:       ${t.pasoChamp} µs por paso (Champiñón) · ${t.pasoMinec} µs (Minecraft), 7 karts sin gráficos`,`Extras:       ${(t.extras||[]).slice(0,3).join(" · ")}`,`              ${(t.extras||[]).slice(3,6).join(" · ")}`,`              ${(t.extras||[]).slice(6).join(" · ")}`,`Prueba:       versión ${j} · ${e.resultados.length} carreras · ${r} min · ${new Date(e.inicio).toLocaleString()}`,`Fallos:       ${e.resultados.filter(o=>o.fallo).length} colgadas · ${e.resultados.filter(o=>o.cortada).length} cortadas por lentas`,...e.errores.length?e.errores.map((o,n)=>`Error ${n+1}:      ${o}`):["Errores:      ninguno"]];s.push({titulo:"FICHA DEL APARATO",lineas:a,pie:""});const i=(o,n)=>(o==null?"-":String(o)).padStart(n),l=o=>`${String(o.i+1).padStart(2)} ${o.nombre.padEnd(26).slice(0,26)}`,h=17,d=" # prueba                     |  FPS tarde p95 pens  dib graf dibj trik |  FPS tarde dibMx",u=o=>{if(o.fallo)return`${l(o)} |  FALLÓ: ${o.motivo||""}`;const n=o.carrera||{},p=o.salida||{};return`${l(o)} |${i(n.fps,5)}${i(n.tarde,5)}%${i(n.p95,4)}${i(n.pensar,5)}${i(n.dibujar,5)}${i(n.sonda,5)}${i(n.dibujos,5)}${i(n.trisK,5)} |${i(p.fps,5)}${i(p.tarde,5)}%${i(p.dibujosMax,6)}${o.cortada?" ✂":""}`},v="CARRERA (izquierda) y SALIDA (derecha). FPS = imágenes por segundo · tarde = % de imágenes que llegan tarde · p95 = ms de las imágenes lentas · pens/dib = ms del procesador en pensar y en dibujar · graf = ms hasta que la gráfica acaba una imagen entera · dibj = órdenes de dibujo · trik = miles de triángulos",b=" # prueba                     |  puntitos  bien 1tar 2tar  max pe95 di95 gPro peor  mem karts",f=o=>{if(o.fallo)return`${l(o)} |  FALLÓ: ${o.motivo||""}`;const n=o.carrera||{};return`${l(o)} |${i(o.res,10)}${i(n.bien,5)}%${i(n.tarde1,4)}%${i(n.tarde2,4)}%${i(n.max,5)}${i(n.pensar95,5)}${i(n.dibujar95,5)}${i(n.sondaProc,5)}${i(n.peorSeg,5)}${i(o.memoria,5)}${i(o.karts,6)}`},L='Detalle de la CARRERA. puntitos = a qué tamaño se dibuja (con * = bordes suavizados de verdad) · bien / 1tar / 2tar = % de imágenes a tiempo, una pantalla tarde, dos o más · max = la imagen más lenta (ms) · pe95 / di95 = pensar y dibujar en las imágenes lentas · gPro = parte del procesador dentro de "graf" · peor = FPS del peor segundo · mem = memoria del programa (MB)',g=" # prueba                     |  FPS tarde p95  max pens  dib graf gPro dibj dibMx trik trMx",x=o=>{if(o.fallo)return`${l(o)} |  FALLÓ: ${o.motivo||""}`;const n=o.salida||{};return`${l(o)} |${i(n.fps,5)}${i(n.tarde,5)}%${i(n.p95,4)}${i(n.max,5)}${i(n.pensar,5)}${i(n.dibujar,5)}${i(n.sonda,5)}${i(n.sondaProc,5)}${i(n.dibujos,5)}${i(n.dibujosMax,6)}${i(n.trisK,5)}${i(n.trisMaxK,5)}`},S="La SALIDA: final de la cuenta atrás y primeros segundos, con todos los karts juntos. Mismas columnas que en RESULTADOS · dibMx y trMx = el máximo de órdenes de dibujo y de miles de triángulos en una imagen";for(const[o,n,p,$]of[["RESULTADOS",d,u,v],["DETALLE",b,f,L],["SALIDA",g,x,S]])for(let y=0;y<e.resultados.length;y+=h){const T=e.resultados.slice(y,y+h);s.push({titulo:`${o} · carreras ${y+1} a ${y+T.length}`,lineas:[n,"-".repeat(n.length),...T.map(p)],pie:$})}this.paginas=s,this.pagina=Math.min(this.pagina,s.length-1),this.pintarPagina()}pintarPagina(){const e=this.paginas[this.pagina],t=this.el;t.style.bottom="0",t.style.background="#000",t.style.padding="34px 60px",t.textContent="";const r=(i,l,h)=>{const d=document.createElement(i);return d.textContent=l,d.style.cssText=h,t.appendChild(d),d};r("div",`🔬 SUPERKART PRUEBA · ${e.titulo}`,"font-size:26px;font-weight:bold;color:#fde047;margin-bottom:10px;");const s=r("pre",e.lineas.join(`
`),"margin:0;font:inherit;white-space:pre;color:#fff;display:inline-block;"),a=t.clientWidth-120;s.offsetWidth>a&&(s.style.fontSize=`${Math.floor(20*a/s.offsetWidth*10)/10}px`),e.pie&&r("div",e.pie,"font-size:15px;color:#94a3b8;margin-top:10px;white-space:normal;"),r("div",`Página ${this.pagina+1} de ${this.paginas.length} · HAZ UNA FOTO DE CADA PÁGINA · ► siguiente · ◄ anterior · ▲ tres veces = repetir la prueba`,"position:absolute;left:60px;right:60px;bottom:30px;font-size:18px;color:#4ade80;")}tecla(e){if(e.stopImmediatePropagation(),e.preventDefault(),!this.paginas||e.repeat)return;const t=e.code||e.key;if(t==="ArrowRight"||t==="Enter"?this.pagina=(this.pagina+1)%this.paginas.length:t==="ArrowLeft"&&(this.pagina=(this.pagina+this.paginas.length-1)%this.paginas.length),t==="ArrowUp"){if(++this.arribas>=3){try{localStorage.removeItem(P)}catch{}location.replace(location.pathname+"?tele&prueba"+(I?"&rapida":""));return}}else this.arribas=0;this.pintarPagina()}}export{ie as ModoPrueba};

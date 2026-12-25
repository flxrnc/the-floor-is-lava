var Iu=Object.defineProperty;var $e=(s,t,e)=>()=>{if(e)throw e[0];try{return s&&(t=s(s=0)),t}catch(i){throw e=[i],i}};var ar=(s,t)=>{for(var e in t)Iu(s,e,{get:t[e],enumerable:!0})};function dn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Oe[s&255]+Oe[s>>8&255]+Oe[s>>16&255]+Oe[s>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]).toLowerCase()}function Ie(s,t,e){return Math.max(t,Math.min(e,s))}function Id(s,t){return(s%t+t)%t}function Ya(s,t,e){return(1-e)*s+e*t}function Ll(s){return(s&s-1)===0&&s!==0}function Io(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Yi(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function se(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}function zh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Vr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Dd(){let s=Vr("canvas");return s.style.display="block",s}function Us(s){s in Il||(Il[s]=!0,console.warn(s))}function us(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Za(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function $a(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Hr.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function to(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){Tn.fromArray(s,r);let a=n.x*Math.abs(Tn.x)+n.y*Math.abs(Tn.y)+n.z*Math.abs(Tn.z),c=t.dot(Tn),l=e.dot(Tn),h=i.dot(Tn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}function lo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}function jd(s,t,e,i,n,r,o,a){let c;if(t.side===Ge?c=i.intersectTriangle(o,r,n,!0,a):c=i.intersectTriangle(n,r,o,t.side===Di,a),c===null)return null;Sr.copy(a),Sr.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Sr);return l<e.near||l>e.far?null:{distance:l,point:Sr.clone(),object:s}}function Tr(s,t,e,i,n,r,o,a,c,l){s.getVertexPosition(a,es),s.getVertexPosition(c,is),s.getVertexPosition(l,ns);let h=jd(s,t,e,i,es,is,ns,wr);if(h){n&&(_r.fromBufferAttribute(n,a),yr.fromBufferAttribute(n,c),Mr.fromBufferAttribute(n,l),h.uv=os.getInterpolation(wr,es,is,ns,_r,yr,Mr,new at)),r&&(_r.fromBufferAttribute(r,a),yr.fromBufferAttribute(r,c),Mr.fromBufferAttribute(r,l),h.uv1=os.getInterpolation(wr,es,is,ns,_r,yr,Mr,new at),h.uv2=h.uv1),o&&(ql.fromBufferAttribute(o,a),Xl.fromBufferAttribute(o,c),jl.fromBufferAttribute(o,l),h.normal=os.getInterpolation(wr,es,is,ns,ql,Xl,jl,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new P,materialIndex:0};os.getNormal(es,is,ns,u.normal),h.face=u}return h}function xs(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Ke(s){let t={};for(let e=0;e<s.length;e++){let i=xs(s[e]);for(let n in i)t[n]=i[n]}return t}function Kd(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function kh(s){return s.getRenderTarget()===null?s.outputColorSpace:ne.workingColorSpace}function Bh(){let s=null,t=!1,e=null,i=null;function n(r,o){e(r,o),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function tf(s,t){let e=t.isWebGL2,i=new WeakMap;function n(l,h){let u=l.array,f=l.usage,p=u.byteLength,g=s.createBuffer();s.bindBuffer(h,g),s.bufferData(h,u,f),l.onUploadCallback();let x;if(u instanceof Float32Array)x=s.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)x=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=s.SHORT;else if(u instanceof Uint32Array)x=s.UNSIGNED_INT;else if(u instanceof Int32Array)x=s.INT;else if(u instanceof Int8Array)x=s.BYTE;else if(u instanceof Uint8Array)x=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:p}}function r(l,h,u){let f=h.array,p=h._updateRange,g=h.updateRanges;if(s.bindBuffer(u,l),p.count===-1&&g.length===0&&s.bufferSubData(u,0,f),g.length!==0){for(let x=0,m=g.length;x<m;x++){let d=g[x];e?s.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count):s.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f.subarray(d.start,d.start+d.count))}h.clearUpdateRanges()}p.count!==-1&&(e?s.bufferSubData(u,p.offset*f.BYTES_PER_ELEMENT,f,p.offset,p.count):s.bufferSubData(u,p.offset*f.BYTES_PER_ELEMENT,f.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),i.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=i.get(l);h&&(s.deleteBuffer(h.buffer),i.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let f=i.get(l);(!f||f.version<l.version)&&i.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=i.get(l);if(u===void 0)i.set(l,n(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:o,remove:a,update:c}}function Nm(s,t,e,i,n,r,o){let a=new Ut(0),c=r===!0?0:1,l,h,u=null,f=0,p=null;function g(m,d){let v=!1,b=d.isScene===!0?d.background:null;b&&b.isTexture&&(b=(d.backgroundBlurriness>0?e:t).get(b)),b===null?x(a,c):b&&b.isColor&&(x(b,1),v=!0);let y=s.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),b&&(b.isCubeTexture||b.mapping===da)?(h===void 0&&(h=new zt(new Ui(1,1,1),new ye({name:"BackgroundCubeMaterial",uniforms:xs(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,h.material.toneMapped=ne.getTransfer(b.colorSpace)!==ue,(u!==b||f!==b.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,u=b,f=b.version,p=s.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new zt(new ti(2,2),new ye({name:"BackgroundMaterial",uniforms:xs(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,l.material.toneMapped=ne.getTransfer(b.colorSpace)!==ue,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,u=b,f=b.version,p=s.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function x(m,d){m.getRGB(Ar,kh(s)),i.buffers.color.setClear(Ar.r,Ar.g,Ar.b,d,o)}return{getClearColor:function(){return a},setClearColor:function(m,d=1){a.set(m),c=d,x(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,x(a,c)},render:g}}function Fm(s,t,e,i){let n=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},c=m(null),l=c,h=!1;function u(C,D,L,k,q){let j=!1;if(o){let Y=x(k,L,D);l!==Y&&(l=Y,p(l.object)),j=d(C,k,L,q),j&&v(C,k,L,q)}else{let Y=D.wireframe===!0;(l.geometry!==k.id||l.program!==L.id||l.wireframe!==Y)&&(l.geometry=k.id,l.program=L.id,l.wireframe=Y,j=!0)}q!==null&&e.update(q,s.ELEMENT_ARRAY_BUFFER),(j||h)&&(h=!1,U(C,D,L,k),q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function f(){return i.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function p(C){return i.isWebGL2?s.bindVertexArray(C):r.bindVertexArrayOES(C)}function g(C){return i.isWebGL2?s.deleteVertexArray(C):r.deleteVertexArrayOES(C)}function x(C,D,L){let k=L.wireframe===!0,q=a[C.id];q===void 0&&(q={},a[C.id]=q);let j=q[D.id];j===void 0&&(j={},q[D.id]=j);let Y=j[k];return Y===void 0&&(Y=m(f()),j[k]=Y),Y}function m(C){let D=[],L=[],k=[];for(let q=0;q<n;q++)D[q]=0,L[q]=0,k[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:L,attributeDivisors:k,object:C,attributes:{},index:null}}function d(C,D,L,k){let q=l.attributes,j=D.attributes,Y=0,J=L.getAttributes();for(let et in J)if(J[et].location>=0){let K=q[et],it=j[et];if(it===void 0&&(et==="instanceMatrix"&&C.instanceMatrix&&(it=C.instanceMatrix),et==="instanceColor"&&C.instanceColor&&(it=C.instanceColor)),K===void 0||K.attribute!==it||it&&K.data!==it.data)return!0;Y++}return l.attributesNum!==Y||l.index!==k}function v(C,D,L,k){let q={},j=D.attributes,Y=0,J=L.getAttributes();for(let et in J)if(J[et].location>=0){let K=j[et];K===void 0&&(et==="instanceMatrix"&&C.instanceMatrix&&(K=C.instanceMatrix),et==="instanceColor"&&C.instanceColor&&(K=C.instanceColor));let it={};it.attribute=K,K&&K.data&&(it.data=K.data),q[et]=it,Y++}l.attributes=q,l.attributesNum=Y,l.index=k}function b(){let C=l.newAttributes;for(let D=0,L=C.length;D<L;D++)C[D]=0}function y(C){M(C,0)}function M(C,D){let L=l.newAttributes,k=l.enabledAttributes,q=l.attributeDivisors;L[C]=1,k[C]===0&&(s.enableVertexAttribArray(C),k[C]=1),q[C]!==D&&((i.isWebGL2?s:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](C,D),q[C]=D)}function w(){let C=l.newAttributes,D=l.enabledAttributes;for(let L=0,k=D.length;L<k;L++)D[L]!==C[L]&&(s.disableVertexAttribArray(L),D[L]=0)}function A(C,D,L,k,q,j,Y){Y===!0?s.vertexAttribIPointer(C,D,L,q,j):s.vertexAttribPointer(C,D,L,k,q,j)}function U(C,D,L,k){if(i.isWebGL2===!1&&(C.isInstancedMesh||k.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;b();let q=k.attributes,j=L.getAttributes(),Y=D.defaultAttributeValues;for(let J in j){let et=j[J];if(et.location>=0){let G=q[J];if(G===void 0&&(J==="instanceMatrix"&&C.instanceMatrix&&(G=C.instanceMatrix),J==="instanceColor"&&C.instanceColor&&(G=C.instanceColor)),G!==void 0){let K=G.normalized,it=G.itemSize,ht=e.get(G);if(ht===void 0)continue;let lt=ht.buffer,vt=ht.type,Rt=ht.bytesPerElement,bt=i.isWebGL2===!0&&(vt===s.INT||vt===s.UNSIGNED_INT||G.gpuType===Ah);if(G.isInterleavedBufferAttribute){let qt=G.data,B=qt.stride,Ee=G.offset;if(qt.isInstancedInterleavedBuffer){for(let _t=0;_t<et.locationSize;_t++)M(et.location+_t,qt.meshPerAttribute);C.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=qt.meshPerAttribute*qt.count)}else for(let _t=0;_t<et.locationSize;_t++)y(et.location+_t);s.bindBuffer(s.ARRAY_BUFFER,lt);for(let _t=0;_t<et.locationSize;_t++)A(et.location+_t,it/et.locationSize,vt,K,B*Rt,(Ee+it/et.locationSize*_t)*Rt,bt)}else{if(G.isInstancedBufferAttribute){for(let qt=0;qt<et.locationSize;qt++)M(et.location+qt,G.meshPerAttribute);C.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let qt=0;qt<et.locationSize;qt++)y(et.location+qt);s.bindBuffer(s.ARRAY_BUFFER,lt);for(let qt=0;qt<et.locationSize;qt++)A(et.location+qt,it/et.locationSize,vt,K,it*Rt,it/et.locationSize*qt*Rt,bt)}}else if(Y!==void 0){let K=Y[J];if(K!==void 0)switch(K.length){case 2:s.vertexAttrib2fv(et.location,K);break;case 3:s.vertexAttrib3fv(et.location,K);break;case 4:s.vertexAttrib4fv(et.location,K);break;default:s.vertexAttrib1fv(et.location,K)}}}}w()}function _(){N();for(let C in a){let D=a[C];for(let L in D){let k=D[L];for(let q in k)g(k[q].object),delete k[q];delete D[L]}delete a[C]}}function T(C){if(a[C.id]===void 0)return;let D=a[C.id];for(let L in D){let k=D[L];for(let q in k)g(k[q].object),delete k[q];delete D[L]}delete a[C.id]}function F(C){for(let D in a){let L=a[D];if(L[C.id]===void 0)continue;let k=L[C.id];for(let q in k)g(k[q].object),delete k[q];delete L[C.id]}}function N(){O(),h=!0,l!==c&&(l=c,p(l.object))}function O(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:N,resetDefaultState:O,dispose:_,releaseStatesOfGeometry:T,releaseStatesOfProgram:F,initAttributes:b,enableAttribute:y,disableUnusedAttributes:w}}function zm(s,t,e,i){let n=i.isWebGL2,r;function o(h){r=h}function a(h,u){s.drawArrays(r,h,u),e.update(u,r,1)}function c(h,u,f){if(f===0)return;let p,g;if(n)p=s,g="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](r,h,u,f),e.update(u,r,f)}function l(h,u,f){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<f;g++)this.render(h[g],u[g]);else{p.multiDrawArraysWEBGL(r,h,0,u,0,f);let g=0;for(let x=0;x<f;x++)g+=u[x];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function Om(s,t,e){let i;function n(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),m=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),d=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=f>0,y=o||t.has("OES_texture_float"),M=b&&y,w=o?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:n,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:p,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:m,maxVaryings:d,maxFragmentUniforms:v,vertexTextures:b,floatFragmentTextures:y,floatVertexTextures:M,maxSamples:w}}function km(s){let t=this,e=null,i=0,n=!1,r=!1,o=new Ki,a=new Vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||i!==0||n;return n=f,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,d=s.get(u);if(!n||g===null||g.length===0||r&&!m)r?h(null):l();else{let v=r?0:i,b=v*4,y=d.clippingState||null;c.value=y,y=h(g,f,b,p);for(let M=0;M!==b;++M)y[M]=e[M];d.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let d=p+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<d)&&(m=new Float32Array(d));for(let b=0,y=p;b!==x;++b,y+=4)o.copy(u[b]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Bm(s){let t=new WeakMap;function e(o,a){return a===Eo?o.mapping=fs:a===Ao&&(o.mapping=ps),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Eo||a===Ao)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Fo(c.height/2);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",n),e(l.texture,o.mapping)}else return null}}return o}function n(o){let a=o.target;a.removeEventListener("dispose",n);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}function Gm(s){let t=[],e=[],i=[],n=s,r=s-cs+1+Kl.length;for(let o=0;o<r;o++){let a=Math.pow(2,n);e.push(a);let c=1/a;o>s-cs?c=Kl[o-s+cs-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,d=1,v=new Float32Array(x*g*p),b=new Float32Array(m*g*p),y=new Float32Array(d*g*p);for(let w=0;w<p;w++){let A=w%3*2/3-1,U=w>2?0:-1,_=[A,U,0,A+2/3,U,0,A+2/3,U+1,0,A,U,0,A+2/3,U+1,0,A,U+1,0];v.set(_,x*g*w),b.set(f,m*g*w);let T=[w,w,w,w,w,w];y.set(T,d*g*w)}let M=new Jt;M.setAttribute("position",new Tt(v,x)),M.setAttribute("uv",new Tt(b,m)),M.setAttribute("faceIndex",new Tt(y,d)),t.push(M),n>cs&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Zl(s,t,e){let i=new Ze(s,t,e);return i.texture.mapping=da,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Rr(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function Vm(s,t,e){let i=new Float32Array(Pn),n=new P(0,1,0);return new ye({name:"SphericalGaussianBlur",defines:{n:Pn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:bc(),fragmentShader:`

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
		`,blending:hn,depthTest:!1,depthWrite:!1})}function $l(){return new ye({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bc(),fragmentShader:`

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
		`,blending:hn,depthTest:!1,depthWrite:!1})}function Ql(){return new ye({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hn,depthTest:!1,depthWrite:!1})}function bc(){return`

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
	`}function Hm(s){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Eo||c===Ao,h=c===fs||c===ps;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new Jr(s)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(l&&u&&u.height>0||h&&u&&n(u)){e===null&&(e=new Jr(s));let f=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function n(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Wm(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let n=e(i);return n===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function qm(s,t,e,i){let n={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,d=x.length;m<d;m++)t.remove(x[m])}f.removeEventListener("dispose",o),delete n[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return n[f.id]===!0||(f.addEventListener("dispose",o),n[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let g in f)t.update(f[g],s.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let x=p[g];for(let m=0,d=x.length;m<d;m++)t.update(x[m],s.ARRAY_BUFFER)}}function l(u){let f=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let v=p.array;x=p.version;for(let b=0,y=v.length;b<y;b+=3){let M=v[b+0],w=v[b+1],A=v[b+2];f.push(M,w,w,A,A,M)}}else if(g!==void 0){let v=g.array;x=g.version;for(let b=0,y=v.length/3-1;b<y;b+=3){let M=b+0,w=b+1,A=b+2;f.push(M,w,w,A,A,M)}}else return;let m=new(zh(f)?Kr:jr)(f,1);m.version=x;let d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Xm(s,t,e,i){let n=i.isWebGL2,r;function o(p){r=p}let a,c;function l(p){a=p.type,c=p.bytesPerElement}function h(p,g){s.drawElements(r,g,a,p*c),e.update(g,r,1)}function u(p,g,x){if(x===0)return;let m,d;if(n)m=s,d="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[d](r,g,a,p*c,x),e.update(g,r,x)}function f(p,g,x){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<x;d++)this.render(p[d]/c,g[d]);else{m.multiDrawElementsWEBGL(r,g,0,a,p,0,x);let d=0;for(let v=0;v<x;v++)d+=g[v];e.update(d,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function jm(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Km(s,t){return s[0]-t[0]}function Ym(s,t){return Math.abs(t[1])-Math.abs(s[1])}function Jm(s,t,e){let i={},n=new Float32Array(8),r=new WeakMap,o=new Yt,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,u){let f=l.morphTargetInfluences;if(t.isWebGL2===!0){let p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=p!==void 0?p.length:0,x=r.get(h);if(x===void 0||x.count!==g){let C=function(){N.dispose(),r.delete(h),h.removeEventListener("dispose",C)};x!==void 0&&x.texture.dispose();let v=h.morphAttributes.position!==void 0,b=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,M=h.morphAttributes.position||[],w=h.morphAttributes.normal||[],A=h.morphAttributes.color||[],U=0;v===!0&&(U=1),b===!0&&(U=2),y===!0&&(U=3);let _=h.attributes.position.count*U,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let F=new Float32Array(_*T*4*g),N=new bs(F,_,T,g);N.type=ln,N.needsUpdate=!0;let O=U*4;for(let D=0;D<g;D++){let L=M[D],k=w[D],q=A[D],j=_*T*4*D;for(let Y=0;Y<L.count;Y++){let J=Y*O;v===!0&&(o.fromBufferAttribute(L,Y),F[j+J+0]=o.x,F[j+J+1]=o.y,F[j+J+2]=o.z,F[j+J+3]=0),b===!0&&(o.fromBufferAttribute(k,Y),F[j+J+4]=o.x,F[j+J+5]=o.y,F[j+J+6]=o.z,F[j+J+7]=0),y===!0&&(o.fromBufferAttribute(q,Y),F[j+J+8]=o.x,F[j+J+9]=o.y,F[j+J+10]=o.z,F[j+J+11]=q.itemSize===4?o.w:1)}}x={count:g,texture:N,size:new at(_,T)},r.set(h,x),h.addEventListener("dispose",C)}let m=0;for(let v=0;v<f.length;v++)m+=f[v];let d=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(s,"morphTargetBaseInfluence",d),u.getUniforms().setValue(s,"morphTargetInfluences",f),u.getUniforms().setValue(s,"morphTargetsTexture",x.texture,e),u.getUniforms().setValue(s,"morphTargetsTextureSize",x.size)}else{let p=f===void 0?0:f.length,g=i[h.id];if(g===void 0||g.length!==p){g=[];for(let b=0;b<p;b++)g[b]=[b,0];i[h.id]=g}for(let b=0;b<p;b++){let y=g[b];y[0]=b,y[1]=f[b]}g.sort(Ym);for(let b=0;b<8;b++)b<p&&g[b][1]?(a[b][0]=g[b][0],a[b][1]=g[b][1]):(a[b][0]=Number.MAX_SAFE_INTEGER,a[b][1]=0);a.sort(Km);let x=h.morphAttributes.position,m=h.morphAttributes.normal,d=0;for(let b=0;b<8;b++){let y=a[b],M=y[0],w=y[1];M!==Number.MAX_SAFE_INTEGER&&w?(x&&h.getAttribute("morphTarget"+b)!==x[M]&&h.setAttribute("morphTarget"+b,x[M]),m&&h.getAttribute("morphNormal"+b)!==m[M]&&h.setAttribute("morphNormal"+b,m[M]),n[b]=w,d+=w):(x&&h.hasAttribute("morphTarget"+b)===!0&&h.deleteAttribute("morphTarget"+b),m&&h.hasAttribute("morphNormal"+b)===!0&&h.deleteAttribute("morphNormal"+b),n[b]=0)}let v=h.morphTargetsRelative?1:1-d;u.getUniforms().setValue(s,"morphTargetBaseInfluence",v),u.getUniforms().setValue(s,"morphTargetInfluences",n)}}return{update:c}}function Zm(s,t,e,i){let n=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(n.get(u)!==l&&(t.update(u),n.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),n.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),n.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;n.get(f)!==l&&(f.update(),n.set(f,l))}return u}function o(){n=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}function ws(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=th[n];if(r===void 0&&(r=new Float32Array(n),th[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function we(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Se(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function pa(s,t){let e=eh[t];e===void 0&&(e=new Int32Array(t),eh[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function $m(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Qm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;s.uniform2fv(this.addr,t),Se(e,t)}}function tg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;s.uniform3fv(this.addr,t),Se(e,t)}}function eg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;s.uniform4fv(this.addr,t),Se(e,t)}}function ig(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(we(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(we(e,i))return;sh.set(i),s.uniformMatrix2fv(this.addr,!1,sh),Se(e,i)}}function ng(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(we(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(we(e,i))return;nh.set(i),s.uniformMatrix3fv(this.addr,!1,nh),Se(e,i)}}function sg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(we(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(we(e,i))return;ih.set(i),s.uniformMatrix4fv(this.addr,!1,ih),Se(e,i)}}function rg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function ag(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;s.uniform2iv(this.addr,t),Se(e,t)}}function og(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;s.uniform3iv(this.addr,t),Se(e,t)}}function cg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;s.uniform4iv(this.addr,t),Se(e,t)}}function lg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function hg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;s.uniform2uiv(this.addr,t),Se(e,t)}}function ug(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;s.uniform3uiv(this.addr,t),Se(e,t)}}function dg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;s.uniform4uiv(this.addr,t),Se(e,t)}}function fg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r=this.type===s.SAMPLER_2D_SHADOW?Vh:Gh;e.setTexture2D(t||r,n)}function pg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Wh,n)}function mg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||qh,n)}function gg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Hh,n)}function bg(s){switch(s){case 5126:return $m;case 35664:return Qm;case 35665:return tg;case 35666:return eg;case 35674:return ig;case 35675:return ng;case 35676:return sg;case 5124:case 35670:return rg;case 35667:case 35671:return ag;case 35668:case 35672:return og;case 35669:case 35673:return cg;case 5125:return lg;case 36294:return hg;case 36295:return ug;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return fg;case 35679:case 36299:case 36307:return pg;case 35680:case 36300:case 36308:case 36293:return mg;case 36289:case 36303:case 36311:case 36292:return gg}}function xg(s,t){s.uniform1fv(this.addr,t)}function vg(s,t){let e=ws(t,this.size,2);s.uniform2fv(this.addr,e)}function _g(s,t){let e=ws(t,this.size,3);s.uniform3fv(this.addr,e)}function yg(s,t){let e=ws(t,this.size,4);s.uniform4fv(this.addr,e)}function Mg(s,t){let e=ws(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function wg(s,t){let e=ws(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Sg(s,t){let e=ws(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Tg(s,t){s.uniform1iv(this.addr,t)}function Eg(s,t){s.uniform2iv(this.addr,t)}function Ag(s,t){s.uniform3iv(this.addr,t)}function Rg(s,t){s.uniform4iv(this.addr,t)}function Cg(s,t){s.uniform1uiv(this.addr,t)}function Pg(s,t){s.uniform2uiv(this.addr,t)}function Lg(s,t){s.uniform3uiv(this.addr,t)}function Ig(s,t){s.uniform4uiv(this.addr,t)}function Dg(s,t,e){let i=this.cache,n=t.length,r=pa(e,n);we(i,r)||(s.uniform1iv(this.addr,r),Se(i,r));for(let o=0;o!==n;++o)e.setTexture2D(t[o]||Gh,r[o])}function Ug(s,t,e){let i=this.cache,n=t.length,r=pa(e,n);we(i,r)||(s.uniform1iv(this.addr,r),Se(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||Wh,r[o])}function Ng(s,t,e){let i=this.cache,n=t.length,r=pa(e,n);we(i,r)||(s.uniform1iv(this.addr,r),Se(i,r));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||qh,r[o])}function Fg(s,t,e){let i=this.cache,n=t.length,r=pa(e,n);we(i,r)||(s.uniform1iv(this.addr,r),Se(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||Hh,r[o])}function zg(s){switch(s){case 5126:return xg;case 35664:return vg;case 35665:return _g;case 35666:return yg;case 35674:return Mg;case 35675:return wg;case 35676:return Sg;case 5124:case 35670:return Tg;case 35667:case 35671:return Eg;case 35668:case 35672:return Ag;case 35669:case 35673:return Rg;case 5125:return Cg;case 36294:return Pg;case 36295:return Lg;case 36296:return Ig;case 35678:case 36198:case 36298:case 36306:case 35682:return Dg;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return Ng;case 36289:case 36303:case 36311:case 36292:return Fg}}function rh(s,t){s.seq.push(t),s.map[t.id]=t}function Og(s,t,e){let i=s.name,n=i.length;for(xo.lastIndex=0;;){let r=xo.exec(i),o=xo.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===n){rh(e,l===void 0?new zo(a,s,t):new Oo(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new ko(a),rh(e,u)),e=u}}}function ah(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}function Gg(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function Vg(s){let t=ne.getPrimaries(ne.workingColorSpace),e=ne.getPrimaries(s),i;switch(t===e?i="":t===Br&&e===kr?i="LinearDisplayP3ToLinearSRGB":t===kr&&e===Br&&(i="LinearSRGBToLinearDisplayP3"),s){case wi:case fa:return[i,"LinearTransferOETF"];case Me:case gc:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[i,"LinearTransferOETF"]}}function oh(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),n=s.getShaderInfoLog(t).trim();if(i&&n==="")return"";let r=/ERROR: 0:(\d+)/.exec(n);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+n+`

`+Gg(s.getShaderSource(t),o)}else return n}function Hg(s,t){let e=Vg(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Wg(s,t){let e;switch(t){case od:e="Linear";break;case cd:e="Reinhard";break;case ld:e="OptimizedCineon";break;case hd:e="ACESFilmic";break;case dd:e="AgX";break;case ud:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function qg(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ls).join(`
`)}function Xg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(ls).join(`
`)}function jg(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Kg(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function ls(s){return s!==""}function ch(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function lh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Bo(s){return s.replace(Yg,Zg)}function Zg(s,t){let e=Ft[t];if(e===void 0){let i=Jg.get(t);if(i!==void 0)e=Ft[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Bo(e)}function hh(s){return s.replace($g,Qg)}function Qg(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function uh(s){let t="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function t0(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Sh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Nu?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ji&&(t="SHADOWMAP_TYPE_VSM"),t}function e0(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case fs:case ps:t="ENVMAP_TYPE_CUBE";break;case da:t="ENVMAP_TYPE_CUBE_UV";break}return t}function i0(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===ps&&(t="ENVMAP_MODE_REFRACTION"),t}function n0(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Th:t="ENVMAP_BLENDING_MULTIPLY";break;case rd:t="ENVMAP_BLENDING_MIX";break;case ad:t="ENVMAP_BLENDING_ADD";break}return t}function s0(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function r0(s,t,e,i){let n=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=t0(e),l=e0(e),h=i0(e),u=n0(e),f=s0(e),p=e.isWebGL2?"":qg(e),g=Xg(e),x=jg(r),m=n.createProgram(),d,v,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ls).join(`
`),d.length>0&&(d+=`
`),v=[p,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ls).join(`
`),v.length>0&&(v+=`
`)):(d=[uh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ls).join(`
`),v=[p,uh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ii?"#define TONE_MAPPING":"",e.toneMapping!==Ii?Ft.tonemapping_pars_fragment:"",e.toneMapping!==Ii?Wg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ft.colorspace_pars_fragment,Hg("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ls).join(`
`)),o=Bo(o),o=ch(o,e),o=lh(o,e),a=Bo(a),a=ch(a,e),a=lh(a,e),o=hh(o),a=hh(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,d=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,v=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Si?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Si?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let y=b+d+o,M=b+v+a,w=ah(n,n.VERTEX_SHADER,y),A=ah(n,n.FRAGMENT_SHADER,M);n.attachShader(m,w),n.attachShader(m,A),e.index0AttributeName!==void 0?n.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m);function U(N){if(s.debug.checkShaderErrors){let O=n.getProgramInfoLog(m).trim(),C=n.getShaderInfoLog(w).trim(),D=n.getShaderInfoLog(A).trim(),L=!0,k=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(L=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,m,w,A);else{let q=oh(n,w,"vertex"),j=oh(n,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Program Info Log: `+O+`
`+q+`
`+j)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(C===""||D==="")&&(k=!1);k&&(N.diagnostics={runnable:L,programLog:O,vertexShader:{log:C,prefix:d},fragmentShader:{log:D,prefix:v}})}n.deleteShader(w),n.deleteShader(A),_=new ds(n,m),T=Kg(n,m)}let _;this.getUniforms=function(){return _===void 0&&U(this),_};let T;this.getAttributes=function(){return T===void 0&&U(this),T};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=n.getProgramParameter(m,kg)),F},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Bg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=A,this}function o0(s,t,e,i,n,r,o){let a=new qr,c=new Go,l=[],h=n.isWebGL2,u=n.logarithmicDepthBuffer,f=n.vertexTextures,p=n.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return _===0?"uv":`uv${_}`}function m(_,T,F,N,O){let C=N.fog,D=O.geometry,L=_.isMeshStandardMaterial?N.environment:null,k=(_.isMeshStandardMaterial?e:t).get(_.envMap||L),q=k&&k.mapping===da?k.image.height:null,j=g[_.type];_.precision!==null&&(p=n.getMaxPrecision(_.precision),p!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead."));let Y=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,J=Y!==void 0?Y.length:0,et=0;D.morphAttributes.position!==void 0&&(et=1),D.morphAttributes.normal!==void 0&&(et=2),D.morphAttributes.color!==void 0&&(et=3);let G,K,it,ht;if(j){let qe=Li[j];G=qe.vertexShader,K=qe.fragmentShader}else G=_.vertexShader,K=_.fragmentShader,c.update(_),it=c.getVertexShaderID(_),ht=c.getFragmentShaderID(_);let lt=s.getRenderTarget(),vt=O.isInstancedMesh===!0,Rt=O.isBatchedMesh===!0,bt=!!_.map,qt=!!_.matcap,B=!!k,Ee=!!_.aoMap,_t=!!_.lightMap,wt=!!_.bumpMap,ft=!!_.normalMap,te=!!_.displacementMap,Pt=!!_.emissiveMap,R=!!_.metalnessMap,S=!!_.roughnessMap,V=_.anisotropy>0,Q=_.clearcoat>0,Z=_.iridescence>0,tt=_.sheen>0,mt=_.transmission>0,rt=V&&!!_.anisotropyMap,dt=Q&&!!_.clearcoatMap,Et=Q&&!!_.clearcoatNormalMap,Ot=Q&&!!_.clearcoatRoughnessMap,$=Z&&!!_.iridescenceMap,ie=Z&&!!_.iridescenceThicknessMap,Ht=tt&&!!_.sheenColorMap,Lt=tt&&!!_.sheenRoughnessMap,yt=!!_.specularMap,pt=!!_.specularColorMap,Nt=!!_.specularIntensityMap,ee=mt&&!!_.transmissionMap,be=mt&&!!_.thicknessMap,Bt=!!_.gradientMap,nt=!!_.alphaMap,I=_.alphaTest>0,ot=!!_.alphaHash,ct=!!_.extensions,At=!!D.attributes.uv1,Mt=!!D.attributes.uv2,ae=!!D.attributes.uv3,oe=Ii;return _.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(oe=s.toneMapping),{isWebGL2:h,shaderID:j,shaderType:_.type,shaderName:_.name,vertexShader:G,fragmentShader:K,defines:_.defines,customVertexShaderID:it,customFragmentShaderID:ht,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,batching:Rt,instancing:vt,instancingColor:vt&&O.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:lt===null?s.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:wi,map:bt,matcap:qt,envMap:B,envMapMode:B&&k.mapping,envMapCubeUVHeight:q,aoMap:Ee,lightMap:_t,bumpMap:wt,normalMap:ft,displacementMap:f&&te,emissiveMap:Pt,normalMapObjectSpace:ft&&_.normalMapType===Sd,normalMapTangentSpace:ft&&_.normalMapType===Nh,metalnessMap:R,roughnessMap:S,anisotropy:V,anisotropyMap:rt,clearcoat:Q,clearcoatMap:dt,clearcoatNormalMap:Et,clearcoatRoughnessMap:Ot,iridescence:Z,iridescenceMap:$,iridescenceThicknessMap:ie,sheen:tt,sheenColorMap:Ht,sheenRoughnessMap:Lt,specularMap:yt,specularColorMap:pt,specularIntensityMap:Nt,transmission:mt,transmissionMap:ee,thicknessMap:be,gradientMap:Bt,opaque:_.transparent===!1&&_.blending===hs,alphaMap:nt,alphaTest:I,alphaHash:ot,combine:_.combine,mapUv:bt&&x(_.map.channel),aoMapUv:Ee&&x(_.aoMap.channel),lightMapUv:_t&&x(_.lightMap.channel),bumpMapUv:wt&&x(_.bumpMap.channel),normalMapUv:ft&&x(_.normalMap.channel),displacementMapUv:te&&x(_.displacementMap.channel),emissiveMapUv:Pt&&x(_.emissiveMap.channel),metalnessMapUv:R&&x(_.metalnessMap.channel),roughnessMapUv:S&&x(_.roughnessMap.channel),anisotropyMapUv:rt&&x(_.anisotropyMap.channel),clearcoatMapUv:dt&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:Et&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ot&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:$&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&x(_.sheenRoughnessMap.channel),specularMapUv:yt&&x(_.specularMap.channel),specularColorMapUv:pt&&x(_.specularColorMap.channel),specularIntensityMapUv:Nt&&x(_.specularIntensityMap.channel),transmissionMapUv:ee&&x(_.transmissionMap.channel),thicknessMapUv:be&&x(_.thicknessMap.channel),alphaMapUv:nt&&x(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ft||V),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,vertexUv1s:At,vertexUv2s:Mt,vertexUv3s:ae,pointsUvs:O.isPoints===!0&&!!D.attributes.uv&&(bt||nt),fog:!!C,useFog:_.fog===!0,fogExp2:C&&C.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:O.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:et,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&F.length>0,shadowMapType:s.shadowMap.type,toneMapping:oe,useLegacyLights:s._useLegacyLights,decodeVideoTexture:bt&&_.map.isVideoTexture===!0&&ne.getTransfer(_.map.colorSpace)===ue,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===me,flipSided:_.side===Ge,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionDerivatives:ct&&_.extensions.derivatives===!0,extensionFragDepth:ct&&_.extensions.fragDepth===!0,extensionDrawBuffers:ct&&_.extensions.drawBuffers===!0,extensionShaderTextureLOD:ct&&_.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ct&&_.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()}}function d(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let F in _.defines)T.push(F),T.push(_.defines[F]);return _.isRawShaderMaterial===!1&&(v(T,_),b(T,_),T.push(s.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function v(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapCubeUVHeight),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.morphAttributeCount),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function b(_,T){a.disableAll(),T.isWebGL2&&a.enable(0),T.supportsVertexTextures&&a.enable(1),T.instancing&&a.enable(2),T.instancingColor&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),_.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.skinning&&a.enable(4),T.morphTargets&&a.enable(5),T.morphNormals&&a.enable(6),T.morphColors&&a.enable(7),T.premultipliedAlpha&&a.enable(8),T.shadowMapEnabled&&a.enable(9),T.useLegacyLights&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),_.push(a.mask)}function y(_){let T=g[_.type],F;if(T){let N=Li[T];F=Yd.clone(N.uniforms)}else F=_.uniforms;return F}function M(_,T){let F;for(let N=0,O=l.length;N<O;N++){let C=l[N];if(C.cacheKey===T){F=C,++F.usedTimes;break}}return F===void 0&&(F=new r0(s,T,_,r),l.push(F)),F}function w(_){if(--_.usedTimes===0){let T=l.indexOf(_);l[T]=l[l.length-1],l.pop(),_.destroy()}}function A(_){c.remove(_)}function U(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:y,acquireProgram:M,releaseProgram:w,releaseShaderCache:A,programs:l,dispose:U}}function c0(){let s=new WeakMap;function t(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function e(r){s.delete(r)}function i(r,o,a){s.get(r)[o]=a}function n(){s=new WeakMap}return{get:t,remove:e,update:i,dispose:n}}function l0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function dh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function fh(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(u,f,p,g,x,m){let d=s[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},s[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=x,d.group=m),t++,d}function a(u,f,p,g,x,m){let d=o(u,f,p,g,x,m);p.transmission>0?i.push(d):p.transparent===!0?n.push(d):e.push(d)}function c(u,f,p,g,x,m){let d=o(u,f,p,g,x,m);p.transmission>0?i.unshift(d):p.transparent===!0?n.unshift(d):e.unshift(d)}function l(u,f){e.length>1&&e.sort(u||l0),i.length>1&&i.sort(f||dh),n.length>1&&n.sort(f||dh)}function h(){for(let u=t,f=s.length;u<f;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:a,unshift:c,finish:h,sort:l}}function h0(){let s=new WeakMap;function t(i,n){let r=s.get(i),o;return r===void 0?(o=new fh,s.set(i,[o])):n>=r.length?(o=new fh,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function u0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Ut};break;case"SpotLight":e={position:new P,direction:new P,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function d0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}function p0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function m0(s,t){let e=new u0,i=d0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new P);let r=new P,o=new Kt,a=new Kt;function c(h,u){let f=0,p=0,g=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let x=0,m=0,d=0,v=0,b=0,y=0,M=0,w=0,A=0,U=0,_=0;h.sort(p0);let T=u===!0?Math.PI:1;for(let N=0,O=h.length;N<O;N++){let C=h[N],D=C.color,L=C.intensity,k=C.distance,q=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)f+=D.r*L*T,p+=D.g*L*T,g+=D.b*L*T;else if(C.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(C.sh.coefficients[j],L);_++}else if(C.isDirectionalLight){let j=e.get(C);if(j.color.copy(C.color).multiplyScalar(C.intensity*T),C.castShadow){let Y=C.shadow,J=i.get(C);J.shadowBias=Y.bias,J.shadowNormalBias=Y.normalBias,J.shadowRadius=Y.radius,J.shadowMapSize=Y.mapSize,n.directionalShadow[x]=J,n.directionalShadowMap[x]=q,n.directionalShadowMatrix[x]=C.shadow.matrix,y++}n.directional[x]=j,x++}else if(C.isSpotLight){let j=e.get(C);j.position.setFromMatrixPosition(C.matrixWorld),j.color.copy(D).multiplyScalar(L*T),j.distance=k,j.coneCos=Math.cos(C.angle),j.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),j.decay=C.decay,n.spot[d]=j;let Y=C.shadow;if(C.map&&(n.spotLightMap[A]=C.map,A++,Y.updateMatrices(C),C.castShadow&&U++),n.spotLightMatrix[d]=Y.matrix,C.castShadow){let J=i.get(C);J.shadowBias=Y.bias,J.shadowNormalBias=Y.normalBias,J.shadowRadius=Y.radius,J.shadowMapSize=Y.mapSize,n.spotShadow[d]=J,n.spotShadowMap[d]=q,w++}d++}else if(C.isRectAreaLight){let j=e.get(C);j.color.copy(D).multiplyScalar(L),j.halfWidth.set(C.width*.5,0,0),j.halfHeight.set(0,C.height*.5,0),n.rectArea[v]=j,v++}else if(C.isPointLight){let j=e.get(C);if(j.color.copy(C.color).multiplyScalar(C.intensity*T),j.distance=C.distance,j.decay=C.decay,C.castShadow){let Y=C.shadow,J=i.get(C);J.shadowBias=Y.bias,J.shadowNormalBias=Y.normalBias,J.shadowRadius=Y.radius,J.shadowMapSize=Y.mapSize,J.shadowCameraNear=Y.camera.near,J.shadowCameraFar=Y.camera.far,n.pointShadow[m]=J,n.pointShadowMap[m]=q,n.pointShadowMatrix[m]=C.shadow.matrix,M++}n.point[m]=j,m++}else if(C.isHemisphereLight){let j=e.get(C);j.skyColor.copy(C.color).multiplyScalar(L*T),j.groundColor.copy(C.groundColor).multiplyScalar(L*T),n.hemi[b]=j,b++}}v>0&&(t.isWebGL2?s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=st.LTC_FLOAT_1,n.rectAreaLTC2=st.LTC_FLOAT_2):(n.rectAreaLTC1=st.LTC_HALF_1,n.rectAreaLTC2=st.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=st.LTC_FLOAT_1,n.rectAreaLTC2=st.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(n.rectAreaLTC1=st.LTC_HALF_1,n.rectAreaLTC2=st.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),n.ambient[0]=f,n.ambient[1]=p,n.ambient[2]=g;let F=n.hash;(F.directionalLength!==x||F.pointLength!==m||F.spotLength!==d||F.rectAreaLength!==v||F.hemiLength!==b||F.numDirectionalShadows!==y||F.numPointShadows!==M||F.numSpotShadows!==w||F.numSpotMaps!==A||F.numLightProbes!==_)&&(n.directional.length=x,n.spot.length=d,n.rectArea.length=v,n.point.length=m,n.hemi.length=b,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=w+A-U,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=_,F.directionalLength=x,F.pointLength=m,F.spotLength=d,F.rectAreaLength=v,F.hemiLength=b,F.numDirectionalShadows=y,F.numPointShadows=M,F.numSpotShadows=w,F.numSpotMaps=A,F.numLightProbes=_,n.version=f0++)}function l(h,u){let f=0,p=0,g=0,x=0,m=0,d=u.matrixWorldInverse;for(let v=0,b=h.length;v<b;v++){let y=h[v];if(y.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(d),f++}else if(y.isSpotLight){let M=n.spot[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(d),M.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(d),g++}else if(y.isRectAreaLight){let M=n.rectArea[x];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(d),a.identity(),o.copy(y.matrixWorld),o.premultiply(d),a.extractRotation(o),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let M=n.point[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(d),p++}else if(y.isHemisphereLight){let M=n.hemi[m];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(d),m++}}}return{setup:c,setupView:l,state:n}}function ph(s,t){let e=new m0(s,t),i=[],n=[];function r(){i.length=0,n.length=0}function o(u){i.push(u)}function a(u){n.push(u)}function c(u){e.setup(i,u)}function l(u){e.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:n,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function g0(s,t){let e=new WeakMap;function i(r,o=0){let a=e.get(r),c;return a===void 0?(c=new ph(s,t),e.set(r,[c])):o>=a.length?(c=new ph(s,t),a.push(c)):c=a[o],c}function n(){e=new WeakMap}return{get:i,dispose:n}}function v0(s,t,e){let i=new ks,n=new at,r=new at,o=new Yt,a=new Ho({depthPacking:wd}),c=new Wo,l={},h=e.maxTextureSize,u={[Di]:Ge,[Ge]:Di,[me]:me},f=new ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:b0,fragmentShader:x0}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Jt;g.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new zt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sh;let d=this.type;this.render=function(w,A,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let _=s.getRenderTarget(),T=s.getActiveCubeFace(),F=s.getActiveMipmapLevel(),N=s.state;N.setBlending(hn),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let O=d!==ji&&this.type===ji,C=d===ji&&this.type!==ji;for(let D=0,L=w.length;D<L;D++){let k=w[D],q=k.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;n.copy(q.mapSize);let j=q.getFrameExtents();if(n.multiply(j),r.copy(q.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/j.x),n.x=r.x*j.x,q.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/j.y),n.y=r.y*j.y,q.mapSize.y=r.y)),q.map===null||O===!0||C===!0){let J=this.type!==ji?{minFilter:Ye,magFilter:Ye}:{};q.map!==null&&q.map.dispose(),q.map=new Ze(n.x,n.y,J),q.map.texture.name=k.name+".shadowMap",q.camera.updateProjectionMatrix()}s.setRenderTarget(q.map),s.clear();let Y=q.getViewportCount();for(let J=0;J<Y;J++){let et=q.getViewport(J);o.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),N.viewport(o),q.updateMatrices(k,J),i=q.getFrustum(),y(A,U,q.camera,k,this.type)}q.isPointLightShadow!==!0&&this.type===ji&&v(q,U),q.needsUpdate=!1}d=this.type,m.needsUpdate=!1,s.setRenderTarget(_,T,F)};function v(w,A){let U=t.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ze(n.x,n.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(A,null,U,f,x,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(A,null,U,p,x,null)}function b(w,A,U,_){let T=null,F=U.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(F!==void 0)T=F;else if(T=U.isPointLight===!0?c:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let N=T.uuid,O=A.uuid,C=l[N];C===void 0&&(C={},l[N]=C);let D=C[O];D===void 0&&(D=T.clone(),C[O]=D,A.addEventListener("dispose",M)),T=D}if(T.visible=A.visible,T.wireframe=A.wireframe,_===ji?T.side=A.shadowSide!==null?A.shadowSide:A.side:T.side=A.shadowSide!==null?A.shadowSide:u[A.side],T.alphaMap=A.alphaMap,T.alphaTest=A.alphaTest,T.map=A.map,T.clipShadows=A.clipShadows,T.clippingPlanes=A.clippingPlanes,T.clipIntersection=A.clipIntersection,T.displacementMap=A.displacementMap,T.displacementScale=A.displacementScale,T.displacementBias=A.displacementBias,T.wireframeLinewidth=A.wireframeLinewidth,T.linewidth=A.linewidth,U.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let N=s.properties.get(T);N.light=U}return T}function y(w,A,U,_,T){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&T===ji)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,w.matrixWorld);let O=t.update(w),C=w.material;if(Array.isArray(C)){let D=O.groups;for(let L=0,k=D.length;L<k;L++){let q=D[L],j=C[q.materialIndex];if(j&&j.visible){let Y=b(w,j,_,T);w.onBeforeShadow(s,w,A,U,O,Y,q),s.renderBufferDirect(U,null,O,Y,w,q),w.onAfterShadow(s,w,A,U,O,Y,q)}}}else if(C.visible){let D=b(w,C,_,T);w.onBeforeShadow(s,w,A,U,O,D,null),s.renderBufferDirect(U,null,O,D,w,null),w.onAfterShadow(s,w,A,U,O,D,null)}}let N=w.children;for(let O=0,C=N.length;O<C;O++)y(N[O],A,U,_,T)}function M(w){w.target.removeEventListener("dispose",M);for(let U in l){let _=l[U],T=w.target.uuid;T in _&&(_[T].dispose(),delete _[T])}}}function _0(s,t,e){let i=e.isWebGL2;function n(){let I=!1,ot=new Yt,ct=null,At=new Yt(0,0,0,0);return{setMask:function(Mt){ct!==Mt&&!I&&(s.colorMask(Mt,Mt,Mt,Mt),ct=Mt)},setLocked:function(Mt){I=Mt},setClear:function(Mt,ae,oe,Ae,qe){qe===!0&&(Mt*=Ae,ae*=Ae,oe*=Ae),ot.set(Mt,ae,oe,Ae),At.equals(ot)===!1&&(s.clearColor(Mt,ae,oe,Ae),At.copy(ot))},reset:function(){I=!1,ct=null,At.set(-1,0,0,0)}}}function r(){let I=!1,ot=null,ct=null,At=null;return{setTest:function(Mt){Mt?Rt(s.DEPTH_TEST):bt(s.DEPTH_TEST)},setMask:function(Mt){ot!==Mt&&!I&&(s.depthMask(Mt),ot=Mt)},setFunc:function(Mt){if(ct!==Mt){switch(Mt){case $u:s.depthFunc(s.NEVER);break;case Qu:s.depthFunc(s.ALWAYS);break;case td:s.depthFunc(s.LESS);break;case Nr:s.depthFunc(s.LEQUAL);break;case ed:s.depthFunc(s.EQUAL);break;case id:s.depthFunc(s.GEQUAL);break;case nd:s.depthFunc(s.GREATER);break;case sd:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ct=Mt}},setLocked:function(Mt){I=Mt},setClear:function(Mt){At!==Mt&&(s.clearDepth(Mt),At=Mt)},reset:function(){I=!1,ot=null,ct=null,At=null}}}function o(){let I=!1,ot=null,ct=null,At=null,Mt=null,ae=null,oe=null,Ae=null,qe=null;return{setTest:function(ce){I||(ce?Rt(s.STENCIL_TEST):bt(s.STENCIL_TEST))},setMask:function(ce){ot!==ce&&!I&&(s.stencilMask(ce),ot=ce)},setFunc:function(ce,Xe,Pi){(ct!==ce||At!==Xe||Mt!==Pi)&&(s.stencilFunc(ce,Xe,Pi),ct=ce,At=Xe,Mt=Pi)},setOp:function(ce,Xe,Pi){(ae!==ce||oe!==Xe||Ae!==Pi)&&(s.stencilOp(ce,Xe,Pi),ae=ce,oe=Xe,Ae=Pi)},setLocked:function(ce){I=ce},setClear:function(ce){qe!==ce&&(s.clearStencil(ce),qe=ce)},reset:function(){I=!1,ot=null,ct=null,At=null,Mt=null,ae=null,oe=null,Ae=null,qe=null}}}let a=new n,c=new r,l=new o,h=new WeakMap,u=new WeakMap,f={},p={},g=new WeakMap,x=[],m=null,d=!1,v=null,b=null,y=null,M=null,w=null,A=null,U=null,_=new Ut(0,0,0),T=0,F=!1,N=null,O=null,C=null,D=null,L=null,k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,j=0,Y=s.getParameter(s.VERSION);Y.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(Y)[1]),q=j>=1):Y.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),q=j>=2);let J=null,et={},G=s.getParameter(s.SCISSOR_BOX),K=s.getParameter(s.VIEWPORT),it=new Yt().fromArray(G),ht=new Yt().fromArray(K);function lt(I,ot,ct,At){let Mt=new Uint8Array(4),ae=s.createTexture();s.bindTexture(I,ae),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let oe=0;oe<ct;oe++)i&&(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)?s.texImage3D(ot,0,s.RGBA,1,1,At,0,s.RGBA,s.UNSIGNED_BYTE,Mt):s.texImage2D(ot+oe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Mt);return ae}let vt={};vt[s.TEXTURE_2D]=lt(s.TEXTURE_2D,s.TEXTURE_2D,1),vt[s.TEXTURE_CUBE_MAP]=lt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(vt[s.TEXTURE_2D_ARRAY]=lt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),vt[s.TEXTURE_3D]=lt(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),Rt(s.DEPTH_TEST),c.setFunc(Nr),Pt(!1),R(Jc),Rt(s.CULL_FACE),ft(hn);function Rt(I){f[I]!==!0&&(s.enable(I),f[I]=!0)}function bt(I){f[I]!==!1&&(s.disable(I),f[I]=!1)}function qt(I,ot){return p[I]!==ot?(s.bindFramebuffer(I,ot),p[I]=ot,i&&(I===s.DRAW_FRAMEBUFFER&&(p[s.FRAMEBUFFER]=ot),I===s.FRAMEBUFFER&&(p[s.DRAW_FRAMEBUFFER]=ot)),!0):!1}function B(I,ot){let ct=x,At=!1;if(I)if(ct=g.get(ot),ct===void 0&&(ct=[],g.set(ot,ct)),I.isWebGLMultipleRenderTargets){let Mt=I.texture;if(ct.length!==Mt.length||ct[0]!==s.COLOR_ATTACHMENT0){for(let ae=0,oe=Mt.length;ae<oe;ae++)ct[ae]=s.COLOR_ATTACHMENT0+ae;ct.length=Mt.length,At=!0}}else ct[0]!==s.COLOR_ATTACHMENT0&&(ct[0]=s.COLOR_ATTACHMENT0,At=!0);else ct[0]!==s.BACK&&(ct[0]=s.BACK,At=!0);At&&(e.isWebGL2?s.drawBuffers(ct):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(ct))}function Ee(I){return m!==I?(s.useProgram(I),m=I,!0):!1}let _t={[Cn]:s.FUNC_ADD,[zu]:s.FUNC_SUBTRACT,[Ou]:s.FUNC_REVERSE_SUBTRACT};if(i)_t[Qc]=s.MIN,_t[tl]=s.MAX;else{let I=t.get("EXT_blend_minmax");I!==null&&(_t[Qc]=I.MIN_EXT,_t[tl]=I.MAX_EXT)}let wt={[ku]:s.ZERO,[Bu]:s.ONE,[Gu]:s.SRC_COLOR,[So]:s.SRC_ALPHA,[ju]:s.SRC_ALPHA_SATURATE,[qu]:s.DST_COLOR,[Hu]:s.DST_ALPHA,[Vu]:s.ONE_MINUS_SRC_COLOR,[To]:s.ONE_MINUS_SRC_ALPHA,[Xu]:s.ONE_MINUS_DST_COLOR,[Wu]:s.ONE_MINUS_DST_ALPHA,[Ku]:s.CONSTANT_COLOR,[Yu]:s.ONE_MINUS_CONSTANT_COLOR,[Ju]:s.CONSTANT_ALPHA,[Zu]:s.ONE_MINUS_CONSTANT_ALPHA};function ft(I,ot,ct,At,Mt,ae,oe,Ae,qe,ce){if(I===hn){d===!0&&(bt(s.BLEND),d=!1);return}if(d===!1&&(Rt(s.BLEND),d=!0),I!==Fu){if(I!==v||ce!==F){if((b!==Cn||w!==Cn)&&(s.blendEquation(s.FUNC_ADD),b=Cn,w=Cn),ce)switch(I){case hs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ur:s.blendFunc(s.ONE,s.ONE);break;case Zc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $c:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case hs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ur:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Zc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $c:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}y=null,M=null,A=null,U=null,_.set(0,0,0),T=0,v=I,F=ce}return}Mt=Mt||ot,ae=ae||ct,oe=oe||At,(ot!==b||Mt!==w)&&(s.blendEquationSeparate(_t[ot],_t[Mt]),b=ot,w=Mt),(ct!==y||At!==M||ae!==A||oe!==U)&&(s.blendFuncSeparate(wt[ct],wt[At],wt[ae],wt[oe]),y=ct,M=At,A=ae,U=oe),(Ae.equals(_)===!1||qe!==T)&&(s.blendColor(Ae.r,Ae.g,Ae.b,qe),_.copy(Ae),T=qe),v=I,F=!1}function te(I,ot){I.side===me?bt(s.CULL_FACE):Rt(s.CULL_FACE);let ct=I.side===Ge;ot&&(ct=!ct),Pt(ct),I.blending===hs&&I.transparent===!1?ft(hn):ft(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),c.setFunc(I.depthFunc),c.setTest(I.depthTest),c.setMask(I.depthWrite),a.setMask(I.colorWrite);let At=I.stencilWrite;l.setTest(At),At&&(l.setMask(I.stencilWriteMask),l.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),l.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),V(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Rt(s.SAMPLE_ALPHA_TO_COVERAGE):bt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(I){N!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),N=I)}function R(I){I!==Du?(Rt(s.CULL_FACE),I!==O&&(I===Jc?s.cullFace(s.BACK):I===Uu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):bt(s.CULL_FACE),O=I}function S(I){I!==C&&(q&&s.lineWidth(I),C=I)}function V(I,ot,ct){I?(Rt(s.POLYGON_OFFSET_FILL),(D!==ot||L!==ct)&&(s.polygonOffset(ot,ct),D=ot,L=ct)):bt(s.POLYGON_OFFSET_FILL)}function Q(I){I?Rt(s.SCISSOR_TEST):bt(s.SCISSOR_TEST)}function Z(I){I===void 0&&(I=s.TEXTURE0+k-1),J!==I&&(s.activeTexture(I),J=I)}function tt(I,ot,ct){ct===void 0&&(J===null?ct=s.TEXTURE0+k-1:ct=J);let At=et[ct];At===void 0&&(At={type:void 0,texture:void 0},et[ct]=At),(At.type!==I||At.texture!==ot)&&(J!==ct&&(s.activeTexture(ct),J=ct),s.bindTexture(I,ot||vt[I]),At.type=I,At.texture=ot)}function mt(){let I=et[J];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function rt(){try{s.compressedTexImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function dt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Et(){try{s.texSubImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ot(){try{s.texSubImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function $(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ie(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ht(){try{s.texStorage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Lt(){try{s.texStorage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function yt(){try{s.texImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function pt(){try{s.texImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Nt(I){it.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),it.copy(I))}function ee(I){ht.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),ht.copy(I))}function be(I,ot){let ct=u.get(ot);ct===void 0&&(ct=new WeakMap,u.set(ot,ct));let At=ct.get(I);At===void 0&&(At=s.getUniformBlockIndex(ot,I.name),ct.set(I,At))}function Bt(I,ot){let At=u.get(ot).get(I);h.get(ot)!==At&&(s.uniformBlockBinding(ot,At,I.__bindingPointIndex),h.set(ot,At))}function nt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),i===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),f={},J=null,et={},p={},g=new WeakMap,x=[],m=null,d=!1,v=null,b=null,y=null,M=null,w=null,A=null,U=null,_=new Ut(0,0,0),T=0,F=!1,N=null,O=null,C=null,D=null,L=null,it.set(0,0,s.canvas.width,s.canvas.height),ht.set(0,0,s.canvas.width,s.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:Rt,disable:bt,bindFramebuffer:qt,drawBuffers:B,useProgram:Ee,setBlending:ft,setMaterial:te,setFlipSided:Pt,setCullFace:R,setLineWidth:S,setPolygonOffset:V,setScissorTest:Q,activeTexture:Z,bindTexture:tt,unbindTexture:mt,compressedTexImage2D:rt,compressedTexImage3D:dt,texImage2D:yt,texImage3D:pt,updateUBOMapping:be,uniformBlockBinding:Bt,texStorage2D:Ht,texStorage3D:Lt,texSubImage2D:Et,texSubImage3D:Ot,compressedTexSubImage2D:$,compressedTexSubImage3D:ie,scissor:Nt,viewport:ee,reset:nt}}function y0(s,t,e,i,n,r,o){let a=n.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return p?new OffscreenCanvas(R,S):Vr("canvas")}function x(R,S,V,Q){let Z=1;if((R.width>Q||R.height>Q)&&(Z=Q/Math.max(R.width,R.height)),Z<1||S===!0)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap){let tt=S?Io:Math.floor,mt=tt(Z*R.width),rt=tt(Z*R.height);u===void 0&&(u=g(mt,rt));let dt=V?g(mt,rt):u;return dt.width=mt,dt.height=rt,dt.getContext("2d").drawImage(R,0,0,mt,rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+mt+"x"+rt+")."),dt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),R;return R}function m(R){return Ll(R.width)&&Ll(R.height)}function d(R){return a?!1:R.wrapS!==yi||R.wrapT!==yi||R.minFilter!==Ye&&R.minFilter!==Pe}function v(R,S){return R.generateMipmaps&&S&&R.minFilter!==Ye&&R.minFilter!==Pe}function b(R){s.generateMipmap(R)}function y(R,S,V,Q,Z=!1){if(a===!1)return S;if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let tt=S;if(S===s.RED&&(V===s.FLOAT&&(tt=s.R32F),V===s.HALF_FLOAT&&(tt=s.R16F),V===s.UNSIGNED_BYTE&&(tt=s.R8)),S===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(tt=s.R8UI),V===s.UNSIGNED_SHORT&&(tt=s.R16UI),V===s.UNSIGNED_INT&&(tt=s.R32UI),V===s.BYTE&&(tt=s.R8I),V===s.SHORT&&(tt=s.R16I),V===s.INT&&(tt=s.R32I)),S===s.RG&&(V===s.FLOAT&&(tt=s.RG32F),V===s.HALF_FLOAT&&(tt=s.RG16F),V===s.UNSIGNED_BYTE&&(tt=s.RG8)),S===s.RGBA){let mt=Z?Or:ne.getTransfer(Q);V===s.FLOAT&&(tt=s.RGBA32F),V===s.HALF_FLOAT&&(tt=s.RGBA16F),V===s.UNSIGNED_BYTE&&(tt=mt===ue?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(tt=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(tt=s.RGB5_A1)}return(tt===s.R16F||tt===s.R32F||tt===s.RG16F||tt===s.RG32F||tt===s.RGBA16F||tt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function M(R,S,V){return v(R,V)===!0||R.isFramebufferTexture&&R.minFilter!==Ye&&R.minFilter!==Pe?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function w(R){return R===Ye||R===el||R===Ga?s.NEAREST:s.LINEAR}function A(R){let S=R.target;S.removeEventListener("dispose",A),_(S),S.isVideoTexture&&h.delete(S)}function U(R){let S=R.target;S.removeEventListener("dispose",U),F(S)}function _(R){let S=i.get(R);if(S.__webglInit===void 0)return;let V=R.source,Q=f.get(V);if(Q){let Z=Q[S.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&T(R),Object.keys(Q).length===0&&f.delete(V)}i.remove(R)}function T(R){let S=i.get(R);s.deleteTexture(S.__webglTexture);let V=R.source,Q=f.get(V);delete Q[S.__cacheKey],o.memory.textures--}function F(R){let S=R.texture,V=i.get(R),Q=i.get(S);if(Q.__webglTexture!==void 0&&(s.deleteTexture(Q.__webglTexture),o.memory.textures--),R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(V.__webglFramebuffer[Z]))for(let tt=0;tt<V.__webglFramebuffer[Z].length;tt++)s.deleteFramebuffer(V.__webglFramebuffer[Z][tt]);else s.deleteFramebuffer(V.__webglFramebuffer[Z]);V.__webglDepthbuffer&&s.deleteRenderbuffer(V.__webglDepthbuffer[Z])}else{if(Array.isArray(V.__webglFramebuffer))for(let Z=0;Z<V.__webglFramebuffer.length;Z++)s.deleteFramebuffer(V.__webglFramebuffer[Z]);else s.deleteFramebuffer(V.__webglFramebuffer);if(V.__webglDepthbuffer&&s.deleteRenderbuffer(V.__webglDepthbuffer),V.__webglMultisampledFramebuffer&&s.deleteFramebuffer(V.__webglMultisampledFramebuffer),V.__webglColorRenderbuffer)for(let Z=0;Z<V.__webglColorRenderbuffer.length;Z++)V.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(V.__webglColorRenderbuffer[Z]);V.__webglDepthRenderbuffer&&s.deleteRenderbuffer(V.__webglDepthRenderbuffer)}if(R.isWebGLMultipleRenderTargets)for(let Z=0,tt=S.length;Z<tt;Z++){let mt=i.get(S[Z]);mt.__webglTexture&&(s.deleteTexture(mt.__webglTexture),o.memory.textures--),i.remove(S[Z])}i.remove(S),i.remove(R)}let N=0;function O(){N=0}function C(){let R=N;return R>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+n.maxTextures),N+=1,R}function D(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function L(R,S){let V=i.get(R);if(R.isVideoTexture&&te(R),R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){let Q=R.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{it(V,R,S);return}}e.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+S)}function k(R,S){let V=i.get(R);if(R.version>0&&V.__version!==R.version){it(V,R,S);return}e.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+S)}function q(R,S){let V=i.get(R);if(R.version>0&&V.__version!==R.version){it(V,R,S);return}e.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+S)}function j(R,S){let V=i.get(R);if(R.version>0&&V.__version!==R.version){ht(V,R,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+S)}let Y={[Ro]:s.REPEAT,[yi]:s.CLAMP_TO_EDGE,[ms]:s.MIRRORED_REPEAT},J={[Ye]:s.NEAREST,[el]:s.NEAREST_MIPMAP_NEAREST,[Ga]:s.NEAREST_MIPMAP_LINEAR,[Pe]:s.LINEAR,[fd]:s.LINEAR_MIPMAP_NEAREST,[Un]:s.LINEAR_MIPMAP_LINEAR},et={[Td]:s.NEVER,[Ld]:s.ALWAYS,[Ed]:s.LESS,[Fh]:s.LEQUAL,[Ad]:s.EQUAL,[Pd]:s.GEQUAL,[Rd]:s.GREATER,[Cd]:s.NOTEQUAL};function G(R,S,V){if(V?(s.texParameteri(R,s.TEXTURE_WRAP_S,Y[S.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,Y[S.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,Y[S.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,J[S.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,J[S.minFilter])):(s.texParameteri(R,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(R,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(S.wrapS!==yi||S.wrapT!==yi)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(R,s.TEXTURE_MAG_FILTER,w(S.magFilter)),s.texParameteri(R,s.TEXTURE_MIN_FILTER,w(S.minFilter)),S.minFilter!==Ye&&S.minFilter!==Pe&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,et[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let Q=t.get("EXT_texture_filter_anisotropic");if(S.magFilter===Ye||S.minFilter!==Ga&&S.minFilter!==Un||S.type===ln&&t.has("OES_texture_float_linear")===!1||a===!1&&S.type===Nn&&t.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||i.get(S).__currentAnisotropy)&&(s.texParameterf(R,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,n.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy)}}function K(R,S){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",A));let Q=S.source,Z=f.get(Q);Z===void 0&&(Z={},f.set(Q,Z));let tt=D(S);if(tt!==R.__cacheKey){Z[tt]===void 0&&(Z[tt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,V=!0),Z[tt].usedTimes++;let mt=Z[R.__cacheKey];mt!==void 0&&(Z[R.__cacheKey].usedTimes--,mt.usedTimes===0&&T(S)),R.__cacheKey=tt,R.__webglTexture=Z[tt].texture}return V}function it(R,S,V){let Q=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Q=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Q=s.TEXTURE_3D);let Z=K(R,S),tt=S.source;e.bindTexture(Q,R.__webglTexture,s.TEXTURE0+V);let mt=i.get(tt);if(tt.version!==mt.__version||Z===!0){e.activeTexture(s.TEXTURE0+V);let rt=ne.getPrimaries(ne.workingColorSpace),dt=S.colorSpace===Qe?null:ne.getPrimaries(S.colorSpace),Et=S.colorSpace===Qe||rt===dt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let Ot=d(S)&&m(S.image)===!1,$=x(S.image,Ot,!1,n.maxTextureSize);$=Pt(S,$);let ie=m($)||a,Ht=r.convert(S.format,S.colorSpace),Lt=r.convert(S.type),yt=y(S.internalFormat,Ht,Lt,S.colorSpace,S.isVideoTexture);G(Q,S,ie);let pt,Nt=S.mipmaps,ee=a&&S.isVideoTexture!==!0&&yt!==Dh,be=mt.__version===void 0||Z===!0,Bt=M(S,$,ie);if(S.isDepthTexture)yt=s.DEPTH_COMPONENT,a?S.type===ln?yt=s.DEPTH_COMPONENT32F:S.type===cn?yt=s.DEPTH_COMPONENT24:S.type===Ln?yt=s.DEPTH24_STENCIL8:yt=s.DEPTH_COMPONENT16:S.type===ln&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===In&&yt===s.DEPTH_COMPONENT&&S.type!==mc&&S.type!==cn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=cn,Lt=r.convert(S.type)),S.format===gs&&yt===s.DEPTH_COMPONENT&&(yt=s.DEPTH_STENCIL,S.type!==Ln&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=Ln,Lt=r.convert(S.type))),be&&(ee?e.texStorage2D(s.TEXTURE_2D,1,yt,$.width,$.height):e.texImage2D(s.TEXTURE_2D,0,yt,$.width,$.height,0,Ht,Lt,null));else if(S.isDataTexture)if(Nt.length>0&&ie){ee&&be&&e.texStorage2D(s.TEXTURE_2D,Bt,yt,Nt[0].width,Nt[0].height);for(let nt=0,I=Nt.length;nt<I;nt++)pt=Nt[nt],ee?e.texSubImage2D(s.TEXTURE_2D,nt,0,0,pt.width,pt.height,Ht,Lt,pt.data):e.texImage2D(s.TEXTURE_2D,nt,yt,pt.width,pt.height,0,Ht,Lt,pt.data);S.generateMipmaps=!1}else ee?(be&&e.texStorage2D(s.TEXTURE_2D,Bt,yt,$.width,$.height),e.texSubImage2D(s.TEXTURE_2D,0,0,0,$.width,$.height,Ht,Lt,$.data)):e.texImage2D(s.TEXTURE_2D,0,yt,$.width,$.height,0,Ht,Lt,$.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ee&&be&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Bt,yt,Nt[0].width,Nt[0].height,$.depth);for(let nt=0,I=Nt.length;nt<I;nt++)pt=Nt[nt],S.format!==Mi?Ht!==null?ee?e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,0,pt.width,pt.height,$.depth,Ht,pt.data,0,0):e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,nt,yt,pt.width,pt.height,$.depth,0,pt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?e.texSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,0,pt.width,pt.height,$.depth,Ht,Lt,pt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,nt,yt,pt.width,pt.height,$.depth,0,Ht,Lt,pt.data)}else{ee&&be&&e.texStorage2D(s.TEXTURE_2D,Bt,yt,Nt[0].width,Nt[0].height);for(let nt=0,I=Nt.length;nt<I;nt++)pt=Nt[nt],S.format!==Mi?Ht!==null?ee?e.compressedTexSubImage2D(s.TEXTURE_2D,nt,0,0,pt.width,pt.height,Ht,pt.data):e.compressedTexImage2D(s.TEXTURE_2D,nt,yt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?e.texSubImage2D(s.TEXTURE_2D,nt,0,0,pt.width,pt.height,Ht,Lt,pt.data):e.texImage2D(s.TEXTURE_2D,nt,yt,pt.width,pt.height,0,Ht,Lt,pt.data)}else if(S.isDataArrayTexture)ee?(be&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Bt,yt,$.width,$.height,$.depth),e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,Ht,Lt,$.data)):e.texImage3D(s.TEXTURE_2D_ARRAY,0,yt,$.width,$.height,$.depth,0,Ht,Lt,$.data);else if(S.isData3DTexture)ee?(be&&e.texStorage3D(s.TEXTURE_3D,Bt,yt,$.width,$.height,$.depth),e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,Ht,Lt,$.data)):e.texImage3D(s.TEXTURE_3D,0,yt,$.width,$.height,$.depth,0,Ht,Lt,$.data);else if(S.isFramebufferTexture){if(be)if(ee)e.texStorage2D(s.TEXTURE_2D,Bt,yt,$.width,$.height);else{let nt=$.width,I=$.height;for(let ot=0;ot<Bt;ot++)e.texImage2D(s.TEXTURE_2D,ot,yt,nt,I,0,Ht,Lt,null),nt>>=1,I>>=1}}else if(Nt.length>0&&ie){ee&&be&&e.texStorage2D(s.TEXTURE_2D,Bt,yt,Nt[0].width,Nt[0].height);for(let nt=0,I=Nt.length;nt<I;nt++)pt=Nt[nt],ee?e.texSubImage2D(s.TEXTURE_2D,nt,0,0,Ht,Lt,pt):e.texImage2D(s.TEXTURE_2D,nt,yt,Ht,Lt,pt);S.generateMipmaps=!1}else ee?(be&&e.texStorage2D(s.TEXTURE_2D,Bt,yt,$.width,$.height),e.texSubImage2D(s.TEXTURE_2D,0,0,0,Ht,Lt,$)):e.texImage2D(s.TEXTURE_2D,0,yt,Ht,Lt,$);v(S,ie)&&b(Q),mt.__version=tt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function ht(R,S,V){if(S.image.length!==6)return;let Q=K(R,S),Z=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+V);let tt=i.get(Z);if(Z.version!==tt.__version||Q===!0){e.activeTexture(s.TEXTURE0+V);let mt=ne.getPrimaries(ne.workingColorSpace),rt=S.colorSpace===Qe?null:ne.getPrimaries(S.colorSpace),dt=S.colorSpace===Qe||mt===rt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let Et=S.isCompressedTexture||S.image[0].isCompressedTexture,Ot=S.image[0]&&S.image[0].isDataTexture,$=[];for(let nt=0;nt<6;nt++)!Et&&!Ot?$[nt]=x(S.image[nt],!1,!0,n.maxCubemapSize):$[nt]=Ot?S.image[nt].image:S.image[nt],$[nt]=Pt(S,$[nt]);let ie=$[0],Ht=m(ie)||a,Lt=r.convert(S.format,S.colorSpace),yt=r.convert(S.type),pt=y(S.internalFormat,Lt,yt,S.colorSpace),Nt=a&&S.isVideoTexture!==!0,ee=tt.__version===void 0||Q===!0,be=M(S,ie,Ht);G(s.TEXTURE_CUBE_MAP,S,Ht);let Bt;if(Et){Nt&&ee&&e.texStorage2D(s.TEXTURE_CUBE_MAP,be,pt,ie.width,ie.height);for(let nt=0;nt<6;nt++){Bt=$[nt].mipmaps;for(let I=0;I<Bt.length;I++){let ot=Bt[I];S.format!==Mi?Lt!==null?Nt?e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,I,0,0,ot.width,ot.height,Lt,ot.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,I,pt,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,I,0,0,ot.width,ot.height,Lt,yt,ot.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,I,pt,ot.width,ot.height,0,Lt,yt,ot.data)}}}else{Bt=S.mipmaps,Nt&&ee&&(Bt.length>0&&be++,e.texStorage2D(s.TEXTURE_CUBE_MAP,be,pt,$[0].width,$[0].height));for(let nt=0;nt<6;nt++)if(Ot){Nt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,$[nt].width,$[nt].height,Lt,yt,$[nt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,pt,$[nt].width,$[nt].height,0,Lt,yt,$[nt].data);for(let I=0;I<Bt.length;I++){let ct=Bt[I].image[nt].image;Nt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,I+1,0,0,ct.width,ct.height,Lt,yt,ct.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,I+1,pt,ct.width,ct.height,0,Lt,yt,ct.data)}}else{Nt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Lt,yt,$[nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,pt,Lt,yt,$[nt]);for(let I=0;I<Bt.length;I++){let ot=Bt[I];Nt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,I+1,0,0,Lt,yt,ot.image[nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,I+1,pt,Lt,yt,ot.image[nt])}}}v(S,Ht)&&b(s.TEXTURE_CUBE_MAP),tt.__version=Z.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function lt(R,S,V,Q,Z,tt){let mt=r.convert(V.format,V.colorSpace),rt=r.convert(V.type),dt=y(V.internalFormat,mt,rt,V.colorSpace);if(!i.get(S).__hasExternalTextures){let Ot=Math.max(1,S.width>>tt),$=Math.max(1,S.height>>tt);Z===s.TEXTURE_3D||Z===s.TEXTURE_2D_ARRAY?e.texImage3D(Z,tt,dt,Ot,$,S.depth,0,mt,rt,null):e.texImage2D(Z,tt,dt,Ot,$,0,mt,rt,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),ft(S)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,Z,i.get(V).__webglTexture,0,wt(S)):(Z===s.TEXTURE_2D||Z>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Q,Z,i.get(V).__webglTexture,tt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function vt(R,S,V){if(s.bindRenderbuffer(s.RENDERBUFFER,R),S.depthBuffer&&!S.stencilBuffer){let Q=a===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(V||ft(S)){let Z=S.depthTexture;Z&&Z.isDepthTexture&&(Z.type===ln?Q=s.DEPTH_COMPONENT32F:Z.type===cn&&(Q=s.DEPTH_COMPONENT24));let tt=wt(S);ft(S)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,tt,Q,S.width,S.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,tt,Q,S.width,S.height)}else s.renderbufferStorage(s.RENDERBUFFER,Q,S.width,S.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,R)}else if(S.depthBuffer&&S.stencilBuffer){let Q=wt(S);V&&ft(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Q,s.DEPTH24_STENCIL8,S.width,S.height):ft(S)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Q,s.DEPTH24_STENCIL8,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,R)}else{let Q=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let Z=0;Z<Q.length;Z++){let tt=Q[Z],mt=r.convert(tt.format,tt.colorSpace),rt=r.convert(tt.type),dt=y(tt.internalFormat,mt,rt,tt.colorSpace),Et=wt(S);V&&ft(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Et,dt,S.width,S.height):ft(S)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Et,dt,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,dt,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Rt(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),L(S.depthTexture,0);let Q=i.get(S.depthTexture).__webglTexture,Z=wt(S);if(S.depthTexture.format===In)ft(S)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(S.depthTexture.format===gs)ft(S)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function bt(R){let S=i.get(R),V=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Rt(S.__webglFramebuffer,R)}else if(V){S.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[Q]),S.__webglDepthbuffer[Q]=s.createRenderbuffer(),vt(S.__webglDepthbuffer[Q],R,!1)}else e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=s.createRenderbuffer(),vt(S.__webglDepthbuffer,R,!1);e.bindFramebuffer(s.FRAMEBUFFER,null)}function qt(R,S,V){let Q=i.get(R);S!==void 0&&lt(Q.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&bt(R)}function B(R){let S=R.texture,V=i.get(R),Q=i.get(S);R.addEventListener("dispose",U),R.isWebGLMultipleRenderTargets!==!0&&(Q.__webglTexture===void 0&&(Q.__webglTexture=s.createTexture()),Q.__version=S.version,o.memory.textures++);let Z=R.isWebGLCubeRenderTarget===!0,tt=R.isWebGLMultipleRenderTargets===!0,mt=m(R)||a;if(Z){V.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(a&&S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer[rt]=[];for(let dt=0;dt<S.mipmaps.length;dt++)V.__webglFramebuffer[rt][dt]=s.createFramebuffer()}else V.__webglFramebuffer[rt]=s.createFramebuffer()}else{if(a&&S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer=[];for(let rt=0;rt<S.mipmaps.length;rt++)V.__webglFramebuffer[rt]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(tt)if(n.drawBuffers){let rt=R.texture;for(let dt=0,Et=rt.length;dt<Et;dt++){let Ot=i.get(rt[dt]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=s.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&R.samples>0&&ft(R)===!1){let rt=tt?S:[S];V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let dt=0;dt<rt.length;dt++){let Et=rt[dt];V.__webglColorRenderbuffer[dt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[dt]);let Ot=r.convert(Et.format,Et.colorSpace),$=r.convert(Et.type),ie=y(Et.internalFormat,Ot,$,Et.colorSpace,R.isXRRenderTarget===!0),Ht=wt(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ht,ie,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,V.__webglColorRenderbuffer[dt])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),vt(V.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Z){e.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture),G(s.TEXTURE_CUBE_MAP,S,mt);for(let rt=0;rt<6;rt++)if(a&&S.mipmaps&&S.mipmaps.length>0)for(let dt=0;dt<S.mipmaps.length;dt++)lt(V.__webglFramebuffer[rt][dt],R,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,dt);else lt(V.__webglFramebuffer[rt],R,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);v(S,mt)&&b(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(tt){let rt=R.texture;for(let dt=0,Et=rt.length;dt<Et;dt++){let Ot=rt[dt],$=i.get(Ot);e.bindTexture(s.TEXTURE_2D,$.__webglTexture),G(s.TEXTURE_2D,Ot,mt),lt(V.__webglFramebuffer,R,Ot,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,0),v(Ot,mt)&&b(s.TEXTURE_2D)}e.unbindTexture()}else{let rt=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(a?rt=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(rt,Q.__webglTexture),G(rt,S,mt),a&&S.mipmaps&&S.mipmaps.length>0)for(let dt=0;dt<S.mipmaps.length;dt++)lt(V.__webglFramebuffer[dt],R,S,s.COLOR_ATTACHMENT0,rt,dt);else lt(V.__webglFramebuffer,R,S,s.COLOR_ATTACHMENT0,rt,0);v(S,mt)&&b(rt),e.unbindTexture()}R.depthBuffer&&bt(R)}function Ee(R){let S=m(R)||a,V=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let Q=0,Z=V.length;Q<Z;Q++){let tt=V[Q];if(v(tt,S)){let mt=R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,rt=i.get(tt).__webglTexture;e.bindTexture(mt,rt),b(mt),e.unbindTexture()}}}function _t(R){if(a&&R.samples>0&&ft(R)===!1){let S=R.isWebGLMultipleRenderTargets?R.texture:[R.texture],V=R.width,Q=R.height,Z=s.COLOR_BUFFER_BIT,tt=[],mt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=i.get(R),dt=R.isWebGLMultipleRenderTargets===!0;if(dt)for(let Et=0;Et<S.length;Et++)e.bindFramebuffer(s.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,rt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,rt.__webglFramebuffer);for(let Et=0;Et<S.length;Et++){tt.push(s.COLOR_ATTACHMENT0+Et),R.depthBuffer&&tt.push(mt);let Ot=rt.__ignoreDepthValues!==void 0?rt.__ignoreDepthValues:!1;if(Ot===!1&&(R.depthBuffer&&(Z|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&(Z|=s.STENCIL_BUFFER_BIT)),dt&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,rt.__webglColorRenderbuffer[Et]),Ot===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[mt]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[mt])),dt){let $=i.get(S[Et]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,$,0)}s.blitFramebuffer(0,0,V,Q,0,0,V,Q,Z,s.NEAREST),l&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,tt)}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),dt)for(let Et=0;Et<S.length;Et++){e.bindFramebuffer(s.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.RENDERBUFFER,rt.__webglColorRenderbuffer[Et]);let Ot=i.get(S[Et]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.TEXTURE_2D,Ot,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,rt.__webglMultisampledFramebuffer)}}function wt(R){return Math.min(n.maxSamples,R.samples)}function ft(R){let S=i.get(R);return a&&R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function te(R){let S=o.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function Pt(R,S){let V=R.colorSpace,Q=R.format,Z=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||R.format===Po||V!==wi&&V!==Qe&&(ne.getTransfer(V)===ue?a===!1?t.has("EXT_sRGB")===!0&&Q===Mi?(R.format=Po,R.minFilter=Pe,R.generateMipmaps=!1):S=Hr.sRGBToLinear(S):(Q!==Mi||Z!==un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),S}this.allocateTextureUnit=C,this.resetTextureUnits=O,this.setTexture2D=L,this.setTexture2DArray=k,this.setTexture3D=q,this.setTextureCube=j,this.rebindTextures=qt,this.setupRenderTarget=B,this.updateRenderTargetMipmap=Ee,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=ft}function M0(s,t,e){let i=e.isWebGL2;function n(r,o=Qe){let a,c=ne.getTransfer(o);if(r===un)return s.UNSIGNED_BYTE;if(r===Rh)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Ch)return s.UNSIGNED_SHORT_5_5_5_1;if(r===pd)return s.BYTE;if(r===md)return s.SHORT;if(r===mc)return s.UNSIGNED_SHORT;if(r===Ah)return s.INT;if(r===cn)return s.UNSIGNED_INT;if(r===ln)return s.FLOAT;if(r===Nn)return i?s.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===gd)return s.ALPHA;if(r===Mi)return s.RGBA;if(r===bd)return s.LUMINANCE;if(r===xd)return s.LUMINANCE_ALPHA;if(r===In)return s.DEPTH_COMPONENT;if(r===gs)return s.DEPTH_STENCIL;if(r===Po)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===vd)return s.RED;if(r===Ph)return s.RED_INTEGER;if(r===_d)return s.RG;if(r===Lh)return s.RG_INTEGER;if(r===Ih)return s.RGBA_INTEGER;if(r===Va||r===Ha||r===Wa||r===qa)if(c===ue)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Va)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ha)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Wa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===qa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Va)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ha)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Wa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===qa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===il||r===nl||r===sl||r===rl)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===il)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===nl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===sl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===rl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Dh)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===al||r===ol)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===al)return c===ue?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===ol)return c===ue?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===cl||r===ll||r===hl||r===ul||r===dl||r===fl||r===pl||r===ml||r===gl||r===bl||r===xl||r===vl||r===_l||r===yl)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===cl)return c===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===ll)return c===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===hl)return c===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ul)return c===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===dl)return c===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===fl)return c===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===pl)return c===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===ml)return c===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===gl)return c===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===bl)return c===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===xl)return c===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===vl)return c===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===_l)return c===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===yl)return c===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Xa||r===Ml||r===wl)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Xa)return c===ue?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Ml)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===wl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===yd||r===Sl||r===Tl||r===El)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Xa)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Sl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Tl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===El)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ln?i?s.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:n}}function S0(s,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,kh(s)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function n(m,d,v,b,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,y)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,v,b):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ge&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ge&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let v=t.get(d).envMap;if(v&&(m.envMap.value=v,m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap){m.lightMap.value=d.lightMap;let b=s._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=d.lightMapIntensity*b,e(d.lightMap,m.lightMapTransform)}d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,v,b){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*v,m.scale.value=b*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),t.get(d).envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,v){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ge&&m.clearcoatNormalScale.value.negate())),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let v=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function T0(s,t,e,i){let n={},r={},o=[],a=e.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(v,b){let y=b.program;i.uniformBlockBinding(v,y)}function l(v,b){let y=n[v.id];y===void 0&&(g(v),y=h(v),n[v.id]=y,v.addEventListener("dispose",m));let M=b.program;i.updateUBOMapping(v,M);let w=t.render.frame;r[v.id]!==w&&(f(v),r[v.id]=w)}function h(v){let b=u();v.__bindingPointIndex=b;let y=s.createBuffer(),M=v.__size,w=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,M,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,y),y}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let b=n[v.id],y=v.uniforms,M=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let w=0,A=y.length;w<A;w++){let U=Array.isArray(y[w])?y[w]:[y[w]];for(let _=0,T=U.length;_<T;_++){let F=U[_];if(p(F,w,_,M)===!0){let N=F.__offset,O=Array.isArray(F.value)?F.value:[F.value],C=0;for(let D=0;D<O.length;D++){let L=O[D],k=x(L);typeof L=="number"||typeof L=="boolean"?(F.__data[0]=L,s.bufferSubData(s.UNIFORM_BUFFER,N+C,F.__data)):L.isMatrix3?(F.__data[0]=L.elements[0],F.__data[1]=L.elements[1],F.__data[2]=L.elements[2],F.__data[3]=0,F.__data[4]=L.elements[3],F.__data[5]=L.elements[4],F.__data[6]=L.elements[5],F.__data[7]=0,F.__data[8]=L.elements[6],F.__data[9]=L.elements[7],F.__data[10]=L.elements[8],F.__data[11]=0):(L.toArray(F.__data,C),C+=k.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,F.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(v,b,y,M){let w=v.value,A=b+"_"+y;if(M[A]===void 0)return typeof w=="number"||typeof w=="boolean"?M[A]=w:M[A]=w.clone(),!0;{let U=M[A];if(typeof w=="number"||typeof w=="boolean"){if(U!==w)return M[A]=w,!0}else if(U.equals(w)===!1)return U.copy(w),!0}return!1}function g(v){let b=v.uniforms,y=0,M=16;for(let A=0,U=b.length;A<U;A++){let _=Array.isArray(b[A])?b[A]:[b[A]];for(let T=0,F=_.length;T<F;T++){let N=_[T],O=Array.isArray(N.value)?N.value:[N.value];for(let C=0,D=O.length;C<D;C++){let L=O[C],k=x(L),q=y%M;q!==0&&M-q<k.boundary&&(y+=M-q),N.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=k.storage}}}let w=y%M;return w>0&&(y+=M-w),v.__size=y,v.__cache={},this}function x(v){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=48,b.storage=48):v.isMatrix4?(b.boundary=64,b.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),b}function m(v){let b=v.target;b.removeEventListener("dispose",m);let y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(n[b.id]),delete n[b.id],delete r[b.id]}function d(){for(let v in n)s.deleteBuffer(n[v]);o=[],n={},r={}}return{bind:c,update:l,dispose:d}}function vh(s,t,e,i,n,r,o){let a=Yo.distanceSqToPoint(s);if(a<e){let c=new P;Yo.closestPointToPoint(s,c),c.applyMatrix4(i);let l=n.ray.origin.distanceTo(c);if(l<n.near||l>n.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,object:o})}}function xc(){let s=0,t=0,e=0,i=0;function n(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){n(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,p*=h,n(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+i*a}}}function _h(s,t,e,i,n){let r=(i-t)*.5,o=(n-e)*.5,a=s*s,c=s*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*s+e}function E0(s,t){let e=1-s;return e*e*t}function A0(s,t){return 2*(1-s)*s*t}function R0(s,t){return s*s*t}function Fs(s,t,e,i){return E0(s,t)+A0(s,e)+R0(s,i)}function C0(s,t){let e=1-s;return e*e*e*t}function P0(s,t){let e=1-s;return 3*e*e*s*t}function L0(s,t){return 3*(1-s)*s*s*t}function I0(s,t){return s*s*s*t}function zs(s,t,e,i,n){return C0(s,t)+P0(s,e)+L0(s,i)+I0(s,n)}function Dr(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function D0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Du,Jc,Uu,Sh,Nu,ji,Di,Ge,me,hn,hs,Ur,Zc,$c,Fu,Cn,zu,Ou,Qc,tl,ku,Bu,Gu,Vu,So,To,Hu,Wu,qu,Xu,ju,Ku,Yu,Ju,Zu,$u,Qu,td,Nr,ed,id,nd,sd,Th,rd,ad,Ii,od,cd,ld,hd,ud,dd,Eh,fs,ps,Eo,Ao,da,Ro,yi,ms,Ye,el,Ga,Pe,fd,Un,un,pd,md,mc,Ah,cn,ln,Nn,Rh,Ch,Ln,gd,Mi,bd,xd,In,gs,vd,Ph,_d,Lh,Ih,Va,Ha,Wa,qa,il,nl,sl,rl,Dh,al,ol,cl,ll,hl,ul,dl,fl,pl,ml,gl,bl,xl,vl,_l,yl,Xa,Ml,wl,yd,Sl,Tl,El,Fr,zr,ja,Al,Rl,Cl,Uh,Dn,Md,wd,Nh,Sd,Qe,Me,wi,gc,fa,Or,ue,kr,Br,qn,Pl,Td,Ed,Ad,Fh,Rd,Cd,Pd,Ld,Co,Ks,Si,Po,Ji,Gr,fn,Oe,Ka,Lo,at,Vt,Ja,Il,Dl,Ul,or,Ud,ne,Xn,Hr,Nd,Wr,Fd,di,Yt,Do,Ze,bs,Uo,fi,P,Qa,Nl,Zi,Vi,xi,cr,jn,Kn,Yn,nn,sn,Sn,Ps,lr,hr,Tn,zd,Ls,eo,ai,Hi,io,ur,rn,no,dr,so,Os,Kt,Jn,vi,Od,kd,an,fr,si,Fl,zl,Fn,qr,Bd,Ol,Zn,Wi,pr,Is,Gd,Vd,kl,Bl,Gl,Hd,Wd,De,_i,qi,ro,Xi,$n,Qn,Vl,ao,oo,co,mr,os,Oh,on,gr,Ut,ke,qd,$i,Xr,_e,br,Tt,jr,Kr,Zt,Xd,ui,ho,ts,ri,Ds,Ce,Jt,Hl,En,xr,Wl,es,is,ns,uo,vr,_r,yr,Mr,ql,Xl,jl,wr,Sr,zt,Ui,Yd,Jd,Zd,ye,vs,Je,ss,rs,No,Yr,Fo,fo,$d,Qd,Ki,An,Er,ks,ti,ef,nf,sf,rf,af,of,cf,lf,hf,uf,df,ff,pf,mf,gf,bf,xf,vf,_f,yf,Mf,wf,Sf,Tf,Ef,Af,Rf,Cf,Pf,Lf,If,Df,Uf,Nf,Ff,zf,Of,kf,Bf,Gf,Vf,Hf,Wf,qf,Xf,jf,Kf,Yf,Jf,Zf,$f,Qf,tp,ep,ip,np,sp,rp,ap,op,cp,lp,hp,up,dp,fp,pp,mp,gp,bp,xp,vp,_p,yp,Mp,wp,Sp,Tp,Ep,Ap,Rp,Cp,Pp,Lp,Ip,Dp,Up,Np,Fp,zp,Op,kp,Bp,Gp,Vp,Hp,Wp,qp,Xp,jp,Kp,Yp,Jp,Zp,$p,Qp,tm,em,im,nm,sm,rm,am,om,cm,lm,hm,um,dm,fm,pm,mm,gm,bm,xm,vm,_m,ym,Mm,wm,Sm,Tm,Em,Am,Rm,Cm,Pm,Lm,Im,Dm,Um,Ft,st,Li,Ar,_s,cs,Kl,Pn,po,Yl,mo,go,bo,Rn,as,Jl,Jr,Zr,Gh,Vh,Hh,Wh,qh,th,eh,ih,nh,sh,zo,Oo,ko,xo,ds,kg,Bg,Yg,Jg,$g,a0,Go,Vo,f0,Ho,Wo,b0,x0,qo,Be,w0,Ns,Xo,Bs,jo,$r,Ni,Qr,je,Gs,Vs,Hs,mh,gh,bh,vo,Cr,ta,Ko,xh,Yo,Pr,Lr,Ws,ys,pi,qs,Jo,Ir,_o,yo,Mo,Zo,ea,$o,ia,Qo,na,tc,sa,yh,ec,ic,Xs,ra,pn,mn,aa,Ti,oa,Ms,nc,sc,rc,Ei,zn,ac,oc,cc,js,On,lc,hc,U0,uc,ca,la,wo,Mh,wh,dc,fc,ha,ua,vc,N0,_c,F0,z0,O0,k0,B0,G0,V0,pc,pe,yb,mi=$e(()=>{Du=0,Jc=1,Uu=2,Sh=1,Nu=2,ji=3,Di=0,Ge=1,me=2,hn=0,hs=1,Ur=2,Zc=3,$c=4,Fu=5,Cn=100,zu=101,Ou=102,Qc=103,tl=104,ku=200,Bu=201,Gu=202,Vu=203,So=204,To=205,Hu=206,Wu=207,qu=208,Xu=209,ju=210,Ku=211,Yu=212,Ju=213,Zu=214,$u=0,Qu=1,td=2,Nr=3,ed=4,id=5,nd=6,sd=7,Th=0,rd=1,ad=2,Ii=0,od=1,cd=2,ld=3,hd=4,ud=5,dd=6,Eh=300,fs=301,ps=302,Eo=303,Ao=304,da=306,Ro=1e3,yi=1001,ms=1002,Ye=1003,el=1004,Ga=1005,Pe=1006,fd=1007,Un=1008,un=1009,pd=1010,md=1011,mc=1012,Ah=1013,cn=1014,ln=1015,Nn=1016,Rh=1017,Ch=1018,Ln=1020,gd=1021,Mi=1023,bd=1024,xd=1025,In=1026,gs=1027,vd=1028,Ph=1029,_d=1030,Lh=1031,Ih=1033,Va=33776,Ha=33777,Wa=33778,qa=33779,il=35840,nl=35841,sl=35842,rl=35843,Dh=36196,al=37492,ol=37496,cl=37808,ll=37809,hl=37810,ul=37811,dl=37812,fl=37813,pl=37814,ml=37815,gl=37816,bl=37817,xl=37818,vl=37819,_l=37820,yl=37821,Xa=36492,Ml=36494,wl=36495,yd=36283,Sl=36284,Tl=36285,El=36286,Fr=2300,zr=2301,ja=2302,Al=2400,Rl=2401,Cl=2402,Uh=3e3,Dn=3001,Md=3200,wd=3201,Nh=0,Sd=1,Qe="",Me="srgb",wi="srgb-linear",gc="display-p3",fa="display-p3-linear",Or="linear",ue="srgb",kr="rec709",Br="p3",qn=7680,Pl=519,Td=512,Ed=513,Ad=514,Fh=515,Rd=516,Cd=517,Pd=518,Ld=519,Co=35044,Ks=35048,Si="300 es",Po=1035,Ji=2e3,Gr=2001,fn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let n=this._listeners[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}},Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ka=Math.PI/180,Lo=180/Math.PI;at=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vt=class s{constructor(t,e,i,n,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,c,l)}set(t,e,i,n,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],p=i[5],g=i[8],x=n[0],m=n[3],d=n[6],v=n[1],b=n[4],y=n[7],M=n[2],w=n[5],A=n[8];return r[0]=o*x+a*v+c*M,r[3]=o*m+a*b+c*w,r[6]=o*d+a*y+c*A,r[1]=l*x+h*v+u*M,r[4]=l*m+h*b+u*w,r[7]=l*d+h*y+u*A,r[2]=f*x+p*v+g*M,r[5]=f*m+p*b+g*w,r[8]=f*d+p*y+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+n*r*l-n*o*c}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,p=l*r-o*c,g=e*u+i*f+n*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(n*l-h*i)*x,t[2]=(a*i-n*o)*x,t[3]=f*x,t[4]=(h*e-n*c)*x,t[5]=(n*r-a*e)*x,t[6]=p*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-n*l,n*c,-n*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ja.makeScale(t,e)),this}rotate(t){return this.premultiply(Ja.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ja.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ja=new Vt;Il={};Dl=new Vt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Ul=new Vt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),or={[wi]:{transfer:Or,primaries:kr,toReference:s=>s,fromReference:s=>s},[Me]:{transfer:ue,primaries:kr,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[fa]:{transfer:Or,primaries:Br,toReference:s=>s.applyMatrix3(Ul),fromReference:s=>s.applyMatrix3(Dl)},[gc]:{transfer:ue,primaries:Br,toReference:s=>s.convertSRGBToLinear().applyMatrix3(Ul),fromReference:s=>s.applyMatrix3(Dl).convertLinearToSRGB()}},Ud=new Set([wi,fa]),ne={enabled:!0,_workingColorSpace:wi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Ud.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;let i=or[t].toReference,n=or[e].fromReference;return n(i(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return or[s].primaries},getTransfer:function(s){return s===Qe?Or:or[s].transfer}};Hr=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Xn===void 0&&(Xn=Vr("canvas")),Xn.width=t.width,Xn.height=t.height;let i=Xn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Xn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Vr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=us(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(us(e[i]/255)*255):e[i]=us(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Nd=0,Wr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=dn(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push($a(n[o].image)):r.push($a(n[o]))}else r=$a(n);i.url=r}return e||(t.images[this.uuid]=i),i}};Fd=0,di=class s extends fn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=yi,n=yi,r=Pe,o=Un,a=Mi,c=un,l=s.DEFAULT_ANISOTROPY,h=Qe){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=dn(),this.name="",this.source=new Wr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Us("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Dn?Me:Qe),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ro:t.x=t.x-Math.floor(t.x);break;case yi:t.x=t.x<0?0:1;break;case ms:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ro:t.y=t.y-Math.floor(t.y);break;case yi:t.y=t.y<0?0:1;break;case ms:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Us("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Me?Dn:Uh}set encoding(t){Us("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Dn?Me:Qe}};di.DEFAULT_IMAGE=null;di.DEFAULT_MAPPING=Eh;di.DEFAULT_ANISOTROPY=1;Yt=class s{constructor(t=0,e=0,i=0,n=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],g=c[9],x=c[2],m=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,y=(p+1)/2,M=(d+1)/2,w=(h+f)/4,A=(u+x)/4,U=(g+m)/4;return b>y&&b>M?b<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(b),n=w/i,r=A/i):y>M?y<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(y),i=w/n,r=U/n):M<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(M),i=A/r,n=U/r),this.set(i,n,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((l+p+d-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Do=class extends fn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Yt(0,0,t,e),this.scissorTest=!1,this.viewport=new Yt(0,0,t,e);let n={width:t,height:e,depth:1};i.encoding!==void 0&&(Us("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Dn?Me:Qe),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pe,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new di(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Wr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ze=class extends Do{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},bs=class extends di{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Uo=class extends di{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},fi=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let c=i[n+0],l=i[n+1],h=i[n+2],u=i[n+3],f=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==f||l!==p||h!==g){let m=1-a,d=c*f+l*p+h*g+u*x,v=d>=0?1:-1,b=1-d*d;if(b>Number.EPSILON){let M=Math.sqrt(b),w=Math.atan2(M,d*v);m=Math.sin(m*w)/M,a=Math.sin(a*w)/M}let y=a*v;if(c=c*m+f*y,l=l*m+p*y,h=h*m+g*y,u=u*m+x*y,m===1-a){let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,o){let a=i[n],c=i[n+1],l=i[n+2],h=i[n+3],u=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*p-l*f,t[e+1]=c*g+h*f+l*u-a*p,t[e+2]=l*g+h*p+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(n/2),u=a(r/2),f=c(i/2),p=c(n/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"YZX":this._x=f*h*u+l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u-f*p*g;break;case"XZY":this._x=f*h*u-l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-n)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(n+o)/p,this._z=(r+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(r-l)/p,this._x=(n+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-n)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ie(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+n*l-r*c,this._y=n*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-n*a,this._w=o*h-i*a-n*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+n*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=n,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*n+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=n*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),n=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(n),i*Math.sin(r),i*Math.cos(r),e*Math.sin(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class s{constructor(t=0,e=0,i=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*n-a*i),h=2*(a*e-r*n),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=n+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=n*c-r*a,this.y=r*o-i*c,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Qa.copy(this).projectOnVector(t),this.sub(Qa)}reflect(t){return this.sub(Qa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qa=new P,Nl=new fi,Zi=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,xi):xi.fromBufferAttribute(r,o),xi.applyMatrix4(t.matrixWorld),this.expandByPoint(xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),cr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),cr.copy(i.boundingBox)),cr.applyMatrix4(t.matrixWorld),this.union(cr)}let n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,xi),xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ps),lr.subVectors(this.max,Ps),jn.subVectors(t.a,Ps),Kn.subVectors(t.b,Ps),Yn.subVectors(t.c,Ps),nn.subVectors(Kn,jn),sn.subVectors(Yn,Kn),Sn.subVectors(jn,Yn);let e=[0,-nn.z,nn.y,0,-sn.z,sn.y,0,-Sn.z,Sn.y,nn.z,0,-nn.x,sn.z,0,-sn.x,Sn.z,0,-Sn.x,-nn.y,nn.x,0,-sn.y,sn.x,0,-Sn.y,Sn.x,0];return!to(e,jn,Kn,Yn,lr)||(e=[1,0,0,0,1,0,0,0,1],!to(e,jn,Kn,Yn,lr))?!1:(hr.crossVectors(nn,sn),e=[hr.x,hr.y,hr.z],to(e,jn,Kn,Yn,lr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Vi=[new P,new P,new P,new P,new P,new P,new P,new P],xi=new P,cr=new Zi,jn=new P,Kn=new P,Yn=new P,nn=new P,sn=new P,Sn=new P,Ps=new P,lr=new P,hr=new P,Tn=new P;zd=new Zi,Ls=new P,eo=new P,ai=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):zd.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ls.subVectors(t,this.center);let e=Ls.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Ls,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(eo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ls.copy(t.center).add(eo)),this.expandByPoint(Ls.copy(t.center).sub(eo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Hi=new P,io=new P,ur=new P,rn=new P,no=new P,dr=new P,so=new P,Os=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hi.copy(this.origin).addScaledVector(this.direction,e),Hi.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){io.copy(t).add(e).multiplyScalar(.5),ur.copy(e).sub(t).normalize(),rn.copy(this.origin).sub(io);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ur),a=rn.dot(this.direction),c=-rn.dot(ur),l=rn.lengthSq(),h=Math.abs(1-o*o),u,f,p,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,p=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(io).addScaledVector(ur,f),p}intersectSphere(t,e){Hi.subVectors(t.center,this.origin);let i=Hi.dot(this.direction),n=Hi.dot(Hi)-i*i,r=t.radius*t.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,n=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,n=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||a>n)||((a>i||i!==i)&&(i=a),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Hi)!==null}intersectTriangle(t,e,i,n,r){no.subVectors(e,t),dr.subVectors(i,t),so.crossVectors(no,dr);let o=this.direction.dot(so),a;if(o>0){if(n)return null;a=1}else if(o<0)a=-1,o=-o;else return null;rn.subVectors(this.origin,t);let c=a*this.direction.dot(dr.crossVectors(rn,dr));if(c<0)return null;let l=a*this.direction.dot(no.cross(rn));if(l<0||c+l>o)return null;let h=-a*rn.dot(so);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kt=class s{constructor(t,e,i,n,r,o,a,c,l,h,u,f,p,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,c,l,h,u,f,p,g,x,m)}set(t,e,i,n,r,o,a,c,l,h,u,f,p,g,x,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=n,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/Jn.setFromMatrixColumn(t,0).length(),r=1/Jn.setFromMatrixColumn(t,1).length(),o=1/Jn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+g*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=g+p*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,p=c*u,g=l*h,x=l*u;e[0]=f+x*a,e[4]=g*a-p,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,p=c*u,g=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,p=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-p,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=p*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,p=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,p=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Od,t,kd)}lookAt(t,e,i){let n=this.elements;return si.subVectors(t,e),si.lengthSq()===0&&(si.z=1),si.normalize(),an.crossVectors(i,si),an.lengthSq()===0&&(Math.abs(i.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),an.crossVectors(i,si)),an.normalize(),fr.crossVectors(si,an),n[0]=an.x,n[4]=fr.x,n[8]=si.x,n[1]=an.y,n[5]=fr.y,n[9]=si.y,n[2]=an.z,n[6]=fr.z,n[10]=si.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],p=i[13],g=i[2],x=i[6],m=i[10],d=i[14],v=i[3],b=i[7],y=i[11],M=i[15],w=n[0],A=n[4],U=n[8],_=n[12],T=n[1],F=n[5],N=n[9],O=n[13],C=n[2],D=n[6],L=n[10],k=n[14],q=n[3],j=n[7],Y=n[11],J=n[15];return r[0]=o*w+a*T+c*C+l*q,r[4]=o*A+a*F+c*D+l*j,r[8]=o*U+a*N+c*L+l*Y,r[12]=o*_+a*O+c*k+l*J,r[1]=h*w+u*T+f*C+p*q,r[5]=h*A+u*F+f*D+p*j,r[9]=h*U+u*N+f*L+p*Y,r[13]=h*_+u*O+f*k+p*J,r[2]=g*w+x*T+m*C+d*q,r[6]=g*A+x*F+m*D+d*j,r[10]=g*U+x*N+m*L+d*Y,r[14]=g*_+x*O+m*k+d*J,r[3]=v*w+b*T+y*C+M*q,r[7]=v*A+b*F+y*D+M*j,r[11]=v*U+b*N+y*L+M*Y,r[15]=v*_+b*O+y*k+M*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],x=t[7],m=t[11],d=t[15];return g*(+r*c*u-n*l*u-r*a*f+i*l*f+n*a*p-i*c*p)+x*(+e*c*p-e*l*f+r*o*f-n*o*p+n*l*h-r*c*h)+m*(+e*l*u-e*a*p-r*o*u+i*o*p+r*a*h-i*l*h)+d*(-n*a*h-e*c*u+e*a*f+n*o*u-i*o*f+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],x=t[13],m=t[14],d=t[15],v=u*m*l-x*f*l+x*c*p-a*m*p-u*c*d+a*f*d,b=g*f*l-h*m*l-g*c*p+o*m*p+h*c*d-o*f*d,y=h*x*l-g*u*l+g*a*p-o*x*p-h*a*d+o*u*d,M=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,w=e*v+i*b+n*y+r*M;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/w;return t[0]=v*A,t[1]=(x*f*r-u*m*r-x*n*p+i*m*p+u*n*d-i*f*d)*A,t[2]=(a*m*r-x*c*r+x*n*l-i*m*l-a*n*d+i*c*d)*A,t[3]=(u*c*r-a*f*r-u*n*l+i*f*l+a*n*p-i*c*p)*A,t[4]=b*A,t[5]=(h*m*r-g*f*r+g*n*p-e*m*p-h*n*d+e*f*d)*A,t[6]=(g*c*r-o*m*r-g*n*l+e*m*l+o*n*d-e*c*d)*A,t[7]=(o*f*r-h*c*r+h*n*l-e*f*l-o*n*p+e*c*p)*A,t[8]=y*A,t[9]=(g*u*r-h*x*r-g*i*p+e*x*p+h*i*d-e*u*d)*A,t[10]=(o*x*r-g*a*r+g*i*l-e*x*l-o*i*d+e*a*d)*A,t[11]=(h*a*r-o*u*r-h*i*l+e*u*l+o*i*p-e*a*p)*A,t[12]=M*A,t[13]=(h*x*n-g*u*n+g*i*f-e*x*f-h*i*m+e*u*m)*A,t[14]=(g*a*n-o*x*n-g*i*c+e*x*c+o*i*m-e*a*m)*A,t[15]=(o*u*n-h*a*n+h*i*c-e*u*c-o*i*f+e*a*f)*A,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-n*c,l*c+n*a,0,l*a+n*c,h*a+i,h*c-n*o,0,l*c-n*a,h*c+n*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,p=r*h,g=r*u,x=o*h,m=o*u,d=a*u,v=c*l,b=c*h,y=c*u,M=i.x,w=i.y,A=i.z;return n[0]=(1-(x+d))*M,n[1]=(p+y)*M,n[2]=(g-b)*M,n[3]=0,n[4]=(p-y)*w,n[5]=(1-(f+d))*w,n[6]=(m+v)*w,n[7]=0,n[8]=(g+b)*A,n[9]=(m-v)*A,n[10]=(1-(f+x))*A,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,r=Jn.set(n[0],n[1],n[2]).length(),o=Jn.set(n[4],n[5],n[6]).length(),a=Jn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],vi.copy(this);let l=1/r,h=1/o,u=1/a;return vi.elements[0]*=l,vi.elements[1]*=l,vi.elements[2]*=l,vi.elements[4]*=h,vi.elements[5]*=h,vi.elements[6]*=h,vi.elements[8]*=u,vi.elements[9]*=u,vi.elements[10]*=u,e.setFromRotationMatrix(vi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,n,r,o,a=Ji){let c=this.elements,l=2*r/(e-t),h=2*r/(i-n),u=(e+t)/(e-t),f=(i+n)/(i-n),p,g;if(a===Ji)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Gr)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=Ji){let c=this.elements,l=1/(e-t),h=1/(i-n),u=1/(o-r),f=(e+t)*l,p=(i+n)*h,g,x;if(a===Ji)g=(o+r)*u,x=-2*u;else if(a===Gr)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Jn=new P,vi=new Kt,Od=new P(0,0,0),kd=new P(1,1,1),an=new P,fr=new P,si=new P,Fl=new Kt,zl=new fi,Fn=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],o=n[4],a=n[8],c=n[1],l=n[5],h=n[9],u=n[2],f=n[6],p=n[10];switch(e){case"XYZ":this._y=Math.asin(Ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Fl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zl.setFromEuler(this),this.setFromQuaternion(zl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";qr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Bd=0,Ol=new P,Zn=new fi,Wi=new Kt,pr=new P,Is=new P,Gd=new P,Vd=new fi,kl=new P(1,0,0),Bl=new P(0,1,0),Gl=new P(0,0,1),Hd={type:"added"},Wd={type:"removed"},De=class s extends fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=dn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new P,e=new Fn,i=new fi,n=new P(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Kt},normalMatrix:{value:new Vt}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zn.setFromAxisAngle(t,e),this.quaternion.multiply(Zn),this}rotateOnWorldAxis(t,e){return Zn.setFromAxisAngle(t,e),this.quaternion.premultiply(Zn),this}rotateX(t){return this.rotateOnAxis(kl,t)}rotateY(t){return this.rotateOnAxis(Bl,t)}rotateZ(t){return this.rotateOnAxis(Gl,t)}translateOnAxis(t,e){return Ol.copy(t).applyQuaternion(this.quaternion),this.position.add(Ol.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kl,t)}translateY(t){return this.translateOnAxis(Bl,t)}translateZ(t){return this.translateOnAxis(Gl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?pr.copy(t):pr.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(Is,pr,this.up):Wi.lookAt(pr,Is,this.up),this.quaternion.setFromRotationMatrix(Wi),n&&(Wi.extractRotation(n.matrixWorld),Zn.setFromRotationMatrix(Wi),this.quaternion.premultiply(Zn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Hd)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wd)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,t,Gd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,Vd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let n=this.children;for(let r=0,o=n.length;r<o;r++){let a=n[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),n.maxGeometryCount=this._maxGeometryCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];n.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=n,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};De.DEFAULT_UP=new P(0,1,0);De.DEFAULT_MATRIX_AUTO_UPDATE=!0;De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;_i=new P,qi=new P,ro=new P,Xi=new P,$n=new P,Qn=new P,Vl=new P,ao=new P,oo=new P,co=new P,mr=!1,os=class s{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),_i.subVectors(t,e),n.cross(_i);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){_i.subVectors(n,e),qi.subVectors(i,e),ro.subVectors(t,e);let o=_i.dot(_i),a=_i.dot(qi),c=_i.dot(ro),l=qi.dot(qi),h=qi.dot(ro),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getUV(t,e,i,n,r,o,a,c){return mr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),mr=!0),this.getInterpolation(t,e,i,n,r,o,a,c)}static getInterpolation(t,e,i,n,r,o,a,c){return this.getBarycoord(t,e,i,n,Xi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Xi.x),c.addScaledVector(o,Xi.y),c.addScaledVector(a,Xi.z),c)}static isFrontFacing(t,e,i,n){return _i.subVectors(i,e),qi.subVectors(t,e),_i.cross(qi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _i.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),_i.cross(qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,n,r){return mr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),mr=!0),s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,o,a;$n.subVectors(n,i),Qn.subVectors(r,i),ao.subVectors(t,i);let c=$n.dot(ao),l=Qn.dot(ao);if(c<=0&&l<=0)return e.copy(i);oo.subVectors(t,n);let h=$n.dot(oo),u=Qn.dot(oo);if(h>=0&&u<=h)return e.copy(n);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector($n,o);co.subVectors(t,r);let p=$n.dot(co),g=Qn.dot(co);if(g>=0&&p<=g)return e.copy(r);let x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(Qn,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Vl.subVectors(r,n),a=(u-h)/(u-h+(p-g)),e.copy(n).addScaledVector(Vl,a);let d=1/(m+x+f);return o=x*d,a=f*d,e.copy(i).addScaledVector($n,o).addScaledVector(Qn,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Oh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},on={h:0,s:0,l:0},gr={h:0,s:0,l:0};Ut=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=ne.workingColorSpace){return this.r=t,this.g=e,this.b=i,ne.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=ne.workingColorSpace){if(t=Id(t,1),e=Ie(e,0,1),i=Ie(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=lo(o,r,t+1/3),this.g=lo(o,r,t),this.b=lo(o,r,t-1/3)}return ne.toWorkingColorSpace(this,n),this}setStyle(t,e=Me){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Me){let i=Oh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=us(t.r),this.g=us(t.g),this.b=us(t.b),this}copyLinearToSRGB(t){return this.r=Za(t.r),this.g=Za(t.g),this.b=Za(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Me){return ne.fromWorkingColorSpace(ke.copy(this),t),Math.round(Ie(ke.r*255,0,255))*65536+Math.round(Ie(ke.g*255,0,255))*256+Math.round(Ie(ke.b*255,0,255))}getHexString(t=Me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(ke.copy(this),e);let i=ke.r,n=ke.g,r=ke.b,o=Math.max(i,n,r),a=Math.min(i,n,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(n-r)/u+(n<r?6:0);break;case n:c=(r-i)/u+2;break;case r:c=(i-n)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=Me){ne.fromWorkingColorSpace(ke.copy(this),t);let e=ke.r,i=ke.g,n=ke.b;return t!==Me?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(on),this.setHSL(on.h+t,on.s+e,on.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(on),t.getHSL(gr);let i=Ya(on.h,gr.h,e),n=Ya(on.s,gr.s,e),r=Ya(on.l,gr.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ke=new Ut;Ut.NAMES=Oh;qd=0,$i=class extends fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=dn(),this.name="",this.type="Material",this.blending=hs,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=So,this.blendDst=To,this.blendEquation=Cn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qn,this.stencilZFail=qn,this.stencilZPass=qn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==hs&&(i.blending=this.blending),this.side!==Di&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==So&&(i.blendSrc=this.blendSrc),this.blendDst!==To&&(i.blendDst=this.blendDst),this.blendEquation!==Cn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Nr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==qn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==qn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Xr=class extends $i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},_e=new P,br=new at,Tt=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Co,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ln,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)br.fromBufferAttribute(this,e),br.applyMatrix3(t),this.setXY(e,br.x,br.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Yi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=se(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Yi(e,this.array)),e}setX(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Yi(e,this.array)),e}setY(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Yi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Yi(e,this.array)),e}setW(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),i=se(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),i=se(i,this.array),n=se(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),i=se(i,this.array),n=se(n,this.array),r=se(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Co&&(t.usage=this.usage),t}},jr=class extends Tt{constructor(t,e,i){super(new Uint16Array(t),e,i)}},Kr=class extends Tt{constructor(t,e,i){super(new Uint32Array(t),e,i)}},Zt=class extends Tt{constructor(t,e,i){super(new Float32Array(t),e,i)}},Xd=0,ui=new Kt,ho=new De,ts=new P,ri=new Zi,Ds=new Zi,Ce=new P,Jt=class s extends fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=dn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zh(t)?Kr:jr)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Vt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ui.makeRotationFromQuaternion(t),this.applyMatrix4(ui),this}rotateX(t){return ui.makeRotationX(t),this.applyMatrix4(ui),this}rotateY(t){return ui.makeRotationY(t),this.applyMatrix4(ui),this}rotateZ(t){return ui.makeRotationZ(t),this.applyMatrix4(ui),this}translate(t,e,i){return ui.makeTranslation(t,e,i),this.applyMatrix4(ui),this}scale(t,e,i){return ui.makeScale(t,e,i),this.applyMatrix4(ui),this}lookAt(t){return ho.lookAt(t),ho.updateMatrix(),this.applyMatrix4(ho.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(t){let e=[];for(let i=0,n=t.length;i<n;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Zt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];ri.setFromBufferAttribute(r),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new P,1/0);return}if(t){let i=this.boundingSphere.center;if(ri.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ds.setFromBufferAttribute(a),this.morphTargetsRelative?(Ce.addVectors(ri.min,Ds.min),ri.expandByPoint(Ce),Ce.addVectors(ri.max,Ds.max),ri.expandByPoint(Ce)):(ri.expandByPoint(Ds.min),ri.expandByPoint(Ds.max))}ri.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)Ce.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Ce));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ce.fromBufferAttribute(a,l),c&&(ts.fromBufferAttribute(t,l),Ce.add(ts)),n=Math.max(n,i.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.array,n=e.position.array,r=e.normal.array,o=e.uv.array,a=n.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tt(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let T=0;T<a;T++)l[T]=new P,h[T]=new P;let u=new P,f=new P,p=new P,g=new at,x=new at,m=new at,d=new P,v=new P;function b(T,F,N){u.fromArray(n,T*3),f.fromArray(n,F*3),p.fromArray(n,N*3),g.fromArray(o,T*2),x.fromArray(o,F*2),m.fromArray(o,N*2),f.sub(u),p.sub(u),x.sub(g),m.sub(g);let O=1/(x.x*m.y-m.x*x.y);isFinite(O)&&(d.copy(f).multiplyScalar(m.y).addScaledVector(p,-x.y).multiplyScalar(O),v.copy(p).multiplyScalar(x.x).addScaledVector(f,-m.x).multiplyScalar(O),l[T].add(d),l[F].add(d),l[N].add(d),h[T].add(v),h[F].add(v),h[N].add(v))}let y=this.groups;y.length===0&&(y=[{start:0,count:i.length}]);for(let T=0,F=y.length;T<F;++T){let N=y[T],O=N.start,C=N.count;for(let D=O,L=O+C;D<L;D+=3)b(i[D+0],i[D+1],i[D+2])}let M=new P,w=new P,A=new P,U=new P;function _(T){A.fromArray(r,T*3),U.copy(A);let F=l[T];M.copy(F),M.sub(A.multiplyScalar(A.dot(F))).normalize(),w.crossVectors(U,F);let O=w.dot(h[T])<0?-1:1;c[T*4]=M.x,c[T*4+1]=M.y,c[T*4+2]=M.z,c[T*4+3]=O}for(let T=0,F=y.length;T<F;++T){let N=y[T],O=N.start,C=N.count;for(let D=O,L=O+C;D<L;D+=3)_(i[D+0]),_(i[D+1]),_(i[D+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Tt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let n=new P,r=new P,o=new P,a=new P,c=new P,l=new P,h=new P,u=new P;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);n.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)n.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),p=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*h;for(let d=0;d<h;d++)f[g++]=l[p++]}return new Tt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let a in n){let c=n[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],p=t(f,i);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let n={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(n[c]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let n=t.attributes;for(let l in n){let h=n[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hl=new Kt,En=new Os,xr=new ai,Wl=new P,es=new P,is=new P,ns=new P,uo=new P,vr=new P,_r=new at,yr=new at,Mr=new at,ql=new P,Xl=new P,jl=new P,wr=new P,Sr=new P,zt=class extends De{constructor(t=new Jt,e=new Xr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let a=this.morphTargetInfluences;if(r&&a){vr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(uo.fromBufferAttribute(u,t),o?vr.addScaledVector(uo,h):vr.addScaledVector(uo.sub(e),h))}e.add(vr)}return e}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xr.copy(i.boundingSphere),xr.applyMatrix4(r),En.copy(t.ray).recast(t.near),!(xr.containsPoint(En.origin)===!1&&(En.intersectSphere(xr,Wl)===null||En.origin.distanceToSquared(Wl)>(t.far-t.near)**2))&&(Hl.copy(r).invert(),En.copy(t.ray).applyMatrix4(Hl),!(i.boundingBox!==null&&En.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,En)))}_computeIntersections(t,e,i){let n,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=o[m.materialIndex],v=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=v,M=b;y<M;y+=3){let w=a.getX(y),A=a.getX(y+1),U=a.getX(y+2);n=Tr(this,d,t,i,l,h,u,w,A,U),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let v=a.getX(m),b=a.getX(m+1),y=a.getX(m+2);n=Tr(this,o,t,i,l,h,u,v,b,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=o[m.materialIndex],v=Math.max(m.start,p.start),b=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let y=v,M=b;y<M;y+=3){let w=y,A=y+1,U=y+2;n=Tr(this,d,t,i,l,h,u,w,A,U),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let v=m,b=m+1,y=m+2;n=Tr(this,o,t,i,l,h,u,v,b,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};Ui=class s extends Jt{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,n,o,2),g("x","z","y",1,-1,t,i,-e,n,o,3),g("x","y","z",1,-1,t,e,i,n,r,4),g("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(c),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(u,2));function g(x,m,d,v,b,y,M,w,A,U,_){let T=y/A,F=M/U,N=y/2,O=M/2,C=w/2,D=A+1,L=U+1,k=0,q=0,j=new P;for(let Y=0;Y<L;Y++){let J=Y*F-O;for(let et=0;et<D;et++){let G=et*T-N;j[x]=G*v,j[m]=J*b,j[d]=C,l.push(j.x,j.y,j.z),j[x]=0,j[m]=0,j[d]=w>0?1:-1,h.push(j.x,j.y,j.z),u.push(et/A),u.push(1-Y/U),k+=1}}for(let Y=0;Y<U;Y++)for(let J=0;J<A;J++){let et=f+J+D*Y,G=f+J+D*(Y+1),K=f+(J+1)+D*(Y+1),it=f+(J+1)+D*Y;c.push(et,G,it),c.push(G,K,it),q+=6}a.addGroup(p,q,_),p+=q,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};Yd={clone:xs,merge:Ke},Jd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ye=class extends $i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jd,this.fragmentShader=Zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=Kd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},vs=class extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=Ji}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Je=class extends vs{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Lo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ka*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Lo*2*Math.atan(Math.tan(Ka*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ka*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*n/c,e-=o.offsetY*i/l,n*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ss=-90,rs=1,No=class extends De{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Je(ss,rs,t,e);n.layers=this.layers,this.add(n);let r=new Je(ss,rs,t,e);r.layers=this.layers,this.add(r);let o=new Je(ss,rs,t,e);o.layers=this.layers,this.add(o);let a=new Je(ss,rs,t,e);a.layers=this.layers,this.add(a);let c=new Je(ss,rs,t,e);c.layers=this.layers,this.add(c);let l=new Je(ss,rs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Ji)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Gr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,r),t.setRenderTarget(i,1,n),t.render(e,o),t.setRenderTarget(i,2,n),t.render(e,a),t.setRenderTarget(i,3,n),t.render(e,c),t.setRenderTarget(i,4,n),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Yr=class extends di{constructor(t,e,i,n,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:fs,super(t,e,i,n,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fo=class extends Ze{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];e.encoding!==void 0&&(Us("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Dn?Me:Qe),this.texture=new Yr(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Pe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Ui(5,5,5),r=new ye({name:"CubemapFromEquirect",uniforms:xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ge,blending:hn});r.uniforms.tEquirect.value=e;let o=new zt(n,r),a=e.minFilter;return e.minFilter===Un&&(e.minFilter=Pe),new No(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,n){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}},fo=new P,$d=new P,Qd=new Vt,Ki=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=fo.subVectors(i,e).cross($d.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(fo),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Qd.getNormalMatrix(t),n=this.coplanarPoint(fo).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},An=new ai,Er=new P,ks=class{constructor(t=new Ki,e=new Ki,i=new Ki,n=new Ki,r=new Ki,o=new Ki){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ji){let i=this.planes,n=t.elements,r=n[0],o=n[1],a=n[2],c=n[3],l=n[4],h=n[5],u=n[6],f=n[7],p=n[8],g=n[9],x=n[10],m=n[11],d=n[12],v=n[13],b=n[14],y=n[15];if(i[0].setComponents(c-r,f-l,m-p,y-d).normalize(),i[1].setComponents(c+r,f+l,m+p,y+d).normalize(),i[2].setComponents(c+o,f+h,m+g,y+v).normalize(),i[3].setComponents(c-o,f-h,m-g,y-v).normalize(),i[4].setComponents(c-a,f-u,m-x,y-b).normalize(),e===Ji)i[5].setComponents(c+a,f+u,m+x,y+b).normalize();else if(e===Gr)i[5].setComponents(a,u,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),An.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),An.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(An)}intersectsSprite(t){return An.center.set(0,0,0),An.radius=.7071067811865476,An.applyMatrix4(t.matrixWorld),this.intersectsSphere(An)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Er.x=n.normal.x>0?t.max.x:t.min.x,Er.y=n.normal.y>0?t.max.y:t.min.y,Er.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Er)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};ti=class s extends Jt{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(n),l=a+1,h=c+1,u=t/a,f=e/c,p=[],g=[],x=[],m=[];for(let d=0;d<h;d++){let v=d*f-o;for(let b=0;b<l;b++){let y=b*u-r;g.push(y,-v,0),x.push(0,0,1),m.push(b/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let v=0;v<a;v++){let b=v+l*d,y=v+l*(d+1),M=v+1+l*(d+1),w=v+1+l*d;p.push(b,y,w),p.push(y,M,w)}this.setIndex(p),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(x,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},ef=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nf=`#ifdef USE_ALPHAHASH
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
#endif`,sf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,af=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,of=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cf=`#ifdef USE_AOMAP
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
#endif`,lf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hf=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,uf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,df=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ff=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mf=`#ifdef USE_IRIDESCENCE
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
#endif`,gf=`#ifdef USE_BUMPMAP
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
#endif`,bf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_f=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Sf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Tf=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Ef=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Af=`vec3 transformedNormal = objectNormal;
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
#endif`,Rf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,If="gl_FragColor = linearToOutputTexel( gl_FragColor );",Df=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Uf=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Nf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ff=`#ifdef USE_ENVMAP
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
#endif`,zf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Of=`#ifdef USE_ENVMAP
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
#endif`,kf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hf=`#ifdef USE_GRADIENTMAP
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
}`,Wf=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,qf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kf=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,Yf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,Jf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$f=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tp=`PhysicalMaterial material;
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
#endif`,ep=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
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
}`,ip=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,np=`#if defined( RE_IndirectDiffuse )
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
#endif`,sp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ap=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,op=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,cp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,lp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,up=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dp=`#if defined( USE_POINTS_UV )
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
#endif`,fp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,bp=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,xp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,vp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_p=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sp=`#ifdef USE_NORMALMAP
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
#endif`,Tp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ep=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ap=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,Lp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ip=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Up=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Np=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Op=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,kp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Gp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vp=`#ifdef USE_SKINNING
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
#endif`,Hp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wp=`#ifdef USE_SKINNING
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
#endif`,qp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kp=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yp=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Jp=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,em=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,im=`uniform sampler2D t2D;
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
}`,nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,am=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,om=`#include <common>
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
}`,cm=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,lm=`#define DISTANCE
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
}`,hm=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fm=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,pm=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,mm=`#include <common>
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
}`,gm=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,bm=`#define LAMBERT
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
}`,xm=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,vm=`#define MATCAP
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
}`,_m=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ym=`#define NORMAL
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
}`,Mm=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,wm=`#define PHONG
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
}`,Sm=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Tm=`#define STANDARD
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
}`,Em=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Am=`#define TOON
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
}`,Rm=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Cm=`uniform float size;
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
}`,Pm=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Lm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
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
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Im=`uniform vec3 color;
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
}`,Dm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Um=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ft={alphahash_fragment:ef,alphahash_pars_fragment:nf,alphamap_fragment:sf,alphamap_pars_fragment:rf,alphatest_fragment:af,alphatest_pars_fragment:of,aomap_fragment:cf,aomap_pars_fragment:lf,batching_pars_vertex:hf,batching_vertex:uf,begin_vertex:df,beginnormal_vertex:ff,bsdfs:pf,iridescence_fragment:mf,bumpmap_pars_fragment:gf,clipping_planes_fragment:bf,clipping_planes_pars_fragment:xf,clipping_planes_pars_vertex:vf,clipping_planes_vertex:_f,color_fragment:yf,color_pars_fragment:Mf,color_pars_vertex:wf,color_vertex:Sf,common:Tf,cube_uv_reflection_fragment:Ef,defaultnormal_vertex:Af,displacementmap_pars_vertex:Rf,displacementmap_vertex:Cf,emissivemap_fragment:Pf,emissivemap_pars_fragment:Lf,colorspace_fragment:If,colorspace_pars_fragment:Df,envmap_fragment:Uf,envmap_common_pars_fragment:Nf,envmap_pars_fragment:Ff,envmap_pars_vertex:zf,envmap_physical_pars_fragment:Yf,envmap_vertex:Of,fog_vertex:kf,fog_pars_vertex:Bf,fog_fragment:Gf,fog_pars_fragment:Vf,gradientmap_pars_fragment:Hf,lightmap_fragment:Wf,lightmap_pars_fragment:qf,lights_lambert_fragment:Xf,lights_lambert_pars_fragment:jf,lights_pars_begin:Kf,lights_toon_fragment:Jf,lights_toon_pars_fragment:Zf,lights_phong_fragment:$f,lights_phong_pars_fragment:Qf,lights_physical_fragment:tp,lights_physical_pars_fragment:ep,lights_fragment_begin:ip,lights_fragment_maps:np,lights_fragment_end:sp,logdepthbuf_fragment:rp,logdepthbuf_pars_fragment:ap,logdepthbuf_pars_vertex:op,logdepthbuf_vertex:cp,map_fragment:lp,map_pars_fragment:hp,map_particle_fragment:up,map_particle_pars_fragment:dp,metalnessmap_fragment:fp,metalnessmap_pars_fragment:pp,morphcolor_vertex:mp,morphnormal_vertex:gp,morphtarget_pars_vertex:bp,morphtarget_vertex:xp,normal_fragment_begin:vp,normal_fragment_maps:_p,normal_pars_fragment:yp,normal_pars_vertex:Mp,normal_vertex:wp,normalmap_pars_fragment:Sp,clearcoat_normal_fragment_begin:Tp,clearcoat_normal_fragment_maps:Ep,clearcoat_pars_fragment:Ap,iridescence_pars_fragment:Rp,opaque_fragment:Cp,packing:Pp,premultiplied_alpha_fragment:Lp,project_vertex:Ip,dithering_fragment:Dp,dithering_pars_fragment:Up,roughnessmap_fragment:Np,roughnessmap_pars_fragment:Fp,shadowmap_pars_fragment:zp,shadowmap_pars_vertex:Op,shadowmap_vertex:kp,shadowmask_pars_fragment:Bp,skinbase_vertex:Gp,skinning_pars_vertex:Vp,skinning_vertex:Hp,skinnormal_vertex:Wp,specularmap_fragment:qp,specularmap_pars_fragment:Xp,tonemapping_fragment:jp,tonemapping_pars_fragment:Kp,transmission_fragment:Yp,transmission_pars_fragment:Jp,uv_pars_fragment:Zp,uv_pars_vertex:$p,uv_vertex:Qp,worldpos_vertex:tm,background_vert:em,background_frag:im,backgroundCube_vert:nm,backgroundCube_frag:sm,cube_vert:rm,cube_frag:am,depth_vert:om,depth_frag:cm,distanceRGBA_vert:lm,distanceRGBA_frag:hm,equirect_vert:um,equirect_frag:dm,linedashed_vert:fm,linedashed_frag:pm,meshbasic_vert:mm,meshbasic_frag:gm,meshlambert_vert:bm,meshlambert_frag:xm,meshmatcap_vert:vm,meshmatcap_frag:_m,meshnormal_vert:ym,meshnormal_frag:Mm,meshphong_vert:wm,meshphong_frag:Sm,meshphysical_vert:Tm,meshphysical_frag:Em,meshtoon_vert:Am,meshtoon_frag:Rm,points_vert:Cm,points_frag:Pm,shadow_vert:Lm,shadow_frag:Im,sprite_vert:Dm,sprite_frag:Um},st={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},Li={basic:{uniforms:Ke([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.fog]),vertexShader:Ft.meshbasic_vert,fragmentShader:Ft.meshbasic_frag},lambert:{uniforms:Ke([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Ft.meshlambert_vert,fragmentShader:Ft.meshlambert_frag},phong:{uniforms:Ke([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:Ft.meshphong_vert,fragmentShader:Ft.meshphong_frag},standard:{uniforms:Ke([st.common,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.roughnessmap,st.metalnessmap,st.fog,st.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag},toon:{uniforms:Ke([st.common,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.gradientmap,st.fog,st.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Ft.meshtoon_vert,fragmentShader:Ft.meshtoon_frag},matcap:{uniforms:Ke([st.common,st.bumpmap,st.normalmap,st.displacementmap,st.fog,{matcap:{value:null}}]),vertexShader:Ft.meshmatcap_vert,fragmentShader:Ft.meshmatcap_frag},points:{uniforms:Ke([st.points,st.fog]),vertexShader:Ft.points_vert,fragmentShader:Ft.points_frag},dashed:{uniforms:Ke([st.common,st.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ft.linedashed_vert,fragmentShader:Ft.linedashed_frag},depth:{uniforms:Ke([st.common,st.displacementmap]),vertexShader:Ft.depth_vert,fragmentShader:Ft.depth_frag},normal:{uniforms:Ke([st.common,st.bumpmap,st.normalmap,st.displacementmap,{opacity:{value:1}}]),vertexShader:Ft.meshnormal_vert,fragmentShader:Ft.meshnormal_frag},sprite:{uniforms:Ke([st.sprite,st.fog]),vertexShader:Ft.sprite_vert,fragmentShader:Ft.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ft.background_vert,fragmentShader:Ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ft.backgroundCube_vert,fragmentShader:Ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ft.cube_vert,fragmentShader:Ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ft.equirect_vert,fragmentShader:Ft.equirect_frag},distanceRGBA:{uniforms:Ke([st.common,st.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ft.distanceRGBA_vert,fragmentShader:Ft.distanceRGBA_frag},shadow:{uniforms:Ke([st.lights,st.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:Ft.shadow_vert,fragmentShader:Ft.shadow_frag}};Li.physical={uniforms:Ke([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag};Ar={r:0,b:0,g:0};_s=class extends vs{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,o=i+t,a=n+e,c=n-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},cs=4,Kl=[.125,.215,.35,.446,.526,.582],Pn=20,po=new _s,Yl=new Ut,mo=null,go=0,bo=0,Rn=(1+Math.sqrt(5))/2,as=1/Rn,Jl=[new P(1,1,1),new P(-1,1,1),new P(1,1,-1),new P(-1,1,-1),new P(0,Rn,as),new P(0,Rn,-as),new P(as,0,Rn),new P(-as,0,Rn),new P(Rn,as,0),new P(-Rn,as,0)],Jr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){mo=this._renderer.getRenderTarget(),go=this._renderer.getActiveCubeFace(),bo=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,n,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ql(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$l(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(mo,go,bo),t.scissorTest=!1,Rr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===fs||t.mapping===ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),mo=this._renderer.getRenderTarget(),go=this._renderer.getActiveCubeFace(),bo=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Pe,minFilter:Pe,generateMipmaps:!1,type:Nn,format:Mi,colorSpace:wi,depthBuffer:!1},n=Zl(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zl(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gm(r)),this._blurMaterial=Vm(r,t,e)}return n}_compileMaterial(t){let e=new zt(this._lodPlanes[0],t);this._renderer.compile(e,po)}_sceneToCubeUV(t,e,i,n){let a=new Je(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Yl),h.toneMapping=Ii,h.autoClear=!1;let p=new Xr({name:"PMREM.Background",side:Ge,depthWrite:!1,depthTest:!1}),g=new zt(new Ui,p),x=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,x=!0):(p.color.copy(Yl),x=!0);for(let d=0;d<6;d++){let v=d%3;v===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):v===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));let b=this._cubeSize;Rr(n,v*b,d>2?b:0,b,b),h.setRenderTarget(n),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===fs||t.mapping===ps;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ql()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$l());let r=n?this._cubemapMaterial:this._equirectMaterial,o=new zt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Rr(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,po)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let n=1;n<this._lodPlanes.length;n++){let r=Math.sqrt(this._sigmas[n]*this._sigmas[n]-this._sigmas[n-1]*this._sigmas[n-1]),o=Jl[(n-1)%Jl.length];this._blur(t,n-1,n,r,o)}e.autoClear=i}_blur(t,e,i,n,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,n,"latitudinal",r),this._halfBlur(o,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new zt(this._lodPlanes[n],l),f=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Pn-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Pn;m>Pn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Pn}`);let d=[],v=0;for(let A=0;A<Pn;++A){let U=A/x,_=Math.exp(-U*U/2);d.push(_),A===0?v+=_:A<m&&(v+=2*_)}for(let A=0;A<d.length;A++)d[A]=d[A]/v;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-i;let y=this._sizeLods[n],M=3*y*(n>b-cs?n-b+cs:0),w=4*(this._cubeSize-y);Rr(e,M,w,3*y,2*y),c.setRenderTarget(e),c.render(u,po)}};Zr=class extends di{constructor(t,e,i,n,r,o,a,c,l,h){if(h=h!==void 0?h:In,h!==In&&h!==gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===In&&(i=cn),i===void 0&&h===gs&&(i=Ln),super(null,n,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ye,this.minFilter=c!==void 0?c:Ye,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Gh=new di,Vh=new Zr(1,1);Vh.compareFunction=Fh;Hh=new bs,Wh=new Uo,qh=new Yr,th=[],eh=[],ih=new Float32Array(16),nh=new Float32Array(9),sh=new Float32Array(4);zo=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=bg(e.type)}},Oo=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zg(e.type)}},ko=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(t,e[a.id],i)}}},xo=/(\w+)(\])?(\[|\.)?/g;ds=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let r=t.getActiveUniform(e,n),o=t.getUniformLocation(e,r.name);Og(r,o,this)}}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let o=t[n];o.id in e&&i.push(o)}return i}};kg=37297,Bg=0;Yg=/^[ \t]*#include +<([\w\d./]+)>/gm;Jg=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);$g=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;a0=0,Go=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Vo(t),e.set(t,i)),i}},Vo=class{constructor(t){this.id=a0++,this.code=t,this.usedTimes=0}};f0=0;Ho=class extends $i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wo=class extends $i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},b0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x0=`uniform sampler2D shadow_pass;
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
}`;qo=class extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Be=class extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}},w0={type:"move"},Ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),d=this._getHandJoint(l,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(w0)))}return a!==null&&(a.visible=n!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Be;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Xo=class extends fn{constructor(t,e){super();let i=this,n=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,g=null,x=e.getContextAttributes(),m=null,d=null,v=[],b=[],y=new at,M=null,w=new Je;w.layers.enable(1),w.viewport=new Yt;let A=new Je;A.layers.enable(2),A.viewport=new Yt;let U=[w,A],_=new qo;_.layers.enable(1),_.layers.enable(2);let T=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let K=v[G];return K===void 0&&(K=new Ns,v[G]=K),K.getTargetRaySpace()},this.getControllerGrip=function(G){let K=v[G];return K===void 0&&(K=new Ns,v[G]=K),K.getGripSpace()},this.getHand=function(G){let K=v[G];return K===void 0&&(K=new Ns,v[G]=K),K.getHandSpace()};function N(G){let K=b.indexOf(G.inputSource);if(K===-1)return;let it=v[K];it!==void 0&&(it.update(G.inputSource,G.frame,l||o),it.dispatchEvent({type:G.type,data:G.inputSource}))}function O(){n.removeEventListener("select",N),n.removeEventListener("selectstart",N),n.removeEventListener("selectend",N),n.removeEventListener("squeeze",N),n.removeEventListener("squeezestart",N),n.removeEventListener("squeezeend",N),n.removeEventListener("end",O),n.removeEventListener("inputsourceschange",C);for(let G=0;G<v.length;G++){let K=b[G];K!==null&&(b[G]=null,v[G].disconnect(K))}T=null,F=null,t.setRenderTarget(m),p=null,f=null,u=null,n=null,d=null,et.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(y.width,y.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(G){if(n=G,n!==null){if(m=t.getRenderTarget(),n.addEventListener("select",N),n.addEventListener("selectstart",N),n.addEventListener("selectend",N),n.addEventListener("squeeze",N),n.addEventListener("squeezestart",N),n.addEventListener("squeezeend",N),n.addEventListener("end",O),n.addEventListener("inputsourceschange",C),x.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(y),n.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let K={antialias:n.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(n,e,K),n.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),d=new Ze(p.framebufferWidth,p.framebufferHeight,{format:Mi,type:un,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let K=null,it=null,ht=null;x.depth&&(ht=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=x.stencil?gs:In,it=x.stencil?Ln:cn);let lt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};u=new XRWebGLBinding(n,e),f=u.createProjectionLayer(lt),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),d=new Ze(f.textureWidth,f.textureHeight,{format:Mi,type:un,depthTexture:new Zr(f.textureWidth,f.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0});let vt=t.properties.get(d);vt.__ignoreDepthValues=f.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await n.requestReferenceSpace(a),et.setContext(n),et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode};function C(G){for(let K=0;K<G.removed.length;K++){let it=G.removed[K],ht=b.indexOf(it);ht>=0&&(b[ht]=null,v[ht].disconnect(it))}for(let K=0;K<G.added.length;K++){let it=G.added[K],ht=b.indexOf(it);if(ht===-1){for(let vt=0;vt<v.length;vt++)if(vt>=b.length){b.push(it),ht=vt;break}else if(b[vt]===null){b[vt]=it,ht=vt;break}if(ht===-1)break}let lt=v[ht];lt&&lt.connect(it)}}let D=new P,L=new P;function k(G,K,it){D.setFromMatrixPosition(K.matrixWorld),L.setFromMatrixPosition(it.matrixWorld);let ht=D.distanceTo(L),lt=K.projectionMatrix.elements,vt=it.projectionMatrix.elements,Rt=lt[14]/(lt[10]-1),bt=lt[14]/(lt[10]+1),qt=(lt[9]+1)/lt[5],B=(lt[9]-1)/lt[5],Ee=(lt[8]-1)/lt[0],_t=(vt[8]+1)/vt[0],wt=Rt*Ee,ft=Rt*_t,te=ht/(-Ee+_t),Pt=te*-Ee;K.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Pt),G.translateZ(te),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert();let R=Rt+te,S=bt+te,V=wt-Pt,Q=ft+(ht-Pt),Z=qt*bt/S*R,tt=B*bt/S*R;G.projectionMatrix.makePerspective(V,Q,Z,tt,R,S),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}function q(G,K){K===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(K.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(n===null)return;_.near=A.near=w.near=G.near,_.far=A.far=w.far=G.far,(T!==_.near||F!==_.far)&&(n.updateRenderState({depthNear:_.near,depthFar:_.far}),T=_.near,F=_.far);let K=G.parent,it=_.cameras;q(_,K);for(let ht=0;ht<it.length;ht++)q(it[ht],K);it.length===2?k(_,w,A):_.projectionMatrix.copy(w.projectionMatrix),j(G,_,K)};function j(G,K,it){it===null?G.matrix.copy(K.matrixWorld):(G.matrix.copy(it.matrixWorld),G.matrix.invert(),G.matrix.multiply(K.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(K.projectionMatrix),G.projectionMatrixInverse.copy(K.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Lo*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(G){c=G,f!==null&&(f.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)};let Y=null;function J(G,K){if(h=K.getViewerPose(l||o),g=K,h!==null){let it=h.views;p!==null&&(t.setRenderTargetFramebuffer(d,p.framebuffer),t.setRenderTarget(d));let ht=!1;it.length!==_.cameras.length&&(_.cameras.length=0,ht=!0);for(let lt=0;lt<it.length;lt++){let vt=it[lt],Rt=null;if(p!==null)Rt=p.getViewport(vt);else{let qt=u.getViewSubImage(f,vt);Rt=qt.viewport,lt===0&&(t.setRenderTargetTextures(d,qt.colorTexture,f.ignoreDepthValues?void 0:qt.depthStencilTexture),t.setRenderTarget(d))}let bt=U[lt];bt===void 0&&(bt=new Je,bt.layers.enable(lt),bt.viewport=new Yt,U[lt]=bt),bt.matrix.fromArray(vt.transform.matrix),bt.matrix.decompose(bt.position,bt.quaternion,bt.scale),bt.projectionMatrix.fromArray(vt.projectionMatrix),bt.projectionMatrixInverse.copy(bt.projectionMatrix).invert(),bt.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),lt===0&&(_.matrix.copy(bt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ht===!0&&_.cameras.push(bt)}}for(let it=0;it<v.length;it++){let ht=b[it],lt=v[it];ht!==null&&lt!==void 0&&lt.update(ht,K,l||o)}Y&&Y(G,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}let et=new Bh;et.setAnimationLoop(J),this.setAnimationLoop=function(G){Y=G},this.dispose=function(){}}};Bs=class{constructor(t={}){let{canvas:e=Dd(),context:i=null,depth:n=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;i!==null?f=i.getContextAttributes().alpha:f=o;let p=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,d=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Me,this._useLegacyLights=!1,this.toneMapping=Ii,this.toneMappingExposure=1;let b=this,y=!1,M=0,w=0,A=null,U=-1,_=null,T=new Yt,F=new Yt,N=null,O=new Ut(0),C=0,D=e.width,L=e.height,k=1,q=null,j=null,Y=new Yt(0,0,D,L),J=new Yt(0,0,D,L),et=!1,G=new ks,K=!1,it=!1,ht=null,lt=new Kt,vt=new at,Rt=new P,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function qt(){return A===null?k:1}let B=i;function Ee(E,z){for(let W=0;W<E.length;W++){let X=E[W],H=e.getContext(X,z);if(H!==null)return H}return null}try{let E={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",I,!1),e.addEventListener("webglcontextcreationerror",ot,!1),B===null){let z=["webgl2","webgl","experimental-webgl"];if(b.isWebGL1Renderer===!0&&z.shift(),B=Ee(z,E),B===null)throw Ee(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&B instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),B.getShaderPrecisionFormat===void 0&&(B.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let _t,wt,ft,te,Pt,R,S,V,Q,Z,tt,mt,rt,dt,Et,Ot,$,ie,Ht,Lt,yt,pt,Nt,ee;function be(){_t=new Wm(B),wt=new Om(B,_t,t),_t.init(wt),pt=new M0(B,_t,wt),ft=new _0(B,_t,wt),te=new jm(B),Pt=new c0,R=new y0(B,_t,ft,Pt,wt,pt,te),S=new Bm(b),V=new Hm(b),Q=new tf(B,wt),Nt=new Fm(B,_t,Q,wt),Z=new qm(B,Q,te,Nt),tt=new Zm(B,Z,Q,te),Ht=new Jm(B,wt,R),Ot=new km(Pt),mt=new o0(b,S,V,_t,wt,Nt,Ot),rt=new S0(b,Pt),dt=new h0,Et=new g0(_t,wt),ie=new Nm(b,S,V,ft,tt,f,c),$=new v0(b,tt,wt),ee=new T0(B,te,wt,ft),Lt=new zm(B,_t,te,wt),yt=new Xm(B,_t,te,wt),te.programs=mt.programs,b.capabilities=wt,b.extensions=_t,b.properties=Pt,b.renderLists=dt,b.shadowMap=$,b.state=ft,b.info=te}be();let Bt=new Xo(b,B);this.xr=Bt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let E=_t.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=_t.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(E){E!==void 0&&(k=E,this.setSize(D,L,!1))},this.getSize=function(E){return E.set(D,L)},this.setSize=function(E,z,W=!0){if(Bt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=E,L=z,e.width=Math.floor(E*k),e.height=Math.floor(z*k),W===!0&&(e.style.width=E+"px",e.style.height=z+"px"),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(D*k,L*k).floor()},this.setDrawingBufferSize=function(E,z,W){D=E,L=z,k=W,e.width=Math.floor(E*W),e.height=Math.floor(z*W),this.setViewport(0,0,E,z)},this.getCurrentViewport=function(E){return E.copy(T)},this.getViewport=function(E){return E.copy(Y)},this.setViewport=function(E,z,W,X){E.isVector4?Y.set(E.x,E.y,E.z,E.w):Y.set(E,z,W,X),ft.viewport(T.copy(Y).multiplyScalar(k).floor())},this.getScissor=function(E){return E.copy(J)},this.setScissor=function(E,z,W,X){E.isVector4?J.set(E.x,E.y,E.z,E.w):J.set(E,z,W,X),ft.scissor(F.copy(J).multiplyScalar(k).floor())},this.getScissorTest=function(){return et},this.setScissorTest=function(E){ft.setScissorTest(et=E)},this.setOpaqueSort=function(E){q=E},this.setTransparentSort=function(E){j=E},this.getClearColor=function(E){return E.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor.apply(ie,arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha.apply(ie,arguments)},this.clear=function(E=!0,z=!0,W=!0){let X=0;if(E){let H=!1;if(A!==null){let ut=A.texture.format;H=ut===Ih||ut===Lh||ut===Ph}if(H){let ut=A.texture.type,gt=ut===un||ut===cn||ut===mc||ut===Ln||ut===Rh||ut===Ch,St=ie.getClearColor(),Ct=ie.getClearAlpha(),kt=St.r,It=St.g,Dt=St.b;gt?(p[0]=kt,p[1]=It,p[2]=Dt,p[3]=Ct,B.clearBufferuiv(B.COLOR,0,p)):(g[0]=kt,g[1]=It,g[2]=Dt,g[3]=Ct,B.clearBufferiv(B.COLOR,0,g))}else X|=B.COLOR_BUFFER_BIT}z&&(X|=B.DEPTH_BUFFER_BIT),W&&(X|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",I,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),dt.dispose(),Et.dispose(),Pt.dispose(),S.dispose(),V.dispose(),tt.dispose(),Nt.dispose(),ee.dispose(),mt.dispose(),Bt.dispose(),Bt.removeEventListener("sessionstart",qe),Bt.removeEventListener("sessionend",ce),ht&&(ht.dispose(),ht=null),Xe.stop()};function nt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function I(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let E=te.autoReset,z=$.enabled,W=$.autoUpdate,X=$.needsUpdate,H=$.type;be(),te.autoReset=E,$.enabled=z,$.autoUpdate=W,$.needsUpdate=X,$.type=H}function ot(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ct(E){let z=E.target;z.removeEventListener("dispose",ct),At(z)}function At(E){Mt(E),Pt.remove(E)}function Mt(E){let z=Pt.get(E).programs;z!==void 0&&(z.forEach(function(W){mt.releaseProgram(W)}),E.isShaderMaterial&&mt.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,W,X,H,ut){z===null&&(z=bt);let gt=H.isMesh&&H.matrixWorld.determinant()<0,St=Ru(E,z,W,X,H);ft.setMaterial(X,gt);let Ct=W.index,kt=1;if(X.wireframe===!0){if(Ct=Z.getWireframeAttribute(W),Ct===void 0)return;kt=2}let It=W.drawRange,Dt=W.attributes.position,ve=It.start*kt,ni=(It.start+It.count)*kt;ut!==null&&(ve=Math.max(ve,ut.start*kt),ni=Math.min(ni,(ut.start+ut.count)*kt)),Ct!==null?(ve=Math.max(ve,0),ni=Math.min(ni,Ct.count)):Dt!=null&&(ve=Math.max(ve,0),ni=Math.min(ni,Dt.count));let Re=ni-ve;if(Re<0||Re===1/0)return;Nt.setup(H,X,St,W,Ct);let Gi,ge=Lt;if(Ct!==null&&(Gi=Q.get(Ct),ge=yt,ge.setIndex(Gi)),H.isMesh)X.wireframe===!0?(ft.setLineWidth(X.wireframeLinewidth*qt()),ge.setMode(B.LINES)):ge.setMode(B.TRIANGLES);else if(H.isLine){let Gt=X.linewidth;Gt===void 0&&(Gt=1),ft.setLineWidth(Gt*qt()),H.isLineSegments?ge.setMode(B.LINES):H.isLineLoop?ge.setMode(B.LINE_LOOP):ge.setMode(B.LINE_STRIP)}else H.isPoints?ge.setMode(B.POINTS):H.isSprite&&ge.setMode(B.TRIANGLES);if(H.isBatchedMesh)ge.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else if(H.isInstancedMesh)ge.renderInstances(ve,Re,H.count);else if(W.isInstancedBufferGeometry){let Gt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,za=Math.min(W.instanceCount,Gt);ge.renderInstances(ve,Re,za)}else ge.render(ve,Re)};function ae(E,z,W){E.transparent===!0&&E.side===me&&E.forceSinglePass===!1?(E.side=Ge,E.needsUpdate=!0,rr(E,z,W),E.side=Di,E.needsUpdate=!0,rr(E,z,W),E.side=me):rr(E,z,W)}this.compile=function(E,z,W=null){W===null&&(W=E),m=Et.get(W),m.init(),v.push(m),W.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),E!==W&&E.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),m.setupLights(b._useLegacyLights);let X=new Set;return E.traverse(function(H){let ut=H.material;if(ut)if(Array.isArray(ut))for(let gt=0;gt<ut.length;gt++){let St=ut[gt];ae(St,W,H),X.add(St)}else ae(ut,W,H),X.add(ut)}),v.pop(),m=null,X},this.compileAsync=function(E,z,W=null){let X=this.compile(E,z,W);return new Promise(H=>{function ut(){if(X.forEach(function(gt){Pt.get(gt).currentProgram.isReady()&&X.delete(gt)}),X.size===0){H(E);return}setTimeout(ut,10)}_t.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let oe=null;function Ae(E){oe&&oe(E)}function qe(){Xe.stop()}function ce(){Xe.start()}let Xe=new Bh;Xe.setAnimationLoop(Ae),typeof self<"u"&&Xe.setContext(self),this.setAnimationLoop=function(E){oe=E,Bt.setAnimationLoop(E),E===null?Xe.stop():Xe.start()},Bt.addEventListener("sessionstart",qe),Bt.addEventListener("sessionend",ce),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Bt.enabled===!0&&Bt.isPresenting===!0&&(Bt.cameraAutoUpdate===!0&&Bt.updateCamera(z),z=Bt.getCamera()),E.isScene===!0&&E.onBeforeRender(b,E,z,A),m=Et.get(E,v.length),m.init(),v.push(m),lt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),G.setFromProjectionMatrix(lt),it=this.localClippingEnabled,K=Ot.init(this.clippingPlanes,it),x=dt.get(E,d.length),x.init(),d.push(x),Pi(E,z,0,b.sortObjects),x.finish(),b.sortObjects===!0&&x.sort(q,j),this.info.render.frame++,K===!0&&Ot.beginShadows();let W=m.state.shadowsArray;if($.render(W,E,z),K===!0&&Ot.endShadows(),this.info.autoReset===!0&&this.info.reset(),ie.render(x,E),m.setupLights(b._useLegacyLights),z.isArrayCamera){let X=z.cameras;for(let H=0,ut=X.length;H<ut;H++){let gt=X[H];Wc(x,E,gt,gt.viewport)}}else Wc(x,E,z);A!==null&&(R.updateMultisampleRenderTarget(A),R.updateRenderTargetMipmap(A)),E.isScene===!0&&E.onAfterRender(b,E,z),Nt.resetDefaultState(),U=-1,_=null,v.pop(),v.length>0?m=v[v.length-1]:m=null,d.pop(),d.length>0?x=d[d.length-1]:x=null};function Pi(E,z,W,X){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||G.intersectsSprite(E)){X&&Rt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(lt);let gt=tt.update(E),St=E.material;St.visible&&x.push(E,gt,St,W,Rt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||G.intersectsObject(E))){let gt=tt.update(E),St=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Rt.copy(E.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Rt.copy(gt.boundingSphere.center)),Rt.applyMatrix4(E.matrixWorld).applyMatrix4(lt)),Array.isArray(St)){let Ct=gt.groups;for(let kt=0,It=Ct.length;kt<It;kt++){let Dt=Ct[kt],ve=St[Dt.materialIndex];ve&&ve.visible&&x.push(E,gt,ve,W,Rt.z,Dt)}}else St.visible&&x.push(E,gt,St,W,Rt.z,null)}}let ut=E.children;for(let gt=0,St=ut.length;gt<St;gt++)Pi(ut[gt],z,W,X)}function Wc(E,z,W,X){let H=E.opaque,ut=E.transmissive,gt=E.transparent;m.setupLightsView(W),K===!0&&Ot.setGlobalState(b.clippingPlanes,W),ut.length>0&&Au(H,ut,z,W),X&&ft.viewport(T.copy(X)),H.length>0&&sr(H,z,W),ut.length>0&&sr(ut,z,W),gt.length>0&&sr(gt,z,W),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Au(E,z,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;let ut=wt.isWebGL2;ht===null&&(ht=new Ze(1,1,{generateMipmaps:!0,type:_t.has("EXT_color_buffer_half_float")?Nn:un,minFilter:Un,samples:ut?4:0})),b.getDrawingBufferSize(vt),ut?ht.setSize(vt.x,vt.y):ht.setSize(Io(vt.x),Io(vt.y));let gt=b.getRenderTarget();b.setRenderTarget(ht),b.getClearColor(O),C=b.getClearAlpha(),C<1&&b.setClearColor(16777215,.5),b.clear();let St=b.toneMapping;b.toneMapping=Ii,sr(E,W,X),R.updateMultisampleRenderTarget(ht),R.updateRenderTargetMipmap(ht);let Ct=!1;for(let kt=0,It=z.length;kt<It;kt++){let Dt=z[kt],ve=Dt.object,ni=Dt.geometry,Re=Dt.material,Gi=Dt.group;if(Re.side===me&&ve.layers.test(X.layers)){let ge=Re.side;Re.side=Ge,Re.needsUpdate=!0,qc(ve,W,X,ni,Re,Gi),Re.side=ge,Re.needsUpdate=!0,Ct=!0}}Ct===!0&&(R.updateMultisampleRenderTarget(ht),R.updateRenderTargetMipmap(ht)),b.setRenderTarget(gt),b.setClearColor(O,C),b.toneMapping=St}function sr(E,z,W){let X=z.isScene===!0?z.overrideMaterial:null;for(let H=0,ut=E.length;H<ut;H++){let gt=E[H],St=gt.object,Ct=gt.geometry,kt=X===null?gt.material:X,It=gt.group;St.layers.test(W.layers)&&qc(St,z,W,Ct,kt,It)}}function qc(E,z,W,X,H,ut){E.onBeforeRender(b,z,W,X,H,ut),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(b,z,W,X,E,ut),H.transparent===!0&&H.side===me&&H.forceSinglePass===!1?(H.side=Ge,H.needsUpdate=!0,b.renderBufferDirect(W,z,X,H,E,ut),H.side=Di,H.needsUpdate=!0,b.renderBufferDirect(W,z,X,H,E,ut),H.side=me):b.renderBufferDirect(W,z,X,H,E,ut),E.onAfterRender(b,z,W,X,H,ut)}function rr(E,z,W){z.isScene!==!0&&(z=bt);let X=Pt.get(E),H=m.state.lights,ut=m.state.shadowsArray,gt=H.state.version,St=mt.getParameters(E,H.state,ut,z,W),Ct=mt.getProgramCacheKey(St),kt=X.programs;X.environment=E.isMeshStandardMaterial?z.environment:null,X.fog=z.fog,X.envMap=(E.isMeshStandardMaterial?V:S).get(E.envMap||X.environment),kt===void 0&&(E.addEventListener("dispose",ct),kt=new Map,X.programs=kt);let It=kt.get(Ct);if(It!==void 0){if(X.currentProgram===It&&X.lightsStateVersion===gt)return jc(E,St),It}else St.uniforms=mt.getUniforms(E),E.onBuild(W,St,b),E.onBeforeCompile(St,b),It=mt.acquireProgram(St,Ct),kt.set(Ct,It),X.uniforms=St.uniforms;let Dt=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Dt.clippingPlanes=Ot.uniform),jc(E,St),X.needsLights=Pu(E),X.lightsStateVersion=gt,X.needsLights&&(Dt.ambientLightColor.value=H.state.ambient,Dt.lightProbe.value=H.state.probe,Dt.directionalLights.value=H.state.directional,Dt.directionalLightShadows.value=H.state.directionalShadow,Dt.spotLights.value=H.state.spot,Dt.spotLightShadows.value=H.state.spotShadow,Dt.rectAreaLights.value=H.state.rectArea,Dt.ltc_1.value=H.state.rectAreaLTC1,Dt.ltc_2.value=H.state.rectAreaLTC2,Dt.pointLights.value=H.state.point,Dt.pointLightShadows.value=H.state.pointShadow,Dt.hemisphereLights.value=H.state.hemi,Dt.directionalShadowMap.value=H.state.directionalShadowMap,Dt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Dt.spotShadowMap.value=H.state.spotShadowMap,Dt.spotLightMatrix.value=H.state.spotLightMatrix,Dt.spotLightMap.value=H.state.spotLightMap,Dt.pointShadowMap.value=H.state.pointShadowMap,Dt.pointShadowMatrix.value=H.state.pointShadowMatrix),X.currentProgram=It,X.uniformsList=null,It}function Xc(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=ds.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function jc(E,z){let W=Pt.get(E);W.outputColorSpace=z.outputColorSpace,W.batching=z.batching,W.instancing=z.instancing,W.instancingColor=z.instancingColor,W.skinning=z.skinning,W.morphTargets=z.morphTargets,W.morphNormals=z.morphNormals,W.morphColors=z.morphColors,W.morphTargetsCount=z.morphTargetsCount,W.numClippingPlanes=z.numClippingPlanes,W.numIntersection=z.numClipIntersection,W.vertexAlphas=z.vertexAlphas,W.vertexTangents=z.vertexTangents,W.toneMapping=z.toneMapping}function Ru(E,z,W,X,H){z.isScene!==!0&&(z=bt),R.resetTextureUnits();let ut=z.fog,gt=X.isMeshStandardMaterial?z.environment:null,St=A===null?b.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:wi,Ct=(X.isMeshStandardMaterial?V:S).get(X.envMap||gt),kt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,It=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Dt=!!W.morphAttributes.position,ve=!!W.morphAttributes.normal,ni=!!W.morphAttributes.color,Re=Ii;X.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Re=b.toneMapping);let Gi=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ge=Gi!==void 0?Gi.length:0,Gt=Pt.get(X),za=m.state.lights;if(K===!0&&(it===!0||E!==_)){let hi=E===_&&X.id===U;Ot.setState(X,E,hi)}let xe=!1;X.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==za.state.version||Gt.outputColorSpace!==St||H.isBatchedMesh&&Gt.batching===!1||!H.isBatchedMesh&&Gt.batching===!0||H.isInstancedMesh&&Gt.instancing===!1||!H.isInstancedMesh&&Gt.instancing===!0||H.isSkinnedMesh&&Gt.skinning===!1||!H.isSkinnedMesh&&Gt.skinning===!0||H.isInstancedMesh&&Gt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Gt.instancingColor===!1&&H.instanceColor!==null||Gt.envMap!==Ct||X.fog===!0&&Gt.fog!==ut||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==Ot.numPlanes||Gt.numIntersection!==Ot.numIntersection)||Gt.vertexAlphas!==kt||Gt.vertexTangents!==It||Gt.morphTargets!==Dt||Gt.morphNormals!==ve||Gt.morphColors!==ni||Gt.toneMapping!==Re||wt.isWebGL2===!0&&Gt.morphTargetsCount!==ge)&&(xe=!0):(xe=!0,Gt.__version=X.version);let Mn=Gt.currentProgram;xe===!0&&(Mn=rr(X,z,H));let Kc=!1,Cs=!1,Oa=!1,ze=Mn.getUniforms(),wn=Gt.uniforms;if(ft.useProgram(Mn.program)&&(Kc=!0,Cs=!0,Oa=!0),X.id!==U&&(U=X.id,Cs=!0),Kc||_!==E){ze.setValue(B,"projectionMatrix",E.projectionMatrix),ze.setValue(B,"viewMatrix",E.matrixWorldInverse);let hi=ze.map.cameraPosition;hi!==void 0&&hi.setValue(B,Rt.setFromMatrixPosition(E.matrixWorld)),wt.logarithmicDepthBuffer&&ze.setValue(B,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ze.setValue(B,"isOrthographic",E.isOrthographicCamera===!0),_!==E&&(_=E,Cs=!0,Oa=!0)}if(H.isSkinnedMesh){ze.setOptional(B,H,"bindMatrix"),ze.setOptional(B,H,"bindMatrixInverse");let hi=H.skeleton;hi&&(wt.floatVertexTextures?(hi.boneTexture===null&&hi.computeBoneTexture(),ze.setValue(B,"boneTexture",hi.boneTexture,R)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}H.isBatchedMesh&&(ze.setOptional(B,H,"batchingTexture"),ze.setValue(B,"batchingTexture",H._matricesTexture,R));let ka=W.morphAttributes;if((ka.position!==void 0||ka.normal!==void 0||ka.color!==void 0&&wt.isWebGL2===!0)&&Ht.update(H,W,Mn),(Cs||Gt.receiveShadow!==H.receiveShadow)&&(Gt.receiveShadow=H.receiveShadow,ze.setValue(B,"receiveShadow",H.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(wn.envMap.value=Ct,wn.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),Cs&&(ze.setValue(B,"toneMappingExposure",b.toneMappingExposure),Gt.needsLights&&Cu(wn,Oa),ut&&X.fog===!0&&rt.refreshFogUniforms(wn,ut),rt.refreshMaterialUniforms(wn,X,k,L,ht),ds.upload(B,Xc(Gt),wn,R)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ds.upload(B,Xc(Gt),wn,R),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ze.setValue(B,"center",H.center),ze.setValue(B,"modelViewMatrix",H.modelViewMatrix),ze.setValue(B,"normalMatrix",H.normalMatrix),ze.setValue(B,"modelMatrix",H.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let hi=X.uniformsGroups;for(let Ba=0,Lu=hi.length;Ba<Lu;Ba++)if(wt.isWebGL2){let Yc=hi[Ba];ee.update(Yc,Mn),ee.bind(Yc,Mn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Mn}function Cu(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function Pu(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(E,z,W){Pt.get(E.texture).__webglTexture=z,Pt.get(E.depthTexture).__webglTexture=W;let X=Pt.get(E);X.__hasExternalTextures=!0,X.__hasExternalTextures&&(X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||_t.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(E,z){let W=Pt.get(E);W.__webglFramebuffer=z,W.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,W=0){A=E,M=z,w=W;let X=!0,H=null,ut=!1,gt=!1;if(E){let Ct=Pt.get(E);Ct.__useDefaultFramebuffer!==void 0?(ft.bindFramebuffer(B.FRAMEBUFFER,null),X=!1):Ct.__webglFramebuffer===void 0?R.setupRenderTarget(E):Ct.__hasExternalTextures&&R.rebindTextures(E,Pt.get(E.texture).__webglTexture,Pt.get(E.depthTexture).__webglTexture);let kt=E.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(gt=!0);let It=Pt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(It[z])?H=It[z][W]:H=It[z],ut=!0):wt.isWebGL2&&E.samples>0&&R.useMultisampledRTT(E)===!1?H=Pt.get(E).__webglMultisampledFramebuffer:Array.isArray(It)?H=It[W]:H=It,T.copy(E.viewport),F.copy(E.scissor),N=E.scissorTest}else T.copy(Y).multiplyScalar(k).floor(),F.copy(J).multiplyScalar(k).floor(),N=et;if(ft.bindFramebuffer(B.FRAMEBUFFER,H)&&wt.drawBuffers&&X&&ft.drawBuffers(E,H),ft.viewport(T),ft.scissor(F),ft.setScissorTest(N),ut){let Ct=Pt.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ct.__webglTexture,W)}else if(gt){let Ct=Pt.get(E.texture),kt=z||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ct.__webglTexture,W||0,kt)}U=-1},this.readRenderTargetPixels=function(E,z,W,X,H,ut,gt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Pt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&gt!==void 0&&(St=St[gt]),St){ft.bindFramebuffer(B.FRAMEBUFFER,St);try{let Ct=E.texture,kt=Ct.format,It=Ct.type;if(kt!==Mi&&pt.convert(kt)!==B.getParameter(B.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Dt=It===Nn&&(_t.has("EXT_color_buffer_half_float")||wt.isWebGL2&&_t.has("EXT_color_buffer_float"));if(It!==un&&pt.convert(It)!==B.getParameter(B.IMPLEMENTATION_COLOR_READ_TYPE)&&!(It===ln&&(wt.isWebGL2||_t.has("OES_texture_float")||_t.has("WEBGL_color_buffer_float")))&&!Dt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-X&&W>=0&&W<=E.height-H&&B.readPixels(z,W,X,H,pt.convert(kt),pt.convert(It),ut)}finally{let Ct=A!==null?Pt.get(A).__webglFramebuffer:null;ft.bindFramebuffer(B.FRAMEBUFFER,Ct)}}},this.copyFramebufferToTexture=function(E,z,W=0){let X=Math.pow(2,-W),H=Math.floor(z.image.width*X),ut=Math.floor(z.image.height*X);R.setTexture2D(z,0),B.copyTexSubImage2D(B.TEXTURE_2D,W,0,0,E.x,E.y,H,ut),ft.unbindTexture()},this.copyTextureToTexture=function(E,z,W,X=0){let H=z.image.width,ut=z.image.height,gt=pt.convert(W.format),St=pt.convert(W.type);R.setTexture2D(W,0),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,W.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,W.unpackAlignment),z.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,X,E.x,E.y,H,ut,gt,St,z.image.data):z.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,X,E.x,E.y,z.mipmaps[0].width,z.mipmaps[0].height,gt,z.mipmaps[0].data):B.texSubImage2D(B.TEXTURE_2D,X,E.x,E.y,gt,St,z.image),X===0&&W.generateMipmaps&&B.generateMipmap(B.TEXTURE_2D),ft.unbindTexture()},this.copyTextureToTexture3D=function(E,z,W,X,H=0){if(b.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ut=E.max.x-E.min.x+1,gt=E.max.y-E.min.y+1,St=E.max.z-E.min.z+1,Ct=pt.convert(X.format),kt=pt.convert(X.type),It;if(X.isData3DTexture)R.setTexture3D(X,0),It=B.TEXTURE_3D;else if(X.isDataArrayTexture||X.isCompressedArrayTexture)R.setTexture2DArray(X,0),It=B.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,X.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,X.unpackAlignment);let Dt=B.getParameter(B.UNPACK_ROW_LENGTH),ve=B.getParameter(B.UNPACK_IMAGE_HEIGHT),ni=B.getParameter(B.UNPACK_SKIP_PIXELS),Re=B.getParameter(B.UNPACK_SKIP_ROWS),Gi=B.getParameter(B.UNPACK_SKIP_IMAGES),ge=W.isCompressedTexture?W.mipmaps[H]:W.image;B.pixelStorei(B.UNPACK_ROW_LENGTH,ge.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ge.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,E.min.x),B.pixelStorei(B.UNPACK_SKIP_ROWS,E.min.y),B.pixelStorei(B.UNPACK_SKIP_IMAGES,E.min.z),W.isDataTexture||W.isData3DTexture?B.texSubImage3D(It,H,z.x,z.y,z.z,ut,gt,St,Ct,kt,ge.data):W.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),B.compressedTexSubImage3D(It,H,z.x,z.y,z.z,ut,gt,St,Ct,ge.data)):B.texSubImage3D(It,H,z.x,z.y,z.z,ut,gt,St,Ct,kt,ge),B.pixelStorei(B.UNPACK_ROW_LENGTH,Dt),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ve),B.pixelStorei(B.UNPACK_SKIP_PIXELS,ni),B.pixelStorei(B.UNPACK_SKIP_ROWS,Re),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Gi),H===0&&X.generateMipmaps&&B.generateMipmap(It),ft.unbindTexture()},this.initTexture=function(E){E.isCubeTexture?R.setTextureCube(E,0):E.isData3DTexture?R.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?R.setTexture2DArray(E,0):R.setTexture2D(E,0),ft.unbindTexture()},this.resetState=function(){M=0,w=0,A=null,ft.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===gc?"display-p3":"srgb",e.unpackColorSpace=ne.workingColorSpace===fa?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Me?Dn:Uh}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Dn?Me:wi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},jo=class extends Bs{};jo.prototype.isWebGL1Renderer=!0;$r=class s{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ut(t),this.near=e,this.far=i}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ni=class extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},Qr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Co,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=dn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=dn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=dn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},je=new P,Gs=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}setX(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Yi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Yi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Yi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Yi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),i=se(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),i=se(i,this.array),n=se(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),i=se(i,this.array),n=se(n,this.array),r=se(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new Tt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Vs=class extends Tt{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Hs=class extends $i{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},mh=new P,gh=new P,bh=new Kt,vo=new Os,Cr=new ai,ta=class extends De{constructor(t=new Jt,e=new Hs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)mh.fromBufferAttribute(e,n-1),gh.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=mh.distanceTo(gh);t.setAttribute("lineDistance",new Zt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Cr.copy(i.boundingSphere),Cr.applyMatrix4(n),Cr.radius+=r,t.ray.intersectsSphere(Cr)===!1)return;bh.copy(n).invert(),vo.copy(t.ray).applyMatrix4(bh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new P,h=new P,u=new P,f=new P,p=this.isLineSegments?2:1,g=i.index,m=i.attributes.position;if(g!==null){let d=Math.max(0,o.start),v=Math.min(g.count,o.start+o.count);for(let b=d,y=v-1;b<y;b+=p){let M=g.getX(b),w=g.getX(b+1);if(l.fromBufferAttribute(m,M),h.fromBufferAttribute(m,w),vo.distanceSqToSegment(l,h,f,u)>c)continue;f.applyMatrix4(this.matrixWorld);let U=t.ray.origin.distanceTo(f);U<t.near||U>t.far||e.push({distance:U,point:u.clone().applyMatrix4(this.matrixWorld),index:b,face:null,faceIndex:null,object:this})}}else{let d=Math.max(0,o.start),v=Math.min(m.count,o.start+o.count);for(let b=d,y=v-1;b<y;b+=p){if(l.fromBufferAttribute(m,b),h.fromBufferAttribute(m,b+1),vo.distanceSqToSegment(l,h,f,u)>c)continue;f.applyMatrix4(this.matrixWorld);let w=t.ray.origin.distanceTo(f);w<t.near||w>t.far||e.push({distance:w,point:u.clone().applyMatrix4(this.matrixWorld),index:b,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},Ko=class extends $i{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},xh=new Kt,Yo=new Os,Pr=new ai,Lr=new P,Ws=class extends De{constructor(t=new Jt,e=new Ko){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pr.copy(i.boundingSphere),Pr.applyMatrix4(n),Pr.radius+=r,t.ray.intersectsSphere(Pr)===!1)return;xh.copy(n).invert(),Yo.copy(t.ray).applyMatrix4(xh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=f,x=p;g<x;g++){let m=l.getX(g);Lr.fromBufferAttribute(u,m),vh(Lr,m,c,n,t,e,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=f,x=p;g<x;g++)Lr.fromBufferAttribute(u,g),vh(Lr,g,c,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};ys=class extends di{constructor(t,e,i,n,r,o,a,c,l){super(t,e,i,n,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),n=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(n=Math.floor(a+(c-a)/2),l=i[n]-o,l<0)a=n+1;else if(l>0)c=n-1;else{c=n;break}if(n=c,i[n]===o)return n/(r-1);let h=i[n],f=i[n+1]-h,p=(o-h)/f;return(n+p)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let o=this.getPoint(n),a=this.getPoint(r),c=e||(o.isVector2?new at:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new P,n=[],r=[],o=[],a=new P,c=new Kt;for(let p=0;p<=t;p++){let g=p/t;n[p]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),f=Math.abs(n[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],a),o[0].crossVectors(n[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(n[p-1],n[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ie(n[p-1].dot(n[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(n[p],r[p])}if(e===!0){let p=Math.acos(Ie(r[0].dot(r[t]),-1,1));p/=t,n[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(n[g],p*g)),o[g].crossVectors(n[g],r[g])}return{tangents:n,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},qs=class extends pi{constructor(t=0,e=0,i=1,n=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e){let i=e||new at,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(o?r=0:r=n),this.aClockwise===!0&&!o&&(r===n?r=-n:r=r-n);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*h-p*u+this.aX,l=f*u+p*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Jo=class extends qs{constructor(t,e,i,n,r,o){super(t,e,i,i,n,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};Ir=new P,_o=new xc,yo=new xc,Mo=new xc,Zo=class extends pi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new P){let i=e,n=this.points,r=n.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=n[(a-1)%r]:(Ir.subVectors(n[0],n[1]).add(n[0]),l=Ir);let u=n[a%r],f=n[(a+1)%r];if(this.closed||a+2<r?h=n[(a+2)%r]:(Ir.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=Ir),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),_o.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),yo.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),Mo.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(_o.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),yo.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Mo.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(_o.calc(c),yo.calc(c),Mo.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new P().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};ea=class extends pi{constructor(t=new at,e=new at,i=new at,n=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new at){let i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(zs(t,n.x,r.x,o.x,a.x),zs(t,n.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$o=class extends pi{constructor(t=new P,e=new P,i=new P,n=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new P){let i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(zs(t,n.x,r.x,o.x,a.x),zs(t,n.y,r.y,o.y,a.y),zs(t,n.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ia=class extends pi{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qo=class extends pi{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},na=class extends pi{constructor(t=new at,e=new at,i=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new at){let i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(Fs(t,n.x,r.x,o.x),Fs(t,n.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},tc=class extends pi{constructor(t=new P,e=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new P){let i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(Fs(t,n.x,r.x,o.x),Fs(t,n.y,r.y,o.y),Fs(t,n.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sa=class extends pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){let i=e,n=this.points,r=(n.length-1)*t,o=Math.floor(r),a=r-o,c=n[o===0?o:o-1],l=n[o],h=n[o>n.length-2?n.length-1:o+1],u=n[o>n.length-3?n.length-1:o+2];return i.set(_h(a,c.x,l.x,h.x,u.x),_h(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new at().fromArray(n))}return this}},yh=Object.freeze({__proto__:null,ArcCurve:Jo,CatmullRomCurve3:Zo,CubicBezierCurve:ea,CubicBezierCurve3:$o,EllipseCurve:qs,LineCurve:ia,LineCurve3:Qo,QuadraticBezierCurve:na,QuadraticBezierCurve3:tc,SplineCurve:sa}),ec=class extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yh[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let o=n[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let o=r[n],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new yh[n.type]().fromJSON(n))}return this}},ic=class extends ec{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ia(this.currentPoint.clone(),new at(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new na(this.currentPoint.clone(),new at(t,e),new at(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,o){let a=new ea(this.currentPoint.clone(),new at(t,e),new at(i,n),new at(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new sa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,n,r,o),this}absarc(t,e,i,n,r,o){return this.absellipse(t,e,i,i,n,r,o),this}ellipse(t,e,i,n,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,n,r,o,a,c),this}absellipse(t,e,i,n,r,o,a,c){let l=new qs(t,e,i,n,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Xs=class s extends Jt{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=Ie(n,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new P,f=new at,p=new P,g=new P,x=new P,m=0,d=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,d=t[v+1].y-t[v].y,p.x=d*1,p.y=-m,p.z=d*0,x.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,d=t[v+1].y-t[v].y,p.x=d*1,p.y=-m,p.z=d*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),c.push(p.x,p.y,p.z),x.copy(g)}for(let v=0;v<=e;v++){let b=i+v*h*n,y=Math.sin(b),M=Math.cos(b);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*y,u.y=t[w].y,u.z=t[w].x*M,o.push(u.x,u.y,u.z),f.x=v/e,f.y=w/(t.length-1),a.push(f.x,f.y);let A=c[3*w+0]*y,U=c[3*w+1],_=c[3*w+0]*M;l.push(A,U,_)}}for(let v=0;v<e;v++)for(let b=0;b<t.length-1;b++){let y=b+v*t.length,M=y,w=y+t.length,A=y+t.length+1,U=y+1;r.push(M,w,U),r.push(A,U,w)}this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("uv",new Zt(a,2)),this.setAttribute("normal",new Zt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},ra=class s extends Xs{constructor(t=1,e=1,i=4,n=8){let r=new ic;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:n}}static fromJSON(t){return new s(t.radius,t.length,t.capSegments,t.radialSegments)}},pn=class s extends Jt{constructor(t=1,e=1,i=1,n=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],f=[],p=[],g=0,x=[],m=i/2,d=0;v(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(p,2));function v(){let y=new P,M=new P,w=0,A=(e-t)/i;for(let U=0;U<=r;U++){let _=[],T=U/r,F=T*(e-t)+t;for(let N=0;N<=n;N++){let O=N/n,C=O*c+a,D=Math.sin(C),L=Math.cos(C);M.x=F*D,M.y=-T*i+m,M.z=F*L,u.push(M.x,M.y,M.z),y.set(D,A,L).normalize(),f.push(y.x,y.y,y.z),p.push(O,1-T),_.push(g++)}x.push(_)}for(let U=0;U<n;U++)for(let _=0;_<r;_++){let T=x[_][U],F=x[_+1][U],N=x[_+1][U+1],O=x[_][U+1];h.push(T,F,O),h.push(F,N,O),w+=6}l.addGroup(d,w,0),d+=w}function b(y){let M=g,w=new at,A=new P,U=0,_=y===!0?t:e,T=y===!0?1:-1;for(let N=1;N<=n;N++)u.push(0,m*T,0),f.push(0,T,0),p.push(.5,.5),g++;let F=g;for(let N=0;N<=n;N++){let C=N/n*c+a,D=Math.cos(C),L=Math.sin(C);A.x=_*L,A.y=m*T,A.z=_*D,u.push(A.x,A.y,A.z),f.push(0,T,0),w.x=D*.5+.5,w.y=L*.5*T+.5,p.push(w.x,w.y),g++}for(let N=0;N<n;N++){let O=M+N,C=F+N;y===!0?h.push(C,C+1,O):h.push(C+1,C,O),U+=3}l.addGroup(d,U,y===!0?1:2),d+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},mn=class s extends Jt{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new P,f=new P,p=[],g=[],x=[],m=[];for(let d=0;d<=i;d++){let v=[],b=d/i,y=0;d===0&&o===0?y=.5/e:d===i&&c===Math.PI&&(y=-.5/e);for(let M=0;M<=e;M++){let w=M/e;u.x=-t*Math.cos(n+w*r)*Math.sin(o+b*a),u.y=t*Math.cos(o+b*a),u.z=t*Math.sin(n+w*r)*Math.sin(o+b*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(w+y,1-b),v.push(l++)}h.push(v)}for(let d=0;d<i;d++)for(let v=0;v<e;v++){let b=h[d][v+1],y=h[d][v],M=h[d+1][v],w=h[d+1][v+1];(d!==0||o>0)&&p.push(b,y,w),(d!==i-1||c<Math.PI)&&p.push(y,M,w)}this.setIndex(p),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(x,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},aa=class s extends Jt{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r},i=Math.floor(i),n=Math.floor(n);let o=[],a=[],c=[],l=[],h=new P,u=new P,f=new P;for(let p=0;p<=i;p++)for(let g=0;g<=n;g++){let x=g/n*r,m=p/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/n),l.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=n;g++){let x=(n+1)*p+g-1,m=(n+1)*(p-1)+g-1,d=(n+1)*(p-1)+g,v=(n+1)*p+g;o.push(x,m,v),o.push(m,d,v)}this.setIndex(o),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Ti=class extends ye{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},oa=class extends $i{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nh,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};Ms=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let o=0;o!==n;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},nc=class extends Ms{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Al,endingEnd:Al}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,o=t+1,a=n[r],c=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rl:r=t,a=2*e-i;break;case Cl:r=n.length-2,a=e+n[r]-n[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Rl:o=t,c=2*i-e;break;case Cl:o=1,c=i+n[1]-n[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(i-e)/(n-e),x=g*g,m=x*g,d=-f*m+2*f*x-f*g,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,b=(-1-p)*m+(1.5+p)*x+.5*g,y=p*m-p*x;for(let M=0;M!==a;++M)r[M]=d*o[h+M]+v*o[l+M]+b*o[c+M]+y*o[u+M];return r}},sc=class extends Ms{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(n-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},rc=class extends Ms{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Ei=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Dr(e,this.TimeBufferType),this.values=Dr(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Dr(t.times,Array),values:Dr(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new rc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new sc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new nc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Fr:e=this.InterpolantFactoryMethodDiscrete;break;case zr:e=this.InterpolantFactoryMethodLinear;break;case ja:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fr;case this.InterpolantFactoryMethodLinear:return zr;case this.InterpolantFactoryMethodSmooth:return ja}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(n!==void 0&&D0(n))for(let a=0,c=n.length;a!==c;++a){let l=n[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===ja,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(n)c=!0;else{let u=a*i,f=u-i,p=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[p+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let p=0;p!==i;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};Ei.prototype.TimeBufferType=Float32Array;Ei.prototype.ValueBufferType=Float32Array;Ei.prototype.DefaultInterpolation=zr;zn=class extends Ei{};zn.prototype.ValueTypeName="bool";zn.prototype.ValueBufferType=Array;zn.prototype.DefaultInterpolation=Fr;zn.prototype.InterpolantFactoryMethodLinear=void 0;zn.prototype.InterpolantFactoryMethodSmooth=void 0;ac=class extends Ei{};ac.prototype.ValueTypeName="color";oc=class extends Ei{};oc.prototype.ValueTypeName="number";cc=class extends Ms{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(n-e),l=t*a;for(let h=l+a;l!==h;l+=4)fi.slerpFlat(r,0,o,l-a,o,l,c);return r}},js=class extends Ei{InterpolantFactoryMethodLinear(t){return new cc(this.times,this.values,this.getValueSize(),t)}};js.prototype.ValueTypeName="quaternion";js.prototype.DefaultInterpolation=zr;js.prototype.InterpolantFactoryMethodSmooth=void 0;On=class extends Ei{};On.prototype.ValueTypeName="string";On.prototype.ValueBufferType=Array;On.prototype.DefaultInterpolation=Fr;On.prototype.InterpolantFactoryMethodLinear=void 0;On.prototype.InterpolantFactoryMethodSmooth=void 0;lc=class extends Ei{};lc.prototype.ValueTypeName="vector";hc=class{constructor(t,e,i){let n=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&n.onStart!==void 0&&n.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},U0=new hc,uc=class{constructor(t){this.manager=t!==void 0?t:U0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};uc.DEFAULT_MATERIAL_NAME="__DEFAULT";ca=class extends De{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},la=class extends ca{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},wo=new Kt,Mh=new P,wh=new P,dc=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ks,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Mh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mh),wh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wh),e.updateMatrixWorld(),wo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wo),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(wo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},fc=class extends dc{constructor(){super(new _s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ha=class extends ca{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new fc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},ua=class extends Jt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},vc="\\[\\]\\.:\\/",N0=new RegExp("["+vc+"]","g"),_c="[^"+vc+"]",F0="[^"+vc.replace("\\.","")+"]",z0=/((?:WC+[\/:])*)/.source.replace("WC",_c),O0=/(WCOD+)?/.source.replace("WCOD",F0),k0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_c),B0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_c),G0=new RegExp("^"+z0+O0+k0+B0+"$"),V0=["material","materials","bones","map"],pc=class{constructor(t,e,i){let n=i||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},pe=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(N0,"")}static parseTrackName(t){let e=G0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);V0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[n];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=pc;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];yb=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160")});function Fi(s,t=0,e={}){if(s<=0)return e.x=Qi+t,e.y=.55,e.z=xt.z-s,e.yaw=0,e;if(s>=Ve)return e.x=Qi+t,e.y=xt.depth,e.z=xt.z-(s-Ve),e.yaw=0,e;let i=s/xt.r,n=xt.r+t;return e.x=xt.x+n*Math.cos(i),e.y=Ss(s),e.z=xt.z-n*Math.sin(i),e.yaw=-i,e}var Ys,He,Wt,oi,Te,Ue,ma,xt,Ve,Qi,jt,Ne,ci,de,Ss,ei=$e(()=>{Ys=.008333333333333333,He={radius:.16,height:1.18,reach:1.25,run:4.5,jump:4.95,glide:2.1,coyote:.13,buffer:.14},Wt={x0:-3,x1:4.6,z0:-9.2,z1:3.2,h:4.7},oi={x0:-.72,x1:1.32,top:3.29},Te={x:-.75,y:4.25,z:-6.95,len:1.86},Ue={x:2.35,z:-8.75,h:2.18},ma={x:.42,y:.86,z:-10.93},xt={x:-3.3,z:-12.6,r:3,depth:-11,turns:2},Ve=Math.PI*2*xt.turns*xt.r,Qi=xt.x+xt.r,jt=(s,t,e)=>Math.min(Math.max(s,t),e),Ne=(s,t,e)=>(e=jt((e-s)/(t-s),0,1),e*e*(3-2*e)),ci=s=>(s=(s+Math.PI)%(Math.PI*2),(s<0?s+Math.PI*2:s)-Math.PI),de=(s,t,e,i)=>s+(t-s)*(1-Math.exp(-e*i)),Ss=s=>xt.depth*jt(s/Ve,0,1)+.55*(1-Ne(0,3,s))});var H0,W0,ba,gn,Ts,yc,va,Es,xa,kn=$e(()=>{ei();H0=()=>({sofa:{x:-.35,z:.62,yaw:-.22,hold:6,sink:9,boxes:[{lx:0,lz:.28,hx:1.13,hz:.44,top:.585},{lx:0,lz:-.33,hx:1.36,hz:.17,top:1.08},{lx:-1.25,lz:.2,hx:.14,hz:.5,top:1.03},{lx:1.25,lz:.2,hx:.14,hz:.5,top:1.03}]},rug:{x:-.05,z:-2.73,yaw:-.34,hold:3.2,sink:4.5,soft:!0,boxes:[{lx:0,lz:0,hx:1.05,hz:1.42,top:.12}]},table:{x:1.05,z:-4.25,yaw:.12,hold:2.6,sink:5,boxes:[{lx:0,lz:0,hx:.66,hz:.39,top:.523}]},chair:{x:-.75,z:-5.75,yaw:.25,hold:3.4,sink:5.5,boxes:[{lx:0,lz:.06,hx:.33,hz:.32,top:.46},{lx:0,lz:-.31,hx:.38,hz:.1,top:1.04}]},pot:{x:-2.05,z:-8.05,yaw:0,hold:1e9,sink:4,boxes:[{lx:0,lz:0,hx:.29,hz:.29,top:.75}]},clock:{x:Ue.x,z:Ue.z-.13,yaw:0,hold:.55,sink:1e9,boxes:[{lx:0,lz:0,hx:.29,hz:.22,top:Ue.h}]},bridge:{x:1.02,z:Ue.z-.13,yaw:0,hold:3.6,sink:5,off:!0,boxes:[{lx:0,lz:0,hx:1.08,hz:.29,top:.41}]},console:{x:ma.x,z:ma.z,yaw:0,hold:1e9,sink:6,boxes:[{lx:0,lz:0,hx:.42,hz:.25,top:ma.y}]}}),W0=[{x:-2.62,z:-.95,hx:.32,hz:1.52,top:4},{x:4.36,z:-5.6,hx:.28,hz:.57,top:2.12},{x:3.15,z:-8.86,hx:.3,hz:.21,top:1.24},{x:-2.05,z:.3,hx:.09,hz:.09,top:1.6},{x:2.35,z:-10.6,hx:.18,hz:.18,top:1.35},{x:2.85,z:-12.99,hx:1.85,hz:.62,top:4},{x:xt.x,z:-10.72,hx:.1,hz:.1,top:1.3}],ba=(s,t,e)=>s>Wt.x0+.32&&s<Wt.x1-.24&&t>Wt.z0+.24&&t<Wt.z1-.24||s>oi.x0+.16&&s<oi.x1-.16&&t>-10&&t<-8.8&&e<oi.top-1.25||s>-3.1&&s<4.4&&t>-12.45&&t<-9.86||s>-1.2&&s<.9&&t>-14.4&&t<=-12.3,gn=[{s:7.2,lat:.42,w:.3,h:.3,kind:"frame"},{s:10.6,lat:-.42,w:.3,h:.3,kind:"vase"},{s:14.9,lat:0,w:1.1,h:.26,kind:"log"},{s:20.4,lat:.4,w:.32,h:.3,kind:"frame"},{s:23.2,lat:-.4,w:.32,h:.3,kind:"vase"},{s:28.4,lat:0,w:1.1,h:.26,kind:"log"},{s:31.2,lat:-.34,w:.36,h:.3,kind:"frame"},{s:35.2,lat:.36,w:.34,h:.3,kind:"vase"}],Ts=[-.68,.6],yc=(()=>{let s=.004166666666666667,t=[0],e=.25,i=0;for(;i<1.49;)e+=6.2*Math.sin(Math.max(i,.06))*s*1.15,i+=e*s,t.push(Math.min(i,1.49));return t})(),va=yc.length/240,Es=s=>yc[jt(Math.floor(s*240),0,yc.length-1)],xa=class{constructor(){this.reset()}reset(){this.things=H0();for(let[t,e]of Object.entries(this.things))e.id=t,e.age=-1,e.dy=0,e.weight=0,e.press=0;this.fall=-1,this.tray=!0,this.ring={x:0,z:0,vx:.5,vz:.3},this.time=0,this.live=!1}update(t,e){if(!this.live)return;this.time+=t;for(let r of Object.values(this.things)){if(r.off)continue;r.age>=0&&(r.age+=t);let o=Math.max(0,r.age),a=Math.max(...r.boxes.map(c=>c.top));r.press+=((r.weight?1:0)-r.press)*(1-Math.exp(-9*t)),r.weight=0,r.dy=-(r.soft?.018:.045)*r.press-.05*Ne(0,r.hold,o)-(a+.08)*Ne(r.hold,r.hold+r.sink,o)**1.2,r.age>=0&&!r.warned&&r.age>r.hold*.8&&r.hold>1&&(r.warned=!0,e.push(["warn",r.id]))}this.fall>=0&&this.fall<90&&(this.fall+=t,this.fall>=va&&this.things.bridge.off&&(this.things.clock.off=!0,this.things.bridge.off=!1,this.things.bridge.age=0,e.push(["crash"])));let i=this.ring,n=9.8/2.35;i.vx+=(-n*i.x-.25*i.vx)*t,i.vz+=(-n*i.z-.25*i.vz)*t,i.x+=i.vx*t,i.z+=i.vz*t}ringPos(t={}){let e=Te.len,i=Math.min(Math.hypot(this.ring.x,this.ring.z),e*.92),n=i>1e-6?i/Math.hypot(this.ring.x,this.ring.z):1;return t.x=Te.x+this.ring.x*n,t.z=Te.z+this.ring.z*n,t.y=Te.y-Math.sqrt(e*e-i*i),t}touch(t){t.age<0&&this.live&&(t.age=0),t.weight=1}*boxes(){for(let t of Object.values(this.things))if(!t.off){let e=Math.cos(t.yaw),i=Math.sin(t.yaw);for(let n of t.boxes)yield{t,b:n,c:e,s:i,x:t.x+e*n.lx+i*n.lz,z:t.z-i*n.lx+e*n.lz,hx:n.hx,hz:n.hz,top:n.top+t.dy}}for(let t of W0)yield{t:null,b:t,c:1,s:0,x:t.x,z:t.z,hx:t.hx,hz:t.hz,top:t.top}}support(t,e,i,n,r){let o=null;for(let a of this.boxes()){if(!a.t||a.top>n+.02||a.top<r-.02)continue;let c=t-a.x,l=e-a.z,h=Math.abs(a.c*c-a.s*l),u=Math.abs(a.s*c+a.c*l);h<a.hx+i&&u<a.hz+i&&(!o||a.top>o.top)&&(o=a)}return o}slide(t,e,i,n,r){ba(t.x+e,t.z+i,t.y)?(t.x+=e,t.z+=i):ba(t.x+e,t.z,t.y)?(t.x+=e,i=0):ba(t.x,t.z+i,t.y)?(t.z+=i,e=0):e=i=0;let o=null;for(let a of this.boxes()){if(t.y>=a.top-r)continue;let c=t.x-a.x,l=t.z-a.z,h=a.c*c-a.s*l,u=a.s*c+a.c*l,f=jt(h,-a.hx,a.hx),p=jt(u,-a.hz,a.hz),g=h-f,x=u-p,m=Math.hypot(g,x);if(m>=n)continue;if(m>1e-6)g*=(n-m)/m,x*=(n-m)/m;else{let y=a.hx-Math.abs(h),M=a.hz-Math.abs(u);y<M?(g=Math.sign(h||1)*(y+n),x=0):(x=Math.sign(u||1)*(M+n),g=0)}let d=a.c*g+a.s*x,v=-a.s*g+a.c*x;ba(t.x+d,t.z+v,t.y)&&(t.x+=d,t.z+=v);let b=Math.hypot(d,v)||1;o={q:a,nx:d/b,nz:v/b}}return o}lavaY(t,e){if(e>-12.27)return .03;if(e>-12.6)return .5;let i=Math.atan2(-(e-xt.z),t-xt.x);return i>=0?Ss(i*xt.r):.5}}});var Xh={};ar(Xh,{GreyBox:()=>Sc});var gi,Sc,jh=$e(()=>{mi();ei();kn();gi=(s,t={})=>new oa({color:s,roughness:.85,...t}),Sc=class{constructor(){let t=this.scene=new Ni;t.background=new Ut(1316380),t.fog=new $r(1316380,12,30),t.add(new la(12374271,16740400,2.2));let e=new ha(16777215,1.6);e.position.set(-3,8,5),t.add(e);let i=(b,y,M,w,A,U,_)=>{let T=new zt(new Ui(b,y,M),_);return T.position.set(w,A,U),t.add(T),T},n=gi(4938326,{side:me}),r=gi(5719379,{side:me}),o=gi(16730634,{emissive:13643776,emissiveIntensity:.8}),a=Wt.x1-Wt.x0,c=Wt.z1-Wt.z0;i(a,.02,c,.8,0,-3,o),i(8,.02,2.8,.6,0,-10.9,o),i(2.2,.02,.6,-.2,.45,-12.5,o),i(.1,Wt.h,c,Wt.x0,Wt.h/2,-3,n),i(.1,Wt.h,c,Wt.x1,Wt.h/2,-3,n),i(a,Wt.h,.1,.8,Wt.h/2,Wt.z1,n),i(oi.x0-Wt.x0,Wt.h,.3,(oi.x0+Wt.x0)/2,Wt.h/2,Wt.z0,n),i(Wt.x1-oi.x1,Wt.h,.3,(oi.x1+Wt.x1)/2,Wt.h/2,Wt.z0,n),i(oi.x1-oi.x0,Wt.h-oi.top,.3,.3,(Wt.h+oi.top)/2,Wt.z0,n);let l=new pn(4.15,4.15,16.5,40,1,!0,-Math.PI/2,Math.PI*1.75);l.translate(xt.x,-3.2,xt.z),t.add(new zt(l,r));let h=[],u=[],f=220;for(let b=0;b<=f;b++)for(let y of[-1.1,1]){let M=Fi(Ve*b/f,y);h.push(M.x,M.y,M.z)}for(let b=0;b<f;b++)u.push(b*2,b*2+1,b*2+2,b*2+1,b*2+3,b*2+2);let p=new Jt;p.setAttribute("position",new Zt(h,3)),p.setIndex(u),p.computeVertexNormals(),t.add(new zt(p,gi(16734740,{emissive:11545088,emissiveIntensity:.7,side:me}))),i(1.7,.02,4,Qi,xt.depth,-14.4,o);for(let b of gn){let y=Fi(b.s,b.lat),M=i(b.w*2,b.h,.24,y.x,y.y+b.h/2,y.z,gi(14209728));M.rotation.y=-y.yaw}this.things={},this.S=t,this.ring=new zt(new aa(.1,.02,8,24).rotateX(Math.PI/2),gi(16765040)),t.add(this.ring),this.rope=new ta(new Jt().setFromPoints([new P,new P]),new Hs({color:16765040})),t.add(this.rope),this.clock=new Be,this.clock.position.set(Ue.x-.24,0,Ue.z-.13);let g=new zt(new Ui(.58,Ue.h,.44),gi(11831893));g.position.set(.24,Ue.h/2,0),this.clock.add(g),t.add(this.clock);let x=this.hero=new Be;t.add(x);let m=new zt(new ra(.15,.5,6,14),gi(3824288));m.position.y=.42,x.add(m);let d=new zt(new mn(.15,20,14),gi(14725264));d.position.y=1,x.add(d);let v=new zt(new Ui(.42,.6,.03),gi(13639712));v.position.set(0,.62,.19),v.rotation.x=-.16,x.add(v),this.tray=new zt(new pn(.42,.4,.05,32),gi(16765040)),t.add(this.tray)}update(t,e,i){for(let o of Object.values(i.things)){if(o.id==="clock"||o.id==="bridge")continue;let a=this.things[o.id];if(!a){a=this.things[o.id]=new Be;for(let c of o.boxes){let l=new zt(new Ui(c.hx*2,c.top,c.hz*2),gi(o.id==="rug"?10498112:10134701));l.position.set(c.lx,c.top/2,c.lz),a.add(l)}this.S.add(a)}a.position.set(o.x,o.dy,o.z),a.rotation.y=o.yaw,a.visible=!o.off}this.clock.rotation.z=i.fall<0?0:Es(Math.min(i.fall,9)),this.clock.position.y=i.things.bridge.off?0:i.things.bridge.dy;let n=i.ringPos();this.ring.position.set(n.x,n.y,n.z);let r=this.rope.geometry.attributes.position;r.setXYZ(0,Te.x,Te.y,Te.z),r.setXYZ(1,n.x,n.y,n.z),r.needsUpdate=!0,this.hero.position.set(e.x,e.y,e.z),this.hero.rotation.set(0,-e.yaw,e.state==="ride"?e.lean:0,"YXZ"),e.hasTray&&(e.state==="ride"||e.state==="win")?(this.tray.position.set(e.x,e.y,e.z),this.tray.rotation.set(0,0,0)):e.hasTray?(this.tray.position.set(e.x-Math.sin(e.yaw)*.25,e.y+.6,e.z+Math.cos(e.yaw)*.25),this.tray.rotation.set(Math.PI/2,0,e.yaw,"YXZ")):(this.tray.position.set(.42,1.28,-11.13),this.tray.rotation.set(Math.PI/2,0,0))}}});var bn,Tc=$e(()=>{bn=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var n=WebAssembly.validate(e)?a(t):a(s),r,o=WebAssembly.instantiate(n,{}).then(function(d){r=d.instance,r.exports.__wasm_call_ctors()});function a(d){for(var v=new Uint8Array(d.length),b=0;b<d.length;++b){var y=d.charCodeAt(b);v[b]=y>96?y-97:y>64?y-39:y+4}for(var M=0,b=0;b<d.length;++b)v[M++]=v[b]<60?i[v[b]]:(v[b]-60)*64+v[++b];return v.buffer.slice(0,M)}function c(d,v,b,y,M,w,A){var U=d.exports.sbrk,_=y+3&-4,T=U(_*M),F=U(w.length),N=new Uint8Array(d.exports.memory.buffer);N.set(w,F);var O=v(T,y,M,F,w.length);if(O==0&&A&&A(T,_,M),b.set(N.subarray(T,T+y*M)),U(T-U(0)),O!=0)throw new Error("Malformed buffer data: "+O)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function p(d){var v={object:new Worker(d),pending:0,requests:{}};return v.object.onmessage=function(b){var y=b.data;v.pending-=y.count,v.requests[y.id][y.action](y.value),delete v.requests[y.id]},v}function g(d){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(n)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),b=new Blob([v],{type:"text/javascript"}),y=URL.createObjectURL(b),M=u.length;M<d;++M)u[M]=p(y);for(var M=d;M<u.length;++M)u[M].object.postMessage({});u.length=d,URL.revokeObjectURL(y)}function x(d,v,b,y,M){for(var w=u[0],A=1;A<u.length;++A)u[A].pending<w.pending&&(w=u[A]);return new Promise(function(U,_){var T=new Uint8Array(b),F=++f;w.pending+=d,w.requests[F]={resolve:U,reject:_},w.object.postMessage({id:F,count:d,size:v,source:T,mode:y,filter:M},[T.buffer])})}function m(d){var v=d.data;self.ready.then(function(b){if(!v.id)return self.close();try{var y=new Uint8Array(v.count*v.size);c(b,b.exports[v.mode],y,v.count,v.size,v.source,b.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:y},[y.buffer])}catch(M){self.postMessage({id:v.id,count:v.count,action:"reject",value:M})}})}return{ready:o,supported:!0,useWorkers:function(d){g(d)},decodeVertexBuffer:function(d,v,b,y,M){c(r,r.exports.meshopt_decodeVertexBuffer,d,v,b,y,r.exports[l[M]])},decodeIndexBuffer:function(d,v,b,y){c(r,r.exports.meshopt_decodeIndexBuffer,d,v,b,y)},decodeIndexSequence:function(d,v,b,y){c(r,r.exports.meshopt_decodeIndexSequence,d,v,b,y)},decodeGltfBuffer:function(d,v,b,y,M,w){c(r,r.exports[h[M]],d,v,b,y,r.exports[l[w]])},decodeGltfBufferAsync:function(d,v,b,y,M){return u.length>0?x(d,v,b,h[y],l[M]):o.then(function(){var w=new Uint8Array(d*v);return c(r,r.exports[h[y]],w,d,v,b,r.exports[l[M]]),w})}}})()});async function Ac(s,t){let[{head:e,data:i}]=await Promise.all([Q0(s,t),bn.ready]),n={};for(let r of e.groups){let o=(M,w,A,U)=>{let _=new Uint8Array(w*A);return U(_,w,A,i.subarray(r.at[M*2],r.at[M*2]+r.at[M*2+1])),_},a=(M,w)=>o(M,r.n,w,bn.decodeVertexBuffer),c=new Jt,l=a(0,8),h=a(1,4),u=new Int8Array(r.n*4);u.set(new Int8Array(h.buffer));let f=a(2,4),p=a(3,4),g=a(4,4),x=o(5,r.t*3,4,bn.decodeIndexBuffer);c.setAttribute("position",new Tt(new Uint16Array(l.buffer),4));let m=new Int8Array(r.n*4),d=new Uint8Array(h.buffer);for(let M=0;M<r.n*4;M+=4)m[M]=u[M],m[M+1]=u[M+1],m[M+2]=u[M+2],m[M+3]=d[M+3]>>1;c.setAttribute("nr",new Tt(m,4,!0)),c.setAttribute("tint",new Tt(f,4,!0)),c.setAttribute("tc",new Tt(new Int16Array(p.buffer),2)),c.setAttribute("irr",new Tt(g,4,!0)),c.setIndex(new Tt(r.n<65536?Uint16Array.from(new Uint32Array(x.buffer)):new Uint32Array(x.buffer),1));let v=new P(...r.lo),b=new P(...r.hi);c.boundingBox=new Zi(v,b),c.boundingSphere=c.boundingBox.getBoundingSphere(new ai);let y=new zt(c);y.name=r.name,y.userData=r,n[r.name]=y,y.dress=M=>(y.material=Ec(M),y.material.uniforms.lo.value.copy(v),y.material.uniforms.sc.value=r.sc,r.p&&(y.position.set(...r.p),y.rotation.y=r.ry),y)}return{head:e,sets:n}}async function Yh(s,t,e,i){let n=s.getContext(),r=new bs(null,e,e,t),o=n.createTexture(),a=Math.log2(e)+1,c=await Promise.all(Array.from({length:t},async(u,f)=>{let p=await fetch(`./assets/pic/l${String(f).padStart(2,"0")}.webp`),g=await p.blob();return i?.(g.size),createImageBitmap(g,{colorSpaceConversion:"none",premultiplyAlpha:"none",...e<1024?{resizeWidth:e,resizeHeight:e,resizeQuality:"medium"}:{}})}));n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D_ARRAY,o),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.texStorage3D(n.TEXTURE_2D_ARRAY,a,n.SRGB8_ALPHA8,e,e,t),c.forEach((u,f)=>{n.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,f,e,e,1,n.RGBA,n.UNSIGNED_BYTE,u),u.close()}),n.generateMipmap(n.TEXTURE_2D_ARRAY),n.texParameteri(n.TEXTURE_2D_ARRAY,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(n.TEXTURE_2D_ARRAY,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D_ARRAY,n.TEXTURE_WRAP_S,n.REPEAT),n.texParameteri(n.TEXTURE_2D_ARRAY,n.TEXTURE_WRAP_T,n.REPEAT);let l=n.getExtension("EXT_texture_filter_anisotropic");l&&n.texParameterf(n.TEXTURE_2D_ARRAY,l.TEXTURE_MAX_ANISOTROPY_EXT,6);let h=s.properties.get(r);return h.__webglTexture=o,h.__webglInit=!0,h.__version=r.version,s.state.reset(),Xt.pic.value=r,r}var Xt,Kh,xn,Z0,$0,Q0,Ec,Ta,vn=$e(()=>{mi();Tc();ei();Xt={time:{value:0},flick:{value:1},hero:{value:new P(0,-99,0)},pic:{value:null},detail:{value:1},pl:{value:Array.from({length:4},()=>new Yt(0,-99,0,1))},pc:{value:Array.from({length:4},()=>new P)},haze:{value:new Ut(.03,.011,.009)},hazeK:{value:.012},tower:{value:0}},Kh="precision highp float;precision highp int;precision highp sampler2DArray;",xn=`
uniform float time,flick,detail,tower,hazeK;uniform vec3 haze,hero,cameraPosition;uniform vec4 pl[4];uniform vec3 pc[4];
float sat(float x){return clamp(x,0.,1.);}
float rect(vec2 p,vec2 h,float s){vec2 d=abs(p)-h;return smoothstep(s,-s,d.x)*smoothstep(s,-s,d.y);}
// what a shiny surface sees: lava below, blue windows, a few lamps. occ = how open the place is
vec3 mirror(vec3 p,vec3 R,vec3 N,float ro,vec3 E,float room){
  float s=.05+ro*.75;vec3 c=E*.55;
  float dn=smoothstep(s*.6,-s*1.1-.04,R.y);float open=sat(dot(E,vec3(.5,.4,.1))*5.);
  c+=vec3(1.05,.26,.045)*dn*open*(.55+.45*smoothstep(3.,.2,p.y))*(1.-.4*ro);
  if(room>.5){ // three windows on the left, one at the back
    float t=(-3.05-p.x)/min(R.x,-1e-3);if(R.x<-.02&&t>0.&&p.z>-9.4){vec3 q=p+R*t;float w=.12+t*ro*.6,k=0.;for(int i=0;i<3;i++)k+=rect(vec2(q.z+3.32+1.96*float(i),q.y-2.45),vec2(.60,1.45),w);c+=vec3(.20,.36,.80)*k*open*(1.-.55*ro);}
    t=(-9.2-p.z)/min(R.z,-1e-3);if(R.z<-.02&&t>0.&&p.z>-9.1){vec3 q=p+R*t;c+=vec3(.20,.36,.80)*rect(vec2(q.x+1.96,q.y-2.45),vec2(.60,1.45),.12+t*ro*.6)*open*(1.-.55*ro);}
  }
  return c;}
vec3 lamps(vec3 p,vec3 N,vec3 V,float ro,out vec3 dif){vec3 s=vec3(0.);dif=vec3(0.);float a=max(ro*ro,.02),k=a*a;for(int i=0;i<4;i++){vec3 L=pl[i].xyz-p;float d2=dot(L,L);L*=inversesqrt(d2);float nl=dot(N,L);if(nl<=0.)continue;vec3 e=pc[i]*nl/(d2+.05)*sat(1.3-d2*pl[i].w);vec3 H=normalize(L+V);float nh=sat(dot(N,H)),q=nh*nh*(k-1.)+1.;dif+=e;s+=e*min(k/(q*q)*.25/max(sat(dot(L,H))*sat(dot(L,H)),.15)*(1./(4.*ro+2.))*4.,40.);}return s;}
vec3 air(vec3 c,vec3 p){float d=length(p-cameraPosition),f=1.-exp(-d*hazeK*(1.+1.2*exp(-max(p.y,0.)*.9)*(1.-tower)));return mix(c,haze,f);}
`,Z0=`${Kh}
in vec4 position;in vec4 nr;in vec4 tint;in vec2 tc;in vec4 irr;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;uniform vec3 lo;uniform float sc,flick,sway,time;
out vec3 vW,vN,vC,vE;out vec4 vT;flat out float vL;
void main(){vec3 p=lo+position.xyz*sc;float w=position.w,me=step(63.5,w);vL=w-64.*me;vec4 q=modelMatrix*vec4(p,1.);if(sway>0.){float k=sway*smoothstep(.9,2.,q.y);q.x+=k*sin(time*1.7+q.z*3.+q.y*2.);q.y+=k*.5*sin(time*2.3+q.x*5.);}
vW=q.xyz;vN=mat3(modelMatrix)*nr.xyz;vC=tint.rgb*tint.rgb*4.;vT=vec4(tc/2048.,nr.w,tint.a*255./80.);if(me>.5)vT.w+=20.;vE=irr.rgb*irr.rgb*4.+irr.a*irr.a*4.*flick*vec3(1.,.40,.11);gl_Position=projectionMatrix*viewMatrix*q;}`,$0=`${Kh}${xn}
in vec3 vW,vN,vC,vE;in vec4 vT;flat in float vL;uniform sampler2DArray pic;uniform float room,gain;out vec4 o;
const float BUMP[19]=float[19](.5,.55,.35,.35,.9,.10,2.2,.55,.25,.5,1.1,.35,1.3,.6,.0,.0,.0,.0,.4);const float CAV[19]=float[19](.3,.35,.1,.1,.4,.0,.2,.2,.0,.4,.3,.2,.4,.2,.1,.1,.1,.0,.0);
#ifdef PANE
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
#endif
void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vW);float me=step(15.,vT.w),em=vT.w-20.*me,ro=vT.z;
#ifdef PANE
{vec2 p=vT.xy,q=vec2(p.x+p.y*.62,p.x-p.y*.62)/.125,f=abs(fract(q)-.5),c=floor(q);float aa=fwidth(q.x)+.01,lead=smoothstep(.45-aa,.45+aa,max(f.x,f.y)),r=h2(c);vec3 night=mix(vec3(.05,.105,.26),vec3(.20,.36,.78),smoothstep(-.2,2.2,p.y+.25*sin(vW.x*3.+p.y*2.)));o=vec4(air(night*(.55+.9*r)*(1.-lead)*1.25+vec3(.02,.008,.004)*lead+vec3(.5,.10,.02)*pow(1.-abs(dot(N,V)),4.)*.4,vW),1.);return;}
#endif
int L=int(vL+.5);vec3 tx=texture(pic,vec3(vT.xy,vL)).rgb;float lum=dot(tx,vec3(.3,.6,.1));
if(detail>.5&&BUMP[L]>0.){vec3 dx=dFdx(vW),dy=dFdy(vW);float hx=dFdx(lum),hy=dFdy(lum),fade=sat(1.6-length(vW-cameraPosition)*.16);vec3 r1=cross(dy,N),r2=cross(N,dx);float det=dot(dx,r1);N=normalize(abs(det)*N-sign(det)*(hx*r1+hy*r2)*.012*BUMP[L]*fade);}
ro=clamp(ro+(.45-lum)*CAV[L],.06,1.);vec3 al=tx*vC,E=vE*gain*1.2;
// charred and glowing where the lava touches
float h=vW.y;if(tower>.5||vW.z<-12.35){float r=length(vW.xz-vec2(${xt.x},${xt.z.toFixed(1)})),a=atan(-(vW.z-(${xt.z.toFixed(1)})),vW.x-(${xt.x}));if(a<0.)a+=6.2831853;float y=-5.5*a/6.2831853;h=mod(vW.y-y+.9,5.5)-.9;if(r>4.35||vW.y-h>.7)h=9.;}
float nz=texture(pic,vec3(vW.xz*.31+vW.y*.23,0.)).r;float wn=smoothstep(-.11,-.05,h);float ch=smoothstep(.50,.02,h-.35*nz+.08)*wn;al*=1.-.82*ch;ro=mix(ro,.9,ch);
E*=1.+.8*dot(N-normalize(vN),vec3(-.3,-.8,.4));
vec3 dl,s=lamps(vW,N,V,ro,dl);vec3 R=reflect(-V,N);float nv=sat(dot(N,V));vec3 F0=mix(vec3(.04),al,me),F=F0+(max(vec3(1.-ro),F0)-F0)*pow(1.-nv,5.);
vec3 c=al*(1.-me)*(E+dl)+F*(mirror(vW,R,N,ro,E,room)+s*(1.-.5*ro));
c+=al*em*vec3(2.4,1.2,.5)*(em>1.8?(.35+1.3*nz)*flick:1.);
c+=vec3(1.4,.17,.016)*smoothstep(.055,.0,h-.16*(nz-.25))*(.15+1.5*nz*nz)*step(h,.3)*wn;
// round shadow of the hero
float hd=length((vW-hero).xz),hy=hero.y-vW.y;if(N.y>.5&&hy>-.1&&hy<3.)c*=1.-.55*smoothstep(.34+.25*hy,.05,hd)*smoothstep(3.,.2,hy);
o=vec4(air(c,vW),1.);}`,Q0=async(s,t)=>{let e=await fetch(s);if(!e.ok)throw new Error(s+" "+e.status);let i=e.body.getReader(),n=[],r=0;for(;;){let{done:c,value:l}=await i.read();if(c)break;n.push(l),r+=l.length,t?.(l.length)}let o=new Uint8Array(await new Response(new Blob(n).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),a=new DataView(o.buffer).getUint32(0,!0);return{head:JSON.parse(new TextDecoder().decode(o.subarray(4,4+a))),data:o.subarray(4+a)}},Ec=(s={})=>new Ti({glslVersion:Si,vertexShader:Z0,fragmentShader:$0,defines:s.pane?{PANE:1}:{},side:Di,...s.double?{side:me}:{},uniforms:{...Xt,lo:{value:new P},sc:{value:1},sway:{value:s.sway||0},room:{value:s.room??1},gain:{value:s.gain??1}}});Ta=class{constructor(t){this.d=t.probes,this.r=t.probe.room,this.n=this.r.n[0]*this.r.n[1]*this.r.n[2],this.ride=t.probe.ride.n,this.c=new Float32Array(12),this.v=[0,1,2,3].map(()=>new P)}at(t,e,i,n=-1){let{d:r,r:o,c:a}=this;a.fill(0);let c=(l,h)=>{for(let u=0;u<12;u++)a[u]+=r[l*12+u]*h};if(n>=0){let l=Math.min(n/(Math.PI*4*xt.r+4)*(this.ride-1),this.ride-1.001),h=Math.floor(l);c(this.n+h,1-l+h),c(this.n+h+1,l-h)}else{let l=[t,e,i].map((u,f)=>Math.min(Math.max((u-o.lo[f])/(o.hi[f]-o.lo[f]),0),.9999)*(o.n[f]-1)),h=l.map(Math.floor);for(let u=0;u<8;u++){let f=[u&1,u>>1&1,u>>2],p=1;for(let g=0;g<3;g++)p*=f[g]?l[g]-h[g]:1-l[g]+h[g];p>1e-4&&c(((h[2]+f[2])*o.n[1]+h[1]+f[1])*o.n[0]+h[0]+f[0],p)}}return this.v.forEach((l,h)=>l.set(a[h*3],a[h*3+1],a[h*3+2])),this.v}}});var zi,Ea,Js,$h,Jh,Zh,tb,Qh,eb,ib,Aa,tu=$e(()=>{mi();vn();ei();zi=[-3.4,-12.65,4.8,3.75],Ea=72,Js=Ve/Ea,$h=-xt.depth/Ea,Jh=Js*.98+$h,Zh=(s,t)=>fetch(s).then(e=>e.blob()).then(e=>(t?.(e.size),createImageBitmap(e,{colorSpaceConversion:"none",premultiplyAlpha:"none"}))),tb="vec3 ramp(float x){vec3 e=vec3(0.);e+=vec3(.050,.0012,.0002)*smoothstep(.06,.24,x);e+=vec3(.30,.0085,.0006)*smoothstep(.20,.44,x);e+=vec3(.82,.080,.0036)*smoothstep(.40,.66,x);e+=vec3(1.60,.42,.020)*smoothstep(.62,.90,x);e+=vec3(2.2,1.05,.12)*smoothstep(.88,1.08,x);e+=vec3(2.0,1.6,.60)*smoothstep(1.04,1.24,x);return e;}",Qh="precision highp float;precision highp int;precision highp sampler2DArray;",eb=`${Qh}${xn}${tb}
in vec3 vW,vN,vX,vZ;in vec4 vP;uniform sampler2D map,map2;uniform sampler2DArray pic;uniform float kind,room;uniform vec2 px,slide;out vec4 o;uniform float far;vec2 fold(vec2 q){if(far<.5)return q;q+=vec2(.10*sin(q.y*1.7+1.),.12*sin(q.x*1.3));vec2 t=abs(fract(q*.5)*2.-1.);return vec2(.240,.548)+t*vec2(.750,.208);}
float gr(vec2 p){return texture(pic,vec3(p,0.)).r;}
vec4 M(vec2 q){if(kind<.5)return texture(map,fold(q));float f=fract(q.y),y=q.y;vec4 a=textureGrad(map,vec2(q.x,f),dFdx(q),dFdy(q)),b=textureGrad(map2,vec2(q.x,f),dFdx(q),dFdy(q));return mix(a,b,smoothstep(.80,.985,f));}
void main(){vec2 q=vP.xy;vec4 m=M(q);float t=m.r*1.25,h=m.g*.19-.02;
vec2 e=px*1.2;float hx=(M(q+vec2(e.x,0.)).g-M(q-vec2(e.x,0.)).g)*.19,hz=(M(q+vec2(0.,e.y)).g-M(q-vec2(0.,e.y)).g)*.19;
vec2 wd=2.*e*(kind<.5?vec2(${(zi[2]-zi[0]).toFixed(1)},${(zi[3]-zi[1]).toFixed(1)}):vec2(2.4,7.2));vec2 g=clamp(vec2(hx,hz)/wd,-1.6,1.6);
vec2 w=kind<.5?vW.xz+slide:vec2(vP.x*2.4,vP.y*7.2);float mv=kind<.5?time*.035:0.;
float n1=gr(w*.55+vec2(mv,mv*1.7)),n2=gr(w*1.7+vec2(-mv*1.6,mv*2.2)+n1*.25),n3=gr(w*5.1+7.);
g+=(vec2(gr(w*3.1+vec2(.004,0.)),gr(w*3.1+vec2(0.,.004)))-gr(w*3.1))*9.*smoothstep(.5,.1,t);
float hot=smoothstep(.34,.72,t);t+=hot*((n1-.44)*.75+(n2-.44)*.55)-hot*.06;t+=(.05+.09*hot)*sin(time*(.7+n1)+n3*9.+w.x*2.)*smoothstep(.12,.3,t);
// falling face of a step: bright streaks that run down
float wi=vP.z;if(kind>.5){float sx=gr(vec2(w.x*1.9+.25*n1,w.y*.16)),s2=gr(vec2(w.x*5.3,w.y*.33)+3.7);float th=smoothstep(.40,.66,sx*.65+s2*.42);t=max(t,wi*(.30+.62*th)+wi*(n1-.45)*.5);t=max(t,vP.w*(.52+.5*(n2-.3)));}
vec3 N=normalize(normalize(vN)-g.x*vX-g.y*vZ);vec3 V=normalize(cameraPosition-vW);
float cr=smoothstep(.42,.16,t);vec3 al=mix(vec3(.05,.022,.012),vec3(.017,.012,.010)*(.35+1.5*n3*n2*2.),cr);float ro=mix(.45,.60+.3*n3,cr);
vec3 E=room>.5?vec3(.24,.15,.13)*(.45+.75*max(N.y,0.))+vec3(.03,.06,.14)*max(0.,dot(N,vec3(-.75,.55,-.2))):vec3(.30,.14,.12)*(.4+.6*max(N.y,0.));
vec3 dl,s=lamps(vW,N,V,ro,dl);vec3 R=reflect(-V,N);R.y=abs(R.y);float F=.035+.4*pow(1.-sat(dot(N,V)),5.);
vec3 c=al*(E+dl)+F*(1.-.55*cr)*(mirror(vW,R,N,ro,E,room)+s);
c+=ramp(t)*(1.-.35*hot*smoothstep(.45,.2,n2));
float hd=length((vW-hero).xz),hy=hero.y-vW.y;c*=1.-.45*smoothstep(.36,.05,hd)*smoothstep(1.6,.1,hy)*step(-.1,hy);
if(far>.5){float d=length(vW-cameraPosition);c=mix(c,vec3(.030,.030,.052)+vec3(.05,.012,.004)*(1.-smoothstep(60.,112.,d)),smoothstep(22.,108.,d));o=vec4(c,1.);}else o=vec4(air(c,vW),1.);}`,ib=`${Qh}uniform vec2 slide;uniform float far;vec2 fold(vec2 q){if(far<.5)return q;q+=vec2(.10*sin(q.y*1.7+1.),.12*sin(q.x*1.3));vec2 t=abs(fract(q*.5)*2.-1.);return vec2(.240,.548)+t*vec2(.750,.208);}
in vec3 position,normal;in vec4 q;in vec3 tx,tz;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;uniform sampler2D map,map2;uniform float time,kind;uniform vec4 rugP,rugA;out vec3 vW,vN,vX,vZ;out vec4 vP;
void main(){vP=q;vP.xy+=slide/vec2(6.2,3.5);vec3 p=position;if(kind>.5)vP.y-=time*1.2/7.2;
float h;if(kind<.5){h=textureLod(map,fold(vP.xy),1.).g*.19-.02;vec2 v=p.xz-rugP.xy;v=vec2(rugA.x*v.x-rugA.y*v.y,rugA.y*v.x+rugA.x*v.y);vec2 d=abs(v)-rugA.zw;float in_=smoothstep(.10,-.12,max(d.x,d.y));h=mix(h,min(h,rugP.z-.07),in_);h+=.006*sin(time*.9+p.x*2.1+p.z*1.3)+.004*sin(time*1.7+p.z*4.);}
else{float f=fract(vP.y);h=(mix(textureLod(map,vec2(q.x,f),1.).g,textureLod(map2,vec2(q.x,f),1.).g,smoothstep(.80,.985,f))*.19-.02)*.9;}
p+=normal*h;vW=(modelMatrix*vec4(p,1.)).xyz;vN=normal;vX=tx;vZ=tz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,Aa=class{constructor(t,e){this.r=t,this.scene=e,this.mats=[]}async load(t){[this.a,this.b]=await Promise.all([Zh("./assets/lava_room.webp",t),Zh("./assets/lava_stairs.webp",t)])}_unpack(t,e,i,n){let r=new ys(t);r.flipY=!1,r.generateMipmaps=!1,r.minFilter=Pe,r.colorSpace=Qe;let o=new Ze(e,i,{depthBuffer:!1,generateMipmaps:!0,minFilter:Un,magFilter:Pe,wrapS:ms,wrapT:ms,anisotropy:8}),a=new ye({uniforms:{t:{value:r}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D t;varying vec2 u;float g(float x,float y,float w,float h){return texture2D(t,vec2(x+clamp(u.x,.001,.999)*w,y+clamp(u.y,.0004,.9996)*h)).g;}void main(){${n}}`,depthTest:!1}),c=new zt(new ti(2,2),a),l=new Ni;return c.frustumCulled=!1,l.add(c),this.r.setRenderTarget(o),this.r.render(l,new vs),this.r.setRenderTarget(null),c.geometry.dispose(),a.dispose(),r.dispose(),o}_mat(t,e,i,n,r){let o=new Ti({glslVersion:Si,vertexShader:ib,fragmentShader:eb,side:me,uniforms:{...Xt,map:{value:t},map2:{value:e},kind:{value:i},room:{value:n},slide:{value:new at},far:{value:0},px:{value:new at(...r)},rugP:{value:this.rug},rugA:{value:this.rugA}}});return this.mats.push(o),o}build(){this.rug=new Yt(-.05,-2.73,.12,0),this.rugA=new Yt(Math.cos(-.34),Math.sin(-.34),1.1,1.5);let t=this._unpack(this.a,1024,2048,"gl_FragColor=vec4(g(0.,0.,.5,.8),g(.5,0.,.5,.8),g(0.,.8,.125,.2),g(.125,.8,.125,.2));"),e=this._unpack(this.b,512,1536,"gl_FragColor=vec4(g(0.,0.,.25,1.),g(.5,0.,.25,1.),0.,0.);"),i=this._unpack(this.b,512,1536,"gl_FragColor=vec4(g(.25,0.,.25,1.),g(.75,0.,.25,1.),0.,0.);");this.a.close(),this.b.close();let n=this._mat(t.texture,null,0,1,[1/1024,1/2048]),r=this._mat(e.texture,i.texture,1,0,[1/512,1/1536]);{let f=[],p=[],g=[],x=[],m=[],d=[];for(let v=0;v<=252;v++)for(let b=0;b<=128;b++){let y=-3.2+7.95*b/128,M=-12.36+(3.4- -12.36)*v/252;if(f.push(y,0,M),p.push(0,1,0),x.push(1,0,0),m.push(0,0,1),g.push((y-zi[0])/(zi[2]-zi[0]),(M-zi[1])/(zi[3]-zi[1]),0,0),b<128&&v<252){let w=v*129+b,A=w+128+1;d.push(w,A,w+1,w+1,A,A+1)}}this._mesh(f,p,g,x,m,d,n,"lava")}{let o=[],a=[0,.025,.06,.1,.14,.17,.21,.28,.45,.66,.86],c=4.13,l=1.86,h=(M,w,A)=>(A=jt((A-M)/(w-M),0,1),A*A*(3-2*A)),u=0;o.push({s:-.62,y:.02,v:-.75,w:0},{s:-.44,y:.03,v:-.62,w:.6},{s:-.36,y:.18,v:-.45,w:1},{s:-.3,y:.36,v:-.26,w:1},{s:-.2,y:.445,v:-.16,w:.5},{s:-.05,y:.47,v:-.04,w:0});for(let M=0;M<Ea;M++)for(let w of a){let A=(M+w)*Js,U=M===0?.47:Ss(M*Js)-.05,_=Ss((M+1)*Js)-.05,T=1-h(-.02,.2,w);o.push({s:A,y:_+(U-_)*T,v:M*Jh+w*Js+(1-T)*$h,w:h(0,.05,w)*(1-h(.17,.24,w)),e:M>0||w>0?Math.exp(-(((w+.5)%1-.5)**2)/.0012):0})}for(let M of[0,.3,.8,1.4,2.2,3.1,4.2])o.push({s:Ve+M,y:xt.depth-.05,v:Ea*Jh+M,w:0});let f=[],p=[],g=[],x=[],m=[],d=[],v=24,b=5,y=v+b+1;o.forEach((M,w)=>{let A=jt(M.s,0,Ve)/xt.r,U=M.s<0?M.s:M.s>Ve?M.s-Ve:0,_=Math.cos(A),T=Math.sin(A),F=.1+.22*Math.abs(Math.sin(w*.37)*Math.sin(w*.113+1))+.08*Math.abs(Math.sin(w*1.31));for(let N=0;N<y;N++){let O,C,D=0;if(N<=v)O=(c-l)*N/v,C=c-O,D=-.05*h(2.05,1.86,C);else{let L=(N-v)/b;O=c-l+.24*L,C=l-.06*Math.sin(Math.min(1,L*2.4)*1.57),D=-.05-(U?0:F)*L**1.3}if(f.push(xt.x+C*_,M.y+D,xt.z-C*T-U),g.push(O/2.4,M.v/7.2,M.w||0,(M.e||0)*.8),x.push(-_,0,T),m.push(-T,0,-_),p.push(0,1,0),N<y-1&&w<o.length-1){let L=w*y+N,k=L+y;d.push(L,k,L+1,L+1,k,k+1)}}});for(let M=0;M<o.length;M++)for(let w=0;w<y;w++){let A=(M*y+w)*3,U=(L,k)=>[f[L]-f[k],f[L+1]-f[k+1],f[L+2]-f[k+2]],_=U((M*y+Math.min(w+1,y-1))*3,(M*y+Math.max(w-1,0))*3),T=U((Math.min(M+1,o.length-1)*y+w)*3,(Math.max(M-1,0)*y+w)*3),F=T[1]*_[2]-T[2]*_[1],N=T[2]*_[0]-T[0]*_[2],O=T[0]*_[1]-T[1]*_[0],C=Math.hypot(F,N,O)||1;N<0&&w<=v&&(C=-C),p[A]=F/C,p[A+1]=N/C,p[A+2]=O/C;let D=Math.hypot(...T)||1;for(let L=0;L<3;L++)m[A+L]=T[L]/D}this._mesh(f,p,g,x,m,d,r,"cascade")}{let o=[],a=[],c=[],l=[],h=[],u=[];for(let x=0;x<=40;x++)for(let m=0;m<=40;m++){let d=-7.6+8.5*m/40,v=-17+8.8*x/40;if(o.push(d,-11.3,v),a.push(0,1,0),l.push(1,0,0),h.push(0,0,1),c.push((d*.7+20)/8.2%1,.02+.5*(v+17)/8.8,0,0),m<40&&x<40){let b=x*41+m,y=b+40+1;u.push(b,y,b+1,b+1,y,y+1)}}this._mesh(o,a,c,l,h,u,n.clone(),"lake");let p=this.lake=this.mats[0],g=this.meshes.lake.material;Object.assign(g.uniforms,{...Xt,map:p.uniforms.map,rugP:{value:new Yt(0,99,0,0)},rugA:p.uniforms.rugA,room:{value:0}})}}_mesh(t,e,i,n,r,o,a,c){let l=new Jt;l.setAttribute("position",new Zt(t,3)),l.setAttribute("normal",new Zt(e,3)),l.setAttribute("q",new Zt(i,4)),l.setAttribute("tx",new Zt(n,3)),l.setAttribute("tz",new Zt(r,3)),l.setIndex(o);let h=new zt(l,a);return h.name=c,l.computeBoundingSphere(),this.scene.add(h),(this.meshes??={})[c]=h,h}}});var Ra,Rc,nb,Ca,Pa,eu=$e(()=>{mi();vn();ei();Ra={transparent:!0,depthWrite:!1,blending:Ur},Rc="float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){return .55*vn(p)+.28*vn(p*2.1+3.)+.17*vn(p*4.3+7.);}",nb=s=>()=>(s=s*16807%2147483647)/2147483647,Ca=class{constructor(t){let e=new ti(1,1).translate(0,.5,0),i=nb(77),n=[];for(let[M,w,A]of[[-2.55,1.5,.42],[2.1,-1.2,.34],[2.9,-3.1,.5],[3.9,-1.9,.36],[-1.9,-4.2,.34],[2.6,-6.4,.4],[-2.5,-6.2,.36],[.9,-7.4,.28],[3.3,1.2,.5],[1.6,2.4,.4],[-2.2,-10.6,.4],[3.4,-11.4,.42],[1.6,-10.3,.3]])n.push([M,.05,w,A,0]);for(let M of[-1.22,-1.05,-.92,-.78,-.66])n.push([-2.93+.1*i(),.2,M,.62+.25*i(),1]);for(let M=0;M<26;M++){let w=Fi(1.5+M*1.42,i()<.5?.85:-.95);n.push([w.x,w.y-.03,w.z,.22+.28*i(),0])}this.flames=n;let r=new ua;r.index=e.index,r.setAttribute("position",e.attributes.position),r.setAttribute("uv",e.attributes.uv),this.cap=n.length+40;let o=new Float32Array(this.cap*4),a=new Float32Array(this.cap);n.forEach((M,w)=>{o.set(M.slice(0,4),w*4),a[w]=M[4]}),r.setAttribute("at",new Vs(o,4)),r.setAttribute("kind",new Vs(a,1)),r.instanceCount=n.length,this.g=r;let c=new ye({...Ra,uniforms:Xt,vertexShader:"attribute vec4 at;attribute float kind;varying vec2 u;varying float k,s;void main(){u=uv;k=kind;s=fract(at.x*7.31+at.z*3.17);vec3 r=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0])),p=at.xyz;float w=kind>1.5?.42:kind>.5?.75:.8;p+=(r*position.x*w+vec3(0.,1.,0.)*position.y)*at.w;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`uniform float time;varying vec2 u;varying float k,s;${Rc}void main(){float x=(u.x-.5)*2.,y=u.y,t=time*(k>1.5?1.6:2.1)+s*37.;vec3 c;if(k>1.5){x+=.10*sin(t*2.)*y;float w=.55*sqrt(max(y,0.))*(1.-y)*1.9;float d=1.-smoothstep(w*.4,w+.04,abs(x));c=mix(vec3(1.,.42,.10),vec3(1.,.80,.42),smoothstep(.8,.1,abs(x)+y*.4))*d*3.2*smoothstep(.0,.12,y);}
      else{float n=fb(vec2(x*1.3+s*9.,y*1.7-t*.9)),n2=fb(vec2(x*2.6-s*5.,y*2.6-t*1.7));x+=(n-.5)*2.3*y*(.4+y);float w=.70*pow(y+.015,.32)*pow(max(1.-y,0.),.75),shape=(1.-abs(x)/max(w,.02))*1.1-(n2-.18)*(.35+2.1*y);float d=smoothstep(.02,.55,shape)*smoothstep(.0,.10,y);c=(vec3(1.25,.20,.02)*d+vec3(1.3,.62,.10)*smoothstep(.35,.95,shape)*d+vec3(.9,.8,.4)*smoothstep(.75,1.2,shape))*1.25;c*=k>.5?1.35:.60+.5*sin(time*.7+s*30.);c=max(c,0.);}gl_FragColor=vec4(c,1.);}`}),l=new zt(r,c);l.frustumCulled=!1,l.renderOrder=5,t.add(l);let h=420,u=new Float32Array(h*3),f=new Float32Array(h);for(let M=0;M<h;M++)u.set([i(),i(),i()],M*3),f[M]=i();let p=new Jt;p.setAttribute("position",new Tt(u,3)),p.setAttribute("s",new Tt(f,1)),this.sm=new ye({...Ra,uniforms:{...Xt,px:{value:1},box:{value:new P(7,4.2,7)}},vertexShader:"attribute float s;uniform float time,px;uniform vec3 box;varying float a;void main(){vec3 p=position*box;p.y+=time*(.25+.55*s);p.x+=.25*sin(time*(.6+s)+s*40.);p.z+=.25*cos(time*(.5+s)+s*70.);vec3 o=cameraPosition-box*.5;p=o+mod(p-o,box);vec4 v=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;float d=-v.z;a=(.35+.65*sin(time*(3.+5.*s)+s*99.)*.5+.3)*smoothstep(.25,.8,d)*smoothstep(box.x*.55,box.x*.3,d);float z=(.0045+.007*s*s)*px/max(d,.1);a*=min(1.,z*z);gl_PointSize=max(z,1.);}",fragmentShader:"varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(3.2,.95,.14)*a*smoothstep(.5,.1,d),1.);}"});let g=new Ws(p,this.sm);g.frustumCulled=!1,g.renderOrder=6,t.add(g),this.sparks=g;let x=new zt(new mn(100,32,20),new ye({side:Ge,depthWrite:!1,uniforms:{...Xt,night:this.night={value:1}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}",fragmentShader:`uniform float time,night;varying vec3 d;${Rc}void main(){vec3 v=normalize(d);float y=v.y;vec3 c=mix(vec3(.060,.105,.20),vec3(.012,.026,.075),smoothstep(-.05,.55,y));vec2 q=v.xz/(abs(y)+.25);float cl=smoothstep(.42,.80,fb(q*1.5+time*.006));c=mix(c,vec3(.085,.135,.24),cl*.55*smoothstep(-.02,.2,y));c*=night;vec3 m=normalize(vec3(-.235,.235,-.94));float a=distance(v,m);c+=vec3(.75,.85,1.)*smoothstep(.040,.036,a)*(1.05-.35*fb(v.xy*60.))*1.6+vec3(.16,.22,.36)*exp(-a*9.)*mix(.6,1.,night);vec3 g=v*70.,id=floor(g),o=fract(g)-.5;float r=h1(id.xy+id.z*17.3),st=step(.984,r)*smoothstep(.16+.10*fract(r*911.),.04,length(o-.22*vec3(fract(r*517.)-.5,fract(r*733.)-.5,fract(r*379.)-.5)));c+=st*(.25+.6*fract(r*611.))*(.8+.2*sin(time*2.+r*900.))*smoothstep(.02,.25,y)*(1.-cl);gl_FragColor=vec4(c,1.);}`}));x.frustumCulled=!1,x.renderOrder=9,x.name="sky",t.add(x),this.sky=x;let m=[],d=[],v=(M,w,A,U)=>{let _=m.length/5;m.push(...M,0,0,...w,1,0,...A,1,1,...U,0,1),d.push(_,_+1,_+2,_,_+2,_+3)};for(let M of[-3.32,-5.28,-7.24])for(let w=0;w<5;w++){let A=-.5+w*.25,U=2.6,_=-1.9,T=1.2;v([-3,3.75,M+A],[-3,1.35,M+A],[-3+U,1.35+_*.6,M+A+T],[-3+U,3.75+_,M+A+T])}let b=new Jt,y=new Qr(new Float32Array(m),5);b.setAttribute("position",new Gs(y,3,0)),b.setAttribute("uv",new Gs(y,2,3)),b.setIndex(d),this.beams=new zt(b,new ye({...Ra,side:me,uniforms:Xt,vertexShader:"varying vec2 u;varying vec3 w;void main(){u=uv;w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`uniform float time;varying vec2 u;varying vec3 w;${Rc}void main(){float a=smoothstep(0.,.18,u.x)*smoothstep(1.,.82,u.x)*pow(clamp(1.-u.y,0.,1.),1.6)*(.55+.6*fb(w.zy*1.6+time*.05));float bar=.75+.25*smoothstep(.02,.05,abs(fract(u.x*4.)-.5));gl_FragColor=vec4(vec3(.05,.095,.21)*.055*a*bar*smoothstep(.3,1.2,distance(w,cameraPosition)),1.);}`})),this.beams.renderOrder=4,t.add(this.beams)}candles(t){let{g:e}=this,i=e.instanceCount;for(let[n,r,o,a]of t){if(i>=this.cap)break;e.attributes.at.setXYZW(i,n,r,o,a),e.attributes.kind.setX(i,2),i++}e.instanceCount=i,e.attributes.at.needsUpdate=e.attributes.kind.needsUpdate=!0}},Pa=class{constructor(t,e=360){this.n=e,this.i=0;let i=this.g=new Jt;i.setAttribute("position",new Tt(new Float32Array(e*3),3)),i.setAttribute("v",new Tt(new Float32Array(e*3),3)),i.setAttribute("b",new Tt(new Float32Array(e*3).fill(-99),3)),this.m=new ye({...Ra,uniforms:{...Xt,px:{value:1}},vertexShader:"attribute vec3 v,b;uniform float time,px;varying vec3 c;void main(){float t=time-b.x,k=t/b.y;vec3 p=position+v*t*(1.-.25*k)+vec3(0.,-4.9*t*t*step(.5,b.z)+.3*t*(1.-step(.5,b.z)),0.);vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;float a=step(0.,t)*step(t,b.y)*(1.-k);c=mix(vec3(2.6,.42,.03),vec3(4.,1.9,.4),1.-k)*a;gl_PointSize=a>0.?max(1.,(b.z>.5?.030:.012)*(1.-.6*k)*px/max(-q.z,.1)):0.;}",fragmentShader:"varying vec3 c;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(c*smoothstep(.5,.2,d),1.);}"}),this.p=new Ws(i,this.m),this.p.frustumCulled=!1,this.p.renderOrder=7,t.add(this.p)}fire(t,e,i,n,r,o,a=1){let{g:c}=this,l=Xt.time.value;for(let h=0;h<n;h++){let u=this.i=(this.i+1)%this.n,f=Math.random()*6.283,p=Math.sqrt(Math.random())*r;c.attributes.position.setXYZ(u,t+Math.cos(f)*.12,e,i+Math.sin(f)*.12),c.attributes.v.setXYZ(u,Math.cos(f)*p,o*(.4+.8*Math.random()),Math.sin(f)*p),c.attributes.b.setXYZ(u,l,.5+.8*Math.random(),Math.random()<a*.6?1:0)}for(let h in c.attributes)c.attributes[h].needsUpdate=!0}}});var La,iu=$e(()=>{mi();vn();La=class{constructor(t,e){this.scene=t,this.lava=e,this.dip=new Yt(0,0,0,1)}async load(t){let e=await fetch("./assets/rug.webp").then(o=>o.blob());t?.(e.size);let i=new ys(await createImageBitmap(e,{imageOrientation:"flipY",colorSpaceConversion:"none"}));i.flipY=!1,i.colorSpace=Me,i.anisotropy=6;let n=new ti(2.25,3.1,46,64).rotateX(-Math.PI/2);this.m=new Ti({glslVersion:Si,side:me,uniforms:{...Xt,map:{value:i},dip:{value:this.dip},lvl:{value:.12},burn:{value:0}},vertexShader:`precision highp float;in vec3 position;in vec2 uv;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;uniform float time,lvl;uniform vec4 dip;out vec3 vW,vN;out vec2 u;
      float H(vec2 p){vec2 e=abs(p)-vec2(1.125,1.55);float d=max(e.x,e.y);return .010*sin(p.x*3.1+time*.9)+.009*sin(p.y*2.7-time*.7+p.x)+.004*sin(p.y*7.+p.x*5.)-.030*smoothstep(-.22,0.,d)+dip.z*exp(-dot(p-dip.xy,p-dip.xy)/.10);}
      void main(){u=uv;vec3 p=position;float e=.03,h=H(p.xz);vec3 n=normalize(vec3(H(p.xz-vec2(e,0.))-H(p.xz+vec2(e,0.)),2.*e,H(p.xz-vec2(0.,e))-H(p.xz+vec2(0.,e))));p.y=h;vN=mat3(modelMatrix)*n;vW=(modelMatrix*vec4(p,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,fragmentShader:`precision highp float;precision highp sampler2DArray;${xn}in vec3 vW,vN;in vec2 u;uniform sampler2D map;uniform sampler2DArray pic;uniform float burn;out vec4 o;void main(){vec2 p=(u-.5)*vec2(2.25,3.1),e=vec2(1.125,1.55)-abs(p);float d=min(e.x,e.y),n=texture(pic,vec3(p*.9,0.)).r*.65+texture(pic,vec3(p*3.3+.4,0.)).r*.35;float b=d-.015-(.16+.5*burn)*smoothstep(.38,.66,n)-burn*.8;if(b<0.)discard;
      vec3 t=texture(map,u).rgb,al=t*.85;float pile=texture(pic,vec3(p*7.,0.)).r;al*=.65+.7*pile;al*=mix(.06,1.,smoothstep(.0,.11,b));vec3 N=normalize(vN),V=normalize(cameraPosition-vW);if(dot(N,V)<0.)N=-N;vec3 E=vec3(.34,.21,.17)*(.55+.45*N.y)+vec3(.02,.05,.12)*max(0.,dot(N,vec3(-.8,.5,.0)));vec3 dl;lamps(vW,N,V,.9,dl);
      vec3 c=al*(E+dl+vec3(.5,.13,.03)*.35*exp(-b*7.));c+=al*pow(1.-max(dot(N,V),0.),3.)*.35*E;c+=vec3(2.6,.42,.04)*smoothstep(.020,.0,b)*(.4+1.1*n)*(.7+.3*sin(time*3.+n*30.));float hd=length((vW-hero).xz),hy=hero.y-vW.y;c*=1.-.6*smoothstep(.34+.2*max(hy,0.),.04,hd)*smoothstep(2.5,.2,hy);o=vec4(air(c,vW),1.);}`});let r=this.mesh=new zt(n,this.m);r.position.set(-.05,.1,-2.73),r.rotation.y=-.34,n.boundingSphere=new ai(new P,2.1),this.scene.add(r)}update(t,e,i){let n=this.mesh,r=.118+e.dy*(e.dy>-.03?.4:1);n.position.y=r,this.lava.rug.z=Math.max(r,-.05);let o=i.x-n.position.x,a=i.z-n.position.z,c=Math.cos(-.34),l=Math.sin(-.34),h=Math.abs(i.y-.11)<.1&&i.state==="ground";this.dip.x=c*o-l*a,this.dip.y=l*o+c*a,this.dip.z+=((h?-.028:0)-this.dip.z)*(1-Math.exp(-10*t)),this.m.uniforms.burn.value=Math.min(1,Math.max(0,-e.dy-.04)*5)}}});function nu(s){let t=[],e=[],i=[],n=[],r=[],o=[],a=new P,c=3,l=()=>(c=c*16807%2147483647)/2147483647,h=(b,y,M,w,A,U,_,T=1)=>{b.applyMatrix4(y);let F=b.attributes.position,N=b.attributes.normal,O=b.attributes.uv,C=t.length/3;for(let L=0;L<F.count;L++){t.push(F.getX(L),F.getY(L),F.getZ(L)),e.push(N.getX(L),N.getY(L),N.getZ(L),A,M+(U?64:0)),i.push(...w),n.push(O.getX(L)*_[0]+(_[2]||0),O.getY(L)*_[1]+(_[3]||0));let k=.5-.5*N.getY(L);r.push(.42+.75*k*T,.13+.19*k*T,.055+.03*k)}let D=b.index?b.index.array:Array.from({length:F.count},(L,k)=>k);for(let L of D)o.push(C+L)};for(let b of gn){let y=Fi(b.s,b.lat),M=new Kt().makeRotationY(-y.yaw).setPosition(y.x,y.y-.05,y.z),w=(A,U,_,T=0,F=0,N=0)=>M.clone().multiply(new Kt().makeRotationFromEuler(new Fn(T,F,N)).setPosition(A,U,_));if(b.kind==="log"){let A=new pn(.13,.15,b.w*2+.1,9,14),U=A.attributes.position;for(let _=0;_<U.count;_++){let T=1+.22*(Math.sin(U.getY(_)*9+U.getX(_)*20)*.5+l()-.5);U.setX(_,U.getX(_)*T),U.setZ(_,U.getZ(_)*T)}A.computeVertexNormals(),h(A,w(0,.14,0,0,0,Math.PI/2),9,[.55,.55,.55],.9,0,[1,2])}else if(b.kind==="frame"){let A=b.w*1.02,U=.4,_=.055,T=M.clone().multiply(new Kt().makeRotationFromEuler(new Fn(-.42,0,.05)).setPosition(0,.17,0)),F=(O,C,D,L,k)=>{let q=new pn(k,k,D,8,1).rotateZ(L?0:Math.PI/2).scale(1,1,.8);h(q,T.clone().multiply(new Kt().makeTranslation(O,C,0)),0,[1.55,.95,.3],.34,1,[1,1])};F(0,U/2,A*2,0,_),F(0,-U/2,A*2,0,_),F(A,0,U,1,_),F(-A,0,U,1,_);for(let O of[-1,1])for(let C of[-1,1])h(new mn(_*1.35,10,8),T.clone().multiply(new Kt().makeTranslation(O*A,C*U/2,0)),0,[1.6,1,.32],.3,1,[1,1]);let N=b.s>15?b.s>25?2:1:0;h(new ti(A*2,U),T.clone().multiply(new Kt().makeTranslation(0,0,.012)),17,[.9,.9,.9],.5,0,[.24,-.24,N*.25+.005,.245],.4),h(new ti(A*2,U).rotateY(Math.PI),T,9,[1,1,1],.9,0,[1,1])}else{let A=[[0,0],[.1,0],[.115,.02],[.1,.05],[.16,.12],[.185,.19],[.165,.26],[.1,.315],[.075,.345],[.1,.38],[.115,.39],[.1,.385]].map(_=>new at(_[0]*1.05,_[1])),U=new Xs(A,22);h(U,w(0,.02,0,0,l()*6,.06),15,[1,1,1],.22,0,[.49,-.47,.505,.49])}}let u=new Jt,f=t.length/3,p=new Float32Array(f*4),g=new Float32Array(f*4),x=new Float32Array(f*4),m=new Float32Array(f*4),d=new Float32Array(f*2);for(let b=0;b<f;b++)g.set([t[b*3],t[b*3+1],t[b*3+2],e[b*5+4]],b*4),p.set([e[b*5],e[b*5+1],e[b*5+2],e[b*5+3]],b*4),x.set([...[0,1,2].map(y=>Math.sqrt(i[b*3+y]/4)),0],b*4),m.set([...[0,1,2].map(y=>Math.sqrt(r[b*3+y]/4)),0],b*4),d.set([n[b*2]*2048,n[b*2+1]*2048],b*2);u.setAttribute("position",new Tt(g,4)),u.setAttribute("nr",new Tt(p,4)),u.setAttribute("tint",new Tt(x,4)),u.setAttribute("irr",new Tt(m,4)),u.setAttribute("tc",new Tt(d,2)),u.setIndex(o),u.boundingSphere=new ai(new P(-3.3,-5,-12.6),9);let v=new zt(u,Ec({room:0,double:!0}));return v.name="obstacles",s.add(v),v}var su=$e(()=>{mi();vn();kn();ei()});var Bn,bi,ru,Cc,sb,rb,Zs,au=$e(()=>{mi();vn();ei();Bn=-400,bi=new P(-.235,.235,-.94).normalize(),ru=Math.atan2(bi.x,-bi.z),Cc=46,sb=3.1,rb=[["sofa",9,-3.6,.1,.7,.1],["chair",5.5,3,.16,-.9,-.16],["clock",15,4.4,.55,.5,.42],["table",19,-1.9,.06,.35,.06],["chair",26,-5.6,.22,2.2,.2],["sofa",31,5.6,.16,-2.3,-.1],["clock",36,-3.4,.7,-1.2,-.5],["table",41,2.9,.1,1.2,-.09]],Zs=class{constructor(t){this.w=t,this.on=!1,this.t=0;let e=this.group=new Be;e.position.z=Bn,e.visible=!1,t.scene.add(e),e.updateMatrixWorld();let i=200,n=110,r=[],o=[],a=[],c=[],l=[],h=[];for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){let x=.02+116*(p/n)**2.6,m=g/i*Math.PI*2,d=Math.sin(m)*x,v=Math.cos(m)*x;if(r.push(d,0,v+Bn),o.push(0,1,0),c.push(1,0,0),l.push(0,0,1),a.push(d/6.2,v/3.5,0,0),g<i&&p<n){let b=p*(i+1)+g,y=b+i+1;h.push(b,y,b+1,b+1,y,y+1)}}let u=t.lava,f=u.meshes.lava.material.clone();Object.assign(f.uniforms,{...Xt,map:u.meshes.lava.material.uniforms.map,rugP:{value:new Yt(0,99,0,0)},rugA:{value:new Yt(1,0,0,0)},room:{value:1},far:{value:1},px:{value:new at(1/1024/.75,1/2048/.208)},slide:this.slide={value:new at}}),u._mesh(r,o,a,c,l,h,f,"sea"),this.sea=u.meshes.sea,this.sea.visible=!1,this.sea.frustumCulled=!1,this.items=rb.map(([p,g,x,m,d,v],b)=>{let y=t.sets[p],M=y.userData,w=new Be,A=y.clone();return A.position.copy(t.start[p]).sub(new P((M.lo[0]+M.hi[0])/2,M.lo[1],(M.lo[2]+M.hi[2])/2)),A.rotation.set(0,0,0),A.visible=!0,w.add(A),e.add(w),w.userData={s:g,a:x,d:m,r:d,q:v,i:b},w}),this.sh=[[.3,.2,.22],[-.02,-.01,.01],[-.26,-.075,.01],[.03,.02,-.05]].map(p=>new P(...p)),this.p={}}stop(){this.w.fx.night.value=1,this.on=!1,this.t=0,this.group.visible=this.sea.visible=!1}update(t,e,i){this.t+=t;let n=this.t,r=this.w;if(!this.on){this.on=!0;for(let x of r.scene.children)x!==this.group&&(x.visible=!1)}this.group.visible=this.sea.visible=!0,r.fx.night.value=.3,r.fx.sky.visible=r.fx.sparks.visible=!0;for(let x of["hero","cape","stitches"]){let m=r.scene.getObjectByName(x);m&&(m.visible=!0)}let o=n*sb;for(let x of this.items){let m=x.userData,d=((m.s-o)%Cc+Cc)%Cc-6,v=Math.sin(n*.8+m.i*2);x.position.set(bi.x*d+m.a*-bi.z,-m.d-.04*v,bi.z*d+m.a*bi.x),x.rotation.set(m.q+.03*v,m.r+n*.04,m.q*.6+.035*Math.cos(n*.7+m.i))}this.slide.value.set(bi.x*o,bi.z*o);let a=1.75+.22*Math.sin(n*.9),c=this.p;Object.assign(c,{x:.18*Math.sin(n*.55),y:a,z:Bn,vx:bi.x*3.6,vz:bi.z*3.6,vy:0,yaw:ru+.1*Math.sin(n*.55+1),lean:0,hop:0,s:-1,state:"win",t:e.t,speed:0,hasTray:!1,gliding:!0,phase:0,away:!0}),Xt.hero.value.set(0,-9,0),Xt.tower.value=0,Xt.pl.value[0].set(bi.x*7,5,Bn+bi.z*7,.004),Xt.pc.value[0].set(.55,.85,1.6),Xt.pl.value[1].set(.6,-.2,Bn+.5,.05),Xt.pc.value[1].set(1.1,.28,.05).multiplyScalar(r.flicker||1);for(let x of[2,3])Xt.pc.value[x].set(0,0,0);let l=ru+2.35*Math.sin(n*.2+.12)**2*(Math.sin(n*.1)>=0?1:-1)+.25,h=2.7+.4*Math.sin(n*.23),u=-Math.sin(l)*h,f=Math.cos(l)*h;i.position.set(u,a+.22+.32*Math.sin(n*.17),Bn+f);let p=-.95*Math.cos(l),g=-.95*Math.sin(l);return i.up.set(0,1,0),i.lookAt(p,a+.72,Bn+g),i.fov!==56&&(i.fov=56,i.updateProjectionMatrix()),c}static fade(t){return Ne(.3,.62,t)*(1-Ne(.78,1.5,t))}}});var lu={};ar(lu,{Hero:()=>Lc});var Ia,cu,ab,ob,cb,lb,We,Pc,le,$s,ou,hb,Oi,ub,As,db,Lc,hu=$e(()=>{mi();Tc();vn();ei();Ia="precision highp float;precision highp int;precision highp sampler2DArray;",cu="uniform vec3 sh[4];vec3 probe(vec3 n){return max(sh[0]+sh[1]*n.x+sh[2]*n.y+sh[3]*n.z,vec3(0.))*1.25;}",ab=`${Ia}in vec4 position,nr,col,si,sw,aux,m0,m1,m2,m3;uniform mat4 viewMatrix,projectionMatrix;uniform mat4 bone[21];uniform vec4 face;uniform vec2 grip;out vec3 vW,vN,vX,vO;out vec4 vC;flat out float vK;
void main(){vec3 p=position.xyz/20000.;vK=position.w;if(vK==4.)p+=(m1.xyz*grip.x+m2.xyz*grip.y)/200000.;else p+=(m0.xyz*face.x+m1.xyz*face.y+m2.xyz*face.z+m3.xyz*face.w)/200000.;
mat4 M=bone[int(si.x)]*sw.x+bone[int(si.y)]*sw.y+bone[int(si.z)]*sw.z+bone[int(si.w)]*sw.w;vec4 w=M*vec4(p,1.);vW=w.xyz;vN=mat3(M)*nr.xyz;vC=vec4(col.rgb*col.rgb,col.a);vX=aux.xyz/8000.;vO=position.xyz/20000.;gl_Position=projectionMatrix*viewMatrix*w;}`,ob=`${Ia}${xn}${cu}in vec3 vW,vN,vX,vO;in vec4 vC;flat in float vK;uniform sampler2DArray pic;uniform float room,hot;uniform vec2 gaze;out vec4 o;
float gr(vec2 p){return texture(pic,vec3(p,0.)).r;}
float holes(vec3 p){float a=atan(p.z,p.x),e=atan(p.y+.02,length(p.xz)),b=1.;for(int k=0;k<5;k++){float ek=.36+float(k)*.20,n=floor(6.2832*cos(ek)*.140/.0225),q=mod(float(k),2.)*.5,c=(floor(a/6.28318*n+q)+.5-q)/n*6.28318;b=min(b,length(vec2((a-c)*cos(ek)*.140,(e-ek)*.128)));}return b;}
void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vW),al=vC.rgb;if(!gl_FrontFacing)N=-N;float ro=vC.a,me=0.,wrap_=0.,sheen=0.;int K=int(vK+.5);
if(K==0){wrap_=.35;ro=.5;al*=.94+.12*gr(vO.xy*9.+vO.z*7.);}
else if(K==1){vec3 t=texture(pic,vec3(vX.xy,18.)).rgb;float g=dot(t,vec3(.3,.6,.1));al*=mix(vec3(g),t,.85)*1.25;al*=.75+.5*gr(vO.xz*6.);sheen=.25;ro=.95;}
else if(K==2){float d=holes(vX);if(d<.0050){if(vX.y>.02)discard;}al*=.55+.45*smoothstep(.0050,.0085,d);me=1.;ro=.24+.22*gr(vX.xz*5.+vX.y*3.);}
else if(K==3){wrap_=.2;ro=.45;sheen=.1;}else if(K==4){sheen=.3;ro=.95;al*=.85+.3*gr(vO.xy*16.);}
else if(K==5){float s=vO.x>0.?1.:-1.;vec3 d=normalize(vX),g=normalize(vec3(gaze.x+s*.045,gaze.y,1.));float a=acos(clamp(dot(d,g),-1.,1.));vec3 ir=mix(vec3(.085,.036,.010),vec3(.27,.12,.035),smoothstep(.12,.42,a));ir=mix(ir,vec3(.03,.012,.005),smoothstep(.36,.47,a));vec3 c=mix(vec3(.004),ir,smoothstep(.19,.215,a));al=mix(c,vec3(.66,.63,.60),smoothstep(.455,.49,a));ro=.12;}
else if(K==6){sheen=.3;ro=.95;}else if(K==7){me=1.;ro=.28;}else ro=.25;
vec3 E=probe(N);E=mix(E,probe(-N)*.6+sh[0]*.6,wrap_*.5);vec3 dl,s=lamps(vW,N,V,ro,dl);float nv=sat(dot(N,V));vec3 F0=mix(vec3(.04),al,me),F=F0+(max(vec3(1.-ro),F0)-F0)*pow(1.-nv,5.);
vec3 c=al*(1.-me)*(E+dl);if(K==0)c+=al*vec3(.9,.25,.12)*E*wrap_*.4*(1.-nv);c+=al*sheen*pow(1.-nv,3.)*sh[0]*3.;c+=F*(mirror(vW,reflect(-V,N),N,ro,sh[0]*1.6+E*.4,room)+s)*(K==1||K==4||K==6?.35:1.);
if(K==5){vec3 k=normalize(V+vec3(.25,.55,0.));c+=vec3(.5)*smoothstep(.992,.996,dot(N,k));}
c=mix(c,vec3(1.6,.22,.02)*(.4+gr(vO.xy*5.+time*.2)),hot*smoothstep(.75,.0,vO.y));o=vec4(air(c,vW),1.);}`,cb=`${Ia}in vec3 position,normal;in vec2 uv;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;out vec3 vW,vN;out vec2 u;void main(){u=uv;vW=(modelMatrix*vec4(position,1.)).xyz;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,lb=`${Ia}${xn}${cu}in vec3 vW,vN;in vec2 u;uniform sampler2DArray pic;uniform float room,yarn;out vec4 o;void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vW);if(dot(N,V)<0.)N=-N;float f=texture(pic,vec3(u*5.,0.)).r,g=texture(pic,vec3(u*1.1+.3,0.)).r,w=texture(pic,vec3(u*7.,7.)).r;vec3 al=mix(vec3(.20,.006,.008),vec3(.42,.022,.020),f)*(.70+.65*g)*(.75+.5*w);if(yarn>.5)al=vec3(.78,.68,.50)*(.7+.5*f);
vec3 dl;lamps(vW,N,V,.95,dl);vec3 E=probe(N)+probe(-N)*.18;float nv=sat(dot(N,V));vec3 c=al*(E+dl);c+=mix(vec3(.55,.05,.035),vec3(.4),yarn)*pow(1.-nv,3.)*sh[0]*.9;o=vec4(air(c,vW),1.);}`,We=new fi,Pc=new fi,le=new P,$s=new P,ou=new P,hb=new P(0,1,0),Oi=new Kt,ub=new P(1,1,1),As=class{constructor(){this.p=new P,this.q=Array.from({length:21},()=>new fi)}copy(t){return this.p.copy(t.p),this.q.forEach((e,i)=>e.copy(t.q[i])),this}mix(t,e,i){if(e<=0)return this;this.p.lerp(t.p,e*(i?i[0]:1));for(let n=0;n<21;n++){let r=i?e*i[n]:e;r>0&&db(this.q[n],t.q[n],r)}return this}},db=(s,t,e)=>{let i=s.dot(t)<0?-e:e,n=1-e;s.set(s.x*n+t.x*i,s.y*n+t.y*i,s.z*n+t.z*i,s.w*n+t.w*i).normalize()},Lc=class{constructor(t,e){this.scene=t,this.world=e,this.holds=!1}async load(t){let e=await fetch("./assets/hero.bin"),i=await e.arrayBuffer();t?.(i.byteLength),await bn.ready;let n=new Uint8Array(await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),r=new DataView(n.buffer).getUint32(0,!0),o=this.h=JSON.parse(new TextDecoder().decode(n.subarray(4,4+r))),a=n.subarray(4+r),c=(g,x)=>{let m=new Uint8Array(o.n*x);return bn.decodeVertexBuffer(m,o.n,x,a.subarray(o.at[g*2],o.at[g*2]+o.at[g*2+1])),m},l=this.g=new Jt,h=g=>new Int16Array(c(g,8).buffer),u=g=>c(g,4);l.setAttribute("position",new Tt(h(0),4)),l.setAttribute("nr",new Tt(new Int8Array(u(1).buffer),4,!0)),l.setAttribute("col",new Tt(u(2),4,!0)),l.setAttribute("si",new Tt(u(3),4)),l.setAttribute("sw",new Tt(u(4),4,!0)),l.setAttribute("aux",new Tt(h(5),4));for(let g=0;g<4;g++)l.setAttribute("m"+g,new Tt(h(6+g),4));let f=new Uint8Array(o.t*12);bn.decodeIndexBuffer(f,o.t*3,4,a.subarray(o.at[20],o.at[20]+o.at[21])),l.setIndex(new Tt(new Uint32Array(f.buffer),1));let p=a.slice(o.at[22],o.at[22]+o.at[23]);this.mo=new Int16Array(p.buffer),this.J=o.J.map(g=>new P(...g)),this.B=this.J.map(()=>new Kt),this.W=this.J.map(()=>new P),this.id=Object.fromEntries(o.bones.map((g,x)=>[g,x])),this.sh=[0,1,2,3].map(()=>new P(.3,.15,.1)),this.probeReady=!1,this.u={...Xt,bone:{value:this.B},face:{value:new Yt},grip:{value:new at},sh:{value:this.sh},room:{value:1},hot:{value:0},gaze:{value:new at}},this.mesh=new zt(l,new Ti({glslVersion:Si,vertexShader:ab,fragmentShader:ob,uniforms:this.u,side:me})),this.mesh.frustumCulled=!1,this.mesh.name="hero",this.scene.add(this.mesh),this.pose=new As,this.a=new As,this.b=new As,this.old=new As,this.fade=0,this.key="",this.t=0,this.edge01=0,this.landT=9,this.landV=0,this.blinkT=2,this.fw=[0,0,0,0],this.want="smile",this.moodT=0,this.root=new Kt,this.upper=this.h.bones.map(g=>/pelvis|thigh|shin|foot|toe/.test(g)?0:1),this._cape()}sample(t,e,i){let n=this.h.clips[t],r=n.n;n.cycle?e=(e%r+r)%r:e=jt(e,0,r-1);let o=Math.floor(e),a=n.cycle?(o+1)%r:Math.min(o+1,r-1),c=e-o,l=(n.at+o)*87,h=(n.at+a)*87,u=this.mo;i.p.set(u[l]+(u[h]-u[l])*c,u[l+1]+(u[h+1]-u[l+1])*c,u[l+2]+(u[h+2]-u[l+2])*c).multiplyScalar(1/2e4);for(let f=0;f<21;f++){let p=l+3+f*4,g=h+3+f*4;i.q[f].set(u[p],u[p+1],u[p+2],u[p+3]),We.set(u[g],u[g+1],u[g+2],u[g+3]);let x=i.q[f].dot(We)<0?-1:1,m=i.q[f];m.set(m.x+(We.x*x-m.x)*c,m.y+(We.y*x-m.y)*c,m.z+(We.z*x-m.z)*c,m.w+(We.w*x-m.w)*c).normalize()}return i}loop(t,e,i){let n=this.h.clips[t],r=(n.n-1)/n.fps,o=e/r%2;return this.sample(t,(o<1?o:2-o)*(n.n-1),i)}play(t,e,i){return this.sample(t,e*this.h.clips[t].fps,i)}choose(t,e){let i=this.pose,n=Math.hypot(t.vx,t.vz),r=t.state,o=r,a=t.t;if(this.debug){let[l,h]=this.debug.split(":");this.sample(l,+h,i);return}let c=this.a;if(this.tip=0,r==="ground"){let l=t.phase,h=(x,m)=>{let d=this.h.clips[x];return this.sample(x,(l-d.ph)*d.n,m)},u=Math.sin(this.t*2.1);this.sample("idle",1,c),c.p.y+=.004*u;for(let[x,m]of[["chest",.02],["head",-.016],["uarmL",.02],["uarmR",.02]])We.setFromAxisAngle(le.set(1,0,0),m*u),c.q[this.id[x]].premultiply(We);if(n<.3&&t.t>5&&(this.loop("hips",t.t-5,this.b),c.mix(this.b,Ne(5,5.5,t.t))),n>.08){let x=Ne(.1,1.5,n),m=Ne(2.4,4.6,n);h("jog",this.b),c.mix(this.b,x),m>0&&(h("sprint",this.b),c.mix(this.b,m))}let f=Math.sin(this.t*13),p=n<.5&&t.go&&this.level&&!this.level.support(t.x+Math.sin(t.yaw)*.24,t.z-Math.cos(t.yaw)*.24,0,t.y+.3,t.y-.3)?1:0;this.edge01+=(p-this.edge01)*(1-Math.exp(-9*e));let g=.34*Ne(2.6,4.4,n)+.62*this.edge01;if(g>.01){this.sample("star",7+4*f,this.b);for(let x of["uarmL","farmL","uarmR","farmR"])this.id[x]!==void 0&&c.q[this.id[x]].slerp(this.b.q[this.id[x]],g);this.edge01>.02&&(We.setFromAxisAngle(le.set(1,0,0),this.edge01*(.16*Math.sin(this.t*6.5)+.06)),c.q[this.id.chest].premultiply(We),We.setFromAxisAngle(le.set(0,0,1),this.edge01*.1*Math.sin(this.t*4.1)),c.q[this.id.head].premultiply(We))}if(this.landT<.34){let x=Math.sin(Math.min(1,this.landT/.34)*Math.PI)*jt(this.landV/7,.15,.8)*(1-.6*Ne(1,4,n));this.sample("land",2+this.landT*26,this.b),c.mix(this.b,x)}}else if(r==="air"){let l=this.h.clips.jump,h=jt(.5-t.vy/10.4,0,1);t.gliding?(o="glide",this.sample("star",8+5*h+Math.sin(this.t*9)*1.1,c)):(o="air"+this.jumps%2,this.sample(this.jumps%2?"jump":"star",h*(l.n-1),c))}else if(r==="swing")this.loop("hang",this.t,c);else if(r==="mantle")this.sample("mantle",2+t.t/.34*14,c);else if(r==="topple")this.play("clock",t.t*.9,c);else if(r==="ride")t.hop>.02?(o="hop",this.sample("surfhop",4+t.hop*14,c)):this.loop("surf",t.t*.8,c);else if(r==="win")if(t.away){o="away",this.sample("fly",11+2.5*Math.sin(this.t*1.3),c);let l=.1*Math.sin(this.t*1.9);for(let[h,u]of[["thighL",l],["shinL",l*1.8],["thighR",-l],["shinR",-l*1.8]])We.setFromAxisAngle(le.set(1,0,0),u),c.q[this.id[h]].premultiply(We)}else this.play("fly",t.t*.8,c);else this.sample("star",6+3*Math.sin(this.t*14),c);o!==this.key&&(this.old.copy(i),this.fade=1,this.key=o,this.fadeT={mantle:.08,swing:.16,ride:.22,ground:.1,topple:.18}[o]||.12),this.fade=Math.max(0,this.fade-e/(this.fadeT||.12)),i.copy(c).mix(this.old,this.fade*this.fade*(3-2*this.fade)),this.old.mix(c,1-Math.exp(-6*e))}bones(t,e){let{pose:i,J:n,W:r,B:o}=this,a=this.h.par,c=t.state==="ride"?.035:0;le.copy(n[0]).add($s.set(0,0,0)),r[0].copy(i.p);for(let l=1;l<21;l++)le.copy(n[l]).sub(n[a[l]]).applyQuaternion(i.q[a[l]]),r[l].copy(r[a[l]]).add(le);if(Pc.setFromAxisAngle(hb,Math.PI-t.yaw),this.root.compose(le.set(t.x,t.y+c,t.z),Pc,ub),t.state==="swing"){let l=this.world.ring,h=(r[8].x+r[16].x)/2,u=(r[8].y+r[16].y)/2+.06,f=(r[8].z+r[16].z)/2;$s.set(t.x-l.x,Math.min(-.3,t.y-l.y),t.z-l.z).normalize(),We.setFromUnitVectors(ou.set(0,-1,0),$s),this.root.makeTranslation(l.x,l.y,l.z).multiply(Oi.makeRotationFromQuaternion(We)).multiply(Oi.makeRotationFromQuaternion(Pc)).multiply(Oi.makeTranslation(-h,-u,-f)),this.fade>0&&(this.root.elements[12]+=(t.x-this.root.elements[12])*0)}else{t.away&&this.root.multiply(Oi.makeTranslation(0,.6,0)).multiply(Oi.makeRotationX(.3)).multiply(Oi.makeTranslation(0,-.6,0));let l=t.state==="ride"?t.lean*.55:jt(-(this.turn||0)*.05,-.22,.22);Math.abs(l)>.002&&this.root.multiply(Oi.makeRotationAxis($s.set(0,0,1),-l))}for(let l=0;l<21;l++)Oi.makeRotationFromQuaternion(i.q[l]).setPosition(r[l]),o[l].multiplyMatrices(this.root,Oi).multiply(Oi.makeTranslation(-n[l].x,-n[l].y,-n[l].z))}mood(t,e){let i=this.fw,n="smile";this.moodT-=e,t.state==="dead"?n="fright":this.moodT>0?n=this.want:/mantle|topple/.test(t.state)?n="effort":(/swing|win/.test(t.state)||t.state==="ride"&&t.t>.5||t.state==="air"&&t.airT>.25)&&(n="joy"),this.blinkT-=e,this.blinkT<-.13&&(this.blinkT=1.5+3*Math.random());let r=[n==="joy",n==="fright",n==="effort",this.blinkT<0&&n!=="fright"];for(let a=0;a<4;a++)i[a]=de(i[a],r[a]?1:0,a===3?40:11,e);let o=Math.max(1,i[0]+i[1]+i[2]+i[3]);this.u.face.value.set(i[0]/o,i[1]/o,i[2]/o,i[3]/o),this.u.grip.value.x=de(this.u.grip.value.x,/swing|mantle/.test(t.state)?1:0,14,e),this.u.gaze.value.set(.18*Math.sin(this.t*.7),.05)}event(t,e,i){t==="land"&&(this.landT=0,this.landV=e.v),t==="traydown"&&(this.landT=0),t==="jump"&&(this.jumps=(this.jumps||0)+1),t==="warn"&&(this.want="fright",this.moodT=1.1),(t==="tray"||t==="swing")&&(this.want="joy",this.moodT=1.2)}respawn(){this.reset=!0,this.fade=0,this.key=""}update(t,e,i,n){this.level=i,this.t+=t,this.landT+=t,this.world.ring=i.ringPos(this.world.ring||{});let r=ci(e.yaw-(this.yaw0??e.yaw));this.yaw0=e.yaw,t&&(this.turn=de(this.turn||0,r/t,8,t)),this.choose(e,t),this.bones(e,t),this.mood(e,t);let o=e.state==="ride"||e.state==="win"?e.s:-1,a=e.away?this.world.end.sh:this.world.probes.at(e.x,e.y+.7,e.z,o),c=this.probeReady?1-Math.exp(-8*t):1;this.sh.forEach((h,u)=>h.lerp(a[u],c)),this.probeReady=!0,this.u.room.value=e.away||e.z>-9.4&&e.y>-.5?1:0,this.u.hot.value=de(this.u.hot.value,e.state==="dead"&&e.why==="lava"?1:0,e.state==="dead"?5:20,t||.001);let l=e.state!=="dead"||e.t<.7;this.mesh.visible=this.cape.visible=this.stitch.visible=l,this.dtc=(this.dtc||0)+t,this.dtc>.0055||this.reset?(this.drape(Math.min(this.dtc,.034),e),this.dtc=0):t>0&&this.carry(),this.hold(e,i)}hold(t,e){this.holds=!0;let i=this.world.tray;if(i.visible=!0,!t.hasTray){i.visible=e.tray,i.position.copy(this.world.trayHome),i.rotation.set(0,0,0);return}if(t.state==="ride")i.position.set(t.x,t.y-.012,t.z),i.rotation.set(-Math.PI/2,0,-t.yaw,"YXZ"),i.rotateY(-t.lean*.28),t.hop>0&&i.rotateX(-.25*Math.min(1,t.hop*6));else if(t.state==="win")i.position.set(t.x,t.y-.25-t.t*.6,t.z+t.t*1.2),i.rotation.set(-Math.PI/2+t.t*2,0,-t.yaw,"YXZ");else{let n=this.id.handL;le.copy(this.J[n]).applyMatrix4(this.B[n]);let r=Math.cos(t.yaw),o=Math.sin(t.yaw);i.position.set(le.x-r*.24,le.y-.2,le.z-o*.24),i.rotation.set(0,-t.yaw+Math.PI/2+.2,0,"YXZ")}}_cape(){let t=this.h.cape,e=this.nx=t.nx,i=this.ny=t.ny,n=e*i;this.cp=new Float32Array(n*3),this.co=new Float32Array(n*3),this.rest=t.p;let r=this.links=[],o=(b,y)=>Math.hypot(t.uv[b*2]-t.uv[y*2],t.uv[b*2+1]-t.uv[y*2+1]);for(let b=0;b<i;b++)for(let y=0;y<e;y++){let M=b*e+y;y<e-1&&r.push(M,M+1,o(M,M+1),1),b<i-1&&r.push(M,M+e,o(M,M+e),1),y<e-1&&b<i-1&&(r.push(M,M+e+1,o(M,M+e+1),.35),r.push(M+1,M+e,o(M+1,M+e),.35)),b<i-2&&r.push(M,M+2*e,o(M,M+2*e),.12),y<e-2&&r.push(M,M+2,o(M,M+2),.1)}this.reset=!0;let a=2,c=this.mx=(e-1)*a+1,l=this.my=(i-1)*a+1,h=[],u=new Float32Array(c*l*2);for(let b=0;b<l;b++)for(let y=0;y<c;y++){let M=Math.min(y>>1,e-2),w=Math.min(b>>1,i-2),A=y/2-M,U=b/2-w,_=(T,F,N)=>t.uv[(F*e+T)*2+N];for(let T=0;T<2;T++)u[(b*c+y)*2+T]=(_(M,w,T)*(1-A)+_(M+1,w,T)*A)*(1-U)+(_(M,w+1,T)*(1-A)+_(M+1,w+1,T)*A)*U;if(y<c-1&&b<l-1){let T=b*c+y;h.push(T,T+1,T+c+1,T,T+c+1,T+c)}}let f=this.cg=new Jt;f.setAttribute("position",new Tt(new Float32Array(c*l*3),3).setUsage(Ks)),f.setAttribute("normal",new Tt(new Float32Array(c*l*3),3).setUsage(Ks)),f.setAttribute("uv",new Tt(u,2)),f.setIndex(h);let p=b=>new Ti({glslVersion:Si,vertexShader:cb,fragmentShader:lb,side:me,uniforms:{...this.u,yarn:{value:b}}});this.cape=new zt(f,p(0)),this.cape.frustumCulled=!1,this.cape.name="cape",this.scene.add(this.cape);let g=this.edge=[];for(let b=1;b<l;b++)g.push([0,b,1,0]);for(let b=1;b<c-1;b++)g.push([b,l-1,0,-1]);for(let b=l-1;b>0;b--)g.push([c-1,b,-1,0]);let x=g.length,m=24,d=this.sg=new Jt;d.setAttribute("position",new Tt(new Float32Array(x*m*3),3).setUsage(Ks)),d.setAttribute("normal",new Tt(new Float32Array(x*m*3),3).setUsage(Ks)),d.setAttribute("uv",new Tt(new Float32Array(x*m*2).map(()=>Math.random()),2));let v=[];for(let b=0;b<x*6;b++){let y=b*4;v.push(y,y+1,y+2,y,y+2,y+3)}d.setIndex(v),this.stitch=new zt(d,p(1)),this.stitch.frustumCulled=!1,this.stitch.name="stitches",this.scene.add(this.stitch)}drape(t,e){let{cp:i,co:n,nx:r,ny:o,links:a,rest:c,id:l,B:h,J:u}=this,f=r*o,p=h[l.chest],g=u[l.chest],x=O=>le.copy(u[O]).applyMatrix4(h[O]).toArray(),m=[[x(l.pelvis),x(l.chest),.125],[x(l.chest),x(l.neck),.118],[x(l.thighL),x(l.shinL),.078],[x(l.thighR),x(l.shinR),.078],[x(l.shinL),x(l.footL),.062],[x(l.shinR),x(l.footR),.062],[x(l.uarmL),x(l.farmL),.056],[x(l.uarmR),x(l.farmR),.056],[x(l.clavL),x(l.uarmL),.07],[x(l.clavR),x(l.uarmR),.07]],d=le.set(0,.1,0).add(u[l.head]).applyMatrix4(h[l.head]).toArray();m.push([d,d,.15]);let v=[];for(let O=0;O<r;O++)le.set(c[O*3]+g.x,c[O*3+1]+g.y,c[O*3+2]+g.z).applyMatrix4(p),v.push(le.x,le.y,le.z);if(this.pin&&Math.hypot(v[0]-this.pin[0],v[1]-this.pin[1],v[2]-this.pin[2])>.45&&(this.reset=!0),this.reset){for(let O=0;O<f;O++)le.set(c[O*3]+g.x,c[O*3+1]+g.y,c[O*3+2]+g.z).applyMatrix4(p),le.toArray(i,O*3),le.toArray(n,O*3);this.reset=!1,this.pin=v.slice(),this.vx=this.vz=0}let b=e.away?-Math.sin(e.yaw)*3.4:0,y=e.away?Math.cos(e.yaw)*3.4:0,M=e.away?.9:(e.state==="ride"?-e.speed*.29:e.vy||0)*.8,w=(v[1]+v[(r>>1)*3+1])/2+.02,A=e.state==="ride"?e.y-.02:e.state==="ground"?e.y+.01:-99,U=t>.009?2:1,_=Math.max(t,.001)/U,T=Math.exp(-.6*_),F=this.t,N=e.state==="ride"?-e.speed*.29+(e.vhop||0):e.vy;for(let O=0;O<U;O++){let C=(O+1)/U;for(let D=r;D<f;D++){let L=D*3,k=i[L],q=i[L+1],j=i[L+2],Y=(k-n[L])/_,J=(q-n[L+1])/_,et=(j-n[L+2])/_,G=D%r,K=D/r|0,it=K*r+Math.max(G-1,0),ht=K*r+Math.min(G+1,r-1),lt=D-r,vt=Math.min(D+r,f-r+G),Rt=i[ht*3]-i[it*3],bt=i[ht*3+1]-i[it*3+1],qt=i[ht*3+2]-i[it*3+2],B=i[vt*3]-i[lt*3],Ee=i[vt*3+1]-i[lt*3+1],_t=i[vt*3+2]-i[lt*3+2],wt=bt*_t-qt*Ee,ft=qt*B-Rt*_t,te=Rt*Ee-bt*B,Pt=Math.hypot(wt,ft,te)||1;wt/=Pt,ft/=Pt,te/=Pt;let R=.35*Math.sin(F*5.3+K*.55+G*.4)+.25*Math.sin(F*8.9+G*.9),S=wt*R+b,V=.35+ft*R+M,Q=te*R+y,Z=S-Y,tt=V-J,mt=Q-et,rt=jt((Z*wt+tt*ft+mt*te)*6.5,-60,60),dt=.9;i[L]=k+(Y*T+(wt*rt+Z*dt)*_)*_,i[L+1]=q+(J*T+(ft*rt+tt*dt-8.6-(q>w&&!e.away?Math.min(60,(q-w)*260):0))*_)*_,i[L+2]=j+(et*T+(te*rt+mt*dt)*_)*_,n[L]=k,n[L+1]=q,n[L+2]=j}for(let D=0;D<r*3;D++)i[D]=this.pin[D]+(v[D]-this.pin[D])*C,n[D]=i[D];for(let D=0;D<7;D++){for(let L=0;L<a.length;L+=4){let k=a[L]*3,q=a[L+1]*3,j=a[L+2],Y=a[L+3],J=i[q]-i[k],et=i[q+1]-i[k+1],G=i[q+2]-i[k+2],K=Math.sqrt(J*J+et*et+G*G)||1e-6;if(Y<.2&&K>j*.9)continue;let it=k<r*3?0:1,ht=q<r*3?0:1;if(!(it+ht))continue;let lt=(K-j)/K/(it+ht)*Y;J*=lt,et*=lt,G*=lt,it&&(i[k]+=J,i[k+1]+=et,i[k+2]+=G),ht&&(i[q]-=J,i[q+1]-=et,i[q+2]-=G)}if(D%3===0||D===6)for(let L=r;L<f;L++){let k=L*3;for(let[q,j,Y]of m){let J=j[0]-q[0],et=j[1]-q[1],G=j[2]-q[2],K=jt(((i[k]-q[0])*J+(i[k+1]-q[1])*et+(i[k+2]-q[2])*G)/(J*J+et*et+G*G+1e-9),0,1),it=i[k]-q[0]-K*J,ht=i[k+1]-q[1]-K*et,lt=i[k+2]-q[2]-K*G,vt=it*it+ht*ht+lt*lt;if(vt<Y*Y){let Rt=Math.sqrt(vt)||1e-6,bt=Y/Rt-1;i[k]+=it*bt,i[k+1]+=ht*bt,i[k+2]+=lt*bt,n[k]+=(i[k]-n[k])*.3,n[k+1]+=(i[k+1]-n[k+1])*.1,n[k+2]+=(i[k+2]-n[k+2])*.3}}i[k+1]<A&&(i[k+1]=A)}}}this.pin=v,this.cape.position.set(0,0,0),this.stitch.position.set(0,0,0),this.mesh_()}carry(){let t=this.pin,e=(this.nx>>1)*3,i=this.rest,n=this.J[this.id.chest];le.set(i[e]+n.x,i[e+1]+n.y,i[e+2]+n.z).applyMatrix4(this.B[this.id.chest]),this.cape.position.set(le.x-t[e],le.y-t[e+1],le.z-t[e+2]),this.stitch.position.copy(this.cape.position)}mesh_(){let{cp:t,nx:e,ny:i,mx:n,my:r,cg:o}=this,a=o.attributes.position.array,c=o.attributes.normal.array,l=(N,O,C,D)=>.5625*(O+C)-.0625*(N+D),h=N=>jt(N,0,e-1),u=N=>jt(N,0,i-1);for(let N=0;N<i;N++)for(let O=0;O<e;O++){let C=(N*2*n+O*2)*3,D=(N*e+O)*3;for(let L=0;L<3;L++)a[C+L]=t[D+L],O<e-1&&(a[C+3+L]=l(t[(N*e+h(O-1))*3+L],t[D+L],t[D+3+L],t[(N*e+h(O+2))*3+L]))}for(let N=0;N<i-1;N++)for(let O=0;O<n*3;O++)a[(N*2+1)*n*3+O]=l(a[u(N-1)*2*n*3+O],a[N*2*n*3+O],a[(N+1)*2*n*3+O],a[u(N+2)*2*n*3+O]);for(let N=0;N<r;N++)for(let O=0;O<n;O++){let C=(N*n+Math.min(O+1,n-1))*3,D=(N*n+Math.max(O-1,0))*3,L=(Math.min(N+1,r-1)*n+O)*3,k=(Math.max(N-1,0)*n+O)*3,q=a[C]-a[D],j=a[C+1]-a[D+1],Y=a[C+2]-a[D+2],J=a[L]-a[k],et=a[L+1]-a[k+1],G=a[L+2]-a[k+2],K=j*G-Y*et,it=Y*J-q*G,ht=q*et-j*J,lt=Math.hypot(K,it,ht)||1,vt=(N*n+O)*3;c[vt]=K/lt,c[vt+1]=it/lt,c[vt+2]=ht/lt}o.attributes.position.needsUpdate=o.attributes.normal.needsUpdate=!0;let f=this.sg.attributes.position.array,p=this.sg.attributes.normal.array,g=this.edge,x=(N,O,C)=>C.fromArray(a,(O*n+N)*3),m=0,d=le,v=$s,b=ou,y=new P,M=new P,w=new P,A=.0032,U=(N,O,C)=>{M.copy(O).sub(N),w.crossVectors(M,C).setLength(A);for(let[D,L]of[[N,1],[O,1],[O,-1],[N,-1]])f[m]=D.x+w.x*L,f[m+1]=D.y+w.y*L,f[m+2]=D.z+w.z*L,p[m]=C.x,p[m+1]=C.y,p[m+2]=C.z,m+=3},_=new P,T=new P,F=new P;for(let N=0;N<g.length;N++){let[O,C,D,L]=g[N],k=g[Math.min(N+1,g.length-1)];x(O,C,d),x(jt(O+D,0,n-1),jt(C+L,0,r-1),v),x(k[0],k[1],b),y.fromArray(c,(C*n+O)*3),v.sub(d).setLength(.026);for(let q of[1,-1]){let j=y.clone().multiplyScalar(q);_.copy(d).addScaledVector(v,-.12).addScaledVector(j,.006),T.copy(d).add(v).addScaledVector(j,.006),U(_,T,j),F.copy(b).addScaledVector(v,-.12).addScaledVector(j,.005),U(_,F,j);let Y=j.clone().addScaledVector(v,-20).normalize();_.addScaledVector(j,-.012),U(_,F,Y)}}this.sg.attributes.position.needsUpdate=this.sg.attributes.normal.needsUpdate=!0}}});var fu={};ar(fu,{World:()=>Dc});var Ic,fb,pb,Dc,uu,du,pu=$e(()=>{mi();vn();tu();eu();iu();ei();kn();su();au();Ic=new P,fb=[[2.7,-2.3,2.9,.6],[-1.65,-4.4,3.7,1.9],[2.7,-6.2,3.3,2.6],[.55,-7,4.1,.9],[3.7,-3.9,4.7,3.4],[-2.2,-3,5.3,4.4],[2.6,-10.9,3.9,1.2]],pb=92e5,Dc=class{constructor(t){this.r=t,this.scene=new Ni,this.scene.matrixWorldAutoUpdate=!0,this.t=0}async load(t,e){let i=0,n=g=>{i+=g,t(Math.min(.92,.02+.9*i/pb))};t(.02,"Pouring the lava");let r=this.scene,o=this.lava=new Aa(this.r,r),a=Promise.resolve().then(()=>(hu(),lu)).catch(g=>(console.warn(g),null)),[c,l]=await Promise.all([Ac("./assets/rooms.bin",n),Ac("./assets/stairs.bin",n),o.load(n),Yh(this.r,19,e.level===0?512:1024,n)]);t(.9,"Lighting the candles"),o.build();let h=this.sets={...c.sets,...l.sets};this.probes=new Ta(c.head);for(let[g,x]of Object.entries(h)){let m=/tower|panes/.test(g),d=g==="hall";x.dress({room:m||d?0:1,pane:g==="panes",sway:g==="leaves"?.01:0,double:g==="leaves"||g==="garden"||g==="panes"}),r.add(x)}this.home={};for(let g of["sofa","table","chair"])this.home[g]=h[g].position.clone();this.rock={sofa:{x:0,z:0,vx:0,vz:0},table:{x:0,z:0,vx:0,vz:0},chair:{x:0,z:0,vx:0,vz:0}},this.spout=[],this.clock=new Be,this.clock.position.set(Ue.x-.24,0,Ue.z-.13),r.add(this.clock),h.clock.position.sub(this.clock.position),this.clock.add(h.clock);let u=h.tray.userData,f=this.trayHome=new P((u.lo[0]+u.hi[0])/2,(u.lo[1]+u.hi[1])/2,(u.lo[2]+u.hi[2])/2);this.tray=new Be,this.tray.position.copy(f),h.tray.position.copy(f).negate(),this.tray.add(h.tray),r.add(this.tray),this.rug=new La(r,o),await this.rug.load(n),this.fx=new Ca(r),this.burst=new Pa(r),nu(r,h),this.fx.candles([[-2.4,2.165,-.58,.07],...du.map(g=>[g[0],g[1]-.03,g[2],.1])]),this.start={sofa:h.sofa.position.clone(),chair:h.chair.position.clone(),table:h.table.position.clone(),clock:h.clock.position.clone()},this.end=new Zs(this);let p=await a;p&&(this.hero=new p.Hero(r,this),await this.hero.load(n))}quality(t){Xt.detail.value=t.detail}title(t,e,i,n){this.t+=t;let r=this.t*.11;e.position.set(1.7+Math.sin(r)*.45,1.65+.08*Math.sin(r*1.7),1.9),e.lookAt(-.25+.2*Math.sin(r*.8),1.15,-4.4),e.fov!==56&&(e.fov=56,e.updateProjectionMatrix())}update(t,e,i,n){let r=Xt.time.value+=t,o=this.sets;if(Xt.flick.value=.86+.1*Math.sin(r*9.1)+.07*Math.sin(r*17.3+1)+.05*Math.sin(r*31),n.far!==120&&(n.far=120,n.near=.06,n.updateProjectionMatrix()),this.fade=e.state==="win"?Zs.fade(e.t):0,e.state==="win"&&e.t>.7){let p=this.end.update(t,e,n);this._px(n),this.hero?.update(t,p,i,n),this.tray.visible=!1;return}this.end.on&&(this.end.stop(),this.shown?.forEach(p=>p.visible=!0));for(let p in this.home){let g=i.things[p],x=this.home[p],m=this.rock[p],d=e.on?.id===p&&e.state==="ground"?1:0,v=Math.min(t,.05),b=d*jt(e.z-g.z,-.8,.8)*.035,y=-d*jt(e.x-g.x,-.9,.9)*.035+(g.dy<-.1?(g.dy+.1)*.1:0);m.vx+=((b-m.x)*95-4.5*m.vx)*v,m.vz+=((y-m.z)*95-4.5*m.vz)*v,m.x=jt(m.x+m.vx*v,-.08,.08),m.z=jt(m.z+m.vz*v,-.08,.08),o[p].rotation.set(m.x,0,m.z),Ic.set(g.x-x.x,-x.y,g.z-x.z),o[p].position.copy(Ic).applyEuler(o[p].rotation).negate().add(Ic).add(x),o[p].position.y+=g.dy}fb.forEach((p,g)=>{let x=Math.floor((i.time+p[3])/p[2]);x>(this.spout[g]??x)&&n.position.y>-.6&&this.burst.fire(p[0],.05,p[1],34,.55,3.9),this.spout[g]=x}),this.clock.rotation.z=i.fall<0?0:Es(Math.min(i.fall,9)),this.clock.position.y=i.things.bridge.off?0:i.things.bridge.dy+.02;let a=i.ringPos(),c=a.x-Te.x,l=a.z-Te.z,h=Te.y-a.y;o.chandelier.rotation.set(-Math.atan2(l,h),0,Math.atan2(c,Math.hypot(h,l)),"XYZ"),this._near=e.state!=="swing"&&Math.hypot(n.position.x-a.x,n.position.y-a.y-.25,n.position.z-a.z)<1.25,this.rug.update(t,i.things.rug,e);let u=e.state==="ride"||e.state==="win",f=e.y<-.4||e.z<-12.6;Xt.tower.value=de(Xt.tower.value,f?1:0,3,t||0);for(let[p,g]of Object.entries(o))/^tower|panes/.test(p)&&(g.visible=n.position.z<-9.2||/tower[01]|panes/.test(p)),/^room|^garden|sofa|table|chair|leaves/.test(p)&&(g.visible=n.position.y>-1.2);o.chandelier.visible=!this._near,this.lava.meshes.lava.visible=n.position.y>-.6,this.lava.meshes.cascade.visible=n.position.z<1,this.lava.meshes.lake.visible=n.position.y<-3,this.fx.beams.visible=n.position.z>-11,this.fx.sky.visible=n.position.y>-1.5,Xt.hero.value.set(e.x,e.y,e.z),this._lamps(n.position.y>-.8&&n.position.z>-9.5,e,n),this._px(n),this.hero?.update(t,e,i,n),this.hero?.holds||(this.tray.visible=i.tray||e.hasTray,e.hasTray?u?(this.tray.position.set(e.x,e.y+.045+(e.hop||0),e.z),this.tray.rotation.set(-Math.PI/2,0,-e.yaw,"YXZ")):(this.tray.position.set(e.x-Math.sin(e.yaw)*.25,e.y+.6,e.z+Math.cos(e.yaw)*.25),this.tray.rotation.set(0,-e.yaw,0,"YXZ")):(this.tray.position.copy(this.trayHome),this.tray.rotation.set(0,0,0)))}_px(t){let e=this.r.getContext().drawingBufferHeight,i=(this.postH||e)/Math.tan(t.fov*Math.PI/360);this.fx.sm.uniforms.px.value=this.burst.m.uniforms.px.value=i}_lamps(t,e,i){let n=t?uu:du.map(a=>[...a,1.05,.46,.13,.06]).concat(uu.slice(3)),r=i.position,o=n.map(a=>[a,Math.min((a[0]-e.x)**2+(a[1]-e.y)**2+(a[2]-e.z)**2,1.6*((a[0]-r.x)**2+(a[1]-r.y)**2+(a[2]-r.z)**2))]).sort((a,c)=>a[1]-c[1]);for(let a=0;a<4;a++){let c=o[a][0],l=c[7]?Xt.flick.value:1,h=1;Xt.pl.value[a].set(c[0],c[1],c[2],c[6]),Xt.pc.value[a].set(c[3]*l*h,c[4]*l*h,c[5]*l*h).multiplyScalar(.1)}}event(t,e,i,n){this.hero?.event?.(t,e,i,n);let r=this.burst;if(t==="land"&&this.rock[e.id]){let o=this.rock[e.id],a=n.things[e.id],c=Math.min(1,e.v/5);o.vx+=(Math.sign(i.z-a.z)*.55+.2)*c,o.vz-=Math.sign(i.x-a.x)*.55*c}if(t==="bump"&&r.fire(i.x,i.y,i.z,40,1.5,2.6,.6),t==="die"&&r.fire(i.x,Math.max(i.y,i.state==="ride"?i.y:.06),i.z,70,1.3,3.2),t==="land"&&e.v>3&&!/clock|console/.test(e.id)&&r.fire(i.x,i.y+.02,i.z,14,1.4,1.2,.3),t==="crash")for(let o=0;o<7;o++)r.fire(2-o*.32,.08,-8.85+.25*(o%2?1:-1),26,1,3);(t==="ride"||t==="touch")&&r.fire(i.x,i.y,i.z,30,1.6,1.8,.6)}respawn(t,e){this.hero?.respawn?.(t)}restart(){this.hero?.respawn?.()}async warm(t,e){for(let i of this.scene.children)i.visible=!0;this.shown=this.scene.children.filter(i=>i!==this.end.group&&i!==this.end.sea),this.r.compileAsync&&await this.r.compileAsync(this.scene,t),e.render(this.scene,t),this.end.stop()}},uu=[[3.15,1.15,-8.84,3.4,1.6,.52,.12],[-2.45,.55,-.95,9,3.4,.9,.05,1],[-2.33,2.22,-.6,.9,.38,.11,.3,1],[1.42,2.62,-11.78,6,2.8,.9,.05]],du=[[-3.94,.98,-16.54],[-6.95,.11,-14.23],[-5.6,-4.92,-15.85],[-7.26,-5.87,-12.1],[-2.76,-4.27,-16.55],[-.47,1.81,-15.4],[-3.74,-1.54,-8.64],[-.62,-2.28,-9.65],[-5.13,-6.72,-9.06],[-.05,-7.97,-10.3],[1.42,2.75,-11.78]]});var mu={};ar(mu,{Sound:()=>Uc});var ki,$t,Uc,gu=$e(()=>{ki=s=>440*2**((s-69)/12),$t=(s,t)=>s+(t-s)*Math.random(),Uc=class{constructor(){this.muted=!1;try{this.muted=localStorage.getItem("lava-mute")==="1"}catch{}this.ready=!1,this.step=0,this.next=0,this.mode="title",this.foot=0,this.bub=0,this.crack=0,this.paused=!1}start(){this.ready||this._build(),this.c.state!=="running"&&this.c.resume(),this.paused=!1,this.step=0,this.next=this.c.currentTime+.12,this._ride(0),this.master.gain.setTargetAtTime(this.muted?0:.8,this.c.currentTime,.05)}pause(t){this.ready&&(this.paused=t,this.music.gain.setTargetAtTime(t?0:1,this.c.currentTime,.08),this.bed.gain.setTargetAtTime(t?.15:1,this.c.currentTime,.1),t?this._ride(0):this.next=this.c.currentTime+.1)}mute(){this.muted=!this.muted;try{localStorage.setItem("lava-mute",this.muted?"1":"0")}catch{}this.ready&&this.master.gain.setTargetAtTime(this.muted?0:.8,this.c.currentTime,.03)}_build(){let t=this.c=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"}),e=(d,v)=>{let b=t.createGain();return b.gain.value=d,b.connect(v),b},i=t.createDynamicsCompressor();i.threshold.value=-9,i.ratio.value=9,i.attack.value=.003,i.release.value=.16;let n=t.createWaveShaper(),r=new Float32Array(1025);for(let d=0;d<1025;d++){let v=d/512-1;r[d]=Math.tanh(v*1.5)/1.5*1.42}n.curve=r,i.connect(n),n.connect(t.destination),this.master=e(0,i),this.loud=e(1.9,this.master),this.music=e(1,this.loud),this.fx=e(.8,this.master),this.bed=e(1,this.master);let o=t.sampleRate,a=Math.floor(o*1.5),c=t.createBuffer(2,a,o);for(let d=0;d<2;d++){let v=c.getChannelData(d),b=0;for(let y=0;y<a;y++){let M=y/a;b+=(Math.random()*2-1-b)*(.34*(1-M)+.04),v[y]=b*(1-M)**3.2}}let l=t.createConvolver();l.buffer=c;let h=e(.5,this.master);l.connect(h),this.hall=e(.35,l);let u=t.sampleRate*3,f=this.dark=t.createBuffer(1,u,o),p=f.getChannelData(0),g=0,x=0;for(let d=0;d<u;d++)g+=(Math.random()*2-1-g)*.12,x+=(g-x)*.3,p[d]=x*3.4;for(let d=0;d<4e3;d++){let v=d/4e3;p[u-4e3+d]=p[u-4e3+d]*(1-v)+p[d]*v}let m=(d,v,b,y="lowpass")=>{let M=t.createBufferSource();M.buffer=f,M.loop=!0,M.loopStart=4e3/o;let w=t.createBiquadFilter();w.type=y,w.frequency.value=d,w.Q.value=v;let A=e(b,this.bed);return M.connect(w),w.connect(A),M.start(0,Math.random()*2),{s:M,b:w,v:A}};this.lava=m(110,.8,.16),this.wind=m(320,.9,0,"bandpass"),this.scrape=[m(410,9,0,"bandpass"),m(655,12,0,"bandpass"),m(980,14,0,"bandpass"),m(150,1,0)],this.ready=!0}_tone(t,e,{a:i=.004,d:n=.3,g:r=.2,type:o="sine",to:a=this.fx,end:c=t,cut:l=0,hall:h=.3,pan:u=0}={}){let f=this.c,p=f.createOscillator(),g=f.createGain();p.type=o,p.frequency.setValueAtTime(t,e),c!==t&&p.frequency.exponentialRampToValueAtTime(c,e+n),g.gain.setValueAtTime(0,e),g.gain.linearRampToValueAtTime(r,e+i),g.gain.exponentialRampToValueAtTime(4e-4,e+i+n);let x=p;if(l){let d=f.createBiquadFilter();d.type="lowpass",d.frequency.setValueAtTime(l,e),d.frequency.exponentialRampToValueAtTime(Math.max(120,l*.25),e+n),d.Q.value=1.5,p.connect(d),x=d}x.connect(g);let m=g;if(u&&(m=f.createStereoPanner(),m.pan.value=u,g.connect(m)),m.connect(a),h){let d=f.createGain();d.gain.value=h,m.connect(d),d.connect(this.hall)}p.start(e),p.stop(e+i+n+.05)}_puff(t,e,i,n,{type:r="lowpass",q:o=.8,end:a=e,a:c=.004}={}){let l=this.c,h=l.createBufferSource(),u=l.createBiquadFilter(),f=l.createGain();h.buffer=this.dark,h.loop=!0,u.type=r,u.Q.value=o,u.frequency.setValueAtTime(e,t),u.frequency.exponentialRampToValueAtTime(a,t+i),f.gain.setValueAtTime(0,t),f.gain.linearRampToValueAtTime(n,t+c),f.gain.exponentialRampToValueAtTime(4e-4,t+i),h.connect(u),u.connect(f),f.connect(this.fx),h.start(t,Math.random()*2),h.stop(t+i+.05)}_metal(t,e,i,n){for(let[r,o,a]of[[1,1,1],[1.52,.55,.8],[2.31,.42,.6],[2.96,.26,.45],[4.13,.16,.3],[5.42,.09,.2]])this._tone(e*r,t,{d:n*a,g:i*o,a:.002,hall:.5})}_wood(t,e,i){this._tone(e,t,{d:.09,g:i,end:e*.72,hall:.25}),this._tone(e*2.4,t,{d:.035,g:i*.35,hall:.1}),this._puff(t,700,.05,i*.8)}_ride(t){if(!this.ready)return;let e=this.c.currentTime;this.scrape.forEach((i,n)=>{i.v.gain.setTargetAtTime(t*[.13,.09,.05,.24][n],e,.05)})}event(t,e,i){if(!this.ready||this.paused)return;let n=this.c.currentTime+.005;if(t==="jump")this._puff(n,300,.22,.5,{type:"bandpass",end:760,a:.05}),this._tone(190,n,{d:.13,g:.1,end:330,type:"triangle"});else if(t==="land"){let r=Math.min(1,e.v/7);e.id==="rug"?(this._puff(n,190,.2,.9*r+.2),this._tone(82,n,{d:.16,g:.3*r+.06,end:48})):/sofa|chair/.test(e.id)?(this._puff(n,260,.18,.7*r+.2),this._tone(110,n,{d:.2,g:.25*r+.06,end:62}),this._tone($t(300,340),n+.03,{d:.16,g:.025,end:420,type:"triangle"})):(this._wood(n,165,.22+.3*r),this._tone(70,n,{d:.18,g:.3*r,end:44}))}else if(t==="swing"){this._metal(n,640,.06,.5);for(let r=0;r<9;r++)this._tone($t(1500,3100),n+$t(0,.45),{d:$t(.15,.5),g:$t(.012,.035),hall:.6,pan:$t(-.5,.5)});this._tone(240,n+.05,{d:.28,g:.035,end:310,type:"sawtooth",cut:900})}else if(t==="release"){this._puff(n,260,.3,.55,{type:"bandpass",end:820,a:.08});for(let r=0;r<5;r++)this._tone($t(1500,2800),n+$t(0,.4),{d:.3,g:.015,hall:.6})}else if(t==="grab")this._wood(n,230,.2),this._wood(n+.13,180,.22);else if(t==="topple"){for(let r=0;r<7;r++)this._tone(96+r*7,n+r*.13,{d:.12,g:.06,end:84+r*9,type:"sawtooth",cut:520});this._bell(n+.35,.18)}else if(t==="crash"){this._tone(74,n,{d:.7,g:.75,end:30}),this._puff(n,520,.5,1.6,{end:90});for(let r=0;r<6;r++)this._wood(n+$t(0,.32),$t(110,380),$t(.1,.35));this._bell(n+.03,.32);for(let r=0;r<8;r++)this._tone($t(900,2600),n+$t(.02,.5),{d:$t(.1,.4),g:$t(.01,.04),hall:.6})}else if(t==="tray")this._metal(n,410,.16,1.3);else if(t==="ride"||t==="traydown")this._metal(n,$t(300,340),.15,.6),this._tone(66,n,{d:.25,g:.4,end:38});else if(t==="hop")this._metal(n,520,.05,.35),this._puff(n,320,.2,.45,{type:"bandpass",end:800,a:.04});else if(t==="bump")this._metal(n,350,.18,.5),this._wood(n+.02,140,.4),this._tone(260,n+.03,{d:.25,g:.1,end:120,type:"triangle"});else if(t==="touch")this._metal(n,370,.1,.4);else if(t==="warn")this._tone(130,n,{d:.3,g:.06,end:104,type:"sawtooth",cut:620});else if(t==="die"){this.duck=n,this._tone(330,n,{d:.42,g:.22,end:70,type:"triangle"}),this._puff(n,900,.55,.9,{end:110});for(let r=0;r<5;r++)this._tone($t(170,300),n+.1+r*.09,{d:.1,g:.1,end:$t(420,700)})}else t==="respawn"?[62,69,74].forEach((r,o)=>this._pluck(ki(r),n+o*.07,.16)):t==="win"&&(this._ride(0),[62,66,69,74,78,81,86].forEach((r,o)=>{this._pluck(ki(r),n+o*.09,.22,.9),this._tone(ki(r+12),n+o*.09,{d:.9,g:.03,hall:.8})}),this._tone(ki(38),n+.6,{d:1.6,g:.14}),this.step=0,this.next=n+1.5)}_bell(t,e){for(let[i,n,r]of[[1,1,2.6],[2,.6,1.9],[2.76,.5,1.2],[5.4,.2,.5],[.5,.4,2.9]])this._tone(293*i,t,{d:r,g:e*n,a:.002,hall:.7})}_pluck(t,e,i,n=.34,r=0){this._tone(t,e,{d:n,g:i*.8,type:"triangle",a:.003,to:this.music,cut:Math.min(7e3,t*7),pan:r}),this._tone(t*2,e,{d:n*.35,g:i*.22,to:this.music,hall:.2,pan:r})}_bar(t,e,i){let n=this.mode,r=n==="ride",o=n==="win",a=t%16,c=Math.floor(t/16)%8,l=(o?[50,57,55,57,50,59,55,57]:[50,50,46,45,50,53,55,45])[c],h=o?[0,4,7,11,12,16]:[46,53,55].includes(l)&&l!==55?[0,4,7,12,16,19]:l===45?[0,4,7,10,12,16]:[0,3,7,12,15,19],u=this._pluck.bind(this),f=()=>$t(-.004,.004);if(o){if(a%2===0&&u(ki(l+12+h[[0,2,4,2,5,4,2,3][a/2]]),e+.01+f()/2,.1,.8,a%4?.3:-.3),a===0){this._tone(ki(l-12),e,{d:2.2,g:.07,a:.05,to:this.music});for(let d of[0,2,4])this._tone(ki(l+h[d]),e,{a:.5,d:2.4,g:.028,type:"sawtooth",cut:1100,to:this.music,hall:.7})}return}(r?[1,0,1,1,0,1,1,0,1,0,1,1,0,1,1,1]:[1,0,0,0,0,0,1,0,1,0,0,0,1,0,0,0])[a]&&this._tone(ki(l-12+(a===12&&!r?7:0)),e,{d:r?.16:.24,g:.13,type:"triangle",cut:900,to:this.music,hall:.1});let g=r?[0,2,3,2,4,3,2,3,0,2,3,4,5,4,3,2]:[0,-1,2,-1,3,-1,2,1,-1,2,-1,3,4,-1,2,-1],x=g[a];x>=0&&u(ki(l+12+h[x]),e+Math.abs(f()),a%4?.15:.21,r?.2:.26,a%2?.35:-.35);let m=r?{0:24,6:22,8:19,12:15,14:17}:{0:19,3:20,4:19,8:15,11:14,12:12};if(c%2===(r?0:1)&&m[a]!==void 0&&(this.step>32||r)){let d=ki(62+(m[a]-12)+0);this._tone(d*2,e,{a:.02,d:r?.22:.32,g:.13,type:"triangle",to:this.music,hall:.6}),this._tone(d*4,e,{a:.02,d:.16,g:.03,to:this.music,hall:.6})}(r?a%4===0||a===14:a===0||a===10)&&this._tone(r?92:78,e,{d:r?.16:.22,g:r?.2:.12,end:42,to:this.music,hall:.1}),r&&a%8===4&&this._wood(e,210,.16),!r&&(a===4||a===12)&&this._tone(620,e,{d:.035,g:.035,end:520,to:this.music,hall:.35})}update(t,e,i,n){if(!this.ready||this.paused)return;let r=this.c,o=r.currentTime,a=e.state==="ride",c=n==="win"?"win":a?"ride":"room";c!==this.mode&&(this.mode=c,c==="ride"&&(this.step=0,this.next=Math.max(o+.05,this.next)));let l=60/(c==="ride"?152:c==="win"?92:112)/4;for(this.next<o-.3&&(this.next=o+.05);this.next<o+.13;)this._bar(this.step,this.next,l),this.step++,this.next+=l;let h=Math.hypot(e.vx,e.vz);if(e.state==="ground"&&h>.5){let f=Math.floor(e.phase*2);if(f!==this.foot){this.foot=f;let p=/rug|sofa|chair/.test(e.on?.id||""),g=o+.004;p?this._puff(g,230,.09,.34):(this._tone($t(140,170),g,{d:.06,g:.12,end:95,hall:.2}),this._puff(g,420,.05,.22))}}this._ride(a&&!(e.hop>.02)?Math.min(1,e.speed/6)*.55:0),a&&this.scrape.forEach((f,p)=>f.b.frequency.setTargetAtTime([410,655,980,150][p]*(.82+e.speed*.05+.05*e.lean),o,.08));let u=e.state==="air"||e.state==="swing"?Math.min(1,Math.hypot(h,e.vy||0)/8)*.13:a?.07:n==="win"?.05:0;if(this.wind.v.gain.setTargetAtTime(u,o,.12),this.wind.b.frequency.setTargetAtTime(240+60*h,o,.15),(this.bub-=t)<0){this.bub=$t(.12,.75);let f=$t(70,190);this._tone(f,o+.01,{a:.015,d:$t(.06,.16),g:$t(.03,.1),end:f*$t(1.5,2.4),pan:$t(-.7,.7),hall:.25})}(this.crack-=t)<0&&(this.crack=$t(.08,.6),this._tone($t(500,1500),o+.01,{a:.001,d:.012,g:$t(.008,.03),pan:$t(-.6,.6),hall:.4}))}}});mi();ei();var ga=class{constructor(t){this.keys=new Set,this.x=0,this.y=0,this.jump=!1,this.pressed=!1,this.lookX=0,this.lookY=0,this.onAction=()=>{},this.device="keys",this.lookIdle=9,this._pad=!1,this._padBtn=[],this.enabled=!0,addEventListener("keydown",i=>{if(i.repeat){["Space","ArrowUp","ArrowDown"].includes(i.code)&&i.preventDefault();return}this.device="keys",this.keys.add(i.code),["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&i.preventDefault(),i.code==="Space"&&(this.pressed=!0),(i.code==="Space"||i.code==="Enter")&&this.onAction("confirm",i),i.code==="KeyR"&&this.onAction("restart"),(i.code==="Escape"||i.code==="KeyP")&&this.onAction("pause"),i.code==="KeyM"&&this.onAction("mute"),i.code==="KeyQ"&&this.onAction("quality"),i.code==="KeyF"&&this.onAction("fullscreen")}),addEventListener("keyup",i=>this.keys.delete(i.code)),addEventListener("blur",()=>{this.keys.clear(),this.onAction("blur")}),this.locked=()=>document.pointerLockElement===t;let e=!1;t.addEventListener("mousedown",()=>{if(this.wantLock?.())try{t.requestPointerLock()?.catch?.(()=>{})}catch{}e=!0}),addEventListener("mouseup",()=>{e=!1}),addEventListener("mousemove",i=>{if(!(this.locked()||e))return;let n=this.locked()?.0024:.005;this.lookX+=i.movementX*n,this.lookY+=i.movementY*n,this.lookIdle=0}),document.addEventListener("pointerlockchange",()=>{this.locked()||this.onAction("unlocked")})}poll(t){let e=c=>this.keys.has(c)?1:0,i=e("KeyD")+e("ArrowRight")-e("KeyA")-e("ArrowLeft"),n=e("KeyW")+e("ArrowUp")-e("KeyS")-e("ArrowDown"),r=!!e("Space");this.lookIdle+=t;let o=Math.hypot(i,n);o>1&&(i/=o,n/=o);let a=[...navigator.getGamepads?.()||[]].find(c=>c&&c.connected);if(a){let c=v=>Math.abs(v)<.16?0:(v-Math.sign(v)*.16)/.84,l=c(a.axes[0]||0),h=-c(a.axes[1]||0),u=v=>!!a.buttons[v]?.pressed,f=l||(u(15)?1:0)-(u(14)?1:0),p=h||(u(12)?1:0)-(u(13)?1:0);(f||p)&&(i=f,n=p,this.device="pad");let g=c(a.axes[2]||0),x=c(a.axes[3]||0);(g||x)&&(this.lookX+=g*Math.abs(g)*3.4*t,this.lookY+=x*Math.abs(x)*2.2*t,this.lookIdle=0,this.device="pad");let m=this._padBtn,d=v=>u(v)&&!m[v];d(0)&&(this.pressed=!0,this.device="pad",this.onAction("confirm")),d(9)&&this.onAction("pause"),(d(8)||d(3))&&this.onAction("restart"),r||=u(0),this._padBtn=a.buttons.map(v=>v.pressed)}if(this.bot){let c=this.bot;i=c.x,n=c.y,c.jump&&!this._botJump&&(this.pressed=!0),this._botJump=c.jump,r=c.jump}this.x=i,this.y=n,this.jump=r}takePress(){let t=this.pressed;return this.pressed=!1,t}takeLook(){let t=[this.lookX,this.lookY];return this.lookX=this.lookY=0,t}};kn();ei();kn();var j0={x:-.02,y:1.08,z:.3,yaw:0},_a=class{constructor(t){this.level=t,this.events=[],this.reset()}reset(){this.deaths=0,this.spawn()}say(t,e){this.events.push([t,e])}spawn(){let t=j0;this.level.reset(),Object.assign(this,{go:!1,bumps:0,hitOn:null,x:t.x,y:t.y,z:t.z,vx:0,vy:0,vz:0,yaw:t.yaw,state:"ground",t:0,on:null,coyote:0,buffer:0,gliding:!1,hasTray:!1,noGrab:0,lean:0,hop:0,vhop:0,s:0,lat:0,vlat:0,speed:0,landV:0,phase:0,airT:0,why:"",stun:0,sway:0,swung:!1})}set(t){this.state=t,this.t=0}die(t){this.state==="dead"||this.state==="win"||(this.deaths++,this.why=t,this.set("dead"),this.say("die",t))}launch(t){this.vy=t,this.airT=0,this.coyote=0,this.buffer=0,this.jumped=!0,this.set("air")}step(t,e,i){this.t+=t;let n=this.level;e.press?this.buffer=He.buffer:this.buffer=Math.max(0,this.buffer-t),this.noGrab=Math.max(0,this.noGrab-t),this.stun=Math.max(0,this.stun-t);let r=Math.cos(i),o=Math.sin(i),a=r*e.x+o*e.y,c=o*e.x-r*e.y,l=Math.min(1,Math.hypot(a,c));!this.go&&(l>.1||e.press)&&(this.go=n.live=!0),this[this.state](t,e,a,c,l,n)}steer(t,e,i,n,r,o){let a=e*He.run,c=i*He.run,l=a-this.vx,h=c-this.vz,u=Math.hypot(l,h),f=Math.min(1,r*t/Math.max(u,1e-6));this.vx+=l*f,this.vz+=h*f,n>.1&&(this.yaw+=ci(Math.atan2(e,-i)-this.yaw)*(1-Math.exp(-o*t)))}move(t){let e=this.level.slide(this,this.vx*t,this.vz*t,He.radius,this.state==="ground"?.16:.06);if(e){let i=this.vx*e.nx+this.vz*e.nz,n=e.q,r=n.top-this.y;if(this.state==="air"&&n.t&&i<-.15&&r>.06&&r<1&&this.vy<2.6){this.climb={x0:this.x,y0:this.y,z0:this.z,nx:e.nx,nz:e.nz,q:n,up:r},this.yaw=Math.atan2(-e.nx,e.nz),this.level.touch(n.t),this.set("mantle"),this.say("grab",n.t.id);return}i<0&&(this.vx-=i*e.nx,this.vz-=i*e.nz)}}ground(t,e,i,n,r,o){if(this.steer(t,i,n,r,r>.1?34:26,13),this.move(t),this.state!=="ground")return;let a=o.support(this.x,this.z,.1,this.y+.2,this.y-.14);if(a)this.y=a.top,this.on=a.t,this.coyote=He.coyote,o.touch(a.t),this.vy=0;else if(this.coyote-=t,this.vy=0,this.coyote<=0){this.on=null,this.airT=0,this.jumped=!1,this.set("air");return}if(this.on?.id==="console"&&o.tray&&this.t>.12&&(o.tray=!1,this.hasTray=!0,this.say("tray")),this.on?.id==="clock"&&o.fall<0&&o.things.clock.age>.4){o.fall=0,this.say("topple"),this.set("topple");return}this.phase+=Math.hypot(this.vx,this.vz)*t/(.58+.27*Math.hypot(this.vx,this.vz)),this.y<.02&&this.on&&this.die("lava"),this.buffer>0&&(this.on=null,this.launch(He.jump),this.say("jump"))}air(t,e,i,n,r,o){this.airT+=t,this.steer(t,i,n,r,r>.1?18:3.5,8),this.vy>1.6&&!e.jump&&this.jumped&&(this.vy=de(this.vy,1.2,16,t)),this.vy-=(this.vy>0?11:15.5)*t;let a=e.jump&&this.vy<0&&this.airT>.3;if(a&&!this.gliding&&this.say("glide"),this.gliding=a,a&&(this.vy=Math.max(this.vy,de(this.vy,-He.glide,14,t))),!this.jumped&&this.buffer>0&&this.airT<.1){this.launch(He.jump),this.say("jump");return}if(this.swung&&o.fall<0){let h=o.things.clock,u=h.x-this.x,f=h.z-this.z,p=Math.hypot(u,f)||1,g=Math.hypot(this.vx,this.vz);if(p<2.6&&p>.1&&(this.vx*u+this.vz*f)/p>g*.5){let x=1-Math.exp(-5*t),m=Math.max(g,2.2);this.vx+=(u/p*m-this.vx)*x,this.vz+=(f/p*m-this.vz)*x}}let c=this.y;if(this.y+=this.vy*t,this.move(t),this.state!=="air")return;if(this.noGrab<=0){let h=o.ringPos(),u=h.y-(this.y+He.reach);if(Math.hypot(h.x-this.x,h.z-this.z)<.62&&u>-.45&&u<.4){o.ring.vx=o.ring.vx*.3+this.vx*.55,o.ring.vz=o.ring.vz*.3+this.vz*.55,this.pull={x:this.x-h.x,y:this.y+He.reach-h.y,z:this.z-h.z},this.bx=-this.vx*.12,this.bz=-this.vz*.12,this.bvx=this.vx,this.bvz=this.vz,this.gliding=!1,this.swung=!0,this.set("swing"),this.say("swing");return}}if(this.vy<=0){let h=o.support(this.x,this.z,.13,c,this.y);if(h){this.y=h.top,this.landV=-this.vy,this.on=h.t,this.vy=0,this.coyote=He.coyote,this.gliding=!1,o.touch(h.t),h.t.press=Math.min(2.2,.5+this.landV*.25),this.swung=!1,this.set("ground"),this.say("land",{v:this.landV,id:h.t.id});return}}let l=o.lavaY(this.x,this.z);if(this.y<l+.05&&this.vy<=0)if(this.z<-12.2&&this.hasTray){let h=Math.atan2(-(this.z-xt.z),this.x-xt.x),u=Math.hypot(this.x-xt.x,this.z-xt.z);this.beginRide(this.z>xt.z?xt.z-this.z:h*xt.r,jt(this.z>xt.z?this.x-Qi:u-xt.r,...Ts)),this.say("ride")}else this.y<l-.04&&this.die("lava")}mantle(t,e,i,n,r,o){let c=this.climb,l=Math.min(1,this.t/.34),h=c.q,u=h.t.off?c.y0:c.y0+c.up;this.vx=this.vz=this.vy=0,o.touch(h.t),this.y=c.y0+(u-c.y0)*Ne(0,.75,l);let f=.3*Ne(.35,1,l);this.x=c.x0-c.nx*f,this.z=c.z0-c.nz*f,l>=1&&(this.coyote=He.coyote,this.set("ground"),this.on=h.t)}swing(t,e,i,n,r,o){let a=o.ring,c=o.ringPos(),l=9.8/2.35,h=.5*(a.vx*a.vx+a.vz*a.vz)+.5*l*(a.x*a.x+a.z*a.z);if(r>.1&&h<3.9){let d=a.vx*i+a.vz*n;a.vx+=i*(d>=-.05?4.6:1.4)*t,a.vz+=n*(d>=-.05?4.6:1.4)*t}let u=a.x*.62,f=a.z*.62;this.bvx+=((u-this.bx)*22-3*(this.bvx-a.vx*.5))*t,this.bvz+=((f-this.bz)*22-3*(this.bvz-a.vz*.5))*t,this.bx=jt(this.bx+this.bvx*t,-.9,.9),this.bz=jt(this.bz+this.bvz*t,-.9,.9);let p=Math.exp(-this.t*12),g=He.reach,x=Math.min(Math.hypot(this.bx,this.bz),.95),m=x>1e-5?x/Math.hypot(this.bx,this.bz):1;if(this.x=c.x+this.bx*m+this.pull.x*p,this.z=c.z+this.bz*m+this.pull.z*p,this.y=c.y-Math.sqrt(g*g-x*x)+this.pull.y*p,this.vx=a.vx,this.vz=a.vz,r>.1&&(this.yaw+=ci(Math.atan2(i,-n)-this.yaw)*(1-Math.exp(-6*t))),this.buffer>0&&this.t>.15){this.vx=a.vx*1.15+i*1.7,this.vz=a.vz*1.15+n*1.7;let d=Math.hypot(this.vx,this.vz),v=5.2;d>v&&(this.vx*=v/d,this.vz*=v/d),this.noGrab=.7,this.launch(4.6),this.say("jump"),this.say("release")}}topple(t,e,i,n,r,o){let a=o.fall,c=Es(a),l=Ue.h,u=Ue.x-.24-Math.sin(c)*(l-.05),f=Math.max(.41,Math.cos(c)*l+.24*Math.sin(c)),p=1-Math.exp(-14*t);if(this.vx=(u-this.x)*p/t,this.x+=(u-this.x)*p,this.y+=(f-this.y)*p,this.z+=(Ue.z-.1-this.z)*p,this.vz=this.vy=0,this.yaw+=ci(-Math.PI/2*.8-this.yaw)*(1-Math.exp(-7*t)),this.buffer>0&&a>va*.74){this.vx=jt(this.vx,-4,0)*.6+i*1.5,this.vz=n*2.4,this.launch(He.jump),this.say("jump");return}if(a>=va){this.vx=-1,this.y=.41;let g=o.things.bridge;this.on=g,o.touch(g),this.coyote=He.coyote,this.landV=5,this.set("ground")}}beginRide(t,e){this.s=t,this.lat=e;let i=Fi(t,e);this.from={x:this.x-i.x,y:this.y-i.y,z:this.z-i.z},this.vlat=0,this.hop=0,this.vhop=0,this.speed=Math.max(3,Math.hypot(this.vx,this.vz)),this.gliding=!1,this.set("ride")}ride(t,e){let i=5.4+1.5*Math.max(0,e.y)-1.9*Math.max(0,-e.y);this.speed+=jt(i-this.speed,-3*t,2.6*t);let n=this.s;this.s+=this.speed*t*xt.r/(xt.r+(this.s<Ve?this.lat:0));let r=this.hop>0?.55:1,o=this.s<Ve&&this.s>0?this.speed*this.speed*.018:0;this.vlat+=(e.x*2.8+o*.6-this.vlat)*9*r*t,this.lat+=this.vlat*t,this.scrape=0,this.lat<Ts[0]&&(this.lat=Ts[0],this.scrape=-1),this.lat>Ts[1]&&(this.lat=Ts[1],this.scrape=1),this.scrape&&(this.vlat*=-.25,this.speed=Math.max(3.2,this.speed-3.2*t)),this.buffer>0&&this.hop<=.01&&this.s<Ve+1&&(this.vhop=3.5,this.hop=.011,this.buffer=0,this.say("hop")),this.hop>0&&(this.vhop-=(e.jump&&this.vhop>0?9:13)*t,this.hop+=this.vhop*t,this.hop<=0&&(this.hop=0,this.vhop=0,this.say("traydown"))),this.lean=de(this.lean,-.55*e.x-.18*this.vlat,8,t),this.sway+=t;for(let u of gn)if(u!==this.hitOn&&n<u.s+.16&&this.s>u.s-.16&&Math.abs(this.lat-u.lat)<u.w+.13&&this.hop<u.h*.62){if(this.hitOn=u,++this.bumps>2){this.die("crash");return}this.speed=2.4,this.vhop=3.1,this.hop=Math.max(this.hop,.011),this.say("bump",this.bumps)}let a=Fi(this.s,this.lat),c=Math.exp(-this.t*9),l=this.s-Ve,h=.55*Ne(1.1,3,l);this.x=a.x+this.from.x*c,this.y=a.y+.05+this.hop+this.from.y*c+h,this.z=a.z+this.from.z*c,this.yaw+=ci(a.yaw-this.yaw)*(1-Math.exp(-16*t)),this.vx=Math.sin(a.yaw)*this.speed,this.vz=-Math.cos(a.yaw)*this.speed,l>3&&(this.vy=3.4,this.hop=0,this.set("win"),this.say("win"))}win(t){this.vy-=9*t,this.y+=this.vy*t,this.z-=6.5*t}dead(t){this.y-=.25*t}};ei();var K0=(s,t,e)=>s>Wt.x0+.28&&s<Wt.x1-.25&&t>.3&&t<4.3&&e>Wt.z0+.25&&e<Wt.z1-.25||s>-.5&&s<1.1&&t>.3&&t<3&&e>-10&&e<-8.7||s>-3.2&&s<4.3&&t>.3&&t<4.3&&e>-12.3&&e<-9.75||Math.hypot(s-xt.x,e-xt.z)<3.86&&Math.hypot(s-xt.x,e-xt.z)>.55&&t>xt.depth+.3&&t<4.3||s>Qi-.8&&s<Qi+.8&&t>xt.depth+.3&&t<xt.depth+2.9&&e>-16.6&&e<-12,ya=class{constructor(){this.reset({x:0,y:1.1,z:.3,yaw:0})}reset(t){this.yaw=t.yaw,this.pitch=.24,this.arm=2.6,this.fx=t.x,this.fy=t.y,this.fz=t.z,this.fov=60,this.free=1,this.kick=0,this.roll=0}update(t,e,i,n,r){let o=e.state==="ride",a=Math.hypot(e.vx,e.vz);if(this.yaw+=i[0],this.pitch=jt(this.pitch+i[1],-.25,.95),o||e.state==="win"){let U=n>.8?1:0;this.yaw+=ci(e.yaw+.1-this.yaw)*(1-Math.exp(-(U?5.5:1.5)*t)),this.pitch=de(this.pitch,.36,U*3,t)}else n>1.6&&e.state!=="topple"&&(a>1&&(this.yaw+=ci(e.yaw-this.yaw)*(1-Math.exp(-.9*Math.max(0,Math.cos(ci(e.yaw-this.yaw)*.5))*t))),this.pitch=de(this.pitch,.27,.8,t));let c=e.state==="swing",l=c?.55:0,h=e.x+(Te.x-e.x)*l,u=e.z+(Te.z-e.z)*l,f=e.y+(c?.7:0);this.fx=de(this.fx,h,o?22:13,t),this.fz=de(this.fz,u,o?22:13,t),this.fy=de(this.fy,f,e.state==="air"&&f>this.fy?5:o?16:9,t),this.arm=de(this.arm,c?3.1:o?2.75:2.55,3,t),this.fov=de(this.fov,o?62+2.4*Math.max(0,e.speed-3):58+a*.9,4,t),this.kick=de(this.kick,0,9,t),this.roll=de(this.roll,o?e.lean*.1:0,6,t);let p=Math.cos(this.pitch),g=Math.sin(this.yaw),x=Math.cos(this.yaw),m=this.fx,d=this.fy+1.02-this.kick,v=this.fz,b=-g*p*this.arm+x*.1,y=Math.sin(this.pitch)*this.arm+.16,M=x*p*this.arm+g*.1,w=1;for(let U=1;U<=24;U++)if(!K0(m+b*U/24,d+y*U/24,v+M*U/24)){w=Math.max(.16,(U-1)/24);break}this.free=w<this.free?de(this.free,w,24,t):de(this.free,w,3.5,t);let A=this.free;this.px=m+b*A,this.py=d+y*A,this.pz=v+M*A}apply(t){t.position.set(this.px,this.py,this.pz),t.rotation.set(-this.pitch,-this.yaw,-this.roll,"YXZ"),Math.abs(t.fov-this.fov)>.01&&(t.fov=this.fov,t.updateProjectionMatrix())}};mi();var Y0="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",Mc=(s,t)=>new ye({uniforms:Object.fromEntries(Object.entries(s).map(([e,i])=>[e,{value:i}])),vertexShader:Y0,fragmentShader:t,depthTest:!1,depthWrite:!1}),Ma=class{constructor(t){this.r=t,this.exposure=2.05,this.bloom=.13,this.warm=0,this.levels=6,this.samples=4,this.w=this.h=0,this.scene=new Ni,this.cam=new _s(-1,1,1,-1,0,1),this.quad=new zt(new ti(2,2)),this.quad.frustumCulled=!1,this.scene.add(this.quad),this.down=Mc({t:null,p:new at,th:0},"uniform sampler2D t;uniform vec2 p;uniform float th;varying vec2 u;vec3 s(float x,float y){vec3 c=min(texture2D(t,u+p*vec2(x,y)).rgb,vec3(9.));float l=max(c.r,max(c.g,c.b));return th>0.?c*max(l-th,0.)/max(l,1e-4):c;}void main(){gl_FragColor=vec4(s(0.,0.)*.25+(s(-1.,-1.)+s(1.,-1.)+s(-1.,1.)+s(1.,1.))*.125+(s(-2.,0.)+s(2.,0.)+s(0.,2.)+s(0.,-2.))*.0625,1.);}"),this.up=Mc({t:null,b:null,p:new at,w:.85},"uniform sampler2D t,b;uniform vec2 p;uniform float w;varying vec2 u;vec3 s(float x,float y){return texture2D(t,u+p*vec2(x,y)).rgb;}void main(){vec3 c=s(0.,0.)*4.+(s(1.,0.)+s(-1.,0.)+s(0.,1.)+s(0.,-1.))*2.+s(1.,1.)+s(-1.,1.)+s(1.,-1.)+s(-1.,-1.);gl_FragColor=vec4(texture2D(b,u).rgb+c/16.*w,1.);}"),this.grade=Mc({t:null,b:null,bl:0,ex:1,ct:1.36,sa:1.24,vg:.2,sd:0,asp:1,hot:0,fade:0,px:new at},`uniform sampler2D t,b;uniform float bl,ex,ct,sa,vg,sd,asp,hot,fade;uniform vec2 px;varying vec2 u;
      float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
      void main(){vec2 d=(u-.5)*vec2(asp,1.);vec3 c0=texture2D(t,u).rgb;
      vec3 x=(c0+texture2D(b,u).rgb*bl)*ex;float r=length(d);x*=1.-vg*smoothstep(.25,1.1,r);x+=hot*vec3(.95,.16,.02)*smoothstep(.25,.95,r);
      const mat3 A=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);const mat3 B=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);
      x=A*max(x,vec3(0.));x=clamp((log2(max(x,1e-10))+12.47393)/16.5,0.,1.);vec3 x2=x*x,x4=x2*x2;x=15.5*x4*x2-40.14*x4*x+31.96*x4-6.868*x2*x+.4298*x2+.1191*x-.00232;x=pow(clamp(x,0.,1.),vec3(ct));float l=dot(x,vec3(.2126,.7152,.0722));x=l+sa*(x-l);x=clamp(B*x,0.,1.);
      x*=1.-fade;x+=(h(gl_FragCoord.xy+sd)+h(gl_FragCoord.yx+sd*1.7+9.)-1.)*(.012*(1.-.6*l)+1./255.);gl_FragColor=vec4(x,1.);}`)}size(t,e,i=this.samples){if(t=Math.max(16,Math.round(t)),e=Math.max(16,Math.round(e)),t===this.w&&e===this.h&&i===this.samples&&this.f)return;this.w=t,this.h=e,this.samples=i,this.f?.dispose(),this.mip?.forEach(r=>r.forEach(o=>o.dispose()));let n={type:Nn,minFilter:Pe,magFilter:Pe,depthBuffer:!1};this.f=new Ze(t,e,{...n,depthBuffer:!0,samples:i}),this.mip=[];for(let r=1;r<=this.levels;r++){let o=Math.max(2,t>>r),a=Math.max(2,e>>r);this.mip.push([new Ze(o,a,n),new Ze(o,a,n)])}}_q(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}render(t,e){let i=this.r;i.setRenderTarget(this.f),i.clear(),i.render(t,e);let n=i.info.render.calls,r=i.info.render.triangles,o=this.down.uniforms,a=this.up.uniforms,c=this.grade.uniforms,l=this.mip.length,h=this.f;this.mip.forEach(([u],f)=>{o.t.value=h.texture,o.p.value.set(1/h.width,1/h.height),o.th.value=f?0:1.6,this._q(this.down,u),h=u});for(let u=l-2;u>=0;u--){let f=u===l-2?this.mip[u+1][0]:this.mip[u+1][1];a.t.value=f.texture,a.b.value=this.mip[u][0].texture,a.p.value.set(1/f.width,1/f.height),this._q(this.up,this.mip[u][1])}c.t.value=this.f.texture,c.b.value=this.mip[0][1].texture,c.bl.value=this.bloom,c.ex.value=this.exposure,c.asp.value=this.w/this.h,c.sd.value=performance.now()*.37%997,this._q(this.grade,null),this.calls=n,this.tris=r}};var wc=[{name:"low",px:1e6,samples:0,lava:384,detail:0},{name:"medium",px:15e5,samples:2,lava:512,detail:1},{name:"high",px:37e5,samples:4,lava:768,detail:1},{name:"ultra",px:84e5,over:1.5,samples:4,lava:1024,detail:1}],wa=class{constructor({renderer:t,post:e,fixed:i,onChange:n}){this.r=t,this.post=e,this.onChange=n,this.gl=t.getContext(),this.ext=this.gl.getExtension("EXT_disjoint_timer_query_webgl2"),this.pending=[],this.gpu=0,this.ms=16,this.cpu=0,this.wait=2.5,this.slow=this.fast=0,this.best=3,this.w=this.h=0;let r=wc.findIndex(a=>a.name===i);this.auto=r<0,this.level=r<0?1:r;let o=this.gl.getExtension("WEBGL_debug_renderer_info");this.card=o?this.gl.getParameter(o.UNMASKED_RENDERER_WEBGL):"",this.auto&&/RTX|RX [67]\d\d\d|Apple M[2-9]/i.test(this.card)&&(this.level=2),this.auto&&/Intel|Mali|Adreno|SwiftShader|llvmpipe|Basic Render/i.test(this.card)&&(this.level=0)}get q(){return wc[this.level]}get name(){return this.q.name+(this.auto?" (auto)":"")}next(){this.auto?(this.auto=!1,this.level=0):this.level===wc.length-1?(this.auto=!0,this.level=2,this.wait=2):this.level++,this.apply()}apply(){this.resize(this.w,this.h),this.onChange(this.q)}resize(t,e){this.w=t,this.h=e;let i=Math.min(devicePixelRatio||1,2),n=t*e*i*i,r=Math.min(this.q.over||1,Math.sqrt(this.q.px/n));this.r.setSize(Math.round(t*i),Math.round(e*i),!1),this.post.size(t*i*r,e*i*r,this.q.samples),this.scale=r}begin(t){t<.2&&(this.ms+=(t*1e3-this.ms)*.05),this.t0=performance.now();let e=this.gl;if(this.ext){for(;this.pending.length&&e.getQueryParameter(this.pending[0],e.QUERY_RESULT_AVAILABLE);){let r=this.pending.shift();if(!e.getParameter(this.ext.GPU_DISJOINT_EXT)){let o=e.getQueryParameter(r,e.QUERY_RESULT)/1e6;this.gpu+=(o-this.gpu)*(this.gpu?.06:1),this.log?.push(o)}e.deleteQuery(r)}this.pending.length<6&&(this.now=e.createQuery(),e.beginQuery(this.ext.TIME_ELAPSED_EXT,this.now))}if(!this.auto||(this.wait-=t,this.wait>0))return;let i=this.gpu?this.gpu>14||this.ms>24&&this.gpu>9:this.ms>19.5,n=this.gpu?this.gpu<6.2&&this.ms<18.5:this.ms<9;this.slow=i?this.slow+t:0,this.fast=n?this.fast+t:0,this.slow>1&&this.level>0?(this.best=--this.level,this.slow=this.fast=0,this.wait=2,this.apply()):this.fast>4&&this.level<Math.min(3,this.best)&&(this.level++,this.slow=this.fast=0,this.wait=2,this.apply())}end(){this.now&&(this.gl.endQuery(this.ext.TIME_ELAPSED_EXT),this.pending.push(this.now),this.now=null),this.cpu+=(performance.now()-this.t0-this.cpu)*.05}};ei();kn();var J0=[{id:"sofa",from:[-.15,.1],to:[-.25,-1.75]},{id:"rug",from:[.38,-3.55],to:[.92,-4.2]},{id:"table",from:[.5,-4.55],to:[-.58,-5.55]},{id:"chair",from:[-.76,-5.9],to:[Te.x,Te.z],swing:!0},{id:"bridge",from:[.42,-8.8],to:[.42,-10.85]},{id:"console",from:[.3,-11],to:[-.28,-13.2],wait:.5}],Sa=class{constructor(){this.x=this.y=0,this.jump=!1,this.last=null,this.mode=""}update(t,e,i){let n=0,r=0,o=!1,a=(h,u,f=1)=>{let p=Math.hypot(h-t.x,u-t.z)||1;return n=(h-t.x)/p*f,r=(u-t.z)/p*f,p};if(t.state==="ground"){let h=J0.find(u=>u.id===t.on?.id);if(h){this.st=h;let u=a(...h.from);u<.12&&(n*=.2,r*=.2),u<.14&&t.t>(h.wait||.12)&&(o=!0,a(...h.to))}else t.on?.id==="clock"&&(n=0,r=0)}else if(t.state==="air"){let h=this.st?.after||this.st?.to||[0,0],u=a(...h);u<.5&&(n*=u*2,r*=u*2);let f=h[0]-t.x-t.vx*.22,p=h[1]-t.z-t.vz*.22,g=Math.hypot(f,p);g>.05&&(n=f/g*Math.min(1,g*3),r=p/g*Math.min(1,g*3)),o=t.vy>0||u>1}else if(t.state==="swing"){let h=[2.33,-8.87],u=.865,f=-.5,p=e.ring.vx*u+e.ring.vz*f,g=e.ring.x*u+e.ring.z*f;n=u*Math.sign(p||1),r=f*Math.sign(p||1),g>.72&&p>.5&&(o=!0,n=u,r=f,this.st={after:h})}else if(t.state==="ride"){let h=0,u=!1,f=gn.find(g=>g.s>t.s-.3),p=0;return f&&f.s-t.s<4&&(f.w>.8?u=f.s-t.s<t.speed*.2:p=f.lat>0?-.45:.42),h=Math.max(-1,Math.min(1,(p-t.lat)*4-t.vlat*.4)),this.x=h,this.y=1,this.jump=u&&t.hop<=0,this}let c=Math.cos(i),l=Math.sin(i);return this.x=c*n+l*r,this.y=l*n-c*r,this.jump=o&&!(t.state==="ground"&&this.jump),this}};var re=s=>document.getElementById(s),Vn=new URLSearchParams(location.search),Na=document.body,Fa=re("view"),en=new Bs({canvas:Fa,antialias:!1,alpha:!1,stencil:!1,powerPreference:"high-performance"});en.setPixelRatio(1);en.toneMapping=Ii;en.outputColorSpace=wi;en.autoClear=!1;en.info.autoReset=!0;var Fe=new Je(60,1,.05,70),Gn=new Ma(en),fe=new ga(Fa),Ri=new xa,Qt=new _a(Ri),Ci=new ya,ii=Vn.has("bot")?new Sa:null;ii&&(fe.bot=ii);var Da=(s,t)=>{re("bar").firstElementChild.style.transform=`scaleX(${s})`,t&&(re("loadtext").textContent=t)},Le,Bi=null,tn=new wa({renderer:en,post:Gn,fixed:Vn.get("q"),onChange:s=>{Le?.quality?.(s),Hn()}}),Hn=()=>{re("q").textContent="Picture: "+tn.name,re("snd").textContent="Sound: "+(Bi?.muted?"off":"on")},he="title",li=0,Gc=0,Qs=null,ir=0,Rs="",Vc=0,yn=1;try{Qs=+localStorage.getItem("lava-best")||null}catch{}var nr=s=>{he=s;for(let t of["title","play","pause","win"])Na.classList.toggle("on-"+t,t===s);fe.enabled=s==="play",s==="play"&&document.activeElement?.blur?.()},_u=()=>{if(!ii)try{Fa.requestPointerLock()?.catch?.(()=>{})}catch{}};fe.wantLock=()=>he==="play"&&!ii;var mb=()=>{Qt.reset(),Ci.reset(Qt),li=0,tr=0,kc(),Le.restart?.(),yu(""),Rs=""},Wn=()=>{yn=he==="title"||he==="win"?1:yn+(Qt.go?1:0),!(!Le||Na.classList.contains("loading"))&&(mb(),nr("play"),fe.takePress(),Vc=performance.now(),_u(),Bi?.start())},Ua=()=>{he==="play"&&(nr("pause"),Hn(),document.pointerLockElement&&document.exitPointerLock(),Bi?.pause(!0))},Fc=()=>{nr("play"),fe.takePress(),Vc=performance.now(),_u(),Bi?.pause(!1)},gb=()=>{let s=Qs;if(!Qs||li<Qs){Qs=li;try{localStorage.setItem("lava-best",li.toFixed(2))}catch{}}re("wtime").textContent=li.toFixed(2)+" s",re("wbest").textContent=s?li<s?"new best, was "+s.toFixed(2):"best "+s.toFixed(2):"",re("wtries").textContent=yn===1?"On the first try.":"On try number "+yn+".",re("copy").textContent="Copy result",document.pointerLockElement&&document.exitPointerLock(),nr("win")},bb=async()=>{let s=/^https/.test(location.protocol)?" "+location.origin+location.pathname:"",t=`The Floor Is Lava, level 1: ${li.toFixed(2)} s, ${yn===1?"first try":yn+" tries"}. Can you beat it?${s}`,e=!1;try{await navigator.clipboard.writeText(t),e=!0}catch{let i=document.createElement("textarea");i.value=t,Na.append(i),i.select(),e=document.execCommand("copy"),i.remove()}re("copy").textContent=e?"Copied":t};re("play").onclick=Wn;re("again").onclick=Wn;re("again2").onclick=()=>{Bi?.pause(!1),Wn()};re("resume").onclick=Fc;re("copy").onclick=bb;re("q").onclick=()=>{tn.next(),Hn()};re("snd").onclick=()=>{Bi?.mute(),Hn()};fe.onAction=(s,t)=>{s==="confirm"&&t?.target?.closest?.("button")||(s==="confirm"&&(he==="title"||he==="win"&&Gc>.8?(t?.preventDefault?.(),Wn()):he==="pause"&&!t&&Fc()),s==="restart"&&(he==="play"||he==="win")&&Wn(),s==="pause"&&(he==="pause"?Fc():Ua()),s==="mute"&&(Bi?.mute(),Hn()),s==="quality"&&(tn.next(),Hn(),Mu("Picture: "+tn.name)),s==="fullscreen"&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{})),s==="blur"&&!ii&&!Vn.has("nopause")&&Ua(),s==="unlocked"&&performance.now()-Vc>400&&Ua())};var bu=new Set,zc=0,yu=s=>{s&&(re("hint").textContent=s),re("hint").classList.toggle("on",!!s)},Mu=(s,t=1.4)=>{re("note").textContent=s,re("note").classList.add("on"),zc=t},Nc=()=>fe.device==="pad"?"A":"Space";function wu(){let s=Qt,t="",e="";s.state==="ground"&&s.on?.id==="sofa"?(e="a",t=`Run and press ${Nc()} to jump. Hold it to glide.`):s.on?.id==="chair"&&s.state==="ground"?(e="b",t="Jump up to the ring of the chandelier"):s.state==="swing"?(e="c",t=`Swing towards the clock, then let go with ${Nc()}`):s.on?.id==="bridge"&&s.state==="ground"?(e="d",t="Through the arch, on to the little table"):s.on?.id==="console"&&s.hasTray&&s.state==="ground"?(e="e",t="Got the tray. Now jump on to the stairs!"):s.state==="ride"&&s.s<5&&(e="f",t=`Steer left and right, ${Nc()} to hop`),e&&e>Rs&&Rs&&bu.add(Rs),e&&(Rs=e),yu(bu.has(e)?"":t)}var xu=(s,t)=>{s==="bump"&&(Ci.kick=.2,Mu(t===1?"Bump!":"One more and you fly")),s==="die"&&(ir=t==="lava"?1:.35),s==="land"&&(Ci.kick=Math.min(.16,t.v*.016)),s==="crash"&&(Ci.kick=.22),s==="win"&&gb(),Le.event?.(s,t,Qt,Ri),Bi?.event(s,t,Qt)},tr=0,Oc=0,xb=0,Hc=["x","y","z","yaw","lean","hop"],er={},_n=Object.create(Qt),kc=()=>{for(let s of Hc)er[s]=Qt[s]};function Bc(s){kc(),Ri.update(s,Qt.events),ii&&(ii.update(Qt,Ri,Ci.yaw),fe.x=ii.x,fe.y=ii.y,ii.jump&&!fe._bj&&(fe.pressed=!0),fe._bj=ii.jump,fe.jump=ii.jump),Qt.step(s,{x:fe.x,y:fe.y,jump:fe.jump,press:fe.takePress()},Ci.yaw),Qt.go&&Qt.state!=="win"&&Qt.state!=="dead"&&(li+=s);for(let t of Qt.events.splice(0))xu(...t);Qt.state==="dead"&&Qt.t>.42&&(yn++,li=0,ir*=.2,Rs="",Qt.spawn(),kc(),Ci.reset(Qt),Le.respawn?.(Qt,Ri),xu("respawn"))}function Su(s,t){for(let e of Hc)_n[e]=e==="yaw"?er.yaw+ci(Qt.yaw-er.yaw)*t:er[e]+(Qt[e]-er[e])*t;he==="title"?Le.title?Le.title(s,Fe,_n,Ri):vb(s):(Ci.update(he==="pause"?0:s,_n,fe.takeLook(),fe.lookIdle,he),Ci.apply(Fe)),Le.update(he==="pause"?0:s,_n,Ri,Fe),ir=de(ir,0,4.2,s),Gn.grade.uniforms.hot.value=ir*.45,Gn.grade.uniforms.fade.value=Le.fade||0,re("heat").style.opacity=0,Gn.render(Le.scene,Fe)}var vu=0,vb=s=>{vu+=s*.12,Fe.position.set(2.2+Math.sin(vu)*.5,1.9,2),Fe.lookAt(-.4,1,-4),Fe.fov!==55&&(Fe.fov=55,Fe.updateProjectionMatrix())};function Tu(s){requestAnimationFrame(Tu);let t=Math.min((s-Oc)/1e3,.25),e=Math.min(t,.05);if(Oc=s,!window.__game.manual){if(Gc+=e,fe.poll(e),he==="win"&&fe.pressed&&fe.takePress(),he==="play"||he==="win"){for(tr+=e;tr>=Ys;)tr-=Ys,Bc(Ys);wu()}zc>0&&(zc-=e)<=0&&re("note").classList.remove("on"),he==="play"&&(re("time").textContent=li.toFixed(2)),tn.begin(t),Su(e,he==="pause"?1:tr/Ys),tn.end(),Bi?.update(e,_n,Ri,he),xb++}}var Eu=()=>{let s=innerWidth,t=innerHeight;!s||!t||(Fe.aspect=s/t,Fe.updateProjectionMatrix(),tn.resize(s,t))};addEventListener("resize",Eu);document.addEventListener("visibilitychange",()=>{document.hidden&&!Vn.has("nopause")&&Ua()});Fa.addEventListener("webglcontextlost",s=>{s.preventDefault(),re("loadtext").textContent="The graphics card took a break. Please reload."});window.__game={player:Qt,level:Ri,follow:Ci,camera:Fe,post:Gn,renderer:en,quality:tn,get mode(){return he},get time(){return li},get tries(){return yn},get world(){return Le},start:Wn,manual:Vn.has("manual"),run(s,t=60){for(let e=0,i=Math.round(s*t);e<i;e++)if(Gc+=1/t,ii||fe.poll(1/t),(he==="play"||he==="win")&&(Bc(1/120),Bc(1/120)),e<i-1){for(let n of Hc)_n[n]=Qt[n];Ci.update(1/t,_n,fe.takeLook(),fe.lookIdle,he),Le.update(1/t,_n,Ri,Fe)}return wu(),re("time").textContent=li.toFixed(2),Su(1/t,1),[he,Qt.state,+Qt.x.toFixed(2),+Qt.y.toFixed(2),+Qt.z.toFixed(2),+li.toFixed(2),Qt.deaths]}};try{if(nr("title"),Da(.02),Vn.has("grey")){let{GreyBox:s}=await Promise.resolve().then(()=>(jh(),Xh));Le=new s,Gn.exposure=3.6}else{let{World:s}=await Promise.resolve().then(()=>(pu(),fu));Le=new s(en),await Le.load(Da,tn)}if(!Vn.has("grey"))try{let{Sound:s}=await Promise.resolve().then(()=>(gu(),mu));Bi=new s}catch(s){console.warn("no sound",s)}Eu(),Hn(),Da(.97,"Warming up"),Fe.position.set(2.2,1.9,2),Fe.lookAt(-.4,1,-4),Le.update(1/60,Qt,Ri,Fe),Le.warm&&await Le.warm(Fe,Gn),Na.classList.remove("loading"),Da(1),Oc=performance.now(),requestAnimationFrame(Tu),ii&&Wn()}catch(s){console.error(s),re("loadtext").textContent="Could not start: "+s.message}

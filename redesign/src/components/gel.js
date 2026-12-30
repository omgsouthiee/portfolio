// Two passes: soft particles add up into a density map, then that map is shaded as one wet surface.
const POINT_V = "attribute vec2 p;uniform float s;void main(){gl_Position=vec4(p,0.,1.);gl_PointSize=s;}";
const POINT_F = "precision mediump float;void main(){vec2 d=gl_PointCoord*2.-1.;float f=max(0.,1.-dot(d,d));gl_FragColor=vec4(f*f*.05);}";
const QUAD_V = "attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}";
const GEL_F = `precision mediump float;varying vec2 v;uniform sampler2D t;uniform vec2 px;
float h(vec2 o){return texture2D(t,v+o*px).r;}
void main(){
  float d=h(vec2(0.)),a=smoothstep(.13,.2,d);
  if(a<=0.){discard;}
  vec3 n=normalize(vec3(h(vec2(-3,0))-h(vec2(3,0)),h(vec2(0,-3))-h(vec2(0,3)),.13));
  float spec=pow(max(dot(n,normalize(vec3(-.5,.7,.6))),0.),24.);
  float spec2=pow(max(dot(n,normalize(vec3(.8,-.2,.45))),0.),12.);
  float rim=pow(1.-n.z,2.);
  vec3 c=vec3(.012,.014,.022)+rim*vec3(.24,.36,.55)+spec*vec3(.95,.97,1.)+spec2*vec3(.25,.3,.5)+(1.-smoothstep(.15,.6,d))*vec3(.1,.17,.28);
  gl_FragColor=vec4(c*a,a);
}`;

export function createGel(canvas) {
  const gl = canvas.getContext("webgl");
  if (!gl) return null;
  const program = (vs, fs) => {
    const p = gl.createProgram();
    [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(([type, source]) => {
      const s = gl.createShader(type); gl.shaderSource(s, source); gl.compileShader(s); gl.attachShader(p, s);
    });
    gl.bindAttribLocation(p, 0, "p"); gl.linkProgram(p);
    return p;
  };
  const points = program(POINT_V, POINT_F), surface = program(QUAD_V, GEL_F);
  const pointBuffer = gl.createBuffer(), quad = gl.createBuffer(), texture = gl.createTexture(), target = gl.createFramebuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach((k) => gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE));
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.enableVertexAttribArray(0);
  let width = 0, height = 0;
  return (positions, pointSize, w, h) => {
    if (w !== width || h !== height) {
      width = canvas.width = w; height = canvas.height = h;
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.bindFramebuffer(gl.FRAMEBUFFER, target);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
    }
    gl.viewport(0, 0, w, h);
    gl.bindFramebuffer(gl.FRAMEBUFFER, target); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
    gl.useProgram(points); gl.uniform1f(gl.getUniformLocation(points, "s"), pointSize);
    gl.bindBuffer(gl.ARRAY_BUFFER, pointBuffer); gl.bufferData(gl.ARRAY_BUFFER, positions, gl.DYNAMIC_DRAW);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.drawArrays(gl.POINTS, 0, positions.length / 2);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.disable(gl.BLEND); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(surface); gl.uniform2f(gl.getUniformLocation(surface, "px"), 1 / w, 1 / h);
    gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}

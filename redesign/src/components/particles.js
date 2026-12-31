// All movement runs on the GPU, so tens of thousands of points stay cheap.
const VERTEX = `attribute vec3 a,b;attribute float seed;
uniform float time,clock,angle,size,dpr;uniform vec2 view,finger;varying float light;
void main(){
  float t=clamp((clock-fract(seed*7.31)*.45)/1.1,0.,1.),e=t*t*(3.-2.*t);
  vec3 p=mix(a,b,e);
  vec3 jitter=vec3(sin(seed*91.),sin(seed*57.),sin(seed*23.));
  p+=jitter*sin(3.14159*t)*.45*fract(seed*3.7);
  // A slight liquid drift: neighbouring dots move together.
  p.xy+=.011*vec2(sin(3.*p.y+time*1.3),sin(3.*p.x-time*1.1));p.z+=.02*sin(2.5*(p.x+p.y)+time);
  float x=p.x*cos(angle)-p.z*sin(angle),z=p.x*sin(angle)+p.z*cos(angle),s=3.2/(3.2+z);
  vec2 q=vec2(view.x*.5+x*size*s,view.y*.46+p.y*size*s);
  vec2 d=finger-q;q+=d*exp(-dot(d,d)/(size*size*.25))*fract(seed*5.3);
  gl_Position=vec4(q.x/view.x*2.-1.,1.-q.y/view.y*2.,0.,1.);
  gl_PointSize=(.8+fract(seed*11.)*1.1)*s*dpr;
  light=clamp(.6-z*.4,.15,1.);
}`;
const FRAGMENT = "precision mediump float;varying float light;void main(){gl_FragColor=vec4(0.,0.,0.,light*.9);}";

export function createParticles(canvas, count) {
  const gl = canvas.getContext("webgl");
  if (!gl) return null;
  const program = gl.createProgram();
  [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]].forEach(([type, source]) => {
    const shader = gl.createShader(type); gl.shaderSource(shader, source); gl.compileShader(shader); gl.attachShader(program, shader);
  });
  gl.linkProgram(program); gl.useProgram(program);
  const attribute = (name, width, values) => {
    const buffer = gl.createBuffer(), at = gl.getAttribLocation(program, name);
    const upload = (data) => { gl.bindBuffer(gl.ARRAY_BUFFER, buffer); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); };
    upload(values); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, width, gl.FLOAT, false, 0, 0);
    return upload;
  };
  const from = attribute("a", 3, new Float32Array(count * 3)), to = attribute("b", 3, new Float32Array(count * 3));
  attribute("seed", 1, Float32Array.from({ length: count }, Math.random));
  const u = Object.fromEntries(["time", "clock", "angle", "size", "dpr", "view", "finger"].map((n) => [n, gl.getUniformLocation(program, n)]));
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  return {
    morph(a, b) { from(a); to(b); },
    draw({ time, clock, angle, size, finger }) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2), w = canvas.clientWidth, h = canvas.clientHeight;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); }
      gl.viewport(0, 0, canvas.width, canvas.height); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(u.time, time); gl.uniform1f(u.clock, clock); gl.uniform1f(u.angle, angle); gl.uniform1f(u.size, size); gl.uniform1f(u.dpr, dpr);
      gl.uniform2f(u.view, w, h); gl.uniform2f(u.finger, finger ? finger.x : -1e5, finger ? finger.y : -1e5);
      gl.drawArrays(gl.POINTS, 0, count);
    }
  };
}

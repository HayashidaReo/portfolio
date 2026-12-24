varying vec2 vUv;
uniform float time;
uniform float lean;

// Advected turbulence: short waves travel with the large rolling folds.
float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx)*.1031);
  p3 += dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
float noise(vec2 p) {
  vec2 i=floor(p), f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
             mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
float swirl(vec2 p){
  float n=0.;
  float amp=.55;
  for(int i=0;i<5;i++){
    n+=amp*(noise(p)-.5);
    p=mat2(1.91,.75,-.75,1.91)*p+3.17;
    amp*=.52;
  }
  return n;
}
void main(){
  vec2 p=vUv-vec2(.50,.15);
  float y=max(0.,p.y);
  float t=time*.38;
  float x=p.x-lean*y*y*.14;
  float bend=swirl(vec2(y*3.2-t,.28*t+7.))*.52*y;
  vec2 flow=vec2((x-bend)*5.,y*3.6-t);
  float a=swirl(flow+vec2(t*.09,0.));
  float b=swirl(flow*1.8+vec2(4.*a,t*.65));
  float w=x-bend+(a*.33+b*.115)*(.27+y);
  float h=y+.17*a+.12*b;
  float base=smoothstep(-.018,.05,p.y-2.45*w*w-.009*a);
  float heat=0.;
  // Thin hot edges around each tongue, tapering into a common base.
  for(int i=0;i<5;i++){
    float k=float(i)-2.;
    float life=.72-.144*abs(k)+.058*sin(t*2.+k*4.);
    float rise=clamp(h/life,0.,1.);
    float center=k*(.037+y*.047)+sin(k*3.7+y*12.-t*1.7)*y*.046;
    float radius=(.054+.025*sin(9.*y+k))*(1.-rise);
    float d=abs(w-center+b*.023*k)-radius;
    float edge=exp(-abs(d)*175.);
    float body=1.-smoothstep(-.009,.009,d);
    heat+=(.67*edge+.26*body+.14*exp(-abs(d)*45.))*(1.-smoothstep(.33,1.,rise));
  }
  heat=base*(heat+1.1*exp(-55.*w*w-9.*y));
  vec3 glow=vec3(.35,.096,.012)*exp(-length(p*vec2(5.,3.4)-vec2(0.,.6))*1.55);
  glow+=vec3(.55,.15,.01)*exp(-length(p*vec2(7.,72.)));
  vec3 color=vec3(1.-exp(-heat*4.),1.-exp(-heat*1.05),1.-exp(-heat*heat*.25));
  float fade=1.-smoothstep(.33,.5,max(abs(vUv.x-.5),abs(vUv.y-.5)));
  gl_FragColor=vec4(vec3(12./255.)+(color+glow)*fade,1.);
}

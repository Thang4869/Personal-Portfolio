precision highp float;
uniform vec2 uResolution; uniform float uTime; uniform vec2 uPointer; varying vec2 vUv;
float hash21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(hash21(i),hash21(i+vec2(1.,0.)),f.x),mix(hash21(i+vec2(0.,1.)),hash21(i+1.),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=noise(p)*a;p=mat2(1.6,-1.2,1.2,1.6)*p+17.1;a*=.5;}return v;}
vec3 stars(vec2 p){vec3 c=vec3(0.);for(int i=0;i<3;i++){float s=95.+float(i)*85.;vec2 cell=floor(p*s),f=fract(p*s)-.5;float rnd=hash21(cell+float(i)*71.);vec2 offset=vec2(hash21(cell),hash21(cell+2.))-.5;float d=length(f-offset*.7);float star=(1.-smoothstep(.002,.027,d))*step(.986-float(i)*.004,rnd);c+=mix(vec3(.55,.68,.9),vec3(1.,.73,.48),hash21(cell+4.1))*star*(.55+.45*sin(uTime*.7+rnd*30.));}return c;}
void main(){
 vec2 p=(vUv-.5)*vec2(uResolution.x/uResolution.y,1.);vec2 q=p-vec2(0.,.035)-uPointer*vec2(.025,.018);float r=length(q),a=atan(q.y,q.x);
 float bend=.075/max(r,.075);vec2 lens=q+normalize(q+.00001)*bend*exp(-r*2.2);
 float n=fbm(lens*3.+vec2(uTime*.006,0.));vec3 col=vec3(.006,.012,.022)+vec3(.025,.045,.075)*smoothstep(.42,.88,n)+stars(lens+.5);
 vec3 gold=mix(vec3(1.,.42,.12),vec3(1.,.88,.63),smoothstep(-.18,.22,q.y));
 float ringPulse=.96+.04*sin(uTime*1.35+sin(a*3.)*.7);
 col+=gold*(exp(-pow((r-.255)*145.,2.))*1.9*ringPulse+exp(-pow((r-.27)*17.,2.))*.22);
 float dy=q.y*2.65,dr=length(vec2(q.x,dy)),da=atan(dy,q.x);
 float orbital=da*3.-log(max(dr,.001))*5.2-uTime*.52;
 vec2 flow=vec2(da*4.2+uTime*.12,dr*18.-orbital*.2-uTime*.16);
 float turbulence=fbm(flow)+.16*fbm(flow*2.1+vec2(8.3,-uTime*.09));
 float filaments=.5+.5*sin(orbital+turbulence*6.+sin(da*5.-uTime*.2)*.7);
 float innerWake=smoothstep(.25,.34,dr)*(1.-smoothstep(.78,.98,dr));
 float density=innerWake*(.18+.82*turbulence)*(.28+.72*filaments);
 float fade=exp(-abs(q.y)*7.5),disk=density*fade,beam=.55+.9*smoothstep(-.42,.58,q.y);
 vec3 hot=mix(vec3(.78,.075,.018),vec3(1.,.77,.36),smoothstep(.3,.76,turbulence));
 hot=mix(hot,vec3(.62,.78,1.),smoothstep(.72,.98,turbulence)*.42);
 float shear=.72+.28*sin(da*2.-uTime*.8+dr*9.);
 col+=hot*disk*beam*1.85*shear+vec3(1.,.36,.12)*exp(-pow((dr-.34)*15.,2.))*fade*.35;
 float glow=exp(-pow((r-.218)*75.,2.));float horizon=1.-smoothstep(.218,.226,r);
 col*=1.-horizon;col+=gold*glow*(.18+.035*sin(uTime*1.8+a*2.));
 col*=(1.-smoothstep(.35,1.45,length(p)));col=pow(max(col,0.),vec3(.92));gl_FragColor=vec4(col,1.);
}

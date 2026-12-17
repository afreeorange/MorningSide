#version 300 es
precision highp float;
in vec2 uv;
flat in float lamp;
uniform float lamplight,quiet;
out vec4 col;
void main(){
 float r=length(uv);
 float a=exp(-8.*r*r)*.265+exp(-37.*r*r)*.34;
 if(lamp<0.)a*=.52;
 if(lamp>0.)a=.193*exp(-3.46*r*r)*smoothstep(.18+.21*quiet,.43+.21*quiet,lamp-1.);
 col=vec4(vec3(1.,.56,.191)*a*lamplight,0.);
}
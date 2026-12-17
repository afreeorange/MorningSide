#version 300 es
precision highp float;
in float intensity;
uniform float power;
out vec4 colour;
void main(){
 vec2 xy=2.*gl_PointCoord-1.;
 float r=dot(xy,xy);
 float core=exp(-23.*r);
 colour=vec4(power*intensity*(vec3(1.79,1.76,1.63)*core+vec3(.448,.384,.306)*exp(-4.2*r)),0.);
}
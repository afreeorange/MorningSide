#version 300 es
layout(location=0) in vec4 bulb;
uniform mat4 vp;
uniform float pixels;
out float intensity;
void main(){
 gl_Position=vp*vec4(bulb.xyz,1.);
 float size=.164*pixels/max(.02,gl_Position.w);
 gl_PointSize=clamp(size,2.1,42.);
 intensity=bulb.w*min(1.,size*size*.21);
}
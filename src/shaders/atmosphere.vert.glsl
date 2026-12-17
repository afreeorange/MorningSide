#version 300 es
layout(location=0) in vec4 mote;
uniform mat4 vp;
uniform float pixels;
out float kind,opacity;
void main(){
 gl_Position=vp*vec4(mote.xyz,1.);
 kind=mote.w;float z=gl_Position.w;
 float d=kind<0.?(-kind):kind>1.?.275:.073;
 gl_PointSize=clamp(d*pixels/max(z,1.),1.6,82.);
 opacity=kind<0.?(.21*(1.-smoothstep(.085,.44,d))):(.64*smoothstep(1.6,4.,z)*(1.-smoothstep(20.,54.,z)));
}
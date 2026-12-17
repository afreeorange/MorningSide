#version 300 es
layout(location=0) in vec3 pos;
layout(location=1) in vec3 corner;
uniform vec3 eye;
uniform mat4 vp;
uniform mat3 axes;
out vec2 uv;
flat out float lamp;
void main(){
 uv=corner.xy;
 lamp=corner.z;
 gl_Position=vp*vec4(lamp>0.?pos:pos+axes*vec3(uv*2.31*(lamp<0.?-lamp:1.),-.46*(lamp<0.?-lamp:1.)),1.);
}
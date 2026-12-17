#version 300 es
precision highp float;
in float kind,opacity;
out vec4 result;
void main(){
 vec2 uv=gl_PointCoord*2.-1.;
 if(kind>1.)uv.x=(uv.x+.192*uv.y)*13.;
 float alpha=kind<0.?exp(-3.82*dot(uv,uv)):1.-smoothstep(.18,1.,dot(uv,uv));
 result=vec4(vec3(.93,.962,1.),alpha*opacity*(kind>1.?.49:1.));
}
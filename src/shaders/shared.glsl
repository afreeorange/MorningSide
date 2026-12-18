#version 300 es
precision highp float;
uniform vec3 sun,eye;
uniform vec4 surfaceStyle; // softness, film grain, joint contrast, foliage detail
uniform vec4 lightStyle;   // shadow radius, sky fill, warmth, haze density
uniform float dusk,time,night,lamplight,quiet,plan;
uniform vec3 climate;uniform float detail;
uniform highp int season;
out vec4 outColor;
float hash(vec2 p){
 vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);
}
float noise(vec2 p){
 vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);
 return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);
}
vec3 finish(vec3 c){
 // Warm the sunlit midtones while keeping the blue hour and highlights intact.
 vec3 mid=clamp(c,0.,1.);
 c+=lightStyle.z*(1.-night)*vec3(.15,.045,-.105)*mid*(1.-mid);
 return (c-.5)*.985+vec3(.524,.516,.519)+surfaceStyle.y*.019*(hash(gl_FragCoord.xy)-.5);
}
vec3 haze(){return mix(mix(season==3?vec3(.94,.94,1.):season==0?vec3(1.,.906,.9):vec3(1.,.928,.833),vec3(1.,.638,.52),dusk),vec3(.18,.236,.393),night);}

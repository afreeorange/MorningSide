
uniform mat3 axes, equatorial;
uniform highp samplerCube starMap;
uniform vec3 moon, sunlight;
uniform float moonRadius;
in vec2 uv;
void main(){
 vec3 v=normalize(axes*vec3(uv,1.));
 float y=max(.001,v.y),a=pow(clamp(y*1.41,0.,1.),.62);
 vec3 zenith=season==3?vec3(.454,.62,.793):season==0?vec3(.358,.711,.89):season==1?vec3(.168,.603,.92):vec3(.335,.616,.823);
 vec3 sky=mix(haze(),mix(zenith,vec3(.34,.36,.652),dusk),a);
 sky=mix(sky,mix(vec3(.226,.265,.419),vec3(.013,.028,.094),pow(a,.61)),night);
 vec2 q=v.xz/(y+.065)*1.35+vec2(time*.012,0.);
 float clouds=.51*noise(q)+.25*noise(q*2.06)+.14*noise(q*4.13)+.07*noise(q*8.3)+.035*noise(q*17.);
 vec3 cream=mix(vec3(1.,.981,.929),vec3(1.,.78,.652),dusk);
 sky=mix(sky,mix(cream,vec3(.17,.196,.321),night),smoothstep(.48,.71,clouds)*(.55+.43*climate.z)*smoothstep(.015,.21,y));
 sky+=pow(max(0.,dot(v,sun)),7.)*vec3(.41,.29,.15)*(1.-night);
 // Orient the catalog in the same world frame as the camera and reflections.
 float clearSky=1.-smoothstep(.47,.72,clouds);
 vec3 delta=v-moon;
 float pixel=max(length(dFdx(v)),length(dFdy(v)));
 // Enlarge the disc slightly so the terminator survives small phone viewports.
 float radius=moonRadius*1.65;
 float distanceToMoon=length(delta);
 float disc=1.-smoothstep(radius-.5*pixel,radius+.5*pixel,distanceToMoon);
 float phase=clamp(.5-.5*dot(moon,sunlight),0.,1.);
 if(night>.01){
  vec3 stars=texture(starMap,v*equatorial).rgb;
  float visibility=smoothstep(.04,.42,y)*(1.-.25*phase*max(0.,moon.y));
  sky+=stars*night*clearSky*visibility*(1.-disc);
 }
 float moonVisibility=clearSky*smoothstep(0.,.065,v.y);
 if(distanceToMoon<radius+pixel){
  vec3 tangent=(delta-moon*dot(delta,moon))/radius;
  vec3 normal=tangent-moon*sqrt(max(0.,1.-dot(tangent,tangent)));
  float light=dot(normal,sunlight);
  float edge=clamp(.5*pixel/radius,.015,.25);
  float lit=smoothstep(-edge,edge,light)*(.83+.17*max(0.,light));
  vec3 ivory=mix(vec3(1.,.79,.56),vec3(1.,.968,.87),smoothstep(.02,.4,y));
  sky=mix(sky,ivory,disc*moonVisibility*lit*mix(.36,1.,night));
 }
 sky+=vec3(.14,.15,.18)*moonVisibility*night*phase*exp(-distanceToMoon/(radius*2.1));
 sky=mix(sky,mix(vec3(.528,.61,.691)+clouds*.165,vec3(.097,.138,.221),night),smoothstep(.48,.97,climate.z)*.94);
 outColor=vec4(finish(sky),1.);
}

uniform mat3 axes;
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
 if(night>.01){
  vec2 p=vec2(atan(v.z,v.x),asin(clamp(v.y,-1.,1.)))*96.;
  vec2 cell=floor(p);
  float star=hash(cell),r=length(fract(p)-.2-.6*vec2(hash(cell+4.),hash(cell+16.)));
  sky+=night*smoothstep(.978,.999,star)*exp(-r*r*104.)*(1.-smoothstep(.47,.72,clouds))*smoothstep(.03,.28,y)*.84;
 }
 sky=mix(sky,mix(vec3(.528,.61,.691)+clouds*.165,vec3(.097,.138,.221),night),smoothstep(.48,.97,climate.z)*.94);
 outColor=vec4(finish(sky),1.);
}
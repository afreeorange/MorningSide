
precision highp sampler2DShadow;
uniform sampler2DShadow baked,actors;
uniform sampler2D signs,atlas0,atlas1,atlas2,benchMap;
uniform sampler2D reflected;uniform vec3 viewport;uniform float wetness,mirrorPass,waterline;
uniform float studying;
uniform mat4 lightVP;
in vec3 P,N,C;
flat in int M;
flat in float room;
float line(vec2 p,float w){
 vec2 uv=abs(fract(p+.5)-.5);
 vec2 aa=max(fwidth(p),vec2(.00001));
 vec2 grid=1.-smoothstep(vec2(w)-aa*.5,vec2(w)+aa*.5,uv);
 grid*=min(vec2(1.),vec2(w*2.)/aa);
 return max(grid.x,grid.y);
}
float shade(vec3 n){
 vec3 q=(lightVP*vec4(P+n*.033,1.)).xyz*.5+.5;
 if(any(greaterThan(abs(q.xy-.5),vec2(.499))))return 1.;
 q.z-=.00012+.00024*(1.-max(0.,dot(n,sun)));
 vec2 k=vec2(.000246,.000125)*lightStyle.x;
 float vis=.25*(texture(baked,q+vec3(k,0.))+texture(baked,q-vec3(k,0.))+texture(baked,q+vec3(k.y,-k.x,0.))+texture(baked,q-vec3(k.y,-k.x,0.)));
 float edge=max(abs(q.x-.5),abs(q.y-.5));
 return mix((.11+.89*vis)*texture(actors,q-vec3(0.,0.,.00022)),1.,smoothstep(.447,.499,edge));
}
void main(){
 if(mirrorPass>.5&&P.y<waterline+.085)discard;
 vec3 n=normalize(N),c=C,v=normalize(eye-P);
 float dist=length(eye-P);
 // Fade tiny marks as more of the world fits into a pixel. Keep carved detail
 // and large-scale washes independent of the grain on the surface.
 float pixel=max(length(dFdx(P)),length(dFdy(P)));
 float softness=surfaceStyle.x;
 float fineDetail=1.-softness*(.78+.22*smoothstep(.012,.09,pixel));
 float variation=1.-softness*(.32+.58*smoothstep(.04,.24,pixel));
 float joints=surfaceStyle.z;
 float foliage=surfaceStyle.w*(1.-softness*.62*smoothstep(.04,.22,pixel));
 // Lerner's atrium is drawn over the ramp structure. Reflections shift
 // with the eye and vary slightly across the suspended glass panels.
 if(M==60){
   vec2 uv=vec2((P.x+80.)*.5,(P.y+3.78)/1.55);
   float pane=hash(floor(uv))-.5;
   vec3 r=reflect(-v,n);
   vec2 q=r.xy/max(.27,abs(r.z))+pane*.026;
   float sky=smoothstep(.025,.31,q.y+.12*noise(q*7.));
   float clouds=noise(q*3.+time*.009);
   vec3 tint=mix(vec3(.074,.23,.218),vec3(.23,.57,.72)+.15*clouds,sky)+pane*.062;
   tint=mix(tint,vec3(.91,.57,.32),dusk*.39*sky);
   tint=mix(tint,vec3(.04,.14,.22),night);
   tint+=vec3(.18,.36,.39)*line(uv,.015);
   float rim=pow(1.-abs(dot(v,n)),3.);
   outColor=vec4(finish(tint),.34+.39*rim+.09*sky-.15*night);
   return;
 }
 if(eye.y< -1.4&&abs(eye.z-40.)<.55&&dist<.69)discard;
 vec2 coord=abs(n.y)>.6?P.xz:(abs(n.z)>.6?P.xy:P.zy);
 float ndl=dot(n,sun),farGlow=0.;
 float lit=shade(n),up=n.y*.5+.5;
 // Lerner's smooth white panels have aligned joints around the corner.
 if(M==61 && abs(n.y)<.5){
   vec2 slab=vec2(abs(n.z)>.6 ? -P.x-44. : P.z-116.,P.y+3.78)/vec2(2.,1.);
   c*=1.-.16*line(slab,.006);
 }
 if(M==57){
   vec2 block=coord*5.;
   float bevel=length(fract(block)-.5);
   c*=.82+.15*hash(floor(block))+.21*smoothstep(.26,.47,bevel)-.32*line(block,.058);
 }
 if(M==59){
   c*=.969+.064*noise(coord*5.)-.18*line(coord/vec2(.53,3.71),.014);
 }
 // Butler limestone has bed joints, fossil flecks, and darker runoff
 // beneath projecting sills and courses. Retain the carved frieze.
 bool library=abs(P.x)<41.6&&P.z>119.8&&P.z<163.&&P.y> -3.77;
 if(library&&(M==2||M==26||M==0||M==7)&&C.r>.61&&C.b>.46){
   vec2 p=vec2(P.x+P.z,P.y);
   float veins=noise(p*vec2(1.8,6.7))-.5;
   float streak=noise(p*vec2(6.5,.47));
   float h=P.y+3.78;
   float drip=min(abs(h-7.),min(abs(h-19.49),abs(h-25.1)));
   float stain=.19*exp(-drip*1.98)*streak+.14*exp(-max(0.,h)*1.4);
   float fine=1.-smoothstep(16.,65.,dist);
   c*=1.+variation*(.055*veins+.048*(streak-.5))+fineDetail*fine*.126*(noise(coord*79.)-.5)-stain*(1.-.3*softness);
   c-=vec3(.018,.028,.048)*smoothstep(.53,.88,noise(p*.63));
 }
 if((M==15||M==24) && P.y<2.16*clamp((-P.z-2.)/5.4,0.,1.)-2.16*clamp((P.z-2.)/5.4,0.,1.)-1.62*clamp((P.z-21.4)/4.05,0.,1.))discard;
 if(M==1||M==2||M==9){
   vec2 tile=coord/(M==1?vec2(1.39,.91):(M==2?vec2(1.84,.79):vec2(.55,.256)));
   if(M==1&&P.z>7.4&&n.y>.8&&P.y< -2.1){
    tile=coord/vec2(.318,.155);
    if(P.z<21.4){
     vec2 p=vec2(abs(P.x),abs(P.z-14.4)),cell=p-vec2(7.*floor(p.x/7.+.5),3.5);
     float d=length(p-vec2(17.5,0.));
     bool axis=p.x>17.5&&p.y<1.19;
     float edge=max(abs(cell.x),abs(cell.y));
     if(p.x>10.5)edge=max(edge,6.56-d);
     bool red=p.x<17.5&&((edge<3.12&&edge>2.22)||(edge<1.45&&edge>.76));
     if(d<3.22)red=false;
     if(p.x>14.&&p.y<3.6&&d<3.47&&d>2.86)red=true;
     if(axis)red=p.y>.645;
     if(red){
       vec2 course=abs(cell.x)>abs(cell.y)&&!axis?coord.yx:coord;
       if(p.x>14.&&d<3.57&&!axis)course=vec2(atan(p.y,p.x-17.5)*3.2,d);
       tile=course/vec2(.262,.121);
       c=mix(vec3(.504,.261,.224),vec3(.648,.371,.312),mix(.5,hash(floor(tile)),variation));
     }else{c=vec3(.854,.815,.729);tile=coord/vec2(1.244,.895);}
     c*=1.-.32*exp(-2.95*max(0.,d-2.3));
    }
    if(P.z>=29.4&&P.z<50.62)c=vec3(.61,.365,.297);
    if(P.z>54.&&abs(P.x)>38.)c=vec3(.597,.354,.282);
   }
   if(M==1&&n.y>.8&&((P.z< -9.26&&P.z> -15.64)||(abs(P.z)<1.44&&abs(P.x)>1.6))){
    vec2 h=vec2(P.x+P.z,P.x-P.z)*4.7;
    bool along=mod(floor(h.x)-floor(h.y),4.)<2.;
    tile=(along?h:h.yx)/vec2(2.,1.);
    c=vec3(.604,.321,.261)+.046*mix(.5,hash(floor(h*.5)),variation);
   }
   tile.x+=.5*mod(floor(tile.y),2.);
   float g=joints*line(tile,M==9?.046:.01);
   c*=1.+variation*(hash(floor(tile))-.5)*(M==1?.096:.06)+variation*.053*(noise(coord*2.1)-.5);
   c*=1.-.121*g;
   if(M==9)c+=g*.127;
   if(M==1){
    vec2 a=max(abs(P.xz)-vec2(1.8,1.6),0.);c*=1.-.37*exp(-2.7*length(a));
    if(abs(n.y)<.3)c*=.95;
   }
 }else if(M==4||M==5||M==7||M==11){
   vec2 uv=M==4?vec2(.5+P.x/32.,.5-(P.y-18.04)/.99):
   M==5?vec2(.5+P.x/26.,1.5-(P.y-22.28)/2.48):
   M==7?vec2(.5-P.x/57.,2.5-(P.y-16.63)/1.2):vec2(.5+P.x/2.35,3.5-(P.y-1.09)/.48);
   vec2 signUV=uv*vec2(1.,.25);
   float carved=texture(signs,signUV,-.65).r;
   float bevel=texture(signs,signUV+vec2(.00033,.00157),-.52).r;
   c=c*(1.-carved*(M==5?.55:.83))+.19*max(0.,bevel-carved);
 }else if(M==8)c*=.85+.14*noise(P.xz*3.)+.06*mod(floor(P.x*.3),2.);
 else if(M==10&&n.y>.65){
  c=vec3(.536,.526,.492)+.022*noise(coord*2.)-.054*line(coord/vec2(4.,2.),.021);
 }else if(M==10){
  vec2 t=coord*vec2(.395,.315),uv=fract(t);
  float windowMask=(1.-step(.483,abs(uv.y-.53)*1.4))*(1.-step(.29,abs(uv.x-.5)));
  c=mix(c,vec3(.18,.24,.295)+hash(floor(t))*.162,windowMask);
  farGlow=windowMask*smoothstep(.47+.26*quiet,.82+.16*quiet,hash(floor(t)+17.));
  c+=.099*(step(.14,uv.y)-step(.196,uv.y));
 }

 if(M==8){
  c=season==0?vec3(.436,.626,.256):season==1?vec3(.317,.541,.173):vec3(.626,.599,.233);
  if((P.z>32.6&&P.z<47.5)||(abs(P.x)>20.&&P.z>8.&&P.z<21.)) {
    c=mix(c,season==2?vec3(.475,.488,.193):vec3(.202,.446,.165),.66);
    c*=.923+.208*fineDetail*(noise(P.xz*31.)-.5)+.081*noise(P.xz*3.);
    c*=1.-.19*exp(-.95*abs(P.z-7.96));
    if(P.z<21.)c*=1.-.178*exp(-1.14*abs(abs(P.x)-43.46));
    if(P.z>25.&&P.z<47.)c*=.936+.06*noise(P.xz*1.2);
  }
  // A soft change in nap between mower passes, over a broad wash of color.
  float stripe=mix(mod(floor(P.x*.7),2.),.5-.36*sin(P.x*2.199115),softness);
  c*=.95+.092*stripe+.11*fineDetail*(noise(P.xz*16.)-.5)+.085*(noise(P.xz*.55)-.5);
  c*=1.-.32*exp(-1.88*abs(abs(P.x)-9.33))*(1.-step(29.,abs(P.z-84.5)));
 }
 if(M==38){
  float grain=noise(P.xz*6.8+P.y*4.92)*.183+.098*noise(P.xy*15.81+P.z*8.23);
  vec3 summer=mix(vec3(.165,.341,.132),vec3(.437,.631,.21),.34*C.r+.48*C.b);
  vec3 spring=mix(vec3(.422,.636,.214),vec3(.741,.824,.386),.33*C.r+.43*C.b);
  vec3 fall=mix(vec3(.886,.335,.118),vec3(1.,.738,.186),.51*C.r+.397*C.b);
  if(C.r>1.5){spring=mix(vec3(.91,.488,.566),vec3(.989,.798,.792),C.b);summer=vec3(.426,.212,.228);fall=vec3(.76,.208,.142);}
  c=(season==0?spring:season==1?summer:fall)*C.g*(.854+mix(.1405,grain,foliage))*(.782+.286*up);
  if(P.x< -79.&&P.z>23.&&P.z<53.){
    float leaf=noise(P.xz*19.2+P.y*11.18);
    c*=mix(1.13,.83+.39*leaf+.28*smoothstep(.5,.69,noise(P.yx*5.+P.z*4.3)),foliage);
  }
  ndl=.28+.72*ndl;
 }
 if(M==39)c*=.987+.154*fineDetail*(noise(vec2(P.x+P.z,P.y*.17)*16.)-.5);
 if(M==33){
  c*=1.+.4*foliage*(noise(coord*13.)-.5);
  if(season==2)c*=vec3(1.14,.94,.8);
  if(season==3)c=mix(c*.7,vec3(.92,.956,1.),smoothstep(0.,.77,n.y));
 }
 if(M==52||M==53){
   vec2 grain=vec2(P.x+P.z,P.y+.27*P.x);
   float fine=fineDetail*(noise(grain*124.)-.5),dirt=variation*(noise(grain*4.2)-.5);
   if(M==52){
    c*=1.+.14*fine+.057*dirt+.051*fineDetail*(noise(grain*38.)-.5);
    c*=1.-.215*exp(-3.6*max(P.y+3.75,0.))-.084*exp(-7.*abs(P.y-2.36));
   }else c*=1.+.047*fine+.034*dirt;
 }
 if(M==54)c*=1.0305+fineDetail*(.114*noise(coord*56.)+.057*noise(coord*12.)-.0855);
 if(M==55)c*=1.0125+fineDetail*(.27*noise(vec2(P.x+P.z,P.y)*56.)+.095*noise(P.zy*18.)-.1825);

 if(M==40){
   vec2 uv=coord/.312,period=vec2(1.,1.7320508);
   vec2 a=mod(uv,period)-period*.5,b=mod(uv+period*.5,period)-period*.5;
   vec2 p=dot(a,a)<dot(b,b)?a:b;
   float edge=max(abs(p.x),dot(abs(p),vec2(.5,.8660254)));
   float aa=min(.23,max(.006,fwidth(edge)));
   float grout=smoothstep(.48-aa,.48+aa,edge);
   c*=.994+.067*variation*(hash(floor((uv-p)*4.+.25))-.5)-.182*joints*grout+.067*fineDetail*(noise(coord*8.)-.5);
   c*=1.-.13*exp(-3.6*abs(abs(P.z-40.)-3.05))*step(6.612,abs(P.x));



 }
 if(M==41){
   vec2 t=vec2(P.x+P.z,P.x-P.z)*5.21;
   bool dir=mod(floor(t.x)-floor(t.y),4.)<2.;
   vec2 tile=(dir?t:t.yx)/vec2(2.,1.);
   c*=1.+.144*variation*(hash(floor(tile))-.5)-.15*joints*line(tile,.025);
 }
 if(M==34){
  vec2 a=P.xz/vec2(.32,.158);
  a.x+=.5*mod(floor(a.y),2.);
  c*=.979+.076*variation*(hash(floor(a))-.5)-.13*joints*line(a,.031);
 }

 if(M==42)c=texture(benchMap,C.xy).rgb*vec3(1.21,1.18,1.13)+vec3(.142,.129,.119);
 if(M==6){
  float ring=asin(clamp((P.y-34.28)/9.5,0.,1.))*19.6;
  float theta=atan(P.x,P.z+51.)*.159154943;
  float seg=theta*max(24.,floor(184.*cos(floor(ring)/19.6)))+.5*mod(floor(ring),2.);
  float lip=fract(ring+.246*pow(2.*fract(seg)-1.,2.));
  c*=.736+.164*smoothstep(.01,.234,lip)+.076*lip;
  c+=.041*hash(vec2(floor(ring),floor(seg)));
 }
 // Fine brick courses and overlapping slates.
 if(M==48||M==49){
  vec2 xy=coord;
  if(M==49&&abs(n.y)>.15){
   if(abs(n.z)>abs(n.x))xy=vec2(P.x,P.z/max(.35,abs(n.y)));
   else xy=vec2(P.z,P.x/max(.35,abs(n.y)));
  }
  vec2 tile=xy/(M==49?vec2(.272,.183):vec2(.305,.115));
  tile.x+=.5*mod(floor(tile.y),2.);
  float grain=hash(floor(tile))-.5;
  c*=1.+variation*(.125*grain+.05*(noise(xy*2.3)-.5));
  if(M==48)c+=vec3(.097,.104,.108)*joints*line(tile,.042);
  else c*=1.-.202*joints*line(tile,.03);
 }

 // Glazed pantiles and leaded glass use local coordinates for each panel.
 if(M==50){
  vec2 t=C.xy;
  float atten=1.-smoothstep(.31,1.12,fwidth(t.x));
  float fluting=.27*cos(6.283*t.x)+.095*sin(12.566*t.x);
  float joint=1.-smoothstep(.02,.14+fwidth(t.y)*.6,abs(fract(t.y+.5)-.5));
  c=mix(vec3(.216,.368,.245),vec3(.366,.535,.326),.4+.28*noise(P.xz*.31)+.21*hash(floor(t)));
  c*=.98+atten*(fluting-.154*joint)+.06*C.z;
 }
 if(M==51){
  vec2 t=C.xy;
  float d=length((t-vec2(.5,.58))*vec2(1.,1.67));
  vec2 lattice=vec2(t.x*6.+t.y*13.,t.x*6.-t.y*13.);
  float v=hash(floor(lattice)+C.z);
  vec3 jewel=mix(vec3(.103,.265,.373),vec3(.135,.473,.482),v);
  if(v>.93)jewel=vec3(.714,.344,.182);
  if(d<.215)jewel=mix(vec3(.706,.526,.271),vec3(.888,.836,.605),smoothstep(.095,.181,d));
  if(d<.132)jewel=vec3(.345,.182,.266);
  if(abs(t.x-.5)<.033&&abs(t.y-.58)<.069||abs(t.y-.597)<.011&&abs(t.x-.5)<.102)jewel=vec3(.888,.785,.547);
  float edge=min(t.x,1.-t.x);
  if(edge<.065||t.y<.062)jewel=vec3(.676,.485,.234);
  float fine=line(lattice*2.,.056);
  if(d>.24&&d<.262)jewel=vec3(.642,.502,.284);
  if(d>.278&&d<.308)jewel=vec3(.14,.202,.179);
  if(edge>.085&&edge<.108)jewel=vec3(.093,.096,.142);
  c=jewel*(1.-.283*fine)*(1.-.62*line(lattice,.045))*(.83+.17*noise(t*36.));
 }

 if(M==45){
  vec2 stitch=step(vec2(.5),fract(P.xz*3.24));
  c=mix(vec3(.994,.907,.767),vec3(.91,.271,.206),.48*(stitch.x+stitch.y));
 }
 if(M==46){
  vec2 uv=C.yz;
  float toe=length(vec2(uv.x,(uv.y-.41)/.586));
  float heel=length(vec2(uv.x/.789,(uv.y+.601)/.38));
  if(min(toe,heel)>1.)discard;
  c=mix(vec3(.456,.537,.652),vec3(.914,.93,.962),.27+.7*C.x);
 }
 if(climate.y>.0&&n.y>.26){
  float pack=climate.y,frostPattern=noise(P.xz*1.82)*.45+noise(P.xz*.48)*.55;
  float fill=smoothstep(frostPattern*.55,frostPattern*.55+.44,pack);
  vec3 ice=vec3(.938,.965,.999)+.045*(noise(P.xz*22.)-.5);
  bool top=M==55||M==52||M==6||M==42||M==49||M==50||((M==2||M==9||M==10||M==26||M==0||M==21)&&P.y>.24);
  if(top||M==8||M==1||M==40||M==34||M==41){
   float tread=M==40?.62:M==41?.72:M==1?.82:1.;
   if(M==8&&abs(P.x)>39.&&abs(P.z-40.)<7.)tread=.67;
   c=mix(c,ice,tread*smoothstep(.325,.86,n.y)*(.17*pack+.83*fill));
  }
 }









 bool wool=M==12||M==18||M==20||M==21||M==22;
 if(wool){
  vec2 fiber=vec2(P.x+.413*P.y,P.z-.768*P.y);
  float fluff=noise(fiber*19.)*.62+noise(fiber*33.)*.38;
  c*=1.+.16*fineDetail*(fluff-.5);
  ndl=ndl*.81+.19;
 }

 vec3 ambient=mix(vec3(.446,.506,.592),vec3(.435,.448,.594),dusk)*(.74+.46*up);
 vec3 direct=mix(vec3(.726,.64,.521),vec3(.897,.497,.233),dusk);
 if(season==3){ambient+=vec3(.018,.045,.093);direct*=vec3(.847,.89,.97);}
 if(season==0)ambient+=vec3(.038,.04,.046);
 ambient=mix(ambient,vec3(.136,.192,.321)*(.73+.52*up),night);
 direct=mix(direct,vec3(.111,.157,.255),night);
 float cover=noise(P.xz*.035+vec2(time*.092,time*.032))*.76+.24*noise(P.xz*.091+time*.089);
 direct*=1.-.57*climate.z;
 if(detail>.5&&M==8)direct*=1.-(.26+.26*climate.z)*smoothstep(.382,.695,cover);
 ambient*=1.-.11*climate.z;
 // Trade a little direct light for diffuse sky bounce on shaded faces.
 float bounceFill=lightStyle.y*(1.-night);
 ambient+=vec3(.103,.096,.084)*bounceFill*(.65+.35*up);
 direct*=1.-.15*bounceFill;
 vec3 col=c*(ambient+direct*lit*max(0.,ndl));
 if(library&&(M==2||M==26||M==0||M==7||M==48))
   col+=c*vec3(.175,.143,.111)*(1.-night)*(1.-lit*max(0.,ndl));
 if(M==58||M==57||(M==3&&P.x< -43.&&P.z>=115.&&P.z<138.)){
   vec3 r=reflect(-v,n);
   float viewSky=smoothstep(-.11,.36,r.y+.09*noise(r.xy*6.));
   col+=vec3(.14,.205,.27)*(.16+.84*viewSky)*(1.-night);
   col+=vec3(.107,.163,.19)*pow(1.-abs(dot(n,v)),3.);
   if(M==57)col+=vec3(.57,.42,.235)*lamplight;
 }
 if(M==61){
   // Diffuse skylight keeps shaded panels pale while preserving cast shadows.
   col+=c*vec3(.34,.306,.252)*(1.-night)*(1.-lit*max(0.,ndl));
 }else if(P.x< -43.&&P.z>115.&&P.z<138.&&P.y<24.){
   col+=c*vec3(.125,.12,.104)*(1.-night);
   if(P.x< -58.&&P.x> -80.&&P.z<124.&&M==26)
     col+=c*vec3(.56,.39,.17)*lamplight;
 }
 if(M==52||M==53||M==54||M==55){
   float soft=(M==53?.145:M==55?.148:.167);
   col+=c*vec3(1.,.911,.789)*soft*(1.-.72*lit*max(0.,ndl))*(1.-night);
   if(M==53)col+=c*(.031+.042*max(0.,dot(n,normalize(vec3(-1.,.44,.67)))))*(1.-night);
 }
 if(M==56){
   vec3 skyReflection=mix(vec3(.23,.29,.35),vec3(.54,.62,.7),smoothstep(-2.28,-1.55,P.y));
   float trees=noise(coord*4.+.15*v.xy)+.18*noise(coord*18.);
   col=mix(skyReflection*(.39+.47*trees),vec3(.125,.144,.16)+vec3(.61,.444,.23)*smoothstep(.29,.94,trees),lamplight);
 }
 if(M==38){
   col+=c*(1.-night)*(.127+.15*pow(clamp(1.-abs(dot(n,v)),0.,1.),2.));
   col+=.033*foliage*surfaceStyle.y*(hash(gl_FragCoord.xy)-.5);
 }
 if(wool){
  float rim=pow(clamp(1.-abs(dot(n,v)),0.,1.),2.);
  float fiber=mix(.5,hash(gl_FragCoord.xy),fineDetail);
  col+=mix(vec3(.92,.81,.746),c,.45)*rim*(.134+.17*fiber)*(.53+.47*lit);
  col+=(fiber-.5)*.066*surfaceStyle.y;
 }
 if((M==15||M==24||M==25)&&dist<4.)discard;
 if(M==15||M==24)col=season==3?vec3(.98,.99,1.):C*.93;
 if(M==51)col=mix(col+c*.091,vec3(1.265,.964,.705)*(c*.93+vec3(.062,.026,.013))*(1.08+.24*noise(P.xy*2.)),lamplight);
 // Soft sky bounce in the north-facing courts. Feather it into the adjoining stone.
 float butlerBounce=(1.-smoothstep(3.9,9.3,abs(P.x)))*(1.-smoothstep(1.1,2.9,abs(P.z-124.)))*(1.-smoothstep(1.9,4.2,P.y));
 float jayBounce=smoothstep(41.,44.,P.x)*(1.-smoothstep(94.9,100.,P.x))*smoothstep(118.,131.,P.z)*(1.-smoothstep(164.,167.,P.z));
 if(M==26||M==2||M==48||M==3){
  float reflected=mix(.269,.127,smoothstep(3.,13.,P.y))*(1.-max(ndl,0.)*lit);
  float bounce=(butlerBounce+jayBounce)*(1.-night);
  col+=c*vec3(1.,.95,.837)*reflected*bounce;
  if(M==3&&bounce>.01)col+=vec3(.103,.127,.144)*(.63+.37*noise(P.xy*1.42))*bounce;
 }
 if(P.z>124.&&P.z<138.&&abs(P.x-63.25)<12.&&P.y<2.){
  vec2 seats=vec2(abs(P.x-63.25),P.z);
  if(M==40){
   vec2 d=vec2(seats.x-2.335,min(abs(P.z-132.453),abs(P.z-129.781)));
   col*=1.-.29*exp(-dot(d,d)*1.29);
   col*=1.-.31*smoothstep(2.98,3.53,seats.x);
  }
  vec2 pole=seats-vec2(4.396,129.879);
  col+=c*(.16*(1.-night)+lamplight*vec3(.61,.408,.212)*exp(-.145*dot(pole,pole)));
 }
 if(M==43)col=vec3(.53,.84,1.);
 if(M==23)col=mix(col,c,.43);
 if(M==25)col=c;
 if(M==37){
  float speck=noise(P.xy*63.)*.055+noise(P.zy*33.)*.038;
  col+=mix(.0465,speck,fineDetail)*(1.-.68*night)-.022;
  col+=vec3(.93,.8,.59)*pow(max(0.,dot(n,normalize(v+sun))),36.)*.33*lit;
  if(season==3)col=mix(col,vec3(.91,.934,.98)*ambient,smoothstep(.62,.9,n.y));
 }
 if(M==35){
  float ripple=sin(length(vec2(abs(P.x)-17.5,P.z-14.4))*31.-time*3.7);
  col=mix(vec3(.093,.211,.23),vec3(.465,.634,.637),.46+.236*ripple+.2*noise(P.xz*7.+time*.8));
  if(season==3)col=vec3(.814,.86,.927);
 }
 if(M==36)col=mix(vec3(.245,.368,.407),vec3(.936,.94,.913),.48+.45*sin(23.*P.y+time*9.+P.x*1.41));
 col+=vec3(.04,.023,.018)*(1.-up);
 if(M==12||M==6||M==3){
  float shine=pow(max(0.,dot(n,normalize(v+sun))),M==12?12.:33.);
  col+=lit*shine*vec3(1.,.82,.55)*(M==6?.081:M==12?.105:.45);
  if(M==12)col+=vec3(.065,.1,.105)*pow(1.-abs(dot(n,v)),2.);
  if(M==3)col+=vec3(.03,.076,.12)*(.51+.69*noise(coord*.41))+.08*dusk*vec3(1.,.65,.3);
  
 }
 if(M==13)col=mix(vec3(.98,.94,.825)*(.91+.09*ndl),vec3(1.14,.984,.732),lamplight);
 if(abs(P.x)>48.4&&abs(P.x)<96.&&P.z>2.&&P.z<62.){
   if(M==3){
    float skyReflect=smoothstep(0.,.33,n.y+abs(v.y)*.57+.11*noise(coord*.7));
    col+=vec3(.093,.124,.097)*skyReflect*(1.-night);
   }
   if(M==9||M==26||M==2)col+=c*vec3(.146,.115,.066)*(1.-night)*(1.-lit*max(0.,ndl));
 }
 if(M==3 && P.z>123.&&P.y<15.9){
  col*=vec3(.77,.826,.882);
  if(P.y>6. && abs(P.x)<28.){
   vec2 lattice=(P.xy-vec2(.368,5.965))/vec2(.736,.811);
   float pane=hash(floor(lattice));
   col+=vec3(.044,.064,.099)*pane;
   col*=1.-.154*line(lattice,.046);
  }
 }
 if(wool)col+=night*c*vec3(.102,.095,.102);
 if(M==12)col+=dusk*vec3(.042,.051,.04);
 if(M>=30&&M<=32){
  vec3 albedo=M==30?texture(atlas0,C.xy).rgb:M==31?texture(atlas1,C.xy).rgb:texture(atlas2,C.xy).rgb;
  float spec=pow(max(0.,dot(n,normalize(v+sun))),31.);
  float glint=pow(max(0.,dot(n,normalize(v+sun))),7.);
  float speckle=noise(coord*59.)*.04+noise(coord*12.)*.062;
  if(P.y>1.59){
   float luma=dot(albedo,vec3(.29,.56,.15));
   vec3 bronzeBase=vec3(.082,.095,.088)+vec3(.28,.29,.3)*max(0.,dot(n,normalize(vec3(-.37,1.,.6))))+glint*.17;
   vec3 etched=albedo*vec3(.677,.672,.626)*(.98-.33*luma)+vec3(.03,.031,.035);
   float fill=1.-smoothstep(.00018,.00034,distance(C.xy,vec2(.25818,.99182)));
   albedo=mix(etched,bronzeBase,.19+.65*fill)+vec3(mix(.051,speckle,fineDetail)-.043);
  }
  float rim=pow(1.-abs(dot(v,n)),3.);
  float bronze=smoothstep(1.53,1.65,P.y);
  vec3 tint=mix(vec3(.99,.975,.954),vec3(.858,.956,1.),bronze);
  col=(albedo*tint)*(ambient*.66+vec3(.403,.399,.386)+direct*(.24+.43*max(0.,ndl))*lit);
  col+=bronze*(vec3(.014,.023,.024)*(.45+up)+rim*vec3(.13,.157,.163)+spec*lit*vec3(.355,.298,.209));
 }
 if(lamplight>.0){
  vec3 warm=vec3(1.,.612,.286);
  vec2 az=vec2(abs(P.x),P.z);
  if(M==3){
   float energy=smoothstep(.18+.21*quiet,.43+.21*quiet,room);
   if(P.z>122.&&abs(P.x)<41.)energy=max(energy,.9*studying);
   float row=fract(room*8.02);
   float pane=clamp(.88+.12*noise(coord*vec2(1.28,.41))+.075*cos(1.7*P.y+row*5.),.64,1.);
   vec3 lightColor=mix(vec3(1.,.575,.239),vec3(1.,.852,.555),row);
   if(P.z>123.&&P.y>6.&&P.y<16.&&abs(P.x)<28.){
    vec2 lattice=(P.xy-vec2(.368,5.965))/vec2(.736,.811);
    pane*=.76+.22*hash(floor(lattice));
    pane*=1.-.24*line(lattice,.046);
   }
   if(P.z<0.&&P.y>23.)pane*=.88;
   col=mix(col,lightColor*pane*(.91+.22*room),lamplight*energy);
  }else if(M==10)col+=lamplight*farGlow*warm*.79;
  else if(M==13)col=mix(col,vec3(1.23,1.06,.72),lamplight);
  else if(M==35||M==36)col=mix(col,col*vec3(.42,.79,.97),night);
  else if(M==15||M==24)col*=1.-.35*night;
  else{
   float spill=0.;
   if(P.y<10.5){
    float dz=min(abs(P.z-59.6),min(abs(P.z-76.),min(abs(P.z-93.),abs(P.z-111.56))));
    vec2 p=vec2(min(abs(az.x-9.3),abs(az.x-32.87)),dz);
    vec2 t=vec2(az.x-18.1,abs(P.z)-7.5);
    float radius=min(min(dot(p,p),dot(t,t)),min(dot(az-vec2(14.28,-16.3),az-vec2(14.28,-16.3)),dot(az-vec2(20.2,-13.),az-vec2(20.2,-13.))));
    spill+=.85*exp(-radius*.084);
    vec2 avenue=vec2(abs(az.x-32.87),min(abs(P.z-35.067),abs(P.z-44.933)));
    avenue.x=min(avenue.x,min(abs(az.x-41.43),min(abs(az.x-57.65),abs(az.x-79.48)))+abs(P.z-35.36));
    spill+=.85*exp(-dot(avenue,avenue)*.084);
    if(season==3&&az.x>39.&&az.x<96.){
     float dz=abs(P.z-40.);
     float dx=mod(az.x-44.5+3.325,6.65)-3.325;
     spill+=1.01*exp(-.042*(dx*dx+(dz-4.933)*(dz-4.933)))*exp(-.095*max(0.,P.y+2.));
    }
    if(P.x< -84.){
     vec2 bd=vec2(P.x+93.86,abs(P.z-40.));
     vec3 lampD=vec3(bd.x,bd.y-3.32,P.y-.70);
     spill+=1.6*exp(-.185*dot(lampD,lampD))+.49*exp(-.09*dot(bd-vec2(-1.,3.),bd-vec2(-1.,3.)));
     spill+=.283*exp(-.4*(bd.y-8.57)*(bd.y-8.57)-.23*(bd.x+1.6)*(bd.x+1.6));
    }
    spill+=.67*exp(-.068*dot(P.xz,P.xz));
    spill+=.46*exp(-.18*dot(az-vec2(17.5,14.4),az-vec2(17.5,14.4)));
   }
   if(P.z>8.&&P.z<22.){
     vec2 r=vec2(az.x-35.17,abs(P.z-14.4)-2.33);
     spill+=1.27*exp(-.184*dot(r,r));
   }
   if(P.z< -16.&&az.x<33.){
    float x=3.29*(fract(P.x/3.29)-.5),h=max(0.,P.y-5.76);
    float focus=exp(-.6*x*x-.16*pow(abs(P.z+24.35),2.));
    spill+=(1.15*focus*exp(-h*.126)+.21*exp(-.047*abs(P.y-14.)))* (1.-smoothstep(15.,17.,az.x));
    spill+=.31*exp(-.012*pow(abs(P.y-19.),2.))*(1.-smoothstep(17.,28.,az.x));
    spill+=.21*smoothstep(26.,37.,P.y);
    spill+=.57*exp(-.052*dot(az-vec2(0.,-26.),az-vec2(0.,-26.)));
   }
   if(P.z>116.&&P.z<139.){
    float x=3.68*(fract(P.x/3.68)-.5);
    spill+=(.82*exp(-.67*x*x-.11*abs(P.y-4.))+.18)*(1.-smoothstep(27.,30.,az.x));
    spill+=.62*exp(-.046*dot(az-vec2(0.,124.),az-vec2(0.,124.)));
   }
   if(P.y<13.&&P.y> -4.){ /* WALL_LIGHTS */ }
   vec3 pigment=M>=30&&M<=32?min(vec3(.9),col*1.41):c;
   col+=lamplight*spill*warm*(pigment+.044)*(.68+.32*up)*(.58+.42*night);
  }
 if(season==3&&abs(P.x)>40.&&abs(P.x)<96.&&abs(P.z-40.)<11.&&M==39)col+=vec3(.154,.109,.071)*lamplight;
 }
 if(wetness>.0&&mirrorPass<.5&&n.y>.8&&P.y<3.&&plan<.5&&(M==1||M==40||M==41||M==34)){
  float mask=.64*noise(P.xz*.48)+.26*noise(P.xz*1.91)+.1*noise(P.xz*4.);
  float pool=smoothstep(.553,.603,mask);
  vec2 g=P.xz*2.21,cell=floor(g);float now=time*1.82+hash(cell)*8.;
  vec2 dr=fract(g)-.5;float ring=length(dr)-fract(now)*.44;
  float ripple=exp(-440.*ring*ring)*(1.-fract(now));
  vec2 uv=gl_FragCoord.xy/viewport.xy+.006*vec2(noise(P.xz*6.+time*.7)-.5,noise(P.zx*7.+time*.67)-.5)+dr*ripple*.045;
  vec3 refl=texture(reflected,clamp(uv,.001,.999)).rgb;
  float fresnel=pow(1.-clamp(v.y,.0,1.),2.);
  float same=1.-smoothstep(.04,.53,abs(P.y-waterline));
  refl=mix(haze()*.56,refl,same);
  col=mix(col*.76,refl,wetness*(.07+.12*fresnel+pool*(.41+.27*fresnel)));
  col+=.117*ripple*pool;
 }

 if(M==53){
   col*=.96;
   vec3 excess=max(vec3(0.),col-.758);
   col-=excess-excess/(1.+4.4*excess);
 }
 float fog=1.-exp(-lightStyle.w*.000018*pow(max(0.,dist-9.),1.88)*mix(1.,.12,smoothstep(20.,79.,eye.y)));
 col=mix(col,haze()*.98,clamp(fog,0.,.87));
 if(plan>.5){
  float outside=max(abs(P.x)-96.,abs(P.z-7.)-159.);
  vec3 paper=mix(vec3(.851,.873,.862),vec3(.115,.153,.214),night);
  paper-=.024*line(P.xz/vec2(11.),.009);
  col=mix(col,paper,smoothstep(0.,17.,outside)*.932);
 }
 outColor=vec4(finish(col),1.);
}

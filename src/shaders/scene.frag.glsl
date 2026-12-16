uniform vec3 lawn,leafShade,leafLight;
precision highp sampler2DShadow;
uniform sampler2DShadow baked,actors;
uniform sampler2D signs,atlas0,atlas1,atlas2;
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
 vec2 k=vec2(.000246,.000125);
 float vis=.25*(texture(baked,q+vec3(k,0.))+texture(baked,q-vec3(k,0.))+texture(baked,q+vec3(k.y,-k.x,0.))+texture(baked,q-vec3(k.y,-k.x,0.)));
 return (.11+.89*vis)*texture(actors,q-vec3(0.,0.,.00022));
}
void main(){
 vec3 n=normalize(N),c=C,v=normalize(eye-P);
 float dist=length(eye-P);
 vec2 coord=abs(n.y)>.6?P.xz:(abs(n.z)>.6?P.xy:P.zy);
 float ndl=dot(n,sun),farGlow=0.;
 float lit=shade(n),up=n.y*.5+.5;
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
       c=mix(vec3(.504,.261,.224),vec3(.648,.371,.312),hash(floor(tile)));
     }else{c=vec3(.854,.815,.729);tile=coord/vec2(1.244,.895);}
     c*=1.-.32*exp(-2.95*max(0.,d-2.3));
    }
    if(P.z>=25.45&&P.z<39.)c=vec3(.61,.365,.297);
    if(P.z>39.&&abs(P.x)>38.)c=vec3(.597,.354,.282);
   }
   if(M==1&&n.y>.8&&((P.z< -9.26&&P.z> -15.64)||(abs(P.z)<1.44&&abs(P.x)>1.6))){
    vec2 h=vec2(P.x+P.z,P.x-P.z)*4.7;
    bool along=mod(floor(h.x)-floor(h.y),4.)<2.;
    tile=(along?h:h.yx)/vec2(2.,1.);
    c=vec3(.604,.321,.261)+.046*hash(floor(h*.5));
   }
   tile.x+=.5*mod(floor(tile.y),2.);
   float g=line(tile,M==9?.046:.01);
   c*=1.+(hash(floor(tile))-.5)*(M==1?.096:.06)+.053*(noise(coord*2.1)-.5);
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
  c=lawn;
  c*=.95+.092*mod(floor(P.x*.7),2.)+.11*(noise(P.xz*16.)-.5)+.085*(noise(P.xz*.55)-.5);
  c*=1.-.32*exp(-1.88*abs(abs(P.x)-9.33))*(1.-step(26.,abs(P.z-64.58)));
 }
 if(M==38){
  float grain=noise(P.xz*6.8+P.y*4.92)*.183+.098*noise(P.xy*15.81+P.z*8.23);
  vec3 summer=mix(leafShade,leafLight,.34*C.r+.48*C.b);
  vec3 spring=mix(leafShade,leafLight,.33*C.r+.43*C.b);
  vec3 fall=mix(leafShade,leafLight,.51*C.r+.397*C.b);
  if(C.r>1.5){spring=mix(vec3(.91,.488,.566),vec3(.989,.798,.792),C.b);summer=vec3(.426,.212,.228);fall=vec3(.76,.208,.142);}
  c=(season==0?spring:season==1?summer:fall)*C.g*(.854+grain)*(.782+.286*up);
  ndl=.28+.72*ndl;
 }
 if(M==39)c*=.91+.154*noise(vec2(P.x+P.z,P.y*.17)*16.);
 if(M==33){
  c*=.8+.4*noise(coord*13.);
  if(season==2)c*=vec3(1.14,.94,.8);
  if(season==3)c=mix(c*.7,vec3(.92,.956,1.),smoothstep(0.,.77,n.y));
 }
 if(M==34){
  vec2 a=P.xz/vec2(.32,.158);
  a.x+=.5*mod(floor(a.y),2.);
  c*=.979+.076*(hash(floor(a))-.5)-.13*line(a,.031);
 }

 if(M==6){
  float ring=asin(clamp((P.y-34.28)/9.5,0.,1.))*19.6;
  float theta=atan(P.x,P.z+56.)*.159154943;
  float seg=theta*max(24.,floor(184.*cos(floor(ring)/19.6)))+.5*mod(floor(ring),2.);
  float lip=fract(ring+.246*pow(2.*fract(seg)-1.,2.));
  c*=.736+.164*smoothstep(.01,.234,lip)+.076*lip;
  c+=.041*hash(vec2(floor(ring),floor(seg)));
 }
 if(season==3){
  if(M==6)c=mix(c,vec3(.898,.916,.972),smoothstep(.31,.5,n.y));
  if(M==8||M==22)c=lawn;
  if((M==1||M==34) && n.y>.45){
   float path=smoothstep(2.6,6.5,abs(P.x)+noise(P.xz*.7)*2.);
   float snowpack=.49+.44*path+.12*(noise(P.xz*2.)-.5);
   c=mix(c,vec3(.93,.956,.994),snowpack);
  }
  if((M==0||M==2||M==21||M==12)&&P.y>0.25)c=mix(c,vec3(.954,.966,1.),smoothstep(.62,.93,n.y)*.96);
 }
 bool wool=M==12||M==18||M==20||M==21||M==22;
 if(wool){
  vec2 fiber=vec2(P.x+.413*P.y,P.z-.768*P.y);
  float fluff=noise(fiber*19.)*.62+noise(fiber*33.)*.38;
  c*=.92+.16*fluff;
  ndl=ndl*.81+.19;
 }

 vec3 ambient=mix(vec3(.446,.506,.592),vec3(.435,.448,.594),dusk)*(.74+.46*up);
 vec3 direct=mix(vec3(.726,.64,.521),vec3(.897,.497,.233),dusk);
 if(season==3){ambient+=vec3(.018,.045,.093);direct*=vec3(.847,.89,.97);}
 if(season==0)ambient+=vec3(.038,.04,.046);
 ambient=mix(ambient,vec3(.136,.192,.321)*(.73+.52*up),night);
 direct=mix(direct,vec3(.111,.157,.255),night);
 vec3 col=c*(ambient+direct*lit*max(0.,ndl));
 if(M==38){
   col+=c*(1.-night)*(.127+.15*pow(clamp(1.-abs(dot(n,v)),0.,1.),2.));
   col+=.033*(hash(gl_FragCoord.xy)-.5);
 }
 if(wool){
  float rim=pow(clamp(1.-abs(dot(n,v)),0.,1.),2.);
  float fiber=hash(gl_FragCoord.xy);
  col+=mix(vec3(.92,.81,.746),c,.45)*rim*(.134+.17*fiber)*(.53+.47*lit);
  col+=(fiber-.5)*.066;
 }
 if((M==15||M==24||M==25)&&dist<4.)discard;
 if(M==15||M==24)col=season==3?vec3(.98,.99,1.):C*.93;
 if(M==23)col=mix(col,c,.43);
 if(M==25)col=c;
 if(M==37){
  float speck=noise(P.xy*63.)*.055+noise(P.zy*33.)*.038;
  col+=speck*(1.-.68*night)-.022;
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
 if(M==3 && P.z>103.&&P.y<15.9){
  col*=vec3(.77,.826,.882);
  if(P.y>6. && abs(P.x)<28.){
   float pane=hash(floor(P.xy*vec2(1.42,1.233)));
   col+=vec3(.044,.064,.099)*pane;
   col*=1.-.154*line(P.xy*vec2(1.42,1.233),.046);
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
   albedo=mix(etched,bronzeBase,.19+.65*fill)+vec3(speckle-.043);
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
   float row=fract(room*8.02);
   float pane=clamp(.88+.12*noise(coord*vec2(1.28,.41))+.075*cos(1.7*P.y+row*5.),.64,1.);
   vec3 lightColor=mix(vec3(1.,.575,.239),vec3(1.,.852,.555),row);
   if(P.z>103.&&P.y>6.&&P.y<16.&&abs(P.x)<28.){
    pane*=.76+.22*hash(floor(P.xy*vec2(1.42,1.233)));
    pane*=1.-.24*line(P.xy*vec2(1.42,1.233),.046);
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
    float dz=min(min(abs(P.z-26.47),abs(P.z-33.99)),min(abs(P.z-43.6),min(abs(P.z-57.),min(abs(P.z-72.),abs(P.z-87.56)))));
    vec2 p=vec2(min(abs(az.x-9.3),abs(az.x-32.87)),dz);
    vec2 t=vec2(az.x-18.1,abs(P.z)-7.5);
    float radius=min(min(dot(p,p),dot(t,t)),min(dot(az-vec2(14.28,-19.3),az-vec2(14.28,-19.3)),dot(az-vec2(20.2,-13.),az-vec2(20.2,-13.))));
    spill+=.85*exp(-radius*.084);
    spill+=.67*exp(-.068*dot(P.xz,P.xz));
    spill+=.46*exp(-.18*dot(az-vec2(17.5,14.4),az-vec2(17.5,14.4)));
   }
   if(P.z< -16.&&az.x<33.){
    float x=3.29*(fract(P.x/3.29)-.5),h=max(0.,P.y-5.76);
    float focus=exp(-.6*x*x-.16*pow(abs(P.z+29.35),2.));
    spill+=(1.15*focus*exp(-h*.126)+.21*exp(-.047*abs(P.y-14.)))* (1.-smoothstep(15.,17.,az.x));
    spill+=.31*exp(-.012*pow(abs(P.y-19.),2.))*(1.-smoothstep(17.,28.,az.x));
    spill+=.21*smoothstep(26.,37.,P.y);
    spill+=.57*exp(-.052*dot(az-vec2(0.,-31.),az-vec2(0.,-31.)));
   }
   if(P.z>96.&&P.z<117.){
    float x=3.68*(fract(P.x/3.68)-.5);
    spill+=(.82*exp(-.67*x*x-.11*abs(P.y-4.))+.18)*(1.-smoothstep(27.,30.,az.x));
    spill+=.62*exp(-.046*dot(az-vec2(0.,104.),az-vec2(0.,104.)));
   }
   vec3 pigment=M>=30&&M<=32?min(vec3(.9),col*1.41):c;
   col+=lamplight*spill*warm*(pigment+.044)*(.68+.32*up)*(.58+.42*night);
  }
 }
 float fog=1.-exp(-.000018*pow(max(0.,dist-9.),1.88)*mix(1.,.412,smoothstep(20.,79.,eye.y)));
 col=mix(col,haze()*.98,clamp(fog,0.,.87));
 outColor=vec4(finish(col),1.);
}

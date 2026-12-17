#version 300 es
precision highp float;
layout(location=0) in vec3 pos;
layout(location=1) in vec3 normal;
layout(location=2) in vec3 pigment;
layout(location=3) in float type;
layout(location=4) in float joint;
uniform mat4 vp;
uniform highp int season;
uniform float time;
uniform vec3 climate;uniform float detail;
uniform float graduating;
uniform highp sampler2D motion;
out vec3 P,N,C;
flat out int M;
flat out float room;
mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
void main(){
 room=joint<0.?-joint-1.:.78; P=pos; N=normal; C=pigment; M=int(type+.1);
 if(M==36){
  float h=pos.y-.301;
  float u=sin(11.*pos.x+pos.z*47.+time*4.5);
  if(h>.0){
   P.x+=u*.013*h;P.y+=h*(.04*sin(time*4.)+.02*u);
   P.z+=h*.012*cos(pos.y*2.2+time*5.);
  }else if(joint<0.)P.y=pos.y-joint-.51-mod(-.51-joint+time*2.14,1.18);
 }
 if(M==47&&graduating<.5){gl_Position=vec4(2.,2.,2.,1.);return;}
 if((M==36&&season==3)||(M==20&&season!=3)||M==24||(M==15&&(season==1||season==3||detail<.5))){
  gl_Position=vec4(2.,2.,2.,1.);return;
 }
 if(joint>0.){
  int actor=int(joint)/16, j=int(joint)%16;
  vec4 a=texelFetch(motion,ivec2(0,actor),0), b=texelFetch(motion,ivec2(1,actor),0);
  vec4 chat=texelFetch(motion,ivec2(0,actor+256),0);
  int act=int(texelFetch(motion,ivec2(1,actor+256),0).x+.5);
  if(b.x<=0.||(j==14&&act!=12&&climate.x<.1)){gl_Position=vec4(2.,2.,2.,1.);return;}
  float greeting=texelFetch(motion,ivec2(1,actor+256),0).z;
  float stride=clamp(b.z,0.,1.),phase=b.y, k=(j==3||j==4||j==6||j==9)?-1.:1.;
  if(j>0&&j<5){
   if(j==2||j==4){
    mat2 bend=rot(stride*(.06+(act==4?1.09:.61)*max(0.,-k*sin(phase))));
    P.yz=bend*(P.yz-vec2(.48,.013))+vec2(.48,.013);N.yz=bend*N.yz;
   }
   mat2 swing=rot(stride*(-(act==4?.57:.36)*k*cos(phase)-.28*max(0.,-k*sin(phase))));
   P.yz=swing*(P.yz-vec2(.882,0))+vec2(.882,0);N.yz=swing*N.yz;P.y+=b.w*P.z*(1.-smoothstep(.08,.88,P.y));
  }else if(j==15){
   P.y+=stride*(act==4?.145:.025)*abs(sin(phase+.58));P.x+=.026*stride*sin(phase);
  }else if(j>=10){
   if(j==13&&act==7){
    float t=clamp((mod(time,2.48)-.24)/1.99,0.,1.);
    if(mod(time,4.96)>2.48)t=1.-t;
    t*=texelFetch(motion,ivec2(1,actor+256),0).y;P.z+=t*6.96;P.y+=5.24*t*(1.-t);
    P.x+=.29*sin(3.14159*t);
   }else if(j==13&&act==1){
    float page=smoothstep(.0,.92,mod(time+float(actor),5.8));
    mat2 flip=rot(2.593*page);
    P.xy=flip*(P.xy-vec2(0.,1.093-.716*(.436-P.z)))+vec2(0.,1.093-.716*(.436-P.z));
    N.xy=flip*N.xy;
   }else if(act==2&&j!=12){
    P.y+=.027*sin(10.*time+3.*float(j)+phase)*smoothstep(.15,.36,P.z);
   }else if((act==3||act==9)&&j!=14){
    float lift=act==9?smoothstep(.13,.74,cos(time*1.11+phase)):smoothstep(.56,.95,sin(time*1.18+phase));
    vec2 shift=act==9?vec2(.427,-.049):vec2(.245,-.051);
    float f=j==12?1.:smoothstep(.14,.324,P.z);
    P.yz+=shift*f*lift;
    if(act==3)P.x-=.065*f*lift;
   }else if(act==7||act==8){
    float reach=cos(time*1.26677)*(act==7?1.:-1.);
    P.y+=smoothstep(.16,.5,P.z)*(.12-.12*reach+.058*sin(2.53354*time));
   }else if(act==10&&j==12){P.y-=.039*(abs(sin(phase))-.73)*stride;}

  }else if(j>4&&j!=7){
   float gesture=chat.y*(k>0.?1.:.26);
   if(j>=8){
    mat2 elbow=rot(-1.22*gesture);
    P.yz=elbow*(P.yz-vec2(1.074,-.012))+vec2(1.074,-.012);N.yz=elbow*N.yz;
   }
   mat2 arm=rot(stride*(act==4?.615:.30)*k*cos(phase)-.66*gesture);
   P.yz=arm*(P.yz-vec2(1.287,0))+vec2(1.287,0);N.yz=arm*N.yz;
   if(greeting>0.&&k>0.){
    mat2 wave=rot(greeting*(2.47+.32*sin(time*9.+float(actor))));
    P.xy=wave*(P.xy-vec2(.193,1.287))+vec2(.193,1.287);N.xy=wave*N.xy;
   }
  }else{
   P.x+=.016*sin(phase)*b.z;
   if(j==7){
    P.y=1.505+(P.y-1.505)*(1.+1.76*chat.w)-.006*chat.w;
    P.x*=1.+.19*chat.w;
   }
   if(P.y>1.32){
    float turnAway=.21*sin(time*.99+float(actor)*6.)*(1.-.85*chat.x);
    mat2 head=rot(turnAway);P.xz=head*P.xz;N.xz=head*N.xz;
    mat2 nod=rot(chat.z+((act==1||act==2)?.258+.036*sin(time*2.+phase):act==5?.108*sin(phase*1.95):act==9?.044:0.));
    P.yz=nod*(P.yz-vec2(1.395,0))+vec2(1.395,0);N.yz=nod*N.yz;
   }
  }
  mat2 turn=rot(-a.w);P.xz=turn*P.xz;N.xz=turn*N.xz;P=P*b.x+a.xyz;
 }else if(M==23){
 if(season==2&&detail>.5){
   float u=mod(time+floor(joint*.063)*2.7,17.);
   float spin=smoothstep(0.,.7,u)*(1.-smoothstep(3.2,4.4,u));
   float a=3.77*u+joint*2.;
   P+=spin*vec3(1.25*sin(a),.34+1.34*sin(.711*u),1.1*cos(a));
 }
  if(season==0)C=vec3(1.,.72+.25*C.g,.83+.1*C.g);
 }else if(M==15||M==24){
  if(season==3)C=vec3(.97,.985,1.);
  if(season==0)C=vec3(1.,.63+.32*C.g,.84+.1*C.g);
  float rate=season==3?1.02:season==0?.58:.85;
  P.y=pos.y+joint+mod(-joint-time*(rate+.2*sin(joint)),21.)-4.;
  P.x+=(season==3?.35:1.)*(sin(P.y*.8+P.z)*.92+2.*sin(time*.61+P.z*.12));
  P.z+=sin(P.y*2.+P.x)*.16;
  if(season==2){
   float cycle=mod(time+floor(pos.x*.14)*1.8,13.);
   float lift=smoothstep(0.,1.,cycle)*(1.-smoothstep(3.5,5.,cycle));
   float a=time*3.91+joint;
   P.xz+=lift*vec2(1.22*cos(a)+cycle*.65,1.32*sin(a));
   P.y+=lift*(1.14+.65*cos(a*.43));
  }
 }else if(M==25){
  if(season!=1||climate.x>.5){gl_Position=vec4(2.,2.,2.,1.);return;}
  float a=time*.85+joint;
  P+=vec3(1.6*cos(a),.48*sin(a*2.3),.87*sin(a));
  float flap=sin(time*18.+joint);
  P+=vec3(N.x*(.68+.32*flap),N.y*flap*1.7,N.z);N=vec3(0.,1.,0.);
 }else if(M==16){
  P.x=pos.x+100.+joint+mod(-100.-joint+time*4.+63.,126.)-63.;
  P.y+=.33*sin(time*5.+P.x*2.1)+.6*sin(P.x*.2);
 }
 gl_Position=vp*vec4(P,1.);
}
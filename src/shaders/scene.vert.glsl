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
 if((M==36&&season==3)||(M==20&&season!=3)||(M==24&&season!=3)||(M==15&&season==1)){
  gl_Position=vec4(2.,2.,2.,1.);return;
 }
 if(joint>0.){
  int actor=int(joint)/16, j=int(joint)%16;
  vec4 a=texelFetch(motion,ivec2(0,actor),0), b=texelFetch(motion,ivec2(1,actor),0);
  vec4 chat=texelFetch(motion,ivec2(0,actor+256),0);
  float stride=clamp(b.z,0.,1.),phase=b.y, k=(j==3||j==4||j==6||j==9)?-1.:1.;
  if(j>0&&j<5){
   if(j==2||j==4){
    mat2 bend=rot(stride*(.06+.61*max(0.,-k*sin(phase))));
    P.yz=bend*(P.yz-vec2(.48,.013))+vec2(.48,.013);N.yz=bend*N.yz;
   }
   mat2 swing=rot(stride*(-.36*k*cos(phase)-.28*max(0.,-k*sin(phase))));
   P.yz=swing*(P.yz-vec2(.882,0))+vec2(.882,0);N.yz=swing*N.yz;P.y+=b.w*P.z*(1.-smoothstep(.08,.88,P.y));
  }else if(j>4&&j!=7){
   float gesture=chat.y*(k>0.?1.:.26);
   if(j>=8){
    mat2 elbow=rot(-1.22*gesture);
    P.yz=elbow*(P.yz-vec2(1.074,-.012))+vec2(1.074,-.012);N.yz=elbow*N.yz;
   }
   mat2 arm=rot(stride*.30*k*cos(phase)-.66*gesture);
   P.yz=arm*(P.yz-vec2(1.287,0))+vec2(1.287,0);N.yz=arm*N.yz;
  }else{
   P.x+=.016*sin(phase)*b.z;
   if(j==7){
    P.y=1.505+(P.y-1.505)*(1.+1.76*chat.w)-.006*chat.w;
    P.x*=1.+.19*chat.w;
   }
   if(P.y>1.32){
    float turnAway=.21*sin(time*.99+float(actor)*6.)*(1.-.85*chat.x);
    mat2 head=rot(turnAway);P.xz=head*P.xz;N.xz=head*N.xz;
    mat2 nod=rot(chat.z);
    P.yz=nod*(P.yz-vec2(1.395,0))+vec2(1.395,0);N.yz=nod*N.yz;
   }
  }
  mat2 turn=rot(-a.w);P.xz=turn*P.xz;N.xz=turn*N.xz;P=P*b.x+a.xyz;
 }else if(M==23){
  if(season==0)C=vec3(1.,.72+.25*C.g,.83+.1*C.g);
 }else if(M==15||M==24){
  if(season==3)C=vec3(.97,.985,1.);
  if(season==0)C=vec3(1.,.63+.32*C.g,.84+.1*C.g);
  float rate=season==3?1.02:season==0?.58:.85;
  P.y=pos.y+joint+mod(-joint-time*(rate+.2*sin(joint)),21.)-4.;
  P.x+=(season==3?.35:1.)*(sin(P.y*.8+P.z)*.92+2.*sin(time*.61+P.z*.12));
  P.z+=sin(P.y*2.+P.x)*.16;
 }else if(M==25){
  if(season!=1){gl_Position=vec4(2.,2.,2.,1.);return;}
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

((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={pl:function pl(d,e){this.a=d
this.$ti=e},Aw:function Aw(d,e){this.a=d
this.b=e},
dZl(d,e){var x=new A.kE(d,420,C.e.a5(Date.now(),1000),0,!0)
x.ax=new A.nT(e)
x.at=new A.nT(e)
x.ay=e.length
return x},
kE:function kE(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.e=f
_.f=$
_.ax=_.at=_.Q=_.y=_.w=null
_.ay=g
_.ch=h},
uH:function uH(d,e){this.a=d
this.b=e},
aC_:function aC_(d){this.a=d
this.b=0
this.c=8},
a3w:function a3w(d,e,f,g){var _=this
_.z=$
_.Q=d
_.as=!1
_.a=e
_.b=f
_.c=g
_.e=_.d=0
_.f=!1
_.r=null
_.w=0},
cVo(){return new A.aAv()},
aAv:function aAv(){var _=this
_.b=-1
_.d=_.c=$
_.e=0
_.k1=_.id=_.go=_.fy=_.fx=_.fr=_.dy=_.dx=_.db=_.cy=_.cx=_.CW=_.ch=_.ay=_.ax=_.at=_.as=_.Q=_.z=_.y=_.x=_.w=_.r=_.f=$},
aAS:function aAS(d,e,f){this.a=d
this.b=e
this.c=f},
aAT:function aAT(d,e,f){this.a=d
this.b=e
this.c=f},
aAR:function aAR(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aAI:function aAI(d,e){this.a=d
this.b=e},
aAG:function aAG(d,e,f){this.a=d
this.b=e
this.c=f},
aAJ:function aAJ(){},
aAF:function aAF(){},
aAH:function aAH(){},
aAE:function aAE(d,e,f){this.a=d
this.b=e
this.c=f},
aAB:function aAB(d){this.a=d},
aAz:function aAz(d){this.a=d},
aAA:function aAA(d){this.a=d},
aAD:function aAD(d){this.a=d},
aAC:function aAC(){},
aAx:function aAx(d,e,f){this.a=d
this.b=e
this.c=f},
aAw:function aAw(){},
aAy:function aAy(d){this.a=d},
aAQ:function aAQ(d){this.a=d},
aAO:function aAO(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aAK:function aAK(){},
aAP:function aAP(d){this.a=d},
aAL:function aAL(){},
aAM:function aAM(d,e){this.a=d
this.b=e},
aAN:function aAN(d,e,f){this.a=d
this.b=e
this.c=f},
d0W(d){var x,w=B.c([],y.t)
for(x=d;x>=128;){w.push(x&127|128)
x=C.e.a5(x,128)}w.push(x)
return new Uint8Array(B.ea(w))},
ai3:function ai3(d,e,f,g,h,i){var _=this
_.z=$
_.as=_.Q=!1
_.ch=_.ay=_.ax=_.at=0
_.CW=d
_.cx=e
_.cy=f
_.a=g
_.b=h
_.c=i
_.e=_.d=0
_.f=!1
_.r=null
_.w=0},
api:function api(d,e){this.a=d
this.b=e},
dja(d){var x,w,v,u="Invalid dictionary size "
if(d===0)throw B.y(A.eG(u+d))
if(d===4294967295)return 40
x=d
w=0
for(;;){v=x&1
if(!(v===0&&x>3))break
x=x>>>1;++w}if(x!==2&&x!==3||w<11||w>30)throw B.y(A.eG(u+d))
return(w-11<<1|v)>>>0},
bvd:function bvd(d,e){this.a=d
this.b=e},
ahI:function ahI(){},
au_:function au_(d,e){this.a=d
this.b=e},
deV(d){var x
if(B.K(d)<1980)x=B.ah(1980,1,1,0,0,0,0)
else x=B.K(d)>2107?B.ah(2107,12,31,23,59,58,0):d
return x},
dfe(d){var x
if(d==null)return null
x=A.deV(d)
return((B.n9(x)<<3|B.na(x)>>>3)&255)<<8|((B.na(x)&7)<<5|B.Cw(x)/2|0)&255},
dfc(d){var x
if(d==null)return null
x=A.deV(d)
return(((B.K(x)-1980&127)<<1|B.U(x)>>>3)&255)<<8|((B.U(x)&7)<<5|B.aa(x))&255},
cYy(){return new A.bw5()},
cYz(d){return A.jd(d>=0&&d<32768?d+64:null)},
dcf(d,e,f,g){var x=e.b,w=f.y==null?0:18,v=d.gaH(),u=f.y
if(u==null)u=null
else u=new A.ais(e,u,new Uint8Array(16384),D.ae)
return new A.bw8(d,e,f,g,x-w,v,u)},
bAh:function bAh(){this.a=0},
auA:function auA(d){var _=this
_.a=$
_.r=_.f=_.e=_.d=_.c=_.b=0
_.y=_.x=_.w=null
_.z=6
_.as=_.Q=!1
_.at=d
_.ax=null
_.ay=1
_.ch=!1
_.CW=0
_.cx=""
_.dx=_.db=_.cy=0
_.dy=!0
_.fr=!1},
ckB:function ckB(d,e){var _=this
_.a=d
_.d=_.c=_.b=$
_.e=e},
bw5:function bw5(){var _=this
_.a=$
_.c=_.b=null
_.e=$
_.x=_.w=null},
bw7:function bw7(d,e,f){this.a=d
this.b=e
this.c=f},
bw6:function bw6(){},
bw8:function bw8(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=$
_.x=0
_.y=$
_.z=null
_.Q=!1
_.as=null},
bAg:function bAg(d,e,f){var _=this
_.b=d
_.d=_.c=0
_.e=e
_.a=f},
ais:function ais(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.f=_.e=0
_.a=g},
bw1:function bw1(){},
Vx:function Vx(d){this.a=d
this.c=this.b=0},
ckA:function ckA(){},
d7m(d,e,f,g,h){var x=A.cYX(),w=A.cYX(),v=A.cYX(),u=new Uint16Array(16),t=new Uint32Array(573),s=new Uint8Array(573)
x=new A.aEP(d,g,x,w,v,u,t,s)
x.aQh(f,e,h)
x.aHv(D.n8)
return x},
d7n(d,e,f,g){var x=d[e*2],w=d[f*2]
if(x>=w)x=x===w&&g[e]<=g[f]
else x=!0
return x},
cYX(){return new A.bQz()},
e8B(d,e,f){var x,w,v,u,t,s,r,q=new Uint16Array(16)
for(x=0,w=1;w<=15;++w){x=x+f[w-1]<<1>>>0
q[w]=x}for(v=d.$flags|0,u=0;u<=e;++u){t=u*2
s=d[t+1]
if(s===0)continue
r=q[s]
q[s]=r+1
r=A.e8C(r,s)
v&2&&B.E(d)
d[t]=r}},
e8C(d,e){var x,w=0
do{x=A.nA(d,1)
w=(w|d&1)<<1>>>0
if(--e,e>0){d=x
continue}else break}while(!0)
return A.nA(w,1)},
dcV(d){return d<256?$.d3I()[d]:$.d3I()[256+A.nA(d,7)]},
cZq(d,e,f,g,h){return new A.c9N(d,e,f,g,h)},
nA(d,e){if(d>=0)return C.e.u7(d,e)
else return C.e.u7(d,e)+C.e.cX(2,(~e>>>0)+65536&65535)},
JX:function JX(d,e){this.a=d
this.b=e},
aEP:function aEP(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=null
_.e=_.d=0
_.x=_.w=_.r=_.f=$
_.y=2
_.id=_.go=_.fy=_.fx=_.fr=_.dy=_.dx=_.db=_.cy=_.cx=_.CW=_.ch=_.ay=_.ax=_.at=_.as=_.Q=$
_.k1=0
_.p3=_.p2=_.p1=_.ok=_.k4=_.k3=_.k2=$
_.p4=f
_.R8=g
_.RG=h
_.rx=i
_.ry=j
_.x1=_.to=$
_.x2=k
_.al=_.ai=_.ae=_.ac=_.I=_.bd=_.aL=_.y2=_.y1=_.xr=$},
pv:function pv(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bQz:function bQz(){this.c=this.b=this.a=$},
c9N:function c9N(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
VA:function VA(d){var _=this
_.c=_.b=_.a=0
_.d=d
_.f=_.e=0
_.r=!1
_.w=32},
VB:function VB(d,e){var _=this
_.a=d
_.d=_.c=_.b=0
_.e=e},
dch(c8,c9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=c9.b,c4=A.e7O(c9.x,c3),c5=A.dcl(),c6=A.dcl(),c7=new Uint32Array(256)
c7=new A.bwM(c5,c6,c7,new Uint32Array(1024))
x=new Uint32Array(198)
w=new Uint32Array(3)
v=new Uint32Array(3)
u=new Uint32Array(3)
if(c4==null)t=null
else{t=C.e.f4(c8,c4.a)+1
s=new Uint32Array(t)
r=new Uint32Array(t)
t=new A.bwJ(s,r,new Uint32Array(t))}s=A.dcp(c9)?C.e.cX(1,c9.c):8
s=new Uint8Array(s)
r=$.hM()===C.c7?0:7
q=new Uint32Array(4096)
p=new Uint32Array(4096)
o=new Uint32Array(3)
n=new Uint32Array(3)
m=new Int32Array(4099)
l=new Uint32Array(4099)
k=new Uint32Array(4099)
j=new Uint32Array(4099)
i=new Uint32Array(12297)
h=new Uint32Array(256)
g=new Uint32Array(36)
f=new Uint32Array(53)
e=new Uint32Array(32)
d=new Uint32Array(256)
a0=new Uint32Array(36)
a1=new Uint32Array(53)
a2=new Uint32Array(32)
a3=J.lK(C.H.gcw(s))
a4=c9.a
a5=a4<2||a4>=4||A.bwP(c9)?C.e.cX(1,c9.c):1
a5=new Uint32Array(a5)
a6=a4===1||a4>=4||A.bwP(c9)?C.e.cM(1,c9.d):1
a6=new Uint32Array(a6)
a7=a4>=4
a8=a7?C.e.cM(1,c9.d-1)-1:0
if(a7)a7=2
else a7=A.bwP(c9)?1:0
a9=c3<17
b0=a9?c3:17
b1=c9.w
b2=b1===3
if(b2){b3=C.e.cX(1,a9?c3:17)
a9=b3}else a9=1
a9=new Uint32Array(a9)
b3=b2?3:4
b4=A.e7Q(c9)
b5=c9.c
if(b1<4)b1=4
b6=A.JB(c9)
b7=C.e.cX(1,A.JB(c9))
b8=C.e.cX(1,A.JB(c9))
b9=C.e.cX(1,C.e.cX(1,A.JB(c9)))
c0=C.e.cM(1,A.JB(c9)-3)
c1=A.JB(c9)
c2=A.dcp(c9)?C.e.cX(1,b5):1
s=new A.bwN(c9,a5,a6,b4,64-b5,b1,b6,b7,b8-1,b9-1,c0,56-b5+c1,a8,a7,b3,b0,a9,new Uint32Array(c2),s,a3,r,q,p,o,n,m,l,k,j,i,new A.bwR(h,g,f,e,d,a0,a1,a2),new A.bwQ())
r=b2?3:4
q=new Uint8Array(c8+32)
r=r===3?3:4
B.hQ(q)
r=C.e.f4(c8,r)
r=new Uint32Array((r+2)*4)
p=new Uint32Array(64)
o=new Uint32Array(32)
n=new Uint32Array(64)
m=new Int16Array(53)
l=new Uint8Array(512)
k=new Uint16Array(53)
j=new Uint32Array(54)
p=new A.bwV(p,o,n,m,l,k,j,new Uint8Array(512),new A.a_P(A.Jz(9,36),A.Jz(9,36)),new A.a_P(A.Jz(8,32),A.Jz(8,32)),new A.a_P(A.Jz(9,53),A.Jz(9,53)))
o=C.e.aW(c8,1)
o=new Uint8Array(c8+o+1024)
n=a4===5
c3=n&&c3>=17
m=A.djd(c9)
p.Q=a4
c7.w=A.emP(c9)
c7.x=a4===0&&c9.f>0
c7.Q=A.djd(c9)
c7.as=a4<3
c6.c=c5.c=n&&c9.r>=2
s.eH()
return new A.bwu(c7,s,new A.bwT(q,r),p,new A.bwS(x),o,c4,t,c3,w,v,u,m,null)},
VC(d,e,f,g){var x=e?1:0,w=x|f<<1|g<<3
d.b6(w&255)
d.b6(w>>>8&255)
d.b6(w>>>16&255)},
e7I(d,e,f){var x,w=d[e]
for(x=e+1;x<f;++x)if(d[x]!==w)return!1
return!0},
bwu:function bwu(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n
_.Q=o
_.as=p
_.at=!0
_.ax=q},
dci(){var x=new Uint32Array(1024),w=new Uint32Array(1024)
return new A.bwv(x,w,new Uint32Array(1024))},
bwv:function bwv(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=0},
ai9:function ai9(d,e,f,g,h,i,j,k){var _=this
_.y=d
_.as=e
_.cx=_.CW=_.ch=_.ay=_.ax=_.at=$
_.cy=f
_.db=g
_.dx=h
_.dy=$
_.go=_.fy=_.fx=_.fr=0
_.id=!1
_.k1=0
_.k2=$
_.k3=!1
_.a=i
_.b=j
_.c=k
_.e=_.d=0
_.f=!1
_.r=null
_.w=0},
cYA:function cYA(d,e,f,g,h,i,j,k,l,m){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m},
dck(d,e,f,g,h,i){var x,w,v,u,t,s,r,q
if(f&&e<256)x=0
else if(e>=256&&e<65792)x=1
else x=e<4294967295?2:3
if(i===0)w=0
else if(i<256)w=1
else{v=i<65536?2:3
w=v}d.b6(40)
d.b6(181)
d.b6(47)
d.b6(253)
v=f?32:0
u=g?4:0
d.b6((x<<6|v|u|w)>>>0)
if(!f)d.b6(h-10<<3>>>0)
t=D.yd[w]
for(s=0;s<t;++s)d.b6(C.e.n7(i,s<<3>>>0)&255)
r=x===1?e-256:e
q=x===0?1:C.e.cX(1,x)
for(s=0;s<q;++s){d.b6(C.e.S(r,256))
r=C.e.a5(r,256)}},
bwA:function bwA(d,e,f){this.a=d
this.b=e
this.c=f},
JA(d){return new A.aid(d,null,null)},
diu(d,a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
if(a0>=a1)A.efW()
for(x=a2.$flags|0,w=a3;w>=0;--w){x&2&&B.E(a2)
a2[w]=0}v=B.hQ(d)
u=(d[a0]&15)+5
if(u>a4)A.eaT(u,a4)
t=C.e.cX(1,u)
s=t+1
r=u+1
q=a3+1
p=t
o=4
n=0
m=!1
for(;;){if(!(s>1&&n<=a3))break
if(m){for(l=0,k=3;k===3;){k=A.d_c(v,a0,a1,o,2)
o+=2
l+=k}n+=l
if(n>q)A.egP()
if(n>a3)break}j=(p<<1>>>0)-1-s
i=r-1
h=A.d_c(v,a0,a1,o,i)
if(h<j){o+=i
g=h}else{g=A.d_c(v,a0,a1,o,r)
if(g>=p)g-=j
o+=r}f=g-1
s-=f<0?-f:f
if(s<0)A.eeN()
x&2&&B.E(a2)
a2[n]=f;++n
m=f===0
if(s<p){if(s<=1)break
r=C.e.ghJ(s)-1+1
p=C.e.cM(1,r-1)}}if(s!==1)A.eeM()
e=C.e.aW(o+7,3)
if(a0+e>a1)A.efX()
return new A.bwD(a2,n-1,u,e)},
ehf(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p,o=C.e.cX(1,g)
d.b=g
x=d.a
w=$.d5R()
A.d10(e,f,o,h,i)
for(v=i.$flags|0,u=x.$flags|0,t=0;t<o;++t){s=h[t]
r=i[s]
v&2&&B.E(i)
i[s]=r+1
q=g-w[r]
p=C.e.cM(r,q)
u&2&&B.E(x)
x[t]=(s|q<<8|p-o<<16)>>>0}},
d_c(d,e,f,g,h){var x,w,v,u
if(h===0)return 0
x=e+C.e.aW(g,3)
if(x+4<=f)w=d.getUint32(x,!0)
else for(w=0,v=0;v<4;++v){u=x+v
if(u<f)w|=C.e.cX(d.getUint8(u),v<<3>>>0)}return(w>>>(g&7)&C.e.cM(1,h)-1)>>>0},
d10(d,e,f,g,h){var x,w,v,u,t,s,r,q,p=f-1
for(x=h.$flags|0,w=g.$flags|0,v=p,u=0;u<=e;++u){t=d[u]
if(t===-1){w&2&&B.E(g)
g[v]=u;--v
x&2&&B.E(h)
h[u]=1}else{x&2&&B.E(h)
h[u]=t}}s=(f>>>1)+(f>>>3)+3
for(r=0,u=0;u<=e;++u){t=d[u]
for(q=0;q<t;++q){w&2&&B.E(g)
g[r]=u
do r=(r+s&p)>>>0
while(r>v)}}if(r!==0)A.efZ()},
efW(){return B.a4(A.JA("Table description is empty"))},
egP(){return B.a4(A.JA("Zero run runs past the last symbol"))},
eeN(){return B.a4(A.JA("Probabilities overshoot the table size"))},
eeM(){return B.a4(A.JA("Probabilities do not add up to the table size"))},
efX(){return B.a4(A.JA("Table description is truncated"))},
efZ(){return B.a4(A.JA("Table spread did not return to its start"))},
eaT(d,e){return B.a4(A.JA("Accuracy log "+d+" exceeds the "+e+" allowed here"))},
bwE:function bwE(d){this.a=d
this.b=0},
bwD:function bwD(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aid:function aid(d,e,f){this.a=d
this.b=e
this.c=f},
cYC(d){return new A.aic(d,null,null)},
d0Z(d,e,f){var x,w,v,u
if(e<=1)return 5
x=C.e.ghJ(e-1)-1-2
w=x>=0&&x<d?x:d
x=C.e.ghJ(e)-1+1
v=C.e.ghJ(f)-1+2
u=x<v?x:v
if(u>w)w=u
if(w<5)w=5
return w>d?d:w},
d0Y(d,e,a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=a3?-1:1,f=C.e.u7(a0,a2)
C.e.f4(0,a0)
C.e.cM(1,62-a2-20)
x=C.e.cM(1,20-a2)
w=new A.aie(a2,x)
w.aaj(1048576,0,0,a0)
v=C.e.cM(1,a2)
for(u=d.$flags|0,t=21-a2,s=v,r=0,q=0,p=0;p<=a1;++p){o=e[p]
if(o===a0)return!1
if(o===0){u&2&&B.E(d)
d[p]=0
continue}if(o<=f){u&2&&B.E(d)
d[p]=g;--s
continue}w.aeD(o)
n=w.f
m=C.e.f4(n,x)
if(m<8){l=n-m*x
k=D.cCM[m]
j=C.e.qg(k,a2)
i=C.e.cM(k&v-1,t)
n=!0
if(l<=j)if(l===j){h=w.r
if(h<=i)n=h===i&&w.w!==0}else n=!1
if(n)++m}if(m>q){q=m
r=p}u&2&&B.E(d)
d[p]=m
s-=m}x=d[r]
if(-s>=C.e.aW(x,1))A.efH(d,e,a0,a1,a2,g)
else{u&2&&B.E(d)
d[r]=x+s}return!0},
efH(d,e,a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=2097152,g=C.e.u7(a0,a2),f=C.e.u7(a0*3,a2+1)
for(x=d.$flags|0,w=a0,v=0,u=0;u<=a1;++u){t=e[u]
if(t===0){x&2&&B.E(d)
d[u]=0}else if(t<=g){x&2&&B.E(d)
d[u]=a3;++v
w-=t}else if(t<=f){x&2&&B.E(d)
d[u]=1;++v
w-=t}else{x&2&&B.E(d)
d[u]=-2}}s=C.e.cM(1,a2)
r=s-v
if(r===0)return
if(C.e.f4(w,r)>f){f=C.e.f4(w*3,r*2)
for(u=0;u<=a1;++u)if(d[u]===-2&&e[u]<=f){x&2&&B.E(d)
d[u]=1;++v
w-=e[u]}r=s-v}s=a1+1
if(v===s){for(q=0,p=0,u=0;u<=a1;++u){o=e[u]
if(o>p){p=o
q=u}}s=d[q]
x&2&&B.E(d)
d[q]=s+r
return}if(w===0){for(u=0;r>0;){n=d[u]
if(n>0){--r
x&2&&B.E(d)
d[u]=n+1}u=C.e.S(u+1,s)}return}s=C.e.cM(1,20-a2)
m=new A.aie(a2,s)
n=(s>>>1)-1
m.x=n
m.z=m.y=2097151
m.aaj(r*s+n,2097151,2097151,w)
for(u=0;u<=a1;++u)if(d[u]===-2){n=e[u]
l=C.e.f4(m.x,s)
m.aeD(n)
k=m.z+m.w
j=m.y+m.r+C.e.a5(k,h)
m.z=C.e.S(k,h)
m.y=C.e.S(j,h)
n=m.x+(m.f+C.e.a5(j,h))
m.x=n
i=C.e.f4(n,s)-l
if(i<1)throw B.y(A.cYC("Accuracy of "+a2+" is too small for "+a1+" symbols"))
x&2&&B.E(d)
d[u]=i}return},
cTE(d,e,f,g,h){var x,w,v,u,t,s,r=C.e.cM(1,h),q=h-5,p=r+1,o=h+1,n=d.$flags|0,m=e,l=r,k=4,j=0,i=!1
for(;;){if(!(j<=g&&p>1))break
if(i){x=j
for(;;){if(!(x<=g&&f[x]===0))break;++x}if(x>g)break
for(w=j;v=w+24,x>=v;w=v){q|=C.e.cM(65535,k)
u=m+1
n&2&&B.E(d)
d[m]=q&255
m=u+1
d[u]=q>>>8&255
q=q>>>16}for(;v=w+3,x>=v;w=v){q|=C.e.cM(3,k)
k+=2}q|=C.e.cM(x-w,k)
k+=2
if(k>16){u=m+1
n&2&&B.E(d)
d[m]=q&255
m=u+1
d[u]=q>>>8&255
q=q>>>16
k-=16}j=x}x=j+1
t=f[j]
s=(l<<1>>>0)-1-p
p-=t<0?-t:t;++t
if(t>=l)t+=s
q=(q|C.e.cM(t,k))>>>0
k+=o
if(t<s)--k
i=t===1
if(p<1)throw B.y(A.cYC("Probabilities overshoot the table size"))
while(p<l){--o
l=l>>>1}if(k>16){u=m+1
n&2&&B.E(d)
d[m]=q&255
m=u+1
d[u]=q>>>8&255
q=q>>>16
k-=16}j=x}if(p!==1)throw B.y(A.cYC("Probabilities do not add up to the table"))
n&2&&B.E(d)
d[m]=q&255
d[m+1]=C.e.aW(q,8)&255
return m+C.e.aW(k+7,3)-e},
Jz(d,e){var x=C.e.cM(1,d)
x=new Uint16Array(x)
return new A.bwC(x,new Int32Array(e*2))},
aic:function aic(d,e,f){this.a=d
this.b=e
this.c=f},
bwC:function bwC(d,e){var _=this
_.a=d
_.b=e
_.c=0
_.d=-1},
l0(d){return new A.aig(d,null,null)},
e7K(){var x=new Uint8Array(256),w=new Int16Array(256),v=new Uint8Array(64),u=new Uint16Array(256),t=new Uint32Array(13),s=new Uint32Array(64)
return new A.bwG(x,w,v,u,t,new A.bwE(s),new A.VA(new DataView(new ArrayBuffer(0))))},
ekZ(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o
if(e>=f)A.egf()
x=d[e]
w=h.a
if(x>=128){v=x-127
u=C.e.aW(v+1,1)
t=e+1
if(t+u>f)A.eci()
for(s=w.$flags|0,r=0;r<v;r+=2){q=d[t+(r>>>1)]
s&2&&B.E(w)
w[r]=q>>>4
p=r+1
if(p<v)w[p]=q&15}o=1+u}else{t=e+1
if(t+x>f)A.ebH()
v=A.eeV(d,t,x,w,h)
o=1+x}A.ebd(g,w,v,h.e)
return o},
eeV(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o=A.diu(d,e,e+f,h.b,255,6),n=h.f
A.ehf(n,o.a,o.b,o.c,h.c,h.d)
x=h.r
w=o.d
if(!x.SZ(d,e+w,f-w))A.egm()
v=n.a
u=n.b
t=x.m1(u)
s=x.m1(u)
if(x.r||x.b>x.w)A.egn()
for(n=g.$flags|0,r=0;;){if(r+2>=256)A.dgz()
q=v[t]
p=r+1
n&2&&B.E(g)
g[r]=q&255
t=(q>>>16)+x.m1(q>>>8&255)
x.a38()
if(x.r||x.b>x.w){r=p+1
g[p]=v[s]&255
break}if(p+2>=256)A.dgz()
q=v[s]
r=p+1
g[p]=q&255
s=(q>>>16)+x.m1(q>>>8&255)
x.a38()
if(x.r||x.b>x.w){p=r+1
g[r]=v[t]&255
r=p
break}}return r},
ebd(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h
if(f<1||f>=256)A.ego(f)
for(x=0,w=0;w<f;++w){v=e[w]
if(v>11)A.egq(v)
if(v>0)x+=C.e.cM(1,v-1)}if(x===0)A.ecC()
u=C.e.ghJ(x)-1+1
if(u>11)A.efY(u)
t=C.e.cM(1,u)
s=t-x
if(s<=0||(s&s-1)>>>0!==0)A.egr()
r=C.e.ghJ(s)
e.$flags&2&&B.E(e)
e[f]=r-1+1
q=d.c=f+1
for(r=g.$flags|0,v=12;v>=0;--v){r&2&&B.E(g)
g[v]=0}for(p=0;p<q;++p){v=e[p]
if(v>0){o=g[v]
n=C.e.cM(1,v-1)
r&2&&B.E(g)
g[v]=o+n}}m=g[1]
if(m<2||(m&1)!==0)A.egp(m)
for(l=0,v=1;v<=u;++v){k=g[v]
r&2&&B.E(g)
g[v]=l
l+=k}if(l!==t)A.egs()
j=d.a
d.b=u
for(o=j.$flags|0,n=u+1,p=0;p<q;++p){v=e[p]
if(v===0)continue
i=(p|n-v<<8)>>>0
k=C.e.cM(1,v-1)
h=g[v]
for(w=0;w<k;++w){o&2&&B.E(j)
j[h+w]=i}r&2&&B.E(g)
g[v]=h+k}},
egf(){return B.a4(A.l0("Tree description is empty"))},
eci(){return B.a4(A.l0("Direct weights are truncated"))},
ebH(){return B.a4(A.l0("Compressed weights are truncated"))},
egm(){return B.a4(A.l0("Weight bitstream is empty or unterminated"))},
egn(){return B.a4(A.l0("Weight bitstream lacks its two initial states"))},
dgz(){return B.a4(A.l0("Too many weights"))},
ecC(){return B.a4(A.l0("Every weight is zero"))},
egr(){return B.a4(A.l0("Weights do not complete a Huffman tree"))},
egs(){return B.a4(A.l0("Weights do not fill the table exactly"))},
ego(d){return B.a4(A.l0("Weight count "+d+" is out of range"))},
egq(d){return B.a4(A.l0("Weight "+d+" exceeds the longest code allowed"))},
egp(d){return B.a4(A.l0("A complete tree needs an even count of two or more longest codes, not "+d))},
efY(d){return B.a4(A.l0("Table log "+d+" is too large"))},
bwH:function bwH(d){this.a=d
this.c=this.b=0},
aig:function aig(d,e,f){this.a=d
this.b=e
this.c=f},
bwG:function bwG(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dcl(){var x=new Uint16Array(256),w=new Uint8Array(256),v=new Uint8Array(1024),u=new Uint32Array(256),t=new Uint32Array(514),s=new Uint16Array(514),r=new Uint8Array(514),q=new Uint16Array(514),p=new Uint32Array(192),o=new Uint32Array(192),n=new Uint32Array(14),m=new Uint16Array(12)
return new A.bwF(x,w,v,u,t,s,r,q,p,o,n,m,new Uint16Array(12))},
aif:function aif(d,e,f){this.a=d
this.b=e
this.c=f},
bwF:function bwF(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
_.a=d
_.b=e
_.c=!1
_.d=f
_.e=g
_.r=_.f=0
_.w=h
_.x=i
_.y=j
_.z=k
_.Q=l
_.as=m
_.at=n
_.ax=o
_.ay=p
_.ch=!1},
e7O(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
if(d<7||e<27)return null
x=7-(d/3|0)
w=e-x
if(w<6)w=6
else if(w>30)w=30
v=d>=8?32:64
if(d<4)u=4
else u=d>8?8:d
if(u>w)u=w
t=w-u
s=A.e7N(v,x)
r=A.bvT()
q=new Int32Array(64)
p=new Int32Array(64)
o=new Uint32Array(64)
n=C.e.cM(1,t+u)
m=new Uint32Array(n)
n=new Uint32Array(n)
l=C.e.cM(1,t)
k=new A.bwI(v,u,t,e,m,n,new Uint8Array(l),r,q,p,o,s)
k.ax=A.dcm(v,x,32)
return k},
e7N(d,e){return A.dcm(d,e,0)},
dcm(d,e,f){var x,w,v,u,t=d<64?d:64,s=e>0&&e<=t?t-e:0
for(x=s+e,w=f+32,v=s,u=0;v<x;++v)if(v>=f&&v<w)u=(u|C.e.cM(1,v-f))>>>0
return u},
e7L(d,e,f,g,h){return A.d11(d,e,f,g,h)},
e7M(d,e,f,g,h){var x,w,v=0
for(;;){x=e-v
if(x>f){w=g-v
x=w>h&&d[x-1]===d[w-1]}else x=!1
if(!x)break;++v}return v},
bwJ:function bwJ(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.f=_.e=_.d=0},
bwQ:function bwQ(){var _=this
_.a=null
_.f=_.e=_.d=_.c=_.b=0},
bwI:function bwI(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.x=k
_.y=l
_.z=m
_.Q=n
_.as=0
_.at=o
_.ch=_.ay=_.ax=0
_.CW=1},
djc(d){if(d<-131072)return-131072
if(d===0)return 3
return d>22?22:d},
djd(d){return d.a===5&&d.r>=2?d.r+5:6},
emP(d){var x
if(d.a!==5)return 64
x=d.r
if(x===0)x=32
else x=x===2?16:8
return x},
d1_(d,e){var x,w,v,u,t,s,r,q,p=A.djc(d),o=e<=262144?1:0,n=e<=131072?1:0,m=e<=16384?1:0,l=D.dfW[o+n+m]
o=p<0
x=(o?0:p)*7
w=l[x+6]
v=l[x]
u=l[x+1]
t=l[x+2]
s=6
for(;;){if(!(s<31&&C.e.cX(1,s)<e))break;++s}if(v>s)v=s
r=v+1
if(t>r)t=r
q=u-(w>=5?1:0)
if(q>v)u-=q-v
if(v<10)v=10
n=D.cP7[w]
m=l[x+3]
o=o?-p:l[x+5]
return new A.bwK(n,v,t,u,m,o,D.cVT[w],l[x+4],w+1)},
bwK:function bwK(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
dcn(d,e){var x=e<256?0:6,w=e>=1024?1:0,v=e>=16384?1:0
return d+x+3+w+v},
wi(d,e,f,g,h,i){var x,w,v=h>31?1:0,u=h>4095?1:0,t=1+v+u
if(t===1){d.$flags&2&&B.E(d)
d[e]=(i|h<<3)>>>0}else{x=i|(t===2?1:3)<<2|h<<4
for(v=d.$flags|0,w=0;w<t;++w){v&2&&B.E(d)
d[e+w]=x&255
x=x>>>8}}if(i===1){v=f[g]
d.$flags&2&&B.E(d)
d[e+t]=v
return t+1}if(h>0){v=e+t
C.H.d3(d,v,v+h,f,g)}return t+h},
dco(d,e,f,g,h,i,j){var x,w,v,u,t,s,r
if(h===3){x=f<256||j?0:1
w=10}else if(h===4){x=2
w=14}else{x=3
w=18}for(v=4+w,u=1,t=0;t<v;++t)u*=2
s=i+(x<<2>>>0)+f*16+g*u
for(v=d.$flags|0,t=0;t<h;++t){r=C.e.S(s,256)
v&2&&B.E(d)
d[e+t]=r
s=C.e.a5(s,256)}},
bwM:function bwM(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.r=_.f=_.e=!1
_.w=64
_.z=_.y=_.x=!1
_.Q=6
_.as=!1},
bwP(d){var x=d.a
return(x===2||x===3)&&d.b<=14},
dcp(d){var x=d.a
return(x===2||x===3)&&d.b>14},
JB(d){var x=d.e
if(x<4)return 4
return x>6?6:x},
e7Q(d){var x,w=C.e.cX(1,d.e)
if(d.a>=4)return w
x=C.e.cX(1,A.JB(d))
return w<x?w:x},
Dv(d,e){var x,w,v,u,t
for(x=d.length,w=d.$flags|0,v=0;v<x;++v){u=d[v]
t=u<=e?0:u-e
w&2&&B.E(d)
d[v]=t}},
bwO(d,e){var x,w,v,u,t,s
for(x=d.length,w=d.$flags|0,v=e+2,u=0;u<x;++u){t=d[u]
if(t===1)continue
s=t<v?0:t-e
w&2&&B.E(d)
d[u]=s}},
e7P(d,e,f,g,h){var x,w,v=0
for(;;){x=e-v
if(x>g){w=f-v
x=w>h&&d[x-1]===d[w-1]}else x=!1
if(!x)break;++v}return v},
bwN:function bwN(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n
_.Q=o
_.as=p
_.at=q
_.ax=r
_.ay=s
_.ch=t
_.CW=0
_.cx=u
_.cy=v
_.db=w
_.dx=x
_.dy=a0
_.fr=a1
_.fx=a2
_.fy=a3
_.go=a4
_.id=a5
_.k1=a6
_.k2=a7
_.k3=a8
_.k4=a9
_.ok=b0
_.p1=null
_.R8=_.p4=_.p3=_.p2=0
_.rx=_.RG=!1},
cYD(d,e,f){var x,w,v,u,t,s
for(x=d.$flags|0,w=e==null,v=0,u=0;u<f;++u){t=w?0:C.e.aW(e.b[u*2]+65536-1,16)
s=t!==0?C.e.cM(1,10-t):1
x&2&&B.E(d)
d[u]=s
v+=s}return v},
cYE(d){var x,w,v
for(x=d.length,w=0,v=0;v<x;++v)w+=d[v]
return w},
bwR:function bwR(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.w=_.r=_.f=_.e=0
_.x=h
_.y=i
_.z=j
_.Q=k
_.ch=_.ay=_.ax=_.at=_.as=0
_.CW=!1
_.dx=_.db=_.cy=_.cx=null},
djf(d,e,f){var x,w,v
if(e>3){x=d[1]
d.$flags&2&&B.E(d)
d[2]=x
d[1]=d[0]
d[0]=e-3
return}x=f?1:0
w=e-1+x
if(w===0)return
v=w===3?d[0]-1:d[w]
if(w>=2){x=d[1]
d.$flags&2&&B.E(d)
d[2]=x}x=d[0]
d.$flags&2&&B.E(d)
d[1]=x
d[0]=v},
emQ(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o=f.f
for(x=o.$flags|0,w=g;w<h;++w){v=w<<2>>>0
u=v+2
t=o[u]
s=o[v]===0
if(t<=3){r=t-1
q=r+(s?1:0)
p=q===3?e[0]-1:e[q]
q=r+(s?1:0)
if((q===3?d[0]-1:d[q])!==p){x&2&&B.E(o)
o[u]=p+3}}A.djf(d,o[u],s)
A.djf(e,t,s)}},
bwS:function bwS(d){var _=this
_.a=d
_.b=0
_.f=_.e=_.d=_.c=$},
dje(d){return d<64?$.d5S()[d]:A.Md(d)+19},
d0X(d){return d<128?$.d5T()[d]:A.Md(d)+36},
cYF(d,e,f,g,h,i,j,k){var x,w,v,u,t,s
for(x=0,w=0;w<=f;++w)if(e[w]!==0)x=w
if(d===1)v=0
else if(d===0)v=A.dcr(h,i,e,x)
else{u=A.dcq(g.r?g.b:g.a,e,x)
if(u<0)return k*10
v=C.e.aW(u,8)}for(t=j==null,w=0;w<=x;++w){s=e[w]
if(s!==0)v+=s*(t?w:j[w])}return v>>>3},
dcr(d,e,f,g){var x,w,v,u,t,s=8-e
for(x=0,w=0;w<=g;++w){v=d[w]
u=f[w]
t=$.d4O()
x+=u*t[C.e.cM(v!==-1?v:1,s)]}return x>>>8},
e7R(d,e,f){var x,w,v,u
for(x=0,w=0;w<=e;++w){v=d[w]
u=C.e.f4(256*v,f)
if(v!==0&&u===0)u=1
x+=v*$.d4O()[u]}return x>>>8},
dcq(d,e,f){var x,w,v,u,t,s,r,q,p
if(d.d<f)return-1
x=d.c
w=x+1<<8>>>0
for(v=d.b,u=0,t=0;t<=f;++t){s=e[t]
if(s===0)continue
r=v[t*2]
q=C.e.aW(r,16)+1
p=(q<<8>>>0)-C.e.qg((q<<16>>>0)-(r+C.e.cM(1,x))<<8>>>0,x)
if(p>=w)return-1
u+=s*p}return u},
aij:function aij(d,e,f){this.a=d
this.b=e
this.c=f},
bwT:function bwT(d,e){var _=this
_.a=d
_.e=0
_.f=e
_.r=0},
a_P:function a_P(d,e){var _=this
_.a=d
_.b=e
_.r=_.f=_.e=_.d=_.c=!1},
bwV:function bwV(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n
_.Q=3
_.ax=_.at=_.as=0},
d12(d,e){return e===0?d:((d&D.yq[32-e]-1)>>>0)*D.yq[e]},
eu(d,e,f,g){var x=d.getUint32(e,!0),w=d.getUint32(e+4,!0),v=f===4?2654435761:3474701532,u=D.d1H[f],t=x&65535,s=x>>>16,r=w&65535,q=u&65535,p=u>>>16,o=v&65535,n=t*q,m=C.e.a5(n,65536)+t*p+s*q,l=C.e.a5(m,65536)+t*o+s*p+r*q,k=(l&65535)+(C.e.a5(l,65536)+t*(v>>>16)+s*o+r*p+(w>>>16)*q&65535)*65536
if(g>=32)return C.e.me(k,g-32)
return k*D.yq[32-g]+C.e.me((n&65535)+(m&65535)*65536,g)},
emR(d,e){var x=d&65535,w=e&65535
return x*w+((d>>>16)*w+x*(e>>>16)&65535)*65536>>>0},
d11(d,e,f,g,h){var x,w=0
for(;;){x=f+w
if(!(x+4<=h&&e.getUint32(x,!0)===e.getUint32(g+w,!0)))break
w+=4}for(;;){x=f+w
if(!(x<h&&d[x]===d[g+w]))break;++w}return w},
aie:function aie(d,e){var _=this
_.a=d
_.b=e
_.z=_.y=_.x=_.w=_.r=_.f=_.e=_.d=_.c=0},
aia:function aia(d,e){this.a=d
this.b=e},
deB(d){var x,w,v,u,t,s=new Uint32Array(256)
for(x=0;x<256;++x){for(w=x,v=0,u=0;u<8;++u){t=(w>>>1|(v&1)<<31)>>>0
v=v>>>1
if((w&1)!==0){w=(t^3615952706)>>>0
v=(v^3379320725)>>>0}else w=t}s[x]=d?v:w}return s},
deA(d){var x,w,v,u,t,s,r,q,p,o=new Uint32Array(2048)
C.aJ.ez(o,0,256,$.cUS())
x=new Uint32Array(2048)
C.aJ.ez(x,0,256,$.cUR())
for(w=1;w<8;++w)for(v=(w-1)*256,u=w*256,t=0;t<256;++t){s=v+t
r=o[s]
q=x[s]
p=r&255
s=u+t
o[s]=((r>>>8|(q&255)<<24)^$.cUS()[p])>>>0
x[s]=(q>>>8^$.cUR()[p])>>>0}return d?x:o},
a4L:function a4L(){this.b=this.a=0},
ead(d,e){return new A.wG(d,e)},
dfB(d,e){var x=d&65535,w=e&65535
return x*w+((d>>>16)*w+x*(e>>>16)<<16>>>0)>>>0},
bvT(){var x=new A.bvS(0,0,new A.wG(0,0),new A.wG(0,0),new A.wG(0,0),new A.wG(0,0),new A.wG(0,0),new Uint8Array(32))
x.eH()
return x},
e7F(d,e,f){var x=$.axA()
x.a=e
x.b=f
x.jG(3266489917,668265295)
d.f9(0,x.a,x.b)
d.pC(31)
d.jG(2654435761,2246822535)},
wG:function wG(d,e){this.a=d
this.b=e},
bvS:function bvS(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.x=_.w=0
_.y=k
_.z=$},
d6b(d,e,f,g){var x,w,v,u=new A.ayp(d,g),t=new Uint8Array(16)
t[0]=1
x=new Uint8Array(16)
w=new Uint8Array(32)
v=A.dZ7(d)
C.H.iz(x,0,t)
u.d=new A.ayq(v,(d.length/4|0)+6,!0,x,w)
u.e=A.d8i(e)
return u},
ayp:function ayp(d,e){var _=this
_.a=d
_.c=e
_.f=_.e=_.d=$},
dZ7(d){var x,w,v,u,t,s,r,q=d.length,p=q/4|0
if(q!==16&&q!==24&&q!==32)throw B.y(B.hb(q,"key","Must be 16, 24 or 32 bytes"))
q=4*(p+7)
x=new Uint32Array(q)
for(w=0;w<p;++w){v=4*w
x[w]=(d[v]<<24|d[v+1]<<16|d[v+2]<<8|d[v+3])>>>0}for(v=p===8,w=p,u=1;w<q;++w){t=x[w-1]
s=C.e.S(w,p)
if(s===0){t=(C.bd[t>>>16&255]<<24|C.bd[t>>>8&255]<<16|C.bd[t&255]<<8|C.bd[t>>>24])^u<<24
r=u<<1
u=(u&128)!==0?r^283:r}else if(v&&s===4)t=C.bd[t>>>24]<<24|C.bd[t>>>16&255]<<16|C.bd[t>>>8&255]<<8|C.bd[t&255]
x[w]=(x[w-p]^t)>>>0}return x},
ayq:function ayq(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=32},
eG(d){return new A.mG(d,null,null)},
mG:function mG(d,e,f){this.a=d
this.b=e
this.c=f},
a3Z:function a3Z(d,e){this.a=d
this.b=e},
aCG:function aCG(){},
D2:function D2(d,e,f){var _=this
_.b=d
_.c=0
_.e=e
_.f=0
_.a=f},
a4K:function a4K(d){this.a=d},
a7P:function a7P(){},
nT:function nT(d){this.a=d},
iy(d,e,f,g){var x,w,v,u,t=new A.i2(e)
if(g==null)g=0
B.h2(g,"offset")
if(g<0)g=0
else{x=d.length
if(g>x)g=x}w=d.length-g
if(f==null)f=w
if(f<0||f>w)f=w
v=y.p.b(d)?d:new Uint8Array(B.ea(d))
u=J.fI(C.H.gcw(v),v.byteOffset+g,f)
t.b=u
t.d=u.length
return t},
i2:function i2(d){var _=this
_.b=null
_.c=0
_.d=$
_.a=d},
a90:function a90(){},
aOq:function aOq(d){this.a=d},
jd(d){var x=d==null?32768:d
return new A.tp(new Uint8Array(x),D.ae)},
tp:function tp(d,e){this.b=0
this.c=d
this.a=e},
n7:function n7(){},
d8i(d){var x,w=new Uint32Array(5),v=new Uint32Array(80)
w=new A.bjN(w,v,new Uint8Array(64))
w.eH()
v=new Uint32Array(5)
x=new Uint32Array(5)
w=new A.aNJ(w,v,x,new Uint8Array(20))
w.aB1(d)
return w},
dif(a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
if(a2<1)throw B.y(B.hb(a2,"iterations","Must be positive"))
x=A.d8i(a0)
w=x.a
v=w.b
u=w.a
t=x.b
s=[t,x.c]
r=new Uint8Array(a3)
q=new Uint8Array(4)
p=new Uint8Array(20)
o=new Uint32Array(5)
n=new Uint32Array(5)
for(m=v.$flags|0,l=a1.length,k=1,j=0;j<a3;++k,j+=20){q[0]=k>>>24
q[1]=k>>>16&255
q[2]=k>>>8&255
q[3]=k&255
w.l_(a1,0,l)
w.l_(q,0,4)
x.yf(p,0)
for(i=0;i<5;++i){h=4*i
o[i]=(p[h]<<24|p[h+1]<<16|p[h+2]<<8|p[h+3])>>>0
n[i]=o[i]}for(g=1;g<a2;++g){for(f=s.length,e=0;e<f;++e){d=s[e]
C.aJ.iz(v,0,o)
m&2&&B.E(v)
v[5]=2147483648
C.aJ.ei(v,6,15,0)
v[15]=672
C.aJ.iz(u,0,d)
w.a9c()
C.aJ.iz(o,0,u)}for(i=0;i<5;++i)n[i]=(n[i]^o[i])>>>0}C.aJ.iz(u,0,t)
i=w.d=0
w.e=64
for(;;){if(!(i<20&&j+i<a3))break
r[j+i]=C.e.me(n[i>>>2],24-8*(i&3))&255;++i}}return r},
bjN:function bjN(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=0},
aNJ:function aNJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
daQ(){var x=new Uint32Array(8),w=new Uint32Array(64)
x=new A.bjO(x,w,new Uint8Array(64))
x.eH()
return x},
bjO:function bjO(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=0},
cXb(d){return new Int16Array(B.ea(d))},
dZp(d,e){return(e<<8^D.iW[e>>>24&255^d&255])>>>0},
ebe(){var x,w=new Uint8Array(2048)
for(x=1;x<2048;++x)w[x]=C.e.ghJ(x)-1
return w},
Md(d){return C.e.ghJ(d)-1},
emK(d,e,f,g,h){var x,w,v,u=A.d1_(f,1099511627776)
if(g===0)x=0
else if(g<256)x=1
else{w=g<65536?2:3
x=w}d.b6(40)
d.b6(181)
d.b6(47)
d.b6(253)
w=h?32:0
d.b6(w|x|4)
if(!h)d.b6(u.b-10<<3>>>0)
for(v=0;v<D.yd[x];++v)d.b6(C.e.n7(g,v<<3>>>0)&255)
if(h)d.b6(0)},
egO(d,e){d.b6(e&255)
d.b6(e>>>8&255)
d.b6(e>>>16&255)
d.b6(e>>>24&255)},
ehH(d,e){var x,w,v,u,t=d.gaH()
try{x=d.gt(d)
if(x<=0)return
u=x<65536?x:65536
w=new Uint8Array(u)
while(!d.gh8()){v=d.oF(w,0,J.aD(w))
if(v<=0)break
e.l1(w,v)}}finally{d.hq(t)}},
eiW(d){var x,w,v,u
if(d instanceof A.i2)return A.eiV(d.fl(d.gt(0)).dv(),1)
x=d.gt(d)
for(w=1,v=0;x>0;){u=3800>x?x:3800
x-=u
while(--u,u>=0){w+=d.ev()
v+=w}w=C.e.S(w,65521)
v=C.e.S(v,65521)}return(v<<16|w)>>>0},
eiV(d,e){var x=A.eaV(d,e)
return x},
eaV(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=e&65535,l=e>>>16,k=d.length
for(x=0;k>0;){w=k<3800?k:3800
k-=w
v=x+w
u=v-8
for(;x<=u;m=n){m+=d[x]
t=m+d[x+1]
s=t+d[x+2]
r=s+d[x+3]
q=r+d[x+4]
p=q+d[x+5]
o=p+d[x+6]
n=o+d[x+7]
l=l+m+t+s+r+q+p+o+n
x+=8}for(;x<v;++x){m+=d[x]
l+=m}m=C.e.S(m,65521)
l=C.e.S(l,65521)}return(l<<16|m)>>>0},
hJ(d,e){var x,w,v=d.length
if(v>=32)return A.ebT(d,e)
e^=4294967295
for(x=0;v>=8;){w=x+1
e=D.eV[(e^d[x])&255]^e>>>8
x=w+1
e=D.eV[(e^d[w])&255]^e>>>8
w=x+1
e=D.eV[(e^d[x])&255]^e>>>8
x=w+1
e=D.eV[(e^d[w])&255]^e>>>8
w=x+1
e=D.eV[(e^d[x])&255]^e>>>8
x=w+1
e=D.eV[(e^d[w])&255]^e>>>8
w=x+1
e=D.eV[(e^d[x])&255]^e>>>8
x=w+1
e=D.eV[(e^d[w])&255]^e>>>8
v-=8}if(v>0)do{w=x+1
e=D.eV[(e^d[x])&255]^e>>>8
if(--v,v>0){x=w
continue}else break}while(!0)
return(e^4294967295)>>>0},
ebh(d){var x,w,v,u,t,s=new Uint32Array(8192)
for(x=0;x<256;++x)s[x]=d[x]
for(w=1;w<32;++w)for(v=(w-1)*256,u=w*256,x=0;x<256;++x){t=s[v+x]
s[u+x]=(t>>>8^s[t&255])>>>0}return s},
ebT(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=$.dgy
if(j==null)j=$.dgy=A.ebh(D.eV)
x=d.length
w=J.An(C.H.gcw(d),d.byteOffset,x)
v=e^4294967295
u=x-32
for(t=0;t<=u;){s=v^w.getUint32(t,!0)
r=w.getUint32(t+4,!0)
q=w.getUint32(t+8,!0)
p=w.getUint32(t+12,!0)
o=w.getUint32(t+16,!0)
n=w.getUint32(t+20,!0)
m=w.getUint32(t+24,!0)
l=w.getUint32(t+28,!0)
v=j[7936+(s&255)]^j[7680+(s>>>8&255)]^j[7424+(s>>>16&255)]^j[7168+(s>>>24)]^j[6912+(r&255)]^j[6656+(r>>>8&255)]^j[6400+(r>>>16&255)]^j[6144+(r>>>24)]^j[5888+(q&255)]^j[5632+(q>>>8&255)]^j[5376+(q>>>16&255)]^j[5120+(q>>>24)]^j[4864+(p&255)]^j[4608+(p>>>8&255)]^j[4352+(p>>>16&255)]^j[4096+(p>>>24)]^j[3840+(o&255)]^j[3584+(o>>>8&255)]^j[3328+(o>>>16&255)]^j[3072+(o>>>24)]^j[2816+(n&255)]^j[2560+(n>>>8&255)]^j[2304+(n>>>16&255)]^j[2048+(n>>>24)]^j[1792+(m&255)]^j[1536+(m>>>8&255)]^j[1280+(m>>>16&255)]^j[1024+(m>>>24)]^j[768+(l&255)]^j[512+(l>>>8&255)]^j[256+(l>>>16&255)]^j[l>>>24]
t+=32}for(;t<x;t=k){k=t+1
v=j[(v^d[t])&255]^v>>>8}return(v^4294967295)>>>0},
awB(d){return d instanceof A.mG||y.J.b(d)||y.Y.b(d)||y.G.b(d)||y.c.b(d)}},D
J=c[1]
B=c[0]
C=c[2]
A=a.updateHolder(c[21],A)
D=c[31]
A.pl.prototype={
i9(d,e){return new A.pl(J.Ao(this.a,e),e.i("pl<0>"))},
gt(d){return J.aD(this.a)},
h(d,e){return J.Mu(this.a,e)}}
A.Aw.prototype={
D(d,e){var x,w=this.b,v=e.a,u=w.h(0,v)
if(u!=null){this.a[u]=e
return}x=this.a
x.push(e)
w.m(0,v,x.length-1)},
gt(d){return this.a.length},
h(d,e){return this.a[e]},
m(d,e,f){var x,w
if(e.aug(0,0)||e.blv(0,this.a.length))return
x=this.b
w=this.a
x.W(0,w[e].a)
w[e]=f
x.m(0,f.glA(),e)},
iG(d){var x=this.b.h(0,d)
return x!=null?this.a[x]:null},
gE(d){return C.b.gE(this.a)},
gG(d){return C.b.gG(this.a)},
ga2(d){return this.a.length===0},
gaD(d){return this.a.length!==0},
gH(d){var x=this.a
return new J.e1(x,x.length,B.A(x).i("e1<1>"))}}
A.kE.prototype={
gaqS(){var x=this.f
return x===$?this.f=C.e.a5(Date.now(),1000):x},
kW(){var x,w
if(this.ax==null)this.h3()
x=this.ax
w=x==null?null:x.CJ()
return w==null?null:w.dv()},
h3(){var x,w
if(this.ax!=null)return
x=this.at
if(x!=null){w=x.CJ().dv()
this.ax=new A.nT(w)}}}
A.uH.prototype={
a_(){return"CompressionType."+this.b}}
A.aC_.prototype={
dA(d){var x,w
for(x=d.length,w=0;w<x;++w)this.jr(8,d[w])},
jr(d,e){var x,w=this,v=w.c,u=v===8
if(u&&d===8){w.a.b6(e&255)
return}if(u&&d===16){v=w.a
v.b6(C.e.aW(e,8)&255)
v.b6(e&255)
return}if(u&&d===24){v=w.a
v.b6(C.e.aW(e,16)&255)
v.b6(C.e.aW(e,8)&255)
v.b6(e&255)
return}if(u&&d===32){v=w.a
v.b6(C.e.aW(e,24)&255)
v.b6(C.e.aW(e,16)&255)
v.b6(C.e.aW(e,8)&255)
v.b6(e&255)
return}for(u=w.a;d>0;){--d
x=C.e.u7(e,d)
x=(w.b<<1|x&1)>>>0
w.b=x
v=w.c=v-1
if(v===0){u.b6(x)
w.c=8
w.b=0
v=8}}}}
A.a3w.prototype={
ga83(){var x=this.z
if(x===$)x=this.z=new A.D2(this.a,new Uint8Array(65536),D.ae)
return x},
oU(){var x,w,v,u,t,s,r,q=this
q.a7O()
for(x=q.Q;w=q.e,v=q.d,w-=v,w>0;){u=B.fg(q.b,v,v+w)
w=u.length
t=0
s=!1
for(;;){if(!(t<w&&!s))break
x.a7_(u[t])
v=x.w
v===$&&B.h()
r=x.d
r===$&&B.h()
s=v>=r;++t}q.d+=t
q.w+=t
if(s)if(!x.P2())B.a4(A.eG("bzip2: a block could not be coded"))}},
qG(){this.a7O()
var x=this.Q
if(!x.P2())B.a4(A.eG("bzip2: a block could not be coded"))
x.aoW()
this.ga83().ui()},
a7O(){var x=this
if(x.as)return
x.as=!0
x.Q.amR(x.ga83(),9)}}
A.aAv.prototype={
Gu(d,e){var x,w,v,u,t,s,r,q,p,o=this
o.b=d instanceof A.i2?d.gt(0):-1
o.amR(e,9)
for(x=null;!d.gh8();){w=d.gt(d)
v=w>0&&w<65536?w:65536
u=d.Ie(v)
if(u==null){if(x==null)x=new Uint8Array(65536)
t=d.oF(x,0,v)
if(t<=0)break
u=B.fg(x,0,t)}for(s=u.length,r=0;r<s;++r){o.a7_(u[r])
q=o.w
q===$&&B.h()
p=o.d
p===$&&B.h()
if(q>=p&&!o.P2())return!1}}o.aoW()
return!0},
amR(d,e){var x,w,v,u,t,s,r=this
if(e<1||e>9)throw B.y(B.hb(e,"blockSize100k","Must be 1 to 9"))
x=new A.aC_(d)
r.c=x
x.dA(D.Jw)
r.c.jr(8,48+e)
w=1e5*e
r.d=w-19
r.z=30
r.e=0
v=r.b
r.b=-1
if(v>=0&&v+C.e.aW(v,2)+64<w)w=v+C.e.aW(v,2)+64
r.at=new Uint32Array(w)
x=new Uint32Array(w+34)
r.ax=x
r.ay=new Uint32Array(65537)
r.ch=J.fI(C.aJ.gcw(x),0,null)
r.cx=J.d5Z(C.aJ.gcw(r.at),0,null)
r.dy=new Uint8Array(256)
r.as=r.y=0
r.id=new Uint8Array(18002)
r.k1=new Uint8Array(18002)
r.fr=B.cp(6,$.d14(),!1,y.p)
x=$.d13()
u=y.k
r.fx=B.cp(6,x,!1,u)
u=B.cp(6,x,!1,u)
r.fy=u
for(x=r.fx,t=r.fr,s=0;s<6;++s){t[s]=new Uint8Array(258)
x[s]=new Int32Array(258)
u[s]=new Int32Array(258)}x=B.cp(258,$.djh(),!1,y.y)
r.go=x
for(s=0;s<258;++s)x[s]=new Uint32Array(4)
r.aj_()},
P2(){var x=this,w=x.w
w===$&&B.h()
if(w===0){w=x.f
w===$&&B.h()
w=w===256}else w=!1
if(w)return!0
w=x.f
w===$&&B.h()
if(w<256)x.a76()
x.f=256
x.r=0
w=x.x
w===$&&B.h()
x.x=(w^4294967295)>>>0
if(!x.aEG())return!1
w=x.e
w=(w<<1|w>>>31)>>>0
x.e=w
x.e=(w^x.x)>>>0
w=x.y
w===$&&B.h()
x.y=w+1
x.aj_()
return!0},
aoW(){var x,w,v=this
if(!v.P2())throw B.y(A.eG("bzip2: a block could not be coded"))
x=v.c
x===$&&B.h()
x.dA(D.LI)
v.c.jr(32,v.e)
x=v.c
w=x.c
if(w!==8)x.jr(w,0)},
aj_(){var x=this
x.CW=new Uint8Array(256)
x.w=0
x.x=4294967295
x.f=256
x.r=0},
aEG(){var x,w=this,v=w.w
v===$&&B.h()
if(v>0)if(!w.aDI())return!1
if(w.w>0){v=w.c
v===$&&B.h()
v.dA(D.QP)
v=w.c
x=w.x
x===$&&B.h()
v.jr(32,x)
w.c.jr(1,0)
x=w.c
v=w.as
v===$&&B.h()
x.jr(24,v)
if(!w.aKZ())return!1
if(!w.b16())return!1}return!0},
aKZ(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=new Uint8Array(256)
d.cy=0
for(x=0;x<256;++x){w=d.CW
w===$&&B.h()
if(w[x]!==0){w=d.dy
w===$&&B.h()
v=d.cy
w.$flags&2&&B.E(w)
w[x]=v
d.cy=v+1}}w=d.cy
u=w+1
d.dx=new Int32Array(258)
for(x=0;x<w;++x)a0[x]=x
v=d.w
v===$&&B.h()
t=d.cx
s=d.dx
r=d.dy
q=d.ch
p=d.at
o=s.$flags|0
n=0
m=0
x=0
for(;x<v;++x){if(n>x)return!1
p===$&&B.h()
l=p[x]-1
if(l<0)l+=v
r===$&&B.h()
q===$&&B.h()
k=r[q[l]]
if(k>=w)return!1
if(a0[0]===k)++m
else{if(m>0){--m
for(;;n=j){j=n+1
if((m&1)!==0){t===$&&B.h()
t.$flags&2&&B.E(t)
t[n]=1
i=s[1]
o&2&&B.E(s)
s[1]=i+1}else{t===$&&B.h()
t.$flags&2&&B.E(t)
t[n]=0
i=s[0]
o&2&&B.E(s)
s[0]=i+1}if(m<2){n=j
break}m=C.e.a5(m-2,2)}m=0}h=a0[1]
a0[1]=a0[0]
for(g=1;k!==h;h=f){++g
f=a0[g]
a0[g]=h}a0[0]=h
t===$&&B.h()
i=g+1
t.$flags&2&&B.E(t)
t[n]=i;++n
e=s[i]
o&2&&B.E(s)
s[i]=e+1}}if(m>0){--m
for(;;n=j){j=n+1
if((m&1)!==0){t===$&&B.h()
t.$flags&2&&B.E(t)
t[n]=1
w=s[1]
o&2&&B.E(s)
s[1]=w+1}else{t===$&&B.h()
t.$flags&2&&B.E(t)
t[n]=0
w=s[0]
o&2&&B.E(s)
s[0]=w+1}if(m<2){n=j
break}m=C.e.a5(m-2,2)}}t===$&&B.h()
t.$flags&2&&B.E(t)
t[n]=u
w=s[u]
o&2&&B.E(s)
s[u]=w+1
d.db=n+1
return!0},
b16(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=this,b6={},b7=new Uint16Array(6),b8=new Int32Array(6),b9=b5.cy
b9===$&&B.h()
x=b9+2
for(b9=b5.fr,w=0;w<6;++w)for(v=0;v<x;++v){b9===$&&B.h()
u=b9[w]
u.$flags&2&&B.E(u)
u[v]=15}b9=b5.db
b9===$&&B.h()
if(b9<=0)return!1
if(b9<200)t=2
else if(b9<600)t=3
else if(b9<1200)t=4
else t=b9<2400?5:6
b6.a=0
for(u=x-1,s=b9,r=t,b9=0;r>0;b9=l){q=C.e.f4(s,r)
p=b9-1
o=b5.dx
n=0
for(;;){if(!(n<q&&p<u))break;++p
o===$&&B.h()
n+=o[p]}if(p>b9&&r!==t&&r!==1&&C.e.S(t-r,2)===1){o===$&&B.h()
n-=o[p];--p}for(o=b5.fr,--r,v=0;v<x;++v)if(v>=b9&&v<=p){o===$&&B.h()
m=o[r]
m.$flags&2&&B.E(m)
m[v]=0}else{o===$&&B.h()
m=o[r]
m.$flags&2&&B.E(m)
m[v]=15}l=p+1
b6.a=l
s-=n}for(b9=t===6,k=0,j=0;j<4;++j){for(w=0;w<t;++w)b8[w]=0
for(u=b5.fy,w=0;w<t;++w)for(v=0;v<x;++v){u===$&&B.h()
o=u[w]
o.$flags&2&&B.E(o)
o[v]=0}if(b9)for(u=b5.go,o=b5.fr,v=0;v<x;++v){u===$&&B.h()
m=u[v]
o===$&&B.h()
i=o[1][v]
h=o[0][v]
m.$flags&2&&B.E(m)
m[0]=(i<<16|h)>>>0
m[1]=(o[3][v]<<16|o[2][v])>>>0
m[2]=(o[5][v]<<16|o[4][v])>>>0}b6.a=0
for(k=0,g=0,f=0;;f=l){e={}
u=b5.db
if(f>=u)break
p=f+50-1
if(p>=u)p=u-1
for(w=0;w<t;++w)b7[w]=0
if(b9&&50===p-f+1){u={}
u.a=u.b=u.c=0
o=new A.aAS(b6,u,b5)
o.$1(0)
o.$1(1)
o.$1(2)
o.$1(3)
o.$1(4)
o.$1(5)
o.$1(6)
o.$1(7)
o.$1(8)
o.$1(9)
o.$1(10)
o.$1(11)
o.$1(12)
o.$1(13)
o.$1(14)
o.$1(15)
o.$1(16)
o.$1(17)
o.$1(18)
o.$1(19)
o.$1(20)
o.$1(21)
o.$1(22)
o.$1(23)
o.$1(24)
o.$1(25)
o.$1(26)
o.$1(27)
o.$1(28)
o.$1(29)
o.$1(30)
o.$1(31)
o.$1(32)
o.$1(33)
o.$1(34)
o.$1(35)
o.$1(36)
o.$1(37)
o.$1(38)
o.$1(39)
o.$1(40)
o.$1(41)
o.$1(42)
o.$1(43)
o.$1(44)
o.$1(45)
o.$1(46)
o.$1(47)
o.$1(48)
o.$1(49)
o=u.c
b7[0]=o&65535
b7[1]=o>>>16
o=u.b
b7[2]=o&65535
b7[3]=o>>>16
u=u.a
b7[4]=u&65535
b7[5]=u>>>16}else for(u=b5.fr,o=b5.cx;f<=p;++f){o===$&&B.h()
d=o[f]
for(w=0;w<t;++w){m=b7[w]
u===$&&B.h()
b7[w]=m+u[w][d]}}e.a=-1
for(a0=999999999,w=0;w<t;++w){a1=b7[w]
if(a1<a0){e.a=w
a0=a1}}g+=a0
u=e.a
b8[u]=b8[u]+1
o=b5.id
o===$&&B.h()
o.$flags&2&&B.E(o)
o[k]=u;++k
if(b9&&50===p-b6.a+1){u=new A.aAT(e,b6,b5)
u.$1(0)
u.$1(1)
u.$1(2)
u.$1(3)
u.$1(4)
u.$1(5)
u.$1(6)
u.$1(7)
u.$1(8)
u.$1(9)
u.$1(10)
u.$1(11)
u.$1(12)
u.$1(13)
u.$1(14)
u.$1(15)
u.$1(16)
u.$1(17)
u.$1(18)
u.$1(19)
u.$1(20)
u.$1(21)
u.$1(22)
u.$1(23)
u.$1(24)
u.$1(25)
u.$1(26)
u.$1(27)
u.$1(28)
u.$1(29)
u.$1(30)
u.$1(31)
u.$1(32)
u.$1(33)
u.$1(34)
u.$1(35)
u.$1(36)
u.$1(37)
u.$1(38)
u.$1(39)
u.$1(40)
u.$1(41)
u.$1(42)
u.$1(43)
u.$1(44)
u.$1(45)
u.$1(46)
u.$1(47)
u.$1(48)
u.$1(49)}else for(f=b6.a,o=b5.fy,m=b5.cx;f<=p;++f){o===$&&B.h()
i=o[u]
m===$&&B.h()
h=m[f]
a2=i[h]
i.$flags&2&&B.E(i)
i[h]=a2+1}l=p+1
b6.a=l}for(w=0;w<t;++w){u=b5.fr
u===$&&B.h()
u=u[w]
o=b5.fy
o===$&&B.h()
if(!b5.aPj(u,o[w],x,17))return!1}}if(!(k<32768&&k<=18002))return!1
a3=new Uint8Array(6)
for(f=0;f<t;++f)a3[f]=f
for(u=b5.k1,o=b5.id,f=0;f<k;++f){o===$&&B.h()
a4=o[f]
a5=a3[0]
for(a6=0;a4!==a5;a5=a7){++a6
a7=a3[a6]
a3[a6]=a5}a3[0]=a5
u===$&&B.h()
u.$flags&2&&B.E(u)
u[f]=a6}for(w=0;w<t;++w){for(u=b5.fr,a8=32,a9=0,f=0;f<x;++f){u===$&&B.h()
b0=u[w][f]
if(b0>a9)a9=b0
if(b0<a8)a8=b0}if(a9>17)return!1
if(a8<1)return!1
o=b5.fx
o===$&&B.h()
o=o[w]
u===$&&B.h()
b5.aPh(o,u[w],a8,a9,x)}b1=new Uint8Array(16)
for(u=b5.CW,f=0;f<16;++f){b1[f]=0
for(o=f*16,a6=0;a6<16;++a6){u===$&&B.h()
if(u[o+a6]!==0)b1[f]=1}}for(f=0;f<16;++f){u=b1[f]
o=b5.c
if(u!==0){o===$&&B.h()
o.jr(1,1)}else{o===$&&B.h()
o.jr(1,0)}}for(f=0;f<16;++f)if(b1[f]!==0)for(u=f*16,a6=0;a6<16;++a6){o=b5.CW
o===$&&B.h()
o=o[u+a6]
m=b5.c
if(o!==0){m===$&&B.h()
m.jr(1,1)}else{m===$&&B.h()
m.jr(1,0)}}u=b5.c
u===$&&B.h()
u.jr(3,t)
b5.c.jr(15,k)
for(f=0;f<k;++f){a6=0
for(;;){u=b5.k1
u===$&&B.h()
if(!(a6<u[f]))break
b5.c.jr(1,1);++a6}b5.c.jr(1,0)}for(w=0;w<t;++w){u=b5.fr
u===$&&B.h()
b2=u[w][0]
b5.c.jr(5,b2)
for(f=0;f<x;++f){while(b2<b5.fr[w][f]){b5.c.jr(2,2);++b2}while(b2>b5.fr[w][f]){b5.c.jr(2,3);--b2}b5.c.jr(1,0)}}b6.a=0
for(b3=0,f=0;;f=l){u=b5.db
if(f>=u)break
p=f+50-1
if(p>=u)p=u-1
u=b5.id
u===$&&B.h()
u=u[b3]
if(u>=t)return!1
if(b9&&50===p-f+1){o={}
o.a=null
m=b5.fr
m===$&&B.h()
b4=m[u]
m=b5.fx
m===$&&B.h()
u=new A.aAR(o,b6,b5,b4,m[u])
u.$1(0)
u.$1(1)
u.$1(2)
u.$1(3)
u.$1(4)
u.$1(5)
u.$1(6)
u.$1(7)
u.$1(8)
u.$1(9)
u.$1(10)
u.$1(11)
u.$1(12)
u.$1(13)
u.$1(14)
u.$1(15)
u.$1(16)
u.$1(17)
u.$1(18)
u.$1(19)
u.$1(20)
u.$1(21)
u.$1(22)
u.$1(23)
u.$1(24)
u.$1(25)
u.$1(26)
u.$1(27)
u.$1(28)
u.$1(29)
u.$1(30)
u.$1(31)
u.$1(32)
u.$1(33)
u.$1(34)
u.$1(35)
u.$1(36)
u.$1(37)
u.$1(38)
u.$1(39)
u.$1(40)
u.$1(41)
u.$1(42)
u.$1(43)
u.$1(44)
u.$1(45)
u.$1(46)
u.$1(47)
u.$1(48)
u.$1(49)}else for(;f<=p;++f){u=b5.c
o=b5.fr
o===$&&B.h()
m=b5.id[b3]
o=o[m]
i=b5.cx
i===$&&B.h()
i=i[f]
o=o[i]
h=b5.fx
h===$&&B.h()
u.jr(o,h[m][i])}l=p+1
b6.a=l;++b3}return b3===k},
aPj(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l,k={},j=new Int32Array(260),i=new Int32Array(516),h=new Int32Array(516)
k.a=0
for(x=0;x<f;x=w){w=x+1
v=e[x]
i[w]=(v===0?1:v)<<8>>>0}u=new A.aAI(j,i)
t=new A.aAG(k,j,i)
s=new A.aAE(new A.aAJ(),new A.aAH(),new A.aAF())
for(v=d.$flags|0;;){k.a=0
j[0]=0
i[0]=0
h[0]=-2
for(x=1;x<=f;++x){h[x]=-1
r=++k.a
j[r]=x
u.$1(r)}if(k.a>=260)return!1
for(q=f;r=k.a,r>1;){p=j[1]
j[1]=j[r]
k.a=r-1
t.$1(1)
o=j[1]
r=k.a
j[1]=j[r]
k.a=r-1
t.$1(1);++q
h[o]=q
h[p]=q
i[q]=s.$2(i[p],i[o])
h[q]=-1
r=++k.a
j[r]=q
u.$1(r)}if(q>=516)return!1
for(n=!1,x=1;x<=f;++x){for(m=x,l=0;m=h[m],m>=0;)++l
v&2&&B.E(d)
d[x-1]=l
if(l>g)n=!0}if(!n)break
for(x=1;x<=f;++x)i[x]=1+(C.e.aW(i[x],8)/2|0)<<8>>>0}return!0},
aPh(d,e,f,g,h){var x,w,v,u
for(x=d.$flags|0,w=f,v=0;w<=g;++w){for(u=0;u<h;++u)if(e[u]===w){x&2&&B.E(d)
d[u]=v;++v}v=v<<1>>>0}},
aDI(){var x,w,v,u,t,s,r=this,q=r.w
q===$&&B.h()
if(q<1e4){x=r.at
x===$&&B.h()
w=r.ax
w===$&&B.h()
v=r.ay
v===$&&B.h()
r.aaY(x,w,v,q)}else{u=q+34
if((u&1)!==0)++u
q=r.ch
q===$&&B.h()
t=J.d5Z(C.H.gcw(q),u,null)
q=r.z
q===$&&B.h()
if(q<1)s=1
else s=q
if(s>100)s=100
q=r.w
r.Q=q*C.e.a5(s-1,3)
x=r.at
x===$&&B.h()
w=r.ch
v=r.ay
v===$&&B.h()
if(!r.aSh(x,w,t,v,q))return!1
if(r.Q<0){q=r.at
x=r.ax
x===$&&B.h()
r.aaY(q,x,r.ay,r.w)}}r.as=-1
for(q=r.w,x=r.at,u=0;u<q;++u){x===$&&B.h()
if(x[u]===0){r.as=u
break}}return r.as!==-1},
aaY(d,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l=new Int32Array(257),k=new Int32Array(256),j=J.fI(C.aJ.gcw(a0),0,null),i=new A.aAB(a1),h=new A.aAz(a1),g=new A.aAA(a1),f=new A.aAD(a1),e=new A.aAC()
for(x=0;x<257;++x)l[x]=0
for(x=0;x<a2;++x){w=j[x]
l[w]=l[w]+1}for(x=0;x<256;++x)k[x]=l[x]
for(x=1;x<257;++x)l[x]=l[x]+l[x-1]
for(w=d.$flags|0,x=0;x<a2;++x){v=j[x]
u=l[v]-1
l[v]=u
w&2&&B.E(d)
d[u]=x}t=2+C.e.a5(a2,32)
for(w=a1.$flags|0,x=0;x<t;++x){w&2&&B.E(a1)
a1[x]=0}for(x=0;x<256;++x)i.$1(l[x])
for(x=0;x<32;++x){w=a2+2*x
i.$1(w)
h.$1(w+1)}for(w=a0.$flags|0,s=1;;){for(v=0,x=0;x<a2;++x){if(g.$1(x))v=x
u=d[x]-s
if(u<0)u+=a2
w&2&&B.E(a0)
a0[u]=v}for(r=0,q=-1;;){u=q+1
for(;;){if(!(g.$1(u)&&e.$1(u)))break;++u}if(g.$1(u)){while(J.q(f.$1(u),4294967295))u+=32
while(g.$1(u))++u}p=u-1
if(p>=a2)break
for(;;){if(!(!g.$1(u)&&e.$1(u)))break;++u}if(!g.$1(u)){while(J.q(f.$1(u),0))u+=32
while(!g.$1(u))++u}q=u-1
if(q>=a2)break
if(q>p){r+=q-p+1
if(!this.aJG(d,a0,p,q))return!1
for(x=p,o=-1;x<=q;++x){n=a0[d[x]]
if(o!==n){i.$1(x)
o=n}}}}s*=2
if(s>a2||r===0)break}for(w=j.$flags|0,v=0,x=0;x<a2;++x){while(m=k[v],m===0)++v
k[v]=m-1
m=d[x]
w&2&&B.E(j)
j[m]=v}return v<256},
aJG(a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=new Int32Array(100),a0=new Int32Array(100)
e.a=0
x=new A.aAx(e,d,a0)
w=new A.aAw()
v=new A.aAy(a1)
x.$2(a3,a4)
for(u=a1.$flags|0,t=0;s=e.a,s>0;){if(s>=99)return!1
r=e.a=s-1
q=d[r]
p=a0[r]
if(p-q<10){this.aJH(a1,a2,q,p)
continue}t=(t*7621+1)%32768
o=C.e.S(t,3)
if(o===0)n=a2[a1[q]]
else n=o===1?a2[a1[C.e.aW(q+p,1)]]:a2[a1[p]]
for(m=p,l=m,k=q,j=k;;){for(;;){if(j>l)break
s=a1[j]
i=a2[s]-n
if(i===0){h=a1[k]
u&2&&B.E(a1)
a1[j]=h
a1[k]=s;++k;++j
continue}if(i>0)break;++j}for(;;){if(j>l)break
s=a1[l]
i=a2[s]-n
if(i===0){h=a1[m]
u&2&&B.E(a1)
a1[l]=h
a1[m]=s;--m;--l
continue}if(i<0)break;--l}if(j>l)break
g=a1[j]
s=a1[l]
u&2&&B.E(a1)
a1[j]=s
a1[l]=g;++j;--l}if(l!==j-1)return!1
if(m<k)continue
i=w.$2(k-q,j-k)
v.$3(q,j-i,i)
s=m-l
f=w.$2(p-m,s)
v.$3(j,p-f+1,f)
i=q+j-k-1
f=p-s+1
if(i-q>p-f){x.$2(q,i)
x.$2(f,p)}else{x.$2(f,p)
x.$2(q,i)}}return!0},
aJH(d,e,f,g){var x,w,v,u,t,s
if(f===g)return
if(g-f>3)for(x=g-4,w=d.$flags|0;x>=f;--x){v=d[x]
u=e[v]
t=x+4
for(;;){if(!(t<=g&&u>e[d[t]]))break
s=d[t]
w&2&&B.E(d)
d[t-4]=s
t+=4}w&2&&B.E(d)
d[t-4]=v}for(x=g-1,w=d.$flags|0;x>=f;--x){v=d[x]
u=e[v]
t=x+1
for(;;){if(!(t<=g&&u>e[d[t]]))break
s=d[t]
w&2&&B.E(d)
d[t-1]=s;++t}w&2&&B.E(d)
d[t-1]=v}},
aSh(b1,b2,b3,b4,b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this,a6=new Int32Array(256),a7=new Uint8Array(256),a8=new Int32Array(256),a9=new Int32Array(256),b0=new A.aAQ(a5)
for(x=b4.$flags|0,w=65536;w>=0;--w){x&2&&B.E(b4)
b4[w]=0}v=b2[0]<<8
w=b5-1
for(u=b3.$flags|0,t=w;t>=3;t-=4){u&2&&B.E(b3)
b3[t]=0
v=(v>>>8|b2[t]<<8)>>>0
s=b4[v]
x&2&&B.E(b4)
b4[v]=s+1
s=t-1
b3[s]=0
v=(v>>>8|b2[s]<<8)>>>0
b4[v]=b4[v]+1
s=t-2
b3[s]=0
v=(v>>>8|b2[s]<<8)>>>0
b4[v]=b4[v]+1
s=t-3
b3[s]=0
v=(v>>>8|b2[s]<<8)>>>0
b4[v]=b4[v]+1}for(;t>=0;--t){u&2&&B.E(b3)
b3[t]=0
v=(v>>>8|b2[t]<<8)>>>0
s=b4[v]
x&2&&B.E(b4)
b4[v]=s+1}for(s=b2.$flags|0,t=0;t<34;++t){r=b5+t
q=b2[t]
s&2&&B.E(b2)
b2[r]=q
u&2&&B.E(b3)
b3[r]=0}for(t=1;t<=65536;++t){s=b4[t]
r=b4[t-1]
x&2&&B.E(b4)
b4[t]=s+r}p=b2[0]<<8
for(s=b1.$flags|0,t=w;t>=3;t-=4){p=(p>>>8|b2[t]<<8)>>>0
v=b4[p]-1
x&2&&B.E(b4)
b4[p]=v
s&2&&B.E(b1)
b1[v]=t
r=t-1
p=(p>>>8|b2[r]<<8)>>>0
v=b4[p]-1
b4[p]=v
b1[v]=r
r=t-2
p=(p>>>8|b2[r]<<8)>>>0
v=b4[p]-1
b4[p]=v
b1[v]=r
r=t-3
p=(p>>>8|b2[r]<<8)>>>0
v=b4[p]-1
b4[p]=v
b1[v]=r}for(;t>=0;--t){p=(p>>>8|b2[t]<<8)>>>0
v=b4[p]-1
x&2&&B.E(b4)
b4[p]=v
s&2&&B.E(b1)
b1[v]=t}for(t=0;t<=255;++t){a7[t]=0
a6[t]=t}o=1
do o=3*o+1
while(o<=256)
do{o=C.e.a5(o,3)
for(x=o-1,t=o;t<=255;++t){n=a6[t]
for(v=t;m=v-o,b0.$1(a6[m])>b0.$1(n);v=m){a6[v]=a6[m]
if(m<=x){v=m
break}}a6[v]=n}}while(o!==1)
for(t=0,l=0;t<=255;++t){k=a6[t]
for(x=k<<8>>>0,v=0;v<=255;++v)if(v!==k){j=x+v
r=a5.ay
r===$&&B.h()
q=r[j]
if((q&2097152)===0){i=(q&4292870143)>>>0
h=((r[j+1]&4292870143)>>>0)-1
if(h>i){if(!a5.aSf(b1,b2,b3,b5,i,h,2))return!1
l+=h-i+1
r=a5.Q
r===$&&B.h()
if(r<0)return!0}}r=a5.ay
q=r[j]
r.$flags&2&&B.E(r)
r[j]=(q|2097152)>>>0}if(a7[k]!==0)return!1
for(r=a5.ay,v=0;v<=255;++v){r===$&&B.h()
q=(v<<8>>>0)+k
a8[v]=(r[q]&4292870143)>>>0
a9[v]=((r[q+1]&4292870143)>>>0)-1}r===$&&B.h()
v=(r[x]&4292870143)>>>0
for(;v<a8[k];++v){g=b1[v]-1
if(g<0)g+=b5
f=b2[g]
if(a7[f]===0){q=a8[f]
a8[f]=q+1
s&2&&B.E(b1)
b1[q]=g}}for(q=k+1<<8>>>0,v=((r[q]&4292870143)>>>0)-1;e=a9[k],v>e;--v){g=b1[v]-1
if(g<0)g+=b5
f=b2[g]
if(a7[f]===0){e=a9[f]
a9[f]=e-1
s&2&&B.E(b1)
b1[e]=g}}d=a8[k]
if(d-1!==e)e=d===0&&e===w
else e=!0
if(!e)return!1
for(v=0;v<=255;++v){e=(v<<8>>>0)+k
d=r[e]
r.$flags&2&&B.E(r)
r[e]=(d|2097152)>>>0}a7[k]=1
if(t<255){a0=(r[x]&4292870143)>>>0
a1=((r[q]&4292870143)>>>0)-a0
if(a1>0){for(a2=0;C.e.aW(a1,a2)>65534;)++a2
for(v=a1-1,m=v;m>=0;--m){a3=b1[a0+m]
a4=C.e.aW(m,a2)&65535
u&2&&B.E(b3)
b3[a3]=a4
if(a3<34)b3[a3+b5]=a4
if(C.e.aW(v,a2)>65535)return!1}}}}return!0},
aSf(a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0={},a1=new Int32Array(100),a2=new Int32Array(100),a3=new Int32Array(100),a4=new Int32Array(3),a5=new Int32Array(3),a6=new Int32Array(3)
a0.a=0
x=new A.aAO(a0,a1,a2,a3)
w=new A.aAK()
v=new A.aAP(a7)
u=new A.aAL()
t=new A.aAM(a5,a4)
s=new A.aAN(a4,a5,a6)
x.$3(b1,b2,b3)
for(r=a7.$flags|0;q=a0.a,q>0;){if(q>=98)return!1
p=a0.a=q-1
o=a1[p]
n=a2[p]
m=a3[p]
if(n-o<20||m>14){this.aSg(a7,a8,a9,b0,o,n,m)
q=this.Q
q===$&&B.h()
if(q<0)return!0
continue}l=w.$3(a8[a7[o]+m],a8[a7[n]+m],a8[a7[C.e.aW(o+n,1)]+m])
for(k=n,j=k,i=o,h=i;;){for(;;){if(h>j)break
q=a7[h]
g=a8[q+m]-l
if(g===0){f=a7[i]
r&2&&B.E(a7)
a7[h]=f
a7[i]=q;++i;++h
continue}if(g>0)break;++h}for(;;){if(h>j)break
q=a7[j]
g=a8[q+m]-l
if(g===0){f=a7[k]
r&2&&B.E(a7)
a7[j]=f
a7[k]=q;--k;--j
continue}if(g<0)break;--j}if(h>j)break
e=a7[h]
q=a7[j]
r&2&&B.E(a7)
a7[h]=q
a7[j]=e;++h;--j}if(j!==h-1)return!1
if(k<i){x.$3(o,n,m+1)
continue}g=u.$2(i-o,h-i)
v.$3(o,h-g,g)
q=k-j
d=u.$2(n-k,q)
v.$3(h,n-d+1,d)
g=o+h-i-1
d=n-q+1
a4[0]=o
a5[0]=g
a6[0]=m
a4[1]=d
a5[1]=n
a6[1]=m
a4[2]=g+1
a5[2]=d-1
a6[2]=m+1
if(t.$1(0)<t.$1(1))s.$2(0,1)
if(t.$1(1)<t.$1(2))s.$2(1,2)
if(t.$1(0)<t.$1(1))s.$2(0,1)
if(t.$1(0)<t.$1(1))return!1
if(t.$1(1)<t.$1(2))return!1
x.$3(a4[0],a5[0],a6[0])
x.$3(a4[1],a5[1],a6[1])
x.$3(a4[2],a5[2],a6[2])}return!0},
aSg(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p,o,n=this,m=i-h+1
if(m<2)return
for(x=0;D.N1[x]<m;)++x;--x
for(w=d.$flags|0;x>=0;--x){v=D.N1[x]
u=h+v
for(t=u-1;;){if(u>i)break
s=d[u]
for(r=s+j,q=u;p=q-v,n.X8(d[p]+j,r,e,f,g);q=p){o=d[p]
w&2&&B.E(d)
d[q]=o
if(p<=t){q=p
break}}w&2&&B.E(d)
d[q]=s;++u
if(u>i)break
s=d[u]
for(r=s+j,q=u;p=q-v,n.X8(d[p]+j,r,e,f,g);q=p){d[q]=d[p]
if(p<=t){q=p
break}}d[q]=s;++u
if(u>i)break
s=d[u]
for(r=s+j,q=u;p=q-v,n.X8(d[p]+j,r,e,f,g);q=p){d[q]=d[p]
if(p<=t){q=p
break}}d[q]=s;++u
r=n.Q
r===$&&B.h()
if(r<0)return}}},
X8(d,e,f,g,h){var x,w,v,u,t,s
if(d===e)return!1
x=f[d]
w=f[e]
if(x!==w)return x>w;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w;++d;++e
v=h+8
do{x=f[d]
w=f[e]
if(x!==w)return x>w
u=g[d]
t=g[e]
if(u!==t)return u>t;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w
u=g[d]
t=g[e]
if(u!==t)return u>t;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w
u=g[d]
t=g[e]
if(u!==t)return u>t;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w
u=g[d]
t=g[e]
if(u!==t)return u>t;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w
u=g[d]
t=g[e]
if(u!==t)return u>t;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w
u=g[d]
t=g[e]
if(u!==t)return u>t;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w
u=g[d]
t=g[e]
if(u!==t)return u>t;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w
u=g[d]
t=g[e]
if(u!==t)return u>t;++d;++e
if(d>=h)d-=h
if(e>=h)e-=h
v-=8
s=this.Q
s===$&&B.h()
this.Q=s-1}while(v>=0)
return!1},
a7_(d){var x,w,v=this,u=v.f
u===$&&B.h()
x=d===u
if(!x){w=v.r
w===$&&B.h()
w=w===1}else w=!1
if(w){x=v.x
x===$&&B.h()
v.x=A.dZp(u,x)
x=v.CW
x===$&&B.h()
u=v.f
x.$flags&2&&B.E(x)
x[u]=1
x=v.ch
x===$&&B.h()
w=v.w
w===$&&B.h()
x.$flags&2&&B.E(x)
x[w]=u
v.w=w+1
v.f=d}else{if(x){x=v.r
x===$&&B.h()
x=x===255}else x=!0
if(x){if(u<256)v.a76()
v.f=d
v.r=1}else{u=v.r
u===$&&B.h()
v.r=u+1}}},
a76(){var x,w,v,u,t,s=this,r=0
for(;;){x=s.r
x===$&&B.h()
if(!(r<x))break
x=s.f
x===$&&B.h()
w=s.x
w===$&&B.h()
s.x=(w<<8^D.iW[w>>>24&255^x&255])>>>0;++r}w=s.CW
w===$&&B.h()
v=s.f
v===$&&B.h()
w.$flags&2&&B.E(w)
w[v]=1
u=s.ch
t=s.w
switch(x){case 1:u===$&&B.h()
t===$&&B.h()
u.$flags&2&&B.E(u)
u[t]=v
s.w=t+1
break
case 2:u===$&&B.h()
t===$&&B.h()
u.$flags&2&&B.E(u)
u[t]=v
x=s.w=t+1
u[x]=v
s.w=x+1
break
case 3:u===$&&B.h()
t===$&&B.h()
u.$flags&2&&B.E(u)
u[t]=v
x=s.w=t+1
u[x]=v
x=s.w=x+1
u[x]=v
s.w=x+1
break
default:x-=4
w[x]=1
u===$&&B.h()
t===$&&B.h()
u.$flags&2&&B.E(u)
u[t]=v
t=s.w=t+1
u[t]=v
t=s.w=t+1
u[t]=v
t=s.w=t+1
u[t]=v
t=s.w=t+1
u[t]=x
s.w=t+1
break}}}
A.ai3.prototype={
gv4(){var x=this.z
if(x===$)x=this.z=new A.D2(this.a,new Uint8Array(65536),D.ae)
return x},
gabh(){switch(2){case 2:break}return 4},
oU(){while(this.e-this.d>=65536)this.alM(65536)},
qG(){var x=this,w=x.e-x.d
if(w>0)x.alM(w)
x.alQ()
if(x.as){x.gv4().b6(0);++x.ax
x.b7L()}x.b7Q()
x.gv4().ui()},
alM(d){var x,w,v,u=this
u.alQ()
u.b7M()
x=u.b
w=u.d
v=B.fg(x,w,w+d)
u.aKE(v)
w=u.gv4()
w.b6(u.ay===0?1:2)
x=d-1
w.b6(C.e.aW(x,8)&255)
w.b6(x&255)
w.dA(v)
u.ax=u.ax+(d+3)
u.ay+=d
u.dT(0,d)},
aKE(d){switch(2){case 2:this.CW.a.eq(d)
break}},
alQ(){var x,w,v,u=this
if(u.Q)return
u.Q=!0
x=u.gv4()
w=y.t
x.dA(B.c([253,55,122,88,90,0],w))
v=new Uint8Array(B.ea(B.c([0,u.gabh()],w)))
x.dA(v)
x.fz(A.hJ(v,0))},
b7M(){var x,w,v,u,t,s=this
if(s.as)return
s.as=!0
x=A.jd(32768)
x.b6(33)
x.b6(1)
x.b6(A.dja(8388608))
w=6+x.b
while(C.e.S(w,4)!==0)++w
v=A.jd(32768)
v.b6(C.e.a5(w,4)-1)
v.b6(0)
v.dA(x.hY())
for(u=w-4;v.b<u;)v.b6(0)
t=v.hY()
s.at=w
u=s.gv4()
u.dA(t)
u.fz(A.hJ(t,0))},
b7L(){var x,w=this
for(x=0;C.e.S(w.at+w.ax+x,4)!==0;){w.gv4().b6(0);++x}switch(2){case 2:w.gv4().dA(w.CW.gmx())
break}w.cy.push(new A.api(w.at+w.ax+8,w.ay))},
b7Q(){var x,w,v,u,t,s,r,q=A.jd(32768)
q.b6(0)
x=this.cy
q.dA(A.d0W(x.length))
for(w=x.length,v=0;v<x.length;x.length===w||(0,B.o)(x),++v){u=x[v]
q.dA(A.d0W(u.a))
q.dA(A.d0W(u.b))}while(C.e.S(q.b,4)!==0)q.b6(0)
t=q.hY()
x=this.gv4()
x.dA(t)
x.fz(A.hJ(t,0))
s=A.jd(32768)
s.fz(C.e.a5(t.length+4,4)-1)
s.b6(0)
s.b6(this.gabh())
r=s.hY()
x.fz(A.hJ(r,0))
x.dA(r)
x.dA(B.c([89,90],y.t))}}
A.api.prototype={}
A.bvd.prototype={
a_(){return"XZCheck."+this.b}}
A.ahI.prototype={
Gu(d,e){var x=D.eWA,w=e.a
e.a=D.ae
try{this.aJ8(d,e,x)}finally{e.a=w}},
aJ8(d,e,f){var x,w,v,u,t,s,r,q,p,o=0
switch(f.a){case 0:break
case 1:o=1
break
case 2:o=4
break
case 3:o=10
break}x=y.t
e.dA(B.c([253,55,122,88,90,0],x))
w=A.jd(64)
w.b6(0)
w.b6(o)
v=w.hY()
e.dA(v)
e.fz(A.hJ(v,0))
u=B.c([],y.a)
t=d.gt(d)
if(t>0)u.push(new A.au_(this.b7K(e,d,o),t))
s=e.gt(e)
this.b7T(e,u)
r=e.gt(e)
q=A.jd(16)
q.fz(C.e.a5(r-s,4)-1)
q.b6(0)
q.b6(o)
p=q.hY()
e.fz(A.hJ(p,0))
e.dA(p)
e.dA(B.c([89,90],x))
e.hz()},
b7K(a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=a3.gt(a3)
C.h.a5(a1+65536-1,65536)
a1
o=A.jd(24)
n=B.c([],y._)
m=A.jd(16)
a0.Fu(m,33)
a0.Fu(m,1)
m.b6(A.dja(8388608))
n.push(m)
l=6+o.b
for(k=n.length,j=0;j<k;++j)l+=n[j].b
while(C.e.S(l,4)!==0)++l
i=A.jd(64)
i.b6(C.e.a5(l,4)-1)
i.b6((k-1|0)>>>0)
i.dA(o.hY())
for(k=n.length,j=0;j<n.length;n.length===k||(0,B.o)(n),++j)i.dA(n[j].hY())
a0.alO(i)
h=i.hY()
g=a2.gt(a2)
a2.dA(h)
a2.fz(A.hJ(h,0))
x=0
w=new A.a4K(new A.a4L())
v=A.daQ()
u=a3.gaH()
t=null
try{for(s=0,k=a4&15;s<a1;s+=65536){r=a1-s<65536?a1-s:65536
q=a3.Ie(r)
if(q==null){if(t==null)t=new Uint8Array(65536)
p=a3.oF(t,0,r)
if(p<=0)break
q=B.fg(t,0,p)}switch(k){case 1:x=A.hJ(q,x)
break
case 4:f=q
w.a.eq(f)
break
case 10:v.l_(q,0,q.length)
break}a0.b7R(a2,q,J.q(s,0))}}finally{a3.hq(u)}a2.b6(0)
e=a0.alP(a2,g)
d=a4&15
switch(d){case 0:break
case 1:a2.fz(x)
break
case 4:a2.dA(w.gmx())
break
case 10:a2.dA(v.aoA())
break
default:throw B.y("Unknown check type "+d)}return a2.gt(a2)-g-e},
b7R(d,e,f){var x,w,v,u=e.length,t=f,s=0
do{x=u-s
x=x<65536?x:65536
d.b6(t?1:2)
w=x-1
d.b6(C.e.aW(w,8)&255)
d.b6(w&255)
v=s+x
d.dA(B.fg(e,s,v))
if(v<u){s=v
t=!1
continue}else break}while(!0)},
b7T(d,e){var x,w,v,u,t=this,s=A.jd(64)
s.b6(0)
t.Fu(s,e.length)
for(x=e.length,w=0;w<e.length;e.length===x||(0,B.o)(e),++w){v=e[w]
t.Fu(s,v.a)
t.Fu(s,v.b)}t.alO(s)
u=s.hY()
d.dA(u)
d.fz(A.hJ(u,0))},
Fu(d,e){var x
for(x=e;x>=128;){d.b6(x&127|128)
x=C.e.aW(x,7)}d.b6(x)},
alP(d,e){var x
for(x=0;C.e.S(d.gt(d)-e,4)!==0;){d.b6(0);++x}return x},
alO(d){return this.alP(d,0)}}
A.au_.prototype={}
A.bAh.prototype={
D(d,e){return this.a=A.hJ(e,this.a)}}
A.auA.prototype={}
A.ckB.prototype={}
A.bw5.prototype={
bd6(d,e,f,g,h,i){var x,w,v,u=this,t=null,s=new A.ckB(h,B.c([],y.m))
s.b=A.dfe(t)
s.c=A.dfc(t)
s.d=null
u.a=s
u.b=e
u.c=e.a
e.a=D.ae
try{for(s=d.a,w=B.A(s),s=new J.e1(s,s.length,w.i("e1<1>")),w=w.c;s.k();){v=s.d
x=v==null?w.a(v):v
v=u.b8e(x,!1,g,t)
if(v!=null)v.qG()}s=u.a
w=u.b
w.toString
u.b7O(s.e,t,w)
u.ahh()}finally{u.ahh()}},
bd4(d,e,f,g,h,i){var x,w,v,u,t,s
for(x=d.a,w=B.A(x),x=new J.e1(x,x.length,w.i("e1<1>")),w=w.c,v=22,u=0;x.k();){t=x.d
if(t==null)t=w.a(t)
v+=128+3*t.a.length
s=t.at
if(t.Q===D.dt&&s instanceof A.nT){t=s.a
t=t==null?null:t.length
u+=t==null?0:t}}i=u>0?A.jd(v+u):A.jd(32768)
this.bd6(d,i,!1,f,g,h)
return i.hY()},
Bz(d){return this.bd4(d,!1,null,1,null,null)},
aEU(d,e){var x
if(d instanceof A.nT)return!0
x=!1
if(e===D.dt)x=y.x.b(d)
return x},
a4r(d){var x,w,v,u,t,s,r,q,p,o=d.at
if(o==null)return 0
if(o.ga1T()){x=new A.bAh()
w=new A.D2(x,new Uint8Array(65536),D.ae)
o.aoe(w)
w.ui()
return x.a}v=o.mc(!1)
v.eH()
if(!(v instanceof A.i2)){u=Math.min(v.gt(v),1048576)
t=new Uint8Array(u)
for(s=0;;){r=v.oF(t,0,u)
if(r<=0)break
s=A.hJ(B.fg(t,0,r),s)}v.eH()
return s}q=v.gt(0)
for(s=0;q>1048576;){p=v.ja(1048576,v.gaH())
v.hq(v.gaH()+p.gt(0))
s=A.hJ(p.dv(),s)
q-=1048576}if(q>0)s=A.hJ(v.fl(q).dv(),s)
v.c=0
return s},
b8e(c0,c1,c2,c3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=this,b8=null,b9=new A.auA(D.eK)
b7.x=b7.w=null
k=new B.Z(B.a6K(c0.gaqS()*1000,0),0,!1)
j=c0.a
i=b9.a=B.B(j,"\\","/")
h=c0.ch
g=!h
if(g&&!C.c.bA(i,"/"))i=b9.a=i+"/"
if(i.length>16383&&C.bC.cE(i).length>65535)throw B.y(A.eG("zip: name is longer than 65535 bytes"))
i=b7.a
i===$&&B.h()
i=i.b
i===$&&B.h()
if(i==null){i=A.dfe(k)
i.toString}b9.b=i
i=b7.a.c
i===$&&B.h()
if(i==null){i=A.dfc(k)
i.toString}b9.c=i
b7.a.d===$&&B.h()
i=c0.gaqS()
b9.d=i
b9.dx=c0.b
b9.dy=h
f=c0.Q
x=f==null?D.eK:f
if(g)x=D.dt
i=c0.w
g=i==null
e=g?b8:i.length!==0
if(e===!0){d=C.bC.cE(g?"":i)
x=D.dt
a0=A.iy(d,D.ae,b8,b8)
a1=A.hJ(d,0)
a2=d.length
b9.dx=c0.b&4095|40960
b9.fr=!0}else{a0=b8
if(h){i=c0.at
i=y.x.b(i)&&i.at!=null}else i=!1
if(i){a3=y.x.a(c0.at)
if(!a3.gbf4()){j=A.eG("zip: CRC32 of "+j+" is unknown without AES")
throw B.y(j)}x=D.dt
a0=a3.mc(!1)
a1=a3.f
b9.ax=a3.at
b9.CW=a3.b&6}else if(h){j=c0.at
if(j!=null&&j.ga1T()){j=c0.Q
i=c0.at
if(j===D.dt)a0=i==null?b8:i.mc(!0)
else{a0=i==null?b8:i.mc(!1)
j=c0.at
if(y.x.b(j)){x=j.c
b9.ch=(j.b&2)!==0}}a1=c0.y
a1=a1!=null?a1:b7.a4r(c0)}else{if(x===D.iA)x=D.eK
j=!1
if(x===D.iB)if(c0.ay===0){j=c0.at
j=j==null?b8:j.gt(j)
j=(j==null?0:j)===0}if(j)x=D.dt
a4=c0.at
j=a4!=null
a5=j&&!b7.aEU(a4,x)
a6=a5&&x===D.eK
a7=!1
if(x===D.fS||x===D.iB||x===D.jW)if(j)a7=a5
a8=a5&&x===D.dt
a1=!a6&&!a7&&!a8?b7.a4r(c0):0
a9=b7.a.a
w=a9
b0=x===D.fS
b1=b0?-131072:-1
b2=b0?22:9
if(w<b1||w>b2)throw B.y(B.hb(w,"level","Must be "+b1+" to "+b2))
j=c0.at
if(j==null){x=D.dt
a0=A.iy(new Uint8Array(0),D.ae,b8,b8)}else if(a7){b9.z=a9===0?3:a9
j=j.mc(!1)
b9.x=j
if(j!==null)j.eH()
b3=c0.ay
b9.as=b3+(b3>>>6)+4096>4294967295}else if(a6){b9.z=w
j=j.mc(!1)
b9.x=j
if(j!==null)j.eH()
b3=c0.ay
b9.as=b3+(b3>>>12)+(b3>>>14)+(b3>>>25)+13>4294967295}else if(a8){j=j.mc(!1)
b9.x=j
if(j!==null)j.eH()
b9.as=c0.ay+4096>4294967295}else if(x===D.eK){v=j.mc(!1)
u=A.cYz(J.aD(v))
t=v.gaH()
try{D.D0.aoV(v,u,w,!0)}finally{v.hq(t)}a0=A.iy(u.hY(),D.ae,b8,b8)}else if(x===D.jW){s=A.cVo()
r=j.mc(!1)
q=A.cYz(J.aD(r))
p=r.gaH()
try{s.Gu(r,q)}finally{r.hq(p)}a0=A.iy(q.hY(),D.ae,b8,b8)}else if(x===D.fS||x===D.iB){o=a9
n=j.mc(!1)
m=A.cYz(J.aD(n))
l=n.gaH()
try{if(x===D.fS){j=J.q(o,0)?b8:o
new A.aia(3,b8).aoU(n,m,j)}else new A.ahI().Gu(n,m)}finally{n.hq(l)}a0=A.iy(m.hY(),D.ae,b8,b8)}else a0=j.mc(!1)}}else a1=0
a2=-1}j=a0==null?b8:a0.gt(a0)
if(j==null)j=0
i=null==null?0:b8
h=b7.w
h=h==null?b8:h.length
if(h==null)h=0
g=b7.x
g=g==null?b8:g.length
if(g==null)g=0
b4=j+i+h+g
b5=b9.x!=null
b9.Q=b5
b9.e=a1
b9.f=b5?0:b4
b9.w=a0
b9.r=c0.ay
if(a2>=0)b9.r=a2
b9.at=x
b9.cx=null
b9.cy=b7.b.b
j=new A.bw7(b9,!1,c0)
b7.a.e.push(b9)
i=b7.b
i.toString
b6=b7.b7P(b9,i,j,b8)
if(b6==null)j.$0()
return b6},
ahh(){var x,w=this.c
if(w!=null){x=this.b
if(x!=null)x.a=w
this.c=null}},
UD(d){var x=d.ax
if(x==null){x=d.at
if(x===D.eK)x=8
else if(x===D.jW)x=12
else if(x===D.iA)x=14
else if(x===D.fS)x=93
else x=x===D.iB?95:0}return x},
abD(d){var x=A.jd(11),w=this.UD(d)
x.hE(39169)
x.hE(7)
x.hE(d.ay)
x.dA(C.a59.cE("AE"))
x.b6(3)
x.hE(w)
return x.hY()},
b7P(d,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=4294967295,e=d.a
e===$&&B.h()
a0.fz(67324752)
v=d.f
u=v>4294967295||d.r>4294967295
t=d.Q
s=(t?8:0)|2048
r=d.at===D.iA
if(r&&d.ch)s|=2
s=d.db=s|d.CW
q=(s&1)!==0
p=q?99:this.UD(d)
o=d.b
n=d.c
m=t?0:d.e
if(t)l=0
else l=u?f:v
if(t)k=0
else k=u?f:d.r
j=B.c([],y.t)
if(u&&!d.as){i=A.jd(20)
i.b6(1)
i.b6(0)
i.b6(16)
i.b6(0)
i.nI(d.r)
i.nI(d.f)
C.b.C(j,i.hY())}if(d.as){C.b.C(j,D.dC4)
C.b.C(j,D.cHO)}if(q)C.b.C(j,this.abD(d))
x=d.w
h=C.bC.cE(e)
if(r)e=63
else e=u||d.as?45:20
a0.hE(e)
a0.hE(s)
a0.hE(p)
a0.hE(o)
a0.hE(n)
a0.fz(m)
a0.fz(d.as?f:l)
a0.fz(d.as?f:k)
a0.hE(h.length)
a0.hE(j.length)
a0.dA(h)
a0.dA(j)
g=d.x
if(g!=null)return A.dcf(g,a0,d,a1)
else{if(x!=null){e=x
e=e.gt(e)>1048576}else e=!1
if(e)return A.dcf(x,a0,d,a1)
else if(x!=null){w=x.gaH()
try{a0.wd(x)}finally{x.hq(w)}}}return null},
b7O(b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=4294967295,a8=C.bC.cE(""),a9=b2.b
for(x=b0.length,w=y.t,v=!1,u=0;t=b0.length,u<t;b0.length===x||(0,B.o)(b0),++u){s=b0[u]
r=s.f>4294967295||s.r>4294967295||s.cy>4294967295
v=C.eQ.CP(v,r)
t=s.a
t===$&&B.h()
t=new B.j5(t)
t=t.A(t,new A.bw6())
q=t?40:20
t=s.fr?3:0
p=s.at===D.iA
if(p)o=63
else o=s.as||r?45:20
n=s.Q?2056:2048
m=(s.db&1)!==0
if(m)n|=1
if(p&&s.ch)n|=2
l=s.CW
k=m?99:this.UD(s)
j=s.b
i=s.c
h=s.e
g=r?a7:s.f
f=r?a7:s.r
e=s.dx<<16>>>0
if(!s.dy)e=(e|16)>>>0
d=r?a7:s.cy
a0=B.c([],w)
if(r){a1=new A.tp(new Uint8Array(28),D.ae)
a1.b6(1)
a1.b6(0)
a1.b6(24)
a1.b6(0)
a1.nI(s.r)
a1.nI(s.f)
a1.nI(s.cy)
C.b.C(a0,J.fI(C.H.gcw(a1.c),a1.c.byteOffset,a1.b))}if((s.db&1)!==0)C.b.C(a0,this.abD(s))
a2=C.e.S(s.d,4294967296)
C.b.C(a0,B.c([85,84,5,0,1,C.e.S(a2,256),C.e.S(C.e.a5(a2,256),256),C.e.S(C.e.a5(a2,65536),256),C.e.a5(a2,16777216)],w))
a3=s.cx
if(a3==null)a3=""
a4=C.bC.cE(s.a)
a5=C.bC.cE(a3)
b2.fz(33639248)
b2.hE((t<<8|q)>>>0)
b2.hE(o)
b2.hE(n|l)
b2.hE(k)
b2.hE(j)
b2.hE(i)
b2.fz(h)
b2.fz(g)
b2.fz(f)
b2.hE(a4.length)
b2.hE(a0.length)
b2.hE(a5.length)
b2.hE(0)
b2.hE(0)
b2.fz(e)
b2.fz(d)
b2.dA(a4)
b2.dA(a0)
b2.dA(a5)}x=b2.b
a6=x-a9
r=v||t>65535||a6>4294967295||a9>4294967295
if(r){b2.fz(101075792)
b2.nI(44)
b2.hE(45)
b2.hE(45)
b2.fz(0)
b2.fz(0)
b2.nI(t)
b2.nI(t)
b2.nI(a6)
b2.nI(a9)
b2.fz(117853008)
b2.fz(0)
b2.nI(x)
b2.fz(1)}b2.fz(101010256)
b2.hE(0)
b2.hE(r?65535:0)
b2.hE(r?65535:t)
b2.hE(r?65535:t)
b2.fz(r?a7:a6)
b2.fz(r?a7:a9)
b2.hE(a8.length)
b2.dA(a8)}}
A.bw8.prototype={
grK(){var x,w=this,v=w.w
if(v===$){x=w.r
v=w.w=x==null?w.b:x}return v},
gb2c(){var x,w=this,v=w.y
if(v===$){x=w.c
if(x.Q&&x.at===D.eK)w.grK()
w.y!==$&&B.aC()
v=w.y=null}return v},
b38(){var x,w=this,v=w.a,u=v.gt(v)<65536?v.gt(v):65536
if(w.Q||u<=0)return!1
x=v.fl(u).dv()
v=w.c
v.e=A.hJ(x,v.e)
w.x=w.x+x.length
w.grK().dA(x)
return!0},
aJ7(){var x,w,v=this,u=v.a,t=u.gt(u)<65536?u.gt(u):65536
if(v.Q||t<=0)return!1
x=v.b2G()
w=u.fl(t).dv()
u=v.c
u.e=A.hJ(w,u.e)
u=w.length
v.x=v.x+u
x.fq(w,0,u,!1)
return!0},
b2G(){var x,w,v,u,t,s,r=this,q=r.z
if(q==null){q=r.c
switch(q.at.a){case 3:x=r.grK()
q=q.z
w=r.a
w=w.gt(w)
v=A.dci()
u=new Uint32Array(3)
C.aJ.iz(u,0,$.cV3())
t=A.bvT()
q=A.djc(q)
s=new Uint8Array(0)
q=new A.ai9(q,w,v,u,t,new A.Vx(x),s,new Uint8Array(0))
if(w<0)B.a4(B.hb(w,"contentSize","Must not be negative"))
break
case 5:q=r.grK()
x=A.daQ()
w=B.c([],y.s)
v=new Uint8Array(0)
q=new A.ai3(new A.a4K(new A.a4L()),x,w,new A.Vx(q),v,new Uint8Array(0))
break
default:q=r.grK()
x=A.cVo()
w=new Uint8Array(0)
q=new A.a3w(x,new A.Vx(q),w,new Uint8Array(0))
break}q=r.z=q}return q},
qG(){var x,w,v,u,t,s=this
if(s.Q)return
x=s.c
if(!x.Q){x=s.a
s.b.wd(x)
s.Q=!0
x.hq(s.f)
s.d.$0()
return}s.gb2c()
w=x.at
if(w===D.dt)while(s.b38());else if(w!==D.eK)s.aK8()
else{v=s.a.dv()
x.e=A.hJ(v,0)
s.x=v.length
D.D0.aoV(A.iy(v,D.ae,null,null),s.grK(),x.z,!0)}w=s.r
if(w!=null){w.Vk()
u=w.c
u.ap7()
w=w.b
u=u.f
u===$&&B.h()
w.dA(u)}s.Q=!0
s.a.eH()
w=s.b
x.f=w.b-s.e
x.r=s.x
w.fz(134695760)
w.fz(x.e)
u=x.as
t=x.f
if(u){w.nI(t)
w.nI(x.r)}else{w.fz(t)
w.fz(x.r)}s.d.$0()},
aK8(){var x,w,v=this,u=v.z
if(u!=null){while(v.aJ7());u.cF()
return}x=v.a
w=new A.bAg(x,new Uint8Array(1),x.a)
x=v.c
switch(x.at.a){case 3:new A.aia(3,null).aoU(w,v.grK(),x.z)
break
case 5:new A.ahI().Gu(w,v.grK())
break
default:A.cVo().Gu(w,v.grK())}x.e=w.c
v.x=w.d}}
A.bAg.prototype={
gaH(){return this.b.gaH()},
gt(d){var x=this.b
return x.gt(x)},
gh8(){return this.b.gh8()},
hq(d){return this.b.hq(d)},
rk(d,e,f){return this.b.rk(d,e,f)},
ja(d,e){return this.rk(null,d,e)},
ev(){var x=this,w=x.b.ev(),v=x.e
v.$flags&2&&B.E(v)
v[0]=w
x.c=A.hJ(v,x.c);++x.d
return w},
fl(d){var x=this,w=x.b.fl(d).dv()
x.c=A.hJ(w,x.c)
x.d=x.d+w.length
return A.iy(w,D.ae,null,null)},
oF(d,e,f){var x=this,w=x.b.oF(d,e,f)
x.c=A.hJ(B.fg(d,e,e+w),x.c)
x.d+=w
return w}}
A.ais.prototype={
gt(d){return this.f},
b6(d){var x,w,v=this
if(v.e===16384)v.Vk()
x=v.d
w=v.e++
x.$flags&2&&B.E(x)
x[w]=d;++v.f},
l1(d,e){var x,w,v,u,t=this,s=e==null?d.length:e
for(x=t.d,w=0;w<s;){if(t.e===16384)t.Vk()
v=t.e
u=Math.min(s-w,16384-v)
C.H.d3(x,v,v+u,d,w)
t.e+=u
w+=u}t.f+=s},
dA(d){return this.l1(d,null)},
Vk(){var x,w=this,v=w.e
if(v>0){x=w.d
w.c.as2(x,0,v)
w.b.l1(x,w.e)
w.e=0}},
hz(){},
l7(d,e){return B.a4(B.dm("An encrypting stream keeps no bytes"))},
rj(d){return this.l7(d,null)}}
A.bw1.prototype={}
A.Vx.prototype={
D(d,e){this.a.dA(e)
this.b=this.b+e.length}}
A.ckA.prototype={
aoV(d,e,f,g){var x,w,v,u=null
if(g){w=f==null?6:f
v=u
if(v==null)v=15
A.d7m(d,d instanceof A.i2?d.gt(0):null,w,e,v)
return}x=e.a
e.a=D.fI
try{this.b8_(d,e,f,u)}finally{e.a=x}},
b8_(d,e,f,g){var x,w,v,u
e.b6(120)
for(x=0;w=(x|0)>>>0,(30720+w)%31!==0;)++x
e.b6(w)
v=d.gaH()
u=A.eiW(d)
d.hq(v)
w=f==null?6:f
A.d7m(d,d instanceof A.i2?d.gt(0):null,w,e,15)
e.fz(u)
e.hz()}}
A.JX.prototype={
a_(){return"_DeflateFlushMode."+this.b}}
A.aEP.prototype={
aQh(d,e,f){var x,w,v,u,t,s,r=this
if(f===8)f=9
x=!0
if(f>=9)if(f<=15)x=d>9
if(x)throw B.y(B.dN("Invalid Deflate parameters",null))
w=r.aL4(d)
if(w==null)return!1
$.rW.b=w
r.p1=new Uint16Array(1146)
r.p2=new Uint16Array(122)
r.p3=new Uint16Array(78)
if(e!=null&&e>=0){x=e+262
v=9
for(;;){if(!(v<f&&C.e.cX(1,v)<=x))break;++v}x=e+2
u=10
for(;;){if(!(u<14&&C.e.cX(1,u)<x))break;++u}t=u
f=v}else t=14
r.as=f
x=r.Q=C.e.cX(1,f)
r.at=x-1
r.db=15
r.cy=32768
r.dx=32767
r.dy=5
r.ax=new Uint8Array(x*2)
r.ch=new Uint16Array(x)
r.CW=new Uint16Array(32768)
x=r.y1=C.e.cX(1,t)
s=x*4
r.f=new Uint8Array(s)
r.r=s
r.aL=x
r.xr=3*x
r.k4=d
r.w=r.x=r.ok=0
r.c=113
r.d=0
x=r.p4
x.a=r.p1
x.c=$.dKj()
x=r.R8
x.a=r.p2
x.c=$.dKi()
x=r.RG
x.a=r.p3
x.c=$.dKh()
r.al=r.ai=0
r.ae=8
r.adm()
r.ay=2*r.Q
r.k2=r.fr=r.id=0
r.fx=r.k3=2
r.cx=r.go=0
return!0},
aHv(d){var x,w,v,u,t=this,s=t.x
s===$&&B.h()
if(s!==0)t.VH()
s=!0
if(t.a.gh8()){x=t.k2
x===$&&B.h()
if(x===0)s=d!==D.t6&&t.c!==666}if(s){switch($.rW.d0().e){case 0:w=t.aHy(d)
break
case 1:w=t.aHw(d)
break
case 2:w=t.aHx(d)
break
default:w=-1
break}s=w===2
if(s||w===3)t.c=666
if(w===0||s)return 0
if(w===1){if(d===D.eWT){t.jx(2,3)
s=$.cUC()
t.AL(256,s)
t.amS()
x=t.ae
x===$&&B.h()
v=t.al
v===$&&B.h()
if(1+x+10-v<9){t.jx(2,3)
t.AL(256,s)
t.amS()}t.ae=7}else{t.akm(0,0,!1)
if(d===D.eWU){s=t.cy
s===$&&B.h()
x=t.CW
u=0
for(;u<s;++u){x===$&&B.h()
x.$flags&2&&B.E(x)
x[u]=0}}}t.VH()}}if(d!==D.n8)return 0
return 1},
adm(){var x=this,w=x.p1
w===$&&B.h()
C.cE.ei(w,0,572,0)
w=x.p2
w===$&&B.h()
C.cE.ei(w,0,60,0)
w=x.p3
w===$&&B.h()
C.cE.ei(w,0,38,0)
w=x.p1
w.$flags&2&&B.E(w)
w[512]=1
x.y2=x.ac=x.bd=x.I=0},
Y1(d,e){var x,w,v=this.ry,u=v[e],t=e<<1>>>0,s=v.$flags|0,r=this.x2
for(;;){x=this.to
x===$&&B.h()
if(!(t<=x))break
if(t<x&&A.d7n(d,v[t+1],v[t],r))++t
if(A.d7n(d,u,v[t],r))break
x=v[t]
s&2&&B.E(v)
v[e]=x
w=t<<1>>>0
e=t
t=w}s&2&&B.E(v)
v[e]=u},
ahE(d,e){var x,w,v,u,t,s,r,q,p,o,n=d[1]
if(n===0){x=138
w=3}else{x=7
w=4}d.$flags&2&&B.E(d)
d[(e+1)*2+1]=65535
for(v=this.p3,u=0,t=-1,s=0;u<=e;n=r){++u
r=d[u*2+1];++s
if(s<x&&n===r)continue
else{q=3
if(s<w){v===$&&B.h()
p=n*2
o=v[p]
v.$flags&2&&B.E(v)
v[p]=o+s}else if(n!==0){if(n!==t){v===$&&B.h()
p=n*2
o=v[p]
v.$flags&2&&B.E(v)
v[p]=o+1}v===$&&B.h()
p=v[32]
v.$flags&2&&B.E(v)
v[32]=p+1}else if(s<=10){v===$&&B.h()
p=v[34]
v.$flags&2&&B.E(v)
v[34]=p+1}else{v===$&&B.h()
p=v[36]
v.$flags&2&&B.E(v)
v[36]=p+1}}if(r===0){w=q
x=138}else if(n===r){w=q
x=6}else{x=7
w=4}t=n
s=0}},
aE2(){var x,w,v=this,u=v.p1
u===$&&B.h()
x=v.p4.b
x===$&&B.h()
v.ahE(u,x)
x=v.p2
x===$&&B.h()
u=v.R8.b
u===$&&B.h()
v.ahE(x,u)
v.RG.U9(v)
for(w=18;w>=3;--w){u=v.p3
u===$&&B.h()
if(u[$.d3J()[w]*2+1]!==0)break}u=v.bd
u===$&&B.h()
v.bd=u+(3*(w+1)+5+5+4)
return w},
b14(d,e,f){var x,w,v,u=this
u.jx(d-257,5)
x=e-1
u.jx(x,5)
u.jx(f-4,4)
for(w=0;w<f;++w){v=u.p3
v===$&&B.h()
u.jx(v[$.d3J()[w]*2+1],3)}v=u.p1
v===$&&B.h()
u.aib(v,d-1)
v=u.p2
v===$&&B.h()
u.aib(v,x)},
aib(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=d[1]
if(m===0){x=138
w=3}else{x=7
w=4}for(v=0,u=-1,t=0;v<=e;m=s){++v
s=d[v*2+1];++t
if(t<x&&m===s)continue
else{r=3
if(t<w){q=m*2
p=q+1
do{o=n.p3
o===$&&B.h()
n.jx(o[q]&65535,o[p]&65535)}while(--t,t!==0)}else if(m!==0){if(m!==u){q=n.p3
q===$&&B.h()
p=m*2
n.jx(q[p]&65535,q[p+1]&65535);--t}q=n.p3
q===$&&B.h()
n.jx(q[32]&65535,q[33]&65535)
n.jx(t-3,2)}else{q=n.p3
if(t<=10){q===$&&B.h()
n.jx(q[34]&65535,q[35]&65535)
n.jx(t-3,3)}else{q===$&&B.h()
n.jx(q[36]&65535,q[37]&65535)
n.jx(t-11,7)}}}if(s===0){w=r
x=138}else if(m===s){w=r
x=6}else{x=7
w=4}u=m
t=0}},
aYM(d,e,f){var x,w,v=this
if(f===0)return
x=v.f
x===$&&B.h()
w=v.x
w===$&&B.h()
C.H.d3(x,w,w+f,d,e)
v.x=v.x+f},
o0(d){var x,w=this.f
w===$&&B.h()
x=this.x
x===$&&B.h()
this.x=x+1
w.$flags&2&&B.E(w)
w[x]=d},
AL(d,e){var x=d*2
this.jx(e[x]&65535,e[x+1]&65535)},
jx(d,e){var x,w=this,v=w.al
v===$&&B.h()
x=w.ai
if(v>16-e){x===$&&B.h()
v=w.ai=(x|C.e.cM(d,v)&65535)>>>0
w.o0(v)
w.o0(A.nA(v,8))
w.ai=A.nA(d,16-w.al)
w.al=w.al+(e-16)}else{x===$&&B.h()
w.ai=(x|C.e.cM(d,v)&65535)>>>0
w.al=v+e}},
Fp(d,e){var x,w,v,u,t,s=this,r=s.f
r===$&&B.h()
x=s.aL
x===$&&B.h()
w=s.y2
w===$&&B.h()
v=A.nA(d,8)
r.$flags&2&&B.E(r)
r[x+w*2]=v
v=s.f
w=s.aL
x=s.y2
v.$flags&2&&B.E(v)
v[w+x*2+1]=d
w=s.xr
w===$&&B.h()
v[w+x]=e
s.y2=x+1
if(d===0){r=s.p1
r===$&&B.h()
x=e*2
w=r[x]
r.$flags&2&&B.E(r)
r[x]=w+1}else{r=s.ac
r===$&&B.h()
s.ac=r+1
r=s.p1
r===$&&B.h()
x=($.d3L()[e]+256+1)*2
w=r[x]
r.$flags&2&&B.E(r)
r[x]=w+1
w=s.p2
w===$&&B.h()
x=A.dcV(d-1)*2
r=w[x]
w.$flags&2&&B.E(w)
w[x]=r+1}r=s.y2
if((r&8191)===0){x=s.k4
x===$&&B.h()
x=x>2}else x=!1
if(x){u=r*8
r=s.id
r===$&&B.h()
x=s.fr
x===$&&B.h()
for(t=0;t<30;++t){w=s.p2
w===$&&B.h()
u+=w[t*2]*(5+$.cUv()[t])}u=A.nA(u,3)
w=s.ac
w===$&&B.h()
v=s.y2
if(w<v/2&&u<(r-x)/2)return!0
r=v}x=s.y1
x===$&&B.h()
return r===x-1},
a9Z(d,e){var x,w,v,u,t,s,r=this,q=r.y2
q===$&&B.h()
if(q!==0){x=0
do{q=r.f
q===$&&B.h()
w=r.aL
w===$&&B.h()
w+=x*2
v=q[w]<<8&65280|q[w+1]&255
w=r.xr
w===$&&B.h()
u=q[w+x]&255;++x
if(v===0)r.AL(u,d)
else{t=$.d3L()[u]
r.AL(t+256+1,d)
s=$.d3K()[t]
if(s!==0)r.jx(u-$.dDw()[t],s);--v
t=A.dcV(v)
r.AL(t,e)
s=$.cUv()[t]
if(s!==0)r.jx(v-$.dDv()[t],s)}}while(x<r.y2)}r.AL(256,d)
r.ae=d[513]},
auO(){var x,w,v,u
for(x=this.p1,w=0,v=0;w<7;){x===$&&B.h()
v+=x[w*2];++w}for(u=0;w<128;){x===$&&B.h()
u+=x[w*2];++w}while(w<256){x===$&&B.h()
v+=x[w*2];++w}this.y=v>A.nA(u,2)?0:1},
amS(){var x=this,w=x.al
w===$&&B.h()
if(w===16){w=x.ai
w===$&&B.h()
x.o0(w)
x.o0(A.nA(w,8))
x.al=x.ai=0}else if(w>=8){w=x.ai
w===$&&B.h()
x.o0(w)
x.ai=A.nA(x.ai,8)
x.al=x.al-8}},
a7Q(){var x=this,w=x.al
w===$&&B.h()
if(w>8){w=x.ai
w===$&&B.h()
x.o0(w)
x.o0(A.nA(w,8))}else if(w>0){w=x.ai
w===$&&B.h()
x.o0(w)}x.al=x.ai=0},
ut(d){var x,w,v,u,t,s=this,r=s.fr
r===$&&B.h()
if(r>=0)x=r
else x=-1
w=s.id
w===$&&B.h()
r=w-r
w=s.k4
w===$&&B.h()
if(w>0){if(s.y===2)s.auO()
s.p4.U9(s)
s.R8.U9(s)
v=s.aE2()
w=s.bd
w===$&&B.h()
u=A.nA(w+3+7,3)
w=s.I
w===$&&B.h()
t=A.nA(w+3+7,3)
if(t<=u)u=t}else{t=r+5
u=t
v=0}if(r+4<=u&&x!==-1)s.akm(x,r,d)
else if(t===u){s.jx(2+(d?1:0),3)
s.a9Z($.cUC(),$.d4g())}else{s.jx(4+(d?1:0),3)
r=s.p4.b
r===$&&B.h()
x=s.R8.b
x===$&&B.h()
s.b14(r+1,x+1,v+1)
x=s.p1
x===$&&B.h()
r=s.p2
r===$&&B.h()
s.a9Z(x,r)}s.adm()
if(d)s.a7Q()
s.fr=s.id
s.VH()},
aHy(d){var x,w,v,u,t,s=this,r=s.r
r===$&&B.h()
x=r-5
x=65535>x?x:65535
for(r=d===D.t6;;){w=s.k2
w===$&&B.h()
if(w<=1){s.Vz()
w=s.k2
v=w===0
if(v&&r)return 0
if(v)break}v=s.id
v===$&&B.h()
w=s.id=v+w
s.k2=0
v=s.fr
v===$&&B.h()
u=v+x
if(w>=u){s.k2=w-u
s.id=u
s.ut(!1)}w=s.id
v=s.fr
t=s.Q
t===$&&B.h()
if(w-v>=t-262)s.ut(!1)}r=d===D.n8
s.ut(r)
return r?3:1},
akm(d,e,f){var x,w=this
w.jx(f?1:0,3)
w.a7Q()
w.ae=8
w.o0(e)
w.o0(A.nA(e,8))
x=(~e>>>0)+65536&65535
w.o0(x)
w.o0(A.nA(x,8))
x=w.ax
x===$&&B.h()
w.aYM(x,d,e)},
Vz(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.a
do{x=n.ay
x===$&&B.h()
w=n.k2
w===$&&B.h()
v=n.id
v===$&&B.h()
u=x-w-v
if(u===0&&v===0&&w===0){x=n.Q
x===$&&B.h()
u=x}else{x=n.Q
x===$&&B.h()
if(v>=x+x-262){w=n.ax
w===$&&B.h()
C.H.d3(w,0,x,w,x)
x=n.k1
t=n.Q
n.k1=x-t
n.id=n.id-t
x=n.fr
x===$&&B.h()
n.fr=x-t
x=n.cy
x===$&&B.h()
w=n.CW
w===$&&B.h()
v=w.$flags|0
s=x
r=s
do{--s
q=w[s]&65535
x=q>=t?q-t:0
v&2&&B.E(w)
w[s]=x}while(--r,r!==0)
x=n.ch
x===$&&B.h()
w=x.$flags|0
s=t
r=s
do{--s
q=x[s]&65535
v=q>=t?q-t:0
w&2&&B.E(x)
x[s]=v}while(--r,r!==0)
u+=t}}if(m.gh8())return
x=n.ax
x===$&&B.h()
r=n.aZ2(x,n.id+n.k2,u)
x=n.k2=n.k2+r
if(x>=3){w=n.ax
v=n.id
p=w[v]&255
n.cx=p
o=n.dy
o===$&&B.h()
o=C.e.cM(p,o)
v=w[v+1]
w=n.dx
w===$&&B.h()
n.cx=((o^v&255)&w)>>>0}}while(x<262&&!m.gh8())},
aHw(d){var x,w,v,u,t,s,r,q,p,o,n,m=this
for(x=d===D.t6,w=$.rW.a,v=0;;){u=m.k2
u===$&&B.h()
if(u<262){m.Vz()
u=m.k2
if(u<262&&x)return 0
if(u===0)break}if(u>=3){u=m.cx
u===$&&B.h()
t=m.dy
t===$&&B.h()
t=C.e.cM(u,t)
u=m.ax
u===$&&B.h()
s=m.id
s===$&&B.h()
u=u[s+2]
r=m.dx
r===$&&B.h()
r=m.cx=((t^u&255)&r)>>>0
u=m.CW
u===$&&B.h()
t=u[r]
v=t&65535
q=m.ch
q===$&&B.h()
p=m.at
p===$&&B.h()
q.$flags&2&&B.E(q)
q[(s&p)>>>0]=t
u.$flags&2&&B.E(u)
u[r]=s}if(v!==0){u=m.id
u===$&&B.h()
t=m.Q
t===$&&B.h()
t=(u-v&65535)<=t-262
u=t}else u=!1
if(u){u=m.ok
u===$&&B.h()
if(u!==2)m.fx=m.ae8(v)}u=m.fx
u===$&&B.h()
t=m.id
if(u>=3){t===$&&B.h()
o=m.Fp(t-m.k1,u-3)
u=m.k2
t=m.fx
u-=t
m.k2=u
s=$.rW.b
if(s===$.rW)B.a4(B.qp(w))
if(t<=s.b&&u>=3){u=m.fx=t-1
do{t=m.id=m.id+1
s=m.cx
s===$&&B.h()
r=m.dy
r===$&&B.h()
r=C.e.cM(s,r)
s=m.ax
s===$&&B.h()
s=s[t+2]
q=m.dx
q===$&&B.h()
q=m.cx=((r^s&255)&q)>>>0
s=m.CW
s===$&&B.h()
r=s[q]
v=r&65535
p=m.ch
p===$&&B.h()
n=m.at
n===$&&B.h()
p.$flags&2&&B.E(p)
p[(t&n)>>>0]=r
s.$flags&2&&B.E(s)
s[q]=t}while(u=m.fx=u-1,u!==0)
m.id=t+1}else{u=m.id=m.id+t
m.fx=0
t=m.ax
t===$&&B.h()
s=t[u]&255
m.cx=s
r=m.dy
r===$&&B.h()
r=C.e.cM(s,r)
u=t[u+1]
t=m.dx
t===$&&B.h()
m.cx=((r^u&255)&t)>>>0}}else{u=m.ax
u===$&&B.h()
t===$&&B.h()
o=m.Fp(0,u[t]&255)
m.k2=m.k2-1
m.id=m.id+1}if(o)m.ut(!1)}x=d===D.n8
m.ut(x)
return x?3:1},
aHx(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
for(x=d===D.t6,w=$.rW.a,v=0;;){u=l.k2
u===$&&B.h()
if(u<262){l.Vz()
u=l.k2
if(u<262&&x)return 0
if(u===0)break}if(u>=3){u=l.cx
u===$&&B.h()
t=l.dy
t===$&&B.h()
t=C.e.cM(u,t)
u=l.ax
u===$&&B.h()
s=l.id
s===$&&B.h()
u=u[s+2]
r=l.dx
r===$&&B.h()
r=l.cx=((t^u&255)&r)>>>0
u=l.CW
u===$&&B.h()
t=u[r]
v=t&65535
q=l.ch
q===$&&B.h()
p=l.at
p===$&&B.h()
q.$flags&2&&B.E(q)
q[(s&p)>>>0]=t
u.$flags&2&&B.E(u)
u[r]=s}u=l.fx
u===$&&B.h()
l.k3=u
l.fy=l.k1
l.fx=2
t=!1
if(v!==0){s=$.rW.b
if(s===$.rW)B.a4(B.qp(w))
if(u<s.b){u=l.id
u===$&&B.h()
t=l.Q
t===$&&B.h()
t=(u-v&65535)<=t-262
u=t}else u=t}else u=t
t=2
if(u){u=l.ok
u===$&&B.h()
if(u!==2){u=l.ae8(v)
l.fx=u}else u=t
s=!1
if(u<=5)if(l.ok!==1){if(u===3){s=l.id
s===$&&B.h()
s=s-l.k1>4096}}else s=!0
if(s){l.fx=2
u=t}}else u=t
t=l.k3
if(t>=3&&u<=t){u=l.id
u===$&&B.h()
o=u+l.k2-3
n=l.Fp(u-1-l.fy,t-3)
t=l.k2
u=l.k3
l.k2=t-(u-1)
u=l.k3=u-2
do{t=l.id=l.id+1
if(t<=o){s=l.cx
s===$&&B.h()
r=l.dy
r===$&&B.h()
r=C.e.cM(s,r)
s=l.ax
s===$&&B.h()
s=s[t+2]
q=l.dx
q===$&&B.h()
q=l.cx=((r^s&255)&q)>>>0
s=l.CW
s===$&&B.h()
r=s[q]
v=r&65535
p=l.ch
p===$&&B.h()
m=l.at
m===$&&B.h()
p.$flags&2&&B.E(p)
p[(t&m)>>>0]=r
s.$flags&2&&B.E(s)
s[q]=t}}while(u=l.k3=u-1,u!==0)
l.go=0
l.fx=2
l.id=t+1
if(n)l.ut(!1)}else{u=l.go
u===$&&B.h()
if(u!==0){u=l.ax
u===$&&B.h()
t=l.id
t===$&&B.h()
if(l.Fp(0,u[t-1]&255))l.ut(!1)
l.id=l.id+1
l.k2=l.k2-1}else{l.go=1
u=l.id
u===$&&B.h()
l.id=u+1
l.k2=l.k2-1}}}x=l.go
x===$&&B.h()
if(x!==0){x=l.ax
x===$&&B.h()
w=l.id
w===$&&B.h()
l.Fp(0,x[w-1]&255)
l.go=0}x=d===D.n8
l.ut(x)
return x?3:1},
ae8(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=$.rW.d0().d,g=i.id
g===$&&B.h()
x=i.k3
x===$&&B.h()
w=i.Q
w===$&&B.h()
w-=262
v=g>w?g-w:0
u=$.rW.d0().c
w=i.at
w===$&&B.h()
t=i.ax
t===$&&B.h()
s=i.ch
s===$&&B.h()
r=i.id+258
q=g+x
p=t[q-1]
o=t[q]
if(i.k3>=$.rW.d0().a)h=h>>>2
q=i.k2
q===$&&B.h()
if(u>q)u=q
n=r-258
m=x
l=g
do{A:{g=d+m
x=!0
if(t[g]===o)if(t[g-1]===p)if(t[d]===t[l]){k=d+1
g=t[k]!==t[l+1]}else{g=x
k=d}else{g=x
k=d}else{g=x
k=d}if(g)break A
l+=2;++k
do{++l;++k
g=!1
if(t[l]===t[k]){++l;++k
if(t[l]===t[k]){++l;++k
if(t[l]===t[k]){++l;++k
if(t[l]===t[k]){++l;++k
if(t[l]===t[k]){++l;++k
if(t[l]===t[k]){++l;++k
if(t[l]===t[k]){++l;++k
g=t[l]===t[k]&&l<r}}}}}}}}while(g)
j=258-(r-l)
if(j>m){i.k1=d
if(j>=u){m=j
break}g=n+j
p=t[g-1]
o=t[g]
m=j}l=n}d=s[d&w]&65535
if(d>v){--h
g=h!==0}else g=!1}while(g)
g=i.k2
if(m<=g)return m
return g},
aZ2(d,e,f){var x,w,v,u,t=this
if(f===0||t.a.gh8())return 0
x=t.a.fl(f)
w=x.gt(x)
if(w===0)return 0
v=x.dv()
u=v.length
if(w>u)w=u
C.H.ez(d,e,e+w,v)
t.e+=w
t.d=A.hJ(v,t.d)
return w},
VH(){var x,w=this,v=w.x
v===$&&B.h()
x=w.f
x===$&&B.h()
w.b.l1(x,v)
x=w.w
x===$&&B.h()
w.w=x+v
v=w.x-v
w.x=v
if(v===0)w.w=0},
aL4(d){switch(d){case 0:return new A.pv(0,0,0,0,0)
case 1:return new A.pv(4,4,8,4,1)
case 2:return new A.pv(4,5,16,8,1)
case 3:return new A.pv(4,6,32,32,1)
case 4:return new A.pv(4,4,16,16,2)
case 5:return new A.pv(8,16,32,32,2)
case 6:return new A.pv(8,16,128,128,2)
case 7:return new A.pv(8,32,128,256,2)
case 8:return new A.pv(32,128,258,1024,2)
case 9:return new A.pv(32,258,258,4096,2)}return null}}
A.pv.prototype={}
A.bQz.prototype={
aKX(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.a
d===$&&B.h()
x=e.c
x===$&&B.h()
w=x.a
v=x.b
u=x.c
t=x.e
for(x=a0.rx,s=x.$flags|0,r=0;r<=15;++r){s&2&&B.E(x)
x[r]=0}q=a0.ry
p=a0.x1
p===$&&B.h()
o=q[p]
d.$flags&2&&B.E(d)
d[o*2+1]=0
for(n=p+1,p=w!=null,m=0;n<573;++n){l=q[n]
o=l*2
k=o+1
r=d[d[k]*2+1]+1
if(r>t){++m
r=t}d[k]=r
j=e.b
j===$&&B.h()
if(l>j)continue
j=x[r]
s&2&&B.E(x)
x[r]=j+1
i=l>=u?v[l-u]:0
h=d[o]
o=a0.bd
o===$&&B.h()
a0.bd=o+h*(r+i)
if(p){o=a0.I
o===$&&B.h()
a0.I=o+h*(w[k]+i)}}if(m===0)return
r=t-1
do{for(g=r;p=x[g],p===0;)--g
s&2&&B.E(x)
x[g]=p-1
p=g+1
x[p]=x[p]+2
x[t]=x[t]-1
m-=2}while(m>0)
for(r=t;r!==0;--r){l=x[r]
while(l!==0){--n
f=q[n]
s=e.b
s===$&&B.h()
if(f>s)continue
s=f*2
p=s+1
o=d[p]
if(o!==r){k=a0.bd
k===$&&B.h()
a0.bd=k+(r-o)*d[s]
d[p]=r}--l}}},
U9(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a
g===$&&B.h()
x=h.c
x===$&&B.h()
w=x.a
v=x.d
d.to=0
d.x1=573
for(x=g.$flags|0,u=d.ry,t=u.$flags|0,s=d.x2,r=s.$flags|0,q=0,p=-1;q<v;++q){o=q*2
if(g[o]!==0){o=++d.to
t&2&&B.E(u)
u[o]=q
r&2&&B.E(s)
s[q]=0
p=q}else{x&2&&B.E(g)
g[o+1]=0}}for(o=w!=null;n=d.to,n<2;){++n
d.to=n
if(p<2){++p
m=p}else m=0
t&2&&B.E(u)
u[n]=m
n=m*2
x&2&&B.E(g)
g[n]=1
r&2&&B.E(s)
s[m]=0
l=d.bd
l===$&&B.h()
d.bd=l-1
if(o){l=d.I
l===$&&B.h()
d.I=l-w[n+1]}}h.b=p
for(q=C.e.a5(n,2);q>=1;--q)d.Y1(g,q)
m=v
do{q=u[1]
o=u[d.to--]
t&2&&B.E(u)
u[1]=o
d.Y1(g,1)
k=u[1]
o=--d.x1
u[o]=q;--o
d.x1=o
u[o]=k
o=q*2
n=g[o]
l=k*2
j=g[l]
x&2&&B.E(g)
g[m*2]=n+j
j=s[q]
n=s[k]
if(j>n)n=j
r&2&&B.E(s)
s[m]=n+1
g[l+1]=m
g[o+1]=m
i=m+1
u[1]=m
d.Y1(g,1)
if(d.to>=2){m=i
continue}else break}while(!0)
u[--d.x1]=u[1]
h.aKX(d)
A.e8B(g,p,d.rx)}}
A.c9N.prototype={}
A.VA.prototype={
gaqn(){var x=this
return!x.r&&x.c===x.e&&x.b===x.w},
SZ(d,e,f){var x,w,v,u,t,s,r,q=this
if(f>0)x=e+f>d.length
else x=!0
if(x)return!1
x=e+f
w=d[x-1]
if(w===0)return!1
v=B.hQ(d)
q.d=v
q.e=e
q.f=x
q.r=!1
if(f>=4){x-=4
q.c=x
q.a=v.getUint32(x,!0)
q.w=32}else{q.c=e
for(u=f-1,t=0;u>=0;--u)t=(t<<8|d[e+u])>>>0
q.a=C.e.cX(t,4-f<<3>>>0)
q.w=f<<3>>>0}if(w>=16){s=w>>>4
r=4}else{s=w
r=0}if(s>=4){s=s>>>2
r+=2}q.b=8-(s>=2?r+1:r)
return!0},
HH(d){return C.e.me(C.e.cM(this.a,this.b),32-d)},
m1(d){var x
if(d===0)return 0
x=this.HH(d)
this.b+=d
return x},
a38(){var x,w,v=this,u=v.b,t=v.w
if(u>t){v.r=!0
v.b=t
return}t=v.c
x=v.e
if(t===x)return
w=t-C.e.aW(u,3)
if(w<x){v.b=u-(t-x<<3>>>0)
v.c=x
u=x}else{v.c=w
v.b=u&7
u=w}v.a=v.d.getUint32(u,!0)}}
A.VB.prototype={
f9(d,e,f){this.a_h(f>=32?e:(e&C.e.cM(1,f)-1)>>>0,f)
return},
a_h(d,e){var x=this,w=x.d&63
if(w>=32)x.c=(x.c|A.d12(d,w-32))>>>0
else{x.b=(x.b|A.d12(d,w))>>>0
if(w>0)x.c=(x.c|C.e.me(d,32-w))>>>0}x.d+=e
return},
hz(){var x,w=this,v=C.e.aW(w.d,3),u=w.a,t=w.e,s=w.b
u.$flags&2&&B.E(u,11)
u.setUint32(t,s,!0)
u.setUint32(w.e+4,w.c,!0)
w.e+=v
w.d&=7
x=v<<3&63
if(x>=32){w.b=C.e.me(w.c,x-32)
w.c=0}else if(x>0){w.b=(C.e.n7(w.b,x)|A.d12(w.c,32-x))>>>0
w.c=C.e.n7(w.c,x)}return},
cF(){var x,w=this
w.a_h(1,1)
w.hz()
x=w.e
return x+(w.d>0?1:0)}}
A.bwu.prototype={
biU(d,e,f,g){var x,w,v,u=this,t=null,s=u.b
s.p4=f
s.biT(d,e,f)
x=u.r
if(x!=null)x.bdK(d,e,f)
x=u.d
x.a29(g)
if(g.e){w=u.a
w.bgq(g.r,g.f.b)
v=s.k4
v.cx=w.e?w.a:t
s=x.x
v.cy=s.e?s.a:t
s=x.y
v.db=s.e?s.a:t
s=x.z
v.dx=s.e?s.a:t}},
zo(d){var x=this.b,w=x.b,v=x.c
if(x.a.a>=4){A.bwO(w,d)
A.bwO(v,d)}else{A.Dv(w,d)
A.Dv(v,d)}A.Dv(x.cx,d)
A.Dv(x.ch,d)
w=x.p2
x.p2=w>d?w-d:0
w=x.CW
x.CW=w>d?w-d:0
w=x.p4
x.p4=w>d?w-d:0
w=x.R8
x.R8=w>d?w-d:0
x=this.r
if(x!=null)x.zo(d)},
P1(a0,a1,a2,a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.at
e.at=!1
if(!d)e.d.y.e=!1
x=a2-a1
w=x>0
if(w){v=a6[0]
u=a6[1]
t=a6[2]
s=e.r
r=e.w
q=e.ax
if(s!=null&&r!=null){s.atP(a0,B.hQ(a0),a1,a2,r)
e.b.p1=r}else if(q!=null)e.b.p1=q
p=e.b
o=e.c
o.r=o.e=0
p.rx=!1
n=p.p2
if(n<a3)n=p.p2=a3
if(a1>n+384){m=a1-n-384
p.p2=a1-(m<192?m:192)}l=B.hQ(a0)
n=p.p4
k=n>a3
p.RG=k
j=p.a
i=j.a
if(i===5){if(j.r>=3&&p.k4.f===0&&!k&&a1===n){n=p.fx
k=a6[0]
n.$flags&2&&B.E(n)
n[0]=k
n[1]=a6[1]
n[2]=a6[2]
p.afj(a0,l,a1,a2,a3,o,n)
o.r=o.e=0
p.eH()}p.afj(a0,l,a1,a2,a3,o,a6)}else if(i===0)if(p.agq(a2,a3))p.aWu(a0,l,a1,a2,a3,o,a6)
else p.aWt(a0,l,a1,a2,a3,o,a6)
else if(i===1)if(p.agq(a2,a3))p.aWp(a0,l,a1,a2,a3,o,a6)
else p.aWo(a0,l,a1,a2,a3,o,a6)
else p.aWg(a0,l,a1,a2,a3,o,a6,i===4)
if(q!=null)q.avB(x)
if(e.x){h=e.e.bca(e.f,o,e.a,e.d)
if(h>0){e.b7S(a0,a1,x,a4,a5,a6,d,h,v,u,t)
return}}g=o.e
f=e.a8W(a0,a1,x,0,o.r,0,g,d)
if(f===1){a6.$flags&2&&B.E(a6)
a6[0]=v
a6[1]=u
a6[2]=t
A.VC(a4,a5,1,x)
a4.b6(a0[a1])
return}if(f>0){A.VC(a4,a5,2,f)
a4.mT(e.f,0,f)
e.d.pg()
e.a.pg()
return}a6.$flags&2&&B.E(a6)
a6[0]=v
a6[1]=u
a6[2]=t}A.VC(a4,a5,0,x)
if(w)a4.mT(a0,a1,a2)},
b7S(a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=a0.y
a1.$flags&2&&B.E(a1)
a1[0]=b0
a1[1]=b1
a1[2]=b2
x=a0.z
C.aJ.iz(x,0,a1)
for(w=a0.Q,v=a0.c,u=a0.e.a,t=a0.f,s=a0.d,r=s.x,q=s.y,s=s.z,p=a0.a,o=a3,n=0,m=0,l=0;l<=a9;++l,m=k){k=u[l]
j=v.Qa(0,m)
i=v.Qa(m,k)
h=k===v.r?v.e:j+i
g=i+v.bgN(m,k)
n+=g
f=l===a9
if(f)g+=a4-n
C.aJ.iz(w,0,a1)
A.emQ(a1,x,v,m,k)
e=a0.a8W(a2,o,g,m,k,j,h,a8)
d=f&&a6
if(e>1){A.VC(a5,d,2,e)
a5.mT(t,0,e)
r.pg()
q.pg()
s.pg()
p.pg()}else{if(e===1){A.VC(a5,d,1,g)
a5.b6(a2[o])}else{A.VC(a5,d,0,g)
a5.mT(a2,o,o+g)}C.aJ.iz(a1,0,w)}o+=g}x=a1[0]
a7.$flags&2&&B.E(a7)
a7[0]=x
a7[1]=a1[1]
a7[2]=a1[2]},
a8W(d,e,f,g,h,i,j,k){var x=this,w=h-g,v=w===0||C.e.f4(j-i,w)>=20,u=x.f,t=x.c,s=x.a.bd3(u,0,t.a,i,j,v),r=s+x.d.bd2(u,s,t,g,h)
if(r>=f-(C.e.aW(f,x.as)+2))r=0
if(!k&&r<25&&f>1&&A.e7I(d,e,e+f))return 1
return r}}
A.bwv.prototype={
a5B(d,e,f,g,h,i){var x,w,v=f<g?f:g
if(v<131072||i<3)return v
x=h.a
w=D.cMj[x]
if(x===3&&h.r>1)w=3
return w===0?this.aKV(d,e,v):this.aEC(d,e,v,w-1)},
aKV(d,e,f){var x,w,v,u,t,s,r=this,q=r.a
r.Fw(d,e,512,q,1,8)
r.d=512
x=r.b
r.Fw(d,e+f-512,512,x,1,8)
r.e=512
if(!r.aac(0,8))return f
w=C.e.aW(f,1)
v=r.c
r.Fw(d,e+w-256,512,v,1,8)
u=r.V9(q,r.d,v,512,8)
t=r.V9(x,r.e,v,512,8)
s=u-t
if((s<0?-s:s)<87381)return w
return u>t?C.e.aW(f,2):f-C.e.aW(f,2)},
aEC(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n=this,m=D.cwt[g],l=D.cAK[g],k=n.a
n.Fw(d,e,8191,k,m,l)
x=C.e.f4(8191,m)
n.d=x
for(w=f-8192,v=n.b,u=k.$flags|0,t=3,s=8192;s<=w;s+=8192){n.Fw(d,e+s,8191,v,m,l)
n.e=x
if(n.aac(t,l))return s
for(r=C.e.cX(1,l),q=0;q<r;++q){p=k[q]
o=v[q]
u&2&&B.E(k)
k[q]=p+o}n.d=n.d+n.e
if(t>0)--t}return f},
Fw(d,e,f,g,h,i){var x,w,v,u,t
C.aJ.ei(g,0,C.e.cX(1,i),0)
if(i===8){for(x=g.$flags|0,w=0;w<f;w+=h){v=d[e+w]
u=g[v]
x&2&&B.E(g)
g[v]=u+1}return}t=32-i
for(x=g.$flags|0,w=0;w<f;w+=h){v=e+w
v=C.e.me(((d[v]|d[v+1]<<8)>>>0)*2654435769>>>0,t)
u=g[v]
x&2&&B.E(g)
g[v]=u+1}},
aac(d,e){var x=this
return x.V9(x.a,x.d,x.b,x.e,e)>=C.e.a5(x.d*x.e*(14+d),16)},
V9(d,e,f,g,h){var x,w,v,u
for(x=C.e.cX(1,h),w=0,v=0;v<x;++v){u=d[v]*g-f[v]*e
w+=u<0?-u:u}return w}}
A.ai9.prototype={
gFx(){var x=this.at
if(x===$)x=this.at=new A.D2(this.a,new Uint8Array(65536),D.ae)
return x},
gLD(){var x,w=this,v=w.ax
if(v===$){w.gK8()
x=A.d1_(w.y,w.as)
w.ax!==$&&B.aC()
v=w.ax=x}return v},
gEo(){var x,w=this,v=w.ay
if(v===$){x=C.e.cX(1,w.gLD().b)
w.ay!==$&&B.aC()
w.ay=x
v=x}return v},
galG(){var x,w,v,u=this,t=u.ch
if(t===$){x=u.as
if(x<1)w=1
else{v=u.gEo()
x=x<v?x:v
w=x}u.ch!==$&&B.aC()
t=u.ch=w}return t},
gDr(){var x,w=this,v=w.CW
if(v===$){x=w.galG()
x=x<131072?x:131072
w.CW!==$&&B.aC()
v=w.CW=x}return v},
gDs(){var x,w=this,v=w.cx
if(v===$){x=A.dch(w.gDr(),w.gLD())
w.cx!==$&&B.aC()
w.cx=x
v=x}return v},
gU6(){var x,w,v,u,t,s=this,r=s.dy
if(r===$){x=s.gDs().b
w=x.ga5G()
v=s.gEo()
if(w<v)w=v
s.gK8()
u=s.gDr()
x=x.gT5()
t=new Uint8Array(v+w+u+x)
s.dy!==$&&B.aC()
s.dy=t
r=t}return r},
gK8(){return null},
aYE(){return},
oU(){var x=this,w=x.as,v=x.k1,u=x.e,t=x.d
if(v+(u-t)>w)throw B.y(A.eG("Input is longer than contentSize "+w))
v=x.gDr()
if(w===v)return
while(x.e-x.d>=v){x.abA(v)
x.aaK(!1)}},
qG(){var x=this,w=x.as,v=x.k1,u=x.e-x.d
if(v+u!==w)throw B.y(A.eG("Input is "+(v+x.gb93())+" bytes, contentSize is "+w))
if(!x.id&&v===0&&u===0){x.id=!0
v=x.gFx()
x.gK8()
A.emK(v,!0,x.y,0,!0)}else x.alN()
v=x.e-x.d
if(v>0)x.abA(v)
x.aaK(!0)
v=x.gFx()
A.egO(v,x.dx.DJ().b)
v.ui()},
abA(d){var x,w,v,u,t,s,r,q=this
q.aYE()
x=q.fx
w=q.gU6()
if(x+d>w.length){x=q.fr
v=q.gEo()
u=x>v?q.fr-v:0
x=q.gDs()
u-=C.e.S(u,x.b.gT5())
if(u>0){C.H.d3(w,0,q.fx-u,w,u)
q.fr-=u
q.fx-=u
v=q.fy
q.fy=v>u?v-u:0
x.zo(u)}}x=q.k1
if(x>0){t=q.k2
if(t===$){v=q.galG()
s=q.gDr()
q.k2!==$&&B.aC()
t=q.k2=v+s}x=C.e.S(x,t)===0}else x=!1
if(x){x=q.gDs().b
x.p2=x.p4=q.fx}x=q.b
v=q.d
r=B.fg(x,v,v+d)
v=q.fx
C.H.ez(w,v,v+d,r)
q.dx.l_(w,q.fx,d)
q.fx+=d
q.k1+=d
q.dT(0,d)},
aaK(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.alN()
x=l.fx-l.fr
if(x===0){if(d){w=l.gDs()
v=l.gU6()
u=l.fr
w.P1(v,u,u,l.fy,l.gFx(),!0,l.db)}return}for(w=l.db,v=l.cy;x>0;){u=l.gU6()
t=v.a5B(u,l.fr,x,l.gDr(),l.gLD(),l.go)
s=l.gDs()
r=s.b
q=r.R8
if(q!==0&&l.fr+t-q>l.gEo())r.R8=0
p=r.R8!==0?l.fy:l.fr-l.gEo()
r=l.gFx()
o=r.c
q=l.fr
n=l.fy
if(p>n)n=p
m=d&&t===x
s.P1(u,q,q+t,n,r,m,w)
l.go=l.go+(t-(r.c-o))
l.fr+=t
x-=t}},
alN(){var x,w,v,u=this
if(u.id)return
u.id=!0
x=u.as
w=u.gFx()
v=u.gLD().b
u.gK8()
A.dck(w,x,x<=C.e.cX(1,v),!0,v,0)
return}}
A.cYA.prototype={}
A.bwA.prototype={
bd7(d,e,f,g,h,i){var x=d.Ie(e)
if(x!=null){this.alL(null,x,0,e,f,!1,h,i)
return}this.alL(d,null,0,e,f,!1,h,i)},
alL(b7,b8,b9,c0,c1,c2,c3,c4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3=c3==null,b4=!b3&&c3.c>=8&&!C.H.ga2(c3.b)?c3:b2,b5=b4==null,b6=b5?b2:b4.b.length
if(b6==null)b6=0
b3=b3?b2:c3.c
x=A.d1_(c4,c0+(b3==null?0:b3))
b3=x.b
w=C.e.cX(1,b3)
v=c0<=w
u=v?c0:w
t=c1.gt(c1)
s=b5?b2:b4.a
A.dck(c1,c0,v,!1,b3,s==null?0:s)
r=u<131072?u:131072
q=A.dch(r,x)
b3=q.b
p=b3.gT5()
o=b3.ga5G()
if(o<w)o=w
s=b8==null
n=!s
if(!n||!b5){m=s&&w+o+r+p<c0?w+o+r+p:c0
l=new Uint8Array(b6+m)
if(!b5)C.H.ez(l,0,b6,b4.b)
if(n)C.H.d3(l,b6,b6+c0,b8,b9)
k=b6
j=l}else{k=b9
j=b8}i=k-b6
n=this.b
h=b5?b2:b4.d
C.aJ.iz(n,0,h==null?$.cV3():h)
if(!b5)q.biU(j,i,k,b4)
if(c0===0)q.P1(j,k,k,i,c1,!0,n)
g=s?k:k+c0
f=s?0:c0
for(b5=this.c,s=j.length,h=q.r,e=0,d=0;d<c0;k=a9){if(g-k<r&&f<c0){if(g===s){a0=k>w?k-w:0
a0-=C.e.S(a0,p)
g-=a0
C.H.d3(j,0,g,j,a0)
k-=a0
i=i>a0?i-a0:0
b3.zo(a0)
if(h!=null)h.zo(a0)}a1=s-g
a2=c0-f
if(a1>a2)a1=a2
for(a3=0;a3<a1;){a4=b7.oF(j,g+a3,a1-a3)
if(a4<=0)throw B.y(A.eG("zstd: the input ended "+a1+" bytes early"))
a3+=a4}g+=a1
f+=a1}a5=b5.a5B(j,k,c0-d,r,x,e)
a6=b3.R8
a7=(a6!==0&&k+a5-a6>w?b3.R8=0:a6)!==0?i:k-w
a8=c1.gt(c1)
a9=k+a5
a6=a7>i?a7:i
d+=a5
q.P1(j,k,a9,a6,c1,d===c0,n)
e+=a5-(c1.gt(c1)-a8)
if(d===a5&&d<c0){b0=c0+C.e.aW(c0,7)+64
b1=c1.gt(c1)-t
a1=b1+C.e.f4(b1*(c0-d),d)
a1+=C.e.aW(a1,3)
c1.tK(t+(a1<b0?a1:b0))}}}}
A.bwE.prototype={}
A.bwD.prototype={}
A.aid.prototype={
n(d){return"ZstdFseException: "+this.a}}
A.aic.prototype={
n(d){return"ZstdFseEncoderException: "+this.a}}
A.bwC.prototype={
Bc(d,e,f,g,h,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=C.e.cM(1,f)
j.c=f
j.d=e
a0.$flags&2&&B.E(a0)
a0[0]=0
for(x=e+1,w=1;w<=x;++w){v=w-1
u=d[v]
v=a0[v]
a0[w]=v+(u===-1?1:u)}A.d10(d,e,i,g,h)
for(x=j.a,v=x.$flags|0,t=0;t<i;++t){s=g[t]
r=a0[s]
a0[s]=r+1
v&2&&B.E(x)
x[r]=i+t}for(q=j.b,x=q.$flags|0,p=(f<<16>>>0)-i,o=(f+1<<16>>>0)-i,n=0,w=0;w<=e;++w){u=d[w]
if(u===0){m=o
l=0}else if(u===-1||u===1){l=n-1;++n
m=p}else{k=f-(C.e.ghJ(u-1)-1)
m=(k<<16>>>0)-C.e.cM(u,k)
l=n-u
n+=u}v=w*2
x&2&&B.E(q)
q[v]=m
q[v+1]=l}},
yn(d){var x=this.b,w=d*2,v=x[w],u=C.e.aW(v+32768,16)
return this.a[C.e.aW((u<<16>>>0)-v,u)+x[w+1]]},
qC(d,e,f){var x=this.b,w=f*2,v=C.e.aW(e+x[w],16)&63
d.f9(0,e,v)
return this.a[C.e.xs(e,v)+x[w+1]]}}
A.bwH.prototype={}
A.aig.prototype={
n(d){return"ZstdHuffmanException: "+this.a}}
A.bwG.prototype={}
A.aif.prototype={
n(d){return"ZstdHuffmanEncoderException: "+this.a}}
A.bwF.prototype={
nd(d,e){var x,w,v,u,t,s,r,q,p=this
p.r=0
for(x=0,w=0;w<256;++w)if(d[w]!==0){++x
p.r=w}if(x<2)return!1
if(p.c)v=p.b0M(d,x)
else{u=C.e.ghJ(e-1)-1-1
v=u>=0&&u<11?u:11
t=C.e.ghJ(e)-1+1
s=C.e.ghJ(p.r)-1+2
r=t<s?t:s
if(r>v)v=r
if(v<5)v=5}p.aiT(d)
q=x-1
p.f=p.adW(q,v,p.alT(q))
p.a7G(q)
return!0},
b0M(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=C.e.ghJ(e)-1+1
for(x=l.b,w=e-1,v=l.d,u=k,t=4611686018427388e3,s=11;u<=11;++u){l.aiT(d)
r=l.adW(w,u,l.alT(w))
if(r<u&&u>k)break
l.f=r
l.a7G(w)
q=l.a4k(v,0)
if(q<0)continue
for(p=l.r,o=0,n=0;n<=p;++n)o+=x[n]*d[n]
m=C.e.aW(o,3)+q
if(m>t+1)break
if(m<t){s=u
t=m}}return s},
aiT(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.Q
C.aJ.ei(j,0,192,0)
for(x=0;x<=k.r;++x){w=d[x]
if(w!==0){v=w<165?w:A.Md(w)+158
u=j[v]
j.$flags&2&&B.E(j)
j[v]=u+1}}for(v=j.$flags|0,u=k.as,t=u.$flags|0,s=191;s>0;s=q){r=j[s]
q=s-1
p=j[q]
v&2&&B.E(j)
j[q]=p+r
t&2&&B.E(u)
u[s]=r}for(v=k.w,p=v.$flags|0,o=k.z,n=o.$flags|0,x=0;x<=k.r;++x){w=d[x]
if(w!==0){m=(w<165?w:A.Md(w)+158)+1
l=u[m]
t&2&&B.E(u)
u[m]=l+1
p&2&&B.E(v)
v[l]=w
n&2&&B.E(o)
o[l]=x}}for(s=165;s<191;++s){v=u[s]
t=j[s]
if(v-t>1)k.Y5(t,v-1)}},
Y5(d,e){var x,w,v,u,t,s=this
if(e-d<8){s.aQA(d,e)
return}for(x=e,w=d;w<x;){v=s.aXi(w,x)
u=v-1
t=v+1
if(v-w<x-v){s.Y5(w,u)
w=t}else{s.Y5(t,x)
x=u}}},
aQA(d,e){var x,w,v,u,t,s,r,q,p,o
for(x=d+1,w=this.w,v=w.$flags|0,u=this.z,t=u.$flags|0;x<=e;++x){s=w[x]
r=u[x]
q=x
for(;;){if(!(q>d&&w[q-1]<s))break
p=q-1
o=w[p]
v&2&&B.E(w)
w[q]=o
o=u[p]
t&2&&B.E(u)
u[q]=o
q=p}v&2&&B.E(w)
w[q]=s
t&2&&B.E(u)
u[q]=r}},
aXi(d,e){var x,w=this.w,v=w[e],u=d-1
for(x=d;x<e;++x)if(w[x]>v){++u
this.aju(u,x)}w=u+1
this.aju(w,e)
return w},
aju(d,e){var x=this.w,w=x[d],v=this.z,u=v[d],t=x[e]
x.$flags&2&&B.E(x)
x[d]=t
t=v[e]
v.$flags&2&&B.E(v)
v[d]=t
x[e]=w
v[e]=u},
alT(d){var x,w,v,u,t,s,r=257+d-1,q=this.w,p=q[d],o=d-1,n=q[o]
q.$flags&2&&B.E(q)
q[257]=p+n
n=this.x
n.$flags&2&&B.E(n)
n[d]=257
n[o]=257
x=d-2
for(w=258;w<=r;++w)q[w]=1073741824
for(v=258,u=257;v<=r;){t=x>=0&&q[x]<q[u]?x:u
if(t===x)--x
else ++u
s=x>=0&&q[x]<q[u]?x:u
if(s===x)--x
else ++u
q[v]=q[t]+q[s]
n[t]=v
n[s]=v;++v}q=this.y
q.$flags&2&&B.E(q)
q[r]=0
for(w=r-1;w>=257;--w)q[w]=q[n[w]]+1
for(w=0;w<=d;++w)q[w]=q[n[w]]+1
return r},
adW(d,e,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this.y,f=g[d]
if(f<=e)return f
x=f-e
w=C.e.cM(1,x)
for(v=g.$flags|0,u=d,t=0;s=g[u],s>e;){t+=w-C.e.cM(1,f-s)
v&2&&B.E(g)
g[u]=e;--u}for(;;){if(!(u>=0&&g[u]===e))break;--u}t=C.e.u7(t,x)
for(x=this.at,s=x.$flags|0,r=0;r<14;++r){s&2&&B.E(x)
x[r]=4294967295}for(q=u,p=e;q>=0;--q){o=g[q]
if(o>=p)continue
s&2&&B.E(x)
x[e-o]=q
p=o}for(n=this.w;t>0;){m=C.e.ghJ(t)-1+1
for(;m>1;m=k){l=x[m]
k=m-1
j=x[k]
if(l===4294967295)continue
if(j===4294967295)break
if(n[l]<=2*n[j])break}for(;;){if(!(m<14&&x[m]===4294967295))break;++m}if(m>=14)throw B.y(new A.aif("No rank left to widen",null,null))
i=m-1
t-=C.e.cM(1,i)
q=x[m]
h=g[q]
v&2&&B.E(g)
g[q]=h+1
if(x[i]===4294967295){s&2&&B.E(x)
x[i]=q}if(q===0){s&2&&B.E(x)
x[m]=4294967295}else{i=q-1
s&2&&B.E(x)
x[m]=i
if(g[i]!==e-m)x[m]=4294967295}}while(t<0){n=x[1]
if(n===4294967295){while(g[u]===e)--u
n=u+1
i=g[n]
v&2&&B.E(g)
g[n]=i-1
s&2&&B.E(x)
x[1]=n;++t
continue}++n
i=g[n]
v&2&&B.E(g)
g[n]=i-1
i=x[1]
s&2&&B.E(x)
x[1]=i+1;++t}return e},
a7G(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
for(x=e.f,w=e.ax,v=w.$flags|0,u=0;u<=x;++u){v&2&&B.E(w)
w[u]=0}for(t=e.y,s=0;s<=d;++s){r=t[s]
q=w[r]
v&2&&B.E(w)
w[r]=q+1}for(v=e.ay,r=v.$flags|0,p=0;x>0;--x){r&2&&B.E(v)
v[x]=p
p=p+w[x]>>>1}for(w=e.b,q=w.$flags|0,o=e.a,n=o.$flags|0,m=e.e,l=m.$flags|0,k=0;k<256;++k){q&2&&B.E(w)
w[k]=0
n&2&&B.E(o)
o[k]=0
l&2&&B.E(m)
m[k]=0}for(j=e.z,x=0;x<=d;++x){i=j[x]
h=t[x]
q&2&&B.E(w)
w[i]=h}for(t=e.r,k=0;k<=t;++k){g=w[k]
if(g!==0){f=v[g]
r&2&&B.E(v)
v[g]=f+1
n&2&&B.E(o)
o[k]=f
l&2&&B.E(m)
m[k]=(f|g<<16)>>>0}}},
bgv(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
g.f=e
x=d.length
g.r=x-1
for(w=g.b,v=w.$flags|0,u=g.a,t=u.$flags|0,s=g.e,r=s.$flags|0,q=0;q<256;++q){v&2&&B.E(w)
w[q]=0
t&2&&B.E(u)
u[q]=0
r&2&&B.E(s)
s[q]=0}p=g.ax
C.cE.ei(p,0,12,0)
for(o=e+1,n=p.$flags|0,q=0;q<x;++q){m=d[q]
if(m!==0){l=o-m
v&2&&B.E(w)
w[q]=l
k=p[l]
n&2&&B.E(p)
p[l]=k+1}}for(v=g.ay,o=v.$flags|0,j=e,i=0;j>0;--j){o&2&&B.E(v)
v[j]=i
i=i+p[j]>>>1}for(q=0;q<x;++q){l=w[q]
if(l!==0){h=v[l]
o&2&&B.E(v)
v[l]=h+1
t&2&&B.E(u)
u[q]=h
r&2&&B.E(s)
s[q]=(h|l<<16)>>>0}}},
a4k(d,e){var x,w,v,u,t,s,r=this,q=r.r,p=new Uint8Array(q)
for(x=r.f+1,w=r.b,v=0;v<q;++v){u=w[v]
p[v]=u===0?0:x-u}q=e+1
t=r.aGa(d,q,p)
if(t>1&&t<C.e.a5(r.r,2)){d.$flags&2&&B.E(d)
d[e]=t
return t+1}x=r.r
if(x>128)return-1
d.$flags&2&&B.E(d)
d[e]=128+x-1
for(v=0;v<x;v+=2){w=v+1
s=w<x?p[w]:0
d[q+(v>>>1)]=(p[v]<<4|s)>>>0}return C.e.aW(x+1,1)+1},
aGa(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=f.length
if(g<=2)return 0
x=new Uint32Array(13)
for(w=0,v=0;v<g;++v){u=f[v]
x[u]=x[u]+1
if(u>w)w=u}for(t=0,u=0;u<=w;++u){s=x[u]
if(s>t)t=s}if(t===g||t===1)return 0
r=A.d0Z(6,g,w)
q=w+1
p=new Int16Array(q)
if(!A.d0Y(p,x,g,w,r,!1))return 0
o=A.cTE(d,e,p,w,r)
n=A.Jz(r,q)
m=C.e.cM(1,r)
m=new Uint8Array(m)
q=new Uint16Array(q)
n.Bc(p,w,r,m,q,new Uint32Array(w+2))
l=new A.VB(B.hQ(d),e+o)
k=g-1
j=k-1
if((g&1)!==0){i=n.yn(f[k])
h=n.yn(f[j])
k=j-1
i=n.qC(l,i,f[k])
l.hz()}else{h=n.yn(f[k])
i=n.yn(f[j])
k=j}if((g-2&2)!==0){--k
h=n.qC(l,h,f[k]);--k
i=n.qC(l,i,f[k])
l.hz()}while(k>0){--k
h=n.qC(l,h,f[k]);--k
i=n.qC(l,i,f[k]);--k
h=n.qC(l,h,f[k]);--k
i=n.qC(l,i,f[k])
l.hz()}l.f9(0,h,r)
l.hz()
l.f9(0,i,r)
l.hz()
return l.cF()-e},
aoT(d,e,f,g,h){var x,w,v,u,t,s,r,q=h-g
if(q<256||this.ch)return this.aaL(d,e,f,g,h)
x=C.e.aW(q+3,2)
w=e+6
for(v=d.$flags|0,u=0;u<4;++u){t=g+u*x
s=this.aaL(d,w,f,t,u===3?h:t+x)
if(s>0)r=u<3&&s>65535
else r=!0
if(r)return-1
if(u<3){r=e+u*2
v&2&&B.E(d)
d[r]=s&255
d[r+1]=C.e.aW(s,8)&255}w+=s}return w-e},
aaL(d,e,f,g,h){var x,w,v,u,t=new A.VB(B.hQ(d),e)
for(x=this.e,w=h;w>g;){v=0
for(;;){if(!(v<4&&w>g))break;--w
u=x[f[w]]
t.a_h(u&65535,u>>>16);++v}t.hz()}return t.cF()-e}}
A.bwJ.prototype={
avB(d){var x,w,v=this,u=v.f+d,t=v.a,s=v.b
for(;;){if(!(u!==0&&v.e<v.d))break
x=v.e
w=t[x]+s[x]
if(u>=w){u-=w
v.e=x+1}else{v.f=u
return}}v.f=0}}
A.bwQ.prototype={
as1(d,e,f,g,h,i){var x,w,v=this,u=v.a
if(u!=null){x=u.d
x=x===0||v.b>=x}else x=!0
if(x)return f
x=v.e
if(g>=x){if(g>x)v.Nz(u,g-x)
v.alU(u,g,h)}if(g<v.d||g>=v.e)return f
w=v.e-g
if(w<i)return f
if(f!==0)x=w>d[f-1]&&f<4096
else x=!0
if(x){d.$flags&2&&B.E(d)
d[f]=w
x=v.f
e.$flags&2&&B.E(e)
e[f]=x+3;++f}return f},
alU(d,e,f){var x,w,v,u,t,s,r=this,q=r.b
if(q>=d.d){r.e=r.d=4294967295
return}x=d.a[q]
w=d.b[q]
v=e+f
u=r.c
t=u<x?x-u:0
s=t===0?w-(u-x):w
if(t>=f){r.e=r.d=4294967295
r.Nz(d,f)
return}u=e+t
r.d=u
u+=s
r.e=u
r.f=d.c[q]
if(u>v){r.e=v
r.Nz(d,v-e)}else r.Nz(d,t+s)},
Nz(d,e){var x,w,v,u=this,t=u.c+e,s=d.a,r=d.b
for(;;){x=t!==0
if(!(x&&u.b<d.d))break
w=u.b
v=s[w]+r[w]
if(t>=v){t-=v
u.b=w+1}else{u.c=t
break}}if(!x||u.b===d.d)u.c=0}}
A.bwI.prototype={
zo(d){var x,w,v,u,t
for(x=this.e,w=x.length,v=0;v<w;++v){u=x[v]
t=u<=d?0:u-d
x.$flags&2&&B.E(x)
x[v]=t}x=this.CW
this.CW=x>d+1?x-d:1},
bdK(d,e,f){var x,w,v,u,t,s,r,q,p,o,n=this,m=C.e.cM(1,n.c)-1
n.ay=4294967295
x=n.ch=0
for(w=n.y,v=n.a,u=n.x,t=e+v,s=e;s<f;){r=n.ab1(d,s,f-s)
for(q=x;q<n.as;++q){p=s+w[q]
if(p<t)continue
o=p-v
u.eH()
u.l_(d,o,v)
n.Ny((u.DJ().b&m)>>>0,u.DJ().a,o)}s+=r}},
atP(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
h.f=h.e=h.d=0
x=h.a
w=x.length
v=j.a
u=j.d
t=x.$flags|0
s=f
r=0
q=0
for(;;){if(!(s<g&&q<w))break
p=g-s<1048576?g:s+1048576
o=p+1-C.e.cX(1,u)
if(o>j.CW)j.CW=o
n=p-s
m=n<v?n:j.aKY(d,e,s,p,h)
l=h.d
if(q<l){k=x[q]
t&2&&B.E(x)
x[q]=k+r
r=m}else r+=n
q=l
s=p}},
aKY(c4,c5,c6,c7,c8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=c8.a,b6=b5.length,b7=c7-8,b8=b4.CW-1,b9=b4.b,c0=C.e.cM(1,b9),c1=C.e.cM(1,b4.c)-1,c2=b4.a,c3=c6+c2
b4.ay=4294967295
b4.ch=0
for(x=b5.$flags|0,w=c8.b,v=w.$flags|0,u=c8.c,t=u.$flags|0,s=b4.f,r=b4.e,q=b4.y,p=b4.z,o=b4.Q,n=b4.x,m=q.$flags|0,l=p.$flags|0,k=o.$flags|0,j=c6;c3<b7;){i=b4.ab1(c4,c3,b7-c3)
h=b4.as
for(g=0;g<h;++g){f=c3+q[g]-c2
n.eH()
n.l_(c4,f,c2)
m&2&&B.E(q)
q[g]=f
e=n.DJ().b
l&2&&B.E(p)
p[g]=(e&c1)>>>0
e=n.DJ().a
k&2&&B.E(o)
o[g]=e}for(e=c3+i,g=0;g<h;++g){f=q[g]
d=p[g]
a0=o[g]
if(f<j){b4.Ny(d,a0,f)
continue}a1=C.e.cM(d,b9)
for(a2=0,a3=0,a4=0,a5=-1,a6=0;a6<c0;++a6){a7=a1+a6
a8=r[a7]
if(s[a7]!==a0||a8<=b4.CW)continue
a9=a8-1
b0=A.e7L(c4,c5,f,a9,c7)
if(b0<c2)continue
b1=A.e7M(c4,f,j,a9,b8)
b2=b0+b1
if(b2>a2){a5=a9
a4=b1
a3=b0
a2=b2}}if(a5<0){b4.Ny(d,a0,f)
continue}b3=c8.d
if(b3===b6){b5=c7-j
return b5<0?0:b5}x&2&&B.E(b5)
b5[b3]=f-a4-j
v&2&&B.E(w)
w[b3]=a3+a4
t&2&&B.E(u)
u[b3]=f-a5
c8.d=b3+1
b4.Ny(d,a0,f)
j=f+a3
if(j>e){c3=j-i
break}}c3+=i}b5=c7-j
return b5<0?0:b5},
aJN(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.ch,j=l.ay
for(x=l.ax,w=l.at,v=l.y,u=v.$flags|0,t=0,s=0;s<f;j=o){r=d[e+s]
q=r*2
p=(j&2147483647)*2+D.NB[q+1]
o=p>>>0
q=D.NB[q]
n=p>=4294967296?1:0
k=(((k&2147483647)*2|j>>>31)>>>0)+q+n>>>0;++s
if((k&x)>>>0===0&&(o&w)>>>0===0){m=t+1
u&2&&B.E(v)
v[t]=s
if(m===64){t=m
j=o
break}t=m}}l.ch=k
l.ay=j
l.as=t
return s},
ab1(d,e,f){return this.aJN(d,e,f)},
Ny(d,e,f){var x=this,w=x.b,v=x.r,u=C.e.cM(d,w)+v[d],t=x.e
t.$flags&2&&B.E(t)
t[u]=f+1
t=x.f
t.$flags&2&&B.E(t)
t[u]=e
t=v[d]
w=C.e.cM(1,w)
v.$flags&2&&B.E(v)
v[d]=(t+1&w-1)>>>0}}
A.bwK.prototype={}
A.bwM.prototype={
bgq(d,e){var x,w,v
this.a.bgv(d,e)
this.e=!0
x=d.length
w=x===256
v=0
for(;;){if(!(w&&v<x))break
w=d[v]!==0;++v}this.y=w},
pg(){var x,w=this
if(w.r){x=w.a
w.a=w.b
w.b=x}w.e=w.f
w.y=w.z},
bd3(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.r=!1
l.f=l.e
x=l.y
l.z=x
w=h-g
if(!l.x){v=w<(x?6:l.w)
x=v}else x=!0
if(x)return A.wi(d,e,f,g,w,0)
if(i&&w>=40960)if(l.agk(f,g)+l.agk(f,h-4096)<=68)return A.wi(d,e,f,g,w,0)
x=w>=1024
v=x?1:0
u=w>=16384
t=u?1:0
if(l.as&&w<=1024&&l.y)return l.a_9(d,e,f,g,h,3+v+t,w)
s=l.alV(f,g,h)
if(s===w)return A.wi(d,e,f,g,w,1)
if(s<=C.e.aW(w,7)+4)return A.wi(d,e,f,g,w,0)
x=x?1:0
v=u?1:0
r=3+x+v
q=l.e?l.Jn(l.a):-1
if(l.as&&w<=1024&&q>=0)return l.a_9(d,e,f,g,h,r,w)
if(!l.b.nd(l.c,w))return A.wi(d,e,f,g,w,0)
x=e+r
p=l.b.a4k(d,x)
if(p<0)return A.wi(d,e,f,g,w,0)
o=p+12>=w
if(q>=0)v=o||C.e.aW(q,3)<=p+C.e.aW(l.Jn(l.b),3)
else v=!1
if(v)return l.a_9(d,e,f,g,h,r,w)
if(o)return A.wi(d,e,f,g,w,0)
v=l.b
v.ch=l.y&&r===3
n=v.aoT(d,x+p,f,g,h)
if(n<0)return A.wi(d,e,f,g,w,0)
m=p+n
if(m>=w-(C.e.aW(w,l.Q)+2))return A.wi(d,e,f,g,w,0)
l.f=l.r=!0
l.z=!1
A.dco(d,e,w,m,r,2,l.b.ch)
return r+m},
a0X(d,e,f,g){var x,w,v,u,t,s,r=this,q=g-f
if(q<=(r.y?6:63))return q
x=r.alV(e,f,g)
if(x===q)return 1
if(x<=C.e.aW(q,7)+4)return q
w=r.e?r.Jn(r.a):-1
if(!r.b.nd(r.c,q))return q
v=r.b.a4k(d,0)
if(v<0)return q
u=C.e.aW(r.Jn(r.b),3)
if(w>=0){t=C.e.aW(w,3)
if(t<q)s=t<=v+u||v+12>=q
else s=!1
if(s)return A.dcn(t,q)}s=u+v
if(s>=q)return q
return A.dcn(s,q)},
a_9(d,e,f,g,h,i,j){var x,w=this,v=w.a
v.ch=w.y&&i===3
x=v.aoT(d,e+i,f,g,h)
if(x<0||x>=j-(C.e.aW(j,w.Q)+2))return A.wi(d,e,f,g,j,0)
A.dco(d,e,j,x,i,3,w.a.ch)
return i+x},
agk(d,e){var x,w,v,u,t,s=this.c
C.aJ.ei(s,0,256,0)
for(x=s.$flags|0,w=0,v=0;v<4096;++v){u=d[e+v]
t=s[u]+1
x&2&&B.E(s)
s[u]=t
if(t>w)w=t}return w},
alV(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this.d
C.aJ.ei(l,0,1024,0)
x=B.hQ(d)
w=f-8
for(v=l.$flags|0,u=e;u<=w;){t=x.getUint32(u,!0)
s=x.getUint32(u+4,!0)
r=t&255
q=l[r]
v&2&&B.E(l)
l[r]=q+1
q=256+(t>>>8&255)
l[q]=l[q]+1
q=512+(t>>>16&255)
l[q]=l[q]+1
q=768+(t>>>24)
l[q]=l[q]+1
q=s&255
l[q]=l[q]+1
q=256+(s>>>8&255)
l[q]=l[q]+1
q=512+(s>>>16&255)
l[q]=l[q]+1
q=768+(s>>>24)
l[q]=l[q]+1
u+=8
continue}for(;u<f;u=p){p=u+1
r=d[u]
q=l[r]
v&2&&B.E(l)
l[r]=q+1}for(v=this.c,r=v.$flags|0,o=0,n=0;n<256;++n){m=l[n]+l[256+n]+l[512+n]+l[768+n]
r&2&&B.E(v)
v[n]=m
if(m>o)o=m}return o},
Jn(d){var x,w,v,u,t,s
for(x=d.b,w=this.c,v=0,u=0;u<256;++u){t=w[u]
if(t===0)continue
s=x[u]
if(s===0)return-1
v+=t*s}return v}}
A.bwN.prototype={
lb(d,e,f){if(this.R8!==0)return e
return d-e>f?d-f:e},
agq(d,e){return this.p4>this.lb(d,e,C.e.cX(1,this.a.b))},
eH(){var x=this,w=x.b
C.aJ.ei(w,0,w.length,0)
w=x.c
C.aJ.ei(w,0,w.length,0)
w=x.cx
C.aJ.ei(w,0,w.length,0)
w=x.db
C.H.ei(w,0,w.length,0)
x.CW=x.p2=0
w=x.ch
C.aJ.ei(w,0,w.length,0)
x.R8=0},
gT5(){var x=this.a
if(x.a>=4)return this.as+1
return A.bwP(x)?C.e.cM(1,x.d):1},
ga5G(){var x=this
return x.b.length+x.c.length+x.cx.length+x.ch.length},
zo(d){var x=this,w=x.b,v=x.c
if(x.a.a>=4){A.bwO(w,d)
A.bwO(v,d)}else{A.Dv(w,d)
A.Dv(v,d)}A.Dv(x.cx,d)
A.Dv(x.ch,d)
w=x.p2
x.p2=w>d?w-d:0
w=x.CW
x.CW=w>d?w-d:0
w=x.p4
x.p4=w>d?w-d:0
w=x.R8
x.R8=w>d?w-d:0},
biT(d,e,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.a,i=j.c,h=i+3,g=j.d,f=g+1
if(f>h)h=f
x=h<31&&a0-e>C.e.cM(1,h)?a0-C.e.cM(1,h):e
k.R8=a0
w=a0-8
if(w<=x){k.CW=k.p2=a0
return}v=B.hQ(d)
j=j.a
if(j===0)for(j=w+2,i=k.b,g=k.f,u=k.e,t=i.$flags|0,s=x;r=s+3,r<j;s=r){q=A.eu(v,s,g,u)
t&2&&B.E(i)
i[q]=s+1}else if(j===1){p=64-i
o=64-g
for(j=k.b,i=j.$flags|0,g=k.c,u=k.f,t=g.$flags|0,s=x;r=s+3,r-1<=w;s=r){q=A.eu(v,s,8,p)
n=s+1
i&2&&B.E(j)
j[q]=n
q=A.eu(v,s,u,o)
t&2&&B.E(g)
g[q]=n
continue}}else{j=k.at
if(j===0)k.a_d(v,x,w)
else if(j===1){m=C.e.cM(1,g)-1
for(j=k.f,i=k.e,g=k.c,u=k.b,t=g.$flags|0,q=u.$flags|0,s=x;s<w;){l=A.eu(v,s,j,i)
n=u[l]
t&2&&B.E(g)
g[(s&m)>>>0]=n;++s
q&2&&B.E(u)
u[l]=s}}else for(s=x;s<w;)s+=k.adt(d,v,s,w,x,a0)}k.CW=k.p2=a0},
aWt(b8,b9,c0,c1,c2,c3,c4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=this,b4=c1-8,b5=b3.a,b6=C.e.cX(1,b5.b),b7=b3.lb(c1,c2,b6)
b5=b5.f
x=b5+(b5===0?1:0)+1
b5=b3.p4
w=c0===(b7>b5?b7:b5)&&b7>=b5?c0+1:c0
v=c4[0]
u=c4[1]
t=b3.lb(w,c2,b6)
s=w-(t>b5?t:b5)
r=b3.b
q=b3.f
p=b3.e
if(u>s){o=u
u=0}else o=0
if(v>s){n=v
v=0}else n=0
for(b5=r.$flags|0,m=c0;;){l=w+128
k=w+1
j=w+x
i=j+1
if(i>=b4)break
h=A.eu(b9,w,q,p)
g=A.eu(b9,k,q,p)
f=r[h]
t=v>0
e=x
do{b5&2&&B.E(r)
r[h]=w+1
a1=j-v
a2=0
a3=0
if(b9.getUint32(j,!0)===b9.getUint32(a1,!0)&&t){a2=a1>c2&&b8[j-1]===b8[a1-1]?1:0
a4=j-a2
a5=a1-a2
a2+=4
r[g]=k+1
d=w
w=a4
a0=a5
a3=1
break}a0=f-1
if(a0>=b7&&b9.getUint32(w,!0)===b9.getUint32(a0,!0)){r[g]=k+1
d=w
break}f=r[g]
a6=A.eu(b9,j,q,p)
r[g]=k+1
a0=f-1
if(a0>=b7&&b9.getUint32(k,!0)===b9.getUint32(a0,!0)){if(e<=4)r[a6]=j+1
d=k
w=d
break}f=r[a6]
g=A.eu(b9,i,q,p)
a7=j+e
a8=i+e
if(a7>=l){++e
l+=128}if(a8<b4){h=a6
k=i
i=a8
w=j
j=a7
continue}else{d=k
w=j
a0=-1
break}}while(!0)
if(a0<0)break
a9=d+2
if(a3===0){b0=w-a0
a3=b0+3
a2=4
for(;;){if(!(w>m&&a0>b7&&b8[w-1]===b8[a0-1]))break;--w;--a0;++a2}u=v
v=b0}a2+=b3.jN(b8,b9,w+a2,a0+a2,c1)
c3.mr(0,b8,m,w-m,a3,a2-3)
w+=a2
if(w<=b4){r[A.eu(b9,a9,q,p)]=a9+1
r[A.eu(b9,w-2,q,p)]=w-1
m=w
for(;;){if(!(u>0&&w<=b4&&b9.getUint32(w,!0)===b9.getUint32(w-u,!0)))break
b1=4+b3.jN(b8,b9,w+4,w-u+4,c1)
r[A.eu(b9,w,q,p)]=w+1
w+=b1
c3.mr(0,b8,m,0,1,b1-3)
m=w
b2=u
u=v
v=b2}}else m=w}c3.BL(b8,m,c1)
b5=v!==0
t=b5?v:n
c4.$flags&2&&B.E(c4)
c4[0]=t
if(u!==0)b5=u
else b5=n!==0&&b5?n:o
c4[1]=b5
c4[2]=c4[2]},
aWu(c2,c3,c4,c5,c6,c7,c8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=this,b8=c5-8,b9=b7.a,c0=b7.lb(c5,c6,C.e.cX(1,b9.b)),c1=b7.p4
if(c0>c1)c1=c0
b9=b9.f
x=b9+(b9===0?1:0)+1
w=b7.b
v=b7.f
u=b7.e
t=c8[0]
s=c8[1]
r=c4-c0
if(s>=r){q=s
s=0}else q=0
if(t>=r){p=t
t=0}else p=0
for(b9=w.$flags|0,o=c1-4,n=c4,m=n;;){l=n+128
k=n+1
j=n+x
i=j+1
if(i>=b8)break
h=A.eu(c3,n,v,u)
g=A.eu(c3,k,v,u)
f=w[h]-1
e=t>0
d=x
do{a2=j-t
b9&2&&B.E(w)
w[h]=n+1
if(e)a3=(a2<=o||a2>c1)&&c3.getUint32(j,!0)===c3.getUint32(a2,!0)
else a3=!1
a4=0
a5=0
if(a3){a4=c2[j-1]===c2[a2-1]?1:0
a6=j-a4
a7=a2-a4
a4+=4
a0=n
n=a6
a1=a7
a5=1
break}if(f>=c0&&c3.getUint32(n,!0)===c3.getUint32(f,!0)){a0=n
a1=f
break}f=w[g]-1
a8=A.eu(c3,j,v,u)
w[g]=k+1
if(f>=c0&&c3.getUint32(k,!0)===c3.getUint32(f,!0)){a0=k
k=j
a1=f
g=a8
n=a0
break}f=w[a8]-1
g=A.eu(c3,i,v,u)
a9=j+d
b0=i+d
if(a9>=l){++d
l+=128}if(b0<b8){h=a8
k=i
i=b0
n=j
j=a9
continue}else{a0=k
k=i
n=j
a1=-1
break}}while(!0)
if(a1<0)break
b1=a0+2
if(a5===0){b2=a0-a1
a5=b2+3
b3=a1<c1?c0:c1
a4=4
for(;;){if(!(n>m&&a1>b3&&c2[n-1]===c2[a1-1]))break;--n;--a1;++a4}s=t
t=b2}a4+=b7.jN(c2,c3,n+a4,a1+a4,c5)
c7.mr(0,c2,m,n-m,a5,a4-3)
n+=a4
if(k<n)w[g]=k+1
if(n<=b8){w[A.eu(c3,b1,v,u)]=b1+1
w[A.eu(c3,n-2,v,u)]=n-1
for(m=n;n<=b8;m=n,b4=s,s=t,t=b4){b5=n-s
if(s!==0){e=b7.p4
e=b5<e&&b5>e-4||c3.getUint32(b5,!0)!==c3.getUint32(n,!0)}else e=!0
if(e)break
b6=4+b7.jN(c2,c3,n+4,b5+4,c5)
w[A.eu(c3,n,v,u)]=n+1
n+=b6
c7.mr(0,c2,m,0,1,b6-3)}}else m=n}c7.BL(c2,m,c5)
if(p!==0&&t!==0)q=p
b9=t!==0?t:p
c8.$flags&2&&B.E(c8)
c8[0]=b9
c8[1]=s!==0?s:q},
aWp(b2,b3,b4,b5,b6,b7,b8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=b5-8,a9=a7.a,b0=a7.lb(b5,b6,C.e.cX(1,a9.b)),b1=a7.p4
if(b0>b1)b1=b0
x=64-a9.c
w=64-a9.d
v=b8[0]
u=b8[1]
for(a9=a7.b,t=a9.$flags|0,s=a7.f,r=a7.c,q=r.$flags|0,p=b4,o=p;p<a8;){n=A.eu(b3,p,s,w)
m=A.eu(b3,p,8,x)
l=r[n]-1
k=a9[m]-1
j=p+1
q&2&&B.E(r)
r[n]=j
t&2&&B.E(a9)
a9[m]=j
i=j-v
h=a7.p4
if(!(i<h&&i>h-4)&&v<=j-b0&&b3.getUint32(i,!0)===b3.getUint32(j,!0)){g=4+a7.jN(b2,b3,p+5,i+4,b5)
b7.mr(0,b2,o,j-o,1,g-3)}else{if(k>b0&&b3.getUint32(k,!0)===b3.getUint32(p,!0)&&b3.getUint32(k+4,!0)===b3.getUint32(p+4,!0)){g=8+a7.jN(b2,b3,p+8,k+8,b5)
f=k<b1?b0:b1
e=k
j=p
for(;;){if(!(j>o&&e>f&&b2[j-1]===b2[e-1]))break;--j;--e;++g}d=j-e
b7.mr(0,b2,o,j-o,d+3,g-3)}else if(l>b0&&b3.getUint32(l,!0)===b3.getUint32(p,!0)){a0=A.eu(b3,j,8,x)
a1=a9[a0]-1
a9[a0]=p+2
if(a1>b0&&b3.getUint32(a1,!0)===b3.getUint32(j,!0)&&b3.getUint32(a1+4,!0)===b3.getUint32(j+4,!0)){g=8+a7.jN(b2,b3,p+9,a1+8,b5)
e=a1}else{g=4+a7.jN(b2,b3,p+4,l+4,b5)
e=l
j=p}f=e<b1?b0:b1
for(;;){if(!(j>o&&e>f&&b2[j-1]===b2[e-1]))break;--j;--e;++g}d=j-e
b7.mr(0,b2,o,j-o,d+3,g-3)}else{p+=C.e.aW(p-o,8)+1
continue}u=v
v=d}j+=g
if(j<=a8){a2=p+2
h=a2+1
a9[A.eu(b3,a2,8,x)]=h
a3=j-1
a9[A.eu(b3,j-2,8,x)]=a3
r[A.eu(b3,a2,s,w)]=h
r[A.eu(b3,a3,s,w)]=j
for(p=j,o=p;p<=a8;o=p,a4=u,u=v,v=a4){a5=p-u
h=a7.p4
if(a5<h&&a5>h-4||u>p-b0||b3.getUint32(a5,!0)!==b3.getUint32(p,!0))break
a6=4+a7.jN(b2,b3,p+4,a5+4,b5)
b7.mr(0,b2,o,0,1,a6-3)
h=p+1
r[A.eu(b3,p,s,w)]=h
a9[A.eu(b3,p,8,x)]=h
p+=a6}}else{p=j
o=p}}b8.$flags&2&&B.E(b8)
b8[0]=v
b8[1]=u
b7.BL(b2,o,b5)},
aWo(b9,c0,c1,c2,c3,c4,c5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this,b3=c2-8,b4=b2.a,b5=C.e.cX(1,b4.b),b6=b2.lb(c2,c3,b5),b7=64-b4.c,b8=64-b4.d
b4=b2.p4
x=c1===(b6>b4?b6:b4)&&b6>=b4?c1+1:c1
w=c5[0]
v=c5[1]
u=b2.lb(x,c3,b5)
t=x-(u>b4?u:b4)
if(v>t){s=v
v=0}else s=0
if(w>t){r=w
w=0}else r=0
for(b4=b2.b,u=b2.f,q=b2.c,p=b4.$flags|0,o=q.$flags|0,n=c1;;){m=x+256
l=x+1
if(l>b3)break
k=A.eu(c0,x,8,b7)
j=b4[k]
i=w>0
h=1
g=0
do{d=A.eu(c0,x,u,b8)
a0=q[d]
f=x+1
p&2&&B.E(b4)
b4[k]=f
o&2&&B.E(q)
q[d]=f
a1=-1
a2=!1
if(i&&c0.getUint32(f-w,!0)===c0.getUint32(f,!0)){e=4+b2.ur(b9,c0,f+4,f-w+4,c2)
c4.mr(0,b9,n,f-n,1,e-3)
a2=!0
break}g=A.eu(c0,l,8,b7)
if(j!==0){a3=j-1
a3=a3>=b6&&c0.getUint32(a3,!0)===c0.getUint32(x,!0)&&c0.getUint32(a3+4,!0)===c0.getUint32(x+4,!0)}else a3=!1
if(a3){a1=j-1
e=8+b2.ur(b9,c0,x+8,a1+8,c2)
f=x
for(;;){if(!(f>n&&a1>b6&&b9[f-1]===b9[a1-1]))break;--f;--a1;++e}break}a4=b4[g]
if(a0!==0){a3=a0-1
a3=a3>=b6&&c0.getUint32(a3,!0)===c0.getUint32(x,!0)}else a3=!1
if(a3){a1=a0-1
e=4+b2.ur(b9,c0,x+4,a1+4,c2)
a5=a4-1
if(a5>b6&&c0.getUint32(a5,!0)===c0.getUint32(l,!0)&&c0.getUint32(a5+4,!0)===c0.getUint32(l+4,!0)){a6=8+b2.ur(b9,c0,l+8,a5+8,c2)
if(a6>e){e=a6
a1=a5
f=l}else f=x}else f=x
for(;;){if(!(f>n&&a1>b6&&b9[f-1]===b9[a1-1]))break;--f;--a1;++e}break}if(l>=m){++h
m+=256}a7=l+h
if(a7<=b3){j=a4
k=g
x=l
l=a7
continue}else{f=l
l=a7
e=0
break}}while(!0)
if(!a2){if(a1<0)break
a8=f-a1
if(h<4)b4[g]=l+1
c4.mr(0,b9,n,f-n,a8+3,e-3)
v=w
w=a8}f+=e
if(f<=b3){a9=x+2
i=a9+1
b4[A.eu(c0,a9,8,b7)]=i
a3=f-1
b4[A.eu(c0,f-2,8,b7)]=a3
q[A.eu(c0,a9,u,b8)]=i
q[A.eu(c0,a3,u,b8)]=f
x=f
n=x
for(;;){if(!(x<=b3&&v>0&&c0.getUint32(x,!0)===c0.getUint32(x-v,!0)))break
b0=4+b2.ur(b9,c0,x+4,x-v+4,c2)
i=x+1
q[A.eu(c0,x,u,b8)]=i
b4[A.eu(c0,x,8,b7)]=i
c4.mr(0,b9,n,0,1,b0-3)
x+=b0
n=x
b1=v
v=w
w=b1}}else{x=f
n=x}}c4.BL(b9,n,c2)
b4=w!==0
u=b4?w:r
c5.$flags&2&&B.E(c5)
c5[0]=u
if(v!==0)b4=v
else b4=r!==0&&b4?r:s
c5[1]=b4},
aWg(b1,b2,b3,b4,b5,b6,b7,b8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=a8.at===0?8:0,b0=b4-4-4-a9
a9=a8.a
x=a9.r
w=a8.p4
v=b3===(b5>w?b5:w)?b3+1:b3
if(a8.p2<b5)a8.p2=b5
u=b7[0]
t=b7[1]
s=C.e.cX(1,a9.b)
r=v<s?v:s
q=0
p=0
if(!a8.RG){if(t>r){p=t
t=0}if(u>r){q=u
u=0}}for(a9=b7.$flags|0,w=x>0,o=x===2,n=b3;v<b0;){m=v+1
l=m-u
k=u>0
j=!1
if(k)if(l>=(a8.RG?a8.lb(m,b5,s):b5)){i=a8.p4
i=!(l<i&&l>i-4)&&b2.getUint32(l,!0)===b2.getUint32(m,!0)
j=i}h=j?4+a8.jN(b1,b2,m+4,l+4,b4):0
g=1
if(!j||w){f=a8.YL(b1,b2,v,b5,b4)
if(f>h){e=a8.p3+3
m=v
h=f}else e=g
if(h<4){d=C.e.aW(v-n,8)
a8.rx=(a8.RG?d:d+1)>8
v+=d+1
continue}for(;;){if(!(w&&v<b0)){g=e
break}A:{++v
a0=v-u
i=!1
if(k)if(a0>=(a8.RG?a8.lb(v,b5,s):b5)){i=a8.p4
i=!(a0<i&&a0>i-4)&&b2.getUint32(a0,!0)===b2.getUint32(v,!0)}if(i){a1=4+a8.jN(b1,b2,v+4,a0+4,b4)
if(a1*3>h*3-(C.e.ghJ(e)-1)+1){m=v
e=g
h=a1}}a2=a8.YL(b1,b2,v,b5,b4)
if(a2>=4&&a2*4-(C.e.ghJ(a8.p3+3)-1)>h*4-(C.e.ghJ(e)-1)+4){e=a8.p3+3
m=v
h=a2
break A}if(o&&v<b0){++v
a3=v-u
i=!1
if(k)if(a3>=(a8.RG?a8.lb(v,b5,s):b5)){i=a8.p4
i=!(a3<i&&a3>i-4)&&b2.getUint32(a3,!0)===b2.getUint32(v,!0)}if(i){a1=4+a8.jN(b1,b2,v+4,a3+4,b4)
if(a1*4>h*4-(C.e.ghJ(e)-1)+1){m=v
e=g
h=a1}}a4=a8.YL(b1,b2,v,b5,b4)
if(a4>=4&&a4*4-(C.e.ghJ(a8.p3+3)-1)>h*4-(C.e.ghJ(e)-1)+7){e=a8.p3+3
m=v
h=a4
break A}g=e}else g=e
break}}if(g>3){a5=g-3
a6=m-a5
k=a8.p4
if(a6<k)k=b5
else if(b5>k)k=b5
a7=A.e7P(b1,m,a6,n,k)
m-=a7
h+=a7
t=u
u=a5}}a8.rx=!1
b6.mr(0,b1,n,m-n,g,h-3)
a9&2&&B.E(b7)
b7[0]=u
b7[1]=t
v=a8.aQ1(b1,b2,m+h,b0,b5,b4,b6,b7)
u=b7[0]
t=b7[1]
n=v}b6.BL(b1,n,b4)
w=u!==0
o=w?u:q
a9&2&&B.E(b7)
b7[0]=o
if(t!==0)a9=t
else a9=q!==0&&w?q:p
b7[1]=a9},
aQ1(d,e,f,g,h,i,j,k){var x,w,v,u,t,s,r=this
for(x=k.$flags|0,w=r.a.b;f<=g;){v=k[1]
u=f-v
t=!0
if(v!==0)if(u>=(r.RG?r.lb(f,h,C.e.cX(1,w)):h)){t=r.p4
t=u<t&&u>t-4||e.getUint32(u,!0)!==e.getUint32(f,!0)}if(t)break
s=4+r.jN(d,e,f+4,u+4,i)
t=k[0]
x&2&&B.E(k)
k[1]=t
k[0]=v
j.mr(0,d,f,0,1,s-3)
f+=s}return f},
YL(d,e,f,g,h){var x=this,w=x.at
if(w===2)return x.aDB(d,e,f,g,h)
return w===1?x.aDA(d,e,f,g,h):x.aDz(d,e,f,g,h)},
aDA(d,e,f,g,h){var x,w,v,u,t=this,s=t.a,r=t.lb(f,g,C.e.cX(1,s.b)),q=C.e.cM(1,s.d),p=q-1,o=f>q?f-q:0,n=C.e.cX(1,s.e),m=t.aQx(e,f)-1
s=t.c
x=f+4
w=3
v=0
for(;;){if(!(m>=r&&n>0))break;--n
if(m<t.p4)u=e.getUint32(m,!0)===e.getUint32(f,!0)?4+t.ur(d,e,x,m+4,h):0
else u=e.getUint32(m+w-3,!0)===e.getUint32(f+w-3,!0)?t.ur(d,e,f,m,h):0
if(u>w){v=f-m
if(f+u>=h){w=u
break}w=u}if(m<=o)break
m=s[(m&p)>>>0]-1}t.p3=v
return w},
aQx(d,e){var x,w,v,u,t,s,r,q,p=this,o=C.e.cM(1,p.a.d)-1,n=p.p2
for(x=p.f,w=p.e,v=p.c,u=p.b,t=v.$flags|0,s=u.$flags|0;n<e;){r=A.eu(d,n,x,w)
q=u[r]
t&2&&B.E(v)
v[(n&o)>>>0]=q;++n
s&2&&B.E(u)
u[r]=n
if(p.rx)break}p.p2=e
return u[A.eu(d,e,x,w)]},
aDC(d,a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.lb(a1,a2,C.e.cX(1,f.a.b))
f.aQw(a0,a1)
x=A.eu(a0,a1,f.f,f.Q)
w=x>>>8
v=x&255
u=f.db
t=C.e.cX(w,f.r)
s=u[(t^f.dx)>>>0]
r=f.d
q=a0.getUint32(a1,!0)
p=f.cx
o=f.x
n=f.w
m=3
l=0
k=0
for(;;){if(!(k<n&&r>0))break
A:{j=(s+k&o)>>>0
if(j===0||u[t+j]!==v)break A
i=p[t+j]-1
if(i<e)break;--r
if(a0.getUint32(i+m-3,!0)!==q)break A
h=f.ur(d,a0,a1,i,a3)
if(h>m){l=a1-i
g=a1+h
if(g>=a3){m=h
break}q=a0.getUint32(g-3,!0)
m=h}}++k}f.ads(w,v,a1)
f.p2=a1+1
f.p3=l
return m},
aDz(d,e,f,g,h){return this.aDC(d,e,f,g,h)},
aDB(d,e,f,g,h){var x=this
x.p3=0
if(f<x.p2)return 0
x.b62(e,f)
return x.b0K(d,e,f,g,h)},
b62(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=m.p2
for(x=m.f,w=m.e,v=m.as,u=m.c,t=m.b,s=u.$flags|0,r=t.$flags|0;l<e;){q=A.eu(d,l,x,w)
p=l+2
o=(p&v)<<1>>>0
n=t[q]
s&2&&B.E(u)
u[o]=n
u[o+1]=1
r&2&&B.E(t)
t[q]=p;++l}m.p2=e},
b0K(b0,b1,b2,b3,b4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=A.eu(b1,b2,g.f,g.e),e=b2+2,d=g.lb(b2,b3,C.e.cX(1,g.a.b))+2,a0=g.as,a1=a0>=e?0:e-a0,a2=a1>d?a1:d,a3=g.d,a4=g.b,a5=a4[f],a6=g.c,a7=a6.$flags|0,a8=a3,a9=0
for(;;){x=a5>a2
if(!(x&&a6[((a5&a0)<<1>>>0)+1]===1&&a8>1))break
x=(a5&a0)<<1>>>0
a7&2&&B.E(a6)
a6[x+1]=a9
w=a6[x];--a8
a9=a5
a5=w}if(x&&a6[((a5&a0)<<1>>>0)+1]===1){v=(a5&a0)<<1>>>0
a7&2&&B.E(a6)
a6[v]=0
a6[v+1]=0}for(a5=a9;a5!==0;a5=u){u=a6[((a5&a0)<<1>>>0)+1]
g.b2u(b0,b1,a5,b3,b4,a8,a2);++a8}t=(e&a0)<<1>>>0
s=t+1
r=e+9
a5=a4[f]
a4.$flags&2&&B.E(a4)
a4[f]=e
q=a3
p=t
o=0
n=0
m=0
l=0
k=999999999
for(;;){if(!(q>0&&a5>d))break;--q
j=a5-2
i=(a5&a0)<<1>>>0
h=o<n?o:n
h+=g.jN(b0,b1,b2+h,j+h,b4)
if(h>m){if(h>r-a5)r=a5+h
if(4*(h-m)>C.e.ghJ(e-a5+1)-1-(C.e.ghJ(k)-1)){l=b2-j
k=l+3
m=h}if(b2+h===b4)break}if(b0[j+h]<b0[b2+h]){a7&2&&B.E(a6)
a6[p]=a5
if(a5<=a1){p=-1
break}p=i+1
a5=a6[p]
o=h}else{a7&2&&B.E(a6)
a6[s]=a5
if(a5<=a1){s=-1
break}a5=a6[i]
n=h
s=i}}if(p>=0){a7&2&&B.E(a6)
a6[p]=0}if(s>=0){a7&2&&B.E(a6)
a6[s]=0}g.p2=r-8-2
g.p3=l
return m},
b2u(d,e,a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=a0-2,f=h.p4
f=g<f?f:a2
x=C.e.cX(1,h.a.b)
w=a1+2
v=a0-w>x?a0-x:w
u=h.as
t=(a0&u)<<1>>>0
s=t+1
r=h.c
q=r[t]
p=r.$flags|0
o=t
n=0
m=0
for(;;){if(!(a3>0&&q>v))break;--a3
l=q-2
k=(q&u)<<1>>>0
j=n<m?n:m
j+=h.jN(d,e,g+j,l+j,f)
i=g+j
if(i===f)break
if(d[l+j]<d[i]){p&2&&B.E(r)
r[o]=q
if(q<=a4){o=-1
break}o=k+1
q=r[o]
n=j}else{p&2&&B.E(r)
r[s]=q
if(q<=a4){s=-1
break}q=r[k]
m=j
s=k}}if(o>=0){p&2&&B.E(r)
r[o]=0}if(s>=0){p&2&&B.E(r)
r[s]=0}},
aJS(d,e,f,g,h){var x=this.p2
if(x<g)x=g
while(x<f)x+=this.adt(d,e,x,f,g,h)
this.p2=f},
adt(a3,a4,a5,a6,a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=A.eu(a4,a5,e.f,e.e),a0=e.b,a1=a0[d],a2=a5+2
a0.$flags&2&&B.E(a0)
a0[d]=a2
a0=e.as
x=(a2&a0)<<1>>>0
w=x+1
v=e.lb(a6,a7,C.e.cX(1,e.a.b))
u=a5>a0?a5-a0:0
t=u>a7?u:a7
s=a5+9
r=e.d
a2=e.c
q=a2.$flags|0
p=x
o=0
n=0
m=8
for(;;){if(!(r>0&&a1!==0))break
l=a1-2
if(l<v)break;--r
k=(a1&a0)<<1>>>0
j=o<n?o:n
j+=e.jN(a3,a4,a5+j,l+j,a8)
if(j>m){i=l+j
if(i>s)s=i
m=j}h=a5+j
if(h===a8)break
if(a3[l+j]<a3[h]){q&2&&B.E(a2)
a2[p]=a1
if(l<=t){p=-1
break}p=k+1
a1=a2[p]
o=j}else{q&2&&B.E(a2)
a2[w]=a1
if(l<=t){w=-1
break}a1=a2[k]
n=j
w=k}}if(p>=0){q&2&&B.E(a2)
a2[p]=0}if(w>=0){q&2&&B.E(a2)
a2[w]=0}g=s-(a5+8)
if(m>384){f=m-384
f=f<192?f:192
if(f>g)g=f}return g},
a7h(b4,b5,b6,b7,b8,b9,c0,c1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=this
if(b6<b3.p2)return 0
b3.aJS(b4,b5,b6,b7,b8)
x=b3.ax
w=x-1
v=b3.lb(b6,b7,C.e.cX(1,b3.a.b))
u=c0?4:3
t=c0?1:0
s=b6+x
r=x===3
q=b3.dy
p=q.$flags|0
o=b3.fr
n=o.$flags|0
m=0
for(;t<u;++t){l=t===3?b9[0]-1:b9[t]
k=b6-l
j=!0
if(l>0)if(k>=v){j=b3.p4
if(k<j)j=k>j-4
else j=!1}if(j)continue
i=r?16777215:4294967295
if((b5.getUint32(k,!0)&i)>>>0!==(b5.getUint32(b6,!0)&i)>>>0)continue
h=x+b3.jN(b4,b5,s,k+x,b8)
if(h>w){j=c0?1:0
n&2&&B.E(o)
o[m]=t-j+1
p&2&&B.E(q)
q[m]=h;++m
if(h>c1||b6+h>=b8)return m
w=h}}if(r&&w<3){k=b3.CW
if(k<b7)k=b7
for(s=b3.ch,r=32-b3.ay,j=s.$flags|0;k<b6;){g=C.e.me(A.emR(b5.getUint32(k,!0)<<8>>>0,506832829),r);++k
j&2&&B.E(s)
s[g]=k}b3.CW=b6
f=s[b3.b1Q(b5,b6)]
e=f-1
if(f!==0&&e>=v&&b6-e<262144){h=b3.jN(b4,b5,b6,e,b8)
if(h>=3){n&2&&B.E(o)
o[0]=b6-e+3
p&2&&B.E(q)
q[0]=h
if(h>c1||b6+h>=b8){b3.p2=b6+1
return 1}w=h
m=1}}}d=A.eu(b5,b6,b3.f,b3.e)
s=b3.b
f=s[d]
r=b6+2
s.$flags&2&&B.E(s)
s[d]=r
s=b3.as
a0=(r&s)<<1>>>0
a1=a0+1
a2=b6+9
a3=b6>s?b6-s:0
a4=a3>b7?a3:b7
a5=b3.d
r=b3.c
j=r.$flags|0
a6=a0
a7=0
a8=0
for(;;){a9=a5-1
if(!(a5>0&&f!==0))break
e=f-2
if(e<v)break
b0=(f&s)<<1>>>0
h=a7<a8?a7:a8
h+=b3.jN(b4,b5,b6+h,e+h,b8)
if(h>w){b1=e+h
if(b1>a2)a2=b1
n&2&&B.E(o)
o[m]=b6-e+3
p&2&&B.E(q)
q[m]=h;++m
if(h>4096||b6+h>=b8)break
w=h}if(b4[e+h]<b4[b6+h]){j&2&&B.E(r)
r[a6]=f
if(e<=a4){a6=-1
break}a6=b0+1
f=r[a6]
a7=h}else{j&2&&B.E(r)
r[a1]=f
if(e<=a4){a1=-1
break}f=r[b0]
a8=h
a1=b0}a5=a9}if(a6>=0){j&2&&B.E(r)
r[a6]=0}if(a1>=0){j&2&&B.E(r)
r[a1]=0}b2=a2-8
s=b6+1
b3.p2=b2>s?b2:s
return m},
Xq(d,e,f,g){var x,w,v,u,t=d*3,s=e*3
if(f>3){x=this.k3
w=x[t+1]
x.$flags&2&&B.E(x)
x[s+2]=w
x[s+1]=x[t]
x[s]=f-3
return}x=g?1:0
v=f-1+x
if(v===0){x=this.k3
w=x[t]
x.$flags&2&&B.E(x)
x[s]=w
x[s+1]=x[t+1]
x[s+2]=x[t+2]
return}x=this.k3
u=v===3?x[t]-1:x[t+v]
w=v>=2?x[t+1]:x[t+2]
x.$flags&2&&B.E(x)
x[s+2]=w
x[s+1]=x[t]
x[s]=u},
afj(e2,e3,e4,e5,e6,e7,e8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7=this,d8=e5-8,d9=d7.k4,e0=d7.a,e1=e0.r
d9.ch=e1>2?2:e1
d9.bk6(e2,e4,e5)
e1=d7.ok
x=d7.p1
e1.a=x
w=x==null
v=w?null:x.e
e1.b=v==null?0:v
v=w?null:x.f
e1.c=v==null?0:v
e1.f=e1.e=e1.d=0
if(!w)e1.alU(x,0,e5-e4)
u=e0.f
u=u<4095?u:4095
e0=d7.p4
t=e4===(e6>e0?e6:e0)?e4+1:e4
e0=d7.p2
d7.CW=e0<e6?d7.p2=e6:e0
for(e0=d7.k1,x=d7.id,w=d7.k2,v=x.$flags|0,s=w.$flags|0,r=e0.$flags|0,q=d7.k3,p=e8.$flags|0,o=d7.go,n=o.$flags|0,m=q.$flags|0,l=d7.dy,k=d7.fr,j=d7.ax,i=d7.fy,h=i.$flags|0,g=e4;t<d8;){f=t-g
e=e1.as1(l,k,d7.a7h(e2,e3,t,e6,e5,e8,f===0,u),t-e4,e5-t,j)
if(e===0){++t
continue}v&2&&B.E(x)
x[0]=0
r&2&&B.E(e0)
e0[0]=f
d=d9.pt(f)
n&2&&B.E(o)
o[0]=d
d=e8[0]
m&2&&B.E(q)
q[0]=d
q[1]=e8[1]
q[2]=e8[2]
d=e-1
a0=l[d]
a1=a0>u
if(a1){a2=k[d]
a3=a0
a4=a3}else{a4=0
a3=0
a2=0}a5=0
if(!a1){for(a6=1;a6<j;++a6){o[a6]=1073741824
x[a6]=0
e0[a6]=f+a6}for(a7=0;a7<e;++a7){a8=k[a7]
a9=l[a7]
if(d9.ch===0)for(;a6<=a9;++a6){x[a6]=a6
s&2&&B.E(w)
w[a6]=a8
e0[a6]=0
o[a6]=o[0]+d9.ar8(a8,a6)+d9.pt(0)}else{b0=d9.ar7(a8)
for(;a6<=a9;++a6){x[a6]=a6
s&2&&B.E(w)
w[a6]=a8
e0[a6]=0
o[a6]=o[0]+b0+d9.ar6(a6)+d9.pt(0)}}}a4=a6-1
o[a6]=1073741824
for(b1=1;a1=!1,b1<=a4;++b1){b2=t+b1
d=b1-1
b3=e0[d]+1
b4=o[d]+d9.a28(e2,b2-1,1)+d9.pt(b3)-d9.pt(b3-1)
b5=o[b1]
if(b4<=b5){b6=x[b1]
b7=w[b1]
b8=e0[b1]
o[b1]=b4
x[b1]=x[d]
b9=w[d]
s&2&&B.E(w)
w[b1]=b9
e0[b1]=b3
c0=d*3
c1=b1*3
q[c1]=q[c0]
q[c1+1]=q[c0+1]
q[c1+2]=q[c0+2]
c2=d9.pt(1)-d9.pt(0)
if(d9.ch>=1&&b8===0&&c2<0&&b2<e5){c3=b5+d9.a28(e2,b2,1)+c2
if(c3<b4+d9.a28(e2,b2,1)+d9.pt(b3+1)-d9.pt(b3)&&c3<o[b1+1]){c4=b1-b6
c5=b1+1
x[c5]=b6
w[c5]=b7
d7.Xq(c4,c5,b7,e0[c4]===0)
e0[c5]=1
o[c5]=c3
if(a4<c5)a4=c5}}}if(e0[b1]===0){d=b1-x[b1]
d7.Xq(d,b1,w[b1],e0[d]===0)}if(b2>d8)continue
if(b1===a4)break
if(d9.ch===0&&o[b1+1]<=o[b1]+128)continue
c6=o[b1]+d9.pt(0)
c7=b1*3
d=q[c7]
h&2&&B.E(i)
i[0]=d
i[1]=q[c7+1]
i[2]=q[c7+2]
e=e1.as1(l,k,d7.a7h(e2,e3,b2,e6,e5,i,e0[b1]===0,u),b2-e4,e5-b2,j)
if(e===0)continue
d=e-1
c8=l[d]
if(c8>u||b1+c8>=4096||b2+c8>=e5){a2=k[d]
a4=b1+c8
a3=c8
a1=!0
break}for(a7=0;a7<e;++a7){a8=k[a7]
a9=l[a7]
c9=a7>0?l[a7-1]+1:j
if(d9.ch===0)for(d0=a9;d0>=c9;--d0){a6=b1+d0
d1=c6+d9.ar8(a8,d0)
if(a6>a4||d1<o[a6]){while(a4<a6){++a4
o[a4]=1073741824
e0[a4]=1}x[a6]=d0
s&2&&B.E(w)
w[a6]=a8
e0[a6]=0
o[a6]=d1}else break}else for(d=c6+d9.ar7(a8),d0=a9;d0>=c9;--d0){a6=b1+d0
d1=d+d9.ar6(d0)
if(a6>a4||d1<o[a6]){while(a4<a6){++a4
o[a4]=1073741824
e0[a4]=1}x[a6]=d0
s&2&&B.E(w)
w[a6]=a8
e0[a6]=0
o[a6]=d1}}}o[a4+1]=1073741824}if(!a1){a3=x[a4]
a5=e0[a4]
a2=w[a4]
b1=a4-a3}}else b1=0
if(a3===0){t+=a4
continue}if(a5===0){d7.Xq(b1,4098,a2,e0[b1]===0)
d=q[12294]
p&2&&B.E(e8)
e8[0]=d
e8[1]=q[12295]
e8[2]=q[12296]}else{d=a4*3
b5=q[d]
p&2&&B.E(e8)
e8[0]=b5
e8[1]=q[d+1]
e8[2]=q[d+2]
b1-=a5}d2=b1+2
x[d2]=a3
s&2&&B.E(w)
w[d2]=a2
e0[d2]=a5
for(d3=b1,d4=d2;;){d0=x[d3]
d5=e0[d3]
d6=w[d3]
e0[d4]=d5
if(d0===0)break;--d4
x[d4]=d0
w[d4]=d6
e0[d4]=d5
d3-=d5+d0}for(c7=d4;c7<=d2;++c7){d5=e0[c7]
d0=x[c7]
a8=w[c7]
if(d0===0){t=g+d5
continue}d9.bjv(e2,g,d5,a8,d0)
e7.mr(0,e2,g,d5,a8,d0-3)
g+=d5+d0
t=g}d9.SP()}e7.BL(e2,g,e5)},
aQw(d,e){var x=this,w=x.p2
if(x.rx||w===e){x.p2=e
return}if(e-w>384){x.a_d(d,w,w+96)
w=e-32}x.a_d(d,w,e)
x.p2=e},
ads(d,e,f){var x,w=this,v=C.e.cX(d,w.r),u=w.db,t=w.dx,s=(v^t)>>>0,r=w.x,q=(u[s]-1&r)>>>0
r=q===0?r:q
u.$flags&2&&B.E(u)
u[s]=r
s=w.cx
x=(v|r)>>>0
s.$flags&2&&B.E(s)
s[x]=f+1
u[(x^t)>>>0]=e},
a_d(d,e,f){var x,w,v,u
for(x=this.Q,w=this.f,v=e;v<f;){u=A.eu(d,v,w,x)
this.ads(u>>>8,u&255,v);++v}},
ur(d,e,f,g,h){return A.d11(d,e,f,g,h)},
jN(d,e,f,g,h){return A.d11(d,e,f,g,h)},
b1Q(d,e){var x=d.getUint32(e,!0)<<8,w=x&65535
return C.e.me(w*42941+((x>>>16)*42941+w*7733&65535)*65536>>>0,32-this.ay)}}
A.bwR.prototype={
lL(d){var x=d+1,w=C.e.ghJ(x)-1
if(this.ch===0)return w<<8>>>0
return(w<<8>>>0)+C.e.qg(x<<8>>>0,w)},
bk6(d,e,f){var x,w,v,u,t,s,r=this
r.CW=!1
if(r.f===0){if(f-e<=8)r.CW=!0
x=r.cx
if(x!=null){r.b0O(x)
r.agx()
r.SP()
return}w=r.a
C.aJ.ei(w,0,256,0)
for(v=w.$flags|0,u=e;u<f;++u){t=d[u]
s=w[t]
v&2&&B.E(w)
w[t]=s+1}r.e=r.aan(w,8,!1)
w=r.b
C.aJ.ei(w,0,36,1)
w.$flags&2&&B.E(w)
w[0]=4
w[1]=2
r.f=A.cYE(w)
C.aJ.ei(r.c,0,53,1)
r.r=53
w=r.d
C.aJ.ei(w,0,32,1)
for(v=w.$flags|0,u=0;u<11;++u){t=D.dxL[u]
v&2&&B.E(w)
w[u]=t}r.w=A.cYE(w)}else{r.e=r.Md(r.a,12)
r.f=r.Md(r.b,11)
r.r=r.Md(r.c,11)
r.w=r.Md(r.d,11)}r.agx()
r.SP()},
b0O(d){var x,w,v,u,t,s,r,q=this
q.CW=!1
q.e=0
for(x=q.a,w=x.$flags|0,v=d.b,u=0,t=0;u<256;++u){s=u>d.r?0:v[u]
r=s!==0?C.e.cM(1,11-s):1
w&2&&B.E(x)
x[u]=r
t+=r
q.e=t}q.f=A.cYD(q.b,q.cy,36)
q.r=A.cYD(q.c,q.dx,53)
q.w=A.cYD(q.d,q.db,32)},
agx(){var x,w,v,u,t,s=this
for(x=s.x,w=s.a,v=x.$flags|0,u=0;u<256;++u){t=s.lL(w[u])
v&2&&B.E(x)
x[u]=t}for(x=s.y,w=s.b,v=x.$flags|0,u=0;u<36;++u){t=s.lL(w[u])
v&2&&B.E(x)
x[u]=t}for(x=s.z,w=s.c,v=x.$flags|0,u=0;u<53;++u){t=s.lL(w[u])
v&2&&B.E(x)
x[u]=t}for(x=s.Q,w=s.d,v=x.$flags|0,u=0;u<32;++u){t=s.lL(w[u])
v&2&&B.E(x)
x[u]=t}},
SP(){var x=this
x.as=x.lL(x.e)
x.at=x.lL(x.f)
x.ax=x.lL(x.r)
x.ay=x.lL(x.w)},
aan(d,e,f){var x,w,v,u,t,s
for(x=d.length,w=d.$flags|0,v=0,u=0;u<x;++u){if(f)t=1
else t=d[u]>0?1:0
s=t+C.e.qg(d[u],e)
w&2&&B.E(d)
d[u]=s
v+=s}return v},
Md(d,e){var x=A.cYE(d),w=C.e.xs(x,e)
if(w<=1)return x
return this.aan(d,C.e.ghJ(w)-1,!0)},
a28(d,e,f){var x,w,v,u,t
if(f===0)return 0
if(this.CW)return f*6*256
x=this.as
w=x*f
v=x-256
for(x=this.x,u=0;u<f;++u){t=x[d[e+u]]
w-=t>v?v:t}return w},
pt(d){var x,w=this
if(w.CW)return w.lL(d)
if(d===131072)return 256+w.pt(131071)
x=A.dje(d)
return($.axV()[x]<<8>>>0)+w.at-w.y[x]},
ar8(d,e){var x,w,v=this,u=C.e.ghJ(d)-1,t=e-3
if(v.CW)return v.lL(t)+(16+u<<8>>>0)
x=(u<<8>>>0)+(v.ay-v.Q[u])
if(v.ch<2&&u>=20)x+=(u-19)*2*256
w=A.d0X(t)
return x+(($.a33()[w]<<8>>>0)+(v.ax-v.z[w]))+51},
ar7(d){var x,w=this,v=C.e.ghJ(d)-1
if(w.CW)return 16+v<<8>>>0
x=(v<<8>>>0)+(w.ay-w.Q[v])
return(w.ch<2&&v>=20?x+(v-19)*2*256:x)+51},
ar6(d){var x,w=this,v=d-3
if(w.CW)return w.lL(v)
x=A.d0X(v)
return($.a33()[x]<<8>>>0)+(w.ax-w.z[x])},
bjv(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o,n,m=this
for(x=m.a,w=x.$flags|0,v=m.x,u=v.$flags|0,t=0;t<f;++t){s=d[e+t]
r=x[s]+2
w&2&&B.E(x)
x[s]=r
q=m.lL(r)
u&2&&B.E(v)
v[s]=q}m.e=m.e+f*2
p=A.dje(f)
x=m.y
w=m.b
v=w[p]+1
w.$flags&2&&B.E(w)
w[p]=v
v=m.lL(v)
x.$flags&2&&B.E(x)
x[p]=v;++m.f
o=C.e.ghJ(g)-1
v=m.Q
x=m.d
w=x[o]+1
x.$flags&2&&B.E(x)
x[o]=w
w=m.lL(w)
v.$flags&2&&B.E(v)
v[o]=w;++m.w
n=A.d0X(h-3)
w=m.z
v=m.c
x=v[n]+1
v.$flags&2&&B.E(v)
v[n]=x
x=m.lL(x)
w.$flags&2&&B.E(w)
w[n]=x;++m.r}}
A.bwS.prototype={
bca(d,e,f,g){var x,w,v,u=this
u.b=0
x=e.r
if(x<=4)return 0
u.c=d
u.d=e
u.e=f
u.f=g
u.YK(0,x)
w=u.a
v=u.b
w.$flags&2&&B.E(w)
w[v]=x
return v},
YK(d,e){var x,w,v,u,t=this
if(e-d<300||t.b>=196)return
x=C.e.a5(d+e,2)
w=t.Vt(d,e)
if(t.Vt(d,x)+t.Vt(x,e)<w){t.YK(d,x)
v=t.a
u=t.b++
v.$flags&2&&B.E(v)
v[u]=x
t.YK(x,e)}},
Vt(d,e){var x,w,v,u=this,t=u.d
t===$&&B.h()
x=t.Qa(0,d)
t=u.d
w=e===t.r?t.e:x+t.Qa(d,e)
t=u.e
t===$&&B.h()
v=u.c
v===$&&B.h()
v=t.a0X(v,u.d.a,x,w)
t=u.f
t===$&&B.h()
return v+t.a0X(u.c,u.d,d,e)+3}}
A.aij.prototype={
n(d){return"ZstdSequencesEncoderException: "+this.a}}
A.bwT.prototype={
mr(d,e,f,g,h,i){var x,w,v,u=this
if(g>0){x=u.e
C.H.d3(u.a,x,x+g,e,f)
u.e+=g}x=u.r
w=x<<2>>>0
v=u.f
v.$flags&2&&B.E(v)
v[w]=g
v[w+1]=i
v[w+2]=h
u.r=x+1},
Qa(d,e){var x,w,v,u
for(x=d*4,w=e*4,v=this.f,u=0;x<w;x+=4)u+=v[x]
return u},
bgN(d,e){var x,w,v,u
for(x=d*4,w=e*4,v=this.f,u=0;x<w;x+=4)u+=v[x+1]+3
return u},
BL(d,e,f){var x,w=f-e
if(w>0){x=this.e
C.H.d3(this.a,x,x+w,d,e)
this.e+=w}}}
A.a_P.prototype={
pg(){var x,w=this
if(w.r){x=w.a
w.a=w.b
w.b=x}w.c=w.d
w.e=w.f}}
A.bwV.prototype={
bd2(d,e,f,g,h){var x,w,v,u,t,s,r=this,q=h-g
r.ad9()
if(q<128){x=e+1
d.$flags&2&&B.E(d)
d[e]=q}else{x=e+1
w=d.$flags|0
v=x+1
if(q<32512){u=C.e.aW(q,8)
w&2&&B.E(d)
d[e]=u+128
d[x]=q&255
x=v}else{w&2&&B.E(d)
d[e]=255
w=q-32512
d[x]=w&255
x=v+1
d[v]=C.e.aW(w,8)}}if(q===0)return x-e
r.a9r(f,g,h)
v=x+1
w=r.aa1(d,v,f,q,h)
u=r.as
t=r.at
s=r.ax
d.$flags&2&&B.E(d)
d[x]=(u<<6|t<<4|s<<2)>>>0
return r.b7J(d,v+w,f,g,h)-e},
a0X(d,e,f,g){var x=this,w=g-f,v=w>=128?1:0,u=w>=32512?1:0,t=2+v+u
if(w===0)return t
x.ad9()
x.a9r(e,f,g)
return t+x.aa1(d,0,e,w,g)+A.cYF(x.as,x.a,35,x.x,$.cV4(),6,$.axV(),w)+A.cYF(x.at,x.b,31,x.y,$.cV6(),5,null,w)+A.cYF(x.ax,x.c,52,x.z,$.cV5(),6,$.a33(),w)},
ad9(){var x,w,v,u
for(x=[this.x,this.y,this.z],w=x.length,v=0;v<w;++v){u=x[v]
u.r=!1
u.d=u.c
u.f=u.e}},
a9r(a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this.a
C.aJ.ei(d,0,64,0)
x=this.b
C.aJ.ei(x,0,32,0)
w=this.c
C.aJ.ei(w,0,64,0)
v=$.d5S()
u=$.d5T()
t=$.axV()
s=$.a33()
r=a0.f
q=a2*4
for(p=a1*4,o=r.$flags|0,n=d.$flags|0,m=x.$flags|0,l=w.$flags|0;p<q;p+=4){k=r[p]
j=k<64?v[k]:A.Md(k)+19
i=r[p+1]
h=i<128?u[i]:A.Md(i)+36
g=A.Md(r[p+2])
f=t[j]
e=s[h]
o&2&&B.E(r)
r[p+3]=(j|h<<6|g<<12|f<<18|e<<23)>>>0
e=j&63
f=d[e]
n&2&&B.E(d)
d[e]=f+1
f=g&31
e=x[f]
m&2&&B.E(x)
x[f]=e+1
e=h&63
f=w[e]
l&2&&B.E(w)
w[e]=f+1}},
aa1(d,e,f,g,h){var x,w=this,v=f.f[(h-1<<2>>>0)+3],u=w.a_8(d,e,w.a,g,35,9,$.cV4(),6,w.x,v&63),t=e+u.b,s=w.a_8(d,t,w.b,g,31,8,$.cV6(),5,w.y,C.e.aW(v,12)&63)
t+=s.b
x=w.a_8(d,t,w.c,g,52,9,$.cV5(),6,w.z,C.e.aW(v,6)&63)
w.as=u.a
w.at=s.a
w.ax=x.a
return t+x.b-e},
a_8(d,e,f,g,a0,a1,a2,a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=1099511627776
a4.f=a4.d=a4.r=!1
for(x=0,w=0,v=0,u=0;u<=a0;++u){t=f[u]
if(t===0)continue
if(t>w){w=t
x=u}v=u}s=a2.length-1
r=v<=s
if(w===g){if(r&&g<=2)return i.Zi(a2,s,a3,a4)
d.$flags&2&&B.E(d)
d[e]=x
i.aEj(a4.b,x)
a4.r=!0
return D.eto}q=i.Q
if(q<3){if(r&&a4.e&&g<1000){a4.f=a4.d=!0
return D.a0c}p=C.e.aW(C.e.cX(1,a3)*(9-q),3)
if(r)q=g<p||w<C.e.u7(g,a3-1)
else q=!1
if(q)return i.Zi(a2,s,a3,a4)
o=A.d0Z(a1,g,v)
i.aa0(f,g,v,o,a5)
q=i.d
n=A.cTE(d,e,q,v,o)
a4.b.Bc(q,v,o,i.e,i.f,i.r)
a4.d=a4.r=!0
return new B.zD(2,n)}o=A.d0Z(a1,g,v)
m=r?A.dcr(a2,a3,f,v):h
l=a4.c?A.dcq(a4.a,f,v):-1
k=l<0?h:C.e.aW(l,8)
q=i.d
A.d0Y(q,f,g,v,o,g>=2048)
j=(A.cTE(i.w,0,q,v,o)<<3>>>0)+A.e7R(f,v,g)
if(r&&m<=k&&m<=j)return i.Zi(a2,s,a3,a4)
if(k<=j){a4.d=!0
a4.f=a4.e
return D.a0c}i.aa0(f,g,v,o,a5)
n=A.cTE(d,e,q,v,o)
a4.b.Bc(q,v,o,i.e,i.f,i.r)
a4.d=a4.r=!0
return new B.zD(2,n)},
aa0(d,e,f,g,h){var x,w,v=d[h]
if(v>1){d.$flags&2&&B.E(d)
d[h]=v-1
x=e-1}else x=e
w=A.d0Y(this.d,d,x,f,g,x>=2048)
d.$flags&2&&B.E(d)
d[h]=v
if(!w)throw B.y(new A.aij("One code takes every sequence",null,null))},
Zi(d,e,f,g){g.b.Bc(d,e,f,this.e,this.f,this.r)
g.r=!0
return D.etn},
a29(d){var x,w=this
if(!d.e)return
x=d.x
w.X_(w.x,d,0,x[0])
w.X_(w.y,d,1,31)
w.X_(w.z,d,2,x[2])},
X_(d,e,f,g){d.a.Bc(e.w[f],g,e.y[f],this.e,this.f,this.r)
d.e=d.c=!0},
pg(){this.x.pg()
this.y.pg()
this.z.pg()},
aEj(d,e){var x,w,v,u=this
for(x=u.d,w=x.$flags|0,v=0;v<=e;++v){w&2&&B.E(x)
x[v]=0}w&2&&B.E(x)
x[e]=1
d.Bc(x,e,0,u.e,u.f,u.r)},
b7J(d,e,f,g,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=new A.VB(B.hQ(d),e),i=this.x,h=i.r?i.b:i.a
i=this.y
x=i.r?i.b:i.a
i=this.z
w=i.r?i.b:i.a
v=f.f
u=(a0-1)*4
t=v[u+3]
s=w.yn(C.e.aW(t,6)&63)
i=C.e.aW(t,12)&63
r=x.yn(i)
q=h.yn(t&63)
j.f9(0,v[u],C.e.aW(t,18)&31)
j.f9(0,v[u+1],C.e.aW(t,23)&31)
j.hz()
j.f9(0,v[u+2],i)
j.hz()
p=g*4
for(e=u-4;e>=p;e-=4){o=v[e+3]
n=C.e.aW(o,12)&63
m=C.e.aW(o,18)&31
l=C.e.aW(o,23)&31
k=n+l+m
r=x.qC(j,r,n)
s=w.qC(j,s,C.e.aW(o,6)&63)
q=h.qC(j,q,o&63)
if(k>=31)j.hz()
j.f9(0,v[e],m)
j.f9(0,v[e+1],l)
if(k>56)j.hz()
j.f9(0,v[e+2],n)
j.hz()}j.f9(0,s,w.c)
j.hz()
j.f9(0,r,x.c)
j.hz()
j.f9(0,q,h.c)
j.hz()
return j.cF()}}
A.aie.prototype={
aaj(d,e,f,g){var x
this.c=C.e.f4(d,g)
x=C.e.S(d,g)*2097152+e
this.d=C.e.f4(x,g)
this.e=C.e.f4(C.e.S(x,g)*2097152+f,g)},
aeD(d){var x=this,w=2097152,v=d*x.e,u=d*x.d+C.e.a5(v,w)
x.w=C.e.S(v,w)
x.r=C.e.S(u,w)
x.f=d*x.c+C.e.a5(u,w)}}
A.aia.prototype={
bd5(d,e,f,g){var x,w,v,u,t,s,r,q
try{v=A.bvT()
u=new Uint32Array(3)
t=A.dci()
s=d.gt(d)
r=g==null?this.a:g
new A.bwA(v,u,t).bd7(d,s,e,!1,this.b,r)}catch(q){x=B.b6(q)
w=B.bP(q)
v=x
if(A.awB(v)&&!(v instanceof A.mG))v=new A.mG("zstd: "+B.e(v),null,null)
B.aJa(v,w)}},
aoU(d,e,f){return this.bd5(d,e,!1,f)}}
A.a4L.prototype={
eq(a1){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=$.cUR(),k=$.cUS(),j=m.a^4294967295,i=m.b^4294967295,h=$.dUu(),g=$.dUv(),f=a1.length,e=J.An(C.H.gcw(a1),a1.byteOffset,f),d=f-8,a0=0
while(a0<=d){x=i^e.getUint32(a0,!0)
w=j^e.getUint32(a0+4,!0)
v=1792+(x&255)
u=1536+(x>>>8&255)
t=1280+(x>>>16&255)
s=1024+(x>>>24)
r=768+(w&255)
q=512+(w>>>8&255)
p=256+(w>>>16&255)
o=w>>>24
i=g[v]^g[u]^g[t]^g[s]^g[r]^g[q]^g[p]^g[o]
j=h[v]^h[u]^h[t]^h[s]^h[r]^h[q]^h[p]^h[o]
a0+=8}for(;a0<f;++a0){n=(i^a1[a0])&255
i=(i>>>8|(j&255)<<24)^k[n]
j=j>>>8^l[n]}m.a=(j^4294967295)>>>0
m.b=(i^4294967295)>>>0}}
A.wG.prototype={
f9(d,e,f){var x,w,v=this,u=v.b+f
v.b=u>>>0
x=v.a
w=u>=4294967296?1:0
v.a=x+e+w>>>0},
Ii(d,e){var x=this
x.a=(x.a^d)>>>0
x.b=(x.b^e)>>>0},
jG(d,e){var x=this,w=x.b,v=w&65535,u=w>>>16,t=e&65535,s=e>>>16,r=v*t,q=v*s,p=u*t,o=(r>>>16)+(q&65535)+(p&65535)
x.a=(o>>>16)+(q>>>16)+(p>>>16)+u*s+A.dfB(x.a,e)+A.dfB(w,d)>>>0
x.b=(r&65535|(o&65535)<<16)>>>0},
pC(d){var x=this,w=32-d,v=x.a,u=C.e.cX(v,d),t=x.b,s=C.e.me(t,w)
x.b=(C.e.cX(t,d)|C.e.me(v,w))>>>0
x.a=(u|s)>>>0},
T3(d){var x,w,v=this
if(d>=32){v.b=C.e.me(v.a,d-32)
v.a=0
return}x=C.e.n7(v.b,d)
w=v.a
v.b=(x|C.e.cM(w,32-d))>>>0
v.a=C.e.n7(w,d)}}
A.bvS.prototype={
gU7(){var x,w=this,v=w.z
if(v===$){x=B.hQ(w.y)
w.z!==$&&B.aC()
w.z=x
v=x}return v},
eH(){var x,w=this,v=3266489917,u=w.c,t=u.a=w.a,s=u.b=w.b
u.f9(0,2654435761,2246822535)
u.f9(0,v,668265295)
u=w.d
u.a=t
u.b=s
u.f9(0,v,668265295)
u=w.e
u.a=t
u.b=s
u=w.f
u.a=t
u.b=s
x=s-2246822535
u.b=x>>>0
s=x<0?1:0
u.a=t-2654435761-s>>>0
w.x=w.w=0},
l_(d,e,f){var x,w,v,u,t,s=this
if(f<=0)return
s.w+=f
x=s.x
if(x>0){w=32-x
if(f<w){C.H.d3(s.y,x,x+f,d,e)
s.x+=f
return}C.H.d3(s.y,x,32,d,e)
s.a6Z(s.gU7(),0,1)
s.x=0
v=e+w
u=f-w}else{u=f
v=e}t=C.e.aW(u,5)
if(t>0){s.a6Z(B.hQ(d),v,t)
x=t<<5>>>0
v+=x
u-=x}if(u>0){C.H.d3(s.y,0,u,d,v)
s.x=u}},
DJ(){var x,w,v,u,t,s,r=this,q=4294967296,p=3266489917,o=668265295,n=2654435761,m=2246822535,l=2654435833,k=new A.wG(0,0)
if(r.w>=32){x=r.r
w=r.c
v=w.a
u=w.b
x.a=v
x.b=u
x.pC(1)
u=x.a
x=x.b
k.a=u
k.b=x
x=r.d
r.TO(k,x,7)
u=r.e
r.TO(k,u,12)
v=r.f
r.TO(k,v,18)
r.Li(k,w)
r.Li(k,x)
r.Li(k,u)
r.Li(k,v)}else{k.a=r.a
k.b=r.b
k.f9(0,668265263,374761413)}x=r.w
k.f9(0,C.e.a5(x,q),C.e.S(x,q))
t=r.x
for(x=r.r,s=0;t>=8;){x.b=x.a=0
w=r.gU7()
v=w.getUint32(s+4,!0)
w=w.getUint32(s,!0)
u=$.axA()
u.a=v
u.b=w
u.jG(p,o)
x.f9(0,u.a,u.b)
x.pC(31)
x.jG(n,m)
u=x.a
w=x.b
k.a=(k.a^u)>>>0
k.b=(k.b^w)>>>0
k.pC(27)
k.jG(n,m)
k.f9(0,2246822519,3266489955)
s+=8
t-=8}if(t>=4){w=r.gU7().getUint32(s,!0)
x.a=0
x.b=w
x.jG(n,m)
k.Ii(x.a,x.b)
k.pC(23)
k.jG(p,o)
k.f9(0,374761393,l)
s+=4
t-=4}for(w=r.y;t>0;){v=w[s]
x.a=0
x.b=v
x.jG(668265263,374761413)
v=x.a
u=x.b
k.a=(k.a^v)>>>0
k.b=(k.b^u)>>>0
k.pC(11)
k.jG(n,m);++s;--t}x=$.axA()
w=k.a
v=k.b
x.a=w
x.b=v
x.T3(33)
k.Ii(x.a,x.b)
k.jG(p,o)
v=k.a
w=k.b
x.a=v
x.b=w
x.T3(29)
k.Ii(x.a,x.b)
k.jG(374761393,l)
w=k.a
v=k.b
x.a=w
x.b=v
x.T3(32)
k.Ii(x.a,x.b)
return k},
a6Z(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=3266489917,m=668265295,l=2654435761,k=2246822535
for(x=o.c,w=o.d,v=o.e,u=o.f,t=e,s=0;s<f;++s){r=d.getUint32(t+4,!0)
q=d.getUint32(t,!0)
p=$.axA()
p.a=r
p.b=q
p.jG(n,m)
x.f9(0,p.a,p.b)
x.pC(31)
x.jG(l,k)
q=d.getUint32(t+12,!0)
r=d.getUint32(t+8,!0)
p.a=q
p.b=r
p.jG(n,m)
w.f9(0,p.a,p.b)
w.pC(31)
w.jG(l,k)
r=d.getUint32(t+20,!0)
q=d.getUint32(t+16,!0)
p.a=r
p.b=q
p.jG(n,m)
v.f9(0,p.a,p.b)
v.pC(31)
v.jG(l,k)
q=d.getUint32(t+28,!0)
r=d.getUint32(t+24,!0)
p.a=q
p.b=r
p.jG(n,m)
u.f9(0,p.a,p.b)
u.pC(31)
u.jG(l,k)
t+=32}},
TO(d,e,f){var x=this.r,w=e.a,v=e.b
x.a=w
x.b=v
x.pC(f)
d.f9(0,x.a,x.b)},
Li(d,e){var x=this.r
x.b=x.a=0
A.e7F(x,e.a,e.b)
d.Ii(x.a,x.b)
d.jG(2654435761,2246822535)
d.f9(0,2246822519,3266489955)}}
A.ayp.prototype={
biV(d,e,f){var x,w=this,v=w.c
if(!v){x=w.e
x===$&&B.h()
x.a.l_(d,e,f)}x=w.d
x===$&&B.h()
x.as0(d,e,e+f)
if(v){v=w.e
v===$&&B.h()
v.a.l_(d,e,f)}v=new Uint8Array(20)
w.f=v
x=w.e
x===$&&B.h()
x.yf(v,0)
w.f=C.H.b_(w.f,0,10)
return f},
as2(d,e,f){var x,w=this,v=w.c
if(!v){x=w.e
x===$&&B.h()
x.a.l_(d,e,f)}x=w.d
x===$&&B.h()
x.as0(d,e,e+f)
if(v){v=w.e
v===$&&B.h()
v.a.l_(d,e,f)}},
ap7(){var x=new Uint8Array(20),w=this.e
w===$&&B.h()
w.yf(x,0)
this.f=C.H.b_(x,0,10)}}
A.ayq.prototype={
as0(d,e,f){var x,w,v,u,t,s,r=this,q=r.e,p=d.$flags|0,o=e
for(;;){if(!(o<f&&r.f<32))break
x=o+1
w=d[o]
v=q[r.f++]
p&2&&B.E(d)
d[o]=(w^v)>>>0
o=x}while(o<f){r.aTC()
u=f-o
u=u<32?u:32
for(t=0;t<u;++t){w=o+t
v=d[w]
s=q[t]
p&2&&B.E(d)
d[w]=(v^s)>>>0}o+=u
r.f=u}},
aTC(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=i.d,g=i.a,f=h[0],e=h[1],d=h[2],a0=h[3],a1=h[4],a2=h[5],a3=h[6],a4=h[7],a5=h[8],a6=h[9],a7=h[10],a8=h[11],a9=h[12],b0=h[13],b1=h[14],b2=h[15]
i.adh()
x=((h[0]<<24|h[1]<<16|h[2]<<8|h[3])^g[0])>>>0
w=((h[4]<<24|h[5]<<16|h[6]<<8|h[7])^g[1])>>>0
v=((h[8]<<24|h[9]<<16|h[10]<<8|h[11])^g[2])>>>0
u=((h[12]<<24|h[13]<<16|h[14]<<8|h[15])^g[3])>>>0
i.adh()
t=((f<<24|e<<16|d<<8|a0)^g[0])>>>0
s=((a1<<24|a2<<16|a3<<8|a4)^g[1])>>>0
r=((a5<<24|a6<<16|a7<<8|a8)^g[2])>>>0
q=((a9<<24|b0<<16|b1<<8|b2)^g[3])>>>0
for(f=i.b,p=4,o=1;o<f;++o,p+=4,u=j,v=k,w=l,x=m,q=d,r=e,s=a6,t=n){e=C.ew[t>>>24]
d=C.eu[s>>>16&255]
a0=C.ev[r>>>8&255]
a1=C.ez[q&255]
a2=g[p]
n=(e^d^a0^a1^a2)>>>0
a1=C.ew[s>>>24]
a0=C.eu[r>>>16&255]
d=C.ev[q>>>8&255]
e=C.ez[t&255]
a3=g[p+1]
a6=(a1^a0^d^e^a3)>>>0
e=C.ew[r>>>24]
d=C.eu[q>>>16&255]
a0=C.ev[t>>>8&255]
a1=C.ez[s&255]
a4=g[p+2]
e=(e^d^a0^a1^a4)>>>0
a1=C.ew[q>>>24]
a0=C.eu[t>>>16&255]
d=C.ev[s>>>8&255]
a5=C.ez[r&255]
a7=g[p+3]
d=(a1^a0^d^a5^a7)>>>0
m=(C.ew[x>>>24]^C.eu[w>>>16&255]^C.ev[v>>>8&255]^C.ez[u&255]^a2)>>>0
l=(C.ew[w>>>24]^C.eu[v>>>16&255]^C.ev[u>>>8&255]^C.ez[x&255]^a3)>>>0
k=(C.ew[v>>>24]^C.eu[u>>>16&255]^C.ev[x>>>8&255]^C.ez[w&255]^a4)>>>0
j=(C.ew[u>>>24]^C.eu[x>>>16&255]^C.ev[w>>>8&255]^C.ez[v&255]^a7)>>>0}i.uB(t,s,r,q,g[p],0)
f=p+1
i.uB(s,r,q,t,g[f],4)
e=p+2
i.uB(r,q,t,s,g[e],8)
d=p+3
i.uB(q,t,s,r,g[d],12)
i.uB(x,w,v,u,g[p],16)
i.uB(w,v,u,x,g[f],20)
i.uB(v,u,x,w,g[e],24)
i.uB(u,x,w,v,g[d],28)},
adh(){var x,w,v,u=this.d
for(x=u.$flags|0,w=0;w<16;++w){v=u[w]
x&2&&B.E(u)
u[w]=v+1
if(u[w]!==0)break}},
uB(d,e,f,g,h,i){var x=(C.bd[d>>>24]<<24|C.bd[e>>>16&255]<<16|C.bd[f>>>8&255]<<8|C.bd[g&255])^h,w=this.e
w.$flags&2&&B.E(w)
w[i]=x>>>24
w[i+1]=x>>>16&255
w[i+2]=x>>>8&255
w[i+3]=x&255}}
A.mG.prototype={}
A.a3Z.prototype={
a_(){return"ByteOrder."+this.b}}
A.aCG.prototype={
gb93(){return this.e-this.d},
dT(d,e){this.d+=e
this.w+=e},
D(d,e){return this.fq(e,0,J.aD(e),!1)},
fq(d,e,f,g){var x,w
B.fB(e,f,J.aD(d),null,null)
if(y.p.b(d))x=B.fg(d,e,f)
else{x=f-e
w=new Uint8Array(x)
C.H.d3(w,0,x,d,e)
x=w}this.aFF(x)
if(g)this.cF()},
aFF(d){var x,w,v=this
if(v.f)throw B.y(B.by("Cannot add to a closed sink"))
x=v.r
if(x!=null)throw B.y(x)
w=d.length
if(w===0)return
if(v.d===v.e){v.b=d
v.d=0
v.e=w
try{v.Ky(v.gD5())}finally{v.aRh()}return}v.aFG(d)
v.Ky(v.gD5())},
cF(){var x,w=this
if(w.f)return
w.f=!0
x=w.r
if(x!=null)throw B.y(x)
w.Ky(w.gD5())
w.Ky(w.gBK())
w.a.a.hz()},
Ky(d){var x,w,v,u=this
try{d.$0()}catch(w){x=B.b6(w)
v=u.r
if(v==null){v=x
v=u.r=A.awB(v)&&!(v instanceof A.mG)?new A.mG(B.e(v),null,null):v}u.b=u.c=new Uint8Array(0)
u.e=u.d=0
throw B.y(v)}},
aFG(d){var x,w,v,u,t,s=this,r=s.e,q=s.d,p=r-q
if(q<p){x=s.b
w=s.c
x=x===w&&r+d.length<=w.length}else x=!1
if(x){q=d.length
C.H.ez(s.c,r,r+q,d)
s.e+=q
return}r=d.length
v=p+r
x=s.c
u=x.length
if(v>u||p>u>>>1){if(u===0)u=65536
if(p>u>>>1)u=u<<1>>>0
while(u<v)u=u<<1>>>0
t=new Uint8Array(u)
C.H.d3(t,0,p,s.b,q)
s.c=t}else C.H.d3(x,0,p,s.b,q)
q=s.c
s.b=q
s.d=0
s.e=p
C.H.ez(q,p,v,d)
s.e+=r},
aRh(){var x=this,w=x.e-x.d,v=x.c,u=v.length
if(w>u){if(u===0)u=65536
while(u<w)u=u<<1>>>0
v=x.c=new Uint8Array(u)}if(w>0)C.H.d3(v,0,w,x.b,x.d)
x.b=x.c
x.d=0
x.e=w}}
A.D2.prototype={
gt(d){return this.c},
mT(d,e,f){return this.Up(B.fg(d,e,f))},
l1(d,e){var x=d.length
this.Up(y.p.b(d)?B.fg(d,0,x):new Uint8Array(B.ea(J.d67(d,0,x))))},
dA(d){return this.l1(d,null)},
b6(d){var x,w,v,u=this;++u.c
x=u.e
w=u.f
v=w+1
u.f=v
x.$flags&2&&B.E(x)
x[w]=d
if(v===65536)u.ui()},
wd(d){var x,w=d.gaH(),v=new Uint8Array(65536)
try{while(!d.gh8()){x=d.oF(v,0,J.aD(v))
if(x<=0)break
this.Up(B.fg(v,0,x))}}finally{d.hq(w)}},
Up(d){var x,w,v,u,t,s,r=this,q=d.length
if(q===0)return
r.c+=q
if(q>=65536){r.ui()
for(x=r.b,w=0;w<q;w=v){v=w+65536
x.D(0,new Uint8Array(B.ea(B.fg(d,w,v<q?v:q))))}return}for(x=r.e,w=0;w<q;){u=r.f
t=65536-u
s=q-w
if(t>s)t=s
C.H.d3(x,u,u+t,d,w)
w+=t
if((r.f+=t)===65536)r.ui()}},
ui(){var x=this,w=x.f
if(w===0)return
x.b.D(0,new Uint8Array(B.ea(B.fg(x.e,0,w))))
x.f=0},
l7(d,e){return B.a4(B.dm("a streamed result cannot be read back"))},
rj(d){return this.l7(d,null)},
hz(){return this.ui()}}
A.a4K.prototype={
gmx(){var x=this.a,w=x.b,v=x.a
return new Uint8Array(B.ea(B.c([w&255,w>>>8&255,w>>>16&255,w>>>24&255,v&255,v>>>8&255,v>>>16&255,v>>>24&255],y.t)))},
bgL(d,e){var x,w
if(e+8>d.length)return!1
x=this.gmx()
for(w=0;w<8;++w)if(d[e+w]!==x[w])return!1
return!0}}
A.a7P.prototype={
aoe(d){d.wd(this.CJ())},
ga1T(){return!1}}
A.nT.prototype={
gt(d){var x=this.a
x=x==null?null:x.length
return x==null?0:x},
mc(d){var x=this.a
if(x==null)x=new Uint8Array(0)
return A.iy(x,D.ae,null,null)},
CJ(){return this.mc(!0)}}
A.i2.prototype={
mZ(d,e,f,g){var x,w,v,u
if(g==null)g=0
B.h2(g,"offset")
if(g<0)g=0
else{x=d.length
if(g>x)g=x}w=d.length-g
if(f==null)f=w
if(f<0||f>w)f=w
v=y.p.b(d)?d:new Uint8Array(B.ea(d))
u=J.fI(C.H.gcw(v),v.byteOffset+g,f)
this.b=u
this.d=u.length},
gaH(){return this.c},
gt(d){var x=this.b
return x==null?0:x.length-this.c},
gh8(){var x=this.c,w=this.d
w===$&&B.h()
return x>=w},
hq(d){this.c=d},
eH(){this.c=0},
RL(d){var x,w=this,v=w.c
if(d>=v)w.c=0
else{x=w.d
x===$&&B.h()
if(d<=v-x)w.c=x
else w.c=v-d}},
asL(){return this.RL(1)},
dT(d,e){var x,w=this,v=w.d
v===$&&B.h()
x=w.c
if(e>=v-x)w.c=v
else if(e<=-x)w.c=0
else w.c=x+e},
h(d,e){return this.b[this.c+e]},
rk(d,e,f){var x,w=this,v=w.b
if(v==null)return A.iy(B.c([],y.t),D.ae,null,null)
if(f==null)f=w.c
if(e==null){x=w.d
x===$&&B.h()
e=x-f}return A.iy(v,w.a,e,f)},
ja(d,e){return this.rk(null,d,e)},
a5P(d){return this.rk(null,null,d)},
ev(){var x=this.b
x.toString
return x[this.c++]},
Ie(d){var x,w,v=this,u=v.b
if(u==null||d>u.length-v.c)return null
x=v.c
w=B.fg(u,x,x+d)
v.c+=d
return w},
oF(d,e,f){var x,w,v,u=this.b
if(u==null)return 0
x=u.length
w=this.c
v=x-w
v=f>v?v:f
if(v<=0)return 0
C.H.d3(d,e,e+v,u,w)
this.c+=v
return v},
dv(){var x,w,v,u,t=this,s=t.b
if(s==null)return new Uint8Array(0)
x=t.gt(0)
w=s.length
v=t.c
u=w-v
if(x<0||x>u)x=u
if(v<0)throw B.y(B.eY(v,0,w,"position",null))
return J.fI(C.H.gcw(s),t.b.byteOffset+t.c,x)}}
A.a90.prototype={
Ie(d){return null},
a2K(d){return this.ja(d,this.gaH())},
fH(){var x=this.ev(),w=this.ev()
if(this.a===D.fI)return(x<<8|w)>>>0
return(w<<8|x)>>>0},
f2(){var x=this,w=x.ev(),v=x.ev(),u=x.ev(),t=x.ev()
if(x.a===D.fI)return(w<<24|v<<16|u<<8|t)>>>0
return(t<<24|u<<16|v<<8|w)>>>0},
nD(){var x=this,w=x.ev(),v=x.ev(),u=x.ev(),t=x.ev(),s=x.ev(),r=x.ev(),q=x.ev(),p=x.ev()
if(x.a===D.fI)return(C.e.cX(w,56)|C.e.cX(v,48)|C.e.cX(u,40)|C.e.cX(t,32)|s<<24|r<<16|q<<8|p)>>>0
return(C.e.cX(p,56)|C.e.cX(q,48)|C.e.cX(r,40)|C.e.cX(s,32)|t<<24|u<<16|v<<8|w)>>>0},
fl(d){var x=this,w=x.ja(d,x.gaH())
x.hq(x.gaH()+w.gt(w))
return w},
ase(d,e){return new A.aOq(e).$1(this.fl(d).dv())},
a31(d){return this.ase(d,!0)}}
A.tp.prototype={
hz(){},
hY(){return J.fI(C.H.gcw(this.c),this.c.byteOffset,this.b)},
tK(d){var x,w=this.c
if(d>w.length){x=new Uint8Array(d)
C.H.ez(x,0,this.b,w)
this.c=x}},
b6(d){var x,w,v=this
if(v.b===v.c.length)v.aJw()
x=v.c
w=v.b++
x.$flags&2&&B.E(x)
x[w]=d},
l1(d,e){var x,w,v,u,t=this
if(e==null)e=d.length
while(x=t.b,w=x+e,v=t.c,u=v.length,w>u)t.Ke(w-u)
C.H.ez(v,x,w,d)
t.b+=e},
dA(d){return this.l1(d,null)},
wd(d){var x,w,v,u,t,s=this
if(d instanceof A.i2){x=d.gt(0)
while(w=s.b,v=w+x,u=s.c,t=u.length,v>t)s.Ke(v-t)
t=d.b
if(t!=null)C.H.d3(u,w,v,t,d.c)
s.b+=x
return}if(y.T.b(d)){s.dA(d.dv())
return}s.tK(s.b+d.gt(d))
A.ehH(d,s)},
Sp(d,e){var x,w,v,u,t,s,r,q,p,o=this
while(x=o.b,w=x+e,v=o.c,u=v.length,w>u)o.Ke(w-u)
t=x-d
if(d>=e)C.H.d3(v,x,w,v,t)
else for(u=v.$flags|0,s=t;x<w;x=r,s=q){r=x+1
q=s+1
p=v[s]
u&2&&B.E(v)
v[x]=p}o.b+=e},
l7(d,e){var x=this
if(d<0)d=x.b+d
if(e==null)e=x.b
else if(e<0)e=x.b+e
return J.fI(C.H.gcw(x.c),x.c.byteOffset+d,e-d)},
rj(d){return this.l7(d,null)},
Ke(d){var x,w=this.c,v=w.length,u=v+(d==null?1:d),t=v===0?32768:v*2
if(t<u)t=u
x=new Uint8Array(t)
C.H.ez(x,0,this.b,w)
this.c=x},
aJw(){return this.Ke(null)},
gt(d){return this.b}}
A.n7.prototype={
mT(d,e,f){this.dA(B.fg(d,e,f))},
tK(d){},
hE(d){var x=this,w=d&255,v=d>>>8&255
if(x.a===D.fI){x.b6(v)
x.b6(w)}else{x.b6(w)
x.b6(v)}},
fz(d){var x=this,w=d&255
if(x.a===D.fI){x.b6(C.e.aW(d,24)&255)
x.b6(C.e.aW(d,16)&255)
x.b6(C.e.aW(d,8)&255)
x.b6(w)}else{x.b6(w)
x.b6(C.e.aW(d,8)&255)
x.b6(C.e.aW(d,16)&255)
x.b6(C.e.aW(d,24)&255)}},
nI(d){var x,w=this
if((d&9223372036854776e3)>>>0!==0){d=(d^9223372036854776e3)>>>0
x=128}else x=0
if(w.a===D.fI){w.b6(x|C.e.aW(d,56)&255)
w.b6(C.e.aW(d,48)&255)
w.b6(C.e.aW(d,40)&255)
w.b6(C.e.aW(d,32)&255)
w.b6(C.e.aW(d,24)&255)
w.b6(C.e.aW(d,16)&255)
w.b6(C.e.aW(d,8)&255)
w.b6(d&255)
return}w.b6(d&255)
w.b6(C.e.aW(d,8)&255)
w.b6(C.e.aW(d,16)&255)
w.b6(C.e.aW(d,24)&255)
w.b6(C.e.aW(d,32)&255)
w.b6(C.e.aW(d,40)&255)
w.b6(C.e.aW(d,48)&255)
w.b6(x|C.e.aW(d,56)&255)},
Sp(d,e){var x,w=this
for(x=-d;e>d;){w.dA(w.rj(x))
e-=d}if(e===d)w.dA(w.rj(x))
else w.dA(w.l7(x,e-d))},
hY(){return this.l7(0,this.gt(this))}}
A.bjN.prototype={
eH(){C.aJ.iz(this.a,0,D.dg1)
this.e=this.d=0},
l_(d,e,f){var x,w,v,u,t,s,r=this
if(f<=0)return
r.e+=f
x=e+f
w=r.d
if(w>0){v=64-w
if(f<v)v=f
u=r.c
C.H.d3(u,w,w+v,d,e)
t=e+v
if((r.d+=v)<64)return
r.Ml(u,0,64)
r.d=0}else t=e
s=t+((x-t&4294967232)>>>0)
r.Ml(d,t,s)
w=x-s
C.H.d3(r.c,0,w,d,s)
r.d=w},
yf(d,e){var x,w,v,u,t,s,r=this,q=r.c,p=r.d,o=p+1
q.$flags&2&&B.E(q)
q[p]=128
if(o>56){C.H.ei(q,o,64,0)
r.Ml(q,0,64)
p=0}else p=o
C.H.ei(q,p,56,0)
x=r.e*8
for(w=63;w>=56;--w){q[w]=C.e.S(x,256)
x=C.e.a5(x,256)}r.Ml(q,0,64)
for(v=r.a,u=d.$flags|0,w=0;w<5;++w){t=v[w]
s=e+4*w
u&2&&B.E(d)
d[s]=t>>>24
d[s+1]=t>>>16&255
d[s+2]=t>>>8&255
d[s+3]=t&255}r.eH()},
YA(d){C.aJ.iz(this.a,0,d)
this.d=0
this.e=64},
Ml(d,e,f){var x,w,v,u,t,s,r,q=this.b
for(x=q.$flags|0;e<f;e+=64){for(w=0;w<16;++w){v=e+4*w
u=d[v]
t=d[v+1]
s=d[v+2]
r=d[v+3]
x&2&&B.E(q)
q[w]=(u<<24|t<<16|s<<8|r)>>>0}this.a9c()}},
a9c(){var x,w,v,u,t,s,r,q,p,o=this.a,n=this.b
for(x=n.$flags|0,w=16;w<80;++w){v=n[w-3]^n[w-8]^n[w-14]^n[w-16]
x&2&&B.E(n)
n[w]=(v<<1|v>>>31)>>>0}u=o[0]
t=o[1]
s=o[2]
r=o[3]
q=o[4]
for(p=u,w=0;w<20;w+=5){q=q+1518500249+n[w]+((r^t&(s^r))>>>0)+((p<<5|p>>>27)>>>0)>>>0
t=(t<<30|t>>>2)>>>0
r=r+1518500249+n[w+1]+((s^p&(t^s))>>>0)+((q<<5|q>>>27)>>>0)>>>0
p=(p<<30|p>>>2)>>>0
s=s+1518500249+n[w+2]+((t^q&(p^t))>>>0)+((r<<5|r>>>27)>>>0)>>>0
q=(q<<30|q>>>2)>>>0
t=t+1518500249+n[w+3]+((p^r&(q^p))>>>0)+((s<<5|s>>>27)>>>0)>>>0
r=(r<<30|r>>>2)>>>0
p=p+1518500249+n[w+4]+((q^s&(r^q))>>>0)+((t<<5|t>>>27)>>>0)>>>0
s=(s<<30|s>>>2)>>>0}for(w=20;w<40;w+=5){q=q+1859775393+n[w]+((t^s^r)>>>0)+((p<<5|p>>>27)>>>0)>>>0
t=(t<<30|t>>>2)>>>0
r=r+1859775393+n[w+1]+((p^t^s)>>>0)+((q<<5|q>>>27)>>>0)>>>0
p=(p<<30|p>>>2)>>>0
s=s+1859775393+n[w+2]+((q^p^t)>>>0)+((r<<5|r>>>27)>>>0)>>>0
q=(q<<30|q>>>2)>>>0
t=t+1859775393+n[w+3]+((r^q^p)>>>0)+((s<<5|s>>>27)>>>0)>>>0
r=(r<<30|r>>>2)>>>0
p=p+1859775393+n[w+4]+((s^r^q)>>>0)+((t<<5|t>>>27)>>>0)>>>0
s=(s<<30|s>>>2)>>>0}for(w=40;w<60;w+=5){q=q+2400959708+n[w]+((t&s|r&(t|s))>>>0)+((p<<5|p>>>27)>>>0)>>>0
t=(t<<30|t>>>2)>>>0
r=r+2400959708+n[w+1]+((p&t|s&(p|t))>>>0)+((q<<5|q>>>27)>>>0)>>>0
p=(p<<30|p>>>2)>>>0
s=s+2400959708+n[w+2]+((q&p|t&(q|p))>>>0)+((r<<5|r>>>27)>>>0)>>>0
q=(q<<30|q>>>2)>>>0
t=t+2400959708+n[w+3]+((r&q|p&(r|q))>>>0)+((s<<5|s>>>27)>>>0)>>>0
r=(r<<30|r>>>2)>>>0
p=p+2400959708+n[w+4]+((s&r|q&(s|r))>>>0)+((t<<5|t>>>27)>>>0)>>>0
s=(s<<30|s>>>2)>>>0}for(w=60;w<80;w+=5){q=q+3395469782+n[w]+((t^s^r)>>>0)+((p<<5|p>>>27)>>>0)>>>0
t=(t<<30|t>>>2)>>>0
r=r+3395469782+n[w+1]+((p^t^s)>>>0)+((q<<5|q>>>27)>>>0)>>>0
p=(p<<30|p>>>2)>>>0
s=s+3395469782+n[w+2]+((q^p^t)>>>0)+((r<<5|r>>>27)>>>0)>>>0
q=(q<<30|q>>>2)>>>0
t=t+3395469782+n[w+3]+((r^q^p)>>>0)+((s<<5|s>>>27)>>>0)>>>0
r=(r<<30|r>>>2)>>>0
p=p+3395469782+n[w+4]+((s^r^q)>>>0)+((t<<5|t>>>27)>>>0)>>>0
s=(s<<30|s>>>2)>>>0}o.$flags&2&&B.E(o)
o[0]=u+p
o[1]=o[1]+t
o[2]=o[2]+s
o[3]=o[3]+r
o[4]=o[4]+q}}
A.aNJ.prototype={
aB1(d){var x,w,v,u=this,t=new Uint8Array(64),s=d.length
if(s>64){x=u.a
x.l_(d,0,s)
x.yf(t,0)}else C.H.ez(t,0,s,d)
for(w=0;w<64;++w)t[w]=t[w]^54
s=u.a
s.l_(t,0,64)
x=u.b
v=s.a
C.aJ.iz(x,0,v)
for(w=0;w<64;++w)t[w]=t[w]^106
s.eH()
s.l_(t,0,64)
C.aJ.iz(u.c,0,v)
s.YA(x)},
yf(d,e){var x=this,w=x.a,v=x.d
w.yf(v,0)
w.YA(x.c)
w.l_(v,0,20)
w.yf(d,e)
w.YA(x.b)}}
A.bjO.prototype={
eH(){C.aJ.iz(this.a,0,C.Nq)
this.e=this.d=0},
l_(d,e,f){var x,w,v,u,t,s,r=this
if(f<=0)return
r.e+=f
x=e+f
w=r.d
if(w>0){v=64-w
if(f<v)v=f
u=r.c
C.H.d3(u,w,w+v,d,e)
t=e+v
if((r.d+=v)<64)return
r.UC(u,0,64)
r.d=0}else t=e
s=t+((x-t&4294967232)>>>0)
r.UC(d,t,s)
w=x-s
C.H.d3(r.c,0,w,d,s)
r.d=w},
aoA(){var x,w,v,u,t=this,s=t.d,r=s<56?64:128,q=new Uint8Array(r)
C.H.ez(q,0,s,t.c)
q[t.d]=128
x=t.e*8
for(w=r-1,s=r-8;w>=s;--w){q[w]=C.e.S(x,256)
x=C.e.a5(x,256)}t.UC(q,0,r)
v=new Uint8Array(32)
for(s=t.a,w=0;w<8;++w){u=s[w]
r=4*w
v[r]=u>>>24
v[r+1]=u>>>16&255
v[r+2]=u>>>8&255
v[r+3]=u&255}t.eH()
return v},
UC(a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this.a,a2=this.b
for(x=a1.$flags|0,w=a2.$flags|0;a4<a5;a4+=64){for(v=0;v<16;++v){u=a4+4*v
t=a3[u]
s=a3[u+1]
r=a3[u+2]
q=a3[u+3]
w&2&&B.E(a2)
a2[v]=(t<<24|s<<16|r<<8|q)>>>0}for(v=16;v<64;++v){p=a2[v-15]
o=a2[v-2]
t=a2[v-16]
s=a2[v-7]
w&2&&B.E(a2)
a2[v]=t+(((p>>>7|p<<25)^(p>>>18|p<<14)^p>>>3)>>>0)+s+(((o>>>17|o<<15)^(o>>>19|o<<13)^o>>>10)>>>0)}n=a1[0]
m=a1[1]
l=a1[2]
k=a1[3]
j=a1[4]
i=a1[5]
h=a1[6]
g=a1[7]
for(f=n,v=0;v<64;++v,g=h,h=i,i=j,j=d,k=l,l=m,m=f,f=a0){e=g+(((j>>>6|j<<26)^(j>>>11|j<<21)^(j>>>25|j<<7))>>>0)+((h^j&(i^h))>>>0)+C.KM[v]+a2[v]>>>0
d=k+e>>>0
a0=e+(((f>>>2|f<<30)^(f>>>13|f<<19)^(f>>>22|f<<10))>>>0)+((f&(m|l)|m&l)>>>0)>>>0}x&2&&B.E(a1)
a1[0]=n+f
a1[1]=a1[1]+m
a1[2]=a1[2]+l
a1[3]=a1[3]+k
a1[4]=a1[4]+j
a1[5]=a1[5]+i
a1[6]=a1[6]+h
a1[7]=a1[7]+g}}}
var z=a.updateTypes(["~()"])
A.aAS.prototype={
$1(d){var x,w,v=this.c,u=v.cx
u===$&&B.h()
x=u[this.a.a+d]
u=this.b
w=u.c
v=v.go
v===$&&B.h()
v=v[x]
u.c=w+v[0]
u.b=u.b+v[1]
u.a=u.a+v[2]},
$S:18}
A.aAT.prototype={
$1(d){var x,w=this.c,v=w.fy
v===$&&B.h()
v=v[this.a.a]
w=w.cx
w===$&&B.h()
w=w[this.b.a+d]
x=v[w]
v.$flags&2&&B.E(v)
v[w]=x+1},
$S:18}
A.aAR.prototype={
$1(d){var x,w=this,v=w.c,u=v.cx
u===$&&B.h()
x=u[w.b.a+d]
w.a.a=x
v=v.c
v===$&&B.h()
v.jr(w.d[x],w.e[x])},
$S:18}
A.aAI.prototype={
$1(d){var x,w,v,u,t,s,r=this.a,q=r[d]
for(x=this.b,w=r.$flags|0,v=d;u=x[q],t=C.e.aW(v,1),s=r[t],u<x[s];v=t){w&2&&B.E(r)
r[v]=s}w&2&&B.E(r)
r[v]=q},
$S:18}
A.aAG.prototype={
$1(d){var x,w,v,u,t,s,r,q=this.b,p=q[d]
for(x=q.$flags|0,w=this.c,v=this.a.a,u=d;;u=t){t=u<<1>>>0
if(t>v)break
if(t<v&&w[q[t+1]]<w[q[t]])++t
s=w[p]
r=q[t]
if(s<w[r])break
x&2&&B.E(q)
q[u]=r}x&2&&B.E(q)
q[u]=p},
$S:18}
A.aAJ.prototype={
$1(d){return(d&4294967040)>>>0},
$S:27}
A.aAF.prototype={
$1(d){return d&255},
$S:27}
A.aAH.prototype={
$2(d,e){return d>e?d:e},
$S:22}
A.aAE.prototype={
$2(d,e){var x=this.a,w=this.c
return(x.$1(d)+x.$1(e)|1+this.b.$2(w.$1(d),w.$1(e)))>>>0},
$S:22}
A.aAB.prototype={
$1(d){var x=this.a,w=C.e.aW(d,5),v=(x[w]|1<<(d&31))>>>0
x.$flags&2&&B.E(x)
x[w]=v
return v},
$S:27}
A.aAz.prototype={
$1(d){var x=this.a,w=d>>>5,v=(x[w]&~(1<<(d&31)))>>>0
x.$flags&2&&B.E(x)
x[w]=v
return v},
$S:27}
A.aAA.prototype={
$1(d){return(this.a[C.e.aW(d,5)]&1<<(d&31))>>>0!==0},
$S:19}
A.aAD.prototype={
$1(d){return this.a[C.e.aW(d,5)]},
$S:27}
A.aAC.prototype={
$1(d){return(d&31)!==0},
$S:19}
A.aAx.prototype={
$2(d,e){var x=this.b,w=this.a,v=w.a
x.$flags&2&&B.E(x)
x[v]=d
x=this.c
x.$flags&2&&B.E(x)
x[v]=e
w.a=v+1},
$S:197}
A.aAw.prototype={
$2(d,e){return d<e?d:e},
$S:22}
A.aAy.prototype={
$3(d,e,f){var x,w,v,u
for(x=this.a,w=x.$flags|0;f>0;){v=x[d]
u=x[e]
w&2&&B.E(x)
x[d]=u
x[e]=v;++d;++e;--f}},
$S:184}
A.aAQ.prototype={
$1(d){var x=this.a.ay
x===$&&B.h()
return x[d+1<<8>>>0]-x[d<<8>>>0]},
$S:27}
A.aAO.prototype={
$3(d,e,f){var x=this,w=x.b,v=x.a,u=v.a
w.$flags&2&&B.E(w)
w[u]=d
w=x.c
w.$flags&2&&B.E(w)
w[u]=e
w=x.d
w.$flags&2&&B.E(w)
w[u]=f
v.a=u+1},
$S:184}
A.aAK.prototype={
$3(d,e,f){var x
if(d>e){x=e
e=d
d=x}if(e>f)e=d>f?d:f
return e},
$S:1165}
A.aAP.prototype={
$3(d,e,f){var x,w,v,u
for(x=this.a,w=x.$flags|0;f>0;){v=x[d]
u=x[e]
w&2&&B.E(x)
x[d]=u
x[e]=v;++d;++e;--f}},
$S:184}
A.aAL.prototype={
$2(d,e){return d<e?d:e},
$S:22}
A.aAM.prototype={
$1(d){return this.a[d]-this.b[d]},
$S:27}
A.aAN.prototype={
$2(d,e){var x=this.a,w=x[d],v=x[e]
x.$flags&2&&B.E(x)
x[d]=v
x[e]=w
x=this.b
w=x[d]
v=x[e]
x.$flags&2&&B.E(x)
x[d]=v
x[e]=w
x=this.c
w=x[d]
v=x[e]
x.$flags&2&&B.E(x)
x[d]=v
x[e]=w},
$S:197}
A.bw7.prototype={
$0(){var x=this.a
x.x=x.w=null},
$S:1}
A.bw6.prototype={
$1(d){return d>127},
$S:19}
A.aOq.prototype={
$1(d){var x,w,v
try{x=this.a?C.hq.cE(d):B.ph(d,0,null)
return x}catch(w){v=B.ph(d,0,null)
return v}},
$S:1166};(function installTearOffs(){var x=a._instance_0u
var w
x(w=A.a3w.prototype,"gD5","oU",0)
x(w,"gBK","qG",0)
x(w=A.ai3.prototype,"gD5","oU",0)
x(w,"gBK","qG",0)
x(w=A.ai9.prototype,"gD5","oU",0)
x(w,"gBK","qG",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.pl,B.Dq)
x(A.Aw,B.w)
w(B.au,[A.kE,A.aC_,A.aAv,A.api,A.ahI,A.au_,A.bAh,A.auA,A.ckB,A.bw5,A.bw8,A.a90,A.n7,A.bw1,A.Vx,A.aEP,A.pv,A.bQz,A.c9N,A.VA,A.VB,A.bwu,A.bwv,A.cYA,A.bwA,A.bwE,A.bwD,A.bwC,A.bwH,A.bwG,A.bwF,A.bwJ,A.bwQ,A.bwI,A.bwK,A.bwM,A.bwN,A.bwR,A.bwS,A.bwT,A.a_P,A.bwV,A.aie,A.aia,A.a4L,A.wG,A.bvS,A.ayp,A.ayq,A.a4K,A.a7P,A.bjN,A.aNJ,A.bjO])
w(B.zn,[A.uH,A.bvd,A.JX,A.a3Z])
x(A.aCG,B.a3Y)
w(A.aCG,[A.a3w,A.ai3,A.ai9])
w(B.j4,[A.aAS,A.aAT,A.aAR,A.aAI,A.aAG,A.aAJ,A.aAF,A.aAB,A.aAz,A.aAA,A.aAD,A.aAC,A.aAy,A.aAQ,A.aAO,A.aAK,A.aAP,A.aAM,A.bw6,A.aOq])
w(B.lR,[A.aAH,A.aAE,A.aAx,A.aAw,A.aAL,A.aAN])
x(A.bw7,B.nP)
w(A.a90,[A.bAg,A.i2])
w(A.n7,[A.ais,A.D2,A.tp])
x(A.ckA,A.bw1)
x(A.mG,B.dX)
w(A.mG,[A.aid,A.aic,A.aig,A.aif,A.aij])
x(A.nT,A.a7P)})()
B.wH(b.typeUniverse,JSON.parse('{"pl":{"c3":["1"],"z":["1"],"c4":["1"],"w":["1"],"c3.E":"1","w.E":"1"},"Aw":{"w":["kE"],"w.E":"kE"},"ais":{"n7":[]},"aid":{"dX":[],"de":[]},"aic":{"dX":[],"de":[]},"aig":{"dX":[],"de":[]},"aif":{"dX":[],"de":[]},"aij":{"dX":[],"de":[]},"mG":{"dX":[],"de":[]},"D2":{"n7":[]},"tp":{"n7":[]}}'))
var y=(function rtii(){var x=B.a5
return{J:x("x9"),Y:x("dX"),T:x("PR"),k:x("PV"),_:x("F<n7>"),s:x("F<api>"),a:x("F<au_>"),m:x("F<auA>"),t:x("F<k>"),G:x("ty"),c:x("tW"),y:x("z4"),p:x("ia"),x:x("ai6")}})();(function constants(){var x=a.makeConstList
D.ae=new A.a3Z(0,"littleEndian")
D.fI=new A.a3Z(1,"bigEndian")
D.D0=new A.ckA()
D.dt=new A.uH(0,"none")
D.eK=new A.uH(1,"deflate")
D.jW=new A.uH(2,"bzip2")
D.fS=new A.uH(3,"zstd")
D.iA=new A.uH(4,"lzma")
D.iB=new A.uH(5,"xz")
D.yd=x([0,1,2,4],y.t)
D.cua=x([1,4,8],y.t)
D.cue=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],y.t)
D.cur=x([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,16,17,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24],y.t)
D.cv0=x([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],y.t)
D.cv3=x([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],y.t)
D.J5=x([35,31,52],y.t)
D.cwt=x([43,11,5,1],y.t)
D.cxR=x([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,2,2,3,3,4,4,5,7,8,9,10,11,12,13,14,15,16],y.t)
D.Jw=x([66,90,104],y.t)
D.cAK=x([8,9,10,10],y.t)
D.cBl=x([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],y.t)
D.cBN=x([9,8,9],y.t)
D.cCM=x([0,473195,504333,520860,55e4,7e5,75e4,83e4],y.t)
D.cDv=x([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],y.t)
D.cHO=x([0,0,0,0,0,0,0,0],y.t)
D.cI0=x([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],y.t)
D.KQ=x([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],y.t)
D.yq=x([1,2,4,8,16,32,64,128,256,512,1024,2048,4096,8192,16384,32768,65536,131072,262144,524288,1048576,2097152,4194304,8388608,16777216,33554432,67108864,134217728,268435456,536870912,1073741824,2147483648,4294967296],y.t)
D.cJL=x([1,1,1,1,1,1,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,-1,-1,-1,-1,-1],y.t)
D.cM6=x([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],y.t)
D.cMb=x([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],y.t)
D.cMj=x([0,1,2,2,3,4],y.t)
D.cNm=x([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,32,33,33,34,34,35,35,36,36,36,36,37,37,37,37,38,38,38,38,38,38,38,38,39,39,39,39,39,39,39,39,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42],y.t)
D.iW=x([0,79764919,159529838,222504665,319059676,398814059,445009330,507990021,638119352,583659535,797628118,726387553,890018660,835552979,1015980042,944750013,1276238704,1221641927,1167319070,1095957929,1595256236,1540665371,1452775106,1381403509,1780037320,1859660671,1671105958,1733955601,2031960084,2111593891,1889500026,1952343757,2552477408,2632100695,2443283854,2506133561,2334638140,2414271883,2191915858,2254759653,3190512472,3135915759,3081330742,3009969537,2905550212,2850959411,2762807018,2691435357,3560074640,3505614887,3719321342,3648080713,3342211916,3287746299,3467911202,3396681109,4063920168,4143685023,4223187782,4286162673,3779000052,3858754371,3904687514,3967668269,881225847,809987520,1023691545,969234094,662832811,591600412,771767749,717299826,311336399,374308984,453813921,533576470,25881363,88864420,134795389,214552010,2023205639,2086057648,1897238633,1976864222,1804852699,1867694188,1645340341,1724971778,1587496639,1516133128,1461550545,1406951526,1302016099,1230646740,1142491917,1087903418,2896545431,2825181984,2770861561,2716262478,3215044683,3143675388,3055782693,3001194130,2326604591,2389456536,2200899649,2280525302,2578013683,2640855108,2418763421,2498394922,3769900519,3832873040,3912640137,3992402750,4088425275,4151408268,4197601365,4277358050,3334271071,3263032808,3476998961,3422541446,3585640067,3514407732,3694837229,3640369242,1762451694,1842216281,1619975040,1682949687,2047383090,2127137669,1938468188,2001449195,1325665622,1271206113,1183200824,1111960463,1543535498,1489069629,1434599652,1363369299,622672798,568075817,748617968,677256519,907627842,853037301,1067152940,995781531,51762726,131386257,177728840,240578815,269590778,349224269,429104020,491947555,4046411278,4126034873,4172115296,4234965207,3794477266,3874110821,3953728444,4016571915,3609705398,3555108353,3735388376,3664026991,3290680682,3236090077,3449943556,3378572211,3174993278,3120533705,3032266256,2961025959,2923101090,2868635157,2813903052,2742672763,2604032198,2683796849,2461293480,2524268063,2284983834,2364738477,2175806836,2238787779,1569362073,1498123566,1409854455,1355396672,1317987909,1246755826,1192025387,1137557660,2072149281,2135122070,1912620623,1992383480,1753615357,1816598090,1627664531,1707420964,295390185,358241886,404320391,483945776,43990325,106832002,186451547,266083308,932423249,861060070,1041341759,986742920,613929101,542559546,756411363,701822548,3316196985,3244833742,3425377559,3370778784,3601682597,3530312978,3744426955,3689838204,3819031489,3881883254,3928223919,4007849240,4037393693,4100235434,4180117107,4259748804,2310601993,2373574846,2151335527,2231098320,2596047829,2659030626,2470359227,2550115596,2947551409,2876312838,2788305887,2733848168,3165939309,3094707162,3040238851,2985771188],y.t)
D.cP7=x([0,1,2,3,3,4,5,5,5],y.t)
D.LI=x([23,114,69,56,80,144],y.t)
D.cVT=x([0,0,0,1,2,2,0,2,3],y.t)
D.N1=x([1,4,13,40,121,364,1093,3280,9841,29524,88573,265720,797161,2391484],y.t)
D.cYJ=x([0,2048,1792,1642,1536,1453,1386,1329,1280,1236,1197,1162,1130,1100,1073,1047,1024,1001,980,960,941,923,906,889,874,859,844,830,817,804,791,779,768,756,745,734,724,714,704,694,685,676,667,658,650,642,633,626,618,610,603,595,588,581,574,567,561,554,548,542,535,529,523,517,512,506,500,495,489,484,478,473,468,463,458,453,448,443,438,434,429,424,420,415,411,407,402,398,394,390,386,382,377,373,370,366,362,358,354,350,347,343,339,336,332,329,325,322,318,315,311,308,305,302,298,295,292,289,286,282,279,276,273,270,267,264,261,258,256,253,250,247,244,241,239,236,233,230,228,225,222,220,217,215,212,209,207,204,202,199,197,194,192,190,187,185,182,180,178,175,173,171,168,166,164,162,159,157,155,153,151,149,146,144,142,140,138,136,134,132,130,128,126,123,121,119,117,115,114,112,110,108,106,104,102,100,98,96,94,93,91,89,87,85,83,82,80,78,76,74,73,71,69,67,66,64,62,61,59,57,55,54,52,50,49,47,46,44,42,41,39,37,36,34,33,31,30,28,26,25,23,22,20,19,17,16,14,13,11,10,8,7,5,4,2,1],y.t)
D.d1H=x([0,0,0,0,0,3137339392,3214606336,3215287040,3081069667],y.t)
D.NB=x([4122539820,1601664860,2224250662,1803207698,3058150825,3396537548,2959457099,290435550,878202494,2352652240,1318576508,1793223429,973330243,3164186116,3469542436,583271503,1994290885,2233738654,2625972470,1538124490,2253797126,3792270633,688015199,2742409353,2947754647,967175142,3458667738,948168249,35565442,388163230,228194,2250290728,77237573,1569245941,2237060881,3868557632,83340916,4234173471,2191461428,1757231648,1342032005,3324319646,2222185988,2319298331,1358989346,2958444210,1775721746,3000093791,2359118361,361845948,3284930804,2881306627,3496860700,3971576721,3192448743,3984601134,880925489,3470800199,2898523772,3668038160,1707833117,2357171916,2394059127,89596893,3347682573,1154323646,2471488220,922792235,1581801233,3988648322,506341958,4251219578,694798961,3626957436,2638670227,1589361198,3763779198,98992683,2497134421,1939669920,3446673597,3063634435,1163852284,3617293044,2258416970,2269757793,953263354,1636160037,3027572335,2495343035,2752787784,1913215473,2062370688,3127584442,3503171140,970990354,2218159476,1618531592,2832111420,1928140734,566436770,2588084993,2573391383,3819929838,2869750045,2626484059,1393463014,3516550588,787909644,4114570610,3225053206,1084773638,1231965855,2620459367,2019034226,3046839456,657990850,993559927,1723830842,3562845523,1202592346,613595782,904070230,2653066841,1197807658,1183255407,1824175653,3909719058,3719076398,1501897409,1903298670,1717970162,3746563018,1346074679,2294333915,2018917641,1490360421,2902206621,393638318,3327272177,4219066530,1105815511,736223489,3403261082,1713727535,1848186987,966087493,2059431504,56491956,3258628980,1117631065,525642462,3307733672,58527753,1791698744,520824307,4099810641,3998188091,2332992217,2508243703,1005408668,3165970913,267670146,1035665674,2638409057,1329451623,1536365504,1649919355,2702489600,2338198594,3254661404,297876811,1726510654,2739688808,2342005489,3261263965,4001920762,2859858871,2321720528,3513957162,3242038435,3074726551,1841019549,3244098428,3347451935,496165105,3615916457,127973275,4128943913,1657383865,754783996,3553327833,2257345383,1147292961,635850889,2624904663,3120835316,2814604387,1320265017,1180319434,3188317168,990238154,2001623606,726954682,1201742354,701596621,1347095713,2398462687,3757825981,3796201145,1187851055,3202565684,4071553278,2174589123,897536630,3562642785,614811704,2042909667,142616200,2442310841,685413991,394451948,1324579904,1485740714,2285353222,1371316147,3244619585,3555780054,3155384842,1883992250,110942312,4150405850,3157768841,3770269867,1203849729,842355446,1325431115,2901317819,1896341117,1668966869,2293201211,3069322590,4089857643,2274997656,3263743510,2860464985,2177524687,1123853309,2295880398,916612939,218459091,2032372199,3848026476,1318966061,3204141125,1910948006,2527801873,1586620620,3213544216,3733928145,1725621640,23537158,2201706519,2267224059,3095140082,3519621220,3681970804,3851118236,2305138565,3323205566,3369774469,1611786764,1990505829,3070131886,2758398085,4129518354,2867869270,2208557420,1304130671,2217015224,104363354,4108627137,1031276533,3185984646,398355855,1539012153,151253197,1155282396,1740010218,4260436332,2792816531,3981214449,1377636356,3305455005,934976208,2630652418,2229620009,2058156881,168512375,1779708997,136369265,3792385166,410269756,3091023580,2548952775,2716852508,3006326027,467419818,500767061,3463503922,2769604024,2401843669,663823167,3641555411,2070350412,3306125979,2009103658,96919461,3816262502,1188079354,3013381850,1203070793,2470368328,2916871976,2944690934,2877098996,240841224,3949358665,1583751927,892652906,696102602,1122982766,2251140851,3545577894,3867615817,2408455849,2551993097,1036047730,4194939071,3213294581,816965985,1713479445,1894241382,3183803267,1516663662,905095401,3453704658,3082926831,3603419719,3530394006,3930995178,3369999267,1402768305,2678304754,167317068,1607796952,2739820886,4222563205,774868501,490664821,389452265,3091181249,3092942166,3204539257,2206349330,1732283107,3104804891,3183479149,2087375657,868019301,1991990831,747296149,957318426,1827958056,3286632013,2713901682,3307867152,486167433,3616452484,2751186224,931248610,680237438,1942157022,2822571460,69373494,1281056471,2642034399,228866321,2396847834,610821974,1584818087,3081352097,1280260255,2705553693,2961948930,1034407388,2058665530,3844714956,1968070962,3689369593,1902335042,2822364997,795849060,1069437662,2518551106,3480912247,4088683907,3634295530,3997033679,1248738971,3446163540,741512679,3838763366,1282958895,2571588747,1196189892,634861431,2783808267,13178289,3593910268,566409845,3652244186,1600871887,1619682465,3706925861,1610176268,1664848420,416208110,3241598432,2953098058,1489798064,1565208410,1588864221,2727232210,1658799926,2537147800,3034625060,2246364695,383905985,4188590567,2395181415,123080383,1656385069,4073495987,3422156031,2010659350,2027542480,2100018372,4015344865,3760996852,2373288210,2127362381,2847224630,3409742341,952380427,4099690385,1678283725,4098394211,2162963644,1465820520,972236021,3029248576,3923373343,2399097471,2451897349,2361762324,3132752048,1291745089,815439634,265245359,2774070252,1700946450,1112272011,2061155887,1096951059,2796463155,3096290005,843884440,3532092219,609560740,2588174718,1835577027,2064683966,793361192,1354493027,775785133,1826162467,3790242435,2306580084,833629171,564067787,864710727,990056944,2726037078,3675766673,3235616487,2362768747,1317381554,4205867269,1269186717,1087831683,531226585,2939522539,2910681374,3951889957,2791194200,3150697439,350258560,217534962,2127407915,726507855,638834932],y.t)
D.d64=x([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,2,2,3,3,4,6,7,8,9,10,11,12,13,14,15,16],y.t)
D.eV=x([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],y.t)
D.ct_=x([19,12,13,1,6,1,0,19,13,14,1,7,0,0,20,15,16,1,6,0,0,21,16,17,1,5,0,1,21,18,18,1,5,0,1,21,18,19,3,5,64,2,21,18,19,3,5,64,3,21,19,20,4,5,96,3,21,19,20,4,5,128,4,22,20,21,4,5,128,4,22,21,22,5,5,192,4,22,21,22,6,5,256,4,22,22,23,6,5,512,4,22,22,22,4,5,32,5,22,22,23,5,5,32,5,22,23,23,6,5,32,5,22,22,22,5,5,48,6,23,23,22,5,4,64,6,23,23,22,6,3,64,7,23,24,22,7,3,256,8,25,25,23,7,3,256,8,26,26,24,7,3,512,8,27,27,25,9,3,999,8],y.t)
D.cXP=x([18,12,13,1,5,1,0,18,13,14,1,6,0,0,18,14,14,1,5,0,1,18,16,16,1,4,0,1,18,16,17,3,5,64,2,18,17,18,5,5,64,2,18,18,19,3,5,64,3,18,18,19,4,4,96,3,18,18,19,4,4,128,4,18,18,19,5,4,128,4,18,18,19,6,4,192,4,18,18,19,5,4,12,5,18,19,19,7,4,12,5,18,18,19,4,4,16,6,18,18,19,4,3,32,6,18,18,19,6,3,128,6,18,19,19,6,3,128,7,18,19,19,8,3,256,7,18,19,19,6,3,128,8,18,19,19,8,3,256,8,18,19,19,10,3,512,8,18,19,19,12,3,512,8,18,19,19,13,3,999,8],y.t)
D.d5L=x([17,12,12,1,5,1,0,17,12,13,1,6,0,0,17,13,15,1,5,0,0,17,15,16,2,5,0,1,17,17,17,2,4,0,1,17,16,17,3,4,64,2,17,16,17,3,4,64,3,17,16,17,3,4,96,4,17,16,17,4,4,128,4,17,16,17,5,4,128,4,17,16,17,6,4,192,4,17,17,17,5,4,8,5,17,18,17,7,4,12,5,17,18,17,3,4,12,6,17,18,17,4,3,32,6,17,18,17,6,3,256,6,17,18,17,6,3,128,7,17,18,17,8,3,256,7,17,18,17,10,3,512,7,17,18,17,5,3,256,8,17,18,17,7,3,512,8,17,18,17,9,3,512,8,17,18,17,11,3,999,8],y.t)
D.dzP=x([14,12,13,1,5,1,0,14,14,15,1,5,0,0,14,14,15,1,4,0,0,14,14,15,2,4,0,1,14,14,14,4,4,64,2,14,14,14,3,4,64,3,14,14,14,4,4,64,4,14,14,14,6,4,96,4,14,14,14,8,4,128,4,14,15,14,5,4,8,5,14,15,14,9,4,8,5,14,15,14,3,4,12,6,14,15,14,4,3,24,6,14,15,14,5,3,32,7,14,15,15,6,3,64,7,14,15,15,7,3,256,7,14,15,15,5,3,48,8,14,15,15,6,3,128,8,14,15,15,7,3,256,8,14,15,15,8,3,256,8,14,15,15,8,3,512,8,14,15,15,9,3,512,8,14,15,15,10,3,999,8],y.t)
D.dfW=x([D.ct_,D.cXP,D.d5L,D.dzP],B.a5("F<z<k>>"))
D.dg1=x([1732584193,4023233417,2562383102,271733878,3285377520],y.t)
D.Pg=x([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],y.t)
D.dhP=x([4,3,2,2,2,2,2,2,2,2,2,2,2,1,1,1,2,2,2,2,2,2,2,2,2,3,2,1,1,1,1,1,-1,-1,-1,-1],y.t)
D.diU=x([1,4,3,2,2,2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,-1,-1,-1,-1,-1,-1,-1],y.t)
D.dxL=x([6,2,1,1,2,3,4,4,4,3,2],y.t)
D.dC4=x([1,0,16,0,0,0,0,0,0,0,0,0],y.t)
D.QP=x([49,65,89,38,83,89],y.t)
D.etn=new B.zD(0,0)
D.eto=new B.zD(1,1)
D.a0c=new B.zD(3,0)
D.eWA=new A.bvd(2,"crc64")
D.t6=new A.JX(0,"none")
D.eWT=new A.JX(1,"partial")
D.eWU=new A.JX(2,"full")
D.n8=new A.JX(3,"finish")})();(function staticFields(){$.rW=B.dH()
$.dgy=null})();(function lazyInitializers(){var x=a.lazyFinal
x($,"emV","ir",()=>B.abG(0))
x($,"emZ","d14",()=>B.abG(0))
x($,"emY","djh",()=>B.e3K(0))
x($,"emX","d13",()=>B.cXc(0))
x($,"eMy","d3K",()=>B.qx(D.cue))
x($,"eMx","cUv",()=>B.qx(D.KQ))
x($,"eMw","dDx",()=>B.qx(D.cv3))
x($,"eMv","d3J",()=>B.qx(D.Pg))
x($,"eMs","d3I",()=>B.qx(D.cDv))
x($,"eMz","d3L",()=>B.qx(D.cI0))
x($,"eMu","dDw",()=>B.R3(D.cv0))
x($,"eMt","dDv",()=>B.R3(D.cBl))
x($,"eU5","cUC",()=>B.R3(D.cM6))
x($,"eU3","d4g",()=>B.R3(D.cMb))
x($,"eU4","dKj",()=>A.cZq($.cUC(),$.d3K(),257,286,15))
x($,"eU2","dKi",()=>A.cZq($.d4g(),$.cUv(),0,30,15))
x($,"eU1","dKh",()=>A.cZq(null,$.dDx(),0,19,7))
x($,"fae","cV3",()=>B.b9I(D.cua))
x($,"fah","axV",()=>B.qx(D.d64))
x($,"fak","a33",()=>B.qx(D.cxR))
x($,"fad","d5R",()=>A.ebe())
x($,"fan","cV4",()=>A.cXb(D.dhP))
x($,"fao","cV5",()=>A.cXb(D.diU))
x($,"fap","cV6",()=>A.cXb(D.cJL))
x($,"fag","d5S",()=>B.qx(D.cur))
x($,"faj","d5T",()=>B.qx(D.cNm))
x($,"f_0","d4O",()=>B.R3(D.cYJ))
x($,"f5A","cUR",()=>A.deB(!0))
x($,"f5B","cUS",()=>A.deB(!1))
x($,"f4P","dUu",()=>A.deA(!0))
x($,"f4Q","dUv",()=>A.deA(!1))
x($,"eLX","axA",()=>A.ead(0,0))})()};
(a=>{a["Hzwn2KcbsKZlwTupJ4UO4Ip6FaQ="]=a.current})($__dart_deferred_initializers__);
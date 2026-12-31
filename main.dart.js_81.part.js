((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
dj0(d,e){var x=null
return A.f8(x,x,!0,x,x,new B.cQh(e),x,d,!0,!1,x,!0,!1,28,x,A.j("Steuerbelege exportieren",C.d),!0,y.v)},
cQh:function cQh(d){this.a=d},
EB:function EB(d,e){this.c=d
this.a=e},
a_S:function a_S(){var _=this
_.d=null
_.e=""
_.f=null
_.r=0
_.c=_.a=null},
cdS:function cdS(d,e){this.a=d
this.b=e},
cdT:function cdT(d,e){this.a=d
this.b=e},
cdU:function cdU(d){this.a=d},
cdV:function cdV(d){this.a=d},
cdY:function cdY(){},
cdZ:function cdZ(){},
ce_:function ce_(){},
cdX:function cdX(d,e){this.a=d
this.b=e},
ce0:function ce0(d,e){this.a=d
this.b=e},
cdW:function cdW(d,e){this.a=d
this.b=e}},D,E
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[47]
E=c[21]
B.EB.prototype={
ah(){return new B.a_S()}}
B.a_S.prototype={
dk(){var x,w,v,u=this
u.f3()
if(u.d==null){x=u.c.aZ(y.D).f.ga3m()
w=A.K(new A.Z(Date.now(),0,!1))
v=u.a.c
if(v==null)v=x.length===0||C.b.j(x,w)?w:C.b.gE(x)
u.d=v
u.Fj()}},
Fj(){var x=0,w=A.T(y.v),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$Fj=A.P(function(d,e){if(d===1)return A.Q(e,w)
for(;;)switch(x){case 0:i=u.c.aZ(y.D).f
h=++u.r
g=u.d
g.toString
t=i.a3l(g)
s=i.ask(t)
r=i.bkw(t,s)
u.O(new B.cdS(u,r))
if(t.length===0){x=1
break}q=A.j("Steuer-{0}",[u.d])
p=new E.Ay(A.c([],y.F),A.D(y.w,y.e))
o=C.bC.cE("\ufeff"+r)
p.D(0,E.dZz(A.j("{0}/Steuerliste-{1}.csv",[q,u.d]),o))
g=t.length,n=0
case 3:if(!(n<t.length)){x=5
break}m=t[n].a
l=s.h(0,m)
if(l==null){x=4
break}x=6
return A.C(A.CC(m),$async$Fj)
case 6:k=e
if(k!=null){m=new E.kE(A.j("{0}/Belege/{1}",[q,l]),420,C.e.a5(Date.now(),1000),0,!0)
m.ax=new E.nT(k)
m.at=new E.nT(k)
m.ay=k.length
p.D(0,m)}case 4:t.length===g||(0,A.o)(t),++n
x=3
break
case 5:j=new Uint8Array(A.e9(E.cYL().Bz(p)))
if(u.c!=null&&h===u.r)u.O(new B.cdT(u,j))
case 1:return A.R(v,w)}})
return A.S($async$Fj,w)},
b4x(){var x,w=this,v=w.f
if(v==null)return
A.eX()
A.aJ(2)
x=A.j("CashColumn-Steuer-{0}.zip",[w.d])
A.d86(v,A.j("Steuerbelege sichern",C.d),x,"application/zip").dc(new B.cdU(w),y.c).jf(new B.cdV(w))},
aGy(){A.b3()
A.aJ(0)
A.G2(new A.xj(this.e))
var x=this.c
x.toString
A.fG(x,A.j("Liste kopiert. F\xfcg sie in dein Steuerprogramm, Excel oder eine KI ein.",C.d),100,null)},
L(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.K(y.s).f,f=a0.K(y.D).f,e=y.e,d=A.bq(f.ga3m(),e)
d.D(0,A.K(new A.Z(Date.now(),0,!1)))
x=A.x(d,A.G(d).c)
C.b.cd(x,new B.cdY())
d=i.d
d.toString
w=f.a3l(d)
v=new A.n(w,new B.cdZ(),A.A(w).i("n<1>")).gt(0)
u=C.b.cc(w,0,new B.ce_(),e)
t=w.length===0
s=new B.cdX(a0,g)
e=y.u
d=A.c([],e)
for(r=x.length,q=g.r,p=g.f,o=0;o<x.length;x.length===r||(0,A.o)(x),++o){n=x[o]
m=new A.bw(20,20)
l=new A.cK(n===i.d?p:q.Z(0.4),1,C.ai,-1)
k=n===i.d
j=k?p:q
k=k?C.D:C.L
d.push(new A.al(D.akX,new A.dZ(A.cm(h,A.M(""+n,h,h,h,h,h,new A.a6(!0,j,h,h,h,h,16,k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h),C.B,h,h,new A.cY(h,h,new A.hR(l,l,l,l),new A.eJ(m,m,m,m),h,h,C.av),h,h,h,h,D.alB,h,h,h),new B.ce0(i,n),h,26,1.03,h),h))}d=A.ji(A.aO(d,C.l,h,C.k,C.n,h),C.u,h,h,h,!1,C.bS)
if(t)r=A.j("In {0} gibt es noch keine steuerrelevanten Buchungen. Beim Buchen tippst du auf den Notizzettel und dann auf \u201e\xa7 Steuer\u201c.",[i.d])
else{r=w.length
m=A.nB(r,A.j("Buchung",C.d),A.j("Buchungen",C.d))
k=u>0?"+":""
k=A.j("Summe {0}",[A.dq(k+A.cF(u,h),h)])
k=A.B(k," ","\xa0")
r=A.j("{0} {1}, {2} mit Beleg \xb7 {3}",[r,m,v,A.B(k,"-\u20ac","-\u2060\u20ac")])}p=A.c([d,C.ee,A.M(r,h,h,h,h,h,A.O(h,h,p,h,h,h,h,h,h,h,h,16,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e)
d=!t
if(d)C.b.C(p,A.c([C.f5,A.M(A.j("Die Liste ist nach Datum und Uhrzeit sortiert, mit Notiz. Die Fotos hei\xdfen wie Datum und Buchung, z.\xa0B. 2026-03-14_15-32_Handwerker_45,00.jpg.",C.d),h,h,h,h,h,A.O(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e))
p.push(C.bL)
p.push(A.M(A.j("Das Foto dient dir als Nachweis. Es ersetzt keine Pflicht, Originale aufzubewahren, falls du eine hast.",C.d),h,h,h,h,h,A.O(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h))
r=A.aA(p,C.aj,h,C.k,C.G)
if(t)q=A.j("Als ZIP sichern",C.d)
else q=i.f==null?A.j("Wird vorbereitet \u2026",C.d):A.j("Als ZIP sichern (Liste + Fotos)",C.d)
q=s.$3(D.bgQ,q,!d||i.f==null?h:i.gb4w())
p=A.j("Liste kopieren",C.d)
return A.aA(A.c([new A.fR(r,28,D.alH,h),C.bL,new A.fR(A.aA(A.c([q,C.mz,s.$3(C.GZ,p,t?h:i.gaGx())],e),C.l,h,C.k,C.G),28,C.a_,h)],e),C.c_,h,C.k,C.G)}}
var z=a.updateTypes(["~()","EB(N)"])
B.cQh.prototype={
$1(d){return new B.EB(this.a,null)},
$S:z+1}
B.cdS.prototype={
$0(){var x=this.a
x.e=this.b
x.f=null},
$S:1}
B.cdT.prototype={
$0(){return this.a.f=this.b},
$S:1}
B.cdU.prototype={
$1(d){var x
if(d!=null&&this.a.c!=null){x=this.a.c
x.toString
A.fG(x,A.j("Steuerbelege gesichert.",C.d),100,null)}},
$S:433}
B.cdV.prototype={
$1(d){var x=this.a.c
if(x!=null)A.fG(x,A.j("Speichern hat nicht geklappt.",C.d),100,null)},
$S:33}
B.cdY.prototype={
$2(d,e){return C.e.bi(e,d)},
$S:22}
B.cdZ.prototype={
$1(d){return d.z},
$S:16}
B.ce_.prototype={
$2(d,e){return d+e.b},
$S:106}
B.cdX.prototype={
$3(d,e,f){var x=null,w=A.e4(this.a),v=f==null,u=this.b,t=A.aF(d,v?u.r:u.f,x,x,x,x)
return new A.dZ(new A.ac(x,w,A.aO(A.c([C.l2,t,C.dD,A.bh(A.M(e,x,x,x,x,x,A.O(x,x,v?u.r:u.f,x,x,x,x,x,x,x,x,17,x,x,C.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),1,x)],y.u),C.l,x,C.k,C.n,x),x),f,x,26,1.03,x)},
$S:1183}
B.ce0.prototype={
$0(){var x=this.b,w=this.a
if(x===w.d)return
A.b3()
A.aJ(0)
w.O(new B.cdW(w,x))
w.Fj()},
$S:1}
B.cdW.prototype={
$0(){return this.a.d=this.b},
$S:1};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.a_S.prototype,"gb4w","b4x",0)
x(w,"gaGx","aGy",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.j4,[B.cQh,B.cdU,B.cdV,B.cdZ,B.cdX])
w(B.EB,A.ak)
w(B.a_S,A.ap)
x(A.nP,[B.cdS,B.cdT,B.ce0,B.cdW])
x(A.lR,[B.cdY,B.ce_])})()
A.wI(b.typeUniverse,JSON.parse('{"EB":{"ak":[],"l":[]},"a_S":{"ap":["EB"]}}'))
var y={s:A.a4("q3"),F:A.a4("F<kE>"),u:A.a4("F<l>"),c:A.a4("cx"),D:A.a4("yP"),w:A.a4("i"),e:A.a4("k"),v:A.a4("~")};(function constants(){D.akX=new A.ai(0,0,8,0)
D.alB=new A.ai(16,8,16,8)
D.alH=new A.ai(18,20,18,16)
D.bgQ=new A.a(983841,"MaterialIcons",!1)})()};
(a=>{a["wRX0gzuNkOcW2TeCO73zJjCMo9w="]=a.current})($__dart_deferred_initializers__);
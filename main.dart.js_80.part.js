((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
daS(d,e){var x=null
return A.fJ(x,x,!0,x,x,new B.cJ9(e),x,d,!0,!1,x,!0,!1,28,x,A.j("Steuerbelege exportieren",C.d),!0,y.v)},
cJ9:function cJ9(d){this.a=d},
DZ:function DZ(d,e){this.c=d
this.a=e},
ZY:function ZY(){var _=this
_.d=null
_.e=""
_.f=null
_.r=0
_.c=_.a=null},
c7u:function c7u(d,e){this.a=d
this.b=e},
c7v:function c7v(d,e){this.a=d
this.b=e},
c7w:function c7w(d){this.a=d},
c7x:function c7x(d){this.a=d},
c7A:function c7A(){},
c7B:function c7B(){},
c7C:function c7C(){},
c7z:function c7z(d,e){this.a=d
this.b=e},
c7D:function c7D(d,e){this.a=d
this.b=e},
c7y:function c7y(d,e){this.a=d
this.b=e}},D,E
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[47]
E=c[21]
B.DZ.prototype={
ah(){return new B.ZY()}}
B.ZY.prototype={
dg(){var x,w,v,u=this
u.f4()
if(u.d==null){x=u.c.b8(y.D).f.ga2j()
w=A.L(new A.a4(Date.now(),0,!1))
v=u.a.c
if(v==null)v=x.length===0||C.c.j(x,w)?w:C.c.gE(x)
u.d=v
u.EH()}},
EH(){var x=0,w=A.S(y.v),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$EH=A.O(function(d,e){if(d===1)return A.P(e,w)
for(;;)switch(x){case 0:i=u.c.b8(y.D).f
h=++u.r
g=u.d
g.toString
t=i.a2i(g)
s=i.aqy(t)
r=i.bhu(t,s)
u.R(new B.c7u(u,r))
if(t.length===0){x=1
break}q=A.j("Steuer-{0}",[u.d])
p=new E.A7(A.c([],y.F),A.D(y.w,y.e))
o=C.bx.cD("\ufeff"+r)
p.D(0,E.dQf(A.j("{0}/Steuerliste-{1}.csv",[q,u.d]),o))
g=t.length,n=0
case 3:if(!(n<t.length)){x=5
break}m=t[n].a
l=s.h(0,m)
if(l==null){x=4
break}x=6
return A.C(A.Ca(m),$async$EH)
case 6:k=e
if(k!=null){m=new E.ku(A.j("{0}/Belege/{1}",[q,l]),420,C.e.a6(Date.now(),1000),0,!0)
m.ax=new E.nH(k)
m.at=new E.nH(k)
m.ay=k.length
p.D(0,m)}case 4:t.length===g||(0,A.p)(t),++n
x=3
break
case 5:j=new Uint8Array(A.e1(E.cRe().Ba(p)))
if(u.c!=null&&h===u.r)u.R(new B.c7v(u,j))
case 1:return A.Q(v,w)}})
return A.R($async$EH,w)},
b1N(){var x,w=this,v=w.f
if(v==null)return
A.fo()
A.aU(2)
x=A.j("CashColumn-Steuer-{0}.zip",[w.d])
A.d0f(v,A.j("Steuerbelege sichern",C.d),x,"application/zip").d7(new B.c7w(w),y.c).j7(new B.c7x(w))},
aEz(){A.bw()
A.aU(0)
A.Fq(new A.wW(this.e))
var x=this.c
x.toString
A.fL(x,A.j("Liste kopiert. F\xfcg sie in dein Steuerprogramm, Excel oder eine KI ein.",C.d))},
L(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.K(y.s).f,f=a0.K(y.D).f,e=y.e,d=A.br(f.ga2j(),e)
d.D(0,A.L(new A.a4(Date.now(),0,!1)))
x=A.v(d,A.F(d).c)
C.c.cw(x,new B.c7A())
d=i.d
d.toString
w=f.a2i(d)
v=new A.n(w,new B.c7B(),A.y(w).i("n<1>")).gt(0)
u=C.c.cg(w,0,new B.c7C(),e)
t=w.length===0
s=new B.c7z(a0,g)
e=y.u
d=A.c([],e)
for(r=x.length,q=g.r,p=g.f,o=0;o<x.length;x.length===r||(0,A.p)(x),++o){n=x[o]
m=new A.bm(20,20)
l=new A.cw(n===i.d?p:q.Z(0.4),1,C.ah,-1)
k=n===i.d
j=k?p:q
k=k?C.F:C.L
d.push(new A.aq(D.akt,new A.dL(A.cq(h,A.N(""+n,h,h,h,h,h,new A.a1(!0,j,h,h,h,h,16,k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h),C.B,h,h,new A.cM(h,h,new A.h6(l,l,l,l),new A.eH(m,m,m,m),h,h,C.as),h,h,h,h,D.al5,h,h,h),new B.c7D(i,n),26,1.03,h),h))}d=A.jt(A.aM(d,C.l,h,C.k,C.p),C.u,h,h,h,!1,C.bR)
if(t)r=A.j("In {0} gibt es noch keine steuerrelevanten Buchungen. Beim Buchen tippst du auf den Notizzettel und dann auf \u201e\xa7 Steuer\u201c.",[i.d])
else{r=w.length
m=A.qY(r,A.j("Buchung",C.d),A.j("Buchungen",C.d))
k=u>0?"+":""
k=A.j("Summe {0}",[A.e2(k+A.d2(u,h),h)])
k=A.E(k," ","\xa0")
r=A.j("{0} {1}, {2} mit Beleg \xb7 {3}",[r,m,v,A.E(k,"-\u20ac","-\u2060\u20ac")])}p=A.c([d,C.ec,A.N(r,h,h,h,h,h,A.T(h,h,p,h,h,h,h,h,h,h,h,16,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e)
d=!t
if(d)C.c.C(p,A.c([C.eC,A.N(A.j("Die Liste ist nach Datum und Uhrzeit sortiert, mit Notiz. Die Fotos hei\xdfen wie Datum und Buchung, z.\xa0B. 2026-03-14_15-32_Handwerker_45,00.jpg.",C.d),h,h,h,h,h,A.T(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e))
p.push(C.bB)
p.push(A.N(A.j("Das Foto dient dir als Nachweis. Es ersetzt keine Pflicht, Originale aufzubewahren, falls du eine hast.",C.d),h,h,h,h,h,A.T(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h))
r=A.aB(p,C.an,h,C.k,C.G)
if(t)q=A.j("Als ZIP sichern",C.d)
else q=i.f==null?A.j("Wird vorbereitet \u2026",C.d):A.j("Als ZIP sichern (Liste + Fotos)",C.d)
q=s.$3(D.bgi,q,!d||i.f==null?h:i.gb1M())
p=A.j("Liste kopieren",C.d)
return A.aB(A.c([new A.hc(r,28,D.alb,h),C.bB,new A.hc(A.aB(A.c([q,C.ms,s.$3(C.GD,p,t?h:i.gaEy())],e),C.l,h,C.k,C.G),28,C.a1,h)],e),C.bY,h,C.k,C.G)}}
var z=a.updateTypes(["~()","DZ(M)"])
B.cJ9.prototype={
$1(d){return new B.DZ(this.a,null)},
$S:z+1}
B.c7u.prototype={
$0(){var x=this.a
x.e=this.b
x.f=null},
$S:1}
B.c7v.prototype={
$0(){return this.a.f=this.b},
$S:1}
B.c7w.prototype={
$1(d){var x
if(d!=null&&this.a.c!=null){x=this.a.c
x.toString
A.fL(x,A.j("Steuerbelege gesichert.",C.d))}},
$S:413}
B.c7x.prototype={
$1(d){var x=this.a.c
if(x!=null)A.fL(x,A.j("Speichern hat nicht geklappt.",C.d))},
$S:33}
B.c7A.prototype={
$2(d,e){return C.e.bz(e,d)},
$S:22}
B.c7B.prototype={
$1(d){return d.z},
$S:21}
B.c7C.prototype={
$2(d,e){return d+e.b},
$S:103}
B.c7z.prototype={
$3(d,e,f){var x=null,w=A.eo(this.a),v=f==null,u=this.b,t=A.aF(d,v?u.r:u.f,x,x,x,x)
return new A.dL(new A.ae(x,w,A.aM(A.c([C.f2,t,C.dh,A.bj(A.N(e,x,x,x,x,x,A.T(x,x,v?u.r:u.f,x,x,x,x,x,x,x,x,17,x,x,C.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),1,x)],y.u),C.l,x,C.k,C.p),x),f,26,1.03,x)},
$S:1129}
B.c7D.prototype={
$0(){var x=this.b,w=this.a
if(x===w.d)return
A.bw()
A.aU(0)
w.R(new B.c7y(w,x))
w.EH()},
$S:1}
B.c7y.prototype={
$0(){return this.a.d=this.b},
$S:1};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.ZY.prototype,"gb1M","b1N",0)
x(w,"gaEy","aEz",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.iX,[B.cJ9,B.c7w,B.c7x,B.c7B,B.c7z])
w(B.DZ,A.aj)
w(B.ZY,A.as)
x(A.nD,[B.c7u,B.c7v,B.c7D,B.c7y])
x(A.lI,[B.c7A,B.c7C])})()
A.wl(b.typeUniverse,JSON.parse('{"DZ":{"aj":[],"k":[]},"ZY":{"as":["DZ"]}}'))
var y={s:A.a6("pO"),F:A.a6("G<ku>"),u:A.a6("G<k>"),c:A.a6("cr"),D:A.a6("yq"),w:A.a6("i"),e:A.a6("l"),v:A.a6("~")};(function constants(){D.akt=new A.ai(0,0,8,0)
D.al5=new A.ai(16,8,16,8)
D.alb=new A.ai(18,20,18,16)
D.bgi=new A.a(983841,"MaterialIcons",!1)})()};
(a=>{a["AFPm5C8VKciatW+lb+oxii6mqhE="]=a.current})($__dart_deferred_initializers__);
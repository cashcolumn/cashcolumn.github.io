((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
ddH(d,e){var x=null
return A.fI(x,x,!0,x,x,new B.cLG(e),x,d,!0,!1,x,!0,!1,28,x,A.j("Steuerbelege exportieren",C.d),!0,y.v)},
cLG:function cLG(d){this.a=d},
E7:function E7(d,e){this.c=d
this.a=e},
a_c:function a_c(){var _=this
_.d=null
_.e=""
_.f=null
_.r=0
_.c=_.a=null},
c9Q:function c9Q(d,e){this.a=d
this.b=e},
c9R:function c9R(d,e){this.a=d
this.b=e},
c9S:function c9S(d){this.a=d},
c9T:function c9T(d){this.a=d},
c9W:function c9W(){},
c9X:function c9X(){},
c9Y:function c9Y(){},
c9V:function c9V(d,e){this.a=d
this.b=e},
c9Z:function c9Z(d,e){this.a=d
this.b=e},
c9U:function c9U(d,e){this.a=d
this.b=e}},D,E
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[47]
E=c[21]
B.E7.prototype={
ah(){return new B.a_c()}}
B.a_c.prototype={
di(){var x,w,v,u=this
u.f2()
if(u.d==null){x=u.c.b8(y.D).f.ga2v()
w=A.L(new A.a4(Date.now(),0,!1))
v=u.a.c
if(v==null)v=x.length===0||C.c.j(x,w)?w:C.c.gE(x)
u.d=v
u.EP()}},
EP(){var x=0,w=A.T(y.v),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$EP=A.P(function(d,e){if(d===1)return A.Q(e,w)
for(;;)switch(x){case 0:i=u.c.b8(y.D).f
h=++u.r
g=u.d
g.toString
t=i.a2u(g)
s=i.aqO(t)
r=i.bi2(t,s)
u.R(new B.c9Q(u,r))
if(t.length===0){x=1
break}q=A.j("Steuer-{0}",[u.d])
p=new E.Af(A.c([],y.F),A.D(y.w,y.e))
o=C.by.cB("\ufeff"+r)
p.D(0,E.dU7(A.j("{0}/Steuerliste-{1}.csv",[q,u.d]),o))
g=t.length,n=0
case 3:if(!(n<t.length)){x=5
break}m=t[n].a
l=s.h(0,m)
if(l==null){x=4
break}x=6
return A.E(A.Ci(m),$async$EP)
case 6:k=e
if(k!=null){m=new E.kx(A.j("{0}/Belege/{1}",[q,l]),420,C.e.a6(Date.now(),1000),0,!0)
m.ax=new E.nM(k)
m.at=new E.nM(k)
m.ay=k.length
p.D(0,m)}case 4:t.length===g||(0,A.p)(t),++n
x=3
break
case 5:j=new Uint8Array(A.e6(E.cTR().Bh(p)))
if(u.c!=null&&h===u.r)u.R(new B.c9R(u,j))
case 1:return A.R(v,w)}})
return A.S($async$EP,w)},
b2j(){var x,w=this,v=w.f
if(v==null)return
A.fr()
A.aV(2)
x=A.j("CashColumn-Steuer-{0}.zip",[w.d])
A.d3_(v,A.j("Steuerbelege sichern",C.d),x,"application/zip").dd(new B.c9S(w),y.c).jb(new B.c9T(w))},
aET(){A.bv()
A.aV(0)
A.Fz(new A.x2(this.e))
var x=this.c
x.toString
A.fK(x,A.j("Liste kopiert. F\xfcg sie in dein Steuerprogramm, Excel oder eine KI ein.",C.d))},
M(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.L(y.s).f,f=a0.L(y.D).f,e=y.e,d=A.bw(f.ga2v(),e)
d.D(0,A.L(new A.a4(Date.now(),0,!1)))
x=A.x(d,A.F(d).c)
C.c.cq(x,new B.c9W())
d=i.d
d.toString
w=f.a2u(d)
v=new A.n(w,new B.c9X(),A.z(w).i("n<1>")).gt(0)
u=C.c.cf(w,0,new B.c9Y(),e)
t=w.length===0
s=new B.c9V(a0,g)
e=y.u
d=A.c([],e)
for(r=x.length,q=g.r,p=g.f,o=0;o<x.length;x.length===r||(0,A.p)(x),++o){n=x[o]
m=new A.bq(20,20)
l=new A.cy(n===i.d?p:q.Z(0.4),1,C.ai,-1)
k=n===i.d
j=k?p:q
k=k?C.E:C.L
d.push(new A.ar(D.akz,new A.dW(A.cq(h,A.N(""+n,h,h,h,h,h,new A.a3(!0,j,h,h,h,h,16,k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h),C.B,h,h,new A.cS(h,h,new A.hn(l,l,l,l),new A.eH(m,m,m,m),h,h,C.au),h,h,h,h,D.alc,h,h,h),new B.c9Z(i,n),26,1.03,h),h))}d=A.jV(A.aO(d,C.l,h,C.k,C.p),C.u,h,h,h,!1,C.bR)
if(t)r=A.j("In {0} gibt es noch keine steuerrelevanten Buchungen. Beim Buchen tippst du auf den Notizzettel und dann auf \u201e\xa7 Steuer\u201c.",[i.d])
else{r=w.length
m=A.r5(r,A.j("Buchung",C.d),A.j("Buchungen",C.d))
k=u>0?"+":""
k=A.j("Summe {0}",[A.ed(k+A.d9(u,h),h)])
k=A.B(k," ","\xa0")
r=A.j("{0} {1}, {2} mit Beleg \xb7 {3}",[r,m,v,A.B(k,"-\u20ac","-\u2060\u20ac")])}p=A.c([d,C.ed,A.N(r,h,h,h,h,h,A.O(h,h,p,h,h,h,h,h,h,h,h,16,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e)
d=!t
if(d)C.c.C(p,A.c([C.eC,A.N(A.j("Die Liste ist nach Datum und Uhrzeit sortiert, mit Notiz. Die Fotos hei\xdfen wie Datum und Buchung, z.\xa0B. 2026-03-14_15-32_Handwerker_45,00.jpg.",C.d),h,h,h,h,h,A.O(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e))
p.push(C.bQ)
p.push(A.N(A.j("Das Foto dient dir als Nachweis. Es ersetzt keine Pflicht, Originale aufzubewahren, falls du eine hast.",C.d),h,h,h,h,h,A.O(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h))
r=A.aC(p,C.aj,h,C.k,C.H)
if(t)q=A.j("Als ZIP sichern",C.d)
else q=i.f==null?A.j("Wird vorbereitet \u2026",C.d):A.j("Als ZIP sichern (Liste + Fotos)",C.d)
q=s.$3(D.bgq,q,!d||i.f==null?h:i.gb2i())
p=A.j("Liste kopieren",C.d)
return A.aC(A.c([new A.he(r,28,D.ali,h),C.bQ,new A.he(A.aC(A.c([q,C.mt,s.$3(C.GK,p,t?h:i.gaES())],e),C.l,h,C.k,C.H),28,C.a1,h)],e),C.bY,h,C.k,C.H)}}
var z=a.updateTypes(["~()","E7(M)"])
B.cLG.prototype={
$1(d){return new B.E7(this.a,null)},
$S:z+1}
B.c9Q.prototype={
$0(){var x=this.a
x.e=this.b
x.f=null},
$S:1}
B.c9R.prototype={
$0(){return this.a.f=this.b},
$S:1}
B.c9S.prototype={
$1(d){var x
if(d!=null&&this.a.c!=null){x=this.a.c
x.toString
A.fK(x,A.j("Steuerbelege gesichert.",C.d))}},
$S:413}
B.c9T.prototype={
$1(d){var x=this.a.c
if(x!=null)A.fK(x,A.j("Speichern hat nicht geklappt.",C.d))},
$S:32}
B.c9W.prototype={
$2(d,e){return C.e.bw(e,d)},
$S:23}
B.c9X.prototype={
$1(d){return d.z},
$S:16}
B.c9Y.prototype={
$2(d,e){return d+e.b},
$S:109}
B.c9V.prototype={
$3(d,e,f){var x=null,w=A.eG(this.a),v=f==null,u=this.b,t=A.aF(d,v?u.r:u.f,x,x,x,x)
return new A.dW(new A.ae(x,w,A.aO(A.c([C.kV,t,C.ec,A.bm(A.N(e,x,x,x,x,x,A.O(x,x,v?u.r:u.f,x,x,x,x,x,x,x,x,17,x,x,C.E,x,x,!0,x,x,x,x,x,x,x,x),x,x),1,x)],y.u),C.l,x,C.k,C.p),x),f,26,1.03,x)},
$S:1144}
B.c9Z.prototype={
$0(){var x=this.b,w=this.a
if(x===w.d)return
A.bv()
A.aV(0)
w.R(new B.c9U(w,x))
w.EP()},
$S:1}
B.c9U.prototype={
$0(){return this.a.d=this.b},
$S:1};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.a_c.prototype,"gb2i","b2j",0)
x(w,"gaES","aET",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.iZ,[B.cLG,B.c9S,B.c9T,B.c9X,B.c9V])
w(B.E7,A.aj)
w(B.a_c,A.as)
x(A.nI,[B.c9Q,B.c9R,B.c9Z,B.c9U])
x(A.lM,[B.c9W,B.c9Y])})()
A.wr(b.typeUniverse,JSON.parse('{"E7":{"aj":[],"k":[]},"a_c":{"as":["E7"]}}'))
var y={s:A.a6("pT"),F:A.a6("G<kx>"),u:A.a6("G<k>"),c:A.a6("cs"),D:A.a6("yx"),w:A.a6("i"),e:A.a6("l"),v:A.a6("~")};(function constants(){D.akz=new A.ai(0,0,8,0)
D.alc=new A.ai(16,8,16,8)
D.ali=new A.ai(18,20,18,16)
D.bgq=new A.a(983841,"MaterialIcons",!1)})()};
(a=>{a["VEpDbJ2D/PSYthWetidMqPh0XDo="]=a.current})($__dart_deferred_initializers__);
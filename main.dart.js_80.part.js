((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
da9(d,e){var x=null
return A.fH(x,x,!0,x,x,new B.cIF(e),x,d,!0,!1,x,!0,!1,28,x,A.j("Steuerbelege exportieren",C.d),!0,y.v)},
cIF:function cIF(d){this.a=d},
DX:function DX(d,e){this.c=d
this.a=e},
ZT:function ZT(){var _=this
_.d=null
_.e=""
_.f=null
_.r=0
_.c=_.a=null},
c78:function c78(d,e){this.a=d
this.b=e},
c79:function c79(d,e){this.a=d
this.b=e},
c7a:function c7a(d){this.a=d},
c7b:function c7b(d){this.a=d},
c7e:function c7e(){},
c7f:function c7f(){},
c7g:function c7g(){},
c7d:function c7d(d,e){this.a=d
this.b=e},
c7h:function c7h(d,e){this.a=d
this.b=e},
c7c:function c7c(d,e){this.a=d
this.b=e}},D,E
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[47]
E=c[21]
B.DX.prototype={
ah(){return new B.ZT()}}
B.ZT.prototype={
dh(){var x,w,v,u=this
u.f4()
if(u.d==null){x=u.c.b8(y.D).f.ga2b()
w=A.L(new A.aa(Date.now(),0,!1))
v=u.a.c
if(v==null)v=x.length===0||C.c.j(x,w)?w:C.c.gE(x)
u.d=v
u.ED()}},
ED(){var x=0,w=A.S(y.v),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$ED=A.O(function(d,e){if(d===1)return A.P(e,w)
for(;;)switch(x){case 0:i=u.c.b8(y.D).f
h=++u.r
g=u.d
g.toString
t=i.a2a(g)
s=i.aqg(t)
r=i.bh9(t,s)
u.R(new B.c78(u,r))
if(t.length===0){x=1
break}q=A.j("Steuer-{0}",[u.d])
p=new E.A3(A.c([],y.F),A.D(y.w,y.e))
o=C.bw.cD("\ufeff"+r)
p.D(0,E.dPr(A.j("{0}/Steuerliste-{1}.csv",[q,u.d]),o))
g=t.length,n=0
case 3:if(!(n<t.length)){x=5
break}m=t[n].a
l=s.h(0,m)
if(l==null){x=4
break}x=6
return A.C(A.C8(m),$async$ED)
case 6:k=e
if(k!=null){m=new E.ku(A.j("{0}/Belege/{1}",[q,l]),420,C.e.a6(Date.now(),1000),0,!0)
m.ax=new E.nF(k)
m.at=new E.nF(k)
m.ay=k.length
p.D(0,m)}case 4:t.length===g||(0,A.p)(t),++n
x=3
break
case 5:j=new Uint8Array(A.e0(E.cQI().B9(p)))
if(u.c!=null&&h===u.r)u.R(new B.c79(u,j))
case 1:return A.Q(v,w)}})
return A.R($async$ED,w)},
b1q(){var x,w=this,v=w.f
if(v==null)return
A.fn()
A.aV(2)
x=A.j("CashColumn-Steuer-{0}.zip",[w.d])
A.d_F(v,A.j("Steuerbelege sichern",C.d),x,"application/zip").d7(new B.c7a(w),y.c).j6(new B.c7b(w))},
aEh(){A.bB()
A.aV(0)
A.Fo(new A.wW(this.e))
var x=this.c
x.toString
A.fJ(x,A.j("Liste kopiert. F\xfcg sie in dein Steuerprogramm, Excel oder eine KI ein.",C.d))},
K(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.L(y.s).f,f=a0.L(y.D).f,e=y.e,d=A.br(f.ga2b(),e)
d.D(0,A.L(new A.aa(Date.now(),0,!1)))
x=A.v(d,A.F(d).c)
C.c.cw(x,new B.c7e())
d=i.d
d.toString
w=f.a2a(d)
v=new A.n(w,new B.c7f(),A.y(w).i("n<1>")).gt(0)
u=C.c.co(w,0,new B.c7g(),e)
t=w.length===0
s=new B.c7d(a0,g)
e=y.u
d=A.c([],e)
for(r=x.length,q=g.r,p=g.f,o=0;o<x.length;x.length===r||(0,A.p)(x),++o){n=x[o]
m=new A.bm(20,20)
l=new A.cw(n===i.d?p:q.Z(0.4),1,C.ah,-1)
k=n===i.d
j=k?p:q
k=k?C.G:C.K
d.push(new A.ar(D.akr,new A.dL(A.cq(h,A.N(""+n,h,h,h,h,h,new A.a1(!0,j,h,h,h,h,16,k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h),C.A,h,h,new A.cN(h,h,new A.h6(l,l,l,l),new A.eF(m,m,m,m),h,h,C.au),h,h,h,h,D.al2,h,h,h),new B.c7h(i,n),26,1.03,h),h))}d=A.js(A.aM(d,C.l,h,C.k,C.p),C.u,h,h,h,!1,C.bQ)
if(t)r=A.j("In {0} gibt es noch keine steuerrelevanten Buchungen. Beim Buchen tippst du auf den Notizzettel und dann auf \u201e\xa7 Steuer\u201c.",[i.d])
else{r=w.length
m=A.qW(r,A.j("Buchung",C.d),A.j("Buchungen",C.d))
k=u>0?"+":""
k=A.j("Summe {0}",[A.eo(k+A.df(u,h),h)])
k=A.E(k," ","\xa0")
r=A.j("{0} {1}, {2} mit Beleg \xb7 {3}",[r,m,v,A.E(k,"-\u20ac","-\u2060\u20ac")])}p=A.c([d,C.eA,A.N(r,h,h,h,h,h,A.U(h,h,p,h,h,h,h,h,h,h,h,16,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e)
d=!t
if(d)C.c.C(p,A.c([C.eB,A.N(A.j("Die Liste ist nach Datum und Uhrzeit sortiert, mit Notiz. Die Fotos hei\xdfen wie Datum und Buchung, z.\xa0B. 2026-03-14_15-32_Handwerker_45,00.jpg.",C.d),h,h,h,h,h,A.U(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e))
p.push(C.bB)
p.push(A.N(A.j("Das Foto dient dir als Nachweis. Es ersetzt keine Pflicht, Originale aufzubewahren, falls du eine hast.",C.d),h,h,h,h,h,A.U(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h))
r=A.aC(p,C.an,h,C.k,C.H)
if(t)q=A.j("Als ZIP sichern",C.d)
else q=i.f==null?A.j("Wird vorbereitet \u2026",C.d):A.j("Als ZIP sichern (Liste + Fotos)",C.d)
q=s.$3(D.bgg,q,!d||i.f==null?h:i.gb1p())
p=A.j("Liste kopieren",C.d)
return A.aC(A.c([new A.hc(r,28,D.al8,h),C.bB,new A.hc(A.aC(A.c([q,C.mr,s.$3(C.GA,p,t?h:i.gaEg())],e),C.l,h,C.k,C.H),28,C.a1,h)],e),C.c3,h,C.k,C.H)}}
var z=a.updateTypes(["~()","DX(M)"])
B.cIF.prototype={
$1(d){return new B.DX(this.a,null)},
$S:z+1}
B.c78.prototype={
$0(){var x=this.a
x.e=this.b
x.f=null},
$S:1}
B.c79.prototype={
$0(){return this.a.f=this.b},
$S:1}
B.c7a.prototype={
$1(d){var x
if(d!=null&&this.a.c!=null){x=this.a.c
x.toString
A.fJ(x,A.j("Steuerbelege gesichert.",C.d))}},
$S:441}
B.c7b.prototype={
$1(d){var x=this.a.c
if(x!=null)A.fJ(x,A.j("Speichern hat nicht geklappt.",C.d))},
$S:31}
B.c7e.prototype={
$2(d,e){return C.e.bz(e,d)},
$S:22}
B.c7f.prototype={
$1(d){return d.z},
$S:21}
B.c7g.prototype={
$2(d,e){return d+e.b},
$S:103}
B.c7d.prototype={
$3(d,e,f){var x=null,w=A.em(this.a),v=f==null,u=this.b,t=A.aF(d,v?u.r:u.f,x,x,x,x)
return new A.dL(new A.ae(x,w,A.aM(A.c([C.f2,t,C.dg,A.bj(A.N(e,x,x,x,x,x,A.U(x,x,v?u.r:u.f,x,x,x,x,x,x,x,x,17,x,x,C.G,x,x,!0,x,x,x,x,x,x,x,x),x,x),1,x)],y.u),C.l,x,C.k,C.p),x),f,26,1.03,x)},
$S:1118}
B.c7h.prototype={
$0(){var x=this.b,w=this.a
if(x===w.d)return
A.bB()
A.aV(0)
w.R(new B.c7c(w,x))
w.ED()},
$S:1}
B.c7c.prototype={
$0(){return this.a.d=this.b},
$S:1};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.ZT.prototype,"gb1p","b1q",0)
x(w,"gaEg","aEh",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.iV,[B.cIF,B.c7a,B.c7b,B.c7f,B.c7d])
w(B.DX,A.aj)
w(B.ZT,A.as)
x(A.nB,[B.c78,B.c79,B.c7h,B.c7c])
x(A.lH,[B.c7e,B.c7g])})()
A.wl(b.typeUniverse,JSON.parse('{"DX":{"aj":[],"k":[]},"ZT":{"as":["DX"]}}'))
var y={s:A.a4("pM"),F:A.a4("G<ku>"),u:A.a4("G<k>"),c:A.a4("cr"),D:A.a4("yo"),w:A.a4("i"),e:A.a4("l"),v:A.a4("~")};(function constants(){D.akr=new A.ai(0,0,8,0)
D.al2=new A.ai(16,8,16,8)
D.al8=new A.ai(18,20,18,16)
D.bgg=new A.a(983841,"MaterialIcons",!1)})()};
(a=>{a["/mEQhNqqxcai0Nb7H0aIKj+LPig="]=a.current})($__dart_deferred_initializers__);
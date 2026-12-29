((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
ddF(d,e){var x=null
return A.fJ(x,x,!0,x,x,new B.cLD(e),x,d,!0,!1,x,!0,!1,28,x,A.j("Steuerbelege exportieren",C.d),!0,y.v)},
cLD:function cLD(d){this.a=d},
E5:function E5(d,e){this.c=d
this.a=e},
a_8:function a_8(){var _=this
_.d=null
_.e=""
_.f=null
_.r=0
_.c=_.a=null},
c9J:function c9J(d,e){this.a=d
this.b=e},
c9K:function c9K(d,e){this.a=d
this.b=e},
c9L:function c9L(d){this.a=d},
c9M:function c9M(d){this.a=d},
c9P:function c9P(){},
c9Q:function c9Q(){},
c9R:function c9R(){},
c9O:function c9O(d,e){this.a=d
this.b=e},
c9S:function c9S(d,e){this.a=d
this.b=e},
c9N:function c9N(d,e){this.a=d
this.b=e}},D,E
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[47]
E=c[21]
B.E5.prototype={
ah(){return new B.a_8()}}
B.a_8.prototype={
di(){var x,w,v,u=this
u.f2()
if(u.d==null){x=u.c.b8(y.D).f.ga2t()
w=A.L(new A.a4(Date.now(),0,!1))
v=u.a.c
if(v==null)v=x.length===0||C.c.j(x,w)?w:C.c.gE(x)
u.d=v
u.EP()}},
EP(){var x=0,w=A.T(y.v),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$EP=A.O(function(d,e){if(d===1)return A.Q(e,w)
for(;;)switch(x){case 0:i=u.c.b8(y.D).f
h=++u.r
g=u.d
g.toString
t=i.a2s(g)
s=i.aqM(t)
r=i.bi0(t,s)
u.R(new B.c9J(u,r))
if(t.length===0){x=1
break}q=A.j("Steuer-{0}",[u.d])
p=new E.Ad(A.c([],y.F),A.E(y.w,y.e))
o=C.by.cB("\ufeff"+r)
p.D(0,E.dU5(A.j("{0}/Steuerliste-{1}.csv",[q,u.d]),o))
g=t.length,n=0
case 3:if(!(n<t.length)){x=5
break}m=t[n].a
l=s.h(0,m)
if(l==null){x=4
break}x=6
return A.D(A.Cg(m),$async$EP)
case 6:k=e
if(k!=null){m=new E.kx(A.j("{0}/Belege/{1}",[q,l]),420,C.e.a6(Date.now(),1000),0,!0)
m.ax=new E.nL(k)
m.at=new E.nL(k)
m.ay=k.length
p.D(0,m)}case 4:t.length===g||(0,A.p)(t),++n
x=3
break
case 5:j=new Uint8Array(A.e6(E.cTN().Bh(p)))
if(u.c!=null&&h===u.r)u.R(new B.c9K(u,j))
case 1:return A.R(v,w)}})
return A.S($async$EP,w)},
b2h(){var x,w=this,v=w.f
if(v==null)return
A.fs()
A.aV(2)
x=A.j("CashColumn-Steuer-{0}.zip",[w.d])
A.d2W(v,A.j("Steuerbelege sichern",C.d),x,"application/zip").dd(new B.c9L(w),y.c).jb(new B.c9M(w))},
aER(){A.bv()
A.aV(0)
A.Fy(new A.x0(this.e))
var x=this.c
x.toString
A.fL(x,A.j("Liste kopiert. F\xfcg sie in dein Steuerprogramm, Excel oder eine KI ein.",C.d))},
M(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.L(y.s).f,f=a0.L(y.D).f,e=y.e,d=A.bw(f.ga2t(),e)
d.D(0,A.L(new A.a4(Date.now(),0,!1)))
x=A.x(d,A.F(d).c)
C.c.cq(x,new B.c9P())
d=i.d
d.toString
w=f.a2s(d)
v=new A.n(w,new B.c9Q(),A.z(w).i("n<1>")).gt(0)
u=C.c.cf(w,0,new B.c9R(),e)
t=w.length===0
s=new B.c9O(a0,g)
e=y.u
d=A.c([],e)
for(r=x.length,q=g.r,p=g.f,o=0;o<x.length;x.length===r||(0,A.p)(x),++o){n=x[o]
m=new A.bq(20,20)
l=new A.cy(n===i.d?p:q.Z(0.4),1,C.ah,-1)
k=n===i.d
j=k?p:q
k=k?C.E:C.L
d.push(new A.ar(D.akA,new A.dW(A.cq(h,A.N(""+n,h,h,h,h,h,new A.a2(!0,j,h,h,h,h,16,k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h),C.A,h,h,new A.cS(h,h,new A.hn(l,l,l,l),new A.eH(m,m,m,m),h,h,C.au),h,h,h,h,D.ald,h,h,h),new B.c9S(i,n),26,1.03,h),h))}d=A.jU(A.aO(d,C.l,h,C.k,C.p),C.u,h,h,h,!1,C.bR)
if(t)r=A.j("In {0} gibt es noch keine steuerrelevanten Buchungen. Beim Buchen tippst du auf den Notizzettel und dann auf \u201e\xa7 Steuer\u201c.",[i.d])
else{r=w.length
m=A.r4(r,A.j("Buchung",C.d),A.j("Buchungen",C.d))
k=u>0?"+":""
k=A.j("Summe {0}",[A.ed(k+A.d9(u,h),h)])
k=A.B(k," ","\xa0")
r=A.j("{0} {1}, {2} mit Beleg \xb7 {3}",[r,m,v,A.B(k,"-\u20ac","-\u2060\u20ac")])}p=A.c([d,C.ed,A.N(r,h,h,h,h,h,A.P(h,h,p,h,h,h,h,h,h,h,h,16,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e)
d=!t
if(d)C.c.C(p,A.c([C.eC,A.N(A.j("Die Liste ist nach Datum und Uhrzeit sortiert, mit Notiz. Die Fotos hei\xdfen wie Datum und Buchung, z.\xa0B. 2026-03-14_15-32_Handwerker_45,00.jpg.",C.d),h,h,h,h,h,A.P(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e))
p.push(C.bQ)
p.push(A.N(A.j("Das Foto dient dir als Nachweis. Es ersetzt keine Pflicht, Originale aufzubewahren, falls du eine hast.",C.d),h,h,h,h,h,A.P(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h))
r=A.aC(p,C.aj,h,C.k,C.H)
if(t)q=A.j("Als ZIP sichern",C.d)
else q=i.f==null?A.j("Wird vorbereitet \u2026",C.d):A.j("Als ZIP sichern (Liste + Fotos)",C.d)
q=s.$3(D.bgo,q,!d||i.f==null?h:i.gb2g())
p=A.j("Liste kopieren",C.d)
return A.aC(A.c([new A.hd(r,28,D.alj,h),C.bQ,new A.hd(A.aC(A.c([q,C.mt,s.$3(C.GL,p,t?h:i.gaEQ())],e),C.l,h,C.k,C.H),28,C.a1,h)],e),C.bY,h,C.k,C.H)}}
var z=a.updateTypes(["~()","E5(M)"])
B.cLD.prototype={
$1(d){return new B.E5(this.a,null)},
$S:z+1}
B.c9J.prototype={
$0(){var x=this.a
x.e=this.b
x.f=null},
$S:1}
B.c9K.prototype={
$0(){return this.a.f=this.b},
$S:1}
B.c9L.prototype={
$1(d){var x
if(d!=null&&this.a.c!=null){x=this.a.c
x.toString
A.fL(x,A.j("Steuerbelege gesichert.",C.d))}},
$S:414}
B.c9M.prototype={
$1(d){var x=this.a.c
if(x!=null)A.fL(x,A.j("Speichern hat nicht geklappt.",C.d))},
$S:34}
B.c9P.prototype={
$2(d,e){return C.e.bw(e,d)},
$S:22}
B.c9Q.prototype={
$1(d){return d.z},
$S:16}
B.c9R.prototype={
$2(d,e){return d+e.b},
$S:106}
B.c9O.prototype={
$3(d,e,f){var x=null,w=A.eG(this.a),v=f==null,u=this.b,t=A.aF(d,v?u.r:u.f,x,x,x,x)
return new A.dW(new A.ae(x,w,A.aO(A.c([C.kV,t,C.ec,A.bm(A.N(e,x,x,x,x,x,A.P(x,x,v?u.r:u.f,x,x,x,x,x,x,x,x,17,x,x,C.E,x,x,!0,x,x,x,x,x,x,x,x),x,x),1,x)],y.u),C.l,x,C.k,C.p),x),f,26,1.03,x)},
$S:1144}
B.c9S.prototype={
$0(){var x=this.b,w=this.a
if(x===w.d)return
A.bv()
A.aV(0)
w.R(new B.c9N(w,x))
w.EP()},
$S:1}
B.c9N.prototype={
$0(){return this.a.d=this.b},
$S:1};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.a_8.prototype,"gb2g","b2h",0)
x(w,"gaEQ","aER",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.iZ,[B.cLD,B.c9L,B.c9M,B.c9Q,B.c9O])
w(B.E5,A.aj)
w(B.a_8,A.as)
x(A.nH,[B.c9J,B.c9K,B.c9S,B.c9N])
x(A.lK,[B.c9P,B.c9R])})()
A.wq(b.typeUniverse,JSON.parse('{"E5":{"aj":[],"k":[]},"a_8":{"as":["E5"]}}'))
var y={s:A.a6("pS"),F:A.a6("G<kx>"),u:A.a6("G<k>"),c:A.a6("cs"),D:A.a6("yv"),w:A.a6("i"),e:A.a6("l"),v:A.a6("~")};(function constants(){D.akA=new A.ai(0,0,8,0)
D.ald=new A.ai(16,8,16,8)
D.alj=new A.ai(18,20,18,16)
D.bgo=new A.a(983841,"MaterialIcons",!1)})()};
(a=>{a["KMh0Qp1J51C7xQ1T5Kqlz1KFI1Y="]=a.current})($__dart_deferred_initializers__);
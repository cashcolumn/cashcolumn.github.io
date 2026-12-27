((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
d8Z(d,e){var x=null
return A.h0(x,x,!0,x,x,new B.cHC(e),x,d,!0,!1,x,!0,!1,28,x,A.j("Steuerbelege exportieren",C.d),!0,y.v)},
cHC:function cHC(d){this.a=d},
DR:function DR(d,e){this.c=d
this.a=e},
ZG:function ZG(){var _=this
_.d=null
_.e=""
_.f=null
_.r=0
_.c=_.a=null},
c6d:function c6d(d,e){this.a=d
this.b=e},
c6e:function c6e(d,e){this.a=d
this.b=e},
c6f:function c6f(d){this.a=d},
c6g:function c6g(d){this.a=d},
c6j:function c6j(){},
c6k:function c6k(){},
c6l:function c6l(){},
c6i:function c6i(d,e){this.a=d
this.b=e},
c6m:function c6m(d,e){this.a=d
this.b=e},
c6h:function c6h(d,e){this.a=d
this.b=e}},D,E
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[47]
E=c[21]
B.DR.prototype={
ag(){return new B.ZG()}}
B.ZG.prototype={
di(){var x,w,v,u=this
u.f7()
if(u.d==null){x=u.c.b9(y.D).f.ga20()
w=A.N(new A.ac(Date.now(),0,!1))
v=u.a.c
if(v==null)v=x.length===0||C.c.j(x,w)?w:C.c.gE(x)
u.d=v
u.Ex()}},
Ex(){var x=0,w=A.U(y.v),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$Ex=A.Q(function(d,e){if(d===1)return A.R(e,w)
for(;;)switch(x){case 0:i=u.c.b9(y.D).f
h=++u.r
g=u.d
g.toString
t=i.a2_(g)
s=i.aq_(t)
r=i.bgG(t,s)
u.R(new B.c6d(u,r))
if(t.length===0){x=1
break}q=A.j("Steuer-{0}",[u.d])
p=new E.zX(A.c([],y.F),A.D(y.w,y.e))
o=C.bv.cE("\ufeff"+r)
p.D(0,E.dOd(A.j("{0}/Steuerliste-{1}.csv",[q,u.d]),o))
g=t.length,n=0
case 3:if(!(n<t.length)){x=5
break}m=t[n].a
l=s.h(0,m)
if(l==null){x=4
break}x=6
return A.E(A.C3(m),$async$Ex)
case 6:k=e
if(k!=null){m=new E.kr(A.j("{0}/Belege/{1}",[q,l]),420,C.e.a8(Date.now(),1000),0,!0)
m.ax=new E.nF(k)
m.at=new E.nF(k)
m.ay=k.length
p.D(0,m)}case 4:t.length===g||(0,A.q)(t),++n
x=3
break
case 5:j=new Uint8Array(A.e0(E.cPE().B3(p)))
if(u.c!=null&&h===u.r)u.R(new B.c6e(u,j))
case 1:return A.S(v,w)}})
return A.T($async$Ex,w)},
b0Z(){var x,w=this,v=w.f
if(v==null)return
A.fk()
A.aW(2)
x=A.j("CashColumn-Steuer-{0}.zip",[w.d])
A.cZy(v,A.j("Steuerbelege sichern",C.d),x,"application/zip").d7(new B.c6f(w),y.c).k9(new B.c6g(w))},
aDZ(){A.bA()
A.aW(0)
A.Fg(new A.wM(this.e))
var x=this.c
x.toString
A.fF(x,A.j("Liste kopiert. F\xfcg sie in dein Steuerprogramm, Excel oder eine KI ein.",C.d))},
K(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.L(y.s).f,f=a0.L(y.D).f,e=y.e,d=A.bu(f.ga20(),e)
d.D(0,A.N(new A.ac(Date.now(),0,!1)))
x=A.w(d,A.F(d).c)
C.c.cC(x,new B.c6j())
d=i.d
d.toString
w=f.a2_(d)
v=new A.n(w,new B.c6k(),A.y(w).i("n<1>")).gt(0)
u=C.c.cv(w,0,new B.c6l(),e)
t=w.length===0
s=new B.c6i(a0,g)
e=y.u
d=A.c([],e)
for(r=x.length,q=g.r,p=g.f,o=0;o<x.length;x.length===r||(0,A.q)(x),++o){n=x[o]
m=new A.bn(20,20)
l=new A.cv(n===i.d?p:q.Z(0.4),1,C.ah,-1)
k=n===i.d
j=k?p:q
k=k?C.F:C.K
d.push(new A.as(D.akm,new A.dR(A.cq(h,A.M(""+n,h,h,h,h,h,new A.a1(!0,j,h,h,h,h,16,k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h),C.A,h,h,new A.cK(h,h,new A.h2(l,l,l,l),new A.eK(m,m,m,m),h,h,C.as),h,h,h,h,D.akZ,h,h,h),new B.c6m(i,n),26,1.03,h),h))}d=A.js(A.aM(d,C.l,h,C.k,C.p),C.u,h,h,h,!1,C.bP)
if(t)r=A.j("In {0} gibt es noch keine steuerrelevanten Buchungen. Beim Buchen tippst du auf den Notizzettel und dann auf \u201e\xa7 Steuer\u201c.",[i.d])
else{r=w.length
m=A.qT(r,A.j("Buchung",C.d),A.j("Buchungen",C.d))
k=u>0?"+":""
k=A.j("Summe {0}",[A.ew(k+A.dp(u,h),h)])
k=A.C(k," ","\xa0")
r=A.j("{0} {1}, {2} mit Beleg \xb7 {3}",[r,m,v,A.C(k,"-\u20ac","-\u2060\u20ac")])}p=A.c([d,C.eC,A.M(r,h,h,h,h,h,A.P(h,h,p,h,h,h,h,h,h,h,h,16,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e)
d=!t
if(d)C.c.C(p,A.c([C.ed,A.M(A.j("Die Liste ist nach Datum und Uhrzeit sortiert, mit Notiz. Die Fotos hei\xdfen wie Datum und Buchung, z.\xa0B. 2026-03-14_15-32_Handwerker_45,00.jpg.",C.d),h,h,h,h,h,A.P(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e))
p.push(C.bG)
p.push(A.M(A.j("Das Foto dient dir als Nachweis. Es ersetzt keine Pflicht, Originale aufzubewahren, falls du eine hast.",C.d),h,h,h,h,h,A.P(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h))
r=A.aD(p,C.an,h,C.k,C.H)
if(t)q=A.j("Als ZIP sichern",C.d)
else q=i.f==null?A.j("Wird vorbereitet \u2026",C.d):A.j("Als ZIP sichern (Liste + Fotos)",C.d)
q=s.$3(D.bgb,q,!d||i.f==null?h:i.gb0Y())
p=A.j("Liste kopieren",C.d)
return A.aD(A.c([new A.hQ(r,28,D.al5,h),C.bG,new A.hQ(A.aD(A.c([q,C.mq,s.$3(C.Gn,p,t?h:i.gaDY())],e),C.l,h,C.k,C.H),28,C.a2,h)],e),C.c2,h,C.k,C.H)}}
var z=a.updateTypes(["~()","DR(L)"])
B.cHC.prototype={
$1(d){return new B.DR(this.a,null)},
$S:z+1}
B.c6d.prototype={
$0(){var x=this.a
x.e=this.b
x.f=null},
$S:1}
B.c6e.prototype={
$0(){return this.a.f=this.b},
$S:1}
B.c6f.prototype={
$1(d){var x
if(d!=null&&this.a.c!=null){x=this.a.c
x.toString
A.fF(x,A.j("Steuerbelege gesichert.",C.d))}},
$S:402}
B.c6g.prototype={
$1(d){var x=this.a.c
if(x!=null)A.fF(x,A.j("Speichern hat nicht geklappt.",C.d))},
$S:40}
B.c6j.prototype={
$2(d,e){return C.e.bL(e,d)},
$S:21}
B.c6k.prototype={
$1(d){return d.z},
$S:24}
B.c6l.prototype={
$2(d,e){return d+e.b},
$S:105}
B.c6i.prototype={
$3(d,e,f){var x=null,w=A.eu(this.a),v=f==null,u=this.b,t=A.aF(d,v?u.r:u.f,x,x,x,x)
return new A.dR(new A.af(x,w,A.aM(A.c([C.f1,t,C.d1,A.bj(A.M(e,x,x,x,x,x,A.P(x,x,v?u.r:u.f,x,x,x,x,x,x,x,x,17,x,x,C.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),1,x)],y.u),C.l,x,C.k,C.p),x),f,26,1.03,x)},
$S:1108}
B.c6m.prototype={
$0(){var x=this.b,w=this.a
if(x===w.d)return
A.bA()
A.aW(0)
w.R(new B.c6h(w,x))
w.Ex()},
$S:1}
B.c6h.prototype={
$0(){return this.a.d=this.b},
$S:1};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.ZG.prototype,"gb0Y","b0Z",0)
x(w,"gaDY","aDZ",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.iR,[B.cHC,B.c6f,B.c6g,B.c6k,B.c6i])
w(B.DR,A.ai)
w(B.ZG,A.aq)
x(A.nB,[B.c6d,B.c6e,B.c6m,B.c6h])
x(A.lF,[B.c6j,B.c6l])})()
A.wd(b.typeUniverse,JSON.parse('{"DR":{"ai":[],"k":[]},"ZG":{"aq":["DR"]}}'))
var y={s:A.a4("pN"),F:A.a4("G<kr>"),u:A.a4("G<k>"),c:A.a4("cp"),D:A.a4("Cy"),w:A.a4("i"),e:A.a4("l"),v:A.a4("~")};(function constants(){D.akm=new A.ah(0,0,8,0)
D.akZ=new A.ah(16,8,16,8)
D.al5=new A.ah(18,20,18,16)
D.bgb=new A.a(983841,"MaterialIcons",!1)})()};
(a=>{a["ErxbxLhGBYOZVWTyf4vjlNrFJJE="]=a.current})($__dart_deferred_initializers__);
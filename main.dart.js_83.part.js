((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
dgt(d,e){var x=null
return A.fr(x,x,!0,x,x,new B.cO2(e),x,d,!0,!1,x,!0,!1,28,x,A.j("Steuerbelege exportieren",C.d),!0,y.v)},
cO2:function cO2(d){this.a=d},
Em:function Em(d,e){this.c=d
this.a=e},
a_y:function a_y(){var _=this
_.d=null
_.e=""
_.f=null
_.r=0
_.c=_.a=null},
cbN:function cbN(d,e){this.a=d
this.b=e},
cbO:function cbO(d,e){this.a=d
this.b=e},
cbP:function cbP(d){this.a=d},
cbQ:function cbQ(d){this.a=d},
cbT:function cbT(){},
cbU:function cbU(){},
cbV:function cbV(){},
cbS:function cbS(d,e){this.a=d
this.b=e},
cbW:function cbW(d,e){this.a=d
this.b=e},
cbR:function cbR(d,e){this.a=d
this.b=e}},D,E
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[47]
E=c[21]
B.Em.prototype={
ag(){return new B.a_y()}}
B.a_y.prototype={
di(){var x,w,v,u=this
u.f7()
if(u.d==null){x=u.c.aZ(y.D).f.ga2S()
w=A.K(new A.a_(Date.now(),0,!1))
v=u.a.c
if(v==null)v=x.length===0||C.c.j(x,w)?w:C.c.gE(x)
u.d=v
u.F1()}},
F1(){var x=0,w=A.T(y.v),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$F1=A.P(function(d,e){if(d===1)return A.Q(e,w)
for(;;)switch(x){case 0:i=u.c.aZ(y.D).f
h=++u.r
g=u.d
g.toString
t=i.a2R(g)
s=i.arn(t)
r=i.bj_(t,s)
u.P(new B.cbN(u,r))
if(t.length===0){x=1
break}q=A.j("Steuer-{0}",[u.d])
p=new E.Ao(A.c([],y.F),A.D(y.w,y.e))
o=C.bB.cC("\ufeff"+r)
p.D(0,E.dX4(A.j("{0}/Steuerliste-{1}.csv",[q,u.d]),o))
g=t.length,n=0
case 3:if(!(n<t.length)){x=5
break}m=t[n].a
l=s.h(0,m)
if(l==null){x=4
break}x=6
return A.C(A.Ct(m),$async$F1)
case 6:k=e
if(k!=null){m=new E.ky(A.j("{0}/Belege/{1}",[q,l]),420,C.e.a6(Date.now(),1000),0,!0)
m.ax=new E.nN(k)
m.at=new E.nN(k)
m.ay=k.length
p.D(0,m)}case 4:t.length===g||(0,A.o)(t),++n
x=3
break
case 5:j=new Uint8Array(A.ea(E.cWr().Bo(p)))
if(u.c!=null&&h===u.r)u.P(new B.cbO(u,j))
case 1:return A.R(v,w)}})
return A.S($async$F1,w)},
b3c(){var x,w=this,v=w.f
if(v==null)return
A.fc()
A.aR(2)
x=A.j("CashColumn-Steuer-{0}.zip",[w.d])
A.d5J(v,A.j("Steuerbelege sichern",C.d),x,"application/zip").dc(new B.cbP(w),y.c).ja(new B.cbQ(w))},
aFv(){A.bl()
A.aR(0)
A.FP(new A.xd(this.e))
var x=this.c
x.toString
A.fL(x,A.j("Liste kopiert. F\xfcg sie in dein Steuerprogramm, Excel oder eine KI ein.",C.d))},
L(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.K(y.s).f,f=a0.K(y.D).f,e=y.e,d=A.bw(f.ga2S(),e)
d.D(0,A.K(new A.a_(Date.now(),0,!1)))
x=A.x(d,A.F(d).c)
C.c.ck(x,new B.cbT())
d=i.d
d.toString
w=f.a2R(d)
v=new A.n(w,new B.cbU(),A.z(w).i("n<1>")).gt(0)
u=C.c.cb(w,0,new B.cbV(),e)
t=w.length===0
s=new B.cbS(a0,g)
e=y.u
d=A.c([],e)
for(r=x.length,q=g.r,p=g.f,o=0;o<x.length;x.length===r||(0,A.o)(x),++o){n=x[o]
m=new A.bs(20,20)
l=new A.cD(n===i.d?p:q.Z(0.4),1,C.ai,-1)
k=n===i.d
j=k?p:q
k=k?C.D:C.K
d.push(new A.an(D.akT,new A.e_(A.cq(h,A.N(""+n,h,h,h,h,h,new A.a4(!0,j,h,h,h,h,16,k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h),C.B,h,h,new A.cU(h,h,new A.hP(l,l,l,l),new A.eH(m,m,m,m),h,h,C.av),h,h,h,h,D.alw,h,h,h),new B.cbW(i,n),26,1.03,h),h))}d=A.jh(A.aO(d,C.l,h,C.k,C.p),C.u,h,h,h,!1,C.bT)
if(t)r=A.j("In {0} gibt es noch keine steuerrelevanten Buchungen. Beim Buchen tippst du auf den Notizzettel und dann auf \u201e\xa7 Steuer\u201c.",[i.d])
else{r=w.length
m=A.pI(r,A.j("Buchung",C.d),A.j("Buchungen",C.d))
k=u>0?"+":""
k=A.j("Summe {0}",[A.dQ(k+A.d_(u,h),h)])
k=A.B(k," ","\xa0")
r=A.j("{0} {1}, {2} mit Beleg \xb7 {3}",[r,m,v,A.B(k,"-\u20ac","-\u2060\u20ac")])}p=A.c([d,C.ed,A.N(r,h,h,h,h,h,A.O(h,h,p,h,h,h,h,h,h,h,h,16,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e)
d=!t
if(d)C.c.C(p,A.c([C.eD,A.N(A.j("Die Liste ist nach Datum und Uhrzeit sortiert, mit Notiz. Die Fotos hei\xdfen wie Datum und Buchung, z.\xa0B. 2026-03-14_15-32_Handwerker_45,00.jpg.",C.d),h,h,h,h,h,A.O(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e))
p.push(C.bR)
p.push(A.N(A.j("Das Foto dient dir als Nachweis. Es ersetzt keine Pflicht, Originale aufzubewahren, falls du eine hast.",C.d),h,h,h,h,h,A.O(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h))
r=A.aB(p,C.aj,h,C.k,C.G)
if(t)q=A.j("Als ZIP sichern",C.d)
else q=i.f==null?A.j("Wird vorbereitet \u2026",C.d):A.j("Als ZIP sichern (Liste + Fotos)",C.d)
q=s.$3(D.bgJ,q,!d||i.f==null?h:i.gb3b())
p=A.j("Liste kopieren",C.d)
return A.aB(A.c([new A.hq(r,28,D.alC,h),C.bR,new A.hq(A.aB(A.c([q,C.my,s.$3(C.GV,p,t?h:i.gaFu())],e),C.l,h,C.k,C.G),28,C.a0,h)],e),C.c6,h,C.k,C.G)}}
var z=a.updateTypes(["~()","Em(M)"])
B.cO2.prototype={
$1(d){return new B.Em(this.a,null)},
$S:z+1}
B.cbN.prototype={
$0(){var x=this.a
x.e=this.b
x.f=null},
$S:1}
B.cbO.prototype={
$0(){return this.a.f=this.b},
$S:1}
B.cbP.prototype={
$1(d){var x
if(d!=null&&this.a.c!=null){x=this.a.c
x.toString
A.fL(x,A.j("Steuerbelege gesichert.",C.d))}},
$S:419}
B.cbQ.prototype={
$1(d){var x=this.a.c
if(x!=null)A.fL(x,A.j("Speichern hat nicht geklappt.",C.d))},
$S:34}
B.cbT.prototype={
$2(d,e){return C.e.bq(e,d)},
$S:23}
B.cbU.prototype={
$1(d){return d.z},
$S:16}
B.cbV.prototype={
$2(d,e){return d+e.b},
$S:107}
B.cbS.prototype={
$3(d,e,f){var x=null,w=A.e1(this.a),v=f==null,u=this.b,t=A.aF(d,v?u.r:u.f,x,x,x,x)
return new A.e_(new A.ae(x,w,A.aO(A.c([C.l0,t,C.ec,A.bm(A.N(e,x,x,x,x,x,A.O(x,x,v?u.r:u.f,x,x,x,x,x,x,x,x,17,x,x,C.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),1,x)],y.u),C.l,x,C.k,C.p),x),f,26,1.03,x)},
$S:1164}
B.cbW.prototype={
$0(){var x=this.b,w=this.a
if(x===w.d)return
A.bl()
A.aR(0)
w.P(new B.cbR(w,x))
w.F1()},
$S:1}
B.cbR.prototype={
$0(){return this.a.d=this.b},
$S:1};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.a_y.prototype,"gb3b","b3c",0)
x(w,"gaFu","aFv",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.j2,[B.cO2,B.cbP,B.cbQ,B.cbU,B.cbS])
w(B.Em,A.aj)
w(B.a_y,A.aq)
x(A.nJ,[B.cbN,B.cbO,B.cbW,B.cbR])
x(A.lQ,[B.cbT,B.cbV])})()
A.wA(b.typeUniverse,JSON.parse('{"Em":{"aj":[],"l":[]},"a_y":{"aq":["Em"]}}'))
var y={s:A.a6("q_"),F:A.a6("G<ky>"),u:A.a6("G<l>"),c:A.a6("ct"),D:A.a6("yG"),w:A.a6("i"),e:A.a6("k"),v:A.a6("~")};(function constants(){D.akT=new A.ai(0,0,8,0)
D.alw=new A.ai(16,8,16,8)
D.alC=new A.ai(18,20,18,16)
D.bgJ=new A.a(983841,"MaterialIcons",!1)})()};
(a=>{a["qAugkgwmAhA504Ypgx1+w24xJxQ="]=a.current})($__dart_deferred_initializers__);
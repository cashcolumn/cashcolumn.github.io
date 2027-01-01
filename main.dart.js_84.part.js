((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,C={
dkV(d,e){var x=null
return A.ff(x,x,!0,x,x,new C.cS1(e),x,d,!0,!1,x,!0,!1,28,x,A.i("Steuerbelege exportieren",B.d),!0,y.v)},
cS1:function cS1(d){this.a=d},
EI:function EI(d,e){this.c=d
this.a=e},
a0c:function a0c(){var _=this
_.d=null
_.e=""
_.f=null
_.w=_.r=0
_.c=_.a=null},
cfi:function cfi(d,e){this.a=d
this.b=e},
cfj:function cfj(d,e,f){this.a=d
this.b=e
this.c=f},
cfk:function cfk(d){this.a=d},
cfl:function cfl(d){this.a=d},
cfo:function cfo(){},
cfp:function cfp(){},
cfq:function cfq(){},
cfn:function cfn(d,e){this.a=d
this.b=e},
cfr:function cfr(d,e){this.a=d
this.b=e},
cfm:function cfm(d,e){this.a=d
this.b=e}},D,E
A=c[0]
B=c[2]
C=a.updateHolder(c[4],C)
D=c[47]
E=c[21]
C.EI.prototype={
aj(){return new C.a0c()}}
C.a0c.prototype={
dn(){var x,w,v,u=this
u.f6()
if(u.d==null){x=u.c.b_(y.D).f.ga3H()
w=A.J(new A.a_(Date.now(),0,!1))
v=u.a.c
if(v==null)v=x.length===0||B.b.j(x,w)?w:B.b.gE(x)
u.d=v
u.FA()}},
FA(){return this.aZk()},
aZk(){var x=0,w=A.S(y.v),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$FA=A.O(function(d,e){if(d===1)return A.P(e,w)
for(;;)switch(x){case 0:i={}
h=u.c.b_(y.D).f
g=++u.w
f=u.d
f.toString
t=h.a3G(f)
s=h.asS(t)
r=h.blr(t,s)
u.O(new C.cfi(u,r))
if(t.length===0){x=1
break}q=A.i("Steuer-{0}",[u.d])
p=new E.AF(A.d([],y.F),A.D(y.w,y.e))
o=B.bd.cD("\ufeff"+r)
p.D(0,E.e0r(A.i("{0}/Steuerliste-{1}.csv",[q,u.d]),o))
i.a=0
f=t.length,n=0
case 3:if(!(n<t.length)){x=5
break}m=t[n].a
l=s.h(0,m)
if(l==null){x=4
break}x=6
return A.B(A.yG(m),$async$FA)
case 6:k=e
if(k!=null){m=new E.kJ(A.i("{0}/Belege/{1}",[q,l]),420,B.e.a5(Date.now(),1000),0,!0)
m.ax=new E.nW(k)
m.at=new E.nW(k)
m.ay=k.length
p.D(0,m)}else ++i.a
case 4:t.length===f||(0,A.p)(t),++n
x=3
break
case 5:j=new Uint8Array(A.ec(E.d_E().BR(p)))
if(u.c!=null&&g===u.w)u.O(new C.cfj(i,u,j))
case 1:return A.Q(v,w)}})
return A.R($async$FA,w)},
b5l(){var x,w=this,v=w.f
if(v==null)return
A.f1()
A.aL(2)
x=A.i("CashColumn-Steuer-{0}.zip",[w.d])
A.cYf(v,A.i("Steuerbelege sichern",B.d),x,"application/zip").d9(new C.cfk(w),y.c).j3(new C.cfl(w))},
aHb(){A.b7()
A.aL(0)
A.G9(new A.xs(this.e))
var x=this.c
x.toString
A.fB(x,A.i("Liste kopiert. F\xfcg sie in dein Steuerprogramm, Excel oder eine KI ein.",B.d),100,null)},
L(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.J(y.s).f,f=a0.J(y.D).f,e=y.e,d=A.bv(f.ga3H(),e)
d.D(0,A.J(new A.a_(Date.now(),0,!1)))
x=A.x(d,A.G(d).c)
B.b.cf(x,new C.cfo())
d=i.d
d.toString
w=f.a3G(d)
v=new A.o(w,new C.cfp(),A.A(w).i("o<1>")).gt(0)
u=B.b.cd(w,0,new C.cfq(),e)
t=w.length===0
s=new C.cfn(a0,g)
e=y.u
d=A.d([],e)
for(r=x.length,q=g.r,p=g.f,o=0;o<x.length;x.length===r||(0,A.p)(x),++o){n=x[o]
m=new A.bt(20,20)
l=new A.cN(n===i.d?p:q.W(0.4),1,B.aj,-1)
k=n===i.d
j=k?p:q
k=k?B.C:B.Q
d.push(new A.an(D.anL,new A.e0(A.co(h,A.M(""+n,h,h,h,h,h,new A.a6(!0,j,h,h,h,h,16,k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h),B.B,h,h,new A.cZ(h,h,new A.hT(l,l,l,l),new A.eN(m,m,m,m),h,h,B.aw),h,h,h,h,D.aop,h,h,h),new C.cfr(i,n),h,26,1.03,h),h))}d=A.jj(A.aP(d,B.l,h,B.k,B.o,h),B.u,h,h,h,!1,B.bT)
if(t)r=A.i("In {0} gibt es noch keine steuerrelevanten Buchungen. Beim Buchen tippst du auf den Notizzettel und dann auf \u201e\xa7 Steuer\u201c.",[i.d])
else{r=w.length
m=A.nE(r,A.i("Buchung",B.d),A.i("Buchungen",B.d))
k=u>0?"+":""
k=A.i("Summe {0}",[A.dh(k+A.cA(u,h),h)])
k=A.C(k," ","\xa0")
r=A.i("{0} {1}, {2} mit Beleg \xb7 {3}",[r,m,v,A.C(k,"-\u20ac","-\u2060\u20ac")])}p=A.d([d,B.eg,A.M(r,h,h,h,h,h,A.N(h,h,p,h,h,h,h,h,h,h,h,16,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e)
d=i.r
if(d>0)B.b.C(p,A.d([B.eD,A.M(A.i("Fehlende Fotos: {0}",[d]),h,h,h,h,h,A.N(h,h,g.go,h,h,h,h,h,h,h,h,16,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e))
d=!t
if(d)B.b.C(p,A.d([B.eD,A.M(A.i("Die Liste ist nach Datum und Uhrzeit sortiert, mit Notiz. Die Fotos hei\xdfen wie Datum und Buchung, z.\xa0B. 2026-03-14_15-32_Handwerker_45,00.jpg.",B.d),h,h,h,h,h,A.N(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e))
p.push(B.bL)
p.push(A.M(A.i("Das Foto dient dir als Nachweis. Es ersetzt keine Pflicht, Originale aufzubewahren, falls du eine hast.",B.d),h,h,h,h,h,A.N(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h))
r=A.aB(p,B.ak,h,B.k,B.J)
if(t)q=A.i("Als ZIP sichern",B.d)
else q=i.f==null?A.i("Wird vorbereitet \u2026",B.d):A.i("Als ZIP sichern (Liste + Fotos)",B.d)
q=s.$3(D.bjF,q,!d||i.f==null?h:i.gb5k())
p=A.i("Liste kopieren",B.d)
return A.aB(A.d([new A.fU(r,28,D.aov,h),B.bL,new A.fU(A.aB(A.d([q,B.mC,s.$3(B.Hu,p,t?h:i.gaHa())],e),B.l,h,B.k,B.J),28,B.a0,h)],e),B.c1,h,B.k,B.J)}}
var z=a.updateTypes(["~()","EI(T)"])
C.cS1.prototype={
$1(d){return new C.EI(this.a,null)},
$S:z+1}
C.cfi.prototype={
$0(){var x=this.a
x.e=this.b
x.f=null
x.r=0},
$S:1}
C.cfj.prototype={
$0(){var x=this.b
x.f=this.c
x.r=this.a.a},
$S:1}
C.cfk.prototype={
$1(d){var x
if(d!=null&&this.a.c!=null){x=this.a.c
x.toString
A.fB(x,A.i("Steuerbelege gesichert.",B.d),100,null)}},
$S:210}
C.cfl.prototype={
$1(d){var x=this.a.c
if(x!=null)A.fB(x,A.i("Speichern hat nicht geklappt.",B.d),100,null)},
$S:33}
C.cfo.prototype={
$2(d,e){return B.e.bk(e,d)},
$S:20}
C.cfp.prototype={
$1(d){return d.z},
$S:16}
C.cfq.prototype={
$2(d,e){return d+e.b},
$S:117}
C.cfn.prototype={
$3(d,e,f){var x=null,w=A.e7(this.a),v=f==null,u=this.b,t=A.aG(d,v?u.r:u.f,x,x,x,x)
return new A.e0(new A.ac(x,w,A.aP(A.d([B.l4,t,B.dE,A.bm(A.M(e,x,x,x,x,x,A.N(x,x,v?u.r:u.f,x,x,x,x,x,x,x,x,17,x,x,B.C,x,x,!0,x,x,x,x,x,x,x,x),x,x),1,x)],y.u),B.l,x,B.k,B.o,x),x),f,x,26,1.03,x)},
$S:1192}
C.cfr.prototype={
$0(){var x=this.b,w=this.a
if(x===w.d)return
A.b7()
A.aL(0)
w.O(new C.cfm(w,x))
w.FA()},
$S:1}
C.cfm.prototype={
$0(){return this.a.d=this.b},
$S:1};(function installTearOffs(){var x=a._instance_0u
var w
x(w=C.a0c.prototype,"gb5k","b5l",0)
x(w,"gaHa","aHb",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.j6,[C.cS1,C.cfk,C.cfl,C.cfp,C.cfn])
w(C.EI,A.al)
w(C.a0c,A.as)
x(A.nR,[C.cfi,C.cfj,C.cfr,C.cfm])
x(A.lU,[C.cfo,C.cfq])})()
A.wO(b.typeUniverse,JSON.parse('{"EI":{"al":[],"l":[]},"a0c":{"as":["EI"]}}'))
var y={s:A.a4("q8"),F:A.a4("F<kJ>"),u:A.a4("F<l>"),c:A.a4("cC"),D:A.a4("yZ"),w:A.a4("j"),e:A.a4("k"),v:A.a4("~")};(function constants(){D.anL=new A.ai(0,0,8,0)
D.aop=new A.ai(16,8,16,8)
D.aov=new A.ai(18,20,18,16)
D.bjF=new A.a(983841,"MaterialIcons",!1)})()};
(a=>{a["DwMyegK0p+/DaGufYeiI5PKA+Ng="]=a.current})($__dart_deferred_initializers__);
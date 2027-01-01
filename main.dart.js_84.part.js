((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
djE(d,e){var x=null
return A.f9(x,x,!0,x,x,new B.cQS(e),x,d,!0,!1,x,!0,!1,28,x,A.i("Steuerbelege exportieren",C.d),!0,y.v)},
cQS:function cQS(d){this.a=d},
EE:function EE(d,e){this.c=d
this.a=e},
a_X:function a_X(){var _=this
_.d=null
_.e=""
_.f=null
_.r=0
_.c=_.a=null},
cel:function cel(d,e){this.a=d
this.b=e},
cem:function cem(d,e){this.a=d
this.b=e},
cen:function cen(d){this.a=d},
ceo:function ceo(d){this.a=d},
cer:function cer(){},
ces:function ces(){},
cet:function cet(){},
ceq:function ceq(d,e){this.a=d
this.b=e},
ceu:function ceu(d,e){this.a=d
this.b=e},
cep:function cep(d,e){this.a=d
this.b=e}},D,E
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[47]
E=c[21]
B.EE.prototype={
ah(){return new B.a_X()}}
B.a_X.prototype={
dk(){var x,w,v,u=this
u.f4()
if(u.d==null){x=u.c.aZ(y.D).f.ga3r()
w=A.J(new A.Z(Date.now(),0,!1))
v=u.a.c
if(v==null)v=x.length===0||C.b.j(x,w)?w:C.b.gE(x)
u.d=v
u.Fl()}},
Fl(){var x=0,w=A.U(y.v),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$Fl=A.P(function(d,e){if(d===1)return A.R(e,w)
for(;;)switch(x){case 0:i=u.c.aZ(y.D).f
h=++u.r
g=u.d
g.toString
t=i.a3q(g)
s=i.asu(t)
r=i.bkO(t,s)
u.O(new B.cel(u,r))
if(t.length===0){x=1
break}q=A.i("Steuer-{0}",[u.d])
p=new E.AC(A.c([],y.F),A.D(y.w,y.e))
o=C.bc.cC("\ufeff"+r)
p.D(0,E.e_b(A.i("{0}/Steuerliste-{1}.csv",[q,u.d]),o))
g=t.length,n=0
case 3:if(!(n<t.length)){x=5
break}m=t[n].a
l=s.h(0,m)
if(l==null){x=4
break}x=6
return A.C(A.CF(m),$async$Fl)
case 6:k=e
if(k!=null){m=new E.kH(A.i("{0}/Belege/{1}",[q,l]),420,C.e.a3(Date.now(),1000),0,!0)
m.ax=new E.nU(k)
m.at=new E.nU(k)
m.ay=k.length
p.D(0,m)}case 4:t.length===g||(0,A.o)(t),++n
x=3
break
case 5:j=new Uint8Array(A.ea(E.cZq().BB(p)))
if(u.c!=null&&h===u.r)u.O(new B.cem(u,j))
case 1:return A.S(v,w)}})
return A.T($async$Fl,w)},
b4O(){var x,w=this,v=w.f
if(v==null)return
A.eY()
A.aK(2)
x=A.i("CashColumn-Steuer-{0}.zip",[w.d])
A.d8I(v,A.i("Steuerbelege sichern",C.d),x,"application/zip").dc(new B.cen(w),y.c).jg(new B.ceo(w))},
aGK(){A.b3()
A.aK(0)
A.G4(new A.xn(this.e))
var x=this.c
x.toString
A.fG(x,A.i("Liste kopiert. F\xfcg sie in dein Steuerprogramm, Excel oder eine KI ein.",C.d),100,null)},
L(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.K(y.s).f,f=a0.K(y.D).f,e=y.e,d=A.br(f.ga3r(),e)
d.D(0,A.J(new A.Z(Date.now(),0,!1)))
x=A.x(d,A.G(d).c)
C.b.cd(x,new B.cer())
d=i.d
d.toString
w=f.a3q(d)
v=new A.n(w,new B.ces(),A.z(w).i("n<1>")).gt(0)
u=C.b.cb(w,0,new B.cet(),e)
t=w.length===0
s=new B.ceq(a0,g)
e=y.u
d=A.c([],e)
for(r=x.length,q=g.r,p=g.f,o=0;o<x.length;x.length===r||(0,A.o)(x),++o){n=x[o]
m=new A.bu(20,20)
l=new A.cL(n===i.d?p:q.Z(0.4),1,C.ai,-1)
k=n===i.d
j=k?p:q
k=k?C.D:C.L
d.push(new A.al(D.akZ,new A.e_(A.cm(h,A.M(""+n,h,h,h,h,h,new A.a6(!0,j,h,h,h,h,16,k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h),C.B,h,h,new A.cY(h,h,new A.hR(l,l,l,l),new A.eK(m,m,m,m),h,h,C.av),h,h,h,h,D.alD,h,h,h),new B.ceu(i,n),h,26,1.03,h),h))}d=A.ji(A.aO(d,C.l,h,C.k,C.n,h),C.u,h,h,h,!1,C.bS)
if(t)r=A.i("In {0} gibt es noch keine steuerrelevanten Buchungen. Beim Buchen tippst du auf den Notizzettel und dann auf \u201e\xa7 Steuer\u201c.",[i.d])
else{r=w.length
m=A.nC(r,A.i("Buchung",C.d),A.i("Buchungen",C.d))
k=u>0?"+":""
k=A.i("Summe {0}",[A.dq(k+A.cD(u,h),h)])
k=A.B(k," ","\xa0")
r=A.i("{0} {1}, {2} mit Beleg \xb7 {3}",[r,m,v,A.B(k,"-\u20ac","-\u2060\u20ac")])}p=A.c([d,C.ee,A.M(r,h,h,h,h,h,A.O(h,h,p,h,h,h,h,h,h,h,h,16,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e)
d=!t
if(d)C.b.C(p,A.c([C.f5,A.M(A.i("Die Liste ist nach Datum und Uhrzeit sortiert, mit Notiz. Die Fotos hei\xdfen wie Datum und Buchung, z.\xa0B. 2026-03-14_15-32_Handwerker_45,00.jpg.",C.d),h,h,h,h,h,A.O(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e))
p.push(C.bL)
p.push(A.M(A.i("Das Foto dient dir als Nachweis. Es ersetzt keine Pflicht, Originale aufzubewahren, falls du eine hast.",C.d),h,h,h,h,h,A.O(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h))
r=A.aA(p,C.aj,h,C.k,C.G)
if(t)q=A.i("Als ZIP sichern",C.d)
else q=i.f==null?A.i("Wird vorbereitet \u2026",C.d):A.i("Als ZIP sichern (Liste + Fotos)",C.d)
q=s.$3(D.bgS,q,!d||i.f==null?h:i.gb4N())
p=A.i("Liste kopieren",C.d)
return A.aA(A.c([new A.fR(r,28,D.alJ,h),C.bL,new A.fR(A.aA(A.c([q,C.mA,s.$3(C.GZ,p,t?h:i.gaGJ())],e),C.l,h,C.k,C.G),28,C.a_,h)],e),C.c_,h,C.k,C.G)}}
var z=a.updateTypes(["~()","EE(N)"])
B.cQS.prototype={
$1(d){return new B.EE(this.a,null)},
$S:z+1}
B.cel.prototype={
$0(){var x=this.a
x.e=this.b
x.f=null},
$S:1}
B.cem.prototype={
$0(){return this.a.f=this.b},
$S:1}
B.cen.prototype={
$1(d){var x
if(d!=null&&this.a.c!=null){x=this.a.c
x.toString
A.fG(x,A.i("Steuerbelege gesichert.",C.d),100,null)}},
$S:433}
B.ceo.prototype={
$1(d){var x=this.a.c
if(x!=null)A.fG(x,A.i("Speichern hat nicht geklappt.",C.d),100,null)},
$S:33}
B.cer.prototype={
$2(d,e){return C.e.bi(e,d)},
$S:20}
B.ces.prototype={
$1(d){return d.z},
$S:16}
B.cet.prototype={
$2(d,e){return d+e.b},
$S:111}
B.ceq.prototype={
$3(d,e,f){var x=null,w=A.e5(this.a),v=f==null,u=this.b,t=A.aF(d,v?u.r:u.f,x,x,x,x)
return new A.e_(new A.ac(x,w,A.aO(A.c([C.l2,t,C.dD,A.bi(A.M(e,x,x,x,x,x,A.O(x,x,v?u.r:u.f,x,x,x,x,x,x,x,x,17,x,x,C.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),1,x)],y.u),C.l,x,C.k,C.n,x),x),f,x,26,1.03,x)},
$S:1186}
B.ceu.prototype={
$0(){var x=this.b,w=this.a
if(x===w.d)return
A.b3()
A.aK(0)
w.O(new B.cep(w,x))
w.Fl()},
$S:1}
B.cep.prototype={
$0(){return this.a.d=this.b},
$S:1};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.a_X.prototype,"gb4N","b4O",0)
x(w,"gaGJ","aGK",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.j4,[B.cQS,B.cen,B.ceo,B.ces,B.ceq])
w(B.EE,A.ak)
w(B.a_X,A.ar)
x(A.nQ,[B.cel,B.cem,B.ceu,B.cep])
x(A.lT,[B.cer,B.cet])})()
A.wL(b.typeUniverse,JSON.parse('{"EE":{"ak":[],"l":[]},"a_X":{"ar":["EE"]}}'))
var y={s:A.a5("q7"),F:A.a5("F<kH>"),u:A.a5("F<l>"),c:A.a5("cz"),D:A.a5("yT"),w:A.a5("j"),e:A.a5("k"),v:A.a5("~")};(function constants(){D.akZ=new A.ai(0,0,8,0)
D.alD=new A.ai(16,8,16,8)
D.alJ=new A.ai(18,20,18,16)
D.bgS=new A.a(983841,"MaterialIcons",!1)})()};
(a=>{a["ad/hI5Qz6iK3u+hCGfks6I8h53w="]=a.current})($__dart_deferred_initializers__);
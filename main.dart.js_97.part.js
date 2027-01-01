((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,E,H,K,G,D,L,F,I,M,A={
LM(d){var w
switch(d){case"premier":w=1
break
case"dernier jour":w=31
break
default:w=B.aZ(B.C(d,"_",""),null)
break}return w!=null&&w>=1&&w<=31?w:null},
pO(d,e,f){var w=B.aa(B.ah(d,e+1,0,0,0,0,0))
return B.ah(d,e,f>w?w:f,0,0,0,0)},
dhP(d,e){var w=A.pO(B.J(d),B.U(d),e)
return w.dD(d)?A.pO(B.J(d),B.U(d)+1,e):w},
djt(d,e){var w,v,u,t=B.b("(?<![^ ])(?:"+(y.d+$.cWI()+"(?: (?:de )?(20\\d\\d))?|(20\\d\\d))")+")(?![^ ])",!0,!1,!1).q(d)
if(t==null)return null
w=t.b
v=w[3]
if(v!=null){w=v
w.toString
return B.ah(B.aq(w,null),12,31,0,0,0,0)}v=C.kz.h(0,w[1])
v.toString
w=w[2]
u=B.aZ(w==null?"":w,null)
if(u==null)u=v<B.U(e)?B.J(e)+1:B.J(e)
return B.ah(u,v+1,0,0,0,0,0)},
el9(d,e){var w,v,u,t,s=B.ah(B.J(e),B.U(e),B.aa(e),0,0,0,0)
A.ehq(d,s)
w=new A.cFj(s)
v=new A.cFH()
u=new A.cFG(d)
u.$2("a (?:demain|plus tard|bientot|tout a heure)",new A.cFk())
u.$2("(?:de |depuis )?avant_hier(?: (?:matin|midi|soir|apres_midi|a midi|au soir|en fin de journee|dans la (?:matinee|soiree|journee|nuit)|en (?:soiree|matinee|journee)))?",new A.cFl(v))
u.$2("(?:de |depuis )?hier(?: (?:matin|midi|soir|apres_midi|a midi|au soir|en fin de journee|dans la (?:matinee|soiree|journee|nuit)|en (?:soiree|matinee|journee)))?|la veille",new A.cFm(v))
u.$2("(?:pour )?apres_demain(?: (?:matin|midi|soir|apres_midi|a midi|au soir|en fin de journee|dans la (?:matinee|soiree|journee|nuit)|en (?:soiree|matinee|journee)))?",new A.cFx(v))
u.$2("(?:de |des |depuis )?aujourd_hui(?: (?:matin|midi|soir|apres_midi|a midi|au soir|en fin de journee|dans la (?:matinee|soiree|journee|nuit)|en (?:soiree|matinee|journee)))?|(?:de )?(?:ce (?:matin|midi|soir|jour)|cet apres_midi|cette (?:nuit|apres_midi))|tout de suite|a instant|(?:il y a |ya )(?:peu|un (?:instant|moment))|autre jour|(?:il y a |ya )quelques jours|ce week end|ce week-end|ce weekend",new A.cFz(v))
u.$2("(?:le|au|en|dans la|a) (?:matin|soir|soiree|matinee|apres_midi|midi|journee)(?! (?:au|a))",new A.cFA())
u.$2("(?:pour )?demain(?: (?:matin|midi|soir|apres_midi|a midi|au soir|en fin de journee|dans la (?:matinee|soiree|journee|nuit)|en (?:soiree|matinee|journee)))?",new A.cFB(v))
u.$2("(?:il y a |ya |y a |ca fait )(?:environ |bien |deja )?(un|une|\\d{1,3}) (jours?|semaines?|mois)",new A.cFC(v,w,s))
u.$2("(?:le |du )?(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche) de la semaine (?:dernier|derniere|passe|passe_v|passee)|(?:la |de la )?semaine (?:dernier|derniere|passe|passe_v|passee) ,? ?(?:le )?(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)",new A.cFD(v,s))
u.$2("(?:de )?la semaine (?:dernier|derniere|passe|passe_v|passee)",new A.cFE(v))
u.$2("(?:le |du |ce )?(?:week-end|week end|weekend|wk) (?:dernier|derniere|passe|passe_v|passee)",new A.cFF(v,s))
u.$2("(?:le |pour )?(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche) (?:prochain|qui vient|de la semaine prochaine)",new A.cFn(s,v))
u.$2("(?:pour )?la semaine prochaine",new A.cFo(v))
u.$2("(?:pour )?le mois prochain|ce mois(?: ci)?",new A.cFp(v))
t=$.cWI()
u.$2("(?:le |du |de |au )?(?:(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche) )?(?:le )?(\\d{1,2}_?|premier|dernier jour) "+t+"(?: (20\\d\\d))?",new A.cFq(s,v,w))
u.$2(y.d+t+" )?20\\d\\d",new A.cFr())
if(!E.b.B(d.a,new A.cFs())){u.$2("(?:du |le )?mois (?:dernier|derniere|passe|passe_v|passee)",new A.cFt(v,w,s))
u.$2("(?<!depuis |jusqu |jusqu en )(?:(?:au |a la |en )?(debut|mi|milieu|fin)(?: du mois)? (?:de )?|en |au mois de |de |du mois de )"+t,new A.cFu(s,v,w))}u.$2("(?:dans|d ici|ici) (un|une|\\d{1,2}) (jours?|semaines?)",new A.cFv(v))
u.$2("(?:(?:le|de|du|ce|depuis) )?(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)(?: (?:dernier|derniere|passe|passe_v|passee))?(?: (?:matin|midi|soir|apres_midi|a midi|au soir|en fin de journee|dans la (?:matinee|soiree|journee|nuit)|en (?:soiree|matinee|journee)))?",new A.cFw(s,v))
u.$2("(?:le|du) (\\d{1,2}_?|premier(?= (?:du mois|$)))(?: du mois)?(?! (?:percent|c|est|etait|etaient|sont|pas|plus|moins|x|mois|ans)(?= |$))",new A.cFy(d,s,v,w))},
ehq(d,e){var w,v,u=new A.cxB(e),t=new A.cxw(d),s=new A.cxs(u,e)
t.$2("(?:(?:c est |c etait |est |n est |ce n est )?pas (?:un |une |en )?(?:(?:depense |paiement |operation )?(?:recurrente?|fixe|mensuel(?:le)?|abonnement|regulier)|tous les mois|chaque mois))|(?:c est |c etait )?(?:juste|seulement|que|uniquement) (?:pour )?(?:une (?:seule )?fois|cette fois(?: ci)?|ce mois(?: ci)?)(?! par)|une seule fois|(?:c est |c etait )?(?:une depense |un paiement |un achat )?(?:ponctuel(?:le)?|unique|exceptionnel(?:le)?)",new A.cwn())
w=$.cWI()
t.$2("(?:(?:une fois )?(?:chaque mois|tous les mois|par mois|au mois)|mensuel(?:le|lement|s|les)?|mensualite)(?: ,)?(?: (?:toujours|a partir|des))? (?:le |du |au )(\\d{1,2}_?|premier|dernier jour)(?! (?:euros|"+w+"))",new A.cwo(s))
t.$2("(?:preleve(?:e|s)? |paye |toujours )?(?:(?:tous |toutes )?(?:le |les |au )(\\d{1,2}_?|premier|dernier jour) (?:de chaque mois|du mois(?! (?:dernier|derniere|passe|passe_v|passee))|de mois|tous les mois|chaque mois|mensuellement|par mois)|chaque (\\d{1,2}_?|premier|dernier jour) du mois)",new A.cwp(s))
t.$2("(?:a la |en |a |chaque |tous les |toutes les )(?:fins?) (?:de |du |de chaque )mois|(?:en )?fin de chaque mois",new A.cwq(s))
t.$2("(?:au |en |chaque |tous les )(?:debuts?) (?:de |du |de chaque )mois",new A.cwr(s))
t.$2("tous les (\\d{1,2}) mois (?:le )(\\d{1,2}_?|premier|dernier jour)",new A.cws(s))
s=new A.cxR(e,u)
t.$2("(?:(?:une fois )?(?:chaque annee|tous les ans|toutes les annees|par an(?:nee)?|a annee)|annuel(?:le|lement)?)(?: ,)? (?:le |en |au )?(?:(\\d{1,2}_?|premier|dernier jour) )?"+w,new A.cwu(s))
t.$2("(?:le |en )?(?:(\\d{1,2}_?|premier|dernier jour) )?"+w+"(?: ,)? (?:(?:une fois )?(?:chaque annee|tous les ans|toutes les annees|par an(?:nee)?|a annee)|annuel(?:le|lement)?)",new A.cwv(s))
t.$2("(?:chaque|tous les) (\\d{1,2}_?|premier|dernier jour) "+w,new A.cww(s))
s=new A.cxL(e)
t.$2("(?:toutes les (\\d{1,2}) semaines ,? ?(?:le )|(?:chaque|toutes les) semaines? ,? ?(?:le )|par semaine ,? ?(?:le )|hebdomadaire(?:ment)? (?:le )|tous les |les |chaque )(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)s?",new A.cwx(u,s))
t.$2("un (lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche) sur (2|deux)",new A.cwy(u,s))
t.$2("(?:tous|toutes) les (\\d{1,2}) (jours|semaines|mois|ans)",new A.cwz(u))
C.dKC.aN(0,new A.cwA(t,u))
t.$2("% (?:, )?(?:(?:toujours|a partir|des|preleve) )*(?:le |du |au )(\\d{1,2}_?|premier|dernier jour)(?! (?:"+w+"|percent))",new A.cwB(u,e))
t.$2("%(?: (?:, |et |c |est )*%)+",new A.cwC())
v="((?:a partir|des|a compter|en commencant|ca commence|commence)(?: (?:du|de|d|en|le|au))?(?: mois)?(?: (?:de|d))? (?:(demain)|(?:(?:debut )?|(\\d{1,2}_?|premier|dernier jour) )"+w+"(?: (20\\d\\d))?|(?:mois prochain|prochain mois)))"
u=new A.cxF(e,u)
s=new A.cxO()
t.$2("%(?: (?!jusqu)[^ %]+){0,4}? "+v,new A.cwD(u,s))
t.$2(v+"(?: [^ %]+){0,4}? %",new A.cwF(s,u))
u=new A.cxn()
t.$2("% (?:, )?(?:jusqu(?:e|en|a| (?:a|en|au))?|se termine en|finit en|s arrete en|fin en)(?: (?:a|au|en))?(?: la)?(?: fin(?: du mois)?)?(?: de)? (?:"+E.c.F(w,"(","(?:")+"(?: (?:de )?20\\d\\d)?|20\\d\\d)",new A.cwG(u,e))
t.$2("% (?:, )?(?:pendant|pour|sur) (\\d{1,2}) (mois|ans|semaines)",new A.cwH(e,u))},
cFj:function cFj(d){this.a=d},
cFH:function cFH(){},
cFG:function cFG(d){this.a=d},
cFk:function cFk(){},
cFl:function cFl(d){this.a=d},
cFm:function cFm(d){this.a=d},
cFx:function cFx(d){this.a=d},
cFz:function cFz(d){this.a=d},
cFA:function cFA(){},
cFB:function cFB(d){this.a=d},
cFC:function cFC(d,e,f){this.a=d
this.b=e
this.c=f},
cFD:function cFD(d,e){this.a=d
this.b=e},
cFE:function cFE(d){this.a=d},
cFF:function cFF(d,e){this.a=d
this.b=e},
cFn:function cFn(d,e){this.a=d
this.b=e},
cFo:function cFo(d){this.a=d},
cFp:function cFp(d){this.a=d},
cFq:function cFq(d,e,f){this.a=d
this.b=e
this.c=f},
cFr:function cFr(){},
cFs:function cFs(){},
cFt:function cFt(d,e,f){this.a=d
this.b=e
this.c=f},
cFu:function cFu(d,e,f){this.a=d
this.b=e
this.c=f},
cFv:function cFv(d){this.a=d},
cFw:function cFw(d,e){this.a=d
this.b=e},
cFy:function cFy(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cxB:function cxB(d){this.a=d},
cxw:function cxw(d){this.a=d},
cxs:function cxs(d,e){this.a=d
this.b=e},
cwn:function cwn(){},
cwo:function cwo(d){this.a=d},
cwp:function cwp(d){this.a=d},
cwq:function cwq(d){this.a=d},
cwr:function cwr(d){this.a=d},
cws:function cws(d){this.a=d},
cxR:function cxR(d,e){this.a=d
this.b=e},
cwu:function cwu(d){this.a=d},
cwv:function cwv(d){this.a=d},
cww:function cww(d){this.a=d},
cxL:function cxL(d){this.a=d},
cwx:function cwx(d,e){this.a=d
this.b=e},
cwy:function cwy(d,e){this.a=d
this.b=e},
cwz:function cwz(d){this.a=d},
cwA:function cwA(d,e){this.a=d
this.b=e},
cvS:function cvS(d,e){this.a=d
this.b=e},
cwB:function cwB(d,e){this.a=d
this.b=e},
cwC:function cwC(){},
cvQ:function cvQ(){},
cvR:function cvR(){},
cxF:function cxF(d,e){this.a=d
this.b=e},
cxO:function cxO(){},
cwD:function cwD(d,e){this.a=d
this.b=e},
cwF:function cwF(d,e){this.a=d
this.b=e},
cxn:function cxn(){},
cwG:function cwG(d,e){this.a=d
this.b=e},
cwH:function cwH(d,e){this.a=d
this.b=e},
el(d){return B.b(B.ap(d,B.b("\\[(?:\\\\.|[^\\]])*\\]|'",!0,!1,!1),new A.cvy(),null),!1,!1,!1)},
e3F(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2=F.dM("et puis ensuite apres aussi mais"),c3=F.dM("en de du des pour avec a au aux depuis sans chez dans sur"),c4=F.dM("pour a etait etaient est sont fait faisait coute coutait coutaient valait vaut depense paye total environ presque juste seulement ca eu regle_v laisse_v claque"),c5=F.dM("le la les un une des mon ma mes l"),c6=F.dM("j je on nous ensuite puis autre"),c7=B.b("(?:jusqu|jusque|se termine|finit|s arrete)(?: .*)?$",!0,!1,!1),c8=$.e_4(),c9=B.x($.e_2(),x.a)
E.b.C(c9,$.e_9())
c9.push(new B.c(A.el("(?<=^|\\s)([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?[\\s,]+(?:pardon|d\xe9sol\xe9e?|plut\xf4t|en\\s+fait|finalement)\\W*$"),new A.aLw()))
c9.push(new B.c(A.el("(?:(?<![a-z\xe0-\xff\u0153'\u2019])(?:et\\s+)?(?:mon\\s+|ma\\s+)?[a-z\xe0-\xff\u0153&'\u2019-]+\\s+)?(?<![a-z\xe0-\xff\u0153'\u2019])(?:me|m'|nous)\\s*(?:rend|rembourse|doit|paie|paye|donne|a\\s+(?:rendu|rembours\xe9|pay\xe9|donn\xe9))\\s+(?:la\\s+)?moiti\xe9(?![a-z\xe0-\xff\u0153])(?!.*\\d)"),new A.aLx()))
c9.push(new B.c(A.el("(?<![a-z\xe0-\xff\u0153'\u2019])(?:change|remplace|remplacer|changer|corrige)\\s+(?:le\\s+|la\\s+)?([a-z\xe0-\xff\u0153&'\u2019-]+)\\s+(?:en|par|pour)\\s+(?:le\\s+|la\\s+)?([a-z\xe0-\xff\u0153&'\u2019-]+)\\W*$"),new A.aLy()))
c9.push(new B.c(A.el("(?<![a-z\xe0-\xff\u0153'\u2019])ma\\s+part[\\s,:]+(?=\\d)"),new A.aLJ()))
c9.push(new B.c(A.el("(?<![a-z\xe0-\xff\u0153'\u2019])(?:sur|dans)\\s+(?:ces|les)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?[\\s,]+(?=\\d)"),new A.aLU()))
c9.push(new B.c(A.el("^(?:non\\s+)?([a-z\xe0-\xff\u0153&'\u2019-]+)[\\s,]+non[\\s,]+(?:\xe7a\\s+)?(?:c'est|c'\xe9tait)\\s+(?!moi)[^\\d]+\\s+qui\\s+(?:a|l'a|avait)\\s+(?:pay\xe9|r\xe9gl\xe9)\\W*$"),new A.aLV()))
c9.push(new B.c(A.el("(?<![a-z\xe0-\xff\u0153'\u2019])(?:on\\s+\xe9tait|nous\\s+\xe9tions)\\s+(?:\xe0\\s+)?([a-z\xe0-\xff\u0153&'\u2019-]+|\\d+)[\\s,]+(?:et\\s+|donc\\s+)*(?:on\\s+(?:a\\s+)?|nous\\s+(?:avons\\s+)?)(?:tout\\s+)?(?:partag\xe9e?|partage|divis\xe9|divise|partageons|split\\w*)(?![a-z\xe0-\xff\u0153])"),new A.aLW()))
c9.push(new B.c(A.el("(?<=[a-z\xe0-\xff\u0153]\\s)(?:deux|trois|quatre|cinq|six|[2-9])\\s+(?=(?:billets|places|entr\xe9es|tickets)\\s+(?:pour\\s+)?\\d)"),new A.aLX()))
c9.push(new B.c(A.el("[\\s,]*(?<![a-z\xe0-\xff\u0153'\u2019])(?:que\\s+)?je\\s+(?:regarde|v\xe9rifie|cherche|relis)(?:\\s+(?:le|la|sur\\s+le|sur\\s+la|mon|ma)\\s+[a-z\xe0-\xff\u0153&'\u2019-]+)?(?=[\\s,]+(?:c'est|c'\xe9tait|\xe7a\\s+fait)?\\s*\\d)"),new A.aLY()))
c9.push(new B.c(A.el("(?<![a-z\xe0-\xff\u0153'\u2019])(?:un|une|deux|trois|quatre|\\d)\\s+(?:paires?|paquets?|bo\xeetes?|pi\xe8ces?|bouteilles?)[\\s,]+(?:donc|alors|soit)\\s+(?=\\d)"),new A.aLZ()))
c9.push(new B.c(A.el("(?<=(?:c'\xe9tait|c'est|\xe9tait|co\xfbt\xe9|fait)\\s)([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?[\\s,]+(?:et\\s+)?pas\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\W*$"),new A.aM_()))
c9.push(new B.c(A.el("[\\s,]+(?:mais|puis|et|sauf\\s+que)\\s+(?:apr\xe8s\\s+|finalement\\s+)?je\\s+(?:l'|les\\s+)ai\\s+(?:rendue?s?|retourn\xe9e?s?|ramen\xe9e?s?|renvoy\xe9e?s?)\\W*$"),new A.aLz()))
c9.push(new B.c(A.el("^\\W*(?:(?:en\\s+fait|finalement|mais|non)\\W+)*je\\s+(?:l'|les\\s+)ai\\s+(?:rendue?s?|retourn\xe9e?s?|ramen\xe9e?s?|renvoy\xe9e?s?)\\W*$"),new A.aLA()))
c9.push(new B.c(A.el("(?<=(?:^|\\s)(?:le\\s+|la\\s+|les\\s+|l')[a-z\xe0-\xff\u0153&'\u2019-]+\\s+)c'\xe9tait\\s+(?=([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\W*$)"),new A.aLB()))
c9.push(new B.c(A.el("(?<=^(?:non\\W+)?(?:en fait\\W+)?(?!(?:non|en|fait|et|mais|\xe7a|ca|euh|bon|oui|ah|puis|donc|hier|l\xe0)\\s)[a-z\xe0-\xff\u0153&'\u2019-]+\\s+)c'\xe9tait\\s+(?=([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\W*$)"),new A.aLC()))
c9.push(new B.c(A.el("(?<![a-z\xe0-\xff\u0153'\u2019])dont\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\s+(?:de|en)\\s+cadeaux?(?![a-z\xe0-\xff\u0153])"),new A.aLD()))
c9.push(new B.c(A.el("([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\s+(?:\xe0\\s+l'|l')?aller[\\s,]+(?:et\\s+)?([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\s+(?:au\\s+|le\\s+)?retour(?![a-z\xe0-\xff\u0153])"),new A.aLE()))
c9.push(new B.c(A.el("(?:^\\W*|(?<![a-z\xe0-\xff\u0153'\u2019]))(?:et\\s+)(?:encore\\s+)?([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\s+(?:pour\\s+(?:rentrer|revenir|le\\s+retour)|au\\s+retour)\\W*$"),new A.aLF()))
c9.push(new B.c(A.el("([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\s+(?:par\\s+(?:personne|t\xeate)|chacune?)[\\s,]+(?:et\\s+)?(?:on\\s+(?:\xe9tait|est|\xe9taient)|nous\\s+\xe9tions)\\s+(?:\xe0\\s+)?(deux|trois|quatre|cinq|six|\\d)(?![a-z\xe0-\xff\u0153])"),new A.aLG()))
c9.push(new B.c(A.el("(?<![a-z\xe0-\xff\u0153'\u2019])(?:on\\s+\xe9tait|nous\\s+\xe9tions)\\s+[a-z\\d]+[\\s,]+(?:donc|alors|du\\s+coup)\\s+(?=\\d)"),new A.aLH()))
c9.push(new B.c(A.el("^\\W*(?:non[\\s,]+)?(?:\xe7a\\s+|mets-le\\s+)?(?:pas\\s+)?(?:dans|en)\\s+[a-z\xe0-\xff\u0153&'\u2019-]+[\\s,]+(?:non[\\s,]+)?(?:mais\\s+|plut\xf4t\\s+)?(?=(?:dans|en)\\s+[a-z\xe0-\xff\u0153&'\u2019-]+\\W*$)"),new A.aLI()))
c9.push(new B.c(A.el("(?<![a-z\xe0-\xff\u0153'\u2019])(?:non[\\s,]+)?(?:efface|supprime|enl\xe8ve|annule|oublie)\\s+(?:tout\\s+)?\xe7a[\\s,.]+(?:et\\s+)?(?:(?:mets|note|ajoute)\\s+)?(?:plut\xf4t\\s+)?(?=(?!(?:et|de|du|des|en|\xe0|au|pour|avec|plus|moins|c'\xe9tait)(?![a-z\xe0-\xff\u0153]))[a-z\xe0-\xff\u0153][a-z\xe0-\xff\u0153'-]*(?:\\s+[a-z\xe0-\xff\u0153&'\u2019-]+){0,3}\\s+\\d|c'\xe9tait\\s+\\d)"),new A.aLK()))
c9.push(new B.c(A.el("(?<![a-z\xe0-\xff\u0153'\u2019])(?:efface|supprime|enl\xe8ve|retire)\\s+(?:le\\s+|la\\s+|les\\s+|l')[a-z\xe0-\xff\u0153&-]+(?=\\s+(?!(?:et|de|du|des|en|\xe0|au|pour|qui|avec|a|plus|moins|\xe9tait|\xe9tait|chez|par|c)(?![a-z\xe0-\xff\u0153]))[a-z\xe0-\xff\u0153-]{3,}(?:\\s+[a-z\xe0-\xff\u0153&'\u2019-]+){0,2}\\s+\\d)"),new A.aLL()))
c9.push(new B.c(A.el("[\\s,]*(?:et\\s+)?(?<![a-z\xe0-\xff\u0153'\u2019])(?:mets|note)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\s+(?:pour|\xe0)\\s+(?:le\\s+|la\\s+|l')?([a-z\xe0-\xff\u0153&-]+)\\W*$"),new A.aLM()))
c9.push(new B.c(A.el("(?<![a-z\xe0-\xff\u0153'\u2019])(?:mets|note|ajoute|compte)(?:[- ](?:le|la|\xe7a))?\\s+(?:2|deux)\\s+fois(?![a-z\xe0-\xff\u0153])"),new A.aLN()))
c9.push(new B.c(A.el("[a-z\xe0-\xff\u0153&'\u2019-]+\\s+(?:me|m'a)\\s*(?:doit|rend|rendu|rembourse|rembours\xe9|donne|donn\xe9)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\s+(?:l\xe0[- ]dessus|dessus|sur\\s+\xe7a|de\\s+\xe7a)(?![a-z\xe0-\xff\u0153])"),new A.aLO()))
c9.push(new B.c(A.el("([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\s+ou\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?[\\s,]+(?:mets|disons|plut\xf4t|on\\s+va\\s+dire|allez)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?"),new A.aLP()))
c9.push(new B.c(A.el("(?<![a-z\xe0-\xff\u0153'\u2019])entre\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\s+et\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?[\\s,]+(?:mets|disons|on\\s+va\\s+dire)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?"),new A.aLQ()))
c9.push(new B.c(A.el("(?<![a-z\xe0-\xff\u0153'\u2019])(?:avant|(?:qui\\s+)?(?:co\xfbtaient|co\xfbtait|valait|valaient)|(?:qui\\s+)?(?:\xe9tait|\xe9taient)\\s+\xe0|sold\xe9e?s?\\s+de)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?[\\s,]+(?:et\\s+)?(?:maintenant|\xe0|pour|je\\s+l['ea]s?\\s*(?:ai\\s+)?(?:eue?s?|pay\xe9e?s?|prise?s?)(?:\\s+(?:\xe0|pour))?|pay\xe9e?s?|finalement)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?"),new A.aLR()))
c9.push(new B.c(A.el("^(.*[a-z\xe0-\xff]{3,}.*\\s)([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\s+au\\s+lieu\\s+de\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\W*$"),new A.aLS()))
c9.push(new B.c(A.el("^((?:.*?\\s)?(?:chez|\xe0)\\s+|\\W*)([a-z\xe0-\xff&]+)\\s+et\\s+(?:chez\\s+)?(?:le\\s+|la\\s+)?([a-z\xe0-\xff&]+)[\\s,]+(?:pour\\s+)?([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\s+et\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\W*$"),new A.aLT()))
w=A.el("[\\s,.]*(?<![a-z\xe0-\xff\u0153'\u2019])(?:(?:et\\s+)?(?:avec|ajoute|mets|rajoute|\xe9cris)\\s+(?:une\\s+|la\\s+|en\\s+|comme\\s+)?)?(?:note|commentaire|remarque)(?:\\s*:|\\s+(?:qui\\s+dit|disant))?\\s+(?!(?:le|la|\xe7a|moi|que|pas|\\d)(?![a-z\xe0-\xff\u0153]))(.+)$")
v=A.el("(?<![a-z\xe0-\xff\u0153'\u2019])(?:une\\s+|la\\s+|en\\s+)notes?(?![a-z\xe0-\xff\u0153])")
u=A.el("(?<=\\d(?:\\s*\u20ac|\\s+euros?)?)[\\s,.]+(?:(?:et|mais|ah|oh|zut|oups)\\s+)*(?=(?:je\\s+me\\s+suis\\s+tromp\xe9e?|je\\s+corrige|correction)[\\s,]+(?:c'\xe9tait|c'est|\xe7a\\s+fait)?\\s*\\d)")
t=A.el("(?:^|[\\s,.]+)(?:et\\s+|donc\\s+|soit\\s+)?(?:(?:au\\s+|en\\s+)?total|en\\s+tout|(?:\xe7a|ce\\s+qui)\\s+(?:fait|faisait)|soit)(?:\\s+(?:au\\s+total|en\\s+tout|fait|c'est|de|un\\s+total\\s+de))*[\\s,:]+([\u20ac$]?\\d[\\d.,]*)(?:\\s*\u20ac|\\s+euros?)?(?:\\s+(?:au\\s+total|en\\s+tout|le\\s+tout))?\\W*$")
s=B.b("(?<![^ ])(?:(?:a |en |pour )?\\$?\\d+ (?:trucs|minutes?|min|heures?|kilometres?|km|kilos?|kg|grammes?|g|litres?|l|cl|ml|nuits?|degres|centimetres?|cm|metres?|gigas?|go|calories|pas|points|arrets|etages?|bornes)(?: (?:de|du|en))?|\\$?\\d+ percent(?: (?:de )?(?:reduction|remise|rabais|pourboire))?|(?<!entre |par |en )(?:on (?:etait|est) |pour |avec |a )?\\d{1,2} (?:personnes|amis|amies|adultes|collegues|potes|copains|copines|invites|convives|enfants(?= .*\\d)))(?![^ ])",!0,!1,!1)
r=x.X
q=B.d([B.b("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){0,4}?)(?:(?:a|pour|de|,) )?(\\$?\\d+) (?:chacune?|chaque|piece|unite|la piece|par personne|par tete|la place|le billet))(?![^ ])",!0,!1,!1),B.b("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){1,3}?)a (\\$?\\d+))(?![^ ])",!0,!1,!1),B.b("(?<![^ ])(?:(\\d{1,2}) (?:x|fois) (\\$?\\d+)(?! (?:en|de|pour|sans)))(?![^ ])",!0,!1,!1)],r)
p=B.b("(?<![^ ])(?:(?:ligne|numero|porte|quai|iphone|ipad|ps|playstation|galaxy|pixel|chambre|salle|bus|tram|metro|rer|terminal|vol|episode|saison|partie|tome|volume|chapitre|version|windows|table|route|sortie|pompe|taille|niveau|formule|etage|caisse|cours|formation|channel|peugeot) (\\d{1,4}))(?![^ ])",!0,!1,!1)
o=B.b("(?!)",!0,!1,!1)
n=B.d([B.b("(?<![^ ])(?:(?:(?:et )?(?:(?:(?:(?:tu peux|peux tu|je veux|je voudrais|j aimerais|il me faut|s il te plait|et|aussi|puis|maintenant) )*)(?:cree(?:r|s|z)?(?: moi)?|fais(?: moi)?|faire|ajoute(?:r|s|z)?(?: moi)?|rajoute(?:r)?|ouvre|ouvrir|nouvelle|veux|voudrais|mets(?: moi)?)|en|a|avec|comme|dans|(?:mets|range|note|classe)(?: le| la| ca| les)? dans) )*(?:(?:une|la|autre|ma) )?(?:nouvelle categorie|categorie (?:nouvelle|a part|distincte|separee|dediee))(?: (?:pour (?:ca|cela))(?= |$))?(?: (?:appelee?|nommee?|qui s appelle|qui s appelerait|du nom de|avec le nom|intitulee|pour|de|:|,|et appelle la|et nomme la|elle s appelle))*(?: ((?!(?:pour|et|avec|puis|a|en|dans|mets|le|la|les|ca|cela|s|il|te|plait|stp|aussi|ou|euh|parce|si|que|qui|peux|je|c|est|etait|de|autre|encore|mauvaise|bonne|fausse|merci|plutot|pas|non|y|maintenant|j|hier|nouvelle|une|un|tout|tous|du|\\^|@) )(?!(?:pour|et|avec|puis|a|en|dans|mets|le|la|les|ca|cela|s|il|te|plait|stp|aussi|ou|euh|parce|si|que|qui|peux|je|c|est|etait|de|autre|encore|mauvaise|bonne|fausse|merci|plutot|pas|non|y|maintenant|j|hier|nouvelle|une|un|tout|tous|du|\\^|@)$)[a-z][^ ]*(?: (?:(?:et|de|du|des|&) (?:la |les )?)?(?!(?:pour|et|avec|puis|a|en|dans|mets|le|la|les|ca|cela|s|il|te|plait|stp|aussi|ou|euh|parce|si|que|qui|peux|je|c|est|etait|de|autre|encore|mauvaise|bonne|fausse|merci|plutot|pas|non|y|maintenant|j|hier|nouvelle|une|un|tout|tous|du|\\^|@) )(?!(?:pour|et|avec|puis|a|en|dans|mets|le|la|les|ca|cela|s|il|te|plait|stp|aussi|ou|euh|parce|si|que|qui|peux|je|c|est|etait|de|autre|encore|mauvaise|bonne|fausse|merci|plutot|pas|non|y|maintenant|j|hier|nouvelle|une|un|tout|tous|du|\\^|@)$)[a-z][^ ]*(?= [,.]| $|$| (?:pour|et|avec|puis|a|en|dans|mets|le|la|les|ca|cela|s|il|te|plait|stp|aussi|ou|euh|parce|si|que|qui|peux|je|c|est|etait|de|autre|encore|mauvaise|bonne|fausse|merci|plutot|pas|non|y|maintenant|j|hier|nouvelle|une|un|tout|tous|du|\\^|@) )){0,2}))?)(?![^ ])",!0,!1,!1),B.b("(?<![^ ])(?:(?:et )?(?:(?:(?:tu peux|peux tu|je veux|je voudrais|j aimerais|il me faut|s il te plait|et|aussi|puis|maintenant) )*)(?:cree(?:r|s|z)?(?: moi)?|fais(?: moi)?|faire|ajoute(?:r|s|z)?(?: moi)?|rajoute(?:r)?|ouvre|ouvrir|nouvelle|veux|voudrais|mets(?: moi)?) (?:(?:une|la|autre|ma) )?categorie(?: (?:appelee?|nommee?|qui s appelle|qui s appelerait|du nom de|avec le nom|intitulee|pour|de|:|,|et appelle la|et nomme la|elle s appelle))*(?: ((?!(?:pour|et|avec|puis|a|en|dans|mets|le|la|les|ca|cela|s|il|te|plait|stp|aussi|ou|euh|parce|si|que|qui|peux|je|c|est|etait|de|autre|encore|mauvaise|bonne|fausse|merci|plutot|pas|non|y|maintenant|j|hier|nouvelle|une|un|tout|tous|du|\\^|@) )(?!(?:pour|et|avec|puis|a|en|dans|mets|le|la|les|ca|cela|s|il|te|plait|stp|aussi|ou|euh|parce|si|que|qui|peux|je|c|est|etait|de|autre|encore|mauvaise|bonne|fausse|merci|plutot|pas|non|y|maintenant|j|hier|nouvelle|une|un|tout|tous|du|\\^|@)$)[a-z][^ ]*(?: (?:(?:et|de|du|des|&) (?:la |les )?)?(?!(?:pour|et|avec|puis|a|en|dans|mets|le|la|les|ca|cela|s|il|te|plait|stp|aussi|ou|euh|parce|si|que|qui|peux|je|c|est|etait|de|autre|encore|mauvaise|bonne|fausse|merci|plutot|pas|non|y|maintenant|j|hier|nouvelle|une|un|tout|tous|du|\\^|@) )(?!(?:pour|et|avec|puis|a|en|dans|mets|le|la|les|ca|cela|s|il|te|plait|stp|aussi|ou|euh|parce|si|que|qui|peux|je|c|est|etait|de|autre|encore|mauvaise|bonne|fausse|merci|plutot|pas|non|y|maintenant|j|hier|nouvelle|une|un|tout|tous|du|\\^|@)$)[a-z][^ ]*(?= [,.]| $|$| (?:pour|et|avec|puis|a|en|dans|mets|le|la|les|ca|cela|s|il|te|plait|stp|aussi|ou|euh|parce|si|que|qui|peux|je|c|est|etait|de|autre|encore|mauvaise|bonne|fausse|merci|plutot|pas|non|y|maintenant|j|hier|nouvelle|une|un|tout|tous|du|\\^|@) )){0,2}))?)(?![^ ])",!0,!1,!1),B.b("(?<![^ ])(?:(?:en |dans |avec |comme )?une categorie (?:appelee?|nommee?|qui s appelle|qui s appelerait|du nom de|avec le nom|intitulee|pour|de|:|,|et appelle la|et nomme la|elle s appelle) ((?!(?:pour|et|avec|puis|a|en|dans|mets|le|la|les|ca|cela|s|il|te|plait|stp|aussi|ou|euh|parce|si|que|qui|peux|je|c|est|etait|de|autre|encore|mauvaise|bonne|fausse|merci|plutot|pas|non|y|maintenant|j|hier|nouvelle|une|un|tout|tous|du|\\^|@) )(?!(?:pour|et|avec|puis|a|en|dans|mets|le|la|les|ca|cela|s|il|te|plait|stp|aussi|ou|euh|parce|si|que|qui|peux|je|c|est|etait|de|autre|encore|mauvaise|bonne|fausse|merci|plutot|pas|non|y|maintenant|j|hier|nouvelle|une|un|tout|tous|du|\\^|@)$)[a-z][^ ]*(?: (?:(?:et|de|du|des|&) (?:la |les )?)?(?!(?:pour|et|avec|puis|a|en|dans|mets|le|la|les|ca|cela|s|il|te|plait|stp|aussi|ou|euh|parce|si|que|qui|peux|je|c|est|etait|de|autre|encore|mauvaise|bonne|fausse|merci|plutot|pas|non|y|maintenant|j|hier|nouvelle|une|un|tout|tous|du|\\^|@) )(?!(?:pour|et|avec|puis|a|en|dans|mets|le|la|les|ca|cela|s|il|te|plait|stp|aussi|ou|euh|parce|si|que|qui|peux|je|c|est|etait|de|autre|encore|mauvaise|bonne|fausse|merci|plutot|pas|non|y|maintenant|j|hier|nouvelle|une|un|tout|tous|du|\\^|@)$)[a-z][^ ]*(?= [,.]| $|$| (?:pour|et|avec|puis|a|en|dans|mets|le|la|les|ca|cela|s|il|te|plait|stp|aussi|ou|euh|parce|si|que|qui|peux|je|c|est|etait|de|autre|encore|mauvaise|bonne|fausse|merci|plutot|pas|non|y|maintenant|j|hier|nouvelle|une|un|tout|tous|du|\\^|@) )){0,2}))(?![^ ])",!0,!1,!1)],r)
r=B.d([B.b("(?<![^ ])(?:(?:(?:mets|range|note|change|passe|classe)(?: le| la| les| ca| moi)? )?(?:(?:en|dans|a|comme|pour|de) )?(?:(?:la|une) )?categorie (?:est |c est |serait |devrait etre |a |en |de |, )?((?!(?:pour|et|avec|puis|a|en|dans|mets|le|la|les|ca|cela|s|il|te|plait|stp|aussi|ou|euh|parce|si|que|qui|peux|je|c|est|etait|de|autre|encore|mauvaise|bonne|fausse|merci|plutot|pas|non|y|maintenant|j|hier|nouvelle|une|un|tout|tous|du|\\^|@) )(?!(?:pour|et|avec|puis|a|en|dans|mets|le|la|les|ca|cela|s|il|te|plait|stp|aussi|ou|euh|parce|si|que|qui|peux|je|c|est|etait|de|autre|encore|mauvaise|bonne|fausse|merci|plutot|pas|non|y|maintenant|j|hier|nouvelle|une|un|tout|tous|du|\\^|@)$)[a-z][^ ]*(?: (?:(?:et|de|du|des|&) (?:la |les )?)?(?!(?:pour|et|avec|puis|a|en|dans|mets|le|la|les|ca|cela|s|il|te|plait|stp|aussi|ou|euh|parce|si|que|qui|peux|je|c|est|etait|de|autre|encore|mauvaise|bonne|fausse|merci|plutot|pas|non|y|maintenant|j|hier|nouvelle|une|un|tout|tous|du|\\^|@) )(?!(?:pour|et|avec|puis|a|en|dans|mets|le|la|les|ca|cela|s|il|te|plait|stp|aussi|ou|euh|parce|si|que|qui|peux|je|c|est|etait|de|autre|encore|mauvaise|bonne|fausse|merci|plutot|pas|non|y|maintenant|j|hier|nouvelle|une|un|tout|tous|du|\\^|@)$)[a-z][^ ]*(?= [,.]| $|$| (?:pour|et|avec|puis|a|en|dans|mets|le|la|les|ca|cela|s|il|te|plait|stp|aussi|ou|euh|parce|si|que|qui|peux|je|c|est|etait|de|autre|encore|mauvaise|bonne|fausse|merci|plutot|pas|non|y|maintenant|j|hier|nouvelle|une|un|tout|tous|du|\\^|@) )){0,2}))(?![^ ])",!0,!1,!1)],r)
m=B.b("(?:pour (?:ca|cela)|et mets(?: le| la| ca)? (?:dedans|la_|y)|s il te plait|stp)(?= |$)",!0,!1,!1)
l=B.b("(?: |^)(?:et|aussi|puis|[.,]) ?>|>(?:et |aussi |je |j |tu |peux |cree|fais|ajoute|il me|s il |nouvelle |une )",!0,!1,!1)
k=B.b("(?<![^ ])(?:(?:(?:, |\\. |ah |oh |oups |euh |mais |attends |bon |zut |mince |merde )*)(?:non(?! (?:plus|recurrent))|nan|pardon|desolee?|enfin non|je veux dire|je voulais dire|je dis|plutot(?= \\$?\\d)|je me suis trompee?|je me trompe|me suis trompee?|je corrige|correction|rectification|erreur|c est faux|c est pas (?:ca|bon|juste|correct)|c etait pas (?:ca|bon)|n importe quoi|(?:que )?dis je)(?: (?:non|nan|pardon|je veux dire|je voulais dire|je dis|attends|, |c est pas ca|enfin|euh|zut|mince|merde|oups))*)(?![^ ])",!0,!1,!1)
j=B.b("(?<![^ ])(?:(?:attends?|attendez|une (?:minute|seconde)|un (?:moment|instant)|voyons(?: voir)?|laisse_? moi (?:voir|reflechir)|laisse moi (?:voir|reflechir)|en fait|en realite|finalement|enfin|ah si)(?: (?:,|attends|euh|voyons|bon))*)(?![^ ])",!0,!1,!1)
i=B.b("(?<![^ ])(?:(?:, )?(?:mais )?(?:(?:c |ce |ca )?(?:n )?(?:etait|est|sont|etais)? ?pas(?: (?:au|a|aux|chez|en|dans|de|du|des|le|la|les|un|une)(?= ))?) (?:(?:au|chez|en|le|la|de|du|les|un|une) )*([a-z][^ ]*)(?: (?:,|mais|plutot|c|etait|est|au|chez|a|en|dans|le|la|du|de|un|une))*)(?![^ ])",!0,!1,!1)
h=B.aI(["especes","liquide","cash","paypal","pay pal","compte courant","compte epargne","livret a","carte de credit","argent liquide"],x.N)
g=A.el("(?<![a-z\xe0-\xff\u0153'\u2019])(?:de|du|depuis|avec|par|via|sur|en)\\s+(?:le\\s+|la\\s+|mon\\s+|ma\\s+)?(paypal|revolut|lydia|sumeria|n26|bnp(?:\\s+paribas)?|soci\xe9t\xe9 g\xe9n\xe9rale|cr\xe9dit agricole|cr\xe9dit mutuel|lcl|banque postale|boursorama|boursobank|fortuneo|hello bank|monabanq|nickel|wise|vivid|bunq|klarna|apple pay|google pay|twint|payconiq|wero|paylib|tirelire|portefeuille|livret(?:\\s+[a-z](?![a-z\xe0-\xff\u0153]))?|(?:compte|carte)\\s+(?!de|du|et|\xe0|en|avec|par|pour|courant|bancaire|bleue|chez)[a-z\xe0-\xff]{3,})(?![a-z\xe0-\xff\u0153])")
f=$.e_3()
e=$.e_8()
d=B.b("(?<![a-z])(?:\\$?\\d+ (?:de(?: la part de)? |du |des )(?:mon |ma |mes |le |la |les |un |une )*(?:mere|pere|maman|papa|mamie|papy|papi|mamy|grand mere|grand-mere|grand pere|grand-pere|grands parents|grands-parents|parents|tante|tonton|oncle|soeur|frere|femme|mari|copain|copine|conjoint|conjointe|belle mere|belle-mere|beau pere|beau-pere|fils|fille|cousin|cousine|patron|patronne|chef|cheffe|ami|amie|voisin|voisine|collegue|client|cliente|locataire|impots|employeur|boite|caf|secu|securite sociale|mutuelle)|(?:de(?: la part de)? |du |des )(?:mon |ma |mes |le |la |les )*(?:mere|pere|maman|papa|mamie|papy|papi|mamy|grand mere|grand-mere|grand pere|grand-pere|grands parents|grands-parents|parents|tante|tonton|oncle|soeur|frere|femme|mari|copain|copine|conjoint|conjointe|belle mere|belle-mere|beau pere|beau-pere|fils|fille|cousin|cousine|patron|patronne|chef|cheffe|ami|amie|voisin|voisine|collegue|client|cliente|locataire|impots|employeur|boite|caf|secu|securite sociale|mutuelle) \\$?\\d+)(?![a-z])",!0,!1,!1)
a0=B.b("(?<![a-z])(?:(?:m|nous) (?:a |ont )(?:paye|payee|payes|vire|verse)|(?:suis|ai) (?:ete )?payee?|touche (?:ma |mon )?(?:paie|paye|salaire)?|^paye (?=\\$?\\d+ (?:$|%))|encaisse)(?![a-z])",!0,!1,!1)
a1=B.b("(?<![a-z])(?:failli (?:acheter|prendre|payer|depenser)|(?:j |on )?(?:allais|allait) (?:acheter|prendre|payer)|(?:n )?(?:ai|a|avons) (?:rien|pas) (?:achete|depense|paye|pris)|au lieu de payer|(?:avant|normalement|d habitude|habitude) (?:ca )?(?:coutait|coute|c etait)|coutait|coutaient|aurait coute|aurais paye)(?![a-z])",!0,!1,!1)
a2=B.b("(?<![a-z])(?:pourboires?|tip)(?![a-z])",!0,!1,!1)
a3=$.d7E()
a4=B.b("(?<![a-z])(?:retire|retire_v|retirer|retrait|retraits|repris(?= .*@)|distributeur|dab|bancomat|postomat|guichet|tire(?= \\$?\\d)|sorti (?=.*(?:distributeur|dab|especes|liquide|@)))(?![a-z])",!0,!1,!1)
a5=B.b("(?<![a-z])(?:depose|deposee?s?|deposer|depot|remis a la banque)(?![a-z])",!0,!1,!1)
a6=B.b("(?<![a-z])(?:recharge|recharge_v|recharger|rechargement|charge|alimente|alimenter)(?![a-z])",!0,!1,!1)
a7=B.b("(?<![a-z])(?:passe|passe_v|passer|vire|virer|virement|transfere|transferer|transfert|bouge|bouger|deplace|deplacer|bascule|basculer|envoie|envoye|envoyer|mets|mis|mettre|verse|verser|versement|met|change|change_v|garde|garder|economise|economiser|epargne_v|epargner|epargne|place|place_v|placer|investi|investir|ajoute|retire|retire_v|retirer|retrait|sorti|sors|sortir|pris|prends|prendre|remis|remettre|repris|reprends|glisse|transvase|depose)(?![a-z])",!0,!1,!1)
a8=B.b("(?<![a-z])(?:economise|economiser|epargne_v|epargne|epargner|mis de cote|mets de cote|mettre de cote|garde de cote|de cote)(?![a-z])",!0,!1,!1)
a9=B.b("(?:^| )(?:(?:un |une )?autres?(?= \\$?\\d)|encore (?=\\$?\\d)|encore une fois|a nouveau|de nouveau|la meme chose|le meme|la meme|pareil(?: \\^)?|meme chose|rebelote)(?= |$|(?<= ))",!0,!1,!1)
b0=B.b("(?:^| )(?:les deux|tous|toutes|tout|le tout)(?: (?:c|c est|etait|etaient|est|sont|ont ete|paye|payes|payee|payees|regle_v|achete|achetes|en|avec|par|de|du|sur|le|la|mon|ma))* [\\^@%](?= |$)",!0,!1,!1)
b1=B.b("^(?:(?:et|mais|ah|dis|alors|donc|euh|au fait) )*(?:(?:c est|c etait|ca c est|ca c etait|ca|cela|c|ce|celui ci|celle ci|celui la_|celle la_) (?:(?:etait|est|a|fait|faisait|coute) )*(?:\\^|@|%|!|hier|en @|avec @|par @|un cadeau|une depense|un revenu|une rentree|pour|pas|plutot|paye|chez|dans|du|de|des|en|mensuel|exact) ?|(?:c etait|c est|ca fait|ca faisait|ca a coute) \\$?\\d+ (?:$|en fait|pas|et non)|(?:les deux|tous|toutes|tout) (?:\\^|@|c|etait|etaient|est|sont|en|avec|par|de|du|paye|faux|chez|en @|mensuel|ca|sauf)|(?:efface|effacer|supprime|supprimer|enleve|enlever|retire(?! \\$?\\d)|annule|annuler|oublie|laisse tomber|vire(?= (?:le|la|les|ca) )|raye|garde (?:juste|seulement|que|uniquement))(?: (?:le|la|les|ca|moi))? |(?:change|changer|modifie|corrige|mets(?: le| la| les| ca)|range|classe|passe (?:le|la|ca)(?= )|note (?:le|la|ca)|marque (?:le|la|ca))(?: (?:le|la|les|ca|moi))? |(?:paye |on a paye |on l a |on a |a )?(?:partage|partager|divise|diviser|split)(?: |$)|(?:juste |seulement )?(?:la )?moitie |\\$?\\d+ (?:de plus|en plus|de moins|en moins) $|(?:plus|moins) \\$?\\d+ $|(?:rajoute|ajoute|enleve|retire) \\$?\\d+ (?:$|de plus|de moins)|(?:dont|dedans|la_ dedans|la_ dessus|dessus|sur ca|parmi) |\\$?\\d+ (?:dedans|la_ dessus|c etait (?:pour|du|de|des)|etaient (?:pour|du|de|des)|de ca)|(?:le|la|celui|celle|autre) ?(?:premiere?|deuxieme|seconde?|troisieme|derniere?|autre|avant dernier)?(?<=\\S) (?:c(?= )|etait|est|a coute|en|avec|\\^|@))",!0,!1,!1)
b2=F.dM("de du des efface supprime enleve retire annule change corrige modifie mets range en par avec pour garde juste seulement que qu a au le la les ne n pas oublie moins sauf tout tous toutes deux partage divise paye chez c ce qui")
b3=B.b("^(?:(?:et|mais|bon|alors|donc|aussi|euh|ah|ok|oui|s il te plait|stp|tu peux|peux tu|tu pourrais|pardon|au fait|du coup|du_coup|puis) )+(?=.)",!0,!1,!1)
b4=B.b("(?:^| )(?:les deux|tous(?! les)|toutes(?! les)|le tout|tout(?: ca)?(?: les (?:depenses|achats|operations))?|tous les (?:achats|trucs)|toutes les (?:depenses|operations|choses))(?= |$)",!0,!1,!1)
b5=B.b("(?:^| )(?:(?:efface|effacer|supprime|supprimer|enleve|enlever|retire|retirer|annule|annuler|raye|vire|oublie|laisse tomber|jette)(?: (?:le|la|les|ca|moi))?|(?:ne )?(?:le |la |l |les )?(?:note|compte|mets|ajoute|enregistre)(?: (?:le|la|les|ca))? pas|(?:ca )?compte pas|a (?:supprimer|enlever|effacer)|(?:je |j )?(?:l |les )?(?:ai |avais |est |etait )?deja (?:note_?v?|notee?|mise?|enregistree?|comptee?|la_))(?= |$)",!0,!1,!1)
b6=B.b("^(?:non )?(?:annule(?: (?:ca|tout ca|la (?:suppression|modification|derniere (?:action|modification))))?|reviens(?: en arriere)?|retour(?: en arriere)?|remets(?: (?:le|la|les|ca))?(?: comme avant)?|comme (?:c etait )?avant|(?:ne )?(?:le |la |les |l )?(?:efface|supprime|change|enleve)(?: (?:le|la|les|ca))? pas|recupere(?: (?:le|la|les|ca))?)$",!0,!1,!1)
b7=B.b("^(?:on recommence(?: (?:tout|a zero))?|recommence(?:r)?(?: (?:tout|a zero))?|(?:repars|repartir|on repart) (?:de|a) zero|(?:efface|supprime|enleve|annule|oublie|vide)(?: (?:tout|la liste|tout ca))|tout effacer|tout supprimer|efface tout)$",!0,!1,!1)
b8=B.D(x.g,x.i)
for(b9=C.dMW.gdr(),b9=b9.gH(b9);b9.k();){c0=b9.gu()
c1=c0.a
b8.m(0,B.b("(?:^| )(?:"+(c1==="autre"?"":"(?:le|la|du|au|celui|celle|a|de|des)(?: (?:depense|achat|montant|truc|operation))? ")+")"+c1+"(?: (?:depense|achat|montant|truc|operation|entree|chose))?(?= |$)",!0,!1,!1),c0.b)}b8.m(0,B.b("(?:^| )avant ?-?derniere?(?= |$)",!0,!1,!1),D.l9)
b8.m(0,B.b("(?:^| )autre(?= (?:c|etait|est|en|avec|a|\\^|@)(?= |$)|$)",!0,!1,!1),D.l9)
return new A.a8x(new F.H6(c2,c3,c4,c5,c6),c7,c8,c9,w,v,u,t,s,q,p,o,n,r,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,B.b("(?:^| )(?:celui|celle|ceux|celles|achat|depense|truc|les|le|la) (?:de |a |des )(\\$?\\d+)(?= |$)",!0,!1,!1),B.b("(?:^| )ref (?:(?:en fait|en realite|finalement|aussi|juste|le|la|les|l|n|je|j|ca|c|ce|il|elle|on|ai|a|!) )*(?:etait|etaient|est|sont|ete|coute|coutait|fait|faisait|paye|payee|payes|a \\d|a \\$|pour \\d|pas|avec @|en @)(?= |$)|^(?:change|corrige|mets|modifie|passe|range|marque|remplace|rectifie|classe) ",!0,!1,!1),B.b("(?: |^)(?:sauf|a part|excepte|hormis|a exception de|mais pas)(?: (?:le|la|les|celui|celle|du|de|des|chez))* ([a-z].+)$",!0,!1,!1),B.b("^(?:garde|laisse|laisse_v|conserve|ne garde|note)(?: moi)? (?:juste|seulement|que|uniquement)|^(?:juste|seulement|uniquement) (?!la moitie|ma part)",!0,!1,!1),B.b("^(?:et )?(?:pour )?(?:ref ?)+(?:(?:c est|c etait|c|etait|est) )*(?:aussi|pareil|la meme chose|meme chose|egalement|non plus)$|^(?:aussi|pareil|pareil pour|meme chose pour|egalement) (?:ref ?)+$",!0,!1,!1),B.b("^(?:(?:c est|c etait|ca c est|ca c etait|ca|cela|c|ce|celui ci|celle ci|celui la_|celle la_) (?:(?:est|etait|a|fait|faisait|coute|m|en|pas|plutot|aurait du|devrait etre|devait etre|ete|plus exactement|exactement) )*(?=.)|(?:etait|etaient|est|sont)(?= )|(?:mets|change|corrige|modifie|passe|note|marque|range|classe|augmente|baisse|monte|descends|compte)(?: (?:le|la|les|ca|moi))(?= )|(?:change|corrige|modifie|augmente|baisse) |(?:(?:j ai |je )?(?:paye |juste |seulement |que )*ma part|(?:je |j |on )(?:l |les )(?:ai |a )(?:paye|payee|payes|regle_v|achete|achetee|achetes|pris|prise|fait)|(?:paye|payee|payes|regle_v|achete|achetee|reglee)(?= (?:en @|avec|par|@|\\^|chez|sur @)))|(?:paye|j ai paye|on a paye|regle_v|j ai regle_v|j ai) (?:(?:en|avec|par|sur) @|\\^)|(?:en fait|finalement) (?:c|ca))",!0,!1,!1),B.b("(?<![^ ])(?:ca|cela|c|ce|celui ci|celle ci|celui la_|celle la_|(?:mets|change|corrige|modifie|passe|note|marque|range|classe|augmente|baisse|monte|compte)(?: (?:le|la|les|ca|moi))?|je|j|on|l)(?![^ ])",!0,!1,!1),$.e_7(),A.el("^\\W*(?:et\\s+)?maintenant(?:\\s+(?:c'est|ce\\s+sont|\xe7a\\s+co\xfbte|je\\s+paie))?(?=\\s+\\d)|(?<![a-z\xe0-\xff\u0153'\u2019])(?:(?:et|mais|selon|d'apr\xe8s|sur|avec|en|regardant|je\\s+regarde|je\\s+vois|j'ai\\s+vu|je\\s+(?:re)?trouve|j'ai\\s+(?:re)?trouv\xe9)\\s+)*(?:la\\s+|le\\s+|l'|mon\\s+|ma\\s+)(?:total\\s+(?:du\\s+|de\\s+la\\s+))?(?:appli|application|app|site|page|compte|relev\xe9|relev\xe9\\s+de\\s+compte|banque|ticket|ticket\\s+de\\s+caisse|re\xe7u|papier|t\xe9l\xe9phone|facture|caissi\xe8re|caissier|serveuse|serveur|vendeuse|vendeur|patronne|caisse|machine|terminal|carte|pompe|compteur|addition|note|\xe9cran)(?!\\s+(?:de|du|d')\\s*[a-z\xe0-\xff])(?:\\s+(?:me\\s+)?(?:dit|disait|affiche|affichait|indique|indiquait|marque|marquait|montre|a\\s+pris|a\\s+d\xe9bit\xe9|a\\s+affich\xe9|a\\s+dit|je\\s+vois|j'ai\\s+vu|il\\s+y\\s+a|il\\s+y\\s+avait|y\\s+a|c'est\\s+marqu\xe9|c'est\\s+\xe9crit|c'est\\s+not\xe9))?(?![a-z\xe0-\xff\u0153])|(?<![a-z\xe0-\xff\u0153'\u2019])(?:\xe0\\s+la\\s+caisse\\s+)?(?:(?:ils|elles|il|elle|on)\\s+)(?:(?:m'|me\\s+|l'|en\\s+)?(?:ont|a)\\s+)(?:pris|d\xe9bit\xe9|compt\xe9|factur\xe9|demand\xe9|pr\xe9lev\xe9|fait\\s+payer)(?![a-z\xe0-\xff\u0153])|(?<![a-z\xe0-\xff\u0153'\u2019])(?:j'ai|on\\s+a)\\s+\xe9t\xe9\\s+(?:d\xe9bit\xe9|factur\xe9|pr\xe9lev\xe9)e?s?(?:\\s+de)?(?![a-z\xe0-\xff\u0153])|(?<![a-z\xe0-\xff\u0153'\u2019])(?:(?:je\\s+crois\\s+que\\s+)?j'ai\\s+(?:dit|fait)\\s+une\\s+(?:b\xeatise|erreur|connerie))(?![a-z\xe0-\xff\u0153])|(?<![a-z\xe0-\xff\u0153'\u2019])(?:je\\s+)?(?:(?:me\\s+suis|m'\xe9tais)\\s+(?:tromp\xe9e?|plant\xe9e?)|me\\s+trompe|(?:j')?ai\\s+confondu)(?:\\s+(?:de|dans|sur)\\s+(?:le\\s+|la\\s+)?(?:montant|prix|chiffre|somme|num\xe9ro))?(?![a-z\xe0-\xff\u0153])|(?<![a-z\xe0-\xff\u0153'\u2019])(?:j'ai|j'avais)\\s+(?:mal\\s+(?:lu|vu|dit|not\xe9|retenu|entendu|compris|regard\xe9)|dit\\s+n'importe\\s+quoi)(?![a-z\xe0-\xff\u0153])|(?<![a-z\xe0-\xff\u0153'\u2019])(?:je\\s+)?(?:ne\\s+)?(?:me\\s+(?:souvenais|rappelais)\\s+(?:mal|plus|pas\\s+bien)|savais\\s+plus)(?![a-z\xe0-\xff\u0153])|(?<![a-z\xe0-\xff\u0153'\u2019])(?:je\\s+(?:croyais|pensais)\\s+que\\s+(?:c'\xe9tait|\xe7a\\s+faisait)|je\\s+(?:croyais|pensais))(?:\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?)?(?:[\\s,]+mais)?(?![a-z\xe0-\xff\u0153])|(?<![a-z\xe0-\xff\u0153'\u2019])(?:je\\s+viens\\s+de\\s+(?:v\xe9rifier|regarder|voir)|(?:maintenant\\s+)?(?:que\\s+)?je\\s+(?:v\xe9rifie|regarde)|j'ai\\s+(?:v\xe9rifi\xe9|regard\xe9)|apr\xe8s\\s+v\xe9rification)(?![a-z\xe0-\xff\u0153])|(?<![a-z\xe0-\xff\u0153'\u2019])(?:en\\s+r\xe9alit\xe9|en\\s+vrai|au\\s+final|finalement|plus\\s+exactement|exactement|plut\xf4t|presque|oups|zut|mince|mon\\s+erreur|erreur\\s+de\\s+ma\\s+part|au\\s+taux\\s+du\\s+jour|(?:ils\\s+ont|\xe7a\\s+a)\\s+(?:augment\xe9|baiss\xe9)(?:\\s+les\\s+prix)?|(?:le\\s+)?(?:vrai\\s+)?(?:prix|total|montant)(?:\\s+(?:final|exact|r\xe9el))?\\s+(?:\xe9tait|est|c'\xe9tait|c'est|fait|faisait)(?:\\s+de)?|c'est\\s+(?:marqu\xe9|\xe9crit)|(?:l')?\xe9tiquette\\s+(?:dit|disait|indique|affiche)|[a-z\xe0-\xff\u0153&'\u2019-]+\\s+dit\\s+que)(?![a-z\xe0-\xff\u0153])"),A.el("(?<![a-z\xe0-\xff\u0153'\u2019])(?:pay\xe9\\s+(?:avec|par)|j'ai\\s+donn\xe9|donn\xe9|billet|retir\xe9|retrait|distributeur|bancomat|au\\s+lieu|avant|monnaie|rendu|rends|rembours\xe9e?s?|rembourse|pourboire|moins|plus|de\\s+plus|r\xe9duction|remise|chacune?|chaque|personnes?|minutes?|heures?|vir\xe9|virement|vers\xe9|salaire|paie|pr\xeat\xe9)(?![a-z\xe0-\xff\u0153])|%"),A.el("^\\W*(?:(?:non|ah|mais|attends|\xe7a|le\\s+pourboire|la\\s+livraison|la\\s+taxe)[\\s,]+)*(?:(?:c'\xe9tait|c'est|\xe9tait|\xe9taient|est|sont)\\s+)?(?:d\xe9j\xe0\\s+)(?:comprise?s?|incluse?s?|dedans|compt\xe9|compt\xe9e)\\W*$"),$.e_6(),$.e_5(),B.b("(?:^| )(?:echange|inverse|intervertis) (?:les (?:2 |deux )?)?(?:montants|prix|sommes)(?= |$)|^(?:(?:c|est|etait|non|,|!+) )*(?:l )?inverse$",!0,!1,!1),B.b("^(?:et )?(?:encore )?(?:un|une|1) (?:autre|deuxieme|second|seconde) (?:a|pour) \\$?\\d+$",!0,!1,!1),B.b("^(?:(?:c.est|c.etait|non|c) )*(?:l.inverse|inverse|le contraire|contraire|dans autre sens|autre sens|a envers)$",!0,!1,!1),B.b("(?:^| )(?:(?:partag\\w*|divis\\w*|split\\w*|repart\\w*|separ\\w*|a partager|a diviser|on (?:etait|est))(?: (?!en @)\\S+){0,3}? (?:entre|en|par|a)(?: les)? (\\d+)|on (?:etait|est) (\\d+)|entre (\\d+)|(?:juste |seulement )?(?:la )?moitie(?: moitie)?|(?:partag\\w*|divis\\w*|split\\w*)(?: (?:avec|en deux)(?: \\S+){0,2})?)(?= |$)",!0,!1,!1),B.b("^(?:(?:et|le|la|mets|note|ajoute|rajoute|ca) )*(?:encore une fois|(?:encore )?la meme chose|a nouveau|de nouveau|(?:2|deux) fois|encore un|encore une|encore un autre|un autre|une autre|autre|pareil|le meme|la meme|repete(?: ca)?|double(?: le| la| ca)?|refais(?: la meme)?|rebelote)(?: \\^)?$",!0,!1,!1),B.b("\\d (?:de plus|en plus|de pourboire|supplementaires?|de rab)(?= |$)|(?:^| )(?:plus|ajoute|rajoute|ajoutes|avec) (?:encore |les |ca )?\\$?\\d+|pourboire (?:de )?\\$?\\d+|(?:augmente|monte)(?: (?:le|la|ca))? de \\$?\\d+",!0,!1,!1),B.b("\\d (?:de moins|en moins|de reduction|de remise|de rabais)(?= |$)|(?:^| )(?:moins|enleve|retire|deduis|soustrais|retranche)(?: (?:lui|y|en))? (?:encore |les )?\\$?\\d+|(?:reduction|bon|coupon|remise|rabais|avoir) (?:de )?\\$?\\d+|(?:baisse|diminue|reduis|descends)(?: (?:le|la|ca))? de \\$?\\d+",!0,!1,!1),B.b("^[^\\d$]*\\$?\\d+ (?:et |, )?(?:pas|au lieu de|et non|et pas) ",!0,!1,!1),B.b("(?:^| )(?:pas|au lieu de|de|etait|non) (?:de |a )?\\$?\\d+(?: mais)?|\\d (?:a|mais|en|par|plutot) (?:c est |c etait |a )?\\$?\\d+",!0,!1,!1),B.b("(?:^| )(?:exactement|pile|tout rond|plutot|en tout|precisement|au total|en fait|finalement|mets|mettre|disons|devrait etre|aurait du etre)(?= |$)",!0,!1,!1),B.b("^(?:dont|dedans|la_ dedans|la_ dessus|dessus|sur ca|parmi (?:ca|eux)|y compris|inclus|(?:il )?y a(?:vait)?) (?=.*\\d)|^\\$?\\d+ (?:(?:la_ )?dedans|(?:la_ )?dessus|de ca|c etait (?:pour|du|de|des)|(?:etaient|etait|sont) (?:pour|du|de|des))(?= )",!0,!1,!1),B.b("(?:^| )(?:un revenu|revenu|une rentree|rentree|un remboursement|un gain|(?:on |ils )?me (?:l |les )?(?:a|ont) (?:donne|paye|rendu|rembourse)s?|une entree d argent)(?= |$)",!0,!1,!1),B.b("(?:^| )(?:une depense|depense)(?= |$)",!0,!1,!1),B.b("(?:^| )(?:arrondis?(?: (?:le|la|ca))?|arrondi)(?= |$)",!0,!1,!1),B.b("^(?:(?:mets|change|passe|range|classe|note|le|la|les|l|ca|c|est|etait|sont|va|vont|devrait|aller|etre|compte|plutot|ce|moi) )*(?:en|dans|a|au|comme|sous|pour|vers)(?= )",!0,!1,!1),B.b("^(?:(?:appelle|la|le|nomme|elle s|s|appelle|qui|appelee|nommee|ce serait|c|est|plutot|du nom de|pour|mets|avec|nom) )*((?:[a-z][^ ]+)(?: (?:et |de |du )?[a-z][^ ]+)?)$",!0,!1,!1),F.dM("faux fausse mauvais mauvaise trompe trompee erreur correct correcte change modifie corrige range classe rectifie remplace marque passe mets categorie depense achat operation entree entree_ liste devrait devait aurait moitie partage partagee divise divisee split avec reduction rabais remise bon coupon avoir pourboire compris inclus incluse tva exactement precisement pile arrondi arrondis revenu ajoute rajoute augmente baisse monte descends plus moins enleve retire parfait genial super top nickel chouette cool drole faim soif chaud froid pluie attention probleme moment sur doute faute blague vrai verite marrant fatigue important confondu confondue reflechir voir tete nom appelle nomme\naccord souviens rappelle savais semble recu_ montant mieux encore repete double refais dedans dessus dont date restaurant_ laisse tomber oublie zero truc trucs chose choses fini fin suite tranquille belle heure\n"),A.el("(?<![a-z\xe0-\xff\u0153'])(?:et|ou|de|du|des|en|le|la|les|l'|d'|un|une|mon|ma|mes|avec|par|pour|\xe0|au|aux|depuis|jusqu'\xe0|jusqu'en|sur|sous|entre|chez|dans|que|qui|chaque|tous|toutes|tous les|toutes les|plus|moins|euh|heu|hum|non|pardon|attends|mais|puis|ensuite|apr\xe8s|aussi|j'ai|ai|(?<!livret\\s)a|on|je|nous|me|m'a|c'\xe9tait|c'est|\xe9tait|\xe9taient|est|sont|\xe7a fait|pay\xe9|achet\xe9|d\xe9pens\xe9|pris|efface|supprime|enl\xe8ve|retire|change|corrige|mets|mets-le|mets-la|cr\xe9e|cr\xe9er|ajoute|nouvelle|nouveau|cat\xe9gorie|appel\xe9e|presque|environ|rendu|rembours\xe9|note|ce|cette|ont|lui|leur|dont|pas|en fait|finalement|donn\xe9|re\xe7u|co\xfbt\xe9|m'ont)[\\s.,!?\u2026]*$"),B.b("(?:^| )(?:regroupe(?:r)?|fusionne(?:r)?|rassemble|reunis|en une seule|ensemble en une|mets (?:tout |ca |les )*ensemble|tout ensemble|en un seul)(?= |$)",!0,!1,!1),B.b("^(?:non )?(?:laisse(?: (?:le|la|les|ca|tomber))?|laisse comme ca|garde (?:le|la|les|ca)|plutot pas|finalement non|(?:ne )?(?:le |la |l |les )?(?:efface|supprime|enleve|retire)(?: (?:le|la|les|ca))? pas|remets (?:le|la|les|ca))$",!0,!1,!1),A.el("^\\W*(?:(?:d\xe8s|et|de|du|des|\xe0|au|en|avec|par|pour|chez|dans|sur|dernier|derni\xe8re|pass\xe9|pass\xe9e|depuis|jusqu'\xe0|jusqu'en|qui)(?:\\s|$)|d'|l'|moins\\s+\\d+\\s*(?:%|pour\\s*cent))"),A.el("^\\W*(?:(?:euh|heu|ben|bah|et|\xe7a|c'\xe9tait|c'est|fait|faisait|pour|\xe0|a|environ|je|crois|pense|co\xfbt\xe9|genre|disons|moins|que|en|tout|pile|j'ai|pay\xe9|donc|oui|voil\xe0)\\W+)*(?:\u20ac\\s*)?\\d+(?:[.,\\s]\\d{1,2})?\\s*(?:\u20ac|euros?|balles)?(?:\\s*(?:et\\s+)?\\d{1,2}(?:\\s*centimes)?)?(?:\\W+(?:je|crois|pense|environ|s'il|te|pla\xeet|\xe0|peu|pr\xe8s|en|tout|pile))*\\W*$"),A.el("^\\W*(?:(?:\xe0|vers|jusqu'\xe0|d\xe8s|avant|apr\xe8s|il est|pour)\\s+)?(?:\\d{1,2}\\s?h(?:\\s?\\d\\d)?|\\d{1,2}\\s+heures?(?:\\s+\\d\\d)?|(?:une|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|onze|douze)\\s+heures?|(?<=\\s)\\d{1,2}:\\d\\d|midi|minuit)(?:\\s+(?:et|moins)\\s+(?:demie?|quart|le quart|dix|cinq|vingt))?(?:\\s+(?:du matin|du soir|de l'apr\xe8s-midi|avec\\s+\\S+|chez\\s+\\S+|au\\s+\\S+))?\\W*$"),A.el("^\\W*(?:(?:attends?|une?|minute|seconde|moment|instant|voyons|voir|euh+|heu+|hum+|mm+|hm+|ah|ben|bah|bon|laisse-moi|laisse|moi|r\xe9fl\xe9chir|regarder|je regarde|c'\xe9tait (?:combien|quoi)|quoi d'autre|comment d\xe9j\xe0|ok|d'accord|merci|voil\xe0|c'est tout|c'est bon|rien d'autre|alors)(?![a-z\xe0-\xff'])\\W*)+$|^\\W*(?:(?:oui|non|ch\xe9ri|ch\xe9rie|maman|papa)\\W+)*(?:j'arrive|je te rappelle(?: (?:plus tard|apr\xe8s))?|tu m'entends|qu'est-ce que tu dis)\\W*$|^\\W*(?:(?:au|\xe0|en|sur)\\s+)?(?:le\\s+|la\\s+|l')?(?:quai|pompe|porte|voie|rang|rang\xe9e|si\xe8ge|chambre|\xe9tage|all\xe9e|caisse|sortie|salle|gate|ligne)\\s+(?:num\xe9ro\\s+)?\\d{1,3}(?:\\W+s'il (?:vous|te) pla\xeet)?\\W*$|^\\W*(?:(?:\xe0|pour)\\s+)?(?:la\\s+table\\s+\\d{1,2}(?:\\W+s'il (?:vous|te) pla\xeet)?|table\\s+\\d{1,2}\\W+s'il (?:vous|te) pla\xeet)\\W*$|^[^\\d]*(?<![a-z\xe0-\xff])(?:a|ont|ai|aura|f\xeate|f\xeatent)\\s+(?:d\xe9j\xe0\\s+|ses\\s+|leurs\\s+)?\\d{1,2}\\s+ans\\W*$|^\\W*(?:la |le )?(?:ligne|bus|tram|train|m\xe9tro)\\s+\\d{1,3}\\s+(?:arrive|part|est|passe)(?![a-z\xe0-\xff])[^\u20ac$]*$|^\\W*(?:prends?|prenez|tourne|c'est)\\s+(?:\xe0\\s+)?(?:la |le |l')(?:sortie|quai|porte|num\xe9ro|ligne)\\s+\\d{1,3}\\W*$|^\\W*(?:c'est|voil\xe0)\\s+(?:le|la)\\s+\\d{1,3}\\s+qui\\s+\\D+$|^[^\\d]*(?<![a-z\xe0-\xff])(?:attention|il y a|reste|pr\xeate?s?\\s+dans|revenez\\s+dans)\\s+(?:[a-z\xe0-\xff ]+\\s)?\\d{1,3}\\s+(?:marches|minutes|heures|jours|semaines|gens|personnes|places)\\W*$|^\\W*(?:et |mais )?la prochaine fois(?![a-z\xe0-\xff]).*$|^\\W*(?:le |la )?[a-z\xe0-\xff-]+ (?:est |\xe9tait )?gratuite? aujourd'hui\\W*$|^[^\\d]*(?:mis|mets|mettre) la table\\W*$|^\\W*voiture\\s+\\d{1,2}[\\s,]+(?:place|si\xe8ge)\\s+\\d{1,3}\\W*$|^[^\\d]*(?<![a-z\xe0-\xff])\\d{1,3}\\s+(?:chiffres|kilom\xe8tres|personnes devant|degr\xe9s)(?![a-z\xe0-\xff])\\D*$|^[^\\d]*(?<![a-z\xe0-\xff])(?:p\xe8ses?|p\xe8sent)\\s+\\d{1,3}\\s+(?:kilos?|kg|grammes)\\W*$|^\\W*(?:la )?(?:caisse|porte)\\s+\\d{1,2}\\s+est\\s+\\D*$|^\\W*(?:on|je|il|elle|c')\\s*(?:est|suis|habite)\\s+au\\s+(?:num\xe9ro\\s+)?\\d{1,4}\\W*$|^\\W*(?:une?|deux|trois|quatre|\\d)\\s+(?:comprim\xe9s?|gouttes?|g\xe9lules?|cachets?|fois)\\s+par\\s+jour\\W*$|^[^\\d]*(?<![a-z\xe0-\xff])(?:part|partent|rendez-vous|arrive|arrivent|commence|ouvre|ouvrent|ferme|ferment|voit|retrouve|finit)\\s+(?:\xe0|dans)\\s+\\d{1,2}(?:\\s*(?:[:.h]\\s*\\d\\d|heures?|h|minutes?|min))*(?:\\s+et\\s+(?:quart|demie))?\\W*$"),A.el("(?<![a-z\xe0-\xff\u0153'\u2019])(?:rendu|remis|rembours\xe9e?s?|rembourse|rend|donn\xe9|d\xe9pens\xe9|pay\xe9|r\xe9gl\xe9|pr\xeat\xe9|offert|gagn\xe9|perdu|encaiss\xe9|touch\xe9|claqu\xe9)(?![a-z\xe0-\xff\u0153]).*\\d|[\u20ac$]\\s*\\d|\\d\\s*\u20ac|(?<![a-z\xe0-\xff\u0153'\u2019])(?:euros?|balles|centimes)(?![a-z\xe0-\xff\u0153])|\\d\\s*(?:%|pour\\s*cents?(?![a-z\xe0-\xff\u0153]))|^\\W*(?:et|aussi|puis)\\s+(?:(?:pour|de|du|des|en|le|la|les|un|une|chez|au)\\s+|l'|d')*[a-z\xe0-\xff\u0153-]{4,}\\s+\\d[\\d.,]*\\W*$"),A.el("(?<![a-z\xe0-\xff\u0153'\u2019])(?:le|du)\\s+(?:\\d{1,2}|1er)\\W*$"))},
cvy:function cvy(){},
a8x:function a8x(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1){var _=this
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
_.at=p
_.ax=q
_.ay=r
_.ch=s
_.CW=t
_.cx=u
_.cy=v
_.fr=w
_.fy=a0
_.go=a1
_.id=a2
_.k1=a3
_.k2=a4
_.k3=a5
_.k4=a6
_.p1=a7
_.p2=a8
_.p3=a9
_.p4=b0
_.R8=b1
_.RG=b2
_.x1=b3
_.x2=b4
_.xr=b5
_.y1=b6
_.aE=b7
_.bc=b8
_.K=b9
_.ag=c0
_.a9=c1
_.al=c2
_.ak=c3
_.aA=c4
_.aC=c5
_.ao=c6
_.aR=c7
_.aQ=c8
_.bd=c9
_.cG=d0
_.cR=d1
_.cA=d2
_.cN=d3
_.ba=d4
_.aU=d5
_.cT=d6
_.dl=d7
_.d4=d8
_.aX=d9
_.d8=e0
_.eq=e1
_.dK=e2
_.dJ=e3
_.R=e4
_.eJ=e5
_.M=e6
_.ac=e7
_.Z=e8
_.bw=e9
_.bA=f0
_.cO=f1
_.dd=f2
_.ex=f3
_.fE=f4
_.fO=f5
_.dm=f6
_.eh=f7
_.er=f8
_.eW=f9
_.j7=g0
_.jV=g1},
aLw:function aLw(){},
aLx:function aLx(){},
aLy:function aLy(){},
aLJ:function aLJ(){},
aLU:function aLU(){},
aLV:function aLV(){},
aLW:function aLW(){},
aLX:function aLX(){},
aLY:function aLY(){},
aLZ:function aLZ(){},
aM_:function aM_(){},
aLz:function aLz(){},
aLA:function aLA(){},
aLB:function aLB(){},
aLC:function aLC(){},
aLD:function aLD(){},
aLE:function aLE(){},
aLF:function aLF(){},
aLG:function aLG(){},
aLH:function aLH(){},
aLI:function aLI(){},
aLK:function aLK(){},
aLL:function aLL(){},
aLM:function aLM(){},
aLN:function aLN(){},
aLO:function aLO(){},
aLP:function aLP(){},
aLQ:function aLQ(){},
aLR:function aLR(){},
aLS:function aLS(){},
aLT:function aLT(){},
dT(d){return B.b(d,!1,!1,!1)},
LK(d){var w=B.aZ(d,null)
return w==null?E.b.bs(C.daJ,d.toLowerCase()):w},
jM(d){var w=B.b("[\u20ac$]",!0,!1,!1),v=B.C(d,w,"")
if(E.c.j(v,",")){w=B.C(v,".","")
w=B.C(w,",",".")}else{w=B.b("\\.(?=\\d{3}(?!\\d))",!0,!1,!1)
w=B.C(v,w,"")}return B.cE(w)},
LS(d,e,f,g){var w,v=A.jM(e)-A.jM(f)
if(v>0){w=E.h.ar(v,2)
w=B.C(w,".",",")+g}else{w=d.h(0,0)
w.toString}return w},
csx(d,e){var w=E.h.ar(A.jM(d)*(100-B.aq(e,null))/100,2)
return B.C(w,".",",")},
egA(d){var w=B.b("[,\\s]+",!0,!1,!1)
return new B.o(B.d(E.c.U(B.C(d,w," ")).split(" "),x.s),new A.crh(),x.U).gt(0)},
crh:function crh(){},
cFI:function cFI(){},
cFJ:function cFJ(){},
cFK:function cFK(){},
cFV:function cFV(){},
cG5:function cG5(){},
cGg:function cGg(){},
cGp:function cGp(){},
cGq:function cGq(){},
cGr:function cGr(){},
cGs:function cGs(){},
cGt:function cGt(){},
cFL:function cFL(){},
cFM:function cFM(){},
cFN:function cFN(){},
cFO:function cFO(){},
cFP:function cFP(){},
cFQ:function cFQ(){},
cFR:function cFR(){},
cFS:function cFS(){},
cFT:function cFT(){},
cFU:function cFU(){},
cFW:function cFW(){},
cFX:function cFX(){},
cFY:function cFY(){},
cFZ:function cFZ(){},
cG_:function cG_(){},
cG0:function cG0(){},
cG1:function cG1(){},
cG2:function cG2(){},
cG3:function cG3(){},
cG4:function cG4(){},
cG6:function cG6(){},
cG7:function cG7(){},
cG8:function cG8(){},
cG9:function cG9(){},
cGa:function cGa(){},
cGb:function cGb(){},
cGc:function cGc(){},
cGd:function cGd(){},
cGe:function cGe(){},
cGf:function cGf(){},
cGh:function cGh(){},
cGi:function cGi(){},
cGj:function cGj(){},
cGk:function cGk(){},
cGl:function cGl(){},
cGm:function cGm(){},
cGn:function cGn(){},
cGo:function cGo(){},
diI(d,e){var w,v,u,t,s,r,q,p=new A.cAc(d)
if(J.q(p.$1(e),"quatre")&&J.cXb(p.$1(e+1),"vingt")){w=e+2
v=80}else{v=C.WA.h(0,p.$1(e))
w=v!=null?e+1:e}u=new A.cAd(p)
t=new A.cAe()
if(v==null){s=u.$1(w)
return s==null?null:new B.c(w+t.$1(s)-e,s)}r=v===60||v===80?19:9
q=J.q(p.$1(w),"et")?1:0
p=w+q
s=u.$1(p)
u=!1
if(s!=null)if(s>0)if(s<=r)u=q===0||s===1||s===11
if(u)return new B.c(p+t.$1(s)-e,v+s)
return new B.c(w-e,v)},
d1E(d,e){var w,v,u,t,s=A.diI(d,e),r=!1
if(s!=null){w=s.b
if(w>1)if(w<20){w=e+s.a
if(w<d.length){r=d[w]
r=r==="cent"||r==="cents"}}}if(r){v=s.b*100
u=e+s.a+1}else{if(e<d.length&&d[e]==="cent")u=e+1
else return s
v=100}t=A.diI(d,u)
return t==null||t.b===0?new B.c(u-e,v):new B.c(u+t.a-e,v+t.b)},
eiQ(d,e){var w,v,u,t,s=new A.cAy(d)
if(s.$1(e)){w=A.d1E(d,e+1)
return w==null||w.b>=1000?M.a0C:new B.c(1+w.a,1000+w.b)}v=A.d1E(d,e)
if(v==null)return null
u=v.a
t=e+u
if(s.$1(t)&&v.b>1){w=A.d1E(d,t+1)
if(w!=null&&w.b<1000)return new B.c(u+1+w.a,v.b*1000+w.b)
return new B.c(u+1,v.b*1000)}return v},
egk(d,e,f){var w,v=d.toLowerCase(),u=C.dNy.h(0,v)
if(u==null)u=G.dt(v)
if(d!=="Metro")w=v==="metro"&&$.hi==="CAD"
else w=!0
if(w)return"metro_super"
if(e==="chez"&&C.Wu.ad(u)){w=C.Wu.h(0,u)
w.toString
return w}A:{if("boulanger"===u&&d[0]==="B"&&e.length!==0){w="boulanger_shop"
break A}if("orange"===u){w=e==="une"?"orange_fruit":"orange_mobile"
break A}if("paris"===u&&e!=="ici"&&e!=="mes"&&e!=="des"&&!E.c.ab(f,"sport")){w="paris_ville"
break A}if("gaz"===u&&$.hi==="CAD"){w="gaz_auto"
break A}if("casino"===u&&e!=="au"&&e!=="le"){w="casino_super"
break A}if("printemps"===u&&e==="au"&&!E.c.ab(f,B.b("derni|pass|proch",!0,!1,!1))){w="printemps_shop"
break A}w=u
break A}return w},
elb(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=B.b("[\u2018\u2019\xb4`]",!0,!1,!1)
g=B.C(d,g,"'")
w=B.b('[\u201c\u201d"\xab\xbb\u2013\u2014()]',!0,!1,!1)
g=B.ap(B.ap(B.C(g,w," "),B.b("(?<![\\d.,])(\\d{1,3})[\\u00a0\\u202f](?=\\d{3}(?!\\d))",!0,!1,!1),new A.cGv(),h),B.b("(?<![\\d.,])(\\d) (?=\\d{3}(?!\\d))|(?<![\\d.,])(\\d{2,3}) (?=000(?!\\d))",!0,!1,!1),new A.cGw(),h)
w=B.b("[\xa0\u202f]",!0,!1,!1)
v=B.C(g,w," ")
g=$.dWU()
g=B.C(v,g,"centimes")
w=$.dOw()
v=B.C(g,w," ")
for(g=$.dSW(),w=g.length,u=0;u<g.length;g.length===w||(0,B.p)(g),++u){t=g[u]
v=B.ap(v,t.a,t.b,h)}g=$.dWY()
v=B.ap(B.C(v,g," "),$.dPB(),new A.cGx(),h)
g=$.dUZ().b5(0,v)
s=B.x(g,B.G(g).i("v.E"))
r=B.d([],x.t)
q=new A.cGu(s)
for(g=B.bj(s,0,x.F),w=J.a0(g.a),g=g.b,t=new B.bP(w,g);t.k();){p=t.c
p=p>=0?new B.c(g+p,w.gu()):B.a5(B.aW())
o=p.a
n=p.b
p=n.b
m=p[0]
m.toString
l=E.c.U(m)
if(p[2]!=null)A.egL(r,n,l)
else{p=B.b("^[.,;:!?]$",!0,!1,!1)
if(p.b.test(l))r.push(new G.aw(D.bn,l,B.es(",;:",l,0)?",":".",0,h,!1,!1,!1,0,h,!1,h,!1,!1))
else{if(B.b("^[dl]'(?=.)",!1,!1,!1).q(l)!=null){k=E.c.a8(l,2)
j=B.aC(r)
if(l[0].toLowerCase()==="l"||j==null||j.a!==D.am||j.w)l=k}else k=l
i=A.egk(k,q.$1(o-1),q.$1(o+1))
p=B.b("_(?:Station|Resto)$",!0,!1,!1)
p=B.fZ(l,p,"",0)
p=B.C(p,"_"," ")
r.push(G.h7(p,i,$.ME().b.j(0,i)||i==="&"))}}}return new G.kV(A.eiS(A.eiX(A.ej2(A.egE(r)))))},
egE(d){var w,v,u,t,s,r,q,p,o,n=B.d([],x.t)
for(w=B.bj(d,0,x.D),v=J.a0(w.a),w=w.b,u=new B.bP(v,w);u.k();){t=u.c
t=t>=0?new B.c(w+t,v.gu()):B.a5(B.aW())
s=t.a
r=t.b
t=!1
if(r.c==="neuf")if(s>0){q=s-1
p=d[q]
if(p.a===D.am)if(!p.w)if(!C.zp.ad(p.c))if(!C.WA.ad(d[q].c)){q=s+1
if(q<d.length)if(d[q].a!==D.T){p=B.b("^(?:a|pour|chez)$",!0,!1,!1)
o=d[q]
if(!p.b.test(o.c)){if(d[q].a===D.bn){t=s+2
t=t<d.length&&d[t].a===D.T}}else t=!0}else t=!0}}if(t)n.push(G.h7(r.b,"neufs",!0))
else n.push(r)}return n},
eiS(d){var w,v,u,t,s,r,q,p,o,n,m,l
for(w=x.t,v=0;u=v+1,u<d.length;v=u){t=d[u]
s=!0
if(d[v].c==="les")if(!t.f){r=t.e
if((r==null?0:r)>=2){r.toString
s=r>5}}if(s)continue
s=v>0
if(s){r=B.b("^tou(?:s|tes)$",!0,!1,!1)
q=d[v-1]
p=r.b.test(q.c)}else p=!1
o=p?v-1:v
r=v+2
if(r<d.length){q=B.b("^(?:depenses|achats|operations|trucs|choses)$",!0,!1,!1)
n=d[r]
q=q.b.test(n.c)}else q=!1
if(q)E.b.dR(d,r)
m=r<d.length?d[r]:null
if(s&&d[v-1].c==="entre")continue
s=m==null
l=s?null:B.b("^(premier|dernier)e?s",!0,!1,!1).q(m.c)
if(l!=null){s=v+3
r=G.fQ(E.b.b3(d,o,s))
E.b.dg(d,o,s,B.d([G.h7(r,(l.b[1]==="premier"?"first":"last")+"_"+B.e(t.e),!0)],w))
continue}if(!s){s=m.a
q=!0
if(s!==D.T)if(!(s===D.am&&!m.w)){s=B.b("^(?:de|du|des|mois|semaines?|jours|ans|trimestres)$",!0,!1,!1)
q=m.c
s=s.b.test(q)}else s=q
else s=q}else s=!1
if(s)continue
E.b.dg(d,o,r,B.d([G.h7(G.fQ(E.b.b3(d,o,r)),"tous",!0)],w))}return d},
egL(d,e,f){var w,v,u,t,s,r,q,p=null,o=e.b,n=o[2]
n.toString
w=o[4]
v=w==null?p:E.c.U(w).toLowerCase()
if(v==="%"){d.push(I.rN)
return}u=B.b("[.,:'](\\d{1,2})$",!0,!1,!1).q(n)
w=!1
if(v!=null)if(v!=="k")w=u==null||v!=="e"
if(w){d.push(G.h7(f,n+"_",!0))
return}t=o[1]!=null||o[3]!=null||v==="e"
o=u==null
if(o)w=n
else w=E.c.P(n,0,u.b.index)
s=B.b("[.,']",!0,!1,!1)
r=B.C(w,s,"")
w=r.length
if(w>7){d.push(G.h7(f,"long_number",!0))
return}q=B.aq(r,p)*100
if(!o){s=u.b[1]
s.toString
q+=B.aq(E.c.nA(s,2,"0"),p)}if(v==="k")d.push(G.eQ(D.T,f,q*1000,0,!1,"",!0,!1,!1,p,p,p,!0))
else if(!o||w!==n.length)d.push(G.eQ(D.T,f,q,0,!1,"",!0,!1,!1,p,p,p,!0))
else d.push(G.eQ(D.T,f,q,0,!1,"",t,!1,!1,p,B.aq(r,p),p,!1))},
ej2(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=B.d([],x.t)
for(w=x.s,v=0;v<d.length;++v){u=d[v]
if(u.a!==D.am){h.push(u)
continue}t=B.aC(h)
s=u.c
r=!1
if(s==="mille")if(t!=null){r=t.e
r=r!=null&&!t.r&&r<1000}if(r){h.pop()
s=t.e
s.toString
q=s*1000
p=v+1
o=p<d.length?d[p].e:i
if(o!=null&&o>=100&&o<1000){q+=o
v=p}h.push(new G.aw(D.T,t.b+" mille","",q*100,q,!1,!0,!1,0,i,!1,i,!1,!1))
continue}n=B.d([],w)
m=v
for(;;){if(!(m<d.length&&d[m].a===D.am))break
n.push(d[m].c);++m}l=A.eiQ(n,0)
if(l==null){h.push(u)
continue}k=l.a
q=l.b
r=v+k
j=r<d.length?d[r].c:""
if(q<2&&k===1&&s!=="zero"){s=$.ayi()
if(!(s.b.test(j)&&j!=="e")){s=$.d6v()
s=s.b.test(j)||j==="virgule"}else s=!0
if(!s){h.push(u)
continue}}h.push(new G.aw(D.T,G.fQ(E.b.b3(d,v,r)),"",q*100,q,!1,q>=100,!1,0,i,!1,i,!1,!1))
v+=k-1}return h},
eiX(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=null,a4="^quarts?$",a5="^[a-z]",a6=B.d([],x.t),a7=new A.cAI(b0),a8=new A.cAR(b0),a9=new A.cAM()
for(w=0;w<b0.length;++w){v=b0[w]
if(v.a!==D.T){a6.push(v)
continue}u=v.e
if(u==null){a6.push(v)
u=$.ayi()
t=w+1
s=a7.$1(t)
if(u.b.test(s))w=t
continue}s=$.d6v()
r=w+1
q=a7.$1(r)
s=s.b
if(s.test(q)){a6.push(a9.$2(v.b,u))
w=r
continue}if(!v.f){q=$.ayi()
p=a7.$1(r)
o=q.b.test(p)}else o=!0
q=$.ayi()
p=a7.$1(r)
q=q.b
if(q.test(p))++r
if(J.q(a7.$1(r),"et")){p=B.b("^demie?$",!0,!1,!1)
n=a7.$1(r+1)
p=p.b.test(n)}else p=!1
if(p){a6.push(a9.$2(v.b,v.d+50))
w=r+1
t=w+1
u=a7.$1(t)
if(q.test(u))w=t
continue}if(J.q(a7.$1(r),"et")){p=B.b(a4,!0,!1,!1)
n=a7.$1(r+1)
p=p.b.test(n)}else p=!1
if(p)m=new B.c(25,r+1)
else{p=!1
if(J.q(a7.$1(r),"et")){n=a8.$1(r+1)
if((n==null?a3:n.e)===3){p=B.b(a4,!0,!1,!1)
n=a7.$1(r+2)
p=p.b.test(n)}}m=p?new B.c(75,r+2):a3}if(m!=null){a6.push(a9.$2(v.b,v.d+m.a))
w=m.b
t=w+1
u=a7.$1(t)
if(q.test(u))w=t
continue}p=B.b("^(?:virgule|et)$",!0,!1,!1)
n=a7.$1(r)
l=p.b.test(n)?r+1:r
p=a8.$1(l)
k=(p==null?a3:p.e)===0&&a8.$1(l+1)!=null
if(k)++l
j=a8.$1(l)
if(j!=null){p=j.e
p.toString
p=p<100&&u<1e4}else p=!1
if(p){t=l+1
p=a7.$1(t)
i=s.test(p)
s=j.e
s.toString
h=!0
if(s<10)if(!k){p=B.b("^\\d\\d$",!0,!1,!1)
n=j.b
p=p.b.test(n)
h=p}if(!j.f){p=a7.$1(t)
g=q.test(p)}else g=!0
p=B.b("^(?:le|du|entre|les)$",!0,!1,!1)
n=w-1
f=a7.$1(n)
e=p.b.test(f)
d=a7.$1(t)
if(A.dhI(b0,w))a0=A.diw(b0,d==="de"||d==="en"?l+2:t)
else a0=!1
p=!1
switch(a7.$1(r)){case"virgule":p=!0
break
case"et":if(!i){f=B.b(a5,!0,!1,!1)
a1=G.dt(v.b)
if(f.b.test(a1)){f=B.b(a5,!0,!1,!1)
a1=G.dt(j.b)
if(f.b.test(a1))if(!o)if(s>=25)if(E.e.S(s,5)===0||E.e.S(s,10)===9)if(!J.q(a7.$1(n),"entre"))p=!(A.dhI(b0,w)&&A.diw(b0,t))}}else p=!0
break
default:if(!(i&&o)){if(h)if(!e)if(!J.q(a7.$1(n),"pas"))if(!g||!o){if(!o){n=B.b(a5,!0,!1,!1)
f=G.dt(v.b)
n=n.b.test(f)
f=B.b(a5,!0,!1,!1)
a1=G.dt(j.b)
n=n===f.b.test(a1)}else n=!0
if(n){n=$.dYx()
if(!n.b.test(d)){if(a0){p=B.b(a5,!0,!1,!1)
n=G.dt(v.b)
if(p.b.test(n)){p=B.b(a5,!0,!1,!1)
n=G.dt(j.b)
p=p.b.test(n)}else p=!1
p=!p}else p=!1
p=!p}}}}else p=!0
break}if(p){a2=J.q(a7.$1(r),"virgule")
u=j.b
if(a2&&!h)s*=10
a6.push(a9.$2(v.b+" "+u,v.d+s))
if(!i)u=q.test(d)
else u=!0
w=u?t:l
continue}}a6.push(o?new G.aw(D.T,v.b,"",v.d,u,!0,v.r,!1,0,a3,!1,a3,!1,!1):v)
w=r-1}return a6},
dhI(d,e){var w,v,u
for(w=e-1;w>=0;--w){v=d[w]
u=v.a
if(u===D.T||u===D.bn)return!1
if(u===D.am&&!v.w)return!0}return!1},
diw(d,e){var w,v,u=d.length
if(e<u){w=d[e]
w=w.a!==D.am||w.w}else w=!0
if(w)return!1
v=e
for(;;){if(!(v<u&&d[v].a!==D.bn))break
if(d[v].a===D.T)return!1;++v}return!0},
cAc:function cAc(d){this.a=d},
cAd:function cAd(d){this.a=d},
cAe:function cAe(){},
cAy:function cAy(d){this.a=d},
cri:function cri(){},
crj:function crj(){},
cru:function cru(){},
crF:function crF(){},
crQ:function crQ(){},
cs0:function cs0(){},
csb:function csb(){},
csj:function csj(){},
csk:function csk(){},
csl:function csl(){},
crk:function crk(){},
crl:function crl(){},
crm:function crm(){},
crn:function crn(){},
cro:function cro(){},
crp:function crp(){},
crq:function crq(){},
crr:function crr(){},
crs:function crs(){},
crt:function crt(){},
crv:function crv(){},
crw:function crw(){},
crx:function crx(){},
cry:function cry(){},
crz:function crz(){},
crA:function crA(){},
crB:function crB(){},
crC:function crC(){},
crD:function crD(){},
crE:function crE(){},
crG:function crG(){},
crH:function crH(){},
cGv:function cGv(){},
cGw:function cGw(){},
cGx:function cGx(){},
cGu:function cGu(d){this.a=d},
cAI:function cAI(d){this.a=d},
cAR:function cAR(d){this.a=d},
cAM:function cAM(){},
eda(d,e,f,g){var w,v,u,t=B.H(x.N)
for(w=g.split(","),v=w.length,u=0;u<v;++u)t.D(0,E.c.U(w[u]))
w=$.Au()
t.C(0,w.h(0,d).b)
return new F.u4(e,t,w.h(0,d).c)},
ela(d){var w=d.length,v=w>4
if(v&&E.c.bH(d,"eaux"))return E.c.P(d,0,w-1)
if(v&&E.c.bH(d,"eux"))return E.c.P(d,0,w-1)
if(w>5&&E.c.bH(d,"aux"))return E.c.P(d,0,w-2)+"l"
return w>3&&E.c.bH(d,"s")?E.c.P(d,0,w-1):d},
dho(d){var w,v,u,t,s,r,q,p,o,n,m,l,k="(?<![\\w\xe0-\xff])[dl]'(?=[a-z\xe0-\xff\u0153])",j=x.s,i=B.d([],j)
for(w=E.c.U(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){t=w[u]
s=E.c.bs(t,":")
r=E.c.P(t,0,s)
q=B.d([],j)
for(s=E.c.a8(t,s+1).split(","),p=s.length,o=0;o<p;++o){n=s[o]
m=B.b(k,!0,!1,!1)
m=B.d([B.C(n,m,"")],j)
if(B.es(n,"-",0)){l=B.b(k,!0,!1,!1)
l=B.C(n,l,"")
m.push(B.C(l,"-"," "))}E.b.C(q,m)}i.push(r+":"+E.b.aa(q,","))}return E.b.aa(i,"\n")}},C,N
J=c[1]
B=c[0]
E=c[2]
H=c[36]
K=c[35]
G=c[24]
D=c[38]
L=c[43]
F=c[22]
I=c[40]
M=c[41]
A=a.updateHolder(c[16],A)
C=c[42]
N=c[44]
A.a8x.prototype={
geE(){return $.ME()},
f_(d){return A.elb(d)},
wn(d){var w=G.dt(d)
return G.h7(d,w,$.ME().b.j(0,w)||w==="&")},
tk(d,e){return A.el9(d,e)},
Sy(d,e){return A.djt(d,e)},
P_(d){var w,v=B.b("(?<![^ ])(?:(?:le |au |du )?(\\d{1,2}_?|premier|dernier jour))(?![^ ])",!0,!1,!1).q(d)
if(v==null)w=null
else{w=v.b[1]
w.toString
w=A.LM(w)}return w},
Hx(d){var w=B.b("(?:s|[ae]ux)$",!0,!1,!1)
return w.b.test(d)},
FW(d){return B.f8(d)+"[sx]?"},
Ja(d){var w,v=B.d([],x.s),u=d.length
if(u>4){w=B.b("(?:s|eaux)$",!0,!1,!1)
w=w.b.test(d)}else w=!1
if(w)v.push(E.c.P(d,0,u-1))
return v},
gjZ(d){return this.a},
gSz(){return this.b},
gQM(){return this.c},
gSa(){return this.d},
gQS(){return this.e},
gIN(){return this.r},
gSn(){return this.w},
gQG(){return this.x},
gPn(){return this.y},
gQV(){return this.z},
gPM(){return this.Q},
gQv(){return"categorie"},
gQN(){return this.at},
gSF(){return this.ax},
gHk(){return this.ay},
gQu(){return this.ch},
grs(){return this.CW},
gSL(){return this.cx},
gQR(){return this.cy},
gRC(){return C.d8j},
gI_(){return"avec|en|par|de|du|des|depuis|a|au|aux|sur|via|vers|pour|entre|dans|et|pas|non|tout|tous|c|est|etait|deux|,|\\.|!!?|@|^"},
gCx(){return"(?:le|la|les|mon|ma|mes|un|notre)"},
gRD(){return this.fr},
gG3(){return"(?:revolut|lydia|sumeria|n26|bnp|bnp paribas|societe generale|credit agricole|credit mutuel|cic|lcl|caisse epargne|banque postale|banque populaire|boursorama|boursobank|fortuneo|hello bank|orange bank|monabanq|nickel|wise|vivid|bunq|klarna|apple pay|google pay|twint|payconiq|wero|paylib|interac|paypal|pay pal|especes|liquide|cash|epargne|livret(?: [a-z]+)?|compte(?: [a-z]+)?|carte(?: [a-z]+)?|tirelire)"},
gSv(){return this.fy},
gQf(){return this.go},
gJb(){return this.id},
gPO(){return this.k1},
gIL(){return this.k2},
gQP(){return this.k3},
gwf(){return this.k4},
gIl(){return"Pourboire"},
gzg(){return this.p1},
gSN(){return this.p2},
gP6(){return this.p3},
gSm(){return this.p4},
gQJ(){return this.R8},
gOi(){return this.RG},
gyx(){return"de|du|depuis|des"},
gwg(){return"a|au|aux|vers|sur|dans"},
gyH(){return"en"},
gxV(){return this.x1},
gJ6(){return this.x2},
gRm(){return this.xr},
gHP(){return this.y1},
gQr(){return"(?:c |ca |le |la |les |l )?(?:c etait|c est|etait|etaient|est|sont|a coute|ont coute|coute|coutait|fait|faisait|paye|j ai|aussi|mets|change)"},
gyN(){return this.aE},
gjB(){return this.bc},
goS(){return this.K},
gwk(){return this.ag},
gDk(){return this.a9},
gzi(){return this.al},
gIi(){return this.ak},
gI8(){return"(?:(?:le|la|les|l|du|de|des|au|a|mon|ma|mes|chez|un|une|celui|celle|truc|achat|pour|cette|ce) )*"},
gRU(){return this.aA},
gGO(){return this.aC},
gRk(){return this.ao},
gOb(){return this.aR},
gCj(){return this.aQ},
gI2(){return this.bd},
gJ7(){return this.cG},
gQO(){return this.cR},
gQQ(){return this.cA},
gSK(){return this.cN},
gRv(){return this.ba},
gRu(){return this.aU},
gJn(){return this.cT},
gOd(){return this.dl},
gtU(d){return this.d4},
gDb(){return this.aX},
gSu(){return this.d8},
gHH(){return this.eq},
gHr(){return this.dK},
gPJ(){return this.dJ},
gIS(){return this.R},
gPu(){return this.eJ},
gHT(){return this.M},
gQU(){return this.ac},
gQT(){return this.Z},
gSd(){return this.bw},
gCA(){return this.bA},
gS_(){return this.cO},
gzG(){return this.dd},
gvU(){return this.ex},
gQH(){return this.fE},
gQt(){return this.fO},
gD5(){return this.dm},
gCu(){return this.eh},
gOD(){return this.er},
gSJ(){return this.eW},
gQF(){return this.j7},
gPr(){return this.jV}}
var z=a.updateTypes(["z<aw>(cH,z<aw>)","z<aw>?(cH,z<aw>)","r(aw)","~(j,z<aw>?(cH,z<aw>))","z<aw>(k,z<aw>)","z<aw>(eb,k,z<aw>{start:a_?})","z<aw>?(j,z<aw>[k])","z<aw>?(j?,j,z<aw>)","z<aw>(cH,aw)","z<aw>?(aw,a_?)","aw?(k)","aw(j,k)","j(j)"])
A.cFj.prototype={
$1(d){var w=this.a
return E.e.a5(B.en(B.J(w),B.U(w),B.aa(w),0,0,0,0,0).dq(B.en(B.J(d),B.U(d),B.aa(d),0,0,0,0,0)).a,864e8)},
$S:89}
A.cFH.prototype={
$2(d,e){return B.d([G.eQ(D.cf,G.fQ(e),0,d,!1,"",!1,!1,!1,null,null,null,!1)],x.t)},
$S:z+4}
A.cFG.prototype={
$2(d,e){return this.a.bX(B.b("(?<![^ ])(?:"+d+")(?![^ ])",!0,!1,!1),e)},
$S:z+3}
A.cFk.prototype={
$2(d,e){return B.d([],x.t)},
$S:z+0}
A.cFl.prototype={
$2(d,e){return this.a.$2(2,e)},
$S:z+0}
A.cFm.prototype={
$2(d,e){return this.a.$2(1,e)},
$S:z+0}
A.cFx.prototype={
$2(d,e){return this.a.$2(-2,e)},
$S:z+0}
A.cFz.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+0}
A.cFA.prototype={
$2(d,e){return B.d([],x.t)},
$S:z+0}
A.cFB.prototype={
$2(d,e){return this.a.$2(-1,e)},
$S:z+0}
A.cFC.prototype={
$2(d,e){var w,v=this,u=d.b,t=u[1]
t.toString
w=B.aZ(t,null)
if(w==null)w=1
u=u[2]
if(u==="mois"){u=v.c
return v.a.$2(v.b.$1(A.pO(B.J(u),B.U(u)-w,B.aa(u))),e)}u=u
u.toString
u=E.c.ab(u,"s")?w*7:w
return v.a.$2(u,e)},
$S:z+0}
A.cFD.prototype={
$2(d,e){var w=d.b,v=w[1]
w=C.qf.h(0,v==null?w[2]:v)
w.toString
return this.a.$2(B.dG(this.b)-w+7,e)},
$S:z+0}
A.cFE.prototype={
$2(d,e){return this.a.$2(7,e)},
$S:z+0}
A.cFF.prototype={
$2(d,e){var w=this.b
w=E.e.S(B.dG(w)-6,7)===0?7:E.e.S(B.dG(w)-6,7)
return this.a.$2(w,e)},
$S:z+0}
A.cFn.prototype={
$2(d,e){var w,v=C.qf.h(0,d.b[1])
v.toString
w=E.e.S(v-B.dG(this.a),7)
v=w===0?-7:-w
return this.b.$2(v,e)},
$S:z+0}
A.cFo.prototype={
$2(d,e){return this.a.$2(-7,e)},
$S:z+0}
A.cFp.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+0}
A.cFq.prototype={
$2(d,e){var w,v,u=this,t=d.b,s=t[2]
s.toString
w=A.LM(s)
if(w==null)return null
s=C.kz.h(0,t[3])
s.toString
t=t[4]
t=B.aZ(t==null?"":t,null)
v=A.pO(t==null?B.J(u.a):t,s,w)
t=u.a
if(v.dZ(t))v=A.pO(B.J(t)-1,s,w)
return u.b.$2(u.c.$1(v),e)},
$S:z+1}
A.cFr.prototype={
$2(d,e){var w,v,u,t=B.d([],x.t)
for(w=e.length,v=0;v<e.length;e.length===w||(0,B.p)(e),++v){u=e[v]
t.push(u.a===D.T?G.h7(u.b,u.glM(),!0):u)}return t},
$S:z+0}
A.cFs.prototype={
$1(d){return d.y!=null},
$S:z+2}
A.cFt.prototype={
$2(d,e){var w=this.c
return this.a.$2(this.b.$1(A.pO(B.J(w),B.U(w)-1,B.aa(w))),e)},
$S:z+0}
A.cFu.prototype={
$2(d,e){var w,v,u,t,s=this,r=d.b,q=C.kz.h(0,r[2])
q.toString
w=s.a
if(q===B.U(w)&&E.b.gE(e).c==="de")return s.b.$2(0,e)
v=q>B.U(w)?1:0
u=B.J(w)-v
r=r[1]
switch(r==null?null:r[0]){case"m":r=B.ah(u,q,15,0,0,0,0)
break
case"f":r=B.ah(u,q+1,0,0,0,0,0)
break
default:r=B.ah(u,q,1,0,0,0,0)
break}t=s.c.$1(r)
return t>=0&&t<92?s.b.$2(t,e):null},
$S:z+1}
A.cFv.prototype={
$2(d,e){var w=d.b,v=w[1]
v.toString
v=B.aZ(v,null)
if(v==null)v=1
w=w[2]
w.toString
w=E.c.ab(w,"s")?7:1
return this.a.$2(-v*w,e)},
$S:z+0}
A.cFw.prototype={
$2(d,e){var w,v=C.qf.h(0,d.b[1])
v.toString
w=E.e.S(B.dG(this.a)-v,7)
v=w===0?7:w
return this.b.$2(v,e)},
$S:z+0}
A.cFy.prototype={
$2(d,e){var w,v,u,t=this,s=t.a,r=E.b.bs(s.a,E.b.gE(e))
if(r>0){w=B.b("^(?:efface|supprime|enleve|retire|change|corrige|annule|garde|etait|sont)$",!0,!1,!1)
s=s.a[r-1]
s=w.b.test(s.c)}else s=!1
if(s)return null
s=d.b[1]
s.toString
v=A.LM(s)
if(v==null)return null
s=t.b
u=A.pO(B.J(s),B.U(s),v)
if(u.dZ(s))u=A.pO(B.J(s),B.U(s)-1,v)
return t.c.$2(t.d.$1(u),e)},
$S:z+1}
A.cxB.prototype={
$4$start(d,e,f,g){var w=G.fQ(f),v=g==null,u=v?this.a:g
return B.d([G.eQ(D.dA,w,0,0,!1,"",!1,!1,!1,null,null,new B.fc(d,e,u,null,!v),!1)],x.t)},
$3(d,e,f){return this.$4$start(d,e,f,null)},
$S:z+5}
A.cxw.prototype={
$2(d,e){return this.a.bX(B.b("(?<![^ ])(?:"+d+")(?![^ ])",!0,!1,!1),e)},
$S:z+3}
A.cxs.prototype={
$3(d,e,f){var w=A.LM(d)
return w==null?null:this.a.$4$start(E.az,f,e,A.dhP(this.b,w))},
$2(d,e){return this.$3(d,e,1)},
$S:z+6}
A.cwn.prototype={
$2(d,e){return B.d([G.eQ(D.dA,G.fQ(e),0,0,!1,"",!1,!0,!1,null,null,null,!1)],x.t)},
$S:z+0}
A.cwo.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+1}
A.cwp.prototype={
$2(d,e){var w=d.b,v=w[1]
if(v==null){w=w[2]
w.toString}else w=v
return this.a.$2(w,e)},
$S:z+1}
A.cwq.prototype={
$2(d,e){return this.a.$2("31",e)},
$S:z+1}
A.cwr.prototype={
$2(d,e){return this.a.$2("1",e)},
$S:z+1}
A.cws.prototype={
$2(d,e){var w=d.b,v=w[2]
v.toString
w=w[1]
w.toString
return this.a.$3(v,e,B.aq(w,null))},
$S:z+1}
A.cxR.prototype={
$3(d,e,f){var w,v,u,t=C.kz.h(0,e)
t.toString
w=d==null?1:A.LM(d)
if(w==null)return null
v=this.a
u=A.pO(B.J(v),t,w)
if(u.dD(v))u=A.pO(B.J(v)+1,t,w)
return this.b.$4$start(E.br,1,f,u)},
$S:z+7}
A.cwu.prototype={
$2(d,e){var w=d.b,v=w[1]
w=w[2]
w.toString
return this.a.$3(v,w,e)},
$S:z+1}
A.cwv.prototype={
$2(d,e){var w=d.b,v=w[1]
w=w[2]
w.toString
return this.a.$3(v,w,e)},
$S:z+1}
A.cww.prototype={
$2(d,e){var w=d.b,v=w[1]
w=w[2]
w.toString
return this.a.$3(v,w,e)},
$S:z+1}
A.cxL.prototype={
$1(d){var w=this.a,v=C.qf.h(0,d)
v.toString
return w.fe(B.cx(E.e.S(v-B.dG(w),7),0,0,0,0,0).a)},
$S:142}
A.cwx.prototype={
$2(d,e){var w=d.b,v=w[1]
v=B.aZ(v==null?"":v,null)
if(v==null)v=1
w=w[2]
w.toString
return this.a.$4$start(E.aN,v,e,this.b.$1(w))},
$S:z+0}
A.cwy.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$4$start(E.aN,2,e,this.b.$1(w))},
$S:z+0}
A.cwz.prototype={
$2(d,e){var w,v,u,t=this,s=d.b,r=s[1]
r.toString
w=B.aq(r,null)
v=s[2]
A:{u="jours"===v
if(u&&w===15){s=t.a.$3(E.aN,2,e)
break A}if(u&&E.e.S(w,7)===0){s=t.a.$3(E.aN,E.e.a5(w,7),e)
break A}if(u){s=t.a.$3(E.e_,w,e)
break A}if("semaines"===v){s=t.a.$3(E.aN,w,e)
break A}if("mois"===v){s=t.a.$3(E.az,w,e)
break A}s=t.a.$3(E.br,w,e)
break A}return s},
$S:z+0}
A.cwA.prototype={
$2(d,e){return this.a.$2("(?:"+d+")",new A.cvS(this.b,e))},
$S:141}
A.cvS.prototype={
$2(d,e){var w=this.b
return this.a.$3(w.a,w.b,e)},
$S:z+0}
A.cwB.prototype={
$2(d,e){var w,v,u=d.b[1]
u.toString
w=A.LM(u)
v=E.b.gE(e).y
if(w==null||v==null||v.e)return null
return this.a.$4$start(v.a,v.b,e,A.dhP(this.b,w))},
$S:z+1}
A.cwC.prototype={
$2(d,e){var w=B.A(e).i("o<1>"),v=B.x(new B.o(e,new A.cvQ(),w),w.i("v.E"))
if(v.length===0)return B.d([E.b.gE(e)],x.t)
w=B.a3(new B.o(v,new A.cvR(),B.A(v).i("o<1>")))
return B.d([w==null?E.b.gE(v):w],x.t)},
$S:z+0}
A.cvQ.prototype={
$1(d){return d.y!=null},
$S:z+2}
A.cvR.prototype={
$1(d){return d.y.e},
$S:z+2}
A.cxF.prototype={
$2(d,e){var w,v,u,t,s,r=this,q=e.y
q.toString
w=d.b
v=w[3]
u=A.LM(v==null?"":v)
if(u==null)u=q.e?B.aa(q.c):1
if(w[2]!=null){w=r.a
t=B.ah(B.J(w),B.U(w),B.aa(w)+1,0,0,0,0)}else{v=w[4]
if(v==null){w=r.a
t=A.pO(B.J(w),B.U(w)+1,u)}else{v=C.kz.h(0,v)
v.toString
w=w[5]
s=B.aZ(w==null?"":w,null)
w=s==null
t=A.pO(w?B.J(r.a):s,v,u)
if(w&&t.dD(r.a))t=A.pO(B.J(r.a)+1,v,u)}}return r.b.$4$start(q.a,q.b,B.d([e],x.t),t)},
$S:z+8}
A.cxO.prototype={
$1(d){return d.b[1].split(" ").length},
$S:97}
A.cwD.prototype={
$2(d,e){var w
if(E.b.gE(e).y==null)return null
w=B.x(this.a.$2(d,E.b.gE(e)),x.D)
E.b.C(w,E.b.b3(e,1,e.length-this.b.$1(d)))
return w},
$S:z+1}
A.cwF.prototype={
$2(d,e){var w
if(E.b.gG(e).y==null)return null
w=B.x(E.b.b3(e,this.a.$1(d),e.length-1),x.D)
E.b.C(w,this.b.$2(d,E.b.gG(e)))
return w},
$S:z+1}
A.cxn.prototype={
$2(d,e){var w=d.y
if(w==null||e==null)return null
return B.d([G.eQ(D.dA,d.b,0,0,!1,"",!1,!1,!1,null,null,new B.fc(w.a,w.b,w.c,e,w.e),!1)],x.t)},
$S:z+9}
A.cwG.prototype={
$2(d,e){var w=E.b.gE(e),v=d.b[0]
v.toString
return this.a.$2(w,A.djt(E.c.a8(v,2),this.b))},
$S:z+1}
A.cwH.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
t.toString
w=B.aq(t,null)
t=E.b.gE(e).y
v=t==null?null:t.c
if(v==null)v=this.a
t=E.b.gE(e)
switch(u[2]){case"semaines":u=v.fe(B.cx(7*w-1,0,0,0,0,0).a)
break
case"ans":u=B.ah(B.J(v)+w,B.U(v),B.aa(v)-1,0,0,0,0)
break
default:u=B.ah(B.J(v),B.U(v)+w,B.aa(v)-1,0,0,0,0)
break}return this.b.$2(t,u)},
$S:z+1}
A.cvy.prototype={
$1(d){var w
if(d.h(0,0)==="'")w="['\u2019]"
else{w=d.h(0,0)
w.toString}return w},
$S:0}
A.aLw.prototype={
$1(d){return", non, "+B.e(d.h(0,1))},
$S:0}
A.aLx.prototype={
$1(d){return"moiti\xe9"},
$S:0}
A.aLy.prototype={
$1(d){var w=B.b("^(?:hier|liquide|esp\xe8ces|\xe7a|date|montant|cat\xe9gorie)$",!0,!1,!1),v=d.h(0,1).toLowerCase()
if(w.b.test(v)){w=d.h(0,0)
w.toString}else w="c'\xe9tait pas "+B.e(d.h(0,1))+", c'\xe9tait "+B.e(d.h(0,2))
return w},
$S:0}
A.aLJ.prototype={
$1(d){return"ma part "},
$S:0}
A.aLU.prototype={
$1(d){return"dedans "},
$S:0}
A.aLV.prototype={
$1(d){return"supprime "+B.e(d.h(0,1))},
$S:0}
A.aLW.prototype={
$1(d){return"partag\xe9 entre "+B.e(d.h(0,1))},
$S:0}
A.aLX.prototype={
$1(d){return""},
$S:0}
A.aLY.prototype={
$1(d){return""},
$S:0}
A.aLZ.prototype={
$1(d){return""},
$S:0}
A.aM_.prototype={
$1(d){var w=d.h(0,1)
w.toString
return w},
$S:0}
A.aLz.prototype={
$1(d){return", supprime \xe7a"},
$S:0}
A.aLA.prototype={
$1(d){return"supprime \xe7a"},
$S:0}
A.aLB.prototype={
$1(d){return"\xe9tait \xe0 "},
$S:0}
A.aLC.prototype={
$1(d){return"\xe9tait \xe0 "},
$S:0}
A.aLD.prototype={
$1(d){return"dont "+B.e(d.h(0,1))+" pour un cadeau"},
$S:0}
A.aLE.prototype={
$1(d){return B.e(d.h(0,1))+" et encore "+B.e(d.h(0,2))},
$S:0}
A.aLF.prototype={
$1(d){return" et encore "+B.e(d.h(0,1))},
$S:0}
A.aLG.prototype={
$1(d){return B.e(d.h(0,2))+" fois "+B.e(d.h(0,1))},
$S:0}
A.aLH.prototype={
$1(d){return"c'\xe9tait "},
$S:0}
A.aLI.prototype={
$1(d){return"mets-le "},
$S:0}
A.aLK.prototype={
$1(d){return"non "},
$S:0}
A.aLL.prototype={
$1(d){return B.e(d.h(0,0))+","},
$S:0}
A.aLM.prototype={
$1(d){return", "+B.e(d.h(0,2))+" c'\xe9tait "+B.e(d.h(0,1))},
$S:0}
A.aLN.prototype={
$1(d){return"encore une fois"},
$S:0}
A.aLO.prototype={
$1(d){return"moins "+B.e(d.h(0,1))},
$S:0}
A.aLP.prototype={
$1(d){var w=d.h(0,3)
w.toString
return w},
$S:0}
A.aLQ.prototype={
$1(d){var w=d.h(0,3)
w.toString
return w},
$S:0}
A.aLR.prototype={
$1(d){var w=d.h(0,2)
w.toString
return"pour "+w},
$S:0}
A.aLS.prototype={
$1(d){var w=B.b("mets|c'|pas|non|change|\xe9tait",!0,!1,!1),v=d.h(0,1).toLowerCase()
if(w.b.test(v)){w=d.h(0,0)
w.toString}else w=B.e(d.h(0,1))+B.e(d.h(0,2))
return w},
$S:0}
A.aLT.prototype={
$1(d){var w,v=$.ME(),u=d.h(0,2)
u.toString
w=v.z
if(w.h(0,v.h5(u))!=null){u=d.h(0,3)
u.toString
u=w.h(0,v.h5(u))==null
v=u}else v=!0
if(v){v=d.h(0,0)
v.toString}else v=B.e(d.h(0,2))+" "+B.e(d.h(0,4))+", "+B.e(d.h(0,3))+" "+B.e(d.h(0,5))
return v},
$S:0}
A.crh.prototype={
$1(d){return!C.eR0.j(0,d)},
$S:3}
A.cFI.prototype={
$1(d){return"moins "+B.e(d.h(0,1))},
$S:0}
A.cFJ.prototype={
$1(d){var w=d.h(0,1)
return"supprime "+B.e(w==null?d.h(0,2):w)},
$S:0}
A.cFK.prototype={
$1(d){return" rembourse"},
$S:0}
A.cFV.prototype={
$1(d){return"avec le pourboire "+B.e(d.h(0,1))},
$S:0}
A.cG5.prototype={
$1(d){return"avec le pourboire "+B.e(d.h(0,1))},
$S:0}
A.cGg.prototype={
$1(d){return""},
$S:0}
A.cGp.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
w=d.h(0,2)
w.toString
return A.csx(v,w)},
$S:0}
A.cGq.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
w=d.h(0,2)
w.toString
return A.csx(v,w)},
$S:0}
A.cGr.prototype={
$1(d){var w=d.h(0,1)
w.toString
return A.csx(w,"50")},
$S:0}
A.cGs.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
w=d.h(0,2)
w.toString
return A.LS(d,v,w,"")},
$S:0}
A.cGt.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
w=d.h(0,2)
w.toString
return A.LS(d,v,w,"")},
$S:0}
A.cFL.prototype={
$1(d){return B.e(d.h(0,1))+" de moins"},
$S:0}
A.cFM.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
v=A.jM(v)
w=d.h(0,2)
w.toString
if(v<A.jM(w)){v=d.h(0,1)
v.toString}else{v=d.h(0,0)
v.toString}return v},
$S:0}
A.cFN.prototype={
$1(d){var w,v=d.h(0,2)
v.toString
v=A.jM(v)
w=d.h(0,1)
w.toString
if(v<A.jM(w)){v=d.h(0,2)
v.toString}else{v=d.h(0,0)
v.toString}return v},
$S:0}
A.cFO.prototype={
$1(d){var w,v,u=d.h(0,1)
u.toString
w=d.h(0,3)
w.toString
v=d.h(0,2)
v.toString
return A.LS(d,u,w,v)},
$S:0}
A.cFP.prototype={
$1(d){var w,v=d.h(0,2)
v.toString
v=A.jM(v)
w=d.h(0,1)
w.toString
if(v>A.jM(w)){v=d.h(0,1)
v.toString}else{v=d.h(0,0)
v.toString}return v},
$S:0}
A.cFQ.prototype={
$1(d){var w,v,u=d.h(0,3)
u.toString
w=$.ME()
if(w.z.h(0,w.h5(u))==null){u=$.dQE()
w=d.h(0,0)
w.toString
u=u.b.test(w)}else u=!0
if(u){u=d.h(0,0)
u.toString}else{u=d.h(0,1)
u.toString
w=d.h(0,4)
w.toString
v=d.h(0,2)
v.toString
v=A.LS(d,u,w,v)
u=v}return u},
$S:0}
A.cFR.prototype={
$1(d){var w,v=d.h(0,3)
v.toString
v=A.jM(v)
w=d.h(0,1)
w.toString
if(v<A.jM(w))v=B.e(d.h(0,3))+B.e(d.h(0,2))
else{v=d.h(0,0)
v.toString}return v},
$S:0}
A.cFS.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
v=A.jM(v)
w=d.h(0,2)
w.toString
w=E.h.ar(v/A.LK(w),2)
return B.C(w,".",",")},
$S:0}
A.cFT.prototype={
$1(d){return""},
$S:0}
A.cFU.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
v=A.jM(v)
w=d.h(0,2)
w.toString
w=E.h.ar(v/A.LK(w),2)
return B.C(w,".",",")},
$S:0}
A.cFW.prototype={
$1(d){var w=d.h(0,1)
w.toString
return"partag\xe9 entre "+(A.LK(w)+1)},
$S:0}
A.cFX.prototype={
$1(d){var w,v=d.h(0,2)
v.toString
v=A.jM(v)
w=d.h(0,1)
w.toString
if(v>A.jM(w)){v=d.h(0,2)
v.toString}else{v=d.h(0,0)
v.toString}return v},
$S:0}
A.cFY.prototype={
$1(d){return"moiti\xe9"},
$S:0}
A.cFZ.prototype={
$1(d){return""},
$S:0}
A.cG_.prototype={
$1(d){return"la facture"},
$S:0}
A.cG0.prototype={
$1(d){return"la facture"},
$S:0}
A.cG1.prototype={
$1(d){return"et"},
$S:0}
A.cG2.prototype={
$1(d){return""},
$S:0}
A.cG3.prototype={
$1(d){return"c'\xe9tait "+B.e(d.h(0,1))},
$S:0}
A.cG4.prototype={
$1(d){return"supprime \xe7a"},
$S:0}
A.cG6.prototype={
$1(d){var w=d.h(0,1)
return"divis\xe9 par "+((w==null?d.h(0,2):w)==="tiers"?3:4)},
$S:0}
A.cG7.prototype={
$1(d){return"avec le pourboire "+B.e(d.h(0,1))},
$S:0}
A.cG8.prototype={
$1(d){var w,v=d.h(0,2)
v.toString
w=$.ME()
if(w.z.h(0,w.h5(v))!=null){v=d.h(0,0)
v.toString}else{v=d.h(0,1)
v.toString
w=d.h(0,3)
w.toString
w=A.LS(d,v,w,"")
v=w}return v},
$S:0}
A.cG9.prototype={
$1(d){var w=d.h(0,1)
w.toString
return"partag\xe9 entre "+A.LK(w)},
$S:0}
A.cGa.prototype={
$1(d){var w=d.h(0,2)
w.toString
return w},
$S:0}
A.cGb.prototype={
$1(d){var w=d.h(0,1)
w.toString
return A.csx(w,"50")},
$S:0}
A.cGc.prototype={
$1(d){return" en liquide"},
$S:0}
A.cGd.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
v=A.jM(v)
w=d.h(0,2)
w.toString
w=E.h.ar(v/A.LK(w),2)
return B.C(w,".",",")},
$S:0}
A.cGe.prototype={
$1(d){var w,v,u=d.h(0,1)
u.toString
w=d.h(0,3)
w.toString
v=d.h(0,2)
v.toString
return A.LS(d,u,w,v)},
$S:0}
A.cGf.prototype={
$1(d){var w,v=d.h(0,2)
v.toString
v=A.jM(v)
w=d.h(0,1)
w.toString
if(v<A.jM(w)){v=d.h(0,2)
v.toString}else{v=d.h(0,0)
v.toString}return v},
$S:0}
A.cGh.prototype={
$1(d){var w,v,u=d.h(0,1)
u.toString
u=A.jM(u)
w=d.h(0,2)
w.toString
w=A.LK(w)
v=d.h(0,2)
v.toString
v=E.h.ar(u*(w-1)/A.LK(v),2)
return B.C(v,".",",")},
$S:0}
A.cGi.prototype={
$1(d){return B.e(d.h(0,1))+" de moins"},
$S:0}
A.cGj.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
v=A.jM(v)
w=d.h(0,2)
w.toString
w=E.h.ar(v*(100+B.aq(w,null))/100,2)
return B.C(w,".",",")},
$S:0}
A.cGk.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
w=d.h(0,2)
w.toString
return A.LS(d,v,w,"")},
$S:0}
A.cGl.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
v=A.jM(v)
w=d.h(0,2)
w.toString
w=E.h.ar(v/(A.egA(w)+1),2)
return B.C(w,".",",")},
$S:0}
A.cGm.prototype={
$1(d){return"pay\xe9 facture d'eau"},
$S:0}
A.cGn.prototype={
$1(d){return""},
$S:0}
A.cGo.prototype={
$1(d){return B.e(d.h(0,1))+" de moins"},
$S:0}
A.cAc.prototype={
$1(d){var w=this.a
return d<w.length?w[d]:""},
$S:41}
A.cAd.prototype={
$1(d){var w,v=this.a,u=C.zp.h(0,v.$1(d))
if(u===10){w=C.zp.h(0,v.$1(d+1))
if(w!=null&&w>6&&w<10)return 10+w}return u},
$S:1319}
A.cAe.prototype={
$1(d){return d>16?2:1},
$S:26}
A.cAy.prototype={
$1(d){var w=this.a
if(d<w.length){w=w[d]
w=w==="mille"||w==="mil"}else w=!1
return w},
$S:17}
A.cri.prototype={
$1(d){return"aujourd_hui"},
$S:0}
A.crj.prototype={
$1(d){return"avant_hier"},
$S:0}
A.cru.prototype={
$1(d){return"apres_demain"},
$S:0}
A.crF.prototype={
$1(d){return"apres_midi"},
$S:0}
A.crQ.prototype={
$1(d){return"quelqu_un"},
$S:0}
A.cs0.prototype={
$1(d){return"Five_Guys"},
$S:0}
A.csb.prototype={
$1(d){return B.e(d.h(0,1))+" Total_Station"},
$S:0}
A.csj.prototype={
$1(d){return"abonnement"},
$S:0}
A.csk.prototype={
$1(d){return"Trade Republic"},
$S:0}
A.csl.prototype={
$1(d){return"Optical Center"},
$S:0}
A.crk.prototype={
$1(d){return"Intersport"},
$S:0}
A.crl.prototype={
$1(d){return"Norauto"},
$S:0}
A.crm.prototype={
$1(d){return" "},
$S:0}
A.crn.prototype={
$1(d){return B.e(C.Wq.h(0,d.h(0,1).toLowerCase()))+" "},
$S:0}
A.cro.prototype={
$1(d){return" "},
$S:0}
A.crp.prototype={
$1(d){return" "},
$S:0}
A.crq.prototype={
$1(d){return"une paire de"},
$S:0}
A.crr.prototype={
$1(d){return""},
$S:0}
A.crs.prototype={
$1(d){return" "},
$S:0}
A.crt.prototype={
$1(d){return"moiti\xe9"},
$S:0}
A.crv.prototype={
$1(d){return"50 centimes"},
$S:0}
A.crw.prototype={
$1(d){return" "},
$S:0}
A.crx.prototype={
$1(d){return" "},
$S:0}
A.cry.prototype={
$1(d){return" "},
$S:0}
A.crz.prototype={
$1(d){return"aujourd_hui"},
$S:0}
A.crA.prototype={
$1(d){return"Biocoop"},
$S:0}
A.crB.prototype={
$1(d){return""},
$S:0}
A.crC.prototype={
$1(d){return"Cora_Resto"},
$S:0}
A.crD.prototype={
$1(d){return"Tim Hortons"},
$S:0}
A.crE.prototype={
$1(d){return"puis"},
$S:0}
A.crG.prototype={
$1(d){return"monnaie"},
$S:0}
A.crH.prototype={
$1(d){return E.c.ab(d.h(0,0).toLowerCase(),"h")?"H&M":"C&A"},
$S:0}
A.cGv.prototype={
$1(d){return B.e(d.h(0,1))+"."},
$S:0}
A.cGw.prototype={
$1(d){var w=d.h(0,1)
return B.e(w==null?d.h(0,2):w)+"."},
$S:0}
A.cGx.prototype={
$1(d){return B.e(d.h(0,1))+" "},
$S:0}
A.cGu.prototype={
$1(d){var w
if(d<0||d>=this.a.length)w=""
else{w=this.a[d].b[0]
w.toString
w=G.dt(E.c.U(w))}return w},
$S:41}
A.cAI.prototype={
$1(d){return d>=0&&d<this.a.length?this.a[d].c:""},
$S:41}
A.cAR.prototype={
$1(d){var w,v=!1
if(d>=0){w=this.a
if(d<w.length){v=w[d]
v=v.a===D.T&&v.e!=null}}return v?this.a[d]:null},
$S:z+10}
A.cAM.prototype={
$2(d,e){return G.eQ(D.T,d,e,0,!1,"",!0,!1,!1,null,null,null,!0)},
$S:z+11};(function installTearOffs(){var w=a._static_1
w(A,"elc","ela",12)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(B.j6,[A.cFj,A.cFs,A.cxB,A.cxs,A.cxR,A.cxL,A.cvQ,A.cvR,A.cxO,A.cvy,A.aLw,A.aLx,A.aLy,A.aLJ,A.aLU,A.aLV,A.aLW,A.aLX,A.aLY,A.aLZ,A.aM_,A.aLz,A.aLA,A.aLB,A.aLC,A.aLD,A.aLE,A.aLF,A.aLG,A.aLH,A.aLI,A.aLK,A.aLL,A.aLM,A.aLN,A.aLO,A.aLP,A.aLQ,A.aLR,A.aLS,A.aLT,A.crh,A.cFI,A.cFJ,A.cFK,A.cFV,A.cG5,A.cGg,A.cGp,A.cGq,A.cGr,A.cGs,A.cGt,A.cFL,A.cFM,A.cFN,A.cFO,A.cFP,A.cFQ,A.cFR,A.cFS,A.cFT,A.cFU,A.cFW,A.cFX,A.cFY,A.cFZ,A.cG_,A.cG0,A.cG1,A.cG2,A.cG3,A.cG4,A.cG6,A.cG7,A.cG8,A.cG9,A.cGa,A.cGb,A.cGc,A.cGd,A.cGe,A.cGf,A.cGh,A.cGi,A.cGj,A.cGk,A.cGl,A.cGm,A.cGn,A.cGo,A.cAc,A.cAd,A.cAe,A.cAy,A.cri,A.crj,A.cru,A.crF,A.crQ,A.cs0,A.csb,A.csj,A.csk,A.csl,A.crk,A.crl,A.crm,A.crn,A.cro,A.crp,A.crq,A.crr,A.crs,A.crt,A.crv,A.crw,A.crx,A.cry,A.crz,A.crA,A.crB,A.crC,A.crD,A.crE,A.crG,A.crH,A.cGv,A.cGw,A.cGx,A.cGu,A.cAI,A.cAR])
w(B.lU,[A.cFH,A.cFG,A.cFk,A.cFl,A.cFm,A.cFx,A.cFz,A.cFA,A.cFB,A.cFC,A.cFD,A.cFE,A.cFF,A.cFn,A.cFo,A.cFp,A.cFq,A.cFr,A.cFt,A.cFu,A.cFv,A.cFw,A.cFy,A.cxw,A.cwn,A.cwo,A.cwp,A.cwq,A.cwr,A.cws,A.cwu,A.cwv,A.cww,A.cwx,A.cwy,A.cwz,A.cwA,A.cvS,A.cwB,A.cwC,A.cxF,A.cwD,A.cwF,A.cxn,A.cwG,A.cwH,A.cAM])
v(A.a8x,F.r2)})()
B.wO(b.typeUniverse,JSON.parse('{"a8x":{"r2":[]}}'))
var y={d:"(?:jusqu(?:e|en|a| (?:a|en|au))?|se termine en|finit en|s arrete en|fin en)(?: (?:a|au|en))?(?: la)?(?: fin(?: du mois)?)?(?: de)? (?:"}
var x=(function rtii(){var w=B.a4
return{w:w("Y<j,j>"),I:w("Y<j,k>"),X:w("F<cW>"),s:w("F<j>"),t:w("F<aw>"),a:w("+(cW,j(e_))"),g:w("cW"),F:w("cH"),N:w("j"),D:w("aw"),U:w("o<j>"),i:w("kz")}})();(function constants(){var w=a.makeConstList
C.eaY=new B.c(D.cN,"l'addition(?: (?:\xe9tait|est|de|du)(?= )|(?= ?\\d))")
C.eFj=new B.c(D.fW,"(?:j'ai |je )?(?:pay\xe9|paie|paye|pris|prends) (?:que |juste |seulement )?{f} (?:de l'addition|de la note|du total)(?: d(?:e|u))?")
C.eoI=new B.c(D.em,"(?:(?:avec|moins|\xe0|eu) )*{f} (?:de (?:r\xe9duction|remise|rabais)|du prix)")
C.e7F=new B.c(D.dw,"(?:\xe0|divis\xe9 (?:par|en)|entre) {n}~(?:donc|soit|\xe7a fait) {s}(?: chacun)?")
C.eji=new B.c(D.dw,"(?<=\\d[^\\d]+\\d\\d? ?(?:%|pour ?cents?|pourcents?)[^\\d]*)(?:donc |soit |\xe7a fait |pay\xe9 |j'ai pay\xe9 )+{s}")
C.eCM=new B.c(D.dw,"(?:donc |soit |\xe7a fait )?{s} (?:avec le pourboire|pourboire compris)(?! ?\\d)")
C.edY=new B.c(D.dw,"avec (?:la livraison|les frais(?: de port)?) {s}")
C.ez0=new B.c(D.cN,"(?<=\\d.*)(?:et )?(?:j'ai )?pay\xe9 avec {s}(?= ?$)")
C.e7W=new B.c(D.cN,"(?:apr\xe8s|avec) (?:la |une )?(?:r\xe9duction|r\xe9duc|remise|rabais|ristourne) de {s}(?=.*\\d)(?= ?,)")
C.eIf=new B.c(D.dw,"(?:(?:mais|et|donc|c'\xe9tait|c'est|je|l'ai|les ai|avec la (?:r\xe9duction|r\xe9duc|remise|rabais|ristourne)|avec le bon|au final|finalement|\xe0 la caisse|en caisse|en solde|en promo|une|sold\xe9e?s?|baiss\xe9e?s?|r\xe9duite?s?|eue?s?|pay\xe9e?s?|\xe0|pour) )*(?:avec la (?:r\xe9duction|r\xe9duc|remise|rabais|ristourne)|avec le bon|au final|finalement|\xe0 la caisse|en caisse|sold\xe9e?s? \xe0|en solde \xe0|en promo \xe0|une promo \xe0|n\xe9goci\xe9e?s? \xe0|arrondie? \xe0|baiss\xe9e?s? \xe0|r\xe9duite?s? \xe0|l'ai eue? (?:\xe0|pour)|les ai eue?s? (?:\xe0|pour))(?: (?:c'\xe9tait|c'est|\xe7a fait|\xe7a faisait|j'ai pay\xe9|pay\xe9|pour|\xe0))* {s}")
C.e7G=new B.c(D.dw,"(?:(?:et|mais|finalement|au final) )*(?:(?:il|elle|\xe7a|ils|elles) )?(?:m'est revenue?s? \xe0|me revient \xe0|me reviennent \xe0|(?:(?:me |m')?(?:l'|les )(?:a|ont) )(?:laiss\xe9e?s?|faite?s?|pass\xe9e?s?) (?:\xe0|pour)|trouv\xe9e?s? \xe0|descendue?s? \xe0|tomb\xe9e?s? \xe0|sortie?s? \xe0|pay\xe9e?s? (?:que|seulement)) {s}")
C.eEv=new B.c(D.em,"(?:(?:et|avec|mais|il|y|avait|j'avais|j'ai|eu|ils|elle|on|m'ont|m'a|fait|enlev\xe9|retir\xe9|ont|moins|\xe0|la|caisse|en|de|une|un|sold\xe9e?s?|c'\xe9tait|\xe9tait|\xe9taient|(?:r\xe9duction|r\xe9duc|remise|rabais|ristourne)) )*{p} ?(?:%|pour ?cents?|pourcents?)(?: (?:de (?:r\xe9duction|r\xe9duc|remise|rabais|ristourne)|de moins|en moins|(?:r\xe9duction|r\xe9duc|remise|rabais|ristourne)))?(?! de (?:pourboire|tva|taxes?|service|chances?|batterie))(?: (?:\xe0 la|en) caisse)?")
C.eG0=new B.c(D.em,"(?:(?:avec|soldes?|un|et) )*{f} (?:en|de) moins")
C.eAK=new B.c(D.fX,"(?:(?:et|avec|j'ai|eu) )*{s} (?:sur (?:la|ma) carte(?: de fid\xe9lit\xe9)?|de fid\xe9lit\xe9|en points)")
C.e9y=new B.c(D.em,"(?:(?:\xe0|\xe9tait|c'\xe9tait|et) )*(?<f>moiti\xe9) prix")
C.ezH=new B.c(D.lO,"(?:(?:et|plus|avec|un|les) )*{p} ?(?:%|pour ?cents?|pourcents?) de (?:pourboire|service|taxes?)(?: en plus)?")
C.edk=new B.c(D.fX,"(?:(?:et|avec|mais|moins|j'avais|j'ai|eu|utilis\xe9|il|y|avait|un|une|le|mon|ma|des|mes|on|ils|m'a|m'ont|fait) )*(?:(?:bons?(?: d'achat| de r\xe9duction)?|coupon|ch\xe8que(?: cadeau)?|carte cadeau|avoir|(?:r\xe9duction|r\xe9duc|remise|rabais|ristourne))(?: (?:de|pour|\xe0))? {s}|{s} (?:de|d'|en|avec (?:un|le|mon)) ?(?:bons?(?: d'achat| de r\xe9duction)?|coupon|ch\xe8que(?: cadeau)?|carte cadeau|avoir|(?:r\xe9duction|r\xe9duc|remise|rabais|ristourne))(?! de \\d))")
C.e5y=new B.c(D.fX,"(?:(?:et|mais|puis) )*(?:(?:il|elle|on|ils) )?(?:(?:m'en |m'|me |en )?(?:a|ont) )(?:enlev\xe9|retir\xe9|d\xe9duit|d\xe9compt\xe9|\xf4t\xe9) {s}(?: (?:\xe0 la caisse|en caisse|dessus|de fid\xe9lit\xe9))?")
C.eed=new B.c(D.k2,"(?:(?:et|mais) )?(?:(?:le )?prix (?:initial|d'origine|de d\xe9part|normal|affich\xe9)(?: (?:\xe9tait|c'\xe9tait))?(?: de)?|affich\xe9e?s? \xe0|\xe9tiquet\xe9e?s? \xe0) {s}")
C.edS=new B.c(D.k2,"(?:(?:mais|qui|que|au lieu de|avant|normalement|d'habitude|\xe0 la base|\xe7a|il|elle|ils|elles|c'\xe9tait|\xe9tait|\xe9taient|co\xfbtait|co\xfbtaient|valait|valaient|\xe0) )*(?:au lieu de|avant|normalement|\xe0 la base|co\xfbtait|co\xfbtaient|valait|valaient)(?: (?:\xe7a|il|elle|c'\xe9tait|\xe9tait|co\xfbtait|co\xfbtaient|valait|\xe0))* {s}")
C.eHR=new B.c(D.fY,"(?:(?:et|plus|avec|j'ai|on|a|laiss\xe9|ajout\xe9) )*{s} (?:de|pour (?:la|le)|en|de plus pour le) ?(?:service|pourboire|frais(?: de (?:port|livraison|service))?|livraison|livreur|port)(?: en plus)?")
C.e3R=new B.c(D.fY,"(?:(?:et|plus|avec|la|les|des) )*(?:livraison|frais de (?:port|livraison|service)|service) (?:(?:\xe0|de|pour) )?{s}(?! ?%)")
C.er_=new B.c(D.cM,"(?:(?:et|mais|puis) )*(?<g>(?:mon |ma )?[a-z\xe0-\xff\u0153-]+ et (?:mon |ma )?(?!moi)[a-z\xe0-\xff\u0153-]+) (?:me |m'ont |ont )?(?:donnent|donn\xe9|doivent|rendent|rendu|paient|payent|pay\xe9|mis|rembours\xe9|remboursent) {s} chacune?")
C.eC1=new B.c(D.cM,"(?:(?:et|mais|puis) )*(?:(?:mes |les ){n} [a-z\xe0-\xff]+|{n} (?:amie?s|potes|copains|copines|coll\xe8gues|colocs)) (?:m'ont |me |ont )?(?:donn\xe9|rendu|rembours\xe9|pay\xe9|mis|paient|donnent|doivent|rendent) {s} chacune?")
C.ehT=new B.c(D.cM,"(?:(?:et|mais|puis|dont) )*(?<p>{who}) (?:prend|prennent|a pris|ont pris|participe|participent|a particip\xe9|ont particip\xe9|ajoute|a ajout\xe9|(?:m'a |me )?fait? un virement|m'a envoy\xe9|m'envoie|couvre|a couvert) (?:(?:\xe0 hauteur de|pour|de) )?{s}(?: (?:dessus|en charge))?")
C.edm=new B.c(D.cM,"(?:(?:et|mais|dont|moins) )*{s} (?:(?:sont|\xe9taient|ont \xe9t\xe9) )?(?:pay\xe9e?s?|pris|r\xe9gl\xe9e?s?|avanc\xe9e?s?) par (?<p>{who})")
C.euv=new B.c(D.iG,"(?:et )?(?:(?:(?:il|elle|on|ils) )?m'(?:a|ont) rendu {s}(?: de monnaie)?(?! (?:pour|de) )|(?:j'ai (?:eu|r\xe9cup\xe9r\xe9|re\xe7u) )?{s} de monnaie|(?:la )?monnaie(?: (?:de|c'\xe9tait))? {s}|rendu {s}(?=$))")
C.eHC=new B.c(D.en,"(?:et )?(?:j'ai donn\xe9|donn\xe9|pay\xe9 avec|j'ai pay\xe9 avec|avec|sur)(?: (?:un )?billet de)? {s}(?= ?,)")
C.eb6=new B.c(D.en,"(?<=(?:pay\xe9|r\xe9gl\xe9) .{1,25})avec un billet de {s}")
C.eqG=new B.c(D.cN,"(?:et )?chacun (?:a pay\xe9 |paie |paye )?sa part(?=[^\\d]*\\d[\\d.,]*[^\\d]*$)(?<=\\d.*)")
C.egm=new B.c(D.cA,"(?:(?:et|mais|moi|dont|donc) )*(?:ma part(?: (?:c'est|c'\xe9tait|est|\xe9tait|est de|fait|faisait))?|(?:moi )?(?:j'ai|je) (?:n'ai )?(?:pay\xe9|mis|paie|paye|mets) (?:que|seulement|juste)|je dois|je lui dois|(?:moi|dont) (?:j'ai (?:pay\xe9|mis)|je (?:paie|paye|mets))) {s}")
C.eaB=new B.c(D.cA,"(?<=(?:\xe9tait|\xe9tions) .{2,10})j'ai (?:mis|pay\xe9) {s}(?= ?$)")
C.eEn=new B.c(D.cA,"(?:(?:et|mais|donc|du coup|au final) )*(?:\xe7a me (?:fait|revient \xe0|co\xfbte)|\xe7a m'a (?:fait|co\xfbt\xe9)|j'en (?:ai )?(?:pay\xe9|mis|paie|paye|mets|dois)|je participe (?:de|\xe0 hauteur de|pour)|j'ai particip\xe9 (?:de|\xe0 hauteur de|pour)|il me reste) {s}(?: (?:\xe0 payer|pour moi|chacune?))?")
C.eAJ=new B.c(D.cA,"(?:dont )?{s} (?:de ma poche|\xe0 ma charge|pour ma part|\xe0 payer pour moi)")
C.ebb=new B.c(D.cA,"(?:mais |et |moi )*(?:j'ai|je) (?:pay\xe9|mis|paie|paye|mets) {s} (?:seulement|juste|sur (?:le total|les \\d+))")
C.e5N=new B.c(D.cA,"(?:et )?chacun (?:a pay\xe9 |paie |paye |met |a mis )?{s}")
C.ej9=new B.c(D.cA,"(?:donc |soit |\xe7a fait )?(?:\xe0 )?{s} (?:par personne|par t\xeate|chacune?(?! (?:sa|la|le|a|paie|paye|son))|sont pour moi)")
C.eGP=new B.c(D.ep,"(?:(?:et|on|a|fait|fais|c'est) )*(?:moiti\xe9[- ]moiti\xe9|moite[- ]moite|fifty[- ]fifty|chacun (?:paie |a pay\xe9 )?(?:la |sa )?moiti\xe9|(?:\xe0 |en )?parts? \xe9gales?|splitt\xe9)")
C.eoM=new B.c(D.iF,"(?:et |mais )?(?:{f} (?:pay\xe9e?|prise?|r\xe9gl\xe9e?) par {who}|{who} (?:prend|prennent|a pris|ont pris|couvre|a couvert|avance|avait) {f}(?: (?:en charge|\xe0 sa charge))?)")
C.ecX=new B.c(D.iF,"(?:et |mais )?{who} (?:(?:me|m'a|m'ont|m'en|a|ont|en) )*(?:paie|paient|paye|payent|pay\xe9|mis|met|mettent|rend|rendu|rembourse|remboursent|rembours\xe9|doit|doivent|donn\xe9|r\xe8gle|r\xe9gl\xe9) {f}(?: d(?:u|e la|es) [a-z\xe0-\xff]+$)?")
C.ecU=new B.c(D.iF,"(?:et |mais |dont )?{f} (?:(?:c'est|c'\xe9tait|est|\xe9tait) )?pour (?!moi){who}(?= ?,|$)")
C.euI=new B.c(D.fW,"(?:(?:et|mais|moi|je|j'ai|ne|n'ai|paie|paye|pay\xe9|mis|mets|que|juste|seulement|ma part|c'est|c'\xe9tait|\xe0|dont) )*{f}(?: (?:c'est )?(?:pour )?moi)?(?! (?:prix|heure|du (?!total|resto|montant)|de la (?!note|facture)|des (?!courses|frais)|(?:de |d')(?:kilo|litre|heure)))")
C.e9n=new B.c(D.cM,"(?:(?:et|mais|puis|dont) )*(?:(?<p>{who}) (?:(?:me|m'a|m'ont|m'en|a|ont|en|d\xe9j\xe0) )*(?:paie|paient|paye|payent|pay\xe9|mis|met|mettent|rend|rendent|rendu|rembourse|remboursent|rembours\xe9|doit|doivent|donn\xe9|donne|r\xe8gle|r\xe9gl\xe9|vir\xe9|avanc\xe9|remis) {s})(?: (?:de \xe7a|l\xe0-dessus|dessus))?")
C.eqz=new B.c(D.cM,"(?:(?:et|mais|puis|dont) )*{s} (?:(?:c'est|c'\xe9tait|sont|\xe9taient|est) )?pour (?!moi|[a-z\xe0-\xff]+(?:er|ir|re)(?![a-z\xe0-\xff]))(?<p>{who})(?= ?,|$)")
C.ec0=new B.c(L.o8,"(?:(?:et|\xe0|on|a|j'ai|je|\xe7a|tout) )*(?:partager|partag\xe9e?s?|partage|diviser|divis\xe9e?s?|moiti\xe9[- ]moiti\xe9|cotise|cotis\xe9)(?: \xe7a| tout)? avec (?:(?:mes|les|des) )?{n} (?:amie?s|potes|copains|copines|coll\xe8gues|colocs|collocs|personnes|voisine?s|cousine?s)")
C.e8B=new B.c(D.e5,"avec (?:(?:mes|les|des) )?{n} (?:amie?s|potes|copains|copines|coll\xe8gues|colocs|collocs|personnes|voisine?s|cousine?s)")
C.eGL=new B.c(D.fZ,"(?:(?:et|\xe0|on|a|se|le|la|les|l'a|\xe7a|tout|donc|j'ai|je) )*(?:divis(?:er|\xe9e?s?|e|ons)|partag(?:er|\xe9e?s?|e|eons)|cotise|cotis\xe9|s'est cotis\xe9s?|s'est mis|splitt\xe9|fait|coup(?:er|\xe9e?s?|e)) (?:(?:\xe7a|tout|l'addition) )?(?:\xe0|en|par|entre)(?: les)? {n}(?: (?:parts?|personnes|amie?s|potes))?")
C.e3p=new B.c(D.fZ,"(?:(?:et|on|en|a) )*(?:fait|fais|coup\xe9 en) {n} parts?")
C.e8T=new B.c(D.fZ,"\xe0 nous {n}")
C.eI5=new B.c(D.eo,"(?:(?:on a )?fait la route )?\xe0 {n}(?= \\d|,| tout)")
C.e7h=new B.c(D.ep,"(?:et )?tout le monde (?:participe|paie|a particip\xe9)")
C.esl=new B.c(D.fZ,"(?:partag\xe9e?s? |divis\xe9e?s? )?entre (?:nous )?{n}(?: (?:personnes|amie?s|potes))?")
C.e93=new B.c(D.eo,"(?<=^(?:\\W|et|aussi|ah|puis)*){n}(?= (?:au|\xe0 la|chez) [a-z\xe0-\xff])")
C.eEP=new B.c(D.eo,"(?<!pour\\s){n} personnes")
C.eCn=new B.c(D.cN,"(?<=\\d.*)chacun(?= ?,|$)")
C.ejY=new B.c(D.eo,"(?:(?:et|on|y|nous|c'est|c'\xe9tait(?= pour)) )*(?:(?:on|nous|y) (?:\xe9tait|est|\xe9tions|sommes)(?: all\xe9e?s?)?|all\xe9e?s?|(?:c'est |c'\xe9tait )pour|pour(?! ?[a-z\xe0-\xff0-9]+(?:\\s+personnes)?\\W*$))(?: \xe0)? {n}(?: personnes| dessus)?(?! (?:billets|places|jours|mois|semaines|nuits|heures|euros|paires))")
C.e6K=new B.c(D.ep,"(?:(?:et|on|a|se|le|la|les|l'a|nous|j'ai|je|fait|tout|\xe7a|puis|moi) )*(?:moiti\xe9[- ]moiti\xe9|partageons|partag\xe9e?s?|partage|partager|divis\xe9e?s?|divise|diviser|chacun (?:a pay\xe9 |a r\xe9gl\xe9 |paie |paye )?(?:sa part|la sienne|le sien|sa place)|{who} (?:(?:me|m'a|a) )*(?:pay\xe9|paie|paye|rembours\xe9|rembourse|rendu|r\xe9gl\xe9) (?:sa part|la sienne|le sien|sa place)|(?:(?:je|j'ai) )?(?:n'ai )?(?:paie|paye|pay\xe9|r\xe9gl\xe9) (?:que |juste |seulement )?(?:ma part|la mienne|le mien|ma place|moi|pour moi)|50[- ]50)(?: (?:\xe7a|tout|l'addition))?")
C.e71=new B.c(D.e5,"(?:avec|entre) (?!(?:la|le|un|une|les|des|mes|carte|paypal|lydia|twint|interac|bancontact) ?)(?:mon |ma )?[a-z\xe0-\xff\u0153-]+(?:, ?(?:mon |ma )?[a-z\xe0-\xff\u0153-]+)*(?: et (?!moi)(?:mon |ma )?[a-z\xe0-\xff\u0153-]+)?")
C.esT=new B.c(D.e5,"(?:mon |ma )?[a-z\xe0-\xff\u0153-]+(?:, ?[a-z\xe0-\xff\u0153-]+)* et (?:mon |ma )?[a-z\xe0-\xff\u0153-]+(?= (?:paient|payent|ont pay\xe9) (?:leur part|la leur))")
C.e6b=new B.c(D.ep,"(?:paient|payent|ont pay\xe9) (?:leur part|la leur)")
C.eiT=new B.c(D.ep,"entre(?= (?:mon |ma )?[a-z\xe0-\xff\u0153-]+(?:, ?(?:mon |ma )?[a-z\xe0-\xff\u0153-]+)* et moi)")
C.ej1=new B.c(D.e5,"(?:mon |ma )?[a-z\xe0-\xff\u0153-]+(?:, ?(?:mon |ma )?[a-z\xe0-\xff\u0153-]+)*(?= et moi)")
C.ebL=new B.c(D.iH,"(?:et moi|(?:il |elle |\xe7a )?co\xfbtait|valait)")
C.cKV=w([C.eaY,C.eFj,C.eoI,C.e7F,C.eji,C.eCM,C.edY,C.ez0,C.e7W,C.eIf,C.e7G,C.eEv,C.eG0,C.eAK,C.e9y,C.ezH,C.edk,C.e5y,C.eed,C.edS,C.eHR,C.e3R,C.er_,C.eC1,C.ehT,C.edm,C.euv,C.eHC,C.eb6,C.eqG,C.egm,C.eaB,C.eEn,C.eAJ,C.ebb,C.e5N,C.ej9,C.eGP,C.eoM,C.ecX,C.ecU,C.euI,C.e9n,C.eqz,C.ec0,C.e8B,C.eGL,C.e3p,C.e8T,C.eI5,C.e7h,C.esl,C.e93,C.eEP,C.eCn,C.ejY,C.e6K,C.e71,C.esT,C.e6b,C.eiT,C.ej1,C.ebL],B.a4("F<+(fT,j)>"))
C.cPS=w(["konto","giro","banque","courant","account","bank","checking"],x.s)
C.cRJ=w(["compte courant","compte en banque","compte bancaire","compte cheque","compte cheques","compte principal","compte","banque","carte de debit","carte bancaire","carte bleue","carte","cb","compte a vue","compte prive"],x.s)
C.dZH=new F.fX("main","account_balance_rounded",C.cPS,C.cRJ)
C.d5i=w(["bargeld","bar","especes","cash","liquide","portefeuille","monnaie"],x.s)
C.cBp=w(["especes","liquide","cash","portefeuille","argent liquide","argent en especes","monnaie","porte-monnaie","porte monnaie","caisse"],x.s)
C.dZM=new F.fX("cash","mdi_cash",C.d5i,C.cBp)
C.cIv=w(["tagesgeld","spar","epargne","saving","livret","tirelire","ldd"],x.s)
C.d05=w(["compte epargne","compte d epargne","livret a","livret","livret epargne","epargne","economies","tirelire","ldd","ldds","pel","livret jeune"],x.s)
C.dZC=new F.fX("savings","",C.cIv,C.d05)
C.cz_=w(["paypal","pay pal","compte paypal"],x.s)
C.dZx=new F.fX("paypal","",K.mg,C.cz_)
C.cE2=w(["carte de credit","carte credit","visa","mastercard"],x.s)
C.dZQ=new F.fX("credit","",N.PB,C.cE2)
C.cEi=w(["depot","broker","bourse","actions","titres","aktien","etf","pea"],x.s)
C.d5_=w(["compte titres","pea","bourse","courtier","placements"],x.s)
C.dZw=new F.fX("stocks","",C.cEi,C.d5_)
C.d8j=w([C.dZH,C.dZM,C.dZC,C.dZx,C.dZQ,C.dZw],B.a4("F<fX>"))
C.daJ=w(["","","deux","trois","quatre","cinq","six","sept","huit","neuf","dix"],x.s)
C.eLE=new B.am(["food","Courses",35,"courses, supermarch\xe9, alimentation, nourriture, \xe9picerie, provisions, march\xe9, hypermarch\xe9, commissions, bouffe"])
C.eLy=new B.am(["eat","Restaurants",16,"restaurants, restaurant, restos, resto, bars, bars et restaurants, caf\xe9s, sorties resto, repas, manger dehors"])
C.eL3=new B.am(["care","Hygi\xe8ne",14,"hygi\xe8ne, beaut\xe9, cosm\xe9tiques, soins, parfumerie, hygi\xe8ne et beaut\xe9, droguerie, soins personnels"])
C.eMR=new B.am(["hair","Coiffeur",25,"coiffeur, coiffure, cheveux, barbier"])
C.eLh=new B.am(["clothes","V\xeatements",45,"v\xeatements, mode, habits, fringues"])
C.eNq=new B.am(["shoes","Chaussures",65,"chaussures, baskets"])
C.eKJ=new B.am(["jewelry","Bijoux",60,"bijoux, bijouterie, accessoires"])
C.eKG=new B.am(["tech","High-tech",60,"high tech, high-tech, technologie, \xe9lectronique, informatique, ordinateur, technique, multim\xe9dia"])
C.eLu=new B.am(["phone","T\xe9l\xe9phone",20,"t\xe9l\xe9phone, mobile, portable, t\xe9l\xe9phonie, internet et mobile, forfait"])
C.eLv=new B.am(["photo","Photo",80,"photo, photos, photographie"])
C.eLS=new B.am(["music","Musique",40,"musique, instruments"])
C.eMi=new B.am(["gaming","Jeux vid\xe9o",45,"jeux vid\xe9o, gaming, jeux"])
C.eKK=new B.am(["office","Bureau",15,"bureau, travail, papeterie, boulot"])
C.eKr=new B.am(["school","\xc9tudes",30,"\xe9tudes, \xe9cole, universit\xe9, fac, \xe9ducation, formation, scolarit\xe9, cours"])
C.eL1=new B.am(["books","Livres",15,"livres, lecture"])
C.eKs=new B.am(["home","M\xe9nage",18,"m\xe9nage, maison, entretien, foyer"])
C.eMM=new B.am(["kitchen","Cuisine",30,"cuisine"])
C.eK8=new B.am(["decor","D\xe9co",35,"d\xe9co, d\xe9coration, am\xe9nagement"])
C.eLL=new B.am(["furniture","Meubles",70,"meubles, mobilier, ameublement, d\xe9co"])
C.eNh=new B.am(["tools","Bricolage",25,"bricolage, outils, travaux, r\xe9parations, quincaillerie"])
C.eMv=new B.am(["garden","Jardin",25,"jardin, jardinage, plantes"])
C.eLT=new B.am(["crafts","Loisirs cr\xe9atifs",15,"loisirs cr\xe9atifs, couture"])
C.eMb=new B.am(["hobby","Hobbies",30,"hobbies, hobby, passions"])
C.eNA=new B.am(["fun","Loisirs",25,"loisirs, loisir, sorties, divertissement, temps libre, activit\xe9s, culture"])
C.eN2=new B.am(["party","F\xeate",30,"f\xeate, f\xeates, soir\xe9es"])
C.eMs=new B.am(["sport","Sport",35,"sport, sports, salle de sport, fitness"])
C.eK3=new B.am(["outdoor","Plein air",50,"plein air, camping, montagne, randonn\xe9e"])
C.eLn=new B.am(["bike","V\xe9lo",40,"v\xe9lo, v\xe9los, cyclisme"])
C.eLw=new B.am(["fuel","Carburant",50,"carburant, essence, plein, gazole"])
C.eMV=new B.am(["parking","Parking",5,"parking, stationnement"])
C.eN9=new B.am(["car","Voiture",80,"voiture, auto, v\xe9hicule, moto, char"])
C.eLA=new B.am(["transit","Transports",12,"transports, transport, transports en commun, mobilit\xe9, d\xe9placements, taxis"])
C.eMk=new B.am(["travel","Voyages",180,"voyages, voyage, vacances"])
C.eN_=new B.am(["kids","Enfants",25,"enfants, enfant, b\xe9b\xe9, famille, gamins, fils, fille"])
C.eNk=new B.am(["toys","Jouets",20,"jouets"])
C.eJW=new B.am(["pets","Animaux",30,"animaux, animal, animaux de compagnie"])
C.eKT=new B.am(["health","Sant\xe9",22,"sant\xe9, pharmacie, m\xe9decin, m\xe9decins, m\xe9dical, m\xe9dicaments"])
C.eK7=new B.am(["subs","Abonnements",13,"abonnements, abonnement"])
C.eM3=new B.am(["gifts","Cadeaux",30,"cadeaux, cadeau, dons"])
C.eMU=new B.am(["smoke","Tabac",11,"tabac, cigarettes, clopes"])
C.eJT=new B.am(["power","\xc9lectricit\xe9",70,"\xe9lectricit\xe9, \xe9nergie, gaz, gaz et \xe9lectricit\xe9"])
C.eLY=new B.am(["housing","Logement",300,"logement, loyer, logement et loyer, appartement, appart, maison, factures, charges, frais fixes"])
C.eMh=new B.am(["insurance","Assurances",60,"assurances, assurance"])
C.eKq=new B.am(["savings","\xc9pargne",100,"\xe9pargne, \xe9conomies, investissements, placements"])
C.eLM=new B.am(["income","Salaire",1800,"salaire, paie, revenus, revenu, rentr\xe9es"])
C.eMH=new B.am(["post","Poste",8,"poste, courrier, envois"])
C.eLa=new B.am(["gov","Imp\xf4ts",40,"imp\xf4ts, taxes, d\xe9marches, administratif, amendes"])
C.doX=w([C.eLE,C.eLy,C.eL3,C.eMR,C.eLh,C.eNq,C.eKJ,C.eKG,C.eLu,C.eLv,C.eLS,C.eMi,C.eKK,C.eKr,C.eL1,C.eKs,C.eMM,C.eK8,C.eLL,C.eNh,C.eMv,C.eLT,C.eMb,C.eNA,C.eN2,C.eMs,C.eK3,C.eLn,C.eLw,C.eMV,C.eN9,C.eLA,C.eMk,C.eN_,C.eNk,C.eJW,C.eKT,C.eK7,C.eM3,C.eMU,C.eJT,C.eLY,C.eMh,C.eKq,C.eLM,C.eMH,C.eLa],B.a4("F<+(j,j,t,j)>"))
C.dSB={"les deux tiers":0,"deux tiers":1,"les trois quarts":2,"trois quarts":3,"l'autre moiti\xe9":4,"la moiti\xe9":5,"moiti\xe9":6,"un tiers":7,"le tiers":8,"un quart":9,"le quart":10}
C.dJK=new B.Y(C.dSB,[1.5,1.5,1.3333333333333333,1.3333333333333333,2,2,2,3,3,4,4],B.a4("Y<j,er>"))
C.dTs={dizaine:0,douzaine:1,quinzaine:2,vingtaine:3,trentaine:4,quarantaine:5,cinquantaine:6,soixantaine:7,centaine:8}
C.Wq=new B.Y(C.dTs,["10","12","15","20","30","40","50","60","100"],x.w)
C.dSI={but:0,metro:1,match:2,casa:3,trafic:4,okay:5,boulanger:6}
C.Wu=new B.Y(C.dSI,["but_shop","metro_super","match_super","casa_shop","trafic_shop","okay_super","boulanger_shop"],x.w)
C.dPm={"chaque trimestre|tous les trimestres|trimestriel(?:le|lement)?|(?:une fois )?par trimestre":0,"chaque semestre|tous les semestres|semestriel(?:le|lement)?|(?:2|deux) fois par an":1,"(?:aux|toutes les|a toutes les|chaque|par) (?:2|deux) semaines|bimensuel(?:le|lement)?|une semaine sur (?:2|deux)|(?:2|deux) fois par mois":2,"bimestriel(?:le|lement)?|un mois sur (?:2|deux)":3,"(?:(?:une fois )?(?:chaque mois|tous les mois|par mois|au mois)|mensuel(?:le|lement|s|les)?|mensualite)":4,"(?:une fois )?(?:chaque semaine|toutes les semaines|par semaine)|hebdomadaire(?:ment)?|a la semaine":5,"(?:aux|a tous les) (?:4|quatre) semaines":6,"chaque jour|tous les jours|quotidien(?:ne|nement)?|par jour":7,"(?:(?:une fois )?(?:chaque annee|tous les ans|toutes les annees|par an(?:nee)?|a annee)|annuel(?:le|lement)?)":8,"(?:c est |comme |en )?(?:un |une )?(?:depense|paiement|operation|charge|prelevement|frais) (?:fixe|recurrente?|reguliere?|automatique)|(?:c est |comme |en )(?:un )?recurrent|recurrente?":9}
C.emC=new B.c(E.aN,4)
C.dKC=new B.Y(C.dPm,[H.kV,H.kW,H.kU,I.qI,H.f3,H.kT,C.emC,H.kS,H.kX,H.f3],B.a4("Y<j,+(eb,k)>"))
C.dOS={janvier:0,fevrier:1,mars:2,avril:3,mai:4,juin:5,juillet:6,aout:7,septembre:8,octobre:9,novembre:10,decembre:11}
C.kz=new B.Y(C.dOS,[1,2,3,4,5,6,7,8,9,10,11,12],x.I)
C.dS4={vingt:0,vingts:1,trente:2,quarante:3,cinquante:4,soixante:5,septante:6,huitante:7,octante:8,nonante:9}
C.WA=new B.Y(C.dS4,[20,20,30,40,50,60,70,80,80,90],x.I)
C.dVY={lundi:0,mardi:1,mercredi:2,jeudi:3,vendredi:4,samedi:5,dimanche:6}
C.qf=new B.Y(C.dVY,[1,2,3,4,5,6,7],x.I)
C.dVF={deux:0,trois:1,quatre:2,cinq:3,six:4,sept:5,huit:6,neuf:7,dix:8}
C.dMQ=new B.Y(C.dVF,[2,3,4,5,6,7,8,9,10],x.I)
C.dU7={"premiere?":0,"(?:deuxieme|seconde?)":1,troisieme:2,quatrieme:3,"derniere?":4,"(?:avant ?-?dernier|precedent|precedente|autre|avant derniere)":5,"(?:du|au) milieu":6,"plus (?:chere?|grosse?|grande?|elevee?)":7,"(?:moins chere?|plus petite?|plus basse?)":8}
C.dMW=new B.Y(C.dU7,[D.rT,D.rU,D.rV,D.rW,D.rX,D.l9,D.rY,D.rZ,D.t_],B.a4("Y<j,kz>"))
C.dUc={"ma\xefs":0,"p\xe2t\xe9":1,"p\xe2t\xe9s":2,"o\xf9":3,"l\xe0":4,"d\xfb":5,"retir\xe9":6,"retir\xe9s":7,"retir\xe9e":8,"chang\xe9":9,"pass\xe9":10,"not\xe9":11,"r\xe9gl\xe9":12,"r\xe9gl\xe9e":13,"\xe9pargn\xe9":14,"avanc\xe9":15,"laiss\xe9":16,"laiss\xe9e":17,"compt\xe9":18,"recharg\xe9":19,"plac\xe9":20,"visit\xe9":21,"f\xeat\xe9":22,oranges:23,actions:24}
C.dNy=new B.Y(C.dUc,["mais_","pate_","pate_","ou_","la_","du","retire_v","retire_v","retire_v","change_v","passe_v","note_v","regle_v","regle_v","epargne_v","avance_v","laisse_v","laisse_v","compte_v","recharge_v","place_v","visite_v","fete_v","orange_fruits","actions_bourse"],x.w)
C.dTV={zero:0,un:1,une:2,deux:3,trois:4,quatre:5,cinq:6,six:7,sept:8,huit:9,neuf:10,dix:11,onze:12,douze:13,treize:14,quatorze:15,quinze:16,seize:17}
C.zp=new B.Y(C.dTV,[0,1,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],x.I)
C.dPL={mon:0,ma:1,mes:2,et:3,le:4,la:5}
C.eR0=new B.a2(C.dPL,6,B.a4("a2<j>"))})();(function lazyInitializers(){var w=a.lazyFinal
w($,"fby","e_2",()=>{var v="m'a rembours\xe9",u="remboursement "
return B.d([F.aU("^\\W*(?:(?:et|aussi|puis|ah|ensuite) )*j'ai (?:gagn\xe9|vendu|rendu|renvoy\xe9) [^\\d,\u20ac$]*?(?:mais|et|puis) (?:j'ai )?(?:pay\xe9|achet\xe9|pris) (?!{s})",""),F.aU("remboursement (?:du|de mon|d'un) (?:pr\xeat|cr\xe9dit)","pr\xeat"),F.aU("(?:pour )?(?:f\xeater|c\xe9l\xe9brer|arroser) (?:(?:la|une) vente|(?:que )?j'ai (?:vendu|gagn\xe9|touch\xe9))[^\\d,\u20ac$]*",""),F.aU("(?:parce que|car|comme|vu que) j'ai (?:rendu|renvoy\xe9|retourn\xe9) (?:l'autre|(?:les|le|la) (?:autres?|vieux|vieille|premi(?:er|\xe8re)s?|ancienn?e?s?))",""),F.aU("(?:j'ai )?(?:gagn\xe9|pris) (?:du |des )(?:poids|kilos|muscles?|temps)(?: (?:donc|alors|du coup))?",""),F.aU("(?:pour )?(?:f\xeater|c\xe9l\xe9brer|arroser) (?:ma |mon |la |le |une |un )(?:prime|bonus|treizi\xe8me mois|salaire|paie|paye|remboursement|pourboires|gains?|augmentation|promotion)(?: (?:du|de la|des|de|d') ?(?:travail|boulot|patron|no\xebl|imp\xf4ts|fin d'ann\xe9e))?",""),F.aU("avec (?:l'argent (?:de |du |des )?)?(?:ma |mon |la |le |les |mes )?(?:prime|bonus|treizi\xe8me mois|salaire|paie|paye|remboursement|pourboires|gains?|augmentation|promotion)(?: (?:du|de la|des|de|d') ?(?:travail|boulot|patron|no\xebl|imp\xf4ts|fin d'ann\xe9e))?",""),F.aU("(?:j'ai )?(?:d\xe9pens\xe9|claqu\xe9|utilis\xe9) (?:ma |mon |la |le |les |mes )(?:prime|bonus|treizi\xe8me mois|salaire|paie|paye|remboursement|pourboires|gains?|augmentation|promotion)(?: (?:du|de la|des|de|d') ?(?:travail|boulot|patron|no\xebl|imp\xf4ts|fin d'ann\xe9e))? (?:pour|dans|en)","d\xe9pens\xe9"),F.aU("imp\xf4ts? sur (?:le|les) revenus?","imp\xf4ts"),F.aU("pour (?:bien )?(?:n\xe9gocier|demander) (?:son|mon|un|une) (?:salaire|augmentation)",""),F.aU("pour gagner (?:de l'argent|plus|sa vie)",""),F.aU("sans int\xe9r\xeats?",""),F.aU("(?:\xe9taient|\xe9tait|c'\xe9tait|sont) (?:d\xe9j\xe0 |tout |toutes |tous )*(?:vendue?s?|complet|\xe9puis\xe9e?s?)(?: (?:alors|donc|du coup))?",""),F.aU("commission (?:de l'|d'|de |du )?(?:agence|agent|courtier)(?: immobili(?:\xe8re|er))?","loyer agence"),F.aU("assurance (?:annulation|remboursement|retour)","assurance"),F.aU("(?:frais|port|co\xfbts?) (?:de|du|pour le) (?:retour|renvoi)","frais de port"),F.aU("(?:j'ai |on a )?(?:re\xe7u|r\xe9cup\xe9r\xe9) (?:ma commande|mon colis|la commande|le colis|une facture|la facture|ma facture)(?: (?:de|d'|chez|du))?",""),F.aU("(?:j'ai |on a |nous avons )?(?:rendu|ramen\xe9|rapport\xe9) (?:la |le |les |des |ma |mes )((?:(?:voiture|camionnette|scooter|v\xe9lo|trottinette) (?:de location|lou\xe9e?)|livres? (?:\xe0|de) la biblioth\xe8que)),?(?: et)?(?: (?:j'ai |on a )?(?:pay\xe9|r\xe9gl\xe9))?(?= {s}| {w} {s})","$1"),F.aU("(?:(?:mais|et|que) )?(?:{w} )?(?:me|m'|va me|doit me|doit encore me) ?(?:l[ea]s? )?(?:remboursera|remboursera|rendra|paiera|rembourser|rendre)(?: (?:\xe7a|plus tard|demain|bient\xf4t))?(?![\\s,]*(?:{s}|(?:la|sa|une) (?:moiti\xe9|part)|un tiers))",""),F.aU("(?:(?:mais|et) )?(?:pas encore|jamais|toujours pas) (?:\xe9t\xe9 )?(?:rembours\xe9e?s?|rendue?s?|re\xe7ue?s?|pay\xe9e?s?|vendue?s?)",""),F.aU("(?:mais |et )?(?:ils |on )?ne? ?m'?(?:a|ont) (?:pas|toujours pas|jamais) (?:rembours\xe9e?s?|rendu)",""),F.aU("(?:parce qu'|car )(?:ils?|on|elle) (?:m' ?)?(?:ont|a|avaient|avait) (?:d\xe9bit\xe9|factur\xe9|pr\xe9lev\xe9|compt\xe9|pay\xe9) (?:deux fois|en double|en trop|trop)",""),F.aU("vide-greniers?","brocante"),F.aU("(?:mon |ma )patronn?e? (?=m'a )","mon chef "),F.aU("m'a (?:donn\xe9|vers\xe9|fil\xe9) ({s}) de prime","m'a donn\xe9 $1 de bonus"),F.aU("consigne (?:des )?bouteilles","bouteilles"),F.aU("(?:subvention|aide) (?:de la|du|de l') ?(?:mairie|gouvernement|\xe9tat|r\xe9gion|commune|d\xe9partement)","allocation"),F.aU("(caution|consigne) (?:rendue|r\xe9cup\xe9r\xe9e|rembours\xe9e)","on m'a rendu la $1"),F.aU("m'(?:a|ont) (?:indemnis\xe9e?|d\xe9dommag\xe9e?)(?: de)?",v),F.aU("je me suis fait ({s}) (?:en |avec )?","gagn\xe9 $1 "),F.aU("m'a (?:re)?cr\xe9dit\xe9(?: de)?",v),F.aU("solde de tout compte","prime"),F.aU("retour (?=(?:amazon|zalando|zara|shein|asos|ikea|d\xe9cathlon|fnac|h&m|vinted|cdiscount|la redoute))",u),F.aU("(?:j'ai |on a )?(?:emprunt\xe9|emprunt\xe9s) ({s}) \xe0 ((?:mon |ma |mes )?{w})","$2 m'a donn\xe9 $1"),F.aU("(?:j'ai )?(?:eu|re\xe7u|touch\xe9|fait) ({s}) (?:de|en) pourboires?","gagn\xe9 $1"),F.aU("(?:j'ai )?(?:gard\xe9|babysitt\xe9) (?:les|des) enfants(?: (?:de|du|des|d') ?{w})?,?(?: et)? (?:j'ai )?(?:eu|re\xe7u|touch\xe9|gagn\xe9)","gagn\xe9"),F.aU("(?<!\\d.*)(?:(?:et|donc|alors) )?je (?:l'|les )(?:ai )?(?:rendue?s?|renvoy\xe9e?s?|retourn\xe9e?s?|ramen\xe9e?s?|rapport\xe9e?s?)(?=[\\s,]+{s}\\W*$)"," remboursement "),F.aU("^\\W*(?:un )?avoir (?:de )?(?={s}\\W*$)",u),F.aU("avoir (?=(?:d'|de |du |chez )?(?:edf|engie|orange|sfr|free|bouygues|zara|ikea|amazon|fnac|d\xe9cathlon|veolia))",u),F.aU("(?:j'ai |on a )?sous-lou(?:\xe9|er|e)","vendu"),F.aU("{w} m'a (?:rachet\xe9|achet\xe9) (?:le|la|les|mon|ma|mes) ({t})(?: (?:pour|\xe0))? (?={s})","vendu $1 "),F.aU("(?:j'ai |on a )?(?:r\xe9cup\xe9r\xe9|eu) (?:la|ma|notre) caution","on m'a rendu la caution"),F.aU("(?:j'ai |on a )?(?:renvoy\xe9|retourn\xe9|rapport\xe9|ramen\xe9) (?=(?:un|une|le|la|les|des|mon|ma|mes) )","j'ai rendu ")],B.a4("F<+(cW,j(e_))>"))})
w($,"fbB","e_4",()=>F.cL0("ramen\xe9|rendu|renvoy\xe9|retourn\xe9|rapport\xe9|remboursement|rembours\xe9e?|vendue?s?|vente|r\xe9cup\xe9r\xe9","(?:frais de )?(?:port|livraison|dossier|envoi|m\xe9nage|nettoyage|retour)|frais|commission|r\xe9parations?|d\xe9g\xe2ts","moins|ils ont gard\xe9|ont gard\xe9|m'ont (?:retenu|pris|factur\xe9)|en d\xe9duisant|apr\xe8s","pas|jamais|encore|vais|veux","de|du|des|d|pour|la|le|les|en|un|une|et|mais|sur|que|vinted|leboncoin|ebay|pay\xe9|j'ai|euros"))
w($,"f30","cWI",()=>{var v=C.kz.gci()
return"("+v.aa(v,"|")+")"})
w($,"erS","dmV",()=>A.e3F())
w($,"fbE","e_7",()=>F.bky("on m'a (?:rembours\xe9|rendu|vers\xe9)|mutuelle|s\xe9cu|assurances?|efface|supprime|enl\xe8ve|annule|change|corrige|pardon|je veux dire|une? autre|en fait|finalement non|chaque (?:mois|semaine|jour)|par (?:mois|semaine|jour|an)|tous les|toutes les|mensuel(?:le)?|salaire|prime|vendue?s?|revendue?s?|je (?:l'|les )ai (?:rendue?s?|renvoy\xe9e?s?)|j'ai rendu|gagn\xe9|gratuite?s?|offerte?s?|anniversaire|no\xebl|la prochaine fois|(?:m\xe8re|p\xe8re|parents|maman|papa|mamie|papi|papy|grand-?m\xe8re|grand-?p\xe8re|tante|oncle|patron|chef|employeur) (?:m'a|m'ont|me) (?:donn\xe9|fil\xe9|donne|donnent|vir\xe9)","centimes?|cents?|sous",C.dMQ,C.cKV,"euros?|balles|francs?|dollars?|piastres?","(\\d+)\\s*(?:\u20ac|euros?|francs?|dollars?|piastres?)\\s+(?:et\\s+)?(\\d\\d)(?!\\s*(?:%|pour|euros?|francs?|dollars?|piastres?|\u20ac|de(?![a-z\xe0-\xff])|d'|avec|par))","aussi|ensuite|puis|alors|ah|euh|et|mais|donc|alors|puis|en|avec|de|du|des|pour|\xe0|au|entre|que|un|une|le|la|les",C.dJK,"(?:c'|\xe7a )?(?:\xe9tait|\xe9taient|est|sont|a co\xfbt\xe9|ont co\xfbt\xe9|fait|faisait)","(?!(?:moi|je|j'ai|me|on|nous|il|elle|ils|elles|\xe7a|que|qui|et|a|ai|ont|pas|ne|non|chacun|addition|l'addition|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|part|c'est|c'\xe9tait|au|en)(?![a-z\xe0-\xff]))(?:(?:mon|ma|mes|le|la|les|un|une) )?[a-z\xe0-\xff\u0153-]+(?: de (?:classe|travail|bureau))?"))
w($,"f0r","dQE",()=>A.dT("(?<![a-z\xe0-\xff\u0153'\u2019])(?:m\xe8re|p\xe8re|maman|papa|mamie|papi|papy|m\xe9m\xe9|p\xe9p\xe9|grand-?m\xe8re|grand-?p\xe8re|tante|oncle|marraine|parrain)\\s+(?:m'a|me)\\s+donn\xe9?e?(?![a-z\xe0-\xff\u0153])"))
w($,"fbD","e_6",()=>A.dT("(?<![a-z\xe0-\xff\u0153'\u2019])(?:(?:avec|moins|et|mais|j'avais|j'ai\\s+eu|il\\s+y\\s+avait|c'\xe9tait|\xe0|ils\\s+m'ont\\s+fait|on\\s+m'a\\s+fait)\\s+)*(?:une?\\s+|la\\s+)?(?:(?:r\xe9duction|r\xe9duc|remise|rabais|ristourne)\\s+(?:de\\s+)?)?(\\d\\d?)\\s*(?:%|pour\\s*cents?|pourcents?)(?:\\s+(?:de\\s+)?(?:r\xe9duction|r\xe9duc|remise|rabais|ristourne|moins))?(?!\\s+de\\s+pourboire)"))
w($,"fbC","e_5",()=>A.dT("(?<![a-z\xe0-\xff\u0153'\u2019])(?:(?:et|plus|avec|j'ai\\s+laiss\xe9|on\\s+a\\s+laiss\xe9|ajoute|rajoute)\\s+)*(?:un\\s+|les\\s+)?(\\d\\d?)\\s*(?:%|pour\\s*cents?|pourcents?)\\s+de\\s+pourboire(?:\\s+en\\s+plus)?(?![a-z\xe0-\xff\u0153])"))
w($,"fbG","e_9",()=>B.d([new B.c(A.dT("^\\W*(?:(?:et|mais|finalement)\\s+)*(?:le\\s+|la\\s+|les\\s+|l')[a-z\xe0-\xff\u0153&'\u2019-]+\\s+(?:\xe0|de)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:je\\s+(?:le|la|les)\\s+(?:rends|renvoie|retourne|ram\xe8ne)|je\\s+l'ai\\s+rendue?|je\\s+les\\s+ai\\s+rendue?s)(?=\\W*$)"),new A.cFI()),new B.c(A.dT("^\\W*(?:(?:finalement|en\\s+fait|mais)[\\s,]+)+(?:((?:le\\s+|la\\s+|les\\s+|l')[a-z\xe0-\xff\u0153&'\u2019-]+)\\s+non|(?:non\\s+)?pas\\s+((?:le\\s+|la\\s+|les\\s+|l')[a-z\xe0-\xff\u0153&'\u2019-]+))(?=\\W*$)"),new A.cFJ()),new B.c(A.dT("(?<=mutuelle|s\xe9cu|assurance)\\s+(?:me\\s+)?(?:prend|couvre|paie)(?=\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d))"),new A.cFK()),new B.c(A.dT("j'ai\\s+donn\xe9\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:et\\s+)?(?:gardez|j'ai\\s+laiss\xe9)\\s+la\\s+monnaie"),new A.cFV()),new B.c(A.dT("^\\W*(?:on\\s+a\\s+|j'ai\\s+)?arrondi\\s+\xe0\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cG5()),new B.c(A.dT("(?<=\\d(?:\\s+euros?)?)[\\s,]+(?:la\\s+)?moiti\xe9\\s+(?:du|de\\s+la|des)\\s+[a-z\xe0-\xff\u0153&'\u2019-]+\\s+(?:est|sont|\xe9tait|\xe9taient)(?![a-z\xe0-\xff\u0153])\\D*$"),new A.cGg()),new B.c(A.dT("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:(?:mais|et|puis|alors|avec|il\\s+y\\s+avait|y\\s+avait|j'avais|j'ai\\s+eu|ils\\s+m'ont\\s+fait|on\\s+m'a\\s+fait)\\s+)*(?:(?:\xe0\\s+)?moins\\s+|(?:une\\s+|la\\s+)?(?:r\xe9duction|r\xe9duc|remise|rabais|ristourne)\\s+(?:de\\s+)?|sold\xe9e?s?\\s+\xe0\\s+(?:moins\\s+)?|-\\s*)(\\d\\d?)\\s*(?:%|pour\\s*cents?|pourcents?)(?:\\s+de\\s+(?:r\xe9duction|r\xe9duc|remise|rabais|ristourne))?"),new A.cGp()),new B.c(A.dT("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:(?:mais|et|puis|alors|avec|il\\s+y\\s+avait|y\\s+avait|j'avais|j'ai\\s+eu|ils\\s+m'ont\\s+fait|on\\s+m'a\\s+fait)\\s+)*(\\d\\d?)\\s*(?:%|pour\\s*cents?|pourcents?)\\s+(?:de\\s+(?:r\xe9duction|r\xe9duc|remise|rabais|ristourne|moins)|en\\s+moins)(?![a-z\xe0-\xff\u0153])"),new A.cGq()),new B.c(A.dT("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:(?:mais|et|puis|alors|avec|il\\s+y\\s+avait|y\\s+avait|j'avais|j'ai\\s+eu|ils\\s+m'ont\\s+fait|on\\s+m'a\\s+fait)\\s+)*(?:\xe0\\s+)?(?:la\\s+)?moiti\xe9\\s+prix(?![a-z\xe0-\xff\u0153])"),new A.cGr()),new B.c(A.dT("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:(?:mais|et|puis|alors|avec|il\\s+y\\s+avait|y\\s+avait|j'avais|j'ai\\s+eu|ils\\s+m'ont\\s+fait|on\\s+m'a\\s+fait)\\s+)*(?:un\\s+|une\\s+|le\\s+|la\\s+|ma\\s+|mon\\s+)?(?:bon(?:\\s+d'achat|\\s+de\\s+r\xe9duction)?|carte\\s+cadeau|ch\xe8que\\s+cadeau|coupon|r\xe9duction|remise|rabais|ristourne)\\s+(?:de\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cGs()),new B.c(A.dT("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:(?:mais|et|puis|alors|avec|il\\s+y\\s+avait|y\\s+avait|j'avais|j'ai\\s+eu|ils\\s+m'ont\\s+fait|on\\s+m'a\\s+fait)\\s+)*(?:moins\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)\\s+(?:de\\s+(?:r\xe9duction|remise|rabais|ristourne|bon|bons)|en\\s+bons?(?:\\s+d'achat)?|avec\\s+(?:le|un|mon)\\s+(?:bon|coupon))(?![a-z\xe0-\xff\u0153])"),new A.cGt()),new B.c(A.dT("^\\W*(?:(?:mais|et|puis|alors|avec|il\\s+y\\s+avait|y\\s+avait|j'avais|j'ai\\s+eu|ils\\s+m'ont\\s+fait|on\\s+m'a\\s+fait)\\s+)*(?:un\\s+|une\\s+|le\\s+|la\\s+)?(?:bon(?:\\s+d'achat|\\s+de\\s+r\xe9duction)|ch\xe8que\\s+cadeau|coupon|r\xe9duction|remise|rabais|ristourne)\\s+(?:de\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cFL()),new B.c(A.dT("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:mais\\s+)?(?:au\\s+lieu\\s+de|avant\\s+c'\xe9tait|\xe7a\\s+co\xfbtait|\xe7a\\s+valait)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=(?:\\s+chez\\s+[a-z\xe0-\xff\u0153&'\u2019-]+)?\\W*$)"),new A.cFM()),new B.c(A.dT("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:mais\\s+)?(?:je\\s+l'ai\\s+(?:eue?|pay\xe9e?)|sold\xe9e?s?|baiss\xe9e?s?|r\xe9duite?s?|en\\s+(?:promo|solde)s?)\\s+(?:\xe0\\s+|pour\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cFN()),new B.c(A.dT("(?:avec\\s+|donn\xe9\\s+)?un\\s+billet\\s+de\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)((?:\\s+[a-z\xe0-\xff\u0153&'\u2019-]+){0,4}?)[\\s,]+(?:et\\s+)?(?:(?:il|elle|on|ils|elles)\\s+)?m'(?:a|ont)\\s+rendu\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cFO()),new B.c(A.dT("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:et\\s+)?j'ai\\s+donn\xe9\\s+(?:un\\s+billet\\s+de\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?:[\\s,]+(?:et\\s+)?(?:il|elle|on|ils)\\s+m'(?:a|ont)\\s+rendu\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d))?(?=\\W*$)"),new A.cFP()),new B.c(A.dT("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)((?:\\s+(?!euro)[a-z\xe0-\xff\u0153&'\u2019-]+){0,4}?)[\\s,]+(?:mais\\s+|et\\s+)+(?:mon\\s+|ma\\s+|un\\s+)?([a-z\xe0-\xff\u0153&'\u2019-]+)\\s+(?:m'a\\s+(?:d\xe9j\xe0\\s+)?(?:rendu|rembours\xe9|donn\xe9|vir\xe9|pay\xe9)|me\\s+(?:rend|rembourse|donne|doit|vire))\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cFQ()),new B.c(A.dT("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)((?:\\s+(?!euro)[a-z\xe0-\xff\u0153&'\u2019-]+){0,4}?)[\\s,]+(?:(?:mais|et|dont|moi)\\s+)*(?:ma\\s+part\\s+(?:(?:c'est|c'\xe9tait|est|\xe9tait|fait|faisait)\\s+(?:de\\s+)?)?|(?:j'ai|je)\\s+(?:n'ai\\s+)?(?:mis|pay\xe9|mets|paie|paye)\\s+(?:que|seulement|juste)\\s+)(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cFR()),new B.c(A.dT("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:pour|\xe0)\\s+(deux|trois|quatre|cinq|six|sept|huit|neuf|dix|[2-9]|1\\d)[\\s,]+(?:mais\\s+|et\\s+)?(?:j'ai|je)\\s+(?:n'ai\\s+)?(?:pay\xe9|paie|paye|r\xe9gl\xe9)\\s+(?:seulement\\s+|juste\\s+|que\\s+)?(?:ma\\s+(?:place|part)|la\\s+mienne)(?=\\W*$)"),new A.cFS()),new B.c(A.dT("(?<![a-z\xe0-\xff\u0153'\u2019])(?:mais\\s+|et\\s+)?(?:j'ai|je)\\s+(?:n'ai\\s+)?(?:pay\xe9|paie|paye|r\xe9gl\xe9)\\s+(?:seulement\\s+|juste\\s+|que\\s+)(?:ma\\s+(?:place|part)|la\\s+mienne)(?=\\W*$)"),new A.cFT()),new B.c(A.dT("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:et\\s+)?(?:\xe0\\s+|on\\s+(?:a\\s+)?)?(?:divis(?:er|\xe9e?s?|e)|partag(?:er|\xe9e?s?|e))\\s+(?:en|par|entre|\xe0)\\s+(deux|trois|quatre|cinq|six|sept|huit|neuf|dix|[2-9]|1\\d)(?:\\s+personnes)?(?=\\W*$)"),new A.cFU()),new B.c(A.dT("(?<![a-z\xe0-\xff\u0153'\u2019])(?:(?:que\\s+)?(?:j'ai|on\\s+a|je|on)\\s+)?(?:partag\xe9e?s?|partage|divis\xe9e?s?|divise)\\s+(?:\xe7a\\s+|tout\\s+)?avec\\s+(?:mes\\s+|les\\s+)?(deux|trois|quatre|cinq|six|sept|huit|neuf|dix|[2-9]|1\\d)\\s+[a-z\xe0-\xff\u0153&'\u2019-]+"),new A.cFW()),new B.c(A.dT("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:mais\\s+|et\\s+)?avec\\s+(?:le\\s+)?pourboire\\s+(?:\xe7a\\s+fait\\s+|c'est\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cFX()),new B.c(A.dT("(?<![a-z\xe0-\xff\u0153'\u2019])(?:la\\s+)?moiti\xe9\\s+(?:c'est\\s+|est\\s+)?(?:pour|\xe0)\\s+(?!moi)(?:mon\\s+|ma\\s+)?[a-z\xe0-\xff\u0153&'\u2019-]+(?=\\W*$)"),new A.cFY()),new B.c(A.dT("(?<![a-z\xe0-\xff\u0153'\u2019])(?:la\\s+|une\\s+)?note\\s+(?:du|de\\s+la)\\s+(?=(?:resto|restaurant|bar|caf\xe9|bistrot)(?![a-z\xe0-\xff\u0153]))"),new A.cFZ()),new B.c(A.dT("(?<![a-z\xe0-\xff\u0153'\u2019])(?:la\\s+|une\\s+)?note(?=\\s+(?:du|de\\s+la|chez)\\s+(?:resto|restaurant|bar|garage|caf\xe9|bistrot|h\xf4tel|dentiste)(?![a-z\xe0-\xff\u0153]))"),new A.cG_()),new B.c(A.dT("(?<![a-z\xe0-\xff\u0153'\u2019])(?:la\\s+|une\\s+)note(?=\\s+(?:du|de|d'|des|chez)\\s*[a-z\xe0-\xff])"),new A.cG0()),new B.c(A.dT("(?<![a-z\xe0-\xff\u0153'\u2019])(?:en\\s+fait\\s+)?note\\s+aussi(?![a-z\xe0-\xff\u0153])"),new A.cG1()),new B.c(A.dT("(?<![a-z\xe0-\xff\u0153'\u2019])(?:chambre|bureau|appartement)\\s+(?:num\xe9ro\\s+)?\\d{1,4}\\s+(?:au|\xe0)\\s+(?:\\S+\\s+)?\xe9tage(?![a-z\xe0-\xff\u0153])"),new A.cG2()),new B.c(A.dT("^\\W*(?:mais\\s+)?(?:(?:il|elle|ils|elles|c')\\s*(?:est|\xe9tait|sont|\xe9taient)\\s+|finalement\\s+)?(?:sold\xe9e?s?|en\\s+(?:promo|solde)s?|baiss\xe9e?s?)\\s+(?:\xe0\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cG3()),new B.c(A.dT("^\\W*(?:mais\\s+|et\\s+)?je\\s+(?:l'|les\\s+)ai\\s+(?:rendue?s?|renvoy\xe9e?s?|retourn\xe9e?s?|ramen\xe9e?s?)[\\s,]+(?:et\\s+)?(?:rembours\xe9e?s?|on\\s+m'a\\s+(?:tout\\s+)?rembours\xe9)(?=\\W*$)"),new A.cG4()),new B.c(A.dT("(?<![a-z\xe0-\xff\u0153'\u2019])(?:un|le)\\s+(tiers|quart)\\s+(?:c'est\\s+(?:moi|pour\\s+moi)|pour\\s+moi)(?=\\W*$)|(?<![a-z\xe0-\xff\u0153'\u2019])(?:j'ai\\s+pay\xe9|je\\s+paie|je\\s+paye)\\s+(?:un|le)\\s+(tiers|quart)(?=\\W*$)"),new A.cG6()),new B.c(A.dT("^\\W*(?:et\\s+)?(?:j'ai|on\\s+a)\\s+laiss\xe9\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cG7()),new B.c(A.dT("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:mais\\s+|et\\s+|dont\\s+)?(?:mon\\s+|ma\\s+)?(?!(?:on|il|elle|qui|y|j'ai|chacun)(?![a-z\xe0-\xff\u0153]))([a-z\xe0-\xff\u0153&'\u2019-]+)\\s+(?:a\\s+(?:pay\xe9|mis|r\xe9gl\xe9)|paie|paye|met)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cG8()),new B.c(A.dT("(?<![a-z\xe0-\xff\u0153'\u2019])(?:on\\s+(?:\xe9tait|est)|nous\\s+\xe9tions)\\s+(?:\xe0\\s+)?(deux|trois|quatre|cinq|six|sept|huit|neuf|dix|[2-9]|1\\d)[\\s,]+(?:(?:et\\s+)?chacun\\s+(?:a\\s+pay\xe9\\s+|paie\\s+|paye\\s+)?(?:sa\\s+part|pour\\s+soi)|dessus|\xe0\\s+payer)(?=\\W*$)"),new A.cG9()),new B.c(A.dT("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:et\\s+)?(?:j'ai\\s+)?(?:pay\xe9\\s+)?(?:aussi\\s+)?(?:pour|celui\\s+de|celle\\s+de)\\s+[a-z\xe0-\xff\u0153&'\u2019-]+[\\s,]+(?:donc|soit|\xe7a\\s+fait)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cGa()),new B.c(A.dT("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:et\\s+|mais\\s+)?(?:mon\\s+|ma\\s+)?(?!(?:on|il|elle|qui|j'ai)(?![a-z\xe0-\xff\u0153]))[a-z\xe0-\xff\u0153&'\u2019-]+\\s+(?:paie|paye|met|a\\s+pay\xe9|a\\s+mis)\\s+(?:la\\s+|l'autre\\s+)?moiti\xe9(?![a-z\xe0-\xff\u0153])"),new A.cGb()),new B.c(A.dT("(?<=\\d(?:\\s+euros?)?)[\\s,]+(?:et\\s+)?(?:(?:j'ai\\s+)?pay\xe9\\s+)?avec\\s+un\\s+billet\\s+de\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W|$)"),new A.cGc()),new B.c(A.dT("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)\\s+\xe0\\s+(deux|trois|quatre|cinq|six|sept|huit|neuf|dix|[2-9]|1\\d)(?=\\W*$)"),new A.cGd()),new B.c(A.dT("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)((?:\\s+(?!euro)[a-z\xe0-\xff\u0153&'\u2019-]+){0,4}?)[\\s,]+(?:et\\s+|mais\\s+)?(?:mon\\s+|ma\\s+)?[a-z\xe0-\xff\u0153&'\u2019-]+\\s+(?:m'a\\s+(?:rendu|rembours\xe9|pay\xe9|donn\xe9)|a\\s+pay\xe9|paie|me\\s+rend)\\s+sa\\s+part[\\s,]+(?:de\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cGe()),new B.c(A.dT("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:et\\s+)?chacun\\s+(?:a\\s+pay\xe9|paie|paye|met|a\\s+mis)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cGf()),new B.c(A.dT("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)\\s+pour\\s+(deux|trois|quatre|cinq|six|sept|huit|neuf|dix|[2-9]|1\\d)[\\s,]+(?:mais\\s+|et\\s+)?(?:mon\\s+|ma\\s+)?[a-z\xe0-\xff\u0153&'\u2019-]+\\s+(?:a\\s+pay\xe9|paie|paye)\\s+(?:la\\s+sienne|sa\\s+(?:part|place))(?=\\W*$)"),new A.cGh()),new B.c(A.dT("^\\W*(?:(?:mais|et|puis|alors|avec|il\\s+y\\s+avait|y\\s+avait|j'avais|j'ai\\s+eu|ils\\s+m'ont\\s+fait|on\\s+m'a\\s+fait)\\s+)*(?:des\\s+|mes\\s+)?bons\\s+(?:de\\s+|pour\\s+)(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cGi()),new B.c(A.dT("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:(?:et|plus|avec)\\s+)*(?:un\\s+)?(\\d\\d?)\\s*(?:%|pour\\s*cents?|pourcents?)\\s+de\\s+pourboire(?:\\s+en\\s+plus)?(?![a-z\xe0-\xff\u0153])"),new A.cGj()),new B.c(A.dT("(?<![a-z\xe0-\xff\u0153'\u2019])(?:j'ai\\s+)?donn\xe9\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:et\\s+)?(?:(?:il|elle|on|ils)\\s+m'(?:a|ont)\\s+rendu\\s+|(?:j'ai\\s+)?(?:eu|re\xe7u|r\xe9cup\xe9r\xe9)\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)\\s+de\\s+monnaie(?=\\W*$)"),new A.cGk()),new B.c(A.dT("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+entre\\s+((?:[a-z\xe0-\xff\u0153&'\u2019-]+[\\s,]+){1,6}?)et\\s+moi(?=\\W*$)"),new A.cGl()),new B.c(A.dT("(?<![a-z\xe0-\xff\u0153'\u2019])(?:r\xe9gl\xe9|pay\xe9|facture\\s+d(?:e\\s+)?)\\s*(?:l')?eau(?=[\\s,]+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d))"),new A.cGm()),new B.c(A.dT("(?<=\\d(?:\\s+euros?)?)[\\s,]+pour\\s+(deux|trois|quatre|cinq|six|sept|huit|neuf|dix|[2-9]|1\\d)\\s+(?:mois|jours|semaines)(?=\\W*$)"),new A.cGn()),new B.c(A.dT("^\\W*(?:et\\s+)?moins\\s+(?:un\\s+|le\\s+)?(?:retour|avoir)\\s+(?:de\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cGo())],B.a4("F<+(cW,j(e_))>")))
w($,"f2U","ayi",()=>B.b("^(?:euros?|eur|e|balles|dollars?|usd|cad|francs?|chf|piastres?)$",!0,!1,!1))
w($,"eYz","d6v",()=>B.b("^(?:centimes?|cents|cts?)$",!0,!1,!1))
w($,"f7F","dWU",()=>B.b("(?<=\\d\\s|(?:vingt|trente|quarante|cinquante|soixante|cinq|dix)\\s)sous(?=\\s+(?:de|chez|pour)(?:\\s|$)|\\W*$)",!1,!1,!1))
w($,"f5x","dUZ",()=>B.b("([\u20ac$\xa3])?\\s?(\\d{1,3}(?:[.,']\\d{3})+(?:[.,]\\d{1,2})?(?!\\d)|\\d+(?:[.,:']\\d{1,2}(?!\\d))?)\\s?([\u20ac$\xa3])?(\\s?%|(?:er|\xe8re|ere|\xe8me|eme|nde?|e|k)(?![\\w\xe0-\xff])|[\xba\xb0])?|[a-z\xe0-\xf6\xf8-\xff\u0153][\\w\xe0-\xf6\xf8-\xff\u0153'&+-]*(?:\\.(?:com|net)(?![\\w]))?|&|[.,;:!?]",!1,!1,!1))
w($,"eYW","dOw",()=>B.b("(?<![a-z\xe0-\xff\u0153\\d_])(?:(?:il est|\xe0|a|vers|jusqu'\xe0|d\xe8s|de|avant|apr\xe8s|pour|depuis)\\s+)?(?:\\d{1,2}\\s?h(?:\\s?\\d\\d)?(?![a-z\xe0-\xff\u0153_])|(?<=(?:\xe0|vers|d\xe8s|avant|apr\xe8s)\\s)\\d{1,2}\\s+heures?\\s+\\d\\d(?!\\s*(?:\u20ac|euros?|[.,]\\d|\\d))|(?:\\d{1,2}|(?:une|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|onze|douze|treize|quatorze|quinze|seize|dix-sept|dix-huit|dix-neuf|vingt|vingt et une|vingt-deux|vingt-trois))\\s+heures?(?![a-z\xe0-\xff\u0153_])|(?<=(?:\xe0|vers|d\xe8s|avant|apr\xe8s)\\s)\\d{1,2}:\\d\\d(?!\\d)|(?<=(?:\xe0|a|vers)\\s)(?:midi|minuit)(?![a-z\xe0-\xff\u0153_]))(?:\\s+(?:et|moins)\\s+(?:demie?|quart|le quart|dix|vingt|cinq)(?![a-z\xe0-\xff\u0153_]))?(?:\\s+(?:du matin|du soir|de l'apr\xe8s-midi|pile)(?![a-z\xe0-\xff\u0153_]))?",!1,!1,!1))
w($,"f3k","dSW",()=>{var v,u,t,s,r=B.d([],B.a4("F<+(cW,j(e_))>"))
for(v=C.Wq.gci(),v=[new B.c("aujourd['\\s]?hui",new A.cri()),new B.c("avant[\\s-]hier",new A.crj()),new B.c("apr\xe8s[\\s-]demain|apres[\\s-]demain",new A.cru()),new B.c("apr\xe8s[\\s-]?midi|apres[\\s-]?midi|aprem(?![a-z])",new A.crF()),new B.c("quelqu'un",new A.crQ()),new B.c("(?:five|5)\\s+guys",new A.cs0()),new B.c("(chez|station)\\s+total(?!\\s+(?:de|\\d+[.,]?\\d*\\s+pour))",new A.csb()),new B.c("(?:office|microsoft)\\s+365",new A.csj()),new B.c("trading\\s+212",new A.csk()),new B.c("optic(?:al)?\\s+2\\s?000",new A.csl()),new B.c("sport\\s+2\\s?000",new A.crk()),new B.c("auto\\s?5(?![\\d.,])",new A.crl()),new B.c("d'(?=\\d)",new A.crm()),new B.c("(?:une\\s+(?:petite\\s+|bonne\\s+)?)?("+v.aa(v,"|")+")(?:\\s+(?:de\\s+|d')?(?=euros|balles|francs|dollars|jours)|(?=\\s+(?:chez|\xe0|au|en|pour)\\s|\\s*$))",new A.crn()),new B.c("\xe0\\s+peu\\s+pr\xe8s|plus\\s+ou\\s+moins|et\\s+quelques|et\\s+des\\s+poussi\xe8res|un\\s+peu\\s+(?:plus|moins)\\s+de|plus\\s+de(?=\\s+\\d)|dans\\s+les(?=\\s+\\d+\\s*(?:\u20ac|euros))|ou\\s+quelque\\s+chose\\s+comme\\s+\xe7a|quelque\\s+chose\\s+comme(?:\\s+\xe7a)?|au\\s+moins|je\\s+pense\\s+que|je\\s+crois\\s+que|en\\s+soir\xe9e",new A.cro()),new B.c("(?:(?:un|une|\\d+|deux|trois)\\s+)?(?:demi[\\s-])?(?:kilos?|litres?)(?:\\s+et\\s+(?:demie?|quart))?(?:\\s+(?:de\\s+|d'))?(?=\\S)|(?:une\\s+)?demi[\\s-](?:livre|douzaine)\\s+(?:de\\s+|d')|trois\\s+quarts\\s+de\\s+",new A.crp()),new B.c("(?:une|deux|trois|\\d)\\s+paires?\\s+de",new A.crq()),new B.c("(?<=\\d(?:\\s?\u20ac|\\s+euros?)\\s+)euh+\\s+(?=\\d\\d(?!\\d))",new A.crr()),new B.c("trois\\s+fois\\s+rien|du\\s+coup",new A.crs()),new B.c("moiti\xe9[\\s-]moiti\xe9|fifty[\\s-]fifty|50[\\s/-]50",new A.crt()),new B.c("(?:un\\s+)?demi[\\s-]euros?(?![a-z])",new A.crv()),new B.c("(?:une?\\s+(?:r\xe9duction|remise|rabais)\\s+de\\s+|avec\\s+|moins\\s+)?\\d+\\s*(?:%|pour\\s?cents?)(?:\\s+de\\s+(?:r\xe9duction|remise|rabais|pourboire))?",new A.crw()),new B.c("(?:pour|\xe0)\\s+(?:(?:deux|trois|quatre|cinq|six)(?=\\s*,\\s*\\d|\\s+(?:(?:pour|\xe0)\\s+)?\\d)|\\d(?=\\s*,\\s+\\d|\\s+(?:pour\\s+)?\\d+(?:[.,]\\d+)?\\s*(?:\u20ac|euros?)))",new A.crx()),new B.c("(?<=\\d(?:\\s*(?:\u20ac|euros?|francs?|dollars?))?\\s)(?:pour|\xe0)\\s+(?:deux|trois|quatre|cinq|six)(?=\\W*$)",new A.cry()),new B.c("(?:tout\\s+\xe0\\s+l'heure|\xe0\\s+l'instant)",new A.crz()),new B.c("bio\\s+c[\\s\\W]+bon",new A.crA()),new B.c("primes?\\s+(?:d'assurance\\s+)?(?=(?:assura|css|helsana|swica|visana|sanitas|concordia|groupe\\s+mutuel|kpt|atupri)(?![a-z]))",new A.crB()),new B.c("(?<=(?:d\xe9jeuner|d\xeener|brunch|dejeuner|diner)\\s+chez\\s+)cora",new A.crC()),new B.c("(?<=chez\\s+)tim(?:'?s)?(?!\\s+hortons|[a-z])",new A.crD()),new B.c("(?<!tant\\s)pis(?=\\s)",new A.crE()),new B.c("(?:un\\s+)?quat'?\\s?sous",new A.crG()),new B.c("(?:h|c)\\s+et\\s+(?:m|a)(?=\\W|$)",new A.crH())],u=v.length,t=0;t<u;++t){s=v[t]
r.push(new B.c(B.b("(?<![a-z\xe0-\xff\u0153\\d_])(?:"+s.a+")",!1,!1,!1),s.b))}return r})
w($,"f7J","dWY",()=>B.b("(?<=(?:l\xe0|la))-(?=(?:dedans|dessus|bas)(?![a-z\xe0-\xff\u0153_]))|(?<=(?<![a-z\xe0-\xff\u0153\\d_])(?:[a-z\xe0-\xff]+-)*[a-z\xe0-\xff]+)-(?=(?:le|la|les|moi|toi|lui|leur|y|en|nous|vous|tu|il|on|je|ce|ci|l\xe0|t|un|et)(?![a-z\xe0-\xff\u0153_]))|(?<=(?:vingts?|trente|quarante|cinquante|soixante|septante|huitante|nonante|quatre|dix|cent|cents|mille|deux|trois|cinq|six|sept|huit|neuf|et|onze|douze|treize|quatorze|quinze|seize))-(?=(?:vingts?|dix|cents?|mille|un|une|deux|trois|quatre|cinq|six|sept|huit|neuf|onze|douze|treize|quatorze|quinze|seize|et)(?![a-z\xe0-\xff]))",!1,!1,!1))
w($,"f_9","dPB",()=>B.b("(?<![a-z\xe0-\xff\u0153\\d_])(j|c|n|s|m|t|qu|jusqu|lorsqu|puisqu|presqu)'(?=[a-z\xe0-\xff])",!1,!1,!1))
w($,"f9s","dYx",()=>B.b("^(?:personnes|amis|minutes|heures|jours|semaines|mois|ans|percent|janvier|fevrier|mars|avril|mai|juin|juillet|aout|septembre|octobre|novembre|decembre|plus|moins)$",!0,!1,!1))
w($,"eXz","dNh",()=>{var v,u,t,s=B.D(x.N,B.a4("u4"))
for(v=0;v<47;++v){u=C.doX[v].a
t=u[0]
s.m(0,t,A.eda(t,u[1],u[2],u[3]))}return s})
w($,"fbA","ME",()=>{var v="moto|scooter",u=$.dNh(),t=A.dho("eat =3: caf\xe9, caf\xe9s, petit caf\xe9, caf\xe9-croissant, caf\xe9 croissant, caf\xe9 cr\xe8me, tartine, tartines, viennois, caf\xe9 viennois, renvers\xe9, caf\xe9 au lait, caf\xe9 allong\xe9, caf\xe9 gourmand, expresso, espresso, noisette, cappuccino, latte, d\xe9ca, d\xe9caf\xe9in\xe9, th\xe9, th\xe9s, th\xe9 \xe0 la menthe, infusion, tisane, matcha, chai, chocolat chaud, chocolats chauds, glace, glaces, cornet de glace, sorbet, granit\xe9, milkshake, smoothie, bubble tea, gaufre, gaufres, cr\xeape, cr\xeapes, galette, churros, beignet, donut, donuts, muffin, cookie, go\xfbter, go\xfbters, petit-d\xe9jeuner, petit-d\xe9j, petits-d\xe9jeuners, ptit-d\xe9j, d\xe9j, en-cas, panini, paninis, croque-monsieur, croque-madame, quiche, part de quiche, part de pizza, viennoiserie, viennoiseries, pain au chocolat, pains au chocolat, chocolatine, chocolatines, croissant, croissants\neat =5: bi\xe8re, bi\xe8res, petite bi\xe8re, pinte, pintes, demi, demis, verre de vin, verres de vin, verre de rouge, verre de blanc, ballon de rouge, verre, verres, boire un coup, bu un coup, soda, diabolo, pastis, ricard, kir, spritz, panach\xe9, shot, shots, cidre au bar, boisson, boissons, consommation, conso, consos, ristrette, ristretto, ballon, ballons, liqueur douce, d\xe9ci de blanc\nfun eat =12: cocktail, cocktails, mojito, mojitos, gin tonic, gin to, tourn\xe9e, tourn\xe9e de bi\xe8res, planche, planche ap\xe9ro, planche mixte, tapas, digestif, digestifs, verr\xe9e, verr\xe9es, ap\xe9ro d\xeenatoire, cinq \xe0 sept\neat =13: menu, menus, menu du jour, plat du jour, formule, formule midi, formule du midi, sandwich, sandwichs, sandwiches, sandwich jambon beurre, jambon beurre, burger, burgers, hamburger, hamburgers, cheeseburger, pizza, pizzas, kebab, kebabs, grec, d\xfcr\xfcm, falafel, shawarma, burrito, tacos, taco, nachos, hot-dog, hot-dogs, ramen, ramens, sushi, sushis, maki, makis, pok\xe9 bowl, poke bowl, pok\xe9, nouilles saut\xe9es, curry, bo bun, bobun, pho, nems, couscous, tajine, paella, moules frites, steak frites, frites, barquette de frites, cornet de frites, poulet r\xf4ti, fast-food, food truck, raclette au resto, fondue, tartare, bavette, brunch, brunchs, poutine, salade c\xe9sar, fish and chips, repas de midi, repas du midi, casse-cro\xfbte, mitraillette, dagobert, fricadelle, pistolet garni, gu\xe9dille, sous-marin, sous-marins, frites et burger\neat =20: planche mixte, planche ap\xe9ro, planche de charcuterie, pique-nique, pique-niques\neat =25: addition, l'addition, d\xe9jeuner, d\xe9jeuners, d\xe9jeun\xe9, d\xeener, d\xeeners, d\xeen\xe9, souper, soupers, soup\xe9, repas, resto, restos, restaurant, restaurants, restau, restaus, manger, mang\xe9, manger dehors, bouffer, bouff\xe9, midi au resto, resto du midi, repas de famille, repas d'entreprise, repas de no\xebl au resto, livraison de repas, repas livr\xe9, plat \xe0 emporter, plats \xe0 emporter, \xe0 emporter, traiteur, traiteur chinois, buffet, buffet \xe0 volont\xe9, cr\xeaperie, pizzeria, brasserie, bistrot, bistro, italien, chinois, japonais, mexicain, indien, tha\xef, tha\xeflandais, libanais, vietnamien, marocain, cor\xe9en, grill, r\xf4tisserie, bouillon\neat =7: caf\xe9t\xe9ria, caf\xe8t, bar, bars, pub, pubs, troquet, buvette, cantine, cantine du boulot, cantine d'entreprise, self, glacier, salon de th\xe9, guinguette, ap\xe9ro, ap\xe9ros, ap\xe9ritif, afterwork, terrasse, snack, snack-bar, distributeur de boissons, friterie, baraque \xe0 frites\nfood =35: courses, course, faire les courses, courses de la semaine, courses de no\xebl, grosses courses, petites courses, commissions, supermarch\xe9, supermarch\xe9s, hypermarch\xe9, sup\xe9rette, \xe9picerie, \xe9piceries, \xe9picier, \xe9picerie du coin, d\xe9panneur, march\xe9, march\xe9s, halles, alimentation, nourriture, bouffe, provisions, magasin bio, primeur, mara\xeecher, amap, panier de l\xe9gumes, panier bio, drive, commerces, repas de no\xebl, r\xe9veillon\nfood =4: lait, pain, pains, baguette, baguettes, tradition, pain de mie, pain complet, miche, brioche, \u0153ufs, \u0153uf, douzaine d'\u0153ufs, bo\xeete d'\u0153ufs, beurre, margarine, fromage, fromages, fromage r\xe2p\xe9, gruy\xe8re, comt\xe9, camembert, brie, ch\xe8vre, roquefort, mozzarella, parmesan, raclette, yaourt, yaourts, yogourt, cr\xe8me fra\xeeche, cr\xe8me liquide, farine, sucre, sel, poivre, riz, p\xe2te \xe0 tarte, p\xe2te bris\xe9e, p\xe2te feuillet\xe9e, p\xe2te \xe0 pizza, p\xe2tes, spaghettis, coquillettes, nouilles, semoule, quinoa, c\xe9r\xe9ales, flocons d'avoine, granola, muesli, miel, confiture, confitures, compote, compotes, beurre de cacahu\xe8te, nutella, p\xe2te \xe0 tartiner, ketchup, mayonnaise, mayo, moutarde, huile, huile d'olive, vinaigre, \xe9pices, tofu, houmous, conserves, bo\xeete de conserve, haricots, haricots verts, petits pois, lentilles, pois chiches, mais_, ma\xefs en bo\xeete, tomate, tomates, sauce tomate, pommes de terre, patates, oignon, oignons, ail, \xe9chalotes, carottes, concombre, concombres, salade, salades, \xe9pinards, brocoli, champignons, poivrons, avocat, avocats, courgettes, aubergines, poireaux, potiron, chou, chou-fleur, radis, endives, fruit, fruits, l\xe9gume, l\xe9gumes, fruits et l\xe9gumes, pommes, pomme, bananes, banane, orange_fruit, cl\xe9mentines, mandarines, citron, citrons, fraises, framboises, myrtilles, raisin, raisins, melon, past\xe8que, ananas, mangue, mangues, poires, poire, p\xeaches, abricots, cerises, prunes, kiwis, noix, amandes, cacahu\xe8tes, pistaches, fruits secs, coca, coca-cola, pepsi, fanta, ice tea, limonade, jus, jus de fruits, jus d'orange, jus de pomme, eau, eau gazeuse, bouteille d'eau, pack d'eau, packs d'eau, bouteilles d'eau, sirop de menthe, boisson \xe9nergisante, red bull, monster, sachets de th\xe9, caf\xe9 moulu, caf\xe9 en grains, paquet de caf\xe9, capsules de caf\xe9, dosettes, capsules, lait d'avoine, lait d'amande, lait de soja, chocolat, chocolats, tablette de chocolat, bonbon, bonbons, sucreries, chewing-gum, chewing-gums, chips, paquet de chips, popcorn, biscuit, biscuits, g\xe2teaux ap\xe9ro, g\xe2teaux secs, madeleines, barres de c\xe9r\xe9ales, gla\xe7ons, soupe, soupes, olives, thon, sardines, levure, pizza surgel\xe9e, surgel\xe9s, plats pr\xe9par\xe9s, plat pr\xe9par\xe9, tartelette, \xe9clair, \xe9clairs, macarons, chouquettes, tarte aux pommes, papillotes, sirop d'\xe9rable, sp\xe9culoos, pistolet, pistolets, couque, couques, cramique, craquelin, beurre de pinottes, pinottes, petit pain, petits pains, ballon de pain, weggli, chocolat suisse, tablette, melons, liqueurs\nfood =4: bouteilles, bouteilles vides, bouteilles consign\xe9es, canettes vides\nfood =12: jenever, geni\xe8vre, p\xe9k\xe8t, p\xe9ket, fendant, d\xf4le, petite arvine, humagne, lavaux, williamine, abricotine, damassine, absinthe, bouteille de blanc, bouteille de ros\xe9, bouteille de rhum, bouteille de whisky, bouteille de gin, cidre de glace, vin de glace, caisse de bi\xe8res, caisse de bi\xe8re, bac de bi\xe8res, bac de bi\xe8re, casier de bi\xe8res, viande, viandes, b\u0153uf, viande hach\xe9e, steak hach\xe9, steaks hach\xe9s, steak, steaks, veau, agneau, poulet, blancs de poulet, escalopes, porc, r\xf4ti, lardons, bacon, jambon, saucisson, saucissons, saucisse, saucisses, merguez, chipolatas, charcuterie, pate_, foie gras, dinde, canard, magret, saumon, saumon fum\xe9, cabillaud, poisson, poissons, crevettes, moules, hu\xeetres, fruits de mer, vin, vins, bouteille de vin, bouteilles de vin, bouteille de rouge, vin rouge, vin blanc, ros\xe9, champagne, bouteille de champagne, cr\xe9mant, prosecco, cidre, vodka, whisky, gin, rhum, liqueur, alcool, pack de bi\xe8res, packs de bi\xe8res, caviste, boucherie, boucher, poissonnerie, poissonnier, charcutier, fromagerie, fromager, boulangerie, boulangeries, boulanger, boulang\xe8re, p\xe2tisserie, p\xe2tisseries, p\xe2tissier, g\xe2teau, g\xe2teaux, g\xe2teau d'anniversaire, tarte, tartes, b\xfbche, b\xfbche de no\xebl, galette des rois, plateau de fromages\ncare =8: shampoing, shampooing, apr\xe8s-shampoing, masque pour les cheveux, gel douche, gel, savon, savon de marseille, dentifrice, brosse \xe0 dents, brosses \xe0 dents, fil dentaire, bain de bouche, d\xe9odorant, d\xe9o, rasoir, rasoirs, lames de rasoir, mousse \xe0 raser, apr\xe8s-rasage, cr\xe8me, cr\xe8me hydratante, cr\xe8me pour les mains, cr\xe8me visage, cr\xe8me solaire, baume \xe0 l\xe8vres, stick \xe0 l\xe8vres, coton, cotons, cotons-tiges, cotons d\xe9maquillants, tampons, serviettes hygi\xe9niques, protections hygi\xe9niques, mouchoirs, kleenex, lingettes, laque, coloration, \xe9lastiques \xe0 cheveux, brosse \xe0 cheveux, peigne, pince \xe0 \xe9piler, coupe-ongles, lime \xe0 ongles, pr\xe9servatifs, capotes, gel hydroalcoolique, d\xe9maquillant, eau micellaire, produits d'hygi\xe8ne, produits de beaut\xe9, trousse de toilette\ncare =22: maquillage, rouge \xe0 l\xe8vres, mascara, fond de teint, anticernes, vernis, vernis \xe0 ongles, parfum, eau de toilette, eau de cologne, cosm\xe9tiques, s\xe9rum, contour des yeux, lisseur, s\xe8che-cheveux, fer \xe0 lisser, brosse \xe0 dents \xe9lectrique, tondeuse \xe0 barbe, parfumerie\nhair care =25: coiffeur, coiffeuse, salon de coiffure, coupe, coupe de cheveux, couper les cheveux, coupe homme, m\xe8ches, brushing, barbier, taille de barbe, institut de beaut\xe9, esth\xe9ticienne\ncare =35: manucure, p\xe9dicure, ongles, faux ongles, \xe9pilation, soin du visage, massage, massages, spa, hammam, sauna, thalasso, tatouage, piercing, sourcils, extensions de cils\nclothes =32: chemise, chemises, t-shirt, t-shirts, tee-shirt, tee-shirts, polo, chemisier, haut, d\xe9bardeur, pull, pulls, pull-over, sweat, sweats, sweat \xe0 capuche, gilet, veste, vestes, jean, jeans, pantalon, pantalons, short, shorts, bermuda, legging, leggings, jogging, surv\xeat, surv\xeatement, jupe, jupes, robe, robes, robe de mari\xe9e, costume, costard, blazer, manteau, manteaux, doudoune, parka, imperm\xe9able, k-way, cravate, ceinture, \xe9charpe, foulard, gants, bonnet, casquette, chapeau, maillot de bain, maillot, bikini, pyjama, pyjamas, peignoir, uniforme, v\xeatement, v\xeatements, habits, fringues, v\xeatements de sport, d\xe9guisement, smoking, tenue, tenue de sport, combinaison, tuque\nkids clothes =25: v\xeatements de b\xe9b\xe9, v\xeatements b\xe9b\xe9, v\xeatements pour b\xe9b\xe9, v\xeatements pour le b\xe9b\xe9, v\xeatements pour les enfants, body b\xe9b\xe9, bodies, habits pour les enfants\nclothes =12: chaussettes, chaussette, sous-v\xeatements, cale\xe7on, cale\xe7ons, boxers, slip, slips, culotte, culottes, soutien-gorge, lingerie, collant, collants, pressing, couturi\xe8re, retouche, retouches, ourlet, cordonnerie\nclothes jewelry =40: sac \xe0 main, sac, sacs, portefeuille, porte-monnaie, lunettes de soleil, parapluie, sac \xe0 dos, sacoche, cartable, banane sac\nshoes clothes =65: chaussures, chaussure, paire de chaussures, baskets, paire de baskets, paire de tennis, sneakers, bottes, bottines, sandales, talons, escarpins, tongs, chaussons, pantoufles, mocassins, cordonnier, semelles, lacets, chaussures de rando, chaussures de foot, crampons, espadrilles\njewelry clothes gifts =70: montre, collier, boucles d'oreilles, bracelet, bague, bague de fian\xe7ailles, alliance, alliances, bijou, bijoux, bijouterie, broche\ntech =22: chargeur, chargeur de t\xe9l\xe9phone, chargeur de portable, c\xe2ble, c\xe2bles, c\xe2ble usb, c\xe2ble hdmi, adaptateur, batterie externe, cl\xe9 usb, carte m\xe9moire, carte sd, souris, tapis de souris, coque, coque de t\xe9l\xe9phone, coque de portable, \xe9tui, protection d'\xe9cran, verre tremp\xe9, rallonge, multiprise, piles, pile, encre, cartouche d'encre, cartouches d'encre, cartouches, toner, routeur, webcam\ntech =90: \xe9couteurs, casque, casque audio, casque bluetooth, airpods, clavier, enceinte, enceintes, enceinte bluetooth, haut-parleur, disque dur, ssd, \xe9cran, \xe9cran d'ordinateur, moniteur, imprimante, scanner, montre connect\xe9e, liseuse, kindle, alexa, vid\xe9oprojecteur, barre de son, t\xe9l\xe9commande, carte graphique, drone, \xe9cran de t\xe9l\xe9phone, r\xe9paration du t\xe9l\xe9phone, r\xe9paration du portable, r\xe9paration de l'ordinateur, r\xe9paration \xe9cran\ntech =650: ordinateur, ordinateurs, ordinateur portable, ordi, pc, pc portable, macbook, imac, mac, tablette, ipad, iphone, smartphone, t\xe9l\xe9phone neuf, nouveau t\xe9l\xe9phone, nouveau portable, un t\xe9l\xe9phone, un portable, cellulaire, t\xe9l\xe9, t\xe9l\xe9vision, t\xe9l\xe9viseur, tv, appareil photo\ntech gaming =45: manette, manette de jeu, souris gamer\ngaming fun tech =350: playstation, ps5, ps4, xbox, nintendo switch, nintendo, switch, console, console de jeux, steam deck\ngaming fun =35: jeu vid\xe9o, jeux vid\xe9o, jeu, jeux, jeu de switch, jeu ps5, steam, skins, dlc, v-bucks, extension de jeu\nmusic fun tech =30: cordes de guitare, vinyle, vinyles, disque, disques, cd, partition, partitions, m\xe9diators\nmusic fun hobby =250: guitare, piano, ukul\xe9l\xe9, violon, batterie musicale, basse, micro, ampli, synth\xe9\nmusic kids school fun =40: cours de guitare, cours de piano, cours de musique, cours de chant, conservatoire\noffice school =8: stylo, stylos, stylo bille, crayon, crayons, crayons \xe0 papier, cahier, cahiers, carnet, bloc-notes, papier, ramette, ramette de papier, enveloppes, agrafes, agrafeuse, classeur, classeurs, pochettes, chemise cartonn\xe9e, surligneur, surligneurs, feutre, feutres, gomme, r\xe8gle, post-it, calculatrice, calculette, agenda, calendrier, papeterie, fournitures, fournitures de bureau, colle, scotch, photocopie, photocopies, impression, impressions, imprimer, trousse\nschool office =40: fournitures scolaires, manuels scolaires, livres scolaires, cours particuliers, cours d'anglais, cours de fran\xe7ais, cours, formation, formation en ligne, stage, s\xe9minaire, sortie scolaire, voyage scolaire, cantine scolaire, cantine de l'\xe9cole, cantine des enfants, soutien scolaire, udemy, frais d'examen, examen, concours\nschool housing =800: minerval\nschool =600: frais de scolarit\xe9, frais d'inscription, universit\xe9, fac, \xe9cole, \xe9cole priv\xe9e, master, cvec\nbooks fun school =16: livre, livres, roman, romans, bd, bande dessin\xe9e, bandes dessin\xe9es, manga, mangas, comics, livre de poche, ebook, livre audio, librairie, livre pour enfant\nbooks fun subs =3: magazine, magazines, journal, journaux, presse, kiosque, maison de la presse, revue\nhome care =6: papier toilette, pq, essuie-tout, sopalin, serviettes en papier, liquide vaisselle, produit vaisselle, pastilles lave-vaisselle, tablettes lave-vaisselle, lessive, assouplissant, adoucissant, javel, eau de javel, vinaigre blanc, bicarbonate, produit m\xe9nager, produits m\xe9nagers, produits d'entretien, nettoyant, nettoyant vitres, \xe9ponge, \xe9ponges, chiffons, sacs poubelle, sacs-poubelle, papier alu, papier aluminium, film alimentaire, papier cuisson, sacs cong\xe9lation, balai, serpilli\xe8re, seau, pelle \xe0 poussi\xe8re, gants de m\xe9nage, d\xe9sodorisant, insecticide, anti-moustique, allumettes, anticalcaire, d\xe9boucheur, d\xe9tachant, \xe9tendoir, pinces \xe0 linge, cintres, planche \xe0 repasser, poubelle, trucs pour la maison, choses pour la maison, m\xe9nage\nhome housing =18: linge et poutze, poutze, produits de poutze, sacs tax\xe9s, titres-services, femme \xe0 journ\xe9e\nhome clothes =8: laverie, laverie automatique, lavomatic, machine \xe0 la laverie\nkitchen home furniture =22: po\xeale, po\xeales, casserole, casseroles, cocotte, marmite, assiette, assiettes, bol, bols, tasse, tasses, mug, mugs, verres \xe0 vin, carafe, couverts, fourchettes, cuill\xe8res, couteau, couteaux, planche \xe0 d\xe9couper, plat \xe0 four, moule \xe0 g\xe2teau, tire-bouchon, ouvre-bo\xeete, d\xe9capsuleur, tupperware, tupperwares, bo\xeetes de conservation, vaisselle, torchons, maniques, balance de cuisine, filtre \xe0 eau, gourde, \xe9plucheur, r\xe2pe, passoire, lunch box, ustensiles\nkitchen home tech =60: grille-pain, bouilloire, mixeur, blender, robot de cuisine, cafeti\xe8re, machine \xe0 expresso, machine \xe0 caf\xe9, micro-ondes, friteuse, airfryer, air fryer, thermomix, cookeo, appareil \xe0 raclette, gaufrier, presse-agrumes, autocuiseur\nhome tech furniture =300: aspirateur, aspirateur robot, roomba, lave-linge, machine \xe0 laver, s\xe8che-linge, frigo, r\xe9frig\xe9rateur, cong\xe9lateur, lave-vaisselle, four, plaque de cuisson, plaques de cuisson, hotte, gazini\xe8re, fer \xe0 repasser, ventilateur, chauffage d'appoint, radiateur, climatiseur, clim, d\xe9shumidificateur, humidificateur, machine \xe0 coudre, \xe9lectrom\xe9nager, d\xe9tecteur de fum\xe9e\nhome housing =45: femme de m\xe9nage, aide m\xe9nag\xe8re, aide \xe0 domicile\ndecor furniture home =30: bougie, bougies, bougie parfum\xe9e, vase, vases, cadre, cadres, affiche, poster, tableau, miroir, tapis, rideau, rideaux, store, stores, tringle, oreiller, oreillers, coussin, coussins, plaid, couverture, couvertures, couette, housse de couette, drap, draps, parure de lit, linge de lit, serviette, serviettes, serviettes de bain, tapis de bain, paillasson, rideau de douche, nappe, lampe, lampes, lampe de chevet, lampadaire, luminaire, abat-jour, guirlande, guirlandes, r\xe9veil, bo\xeete de rangement, bo\xeetes de rangement, panier, corbeille, d\xe9co, d\xe9coration, d\xe9corations, sapin, sapin de no\xebl, boules de no\xebl, d\xe9corations de no\xebl, d\xe9co de no\xebl, cr\xe8che de no\xebl, papier peint, porte-manteau, boules, boules de sapin, guirlande lumineuse\nfurniture =230: canap\xe9, canap\xe9-lit, canap\xe9s, fauteuil, fauteuils, chaise, chaises, table, table basse, table \xe0 manger, table de nuit, bureau, chaise de bureau, \xe9tag\xe8re, \xe9tag\xe8res, biblioth\xe8que, armoire, commode, buffet en bois, chevet, lit, sommier, matelas, tabouret, tabourets, meuble, meubles, meuble tv, lit b\xe9b\xe9, penderie, dressing\ntools home housing =12: ampoule, ampoules, ampoule led\ntools home housing =18: tournevis, vis, \xe9crous, clous, marteau, m\xe8ches de perceuse, cl\xe9 \xe0 molette, pince, scie, m\xe8tre ruban, \xe9chelle, escabeau, bo\xeete \xe0 outils, papier de verre, peinture, peintures, pinceau, pinceaux, rouleau, peinture murale, pl\xe2tre, enduit, mastic, silicone, superglue, ruban adh\xe9sif, gaffer, bois, planches, carrelage, robinet, pommeau de douche, charni\xe8res, chevilles, cadenas, serrure, double de cl\xe9, double de cl\xe9s, double des cl\xe9s, cl\xe9s, cl\xe9, prise, prises, interrupteur, quincaillerie, bricolage, outil, outils, mat\xe9riaux, mat\xe9riel de bricolage\ntools home housing =110: perceuse, visseuse, bricoleur, plombier, \xe9lectricien, serrurier, peintre, menuisier, ma\xe7on, chauffagiste, couvreur, artisan, r\xe9paration, r\xe9parations, d\xe9pannage, travaux, r\xe9novation, entretien de la chaudi\xe8re, r\xe9vision de la chaudi\xe8re, chaudi\xe8re, ramonage, ramoneur\ngarden home =16: plante, plantes, plante verte, graines, terre, terreau, engrais, pot de fleurs, pots de fleurs, jardini\xe8re, tuyau d'arrosage, arrosoir, pelle, r\xe2teau, s\xe9cateur, p\xe9pini\xe8re, jardinerie, jardinage, jardin, charbon, charbon de bois, gazon\ngarden home furniture =180: tondeuse, tondeuse \xe0 gazon, barbecue, salon de jardin, parasol, jardinier, piscine gonflable, taille-haie\ncrafts hobby fun =13: laine, pelotes de laine, pelotes, tissu, tissus, fil, aiguilles, aiguilles \xe0 tricoter, perles, toile, toiles, aquarelle, aquarelles, acrylique, crayons de couleur, loisirs cr\xe9atifs, mat\xe9riel de dessin, paillettes, p\xe2te \xe0 modeler, argile, mercerie, couture, tricot\nhobby fun =35: maquette, maquettes, figurine, figurines, warhammer, cartes pok\xe9mon, booster pok\xe9mon, boosters, vignettes, t\xe9lescope, cours de poterie, poterie, atelier poterie, cours de danse, danse, cours de cuisine, atelier cuisine, cours de dessin, cours de peinture\nfun =12: cin\xe9ma, cin\xe9, cin\xe9s, film, films, place de cin\xe9, places de cin\xe9, place de cin\xe9ma, places de cin\xe9ma, billet de cin\xe9ma, th\xe9\xe2tre, pi\xe8ce de th\xe9\xe2tre, place de th\xe9\xe2tre, places de th\xe9\xe2tre, mus\xe9e, mus\xe9es, expo, expos, exposition, galerie, zoo, aquarium, parc d'attractions, parc aquatique, parc animalier, f\xeate foraine, man\xe8ges, cirque, bowling, mini-golf, escape game, escape room, karaok\xe9, bingo, billard, patinoire, karting, laser game, accrobranche, one-man-show, stand-up, visite, visite guid\xe9e, balade en bateau, loto, loterie, euromillions, grattage, jeu \xe0 gratter, jeux \xe0 gratter, ticket \xe0 gratter, tickets \xe0 gratter, casino, pari, paris sportifs, pmu, tierc\xe9, jeu de soci\xe9t\xe9, jeux de soci\xe9t\xe9, puzzle, puzzles, jeu de cartes, loisirs, audioguide, sortie, sorties\nfun =90: billets de hockey, billet de hockey, hockey, billets des canadiens, billets du canadien, canadiens de montr\xe9al, fribourg gott\xe9ron, gott\xe9ron, gen\xe8ve-servette\nfun party =45: concert, concerts, place de concert, places de concert, billet de concert, billets de concert, festival, spectacle, spectacles, op\xe9ra, ballet, com\xe9die musicale, bo\xeete, bo\xeete de nuit, club, discoth\xe8que, entr\xe9e de bo\xeete, soir\xe9e, soir\xe9e en bo\xeete, sortie en bo\xeete, f\xeate, match, match de foot, places pour le match, billet pour le match, vestiaire, entr\xe9e, entr\xe9es, place, places\nparty fun home =18: ballons, d\xe9co d'anniversaire, feux d'artifice, p\xe9tards, assiettes en carton, anniversaire surprise, cotillons, confettis, pi\xf1ata, cierges magiques, go\xfbter d'anniversaire\nfun =30: billet de th\xe9\xe2tre, billet de concert, billet de cin\xe9ma, billet de cin\xe9, billet de spectacle, billet de match, billet pour le concert, billet pour le th\xe9\xe2tre, billets de th\xe9\xe2tre, billets de concert, billets de cin\xe9ma, billets de cin\xe9, billets de spectacle, billets de match, billets pour le concert, billets pour le th\xe9\xe2tre, places de th\xe9\xe2tre, places de concert, places de cin\xe9ma, places de cin\xe9, places de spectacle, places de match, places pour le concert, places pour le th\xe9\xe2tre\nfun =3: baby-foot, babyfoot, flipper\nfood =1: demi-baguette, demi-baguettes\nfun =60: p\xe9niche, location de bateau, sortie en bateau, karaok\xe9\nsport fun =35: tennis, salle de sport, abonnement salle de sport, fitness, gym, muscu, musculation, yoga, cours de yoga, s\xe9ance de yoga, pilates, cours de pilates, spinning, coach sportif, coach, natation, cours de natation, piscine, escalade, s\xe9ance d'escalade, bloc, tennis de table, ping-pong, cours de tennis, terrain de tennis, padel, terrain de padel, badminton, squash, golf, foot, football, foot en salle, futsal, club de foot, licence de foot, licence sportive, licence, rugby, handball, basket-ball, arts martiaux, karat\xe9, judo, boxe, \xe9quitation, cours d'\xe9quitation, ski, skis, forfait de ski, forfait ski, remont\xe9es m\xe9caniques, location de skis, snowboard, surf, cours de surf, cours de ski, inscription \xe0 la course, course \xe0 pied, dossard, marathon, semi-marathon, crossfit, plong\xe9e\nsport fun =28: ballon, balles de tennis, raquette, raquette de padel, halt\xe8res, poids, tapis de yoga, corde \xe0 sauter, lunettes de piscine, bonnet de bain, prot\xe9ines, whey, cr\xe9atine, shaker, sac de sport, skate, rollers, tapis de course, v\xe9lo d'appartement, maillot de foot\noutdoor sport travel fun =45: tente, sac de couchage, r\xe9chaud, lampe torche, lampe frontale, frontale, glaci\xe8re, camping, canne \xe0 p\xeache, app\xe2ts, permis de p\xeache, carte de p\xeache, p\xeache \xe0 la ligne, kayak, cano\xeb, b\xe2tons de marche, rando, randonn\xe9e, permis de chasse\nbike transit sport car =350: v\xe9lo, v\xe9los, v\xe9lo \xe9lectrique, vtt, trottinette \xe9lectrique\nbike transit sport car =28: r\xe9paration du v\xe9lo, r\xe9paration v\xe9lo, chambre \xe0 air, antivol, casque de v\xe9lo, \xe9clairage v\xe9lo, pompe \xe0 v\xe9lo, pneu de v\xe9lo, cha\xeene de v\xe9lo, trottinette, bicyclette, selle de v\xe9lo, r\xe9parateur de v\xe9los\nfuel car transit =50: essence, benzine, mazout, gasoil, gazole, diesel, carburant, carbu, station-service, station essence, station, plein, le plein, plein d'essence, plein de gazole, plein de la voiture, faire le plein, fait le plein, sans plomb, sp95, sp98, e85, \xe9thanol, gaz pour la voiture, gaz_auto\nfuel car transit =15: recharge de la voiture, recharge voiture, borne de recharge, borne \xe9lectrique, recharger la voiture\nparking car fuel transit =4: parking, parkings, stationnement, gar\xe9, horodateur, parcm\xe8tre, place de parking, ticket de parking, ticket de stationnement, garage \xe0 v\xe9lo\ncar fuel transit =9: carwash, car wash, lave-auto, lavage, lavage auto, lavage de la voiture, lavage voiture, laver la voiture, station de lavage, p\xe9age, p\xe9ages, autoroute, lave-glace, d\xe9sodorisant voiture, vignette, vignette crit'air\ncar fuel transit =40: vignette de stationnement, vignette stationnement, vignette autoroute, vignette autorouti\xe8re, vignette annuelle\ncar fuel transit =180: facture du garage, facture garage, facture du garagiste, facture du m\xe9cano, voiture, auto, bagnole, garage, garagiste, m\xe9canicien, m\xe9cano, r\xe9paration de la voiture, r\xe9paration voiture, r\xe9vision, r\xe9vision de la voiture, vidange, pneus, pneu, pneus neige, pneus hiver, roues, freins, plaquettes de frein, contr\xf4le technique, pare-brise, essuie-glaces, batterie, batterie de voiture, huile moteur, pi\xe8ces auto, pi\xe8ces d\xe9tach\xe9es, cr\xe9dit auto, cr\xe9dit voiture, pr\xeat auto, leasing, leasing voiture, loa, carte grise, auto-\xe9cole, heures de conduite, le\xe7on de conduite, le\xe7ons de conduite, permis, permis de conduire, d\xe9panneuse, remorquage, moto, scooter, r\xe9vision de la moto, casque de moto\ncar fuel transit gov =70: amende, amendes, pv, contravention, amende de stationnement, amende pour exc\xe8s de vitesse, forfait post-stationnement, fps\ninsurance car housing =70: assurance auto, assurance voiture, assurance de la voiture, assurance moto, assurance de la moto, assurance scooter\ntransit =6: bus, autobus, ticket de bus, tickets de bus, billet de bus, m\xe9tro, ticket de m\xe9tro, tickets de m\xe9tro, carnet de tickets, carnet de tickets de m\xe9tro, tram, tramway, ticket de tram, rer, navette, pass navigo, navigo, recharge navigo, passe navigo, abonnement de transport, abonnement transport, abonnement bus, abonnement de bus, abonnement m\xe9tro, carte de transport, ticket, tickets, titre de transport, transports en commun, transports, transport, v\xe9lib, v\xe9lo en libre-service, trottinette en libre-service\ntransit =340: abonnement g\xe9n\xe9ral, ag_cff\ntransit =15: mobib, recharge mobib, carte mobib, recharge opus, carte opus\ntransit =30: train, trains, billet de train, billets de train, aller-retour, aller simple, ticket de train, tgv, ter, intercit\xe9s, ferry, billet, billets, autocar, billet de car, carte avantage, carte jeune sncf\ntransit =14: taxi, taxis, vtc, covoiturage, covoit, course de taxi, course uber, autopartage\ntravel transit fun =180: vol, vols, avion, billet d'avion, billets d'avion, h\xf4tel, h\xf4tels, nuit d'h\xf4tel, nuits d'h\xf4tel, auberge de jeunesse, auberge, g\xeete, chambre d'h\xf4te, chambre d'h\xf4tes, location de vacances, voyage, voyages, vacances, week-end, escapade, croisi\xe8re, h\xe9bergement, logement de vacances, location de voiture, voiture de location, assurance voyage, chalet, location de chalet\ntravel transit fun =35: valise, valises, bagage, bagages, bagage en soute, visa_voyage, photos d'identit\xe9, photo d'identit\xe9, taxe de s\xe9jour, souvenir, souvenirs, carte postale de vacances, consigne, oreiller de voyage\nkids care =18: couches, couche, lingettes b\xe9b\xe9, petits pots, petit pot, lait infantile, lait en poudre, lait pour b\xe9b\xe9, lait b\xe9b\xe9, t\xe9tine, t\xe9tines, biberon, biberons, affaires de b\xe9b\xe9, affaires pour le b\xe9b\xe9, bavoirs, bavoir, b\xe9b\xe9, affaires des enfants\nkids =150: poussette, si\xe8ge auto, chaise haute, babyphone, cr\xe8che, nounou, nourrice, assistante maternelle, garderie, p\xe9riscolaire, baby-sitter, baby-sitting, babysitter, babysitting, garde d'enfants, pension alimentaire, colonie, colo, colonie de vacances, centre a\xe9r\xe9, centre de loisirs\nkids fun =9: aire de jeux, man\xe8ge, tour de man\xe8ge, tours de man\xe8ge\nkids gifts =10: argent de poche, argent de poche des enfants, petite souris\ntoys kids fun gifts =22: jouet, jouets, lego, legos, poup\xe9e, poup\xe9es, barbie, peluche, peluches, doudou, playmobil, petite voiture, cerf-volant, bulles de savon, magasin de jouets\npets =25: nourriture pour chien, nourriture du chien, nourriture pour le chien, nourriture pour chat, nourriture pour le chat, nourriture du chat, bouffe du chat, bouffe du chien, bouffe pour le chat, bouffe pour le chien, croquettes, croquettes pour chien, croquettes pour le chien, croquettes du chien, croquettes pour chat, croquettes pour le chat, croquettes du chat, p\xe2t\xe9e, p\xe2t\xe9e pour chat, p\xe2t\xe9e pour le chat, graines pour oiseaux, nourriture pour poissons, nourriture pour les poissons, nourriture des poissons, nourriture \xe0 poissons, bouffe des poissons, bouffe pour les poissons, poisson rouge, poissons rouges, poissons d'aquarium, plantes d'aquarium, plantes pour l'aquarium, filtre d'aquarium, filtre pour l'aquarium, filtre de l'aquarium, pompe d'aquarium, pompe de l'aquarium, liti\xe8re, liti\xe8re du chat, liti\xe8re pour le chat, liti\xe8re pour chat, bac \xe0 liti\xe8re, friandises pour chien, friandises pour le chien, laisse, laisse du chien, collier du chien, collier pour le chien, jouet pour chien, jouet pour le chien, jouet pour le chat, jouet pour chat, sacs \xe0 crottes, panier du chien, panier pour le chien, arbre \xe0 chat, griffoir, animalerie, foin, antiparasitaire, anti-puces, antipuces, vermifuge, animal, animaux, chien, chiens, chienne, chat, chats, chatte, chaton, chiot, hamster, lapin, cochon d'inde, cheval, mar\xe9chal-ferrant, pension du cheval, cage\npets health =70: v\xe9t\xe9rinaire, v\xe9to, veto, vaccin du chien, vaccins du chien, vaccin du chat, toilettage, toiletteur, promeneur de chien, pension pour chien, pension pour chat, pension du chien, pension du chat, \xe9ducateur canin, assurance du chien, assurance chien\nhealth care =12: m\xe9dicament, m\xe9dicaments, m\xe9docs, traitement, ordonnance, ordonnances, antidouleur, aspirine, doliprane, dolipranes, ibuprof\xe8ne, parac\xe9tamol, sirop, sirop pour la toux, spray nasal, collyre, pansement, pansements, vitamines, vitamine, vitamine c, compl\xe9ments alimentaires, antibiotique, antibiotiques, thermom\xe8tre, antihistaminique, cachets, pastilles pour la gorge, pilule, pharmacie, pharmacies, pharmacien, test de grossesse, test covid, produit pour lentilles, pommade, bouchons d'oreille, ventoline, magn\xe9sium, masques\nhealth =55: m\xe9decin, m\xe9decins, docteur, doc, g\xe9n\xe9raliste, toubib, consultation, visite m\xe9dicale, rendez-vous m\xe9dical, h\xf4pital, clinique, d\xe9tartrage, carie, d\xe9vitalisation, couronne dentaire, orthodontie, orthodontiste, appareil dentaire, bagues dentaires, implant, th\xe9rapie, th\xe9rapeute, psy, psychologue, psychiatre, kin\xe9, kin\xe9sith\xe9rapeute, s\xe9ance de kin\xe9, chiropracteur, dermato, dermatologue, opticien, ophtalmo, ophtalmologue, lentilles de contact, lentilles, radio des poumons, radiographie, irm, \xe9chographie, \xe9cho, analyses, prise de sang, analyse de sang, labo, laboratoire, vaccin, vaccins, op\xe9ration, urgences, ambulance, gyn\xe9co, gyn\xe9cologue, p\xe9diatre, podologue, ost\xe9o, ost\xe9opathe, acupuncture, acupuncteur, appareil auditif, b\xe9quilles, nutritionniste, di\xe9t\xe9ticien, di\xe9t\xe9ticienne, orthophoniste, sage-femme, infirmi\xe8re\nhealth =110: dentiste, dentistes, hygi\xe9niste dentaire\nhealth =160: lunettes, nouvelles lunettes, lunettes de vue, paire de lunettes\nsubs =12: abonnement, abonnements, abonnement mensuel, streaming, vpn, stockage cloud, stockage en ligne, abonnement au journal, adh\xe9sion, cotisation, patreon, tipeee, h\xe9bergement web, nom de domaine, antivirus\nphone subs housing =18: facture de t\xe9l\xe9phone, facture du t\xe9l\xe9phone, facture de portable, facture mobile, forfait, forfait mobile, forfait portable, forfait t\xe9l\xe9phone, forfait de t\xe9l\xe9phone, forfait du t\xe9l\xe9phone, abonnement t\xe9l\xe9phone, abonnement t\xe9l\xe9phonique, abonnement mobile, carte sim, natel, abonnement natel, facture natel, recharge mobile, recharge t\xe9l\xe9phone, t\xe9l\xe9phone, portable, mobile\nsubs housing tech =35: internet, facture internet, abonnement internet, box, box internet, wifi, fibre, adsl, t\xe9l\xe9phone fixe, ligne fixe, serafe, redevance, redevance tv\nhousing =800: loyer, loyers, loyer du mois, cr\xe9dit immobilier, cr\xe9dit immo, pr\xeat immobilier, pr\xeat immo, cr\xe9dit de la maison, cr\xe9dit maison, pr\xeat de la maison, appartement, appart, maison, chambre, studio, colocation, part de coloc, caution, d\xe9p\xf4t de garantie, frais d'agence, hypoth\xe8que\npower housing =70: \xe9lectricit\xe9, facture d'\xe9lectricit\xe9, facture de l'\xe9lectricit\xe9, \xe9lec, facture d'\xe9lec, courant, gaz, facture de gaz, facture du gaz, gaz et \xe9lectricit\xe9, bouteille de gaz, bonbonne de gaz, chauffage, fioul, bois de chauffage, granul\xe9s, pellets, \xe9nergie\nhousing =450: kot, loyer du kot, d\xe9neigement, mazout de chauffage, mazout pour la maison\nhousing =45: facture d'eau, facture de l'eau, eau de l'appartement, charges, charges de copropri\xe9t\xe9, charges de copro, copropri\xe9t\xe9, copro, syndic, ordures m\xe9nag\xe8res, taxe d'ordures m\xe9nag\xe8res, taxe fonci\xe8re, taxe d'habitation, d\xe9m\xe9nagement, camion de d\xe9m\xe9nagement, d\xe9m\xe9nageurs, garde-meuble, box de stockage, alarme, facture, factures\ninsurance housing =30: assurance, assurances, assurance habitation, assurance maison, assurance appartement, assurance de la maison, assurance vie, responsabilit\xe9 civile, assurance logement, assurance emprunteur, assurance t\xe9l\xe9phone\ninsurance health =60: mutuelle, mutuelle sant\xe9, assurance sant\xe9, assurance maladie, assurance dentaire, compl\xe9mentaire sant\xe9, caisse maladie, prime maladie, prime d'assurance, prime assurance, prime assurance maladie, prime de caisse maladie\ngifts =30: cadeau, cadeaux, petit cadeau, cadeau d'anniversaire, cadeaux d'anniversaire, cadeau de no\xebl, cadeaux de no\xebl, cadeau de mariage, cadeau de naissance, mariage, carte cadeau, ch\xe8que cadeau, bon cadeau, p\xe8re no\xebl secret, secret santa, cadeau commun, cagnotte, \xe9trennes, cadeau pour la f\xeate des m\xe8res, cadeau f\xeate des m\xe8res, f\xeate des m\xe8res, f\xeate des p\xe8res, bapt\xeame, communion, liste de naissance, anniversaire\ngifts home =25: fleurs, bouquet, bouquet de fleurs, roses, tulipes, fleuriste, chrysanth\xe8mes, orchid\xe9e\ngifts =4: carte d'anniversaire, carte de v\u0153ux, cartes de v\u0153ux, carte de no\xebl, carte postale, cartes postales, papier cadeau, sac cadeau\ngifts gov =20: don, dons, donation, association, asso, \xe9glise, qu\xeate, denier du culte, sdf, crowdfunding, leetchi\nsmoke food fun =11: tabac, bureau de tabac, buraliste, cigarette, cigarettes, clope, clopes, paquet de clopes, paquets de clopes, paquet de cigarettes, tabac \xe0 rouler, feuilles \xe0 rouler, filtres, briquet, vapoteuse, cigarette \xe9lectronique, e-liquide, cigare, cigares, chicha, puff, cbd\npost office home =7: timbre, timbres, envoi, colis, frais de port, frais de livraison, frais d'envoi, coursier, lettre recommand\xe9e, recommand\xe9, chronopost, affranchissement\ngov housing =400: notaire, frais de notaire, fiduciaire, d\xe9claration fiscale\ngov housing =50: cotisation urssaf, cotisations urssaf, d\xe9claration d'imp\xf4ts, comptable, expert-comptable, avocat fiscaliste, honoraires d'avocat, passeport, timbre fiscal, carte d'identit\xe9, acte de naissance, frais bancaires, frais de banque, frais de tenue de compte, commission bancaire, agios, int\xe9r\xeats, urssaf, cotisations, syndicat\ngov housing =250: imp\xf4ts, imp\xf4t, imp\xf4t sur le revenu, taxe, taxes, tva, tr\xe9sor public\nsavings =100: etf, fonds indiciel, fonds, actions_bourse, crypto, cryptos, bitcoin, plan \xe9pargne retraite, investissement, investissements, placement\nincome =1800: salaire, salaires, paie, fiche de paie, treizi\xe8me mois, 13e mois, retraite, acompte sur salaire, solde de tout compte\nincome =250: prime, prime d'activit\xe9, prime de no\xebl, bonus, petit boulot, extra, job d'\xe9t\xe9, heures sup, heures suppl\xe9mentaires, ch\xf4mage, allocations, allocation, allocs, allocations familiales, apl, rsa, caf, aide au logement, bourse, dividende, dividendes, droits d'auteur, indemnit\xe9s, int\xe9ressement, participation, indemnit\xe9s journali\xe8res\neat =4: gipfeli, caf\xe9-cr\xe8me, cr\xe8me au bar, caf\xe9 filtre, caf\xe9 lait, lait russe, cappucino, beigne, beignes, timbit, timbits, queue de castor, queues de castor, cr\xe8me molle, cr\xe8me glac\xe9e, cornet de cr\xe8me glac\xe9e, boule de berlin, gaufre de li\xe8ge, gaufre de bruxelles, th\xe9 froid, rivella, renvers\xe9e, cha\xef latte, sundae, slush\neat =6: jupiler, orval, duvel, leffe, chimay, westmalle, stella artois, maes, chouffe, trappiste, kriek, hoegaarden, cardinal bi\xe8re, feldschl\xf6sschen, calanda, molson, labatt, pichet, chasselas, deux d\xe9cis, trois d\xe9cis\neat =16: assiette valaisanne, planchette valaisanne, r\xf6sti, r\xf6stis, papet vaudois, malakoff, malakoffs, filets de perche, cro\xfbte au fromage, saucisse de veau, cervelas, \xe9minc\xe9, cordon bleu, plat du jour au resto, assiette du jour, boulets li\xe9geois, boulets, vol-au-vent, carbonade, carbonnade, stoemp, waterzooi, am\xe9ricain frites, boulettes frites, cornet de p\xe2tes, tourti\xe8re, p\xe2t\xe9 chinois, smoked meat, steam\xe9, steam\xe9s, hot-dog steam\xe9, club sandwich, sous-marin poulet, ailes de poulet, guedille au homard, bagel, bagels, shish taouk, pita, p\xe2tes au resto, spaghetti bolo, spaghetti bolognaise au resto, table d'h\xf4te, cabane \xe0 sucre, d\xeener au resto, lunch, lunchs\nfood =5: filet am\xe9ricain, am\xe9ricain pr\xe9par\xe9, bleuets, bl\xe9 d'inde, canneberges, atocas, cheddar en grains, fromage en grains, crottes de fromage, lait caill\xe9, cr\xe8me 35, sirop de poteau, tire d'\xe9rable, rago\xfbt, cretons, f\xe8ves au lard, pain de m\xe9nage, tresse, cuchaule, taillaule, vacherin, t\xeate de moine, s\xe9r\xe9, sbrinz, appenzeller, viande s\xe9ch\xe9e, saucisson vaudois, ricola, sugus, ovomaltine, cenovis, aromat, bircherm\xfcesli, bircher, bouch\xe9es au chocolat, sirop de li\xe8ge, maroilles, fromage de herve, herve, chicons, chicon, witloof, crevettes grises, salade de crabe, sandwich garni pour demain, tarte au sucre, tarte au riz, tarte al djote, cuberdons, cuberdon, babeluttes, massepain, cougnou, cougnous, mandarine, oranges sanguines, patate douce, patates douces, courge, butternut, betteraves, rhubarbe, fenouil, artichaut, artichauts, c\xe9leri, navets, choucroute, choux de bruxelles, pommes de terre \xe0 raclette, fromage \xe0 raclette, fondue moiti\xe9-moiti\xe9, moiti\xe9-moiti\xe9\nhair care =30: lissage, balayage, teinture, permanente, taille de cheveux, coloriste\ncare =30: esth\xe9tique, soin des mains, onglerie, bronzage, solarium, \xe9pilation au laser\nclothes =35: chandail, chandails, coton ouat\xe9, hoodie, hoodies, mitaines, mitaine, bobettes, camisole, camisoles, bas de nylon, froc, frocs, salopette, salopettes, kot-\xe0-kot, training, jaquette, jaquettes, tricot de corps, singlet, essuie de bain peignoir, anorak, veste de ski, pantalon de ski, sous-v\xeatements thermiques, gants de ski\nshoes clothes =70: souliers, soulier, gougounes, bottes d'hiver, bottes de pluie, espadrille, runnings, chaussures de ski, chaussures de sport\ntech =400: laptop, natel neuf, nouveau natel, gsm neuf, nouveau gsm, cellulaire neuf, nouveau cellulaire\nphone subs housing =25: gsm, recharge gsm, facture gsm, abonnement gsm, facture de cellulaire, forfait cellulaire, plan cellulaire, abonnement mobile et internet\nsubs housing tech =40: t\xe9l\xe9distribution, t\xe9l\xe9r\xe9seau, c\xe2ble tv, d\xe9codeur, internet et t\xe9l\xe9, abonnement t\xe9l\xe9\ntransit =5: carte dix courses, carte 10 voyages, carte dix voyages, billet zone, billet unireso, funiculaire, t\xe9l\xe9ph\xe9rique, t\xe9l\xe9cabine, bateau, billet de bateau, trottinette partag\xe9e, v\xe9lo partag\xe9, traversier, passage d'autobus\ntransit =75: abonnement mensuel de bus, abonnement de tram, abonnement tl, abonnement tpg, abonnement mobilis, abonnement sncb, abonnement de train, abonnement scolaire bus, passe mensuelle, demi-tarif, abonnement demi-tarif, carte journali\xe8re cff, carte journali\xe8re commune\nfun sport =75: carte journali\xe8re, carte journali\xe8re ski, passe de ski, billet de ski, billets de ski, journ\xe9e de ski, abonnement de ski, magic pass, patins, patins \xe0 glace, ar\xe9na, club de hockey, raquettes \xe0 neige, luge, piste de luge\ncar fuel transit =75: changement d'huile, plaques d'immatriculation, plaque d'immatriculation, changement de pneus, pose de pneus, \xe9quilibrage, garagiste moto, expertise de la voiture, expertise voiture, service des automobiles, antirouille, remorque, pneus d'\xe9t\xe9, pneus d'hiver, pneu d'hiver, balais d'essuie-glace\ncar fuel transit gov =280: immatriculation, permis de circulation, imp\xf4t auto, taxe de circulation, taxe auto, taxe voiture, imp\xf4t voiture, assurance rc auto\ncar fuel transit =75: cours de conduite, cours de conduite auto, examen de conduite, permis th\xe9orique, permis pratique\ngov housing =500: pr\xe9compte immobilier, pr\xe9compte, imp\xf4ts cantonaux, imp\xf4t cantonal, imp\xf4ts communaux, imp\xf4t f\xe9d\xe9ral, imp\xf4t \xe0 la source, acompte d'imp\xf4ts, acomptes d'imp\xf4ts, taxes scolaires, taxes municipales, taxe scolaire, taxe municipale, taxe communale, taxe de bienvenue\ngov housing =45: taxe poubelle, taxe d\xe9chets, taxe au sac, taxe pompiers, commune, administration communale, extrait de casier judiciaire, attestation, acte d'origine, permis de s\xe9jour, titre de s\xe9jour, poursuites, frais de rappel, rappel de facture, timbres fiscaux\nhome care =12: sacs poubelles, sacs poubelle tax\xe9s, tabs lave-vaisselle, papier wc, essuies, essuie de vaisselle, essuies de vaisselle, papier de toilette, papier m\xe9nage, sacs \xe0 ordures, sacs \xe0 vidanges, produit pour le sol, wassingue, torchon, raclette de sol, linges, linge de bain\ndecor furniture home =35: catalogne, doudou de lit, toile cir\xe9e, lampadaire solaire, sapin en pot, lumi\xe8res de no\xebl, cr\xe8che en bois\nfurniture =260: divan, sofa, garde-robe, plumard, matelas neuf, causeuse, bureau debout\nhome tech furniture =500: souffleuse, souffleuse \xe0 neige, tondeuse \xe9lectrique, laveuse, s\xe9cheuse, balayeuse, cuisini\xe8re, po\xeale \xe0 bois, po\xeale \xe0 granul\xe9s, taque de cuisson, lessiveuse, machine \xe0 lessiver, s\xe9choir, chauffe-eau, boiler, four \xe0 micro-ondes, malaxeur, percolateur\ntools home housing =120: vitrier, ramoneur communal, entretien chaudi\xe8re, entretien du chauffage, d\xe9neigeur, paysagiste, concierge, d\xe9boucheur de canalisation, exterminateur, installateur sanitaire, sanitaire, chapiste, plafonneur\nhousing =600: hypoth\xe8que du mois, versement hypoth\xe8que, pr\xeat hypoth\xe9caire, cr\xe9dit hypoth\xe9caire, garantie locative, garantie de loyer, loyer et charges, frais de condo, condo, logement \xe9tudiant, frais communs, charges communes\npower housing =120: chauffage \xe9lectrique, facture d'hydro, facture hydro, mazout maison, d\xe9compte de chauffage, d\xe9compte chauffage, d\xe9compte de charges, facture de chauffage\nhousing =60: eau vivaqua, eau de la ville, consommation d'eau, compteur d'eau, facture des eaux\nkids school =350: garde parascolaire, garderie scolaire, service de garde, uape, accueil extrascolaire, garderie en milieu familial, cpe, maman de jour, cr\xe8che du mois, frais de cr\xe8che, frais de garderie, frais de garde, jardin d'enfants\nkids school =60: classe verte, classe de neige, classes vertes, classes de neige, camp de jour, camp d'\xe9t\xe9, camp scout, camp de ski, plaine de jeux, plaine de vacances, scouts, scoutisme, louveteaux, cotisation scout, cotisation des scouts, patro, repas scolaires, repas chauds, photo de classe\nhealth =70: physio, physioth\xe9rapeute, physioth\xe9rapie, physioth\xe9rapie du dos, logop\xe8de, logop\xe9die, massoth\xe9rapeute, massoth\xe9rapie, permanence m\xe9dicale, franchise m\xe9dicale, quote-part, ticket mod\xe9rateur, garde m\xe9dicale, polyclinique, naturopathe, hom\xe9opathe, ergoth\xe9rapeute, hygi\xe9niste, proth\xe9siste, audioproth\xe9siste, vaccination\nhealth care =14: tylenol, advil, dafalgan, algifor, perdolan, sirop contre la toux, gouttes pour les yeux, test grossesse, droguiste\npets =30: liti\xe8re \xe0 chat, liti\xe8re pour minet, nourriture \xe0 chat, nourriture \xe0 chien, moul\xe9e, os \xe0 m\xe2cher, copeaux\ngifts =35: \xe9trenne, saint-nicolas, cadeau de saint-nicolas, enveloppe de mariage, cadeau collectif, cadeau de d\xe9part, cagnotte de d\xe9part, cadeau de communion, cadeau de bapt\xeame, f\xeate nationale enfants\nfun =20: carte de mus\xe9e, mus\xe9e d'art, passeport mus\xe9es, chasse au tr\xe9sor, kermesse, ducasse, foire, carnaval, luna park, parc \xe0 trampolines, trampoline, quilles, partie de quilles, bingo au village, tombola, loterie romande, swisslos, loto-qu\xe9bec, gratteux, billet de loto, lotto\nincome =450: allocation familiale, allocations d'\xe9tudes, p\xe9cule de vacances, p\xe9cule, prime de fin d'ann\xe9e, revenu d'int\xe9gration, treizi\xe8me, allocation canadienne pour enfants, remboursement d'imp\xf4ts, retour d'imp\xf4ts, retour d'imp\xf4t, assurance-emploi, paye de vacances, pension, rente, rente avs, bourse d'\xe9tudes\n"),s=A.dho("food =38: carrefour, carrefour city, carrefour market, carrefour express, carrefour contact, auchan, leclerc, e.leclerc, centre leclerc, intermarch\xe9, inter march\xe9, inter, super u, hyper u, u express, syst\xe8me u, magasin u, monoprix, monop, monop', franprix, casino_super, g\xe9ant casino, petit casino, casino shop, lidl, aldi, netto, leader price, picard, cora, match_super, supermarch\xe9 match, spar, vival, proxi, coccinelle, g20, simply market, grand frais, biocoop, naturalia, la vie claire, bio c bon, satoriz, day by day, les nouveaux robinsons, costco, metro_super, colruyt, delhaize, ad delhaize, proxy delhaize, proxy, okay_super, migros, coop, denner, volg, manor, iga, provigo, maxi, super c, loblaws, march\xe9 bonsecours, cactus, houra, la ruche qui dit oui, too good to go, toogoodtogo, gorillas, flink\nfood eat =25: saq\nfood =9: nicolas, marie blach\xe8re, paul boulangerie, brioche dor\xe9e, la mie c\xe2line, couche-tard, la pani\xe8re, jeff de bruges, l\xe9onidas, kusmi tea, palais des th\xe9s, nespresso, feuillette, fournil, eric kayser, boulangerie ange, relay\nfood home clothes =70: galeries lafayette, printemps_shop, le bon march\xe9, bhv, bazar de l'h\xf4tel de ville, la redoute, veepee, showroompriv\xe9\neat =6: starbucks, costa coffee, columbus caf\xe9, columbus, dunkin, dunkin donuts, h\xe4agen-dazs, ben and jerry's, amorino, cora_resto, tim hortons, krispy kreme, caf\xe9 joyeux\neat =13: mcdonald's, mcdonalds, mcdonald, mcdo, macdo, mac do, mc do, burger king, bk, kfc, quick, five_guys, domino's, dominos, domino's pizza, pizza hut, o'tacos, otacos, subway, big fernand, flunch, buffalo grill, buffalo, hippopotamus, hippo, courtepaille, l\xe9on de bruxelles, del arte, pizza del arte, la pataterie, au bureau, la boucherie resto, sushi shop, planet sushi, c\xf4t\xe9 sushi, pokawa, cojean, exki, pr\xeat \xe0 manger, pret a manger, class'croute, class croute, big mamma, vapiano, bagelstein, french tacos, chamas tacos, pitaya, bchef, il ristorante, crescendo, memphis, la cri\xe9e, factory & co, popeyes, taco bell, st-hubert, a&w, frituur, exki resto\neat =22: uber eats, ubereats, deliveroo, just eat, justeat, frichti, takeaway.com, smood, doordash, skip the dishes\ncare =18: sephora, marionnaud, nocib\xe9, yves rocher, l'occitane, occitane, kiko, lush, the body shop, body shop, rituals, aroma-zone, aroma zone, planet parfum, ici paris xl, beauty success, adopt, une heure pour soi, typology, my.com\ndecor party home =12: ava, club papeterie\ncare home =14: kruidvat, dm, m\xfcller, di_shop\nclothes =45: jbc, zara, mango, h&m, h et m, hm, primark, kiabi, la halle, g\xe9mo, celio, jules, brice, cama\xefeu, promod, etam, undiz, jennyfer, pimkie, bershka, pull and bear, pull & bear, stradivarius, massimo dutti, uniqlo, c&a, c et a, cos, bonobo, cache-cache, cache cache, naf naf, caroll, s\xe9zane, maje, sandro, the kooples, zadig et voltaire, zadig, comptoir des cotonniers, petit bateau femme, devred, armand thiery, princesse tam tam, princesse tam-tam, calzedonia, intimissimi, tezenis, darjeeling, levi's, levis, lacoste, shein, asos, zalando, vinted, vestiaire collective, asphalte, burton, bizzbee, damart, simons, winners, monki, weekday\nshoes clothes =65: foot locker, footlocker, courir, eram, bocage, minelli, san marina, chaussea, besson, besson chaussures, sarenza, spartoo, vans, converse, birkenstock, dr martens, doc martens, bata, jonak, veja, geox, crocs, la halle aux chaussures, torfs, dosenbach, ochsner shoes\nsport clothes fun =50: nike, adidas, puma, decathlon, d\xe9cathlon, go sport, intersport, sport 2000, jd sports, jd, au vieux campeur, vieux campeur, under armour, new balance, asics, ekosport, snowleader, private sport shop, ochsner sport, sports experts\ntech =90: darty, fnac, boulanger_shop, ldlc, cdiscount, rue du commerce, materiel.net, apple store, apple, samsung, xiaomi, back market, backmarket, easycash, easy cash, cash converters, cultura tech, media markt, mediamarkt, vanden borre, kr\xebfel, coolblue, digitec, interdiscount, best buy, bureau en gros, save my phone, point service mobiles, grosbill, electro d\xe9p\xf4t, electro depot, elexio\ngaming fun tech =45: micromania, playstation store, playstation plus, ps plus, xbox game pass, game pass, nintendo online, nintendo eshop, epic games, instant gaming\ndecor home furniture =30: maisons du monde, zara home, h&m home, gifi, la foir'fouille, foir fouille, foirfouille, casa_shop, casa, alin\xe9a, muji, sostrene grene, s\xf8strene grene, flying tiger, tiger, hema, z\xf4dio, zodio, habitat, ampm, madura, centrakor, stokomani, westwing, bouchara\nhome food =8: action, noz, babou, b&m, bm, tout \xe0 un euro, bazar, dollarama, maxi bazar, trafic_shop, wibra, landi\nfurniture home =80: ikea, conforama, but_shop, fly, roche bobois, la maison convertible, jysk, camif, made.com, miliboo, emma matelas, literie, la compagnie du lit, tediber, pfister, structube\ntools home garden housing =40: leroy merlin, leroy, castorama, casto, brico d\xe9p\xf4t, brico depot, bricorama, bricomarch\xe9, bricoman, mr bricolage, monsieur bricolage, weldom, point p, manomano, w\xfcrth, hubo, brico, gamma, jumbo, rona, r\xe9no-d\xe9p\xf4t, canadian tire, home depot\ngarden home =25: truffaut, jardiland, gamm vert, botanic, villaverde, delbard\ncrafts hobby fun =18: mondial tissus, rougier et pl\xe9, rougier & pl\xe9, la droguerie, phildar, berg\xe8re de france, creavea, cultura loisirs, g\xe9ant des beaux-arts, michaels\nbooks fun school =18: cultura, gibert, gibert joseph, decitre, furet du nord, le furet du nord, mollat, sauramps, amazon kindle, renaud-bray, archambault, payot, momox, recyclivre\nfuel car transit =50: total_station, totalenergies, total energies, total access, esso, shell, bp, avia, agip, eni, elan, q8, petro-canada, ultramar, tamoil, ionity, tesla supercharger, superchargeur, electra, fastned, dyneff\ncar =60: norauto, midas, feu vert, speedy, euromaster, point s, roady, oscaro, carglass, france pare-brise, mister auto, autodoc, allopneus, vulco, auto5, l'argus\ntransit =14: uber, bolt, heetch, freenow, free now, g7, taxis g7, kapten, sncf, ouigo, inoui, tgv inoui, oui.sncf, sncf connect, ratp, transilien, tcl, tiss\xe9o, tbm, tan_bus, star_bus, ilevia, blablacar, bla bla car, flixbus, blablabus, blablacar bus, eurolines, trainline, eurostar, thalys, lime, dott, tier, voi, pony, v\xe9lib', velib, v\xe9lo'v, cityscoot, getaround bus, citiz, stib, tec, de lijn, nmbs, cff, sbb, tpg, mobilis, stm, opus, exo, communauto, tickets restaurant bus\ntravel transit fun =160: airbnb, abritel, booking, booking.com, hotels.com, air france, transavia, easyjet, easy jet, ryanair, vueling, volotea, lufthansa, brussels airlines, air canada, air transat, swiss air, expedia, opodo, kayak voyage, edreams, liligo, lastminute, club med, fram, nouvelles fronti\xe8res, promovacances, voyage priv\xe9, pierre et vacances, pierre & vacances, center parcs, belambra, huttopia, vvf, g\xeetes de france, ibis, ibis budget, novotel, mercure, campanile, kyriad, b&b hotels, b&b h\xf4tel, f1, premi\xe8re classe, accor, hertz, europcar, sixt, avis, rent a car, getaround, ouicar, turo, corsica ferries, brittany ferries, corsair\nkids clothes =30: orchestra, vertbaudet, sergent major, petit bateau, oka\xefdi, okaidi, jacadi, du pareil au m\xeame, dpam, tape \xe0 l'\u0153il, tao, natalys, aubert, autour de b\xe9b\xe9, b\xe9b\xe9 9, kidiliz, zeeman\ntoys kids fun gifts =28: la grande r\xe9cr\xe9, grande r\xe9cr\xe9, jou\xe9 club, jou\xe9club, king jouet, kingjouet, toys r us, picwictoys, picwic, oxybul, nature et d\xe9couvertes, nature & d\xe9couvertes, fnac jouets, lego store, disney store, maxi toys, dreamland, franz carl weber\npets =35: maxi zoo, animalis, tom & co, tom and co, m\xe9dor et compagnie, zooplus, wanimo, ultra premium direct, qualipet, mondou\nhealth =45: optic 2000, optical center, krys, afflelou, alain afflelou, atol, g\xe9n\xe9rale d'optique, grand optical, lissac, les opticiens mutualistes, jimmy fairly, sensee, lentillesmoinscheres, visiondirect, audika, amplifon, doctolib, qare, livi, pharmacie lafayette, jean coutu, pharmaprix, familiprix, amavita, sun store, fielmann, pearle, multipharma\nsubs fun =13: netflix, spotify, disney plus, disney+, disney, canal plus, canal+, canal, mycanal, molotov, ocs, paramount plus, paramount+, prime video, amazon prime, prime, hbo max, hbo, max_tv, apple music, apple tv, apple tv+, apple one, icloud, google one, google drive, dropbox, youtube premium, youtube music, youtube, crunchyroll, adn, salto, bein sports, bein, dazn, rmc sport, deezer, tidal, audible, nextory, youboox, twitch, office 365, microsoft 365, adobe, photoshop, canva, chatgpt, chat gpt, claude pro, claude ai, notion, tinder, bumble, meetic, duolingo, strava, linkedin, linkedin premium, mediapart, le monde, le figaro, lib\xe9ration, l'\xe9quipe, ouest-france, ouest france, les \xe9chos, t\xe9l\xe9rama, la presse, le devoir, le soir, le temps, crave, tou.tv, illico\nsport fun =32: basic-fit, basic fit, fitness park, keep cool, keepcool, neoness, l'orange bleue, orange bleue, on air fitness, cmg, vita libert\xe9, magic form, moving, elancia, gymlib, urban sports, classpass, ucpa, climb up, arkose, five, le five, urban soccer, urbansoccer, \xe9conofitness, nautilus plus, jims\nphone subs housing =25: orange_mobile, sfr, red by sfr, red sfr, bouygues, bouygues telecom, b&you, free, freebox, sosh, prixtel, la poste mobile, nrj mobile, lycamobile, lebara, syma, coriolis, livebox, bbox, proximus, telenet, voo, mobile vikings, swisscom, salt, sunrise, videotron, vid\xe9otron, bell, rogers, fizz, telus, koodo\npower housing =75: edf, engie, totalenergies \xe9lectricit\xe9, eni gaz, ekwateur, enercoop, ilek, octopus energy, octopus, vattenfall, mint \xe9nergie, ohm \xe9nergie, luminus, hydro-qu\xe9bec, hydro qu\xe9bec, hydro, enedis, grdf, romande \xe9nergie\nhousing =45: veolia, v\xe9olia, suez, saur, eau de paris, foncia, nexity, citya, verisure, homiris, seloger, shurgard, une pi\xe8ce en plus, homebox\ninsurance car housing =60: maif, macif, matmut, maaf, gmf, groupama, axa, allianz, generali, mma, direct assurance, l'olivier, olivier assurance, lovys, luko, leocare, aviva, abeille assurances, pacifica, ag insurance, ethias, la mobili\xe8re, mobili\xe8re, helvetia, desjardins, intact, amaguiz, eurofil\ninsurance health =60: harmonie mutuelle, mgen, malakoff humanis, ag2r, apicil, april, swiss life, css, groupe mutuel, helsana, assura, partenamut, solidaris\npost office home =8: la poste, colissimo, mondial relay, relais colis, chronopost shop2shop, dhl, ups, fedex, dpd, gls, bpost, postes canada, vinted go\ngifts gov =20: croix-rouge, croix rouge, restos du c\u0153ur, restos du coeur, secours populaire, secours catholique, emma\xfcs, t\xe9l\xe9thon, m\xe9decins sans fronti\xe8res, unicef, wwf, greenpeace, handicap international, action contre la faim, ligue contre le cancer, les petits fr\xe8res des pauvres, fondation abb\xe9 pierre, fondation de france, gofundme, helloasso, ulule, kisskissbankbank, wikip\xe9dia, wikipedia\ngifts =25: interflora, aquarelle.com, florajet, etsy, smartbox, wonderbox, bergamotte, monsieur marguerite, happy, au nom de la rose\nfun =12: ugc, path\xe9, path\xe9 gaumont, gaumont, mk2, cgr, kinepolis, kin\xe9polis, megarama, cineplex, cin\xe9-pass, louvre, le louvre, mus\xe9e d'orsay, orsay, tour eiffel, versailles, ch\xe2teau de versailles, ticketmaster, fnac spectacles, billetreduc, dice, shotgun, fdj, la fran\xe7aise des jeux, fran\xe7aise des jeux, winamax, betclic, unibet, parions sport, zeturf, loto qu\xe9bec\nfun travel =90: disneyland, disneyland paris, parc ast\xe9rix, puy du fou, futuroscope, europa-park, walibi, pairi daiza\nsavings =100: trade republic, boursorama_bourse, degiro, etoro, coinbase, binance, yomoni, nalo, goodvest, linxea, bourse direct, scalable, ledger, wealthsimple\n? =30: amazon, ebay, leboncoin, le bon coin, aliexpress, ali express, temu, wish, rakuten, marketplace, klarna, alma, brocante, vide-grenier, vide-greniers, puces, march\xe9 aux puces, friperie, ressourcerie, recyclerie, centre commercial, boutique, magasin, achat en ligne, shopping, trucs, choses, achats, truc, bricoles, babioles, b\xeatises, caprice, divers, petite folie, march\xe9 de no\xebl\nfood =38: okay, albert heijn, albert-heijn, louis delhaize, shop and go, shop & go, shop&go, carrefour hyper, bio-planet, bio planet, sequoia, f\xe4rm, makro, renmans, spar colruyt, coop pronto, coop city, migrolino, migros take away, manor food, globus, landi super, aligro, prodega, topcc, satellite denner, avec shop, k kiosk food, alnatura, iga extra, metro plus, adonis, march\xe9 adonis, pa supermarch\xe9, rachelle b\xe9ry, avril supermarch\xe9, walmart, wal-mart, sobeys, mayrand, march\xe9 jean-talon, march\xe9 atwater, bonichoix, boni choix, kim phat, giant tiger, tigre g\xe9ant, alcampo, hello fresh, hellofresh\nfood =8: valrhona, neuhaus, godiva, galler, pierre marcolini, laderach, l\xe4derach, spr\xfcngli, favarger, le pain quotidien, panos, boulangerie paul, premi\xe8re moisson, ace bakery, valentine \xe9picerie, boni soir, bonisoir, sept-onze, 7-eleven, seven eleven, press shop, night and day, night & day, relay shop\neat =14: lunch garden, panos sandwich, pizza hut belgique, delitraiteur, ellis gourmet burger, ellis burger, be burger, manhattn's, bavet, balls and glory, wasbar, le pain quotidien resto, holy cow, holycow, black tap, coop restaurant, migros restaurant, manora, brezelk\xf6nig, tibits, hitzberger, dieci, molino, saint-hubert, saint hubert, st hubert, la cage, la cage aux sports, la cage brasserie sportive, la belle province, lafleur, normandin, benny & co, r\xf4tisserie benny, harvey's, wendy's, tha\xef express, thai express, sushi shop qu\xe9bec, boustan, basha, madisons, b\xe2ton rouge, pacini, mikes, east side mario's, chez ashton, ashton, frite alors, poulet rouge, copper branch, juliette et chocolat, all\xf4 mon coco, eggspectation, tutti frutti, l'\u0153ufrier, five guys, wingstop, o'burger, nabab, waffle factory, ikea resto\neat =6: second cup, van houtte, mccaf\xe9, starbucks coffee, presse caf\xe9, java u, caf\xe9 d\xe9p\xf4t, davids tea, david's tea, dairy queen, cr\xe9my, chocolats favoris, pinkberry, australian ice cream, australian home made ice cream, pain quotidien\ncare =22: ici paris, di beauty, medi-market, medimarket, import parfumerie, marionnaud suisse, douglas, l'occitane en provence, shoppers drug mart, lise watier, dans un jardin, the ordinary, bath and body works, bath & body works\nclothes =48: c&a belgique, bel&bo, bel et bo, e5, e5 mode, mayerline, lola & liza, essentiel antwerp, xandres, wibra mode, tally weijl, chicor\xe9e, pkz, bong\xe9nie, bongenie, grieder, v\xf6gele, charles v\xf6gele, blackout, zebra, la maison simons, marshalls, l'\xe9quipeur, mark's, reitmans, rw&co, garage clothing, ard\xe8ne, aritzia, frank and oak, urban planet, old navy, la baie, la baie d'hudson, hudson's bay, lululemon, roots, bikini village, la vie en rose, village des valeurs, renaissance, kringwinkel, les petits riens, petits riens, uniqlo suisse, humana\nshoes clothes =70: shoe discount, brantano, avance chaussures, v\xf6gele shoes, dosenbach chaussures, browns, panda chaussures, softmoc, globo, call it spring\nsport clothes fun =55: athleteshop, a.s.adventure, as adventure, a.s. adventure, snow leader, sportxx, sport xx, transa, mountain equipment, mountain equipment coop, mec, la cord\xe9e, sail, altitude sports, sport expert, atmosphere, d\xe9cathlon suisse, b\xe4chli\ntech =90: fust, microspot, melectronics, m-electronics, steg, brack, galaxus, conrad, exellent, eldi, krefel, media markt belgique, la source, the source, future shop, canada computers, brault et martineau, brault & martineau, corbeil, visions electronics, bureau en gros informatique\ndecor home furniture =35: casa d\xe9co, dille & kamille, dille et kamille, hema belgique, xenos, blokker, s\xf8strene, interio, micasa, butlers, bouclair, homesense, home sense, linen chest, stokes, ares cuisine\nhome food =10: euroshop, euro shop, dollar tree, dollar plus, tout pour un dollar, l'aubainerie, rossy, hart, big bazar, zeemann\nfurniture home =120: weba, meubles toff, sofaco, leen bakker, kwantum, gautier, m\xf6max, conforama suisse, livique, toptip, lipo, xxxlutz, the brick, tanguay, ameublements tanguay, dormez-vous, dormez vous, article meubles, mobilia, maison corbeil\ntools home garden housing =42: bauhaus, coop brico, coop brico und hobby, coop bau und hobby, coop bau+hobby, bau+hobby, do it, do it garden, doit garden, migros do it, hornbach, landi jardin, brico planit, brico plan-it, bricoplanit, horta, floralux, patrick morin, bmr, canac, r\xe9no d\xe9p\xf4t, reno-depot, reno depot, home hardware, timber mart, botanix\nbooks fun school =18: standaard boekhandel, standaard, filigranes, tropismes, slumberland, fnac livres, payot librairie, orell f\xfcssli, librairie basta, zytglogge, coles, chapters, librairie renaud-bray, librairie raffin\nfuel car transit =50: migrol, migrol station, coop pronto essence, socar, ruedi r\xfcssel, agrola, esso express, dats 24, dats24, gabriels, octa+, lukoil, g&v, texaco, crevier, harnois, couche-tard essence, irving, sonic, olco, circle k\ntransit =12: sncb, nmbs mobile, brupass, villo, cambio, poppy, blue-bike, de lijn ticket, flibco, collecto, taxis verts, bls, sob, postauto, car postal, carpostal, cars postaux, tl, transports lausannois, tpf, tpn, transn, unireso, publibike, pick-e-bike, mobility, mobility carsharing, donkey republic, bixi, exo train, rtc, rtl, stl, amigo express, via rail, orl\xe9ans express, taxi coop, t\xe9o taxi, communauto auto\ntravel transit fun =170: brussels airlines vol, tui, tui fly, sunweb, neckermann, ryanair vol, swiss airlines, kuoni, hotelplan, interhome, ebookers, air creebec, porter, porter airlines, sunwing, westjet, flair, vacances transat, voyages \xe0 rabais, redtag, s\xe9paq, sepaq, youth hostel, reka, parcs canada\nkids clothes =32: jbc enfants, dreambaby, dream baby, p'tit chou, baby walz, souris mini, deux par deux, west coast kids\ntoys kids fun gifts =30: fun belgique, dreamland jouets, broze, franz carl weber jouets, king jouet suisse, toupie, benjo, mastermind toys, au jeu de l'oie\npets =35: maxi-zoo, aveve, tom&co, fressnapf, meiko, pet smart, petsmart, global pet foods, chico, boutique d'animaux chico\nhealth care =25: pharmacie multipharma, lloyds pharma, newpharma, farmaline, pharmacie populaire, pharmacieplus, pharmacie sun store, coop vitality, benu, brunet, proxim, uniprix, acc\xe8s pharma\nhealth =120: hans anders, pearle opticiens, grand optical belgique, visilab, mcoptic, kochoptik, new look, iris lunettes, greiche & scaff, greiche et scaff, bonlook, dent suisse, ardentis, mutualit\xe9 chr\xe9tienne, mutualit\xe9 socialiste\ninsurance car housing =75: ag assurances, baloise, b\xe2loise, dvv, kbc assurances, vivium, p&v, corona direct, yuzzu, belfius assurances, vaudoise, vaudoise assurances, zurich assurances, smile direct, simpego, desjardins assurances, intact assurance, belairdirect, la capitale, ssq, beneva, saaq, promutuel, touring, touring secours, tcs, caa, caa-qu\xe9bec, vab\ninsurance health =320: visana, swica, sanitas, concordia, kpt, atupri, sympany, okk, \xf6kk, philos, intras, mutuel assurance, wincare, sanagate, compact assurance maladie, eGK\nphone subs housing =40: proximus mobile, scarlet, voo mobile, hey telecom, hey!, digi belgique, telenet mobile, wingo, yallo, m-budget mobile, migros mobile, coop mobile, coopmobile, lebara suisse, aldi suisse mobile, quickline, upc, net+, netplus, fido, bell mobilit\xe9, virgin plus, virgin mobile, public mobile, freedom mobile, cogeco, distributel, ebox, oxio, lucky mobile\nsubs fun =14: rtl play, streamz, bruzz, blue tv, play suisse, club illico, tou.tv extra, sportsnet, rds direct, la libre, la derni\xe8re heure, l'\xe9cho, l'avenir, 24 heures, tribune de gen\xe8ve, la libert\xe9, journal de montr\xe9al, oh dio, rossel, nrc\npower housing =95: total energies belgique, eneco, bolt \xe9nergie, cociter, sibelga, fluvius, luminus \xe9lectricit\xe9, vivaqua, swde, cile, farys, sig, groupe e, services industriels, bkw, ewz, viteos, gaz m\xe9tro, \xe9nergir, energir\nsport fun =38: jims fitness, basic fit belgique, aspria, activ fitness, let's go fitness, let's go, fitness park suisse, non-stop gym, nonstop gym, update fitness, migros fitness, kieser, kieser training, \xe9nergie cardio, nautilus, pro gym, world gym, orangetheory, bota bota, allez up, bloc shop\nfun =16: utopolis, imagix, cin\xe9plex, cin\xe9mas guzzo, guzzo, cin\xe9ma beaubien, plopsaland, plopsa, bobbejaanland, technopolis, bellewaerde, aqualibi, europa park, aquaparc, aquatis, conny-land, la ronde, village vacances valcartier, granby, zoo de granby, biod\xf4me, aquaboulevard, ticketcorner, starticket, evenko, billetterie, betfirst\n"),r=B.b("(?<![a-z'])[dl]'(?=[a-z])",!0,!1,!1),q=F.dM("de du des la le les l d a au aux un une pour mon ma mes ton ta"),p=F.dM("restaurant resto restau bar cantine brasserie bistrot bistro italien chinois indien japonais mexicain pizzeria grill buffet terrasse libanais thai vietnamien\n"),o=F.dM("abonnement forfait billet billets place places entree entrees appli facture ticket tickets jeu jeux cours cotisation commande repas diner dejeuner courses course vetement mensualite truc trucs colis achat carte station plein livraison sandwich box boutique magasin\n"),n=F.dM("voyage vacance voiture bar marche entree place bebe chien chat maison jeu telephone portable mobile jardin table bureau cheval cours truc chose achat courses course repas dejeuner diner manger sortie soiree fete billet ticket colis cuisine coupe facture famille creme ecole universite fac anniversaire mariage terrasse switch basse assurance boite papier menage eau regle station verre pot coup sac boisson panier couverture serviette serviettes haut formule menu chambre livre carnet magasin boutique garage anniversaires noel visite film\n"),m=B.b("^(?:mes )?(?:shopping|achats?)(?: en ligne)?$|^compras$",!0,!1,!1),l=B.a4("F<n6>"),k=x.N
l=B.bs(["pets",B.d([F.dz("Chien","chiens?|chienne|hund|dog","laisse|chiot|canin|promen"),F.dz("Chat","chats?|chatte|katze|cat","litiere|griffoir|chaton"),F.dz("Cheval","cheval|chevaux|equitation|pferd|horse","marechal|foin|selle"),F.dz("Aquarium","poissons|aquariums?","poisson"),F.dz("Oiseaux","oiseaux?","oiseau|cage")],l),"car",B.d([F.dz("Voiture","voiture|auto|bagnole","roue|pneu|garag|mecan|vidange|frein|controle tech|pare|peage|parking|stationn|amende|ecole|lavage|batterie|revision"),F.dz("Moto",v,v),F.dz("V\xe9lo","velos?","velo"),F.dz("Parking","parking|stationnement","stationn|horodat|parcm")],l),"transit",B.d([F.dz("Bus et train","metro|bus|trains?|sncf|tram","metro|bus|train|tram|ticket|billet|navigo|rer|ter|tgv"),F.dz("Taxi","taxis?|uber|vtc","taxi|uber|vtc|bolt|heetch")],l),"health",B.d([F.dz("Dentiste","dentiste","dent|detart|carie|devital|orthodon|bague|implant|couronne"),F.dz("M\xe9decin","medecins?|docteur","medec|docteur|general|consult|kine|cliniq|hopital|psy|gyneco|pediat|dermat|osteo"),F.dz("Pharmacie","pharmacie|medicaments","pharma|medicament|sirop|ordonnan|ibuprof|doliprane|paracet|aspirin|vitamin|antibio|cachet")],l)],k,B.a4("z<n6>"))
k=B.bv($.dPZ(),k)
k.C(0,$.d7E())
return F.aQR(u,p,r,l,k,q,o,m,s,A.elc(),t,n)})
w($,"f_F","dPZ",()=>F.dM("je tu il elle on nous vous ils elles me te se moi toi lui eux leur leurs y en mon ma mes ton ta tes son sa ses notre nos votre vos j m t s n c d l qu\nun une des du de le la les au aux ce cet cette ces ca cela ceci celui celle ceux celles autre autres meme memes certain certains quelque quelques quelqu_un rien\na dans sur sous avec sans par pour chez vers entre contre depuis jusque jusqu jusqu_a pendant selon comme hors devant derriere avant apres pres cote\net ou ni mais donc or car que qui quoi dont si non oui ne pas plus moins tres trop tant aussi encore puis ensuite alors enfin deja toujours jamais bien mal peu beaucoup tout toute tous toutes chaque seulement juste environ presque quasiment vraiment carrement surtout plutot\nai as avons avez ont avais avait avions avaient aurai aura eu eus suis es est sommes etes sont etais etait etions etaient ete etre sera seront serait ayant fait fais faire faites faisait faisais fallu faut\ndepense depenses depenser paye paie_v payer payes payee payees paya regle_v regler achete achetes achetee acheter achat_v coute coutait coutaient coutent couter coutaient valait vaut vaux laisse_v laisser claque craque pris prise prends prend prendre prenait mange_v bu boire\nalle allee allees alles aller vais va vas allons allait venu venue venir viens vient revenu revenue rentre rentree reviens passe_v passee ramene ramener emmene amene rapporte\nmis mise mets met mettre metsmoi note_v noter ajoute ajouter ajoutes enregistre enregistrer inscris inscrire marque marquer rajoute rajouter compte_v veux voudrais voulais veut vouloir besoin ai_besoin peux peut pourrais pourrait pouvez puis_je dois\ncommande commandes commander reserve reserver sorti sortie_v sortis sortir sort recupere recuperer trouve_v\naujourd_hui hier avant_hier demain apres_demain matin midi soir soiree_v nuit apres_midi jour jours journee semaine semaines mois an ans annee annees maintenant tot tard moment instant tout_a_l_heure fois dernier derniere derniers dernieres prochain prochaine premier premiere premiers premieres deuxieme second seconde troisieme quatrieme\nlundi mardi mercredi jeudi vendredi samedi dimanche wk\njanvier fevrier mars avril mai juin juillet aout septembre octobre novembre decembre\neuro euros eur centime centimes cents cent_ balles balle dollar dollars franc francs piastres piastre livres_sterling total totale totaux tout_compris somme montant prix tarif quantite\neuh heu hein ben bah bon bonne ah oh eh hop ok okay d_accord salut bonjour bonsoir merci stp svp s_il ecoute tiens regarde voyons voila alors_ disons dis dire pardon attends attend exact exactement crois pense suppose imagine genre peutetre peut_etre sais sait parait franchement sinon bref quoi_ du_coup voila_ zut mince merde putain oups ouf ouais nan nickel super_\nnouveau nouvelle nouveaux nouvelles neuf neufs neuve neuves vieux vieille vieilles ancien ancienne grand grande grands grandes petit petite petits petites gros grosse cher chere chers cheres beau belle beaux bonne bons bonnes joli jolie paire paires deux_\nou_ quand combien ici la_ labas ailleurs dehors dedans loin\nlieu endroit coin mari femme copain copine coloc colocs blonde chum char_ pis interac bancontact retour\npersonne personnes gens monde pote potes ami amis amie amies collegue collegues\ncarte cb bleue credit visa mastercard\nunite unites piece pieces paquet paquets boite_ bouteille bouteilles sachet barquette tranche tranches kilo kilos litre litres gramme gramme grammes pack packs part parts morceau\nargent fric sous_ thune tunes acheter_\n"))
w($,"fbH","d7E",()=>F.dM("donne donnee donnes donner donnent envoye envoyer envoie envois_v transfere transferer transferes vire virer virement virements prete pretee preter emprunte emprunter rembourse remboursee rembourser remboursent rendu rendue rendre rends rend rendent doit devait offert offerte offrir offre encaisse encaisser touche toucher gagne gagner vendu vendue vendus vendre vends vend trouve recu recois recoit recevoir verse versee verser perdu perdre loue louer repare reparer renouvele invite inviter visite_v vu vue utilise souscrit\nretire retiree retirer retire_v retrait retraits retires distributeur dab depose deposer depot recharge_v recharger recharge charge charger bouge bouger deplace deplacer passe passer mets basculer bascule economise economiser epargne_v epargner garde garder place_v placer investi investir investis remis remettre partage partager divise diviser separe fete_v feter rempli remplir reduction remise rabais solde promo offre_v pourboire total paiement mensuel mensuelle prelevement preleve prelevee reservation change_v fini\n"))
w($,"fbz","e_3",()=>B.b("(?<![a-z'])(?:salaire|ma paie|la paie|treizieme mois|(?:m|me|nous) (?:a |ont |avait |avaient |est |doit |ai )?(?:fait )?(?:deja )?(?:paye|payee|payes|donne|donnent|rembourse|remboursee|remboursent|rendu|rend|rendent|verse|versent|vire|envoye|envoie|transfere|prete|offert|refile|file|glisse|avance_v|devait|doit|rapporte|depose|remis|e_transfere)(?! (?:un |une )?(?:reduction|remise|rabais))|(?:m|nous) (?:a |ont )?(?:fait|envoye) (?:un )?(?:virement|paypal|lydia|wero|twint)|(?:remboursement|remboursements|cashback|avoir de)|rembourse(?:e|es|s)? (?:par|de)|(?:j ai |on a |nous avons )?(?:vendu|vendue|vendus|vendues|revendu|touche|encaisse|gagne|recu|recupere \\$?\\d+)|vente (?:de|du|des|d)|vente (?=[a-z])|(?:je )?(?:vends|recois|touche|gagne)|rentree d?argent|gain|gains|heritage|herite|bourse|chomage|allocations?|allocs|apl|paye (?=\\$?\\d+ (?:$|%|par |ce |cette |du ))|dividendes?|(?:un |le )?virement (?:interac )?(?:recu|de(?= (?!\\$?\\d|loyers?|charges|salaires? a|la |mon |ma )))|entree argent|rentree argent|revenus?|trouve \\$?\\d+|(?:mutuelle|secu|securite sociale|caisse maladie|assurance|caf|inami) (?:(?:m|me|nous) )?(?:a |va )?(?:rembourse|rembourser|verse|rend|rendu)|(?:j ai |on a )?(?:rendu|retourne|ramene|renvoye) (?:un|une|le|la|les|des|mon|ma|mes)(?= [a-z]))(?![a-z])",!0,!1,!1))
w($,"fbF","e_8",()=>B.b("(?<![a-z'])(?:lui|leur) (?:ai |a |avons |dois |doit )?(?:deja )?(?:donne|rendu|rembourse|paye|prete|laisse|envoye|vire|fait|offert|devais|dois|verse|avance|refile|file)|(?!.* (?:m|nous) (?:a|ont) (?:ete )?(?:rembourse|rendu|donne))(?:j ai|on a|nous avons|je|j avais) (?:deja )?(?:donne|rendu(?! (?:un|une|le|la|les|des|mon|ma|mes) [a-z])|rembourse|prete|envoye|offert|vire|verse|avance|rends|prends)(?! par)|(?:m|nous) (?:a |ont )?(?:coute|coutent|pris|preleve|facture|debite|demande)|depense|dit que",!0,!1,!1))})()};
(a=>{a["hW594RS8HxG7hfKdtIH+JfjTtjA="]=a.current})($__dart_deferred_initializers__);
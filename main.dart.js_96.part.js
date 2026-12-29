((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,D,H,K,G,F,L,E,I,M,A={
L6(d){var x
switch(d){case"primo":x=1
break
case"ultimo":x=31
break
default:x=B.aZ(B.B(d,"_",""),null)
break}return x!=null&&x>=1&&x<=31?x:null},
oh(d,e,f){var x=B.ac(B.ao(d,e+1,0,0,0,0,0))
return B.ao(d,e,f>x?x:f,0,0,0,0)},
daL(d,e){var x=A.oh(B.L(d),B.W(d),e)
return x.ea(d)?A.oh(B.L(d),B.W(d)+1,e):x},
dcG(d,e){var x,w,v,u=B.b("(?<![^ ])(?:"+("(?:fino a(?:l|d|lla)?|sino a(?:l|d)?|finisce (?:a|ad|nel|in)|scade (?:a|ad|nel|in)) (?:(?:la )?fine (?:di |del )?)?(?:"+$.cQa()+"(?: (?:del |di )?(20\\d\\d))?|(20\\d\\d))")+")(?![^ ])",!0,!1).n(d)
if(u==null)return null
x=u.b
w=x[3]
if(w!=null){x=w
x.toString
return B.ao(B.ap(x,null),12,31,0,0,0,0)}w=C.ks.h(0,x[1])
w.toString
x=x[2]
v=B.aZ(x==null?"":x,null)
if(v==null)v=w<B.W(e)?B.L(e)+1:B.L(e)
return B.ao(v,w+1,0,0,0,0,0)},
eej(d,e){var x,w,v,u,t=B.ao(B.L(e),B.W(e),B.ac(e),0,0,0,0)
A.e9N(d,t)
x=new A.cBi(t)
w=new A.cBF()
v=new A.cBE(d)
v.$2("a (?:domani|dopo|stasera|presto|lunedi)(?= |$)",new A.cBj())
v.$2("(?:di |da |dell |dal )?altroieri(?: (?:di |nel |in |al |a )?(?:mattina|mattino|mattinata|pomeriggio|sera|notte|mezzogiorno|pranzo(?= \\^)))?|(?:di )?avantieri(?: (?:di |nel |in |al |a )?(?:mattina|mattino|mattinata|pomeriggio|sera|notte|mezzogiorno|pranzo(?= \\^)))?|(?:2|due) giorni fa",new A.cBk(w))
v.$2("(?:di |da )?ieri(?: (?:di |nel |in |al |a )?(?:mattina|mattino|mattinata|pomeriggio|sera|notte|mezzogiorno|pranzo(?= \\^)))?|(?:la )?notte scorsa|la scorsa notte",new A.cBl(w))
v.$2("dopodomani(?: (?:di |nel |in |al |a )?(?:mattina|mattino|mattinata|pomeriggio|sera|notte|mezzogiorno|pranzo(?= \\^)))?",new A.cBw(w))
v.$2("(?:di |da )?oggi(?: stesso)?(?: (?:di |nel |in |al |a )?(?:mattina|mattino|mattinata|pomeriggio|sera|notte|mezzogiorno|pranzo(?= \\^)))?|(?:di )?(?:stamattina|stamane|stamani|stasera|stanotte)|questa (?:mattina|sera|notte)|questo pomeriggio|(?:poco|un attimo|un momento|un ora|qualche ora|mezz ora) fa|proprio adesso|(?:adesso )?adesso|proprio ora",new A.cBx(w))
v.$2("(?:di|alla|al|nel|in|per la|la) (?:mattina|mattino|pomeriggio|sera|notte)(?! %)|a mezzogiorno",new A.cBy())
v.$2("(?:per |di )?domani(?: (?:di |nel |in |al |a )?(?:mattina|mattino|mattinata|pomeriggio|sera|notte|mezzogiorno|pranzo(?= \\^)))?",new A.cBz(w))
v.$2("(?:circa )?(un|uno|una|\\d{1,3}) (giorn[oi]|settiman[ae]|mes[ei]|ann[oi]) fa",new A.cBA(w,x,t))
v.$2("qualche giorno fa|alcuni giorni fa",new A.cBB(w))
v.$2("(?:il |l |lo |la |del |della |dal |dalla |al |di |nel |da |ad? )?(lunedi|martedi|mercoledi|giovedi|venerdi|sabato|domenica) della (?:settimana scorsa|scorsa settimana)|(?:la )?(?:settimana scorsa|scorsa settimana) (?:di )?(lunedi|martedi|mercoledi|giovedi|venerdi|sabato|domenica)",new A.cBC(w,t))
v.$2("(?:nella |della |la )?(?:settimana scorsa|scorsa settimana|settimana passata)",new A.cBD(w))
v.$2("(?:il |l |lo |la |del |della |dal |dalla |al |di |nel |da |ad? )?(lunedi|martedi|mercoledi|giovedi|venerdi|sabato|domenica) (?:prossimo|prossima|che viene)|(?:il |la )?prossim[oa] (lunedi|martedi|mercoledi|giovedi|venerdi|sabato|domenica)",new A.cBm(t,w))
v.$2("(?:per )?(?:la )?(?:settimana prossima|prossima settimana)",new A.cBn(w))
v.$2("(?:per )?(?:il )?(?:mese prossimo|prossimo mese)",new A.cBo(w))
u=$.cQa()
v.$2("(?:il |l |lo |la |del |della |dal |dalla |al |di |nel |da |ad? )?(?:(lunedi|martedi|mercoledi|giovedi|venerdi|sabato|domenica) )?(?:giorno )?(\\d{1,2}_?|primo|ultimo) (?:di )?"+u+"(?: (?:del )?(20\\d\\d))?",new A.cBp(t,w,x))
if(!D.c.A(d.a,new A.cBq())){v.$2("(?:nel |del |il )?(?:mese scorso|scorso mese)",new A.cBr(w,x,t))
v.$2("(?<!fino |sino |da )(?:(?:a |ad |di |verso )?(?:(inizio|meta|fine) (?:di )?|(?:a|ad|in|di) ))"+u,new A.cBs(t,x,w))}v.$2("(?:tra|fra) (un|uno|una|\\d{1,2}) (giorn[oi]|settiman[ae])",new A.cBt(w))
v.$2("(?:(?:il |l |lo |la |del |della |dal |dalla |al |di |nel |da |ad? )?(?:quest[oa] )?(?:scors[oa] )?)(lunedi|martedi|mercoledi|giovedi|venerdi|sabato|domenica)(?: scors[oa]| passat[oa])?(?: (?:di |nel |in |al |a )?(?:mattina|mattino|mattinata|pomeriggio|sera|notte|mezzogiorno|pranzo(?= \\^)))?",new A.cBu(t,w))
v.$2("(?<!(?:menu|piatto) (?:del )?)(?:(?:il|l|del|dal|al) (?:giorno )?|giorno )(\\d{1,2}_?|primo(?= [@$]| $|$)|(?<=giorno )primo)(?! (?:percent|per cento|che|ee|era|non|x|per|sono|euro)|$ )",new A.cBv(d,t,w,x))},
e9N(d,e){var x,w=new A.cs2(e),v=new A.crY(d),u=new A.crU(w,e)
v.$2("non (?:ee|era|sono) (?:un |una )?(?:(?:spesa|costo|pagamento) )?(?:fiss[oa]|ricorrente|mensile|abbonamento|periodic[oa])|(?:solo|soltanto) (?:per )?(?:una volta|questa volta|questo mese|oggi)|una volta sola|una sola volta|una tantum|(?:una )?spesa (?:unica|singola)|non (?:si ripete|ogni mese|tutti i mesi)",new A.cr8())
x=$.cQa()
v.$2("(?:(?:(?:una volta|1 volta) )?(?:al|ogni) mese|tutti i mesi|di ogni mese|mensil(?:e|i|mente)|mese per mese)(?: ,)?(?: (?:sempre|a partire|entro))? (?:il |l |al |dal |del )(?:giorno )?(\\d{1,2}_?|primo|ultimo)(?! (?:di |"+x+"|euro|percent))",new A.cr9(u))
v.$2("(?:sempre )?(?:(?:il |l |sempre il |al |dal |entro il )?(?:giorno )?(\\d{1,2}_?|primo|ultimo) (?:di ogni mese|del mese|d ogni mese)|(?:il |l |al |dal )(?:giorno )?(\\d{1,2}_?|primo|ultimo) (?:ogni mese|tutti i mesi|mensilmente|al mese))",new A.cra(u))
v.$2("(?:ogni|tutti i) (?:giorno )?(\\d{1,2}_?|primo) (?:del|di ogni) mese",new A.crb(u))
v.$2("(?:(?:a|alla|ogni) )?(?:fine|l ultimo giorno del|ultimo del) (?:di ogni |del |ogni )?mese(?: ogni mese)?",new A.crc(u))
v.$2("(?:a|all|ad|ogni|al) ?(?:l )?inizio (?:di ogni |del |ogni )?mese(?: ogni mese)?|(?:il )?primo del mese",new A.crd(u))
v.$2("ogni (\\d{1,2}) mesi (?:il |l )(?:giorno )?(\\d{1,2}_?|primo|ultimo)",new A.cre(u))
u=new A.csi(e,w)
v.$2("(?:(?:(?:una volta|1 volta) )?(?:al(?: l)?|ogni) anno|al anno|tutti gli anni|annual(?:e|i|mente))(?: ,)? (?:il |l |a |ad |in )?(?:giorno )?(?:(\\d{1,2}_?|primo|ultimo) (?:di )?)?"+x,new A.crg(u))
v.$2("(?:il |l |a |ad |in )?(?:giorno )?(?:(\\d{1,2}_?|primo|ultimo) (?:di )?)?"+x+"(?: ,)? (?:(?:(?:una volta|1 volta) )?(?:al(?: l)?|ogni) anno|al anno|tutti gli anni|annual(?:e|i|mente))",new A.crh(u))
v.$2("ogni (?:(\\d{1,2}_?|primo|ultimo) )?"+x,new A.cri(u))
v.$2("(?:ogni (\\d{1,2}) settimane (?:di |il |la )?|(?:ogni settimana|tutte le settimane|(?<!spesa )settimanale|settimanalmente|a settimana) (?:di |il |la )?|tutti i |tutte le |ogni )(lunedi|martedi|mercoledi|giovedi|venerdi|sabat[oi]|domenic(?:a|he))",new A.crj(w,new A.csc(e)))
v.$2("ogni (\\d{1,2}) (giorni|settimane|mesi|anni)",new A.crk(w))
C.dAb.aK(0,new A.crl(v,w))
v.$2("% (?:, )?(?:(?:sempre|a partire|entro) )*(?:il |l |del |dal |al )(?:giorno )?(\\d{1,2}_?|primo|ultimo)(?! (?:di |"+x+"|euro))",new A.crm(w,e))
v.$2("%(?: (?:, |e |ee )*%)+",new A.crn())
v.$2("%(?: [^ %]+){0,4}? ((?:a partire |partendo |iniziando |inizia )?(?:da|dal|dall)(?: l)? (?:(domani)|(?:(?:giorno )?(\\d{1,2}_?|primo|ultimo) (?:di )?|(?:prossimo|inizio) (?:di )?)?"+x+"(?: (?:del )?(20\\d\\d))?|(prossimo mese|mese prossimo)))",new A.cro(e,w))
w=new A.crP()
v.$2("% (?:, )?(?:fino a(?:l|d|lla)?|sino a(?:l|d)?|finisce (?:a|ad|nel|in)|scade (?:a|ad|nel|in)) (?:(?:la )?fine (?:di |del )?)?(?:"+D.b.F(x,"(","(?:")+"(?: (?:del |di )?20\\d\\d)?|20\\d\\d)",new A.crp(w,e))
v.$2("% (?:, )?per (?:i prossimi )?(\\d{1,2}) (mesi|anni|settimane)",new A.crr(e,w))},
cBi:function cBi(d){this.a=d},
cBF:function cBF(){},
cBE:function cBE(d){this.a=d},
cBj:function cBj(){},
cBk:function cBk(d){this.a=d},
cBl:function cBl(d){this.a=d},
cBw:function cBw(d){this.a=d},
cBx:function cBx(d){this.a=d},
cBy:function cBy(){},
cBz:function cBz(d){this.a=d},
cBA:function cBA(d,e,f){this.a=d
this.b=e
this.c=f},
cBB:function cBB(d){this.a=d},
cBC:function cBC(d,e){this.a=d
this.b=e},
cBD:function cBD(d){this.a=d},
cBm:function cBm(d,e){this.a=d
this.b=e},
cBn:function cBn(d){this.a=d},
cBo:function cBo(d){this.a=d},
cBp:function cBp(d,e,f){this.a=d
this.b=e
this.c=f},
cBq:function cBq(){},
cBr:function cBr(d,e,f){this.a=d
this.b=e
this.c=f},
cBs:function cBs(d,e,f){this.a=d
this.b=e
this.c=f},
cBt:function cBt(d){this.a=d},
cBu:function cBu(d,e){this.a=d
this.b=e},
cBv:function cBv(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cs2:function cs2(d){this.a=d},
crY:function crY(d){this.a=d},
crU:function crU(d,e){this.a=d
this.b=e},
cr8:function cr8(){},
cr9:function cr9(d){this.a=d},
cra:function cra(d){this.a=d},
crb:function crb(d){this.a=d},
crc:function crc(d){this.a=d},
crd:function crd(d){this.a=d},
cre:function cre(d){this.a=d},
csi:function csi(d,e){this.a=d
this.b=e},
crg:function crg(d){this.a=d},
crh:function crh(d){this.a=d},
cri:function cri(d){this.a=d},
csc:function csc(d){this.a=d},
crj:function crj(d,e){this.a=d
this.b=e},
crk:function crk(d){this.a=d},
crl:function crl(d,e){this.a=d
this.b=e},
cq9:function cq9(d,e){this.a=d
this.b=e},
crm:function crm(d,e){this.a=d
this.b=e},
crn:function crn(){},
cqj:function cqj(){},
cqk:function cqk(){},
cro:function cro(d,e){this.a=d
this.b=e},
crP:function crP(){},
crp:function crp(d,e){this.a=d
this.b=e},
crr:function crr(d,e){this.a=d
this.b=e},
dXW(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=E.dC("e ed poi dopo inoltre anche pure ma"),c5=E.dC(B.B("di|del|dello|della|dei|degli|delle da|dal|dallo|dalla|dai|dagli|dalle a|ad|al|allo|alla|ai|agli|alle in|nel|nello|nella|nei|negli|nelle su|sul|sullo|sulla|sui|sugli|sulle per con col senza","|"," ")),c6=E.dC("per a sono ee era erano fu costato costata costati costate costa costano costava costavano venuto venuta venuti venute viene vengono totale quasi solo circa pagato pagata pagati pagate speso ho"),c7=E.dC(B.B("il|lo|la|l|i|gli|le|un|uno|una mio mia miei mie dei degli delle","|"," ")),c8=E.dC("ho abbiamo speso pagato comprato preso sono altro altra"),c9=B.b("(?:fino a|sino a|finisce|scade)(?:.*)?$",!0,!1),d0=$.dSU(),d1=B.x($.dSS(),y.a)
D.c.C(d1,$.dSY())
d1.push(new B.d(B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(a\\s+partire\\s+da(?:l|ll['])?\\s*(?:\\d+\\s+|primo\\s+|prossimo\\s+)?[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)[\\s,]+(ogni\\s+[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)",!1,!1),new A.aNM()))
d1.push(new B.d(B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])mi\\s+sa\\s+(?:che|di\\s+aver)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])",!1,!1),new A.aNN()))
d1.push(new B.d(B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(divis[oaie])\\s+(due|tre|quattro|cinque|sei|sette|otto|nove|dieci|[2-9]|1\\d)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])(?!\\s*(?:\u20ac|euro|[,.]\\d))",!1,!1),new A.aNO()))
d1.push(new B.d(B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:eravamo\\s+|siamo\\s+)?in\\s+(due|tre|quattro|cinque|sei|sette|otto|nove|dieci|[2-9]|1\\d)[\\s,]+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?[\\s,]+(?:e\\s+|ma\\s+)?(?:io\\s+)?(?:ho\\s+)?pag(?:o|ato)\\s+(?:solo\\s+)?(?:la\\s+)?mia\\s+parte(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])",!1,!1),new A.aNX()))
d1.push(new B.d(B.b("(?:(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:e\\s+)?(?:mio\\s+|mia\\s+)?[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+\\s+)?(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])mi\\s+(?:rid\xe0|ridanno|restituisce|restituiscono|d\xe0|danno|deve|devono|paga|pagano|rende|rendono)\\s+(?:poi\\s+)?(?:la\\s+)?met\xe0(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])(?!.*\\d)",!1,!1),new A.aNY()))
d1.push(new B.d(B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:cambia|correggi|sostituisci)\\s+(?:il\\s+|lo\\s+|la\\s+|i\\s+|gli\\s+|le\\s+|l')?([a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)\\s+(?:con|in)\\s+(?:il\\s+|lo\\s+|la\\s+|i\\s+|gli\\s+|le\\s+|l')?([a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)\\W*$",!1,!1),new A.aNZ()))
d1.push(new B.d(B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])la\\s+mia\\s+parte[\\s,:]+(?=\\d)",!1,!1),new A.aO_()))
d1.push(new B.d(B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])di\\s+(?:quei|questi|quelli|i)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?[\\s,]+(?=\\d)",!1,!1),new A.aO0()))
d1.push(new B.d(B.b("^(?:no\\s+)?([a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)[\\s,]+no[\\s,]+(?:quello\\s+|quella\\s+)?(?:l'ha|l'hanno|lo|la)\\s+(?:pagat[oa]|paga|pagano)\\s+(?!io)[^\\d]+$",!1,!1),new A.aO1()))
d1.push(new B.d(B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:eravamo|siamo)\\s+(?:in\\s+)?[a-z\\d]+[\\s,]+(?:quindi|perci\xf2|allora)\\s+(?:sono\\s+)?(?=\\d)",!1,!1),new A.aO2()))
d1.push(new B.d(B.b("^\\W*(?:quello\\s+|mettilo\\s+)?(?:in\\s+[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+[\\s,]+no|non\\s+in\\s+[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)[\\s,]+(?:ma\\s+)?(?=in\\s+[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+\\W*$)",!1,!1),new A.aO3()))
d1.push(new B.d(B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:cancella|elimina|togli|leva|rimuovi)\\s+(?:(?:il\\s+|lo\\s+|la\\s+|i\\s+|gli\\s+|le\\s+|l')|quello\\s+(?:di|del|da)\\s+)[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+(?=\\s+(?!(?:e|di|del|della|in|per|che|con|al|da|dal|pi\xf9|meno|era|erano)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9]))[a-z\xe0\xe8\xe9\xec\xf2\xf9]{3,}\\s+\\d)",!1,!1),new A.aNP()))
d1.push(new B.d(B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:mettilo|mettila|segnalo|segnala|metti|segna)\\s+(?:2|due)\\s+volte(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])",!1,!1),new A.aNQ()))
d1.push(new B.d(B.b("[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+\\s+mi\\s+(?:deve|rid\xe0|restituisce|paga|d\xe0)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?\\s+di\\s+(?:questo|quello|questi|quelli|l\xec)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])",!1,!1),new A.aNR()))
d1.push(new B.d(B.b("([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?\\s+o\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?[\\s,]+(?:metti|diciamo|meglio|facciamo)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?",!1,!1),new A.aNS()))
d1.push(new B.d(B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:tra|fra)\\s+(?:i\\s+)?([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?\\s+e\\s+(?:i\\s+)?([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?[\\s,]+(?:metti|diciamo|facciamo)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?",!1,!1),new A.aNT()))
d1.push(new B.d(B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:scontat[oaie]\\s+da|da)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?\\s+(?:scontat[oaie]\\s+)?a\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?:\\s+scontat[oaie])?(?=\\W*$)",!1,!1),new A.aNU()))
d1.push(new B.d(B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:(?:che\\s+)?costava(?:no)?|(?:che\\s+)?veniva(?:no)?|prima)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?[\\s,]+(?:e\\s+|ma\\s+)?(?:ora|adesso|a|(?:l'|li\\s+|le\\s+|lo\\s+|la\\s+)?(?:ho\\s+)?pagat[oaie](?:\\s+solo)?|(?:mi\\s+)?(?:\xe8|sono)\\s+(?:costat|venut)[oaie](?:\\s+solo)?|(?:l'|li\\s+|le\\s+)?ho\\s+pres[oaie]\\s+a)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?",!1,!1),new A.aNV()))
d1.push(new B.d(B.b("^((?:.*?\\s)?(?:da|al|alla|all')\\s*|\\W*)([a-z\xe0-\xff&]+)\\s+e\\s+(?:da\\s+|al\\s+|alla\\s+|all')?([a-z\xe0-\xff&]+)[\\s,]+(?:e\\s+)?(?:erano\\s+|sono\\s+|per\\s+|ho\\s+speso\\s+)?([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?\\s+e\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?\\W*$",!1,!1),new A.aNW()))
x=B.b("[\\s,.]*(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:(?:e\\s+)?(?:con|aggiungi|metti|mettici|scrivi)\\s+(?:una\\s+|la\\s+|come\\s+)?)?(?:nota|annotazione|commento)(?:\\s*:|\\s+(?:che\\s+(?:dice|dica)|di|con))?\\s+(.+)$",!1,!1)
w=B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])not[ae](?![a-z\xe0\xe8\xe9\xec\xf2\xf9])",!1,!1)
v=B.b("(?<=\\d(?:\\s*\u20ac|\\s+euro)?)[\\s,.]+(?:(?:e|ma|ah|oh|no)\\s+)*(?=(?:mi\\s+sono\\s+sbagliat[oa]|ho\\s+sbagliato|mi\\s+correggo|correzione)[\\s,]+(?:erano|era|sono|\xe8)?\\s*\\d)",!1,!1)
u=B.b("(?:^|[\\s,.]+)(?:e\\s+|cio\xe8\\s+|quindi\\s+)?(?:(?:in\\s+)?totale|in\\s+tutto|(?:che\\s+)?(?:fa|fanno|sono)|tutto\\s+insieme)(?:\\s+(?:in\\s+totale|in\\s+tutto|sono|fa|fanno|\xe8|di|un\\s+totale\\s+di))*[\\s,:]+([\u20ac$]?\\d[\\d.,]*)(?:\\s*\u20ac|\\s+euro)?(?:\\s+(?:in\\s+totale|totale|in\\s+tutto|tutto))?\\W*$",!1,!1)
t=B.b("(?<![^ ])(?:(?<=\\d a testa )(?:, |e )?(?:siamo|eravamo) (?:in )?\\d{1,2}|(?<=\\d )in \\d{1,2}$|(?:a |ad |in |per |ai )?\\$?\\d+ (?:cose|cosette|minut[oi]|or[ae]|chilometr[oi]|km|kg|gramm[oi]|g|litr[oi]|ml|nott[ei]|grad[oi]|centimetr[oi]|cm|metri|metro(?= di)|gb|giga|calorie|passi|punti|fermate|piani|chil[oi]|ett[oi])(?: di)?|\\$?\\d+ (?:percent|per cento)(?: (?:di )?(?:sconto|mancia))?|(?<!tra |fra )(?:siamo |eravamo |con |per |in )?(?:in )?\\d{1,2} (?:persone|amici|amiche|adulti|colleghi|invitati|bambini(?= .*\\d)))(?![^ ])",!0,!1)
s=y.Y
r=B.c([B.b("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){0,4}?)(?:(?:a|da|per|di|,) )?(\\$?\\d+) (?:l un[oa]|al pezzo|ciascun[oa]|cadaun[oa]|a testa|a persona|a cranio|ognun[oa]|per un[oa]))(?![^ ])",!0,!1),B.b("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){1,5}?)(?:a|da) (\\$?\\d+))(?![^ ])",!0,!1),B.b("(?<![^ ])(?:(\\d{1,2}) (?:x|per|volte) (\\$\\d+)(?! (?:in|di|per|da)))(?![^ ])",!0,!1)],s)
q=B.b("(?<![^ ])(?:(?:linea|numero|binario|iphone|ipad|ps|playstation|play|galaxy|pixel|camera|stanza|sala|autobus|bus|tram|terminal|volo|episodio|stagione|parte|volume|capitolo|versione|windows|tavolo|strada|uscita|corsia|pompa|taglia|livello|corso|formula|piano|cassa|tipo|under) (\\d{1,4}))(?![^ ])",!0,!1)
p=B.b("^(?:per)$",!0,!1)
o=B.c([B.b("(?<![^ ])(?:(?:(?:e )?(?:(?:(?:(?:mi )?(?:puoi|potresti)|voglio|vorrei|per favore|e|anche|poi|ora|devi) )*(?:crea|creami|creare|fai|fammi|fare|aggiungi|aggiungere|apri|aprire|nuova|voglio|vorrei|mi serve|inserisci)|in|a|con|come|dentro|sotto|(?:mettil[oa]|metti|segnal[oa]) (?:in|sotto)) )*(?:(?:una|la|un|altra|mia) )*(?:nuova categoria|categoria (?:nuova|a parte|apposita|propria))(?: (?:per (?:questo|quello))(?= |$))?(?: (?:chiamata|che si chiama|che si chiami|di nome|con nome|con il nome|per|di|:|,|e chiamala|si chiama))*(?: ((?!(?:per|e|con|poi|a|in|da|metti|mettilo|mettila|segna|questo|quello|favore|anche|o|eh|perche|se|che|puoi|posso|io|ee|era|di|un|altra|volta|male|bene|giusta|sbagliata|grazie|meglio|no|non|gia|qui|ora|ho|ieri|oggi|nuova|la|una|tutto|tutti|tutte|le|i|due|\\^|@) )(?!(?:per|e|con|poi|a|in|da|metti|mettilo|mettila|segna|questo|quello|favore|anche|o|eh|perche|se|che|puoi|posso|io|ee|era|di|un|altra|volta|male|bene|giusta|sbagliata|grazie|meglio|no|non|gia|qui|ora|ho|ieri|oggi|nuova|la|una|tutto|tutti|tutte|le|i|due|\\^|@)$)[a-z][^ ]*(?: (?:(?:e|di|del|&) (?:la |il )?)?(?!(?:per|e|con|poi|a|in|da|metti|mettilo|mettila|segna|questo|quello|favore|anche|o|eh|perche|se|che|puoi|posso|io|ee|era|di|un|altra|volta|male|bene|giusta|sbagliata|grazie|meglio|no|non|gia|qui|ora|ho|ieri|oggi|nuova|la|una|tutto|tutti|tutte|le|i|due|\\^|@) )(?!(?:per|e|con|poi|a|in|da|metti|mettilo|mettila|segna|questo|quello|favore|anche|o|eh|perche|se|che|puoi|posso|io|ee|era|di|un|altra|volta|male|bene|giusta|sbagliata|grazie|meglio|no|non|gia|qui|ora|ho|ieri|oggi|nuova|la|una|tutto|tutti|tutte|le|i|due|\\^|@)$)[a-z][^ ]*(?= [,.]| $|$| (?:per|e|con|poi|a|in|da|metti|mettilo|mettila|segna|questo|quello|favore|anche|o|eh|perche|se|che|puoi|posso|io|ee|era|di|un|altra|volta|male|bene|giusta|sbagliata|grazie|meglio|no|non|gia|qui|ora|ho|ieri|oggi|nuova|la|una|tutto|tutti|tutte|le|i|due|\\^|@) )){0,2}))?)(?![^ ])",!0,!1),B.b("(?<![^ ])(?:(?:e )?(?:(?:(?:mi )?(?:puoi|potresti)|voglio|vorrei|per favore|e|anche|poi|ora|devi) )*(?:crea|creami|creare|fai|fammi|fare|aggiungi|aggiungere|apri|aprire|nuova|voglio|vorrei|mi serve|inserisci) (?:(?:una|la|un|altra|mia) )*categoria(?: (?:chiamata|che si chiama|che si chiami|di nome|con nome|con il nome|per|di|:|,|e chiamala|si chiama))*(?: ((?!(?:per|e|con|poi|a|in|da|metti|mettilo|mettila|segna|questo|quello|favore|anche|o|eh|perche|se|che|puoi|posso|io|ee|era|di|un|altra|volta|male|bene|giusta|sbagliata|grazie|meglio|no|non|gia|qui|ora|ho|ieri|oggi|nuova|la|una|tutto|tutti|tutte|le|i|due|\\^|@) )(?!(?:per|e|con|poi|a|in|da|metti|mettilo|mettila|segna|questo|quello|favore|anche|o|eh|perche|se|che|puoi|posso|io|ee|era|di|un|altra|volta|male|bene|giusta|sbagliata|grazie|meglio|no|non|gia|qui|ora|ho|ieri|oggi|nuova|la|una|tutto|tutti|tutte|le|i|due|\\^|@)$)[a-z][^ ]*(?: (?:(?:e|di|del|&) (?:la |il )?)?(?!(?:per|e|con|poi|a|in|da|metti|mettilo|mettila|segna|questo|quello|favore|anche|o|eh|perche|se|che|puoi|posso|io|ee|era|di|un|altra|volta|male|bene|giusta|sbagliata|grazie|meglio|no|non|gia|qui|ora|ho|ieri|oggi|nuova|la|una|tutto|tutti|tutte|le|i|due|\\^|@) )(?!(?:per|e|con|poi|a|in|da|metti|mettilo|mettila|segna|questo|quello|favore|anche|o|eh|perche|se|che|puoi|posso|io|ee|era|di|un|altra|volta|male|bene|giusta|sbagliata|grazie|meglio|no|non|gia|qui|ora|ho|ieri|oggi|nuova|la|una|tutto|tutti|tutte|le|i|due|\\^|@)$)[a-z][^ ]*(?= [,.]| $|$| (?:per|e|con|poi|a|in|da|metti|mettilo|mettila|segna|questo|quello|favore|anche|o|eh|perche|se|che|puoi|posso|io|ee|era|di|un|altra|volta|male|bene|giusta|sbagliata|grazie|meglio|no|non|gia|qui|ora|ho|ieri|oggi|nuova|la|una|tutto|tutti|tutte|le|i|due|\\^|@) )){0,2}))?)(?![^ ])",!0,!1),B.b("(?<![^ ])(?:(?:in |a |con |come )?una categoria (?:chiamata|che si chiam[ai]) ((?!(?:per|e|con|poi|a|in|da|metti|mettilo|mettila|segna|questo|quello|favore|anche|o|eh|perche|se|che|puoi|posso|io|ee|era|di|un|altra|volta|male|bene|giusta|sbagliata|grazie|meglio|no|non|gia|qui|ora|ho|ieri|oggi|nuova|la|una|tutto|tutti|tutte|le|i|due|\\^|@) )(?!(?:per|e|con|poi|a|in|da|metti|mettilo|mettila|segna|questo|quello|favore|anche|o|eh|perche|se|che|puoi|posso|io|ee|era|di|un|altra|volta|male|bene|giusta|sbagliata|grazie|meglio|no|non|gia|qui|ora|ho|ieri|oggi|nuova|la|una|tutto|tutti|tutte|le|i|due|\\^|@)$)[a-z][^ ]*(?: (?:(?:e|di|del|&) (?:la |il )?)?(?!(?:per|e|con|poi|a|in|da|metti|mettilo|mettila|segna|questo|quello|favore|anche|o|eh|perche|se|che|puoi|posso|io|ee|era|di|un|altra|volta|male|bene|giusta|sbagliata|grazie|meglio|no|non|gia|qui|ora|ho|ieri|oggi|nuova|la|una|tutto|tutti|tutte|le|i|due|\\^|@) )(?!(?:per|e|con|poi|a|in|da|metti|mettilo|mettila|segna|questo|quello|favore|anche|o|eh|perche|se|che|puoi|posso|io|ee|era|di|un|altra|volta|male|bene|giusta|sbagliata|grazie|meglio|no|non|gia|qui|ora|ho|ieri|oggi|nuova|la|una|tutto|tutti|tutte|le|i|due|\\^|@)$)[a-z][^ ]*(?= [,.]| $|$| (?:per|e|con|poi|a|in|da|metti|mettilo|mettila|segna|questo|quello|favore|anche|o|eh|perche|se|che|puoi|posso|io|ee|era|di|un|altra|volta|male|bene|giusta|sbagliata|grazie|meglio|no|non|gia|qui|ora|ho|ieri|oggi|nuova|la|una|tutto|tutti|tutte|le|i|due|\\^|@) )){0,2}))(?![^ ])",!0,!1)],s)
s=B.c([B.b("(?<![^ ])(?:(?:(?:mett[io]|mettil[oaie]|segna|segnal[oaie]|cambia|sposta|spostal[oaie]|passa) )?(?:(?:nella|in|alla|come|per|della|sotto|di) )?(?:la )?categoria (?:ee |sarebbe |dovrebbe essere |a |di |, |in )?((?!(?:per|e|con|poi|a|in|da|metti|mettilo|mettila|segna|questo|quello|favore|anche|o|eh|perche|se|che|puoi|posso|io|ee|era|di|un|altra|volta|male|bene|giusta|sbagliata|grazie|meglio|no|non|gia|qui|ora|ho|ieri|oggi|nuova|la|una|tutto|tutti|tutte|le|i|due|\\^|@) )(?!(?:per|e|con|poi|a|in|da|metti|mettilo|mettila|segna|questo|quello|favore|anche|o|eh|perche|se|che|puoi|posso|io|ee|era|di|un|altra|volta|male|bene|giusta|sbagliata|grazie|meglio|no|non|gia|qui|ora|ho|ieri|oggi|nuova|la|una|tutto|tutti|tutte|le|i|due|\\^|@)$)[a-z][^ ]*(?: (?:(?:e|di|del|&) (?:la |il )?)?(?!(?:per|e|con|poi|a|in|da|metti|mettilo|mettila|segna|questo|quello|favore|anche|o|eh|perche|se|che|puoi|posso|io|ee|era|di|un|altra|volta|male|bene|giusta|sbagliata|grazie|meglio|no|non|gia|qui|ora|ho|ieri|oggi|nuova|la|una|tutto|tutti|tutte|le|i|due|\\^|@) )(?!(?:per|e|con|poi|a|in|da|metti|mettilo|mettila|segna|questo|quello|favore|anche|o|eh|perche|se|che|puoi|posso|io|ee|era|di|un|altra|volta|male|bene|giusta|sbagliata|grazie|meglio|no|non|gia|qui|ora|ho|ieri|oggi|nuova|la|una|tutto|tutti|tutte|le|i|due|\\^|@)$)[a-z][^ ]*(?= [,.]| $|$| (?:per|e|con|poi|a|in|da|metti|mettilo|mettila|segna|questo|quello|favore|anche|o|eh|perche|se|che|puoi|posso|io|ee|era|di|un|altra|volta|male|bene|giusta|sbagliata|grazie|meglio|no|non|gia|qui|ora|ho|ieri|oggi|nuova|la|una|tutto|tutti|tutte|le|i|due|\\^|@) )){0,2}))(?![^ ])",!0,!1)],s)
n=B.b("(?:per (?:questo|quello|questa|quella)|e metti(?:lo|la) li_|per favore)(?= |$)",!0,!1)
m=B.b("(?: |^)(?:e|anche|inoltre|poi|[.,]) ?>|>(?:e |anche |voglio |vorrei |puoi |crea|fai|per favore |nuova |una )",!0,!1)
l=B.b("(?<![^ ])(?:(?:(?:, |\\. |ah |oh |eh |ma |aspetta |beh |uh |ops )*)(?:no(?! (?:problem|grazie))|nono|macche|anzi|scusa(?:mi|te)?|pardon|volevo dire|voglio dire|intendevo|(?:mi )?(?:sono|ero) (?:sbagliat[oa]|confus[oa])|mi sbaglio|ho sbagliato|sbagliat[oa]|mi correggo|correggo|correzione|errore|che dico|ee sbagliat[oa]|era sbagliat[oa]|non ee (?:giusto|corretto|vero)|non ee cosi)(?: (?:no|scusa|scusami|anzi|volevo dire|intendevo|aspetta|, |ma|questo no|quello no))*)(?![^ ])",!0,!1)
k=B.b("(?<![^ ])(?:(?:aspetta|aspetti|un attimo|un momento|un secondo|attimo|vediamo|allora|dunque|cioe|fammi (?:vedere|pensare)|in realta|veramente|ops|a dire il vero)(?: (?:,|aspetta|eh|vediamo|allora))*)(?![^ ])",!0,!1)
j=B.b("(?<![^ ])(?:(?:, )?(?:no (?:, )?(?=non ))?(?:non(?: (?:era|erano|ee|sono|ero|ee stat[oa]))?|no)(?: (?:da|dal|dallo|dalla|dai|dagli|dalle|a|ad|al|allo|alla|ai|agli|alle|in|nel|nello|nella|nei|negli|nelle|il|lo|la|l|i|gli|le|un|uno|una))* ([a-z][^ ]*)(?: (?:,|ma|bensi|era|erano|ee|da|dal|dallo|dalla|dai|dagli|dalle|a|ad|al|allo|alla|ai|agli|alle|in|nel|nello|nella|nei|negli|nelle|il|lo|la|l|i|gli|le|un|uno|una))*)(?![^ ])",!0,!1)
i=y.N
h=B.aG(["contanti","paypal","pay pal","conto corrente","conto risparmio","conto risparmi","conto di risparmio","conto deposito","carta di credito","conto in banca"],i)
g=B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:da|dal|dalla|dall'|con|con la|col|tramite|via|su|sul|sulla)\\s*(?:il\\s+|la\\s+|mio\\s+|mia\\s+)?(paypal|revolut|satispay|postepay|hype|n26|intesa|unicredit|fineco|bper|bnl|mediolanum|isybank|buddybank|widiba|illimity|bancoposta|wise|bunq|klarna|apple pay|google pay|nexi|libretto|salvadanaio|portafoglio|(?:conto|carta)\\s+(?!di|del|da|e|a|in|con|per|corrente)[a-z\xe0\xe8\xe9\xec\xf2\xf9]{3,})(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])",!1,!1)
f=$.dST()
e=$.dSX()
d=B.b("(?<![a-z])(?:\\$?\\d+ (?:da|dal|dallo|dalla|dai|dagli|dalle) (?:mi[oa] |miei |un |una )*(?:madre|padre|mamma|papa_|babbo|nonna|nonno|nonni|genitori|zia|zio|zii|sorella|fratello|moglie|marito|fidanzato|fidanzata|suocera|suocero|suoceri|figlio|figlia|cugina|cugino|capo|amico|amica|vicino|vicina|collega|cliente|inquilino|coinquilino|coinquilina|agenzia delle entrate|datore|azienda)|(?:da|dal|dallo|dalla|dai|dagli|dalle) (?:mi[oa] |miei )*(?:madre|padre|mamma|papa_|babbo|nonna|nonno|nonni|genitori|zia|zio|zii|sorella|fratello|moglie|marito|fidanzato|fidanzata|suocera|suocero|suoceri|figlio|figlia|cugina|cugino|capo|amico|amica|vicino|vicina|collega|cliente|inquilino|coinquilino|coinquilina|agenzia delle entrate|datore|azienda) \\$?\\d+)(?![a-z])",!0,!1)
a0=B.b("(?<![a-z])(?:mi (?:ha |hanno )(?:pagat[oi]|accreditat[oi]|versat[oi])|mi pagano|(?:mi )?(?:ee|sono) (?:arrivat|entrat)[oi]|incassat[oi])(?![a-z])",!0,!1)
a1=B.b("(?<![a-z])(?:(?:stavo per|volevo) (?:comprare|spendere|pagare|prendere)|non ho (?:comprato|speso|pagato|preso)|quasi compravo|invece di pagare|al posto di pagare|(?:prima|normalmente|di solito) (?:costava|costa|costavano|viene)|scontat[oaie] da|costavano|costava|avrei (?:speso|pagato))(?![a-z])",!0,!1)
a2=B.b("(?<![a-z])manc(?:ia|e)(?![a-z])",!0,!1)
a3=$.d0L()
a4=B.b("(?<![a-z])(?:prelevat[oi]|prelev[aoi]|prelevare|preleviamo|prelievo|ritirat[oi]|ritir[aoi]|ritirare|bancomat|sportello|pres[oi](?= .*(?:al|dal) @)|(?:al|dal) @)(?![a-z@])",!0,!1)
a5=B.b("(?<![a-z])(?:versat[oi]|vers[aoi]|versare|versamento|depositat[oi]|deposit[ai]|depositare)(?![a-z])",!0,!1)
a6=B.b("(?<![a-z])(?:ricaricat[oa]|ricaric[aoi]|ricaricare|riempit[oa])(?![a-z])",!0,!1)
a7=B.b("(?<![a-z])(?:spost[aoi]|spostat[oi]|spostare|spostiamo|pass[aoi]|passat[oi]|passare|trasferisc[oi]|trasferit[oi]|trasferire|trasferimento|giroconto|bonifico|bonificat[oi]|mand[aoi]|mandat[oi]|mandare|invi[ao]|inviat[oi]|inviare|mett[io]|mess[oi]|mettere|vers[aoi]|versat[oi]|versare|port[ao]|portat[oi]|tolt[oi]|togli|tolgo|togliere|prelevat[oi]|preleva|pres[oi]|prendi|prendo|risparmiat[oi]|accantonat[oi]|accantona|investit[oi]|investi|andat[oi]|vanno|va|aggiungi|aggiunt[oi]|ritirat[oi])(?![a-z])",!0,!1)
a8=B.b("(?<![a-z])(?:risparmiat[oi]|risparmi[ao]|risparmiare|accantonat[oi]|accanton[ao]|accantonare|mess[oi] (?:da parte|via)|mett[io] (?:da parte|via)|\\$?\\d+ (?:da parte|via))(?![a-z])",!0,!1)
a9=B.b("(?:^| )(?:altr[iea](?= \\$?\\d)|un (?:altra|altro) volta|un altra volta|di nuovo|la stessa cosa|lo stesso|idem|uguale (?:il|ieri|\\^))(?= |$)",!0,!1)
b0=B.b("(?:^| )(?:(?:i|le) (?:due|tre|quattro|2|3|4)|entramb[ie]|tutt[oaie](?: quanto| quanti)?)(?: (?:erano|era|sono|ee|stat[oaie]|ho|pagat[oaie]|cose|cosa|in|con|col|per|di|da))* [\\^@%](?= |$)",!0,!1)
b1=B.b("^(?:(?:e|ma|pero|che|ah|senti|allora|eh) )*(?:(?:questo|questa|questi|queste|quello|quella|quelli|quelle) (?:l |lo |la |li |le )?(?:era|erano|ee|sono|ee stat[oaie]|sono stat[oaie]|ho pagat[oaie]|pagat[oaie]|va|vanno|mettil[oaie]|in) |(?:era|erano|ee|sono) (?:\\^|@|%|in @|con @|un regalo|un entrata|una spesa(?! ))|(?:erano|sono) \\$?\\d+ $|(?:le|i) (?:due|tre|quattro|2|3|4) (?:\\^|@|erano|sono|in|con|di|da|sbagliat|a meta)|entramb[ie] |tutt[oaie] (?:\\^|@|erano|era|sono|in @|con @) |(?:cancella|cancellare|cancellal[oaie]|elimina|eliminare|eliminal[oaie]|togli|togliere|toglil[oaie]|leva|leval[oaie]|rimuovi|rimuovil[oaie]|annulla|annullal[oaie]|dimentica|dimenticati|scordati|lascia perdere|scarta|scartal[oaie]|butta via|lascia solo|tieni solo) |(?:cambia|cambial[oaie]|correggi|correggil[oaie]|mettil[oaie]|segnal[oaie] (?:in|con|come|su)|spostal[oaie] (?:a|in|su)|passal[oaie] a|lascial[oaie] (?:a|in|su)|fai che|facciamo che) |(?:pagat[oaie] |divis[oaie] |dividi |dividilo |da dividere |lo dividiamo |la dividiamo |l abbiamo (?:pagat[oa]|divis[oa]) |facciamo )?(?:a meta|alla romana)|(?:divis[oaie]|dividi|dividil[oa]|da dividere|lo dividiamo|la dividiamo|dividiamo|condivis[oaie]) (?:per|in|tra|fra|con)|(?:tra|fra) \\d+ (?:[,.]|$|persone)|(?:solo )?(?:la )?meta |\\d+ (?:in )?(?:piu|meno) $|(?:piu|meno) \\d+ $|(?:di |da |in )(?:questo|questi|quello|quelli|queste|quelle|cui|qui|li_) |\\$?\\d+ (?:di (?:questi|quelli|questo|quello|cui)|erano (?:di|per)|sono (?:di|per)|era per)|(?:il|la|l|lo|quell[oa]) (?:prim[oa]|second[oa]|terz[oa]|ultim[oa]|altr[oa]) (?:era|erano|ee|sono|in|con|\\^|@))",!0,!1)
b2=B.c([],y.s)
for(b3=["cancella","elimina","togli","leva","rimuovi","annulla","scarta","metti","segna","cambia","sposta"],b4=b3.length,b5=0;b5<b4;++b5){b6=b3[b5]
for(b7=["lo","la","li","le"],b8=b7.length,b9=0;b9<b8;++b9)b2.push(b6+b7[b9])}b2=D.c.a8(b2," ")
b2=E.dC(B.B("di|del|dello|della|dei|degli|delle da|dal|dallo|dalla|dai|dagli|dalle a|ad|al|allo|alla|ai|agli|alle in|nel|nello|nella|nei|negli|nelle su|sul|sullo|sulla|sui|sugli|sulle per "+b2+" cancella elimina togli leva rimuovi annulla dimentica cambia correggi metti lascia tieni con il lo la l i gli le un una e ed poi come ma pero meno tranne eccetto salvo entrambi entrambe dividiamo diviso divisa dividi dividilo condiviso pagato pagata abbiamo si non che questo quello questa quella ho ha abbiamo hanno se due quasi solo mi ci ti tutto tutti","|"," "))
b3=B.b("^(?:(?:e|ma|beh|allora|anche|eh|ah|ok|okay|va bene|senti|si_|per favore|puoi|potresti|che|mi|scusa|pero) )+(?=.)|^meglio (?=(?:metter|spostar|segnar)l)",!0,!1)
b4=B.b("(?:^| )(?:(?:le|i) (?:due|tre|quattro|2|3|4)(?: cose| spese)?(?! (?:prim|ultim))|entramb[ie](?: le cose| le spese| i movimenti)?|tutt[oaie](?: (?:le spese|i movimenti|le cose|quant[oi]|questo|quello|le altre|gli altri))?)(?= |$)",!0,!1)
b7=B.b("(?:^| )(?:cancella(?:re|l[oaie])?|canc|elimina(?:re|l[oaie])?|togli(?:ere|l[oaie])?|leva(?:re|l[oaie])?|rimuovi(?:l[oaie])?|rimuovere|annulla(?:re|l[oaie])?|dimentica(?:l[oaie]|ti)?(?: di)?|scordat(?:i|el[oaie])(?: di)?|scarta(?:l[oaie])?|fuori|butta(?:l[oaie])? via|via|lascia(?:l[oaie])? perdere|non (?:lo |la |li |le )?(?:segnare|segnarl[oaie]|contare|contarl[oaie]|mettere|metterl[oaie]|aggiungere|aggiungerl[oaie]|registrare|registrarl[oaie]|conta|contano)|non (?:lo|la) voglio|(?:l |lo |la )?(?:ho|avevo) gia (?:segnat[oaie]|mess[oaie]|inserit[oaie]|registrat[oaie])|(?:c )?(?:ee|era) gia)(?= |$)",!0,!1)
b8=B.b("^(?:no )?(?:annulla(?: l ultima modifica| la modifica)?|torna indietro|indietro|ripristina(?:l[oaie])?|recupera(?:l[oaie])?|com era(?: prima)?|come prima|lascial[oaie] com era(?: prima)?|rimettil[oaie](?: com era)?|non (?:lo |la )?(?:cancellare|toglier|eliminar|togliere|eliminare|cancellarl[oaie]|toglierl[oaie]|eliminarl[oaie]))$",!0,!1)
c0=B.b("^(?:ricomincia(?:mo)?(?: da capo| da zero)?|da capo|da zero|(?:cancella|elimina|togli|annulla|leva|rimuovi|dimentica)(?:l[oaie])? (?:tutto|tutti|tutte|tutta la lista|la lista)|lascia perdere tutto)$",!0,!1)
c1=y.i
c2=B.D(y.g,c1)
for(i=B.bp(["prim[oaie]",F.rG,"second[oa]",F.rH,"terz[oa]",F.rI,"quart[oa]",F.rJ,"ultim[oa]",F.rK,"precedente|penultim[oa]|altr[oa]|di prima",F.l_,"in mezzo|di mezzo|al centro|centrale",F.rL,"piu (?:car[oa]|costos[oa]|grande|alt[oa]|grosso)",F.rM,"piu (?:economic[oa]|piccol[oa]|bass[oa])|men[oa] (?:car[oa]|costos[oa])",F.rN],i,c1),i=new B.cM(i,B.F(i).i("cM<1,2>")).gH(0);i.k();){c3=i.d
c2.p(0,B.b("(?:^| )(?:il|la|lo|l|al|alla|del|della|dell|dal|quell[oa])(?: (?:spesa|movimento|importo|voce|cosa))? (?:"+c3.a+")(?: (?:spesa|movimento|cosa|voce|importo|che ho detto))?(?= |$)",!0,!1),c3.b)}return new A.a8l(new E.Gw(c4,c5,c6,c7,c8),c9,d0,d1,x,w,v,u,t,r,q,p,o,s,n,m,l,k,j,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b7,b8,c0,c2,B.b("(?:^| )(?:quell[oa]|il|la|lo|le|i) (?:da|di|dei|delle) (\\$?\\d+)(?= |$)",!0,!1),B.b("(?:^| )ref (?:(?:in realta|veramente|anche|solo|lo|la|l|li|le|mi|no|non|!) )*(?:era|erano|ee|sono|stat[oaie]|costat[oaie]|costava|costa|pagat[oaie]|ho pagat[oaie]|venut[oaie]|va|vanno|viene|a \\d|a \\$|per \\d|da \\d|dovrebbe)(?= |$)|^(?:cambia|correggi|metti|sposta|passa|fai|segna|modifica) ",!0,!1),B.b("(?: |^)(?:tranne|eccetto|salvo|a parte|meno|escluso|esclusa|ma non)(?: (?:il|lo|la|l|i|gli|le|un|uno|una|di|del|dello|della|dei|degli|delle|da|dal|dallo|dalla|dai|dagli|dalle|quell[oa]))* ([a-z].+)$",!0,!1),B.b("^(?:lascia|lasciami|tieni|tienimi|conserva|segna) (?:solo|soltanto|solamente)|^(?:solo|soltanto|solamente) ",!0,!1),B.b("^(?:e )?(?:ref ?)+(?:era |erano |ee |va )?(?:anche|pure|lo stesso|uguale|idem|neanche)$|^(?:anche|pure|idem) (?:ref ?)+$",!0,!1),B.b("^(?:(?:questo|questa|questi|queste|quello|quella|quelli|quelle) (?!(?:di )?\\^ \\$?\\d)|(?:era|erano|ee|sono|ee stat[oaie]|sono stat[oaie]|costava|ee costat[oaie]|sarebbe)(?= )|(?:(?:metti|metter|cambia|cambiar|correggi|sposta|spostar|passa|segna|segnar|lascia|alza|abbassa|porta|marca)l[oaie]|cambia|correggi|fai che sia|fallo|falla|facciamo che|(?:ho pagato |pagato )?(?:solo )?(?:la )?mia parte|l ho pagat[oa]|li ho pagati|le ho pagate|l ho comprat[oa]|l ho pres[oa])(?= )|(?:pagat[oaie]|ho pagato|abbiamo pagato) (?:(?:in|con|col|da|su|sul) @|\\^))",!0,!1),B.b("(?<![^ ])(?:(?:questo|questa|questi|queste|quello|quella|quelli|quelle)|(?:metti|metter|cambia|cambiar|correggi|sposta|spostar|passa|segna|segnar|lascia|alza|abbassa|porta|marca)l[oaie]|cambia|correggi|fallo|falla)(?![^ ])",!0,!1),B.b("^(?:(?:ee|era|questo|fallo|no) )*(?:al contrario|il contrario|viceversa|nell altra direzione|nel altra direzione|dall altra parte|dal altra parte)$",!0,!1),B.b("(?:^| )(?:(?:divi[ds]\\w*|condivi\\w+|pagat[oaie]|spartit[oaie]|siamo|eravamo)(?: \\S+){0,3}? (?:per|in|tra|fra)(?: noi| i)? (\\d+)|divis[oaie] (\\d+)|(?:tra|fra)(?: noi| i)? (\\d+)|^in (\\d+)$|a meta|alla romana|(?:solo )?(?:la )?meta|(?:divis[oaie]|dividi\\w*|condivis[oaie]))(?= |$)",!0,!1),B.b("(?:(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:no|scusa|scusate|aspetta|un\\s+attimo)[\\s,]+)*(?:(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:(?:no|aspetta|scusa|secondo|stando|guardo|guardando|ho\\s+guardato|vedo|controllo|controllando|ho\\s+controllato|ho\\s+visto|leggo|a\\s+vedere|come\\s+dice)[\\s,]+)*(?:(?:il|lo|la|l'|sul|sullo|sulla|sull'|nel|nello|nella|nell'|dal|dallo|dalla|dall'|al|allo|alla|all'|mio|mia)\\s*)+(?:totale\\s+(?:del|dello|della)\\s*)?(?:app|applicazione|scontrino|ricevuta|fattura|bolletta|biglietto|conto|estratto\\s+conto|banca|sito|pagina|pos|cassier[ae]|cassa|cameriere|tassista|tassametro|macchinetta|pompa|distributore|colonnina|telefono|cellulare|foglietto|etichetta|cartellino|notifica|mail)(?!\\s+(?:a|al|alla|di|del|della|dello|dell'|per|con)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9]))(?:\\s+(?:faceva|fa|voleva|vuole|dice(?:va)?(?:\\s+che)?|segna(?:va)?|riporta(?:va)?|indica(?:va)?|mostra(?:va)?|(?:mi\\s+)?ha\\s+(?:detto|preso|segnato|battuto|chiesto|fatto\\s+pagare|addebitato)|mi\\s+(?:dice|segna)|(?:c'\xe8|c'era|ci\\s+sono|sta|stava|trovo|leggo|vedo|risulta(?:no|va)?)(?:\\s+scritto)?))?(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:me\\s+(?:lo|la|li|le)|mi|ci|ce\\s+(?:lo|la|li|le))\\s+(?:hanno|ha)\\s+(?:pres[oaie]|fatt[oaie]\\s+pagare|chiest[oaie]|mess[oaie]|addebitat[oaie]|scalat[oaie]|spennat[oaie]|spillat[oaie])(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:alla\\s+fine\\s+(?:mi\\s+)?|mi\\s+)(?:\xe8|sono)\\s+(?:venut|costat|uscit)[oaie](?:\\s+a\\s+costare)?(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:mi\\s+)?(?:sono|ero)\\s+(?:sbagliat[oa]|confus[oa]|incasinat[oa])(?:\\s+(?:di|con|su)\\s*(?:il\\s+|la\\s+|l')?(?:numero|importo|prezzo|cifra))?(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:ho\\s+)?(?:sbagliato|errore\\s+mio|colpa\\s+mia|errore)(?:\\s+(?:il\\s+)?(?:numero|importo|prezzo|cifra))?(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:lo\\s+)?(?:ricordavo|avevo\\s+(?:in\\s+mente|detto|capito|letto|visto)|ho\\s+(?:detto|capito|letto|visto|messo|scritto))\\s+male(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:non\\s+)?(?:mi\\s+|me\\s+lo\\s+|lo\\s+)?ricordavo\\s+bene(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:pensavo|credevo)\\s+(?:di\\s+)?(?:meno|pi\xf9)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:pensavo|credevo|ero\\s+convint[oa]|ricordavo)\\s+(?:che\\s+)?(?:fosse(?:ro)?|era(?:no)?|costasse(?:ro)?|di\\s+aver\\s+(?:speso|pagato))(?:\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?)?(?:[\\s,]+(?:e\\s+)?(?:ma|per\xf2|invece)(?:\\s+invece)?)?(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:l'ho|ho|li\\s+ho)\\s+(?:appena\\s+)?(?:controllato|ricontrollato|verificato|guardato(?:\\s+(?:bene|meglio))?)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:ora|adesso)\\s+(?:che\\s+)?(?:ci\\s+penso|lo\\s+vedo|guardo|controllo|vedo)(?:\\s+bene)?(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:a\\s+)?(?:pensarci|guardar(?:e|ci)|vedere)\\s+(?:bene|meglio)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:in\\s+realt\xe0|a\\s+dire\\s+il\\s+vero|per\\s+la\\s+precisione|precisamente|esattamente|per\\s+essere\\s+(?:precis|esatt)[oaie]|risulta(?:no)?(?:\\s+che)?|(?:hanno|\xe8|ha)\\s+(?:alzato|aumentato|abbassato)\\s+(?:il\\s+prezzo|i\\s+prezzi)|(?:il\\s+)?prezzo\\s+(?:\xe8|era)\\s+(?:salito|aumentato|sceso)(?:\\s+a)?|(?:ora|adesso)\\s+costa(?:no)?|ops|oddio|uffa|accidenti|alla\\s+fine|piuttosto|quasi|(?:il\\s+)?prezzo(?:\\s+(?:finale|giusto|vero|esatto))?\\s+(?:\xe8|era|sono)(?:\\s+stato)?|quello\\s+giusto\\s+\xe8|saranno\\s+stat[ie]|sar\xe0\\s+stat[oa]|[a-z\xe0-\xff]+\\s+mi\\s+ha\\s+(?:addebitato|chiesto|fatto\\s+pagare)|(?:ho\\s+visto|vedo)\\s+(?:ora|adesso)|(?:controllo|guardo|verifico)(?:\\s+(?:un\\s+attimo|un\\s+momento|subito|meglio))?|con\\s+(?:la\\s+tassa(?:\\s+di\\s+soggiorno)?|le\\s+tasse|il\\s+coperto|la\\s+commissione|il\\s+servizio)|tond[oaie]|[a-z\xe0-\xff]+\\s+dice\\s+(?:che|di)|secondo\\s+[a-z\xe0-\xff]+)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9]))",!1,!1),B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:pago|pagat[oaie]|dat[oaie]|banconota|prelevat[oaie]|prelievo|ritirat[oaie]|invece\\s+(?:di|che)|al\\s+posto|prima|resto|restitu[a-z\xec]+|ridat[oaie]|rimborsat[oaie]|rimborso|mancia|meno|pi\xf9|sconto|scontat[oaie]|ogni|a\\s+testa|ciascuno|persone|minuti|ore|giorni|versat[oaie]|incassat[oaie]|stipendio|bonifico|alle|limite|saldo|punti)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|%",!1,!1),B.b("^\\W*(?:(?:no|ah|ma|per\xf2|aspetta|quella|quello|la\\s+mancia|la\\s+consegna)[\\s,]+)*(?:(?:gi\xe0|c'|ci|erano|era|\xe8|sono)\\s*)+(?:compres|inclus)[oaie](?:\\s+gi\xe0)?\\W*$",!1,!1),$.dSV(),B.b("(?:^| )(?:scambia|inverti|cambia) (?:(?:i|gli) (?:due )?)?(?:prezzi|importi)(?= |$)|^(?:sono |i prezzi sono |gli importi sono )(?:al contrario|invertiti)$",!0,!1),B.b("^(?:e )?(?:(?:un|ancora un) altr[oa]|ancora un[oa]?|un altra volta) (?:da|a|per|di) \\$?\\d+$",!0,!1),B.b("^(?:(?:e|lo|la|metti|segna|aggiungi|fai) )*(?:un altra volta|di nuovo|lo stesso|la stessa cosa(?: di nuovo)?|ancora un[oa]?|2 volte|due volte|un altr[oa](?: uguale)?|idem|ripeti(?:l[oa])?|raddoppial[oa]|ancora)(?: \\^)?$",!0,!1),B.b("\\d (?:(?:in )?piu|extra|di mancia|in aggiunta)(?= |$)|(?:^| )(?:piu|aggiungi(?:ci)?|somma(?:ci)?|mettici|metti) (?:altri |ancora )?\\$?\\d+(?! (?:in |con |invece|al posto))(?= (?:in piu|di mancia|euro)|$)|mancia (?:di |da )?\\$?\\d+",!0,!1),B.b("\\d (?:(?:in )?meno|di sconto|scontati)(?= |$)|(?:^| )(?:meno|sottrai|togli(?:ci)?|leva(?:ci)?|scala) (?:altri )?\\$?\\d+|(?:sconto|buono|coupon|ribasso) (?:di |da )?\\$?\\d+",!0,!1),B.b("^[^\\d$]*\\$?\\d+ (?:e |, )?(?:no|non|invece di|al posto di|anziche) ",!0,!1),B.b("(?:^| )(?:no|non|invece di|al posto di|da) (?:sono |erano |ee |era )?\\$?\\d+(?: ma| bensi)?|\\d (?:a|ma) \\$?\\d+",!0,!1),B.b("(?:^| )(?:esatti|precisi|esattamente|in totale|in tutto|meglio|metti|facciamo|dovrebbero? essere|dovevano essere)(?= |$)",!0,!1),B.b("^(?:di|da|in) (?:(?:questo|questa|questi|queste|quello|quella|quelli|quelle)|cui|qui|li_|quest importo)(?: |$)|^(?:inclus[oaie]|compres[oaie]|di cui) |^\\$?\\d+ (?:di (?:questi|quelli|questo|quello|cui)|(?:erano|sono|era) (?:di|per|del|della|dei))(?= )",!0,!1),B.b("(?:^| )(?:un entrata|entrata|un rimborso|un accredito|me li hanno dati|me l hanno dato)(?= |$)",!0,!1),B.b("(?:^| )(?:una spesa|un uscita)(?= |$)",!0,!1),B.b("(?:^| )(?:arrotonda(?:l[oa])?|arrotondat[oa])(?= |$)",!0,!1),B.b("^(?:(?:(?:metti|metter|cambia|cambiar|correggi|sposta|spostar|passa|segna|segnar|lascia|alza|abbassa|porta|marca)l[oaie]|metti|segnal[oaie]|segna|cambial[oaie]|cambia|passal[oaie]|spostal[oaie]|sposta|va|vanno|ee|sono|questo|quello|questa|quella|era|dovrebbe|essere|andare|conta|meglio|lo|la) )*(?:in|nel|nello|nella|nei|negli|nelle|a|ad|al|allo|alla|ai|agli|alle|da|dal|dallo|dalla|dai|dagli|dalle|come|sotto|dentro|per)(?= )",!0,!1),B.b("^(?:(?:chiamal[oa]|si chiama|che si chiami|chiamata|ee|sarebbe|meglio|con il nome|di nome|per|metti) )*((?:[a-z][^ ]+)(?: (?:e |di |del )?[a-z][^ ]+)?)$",!0,!1),E.dC("sbagliato sbagliata errore corretto corretta giusto giusta cambia cambialo cambiala correggi correggilo mettilo mettila mettili mettile segnalo segnala passalo passala spostalo spostala lascialo lasciala lascia metti passa sposta fallo falla alzalo abbassalo portalo categoria spesa movimento voce lista essere dovrebbe volta volte meta tra fra diviso divisa dividiamo dividi dividilo dividila dividere romana condiviso abbiamo sconto buono coupon mancia incluso inclusa compreso compresa iva esatti precisi arrotonda arrotondalo entrata aggiungi aggiungici somma sottrai togli toglici perfetto benissimo ottimo pronto figo divertente fame sete caldo freddo pioggia bellissimo attenzione problema momento sicuro dubbio colpa scherzo verita abbastanza pieno piena sbaglio confuso confusa carissimo buonissimo buonissima carta avevamo accordo ricordo sapevo sembra scontrino importo meglio chiamalo chiamala chiama ripeti raddoppia raddoppialo parte vediamo contiamo totale metterlo metterla metterli spostarlo cambiarlo restanti resto bonta invece anziche posto\n"),B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9])(?:e|ed|o|di|del|dello|della|dei|degli|delle|da|dal|dallo|dalla|dai|dagli|dalle|a|ad|al|allo|alla|ai|agli|alle|in|nel|nello|nella|nei|negli|nelle|su|sul|sullo|sulla|sui|sugli|sulle|il|lo|la|l|i|gli|le|un|uno|una|col|con|per|tra|fra|che|ogni|tutti|tutte|pi\xf9|meno|eh|ehm|em|mmm|no|scusa|anzi|cio\xe8|dico|aspetta|ma|per\xf2|poi|dopo|anche|inoltre|ho|abbiamo|mi|era|erano|\xe8|sono|speso|pagato|comprato|preso|cancella|elimina|togli|cambia|correggi|metti|mettilo|crea|aggiungi|nuova|nuovo|categoria|chiamata|quasi|circa|restituito|nota|questa|questo|hanno|ha|ci|gli|di questi|di quelli|di cui|dell'|all'|dall'|nell'|l'|un'|d')[\\s.,!?\u2026]*$",!1,!1),B.b("(?:^| )(?:unisci(?:l[oaie])?|mett[ie](?:re)? tutt[oaie] insieme|metti(?:l[oaie])? insieme|in una sola|in un solo|raggruppa(?:l[oaie])?|accorpa(?:l[oaie])?|somma(?:l[ie]| tutto))(?= |$)",!0,!1),B.b("^(?:no )?(?:lascial[oaie](?: li_| stare)?|meglio di no|meglio no|non (?:lo |la )?(?:cancellare|togliere|eliminare|cancellarl[oaie]|toglierl[oaie]|eliminarl[oaie])|tienil[oaie])$",!0,!1),B.b("^\\W*(?:(?:e|di|del|dello|della|dei|degli|delle|da|dal|dallo|dalla|dai|dagli|dalle|a|ad|al|allo|alla|ai|agli|alle|in|nel|nello|nella|nei|negli|nelle|su|sul|sullo|sulla|sui|sugli|sulle|col|con|per|scorso|scorsa|fino|che)\\s|(?:all|dall|dell|nell|sull)')",!1,!1),B.b("^\\W*(?:(?:eh|ehm|em|allora|e|questo|quello|erano|era|sono|\xe8|per|circa|credo|che|costato|costava|costa|venuto|fa|fanno|come|ho|pagato|speso|stati)\\W+)*(?:\u20ac\\s*)?\\d+(?:[.,\\s]\\d{1,2})?\\s*(?:\u20ac|euro)?(?:\\s*(?:e\\s+)?\\d{1,2}(?:\\s*centesimi)?)?(?:\\W+(?:credo|per favore|pi\xf9 o meno|circa))*\\W*$",!1,!1),B.b("^\\W*(?:(?:alle|verso le|dalle|fino alle|sulle|dopo le|prima delle|per le)\\s+(?:\\d{1,2}(?:[:.]\\d\\d)?|due|tre|quattro|cinque|sei|sette|otto|nove|dieci|undici|dodici)|all'una)(?:\\s+e\\s+(?:mezza|mezzo|un quarto|\\d\\d))?(?:\\s+(?:(?:di|del)\\s+(?:mattina|mattino|pomeriggio|sera|notte)|con\\s+\\S+|(?:in|da|dal|al|a)\\s+\\S+(?:\\s+\\S+)?))?\\W*$",!1,!1),B.b("^\\W*(?:(?:e|ma)\\s+)?la\\s+prossima(?:\\s+volta)?(?![a-z\xe0-\xff])(?!\\s+(?:semana|settimana|mes)).*$|^\\W*(?:(?:aspetta|un|attimo|momento|secondo|vediamo|eh+|ehm+|em+|mm+|hm+|ah|oh|beh|allora|dunque|fammi|vedere|pensare|guardo|controllo|quanto (?:era|costava|ho speso|\xe8 costato)|cos'altro|che altro|com'era|ok|okay|va bene|grazie|basta cos\xec|\xe8 tutto|tutto qui|nient'altro|ecco)\\W*)+$|^\\W*(?:(?:s\xec|no|ehi|oh|dai|ok|amore|tesoro|mamma|pap\xe0)\\W+)*(?:arrivo(?: subito)?|sto arrivando|(?:adesso |ora )?ti (?:chiamo|richiamo)(?: (?:dopo|pi\xf9 tardi|io))?|amore|tesoro|che dici|cosa dici|non ti sento|mi senti)\\W*$|^\\W*(?:(?:al|alla|in)\\s+)?(?:il\\s+|la\\s+|l')?(?:binario|pompa|porta|uscita|fila|posto|camera|stanza|corsia|cassa|sala|gate|interno)\\s+(?:numero\\s+)?\\d{1,3}(?:\\W+(?:per favore|grazie))?\\W*$|^\\W*(?:(?:al|in)\\s+)?(?:il\\s+)?(?:tavolo|piano)\\s+(?:numero\\s+)?\\d{1,2}(?:\\W+(?:per favore|grazie))?\\W*$|^[^\\d]*(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9])(?:ha|hanno|ho|compie|compiono|compio)\\s+\\d{1,2}\\s+anni\\W*$|^[^\\d]*(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9])(?:parte|partono|arriva|arrivano|inizia|comincia|apre|aprono|chiude|chiudono|ci vediamo)\\s+(?:alle?|all'|tra|fra)\\s*\\d{1,2}(?:[:.]\\d\\d)?(?:\\s+(?:minuti|ore|e mezza|e un quarto))?\\W*$|^[^\\d]*(?:ti|vi|la)\\s+(?:chiamo|richiamo)\\s+(?:tra|fra)\\s+\\d{1,2}\\s+minuti\\W*$|^[^\\d]*(?:batteria|telefono|cellulare)\\s+(?:\xe8\\s+)?al\\s+\\d{1,2}\\s*(?:%|per\\s*cento)\\W*$|^\\W*(?:(?:fuori|oggi)\\s+)?(?:ci sono|fanno|fa)\\s+\\d{1,2}\\s+gradi(?:\\s+[a-z]+)?\\W*$",!1,!1),B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:restituito|ridato|ridati|dato|dati|pagato|pagati|incassato|speso|spesi|prestato|donato|guadagnato|vinto|perso)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9]).*\\d|[\u20ac$]\\s*\\d|\\d\\s*\u20ac|(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:euro|centesimi)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|^\\W*(?:e|anche|inoltre)\\s+(?:(?:per|di|da|in|il|la|un|una|i|le)\\s+|(?:l|un)')*[a-z\xe0\xe8\xe9\xec\xf2\xf9]{4,}\\s+\\d[\\d.,]*\\W*$",!1,!1),B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:(?:il|dal|al)\\s+(?:giorno\\s+)?|giorno\\s+|l')\\d{1,2}\\W*$",!1,!1))},
a8l:function a8l(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8){var _=this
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
_.fy=x
_.go=a0
_.id=a1
_.k1=a2
_.k2=a3
_.k3=a4
_.k4=a5
_.p1=a6
_.p2=a7
_.p3=a8
_.p4=a9
_.R8=b0
_.RG=b1
_.x1=b2
_.x2=b3
_.xr=b4
_.y1=b5
_.aj=b6
_.aP=b7
_.I=b8
_.ac=b9
_.ae=c0
_.au=c1
_.ag=c2
_.aq=c3
_.aH=c4
_.aY=c5
_.bb=c6
_.aJ=c7
_.aX=c8
_.cM=c9
_.cR=d0
_.d1=d1
_.cS=d2
_.bl=d3
_.aZ=d4
_.cK=d5
_.d2=d6
_.d9=d7
_.b1=d8
_.dK=d9
_.ez=e0
_.dw=e1
_.dl=e2
_.P=e3
_.eO=e4
_.K=e5
_.a9=e6
_.X=e7
_.bg=e8
_.bp=e9
_.cC=f0
_.cw=f1
_.h4=f2
_.f4=f3
_.eG=f4
_.eA=f5
_.ef=f6
_.fc=f7
_.fo=f8},
aNM:function aNM(){},
aNN:function aNN(){},
aNO:function aNO(){},
aNX:function aNX(){},
aNY:function aNY(){},
aNZ:function aNZ(){},
aO_:function aO_(){},
aO0:function aO0(){},
aO1:function aO1(){},
aO2:function aO2(){},
aO3:function aO3(){},
aNP:function aNP(){},
aNQ:function aNQ(){},
aNR:function aNR(){},
aNS:function aNS(){},
aNT:function aNT(){},
aNU:function aNU(){},
aNV:function aNV(){},
aNW:function aNW(){},
cK(d){return B.b(d,!1,!1)},
cV5(d){var x=B.aZ(d,null)
return x==null?D.c.bJ(C.cHg,d.toLowerCase()):x},
k4(d){var x=B.b("[\u20ac$]",!0,!1),w=B.B(d,x,"")
if(D.b.j(w,",")){x=B.B(w,".","")
x=B.B(x,",",".")}else{x=B.b("\\.(?=\\d{3}(?!\\d))",!0,!1)
x=B.B(w,x,"")}return B.cC(x)},
avj(d,e,f,g){var x,w=A.k4(e)-A.k4(f)
if(w>0){x=D.h.ao(w,2)
x=B.B(x,".",",")+" euro"+g}else{x=d.h(0,0)
x.toString}return x},
e8t(d){var x=$.A4()
return x.z.h(0,x.fW(d))!=null},
cBG:function cBG(){},
cBH:function cBH(){},
cBI:function cBI(){},
cBT:function cBT(){},
cC3:function cC3(){},
cCe:function cCe(){},
cCp:function cCp(){},
cCA:function cCA(){},
cCI:function cCI(){},
cCJ:function cCJ(){},
cCK:function cCK(){},
cBJ:function cBJ(){},
cBK:function cBK(){},
cBL:function cBL(){},
cBM:function cBM(){},
cBN:function cBN(){},
cBO:function cBO(){},
cBP:function cBP(){},
cBQ:function cBQ(){},
cBR:function cBR(){},
cBS:function cBS(){},
cBU:function cBU(){},
cBV:function cBV(){},
cBW:function cBW(){},
cBX:function cBX(){},
cBY:function cBY(){},
cBZ:function cBZ(){},
cC_:function cC_(){},
cC0:function cC0(){},
cC1:function cC1(){},
cC2:function cC2(){},
cC4:function cC4(){},
cC5:function cC5(){},
cC6:function cC6(){},
cC7:function cC7(){},
cC8:function cC8(){},
cC9:function cC9(){},
cCa:function cCa(){},
cCb:function cCb(){},
cCc:function cCc(){},
cCd:function cCd(){},
cCf:function cCf(){},
cCg:function cCg(){},
cCh:function cCh(){},
cCi:function cCi(){},
cCj:function cCj(){},
cCk:function cCk(){},
cCl:function cCl(){},
cCm:function cCm(){},
cCn:function cCn(){},
cCo:function cCo(){},
cCq:function cCq(){},
cCr:function cCr(){},
cCs:function cCs(){},
cCt:function cCt(){},
cCu:function cCu(){},
cCv:function cCv(){},
cCw:function cCw(){},
cCx:function cCx(){},
cCy:function cCy(){},
cCz:function cCz(){},
cCB:function cCB(){},
cCC:function cCC(){},
cCD:function cCD(){},
cCE:function cCE(){},
cCF:function cCF(){},
cCG:function cCG(){},
cCH:function cCH(){},
cvr(d){var x,w,v,u,t=$.dMh(),s=t.h(0,d)
if(s!=null)return s
x=B.b("^(?:(mille)|(.+)mila)(.*)$",!0,!1).n(d)
if(x==null)return null
w=x.b
v=w[1]!=null?1:t.h(0,w[2])
w=w[3]
u=w.length===0?0:t.h(0,w)
return v==null||v===0||u==null?null:v*1000+u},
cVX(d,e){var x,w,v,u,t,s=e<d.length?A.cvr(d[e]):null
if(s==null)return null
x=e+1
w=d.length
if(x<w&&d[x]==="mila"&&s>1){v=s*1000;++x}else v=s
if(v===1000&&x+1<w&&d[x]==="e"){u=A.cvr(d[x+1])
if(u!=null&&u>=100&&u<1000)return new B.d(x+2-e,v+u)}if(v>=1000&&D.e.S(v,1000)===0&&x<d.length){u=A.cvr(d[x])
if(u!=null&&u>=100&&u<1000){v+=u;++x}}if(D.e.S(v,100)===0&&v>=100&&x<d.length){t=A.cvr(d[x])
if(t!=null&&t>1&&t<100){v+=t;++x}}return new B.d(x-e,v)},
eel(d){var x,w,v,u,t,s,r,q,p=null,o={},n=B.b("[\u2018\u2019\xb4`]",!0,!1)
n=B.B(d,n,"'")
x=B.b('[\u201c\u201d"\xab\xbb\u2013\u2014()]',!0,!1)
o.a=B.B(n,x," ")
$.dLD().aK(0,new A.cCL(o))
n=o.a
x=$.dHd()
n=B.B(n,x," ")
x=$.dKh()
o.a=B.B(n,x," ")
w=B.c([],y.t)
v=new A.cCN(w)
u=B.an(o.a,B.b("(?<![a-z\xe0-\xf9])(l|dell|all|dall)'(?=\\d)",!1,!1),new A.cCM(),p)
o.a=u
for(n=$.dNG().b5(0,u),n=new B.dH(n.a,n.b,n.c),x=y.F;n.k();){t=n.d
if(t==null)t=x.a(t)
s=t.b
r=s[0]
r.toString
q=D.b.W(r)
if(s[2]!=null)A.e98(w,t,q)
else{s=B.b("^[.,;:!?]$",!0,!1)
if(s.b.test(q))w.push(new G.av(F.bf,q,B.el(",;:",q,0)?",":".",0,p,!1,!1,!1,0,p,!1,p,!1,!1))
else v.$1(q)}}return new G.kM(A.ebc(A.ebh(A.ebn(w))))},
ebc(d){var x,w,v,u,t,s,r,q,p,o
for(x=y.t,w=0;v=w+1,v<d.length;w=v){u=B.b("^tutt[ei]$",!0,!1)
t=d[w]
s=!1
if(u.b.test(t.c))if(d[v].c==="e"){u=w+2
if(u<d.length){u=d[u]
t=u.e
u=(t==null?0:t)>1&&!u.f}else u=s}else u=s
else u=s
if(u){u=w+3
D.c.dc(d,w,u,B.c([G.h1(G.fJ(D.c.b_(d,w,u)),"tutti",!0)],x))
continue}u=w+2
t=!1
if(u<d.length){s=B.b("^(?:gli|le|i)$",!0,!1)
r=d[w]
if(s.b.test(r.c)){s=B.b("^(?:prim|ultim)[ei]$",!0,!1)
r=d[v]
if(s.b.test(r.c)){s=d[u]
r=s.e
q=r==null
if((q?0:r)>1)t=(q?9:r)<6&&!s.f}}}if(t){t=w+3
s=G.fJ(D.c.b_(d,w,t))
r=d[v].c[0]==="p"?"first":"last"
D.c.dc(d,w,t,B.c([G.h1(s,r+"_"+B.e(d[u].e),!0)],x))
continue}p=d[v]
t=B.b("^(?:le|i)$",!0,!1)
s=d[w]
r=!0
if(t.b.test(s.c))if(!p.f){t=p.e
if((t==null?0:t)>=2){t.toString
t=t>5}else t=r}else t=r
else t=r
if(t)continue
if(w>0){t=B.b("^(?:tra|fra|per|in)$",!0,!1)
s=d[w-1]
t=t.b.test(s.c)}else t=!1
if(t)continue
if(u<d.length){t=B.b("^(?:cose|spese|voci)$",!0,!1)
s=d[u]
t=t.b.test(s.c)}else t=!1
if(t)D.c.dL(d,u)
o=u<d.length?d[u]:null
if(o!=null){t=o.a
s=!0
if(t!==F.S)if(!(t===F.al&&!o.w)){t=o.c
t=t==="e"||D.b.ab(t,"de")||t==="di"}else t=s
else t=s}else t=!1
if(t)continue
D.c.dc(d,w,u,B.c([G.h1(d[w].b+" "+p.b,"tutti",!0)],x))}return d},
e98(d,e,f){var x,w,v,u,t,s,r,q=null,p=e.b,o=p[2]
o.toString
x=p[4]
w=x==null?q:D.b.W(x).toLowerCase()
if(w==="%"){d.push(I.rA)
return}if(w!=null&&D.b.j("\xba\xaa\xb0",w)){d.push(G.h1(f,o+"_",!0))
return}v=p[1]!=null||p[3]!=null
u=B.b("[.,:'](\\d{1,2})$",!0,!1).n(o)
p=u==null
if(p)x=o
else x=D.b.O(o,0,u.b.index)
t=B.b("[.,]",!0,!1)
s=B.B(x,t,"")
x=s.length
if(x>7){d.push(G.h1(f,"long_number",!0))
return}r=B.ap(s,q)*100
if(!p){t=u.b[1]
t.toString
r+=B.ap(D.b.nt(t,2,"0"),q)}if(w==="k")d.push(G.eK(F.S,f,r*1000,0,!1,"",!0,!1,!1,q,q,q,!0))
else if(!p||x!==o.length)d.push(G.eK(F.S,f,r,0,!1,"",!0,!1,!1,q,q,q,!0))
else d.push(G.eK(F.S,f,r,0,!1,"",v,!1,!1,q,B.ap(s,q),q,!1))},
ebn(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=B.c([],y.t)
for(x=y.s,w=0;w<a0.length;++w){v=a0[w]
if(v.a!==F.al){d.push(v)
continue}u=B.aA(d)
t=v.c
s=!1
if(t==="mila")if((u==null?e:u.e)!=null)if(!u.r){s=u.e
s.toString
s=s<1000}if(s){d.pop()
t=u.e
t.toString
r=t*1000
q=w+1
p=q<a0.length?a0[q].e:e
if(p!=null&&p>=100&&p<1000){r+=p
w=q}d.push(new G.av(F.S,u.b+" mila","",r*100,r,!1,!0,!1,0,e,!1,e,!1,!1))
continue}o=B.c([],x)
n=w
for(;;){if(!(n<a0.length&&a0[n].a===F.al))break
o.push(a0[n].c);++n}m=A.cVX(o,0)
if(m!=null){s=!1
if(t==="sei")if(w>0){s=B.b("^(?:tu|ci)$",!0,!1)
l=a0[w-1]
s=s.b.test(l.c)}}else s=!0
if(s){d.push(v)
continue}k=m.a
r=m.b
s=o.length
j=s>k?o[k]:""
if(r<2&&k===1){i=s>2?A.cVX(o,2):e
s=w+2
h=s<a0.length?a0[s].e:e
g=o.length>1?A.cVX(o,1):e
s=$.a2e()
f=!0
if(!s.b.test(j)){s=$.d_A()
if(!s.b.test(j)){t=t==="uno"
if(t)if(j==="e"){s=!0
if(i!=null){l=i.b
l=l>=5&&l<100}else l=!1
if(!l)if(!(h!=null&&h>=5&&h<100))s=o.length>2&&o[2]==="mezzo"}else s=!1
else s=!1
if(!s)t=t&&g!=null&&g.b>=10
else t=f
f=t}}if(!f){d.push(v)
continue}}d.push(new G.av(F.S,G.fJ(D.c.b_(a0,w,w+k)),"",r*100,r,!1,r>=100,!1,0,e,!1,e,!1,!1))
w+=k-1}return d},
ebh(a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1="^[a-z]",a2=B.c([],y.t),a3=new A.cv6(a6),a4=new A.cvf(a6),a5=new A.cva()
for(x=0;x<a6.length;++x){w=a6[x]
if(w.a!==F.S){a2.push(w)
continue}v=w.e
if(v==null){a2.push(w)
v=$.a2e()
u=x+1
t=a3.$1(u)
if(v.b.test(t))x=u
continue}t=$.d_A()
s=x+1
r=a3.$1(s)
t=t.b
if(t.test(r)){a2.push(a5.$2(w.b,v))
x=s
continue}if(!w.f){r=$.a2e()
q=a3.$1(s)
p=r.b.test(q)}else p=!0
r=$.a2e()
q=a3.$1(s)
r=r.b
if(r.test(q))++s
if(J.q(a3.$1(s),"e")){q=B.b("^mezz[oa]$",!0,!1)
o=a3.$1(s+1)
q=q.b.test(o)}else q=!1
if(q){a2.push(a5.$2(w.b,w.d+50))
x=s+1
u=x+1
v=a3.$1(u)
if(r.test(v))x=u
continue}q=B.b("^(?:e|virgola|punto|con)$",!0,!1)
o=a3.$1(s)
n=q.b.test(o)?s+1:s
q=a4.$1(n)
m=(q==null?null:q.e)===0&&a4.$1(n+1)!=null
if(m)++n
l=a4.$1(n)
if(l!=null){q=l.e
q.toString
q=q<100&&v<1e4}else q=!1
if(q){u=n+1
q=a3.$1(u)
k=t.test(q)
t=l.e
t.toString
j=!0
if(t<10)if(!m){q=B.b("^\\d\\d$",!0,!1)
o=l.b
q=q.b.test(o)
j=q}if(!l.f){q=a3.$1(u)
i=r.test(q)}else i=!0
q=B.b("^(?:giorno|il|del|dal|al|tra|fra|sono|ogni)$",!0,!1)
o=x-1
h=a3.$1(o)
g=q.b.test(h)
f=a3.$1(s)
A:{if("virgola"===f||"punto"===f){q=!0
break A}q=!1
if("e"===f||"con"===f){if(!k){if(j)if(!g)q=(!i||!p)&&!A.e9i(a6,x,n,p,i)}else q=!0
break A}if(j)if(!g)if(!J.q(a3.$1(o),"no"))if(!i||!p){o=B.b(a1,!0,!1)
h=w.b
e=G.di(h)
o=o.b.test(e)
e=B.b(a1,!0,!1)
d=G.di(l.b)
if(o===e.b.test(d)){o=$.d0u()
e=a3.$1(u)
if(!o.b.test(e)){if(!p){q=B.b(a1,!0,!1)
h=G.di(h)
q=!q.b.test(h)&&A.daE(a6,x)&&A.cVI(a6,u)}else q=!1
q=!q}}}break A}if(q){a0=J.q(a3.$1(s),"virgola")||J.q(a3.$1(s),"punto")
v=l.b
if(a0&&!j)t*=10
a2.push(a5.$2(w.b+" "+v,w.d+t))
if(!k){v=a3.$1(u)
v=r.test(v)}else v=!0
x=v?u:n
continue}}a2.push(p?new G.av(F.S,w.b,"",w.d,v,!0,w.r,!1,0,null,!1,null,!1,!1):w)
x=s-1}return a2},
e9i(d,e,f,g,h){var x,w,v=f+1,u=!1
if(h)if(v<d.length){u=$.a2e()
x=d[v]
u=u.b.test(x.c)}if(u)++v
if(v>=d.length||d[v].a!==F.al)return!1
u=$.d0u()
x=d[v]
if(u.b.test(x.c))return!0
u=!1
if(d[v].c==="in"){x=v+1
if(x<d.length){u=B.b("^(?:piu|meno)$",!0,!1)
x=d[x]
u=u.b.test(x.c)}}if(u)return!0
u=v+1
if(u<d.length&&d[u].c==="cui")return!1
u=B.b("^(?:di|per|del|della|dei|delle)$",!0,!1)
x=d[v]
w=u.b.test(x.c)
if(!A.daE(d,e))return!1
if(g&&!w)return A.cVI(d,v)
return w||A.cVI(d,v)},
daE(d,e){var x,w,v
if(e>0&&d[e-1].c==="e")return!1
for(x=e-1;x>=0;--x){w=d[x]
v=w.a
if(v===F.S||v===F.bf)return!1
if(v===F.al&&!w.w)return!0}return!1},
cVI(d,e){var x,w,v=d.length
if(e<v){x=d[e]
x=x.a!==F.al||x.w}else x=!0
if(x)return!1
w=e
for(;;){if(!(w<v&&d[w].a!==F.bf))break
if(d[w].a===F.S)return!1;++w}return!0},
cmX:function cmX(){},
cmW:function cmW(d,e,f){this.a=d
this.b=e
this.c=f},
cCL:function cCL(d){this.a=d},
cCN:function cCN(d){this.a=d},
cCM:function cCM(){},
cv6:function cv6(d){this.a=d},
cvf:function cvf(d){this.a=d},
cva:function cva(){},
e5u(d,e,f,g){var x,w,v,u=B.H(y.N)
for(x=g.split(","),w=x.length,v=0;v<w;++v)u.D(0,D.b.W(x[v]))
x=$.A3()
u.C(0,x.h(0,d).b)
return new E.tL(e,u,x.h(0,d).c)},
eek(d){var x,w,v,u,t,s=C.dAO.h(0,d)
if(s!=null)return s
x=d.length
if(x<4||$.d0f().j(0,d))return d
w=x>5
if(w){v=B.b("ist[ie]$",!0,!1)
v=v.b.test(d)}else v=!1
if(v)return D.b.O(d,0,x-1)+"a";--x
u=d[x]
t=D.b.O(d,0,x)
if(u==="e"||u==="i"){x=t+"e"
if($.d0f().j(0,x))return x
v=!1
if(w)if(!D.b.bH(t,"ment")){w=$.dL0()
w=w.b.test(t)}else w=v
else w=v
if(w)return x
if(D.b.bH(t,"ch")||D.b.bH(t,"gh"))t=D.b.O(t,0,t.length-1)}A:{if("e"===u){x="a"
break A}if("i"===u){x="o"
break A}if("a"===u||"o"===u){x=u
break A}x=null
break A}if(x==null)return d
w=t.length
return(w>4&&D.b.bH(t,"i")?D.b.O(t,0,w-1):t)+x},
daU(d){var x=B.b("(?<![a-z])(?:l|d|dell|all|nell|un)'",!0,!1)
return B.B(d,x,"")}},C
J=c[1]
B=c[0]
D=c[2]
H=c[36]
K=c[35]
G=c[24]
F=c[38]
L=c[43]
E=c[22]
I=c[40]
M=c[44]
A=a.updateHolder(c[17],A)
C=c[45]
A.a8l.prototype={
ges(){return $.A4()},
eS(d){return A.eel(d)},
vZ(d){var x=G.di(d)
return G.h1(d,x,$.A4().b.j(0,x)||x==="&")},
t4(d,e){return A.eej(d,e)},
Ru(d,e){return A.dcG(d,e)},
NZ(d){var x,w=B.b("(?<![^ ])(?:(?:il |al |l )?(?:giorno )?(\\d{1,2}_?|primo|ultimo))(?![^ ])",!0,!1).n(d)
if(w==null)x=null
else{x=w.b[1]
x.toString
x=A.L6(x)}return x},
GM(d){var x=B.b("[eis]$",!0,!1)
return x.b.test(d)||$.dfN().j(0,d)},
Im(d){return D.n},
Fb(d){var x=B.b("[aeio]$",!0,!1)
return x.b.test(d)?B.f0(D.b.O(d,0,d.length-1))+"[aeio]":B.f0(d)},
gIj(){return $.dSW()},
gjP(d){return this.a},
gRv(){return this.b},
gPJ(){return this.c},
gR2(){return this.d},
gPP(){return this.e},
gHZ(){return this.r},
gRi(){return this.w},
gPD(){return this.x},
gOl(){return this.y},
gPS(){return this.z},
gOJ(){return this.Q},
gPq(){return"categoria"},
gPK(){return this.at},
gRB(){return this.ax},
gGA(){return this.ay},
gPp(){return this.ch},
gr8(){return this.CW},
gRI(){return this.cx},
gPO(){return this.cy},
gQw(){return C.cEy},
gHf(){return"di|del|dello|della|dei|degli|delle|da|dal|dallo|dalla|dai|dagli|dalle|a|ad|al|allo|alla|ai|agli|alle|in|nel|nello|nella|nei|negli|nelle|su|sul|sullo|sulla|sui|sugli|sulle|con|col|per|tra|fra|verso|via|e|no|non|tutto|entrambi|tutti|tutte|,|\\.|!!?|@|^"},
gBZ(){return"(?:il|lo|la|l|i|gli|le|mio|mia|miei|un|una|nostro|nostra)(?: mio| mia| miei| nostro)?"},
gQx(){return this.fr},
gFj(){return"(?:revolut|satispay|postepay|hype|n26|intesa|intesa sanpaolo|unicredit|fineco|bper|bnl|ing|mediolanum|isybank|buddybank|widiba|illimity|banco posta|bancoposta|sella|wise|bunq|klarna|apple pay|google pay|paypal|pay pal|contanti|risparmi|risparmio|conto(?: [a-z]+)?|carta(?: [a-z]+)?|libretto|salvadanaio|nexi)"},
gRr(){return this.fy},
gPb(){return this.go},
gIn(){return this.id},
gOL(){return this.k1},
gHX(){return this.k2},
gPM(){return this.k3},
gvR(){return this.k4},
gHz(){return"Mancia"},
gyM(){return this.p1},
gRK(){return this.p2},
gO5(){return this.p3},
gRh(){return this.p4},
gPG(){return this.R8},
gNj(){return this.RG},
gxZ(){return"da|dal|dallo|dalla|dai|dagli|dalle|di|del|dello|della|dei|degli|delle"},
gvS(){return"a|ad|al|allo|alla|ai|agli|alle|su|sul|sullo|sulla|sui|sugli|sulle|verso|per"},
gy9(){return"in|nel|nello|nella|nei|negli|nelle"},
gxm(){return this.x1},
gIi(){return this.x2},
gQh(){return this.xr},
gH3(){return this.y1},
gPm(){return"(?:l |lo |la |li |le )?(?:era|erano|ee|sono|ee stat[oaie]|sono stat[oaie]|ee costat[oaie]|sono costat[oaie]|ee venut[oaie]|sono venut[oaie]|costava|ho pagat[oaie]|va|vanno|anche|metti|cambia)"},
gyd(){return this.aj},
gjz(){return this.aP},
goD(){return this.I},
gvW(){return this.ac},
gCK(){return this.ae},
gyO(){return this.au},
gHx(){return this.ag},
gHo(){return"(?:(?:quell[oa]|il|lo|la|l|i|gli|le|un|uno|una|di|del|dello|della|dei|degli|delle|da|dal|dallo|dalla|dai|dagli|dalle|a|ad|al|allo|alla|ai|agli|alle|in|nel|nello|nella|nei|negli|nelle|mio|mia|che|roba) )*"},
gQM(){return this.aq},
gG2(){return this.aH},
gQg(){return this.aY},
gNc(){return this.bb},
gBM(){return this.aJ},
gHi(){return this.aX},
gtH(d){return this.cM},
gCB(){return this.cR},
gPL(){return this.d1},
gPN(){return this.cS},
gRH(){return this.bl},
gQq(){return this.aZ},
gIz(){return this.cK},
gNe(){return this.d2},
gRp(){return this.d9},
gGW(){return this.b1},
gGG(){return this.dK},
gOG(){return this.ez},
gI4(){return this.dw},
gOs(){return this.dl},
gH7(){return this.P},
gPR(){return this.eO},
gPQ(){return this.K},
gR5(){return this.a9},
gC1(){return this.X},
gQS(){return this.bg},
gzb(){return this.bp},
gvy(){return this.cC},
gPE(){return this.cw},
gPn(){return this.h4},
gCw(){return this.f4},
gBX(){return this.eG},
gNC(){return this.eA},
gRF(){return this.ef},
gPC(){return this.fc},
gOp(){return this.fo}}
var z=a.updateTypes(["A<av>(cA,A<av>)","A<av>?(cA,A<av>)","r(av)","~(i,A<av>?(cA,A<av>))","A<av>(l,A<av>)","A<av>(e4,l,A<av>{start:a4?})","A<av>?(i,A<av>[l])","A<av>?(i?,i,A<av>)","A<av>?(av,a4?)","av?(l)","av(i,l)","r(i)","i(i)"])
A.cBi.prototype={
$1(d){var x=this.a
return D.e.a6(B.fe(B.L(x),B.W(x),B.ac(x),0,0,0,0,0).du(B.fe(B.L(d),B.W(d),B.ac(d),0,0,0,0,0)).a,864e8)},
$S:94}
A.cBF.prototype={
$2(d,e){return B.c([G.eK(F.c8,G.fJ(e),0,d,!1,"",!1,!1,!1,null,null,null,!1)],y.t)},
$S:z+4}
A.cBE.prototype={
$2(d,e){return this.a.bS(B.b("(?<![^ ])(?:"+d+")(?![^ ])",!0,!1),e)},
$S:z+3}
A.cBj.prototype={
$2(d,e){return B.c([],y.t)},
$S:z+0}
A.cBk.prototype={
$2(d,e){return this.a.$2(2,e)},
$S:z+0}
A.cBl.prototype={
$2(d,e){return this.a.$2(1,e)},
$S:z+0}
A.cBw.prototype={
$2(d,e){return this.a.$2(-2,e)},
$S:z+0}
A.cBx.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+0}
A.cBy.prototype={
$2(d,e){return B.c([],y.t)},
$S:z+0}
A.cBz.prototype={
$2(d,e){return this.a.$2(-1,e)},
$S:z+0}
A.cBA.prototype={
$2(d,e){var x,w=this,v=d.b,u=v[1]
u.toString
x=B.aZ(u,null)
if(x==null)x=1
u=w.a
switch(v[2][0]){case"m":v=w.c
v=u.$2(w.b.$1(A.oh(B.L(v),B.W(v)-x,B.ac(v))),e)
break
case"a":v=w.c
v=u.$2(w.b.$1(A.oh(B.L(v)-x,B.W(v),B.ac(v))),e)
break
case"s":v=u.$2(x*7,e)
break
default:v=u.$2(x,e)
break}return v},
$S:z+0}
A.cBB.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+0}
A.cBC.prototype={
$2(d,e){var x=d.b,w=x[1]
x=C.q3.h(0,w==null?x[2]:w)
x.toString
return this.a.$2(B.dd(this.b)-x+7,e)},
$S:z+0}
A.cBD.prototype={
$2(d,e){return this.a.$2(7,e)},
$S:z+0}
A.cBm.prototype={
$2(d,e){var x,w=d.b,v=w[1]
w=C.q3.h(0,v==null?w[2]:v)
w.toString
x=D.e.S(w-B.dd(this.a),7)
w=x===0?-7:-x
return this.b.$2(w,e)},
$S:z+0}
A.cBn.prototype={
$2(d,e){return this.a.$2(-7,e)},
$S:z+0}
A.cBo.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+0}
A.cBp.prototype={
$2(d,e){var x,w,v=this,u=d.b,t=u[2]
t.toString
x=A.L6(t)
if(x==null)return null
t=C.ks.h(0,u[3])
t.toString
u=u[4]
u=B.aZ(u==null?"":u,null)
w=A.oh(u==null?B.L(v.a):u,t,x)
u=v.a
if(w.er(u))w=A.oh(B.L(u)-1,t,x)
return v.b.$2(v.c.$1(w),e)},
$S:z+1}
A.cBq.prototype={
$1(d){return d.y!=null},
$S:z+2}
A.cBr.prototype={
$2(d,e){var x=this.c
return this.a.$2(this.b.$1(A.oh(B.L(x),B.W(x)-1,B.ac(x))),e)},
$S:z+0}
A.cBs.prototype={
$2(d,e){var x,w,v,u,t=d.b,s=C.ks.h(0,t[2])
s.toString
x=this.a
w=s>B.W(x)?1:0
v=B.L(x)-w
t=t[1]
switch(t==null?null:t[0]){case"m":t=B.ao(v,s,15,0,0,0,0)
break
case"f":t=B.ao(v,s+1,0,0,0,0,0)
break
default:t=B.ao(v,s,1,0,0,0,0)
break}u=this.b.$1(t)
return u>=0&&u<92?this.c.$2(u,e):null},
$S:z+1}
A.cBt.prototype={
$2(d,e){var x=d.b,w=x[1]
w.toString
w=B.aZ(w,null)
if(w==null)w=1
x=x[2]
x.toString
x=D.b.ab(x,"s")?7:1
return this.a.$2(-w*x,e)},
$S:z+0}
A.cBu.prototype={
$2(d,e){var x,w=C.q3.h(0,d.b[1])
w.toString
x=D.e.S(B.dd(this.a)-w,7)
w=x===0?7:x
return this.b.$2(w,e)},
$S:z+0}
A.cBv.prototype={
$2(d,e){var x,w,v,u=this,t=u.a,s=D.c.bJ(t.a,D.c.gE(e))
if(s>0){x=B.b("^(?:cancella|elimina|togli|leva|rimuovi|cambia|correggi|annulla|lascia|sono|fuori)$",!0,!1)
t=t.a[s-1]
t=x.b.test(t.c)}else t=!1
if(t)return null
t=d.b[1]
t.toString
w=A.L6(t)
if(w==null)return null
t=u.b
v=A.oh(B.L(t),B.W(t),w)
if(v.er(t))v=A.oh(B.L(t),B.W(t)-1,w)
return u.c.$2(u.d.$1(v),e)},
$S:z+1}
A.cs2.prototype={
$4$start(d,e,f,g){var x=G.fJ(f),w=g==null,v=w?this.a:g
return B.c([G.eK(F.du,x,0,0,!1,"",!1,!1,!1,null,null,new B.f4(d,e,v,null,!w),!1)],y.t)},
$3(d,e,f){return this.$4$start(d,e,f,null)},
$S:z+5}
A.crY.prototype={
$2(d,e){return this.a.bS(B.b("(?<![^ ])(?:"+d+")(?![^ ])",!0,!1),e)},
$S:z+3}
A.crU.prototype={
$3(d,e,f){var x=A.L6(d)
return x==null?null:this.a.$4$start(D.aC,f,e,A.daL(this.b,x))},
$2(d,e){return this.$3(d,e,1)},
$S:z+6}
A.cr8.prototype={
$2(d,e){return B.c([G.eK(F.du,G.fJ(e),0,0,!1,"",!1,!0,!1,null,null,null,!1)],y.t)},
$S:z+0}
A.cr9.prototype={
$2(d,e){var x=d.b[1]
x.toString
return this.a.$2(x,e)},
$S:z+1}
A.cra.prototype={
$2(d,e){var x=d.b,w=x[1]
if(w==null){x=x[2]
x.toString}else x=w
return this.a.$2(x,e)},
$S:z+1}
A.crb.prototype={
$2(d,e){var x=d.b[1]
x.toString
return this.a.$2(x,e)},
$S:z+1}
A.crc.prototype={
$2(d,e){return this.a.$2("31",e)},
$S:z+1}
A.crd.prototype={
$2(d,e){return this.a.$2("1",e)},
$S:z+1}
A.cre.prototype={
$2(d,e){var x=d.b,w=x[2]
w.toString
x=x[1]
x.toString
return this.a.$3(w,e,B.ap(x,null))},
$S:z+1}
A.csi.prototype={
$3(d,e,f){var x,w,v,u=C.ks.h(0,e)
u.toString
x=d==null?1:A.L6(d)
if(x==null)return null
w=this.a
v=A.oh(B.L(w),u,x)
if(v.ea(w))v=A.oh(B.L(w)+1,u,x)
return this.b.$4$start(D.bp,1,f,v)},
$S:z+7}
A.crg.prototype={
$2(d,e){var x=d.b,w=x[1]
x=x[2]
x.toString
return this.a.$3(w,x,e)},
$S:z+1}
A.crh.prototype={
$2(d,e){var x=d.b,w=x[1]
x=x[2]
x.toString
return this.a.$3(w,x,e)},
$S:z+1}
A.cri.prototype={
$2(d,e){var x=d.b,w=x[1]
x=x[2]
x.toString
return this.a.$3(w,x,e)},
$S:z+1}
A.csc.prototype={
$1(d){var x=this.a,w=C.q3.h(0,d)
w.toString
return x.fG(B.cF(D.e.S(w-B.dd(x),7),0,0,0,0,0).a)},
$S:152}
A.crj.prototype={
$2(d,e){var x=d.b,w=x[1]
w=B.aZ(w==null?"":w,null)
if(w==null)w=1
x=x[2]
x.toString
return this.a.$4$start(D.aI,w,e,this.b.$1(x))},
$S:z+0}
A.crk.prototype={
$2(d,e){var x,w,v,u=this,t=d.b,s=t[1]
s.toString
x=B.ap(s,null)
w=t[2]
A:{v="giorni"===w
if(v&&x===15){t=u.a.$3(D.aI,2,e)
break A}if(v&&D.e.S(x,7)===0){t=u.a.$3(D.aI,D.e.a6(x,7),e)
break A}if(v){t=u.a.$3(D.dY,x,e)
break A}if("settimane"===w){t=u.a.$3(D.aI,x,e)
break A}if("mesi"===w){t=u.a.$3(D.aC,x,e)
break A}t=u.a.$3(D.bp,x,e)
break A}return t},
$S:z+0}
A.crl.prototype={
$2(d,e){return this.a.$2("(?:"+d+")",new A.cq9(this.b,e))},
$S:153}
A.cq9.prototype={
$2(d,e){var x=this.b
return this.a.$3(x.a,x.b,e)},
$S:z+0}
A.crm.prototype={
$2(d,e){var x,w,v=d.b[1]
v.toString
x=A.L6(v)
w=D.c.gE(e).y
if(x==null||w==null||w.e)return null
return this.a.$4$start(w.a,w.b,e,A.daL(this.b,x))},
$S:z+1}
A.crn.prototype={
$2(d,e){var x=B.z(e).i("n<1>"),w=B.x(new B.n(e,new A.cqj(),x),x.i("w.E"))
if(w.length===0)return B.c([D.c.gE(e)],y.t)
x=B.a0(new B.n(w,new A.cqk(),B.z(w).i("n<1>")))
return B.c([x==null?D.c.gE(w):x],y.t)},
$S:z+0}
A.cqj.prototype={
$1(d){return d.y!=null},
$S:z+2}
A.cqk.prototype={
$1(d){return d.y.e},
$S:z+2}
A.cro.prototype={
$2(d,e){var x,w,v,u,t,s,r=this,q=D.c.gE(e).y
if(q==null)return null
x=d.b
w=x[3]
v=A.L6(w==null?"":w)
if(v==null)v=q.e?B.ac(q.c):1
if(x[2]!=null){w=r.a
u=B.ao(B.L(w),B.W(w),B.ac(w)+1,0,0,0,0)}else if(x[6]!=null){w=r.a
u=A.oh(B.L(w),B.W(w)+1,v)}else{w=C.ks.h(0,x[4])
w.toString
t=x[5]
s=B.aZ(t==null?"":t,null)
t=s==null
u=A.oh(t?B.L(r.a):s,w,v)
if(t&&u.ea(r.a))u=A.oh(B.L(r.a)+1,w,v)}w=B.x(r.b.$4$start(q.a,q.b,B.c([D.c.gE(e)],y.t),u),y.D)
D.c.C(w,D.c.b_(e,1,e.length-x[1].split(" ").length))
return w},
$S:z+1}
A.crP.prototype={
$2(d,e){var x=d.y
if(x==null||e==null)return null
return B.c([G.eK(F.du,d.b,0,0,!1,"",!1,!1,!1,null,null,new B.f4(x.a,x.b,x.c,e,x.e),!1)],y.t)},
$S:z+8}
A.crp.prototype={
$2(d,e){var x=D.c.gE(e),w=d.b[0]
w.toString
return this.a.$2(x,A.dcG(D.b.a5(w,2),this.b))},
$S:z+1}
A.crr.prototype={
$2(d,e){var x,w,v=d.b,u=v[1]
u.toString
x=B.ap(u,null)
u=D.c.gE(e).y
w=u==null?null:u.c
if(w==null)w=this.a
u=D.c.gE(e)
switch(v[2]){case"settimane":v=w.fG(B.cF(7*x-1,0,0,0,0,0).a)
break
case"anni":v=B.ao(B.L(w)+x,B.W(w),B.ac(w)-1,0,0,0,0)
break
default:v=B.ao(B.L(w),B.W(w)+x,B.ac(w)-1,0,0,0,0)
break}return this.b.$2(u,v)},
$S:z+1}
A.aNM.prototype={
$1(d){return B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.aNN.prototype={
$1(d){return""},
$S:0}
A.aNO.prototype={
$1(d){return B.e(d.h(0,1))+" in "+B.e(d.h(0,2))},
$S:0}
A.aNX.prototype={
$1(d){return B.e(d.h(0,2))+" euro diviso in "+B.e(d.h(0,1))},
$S:0}
A.aNY.prototype={
$1(d){return"a met\xe0"},
$S:0}
A.aNZ.prototype={
$1(d){var x,w=$.A4(),v=d.h(0,1)
v.toString
x=w.z
if(x.h(0,w.fW(v))!=null){v=d.h(0,2)
v.toString
v=x.h(0,w.fW(v))==null
w=v}else w=!0
if(w){w=d.h(0,0)
w.toString}else w="non era "+B.e(d.h(0,1))+", era "+B.e(d.h(0,2))
return w},
$S:0}
A.aO_.prototype={
$1(d){return"la mia parte "},
$S:0}
A.aO0.prototype={
$1(d){return"di questi "},
$S:0}
A.aO1.prototype={
$1(d){return"cancella "+B.e(d.h(0,1))},
$S:0}
A.aO2.prototype={
$1(d){return"erano "},
$S:0}
A.aO3.prototype={
$1(d){return"mettilo "},
$S:0}
A.aNP.prototype={
$1(d){return B.e(d.h(0,0))+","},
$S:0}
A.aNQ.prototype={
$1(d){return"un altra volta"},
$S:0}
A.aNR.prototype={
$1(d){return"meno "+B.e(d.h(0,1))},
$S:0}
A.aNS.prototype={
$1(d){var x=d.h(0,3)
x.toString
return x},
$S:0}
A.aNT.prototype={
$1(d){var x=d.h(0,3)
x.toString
return x},
$S:0}
A.aNU.prototype={
$1(d){var x=d.h(0,2)
x.toString
return x},
$S:0}
A.aNV.prototype={
$1(d){var x=d.h(0,2)
x.toString
return x},
$S:0}
A.aNW.prototype={
$1(d){var x,w,v=$.A4(),u=d.h(0,2)
u.toString
x=v.z
if(x.h(0,v.fW(u))!=null){u=d.h(0,3)
u.toString
if(x.h(0,v.fW(u))!=null){v=B.b("[,.]",!0,!1)
u=d.h(0,4)
x=d.h(0,5)
w=!1
if(!v.b.test(B.e(u)+B.e(x))){v=d.h(0,5)
v.toString
if(B.ap(v,null)>9){v=d.h(0,5)
v.toString
if(B.ap(v,null)<100){v=d.h(0,0)
v.toString
v=!D.b.j(v,B.b("\\d\\s+euro\\s+e|\u20ac",!0,!1))}else v=w}else v=w}else v=w}else v=!0}else v=!0
if(v){v=d.h(0,0)
v.toString}else v=B.e(d.h(0,2))+" "+B.e(d.h(0,4))+", "+B.e(d.h(0,3))+" "+B.e(d.h(0,5))
return v},
$S:0}
A.cBG.prototype={
$1(d){return B.e(d.h(0,1))+", "},
$S:0}
A.cBH.prototype={
$1(d){return"meno "+B.e(d.h(0,1))},
$S:0}
A.cBI.prototype={
$1(d){var x=d.h(0,1)
return"cancella "+B.e(x==null?d.h(0,2):x)},
$S:0}
A.cBT.prototype={
$1(d){return""},
$S:0}
A.cC3.prototype={
$1(d){return"ho pagato"},
$S:0}
A.cCe.prototype={
$1(d){return B.e(d.h(0,1))+" a met\xe0"},
$S:0}
A.cCp.prototype={
$1(d){return B.e(d.h(0,3))+" euro"},
$S:0}
A.cCA.prototype={
$1(d){return"diviso in "+B.e(d.h(0,1))},
$S:0}
A.cCI.prototype={
$1(d){return"diviso in "+B.e(d.h(0,1))},
$S:0}
A.cCJ.prototype={
$1(d){var x=d.h(0,1)
x.toString
return"diviso in "+(A.cV5(x)+1)},
$S:0}
A.cCK.prototype={
$1(d){return"a met\xe0"},
$S:0}
A.cBJ.prototype={
$1(d){return", a met\xe0"},
$S:0}
A.cBK.prototype={
$1(d){var x=d.h(0,1)
if(x==null)x=d.h(0,2)
if(x==null)x=d.h(0,3)
x.toString
return"diviso in "+(D.b.ab(x,"t")?3:4)},
$S:0}
A.cBL.prototype={
$1(d){return B.e(d.h(0,3))+" euro"+B.e(d.h(0,2))},
$S:0}
A.cBM.prototype={
$1(d){var x,w,v,u=d.h(0,1)
u.toString
x=d.h(0,4)
x.toString
w=d.h(0,3)
if(w==null)w=""
v=$.A4()
if(v.z.h(0,v.fW(w))!=null)w=B.e(d.h(0,2))+" "+B.e(d.h(0,3))
else{w=d.h(0,2)
w.toString}return A.avj(d,u,x,w)},
$S:0}
A.cBN.prototype={
$1(d){return"a met\xe0"},
$S:0}
A.cBO.prototype={
$1(d){var x,w=d.h(0,1)
w.toString
w=A.k4(w)
x=d.h(0,2)
x.toString
x=D.h.ao(w*(100-B.ap(x,null))/100,2)
return B.B(x,".",",")+" euro"},
$S:0}
A.cBP.prototype={
$1(d){var x,w=d.h(0,1)
w.toString
w=A.k4(w)
x=d.h(0,2)
x.toString
x=D.h.ao(w*(100-B.ap(x,null))/100,2)
return B.B(x,".",",")+" euro"},
$S:0}
A.cBQ.prototype={
$1(d){var x,w=d.h(0,1)
w.toString
x=d.h(0,2)
if(x==null)x=d.h(0,3)
x.toString
return A.avj(d,w,x,"")},
$S:0}
A.cBR.prototype={
$1(d){var x,w=d.h(0,2)
w.toString
w=A.k4(w)
x=d.h(0,1)
x.toString
if(w*2>A.k4(x)){w=d.h(0,2)
w.toString
w=A.k4(w)
x=d.h(0,1)
x.toString
x=w<A.k4(x)
w=x}else w=!1
if(w)w=B.e(d.h(0,2))+" euro"
else{w=d.h(0,0)
w.toString}return w},
$S:0}
A.cBS.prototype={
$1(d){var x,w=d.h(0,2)
w.toString
w=A.k4(w)
x=d.h(0,1)
x.toString
if(w>A.k4(x))w=B.e(d.h(0,2))+" euro"
else{w=d.h(0,0)
w.toString}return w},
$S:0}
A.cBU.prototype={
$1(d){return B.e(d.h(0,1))+" euro per "+B.e(d.h(0,3))},
$S:0}
A.cBV.prototype={
$1(d){return B.e(d.h(0,2))+" euro"},
$S:0}
A.cBW.prototype={
$1(d){var x,w,v=d.h(0,1)
v.toString
v=A.k4(v)
x=d.h(0,2)
x.toString
x=A.k4(x)
w=d.h(0,4)
w.toString
if(Math.abs(v-x-A.k4(w))<0.005)v=", "+B.e(d.h(0,2))+" euro "+B.e(d.h(0,3))+", "+B.e(d.h(0,4))+" euro "+B.e(d.h(0,5))
else{v=d.h(0,0)
v.toString}return v},
$S:0}
A.cBX.prototype={
$1(d){return"cancella "+B.e(d.h(0,1))+B.e(d.h(0,2))},
$S:0}
A.cBY.prototype={
$1(d){return"cancella"},
$S:0}
A.cBZ.prototype={
$1(d){return"cancella "+B.e(d.h(0,1))+B.e(d.h(0,2))},
$S:0}
A.cC_.prototype={
$1(d){return B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.cC0.prototype={
$1(d){return""},
$S:0}
A.cC1.prototype={
$1(d){return"erano "+B.e(d.h(0,2))+" euro"},
$S:0}
A.cC2.prototype={
$1(d){return"cancella "+B.e(d.h(0,1))},
$S:0}
A.cC4.prototype={
$1(d){return"cancella"},
$S:0}
A.cC5.prototype={
$1(d){return"anche "},
$S:0}
A.cC6.prototype={
$1(d){return B.e(d.h(0,1))+B.e(d.h(0,2))},
$S:0}
A.cC7.prototype={
$1(d){return"un'altra volta"},
$S:0}
A.cC8.prototype={
$1(d){return"diviso in "+B.e(d.h(0,1))},
$S:0}
A.cC9.prototype={
$1(d){var x,w=d.h(0,1)
w.toString
w=A.k4(w)
x=d.h(0,2)
if(x==null)x=d.h(0,3)
x.toString
x=D.h.ao(w*(100-B.ap(x,null))/100,2)
return B.B(x,".",",")+" euro"},
$S:0}
A.cCa.prototype={
$1(d){var x,w=d.h(0,1)
w.toString
x=d.h(0,2)
if(x==null)x=d.h(0,3)
x.toString
return A.avj(d,w,x,"")},
$S:0}
A.cCb.prototype={
$1(d){return B.e(d.h(0,2))+" euro"},
$S:0}
A.cCc.prototype={
$1(d){var x=new B.i_(B.c([d.h(0,2),d.h(0,3),d.h(0,4),d.h(0,5)],y.m),y.X).gDz()
return B.e(x==null?B.a2(B.aU()):x)+" euro"},
$S:0}
A.cCd.prototype={
$1(d){var x,w=d.h(0,1)
w.toString
x=d.h(0,2)
if(x==null)x=d.h(0,3)
x.toString
return A.avj(d,w,x,"")},
$S:0}
A.cCf.prototype={
$1(d){return B.e(d.h(0,3))+" euro "},
$S:0}
A.cCg.prototype={
$1(d){var x,w=$.A4(),v=d.h(0,1)
v.toString
x=w.z
if(x.h(0,w.fW(v))!=null){v=d.h(0,2)
v.toString
v=x.h(0,w.fW(v))==null
w=v}else w=!0
if(w){w=d.h(0,0)
w.toString}else w="non era "+B.e(d.h(0,1))+", era "+B.e(d.h(0,2))
return w},
$S:0}
A.cCh.prototype={
$1(d){var x,w=d.h(0,3)
w.toString
w=A.k4(w)
x=d.h(0,1)
x.toString
if(w<A.k4(x)){w=d.h(0,2)
w.toString
w=!D.c.A(D.b.bW(D.b.W(w),B.b("\\s+",!0,!1)),A.eem())}else w=!1
if(w)w=B.e(d.h(0,3))+" euro"
else{w=d.h(0,0)
w.toString}return w},
$S:0}
A.cCi.prototype={
$1(d){return B.e(d.h(0,2))+" euro"},
$S:0}
A.cCj.prototype={
$1(d){return"cancella"},
$S:0}
A.cCk.prototype={
$1(d){return""},
$S:0}
A.cCl.prototype={
$1(d){return B.e(d.h(0,2))+B.e(d.h(0,3))+" erano "+B.e(d.h(0,1))+" euro"},
$S:0}
A.cCm.prototype={
$1(d){return B.e(d.h(0,2))+" "+B.e(d.h(0,1))+" euro in pi\xf9"},
$S:0}
A.cCn.prototype={
$1(d){return"a met\xe0"},
$S:0}
A.cCo.prototype={
$1(d){return B.e(d.h(0,2))+" euro"},
$S:0}
A.cCq.prototype={
$1(d){return""},
$S:0}
A.cCr.prototype={
$1(d){return"eravamo in "+B.e(d.h(0,1))},
$S:0}
A.cCs.prototype={
$1(d){return"cancella"},
$S:0}
A.cCt.prototype={
$1(d){return"erano "},
$S:0}
A.cCu.prototype={
$1(d){var x,w=d.h(0,1)
w.toString
w=A.k4(w)
x=d.h(0,2)
x.toString
x=D.h.ao(w/A.cV5(x),2)
return B.B(x,".",",")+" euro"},
$S:0}
A.cCv.prototype={
$1(d){var x,w=d.h(0,1)
w.toString
w=A.k4(w)
x=d.h(0,2)
x.toString
if(w<A.k4(x))w=B.e(d.h(0,1))+" euro"
else{w=d.h(0,0)
w.toString}return w},
$S:0}
A.cCw.prototype={
$1(d){return"cancella "+B.e(d.h(0,1))+B.e(d.h(0,2))},
$S:0}
A.cCx.prototype={
$1(d){return""},
$S:0}
A.cCy.prototype={
$1(d){var x=d.h(0,1)
return"meno "+B.e(x==null?d.h(0,2):x)+" euro"},
$S:0}
A.cCz.prototype={
$1(d){return"erano "+B.e(d.h(0,1))+" euro"},
$S:0}
A.cCB.prototype={
$1(d){var x,w=d.h(0,2)
w.toString
w=A.k4(w)
x=d.h(0,1)
x.toString
x=D.h.ao(w/A.cV5(x),2)
return B.B(x,".",",")+" euro"},
$S:0}
A.cCC.prototype={
$1(d){var x,w=d.h(0,1)
w.toString
x=new B.i_(B.c([d.h(0,3),d.h(0,4),d.h(0,5)],y.m),y.X).gDz()
return A.avj(d,w,x==null?B.a2(B.aU()):x,"")},
$S:0}
A.cCD.prototype={
$1(d){return"cancella "+B.e(d.h(0,1))+B.e(d.h(0,2))},
$S:0}
A.cCE.prototype={
$1(d){return""},
$S:0}
A.cCF.prototype={
$1(d){return"erano "+B.e(d.h(0,1))+" euro"},
$S:0}
A.cCG.prototype={
$1(d){return"a met\xe0"},
$S:0}
A.cCH.prototype={
$1(d){return"mancia di "+B.e(d.h(0,1))+" euro"},
$S:0}
A.cmX.prototype={
$0(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=y.N,j=y.S,i=B.D(k,j)
for(x=B.be(C.ya,0,k),w=J.Z(x.a),x=x.b,v=new B.bK(w,x);v.k();){u=v.c
u=u>=0?new B.d(x+u,w.gu()):B.a2(B.aU())
i.p(0,u.b,u.a)}i.p(0,"un",1)
i.p(0,"una",1)
for(x=B.be(C.dm8,0,k),w=J.Z(x.a),x=x.b,v=new B.bK(w,x);v.k();){u=v.c
u=u>=0?new B.d(x+u,w.gu()):B.a2(B.aU())
t=u.b
s=20+10*u.a
i.p(0,t,s)
for(u=t.length-1,r=s+1,q=1;q<10;++q){p=C.ya[q]
o=q===1
n=o||q===8?D.b.O(t,0,u):t
i.p(0,n+p,s+q)
if(o)i.p(0,n+"un",r)}}k=B.iv(i,k,j)
for(m=1;m<10;++m){l=(m===1?"":C.ya[m])+"cento"
k.p(0,l,m*100)
i.aK(0,new A.cmW(k,l,m))}return k},
$S:457}
A.cmW.prototype={
$2(d,e){var x,w,v
if(e===0)return
x=this.a
w=this.b
v=this.c*100+e
x.p(0,w+d,v)
if(D.b.ab(d,"o"))x.p(0,D.b.O(w,0,w.length-1)+d,v)},
$S:447}
A.cCL.prototype={
$2(d,e){var x=this.a,w=x.a
return x.a=B.B(w,d,e)},
$S:167}
A.cCN.prototype={
$1(d){var x,w,v=C.dDp.h(0,d.toLowerCase()),u=v==null,t=u?$.dPL().n(d.toLowerCase()):null
if(t!=null){u=t.b[1]
x=u.length+1
u=C.VL.h(0,u)
u.toString
this.a.push(G.h1(D.b.O(d,0,x),u,!0))
this.$1(D.b.a5(d,x))
return}w=D.b.F(d,B.b("_(?:Shop|Fondo)$",!0,!1),"")
w=D.b.W(B.B(w,"_"," "))
u=u?G.di(d):v
this.a.push(G.h1(w,u,$.A4().b.j(0,u)||u==="&"))},
$S:19}
A.cCM.prototype={
$1(d){var x
switch(d.h(0,1).toLowerCase()){case"l":x="il "
break
case"dell":x="del "
break
case"all":x="al "
break
default:x="dal "
break}return x},
$S:0}
A.cv6.prototype={
$1(d){return d>=0&&d<this.a.length?this.a[d].c:""},
$S:41}
A.cvf.prototype={
$1(d){var x,w=!1
if(d>=0){x=this.a
if(d<x.length){w=x[d]
w=w.a===F.S&&w.e!=null}}return w?this.a[d]:null},
$S:z+9}
A.cva.prototype={
$2(d,e){return G.eK(F.S,d,e,0,!1,"",!0,!1,!1,null,null,null,!0)},
$S:z+10};(function installTearOffs(){var x=a._static_1
x(A,"eem","e8t",11)
x(A,"een","eek",12)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.iZ,[A.cBi,A.cBq,A.cs2,A.crU,A.csi,A.csc,A.cqj,A.cqk,A.aNM,A.aNN,A.aNO,A.aNX,A.aNY,A.aNZ,A.aO_,A.aO0,A.aO1,A.aO2,A.aO3,A.aNP,A.aNQ,A.aNR,A.aNS,A.aNT,A.aNU,A.aNV,A.aNW,A.cBG,A.cBH,A.cBI,A.cBT,A.cC3,A.cCe,A.cCp,A.cCA,A.cCI,A.cCJ,A.cCK,A.cBJ,A.cBK,A.cBL,A.cBM,A.cBN,A.cBO,A.cBP,A.cBQ,A.cBR,A.cBS,A.cBU,A.cBV,A.cBW,A.cBX,A.cBY,A.cBZ,A.cC_,A.cC0,A.cC1,A.cC2,A.cC4,A.cC5,A.cC6,A.cC7,A.cC8,A.cC9,A.cCa,A.cCb,A.cCc,A.cCd,A.cCf,A.cCg,A.cCh,A.cCi,A.cCj,A.cCk,A.cCl,A.cCm,A.cCn,A.cCo,A.cCq,A.cCr,A.cCs,A.cCt,A.cCu,A.cCv,A.cCw,A.cCx,A.cCy,A.cCz,A.cCB,A.cCC,A.cCD,A.cCE,A.cCF,A.cCG,A.cCH,A.cCN,A.cCM,A.cv6,A.cvf])
x(B.lM,[A.cBF,A.cBE,A.cBj,A.cBk,A.cBl,A.cBw,A.cBx,A.cBy,A.cBz,A.cBA,A.cBB,A.cBC,A.cBD,A.cBm,A.cBn,A.cBo,A.cBp,A.cBr,A.cBs,A.cBt,A.cBu,A.cBv,A.crY,A.cr8,A.cr9,A.cra,A.crb,A.crc,A.crd,A.cre,A.crg,A.crh,A.cri,A.crj,A.crk,A.crl,A.cq9,A.crm,A.crn,A.cro,A.crP,A.crp,A.crr,A.cmW,A.cCL,A.cva])
w(A.a8l,E.qN)
w(A.cmX,B.nI)})()
B.wr(b.typeUniverse,JSON.parse('{"a8l":{"qN":[]}}'))
var y=(function rtii(){var x=B.a6
return{w:x("X<i,i>"),I:x("X<i,l>"),Y:x("G<cN>"),s:x("G<i>"),t:x("G<av>"),m:x("G<i?>"),X:x("i_<i>"),a:x("+(cN,i(dT))"),g:x("cN"),F:x("cA"),N:x("i"),D:x("av"),i:x("kp"),S:x("l")}})();(function constants(){var x=a.makeConstList
C.cSO=x(["konto","giro","banc","conto","account","bank","checking"],y.s)
C.cNu=x(["conto corrente","conto bancario","conto in banca","conto","conto principale","banca","carta di debito","bancomat","carta"],y.s)
C.dOZ=new E.fQ("main","account_balance_rounded",C.cSO,C.cNu)
C.dtP=x(["bargeld","bar","contant","cash","portafogli","efectivo"],y.s)
C.cDy=x(["contanti","contante","cash","portafoglio","portafogli"],y.s)
C.dP_=new E.fQ("cash","mdi_cash",C.dtP,C.cDy)
C.dw7=x(["tagesgeld","spar","rispar","saving","librett","deposit","salvad"],y.s)
C.dmv=x(["conto risparmio","conto risparmi","conto di risparmio","conto deposito","conto dei risparmi","risparmi","risparmio","libretto","libretto di risparmio","libretto postale","salvadanaio"],y.s)
C.dP8=new E.fQ("savings","",C.dw7,C.dmv)
C.dar=x(["paypal","pay pal","conto paypal","conto pay pal"],y.s)
C.dP7=new E.fQ("paypal","",K.m9,C.dar)
C.cuo=x(["carta di credito","visa","mastercard"],y.s)
C.dPc=new E.fQ("credit","",M.OQ,C.cuo)
C.cKw=x(["depot","broker","azioni","investiment","borsa","aktien","etf"],y.s)
C.duk=x(["broker","conto titoli","investimenti","deposito titoli"],y.s)
C.dP2=new E.fQ("stocks","",C.cKw,C.duk)
C.cEy=x([C.dOZ,C.dP_,C.dP8,C.dP7,C.dPc,C.dP2],B.a6("G<fQ>"))
C.ya=x(["zero","uno","due","tre","quattro","cinque","sei","sette","otto","nove","dieci","undici","dodici","tredici","quattordici","quindici","sedici","diciassette","diciotto","diciannove"],y.s)
C.cHg=x(["","","due","tre","quattro","cinque","sei","sette","otto","nove","dieci"],y.s)
C.dm8=x(["venti","trenta","quaranta","cinquanta","sessanta","settanta","ottanta","novanta"],y.s)
C.euV=new B.ay(["food","Spesa",35,"spesa, la spesa, supermercato, alimentari, generi alimentari, cibo, mercato, dispensa"])
C.evk=new B.ay(["eat","Ristoranti",16,"ristoranti, ristorante, mangiare fuori, bar, bar e ristoranti, bar ristoranti, caff\xe8, colazioni, pranzi, cene, pranzi e cene, uscite a cena"])
C.ewM=new B.ay(["care","Igiene",14,"igiene, bellezza, cosmetici, cura personale, cura del corpo, profumeria, estetica"])
C.euP=new B.ay(["hair","Parrucchiere",25,"parrucchiere, barbiere, capelli"])
C.euX=new B.ay(["clothes","Vestiti",45,"vestiti, abbigliamento, moda, vestiario"])
C.ewd=new B.ay(["shoes","Scarpe",65,"scarpe, calzature"])
C.exr=new B.ay(["jewelry","Gioielli",60,"gioielli, gioielleria, accessori"])
C.evi=new B.ay(["tech","Tecnologia",60,"tecnologia, elettronica, informatica, computer, tecnica"])
C.evM=new B.ay(["phone","Telefono",20,"telefono, cellulare, telefonia, internet e mobile, internet e telefono"])
C.euC=new B.ay(["photo","Fotografia",80,"fotografia, foto"])
C.ewq=new B.ay(["music","Musica",40,"musica, strumenti musicali"])
C.evn=new B.ay(["gaming","Videogiochi",45,"videogiochi, giochi, gaming"])
C.ewL=new B.ay(["office","Ufficio",15,"ufficio, lavoro, cancelleria, cartoleria"])
C.evS=new B.ay(["school","Scuola",30,"scuola, studio, studi, universit\xe0, uni, istruzione, formazione, corsi"])
C.ewx=new B.ay(["books","Libri",15,"libri, lettura"])
C.ew1=new B.ay(["home","Pulizia",18,"pulizia, pulizie, casalinghi, casa"])
C.ewE=new B.ay(["kitchen","Cucina",30,"cucina"])
C.evI=new B.ay(["decor","Arredo",35,"arredo, arredamento, decorazioni"])
C.exd=new B.ay(["furniture","Mobili",70,"mobili, arredamento, arredo"])
C.evd=new B.ay(["tools","Fai da te",25,"fai da te, bricolage, attrezzi, ferramenta, lavori in casa, riparazioni, ristrutturazione"])
C.euB=new B.ay(["garden","Giardino",25,"giardino, giardinaggio, piante"])
C.euz=new B.ay(["crafts","Lavoretti",15,"lavoretti, creativit\xe0, cucito"])
C.euA=new B.ay(["hobby","Hobby",30,"hobby, passioni, passatempi"])
C.ew6=new B.ay(["fun","Tempo libero",25,"tempo libero, tempo libero e hobby, svago, divertimento, intrattenimento, uscite"])
C.ewB=new B.ay(["party","Feste",30,"feste, festa, serate"])
C.ewg=new B.ay(["sport","Sport",35,"sport, palestra, fitness, allenamento"])
C.evP=new B.ay(["outdoor","Montagna",50,"montagna, campeggio, escursioni"])
C.ewm=new B.ay(["bike","Bici",40,"bici, bicicletta, ciclismo"])
C.ewy=new B.ay(["fuel","Benzina",50,"benzina, carburante, rifornimento, gasolio"])
C.ex2=new B.ay(["parking","Parcheggio",5,"parcheggio, parcheggi, sosta"])
C.euJ=new B.ay(["car","Auto",80,"auto, macchina, automobile, veicolo, moto"])
C.ewc=new B.ay(["transit","Trasporti",12,"trasporti, trasporto, mezzi, mezzi pubblici, trasporti pubblici, mobilit\xe0, spostamenti, taxi"])
C.eue=new B.ay(["travel","Viaggi",180,"viaggi, viaggio, vacanze, vacanza, ferie"])
C.exs=new B.ay(["kids","Bambini",25,"bambini, bambino, bambina, figli, figlio, figlia, bimbi, bimbo, bimba, famiglia, neonato"])
C.ex7=new B.ay(["toys","Giocattoli",20,"giocattoli"])
C.eve=new B.ay(["pets","Animali",30,"animali, animali domestici, animale"])
C.eux=new B.ay(["health","Salute",22,"salute, farmacia, medico, medici, sanit\xe0, medicine, benessere"])
C.ewn=new B.ay(["subs","Abbonamenti",13,"abbonamenti, abbonamento, abbonamenti e contratti"])
C.ew5=new B.ay(["gifts","Regali",30,"regali, regalo, donazioni, beneficenza"])
C.evm=new B.ay(["smoke","Tabacco",6,"tabacco, fumo, sigarette, tabacchi"])
C.evT=new B.ay(["power","Elettricit\xe0",70,"elettricit\xe0, luce, energia, gas, luce e gas, corrente"])
C.ev6=new B.ay(["housing","Casa",300,"casa, casa e affitto, affitto, abitazione, mutuo, bollette, utenze, spese fisse"])
C.eur=new B.ay(["insurance","Assicurazioni",60,"assicurazioni, assicurazione, polizze"])
C.ewp=new B.ay(["savings","Risparmi",100,"risparmi, risparmio, investimenti"])
C.ew4=new B.ay(["income","Stipendio",1800,"stipendio, salario, entrate, paga"])
C.exh=new B.ay(["post","Posta",8,"posta, spedizioni"])
C.evr=new B.ay(["gov","Tasse",40,"tasse, imposte, burocrazia, multe"])
C.dwI=x([C.euV,C.evk,C.ewM,C.euP,C.euX,C.ewd,C.exr,C.evi,C.evM,C.euC,C.ewq,C.evn,C.ewL,C.evS,C.ewx,C.ew1,C.ewE,C.evI,C.exd,C.evd,C.euB,C.euz,C.euA,C.ew6,C.ewB,C.ewg,C.evP,C.ewm,C.ewy,C.ex2,C.euJ,C.ewc,C.eue,C.exs,C.ex7,C.eve,C.eux,C.ewn,C.ew5,C.evm,C.evT,C.ev6,C.eur,C.ewp,C.ew4,C.exh,C.evr],B.a6("G<+(i,i,u,i)>"))
C.dF6={"la met\xe0":0,"met\xe0":1,"un terzo":2,"la terza parte":3,"un quarto":4,"la quarta parte":5,"un quinto":6,"un sesto":7,"due terzi":8,"tre quarti":9}
C.dzW=new B.X(C.dF6,[2,2,3,3,4,4,5,6,1.5,1.3333333333333333],B.a6("X<i,ek>"))
C.dF3={"(?:five|5)\\s+guys":0,"trading\\s+212":1,"now\\s+tv":2,"ho\\.?\\s+mobile":3,"very\\s+mobile":4,"wind\\s*(?:3|tre)":5,"(?:modello|rimborso(?:\\s+del)?)\\s+730":6,"(?:office|microsoft)\\s+365":7,"(?:da|di|era)\\s+mango(?=\\W|$)(?!\\s+\\d+\\s+chil)":8,"da\\s+limoni":9,"(?:donato|offerta|donazione)\\s+al\\s+fai":10,"l'altro\\s+ieri|ieri\\s+l'altro|l'altroieri|altro\\s+ieri|avant'?ieri":11,"pi[u\xf9]\\s+o\\s+meno|e\\s+qualcosa|e\\s+rotti|e\\s+passa|o\\s+gi[u\xf9]\\s+di\\s+l[i\xec]":12,"(?:un\\s+|mezz[oa]\\s+|due\\s+|tre\\s+|quattro\\s+|cinque\\s+|\\d+\\s+)?(?:chil[oi]|kg|ett[oi]|litr[oi])\\s+(?:e\\s+mezzo\\s+)?(?:di|d')(?!\\s*\\d)":13,"mezz'?\\s*(?:chilo|etto|litro|ora)":14,"un\\s+paio\\s+di\\s+(?=euro)":15,"un\\s+paio\\s+di(?=.*\\d\\s*(?:\u20ac|euro)?\\s*(?:l'un|ciascun|cadaun|al\\s+paio|al\\s+pezzo))":16,"un\\s+paio\\s+di":17,"una\\s+decina(?:\\s+di)?":18,"una\\s+quindicina(?:\\s+di)?":19,"una\\s+ventina(?:\\s+di)?":20,"una\\s+trentina(?:\\s+di)?":21,"una\\s+quarantina(?:\\s+di)?":22,"una\\s+cinquantina(?:\\s+di)?":23,"una\\s+sessantina(?:\\s+di)?":24,"un\\s+centinaio(?:\\s+di)?":25,"mezz(?:o|')\\s*euro":26,"al\\s+(?:cinquanta|50)\\s+(?:per\\s*cento|%)|fifty\\s+fifty":27,"(?:il|lo|un|uno|del|l'|dell'|col|con\\s+il)\\s*\\S+\\s+per\\s*cento(?:\\s+di\\s+sconto)?":28,"d'accordo|a\\s+proposito|per\\s+dire|niente\\s+male":29}
C.dA_=new B.X(C.dF3,["Five_Guys","Trading_212","Now_TV","Ho_Mobile","Very_Mobile","WindTre","rimborso spese","abbonamento","da Mango_Shop","da Limoni_Shop","donazione Fai_Fondo","altroieri"," "," "," ","2 ","2"," ","10","15","20","30","40","50","60","100","50 centesimi","a met\xe0"," "," "],y.w)
C.dKs={lunedi:0,martedi:1,mercoledi:2,giovedi:3,venerdi:4,sabato:5,domenica:6,sabati:7,domeniche:8}
C.q3=new B.X(C.dKs,[1,2,3,4,5,6,7,6,7],y.I)
C.dHL={"(?:ogni|al) trimestre|trimestral(?:e|i|mente)":0,"(?:ogni|al) semestre|semestral(?:e|i|mente)|(?:2|due) volte al(?: l)? anno":1,"quindicinale|(?:2|due) volte al mese|bisettimanale":2,"bimestral(?:e|i|mente)|ogni bimestre":3,"(?:(?:(?:una volta|1 volta) )?(?:al|ogni) mese|tutti i mesi|di ogni mese|mensil(?:e|i|mente)|mese per mese)":4,"ogni settimana|tutte le settimane|(?<!spesa )settimanale|settimanalmente|(?:una volta )?(?:a|alla) settimana":5,"ogni giorno|tutti i giorni|giornalier[oa]|quotidianamente|al giorno":6,"(?:(?:(?:una volta|1 volta) )?(?:al(?: l)?|ogni) anno|al anno|tutti gli anni|annual(?:e|i|mente))":7,"(?:(?:ee|era|come) )?(?:un |una )?(?:spesa|costo|pagamento|movimento|addebito) (?:fiss[oa]|ricorrente|periodic[oa])|(?:ee |come )(?:un |una )?(?:ricorrente|fiss[oa])|ricorrente|domiciliat[oa]":8}
C.dAb=new B.X(C.dHL,[H.kK,H.kL,H.kJ,I.qw,H.f_,H.kI,H.kH,H.kM,H.f_],B.a6("X<i,+(e4,l)>"))
C.dLY={l:0,un:1,d:2,dell:3,all:4,nell:5,dall:6,sull:7,coll:8,quell:9,quest:10,c:11,m:12,s:13,t:14,anch:15,dev:16,quant:17,tutt:18,altr:19,v:20}
C.VL=new B.X(C.dLY,["l","un","di","del","al","nel","dal","sul","col","quel","questo","ci","mi","si","ti","anche","deve","quanto","tutto","altro","vi"],y.w)
C.dEI={uovo:0,regali:1,telefoni:2,persone:3,piante:4,corone:5,poltrone:6,pesche:7,pesca:8,corsa:9,corse:10,luca:11,multi:12,andrea:13,asciugamani:14,cinesi:15,uomini:16,cinema:17,offerte:18,aerei:19,amici:20,padelle:21,scale:22,spese:23,sale:24,sala:25,pere:26,pero:27,case:28,caso:29,more:30,gonfiabili:31,penne:32,mele:33,monete:34,guanti:35,maglioni:36,maglione:37,segale:38,canzoni:39}
C.dAO=new B.X(C.dEI,["uova","regalo","telefono","persona","pianta","corona","poltrona","pesche","pesche","corsa","corsa","luca","multi","andrea","asciugamano","cinesi","uomo","cinema","offerta","aereo","amico","padella","scala","spesa","sale","sala","pera","pero_","casa","caso","mora","gonfiabile","penna","mela","moneta","guanto","maglione","maglione","segale","canzone"],y.w)
C.dHl={"\xe8":0,"e'":1,"c'\xe8":2,"cos'\xe8":3,"com'\xe8":4,"dov'\xe8":5,"cio\xe8":6,"c'era":7,"com'era":8,"cos'era":9,"quant'\xe8":10,"quant'era":11,"t\xe8":12,the:13,"th\xe8":14,"pap\xe0":15,"d\xe0":16,"s\xec":17,"l\xe0":18,"l\xec":19,"po'":20}
C.dDp=new B.X(C.dHl,["ee","ee","ee","ee","ee","ee","cioe","era","era","era","ee","era","teh","teh","teh","papa_","da_","si_","la_","li_","po"],y.w)
C.dKJ={gennaio:0,febbraio:1,marzo:2,aprile:3,maggio:4,giugno:5,luglio:6,agosto:7,settembre:8,ottobre:9,novembre:10,dicembre:11}
C.ks=new B.X(C.dKJ,[1,2,3,4,5,6,7,8,9,10,11,12],y.I)
C.dJu={due:0,tre:1,quattro:2,cinque:3,sei:4,sette:5,otto:6,nove:7,dieci:8}
C.dDF=new B.X(C.dJu,[2,3,4,5,6,7,8,9,10],y.I)
C.dTQ=new B.d(F.lG,"(?:(?:e|pi\xf9|con|ho lasciato|abbiamo lasciato|un|il) )*{p} ?(?:%|per ?cento) di mancia")
C.dUz=new B.d(F.en,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:eravamo|siamo|eravamo andati|siamo andati) (?:in )?{n}(?: (?:persone|amici|amiche|collegh[ie]|coinquilin[ie]|fratelli|sorelle))?(?: a (?:partecipare|dividere|pagare))?(?! ?(?:\u20ac|euro))|(?:in )?{n} (?:persone|amici|amiche)|(?<=, ?)in {n}(?= ?,| ?$)|(?<=\\d(?: euro)? )in {n}(?= ?$)")
C.dUR=new B.d(F.fV,"(?:(?:e|pi\xf9|con|ho|abbiamo|lasciato|dato|messo|altri) )*{s} (?:di|per la|per le) (?:mancia|spedizione|spese di spedizione|consegna)")
C.dV5=new B.d(F.el,"(?:(?:e|ma|con|col|c'era|avevo|avevano|aveva|meno|in|mi|hanno|ha|fatto|scontat[oaie]|ridott[oaie]|era|erano|al|saldo|la tessera|sconto|del|di|un|uno|il|lo|dell') ?)*{p} ?(?:%|per ?cento)(?: (?:di (?:sconto|ribasso)|in meno|scontat[oaie]))?(?! (?:di (?:mancia|iva)|in pi\xf9))")
C.dWD=new B.d(F.eo,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:(?:lo|la|li|le|l'|ce |va|poi|abbiamo|ho|facciamo|fatt[oaie]|pagat[oaie]|paghiamo|divis[oaie]|dividiamo|smezziamo) ?)*(?:a met\xe0|alla romana|in parti uguali|met\xe0 per uno|(?:ognuno|ciascuno) (?:paga |ha pagato |mette )?(?:per s\xe9|la sua parte|il suo|la sua|(?:la )?met\xe0)|divis[oaie]|dividiamo|divido|abbiamo diviso|smezzat[oaie]|condivis[oaie]|{who} (?:mi )?(?:ha pagato|paga|mette|d\xe0|ha dato|ha messo) la sua parte)")
C.dX8=new B.d(F.fV,"(?:e |pi\xf9 )?(?:con |la )*(?:consegna|spedizione)(?: (?:di|a|da))? {s}")
C.dY5=new B.d(F.el,"meno {f}")
C.e_l=new B.d(F.cK,"(?:dopo|gi\xe0 tolto) (?:(?:lo|uno) )?sconto di {s}")
C.e0s=new B.d(F.e2,"(?:con|tra|fra) (?!(?:la carta|carta|contanti|il|lo|la|un|una|i|le|gli|satispay|paypal|bancomat) ?)(?:mio |mia )?[a-z\xe0-\xff]+(?:, ?(?:mio |mia )?[a-z\xe0-\xff]+)*(?: e (?!io)(?:mio |mia )?[a-z\xe0-\xff]+)?")
C.e0S=new B.d(F.fT,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:(?:io|solo|la mia parte|\xe8|era|pago|ho pagato|metto|ho messo|pagato|ne) )*(?<!seconda ){f}(?: (?:\xe8 mio|\xe8 mia|\xe8 il mio|lo pago io|la pago io|lo metto io|la metto io|tocca a me))?(?: (?:di|del|della|dello|dei)(?= ))?(?! (?:chilo|litro|kg|ora|prezzo|di (?:chilo|litro|ora)))")
C.e2K=new B.d(F.e2,"(?:mio |mia )?[a-z\xe0-\xff]+(?= e io)|(?<=io e )(?:mio |mia )?[a-z\xe0-\xff]+")
C.e2O=new B.d(F.ds,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:(?:me l'|me li |me le |l'|li |le )?(?:ho|hanno|\xe8|sono)? ?)?(?:ridott|ribassat|scontat|mess|pres|pagat|fatt|comprat|abbassat|trovat|lasciat|sces|cost)[oaie] (?:solo )?a {s}")
C.e3f=new B.d(F.cJ,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:mi|me ne) (?:paga|pagano|pagher\xe0|mette|mettono|metter\xe0|copre|coprono|d\xe0|danno|rid\xe0|ridanno|rende|rendono|restituisce|restituiscono|rimborsa|rimborsano|deve|devono|versa|manda|ha pagato|hanno pagato|ha messo|hanno messo|ha dato|hanno dato|ha ridato|hanno ridato|ha reso|ha restituito|hanno restituito|ha rimborsato|hanno rimborsato|ha versato|ha mandato|ha coperto|ha fatto avere|fa avere) {s} (?:a testa|ciascuno) in {n}")
C.e4j=new B.d(F.cK,"(?:e |ma )?(?:ognuno|ciascuno) (?:ha pagato|paga|mette|ha messo) (?:il suo|la sua(?: parte)?)(?=.*\\d)")
C.e4T=new B.d(F.cK,"la mia parte (?:del|della|di)(?= )")
C.e5M=new B.d(F.em,"(?:e )?(?:ho )?(?:dato|pagato)(?: con)? (?:(?:una banconota|un pezzo|uno) da )?{s}(?= ?,|(?: (?:in|a|al|alla) [a-z\xe0-\xff]+)? ?,)")
C.e6E=new B.d(F.el,"(?:con|col|c.era) (?:il|un) {s} di sconto")
C.e7K=new B.d(F.cJ,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?<g>(?:mi[oa] )?[a-z\xe0-\xff]+ e (?:mi[oa] )?(?!io)[a-z\xe0-\xff]+) (?:mi |me ne )?(?:paga|pagano|pagher\xe0|mette|mettono|metter\xe0|copre|coprono|d\xe0|danno|rid\xe0|ridanno|rende|rendono|restituisce|restituiscono|rimborsa|rimborsano|deve|devono|versa|manda|ha pagato|hanno pagato|ha messo|hanno messo|ha dato|hanno dato|ha ridato|hanno ridato|ha reso|ha restituito|hanno restituito|ha rimborsato|hanno rimborsato|ha versato|ha mandato|ha coperto|ha fatto avere|fa avere) {s} (?:a testa|ciascuno|l.uno)")
C.e8u=new B.d(F.en,"(?:in|per) {n}(?= \\d)")
C.e8K=new B.d(F.cw,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:ognuno|ciascuno) (?:ha messo |mette |ha pagato |paga )?{s}")
C.ebF=new B.d(F.fW,"(?:tra|fra) (?:noi )?{n}(?: (?:persone|amici|amiche))?(?= ?,|$)")
C.ebI=new B.d(F.fU,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:alla cassa )?(?:scontat[oaie] (?:di|per)|(?:mi |me ne |ci )?(?:hanno|ha) (?:tolto|scalato|scontato|abbonato)|rimborsat[oi]|mi (?:hanno|ha) (?:ridato|restituito|rimborsato)|(?:con (?:la tessera|i punti|i buoni) )?meno|ho dato dentro .{0,24}? per) {s}(?! (?:di (?!buon|sconto|resto)|per ))(?: (?:di|per) (?:buon[oi]|sconto)(?: pasto)?)?")
C.ec9=new B.d(F.fU,"(?:(?:e|ma|con|usando|ho usato|avevo|avevamo|c'era|meno|un|uno|una|lo|il|la|mi|ci|hanno|ha|fatto|scontat[oaie]) )*(?:(?<=(?:con|un|una|lo|il|la|usato|usando|avevo|avevamo) )(?:buono|buono sconto|buono regalo|coupon|bonus|sconto(?: (?:soci|fedelt\xe0|tessera|studenti))?|gift card|carta regalo)(?: (?:di|da))? {s}(?=$| ?,| (?:e|ma) |\\s*$)|(?:sconto|ribasso)(?: (?:soci|fedelt\xe0|tessera|studenti))? di {s}|{s} (?:di|con (?:il|un)|per (?:il|lo)|in) (?:sconto|buon[oi](?: pasto)?|coupon|bonus|punti|ribasso|meno))")
C.ecB=new B.d(F.eo,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*met\xe0 io,? (?:e )?met\xe0 {who}")
C.ecD=new B.d(F.eo,"(?:tutti uguale|in modo equo)")
C.ecV=new B.d(F.cw,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:di cui |solo )?(?:(?:la mia (?:parte|quota|met\xe0)|la (?:parte|quota) mia|il mio(?: conto)?|la mia|a me) ?,? ?(?:(?:\xe8|era|sono|erano|fa|viene|vengono|tocca|toccano|spetta|spettano) )?(?:di )?(?:solo )?|mi (?:tocca|toccano) |(?:io )?(?:ne |ci )?(?:pago|metto|ho messo|ho pagato|ho messi|ho pagati) (?:solo |soltanto |io )|io (?:ne |ci )?(?:pago|metto|ho messo|ho pagato|ho messi) (?:solo )?|ho messo io |ne (?:pago|metto|ho messi|ho pagati) (?:solo )?|noi (?:ne |ci )?(?:mettiamo|paghiamo|abbiamo messo) |io (?:solo )?){s}(?: (?:a testa|di quelli))?")
C.ee8=new B.d(F.cJ,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:di cui )?(?:{who} (?:mi |me ne |me li |ne |ci )?(?:paga|pagano|pagher\xe0|mette|mettono|metter\xe0|copre|coprono|d\xe0|danno|rid\xe0|ridanno|rende|rendono|restituisce|restituiscono|rimborsa|rimborsano|deve|devono|versa|manda|ha pagato|hanno pagato|ha messo|hanno messo|ha dato|hanno dato|ha ridato|hanno ridato|ha reso|ha restituito|hanno restituito|ha rimborsato|hanno rimborsato|ha versato|ha mandato|ha coperto|ha fatto avere|fa avere) (?:(?:gi\xe0|ancora|solo|indietro|un bonifico di|la sua parte|la sua quota)~)*{s}(?: (?:indietro|di quelli))?(?! (?:per|di) )|(?:mi|me ne|me li) (?:paga|pagano|pagher\xe0|mette|mettono|metter\xe0|copre|coprono|d\xe0|danno|rid\xe0|ridanno|rende|rendono|restituisce|restituiscono|rimborsa|rimborsano|deve|devono|versa|manda|ha pagato|hanno pagato|ha messo|hanno messo|ha dato|hanno dato|ha ridato|hanno ridato|ha reso|ha restituito|hanno restituito|ha rimborsato|hanno rimborsato|ha versato|ha mandato|ha coperto|ha fatto avere|fa avere) (?:gi\xe0 |ancora |indietro )?{s}(?: indietro)?(?! (?:per|di) )|{who} mi ha fatto un bonifico di {s}|(?:un [a-z\xe0-\xff]+(?= era per)|uno|una|(?:il|la|i|le|quello|quella) [a-z\xe0-\xff]+ di (?!me){who}) (?:di {who} )?(?:era|erano|\xe8|sono)(?: (?:di|per) {who})?,? ?{s}|{s} (?:li|le|me li|l') ?(?:paga|pagano|pagher\xe0|mette|mettono|metter\xe0|copre|coprono|d\xe0|danno|rid\xe0|ridanno|rende|rendono|restituisce|restituiscono|rimborsa|rimborsano|deve|devono|versa|manda|ha pagato|hanno pagato|ha messo|hanno messo|ha dato|hanno dato|ha ridato|hanno ridato|ha reso|ha restituito|hanno restituito|ha rimborsato|hanno rimborsato|ha versato|ha mandato|ha coperto|ha fatto avere|fa avere) {who}|(?:meno )?{s} (?:che )?(?:sono|erano) (?:di|per) (?!me)(?<p>{who})(?= ?,|$))")
C.eeu=new B.d(F.cK,"un giro a testa")
C.ef8=new B.d(F.iu,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:{f} (?:la|lo|li|me la|me lo) (?:paga|pagano|pagher\xe0|mette|mettono|metter\xe0|copre|coprono|d\xe0|danno|rid\xe0|ridanno|rende|rendono|restituisce|restituiscono|rimborsa|rimborsano|deve|devono|versa|manda|ha pagato|hanno pagato|ha messo|hanno messo|ha dato|hanno dato|ha ridato|hanno ridato|ha reso|ha restituito|hanno restituito|ha rimborsato|hanno rimborsato|ha versato|ha mandato|ha coperto|ha fatto avere|fa avere) (?:il |la )?{who}|{who} (?:mi |me ne |ne )?(?:(?:ha|hanno) gi\xe0 (?:dato|pagato|messo|reso)|(?:paga|pagano|pagher\xe0|mette|mettono|metter\xe0|copre|coprono|d\xe0|danno|rid\xe0|ridanno|rende|rendono|restituisce|restituiscono|rimborsa|rimborsano|deve|devono|versa|manda|ha pagato|hanno pagato|ha messo|hanno messo|ha dato|hanno dato|ha ridato|hanno ridato|ha reso|ha restituito|hanno restituito|ha rimborsato|hanno rimborsato|ha versato|ha mandato|ha coperto|ha fatto avere|fa avere)) (?:(?:la sua|la mia) (?=met\xe0))?{f}|(?:mi|me ne) (?:paga|pagano|pagher\xe0|mette|mettono|metter\xe0|copre|coprono|d\xe0|danno|rid\xe0|ridanno|rende|rendono|restituisce|restituiscono|rimborsa|rimborsano|deve|devono|versa|manda|ha pagato|hanno pagato|ha messo|hanno messo|ha dato|hanno dato|ha ridato|hanno ridato|ha reso|ha restituito|hanno restituito|ha rimborsato|hanno rimborsato|ha versato|ha mandato|ha coperto|ha fatto avere|fa avere) {f}(?: {who})?)")
C.eic=new B.d(F.ds,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:(?:con|al) )?(?:(?:lo|il codice|il) sconto(?: (?:soci|fedelt\xe0|tessera|studenti))?|(?:col|con il) codice|alla fine|in tutto|alla cassa|in saldo|in offerta|in sconto|in promozione|adesso|ora)~(?:(?:erano|era|sono|\xe8|fanno|fa|viene|vengono|ho|l'ho|li ho|le ho|pagat[oaie]|a) ?)*{s}(?! (?:di|in meno))")
C.eim=new B.d(F.iw,"(?:che )?(?:costava(?:no)?|veniva(?:no)?|stava(?:no)?)(?: a)?(?= {s})")
C.el8=new B.d(F.em,"(?:e )?(?:ho )?pagat[oaie] con (?:(?:una banconota|uno) da )?{s}(?= ?$)")
C.elt=new B.d(F.cJ,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:i miei |le mie |i |le |gli )?{n} (?:amic[hie]+|collegh?[ie]|coinquilin[ie]|fratelli|sorelle|cugin[ie]) (?:mi |me ne )?(?:paga|pagano|pagher\xe0|mette|mettono|metter\xe0|copre|coprono|d\xe0|danno|rid\xe0|ridanno|rende|rendono|restituisce|restituiscono|rimborsa|rimborsano|deve|devono|versa|manda|ha pagato|hanno pagato|ha messo|hanno messo|ha dato|hanno dato|ha ridato|hanno ridato|ha reso|ha restituito|hanno restituito|ha rimborsato|hanno rimborsato|ha versato|ha mandato|ha coperto|ha fatto avere|fa avere) {s} (?:a testa|ciascuno|ognuno|l.uno)")
C.emD=new B.d(L.nY,"(?:e )?(?:(?:da )?(?:divis[oaie]|dividere|divido|dividiamo) )?(?:con|tra me e|fra me e|io e) (?:(?:altri|altre|i miei|le mie|i|le|gli) )?{n} (?:amic[hie]+|collegh?[ie]|coinquilin[ie]|fratelli|sorelle|cugin[ie]|persone)|(?:e )?(?:io e|con) altr[ie] {n}")
C.emE=new B.d(F.fW,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:(?:ce |lo|la|li|le|l'|da|siamo|abbiamo|va|poi) ?)*(?:(?:divi[ds][a-z]*|fatt[oa] alla romana|alla romana) (?:(?:per|in|tra|fra) )?|(?:divi[ds][a-z]*|sparti(?:t[oa]|re|amo)|condivis[oaie]|paghiamo|pagat[oaie]|smezzat[oa]) (?:(?:tutto|alla romana|il conto|equamente) )?(?:per|in|tra|fra) )(?:(?:noi|i) )?{n}(?: (?:parti|persone|amici|amiche))?(?! ?(?:\u20ac|euro))")
C.emL=new B.d(F.cw,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:a testa|a persona) (?:sono |fanno |viene |vengono )?{s}(?= ?,|$)")
C.enE=new B.d(F.iv,"(?:e )?(?:(?:mi (?:ha|hanno) dato )?{s} di resto|(?:il )?resto (?:di |era |sono )?{s})")
C.eok=new B.d(F.cK,"(?:(?:il|un) )?conto(?: (?:era|\xe8|sono|erano|di|in)(?= )| del(?:la)?| lo)?")
C.ep0=new B.d(F.cw,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:(?:sono|fanno|fa|viene|vengono|erano) )?(?:(?:a testa|ciascuno|ognuno|a persona) {s}|{s} (?:a testa|ciascuno|ognuno|a persona|per uno|a cranio)|{s} (?:sono miei|sono i miei|\xe8 mio))")
C.epV=new B.d(F.ds,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:(?:li |le )?ho |l.ho )?pagat[oaie] (?:solo )?{s} (?:con lo sconto|in saldo|in offerta|scontat[oaie])")
C.eqD=new B.d(F.jP,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:che )?(?:(?:prima|normalmente|di solito|invece di|al posto di|di listino|invece che|anzich\xe9|(?:il )?prezzo (?:pieno|originale|intero)(?: era)?) )+(?:(?:costava(?:no)?|veniva(?:no)?|stava(?:no)?|era(?:no)?|a) )*{s}")
C.erv=new B.d(F.e2,"con (?:il mio|la mia) [a-z\xe0-\xff]+")
C.erw=new B.d(F.cw,"(?:(?:e|quindi|il conto|lo|la|abbiamo) )*divis[oaie] (?:in|per|tra) (?:due|tre|quattro|cinque|sei|sette|otto|nove|dieci|\\d) ?,? ?(?:quindi )?(?:sono|fanno|fa|viene|vengono) {s}")
C.esl=new B.d(F.em,"(?<=pagato .{1,25})con (?:(?:una banconota|uno) da )?{s}")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"f3D","dSS",()=>{var w="assicurazione"
return B.c([E.aT("^\\W*(?:(?:e|anche|poi|ah|inoltre) )*(?:ho |abbiamo )(?:vinto|venduto|reso|restituito) [^\\d,\u20ac$]*?(?:ma|e|poi) (?:ho )?(?:pagato|comprato|preso) (?!{s})",""),E.aT("(?:rimborso|restituzione) (?:del prestito|del mutuo)","prestito"),E.aT("entrat[ae] (?:al |alla |allo |all'|agli |in )","biglietto "),E.aT("(?:per )?(?:festeggiare|festeggiando) (?:(?:la|una) vendita|(?:che )?ho (?:venduto|vinto|incassato))[^\\d,\u20ac$]*",""),E.aT("(?:perch\xe9|siccome|visto che) ho (?:reso|restituito|rimandato) (?:l'|gli |le |il |la |i )(?:altr[oaie]|vecchi[oaie]?|prim[oaie])",""),E.aT("(?:ho )?(?:guadagnato|perso|preso) (?:peso|chili|tempo|muscoli)(?: (?:quindi|cos\xec))?",""),E.aT("(?:per )?(?:festeggiare|festeggiando) (?:il |la |lo |un |una |le |l')(?:mi[oa] )?(?:bonus|premio|tredicesima|quattordicesima|stipendio|rimborso|mance|vincita|promozione|aumento|liquidazione)(?: (?:del|della|delle|dell'|di) ?(?:lavoro|azienda|natale|tasse|produzione))?",""),E.aT("(?:con|coi) (?:i )?soldi (?:del|della|dello|delle|dell') ?(?:mi[oa] )?(?:bonus|premio|tredicesima|quattordicesima|stipendio|rimborso|mance|vincita|promozione|aumento|liquidazione)(?: (?:del|della|delle|dell'|di) ?(?:lavoro|azienda|natale|tasse|produzione))?",""),E.aT("(?:con|col) (?:il |la |lo |le )?(?:mi[oa] )?(?:bonus|premio|tredicesima|quattordicesima|stipendio|rimborso|mance|vincita|promozione|aumento|liquidazione)(?: (?:del|della|delle|dell'|di) ?(?:lavoro|azienda|natale|tasse|produzione))?",""),E.aT("(?:ho )?(?:speso|usato) (?:il|la|lo|le) (?:mi[oa] )?(?:bonus|premio|tredicesima|quattordicesima|stipendio|rimborso|mance|vincita|promozione|aumento|liquidazione)(?: (?:del|della|delle|dell'|di) ?(?:lavoro|azienda|natale|tasse|produzione))? (?:per|in)","speso"),E.aT("impost[ae] sul(?: reddito|la casa|l'auto)","tasse"),E.aT("(?:su )?(?:come |per )(?:negoziare|chiedere|contrattare) (?:lo|il|un|l') ?(?:stipendio|aumento)",""),E.aT("(?:su come |per )guadagnare(?: (?:soldi|di pi\xf9))?",""),E.aT("(?:a )?(?:interessi zero|zero interessi|senza interessi|tasso zero)",""),E.aT("(?:era|erano) (?:gi\xe0 |tutt[oi] )?(?:esaurit[oiae]|vendut[oiae]|finit[oiae])(?: (?:allora|quindi|cos\xec))?",""),E.aT("(?:provvigion[ei]|commission[ei]) (?:per |all'|dell'|di |del |della )?(?:agenzia|agente|mediatore)(?: immobiliare)?","affitto agenzia"),E.aT("premio (?:annuale )?(?:dell'|di )assicurazione",w),E.aT("assicurazione (?:annullamento|cancellazione|rimborso)",w),E.aT("(?:spese|costi|costo) (?:di|del|per il) (?:reso|restituzione)","spese di spedizione"),E.aT("(?:ho )?(?:ricevuto|\xe8 arrivat[oa]|mi \xe8 arrivat[oa]) (?:l'ordine|il pacco|un pacco|la bolletta|la fattura|il mio ordine)(?: (?:di|da|del|della))?",""),E.aT("(?:ho |abbiamo )?(?:restituito|riportato|reso) (?:l'|la |il |i |lo )((?:(?:auto|macchina|furgone|scooter|bici|moto|monopattino) (?:a noleggio|noleggiat[oa])|libr[oi] (?:alla|in|della) biblioteca)),?(?: e)?(?: (?:ho )?pagato)?(?= {s}| {w} {s})","$1"),E.aT("(?:(?:ma|che) )?(?:{w} )?me (?:l[oiea]|ne) (?:rid\xe0|rende|restituisce|restituir\xe0|rimborser\xe0|render\xe0|ridar\xe0|rimborsa)(?: (?:dopo|domani|poi|presto))?(?![\\s,]*(?:{s}|(?:la|una) (?:met\xe0|sua|parte)|un terzo))",""),E.aT("(?:(?:ma|che) )?(?:non (?:ancora|me l[oiae] hanno ancora|mi hanno ancora|li hanno ancora)|mai|ancora non) (?:mi hanno )?(?:stat[oiae] )?(?:rimborsat|res|restituit|pagat|ridat|ricevut|vendut)[oiae]",""),E.aT("perch\xe9 (?:me l'|mi |ne )?(?:avevano|hanno|aveva|ha) (?:addebitato|fatto pagare|preso|pagato|prelevato) (?:due volte|il doppio|troppo|di pi\xf9)",""),E.aT("(?:contributo|sussidio|bonus) (?:del|dello|dal) (?:comune|stato|governo)","sussidio"),E.aT("(caparra|cauzione) (?:restituita|resa|ridata|rimborsata)","mi hanno ridato la $1"),E.aT("mi (?:ha|hanno) (?:risarcito|indennizzato)(?: di| con)?","mi hanno rimborsato"),E.aT("(?:ho tirato su|mi sono fatt[oa]) ({s})(?: con)?","ho guadagnato $1"),E.aT("(?:ho )?(?:riportato (?:i |gli )?)?(?:vuoti|vuoto) (?:restituit[oi]|res[oi]|riportat[oi])","rimborso vuoti"),E.aT("(?:ho )?(?:preso|avuto|ricevuto) ({s}) di (?:premio|bonus|incentivo)(?: di (?:natale|produzione))?","bonus $1"),E.aT("(?:premio|incentivo) (?:di produzione|del lavoro|dal lavoro|dal capo|aziendale)","bonus"),E.aT("(?:ho )?(?:fatto|preso|ricevuto|avuto) ({s}) (?:di|in) manc[ei]a?","guadagnato $1"),E.aT("(?:ho )?(?:rispedit|rimandat|spedit|mandat|riportat)[oa](?: indietro)? (?=(?:il|lo|la|i|gli|le|un|una) {w}(?: {w})* {s})(?<=(?:indietro|rispedito) )","ho restituito "),E.aT("(?<!\\d.*)(?:e )?l(?:'|i |e )(?:ho )?(?:res|restituit|rispedit|riportat|rimandat)[oaie](?: indietro)?(?=[\\s,]+{s}\\W*$)"," rimborso "),E.aT("(?:ho )?(?:subaffittato|subaffitto)","incassato"),E.aT("{w} mi ha comprato (?:il|lo|la|i|gli|le|l') ?({t}) per (?={s})","venduto $1 per "),E.aT("storno","rimborso"),E.aT("(?:ho )?(?:riavuto|recuperato|ripreso) (?:la|il) (?=cauzione|caparra|deposito)","mi hanno ridato la ")],B.a6("G<+(cN,i(dT))>"))})
x($,"f3G","dSU",()=>E.cFi("indietro|riavuto|recuperato|ripreso|restituito|reso|ridat[oa]|riportato|rimborso|rimborsato|vendut[oaie]|vendita|rispedito","(?:spese di )?(?:spedizione|pulizia|gestione)|spese|pulizie|commission[ei]|danni|riparazioni|tariffa|trattenuta","meno|togliendo|si sono tenuti|hanno trattenuto|trattenuti","non|ancora|voglio|devo","di|del|della|delle|per|la|il|le|i|in|un|una|e|ma|che|su|vinted|subito|ebay|pagato|ho|euro"))
x($,"eVU","cQa",()=>{var w=C.ks.gcj()
return"("+w.a8(w,"|")+")"})
x($,"ek7","dfO",()=>A.dXW())
x($,"ek6","dfN",()=>E.dC("caffe bar film toast auto foto moto sushi cocktail spritz hamburger croissant kebab drink taxi teh gin sandwich smoothie jeans polo yogurt cd tramezzino ticket t-shirt poke snack uova paia"))
x($,"f3I","dSW",()=>E.bil("vuot[oaie]|pien[oaie]|cancella|elimina|togli|leva|rimuovi|cambia|correggi|scambia|scusa|anzi|sbagliat[oa]|(?<!io e |con |in |me e )altr[oaie]|\\d (?:gennaio|febbraio|marzo|aprile|maggio|giugno|luglio|agosto|settembre|ottobre|novembre|dicembre)|(?:ogni|al) (?:mese|settimana|anno|giorno)|regalat[oaie]|stipendio|vendut[oaie]|ho (?:restituito|riportato|reso)|guadagnato|vinto|per (?:il )?(?:mio |suo |tuo )?compleanno|(?<! e )(?:mamma|pap\xe0|madre|padre|nonn[aoi]|genitori|zi[aoi]|suocer[aoi]|capo) mi (?:ha |hanno )?(?:dat[oi]|d\xe0|danno)|rimborso|rate|batteria|(?:e poi|ah|anche) (?:[a-z\xe0-\xff]+ )?(?:mi|me ne) (?:ha|hanno)","centesim[oi]",C.dDF,B.c([C.e4T,C.eok,C.e_l,C.eic,C.e2O,C.dV5,C.e6E,C.dTQ,C.dY5,C.ec9,C.ebI,C.epV,C.eqD,C.dUR,C.dX8,C.elt,C.e7K,C.e3f,C.enE,C.esl,C.el8,C.e5M,C.e8K,C.ecD,C.eeu,C.ecB,C.emL,C.erw,C.e4j,C.ecV,C.ep0,C.ef8,C.e0S,C.ee8,C.emD,C.emE,C.ebF,C.e8u,C.dUz,C.dWD,C.e0s,C.erv,C.e2K,C.eim],B.a6("G<+(fM,i)>")),"euro","(\\d+)(?:\\s*(?:\u20ac|euro))?\\s+e\\s+(\\d\\d)(?!\\s*(?:%|\u20ac|euro|per|di|li|le|l.|me|mi|sono|erano|a|in(?!\\s+(?:due|tre|quattro|cinque|sei|sette|otto|nove|dieci|\\d)))(?![a-z\xe0-\xff]))","anche|poi|inoltre|ah|eh|allora|e|ma|per\xf2|cio\xe8|quindi|poi|in|con|di|da|per|a|tra|fra|che|un|una|il|la|lo|io|ho|abbiamo|ce|ne",C.dzW,"era|erano|\xe8|sono|(?:\xe8|sono) costat[oaie]|costava(?:no)?|(?:\xe8|sono) venut[oaie]|fa|fanno|viene|vengono","(?!(?:io|mi|me|ci|si|se|lo|la|le|li|gli|ne|che|e|ho|ha|abbiamo|non|solo|noi|parte|met\xe0|resto|poi|anche|il|a|di|ma|per\xf2|sconto|cassa)(?![a-z\xe0-\xff]))(?:(?:il mio|la mia|i miei|le mie|mio|mia|un|una|gli|l') ?)?[a-z\xe0-\xff]+"))
x($,"f3H","dSV",()=>A.cK("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:(?:con|col|c'era|avevano|aveva|e|ma|meno|in|mi|hanno|ha|fatto|scontat[oaie]|ridott[oaie]|era|erano|al)\\s+)*(?:(?:un|uno|il|lo)\\s+)?(?:sconto\\s+)?(?:(?:del|di|al)\\s+(?:un\\s+)?|dell')?(\\d\\d?)\\s*(?:%|per\\s*cento)(?:\\s+(?:di\\s+(?:sconto|ribasso)|in\\s+meno|scontat[oaie]))?(?!\\s+(?:di\\s+mancia|in\\s+pi\xf9))"))
x($,"f3K","dSY",()=>B.c([new B.d(A.cK("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])((?:cancella|elimina|togli)\\s+(?:questo|quello|quella|l'ultimo|l'ultima))\\s+(?!(?:e|di|da|per|in|che)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9]))(?=[a-z\xe0-\xff].*\\d)"),new A.cBG()),new B.d(A.cK("^\\W*(?:(?:e|ma|alla\\s+fine)\\s+)*(?:il\\s+|la\\s+|lo\\s+|i\\s+|gli\\s+|le\\s+|l')[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+\\s+da\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:l[oaie]\\s+(?:restituisco|rendo|riporto|rimando|ho\\s+res[oaie])|(?:l'|l[oaie]\\s+)ho\\s+(?:restituit|riportat)[oaie])(?=\\W*$)"),new A.cBH()),new B.d(A.cK("^\\W*(?:(?:alla\\s+fine|per\xf2|ma)[\\s,]+)+(?:((?:il\\s+|la\\s+|lo\\s+|i\\s+|gli\\s+|le\\s+|l')[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)\\s+no|niente\\s+((?:il\\s+|la\\s+|lo\\s+|i\\s+|gli\\s+|le\\s+|l')?[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+))(?=\\W*$)"),new A.cBI()),new B.d(A.cK("[\\s,]+(?:la\\s+)?met\xe0\\s+(?:del|della|dello)\\s+[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+\\s+(?:\xe8|era)\\s+\\S+$"),new A.cBT()),new B.d(A.cK("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])ho\\s+anticipato(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.cC3()),new B.d(A.cK("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:abbiamo\\s+)?(?:fatto|facciamo)\\s+a\\s+met\xe0\\s+(\\D+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d))"),new A.cCe()),new B.d(A.cK("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+(?:diviso\\s+)?(?:in|per|tra)\\s+(due|tre|quattro|cinque|sei|sette|otto|nove|dieci|[2-9]|1\\d)[\\s,]+(?:quindi|cio\xe8|allora|fanno|fa|sono)\\s+(?:sono\\s+|fanno\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+(?:a\\s+testa|ciascuno|ognuno|a\\s+persona)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.cCp()),new B.d(A.cK("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:e\\s+)?(?:(?:abbiamo\\s+)?(?:fatto|facciamo|pagato|diviso)\\s+)?alla\\s+romana[\\s,]+(?:eravamo\\s+)?in\\s+(due|tre|quattro|cinque|sei|sette|otto|nove|dieci|[2-9]|1\\d)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.cCA()),new B.d(A.cK("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:eravamo|siamo)\\s+in\\s+(due|tre|quattro|cinque|sei|sette|otto|nove|dieci|[2-9]|1\\d)[\\s,]+(?:e\\s+|quindi\\s+)*(?:abbiamo\\s+(?:diviso|fatto\\s+alla\\s+romana)|dividiamo|si\\s+divide|diviso|(?:paghiamo\\s+|pagato\\s+)?alla\\s+romana)(?:\\s+(?:tutto|il\\s+conto|alla\\s+romana))?(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.cCI()),new B.d(A.cK("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:(?:la|lo|li|le|l'|che)\\s*)?(?:divid[oe]|(?:da\\s+)?dividere|dividiamo|divider\xf2|(?:ho|abbiamo)\\s+divis[oaie]|divis[oaie])\\s+(?:con|insieme\\s+a)\\s+(?:altr[ie]\\s+|(?:i|le)\\s+(?:miei\\s+|mie\\s+)?)?(due|tre|quattro|cinque|sei|sette|otto|nove|dieci|[2-9]|1\\d)\\s+[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+"),new A.cCJ()),new B.d(A.cK("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:(?:la|lo|li|le|l'|che)\\s*)?(?:divid[oe]|(?:da\\s+)?dividere|dividiamo|divider\xf2|(?:ho|abbiamo)\\s+divis[oaie]|divis[oaie])\\s+(?:con|insieme\\s+a)\\s+(?:(?:il|la)\\s+)?(?:(?:mio|mia)\\s+)?[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.cCK()),new B.d(A.cK("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:io\\s+)?(?:ho\\s+)?(?:pagato|pago|messo|metto)\\s+(?:solo\\s+|io\\s+)?(?:la\\s+)?met\xe0(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])(?!\\s+\\d)|(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:ognuno|ciascuno)\\s+(?:paga|mette|ha\\s+pagato)\\s+(?:la\\s+)?met\xe0(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.cBJ()),new B.d(A.cK("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:(?:io\\s+)?(?:ho\\s+)?(?:pago|pagato|messo|metto)\\s+(?:solo\\s+|soltanto\\s+)?(?:io\\s+)?un\\s+(terzo|quarto)|un\\s+(terzo|quarto)\\s+(?:lo\\s+(?:pago|metto)|l'ho\\s+(?:pagato|messo))\\s+io|solo\\s+un\\s+(terzo|quarto))(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.cBK()),new B.d(A.cK("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)((?:\\s+(?!(?:euro|e|poi|anche|ah|inoltre|ma)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9]))[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+){0,4}?)[\\s,]+(?:ma\\s+|e\\s+)?(?:io\\s+)?(?:(?:ci\\s+|ne\\s+)?(?:metto|ho\\s+mess[oi])(?:\\s+solo|\\s+soltanto|\\s+io)?|(?:ma\\s+)?(?:io\\s+)?(?:ho\\s+pagato|pago)\\s+(?:solo|soltanto)|la\\s+mia\\s+(?:quota|parte)(?:\\s+(?:\xe8|era|sono|erano|fa))?)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.cBL()),new B.d(A.cK("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)((?:\\s+(?!(?:euro|e|poi|anche|ah|inoltre|ma)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9]))[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+){0,4}?)[\\s,.]+(?:ma\\s+|e\\s+(?!poi)|per\xf2\\s+)*(?!(?:e|poi|anche|ah|inoltre)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9]))(?:(?:mio\\s+|mia\\s+|un\\s+|la\\s+|il\\s+|gli\\s+|i\\s+)*([a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)\\s+)?(?:mi|me\\s+ne|me\\s+li)\\s+(?:ha\\s+|hanno\\s+)?(?:gi\xe0\\s+|poi\\s+)?(?:dat[oi]|ridat[oi]|restituit[oi]|res[oi]|rimborsat[oi]|mandat[oi]|fatto\\s+(?:un\\s+)?bonifico\\s+di|dev[eo]|devono|fa\\s+avere|manda|rimborsa|rid\xe0|d\xe0|ridanno|danno|rende|restituisce|restituiscono)\\s+(?:gi\xe0\\s+|indietro\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?:\\s+indietro)?(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.cBM()),new B.d(A.cK("(?:(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:mio\\s+|mia\\s+)?[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+\\s+)?(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])mi\\s+(?:ha|hanno)\\s+(?:gi\xe0\\s+|poi\\s+)?(?:dato|ridato|restituito|reso|pagato|rimborsato)\\s+(?:la\\s+)?met\xe0(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.cBN()),new B.d(A.cK("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:meno\\s+(?:il\\s+)?|scontat[oaie]\\s+(?:del|di(?:\\s+un)?)\\s+)(\\d\\d?)\\s*(?:%|per\\s*cento)(?:\\s+di\\s+sconto)?"),new A.cBO()),new B.d(A.cK("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:con\\s+)?(?:il\\s+|un\\s+)?(\\d\\d?)\\s*(?:%|per\\s*cento)\\s+(?:in\\s+)?meno(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.cBP()),new B.d(A.cK("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:meno\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+(?:di\\s+|per\\s+il\\s+)(?:buono|buoni(?:\\s+pasto)?|sconto|coupon|bonus)|(?:ma\\s+)?(?:con|usando|ho\\s+usato)\\s+(?:un\\s+|una\\s+|il\\s+|la\\s+)?(?:gift\\s+card|carta\\s+regalo|buono|coupon|bonus|sconto)\\s+(?:da|di)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d))(?!\\s*(?:%|per\\s*cento))"),new A.cBQ()),new B.d(A.cK("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:ma\\s+|e\\s+)?con\\s+(?:lo\\s+|il\\s+(?:codice\\s+|buono\\s+)?)sconto\\s+(?:soci\\s+|fedelt\xe0\\s+|tessera\\s+)?(?:a\\s+|sono\\s+|era(?:no)?\\s+|viene\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.cBR()),new B.d(A.cK("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:ma\\s+|e\\s+)?con\\s+la\\s+mancia\\s+(?:sono\\s+|erano\\s+|fa\\s+|fanno\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.cBS()),new B.d(A.cK("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+per\\s+(due|tre|quattro|cinque|sei|sette|otto|nove|dieci|[2-9]|1\\d)\\s+(?!euro|person)([a-z\xe0\xe8\xe9\xec\xf2\xf9&']+[aei])(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.cBU()),new B.d(A.cK("(?<!(?:costava|costavano|veniva|venivano|prima|da)\\s)(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:ma\\s+|e\\s+)?(?:alla\\s+fine\\s+)?(?:(?:l'|li\\s+|le\\s+)?(?:ho\\s+)?pagat[oaie]\\s+(?:solo\\s+)?|(?:l'|li\\s+|le\\s+)ho\\s+(?:pres|comprat)[oaie]\\s+a\\s+|(?:ne|gliene|gli)\\s+ho\\s+(?:dat[oi]|lasciat[oi])\\s+|(?:ho\\s+)?arrotondato\\s+a\\s+)(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?:\\s+(?:con\\s+(?:lo|uno)\\s+sconto|in\\s+saldo|in\\s+offerta|scontat[oaie]|in\\s+tutto|con\\s+la\\s+mancia))?(?=\\W*$)"),new A.cBV()),new B.d(A.cK("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,:]+(?:di\\s+cui\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+((?:di|per|da)\\s+[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)[\\s,]+(?:e\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+((?:di|per|da)\\s+[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.cBW()),new B.d(A.cK("^\\W*(?:no\\s+|ma\\s+)?((?:il|lo|la|i|gli|le)\\s+|l')(?!met\xe0|mia|parte|altr|rest)([a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)\\s+(?:l'ha|l'hanno|li\\s+ha|le\\s+ha|me\\s+l'ha)\\s+(?:pagat|offert|mess)[oaie]\\s+(?!io)\\D+$"),new A.cBX()),new B.d(A.cK("^\\W*(?:ma\\s+|no\\s+)?(?:offre|ha\\s+offerto|ha\\s+pagato|paga)\\s+(?:tutto\\s+)?(?!io(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|la(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|il(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|un|tutto(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|met\xe0)(?:mio\\s+|mia\\s+)?[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+(?:\\s+(?:lei|lui|tutto))?(?=\\W*$)"),new A.cBY()),new B.d(A.cK("^\\W*(?:no[\\s,]+)?((?:il|lo|la|i|gli|le)\\s+|l')([a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)[\\s,]+no\\W*$"),new A.cBZ()),new B.d(A.cK("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(in\\s+contanti|con\\s+la\\s+carta|ieri)[\\s,]+(tutt[ie](?:\\s+e\\s+(?:due|tre))?|entramb[ie]|tutto)(?=\\W*$)"),new A.cC_()),new B.d(A.cK("^\\W*(?:no\\s+)?(?:ho\\s+sbagliato|mi\\s+sono\\s+sbagliat[oa]|scusa)[\\s,]+(?=(?:(?:il|lo|la|i|gli|le)\\s+|l')[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+\\s+era)"),new A.cC0()),new B.d(A.cK("^\\W*(?:no\\s+)?non\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:ma\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cC1()),new B.d(A.cK("^\\W*((?:l'ultim|il\\s+prim|la\\s+prim|il\\s+second|la\\s+second|il\\s+terz|la\\s+terz)[oa])[\\s,]+no\\W*$"),new A.cC2()),new B.d(A.cK("^\\W*(?:no\\s+)?lascia(?:mo)?\\s+(?:stare|perdere)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.cC4()),new B.d(A.cK("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:mi\\s+(?:sono|ero)|ho|avevo)\\s+dimenticat[oa]\\s+(?=\\D*(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d))"),new A.cC5()),new B.d(A.cK("^(\\W*(?:in\\s+realt\xe0\\s+)?(?:era(?:no)?|sono)\\s+)(?:due|tre|quattro|cinque|sei|[2-6])\\s+(?!euro|e(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|con|in|per|di|a(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|giorn|settiman|mes|cent|volt|person)([a-z\xe0\xe8\xe9\xec\xf2\xf9&']+(?=\\W*$))"),new A.cC6()),new B.d(A.cK("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])di\\s+nuovo(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.cC7()),new B.d(A.cK("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:(?:lo|la|li|le)\\s+)?(?:paghiamo|pagat[oaie]|abbiamo\\s+pagato|siamo|dividiamo)\\s+in\\s+(due|tre|quattro|cinque|sei|sette|otto|nove|dieci|[2-9]|1\\d)(?:\\s+a\\s+(?:dividere|pagare))?(?=\\W*$)"),new A.cC8()),new B.d(A.cK("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:(?:ma|e|poi|per\xf2|con|c'era|avevo|mi\\s+hanno\\s+fatto|ho\\s+avuto)\\s+)*(?:(?:il|lo|un|uno)\\s+)?(?:sconto\\s+(?:del(?:l')?\\s*|di\\s+)?(\\d\\d?)\\s*(?:%|per\\s*cento)|(\\d\\d?)\\s*(?:%|per\\s*cento)\\s+di\\s+(?:sconto|ribasso))(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.cC9()),new B.d(A.cK("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:(?:ma|e|poi|per\xf2|con|c'era|avevo|mi\\s+hanno\\s+fatto|ho\\s+avuto)\\s+)*(?:(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+di\\s+(?:sconto|ribasso|buono)|(?:lo\\s+|uno\\s+)?sconto\\s+(?:di|da)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d))(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.cCa()),new B.d(A.cK("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:(?:ma|e|poi|per\xf2|me|l'|lo|la|li|le|ho|hanno|\xe8|sono|era|erano|stat[oaie])\\s*)*(?:ridott|scontat|pres|pagat|fatt|comprat|abbassat|trovat|lasciat|sces|vendut)[oaie]\\s+(?:solo\\s+)?a\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.cCb()),new B.d(A.cK("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:(?:ma|e|per\xf2|di\\s+cui)\\s+)*(?:(?:il\\s+mio|la\\s+mia|il\\s+nostro|la\\s+nostra)\\s+(?:(?:conto|quota|parte|met\xe0|totale)\\s+)?(?:(?:\xe8|era|sono|erano|fa|viene)\\s+(?:di\\s+)?)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)|(?:di\\s+)?mi[eo]i?\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)|a\\s+me\\s+(?:tocca(?:no)?|toccano|vengono)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)|(?:io\\s+)?ne\\s+(?:pago|metto|ho\\s+(?:mess|pagat)[oi])\\s+(?:solo\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d))(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.cCc()),new B.d(A.cK("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:(?:ma|e|per\xf2|di\\s+cui)\\s+)*(?:(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+(?:li|le|me\\s+li|l')\\s*(?:mette|paga|d\xe0|ha\\s+mess[oi]|ha\\s+pagat[oi]|ha\\s+dat[oi]|deve|rid\xe0)\\s+(?!io(?![a-z\xe0\xe8\xe9\xec\xf2\xf9]))(?:mio\\s+|mia\\s+|il\\s+|la\\s+)?[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+|(?:mio\\s+|mia\\s+|il\\s+|la\\s+)*(?!io(?![a-z\xe0\xe8\xe9\xec\xf2\xf9]))[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+\\s+(?:ne\\s+|ci\\s+)?(?:mette|ha\\s+messo|(?:ne\\s+)?paga|ne\\s+ha\\s+(?:messi|pagati))\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d))(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.cCd()),new B.d(A.cK("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+(?:a\\s+rate|in\\s+(due|tre|quattro|cinque|sei|sette|otto|nove|dieci|[2-9]|1\\d)\\s+rate)[\\s,]+(?:da\\s+|di\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+(?=al\\s+mese|ogni\\s+mese|mensili)"),new A.cCf()),new B.d(A.cK("^\\W*(?:no\\s+)?(?:il\\s+|lo\\s+|la\\s+|l')([a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)\\s+era\\s+(?:in\\s+realt\xe0\\s+)?(?:un\\s+|uno\\s+|una\\s+|un')([a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)(?=\\W*$)"),new A.cCg()),new B.d(A.cK("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+((?:[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+\\s+){1,5}?)(?:ho\\s+)?pagato\\s+(?:solo\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.cCh()),new B.d(A.cK("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:(?:e\\s+|ma\\s+)?(?:ognuno|ciascuno)\\s+(?:ha\\s+pagato|paga|mette|ha\\s+messo)?\\s*(?:il\\s+suo|la\\s+sua(?:\\s+parte)?)?[\\s,]+)?(?:e\\s+|ma\\s+)?io\\s+(?:solo\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.cCi()),new B.d(A.cK("^\\W*(?:poi\\s+|ma\\s+|per\xf2\\s+)*(?:l'|li\\s+|le\\s+)ho\\s+(?:poi\\s+)?(?:restituit|res|riportat|ridat)[oaie](?:\\s+indietro)?(?=\\W*$)"),new A.cCj()),new B.d(A.cK("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(due|tre|quattro|cinque|sei|sette|otto|nove|dieci|[2-9]|1\\d)\\s+paia(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])(?!\\s+di)"),new A.cCk()),new B.d(A.cK("^\\W*(?:no\\s+)?(?:era(?:no)?|costava(?:no)?)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+((?:il|lo|la|i|gli|le)\\s+|l')([a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)(?=\\W*$)"),new A.cCl()),new B.d(A.cK("^\\W*aggiungi\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+(?:al|allo|alla|ai|agli|alle|all')\\s*(?!lista|conto|tutt)([a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)(?=\\W*$)"),new A.cCm()),new B.d(A.cK("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:(?:mio|mia|il|la)\\s+)*(?!io(?![a-z\xe0\xe8\xe9\xec\xf2\xf9]))[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+\\s+(?:ne\\s+|ci\\s+)?(?:mette|paga|ha\\s+messo|ha\\s+pagato)\\s+(?:la\\s+)?met\xe0(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.cCn()),new B.d(A.cK("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:ma\\s+|e\\s+)?noi\\s+(?:ne\\s+|ci\\s+)?(?:mettiamo|paghiamo|abbiamo\\s+(?:messo|pagato))\\s+(?:solo\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.cCo()),new B.d(A.cK("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:pagat[oaie]\\s+)?in\\s+(due|tre|quattro|cinque|sei|sette|otto|nove|dieci|[2-9]|1\\d)\\s+rate(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.cCq()),new B.d(A.cK("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:eravamo|siamo)\\s+(due|tre|quattro|cinque|sei|sette|otto|nove|dieci|[2-9]|1\\d)(?=\\W*$)"),new A.cCr()),new B.d(A.cK("^\\W*(?:ma\\s+|no\\s+)?(?:mi|me\\s+l'|ci)\\s*ha\\s+offert[oa]\\s+(?:tutto\\s+)?(?!un)(?:mio\\s+|mia\\s+)?[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+(?=\\W*$)"),new A.cCs()),new B.d(A.cK("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:(?:era\\s+)?in\\s+(?:offerta|saldo|promozione)\\s+a|alla\\s+cassa\\s+(?:erano|era|sono|\xe8))\\s+(?=(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?=\\W*$))"),new A.cCt()),new B.d(A.cK("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:e\\s+)?(?:(?:lo\\s+|la\\s+)?abbiamo\\s+)?(?:divis[oaie]|da\\s+(?:dividere|spartire))\\s+(?:(?:in|per|tra)\\s+)?(due|tre|quattro|cinque|sei|sette|otto|nove|dieci|[2-9]|1\\d)(?:\\s+(?:parti|persone))?(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.cCu()),new B.d(A.cK("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:ma\\s+|prima\\s+)?(?:costava(?:no)?|veniva(?:no)?|prima\\s+era(?:no)?)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.cCv()),new B.d(A.cK("^\\W*(?:e\\s+|ma\\s+)?(?!(?:la|una|mia|mi|si|io)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9]))[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+\\s+paga\\s+((?:il|lo|la|i|gli|le)\\s+|l')(?!met\xe0)([a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)(?=\\W*$)"),new A.cCw()),new B.d(A.cK("(?<=\\d(?:\\s+euro)?)[\\s,.]+(?:e\\s+|ma\\s+)?(?!(?:la|una|mia|mi|si|io)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9]))[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+\\s+paga\\s+(?:(?:il|lo|la|i|gli|le)\\s+|l')(?!met\xe0)[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+(?=\\W*$)"),new A.cCx()),new B.d(A.cK("^\\W*(?:ma\\s+|e\\s+)?(?:meno\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+(?:di|per)\\s+(?:buoni?(?:\\s+pasto)?|sconto|coupon)|(?:con\\s+)?(?:una?\\s+|la\\s+|il\\s+)?(?:gift\\s+card|carta\\s+regalo|buono(?:\\s+sconto)?|coupon)\\s+(?:da|di)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d))(?=\\W*$)"),new A.cCy()),new B.d(A.cK("^\\W*(?:ma\\s+|e\\s+)?(?:era\\s+|erano\\s+)?(?:ridott|scontat|abbassat)[oaie]\\s+a\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cCz()),new B.d(A.cK("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:eravamo\\s+|siamo\\s+)?in\\s+(due|tre|quattro|cinque|sei|sette|otto|nove|dieci|[2-9]|1\\d)[\\s,]+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:e\\s+|ma\\s+)?(?:io\\s+)?(?:ho\\s+)?pag(?:o|ato)\\s+solo\\s+la\\s+mia(?=\\W*$)"),new A.cCB()),new B.d(A.cK("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:ho\\s+)?(?:dato|pagato)\\s+(?:con\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)((?:\\s+(?:in|a|al|alla)\\s+[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)?)[\\s,]+(?:e\\s+)?(?:(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+di\\s+resto|(?:il\\s+)?resto\\s+(?:di\\s+|era\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)|mi\\s+(?:ha|hanno)\\s+dato\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+di\\s+resto)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.cCC()),new B.d(A.cK("^\\W*(?:no\\s+|ma\\s+)?((?:il|lo|la|i|gli|le)\\s+|l')([a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)\\s+(?:era|erano|\xe8|sono)\\s+(?:compres|inclus|gratis|gratuit|offert|omaggio)[oaie]?(?=\\W*$)"),new A.cCD()),new B.d(A.cK("^.*(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+offert[oaie]\\s+da\\s+\\D+$"),new A.cCE()),new B.d(A.cK("^\\W*(?:ah\\s+)?s\xec[\\s,]+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cCF()),new B.d(A.cK("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:lo|la|li|le)\\s+(?:facciamo|paghiamo|dividiamo)\\s+a\\s+met\xe0(?:\\s+io\\s+e\\s+[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)?(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.cCG()),new B.d(A.cK("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:ho\\s+(?:dato|lasciato)\\s+)(?:la\\s+|una\\s+)?mancia[\\s,]+(?:di\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cCH())],B.a6("G<+(cN,i(dT))>")))
x($,"eWV","dMh",()=>new A.cmX().$0())
x($,"eVN","a2e",()=>B.b("^(?:euro|euri|eurini|eur|e_|dollar[oi]|usd|franch?[oi]|chf|sterlin[ae])$",!0,!1))
x($,"eQs","d_A",()=>B.b("^(?:centesim[oi]|cents?)$",!0,!1))
x($,"eYq","dNG",()=>B.b("([\u20ac$\xa3])?\\s?(\\d{1,3}(?:[.,]\\d{3})+(?:[.,]\\d{1,2})?(?!\\d)|\\d+(?:[.,:']\\d{1,2}(?!\\d))?)\\s?([\u20ac$\xa3])?(\\s?%|[\xba\xb0\xaa]|k\\b)?|[a-z\xe0-\xf6\xf8-\xff][\\w\xe0-\xf6\xf8-\xff'&+-]*(?:\\.(?:com|it)\\b)?|&|[.,;:!?]",!1,!1))
x($,"eQP","dHd",()=>B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'\\d])(?:(?:alle|dalle|sulle|verso\\s+le|dopo\\s+le|prima\\s+delle|fino\\s+alle|entro\\s+le|intorno\\s+alle|per\\s+le(?=\\s+\\S+(?:\\s+(?:e|di|del)\\s|\\W*$)))\\s+|(?:all|dall)'(?=una(?![a-z])))(?:\\d{1,2}(?:[:.,]\\d\\d)?|una|due|tre|quattro|cinque|sei|sette|otto|nove|dieci|undici|dodici)(?![\\d.,]*\\d)(?!\\s*(?:\u20ac|euro))(?:\\s+(?:e|meno)\\s+(?:mezza|mezzo|un\\s+quarto|quarto|tre\\s+quarti|dieci|venti|venticinque|cinque|\\d{1,2})(?!\\s*(?:\u20ac|euro|centesimi)))?(?:\\s+in\\s+punto)?(?:\\s+(?:di|del|della)\\s+(?:mattina|mattino|pomeriggio|sera|notte))?(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])",!1,!1))
x($,"eUq","dKh",()=>B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9])(?:sono\\s+(?:gi[a\xe0]\\s+|quasi\\s+)?le\\s+|[e\xe8]\\s+(?:gi[a\xe0]\\s+|quasi\\s+)?l')(?:\\d{1,2}(?:[:.,]\\d\\d)?|una|due|tre|quattro|cinque|sei|sette|otto|nove|dieci|undici|dodici)(?![\\d.,]*\\d)(?!\\s*(?:\u20ac|euro))(?:\\s+(?:e|meno)\\s+(?:mezza|mezzo|un\\s+quarto|quarto|tre\\s+quarti|dieci|venti|venticinque|cinque|\\d{1,2})(?!\\s*(?:\u20ac|euro|centesimi)))?(?:\\s+in\\s+punto)?(?:\\s+(?:di|del|della)\\s+(?:mattina|mattino|pomeriggio|sera|notte))?(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])(?=\\W*(?:$|[.,!?]))",!1,!1))
x($,"eWd","dLD",()=>{var w,v,u=B.D(y.g,y.N)
for(w=C.dA_.gdv(),w=w.gH(w);w.k();){v=w.gu()
u.p(0,B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9\\d_])(?:"+v.a+")(?![a-z\xe0\xe8\xe9\xec\xf2\xf9_])",!1,!1),v.b)}return u})
x($,"f_I","dPL",()=>{var w=C.VL.gcj()
return B.b("^("+w.a8(w,"|")+")'(.+)$",!0,!1)})
x($,"f1l","d0u",()=>B.b("^(?:persone|amici|minuti|ore|giorni|settimane|mesi|anni|percent|gennaio|febbraio|marzo|aprile|maggio|giugno|luglio|agosto|settembre|ottobre|novembre|dicembre)$",!0,!1))
x($,"ePs","dFX",()=>{var w,v,u,t=B.D(y.N,B.a6("tL"))
for(w=0;w<47;++w){v=C.dwI[w].a
u=v[0]
t.p(0,u,A.e5u(u,v[1],v[2],v[3]))}return t})
x($,"eX5","d0f",()=>E.dC("luce pesce chiave carne pane latte sale salame cane veste nave fiore notte noce olive dente sapone melone limone peperone canone mare monte ponte cuore piede rene ape neve torre febbre tosse voce croce pepe\ngiornale mobile regionale collare animale ospedale canale pettine vite rete arte serie specie superficie classe fine mese ale sede fame parte forte grande dolce verde\ninfermiere sangue seme verme cognome nome base cenone pellet moglie madre padre\n"))
x($,"eVl","dL0",()=>B.b("(?:zion|sion|gion|chion|gon|lon|son|ton|ron|don|tor|sor|ent|ant|al|il|ier|tric|trin)$",!0,!1))
x($,"f3F","A4",()=>{var w=$.dFX(),v=A.daU("eat =3: caff\xe8, caffettino, caff\xe8 macchiato, caff\xe8 al bar, cappuccino, cappuccio, macchiato, marocchino, espresso, decaffeinato, orzo, ginseng, caff\xe8 d'orzo, caff\xe8 lungo, latte macchiato, americano, teh, teh caldo, teh freddo al bar, matcha, chai, cioccolata calda, cornetto, cornetti, brioche, bombolone, bomboloni, gelato, gelati, cono gelato, granita, granite, frapp\xe8, frullato, smoothie, spremuta, centrifuga, crepe, crepes, waffle, toast, tramezzino, tramezzini, pizzetta, pizzette, trancio di pizza, pezzo di pizza, focaccina, arancino, arancini, suppl\xec, cannolo, cannoli, sfogliatella, pasticcino, pasticcini, colazione, colazioni, merenda, merende, spuntino, donut, muffin\neat =6: coca, coca zero, birra, birre, birretta, birrette, birrozza, spritz, aperitivo, aperitivi, apericena, aperol, prosecco, calice, calici, calice di vino, bicchiere di vino, bibita, bibite, amaro, amari, digestivo, shottino, shottini, cicchetto, cicchetti, negroni, media chiara\nfun eat =12: cocktail, drink, gin tonic, mojito, long drink, bevute, giro di birre, giro di drink, bottiglia al tavolo\neat =13: men\xf9, men\xf9 del giorno, men\xf9 fisso, panino, panini, piadina, piadine, tigella, tigelle, pizzata, tagliatelle, grigliatona, fonduta, raclette, bourguignonne, focacceria, piadineria, arancino, arancini, focaccia ripiena, panzerotto, panzerotti, hamburger, burger, pizza, pizze, pizza margherita, pizza al taglio, pizza d'asporto, kebab, kebap, falafel, burrito, taco, tacos, hot dog, ramen, sushi, poke, pok\xe9, noodles, insalatona, pranzo veloce, tavola calda, rosticceria, pollo allo spiedo, patatine fritte, fritto misto, fritti, food truck, piatto unico, primo piatto, brunch, pranzo di lavoro, pausa pranzo, buoni pasto, tagliere, lampredotto, porchetta\neat =25: pranzo, pranzi, pranzare, pranzato, cena, cene, cenare, cenato, cenetta, pranzo fuori, cena fuori, mangiare fuori, mangiato fuori, mangiare, mangiato, cena aziendale, cena di natale, cenone, ristorante, ristoranti, cibo a domicilio, cibo d'asporto, da asporto, asporto, domicilio, buffet, pizzeria, trattoria, osteria, agriturismo, braceria, steakhouse, grigliata, giapponese, cinese, messicano, indiano, tailandese, greco, vegetariano, hamburgeria, paninoteca, sushi all you can eat, all you can eat, cena di pesce, conto del ristorante\neat =7: bar, bistrot, gelateria, pasticceria, caffetteria, pub, birreria, enoteca, mensa, chiosco, chioschetto, paninaro, pizzaiolo, piadineria, friggitoria, sala da teh, wine bar\nfood =35: spesa, spesa settimanale, spesa della settimana, spesa del mese, spesa grande, spesona, spesa al mercato, supermercato, supermercati, super, supermarket, ipermercato, discount, mercato, mercato rionale, alimentari, generi alimentari, cibo, minimarket, negozio di alimentari, dispensa, provviste, ortofrutta, fruttivendolo, verduraio, negozio biologico, erboristeria, gastronomia\nfood =4: latte, pane, pagnotta, filone di pane, pancarr\xe8, pan carr\xe8, panini per casa, uova, uovo, burro, margarina, formaggio, formaggi, mozzarella, mozzarelle, ricotta, parmigiano, grana, pecorino, gorgonzola, stracchino, mascarpone, yogurt, panna, farina, zucchero, sale, pepe, riso, pasta, spaghetti, penne, gnocchi, tortellini, ravioli, lasagne, cereali, avena, muesli, miele, marmellata, nutella, crema di nocciole, ketchup, maionese, senape, olio, olio d'oliva, olio extravergine, aceto, aceto balsamico, spezie, tofu, hummus, fagioli, lenticchie, ceci, piselli, pomodoro, pomodori, pomodorini, passata, passata di pomodoro, pelati, sugo, pesto, patate, patata, cipolla, cipolle, aglio, carote, cetrioli, lattuga, insalata, spinaci, broccoli, cavolfiore, funghi, peperoni, peperone, avocado, mais, zucchine, zucchina, melanzane, melanzana, finocchi, carciofi, zucca, radicchio, rucola, frutta, verdura, verdure, frutta e verdura, mele, mela, banane, banana, arance, arancia, limoni, limone, fragole, mirtilli, lamponi, uva, melone, anguria, ananas, mango, pere, pera, pesche, albicocche, ciliegie, kiwi, mandarini, clementine, cachi, fichi, castagne, noci, mandorle, arachidi, pistacchi, frutta secca, coca cola, cocacola, pepsi, fanta, aranciata, chinotto, limonata, estath\xe9, teh freddo, succo, succhi, succo di frutta, succo d'arancia, acqua, acqua frizzante, acqua naturale, bottiglia d'acqua, bottigliette d'acqua, cassa d'acqua, casse d'acqua, energy drink, red bull, monster, tisana, tisane, bustine di teh, caff\xe8 macinato, caff\xe8 in grani, caff\xe8 in polvere, cialde, cialde del caff\xe8, capsule del caff\xe8, capsule, latte d'avena, latte di mandorla, latte di soia, cioccolato, cioccolata, tavoletta di cioccolato, cioccolatini, caramelle, gomme, gomme da masticare, chewing gum, patatine, sacchetto di patatine, popcorn, biscotti, grissini, taralli, cracker, crackers, fette biscottate, snack, merendine, focaccia, pizza surgelata, surgelati, piatti pronti, barrette, ghiaccio, brodo, dado, zuppa, minestrone, olive, tonno, scatolette di tonno, pangrattato, lievito, torta, torte, crostata, pandoro, panettone, torrone, colomba, uovo di pasqua, dolci, dolce\nfood =12: carne, manzo, macinato, carne macinata, bistecca, bistecche, fettine, pollo, petto di pollo, maiale, vitello, agnello, bacon, pancetta, guanciale, prosciutto, prosciutto crudo, prosciutto cotto, salame, salumi, affettati, mortadella, bresaola, speck, salsiccia, salsicce, wurstel, w\xfcrstel, tacchino, salmone, merluzzo, orata, branzino, pesce, gamberi, gamberetti, vongole, cozze, calamari, polpo, vino, vini, bottiglia di vino, bottiglie di vino, vino rosso, vino bianco, spumante, champagne, vodka, whisky, gin, rum, tequila, liquore, grappa, limoncello, alcolici, cassa di birra, confezione di birre, macelleria, macellaio, pescheria, pescivendolo, salumeria, salumiere, panificio, panetteria, forno, panettiere, fornaio, torta di compleanno, caseificio\ncare =8: shampoo, sciampo, balsamo, maschera per capelli, gel, bagnoschiuma, doccia schiuma, docciaschiuma, sapone, saponetta, sapone per le mani, dentifricio, spazzolino, spazzolini, filo interdentale, collutorio, deodorante, rasoio, rasoi, lamette, schiuma da barba, dopobarba, crema, crema idratante, crema mani, crema viso, crema solare, protezione solare, burrocacao, burro di cacao, cotton fioc, dischetti di cotone, cotone, assorbenti, assorbente, tamponi, fazzoletti, fazzolettini, salviette, salviettine, lacca, tinta, tinta per capelli, elastici per capelli, spazzola, pettine, pinzette, tagliaunghie, lima per unghie, preservativi, profilattici, gel igienizzante, amuchina, struccante, prodotti per l'igiene, bagno schiuma\ncare =22: trucco, trucchi, rossetto, mascara, fondotinta, correttore, smalto, smalto per unghie, profumo, colonia, cosmetici, siero viso, piastra per capelli, phon, asciugacapelli, arricciacapelli, spazzolino elettrico, profumeria, make up\nhair care =22: parrucchiere, parrucchiera, taglio di capelli, taglio capelli, taglio, tagliare i capelli, tagliato i capelli, piega, colpi di sole, meches, barbiere, barba, salone di bellezza, centro estetico, estetista\ncare =35: manicure, pedicure, unghie, ceretta, depilazione, laser, epilazione, pulizia del viso, massaggio, massaggi, spa, terme, sauna, solarium, lampada abbronzante, tatuaggio, tattoo, piercing, sopracciglia, ciglia\nclothes =32: camicia, camicie, maglietta, magliette, t shirt, t-shirt, maglia, maglie, polo, camicetta, top, maglione, maglioni, felpa, felpe, cardigan, giacca, giacche, jeans, pantaloni, pantalone, pantaloncini, bermuda, shorts, leggings, tuta, gonna, vestito, vestiti, abito, abiti, completo, cappotto, giubbotto, giubbino, piumino, impermeabile, k way, gilet, cravatta, cintura, sciarpa, guanti, cappello, cappellino, berretto, costume, costume da bagno, bikini, pigiama, pigiami, accappatoio, vestaglia, divisa, abbigliamento, vestiti invernali, costume di carnevale, smoking, canottiera, canotta\nkids clothes =25: vestiti per bambini, vestiti dei bambini, vestiti per il bambino, vestiti per la bambina, body per neonato, tutina, tutine, scarpine\nclothes =12: calzini, calze, intimo, biancheria intima, mutande, boxer, slip, reggiseno, collant, lavanderia, tintoria, sarta, sarto, sartoria, orlo dei pantaloni\nclothes jewelry =40: borsa, borse, borsetta, portafoglio nuovo, portamonete, occhiali da sole, ombrello, zaino, zainetto, marsupio\nshoes clothes =65: scarpe, scarpa, scarpe da ginnastica, scarpe da corsa, scarpe da calcio, sneakers, stivali, stivaletti, sandali, tacchi, ciabatte, infradito, pantofole, mocassini, negozio di scarpe, calzolaio, solette, lacci, scarponi, scarponcini\njewelry clothes gifts =70: orologio, collana, orecchini, bracciale, braccialetto, anello, anello di fidanzamento, fedi, gioiello, gioielli, gioielleria, orologeria, spilla\ntech =22: caricatore, caricabatterie, caricabatteria, carica batterie, cavo, cavetto, cavo usb, cavo hdmi, adattatore, power bank, powerbank, chiavetta, chiavetta usb, chiavetta internet, scheda di memoria, mouse, tappetino del mouse, cover, cover del telefono, custodia, custodia del telefono, pellicola, vetro temperato, prolunga, ciabatta elettrica, presa multipla, pile, batterie, cartucce, cartuccia, cartucce della stampante, inchiostro, toner, router, modem, webcam\ntech =90: cuffie, cuffiette, auricolari, airpods, tastiera, cassa bluetooth, casse, altoparlante, altoparlanti, hard disk, disco esterno, ssd, monitor, stampante, scanner, smartwatch, orologio intelligente, kindle, alexa, proiettore, soundbar, telecomando, scheda video, drone, cambio schermo, schermo del telefono, riparazione del telefono, riparazione del cellulare, riparazione del computer, aggiustare il telefono\ntech =650: portatile, computer, computer portatile, laptop, pc, pc portatile, macbook, imac, tablet, ipad, iphone, telefono nuovo, cellulare nuovo, smartphone, televisione, televisore, tv, tele, smart tv, macchina fotografica, fotocamera\ntech gaming =45: controller, joystick, joypad, mouse da gaming\ngaming fun tech =350: playstation, play, xbox, nintendo switch, nintendo, console, steam deck\ngaming fun =35: videogioco, videogiochi, gioco per la play, gioco della play, steam, skin, dlc, v bucks\nmusic fun tech =30: corde per chitarra, corde della chitarra, vinile, vinili, cd, spartiti, spartito, plettri, bacchette da batteria\nmusic fun hobby =250: chitarra, pianoforte, tastiera musicale, ukulele, violino, basso, microfono, amplificatore\nmusic kids school fun =40: lezione di chitarra, lezioni di chitarra, lezioni di piano, lezioni di pianoforte, lezioni di musica, lezioni di canto, corso di musica\noffice school =8: penna, penne biro, biro, matita, matite, quaderno, quaderni, blocco note, bloc notes, carta per stampante, risma di carta, risma, buste, graffette, pinzatrice, cartellina, raccoglitore, raccoglitori, evidenziatore, evidenziatori, pennarello, pennarelli, gomma da cancellare, righello, post it, calcolatrice, agenda, calendario, cartoleria, cancelleria, materiale per ufficio, colla, scotch, nastro adesivo, fotocopie, fotocopia, copie, stampe, stampare, copisteria\nschool office =40: materiale scolastico, libri di testo, libri di scuola, libri scolastici, ripetizioni, lezioni private, lezione privata, lezioni di inglese, corso, corso di inglese, corso online, corso di lingua, workshop, seminario, gita, gita scolastica, mensa scolastica, mensa della scuola, buoni mensa, udemy, esame, tassa d'esame, diario scolastico\nschool =600: retta, retta scolastica, retta universitaria, tasse universitarie, iscrizione all'universit\xe0, universit\xe0, master, scuola, rata dell'universit\xe0\nbooks fun school =16: libro, libri, romanzo, fumetto, fumetti, manga, ebook, audiolibro, libreria del centro, libreria\nbooks fun subs =3: rivista, riviste, giornale, giornali, quotidiano, edicola, giornalaio\nhome care =6: carta igienica, carta da cucina, carta casa, scottex, rotolo di carta, tovaglioli, tovagliolini, detersivo, detersivi, detersivo per i piatti, detersivo per la lavatrice, pastiglie per la lavastoviglie, pastiglie lavastoviglie, sale per lavastoviglie, ammorbidente, candeggina, ammoniaca, prodotti per la pulizia, prodotti per pulire, sgrassatore, lavapavimenti, lavavetri, spugne, spugna, spugnette, strofinacci, panni, sacchi della spazzatura, sacchetti della spazzatura, sacchi immondizia, alluminio, carta stagnola, pellicola trasparente, carta forno, sacchetti freezer, scopa, mocio, secchio, paletta, guanti di gomma, deodorante per ambienti, insetticida, zampirone, lampadina, lampadine, fiammiferi, accendigas, anticalcare, disgorgante, smacchiatore, stendino, mollette, grucce, asse da stiro, bidone, pattumiera, cose per la casa, roba per la casa, casalinghi, pulizie, pulizia\nhome clothes =8: lavatrice a gettoni, lavanderia a gettoni, lavanderia self service, bucato\nkitchen home furniture =22: padella, padelle, pentola, pentole, pentolino, casseruola, teglia, piatto, piatti, ciotola, ciotole, tazza, tazze, tazzina, tazzine, bicchiere, bicchieri, calici di cristallo, posate, forchette, cucchiai, cucchiaini, coltello, coltelli, cavatappi, apriscatole, apribottiglie, contenitori, contenitore, tupperware, stoviglie, presine, bilancia da cucina, caraffa filtrante, filtri per l'acqua, pelapatate, grattugia, scolapasta, colino, borraccia, moka, tovaglia, grembiule\nkitchen home tech =60: tostapane, bollitore, frullatore, mixer, minipimer, macchina del caff\xe8, macchinetta del caff\xe8, microonde, forno a microonde, friggitrice ad aria, air fryer, robot da cucina, bimby, planetaria, pentola a pressione, sbattitore, spremiagrumi\nhome tech furniture =300: aspirapolvere, folletto, roomba, lavatrice, asciugatrice, frigorifero, frigo, congelatore, freezer, lavastoviglie, forno nuovo, piano cottura, fornelli, ferro da stiro, ventilatore, stufa, stufetta, termosifone, condizionatore, climatizzatore, deumidificatore, umidificatore, macchina da cucire, elettrodomestico, elettrodomestici\nhome housing =45: colf, donna delle pulizie, signora delle pulizie, impresa di pulizie, badante, domestica\ndecor furniture home =30: candela, candele, vaso, vasi, cornice, cornici, poster, quadro, quadri, specchio, tappeto, tappeti, tende, tenda, veneziane, tapparelle, cuscino, cuscini, guanciali, coperta, coperte, plaid, piumone, copripiumino, lenzuola, lenzuolo, federa, federe, asciugamano, asciugamani, tappetino, tappetino da bagno, zerbino, tenda della doccia, tovagliette, lampada, lampade, lampadario, luci di natale, lucine, sveglia, scatole, scatola, cesto, cesta, decorazioni, addobbi, addobbi di natale, albero di natale, palline di natale, presepe, carta da parati, appendiabiti\nfurniture =230: divano, divani, poltrona, poltrone, sedia, sedie, tavolo, tavolino, scrivania, sedia da ufficio, libreria nuova, scaffale, scaffali, mensola, mensole, armadio, cassettiera, com\xf2, credenza, comodino, comodini, letto, rete del letto, materasso, materassi, topper, sgabello, sgabelli, mobile, mobili, mobile tv, mobiletto, culla\ntools home =18: cacciavite, viti, vite, bulloni, chiodi, martello, punte del trapano, chiave inglese, pinza, pinze, sega, metro a nastro, scala, cassetta degli attrezzi, carta vetrata, vernice, pennello, pennelli, rullo, pittura, pittura per le pareti, stucco, silicone, colla forte, attak, nastro isolante, legno, assi di legno, piastrelle, rubinetto, soffione, cerniere, tasselli, lucchetto, serratura, copia delle chiavi, duplicato chiavi, duplicato delle chiavi, chiavi, interruttore, presa, ferramenta, bricolage, attrezzi, attrezzo, materiale edile\ntools home housing =110: trapano, avvitatore, tuttofare, idraulico, elettricista, fabbro, imbianchino, falegname, muratore, riparazione, riparazioni, ristrutturazione, tecnico della caldaia, revisione della caldaia, manutenzione della caldaia, manutenzione caldaia, caldaia, spurgo\ngarden home =16: pianta, piante, semi, terriccio, terra per i vasi, concime, fertilizzante, vaso per piante, annaffiatoio, tubo dell'acqua, pala, rastrello, cesoie, vivaio, garden center, giardinaggio, giardino, carbone, carbonella, basilico\ngarden home furniture =180: tagliaerba, tosaerba, barbecue, griglia, mobili da giardino, ombrellone da giardino, giardiniere, piscina gonfiabile\ncrafts hobby fun =13: lana, gomitoli, gomitolo, stoffa, stoffe, tessuto, tessuti, filo, fili, aghi, perline, tela, tele, acquerelli, acrilici, colori, pastelli, tempere, matite colorate, pennelli da pittura, adesivi, glitter, plastilina, das, argilla, merceria, cucito\nhobby fun =35: modellino, modellini, miniature, warhammer, carte pokemon, carte pok\xe9mon, bustine pokemon, figurine, pacchetti di figurine, telescopio, corso di ceramica, corso di ballo, lezioni di ballo, lezione di ballo, corso di cucina, corso di pittura, ceramica\nfun =12: cinema, film, biglietto del cinema, biglietti del cinema, biglietti cinema, biglietto cinema, teatro, biglietti del teatro, biglietto del teatro, museo, musei, biglietto del museo, mostra, mostre, galleria d'arte, zoo, acquario, luna park, parco divertimenti, parco acquatico, giostre, circo, bowling, minigolf, escape room, karaoke, bingo, sala giochi, biliardo, pattinaggio, pista di pattinaggio, go kart, kart, spettacolo comico, visita guidata, audioguida, gita in barca, giro in barca, lotteria, biglietto della lotteria, gratta e vinci, grattino, grattini, superenalotto, lotto, schedina, scommessa, scommesse, totocalcio, casin\xf2, gioco da tavolo, giochi da tavolo, gioco di societ\xe0, giochi di societ\xe0, puzzle, carte da gioco, mazzo di carte, gioco, giochi, svago\nfun party =45: concerto, concerti, biglietti del concerto, biglietto del concerto, biglietti per il concerto, festival, spettacolo, opera, balletto, musical, biglietti, discoteca, ingresso in discoteca, disco, serata, serata fuori, festa, partita, partita di calcio, biglietti della partita, biglietto della partita, stadio, guardaroba, ingresso\nparty fun home =18: palloncini, decorazioni per la festa, fuochi d'artificio, petardi, botti, piatti di carta, bicchieri di plastica, festa di compleanno, coriandoli, stelle filanti\nsport fun =35: palestra, quota della palestra, abbonamento palestra, abbonamento in palestra, abbonamento della palestra, abbonamento alla palestra, yoga, lezione di yoga, lezioni di yoga, corso di yoga, pilates, lezione di pilates, spinning, crossfit, personal trainer, allenatore, nuoto, corso di nuoto, lezioni di nuoto, piscina, arrampicata, bouldering, ping pong, tennis, campo da tennis, lezioni di tennis, padel, campo da padel, campo di padel, lezione di padel, badminton, squash, golf, calcio, calcetto, campo da calcetto, scuola calcio, pallavolo, basket, arti marziali, karate, judo, boxe, danza, scuola di danza, equitazione, lezione di equitazione, sci, skipass, ski pass, noleggio sci, snowboard, surf, gara, iscrizione alla gara, maratona, mezza maratona, pettorale, certificato medico sportivo\nsport fun =28: pallone, palla, palline, palline da tennis, palline da padel, racchetta, manubri, pesi, tappetino yoga, tappetino da yoga, corda per saltare, occhialini, cuffia da piscina, proteine, creatina, integratori sportivi, borsa da palestra, borsone, skateboard, monopattino a spinta, pattini, scarponi da sci, tapis roulant, cyclette, maglia da calcio\noutdoor sport travel fun =45: tenda da campeggio, sacco a pelo, fornelletto, torcia, frigo portatile, campeggio, canna da pesca, esche, licenza di pesca, kayak, canoa, bastoncini da trekking, rifugio\nbike transit sport car =28: bici, bicicletta, biciclette, riparazione della bici, riparazione bici, camera d'aria, lucchetto della bici, casco, casco da bici, luci della bici, pompa della bici, ruota della bici, catena della bici, monopattino, monopattino elettrico, ciclofficina\nfuel car transit =50: benzina, gasolio, diesel, carburante, benzinaio, distributore, stazione di servizio, rifornimento, fare benzina, fatto benzina, messo benzina, messo la benzina, pieno, fatto il pieno, fare il pieno, metano, gpl, pieno di benzina, pieno di metano, pieno di gpl, pieno di gasolio, pieno di diesel, verde\nfuel car transit =15: ricarica dell'auto, ricarica auto, ricarica della macchina, ricaricare la macchina, ricaricato la macchina, ricaricato l'auto, colonnina, colonnina di ricarica\nparking car fuel transit =4: parcheggio, parcheggi, parcheggiare, parcheggiato, parchimetro, strisce blu, grattino del parcheggio, garage, autorimessa, sosta, ticket del parcheggio\ncar fuel transit =9: autolavaggio, lavaggio auto, lavaggio della macchina, lavaggio dell'auto, lavaggio macchina, lavare la macchina, lavato la macchina, lavare l'auto, pedaggio, pedaggi, casello, autostrada, liquido lavavetri, arbre magique, area c, ztl\ncar fuel transit =180: auto, macchina, automobile, meccanico, carrozziere, carrozzeria, gommista, elettrauto, officina, riparazione della macchina, riparazione dell'auto, riparazione auto, tagliando, tagliando auto, tagliando della macchina, revisione, revisione auto, revisione della macchina, revisione dell'auto, cambio olio, cambio gomme, gomme, gomme della macchina, gomme dell'auto, gomme auto, ruote della macchina, gomme invernali, pneumatici, pneumatico, ruote, ruota, freni, pastiglie dei freni, parabrezza, tergicristalli, batteria della macchina, batteria dell'auto, batteria auto, olio motore, ricambi, rata della macchina, rata dell'auto, rata auto, bollo, bollo auto, bollo della macchina, bollo dell'auto, scuola guida, autoscuola, lezione di guida, lezioni di guida, guida, patente, rinnovo patente, rinnovo della patente, carro attrezzi, moto, motorino, scooter, vespa, revisione della moto, casco della moto, casco da moto\ncar fuel transit gov =70: multa, multe, multa per divieto di sosta, multa per eccesso di velocit\xe0\ninsurance car housing =70: assicurazione auto, assicurazione della macchina, assicurazione dell'auto, assicurazione macchina, assicurazione della moto, assicurazione moto, rc auto, assicurazione del motorino, assicurazione dello scooter\ntransit =6: autobus, scuolabus, bus, corriera, pullman, biglietto dell'autobus, biglietto autobus, biglietto del bus, biglietti dell'autobus, biglietto del pullman, metro, metropolitana, biglietto della metro, biglietti della metro, biglietto metro, tram, filobus, biglietto del tram, carnet, carnet di biglietti, abbonamento mezzi, abbonamento dei mezzi, abbonamento ai mezzi, abbonamento autobus, abbonamento dell'autobus, abbonamento metro, abbonamento della metro, abbonamento mensile dei mezzi, mezzi, mezzi pubblici, biglietto, vaporetto, funicolare, car sharing, bike sharing\ntransit =30: treno, treni, biglietto del treno, biglietti del treno, biglietto treno, biglietti treno, regionale, intercity, abbonamento treno, abbonamento del treno, traghetto, biglietto del traghetto, aliscafo\ntransit =12: taxi, corsa in taxi, corsa del taxi, navetta, ncc, passaggio\ntravel transit fun =180: volo, voli, aereo, biglietto aereo, biglietti aerei, biglietto dell'aereo, biglietti dell'aereo, hotel, albergo, alberghi, notte in hotel, notte in albergo, ostello, bed and breakfast, b&b, casa vacanze, casa al mare, appartamento vacanze, viaggio, viaggi, vacanza, vacanze, ferie, weekend fuori, gita fuori porta, crociera, alloggio, pernottamento, villaggio, resort, noleggio auto, noleggio macchina, autonoleggio, macchina a noleggio, assicurazione viaggio, settimana bianca\ntravel transit fun =35: valigia, valigie, trolley, bagaglio, bagagli, bagaglio in stiva, adattatore da viaggio, visto, fototessera, fototessere, tassa di soggiorno, souvenir, calamita, deposito bagagli, cartolina, cartoline\ntravel fun =25: ombrellone, ombrellone e lettini, lettino, lettini, stabilimento balneare, stabilimento, bagno al mare, spiaggia, lido\nkids care =18: pannolini, pannolino, salviette per neonati, omogeneizzati, omogeneizzato, latte in polvere, latte artificiale, ciuccio, ciucci, biberon, cose per il bambino, cose per la bambina, cose per i bambini, cose per il neonato, bavaglino, bavaglini, neonato, bimbo, bimba, bambini\nkids =150: passeggino, carrozzina, seggiolino, seggiolino auto, seggiolone, baby monitor, asilo, asilo nido, nido, scuola materna, baby sitter, babysitter, tata, mantenimento, assegno di mantenimento, centro estivo, campo estivo, grest, doposcuola, ludoteca, retta dell'asilo\nkids fun =9: gonfiabili, giostra, gonfiabile\nkids gifts =10: paghetta, paghetta dei bambini, topolino dei denti\ntoys kids fun gifts =22: giocattolo, giocattoli, lego, bambola, bambole, barbie, peluche, pupazzo, pupazzi, playmobil, macchinina, macchinine, aquilone, bolle di sapone, negozio di giocattoli\npets =25: cibo per il cane, cibo per cani, cibo del cane, cibo per il gatto, cibo per gatti, cibo del gatto, crocchette, crocchette per il cane, crocchette del cane, crocchette per il gatto, crocchette del gatto, scatolette per il gatto, scatolette del gatto, mangime, mangime per i pesci, mangime per pesci, mangime dei pesci, cibo per pesci, cibo per i pesci, cibo dei pesci, pesce rosso, pesci rossi, pesciolino rosso, pesciolini, piante per l'acquario, piante d'acquario, filtro dell'acquario, filtro per l'acquario, pompa dell'acquario, mangime per uccelli, lettiera, sabbia per il gatto, sabbia del gatto, sabbietta, snack per il cane, biscotti per il cane, guinzaglio, collare, collare del cane, pettorina, gioco per il cane, gioco per il gatto, sacchetti per il cane, cuccia, cuccia del cane, tiragraffi, negozio di animali, fieno, antiparassitario, antipulci, boccia dei pesci, cane, cagnolino, cani, gatto, gatti, gattino, gatta, cucciolo, criceto, coniglio, cavallo, mangime del cavallo, maniscalco, ferri di cavallo, gabbia, acquario dei pesci\npets health =70: veterinario, veterinaria, vaccino del cane, vaccini del cane, vaccino del gatto, toelettatura, toelettatore, dog sitter, pensione per cani, pensione del cane, addestratore, assicurazione del cane\nhealth care =12: medicina, medicine, medicinali, medicinale, farmaco, farmaci, ricetta, ticket sanitario, ticket, antidolorifico, antidolorifici, aspirina, aspirine, ibuprofene, paracetamolo, tachipirina, moment, oki, sciroppo, sciroppo per la tosse, spray nasale, collirio, cerotti, bende, garze, vitamine, vitamina, integratori, integratore, antibiotico, antibiotici, termometro, antistaminico, pastiglie, pastiglie per la gola, pillola, pillole, farmacia, parafarmacia, pronto soccorso kit, test di gravidanza, test covid, liquido per lenti a contatto, pomata, tappi per le orecchie, inalatore, magnesio, mascherine, fermenti lattici, omeopatia\nhealth =65: medico, medici, dottore, dottoressa, visita, visita medica, visita specialistica, visita dal dottore, ospedale, clinica, dentista, dentisti, pulizia dei denti, igiene dentale, otturazione, devitalizzazione, corona dentale, apparecchio, apparecchio dei denti, ortodontista, impianto, terapia, terapista, psicologo, psicologa, psicoterapeuta, psichiatra, fisioterapia, fisioterapista, fisio, osteopata, dermatologo, dermatologa, ottico, oculista, visita oculistica, visita dermatologica, visita ginecologica, lenti a contatto, lentine, radiografia, lastra, risonanza, ecografia, esami del sangue, esame del sangue, analisi, analisi del sangue, vaccino, vaccini, operazione, intervento, pronto soccorso, ambulanza, ginecologo, ginecologa, pediatra, podologo, agopuntura, apparecchio acustico, stampelle, ortopedico, cardiologo, nutrizionista, dietologo, logopedista\nhealth =160: occhiali, occhiali nuovi, occhiali da vista, montatura\nsubs =12: abbonamento, abbonamenti, abbonamento mensile, streaming, vpn, cloud, spazio cloud, abbonamento al giornale, patreon, hosting, dominio, antivirus, pay tv, quota associativa\nphone subs housing =18: bolletta del telefono, bolletta del cellulare, tariffa del telefono, contratto del telefono, contratto telefonico, sim, scheda sim, ricarica, ricarica telefonica, ricarica del telefono, ricarica telefono, ricarica del cellulare, ricarica cellulare, ricaricare il telefono, ricaricato il telefono, ricaricato il cellulare, credito telefonico, giga, telefono, cellulare, telefonino\nsubs housing tech =40: internet, bolletta internet, bolletta di internet, wifi, wi-fi, fibra, adsl, telefono fisso, linea fissa, canone rai\nhousing =800: affitto, affitto di casa, affitto della casa, affitto dell'appartamento, canone d'affitto, pigione, mutuo, rata del mutuo, casa, appartamento, stanza, affitto della stanza, caparra, cauzione, acconto casa\npower housing =70: luce, bolletta della luce, bolletta luce, elettricit\xe0, bolletta dell'elettricit\xe0, corrente, bolletta della corrente, gas, bolletta del gas, bolletta gas, bombola, bombola del gas, riscaldamento, spese di riscaldamento, luce e gas, bolletta luce e gas, legna, pellet, sacchi di pellet\nhousing =45: acqua di casa, bolletta dell'acqua, bolletta acqua, condominio, spese condominiali, spese di condominio, spese del condominio, rata del condominio, quota condominiale, tari, tassa sui rifiuti, tassa rifiuti, rifiuti, imu, trasloco, camion per il trasloco, cantina, box, allarme, antifurto, bolletta, bollette, fattura, fatture, utenze\ninsurance housing =60: assicurazione, assicurazioni, polizza, polizza casa, assicurazione della casa, assicurazione sulla casa, assicurazione casa, assicurazione sulla vita, polizza vita\ninsurance health =60: assicurazione sanitaria, assicurazione medica, polizza sanitaria, assicurazione dentistica\ngifts =30: regalo, regali, regalino, regalini, pensierino, pensiero, regalo di compleanno, regalo di natale, regali di natale, regalo di nozze, matrimonio, lista nozze, buono regalo, carta regalo, gift card, bomboniere, bomboniera, busta per il matrimonio, colletta, befana, regalo per la festa della mamma, battesimo, comunione, cresima, laurea\ngifts home =22: fiori, mazzo di fiori, mazzo di rose, rose, tulipani, orchidea, fiorista, fioraio, mimosa, mimose, stella di natale\ngifts =4: biglietto di auguri, biglietto d'auguri, biglietto di compleanno, biglietti di natale, carta da regalo, carta regalo da pacchi, sacchetto regalo\ngifts gov =20: donazione, donazioni, offerta, offerta in chiesa, elemosina, beneficenza, chiesa, raccolta fondi, senzatetto, crowdfunding\nsmoke food fun =6: tabacco, sigarette, sigaretta, pacchetto di sigarette, pacco di sigarette, stecca di sigarette, tabacchi, tabaccaio, tabaccheria, cartine, filtri, filtrini, tabacco da rollare, accendino, accendini, sigaretta elettronica, svapo, liquido per sigaretta elettronica, sigaro, sigari, shisha, narghil\xe8, cannabis, heets, terea, iqos\npost office home =7: francobollo, francobolli, spedizione, spedizioni, spese di spedizione, pacco, pacchi, corriere, posta, raccomandata, raccomandate, ufficio postale, bollettino, bollettini, bollettino postale\ngov housing =50: dichiarazione dei redditi, caf, patronato, modello 730, commercialista, avvocato, avvocata, notaio, passaporto, rinnovo passaporto, rinnovo del passaporto, carta d'identit\xe0, carta di identit\xe0, spid, certificato, certificato di nascita, marca da bollo, marche da bollo, commissione, commissioni, commissione della banca, commissioni bancarie, spese bancarie, spese del conto, canone del conto, interessi, contributi, inps, sindacato, permesso di soggiorno, anagrafe, comune\ngov housing =250: tasse, tassa, imposte, imposta, irpef, iva, f24, agenzia delle entrate\nsavings =100: etf, pac, fondo, fondi, fondo d'investimento, fondo pensione, azioni, cripto, criptovalute, bitcoin, buoni fruttiferi, btp, investimento\nincome =1800: stipendio, salario, busta paga, tredicesima, quattordicesima, paga, pensione, mensilit\xe0, liquidazione, tfr\nincome =250: bonus, premio produzione, premio di produzione, lavoretto, lavoretto extra, disoccupazione, naspi, assegno unico, reddito di cittadinanza, sussidio, borsa di studio, dividendo, dividendi, cedola, cedole, straordinari, diritti d'autore, provvigione, provvigioni, rimborso 730, rimborso spese\n"),u=A.daU("food =38: esselunga, coop, la coop, ipercoop, conad, conad city, spazio conad, carrefour, carrefour express, carrefour market, lidl, eurospin, md, md discount, aldi, penny, penny market, pam, pam local, panorama, despar, eurospar, interspar, crai, sigma, tigros, iper, bennet, famila, il gigante, unes, u2, viaggiator goloso, todis, tuod\xec, sisa, simply, auchan, naturas\xec, natura s\xec, eataly, cortilia, everli, prix, in's, in's mercato, dpi\xf9, a&o, migross, basko, ekom, dec\xf2, dok, metro cash and carry, elite supermercati, supermercati tigre, spak, rossetto, al\xec supermercati, al\xec, mercat\xf2, borello, gulliver, sole 365, sole365, ard discount, ard, spar, migros, coop svizzera, denner, volg, manor food\nfood home clothes =70: coin, la rinascente, rinascente, upim, oviesse, manor, globus\neat =6: starbucks, 12oz, venchi, grom, cioccolatitaliani, la romana, amorino, illy, lavazza, bar centrale, autogrill, chef express\neat =13: mcdonald's, mcdonalds, mc donald's, mc donalds, mcdonald, mcdrive, mc drive, mc, burger king, kfc, domino's, dominos, old wild west, roadhouse, roadhouse grill, rossopomodoro, spizzico, la piadineria, spontini, poke house, i love poke, alice pizza, wiener haus, wienerhaus, lowengrube, l\xf6wengrube, doppio malto, signorvino, miscusi, pescaria, billy tacos, five_guys, subway, america graffiti, calavera, flower burger, panino giusto, that's vapore, obic\xe0, eccellenze campane, sorbillo, temakinho, zushi, daruma, rom'antica, ciao ristorante, fratelli la bufala, burgez, pie, pizzium, popeyes\neat =22: glovo, just eat, justeat, uber eats, ubereats, deliveroo, too good to go, foodora, foodracers, alfonsino\ncare =18: tigot\xe0, acqua e sapone, acqua & sapone, sephora, douglas, kiko, kiko milano, lush, bottega verde, l'erbolario, erbolario, yves rocher, pinalli, marionnaud, limoni_shop, caddy's, caddys, la gardenia, rituals, the body shop, body shop, wycon, nyx, dm, risparmio casa, saponi e profumi, equivalenza, rossmann, na\xefma, naima\nhair care =25: jean louis david, toni & guy, tony & guy\nclothes =45: zara, h&m, hm, ovs, benetton, united colors, terranova, calliope, primark, piazza italia, intimissimi, calzedonia, tezenis, yamamay, stradivarius, bershka, pull and bear, pull & bear, pull bear, mango_shop, alcott, subdued, conbipel, original marines, shein, zalando, vinted, uniqlo, massimo dutti, kiabi, gutteridge, tally weijl, liu jo, liujo, pinko, twinset, twin set, guess, gucci, prada, max mara, sisley, stefanel, harmont & blaine, levi's, levis, c&a, asos, tommy hilfiger, lacoste, calvin klein, ck, diesel store, carpisa, desigual, brandy melville, lovable, goldenpoint, golden point, camicissima, nara camicie, pepco, new yorker, bata abbigliamento, privalia, kasper\nshoes clothes =65: geox, pittarosso, pittarello, scarpe & scarpe, scarpe e scarpe, foot locker, footlocker, bata, deichmann, aw lab, awlab, primadonna, birkenstock, dr martens, vans, converse, crocs, snipes, nero giardini, superga, camper, clarks\njewelry clothes gifts =60: pandora, swarovski, stroili, stroili oro, bluespirit, blue spirit, morellato, brosway, trollbeads, bulgari\nsport clothes fun =50: nike, adidas, puma, decathlon, decatlon, cisalfa, cisalfa sport, maxi sport, df sport, sportler, sport specialist, game 7 athletics, intersport, new balance, asics, under armour, the north face, north face, salomon\ntech =90: mediaworld, media world, media market, mediamarkt, unieuro, euronics, trony, comet, expert elettronica, apple store, apple, samsung, xiaomi, huawei, back market, eprice, monclick, swappie, refurbed, r store, juice, wegil, galimberti\ngaming fun tech =45: gamestop, game stop, playstation store, playstation plus, ps plus, xbox game pass, game pass, nintendo online, nintendo eshop, epic games, gamelife\nhome furniture =30: zara home, h&m home, maisons du monde, kasanova, casa_shop, tiger, flying tiger, thun, coincasa, coin casa, lagostina, bialetti, croff, l'isola che non c'\xe8, happy casa, sorelle ramonda\nhome food =8: action, tedi, negozio dei cinesi, dai cinesi, cinesi, bazar, tutto a un euro, maury's, maurys\nfurniture home =80: ikea, mondo convenienza, conforama, poltronesof\xe0, poltrone e sof\xe0, chateau d'ax, jysk, divani & divani, divani e divani, mercatone uno, westwing, lovethesign, eminflex, emma materassi, calligaris, natuzzi\ntools home garden =40: leroy merlin, leroy, brico, bricocenter, brico center, brico io, bricoio, bricoman, tecnomat, obi, bricofer, brico ok, bauhaus, self italia, w\xfcrth\ngarden home =25: viridea, floricoltura\ncrafts hobby fun =18: tiger creativo, opitec, hobbyland, fai da te creativo, legami\nbooks fun school =18: feltrinelli, la feltrinelli, mondadori, mondadori store, ibs, libraccio, giunti, giunti al punto, libreria universitaria, ubik, amazon kindle, buffetti\nfuel car transit =48: eni, eni station, agip, q8, ip, ip matic, tamoil, esso, shell, api, totalerg, total erg, erg, repsol, enercoop, retitalia, costantin, beyfin, enel x, be charge, becharge, tesla supercharger, ionity, free to x, neogasauto, avia, bp\ncar =60: norauto, midas, euromaster, driver center, feu vert, autodoc, carglass, aci, bosch car service, first stop, motorizzazione\ncar transit fuel =15: telepass, unipolmove, autostrade, autostrade per l'italia, easypark, easy park, mycicero, moneygo, saba, apcoa, quick no problem\ntransit =12: uber, freenow, free now, it taxi, ittaxi, bolt, trenitalia, italo, frecciarossa, frecciabianca, frecciargento, trenord, atm, atac, gtt, anm, actv, amat, tper, tplinea, at bus, flixbus, itabus, marino bus, marinobus, blablacar, bla bla car, lime, dott, bird, ridemovi, enjoy, share now, sharenow, zity, cooltra, leonardo express, malpensa express, circumvesuviana, sbb, ffs, moovit\ntravel transit fun =160: airbnb, booking, booking.com, ryanair, ita airways, ita, easyjet, wizz air, wizzair, volotea, vueling, alitalia, neos, aeroitalia, lufthansa, air france, tirrenia, moby, grimaldi, grimaldi lines, gnv, toremar, corsica ferries, costa crociere, msc crociere, msc, alpitour, veratour, valtur, eden viaggi, expedia, trivago, edreams, volagratis, lastminute, hostelworld, skyscanner, nh hotel, nh, ibis, hertz, europcar, sixt, avis, maggiore, budget noleggio, locauto, leasys, b&b hotel, best western\nkids clothes =30: pr\xe9natal, prenatal, chicco, io bimbo, iobimbo, bimbo store, bimbostore, brums, mayoral, okaidi, idex\xe8\ntoys kids fun gifts =28: toys center, toys, citt\xe0 del sole, la citt\xe0 del sole, imaginarium, rocco giocattoli, lego store, disney store, toysuper\npets =35: arcaplanet, maxi zoo, maxizoo, l'isola dei tesori, isola dei tesori, zooplus, robinson pet shop, pet store conad, fortesan, giulius, giulius pet shop, demas\nhealth =45: salmoiraghi, salmoiraghi e vigan\xf2, grandvision, grand vision, nau, avanzi, vision ottica, ottica avanzi, fielmann, amplifon, vitaldent, dentalpro, dental pro, santagostino, centro medico santagostino, humanitas, synlab, bianalisi, lloyds farmacia, lafarmacia, miodottore, serenis, unobravo, efarma, amicafarmacia, redcare, farma\xe8, holland & barrett\nsubs fun =13: netflix, spotify, spotify family, canone dazn, abbonamento dazn, disney plus, disney+, disney, amazon prime, prime video, prime, dazn, infinity, mediaset infinity, now_tv, now tv, sky, sky go, nowtv, timvision, tim vision, raiplay, apple music, apple tv, apple one, icloud, google one, google drive, dropbox, youtube premium, youtube music, youtube, crunchyroll, paramount plus, paramount+, discovery plus, discovery+, eurosport, audible, storytel, kindle unlimited, tidal, deezer, twitch, adobe, photoshop, canva, chatgpt, chat gpt, claude, notion, tinder, bumble, duolingo, strava, linkedin, linkedin premium, corriere della sera, la repubblica, repubblica, gazzetta dello sport, il sole 24 ore, il post, il fatto quotidiano, hbo, hbo max, max_tv, aruba, babbel, playstation network\nsport fun =32: mcfit, mc fit, virgin active, fitactive, fit active, anytime fitness, 20 hours, 24hours fitness, getfit, get fit, fitprime, gympass, wellhub, urban sports, technogym, orangetheory, california academy, aspria, sportcity, tonic, playtomic\nphone subs housing =30: tim, vodafone, wind, windtre, wind tre, wind 3, iliad, ho mobile, ho_mobile, kena, kena mobile, fastweb, postemobile, poste mobile, coopvoce, coop voce, very mobile, very_mobile, spusu, tiscali, lycamobile, eolo, linkem, sky wifi, sunrise, swisscom, 1mobile, digi, rabona mobile\npower housing =70: enel, enel energia, servizio elettrico nazionale, eni luce, eni gas e luce, plenitude, eni plenitude, a2a, a2a energia, hera, iren, edison, acea, sorgenia, illumia, octopus energy, octopus, italgas, nen, e.on, eon, engie, wekiwi, pulsee, dolomiti energia, estra, alperia, argos energia, agsm, edison energia, axpo\nhousing =45: acquedotto, smat, abbanoa, acquedotto pugliese, publiacqua, gruppo cap, verisure, sector alarm, immobiliare.it, idealista, amsa, multiutility\ninsurance car housing =60: unipolsai, unipol, generali, allianz, axa, zurich, genertel, linear assicurazioni, conte assicurazioni, prima assicurazioni, prima.it, verti, reale mutua, cattolica assicurazioni, cattolica, sara assicurazioni, quixa, direct line, genialloyd, zuritel, helvetia, vittoria assicurazioni, groupama, facile.it, facile it, segugio, bene assicurazioni, la mobiliare\ninsurance health =60: unisalute, rbm salute, metlife, fasi, fondo est, metasalute, previmedical\npost office home =8: poste, poste italiane, brt, bartolini, sda, gls, dhl, ups, fedex, inpost, tnt, mail boxes etc, nexive, packlink, la posta\ngifts gov =20: unicef, croce rossa, emergency, airc, telethon, caritas, save the children, greenpeace, wwf, medici senza frontiere, lega del filo d'oro, amnesty, amnesty international, actionaid, ail, banco alimentare, enpa, gofundme, wikipedia, fai_fondo, legambiente\ngifts =25: interflora, etsy, smartbox, wonderbox, faxiflora, boscolo gift\nfun =12: uci cinemas, uci, the space, the space cinema, cinelandia, anteo, notorious cinemas, gardaland, mirabilandia, leolandia, zoomarine, cinecitt\xe0 world, italia in miniatura, aquafan, caneva, movieland, etnaland, acquario di genova, uffizi, colosseo, musei vaticani, pinacoteca di brera, ticketone, ticketmaster, vivaticket, snai, sisal, lottomatica, eurobet, goldbet, bet365, planetwin, tiqets, getyourguide, san siro, la scala\nsavings =100: moneyfarm, trade republic, degiro, etoro, coinbase, binance, scalable, scalable capital, directa, gimme5, young platform, trading_212, euclidea, tinaba\n? =30: amazon, ebay, subito, subito.it, wallapop, aliexpress, ali express, temu, wish, groupon, klarna, scalapay, mercatino, mercatino dell'usato, centro commerciale, outlet, acquisto online, acquisti, acquisto, compere, shopping, cose, cosette, cosa, varie, vari, cavolate, sciocchezze, sfizio, sfizi, roba\n"),t=B.b("(?<![a-z])(?:l|d|dell|all|nell|un)'",!0,!1),s=E.dC("di del dello della dei degli delle il lo la i gli le un uno una a al allo alla ai agli alle da dal dallo dalla dai dagli dalle per mio mia miei mie\n"),r=E.dC("ristorante trattoria osteria pizzeria bar pub birreria bistrot mensa giapponese cinese messicano indiano tailandese greco agriturismo braceria chiosco tavola\n"),q=E.dC("abbonamento biglietto biglietti ingresso app bolletta fattura gioco giochi lezione corso pacco ordine quota tariffa rata spesa pranzo cena colazione vestiti cose pagamento ricarica\n"),p=E.dC("viaggio vacanza vacanze ferie macchina auto bar mercato ingresso biglietto biglietti bambini bimbo bimba neonato cane gatto casa gioco giochi telefono cellulare tavolo giardino scala copie cavallo corso lezione cose cosa acquisti pranzo cena cene mangiare mangiato serata festa pacco pacchi piatto piatti taglio bolletta fattura crema scuola universit\xe0 matrimonio compleanno guida disco play basso assicurazione apple carta pulizia pulizie acqua posta verde box prima mare spiaggia ospedale comune chiesa offerta stadio dolce computer scatole scatola visita visto passaggio colori verdure ricarica centro mercatino pensione gara luce subito\n"),o=B.b("^(?:i miei )?(?:acquisti|compere|shopping)(?: online)?$|^einkaufen$",!0,!1),n=B.a6("G<mX>"),m=y.N
n=B.bp(["pets",B.c([E.du("Cane","cane|cani|hund|dog","guinzagl|cucciol|cuccia|collar"),E.du("Gatto","gatt[oai]|katze|cat","lettier|sabbi|tiragraffi"),E.du("Cavallo","cavall[oi]|pferd|horse","maniscalc|fieno|equit|sella"),E.du("Acquario","pesci|acquari[oi]?","boccia|pesc[ei](?![a-z])"),E.du("Uccelli","uccell[oi]|uccellini","gabbia|uccell")],n),"car",B.c([E.du("Auto","auto|macchina","gomm|pneumat|ruot|meccanic|carrozz|olio|fren|revision|taglian|bollo|parabrez|pedagg|casello|telepass|parchegg|multa|patente|lavagg|batteria|autostrad"),E.du("Moto","moto|motorino|scooter","moto|scooter|vespa"),E.du("Bici","bici|bicicletta","bici"),E.du("Parcheggio","parcheggio","parchegg|strisce blu|parchim|sosta")],n),"transit",B.c([E.du("Autobus e treno","metro|bus|autobus|treno|treni|mezzi","metro|bus|tren|tram|bigliett|abbonament|regional|italo|freccia"),E.du("Taxi","taxi|uber","taxi|uber|bolt")],n),"health",B.c([E.du("Dentista","dentista","dent|otturaz|devital|ortodon|impiant|apparecch"),E.du("Medico","medic[oi]|dottore","medic[oi]|dottor|visit|fisio|clinic|ospedal|psico|gineco|pediat|dermat|analis|ecogr|radiogr"),E.du("Farmacia","farmac(?:ia|a)|medicin[ea]","farmac|medicin|pastigl|pillol|sciropp|ricett|ibuprof|parac|tachip|aspirin|vitamin|antibio")],n)],m,B.a6("A<mX>"))
m=B.bw($.dIE(),m)
m.C(0,$.d0L())
return E.aOX(w,r,t,n,m,s,q,o,u,A.een(),v,p)})
x($,"eSy","dIE",()=>E.dC("io tu lui lei noi voi loro mi ti ci vi si se me te ne lo la li le gli il i un uno una uni une l d c m s t v n mio mia miei mie tuo tua suo sua suoi sue nostro nostra nostri nostre loro\nquesto questa questi queste quello quella quelli quelle quel quei quegli stesso stessa stessi stesse altro altra altri altre qualche alcuni alcune qualcosa\ndi del dello della dei degli delle da dal dallo dalla dai dagli dalle a al allo alla ai agli alle ad in nel nello nella nei negli nelle su sul sullo sulla sui sugli sulle con col coi per tra fra senza verso contro durante circa presso come secondo\ne ed o od ma pero anche pure neanche non che perche se poi dopo dunque quindi allora inoltre oppure mentre piu meno molto molta molti molte poco poca pochi tanto tanta tanti tante troppo tutto tutta tutti tutte ogni solo soltanto solamente appena quasi circa praticamente intorno niente nulla gia ancora sempre mai cosi\nho hai ha abbiamo avete hanno avevo aveva avevamo avuto avere avro ee sono sei siamo siete era erano ero eravamo fu furono stato stata stati state essere sara saranno sarebbe\nspeso spesa_v spendo spendere spende spesi pagato pagata pagati pagate pago paghiamo pagare paga_v pagai comprato comprata comprati comprate compro comprare comprai preso presa presi prese prendo prendere prendi costa costano costato costata costati costate costava costavano costare viene vengono venuto venuta venuti venute venivano fatto fatta fatti fatte faccio fare fai facciamo andato andata andati andate andare vado va vanno andavo tornato tornata tornando uscito uscita_v usciti uscire\nmesso messa messi messe metti mettere mettimi mettilo mettila mettici metto segna segnami segnalo segnala segnare registra registrare aggiungi aggiungere aggiungimi inserisci inserire scrivi annota annotare salva voglio vorrei volevo devo dovevo dovrei ho_bisogno serve servono puoi potresti posso dammi lasciato lasciata lascio ordinato ordinata ordinati ordino portato portata porto bevuto bevuti bevute bevuta mangiato_v passato passata passati preso_v trovato_v scelto acquistato acquistata acquistati acquistate usato\noggi ieri altroieri avantieri domani dopodomani mattina mattino mattinata stamattina stamane pomeriggio sera stasera stanotte notte mezzogiorno giorno giorni settimana settimane mese mesi anno anni adesso ora prima dopo presto tardi momento attimo volta volte scorso scorsa scorsi scorse prossimo prossima ultimo ultima ultimi ultime primo prima primi prime secondo seconda terzo terza fa\nlunedi martedi mercoledi giovedi venerdi sabato domenica weekend finesettimana\ngennaio febbraio marzo aprile maggio giugno luglio agosto settembre ottobre novembre dicembre\neuro eur centesimo centesimi cent dollaro dollari franco franchi sterlina sterline totale prezzo importo somma costo conto_t cifra\neh ehm em mh mhm mmm hmm ah oh beh be boh mah uh uffa ok okay va_bene bene male ciao grazie prego favore senti guarda vedi ecco dai_i vediamo diciamo dico aspetta scusa scusami esatto esattamente credo penso suppongo immagino forse magari tipo sai vero certo mannaggia cavolo accidenti oddio madonna insomma comunque cioe praticamente\nnuovo nuova nuovi nuove vecchio vecchia vecchi vecchie buono buona buoni buone bello bella belli belle grande grandi piccolo piccola piccoli piccole caro cara cari care economico economica veloce veloci paio bel buon gran nostro mezzo mezza mezzi_v invece anziche\ndove quando chi quale quali quanto quanta quanti quante qui qua li_ la_ si_ vicino dentro fuori sotto sopra giu su\nnegozio posto negozi centro zona citta paese fondo_v\nmarito moglie fidanzato fidanzata compagno compagna ragazzo ragazza\npersona persone gente testa\nbancomat credito debito visa\ncosa ritorno andata pezzo pezzi unita confezione confezioni sacchetto chilo chili etto etti litro litri\nsoldi quota_v pari ciascuno ciascuna cadauno cadauna cento_v\n"))
x($,"f3L","d0L",()=>E.dC("dato data dati date do dare diamo danno dava inviato inviata mandato mandata mandati mandare mando trasferito trasferisci trasferire trasferisco trasferimento bonifico bonificato prestato prestata prestati presto_v prestare restituito restituita restituiti restituire reso resa resi ridato ridati ridata devo_v doveva deve devono regalato regalata regalati incassato incassati incassare guadagnato guadagnati guadagno vinto vinti vincita venduto venduta venduti vendute vendere trovato trovati ricevuto ricevuta_v ricevuti ricevere arrivato arrivata arrivati arrivate accreditato accreditati accredito donato donati perso persi affittato noleggiato riparato riparata aggiustato aggiustata sistemato prenotato prenotata offerto invitato visitato visto_v rinnovato rinnovata cambiato cambiata festeggiato tagliato\nprelevato prelevati prelevare preleva prelievo prelevo ritirato ritirati ritirare ritiro versato versati versare versa verso_v versamento depositato depositati depositare deposito_v deposita ricaricato ricaricata ricaricare ricarico sposta spostato spostati spostare spostamento passa passo passare risparmiato risparmiati risparmiare risparmia accantonato accantonati accantona parte metto investito investiti investire tolto tolti togliere diviso divisa rimborsato rimborsati rimborso rimborsata riavuto recuperato pagamento sconto mancia ribasso offerta_v riempito ripreso\n"))
x($,"f3E","dST",()=>B.b("(?<![a-z])(?:stipendio|salario|busta paga|tredicesima|quattordicesima|incassat[oi]|incasso|(?:mi|ci) (?:ha|hanno|avevano|aveva) (?:gia )?(?:dat[oi]|ridat[oi]|pagat[oi]|res[oi]|restituit[oi]|rimborsat[oi]|regalat[oi]|mandat[oi]|inviat[oi]|versat[oi]|accreditat[oi]|prestat[oi]|trasferit[oi]|bonificat[oi]|fatto un (?:bonifico|satispay|regalo))(?! (?:uno )?sconto)|(?:mi|ci) (?:da|danno|ridanno|restituisce|restituiscono|rimborsa|rimborsano|paga|pagano|manda|mandano|deve|devono|doveva)|(?:mi |ci )?(?:ee|sono) (?:arrivat[oaie]|stat[oi] (?:accreditat[oi]|rimborsat[oi])|entrat[oi])|rimbors[oi]|rimborsat[oi]|cashback|(?:ho |abbiamo )?(?:restituito|reso|riportato|riportata)(?! \\$?\\d+ (?:a|ad|al|alla|ai) )|vendut[oaie]|vendita|(?:ho |abbiamo )?guadagnat[oi]|guadagno|vint[oi]|vincita|trovat[oi] \\$?\\d+|entrata|entrate|ereditat[oi]|eredita|borsa di studio|sussidio|disoccupazione|(?:ho |abbiamo )?ricevut[oi]|dividend[oi]|accredito|accreditat[oi]|assegno unico|ho preso di stipendio)(?![a-z])",!0,!1))
x($,"f3J","dSX",()=>B.b("(?<![a-z])(?:gli|le|loro) (?:ho |abbiamo )?(?:dat[oi]|pagat[oi]|prestat[oi]|restituit[oi]|res[oi]|ridat[oi]|mandat[oi]|inviat[oi]|regalat[oi]|fatto|do|devo|dovevo)|(?:ho |abbiamo )?(?:prestato|prestati|dato|dati|regalato|mandato|inviato|ridato|restituito|restituiti)(?: \\$?\\d+)? (?:a|ad|al|alla|ai|alle) |(?:mi|ci) (?:ee|sono) (?:costat|venut)|ho (?:prestato|speso|pagato)|speso|spesi(?![a-z])",!0,!1))})()};
(a=>{a["63Wp4Ty06o3CIhWNoOFp9tz2HlU="]=a.current})($__dart_deferred_initializers__);
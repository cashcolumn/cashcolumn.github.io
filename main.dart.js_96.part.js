((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,D,H,K,G,E,L,F,I,M,A={
KT(d){var x
switch(d){case"primo":x=1
break
case"ultimo":x=31
break
default:x=B.aX(B.E(d,"_",""),null)
break}return x!=null&&x>=1&&x<=31?x:null},
od(d,e,f){var x=B.ac(B.an(d,e+1,0,0,0,0,0))
return B.an(d,e,f>x?x:f,0,0,0,0)},
d7X(d,e){var x=A.od(B.L(d),B.W(d),e)
return x.eb(d)?A.od(B.L(d),B.W(d)+1,e):x},
d9S(d,e){var x,w,v,u=B.b("(?<![^ ])(?:"+("(?:fino a(?:l|d|lla)?|sino a(?:l|d)?|finisce (?:a|ad|nel|in)|scade (?:a|ad|nel|in)) (?:(?:la )?fine (?:di |del )?)?(?:"+$.cNC()+"(?: (?:del |di )?(20\\d\\d))?|(20\\d\\d))")+")(?![^ ])",!0,!1).q(d)
if(u==null)return null
x=u.b
w=x[3]
if(w!=null){x=w
x.toString
return B.an(B.ar(x,null),12,31,0,0,0,0)}w=C.ku.h(0,x[1])
w.toString
x=x[2]
v=B.aX(x==null?"":x,null)
if(v==null)v=w<B.W(e)?B.L(e)+1:B.L(e)
return B.an(v,w+1,0,0,0,0,0)},
eaf(d,e){var x,w,v,u,t=B.an(B.L(e),B.W(e),B.ac(e),0,0,0,0)
A.e5K(d,t)
x=new A.cyP(t)
w=new A.czb()
v=new A.cza(d)
v.$2("a (?:domani|dopo|stasera|presto|lunedi)(?= |$)",new A.cyQ())
v.$2("(?:di |da |dell |dal )?altroieri(?: (?:di |nel |in |al |a )?(?:mattina|mattino|mattinata|pomeriggio|sera|notte|mezzogiorno|pranzo(?= \\^)))?|(?:di )?avantieri(?: (?:di |nel |in |al |a )?(?:mattina|mattino|mattinata|pomeriggio|sera|notte|mezzogiorno|pranzo(?= \\^)))?|(?:2|due) giorni fa",new A.cyR(w))
v.$2("(?:di |da )?ieri(?: (?:di |nel |in |al |a )?(?:mattina|mattino|mattinata|pomeriggio|sera|notte|mezzogiorno|pranzo(?= \\^)))?|(?:la )?notte scorsa|la scorsa notte",new A.cyS(w))
v.$2("dopodomani(?: (?:di |nel |in |al |a )?(?:mattina|mattino|mattinata|pomeriggio|sera|notte|mezzogiorno|pranzo(?= \\^)))?",new A.cz2(w))
v.$2("(?:di |da )?oggi(?: stesso)?(?: (?:di |nel |in |al |a )?(?:mattina|mattino|mattinata|pomeriggio|sera|notte|mezzogiorno|pranzo(?= \\^)))?|(?:di )?(?:stamattina|stamane|stamani|stasera|stanotte)|questa (?:mattina|sera|notte)|questo pomeriggio|(?:poco|un attimo|un momento|un ora|qualche ora|mezz ora) fa|proprio adesso|(?:adesso )?adesso|proprio ora",new A.cz3(w))
v.$2("(?:di|alla|al|nel|in|per la|la) (?:mattina|mattino|pomeriggio|sera|notte)(?! %)|a mezzogiorno",new A.cz4())
v.$2("(?:per |di )?domani(?: (?:di |nel |in |al |a )?(?:mattina|mattino|mattinata|pomeriggio|sera|notte|mezzogiorno|pranzo(?= \\^)))?",new A.cz5(w))
v.$2("(?:circa )?(un|uno|una|\\d{1,3}) (giorn[oi]|settiman[ae]|mes[ei]|ann[oi]) fa",new A.cz6(w,x,t))
v.$2("qualche giorno fa|alcuni giorni fa",new A.cz7(w))
v.$2("(?:il |l |lo |la |del |della |dal |dalla |al |di |nel |da |ad? )?(lunedi|martedi|mercoledi|giovedi|venerdi|sabato|domenica) della (?:settimana scorsa|scorsa settimana)|(?:la )?(?:settimana scorsa|scorsa settimana) (?:di )?(lunedi|martedi|mercoledi|giovedi|venerdi|sabato|domenica)",new A.cz8(w,t))
v.$2("(?:nella |della |la )?(?:settimana scorsa|scorsa settimana|settimana passata)",new A.cz9(w))
v.$2("(?:il |l |lo |la |del |della |dal |dalla |al |di |nel |da |ad? )?(lunedi|martedi|mercoledi|giovedi|venerdi|sabato|domenica) (?:prossimo|prossima|che viene)|(?:il |la )?prossim[oa] (lunedi|martedi|mercoledi|giovedi|venerdi|sabato|domenica)",new A.cyT(t,w))
v.$2("(?:per )?(?:la )?(?:settimana prossima|prossima settimana)",new A.cyU(w))
v.$2("(?:per )?(?:il )?(?:mese prossimo|prossimo mese)",new A.cyV(w))
u=$.cNC()
v.$2("(?:il |l |lo |la |del |della |dal |dalla |al |di |nel |da |ad? )?(?:(lunedi|martedi|mercoledi|giovedi|venerdi|sabato|domenica) )?(?:giorno )?(\\d{1,2}_?|primo|ultimo) (?:di )?"+u+"(?: (?:del )?(20\\d\\d))?",new A.cyW(t,w,x))
if(!D.c.B(d.a,new A.cyX())){v.$2("(?:nel |del |il )?(?:mese scorso|scorso mese)",new A.cyY(w,x,t))
v.$2("(?<!fino |sino |da )(?:(?:a |ad |di |verso )?(?:(inizio|meta|fine) (?:di )?|(?:a|ad|in|di) ))"+u,new A.cyZ(t,x,w))}v.$2("(?:tra|fra) (un|uno|una|\\d{1,2}) (giorn[oi]|settiman[ae])",new A.cz_(w))
v.$2("(?:(?:il |l |lo |la |del |della |dal |dalla |al |di |nel |da |ad? )?(?:quest[oa] )?(?:scors[oa] )?)(lunedi|martedi|mercoledi|giovedi|venerdi|sabato|domenica)(?: scors[oa]| passat[oa])?(?: (?:di |nel |in |al |a )?(?:mattina|mattino|mattinata|pomeriggio|sera|notte|mezzogiorno|pranzo(?= \\^)))?",new A.cz0(t,w))
v.$2("(?<!(?:menu|piatto) (?:del )?)(?:(?:il|l|del|dal|al) (?:giorno )?|giorno )(\\d{1,2}_?|primo(?= [@$]| $|$)|(?<=giorno )primo)(?! (?:percent|per cento|che|ee|era|non|x|per|sono|euro)|$ )",new A.cz1(d,t,w,x))},
e5K(d,e){var x,w=new A.cpE(e),v=new A.cpz(d),u=new A.cpv(w,e)
v.$2("non (?:ee|era|sono) (?:un |una )?(?:(?:spesa|costo|pagamento) )?(?:fiss[oa]|ricorrente|mensile|abbonamento|periodic[oa])|(?:solo|soltanto) (?:per )?(?:una volta|questa volta|questo mese|oggi)|una volta sola|una sola volta|una tantum|(?:una )?spesa (?:unica|singola)|non (?:si ripete|ogni mese|tutti i mesi)",new A.coK())
x=$.cNC()
v.$2("(?:(?:(?:una volta|1 volta) )?(?:al|ogni) mese|tutti i mesi|di ogni mese|mensil(?:e|i|mente)|mese per mese)(?: ,)?(?: (?:sempre|a partire|entro))? (?:il |l |al |dal |del )(?:giorno )?(\\d{1,2}_?|primo|ultimo)(?! (?:di |"+x+"|euro|percent))",new A.coL(u))
v.$2("(?:sempre )?(?:(?:il |l |sempre il |al |dal |entro il )?(?:giorno )?(\\d{1,2}_?|primo|ultimo) (?:di ogni mese|del mese|d ogni mese)|(?:il |l |al |dal )(?:giorno )?(\\d{1,2}_?|primo|ultimo) (?:ogni mese|tutti i mesi|mensilmente|al mese))",new A.coM(u))
v.$2("(?:ogni|tutti i) (?:giorno )?(\\d{1,2}_?|primo) (?:del|di ogni) mese",new A.coN(u))
v.$2("(?:(?:a|alla|ogni) )?(?:fine|l ultimo giorno del|ultimo del) (?:di ogni |del |ogni )?mese(?: ogni mese)?",new A.coO(u))
v.$2("(?:a|all|ad|ogni|al) ?(?:l )?inizio (?:di ogni |del |ogni )?mese(?: ogni mese)?|(?:il )?primo del mese",new A.coP(u))
v.$2("ogni (\\d{1,2}) mesi (?:il |l )(?:giorno )?(\\d{1,2}_?|primo|ultimo)",new A.coQ(u))
u=new A.cpU(e,w)
v.$2("(?:(?:(?:una volta|1 volta) )?(?:al(?: l)?|ogni) anno|al anno|tutti gli anni|annual(?:e|i|mente))(?: ,)? (?:il |l |a |ad |in )?(?:giorno )?(?:(\\d{1,2}_?|primo|ultimo) (?:di )?)?"+x,new A.coS(u))
v.$2("(?:il |l |a |ad |in )?(?:giorno )?(?:(\\d{1,2}_?|primo|ultimo) (?:di )?)?"+x+"(?: ,)? (?:(?:(?:una volta|1 volta) )?(?:al(?: l)?|ogni) anno|al anno|tutti gli anni|annual(?:e|i|mente))",new A.coT(u))
v.$2("ogni (?:(\\d{1,2}_?|primo|ultimo) )?"+x,new A.coU(u))
v.$2("(?:ogni (\\d{1,2}) settimane (?:di |il |la )?|(?:ogni settimana|tutte le settimane|(?<!spesa )settimanale|settimanalmente|a settimana) (?:di |il |la )?|tutti i |tutte le |ogni )(lunedi|martedi|mercoledi|giovedi|venerdi|sabat[oi]|domenic(?:a|he))",new A.coV(w,new A.cpO(e)))
v.$2("ogni (\\d{1,2}) (giorni|settimane|mesi|anni)",new A.coW(w))
C.dA4.aJ(0,new A.coX(v,w))
v.$2("% (?:, )?(?:(?:sempre|a partire|entro) )*(?:il |l |del |dal |al )(?:giorno )?(\\d{1,2}_?|primo|ultimo)(?! (?:di |"+x+"|euro))",new A.coY(w,e))
v.$2("%(?: (?:, |e |ee )*%)+",new A.coZ())
v.$2("%(?: [^ %]+){0,4}? ((?:a partire |partendo |iniziando |inizia )?(?:da|dal|dall)(?: l)? (?:(domani)|(?:(?:giorno )?(\\d{1,2}_?|primo|ultimo) (?:di )?|(?:prossimo|inizio) (?:di )?)?"+x+"(?: (?:del )?(20\\d\\d))?|(prossimo mese|mese prossimo)))",new A.cp_(e,w))
w=new A.cpq()
v.$2("% (?:, )?(?:fino a(?:l|d|lla)?|sino a(?:l|d)?|finisce (?:a|ad|nel|in)|scade (?:a|ad|nel|in)) (?:(?:la )?fine (?:di |del )?)?(?:"+D.b.F(x,"(","(?:")+"(?: (?:del |di )?20\\d\\d)?|20\\d\\d)",new A.cp0(w,e))
v.$2("% (?:, )?per (?:i prossimi )?(\\d{1,2}) (mesi|anni|settimane)",new A.cp2(e,w))},
cyP:function cyP(d){this.a=d},
czb:function czb(){},
cza:function cza(d){this.a=d},
cyQ:function cyQ(){},
cyR:function cyR(d){this.a=d},
cyS:function cyS(d){this.a=d},
cz2:function cz2(d){this.a=d},
cz3:function cz3(d){this.a=d},
cz4:function cz4(){},
cz5:function cz5(d){this.a=d},
cz6:function cz6(d,e,f){this.a=d
this.b=e
this.c=f},
cz7:function cz7(d){this.a=d},
cz8:function cz8(d,e){this.a=d
this.b=e},
cz9:function cz9(d){this.a=d},
cyT:function cyT(d,e){this.a=d
this.b=e},
cyU:function cyU(d){this.a=d},
cyV:function cyV(d){this.a=d},
cyW:function cyW(d,e,f){this.a=d
this.b=e
this.c=f},
cyX:function cyX(){},
cyY:function cyY(d,e,f){this.a=d
this.b=e
this.c=f},
cyZ:function cyZ(d,e,f){this.a=d
this.b=e
this.c=f},
cz_:function cz_(d){this.a=d},
cz0:function cz0(d,e){this.a=d
this.b=e},
cz1:function cz1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cpE:function cpE(d){this.a=d},
cpz:function cpz(d){this.a=d},
cpv:function cpv(d,e){this.a=d
this.b=e},
coK:function coK(){},
coL:function coL(d){this.a=d},
coM:function coM(d){this.a=d},
coN:function coN(d){this.a=d},
coO:function coO(d){this.a=d},
coP:function coP(d){this.a=d},
coQ:function coQ(d){this.a=d},
cpU:function cpU(d,e){this.a=d
this.b=e},
coS:function coS(d){this.a=d},
coT:function coT(d){this.a=d},
coU:function coU(d){this.a=d},
cpO:function cpO(d){this.a=d},
coV:function coV(d,e){this.a=d
this.b=e},
coW:function coW(d){this.a=d},
coX:function coX(d,e){this.a=d
this.b=e},
cnL:function cnL(d,e){this.a=d
this.b=e},
coY:function coY(d,e){this.a=d
this.b=e},
coZ:function coZ(){},
cnV:function cnV(){},
cnW:function cnW(){},
cp_:function cp_(d,e){this.a=d
this.b=e},
cpq:function cpq(){},
cp0:function cp0(d,e){this.a=d
this.b=e},
cp2:function cp2(d,e){this.a=d
this.b=e},
dU1(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=F.dz("e ed poi dopo inoltre anche pure ma"),c5=F.dz(B.E("di|del|dello|della|dei|degli|delle da|dal|dallo|dalla|dai|dagli|dalle a|ad|al|allo|alla|ai|agli|alle in|nel|nello|nella|nei|negli|nelle su|sul|sullo|sulla|sui|sugli|sulle per con col senza","|"," ")),c6=F.dz("per a sono ee era erano fu costato costata costati costate costa costano costava costavano venuto venuta venuti venute viene vengono totale quasi solo circa pagato pagata pagati pagate speso ho"),c7=F.dz(B.E("il|lo|la|l|i|gli|le|un|uno|una mio mia miei mie dei degli delle","|"," ")),c8=F.dz("ho abbiamo speso pagato comprato preso sono altro altra"),c9=B.b("(?:fino a|sino a|finisce|scade)(?:.*)?$",!0,!1),d0=B.v($.dP8(),y.a)
d0.push(new B.d(B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(a\\s+partire\\s+da(?:l|ll['])?\\s*(?:\\d+\\s+|primo\\s+|prossimo\\s+)?[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)[\\s,]+(ogni\\s+[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)",!1,!1),new A.aNn()))
d0.push(new B.d(B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])mi\\s+sa\\s+(?:che|di\\s+aver)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])",!1,!1),new A.aNo()))
d0.push(new B.d(B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(divis[oaie])\\s+(due|tre|quattro|cinque|sei|sette|otto|nove|dieci|[2-9]|1\\d)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])(?!\\s*(?:\u20ac|euro|[,.]\\d))",!1,!1),new A.aNp()))
d0.push(new B.d(B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:eravamo\\s+|siamo\\s+)?in\\s+(due|tre|quattro|cinque|sei|sette|otto|nove|dieci|[2-9]|1\\d)[\\s,]+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?[\\s,]+(?:e\\s+|ma\\s+)?(?:io\\s+)?(?:ho\\s+)?pag(?:o|ato)\\s+(?:solo\\s+)?(?:la\\s+)?mia\\s+parte(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])",!1,!1),new A.aNy()))
d0.push(new B.d(B.b("(?:(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:e\\s+)?(?:mio\\s+|mia\\s+)?[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+\\s+)?(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])mi\\s+(?:rid\xe0|ridanno|restituisce|restituiscono|d\xe0|danno|deve|devono|paga|pagano|rende|rendono)\\s+(?:poi\\s+)?(?:la\\s+)?met\xe0(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])(?!.*\\d)",!1,!1),new A.aNz()))
d0.push(new B.d(B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:cambia|correggi|sostituisci)\\s+(?:il\\s+|lo\\s+|la\\s+|i\\s+|gli\\s+|le\\s+|l')?([a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)\\s+(?:con|in)\\s+(?:il\\s+|lo\\s+|la\\s+|i\\s+|gli\\s+|le\\s+|l')?([a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)\\W*$",!1,!1),new A.aNA()))
d0.push(new B.d(B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])la\\s+mia\\s+parte[\\s,:]+(?=\\d)",!1,!1),new A.aNB()))
d0.push(new B.d(B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])di\\s+(?:quei|questi|quelli|i)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?[\\s,]+(?=\\d)",!1,!1),new A.aNC()))
d0.push(new B.d(B.b("^(?:no\\s+)?([a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)[\\s,]+no[\\s,]+(?:quello\\s+|quella\\s+)?(?:l'ha|l'hanno|lo|la)\\s+(?:pagat[oa]|paga|pagano)\\s+(?!io)[^\\d]+$",!1,!1),new A.aND()))
d0.push(new B.d(B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:eravamo|siamo)\\s+(?:in\\s+)?[a-z\\d]+[\\s,]+(?:quindi|perci\xf2|allora)\\s+(?:sono\\s+)?(?=\\d)",!1,!1),new A.aNE()))
d0.push(new B.d(B.b("^\\W*(?:quello\\s+|mettilo\\s+)?(?:in\\s+[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+[\\s,]+no|non\\s+in\\s+[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)[\\s,]+(?:ma\\s+)?(?=in\\s+[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+\\W*$)",!1,!1),new A.aNF()))
d0.push(new B.d(B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:cancella|elimina|togli|leva|rimuovi)\\s+(?:(?:il\\s+|lo\\s+|la\\s+|i\\s+|gli\\s+|le\\s+|l')|quello\\s+(?:di|del|da)\\s+)[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+(?=\\s+(?!(?:e|di|del|della|in|per|che|con|al|da|dal|pi\xf9|meno|era|erano)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9]))[a-z\xe0\xe8\xe9\xec\xf2\xf9]{3,}\\s+\\d)",!1,!1),new A.aNq()))
d0.push(new B.d(B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:mettilo|mettila|segnalo|segnala|metti|segna)\\s+(?:2|due)\\s+volte(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])",!1,!1),new A.aNr()))
d0.push(new B.d(B.b("[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+\\s+mi\\s+(?:deve|rid\xe0|restituisce|paga|d\xe0)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?\\s+di\\s+(?:questo|quello|questi|quelli|l\xec)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])",!1,!1),new A.aNs()))
d0.push(new B.d(B.b("([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?\\s+o\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?[\\s,]+(?:metti|diciamo|meglio|facciamo)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?",!1,!1),new A.aNt()))
d0.push(new B.d(B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:tra|fra)\\s+(?:i\\s+)?([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?\\s+e\\s+(?:i\\s+)?([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?[\\s,]+(?:metti|diciamo|facciamo)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?",!1,!1),new A.aNu()))
d0.push(new B.d(B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:scontat[oaie]\\s+da|da)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?\\s+(?:scontat[oaie]\\s+)?a\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?:\\s+scontat[oaie])?(?=\\W*$)",!1,!1),new A.aNv()))
d0.push(new B.d(B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:(?:che\\s+)?costava(?:no)?|(?:che\\s+)?veniva(?:no)?|prima)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?[\\s,]+(?:e\\s+|ma\\s+)?(?:ora|adesso|a|(?:l'|li\\s+|le\\s+|lo\\s+|la\\s+)?(?:ho\\s+)?pagat[oaie](?:\\s+solo)?|(?:mi\\s+)?(?:\xe8|sono)\\s+(?:costat|venut)[oaie](?:\\s+solo)?|(?:l'|li\\s+|le\\s+)?ho\\s+pres[oaie]\\s+a)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?",!1,!1),new A.aNw()))
d0.push(new B.d(B.b("^((?:.*?\\s)?(?:da|al|alla|all')\\s*|\\W*)([a-z\xe0-\xff&]+)\\s+e\\s+(?:da\\s+|al\\s+|alla\\s+|all')?([a-z\xe0-\xff&]+)[\\s,]+(?:e\\s+)?(?:erano\\s+|sono\\s+|per\\s+|ho\\s+speso\\s+)?([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?\\s+e\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?\\W*$",!1,!1),new A.aNx()))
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
h=B.aH(["contanti","paypal","pay pal","conto corrente","conto risparmio","conto risparmi","conto di risparmio","conto deposito","carta di credito","conto in banca"],i)
g=B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:da|dal|dalla|dall'|con|con la|col|tramite|via|su|sul|sulla)\\s*(?:il\\s+|la\\s+|mio\\s+|mia\\s+)?(paypal|revolut|satispay|postepay|hype|n26|intesa|unicredit|fineco|bper|bnl|mediolanum|isybank|buddybank|widiba|illimity|bancoposta|wise|bunq|klarna|apple pay|google pay|nexi|libretto|salvadanaio|portafoglio|(?:conto|carta)\\s+(?!di|del|da|e|a|in|con|per|corrente)[a-z\xe0\xe8\xe9\xec\xf2\xf9]{3,})(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])",!1,!1)
f=$.dP4()
e=$.dP7()
d=B.b("(?<![a-z])(?:\\$?\\d+ (?:da|dal|dallo|dalla|dai|dagli|dalle) (?:mi[oa] |miei |un |una )*(?:madre|padre|mamma|papa_|babbo|nonna|nonno|nonni|genitori|zia|zio|zii|sorella|fratello|moglie|marito|fidanzato|fidanzata|suocera|suocero|suoceri|figlio|figlia|cugina|cugino|capo|amico|amica|vicino|vicina|collega|cliente|inquilino|coinquilino|coinquilina|agenzia delle entrate|datore|azienda)|(?:da|dal|dallo|dalla|dai|dagli|dalle) (?:mi[oa] |miei )*(?:madre|padre|mamma|papa_|babbo|nonna|nonno|nonni|genitori|zia|zio|zii|sorella|fratello|moglie|marito|fidanzato|fidanzata|suocera|suocero|suoceri|figlio|figlia|cugina|cugino|capo|amico|amica|vicino|vicina|collega|cliente|inquilino|coinquilino|coinquilina|agenzia delle entrate|datore|azienda) \\$?\\d+)(?![a-z])",!0,!1)
a0=B.b("(?<![a-z])(?:mi (?:ha |hanno )(?:pagat[oi]|accreditat[oi]|versat[oi])|mi pagano|(?:mi )?(?:ee|sono) (?:arrivat|entrat)[oi]|incassat[oi])(?![a-z])",!0,!1)
a1=B.b("(?<![a-z])(?:(?:stavo per|volevo) (?:comprare|spendere|pagare|prendere)|non ho (?:comprato|speso|pagato|preso)|quasi compravo|invece di pagare|al posto di pagare|(?:prima|normalmente|di solito) (?:costava|costa|costavano|viene)|scontat[oaie] da|costavano|costava|avrei (?:speso|pagato))(?![a-z])",!0,!1)
a2=B.b("(?<![a-z])manc(?:ia|e)(?![a-z])",!0,!1)
a3=$.cZ0()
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
for(b7=["lo","la","li","le"],b8=b7.length,b9=0;b9<b8;++b9)b2.push(b6+b7[b9])}b2=D.c.a9(b2," ")
b2=F.dz(B.E("di|del|dello|della|dei|degli|delle da|dal|dallo|dalla|dai|dagli|dalle a|ad|al|allo|alla|ai|agli|alle in|nel|nello|nella|nei|negli|nelle su|sul|sullo|sulla|sui|sugli|sulle per "+b2+" cancella elimina togli leva rimuovi annulla dimentica cambia correggi metti lascia tieni con il lo la l i gli le un una e ed poi come ma pero meno tranne eccetto salvo entrambi entrambe dividiamo diviso divisa dividi dividilo condiviso pagato pagata abbiamo si non che questo quello questa quella ho ha abbiamo hanno se due quasi solo mi ci ti tutto tutti","|"," "))
b3=B.b("^(?:(?:e|ma|beh|allora|anche|eh|ah|ok|okay|va bene|senti|si_|per favore|puoi|potresti|che|mi|scusa|pero) )+(?=.)|^meglio (?=(?:metter|spostar|segnar)l)",!0,!1)
b4=B.b("(?:^| )(?:(?:le|i) (?:due|tre|quattro|2|3|4)(?: cose| spese)?(?! (?:prim|ultim))|entramb[ie](?: le cose| le spese| i movimenti)?|tutt[oaie](?: (?:le spese|i movimenti|le cose|quant[oi]|questo|quello|le altre|gli altri))?)(?= |$)",!0,!1)
b7=B.b("(?:^| )(?:cancella(?:re|l[oaie])?|canc|elimina(?:re|l[oaie])?|togli(?:ere|l[oaie])?|leva(?:re|l[oaie])?|rimuovi(?:l[oaie])?|rimuovere|annulla(?:re|l[oaie])?|dimentica(?:l[oaie]|ti)?(?: di)?|scordat(?:i|el[oaie])(?: di)?|scarta(?:l[oaie])?|fuori|butta(?:l[oaie])? via|via|lascia(?:l[oaie])? perdere|non (?:lo |la |li |le )?(?:segnare|segnarl[oaie]|contare|contarl[oaie]|mettere|metterl[oaie]|aggiungere|aggiungerl[oaie]|registrare|registrarl[oaie]|conta|contano)|non (?:lo|la) voglio|(?:l |lo |la )?(?:ho|avevo) gia (?:segnat[oaie]|mess[oaie]|inserit[oaie]|registrat[oaie])|(?:c )?(?:ee|era) gia)(?= |$)",!0,!1)
b8=B.b("^(?:no )?(?:annulla(?: l ultima modifica| la modifica)?|torna indietro|indietro|ripristina(?:l[oaie])?|recupera(?:l[oaie])?|com era(?: prima)?|come prima|lascial[oaie] com era(?: prima)?|rimettil[oaie](?: com era)?|non (?:lo |la )?(?:cancellare|toglier|eliminar|togliere|eliminare|cancellarl[oaie]|toglierl[oaie]|eliminarl[oaie]))$",!0,!1)
c0=B.b("^(?:ricomincia(?:mo)?(?: da capo| da zero)?|da capo|da zero|(?:cancella|elimina|togli|annulla|leva|rimuovi|dimentica)(?:l[oaie])? (?:tutto|tutti|tutte|tutta la lista|la lista)|lascia perdere tutto)$",!0,!1)
c1=y.i
c2=B.D(y.g,c1)
for(i=B.bx(["prim[oaie]",E.rD,"second[oa]",E.rE,"terz[oa]",E.rF,"quart[oa]",E.rG,"ultim[oa]",E.rH,"precedente|penultim[oa]|altr[oa]|di prima",E.l0,"in mezzo|di mezzo|al centro|centrale",E.rI,"piu (?:car[oa]|costos[oa]|grande|alt[oa]|grosso)",E.rJ,"piu (?:economic[oa]|piccol[oa]|bass[oa])|men[oa] (?:car[oa]|costos[oa])",E.rK],i,c1),i=new B.cQ(i,B.F(i).i("cQ<1,2>")).gH(0);i.k();){c3=i.d
c2.n(0,B.b("(?:^| )(?:il|la|lo|l|al|alla|del|della|dell|dal|quell[oa])(?: (?:spesa|movimento|importo|voce|cosa))? (?:"+c3.a+")(?: (?:spesa|movimento|cosa|voce|importo|che ho detto))?(?= |$)",!0,!1),c3.b)}return new A.a84(new F.Gm(c4,c5,c6,c7,c8),c9,d0,x,w,v,u,t,r,q,p,o,s,n,m,l,k,j,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b7,b8,c0,c2,B.b("(?:^| )(?:quell[oa]|il|la|lo|le|i) (?:da|di|dei|delle) (\\$?\\d+)(?= |$)",!0,!1),B.b("(?:^| )ref (?:(?:in realta|veramente|anche|solo|lo|la|l|li|le|mi|no|non|!) )*(?:era|erano|ee|sono|stat[oaie]|costat[oaie]|costava|costa|pagat[oaie]|ho pagat[oaie]|venut[oaie]|va|vanno|viene|a \\d|a \\$|per \\d|da \\d|dovrebbe)(?= |$)|^(?:cambia|correggi|metti|sposta|passa|fai|segna|modifica) ",!0,!1),B.b("(?: |^)(?:tranne|eccetto|salvo|a parte|meno|escluso|esclusa|ma non)(?: (?:il|lo|la|l|i|gli|le|un|uno|una|di|del|dello|della|dei|degli|delle|da|dal|dallo|dalla|dai|dagli|dalle|quell[oa]))* ([a-z].+)$",!0,!1),B.b("^(?:lascia|lasciami|tieni|tienimi|conserva|segna) (?:solo|soltanto|solamente)|^(?:solo|soltanto|solamente) ",!0,!1),B.b("^(?:e )?(?:ref ?)+(?:era |erano |ee |va )?(?:anche|pure|lo stesso|uguale|idem|neanche)$|^(?:anche|pure|idem) (?:ref ?)+$",!0,!1),B.b("^(?:(?:questo|questa|questi|queste|quello|quella|quelli|quelle) (?!(?:di )?\\^ \\$?\\d)|(?:era|erano|ee|sono|ee stat[oaie]|sono stat[oaie]|costava|ee costat[oaie]|sarebbe)(?= )|(?:(?:metti|metter|cambia|cambiar|correggi|sposta|spostar|passa|segna|segnar|lascia|alza|abbassa|porta|marca)l[oaie]|cambia|correggi|fai che sia|fallo|falla|facciamo che|(?:ho pagato |pagato )?(?:solo )?(?:la )?mia parte|l ho pagat[oa]|li ho pagati|le ho pagate|l ho comprat[oa]|l ho pres[oa])(?= )|(?:pagat[oaie]|ho pagato|abbiamo pagato) (?:(?:in|con|col|da|su|sul) @|\\^))",!0,!1),B.b("(?<![^ ])(?:(?:questo|questa|questi|queste|quello|quella|quelli|quelle)|(?:metti|metter|cambia|cambiar|correggi|sposta|spostar|passa|segna|segnar|lascia|alza|abbassa|porta|marca)l[oaie]|cambia|correggi|fallo|falla)(?![^ ])",!0,!1),B.b("^(?:(?:ee|era|questo|fallo|no) )*(?:al contrario|il contrario|viceversa|nell altra direzione|nel altra direzione|dall altra parte|dal altra parte)$",!0,!1),B.b("(?:^| )(?:(?:divi[ds]\\w*|condivi\\w+|pagat[oaie]|spartit[oaie]|siamo|eravamo)(?: \\S+){0,3}? (?:per|in|tra|fra)(?: noi| i)? (\\d+)|divis[oaie] (\\d+)|(?:tra|fra)(?: noi| i)? (\\d+)|^in (\\d+)$|a meta|alla romana|(?:solo )?(?:la )?meta|(?:divis[oaie]|dividi\\w*|condivis[oaie]))(?= |$)",!0,!1),B.b("(?:(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:no|scusa|scusate|aspetta|un\\s+attimo)[\\s,]+)*(?:(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:(?:no|aspetta|scusa|secondo|stando|guardo|guardando|ho\\s+guardato|vedo|controllo|controllando|ho\\s+controllato|ho\\s+visto|leggo|a\\s+vedere|come\\s+dice)[\\s,]+)*(?:(?:il|lo|la|l'|sul|sullo|sulla|sull'|nel|nello|nella|nell'|dal|dallo|dalla|dall'|al|allo|alla|all'|mio|mia)\\s*)+(?:totale\\s+(?:del|dello|della)\\s*)?(?:app|applicazione|scontrino|ricevuta|fattura|bolletta|biglietto|conto|estratto\\s+conto|banca|sito|pagina|pos|cassier[ae]|cassa|cameriere|tassista|tassametro|macchinetta|pompa|distributore|colonnina|telefono|cellulare|foglietto|etichetta|cartellino|notifica|mail)(?!\\s+(?:a|al|alla|di|del|della|dello|dell'|per|con)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9]))(?:\\s+(?:faceva|fa|voleva|vuole|dice(?:va)?(?:\\s+che)?|segna(?:va)?|riporta(?:va)?|indica(?:va)?|mostra(?:va)?|(?:mi\\s+)?ha\\s+(?:detto|preso|segnato|battuto|chiesto|fatto\\s+pagare|addebitato)|mi\\s+(?:dice|segna)|(?:c'\xe8|c'era|ci\\s+sono|sta|stava|trovo|leggo|vedo|risulta(?:no|va)?)(?:\\s+scritto)?))?(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:me\\s+(?:lo|la|li|le)|mi|ci|ce\\s+(?:lo|la|li|le))\\s+(?:hanno|ha)\\s+(?:pres[oaie]|fatt[oaie]\\s+pagare|chiest[oaie]|mess[oaie]|addebitat[oaie]|scalat[oaie]|spennat[oaie]|spillat[oaie])(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:alla\\s+fine\\s+(?:mi\\s+)?|mi\\s+)(?:\xe8|sono)\\s+(?:venut|costat|uscit)[oaie](?:\\s+a\\s+costare)?(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:mi\\s+)?(?:sono|ero)\\s+(?:sbagliat[oa]|confus[oa]|incasinat[oa])(?:\\s+(?:di|con|su)\\s*(?:il\\s+|la\\s+|l')?(?:numero|importo|prezzo|cifra))?(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:ho\\s+)?(?:sbagliato|errore\\s+mio|colpa\\s+mia|errore)(?:\\s+(?:il\\s+)?(?:numero|importo|prezzo|cifra))?(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:lo\\s+)?(?:ricordavo|avevo\\s+(?:in\\s+mente|detto|capito|letto|visto)|ho\\s+(?:detto|capito|letto|visto|messo|scritto))\\s+male(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:non\\s+)?(?:mi\\s+|me\\s+lo\\s+|lo\\s+)?ricordavo\\s+bene(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:pensavo|credevo)\\s+(?:di\\s+)?(?:meno|pi\xf9)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:pensavo|credevo|ero\\s+convint[oa]|ricordavo)\\s+(?:che\\s+)?(?:fosse(?:ro)?|era(?:no)?|costasse(?:ro)?|di\\s+aver\\s+(?:speso|pagato))(?:\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?)?(?:[\\s,]+(?:e\\s+)?(?:ma|per\xf2|invece)(?:\\s+invece)?)?(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:l'ho|ho|li\\s+ho)\\s+(?:appena\\s+)?(?:controllato|ricontrollato|verificato|guardato(?:\\s+(?:bene|meglio))?)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:ora|adesso)\\s+(?:che\\s+)?(?:ci\\s+penso|lo\\s+vedo|guardo|controllo|vedo)(?:\\s+bene)?(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:a\\s+)?(?:pensarci|guardar(?:e|ci)|vedere)\\s+(?:bene|meglio)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:in\\s+realt\xe0|a\\s+dire\\s+il\\s+vero|per\\s+la\\s+precisione|precisamente|esattamente|per\\s+essere\\s+(?:precis|esatt)[oaie]|risulta(?:no)?(?:\\s+che)?|(?:hanno|\xe8|ha)\\s+(?:alzato|aumentato|abbassato)\\s+(?:il\\s+prezzo|i\\s+prezzi)|(?:il\\s+)?prezzo\\s+(?:\xe8|era)\\s+(?:salito|aumentato|sceso)(?:\\s+a)?|(?:ora|adesso)\\s+costa(?:no)?|ops|oddio|uffa|accidenti|alla\\s+fine|piuttosto|quasi|(?:il\\s+)?prezzo(?:\\s+(?:finale|giusto|vero|esatto))?\\s+(?:\xe8|era|sono)(?:\\s+stato)?|quello\\s+giusto\\s+\xe8|saranno\\s+stat[ie]|sar\xe0\\s+stat[oa]|[a-z\xe0-\xff]+\\s+mi\\s+ha\\s+(?:addebitato|chiesto|fatto\\s+pagare)|(?:ho\\s+visto|vedo)\\s+(?:ora|adesso)|(?:controllo|guardo|verifico)(?:\\s+(?:un\\s+attimo|un\\s+momento|subito|meglio))?|con\\s+(?:la\\s+tassa(?:\\s+di\\s+soggiorno)?|le\\s+tasse|il\\s+coperto|la\\s+commissione|il\\s+servizio)|tond[oaie]|[a-z\xe0-\xff]+\\s+dice\\s+(?:che|di)|secondo\\s+[a-z\xe0-\xff]+)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9]))",!1,!1),B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:pago|pagat[oaie]|dat[oaie]|banconota|prelevat[oaie]|prelievo|ritirat[oaie]|invece\\s+(?:di|che)|al\\s+posto|prima|resto|restitu[a-z\xec]+|ridat[oaie]|rimborsat[oaie]|rimborso|mancia|meno|pi\xf9|sconto|scontat[oaie]|ogni|a\\s+testa|ciascuno|persone|minuti|ore|giorni|versat[oaie]|incassat[oaie]|stipendio|bonifico|alle|limite|saldo|punti)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|%",!1,!1),B.b("^\\W*(?:(?:no|ah|ma|per\xf2|aspetta|quella|quello|la\\s+mancia|la\\s+consegna)[\\s,]+)*(?:(?:gi\xe0|c'|ci|erano|era|\xe8|sono)\\s*)+(?:compres|inclus)[oaie](?:\\s+gi\xe0)?\\W*$",!1,!1),$.dP5(),B.b("(?:^| )(?:scambia|inverti|cambia) (?:(?:i|gli) (?:due )?)?(?:prezzi|importi)(?= |$)|^(?:sono |i prezzi sono |gli importi sono )(?:al contrario|invertiti)$",!0,!1),B.b("^(?:e )?(?:(?:un|ancora un) altr[oa]|ancora un[oa]?|un altra volta) (?:da|a|per|di) \\$?\\d+$",!0,!1),B.b("^(?:(?:e|lo|la|metti|segna|aggiungi|fai) )*(?:un altra volta|di nuovo|lo stesso|la stessa cosa(?: di nuovo)?|ancora un[oa]?|2 volte|due volte|un altr[oa](?: uguale)?|idem|ripeti(?:l[oa])?|raddoppial[oa]|ancora)(?: \\^)?$",!0,!1),B.b("\\d (?:(?:in )?piu|extra|di mancia|in aggiunta)(?= |$)|(?:^| )(?:piu|aggiungi(?:ci)?|somma(?:ci)?|mettici|metti) (?:altri |ancora )?\\$?\\d+(?! (?:in |con |invece|al posto))(?= (?:in piu|di mancia|euro)|$)|mancia (?:di |da )?\\$?\\d+",!0,!1),B.b("\\d (?:(?:in )?meno|di sconto|scontati)(?= |$)|(?:^| )(?:meno|sottrai|togli(?:ci)?|leva(?:ci)?|scala) (?:altri )?\\$?\\d+|(?:sconto|buono|coupon|ribasso) (?:di |da )?\\$?\\d+",!0,!1),B.b("^[^\\d$]*\\$?\\d+ (?:e |, )?(?:no|non|invece di|al posto di|anziche) ",!0,!1),B.b("(?:^| )(?:no|non|invece di|al posto di|da) (?:sono |erano |ee |era )?\\$?\\d+(?: ma| bensi)?|\\d (?:a|ma) \\$?\\d+",!0,!1),B.b("(?:^| )(?:esatti|precisi|esattamente|in totale|in tutto|meglio|metti|facciamo|dovrebbero? essere|dovevano essere)(?= |$)",!0,!1),B.b("^(?:di|da|in) (?:(?:questo|questa|questi|queste|quello|quella|quelli|quelle)|cui|qui|li_|quest importo)(?: |$)|^(?:inclus[oaie]|compres[oaie]|di cui) |^\\$?\\d+ (?:di (?:questi|quelli|questo|quello|cui)|(?:erano|sono|era) (?:di|per|del|della|dei))(?= )",!0,!1),B.b("(?:^| )(?:un entrata|entrata|un rimborso|un accredito|me li hanno dati|me l hanno dato)(?= |$)",!0,!1),B.b("(?:^| )(?:una spesa|un uscita)(?= |$)",!0,!1),B.b("(?:^| )(?:arrotonda(?:l[oa])?|arrotondat[oa])(?= |$)",!0,!1),B.b("^(?:(?:(?:metti|metter|cambia|cambiar|correggi|sposta|spostar|passa|segna|segnar|lascia|alza|abbassa|porta|marca)l[oaie]|metti|segnal[oaie]|segna|cambial[oaie]|cambia|passal[oaie]|spostal[oaie]|sposta|va|vanno|ee|sono|questo|quello|questa|quella|era|dovrebbe|essere|andare|conta|meglio|lo|la) )*(?:in|nel|nello|nella|nei|negli|nelle|a|ad|al|allo|alla|ai|agli|alle|da|dal|dallo|dalla|dai|dagli|dalle|come|sotto|dentro|per)(?= )",!0,!1),B.b("^(?:(?:chiamal[oa]|si chiama|che si chiami|chiamata|ee|sarebbe|meglio|con il nome|di nome|per|metti) )*((?:[a-z][^ ]+)(?: (?:e |di |del )?[a-z][^ ]+)?)$",!0,!1),F.dz("sbagliato sbagliata errore corretto corretta giusto giusta cambia cambialo cambiala correggi correggilo mettilo mettila mettili mettile segnalo segnala passalo passala spostalo spostala lascialo lasciala lascia metti passa sposta fallo falla alzalo abbassalo portalo categoria spesa movimento voce lista essere dovrebbe volta volte meta tra fra diviso divisa dividiamo dividi dividilo dividila dividere romana condiviso abbiamo sconto buono coupon mancia incluso inclusa compreso compresa iva esatti precisi arrotonda arrotondalo entrata aggiungi aggiungici somma sottrai togli toglici perfetto benissimo ottimo pronto figo divertente fame sete caldo freddo pioggia bellissimo attenzione problema momento sicuro dubbio colpa scherzo verita abbastanza pieno piena sbaglio confuso confusa carissimo buonissimo buonissima carta avevamo accordo ricordo sapevo sembra scontrino importo meglio chiamalo chiamala chiama ripeti raddoppia raddoppialo parte vediamo contiamo totale metterlo metterla metterli spostarlo cambiarlo restanti resto bonta invece anziche posto\n"),B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9])(?:e|ed|o|di|del|dello|della|dei|degli|delle|da|dal|dallo|dalla|dai|dagli|dalle|a|ad|al|allo|alla|ai|agli|alle|in|nel|nello|nella|nei|negli|nelle|su|sul|sullo|sulla|sui|sugli|sulle|il|lo|la|l|i|gli|le|un|uno|una|col|con|per|tra|fra|che|ogni|tutti|tutte|pi\xf9|meno|eh|ehm|em|mmm|no|scusa|anzi|cio\xe8|dico|aspetta|ma|per\xf2|poi|dopo|anche|inoltre|ho|abbiamo|mi|era|erano|\xe8|sono|speso|pagato|comprato|preso|cancella|elimina|togli|cambia|correggi|metti|mettilo|crea|aggiungi|nuova|nuovo|categoria|chiamata|quasi|circa|restituito|nota|questa|questo|hanno|ha|ci|gli|di questi|di quelli|di cui|dell'|all'|dall'|nell'|l'|un'|d')[\\s.,!?\u2026]*$",!1,!1),B.b("(?:^| )(?:unisci(?:l[oaie])?|mett[ie](?:re)? tutt[oaie] insieme|metti(?:l[oaie])? insieme|in una sola|in un solo|raggruppa(?:l[oaie])?|accorpa(?:l[oaie])?|somma(?:l[ie]| tutto))(?= |$)",!0,!1),B.b("^(?:no )?(?:lascial[oaie](?: li_| stare)?|meglio di no|meglio no|non (?:lo |la )?(?:cancellare|togliere|eliminare|cancellarl[oaie]|toglierl[oaie]|eliminarl[oaie])|tienil[oaie])$",!0,!1),B.b("^\\W*(?:(?:e|di|del|dello|della|dei|degli|delle|da|dal|dallo|dalla|dai|dagli|dalle|a|ad|al|allo|alla|ai|agli|alle|in|nel|nello|nella|nei|negli|nelle|su|sul|sullo|sulla|sui|sugli|sulle|col|con|per|scorso|scorsa|fino|che)\\s|(?:all|dall|dell|nell|sull)')",!1,!1),B.b("^\\W*(?:(?:eh|ehm|em|allora|e|questo|quello|erano|era|sono|\xe8|per|circa|credo|che|costato|costava|costa|venuto|fa|fanno|come|ho|pagato|speso|stati)\\W+)*(?:\u20ac\\s*)?\\d+(?:[.,\\s]\\d{1,2})?\\s*(?:\u20ac|euro)?(?:\\s*(?:e\\s+)?\\d{1,2}(?:\\s*centesimi)?)?(?:\\W+(?:credo|per favore|pi\xf9 o meno|circa))*\\W*$",!1,!1),B.b("^\\W*(?:(?:alle|verso le|dalle|fino alle|sulle|dopo le|prima delle|per le)\\s+(?:\\d{1,2}(?:[:.]\\d\\d)?|due|tre|quattro|cinque|sei|sette|otto|nove|dieci|undici|dodici)|all'una)(?:\\s+e\\s+(?:mezza|mezzo|un quarto|\\d\\d))?(?:\\s+(?:(?:di|del)\\s+(?:mattina|mattino|pomeriggio|sera|notte)|con\\s+\\S+|(?:in|da|dal|al|a)\\s+\\S+(?:\\s+\\S+)?))?\\W*$",!1,!1),B.b("^\\W*(?:(?:e|ma)\\s+)?la\\s+prossima(?:\\s+volta)?(?![a-z\xe0-\xff])(?!\\s+(?:semana|settimana|mes)).*$|^\\W*(?:(?:aspetta|un|attimo|momento|secondo|vediamo|eh+|ehm+|em+|mm+|hm+|ah|oh|beh|allora|dunque|fammi|vedere|pensare|guardo|controllo|quanto (?:era|costava|ho speso|\xe8 costato)|cos'altro|che altro|com'era|ok|okay|va bene|grazie|basta cos\xec|\xe8 tutto|tutto qui|nient'altro|ecco)\\W*)+$|^\\W*(?:(?:s\xec|no|ehi|oh|dai|ok|amore|tesoro|mamma|pap\xe0)\\W+)*(?:arrivo(?: subito)?|sto arrivando|(?:adesso |ora )?ti (?:chiamo|richiamo)(?: (?:dopo|pi\xf9 tardi|io))?|amore|tesoro|che dici|cosa dici|non ti sento|mi senti)\\W*$|^\\W*(?:(?:al|alla|in)\\s+)?(?:il\\s+|la\\s+|l')?(?:binario|pompa|porta|uscita|fila|posto|camera|stanza|corsia|cassa|sala|gate|interno)\\s+(?:numero\\s+)?\\d{1,3}(?:\\W+(?:per favore|grazie))?\\W*$|^\\W*(?:(?:al|in)\\s+)?(?:il\\s+)?(?:tavolo|piano)\\s+(?:numero\\s+)?\\d{1,2}(?:\\W+(?:per favore|grazie))?\\W*$|^[^\\d]*(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9])(?:ha|hanno|ho|compie|compiono|compio)\\s+\\d{1,2}\\s+anni\\W*$|^[^\\d]*(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9])(?:parte|partono|arriva|arrivano|inizia|comincia|apre|aprono|chiude|chiudono|ci vediamo)\\s+(?:alle?|all'|tra|fra)\\s*\\d{1,2}(?:[:.]\\d\\d)?(?:\\s+(?:minuti|ore|e mezza|e un quarto))?\\W*$|^[^\\d]*(?:ti|vi|la)\\s+(?:chiamo|richiamo)\\s+(?:tra|fra)\\s+\\d{1,2}\\s+minuti\\W*$|^[^\\d]*(?:batteria|telefono|cellulare)\\s+(?:\xe8\\s+)?al\\s+\\d{1,2}\\s*(?:%|per\\s*cento)\\W*$|^\\W*(?:(?:fuori|oggi)\\s+)?(?:ci sono|fanno|fa)\\s+\\d{1,2}\\s+gradi(?:\\s+[a-z]+)?\\W*$",!1,!1),B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:restituito|ridato|ridati|dato|dati|pagato|pagati|incassato|speso|spesi|prestato|donato|guadagnato|vinto|perso)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9]).*\\d|[\u20ac$]\\s*\\d|\\d\\s*\u20ac|(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:euro|centesimi)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|^\\W*(?:e|anche|inoltre)\\s+(?:(?:per|di|da|in|il|la|un|una|i|le)\\s+|(?:l|un)')*[a-z\xe0\xe8\xe9\xec\xf2\xf9]{4,}\\s+\\d[\\d.,]*\\W*$",!1,!1),B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:(?:il|dal|al)\\s+(?:giorno\\s+)?|giorno\\s+|l')\\d{1,2}\\W*$",!1,!1))},
a84:function a84(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7){var _=this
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
_.as=o
_.at=p
_.ax=q
_.ay=r
_.ch=s
_.CW=t
_.cx=u
_.dy=v
_.fx=w
_.fy=x
_.go=a0
_.id=a1
_.k1=a2
_.k2=a3
_.k3=a4
_.ok=a5
_.p1=a6
_.p2=a7
_.p3=a8
_.p4=a9
_.R8=b0
_.to=b1
_.x1=b2
_.x2=b3
_.xr=b4
_.y2=b5
_.ai=b6
_.aS=b7
_.J=b8
_.aa=b9
_.ad=c0
_.au=c1
_.av=c2
_.am=c3
_.aO=c4
_.b0=c5
_.aU=c6
_.aK=c7
_.bg=c8
_.cT=c9
_.d0=d0
_.cU=d1
_.b7=d2
_.bn=d3
_.cC=d4
_.co=d5
_.dt=d6
_.dc=d7
_.b1=d8
_.dE=d9
_.eE=e0
_.du=e1
_.eh=e2
_.P=e3
_.dF=e4
_.M=e5
_.a8=e6
_.X=e7
_.bx=e8
_.bo=e9
_.bV=f0
_.dj=f1
_.fI=f2
_.dS=f3
_.hx=f4
_.eZ=f5
_.ei=f6
_.eF=f7},
aNn:function aNn(){},
aNo:function aNo(){},
aNp:function aNp(){},
aNy:function aNy(){},
aNz:function aNz(){},
aNA:function aNA(){},
aNB:function aNB(){},
aNC:function aNC(){},
aND:function aND(){},
aNE:function aNE(){},
aNF:function aNF(){},
aNq:function aNq(){},
aNr:function aNr(){},
aNs:function aNs(){},
aNt:function aNt(){},
aNu:function aNu(){},
aNv:function aNv(){},
aNw:function aNw(){},
aNx:function aNx(){},
cG(d){return B.b(d,!1,!1)},
cSt(d){var x=B.aX(d,null)
return x==null?D.c.bJ(C.cHa,d.toLowerCase()):x},
k1(d){var x=B.b("[\u20ac$]",!0,!1),w=B.E(d,x,"")
if(D.b.j(w,",")){x=B.E(w,".","")
x=B.E(x,",",".")}else{x=B.b("\\.(?=\\d{3}(?!\\d))",!0,!1)
x=B.E(w,x,"")}return B.cA(x)},
av0(d,e,f,g){var x,w=A.k1(e)-A.k1(f)
if(w>0){x=D.h.aq(w,2)
x=B.E(x,".",",")+" euro"+g}else{x=d.h(0,0)
x.toString}return x},
e4q(d){var x=$.zX()
return x.z.h(0,x.fV(d))!=null},
czc:function czc(){},
czd:function czd(){},
cze:function cze(){},
czp:function czp(){},
czA:function czA(){},
czL:function czL(){},
czW:function czW(){},
cA6:function cA6(){},
cAe:function cAe(){},
cAf:function cAf(){},
cAg:function cAg(){},
czf:function czf(){},
czg:function czg(){},
czh:function czh(){},
czi:function czi(){},
czj:function czj(){},
czk:function czk(){},
czl:function czl(){},
czm:function czm(){},
czn:function czn(){},
czo:function czo(){},
czq:function czq(){},
czr:function czr(){},
czs:function czs(){},
czt:function czt(){},
czu:function czu(){},
czv:function czv(){},
czw:function czw(){},
czx:function czx(){},
czy:function czy(){},
czz:function czz(){},
czB:function czB(){},
czC:function czC(){},
czD:function czD(){},
czE:function czE(){},
czF:function czF(){},
czG:function czG(){},
czH:function czH(){},
czI:function czI(){},
czJ:function czJ(){},
czK:function czK(){},
czM:function czM(){},
czN:function czN(){},
czO:function czO(){},
czP:function czP(){},
czQ:function czQ(){},
czR:function czR(){},
czS:function czS(){},
czT:function czT(){},
czU:function czU(){},
czV:function czV(){},
czX:function czX(){},
czY:function czY(){},
czZ:function czZ(){},
cA_:function cA_(){},
cA0:function cA0(){},
cA1:function cA1(){},
cA2:function cA2(){},
cA3:function cA3(){},
cA4:function cA4(){},
cA5:function cA5(){},
cA7:function cA7(){},
cA8:function cA8(){},
cA9:function cA9(){},
cAa:function cAa(){},
cAb:function cAb(){},
cAc:function cAc(){},
cAd:function cAd(){},
ct2(d){var x,w,v,u,t=$.dIH(),s=t.h(0,d)
if(s!=null)return s
x=B.b("^(?:(mille)|(.+)mila)(.*)$",!0,!1).q(d)
if(x==null)return null
w=x.b
v=w[1]!=null?1:t.h(0,w[2])
w=w[3]
u=w.length===0?0:t.h(0,w)
return v==null||v===0||u==null?null:v*1000+u},
cTk(d,e){var x,w,v,u,t,s=e<d.length?A.ct2(d[e]):null
if(s==null)return null
x=e+1
w=d.length
if(x<w&&d[x]==="mila"&&s>1){v=s*1000;++x}else v=s
if(v===1000&&x+1<w&&d[x]==="e"){u=A.ct2(d[x+1])
if(u!=null&&u>=100&&u<1000)return new B.d(x+2-e,v+u)}if(v>=1000&&D.e.S(v,1000)===0&&x<d.length){u=A.ct2(d[x])
if(u!=null&&u>=100&&u<1000){v+=u;++x}}if(D.e.S(v,100)===0&&v>=100&&x<d.length){t=A.ct2(d[x])
if(t!=null&&t>1&&t<100){v+=t;++x}}return new B.d(x-e,v)},
eah(d){var x,w,v,u,t,s,r,q,p=null,o={},n=B.b("[\u2018\u2019\xb4`]",!0,!1)
n=B.E(d,n,"'")
x=B.b('[\u201c\u201d"\xab\xbb\u2013\u2014()]',!0,!1)
o.a=B.E(n,x," ")
$.dI3().aJ(0,new A.cAh(o))
n=o.a
x=$.dDO()
n=B.E(n,x," ")
x=$.dGL()
o.a=B.E(n,x," ")
w=B.c([],y.t)
v=new A.cAj(w)
u=B.ap(o.a,B.b("(?<![a-z\xe0-\xf9])(l|dell|all|dall)'(?=\\d)",!1,!1),new A.cAi(),p)
o.a=u
for(n=$.dK3().b6(0,u),n=new B.dE(n.a,n.b,n.c),x=y.F;n.k();){t=n.d
if(t==null)t=x.a(t)
s=t.b
r=s[0]
r.toString
q=D.b.W(r)
if(s[2]!=null)A.e55(w,t,q)
else{s=B.b("^[.,;:!?]$",!0,!1)
if(s.b.test(q))w.push(new G.av(E.bf,q,B.ep(",;:",q,0)?",":".",0,p,!1,!1,!1,0,p,!1,p,!1,!1))
else v.$1(q)}}return new G.kJ(A.e79(A.e7e(A.e7k(w))))},
e79(d){var x,w,v,u,t,s,r,q,p,o
for(x=y.t,w=0;v=w+1,v<d.length;w=v){u=B.b("^tutt[ei]$",!0,!1)
t=d[w]
s=!1
if(u.b.test(t.c))if(d[v].c==="e"){u=w+2
if(u<d.length){u=d[u]
t=u.e
u=(t==null?0:t)>1&&!u.f}else u=s}else u=s
else u=s
if(u){u=w+3
D.c.df(d,w,u,B.c([G.h_(G.fK(D.c.aZ(d,w,u)),"tutti",!0)],x))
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
s=G.fK(D.c.aZ(d,w,t))
r=d[v].c[0]==="p"?"first":"last"
D.c.df(d,w,t,B.c([G.h_(s,r+"_"+B.e(d[u].e),!0)],x))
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
if(t)D.c.dK(d,u)
o=u<d.length?d[u]:null
if(o!=null){t=o.a
s=!0
if(t!==E.S)if(!(t===E.ak&&!o.w)){t=o.c
t=t==="e"||D.b.ac(t,"de")||t==="di"}else t=s
else t=s}else t=!1
if(t)continue
D.c.df(d,w,u,B.c([G.h_(d[w].b+" "+p.b,"tutti",!0)],x))}return d},
e55(d,e,f){var x,w,v,u,t,s,r,q=null,p=e.b,o=p[2]
o.toString
x=p[4]
w=x==null?q:D.b.W(x).toLowerCase()
if(w==="%"){d.push(I.rx)
return}if(w!=null&&D.b.j("\xba\xaa\xb0",w)){d.push(G.h_(f,o+"_",!0))
return}v=p[1]!=null||p[3]!=null
u=B.b("[.,:'](\\d{1,2})$",!0,!1).q(o)
p=u==null
if(p)x=o
else x=D.b.N(o,0,u.b.index)
t=B.b("[.,]",!0,!1)
s=B.E(x,t,"")
x=s.length
if(x>7){d.push(G.h_(f,"long_number",!0))
return}r=B.ar(s,q)*100
if(!p){t=u.b[1]
t.toString
r+=B.ar(D.b.nk(t,2,"0"),q)}if(w==="k")d.push(G.eK(E.S,f,r*1000,0,!1,"",!0,!1,!1,q,q,q,!0))
else if(!p||x!==o.length)d.push(G.eK(E.S,f,r,0,!1,"",!0,!1,!1,q,q,q,!0))
else d.push(G.eK(E.S,f,r,0,!1,"",v,!1,!1,q,B.ar(s,q),q,!1))},
e7k(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=B.c([],y.t)
for(x=y.s,w=0;w<a0.length;++w){v=a0[w]
if(v.a!==E.ak){d.push(v)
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
w=q}d.push(new G.av(E.S,u.b+" mila","",r*100,r,!1,!0,!1,0,e,!1,e,!1,!1))
continue}o=B.c([],x)
n=w
for(;;){if(!(n<a0.length&&a0[n].a===E.ak))break
o.push(a0[n].c);++n}m=A.cTk(o,0)
if(m!=null){s=!1
if(t==="sei")if(w>0){s=B.b("^(?:tu|ci)$",!0,!1)
l=a0[w-1]
s=s.b.test(l.c)}}else s=!0
if(s){d.push(v)
continue}k=m.a
r=m.b
s=o.length
j=s>k?o[k]:""
if(r<2&&k===1){i=s>2?A.cTk(o,2):e
s=w+2
h=s<a0.length?a0[s].e:e
g=o.length>1?A.cTk(o,1):e
s=$.a20()
f=!0
if(!s.b.test(j)){s=$.cXW()
if(!s.b.test(j)){t=t==="uno"
if(t)if(j==="e"){s=!0
if(i!=null){l=i.b
l=l>=5&&l<100}else l=!1
if(!l)if(!(h!=null&&h>=5&&h<100))s=o.length>2&&o[2]==="mezzo"}else s=!1
else s=!1
if(!s)t=t&&g!=null&&g.b>=10
else t=f
f=t}}if(!f){d.push(v)
continue}}d.push(new G.av(E.S,G.fK(D.c.aZ(a0,w,w+k)),"",r*100,r,!1,r>=100,!1,0,e,!1,e,!1,!1))
w+=k-1}return d},
e7e(a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1="^[a-z]",a2=B.c([],y.t),a3=new A.csI(a6),a4=new A.csR(a6),a5=new A.csM()
for(x=0;x<a6.length;++x){w=a6[x]
if(w.a!==E.S){a2.push(w)
continue}v=w.e
if(v==null){a2.push(w)
v=$.a20()
u=x+1
t=a3.$1(u)
if(v.b.test(t))x=u
continue}t=$.cXW()
s=x+1
r=a3.$1(s)
t=t.b
if(t.test(r)){a2.push(a5.$2(w.b,v))
x=s
continue}if(!w.f){r=$.a20()
q=a3.$1(s)
p=r.b.test(q)}else p=!0
r=$.a20()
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
if("e"===f||"con"===f){if(!k){if(j)if(!g)q=(!i||!p)&&!A.e5f(a6,x,n,p,i)}else q=!0
break A}if(j)if(!g)if(!J.q(a3.$1(o),"no"))if(!i||!p){o=B.b(a1,!0,!1)
h=w.b
e=G.de(h)
o=o.b.test(e)
e=B.b(a1,!0,!1)
d=G.de(l.b)
if(o===e.b.test(d)){o=$.cYL()
e=a3.$1(u)
if(!o.b.test(e)){if(!p){q=B.b(a1,!0,!1)
h=G.de(h)
q=!q.b.test(h)&&A.d7Q(a6,x)&&A.cT5(a6,u)}else q=!1
q=!q}}}break A}if(q){a0=J.q(a3.$1(s),"virgola")||J.q(a3.$1(s),"punto")
v=l.b
if(a0&&!j)t*=10
a2.push(a5.$2(w.b+" "+v,w.d+t))
if(!k){v=a3.$1(u)
v=r.test(v)}else v=!0
x=v?u:n
continue}}a2.push(p?new G.av(E.S,w.b,"",w.d,v,!0,w.r,!1,0,null,!1,null,!1,!1):w)
x=s-1}return a2},
e5f(d,e,f,g,h){var x,w,v=f+1,u=!1
if(h)if(v<d.length){u=$.a20()
x=d[v]
u=u.b.test(x.c)}if(u)++v
if(v>=d.length||d[v].a!==E.ak)return!1
u=$.cYL()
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
if(!A.d7Q(d,e))return!1
if(g&&!w)return A.cT5(d,v)
return w||A.cT5(d,v)},
d7Q(d,e){var x,w,v
if(e>0&&d[e-1].c==="e")return!1
for(x=e-1;x>=0;--x){w=d[x]
v=w.a
if(v===E.S||v===E.bf)return!1
if(v===E.ak&&!w.w)return!0}return!1},
cT5(d,e){var x,w,v=d.length
if(e<v){x=d[e]
x=x.a!==E.ak||x.w}else x=!0
if(x)return!1
w=e
for(;;){if(!(w<v&&d[w].a!==E.bf))break
if(d[w].a===E.S)return!1;++w}return!0},
cky:function cky(){},
ckx:function ckx(d,e,f){this.a=d
this.b=e
this.c=f},
cAh:function cAh(d){this.a=d},
cAj:function cAj(d){this.a=d},
cAi:function cAi(){},
csI:function csI(d){this.a=d},
csR:function csR(d){this.a=d},
csM:function csM(){},
e1t(d,e,f,g){var x,w,v,u=B.H(y.N)
for(x=g.split(","),w=x.length,v=0;v<w;++v)u.D(0,D.b.W(x[v]))
x=$.zW()
u.C(0,x.h(0,d).b)
return new F.tD(e,u,x.h(0,d).c)},
eag(d){var x,w,v,u,t,s=C.dAL.h(0,d)
if(s!=null)return s
x=d.length
if(x<4||$.cYx().j(0,d))return d
w=x>5
if(w){v=B.b("ist[ie]$",!0,!1)
v=v.b.test(d)}else v=!1
if(v)return D.b.N(d,0,x-1)+"a";--x
u=d[x]
t=D.b.N(d,0,x)
if(u==="e"||u==="i"){x=t+"e"
if($.cYx().j(0,x))return x
v=!1
if(w)if(!D.b.bN(t,"ment")){w=$.dHr()
w=w.b.test(t)}else w=v
else w=v
if(w)return x
if(D.b.bN(t,"ch")||D.b.bN(t,"gh"))t=D.b.N(t,0,t.length-1)}A:{if("e"===u){x="a"
break A}if("i"===u){x="o"
break A}if("a"===u||"o"===u){x=u
break A}x=null
break A}if(x==null)return d
w=t.length
return(w>4&&D.b.bN(t,"i")?D.b.N(t,0,w-1):t)+x},
d85(d){var x=B.b("(?<![a-z])(?:l|d|dell|all|nell|un)'",!0,!1)
return B.E(d,x,"")}},C
J=c[1]
B=c[0]
D=c[2]
H=c[36]
K=c[35]
G=c[24]
E=c[38]
L=c[43]
F=c[22]
I=c[40]
M=c[44]
A=a.updateHolder(c[17],A)
C=c[45]
A.a84.prototype={
geq(){return $.zX()},
eU(d){return A.eah(d)},
C7(d){var x=G.de(d)
return G.h_(d,x,$.zX().b.j(0,x)||x==="&")},
t2(d,e){return A.eaf(d,e)},
Rl(d,e){return A.d9S(d,e)},
NS(d){var x,w=B.b("(?<![^ ])(?:(?:il |al |l )?(?:giorno )?(\\d{1,2}_?|primo|ultimo))(?![^ ])",!0,!1).q(d)
if(w==null)x=null
else{x=w.b[1]
x.toString
x=A.KT(x)}return x},
GF(d){var x=B.b("[eis]$",!0,!1)
return x.b.test(d)||$.dcX().j(0,d)},
Ie(d){return D.n},
F3(d){var x=B.b("[aeio]$",!0,!1)
return x.b.test(d)?B.eZ(D.b.N(d,0,d.length-1))+"[aeio]":B.eZ(d)},
gIb(){return $.dP6()},
gjO(d){return this.a},
gRm(){return this.b},
gQU(){return this.c},
gPG(){return this.d},
gHR(){return this.f},
gR9(){return this.r},
gPu(){return this.w},
gOe(){return this.x},
gPJ(){return this.y},
gOB(){return this.z},
gPi(){return"categoria"},
gPB(){return this.as},
gRs(){return this.at},
gGt(){return this.ax},
gPh(){return this.ay},
gr5(){return this.ch},
gRy(){return this.CW},
gPF(){return this.cx},
gQn(){return C.cEs},
gH7(){return"di|del|dello|della|dei|degli|delle|da|dal|dallo|dalla|dai|dagli|dalle|a|ad|al|allo|alla|ai|agli|alle|in|nel|nello|nella|nei|negli|nelle|su|sul|sullo|sulla|sui|sugli|sulle|con|col|per|tra|fra|verso|via|e|no|non|tutto|entrambi|tutti|tutte|,|\\.|!!?|@|^"},
gBP(){return"(?:il|lo|la|l|i|gli|le|mio|mia|miei|un|una|nostro|nostra)(?: mio| mia| miei| nostro)?"},
gQo(){return this.dy},
gFb(){return"(?:revolut|satispay|postepay|hype|n26|intesa|intesa sanpaolo|unicredit|fineco|bper|bnl|ing|mediolanum|isybank|buddybank|widiba|illimity|banco posta|bancoposta|sella|wise|bunq|klarna|apple pay|google pay|paypal|pay pal|contanti|risparmi|risparmio|conto(?: [a-z]+)?|carta(?: [a-z]+)?|libretto|salvadanaio|nexi)"},
gRi(){return this.fx},
gP3(){return this.fy},
gIf(){return this.go},
gOD(){return this.id},
gHP(){return this.k1},
gPD(){return this.k2},
gvO(){return this.k3},
gHq(){return"Mancia"},
gyI(){return this.ok},
gRA(){return this.p1},
gNZ(){return this.p2},
gR7(){return this.p3},
gPy(){return this.p4},
gNc(){return this.R8},
gxU(){return"da|dal|dallo|dalla|dai|dagli|dalle|di|del|dello|della|dei|degli|delle"},
gvP(){return"a|ad|al|allo|alla|ai|agli|alle|su|sul|sullo|sulla|sui|sugli|sulle|verso|per"},
gy4(){return"in|nel|nello|nella|nei|negli|nelle"},
gxg(){return this.to},
gIa(){return this.x1},
gQ8(){return this.x2},
gGW(){return this.xr},
gPe(){return"(?:l |lo |la |li |le )?(?:era|erano|ee|sono|ee stat[oaie]|sono stat[oaie]|ee costat[oaie]|sono costat[oaie]|ee venut[oaie]|sono venut[oaie]|costava|ho pagat[oaie]|va|vanno|anche|metti|cambia)"},
gy9(){return this.y2},
gjt(){return this.ai},
gov(){return this.aS},
gvT(){return this.J},
gCB(){return this.aa},
gyK(){return this.ad},
gHo(){return this.au},
gHg(){return"(?:(?:quell[oa]|il|lo|la|l|i|gli|le|un|uno|una|di|del|dello|della|dei|degli|delle|da|dal|dallo|dalla|dai|dagli|dalle|a|ad|al|allo|alla|ai|agli|alle|in|nel|nello|nella|nei|negli|nelle|mio|mia|che|roba) )*"},
gQD(){return this.av},
gFV(){return this.am},
gQ7(){return this.aO},
gN5(){return this.b0},
gBC(){return this.aU},
gHa(){return this.aK},
gtF(d){return this.bg},
gCs(){return this.cT},
gPC(){return this.d0},
gPE(){return this.cU},
gRx(){return this.b7},
gQh(){return this.bn},
gIr(){return this.cC},
gN7(){return this.co},
gRg(){return this.dt},
gGP(){return this.dc},
gGz(){return this.b1},
gOy(){return this.dE},
gHX(){return this.eE},
gOl(){return this.du},
gH_(){return this.eh},
gPI(){return this.P},
gPH(){return this.dF},
gQX(){return this.M},
gBS(){return this.a8},
gQJ(){return this.X},
gz6(){return this.bx},
gvv(){return this.bo},
gPv(){return this.bV},
gPf(){return this.dj},
gCn(){return this.fI},
gBN(){return this.dS},
gNv(){return this.hx},
gRw(){return this.eZ},
gPt(){return this.ei},
gOi(){return this.eF}}
var z=a.updateTypes(["z<av>(cx,z<av>)","z<av>?(cx,z<av>)","r(av)","~(i,z<av>?(cx,z<av>))","z<av>(l,z<av>)","z<av>(e_,l,z<av>{start:a4?})","z<av>?(i,z<av>[l])","z<av>?(i?,i,z<av>)","z<av>?(av,a4?)","av?(l)","av(i,l)","r(i)","i(i)"])
A.cyP.prototype={
$1(d){var x=this.a
return D.e.a6(B.fc(B.L(x),B.W(x),B.ac(x),0,0,0,0,0).dq(B.fc(B.L(d),B.W(d),B.ac(d),0,0,0,0,0)).a,864e8)},
$S:91}
A.czb.prototype={
$2(d,e){return B.c([G.eK(E.c8,G.fK(e),0,d,!1,"",!1,!1,!1,null,null,null,!1)],y.t)},
$S:z+4}
A.cza.prototype={
$2(d,e){return this.a.bS(B.b("(?<![^ ])(?:"+d+")(?![^ ])",!0,!1),e)},
$S:z+3}
A.cyQ.prototype={
$2(d,e){return B.c([],y.t)},
$S:z+0}
A.cyR.prototype={
$2(d,e){return this.a.$2(2,e)},
$S:z+0}
A.cyS.prototype={
$2(d,e){return this.a.$2(1,e)},
$S:z+0}
A.cz2.prototype={
$2(d,e){return this.a.$2(-2,e)},
$S:z+0}
A.cz3.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+0}
A.cz4.prototype={
$2(d,e){return B.c([],y.t)},
$S:z+0}
A.cz5.prototype={
$2(d,e){return this.a.$2(-1,e)},
$S:z+0}
A.cz6.prototype={
$2(d,e){var x,w=this,v=d.b,u=v[1]
u.toString
x=B.aX(u,null)
if(x==null)x=1
u=w.a
switch(v[2][0]){case"m":v=w.c
v=u.$2(w.b.$1(A.od(B.L(v),B.W(v)-x,B.ac(v))),e)
break
case"a":v=w.c
v=u.$2(w.b.$1(A.od(B.L(v)-x,B.W(v),B.ac(v))),e)
break
case"s":v=u.$2(x*7,e)
break
default:v=u.$2(x,e)
break}return v},
$S:z+0}
A.cz7.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+0}
A.cz8.prototype={
$2(d,e){var x=d.b,w=x[1]
x=C.q2.h(0,w==null?x[2]:w)
x.toString
return this.a.$2(B.d9(this.b)-x+7,e)},
$S:z+0}
A.cz9.prototype={
$2(d,e){return this.a.$2(7,e)},
$S:z+0}
A.cyT.prototype={
$2(d,e){var x,w=d.b,v=w[1]
w=C.q2.h(0,v==null?w[2]:v)
w.toString
x=D.e.S(w-B.d9(this.a),7)
w=x===0?-7:-x
return this.b.$2(w,e)},
$S:z+0}
A.cyU.prototype={
$2(d,e){return this.a.$2(-7,e)},
$S:z+0}
A.cyV.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+0}
A.cyW.prototype={
$2(d,e){var x,w,v=this,u=d.b,t=u[2]
t.toString
x=A.KT(t)
if(x==null)return null
t=C.ku.h(0,u[3])
t.toString
u=u[4]
u=B.aX(u==null?"":u,null)
w=A.od(u==null?B.L(v.a):u,t,x)
u=v.a
if(w.eH(u))w=A.od(B.L(u)-1,t,x)
return v.b.$2(v.c.$1(w),e)},
$S:z+1}
A.cyX.prototype={
$1(d){return d.y!=null},
$S:z+2}
A.cyY.prototype={
$2(d,e){var x=this.c
return this.a.$2(this.b.$1(A.od(B.L(x),B.W(x)-1,B.ac(x))),e)},
$S:z+0}
A.cyZ.prototype={
$2(d,e){var x,w,v,u,t=d.b,s=C.ku.h(0,t[2])
s.toString
x=this.a
w=s>B.W(x)?1:0
v=B.L(x)-w
t=t[1]
switch(t==null?null:t[0]){case"m":t=B.an(v,s,15,0,0,0,0)
break
case"f":t=B.an(v,s+1,0,0,0,0,0)
break
default:t=B.an(v,s,1,0,0,0,0)
break}u=this.b.$1(t)
return u>=0&&u<92?this.c.$2(u,e):null},
$S:z+1}
A.cz_.prototype={
$2(d,e){var x=d.b,w=x[1]
w.toString
w=B.aX(w,null)
if(w==null)w=1
x=x[2]
x.toString
x=D.b.ac(x,"s")?7:1
return this.a.$2(-w*x,e)},
$S:z+0}
A.cz0.prototype={
$2(d,e){var x,w=C.q2.h(0,d.b[1])
w.toString
x=D.e.S(B.d9(this.a)-w,7)
w=x===0?7:x
return this.b.$2(w,e)},
$S:z+0}
A.cz1.prototype={
$2(d,e){var x,w,v,u=this,t=u.a,s=D.c.bJ(t.a,D.c.gE(e))
if(s>0){x=B.b("^(?:cancella|elimina|togli|leva|rimuovi|cambia|correggi|annulla|lascia|sono|fuori)$",!0,!1)
t=t.a[s-1]
t=x.b.test(t.c)}else t=!1
if(t)return null
t=d.b[1]
t.toString
w=A.KT(t)
if(w==null)return null
t=u.b
v=A.od(B.L(t),B.W(t),w)
if(v.eH(t))v=A.od(B.L(t),B.W(t)-1,w)
return u.c.$2(u.d.$1(v),e)},
$S:z+1}
A.cpE.prototype={
$4$start(d,e,f,g){var x=G.fK(f),w=g==null,v=w?this.a:g
return B.c([G.eK(E.du,x,0,0,!1,"",!1,!1,!1,null,null,new B.f2(d,e,v,null,!w),!1)],y.t)},
$3(d,e,f){return this.$4$start(d,e,f,null)},
$S:z+5}
A.cpz.prototype={
$2(d,e){return this.a.bS(B.b("(?<![^ ])(?:"+d+")(?![^ ])",!0,!1),e)},
$S:z+3}
A.cpv.prototype={
$3(d,e,f){var x=A.KT(d)
return x==null?null:this.a.$4$start(D.aB,f,e,A.d7X(this.b,x))},
$2(d,e){return this.$3(d,e,1)},
$S:z+6}
A.coK.prototype={
$2(d,e){return B.c([G.eK(E.du,G.fK(e),0,0,!1,"",!1,!0,!1,null,null,null,!1)],y.t)},
$S:z+0}
A.coL.prototype={
$2(d,e){var x=d.b[1]
x.toString
return this.a.$2(x,e)},
$S:z+1}
A.coM.prototype={
$2(d,e){var x=d.b,w=x[1]
if(w==null){x=x[2]
x.toString}else x=w
return this.a.$2(x,e)},
$S:z+1}
A.coN.prototype={
$2(d,e){var x=d.b[1]
x.toString
return this.a.$2(x,e)},
$S:z+1}
A.coO.prototype={
$2(d,e){return this.a.$2("31",e)},
$S:z+1}
A.coP.prototype={
$2(d,e){return this.a.$2("1",e)},
$S:z+1}
A.coQ.prototype={
$2(d,e){var x=d.b,w=x[2]
w.toString
x=x[1]
x.toString
return this.a.$3(w,e,B.ar(x,null))},
$S:z+1}
A.cpU.prototype={
$3(d,e,f){var x,w,v,u=C.ku.h(0,e)
u.toString
x=d==null?1:A.KT(d)
if(x==null)return null
w=this.a
v=A.od(B.L(w),u,x)
if(v.eb(w))v=A.od(B.L(w)+1,u,x)
return this.b.$4$start(D.bn,1,f,v)},
$S:z+7}
A.coS.prototype={
$2(d,e){var x=d.b,w=x[1]
x=x[2]
x.toString
return this.a.$3(w,x,e)},
$S:z+1}
A.coT.prototype={
$2(d,e){var x=d.b,w=x[1]
x=x[2]
x.toString
return this.a.$3(w,x,e)},
$S:z+1}
A.coU.prototype={
$2(d,e){var x=d.b,w=x[1]
x=x[2]
x.toString
return this.a.$3(w,x,e)},
$S:z+1}
A.cpO.prototype={
$1(d){var x=this.a,w=C.q2.h(0,d)
w.toString
return x.fH(B.cC(D.e.S(w-B.d9(x),7),0,0,0,0,0).a)},
$S:145}
A.coV.prototype={
$2(d,e){var x=d.b,w=x[1]
w=B.aX(w==null?"":w,null)
if(w==null)w=1
x=x[2]
x.toString
return this.a.$4$start(D.aI,w,e,this.b.$1(x))},
$S:z+0}
A.coW.prototype={
$2(d,e){var x,w,v,u=this,t=d.b,s=t[1]
s.toString
x=B.ar(s,null)
w=t[2]
A:{v="giorni"===w
if(v&&x===15){t=u.a.$3(D.aI,2,e)
break A}if(v&&D.e.S(x,7)===0){t=u.a.$3(D.aI,D.e.a6(x,7),e)
break A}if(v){t=u.a.$3(D.dY,x,e)
break A}if("settimane"===w){t=u.a.$3(D.aI,x,e)
break A}if("mesi"===w){t=u.a.$3(D.aB,x,e)
break A}t=u.a.$3(D.bn,x,e)
break A}return t},
$S:z+0}
A.coX.prototype={
$2(d,e){return this.a.$2("(?:"+d+")",new A.cnL(this.b,e))},
$S:139}
A.cnL.prototype={
$2(d,e){var x=this.b
return this.a.$3(x.a,x.b,e)},
$S:z+0}
A.coY.prototype={
$2(d,e){var x,w,v=d.b[1]
v.toString
x=A.KT(v)
w=D.c.gE(e).y
if(x==null||w==null||w.e)return null
return this.a.$4$start(w.a,w.b,e,A.d7X(this.b,x))},
$S:z+1}
A.coZ.prototype={
$2(d,e){var x=B.y(e).i("n<1>"),w=B.v(new B.n(e,new A.cnV(),x),x.i("u.E"))
if(w.length===0)return B.c([D.c.gE(e)],y.t)
x=B.a0(new B.n(w,new A.cnW(),B.y(w).i("n<1>")))
return B.c([x==null?D.c.gE(w):x],y.t)},
$S:z+0}
A.cnV.prototype={
$1(d){return d.y!=null},
$S:z+2}
A.cnW.prototype={
$1(d){return d.y.e},
$S:z+2}
A.cp_.prototype={
$2(d,e){var x,w,v,u,t,s,r=this,q=D.c.gE(e).y
if(q==null)return null
x=d.b
w=x[3]
v=A.KT(w==null?"":w)
if(v==null)v=q.e?B.ac(q.c):1
if(x[2]!=null){w=r.a
u=B.an(B.L(w),B.W(w),B.ac(w)+1,0,0,0,0)}else if(x[6]!=null){w=r.a
u=A.od(B.L(w),B.W(w)+1,v)}else{w=C.ku.h(0,x[4])
w.toString
t=x[5]
s=B.aX(t==null?"":t,null)
t=s==null
u=A.od(t?B.L(r.a):s,w,v)
if(t&&u.eb(r.a))u=A.od(B.L(r.a)+1,w,v)}w=B.v(r.b.$4$start(q.a,q.b,B.c([D.c.gE(e)],y.t),u),y.D)
D.c.C(w,D.c.aZ(e,1,e.length-x[1].split(" ").length))
return w},
$S:z+1}
A.cpq.prototype={
$2(d,e){var x=d.y
if(x==null||e==null)return null
return B.c([G.eK(E.du,d.b,0,0,!1,"",!1,!1,!1,null,null,new B.f2(x.a,x.b,x.c,e,x.e),!1)],y.t)},
$S:z+8}
A.cp0.prototype={
$2(d,e){var x=D.c.gE(e),w=d.b[0]
w.toString
return this.a.$2(x,A.d9S(D.b.a5(w,2),this.b))},
$S:z+1}
A.cp2.prototype={
$2(d,e){var x,w,v=d.b,u=v[1]
u.toString
x=B.ar(u,null)
u=D.c.gE(e).y
w=u==null?null:u.c
if(w==null)w=this.a
u=D.c.gE(e)
switch(v[2]){case"settimane":v=w.fH(B.cC(7*x-1,0,0,0,0,0).a)
break
case"anni":v=B.an(B.L(w)+x,B.W(w),B.ac(w)-1,0,0,0,0)
break
default:v=B.an(B.L(w),B.W(w)+x,B.ac(w)-1,0,0,0,0)
break}return this.b.$2(u,v)},
$S:z+1}
A.aNn.prototype={
$1(d){return B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.aNo.prototype={
$1(d){return""},
$S:0}
A.aNp.prototype={
$1(d){return B.e(d.h(0,1))+" in "+B.e(d.h(0,2))},
$S:0}
A.aNy.prototype={
$1(d){return B.e(d.h(0,2))+" euro diviso in "+B.e(d.h(0,1))},
$S:0}
A.aNz.prototype={
$1(d){return"a met\xe0"},
$S:0}
A.aNA.prototype={
$1(d){var x,w=$.zX(),v=d.h(0,1)
v.toString
x=w.z
if(x.h(0,w.fV(v))!=null){v=d.h(0,2)
v.toString
v=x.h(0,w.fV(v))==null
w=v}else w=!0
if(w){w=d.h(0,0)
w.toString}else w="non era "+B.e(d.h(0,1))+", era "+B.e(d.h(0,2))
return w},
$S:0}
A.aNB.prototype={
$1(d){return"la mia parte "},
$S:0}
A.aNC.prototype={
$1(d){return"di questi "},
$S:0}
A.aND.prototype={
$1(d){return"cancella "+B.e(d.h(0,1))},
$S:0}
A.aNE.prototype={
$1(d){return"erano "},
$S:0}
A.aNF.prototype={
$1(d){return"mettilo "},
$S:0}
A.aNq.prototype={
$1(d){return B.e(d.h(0,0))+","},
$S:0}
A.aNr.prototype={
$1(d){return"un altra volta"},
$S:0}
A.aNs.prototype={
$1(d){return"meno "+B.e(d.h(0,1))},
$S:0}
A.aNt.prototype={
$1(d){var x=d.h(0,3)
x.toString
return x},
$S:0}
A.aNu.prototype={
$1(d){var x=d.h(0,3)
x.toString
return x},
$S:0}
A.aNv.prototype={
$1(d){var x=d.h(0,2)
x.toString
return x},
$S:0}
A.aNw.prototype={
$1(d){var x=d.h(0,2)
x.toString
return x},
$S:0}
A.aNx.prototype={
$1(d){var x,w,v=$.zX(),u=d.h(0,2)
u.toString
x=v.z
if(x.h(0,v.fV(u))!=null){u=d.h(0,3)
u.toString
if(x.h(0,v.fV(u))!=null){v=B.b("[,.]",!0,!1)
u=d.h(0,4)
x=d.h(0,5)
w=!1
if(!v.b.test(B.e(u)+B.e(x))){v=d.h(0,5)
v.toString
if(B.ar(v,null)>9){v=d.h(0,5)
v.toString
if(B.ar(v,null)<100){v=d.h(0,0)
v.toString
v=!D.b.j(v,B.b("\\d\\s+euro\\s+e|\u20ac",!0,!1))}else v=w}else v=w}else v=w}else v=!0}else v=!0
if(v){v=d.h(0,0)
v.toString}else v=B.e(d.h(0,2))+" "+B.e(d.h(0,4))+", "+B.e(d.h(0,3))+" "+B.e(d.h(0,5))
return v},
$S:0}
A.czc.prototype={
$1(d){return B.e(d.h(0,1))+", "},
$S:0}
A.czd.prototype={
$1(d){return"meno "+B.e(d.h(0,1))},
$S:0}
A.cze.prototype={
$1(d){var x=d.h(0,1)
return"cancella "+B.e(x==null?d.h(0,2):x)},
$S:0}
A.czp.prototype={
$1(d){return""},
$S:0}
A.czA.prototype={
$1(d){return"ho pagato"},
$S:0}
A.czL.prototype={
$1(d){return B.e(d.h(0,1))+" a met\xe0"},
$S:0}
A.czW.prototype={
$1(d){return B.e(d.h(0,3))+" euro"},
$S:0}
A.cA6.prototype={
$1(d){return"diviso in "+B.e(d.h(0,1))},
$S:0}
A.cAe.prototype={
$1(d){return"diviso in "+B.e(d.h(0,1))},
$S:0}
A.cAf.prototype={
$1(d){var x=d.h(0,1)
x.toString
return"diviso in "+(A.cSt(x)+1)},
$S:0}
A.cAg.prototype={
$1(d){return"a met\xe0"},
$S:0}
A.czf.prototype={
$1(d){return", a met\xe0"},
$S:0}
A.czg.prototype={
$1(d){var x=d.h(0,1)
if(x==null)x=d.h(0,2)
if(x==null)x=d.h(0,3)
x.toString
return"diviso in "+(D.b.ac(x,"t")?3:4)},
$S:0}
A.czh.prototype={
$1(d){return B.e(d.h(0,3))+" euro"+B.e(d.h(0,2))},
$S:0}
A.czi.prototype={
$1(d){var x,w,v,u=d.h(0,1)
u.toString
x=d.h(0,4)
x.toString
w=d.h(0,3)
if(w==null)w=""
v=$.zX()
if(v.z.h(0,v.fV(w))!=null)w=B.e(d.h(0,2))+" "+B.e(d.h(0,3))
else{w=d.h(0,2)
w.toString}return A.av0(d,u,x,w)},
$S:0}
A.czj.prototype={
$1(d){return"a met\xe0"},
$S:0}
A.czk.prototype={
$1(d){var x,w=d.h(0,1)
w.toString
w=A.k1(w)
x=d.h(0,2)
x.toString
x=D.h.aq(w*(100-B.ar(x,null))/100,2)
return B.E(x,".",",")+" euro"},
$S:0}
A.czl.prototype={
$1(d){var x,w=d.h(0,1)
w.toString
w=A.k1(w)
x=d.h(0,2)
x.toString
x=D.h.aq(w*(100-B.ar(x,null))/100,2)
return B.E(x,".",",")+" euro"},
$S:0}
A.czm.prototype={
$1(d){var x,w=d.h(0,1)
w.toString
x=d.h(0,2)
if(x==null)x=d.h(0,3)
x.toString
return A.av0(d,w,x,"")},
$S:0}
A.czn.prototype={
$1(d){var x,w=d.h(0,2)
w.toString
w=A.k1(w)
x=d.h(0,1)
x.toString
if(w*2>A.k1(x)){w=d.h(0,2)
w.toString
w=A.k1(w)
x=d.h(0,1)
x.toString
x=w<A.k1(x)
w=x}else w=!1
if(w)w=B.e(d.h(0,2))+" euro"
else{w=d.h(0,0)
w.toString}return w},
$S:0}
A.czo.prototype={
$1(d){var x,w=d.h(0,2)
w.toString
w=A.k1(w)
x=d.h(0,1)
x.toString
if(w>A.k1(x))w=B.e(d.h(0,2))+" euro"
else{w=d.h(0,0)
w.toString}return w},
$S:0}
A.czq.prototype={
$1(d){return B.e(d.h(0,1))+" euro per "+B.e(d.h(0,3))},
$S:0}
A.czr.prototype={
$1(d){return B.e(d.h(0,2))+" euro"},
$S:0}
A.czs.prototype={
$1(d){var x,w,v=d.h(0,1)
v.toString
v=A.k1(v)
x=d.h(0,2)
x.toString
x=A.k1(x)
w=d.h(0,4)
w.toString
if(Math.abs(v-x-A.k1(w))<0.005)v=", "+B.e(d.h(0,2))+" euro "+B.e(d.h(0,3))+", "+B.e(d.h(0,4))+" euro "+B.e(d.h(0,5))
else{v=d.h(0,0)
v.toString}return v},
$S:0}
A.czt.prototype={
$1(d){return"cancella "+B.e(d.h(0,1))+B.e(d.h(0,2))},
$S:0}
A.czu.prototype={
$1(d){return"cancella"},
$S:0}
A.czv.prototype={
$1(d){return"cancella "+B.e(d.h(0,1))+B.e(d.h(0,2))},
$S:0}
A.czw.prototype={
$1(d){return B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.czx.prototype={
$1(d){return""},
$S:0}
A.czy.prototype={
$1(d){return"erano "+B.e(d.h(0,2))+" euro"},
$S:0}
A.czz.prototype={
$1(d){return"cancella "+B.e(d.h(0,1))},
$S:0}
A.czB.prototype={
$1(d){return"cancella"},
$S:0}
A.czC.prototype={
$1(d){return"anche "},
$S:0}
A.czD.prototype={
$1(d){return B.e(d.h(0,1))+B.e(d.h(0,2))},
$S:0}
A.czE.prototype={
$1(d){return"un'altra volta"},
$S:0}
A.czF.prototype={
$1(d){return"diviso in "+B.e(d.h(0,1))},
$S:0}
A.czG.prototype={
$1(d){var x,w=d.h(0,1)
w.toString
w=A.k1(w)
x=d.h(0,2)
if(x==null)x=d.h(0,3)
x.toString
x=D.h.aq(w*(100-B.ar(x,null))/100,2)
return B.E(x,".",",")+" euro"},
$S:0}
A.czH.prototype={
$1(d){var x,w=d.h(0,1)
w.toString
x=d.h(0,2)
if(x==null)x=d.h(0,3)
x.toString
return A.av0(d,w,x,"")},
$S:0}
A.czI.prototype={
$1(d){return B.e(d.h(0,2))+" euro"},
$S:0}
A.czJ.prototype={
$1(d){var x=new B.hU(B.c([d.h(0,2),d.h(0,3),d.h(0,4),d.h(0,5)],y.m),y.X).gDp()
return B.e(x==null?B.a2(B.aT()):x)+" euro"},
$S:0}
A.czK.prototype={
$1(d){var x,w=d.h(0,1)
w.toString
x=d.h(0,2)
if(x==null)x=d.h(0,3)
x.toString
return A.av0(d,w,x,"")},
$S:0}
A.czM.prototype={
$1(d){return B.e(d.h(0,3))+" euro "},
$S:0}
A.czN.prototype={
$1(d){var x,w=$.zX(),v=d.h(0,1)
v.toString
x=w.z
if(x.h(0,w.fV(v))!=null){v=d.h(0,2)
v.toString
v=x.h(0,w.fV(v))==null
w=v}else w=!0
if(w){w=d.h(0,0)
w.toString}else w="non era "+B.e(d.h(0,1))+", era "+B.e(d.h(0,2))
return w},
$S:0}
A.czO.prototype={
$1(d){var x,w=d.h(0,3)
w.toString
w=A.k1(w)
x=d.h(0,1)
x.toString
if(w<A.k1(x)){w=d.h(0,2)
w.toString
w=!D.c.B(D.b.c0(D.b.W(w),B.b("\\s+",!0,!1)),A.eai())}else w=!1
if(w)w=B.e(d.h(0,3))+" euro"
else{w=d.h(0,0)
w.toString}return w},
$S:0}
A.czP.prototype={
$1(d){return B.e(d.h(0,2))+" euro"},
$S:0}
A.czQ.prototype={
$1(d){return"cancella"},
$S:0}
A.czR.prototype={
$1(d){return""},
$S:0}
A.czS.prototype={
$1(d){return B.e(d.h(0,2))+B.e(d.h(0,3))+" erano "+B.e(d.h(0,1))+" euro"},
$S:0}
A.czT.prototype={
$1(d){return B.e(d.h(0,2))+" "+B.e(d.h(0,1))+" euro in pi\xf9"},
$S:0}
A.czU.prototype={
$1(d){return"a met\xe0"},
$S:0}
A.czV.prototype={
$1(d){return B.e(d.h(0,2))+" euro"},
$S:0}
A.czX.prototype={
$1(d){return""},
$S:0}
A.czY.prototype={
$1(d){return"eravamo in "+B.e(d.h(0,1))},
$S:0}
A.czZ.prototype={
$1(d){return"cancella"},
$S:0}
A.cA_.prototype={
$1(d){return"erano "},
$S:0}
A.cA0.prototype={
$1(d){var x,w=d.h(0,1)
w.toString
w=A.k1(w)
x=d.h(0,2)
x.toString
x=D.h.aq(w/A.cSt(x),2)
return B.E(x,".",",")+" euro"},
$S:0}
A.cA1.prototype={
$1(d){var x,w=d.h(0,1)
w.toString
w=A.k1(w)
x=d.h(0,2)
x.toString
if(w<A.k1(x))w=B.e(d.h(0,1))+" euro"
else{w=d.h(0,0)
w.toString}return w},
$S:0}
A.cA2.prototype={
$1(d){return"cancella "+B.e(d.h(0,1))+B.e(d.h(0,2))},
$S:0}
A.cA3.prototype={
$1(d){return""},
$S:0}
A.cA4.prototype={
$1(d){var x=d.h(0,1)
return"meno "+B.e(x==null?d.h(0,2):x)+" euro"},
$S:0}
A.cA5.prototype={
$1(d){return"erano "+B.e(d.h(0,1))+" euro"},
$S:0}
A.cA7.prototype={
$1(d){var x,w=d.h(0,2)
w.toString
w=A.k1(w)
x=d.h(0,1)
x.toString
x=D.h.aq(w/A.cSt(x),2)
return B.E(x,".",",")+" euro"},
$S:0}
A.cA8.prototype={
$1(d){var x,w=d.h(0,1)
w.toString
x=new B.hU(B.c([d.h(0,3),d.h(0,4),d.h(0,5)],y.m),y.X).gDp()
return A.av0(d,w,x==null?B.a2(B.aT()):x,"")},
$S:0}
A.cA9.prototype={
$1(d){return"cancella "+B.e(d.h(0,1))+B.e(d.h(0,2))},
$S:0}
A.cAa.prototype={
$1(d){return""},
$S:0}
A.cAb.prototype={
$1(d){return"erano "+B.e(d.h(0,1))+" euro"},
$S:0}
A.cAc.prototype={
$1(d){return"a met\xe0"},
$S:0}
A.cAd.prototype={
$1(d){return"mancia di "+B.e(d.h(0,1))+" euro"},
$S:0}
A.cky.prototype={
$0(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=y.N,j=y.S,i=B.D(k,j)
for(x=B.bi(C.y5,0,k),w=J.Z(x.a),x=x.b,v=new B.bL(w,x);v.k();){u=v.c
u=u>=0?new B.d(x+u,w.gu()):B.a2(B.aT())
i.n(0,u.b,u.a)}i.n(0,"un",1)
i.n(0,"una",1)
for(x=B.bi(C.dm3,0,k),w=J.Z(x.a),x=x.b,v=new B.bL(w,x);v.k();){u=v.c
u=u>=0?new B.d(x+u,w.gu()):B.a2(B.aT())
t=u.b
s=20+10*u.a
i.n(0,t,s)
for(u=t.length-1,r=s+1,q=1;q<10;++q){p=C.y5[q]
o=q===1
n=o||q===8?D.b.N(t,0,u):t
i.n(0,n+p,s+q)
if(o)i.n(0,n+"un",r)}}k=B.ir(i,k,j)
for(m=1;m<10;++m){l=(m===1?"":C.y5[m])+"cento"
k.n(0,l,m*100)
i.aJ(0,new A.ckx(k,l,m))}return k},
$S:457}
A.ckx.prototype={
$2(d,e){var x,w,v
if(e===0)return
x=this.a
w=this.b
v=this.c*100+e
x.n(0,w+d,v)
if(D.b.ac(d,"o"))x.n(0,D.b.N(w,0,w.length-1)+d,v)},
$S:446}
A.cAh.prototype={
$2(d,e){var x=this.a,w=x.a
return x.a=B.E(w,d,e)},
$S:185}
A.cAj.prototype={
$1(d){var x,w,v=C.dDl.h(0,d.toLowerCase()),u=v==null,t=u?$.dM4().q(d.toLowerCase()):null
if(t!=null){u=t.b[1]
x=u.length+1
u=C.VC.h(0,u)
u.toString
this.a.push(G.h_(D.b.N(d,0,x),u,!0))
this.$1(D.b.a5(d,x))
return}w=D.b.F(d,B.b("_(?:Shop|Fondo)$",!0,!1),"")
w=D.b.W(B.E(w,"_"," "))
u=u?G.de(d):v
this.a.push(G.h_(w,u,$.zX().b.j(0,u)||u==="&"))},
$S:18}
A.cAi.prototype={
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
A.csI.prototype={
$1(d){return d>=0&&d<this.a.length?this.a[d].c:""},
$S:41}
A.csR.prototype={
$1(d){var x,w=!1
if(d>=0){x=this.a
if(d<x.length){w=x[d]
w=w.a===E.S&&w.e!=null}}return w?this.a[d]:null},
$S:z+9}
A.csM.prototype={
$2(d,e){return G.eK(E.S,d,e,0,!1,"",!0,!1,!1,null,null,null,!0)},
$S:z+10};(function installTearOffs(){var x=a._static_1
x(A,"eai","e4q",11)
x(A,"eaj","eag",12)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.iX,[A.cyP,A.cyX,A.cpE,A.cpv,A.cpU,A.cpO,A.cnV,A.cnW,A.aNn,A.aNo,A.aNp,A.aNy,A.aNz,A.aNA,A.aNB,A.aNC,A.aND,A.aNE,A.aNF,A.aNq,A.aNr,A.aNs,A.aNt,A.aNu,A.aNv,A.aNw,A.aNx,A.czc,A.czd,A.cze,A.czp,A.czA,A.czL,A.czW,A.cA6,A.cAe,A.cAf,A.cAg,A.czf,A.czg,A.czh,A.czi,A.czj,A.czk,A.czl,A.czm,A.czn,A.czo,A.czq,A.czr,A.czs,A.czt,A.czu,A.czv,A.czw,A.czx,A.czy,A.czz,A.czB,A.czC,A.czD,A.czE,A.czF,A.czG,A.czH,A.czI,A.czJ,A.czK,A.czM,A.czN,A.czO,A.czP,A.czQ,A.czR,A.czS,A.czT,A.czU,A.czV,A.czX,A.czY,A.czZ,A.cA_,A.cA0,A.cA1,A.cA2,A.cA3,A.cA4,A.cA5,A.cA7,A.cA8,A.cA9,A.cAa,A.cAb,A.cAc,A.cAd,A.cAj,A.cAi,A.csI,A.csR])
x(B.lI,[A.czb,A.cza,A.cyQ,A.cyR,A.cyS,A.cz2,A.cz3,A.cz4,A.cz5,A.cz6,A.cz7,A.cz8,A.cz9,A.cyT,A.cyU,A.cyV,A.cyW,A.cyY,A.cyZ,A.cz_,A.cz0,A.cz1,A.cpz,A.coK,A.coL,A.coM,A.coN,A.coO,A.coP,A.coQ,A.coS,A.coT,A.coU,A.coV,A.coW,A.coX,A.cnL,A.coY,A.coZ,A.cp_,A.cpq,A.cp0,A.cp2,A.ckx,A.cAh,A.csM])
w(A.a84,F.qH)
w(A.cky,B.nD)})()
B.wl(b.typeUniverse,JSON.parse('{"a84":{"qH":[]}}'))
var y=(function rtii(){var x=B.a6
return{w:x("X<i,i>"),I:x("X<i,l>"),Y:x("G<d7>"),s:x("G<i>"),t:x("G<av>"),m:x("G<i?>"),X:x("hU<i>"),a:x("+(d7,i(ej))"),g:x("d7"),F:x("cx"),N:x("i"),D:x("av"),i:x("kn"),S:x("l")}})();(function constants(){var x=a.makeConstList
C.cSI=x(["konto","giro","banc","conto","account","bank","checking"],y.s)
C.cNo=x(["conto corrente","conto bancario","conto in banca","conto","conto principale","banca","carta di debito","bancomat","carta"],y.s)
C.dOf=new F.fQ("main","account_balance_rounded",C.cSI,C.cNo)
C.dtJ=x(["bargeld","bar","contant","cash","portafogli","efectivo"],y.s)
C.cDs=x(["contanti","contante","cash","portafoglio","portafogli"],y.s)
C.dOg=new F.fQ("cash","mdi_cash",C.dtJ,C.cDs)
C.dw1=x(["tagesgeld","spar","rispar","saving","librett","deposit","salvad"],y.s)
C.dmq=x(["conto risparmio","conto risparmi","conto di risparmio","conto deposito","conto dei risparmi","risparmi","risparmio","libretto","libretto di risparmio","libretto postale","salvadanaio"],y.s)
C.dOp=new F.fQ("savings","",C.dw1,C.dmq)
C.dam=x(["paypal","pay pal","conto paypal","conto pay pal"],y.s)
C.dOo=new F.fQ("paypal","",K.m8,C.dam)
C.cui=x(["carta di credito","visa","mastercard"],y.s)
C.dOt=new F.fQ("credit","",M.OH,C.cui)
C.cKq=x(["depot","broker","azioni","investiment","borsa","aktien","etf"],y.s)
C.due=x(["broker","conto titoli","investimenti","deposito titoli"],y.s)
C.dOj=new F.fQ("stocks","",C.cKq,C.due)
C.cEs=x([C.dOf,C.dOg,C.dOp,C.dOo,C.dOt,C.dOj],B.a6("G<fQ>"))
C.y5=x(["zero","uno","due","tre","quattro","cinque","sei","sette","otto","nove","dieci","undici","dodici","tredici","quattordici","quindici","sedici","diciassette","diciotto","diciannove"],y.s)
C.cHa=x(["","","due","tre","quattro","cinque","sei","sette","otto","nove","dieci"],y.s)
C.dm3=x(["venti","trenta","quaranta","cinquanta","sessanta","settanta","ottanta","novanta"],y.s)
C.etW=new B.ay(["food","Spesa",35,"spesa, la spesa, supermercato, alimentari, generi alimentari, cibo, mercato, dispensa"])
C.eul=new B.ay(["eat","Ristoranti",16,"ristoranti, ristorante, mangiare fuori, bar, bar e ristoranti, bar ristoranti, caff\xe8, colazioni, pranzi, cene, pranzi e cene, uscite a cena"])
C.evN=new B.ay(["care","Igiene",14,"igiene, bellezza, cosmetici, cura personale, cura del corpo, profumeria, estetica"])
C.etQ=new B.ay(["hair","Parrucchiere",25,"parrucchiere, barbiere, capelli"])
C.etY=new B.ay(["clothes","Vestiti",45,"vestiti, abbigliamento, moda, vestiario"])
C.eve=new B.ay(["shoes","Scarpe",65,"scarpe, calzature"])
C.ews=new B.ay(["jewelry","Gioielli",60,"gioielli, gioielleria, accessori"])
C.euj=new B.ay(["tech","Tecnologia",60,"tecnologia, elettronica, informatica, computer, tecnica"])
C.euN=new B.ay(["phone","Telefono",20,"telefono, cellulare, telefonia, internet e mobile, internet e telefono"])
C.etD=new B.ay(["photo","Fotografia",80,"fotografia, foto"])
C.evr=new B.ay(["music","Musica",40,"musica, strumenti musicali"])
C.euo=new B.ay(["gaming","Videogiochi",45,"videogiochi, giochi, gaming"])
C.evM=new B.ay(["office","Ufficio",15,"ufficio, lavoro, cancelleria, cartoleria"])
C.euT=new B.ay(["school","Scuola",30,"scuola, studio, studi, universit\xe0, uni, istruzione, formazione, corsi"])
C.evy=new B.ay(["books","Libri",15,"libri, lettura"])
C.ev2=new B.ay(["home","Pulizia",18,"pulizia, pulizie, casalinghi, casa"])
C.evF=new B.ay(["kitchen","Cucina",30,"cucina"])
C.euJ=new B.ay(["decor","Arredo",35,"arredo, arredamento, decorazioni"])
C.ewe=new B.ay(["furniture","Mobili",70,"mobili, arredamento, arredo"])
C.eue=new B.ay(["tools","Fai da te",25,"fai da te, bricolage, attrezzi, ferramenta, lavori in casa, riparazioni, ristrutturazione"])
C.etC=new B.ay(["garden","Giardino",25,"giardino, giardinaggio, piante"])
C.etA=new B.ay(["crafts","Lavoretti",15,"lavoretti, creativit\xe0, cucito"])
C.etB=new B.ay(["hobby","Hobby",30,"hobby, passioni, passatempi"])
C.ev7=new B.ay(["fun","Tempo libero",25,"tempo libero, tempo libero e hobby, svago, divertimento, intrattenimento, uscite"])
C.evC=new B.ay(["party","Feste",30,"feste, festa, serate"])
C.evh=new B.ay(["sport","Sport",35,"sport, palestra, fitness, allenamento"])
C.euQ=new B.ay(["outdoor","Montagna",50,"montagna, campeggio, escursioni"])
C.evn=new B.ay(["bike","Bici",40,"bici, bicicletta, ciclismo"])
C.evz=new B.ay(["fuel","Benzina",50,"benzina, carburante, rifornimento, gasolio"])
C.ew3=new B.ay(["parking","Parcheggio",5,"parcheggio, parcheggi, sosta"])
C.etK=new B.ay(["car","Auto",80,"auto, macchina, automobile, veicolo, moto"])
C.evd=new B.ay(["transit","Trasporti",12,"trasporti, trasporto, mezzi, mezzi pubblici, trasporti pubblici, mobilit\xe0, spostamenti, taxi"])
C.etf=new B.ay(["travel","Viaggi",180,"viaggi, viaggio, vacanze, vacanza, ferie"])
C.ewt=new B.ay(["kids","Bambini",25,"bambini, bambino, bambina, figli, figlio, figlia, bimbi, bimbo, bimba, famiglia, neonato"])
C.ew8=new B.ay(["toys","Giocattoli",20,"giocattoli"])
C.euf=new B.ay(["pets","Animali",30,"animali, animali domestici, animale"])
C.ety=new B.ay(["health","Salute",22,"salute, farmacia, medico, medici, sanit\xe0, medicine, benessere"])
C.evo=new B.ay(["subs","Abbonamenti",13,"abbonamenti, abbonamento, abbonamenti e contratti"])
C.ev6=new B.ay(["gifts","Regali",30,"regali, regalo, donazioni, beneficenza"])
C.eun=new B.ay(["smoke","Tabacco",6,"tabacco, fumo, sigarette, tabacchi"])
C.euU=new B.ay(["power","Elettricit\xe0",70,"elettricit\xe0, luce, energia, gas, luce e gas, corrente"])
C.eu7=new B.ay(["housing","Casa",300,"casa, casa e affitto, affitto, abitazione, mutuo, bollette, utenze, spese fisse"])
C.ets=new B.ay(["insurance","Assicurazioni",60,"assicurazioni, assicurazione, polizze"])
C.evq=new B.ay(["savings","Risparmi",100,"risparmi, risparmio, investimenti"])
C.ev5=new B.ay(["income","Stipendio",1800,"stipendio, salario, entrate, paga"])
C.ewi=new B.ay(["post","Posta",8,"posta, spedizioni"])
C.eus=new B.ay(["gov","Tasse",40,"tasse, imposte, burocrazia, multe"])
C.dwC=x([C.etW,C.eul,C.evN,C.etQ,C.etY,C.eve,C.ews,C.euj,C.euN,C.etD,C.evr,C.euo,C.evM,C.euT,C.evy,C.ev2,C.evF,C.euJ,C.ewe,C.eue,C.etC,C.etA,C.etB,C.ev7,C.evC,C.evh,C.euQ,C.evn,C.evz,C.ew3,C.etK,C.evd,C.etf,C.ewt,C.ew8,C.euf,C.ety,C.evo,C.ev6,C.eun,C.euU,C.eu7,C.ets,C.evq,C.ev5,C.ewi,C.eus],B.a6("G<+(i,i,w,i)>"))
C.dF_={"la met\xe0":0,"met\xe0":1,"un terzo":2,"la terza parte":3,"un quarto":4,"la quarta parte":5,"un quinto":6,"un sesto":7,"due terzi":8,"tre quarti":9}
C.dzP=new B.X(C.dF_,[2,2,3,3,4,4,5,6,1.5,1.3333333333333333],B.a6("X<i,eg>"))
C.dEX={"(?:five|5)\\s+guys":0,"trading\\s+212":1,"now\\s+tv":2,"ho\\.?\\s+mobile":3,"very\\s+mobile":4,"wind\\s*(?:3|tre)":5,"(?:modello|rimborso(?:\\s+del)?)\\s+730":6,"(?:office|microsoft)\\s+365":7,"(?:da|di|era)\\s+mango(?=\\W|$)(?!\\s+\\d+\\s+chil)":8,"da\\s+limoni":9,"(?:donato|offerta|donazione)\\s+al\\s+fai":10,"l'altro\\s+ieri|ieri\\s+l'altro|l'altroieri|altro\\s+ieri|avant'?ieri":11,"pi[u\xf9]\\s+o\\s+meno|e\\s+qualcosa|e\\s+rotti|e\\s+passa|o\\s+gi[u\xf9]\\s+di\\s+l[i\xec]":12,"(?:un\\s+|mezz[oa]\\s+|due\\s+|tre\\s+|quattro\\s+|cinque\\s+|\\d+\\s+)?(?:chil[oi]|kg|ett[oi]|litr[oi])\\s+(?:e\\s+mezzo\\s+)?(?:di|d')(?!\\s*\\d)":13,"mezz'?\\s*(?:chilo|etto|litro|ora)":14,"un\\s+paio\\s+di\\s+(?=euro)":15,"un\\s+paio\\s+di(?=.*\\d\\s*(?:\u20ac|euro)?\\s*(?:l'un|ciascun|cadaun|al\\s+paio|al\\s+pezzo))":16,"un\\s+paio\\s+di":17,"una\\s+decina(?:\\s+di)?":18,"una\\s+quindicina(?:\\s+di)?":19,"una\\s+ventina(?:\\s+di)?":20,"una\\s+trentina(?:\\s+di)?":21,"una\\s+quarantina(?:\\s+di)?":22,"una\\s+cinquantina(?:\\s+di)?":23,"una\\s+sessantina(?:\\s+di)?":24,"un\\s+centinaio(?:\\s+di)?":25,"mezz(?:o|')\\s*euro":26,"al\\s+(?:cinquanta|50)\\s+(?:per\\s*cento|%)|fifty\\s+fifty":27,"(?:il|lo|un|uno|del|l'|dell'|col|con\\s+il)\\s*\\S+\\s+per\\s*cento(?:\\s+di\\s+sconto)?":28,"d'accordo|a\\s+proposito|per\\s+dire|niente\\s+male":29}
C.dzT=new B.X(C.dEX,["Five_Guys","Trading_212","Now_TV","Ho_Mobile","Very_Mobile","WindTre","rimborso spese","abbonamento","da Mango_Shop","da Limoni_Shop","donazione Fai_Fondo","altroieri"," "," "," ","2 ","2"," ","10","15","20","30","40","50","60","100","50 centesimi","a met\xe0"," "," "],y.w)
C.dJO={lunedi:0,martedi:1,mercoledi:2,giovedi:3,venerdi:4,sabato:5,domenica:6,sabati:7,domeniche:8}
C.q2=new B.X(C.dJO,[1,2,3,4,5,6,7,6,7],y.I)
C.dHt={"(?:ogni|al) trimestre|trimestral(?:e|i|mente)":0,"(?:ogni|al) semestre|semestral(?:e|i|mente)|(?:2|due) volte al(?: l)? anno":1,"quindicinale|(?:2|due) volte al mese|bisettimanale":2,"bimestral(?:e|i|mente)|ogni bimestre":3,"(?:(?:(?:una volta|1 volta) )?(?:al|ogni) mese|tutti i mesi|di ogni mese|mensil(?:e|i|mente)|mese per mese)":4,"ogni settimana|tutte le settimane|(?<!spesa )settimanale|settimanalmente|(?:una volta )?(?:a|alla) settimana":5,"ogni giorno|tutti i giorni|giornalier[oa]|quotidianamente|al giorno":6,"(?:(?:(?:una volta|1 volta) )?(?:al(?: l)?|ogni) anno|al anno|tutti gli anni|annual(?:e|i|mente))":7,"(?:(?:ee|era|come) )?(?:un |una )?(?:spesa|costo|pagamento|movimento|addebito) (?:fiss[oa]|ricorrente|periodic[oa])|(?:ee |come )(?:un |una )?(?:ricorrente|fiss[oa])|ricorrente|domiciliat[oa]":8}
C.dA4=new B.X(C.dHt,[H.kM,H.kN,H.kL,I.qv,H.f0,H.kK,H.kJ,H.kO,H.f0],B.a6("X<i,+(e_,l)>"))
C.dLe={l:0,un:1,d:2,dell:3,all:4,nell:5,dall:6,sull:7,coll:8,quell:9,quest:10,c:11,m:12,s:13,t:14,anch:15,dev:16,quant:17,tutt:18,altr:19,v:20}
C.VC=new B.X(C.dLe,["l","un","di","del","al","nel","dal","sul","col","quel","questo","ci","mi","si","ti","anche","deve","quanto","tutto","altro","vi"],y.w)
C.dEC={uovo:0,regali:1,telefoni:2,persone:3,piante:4,corone:5,poltrone:6,pesche:7,pesca:8,corsa:9,corse:10,luca:11,multi:12,andrea:13,asciugamani:14,cinesi:15,uomini:16,cinema:17,offerte:18,aerei:19,amici:20,padelle:21,scale:22,spese:23,sale:24,sala:25,pere:26,pero:27,case:28,caso:29,more:30,gonfiabili:31,penne:32,mele:33,monete:34,guanti:35,maglioni:36,maglione:37,segale:38,canzoni:39}
C.dAL=new B.X(C.dEC,["uova","regalo","telefono","persona","pianta","corona","poltrona","pesche","pesche","corsa","corsa","luca","multi","andrea","asciugamano","cinesi","uomo","cinema","offerta","aereo","amico","padella","scala","spesa","sale","sala","pera","pero_","casa","caso","mora","gonfiabile","penna","mela","moneta","guanto","maglione","maglione","segale","canzone"],y.w)
C.dH3={"\xe8":0,"e'":1,"c'\xe8":2,"cos'\xe8":3,"com'\xe8":4,"dov'\xe8":5,"cio\xe8":6,"c'era":7,"com'era":8,"cos'era":9,"quant'\xe8":10,"quant'era":11,"t\xe8":12,the:13,"th\xe8":14,"pap\xe0":15,"d\xe0":16,"s\xec":17,"l\xe0":18,"l\xec":19,"po'":20}
C.dDl=new B.X(C.dH3,["ee","ee","ee","ee","ee","ee","cioe","era","era","era","ee","era","teh","teh","teh","papa_","da_","si_","la_","li_","po"],y.w)
C.dK4={gennaio:0,febbraio:1,marzo:2,aprile:3,maggio:4,giugno:5,luglio:6,agosto:7,settembre:8,ottobre:9,novembre:10,dicembre:11}
C.ku=new B.X(C.dK4,[1,2,3,4,5,6,7,8,9,10,11,12],y.I)
C.dIY={due:0,tre:1,quattro:2,cinque:3,sei:4,sette:5,otto:6,nove:7,dieci:8}
C.dDB=new B.X(C.dIY,[2,3,4,5,6,7,8,9,10],y.I)
C.dT7=new B.d(E.lH,"(?:(?:e|pi\xf9|con|ho lasciato|abbiamo lasciato|un|il) )*{p} ?(?:%|per ?cento) di mancia")
C.dTQ=new B.d(E.en,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:eravamo|siamo|eravamo andati|siamo andati) (?:in )?{n}(?: (?:persone|amici|amiche|collegh[ie]|coinquilin[ie]|fratelli|sorelle))?(?: a (?:partecipare|dividere|pagare))?(?! ?(?:\u20ac|euro))|(?:in )?{n} (?:persone|amici|amiche)|(?<=, ?)in {n}(?= ?,| ?$)|(?<=\\d(?: euro)? )in {n}(?= ?$)")
C.dU6=new B.d(E.fU,"(?:(?:e|pi\xf9|con|ho|abbiamo|lasciato|dato|messo|altri) )*{s} (?:di|per la|per le) (?:mancia|spedizione|spese di spedizione|consegna)")
C.dUl=new B.d(E.el,"(?:(?:e|ma|con|col|c'era|avevo|avevano|aveva|meno|in|mi|hanno|ha|fatto|scontat[oaie]|ridott[oaie]|era|erano|al|saldo|la tessera|sconto|del|di|un|uno|il|lo|dell') ?)*{p} ?(?:%|per ?cento)(?: (?:di (?:sconto|ribasso)|in meno|scontat[oaie]))?(?! (?:di (?:mancia|iva)|in pi\xf9))")
C.dVU=new B.d(E.eo,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:(?:lo|la|li|le|l'|ce |va|poi|abbiamo|ho|facciamo|fatt[oaie]|pagat[oaie]|paghiamo|divis[oaie]|dividiamo|smezziamo) ?)*(?:a met\xe0|alla romana|in parti uguali|met\xe0 per uno|(?:ognuno|ciascuno) (?:paga |ha pagato |mette )?(?:per s\xe9|la sua parte|il suo|la sua|(?:la )?met\xe0)|divis[oaie]|dividiamo|divido|abbiamo diviso|smezzat[oaie]|condivis[oaie]|{who} (?:mi )?(?:ha pagato|paga|mette|d\xe0|ha dato|ha messo) la sua parte)")
C.dWo=new B.d(E.fU,"(?:e |pi\xf9 )?(?:con |la )*(?:consegna|spedizione)(?: (?:di|a|da))? {s}")
C.dXk=new B.d(E.el,"meno {f}")
C.dZA=new B.d(E.cK,"(?:dopo|gi\xe0 tolto) (?:(?:lo|uno) )?sconto di {s}")
C.e_I=new B.d(E.e2,"(?:con|tra|fra) (?!(?:la carta|carta|contanti|il|lo|la|un|una|i|le|gli|satispay|paypal|bancomat) ?)(?:mio |mia )?[a-z\xe0-\xff]+(?:, ?(?:mio |mia )?[a-z\xe0-\xff]+)*(?: e (?!io)(?:mio |mia )?[a-z\xe0-\xff]+)?")
C.e07=new B.d(E.fS,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:(?:io|solo|la mia parte|\xe8|era|pago|ho pagato|metto|ho messo|pagato|ne) )*(?<!seconda ){f}(?: (?:\xe8 mio|\xe8 mia|\xe8 il mio|lo pago io|la pago io|lo metto io|la metto io|tocca a me))?(?: (?:di|del|della|dello|dei)(?= ))?(?! (?:chilo|litro|kg|ora|prezzo|di (?:chilo|litro|ora)))")
C.e1X=new B.d(E.e2,"(?:mio |mia )?[a-z\xe0-\xff]+(?= e io)|(?<=io e )(?:mio |mia )?[a-z\xe0-\xff]+")
C.e20=new B.d(E.dr,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:(?:me l'|me li |me le |l'|li |le )?(?:ho|hanno|\xe8|sono)? ?)?(?:ridott|ribassat|scontat|mess|pres|pagat|fatt|comprat|abbassat|trovat|lasciat|sces|cost)[oaie] (?:solo )?a {s}")
C.e2t=new B.d(E.cJ,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:mi|me ne) (?:paga|pagano|pagher\xe0|mette|mettono|metter\xe0|copre|coprono|d\xe0|danno|rid\xe0|ridanno|rende|rendono|restituisce|restituiscono|rimborsa|rimborsano|deve|devono|versa|manda|ha pagato|hanno pagato|ha messo|hanno messo|ha dato|hanno dato|ha ridato|hanno ridato|ha reso|ha restituito|hanno restituito|ha rimborsato|hanno rimborsato|ha versato|ha mandato|ha coperto|ha fatto avere|fa avere) {s} (?:a testa|ciascuno) in {n}")
C.e3w=new B.d(E.cK,"(?:e |ma )?(?:ognuno|ciascuno) (?:ha pagato|paga|mette|ha messo) (?:il suo|la sua(?: parte)?)(?=.*\\d)")
C.e45=new B.d(E.cK,"la mia parte (?:del|della|di)(?= )")
C.e4Y=new B.d(E.em,"(?:e )?(?:ho )?(?:dato|pagato)(?: con)? (?:(?:una banconota|un pezzo|uno) da )?{s}(?= ?,|(?: (?:in|a|al|alla) [a-z\xe0-\xff]+)? ?,)")
C.e5Q=new B.d(E.el,"(?:con|col|c.era) (?:il|un) {s} di sconto")
C.e6U=new B.d(E.cJ,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?<g>(?:mi[oa] )?[a-z\xe0-\xff]+ e (?:mi[oa] )?(?!io)[a-z\xe0-\xff]+) (?:mi |me ne )?(?:paga|pagano|pagher\xe0|mette|mettono|metter\xe0|copre|coprono|d\xe0|danno|rid\xe0|ridanno|rende|rendono|restituisce|restituiscono|rimborsa|rimborsano|deve|devono|versa|manda|ha pagato|hanno pagato|ha messo|hanno messo|ha dato|hanno dato|ha ridato|hanno ridato|ha reso|ha restituito|hanno restituito|ha rimborsato|hanno rimborsato|ha versato|ha mandato|ha coperto|ha fatto avere|fa avere) {s} (?:a testa|ciascuno|l.uno)")
C.e7E=new B.d(E.en,"(?:in|per) {n}(?= \\d)")
C.e7U=new B.d(E.cx,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:ognuno|ciascuno) (?:ha messo |mette |ha pagato |paga )?{s}")
C.eaM=new B.d(E.fV,"(?:tra|fra) (?:noi )?{n}(?: (?:persone|amici|amiche))?(?= ?,|$)")
C.eaP=new B.d(E.fT,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:alla cassa )?(?:scontat[oaie] (?:di|per)|(?:mi |me ne |ci )?(?:hanno|ha) (?:tolto|scalato|scontato|abbonato)|rimborsat[oi]|mi (?:hanno|ha) (?:ridato|restituito|rimborsato)|(?:con (?:la tessera|i punti|i buoni) )?meno|ho dato dentro .{0,24}? per) {s}(?! (?:di (?!buon|sconto|resto)|per ))(?: (?:di|per) (?:buon[oi]|sconto)(?: pasto)?)?")
C.ebg=new B.d(E.fT,"(?:(?:e|ma|con|usando|ho usato|avevo|avevamo|c'era|meno|un|uno|una|lo|il|la|mi|ci|hanno|ha|fatto|scontat[oaie]) )*(?:(?<=(?:con|un|una|lo|il|la|usato|usando|avevo|avevamo) )(?:buono|buono sconto|buono regalo|coupon|bonus|sconto(?: (?:soci|fedelt\xe0|tessera|studenti))?|gift card|carta regalo)(?: (?:di|da))? {s}(?=$| ?,| (?:e|ma) |\\s*$)|(?:sconto|ribasso)(?: (?:soci|fedelt\xe0|tessera|studenti))? di {s}|{s} (?:di|con (?:il|un)|per (?:il|lo)|in) (?:sconto|buon[oi](?: pasto)?|coupon|bonus|punti|ribasso|meno))")
C.ebJ=new B.d(E.eo,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*met\xe0 io,? (?:e )?met\xe0 {who}")
C.ebL=new B.d(E.eo,"(?:tutti uguale|in modo equo)")
C.ec1=new B.d(E.cx,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:di cui |solo )?(?:(?:la mia (?:parte|quota|met\xe0)|la (?:parte|quota) mia|il mio(?: conto)?|la mia|a me) ?,? ?(?:(?:\xe8|era|sono|erano|fa|viene|vengono|tocca|toccano|spetta|spettano) )?(?:di )?(?:solo )?|mi (?:tocca|toccano) |(?:io )?(?:ne |ci )?(?:pago|metto|ho messo|ho pagato|ho messi|ho pagati) (?:solo |soltanto |io )|io (?:ne |ci )?(?:pago|metto|ho messo|ho pagato|ho messi) (?:solo )?|ho messo io |ne (?:pago|metto|ho messi|ho pagati) (?:solo )?|noi (?:ne |ci )?(?:mettiamo|paghiamo|abbiamo messo) |io (?:solo )?){s}(?: (?:a testa|di quelli))?")
C.ede=new B.d(E.cJ,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:di cui )?(?:{who} (?:mi |me ne |me li |ne |ci )?(?:paga|pagano|pagher\xe0|mette|mettono|metter\xe0|copre|coprono|d\xe0|danno|rid\xe0|ridanno|rende|rendono|restituisce|restituiscono|rimborsa|rimborsano|deve|devono|versa|manda|ha pagato|hanno pagato|ha messo|hanno messo|ha dato|hanno dato|ha ridato|hanno ridato|ha reso|ha restituito|hanno restituito|ha rimborsato|hanno rimborsato|ha versato|ha mandato|ha coperto|ha fatto avere|fa avere) (?:(?:gi\xe0|ancora|solo|indietro|un bonifico di|la sua parte|la sua quota)~)*{s}(?: (?:indietro|di quelli))?(?! (?:per|di) )|(?:mi|me ne|me li) (?:paga|pagano|pagher\xe0|mette|mettono|metter\xe0|copre|coprono|d\xe0|danno|rid\xe0|ridanno|rende|rendono|restituisce|restituiscono|rimborsa|rimborsano|deve|devono|versa|manda|ha pagato|hanno pagato|ha messo|hanno messo|ha dato|hanno dato|ha ridato|hanno ridato|ha reso|ha restituito|hanno restituito|ha rimborsato|hanno rimborsato|ha versato|ha mandato|ha coperto|ha fatto avere|fa avere) (?:gi\xe0 |ancora |indietro )?{s}(?: indietro)?(?! (?:per|di) )|{who} mi ha fatto un bonifico di {s}|(?:un [a-z\xe0-\xff]+(?= era per)|uno|una|(?:il|la|i|le|quello|quella) [a-z\xe0-\xff]+ di (?!me){who}) (?:di {who} )?(?:era|erano|\xe8|sono)(?: (?:di|per) {who})?,? ?{s}|{s} (?:li|le|me li|l') ?(?:paga|pagano|pagher\xe0|mette|mettono|metter\xe0|copre|coprono|d\xe0|danno|rid\xe0|ridanno|rende|rendono|restituisce|restituiscono|rimborsa|rimborsano|deve|devono|versa|manda|ha pagato|hanno pagato|ha messo|hanno messo|ha dato|hanno dato|ha ridato|hanno ridato|ha reso|ha restituito|hanno restituito|ha rimborsato|hanno rimborsato|ha versato|ha mandato|ha coperto|ha fatto avere|fa avere) {who}|(?:meno )?{s} (?:che )?(?:sono|erano) (?:di|per) (?!me)(?<p>{who})(?= ?,|$))")
C.edA=new B.d(E.cK,"un giro a testa")
C.eee=new B.d(E.iu,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:{f} (?:la|lo|li|me la|me lo) (?:paga|pagano|pagher\xe0|mette|mettono|metter\xe0|copre|coprono|d\xe0|danno|rid\xe0|ridanno|rende|rendono|restituisce|restituiscono|rimborsa|rimborsano|deve|devono|versa|manda|ha pagato|hanno pagato|ha messo|hanno messo|ha dato|hanno dato|ha ridato|hanno ridato|ha reso|ha restituito|hanno restituito|ha rimborsato|hanno rimborsato|ha versato|ha mandato|ha coperto|ha fatto avere|fa avere) (?:il |la )?{who}|{who} (?:mi |me ne |ne )?(?:(?:ha|hanno) gi\xe0 (?:dato|pagato|messo|reso)|(?:paga|pagano|pagher\xe0|mette|mettono|metter\xe0|copre|coprono|d\xe0|danno|rid\xe0|ridanno|rende|rendono|restituisce|restituiscono|rimborsa|rimborsano|deve|devono|versa|manda|ha pagato|hanno pagato|ha messo|hanno messo|ha dato|hanno dato|ha ridato|hanno ridato|ha reso|ha restituito|hanno restituito|ha rimborsato|hanno rimborsato|ha versato|ha mandato|ha coperto|ha fatto avere|fa avere)) (?:(?:la sua|la mia) (?=met\xe0))?{f}|(?:mi|me ne) (?:paga|pagano|pagher\xe0|mette|mettono|metter\xe0|copre|coprono|d\xe0|danno|rid\xe0|ridanno|rende|rendono|restituisce|restituiscono|rimborsa|rimborsano|deve|devono|versa|manda|ha pagato|hanno pagato|ha messo|hanno messo|ha dato|hanno dato|ha ridato|hanno ridato|ha reso|ha restituito|hanno restituito|ha rimborsato|hanno rimborsato|ha versato|ha mandato|ha coperto|ha fatto avere|fa avere) {f}(?: {who})?)")
C.ehh=new B.d(E.dr,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:(?:con|al) )?(?:(?:lo|il codice|il) sconto(?: (?:soci|fedelt\xe0|tessera|studenti))?|(?:col|con il) codice|alla fine|in tutto|alla cassa|in saldo|in offerta|in sconto|in promozione|adesso|ora)~(?:(?:erano|era|sono|\xe8|fanno|fa|viene|vengono|ho|l'ho|li ho|le ho|pagat[oaie]|a) ?)*{s}(?! (?:di|in meno))")
C.ehr=new B.d(E.iw,"(?:che )?(?:costava(?:no)?|veniva(?:no)?|stava(?:no)?)(?: a)?(?= {s})")
C.ekc=new B.d(E.em,"(?:e )?(?:ho )?pagat[oaie] con (?:(?:una banconota|uno) da )?{s}(?= ?$)")
C.ekx=new B.d(E.cJ,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:i miei |le mie |i |le |gli )?{n} (?:amic[hie]+|collegh?[ie]|coinquilin[ie]|fratelli|sorelle|cugin[ie]) (?:mi |me ne )?(?:paga|pagano|pagher\xe0|mette|mettono|metter\xe0|copre|coprono|d\xe0|danno|rid\xe0|ridanno|rende|rendono|restituisce|restituiscono|rimborsa|rimborsano|deve|devono|versa|manda|ha pagato|hanno pagato|ha messo|hanno messo|ha dato|hanno dato|ha ridato|hanno ridato|ha reso|ha restituito|hanno restituito|ha rimborsato|hanno rimborsato|ha versato|ha mandato|ha coperto|ha fatto avere|fa avere) {s} (?:a testa|ciascuno|ognuno|l.uno)")
C.elJ=new B.d(L.nX,"(?:e )?(?:(?:da )?(?:divis[oaie]|dividere|divido|dividiamo) )?(?:con|tra me e|fra me e|io e) (?:(?:altri|altre|i miei|le mie|i|le|gli) )?{n} (?:amic[hie]+|collegh?[ie]|coinquilin[ie]|fratelli|sorelle|cugin[ie]|persone)|(?:e )?(?:io e|con) altr[ie] {n}")
C.elK=new B.d(E.fV,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:(?:ce |lo|la|li|le|l'|da|siamo|abbiamo|va|poi) ?)*(?:(?:divi[ds][a-z]*|fatt[oa] alla romana|alla romana) (?:(?:per|in|tra|fra) )?|(?:divi[ds][a-z]*|sparti(?:t[oa]|re|amo)|condivis[oaie]|paghiamo|pagat[oaie]|smezzat[oa]) (?:(?:tutto|alla romana|il conto|equamente) )?(?:per|in|tra|fra) )(?:(?:noi|i) )?{n}(?: (?:parti|persone|amici|amiche))?(?! ?(?:\u20ac|euro))")
C.elR=new B.d(E.cx,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:a testa|a persona) (?:sono |fanno |viene |vengono )?{s}(?= ?,|$)")
C.emJ=new B.d(E.iv,"(?:e )?(?:(?:mi (?:ha|hanno) dato )?{s} di resto|(?:il )?resto (?:di |era |sono )?{s})")
C.enn=new B.d(E.cK,"(?:(?:il|un) )?conto(?: (?:era|\xe8|sono|erano|di|in)(?= )| del(?:la)?| lo)?")
C.eo3=new B.d(E.cx,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:(?:sono|fanno|fa|viene|vengono|erano) )?(?:(?:a testa|ciascuno|ognuno|a persona) {s}|{s} (?:a testa|ciascuno|ognuno|a persona|per uno|a cranio)|{s} (?:sono miei|sono i miei|\xe8 mio))")
C.eoY=new B.d(E.dr,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:(?:li |le )?ho |l.ho )?pagat[oaie] (?:solo )?{s} (?:con lo sconto|in saldo|in offerta|scontat[oaie])")
C.epD=new B.d(E.jP,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:che )?(?:(?:prima|normalmente|di solito|invece di|al posto di|di listino|invece che|anzich\xe9|(?:il )?prezzo (?:pieno|originale|intero)(?: era)?) )+(?:(?:costava(?:no)?|veniva(?:no)?|stava(?:no)?|era(?:no)?|a) )*{s}")
C.eqw=new B.d(E.e2,"con (?:il mio|la mia) [a-z\xe0-\xff]+")
C.eqx=new B.d(E.cx,"(?:(?:e|quindi|il conto|lo|la|abbiamo) )*divis[oaie] (?:in|per|tra) (?:due|tre|quattro|cinque|sei|sette|otto|nove|dieci|\\d) ?,? ?(?:quindi )?(?:sono|fanno|fa|viene|vengono) {s}")
C.erm=new B.d(E.em,"(?<=pagato .{1,25})con (?:(?:una banconota|uno) da )?{s}")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eQU","cNC",()=>{var w=C.ku.gcj()
return"("+w.a9(w,"|")+")"})
x($,"eg1","dcY",()=>A.dU1())
x($,"eg0","dcX",()=>F.dz("caffe bar film toast auto foto moto sushi cocktail spritz hamburger croissant kebab drink taxi teh gin sandwich smoothie jeans polo yogurt cd tramezzino ticket t-shirt poke snack uova paia"))
x($,"eZo","dP6",()=>F.bhz("vuot[oaie]|pien[oaie]|cancella|elimina|togli|leva|rimuovi|cambia|correggi|scambia|scusa|anzi|sbagliat[oa]|(?<!io e |con |in |me e )altr[oaie]|\\d (?:gennaio|febbraio|marzo|aprile|maggio|giugno|luglio|agosto|settembre|ottobre|novembre|dicembre)|(?:ogni|al) (?:mese|settimana|anno|giorno)|regalat[oaie]|stipendio|vendut[oaie]|ho (?:restituito|riportato|reso)|guadagnato|vinto|per (?:il )?(?:mio |suo |tuo )?compleanno|(?<! e )(?:mamma|pap\xe0|madre|padre|nonn[aoi]|genitori|zi[aoi]|suocer[aoi]|capo) mi (?:ha |hanno )?(?:dat[oi]|d\xe0|danno)|rimborso|rate|batteria|(?:e poi|ah|anche) (?:[a-z\xe0-\xff]+ )?(?:mi|me ne) (?:ha|hanno)","centesim[oi]",C.dDB,B.c([C.e45,C.enn,C.dZA,C.ehh,C.e20,C.dUl,C.e5Q,C.dT7,C.dXk,C.ebg,C.eaP,C.eoY,C.epD,C.dU6,C.dWo,C.ekx,C.e6U,C.e2t,C.emJ,C.erm,C.ekc,C.e4Y,C.e7U,C.ebL,C.edA,C.ebJ,C.elR,C.eqx,C.e3w,C.ec1,C.eo3,C.eee,C.e07,C.ede,C.elJ,C.elK,C.eaM,C.e7E,C.dTQ,C.dVU,C.e_I,C.eqw,C.e1X,C.ehr],B.a6("G<+(fN,i)>")),"euro","(\\d+)(?:\\s*(?:\u20ac|euro))?\\s+e\\s+(\\d\\d)(?!\\s*(?:%|\u20ac|euro|per|di|li|le|l.|me|mi|sono|erano|a|in(?!\\s+(?:due|tre|quattro|cinque|sei|sette|otto|nove|dieci|\\d)))(?![a-z\xe0-\xff]))","anche|poi|inoltre|ah|eh|allora|e|ma|per\xf2|cio\xe8|quindi|poi|in|con|di|da|per|a|tra|fra|che|un|una|il|la|lo|io|ho|abbiamo|ce|ne",C.dzP,"era|erano|\xe8|sono|(?:\xe8|sono) costat[oaie]|costava(?:no)?|(?:\xe8|sono) venut[oaie]|fa|fanno|viene|vengono","(?!(?:io|mi|me|ci|si|se|lo|la|le|li|gli|ne|che|e|ho|ha|abbiamo|non|solo|noi|parte|met\xe0|resto|poi|anche|il|a|di|ma|per\xf2|sconto|cassa)(?![a-z\xe0-\xff]))(?:(?:il mio|la mia|i miei|le mie|mio|mia|un|una|gli|l') ?)?[a-z\xe0-\xff]+"))
x($,"eZn","dP5",()=>A.cG("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:(?:con|col|c'era|avevano|aveva|e|ma|meno|in|mi|hanno|ha|fatto|scontat[oaie]|ridott[oaie]|era|erano|al)\\s+)*(?:(?:un|uno|il|lo)\\s+)?(?:sconto\\s+)?(?:(?:del|di|al)\\s+(?:un\\s+)?|dell')?(\\d\\d?)\\s*(?:%|per\\s*cento)(?:\\s+(?:di\\s+(?:sconto|ribasso)|in\\s+meno|scontat[oaie]))?(?!\\s+(?:di\\s+mancia|in\\s+pi\xf9))"))
x($,"eZq","dP8",()=>B.c([new B.d(A.cG("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])((?:cancella|elimina|togli)\\s+(?:questo|quello|quella|l'ultimo|l'ultima))\\s+(?!(?:e|di|da|per|in|che)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9]))(?=[a-z\xe0-\xff].*\\d)"),new A.czc()),new B.d(A.cG("^\\W*(?:(?:e|ma|alla\\s+fine)\\s+)*(?:il\\s+|la\\s+|lo\\s+|i\\s+|gli\\s+|le\\s+|l')[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+\\s+da\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:l[oaie]\\s+(?:restituisco|rendo|riporto|rimando|ho\\s+res[oaie])|(?:l'|l[oaie]\\s+)ho\\s+(?:restituit|riportat)[oaie])(?=\\W*$)"),new A.czd()),new B.d(A.cG("^\\W*(?:(?:alla\\s+fine|per\xf2|ma)[\\s,]+)+(?:((?:il\\s+|la\\s+|lo\\s+|i\\s+|gli\\s+|le\\s+|l')[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)\\s+no|niente\\s+((?:il\\s+|la\\s+|lo\\s+|i\\s+|gli\\s+|le\\s+|l')?[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+))(?=\\W*$)"),new A.cze()),new B.d(A.cG("[\\s,]+(?:la\\s+)?met\xe0\\s+(?:del|della|dello)\\s+[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+\\s+(?:\xe8|era)\\s+\\S+$"),new A.czp()),new B.d(A.cG("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])ho\\s+anticipato(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.czA()),new B.d(A.cG("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:abbiamo\\s+)?(?:fatto|facciamo)\\s+a\\s+met\xe0\\s+(\\D+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d))"),new A.czL()),new B.d(A.cG("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+(?:diviso\\s+)?(?:in|per|tra)\\s+(due|tre|quattro|cinque|sei|sette|otto|nove|dieci|[2-9]|1\\d)[\\s,]+(?:quindi|cio\xe8|allora|fanno|fa|sono)\\s+(?:sono\\s+|fanno\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+(?:a\\s+testa|ciascuno|ognuno|a\\s+persona)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.czW()),new B.d(A.cG("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:e\\s+)?(?:(?:abbiamo\\s+)?(?:fatto|facciamo|pagato|diviso)\\s+)?alla\\s+romana[\\s,]+(?:eravamo\\s+)?in\\s+(due|tre|quattro|cinque|sei|sette|otto|nove|dieci|[2-9]|1\\d)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.cA6()),new B.d(A.cG("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:eravamo|siamo)\\s+in\\s+(due|tre|quattro|cinque|sei|sette|otto|nove|dieci|[2-9]|1\\d)[\\s,]+(?:e\\s+|quindi\\s+)*(?:abbiamo\\s+(?:diviso|fatto\\s+alla\\s+romana)|dividiamo|si\\s+divide|diviso|(?:paghiamo\\s+|pagato\\s+)?alla\\s+romana)(?:\\s+(?:tutto|il\\s+conto|alla\\s+romana))?(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.cAe()),new B.d(A.cG("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:(?:la|lo|li|le|l'|che)\\s*)?(?:divid[oe]|(?:da\\s+)?dividere|dividiamo|divider\xf2|(?:ho|abbiamo)\\s+divis[oaie]|divis[oaie])\\s+(?:con|insieme\\s+a)\\s+(?:altr[ie]\\s+|(?:i|le)\\s+(?:miei\\s+|mie\\s+)?)?(due|tre|quattro|cinque|sei|sette|otto|nove|dieci|[2-9]|1\\d)\\s+[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+"),new A.cAf()),new B.d(A.cG("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:(?:la|lo|li|le|l'|che)\\s*)?(?:divid[oe]|(?:da\\s+)?dividere|dividiamo|divider\xf2|(?:ho|abbiamo)\\s+divis[oaie]|divis[oaie])\\s+(?:con|insieme\\s+a)\\s+(?:(?:il|la)\\s+)?(?:(?:mio|mia)\\s+)?[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.cAg()),new B.d(A.cG("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:io\\s+)?(?:ho\\s+)?(?:pagato|pago|messo|metto)\\s+(?:solo\\s+|io\\s+)?(?:la\\s+)?met\xe0(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])(?!\\s+\\d)|(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:ognuno|ciascuno)\\s+(?:paga|mette|ha\\s+pagato)\\s+(?:la\\s+)?met\xe0(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.czf()),new B.d(A.cG("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:(?:io\\s+)?(?:ho\\s+)?(?:pago|pagato|messo|metto)\\s+(?:solo\\s+|soltanto\\s+)?(?:io\\s+)?un\\s+(terzo|quarto)|un\\s+(terzo|quarto)\\s+(?:lo\\s+(?:pago|metto)|l'ho\\s+(?:pagato|messo))\\s+io|solo\\s+un\\s+(terzo|quarto))(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.czg()),new B.d(A.cG("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)((?:\\s+(?!(?:euro|e|poi|anche|ah|inoltre|ma)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9]))[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+){0,4}?)[\\s,]+(?:ma\\s+|e\\s+)?(?:io\\s+)?(?:(?:ci\\s+|ne\\s+)?(?:metto|ho\\s+mess[oi])(?:\\s+solo|\\s+soltanto|\\s+io)?|(?:ma\\s+)?(?:io\\s+)?(?:ho\\s+pagato|pago)\\s+(?:solo|soltanto)|la\\s+mia\\s+(?:quota|parte)(?:\\s+(?:\xe8|era|sono|erano|fa))?)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.czh()),new B.d(A.cG("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)((?:\\s+(?!(?:euro|e|poi|anche|ah|inoltre|ma)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9]))[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+){0,4}?)[\\s,.]+(?:ma\\s+|e\\s+(?!poi)|per\xf2\\s+)*(?!(?:e|poi|anche|ah|inoltre)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9]))(?:(?:mio\\s+|mia\\s+|un\\s+|la\\s+|il\\s+|gli\\s+|i\\s+)*([a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)\\s+)?(?:mi|me\\s+ne|me\\s+li)\\s+(?:ha\\s+|hanno\\s+)?(?:gi\xe0\\s+|poi\\s+)?(?:dat[oi]|ridat[oi]|restituit[oi]|res[oi]|rimborsat[oi]|mandat[oi]|fatto\\s+(?:un\\s+)?bonifico\\s+di|dev[eo]|devono|fa\\s+avere|manda|rimborsa|rid\xe0|d\xe0|ridanno|danno|rende|restituisce|restituiscono)\\s+(?:gi\xe0\\s+|indietro\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?:\\s+indietro)?(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.czi()),new B.d(A.cG("(?:(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:mio\\s+|mia\\s+)?[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+\\s+)?(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])mi\\s+(?:ha|hanno)\\s+(?:gi\xe0\\s+|poi\\s+)?(?:dato|ridato|restituito|reso|pagato|rimborsato)\\s+(?:la\\s+)?met\xe0(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.czj()),new B.d(A.cG("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:meno\\s+(?:il\\s+)?|scontat[oaie]\\s+(?:del|di(?:\\s+un)?)\\s+)(\\d\\d?)\\s*(?:%|per\\s*cento)(?:\\s+di\\s+sconto)?"),new A.czk()),new B.d(A.cG("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:con\\s+)?(?:il\\s+|un\\s+)?(\\d\\d?)\\s*(?:%|per\\s*cento)\\s+(?:in\\s+)?meno(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.czl()),new B.d(A.cG("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:meno\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+(?:di\\s+|per\\s+il\\s+)(?:buono|buoni(?:\\s+pasto)?|sconto|coupon|bonus)|(?:ma\\s+)?(?:con|usando|ho\\s+usato)\\s+(?:un\\s+|una\\s+|il\\s+|la\\s+)?(?:gift\\s+card|carta\\s+regalo|buono|coupon|bonus|sconto)\\s+(?:da|di)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d))(?!\\s*(?:%|per\\s*cento))"),new A.czm()),new B.d(A.cG("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:ma\\s+|e\\s+)?con\\s+(?:lo\\s+|il\\s+(?:codice\\s+|buono\\s+)?)sconto\\s+(?:soci\\s+|fedelt\xe0\\s+|tessera\\s+)?(?:a\\s+|sono\\s+|era(?:no)?\\s+|viene\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.czn()),new B.d(A.cG("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:ma\\s+|e\\s+)?con\\s+la\\s+mancia\\s+(?:sono\\s+|erano\\s+|fa\\s+|fanno\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.czo()),new B.d(A.cG("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+per\\s+(due|tre|quattro|cinque|sei|sette|otto|nove|dieci|[2-9]|1\\d)\\s+(?!euro|person)([a-z\xe0\xe8\xe9\xec\xf2\xf9&']+[aei])(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.czq()),new B.d(A.cG("(?<!(?:costava|costavano|veniva|venivano|prima|da)\\s)(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:ma\\s+|e\\s+)?(?:alla\\s+fine\\s+)?(?:(?:l'|li\\s+|le\\s+)?(?:ho\\s+)?pagat[oaie]\\s+(?:solo\\s+)?|(?:l'|li\\s+|le\\s+)ho\\s+(?:pres|comprat)[oaie]\\s+a\\s+|(?:ne|gliene|gli)\\s+ho\\s+(?:dat[oi]|lasciat[oi])\\s+|(?:ho\\s+)?arrotondato\\s+a\\s+)(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?:\\s+(?:con\\s+(?:lo|uno)\\s+sconto|in\\s+saldo|in\\s+offerta|scontat[oaie]|in\\s+tutto|con\\s+la\\s+mancia))?(?=\\W*$)"),new A.czr()),new B.d(A.cG("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,:]+(?:di\\s+cui\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+((?:di|per|da)\\s+[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)[\\s,]+(?:e\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+((?:di|per|da)\\s+[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.czs()),new B.d(A.cG("^\\W*(?:no\\s+|ma\\s+)?((?:il|lo|la|i|gli|le)\\s+|l')(?!met\xe0|mia|parte|altr|rest)([a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)\\s+(?:l'ha|l'hanno|li\\s+ha|le\\s+ha|me\\s+l'ha)\\s+(?:pagat|offert|mess)[oaie]\\s+(?!io)\\D+$"),new A.czt()),new B.d(A.cG("^\\W*(?:ma\\s+|no\\s+)?(?:offre|ha\\s+offerto|ha\\s+pagato|paga)\\s+(?:tutto\\s+)?(?!io(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|la(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|il(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|un|tutto(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|met\xe0)(?:mio\\s+|mia\\s+)?[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+(?:\\s+(?:lei|lui|tutto))?(?=\\W*$)"),new A.czu()),new B.d(A.cG("^\\W*(?:no[\\s,]+)?((?:il|lo|la|i|gli|le)\\s+|l')([a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)[\\s,]+no\\W*$"),new A.czv()),new B.d(A.cG("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(in\\s+contanti|con\\s+la\\s+carta|ieri)[\\s,]+(tutt[ie](?:\\s+e\\s+(?:due|tre))?|entramb[ie]|tutto)(?=\\W*$)"),new A.czw()),new B.d(A.cG("^\\W*(?:no\\s+)?(?:ho\\s+sbagliato|mi\\s+sono\\s+sbagliat[oa]|scusa)[\\s,]+(?=(?:(?:il|lo|la|i|gli|le)\\s+|l')[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+\\s+era)"),new A.czx()),new B.d(A.cG("^\\W*(?:no\\s+)?non\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:ma\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.czy()),new B.d(A.cG("^\\W*((?:l'ultim|il\\s+prim|la\\s+prim|il\\s+second|la\\s+second|il\\s+terz|la\\s+terz)[oa])[\\s,]+no\\W*$"),new A.czz()),new B.d(A.cG("^\\W*(?:no\\s+)?lascia(?:mo)?\\s+(?:stare|perdere)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.czB()),new B.d(A.cG("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:mi\\s+(?:sono|ero)|ho|avevo)\\s+dimenticat[oa]\\s+(?=\\D*(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d))"),new A.czC()),new B.d(A.cG("^(\\W*(?:in\\s+realt\xe0\\s+)?(?:era(?:no)?|sono)\\s+)(?:due|tre|quattro|cinque|sei|[2-6])\\s+(?!euro|e(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|con|in|per|di|a(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|giorn|settiman|mes|cent|volt|person)([a-z\xe0\xe8\xe9\xec\xf2\xf9&']+(?=\\W*$))"),new A.czD()),new B.d(A.cG("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])di\\s+nuovo(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.czE()),new B.d(A.cG("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:(?:lo|la|li|le)\\s+)?(?:paghiamo|pagat[oaie]|abbiamo\\s+pagato|siamo|dividiamo)\\s+in\\s+(due|tre|quattro|cinque|sei|sette|otto|nove|dieci|[2-9]|1\\d)(?:\\s+a\\s+(?:dividere|pagare))?(?=\\W*$)"),new A.czF()),new B.d(A.cG("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:(?:ma|e|poi|per\xf2|con|c'era|avevo|mi\\s+hanno\\s+fatto|ho\\s+avuto)\\s+)*(?:(?:il|lo|un|uno)\\s+)?(?:sconto\\s+(?:del(?:l')?\\s*|di\\s+)?(\\d\\d?)\\s*(?:%|per\\s*cento)|(\\d\\d?)\\s*(?:%|per\\s*cento)\\s+di\\s+(?:sconto|ribasso))(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.czG()),new B.d(A.cG("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:(?:ma|e|poi|per\xf2|con|c'era|avevo|mi\\s+hanno\\s+fatto|ho\\s+avuto)\\s+)*(?:(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+di\\s+(?:sconto|ribasso|buono)|(?:lo\\s+|uno\\s+)?sconto\\s+(?:di|da)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d))(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.czH()),new B.d(A.cG("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:(?:ma|e|poi|per\xf2|me|l'|lo|la|li|le|ho|hanno|\xe8|sono|era|erano|stat[oaie])\\s*)*(?:ridott|scontat|pres|pagat|fatt|comprat|abbassat|trovat|lasciat|sces|vendut)[oaie]\\s+(?:solo\\s+)?a\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.czI()),new B.d(A.cG("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:(?:ma|e|per\xf2|di\\s+cui)\\s+)*(?:(?:il\\s+mio|la\\s+mia|il\\s+nostro|la\\s+nostra)\\s+(?:(?:conto|quota|parte|met\xe0|totale)\\s+)?(?:(?:\xe8|era|sono|erano|fa|viene)\\s+(?:di\\s+)?)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)|(?:di\\s+)?mi[eo]i?\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)|a\\s+me\\s+(?:tocca(?:no)?|toccano|vengono)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)|(?:io\\s+)?ne\\s+(?:pago|metto|ho\\s+(?:mess|pagat)[oi])\\s+(?:solo\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d))(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.czJ()),new B.d(A.cG("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:(?:ma|e|per\xf2|di\\s+cui)\\s+)*(?:(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+(?:li|le|me\\s+li|l')\\s*(?:mette|paga|d\xe0|ha\\s+mess[oi]|ha\\s+pagat[oi]|ha\\s+dat[oi]|deve|rid\xe0)\\s+(?!io(?![a-z\xe0\xe8\xe9\xec\xf2\xf9]))(?:mio\\s+|mia\\s+|il\\s+|la\\s+)?[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+|(?:mio\\s+|mia\\s+|il\\s+|la\\s+)*(?!io(?![a-z\xe0\xe8\xe9\xec\xf2\xf9]))[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+\\s+(?:ne\\s+|ci\\s+)?(?:mette|ha\\s+messo|(?:ne\\s+)?paga|ne\\s+ha\\s+(?:messi|pagati))\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d))(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.czK()),new B.d(A.cG("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+(?:a\\s+rate|in\\s+(due|tre|quattro|cinque|sei|sette|otto|nove|dieci|[2-9]|1\\d)\\s+rate)[\\s,]+(?:da\\s+|di\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+(?=al\\s+mese|ogni\\s+mese|mensili)"),new A.czM()),new B.d(A.cG("^\\W*(?:no\\s+)?(?:il\\s+|lo\\s+|la\\s+|l')([a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)\\s+era\\s+(?:in\\s+realt\xe0\\s+)?(?:un\\s+|uno\\s+|una\\s+|un')([a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)(?=\\W*$)"),new A.czN()),new B.d(A.cG("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+((?:[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+\\s+){1,5}?)(?:ho\\s+)?pagato\\s+(?:solo\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.czO()),new B.d(A.cG("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:(?:e\\s+|ma\\s+)?(?:ognuno|ciascuno)\\s+(?:ha\\s+pagato|paga|mette|ha\\s+messo)?\\s*(?:il\\s+suo|la\\s+sua(?:\\s+parte)?)?[\\s,]+)?(?:e\\s+|ma\\s+)?io\\s+(?:solo\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.czP()),new B.d(A.cG("^\\W*(?:poi\\s+|ma\\s+|per\xf2\\s+)*(?:l'|li\\s+|le\\s+)ho\\s+(?:poi\\s+)?(?:restituit|res|riportat|ridat)[oaie](?:\\s+indietro)?(?=\\W*$)"),new A.czQ()),new B.d(A.cG("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(due|tre|quattro|cinque|sei|sette|otto|nove|dieci|[2-9]|1\\d)\\s+paia(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])(?!\\s+di)"),new A.czR()),new B.d(A.cG("^\\W*(?:no\\s+)?(?:era(?:no)?|costava(?:no)?)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+((?:il|lo|la|i|gli|le)\\s+|l')([a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)(?=\\W*$)"),new A.czS()),new B.d(A.cG("^\\W*aggiungi\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+(?:al|allo|alla|ai|agli|alle|all')\\s*(?!lista|conto|tutt)([a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)(?=\\W*$)"),new A.czT()),new B.d(A.cG("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:(?:mio|mia|il|la)\\s+)*(?!io(?![a-z\xe0\xe8\xe9\xec\xf2\xf9]))[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+\\s+(?:ne\\s+|ci\\s+)?(?:mette|paga|ha\\s+messo|ha\\s+pagato)\\s+(?:la\\s+)?met\xe0(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.czU()),new B.d(A.cG("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:ma\\s+|e\\s+)?noi\\s+(?:ne\\s+|ci\\s+)?(?:mettiamo|paghiamo|abbiamo\\s+(?:messo|pagato))\\s+(?:solo\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.czV()),new B.d(A.cG("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:pagat[oaie]\\s+)?in\\s+(due|tre|quattro|cinque|sei|sette|otto|nove|dieci|[2-9]|1\\d)\\s+rate(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.czX()),new B.d(A.cG("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:eravamo|siamo)\\s+(due|tre|quattro|cinque|sei|sette|otto|nove|dieci|[2-9]|1\\d)(?=\\W*$)"),new A.czY()),new B.d(A.cG("^\\W*(?:ma\\s+|no\\s+)?(?:mi|me\\s+l'|ci)\\s*ha\\s+offert[oa]\\s+(?:tutto\\s+)?(?!un)(?:mio\\s+|mia\\s+)?[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+(?=\\W*$)"),new A.czZ()),new B.d(A.cG("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:(?:era\\s+)?in\\s+(?:offerta|saldo|promozione)\\s+a|alla\\s+cassa\\s+(?:erano|era|sono|\xe8))\\s+(?=(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?=\\W*$))"),new A.cA_()),new B.d(A.cG("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:e\\s+)?(?:(?:lo\\s+|la\\s+)?abbiamo\\s+)?(?:divis[oaie]|da\\s+(?:dividere|spartire))\\s+(?:(?:in|per|tra)\\s+)?(due|tre|quattro|cinque|sei|sette|otto|nove|dieci|[2-9]|1\\d)(?:\\s+(?:parti|persone))?(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.cA0()),new B.d(A.cG("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:ma\\s+|prima\\s+)?(?:costava(?:no)?|veniva(?:no)?|prima\\s+era(?:no)?)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.cA1()),new B.d(A.cG("^\\W*(?:e\\s+|ma\\s+)?(?!(?:la|una|mia|mi|si|io)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9]))[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+\\s+paga\\s+((?:il|lo|la|i|gli|le)\\s+|l')(?!met\xe0)([a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)(?=\\W*$)"),new A.cA2()),new B.d(A.cG("(?<=\\d(?:\\s+euro)?)[\\s,.]+(?:e\\s+|ma\\s+)?(?!(?:la|una|mia|mi|si|io)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9]))[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+\\s+paga\\s+(?:(?:il|lo|la|i|gli|le)\\s+|l')(?!met\xe0)[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+(?=\\W*$)"),new A.cA3()),new B.d(A.cG("^\\W*(?:ma\\s+|e\\s+)?(?:meno\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+(?:di|per)\\s+(?:buoni?(?:\\s+pasto)?|sconto|coupon)|(?:con\\s+)?(?:una?\\s+|la\\s+|il\\s+)?(?:gift\\s+card|carta\\s+regalo|buono(?:\\s+sconto)?|coupon)\\s+(?:da|di)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d))(?=\\W*$)"),new A.cA4()),new B.d(A.cG("^\\W*(?:ma\\s+|e\\s+)?(?:era\\s+|erano\\s+)?(?:ridott|scontat|abbassat)[oaie]\\s+a\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cA5()),new B.d(A.cG("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:eravamo\\s+|siamo\\s+)?in\\s+(due|tre|quattro|cinque|sei|sette|otto|nove|dieci|[2-9]|1\\d)[\\s,]+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:e\\s+|ma\\s+)?(?:io\\s+)?(?:ho\\s+)?pag(?:o|ato)\\s+solo\\s+la\\s+mia(?=\\W*$)"),new A.cA7()),new B.d(A.cG("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:ho\\s+)?(?:dato|pagato)\\s+(?:con\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)((?:\\s+(?:in|a|al|alla)\\s+[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)?)[\\s,]+(?:e\\s+)?(?:(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+di\\s+resto|(?:il\\s+)?resto\\s+(?:di\\s+|era\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)|mi\\s+(?:ha|hanno)\\s+dato\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+di\\s+resto)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.cA8()),new B.d(A.cG("^\\W*(?:no\\s+|ma\\s+)?((?:il|lo|la|i|gli|le)\\s+|l')([a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)\\s+(?:era|erano|\xe8|sono)\\s+(?:compres|inclus|gratis|gratuit|offert|omaggio)[oaie]?(?=\\W*$)"),new A.cA9()),new B.d(A.cG("^.*(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+offert[oaie]\\s+da\\s+\\D+$"),new A.cAa()),new B.d(A.cG("^\\W*(?:ah\\s+)?s\xec[\\s,]+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cAb()),new B.d(A.cG("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:lo|la|li|le)\\s+(?:facciamo|paghiamo|dividiamo)\\s+a\\s+met\xe0(?:\\s+io\\s+e\\s+[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)?(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.cAc()),new B.d(A.cG("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:ho\\s+(?:dato|lasciato)\\s+)(?:la\\s+|una\\s+)?mancia[\\s,]+(?:di\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cAd())],B.a6("G<+(d7,i(ej))>")))
x($,"eRU","dIH",()=>new A.cky().$0())
x($,"eQN","a20",()=>B.b("^(?:euro|euri|eurini|eur|e_|dollar[oi]|usd|franch?[oi]|chf|sterlin[ae])$",!0,!1))
x($,"eLH","cXW",()=>B.b("^(?:centesim[oi]|cents?)$",!0,!1))
x($,"eTn","dK3",()=>B.b("([\u20ac$\xa3])?\\s?(\\d{1,3}(?:[.,]\\d{3})+(?:[.,]\\d{1,2})?(?!\\d)|\\d+(?:[.,:']\\d{1,2}(?!\\d))?)\\s?([\u20ac$\xa3])?(\\s?%|[\xba\xb0\xaa]|k\\b)?|[a-z\xe0-\xf6\xf8-\xff][\\w\xe0-\xf6\xf8-\xff'&+-]*(?:\\.(?:com|it)\\b)?|&|[.,;:!?]",!1,!1))
x($,"eM2","dDO",()=>B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'\\d])(?:(?:alle|dalle|sulle|verso\\s+le|dopo\\s+le|prima\\s+delle|fino\\s+alle|entro\\s+le|intorno\\s+alle|per\\s+le(?=\\s+\\S+(?:\\s+(?:e|di|del)\\s|\\W*$)))\\s+|(?:all|dall)'(?=una(?![a-z])))(?:\\d{1,2}(?:[:.,]\\d\\d)?|una|due|tre|quattro|cinque|sei|sette|otto|nove|dieci|undici|dodici)(?![\\d.,]*\\d)(?!\\s*(?:\u20ac|euro))(?:\\s+(?:e|meno)\\s+(?:mezza|mezzo|un\\s+quarto|quarto|tre\\s+quarti|dieci|venti|venticinque|cinque|\\d{1,2})(?!\\s*(?:\u20ac|euro|centesimi)))?(?:\\s+in\\s+punto)?(?:\\s+(?:di|del|della)\\s+(?:mattina|mattino|pomeriggio|sera|notte))?(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])",!1,!1))
x($,"ePt","dGL",()=>B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9])(?:sono\\s+(?:gi[a\xe0]\\s+|quasi\\s+)?le\\s+|[e\xe8]\\s+(?:gi[a\xe0]\\s+|quasi\\s+)?l')(?:\\d{1,2}(?:[:.,]\\d\\d)?|una|due|tre|quattro|cinque|sei|sette|otto|nove|dieci|undici|dodici)(?![\\d.,]*\\d)(?!\\s*(?:\u20ac|euro))(?:\\s+(?:e|meno)\\s+(?:mezza|mezzo|un\\s+quarto|quarto|tre\\s+quarti|dieci|venti|venticinque|cinque|\\d{1,2})(?!\\s*(?:\u20ac|euro|centesimi)))?(?:\\s+in\\s+punto)?(?:\\s+(?:di|del|della)\\s+(?:mattina|mattino|pomeriggio|sera|notte))?(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])(?=\\W*(?:$|[.,!?]))",!1,!1))
x($,"eRd","dI3",()=>{var w,v,u=B.D(y.g,y.N)
for(w=C.dzT.gdr(),w=w.gH(w);w.k();){v=w.gu()
u.n(0,B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9\\d_])(?:"+v.a+")(?![a-z\xe0\xe8\xe9\xec\xf2\xf9_])",!1,!1),v.b)}return u})
x($,"eVB","dM4",()=>{var w=C.VC.gcj()
return B.b("^("+w.a9(w,"|")+")'(.+)$",!0,!1)})
x($,"eXb","cYL",()=>B.b("^(?:persone|amici|minuti|ore|giorni|settimane|mesi|anni|percent|gennaio|febbraio|marzo|aprile|maggio|giugno|luglio|agosto|settembre|ottobre|novembre|dicembre)$",!0,!1))
x($,"eKK","dCB",()=>{var w,v,u,t=B.D(y.N,B.a6("tD"))
for(w=0;w<47;++w){v=C.dwC[w].a
u=v[0]
t.n(0,u,A.e1t(u,v[1],v[2],v[3]))}return t})
x($,"eS4","cYx",()=>F.dz("luce pesce chiave carne pane latte sale salame cane veste nave fiore notte noce olive dente sapone melone limone peperone canone mare monte ponte cuore piede rene ape neve torre febbre tosse voce croce pepe\ngiornale mobile regionale collare animale ospedale canale pettine vite rete arte serie specie superficie classe fine mese ale sede fame parte forte grande dolce verde\ninfermiere sangue seme verme cognome nome base cenone pellet moglie madre padre\n"))
x($,"eQl","dHr",()=>B.b("(?:zion|sion|gion|chion|gon|lon|son|ton|ron|don|tor|sor|ent|ant|al|il|ier|tric|trin)$",!0,!1))
x($,"eZm","zX",()=>{var w=$.dCB(),v=A.d85("eat =3: caff\xe8, caffettino, caff\xe8 macchiato, caff\xe8 al bar, cappuccino, cappuccio, macchiato, marocchino, espresso, decaffeinato, orzo, ginseng, caff\xe8 d'orzo, caff\xe8 lungo, latte macchiato, americano, teh, teh caldo, teh freddo al bar, matcha, chai, cioccolata calda, cornetto, cornetti, brioche, bombolone, bomboloni, gelato, gelati, cono gelato, granita, granite, frapp\xe8, frullato, smoothie, spremuta, centrifuga, crepe, crepes, waffle, toast, tramezzino, tramezzini, pizzetta, pizzette, trancio di pizza, pezzo di pizza, focaccina, arancino, arancini, suppl\xec, cannolo, cannoli, sfogliatella, pasticcino, pasticcini, colazione, colazioni, merenda, merende, spuntino, donut, muffin\neat =6: coca, coca zero, birra, birre, birretta, birrette, birrozza, spritz, aperitivo, aperitivi, apericena, aperol, prosecco, calice, calici, calice di vino, bicchiere di vino, bibita, bibite, amaro, amari, digestivo, shottino, shottini, cicchetto, cicchetti, negroni, media chiara\nfun eat =12: cocktail, drink, gin tonic, mojito, long drink, bevute, giro di birre, giro di drink, bottiglia al tavolo\neat =13: men\xf9, men\xf9 del giorno, men\xf9 fisso, panino, panini, piadina, piadine, tigella, tigelle, pizzata, tagliatelle, grigliatona, fonduta, raclette, bourguignonne, focacceria, piadineria, arancino, arancini, focaccia ripiena, panzerotto, panzerotti, hamburger, burger, pizza, pizze, pizza margherita, pizza al taglio, pizza d'asporto, kebab, kebap, falafel, burrito, taco, tacos, hot dog, ramen, sushi, poke, pok\xe9, noodles, insalatona, pranzo veloce, tavola calda, rosticceria, pollo allo spiedo, patatine fritte, fritto misto, fritti, food truck, piatto unico, primo piatto, brunch, pranzo di lavoro, pausa pranzo, buoni pasto, tagliere, lampredotto, porchetta\neat =25: pranzo, pranzi, pranzare, pranzato, cena, cene, cenare, cenato, cenetta, pranzo fuori, cena fuori, mangiare fuori, mangiato fuori, mangiare, mangiato, cena aziendale, cena di natale, cenone, ristorante, ristoranti, cibo a domicilio, cibo d'asporto, da asporto, asporto, domicilio, buffet, pizzeria, trattoria, osteria, agriturismo, braceria, steakhouse, grigliata, giapponese, cinese, messicano, indiano, tailandese, greco, vegetariano, hamburgeria, paninoteca, sushi all you can eat, all you can eat, cena di pesce, conto del ristorante\neat =7: bar, bistrot, gelateria, pasticceria, caffetteria, pub, birreria, enoteca, mensa, chiosco, chioschetto, paninaro, pizzaiolo, piadineria, friggitoria, sala da teh, wine bar\nfood =35: spesa, spesa settimanale, spesa della settimana, spesa del mese, spesa grande, spesona, spesa al mercato, supermercato, supermercati, super, supermarket, ipermercato, discount, mercato, mercato rionale, alimentari, generi alimentari, cibo, minimarket, negozio di alimentari, dispensa, provviste, ortofrutta, fruttivendolo, verduraio, negozio biologico, erboristeria, gastronomia\nfood =4: latte, pane, pagnotta, filone di pane, pancarr\xe8, pan carr\xe8, panini per casa, uova, uovo, burro, margarina, formaggio, formaggi, mozzarella, mozzarelle, ricotta, parmigiano, grana, pecorino, gorgonzola, stracchino, mascarpone, yogurt, panna, farina, zucchero, sale, pepe, riso, pasta, spaghetti, penne, gnocchi, tortellini, ravioli, lasagne, cereali, avena, muesli, miele, marmellata, nutella, crema di nocciole, ketchup, maionese, senape, olio, olio d'oliva, olio extravergine, aceto, aceto balsamico, spezie, tofu, hummus, fagioli, lenticchie, ceci, piselli, pomodoro, pomodori, pomodorini, passata, passata di pomodoro, pelati, sugo, pesto, patate, patata, cipolla, cipolle, aglio, carote, cetrioli, lattuga, insalata, spinaci, broccoli, cavolfiore, funghi, peperoni, peperone, avocado, mais, zucchine, zucchina, melanzane, melanzana, finocchi, carciofi, zucca, radicchio, rucola, frutta, verdura, verdure, frutta e verdura, mele, mela, banane, banana, arance, arancia, limoni, limone, fragole, mirtilli, lamponi, uva, melone, anguria, ananas, mango, pere, pera, pesche, albicocche, ciliegie, kiwi, mandarini, clementine, cachi, fichi, castagne, noci, mandorle, arachidi, pistacchi, frutta secca, coca cola, cocacola, pepsi, fanta, aranciata, chinotto, limonata, estath\xe9, teh freddo, succo, succhi, succo di frutta, succo d'arancia, acqua, acqua frizzante, acqua naturale, bottiglia d'acqua, bottigliette d'acqua, cassa d'acqua, casse d'acqua, energy drink, red bull, monster, tisana, tisane, bustine di teh, caff\xe8 macinato, caff\xe8 in grani, caff\xe8 in polvere, cialde, cialde del caff\xe8, capsule del caff\xe8, capsule, latte d'avena, latte di mandorla, latte di soia, cioccolato, cioccolata, tavoletta di cioccolato, cioccolatini, caramelle, gomme, gomme da masticare, chewing gum, patatine, sacchetto di patatine, popcorn, biscotti, grissini, taralli, cracker, crackers, fette biscottate, snack, merendine, focaccia, pizza surgelata, surgelati, piatti pronti, barrette, ghiaccio, brodo, dado, zuppa, minestrone, olive, tonno, scatolette di tonno, pangrattato, lievito, torta, torte, crostata, pandoro, panettone, torrone, colomba, uovo di pasqua, dolci, dolce\nfood =12: carne, manzo, macinato, carne macinata, bistecca, bistecche, fettine, pollo, petto di pollo, maiale, vitello, agnello, bacon, pancetta, guanciale, prosciutto, prosciutto crudo, prosciutto cotto, salame, salumi, affettati, mortadella, bresaola, speck, salsiccia, salsicce, wurstel, w\xfcrstel, tacchino, salmone, merluzzo, orata, branzino, pesce, gamberi, gamberetti, vongole, cozze, calamari, polpo, vino, vini, bottiglia di vino, bottiglie di vino, vino rosso, vino bianco, spumante, champagne, vodka, whisky, gin, rum, tequila, liquore, grappa, limoncello, alcolici, cassa di birra, confezione di birre, macelleria, macellaio, pescheria, pescivendolo, salumeria, salumiere, panificio, panetteria, forno, panettiere, fornaio, torta di compleanno, caseificio\ncare =8: shampoo, sciampo, balsamo, maschera per capelli, gel, bagnoschiuma, doccia schiuma, docciaschiuma, sapone, saponetta, sapone per le mani, dentifricio, spazzolino, spazzolini, filo interdentale, collutorio, deodorante, rasoio, rasoi, lamette, schiuma da barba, dopobarba, crema, crema idratante, crema mani, crema viso, crema solare, protezione solare, burrocacao, burro di cacao, cotton fioc, dischetti di cotone, cotone, assorbenti, assorbente, tamponi, fazzoletti, fazzolettini, salviette, salviettine, lacca, tinta, tinta per capelli, elastici per capelli, spazzola, pettine, pinzette, tagliaunghie, lima per unghie, preservativi, profilattici, gel igienizzante, amuchina, struccante, prodotti per l'igiene, bagno schiuma\ncare =22: trucco, trucchi, rossetto, mascara, fondotinta, correttore, smalto, smalto per unghie, profumo, colonia, cosmetici, siero viso, piastra per capelli, phon, asciugacapelli, arricciacapelli, spazzolino elettrico, profumeria, make up\nhair care =22: parrucchiere, parrucchiera, taglio di capelli, taglio capelli, taglio, tagliare i capelli, tagliato i capelli, piega, colpi di sole, meches, barbiere, barba, salone di bellezza, centro estetico, estetista\ncare =35: manicure, pedicure, unghie, ceretta, depilazione, laser, epilazione, pulizia del viso, massaggio, massaggi, spa, terme, sauna, solarium, lampada abbronzante, tatuaggio, tattoo, piercing, sopracciglia, ciglia\nclothes =32: camicia, camicie, maglietta, magliette, t shirt, t-shirt, maglia, maglie, polo, camicetta, top, maglione, maglioni, felpa, felpe, cardigan, giacca, giacche, jeans, pantaloni, pantalone, pantaloncini, bermuda, shorts, leggings, tuta, gonna, vestito, vestiti, abito, abiti, completo, cappotto, giubbotto, giubbino, piumino, impermeabile, k way, gilet, cravatta, cintura, sciarpa, guanti, cappello, cappellino, berretto, costume, costume da bagno, bikini, pigiama, pigiami, accappatoio, vestaglia, divisa, abbigliamento, vestiti invernali, costume di carnevale, smoking, canottiera, canotta\nkids clothes =25: vestiti per bambini, vestiti dei bambini, vestiti per il bambino, vestiti per la bambina, body per neonato, tutina, tutine, scarpine\nclothes =12: calzini, calze, intimo, biancheria intima, mutande, boxer, slip, reggiseno, collant, lavanderia, tintoria, sarta, sarto, sartoria, orlo dei pantaloni\nclothes jewelry =40: borsa, borse, borsetta, portafoglio nuovo, portamonete, occhiali da sole, ombrello, zaino, zainetto, marsupio\nshoes clothes =65: scarpe, scarpa, scarpe da ginnastica, scarpe da corsa, scarpe da calcio, sneakers, stivali, stivaletti, sandali, tacchi, ciabatte, infradito, pantofole, mocassini, negozio di scarpe, calzolaio, solette, lacci, scarponi, scarponcini\njewelry clothes gifts =70: orologio, collana, orecchini, bracciale, braccialetto, anello, anello di fidanzamento, fedi, gioiello, gioielli, gioielleria, orologeria, spilla\ntech =22: caricatore, caricabatterie, caricabatteria, carica batterie, cavo, cavetto, cavo usb, cavo hdmi, adattatore, power bank, powerbank, chiavetta, chiavetta usb, chiavetta internet, scheda di memoria, mouse, tappetino del mouse, cover, cover del telefono, custodia, custodia del telefono, pellicola, vetro temperato, prolunga, ciabatta elettrica, presa multipla, pile, batterie, cartucce, cartuccia, cartucce della stampante, inchiostro, toner, router, modem, webcam\ntech =90: cuffie, cuffiette, auricolari, airpods, tastiera, cassa bluetooth, casse, altoparlante, altoparlanti, hard disk, disco esterno, ssd, monitor, stampante, scanner, smartwatch, orologio intelligente, kindle, alexa, proiettore, soundbar, telecomando, scheda video, drone, cambio schermo, schermo del telefono, riparazione del telefono, riparazione del cellulare, riparazione del computer, aggiustare il telefono\ntech =650: portatile, computer, computer portatile, laptop, pc, pc portatile, macbook, imac, tablet, ipad, iphone, telefono nuovo, cellulare nuovo, smartphone, televisione, televisore, tv, tele, smart tv, macchina fotografica, fotocamera\ntech gaming =45: controller, joystick, joypad, mouse da gaming\ngaming fun tech =350: playstation, play, xbox, nintendo switch, nintendo, console, steam deck\ngaming fun =35: videogioco, videogiochi, gioco per la play, gioco della play, steam, skin, dlc, v bucks\nmusic fun tech =30: corde per chitarra, corde della chitarra, vinile, vinili, cd, spartiti, spartito, plettri, bacchette da batteria\nmusic fun hobby =250: chitarra, pianoforte, tastiera musicale, ukulele, violino, basso, microfono, amplificatore\nmusic kids school fun =40: lezione di chitarra, lezioni di chitarra, lezioni di piano, lezioni di pianoforte, lezioni di musica, lezioni di canto, corso di musica\noffice school =8: penna, penne biro, biro, matita, matite, quaderno, quaderni, blocco note, bloc notes, carta per stampante, risma di carta, risma, buste, graffette, pinzatrice, cartellina, raccoglitore, raccoglitori, evidenziatore, evidenziatori, pennarello, pennarelli, gomma da cancellare, righello, post it, calcolatrice, agenda, calendario, cartoleria, cancelleria, materiale per ufficio, colla, scotch, nastro adesivo, fotocopie, fotocopia, copie, stampe, stampare, copisteria\nschool office =40: materiale scolastico, libri di testo, libri di scuola, libri scolastici, ripetizioni, lezioni private, lezione privata, lezioni di inglese, corso, corso di inglese, corso online, corso di lingua, workshop, seminario, gita, gita scolastica, mensa scolastica, mensa della scuola, buoni mensa, udemy, esame, tassa d'esame, diario scolastico\nschool =600: retta, retta scolastica, retta universitaria, tasse universitarie, iscrizione all'universit\xe0, universit\xe0, master, scuola, rata dell'universit\xe0\nbooks fun school =16: libro, libri, romanzo, fumetto, fumetti, manga, ebook, audiolibro, libreria del centro, libreria\nbooks fun subs =3: rivista, riviste, giornale, giornali, quotidiano, edicola, giornalaio\nhome care =6: carta igienica, carta da cucina, carta casa, scottex, rotolo di carta, tovaglioli, tovagliolini, detersivo, detersivi, detersivo per i piatti, detersivo per la lavatrice, pastiglie per la lavastoviglie, pastiglie lavastoviglie, sale per lavastoviglie, ammorbidente, candeggina, ammoniaca, prodotti per la pulizia, prodotti per pulire, sgrassatore, lavapavimenti, lavavetri, spugne, spugna, spugnette, strofinacci, panni, sacchi della spazzatura, sacchetti della spazzatura, sacchi immondizia, alluminio, carta stagnola, pellicola trasparente, carta forno, sacchetti freezer, scopa, mocio, secchio, paletta, guanti di gomma, deodorante per ambienti, insetticida, zampirone, lampadina, lampadine, fiammiferi, accendigas, anticalcare, disgorgante, smacchiatore, stendino, mollette, grucce, asse da stiro, bidone, pattumiera, cose per la casa, roba per la casa, casalinghi, pulizie, pulizia\nhome clothes =8: lavatrice a gettoni, lavanderia a gettoni, lavanderia self service, bucato\nkitchen home furniture =22: padella, padelle, pentola, pentole, pentolino, casseruola, teglia, piatto, piatti, ciotola, ciotole, tazza, tazze, tazzina, tazzine, bicchiere, bicchieri, calici di cristallo, posate, forchette, cucchiai, cucchiaini, coltello, coltelli, cavatappi, apriscatole, apribottiglie, contenitori, contenitore, tupperware, stoviglie, presine, bilancia da cucina, caraffa filtrante, filtri per l'acqua, pelapatate, grattugia, scolapasta, colino, borraccia, moka, tovaglia, grembiule\nkitchen home tech =60: tostapane, bollitore, frullatore, mixer, minipimer, macchina del caff\xe8, macchinetta del caff\xe8, microonde, forno a microonde, friggitrice ad aria, air fryer, robot da cucina, bimby, planetaria, pentola a pressione, sbattitore, spremiagrumi\nhome tech furniture =300: aspirapolvere, folletto, roomba, lavatrice, asciugatrice, frigorifero, frigo, congelatore, freezer, lavastoviglie, forno nuovo, piano cottura, fornelli, ferro da stiro, ventilatore, stufa, stufetta, termosifone, condizionatore, climatizzatore, deumidificatore, umidificatore, macchina da cucire, elettrodomestico, elettrodomestici\nhome housing =45: colf, donna delle pulizie, signora delle pulizie, impresa di pulizie, badante, domestica\ndecor furniture home =30: candela, candele, vaso, vasi, cornice, cornici, poster, quadro, quadri, specchio, tappeto, tappeti, tende, tenda, veneziane, tapparelle, cuscino, cuscini, guanciali, coperta, coperte, plaid, piumone, copripiumino, lenzuola, lenzuolo, federa, federe, asciugamano, asciugamani, tappetino, tappetino da bagno, zerbino, tenda della doccia, tovagliette, lampada, lampade, lampadario, luci di natale, lucine, sveglia, scatole, scatola, cesto, cesta, decorazioni, addobbi, addobbi di natale, albero di natale, palline di natale, presepe, carta da parati, appendiabiti\nfurniture =230: divano, divani, poltrona, poltrone, sedia, sedie, tavolo, tavolino, scrivania, sedia da ufficio, libreria nuova, scaffale, scaffali, mensola, mensole, armadio, cassettiera, com\xf2, credenza, comodino, comodini, letto, rete del letto, materasso, materassi, topper, sgabello, sgabelli, mobile, mobili, mobile tv, mobiletto, culla\ntools home =18: cacciavite, viti, vite, bulloni, chiodi, martello, punte del trapano, chiave inglese, pinza, pinze, sega, metro a nastro, scala, cassetta degli attrezzi, carta vetrata, vernice, pennello, pennelli, rullo, pittura, pittura per le pareti, stucco, silicone, colla forte, attak, nastro isolante, legno, assi di legno, piastrelle, rubinetto, soffione, cerniere, tasselli, lucchetto, serratura, copia delle chiavi, duplicato chiavi, duplicato delle chiavi, chiavi, interruttore, presa, ferramenta, bricolage, attrezzi, attrezzo, materiale edile\ntools home housing =110: trapano, avvitatore, tuttofare, idraulico, elettricista, fabbro, imbianchino, falegname, muratore, riparazione, riparazioni, ristrutturazione, tecnico della caldaia, revisione della caldaia, manutenzione della caldaia, manutenzione caldaia, caldaia, spurgo\ngarden home =16: pianta, piante, semi, terriccio, terra per i vasi, concime, fertilizzante, vaso per piante, annaffiatoio, tubo dell'acqua, pala, rastrello, cesoie, vivaio, garden center, giardinaggio, giardino, carbone, carbonella, basilico\ngarden home furniture =180: tagliaerba, tosaerba, barbecue, griglia, mobili da giardino, ombrellone da giardino, giardiniere, piscina gonfiabile\ncrafts hobby fun =13: lana, gomitoli, gomitolo, stoffa, stoffe, tessuto, tessuti, filo, fili, aghi, perline, tela, tele, acquerelli, acrilici, colori, pastelli, tempere, matite colorate, pennelli da pittura, adesivi, glitter, plastilina, das, argilla, merceria, cucito\nhobby fun =35: modellino, modellini, miniature, warhammer, carte pokemon, carte pok\xe9mon, bustine pokemon, figurine, pacchetti di figurine, telescopio, corso di ceramica, corso di ballo, lezioni di ballo, lezione di ballo, corso di cucina, corso di pittura, ceramica\nfun =12: cinema, film, biglietto del cinema, biglietti del cinema, biglietti cinema, biglietto cinema, teatro, biglietti del teatro, biglietto del teatro, museo, musei, biglietto del museo, mostra, mostre, galleria d'arte, zoo, acquario, luna park, parco divertimenti, parco acquatico, giostre, circo, bowling, minigolf, escape room, karaoke, bingo, sala giochi, biliardo, pattinaggio, pista di pattinaggio, go kart, kart, spettacolo comico, visita guidata, audioguida, gita in barca, giro in barca, lotteria, biglietto della lotteria, gratta e vinci, grattino, grattini, superenalotto, lotto, schedina, scommessa, scommesse, totocalcio, casin\xf2, gioco da tavolo, giochi da tavolo, gioco di societ\xe0, giochi di societ\xe0, puzzle, carte da gioco, mazzo di carte, gioco, giochi, svago\nfun party =45: concerto, concerti, biglietti del concerto, biglietto del concerto, biglietti per il concerto, festival, spettacolo, opera, balletto, musical, biglietti, discoteca, ingresso in discoteca, disco, serata, serata fuori, festa, partita, partita di calcio, biglietti della partita, biglietto della partita, stadio, guardaroba, ingresso\nparty fun home =18: palloncini, decorazioni per la festa, fuochi d'artificio, petardi, botti, piatti di carta, bicchieri di plastica, festa di compleanno, coriandoli, stelle filanti\nsport fun =35: palestra, quota della palestra, abbonamento palestra, abbonamento in palestra, abbonamento della palestra, abbonamento alla palestra, yoga, lezione di yoga, lezioni di yoga, corso di yoga, pilates, lezione di pilates, spinning, crossfit, personal trainer, allenatore, nuoto, corso di nuoto, lezioni di nuoto, piscina, arrampicata, bouldering, ping pong, tennis, campo da tennis, lezioni di tennis, padel, campo da padel, campo di padel, lezione di padel, badminton, squash, golf, calcio, calcetto, campo da calcetto, scuola calcio, pallavolo, basket, arti marziali, karate, judo, boxe, danza, scuola di danza, equitazione, lezione di equitazione, sci, skipass, ski pass, noleggio sci, snowboard, surf, gara, iscrizione alla gara, maratona, mezza maratona, pettorale, certificato medico sportivo\nsport fun =28: pallone, palla, palline, palline da tennis, palline da padel, racchetta, manubri, pesi, tappetino yoga, tappetino da yoga, corda per saltare, occhialini, cuffia da piscina, proteine, creatina, integratori sportivi, borsa da palestra, borsone, skateboard, monopattino a spinta, pattini, scarponi da sci, tapis roulant, cyclette, maglia da calcio\noutdoor sport travel fun =45: tenda da campeggio, sacco a pelo, fornelletto, torcia, frigo portatile, campeggio, canna da pesca, esche, licenza di pesca, kayak, canoa, bastoncini da trekking, rifugio\nbike transit sport car =28: bici, bicicletta, biciclette, riparazione della bici, riparazione bici, camera d'aria, lucchetto della bici, casco, casco da bici, luci della bici, pompa della bici, ruota della bici, catena della bici, monopattino, monopattino elettrico, ciclofficina\nfuel car transit =50: benzina, gasolio, diesel, carburante, benzinaio, distributore, stazione di servizio, rifornimento, fare benzina, fatto benzina, messo benzina, messo la benzina, pieno, fatto il pieno, fare il pieno, metano, gpl, pieno di benzina, pieno di metano, pieno di gpl, pieno di gasolio, pieno di diesel, verde\nfuel car transit =15: ricarica dell'auto, ricarica auto, ricarica della macchina, ricaricare la macchina, ricaricato la macchina, ricaricato l'auto, colonnina, colonnina di ricarica\nparking car fuel transit =4: parcheggio, parcheggi, parcheggiare, parcheggiato, parchimetro, strisce blu, grattino del parcheggio, garage, autorimessa, sosta, ticket del parcheggio\ncar fuel transit =9: autolavaggio, lavaggio auto, lavaggio della macchina, lavaggio dell'auto, lavaggio macchina, lavare la macchina, lavato la macchina, lavare l'auto, pedaggio, pedaggi, casello, autostrada, liquido lavavetri, arbre magique, area c, ztl\ncar fuel transit =180: auto, macchina, automobile, meccanico, carrozziere, carrozzeria, gommista, elettrauto, officina, riparazione della macchina, riparazione dell'auto, riparazione auto, tagliando, tagliando auto, tagliando della macchina, revisione, revisione auto, revisione della macchina, revisione dell'auto, cambio olio, cambio gomme, gomme, gomme della macchina, gomme dell'auto, gomme auto, ruote della macchina, gomme invernali, pneumatici, pneumatico, ruote, ruota, freni, pastiglie dei freni, parabrezza, tergicristalli, batteria della macchina, batteria dell'auto, batteria auto, olio motore, ricambi, rata della macchina, rata dell'auto, rata auto, bollo, bollo auto, bollo della macchina, bollo dell'auto, scuola guida, autoscuola, lezione di guida, lezioni di guida, guida, patente, rinnovo patente, rinnovo della patente, carro attrezzi, moto, motorino, scooter, vespa, revisione della moto, casco della moto, casco da moto\ncar fuel transit gov =70: multa, multe, multa per divieto di sosta, multa per eccesso di velocit\xe0\ninsurance car housing =70: assicurazione auto, assicurazione della macchina, assicurazione dell'auto, assicurazione macchina, assicurazione della moto, assicurazione moto, rc auto, assicurazione del motorino, assicurazione dello scooter\ntransit =6: autobus, scuolabus, bus, corriera, pullman, biglietto dell'autobus, biglietto autobus, biglietto del bus, biglietti dell'autobus, biglietto del pullman, metro, metropolitana, biglietto della metro, biglietti della metro, biglietto metro, tram, filobus, biglietto del tram, carnet, carnet di biglietti, abbonamento mezzi, abbonamento dei mezzi, abbonamento ai mezzi, abbonamento autobus, abbonamento dell'autobus, abbonamento metro, abbonamento della metro, abbonamento mensile dei mezzi, mezzi, mezzi pubblici, biglietto, vaporetto, funicolare, car sharing, bike sharing\ntransit =30: treno, treni, biglietto del treno, biglietti del treno, biglietto treno, biglietti treno, regionale, intercity, abbonamento treno, abbonamento del treno, traghetto, biglietto del traghetto, aliscafo\ntransit =12: taxi, corsa in taxi, corsa del taxi, navetta, ncc, passaggio\ntravel transit fun =180: volo, voli, aereo, biglietto aereo, biglietti aerei, biglietto dell'aereo, biglietti dell'aereo, hotel, albergo, alberghi, notte in hotel, notte in albergo, ostello, bed and breakfast, b&b, casa vacanze, casa al mare, appartamento vacanze, viaggio, viaggi, vacanza, vacanze, ferie, weekend fuori, gita fuori porta, crociera, alloggio, pernottamento, villaggio, resort, noleggio auto, noleggio macchina, autonoleggio, macchina a noleggio, assicurazione viaggio, settimana bianca\ntravel transit fun =35: valigia, valigie, trolley, bagaglio, bagagli, bagaglio in stiva, adattatore da viaggio, visto, fototessera, fototessere, tassa di soggiorno, souvenir, calamita, deposito bagagli, cartolina, cartoline\ntravel fun =25: ombrellone, ombrellone e lettini, lettino, lettini, stabilimento balneare, stabilimento, bagno al mare, spiaggia, lido\nkids care =18: pannolini, pannolino, salviette per neonati, omogeneizzati, omogeneizzato, latte in polvere, latte artificiale, ciuccio, ciucci, biberon, cose per il bambino, cose per la bambina, cose per i bambini, cose per il neonato, bavaglino, bavaglini, neonato, bimbo, bimba, bambini\nkids =150: passeggino, carrozzina, seggiolino, seggiolino auto, seggiolone, baby monitor, asilo, asilo nido, nido, scuola materna, baby sitter, babysitter, tata, mantenimento, assegno di mantenimento, centro estivo, campo estivo, grest, doposcuola, ludoteca, retta dell'asilo\nkids fun =9: gonfiabili, giostra, gonfiabile\nkids gifts =10: paghetta, paghetta dei bambini, topolino dei denti\ntoys kids fun gifts =22: giocattolo, giocattoli, lego, bambola, bambole, barbie, peluche, pupazzo, pupazzi, playmobil, macchinina, macchinine, aquilone, bolle di sapone, negozio di giocattoli\npets =25: cibo per il cane, cibo per cani, cibo del cane, cibo per il gatto, cibo per gatti, cibo del gatto, crocchette, crocchette per il cane, crocchette del cane, crocchette per il gatto, crocchette del gatto, scatolette per il gatto, scatolette del gatto, mangime, mangime per i pesci, mangime per pesci, mangime dei pesci, cibo per pesci, cibo per i pesci, cibo dei pesci, pesce rosso, pesci rossi, pesciolino rosso, pesciolini, piante per l'acquario, piante d'acquario, filtro dell'acquario, filtro per l'acquario, pompa dell'acquario, mangime per uccelli, lettiera, sabbia per il gatto, sabbia del gatto, sabbietta, snack per il cane, biscotti per il cane, guinzaglio, collare, collare del cane, pettorina, gioco per il cane, gioco per il gatto, sacchetti per il cane, cuccia, cuccia del cane, tiragraffi, negozio di animali, fieno, antiparassitario, antipulci, boccia dei pesci, cane, cagnolino, cani, gatto, gatti, gattino, gatta, cucciolo, criceto, coniglio, cavallo, mangime del cavallo, maniscalco, ferri di cavallo, gabbia, acquario dei pesci\npets health =70: veterinario, veterinaria, vaccino del cane, vaccini del cane, vaccino del gatto, toelettatura, toelettatore, dog sitter, pensione per cani, pensione del cane, addestratore, assicurazione del cane\nhealth care =12: medicina, medicine, medicinali, medicinale, farmaco, farmaci, ricetta, ticket sanitario, ticket, antidolorifico, antidolorifici, aspirina, aspirine, ibuprofene, paracetamolo, tachipirina, moment, oki, sciroppo, sciroppo per la tosse, spray nasale, collirio, cerotti, bende, garze, vitamine, vitamina, integratori, integratore, antibiotico, antibiotici, termometro, antistaminico, pastiglie, pastiglie per la gola, pillola, pillole, farmacia, parafarmacia, pronto soccorso kit, test di gravidanza, test covid, liquido per lenti a contatto, pomata, tappi per le orecchie, inalatore, magnesio, mascherine, fermenti lattici, omeopatia\nhealth =65: medico, medici, dottore, dottoressa, visita, visita medica, visita specialistica, visita dal dottore, ospedale, clinica, dentista, dentisti, pulizia dei denti, igiene dentale, otturazione, devitalizzazione, corona dentale, apparecchio, apparecchio dei denti, ortodontista, impianto, terapia, terapista, psicologo, psicologa, psicoterapeuta, psichiatra, fisioterapia, fisioterapista, fisio, osteopata, dermatologo, dermatologa, ottico, oculista, visita oculistica, visita dermatologica, visita ginecologica, lenti a contatto, lentine, radiografia, lastra, risonanza, ecografia, esami del sangue, esame del sangue, analisi, analisi del sangue, vaccino, vaccini, operazione, intervento, pronto soccorso, ambulanza, ginecologo, ginecologa, pediatra, podologo, agopuntura, apparecchio acustico, stampelle, ortopedico, cardiologo, nutrizionista, dietologo, logopedista\nhealth =160: occhiali, occhiali nuovi, occhiali da vista, montatura\nsubs =12: abbonamento, abbonamenti, abbonamento mensile, streaming, vpn, cloud, spazio cloud, abbonamento al giornale, patreon, hosting, dominio, antivirus, pay tv, quota associativa\nphone subs housing =18: bolletta del telefono, bolletta del cellulare, tariffa del telefono, contratto del telefono, contratto telefonico, sim, scheda sim, ricarica, ricarica telefonica, ricarica del telefono, ricarica telefono, ricarica del cellulare, ricarica cellulare, ricaricare il telefono, ricaricato il telefono, ricaricato il cellulare, credito telefonico, giga, telefono, cellulare, telefonino\nsubs housing tech =40: internet, bolletta internet, bolletta di internet, wifi, wi-fi, fibra, adsl, telefono fisso, linea fissa, canone rai\nhousing =800: affitto, affitto di casa, affitto della casa, affitto dell'appartamento, canone d'affitto, pigione, mutuo, rata del mutuo, casa, appartamento, stanza, affitto della stanza, caparra, cauzione, acconto casa\npower housing =70: luce, bolletta della luce, bolletta luce, elettricit\xe0, bolletta dell'elettricit\xe0, corrente, bolletta della corrente, gas, bolletta del gas, bolletta gas, bombola, bombola del gas, riscaldamento, spese di riscaldamento, luce e gas, bolletta luce e gas, legna, pellet, sacchi di pellet\nhousing =45: acqua di casa, bolletta dell'acqua, bolletta acqua, condominio, spese condominiali, spese di condominio, spese del condominio, rata del condominio, quota condominiale, tari, tassa sui rifiuti, tassa rifiuti, rifiuti, imu, trasloco, camion per il trasloco, cantina, box, allarme, antifurto, bolletta, bollette, fattura, fatture, utenze\ninsurance housing =60: assicurazione, assicurazioni, polizza, polizza casa, assicurazione della casa, assicurazione sulla casa, assicurazione casa, assicurazione sulla vita, polizza vita\ninsurance health =60: assicurazione sanitaria, assicurazione medica, polizza sanitaria, assicurazione dentistica\ngifts =30: regalo, regali, regalino, regalini, pensierino, pensiero, regalo di compleanno, regalo di natale, regali di natale, regalo di nozze, matrimonio, lista nozze, buono regalo, carta regalo, gift card, bomboniere, bomboniera, busta per il matrimonio, colletta, befana, regalo per la festa della mamma, battesimo, comunione, cresima, laurea\ngifts home =22: fiori, mazzo di fiori, mazzo di rose, rose, tulipani, orchidea, fiorista, fioraio, mimosa, mimose, stella di natale\ngifts =4: biglietto di auguri, biglietto d'auguri, biglietto di compleanno, biglietti di natale, carta da regalo, carta regalo da pacchi, sacchetto regalo\ngifts gov =20: donazione, donazioni, offerta, offerta in chiesa, elemosina, beneficenza, chiesa, raccolta fondi, senzatetto, crowdfunding\nsmoke food fun =6: tabacco, sigarette, sigaretta, pacchetto di sigarette, pacco di sigarette, stecca di sigarette, tabacchi, tabaccaio, tabaccheria, cartine, filtri, filtrini, tabacco da rollare, accendino, accendini, sigaretta elettronica, svapo, liquido per sigaretta elettronica, sigaro, sigari, shisha, narghil\xe8, cannabis, heets, terea, iqos\npost office home =7: francobollo, francobolli, spedizione, spedizioni, spese di spedizione, pacco, pacchi, corriere, posta, raccomandata, raccomandate, ufficio postale, bollettino, bollettini, bollettino postale\ngov housing =50: tasse, tassa, imposte, imposta, dichiarazione dei redditi, irpef, iva, f24, caf, patronato, modello 730, commercialista, avvocato, avvocata, notaio, passaporto, rinnovo passaporto, rinnovo del passaporto, carta d'identit\xe0, carta di identit\xe0, spid, certificato, certificato di nascita, marca da bollo, marche da bollo, commissione, commissioni, commissione della banca, commissioni bancarie, spese bancarie, spese del conto, canone del conto, interessi, contributi, inps, sindacato, permesso di soggiorno, anagrafe, comune\nsavings =100: etf, pac, fondo, fondi, fondo d'investimento, fondo pensione, azioni, cripto, criptovalute, bitcoin, buoni fruttiferi, btp, investimento\nincome =1800: stipendio, salario, busta paga, tredicesima, quattordicesima, paga, pensione, mensilit\xe0, liquidazione, tfr\nincome =250: bonus, premio produzione, premio di produzione, lavoretto, lavoretto extra, disoccupazione, naspi, assegno unico, reddito di cittadinanza, sussidio, borsa di studio, dividendo, dividendi, cedola, cedole, straordinari, diritti d'autore, provvigione, provvigioni, rimborso 730, rimborso spese\n"),u=A.d85("food =38: esselunga, coop, la coop, ipercoop, conad, conad city, spazio conad, carrefour, carrefour express, carrefour market, lidl, eurospin, md, md discount, aldi, penny, penny market, pam, pam local, panorama, despar, eurospar, interspar, crai, sigma, tigros, iper, bennet, famila, il gigante, unes, u2, viaggiator goloso, todis, tuod\xec, sisa, simply, auchan, naturas\xec, natura s\xec, eataly, cortilia, everli, prix, in's, in's mercato, dpi\xf9, a&o, migross, basko, ekom, dec\xf2, dok, metro cash and carry, elite supermercati, supermercati tigre, spak, rossetto, al\xec supermercati, al\xec, mercat\xf2, borello, gulliver, sole 365, sole365, ard discount, ard, spar, migros, coop svizzera, denner, volg, manor food\nfood home clothes =70: coin, la rinascente, rinascente, upim, oviesse, manor, globus\neat =6: starbucks, 12oz, venchi, grom, cioccolatitaliani, la romana, amorino, illy, lavazza, bar centrale, autogrill, chef express\neat =13: mcdonald's, mcdonalds, mc donald's, mc donalds, mcdonald, mcdrive, mc drive, mc, burger king, kfc, domino's, dominos, old wild west, roadhouse, roadhouse grill, rossopomodoro, spizzico, la piadineria, spontini, poke house, i love poke, alice pizza, wiener haus, wienerhaus, lowengrube, l\xf6wengrube, doppio malto, signorvino, miscusi, pescaria, billy tacos, five_guys, subway, america graffiti, calavera, flower burger, panino giusto, that's vapore, obic\xe0, eccellenze campane, sorbillo, temakinho, zushi, daruma, rom'antica, ciao ristorante, fratelli la bufala, burgez, pie, pizzium, popeyes\neat =22: glovo, just eat, justeat, uber eats, ubereats, deliveroo, too good to go, foodora, foodracers, alfonsino\ncare =18: tigot\xe0, acqua e sapone, acqua & sapone, sephora, douglas, kiko, kiko milano, lush, bottega verde, l'erbolario, erbolario, yves rocher, pinalli, marionnaud, limoni_shop, caddy's, caddys, la gardenia, rituals, the body shop, body shop, wycon, nyx, dm, risparmio casa, saponi e profumi, equivalenza, rossmann, na\xefma, naima\nhair care =25: jean louis david, toni & guy, tony & guy\nclothes =45: zara, h&m, hm, ovs, benetton, united colors, terranova, calliope, primark, piazza italia, intimissimi, calzedonia, tezenis, yamamay, stradivarius, bershka, pull and bear, pull & bear, pull bear, mango_shop, alcott, subdued, conbipel, original marines, shein, zalando, vinted, uniqlo, massimo dutti, kiabi, gutteridge, tally weijl, liu jo, liujo, pinko, twinset, twin set, guess, gucci, prada, max mara, sisley, stefanel, harmont & blaine, levi's, levis, c&a, asos, tommy hilfiger, lacoste, calvin klein, ck, diesel store, carpisa, desigual, brandy melville, lovable, goldenpoint, golden point, camicissima, nara camicie, pepco, new yorker, bata abbigliamento, privalia, kasper\nshoes clothes =65: geox, pittarosso, pittarello, scarpe & scarpe, scarpe e scarpe, foot locker, footlocker, bata, deichmann, aw lab, awlab, primadonna, birkenstock, dr martens, vans, converse, crocs, snipes, nero giardini, superga, camper, clarks\njewelry clothes gifts =60: pandora, swarovski, stroili, stroili oro, bluespirit, blue spirit, morellato, brosway, trollbeads, bulgari\nsport clothes fun =50: nike, adidas, puma, decathlon, decatlon, cisalfa, cisalfa sport, maxi sport, df sport, sportler, sport specialist, game 7 athletics, intersport, new balance, asics, under armour, the north face, north face, salomon\ntech =90: mediaworld, media world, media market, mediamarkt, unieuro, euronics, trony, comet, expert elettronica, apple store, apple, samsung, xiaomi, huawei, back market, eprice, monclick, swappie, refurbed, r store, juice, wegil, galimberti\ngaming fun tech =45: gamestop, game stop, playstation store, playstation plus, ps plus, xbox game pass, game pass, nintendo online, nintendo eshop, epic games, gamelife\nhome furniture =30: zara home, h&m home, maisons du monde, kasanova, casa_shop, tiger, flying tiger, thun, coincasa, coin casa, lagostina, bialetti, croff, l'isola che non c'\xe8, happy casa, sorelle ramonda\nhome food =8: action, tedi, negozio dei cinesi, dai cinesi, cinesi, bazar, tutto a un euro, maury's, maurys\nfurniture home =80: ikea, mondo convenienza, conforama, poltronesof\xe0, poltrone e sof\xe0, chateau d'ax, jysk, divani & divani, divani e divani, mercatone uno, westwing, lovethesign, eminflex, emma materassi, calligaris, natuzzi\ntools home garden =40: leroy merlin, leroy, brico, bricocenter, brico center, brico io, bricoio, bricoman, tecnomat, obi, bricofer, brico ok, bauhaus, self italia, w\xfcrth\ngarden home =25: viridea, floricoltura\ncrafts hobby fun =18: tiger creativo, opitec, hobbyland, fai da te creativo, legami\nbooks fun school =18: feltrinelli, la feltrinelli, mondadori, mondadori store, ibs, libraccio, giunti, giunti al punto, libreria universitaria, ubik, amazon kindle, buffetti\nfuel car transit =48: eni, eni station, agip, q8, ip, ip matic, tamoil, esso, shell, api, totalerg, total erg, erg, repsol, enercoop, retitalia, costantin, beyfin, enel x, be charge, becharge, tesla supercharger, ionity, free to x, neogasauto, avia, bp\ncar =60: norauto, midas, euromaster, driver center, feu vert, autodoc, carglass, aci, bosch car service, first stop, motorizzazione\ncar transit fuel =15: telepass, unipolmove, autostrade, autostrade per l'italia, easypark, easy park, mycicero, moneygo, saba, apcoa, quick no problem\ntransit =12: uber, freenow, free now, it taxi, ittaxi, bolt, trenitalia, italo, frecciarossa, frecciabianca, frecciargento, trenord, atm, atac, gtt, anm, actv, amat, tper, tplinea, at bus, flixbus, itabus, marino bus, marinobus, blablacar, bla bla car, lime, dott, bird, ridemovi, enjoy, share now, sharenow, zity, cooltra, leonardo express, malpensa express, circumvesuviana, sbb, ffs, moovit\ntravel transit fun =160: airbnb, booking, booking.com, ryanair, ita airways, ita, easyjet, wizz air, wizzair, volotea, vueling, alitalia, neos, aeroitalia, lufthansa, air france, tirrenia, moby, grimaldi, grimaldi lines, gnv, toremar, corsica ferries, costa crociere, msc crociere, msc, alpitour, veratour, valtur, eden viaggi, expedia, trivago, edreams, volagratis, lastminute, hostelworld, skyscanner, nh hotel, nh, ibis, hertz, europcar, sixt, avis, maggiore, budget noleggio, locauto, leasys, b&b hotel, best western\nkids clothes =30: pr\xe9natal, prenatal, chicco, io bimbo, iobimbo, bimbo store, bimbostore, brums, mayoral, okaidi, idex\xe8\ntoys kids fun gifts =28: toys center, toys, citt\xe0 del sole, la citt\xe0 del sole, imaginarium, rocco giocattoli, lego store, disney store, toysuper\npets =35: arcaplanet, maxi zoo, maxizoo, l'isola dei tesori, isola dei tesori, zooplus, robinson pet shop, pet store conad, fortesan, giulius, giulius pet shop, demas\nhealth =45: salmoiraghi, salmoiraghi e vigan\xf2, grandvision, grand vision, nau, avanzi, vision ottica, ottica avanzi, fielmann, amplifon, vitaldent, dentalpro, dental pro, santagostino, centro medico santagostino, humanitas, synlab, bianalisi, lloyds farmacia, lafarmacia, miodottore, serenis, unobravo, efarma, amicafarmacia, redcare, farma\xe8, holland & barrett\nsubs fun =13: netflix, spotify, spotify family, canone dazn, abbonamento dazn, disney plus, disney+, disney, amazon prime, prime video, prime, dazn, infinity, mediaset infinity, now_tv, now tv, sky, sky go, nowtv, timvision, tim vision, raiplay, apple music, apple tv, apple one, icloud, google one, google drive, dropbox, youtube premium, youtube music, youtube, crunchyroll, paramount plus, paramount+, discovery plus, discovery+, eurosport, audible, storytel, kindle unlimited, tidal, deezer, twitch, adobe, photoshop, canva, chatgpt, chat gpt, claude, notion, tinder, bumble, duolingo, strava, linkedin, linkedin premium, corriere della sera, la repubblica, repubblica, gazzetta dello sport, il sole 24 ore, il post, il fatto quotidiano, hbo, hbo max, max_tv, aruba, babbel, playstation network\nsport fun =32: mcfit, mc fit, virgin active, fitactive, fit active, anytime fitness, 20 hours, 24hours fitness, getfit, get fit, fitprime, gympass, wellhub, urban sports, technogym, orangetheory, california academy, aspria, sportcity, tonic, playtomic\nphone subs housing =30: tim, vodafone, wind, windtre, wind tre, wind 3, iliad, ho mobile, ho_mobile, kena, kena mobile, fastweb, postemobile, poste mobile, coopvoce, coop voce, very mobile, very_mobile, spusu, tiscali, lycamobile, eolo, linkem, sky wifi, sunrise, swisscom, 1mobile, digi, rabona mobile\npower housing =70: enel, enel energia, servizio elettrico nazionale, eni luce, eni gas e luce, plenitude, eni plenitude, a2a, a2a energia, hera, iren, edison, acea, sorgenia, illumia, octopus energy, octopus, italgas, nen, e.on, eon, engie, wekiwi, pulsee, dolomiti energia, estra, alperia, argos energia, agsm, edison energia, axpo\nhousing =45: acquedotto, smat, abbanoa, acquedotto pugliese, publiacqua, gruppo cap, verisure, sector alarm, immobiliare.it, idealista, amsa, multiutility\ninsurance car housing =60: unipolsai, unipol, generali, allianz, axa, zurich, genertel, linear assicurazioni, conte assicurazioni, prima assicurazioni, prima.it, verti, reale mutua, cattolica assicurazioni, cattolica, sara assicurazioni, quixa, direct line, genialloyd, zuritel, helvetia, vittoria assicurazioni, groupama, facile.it, facile it, segugio, bene assicurazioni, la mobiliare\ninsurance health =60: unisalute, rbm salute, metlife, fasi, fondo est, metasalute, previmedical\npost office home =8: poste, poste italiane, brt, bartolini, sda, gls, dhl, ups, fedex, inpost, tnt, mail boxes etc, nexive, packlink, la posta\ngifts gov =20: unicef, croce rossa, emergency, airc, telethon, caritas, save the children, greenpeace, wwf, medici senza frontiere, lega del filo d'oro, amnesty, amnesty international, actionaid, ail, banco alimentare, enpa, gofundme, wikipedia, fai_fondo, legambiente\ngifts =25: interflora, etsy, smartbox, wonderbox, faxiflora, boscolo gift\nfun =12: uci cinemas, uci, the space, the space cinema, cinelandia, anteo, notorious cinemas, gardaland, mirabilandia, leolandia, zoomarine, cinecitt\xe0 world, italia in miniatura, aquafan, caneva, movieland, etnaland, acquario di genova, uffizi, colosseo, musei vaticani, pinacoteca di brera, ticketone, ticketmaster, vivaticket, snai, sisal, lottomatica, eurobet, goldbet, bet365, planetwin, tiqets, getyourguide, san siro, la scala\nsavings =100: moneyfarm, trade republic, degiro, etoro, coinbase, binance, scalable, scalable capital, directa, gimme5, young platform, trading_212, euclidea, tinaba\n? =30: amazon, ebay, subito, subito.it, wallapop, aliexpress, ali express, temu, wish, groupon, klarna, scalapay, mercatino, mercatino dell'usato, centro commerciale, outlet, acquisto online, acquisti, acquisto, compere, shopping, cose, cosette, cosa, varie, vari, cavolate, sciocchezze, sfizio, sfizi, roba\n"),t=B.b("(?<![a-z])(?:l|d|dell|all|nell|un)'",!0,!1),s=F.dz("di del dello della dei degli delle il lo la i gli le un uno una a al allo alla ai agli alle da dal dallo dalla dai dagli dalle per mio mia miei mie\n"),r=F.dz("ristorante trattoria osteria pizzeria bar pub birreria bistrot mensa giapponese cinese messicano indiano tailandese greco agriturismo braceria chiosco tavola\n"),q=F.dz("abbonamento biglietto biglietti ingresso app bolletta fattura gioco giochi lezione corso pacco ordine quota tariffa rata spesa pranzo cena colazione vestiti cose pagamento ricarica\n"),p=F.dz("viaggio vacanza vacanze ferie macchina auto bar mercato ingresso biglietto biglietti bambini bimbo bimba neonato cane gatto casa gioco giochi telefono cellulare tavolo giardino scala copie cavallo corso lezione cose cosa acquisti pranzo cena cene mangiare mangiato serata festa pacco pacchi piatto piatti taglio bolletta fattura crema scuola universit\xe0 matrimonio compleanno guida disco play basso assicurazione apple carta pulizia pulizie acqua posta verde box prima mare spiaggia ospedale comune chiesa offerta stadio dolce computer scatole scatola visita visto passaggio colori verdure ricarica centro mercatino pensione gara luce subito\n"),o=B.b("^(?:i miei )?(?:acquisti|compere|shopping)(?: online)?$|^einkaufen$",!0,!1),n=B.a6("G<mT>"),m=y.N
n=B.bx(["pets",B.c([F.dr("Cane","cane|cani|hund|dog","guinzagl|cucciol|cuccia|collar"),F.dr("Gatto","gatt[oai]|katze|cat","lettier|sabbi|tiragraffi"),F.dr("Cavallo","cavall[oi]|pferd|horse","maniscalc|fieno|equit|sella"),F.dr("Acquario","pesci|acquari[oi]?","boccia|pesc[ei](?![a-z])"),F.dr("Uccelli","uccell[oi]|uccellini","gabbia|uccell")],n),"car",B.c([F.dr("Auto","auto|macchina","gomm|pneumat|ruot|meccanic|carrozz|olio|fren|revision|taglian|bollo|parabrez|pedagg|casello|telepass|parchegg|multa|patente|lavagg|batteria|autostrad"),F.dr("Moto","moto|motorino|scooter","moto|scooter|vespa"),F.dr("Bici","bici|bicicletta","bici"),F.dr("Parcheggio","parcheggio","parchegg|strisce blu|parchim|sosta")],n),"transit",B.c([F.dr("Autobus e treno","metro|bus|autobus|treno|treni|mezzi","metro|bus|tren|tram|bigliett|abbonament|regional|italo|freccia"),F.dr("Taxi","taxi|uber","taxi|uber|bolt")],n),"health",B.c([F.dr("Dentista","dentista","dent|otturaz|devital|ortodon|impiant|apparecch"),F.dr("Medico","medic[oi]|dottore","medic[oi]|dottor|visit|fisio|clinic|ospedal|psico|gineco|pediat|dermat|analis|ecogr|radiogr"),F.dr("Farmacia","farmac(?:ia|a)|medicin[ea]","farmac|medicin|pastigl|pillol|sciropp|ricett|ibuprof|parac|tachip|aspirin|vitamin|antibio")],n)],m,B.a6("z<mT>"))
m=B.br($.dFa(),m)
m.C(0,$.cZ0())
return F.aOx(w,r,t,n,m,s,q,o,u,A.eaj(),v,p)})
x($,"eNG","dFa",()=>F.dz("io tu lui lei noi voi loro mi ti ci vi si se me te ne lo la li le gli il i un uno una uni une l d c m s t v n mio mia miei mie tuo tua suo sua suoi sue nostro nostra nostri nostre loro\nquesto questa questi queste quello quella quelli quelle quel quei quegli stesso stessa stessi stesse altro altra altri altre qualche alcuni alcune qualcosa\ndi del dello della dei degli delle da dal dallo dalla dai dagli dalle a al allo alla ai agli alle ad in nel nello nella nei negli nelle su sul sullo sulla sui sugli sulle con col coi per tra fra senza verso contro durante circa presso come secondo\ne ed o od ma pero anche pure neanche non che perche se poi dopo dunque quindi allora inoltre oppure mentre piu meno molto molta molti molte poco poca pochi tanto tanta tanti tante troppo tutto tutta tutti tutte ogni solo soltanto solamente appena quasi circa praticamente intorno niente nulla gia ancora sempre mai cosi\nho hai ha abbiamo avete hanno avevo aveva avevamo avuto avere avro ee sono sei siamo siete era erano ero eravamo fu furono stato stata stati state essere sara saranno sarebbe\nspeso spesa_v spendo spendere spende spesi pagato pagata pagati pagate pago paghiamo pagare paga_v pagai comprato comprata comprati comprate compro comprare comprai preso presa presi prese prendo prendere prendi costa costano costato costata costati costate costava costavano costare viene vengono venuto venuta venuti venute venivano fatto fatta fatti fatte faccio fare fai facciamo andato andata andati andate andare vado va vanno andavo tornato tornata tornando uscito uscita_v usciti uscire\nmesso messa messi messe metti mettere mettimi mettilo mettila mettici metto segna segnami segnalo segnala segnare registra registrare aggiungi aggiungere aggiungimi inserisci inserire scrivi annota annotare salva voglio vorrei volevo devo dovevo dovrei ho_bisogno serve servono puoi potresti posso dammi lasciato lasciata lascio ordinato ordinata ordinati ordino portato portata porto bevuto bevuti bevute bevuta mangiato_v passato passata passati preso_v trovato_v scelto acquistato acquistata acquistati acquistate usato\noggi ieri altroieri avantieri domani dopodomani mattina mattino mattinata stamattina stamane pomeriggio sera stasera stanotte notte mezzogiorno giorno giorni settimana settimane mese mesi anno anni adesso ora prima dopo presto tardi momento attimo volta volte scorso scorsa scorsi scorse prossimo prossima ultimo ultima ultimi ultime primo prima primi prime secondo seconda terzo terza fa\nlunedi martedi mercoledi giovedi venerdi sabato domenica weekend finesettimana\ngennaio febbraio marzo aprile maggio giugno luglio agosto settembre ottobre novembre dicembre\neuro eur centesimo centesimi cent dollaro dollari franco franchi sterlina sterline totale prezzo importo somma costo conto_t cifra\neh ehm em mh mhm mmm hmm ah oh beh be boh mah uh uffa ok okay va_bene bene male ciao grazie prego favore senti guarda vedi ecco dai_i vediamo diciamo dico aspetta scusa scusami esatto esattamente credo penso suppongo immagino forse magari tipo sai vero certo mannaggia cavolo accidenti oddio madonna insomma comunque cioe praticamente\nnuovo nuova nuovi nuove vecchio vecchia vecchi vecchie buono buona buoni buone bello bella belli belle grande grandi piccolo piccola piccoli piccole caro cara cari care economico economica veloce veloci paio bel buon gran nostro mezzo mezza mezzi_v invece anziche\ndove quando chi quale quali quanto quanta quanti quante qui qua li_ la_ si_ vicino dentro fuori sotto sopra giu su\nnegozio posto negozi centro zona citta paese fondo_v\nmarito moglie fidanzato fidanzata compagno compagna ragazzo ragazza\npersona persone gente testa\nbancomat credito debito visa\ncosa ritorno andata pezzo pezzi unita confezione confezioni sacchetto chilo chili etto etti litro litri\nsoldi quota_v pari ciascuno ciascuna cadauno cadauna cento_v\n"))
x($,"eZr","cZ0",()=>F.dz("dato data dati date do dare diamo danno dava inviato inviata mandato mandata mandati mandare mando trasferito trasferisci trasferire trasferisco trasferimento bonifico bonificato prestato prestata prestati presto_v prestare restituito restituita restituiti restituire reso resa resi ridato ridati ridata devo_v doveva deve devono regalato regalata regalati incassato incassati incassare guadagnato guadagnati guadagno vinto vinti vincita venduto venduta venduti vendute vendere trovato trovati ricevuto ricevuta_v ricevuti ricevere arrivato arrivata arrivati arrivate accreditato accreditati accredito donato donati perso persi affittato noleggiato riparato riparata aggiustato aggiustata sistemato prenotato prenotata offerto invitato visitato visto_v rinnovato rinnovata cambiato cambiata festeggiato tagliato\nprelevato prelevati prelevare preleva prelievo prelevo ritirato ritirati ritirare ritiro versato versati versare versa verso_v versamento depositato depositati depositare deposito_v deposita ricaricato ricaricata ricaricare ricarico sposta spostato spostati spostare spostamento passa passo passare risparmiato risparmiati risparmiare risparmia accantonato accantonati accantona parte metto investito investiti investire tolto tolti togliere diviso divisa rimborsato rimborsati rimborso rimborsata riavuto recuperato pagamento sconto mancia ribasso offerta_v riempito ripreso\n"))
x($,"eZl","dP4",()=>B.b("(?<![a-z])(?:stipendio|salario|busta paga|tredicesima|quattordicesima|incassat[oi]|incasso|(?:mi|ci) (?:ha|hanno|avevano|aveva) (?:gia )?(?:dat[oi]|ridat[oi]|pagat[oi]|res[oi]|restituit[oi]|rimborsat[oi]|regalat[oi]|mandat[oi]|inviat[oi]|versat[oi]|accreditat[oi]|prestat[oi]|trasferit[oi]|bonificat[oi]|fatto un (?:bonifico|satispay|regalo))(?! (?:uno )?sconto)|(?:mi|ci) (?:da|danno|ridanno|restituisce|restituiscono|rimborsa|rimborsano|paga|pagano|manda|mandano|deve|devono|doveva)|(?:mi |ci )?(?:ee|sono) (?:arrivat[oaie]|stat[oi] (?:accreditat[oi]|rimborsat[oi])|entrat[oi])|rimbors[oi]|rimborsat[oi]|cashback|(?:ho |abbiamo )?(?:restituito|reso|riportato|riportata)(?! \\$?\\d+ (?:a|ad|al|alla|ai) )|vendut[oaie]|vendita|(?:ho |abbiamo )?guadagnat[oi]|guadagno|vint[oi]|vincita|trovat[oi] \\$?\\d+|entrata|entrate|ereditat[oi]|eredita|borsa di studio|sussidio|disoccupazione|(?:ho |abbiamo )?ricevut[oi]|dividend[oi]|accredito|accreditat[oi]|assegno unico|ho preso di stipendio)(?![a-z])",!0,!1))
x($,"eZp","dP7",()=>B.b("(?<![a-z])(?:gli|le|loro) (?:ho |abbiamo )?(?:dat[oi]|pagat[oi]|prestat[oi]|restituit[oi]|res[oi]|ridat[oi]|mandat[oi]|inviat[oi]|regalat[oi]|fatto|do|devo|dovevo)|(?:ho |abbiamo )?(?:prestato|prestati|dato|dati|regalato|mandato|inviato|ridato|restituito|restituiti)(?: \\$?\\d+)? (?:a|ad|al|alla|ai|alle) |(?:mi|ci) (?:ee|sono) (?:costat|venut)|ho (?:prestato|speso|pagato)|speso|spesi(?![a-z])",!0,!1))})()};
(a=>{a["+RRmKk89WbiCkHsNP4hT9UT/lQE="]=a.current})($__dart_deferred_initializers__);
((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,E,A={
cAk(d){var x=C.WR.h(0,E.c.F(d,B.b("s?(?:feira)?$",!0,!1,!1),""))
if(x==null){x=C.WR.h(0,E.c.F(d,B.b("feira$",!0,!1,!1),""))
x.toString}return x},
LO(d){var x
A:{if("primeiro"===d||"um"===d){x=1
break A}if("ultimo"===d){x=31
break A}x=B.aZ(B.C(d,"_",""),null)
break A}return x!=null&&x>=1&&x<=31?x:null},
pP(d,e,f){var x=B.aa(B.ah(d,e+1,0,0,0,0,0))
return B.ah(d,e,f>x?x:f,0,0,0,0)},
dhR(d,e){var x=A.pP(B.J(d),B.U(d),e)
return x.dD(d)?A.pP(B.J(d),B.U(d)+1,e):x},
dkB(d,e){var x,w,v,u=B.b("(?<![^ ])(?:"+("(?:ate|termina em|acaba em|vai ate) (?:ao? |o )?(?:final d[eo] |fim d[eo] )?(?:"+$.cWK()+"(?: (?:de |do )?(20\\d\\d))?|(20\\d\\d))")+")(?![^ ])",!0,!1,!1).q(d)
if(u==null)return null
x=u.b
w=x[3]
if(w!=null){x=w
x.toString
return B.ah(B.aq(x,null),12,31,0,0,0,0)}w=C.ky.h(0,x[1])
w.toString
x=x[2]
v=B.aZ(x==null?"":x,null)
if(v==null)v=w<B.U(e)?B.J(e)+1:B.J(e)
return B.ah(v,w+1,0,0,0,0,0)},
enj(d,e){var x,w,v,u,t=B.ah(B.J(e),B.U(e),B.aa(e),0,0,0,0)
A.ehs(d,t)
x=new A.cNz(t)
w=new A.cNZ()
v=new A.cNY(d)
v.$2("ate (?:amanha|logo|ja|breve)",new A.cNB())
v.$2("(?:de |desde )?(?:antes de ontem|anteontem|antontem)(?: (?:de|a_|da|na|pela|a|as) (?:manha|tarde|noite|madrugada)| (?:de )?(?:manhazinha|tardinha))?",new A.cNC(w))
v.$2("(?:de |desde |do dia de )?ontem(?: (?:de|a_|da|na|pela|a|as) (?:manha|tarde|noite|madrugada)| (?:de )?(?:manhazinha|tardinha))?",new A.cND(w))
v.$2("depois de amanha(?: (?:de|a_|da|na|pela|a|as) (?:manha|tarde|noite|madrugada)| (?:de )?(?:manhazinha|tardinha))?",new A.cNO(w))
v.$2("(?:de |desde |do dia de )?hoje(?: mesmo)?(?: (?:de|a_|da|na|pela|a|as) (?:manha|tarde|noite|madrugada)| (?:de )?(?:manhazinha|tardinha))?|(?:de |n|d)?esta (?:manha|tarde|noite|madrugada)|(?:hoje )?agora(?: mesmo| ha pouco)?|ha (?:um )?(?:pouco|bocado|bocadinho)(?: tempo)?|agorinha",new A.cNR(w))
v.$2("(?:para )?amanha(?: (?:de|a_|da|na|pela|a|as) (?:manha|tarde|noite|madrugada)| (?:de )?(?:manhazinha|tardinha))?",new A.cNS(w))
v.$2("(?:de|da|a_|a|pela|na|as) (?:manha|tarde|noite|madrugada)|(?:a_|de) noitinha",new A.cNT())
u=new A.cNA(w,x,t)
v.$2("(?:ha|faz|tem) (?:uns |umas |ja )?(um|uma|\\d{1,3}) (dias?|semanas?|mes|meses)(?: atras)?",new A.cNU(u))
v.$2("(um|uma|\\d{1,3}) (dias?|semanas?|mes|meses) (?:atras|antes)",new A.cNV(u))
v.$2("(?:ha|faz) (?:uns|alguns|varios) dias",new A.cNW(w))
v.$2("(?:no|do|este|neste|deste) (?:fim de semana|fds)(?: passado)?",new A.cNX(t,w))
v.$2("(?:na |no )?(segunda(?:feira)?|terca(?:feira)?|quarta(?:feira)?|quinta(?:feira)?|sexta(?:feira)?|sabado|domingo) d[ae] semana passada|(?:na )?semana passada (?:na |no )?(segunda(?:feira)?|terca(?:feira)?|quarta(?:feira)?|quinta(?:feira)?|sexta(?:feira)?|sabado|domingo)",new A.cNE(w,t))
v.$2("(?:da |na |a )?semana passada",new A.cNF(w))
v.$2("(?:na |no |a |para )?(segunda(?:feira)?|terca(?:feira)?|quarta(?:feira)?|quinta(?:feira)?|sexta(?:feira)?|sabado|domingo) (?:que vem|da semana que vem|da proxima semana)|(?:na |no |a )?proxim[oa] (segunda(?:feira)?|terca(?:feira)?|quarta(?:feira)?|quinta(?:feira)?|sexta(?:feira)?|sabado|domingo)",new A.cNG(t,w))
v.$2("(?:para |na |a )?(?:semana que vem|(?:a )?proxima semana)",new A.cNH(w))
v.$2("(?:para |no |o )?(?:mes que vem|proximo mes)",new A.cNI(w))
u=$.cWK()
v.$2("(?:(?:na|no) (segunda(?:feira)?|terca(?:feira)?|quarta(?:feira)?|quinta(?:feira)?|sexta(?:feira)?|sabado|domingo) (?:, )?)?(?:no |do |em |a |ao )?(?:dia )?(\\d{1,2}_?|primeiro|um|ultimo) de "+u+"(?: (?:de |do )?(20\\d\\d))?",new A.cNJ(t,w,x))
if(!E.b.B(d.a,new A.cNK())){v.$2("(?:no |do )?mes passado",new A.cNL(w,x,t))
v.$2("(?<!desde |ate )(?:no |em |ao |a )?(?:(inicio|principio|comeco|meados|finais|final|fim) de |em |de )"+u+"(?! de)",new A.cNM(t,x,w))}v.$2("(?:daqui a|dentro de|em) (um|uma|\\d{1,2}) (dias?|semanas?)",new A.cNN(w))
v.$2("(?:(?:na|no|da|do|nesta|neste|esta|este|desta|deste|desde|a_) )?(?:passad[oa] )?(segunda(?:feira)?|terca(?:feira)?|quarta(?:feira)?|quinta(?:feira)?|sexta(?:feira)?|sabado|domingo)(?: passad[oa]| agora)?(?: (?:de|a_|da|na|pela|a|as) (?:manha|tarde|noite|madrugada)| (?:de )?(?:manhazinha|tardinha))?",new A.cNP(d,t,w))
v.$2("(?<!(?:menu|prato|continente bom) (?:do )?)(?:no |do |em |ao |a |desde o )?dia (\\d{1,2}_?|primeiro|um)(?! (?:de (?!continente)|percent|por cento|que|x)|$ )",new A.cNQ(t,w,x))},
ehs(d,e){var x,w,v=new A.cxD(e),u=new A.cxy(d),t=new A.cxu(v,e)
u.$2("nao (?:eh|era|sao|seja) (?:um |uma )?(?:(?:gasto|pagamento|despesa) )?(?:fix[oa]|recorrente|mensal|assinatura|subscricao)|(?:so|apenas|somente) (?:por )?(?:uma vez|desta vez|dessa vez|este mes|esse mes|hoje)|uma (?:so|unica) vez|uma vez so|(?:gasto|pagamento) (?:pontual|unico)|nao (?:se repete|repete|eh todo mes|eh todos os meses)",new A.cx1())
u.$2("(?:(?:em )?cada mes|(?:de )?todos os meses|(?:de )?todo (?:o )?mes|mensal(?:mente)?|mensais|(?:ao|por|a_) mes)(?: ,)?(?: (?:sempre|a partir d[eo]|desde o?))? (?:no |ao |a |em |o )?(?:dia )(\\d{1,2}_?|primeiro|um|ultimo)(?! (?:euros|reais|de(?! cada)))",new A.cx2(t))
u.$2("(?:cobram |pagam |sempre )?(?:(?:sempre )?(?:no |ao |a |em |nos |todo |todos os )?(?:dia |dias )?(\\d{1,2}_?|primeiro|um|ultimo) (?:de cada mes|de todos os meses|de todo mes|do mes)|(?:no |ao |a |em )?(?:dia )(\\d{1,2}_?|primeiro|um|ultimo)(?: ,)? (?:todos os meses|todo (?:o )?mes|cada mes|mensalmente|por mes))",new A.cx3(t))
u.$2("(?:todo (?:o )?|cada |todos os )dias? (\\d{1,2}_?|primeiro|um|ultimo)(?! (?:euros|reais|dias))",new A.cx4(t))
u.$2("(?:no |ao |a )?(?:final|fim|ultimo dia) d[eo] (?:cada )?mes(?: (?:cada mes|todos os meses))?",new A.cx5(t))
u.$2("(?:no |ao |a )?(?:principio|inicio|comeco) d[eo] (?:cada )?mes",new A.cx6(t))
u.$2("(?:de \\d{1,2} em (\\d{1,2})|(?:a )?cada (\\d{1,2})) meses (?:no |ao |a )?dia (\\d{1,2}_?|primeiro|um|ultimo)",new A.cx7(t))
t=new A.cxT(e,v)
x=$.cWK()
u.$2("(?:cada ano|todos os anos|todo (?:o )?ano|anual(?:mente)?|anuais|(?:ao|por) ano)(?: ,)? (?:no |em |a )?(?:dia )?(?:(\\d{1,2}_?|primeiro|um|ultimo) de )?"+x,new A.cx8(t))
u.$2("(?:no |em |a )?(?:dia )?(?:(\\d{1,2}_?|primeiro|um|ultimo) de )?"+x+"(?: ,)? (?:cada ano|todos os anos|todo (?:o )?ano|anual(?:mente)?|anuais|(?:ao|por) ano)",new A.cx9(t))
u.$2("(?:cada|todo|todos os) (?:dias? )?(\\d{1,2}_?|primeiro|um|ultimo) de "+x,new A.cxb(t))
u.$2("(?:de \\d{1,2} em (\\d{1,2}) semanas (?:a_ |na |as_ |as |ao |aos |no |nas |nos )|(?:a )?cada (\\d{1,2}) semanas (?:a_ |na |as_ |as |ao |aos |no |nas |nos )|(?:cada|todas as|toda|por) semanas? (?:a_ |na |as_ |as |ao |aos |no |nas |nos )|semanal(?:mente)? (?:a_ |na |as_ |as |ao |aos |no |nas |nos )|(?:todas as|todos os|toda|todo|cada|as_|aos) )((?:segunda|terca|quarta|quinta|sexta)s?(?:feira)?|sabados?|domingos?)",new A.cxc(v,new A.cxN(e)))
u.$2("(?:de \\d{1,2} em (\\d{1,2})|(?:a )?cada (\\d{1,2})) (dias|semanas|meses|anos)",new A.cxd(v))
C.dNb.aN(0,new A.cxe(u,v))
u.$2("% (?:, )?(?:(?:sempre|desde|a partir) )*(?:no |do |ao |a |em |o )?dia (\\d{1,2}_?|primeiro|um|ultimo)(?! de)",new A.cxf(v,e))
u.$2("%(?: (?:, |e |eh )*%)+",new A.cxg())
w="(a partir (?:d[eo] )?(?:(amanha)|(?:(?:dia )?(\\d{1,2}_?|primeiro|um|ultimo) de |proximo |(?:inicio|principio|comeco) de )?"+x+"(?: (?:de |do )?(20\\d\\d))?|(?:o )?(proximo mes|mes que vem)))"
v=new A.cxG(u,w,e,v)
v.$0()
u.$2(w+"(?: [^ %]+){0,4}? %",new A.cxh())
v.$0()
v=new A.cxp()
u.$2("% (?:, )?(?:vai )?ate (?:ao? |o )?(?:final d[eo] |fim d[eo] )?(?:"+E.c.F(x,"(","(?:")+"(?: (?:de |do )?20\\d\\d)?|20\\d\\d)",new A.cxi(v,e))
u.$2("% (?:, )?(?:durante|por) (?:os proximos )?(\\d{1,2}) (meses|anos|semanas)",new A.cxj(e,v))},
cNz:function cNz(d){this.a=d},
cNZ:function cNZ(){},
cNY:function cNY(d){this.a=d},
cNB:function cNB(){},
cNC:function cNC(d){this.a=d},
cND:function cND(d){this.a=d},
cNO:function cNO(d){this.a=d},
cNR:function cNR(d){this.a=d},
cNS:function cNS(d){this.a=d},
cNT:function cNT(){},
cNA:function cNA(d,e,f){this.a=d
this.b=e
this.c=f},
cNU:function cNU(d){this.a=d},
cNV:function cNV(d){this.a=d},
cNW:function cNW(d){this.a=d},
cNX:function cNX(d,e){this.a=d
this.b=e},
cNE:function cNE(d,e){this.a=d
this.b=e},
cNF:function cNF(d){this.a=d},
cNG:function cNG(d,e){this.a=d
this.b=e},
cNH:function cNH(d){this.a=d},
cNI:function cNI(d){this.a=d},
cNJ:function cNJ(d,e,f){this.a=d
this.b=e
this.c=f},
cNK:function cNK(){},
cNL:function cNL(d,e,f){this.a=d
this.b=e
this.c=f},
cNM:function cNM(d,e,f){this.a=d
this.b=e
this.c=f},
cNN:function cNN(d){this.a=d},
cNP:function cNP(d,e,f){this.a=d
this.b=e
this.c=f},
cNQ:function cNQ(d,e,f){this.a=d
this.b=e
this.c=f},
cxD:function cxD(d){this.a=d},
cxy:function cxy(d){this.a=d},
cxu:function cxu(d,e){this.a=d
this.b=e},
cx1:function cx1(){},
cx2:function cx2(d){this.a=d},
cx3:function cx3(d){this.a=d},
cx4:function cx4(d){this.a=d},
cx5:function cx5(d){this.a=d},
cx6:function cx6(d){this.a=d},
cx7:function cx7(d){this.a=d},
cxT:function cxT(d,e){this.a=d
this.b=e},
cx8:function cx8(d){this.a=d},
cx9:function cx9(d){this.a=d},
cxb:function cxb(d){this.a=d},
cxN:function cxN(d){this.a=d},
cxc:function cxc(d,e){this.a=d
this.b=e},
cxd:function cxd(d){this.a=d},
cxe:function cxe(d,e){this.a=d
this.b=e},
cvM:function cvM(d,e){this.a=d
this.b=e},
cxf:function cxf(d,e){this.a=d
this.b=e},
cxg:function cxg(){},
cvK:function cvK(){},
cvL:function cvL(){},
cxG:function cxG(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cxH:function cxH(d,e){this.a=d
this.b=e},
cxh:function cxh(){},
cxp:function cxp(){},
cxi:function cxi(d,e){this.a=d
this.b=e},
cxj:function cxj(d,e){this.a=d
this.b=e},
e6M(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0=D.dM("e depois tambem alem mas"),c1=D.dM("em no na nos nas num numa de do da dos das dum duma para pra pro por pelo pela com a_ ao aos desde sem"),c2=D.dM("por a eh era eram foi foram custou custaram custa custam custava deu ficou ficaram saiu sairam de total vale valem total: uns umas quase so sobre pago paguei gasto gastei"),c3=D.dM("o a os as um uma uns umas meu minha meus minhas"),c4=D.dM("gastei paguei comprei fui fomos depois outro outra"),c5=B.b("(?:ate|termina|acaba|vai ate)(?: .*)?$",!0,!1,!1),c6=$.e_s(),c7=B.x($.e_q(),y.a)
E.b.C(c7,$.e_x())
c7.push(new B.c(B.b("^\\W*(?:(?:olha|n\xe3o|espera|afinal|ah)[\\s,]+)*(s\xe3o|foram|eram)\\s+((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?[\\s,]+(?:e\\s+)?n\xe3o\\s+((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?\\W*$",!1,!1,!1),new A.bdi()))
c7.push(new B.c(B.b("(?:(?<![a-z\xe0-\xf6\xf8-\xff])(?:e\\s+)?(?:[oa]\\s+)?(?:minha\\s+|meu\\s+)?[a-z\xe0-\xf6\xf8-\xff]+\\s+)?(?<![a-z\xe0-\xf6\xf8-\xff])(?:(?:devolve|paga|d[\xe1a]|deve|vai\\s+(?:pagar|dar|devolver))m?[-\\s]me|me\\s+(?:devolve|paga|d[\xe1a]|deve|vai\\s+(?:pagar|dar|devolver))m?)\\s+(?:a\\s+)?metade(?![a-z\xe0-\xf6\xf8-\xff])(?!.*\\d)",!1,!1,!1),new A.bdj()))
c7.push(new B.c(B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(?:mudei|troquei)\\s+o\\s+\xf3leo(?![a-z\xe0-\xf6\xf8-\xff])",!1,!1,!1),new A.bdk()))
c7.push(new B.c(B.b("^\\W*(?:(?:o|a|no|na)\\s+)?(?:tal\xe3o|recibo|fatura|conta|nota|cupom|comanda)\\s+(?:diz|dizia|marca|marcava|mostra|deu)\\s+(?=\\d)",!1,!1,!1),new A.bdv()))
c7.push(new B.c(B.b("^\\W*(?:e\\s+|mas\\s+)*(?:((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?\\s+eram|(?:tira|desconta)\\s+((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?\\s+que\\s+(?:foi|foram|era|eram))\\s+(?:de\\s+|do\\s+|da\\s+)?([a-z\xe0-\xf6\xf8-\xff]{3,})\\W*$",!1,!1,!1),new A.bdG()))
c7.push(new B.c(B.b("(?<![a-z\xe0-\xf6\xf8-\xff]\\s*)(?:a\\s+)?\xe1gua\\s+(?=(?:[3-9]\\d|\\d{3})(?:[.,]\\d\\d)?(?!\\d|[.,]\\d))",!1,!1,!1),new A.bdR()))
c7.push(new B.c(B.b("(?<![a-z\xe0-\xf6\xf8-\xff])((?:ontem|anteontem|hoje|n[oa]\\s+(?:segunda|ter\xe7a|quarta|quinta|sexta|s\xe1bado|domingo)))\\s+mais\\s+(?=\\d[\\d.,]*(?:\\s*\u20ac|\\s+(?:euros?|reais))?\\W*$)",!1,!1,!1),new A.be1()))
c7.push(new B.c(B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(?:mais\\s+)?outr[oa]s?\\s+(?:de\\s+)?(?=\\d)",!1,!1,!1),new A.be5()))
c7.push(new B.c(B.b("^\\W*(?:e\\s+)?igual\\s+(?=(?:ontem|anteontem|hoje|n[oa])(?![a-z\xe0-\xf6\xf8-\xff]))",!1,!1,!1),new A.be6()))
c7.push(new B.c(B.b("^\\W*(?:(?:mas|afinal|j\xe1)\\s+)*(?:devolvi(?:\\s+(?:tudo|isso|isto)|-[oa]s?)|[oa]s?\\s+devolvi)\\W*$",!1,!1,!1),new A.be7()))
c7.push(new B.c(B.b("^\\W*(?:afinal\\s+)?([oa]\\s+[a-z\xe0-\xf6\xf8-\xff&]+)\\s+n\xe3o\\s+(?:conta|contou|vale|interessa)\\W*$",!1,!1,!1),new A.be8()))
c7.push(new B.c(B.b("^\\W*(?:s\xf3|apenas|somente)\\s+(?=[oa]\\s+[a-z\xe0-\xf6\xf8-\xff&]+\\s+(?:foi|\xe9|era|paguei|em|com|no|na|ontem|hoje)(?![a-z\xe0-\xf6\xf8-\xff]))",!1,!1,!1),new A.bdl()))
c7.push(new B.c(B.b("^\\W*(?:e\\s+)?(?:acrescenta|adiciona|soma|junta|bota|p\xf5e|coloca)\\s+(?:mais\\s+)?((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?\\s+(?:a mais\\s+)?(?:\xe0|ao|na|no)\\s+([a-z\xe0-\xf6\xf8-\xff&]+)\\W*$",!1,!1,!1),new A.bdm()))
c7.push(new B.c(B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(?:cobram?|debitam?|descontam?|vence|cai|sai)(?:-me|-se)?\\s+(?:sempre\\s+)?(?:(?:no|ao|a|todo)\\s+)?dia\\s+(?=\\d)",!1,!1,!1),new A.bdn()))
c7.push(new B.c(B.b("^\\W*e\\s+volta\\W*$",!1,!1,!1),new A.bdo()))
c7.push(new B.c(B.b("[\\s,]*(?<![a-z\xe0-\xf6\xf8-\xff])(?:de\\s+)?ida\\s+e\\s+volta(?![a-z\xe0-\xf6\xf8-\xff])",!1,!1,!1),new A.bdp()))
c7.push(new B.c(B.b("(?<=\\d(?:\\s*\u20ac|\\s+(?:euros?|reais))?)[\\s,]+(?:(?:parcelad|dividid|pag)[oa]s?\\s+)?em\\s+(?:\\d{1,2}|duas|tr\xeas|quatro|cinco|seis|dez|doze)\\s*(?:x|vezes|parcelas|presta\xe7\xf5es)(?![a-z\xe0-\xf6\xf8-\xff])(?:\\s+de\\s+((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?)?(?:\\s+sem\\s+juros)?",!1,!1,!1),new A.bdq()))
c7.push(new B.c(B.b("[\\s,]*(?<![a-z\xe0-\xf6\xf8-\xff])(?:\xe9ramos|somos)\\s+(?:\\d{1,2}|dois|duas|tr\xeas|quatro|cinco|seis|sete|oito|nove|dez)(?=\\W*$|,(?!\\s*(?:por|ent\xe3o|logo))|[\\s,]+(?:\\d|a\\s+meias|(?:a\\s+)?(?:minha|metade)))",!1,!1,!1),new A.bdr()))
c7.push(new B.c(B.b("^\\W*(?:afinal\\s+)?(?:eu\\s+)?n\xe3o\\s+(?:comprei|gastei|paguei|levei)(?:\\s+(?:nada|isso))?\\W*$",!1,!1,!1),new A.bds()))
c7.push(new B.c(B.b("^\\W*(?:afinal\\s+)?devolvi\\s+([oa]\\s+[a-z\xe0-\xf6\xf8-\xff&]+)\\W*$",!1,!1,!1),new A.bdt()))
c7.push(new B.c(B.b("^\\W*(?:o\\s+|a\\s+)?(?:conta|valor|pre\xe7o|total|n\xfamero)\\s+cert[oa]\\s+(?:\xe9|era|foi|s\xe3o)\\s+(?=\\d)",!1,!1,!1),new A.bdu()))
c7.push(new B.c(B.b("^\\W*(?:(?:agora|j\xe1|entretanto)\\s+)?(?:custa|passou\\s+(?:a\\s+custar|a\\s+ser|para)|(?:subiu|sobe|aumentou|aumenta|baixou|baixa|desceu|desce)\\s+para)\\s+(?=\\d)",!1,!1,!1),new A.bdw()))
c7.push(new B.c(B.b("^\\W*(?:opa|ops|ai|ui|ups|epa)[\\s,]+(?=\\d[\\d.,]*(?:\\s*\u20ac|\\s+(?:euros?|reais))?\\W*$)",!1,!1,!1),new A.bdx()))
c7.push(new B.c(B.b("^\\W*(?:foi\\s+|era\\s+)?(?:a\\s+dobrar|em\\s+dobro|o\\s+dobro)\\W*$",!1,!1,!1),new A.bdy()))
c7.push(new B.c(B.b("((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?\\s+cada(?:\\s+uma?)?[\\s,]+(?:e\\s+)?(?:eram|s\xe3o|foram|comprei|compr\xe1mos|compramos)\\s+(\\d{1,2}|dois|duas|tr\xeas|quatro|cinco|seis)\\W*$",!1,!1,!1),new A.bdz()))
c7.push(new B.c(B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(?:mais\\s+uma|outra)\\s+coisa(?=\\W*$|[\\s,:]+[a-z\xe0-\xf6\xf8-\xff])",!1,!1,!1),new A.bdA()))
c7.push(new B.c(B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(?:eram|s\xe3o|foram)\\s+(?:\\d|dois|duas|tr\xeas|quatro|cinco|seis)\\s+(?!euros|reais|c\xeantimos|centavos)[a-z\xe0-\xf6\xf8-\xff]{3,}s[\\s,]+(?:por\\s+)?(?=\\d[\\d.,]*(?:\\s*\u20ac|\\s+(?:euros?|reais))?(?:\\s+(?:no\\s+total|ao\\s+todo))?\\W*$)",!1,!1,!1),new A.bdB()))
c7.push(new B.c(B.b("^\\W*([oa]\\s+[a-z\xe0-\xf6\xf8-\xff&]+)\\s+(?:foi\\s+[oa]\\s+[a-z\xe0-\xf6\xf8-\xff]+\\s+que\\s+pagou|(?:quem\\s+)?pagou\\s+(?:foi\\s+)?(?:[oa]\\s+)?(?:minha\\s+|meu\\s+)?(?!eu(?![a-z\xe0-\xf6\xf8-\xff]))[a-z\xe0-\xf6\xf8-\xff]+)\\W*$",!1,!1,!1),new A.bdC()))
c7.push(new B.c(B.b("([a-z\xe0-\xf6\xf8-\xff]{3,})\\s+(?:pro|pra\\s+[oa]|para\\s+[oa])\\s+(?:churrasco|almo\xe7o|jantar|lanche|festa|piquenique)(?![a-z\xe0-\xf6\xf8-\xff])",!1,!1,!1),new A.bdD()))
c7.push(new B.c(B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(foi|era)\\s+meia[\\s-]entrada(?![a-z\xe0-\xf6\xf8-\xff])[\\s,]*",!1,!1,!1),new A.bdE()))
c7.push(new B.c(B.b("^\\W*n\xe3o\\s+(?=[oa]\\s+[a-z\xe0-\xf6\xf8-\xff&]+\\W*$)",!1,!1,!1),new A.bdF()))
c7.push(new B.c(B.b("^\\W*([^,]{1,30}?)[\\s,]+(na\\s+(?:verdade|realidade|real))\\W*$",!1,!1,!1),new A.bdH()))
c7.push(new B.c(B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(?:troca|troque|muda|corrige)\\s+(?:o\\s+|a\\s+)?([a-z\xe0-\xf6\xf8-\xff&]+)\\s+(?:por|para|pra)\\s+(?:o\\s+|a\\s+)?([a-z\xe0-\xf6\xf8-\xff&_]+)\\W*$",!1,!1,!1),new A.bdI()))
c7.push(new B.c(B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(?:a\\s+)?minha\\s+parte(?:\\s+(?:foi|foram|\xe9))?[\\s,:]+(?=\\d)",!1,!1,!1),new A.bdJ()))
c7.push(new B.c(B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(?:desses|destes|dos)\\s+((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?[\\s,]+(?=\\d)",!1,!1,!1),new A.bdK()))
c7.push(new B.c(B.b("^\\W*(?:apaga|esquece|tira)\\s+(?:[oa]\\s+)?([a-z\xe0-\xf6\xf8-\xff&]+)[\\s,]+(?:foi|era)\\s+(?:n[oa]\\s+|[oa]\\s+)?([a-z\xe0-\xf6\xf8-\xff&]+)\\W*$",!1,!1,!1),new A.bdL()))
c7.push(new B.c(B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(?:\xe9|era|foi)\\s+uma\\s+receita\\W*$",!1,!1,!1),new A.bdM()))
c7.push(new B.c(B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(?:na|\xe0)\\s+volta\\s+mais\\s+(?=\\S+\\W*$)",!1,!1,!1),new A.bdN()))
c7.push(new B.c(B.b("^(?:n\xe3o\\s+)?(?:[oa]\\s+)?([a-z\xe0-\xf6\xf8-\xff&]+)[\\s,]+n\xe3o[\\s,]+(?:isso\\s+|essa\\s+|esse\\s+)?(?:foi\\s+.+\\s+(?:que\\s+)?pagou|quem\\s+pagou\\s+foi.*|pagou\\s+(?!eu)[^\\d]+)$",!1,!1,!1),new A.bdO()))
c7.push(new B.c(B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(?:\xe9ramos|eramos|somos)\\s+[a-z\xe0-\xf6\xf8-\xff\\d]+[\\s,]+(?:por\\s+isso|ent\xe3o|logo)\\s+(?=\\d)",!1,!1,!1),new A.bdP()))
c7.push(new B.c(B.b("^\\W*(?:isso\\s+|p\xf5e[a-z\xe0-\xf6\xf8-\xff-]*\\s+)?(?:em|na|no)\\s+[a-z\xe0-\xf6\xf8-\xff]+[\\s,]+n\xe3o[\\s,]+(?:mas\\s+sim\\s+|sim\\s+)?(?=(?:em|na|no)\\s+[a-z\xe0-\xf6\xf8-\xff]+\\W*$)",!1,!1,!1),new A.bdQ()))
c7.push(new B.c(B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(?:apaga|tira|elimina|remove|exclui)\\s+[oa]s?\\s+[a-z\xe0-\xf6\xf8-\xff&]+(?=\\s+(?!(?:e|de|do|da|no|na|em|por|que|com|ao|mais|menos|foi)(?![a-z\xe0-\xf6\xf8-\xff]))[a-z\xe0-\xf6\xf8-\xff]{3,}\\s+\\d)",!1,!1,!1),new A.bdS()))
c7.push(new B.c(B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(?:p\xf5e|coloca|bota|regista|registra|aponta|anota)(?:-[oa])?\\s+(?:isso\\s+)?(?:2|duas)\\s+vezes(?![a-z\xe0-\xf6\xf8-\xff])",!1,!1,!1),new A.bdT()))
c7.push(new B.c(B.b("(?:[oa]\\s+)?[a-z\xe0-\xf6\xf8-\xff]+\\s+(?:(?:deve|devolve|paga|d\xe1)-me|me\\s+(?:deve|devolve|paga|d\xe1))\\s+((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?\\s+(?:disso|da\xed|desses|dessa)(?![a-z\xe0-\xf6\xf8-\xff])",!1,!1,!1),new A.bdU()))
c7.push(new B.c(B.b("((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?\\s+ou\\s+((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?((?:\\s+[a-z\xe0-\xf6\xf8-\xff&]+){0,4}?)[\\s,]+(?:p\xf5e|coloca|bota|digamos|melhor|vamos\\s+(?:p\xf4r|colocar|dizer))\\s+((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?",!1,!1,!1),new A.bdV()))
c7.push(new B.c(B.b("(?<![a-z\xe0-\xf6\xf8-\xff])entre\\s+((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?\\s+e\\s+((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?[\\s,]+(?:p\xf5e|coloca|bota|digamos|vamos\\s+(?:p\xf4r|colocar|dizer))\\s+((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?",!1,!1,!1),new A.bdW()))
c7.push(new B.c(B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(?:antes|(?:que\\s+)?custavam?|era|eram)\\s+((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?[\\s,]+(?:mas\\s+|e\\s+)?(?:agora|por|paguei|saiu\\s+por|sa\xedram\\s+por|ficou\\s+(?:em|por)|ficaram\\s+(?:em|por)|custou(?:-me)?)\\s+(?:s\xf3\\s+)?((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?",!1,!1,!1),new A.bdX()))
c7.push(new B.c(B.b("([^\\s,.])\\s+((?:dividimos|rachamos)(?:\\s+(?:a\\s+conta|tudo))?)[\\s.!]*$",!1,!1,!1),new A.bdY()))
c7.push(new B.c(B.b("((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?\\s+(?:por|em)\\s+(?:\\d|dois|duas|tr\xeas|quatro|cinco|seis)\\s+(?=(?!euros|reais|c\xeantimos|centavos)[a-z\xe0-\xf6\xf8-\xff]{3,}s(?![a-z\xe0-\xf6\xf8-\xff]))(?!.*\\d)",!1,!1,!1),new A.bdZ()))
c7.push(new B.c(B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(?:em\\s+vez\\s+de|em\\s+lugar\\s+de|ao\\s+inv\xe9s\\s+de)\\s+((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?[\\s,]+(?:s\xe3o|foram|eram|\xe9|foi|paguei|gastei|p\xf5e|coloca)\\s+(?:s\xf3\\s+)?((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?",!1,!1,!1),new A.be_()))
c7.push(new B.c(B.b("(?<![a-z\xe0-\xf6\xf8-\xff])n\xe3o\\s+(?:apag|tir|mud|elimin)[a-z\xe0-\xf6\xf8-\xff]+\\s+nada(?![a-z\xe0-\xf6\xf8-\xff])",!1,!1,!1),new A.be0()))
c7.push(new B.c(B.b("[\\s,]*(?<![a-z\xe0-\xf6\xf8-\xff])(?:com|e|tive|teve|tinha|levei|menos)\\s+(?:um\\s+)?(?:((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?\\s+de\\s+desconto|desconto\\s+de\\s+((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?!\\d*\\s*(?:%|por\\s*cento)))",!1,!1,!1),new A.be2()))
c7.push(new B.c(B.b("(?<![a-z\xe0-\xf6\xf8-\xff])de\\s+((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?\\s+(?:por|para)\\s+((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?=\\s+em\\s+promo\xe7\xe3o|\\W*$)",!1,!1,!1),new A.be3()))
c7.push(new B.c(B.b("^((?:.*?\\s)?(?:no|na|ao|em)\\s+|\\W*)([a-z\xe0-\xf6\xf8-\xff&]+)\\s+e\\s+(?:no\\s+|na\\s+|em\\s+)?([a-z\xe0-\xf6\xf8-\xff&]+)[\\s,]+(?:foram\\s+|por\\s+|gastei\\s+|paguei\\s+)?((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?\\s+e\\s+((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?\\W*$",!1,!1,!1),new A.be4()))
x=B.b("[\\s,.]*(?<![a-z\xe0-\xf6\xf8-\xff])(?:(?:e\\s+)?(?:com|adiciona|acrescenta|p\xf5e|coloca|bota)\\s+(?:uma\\s+|a\\s+|como\\s+)?)?(?:nota|anota\xe7\xe3o|coment\xe1rio|observa\xe7\xe3o)(?:\\s*:|\\s+(?:que\\s+(?:diga|diz)|a\\s+dizer|dizendo|de|com))?\\s+(?!fiscal)(.+)$",!1,!1,!1)
w=B.b("(?<![a-z\xe0-\xf6\xf8-\xff])notas?(?![a-z\xe0-\xf6\xf8-\xff])(?!\\s+fisca)",!1,!1,!1)
v=B.b("(?<=\\d(?:\\s*\u20ac|\\s+(?:euros?|reais))?)[\\s,.]+(?:(?:e|mas|ah|ai|opa)\\s+)*(?=(?:enganei-me|me\\s+enganei|errei|corrijo|corre\xe7\xe3o|corrigindo)[\\s,]+(?:eram?|s\xe3o|foram|\xe9)?\\s*\\d)",!1,!1,!1)
u=B.b("(?:^|[\\s,.]+)(?:e\\s+|ou\\s+seja\\s+)?(?:(?:no\\s+|ao\\s+)?total|(?:isso\\s+)?(?:soma|d\xe1|deu|faz|s\xe3o)|tudo\\s+junto|ao\\s+todo)(?:\\s+(?:no\\s+total|ao\\s+todo|s\xe3o|d\xe1|deu|\xe9|de|foi|foram|um\\s+total\\s+de))*[\\s,:]+((?:R?\\$|\u20ac)?\\d[\\d.,]*)(?:\\s*\u20ac|\\s+(?:euros?|reais))?(?:\\s+(?:no\\s+total|tudo|ao\\s+todo|no\\s+todo))?\\W*$",!1,!1,!1)
t=B.b("(?<![^ ])(?:(?:a |em |por )?\\$?\\d+ (?:coisas|coisinhas|minutos?|horas?|quilometros?|km|quilos?|kilos?|kg|gramas?|g|litros?|l|ml|noites?|graus|centimetros?|cm|metros|gb|gigas|calorias|passos|pontos|paragens|estacoes|andares)(?: de(?: la| el)?)?|\\$?\\d+ (?:percent|por cento)(?: (?:de )?(?:desconto|gorjeta))?|(?<!entre )(?:somos |eramos |com |para )?\\d{1,2} (?:pessoas|amigos|amigas|adultos|colegas|convidados|criancas(?= .*\\d)))(?![^ ])",!0,!1,!1)
s=y.X
r=B.d([B.b("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){0,4}?)(?:(?:a|por|de|,) )?(\\$?\\d+) (?:cada (?:um|uma)|a unidade|por unidade|por pessoa|por cabeca|cada(?! (?:mes|semana|ano|dia|trimestre|semestre|quinzena|\\d))))(?![^ ])",!0,!1,!1),B.b("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){1,3}?)a (\\$?\\d+))(?![^ ])",!0,!1,!1),B.b("(?<![^ ])(?:(\\d{1,2}) (?:x|vezes) (?:de )(\\$?\\d+))(?![^ ])",!0,!1,!1),B.b("(?<![^ ])(?:(\\d{1,2}) (?:x|vezes) (\\$\\d+)(?! (?:em|de|por|no|na)))(?![^ ])",!0,!1,!1)],s)
q=B.b("(?<![^ ])(?:(?:linha|numero|porta|cais|iphone|ipad|ps|playstation|play|galaxy|pixel|sala|rota|autocarro|onibus|terminal|voo|episodio|temporada|parte|volume|capitulo|versao|windows|estrada|saida|corredor|bomba|tamanho|nivel|formula|andar|lote|caixa) (\\d{1,4}))(?![^ ])",!0,!1,!1)
p=B.b("^(?:para|pra)$",!0,!1,!1)
o=B.d([B.b("(?<![^ ])(?:(?:(?:e )?(?:(?:(?:(?:me )?(?:podes|pode|podias|poderia)|quero|queria|gostava de|gostaria de|preciso(?: de)?|por favor|e|tambem|depois|agora|vamos) )*(?:cria(?:r|_o)?|crie|faz|faca|fazer|adiciona(?:r)?|adicione|acrescenta(?:r)?|abre|abrir|abra|poe|coloca|nova|quero|preciso de)|em|na|numa|num|a|com|como|dentro de|(?:poe|mete|coloca|bota|aponta)(?:_o| isso| isto)? (?:em|na|numa)) )*(?:(?:uma|a|outra|minha) )?(?:nova categoria|categoria (?:nova|propria|a parte|separada|diferente))(?: (?:para (?:isso|isto))(?= |$))?(?: (?:chamada|chamado|que se chame|que se chama|com o nome|com nome|de nome|para|de|:|,|e chama_o|se chama|que seja))*(?: ((?!(?:para|pra|e|com|depois|a|em|no|na|poe|poe_o|coloca|coloca_o|bota|mete|mete_o|isso|isto|esse|essa|por|favor|tambem|ou|eh|porque|se|que|podes|pode|posso|eu|foi|era|de|outra|vez|mal|bem|certa|errada|obrigado|obrigada|melhor|nao|ja|ai|ali|agora|hoje|ontem|nova|uma|tudo|todos|todas|as|os|dois|\\^|@) )(?!(?:para|pra|e|com|depois|a|em|no|na|poe|poe_o|coloca|coloca_o|bota|mete|mete_o|isso|isto|esse|essa|por|favor|tambem|ou|eh|porque|se|que|podes|pode|posso|eu|foi|era|de|outra|vez|mal|bem|certa|errada|obrigado|obrigada|melhor|nao|ja|ai|ali|agora|hoje|ontem|nova|uma|tudo|todos|todas|as|os|dois|\\^|@)$)[a-z][^ ]*(?: (?:(?:e|de|do|da|dos|das|&) )?(?!(?:para|pra|e|com|depois|a|em|no|na|poe|poe_o|coloca|coloca_o|bota|mete|mete_o|isso|isto|esse|essa|por|favor|tambem|ou|eh|porque|se|que|podes|pode|posso|eu|foi|era|de|outra|vez|mal|bem|certa|errada|obrigado|obrigada|melhor|nao|ja|ai|ali|agora|hoje|ontem|nova|uma|tudo|todos|todas|as|os|dois|\\^|@) )(?!(?:para|pra|e|com|depois|a|em|no|na|poe|poe_o|coloca|coloca_o|bota|mete|mete_o|isso|isto|esse|essa|por|favor|tambem|ou|eh|porque|se|que|podes|pode|posso|eu|foi|era|de|outra|vez|mal|bem|certa|errada|obrigado|obrigada|melhor|nao|ja|ai|ali|agora|hoje|ontem|nova|uma|tudo|todos|todas|as|os|dois|\\^|@)$)[a-z][^ ]*(?= [,.]| $|$| (?:para|pra|e|com|depois|a|em|no|na|poe|poe_o|coloca|coloca_o|bota|mete|mete_o|isso|isto|esse|essa|por|favor|tambem|ou|eh|porque|se|que|podes|pode|posso|eu|foi|era|de|outra|vez|mal|bem|certa|errada|obrigado|obrigada|melhor|nao|ja|ai|ali|agora|hoje|ontem|nova|uma|tudo|todos|todas|as|os|dois|\\^|@) )){0,2}))?)(?![^ ])",!0,!1,!1),B.b("(?<![^ ])(?:(?:e )?(?:(?:(?:me )?(?:podes|pode|podias|poderia)|quero|queria|gostava de|gostaria de|preciso(?: de)?|por favor|e|tambem|depois|agora|vamos) )*(?:cria(?:r|_o)?|crie|faz|faca|fazer|adiciona(?:r)?|adicione|acrescenta(?:r)?|abre|abrir|abra|poe|coloca|nova|quero|preciso de) (?:(?:uma|a|outra|minha) )?categoria(?: (?:chamada|chamado|que se chame|que se chama|com o nome|com nome|de nome|para|de|:|,|e chama_o|se chama|que seja))*(?: ((?!(?:para|pra|e|com|depois|a|em|no|na|poe|poe_o|coloca|coloca_o|bota|mete|mete_o|isso|isto|esse|essa|por|favor|tambem|ou|eh|porque|se|que|podes|pode|posso|eu|foi|era|de|outra|vez|mal|bem|certa|errada|obrigado|obrigada|melhor|nao|ja|ai|ali|agora|hoje|ontem|nova|uma|tudo|todos|todas|as|os|dois|\\^|@) )(?!(?:para|pra|e|com|depois|a|em|no|na|poe|poe_o|coloca|coloca_o|bota|mete|mete_o|isso|isto|esse|essa|por|favor|tambem|ou|eh|porque|se|que|podes|pode|posso|eu|foi|era|de|outra|vez|mal|bem|certa|errada|obrigado|obrigada|melhor|nao|ja|ai|ali|agora|hoje|ontem|nova|uma|tudo|todos|todas|as|os|dois|\\^|@)$)[a-z][^ ]*(?: (?:(?:e|de|do|da|dos|das|&) )?(?!(?:para|pra|e|com|depois|a|em|no|na|poe|poe_o|coloca|coloca_o|bota|mete|mete_o|isso|isto|esse|essa|por|favor|tambem|ou|eh|porque|se|que|podes|pode|posso|eu|foi|era|de|outra|vez|mal|bem|certa|errada|obrigado|obrigada|melhor|nao|ja|ai|ali|agora|hoje|ontem|nova|uma|tudo|todos|todas|as|os|dois|\\^|@) )(?!(?:para|pra|e|com|depois|a|em|no|na|poe|poe_o|coloca|coloca_o|bota|mete|mete_o|isso|isto|esse|essa|por|favor|tambem|ou|eh|porque|se|que|podes|pode|posso|eu|foi|era|de|outra|vez|mal|bem|certa|errada|obrigado|obrigada|melhor|nao|ja|ai|ali|agora|hoje|ontem|nova|uma|tudo|todos|todas|as|os|dois|\\^|@)$)[a-z][^ ]*(?= [,.]| $|$| (?:para|pra|e|com|depois|a|em|no|na|poe|poe_o|coloca|coloca_o|bota|mete|mete_o|isso|isto|esse|essa|por|favor|tambem|ou|eh|porque|se|que|podes|pode|posso|eu|foi|era|de|outra|vez|mal|bem|certa|errada|obrigado|obrigada|melhor|nao|ja|ai|ali|agora|hoje|ontem|nova|uma|tudo|todos|todas|as|os|dois|\\^|@) )){0,2}))?)(?![^ ])",!0,!1,!1),B.b("(?<![^ ])(?:(?:em |numa |a |com |como )?(?:uma )?categoria (?:chamada|que se chame) ((?!(?:para|pra|e|com|depois|a|em|no|na|poe|poe_o|coloca|coloca_o|bota|mete|mete_o|isso|isto|esse|essa|por|favor|tambem|ou|eh|porque|se|que|podes|pode|posso|eu|foi|era|de|outra|vez|mal|bem|certa|errada|obrigado|obrigada|melhor|nao|ja|ai|ali|agora|hoje|ontem|nova|uma|tudo|todos|todas|as|os|dois|\\^|@) )(?!(?:para|pra|e|com|depois|a|em|no|na|poe|poe_o|coloca|coloca_o|bota|mete|mete_o|isso|isto|esse|essa|por|favor|tambem|ou|eh|porque|se|que|podes|pode|posso|eu|foi|era|de|outra|vez|mal|bem|certa|errada|obrigado|obrigada|melhor|nao|ja|ai|ali|agora|hoje|ontem|nova|uma|tudo|todos|todas|as|os|dois|\\^|@)$)[a-z][^ ]*(?: (?:(?:e|de|do|da|dos|das|&) )?(?!(?:para|pra|e|com|depois|a|em|no|na|poe|poe_o|coloca|coloca_o|bota|mete|mete_o|isso|isto|esse|essa|por|favor|tambem|ou|eh|porque|se|que|podes|pode|posso|eu|foi|era|de|outra|vez|mal|bem|certa|errada|obrigado|obrigada|melhor|nao|ja|ai|ali|agora|hoje|ontem|nova|uma|tudo|todos|todas|as|os|dois|\\^|@) )(?!(?:para|pra|e|com|depois|a|em|no|na|poe|poe_o|coloca|coloca_o|bota|mete|mete_o|isso|isto|esse|essa|por|favor|tambem|ou|eh|porque|se|que|podes|pode|posso|eu|foi|era|de|outra|vez|mal|bem|certa|errada|obrigado|obrigada|melhor|nao|ja|ai|ali|agora|hoje|ontem|nova|uma|tudo|todos|todas|as|os|dois|\\^|@)$)[a-z][^ ]*(?= [,.]| $|$| (?:para|pra|e|com|depois|a|em|no|na|poe|poe_o|coloca|coloca_o|bota|mete|mete_o|isso|isto|esse|essa|por|favor|tambem|ou|eh|porque|se|que|podes|pode|posso|eu|foi|era|de|outra|vez|mal|bem|certa|errada|obrigado|obrigada|melhor|nao|ja|ai|ali|agora|hoje|ontem|nova|uma|tudo|todos|todas|as|os|dois|\\^|@) )){0,2}))(?![^ ])",!0,!1,!1)],s)
s=B.d([B.b("(?<![^ ])(?:(?:(?:poe|mete|coloca|bota|aponta|muda|passa|anota)(?:_o)?(?: isso| isto| tudo| me)? )?(?:(?:em|na|a|a_|como|para|pra|da|de) )?(?:a )?categoria (?:eh |seria |devia ser |a |de |, )?((?!(?:para|pra|e|com|depois|a|em|no|na|poe|poe_o|coloca|coloca_o|bota|mete|mete_o|isso|isto|esse|essa|por|favor|tambem|ou|eh|porque|se|que|podes|pode|posso|eu|foi|era|de|outra|vez|mal|bem|certa|errada|obrigado|obrigada|melhor|nao|ja|ai|ali|agora|hoje|ontem|nova|uma|tudo|todos|todas|as|os|dois|\\^|@) )(?!(?:para|pra|e|com|depois|a|em|no|na|poe|poe_o|coloca|coloca_o|bota|mete|mete_o|isso|isto|esse|essa|por|favor|tambem|ou|eh|porque|se|que|podes|pode|posso|eu|foi|era|de|outra|vez|mal|bem|certa|errada|obrigado|obrigada|melhor|nao|ja|ai|ali|agora|hoje|ontem|nova|uma|tudo|todos|todas|as|os|dois|\\^|@)$)[a-z][^ ]*(?: (?:(?:e|de|do|da|dos|das|&) )?(?!(?:para|pra|e|com|depois|a|em|no|na|poe|poe_o|coloca|coloca_o|bota|mete|mete_o|isso|isto|esse|essa|por|favor|tambem|ou|eh|porque|se|que|podes|pode|posso|eu|foi|era|de|outra|vez|mal|bem|certa|errada|obrigado|obrigada|melhor|nao|ja|ai|ali|agora|hoje|ontem|nova|uma|tudo|todos|todas|as|os|dois|\\^|@) )(?!(?:para|pra|e|com|depois|a|em|no|na|poe|poe_o|coloca|coloca_o|bota|mete|mete_o|isso|isto|esse|essa|por|favor|tambem|ou|eh|porque|se|que|podes|pode|posso|eu|foi|era|de|outra|vez|mal|bem|certa|errada|obrigado|obrigada|melhor|nao|ja|ai|ali|agora|hoje|ontem|nova|uma|tudo|todos|todas|as|os|dois|\\^|@)$)[a-z][^ ]*(?= [,.]| $|$| (?:para|pra|e|com|depois|a|em|no|na|poe|poe_o|coloca|coloca_o|bota|mete|mete_o|isso|isto|esse|essa|por|favor|tambem|ou|eh|porque|se|que|podes|pode|posso|eu|foi|era|de|outra|vez|mal|bem|certa|errada|obrigado|obrigada|melhor|nao|ja|ai|ali|agora|hoje|ontem|nova|uma|tudo|todos|todas|as|os|dois|\\^|@) )){0,2}))(?![^ ])",!0,!1,!1)],s)
n=B.b("(?:para (?:isso|isto|esse|essa)|e (?:poe|coloca|mete)(?:_o)?(?: isso| isto)? (?:la|ai|nela)|por favor)(?= |$)",!0,!1,!1)
m=B.b("(?: |^)(?:e|tambem|depois|[.,]) ?>|>(?:e |tambem |quero |podes |pode |cria|crie|faz|por favor |nova |uma )",!0,!1,!1)
l=B.b("(?<![^ ])(?:(?:(?:, |\\. |ai |ah |opa |ups |mas |espera |bom |bem |oh )*)(?:nao(?! (?:sei|me lembro|lembro|estou|esta_|tenho|ha|tinha|eh (?:fix[oa]|recorrente|mensal|muito|caro|barato)|foi (?:muito|nada|caro|barato|mau)|passa|passou|importa|conta|quero|faz mal|preciso|a|o|as|os|lhe))|desculpa|desculpe|perdao|digo|quer dizer|quero dizer|queria dizer|quis dizer|ou melhor|melhor dizendo|alias|me enganei|enganei me|enganei|engano(?: meu)?|me confundi|confundi me|errei|erro|corrijo|corrigindo|correcao|retifico|minto|mentira|(?:esta_|esta|estava|foi) (?:mal|errado|errada)|eh incorreto|nao esta_ (?:certo|correto)|que nada)(?: (?:nao|desculpa|desculpe|perdao|digo|quero dizer|quer dizer|espera|, |que(?= (?:eram?|foram|sao|foi))|isso nao|eh mentira))*)(?![^ ])",!0,!1,!1)
k=B.b("(?<![^ ])(?:(?:na real|espera(?: ai| la)?|espere|um momento|um segundo|so um segundo|calma|perai|pera\xed|deixa(?: me)? (?:ver|pensar)|deixe me ver|na verdade|na realidade|afinal|bom|bem|pensando (?:bem|melhor))(?: (?:,|espera|eh|bem|bom|deixa me ver))*)(?![^ ])",!0,!1,!1)
j=B.b("(?<![^ ])(?:(?:, )?(?:que )?nao (?:(?:(?:eh|era|eram|foi|foram|sao|custou|custaram|ficou|deu)|estive) )?(?:(?:em|no|na|o|a|do|da|de|ao|um|uma) )*([a-z][^ ]*)(?: (?:,|mas|sim|foi|era|eh|em|no|na|o|a))*)(?![^ ])",!0,!1,!1)
i=B.aI(["numerario","paypal","pay pal","conta corrente","conta a ordem","conta poupanca","cartao de credito","cartao de debito","dinheiro vivo"],y.N)
h=B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(?:de|do|da|desde|com|no|na|em|pelo|pela|via|por)\\s+(?:o\\s+|a\\s+|(?:meu|minha)\\s+)*(paypal|revolut|n26|cgd|bcp|millennium|bpi|santander|novo banco|montepio|activobank|moey|bankinter|openbank|wise|vivid|bunq|klarna|nubank|ita\xfa|itau|bradesco|banco do brasil|banco inter|c6 bank|picpay|mercado pago|pagbank|apple pay|google pay|mb way|mbway|mealheiro|cofrinho|carteira|(?:conta|cart\xe3o)\\s+(?!de|do|da|e|a|em|no|na|com|por|para|corrente)[a-z\xe0-\xf6\xf8-\xff]{3,})(?![a-z\xe0-\xf6\xf8-\xff])",!1,!1,!1)
g=$.e_r()
f=$.e_w()
e=B.b("(?<![a-z])(?:\\$?\\d+ (?:de|do|da|dos|das) (?:minha |meu |meus |um |uma )*(?:mae|pai|mama|papa|avo|avos|pais|tia|tio|tios|irma|irmao|mulher|marido|esposa|esposo|namorad[oa]|sogr[oa]|sogros|filh[oa]|prim[oa]|chefe|patrao|amig[oa]|vizinh[oa]|colega|cliente|inquilin[oa]|financas|empresa|trabalho|madrinha|padrinho)|^(?:de|do|da|dos|das) (?:minha |meu |meus )*(?:mae|pai|mama|papa|avo|avos|pais|tia|tio|tios|irma|irmao|mulher|marido|esposa|esposo|namorad[oa]|sogr[oa]|sogros|filh[oa]|prim[oa]|chefe|patrao|amig[oa]|vizinh[oa]|colega|cliente|inquilin[oa]|financas|empresa|trabalho|madrinha|padrinho) \\$?\\d+)(?![a-z])",!0,!1,!1)
d=B.b("(?<![a-z])(?:ganhei \\d{4}(?= (?:este|esse) mes| \\^|$)|(?:recebi|recebemos|recebido)(?! (?:um |uma |mais |de volta )*(?:pix|transferencia|mbway|prenda|presente|de volta)|(?: [^ ]+)* (?:de|do|da|dos|das) (?!salario|ordenado|empresa|trabalho|patrao|chefe|cliente|vencimento)[a-z])|me (?:pagaram|pagam|depositaram)|(?:pagaram|depositaram) me|(?:caiu|entrou|pingou))(?![a-z])",!0,!1,!1)
a0=B.b("(?<![a-z])(?:quase (?:comprei|gastei|que comprei)|ia (?:comprar|gastar|pagar)|nao (?:comprei|gastei|paguei|comprou)|em vez de pagar|(?:antes|normalmente|originalmente) (?:custava|eh|vale|valia|custa|era|eram)|custavam?|teria (?:custado|pago))(?![a-z])",!0,!1,!1)
a1=B.b("(?<![a-z])gorjetas?(?![a-z])",!0,!1,!1)
a2=$.d7V()
a3=B.b("(?<![a-z])(?:levantei|levantado|levantar|levanta|levantou|levantamos|levantamento|saquei|sacado|sacar|sacamos|saque|saca|retirei|retirado|retirar|retirada|tirei|tirar|tiramos|multibanco|multicaixa|atm|caixa (?:eletronico|automatico))(?![a-z])",!0,!1,!1)
a4=B.b("(?<![a-z])(?:depositei|depositado|depositar|deposito|deposita|depositamos)(?![a-z])",!0,!1,!1)
a5=B.b("(?<![a-z])(?:carreguei|carregado|carregar|carregamento|carrega|recarreguei|recarregado|recarregar|recarga|recarrega)(?![a-z])",!0,!1,!1)
a6=B.b("(?<![a-z])(?:passa|passei|passar|passo|passado|passe|move|movi|mover|movido|transfere|transferi|transferir|transfira|transferido|transferencia|envia|enviei|enviar|enviado|mete|meti|meter|metido|manda|mandei|mandar|mandado|poe|pus|por_|coloca|coloquei|colocar|coloque|bota|botei|botar|joga|joguei|muda|mudei|guarda|guardei|guardar|guardado|separa|separei|separar|poupa|poupei|poupar|poupado|economizei|junta|juntei|investi|investido|investir|apliquei|aplicar|levantei|levantado|saquei|sacado|saca|sacar|tirei|tira|tirar|retirei|vai|vao|foi|foram|adiciona|adicionei|acrescenta)(?![a-z])",!0,!1,!1)
a7=B.b("(?<![a-z])(?:poupei|poupar|poupado|poupa|economizei|economizar|economizado|guardei|guardar|guardado|guarda|separei|separar|separa|de (?:parte|lado))(?![a-z])",!0,!1,!1)
a8=B.b("(?:^| )(?:outr[oa]s(?= \\$?\\d)|mais (?=\\$?\\d)|outra vez|de novo|novamente|mais uma vez|(?:o )?mesmo(?= \\^|$)|a mesma coisa|igual (?=ontem|\\^)|(?:mais |outro |outra )(?:um|uma|igual))(?= |$)",!0,!1,!1)
a9=B.b("(?:^| )(?:todos|(?:as|os) (?:dois|duas|tres|quatro|2|3|4)|amb[oa]s|tod[oa]s?(?: eles| elas)?|tudo(?: isso| isto)?)(?: (?:foram|foi|era|eram|sao|o|a|paguei|pagos|pago|coisas|em|com|no|na|por|de|do|da))* [\\^@%](?= |$)",!0,!1,!1)
b0=B.b("^(?:(?:e|mas|que|ah|olha|entao|eh) )*(?:(?:isso|isto|esse|essa|este|esta|aquilo|esses|essas) (?:se )?(?:foi|era|eram|eh|sao|foram|paguei|vai|poe|em|na|no) |(?:foi|foram|era|eh|sao) (?:\\^|@|%|(?:em|com|no|na|do|da|de) @|um presente|uma prenda|uma receita|um rendimento|um gasto|uma despesa)|(?:eram|foram|sao) \\$?\\d+ $|(?:os|as) (?:dois|duas|tres|quatro|2|3|4) (?:\\^|@|foi|foram|eram|sao|em|com|no|na|do|da|de|mal|estao|errad|a meias)|todos (?:\\^|@|foi|foram|eram|sao|com|em|no|na|por|estao|errad)|amb[oa]s |(?:tod[oa]s?|tudo) (?:\\^|@|foi|foram|isso|em @|com @|na @|no @|com cartao)|(?:apaga|apagar|apague|apaga_o|tira|tirar|tire|tira_o|elimina|eliminar|elimina_o|remove|remover|remova|remove_o|exclui|excluir|exclua|exclui_o|cancela|cancelar|cancele|cancela_o|anula|anular|anula_o|esquece|esqueca|esquece_o|desfaz|desfaca|risca|descarta|deixa so|deixa apenas|deixa somente|fica so) |(?:muda|mude|muda_o|altera|altere|altera_o|troca|troque|corrige|corrija|corrige_o|poe_o|coloca_o|mete_o|bota_o|aponta_o|passa_o|deixa_o|poe isso|poe isto|coloca isso|coloca isto|bota isso|mete isso|passa isso|poe que|faz que) |(?:pago |pagamos |dividimos |dividido |divide |divide_o |a dividir |rachado |rachamos |racha )?(?:a_? meias|meio a meio)|(?:dividimos |dividido |divide_o |divide |dividi |a dividir |a repartir |rachado |rachamos |racha |rachei |partilhado |compartilhado )(?:entre|com|por|em)|entre \\d+ (?:[,.]|$|pessoas)|(?:so )?(?:a )?metade |\\d+ a (?:mais|menos) $|\\d+ (?:mais|menos) $|(?:mais|menos) \\d+ $|(?:disso|disto|desses|destes|dessa|da\xed|dai|dos quais|das quais|deles|do qual) |\\$?\\d+ (?:disso|desses|deles|dos quais|(?:eram|foram|sao) (?:de|do|da|para|pra))|(?:o|a) (?:primeir[oa]|segund[oa]|terceir[oa]|ultim[oa]|outr[oa]) (?:foi|era|eh|sao|foram|eram|em|com|no|na|\\^|@))",!0,!1,!1)
b1=D.dM("de do da apaga tira elimina remove exclui cancela anula muda altera troca corrige poe coloca bota em no na por com para pra deixa so a ao o os as que nao esquece menos e tambem exceto salvo tudo todo todos todas ambos ambas dois duas dividimos dividido divide divide_o dividi rachamos rachado partilhado pago pagamos mete passa aponta anota deixa")
b2=B.b("^(?:(?:e|mas|bom|bem|entao|tambem|eh|ah|ok|olha|sim|ne|por favor|podes|pode|podias|pronto|ta|que|me|desculpa) )+(?=.)",!0,!1,!1)
b3=B.b("(?:^| )(?:(?:os|as) (?:dois|duas|tres|quatro|2|3|4)(?: coisas| compras| gastos)?(?! (?:primeir|ultim))|todos|amb[oa]s(?: as coisas)?|(?:tod[oa]s?|tudo)(?: (?:os|as) (?:gastos|compras|movimentos|despesas|lancamentos|anteriores)| eles| elas| isso| isto)?)(?= |$)",!0,!1,!1)
b4=B.b("(?:^| )(?:apaga(?:r|_o)?|apague|apagas|(?<!la )(?<!comer )fora(?! (?:de|da|do) )|tira(?:r|_o)?|tire|tiras|elimina(?:r|_o)?|elimine|remove(?:r|_o)?|remova|exclui(?:r|_o)?|exclua|deleta(?:r)?|cancela(?:r|_o)?|cancele|anula(?:r|_o)?|anule|esquece(?:r|_o)?|esqueca|risca(?:_o)?|descarta(?:_o)?|suprime|nao (?:o |a |os |as )?(?:apontes|contes|adiciones|metas|ponhas|registes|guardes|conta|registre|coloque|anote|lance)|nao quero (?:isso|esse|essa)|ja (?:o |a )?(?:tinha|tenho|estava|esta_|esta) (?:apontad[oa]|post[oa]|registad[oa]|registrad[oa]|lancad[oa]|anotad[oa]))(?= |$)",!0,!1,!1)
b5=B.b("^(?:nao )?(?:desfaz(?:er|_o)?|desfaca|volta atras|volta(?: tudo)?|para tras|recupera(?:_o)?(?: isso)?|como (?:estava|antes)|deixa(?:_o)?(?: isso)? como estava(?: antes)?|deixa(?:_o)? assim|nao (?:o |a |os |as )?(?:apagues|tires|mudes|elimines|apague|tire|exclua)|(?:volta a por_?|poe de volta|coloca de volta)(?: isso)?)$",!0,!1,!1)
b6=B.b("^(?:comeca(?:r|mos)? de novo|comeca(?:r)? do zero|do zero|recomeca(?:r)?|(?:apaga|apague|tira|tire|elimina|remove|exclui|esquece|limpa)(?:_o)? tudo|(?:apaga|limpa|esvazia) a lista)$",!0,!1,!1)
b7=B.D(y.g,y.i)
for(b8=C.dNV.gdr(),b8=b8.gH(b8);b8.k();){b9=b8.gu()
b7.m(0,B.b("(?:^| )(?:o|a|ao|do|da|no|na)(?: (?:gasto|compra|movimento|despesa|lancamento|valor))? (?:"+b9.a+")(?: (?:gasto|compra|movimento|despesa|lancamento|valor|coisa|que (?:disse|eu disse|falei)))?(?= |$)",!0,!1,!1),b9.b)}return new A.adc(new D.H6(c0,c1,c2,c3,c4),c5,c6,c7,x,w,v,u,t,r,q,p,o,s,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,B.b("(?:^| )(?:o|a|os|as) (?:de|dos) (\\$?\\d+)(?= |$)",!0,!1,!1),B.b("(?:^| )ref (?:(?:na verdade|afinal|tambem|so|me|nao|!|eu|isso) )*(?:foi|foram|era|eram|eh|sao|custou|custaram|custava|ficou|ficaram|saiu|deu|paguei|pago|vai|vao|custa|a \\d|a \\$|por \\d|por \\$|devia|deveria)(?= |$)|^(?:muda|mude|altera|altere|corrige|corrija|poe|coloca|coloque|bota|move|mete|passa|faz|marca|troca) ",!0,!1,!1),B.b("(?: |^)(?:menos|exceto|salvo|a excecao de|com excecao de|tirando)(?: o| a| os| as| do| da| de)* ([a-z].+)$",!0,!1,!1),B.b("^(?:deixa|fica|guarda|aponta|mantem)(?:_o)? (?:so|apenas|somente|com)|^(?:so|apenas|somente) ",!0,!1,!1),B.b("^(?:e )?(?:ref ?)+(?:foi |foram |vai |eh )?(?:tambem|igual|o mesmo|a mesma coisa|tampouco)$|^(?:tambem|igual) (?:ref ?)+$",!0,!1,!1),B.b("^(?:(?:isso|isto|esse|essa|este|esta|aquilo|esses|essas|ele|ela) |(?:foi|foram|era|eram|eh|sao|custou|custaram|ficou|deu|saiu|seria)(?= )|(?:(?:poe|coloca|coloque|bota|mete|muda|mude|altera|altere|corrige|corrija|deixa|passa|aponta|anota|marca|sobe|baixa|move|troca)(?:_o| isso| isto| ele| ela| esse| essa)|muda|mude|altera|altere|corrige|corrija|poe que|que sejam?|que foram|que eram|(?:paguei |pago )?(?:so )?(?:a )?minha parte|paguei_o|paguei isso|comprei_o|comprei isso)(?= )|(?:pago|pagos|paga|paguei|pagamos) (?:(?:em|com|por|no|na|do|da|de|pelo|pela) @|@|\\^))",!0,!1,!1),B.b("(?<![^ ])(?:(?:(?:poe|coloca|coloque|bota|mete|muda|mude|altera|altere|corrige|corrija|deixa|passa|aponta|anota|marca|sobe|baixa|move|troca))_o|(?:poe|coloca|coloque|bota|mete|passa|deixa) (?:isso|isto|ele|ela|esse|essa)|isso|isto|esse|essa|esses|essas|ele|ela|muda|mude|altera|altere|corrige|corrija)(?![^ ])",!0,!1,!1),B.b("^(?:(?:eh|era|foi|isso|esta_|esta) )*(?:ao contrario|o contrario|na outra direcao|no outro sentido|vice versa|vice-versa|invertido|trocado|ao inverso)$",!0,!1,!1),B.b("^\\W*(?:e\\s+)?agora(?:\\s+(?:s\xe3o|\xe9|custa|pago))?(?=\\s+\\d)|(?<![a-z\xe0-\xf6\xf8-\xff])(?:(?:segundo|conforme|vi|vejo|ver|olhando|agora|afinal|d[eo]\\s+acordo\\s+com|pel[oa]|n[oa]|[oa]|meu|minha)\\s+)+(?:(?:total|app|aplica\xe7\xe3o|site|extrato)\\s+d[oa]\\s+)?(?:app|aplicativo|aplica\xe7\xe3o|site|p\xe1gina|extrato|banco|tal\xe3o|recibo|fatura|nota|cupom|papel|bomba|caixa|m\xe1quina|maquininha|comanda|tax\xedmetro|(?<=(?:na|minha)\\s+)conta)(?!\\s+d[eoa]\\s+[a-z])(?:\\s+(?:(?:diz|dizia|mostra|mostrava|marca|marcava|aparecem?|apareceu|est\xe1|estava|est\xe3o|deu|cobrou|cobrou-me|saiu|sa\xedram|veio|vieram|\xe9\\s+de|era\\s+de)(?:\\s+que)?))?(?![a-z\xe0-\xf6\xf8-\xff])|(?<![a-z\xe0-\xf6\xf8-\xff])(?:me\\s+)?(?:cobraram|cobrou|levaram|levou|saiu(?!(?:-me)?\\s+mais\\s)|sa\xedram|ficou|ficaram|veio|vieram)(?:-me)?(?![a-z\xe0-\xf6\xf8-\xff])|(?<![a-z\xe0-\xf6\xf8-\xff])(?:(?:me\\s+)?(?:enganei|confundi|equivoquei)(?:-me)?|errei)(?:\\s+(?:n[oa]|com\\s+[oa]|d[eo])\\s+(?:valor|n\xfamero|pre\xe7o|montante|conta))?(?![a-z\xe0-\xf6\xf8-\xff])|(?<![a-z\xe0-\xf6\xf8-\xff])(?:disse|pus|tinha\\s+dito|lembrava-me|lembrei-me|anotei)\\s+mal(?![a-z\xe0-\xf6\xf8-\xff])|(?<![a-z\xe0-\xf6\xf8-\xff])(?:n\xe3o\\s+)?me\\s+lembrava\\s+bem(?![a-z\xe0-\xf6\xf8-\xff])|(?<![a-z\xe0-\xf6\xf8-\xff])(?:estou\\s+a\\s+ver|estou\\s+vendo)(?:\\s+(?:aqui|agora))?(?:\\s+que)?(?![a-z\xe0-\xf6\xf8-\xff])|(?<![a-z\xe0-\xf6\xf8-\xff])(?:paguei\\s+a\\s+mais|saiu(?:-me)?\\s+mais\\s+(?:barato|caro))(?![a-z\xe0-\xf6\xf8-\xff])|(?<![a-z\xe0-\xf6\xf8-\xff])(?:pensava|achava|pensei|achei|julgava)\\s+que\\s+(?:eram?|foram|foi|tinha\\s+sido)(?:\\s+((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?)?(?:[\\s,]+mas)?(?![a-z\xe0-\xf6\xf8-\xff])|(?<![a-z\xe0-\xf6\xf8-\xff])(?:acabei\\s+de\\s+ver|agora\\s+que\\s+(?:vejo|penso)(?:\\s+(?:bem|melhor))?|na\\s+realidade|na\\s+verdade|na\\s+real|pelos\\s+vistos|parece\\s+que|(?:o\\s+)?pre\xe7o\\s+(?:subiu|aumentou|baixou)|ao\\s+certo|mais\\s+exatamente|exatamente|com\\s+(?:as\\s+)?taxas?|(?:erro|culpa|falha)\\s+(?:meu|minha)|ups|opa|ai|afinal(?!\\s+n\xe3o)|no\\s+fim|mais\\s+para|quase|agora\\s+cobram|(?:o\\s+)?(?:pre\xe7o|valor|total|montante)(?:\\s+(?:final|cert[oa]|corret[oa]|exat[oa]|real|com\\s+(?:bebidas|tudo|iva|taxas)))?\\s+(?:era|\xe9|foi|s\xe3o|eram|foram)|(?:a\\s+)?etiqueta\\s+(?:diz|dizia)|arredonda(?:do)?(?:\\s+(?:para|pra)|(?=\\s+\\d))|redondos|certos|certinhos)(?![a-z\xe0-\xf6\xf8-\xff])",!1,!1,!1),B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(?:paguei|pago|dei|nota\\s+de|levantei|saquei|multibanco\\s+\\d|em\\s+vez|antes|troco|volta|devol[a-z\xe0-\xff]+|gorjeta|menos|mais(?!\\s+(?:exatamente|para))|desconto|cada|pessoas?|minutos?|horas?|deposit[a-z\xe0-\xff]+|recebi|sal\xe1rio|ordenado|transferi)(?![a-z\xe0-\xf6\xf8-\xff])|%",!1,!1,!1),B.b("^\\W*(?:(?:n\xe3o|ah|mas|espera|isso|essa|a\\s+gorjeta|o\\s+servi\xe7o)[\\s,]+)*(?:j\xe1\\s+)?(?:estavam?|est\xe1|est\xe3o|ia|vinha|vinham)\\s+(?:j\xe1\\s+)?(?:inclu\xedd[oa]s?|inclus[oa]s?|dentro|metid[oa]s?)\\W*$",!1,!1,!1),$.e_u(),$.e_t(),B.b("(?:^| )(?:troca|troque|inverte|inverta) (?:os (?:dois )?)?(?:valores|precos|montantes|numeros)(?= |$)|^(?:os (?:valores|precos) )?(?:estao|esta_) (?:ao contrario|trocados)$",!0,!1,!1),B.b("(?:^| )(?:(?:divid\\w+|repart\\w+|rach\\w+|partilh\\w+|compartilh\\w+|pag[oa]|pagamos|a dividir|a repartir|somos|eramos)(?: \\S+){0,3}? (?:entre|em|por|para)(?: [oa]s)? (\\d+)|entre(?: [oa]s)? (\\d+)|a_? meias|meio a meio|(?:so )?(?:a )?metade|(?:divid\\w+|repart\\w+|rach\\w+|partilh\\w+|compartilh\\w+))(?= |$)",!0,!1,!1),B.b("^(?:(?:e|o|poe|aponta|coloca|adiciona) )*(?:outra vez|(?:o )?mesmo(?: outra vez| de novo)?|a mesma coisa(?: de novo| outra vez)?|de novo|novamente|mais uma vez|2 vezes|duas vezes|mais um|mais uma|mais um igual|outro igual|outra igual|repete(?:_o)?|repita|duplica(?:_o)?|duplique)(?: \\^)?$",!0,!1,!1),B.b("\\d (?:a mais|mais|extra|de gorjeta|adicionais)(?= |$)|(?:^| )(?:mais|soma(?:_o)?|acrescenta(?:_o)?|adiciona(?:_o)?|junta(?:_o)?) (?:outros |uns )?\\$?\\d+|gorjeta (?:de )?\\$?\\d+",!0,!1,!1),B.b("\\d (?:a menos|menos|de desconto)(?= |$)|(?:^| )(?:menos|subtrai|desconta(?:_o)?|tira(?:_o)?) (?:outros |uns )?\\$?\\d+|(?:desconto|vale|cupao|cupom) (?:de )?\\$?\\d+",!0,!1,!1),B.b("^[^\\d$]*\\$?\\d+ (?:e |, )?(?:nao|em vez de|em lugar de|ao inves de) ",!0,!1,!1),B.b("(?:^| )(?:nao|em vez de|em lugar de|ao inves de|de) (?:sao |eram |foram |foi |eh |era )?\\$?\\d+(?: mas| sim)*|\\d (?:para|pra|mas) \\$?\\d+",!0,!1,!1),B.b("(?:^| )(?:certos|certinhos|exatos|exatamente|no total|ao todo|melhor|poe|coloca|deviam? ser|deveriam? ser|tinham? de ser|tinham? que ser)(?= |$)",!0,!1,!1),B.b("^(?:disso|disto|desses|destes|dessa|dai|dos quais|das quais|deles|do qual|desse valor|desse total)(?: |$)|^(?:incluid[oa]s?|inclui|incluindo) |^\\$?\\d+ (?:disso|desses|deles|dos quais|(?:eram|foram|sao|foi) (?:de|para|pra|por|do|da))(?= )",!0,!1,!1),B.b("(?:^| )(?:uma receita|receita|uma entrada|um rendimento|rendimento|uma devolucao|um reembolso|(?:deram|pagaram) me|me (?:deram|pagaram))(?= |$)",!0,!1,!1),B.b("(?:^| )(?:um gasto|gasto|uma despesa|despesa|uma saida)(?= |$)",!0,!1,!1),B.b("(?:^| )(?:arredonda(?:_o)?|arredonde|arredondado|arredondar)(?= |$)",!0,!1,!1),B.b("^(?:(?:(?:poe|coloca|coloque|bota|mete|muda|mude|altera|altere|corrige|corrija|deixa|passa|aponta|anota|marca|sobe|baixa|move|troca)(?:_o)?|vai|vao|eh|sao|isso|isto|era|devia|deveria|ser|ir|conta|melhor|ele|ela|o|a) )*(?:em|na|no|a_|como|dentro de|para|pra)(?= )",!0,!1,!1),B.b("^(?:(?:chama_o|chama|se chama|chama se|que se chame|chamada|que seja|eh|seria|melhor|com o nome|de nome|para|poe) )*((?:[a-z][^ ]+)(?: (?:e |de |do |da )?[a-z][^ ]+)?)$",!0,!1,!1),D.dM("mal incorreto errado errada errados erradas enganado erro certo certa correto correta muda mude muda_o altera altere altera_o troca troque corrige corrija corrige_o poe_o coloca_o coloca coloque mete_o bota_o aponta_o passa_o deixa_o deixa poe passa move faz marca marca_o categoria gasto compra despesa lancamento movimento entrada entradas_ lista deve devia deveria ser vez vezes meias metade entre dividido divide dividimos divide_o dividir rachar rachado partilhado compartilhado partilhar pagamos desconto vale cupao cupom gorjeta incluido incluida inclui incluindo iva certos certinhos exatos arredonda arredonda_o receita rendimento reembolso devolucao estorno adiciona soma acrescenta tira tira_o perfeito genial otimo fixe legal porreiro bacana beleza divertido fome calor frio chuva lindo cuidado problema momento seguro duvida culpa brincadeira verdade bastante cheio cheia enganei confundi carissimo carissima cartao tivemos data\nlembro lembrei sabia parece talao recibo_ valor melhor chama_o chama chamada repete duplica parte partir sozinho delicia\nsobe_o baixa_o sobe baixa\n"),B.b("(?<![a-z\xe0-\xf6\xf8-\xff'])(?:e|ou|o|a|os|as|de|do|da|dos|das|em|no|na|nos|nas|num|numa|um|uma|uns|umas|meu|minha|com|por|pelo|pela|para|pra|pro|ao|aos|\xe0|\xe0s|at\xe9|desde|sobre|entre|que|cada|todos|todas|todo|toda|mais|menos|h\xe3|hum|hmm|n\xe3o|desculpa|desculpe|digo|espera|mas|depois|tamb\xe9m|al\xe9m|foi|foram|era|eram|s\xe3o|\xe9|gastei|paguei|comprei|custou|apaga|tira|elimina|remove|muda|corrige|p\xf5e|coloca|bota|cria|criar|adiciona|nova|novo|categoria|chamada|quase|uns|gasto|pago|comprado|devolvido|nota|esta|este|essa|esse|me|lhe|disso|desses|dos\\s+quais|deram|deu|(?:deram|deu|pagou|pagaram|devolveu|devolveram)[-\\s](?:me|nos))[\\s.,!?\u2026]*$",!1,!1,!1),B.b("(?:^| )(?:junta(?:_o|r)?(?: tudo)?|junte|une(?:_o)?|num so|numa so|em um so|em uma so|agrupa(?:_o)?)(?= |$)",!0,!1,!1),B.b("^(?:nao )?(?:deixa(?:_o)?(?: (?:ficar|estar|la|ai|isso))*|melhor nao|nao (?:o |a |os |as )?(?:apagues|apague|tires|tire)|afinal nao|mantem)$",!0,!1,!1),B.b("^\\W*(?:e|de|do|da|dos|das|ao|aos|\xe0|\xe0s|em|no|na|nos|nas|com|por|pelo|pela|para|pra|pro|passad[oa]|desde|at\xe9|que|a\\s+partir)\\s",!1,!1,!1),B.b("^\\W*(?:(?:h\xe3|hum|hmm|ent\xe3o|e|isso|foram|foi|eram|era|s\xe3o|\xe9|por|uns|acho|que|custou|custaram|ficou|em|como|deu)\\W+)*(?:\u20ac\\s*|R\\$\\s*)?\\d+(?:[.,\\s]\\d{1,2})?\\s*(?:\u20ac|euros?|reais)?(?:\\s*(?:e\\s+)?\\d{1,2}(?:\\s*(?:c\xeantimos|centavos))?)?(?:\\W+(?:acho|por favor|mais ou menos))*\\W*$",!1,!1,!1),B.b("^\\W*(?:(?:at\xe9\\s+|desde\\s+|por\\s+volta\\s+d)?[\xe0a]s|pelas|umas)\\s+(?:\\d{1,2}(?:[:.h]\\d\\d)?|uma|duas|tr\xeas|quatro|cinco|seis|sete|oito|nove|dez|onze|doze)(?:\\s*h(?:oras)?)?(?:\\s+(?:e|menos)\\s+(?:meia|um\\s+quarto|quarto|quinze|trinta))?(?:\\s+(?:da\\s+(?:manh\xe3|tarde|noite)|com\\s+(?:[oa]\\s+)?\\S+|n[oa]\\s+\\S+(?:\\s+\\S+)?))?\\W*$",!1,!1,!1),B.b("^\\W*(?:(?:e|mas)\\s+)?(?:d?a|na|para\\s+a|pra)\\s+pr\xf3xima(?:\\s+vez)?(?![a-z\xe0-\xff])(?!\\s+(?:semana|settimana|mes)).*$|^\\W*(?:(?:espera|espere|a\xed|l\xe1|um|s\xf3|momento|segundo|calma|deixa(?:-me)?|deixe-me|ver|pensar|h\xe3+|hum+|hm+|ah|bom|bem|ent\xe3o|quanto\\s+(?:era|foi|custou)|que\\s+mais|o\\s+que\\s+mais|como\\s+era|ok|obrigad[oa]|j\xe1\\s+est\xe1|\xe9\\s+tudo|\xe9\\s+s\xf3|\xe9\\s+isso|mais\\s+nada|pronto|s\xf3\\s+isso|t\xe1)\\W*)+$|^\\W*(?:(?:sim|n\xe3o|ai|olha|amor|querid[oa]|m\xe3e|pai|filh[oa]|mor)\\W+)*(?:(?:j\xe1|agora)\\s+vou|vou\\s+j\xe1|t\xf4\\s+indo|j\xe1\\s+te\\s+ligo|ligo-te(?:\\s+(?:j\xe1|logo|depois|mais\\s+tarde))?|te\\s+ligo(?:\\s+(?:j\xe1|logo|depois|mais\\s+tarde))?|amor|querid[oa]|o\\s+que\\s+dizes|n\xe3o\\s+te\\s+ou\xe7o|est\xe1s?\\s+(?:a\\s+ouvir|me\\s+ouvindo)|t\xe1\\s+me\\s+ouvindo)\\W*$|^\\W*(?:(?:em|na|no|a|ao|\xe0)\\s+)?(?:o\\s+|a\\s+)?(?:linha|cais|bomba|porta|port\xe3o|fila|lugar|assento|quarto|andar|corredor|caixa|sa\xedda|plataforma|senha)\\s+(?:n\xfamero\\s+)?\\d{1,3}(?:\\W+por\\s+favor)?\\W*$|^\\W*(?:(?:em|na|no|a|ao|\xe0)\\s+)?(?:(?:o\\s+|a\\s+)mesa\\s+\\d{1,2}(?:\\W+por\\s+favor)?|mesa\\s+\\d{1,2}\\W+por\\s+favor)\\W*$|^[^\\d]*(?<![a-z\xe0-\xff])(?:tem|t\xeam|tenho|faz|fazem|fa\xe7o)\\s+\\d{1,2}\\s+anos\\W*$|^[^\\d]*(?<![a-z\xe0-\xff])(?:est\xe3o|est\xe1|fazem|faz)\\s+\\d{1,2}\\s+graus.*$|^[^\\d]*(?<![a-z\xe0-\xff])(?:olha|v\xea|t\xf4\\s+indo)\\W[^\\d]*\\d{1,2}\\s+(?!euros?|reais|paus|c\xeantimos|centavos)[a-z\xe0-\xff]{3,}\\W*$|^[^\\d]*(?<![a-z\xe0-\xff])(?:sai|parte|chega|chegam|come\xe7a|abre|abrem|fecha|fecham|combin\xe1mos|combinamos|marc\xe1mos)\\s+(?:\xe0s?|em)\\s+\\d{1,2}(?:[:.h]\\d\\d)?(?:\\s+(?:minutos|horas|e\\s+meia|e\\s+um\\s+quarto))?\\W*$",!1,!1,!1),B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(?:devolveram|devolveu|deram|deu|pagaram|recebi|gastei|gasto|paguei|pago|emprestei|doei|ganhei|perdi)(?![a-z\xe0-\xf6\xf8-\xff]).*\\d|(?:\u20ac|R?\\$)\\s*\\d|\\d\\s*\u20ac|(?<![a-z\xe0-\xf6\xf8-\xff])(?:euros?|reais|paus|c\xeantimos|centavos)(?![a-z\xe0-\xf6\xf8-\xff])|^\\W*(?:e|tamb\xe9m|al\xe9m\\s+disso)\\s+(?:(?:por|pelo|pela|para|de|do|da|em|no|na|o|a|um|uma|os|as)\\s+)*[a-z\xe0-\xf6\xf8-\xff]{4,}\\s+\\d[\\d.,]*\\W*$",!1,!1,!1),B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(?:no\\s+|ao\\s+|a\\s+)?dia\\s+\\d{1,2}\\W*$",!1,!1,!1))},
adc:function adc(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8){var _=this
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
_.aE=b6
_.bc=b7
_.K=b8
_.ag=b9
_.a9=c0
_.al=c1
_.ak=c2
_.aA=c3
_.aC=c4
_.ao=c5
_.aR=c6
_.aQ=c7
_.bd=c8
_.cG=c9
_.cR=d0
_.cA=d1
_.cN=d2
_.ba=d3
_.aU=d4
_.cT=d5
_.dl=d6
_.d4=d7
_.aX=d8
_.d8=d9
_.eq=e0
_.dK=e1
_.dJ=e2
_.R=e3
_.eJ=e4
_.M=e5
_.ac=e6
_.Z=e7
_.bw=e8
_.bA=e9
_.cO=f0
_.dd=f1
_.ex=f2
_.fE=f3
_.fO=f4
_.dm=f5
_.eh=f6
_.er=f7
_.eW=f8},
bdi:function bdi(){},
bdj:function bdj(){},
bdk:function bdk(){},
bdv:function bdv(){},
bdG:function bdG(){},
bdR:function bdR(){},
be1:function be1(){},
be5:function be5(){},
be6:function be6(){},
be7:function be7(){},
be8:function be8(){},
bdl:function bdl(){},
bdm:function bdm(){},
bdn:function bdn(){},
bdo:function bdo(){},
bdp:function bdp(){},
bdq:function bdq(){},
bdr:function bdr(){},
bds:function bds(){},
bdt:function bdt(){},
bdu:function bdu(){},
bdw:function bdw(){},
bdx:function bdx(){},
bdy:function bdy(){},
bdz:function bdz(){},
bdA:function bdA(){},
bdB:function bdB(){},
bdC:function bdC(){},
bdD:function bdD(){},
bdE:function bdE(){},
bdF:function bdF(){},
bdH:function bdH(){},
bdI:function bdI(){},
bdJ:function bdJ(){},
bdK:function bdK(){},
bdL:function bdL(){},
bdM:function bdM(){},
bdN:function bdN(){},
bdO:function bdO(){},
bdP:function bdP(){},
bdQ:function bdQ(){},
bdS:function bdS(){},
bdT:function bdT(){},
bdU:function bdU(){},
bdV:function bdV(){},
bdW:function bdW(){},
bdX:function bdX(){},
bdY:function bdY(){},
bdZ:function bdZ(){},
be_:function be_(){},
be0:function be0(){},
be2:function be2(){},
be3:function be3(){},
be4:function be4(){},
ew(d){return B.b(d,!1,!1,!1)},
dgP(d){var x=d.toLowerCase(),w=B.aZ(x,null)
if(w==null)w=x==="duas"?2:E.b.bs(C.cSW,x)
return w},
it(d){var x=B.b("[^\\d.,]",!0,!1,!1),w=B.C(d,x,"")
if(E.c.j(w,",")){x=B.C(w,".","")
x=B.C(x,",",".")}else{x=B.b("\\.(?=\\d{3}(?!\\d))",!0,!1,!1)
x=B.C(w,x,"")}return B.cE(x)},
mv(d){var x,w=E.h.ar(d,2)
w=B.C(w,".",",")
x=$.hi==="BRL"?"reais":"euros"
return w+" "+x},
d1c(d,e,f,g){var x,w=A.it(e)-A.it(f)
if(w>0)x=A.mv(w)+g
else{x=d.h(0,0)
x.toString}return x},
cO_:function cO_(){},
cO0:function cO0(){},
cO1:function cO1(){},
cOc:function cOc(){},
cOn:function cOn(){},
cOy:function cOy(){},
cOA:function cOA(){},
cOB:function cOB(){},
cOC:function cOC(){},
cOD:function cOD(){},
cOE:function cOE(){},
cO2:function cO2(){},
cO3:function cO3(){},
cO4:function cO4(){},
cO5:function cO5(){},
cO6:function cO6(){},
cO7:function cO7(){},
cO8:function cO8(){},
cO9:function cO9(){},
cOa:function cOa(){},
cOb:function cOb(){},
cOd:function cOd(){},
cOe:function cOe(){},
cOf:function cOf(){},
cOg:function cOg(){},
cOh:function cOh(){},
cOi:function cOi(){},
cOj:function cOj(){},
cOk:function cOk(){},
cOl:function cOl(){},
cOm:function cOm(){},
cOo:function cOo(){},
cOp:function cOp(){},
cOq:function cOq(){},
cOr:function cOr(){},
cOs:function cOs(){},
cOt:function cOt(){},
cOu:function cOu(){},
cOv:function cOv(){},
cOw:function cOw(){},
cOx:function cOx(){},
cOz:function cOz(){},
diJ(d,e){var x,w,v,u,t,s,r=new A.cAb(d),q=C.dNf.h(0,r.$1(e))
if(q!=null){x=e+1
if(J.q(r.$1(x-1),"cem"))return new B.c(1,q)
if(!J.q(r.$1(x),"e"))return new B.c(1,q);++x
if(C.WU.h(0,r.$1(x))==null){w=C.zd.h(0,r.$1(x))
w=(w==null?0:w)===0}else w=!1
if(w)return new B.c(1,q)
v=q}else{x=e
v=0}u=C.WU.h(0,r.$1(x))
t=C.zd.h(0,r.$1(x))
if(u!=null){v+=u;++x
s=J.q(r.$1(x),"e")?C.zd.h(0,r.$1(x+1)):null
if(s!=null&&s>0&&s<10){v+=s
x+=2}}else if(t!=null){v+=t;++x}return x===e?null:new B.c(x-e,v)},
d1K(d,e){var x,w,v,u,t,s=d.length
if(e<s&&d[e]==="mil"){x=e+1
w=1}else{v=A.diJ(d,e)
if(v==null)return null
x=e+v.a
s=d.length
if(x>=s||d[x]!=="mil"||v.b===0)return new B.c(x-e,v.b)
w=v.b;++x}u=x+(x<s&&d[x]==="e"?1:0)
t=A.diJ(d,u)
if(t==null||t.b===0)return new B.c(x-e,w*1000)
return new B.c(u+t.a-e,w*1000+t.b)},
edX(d){return B.ap(B.ap(d,B.b("(?<![a-z\xe0-\xf6\xf8-\xff])([a-z\xe0-\xf6\xf8-\xff]+)-(me|te|se|lhes?|nos|mos?|mas?)(?![a-z\xe0-\xf6\xf8-\xff-])",!1,!1,!1),new A.cnI(),null),B.b("(?<![a-z\xe0-\xf6\xf8-\xff])([a-z\xe0-\xf6\xf8-\xff]+)-(?:l|n)?[oa]s?(?![a-z\xe0-\xf6\xf8-\xff-])",!1,!1,!1),new A.cnJ(),null)},
enk(d){var x,w,v,u,t,s,r,q=null,p={},o=B.b("[\u2018\u2019\xb4`]",!0,!1,!1)
o=B.C(d,o,"'")
x=B.b('[\u201c\u201d"\xab\xbb\u2013\u2014()]',!0,!1,!1)
w=B.ap(B.C(o,x," "),B.b("(\\d)\u20ac(\\d\\d)(?!\\d)",!0,!1,!1),new A.cOF(),q)
p.a=w
o=$.dOy()
o=B.C(w,o," ")
x=$.dRC()
p.a=B.C(o,x," ")
$.dSY().aN(0,new A.cOG(p))
p.a=A.edX(p.a)
v=B.d([],y.t)
for(o=$.dV0().b5(0,p.a),o=new B.dC(o.a,o.b,o.c),x=y.F;o.k();){u=o.d
if(u==null)u=x.a(u)
t=u.b
s=t[0]
s.toString
r=E.c.U(s)
if(t[2]!=null)A.egN(v,u,r)
else{t=B.b("^[.,;:!?]$",!0,!1,!1)
if(t.b.test(r))v.push(new G.aw(F.bn,r,B.es(",;:",r,0)?",":".",0,q,!1,!1,!1,0,q,!1,q,!1,!1))
else{t=B.b("_(?:Super|tel|tv)$",!0,!1,!1)
t=B.fZ(r,t,"",0)
t=E.c.U(B.C(t,"_"," "))
s=C.dNH.h(0,r.toLowerCase())
if(s==null)s=G.dt(r)
v.push(G.h7(t,s,$.q0().b.j(0,s)||s==="&"))}}}return new G.kV(A.eiU(A.eiZ(A.ej4(v))))},
eiU(d){var x,w,v,u,t,s,r,q,p,o
for(x=y.t,w=B.b("^(?:primeir|ultim)[oa]s$",!0,!1,!1).b,v=0;u=v+1,u<d.length;v=u){t=B.b("^[oa]s$",!0,!1,!1)
s=d[v]
if(!t.b.test(s.c))continue
t=v+2
if(t<d.length){s=d[u]
s=w.test(s.c)}else s=!1
if(s){r=d[t].e
if(r==null)r=0
if(r>1&&r<6){t=v+3
s=G.fQ(E.b.b3(d,v,t))
E.b.dg(d,v,t,B.d([G.h7(s,(d[u].c[0]==="p"?"first":"last")+"_"+r,!0)],x))}continue}r=d[u]
s=!0
if(!r.f){q=r.e
if((q==null?0:q)>=2){q.toString
s=q>5}}if(s)continue
p=B.b("^(?:coisas|gastos|compras|despesas)$",!0,!1,!1)
if(t<d.length){s=d[t]
s=p.b.test(s.c)}else s=!1
if(s)E.b.dR(d,t)
o=t<d.length?d[t]:null
if(v>0&&d[v-1].c==="entre")continue
s=o!=null
if(s){q=o.c
q=w.test(q)}else q=!1
if(q){t=d[v]
s=o.b
q=o.c[0]==="p"?"first":"last"
E.b.dg(d,v,v+3,B.d([G.h7(t.b+" "+r.b+" "+s,q+"_"+B.e(r.e),!0)],x))
continue}if(s){s=o.a
q=!0
if(s!==F.T)if(!(s===F.am&&!o.w)){s=B.b("^(?:primeir|ultim|d[eoa])",!0,!1,!1)
q=o.c
s=s.b.test(q)}else s=q
else s=q}else s=!1
if(s)continue
E.b.dg(d,v,t,B.d([G.h7(d[v].b+" "+r.b,"todos",!0)],x))}return d},
egN(d,e,f){var x,w,v,u,t,s,r,q=null,p=e.b,o=p[2]
o.toString
x=p[4]
w=x==null?q:E.c.U(x).toLowerCase()
if(w==="%"){d.push(K.rN)
return}if(w!=null&&E.c.j("\xba\xaa\xb0",w)){d.push(G.h7(f,o+"_",!0))
return}v=p[1]!=null||p[3]!=null
u=B.b("[.,:'](\\d{1,2})$",!0,!1,!1).q(o)
p=u==null
if(p)x=o
else x=E.c.P(o,0,u.b.index)
t=B.b("[.,]",!0,!1,!1)
s=B.C(x,t,"")
x=s.length
if(x>7){d.push(G.h7(f,"long_number",!0))
return}r=B.aq(s,q)*100
if(!p){t=u.b[1]
t.toString
r+=B.aq(E.c.nA(t,2,"0"),q)}if(w==="k")d.push(G.eQ(F.T,f,r*1000,0,!1,"",!0,!1,!1,q,q,q,!0))
else if(!p||x!==o.length)d.push(G.eQ(F.T,f,r,0,!1,"",!0,!1,!1,q,q,q,!0))
else d.push(G.eQ(F.T,f,r,0,!1,"",v,!1,!1,q,B.aq(s,q),q,!1))},
ej4(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=B.d([],y.t)
for(x=y.s,w=0;w<a0.length;++w){v=a0[w]
if(v.a!==F.am){d.push(v)
continue}u=B.aC(d)
t=v.c
s=!1
if(t==="mil")if(u!=null){s=u.e
s=s!=null&&!u.r&&s<1000}if(s){d.pop()
t=u.e
t.toString
r=t*1000
t=w+1
s=a0.length
q=t<s&&a0[t].c==="e"?1:0
t+=q
p=t<s?a0[t].e:e
if(p!=null&&p>=100&&p<1000){r+=p
w+=1+q}d.push(new G.aw(F.T,u.b+" mil","",r*100,r,!1,!0,!1,0,e,!1,e,!1,!1))
continue}o=B.d([],x)
n=w
for(;;){if(!(n<a0.length&&a0[n].a===F.am))break
o.push(a0[n].c);++n}m=A.d1K(o,0)
if(m==null){d.push(v)
continue}l=m.a
r=m.b
s=w+l
k=s<a0.length?a0[s].c:""
if(r<2&&l===1){j=o.length>2?A.d1K(o,2):e
i=o.length>1?A.d1K(o,1):e
h=w+2
g=h<a0.length?a0[h].e:e
h=$.ayj()
f=!0
if(!h.b.test(k)){t=t==="um"
h=!1
if(t)if(k==="e"){h=j==null?e:j.b
if(h==null)h=g
if((h==null?0:h)<10)h=o.length>2&&o[2]==="meio"
else h=!0}if(!h){if(!(t&&i!=null&&i.b>=10)){t=$.d6x()
t=t.b.test(k)}else t=f
f=t}}if(!f){d.push(v)
continue}}d.push(new G.aw(F.T,G.fQ(E.b.b3(a0,w,s)),"",r*100,r,!1,r>=100,!1,0,e,!1,e,!1,!1))
w+=l-1}return d},
eiZ(a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1="^[a-z]",a2=B.d([],y.t),a3=new A.cAK(a6),a4=new A.cAT(a6),a5=new A.cAO()
for(x=0;x<a6.length;++x){w=a6[x]
if(w.a!==F.T){a2.push(w)
continue}v=w.e
if(v==null){a2.push(w)
v=$.ayj()
u=x+1
t=a3.$1(u)
if(v.b.test(t))x=u
continue}t=$.d6x()
s=x+1
r=a3.$1(s)
t=t.b
if(t.test(r)){a2.push(a5.$2(w.b,v))
x=s
continue}if(!w.f){r=$.ayj()
q=a3.$1(s)
p=r.b.test(q)}else p=!0
r=$.ayj()
q=a3.$1(s)
r=r.b
if(r.test(q))++s
if(J.q(a3.$1(s),"e")){q=B.b("^mei[oa]$",!0,!1,!1)
o=a3.$1(s+1)
q=q.b.test(o)}else q=!1
if(q){a2.push(a5.$2(w.b,w.d+50))
x=s+1
u=x+1
v=a3.$1(u)
if(r.test(v))x=u
continue}q=B.b("^(?:e|com|virgula|ponto)$",!0,!1,!1)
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
if(t<10)if(!m){q=B.b("^\\d\\d$",!0,!1,!1)
o=l.b
q=q.b.test(o)
j=q}if(!l.f){q=a3.$1(u)
i=r.test(q)}else i=!0
q=B.b("^(?:dia|dias|entre|sao|todos|ambos|dois|duas|errados|erradas)$",!0,!1,!1)
o=x-1
h=J.q(a3.$1(o),",")?a3.$1(x-2):a3.$1(o)
g=q.b.test(h)
f=a3.$1(s)
A:{if("virgula"===f||"ponto"===f){q=!0
break A}q=!1
if("e"===f){if(!k){if(j)if(!g)if(!i||!p){o=$.d7p()
h=a3.$1(u)
if(!o.b.test(h)){if(A.dhK(a6,x))q=A.dix(a6,J.q(a3.$1(u),"de")?n+2:u)
else q=!1
q=!q}}}else q=!0
break A}if("com"===f){q=!1
if(j){o=B.b(a1,!0,!1,!1)
h=G.dt(w.b)
if(o.b.test(h)){q=B.b(a1,!0,!1,!1)
o=G.dt(l.b)
q=q.b.test(o)&&!i}}q=q||k
break A}if(j)if(!g)if(!J.q(a3.$1(o),"nao"))if(!i||!p){o=B.b(a1,!0,!1,!1)
h=w.b
e=G.dt(h)
o=o.b.test(e)
e=B.b(a1,!0,!1,!1)
d=G.dt(l.b)
if(o===e.b.test(d)){o=$.d7p()
e=a3.$1(u)
if(!o.b.test(e)){if(!p){q=B.b(a1,!0,!1,!1)
h=G.dt(h)
q=!q.b.test(h)&&A.dhK(a6,x)&&A.dix(a6,u)}else q=!1
q=!q}}}break A}if(q){a0=J.q(a3.$1(s),"virgula")||J.q(a3.$1(s),"ponto")
v=l.b
if(a0&&!j)t*=10
a2.push(a5.$2(w.b+" "+v,w.d+t))
if(!k){v=a3.$1(u)
v=r.test(v)}else v=!0
x=v?u:n
continue}}a2.push(p?new G.aw(F.T,w.b,"",w.d,v,!0,w.r,!1,0,null,!1,null,!1,!1):w)
x=s-1}return a2},
dhK(d,e){var x,w,v
for(x=e-1;x>=0;--x){w=d[x]
v=w.a
if(v===F.T||v===F.bn)return!1
if(v===F.am&&!w.w)return!0}return!1},
dix(d,e){var x,w,v=d.length
if(e<v){x=d[e]
x=x.a!==F.am||x.w}else x=!0
if(x)return!1
w=e
for(;;){if(!(w<v&&d[w].a!==F.bn))break
if(d[w].a===F.T)return!1;++w}return!0},
cAb:function cAb(d){this.a=d},
crI:function crI(){},
crJ:function crJ(){},
crK:function crK(){},
crL:function crL(){},
crM:function crM(){},
crN:function crN(){},
crO:function crO(){},
crP:function crP(){},
crR:function crR(){},
crS:function crS(){},
crT:function crT(){},
crU:function crU(){},
crV:function crV(){},
crW:function crW(){},
crX:function crX(){},
crY:function crY(){},
crZ:function crZ(){},
cs_:function cs_(){},
cs1:function cs1(){},
cs2:function cs2(){},
cs3:function cs3(){},
cs4:function cs4(){},
cs5:function cs5(){},
cs6:function cs6(){},
cs7:function cs7(){},
cs8:function cs8(){},
cs9:function cs9(){},
csa:function csa(){},
csc:function csc(){},
csd:function csd(){},
cse:function cse(){},
csf:function csf(){},
csg:function csg(){},
csh:function csh(){},
csi:function csi(){},
cnI:function cnI(){},
cnJ:function cnJ(){},
cOF:function cOF(){},
cOG:function cOG(d){this.a=d},
cAK:function cAK(d){this.a=d},
cAT:function cAT(d){this.a=d},
cAO:function cAO(){},
ed8(d,e,f,g){var x,w,v,u=B.H(y.N)
for(x=g.split(","),w=x.length,v=0;v<w;++v)u.D(0,E.c.U(x[v]))
x=$.Au()
u.C(0,x.h(0,d).b)
return new D.u4(e,u,x.h(0,d).c)},
dhn(d){var x,w,v,u=B.d([],y.s)
for(x=E.c.U(d).split("\n"),w=x.length,v=0;v<w;++v)u.push(new A.cpV(x[v]).$0())
return E.b.aa(u,"\n")},
dkA(d){var x,w,v,u,t=d.length
if(t>3&&E.c.bH(d,"s")){x=E.c.P(d,0,t-1)
for(w=0;w<6;++w){t=C.dpD[w]
v=t.a
u=t.b
if(E.c.bH(x,v))return E.c.P(x,0,x.length-v.length)+u}d=x}t=d.length
return t>4&&E.c.bH(d,"e")?E.c.P(d,0,t-1):d},
cpV:function cpV(d){this.a=d}},C,H,L,G,F,M,D,K,I
J=c[1]
B=c[0]
E=c[2]
A=a.updateHolder(c[18],A)
C=c[46]
H=c[36]
L=c[35]
G=c[24]
F=c[38]
M=c[43]
D=c[22]
K=c[40]
I=c[39]
A.adc.prototype={
geE(){return $.q0()},
f_(d){return A.enk(d)},
wn(d){var x=G.dt(d)
return G.h7(d,x,$.q0().b.j(0,x)||x==="&")},
FW(d){return E.c.bH(d,"ao")?B.f8(E.c.P(d,0,d.length-2))+"(?:aos?|oes|aes)":B.f8(d)+"s?"},
Ja(d){var x=d.length
if(x<5||!E.c.bH(d,"s"))return E.p
return B.aI([E.c.P(d,0,x-1),A.dkA(d)],y.N)},
tk(d,e){return A.enj(d,e)},
Sy(d,e){return A.dkB(d,e)},
P_(d){var x,w=B.b("(?<![^ ])(?:(?:no |ao |a |em )?(?:dia )?(\\d{1,2}_?|primeiro|um|ultimo))(?![^ ])",!0,!1,!1).q(d)
if(w==null)x=null
else{x=w.b[1]
x.toString
x=A.LO(x)}return x},
gJ7(){return $.e_v()},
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
gQv(){return"categoria"},
gQN(){return this.at},
gSF(){return this.ax},
gHk(){return this.ay},
gQu(){return this.ch},
grs(){return this.CW},
gSL(){return this.cx},
gQR(){return this.cy},
gRC(){return C.dFK},
gI_(){return"com|em|no|na|de|do|da|desde|a_|ao|via|para|pra|pro|por|pelo|pela|entre|e|nao|tudo|ambos|todos|usando|,|\\.|!!?|@|^"},
gCx(){return"(?:a minha|o meu|a nossa|a|o|as|os|minha|meu|minhas|nossa|uma)"},
gRD(){return this.fr},
gG3(){return"(?:revolut|mbway|n26|cgd|caixa geral(?: de depositos)?|caixa|bcp|millennium(?: bcp)?|bpi|santander|novo banco|montepio|activobank|activo bank|moey|bankinter|credito agricola|ctt|openbank|wise|vivid|bunq|klarna|nubank|nu|itau|bradesco|banco do brasil|bb|inter|banco inter|c6(?: bank)?|picpay|pic pay|mercado pago|pagbank|neon|sicredi|sicoob|pix|apple pay|google pay|paypal|pay pal|dinheiro|poupancas?|conta(?: [a-z]+)?|cartao(?: [a-z]+)?|mealheiro)"},
gSv(){return this.fy},
gQf(){return this.go},
gJb(){return this.id},
gPO(){return this.k1},
gIL(){return this.k2},
gQP(){return this.k3},
gwf(){return this.k4},
gIl(){return"Gorjeta"},
gzg(){return this.p1},
gSN(){return this.p2},
gP6(){return this.p3},
gSm(){return this.p4},
gQJ(){return this.R8},
gOi(){return this.RG},
gyx(){return"de|do|da|desde"},
gwg(){return"a_|ao|para|pra|pro|ate"},
gyH(){return"em|no|na|num|numa"},
gxV(){return this.x1},
gJ6(){return this.x2},
gRm(){return this.xr},
gHP(){return this.y1},
gQr(){return"(?:foi|foram|era|eram|eh|sao|custou|custaram|custava|ficou|ficaram|saiu|deu|paguei|vai|vao|tambem|poe|coloca|muda|passa|afinal)"},
gyN(){return this.aE},
gjB(){return this.bc},
goS(){return this.K},
gwk(){return this.ag},
gDk(){return this.a9},
gzi(){return this.al},
gIi(){return this.ak},
gI8(){return"(?:(?:o|a|os|as|do|da|dos|das|de|no|na|em|ao|a_|aquilo|que|meu|minha) )*"},
gRU(){return this.aA},
gGO(){return this.aC},
gRk(){return this.ao},
gOb(){return this.aR},
gCj(){return this.aQ},
gI2(){return this.bd},
gtU(d){return this.cG},
gQO(){return this.cR},
gQQ(){return this.cA},
gSK(){return this.cN},
gRv(){return this.ba},
gRu(){return this.aU},
gJn(){return this.cT},
gDb(){return this.dl},
gSu(){return this.d4},
gHH(){return this.aX},
gHr(){return this.d8},
gPJ(){return this.eq},
gIS(){return this.dK},
gPu(){return this.dJ},
gHT(){return this.R},
gQU(){return this.eJ},
gQT(){return this.M},
gSd(){return this.ac},
gCA(){return this.Z},
gS_(){return this.bw},
gzG(){return this.bA},
gvU(){return this.cO},
gQH(){return this.dd},
gQt(){return this.ex},
gD5(){return this.fE},
gCu(){return this.fO},
gOD(){return this.dm},
gSJ(){return this.eh},
gQF(){return this.er},
gPr(){return this.eW}}
var z=a.updateTypes(["z<aw>(cH,z<aw>)","z<aw>?(cH,z<aw>)","r(aw)","~(j,z<aw>?(cH,z<aw>))","z<aw>(k,z<aw>)","z<aw>?(j,j,z<aw>)","z<aw>(eb,k,z<aw>{start:a_?})","z<aw>?(j,z<aw>[k])","z<aw>?(j?,j,z<aw>)","z<aw>?(aw,a_?)","aw?(k)","aw(j,k)","j(j)"])
A.cNz.prototype={
$1(d){var x=this.a
return E.e.a5(B.en(B.J(x),B.U(x),B.aa(x),0,0,0,0,0).dq(B.en(B.J(d),B.U(d),B.aa(d),0,0,0,0,0)).a,864e8)},
$S:89}
A.cNZ.prototype={
$2(d,e){return B.d([G.eQ(F.cf,G.fQ(e),0,d,!1,"",!1,!1,!1,null,null,null,!1)],y.t)},
$S:z+4}
A.cNY.prototype={
$2(d,e){return this.a.bX(B.b("(?<![^ ])(?:"+d+")(?![^ ])",!0,!1,!1),e)},
$S:z+3}
A.cNB.prototype={
$2(d,e){return B.d([],y.t)},
$S:z+0}
A.cNC.prototype={
$2(d,e){return this.a.$2(2,e)},
$S:z+0}
A.cND.prototype={
$2(d,e){return this.a.$2(1,e)},
$S:z+0}
A.cNO.prototype={
$2(d,e){return this.a.$2(-2,e)},
$S:z+0}
A.cNR.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+0}
A.cNS.prototype={
$2(d,e){return this.a.$2(-1,e)},
$S:z+0}
A.cNT.prototype={
$2(d,e){return B.d([],y.t)},
$S:z+0}
A.cNA.prototype={
$3(d,e,f){var x,w=this,v=B.aZ(d,null)
if(v==null)v=1
if(E.c.ab(e,"mes")){x=w.c
return w.a.$2(w.b.$1(A.pP(B.J(x),B.U(x)-v,B.aa(x))),f)}x=E.c.ab(e,"s")?v*7:v
return w.a.$2(x,f)},
$S:z+5}
A.cNU.prototype={
$2(d,e){var x=d.b,w=x[1]
w.toString
x=x[2]
x.toString
return this.a.$3(w,x,e)},
$S:z+1}
A.cNV.prototype={
$2(d,e){var x=d.b,w=x[1]
w.toString
x=x[2]
x.toString
return this.a.$3(w,x,e)},
$S:z+1}
A.cNW.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+0}
A.cNX.prototype={
$2(d,e){return this.b.$2(E.e.S(B.dG(this.a)-6,7),e)},
$S:z+0}
A.cNE.prototype={
$2(d,e){var x=d.b,w=x[1]
if(w==null){x=x[2]
x.toString}else x=w
return this.a.$2(B.dG(this.b)-A.cAk(x)+7,e)},
$S:z+0}
A.cNF.prototype={
$2(d,e){return this.a.$2(7,e)},
$S:z+0}
A.cNG.prototype={
$2(d,e){var x,w=d.b,v=w[1]
if(v==null){w=w[2]
w.toString}else w=v
x=E.e.S(A.cAk(w)-B.dG(this.a),7)
w=x===0?-7:-x
return this.b.$2(w,e)},
$S:z+0}
A.cNH.prototype={
$2(d,e){return this.a.$2(-7,e)},
$S:z+0}
A.cNI.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+0}
A.cNJ.prototype={
$2(d,e){var x,w,v=this,u=d.b,t=u[2]
t.toString
x=A.LO(t)
if(x==null)return null
t=C.ky.h(0,u[3])
t.toString
u=u[4]
u=B.aZ(u==null?"":u,null)
w=A.pP(u==null?B.J(v.a):u,t,x)
u=v.a
if(w.dZ(u))w=A.pP(B.J(u)-1,t,x)
return v.b.$2(v.c.$1(w),e)},
$S:z+1}
A.cNK.prototype={
$1(d){return d.y!=null},
$S:z+2}
A.cNL.prototype={
$2(d,e){var x=this.c
return this.a.$2(this.b.$1(A.pP(B.J(x),B.U(x)-1,B.aa(x))),e)},
$S:z+0}
A.cNM.prototype={
$2(d,e){var x,w,v,u,t,s=d.b,r=C.ky.h(0,s[2])
r.toString
x=this.a
w=r>B.U(x)?1:0
v=B.J(x)-w
u=s[1]
A:{if("meados"===u){s=B.ah(v,r,15,0,0,0,0)
break A}if("finais"===u||"final"===u||"fim"===u){s=B.ah(v,r+1,0,0,0,0,0)
break A}s=B.ah(v,r,1,0,0,0,0)
break A}t=this.b.$1(s)
return t>=0&&t<92?this.c.$2(t,e):null},
$S:z+1}
A.cNN.prototype={
$2(d,e){var x=d.b,w=x[1]
w.toString
w=B.aZ(w,null)
if(w==null)w=1
x=x[2]
x.toString
x=E.c.ab(x,"s")?7:1
return this.a.$2(-w*x,e)},
$S:z+0}
A.cNP.prototype={
$2(d,e){var x,w,v,u=this.a,t=E.b.bs(u.a,E.b.gE(e)),s=d.b[1]
s.toString
x=B.b("^(?:segunda|quarta|quinta)$",!0,!1,!1)
if(x.b.test(s)&&e.length===1){w=t>0?u.a[t-1].c:""
u=B.b("^(?:a|o|minha|uma)$",!0,!1,!1)
if(u.b.test(w))return null}v=E.e.S(B.dG(this.b)-A.cAk(s),7)
u=v===0?7:v
return this.c.$2(u,e)},
$S:z+1}
A.cNQ.prototype={
$2(d,e){var x,w,v=d.b[1]
v.toString
x=A.LO(v)
if(x==null)return null
v=this.a
w=A.pP(B.J(v),B.U(v),x)
if(w.dZ(v))w=A.pP(B.J(v),B.U(v)-1,x)
return this.b.$2(this.c.$1(w),e)},
$S:z+1}
A.cxD.prototype={
$4$start(d,e,f,g){var x=G.fQ(f),w=g==null,v=w?this.a:g
return B.d([G.eQ(F.dA,x,0,0,!1,"",!1,!1,!1,null,null,new B.fc(d,e,v,null,!w),!1)],y.t)},
$3(d,e,f){return this.$4$start(d,e,f,null)},
$S:z+6}
A.cxy.prototype={
$2(d,e){return this.a.bX(B.b("(?<![^ ])(?:"+d+")(?![^ ])",!0,!1,!1),e)},
$S:z+3}
A.cxu.prototype={
$3(d,e,f){var x=A.LO(d)
return x==null?null:this.a.$4$start(E.az,f,e,A.dhR(this.b,x))},
$2(d,e){return this.$3(d,e,1)},
$S:z+7}
A.cx1.prototype={
$2(d,e){return B.d([G.eQ(F.dA,G.fQ(e),0,0,!1,"",!1,!0,!1,null,null,null,!1)],y.t)},
$S:z+0}
A.cx2.prototype={
$2(d,e){var x=d.b[1]
x.toString
return this.a.$2(x,e)},
$S:z+1}
A.cx3.prototype={
$2(d,e){var x=d.b,w=x[1]
if(w==null){x=x[2]
x.toString}else x=w
return this.a.$2(x,e)},
$S:z+1}
A.cx4.prototype={
$2(d,e){var x=d.b[1]
x.toString
return this.a.$2(x,e)},
$S:z+1}
A.cx5.prototype={
$2(d,e){return E.b.gE(e).c==="final"||E.b.gE(e).c==="fim"?null:this.a.$2("31",e)},
$S:z+1}
A.cx6.prototype={
$2(d,e){return this.a.$2("1",e)},
$S:z+1}
A.cx7.prototype={
$2(d,e){var x,w=d.b,v=w[3]
v.toString
x=w[1]
if(x==null){w=w[2]
w.toString}else w=x
return this.a.$3(v,e,B.aq(w,null))},
$S:z+1}
A.cxT.prototype={
$3(d,e,f){var x,w,v,u=C.ky.h(0,e)
u.toString
x=d==null?1:A.LO(d)
if(x==null)return null
w=this.a
v=A.pP(B.J(w),u,x)
if(v.dD(w))v=A.pP(B.J(w)+1,u,x)
return this.b.$4$start(E.br,1,f,v)},
$S:z+8}
A.cx8.prototype={
$2(d,e){var x=d.b,w=x[1]
x=x[2]
x.toString
return this.a.$3(w,x,e)},
$S:z+1}
A.cx9.prototype={
$2(d,e){var x=d.b,w=x[1]
x=x[2]
x.toString
return this.a.$3(w,x,e)},
$S:z+1}
A.cxb.prototype={
$2(d,e){var x=d.b,w=x[1]
x=x[2]
x.toString
return this.a.$3(w,x,e)},
$S:z+1}
A.cxN.prototype={
$1(d){var x=this.a
return x.fe(B.cx(E.e.S(A.cAk(d)-B.dG(x),7),0,0,0,0,0).a)},
$S:142}
A.cxc.prototype={
$2(d,e){var x=d.b,w=x[1]
if(w==null)w=x[2]
w=B.aZ(w==null?"":w,null)
if(w==null)w=1
x=x[3]
x.toString
return this.a.$4$start(E.aN,w,e,this.b.$1(x))},
$S:z+0}
A.cxd.prototype={
$2(d,e){var x,w,v,u=this,t=d.b,s=t[1]
if(s==null){s=t[2]
s.toString}x=B.aq(s,null)
w=t[3]
A:{v="dias"===w
if(v&&x===15){t=u.a.$3(E.aN,2,e)
break A}if(v&&E.e.S(x,7)===0){t=u.a.$3(E.aN,E.e.a5(x,7),e)
break A}if(v){t=u.a.$3(E.e_,x,e)
break A}if("semanas"===w){t=u.a.$3(E.aN,x,e)
break A}if("meses"===w){t=u.a.$3(E.az,x,e)
break A}t=u.a.$3(E.br,x,e)
break A}return t},
$S:z+0}
A.cxe.prototype={
$2(d,e){return this.a.$2("(?:"+d+")",new A.cvM(this.b,e))},
$S:141}
A.cvM.prototype={
$2(d,e){var x=this.b
return this.a.$3(x.a,x.b,e)},
$S:z+0}
A.cxf.prototype={
$2(d,e){var x,w,v=d.b[1]
v.toString
x=A.LO(v)
w=E.b.gE(e).y
if(x==null||w==null||w.e)return null
return this.a.$4$start(w.a,w.b,e,A.dhR(this.b,x))},
$S:z+1}
A.cxg.prototype={
$2(d,e){var x=B.A(e).i("o<1>"),w=B.x(new B.o(e,new A.cvK(),x),x.i("v.E"))
if(w.length===0)return B.d([E.b.gE(e)],y.t)
x=B.a3(new B.o(w,new A.cvL(),B.A(w).i("o<1>")))
return B.d([x==null?E.b.gE(w):x],y.t)},
$S:z+0}
A.cvK.prototype={
$1(d){return d.y!=null},
$S:z+2}
A.cvL.prototype={
$1(d){return d.y.e},
$S:z+2}
A.cxG.prototype={
$0(){var x=this
return x.a.$2("%(?: [^ %]+){0,4}? "+x.b,new A.cxH(x.c,x.d))},
$S:1}
A.cxH.prototype={
$2(d,e){var x,w,v,u,t,s,r=this,q=E.b.gE(e).y
if(q==null)return null
x=d.b
w=x[3]
v=A.LO(w==null?"":w)
if(v==null)v=q.e?B.aa(q.c):1
if(x[2]!=null){w=r.a
u=B.ah(B.J(w),B.U(w),B.aa(w)+1,0,0,0,0)}else if(x[6]!=null){w=r.a
u=A.pP(B.J(w),B.U(w)+1,v)}else{w=C.ky.h(0,x[4])
w.toString
t=x[5]
s=B.aZ(t==null?"":t,null)
t=s==null
u=A.pP(t?B.J(r.a):s,w,v)
if(t&&u.dD(r.a))u=A.pP(B.J(r.a)+1,w,v)}w=B.x(r.b.$4$start(q.a,q.b,B.d([E.b.gE(e)],y.t),u),y.D)
E.b.C(w,E.b.b3(e,1,e.length-x[1].split(" ").length))
return w},
$S:z+1}
A.cxh.prototype={
$2(d,e){var x=d.b[1].split(" ").length,w=B.x(E.b.dF(e,x),y.D)
E.b.C(w,B.bd(e,0,B.d3(x,"count",y.S),B.A(e).c))
return w},
$S:z+0}
A.cxp.prototype={
$2(d,e){var x=d.y
if(x==null||e==null)return null
return B.d([G.eQ(F.dA,d.b,0,0,!1,"",!1,!1,!1,null,null,new B.fc(x.a,x.b,x.c,e,x.e),!1)],y.t)},
$S:z+9}
A.cxi.prototype={
$2(d,e){var x=E.b.gE(e),w=d.b[0]
w.toString
return this.a.$2(x,A.dkB(E.c.a8(w,2),this.b))},
$S:z+1}
A.cxj.prototype={
$2(d,e){var x,w,v=d.b,u=v[1]
u.toString
x=B.aq(u,null)
u=E.b.gE(e).y
w=u==null?null:u.c
if(w==null)w=this.a
u=E.b.gE(e)
switch(v[2]){case"semanas":v=w.fe(B.cx(7*x-1,0,0,0,0,0).a)
break
case"anos":v=B.ah(B.J(w)+x,B.U(w),B.aa(w)-1,0,0,0,0)
break
default:v=B.ah(B.J(w),B.U(w)+x,B.aa(w)-1,0,0,0,0)
break}return this.b.$2(u,v)},
$S:z+1}
A.bdi.prototype={
$1(d){return B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bdj.prototype={
$1(d){return"a meias"},
$S:0}
A.bdk.prototype={
$1(d){return"mudan\xe7a de \xf3leo"},
$S:0}
A.bdv.prototype={
$1(d){return"foram "},
$S:0}
A.bdG.prototype={
$1(d){var x=$.q0(),w=d.h(0,3)
w.toString
if(x.z.h(0,x.h5(w))==null){x=d.h(0,0)
x.toString}else{x=d.h(0,1)
if(x==null)x=d.h(0,2)
x="disso "+B.e(x)+" de "+B.e(d.h(0,3))}return x},
$S:0}
A.bdR.prototype={
$1(d){return"conta da \xe1gua "},
$S:0}
A.be1.prototype={
$1(d){return B.e(d.h(0,1))+" outros "},
$S:0}
A.be5.prototype={
$1(d){return"outros "},
$S:0}
A.be6.prototype={
$1(d){return"o mesmo "},
$S:0}
A.be7.prototype={
$1(d){return"apaga isso"},
$S:0}
A.be8.prototype={
$1(d){return"apaga "+B.e(d.h(0,1))},
$S:0}
A.bdl.prototype={
$1(d){return""},
$S:0}
A.bdm.prototype={
$1(d){var x=$.q0(),w=d.h(0,2)
w.toString
if(x.z.h(0,x.h5(w))==null){x=d.h(0,0)
x.toString}else x="a "+B.e(d.h(0,2))+" mais "+B.e(d.h(0,1))
return x},
$S:0}
A.bdn.prototype={
$1(d){return"todos os meses no dia "},
$S:0}
A.bdo.prototype={
$1(d){return" "},
$S:0}
A.bdp.prototype={
$1(d){return" "},
$S:0}
A.bdq.prototype={
$1(d){return" "},
$S:0}
A.bdr.prototype={
$1(d){return" "},
$S:0}
A.bds.prototype={
$1(d){return"apaga isso"},
$S:0}
A.bdt.prototype={
$1(d){return"apaga "+B.e(d.h(0,1))},
$S:0}
A.bdu.prototype={
$1(d){return"foram "},
$S:0}
A.bdw.prototype={
$1(d){return"foram "},
$S:0}
A.bdx.prototype={
$1(d){return"n\xe3o, "},
$S:0}
A.bdy.prototype={
$1(d){return"outra vez"},
$S:0}
A.bdz.prototype={
$1(d){return", "+B.e(d.h(0,2))+" a "+B.e(d.h(0,1))+" cada"},
$S:0}
A.bdA.prototype={
$1(d){return" "},
$S:0}
A.bdB.prototype={
$1(d){return"foram "},
$S:0}
A.bdC.prototype={
$1(d){return"apaga "+B.e(d.h(0,1))},
$S:0}
A.bdD.prototype={
$1(d){var x=$.q0(),w=d.h(0,1)
w.toString
if(x.z.h(0,x.h5(w))==null){x=d.h(0,0)
x.toString}else{x=d.h(0,1)
x.toString}return x},
$S:0}
A.bdE.prototype={
$1(d){return B.e(d.h(0,1))+" "},
$S:0}
A.bdF.prototype={
$1(d){return"n\xe3o, "},
$S:0}
A.bdH.prototype={
$1(d){return B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bdI.prototype={
$1(d){var x,w=$.q0(),v=d.h(0,1)
v.toString
x=w.z
if(x.h(0,w.h5(v))!=null){v=d.h(0,2)
v.toString
v=x.h(0,w.h5(v))==null
w=v}else w=!0
if(w){w=d.h(0,0)
w.toString}else w="n\xe3o era "+B.e(d.h(0,1))+", era "+B.e(d.h(0,2))
return w},
$S:0}
A.bdJ.prototype={
$1(d){return"minha parte "},
$S:0}
A.bdK.prototype={
$1(d){return"disso "},
$S:0}
A.bdL.prototype={
$1(d){var x,w=$.q0(),v=d.h(0,1)
v.toString
x=w.z
if(x.h(0,w.h5(v))!=null){v=d.h(0,2)
v.toString
v=x.h(0,w.h5(v))==null
w=v}else w=!0
if(w){w=d.h(0,0)
w.toString}else w="n\xe3o era "+B.e(d.h(0,1))+", era "+B.e(d.h(0,2))
return w},
$S:0}
A.bdM.prototype={
$1(d){return"foi um reembolso"},
$S:0}
A.bdN.prototype={
$1(d){return"na volta outros "},
$S:0}
A.bdO.prototype={
$1(d){return"apaga "+B.e(d.h(0,1))},
$S:0}
A.bdP.prototype={
$1(d){return"foram "},
$S:0}
A.bdQ.prototype={
$1(d){return"p\xf5e-o "},
$S:0}
A.bdS.prototype={
$1(d){return B.e(d.h(0,0))+","},
$S:0}
A.bdT.prototype={
$1(d){return"outra vez"},
$S:0}
A.bdU.prototype={
$1(d){return"menos "+B.e(d.h(0,1))},
$S:0}
A.bdV.prototype={
$1(d){return B.e(d.h(0,4))+B.e(d.h(0,3))},
$S:0}
A.bdW.prototype={
$1(d){var x=d.h(0,3)
x.toString
return x},
$S:0}
A.bdX.prototype={
$1(d){var x=d.h(0,2)
x.toString
return x},
$S:0}
A.bdY.prototype={
$1(d){return B.e(d.h(0,1))+", "+B.e(d.h(0,2))},
$S:0}
A.bdZ.prototype={
$1(d){var x=d.h(0,0)
x.toString
return E.c.F(x,B.b("\\s+(?:por|em)\\s+\\S+\\s+$",!0,!1,!1),"")+" por "},
$S:0}
A.be_.prototype={
$1(d){return"foram "+B.e(d.h(0,2))},
$S:0}
A.be0.prototype={
$1(d){return" "},
$S:0}
A.be2.prototype={
$1(d){var x=d.h(0,1)
return", menos "+B.e(x==null?d.h(0,2):x)},
$S:0}
A.be3.prototype={
$1(d){return"por "+B.e(d.h(0,2))},
$S:0}
A.be4.prototype={
$1(d){var x,w=$.q0(),v=d.h(0,2)
v.toString
x=w.z
if(x.h(0,w.h5(v))!=null){v=d.h(0,3)
v.toString
v=x.h(0,w.h5(v))==null
w=v}else w=!0
if(w){w=d.h(0,0)
w.toString}else w=B.e(d.h(0,2))+" "+B.e(d.h(0,4))+", "+B.e(d.h(0,3))+" "+B.e(d.h(0,5))
return w},
$S:0}
A.cO_.prototype={
$1(d){return B.e(d.h(0,1))+", "},
$S:0}
A.cO0.prototype={
$1(d){return"menos "+B.e(d.h(0,1))},
$S:0}
A.cO1.prototype={
$1(d){var x=d.h(0,1)
return"apaga "+B.e(x==null?d.h(0,2):x)},
$S:0}
A.cOc.prototype={
$1(d){return""},
$S:0}
A.cOn.prototype={
$1(d){return"eram "+B.e(d.h(0,1))},
$S:0}
A.cOy.prototype={
$1(d){return"apaga isso"},
$S:0}
A.cOA.prototype={
$1(d){var x=d.h(0,2)
x.toString
return", reembolso de "+A.mv(A.it(x))},
$S:0}
A.cOB.prototype={
$1(d){return", dividido por "+B.e(d.h(0,1))},
$S:0}
A.cOC.prototype={
$1(d){var x,w=d.h(0,1)
w.toString
x=d.h(0,2)
x.toString
return A.d1c(d,w,x,"")},
$S:0}
A.cOD.prototype={
$1(d){var x=d.h(0,2)
x.toString
return"paguei "+A.mv(A.it(x))},
$S:0}
A.cOE.prototype={
$1(d){var x=d.h(0,2)
x.toString
return A.mv(A.it(x))},
$S:0}
A.cO2.prototype={
$1(d){var x=d.h(0,1)
x.toString
return x},
$S:0}
A.cO3.prototype={
$1(d){var x,w=d.h(0,2)
w.toString
x=$.q0()
if(x.z.h(0,x.h5(w))!=null)w=", reembolso "+B.e(d.h(0,2))+" "
else{w=d.h(0,0)
w.toString}return w},
$S:0}
A.cO4.prototype={
$1(d){return B.e(d.h(0,1))+", "},
$S:0}
A.cO5.prototype={
$1(d){var x,w=d.h(0,1)
w.toString
x=$.q0()
if(x.z.h(0,x.h5(w))!=null){w=d.h(0,0)
w.toString}else{w=d.h(0,2)
w.toString
w=", menos "+A.mv(A.it(w))}return w},
$S:0}
A.cO6.prototype={
$1(d){return""},
$S:0}
A.cO7.prototype={
$1(d){return B.e(d.h(0,1))+B.e(d.h(0,3))+", dividido por "+B.e(d.h(0,2))},
$S:0}
A.cO8.prototype={
$1(d){return"dividido por "+B.e(d.h(0,1))},
$S:0}
A.cO9.prototype={
$1(d){var x=d.h(0,1)
x.toString
return", menos "+A.mv(A.it(x))},
$S:0}
A.cOa.prototype={
$1(d){return"deu-me "},
$S:0}
A.cOb.prototype={
$1(d){return"a minha parte foi "},
$S:0}
A.cOd.prototype={
$1(d){return", a meias"},
$S:0}
A.cOe.prototype={
$1(d){return B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.cOf.prototype={
$1(d){return"apaga isso"},
$S:0}
A.cOg.prototype={
$1(d){return"foram "},
$S:0}
A.cOh.prototype={
$1(d){var x=d.h(0,1)
x.toString
return", "+A.mv(A.it(x))+" disso de "},
$S:0}
A.cOi.prototype={
$1(d){var x,w=d.h(0,1)
w.toString
w=A.it(w)
x=d.h(0,2)
x.toString
return A.mv(w*(100+B.aq(x,null))/100)},
$S:0}
A.cOj.prototype={
$1(d){return"paguei"},
$S:0}
A.cOk.prototype={
$1(d){var x=d.h(0,3)
x.toString
return A.mv(A.it(x))},
$S:0}
A.cOl.prototype={
$1(d){var x=d.h(0,1)
x.toString
return", dividido por "+(A.dgP(x)+1)},
$S:0}
A.cOm.prototype={
$1(d){return", a meias"},
$S:0}
A.cOo.prototype={
$1(d){return", dividido por "+(E.c.ab(d.h(0,1).toLowerCase(),"t")?3:4)},
$S:0}
A.cOp.prototype={
$1(d){var x=d.h(0,3)
x.toString
return A.mv(A.it(x))+B.e(d.h(0,2))},
$S:0}
A.cOq.prototype={
$1(d){var x,w,v=B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(?:e|j\xe1|mas|para|pra|s\xf3\\s+que)(?![a-z\xe0-\xf6\xf8-\xff])|devolv",!1,!1,!1),u=d.h(0,0)
u.toString
u=E.c.a8(u,d.h(0,1).length)
x=!1
if(v.b.test(u)){v=B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(?:av\xf3s?|av\xf4s?|v\xf3|v\xf4|pais?|m\xe3e|tios?|tias?|empresa|patr\xe3o|chefe)(?![a-z\xe0-\xf6\xf8-\xff])|(?<![a-z\xe0-\xf6\xf8-\xff])(?:recebi|ganhei|sal\xe1rio|ordenado|irs|finan\xe7as|reforma|pens\xe3o|cada|toda|por\\s+m\xeas|todos\\s+os\\s+meses)(?![a-z\xe0-\xf6\xf8-\xff])",!1,!1,!1)
u=d.gQh()
if(!v.b.test(u)){v=d.h(0,4)
v.toString
v=A.it(v)
u=d.h(0,1)
u.toString
u=v*5>=A.it(u)
v=u}else v=x}else v=x
if(v){v=d.h(0,1)
v.toString
u=d.h(0,4)
u.toString
x=d.h(0,3)
if(x==null)x=""
w=$.q0()
if(w.z.h(0,w.h5(x))!=null)x=B.e(d.h(0,2))+" "+B.e(d.h(0,3))
else{x=d.h(0,2)
x.toString}x=A.d1c(d,v,u,x)
v=x}else{v=d.h(0,0)
v.toString}return v},
$S:0}
A.cOr.prototype={
$1(d){var x=B.b("menos|desconto|promo\xe7\xe3o",!0,!1,!1),w=d.h(0,0).toLowerCase()
if(!x.b.test(w)){x=B.b("com\\s+\\d\\d?\\s*(?:%|por\\s*cento)$",!0,!1,!1)
w=d.h(0,0).toLowerCase()
x=x.b.test(w)}else x=!0
if(x){x=d.h(0,1)
x.toString
x=A.it(x)
w=d.h(0,2)
w.toString
w=A.mv(x*(100-B.aq(w,null))/100)
x=w}else{x=d.h(0,0)
x.toString}return x},
$S:0}
A.cOs.prototype={
$1(d){var x,w=d.h(0,1)
w.toString
x=d.h(0,2)
if(x==null)x=d.h(0,3)
x.toString
return A.d1c(d,w,x,"")},
$S:0}
A.cOt.prototype={
$1(d){return"menos "},
$S:0}
A.cOu.prototype={
$1(d){var x,w,v=d.h(0,2)
v.toString
v=A.it(v)
x=d.h(0,1)
x.toString
x=A.it(x)
w=d.h(0,1)
w.toString
if(Math.abs(v-x)<A.it(w)*0.7){v=d.h(0,2)
v.toString
v=A.mv(A.it(v))}else{v=d.h(0,0)
v.toString}return v},
$S:0}
A.cOv.prototype={
$1(d){var x,w,v=d.h(0,1)
v.toString
v=A.it(v)
x=d.h(0,2)
x.toString
x=A.it(x)
w=d.h(0,4)
w.toString
if(Math.abs(v-x-A.it(w))<0.005){v=d.h(0,2)
v.toString
v=A.mv(A.it(v))
x=d.h(0,3)
w=d.h(0,4)
w.toString
w=", "+v+" "+B.e(x)+", "+A.mv(A.it(w))+" "+B.e(d.h(0,5))
v=w}else{v=d.h(0,0)
v.toString}return v},
$S:0}
A.cOw.prototype={
$1(d){return B.e(d.h(0,1))+", "+B.e(d.h(0,2))+" a "+B.e(d.h(0,3))+" cada"},
$S:0}
A.cOx.prototype={
$1(d){var x,w=d.h(0,1)
w.toString
w=A.it(w)
x=d.h(0,2)
x.toString
return A.mv(w/A.dgP(x))},
$S:0}
A.cOz.prototype={
$1(d){var x=d.h(0,1)
x.toString
return A.mv(A.it(x)/2)},
$S:0}
A.cAb.prototype={
$1(d){var x=this.a
return d<x.length?x[d]:""},
$S:41}
A.crI.prototype={
$1(d){return"Five_Guys"},
$S:0}
A.crJ.prototype={
$1(d){return"Trading_212"},
$S:0}
A.crK.prototype={
$1(d){return"100_Montaditos"},
$S:0}
A.crL.prototype={
$1(d){return"Office_365"},
$S:0}
A.crM.prototype={
$1(d){return"App_99"},
$S:0}
A.crN.prototype={
$1(d){return"multibanco"},
$S:0}
A.crO.prototype={
$1(d){var x=d.h(0,0)
x.toString
if(E.c.j(x,"al")||d.h(0,0)[0]!=="1")x="sal\xe1rio"
else{x=d.h(0,0)
x.toString}return x},
$S:0}
A.crP.prototype={
$1(d){return"no Dia_Super"},
$S:0}
A.crR.prototype={
$1(d){return"no Extra_Super"},
$S:0}
A.crS.prototype={
$1(d){return B.e(d.h(0,1))+"Nos_tv"},
$S:0}
A.crT.prototype={
$1(d){return B.e(d.h(0,1))+B.e(d.h(0,2))+"_tel"},
$S:0}
A.crU.prototype={
$1(d){return B.e(d.h(0,1))+"_"+B.e(d.h(0,2))+"_"+B.e(d.h(0,3))},
$S:0}
A.crV.prototype={
$1(d){return""},
$S:0}
A.crW.prototype={
$1(d){var x=d.h(0,1)
x.toString
return x},
$S:0}
A.crX.prototype={
$1(d){return"dinheiro_ "},
$S:0}
A.crY.prototype={
$1(d){return"com cart\xe3o"},
$S:0}
A.crZ.prototype={
$1(d){return"MBWay"},
$S:0}
A.cs_.prototype={
$1(d){return"caf\xe9_da_manh\xe3"},
$S:0}
A.cs1.prototype={
$1(d){return"Banco_alimentar"},
$S:0}
A.cs2.prototype={
$1(d){return" "},
$S:0}
A.cs3.prototype={
$1(d){return B.e(d.h(0,1))+B.e(d.h(0,2))+"feira"},
$S:0}
A.cs4.prototype={
$1(d){return" "},
$S:0}
A.cs5.prototype={
$1(d){return" "},
$S:0}
A.cs6.prototype={
$1(d){return" "},
$S:0}
A.cs7.prototype={
$1(d){return"50 c\xeantimos"},
$S:0}
A.cs8.prototype={
$1(d){return" "},
$S:0}
A.cs9.prototype={
$1(d){return"a meias"},
$S:0}
A.csa.prototype={
$1(d){return B.e(d.h(0,1))+" x de "+B.e(d.h(0,2))+" euros"},
$S:0}
A.csc.prototype={
$1(d){return"por m\xeas"},
$S:0}
A.csd.prototype={
$1(d){return"almo\xe7o"},
$S:0}
A.cse.prototype={
$1(d){return"jantar"},
$S:0}
A.csf.prototype={
$1(d){return"lanche"},
$S:0}
A.csg.prototype={
$1(d){return"abastecer"},
$S:0}
A.csh.prototype={
$1(d){return"estacionamento"},
$S:0}
A.csi.prototype={
$1(d){return"Nos_tv"},
$S:0}
A.cnI.prototype={
$1(d){var x,w=d.h(0,2).toLowerCase(),v=d.h(0,1)
if(w==="nos")x="nos_"
else x=E.c.ab(w,"m")?"me":w
return B.e(v)+" "+x},
$S:0}
A.cnJ.prototype={
$1(d){return B.e(d.h(0,1))+"_o"},
$S:0}
A.cOF.prototype={
$1(d){return B.e(d.h(0,1))+","+B.e(d.h(0,2))+"\u20ac"},
$S:0}
A.cOG.prototype={
$2(d,e){var x=this.a
return x.a=B.ap(x.a,d,e,null)},
$S:1322}
A.cAK.prototype={
$1(d){return d>=0&&d<this.a.length?this.a[d].c:""},
$S:41}
A.cAT.prototype={
$1(d){var x,w=!1
if(d>=0){x=this.a
if(d<x.length){w=x[d]
w=w.a===F.T&&w.e!=null}}return w?this.a[d]:null},
$S:z+10}
A.cAO.prototype={
$2(d,e){return G.eQ(F.T,d,e,0,!1,"",!0,!1,!1,null,null,null,!0)},
$S:z+11}
A.cpV.prototype={
$0(){var x,w,v,u,t=this.a,s=E.c.bs(t,":")+1,r=B.d(E.c.a8(t,s).split(","),y.s)
t=E.c.P(t,0,s)
x=B.x(r,y.N)
for(w=r.length,v=0;v<r.length;r.length===w||(0,B.p)(r),++v){u=r[v]
if(B.es(u,"-",0))x.push(B.C(u,"-"," "))}return t+E.b.aa(x,",")},
$S:45};(function installTearOffs(){var x=a._static_1
x(A,"enl","dkA",12)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.j6,[A.cNz,A.cNA,A.cNK,A.cxD,A.cxu,A.cxT,A.cxN,A.cvK,A.cvL,A.bdi,A.bdj,A.bdk,A.bdv,A.bdG,A.bdR,A.be1,A.be5,A.be6,A.be7,A.be8,A.bdl,A.bdm,A.bdn,A.bdo,A.bdp,A.bdq,A.bdr,A.bds,A.bdt,A.bdu,A.bdw,A.bdx,A.bdy,A.bdz,A.bdA,A.bdB,A.bdC,A.bdD,A.bdE,A.bdF,A.bdH,A.bdI,A.bdJ,A.bdK,A.bdL,A.bdM,A.bdN,A.bdO,A.bdP,A.bdQ,A.bdS,A.bdT,A.bdU,A.bdV,A.bdW,A.bdX,A.bdY,A.bdZ,A.be_,A.be0,A.be2,A.be3,A.be4,A.cO_,A.cO0,A.cO1,A.cOc,A.cOn,A.cOy,A.cOA,A.cOB,A.cOC,A.cOD,A.cOE,A.cO2,A.cO3,A.cO4,A.cO5,A.cO6,A.cO7,A.cO8,A.cO9,A.cOa,A.cOb,A.cOd,A.cOe,A.cOf,A.cOg,A.cOh,A.cOi,A.cOj,A.cOk,A.cOl,A.cOm,A.cOo,A.cOp,A.cOq,A.cOr,A.cOs,A.cOt,A.cOu,A.cOv,A.cOw,A.cOx,A.cOz,A.cAb,A.crI,A.crJ,A.crK,A.crL,A.crM,A.crN,A.crO,A.crP,A.crR,A.crS,A.crT,A.crU,A.crV,A.crW,A.crX,A.crY,A.crZ,A.cs_,A.cs1,A.cs2,A.cs3,A.cs4,A.cs5,A.cs6,A.cs7,A.cs8,A.cs9,A.csa,A.csc,A.csd,A.cse,A.csf,A.csg,A.csh,A.csi,A.cnI,A.cnJ,A.cOF,A.cAK,A.cAT])
x(B.lU,[A.cNZ,A.cNY,A.cNB,A.cNC,A.cND,A.cNO,A.cNR,A.cNS,A.cNT,A.cNU,A.cNV,A.cNW,A.cNX,A.cNE,A.cNF,A.cNG,A.cNH,A.cNI,A.cNJ,A.cNL,A.cNM,A.cNN,A.cNP,A.cNQ,A.cxy,A.cx1,A.cx2,A.cx3,A.cx4,A.cx5,A.cx6,A.cx7,A.cx8,A.cx9,A.cxb,A.cxc,A.cxd,A.cxe,A.cvM,A.cxf,A.cxg,A.cxH,A.cxh,A.cxp,A.cxi,A.cxj,A.cOG,A.cAO])
x(B.nR,[A.cxG,A.cpV])
w(A.adc,D.r2)})()
B.wO(b.typeUniverse,JSON.parse('{"adc":{"r2":[]}}'))
var y=(function rtii(){var x=B.a4
return{I:x("Y<j,k>"),X:x("F<cW>"),s:x("F<j>"),t:x("F<aw>"),a:x("+(cW,j(e_))"),g:x("cW"),F:x("cH"),N:x("j"),D:x("aw"),i:x("kz"),S:x("k")}})();(function constants(){var x=a.makeConstList
C.eBX=new B.c(F.cN,"(?:a )?minha parte d[oa]s?(?= )")
C.erN=new B.c(F.fW,"(?:eu )?(?:s\xf3 )?(?:paguei|pago|pus) (?:s\xf3 )?{f} (?:da conta(?: d[aeo])?|do total(?: de)?)")
C.eHV=new B.c(F.cN,"a conta(?: (?:foi|eram|era|s\xe3o|deu|de|em)(?= )| d[ao](?= (?:restaurante|bar|jantar|almo\xe7o|caf\xe9|hotel|supermercado|mercado|churrasco|noite)))?(?! d[aeo] )")
C.eCF=new B.c(F.iH,"encomenda (?:d[ao]|n[ao])(?= )")
C.elj=new B.c(F.cN,"(?:j\xe1 )?(?:com|depois d) ?o desconto(?: de {s})?(?= ?$)")
C.ec1=new B.c(F.dw,"(?:(?:e|no fim|no final|mas|com|j\xe1|agora) )*(?:com o desconto|com a promo\xe7\xe3o|com o vale|com (?:o )?(?:cup\xe3o|cupom)|no fim|no final|ficou em|ficaram em|ficou por|ficaram por|saiu por|sa\xedram por|deixaram-me por|fizeram-me por|disse para ficar com|disse pra ficar com)(?: (?:foram|s\xe3o|paguei|ficou|por|em))* {s}")
C.eqK=new B.c(F.dw,"(?:e |no fim )?(?:paguei|custou-me|ficou em) (?:s\xf3 )?{s}(?=$)(?<=(?:%|por cento|desconto|promo\xe7\xe3o)[^\\d]*\\d[\\d.,]*(?: ?(?:\u20ac|euros?|reais))?)")
C.egZ=new B.c(F.em,"(?:(?:com|e|tinha|menos|a) )*{f} (?:de desconto|a menos)")
C.ecm=new B.c(F.em,"(?:a|por|com) {f} do pre\xe7o")
C.eG9=new B.c(F.em,"(?:(?:e|com|tinha|tinham|havia|menos|fizeram-me|fizeram|me|tiraram-me|tiraram|abateram|deram-me|era|estavam?|a|em|desconto|de|um) )*{p} ?(?:%|por cento)(?: (?:de desconto|de promo\xe7\xe3o|a menos|menos))?(?! (?:de (?:gorjeta|iva|servi\xe7o)|a mais))")
C.eHn=new B.c(F.lO,"(?:(?:e|mais|com|deixei|deix\xe1mos|dei|um) )*{p} ?(?:%|por cento) (?:de gorjeta|de servi\xe7o|a mais)")
C.eou=new B.c(F.fX,"(?:(?:e|com|usei|usando|tinha|tive|menos|um|o|uns|me|fizeram-me|fizeram|tiraram-me|tiraram|abateram-me|abateram|deram-me|descontaram) )+(?:(?:vale|cup\xe3o|cupom|desconto|cart\xe3o presente|cart\xe3o oferta|cashback)(?: de)? {s}|{s} (?:de|do|em|no|com o|com um) (?:desconto|vale|cup\xe3o|cupom|cart\xe3o|tal\xe3o|cashback|pontos|seguro|seguradora))")
C.eCi=new B.c(F.fX,"(?:e |mas )?(?:abateram-me|abateram|tiraram-me|tiraram|descontaram-me|descontaram) {s}")
C.eb1=new B.c(F.k2,"(?:mas |que )?(?:(?:antes|normalmente|originalmente|em vez de|a etiqueta dizia|etiqueta dizia|o pre\xe7o era) )+(?:(?:custavam?|valiam?|estavam?|eram?|a) )*{s}")
C.e8S=new B.c(F.fY,"(?:(?:e|mais|deixei|deix\xe1mos|dei|com) )*{s} (?:de|para a|pra|em) (?:gorjeta|portes|envio|entrega|frete)")
C.epM=new B.c(F.cM,"(?:(?:e|mas|depois) )*(?:cada um d)?(?:(?:os|as) )?(?:meus |minhas )?{n} (?:amig[oa]s|colegas|irm\xe3os|irm\xe3s|prim[oa]s|companheir[oa]s|vizinh[oa]s) (?:(?:devolvem-me|devolveram-me|devolveu-me|d\xe3o-me|d\xe1-me|deram-me|deu-me|devem-me|deve-me|pagou-me|pagaram-me|paga-me|pagam-me|me (?:devolvem|devolveram|devolveu|d\xe3o|d\xe1|deram|deu|devem|deve|pagou|pagaram))|(?:pagam?|pagou|pagaram|p\xf5e|p\xf5em|p\xf4s|puseram|cobre|cobrem|devolvem?|devolveu|devolveram|devem?|deu|deram|d\xe3o|d\xe1|mandou|transferiu|passou|contribuiu com|entrou com|reembolsa|reembolsou)) (?:s\xf3 )?{s}(?: cada(?: uma?)?)?")
C.egf=new B.c(F.cM,"(?:(?:e|mas|depois) )*(?<g>(?:[oa] )?[a-z\xe0-\xff]+ e (?:[oa] )?(?!eu)[a-z\xe0-\xff]+) (?:(?:devolvem-me|devolveram-me|devolveu-me|d\xe3o-me|d\xe1-me|deram-me|deu-me|devem-me|deve-me|pagou-me|pagaram-me|paga-me|pagam-me|me (?:devolvem|devolveram|devolveu|d\xe3o|d\xe1|deram|deu|devem|deve|pagou|pagaram))|(?:pagam?|pagou|pagaram|p\xf5e|p\xf5em|p\xf4s|puseram|cobre|cobrem|devolvem?|devolveu|devolveram|devem?|deu|deram|d\xe3o|d\xe1|mandou|transferiu|passou|contribuiu com|entrou com|reembolsa|reembolsou)) {s} cada(?: uma?)?")
C.eo1=new B.c(F.iG,"(?:e )?(?:(?:deram-me|devolveram-me|recebi|sobraram|sobraram-me|me deram|me devolveram|tive) {s} (?:de troco|de volta(?! d[aeo] ))|(?:o )?troco(?: (?:foi|foram|de|deu))? {s}|{s} de (?:troco|volta))")
C.eAo=new B.c(F.en,"(?:e )?(?:paguei|pago|pagando) com (?:(?:uma nota|uma) de )?{s}(?= ?$)")
C.eA3=new B.c(F.en,"(?:e )?(?:paguei|dei|dei-lhe|pagando) (?:com )?(?:(?:uma nota|uma) de )?{s}(?= ?,|(?: (?:em|n[oa]|(?<=dei[^,]*)pel[oa]) (?:[oa] )?[a-z\xe0-\xff]+)? ?,)")
C.eku=new B.c(F.cN,"(?:e )?cada um (?:pagou|paga|p\xf4s) (?:o seu|a sua(?: parte)?)(?=.*\\d)")
C.e3e=new B.c(F.cA,"(?:(?:e|mas|a mim|eu|s\xf3|disso) )*(?:pago eu s\xf3|tocam-me|toca-me|tocou-me|calhou-me|coube-me|me toca|(?:d\xe1|deu)(?= \\S+(?: (?:euros|reais))? (?:a|para|por|cada))|(?:a )?minha parte(?: (?:\xe9|era|s\xe3o|foram|foi|eram))?|paguei s\xf3|pago s\xf3|pus s\xf3|s\xf3 paguei|s\xf3 pago|s\xf3 pus|eu paguei|eu pus|eu pago|fiquei com|entrei com) {s}(?: (?:a cada(?: um)?|cada(?: um)?|por cabe\xe7a|por pessoa|para cada(?: um)?))?")
C.eh4=new B.c(F.cA,"(?:e )?cada um (?:pagou |paga |p\xf4s |deu )?{s}")
C.eeE=new B.c(F.cA,"(?:a |s\xe3o )?{s} (?:por cabe\xe7a|por pessoa|a cada um|para cada um|s\xe3o meus|\xe9 meu)")
C.exK=new B.c(F.fW,"(?:(?:e|mas|eu|s\xf3|a minha parte|\xe9|era|pago|paguei|convidei|pus) )*{f} (?:\xe9 meu|\xe9 minha|era minha|calha-me|toca-me)")
C.ek2=new B.c(F.iF,"(?:e |mas )?(?:{who} (?:me )?(?:pagam?|pagou|pagaram|p\xf5e|p\xf4s|d\xe1|deu|cobre|devolve|devolveu|deve|fica com|ficou com|paga-me|devolveu-me|deu-me|d\xe1-me) {f}|{f} (?:(?:quem )?paga|pagou|\xe9|era|fica para|foi) (?:d[oa] )?(?!meu|minha)(?:[oa] )?(?:(?:meu|minha) )?[a-z\xe0-\xff]+)")
C.eg1=new B.c(F.fW,"(?:(?:e|mas|eu|s\xf3|a minha parte|\xe9|era|pago|paguei|convidei|pus) )*{f}(?: d[aeo](?= )|(?= ?,| ?$| \\d))(?! (?:quilo|kilo|litro|hora|pre\xe7o|desconto))")
C.eqr=new B.c(F.cM,"(?:(?:e|mas|depois|s\xf3 que|j\xe1) )*(?:(?:(?<p>{who}) )?(?:devolvem-me|devolveram-me|devolveu-me|d\xe3o-me|d\xe1-me|deram-me|deu-me|devem-me|deve-me|pagou-me|pagaram-me|paga-me|pagam-me|me (?:devolvem|devolveram|devolveu|d\xe3o|d\xe1|deram|deu|devem|deve|pagou|pagaram)) (?:j\xe1 )?{s}(?: de volta)?|{who} (?:j\xe1 )?(?:me )?(?:pagam?|pagou|pagaram|p\xf5e|p\xf5em|p\xf4s|puseram|cobre|cobrem|devolvem?|devolveu|devolveram|devem?|deu|deram|d\xe3o|d\xe1|mandou|transferiu|passou|contribuiu com|entrou com|reembolsa|reembolsou) {s})")
C.ez_=new B.c(F.cM,"(?:e |mas )?(?:{s} (?:s\xe3o|eram|foram) (?:d[oa]|de|para) (?!mim)(?<p>{who})(?= ?,|$)|menos {s} (?:que )?(?:paga|cobre|p\xf4s|pagou) {who})")
C.eiD=new B.c(M.o8,"(?:e )?(?:(?:a )?(?:divid|partilh|rach)[a-z\xe0-\xff]+ )?com (?:(?:os|as) )?(?:(?:meus|minhas|outros|outras|uns|mais) )*{n} (?:amig[oa]s|colegas|prim[oa]s|irm\xe3os|irm\xe3s|pessoas|companheir[oa]s)")
C.ehQ=new B.c(F.fZ,"(?:(?:e|a|foi|para|pra|que) )*(?:(?:divid|reparti|partilh|rach|compartilh)[a-z\xe0-\xff]+ |pag\xe1mos |pagamos )?(?:a meias )?(?:(?:entre|por|(?<=(?:[ai]d[oa]s?|mos|dir) )em) (?:(?:os|as|n\xf3s) )?|(?<=(?:mos|dir) )(?:os|as) ){n}(?: (?:partes|pessoas|irm\xe3os|irm\xe3s|amig[oa]s))?(?= ?,| ?$)")
C.egB=new B.c(F.eo,"(?:para|pra) {n}(?= \\d)")
C.efo=new B.c(F.eo,"(?:e )?(?:\xe9ramos|somos|fomos|est\xe1vamos) {n}(?: pessoas)?|{n} pessoas")
C.euL=new B.c(F.ep,"(?:(?:e|pag\xe1mos|pagamos|pago|foi|vai|fomos|tudo) )*(?:a meias|a dividir|(?:cada um|cada qual) (?:o seu|a sua parte)|metade cada(?: um)?|{who} (?:paga|pagou|p\xf4s|devolveu|me pagou) a (?:sua parte|parte d(?:ele|ela))|dividimos|dividido|dividida|repartimos|partilh\xe1mos|partilhamos|partilhado|rachamos|rach\xe1mos|rachado|dividi|rachei|partilhei)(?: (?:entre todos|a conta|tudo))?")
C.eDX=new B.c(F.e5,"(?:com|entre) (?!(?:cart\xe3o|dinheiro|um|uma|os|as|mb|mbway|pix|paypal|desconto) ?)(?:[oa] )?(?:(?:meu|minha) )?[a-z\xe0-\xff]+(?:, ?(?:[oa] )?[a-z\xe0-\xff]+)*(?: e (?!eu)(?:[oa] )?(?:(?:meu|minha) )?[a-z\xe0-\xff]+)?")
C.ewg=new B.c(F.iH,"(?:que )?(?:custavam?|valiam?|marcava)(?: (?:a|em))?(?= {s})")
C.cFz=x([C.eBX,C.erN,C.eHV,C.eCF,C.elj,C.ec1,C.eqK,C.egZ,C.ecm,C.eG9,C.eHn,C.eou,C.eCi,C.eb1,C.e8S,C.epM,C.egf,C.eo1,C.eAo,C.eA3,C.eku,C.e3e,C.eh4,C.eeE,C.exK,C.ek2,C.eg1,C.eqr,C.ez_,C.eiD,C.ehQ,C.egB,C.efo,C.euL,C.eDX,C.ewg],B.a4("F<+(fT,j)>"))
C.cSW=x(["","","dois","tr\xeas","quatro","cinco","seis","sete","oito","nove","dez"],y.s)
C.eBu=new B.c("oe","ao")
C.esK=new B.c("ae","ao")
C.esL=new B.c("ai","al")
C.evh=new B.c("ei","el")
C.eBy=new B.c("oi","ol")
C.eAR=new B.c("n","m")
C.dpD=x([C.eBu,C.esK,C.esL,C.evh,C.eBy,C.eAR],B.a4("F<+(j,j)>"))
C.cwk=x(["konto","giro","banco","conta","account","bank","checking"],y.s)
C.d7Q=x(["conta corrente","conta a ordem","conta a_ ordem","conta do banco","conta bancaria","conta","banco","conta ordenado","conta principal","conta salario","cartao de debito","cartao","debito"],y.s)
C.dZE=new D.fX("main","account_balance_rounded",C.cwk,C.d7Q)
C.cyH=x(["bargeld","bar","dinheiro","cash","numerario","carteira"],y.s)
C.dfd=x(["dinheiro","numerario","cash","carteira","dinheiro vivo","dinheiro na mao","especie","porta moedas","notas"],y.s)
C.dZu=new D.fX("cash","mdi_cash",C.cyH,C.dfd)
C.did=x(["tagesgeld","spar","poupan","saving","mealheiro","cofrinho"],y.s)
C.cC0=x(["conta poupanca","conta de poupanca","conta poupancas","poupanca","poupancas","mealheiro","cofrinho","porquinho","cofre","caixinha"],y.s)
C.dZK=new D.fX("savings","",C.did,C.cC0)
C.cJ8=x(["paypal","pay pal","conta paypal","conta do paypal"],y.s)
C.dZv=new D.fX("paypal","",L.mg,C.cJ8)
C.cRm=x(["cartao de credito","credito","visa","mastercard"],y.s)
C.dZO=new D.fX("credit","",I.N2,C.cRm)
C.d_T=x(["depot","broker","acoes","investimento","corretora","etf"],y.s)
C.cJ0=x(["corretora","conta de investimento","investimentos","depot"],y.s)
C.dZy=new D.fX("stocks","",C.d_T,C.cJ0)
C.dFK=x([C.dZE,C.dZu,C.dZK,C.dZv,C.dZO,C.dZy],B.a4("F<fX>"))
C.eKy=new B.am(["food","Supermercado",35,"supermercado, super, mercearia, alimenta\xe7\xe3o, comida, compras do m\xeas, mercado, feira, compras de casa, despensa"])
C.eKk=new B.am(["eat","Restaurantes",16,"restaurantes, restaurante, comer fora, bares, bares e restaurantes, caf\xe9s, caf\xe9, refei\xe7\xf5es, lanches, delivery"])
C.eNm=new B.am(["care","Drogaria",14,"drogaria, higiene, beleza, cosm\xe9tica, cosm\xe9ticos, cuidados pessoais, perfumaria, higiene pessoal"])
C.eJX=new B.am(["hair","Cabeleireiro",25,"cabeleireiro, barbeiro, cabelo, sal\xe3o, barbearia"])
C.eJR=new B.am(["clothes","Roupa",45,"roupa, roupas, moda, vestu\xe1rio"])
C.eNw=new B.am(["shoes","Sapatos",65,"sapatos, cal\xe7ado, cal\xe7ados, t\xe9nis, t\xeanis"])
C.eKg=new B.am(["jewelry","Joias",60,"joias, joalharia, joalheria, acess\xf3rios"])
C.eKa=new B.am(["tech","Tecnologia",60,"tecnologia, eletr\xf3nica, eletr\xf4nica, eletr\xf4nicos, inform\xe1tica, computador, t\xe9cnica"])
C.eMz=new B.am(["phone","Telem\xf3vel",20,"telem\xf3vel, celular, telefone, net e telem\xf3vel, telecomunica\xe7\xf5es"])
C.eMd=new B.am(["photo","Fotografia",80,"fotografia, fotos, c\xe2mara, c\xe2mera"])
C.eLG=new B.am(["gaming","Videojogos",45,"videojogos, jogos, videogames, games"])
C.eLm=new B.am(["office","Escrit\xf3rio",15,"escrit\xf3rio, trabalho, papelaria"])
C.eKW=new B.am(["school","Estudos",30,"estudos, escola, universidade, faculdade, educa\xe7\xe3o, forma\xe7\xe3o, cursos, explica\xe7\xf5es"])
C.eLp=new B.am(["books","Livros",15,"livros, leitura"])
C.eJS=new B.am(["home","Limpeza",18,"limpeza, lar, produtos de limpeza, utilidades"])
C.eMK=new B.am(["kitchen","Cozinha",30,"cozinha"])
C.eLt=new B.am(["decor","Decora\xe7\xe3o",35,"decora\xe7\xe3o, deco"])
C.eJN=new B.am(["furniture","M\xf3veis",70,"m\xf3veis, mob\xedlia, mobili\xe1rio, decora\xe7\xe3o"])
C.eK1=new B.am(["tools","Bricolage",25,"bricolage, ferramentas, obras, repara\xe7\xf5es, reformas, consertos, manuten\xe7\xe3o"])
C.eNd=new B.am(["garden","Jardim",25,"jardim, jardinagem, plantas"])
C.eLX=new B.am(["crafts","Trabalhos manuais",15,"trabalhos manuais, artesanato, costura"])
C.eLe=new B.am(["hobby","Passatempos",30,"passatempos, passatempo, hobbies, hobby"])
C.eMp=new B.am(["fun","Lazer",25,"lazer, divers\xe3o, entretenimento, tempos livres, tempo livre, sair, sa\xeddas, passeios"])
C.eNr=new B.am(["party","Festas",30,"festas, festa, noite, copos, baladas, balada"])
C.eMB=new B.am(["sport","Desporto",35,"desporto, desportos, esporte, esportes, gin\xe1sio, academia, fitness"])
C.eLU=new B.am(["outdoor","Ar livre",50,"ar livre, campismo, montanha"])
C.eNF=new B.am(["bike","Bicicleta",40,"bicicleta, bici, bike, ciclismo"])
C.eMX=new B.am(["fuel","Combust\xedvel",50,"combust\xedvel, gasolina, gas\xf3leo, abastecer, posto"])
C.eNb=new B.am(["parking","Estacionamento",5,"estacionamento, parque, parking"])
C.eNE=new B.am(["car","Carro",80,"carro, autom\xf3vel, viatura, ve\xedculo, mota, moto"])
C.eMQ=new B.am(["transit","Transportes",12,"transportes, transporte, transportes p\xfablicos, transporte p\xfablico, mobilidade, desloca\xe7\xf5es, t\xe1xis"])
C.eNs=new B.am(["travel","Viagens",180,"viagens, viagem, f\xe9rias"])
C.eKL=new B.am(["kids","Crian\xe7as",25,"crian\xe7as, crian\xe7a, filhos, filho, filha, beb\xe9, beb\xea, mi\xfados, fam\xedlia"])
C.eNi=new B.am(["toys","Brinquedos",20,"brinquedos"])
C.eK6=new B.am(["pets","Animais",30,"animais, animais de estima\xe7\xe3o, animal de estima\xe7\xe3o, pets, pet, bichos"])
C.eMP=new B.am(["health","Sa\xfade",22,"sa\xfade, farm\xe1cia, m\xe9dico, m\xe9dicos, medicamentos, rem\xe9dios"])
C.eNv=new B.am(["subs","Subscri\xe7\xf5es",13,"subscri\xe7\xf5es, subscri\xe7\xe3o, assinaturas, assinatura, streaming"])
C.eNC=new B.am(["gifts","Presentes",30,"presentes, presente, prendas, prenda, ofertas, doa\xe7\xf5es"])
C.eM2=new B.am(["smoke","Tabaco",6,"tabaco, fumar, cigarros"])
C.eL8=new B.am(["power","Luz",70,"luz, eletricidade, energia, g\xe1s, luz e g\xe1s, \xe1gua e luz"])
C.eL7=new B.am(["housing","Casa",300,"casa, habita\xe7\xe3o, moradia, renda, casa e renda, aluguel, presta\xe7\xe3o da casa, contas, contas da casa, despesas fixas, faturas"])
C.eM0=new B.am(["savings","Poupan\xe7a",100,"poupan\xe7a, poupan\xe7as, investimento, investimentos, economias"])
C.eKp=new B.am(["income","Sal\xe1rio",1800,"sal\xe1rio, ordenado, vencimento, rendimentos, receitas"])
C.eLI=new B.am(["post","Correios",8,"correios, envios"])
C.eJO=new B.am(["gov","Impostos",40,"impostos, taxas, burocracia, multas"])
C.dI_=x([C.eKy,C.eKk,C.eNm,C.eJX,C.eJR,C.eNw,C.eKg,C.eKa,C.eMz,C.eMd,I.a1b,C.eLG,C.eLm,C.eKW,C.eLp,C.eJS,C.eMK,C.eLt,C.eJN,C.eK1,C.eNd,C.eLX,C.eLe,C.eMp,C.eNr,C.eMB,C.eLU,C.eNF,C.eMX,C.eNb,C.eNE,C.eMQ,C.eNs,C.eKL,C.eNi,C.eK6,C.eMP,C.eNv,C.eNC,C.eM2,C.eL8,C.eL7,I.a1a,C.eM0,C.eKp,C.eLI,C.eJO],B.a4("F<+(j,j,t,j)>"))
C.dS3={janeiro:0,fevereiro:1,marco:2,abril:3,maio:4,junho:5,julho:6,agosto:7,setembro:8,outubro:9,novembro:10,dezembro:11}
C.ky=new B.Y(C.dS3,[1,2,3,4,5,6,7,8,9,10,11,12],y.I)
C.dU2={zero:0,um:1,uma:2,dois:3,duas:4,tres:5,quatro:6,cinco:7,seis:8,sete:9,oito:10,nove:11,dez:12,onze:13,doze:14,treze:15,catorze:16,quatorze:17,quinze:18,dezasseis:19,dezesseis:20,dezassete:21,dezessete:22,dezoito:23,dezanove:24,dezenove:25}
C.zd=new B.Y(C.dU2,[0,1,1,2,2,3,4,5,6,7,8,9,10,11,12,13,14,14,15,16,16,17,17,18,19,19],y.I)
C.dPE={dois:0,duas:1,"tr\xeas":2,quatro:3,cinco:4,seis:5,sete:6,oito:7,nove:8,dez:9}
C.dMI=new B.Y(C.dPE,[2,2,3,4,5,6,7,8,9,10],y.I)
C.dQ4={"cada trimestre|trimestral(?:mente)?|(?:ao|por) trimestre":0,"cada semestre|semestral(?:mente)?|(?:2|duas) vezes (?:por|ao) ano":1,"quinzenal(?:mente)?|cada quinzena|(?:por|toda) quinzena|semana sim ,? ?semana nao":2,"bimestral(?:mente)?":3,"(?:(?:em )?cada mes|(?:de )?todos os meses|(?:de )?todo (?:o )?mes|mensal(?:mente)?|mensais|(?:ao|por|a_) mes)":4,"cada semana|todas as semanas|toda semana|semanal(?:mente)?|(?:a_|por) semana":5,"cada dia|todos os dias|todo (?:o )?dia|diariamente|diario|(?:ao|por) dia":6,"(?:cada ano|todos os anos|todo (?:o )?ano|anual(?:mente)?|anuais|(?:ao|por) ano)":7,"(?:eh |como |sao )?(?:um |uma )?(?:gasto|pagamento|movimento|despesa|custo|conta) (?:fix[oa]|recorrente)|(?:eh |como )(?:um |uma )?(?:fix[oa]|recorrente)|recorrente|(?:por |em |com |no )?debito (?:direto|automatico)":8}
C.dNb=new B.Y(C.dQ4,[H.kV,H.kW,H.kU,K.qI,H.f3,H.kT,H.kS,H.kX,H.f3],B.a4("Y<j,+(eb,k)>"))
C.dQK={cem:0,cento:1,duzentos:2,trezentos:3,quatrocentos:4,quinhentos:5,seiscentos:6,setecentos:7,oitocentos:8,novecentos:9,duzentas:10,trezentas:11,quatrocentas:12,quinhentas:13,seiscentas:14,setecentas:15,oitocentas:16,novecentas:17}
C.dNf=new B.Y(C.dQK,[100,100,200,300,400,500,600,700,800,900,200,300,400,500,600,700,800,900],y.I)
C.dVk={segunda:0,terca:1,quarta:2,quinta:3,sexta:4,sabado:5,domingo:6}
C.WR=new B.Y(C.dVk,[1,2,3,4,5,6,7],y.I)
C.dOR={vinte:0,trinta:1,quarenta:2,cinquenta:3,cinqenta:4,sessenta:5,setenta:6,oitenta:7,noventa:8}
C.WU=new B.Y(C.dOR,[20,30,40,50,50,60,70,80,90],y.I)
C.dRb={"\xe9":0,"\xe0":1,"\xe0s":2,"p\xf4r":3,"est\xe1":4}
C.dNH=new B.Y(C.dRb,["eh","a_","as_","por_","esta_"],B.a4("Y<j,j>"))
C.dPJ={"primeir[oa]":0,"segund[oa]":1,"terceir[oa]":2,"quart[oa]":3,"ultim[oa]":4,"anterior|penultim[oa]|outr[oa]|de antes":5,"do meio":6,"mais (?:car[oa]|alt[oa])|maior":7,"mais (?:barat[oa]|baix[oa])|menor":8}
C.dNV=new B.Y(C.dPJ,[F.rT,F.rU,F.rV,F.rW,F.rX,F.l9,F.rY,F.rZ,F.t_],B.a4("Y<j,kz>"))
C.dVl={"a metade":0,metade:1,"um ter\xe7o":2,"a ter\xe7a parte":3,"dois ter\xe7os":4,"a quarta parte":5,"um quarto":6}
C.dO0=new B.Y(C.dVl,[2,2,3,3,1.5,4,4],B.a4("Y<j,er>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"fco","e_q",()=>{var w="devolveram-me",v="devolvi "
return B.d([D.aU("(?:pr[\xe9\xea]mio) (?:leya|cam\xf5es|nobel|saramago)","livro"),D.aU("envio da devolu\xe7\xe3o","portes"),D.aU("^\\W*(?:(?:e|tamb\xe9m|depois|ah|ainda) )*(?:ganhei|vendi|devolvi) [^\\d,\u20ac$]*?(?:mas|e) (?:depois )?(?:paguei|comprei) (?!{s})",""),D.aU("(?:devolu\xe7\xe3o|reembolso|pagamento) do empr\xe9stimo","empr\xe9stimo"),D.aU("(?:para )?(?:festejar|celebrar|comemorar) (?:(?:a|uma) venda|(?:que )?(?:vendi|ganhei|recebi))[^\\d,\u20ac$]*",""),D.aU("(?:porque|j\xe1 que|como) (?:devolvi|mandei de volta) (?:o|a|os|as) (?:outr[oa]s?|velh[oa]s?|primeir[oa]s?|antig[oa]s?)",""),D.aU("ganhei (?:peso|quilos|m\xfasculo|tempo)(?: (?:por isso|ent\xe3o))?",""),D.aU("(?:para )?(?:festejar|celebrar|comemorar) (?:o |a |um |uma )(?:meu |minha )?(?:pr[\xe9\xea]mio|b[\xf3\xf4]nus|subs\xeddio|sal\xe1rio|ordenado|d\xe9cimo terceiro|reembolso|devolu\xe7\xe3o|gorjetas|promo\xe7\xe3o|aumento|indemniza\xe7\xe3o)(?: (?:do|da|de|dos) (?:trabalho|chefe|empresa|natal|f\xe9rias|irs|finan\xe7as|ir))?",""),D.aU("com (?:o )?dinheiro (?:do|da|dos|das) (?:meu |minha )?(?:pr[\xe9\xea]mio|b[\xf3\xf4]nus|subs\xeddio|sal\xe1rio|ordenado|d\xe9cimo terceiro|reembolso|devolu\xe7\xe3o|gorjetas|promo\xe7\xe3o|aumento|indemniza\xe7\xe3o)(?: (?:do|da|de|dos) (?:trabalho|chefe|empresa|natal|f\xe9rias|irs|finan\xe7as|ir))?",""),D.aU("com (?:o |a |as )(?:meu |minha )?(?:pr[\xe9\xea]mio|b[\xf3\xf4]nus|subs\xeddio|sal\xe1rio|ordenado|d\xe9cimo terceiro|reembolso|devolu\xe7\xe3o|gorjetas|promo\xe7\xe3o|aumento|indemniza\xe7\xe3o)(?: (?:do|da|de|dos) (?:trabalho|chefe|empresa|natal|f\xe9rias|irs|finan\xe7as|ir))?",""),D.aU("(?:gastei|usei) (?:o|a|as|parte do|parte da) (?:meu |minha )?(?:pr[\xe9\xea]mio|b[\xf3\xf4]nus|subs\xeddio|sal\xe1rio|ordenado|d\xe9cimo terceiro|reembolso|devolu\xe7\xe3o|gorjetas|promo\xe7\xe3o|aumento|indemniza\xe7\xe3o)(?: (?:do|da|de|dos) (?:trabalho|chefe|empresa|natal|f\xe9rias|irs|finan\xe7as|ir))? (?:em|num|numa|no|na|para)","gastei"),D.aU("imposto (?:sobre|de) (?:o |a )?(?:rendimentos?|renda)","impostos"),D.aU("(?:sobre |para |como )+(?:negociar|pedir) (?:o|um) (?:meu )?(?:sal\xe1rio|ordenado|aumento)",""),D.aU("(?:sobre |para |como )+ganhar (?:mais )?dinheiro",""),D.aU("sem juros",""),D.aU("(?:estavam?|j\xe1) (?:estava |estavam )?(?:esgotad[oa]s?|vendid[oa]s?)(?: (?:por isso|ent\xe3o))?",""),D.aU("comiss\xe3o (?:da|do|para a|para o) (?:imobili\xe1ria|ag\xeancia|corretor|mediador)a?","renda imobili\xe1ria"),D.aU("pr[\xe9\xea]mio (?:anual )?do seguro","seguro"),D.aU("seguro de (?:cancelamento|devolu\xe7\xe3o|reembolso)","seguro"),D.aU("(?:portes|custos?|taxa|frete) (?:de|da|do) devolu\xe7\xe3o","portes"),D.aU("(?:recebi|chegou|chegou-me) (?:a (?:minha )?(?:encomenda|fatura|conta)|o (?:meu )?(?:pacote|pedido))(?: d[aeo])?",""),D.aU("(?:devolvi|entreguei|devolvemos) (?:o |a |os |as )((?:(?:carro|carrinha|mota|scooter|bicicleta|trotinete) (?:de aluguer|alugad[oa]|de aluguel)|livros? (?:\xe0|da|na) biblioteca)),?(?: e)?(?: (?:paguei|pag\xe1mos|pagamos))?(?= {s}| {w} {s})","$1"),D.aU("(?:(?:mas|que) )?(?:[oa] )?(?:{w} )?(?:depois |logo |ainda )?(?:me (?:vai )?(?:devolve|paga|d\xe1|devolver|pagar)|(?:devolve|paga|d\xe1|devolver|pagar)-me|vai (?:devolver|pagar)(?:-me)?)(?: (?:depois|amanh\xe3|logo|isso))?(?=\\W*$|,|(?<!\\d.*)\\s+{s}\\W*$)",""),D.aU("(?:mas )?(?:ainda|nunca) (?:n\xe3o )?(?:me )?(?:[oa]s? )?(?:devolveram|reembolsaram|recebi|pagaram|foi devolvid[oa]|foram devolvid[oa]s|vendi)",""),D.aU("(?:mas )?n\xe3o me (?:devolveram|reembolsaram|pagaram)",""),D.aU("porque (?:me )?(?:tinham )?(?:cobraram|cobrado|paguei|cobrou)(?:-me)? (?:duas vezes|a mais|em dobro|a dobrar)",""),D.aU("(?:apoio|subs\xeddio|ajuda) (?:da|do) (?:c\xe2mara|estado|governo|junta)","subs\xeddio"),D.aU("entrada (?:extra|de dinheiro)","recebi"),D.aU("(cau\xe7\xe3o|sinal|dep\xf3sito) devolvid[oa]","devolveram-me a $1"),D.aU("(?:indemnizaram|indemnizou|compensaram)-me(?: com)?|me indenizaram(?: em)?",w),D.aU("fiz ({s}) a (?=vender|dar|fazer|limpar|tomar)","ganhei $1 a "),D.aU("(?:creditou|creditaram)-me|me (?:creditou|creditaram)",w),D.aU("(?:sa\xedram|calharam|saiu)-me (?={s})","ganhei "),D.aU("(?:garrafas|latas|vasilhame) (?:devolvid|entregue)[oa]?s?","devolvi garrafas"),D.aU("(?:devolveu|pagou|deu)-me os ({s}) que (?:eu )?lhe (?:emprestei|tinha emprestado|dei)","deu-me $1"),D.aU("me (?:devolveu|pagou|deu) os ({s}) que (?:eu )?(?:lhe )?(?:emprestei|tinha emprestado|dei)(?: (?:para|pra|a) el[ea])?","me deu $1"),D.aU("(?:pedi|peguei) ({s}) emprestad[oa]s? (?:ao?|do|da|com o|com a) ((?:meu |minha )?{w})","$2 deu-me $1"),D.aU("(?:mandei|enviei|levei) (?:de volta|para tr\xe1s) (?=(?:o|a|os|as|um|uma) )",v),D.aU("(?:mandei|enviei) (?=(?:o|a|os|as) {w} de volta)",v),D.aU("(?:subaluguei|sublocamos|subloquei)","recebi"),D.aU("[oa] {w} (?:comprou-me|me comprou) (?:o|a|os|as) ({t}) por (?={s})","vendi $1 por "),D.aU("cr\xe9dito (?=d[aeo] (?:edp|galp|endesa|meo|nos|vodafone|\xe1gua|luz|conta))","reembolso "),D.aU("(?:recuperei|recuper\xe1mos|recebi de volta) (?=(?:a cau\xe7\xe3o|o dep\xf3sito|o sinal))","devolveram-me "),D.aU("(?:fez-me|me fez|mandou-me|me mandou) (?:um |uma )?(?:mb ?way|mbway|pix|transfer\xeancia) (?:de )?(?={s})","deu-me ")],B.a4("F<+(cW,j(e_))>"))})
x($,"fcr","e_s",()=>D.cL0("de volta|recuperei|devolvi|devolveram|devolveu|devolu\xe7\xe3o|reembolso|reembolsaram|vendi|vendid[oa]s?|venda","portes|envio|frete|comiss\xe3o|comiss\xf5es|taxas?|limpeza|danos|estragos|repara\xe7\xf5es","menos|ficaram com|descontaram|descontando|tirando","n\xe3o|ainda|quero|vou","de|do|da|dos|das|por|pela|pelo|pelos|a|o|os|as|em|um|uma|e|mas|na|no|vinted|olx|ebay|ctt|paguei|euros"))
x($,"f32","cWK",()=>{var w=C.ky.gci()
return"("+w.aa(w,"|")+")"})
x($,"ez5","dsn",()=>A.e6M())
x($,"fcu","e_v",()=>D.bky("vazi[oa]s?|chei[oa]s?|apaga|tira|elimina|remove|exclui|muda|corrige|digo|desculpa|outr[oa]s?|cada\\s+(?:m\xeas|semana|ano|dia)|todos\\s+os\\s+meses|por\\s+m\xeas|recebi\\s+(?:o|a|um|uma)|ganhei|sal\xe1rio|ordenado|vendi|devolvi|gr\xe1tis|pelos\\s+anos|de\\s+anos|anivers\xe1rio|natal|p\xe1scoa|(?:m\xe3e|pai|pais|mam\xe3|pap\xe1|av\xf3s?|av\xf4s?|v\xf3|v\xf4|chefe|patr\xe3o|sogr[oa]s?|tios?|tias?)\\s+(?:me\\s+(?:deu|deram|d\xe1|mandou)|(?:deu|deram|d\xe1|mandou)-me)|(?:empresa|patr\xe3o|chefe|cliente)\\s+(?:pagou-me|deu-me|me\\s+pagou)","c\xeantimos?|centavos?",C.dMI,C.cFz,"euros?|reais|real|paus",null,"tamb\xe9m|depois|al\xe9m disso|ah|ent\xe3o|e|mas|ou seja|por isso|ent\xe3o|em|com|de|por|a|entre|que|um|uma|o|j\xe1|s\xf3|no fim",C.dO0,"eram?|s\xe3o|\xe9|foi|foram|saiu(?: por)?|sa\xedram|custaram|custou|deu","(?!(?:eu|me|se|o|a|lhe|que|e|j\xe1|n\xe3o|s\xf3|nos|os|as|parte|mas|depois|cada|isso|quem)(?![a-z\xe0-\xff]))(?:(?:o|a|os|as|um|uma) )?(?!(?:conta|total|soma|jantar|almo\xe7o|renda)(?![a-z\xe0-\xff]))(?:(?:meu|minha|meus|minhas) )?(?!(?:parte|metade)(?![a-z\xe0-\xff]))[a-z\xe0-\xff]+(?: de (?:casa|quarto|turma|trabalho|equipa))?"))
x($,"fcw","e_x",()=>B.d([new B.c(A.ew("(?<![a-z\xe0-\xf6\xf8-\xff])((?:apaga|tira|elimina|remove)\\s+(?:isso|isto|o\\s+\xfaltimo|essa))\\s+(?!(?:e|de|do|da|por|em|que)(?![a-z\xe0-\xf6\xf8-\xff]))(?=[a-z\xe0-\xff].*\\d)"),new A.cO_()),new B.c(A.ew("^\\W*(?:(?:e|mas|afinal)\\s+)*[oa]s?\\s+[a-z\xe0-\xf6\xf8-\xff&]+\\s+de\\s+(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))[\\s,]+(?:vou\\s+devolver|devolvo-?[oa]?s?|devolvi(?:-[oa]s?)?|(?:eu\\s+)?[oa]s?\\s+devolvo)(?=\\W*$|[\\s,.]+(?:(?:e|ah)\\s+(?=(?:e|ah|depois|tamb\xe9m|ainda|um|uma|o|a|os|as|no|na|minha|meu|mais)\\s)|tamb\xe9m\\s|depois\\s|(?:e|ah)\\s+(?!(?:dez|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|mei[ao]|cinco|pouco|picos|tal)(?![a-z\xe0-\xff]))[a-z\xe0-\xff]{4,}\\s))"),new A.cO0()),new B.c(A.ew("^\\W*(?:(?:afinal|no\\s+fim|mas)[\\s,]+)+(?:([oa]s?\\s+[a-z\xe0-\xf6\xf8-\xff&]+)\\s+n\xe3o|n\xe3o\\s+([oa]s?\\s+[a-z\xe0-\xf6\xf8-\xff&]+))(?=\\W*$|[\\s,.]+(?:(?:e|ah)\\s+(?=(?:e|ah|depois|tamb\xe9m|ainda|um|uma|o|a|os|as|no|na|minha|meu|mais)\\s)|tamb\xe9m\\s|depois\\s|(?:e|ah)\\s+(?!(?:dez|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|mei[ao]|cinco|pouco|picos|tal)(?![a-z\xe0-\xff]))[a-z\xe0-\xff]{4,}\\s))"),new A.cO1()),new B.c(A.ew("[\\s,]+(?:a\\s+)?metade\\s+d[oa]\\s+[a-z\xe0-\xf6\xf8-\xff&]+\\s+(?:est\xe1|estava|vem|vinha)\\s+\\S+$"),new A.cOc()),new B.c(A.ew("^\\W*(?:(?:e|foi|ficou|com\\s+a\\s+gorjeta)\\s+)*(?:arredondado|arredondei|arredond\xe1mos|arredondamos)\\s+(?:para|pra|a)\\s+(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))(?=\\W*$|[\\s,.]+(?:(?:e|ah)\\s+(?=(?:e|ah|depois|tamb\xe9m|ainda|um|uma|o|a|os|as|no|na|minha|meu|mais)\\s)|tamb\xe9m\\s|depois\\s|(?:e|ah)\\s+(?!(?:dez|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|mei[ao]|cinco|pouco|picos|tal)(?![a-z\xe0-\xff]))[a-z\xe0-\xff]{4,}\\s))"),new A.cOn()),new B.c(A.ew("^\\W*(?:afinal\\s+)?(?:(?:a\\s+loja|eles)\\s+)?(?:(?:deu|deram|d\xe1|d\xe3o|devolveu|devolveram|pagou|pagaram|mandou|mandaram|transferiu|deve|devem|vai\\s+(?:dar|devolver|pagar))[-\\s]me|me\\s+(?:deu|deram|d\xe1|d\xe3o|devolveu|devolveram|pagou|pagaram|mandou|mandaram|transferiu|deve|devem|vai\\s+(?:dar|devolver|pagar)))\\s+(?:tudo|o\\s+dinheiro(?:\\s+todo)?)(?=\\W*$|[\\s,.]+(?:(?:e|ah)\\s+(?=(?:e|ah|depois|tamb\xe9m|ainda|um|uma|o|a|os|as|no|na|minha|meu|mais)\\s)|tamb\xe9m\\s|depois\\s|(?:e|ah)\\s+(?!(?:dez|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|mei[ao]|cinco|pouco|picos|tal)(?![a-z\xe0-\xff]))[a-z\xe0-\xff]{4,}\\s))"),new A.cOy()),new B.c(A.ew("(^\\W*|[\\s,]+)(?:(?:e|ah|depois|tamb\xe9m)\\s+)*(?:tive|recebi)\\s+de\\s+volta\\s+(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))(?:\\s+d[aeo])?"),new A.cOA()),new B.c(A.ew("[\\s,]+(?:e\\s+)?(?:divid|partilh|compartilh|reparti|rach)[a-z]+\\s+(?:os|as|em)\\s+(dois|duas|tr\xeas|quatro|cinco|seis|sete|oito|nove|dez|[2-9](?!\\d)|1\\d)(?![a-z\xe0-\xf6\xf8-\xff])(?!\\s+(?:vezes|presta\xe7\xf5es|parcelas))"),new A.cOB()),new B.c(A.ew("(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))[\\s,]+(?:mas\\s+|e\\s+)?(?:j\xe1\\s+)?recebi\\s+(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))\\s+de\\s+volta(?![a-z\xe0-\xf6\xf8-\xff])"),new A.cOC()),new B.c(A.ew("(?<![a-z\xe0-\xf6\xf8-\xff])(?:estavam?|custavam?)\\s+(?:a\\s+|por\\s+)?(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))[\\s,]+(?:mas\\s+|e\\s+)?(?:paguei|comprei\\s+por|ficou\\s+(?:em|por))\\s+(?:s\xf3\\s+)?(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))"),new A.cOD()),new B.c(A.ew("(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))[\\s,]+dei\\s+(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))\\s+(?:j\xe1\\s+)?com\\s+(?:a\\s+)?gorjeta(?![a-z\xe0-\xf6\xf8-\xff])"),new A.cOE()),new B.c(A.ew("((?<![a-z\xe0-\xf6\xf8-\xff])(?:deu|deram|d\xe1|d\xe3o|devolveu|devolveram|pagou|pagaram|mandou|mandaram|transferiu|deve|devem|vai\\s+(?:dar|devolver|pagar))-me)\\s+o\\s+dinheiro(?![a-z\xe0-\xf6\xf8-\xff])"),new A.cO2()),new B.c(A.ew("(^\\W*|[\\s,]+)(?:(?:e|ah|depois|tamb\xe9m)\\s+)*devolvi\\s+(?:o|a|os|as)\\s+([a-z\xe0-\xf6\xf8-\xff&]+)[\\s,]+(?=(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))(?=\\W*$|[\\s,.]+(?:(?:e|ah)\\s+(?=(?:e|ah|depois|tamb\xe9m|ainda|um|uma|o|a|os|as|no|na|minha|meu|mais)\\s)|tamb\xe9m\\s|depois\\s|(?:e|ah)\\s+(?!(?:dez|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|mei[ao]|cinco|pouco|picos|tal)(?![a-z\xe0-\xff]))[a-z\xe0-\xff]{4,}\\s)))"),new A.cO3()),new B.c(A.ew("(\\d)\\s+(?=\\d[\\d.,]*\\s+(?:disso|desses|dos\\s+quais)(?![a-z\xe0-\xf6\xf8-\xff]))"),new A.cO4()),new B.c(A.ew("(?:^\\W*|(?<=\\d(?:\\s*\u20ac|\\s+(?:euros?|reais))?)[\\s,]+|(?<=\\d[^\\d]{0,30}),\\s*)(?:mas\\s+|e\\s+)?(?:o|a)\\s+(?:(?:meu|minha)\\s+)?(?!eu(?![a-z\xe0-\xf6\xf8-\xff])|empresa(?![a-z\xe0-\xf6\xf8-\xff])|patr\xe3o(?![a-z\xe0-\xf6\xf8-\xff])|chefe(?![a-z\xe0-\xf6\xf8-\xff])|cliente(?![a-z\xe0-\xf6\xf8-\xff]))([a-z\xe0-\xf6\xf8-\xff&]+)\\s+(?:pagou|p\xf4s|contribuiu\\s+com|entrou\\s+com)\\s+(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))(?=\\W*$|[\\s,.]+(?:(?:e|ah)\\s+(?=(?:e|ah|depois|tamb\xe9m|ainda|um|uma|o|a|os|as|no|na|minha|meu|mais)\\s)|tamb\xe9m\\s|depois\\s|(?:e|ah)\\s+(?!(?:dez|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|mei[ao]|cinco|pouco|picos|tal)(?![a-z\xe0-\xff]))[a-z\xe0-\xff]{4,}\\s))"),new A.cO5()),new B.c(A.ew("^\\W*(?:(?:paguei|pago|foi|\xe9)\\s+)?(?:em|a)\\s+(?:(dois|duas|tr\xeas|quatro|cinco|seis|sete|oito|nove|dez|[2-9](?!\\d)|1\\d))\\s+(?:vezes|presta\xe7\xf5es|parcelas)(?=\\W*$|[\\s,.]+(?:(?:e|ah)\\s+(?=(?:e|ah|depois|tamb\xe9m|ainda|um|uma|o|a|os|as|no|na|minha|meu|mais)\\s)|tamb\xe9m\\s|depois\\s|(?:e|ah)\\s+(?!(?:dez|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|mei[ao]|cinco|pouco|picos|tal)(?![a-z\xe0-\xff]))[a-z\xe0-\xff]{4,}\\s))"),new A.cO6()),new B.c(A.ew("^(\\W*)(?:\xe9ramos|somos|fomos)\\s+(dois|duas|tr\xeas|quatro|cinco|seis|sete|oito|nove|dez|[2-9](?!\\d)|1\\d)[\\s,]+(?:e\\s+)?(.*\\d.*?)[\\s,]+(?:a\\s+dividir|dividimos|rachamos|rach\xe1mos|a\\s+meias)(?:\\s+(?:a\\s+conta|tudo))?(?=\\W*$|[\\s,.]+(?:(?:e|ah)\\s+(?=(?:e|ah|depois|tamb\xe9m|ainda|um|uma|o|a|os|as|no|na|minha|meu|mais)\\s)|tamb\xe9m\\s|depois\\s|(?:e|ah)\\s+(?!(?:dez|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|mei[ao]|cinco|pouco|picos|tal)(?![a-z\xe0-\xff]))[a-z\xe0-\xff]{4,}\\s))"),new A.cO7()),new B.c(A.ew("(?<![a-z\xe0-\xf6\xf8-\xff])(?:\xe9ramos|somos|fomos)\\s+(dois|duas|tr\xeas|quatro|cinco|seis|sete|oito|nove|dez|[2-9](?!\\d)|1\\d)\\s+a\\s+(?:pagar|dividir)(?![a-z\xe0-\xf6\xf8-\xff])"),new A.cO8()),new B.c(A.ew("(?<![a-z\xe0-\xf6\xf8-\xff])(?:usei|descontei)\\s+(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))\\s+(?:do|de|em)\\s+(?:cart\xe3o|saldo|pontos|vales?|cup\xe3o|cupom|cashback)(?![a-z\xe0-\xf6\xf8-\xff])"),new A.cO9()),new B.c(A.ew("(?<![a-z\xe0-\xf6\xf8-\xff])(?:d\xe1|d\xe3o)-me\\s+(?=(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))(?=\\W*$|[\\s,.]+(?:(?:e|ah)\\s+(?=(?:e|ah|depois|tamb\xe9m|ainda|um|uma|o|a|os|as|no|na|minha|meu|mais)\\s)|tamb\xe9m\\s|depois\\s|(?:e|ah)\\s+(?!(?:dez|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|mei[ao]|cinco|pouco|picos|tal)(?![a-z\xe0-\xff]))[a-z\xe0-\xff]{4,}\\s)))"),new A.cOa()),new B.c(A.ew("(?<![a-z\xe0-\xf6\xf8-\xff])(?:e\\s+)?cada\\s+uma?\\s+(?:pagou|paga|p\xf4s)\\s+(?:o\\s+seu|a\\s+sua(?:\\s+parte)?)[\\s,]+(?:e\\s+)?eu\\s+(?:paguei\\s+|pus\\s+)?(?=(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))(?=\\W*$|[\\s,.]+(?:(?:e|ah)\\s+(?=(?:e|ah|depois|tamb\xe9m|ainda|um|uma|o|a|os|as|no|na|minha|meu|mais)\\s)|tamb\xe9m\\s|depois\\s|(?:e|ah)\\s+(?!(?:dez|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|mei[ao]|cinco|pouco|picos|tal)(?![a-z\xe0-\xff]))[a-z\xe0-\xff]{4,}\\s)))"),new A.cOb()),new B.c(A.ew("[\\s,]+(?:e\\s+)?(?:(?:o|a|meu|minha)\\s+)*(?!eu(?![a-z\xe0-\xf6\xf8-\xff]))[a-z\xe0-\xf6\xf8-\xff&]+(?:\\s+de\\s+[a-z\xe0-\xf6\xf8-\xff&]+)?\\s+(?:me\\s+)?(?:pagou|paga|p\xf4s|deu|d\xe1|p\xf5e|devolveu|devolve)(?:-me)?\\s+(?:a\\s+)?metade(?![a-z\xe0-\xf6\xf8-\xff])(?!\\s+d[oae])"),new A.cOd()),new B.c(A.ew("(?<![a-z\xe0-\xf6\xf8-\xff])(por|entre|em)\\s+(dois|duas|tr\xeas|quatro|cinco|seis|sete|oito|nove|dez|[2-9](?!\\d)|1\\d)\\s+pessoas(?![a-z\xe0-\xf6\xf8-\xff])"),new A.cOe()),new B.c(A.ew("^\\W*(?:mas\\s+|afinal\\s+)?(?:(?:o|a)\\s+)(?:(?:meu|minha)\\s+)?(?!eu(?![a-z\xe0-\xf6\xf8-\xff]))[a-z\xe0-\xf6\xf8-\xff&]+\\s+(?:pagou|ofereceu|convidou)(?:\\s+tudo|\\s+isso|-me)?(?=\\W*$|[\\s,.]+(?:(?:e|ah)\\s+(?=(?:e|ah|depois|tamb\xe9m|ainda|um|uma|o|a|os|as|no|na|minha|meu|mais)\\s)|tamb\xe9m\\s|depois\\s|(?:e|ah)\\s+(?!(?:dez|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|mei[ao]|cinco|pouco|picos|tal)(?![a-z\xe0-\xff]))[a-z\xe0-\xff]{4,}\\s))"),new A.cOf()),new B.c(A.ew("^\\W*(?:(?:estavam?|era|eram|com|em|o|a|mas|e)\\s+)*(?:promo\xe7\xe3o|saldos?|liquida\xe7\xe3o|vale|cup\xe3o|cupom|desconto)\\s+(?:(?:ficou|ficaram|saiu|foi|foram|paguei|s\xe3o|a|por|em|s\xf3)\\s+)+(?=(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))(?=\\W*$|[\\s,.]+(?:(?:e|ah)\\s+(?=(?:e|ah|depois|tamb\xe9m|ainda|um|uma|o|a|os|as|no|na|minha|meu|mais)\\s)|tamb\xe9m\\s|depois\\s|(?:e|ah)\\s+(?!(?:dez|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|mei[ao]|cinco|pouco|picos|tal)(?![a-z\xe0-\xff]))[a-z\xe0-\xff]{4,}\\s)))"),new A.cOg()),new B.c(A.ew("[\\s,]+(?:e\\s+)?(?:desses|destes|dos\\s+quais|disso|da\xed)[\\s,]+(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))\\s+(?:s\xe3o|eram|foram|\xe9|era|foi)\\s+(?:de\\s+|em\\s+|para\\s+)?(?=[a-z\xe0-\xf6\xf8-\xff&]+(?=\\W*$|[\\s,.]+(?:(?:e|ah)\\s+(?=(?:e|ah|depois|tamb\xe9m|ainda|um|uma|o|a|os|as|no|na|minha|meu|mais)\\s)|tamb\xe9m\\s|depois\\s|(?:e|ah)\\s+(?!(?:dez|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|mei[ao]|cinco|pouco|picos|tal)(?![a-z\xe0-\xff]))[a-z\xe0-\xff]{4,}\\s)))"),new A.cOh()),new B.c(A.ew("(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))[\\s,]+(?:e\\s+|mais\\s+|com\\s+)+(\\d\\d?)\\s*(?:%|por\\s*cento)\\s+(?:de\\s+gorjeta|de\\s+servi\xe7o)(?![a-z\xe0-\xf6\xf8-\xff])"),new A.cOi()),new B.c(A.ew("(?<![a-z\xe0-\xf6\xf8-\xff])(?:eu\\s+)?adiantei(?![a-z\xe0-\xf6\xf8-\xff])"),new A.cOj()),new B.c(A.ew("(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))[\\s,]+(?:e\\s+)?(?:(?:\xe9ramos|somos)|(?:(?:divid|partilh|compartilh|reparti|rach)[a-z]+\\s+)?(?:por|entre|em))\\s+(dois|duas|tr\xeas|quatro|cinco|seis|sete|oito|nove|dez|[2-9](?!\\d)|1\\d)[\\s,]+(?:por\\s+isso\\s+|ent\xe3o\\s+|logo\\s+|d\xe1\\s+|deu\\s+|s\xe3o\\s+|ficou\\s+)*(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))\\s+(?:(?:a|para)\\s+)?(?:cada(?:\\s+uma?)?|por\\s+(?:cabe\xe7a|pessoa))(?![a-z\xe0-\xf6\xf8-\xff])"),new A.cOk()),new B.c(A.ew("(?<![a-z\xe0-\xf6\xf8-\xff])(?:(?:que|e)\\s+)?(?:a\\s+)?(?:divid|partilh|compartilh|reparti|rach)[a-z]+\\s+com\\s+(?:mais\\s+|os\\s+(?:meus\\s+)?|as\\s+(?:minhas\\s+)?)?(dois|duas|tr\xeas|quatro|cinco|seis|sete|oito|nove|dez|[2-9](?!\\d)|1\\d)\\s+[a-z\xe0-\xf6\xf8-\xff&]+"),new A.cOl()),new B.c(A.ew("(?<![a-z\xe0-\xf6\xf8-\xff])(?:(?:que|e)\\s+)?(?:a\\s+)?(?:divid|partilh|compartilh|reparti|rach)[a-z]+\\s+com\\s+(?:(?:o|a)\\s+)?(?:(?:meu|minha)\\s+)?[a-z\xe0-\xf6\xf8-\xff&]+(?![a-z\xe0-\xf6\xf8-\xff])"),new A.cOm()),new B.c(A.ew("(?<![a-z\xe0-\xf6\xf8-\xff])(?:eu\\s+)?(?:paguei|pago|pus)\\s+(?:s\xf3\\s+|apenas\\s+)?um\\s+(ter\xe7o|quarto)(?![a-z\xe0-\xf6\xf8-\xff])"),new A.cOo()),new B.c(A.ew("(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))((?:\\s+(?!euros?(?![a-z\xe0-\xf6\xf8-\xff])|reais(?![a-z\xe0-\xf6\xf8-\xff]))[a-z\xe0-\xf6\xf8-\xff&]+){0,4}?)[\\s,]+(?:mas\\s+|e\\s+)?(?:eu\\s+)?(?:(?:pus|dei|entrei\\s+com|coloquei)\\s+(?:s\xf3|apenas|somente)|(?:s\xf3|apenas|somente)\\s+(?:pus|dei|paguei|coloquei)|paguei\\s+(?:s\xf3|apenas|somente)|(?:a\\s+)?minha\\s+parte(?:\\s+(?:foi|foram|\xe9|s\xe3o|era|eram|deu))?)\\s+(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))(?=\\W*$|[\\s,.]+(?:(?:e|ah)\\s+(?=(?:e|ah|depois|tamb\xe9m|ainda|um|uma|o|a|os|as|no|na|minha|meu|mais)\\s)|tamb\xe9m\\s|depois\\s|(?:e|ah)\\s+(?!(?:dez|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|mei[ao]|cinco|pouco|picos|tal)(?![a-z\xe0-\xff]))[a-z\xe0-\xff]{4,}\\s))"),new A.cOp()),new B.c(A.ew("(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))((?:\\s+(?!euros?(?![a-z\xe0-\xf6\xf8-\xff])|reais(?![a-z\xe0-\xf6\xf8-\xff]))[a-z\xe0-\xf6\xf8-\xff&]+){0,4}?)[\\s,.]+(?:mas\\s+|e\\s+|depois\\s+|s\xf3\\s+que\\s+)*(?:(?:o|a|os|as|meu|minha|um|uma)\\s+)*(?:(?!av\xf3s?(?![a-z\xe0-\xf6\xf8-\xff])|pais?(?![a-z\xe0-\xf6\xf8-\xff])|m\xe3e(?![a-z\xe0-\xf6\xf8-\xff])|tios?(?![a-z\xe0-\xf6\xf8-\xff])|tias?(?![a-z\xe0-\xf6\xf8-\xff])|empresa(?![a-z\xe0-\xf6\xf8-\xff])|patr\xe3o(?![a-z\xe0-\xf6\xf8-\xff])|chefe(?![a-z\xe0-\xf6\xf8-\xff]))([a-z\xe0-\xf6\xf8-\xff&]+)\\s+)?(?:j\xe1\\s+|depois\\s+)?(?:(?:deu|deram|d\xe1|d\xe3o|devolveu|devolveram|pagou|pagaram|mandou|mandaram|transferiu|deve|devem|vai\\s+(?:dar|devolver|pagar))[-\\s]me|me\\s+(?:deu|deram|d\xe1|d\xe3o|devolveu|devolveram|pagou|pagaram|mandou|mandaram|transferiu|deve|devem|vai\\s+(?:dar|devolver|pagar)))\\s+(?:de\\s+volta\\s+)?(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))(?:\\s+de\\s+volta|\\s+(?:para|pra|pela?o?)\\s+(?:[oa]\\s+)?[a-z\xe0-\xf6\xf8-\xff&]+)?(?=\\W*$|[\\s,.]+(?:(?:e|ah)\\s+(?=(?:e|ah|depois|tamb\xe9m|ainda|um|uma|o|a|os|as|no|na|minha|meu|mais)\\s)|tamb\xe9m\\s|depois\\s|(?:e|ah)\\s+(?!(?:dez|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|mei[ao]|cinco|pouco|picos|tal)(?![a-z\xe0-\xff]))[a-z\xe0-\xff]{4,}\\s))"),new A.cOq()),new B.c(A.ew("(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))[\\s,]+(?:(?:mas|e|com|tinha|tive|menos|um|desconto|de|estava|estavam)\\s+)*(\\d\\d?)\\s*(?:%|por\\s*cento)(?:\\s+(?:de\\s+)?(?:desconto|promo\xe7\xe3o|a\\s+menos|menos))?(?![a-z\xe0-\xf6\xf8-\xff])"),new A.cOr()),new B.c(A.ew("(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))[\\s,]+(?:menos\\s+(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))\\s+(?:de|do|da|em|com)\\s+(?:um\\s+|o\\s+)?(?:vales?|desconto|cup\xe3o|cupom|cashback|cart\xe3o|seguro|seguradora|pontos)|(?:mas\\s+|e\\s+)?(?:com|usei|usando|tinha)\\s+(?:um\\s+|o\\s+)?(?:vale|cup\xe3o|cupom|cart\xe3o\\s+(?:de\\s+)?(?:presente|oferta)|cashback)\\s+de\\s+(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento)))(?![a-z\xe0-\xf6\xf8-\xff])"),new A.cOs()),new B.c(A.ew("^\\W*(?:mas\\s+|e\\s+)?(?:usei|tinha|com)\\s+(?:um\\s+|o\\s+)?(?:vale|cup\xe3o|cupom|cashback)\\s+de\\s+(?=(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))(?=\\W*$|[\\s,.]+(?:(?:e|ah)\\s+(?=(?:e|ah|depois|tamb\xe9m|ainda|um|uma|o|a|os|as|no|na|minha|meu|mais)\\s)|tamb\xe9m\\s|depois\\s|(?:e|ah)\\s+(?!(?:dez|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|mei[ao]|cinco|pouco|picos|tal)(?![a-z\xe0-\xff]))[a-z\xe0-\xff]{4,}\\s)))"),new A.cOt()),new B.c(A.ew("(?<!(?:custava|custavam|era|eram|antes|de)\\s)(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))[\\s,]+(?:(?:mas|e|com|em|no|na|o|a|de|final)\\s+)*(?:(?:desconto|vale|cup\xe3o|cupom|saldos?|promo\xe7\xe3o|gorjeta|liquida\xe7\xe3o)[\\s,]+(?:(?:paguei|ficou|ficaram|saiu|sa\xedram|s\xe3o|deu|por|a|em|s\xf3)\\s+)*|dei\\s+(?:logo\\s+)?|(?:reduzid|baixad|rebaixad)[oa]s?\\s+(?:para|pra|a)\\s+|arredondei\\s+(?:para|pra)\\s+)(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))(?=\\W*$|[\\s,.]+(?:(?:e|ah)\\s+(?=(?:e|ah|depois|tamb\xe9m|ainda|um|uma|o|a|os|as|no|na|minha|meu|mais)\\s)|tamb\xe9m\\s|depois\\s|(?:e|ah)\\s+(?!(?:dez|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|mei[ao]|cinco|pouco|picos|tal)(?![a-z\xe0-\xff]))[a-z\xe0-\xff]{4,}\\s))"),new A.cOu()),new B.c(A.ew("(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))[\\s,:]+(?:dos\\s+quais\\s+)?(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))\\s+((?:de|do|da|em|no|na)\\s+[a-z\xe0-\xf6\xf8-\xff&]+)[\\s,]+(?:e\\s+)?(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))\\s+((?:de|do|da|em|no|na)\\s+[a-z\xe0-\xf6\xf8-\xff&]+)(?=\\W*$|[\\s,.]+(?:(?:e|ah)\\s+(?=(?:e|ah|depois|tamb\xe9m|ainda|um|uma|o|a|os|as|no|na|minha|meu|mais)\\s)|tamb\xe9m\\s|depois\\s|(?:e|ah)\\s+(?!(?:dez|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|mei[ao]|cinco|pouco|picos|tal)(?![a-z\xe0-\xff]))[a-z\xe0-\xff]{4,}\\s))"),new A.cOv()),new B.c(A.ew("([a-z\xe0-\xf6\xf8-\xff&]+)\\s+(dois|duas|tr\xeas|quatro|cinco|seis|sete|oito|nove|dez|[2-9](?!\\d)|1\\d)\\s+a\\s+(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))(?=\\W*$|[\\s,.]+(?:(?:e|ah)\\s+(?=(?:e|ah|depois|tamb\xe9m|ainda|um|uma|o|a|os|as|no|na|minha|meu|mais)\\s)|tamb\xe9m\\s|depois\\s|(?:e|ah)\\s+(?!(?:dez|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|mei[ao]|cinco|pouco|picos|tal)(?![a-z\xe0-\xff]))[a-z\xe0-\xff]{4,}\\s))"),new A.cOw()),new B.c(A.ew("(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))[\\s,]+(?:e\\s+|a\\s+)?(?:divid|partilh|compartilh|reparti|rach)[a-z]+\\s+(?:por|entre|em)\\s+(dois|duas|tr\xeas|quatro|cinco|seis|sete|oito|nove|dez|[2-9](?!\\d)|1\\d)(?![a-z\xe0-\xf6\xf8-\xff])(?!\\s+(?:vezes|presta\xe7\xf5es|parcelas))"),new A.cOx()),new B.c(A.ew("(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))[\\s,]+(?:(?:e\\s+)?(?:paguei|pago)\\s+(?:s\xf3\\s+)?(?:a\\s+)?metade|metade\\s+cada(?:\\s+uma?)?|(?:pago\\s+)?a\\s+meias)(?![a-z\xe0-\xf6\xf8-\xff])"),new A.cOz())],B.a4("F<+(cW,j(e_))>")))
x($,"fct","e_u",()=>A.ew("[\\s,]*(?:(?<![a-z\xe0-\xf6\xf8-\xff])(?:mas|e|com|tinha|tive|tinham|menos|um|estavam?|foi|desconto|de)\\s+)*(\\d\\d?)\\s*(?:%|por\\s*cento)(?:(?<=(?<![a-z\xe0-\xf6\xf8-\xff])(?:desconto\\s+de|menos)\\s+\\d{1,2}\\s*(?:%|por\\s*cento))|\\s+(?:de\\s+|em\\s+)?(?:desconto|promo\xe7\xe3o|a\\s+menos|menos))(?![a-z\xe0-\xf6\xf8-\xff])(?!\\s+de\\s+gorjeta)"))
x($,"fcs","e_t",()=>A.ew("[\\s,]*(?:(?<![a-z\xe0-\xf6\xf8-\xff])(?:e|mais|com|dei|deixei|uma?|gorjeta|de)\\s+)*(\\d\\d?)\\s*(?:%|por\\s*cento)(?:\\s+(?:a\\s+mais\\s+)?(?:de|da|para|pro)\\s+(?:a\\s+|o\\s+)?(?:gorjeta|servi\xe7o|gar\xe7om)|\\s+a\\s+mais)(?![a-z\xe0-\xf6\xf8-\xff])"))
x($,"f2W","ayj",()=>B.b("^(?:euros?|eur|euritos|reais|real|brl|paus?|pilas?|contos?|mangos|dolar(?:es)?|usd|libras?|francos?|kwanzas?|meticais)$",!0,!1,!1))
x($,"eYB","d6x",()=>B.b("^(?:centimos?|centavos?|cents?)$",!0,!1,!1))
x($,"f5z","dV0",()=>B.b("(R\\$|[\u20ac$\xa3])?\\s?(\\d{1,3}(?:[.,]\\d{3})+(?:[.,]\\d{1,2})?(?!\\d)|\\d+(?:[.,:']\\d{1,2}(?!\\d))?)\\s?([\u20ac$\xa3])?(\\s?%|[\xba\xaa\xb0]|k\\b)?|[a-z\xe0-\xf6\xf8-\xff][\\wa-z\xe0-\xf6\xf8-\xff'&+-]*(?:\\.com\\b)?|&|[.,;:!?]",!1,!1,!1))
x($,"eYY","dOy",()=>B.b("(?<![a-z\xe0-\xf6\xf8-\xff\\d])(?:(?:(?:at[\xe9e]|desde|antes|depois|por\\s+volta|l[\xe1a]\\s+para)\\s+)?\xe0s\\s+(?:\\d{1,2}(?:[:.h]\\d\\d)?|uma|duas|tr[\xeae]s|quatro|cinco|seis|sete|oito|nove|dez|onze|doze)(?:\\s+(?:00|15|30|45)(?!\\s*(?:\u20ac|euros?|reais)))?(?![\\d.,]*\\d)(?!\\s*(?:\u20ac|euros?|reais|c[\xeae]nt))(?:\\s+(?:e|menos)\\s+(?:meia|um\\s+quarto|quarto|dez|vinte|cinco|quinze|vinte\\s+e\\s+cinco|\\d{1,2}(?![.,]?\\d)))?(?:\\s*h(?:oras)?(?![a-z\xe0-\xf6\xf8-\xff]))?(?:\\s+em\\s+ponto)?(?:\\s+d[ae]\\s+(?:manh[\xe3a]|tarde|noite|madrugada))?|(?:(?:at[\xe9e]|desde|antes|depois|por\\s+volta|para)\\s+)?(?:as|das|pelas|umas)\\s+(?:\\d{1,2}[:h]\\d\\d|(?:\\d{1,2}(?:[:.h]\\d\\d)?|uma|duas|tr[\xeae]s|quatro|cinco|seis|sete|oito|nove|dez|onze|doze)(?:\\s+(?:e|menos)\\s+(?:meia|um\\s+quarto|quarto|dez|vinte|cinco|quinze|vinte\\s+e\\s+cinco|\\d{1,2}(?![.,]?\\d)))?(?:(?:\\s*h(?:oras)?(?![a-z\xe0-\xf6\xf8-\xff])|\\s+em\\s+ponto|(?:\\s+d[ae]\\s+(?:manh[\xe3a]|tarde|noite|madrugada)))+|(?<=meia)))|(?:(?:ao|pelo)\\s+)?meio[\\s-]dia(?:\\s+e\\s+meia)?|(?:\xe0\\s+)?meia[\\s-]noite|\\d{1,2}\\s?h(?:\\d\\d)?(?![a-z\xe0-\xf6\xf8-\xff\\d&]))(?![a-z\xe0-\xf6\xf8-\xff])",!1,!1,!1))
x($,"f1z","dRC",()=>B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(?:s\xe3o|\xe9)\\s+(?:\\d{1,2}(?:[:.h]\\d\\d)?|uma|duas|tr[\xeae]s|quatro|cinco|seis|sete|oito|nove|dez|onze|doze)(?:\\s+(?:e|menos)\\s+(?:meia|um\\s+quarto|quarto|dez|vinte|cinco|quinze|vinte\\s+e\\s+cinco|\\d{1,2}(?![.,]?\\d)))?(?:\\s+em\\s+ponto|\\s+horas|(?:\\s+d[ae]\\s+(?:manh[\xe3a]|tarde|noite|madrugada)))(?![a-z\xe0-\xf6\xf8-\xff])",!1,!1,!1))
x($,"f3m","dSY",()=>{var w,v=B.a4("j(e_)"),u=B.D(y.g,v)
for(v=B.bs(["(?:five|5)\\s+guys",new A.crI(),"trading\\s+212",new A.crJ(),"(?:100|cem)\\s+montaditos",new A.crK(),"(?:office|microsoft)\\s+365",new A.crL(),"(?:99|noventa e nove)(?:\\s?(?:pop|t[\xe1a]xi)|(?=\\s+(?:deu|foi|custou|saiu|ficou)\\s+(?:em\\s+|por\\s+)?\\d))",new A.crM(),"(?:banco|caixa)\\s+24\\s*h(?:oras)?",new A.crN(),"(?:13|d[\xe9e]cimo\\s+terceiro)(?:\xba)?(?:\\s+sal[\xe1a]rio)?(?=\\s+(?:sal|ca|de\\s+\\d|\\d))",new A.crO(),"no\\s+dia(?=\\s+\\d+[.,]\\d)",new A.crP(),"(?:no|do)\\s+extra(?=\\W|$)",new A.crR(),"((?:conta|fatura|pacote|internet|net|mensalidade|telem[\xf3o]vel|tarif[\xe1a]rio)\\s+(?:da|do|de|na)\\s+)nos",new A.crS(),"((?:conta|fatura|plano|recarga|internet|cr[\xe9e]ditos?|chip)\\s+(?:da|de|na)\\s+)(claro|oi)",new A.crT(),"(contas?)\\s+(d[aeo])\\s+(luz|[\xe1a]gua|g[\xe1a]s|telem[\xf3o]vel|celular|telefone|internet|net|eletricidade|energia|condom[\xedi]nio)",new A.crU(),"(?:a\\s+)?conta\\s+(?:d[aeo]\\s+)(?=restaurante|jantar|almo\xe7o|bar|caf[\xe9e]|super|mercado|farm[\xe1a]cia|hotel|dentista|m[\xe9e]dico|vodafone|meo|nos_|claro_|vivo|tim|edp|oficina)",new A.crV(),"(recebi|ganhei|deram(?:-me)?|deu(?:-me)?|gastei|muito|algum|tanto|entrou|caiu|mais|o\\s+meu|meu)\\s+(?:o\\s+)?dinheiro",new A.crW(),"dinheiro\\s+(?=para|pra|pro|d[aoe]\\s)",new A.crX(),"(?:com|por|via|refer[\xeae]ncia)\\s+(?:o\\s+)?multibanco",new A.crY(),"mb[\\s-]?way|mbway",new A.crZ(),"caf[\xe9e]s?\\s+da\\s+manh[\xe3a]",new A.cs_(),"banco\\s+alimentar",new A.cs1(),"(?:em\\s+|de\\s+)?segunda\\s+m[\xe3a]o",new A.cs2(),"(segunda|ter[\xe7c]a|quarta|quinta|sexta)[\\s-]+feira(s?)",new A.cs3(),"mais\\s+ou\\s+menos|ou\\s+assim|e\\s+tal|e\\s+(?:uns\\s+)?(?:pouco|poucos|qualquer\\s+coisa|picos|tantos|quebrados)|[\xe0a]\\s+volta\\s+de|por\\s+volta\\s+de|cerca\\s+de|acho\\s+que",new A.cs4(),"(?:tr[\xeae]s\\s+quartos|(?:um\\s+)?quarto|meio)\\s+(?:de\\s+)?(?:quilo|kilo|litro)\\s+de",new A.cs5(),"(?:meia|uma)\\s+d[\xfau]zia\\s+de|(?:um\\s+)?par\\s+de",new A.cs6(),"meio\\s+euro",new A.cs7(),"(?:com\\s+)?(?:um\\s+|uns\\s+|o\\s+)?[^\\s]+\\s*(?:por\\s+cento|%)\\s+(?:de\\s+)?(?:desconto|gorjeta)",new A.cs8(),"(?:a\\s+)?(?:50|cinquenta)\\s+por\\s+cento|meio\\s+a\\s+meio|meio\\s+por\\s+meio|cinquenta\\s+cinquenta",new A.cs9(),"(\\d{1,2})\\s*(?:x|vezes)\\s+de\\s+(\\d+)(?![\\d.,]*\\d|\\s*(?:\u20ac|euros?|reais))",new A.csa(),"vez\\s+por\\s+m[\xeae]s",new A.csc(),"almoc(?:ei|\xe1mos|amos|ou)|almo\xe7(?:\xe1mos|amos|ou)|fomos\\s+almo\xe7ar|fui\\s+almo\xe7ar",new A.csd(),"jant(?:ei|\xe1mos|amos|ou)|fomos\\s+jantar|fui\\s+jantar",new A.cse(),"lanch(?:ei|\xe1mos|amos|ou)",new A.csf(),"abasteci(?:do)?|abastecemos|atestei|enchi\\s+o\\s+(?:dep[\xf3o]sito|tanque)|pus\\s+gasolina",new A.csg(),"estacionei",new A.csh()],y.N,v).gdr().gH(0);v.k();){w=v.gu()
u.m(0,B.b("(?<![a-z\xe0-\xf6\xf8-\xff\\d_])(?:"+w.a+")(?![a-z\xe0-\xf6\xf8-\xff_])",!1,!1,!1),w.b)}u.m(0,B.b("(?<!\\w)NOS(?!\\w)",!0,!1,!1),new A.csi())
return u})
x($,"f9u","d7p",()=>B.b("^(?:pessoas|amigos|minutos|horas|dias|semanas|meses|anos|percent|janeiro|fevereiro|marco|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro|mais|menos)$",!0,!1,!1))
x($,"eXB","dNf",()=>{var w,v,u,t=B.D(y.N,B.a4("u4"))
for(w=0;w<47;++w){v=C.dI_[w].a
u=v[0]
t.m(0,u,A.ed8(u,v[1],v[2],v[3]))}return t})
x($,"fcq","q0",()=>{var w=$.dNf(),v=A.dhn("eat =3: caf\xe9, caf\xe9s, cafezinho, bica, meia de leite, gal\xe3o, garoto, pingado, abatanado, carioca de lim\xe3o, cimbalino, americano, cappuccino, capuccino, capuchino, latte, descafeinado, caf\xe9 com leite, caf\xe9 gelado, ch\xe1, ch\xe1s, matcha, chai, chocolate quente, pastel de nata, past\xe9is de nata, nata, natas, pastel, past\xe9is, bola de berlim, queque, torrada, torradas, tosta, tosta mista, misto quente, p\xe3o na chapa, p\xe3o de queijo, coxinha, coxinhas, empada, empadas, esfiha, esfihas, salgado, salgados, salgadinho, rissol, riss\xf3is, croquete, croquetes, chamu\xe7a, gelado, gelados, sorvete, sorvetes, picol\xe9, picol\xe9s, granizado, a\xe7a\xed, batido, milkshake, vitamina de fruta, smoothie, gofre, waffle, crepe, crepes, tapioca, tapiocas, churro, churros, farturas, fartura, donut, donuts, brigadeiro, brigadeiros, pequeno-almo\xe7o, caf\xe9_da_manh\xe3, brunch r\xe1pido, lanche, lanches, lanchinho, lanchar, \xe1gua de coco, caldo de cana\neat =5: imperial, imperiais, fino, finos, cerveja, cervejas, cervejinha, cervejinhas, chope, chopes, chopp, copo de vinho, ta\xe7a de vinho, vinho a copo, refrigerante, sangria, shot, shots, ginjinha, tremo\xe7os, petisco, petiscos, tacinha\nfun eat =12: copos, copo, bebida, bebidas, caipirinha, caipirinhas, gin t\xf3nico, gin t\xf4nica, gin, cocktail, cocktails, coquetel, drink, drinks, drinque, drinques, mojito, mojitos, rodada, rodada de cervejas\neat =13: menu, menu do dia, prato do dia, prato feito, marmita, quentinha, almo\xe7o r\xe1pido, sandes, sande, sandu\xedche, sandu\xedches, sanduba, baguete recheada, francesinha, cataplana, arroz de marisco, arroz de pato, piza, francesinhas, bifana, bifanas, prego, prego no p\xe3o, cachorro-quente, cachorro quente, cachorros quentes, hamb\xfarguer, hamb\xfargueres, hamburguer, hamburger, x-burguer, pizza, pizzas, kebab, kebabs, durum, falafel, shawarma, burrito, burritos, taco, tacos, nachos, ramen, sushi, temaki, poke, noodles, yakisoba, caril, curry, dumplings, tapas, por\xe7\xe3o, por\xe7\xf5es, feijoada, bacalhau \xe0 br\xe1s, frango assado, frango de churrasco, fast food, comida r\xe1pida, batatas fritas do mac, food truck, brunch, moqueca, acaraj\xe9\neat =25: almo\xe7o, almo\xe7os, almo\xe7ar, almocinho, jantar, jantares, janta, jantarada, jantarinho, comer, comer fora, comida fora, almo\xe7o fora, jantar fora, jantar de empresa, jantar de natal, almo\xe7o de trabalho, restaurante, restaurantes, comida para fora, takeaway, take away, take-away, delivery, entrega de comida, comida em casa, buffet, buf\xea, rod\xedzio, churrasco, churrascaria, marisqueira, cervejaria, tasca, tasquinha, pizzaria, hamburgueria, italiano, chin\xeas, japon\xeas, mexicano, indiano, tailand\xeas, vegetariano, comida chinesa, comida japonesa, comida italiana, comida indiana, refei\xe7\xe3o, refei\xe7\xf5es\neat =7: cafetaria, cafeteria, pastelaria, bar, bares, gelataria, sorveteria, boteco, botequim, barzinho, padaria da esquina, lanchonete, cantina, refeit\xf3rio, bandej\xe3o, esplanada, taberna, quiosque da praia, casa de ch\xe1, snack-bar, snack bar\nfood =35: compras, compras da semana, compras do m\xeas, compra do m\xeas, compra da semana, compras de casa, compras semanais, compras de supermercado, compras do supermercado, compras de mercado, supermercado, supermercados, super, hipermercado, mercado, mercadinho, mini mercado, minimercado, mercearia, mercearias, feira, feira livre, hortifruti, sacol\xe3o, quitanda, alimenta\xe7\xe3o, comida, comida para a semana, comida para casa, frutaria, despensa, cesta b\xe1sica, pra\xe7a\nfood =4: leite, p\xe3o, p\xe3es, p\xe3ozinho, p\xe3ozinhos, p\xe3o de forma, p\xe3o franc\xeas, carca\xe7as, papo-secos, papo secos, broa, ovos, ovo, d\xfazia de ovos, manteiga, margarina, queijo, queijo fresco, queijo ralado, iogurte, iogurtes, natas para cozinhar, creme de leite, leite condensado, farinha, a\xe7\xfacar, sal, pimenta, arroz, massa, macarr\xe3o, esparguete, espaguete, feij\xe3o, gr\xe3o, lentilhas, cereais, aveia, granola, mel, geleia, doce de leite, compota, manteiga de amendoim, nutella, ketchup, maionese, mostarda, azeite, \xf3leo, vinagre, especiarias, temperos, tofu, h\xfamus, tomate, tomates, batata, batatas, cebola, cebolas, alho, alhos, cenoura, cenouras, pepino, alface, salada, espinafres, espinafre, br\xf3colos, br\xf3colis, cogumelos, pimento, pimentos, piment\xe3o, abacate, abacates, milho, courgette, curgete, abobrinha, beringela, berinjela, ab\xf3bora, mandioca, legumes, vegetais, verduras, fruta, frutas, ma\xe7\xe3, ma\xe7\xe3s, banana, bananas, laranja, laranjas, lim\xe3o, lim\xf5es, lima, morango, morangos, mirtilos, uva, uvas, mel\xe3o, melancia, abacaxi, anan\xe1s, manga, mangas, mam\xe3o, papaia, pera, peras, p\xeassego, p\xeassegos, cerejas, kiwi, kiwis, tangerinas, nozes, am\xeandoas, amendoins, amendoim, frutos secos, castanhas, coca-cola, coca cola, cola, guaran\xe1, pepsi, fanta, sumol, limonada, sumo, sumos, sumo de laranja, suco, sucos, suco de laranja, \xe1gua, \xe1guas, \xe1gua com g\xe1s, garrafa de \xe1gua, garraf\xe3o de \xe1gua, gal\xe3o de \xe1gua, bebida energ\xe9tica, energ\xe9tico, monster, red bull, saquinhos de ch\xe1, caf\xe9 mo\xeddo, caf\xe9 em gr\xe3o, caf\xe9 em p\xf3, c\xe1psulas de caf\xe9, c\xe1psulas, leite de aveia, leite de am\xeandoa, leite de soja, chocolate, chocolates, tablete de chocolate, barra de chocolate, gomas, guloseimas, doces, balas, rebu\xe7ados, chiclete, chicletes, pastilhas el\xe1sticas, batatas fritas, pipocas, pipoca, bolachas, biscoitos, bolacha, biscoito, aperitivos, snacks, bolo, bolos, fatia de bolo, croissant, croissants, baguete, baguetes, pizza congelada, congelados, comida congelada, barritas, gelo, caldo, sopa, sopas, azeitonas, atum, latas de atum, fermento, bolo-rei, bolo rei, panetone, rabanadas, passas, sobremesa, sobremesas, iogurte grego\nfood =12: carne, carne mo\xedda, carne picada, carne de vaca, bife, bifes, picanha, frango, peito de frango, peru, porco, costeletas, lombo, bacon, presunto, fiambre, chouri\xe7o, lingui\xe7a, salsichas, salsicha, enchidos, mortadela, salame, salm\xe3o, pescada, bacalhau, peixe, camar\xe3o, camar\xf5es, marisco, polvo, sardinhas, vinho, vinhos, garrafa de vinho, vinho tinto, vinho branco, vinho verde, vinho do porto, espumante, champanhe, vodka, whisky, u\xedsque, rum, cacha\xe7a, licor, \xe1lcool para beber, grade de cerveja, grade de cervejas, pack de cervejas, caixa de cerveja, talho, a\xe7ougue, a\xe7ougueiro, peixaria, charcutaria, padaria, padoca, padeiro, padeira, confeitaria, bolo de anivers\xe1rio, garrafeira, adega\ncare =8: champ\xf4, shampoo, xampu, amaciador de cabelo, condicionador, m\xe1scara de cabelo, gel de banho, gel de duche, sabonete, sabonetes, sabonete l\xedquido, pasta de dentes, pasta de dente, creme dental, escova de dentes, fio dental, fio dent\xe1rio, elixir, enxaguante bucal, desodorizante, desodorante, gilete, giletes, l\xe2minas de barbear, l\xe2minas, espuma de barbear, after shave, creme, creme hidratante, hidratante, creme de m\xe3os, creme para as m\xe3os, creme de rosto, creme facial, protetor solar, creme solar, batom do cieiro, protetor labial, algod\xe3o, cotonetes, discos de algod\xe3o, tamp\xf5es, absorventes, absorvente, pensos higi\xe9nicos, len\xe7os, len\xe7os de papel, len\xe7os umedecidos, toalhetes, gel de cabelo, laca, tinta de cabelo, tinta para o cabelo, el\xe1sticos de cabelo, escova de cabelo, pente, pin\xe7a, corta-unhas, lima de unhas, preservativos, camisinha, camisinhas, \xe1lcool gel, desmaquilhante, demaquilante, drogaria, produtos de higiene, higiene\ncare =22: maquilhagem, maquiagem, batom, r\xedmel, base de maquilhagem, corretor, verniz, verniz das unhas, esmalte, esmaltes, perfume, perfumes, col\xf3nia, col\xf4nia, cosm\xe9ticos, s\xe9rum, contorno de olhos, chapinha, secador, secador de cabelo, escova el\xe9trica, perfumaria\nhair care =22: cabeleireiro, cabeleireira, corte de cabelo, corte, cortar o cabelo, cortei o cabelo, madeixas, luzes no cabelo, barbeiro, barbearia, barba, sal\xe3o, sal\xe3o de beleza, instituto de beleza\ncare =35: manicure, manicura, pedicure, pedicura, unhas, unhas de gel, depila\xe7\xe3o, laser, limpeza de pele, massagem, massagens, spa, sauna, sol\xe1rio, tatuagem, piercing, sobrancelhas, pestanas, c\xedlios, est\xe9tica, esteticista\nclothes =32: camisa, camisas, t-shirt, t-shirts, tshirt, tshirts, camiseta, camisetas, camisola, camisolas, polo, blusa, blusas, top, su\xe9ter, sweat, sweatshirt, moletom, moletons, casaco, casacos, casaco de malha, cal\xe7as de ganga, jeans, cal\xe7a jeans, cal\xe7as, cal\xe7a, cal\xe7\xf5es, shorts, short, bermuda, bermudas, leggings, legging, fato de treino, agasalho, saia, saias, vestido, vestidos, fato, terno, blazer, sobretudo, gabardina, imperme\xe1vel, corta-vento, parka, colete, gravata, cinto, cachecol, luvas, gorro, bon\xe9, bon\xe9s, chap\xe9u, biqu\xedni, biquini, fato de banho, cal\xe7\xf5es de banho, mai\xf4, sunga, pijama, pijamas, robe, roup\xe3o, uniforme, farda, roupa, roupas, roupa de inverno, roupa de desporto, roupa de gin\xe1stica, fantasia, disfarce, m\xe1scara de carnaval\nkids clothes =25: roupa de beb\xe9, roupa do beb\xe9, roupa para o beb\xe9, roupa de beb\xea, roupa de crian\xe7a, roupa das crian\xe7as, roupa para as crian\xe7as, roupa dos mi\xfados, roupa para os mi\xfados, roupa para os meninos\nclothes =12: meias, meia, meia-cal\xe7a, meia cal\xe7a, roupa interior, roupa \xedntima, cuecas, cueca, boxers, calcinha, calcinhas, suti\xe3, suti\xe3s, soutien, collants, lavandaria, lavanderia, tinturaria, costureira, alfaiate, arranjos de roupa, bainha das cal\xe7as, bainha\nclothes jewelry =40: mala de m\xe3o, malinha, bolsa, bolsas, carteira nova, porta-moedas, \xf3culos de sol, guarda-chuva, guarda chuva, chap\xe9u de chuva, sombrinha, mochila, mochilas\nshoes clothes =65: sapatos, sapato, sapatilhas, sapatilha, t\xe9nis, t\xeanis, t\xe9nis de corrida, t\xeanis de corrida, botas, bota, botins, sand\xe1lias, sand\xe1lia, saltos, salto alto, chinelos, chinelo, pantufas, mocassins, sapataria, sapateiro, palmilhas, atacadores, cadar\xe7o, botas de montanha, chuteiras, rasteirinha\njewelry clothes gifts =70: rel\xf3gio, colar, brincos, pulseira, anel, anel de noivado, alian\xe7as, joia, joias, joalharia, joalheria, ourivesaria, relojoaria\ntech =22: carregador, carregador do telem\xf3vel, carregador de celular, carregador do celular, cabo, cabo usb, cabo hdmi, adaptador, powerbank, power bank, bateria externa, pen, pen drive, pendrive, pen usb, cart\xe3o de mem\xf3ria, rato, mouse, tapete do rato, mousepad, capa do telem\xf3vel, capa para o telem\xf3vel, capa de telem\xf3vel, capinha, capinha de celular, capinha do celular, pel\xedcula, pel\xedcula do telem\xf3vel, extens\xe3o el\xe9trica, extens\xe3o, r\xe9gua de tomadas, pilhas, tinteiros, tinteiro, tinta da impressora, cartucho, cartuchos, toner, router, roteador, webcam\ntech =90: auscultadores, auriculares, fones, fones de ouvido, fone de ouvido, headphones, headset, airpods, teclado, coluna bluetooth, colunas, caixa de som, disco externo, disco r\xedgido, hd externo, ssd, monitor, impressora, scanner, smartwatch, rel\xf3gio inteligente, kindle, alexa, projetor, soundbar, barra de som, comando da televis\xe3o, placa gr\xe1fica, placa de v\xeddeo, drone, ecr\xe3 do telem\xf3vel, ecr\xe3 novo, tela do celular, arranjo do telem\xf3vel, arranjar o telem\xf3vel, conserto do celular, repara\xe7\xe3o do computador, arranjo do computador\ntech =650: port\xe1til, computador, computadores, computador port\xe1til, notebook, laptop, pc, macbook, imac, tablet, ipad, iphone, telem\xf3vel novo, um telem\xf3vel, um celular, celular novo, um telefone, smartphone, televis\xe3o, televisor, tv, smart tv, tev\xea, c\xe2mara fotogr\xe1fica, c\xe2mera fotogr\xe1fica, m\xe1quina fotogr\xe1fica\ntech gaming =45: comando da play, comando da playstation, comando da consola, controle do videogame, rato gaming\ngaming fun tech =350: playstation, play, ps5, xbox, nintendo switch, nintendo, switch, consola, console, steam deck\ngaming fun =35: videojogo, videojogos, videogame, videogames, jogo da play, jogo da playstation, jogo de computador, jogo, jogos, steam, skins, dlc\nmusic fun tech =30: cordas de guitarra, cordas da guitarra, cordas de viol\xe3o, vinil, vinis, disco de vinil, cd, cds, partituras, palhetas, baquetas\nmusic fun hobby =250: guitarra, viol\xe3o, piano, ukulele, violino, bateria ac\xfastica, cavaquinho, microfone, amplificador\nmusic kids school fun =40: aula de guitarra, aulas de guitarra, aulas de viol\xe3o, aula de viol\xe3o, aulas de piano, aula de piano, aulas de m\xfasica, aula de m\xfasica, aulas de canto\noffice school =8: caneta, canetas, esferogr\xe1fica, l\xe1pis, lapiseira, caderno, cadernos, bloco de notas, papel, papel a4, resma de papel, resma, sulfite, envelopes, envelope, agrafos, agrafador, grampeador, dossier, dossiers, pasta de arquivo, fich\xe1rio, marcadores, marcador, marca-texto, borracha, r\xe9gua, post-its, post its, calculadora, agenda, calend\xe1rio, papelaria, material de escrit\xf3rio, cola, fita-cola, fita cola, fotoc\xf3pias, fotoc\xf3pia, xerox, c\xf3pias, impress\xf5es, impress\xe3o, imprimir, gr\xe1fica\nschool office =40: material escolar, manuais escolares, manuais, livros da escola, livros escolares, explica\xe7\xf5es, explica\xe7\xe3o, explicador, refor\xe7o escolar, aulas particulares, aulas de ingl\xeas, aula de ingl\xeas, curso, curso de ingl\xeas, curso online, workshop, semin\xe1rio, visita de estudo, excurs\xe3o da escola, passeio da escola, cantina da escola, refeit\xf3rio da escola, udemy, exame, exames, taxa de exame, vestibular, concurso, concurso p\xfablico, inscri\xe7\xe3o no exame\nschool =600: propina, propinas, propinas da faculdade, matr\xedcula, matr\xedcula da faculdade, mestrado, licenciatura, p\xf3s-gradua\xe7\xe3o, universidade, faculdade, col\xe9gio, escola, mensalidade da escola, mensalidade do col\xe9gio, mensalidade da faculdade\nbooks fun school =16: livro, livros, romance, banda desenhada, quadrinhos, gibi, manga japonesa, mang\xe1, ebook, audiolivro, livraria, sebo\nbooks fun subs =3: revista, revistas, jornal, jornais, quiosque, banca, banca de jornal\nhome care =6: papel higi\xe9nico, papel higi\xeanico, papel de cozinha, rolo de cozinha, papel toalha, guardanapos, detergente, detergente da loi\xe7a, detergente da roupa, detergente da m\xe1quina, pastilhas da m\xe1quina, pastilhas para a m\xe1quina, sab\xe3o em p\xf3, sab\xe3o, amaciador, amaciante, lix\xedvia, \xe1gua sanit\xe1ria, limpa-vidros, produtos de limpeza, coisas de limpeza, limpeza, esponjas, esponja, esfreg\xe3o, esfregona, panos, pano de prato, sacos do lixo, sacos de lixo, saco de lixo, folha de alum\xednio, papel alum\xednio, pel\xedcula aderente, papel vegetal, vassoura, rodo, balde, p\xe1 do lixo, luvas de borracha, ambientador, inseticida, l\xe2mpada, l\xe2mpadas, f\xf3sforos, anticalc\xe1rio, desentupidor, tira-n\xf3doas, estendal, varal, molas da roupa, molas, cabides, t\xe1bua de passar, caixote do lixo, lixeira, coisas para a casa, coisas para casa, coisas de casa, coisas da casa\nhome clothes =8: lavandaria self-service, m\xe1quinas de roupa\nkitchen home furniture =22: frigideira, frigideiras, panela, panelas, tacho, tachos, prato, pratos, tigela, tigelas, ta\xe7a, ta\xe7as, caneca, canecas, ch\xe1vena, ch\xe1venas, x\xedcara, x\xedcaras, copos de vidro, talheres, garfos, colheres, faca, facas, t\xe1bua de cortar, tabuleiro, assadeira, saca-rolhas, abre-latas, abridor, tupperware, tupperwares, tupper, potes, marmitas, loi\xe7a, lou\xe7a, panos de cozinha, balan\xe7a de cozinha, filtro de \xe1gua, descascador, ralador, escorredor, garrafa t\xe9rmica\nkitchen home tech =60: torradeira, chaleira, chaleira el\xe9trica, varinha m\xe1gica, liquidificador, batedeira, mixer, cafeteira, m\xe1quina de caf\xe9, micro-ondas, microondas, micro ondas, airfryer, air fryer, fritadeira, bimby, rob\xf4 de cozinha, panela de press\xe3o, sanduicheira, espremedor\nhome tech furniture =300: aspirador, aspirador de p\xf3, roomba, m\xe1quina de lavar, m\xe1quina de lavar roupa, m\xe1quina de lavar loi\xe7a, m\xe1quina de lavar lou\xe7a, lava-lou\xe7a, m\xe1quina de secar, secadora, frigor\xedfico, geladeira, congelador, freezer, arca congeladora, forno, fog\xe3o, placa de indu\xe7\xe3o, cooktop, ferro de engomar, ferro de passar, ventoinha, ventilador, aquecedor, radiador, ar condicionado, ar-condicionado, desumidificador, umidificador, m\xe1quina de costura, eletrodom\xe9stico, eletrodom\xe9sticos\nhome housing =45: empregada, empregada dom\xe9stica, empregada de limpeza, senhora da limpeza, mulher a dias, faxina, faxineira, diarista\ndecor furniture home =30: vela, velas, jarra, jarr\xe3o, vaso decorativo, moldura, molduras, p\xf3ster, poster, quadro, quadros, espelho, tapete, tapetes, cortinas, cortina, cortinados, estores, persianas, almofada, almofadas, travesseiro, manta, mantas, cobertor, colcha, edred\xe3o, edredom, len\xe7\xf3is, len\xe7ol, jogo de cama, capa de edred\xe3o, toalha, toalhas, toalhas de banho, tapete de banho, capacho, cortina de banho, toalha de mesa, candeeiro, candeeiros, abajur, lumin\xe1ria, lustre, luzes de natal, despertador, caixa de arruma\xe7\xe3o, caixas de arruma\xe7\xe3o, cesto, decora\xe7\xe3o, enfeites, enfeites de natal, \xe1rvore de natal, pres\xe9pio, papel de parede, cabide de parede\nfurniture =230: sof\xe1, sof\xe1s, poltrona, cadeir\xe3o, cadeira, cadeiras, mesa, mesinha, mesa de centro, mesa de jantar, secret\xe1ria, escrivaninha, cadeira de escrit\xf3rio, cadeira do escrit\xf3rio, estante, estantes, prateleira, prateleiras, arm\xe1rio, arm\xe1rios, guarda-roupa, guarda roupa, roupeiro, c\xf3moda, c\xf4moda, aparador, mesa de cabeceira, mesinha de cabeceira, criado-mudo, cama, estrado, colch\xe3o, banco de cozinha, banquinho, m\xf3vel, m\xf3veis, m\xf3vel da televis\xe3o, rack, ber\xe7o\ntools home =18: chave de fendas, chave de fenda, parafusos, parafuso, porcas, pregos, martelo, brocas, chave inglesa, alicate, serrote, fita m\xe9trica, trena, escadote, escada, caixa de ferramentas, lixa, tinta, tintas, pincel, trincha, rolo de tinta, tinta para a parede, tinta de parede, tinta branca, verniz para madeira, gesso, massa corrida, silicone, supercola, super bonder, fita adesiva, fita isoladora, fita isolante, madeira, t\xe1buas, azulejos, azulejo, torneira, chuveiro, dobradi\xe7as, buchas, cadeado, fechadura, c\xf3pia da chave, c\xf3pia de chaves, c\xf3pias das chaves, chaves, chave, tomada, interruptor, loja de ferragens, ferragens, bricolage, ferramentas, ferramenta, material de constru\xe7\xe3o, cimento\ntools home housing =110: berbequim, furadeira, aparafusadora, parafusadeira, canalizador, encanador, eletricista, serralheiro, chaveiro, pintor, carpinteiro, marceneiro, pedreiro, repara\xe7\xe3o, repara\xe7\xf5es, reparo, conserto, arranjo, arranjos, obras, obra, reforma da casa, reforma do banheiro, reforma da cozinha, reforma do apartamento, t\xe9cnico da caldeira, revis\xe3o da caldeira, caldeira, esquentador, biscate, faz-tudo\ngarden home =16: planta, plantas, sementes, terra para vasos, terra para as plantas, terra, substrato, adubo, fertilizante, vaso, vasos, mangueira, regador, p\xe1, ancinho, tesoura de poda, viveiro, horto, jardinagem, jardim, carv\xe3o, carv\xe3o para o churrasco, acendalhas, relva, grama\ngarden home furniture =180: corta-relva, cortador de grama, churrasqueira, grelhador, m\xf3veis de jardim, guarda-sol, jardineiro, piscina insufl\xe1vel, piscina de pl\xe1stico\ncrafts hobby fun =13: l\xe3, novelos, novelo, tecido, tecidos, linha de costura, linhas, agulhas, missangas, mi\xe7angas, tela para pintar, telas, aguarelas, aquarela, acr\xedlicos, l\xe1pis de cor, l\xe1pis de cera, giz de cera, pinc\xe9is, trabalhos manuais, artesanato, autocolantes, adesivos, purpurinas, glitter, plasticina, massinha, barro, retrosaria, armarinho, costura\nhobby fun =35: maquete, maquetes, miniaturas, warhammer, cartas pok\xe9mon, cromos, figurinhas, carteirinha de cromos, colecion\xe1veis, telesc\xf3pio, aula de cer\xe2mica, aulas de cer\xe2mica, cer\xe2mica, aulas de dan\xe7a, aula de dan\xe7a, aulas de cozinha, aulas de pintura\nfun =12: cinema, meia entrada, meia-entrada, filme, filmes, cineminha, bilhetes de cinema, bilhete de cinema, bilhetes para o cinema, ingresso do cinema, ingresso de cinema, ingressos do cinema, teatro, bilhetes para o teatro, museu, museus, exposi\xe7\xe3o, galeria, jardim zool\xf3gico, zool\xf3gico, zoo, ocean\xe1rio, aqu\xe1rio municipal, parque de divers\xf5es, parque tem\xe1tico, parque aqu\xe1tico, feira popular, circo, bowling, boliche, minigolfe, escape room, karaoke, karaok\xea, bingo, sinuca, bilhar, snooker, patinagem no gelo, pista de gelo, karts, kart, stand up, visita guiada, tour, passeio de barco, lotaria, loteria, raspadinha, raspadinhas, euromilh\xf5es, totoloto, totobola, placard, mega-sena, mega sena, loteria esportiva, jogo do bicho, casino, cassino, aposta, apostas, jogo de tabuleiro, jogos de tabuleiro, puzzle, quebra-cabe\xe7a, baralho, cartas, lazer, passeio\nfun party =45: concerto, concertos, bilhetes para o concerto, bilhetes do concerto, bilhete para o concerto, show, shows, ingresso, ingressos, ingresso do show, ingressos para o show, festival, bilhete do festival, espet\xe1culo, \xf3pera, ballet, bal\xe9, musical, bilhetes, entrada, entradas, discoteca, balada, entrada da discoteca, noite de copos, sa\xedda \xe0 noite, noitada, festa, jogo de futebol, bilhetes para o jogo, bilhete para o jogo, ingresso do jogo, est\xe1dio, bengaleiro, sair\nparty fun home =18: bal\xf5es, decora\xe7\xe3o de festa, fogo de artif\xedcio, pratos de papel, festa de anos, festa de anivers\xe1rio, confetes, serpentinas, estrelinhas, carnaval\nsport fun =35: gin\xe1sio, mensalidade do gin\xe1sio, academia, mensalidade da academia, gin\xe1stica, yoga, ioga, aula de yoga, aulas de yoga, aula de ioga, pilates, aula de pilates, spinning, personal trainer, personal, nata\xe7\xe3o, aulas de nata\xe7\xe3o, aula de nata\xe7\xe3o, piscina, escalada, t\xe9nis de mesa, aula de t\xe9nis, aulas de t\xe9nis, aulas de t\xeanis, campo de t\xe9nis, padel, campo de padel, aula de padel, aulas de padel, badminton, squash, golfe, futebol, futebol com os amigos, futsal, society, quadra, aluguel da quadra, clube, quota do clube, artes marciais, karat\xe9, judo, jud\xf4, jiu-jitsu, jiu jitsu, boxe, capoeira, equita\xe7\xe3o, aulas de equita\xe7\xe3o, esqui, snowboard, surf, surfe, aula de surf, aulas de surf, prancha, inscri\xe7\xe3o na corrida, inscri\xe7\xe3o da corrida, corrida de rua, meia maratona, maratona, crossfit, dan\xe7a\nsport fun =28: bola, bolas, bola de futebol, raquete, raquete de padel, bolas de padel, halteres, pesos, tapete de yoga, corda de saltar, \xf3culos de nata\xe7\xe3o, touca de nata\xe7\xe3o, prote\xedna, whey, creatina, garrafa de desporto, saco de desporto, skate, trotinete, patins, passadeira de corrida, esteira, camisola do benfica, camisola do sporting, camisola do porto, camisa do flamengo, camisa de time\noutdoor sport travel fun =45: tenda, barraca, saco-cama, saco cama, saco de dormir, fogareiro, lanterna, mala t\xe9rmica, geleira, campismo, camping, cana de pesca, vara de pesca, isco, licen\xe7a de pesca, pesca, caiaque, prancha de surf\nbike transit sport car =28: bicicleta, bicicletas, bici, bike, bikes, arranjo da bicicleta, conserto da bicicleta, c\xe2mara de ar, cadeado da bicicleta, capacete, capacete da bicicleta, luzes da bicicleta, bomba da bicicleta, pneu da bicicleta, corrente da bicicleta, trotinete el\xe9trica, patinete, patinete el\xe9trico\nfuel car transit =50: gasolina, gas\xf3leo, diesel, etanol, \xe1lcool, combust\xedvel, bomba de gasolina, posto, posto de gasolina, posto de combust\xedvel, abastecer, abastecimento, abastecer o carro, atestar, atestar o dep\xf3sito, dep\xf3sito cheio, encher o dep\xf3sito, encher o tanque, tanque cheio, gpl, gnv\nfuel car transit =15: carregar o carro, carregamento do carro, carregamento el\xe9trico, posto de carregamento\nparking car fuel transit =4: estacionamento, estacionar, parque de estacionamento, parqu\xedmetro, emel, zona azul, parking, garagem, tal\xe3o do parque, ticket do parque, flanelinha, parque\ncar fuel transit =9: lavagem do carro, lavar o carro, lavagem de carro, lavagem, lava-jato, lava jato, lava r\xe1pido, portagem, portagens, ped\xe1gio, ped\xe1gios, via verde, autoestrada, limpa para-brisas, ambientador do carro, sem parar\ncar fuel transit =180: carro, autom\xf3vel, viatura, oficina, mec\xe2nico, arranjo do carro, repara\xe7\xe3o do carro, conserto do carro, revis\xe3o do carro, revis\xe3o, mudan\xe7a de \xf3leo, troca de \xf3leo, \xf3leo do carro, \xf3leo do motor, pneu, pneus, pneus novos, borracheiro, borracharia, trav\xf5es, freios, pastilhas de trav\xe3o, pastilhas de freio, inspe\xe7\xe3o, inspe\xe7\xe3o do carro, inspe\xe7\xe3o peri\xf3dica, vistoria, para-brisas, para-brisa, escovas do para-brisas, bateria do carro, pe\xe7as do carro, presta\xe7\xe3o do carro, parcela do carro, cr\xe9dito do carro, financiamento do carro, iuc, selo do carro, imposto do carro, ipva, licenciamento, escola de condu\xe7\xe3o, autoescola, auto-escola, aulas de condu\xe7\xe3o, aula de condu\xe7\xe3o, carta de condu\xe7\xe3o, carteira de motorista, cnh, reboque, guincho, mota, moto, motocicleta, scooter, revis\xe3o da mota, capacete da mota\ncar fuel transit gov =70: multa, multas, multa de estacionamento, multa de tr\xe2nsito, multa de velocidade\ninsurance car housing =70: seguro do carro, seguro do autom\xf3vel, seguro autom\xf3vel, seguro auto, seguro da mota, seguro da moto\ntransit =4: autocarro, autocarros, bilhete de autocarro, bilhete do autocarro, \xf4nibus, passagem de \xf4nibus, passagem do \xf4nibus, metro, metr\xf4, bilhete de metro, bilhete do metro, passagem de metr\xf4, el\xe9trico, el\xe9ctrico, bonde, bilhete, bilhete \xfanico, recarga do bilhete, recarga do bilhete \xfanico, recarga do passe, barco, cacilheiro, viva viagem, navegante, andante, carregar o passe, recarga do bilhete \xfanico, vlt, van, transporte p\xfablico, transportes p\xfablicos, condu\xe7\xe3o\ntransit =40: passe, passe mensal, passe do metro, passe social, passe de transportes\ntransit =25: comboio, comboios, bilhete de comboio, bilhetes de comboio, bilhete do comboio, trem, trens, passagem de trem, alfa pendular, intercidades, ferry, balsa, passagem, passagens\ntransit =12: t\xe1xi, taxista, t\xe1xis, corrida de t\xe1xi, corrida, boleia, carona, motot\xe1xi, tuk-tuk, tuk tuk\ntravel transit fun =180: voo, voos, avi\xe3o, bilhete de avi\xe3o, bilhetes de avi\xe3o, passagem de avi\xe3o, passagens de avi\xe3o, passagem a\xe9rea, passagens a\xe9reas, hotel, hot\xe9is, noite de hotel, hostel, pousada, alojamento, alojamento local, hospedagem, turismo rural, casa de f\xe9rias, apartamento de f\xe9rias, viagem, viagens, f\xe9rias, escapadinha, cruzeiro, resort, aluguer de carro, aluguel de carro, carro alugado, seguro de viagem, excurs\xe3o, pacote de viagem\ntravel transit fun =35: mala de viagem, malas de viagem, mala de por\xe3o, despachar a mala, bagagem, adaptador de viagem, visto, fotos tipo passe, taxa tur\xedstica, souvenir, souvenirs, lembran\xe7as, lembrancinhas, recorda\xe7\xf5es, cacifo, guarda-volumes\nkids care =18: fraldas, fralda, toalhitas, toalhitas do beb\xe9, papinha, papinhas, papa, papas do beb\xe9, leite em p\xf3, leite do beb\xe9, leite do beb\xea, f\xf3rmula do beb\xea, chupeta, chupetas, biber\xe3o, biber\xf5es, mamadeira, mamadeiras, coisas do beb\xe9, coisas para o beb\xe9, coisas do beb\xea, babete, babador, beb\xe9, beb\xea, coisas das crian\xe7as\nkids =150: carrinho de beb\xe9, carrinho do beb\xe9, carrinho de beb\xea, cadeirinha do carro, cadeirinha, cadeira auto, cadeira da papa, infant\xe1rio, creche, jardim de inf\xe2ncia, mensalidade da creche, escolinha, ama, bab\xe1, babysitter, baby-sitter, pens\xe3o de alimentos, pens\xe3o aliment\xedcia, campo de f\xe9rias, col\xf3nia de f\xe9rias, acampamento, atl, atividades extracurriculares\nkids fun =9: parque infantil, carrossel, trampolins, buffet infantil\nkids gifts =10: mesada, mesada dos mi\xfados, mesada das crian\xe7as, semanada, fada dos dentes\ntoys kids fun gifts =22: brinquedo, brinquedos, lego, legos, boneca, bonecas, boneco, barbie, peluche, peluches, pel\xfacia, ursinho de pel\xfacia, playmobil, carrinho de brinquedo, papagaio de papel, pipa, loja de brinquedos\npets =25: ra\xe7\xe3o, ra\xe7\xe3o para peixes, ra\xe7\xe3o para os peixes, ra\xe7\xe3o dos peixes, ra\xe7\xe3o de peixe, comida para peixes, peixe dourado, peixes dourados, peixinho, peixinhos, plantas para o aqu\xe1rio, plantas de aqu\xe1rio, filtro do aqu\xe1rio, filtro para o aqu\xe1rio, bomba do aqu\xe1rio, ra\xe7\xe3o do c\xe3o, ra\xe7\xe3o do gato, ra\xe7\xe3o do cachorro, ra\xe7\xe3o para o c\xe3o, ra\xe7\xe3o para o gato, ra\xe7\xe3o para o cachorro, ra\xe7\xe3o de cachorro, ra\xe7\xe3o de gato, comida do c\xe3o, comida para o c\xe3o, comida de c\xe3o, comida do gato, comida para o gato, comida de gato, comida do cachorro, comida para o cachorro, comida dos animais, comida dos gatos, areia do gato, areia para o gato, areia de gato, areia dos gatos, biscoitos do c\xe3o, biscoitos para o c\xe3o, trela, coleira, coleira do c\xe3o, coleira do cachorro, brinquedo do c\xe3o, brinquedo do gato, brinquedo para o c\xe3o, brinquedo do cachorro, sacos para o c\xe3o, cama do c\xe3o, cama do gato, arranhador, loja de animais, pet shop, petshop, desparasitante, antipulgas, pipeta, aqu\xe1rio, animal, animais, c\xe3o, c\xe3es, cadela, cachorro, cachorra, gato, gatos, gata, gatinho, cachorrinho, hamster, coelho, cavalo, ra\xe7\xe3o do cavalo, ferrador, ferraduras, gaiola, alpista, comida dos peixes, comida para os peixes\npets health =70: veterin\xe1rio, veterin\xe1ria, veterinario, vet, vacina do c\xe3o, vacina do gato, vacinas do c\xe3o, vacina do cachorro, tosquia, tosquia do c\xe3o, banho e tosa, tosa, banho do cachorro, passeador de c\xe3es, hotel para c\xe3es, hotel canino, creche para c\xe3es, treinador de c\xe3es, adestrador, seguro do c\xe3o\nhealth care =12: rem\xe9dio, rem\xe9dios, medicamento, medicamentos, medica\xe7\xe3o, receita, receitas, analg\xe9sico, analg\xe9sicos, aspirina, aspirinas, ibuprofeno, brufen, ben-u-ron, benuron, paracetamol, dipirona, dorflex, xarope, xarope para a tosse, spray nasal, col\xedrio, pensos r\xe1pidos, pensos, curativos, band-aid, band aid, ligaduras, vitaminas, vitamina, suplementos, suplemento, antibi\xf3tico, antibi\xf3ticos, term\xf3metro, term\xf4metro, anti-histam\xednico, antial\xe9rgico, comprimidos, pastilhas para a garganta, pastilhas para a tosse, p\xedlula, farm\xe1cia, farm\xe1cias, farmac\xeautico, teste de gravidez, teste de covid, l\xedquido das lentes, pomada, tamp\xf5es para os ouvidos, inalador, bomba da asma, magn\xe9sio, m\xe1scaras\nhealth =65: m\xe9dico, m\xe9dicos, m\xe9dica, doutor, doutora, consulta, consultas, consulta m\xe9dica, consulta do m\xe9dico, consulta no m\xe9dico, hospital, cl\xednica, dentista, dentistas, ortodontista, limpeza dos dentes, limpeza dent\xe1ria, chumbo no dente, obtura\xe7\xe3o, canal do dente, aparelho dos dentes, aparelho dent\xe1rio, implante, terapia, terapeuta, psic\xf3logo, psic\xf3loga, psiquiatra, fisioterapia, fisioterapeuta, fisio, quiropr\xe1tico, dermatologista, \xf3tica, \xf3ptica, oftalmologista, oculista, exame \xe0 vista, lentes de contacto, lentes de contato, lentes, raio-x, raio x, resson\xe2ncia, ecografia, ultrassom, an\xe1lises, an\xe1lises ao sangue, an\xe1lises de sangue, exame de sangue, exames m\xe9dicos, vacina, vacinas, opera\xe7\xe3o, cirurgia, urg\xeancia, urg\xeancias, pronto-socorro, pronto socorro, ambul\xe2ncia, taxa moderadora, taxas moderadoras, ginecologista, pediatra, podologista, osteopata, acupuntura, aparelho auditivo, muletas, ortopedista, cardiologista, nutricionista, terapia da fala, fonoaudi\xf3loga, centro de sa\xfade\nhealth =160: \xf3culos, \xf3culos novos, \xf3culos graduados, arma\xe7\xe3o de \xf3culos\nsubs =12: subscri\xe7\xe3o, subscri\xe7\xf5es, assinatura, assinaturas, subscri\xe7\xe3o mensal, assinatura mensal, streaming, vpn, armazenamento na nuvem, armazenamento na cloud, assinatura do jornal, patreon, hosting, dom\xednio, antiv\xedrus\nphone subs housing =18: conta_do_telem\xf3vel, conta_do_celular, conta_do_telefone, conta_de_telefone, conta_de_celular, conta_de_telem\xf3vel, fatura do telem\xf3vel, fatura do telefone, fatura do celular, fatura de telem\xf3vel, tarif\xe1rio, tarif\xe1rio do telem\xf3vel, plano do telem\xf3vel, plano do celular, plano de celular, carregamento do telem\xf3vel, carregar o telem\xf3vel, carregamento de telem\xf3vel, saldo do telem\xf3vel, saldo no telem\xf3vel, recarga do celular, recarga de celular, recarregar o celular, cr\xe9dito no celular, cr\xe9ditos do celular, cart\xe3o sim, chip, chip do celular, dados m\xf3veis, telem\xf3vel, celular, telefone\nsubs housing tech =40: internet, conta_da_internet, conta_da_net, conta_de_internet, fatura da internet, fatura da net, pacote de internet, net, wifi, wi-fi, fibra, net e televis\xe3o, tv cabo, tv a cabo, telefone fixo, pacote de televis\xe3o\nhousing =800: renda, renda da casa, renda do quarto, renda do apartamento, aluguer, aluguer da casa, aluguel, aluguel do apartamento, aluguel da casa, presta\xe7\xe3o da casa, presta\xe7\xe3o do apartamento, cr\xe9dito \xe0 habita\xe7\xe3o, cr\xe9dito habita\xe7\xe3o, empr\xe9stimo da casa, financiamento da casa, financiamento do apartamento, parcela do apartamento, hipoteca, apartamento, quarto, cau\xe7\xe3o, sinal da casa, senhorio\npower housing =70: luz, conta_da_luz, conta_de_luz, fatura da luz, fatura de luz, eletricidade, electricidade, conta_da_eletricidade, fatura da eletricidade, energia, conta_de_energia, conta_da_energia, energia el\xe9trica, g\xe1s, conta_do_g\xe1s, conta_de_g\xe1s, fatura do g\xe1s, bilha de g\xe1s, garrafa de g\xe1s, botija de g\xe1s, botija, botij\xe3o, botij\xe3o de g\xe1s, aquecimento, luz e g\xe1s, g\xe1s natural, \xe1gua e luz\nhousing =45: conta_da_\xe1gua, conta_de_\xe1gua, fatura da \xe1gua, \xe1gua da casa, condom\xednio, conta_do_condom\xednio, quota do condom\xednio, taxa do condom\xednio, taxa de condom\xednio, imi, iptu, mudan\xe7a, mudan\xe7as, carrinha da mudan\xe7a, caminh\xe3o da mudan\xe7a, arrecada\xe7\xe3o, box de arruma\xe7\xe3o, guarda-m\xf3veis, alarme, fatura, faturas, boleto, boletos, contas da casa\ninsurance housing =60: seguro, seguros, seguro da casa, seguro de casa, seguro multirriscos, seguro de vida, seguro residencial, seguro do apartamento\ninsurance health =60: seguro de sa\xfade, seguro sa\xfade, plano dent\xe1rio, plano odontol\xf3gico\ninsurance health =200: plano de sa\xfade, conv\xeanio, conv\xe9nio, conv\xeanio m\xe9dico\ngifts =30: presente, presentes, presentinho, prenda, prendas, prendinha, presente de anivers\xe1rio, presente de anos, prenda de anos, prenda de anivers\xe1rio, presente de natal, presentes de natal, prenda de natal, prendas de natal, presente de casamento, prenda de casamento, casamento, cart\xe3o-presente, cart\xe3o presente, cart\xe3o oferta, vale-presente, vale presente, vale oferta, amigo secreto, amigo oculto, amigo invis\xedvel, batizado, comunh\xe3o, presente do dia da m\xe3e, presente do dia dos namorados, ch\xe1 de beb\xea, lembran\xe7a para, mimo\ngifts home =22: flores, ramo de flores, ramo, buqu\xea, buqu\xea de flores, bouquet, rosas, tulipas, girass\xf3is, florista, floricultura\ngifts =4: cart\xe3o de anivers\xe1rio, cart\xe3o de natal, cart\xe3o de anos, postal, postais, cart\xe3o-postal, papel de embrulho, papel de presente, saco de presente\ngifts gov =20: doa\xe7\xe3o, doa\xe7\xf5es, donativo, donativos, esmola, ong, igreja, d\xedzimo, oferta na igreja, pedit\xf3rio, vaquinha, crowdfunding\nsmoke food fun =6: tabaco, cigarro, cigarros, ma\xe7o de tabaco, ma\xe7o de cigarros, ma\xe7o, tabacaria, mortalhas, tabaco de enrolar, filtros de tabaco, isqueiro, vape, cigarro eletr\xf3nico, cigarro eletr\xf4nico, l\xedquido para vape, charuto, charutos, narguil\xe9, shisha, cannabis\npost office home =7: selo, selos, envio, envios, portes, portes de envio, frete, encomenda, encomendas, estafeta, correio, correios, carta registada, carta registrada, sedex\ngov housing =50: declara\xe7\xe3o de irs, contabilista, contador, contadora, advogado, advogada, not\xe1rio, cart\xf3rio, despachante, passaporte, renova\xe7\xe3o do passaporte, cart\xe3o de cidad\xe3o, cart\xe3o do cidad\xe3o, rg, certid\xe3o, certid\xe3o de nascimento, comiss\xe3o, comiss\xe3o do banco, comiss\xf5es, comiss\xf5es do banco, comiss\xf5es banc\xe1rias, tarifa do banco, tarifa banc\xe1ria, anuidade, anuidade do cart\xe3o, juros, taxa, taxas, seguran\xe7a social, inss, mei, das, darf, sindicato, quota do sindicato\ngov housing =250: impostos, imposto, irs, iva, finan\xe7as, imposto de renda\nsavings =100: etf, etfs, fundo, fundos, fundo de investimento, fundos de investimento, fundo imobili\xe1rio, a\xe7\xf5es, cripto, criptomoedas, bitcoin, ppr, plano de reforma, previd\xeancia, previd\xeancia privada, certificados de aforro, tesouro direto, cdb, investimento, investimentos\nincome =1800: sal\xe1rio, ordenado, vencimento, subs\xeddio de f\xe9rias, subs\xeddio de natal, d\xe9cimo terceiro, 13_sal\xe1rio, reforma, reforma da seguran\xe7a social, pens\xe3o, aposentadoria, adiantamento do sal\xe1rio\nincome =250: b\xf3nus, b\xf4nus, pr\xe9mio do trabalho, trabalho extra, bico, freela, freelance, biscates, comiss\xe3o de vendas, subs\xeddio de desemprego, seguro-desemprego, seguro desemprego, abono, abono de fam\xedlia, abono salarial, bolsa fam\xedlia, bolsa de estudo, bolsa de estudos, dividendo, dividendos, horas extra, horas extras, direitos de autor, rescis\xe3o, fgts, restitui\xe7\xe3o, restitui\xe7\xe3o do irs, restitui\xe7\xe3o do imposto, reembolso do irs, plr\n"),u=A.dhn("food =38: continente, continente bom dia, continente online, pingo doce, lidl, aldi, auchan, jumbo, minipre\xe7o, mini pre\xe7o, dia_super, mercadona, intermarch\xe9, intermarche, intermarch\xea, e.leclerc, leclerc, spar, meu super, amanhecer, coviran, froiz, recheio, makro, el corte ingl\xe9s supermercado, supercor, apol\xf3nia, celeiro, go natural, garrafeira nacional, carrefour, carrefour express, p\xe3o de a\xe7\xfacar, extra_super, assa\xed, assai, atacad\xe3o, atacado, guanabara, mundial, prezunic, zona sul, hortifruti natural da terra, st marche, st. marche, oba hortifruti, sonda, bistek, angeloni, condor, muffato, zaffari, bourbon, bahamas, supermercados bh, verdemar, epa, sam's club, sams club, costco, big, mambo, dia supermercado, mateus, gbarbosa, bompre\xe7o, bretas, tenda atacado\nfood eat =5: a padaria portuguesa, padaria portuguesa, manteigaria, santini, oxxo, ale-hop comida, am pm, ampm, br mania\nfood home clothes =70: el corte ingl\xe9s, el corte ingles, corte ingl\xe9s, americanas, lojas americanas, havan\neat =6: starbucks, costa coffee, dunkin, dunkin donuts, f\xe1brica da nata, caf\xe9 a brasileira, a brasileira, cacau show, kopenhagen, amor aos peda\xe7os, chiquinho sorvetes, bacio di latte, frans caf\xe9, rei do mate, casa do p\xe3o de queijo\neat =13: mcdonald's, mcdonalds, mc donalds, mcdonald, mac, m\xe9qui, mequi, burger king, bk, kfc, telepizza, domino's, dominos, pizza hut, papa john's, five_guys, h3, taco bell, subway, vitaminas, pans, 100_montaditos, montaditos, prego gourmet, honorato, hamburgueria do bairro, a cascata, loja das sopas, sushi shop, noori, ramen ya, nandos, nando's, popeyes, bob's, bobs, habib's, habibs, giraffas, spoleto, china in box, madero, outback, coco bambu, jer\xf4nimo, vivenda do camar\xe3o, divino fog\xe3o, ragazzo, portug\xe1lia, vips, pizzaria zero zero\neat =22: uber eats, ubereats, glovo, bolt food, too good to go, ifood, i food, ai food, rappi, z\xe9 delivery, ze delivery, aiqfome, james delivery\ncare =18: wells, primor, druni, sephora, douglas, perfumes & companhia, perfumes e companhia, rituals, kiko, lush, the body shop, body shop, yves rocher, equivalenza, note, dm, rossmann, clarel, natura, o botic\xe1rio, botic\xe1rio, avon, quem disse berenice, eudora, granado, l'occitane\nclothes =45: zara, mango, primark, h&m, h e m, hm, bershka, pull and bear, pull & bear, pull bear, stradivarius, massimo dutti, uniqlo, lefties, springfield, cortefiel, desigual, oysho, women'secret, womensecret, tezenis, intimissimi, calzedonia, c&a, c e a, kiabi, levi's, levis, shein, asos, zalando, vinted, parfois, mo, tiffosi, salsa jeans, lanidor, sacoor, giovanni galli, quebramar, renner, lojas renner, riachuelo, marisa, hering, reserva, farm, zattini, enjoei, lacoste, tommy hilfiger, calvin klein, pernambucanas, youcom, insider\nshoes clothes =65: foot locker, footlocker, seaside, vans, converse, birkenstock, dr martens, geox, deichmann, crocs, clarks, skechers, foreva, aldo, prof, ccc, arezzo, havaianas, melissa, schutz, usaflex, dafiti, authentic feet, artwalk, all star\nsport clothes fun =50: decathlon, decatlon, decatlhon, sport zone, sportzone, nike, adidas, puma, intersport, jd sports, jd, under armour, new balance, asics, centauro, netshoes, track and field, track & field\ntech =90: worten, fnac, radio popular, r\xe1dio popular, media markt, mediamarkt, pcdiga, pc diga, globaldata, chip7, apple store, apple, istore, gms store, xiaomi, samsung, cex, back market, phone house, magazine luiza, magalu, kabum, casas bahia, ponto frio, fast shop, kalunga\ngaming fun tech =45: gamestop, game stop, playstation store, playstation plus, ps plus, xbox game pass, game pass, nintendo online, nintendo eshop, epic games, riot games, valorant\nhome furniture =30: zara home, h&m home, maisons du monde, casa_shop, tiger, flying tiger, gato preto, a loja do gato preto, area store, vista alegre, viva_home, h\xf4ma, homa, espa\xe7o casa, camicado, tok&stok, tok stok, tok e stok, etna, westwing, mobly, madeira madeira, imaginarium\nhome food =8: loja do chin\xeas, loja dos chineses, chin\xeas da esquina, lojas chinesas, action, normal, primeprix, ale-hop, ale hop, daiso, loja de 1,99, loja de utilidades, 1,99\nfurniture home =80: ikea, conforama, jysk, jom, moviflor, kinda home, sklum, kave home\ntools home garden =40: leroy merlin, leroy, leroy merlin online, aki, brico dep\xf4t, brico depot, bricomarch\xe9, bricomarche, maxmat, bauhaus, wurth, telhanorte, c&c, sodimac, dutra m\xe1quinas, obramax\ngarden home =25: horto do campo grande, jardiland, cobasi garden\ncrafts hobby fun =18: casa da l\xe3, tiger trabalhos, feira dos tecidos\nbooks fun school =18: bertrand, livraria bertrand, almedina, wook, porto editora, livraria lello, lello, note livraria, staples, saraiva, livraria cultura, estante virtual, leitura livraria, travessa, livraria da travessa\nfuel car transit =48: galp, repsol, cepsa, moeve, bp, shell, prio, petrobras, posto ipiranga, ipiranga, ale combust\xedveis, posto shell, posto br, esso, tesla supercharger, miio, mobi.e, mobie, ionity, powerdot\ncar =60: norauto, midas, feu vert, euromaster, carglass, mforce, bosch car service, controlauto, dekra, detran, localiza seminovos\ntransit =12: uber, bolt, cabify, free now, freenow, blablacar, bla bla car, cp, comboios de portugal, fertagus, carris, stcp, metro do porto, metro de lisboa, metropolitano, transtejo, rede expressos, rede expresso, expressos, flixbus, gira, lime, bird patinete, app_99, indrive, sptrans, metr\xf4 rio, supervia, bilhete \xfanico carioca, buser, cometa, ita\xfa bike, bike ita\xfa, clickbus\ntravel transit fun =160: airbnb, booking, booking.com, tap, tap air portugal, ryanair, easyjet, easy jet, vueling, iberia, lufthansa, sata, azores airlines, transavia, wizz air, latam, gol linhas a\xe9reas, voegol, azul linhas a\xe9reas, expedia, trivago, edreams, decolar, cvc, hurb, 123 milhas, pestana, vila gal\xe9, ibis, pousadas de portugal, hertz, europcar, sixt, avis, goldcar, guerin, localiza, movida, unidas, hostelworld, skyscanner, abreu, ag\xeancia abreu, halcon\nkids clothes =30: zippy, chicco, pr\xe9natal, prenatal, mayoral, beb\xe9 confort, carter's, ri happy baby, pbkids\ntoys kids fun gifts =28: toys r us, toysrus, toys, imaginarium brinquedos, science4you, disney store, lego store, ri happy, rihappy\npets =35: zooplus, tiendanimal, kiwoko, goldpet, zu, petz, petlove, cobasi, pet love\nhealth =45: multi\xf3pticas, multiopticas, optivis\xe3o, opticalia, alain afflelou, wells \xf3tica, cuf, luz sa\xfade, hospital da luz, lus\xedadas, trofa sa\xfade, joaquim chaves, germano de sousa, unilabs, minisom, widex, drogasil, droga raia, raia, drogaria s\xe3o paulo, drogaria pacheco, pacheco, pague menos, panvel, ultrafarma, farm\xe1cias nissei, nissei, \xf3ticas carol, \xf3ticas diniz, dasa, fleury, dr consulta, holland & barrett\nsubs fun =13: netflix, spotify, disney plus, disney+, disney, hbo, hbo max, max_tv, amazon prime, prime video, prime, dazn, sport tv, sporttv, eleven sports, benfica tv, filmin, opto, apple music, apple tv, apple one, icloud, google one, google drive, dropbox, youtube premium, youtube music, youtube, crunchyroll, skyshowtime, sky showtime, globoplay, globo play, premiere, telecine, deezer, tidal, twitch, audible, kindle unlimited, kobo plus, office_365, adobe, photoshop, canva, chatgpt, chat gpt, claude, gemini, notion, tinder, bumble, duolingo, strava, linkedin, linkedin premium, expresso assinatura, p\xfablico assinatura, folha de s\xe3o paulo, estad\xe3o, paramount plus, paramount+, wellhub cinema, meli+, meli plus\nsport fun =32: fitness hut, solinca, holmes place, fitness up, virgin active, go fit, gofit, phive, element, vivafit, anytime fitness, smart fit, smartfit, bluefit, bodytech, bio ritmo, selfit, gympass, wellhub, totalpass, urban sports\nphone subs housing =35: meo, nos_tv, vodafone, nowo, digi, uzo, moche, wtf, woo, lycamobile, lebara, tim, vivo, claro_tel, oi_tel, sky, net claro, algar, nextel\npower housing =70: edp, edp comercial, galp energia, endesa, iberdrola, goldenergy, gold energy, plenitude, coop\xe9rnico, luzboa, su eletricidade, e-redes, lisboag\xe1s, enel, cemig, copel, light energia, cpfl, celesc, coelba, equatorial, eletropaulo, comg\xe1s, comgas, ultragaz, liquig\xe1s\nhousing =45: epal, \xe1guas de portugal, \xe1guas do porto, smas, simas, sabesp, cedae, copasa, sanepar, embasa, securitas direct, securitas, prosegur, verisure, idealista, imovirtual, quinto andar, quintoandar, zap im\xf3veis\ninsurance car housing =60: fidelidade, tranquilidade, ageas, allianz, generali, zurich, ok teleseguros, logo seguros, liberty seguros, mapfre, axa, lusitania, porto seguro, bradesco seguros, sulam\xe9rica, azul seguros, youse\ninsurance health =60: m\xe9dis, medis, multicare, advancecare, advance care, unimed, amil, hapvida, notredame interm\xe9dica\npost office home =8: ctt, ctt expresso, dhl, ups, fedex, dpd, gls, nacex, mrw, seur, inpost, loggi, jadlog, melhor envio\ngifts gov =20: unicef, cruz vermelha, c\xe1ritas, banco_alimentar, m\xe9dicos sem fronteiras, greenpeace, wwf, refood, aldeias sos, gofundme, ppl crowdfunding, wikipedia, aacd, teleton\ngifts =25: interflora, etsy, odisseias, smartbox, a vida \xe9 bela, giuliana flores\nfun =12: cinemas nos, nos_tv cinemas, uci, uci cinemas, cineplace, cinema city, cinemark, cin\xe9polis, kinoplex, zoomarine, badoca park, portugal dos pequenitos, serralves, gulbenkian, ccb, ocean\xe1rio de lisboa, ticketline, bol, blueticket, ticketmaster, fever, sympla, ingresso.com, eventim, beto carrero, hopi hari, betano, betclic, bwin, bet365, santa casa, jogos santa casa, blaze, altice arena, meo arena\nsavings =100: trade republic, degiro, etoro, xtb, coinbase, binance, scalable, trading_212, xp, xp investimentos, rico corretora, clear corretora, nuinvest, mercado bitcoin\n? =30: amazon, ebay, olx, custojusto, custo justo, aliexpress, ali express, temu, mercado livre, shopee, miravia, klarna, enjoei usados, feira da ladra, centro comercial, shopping, shopping center, compra na internet, compra online, compras online, compras na internet, loja online, coisas, coisa, coisinhas, coisinha, v\xe1rios, diversos, besteiras, besteira, bobagem, bobagens, disparates\n"),t=D.dM("de do da dos das o a os as ao aos a_ as_ um uma uns umas para pra pro meu minha meus minhas teu tua"),s=D.dM("restaurante cafetaria cafeteria bar cantina taberna tasca italiano chines indiano japones mexicano pizzaria churrascaria buffet rodizio esplanada boteco lanchonete\n"),r=D.dM("subscricao assinatura bilhete bilhetes ingresso ingressos entrada entradas app fatura boleto jogo jogos aula aulas encomenda quota mensalidade prestacao parcela comida jantar almoco compras compra roupa coisas pagamento recarga plano corrida passagem passagens frete lanche\n"),q=D.dM("viagem ferias carro bar mercado entrada entradas bilhete bilhetes bebe cao cachorro gato casa jogo telemovel celular telefone jardim mesa copias cavalo curso aula aulas coisas coisa compras comida sair festa cozinha corte fatura faturas boleto creme colegio escola faculdade universidade casamento aniversario esplanada play switch cartas seguro varios apple papel limpeza agua regua metro base parque revisao corrida quarto bolsa animal praca luz bola terra copo copos quiosque chave prato taca passe receita feira natal papa passeio passeios\n"),p=B.b("^(?:minhas )?compras?(?: online)?$|^shopping$|^einkaufen$",!0,!1,!1),o=B.a4("F<n6>"),n=y.N
o=B.bs(["pets",B.d([D.dz("C\xe3o","cao|caes|cachorros?|cachorra|cadela|hund|dog","trela|coleira|canin|tosa|tosquia|cachorr|caes|cao(?![a-z])"),D.dz("Gato","gatos?|gata|katze|cat","areia|arranhador|gat[oa]"),D.dz("Cavalo","cavalos?|hipica|pferd|horse","ferra|equit|cavalo"),D.dz("Aqu\xe1rio","peixes|aquarios?","peixe"),D.dz("P\xe1ssaros","passaros?|aves","alpista|gaiola")],o),"car",B.d([D.dz("Carro","carro|automovel|auto","pneu|oficina|mecan|oleo|trava|freio|inspec|para-?brisa|portagen|portagem|pedagio|estaciona|multa|conducao|autoescola|lava|bateria|iuc|ipva"),D.dz("Mota","motas?|motos?|motocicleta","mota|moto(?!r)"),D.dz("Bicicleta","bicicletas?|bici|bikes?","bici|bike"),D.dz("Estacionamento","estacionamento|parking|parque","estaciona|zona azul|parquim|emel")],o),"transit",B.d([D.dz("Autocarro e comboio","metro|autocarro|comboio|onibus|trem|cp","metro|autocarro|onibus|comboi|trem|eletrico|bilhete|passe|passage"),D.dz("T\xe1xi","taxis?|uber|bolt","taxi|uber|cabify|bolt|99")],o),"health",B.d([D.dz("Dentista","dentista","dent|obtura|ortodon|aparelho|implante|odonto"),D.dz("M\xe9dico","medicos?|medica|doutor","medic[oa](?!m)|doutor|consult|fisio|clinic|hospital|psico|gineco|pediat|dermat"),D.dz("Farm\xe1cia","farmacia|medicamentos|remedios","farmac|medicament|remedi|comprimid|xarope|receita|ibuprof|paracet|aspirin|vitamin|antibio|drogaria")],o)],n,B.a4("z<n6>"))
n=B.bv($.dPX(),n)
n.C(0,$.d7V())
return D.aQR(w,s,null,o,n,t,r,p,u,A.enl(),v,q)})
x($,"f_H","dPX",()=>D.dM("assim volta eu tu voce voces ele ela nos_ eles elas me te se lhe lhes o a os as a_ as_ meu minha meus minhas teu tua teus tuas seu sua seus suas nosso nossa nossos nossas senhor senhora\num uma uns umas este esta isto estes estas esse essa isso esses essas aquele aquela aquilo outro outra outros outras algum alguma algo alguns algumas mesmo mesma mesmos mesmas proprio\nde do da dos das em no na nos nas num numa nuns dum duma ao aos com por pelo pela pelos pelas para pra pro pros pras desde ate sem sobre entre segundo como contra apos perante sob deste desta disto desse dessa disso neste nesta nisto nesse nessa nisso naquele naquela daquele daquela comigo\ne eh ou nem mas senao que porque pois se nao ja tambem alem depois entao logo mais menos muito tao tanto muita muitos muitas pouco pouca todo toda todos todas tudo cada so somente apenas nada quase aproximadamente bastante cerca aproximado\ntenho tens tem temos tinha ter tive teve tivemos tido ha havia houve haver fazer faz fiz fez feito fizemos fazemos faco\nsou sao es era eram foi foram fui fomos sido ser sera seria seriam estar estou esta_ esta estao estava estavam estive esteve estivemos estamos estado ficar ficou ficaram ficamos fica ficado\ngastar gastei gastou gastamos gastaram gasto gastos gastado gastando pagar paguei pagou pagamos pagaram pago paga pagos pagas pagando pagamento comprar comprei comprou compramos compraram comprado comprado comprando compro custar custou custaram custa custam custava cobrar cobrou cobraram cobram saiu sairam sai sair_ deu dei deixar deixei deixamos deixado deixo valor valeu vale valem\napanhar apanhei apanhamos peguei pegar pegamos pego levar levei levamos levou tomar tomei tomamos beber bebi bebemos comi comemos ir vou vamos ia vim vir viemos voltar voltei trazer trouxe trouxemos buscar fomos_\npor_ poe poem ponha pus coloca coloque colocar coloquei bota bote botar botei mete meter meti metam aponta apontar anota anotar anote anotei regista registar registei registra registrar registrei adiciona adicionar adicione acrescenta acrescentar acrescente lanca lancar lance inclui incluir quero queria gostava gostaria preciso precisava precisei pode podes podias podia posso da_ da_me\npedir pedi pedimos pedido encomendar encomendei encomendamos subir subiu desceu saimos saiam passear passeei usar usei andar andei\nhoje ontem anteontem amanha manha tarde noite madrugada meio-dia dia dias semana semanas mes meses ano anos agora antes cedo momento bocado bocadinho vez vezes passado passada proximo proxima seguinte ultimo ultima ultimos ultimas primeiro primeira primeiros primeiras segunda terceiro terceira\nsegundafeira tercafeira quartafeira quintafeira sextafeira terca quarta quinta sexta sabado domingo\njaneiro fevereiro marco abril maio junho julho agosto setembro outubro novembro dezembro\neuro euros eur centimo centimos centavo centavos cent cents pau paus pila pilas conto contos mango_ reais real brl dolar dolares libra libras franco francos total totais importancia preco quantidade quantia soma\nhum hm hmm ah ai oh ui bom boa bem ok okay ola oi obrigado obrigada favor olha olhe ouve ve ver digamos digo desculpa desculpe perdao espera espere claro certo exato exatamente mal acho creio penso suponho talvez igual sabes sabe verdade va vai ne ta pa pah pronto prontos tipo cara mano porra caramba caraca puxa nossa_ opa eita uau bolas fogo poxa enfim ora\nnovo nova novos novas velho velha bons boas grande grandes pequeno pequena caro cara_ caros caras barato barata baratos baratas bonito bonita rapido rapida gostoso gostosa lindo linda dificil facil\nonde quando quem qual quanto quantos quanta quantas aqui ali la ca perto dentro fora junto juntos\nloja lojas sitio lugar local\nmarido mulher esposa esposo namorado namorada\npessoa pessoas gente malta galera pessoal\ncartao debito credito visa\nunidade unidades pacote saco sacola caixa garrafa lata latas dinheiro_ coisa_ par duzia\ncomprar-me gastar-me\n"))
x($,"fcx","d7V",()=>D.dM("dar dei demos deram dou dado dada enviar enviei enviou enviaram enviado envia mandar mandei mandou mandaram mandado manda mando transferir transferi transferiu transferiram transferido transfere transferencia transferencias emprestar emprestei emprestou emprestaram emprestado empresto devolver devolvi devolveu devolveram devolvido devolvem devo deve devia deviam oferecer ofereci ofereceu ofereceram receber recebi recebeu recebemos recebido recebo ganhar ganhei ganhou ganhamos ganho ganha vender vendi vendeu vendemos vendido encontrar encontrei encontrado achei achado entrou entraram entrada_ caiu cairam depositar depositei depositou depositaram depositado deposito deposita doar doei doado perder perdi perdido alugar aluguei alugado arranjar_ arranjei consertar consertei reparei reservar reservei reservado convidar convidei visitar visitei visto_ renovar renovei renovado contratei contratado assinei subscrevi creditaram creditado\nlevantar levantei levantou levantamos levantado levantamento levanta sacar saquei sacou sacamos sacado saque saca multibanco multicaixa atm carregar carreguei carregado carregamos recarregar recarreguei recarregado retirar retirei retirado retira tirar tirei tiramos tirado mover movi movido move passar passei passado_ passa passo mudar mudei muda guardar guardei guardado guarda poupar poupei poupado poupa economizar economizei economizado separar separei separado separa juntei juntar investir investi investido aplicar apliquei aplicado meter metido encher enchi enchemos dividir dividi dividido divide dividimos rachar rachei rachamos rachado desconto promocao oferta_ gorjeta gorjetas reserva total pago fixo fixa mensal pix mbway mb way ted doc transferindo celebrar comemorar vinha vindo\n"))
x($,"fcp","e_r",()=>B.b("(?<![a-z])(?:salario|ordenado|vencimento|recebi|recebemos|recebido|recebo|(?:me|nos_?) (?:deu|deram|da|dao|pagou|pagaram|paga|pagam|devolveu|devolveram|devolve|devolvem|devolvera|enviou|enviaram|mandou|mandaram|transferiu|transferiram|emprestou|emprestaram|ofereceu|ofereceram|depositou|depositaram|reembolsou|reembolsaram|creditaram|devia|deviam|passou|passaram|fez um pix|fizeram um pix)|(?:deu|deram|pagou|pagaram|paga|devolveu|devolveram|devolve|enviou|enviaram|mandou|mandaram|transferiu|transferiram|emprestou|emprestaram|ofereceu|ofereceram|depositou|depositaram|reembolsou|reembolsaram|creditaram|devia|deviam|passou|passaram) (?:me|nos_|pra mim|para mim|a mim)|(?:caiu|entrou|cairam|entraram|pingou|pingaram)|devolucao|devolucoes|reembolso|reembolsos|estorno|restituicao|cashback|devolvi|vendi|vendemos|vendido|venda d[aeo]s?|ganhei|ganhamos|premio|encontrei|achei \\$?\\d+|herdei|heranca|entrada_? de dinheiro|bolsa de estudos?|subsidio|abono|dividendos?|rendimentos?|receita de \\$?\\d+|a receber|ganho com)(?![a-z])",!0,!1,!1))
x($,"fcv","e_w",()=>B.b("(?<![a-z])(?:lhes? (?:dei|demos|devolvi|paguei|emprestei|mandei|enviei|transferi|devia|ofereci|deixei)|(?:dei|demos|devolvi|devolvemos|paguei|emprestei|mandei|enviei|transferi|ofereci|deixei) (?:lhes?|\\$?\\d+ (?:ao?|a_|para|pra|pro) (?!mim|conta)[a-z]+|(?:ao?|a_|para|pra|pro) (?!mim|conta)[a-z]+ (?:[a-z]+ )?\\$?\\d)|emprestei|gastei|gasto|(?:me|nos_?) (?:cobrou|cobraram|custou|custaram)|(?:cobrou|cobraram|custou|custaram) me)(?![a-z])",!0,!1,!1))})()};
(a=>{a["AaF0qniVUVmHvAkeqD8aCknrixM="]=a.current})($__dart_deferred_initializers__);
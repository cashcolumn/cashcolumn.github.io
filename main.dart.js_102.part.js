((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,E,A={
czk(d){var x=C.Wk.h(0,E.c.F(d,B.b("s?(?:feira)?$",!0,!1,!1),""))
if(x==null){x=C.Wk.h(0,E.c.F(d,B.b("feira$",!0,!1,!1),""))
x.toString}return x},
LI(d){var x
A:{if("primeiro"===d||"um"===d){x=1
break A}if("ultimo"===d){x=31
break A}x=B.aY(B.B(d,"_",""),null)
break A}return x!=null&&x>=1&&x<=31?x:null},
pO(d,e,f){var x=B.a9(B.ah(d,e+1,0,0,0,0,0))
return B.ah(d,e,f>x?x:f,0,0,0,0)},
dgB(d,e){var x=A.pO(B.J(d),B.Q(d),e)
return x.dF(d)?A.pO(B.J(d),B.Q(d)+1,e):x},
djk(d,e){var x,w,v,u=B.b("(?<![^ ])(?:"+("(?:ate|termina em|acaba em|vai ate) (?:ao? |o )?(?:final d[eo] |fim d[eo] )?(?:"+$.cVA()+"(?: (?:de |do )?(20\\d\\d))?|(20\\d\\d))")+")(?![^ ])",!0,!1,!1).q(d)
if(u==null)return null
x=u.b
w=x[3]
if(w!=null){x=w
x.toString
return B.ah(B.ap(x,null),12,31,0,0,0,0)}w=C.kv.h(0,x[1])
w.toString
x=x[2]
v=B.aY(x==null?"":x,null)
if(v==null)v=w<B.Q(e)?B.J(e)+1:B.J(e)
return B.ah(v,w+1,0,0,0,0,0)},
elL(d,e){var x,w,v,u,t=B.ah(B.J(e),B.Q(e),B.a9(e),0,0,0,0)
A.efY(d,t)
x=new A.cMz(t)
w=new A.cMZ()
v=new A.cMY(d)
v.$2("ate (?:amanha|logo|ja|breve)",new A.cMB())
v.$2("(?:de |desde )?(?:antes de ontem|anteontem|antontem)(?: (?:de|a_|da|na|pela|a|as) (?:manha|tarde|noite|madrugada)| (?:de )?(?:manhazinha|tardinha))?",new A.cMC(w))
v.$2("(?:de |desde |do dia de )?ontem(?: (?:de|a_|da|na|pela|a|as) (?:manha|tarde|noite|madrugada)| (?:de )?(?:manhazinha|tardinha))?",new A.cMD(w))
v.$2("depois de amanha(?: (?:de|a_|da|na|pela|a|as) (?:manha|tarde|noite|madrugada)| (?:de )?(?:manhazinha|tardinha))?",new A.cMO(w))
v.$2("(?:de |desde |do dia de )?hoje(?: mesmo)?(?: (?:de|a_|da|na|pela|a|as) (?:manha|tarde|noite|madrugada)| (?:de )?(?:manhazinha|tardinha))?|(?:de |n|d)?esta (?:manha|tarde|noite|madrugada)|(?:hoje )?agora(?: mesmo| ha pouco)?|ha (?:um )?(?:pouco|bocado|bocadinho)(?: tempo)?|agorinha",new A.cMR(w))
v.$2("(?:para )?amanha(?: (?:de|a_|da|na|pela|a|as) (?:manha|tarde|noite|madrugada)| (?:de )?(?:manhazinha|tardinha))?",new A.cMS(w))
v.$2("(?:de|da|a_|a|pela|na|as) (?:manha|tarde|noite|madrugada)|(?:a_|de) noitinha",new A.cMT())
u=new A.cMA(w,x,t)
v.$2("(?:ha|faz|tem) (?:uns |umas |ja )?(um|uma|\\d{1,3}) (dias?|semanas?|mes|meses)(?: atras)?",new A.cMU(u))
v.$2("(um|uma|\\d{1,3}) (dias?|semanas?|mes|meses) (?:atras|antes)",new A.cMV(u))
v.$2("(?:ha|faz) (?:uns|alguns|varios) dias",new A.cMW(w))
v.$2("(?:no|do|este|neste|deste) (?:fim de semana|fds)(?: passado)?",new A.cMX(t,w))
v.$2("(?:na |no )?(segunda(?:feira)?|terca(?:feira)?|quarta(?:feira)?|quinta(?:feira)?|sexta(?:feira)?|sabado|domingo) d[ae] semana passada|(?:na )?semana passada (?:na |no )?(segunda(?:feira)?|terca(?:feira)?|quarta(?:feira)?|quinta(?:feira)?|sexta(?:feira)?|sabado|domingo)",new A.cME(w,t))
v.$2("(?:da |na |a )?semana passada",new A.cMF(w))
v.$2("(?:na |no |a |para )?(segunda(?:feira)?|terca(?:feira)?|quarta(?:feira)?|quinta(?:feira)?|sexta(?:feira)?|sabado|domingo) (?:que vem|da semana que vem|da proxima semana)|(?:na |no |a )?proxim[oa] (segunda(?:feira)?|terca(?:feira)?|quarta(?:feira)?|quinta(?:feira)?|sexta(?:feira)?|sabado|domingo)",new A.cMG(t,w))
v.$2("(?:para |na |a )?(?:semana que vem|(?:a )?proxima semana)",new A.cMH(w))
v.$2("(?:para |no |o )?(?:mes que vem|proximo mes)",new A.cMI(w))
u=$.cVA()
v.$2("(?:(?:na|no) (segunda(?:feira)?|terca(?:feira)?|quarta(?:feira)?|quinta(?:feira)?|sexta(?:feira)?|sabado|domingo) (?:, )?)?(?:no |do |em |a |ao )?(?:dia )?(\\d{1,2}_?|primeiro|um|ultimo) de "+u+"(?: (?:de |do )?(20\\d\\d))?",new A.cMJ(t,w,x))
if(!E.b.A(d.a,new A.cMK())){v.$2("(?:no |do )?mes passado",new A.cML(w,x,t))
v.$2("(?<!desde |ate )(?:no |em |ao |a )?(?:(inicio|principio|comeco|meados|finais|final|fim) de |em |de )"+u+"(?! de)",new A.cMM(t,x,w))}v.$2("(?:daqui a|dentro de|em) (um|uma|\\d{1,2}) (dias?|semanas?)",new A.cMN(w))
v.$2("(?:(?:na|no|da|do|nesta|neste|esta|este|desta|deste|desde|a_) )?(?:passad[oa] )?(segunda(?:feira)?|terca(?:feira)?|quarta(?:feira)?|quinta(?:feira)?|sexta(?:feira)?|sabado|domingo)(?: passad[oa]| agora)?(?: (?:de|a_|da|na|pela|a|as) (?:manha|tarde|noite|madrugada)| (?:de )?(?:manhazinha|tardinha))?",new A.cMP(d,t,w))
v.$2("(?<!(?:menu|prato|continente bom) (?:do )?)(?:no |do |em |ao |a |desde o )?dia (\\d{1,2}_?|primeiro|um)(?! (?:de (?!continente)|percent|por cento|que|x)|$ )",new A.cMQ(t,w,x))},
efY(d,e){var x,w,v=new A.cwF(e),u=new A.cwA(d),t=new A.cww(v,e)
u.$2("nao (?:eh|era|sao|seja) (?:um |uma )?(?:(?:gasto|pagamento|despesa) )?(?:fix[oa]|recorrente|mensal|assinatura|subscricao)|(?:so|apenas|somente) (?:por )?(?:uma vez|desta vez|dessa vez|este mes|esse mes|hoje)|uma (?:so|unica) vez|uma vez so|(?:gasto|pagamento) (?:pontual|unico)|nao (?:se repete|repete|eh todo mes|eh todos os meses)",new A.cw3())
u.$2("(?:(?:em )?cada mes|(?:de )?todos os meses|(?:de )?todo (?:o )?mes|mensal(?:mente)?|mensais|(?:ao|por|a_) mes)(?: ,)?(?: (?:sempre|a partir d[eo]|desde o?))? (?:no |ao |a |em |o )?(?:dia )(\\d{1,2}_?|primeiro|um|ultimo)(?! (?:euros|reais|de(?! cada)))",new A.cw4(t))
u.$2("(?:cobram |pagam |sempre )?(?:(?:sempre )?(?:no |ao |a |em |nos |todo |todos os )?(?:dia |dias )?(\\d{1,2}_?|primeiro|um|ultimo) (?:de cada mes|de todos os meses|de todo mes|do mes)|(?:no |ao |a |em )?(?:dia )(\\d{1,2}_?|primeiro|um|ultimo)(?: ,)? (?:todos os meses|todo (?:o )?mes|cada mes|mensalmente|por mes))",new A.cw5(t))
u.$2("(?:todo (?:o )?|cada |todos os )dias? (\\d{1,2}_?|primeiro|um|ultimo)(?! (?:euros|reais|dias))",new A.cw6(t))
u.$2("(?:no |ao |a )?(?:final|fim|ultimo dia) d[eo] (?:cada )?mes(?: (?:cada mes|todos os meses))?",new A.cw7(t))
u.$2("(?:no |ao |a )?(?:principio|inicio|comeco) d[eo] (?:cada )?mes",new A.cw8(t))
u.$2("(?:de \\d{1,2} em (\\d{1,2})|(?:a )?cada (\\d{1,2})) meses (?:no |ao |a )?dia (\\d{1,2}_?|primeiro|um|ultimo)",new A.cw9(t))
t=new A.cwV(e,v)
x=$.cVA()
u.$2("(?:cada ano|todos os anos|todo (?:o )?ano|anual(?:mente)?|anuais|(?:ao|por) ano)(?: ,)? (?:no |em |a )?(?:dia )?(?:(\\d{1,2}_?|primeiro|um|ultimo) de )?"+x,new A.cwa(t))
u.$2("(?:no |em |a )?(?:dia )?(?:(\\d{1,2}_?|primeiro|um|ultimo) de )?"+x+"(?: ,)? (?:cada ano|todos os anos|todo (?:o )?ano|anual(?:mente)?|anuais|(?:ao|por) ano)",new A.cwb(t))
u.$2("(?:cada|todo|todos os) (?:dias? )?(\\d{1,2}_?|primeiro|um|ultimo) de "+x,new A.cwd(t))
u.$2("(?:de \\d{1,2} em (\\d{1,2}) semanas (?:a_ |na |as_ |as |ao |aos |no |nas |nos )|(?:a )?cada (\\d{1,2}) semanas (?:a_ |na |as_ |as |ao |aos |no |nas |nos )|(?:cada|todas as|toda|por) semanas? (?:a_ |na |as_ |as |ao |aos |no |nas |nos )|semanal(?:mente)? (?:a_ |na |as_ |as |ao |aos |no |nas |nos )|(?:todas as|todos os|toda|todo|cada|as_|aos) )((?:segunda|terca|quarta|quinta|sexta)s?(?:feira)?|sabados?|domingos?)",new A.cwe(v,new A.cwP(e)))
u.$2("(?:de \\d{1,2} em (\\d{1,2})|(?:a )?cada (\\d{1,2})) (dias|semanas|meses|anos)",new A.cwf(v))
C.dJu.aK(0,new A.cwg(u,v))
u.$2("% (?:, )?(?:(?:sempre|desde|a partir) )*(?:no |do |ao |a |em |o )?dia (\\d{1,2}_?|primeiro|um|ultimo)(?! de)",new A.cwh(v,e))
u.$2("%(?: (?:, |e |eh )*%)+",new A.cwi())
w="(a partir (?:d[eo] )?(?:(amanha)|(?:(?:dia )?(\\d{1,2}_?|primeiro|um|ultimo) de |proximo |(?:inicio|principio|comeco) de )?"+x+"(?: (?:de |do )?(20\\d\\d))?|(?:o )?(proximo mes|mes que vem)))"
v=new A.cwI(u,w,e,v)
v.$0()
u.$2(w+"(?: [^ %]+){0,4}? %",new A.cwj())
v.$0()
v=new A.cwr()
u.$2("% (?:, )?(?:vai )?ate (?:ao? |o )?(?:final d[eo] |fim d[eo] )?(?:"+E.c.F(x,"(","(?:")+"(?: (?:de |do )?20\\d\\d)?|20\\d\\d)",new A.cwk(v,e))
u.$2("% (?:, )?(?:durante|por) (?:os proximos )?(\\d{1,2}) (meses|anos|semanas)",new A.cwl(e,v))},
cMz:function cMz(d){this.a=d},
cMZ:function cMZ(){},
cMY:function cMY(d){this.a=d},
cMB:function cMB(){},
cMC:function cMC(d){this.a=d},
cMD:function cMD(d){this.a=d},
cMO:function cMO(d){this.a=d},
cMR:function cMR(d){this.a=d},
cMS:function cMS(d){this.a=d},
cMT:function cMT(){},
cMA:function cMA(d,e,f){this.a=d
this.b=e
this.c=f},
cMU:function cMU(d){this.a=d},
cMV:function cMV(d){this.a=d},
cMW:function cMW(d){this.a=d},
cMX:function cMX(d,e){this.a=d
this.b=e},
cME:function cME(d,e){this.a=d
this.b=e},
cMF:function cMF(d){this.a=d},
cMG:function cMG(d,e){this.a=d
this.b=e},
cMH:function cMH(d){this.a=d},
cMI:function cMI(d){this.a=d},
cMJ:function cMJ(d,e,f){this.a=d
this.b=e
this.c=f},
cMK:function cMK(){},
cML:function cML(d,e,f){this.a=d
this.b=e
this.c=f},
cMM:function cMM(d,e,f){this.a=d
this.b=e
this.c=f},
cMN:function cMN(d){this.a=d},
cMP:function cMP(d,e,f){this.a=d
this.b=e
this.c=f},
cMQ:function cMQ(d,e,f){this.a=d
this.b=e
this.c=f},
cwF:function cwF(d){this.a=d},
cwA:function cwA(d){this.a=d},
cww:function cww(d,e){this.a=d
this.b=e},
cw3:function cw3(){},
cw4:function cw4(d){this.a=d},
cw5:function cw5(d){this.a=d},
cw6:function cw6(d){this.a=d},
cw7:function cw7(d){this.a=d},
cw8:function cw8(d){this.a=d},
cw9:function cw9(d){this.a=d},
cwV:function cwV(d,e){this.a=d
this.b=e},
cwa:function cwa(d){this.a=d},
cwb:function cwb(d){this.a=d},
cwd:function cwd(d){this.a=d},
cwP:function cwP(d){this.a=d},
cwe:function cwe(d,e){this.a=d
this.b=e},
cwf:function cwf(d){this.a=d},
cwg:function cwg(d,e){this.a=d
this.b=e},
cuO:function cuO(d,e){this.a=d
this.b=e},
cwh:function cwh(d,e){this.a=d
this.b=e},
cwi:function cwi(){},
cuM:function cuM(){},
cuN:function cuN(){},
cwI:function cwI(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cwJ:function cwJ(d,e){this.a=d
this.b=e},
cwj:function cwj(){},
cwr:function cwr(){},
cwk:function cwk(d,e){this.a=d
this.b=e},
cwl:function cwl(d,e){this.a=d
this.b=e},
e5w(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0=D.dK("e depois tambem alem mas"),c1=D.dK("em no na nos nas num numa de do da dos das dum duma para pra pro por pelo pela com a_ ao aos desde sem"),c2=D.dK("por a eh era eram foi foram custou custaram custa custam custava deu ficou ficaram saiu sairam de total vale valem total: uns umas quase so sobre pago paguei gasto gastei"),c3=D.dK("o a os as um uma uns umas meu minha meus minhas"),c4=D.dK("gastei paguei comprei fui fomos depois outro outra"),c5=B.b("(?:ate|termina|acaba|vai ate)(?: .*)?$",!0,!1,!1),c6=$.dZb(),c7=B.x($.dZ9(),y.a)
E.b.C(c7,$.dZg())
c7.push(new B.d(B.b("^\\W*(?:(?:olha|n\xe3o|espera|afinal|ah)[\\s,]+)*(s\xe3o|foram|eram)\\s+((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?[\\s,]+(?:e\\s+)?n\xe3o\\s+((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?\\W*$",!1,!1,!1),new A.bcX()))
c7.push(new B.d(B.b("(?:(?<![a-z\xe0-\xf6\xf8-\xff])(?:e\\s+)?(?:[oa]\\s+)?(?:minha\\s+|meu\\s+)?[a-z\xe0-\xf6\xf8-\xff]+\\s+)?(?<![a-z\xe0-\xf6\xf8-\xff])(?:(?:devolve|paga|d[\xe1a]|deve|vai\\s+(?:pagar|dar|devolver))m?[-\\s]me|me\\s+(?:devolve|paga|d[\xe1a]|deve|vai\\s+(?:pagar|dar|devolver))m?)\\s+(?:a\\s+)?metade(?![a-z\xe0-\xf6\xf8-\xff])(?!.*\\d)",!1,!1,!1),new A.bcY()))
c7.push(new B.d(B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(?:mudei|troquei)\\s+o\\s+\xf3leo(?![a-z\xe0-\xf6\xf8-\xff])",!1,!1,!1),new A.bcZ()))
c7.push(new B.d(B.b("^\\W*(?:(?:o|a|no|na)\\s+)?(?:tal\xe3o|recibo|fatura|conta|nota|cupom|comanda)\\s+(?:diz|dizia|marca|marcava|mostra|deu)\\s+(?=\\d)",!1,!1,!1),new A.bd9()))
c7.push(new B.d(B.b("^\\W*(?:e\\s+|mas\\s+)*(?:((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?\\s+eram|(?:tira|desconta)\\s+((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?\\s+que\\s+(?:foi|foram|era|eram))\\s+(?:de\\s+|do\\s+|da\\s+)?([a-z\xe0-\xf6\xf8-\xff]{3,})\\W*$",!1,!1,!1),new A.bdk()))
c7.push(new B.d(B.b("(?<![a-z\xe0-\xf6\xf8-\xff]\\s*)(?:a\\s+)?\xe1gua\\s+(?=(?:[3-9]\\d|\\d{3})(?:[.,]\\d\\d)?(?!\\d|[.,]\\d))",!1,!1,!1),new A.bdv()))
c7.push(new B.d(B.b("(?<![a-z\xe0-\xf6\xf8-\xff])((?:ontem|anteontem|hoje|n[oa]\\s+(?:segunda|ter\xe7a|quarta|quinta|sexta|s\xe1bado|domingo)))\\s+mais\\s+(?=\\d[\\d.,]*(?:\\s*\u20ac|\\s+(?:euros?|reais))?\\W*$)",!1,!1,!1),new A.bdG()))
c7.push(new B.d(B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(?:mais\\s+)?outr[oa]s?\\s+(?:de\\s+)?(?=\\d)",!1,!1,!1),new A.bdK()))
c7.push(new B.d(B.b("^\\W*(?:e\\s+)?igual\\s+(?=(?:ontem|anteontem|hoje|n[oa])(?![a-z\xe0-\xf6\xf8-\xff]))",!1,!1,!1),new A.bdL()))
c7.push(new B.d(B.b("^\\W*(?:(?:mas|afinal|j\xe1)\\s+)*(?:devolvi(?:\\s+(?:tudo|isso|isto)|-[oa]s?)|[oa]s?\\s+devolvi)\\W*$",!1,!1,!1),new A.bdM()))
c7.push(new B.d(B.b("^\\W*(?:afinal\\s+)?([oa]\\s+[a-z\xe0-\xf6\xf8-\xff&]+)\\s+n\xe3o\\s+(?:conta|contou|vale|interessa)\\W*$",!1,!1,!1),new A.bdN()))
c7.push(new B.d(B.b("^\\W*(?:s\xf3|apenas|somente)\\s+(?=[oa]\\s+[a-z\xe0-\xf6\xf8-\xff&]+\\s+(?:foi|\xe9|era|paguei|em|com|no|na|ontem|hoje)(?![a-z\xe0-\xf6\xf8-\xff]))",!1,!1,!1),new A.bd_()))
c7.push(new B.d(B.b("^\\W*(?:e\\s+)?(?:acrescenta|adiciona|soma|junta|bota|p\xf5e|coloca)\\s+(?:mais\\s+)?((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?\\s+(?:a mais\\s+)?(?:\xe0|ao|na|no)\\s+([a-z\xe0-\xf6\xf8-\xff&]+)\\W*$",!1,!1,!1),new A.bd0()))
c7.push(new B.d(B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(?:cobram?|debitam?|descontam?|vence|cai|sai)(?:-me|-se)?\\s+(?:sempre\\s+)?(?:(?:no|ao|a|todo)\\s+)?dia\\s+(?=\\d)",!1,!1,!1),new A.bd1()))
c7.push(new B.d(B.b("^\\W*e\\s+volta\\W*$",!1,!1,!1),new A.bd2()))
c7.push(new B.d(B.b("[\\s,]*(?<![a-z\xe0-\xf6\xf8-\xff])(?:de\\s+)?ida\\s+e\\s+volta(?![a-z\xe0-\xf6\xf8-\xff])",!1,!1,!1),new A.bd3()))
c7.push(new B.d(B.b("(?<=\\d(?:\\s*\u20ac|\\s+(?:euros?|reais))?)[\\s,]+(?:(?:parcelad|dividid|pag)[oa]s?\\s+)?em\\s+(?:\\d{1,2}|duas|tr\xeas|quatro|cinco|seis|dez|doze)\\s*(?:x|vezes|parcelas|presta\xe7\xf5es)(?![a-z\xe0-\xf6\xf8-\xff])(?:\\s+de\\s+((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?)?(?:\\s+sem\\s+juros)?",!1,!1,!1),new A.bd4()))
c7.push(new B.d(B.b("[\\s,]*(?<![a-z\xe0-\xf6\xf8-\xff])(?:\xe9ramos|somos)\\s+(?:\\d{1,2}|dois|duas|tr\xeas|quatro|cinco|seis|sete|oito|nove|dez)(?=\\W*$|,(?!\\s*(?:por|ent\xe3o|logo))|[\\s,]+(?:\\d|a\\s+meias|(?:a\\s+)?(?:minha|metade)))",!1,!1,!1),new A.bd5()))
c7.push(new B.d(B.b("^\\W*(?:afinal\\s+)?(?:eu\\s+)?n\xe3o\\s+(?:comprei|gastei|paguei|levei)(?:\\s+(?:nada|isso))?\\W*$",!1,!1,!1),new A.bd6()))
c7.push(new B.d(B.b("^\\W*(?:afinal\\s+)?devolvi\\s+([oa]\\s+[a-z\xe0-\xf6\xf8-\xff&]+)\\W*$",!1,!1,!1),new A.bd7()))
c7.push(new B.d(B.b("^\\W*(?:o\\s+|a\\s+)?(?:conta|valor|pre\xe7o|total|n\xfamero)\\s+cert[oa]\\s+(?:\xe9|era|foi|s\xe3o)\\s+(?=\\d)",!1,!1,!1),new A.bd8()))
c7.push(new B.d(B.b("^\\W*(?:(?:agora|j\xe1|entretanto)\\s+)?(?:custa|passou\\s+(?:a\\s+custar|a\\s+ser|para)|(?:subiu|sobe|aumentou|aumenta|baixou|baixa|desceu|desce)\\s+para)\\s+(?=\\d)",!1,!1,!1),new A.bda()))
c7.push(new B.d(B.b("^\\W*(?:opa|ops|ai|ui|ups|epa)[\\s,]+(?=\\d[\\d.,]*(?:\\s*\u20ac|\\s+(?:euros?|reais))?\\W*$)",!1,!1,!1),new A.bdb()))
c7.push(new B.d(B.b("^\\W*(?:foi\\s+|era\\s+)?(?:a\\s+dobrar|em\\s+dobro|o\\s+dobro)\\W*$",!1,!1,!1),new A.bdc()))
c7.push(new B.d(B.b("((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?\\s+cada(?:\\s+uma?)?[\\s,]+(?:e\\s+)?(?:eram|s\xe3o|foram|comprei|compr\xe1mos|compramos)\\s+(\\d{1,2}|dois|duas|tr\xeas|quatro|cinco|seis)\\W*$",!1,!1,!1),new A.bdd()))
c7.push(new B.d(B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(?:mais\\s+uma|outra)\\s+coisa(?=\\W*$|[\\s,:]+[a-z\xe0-\xf6\xf8-\xff])",!1,!1,!1),new A.bde()))
c7.push(new B.d(B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(?:eram|s\xe3o|foram)\\s+(?:\\d|dois|duas|tr\xeas|quatro|cinco|seis)\\s+(?!euros|reais|c\xeantimos|centavos)[a-z\xe0-\xf6\xf8-\xff]{3,}s[\\s,]+(?:por\\s+)?(?=\\d[\\d.,]*(?:\\s*\u20ac|\\s+(?:euros?|reais))?(?:\\s+(?:no\\s+total|ao\\s+todo))?\\W*$)",!1,!1,!1),new A.bdf()))
c7.push(new B.d(B.b("^\\W*([oa]\\s+[a-z\xe0-\xf6\xf8-\xff&]+)\\s+(?:foi\\s+[oa]\\s+[a-z\xe0-\xf6\xf8-\xff]+\\s+que\\s+pagou|(?:quem\\s+)?pagou\\s+(?:foi\\s+)?(?:[oa]\\s+)?(?:minha\\s+|meu\\s+)?(?!eu(?![a-z\xe0-\xf6\xf8-\xff]))[a-z\xe0-\xf6\xf8-\xff]+)\\W*$",!1,!1,!1),new A.bdg()))
c7.push(new B.d(B.b("([a-z\xe0-\xf6\xf8-\xff]{3,})\\s+(?:pro|pra\\s+[oa]|para\\s+[oa])\\s+(?:churrasco|almo\xe7o|jantar|lanche|festa|piquenique)(?![a-z\xe0-\xf6\xf8-\xff])",!1,!1,!1),new A.bdh()))
c7.push(new B.d(B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(foi|era)\\s+meia[\\s-]entrada(?![a-z\xe0-\xf6\xf8-\xff])[\\s,]*",!1,!1,!1),new A.bdi()))
c7.push(new B.d(B.b("^\\W*n\xe3o\\s+(?=[oa]\\s+[a-z\xe0-\xf6\xf8-\xff&]+\\W*$)",!1,!1,!1),new A.bdj()))
c7.push(new B.d(B.b("^\\W*([^,]{1,30}?)[\\s,]+(na\\s+(?:verdade|realidade|real))\\W*$",!1,!1,!1),new A.bdl()))
c7.push(new B.d(B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(?:troca|troque|muda|corrige)\\s+(?:o\\s+|a\\s+)?([a-z\xe0-\xf6\xf8-\xff&]+)\\s+(?:por|para|pra)\\s+(?:o\\s+|a\\s+)?([a-z\xe0-\xf6\xf8-\xff&_]+)\\W*$",!1,!1,!1),new A.bdm()))
c7.push(new B.d(B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(?:a\\s+)?minha\\s+parte(?:\\s+(?:foi|foram|\xe9))?[\\s,:]+(?=\\d)",!1,!1,!1),new A.bdn()))
c7.push(new B.d(B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(?:desses|destes|dos)\\s+((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?[\\s,]+(?=\\d)",!1,!1,!1),new A.bdo()))
c7.push(new B.d(B.b("^\\W*(?:apaga|esquece|tira)\\s+(?:[oa]\\s+)?([a-z\xe0-\xf6\xf8-\xff&]+)[\\s,]+(?:foi|era)\\s+(?:n[oa]\\s+|[oa]\\s+)?([a-z\xe0-\xf6\xf8-\xff&]+)\\W*$",!1,!1,!1),new A.bdp()))
c7.push(new B.d(B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(?:\xe9|era|foi)\\s+uma\\s+receita\\W*$",!1,!1,!1),new A.bdq()))
c7.push(new B.d(B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(?:na|\xe0)\\s+volta\\s+mais\\s+(?=\\S+\\W*$)",!1,!1,!1),new A.bdr()))
c7.push(new B.d(B.b("^(?:n\xe3o\\s+)?(?:[oa]\\s+)?([a-z\xe0-\xf6\xf8-\xff&]+)[\\s,]+n\xe3o[\\s,]+(?:isso\\s+|essa\\s+|esse\\s+)?(?:foi\\s+.+\\s+(?:que\\s+)?pagou|quem\\s+pagou\\s+foi.*|pagou\\s+(?!eu)[^\\d]+)$",!1,!1,!1),new A.bds()))
c7.push(new B.d(B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(?:\xe9ramos|eramos|somos)\\s+[a-z\xe0-\xf6\xf8-\xff\\d]+[\\s,]+(?:por\\s+isso|ent\xe3o|logo)\\s+(?=\\d)",!1,!1,!1),new A.bdt()))
c7.push(new B.d(B.b("^\\W*(?:isso\\s+|p\xf5e[a-z\xe0-\xf6\xf8-\xff-]*\\s+)?(?:em|na|no)\\s+[a-z\xe0-\xf6\xf8-\xff]+[\\s,]+n\xe3o[\\s,]+(?:mas\\s+sim\\s+|sim\\s+)?(?=(?:em|na|no)\\s+[a-z\xe0-\xf6\xf8-\xff]+\\W*$)",!1,!1,!1),new A.bdu()))
c7.push(new B.d(B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(?:apaga|tira|elimina|remove|exclui)\\s+[oa]s?\\s+[a-z\xe0-\xf6\xf8-\xff&]+(?=\\s+(?!(?:e|de|do|da|no|na|em|por|que|com|ao|mais|menos|foi)(?![a-z\xe0-\xf6\xf8-\xff]))[a-z\xe0-\xf6\xf8-\xff]{3,}\\s+\\d)",!1,!1,!1),new A.bdw()))
c7.push(new B.d(B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(?:p\xf5e|coloca|bota|regista|registra|aponta|anota)(?:-[oa])?\\s+(?:isso\\s+)?(?:2|duas)\\s+vezes(?![a-z\xe0-\xf6\xf8-\xff])",!1,!1,!1),new A.bdx()))
c7.push(new B.d(B.b("(?:[oa]\\s+)?[a-z\xe0-\xf6\xf8-\xff]+\\s+(?:(?:deve|devolve|paga|d\xe1)-me|me\\s+(?:deve|devolve|paga|d\xe1))\\s+((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?\\s+(?:disso|da\xed|desses|dessa)(?![a-z\xe0-\xf6\xf8-\xff])",!1,!1,!1),new A.bdy()))
c7.push(new B.d(B.b("((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?\\s+ou\\s+((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?((?:\\s+[a-z\xe0-\xf6\xf8-\xff&]+){0,4}?)[\\s,]+(?:p\xf5e|coloca|bota|digamos|melhor|vamos\\s+(?:p\xf4r|colocar|dizer))\\s+((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?",!1,!1,!1),new A.bdz()))
c7.push(new B.d(B.b("(?<![a-z\xe0-\xf6\xf8-\xff])entre\\s+((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?\\s+e\\s+((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?[\\s,]+(?:p\xf5e|coloca|bota|digamos|vamos\\s+(?:p\xf4r|colocar|dizer))\\s+((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?",!1,!1,!1),new A.bdA()))
c7.push(new B.d(B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(?:antes|(?:que\\s+)?custavam?|era|eram)\\s+((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?[\\s,]+(?:mas\\s+|e\\s+)?(?:agora|por|paguei|saiu\\s+por|sa\xedram\\s+por|ficou\\s+(?:em|por)|ficaram\\s+(?:em|por)|custou(?:-me)?)\\s+(?:s\xf3\\s+)?((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?",!1,!1,!1),new A.bdB()))
c7.push(new B.d(B.b("([^\\s,.])\\s+((?:dividimos|rachamos)(?:\\s+(?:a\\s+conta|tudo))?)[\\s.!]*$",!1,!1,!1),new A.bdC()))
c7.push(new B.d(B.b("((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?\\s+(?:por|em)\\s+(?:\\d|dois|duas|tr\xeas|quatro|cinco|seis)\\s+(?=(?!euros|reais|c\xeantimos|centavos)[a-z\xe0-\xf6\xf8-\xff]{3,}s(?![a-z\xe0-\xf6\xf8-\xff]))(?!.*\\d)",!1,!1,!1),new A.bdD()))
c7.push(new B.d(B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(?:em\\s+vez\\s+de|em\\s+lugar\\s+de|ao\\s+inv\xe9s\\s+de)\\s+((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?[\\s,]+(?:s\xe3o|foram|eram|\xe9|foi|paguei|gastei|p\xf5e|coloca)\\s+(?:s\xf3\\s+)?((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?",!1,!1,!1),new A.bdE()))
c7.push(new B.d(B.b("(?<![a-z\xe0-\xf6\xf8-\xff])n\xe3o\\s+(?:apag|tir|mud|elimin)[a-z\xe0-\xf6\xf8-\xff]+\\s+nada(?![a-z\xe0-\xf6\xf8-\xff])",!1,!1,!1),new A.bdF()))
c7.push(new B.d(B.b("[\\s,]*(?<![a-z\xe0-\xf6\xf8-\xff])(?:com|e|tive|teve|tinha|levei|menos)\\s+(?:um\\s+)?(?:((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?\\s+de\\s+desconto|desconto\\s+de\\s+((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?!\\d*\\s*(?:%|por\\s*cento)))",!1,!1,!1),new A.bdH()))
c7.push(new B.d(B.b("(?<![a-z\xe0-\xf6\xf8-\xff])de\\s+((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?\\s+(?:por|para)\\s+((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?=\\s+em\\s+promo\xe7\xe3o|\\W*$)",!1,!1,!1),new A.bdI()))
c7.push(new B.d(B.b("^((?:.*?\\s)?(?:no|na|ao|em)\\s+|\\W*)([a-z\xe0-\xf6\xf8-\xff&]+)\\s+e\\s+(?:no\\s+|na\\s+|em\\s+)?([a-z\xe0-\xf6\xf8-\xff&]+)[\\s,]+(?:foram\\s+|por\\s+|gastei\\s+|paguei\\s+)?((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?\\s+e\\s+((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?\\W*$",!1,!1,!1),new A.bdJ()))
x=B.b("[\\s,.]*(?<![a-z\xe0-\xf6\xf8-\xff])(?:(?:e\\s+)?(?:com|adiciona|acrescenta|p\xf5e|coloca|bota)\\s+(?:uma\\s+|a\\s+|como\\s+)?)?(?:nota|anota\xe7\xe3o|coment\xe1rio|observa\xe7\xe3o)(?:\\s*:|\\s+(?:que\\s+(?:diga|diz)|a\\s+dizer|dizendo|de|com))?\\s+(?!fiscal)(.+)$",!1,!1,!1)
w=B.b("(?<![a-z\xe0-\xf6\xf8-\xff])notas?(?![a-z\xe0-\xf6\xf8-\xff])(?!\\s+fisca)",!1,!1,!1)
v=B.b("(?<=\\d(?:\\s*\u20ac|\\s+(?:euros?|reais))?)[\\s,.]+(?:(?:e|mas|ah|ai|opa)\\s+)*(?=(?:enganei-me|me\\s+enganei|errei|corrijo|corre\xe7\xe3o|corrigindo)[\\s,]+(?:eram?|s\xe3o|foram|\xe9)?\\s*\\d)",!1,!1,!1)
u=B.b("(?:^|[\\s,.]+)(?:e\\s+|ou\\s+seja\\s+)?(?:(?:no\\s+|ao\\s+)?total|(?:isso\\s+)?(?:soma|d\xe1|deu|faz|s\xe3o)|tudo\\s+junto|ao\\s+todo)(?:\\s+(?:no\\s+total|ao\\s+todo|s\xe3o|d\xe1|deu|\xe9|de|foi|foram|um\\s+total\\s+de))*[\\s,:]+((?:R?\\$|\u20ac)?\\d[\\d.,]*)(?:\\s*\u20ac|\\s+(?:euros?|reais))?(?:\\s+(?:no\\s+total|tudo|ao\\s+todo|no\\s+todo))?\\W*$",!1,!1,!1)
t=B.b("(?<![^ ])(?:(?:a |em |por )?\\$?\\d+ (?:coisas|coisinhas|minutos?|horas?|quilometros?|km|quilos?|kilos?|kg|gramas?|g|litros?|l|ml|noites?|graus|centimetros?|cm|metros|gb|gigas|calorias|passos|pontos|paragens|estacoes|andares)(?: de(?: la| el)?)?|\\$?\\d+ (?:percent|por cento)(?: (?:de )?(?:desconto|gorjeta))?|(?<!entre )(?:somos |eramos |com |para )?\\d{1,2} (?:pessoas|amigos|amigas|adultos|colegas|convidados|criancas(?= .*\\d)))(?![^ ])",!0,!1,!1)
s=y.X
r=B.c([B.b("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){0,4}?)(?:(?:a|por|de|,) )?(\\$?\\d+) (?:cada (?:um|uma)|a unidade|por unidade|por pessoa|por cabeca|cada(?! (?:mes|semana|ano|dia|trimestre|semestre|quinzena|\\d))))(?![^ ])",!0,!1,!1),B.b("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){1,3}?)a (\\$?\\d+))(?![^ ])",!0,!1,!1),B.b("(?<![^ ])(?:(\\d{1,2}) (?:x|vezes) (?:de )(\\$?\\d+))(?![^ ])",!0,!1,!1),B.b("(?<![^ ])(?:(\\d{1,2}) (?:x|vezes) (\\$\\d+)(?! (?:em|de|por|no|na)))(?![^ ])",!0,!1,!1)],s)
q=B.b("(?<![^ ])(?:(?:linha|numero|porta|cais|iphone|ipad|ps|playstation|play|galaxy|pixel|sala|rota|autocarro|onibus|terminal|voo|episodio|temporada|parte|volume|capitulo|versao|windows|estrada|saida|corredor|bomba|tamanho|nivel|formula|andar|lote|caixa) (\\d{1,4}))(?![^ ])",!0,!1,!1)
p=B.b("^(?:para|pra)$",!0,!1,!1)
o=B.c([B.b("(?<![^ ])(?:(?:(?:e )?(?:(?:(?:(?:me )?(?:podes|pode|podias|poderia)|quero|queria|gostava de|gostaria de|preciso(?: de)?|por favor|e|tambem|depois|agora|vamos) )*(?:cria(?:r|_o)?|crie|faz|faca|fazer|adiciona(?:r)?|adicione|acrescenta(?:r)?|abre|abrir|abra|poe|coloca|nova|quero|preciso de)|em|na|numa|num|a|com|como|dentro de|(?:poe|mete|coloca|bota|aponta)(?:_o| isso| isto)? (?:em|na|numa)) )*(?:(?:uma|a|outra|minha) )?(?:nova categoria|categoria (?:nova|propria|a parte|separada|diferente))(?: (?:para (?:isso|isto))(?= |$))?(?: (?:chamada|chamado|que se chame|que se chama|com o nome|com nome|de nome|para|de|:|,|e chama_o|se chama|que seja))*(?: ((?!(?:para|pra|e|com|depois|a|em|no|na|poe|poe_o|coloca|coloca_o|bota|mete|mete_o|isso|isto|esse|essa|por|favor|tambem|ou|eh|porque|se|que|podes|pode|posso|eu|foi|era|de|outra|vez|mal|bem|certa|errada|obrigado|obrigada|melhor|nao|ja|ai|ali|agora|hoje|ontem|nova|uma|tudo|todos|todas|as|os|dois|\\^|@) )(?!(?:para|pra|e|com|depois|a|em|no|na|poe|poe_o|coloca|coloca_o|bota|mete|mete_o|isso|isto|esse|essa|por|favor|tambem|ou|eh|porque|se|que|podes|pode|posso|eu|foi|era|de|outra|vez|mal|bem|certa|errada|obrigado|obrigada|melhor|nao|ja|ai|ali|agora|hoje|ontem|nova|uma|tudo|todos|todas|as|os|dois|\\^|@)$)[a-z][^ ]*(?: (?:(?:e|de|do|da|dos|das|&) )?(?!(?:para|pra|e|com|depois|a|em|no|na|poe|poe_o|coloca|coloca_o|bota|mete|mete_o|isso|isto|esse|essa|por|favor|tambem|ou|eh|porque|se|que|podes|pode|posso|eu|foi|era|de|outra|vez|mal|bem|certa|errada|obrigado|obrigada|melhor|nao|ja|ai|ali|agora|hoje|ontem|nova|uma|tudo|todos|todas|as|os|dois|\\^|@) )(?!(?:para|pra|e|com|depois|a|em|no|na|poe|poe_o|coloca|coloca_o|bota|mete|mete_o|isso|isto|esse|essa|por|favor|tambem|ou|eh|porque|se|que|podes|pode|posso|eu|foi|era|de|outra|vez|mal|bem|certa|errada|obrigado|obrigada|melhor|nao|ja|ai|ali|agora|hoje|ontem|nova|uma|tudo|todos|todas|as|os|dois|\\^|@)$)[a-z][^ ]*(?= [,.]| $|$| (?:para|pra|e|com|depois|a|em|no|na|poe|poe_o|coloca|coloca_o|bota|mete|mete_o|isso|isto|esse|essa|por|favor|tambem|ou|eh|porque|se|que|podes|pode|posso|eu|foi|era|de|outra|vez|mal|bem|certa|errada|obrigado|obrigada|melhor|nao|ja|ai|ali|agora|hoje|ontem|nova|uma|tudo|todos|todas|as|os|dois|\\^|@) )){0,2}))?)(?![^ ])",!0,!1,!1),B.b("(?<![^ ])(?:(?:e )?(?:(?:(?:me )?(?:podes|pode|podias|poderia)|quero|queria|gostava de|gostaria de|preciso(?: de)?|por favor|e|tambem|depois|agora|vamos) )*(?:cria(?:r|_o)?|crie|faz|faca|fazer|adiciona(?:r)?|adicione|acrescenta(?:r)?|abre|abrir|abra|poe|coloca|nova|quero|preciso de) (?:(?:uma|a|outra|minha) )?categoria(?: (?:chamada|chamado|que se chame|que se chama|com o nome|com nome|de nome|para|de|:|,|e chama_o|se chama|que seja))*(?: ((?!(?:para|pra|e|com|depois|a|em|no|na|poe|poe_o|coloca|coloca_o|bota|mete|mete_o|isso|isto|esse|essa|por|favor|tambem|ou|eh|porque|se|que|podes|pode|posso|eu|foi|era|de|outra|vez|mal|bem|certa|errada|obrigado|obrigada|melhor|nao|ja|ai|ali|agora|hoje|ontem|nova|uma|tudo|todos|todas|as|os|dois|\\^|@) )(?!(?:para|pra|e|com|depois|a|em|no|na|poe|poe_o|coloca|coloca_o|bota|mete|mete_o|isso|isto|esse|essa|por|favor|tambem|ou|eh|porque|se|que|podes|pode|posso|eu|foi|era|de|outra|vez|mal|bem|certa|errada|obrigado|obrigada|melhor|nao|ja|ai|ali|agora|hoje|ontem|nova|uma|tudo|todos|todas|as|os|dois|\\^|@)$)[a-z][^ ]*(?: (?:(?:e|de|do|da|dos|das|&) )?(?!(?:para|pra|e|com|depois|a|em|no|na|poe|poe_o|coloca|coloca_o|bota|mete|mete_o|isso|isto|esse|essa|por|favor|tambem|ou|eh|porque|se|que|podes|pode|posso|eu|foi|era|de|outra|vez|mal|bem|certa|errada|obrigado|obrigada|melhor|nao|ja|ai|ali|agora|hoje|ontem|nova|uma|tudo|todos|todas|as|os|dois|\\^|@) )(?!(?:para|pra|e|com|depois|a|em|no|na|poe|poe_o|coloca|coloca_o|bota|mete|mete_o|isso|isto|esse|essa|por|favor|tambem|ou|eh|porque|se|que|podes|pode|posso|eu|foi|era|de|outra|vez|mal|bem|certa|errada|obrigado|obrigada|melhor|nao|ja|ai|ali|agora|hoje|ontem|nova|uma|tudo|todos|todas|as|os|dois|\\^|@)$)[a-z][^ ]*(?= [,.]| $|$| (?:para|pra|e|com|depois|a|em|no|na|poe|poe_o|coloca|coloca_o|bota|mete|mete_o|isso|isto|esse|essa|por|favor|tambem|ou|eh|porque|se|que|podes|pode|posso|eu|foi|era|de|outra|vez|mal|bem|certa|errada|obrigado|obrigada|melhor|nao|ja|ai|ali|agora|hoje|ontem|nova|uma|tudo|todos|todas|as|os|dois|\\^|@) )){0,2}))?)(?![^ ])",!0,!1,!1),B.b("(?<![^ ])(?:(?:em |numa |a |com |como )?(?:uma )?categoria (?:chamada|que se chame) ((?!(?:para|pra|e|com|depois|a|em|no|na|poe|poe_o|coloca|coloca_o|bota|mete|mete_o|isso|isto|esse|essa|por|favor|tambem|ou|eh|porque|se|que|podes|pode|posso|eu|foi|era|de|outra|vez|mal|bem|certa|errada|obrigado|obrigada|melhor|nao|ja|ai|ali|agora|hoje|ontem|nova|uma|tudo|todos|todas|as|os|dois|\\^|@) )(?!(?:para|pra|e|com|depois|a|em|no|na|poe|poe_o|coloca|coloca_o|bota|mete|mete_o|isso|isto|esse|essa|por|favor|tambem|ou|eh|porque|se|que|podes|pode|posso|eu|foi|era|de|outra|vez|mal|bem|certa|errada|obrigado|obrigada|melhor|nao|ja|ai|ali|agora|hoje|ontem|nova|uma|tudo|todos|todas|as|os|dois|\\^|@)$)[a-z][^ ]*(?: (?:(?:e|de|do|da|dos|das|&) )?(?!(?:para|pra|e|com|depois|a|em|no|na|poe|poe_o|coloca|coloca_o|bota|mete|mete_o|isso|isto|esse|essa|por|favor|tambem|ou|eh|porque|se|que|podes|pode|posso|eu|foi|era|de|outra|vez|mal|bem|certa|errada|obrigado|obrigada|melhor|nao|ja|ai|ali|agora|hoje|ontem|nova|uma|tudo|todos|todas|as|os|dois|\\^|@) )(?!(?:para|pra|e|com|depois|a|em|no|na|poe|poe_o|coloca|coloca_o|bota|mete|mete_o|isso|isto|esse|essa|por|favor|tambem|ou|eh|porque|se|que|podes|pode|posso|eu|foi|era|de|outra|vez|mal|bem|certa|errada|obrigado|obrigada|melhor|nao|ja|ai|ali|agora|hoje|ontem|nova|uma|tudo|todos|todas|as|os|dois|\\^|@)$)[a-z][^ ]*(?= [,.]| $|$| (?:para|pra|e|com|depois|a|em|no|na|poe|poe_o|coloca|coloca_o|bota|mete|mete_o|isso|isto|esse|essa|por|favor|tambem|ou|eh|porque|se|que|podes|pode|posso|eu|foi|era|de|outra|vez|mal|bem|certa|errada|obrigado|obrigada|melhor|nao|ja|ai|ali|agora|hoje|ontem|nova|uma|tudo|todos|todas|as|os|dois|\\^|@) )){0,2}))(?![^ ])",!0,!1,!1)],s)
s=B.c([B.b("(?<![^ ])(?:(?:(?:poe|mete|coloca|bota|aponta|muda|passa|anota)(?:_o)?(?: isso| isto| tudo| me)? )?(?:(?:em|na|a|a_|como|para|pra|da|de) )?(?:a )?categoria (?:eh |seria |devia ser |a |de |, )?((?!(?:para|pra|e|com|depois|a|em|no|na|poe|poe_o|coloca|coloca_o|bota|mete|mete_o|isso|isto|esse|essa|por|favor|tambem|ou|eh|porque|se|que|podes|pode|posso|eu|foi|era|de|outra|vez|mal|bem|certa|errada|obrigado|obrigada|melhor|nao|ja|ai|ali|agora|hoje|ontem|nova|uma|tudo|todos|todas|as|os|dois|\\^|@) )(?!(?:para|pra|e|com|depois|a|em|no|na|poe|poe_o|coloca|coloca_o|bota|mete|mete_o|isso|isto|esse|essa|por|favor|tambem|ou|eh|porque|se|que|podes|pode|posso|eu|foi|era|de|outra|vez|mal|bem|certa|errada|obrigado|obrigada|melhor|nao|ja|ai|ali|agora|hoje|ontem|nova|uma|tudo|todos|todas|as|os|dois|\\^|@)$)[a-z][^ ]*(?: (?:(?:e|de|do|da|dos|das|&) )?(?!(?:para|pra|e|com|depois|a|em|no|na|poe|poe_o|coloca|coloca_o|bota|mete|mete_o|isso|isto|esse|essa|por|favor|tambem|ou|eh|porque|se|que|podes|pode|posso|eu|foi|era|de|outra|vez|mal|bem|certa|errada|obrigado|obrigada|melhor|nao|ja|ai|ali|agora|hoje|ontem|nova|uma|tudo|todos|todas|as|os|dois|\\^|@) )(?!(?:para|pra|e|com|depois|a|em|no|na|poe|poe_o|coloca|coloca_o|bota|mete|mete_o|isso|isto|esse|essa|por|favor|tambem|ou|eh|porque|se|que|podes|pode|posso|eu|foi|era|de|outra|vez|mal|bem|certa|errada|obrigado|obrigada|melhor|nao|ja|ai|ali|agora|hoje|ontem|nova|uma|tudo|todos|todas|as|os|dois|\\^|@)$)[a-z][^ ]*(?= [,.]| $|$| (?:para|pra|e|com|depois|a|em|no|na|poe|poe_o|coloca|coloca_o|bota|mete|mete_o|isso|isto|esse|essa|por|favor|tambem|ou|eh|porque|se|que|podes|pode|posso|eu|foi|era|de|outra|vez|mal|bem|certa|errada|obrigado|obrigada|melhor|nao|ja|ai|ali|agora|hoje|ontem|nova|uma|tudo|todos|todas|as|os|dois|\\^|@) )){0,2}))(?![^ ])",!0,!1,!1)],s)
n=B.b("(?:para (?:isso|isto|esse|essa)|e (?:poe|coloca|mete)(?:_o)?(?: isso| isto)? (?:la|ai|nela)|por favor)(?= |$)",!0,!1,!1)
m=B.b("(?: |^)(?:e|tambem|depois|[.,]) ?>|>(?:e |tambem |quero |podes |pode |cria|crie|faz|por favor |nova |uma )",!0,!1,!1)
l=B.b("(?<![^ ])(?:(?:(?:, |\\. |ai |ah |opa |ups |mas |espera |bom |bem |oh )*)(?:nao(?! (?:sei|me lembro|lembro|estou|esta_|tenho|ha|tinha|eh (?:fix[oa]|recorrente|mensal|muito|caro|barato)|foi (?:muito|nada|caro|barato|mau)|passa|passou|importa|conta|quero|faz mal|preciso|a|o|as|os|lhe))|desculpa|desculpe|perdao|digo|quer dizer|quero dizer|queria dizer|quis dizer|ou melhor|melhor dizendo|alias|me enganei|enganei me|enganei|engano(?: meu)?|me confundi|confundi me|errei|erro|corrijo|corrigindo|correcao|retifico|minto|mentira|(?:esta_|esta|estava|foi) (?:mal|errado|errada)|eh incorreto|nao esta_ (?:certo|correto)|que nada)(?: (?:nao|desculpa|desculpe|perdao|digo|quero dizer|quer dizer|espera|, |que(?= (?:eram?|foram|sao|foi))|isso nao|eh mentira))*)(?![^ ])",!0,!1,!1)
k=B.b("(?<![^ ])(?:(?:na real|espera(?: ai| la)?|espere|um momento|um segundo|so um segundo|calma|perai|pera\xed|deixa(?: me)? (?:ver|pensar)|deixe me ver|na verdade|na realidade|afinal|bom|bem|pensando (?:bem|melhor))(?: (?:,|espera|eh|bem|bom|deixa me ver))*)(?![^ ])",!0,!1,!1)
j=B.b("(?<![^ ])(?:(?:, )?(?:que )?nao (?:(?:(?:eh|era|eram|foi|foram|sao|custou|custaram|ficou|deu)|estive) )?(?:(?:em|no|na|o|a|do|da|de|ao|um|uma) )*([a-z][^ ]*)(?: (?:,|mas|sim|foi|era|eh|em|no|na|o|a))*)(?![^ ])",!0,!1,!1)
i=B.aG(["numerario","paypal","pay pal","conta corrente","conta a ordem","conta poupanca","cartao de credito","cartao de debito","dinheiro vivo"],y.N)
h=B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(?:de|do|da|desde|com|no|na|em|pelo|pela|via|por)\\s+(?:o\\s+|a\\s+|(?:meu|minha)\\s+)*(paypal|revolut|n26|cgd|bcp|millennium|bpi|santander|novo banco|montepio|activobank|moey|bankinter|openbank|wise|vivid|bunq|klarna|nubank|ita\xfa|itau|bradesco|banco do brasil|banco inter|c6 bank|picpay|mercado pago|pagbank|apple pay|google pay|mb way|mbway|mealheiro|cofrinho|carteira|(?:conta|cart\xe3o)\\s+(?!de|do|da|e|a|em|no|na|com|por|para|corrente)[a-z\xe0-\xf6\xf8-\xff]{3,})(?![a-z\xe0-\xf6\xf8-\xff])",!1,!1,!1)
g=$.dZa()
f=$.dZf()
e=B.b("(?<![a-z])(?:\\$?\\d+ (?:de|do|da|dos|das) (?:minha |meu |meus |um |uma )*(?:mae|pai|mama|papa|avo|avos|pais|tia|tio|tios|irma|irmao|mulher|marido|esposa|esposo|namorad[oa]|sogr[oa]|sogros|filh[oa]|prim[oa]|chefe|patrao|amig[oa]|vizinh[oa]|colega|cliente|inquilin[oa]|financas|empresa|trabalho|madrinha|padrinho)|^(?:de|do|da|dos|das) (?:minha |meu |meus )*(?:mae|pai|mama|papa|avo|avos|pais|tia|tio|tios|irma|irmao|mulher|marido|esposa|esposo|namorad[oa]|sogr[oa]|sogros|filh[oa]|prim[oa]|chefe|patrao|amig[oa]|vizinh[oa]|colega|cliente|inquilin[oa]|financas|empresa|trabalho|madrinha|padrinho) \\$?\\d+)(?![a-z])",!0,!1,!1)
d=B.b("(?<![a-z])(?:ganhei \\d{4}(?= (?:este|esse) mes| \\^|$)|(?:recebi|recebemos|recebido)(?! (?:um |uma |mais |de volta )*(?:pix|transferencia|mbway|prenda|presente|de volta)|(?: [^ ]+)* (?:de|do|da|dos|das) (?!salario|ordenado|empresa|trabalho|patrao|chefe|cliente|vencimento)[a-z])|me (?:pagaram|pagam|depositaram)|(?:pagaram|depositaram) me|(?:caiu|entrou|pingou))(?![a-z])",!0,!1,!1)
a0=B.b("(?<![a-z])(?:quase (?:comprei|gastei|que comprei)|ia (?:comprar|gastar|pagar)|nao (?:comprei|gastei|paguei|comprou)|em vez de pagar|(?:antes|normalmente|originalmente) (?:custava|eh|vale|valia|custa|era|eram)|custavam?|teria (?:custado|pago))(?![a-z])",!0,!1,!1)
a1=B.b("(?<![a-z])gorjetas?(?![a-z])",!0,!1,!1)
a2=$.d6F()
a3=B.b("(?<![a-z])(?:levantei|levantado|levantar|levanta|levantou|levantamos|levantamento|saquei|sacado|sacar|sacamos|saque|saca|retirei|retirado|retirar|retirada|tirei|tirar|tiramos|multibanco|multicaixa|atm|caixa (?:eletronico|automatico))(?![a-z])",!0,!1,!1)
a4=B.b("(?<![a-z])(?:depositei|depositado|depositar|deposito|deposita|depositamos)(?![a-z])",!0,!1,!1)
a5=B.b("(?<![a-z])(?:carreguei|carregado|carregar|carregamento|carrega|recarreguei|recarregado|recarregar|recarga|recarrega)(?![a-z])",!0,!1,!1)
a6=B.b("(?<![a-z])(?:passa|passei|passar|passo|passado|passe|move|movi|mover|movido|transfere|transferi|transferir|transfira|transferido|transferencia|envia|enviei|enviar|enviado|mete|meti|meter|metido|manda|mandei|mandar|mandado|poe|pus|por_|coloca|coloquei|colocar|coloque|bota|botei|botar|joga|joguei|muda|mudei|guarda|guardei|guardar|guardado|separa|separei|separar|poupa|poupei|poupar|poupado|economizei|junta|juntei|investi|investido|investir|apliquei|aplicar|levantei|levantado|saquei|sacado|saca|sacar|tirei|tira|tirar|retirei|vai|vao|foi|foram|adiciona|adicionei|acrescenta)(?![a-z])",!0,!1,!1)
a7=B.b("(?<![a-z])(?:poupei|poupar|poupado|poupa|economizei|economizar|economizado|guardei|guardar|guardado|guarda|separei|separar|separa|de (?:parte|lado))(?![a-z])",!0,!1,!1)
a8=B.b("(?:^| )(?:outr[oa]s(?= \\$?\\d)|mais (?=\\$?\\d)|outra vez|de novo|novamente|mais uma vez|(?:o )?mesmo(?= \\^|$)|a mesma coisa|igual (?=ontem|\\^)|(?:mais |outro |outra )(?:um|uma|igual))(?= |$)",!0,!1,!1)
a9=B.b("(?:^| )(?:todos|(?:as|os) (?:dois|duas|tres|quatro|2|3|4)|amb[oa]s|tod[oa]s?(?: eles| elas)?|tudo(?: isso| isto)?)(?: (?:foram|foi|era|eram|sao|o|a|paguei|pagos|pago|coisas|em|com|no|na|por|de|do|da))* [\\^@%](?= |$)",!0,!1,!1)
b0=B.b("^(?:(?:e|mas|que|ah|olha|entao|eh) )*(?:(?:isso|isto|esse|essa|este|esta|aquilo|esses|essas) (?:se )?(?:foi|era|eram|eh|sao|foram|paguei|vai|poe|em|na|no) |(?:foi|foram|era|eh|sao) (?:\\^|@|%|(?:em|com|no|na|do|da|de) @|um presente|uma prenda|uma receita|um rendimento|um gasto|uma despesa)|(?:eram|foram|sao) \\$?\\d+ $|(?:os|as) (?:dois|duas|tres|quatro|2|3|4) (?:\\^|@|foi|foram|eram|sao|em|com|no|na|do|da|de|mal|estao|errad|a meias)|todos (?:\\^|@|foi|foram|eram|sao|com|em|no|na|por|estao|errad)|amb[oa]s |(?:tod[oa]s?|tudo) (?:\\^|@|foi|foram|isso|em @|com @|na @|no @|com cartao)|(?:apaga|apagar|apague|apaga_o|tira|tirar|tire|tira_o|elimina|eliminar|elimina_o|remove|remover|remova|remove_o|exclui|excluir|exclua|exclui_o|cancela|cancelar|cancele|cancela_o|anula|anular|anula_o|esquece|esqueca|esquece_o|desfaz|desfaca|risca|descarta|deixa so|deixa apenas|deixa somente|fica so) |(?:muda|mude|muda_o|altera|altere|altera_o|troca|troque|corrige|corrija|corrige_o|poe_o|coloca_o|mete_o|bota_o|aponta_o|passa_o|deixa_o|poe isso|poe isto|coloca isso|coloca isto|bota isso|mete isso|passa isso|poe que|faz que) |(?:pago |pagamos |dividimos |dividido |divide |divide_o |a dividir |rachado |rachamos |racha )?(?:a_? meias|meio a meio)|(?:dividimos |dividido |divide_o |divide |dividi |a dividir |a repartir |rachado |rachamos |racha |rachei |partilhado |compartilhado )(?:entre|com|por|em)|entre \\d+ (?:[,.]|$|pessoas)|(?:so )?(?:a )?metade |\\d+ a (?:mais|menos) $|\\d+ (?:mais|menos) $|(?:mais|menos) \\d+ $|(?:disso|disto|desses|destes|dessa|da\xed|dai|dos quais|das quais|deles|do qual) |\\$?\\d+ (?:disso|desses|deles|dos quais|(?:eram|foram|sao) (?:de|do|da|para|pra))|(?:o|a) (?:primeir[oa]|segund[oa]|terceir[oa]|ultim[oa]|outr[oa]) (?:foi|era|eh|sao|foram|eram|em|com|no|na|\\^|@))",!0,!1,!1)
b1=D.dK("de do da apaga tira elimina remove exclui cancela anula muda altera troca corrige poe coloca bota em no na por com para pra deixa so a ao o os as que nao esquece menos e tambem exceto salvo tudo todo todos todas ambos ambas dois duas dividimos dividido divide divide_o dividi rachamos rachado partilhado pago pagamos mete passa aponta anota deixa")
b2=B.b("^(?:(?:e|mas|bom|bem|entao|tambem|eh|ah|ok|olha|sim|ne|por favor|podes|pode|podias|pronto|ta|que|me|desculpa) )+(?=.)",!0,!1,!1)
b3=B.b("(?:^| )(?:(?:os|as) (?:dois|duas|tres|quatro|2|3|4)(?: coisas| compras| gastos)?(?! (?:primeir|ultim))|todos|amb[oa]s(?: as coisas)?|(?:tod[oa]s?|tudo)(?: (?:os|as) (?:gastos|compras|movimentos|despesas|lancamentos|anteriores)| eles| elas| isso| isto)?)(?= |$)",!0,!1,!1)
b4=B.b("(?:^| )(?:apaga(?:r|_o)?|apague|apagas|(?<!la )(?<!comer )fora(?! (?:de|da|do) )|tira(?:r|_o)?|tire|tiras|elimina(?:r|_o)?|elimine|remove(?:r|_o)?|remova|exclui(?:r|_o)?|exclua|deleta(?:r)?|cancela(?:r|_o)?|cancele|anula(?:r|_o)?|anule|esquece(?:r|_o)?|esqueca|risca(?:_o)?|descarta(?:_o)?|suprime|nao (?:o |a |os |as )?(?:apontes|contes|adiciones|metas|ponhas|registes|guardes|conta|registre|coloque|anote|lance)|nao quero (?:isso|esse|essa)|ja (?:o |a )?(?:tinha|tenho|estava|esta_|esta) (?:apontad[oa]|post[oa]|registad[oa]|registrad[oa]|lancad[oa]|anotad[oa]))(?= |$)",!0,!1,!1)
b5=B.b("^(?:nao )?(?:desfaz(?:er|_o)?|desfaca|volta atras|volta(?: tudo)?|para tras|recupera(?:_o)?(?: isso)?|como (?:estava|antes)|deixa(?:_o)?(?: isso)? como estava(?: antes)?|deixa(?:_o)? assim|nao (?:o |a |os |as )?(?:apagues|tires|mudes|elimines|apague|tire|exclua)|(?:volta a por_?|poe de volta|coloca de volta)(?: isso)?)$",!0,!1,!1)
b6=B.b("^(?:comeca(?:r|mos)? de novo|comeca(?:r)? do zero|do zero|recomeca(?:r)?|(?:apaga|apague|tira|tire|elimina|remove|exclui|esquece|limpa)(?:_o)? tudo|(?:apaga|limpa|esvazia) a lista)$",!0,!1,!1)
b7=B.D(y.g,y.i)
for(b8=C.dKd.gdr(),b8=b8.gH(b8);b8.k();){b9=b8.gu()
b7.m(0,B.b("(?:^| )(?:o|a|ao|do|da|no|na)(?: (?:gasto|compra|movimento|despesa|lancamento|valor))? (?:"+b9.a+")(?: (?:gasto|compra|movimento|despesa|lancamento|valor|coisa|que (?:disse|eu disse|falei)))?(?= |$)",!0,!1,!1),b9.b)}return new A.acW(new D.H0(c0,c1,c2,c3,c4),c5,c6,c7,x,w,v,u,t,r,q,p,o,s,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,B.b("(?:^| )(?:o|a|os|as) (?:de|dos) (\\$?\\d+)(?= |$)",!0,!1,!1),B.b("(?:^| )ref (?:(?:na verdade|afinal|tambem|so|me|nao|!|eu|isso) )*(?:foi|foram|era|eram|eh|sao|custou|custaram|custava|ficou|ficaram|saiu|deu|paguei|pago|vai|vao|custa|a \\d|a \\$|por \\d|por \\$|devia|deveria)(?= |$)|^(?:muda|mude|altera|altere|corrige|corrija|poe|coloca|coloque|bota|move|mete|passa|faz|marca|troca) ",!0,!1,!1),B.b("(?: |^)(?:menos|exceto|salvo|a excecao de|com excecao de|tirando)(?: o| a| os| as| do| da| de)* ([a-z].+)$",!0,!1,!1),B.b("^(?:deixa|fica|guarda|aponta|mantem)(?:_o)? (?:so|apenas|somente|com)|^(?:so|apenas|somente) ",!0,!1,!1),B.b("^(?:e )?(?:ref ?)+(?:foi |foram |vai |eh )?(?:tambem|igual|o mesmo|a mesma coisa|tampouco)$|^(?:tambem|igual) (?:ref ?)+$",!0,!1,!1),B.b("^(?:(?:isso|isto|esse|essa|este|esta|aquilo|esses|essas|ele|ela) |(?:foi|foram|era|eram|eh|sao|custou|custaram|ficou|deu|saiu|seria)(?= )|(?:(?:poe|coloca|coloque|bota|mete|muda|mude|altera|altere|corrige|corrija|deixa|passa|aponta|anota|marca|sobe|baixa|move|troca)(?:_o| isso| isto| ele| ela| esse| essa)|muda|mude|altera|altere|corrige|corrija|poe que|que sejam?|que foram|que eram|(?:paguei |pago )?(?:so )?(?:a )?minha parte|paguei_o|paguei isso|comprei_o|comprei isso)(?= )|(?:pago|pagos|paga|paguei|pagamos) (?:(?:em|com|por|no|na|do|da|de|pelo|pela) @|@|\\^))",!0,!1,!1),B.b("(?<![^ ])(?:(?:(?:poe|coloca|coloque|bota|mete|muda|mude|altera|altere|corrige|corrija|deixa|passa|aponta|anota|marca|sobe|baixa|move|troca))_o|(?:poe|coloca|coloque|bota|mete|passa|deixa) (?:isso|isto|ele|ela|esse|essa)|isso|isto|esse|essa|esses|essas|ele|ela|muda|mude|altera|altere|corrige|corrija)(?![^ ])",!0,!1,!1),B.b("^(?:(?:eh|era|foi|isso|esta_|esta) )*(?:ao contrario|o contrario|na outra direcao|no outro sentido|vice versa|vice-versa|invertido|trocado|ao inverso)$",!0,!1,!1),B.b("^\\W*(?:e\\s+)?agora(?:\\s+(?:s\xe3o|\xe9|custa|pago))?(?=\\s+\\d)|(?<![a-z\xe0-\xf6\xf8-\xff])(?:(?:segundo|conforme|vi|vejo|ver|olhando|agora|afinal|d[eo]\\s+acordo\\s+com|pel[oa]|n[oa]|[oa]|meu|minha)\\s+)+(?:(?:total|app|aplica\xe7\xe3o|site|extrato)\\s+d[oa]\\s+)?(?:app|aplicativo|aplica\xe7\xe3o|site|p\xe1gina|extrato|banco|tal\xe3o|recibo|fatura|nota|cupom|papel|bomba|caixa|m\xe1quina|maquininha|comanda|tax\xedmetro|(?<=(?:na|minha)\\s+)conta)(?!\\s+d[eoa]\\s+[a-z])(?:\\s+(?:(?:diz|dizia|mostra|mostrava|marca|marcava|aparecem?|apareceu|est\xe1|estava|est\xe3o|deu|cobrou|cobrou-me|saiu|sa\xedram|veio|vieram|\xe9\\s+de|era\\s+de)(?:\\s+que)?))?(?![a-z\xe0-\xf6\xf8-\xff])|(?<![a-z\xe0-\xf6\xf8-\xff])(?:me\\s+)?(?:cobraram|cobrou|levaram|levou|saiu(?!(?:-me)?\\s+mais\\s)|sa\xedram|ficou|ficaram|veio|vieram)(?:-me)?(?![a-z\xe0-\xf6\xf8-\xff])|(?<![a-z\xe0-\xf6\xf8-\xff])(?:(?:me\\s+)?(?:enganei|confundi|equivoquei)(?:-me)?|errei)(?:\\s+(?:n[oa]|com\\s+[oa]|d[eo])\\s+(?:valor|n\xfamero|pre\xe7o|montante|conta))?(?![a-z\xe0-\xf6\xf8-\xff])|(?<![a-z\xe0-\xf6\xf8-\xff])(?:disse|pus|tinha\\s+dito|lembrava-me|lembrei-me|anotei)\\s+mal(?![a-z\xe0-\xf6\xf8-\xff])|(?<![a-z\xe0-\xf6\xf8-\xff])(?:n\xe3o\\s+)?me\\s+lembrava\\s+bem(?![a-z\xe0-\xf6\xf8-\xff])|(?<![a-z\xe0-\xf6\xf8-\xff])(?:estou\\s+a\\s+ver|estou\\s+vendo)(?:\\s+(?:aqui|agora))?(?:\\s+que)?(?![a-z\xe0-\xf6\xf8-\xff])|(?<![a-z\xe0-\xf6\xf8-\xff])(?:paguei\\s+a\\s+mais|saiu(?:-me)?\\s+mais\\s+(?:barato|caro))(?![a-z\xe0-\xf6\xf8-\xff])|(?<![a-z\xe0-\xf6\xf8-\xff])(?:pensava|achava|pensei|achei|julgava)\\s+que\\s+(?:eram?|foram|foi|tinha\\s+sido)(?:\\s+((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?)?(?:[\\s,]+mas)?(?![a-z\xe0-\xf6\xf8-\xff])|(?<![a-z\xe0-\xf6\xf8-\xff])(?:acabei\\s+de\\s+ver|agora\\s+que\\s+(?:vejo|penso)(?:\\s+(?:bem|melhor))?|na\\s+realidade|na\\s+verdade|na\\s+real|pelos\\s+vistos|parece\\s+que|(?:o\\s+)?pre\xe7o\\s+(?:subiu|aumentou|baixou)|ao\\s+certo|mais\\s+exatamente|exatamente|com\\s+(?:as\\s+)?taxas?|(?:erro|culpa|falha)\\s+(?:meu|minha)|ups|opa|ai|afinal(?!\\s+n\xe3o)|no\\s+fim|mais\\s+para|quase|agora\\s+cobram|(?:o\\s+)?(?:pre\xe7o|valor|total|montante)(?:\\s+(?:final|cert[oa]|corret[oa]|exat[oa]|real|com\\s+(?:bebidas|tudo|iva|taxas)))?\\s+(?:era|\xe9|foi|s\xe3o|eram|foram)|(?:a\\s+)?etiqueta\\s+(?:diz|dizia)|arredonda(?:do)?(?:\\s+(?:para|pra)|(?=\\s+\\d))|redondos|certos|certinhos)(?![a-z\xe0-\xf6\xf8-\xff])",!1,!1,!1),B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(?:paguei|pago|dei|nota\\s+de|levantei|saquei|multibanco\\s+\\d|em\\s+vez|antes|troco|volta|devol[a-z\xe0-\xff]+|gorjeta|menos|mais(?!\\s+(?:exatamente|para))|desconto|cada|pessoas?|minutos?|horas?|deposit[a-z\xe0-\xff]+|recebi|sal\xe1rio|ordenado|transferi)(?![a-z\xe0-\xf6\xf8-\xff])|%",!1,!1,!1),B.b("^\\W*(?:(?:n\xe3o|ah|mas|espera|isso|essa|a\\s+gorjeta|o\\s+servi\xe7o)[\\s,]+)*(?:j\xe1\\s+)?(?:estavam?|est\xe1|est\xe3o|ia|vinha|vinham)\\s+(?:j\xe1\\s+)?(?:inclu\xedd[oa]s?|inclus[oa]s?|dentro|metid[oa]s?)\\W*$",!1,!1,!1),$.dZd(),$.dZc(),B.b("(?:^| )(?:troca|troque|inverte|inverta) (?:os (?:dois )?)?(?:valores|precos|montantes|numeros)(?= |$)|^(?:os (?:valores|precos) )?(?:estao|esta_) (?:ao contrario|trocados)$",!0,!1,!1),B.b("(?:^| )(?:(?:divid\\w+|repart\\w+|rach\\w+|partilh\\w+|compartilh\\w+|pag[oa]|pagamos|a dividir|a repartir|somos|eramos)(?: \\S+){0,3}? (?:entre|em|por|para)(?: [oa]s)? (\\d+)|entre(?: [oa]s)? (\\d+)|a_? meias|meio a meio|(?:so )?(?:a )?metade|(?:divid\\w+|repart\\w+|rach\\w+|partilh\\w+|compartilh\\w+))(?= |$)",!0,!1,!1),B.b("^(?:(?:e|o|poe|aponta|coloca|adiciona) )*(?:outra vez|(?:o )?mesmo(?: outra vez| de novo)?|a mesma coisa(?: de novo| outra vez)?|de novo|novamente|mais uma vez|2 vezes|duas vezes|mais um|mais uma|mais um igual|outro igual|outra igual|repete(?:_o)?|repita|duplica(?:_o)?|duplique)(?: \\^)?$",!0,!1,!1),B.b("\\d (?:a mais|mais|extra|de gorjeta|adicionais)(?= |$)|(?:^| )(?:mais|soma(?:_o)?|acrescenta(?:_o)?|adiciona(?:_o)?|junta(?:_o)?) (?:outros |uns )?\\$?\\d+|gorjeta (?:de )?\\$?\\d+",!0,!1,!1),B.b("\\d (?:a menos|menos|de desconto)(?= |$)|(?:^| )(?:menos|subtrai|desconta(?:_o)?|tira(?:_o)?) (?:outros |uns )?\\$?\\d+|(?:desconto|vale|cupao|cupom) (?:de )?\\$?\\d+",!0,!1,!1),B.b("^[^\\d$]*\\$?\\d+ (?:e |, )?(?:nao|em vez de|em lugar de|ao inves de) ",!0,!1,!1),B.b("(?:^| )(?:nao|em vez de|em lugar de|ao inves de|de) (?:sao |eram |foram |foi |eh |era )?\\$?\\d+(?: mas| sim)*|\\d (?:para|pra|mas) \\$?\\d+",!0,!1,!1),B.b("(?:^| )(?:certos|certinhos|exatos|exatamente|no total|ao todo|melhor|poe|coloca|deviam? ser|deveriam? ser|tinham? de ser|tinham? que ser)(?= |$)",!0,!1,!1),B.b("^(?:disso|disto|desses|destes|dessa|dai|dos quais|das quais|deles|do qual|desse valor|desse total)(?: |$)|^(?:incluid[oa]s?|inclui|incluindo) |^\\$?\\d+ (?:disso|desses|deles|dos quais|(?:eram|foram|sao|foi) (?:de|para|pra|por|do|da))(?= )",!0,!1,!1),B.b("(?:^| )(?:uma receita|receita|uma entrada|um rendimento|rendimento|uma devolucao|um reembolso|(?:deram|pagaram) me|me (?:deram|pagaram))(?= |$)",!0,!1,!1),B.b("(?:^| )(?:um gasto|gasto|uma despesa|despesa|uma saida)(?= |$)",!0,!1,!1),B.b("(?:^| )(?:arredonda(?:_o)?|arredonde|arredondado|arredondar)(?= |$)",!0,!1,!1),B.b("^(?:(?:(?:poe|coloca|coloque|bota|mete|muda|mude|altera|altere|corrige|corrija|deixa|passa|aponta|anota|marca|sobe|baixa|move|troca)(?:_o)?|vai|vao|eh|sao|isso|isto|era|devia|deveria|ser|ir|conta|melhor|ele|ela|o|a) )*(?:em|na|no|a_|como|dentro de|para|pra)(?= )",!0,!1,!1),B.b("^(?:(?:chama_o|chama|se chama|chama se|que se chame|chamada|que seja|eh|seria|melhor|com o nome|de nome|para|poe) )*((?:[a-z][^ ]+)(?: (?:e |de |do |da )?[a-z][^ ]+)?)$",!0,!1,!1),D.dK("mal incorreto errado errada errados erradas enganado erro certo certa correto correta muda mude muda_o altera altere altera_o troca troque corrige corrija corrige_o poe_o coloca_o coloca coloque mete_o bota_o aponta_o passa_o deixa_o deixa poe passa move faz marca marca_o categoria gasto compra despesa lancamento movimento entrada entradas_ lista deve devia deveria ser vez vezes meias metade entre dividido divide dividimos divide_o dividir rachar rachado partilhado compartilhado partilhar pagamos desconto vale cupao cupom gorjeta incluido incluida inclui incluindo iva certos certinhos exatos arredonda arredonda_o receita rendimento reembolso devolucao estorno adiciona soma acrescenta tira tira_o perfeito genial otimo fixe legal porreiro bacana beleza divertido fome calor frio chuva lindo cuidado problema momento seguro duvida culpa brincadeira verdade bastante cheio cheia enganei confundi carissimo carissima cartao tivemos data\nlembro lembrei sabia parece talao recibo_ valor melhor chama_o chama chamada repete duplica parte partir sozinho delicia\nsobe_o baixa_o sobe baixa\n"),B.b("(?<![a-z\xe0-\xf6\xf8-\xff'])(?:e|ou|o|a|os|as|de|do|da|dos|das|em|no|na|nos|nas|num|numa|um|uma|uns|umas|meu|minha|com|por|pelo|pela|para|pra|pro|ao|aos|\xe0|\xe0s|at\xe9|desde|sobre|entre|que|cada|todos|todas|todo|toda|mais|menos|h\xe3|hum|hmm|n\xe3o|desculpa|desculpe|digo|espera|mas|depois|tamb\xe9m|al\xe9m|foi|foram|era|eram|s\xe3o|\xe9|gastei|paguei|comprei|custou|apaga|tira|elimina|remove|muda|corrige|p\xf5e|coloca|bota|cria|criar|adiciona|nova|novo|categoria|chamada|quase|uns|gasto|pago|comprado|devolvido|nota|esta|este|essa|esse|me|lhe|disso|desses|dos\\s+quais|deram|deu|(?:deram|deu|pagou|pagaram|devolveu|devolveram)[-\\s](?:me|nos))[\\s.,!?\u2026]*$",!1,!1,!1),B.b("(?:^| )(?:junta(?:_o|r)?(?: tudo)?|junte|une(?:_o)?|num so|numa so|em um so|em uma so|agrupa(?:_o)?)(?= |$)",!0,!1,!1),B.b("^(?:nao )?(?:deixa(?:_o)?(?: (?:ficar|estar|la|ai|isso))*|melhor nao|nao (?:o |a |os |as )?(?:apagues|apague|tires|tire)|afinal nao|mantem)$",!0,!1,!1),B.b("^\\W*(?:e|de|do|da|dos|das|ao|aos|\xe0|\xe0s|em|no|na|nos|nas|com|por|pelo|pela|para|pra|pro|passad[oa]|desde|at\xe9|que|a\\s+partir)\\s",!1,!1,!1),B.b("^\\W*(?:(?:h\xe3|hum|hmm|ent\xe3o|e|isso|foram|foi|eram|era|s\xe3o|\xe9|por|uns|acho|que|custou|custaram|ficou|em|como|deu)\\W+)*(?:\u20ac\\s*|R\\$\\s*)?\\d+(?:[.,\\s]\\d{1,2})?\\s*(?:\u20ac|euros?|reais)?(?:\\s*(?:e\\s+)?\\d{1,2}(?:\\s*(?:c\xeantimos|centavos))?)?(?:\\W+(?:acho|por favor|mais ou menos))*\\W*$",!1,!1,!1),B.b("^\\W*(?:(?:at\xe9\\s+|desde\\s+|por\\s+volta\\s+d)?[\xe0a]s|pelas|umas)\\s+(?:\\d{1,2}(?:[:.h]\\d\\d)?|uma|duas|tr\xeas|quatro|cinco|seis|sete|oito|nove|dez|onze|doze)(?:\\s*h(?:oras)?)?(?:\\s+(?:e|menos)\\s+(?:meia|um\\s+quarto|quarto|quinze|trinta))?(?:\\s+(?:da\\s+(?:manh\xe3|tarde|noite)|com\\s+(?:[oa]\\s+)?\\S+|n[oa]\\s+\\S+(?:\\s+\\S+)?))?\\W*$",!1,!1,!1),B.b("^\\W*(?:(?:e|mas)\\s+)?(?:d?a|na|para\\s+a|pra)\\s+pr\xf3xima(?:\\s+vez)?(?![a-z\xe0-\xff])(?!\\s+(?:semana|settimana|mes)).*$|^\\W*(?:(?:espera|espere|a\xed|l\xe1|um|s\xf3|momento|segundo|calma|deixa(?:-me)?|deixe-me|ver|pensar|h\xe3+|hum+|hm+|ah|bom|bem|ent\xe3o|quanto\\s+(?:era|foi|custou)|que\\s+mais|o\\s+que\\s+mais|como\\s+era|ok|obrigad[oa]|j\xe1\\s+est\xe1|\xe9\\s+tudo|\xe9\\s+s\xf3|\xe9\\s+isso|mais\\s+nada|pronto|s\xf3\\s+isso|t\xe1)\\W*)+$|^\\W*(?:(?:sim|n\xe3o|ai|olha|amor|querid[oa]|m\xe3e|pai|filh[oa]|mor)\\W+)*(?:(?:j\xe1|agora)\\s+vou|vou\\s+j\xe1|t\xf4\\s+indo|j\xe1\\s+te\\s+ligo|ligo-te(?:\\s+(?:j\xe1|logo|depois|mais\\s+tarde))?|te\\s+ligo(?:\\s+(?:j\xe1|logo|depois|mais\\s+tarde))?|amor|querid[oa]|o\\s+que\\s+dizes|n\xe3o\\s+te\\s+ou\xe7o|est\xe1s?\\s+(?:a\\s+ouvir|me\\s+ouvindo)|t\xe1\\s+me\\s+ouvindo)\\W*$|^\\W*(?:(?:em|na|no|a|ao|\xe0)\\s+)?(?:o\\s+|a\\s+)?(?:linha|cais|bomba|porta|port\xe3o|fila|lugar|assento|quarto|andar|corredor|caixa|sa\xedda|plataforma|senha)\\s+(?:n\xfamero\\s+)?\\d{1,3}(?:\\W+por\\s+favor)?\\W*$|^\\W*(?:(?:em|na|no|a|ao|\xe0)\\s+)?(?:(?:o\\s+|a\\s+)mesa\\s+\\d{1,2}(?:\\W+por\\s+favor)?|mesa\\s+\\d{1,2}\\W+por\\s+favor)\\W*$|^[^\\d]*(?<![a-z\xe0-\xff])(?:tem|t\xeam|tenho|faz|fazem|fa\xe7o)\\s+\\d{1,2}\\s+anos\\W*$|^[^\\d]*(?<![a-z\xe0-\xff])(?:est\xe3o|est\xe1|fazem|faz)\\s+\\d{1,2}\\s+graus.*$|^[^\\d]*(?<![a-z\xe0-\xff])(?:olha|v\xea|t\xf4\\s+indo)\\W[^\\d]*\\d{1,2}\\s+(?!euros?|reais|paus|c\xeantimos|centavos)[a-z\xe0-\xff]{3,}\\W*$|^[^\\d]*(?<![a-z\xe0-\xff])(?:sai|parte|chega|chegam|come\xe7a|abre|abrem|fecha|fecham|combin\xe1mos|combinamos|marc\xe1mos)\\s+(?:\xe0s?|em)\\s+\\d{1,2}(?:[:.h]\\d\\d)?(?:\\s+(?:minutos|horas|e\\s+meia|e\\s+um\\s+quarto))?\\W*$",!1,!1,!1),B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(?:devolveram|devolveu|deram|deu|pagaram|recebi|gastei|gasto|paguei|pago|emprestei|doei|ganhei|perdi)(?![a-z\xe0-\xf6\xf8-\xff]).*\\d|(?:\u20ac|R?\\$)\\s*\\d|\\d\\s*\u20ac|(?<![a-z\xe0-\xf6\xf8-\xff])(?:euros?|reais|paus|c\xeantimos|centavos)(?![a-z\xe0-\xf6\xf8-\xff])|^\\W*(?:e|tamb\xe9m|al\xe9m\\s+disso)\\s+(?:(?:por|pelo|pela|para|de|do|da|em|no|na|o|a|um|uma|os|as)\\s+)*[a-z\xe0-\xf6\xf8-\xff]{4,}\\s+\\d[\\d.,]*\\W*$",!1,!1,!1),B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(?:no\\s+|ao\\s+|a\\s+)?dia\\s+\\d{1,2}\\W*$",!1,!1,!1))},
acW:function acW(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8){var _=this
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
_.aJ=b6
_.bc=b7
_.I=b8
_.ac=b9
_.ae=c0
_.ai=c1
_.al=c2
_.ar=c3
_.ag=c4
_.aA=c5
_.b6=c6
_.aN=c7
_.ba=c8
_.cZ=c9
_.cP=d0
_.cp=d1
_.cK=d2
_.b9=d3
_.b1=d4
_.cJ=d5
_.d7=d6
_.d5=d7
_.aQ=d8
_.dz=d9
_.eE=e0
_.dR=e1
_.ei=e2
_.R=e3
_.fj=e4
_.N=e5
_.ab=e6
_.X=e7
_.bN=e8
_.bs=e9
_.cl=f0
_.d2=f1
_.hx=f2
_.eF=f3
_.e6=f4
_.eL=f5
_.dK=f6
_.ef=f7
_.hN=f8},
bcX:function bcX(){},
bcY:function bcY(){},
bcZ:function bcZ(){},
bd9:function bd9(){},
bdk:function bdk(){},
bdv:function bdv(){},
bdG:function bdG(){},
bdK:function bdK(){},
bdL:function bdL(){},
bdM:function bdM(){},
bdN:function bdN(){},
bd_:function bd_(){},
bd0:function bd0(){},
bd1:function bd1(){},
bd2:function bd2(){},
bd3:function bd3(){},
bd4:function bd4(){},
bd5:function bd5(){},
bd6:function bd6(){},
bd7:function bd7(){},
bd8:function bd8(){},
bda:function bda(){},
bdb:function bdb(){},
bdc:function bdc(){},
bdd:function bdd(){},
bde:function bde(){},
bdf:function bdf(){},
bdg:function bdg(){},
bdh:function bdh(){},
bdi:function bdi(){},
bdj:function bdj(){},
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
eu(d){return B.b(d,!1,!1,!1)},
dfz(d){var x=d.toLowerCase(),w=B.aY(x,null)
if(w==null)w=x==="duas"?2:E.b.bq(C.cPM,x)
return w},
iq(d){var x=B.b("[^\\d.,]",!0,!1,!1),w=B.B(d,x,"")
if(E.c.j(w,",")){x=B.B(w,".","")
x=B.B(x,",",".")}else{x=B.b("\\.(?=\\d{3}(?!\\d))",!0,!1,!1)
x=B.B(w,x,"")}return B.cC(x)},
mt(d){var x,w=E.h.ao(d,2)
w=B.B(w,".",",")
x=$.he==="BRL"?"reais":"euros"
return w+" "+x},
d0_(d,e,f,g){var x,w=A.iq(e)-A.iq(f)
if(w>0)x=A.mt(w)+g
else{x=d.h(0,0)
x.toString}return x},
cN_:function cN_(){},
cN0:function cN0(){},
cN1:function cN1(){},
cNc:function cNc(){},
cNn:function cNn(){},
cNy:function cNy(){},
cNA:function cNA(){},
cNB:function cNB(){},
cNC:function cNC(){},
cND:function cND(){},
cNE:function cNE(){},
cN2:function cN2(){},
cN3:function cN3(){},
cN4:function cN4(){},
cN5:function cN5(){},
cN6:function cN6(){},
cN7:function cN7(){},
cN8:function cN8(){},
cN9:function cN9(){},
cNa:function cNa(){},
cNb:function cNb(){},
cNd:function cNd(){},
cNe:function cNe(){},
cNf:function cNf(){},
cNg:function cNg(){},
cNh:function cNh(){},
cNi:function cNi(){},
cNj:function cNj(){},
cNk:function cNk(){},
cNl:function cNl(){},
cNm:function cNm(){},
cNo:function cNo(){},
cNp:function cNp(){},
cNq:function cNq(){},
cNr:function cNr(){},
cNs:function cNs(){},
cNt:function cNt(){},
cNu:function cNu(){},
cNv:function cNv(){},
cNw:function cNw(){},
cNx:function cNx(){},
cNz:function cNz(){},
dhs(d,e){var x,w,v,u,t,s,r=new A.czc(d),q=C.dJy.h(0,r.$1(e))
if(q!=null){x=e+1
if(J.q(r.$1(x-1),"cem"))return new B.d(1,q)
if(!J.q(r.$1(x),"e"))return new B.d(1,q);++x
if(C.Wn.h(0,r.$1(x))==null){w=C.z9.h(0,r.$1(x))
w=(w==null?0:w)===0}else w=!1
if(w)return new B.d(1,q)
v=q}else{x=e
v=0}u=C.Wn.h(0,r.$1(x))
t=C.z9.h(0,r.$1(x))
if(u!=null){v+=u;++x
s=J.q(r.$1(x),"e")?C.z9.h(0,r.$1(x+1)):null
if(s!=null&&s>0&&s<10){v+=s
x+=2}}else if(t!=null){v+=t;++x}return x===e?null:new B.d(x-e,v)},
d0x(d,e){var x,w,v,u,t,s=d.length
if(e<s&&d[e]==="mil"){x=e+1
w=1}else{v=A.dhs(d,e)
if(v==null)return null
x=e+v.a
s=d.length
if(x>=s||d[x]!=="mil"||v.b===0)return new B.d(x-e,v.b)
w=v.b;++x}u=x+(x<s&&d[x]==="e"?1:0)
t=A.dhs(d,u)
if(t==null||t.b===0)return new B.d(x-e,w*1000)
return new B.d(u+t.a-e,w*1000+t.b)},
ecs(d){return B.ao(B.ao(d,B.b("(?<![a-z\xe0-\xf6\xf8-\xff])([a-z\xe0-\xf6\xf8-\xff]+)-(me|te|se|lhes?|nos|mos?|mas?)(?![a-z\xe0-\xf6\xf8-\xff-])",!1,!1,!1),new A.cmL(),null),B.b("(?<![a-z\xe0-\xf6\xf8-\xff])([a-z\xe0-\xf6\xf8-\xff]+)-(?:l|n)?[oa]s?(?![a-z\xe0-\xf6\xf8-\xff-])",!1,!1,!1),new A.cmM(),null)},
elM(d){var x,w,v,u,t,s,r,q=null,p={},o=B.b("[\u2018\u2019\xb4`]",!0,!1,!1)
o=B.B(d,o,"'")
x=B.b('[\u201c\u201d"\xab\xbb\u2013\u2014()]',!0,!1,!1)
w=B.ao(B.B(o,x," "),B.b("(\\d)\u20ac(\\d\\d)(?!\\d)",!0,!1,!1),new A.cNF(),q)
p.a=w
o=$.dNh()
o=B.B(w,o," ")
x=$.dQl()
p.a=B.B(o,x," ")
$.dRH().aK(0,new A.cNG(p))
p.a=A.ecs(p.a)
v=B.c([],y.t)
for(o=$.dTK().b2(0,p.a),o=new B.dB(o.a,o.b,o.c),x=y.F;o.k();){u=o.d
if(u==null)u=x.a(u)
t=u.b
s=t[0]
s.toString
r=E.c.T(s)
if(t[2]!=null)A.efi(v,u,r)
else{t=B.b("^[.,;:!?]$",!0,!1,!1)
if(t.b.test(r))v.push(new G.av(F.bm,r,B.eq(",;:",r,0)?",":".",0,q,!1,!1,!1,0,q,!1,q,!1,!1))
else{t=B.b("_(?:Super|tel|tv)$",!0,!1,!1)
t=B.fV(r,t,"",0)
t=E.c.T(B.B(t,"_"," "))
s=C.dK_.h(0,r.toLowerCase())
if(s==null)s=G.dp(r)
v.push(G.h3(t,s,$.q_().b.j(0,s)||s==="&"))}}}return new G.kT(A.ehn(A.ehs(A.ehy(v))))},
ehn(d){var x,w,v,u,t,s,r,q,p,o
for(x=y.t,w=B.b("^(?:primeir|ultim)[oa]s$",!0,!1,!1).b,v=0;u=v+1,u<d.length;v=u){t=B.b("^[oa]s$",!0,!1,!1)
s=d[v]
if(!t.b.test(s.c))continue
t=v+2
if(t<d.length){s=d[u]
s=w.test(s.c)}else s=!1
if(s){r=d[t].e
if(r==null)r=0
if(r>1&&r<6){t=v+3
s=G.fN(E.b.b_(d,v,t))
E.b.de(d,v,t,B.c([G.h3(s,(d[u].c[0]==="p"?"first":"last")+"_"+r,!0)],x))}continue}r=d[u]
s=!0
if(!r.f){q=r.e
if((q==null?0:q)>=2){q.toString
s=q>5}}if(s)continue
p=B.b("^(?:coisas|gastos|compras|despesas)$",!0,!1,!1)
if(t<d.length){s=d[t]
s=p.b.test(s.c)}else s=!1
if(s)E.b.dM(d,t)
o=t<d.length?d[t]:null
if(v>0&&d[v-1].c==="entre")continue
s=o!=null
if(s){q=o.c
q=w.test(q)}else q=!1
if(q){t=d[v]
s=o.b
q=o.c[0]==="p"?"first":"last"
E.b.de(d,v,v+3,B.c([G.h3(t.b+" "+r.b+" "+s,q+"_"+B.e(r.e),!0)],x))
continue}if(s){s=o.a
q=!0
if(s!==F.T)if(!(s===F.al&&!o.w)){s=B.b("^(?:primeir|ultim|d[eoa])",!0,!1,!1)
q=o.c
s=s.b.test(q)}else s=q
else s=q}else s=!1
if(s)continue
E.b.de(d,v,t,B.c([G.h3(d[v].b+" "+r.b,"todos",!0)],x))}return d},
efi(d,e,f){var x,w,v,u,t,s,r,q=null,p=e.b,o=p[2]
o.toString
x=p[4]
w=x==null?q:E.c.T(x).toLowerCase()
if(w==="%"){d.push(K.rL)
return}if(w!=null&&E.c.j("\xba\xaa\xb0",w)){d.push(G.h3(f,o+"_",!0))
return}v=p[1]!=null||p[3]!=null
u=B.b("[.,:'](\\d{1,2})$",!0,!1,!1).q(o)
p=u==null
if(p)x=o
else x=E.c.P(o,0,u.b.index)
t=B.b("[.,]",!0,!1,!1)
s=B.B(x,t,"")
x=s.length
if(x>7){d.push(G.h3(f,"long_number",!0))
return}r=B.ap(s,q)*100
if(!p){t=u.b[1]
t.toString
r+=B.ap(E.c.nA(t,2,"0"),q)}if(w==="k")d.push(G.eN(F.T,f,r*1000,0,!1,"",!0,!1,!1,q,q,q,!0))
else if(!p||x!==o.length)d.push(G.eN(F.T,f,r,0,!1,"",!0,!1,!1,q,q,q,!0))
else d.push(G.eN(F.T,f,r,0,!1,"",v,!1,!1,q,B.ap(s,q),q,!1))},
ehy(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=B.c([],y.t)
for(x=y.s,w=0;w<a0.length;++w){v=a0[w]
if(v.a!==F.al){d.push(v)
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
w+=1+q}d.push(new G.av(F.T,u.b+" mil","",r*100,r,!1,!0,!1,0,e,!1,e,!1,!1))
continue}o=B.c([],x)
n=w
for(;;){if(!(n<a0.length&&a0[n].a===F.al))break
o.push(a0[n].c);++n}m=A.d0x(o,0)
if(m==null){d.push(v)
continue}l=m.a
r=m.b
s=w+l
k=s<a0.length?a0[s].c:""
if(r<2&&l===1){j=o.length>2?A.d0x(o,2):e
i=o.length>1?A.d0x(o,1):e
h=w+2
g=h<a0.length?a0[h].e:e
h=$.ay1()
f=!0
if(!h.b.test(k)){t=t==="um"
h=!1
if(t)if(k==="e"){h=j==null?e:j.b
if(h==null)h=g
if((h==null?0:h)<10)h=o.length>2&&o[2]==="meio"
else h=!0}if(!h){if(!(t&&i!=null&&i.b>=10)){t=$.d5h()
t=t.b.test(k)}else t=f
f=t}}if(!f){d.push(v)
continue}}d.push(new G.av(F.T,G.fN(E.b.b_(a0,w,s)),"",r*100,r,!1,r>=100,!1,0,e,!1,e,!1,!1))
w+=l-1}return d},
ehs(a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1="^[a-z]",a2=B.c([],y.t),a3=new A.czK(a6),a4=new A.czT(a6),a5=new A.czO()
for(x=0;x<a6.length;++x){w=a6[x]
if(w.a!==F.T){a2.push(w)
continue}v=w.e
if(v==null){a2.push(w)
v=$.ay1()
u=x+1
t=a3.$1(u)
if(v.b.test(t))x=u
continue}t=$.d5h()
s=x+1
r=a3.$1(s)
t=t.b
if(t.test(r)){a2.push(a5.$2(w.b,v))
x=s
continue}if(!w.f){r=$.ay1()
q=a3.$1(s)
p=r.b.test(q)}else p=!0
r=$.ay1()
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
if("e"===f){if(!k){if(j)if(!g)if(!i||!p){o=$.d69()
h=a3.$1(u)
if(!o.b.test(h)){if(A.dgu(a6,x))q=A.dhh(a6,J.q(a3.$1(u),"de")?n+2:u)
else q=!1
q=!q}}}else q=!0
break A}if("com"===f){q=!1
if(j){o=B.b(a1,!0,!1,!1)
h=G.dp(w.b)
if(o.b.test(h)){q=B.b(a1,!0,!1,!1)
o=G.dp(l.b)
q=q.b.test(o)&&!i}}q=q||k
break A}if(j)if(!g)if(!J.q(a3.$1(o),"nao"))if(!i||!p){o=B.b(a1,!0,!1,!1)
h=w.b
e=G.dp(h)
o=o.b.test(e)
e=B.b(a1,!0,!1,!1)
d=G.dp(l.b)
if(o===e.b.test(d)){o=$.d69()
e=a3.$1(u)
if(!o.b.test(e)){if(!p){q=B.b(a1,!0,!1,!1)
h=G.dp(h)
q=!q.b.test(h)&&A.dgu(a6,x)&&A.dhh(a6,u)}else q=!1
q=!q}}}break A}if(q){a0=J.q(a3.$1(s),"virgula")||J.q(a3.$1(s),"ponto")
v=l.b
if(a0&&!j)t*=10
a2.push(a5.$2(w.b+" "+v,w.d+t))
if(!k){v=a3.$1(u)
v=r.test(v)}else v=!0
x=v?u:n
continue}}a2.push(p?new G.av(F.T,w.b,"",w.d,v,!0,w.r,!1,0,null,!1,null,!1,!1):w)
x=s-1}return a2},
dgu(d,e){var x,w,v
for(x=e-1;x>=0;--x){w=d[x]
v=w.a
if(v===F.T||v===F.bm)return!1
if(v===F.al&&!w.w)return!0}return!1},
dhh(d,e){var x,w,v=d.length
if(e<v){x=d[e]
x=x.a!==F.al||x.w}else x=!0
if(x)return!1
w=e
for(;;){if(!(w<v&&d[w].a!==F.bm))break
if(d[w].a===F.T)return!1;++w}return!0},
czc:function czc(d){this.a=d},
cqK:function cqK(){},
cqL:function cqL(){},
cqM:function cqM(){},
cqN:function cqN(){},
cqO:function cqO(){},
cqP:function cqP(){},
cqQ:function cqQ(){},
cqR:function cqR(){},
cqT:function cqT(){},
cqU:function cqU(){},
cqV:function cqV(){},
cqW:function cqW(){},
cqX:function cqX(){},
cqY:function cqY(){},
cqZ:function cqZ(){},
cr_:function cr_(){},
cr0:function cr0(){},
cr1:function cr1(){},
cr3:function cr3(){},
cr4:function cr4(){},
cr5:function cr5(){},
cr6:function cr6(){},
cr7:function cr7(){},
cr8:function cr8(){},
cr9:function cr9(){},
cra:function cra(){},
crb:function crb(){},
crc:function crc(){},
cre:function cre(){},
crf:function crf(){},
crg:function crg(){},
crh:function crh(){},
cri:function cri(){},
crj:function crj(){},
crk:function crk(){},
cmL:function cmL(){},
cmM:function cmM(){},
cNF:function cNF(){},
cNG:function cNG(d){this.a=d},
czK:function czK(d){this.a=d},
czT:function czT(d){this.a=d},
czO:function czO(){},
ebF(d,e,f,g){var x,w,v,u=B.H(y.N)
for(x=g.split(","),w=x.length,v=0;v<w;++v)u.D(0,E.c.T(x[v]))
x=$.Aq()
u.C(0,x.h(0,d).b)
return new D.u2(e,u,x.h(0,d).c)},
dg7(d){var x,w,v,u=B.c([],y.s)
for(x=E.c.T(d).split("\n"),w=x.length,v=0;v<w;++v)u.push(new A.coX(x[v]).$0())
return E.b.a8(u,"\n")},
djj(d){var x,w,v,u,t=d.length
if(t>3&&E.c.bD(d,"s")){x=E.c.P(d,0,t-1)
for(w=0;w<6;++w){t=C.dmc[w]
v=t.a
u=t.b
if(E.c.bD(x,v))return E.c.P(x,0,x.length-v.length)+u}d=x}t=d.length
return t>4&&E.c.bD(d,"e")?E.c.P(d,0,t-1):d},
coX:function coX(d){this.a=d}},C,H,L,G,F,M,D,K,I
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
A.acW.prototype={
gez(){return $.q_()},
eX(d){return A.elM(d)},
wb(d){var x=G.dp(d)
return G.h3(d,x,$.q_().b.j(0,x)||x==="&")},
FI(d){return E.c.bD(d,"ao")?B.f3(E.c.P(d,0,d.length-2))+"(?:aos?|oes|aes)":B.f3(d)+"s?"},
IW(d){var x=d.length
if(x<5||!E.c.bD(d,"s"))return E.o
return B.aG([E.c.P(d,0,x-1),A.djj(d)],y.N)},
td(d,e){return A.elL(d,e)},
Sh(d,e){return A.djk(d,e)},
OJ(d){var x,w=B.b("(?<![^ ])(?:(?:no |ao |a |em )?(?:dia )?(\\d{1,2}_?|primeiro|um|ultimo))(?![^ ])",!0,!1,!1).q(d)
if(w==null)x=null
else{x=w.b[1]
x.toString
x=A.LI(x)}return x},
gIT(){return $.dZe()},
gjY(d){return this.a},
gSi(){return this.b},
gQv(){return this.c},
gRT(){return this.d},
gQB(){return this.e},
gIy(){return this.r},
gS6(){return this.w},
gQp(){return this.x},
gP6(){return this.y},
gQE(){return this.z},
gPw(){return this.Q},
gQe(){return"categoria"},
gQw(){return this.at},
gSo(){return this.ax},
gH6(){return this.ay},
gQd(){return this.ch},
grk(){return this.CW},
gSu(){return this.cx},
gQA(){return this.cy},
gRl(){return C.dCc},
gHN(){return"com|em|no|na|de|do|da|desde|a_|ao|via|para|pra|pro|por|pelo|pela|entre|e|nao|tudo|ambos|todos|usando|,|\\.|!!?|@|^"},
gCh(){return"(?:a minha|o meu|a nossa|a|o|as|os|minha|meu|minhas|nossa|uma)"},
gRm(){return this.fr},
gFQ(){return"(?:revolut|mbway|n26|cgd|caixa geral(?: de depositos)?|caixa|bcp|millennium(?: bcp)?|bpi|santander|novo banco|montepio|activobank|activo bank|moey|bankinter|credito agricola|ctt|openbank|wise|vivid|bunq|klarna|nubank|nu|itau|bradesco|banco do brasil|bb|inter|banco inter|c6(?: bank)?|picpay|pic pay|mercado pago|pagbank|neon|sicredi|sicoob|pix|apple pay|google pay|paypal|pay pal|dinheiro|poupancas?|conta(?: [a-z]+)?|cartao(?: [a-z]+)?|mealheiro)"},
gSe(){return this.fy},
gPZ(){return this.go},
gIX(){return this.id},
gPy(){return this.k1},
gIw(){return this.k2},
gQy(){return this.k3},
gw3(){return this.k4},
gI7(){return"Gorjeta"},
gz1(){return this.p1},
gSw(){return this.p2},
gOQ(){return this.p3},
gS5(){return this.p4},
gQs(){return this.R8},
gO2(){return this.RG},
gyi(){return"de|do|da|desde"},
gw4(){return"a_|ao|para|pra|pro|ate"},
gys(){return"em|no|na|num|numa"},
gxG(){return this.x1},
gIS(){return this.x2},
gR4(){return this.xr},
gHB(){return this.y1},
gQ9(){return"(?:foi|foram|era|eram|eh|sao|custou|custaram|custava|ficou|ficaram|saiu|deu|paguei|vai|vao|tambem|poe|coloca|muda|passa|afinal)"},
gyx(){return this.aJ},
gjz(){return this.bc},
goQ(){return this.I},
gw8(){return this.ac},
gD5(){return this.ae},
gz3(){return this.ai},
gI5(){return this.al},
gHW(){return"(?:(?:o|a|os|as|do|da|dos|das|de|no|na|em|ao|a_|aquilo|que|meu|minha) )*"},
gRB(){return this.ar},
gGA(){return this.ag},
gR2(){return this.aA},
gNX(){return this.b6},
gC4(){return this.aN},
gHQ(){return this.ba},
gtN(d){return this.cZ},
gQx(){return this.cP},
gQz(){return this.cp},
gSt(){return this.cK},
gRe(){return this.b9},
gRd(){return this.b1},
gJ8(){return this.cJ},
gCX(){return this.d7},
gSd(){return this.d5},
gHt(){return this.aQ},
gHd(){return this.dz},
gPt(){return this.eE},
gID(){return this.dR},
gPd(){return this.ei},
gHF(){return this.R},
gQD(){return this.fj},
gQC(){return this.N},
gRW(){return this.ab},
gCk(){return this.X},
gRI(){return this.bN},
gzr(){return this.bs},
gvK(){return this.cl},
gQq(){return this.d2},
gQb(){return this.hx},
gCQ(){return this.eF},
gCf(){return this.e6},
gOm(){return this.eL},
gSs(){return this.dK},
gQo(){return this.ef},
gPa(){return this.hN}}
var z=a.updateTypes(["A<av>(cG,A<av>)","A<av>?(cG,A<av>)","r(av)","~(j,A<av>?(cG,A<av>))","A<av>(k,A<av>)","A<av>?(j,j,A<av>)","A<av>(e9,k,A<av>{start:Z?})","A<av>?(j,A<av>[k])","A<av>?(j?,j,A<av>)","A<av>?(av,Z?)","av?(k)","av(j,k)","j(j)"])
A.cMz.prototype={
$1(d){var x=this.a
return E.e.a3(B.el(B.J(x),B.Q(x),B.a9(x),0,0,0,0,0).dl(B.el(B.J(d),B.Q(d),B.a9(d),0,0,0,0,0)).a,864e8)},
$S:88}
A.cMZ.prototype={
$2(d,e){return B.c([G.eN(F.ce,G.fN(e),0,d,!1,"",!1,!1,!1,null,null,null,!1)],y.t)},
$S:z+4}
A.cMY.prototype={
$2(d,e){return this.a.bV(B.b("(?<![^ ])(?:"+d+")(?![^ ])",!0,!1,!1),e)},
$S:z+3}
A.cMB.prototype={
$2(d,e){return B.c([],y.t)},
$S:z+0}
A.cMC.prototype={
$2(d,e){return this.a.$2(2,e)},
$S:z+0}
A.cMD.prototype={
$2(d,e){return this.a.$2(1,e)},
$S:z+0}
A.cMO.prototype={
$2(d,e){return this.a.$2(-2,e)},
$S:z+0}
A.cMR.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+0}
A.cMS.prototype={
$2(d,e){return this.a.$2(-1,e)},
$S:z+0}
A.cMT.prototype={
$2(d,e){return B.c([],y.t)},
$S:z+0}
A.cMA.prototype={
$3(d,e,f){var x,w=this,v=B.aY(d,null)
if(v==null)v=1
if(E.c.a9(e,"mes")){x=w.c
return w.a.$2(w.b.$1(A.pO(B.J(x),B.Q(x)-v,B.a9(x))),f)}x=E.c.a9(e,"s")?v*7:v
return w.a.$2(x,f)},
$S:z+5}
A.cMU.prototype={
$2(d,e){var x=d.b,w=x[1]
w.toString
x=x[2]
x.toString
return this.a.$3(w,x,e)},
$S:z+1}
A.cMV.prototype={
$2(d,e){var x=d.b,w=x[1]
w.toString
x=x[2]
x.toString
return this.a.$3(w,x,e)},
$S:z+1}
A.cMW.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+0}
A.cMX.prototype={
$2(d,e){return this.b.$2(E.e.S(B.dE(this.a)-6,7),e)},
$S:z+0}
A.cME.prototype={
$2(d,e){var x=d.b,w=x[1]
if(w==null){x=x[2]
x.toString}else x=w
return this.a.$2(B.dE(this.b)-A.czk(x)+7,e)},
$S:z+0}
A.cMF.prototype={
$2(d,e){return this.a.$2(7,e)},
$S:z+0}
A.cMG.prototype={
$2(d,e){var x,w=d.b,v=w[1]
if(v==null){w=w[2]
w.toString}else w=v
x=E.e.S(A.czk(w)-B.dE(this.a),7)
w=x===0?-7:-x
return this.b.$2(w,e)},
$S:z+0}
A.cMH.prototype={
$2(d,e){return this.a.$2(-7,e)},
$S:z+0}
A.cMI.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+0}
A.cMJ.prototype={
$2(d,e){var x,w,v=this,u=d.b,t=u[2]
t.toString
x=A.LI(t)
if(x==null)return null
t=C.kv.h(0,u[3])
t.toString
u=u[4]
u=B.aY(u==null?"":u,null)
w=A.pO(u==null?B.J(v.a):u,t,x)
u=v.a
if(w.dY(u))w=A.pO(B.J(u)-1,t,x)
return v.b.$2(v.c.$1(w),e)},
$S:z+1}
A.cMK.prototype={
$1(d){return d.y!=null},
$S:z+2}
A.cML.prototype={
$2(d,e){var x=this.c
return this.a.$2(this.b.$1(A.pO(B.J(x),B.Q(x)-1,B.a9(x))),e)},
$S:z+0}
A.cMM.prototype={
$2(d,e){var x,w,v,u,t,s=d.b,r=C.kv.h(0,s[2])
r.toString
x=this.a
w=r>B.Q(x)?1:0
v=B.J(x)-w
u=s[1]
A:{if("meados"===u){s=B.ah(v,r,15,0,0,0,0)
break A}if("finais"===u||"final"===u||"fim"===u){s=B.ah(v,r+1,0,0,0,0,0)
break A}s=B.ah(v,r,1,0,0,0,0)
break A}t=this.b.$1(s)
return t>=0&&t<92?this.c.$2(t,e):null},
$S:z+1}
A.cMN.prototype={
$2(d,e){var x=d.b,w=x[1]
w.toString
w=B.aY(w,null)
if(w==null)w=1
x=x[2]
x.toString
x=E.c.a9(x,"s")?7:1
return this.a.$2(-w*x,e)},
$S:z+0}
A.cMP.prototype={
$2(d,e){var x,w,v,u=this.a,t=E.b.bq(u.a,E.b.gE(e)),s=d.b[1]
s.toString
x=B.b("^(?:segunda|quarta|quinta)$",!0,!1,!1)
if(x.b.test(s)&&e.length===1){w=t>0?u.a[t-1].c:""
u=B.b("^(?:a|o|minha|uma)$",!0,!1,!1)
if(u.b.test(w))return null}v=E.e.S(B.dE(this.b)-A.czk(s),7)
u=v===0?7:v
return this.c.$2(u,e)},
$S:z+1}
A.cMQ.prototype={
$2(d,e){var x,w,v=d.b[1]
v.toString
x=A.LI(v)
if(x==null)return null
v=this.a
w=A.pO(B.J(v),B.Q(v),x)
if(w.dY(v))w=A.pO(B.J(v),B.Q(v)-1,x)
return this.b.$2(this.c.$1(w),e)},
$S:z+1}
A.cwF.prototype={
$4$start(d,e,f,g){var x=G.fN(f),w=g==null,v=w?this.a:g
return B.c([G.eN(F.dy,x,0,0,!1,"",!1,!1,!1,null,null,new B.f6(d,e,v,null,!w),!1)],y.t)},
$3(d,e,f){return this.$4$start(d,e,f,null)},
$S:z+6}
A.cwA.prototype={
$2(d,e){return this.a.bV(B.b("(?<![^ ])(?:"+d+")(?![^ ])",!0,!1,!1),e)},
$S:z+3}
A.cww.prototype={
$3(d,e,f){var x=A.LI(d)
return x==null?null:this.a.$4$start(E.ay,f,e,A.dgB(this.b,x))},
$2(d,e){return this.$3(d,e,1)},
$S:z+7}
A.cw3.prototype={
$2(d,e){return B.c([G.eN(F.dy,G.fN(e),0,0,!1,"",!1,!0,!1,null,null,null,!1)],y.t)},
$S:z+0}
A.cw4.prototype={
$2(d,e){var x=d.b[1]
x.toString
return this.a.$2(x,e)},
$S:z+1}
A.cw5.prototype={
$2(d,e){var x=d.b,w=x[1]
if(w==null){x=x[2]
x.toString}else x=w
return this.a.$2(x,e)},
$S:z+1}
A.cw6.prototype={
$2(d,e){var x=d.b[1]
x.toString
return this.a.$2(x,e)},
$S:z+1}
A.cw7.prototype={
$2(d,e){return E.b.gE(e).c==="final"||E.b.gE(e).c==="fim"?null:this.a.$2("31",e)},
$S:z+1}
A.cw8.prototype={
$2(d,e){return this.a.$2("1",e)},
$S:z+1}
A.cw9.prototype={
$2(d,e){var x,w=d.b,v=w[3]
v.toString
x=w[1]
if(x==null){w=w[2]
w.toString}else w=x
return this.a.$3(v,e,B.ap(w,null))},
$S:z+1}
A.cwV.prototype={
$3(d,e,f){var x,w,v,u=C.kv.h(0,e)
u.toString
x=d==null?1:A.LI(d)
if(x==null)return null
w=this.a
v=A.pO(B.J(w),u,x)
if(v.dF(w))v=A.pO(B.J(w)+1,u,x)
return this.b.$4$start(E.bq,1,f,v)},
$S:z+8}
A.cwa.prototype={
$2(d,e){var x=d.b,w=x[1]
x=x[2]
x.toString
return this.a.$3(w,x,e)},
$S:z+1}
A.cwb.prototype={
$2(d,e){var x=d.b,w=x[1]
x=x[2]
x.toString
return this.a.$3(w,x,e)},
$S:z+1}
A.cwd.prototype={
$2(d,e){var x=d.b,w=x[1]
x=x[2]
x.toString
return this.a.$3(w,x,e)},
$S:z+1}
A.cwP.prototype={
$1(d){var x=this.a
return x.fd(B.cw(E.e.S(A.czk(d)-B.dE(x),7),0,0,0,0,0).a)},
$S:155}
A.cwe.prototype={
$2(d,e){var x=d.b,w=x[1]
if(w==null)w=x[2]
w=B.aY(w==null?"":w,null)
if(w==null)w=1
x=x[3]
x.toString
return this.a.$4$start(E.aL,w,e,this.b.$1(x))},
$S:z+0}
A.cwf.prototype={
$2(d,e){var x,w,v,u=this,t=d.b,s=t[1]
if(s==null){s=t[2]
s.toString}x=B.ap(s,null)
w=t[3]
A:{v="dias"===w
if(v&&x===15){t=u.a.$3(E.aL,2,e)
break A}if(v&&E.e.S(x,7)===0){t=u.a.$3(E.aL,E.e.a3(x,7),e)
break A}if(v){t=u.a.$3(E.dY,x,e)
break A}if("semanas"===w){t=u.a.$3(E.aL,x,e)
break A}if("meses"===w){t=u.a.$3(E.ay,x,e)
break A}t=u.a.$3(E.bq,x,e)
break A}return t},
$S:z+0}
A.cwg.prototype={
$2(d,e){return this.a.$2("(?:"+d+")",new A.cuO(this.b,e))},
$S:142}
A.cuO.prototype={
$2(d,e){var x=this.b
return this.a.$3(x.a,x.b,e)},
$S:z+0}
A.cwh.prototype={
$2(d,e){var x,w,v=d.b[1]
v.toString
x=A.LI(v)
w=E.b.gE(e).y
if(x==null||w==null||w.e)return null
return this.a.$4$start(w.a,w.b,e,A.dgB(this.b,x))},
$S:z+1}
A.cwi.prototype={
$2(d,e){var x=B.z(e).i("n<1>"),w=B.x(new B.n(e,new A.cuM(),x),x.i("w.E"))
if(w.length===0)return B.c([E.b.gE(e)],y.t)
x=B.a3(new B.n(w,new A.cuN(),B.z(w).i("n<1>")))
return B.c([x==null?E.b.gE(w):x],y.t)},
$S:z+0}
A.cuM.prototype={
$1(d){return d.y!=null},
$S:z+2}
A.cuN.prototype={
$1(d){return d.y.e},
$S:z+2}
A.cwI.prototype={
$0(){var x=this
return x.a.$2("%(?: [^ %]+){0,4}? "+x.b,new A.cwJ(x.c,x.d))},
$S:1}
A.cwJ.prototype={
$2(d,e){var x,w,v,u,t,s,r=this,q=E.b.gE(e).y
if(q==null)return null
x=d.b
w=x[3]
v=A.LI(w==null?"":w)
if(v==null)v=q.e?B.a9(q.c):1
if(x[2]!=null){w=r.a
u=B.ah(B.J(w),B.Q(w),B.a9(w)+1,0,0,0,0)}else if(x[6]!=null){w=r.a
u=A.pO(B.J(w),B.Q(w)+1,v)}else{w=C.kv.h(0,x[4])
w.toString
t=x[5]
s=B.aY(t==null?"":t,null)
t=s==null
u=A.pO(t?B.J(r.a):s,w,v)
if(t&&u.dF(r.a))u=A.pO(B.J(r.a)+1,w,v)}w=B.x(r.b.$4$start(q.a,q.b,B.c([E.b.gE(e)],y.t),u),y.D)
E.b.C(w,E.b.b_(e,1,e.length-x[1].split(" ").length))
return w},
$S:z+1}
A.cwj.prototype={
$2(d,e){var x=d.b[1].split(" ").length,w=B.x(E.b.dI(e,x),y.D)
E.b.C(w,B.bb(e,0,B.d5(x,"count",y.S),B.z(e).c))
return w},
$S:z+0}
A.cwr.prototype={
$2(d,e){var x=d.y
if(x==null||e==null)return null
return B.c([G.eN(F.dy,d.b,0,0,!1,"",!1,!1,!1,null,null,new B.f6(x.a,x.b,x.c,e,x.e),!1)],y.t)},
$S:z+9}
A.cwk.prototype={
$2(d,e){var x=E.b.gE(e),w=d.b[0]
w.toString
return this.a.$2(x,A.djk(E.c.a6(w,2),this.b))},
$S:z+1}
A.cwl.prototype={
$2(d,e){var x,w,v=d.b,u=v[1]
u.toString
x=B.ap(u,null)
u=E.b.gE(e).y
w=u==null?null:u.c
if(w==null)w=this.a
u=E.b.gE(e)
switch(v[2]){case"semanas":v=w.fd(B.cw(7*x-1,0,0,0,0,0).a)
break
case"anos":v=B.ah(B.J(w)+x,B.Q(w),B.a9(w)-1,0,0,0,0)
break
default:v=B.ah(B.J(w),B.Q(w)+x,B.a9(w)-1,0,0,0,0)
break}return this.b.$2(u,v)},
$S:z+1}
A.bcX.prototype={
$1(d){return B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bcY.prototype={
$1(d){return"a meias"},
$S:0}
A.bcZ.prototype={
$1(d){return"mudan\xe7a de \xf3leo"},
$S:0}
A.bd9.prototype={
$1(d){return"foram "},
$S:0}
A.bdk.prototype={
$1(d){var x=$.q_(),w=d.h(0,3)
w.toString
if(x.z.h(0,x.fY(w))==null){x=d.h(0,0)
x.toString}else{x=d.h(0,1)
if(x==null)x=d.h(0,2)
x="disso "+B.e(x)+" de "+B.e(d.h(0,3))}return x},
$S:0}
A.bdv.prototype={
$1(d){return"conta da \xe1gua "},
$S:0}
A.bdG.prototype={
$1(d){return B.e(d.h(0,1))+" outros "},
$S:0}
A.bdK.prototype={
$1(d){return"outros "},
$S:0}
A.bdL.prototype={
$1(d){return"o mesmo "},
$S:0}
A.bdM.prototype={
$1(d){return"apaga isso"},
$S:0}
A.bdN.prototype={
$1(d){return"apaga "+B.e(d.h(0,1))},
$S:0}
A.bd_.prototype={
$1(d){return""},
$S:0}
A.bd0.prototype={
$1(d){var x=$.q_(),w=d.h(0,2)
w.toString
if(x.z.h(0,x.fY(w))==null){x=d.h(0,0)
x.toString}else x="a "+B.e(d.h(0,2))+" mais "+B.e(d.h(0,1))
return x},
$S:0}
A.bd1.prototype={
$1(d){return"todos os meses no dia "},
$S:0}
A.bd2.prototype={
$1(d){return" "},
$S:0}
A.bd3.prototype={
$1(d){return" "},
$S:0}
A.bd4.prototype={
$1(d){return" "},
$S:0}
A.bd5.prototype={
$1(d){return" "},
$S:0}
A.bd6.prototype={
$1(d){return"apaga isso"},
$S:0}
A.bd7.prototype={
$1(d){return"apaga "+B.e(d.h(0,1))},
$S:0}
A.bd8.prototype={
$1(d){return"foram "},
$S:0}
A.bda.prototype={
$1(d){return"foram "},
$S:0}
A.bdb.prototype={
$1(d){return"n\xe3o, "},
$S:0}
A.bdc.prototype={
$1(d){return"outra vez"},
$S:0}
A.bdd.prototype={
$1(d){return", "+B.e(d.h(0,2))+" a "+B.e(d.h(0,1))+" cada"},
$S:0}
A.bde.prototype={
$1(d){return" "},
$S:0}
A.bdf.prototype={
$1(d){return"foram "},
$S:0}
A.bdg.prototype={
$1(d){return"apaga "+B.e(d.h(0,1))},
$S:0}
A.bdh.prototype={
$1(d){var x=$.q_(),w=d.h(0,1)
w.toString
if(x.z.h(0,x.fY(w))==null){x=d.h(0,0)
x.toString}else{x=d.h(0,1)
x.toString}return x},
$S:0}
A.bdi.prototype={
$1(d){return B.e(d.h(0,1))+" "},
$S:0}
A.bdj.prototype={
$1(d){return"n\xe3o, "},
$S:0}
A.bdl.prototype={
$1(d){return B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bdm.prototype={
$1(d){var x,w=$.q_(),v=d.h(0,1)
v.toString
x=w.z
if(x.h(0,w.fY(v))!=null){v=d.h(0,2)
v.toString
v=x.h(0,w.fY(v))==null
w=v}else w=!0
if(w){w=d.h(0,0)
w.toString}else w="n\xe3o era "+B.e(d.h(0,1))+", era "+B.e(d.h(0,2))
return w},
$S:0}
A.bdn.prototype={
$1(d){return"minha parte "},
$S:0}
A.bdo.prototype={
$1(d){return"disso "},
$S:0}
A.bdp.prototype={
$1(d){var x,w=$.q_(),v=d.h(0,1)
v.toString
x=w.z
if(x.h(0,w.fY(v))!=null){v=d.h(0,2)
v.toString
v=x.h(0,w.fY(v))==null
w=v}else w=!0
if(w){w=d.h(0,0)
w.toString}else w="n\xe3o era "+B.e(d.h(0,1))+", era "+B.e(d.h(0,2))
return w},
$S:0}
A.bdq.prototype={
$1(d){return"foi um reembolso"},
$S:0}
A.bdr.prototype={
$1(d){return"na volta outros "},
$S:0}
A.bds.prototype={
$1(d){return"apaga "+B.e(d.h(0,1))},
$S:0}
A.bdt.prototype={
$1(d){return"foram "},
$S:0}
A.bdu.prototype={
$1(d){return"p\xf5e-o "},
$S:0}
A.bdw.prototype={
$1(d){return B.e(d.h(0,0))+","},
$S:0}
A.bdx.prototype={
$1(d){return"outra vez"},
$S:0}
A.bdy.prototype={
$1(d){return"menos "+B.e(d.h(0,1))},
$S:0}
A.bdz.prototype={
$1(d){return B.e(d.h(0,4))+B.e(d.h(0,3))},
$S:0}
A.bdA.prototype={
$1(d){var x=d.h(0,3)
x.toString
return x},
$S:0}
A.bdB.prototype={
$1(d){var x=d.h(0,2)
x.toString
return x},
$S:0}
A.bdC.prototype={
$1(d){return B.e(d.h(0,1))+", "+B.e(d.h(0,2))},
$S:0}
A.bdD.prototype={
$1(d){var x=d.h(0,0)
x.toString
return E.c.F(x,B.b("\\s+(?:por|em)\\s+\\S+\\s+$",!0,!1,!1),"")+" por "},
$S:0}
A.bdE.prototype={
$1(d){return"foram "+B.e(d.h(0,2))},
$S:0}
A.bdF.prototype={
$1(d){return" "},
$S:0}
A.bdH.prototype={
$1(d){var x=d.h(0,1)
return", menos "+B.e(x==null?d.h(0,2):x)},
$S:0}
A.bdI.prototype={
$1(d){return"por "+B.e(d.h(0,2))},
$S:0}
A.bdJ.prototype={
$1(d){var x,w=$.q_(),v=d.h(0,2)
v.toString
x=w.z
if(x.h(0,w.fY(v))!=null){v=d.h(0,3)
v.toString
v=x.h(0,w.fY(v))==null
w=v}else w=!0
if(w){w=d.h(0,0)
w.toString}else w=B.e(d.h(0,2))+" "+B.e(d.h(0,4))+", "+B.e(d.h(0,3))+" "+B.e(d.h(0,5))
return w},
$S:0}
A.cN_.prototype={
$1(d){return B.e(d.h(0,1))+", "},
$S:0}
A.cN0.prototype={
$1(d){return"menos "+B.e(d.h(0,1))},
$S:0}
A.cN1.prototype={
$1(d){var x=d.h(0,1)
return"apaga "+B.e(x==null?d.h(0,2):x)},
$S:0}
A.cNc.prototype={
$1(d){return""},
$S:0}
A.cNn.prototype={
$1(d){return"eram "+B.e(d.h(0,1))},
$S:0}
A.cNy.prototype={
$1(d){return"apaga isso"},
$S:0}
A.cNA.prototype={
$1(d){var x=d.h(0,2)
x.toString
return", reembolso de "+A.mt(A.iq(x))},
$S:0}
A.cNB.prototype={
$1(d){return", dividido por "+B.e(d.h(0,1))},
$S:0}
A.cNC.prototype={
$1(d){var x,w=d.h(0,1)
w.toString
x=d.h(0,2)
x.toString
return A.d0_(d,w,x,"")},
$S:0}
A.cND.prototype={
$1(d){var x=d.h(0,2)
x.toString
return"paguei "+A.mt(A.iq(x))},
$S:0}
A.cNE.prototype={
$1(d){var x=d.h(0,2)
x.toString
return A.mt(A.iq(x))},
$S:0}
A.cN2.prototype={
$1(d){var x=d.h(0,1)
x.toString
return x},
$S:0}
A.cN3.prototype={
$1(d){var x,w=d.h(0,2)
w.toString
x=$.q_()
if(x.z.h(0,x.fY(w))!=null)w=", reembolso "+B.e(d.h(0,2))+" "
else{w=d.h(0,0)
w.toString}return w},
$S:0}
A.cN4.prototype={
$1(d){return B.e(d.h(0,1))+", "},
$S:0}
A.cN5.prototype={
$1(d){var x,w=d.h(0,1)
w.toString
x=$.q_()
if(x.z.h(0,x.fY(w))!=null){w=d.h(0,0)
w.toString}else{w=d.h(0,2)
w.toString
w=", menos "+A.mt(A.iq(w))}return w},
$S:0}
A.cN6.prototype={
$1(d){return""},
$S:0}
A.cN7.prototype={
$1(d){return B.e(d.h(0,1))+B.e(d.h(0,3))+", dividido por "+B.e(d.h(0,2))},
$S:0}
A.cN8.prototype={
$1(d){return"dividido por "+B.e(d.h(0,1))},
$S:0}
A.cN9.prototype={
$1(d){var x=d.h(0,1)
x.toString
return", menos "+A.mt(A.iq(x))},
$S:0}
A.cNa.prototype={
$1(d){return"deu-me "},
$S:0}
A.cNb.prototype={
$1(d){return"a minha parte foi "},
$S:0}
A.cNd.prototype={
$1(d){return", a meias"},
$S:0}
A.cNe.prototype={
$1(d){return B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.cNf.prototype={
$1(d){return"apaga isso"},
$S:0}
A.cNg.prototype={
$1(d){return"foram "},
$S:0}
A.cNh.prototype={
$1(d){var x=d.h(0,1)
x.toString
return", "+A.mt(A.iq(x))+" disso de "},
$S:0}
A.cNi.prototype={
$1(d){var x,w=d.h(0,1)
w.toString
w=A.iq(w)
x=d.h(0,2)
x.toString
return A.mt(w*(100+B.ap(x,null))/100)},
$S:0}
A.cNj.prototype={
$1(d){return"paguei"},
$S:0}
A.cNk.prototype={
$1(d){var x=d.h(0,3)
x.toString
return A.mt(A.iq(x))},
$S:0}
A.cNl.prototype={
$1(d){var x=d.h(0,1)
x.toString
return", dividido por "+(A.dfz(x)+1)},
$S:0}
A.cNm.prototype={
$1(d){return", a meias"},
$S:0}
A.cNo.prototype={
$1(d){return", dividido por "+(E.c.a9(d.h(0,1).toLowerCase(),"t")?3:4)},
$S:0}
A.cNp.prototype={
$1(d){var x=d.h(0,3)
x.toString
return A.mt(A.iq(x))+B.e(d.h(0,2))},
$S:0}
A.cNq.prototype={
$1(d){var x,w,v=B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(?:e|j\xe1|mas|para|pra|s\xf3\\s+que)(?![a-z\xe0-\xf6\xf8-\xff])|devolv",!1,!1,!1),u=d.h(0,0)
u.toString
u=E.c.a6(u,d.h(0,1).length)
x=!1
if(v.b.test(u)){v=B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(?:av\xf3s?|av\xf4s?|v\xf3|v\xf4|pais?|m\xe3e|tios?|tias?|empresa|patr\xe3o|chefe)(?![a-z\xe0-\xf6\xf8-\xff])|(?<![a-z\xe0-\xf6\xf8-\xff])(?:recebi|ganhei|sal\xe1rio|ordenado|irs|finan\xe7as|reforma|pens\xe3o|cada|toda|por\\s+m\xeas|todos\\s+os\\s+meses)(?![a-z\xe0-\xf6\xf8-\xff])",!1,!1,!1)
u=d.gQ0()
if(!v.b.test(u)){v=d.h(0,4)
v.toString
v=A.iq(v)
u=d.h(0,1)
u.toString
u=v*5>=A.iq(u)
v=u}else v=x}else v=x
if(v){v=d.h(0,1)
v.toString
u=d.h(0,4)
u.toString
x=d.h(0,3)
if(x==null)x=""
w=$.q_()
if(w.z.h(0,w.fY(x))!=null)x=B.e(d.h(0,2))+" "+B.e(d.h(0,3))
else{x=d.h(0,2)
x.toString}x=A.d0_(d,v,u,x)
v=x}else{v=d.h(0,0)
v.toString}return v},
$S:0}
A.cNr.prototype={
$1(d){var x=B.b("menos|desconto|promo\xe7\xe3o",!0,!1,!1),w=d.h(0,0).toLowerCase()
if(!x.b.test(w)){x=B.b("com\\s+\\d\\d?\\s*(?:%|por\\s*cento)$",!0,!1,!1)
w=d.h(0,0).toLowerCase()
x=x.b.test(w)}else x=!0
if(x){x=d.h(0,1)
x.toString
x=A.iq(x)
w=d.h(0,2)
w.toString
w=A.mt(x*(100-B.ap(w,null))/100)
x=w}else{x=d.h(0,0)
x.toString}return x},
$S:0}
A.cNs.prototype={
$1(d){var x,w=d.h(0,1)
w.toString
x=d.h(0,2)
if(x==null)x=d.h(0,3)
x.toString
return A.d0_(d,w,x,"")},
$S:0}
A.cNt.prototype={
$1(d){return"menos "},
$S:0}
A.cNu.prototype={
$1(d){var x,w,v=d.h(0,2)
v.toString
v=A.iq(v)
x=d.h(0,1)
x.toString
x=A.iq(x)
w=d.h(0,1)
w.toString
if(Math.abs(v-x)<A.iq(w)*0.7){v=d.h(0,2)
v.toString
v=A.mt(A.iq(v))}else{v=d.h(0,0)
v.toString}return v},
$S:0}
A.cNv.prototype={
$1(d){var x,w,v=d.h(0,1)
v.toString
v=A.iq(v)
x=d.h(0,2)
x.toString
x=A.iq(x)
w=d.h(0,4)
w.toString
if(Math.abs(v-x-A.iq(w))<0.005){v=d.h(0,2)
v.toString
v=A.mt(A.iq(v))
x=d.h(0,3)
w=d.h(0,4)
w.toString
w=", "+v+" "+B.e(x)+", "+A.mt(A.iq(w))+" "+B.e(d.h(0,5))
v=w}else{v=d.h(0,0)
v.toString}return v},
$S:0}
A.cNw.prototype={
$1(d){return B.e(d.h(0,1))+", "+B.e(d.h(0,2))+" a "+B.e(d.h(0,3))+" cada"},
$S:0}
A.cNx.prototype={
$1(d){var x,w=d.h(0,1)
w.toString
w=A.iq(w)
x=d.h(0,2)
x.toString
return A.mt(w/A.dfz(x))},
$S:0}
A.cNz.prototype={
$1(d){var x=d.h(0,1)
x.toString
return A.mt(A.iq(x)/2)},
$S:0}
A.czc.prototype={
$1(d){var x=this.a
return d<x.length?x[d]:""},
$S:43}
A.cqK.prototype={
$1(d){return"Five_Guys"},
$S:0}
A.cqL.prototype={
$1(d){return"Trading_212"},
$S:0}
A.cqM.prototype={
$1(d){return"100_Montaditos"},
$S:0}
A.cqN.prototype={
$1(d){return"Office_365"},
$S:0}
A.cqO.prototype={
$1(d){return"App_99"},
$S:0}
A.cqP.prototype={
$1(d){return"multibanco"},
$S:0}
A.cqQ.prototype={
$1(d){var x=d.h(0,0)
x.toString
if(E.c.j(x,"al")||d.h(0,0)[0]!=="1")x="sal\xe1rio"
else{x=d.h(0,0)
x.toString}return x},
$S:0}
A.cqR.prototype={
$1(d){return"no Dia_Super"},
$S:0}
A.cqT.prototype={
$1(d){return"no Extra_Super"},
$S:0}
A.cqU.prototype={
$1(d){return B.e(d.h(0,1))+"Nos_tv"},
$S:0}
A.cqV.prototype={
$1(d){return B.e(d.h(0,1))+B.e(d.h(0,2))+"_tel"},
$S:0}
A.cqW.prototype={
$1(d){return B.e(d.h(0,1))+"_"+B.e(d.h(0,2))+"_"+B.e(d.h(0,3))},
$S:0}
A.cqX.prototype={
$1(d){return""},
$S:0}
A.cqY.prototype={
$1(d){var x=d.h(0,1)
x.toString
return x},
$S:0}
A.cqZ.prototype={
$1(d){return"dinheiro_ "},
$S:0}
A.cr_.prototype={
$1(d){return"com cart\xe3o"},
$S:0}
A.cr0.prototype={
$1(d){return"MBWay"},
$S:0}
A.cr1.prototype={
$1(d){return"caf\xe9_da_manh\xe3"},
$S:0}
A.cr3.prototype={
$1(d){return"Banco_alimentar"},
$S:0}
A.cr4.prototype={
$1(d){return" "},
$S:0}
A.cr5.prototype={
$1(d){return B.e(d.h(0,1))+B.e(d.h(0,2))+"feira"},
$S:0}
A.cr6.prototype={
$1(d){return" "},
$S:0}
A.cr7.prototype={
$1(d){return" "},
$S:0}
A.cr8.prototype={
$1(d){return" "},
$S:0}
A.cr9.prototype={
$1(d){return"50 c\xeantimos"},
$S:0}
A.cra.prototype={
$1(d){return" "},
$S:0}
A.crb.prototype={
$1(d){return"a meias"},
$S:0}
A.crc.prototype={
$1(d){return B.e(d.h(0,1))+" x de "+B.e(d.h(0,2))+" euros"},
$S:0}
A.cre.prototype={
$1(d){return"por m\xeas"},
$S:0}
A.crf.prototype={
$1(d){return"almo\xe7o"},
$S:0}
A.crg.prototype={
$1(d){return"jantar"},
$S:0}
A.crh.prototype={
$1(d){return"lanche"},
$S:0}
A.cri.prototype={
$1(d){return"abastecer"},
$S:0}
A.crj.prototype={
$1(d){return"estacionamento"},
$S:0}
A.crk.prototype={
$1(d){return"Nos_tv"},
$S:0}
A.cmL.prototype={
$1(d){var x,w=d.h(0,2).toLowerCase(),v=d.h(0,1)
if(w==="nos")x="nos_"
else x=E.c.a9(w,"m")?"me":w
return B.e(v)+" "+x},
$S:0}
A.cmM.prototype={
$1(d){return B.e(d.h(0,1))+"_o"},
$S:0}
A.cNF.prototype={
$1(d){return B.e(d.h(0,1))+","+B.e(d.h(0,2))+"\u20ac"},
$S:0}
A.cNG.prototype={
$2(d,e){var x=this.a
return x.a=B.ao(x.a,d,e,null)},
$S:1316}
A.czK.prototype={
$1(d){return d>=0&&d<this.a.length?this.a[d].c:""},
$S:43}
A.czT.prototype={
$1(d){var x,w=!1
if(d>=0){x=this.a
if(d<x.length){w=x[d]
w=w.a===F.T&&w.e!=null}}return w?this.a[d]:null},
$S:z+10}
A.czO.prototype={
$2(d,e){return G.eN(F.T,d,e,0,!1,"",!0,!1,!1,null,null,null,!0)},
$S:z+11}
A.coX.prototype={
$0(){var x,w,v,u,t=this.a,s=E.c.bq(t,":")+1,r=B.c(E.c.a6(t,s).split(","),y.s)
t=E.c.P(t,0,s)
x=B.x(r,y.N)
for(w=r.length,v=0;v<r.length;r.length===w||(0,B.o)(r),++v){u=r[v]
if(B.eq(u,"-",0))x.push(B.B(u,"-"," "))}return t+E.b.a8(x,",")},
$S:51};(function installTearOffs(){var x=a._static_1
x(A,"elN","djj",12)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.j4,[A.cMz,A.cMA,A.cMK,A.cwF,A.cww,A.cwV,A.cwP,A.cuM,A.cuN,A.bcX,A.bcY,A.bcZ,A.bd9,A.bdk,A.bdv,A.bdG,A.bdK,A.bdL,A.bdM,A.bdN,A.bd_,A.bd0,A.bd1,A.bd2,A.bd3,A.bd4,A.bd5,A.bd6,A.bd7,A.bd8,A.bda,A.bdb,A.bdc,A.bdd,A.bde,A.bdf,A.bdg,A.bdh,A.bdi,A.bdj,A.bdl,A.bdm,A.bdn,A.bdo,A.bdp,A.bdq,A.bdr,A.bds,A.bdt,A.bdu,A.bdw,A.bdx,A.bdy,A.bdz,A.bdA,A.bdB,A.bdC,A.bdD,A.bdE,A.bdF,A.bdH,A.bdI,A.bdJ,A.cN_,A.cN0,A.cN1,A.cNc,A.cNn,A.cNy,A.cNA,A.cNB,A.cNC,A.cND,A.cNE,A.cN2,A.cN3,A.cN4,A.cN5,A.cN6,A.cN7,A.cN8,A.cN9,A.cNa,A.cNb,A.cNd,A.cNe,A.cNf,A.cNg,A.cNh,A.cNi,A.cNj,A.cNk,A.cNl,A.cNm,A.cNo,A.cNp,A.cNq,A.cNr,A.cNs,A.cNt,A.cNu,A.cNv,A.cNw,A.cNx,A.cNz,A.czc,A.cqK,A.cqL,A.cqM,A.cqN,A.cqO,A.cqP,A.cqQ,A.cqR,A.cqT,A.cqU,A.cqV,A.cqW,A.cqX,A.cqY,A.cqZ,A.cr_,A.cr0,A.cr1,A.cr3,A.cr4,A.cr5,A.cr6,A.cr7,A.cr8,A.cr9,A.cra,A.crb,A.crc,A.cre,A.crf,A.crg,A.crh,A.cri,A.crj,A.crk,A.cmL,A.cmM,A.cNF,A.czK,A.czT])
x(B.lT,[A.cMZ,A.cMY,A.cMB,A.cMC,A.cMD,A.cMO,A.cMR,A.cMS,A.cMT,A.cMU,A.cMV,A.cMW,A.cMX,A.cME,A.cMF,A.cMG,A.cMH,A.cMI,A.cMJ,A.cML,A.cMM,A.cMN,A.cMP,A.cMQ,A.cwA,A.cw3,A.cw4,A.cw5,A.cw6,A.cw7,A.cw8,A.cw9,A.cwa,A.cwb,A.cwd,A.cwe,A.cwf,A.cwg,A.cuO,A.cwh,A.cwi,A.cwJ,A.cwj,A.cwr,A.cwk,A.cwl,A.cNG,A.czO])
x(B.nQ,[A.cwI,A.coX])
w(A.acW,D.r1)})()
B.wL(b.typeUniverse,JSON.parse('{"acW":{"r1":[]}}'))
var y=(function rtii(){var x=B.a5
return{I:x("X<j,k>"),X:x("F<cV>"),s:x("F<j>"),t:x("F<av>"),a:x("+(cV,j(dZ))"),g:x("cV"),F:x("cG"),N:x("j"),D:x("av"),i:x("kx"),S:x("k")}})();(function constants(){var x=a.makeConstList
C.euI=new B.d(F.cM,"(?:a )?minha parte d[oa]s?(?= )")
C.elx=new B.d(F.fV,"(?:eu )?(?:s\xf3 )?(?:paguei|pago|pus) (?:s\xf3 )?{f} (?:da conta(?: d[aeo])?|do total(?: de)?)")
C.eA8=new B.d(F.cM,"a conta(?: (?:foi|eram|era|s\xe3o|deu|de|em)(?= )| d[ao](?= (?:restaurante|bar|jantar|almo\xe7o|caf\xe9|hotel|supermercado|mercado|churrasco|noite)))?(?! d[aeo] )")
C.evk=new B.d(F.iG,"encomenda (?:d[ao]|n[ao])(?= )")
C.efK=new B.d(F.cM,"(?:j\xe1 )?(?:com|depois d) ?o desconto(?: de {s})?(?= ?$)")
C.e7e=new B.d(F.du,"(?:(?:e|no fim|no final|mas|com|j\xe1|agora) )*(?:com o desconto|com a promo\xe7\xe3o|com o vale|com (?:o )?(?:cup\xe3o|cupom)|no fim|no final|ficou em|ficaram em|ficou por|ficaram por|saiu por|sa\xedram por|deixaram-me por|fizeram-me por|disse para ficar com|disse pra ficar com)(?: (?:foram|s\xe3o|paguei|ficou|por|em))* {s}")
C.ekD=new B.d(F.du,"(?:e |no fim )?(?:paguei|custou-me|ficou em) (?:s\xf3 )?{s}(?=$)(?<=(?:%|por cento|desconto|promo\xe7\xe3o)[^\\d]*\\d[\\d.,]*(?: ?(?:\u20ac|euros?|reais))?)")
C.ebF=new B.d(F.el,"(?:(?:com|e|tinha|menos|a) )*{f} (?:de desconto|a menos)")
C.e7x=new B.d(F.el,"(?:a|por|com) {f} do pre\xe7o")
C.eyv=new B.d(F.el,"(?:(?:e|com|tinha|tinham|havia|menos|fizeram-me|fizeram|me|tiraram-me|tiraram|abateram|deram-me|era|estavam?|a|em|desconto|de|um) )*{p} ?(?:%|por cento)(?: (?:de desconto|de promo\xe7\xe3o|a menos|menos))?(?! (?:de (?:gorjeta|iva|servi\xe7o)|a mais))")
C.ezE=new B.d(F.lM,"(?:(?:e|mais|com|deixei|deix\xe1mos|dei|um) )*{p} ?(?:%|por cento) (?:de gorjeta|de servi\xe7o|a mais)")
C.eiF=new B.d(F.fW,"(?:(?:e|com|usei|usando|tinha|tive|menos|um|o|uns|me|fizeram-me|fizeram|tiraram-me|tiraram|abateram-me|abateram|deram-me|descontaram) )+(?:(?:vale|cup\xe3o|cupom|desconto|cart\xe3o presente|cart\xe3o oferta|cashback)(?: de)? {s}|{s} (?:de|do|em|no|com o|com um) (?:desconto|vale|cup\xe3o|cupom|cart\xe3o|tal\xe3o|cashback|pontos|seguro|seguradora))")
C.ev0=new B.d(F.fW,"(?:e |mas )?(?:abateram-me|abateram|tiraram-me|tiraram|descontaram-me|descontaram) {s}")
C.e6f=new B.d(F.k_,"(?:mas |que )?(?:(?:antes|normalmente|originalmente|em vez de|a etiqueta dizia|etiqueta dizia|o pre\xe7o era) )+(?:(?:custavam?|valiam?|estavam?|eram?|a) )*{s}")
C.e4g=new B.d(F.fX,"(?:(?:e|mais|deixei|deix\xe1mos|dei|com) )*{s} (?:de|para a|pra|em) (?:gorjeta|portes|envio|entrega|frete)")
C.ejP=new B.d(F.cL,"(?:(?:e|mas|depois) )*(?:cada um d)?(?:(?:os|as) )?(?:meus |minhas )?{n} (?:amig[oa]s|colegas|irm\xe3os|irm\xe3s|prim[oa]s|companheir[oa]s|vizinh[oa]s) (?:(?:devolvem-me|devolveram-me|devolveu-me|d\xe3o-me|d\xe1-me|deram-me|deu-me|devem-me|deve-me|pagou-me|pagaram-me|paga-me|pagam-me|me (?:devolvem|devolveram|devolveu|d\xe3o|d\xe1|deram|deu|devem|deve|pagou|pagaram))|(?:pagam?|pagou|pagaram|p\xf5e|p\xf5em|p\xf4s|puseram|cobre|cobrem|devolvem?|devolveu|devolveram|devem?|deu|deram|d\xe3o|d\xe1|mandou|transferiu|passou|contribuiu com|entrou com|reembolsa|reembolsou)) (?:s\xf3 )?{s}(?: cada(?: uma?)?)?")
C.eb2=new B.d(F.cL,"(?:(?:e|mas|depois) )*(?<g>(?:[oa] )?[a-z\xe0-\xff]+ e (?:[oa] )?(?!eu)[a-z\xe0-\xff]+) (?:(?:devolvem-me|devolveram-me|devolveu-me|d\xe3o-me|d\xe1-me|deram-me|deu-me|devem-me|deve-me|pagou-me|pagaram-me|paga-me|pagam-me|me (?:devolvem|devolveram|devolveu|d\xe3o|d\xe1|deram|deu|devem|deve|pagou|pagaram))|(?:pagam?|pagou|pagaram|p\xf5e|p\xf5em|p\xf4s|puseram|cobre|cobrem|devolvem?|devolveu|devolveram|devem?|deu|deram|d\xe3o|d\xe1|mandou|transferiu|passou|contribuiu com|entrou com|reembolsa|reembolsou)) {s} cada(?: uma?)?")
C.eih=new B.d(F.iF,"(?:e )?(?:(?:deram-me|devolveram-me|recebi|sobraram|sobraram-me|me deram|me devolveram|tive) {s} (?:de troco|de volta(?! d[aeo] ))|(?:o )?troco(?: (?:foi|foram|de|deu))? {s}|{s} de (?:troco|volta))")
C.etn=new B.d(F.em,"(?:e )?(?:paguei|pago|pagando) com (?:(?:uma nota|uma) de )?{s}(?= ?$)")
C.et4=new B.d(F.em,"(?:e )?(?:paguei|dei|dei-lhe|pagando) (?:com )?(?:(?:uma nota|uma) de )?{s}(?= ?,|(?: (?:em|n[oa]|(?<=dei[^,]*)pel[oa]) (?:[oa] )?[a-z\xe0-\xff]+)? ?,)")
C.eeY=new B.d(F.cM,"(?:e )?cada um (?:pagou|paga|p\xf4s) (?:o seu|a sua(?: parte)?)(?=.*\\d)")
C.e_h=new B.d(F.cz,"(?:(?:e|mas|a mim|eu|s\xf3|disso) )*(?:pago eu s\xf3|tocam-me|toca-me|tocou-me|calhou-me|coube-me|me toca|(?:d\xe1|deu)(?= \\S+(?: (?:euros|reais))? (?:a|para|por|cada))|(?:a )?minha parte(?: (?:\xe9|era|s\xe3o|foram|foi|eram))?|paguei s\xf3|pago s\xf3|pus s\xf3|s\xf3 paguei|s\xf3 pago|s\xf3 pus|eu paguei|eu pus|eu pago|fiquei com|entrei com) {s}(?: (?:a cada(?: um)?|cada(?: um)?|por cabe\xe7a|por pessoa|para cada(?: um)?))?")
C.ebL=new B.d(F.cz,"(?:e )?cada um (?:pagou |paga |p\xf4s |deu )?{s}")
C.e9w=new B.d(F.cz,"(?:a |s\xe3o )?{s} (?:por cabe\xe7a|por pessoa|a cada um|para cada um|s\xe3o meus|\xe9 meu)")
C.er_=new B.d(F.fV,"(?:(?:e|mas|eu|s\xf3|a minha parte|\xe9|era|pago|paguei|convidei|pus) )*{f} (?:\xe9 meu|\xe9 minha|era minha|calha-me|toca-me)")
C.eew=new B.d(F.iE,"(?:e |mas )?(?:{who} (?:me )?(?:pagam?|pagou|pagaram|p\xf5e|p\xf4s|d\xe1|deu|cobre|devolve|devolveu|deve|fica com|ficou com|paga-me|devolveu-me|deu-me|d\xe1-me) {f}|{f} (?:(?:quem )?paga|pagou|\xe9|era|fica para|foi) (?:d[oa] )?(?!meu|minha)(?:[oa] )?(?:(?:meu|minha) )?[a-z\xe0-\xff]+)")
C.eaP=new B.d(F.fV,"(?:(?:e|mas|eu|s\xf3|a minha parte|\xe9|era|pago|paguei|convidei|pus) )*{f}(?: d[aeo](?= )|(?= ?,| ?$| \\d))(?! (?:quilo|kilo|litro|hora|pre\xe7o|desconto))")
C.ekp=new B.d(F.cL,"(?:(?:e|mas|depois|s\xf3 que|j\xe1) )*(?:(?:(?<p>{who}) )?(?:devolvem-me|devolveram-me|devolveu-me|d\xe3o-me|d\xe1-me|deram-me|deu-me|devem-me|deve-me|pagou-me|pagaram-me|paga-me|pagam-me|me (?:devolvem|devolveram|devolveu|d\xe3o|d\xe1|deram|deu|devem|deve|pagou|pagaram)) (?:j\xe1 )?{s}(?: de volta)?|{who} (?:j\xe1 )?(?:me )?(?:pagam?|pagou|pagaram|p\xf5e|p\xf5em|p\xf4s|puseram|cobre|cobrem|devolvem?|devolveu|devolveram|devem?|deu|deram|d\xe3o|d\xe1|mandou|transferiu|passou|contribuiu com|entrou com|reembolsa|reembolsou) {s})")
C.es3=new B.d(F.cL,"(?:e |mas )?(?:{s} (?:s\xe3o|eram|foram) (?:d[oa]|de|para) (?!mim)(?<p>{who})(?= ?,|$)|menos {s} (?:que )?(?:paga|cobre|p\xf4s|pagou) {who})")
C.edd=new B.d(M.o7,"(?:e )?(?:(?:a )?(?:divid|partilh|rach)[a-z\xe0-\xff]+ )?com (?:(?:os|as) )?(?:(?:meus|minhas|outros|outras|uns|mais) )*{n} (?:amig[oa]s|colegas|prim[oa]s|irm\xe3os|irm\xe3s|pessoas|companheir[oa]s)")
C.ecv=new B.d(F.fY,"(?:(?:e|a|foi|para|pra|que) )*(?:(?:divid|reparti|partilh|rach|compartilh)[a-z\xe0-\xff]+ |pag\xe1mos |pagamos )?(?:a meias )?(?:(?:entre|por|(?<=(?:[ai]d[oa]s?|mos|dir) )em) (?:(?:os|as|n\xf3s) )?|(?<=(?:mos|dir) )(?:os|as) ){n}(?: (?:partes|pessoas|irm\xe3os|irm\xe3s|amig[oa]s))?(?= ?,| ?$)")
C.ebn=new B.d(F.en,"(?:para|pra) {n}(?= \\d)")
C.eae=new B.d(F.en,"(?:e )?(?:\xe9ramos|somos|fomos|est\xe1vamos) {n}(?: pessoas)?|{n} pessoas")
C.eoe=new B.d(F.eo,"(?:(?:e|pag\xe1mos|pagamos|pago|foi|vai|fomos|tudo) )*(?:a meias|a dividir|(?:cada um|cada qual) (?:o seu|a sua parte)|metade cada(?: um)?|{who} (?:paga|pagou|p\xf4s|devolveu|me pagou) a (?:sua parte|parte d(?:ele|ela))|dividimos|dividido|dividida|repartimos|partilh\xe1mos|partilhamos|partilhado|rachamos|rach\xe1mos|rachado|dividi|rachei|partilhei)(?: (?:entre todos|a conta|tudo))?")
C.ews=new B.d(F.e3,"(?:com|entre) (?!(?:cart\xe3o|dinheiro|um|uma|os|as|mb|mbway|pix|paypal|desconto) ?)(?:[oa] )?(?:(?:meu|minha) )?[a-z\xe0-\xff]+(?:, ?(?:[oa] )?[a-z\xe0-\xff]+)*(?: e (?!eu)(?:[oa] )?(?:(?:meu|minha) )?[a-z\xe0-\xff]+)?")
C.epC=new B.d(F.iG,"(?:que )?(?:custavam?|valiam?|marcava)(?: (?:a|em))?(?= {s})")
C.cCB=x([C.euI,C.elx,C.eA8,C.evk,C.efK,C.e7e,C.ekD,C.ebF,C.e7x,C.eyv,C.ezE,C.eiF,C.ev0,C.e6f,C.e4g,C.ejP,C.eb2,C.eih,C.etn,C.et4,C.eeY,C.e_h,C.ebL,C.e9w,C.er_,C.eew,C.eaP,C.ekp,C.es3,C.edd,C.ecv,C.ebn,C.eae,C.eoe,C.ews,C.epC],B.a5("F<+(fQ,j)>"))
C.cPM=x(["","","dois","tr\xeas","quatro","cinco","seis","sete","oito","nove","dez"],y.s)
C.eui=new B.d("oe","ao")
C.emo=new B.d("ae","ao")
C.emp=new B.d("ai","al")
C.eoI=new B.d("ei","el")
C.eum=new B.d("oi","ol")
C.etK=new B.d("n","m")
C.dmc=x([C.eui,C.emo,C.emp,C.eoI,C.eum,C.etK],B.a5("F<+(j,j)>"))
C.ctx=x(["konto","giro","banco","conta","account","bank","checking"],y.s)
C.d4C=x(["conta corrente","conta a ordem","conta a_ ordem","conta do banco","conta bancaria","conta","banco","conta ordenado","conta principal","conta salario","cartao de debito","cartao","debito"],y.s)
C.dVH=new D.fU("main","account_balance_rounded",C.ctx,C.d4C)
C.cvN=x(["bargeld","bar","dinheiro","cash","numerario","carteira"],y.s)
C.dbS=x(["dinheiro","numerario","cash","carteira","dinheiro vivo","dinheiro na mao","especie","porta moedas","notas"],y.s)
C.dVx=new D.fU("cash","mdi_cash",C.cvN,C.dbS)
C.deP=x(["tagesgeld","spar","poupan","saving","mealheiro","cofrinho"],y.s)
C.cz4=x(["conta poupanca","conta de poupanca","conta poupancas","poupanca","poupancas","mealheiro","cofrinho","porquinho","cofre","caixinha"],y.s)
C.dVN=new D.fU("savings","",C.deP,C.cz4)
C.cG7=x(["paypal","pay pal","conta paypal","conta do paypal"],y.s)
C.dVy=new D.fU("paypal","",L.mf,C.cG7)
C.cOd=x(["cartao de credito","credito","visa","mastercard"],y.s)
C.dVR=new D.fU("credit","",I.Mx,C.cOd)
C.cXG=x(["depot","broker","acoes","investimento","corretora","etf"],y.s)
C.cG_=x(["corretora","conta de investimento","investimentos","depot"],y.s)
C.dVB=new D.fU("stocks","",C.cXG,C.cG_)
C.dCc=x([C.dVH,C.dVx,C.dVN,C.dVy,C.dVR,C.dVB],B.a5("F<fU>"))
C.eCf=new B.ax(["food","Supermercado",35,"supermercado, super, mercearia, alimenta\xe7\xe3o, comida, compras do m\xeas, mercado, feira, compras de casa, despensa"])
C.eC4=new B.ax(["eat","Restaurantes",16,"restaurantes, restaurante, comer fora, bares, bares e restaurantes, caf\xe9s, caf\xe9, refei\xe7\xf5es, lanches, delivery"])
C.eEC=new B.ax(["care","Drogaria",14,"drogaria, higiene, beleza, cosm\xe9tica, cosm\xe9ticos, cuidados pessoais, perfumaria, higiene pessoal"])
C.eBJ=new B.ax(["hair","Cabeleireiro",25,"cabeleireiro, barbeiro, cabelo, sal\xe3o, barbearia"])
C.eBE=new B.ax(["clothes","Roupa",45,"roupa, roupas, moda, vestu\xe1rio"])
C.eEL=new B.ax(["shoes","Sapatos",65,"sapatos, cal\xe7ado, cal\xe7ados, t\xe9nis, t\xeanis"])
C.eC1=new B.ax(["jewelry","Joias",60,"joias, joalharia, joalheria, acess\xf3rios"])
C.eBW=new B.ax(["tech","Tecnologia",60,"tecnologia, eletr\xf3nica, eletr\xf4nica, eletr\xf4nicos, inform\xe1tica, computador, t\xe9cnica"])
C.eDT=new B.ax(["phone","Telem\xf3vel",20,"telem\xf3vel, celular, telefone, net e telem\xf3vel, telecomunica\xe7\xf5es"])
C.eDB=new B.ax(["photo","Fotografia",80,"fotografia, fotos, c\xe2mara, c\xe2mera"])
C.eDa=new B.ax(["gaming","Videojogos",45,"videojogos, jogos, videogames, games"])
C.eCT=new B.ax(["office","Escrit\xf3rio",15,"escrit\xf3rio, trabalho, papelaria"])
C.eCx=new B.ax(["school","Estudos",30,"estudos, escola, universidade, faculdade, educa\xe7\xe3o, forma\xe7\xe3o, cursos, explica\xe7\xf5es"])
C.eCW=new B.ax(["books","Livros",15,"livros, leitura"])
C.eBF=new B.ax(["home","Limpeza",18,"limpeza, lar, produtos de limpeza, utilidades"])
C.eE3=new B.ax(["kitchen","Cozinha",30,"cozinha"])
C.eD_=new B.ax(["decor","Decora\xe7\xe3o",35,"decora\xe7\xe3o, deco"])
C.eBA=new B.ax(["furniture","M\xf3veis",70,"m\xf3veis, mob\xedlia, mobili\xe1rio, decora\xe7\xe3o"])
C.eBO=new B.ax(["tools","Bricolage",25,"bricolage, ferramentas, obras, repara\xe7\xf5es, reformas, consertos, manuten\xe7\xe3o"])
C.eEt=new B.ax(["garden","Jardim",25,"jardim, jardinagem, plantas"])
C.eDo=new B.ax(["crafts","Trabalhos manuais",15,"trabalhos manuais, artesanato, costura"])
C.eCL=new B.ax(["hobby","Passatempos",30,"passatempos, passatempo, hobbies, hobby"])
C.eDL=new B.ax(["fun","Lazer",25,"lazer, divers\xe3o, entretenimento, tempos livres, tempo livre, sair, sa\xeddas, passeios"])
C.eEH=new B.ax(["party","Festas",30,"festas, festa, noite, copos, baladas, balada"])
C.eDV=new B.ax(["sport","Desporto",35,"desporto, desportos, esporte, esportes, gin\xe1sio, academia, fitness"])
C.eDm=new B.ax(["outdoor","Ar livre",50,"ar livre, campismo, montanha"])
C.eER=new B.ax(["bike","Bicicleta",40,"bicicleta, bici, bike, ciclismo"])
C.eEg=new B.ax(["fuel","Combust\xedvel",50,"combust\xedvel, gasolina, gas\xf3leo, abastecer, posto"])
C.eEs=new B.ax(["parking","Estacionamento",5,"estacionamento, parque, parking"])
C.eEQ=new B.ax(["car","Carro",80,"carro, autom\xf3vel, viatura, ve\xedculo, mota, moto"])
C.eE9=new B.ax(["transit","Transportes",12,"transportes, transporte, transportes p\xfablicos, transporte p\xfablico, mobilidade, desloca\xe7\xf5es, t\xe1xis"])
C.eEI=new B.ax(["travel","Viagens",180,"viagens, viagem, f\xe9rias"])
C.eCq=new B.ax(["kids","Crian\xe7as",25,"crian\xe7as, crian\xe7a, filhos, filho, filha, beb\xe9, beb\xea, mi\xfados, fam\xedlia"])
C.eEy=new B.ax(["toys","Brinquedos",20,"brinquedos"])
C.eBS=new B.ax(["pets","Animais",30,"animais, animais de estima\xe7\xe3o, animal de estima\xe7\xe3o, pets, pet, bichos"])
C.eE8=new B.ax(["health","Sa\xfade",22,"sa\xfade, farm\xe1cia, m\xe9dico, m\xe9dicos, medicamentos, rem\xe9dios"])
C.eEK=new B.ax(["subs","Subscri\xe7\xf5es",13,"subscri\xe7\xf5es, subscri\xe7\xe3o, assinaturas, assinatura, streaming"])
C.eEP=new B.ax(["gifts","Presentes",30,"presentes, presente, prendas, prenda, ofertas, doa\xe7\xf5es"])
C.eDt=new B.ax(["smoke","Tabaco",6,"tabaco, fumar, cigarros"])
C.eCG=new B.ax(["power","Luz",70,"luz, eletricidade, energia, g\xe1s, luz e g\xe1s, \xe1gua e luz"])
C.eCF=new B.ax(["housing","Casa",300,"casa, habita\xe7\xe3o, moradia, renda, casa e renda, aluguel, presta\xe7\xe3o da casa, contas, contas da casa, despesas fixas, faturas"])
C.eDr=new B.ax(["savings","Poupan\xe7a",100,"poupan\xe7a, poupan\xe7as, investimento, investimentos, economias"])
C.eC8=new B.ax(["income","Sal\xe1rio",1800,"sal\xe1rio, ordenado, vencimento, rendimentos, receitas"])
C.eDc=new B.ax(["post","Correios",8,"correios, envios"])
C.eBB=new B.ax(["gov","Impostos",40,"impostos, taxas, burocracia, multas"])
C.dEp=x([C.eCf,C.eC4,C.eEC,C.eBJ,C.eBE,C.eEL,C.eC1,C.eBW,C.eDT,C.eDB,I.a0n,C.eDa,C.eCT,C.eCx,C.eCW,C.eBF,C.eE3,C.eD_,C.eBA,C.eBO,C.eEt,C.eDo,C.eCL,C.eDL,C.eEH,C.eDV,C.eDm,C.eER,C.eEg,C.eEs,C.eEQ,C.eE9,C.eEI,C.eCq,C.eEy,C.eBS,C.eE8,C.eEK,C.eEP,C.eDt,C.eCG,C.eCF,I.a0m,C.eDr,C.eC8,C.eDc,C.eBB],B.a5("F<+(j,j,u,j)>"))
C.dOc={janeiro:0,fevereiro:1,marco:2,abril:3,maio:4,junho:5,julho:6,agosto:7,setembro:8,outubro:9,novembro:10,dezembro:11}
C.kv=new B.X(C.dOc,[1,2,3,4,5,6,7,8,9,10,11,12],y.I)
C.dQb={zero:0,um:1,uma:2,dois:3,duas:4,tres:5,quatro:6,cinco:7,seis:8,sete:9,oito:10,nove:11,dez:12,onze:13,doze:14,treze:15,catorze:16,quatorze:17,quinze:18,dezasseis:19,dezesseis:20,dezassete:21,dezessete:22,dezoito:23,dezanove:24,dezenove:25}
C.z9=new B.X(C.dQb,[0,1,1,2,2,3,4,5,6,7,8,9,10,11,12,13,14,14,15,16,16,17,17,18,19,19],y.I)
C.dLL={dois:0,duas:1,"tr\xeas":2,quatro:3,cinco:4,seis:5,sete:6,oito:7,nove:8,dez:9}
C.dJ1=new B.X(C.dLL,[2,2,3,4,5,6,7,8,9,10],y.I)
C.dMc={"cada trimestre|trimestral(?:mente)?|(?:ao|por) trimestre":0,"cada semestre|semestral(?:mente)?|(?:2|duas) vezes (?:por|ao) ano":1,"quinzenal(?:mente)?|cada quinzena|(?:por|toda) quinzena|semana sim ,? ?semana nao":2,"bimestral(?:mente)?":3,"(?:(?:em )?cada mes|(?:de )?todos os meses|(?:de )?todo (?:o )?mes|mensal(?:mente)?|mensais|(?:ao|por|a_) mes)":4,"cada semana|todas as semanas|toda semana|semanal(?:mente)?|(?:a_|por) semana":5,"cada dia|todos os dias|todo (?:o )?dia|diariamente|diario|(?:ao|por) dia":6,"(?:cada ano|todos os anos|todo (?:o )?ano|anual(?:mente)?|anuais|(?:ao|por) ano)":7,"(?:eh |como |sao )?(?:um |uma )?(?:gasto|pagamento|movimento|despesa|custo|conta) (?:fix[oa]|recorrente)|(?:eh |como )(?:um |uma )?(?:fix[oa]|recorrente)|recorrente|(?:por |em |com |no )?debito (?:direto|automatico)":8}
C.dJu=new B.X(C.dMc,[H.kS,H.kT,H.kR,K.qG,H.f2,H.kQ,H.kP,H.kU,H.f2],B.a5("X<j,+(e9,k)>"))
C.dMT={cem:0,cento:1,duzentos:2,trezentos:3,quatrocentos:4,quinhentos:5,seiscentos:6,setecentos:7,oitocentos:8,novecentos:9,duzentas:10,trezentas:11,quatrocentas:12,quinhentas:13,seiscentas:14,setecentas:15,oitocentas:16,novecentas:17}
C.dJy=new B.X(C.dMT,[100,100,200,300,400,500,600,700,800,900,200,300,400,500,600,700,800,900],y.I)
C.dRs={segunda:0,terca:1,quarta:2,quinta:3,sexta:4,sabado:5,domingo:6}
C.Wk=new B.X(C.dRs,[1,2,3,4,5,6,7],y.I)
C.dL_={vinte:0,trinta:1,quarenta:2,cinquenta:3,cinqenta:4,sessenta:5,setenta:6,oitenta:7,noventa:8}
C.Wn=new B.X(C.dL_,[20,30,40,50,50,60,70,80,90],y.I)
C.dNl={"\xe9":0,"\xe0":1,"\xe0s":2,"p\xf4r":3,"est\xe1":4}
C.dK_=new B.X(C.dNl,["eh","a_","as_","por_","esta_"],B.a5("X<j,j>"))
C.dLQ={"primeir[oa]":0,"segund[oa]":1,"terceir[oa]":2,"quart[oa]":3,"ultim[oa]":4,"anterior|penultim[oa]|outr[oa]|de antes":5,"do meio":6,"mais (?:car[oa]|alt[oa])|maior":7,"mais (?:barat[oa]|baix[oa])|menor":8}
C.dKd=new B.X(C.dLQ,[F.rR,F.rS,F.rT,F.rU,F.rV,F.l7,F.rW,F.rX,F.rY],B.a5("X<j,kx>"))
C.dRt={"a metade":0,metade:1,"um ter\xe7o":2,"a ter\xe7a parte":3,"dois ter\xe7os":4,"a quarta parte":5,"um quarto":6}
C.dKl=new B.X(C.dRt,[2,2,3,3,1.5,4,4],B.a5("X<j,ep>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"faL","dZ9",()=>{var w="devolveram-me",v="devolvi "
return B.c([D.aU("(?:pr[\xe9\xea]mio) (?:leya|cam\xf5es|nobel|saramago)","livro"),D.aU("envio da devolu\xe7\xe3o","portes"),D.aU("^\\W*(?:(?:e|tamb\xe9m|depois|ah|ainda) )*(?:ganhei|vendi|devolvi) [^\\d,\u20ac$]*?(?:mas|e) (?:depois )?(?:paguei|comprei) (?!{s})",""),D.aU("(?:devolu\xe7\xe3o|reembolso|pagamento) do empr\xe9stimo","empr\xe9stimo"),D.aU("(?:para )?(?:festejar|celebrar|comemorar) (?:(?:a|uma) venda|(?:que )?(?:vendi|ganhei|recebi))[^\\d,\u20ac$]*",""),D.aU("(?:porque|j\xe1 que|como) (?:devolvi|mandei de volta) (?:o|a|os|as) (?:outr[oa]s?|velh[oa]s?|primeir[oa]s?|antig[oa]s?)",""),D.aU("ganhei (?:peso|quilos|m\xfasculo|tempo)(?: (?:por isso|ent\xe3o))?",""),D.aU("(?:para )?(?:festejar|celebrar|comemorar) (?:o |a |um |uma )(?:meu |minha )?(?:pr[\xe9\xea]mio|b[\xf3\xf4]nus|subs\xeddio|sal\xe1rio|ordenado|d\xe9cimo terceiro|reembolso|devolu\xe7\xe3o|gorjetas|promo\xe7\xe3o|aumento|indemniza\xe7\xe3o)(?: (?:do|da|de|dos) (?:trabalho|chefe|empresa|natal|f\xe9rias|irs|finan\xe7as|ir))?",""),D.aU("com (?:o )?dinheiro (?:do|da|dos|das) (?:meu |minha )?(?:pr[\xe9\xea]mio|b[\xf3\xf4]nus|subs\xeddio|sal\xe1rio|ordenado|d\xe9cimo terceiro|reembolso|devolu\xe7\xe3o|gorjetas|promo\xe7\xe3o|aumento|indemniza\xe7\xe3o)(?: (?:do|da|de|dos) (?:trabalho|chefe|empresa|natal|f\xe9rias|irs|finan\xe7as|ir))?",""),D.aU("com (?:o |a |as )(?:meu |minha )?(?:pr[\xe9\xea]mio|b[\xf3\xf4]nus|subs\xeddio|sal\xe1rio|ordenado|d\xe9cimo terceiro|reembolso|devolu\xe7\xe3o|gorjetas|promo\xe7\xe3o|aumento|indemniza\xe7\xe3o)(?: (?:do|da|de|dos) (?:trabalho|chefe|empresa|natal|f\xe9rias|irs|finan\xe7as|ir))?",""),D.aU("(?:gastei|usei) (?:o|a|as|parte do|parte da) (?:meu |minha )?(?:pr[\xe9\xea]mio|b[\xf3\xf4]nus|subs\xeddio|sal\xe1rio|ordenado|d\xe9cimo terceiro|reembolso|devolu\xe7\xe3o|gorjetas|promo\xe7\xe3o|aumento|indemniza\xe7\xe3o)(?: (?:do|da|de|dos) (?:trabalho|chefe|empresa|natal|f\xe9rias|irs|finan\xe7as|ir))? (?:em|num|numa|no|na|para)","gastei"),D.aU("imposto (?:sobre|de) (?:o |a )?(?:rendimentos?|renda)","impostos"),D.aU("(?:sobre |para |como )+(?:negociar|pedir) (?:o|um) (?:meu )?(?:sal\xe1rio|ordenado|aumento)",""),D.aU("(?:sobre |para |como )+ganhar (?:mais )?dinheiro",""),D.aU("sem juros",""),D.aU("(?:estavam?|j\xe1) (?:estava |estavam )?(?:esgotad[oa]s?|vendid[oa]s?)(?: (?:por isso|ent\xe3o))?",""),D.aU("comiss\xe3o (?:da|do|para a|para o) (?:imobili\xe1ria|ag\xeancia|corretor|mediador)a?","renda imobili\xe1ria"),D.aU("pr[\xe9\xea]mio (?:anual )?do seguro","seguro"),D.aU("seguro de (?:cancelamento|devolu\xe7\xe3o|reembolso)","seguro"),D.aU("(?:portes|custos?|taxa|frete) (?:de|da|do) devolu\xe7\xe3o","portes"),D.aU("(?:recebi|chegou|chegou-me) (?:a (?:minha )?(?:encomenda|fatura|conta)|o (?:meu )?(?:pacote|pedido))(?: d[aeo])?",""),D.aU("(?:devolvi|entreguei|devolvemos) (?:o |a |os |as )((?:(?:carro|carrinha|mota|scooter|bicicleta|trotinete) (?:de aluguer|alugad[oa]|de aluguel)|livros? (?:\xe0|da|na) biblioteca)),?(?: e)?(?: (?:paguei|pag\xe1mos|pagamos))?(?= {s}| {w} {s})","$1"),D.aU("(?:(?:mas|que) )?(?:[oa] )?(?:{w} )?(?:depois |logo |ainda )?(?:me (?:vai )?(?:devolve|paga|d\xe1|devolver|pagar)|(?:devolve|paga|d\xe1|devolver|pagar)-me|vai (?:devolver|pagar)(?:-me)?)(?: (?:depois|amanh\xe3|logo|isso))?(?=\\W*$|,|(?<!\\d.*)\\s+{s}\\W*$)",""),D.aU("(?:mas )?(?:ainda|nunca) (?:n\xe3o )?(?:me )?(?:[oa]s? )?(?:devolveram|reembolsaram|recebi|pagaram|foi devolvid[oa]|foram devolvid[oa]s|vendi)",""),D.aU("(?:mas )?n\xe3o me (?:devolveram|reembolsaram|pagaram)",""),D.aU("porque (?:me )?(?:tinham )?(?:cobraram|cobrado|paguei|cobrou)(?:-me)? (?:duas vezes|a mais|em dobro|a dobrar)",""),D.aU("(?:apoio|subs\xeddio|ajuda) (?:da|do) (?:c\xe2mara|estado|governo|junta)","subs\xeddio"),D.aU("entrada (?:extra|de dinheiro)","recebi"),D.aU("(cau\xe7\xe3o|sinal|dep\xf3sito) devolvid[oa]","devolveram-me a $1"),D.aU("(?:indemnizaram|indemnizou|compensaram)-me(?: com)?|me indenizaram(?: em)?",w),D.aU("fiz ({s}) a (?=vender|dar|fazer|limpar|tomar)","ganhei $1 a "),D.aU("(?:creditou|creditaram)-me|me (?:creditou|creditaram)",w),D.aU("(?:sa\xedram|calharam|saiu)-me (?={s})","ganhei "),D.aU("(?:garrafas|latas|vasilhame) (?:devolvid|entregue)[oa]?s?","devolvi garrafas"),D.aU("(?:devolveu|pagou|deu)-me os ({s}) que (?:eu )?lhe (?:emprestei|tinha emprestado|dei)","deu-me $1"),D.aU("me (?:devolveu|pagou|deu) os ({s}) que (?:eu )?(?:lhe )?(?:emprestei|tinha emprestado|dei)(?: (?:para|pra|a) el[ea])?","me deu $1"),D.aU("(?:pedi|peguei) ({s}) emprestad[oa]s? (?:ao?|do|da|com o|com a) ((?:meu |minha )?{w})","$2 deu-me $1"),D.aU("(?:mandei|enviei|levei) (?:de volta|para tr\xe1s) (?=(?:o|a|os|as|um|uma) )",v),D.aU("(?:mandei|enviei) (?=(?:o|a|os|as) {w} de volta)",v),D.aU("(?:subaluguei|sublocamos|subloquei)","recebi"),D.aU("[oa] {w} (?:comprou-me|me comprou) (?:o|a|os|as) ({t}) por (?={s})","vendi $1 por "),D.aU("cr\xe9dito (?=d[aeo] (?:edp|galp|endesa|meo|nos|vodafone|\xe1gua|luz|conta))","reembolso "),D.aU("(?:recuperei|recuper\xe1mos|recebi de volta) (?=(?:a cau\xe7\xe3o|o dep\xf3sito|o sinal))","devolveram-me "),D.aU("(?:fez-me|me fez|mandou-me|me mandou) (?:um |uma )?(?:mb ?way|mbway|pix|transfer\xeancia) (?:de )?(?={s})","deu-me ")],B.a5("F<+(cV,j(dZ))>"))})
x($,"faO","dZb",()=>D.cK0("de volta|recuperei|devolvi|devolveram|devolveu|devolu\xe7\xe3o|reembolso|reembolsaram|vendi|vendid[oa]s?|venda","portes|envio|frete|comiss\xe3o|comiss\xf5es|taxas?|limpeza|danos|estragos|repara\xe7\xf5es","menos|ficaram com|descontaram|descontando|tirando","n\xe3o|ainda|quero|vou","de|do|da|dos|das|por|pela|pelo|pelos|a|o|os|as|em|um|uma|e|mas|na|no|vinted|olx|ebay|ctt|paguei|euros"))
x($,"f1r","cVA",()=>{var w=C.kv.gce()
return"("+w.a8(w,"|")+")"})
x($,"exu","dr6",()=>A.e5w())
x($,"faR","dZe",()=>D.bkb("vazi[oa]s?|chei[oa]s?|apaga|tira|elimina|remove|exclui|muda|corrige|digo|desculpa|outr[oa]s?|cada\\s+(?:m\xeas|semana|ano|dia)|todos\\s+os\\s+meses|por\\s+m\xeas|recebi\\s+(?:o|a|um|uma)|ganhei|sal\xe1rio|ordenado|vendi|devolvi|gr\xe1tis|pelos\\s+anos|de\\s+anos|anivers\xe1rio|natal|p\xe1scoa|(?:m\xe3e|pai|pais|mam\xe3|pap\xe1|av\xf3s?|av\xf4s?|v\xf3|v\xf4|chefe|patr\xe3o|sogr[oa]s?|tios?|tias?)\\s+(?:me\\s+(?:deu|deram|d\xe1|mandou)|(?:deu|deram|d\xe1|mandou)-me)|(?:empresa|patr\xe3o|chefe|cliente)\\s+(?:pagou-me|deu-me|me\\s+pagou)","c\xeantimos?|centavos?",C.dJ1,C.cCB,"euros?|reais|real|paus",null,"tamb\xe9m|depois|al\xe9m disso|ah|ent\xe3o|e|mas|ou seja|por isso|ent\xe3o|em|com|de|por|a|entre|que|um|uma|o|j\xe1|s\xf3|no fim",C.dKl,"eram?|s\xe3o|\xe9|foi|foram|saiu(?: por)?|sa\xedram|custaram|custou|deu","(?!(?:eu|me|se|o|a|lhe|que|e|j\xe1|n\xe3o|s\xf3|nos|os|as|parte|mas|depois|cada|isso|quem)(?![a-z\xe0-\xff]))(?:(?:o|a|os|as|um|uma) )?(?!(?:conta|total|soma|jantar|almo\xe7o|renda)(?![a-z\xe0-\xff]))(?:(?:meu|minha|meus|minhas) )?(?!(?:parte|metade)(?![a-z\xe0-\xff]))[a-z\xe0-\xff]+(?: de (?:casa|quarto|turma|trabalho|equipa))?"))
x($,"faT","dZg",()=>B.c([new B.d(A.eu("(?<![a-z\xe0-\xf6\xf8-\xff])((?:apaga|tira|elimina|remove)\\s+(?:isso|isto|o\\s+\xfaltimo|essa))\\s+(?!(?:e|de|do|da|por|em|que)(?![a-z\xe0-\xf6\xf8-\xff]))(?=[a-z\xe0-\xff].*\\d)"),new A.cN_()),new B.d(A.eu("^\\W*(?:(?:e|mas|afinal)\\s+)*[oa]s?\\s+[a-z\xe0-\xf6\xf8-\xff&]+\\s+de\\s+(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))[\\s,]+(?:vou\\s+devolver|devolvo-?[oa]?s?|devolvi(?:-[oa]s?)?|(?:eu\\s+)?[oa]s?\\s+devolvo)(?=\\W*$|[\\s,.]+(?:(?:e|ah)\\s+(?=(?:e|ah|depois|tamb\xe9m|ainda|um|uma|o|a|os|as|no|na|minha|meu|mais)\\s)|tamb\xe9m\\s|depois\\s|(?:e|ah)\\s+(?!(?:dez|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|mei[ao]|cinco|pouco|picos|tal)(?![a-z\xe0-\xff]))[a-z\xe0-\xff]{4,}\\s))"),new A.cN0()),new B.d(A.eu("^\\W*(?:(?:afinal|no\\s+fim|mas)[\\s,]+)+(?:([oa]s?\\s+[a-z\xe0-\xf6\xf8-\xff&]+)\\s+n\xe3o|n\xe3o\\s+([oa]s?\\s+[a-z\xe0-\xf6\xf8-\xff&]+))(?=\\W*$|[\\s,.]+(?:(?:e|ah)\\s+(?=(?:e|ah|depois|tamb\xe9m|ainda|um|uma|o|a|os|as|no|na|minha|meu|mais)\\s)|tamb\xe9m\\s|depois\\s|(?:e|ah)\\s+(?!(?:dez|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|mei[ao]|cinco|pouco|picos|tal)(?![a-z\xe0-\xff]))[a-z\xe0-\xff]{4,}\\s))"),new A.cN1()),new B.d(A.eu("[\\s,]+(?:a\\s+)?metade\\s+d[oa]\\s+[a-z\xe0-\xf6\xf8-\xff&]+\\s+(?:est\xe1|estava|vem|vinha)\\s+\\S+$"),new A.cNc()),new B.d(A.eu("^\\W*(?:(?:e|foi|ficou|com\\s+a\\s+gorjeta)\\s+)*(?:arredondado|arredondei|arredond\xe1mos|arredondamos)\\s+(?:para|pra|a)\\s+(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))(?=\\W*$|[\\s,.]+(?:(?:e|ah)\\s+(?=(?:e|ah|depois|tamb\xe9m|ainda|um|uma|o|a|os|as|no|na|minha|meu|mais)\\s)|tamb\xe9m\\s|depois\\s|(?:e|ah)\\s+(?!(?:dez|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|mei[ao]|cinco|pouco|picos|tal)(?![a-z\xe0-\xff]))[a-z\xe0-\xff]{4,}\\s))"),new A.cNn()),new B.d(A.eu("^\\W*(?:afinal\\s+)?(?:(?:a\\s+loja|eles)\\s+)?(?:(?:deu|deram|d\xe1|d\xe3o|devolveu|devolveram|pagou|pagaram|mandou|mandaram|transferiu|deve|devem|vai\\s+(?:dar|devolver|pagar))[-\\s]me|me\\s+(?:deu|deram|d\xe1|d\xe3o|devolveu|devolveram|pagou|pagaram|mandou|mandaram|transferiu|deve|devem|vai\\s+(?:dar|devolver|pagar)))\\s+(?:tudo|o\\s+dinheiro(?:\\s+todo)?)(?=\\W*$|[\\s,.]+(?:(?:e|ah)\\s+(?=(?:e|ah|depois|tamb\xe9m|ainda|um|uma|o|a|os|as|no|na|minha|meu|mais)\\s)|tamb\xe9m\\s|depois\\s|(?:e|ah)\\s+(?!(?:dez|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|mei[ao]|cinco|pouco|picos|tal)(?![a-z\xe0-\xff]))[a-z\xe0-\xff]{4,}\\s))"),new A.cNy()),new B.d(A.eu("(^\\W*|[\\s,]+)(?:(?:e|ah|depois|tamb\xe9m)\\s+)*(?:tive|recebi)\\s+de\\s+volta\\s+(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))(?:\\s+d[aeo])?"),new A.cNA()),new B.d(A.eu("[\\s,]+(?:e\\s+)?(?:divid|partilh|compartilh|reparti|rach)[a-z]+\\s+(?:os|as|em)\\s+(dois|duas|tr\xeas|quatro|cinco|seis|sete|oito|nove|dez|[2-9](?!\\d)|1\\d)(?![a-z\xe0-\xf6\xf8-\xff])(?!\\s+(?:vezes|presta\xe7\xf5es|parcelas))"),new A.cNB()),new B.d(A.eu("(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))[\\s,]+(?:mas\\s+|e\\s+)?(?:j\xe1\\s+)?recebi\\s+(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))\\s+de\\s+volta(?![a-z\xe0-\xf6\xf8-\xff])"),new A.cNC()),new B.d(A.eu("(?<![a-z\xe0-\xf6\xf8-\xff])(?:estavam?|custavam?)\\s+(?:a\\s+|por\\s+)?(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))[\\s,]+(?:mas\\s+|e\\s+)?(?:paguei|comprei\\s+por|ficou\\s+(?:em|por))\\s+(?:s\xf3\\s+)?(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))"),new A.cND()),new B.d(A.eu("(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))[\\s,]+dei\\s+(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))\\s+(?:j\xe1\\s+)?com\\s+(?:a\\s+)?gorjeta(?![a-z\xe0-\xf6\xf8-\xff])"),new A.cNE()),new B.d(A.eu("((?<![a-z\xe0-\xf6\xf8-\xff])(?:deu|deram|d\xe1|d\xe3o|devolveu|devolveram|pagou|pagaram|mandou|mandaram|transferiu|deve|devem|vai\\s+(?:dar|devolver|pagar))-me)\\s+o\\s+dinheiro(?![a-z\xe0-\xf6\xf8-\xff])"),new A.cN2()),new B.d(A.eu("(^\\W*|[\\s,]+)(?:(?:e|ah|depois|tamb\xe9m)\\s+)*devolvi\\s+(?:o|a|os|as)\\s+([a-z\xe0-\xf6\xf8-\xff&]+)[\\s,]+(?=(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))(?=\\W*$|[\\s,.]+(?:(?:e|ah)\\s+(?=(?:e|ah|depois|tamb\xe9m|ainda|um|uma|o|a|os|as|no|na|minha|meu|mais)\\s)|tamb\xe9m\\s|depois\\s|(?:e|ah)\\s+(?!(?:dez|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|mei[ao]|cinco|pouco|picos|tal)(?![a-z\xe0-\xff]))[a-z\xe0-\xff]{4,}\\s)))"),new A.cN3()),new B.d(A.eu("(\\d)\\s+(?=\\d[\\d.,]*\\s+(?:disso|desses|dos\\s+quais)(?![a-z\xe0-\xf6\xf8-\xff]))"),new A.cN4()),new B.d(A.eu("(?:^\\W*|(?<=\\d(?:\\s*\u20ac|\\s+(?:euros?|reais))?)[\\s,]+|(?<=\\d[^\\d]{0,30}),\\s*)(?:mas\\s+|e\\s+)?(?:o|a)\\s+(?:(?:meu|minha)\\s+)?(?!eu(?![a-z\xe0-\xf6\xf8-\xff])|empresa(?![a-z\xe0-\xf6\xf8-\xff])|patr\xe3o(?![a-z\xe0-\xf6\xf8-\xff])|chefe(?![a-z\xe0-\xf6\xf8-\xff])|cliente(?![a-z\xe0-\xf6\xf8-\xff]))([a-z\xe0-\xf6\xf8-\xff&]+)\\s+(?:pagou|p\xf4s|contribuiu\\s+com|entrou\\s+com)\\s+(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))(?=\\W*$|[\\s,.]+(?:(?:e|ah)\\s+(?=(?:e|ah|depois|tamb\xe9m|ainda|um|uma|o|a|os|as|no|na|minha|meu|mais)\\s)|tamb\xe9m\\s|depois\\s|(?:e|ah)\\s+(?!(?:dez|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|mei[ao]|cinco|pouco|picos|tal)(?![a-z\xe0-\xff]))[a-z\xe0-\xff]{4,}\\s))"),new A.cN5()),new B.d(A.eu("^\\W*(?:(?:paguei|pago|foi|\xe9)\\s+)?(?:em|a)\\s+(?:(dois|duas|tr\xeas|quatro|cinco|seis|sete|oito|nove|dez|[2-9](?!\\d)|1\\d))\\s+(?:vezes|presta\xe7\xf5es|parcelas)(?=\\W*$|[\\s,.]+(?:(?:e|ah)\\s+(?=(?:e|ah|depois|tamb\xe9m|ainda|um|uma|o|a|os|as|no|na|minha|meu|mais)\\s)|tamb\xe9m\\s|depois\\s|(?:e|ah)\\s+(?!(?:dez|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|mei[ao]|cinco|pouco|picos|tal)(?![a-z\xe0-\xff]))[a-z\xe0-\xff]{4,}\\s))"),new A.cN6()),new B.d(A.eu("^(\\W*)(?:\xe9ramos|somos|fomos)\\s+(dois|duas|tr\xeas|quatro|cinco|seis|sete|oito|nove|dez|[2-9](?!\\d)|1\\d)[\\s,]+(?:e\\s+)?(.*\\d.*?)[\\s,]+(?:a\\s+dividir|dividimos|rachamos|rach\xe1mos|a\\s+meias)(?:\\s+(?:a\\s+conta|tudo))?(?=\\W*$|[\\s,.]+(?:(?:e|ah)\\s+(?=(?:e|ah|depois|tamb\xe9m|ainda|um|uma|o|a|os|as|no|na|minha|meu|mais)\\s)|tamb\xe9m\\s|depois\\s|(?:e|ah)\\s+(?!(?:dez|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|mei[ao]|cinco|pouco|picos|tal)(?![a-z\xe0-\xff]))[a-z\xe0-\xff]{4,}\\s))"),new A.cN7()),new B.d(A.eu("(?<![a-z\xe0-\xf6\xf8-\xff])(?:\xe9ramos|somos|fomos)\\s+(dois|duas|tr\xeas|quatro|cinco|seis|sete|oito|nove|dez|[2-9](?!\\d)|1\\d)\\s+a\\s+(?:pagar|dividir)(?![a-z\xe0-\xf6\xf8-\xff])"),new A.cN8()),new B.d(A.eu("(?<![a-z\xe0-\xf6\xf8-\xff])(?:usei|descontei)\\s+(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))\\s+(?:do|de|em)\\s+(?:cart\xe3o|saldo|pontos|vales?|cup\xe3o|cupom|cashback)(?![a-z\xe0-\xf6\xf8-\xff])"),new A.cN9()),new B.d(A.eu("(?<![a-z\xe0-\xf6\xf8-\xff])(?:d\xe1|d\xe3o)-me\\s+(?=(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))(?=\\W*$|[\\s,.]+(?:(?:e|ah)\\s+(?=(?:e|ah|depois|tamb\xe9m|ainda|um|uma|o|a|os|as|no|na|minha|meu|mais)\\s)|tamb\xe9m\\s|depois\\s|(?:e|ah)\\s+(?!(?:dez|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|mei[ao]|cinco|pouco|picos|tal)(?![a-z\xe0-\xff]))[a-z\xe0-\xff]{4,}\\s)))"),new A.cNa()),new B.d(A.eu("(?<![a-z\xe0-\xf6\xf8-\xff])(?:e\\s+)?cada\\s+uma?\\s+(?:pagou|paga|p\xf4s)\\s+(?:o\\s+seu|a\\s+sua(?:\\s+parte)?)[\\s,]+(?:e\\s+)?eu\\s+(?:paguei\\s+|pus\\s+)?(?=(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))(?=\\W*$|[\\s,.]+(?:(?:e|ah)\\s+(?=(?:e|ah|depois|tamb\xe9m|ainda|um|uma|o|a|os|as|no|na|minha|meu|mais)\\s)|tamb\xe9m\\s|depois\\s|(?:e|ah)\\s+(?!(?:dez|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|mei[ao]|cinco|pouco|picos|tal)(?![a-z\xe0-\xff]))[a-z\xe0-\xff]{4,}\\s)))"),new A.cNb()),new B.d(A.eu("[\\s,]+(?:e\\s+)?(?:(?:o|a|meu|minha)\\s+)*(?!eu(?![a-z\xe0-\xf6\xf8-\xff]))[a-z\xe0-\xf6\xf8-\xff&]+(?:\\s+de\\s+[a-z\xe0-\xf6\xf8-\xff&]+)?\\s+(?:me\\s+)?(?:pagou|paga|p\xf4s|deu|d\xe1|p\xf5e|devolveu|devolve)(?:-me)?\\s+(?:a\\s+)?metade(?![a-z\xe0-\xf6\xf8-\xff])(?!\\s+d[oae])"),new A.cNd()),new B.d(A.eu("(?<![a-z\xe0-\xf6\xf8-\xff])(por|entre|em)\\s+(dois|duas|tr\xeas|quatro|cinco|seis|sete|oito|nove|dez|[2-9](?!\\d)|1\\d)\\s+pessoas(?![a-z\xe0-\xf6\xf8-\xff])"),new A.cNe()),new B.d(A.eu("^\\W*(?:mas\\s+|afinal\\s+)?(?:(?:o|a)\\s+)(?:(?:meu|minha)\\s+)?(?!eu(?![a-z\xe0-\xf6\xf8-\xff]))[a-z\xe0-\xf6\xf8-\xff&]+\\s+(?:pagou|ofereceu|convidou)(?:\\s+tudo|\\s+isso|-me)?(?=\\W*$|[\\s,.]+(?:(?:e|ah)\\s+(?=(?:e|ah|depois|tamb\xe9m|ainda|um|uma|o|a|os|as|no|na|minha|meu|mais)\\s)|tamb\xe9m\\s|depois\\s|(?:e|ah)\\s+(?!(?:dez|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|mei[ao]|cinco|pouco|picos|tal)(?![a-z\xe0-\xff]))[a-z\xe0-\xff]{4,}\\s))"),new A.cNf()),new B.d(A.eu("^\\W*(?:(?:estavam?|era|eram|com|em|o|a|mas|e)\\s+)*(?:promo\xe7\xe3o|saldos?|liquida\xe7\xe3o|vale|cup\xe3o|cupom|desconto)\\s+(?:(?:ficou|ficaram|saiu|foi|foram|paguei|s\xe3o|a|por|em|s\xf3)\\s+)+(?=(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))(?=\\W*$|[\\s,.]+(?:(?:e|ah)\\s+(?=(?:e|ah|depois|tamb\xe9m|ainda|um|uma|o|a|os|as|no|na|minha|meu|mais)\\s)|tamb\xe9m\\s|depois\\s|(?:e|ah)\\s+(?!(?:dez|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|mei[ao]|cinco|pouco|picos|tal)(?![a-z\xe0-\xff]))[a-z\xe0-\xff]{4,}\\s)))"),new A.cNg()),new B.d(A.eu("[\\s,]+(?:e\\s+)?(?:desses|destes|dos\\s+quais|disso|da\xed)[\\s,]+(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))\\s+(?:s\xe3o|eram|foram|\xe9|era|foi)\\s+(?:de\\s+|em\\s+|para\\s+)?(?=[a-z\xe0-\xf6\xf8-\xff&]+(?=\\W*$|[\\s,.]+(?:(?:e|ah)\\s+(?=(?:e|ah|depois|tamb\xe9m|ainda|um|uma|o|a|os|as|no|na|minha|meu|mais)\\s)|tamb\xe9m\\s|depois\\s|(?:e|ah)\\s+(?!(?:dez|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|mei[ao]|cinco|pouco|picos|tal)(?![a-z\xe0-\xff]))[a-z\xe0-\xff]{4,}\\s)))"),new A.cNh()),new B.d(A.eu("(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))[\\s,]+(?:e\\s+|mais\\s+|com\\s+)+(\\d\\d?)\\s*(?:%|por\\s*cento)\\s+(?:de\\s+gorjeta|de\\s+servi\xe7o)(?![a-z\xe0-\xf6\xf8-\xff])"),new A.cNi()),new B.d(A.eu("(?<![a-z\xe0-\xf6\xf8-\xff])(?:eu\\s+)?adiantei(?![a-z\xe0-\xf6\xf8-\xff])"),new A.cNj()),new B.d(A.eu("(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))[\\s,]+(?:e\\s+)?(?:(?:\xe9ramos|somos)|(?:(?:divid|partilh|compartilh|reparti|rach)[a-z]+\\s+)?(?:por|entre|em))\\s+(dois|duas|tr\xeas|quatro|cinco|seis|sete|oito|nove|dez|[2-9](?!\\d)|1\\d)[\\s,]+(?:por\\s+isso\\s+|ent\xe3o\\s+|logo\\s+|d\xe1\\s+|deu\\s+|s\xe3o\\s+|ficou\\s+)*(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))\\s+(?:(?:a|para)\\s+)?(?:cada(?:\\s+uma?)?|por\\s+(?:cabe\xe7a|pessoa))(?![a-z\xe0-\xf6\xf8-\xff])"),new A.cNk()),new B.d(A.eu("(?<![a-z\xe0-\xf6\xf8-\xff])(?:(?:que|e)\\s+)?(?:a\\s+)?(?:divid|partilh|compartilh|reparti|rach)[a-z]+\\s+com\\s+(?:mais\\s+|os\\s+(?:meus\\s+)?|as\\s+(?:minhas\\s+)?)?(dois|duas|tr\xeas|quatro|cinco|seis|sete|oito|nove|dez|[2-9](?!\\d)|1\\d)\\s+[a-z\xe0-\xf6\xf8-\xff&]+"),new A.cNl()),new B.d(A.eu("(?<![a-z\xe0-\xf6\xf8-\xff])(?:(?:que|e)\\s+)?(?:a\\s+)?(?:divid|partilh|compartilh|reparti|rach)[a-z]+\\s+com\\s+(?:(?:o|a)\\s+)?(?:(?:meu|minha)\\s+)?[a-z\xe0-\xf6\xf8-\xff&]+(?![a-z\xe0-\xf6\xf8-\xff])"),new A.cNm()),new B.d(A.eu("(?<![a-z\xe0-\xf6\xf8-\xff])(?:eu\\s+)?(?:paguei|pago|pus)\\s+(?:s\xf3\\s+|apenas\\s+)?um\\s+(ter\xe7o|quarto)(?![a-z\xe0-\xf6\xf8-\xff])"),new A.cNo()),new B.d(A.eu("(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))((?:\\s+(?!euros?(?![a-z\xe0-\xf6\xf8-\xff])|reais(?![a-z\xe0-\xf6\xf8-\xff]))[a-z\xe0-\xf6\xf8-\xff&]+){0,4}?)[\\s,]+(?:mas\\s+|e\\s+)?(?:eu\\s+)?(?:(?:pus|dei|entrei\\s+com|coloquei)\\s+(?:s\xf3|apenas|somente)|(?:s\xf3|apenas|somente)\\s+(?:pus|dei|paguei|coloquei)|paguei\\s+(?:s\xf3|apenas|somente)|(?:a\\s+)?minha\\s+parte(?:\\s+(?:foi|foram|\xe9|s\xe3o|era|eram|deu))?)\\s+(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))(?=\\W*$|[\\s,.]+(?:(?:e|ah)\\s+(?=(?:e|ah|depois|tamb\xe9m|ainda|um|uma|o|a|os|as|no|na|minha|meu|mais)\\s)|tamb\xe9m\\s|depois\\s|(?:e|ah)\\s+(?!(?:dez|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|mei[ao]|cinco|pouco|picos|tal)(?![a-z\xe0-\xff]))[a-z\xe0-\xff]{4,}\\s))"),new A.cNp()),new B.d(A.eu("(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))((?:\\s+(?!euros?(?![a-z\xe0-\xf6\xf8-\xff])|reais(?![a-z\xe0-\xf6\xf8-\xff]))[a-z\xe0-\xf6\xf8-\xff&]+){0,4}?)[\\s,.]+(?:mas\\s+|e\\s+|depois\\s+|s\xf3\\s+que\\s+)*(?:(?:o|a|os|as|meu|minha|um|uma)\\s+)*(?:(?!av\xf3s?(?![a-z\xe0-\xf6\xf8-\xff])|pais?(?![a-z\xe0-\xf6\xf8-\xff])|m\xe3e(?![a-z\xe0-\xf6\xf8-\xff])|tios?(?![a-z\xe0-\xf6\xf8-\xff])|tias?(?![a-z\xe0-\xf6\xf8-\xff])|empresa(?![a-z\xe0-\xf6\xf8-\xff])|patr\xe3o(?![a-z\xe0-\xf6\xf8-\xff])|chefe(?![a-z\xe0-\xf6\xf8-\xff]))([a-z\xe0-\xf6\xf8-\xff&]+)\\s+)?(?:j\xe1\\s+|depois\\s+)?(?:(?:deu|deram|d\xe1|d\xe3o|devolveu|devolveram|pagou|pagaram|mandou|mandaram|transferiu|deve|devem|vai\\s+(?:dar|devolver|pagar))[-\\s]me|me\\s+(?:deu|deram|d\xe1|d\xe3o|devolveu|devolveram|pagou|pagaram|mandou|mandaram|transferiu|deve|devem|vai\\s+(?:dar|devolver|pagar)))\\s+(?:de\\s+volta\\s+)?(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))(?:\\s+de\\s+volta|\\s+(?:para|pra|pela?o?)\\s+(?:[oa]\\s+)?[a-z\xe0-\xf6\xf8-\xff&]+)?(?=\\W*$|[\\s,.]+(?:(?:e|ah)\\s+(?=(?:e|ah|depois|tamb\xe9m|ainda|um|uma|o|a|os|as|no|na|minha|meu|mais)\\s)|tamb\xe9m\\s|depois\\s|(?:e|ah)\\s+(?!(?:dez|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|mei[ao]|cinco|pouco|picos|tal)(?![a-z\xe0-\xff]))[a-z\xe0-\xff]{4,}\\s))"),new A.cNq()),new B.d(A.eu("(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))[\\s,]+(?:(?:mas|e|com|tinha|tive|menos|um|desconto|de|estava|estavam)\\s+)*(\\d\\d?)\\s*(?:%|por\\s*cento)(?:\\s+(?:de\\s+)?(?:desconto|promo\xe7\xe3o|a\\s+menos|menos))?(?![a-z\xe0-\xf6\xf8-\xff])"),new A.cNr()),new B.d(A.eu("(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))[\\s,]+(?:menos\\s+(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))\\s+(?:de|do|da|em|com)\\s+(?:um\\s+|o\\s+)?(?:vales?|desconto|cup\xe3o|cupom|cashback|cart\xe3o|seguro|seguradora|pontos)|(?:mas\\s+|e\\s+)?(?:com|usei|usando|tinha)\\s+(?:um\\s+|o\\s+)?(?:vale|cup\xe3o|cupom|cart\xe3o\\s+(?:de\\s+)?(?:presente|oferta)|cashback)\\s+de\\s+(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento)))(?![a-z\xe0-\xf6\xf8-\xff])"),new A.cNs()),new B.d(A.eu("^\\W*(?:mas\\s+|e\\s+)?(?:usei|tinha|com)\\s+(?:um\\s+|o\\s+)?(?:vale|cup\xe3o|cupom|cashback)\\s+de\\s+(?=(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))(?=\\W*$|[\\s,.]+(?:(?:e|ah)\\s+(?=(?:e|ah|depois|tamb\xe9m|ainda|um|uma|o|a|os|as|no|na|minha|meu|mais)\\s)|tamb\xe9m\\s|depois\\s|(?:e|ah)\\s+(?!(?:dez|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|mei[ao]|cinco|pouco|picos|tal)(?![a-z\xe0-\xff]))[a-z\xe0-\xff]{4,}\\s)))"),new A.cNt()),new B.d(A.eu("(?<!(?:custava|custavam|era|eram|antes|de)\\s)(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))[\\s,]+(?:(?:mas|e|com|em|no|na|o|a|de|final)\\s+)*(?:(?:desconto|vale|cup\xe3o|cupom|saldos?|promo\xe7\xe3o|gorjeta|liquida\xe7\xe3o)[\\s,]+(?:(?:paguei|ficou|ficaram|saiu|sa\xedram|s\xe3o|deu|por|a|em|s\xf3)\\s+)*|dei\\s+(?:logo\\s+)?|(?:reduzid|baixad|rebaixad)[oa]s?\\s+(?:para|pra|a)\\s+|arredondei\\s+(?:para|pra)\\s+)(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))(?=\\W*$|[\\s,.]+(?:(?:e|ah)\\s+(?=(?:e|ah|depois|tamb\xe9m|ainda|um|uma|o|a|os|as|no|na|minha|meu|mais)\\s)|tamb\xe9m\\s|depois\\s|(?:e|ah)\\s+(?!(?:dez|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|mei[ao]|cinco|pouco|picos|tal)(?![a-z\xe0-\xff]))[a-z\xe0-\xff]{4,}\\s))"),new A.cNu()),new B.d(A.eu("(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))[\\s,:]+(?:dos\\s+quais\\s+)?(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))\\s+((?:de|do|da|em|no|na)\\s+[a-z\xe0-\xf6\xf8-\xff&]+)[\\s,]+(?:e\\s+)?(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))\\s+((?:de|do|da|em|no|na)\\s+[a-z\xe0-\xf6\xf8-\xff&]+)(?=\\W*$|[\\s,.]+(?:(?:e|ah)\\s+(?=(?:e|ah|depois|tamb\xe9m|ainda|um|uma|o|a|os|as|no|na|minha|meu|mais)\\s)|tamb\xe9m\\s|depois\\s|(?:e|ah)\\s+(?!(?:dez|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|mei[ao]|cinco|pouco|picos|tal)(?![a-z\xe0-\xff]))[a-z\xe0-\xff]{4,}\\s))"),new A.cNv()),new B.d(A.eu("([a-z\xe0-\xf6\xf8-\xff&]+)\\s+(dois|duas|tr\xeas|quatro|cinco|seis|sete|oito|nove|dez|[2-9](?!\\d)|1\\d)\\s+a\\s+(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))(?=\\W*$|[\\s,.]+(?:(?:e|ah)\\s+(?=(?:e|ah|depois|tamb\xe9m|ainda|um|uma|o|a|os|as|no|na|minha|meu|mais)\\s)|tamb\xe9m\\s|depois\\s|(?:e|ah)\\s+(?!(?:dez|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|mei[ao]|cinco|pouco|picos|tal)(?![a-z\xe0-\xff]))[a-z\xe0-\xff]{4,}\\s))"),new A.cNw()),new B.d(A.eu("(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))[\\s,]+(?:e\\s+|a\\s+)?(?:divid|partilh|compartilh|reparti|rach)[a-z]+\\s+(?:por|entre|em)\\s+(dois|duas|tr\xeas|quatro|cinco|seis|sete|oito|nove|dez|[2-9](?!\\d)|1\\d)(?![a-z\xe0-\xf6\xf8-\xff])(?!\\s+(?:vezes|presta\xe7\xf5es|parcelas))"),new A.cNx()),new B.d(A.eu("(?<![\\d.,])((?:R?\\$|\u20ac)?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|reais|real))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s+cento))[\\s,]+(?:(?:e\\s+)?(?:paguei|pago)\\s+(?:s\xf3\\s+)?(?:a\\s+)?metade|metade\\s+cada(?:\\s+uma?)?|(?:pago\\s+)?a\\s+meias)(?![a-z\xe0-\xf6\xf8-\xff])"),new A.cNz())],B.a5("F<+(cV,j(dZ))>")))
x($,"faQ","dZd",()=>A.eu("[\\s,]*(?:(?<![a-z\xe0-\xf6\xf8-\xff])(?:mas|e|com|tinha|tive|tinham|menos|um|estavam?|foi|desconto|de)\\s+)*(\\d\\d?)\\s*(?:%|por\\s*cento)(?:(?<=(?<![a-z\xe0-\xf6\xf8-\xff])(?:desconto\\s+de|menos)\\s+\\d{1,2}\\s*(?:%|por\\s*cento))|\\s+(?:de\\s+|em\\s+)?(?:desconto|promo\xe7\xe3o|a\\s+menos|menos))(?![a-z\xe0-\xf6\xf8-\xff])(?!\\s+de\\s+gorjeta)"))
x($,"faP","dZc",()=>A.eu("[\\s,]*(?:(?<![a-z\xe0-\xf6\xf8-\xff])(?:e|mais|com|dei|deixei|uma?|gorjeta|de)\\s+)*(\\d\\d?)\\s*(?:%|por\\s*cento)(?:\\s+(?:a\\s+mais\\s+)?(?:de|da|para|pro)\\s+(?:a\\s+|o\\s+)?(?:gorjeta|servi\xe7o|gar\xe7om)|\\s+a\\s+mais)(?![a-z\xe0-\xf6\xf8-\xff])"))
x($,"f1k","ay1",()=>B.b("^(?:euros?|eur|euritos|reais|real|brl|paus?|pilas?|contos?|mangos|dolar(?:es)?|usd|libras?|francos?|kwanzas?|meticais)$",!0,!1,!1))
x($,"eX_","d5h",()=>B.b("^(?:centimos?|centavos?|cents?)$",!0,!1,!1))
x($,"f3Y","dTK",()=>B.b("(R\\$|[\u20ac$\xa3])?\\s?(\\d{1,3}(?:[.,]\\d{3})+(?:[.,]\\d{1,2})?(?!\\d)|\\d+(?:[.,:']\\d{1,2}(?!\\d))?)\\s?([\u20ac$\xa3])?(\\s?%|[\xba\xaa\xb0]|k\\b)?|[a-z\xe0-\xf6\xf8-\xff][\\wa-z\xe0-\xf6\xf8-\xff'&+-]*(?:\\.com\\b)?|&|[.,;:!?]",!1,!1,!1))
x($,"eXm","dNh",()=>B.b("(?<![a-z\xe0-\xf6\xf8-\xff\\d])(?:(?:(?:at[\xe9e]|desde|antes|depois|por\\s+volta|l[\xe1a]\\s+para)\\s+)?\xe0s\\s+(?:\\d{1,2}(?:[:.h]\\d\\d)?|uma|duas|tr[\xeae]s|quatro|cinco|seis|sete|oito|nove|dez|onze|doze)(?:\\s+(?:00|15|30|45)(?!\\s*(?:\u20ac|euros?|reais)))?(?![\\d.,]*\\d)(?!\\s*(?:\u20ac|euros?|reais|c[\xeae]nt))(?:\\s+(?:e|menos)\\s+(?:meia|um\\s+quarto|quarto|dez|vinte|cinco|quinze|vinte\\s+e\\s+cinco|\\d{1,2}(?![.,]?\\d)))?(?:\\s*h(?:oras)?(?![a-z\xe0-\xf6\xf8-\xff]))?(?:\\s+em\\s+ponto)?(?:\\s+d[ae]\\s+(?:manh[\xe3a]|tarde|noite|madrugada))?|(?:(?:at[\xe9e]|desde|antes|depois|por\\s+volta|para)\\s+)?(?:as|das|pelas|umas)\\s+(?:\\d{1,2}[:h]\\d\\d|(?:\\d{1,2}(?:[:.h]\\d\\d)?|uma|duas|tr[\xeae]s|quatro|cinco|seis|sete|oito|nove|dez|onze|doze)(?:\\s+(?:e|menos)\\s+(?:meia|um\\s+quarto|quarto|dez|vinte|cinco|quinze|vinte\\s+e\\s+cinco|\\d{1,2}(?![.,]?\\d)))?(?:(?:\\s*h(?:oras)?(?![a-z\xe0-\xf6\xf8-\xff])|\\s+em\\s+ponto|(?:\\s+d[ae]\\s+(?:manh[\xe3a]|tarde|noite|madrugada)))+|(?<=meia)))|(?:(?:ao|pelo)\\s+)?meio[\\s-]dia(?:\\s+e\\s+meia)?|(?:\xe0\\s+)?meia[\\s-]noite|\\d{1,2}\\s?h(?:\\d\\d)?(?![a-z\xe0-\xf6\xf8-\xff\\d&]))(?![a-z\xe0-\xf6\xf8-\xff])",!1,!1,!1))
x($,"f_Y","dQl",()=>B.b("(?<![a-z\xe0-\xf6\xf8-\xff])(?:s\xe3o|\xe9)\\s+(?:\\d{1,2}(?:[:.h]\\d\\d)?|uma|duas|tr[\xeae]s|quatro|cinco|seis|sete|oito|nove|dez|onze|doze)(?:\\s+(?:e|menos)\\s+(?:meia|um\\s+quarto|quarto|dez|vinte|cinco|quinze|vinte\\s+e\\s+cinco|\\d{1,2}(?![.,]?\\d)))?(?:\\s+em\\s+ponto|\\s+horas|(?:\\s+d[ae]\\s+(?:manh[\xe3a]|tarde|noite|madrugada)))(?![a-z\xe0-\xf6\xf8-\xff])",!1,!1,!1))
x($,"f1L","dRH",()=>{var w,v=B.a5("j(dZ)"),u=B.D(y.g,v)
for(v=B.bq(["(?:five|5)\\s+guys",new A.cqK(),"trading\\s+212",new A.cqL(),"(?:100|cem)\\s+montaditos",new A.cqM(),"(?:office|microsoft)\\s+365",new A.cqN(),"(?:99|noventa e nove)(?:\\s?(?:pop|t[\xe1a]xi)|(?=\\s+(?:deu|foi|custou|saiu|ficou)\\s+(?:em\\s+|por\\s+)?\\d))",new A.cqO(),"(?:banco|caixa)\\s+24\\s*h(?:oras)?",new A.cqP(),"(?:13|d[\xe9e]cimo\\s+terceiro)(?:\xba)?(?:\\s+sal[\xe1a]rio)?(?=\\s+(?:sal|ca|de\\s+\\d|\\d))",new A.cqQ(),"no\\s+dia(?=\\s+\\d+[.,]\\d)",new A.cqR(),"(?:no|do)\\s+extra(?=\\W|$)",new A.cqT(),"((?:conta|fatura|pacote|internet|net|mensalidade|telem[\xf3o]vel|tarif[\xe1a]rio)\\s+(?:da|do|de|na)\\s+)nos",new A.cqU(),"((?:conta|fatura|plano|recarga|internet|cr[\xe9e]ditos?|chip)\\s+(?:da|de|na)\\s+)(claro|oi)",new A.cqV(),"(contas?)\\s+(d[aeo])\\s+(luz|[\xe1a]gua|g[\xe1a]s|telem[\xf3o]vel|celular|telefone|internet|net|eletricidade|energia|condom[\xedi]nio)",new A.cqW(),"(?:a\\s+)?conta\\s+(?:d[aeo]\\s+)(?=restaurante|jantar|almo\xe7o|bar|caf[\xe9e]|super|mercado|farm[\xe1a]cia|hotel|dentista|m[\xe9e]dico|vodafone|meo|nos_|claro_|vivo|tim|edp|oficina)",new A.cqX(),"(recebi|ganhei|deram(?:-me)?|deu(?:-me)?|gastei|muito|algum|tanto|entrou|caiu|mais|o\\s+meu|meu)\\s+(?:o\\s+)?dinheiro",new A.cqY(),"dinheiro\\s+(?=para|pra|pro|d[aoe]\\s)",new A.cqZ(),"(?:com|por|via|refer[\xeae]ncia)\\s+(?:o\\s+)?multibanco",new A.cr_(),"mb[\\s-]?way|mbway",new A.cr0(),"caf[\xe9e]s?\\s+da\\s+manh[\xe3a]",new A.cr1(),"banco\\s+alimentar",new A.cr3(),"(?:em\\s+|de\\s+)?segunda\\s+m[\xe3a]o",new A.cr4(),"(segunda|ter[\xe7c]a|quarta|quinta|sexta)[\\s-]+feira(s?)",new A.cr5(),"mais\\s+ou\\s+menos|ou\\s+assim|e\\s+tal|e\\s+(?:uns\\s+)?(?:pouco|poucos|qualquer\\s+coisa|picos|tantos|quebrados)|[\xe0a]\\s+volta\\s+de|por\\s+volta\\s+de|cerca\\s+de|acho\\s+que",new A.cr6(),"(?:tr[\xeae]s\\s+quartos|(?:um\\s+)?quarto|meio)\\s+(?:de\\s+)?(?:quilo|kilo|litro)\\s+de",new A.cr7(),"(?:meia|uma)\\s+d[\xfau]zia\\s+de|(?:um\\s+)?par\\s+de",new A.cr8(),"meio\\s+euro",new A.cr9(),"(?:com\\s+)?(?:um\\s+|uns\\s+|o\\s+)?[^\\s]+\\s*(?:por\\s+cento|%)\\s+(?:de\\s+)?(?:desconto|gorjeta)",new A.cra(),"(?:a\\s+)?(?:50|cinquenta)\\s+por\\s+cento|meio\\s+a\\s+meio|meio\\s+por\\s+meio|cinquenta\\s+cinquenta",new A.crb(),"(\\d{1,2})\\s*(?:x|vezes)\\s+de\\s+(\\d+)(?![\\d.,]*\\d|\\s*(?:\u20ac|euros?|reais))",new A.crc(),"vez\\s+por\\s+m[\xeae]s",new A.cre(),"almoc(?:ei|\xe1mos|amos|ou)|almo\xe7(?:\xe1mos|amos|ou)|fomos\\s+almo\xe7ar|fui\\s+almo\xe7ar",new A.crf(),"jant(?:ei|\xe1mos|amos|ou)|fomos\\s+jantar|fui\\s+jantar",new A.crg(),"lanch(?:ei|\xe1mos|amos|ou)",new A.crh(),"abasteci(?:do)?|abastecemos|atestei|enchi\\s+o\\s+(?:dep[\xf3o]sito|tanque)|pus\\s+gasolina",new A.cri(),"estacionei",new A.crj()],y.N,v).gdr().gH(0);v.k();){w=v.gu()
u.m(0,B.b("(?<![a-z\xe0-\xf6\xf8-\xff\\d_])(?:"+w.a+")(?![a-z\xe0-\xf6\xf8-\xff_])",!1,!1,!1),w.b)}u.m(0,B.b("(?<!\\w)NOS(?!\\w)",!0,!1,!1),new A.crk())
return u})
x($,"f7T","d69",()=>B.b("^(?:pessoas|amigos|minutos|horas|dias|semanas|meses|anos|percent|janeiro|fevereiro|marco|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro|mais|menos)$",!0,!1,!1))
x($,"eW_","dLZ",()=>{var w,v,u,t=B.D(y.N,B.a5("u2"))
for(w=0;w<47;++w){v=C.dEp[w].a
u=v[0]
t.m(0,u,A.ebF(u,v[1],v[2],v[3]))}return t})
x($,"faN","q_",()=>{var w=$.dLZ(),v=A.dg7("eat =3: caf\xe9, caf\xe9s, cafezinho, bica, meia de leite, gal\xe3o, garoto, pingado, abatanado, carioca de lim\xe3o, cimbalino, americano, cappuccino, capuccino, capuchino, latte, descafeinado, caf\xe9 com leite, caf\xe9 gelado, ch\xe1, ch\xe1s, matcha, chai, chocolate quente, pastel de nata, past\xe9is de nata, nata, natas, pastel, past\xe9is, bola de berlim, queque, torrada, torradas, tosta, tosta mista, misto quente, p\xe3o na chapa, p\xe3o de queijo, coxinha, coxinhas, empada, empadas, esfiha, esfihas, salgado, salgados, salgadinho, rissol, riss\xf3is, croquete, croquetes, chamu\xe7a, gelado, gelados, sorvete, sorvetes, picol\xe9, picol\xe9s, granizado, a\xe7a\xed, batido, milkshake, vitamina de fruta, smoothie, gofre, waffle, crepe, crepes, tapioca, tapiocas, churro, churros, farturas, fartura, donut, donuts, brigadeiro, brigadeiros, pequeno-almo\xe7o, caf\xe9_da_manh\xe3, brunch r\xe1pido, lanche, lanches, lanchinho, lanchar, \xe1gua de coco, caldo de cana\neat =5: imperial, imperiais, fino, finos, cerveja, cervejas, cervejinha, cervejinhas, chope, chopes, chopp, copo de vinho, ta\xe7a de vinho, vinho a copo, refrigerante, sangria, shot, shots, ginjinha, tremo\xe7os, petisco, petiscos, tacinha\nfun eat =12: copos, copo, bebida, bebidas, caipirinha, caipirinhas, gin t\xf3nico, gin t\xf4nica, gin, cocktail, cocktails, coquetel, drink, drinks, drinque, drinques, mojito, mojitos, rodada, rodada de cervejas\neat =13: menu, menu do dia, prato do dia, prato feito, marmita, quentinha, almo\xe7o r\xe1pido, sandes, sande, sandu\xedche, sandu\xedches, sanduba, baguete recheada, francesinha, cataplana, arroz de marisco, arroz de pato, piza, francesinhas, bifana, bifanas, prego, prego no p\xe3o, cachorro-quente, cachorro quente, cachorros quentes, hamb\xfarguer, hamb\xfargueres, hamburguer, hamburger, x-burguer, pizza, pizzas, kebab, kebabs, durum, falafel, shawarma, burrito, burritos, taco, tacos, nachos, ramen, sushi, temaki, poke, noodles, yakisoba, caril, curry, dumplings, tapas, por\xe7\xe3o, por\xe7\xf5es, feijoada, bacalhau \xe0 br\xe1s, frango assado, frango de churrasco, fast food, comida r\xe1pida, batatas fritas do mac, food truck, brunch, moqueca, acaraj\xe9\neat =25: almo\xe7o, almo\xe7os, almo\xe7ar, almocinho, jantar, jantares, janta, jantarada, jantarinho, comer, comer fora, comida fora, almo\xe7o fora, jantar fora, jantar de empresa, jantar de natal, almo\xe7o de trabalho, restaurante, restaurantes, comida para fora, takeaway, take away, take-away, delivery, entrega de comida, comida em casa, buffet, buf\xea, rod\xedzio, churrasco, churrascaria, marisqueira, cervejaria, tasca, tasquinha, pizzaria, hamburgueria, italiano, chin\xeas, japon\xeas, mexicano, indiano, tailand\xeas, vegetariano, comida chinesa, comida japonesa, comida italiana, comida indiana, refei\xe7\xe3o, refei\xe7\xf5es\neat =7: cafetaria, cafeteria, pastelaria, bar, bares, gelataria, sorveteria, boteco, botequim, barzinho, padaria da esquina, lanchonete, cantina, refeit\xf3rio, bandej\xe3o, esplanada, taberna, quiosque da praia, casa de ch\xe1, snack-bar, snack bar\nfood =35: compras, compras da semana, compras do m\xeas, compra do m\xeas, compra da semana, compras de casa, compras semanais, compras de supermercado, compras do supermercado, compras de mercado, supermercado, supermercados, super, hipermercado, mercado, mercadinho, mini mercado, minimercado, mercearia, mercearias, feira, feira livre, hortifruti, sacol\xe3o, quitanda, alimenta\xe7\xe3o, comida, comida para a semana, comida para casa, frutaria, despensa, cesta b\xe1sica, pra\xe7a\nfood =4: leite, p\xe3o, p\xe3es, p\xe3ozinho, p\xe3ozinhos, p\xe3o de forma, p\xe3o franc\xeas, carca\xe7as, papo-secos, papo secos, broa, ovos, ovo, d\xfazia de ovos, manteiga, margarina, queijo, queijo fresco, queijo ralado, iogurte, iogurtes, natas para cozinhar, creme de leite, leite condensado, farinha, a\xe7\xfacar, sal, pimenta, arroz, massa, macarr\xe3o, esparguete, espaguete, feij\xe3o, gr\xe3o, lentilhas, cereais, aveia, granola, mel, geleia, doce de leite, compota, manteiga de amendoim, nutella, ketchup, maionese, mostarda, azeite, \xf3leo, vinagre, especiarias, temperos, tofu, h\xfamus, tomate, tomates, batata, batatas, cebola, cebolas, alho, alhos, cenoura, cenouras, pepino, alface, salada, espinafres, espinafre, br\xf3colos, br\xf3colis, cogumelos, pimento, pimentos, piment\xe3o, abacate, abacates, milho, courgette, curgete, abobrinha, beringela, berinjela, ab\xf3bora, mandioca, legumes, vegetais, verduras, fruta, frutas, ma\xe7\xe3, ma\xe7\xe3s, banana, bananas, laranja, laranjas, lim\xe3o, lim\xf5es, lima, morango, morangos, mirtilos, uva, uvas, mel\xe3o, melancia, abacaxi, anan\xe1s, manga, mangas, mam\xe3o, papaia, pera, peras, p\xeassego, p\xeassegos, cerejas, kiwi, kiwis, tangerinas, nozes, am\xeandoas, amendoins, amendoim, frutos secos, castanhas, coca-cola, coca cola, cola, guaran\xe1, pepsi, fanta, sumol, limonada, sumo, sumos, sumo de laranja, suco, sucos, suco de laranja, \xe1gua, \xe1guas, \xe1gua com g\xe1s, garrafa de \xe1gua, garraf\xe3o de \xe1gua, gal\xe3o de \xe1gua, bebida energ\xe9tica, energ\xe9tico, monster, red bull, saquinhos de ch\xe1, caf\xe9 mo\xeddo, caf\xe9 em gr\xe3o, caf\xe9 em p\xf3, c\xe1psulas de caf\xe9, c\xe1psulas, leite de aveia, leite de am\xeandoa, leite de soja, chocolate, chocolates, tablete de chocolate, barra de chocolate, gomas, guloseimas, doces, balas, rebu\xe7ados, chiclete, chicletes, pastilhas el\xe1sticas, batatas fritas, pipocas, pipoca, bolachas, biscoitos, bolacha, biscoito, aperitivos, snacks, bolo, bolos, fatia de bolo, croissant, croissants, baguete, baguetes, pizza congelada, congelados, comida congelada, barritas, gelo, caldo, sopa, sopas, azeitonas, atum, latas de atum, fermento, bolo-rei, bolo rei, panetone, rabanadas, passas, sobremesa, sobremesas, iogurte grego\nfood =12: carne, carne mo\xedda, carne picada, carne de vaca, bife, bifes, picanha, frango, peito de frango, peru, porco, costeletas, lombo, bacon, presunto, fiambre, chouri\xe7o, lingui\xe7a, salsichas, salsicha, enchidos, mortadela, salame, salm\xe3o, pescada, bacalhau, peixe, camar\xe3o, camar\xf5es, marisco, polvo, sardinhas, vinho, vinhos, garrafa de vinho, vinho tinto, vinho branco, vinho verde, vinho do porto, espumante, champanhe, vodka, whisky, u\xedsque, rum, cacha\xe7a, licor, \xe1lcool para beber, grade de cerveja, grade de cervejas, pack de cervejas, caixa de cerveja, talho, a\xe7ougue, a\xe7ougueiro, peixaria, charcutaria, padaria, padoca, padeiro, padeira, confeitaria, bolo de anivers\xe1rio, garrafeira, adega\ncare =8: champ\xf4, shampoo, xampu, amaciador de cabelo, condicionador, m\xe1scara de cabelo, gel de banho, gel de duche, sabonete, sabonetes, sabonete l\xedquido, pasta de dentes, pasta de dente, creme dental, escova de dentes, fio dental, fio dent\xe1rio, elixir, enxaguante bucal, desodorizante, desodorante, gilete, giletes, l\xe2minas de barbear, l\xe2minas, espuma de barbear, after shave, creme, creme hidratante, hidratante, creme de m\xe3os, creme para as m\xe3os, creme de rosto, creme facial, protetor solar, creme solar, batom do cieiro, protetor labial, algod\xe3o, cotonetes, discos de algod\xe3o, tamp\xf5es, absorventes, absorvente, pensos higi\xe9nicos, len\xe7os, len\xe7os de papel, len\xe7os umedecidos, toalhetes, gel de cabelo, laca, tinta de cabelo, tinta para o cabelo, el\xe1sticos de cabelo, escova de cabelo, pente, pin\xe7a, corta-unhas, lima de unhas, preservativos, camisinha, camisinhas, \xe1lcool gel, desmaquilhante, demaquilante, drogaria, produtos de higiene, higiene\ncare =22: maquilhagem, maquiagem, batom, r\xedmel, base de maquilhagem, corretor, verniz, verniz das unhas, esmalte, esmaltes, perfume, perfumes, col\xf3nia, col\xf4nia, cosm\xe9ticos, s\xe9rum, contorno de olhos, chapinha, secador, secador de cabelo, escova el\xe9trica, perfumaria\nhair care =22: cabeleireiro, cabeleireira, corte de cabelo, corte, cortar o cabelo, cortei o cabelo, madeixas, luzes no cabelo, barbeiro, barbearia, barba, sal\xe3o, sal\xe3o de beleza, instituto de beleza\ncare =35: manicure, manicura, pedicure, pedicura, unhas, unhas de gel, depila\xe7\xe3o, laser, limpeza de pele, massagem, massagens, spa, sauna, sol\xe1rio, tatuagem, piercing, sobrancelhas, pestanas, c\xedlios, est\xe9tica, esteticista\nclothes =32: camisa, camisas, t-shirt, t-shirts, tshirt, tshirts, camiseta, camisetas, camisola, camisolas, polo, blusa, blusas, top, su\xe9ter, sweat, sweatshirt, moletom, moletons, casaco, casacos, casaco de malha, cal\xe7as de ganga, jeans, cal\xe7a jeans, cal\xe7as, cal\xe7a, cal\xe7\xf5es, shorts, short, bermuda, bermudas, leggings, legging, fato de treino, agasalho, saia, saias, vestido, vestidos, fato, terno, blazer, sobretudo, gabardina, imperme\xe1vel, corta-vento, parka, colete, gravata, cinto, cachecol, luvas, gorro, bon\xe9, bon\xe9s, chap\xe9u, biqu\xedni, biquini, fato de banho, cal\xe7\xf5es de banho, mai\xf4, sunga, pijama, pijamas, robe, roup\xe3o, uniforme, farda, roupa, roupas, roupa de inverno, roupa de desporto, roupa de gin\xe1stica, fantasia, disfarce, m\xe1scara de carnaval\nkids clothes =25: roupa de beb\xe9, roupa do beb\xe9, roupa para o beb\xe9, roupa de beb\xea, roupa de crian\xe7a, roupa das crian\xe7as, roupa para as crian\xe7as, roupa dos mi\xfados, roupa para os mi\xfados, roupa para os meninos\nclothes =12: meias, meia, meia-cal\xe7a, meia cal\xe7a, roupa interior, roupa \xedntima, cuecas, cueca, boxers, calcinha, calcinhas, suti\xe3, suti\xe3s, soutien, collants, lavandaria, lavanderia, tinturaria, costureira, alfaiate, arranjos de roupa, bainha das cal\xe7as, bainha\nclothes jewelry =40: mala de m\xe3o, malinha, bolsa, bolsas, carteira nova, porta-moedas, \xf3culos de sol, guarda-chuva, guarda chuva, chap\xe9u de chuva, sombrinha, mochila, mochilas\nshoes clothes =65: sapatos, sapato, sapatilhas, sapatilha, t\xe9nis, t\xeanis, t\xe9nis de corrida, t\xeanis de corrida, botas, bota, botins, sand\xe1lias, sand\xe1lia, saltos, salto alto, chinelos, chinelo, pantufas, mocassins, sapataria, sapateiro, palmilhas, atacadores, cadar\xe7o, botas de montanha, chuteiras, rasteirinha\njewelry clothes gifts =70: rel\xf3gio, colar, brincos, pulseira, anel, anel de noivado, alian\xe7as, joia, joias, joalharia, joalheria, ourivesaria, relojoaria\ntech =22: carregador, carregador do telem\xf3vel, carregador de celular, carregador do celular, cabo, cabo usb, cabo hdmi, adaptador, powerbank, power bank, bateria externa, pen, pen drive, pendrive, pen usb, cart\xe3o de mem\xf3ria, rato, mouse, tapete do rato, mousepad, capa do telem\xf3vel, capa para o telem\xf3vel, capa de telem\xf3vel, capinha, capinha de celular, capinha do celular, pel\xedcula, pel\xedcula do telem\xf3vel, extens\xe3o el\xe9trica, extens\xe3o, r\xe9gua de tomadas, pilhas, tinteiros, tinteiro, tinta da impressora, cartucho, cartuchos, toner, router, roteador, webcam\ntech =90: auscultadores, auriculares, fones, fones de ouvido, fone de ouvido, headphones, headset, airpods, teclado, coluna bluetooth, colunas, caixa de som, disco externo, disco r\xedgido, hd externo, ssd, monitor, impressora, scanner, smartwatch, rel\xf3gio inteligente, kindle, alexa, projetor, soundbar, barra de som, comando da televis\xe3o, placa gr\xe1fica, placa de v\xeddeo, drone, ecr\xe3 do telem\xf3vel, ecr\xe3 novo, tela do celular, arranjo do telem\xf3vel, arranjar o telem\xf3vel, conserto do celular, repara\xe7\xe3o do computador, arranjo do computador\ntech =650: port\xe1til, computador, computadores, computador port\xe1til, notebook, laptop, pc, macbook, imac, tablet, ipad, iphone, telem\xf3vel novo, um telem\xf3vel, um celular, celular novo, um telefone, smartphone, televis\xe3o, televisor, tv, smart tv, tev\xea, c\xe2mara fotogr\xe1fica, c\xe2mera fotogr\xe1fica, m\xe1quina fotogr\xe1fica\ntech gaming =45: comando da play, comando da playstation, comando da consola, controle do videogame, rato gaming\ngaming fun tech =350: playstation, play, ps5, xbox, nintendo switch, nintendo, switch, consola, console, steam deck\ngaming fun =35: videojogo, videojogos, videogame, videogames, jogo da play, jogo da playstation, jogo de computador, jogo, jogos, steam, skins, dlc\nmusic fun tech =30: cordas de guitarra, cordas da guitarra, cordas de viol\xe3o, vinil, vinis, disco de vinil, cd, cds, partituras, palhetas, baquetas\nmusic fun hobby =250: guitarra, viol\xe3o, piano, ukulele, violino, bateria ac\xfastica, cavaquinho, microfone, amplificador\nmusic kids school fun =40: aula de guitarra, aulas de guitarra, aulas de viol\xe3o, aula de viol\xe3o, aulas de piano, aula de piano, aulas de m\xfasica, aula de m\xfasica, aulas de canto\noffice school =8: caneta, canetas, esferogr\xe1fica, l\xe1pis, lapiseira, caderno, cadernos, bloco de notas, papel, papel a4, resma de papel, resma, sulfite, envelopes, envelope, agrafos, agrafador, grampeador, dossier, dossiers, pasta de arquivo, fich\xe1rio, marcadores, marcador, marca-texto, borracha, r\xe9gua, post-its, post its, calculadora, agenda, calend\xe1rio, papelaria, material de escrit\xf3rio, cola, fita-cola, fita cola, fotoc\xf3pias, fotoc\xf3pia, xerox, c\xf3pias, impress\xf5es, impress\xe3o, imprimir, gr\xe1fica\nschool office =40: material escolar, manuais escolares, manuais, livros da escola, livros escolares, explica\xe7\xf5es, explica\xe7\xe3o, explicador, refor\xe7o escolar, aulas particulares, aulas de ingl\xeas, aula de ingl\xeas, curso, curso de ingl\xeas, curso online, workshop, semin\xe1rio, visita de estudo, excurs\xe3o da escola, passeio da escola, cantina da escola, refeit\xf3rio da escola, udemy, exame, exames, taxa de exame, vestibular, concurso, concurso p\xfablico, inscri\xe7\xe3o no exame\nschool =600: propina, propinas, propinas da faculdade, matr\xedcula, matr\xedcula da faculdade, mestrado, licenciatura, p\xf3s-gradua\xe7\xe3o, universidade, faculdade, col\xe9gio, escola, mensalidade da escola, mensalidade do col\xe9gio, mensalidade da faculdade\nbooks fun school =16: livro, livros, romance, banda desenhada, quadrinhos, gibi, manga japonesa, mang\xe1, ebook, audiolivro, livraria, sebo\nbooks fun subs =3: revista, revistas, jornal, jornais, quiosque, banca, banca de jornal\nhome care =6: papel higi\xe9nico, papel higi\xeanico, papel de cozinha, rolo de cozinha, papel toalha, guardanapos, detergente, detergente da loi\xe7a, detergente da roupa, detergente da m\xe1quina, pastilhas da m\xe1quina, pastilhas para a m\xe1quina, sab\xe3o em p\xf3, sab\xe3o, amaciador, amaciante, lix\xedvia, \xe1gua sanit\xe1ria, limpa-vidros, produtos de limpeza, coisas de limpeza, limpeza, esponjas, esponja, esfreg\xe3o, esfregona, panos, pano de prato, sacos do lixo, sacos de lixo, saco de lixo, folha de alum\xednio, papel alum\xednio, pel\xedcula aderente, papel vegetal, vassoura, rodo, balde, p\xe1 do lixo, luvas de borracha, ambientador, inseticida, l\xe2mpada, l\xe2mpadas, f\xf3sforos, anticalc\xe1rio, desentupidor, tira-n\xf3doas, estendal, varal, molas da roupa, molas, cabides, t\xe1bua de passar, caixote do lixo, lixeira, coisas para a casa, coisas para casa, coisas de casa, coisas da casa\nhome clothes =8: lavandaria self-service, m\xe1quinas de roupa\nkitchen home furniture =22: frigideira, frigideiras, panela, panelas, tacho, tachos, prato, pratos, tigela, tigelas, ta\xe7a, ta\xe7as, caneca, canecas, ch\xe1vena, ch\xe1venas, x\xedcara, x\xedcaras, copos de vidro, talheres, garfos, colheres, faca, facas, t\xe1bua de cortar, tabuleiro, assadeira, saca-rolhas, abre-latas, abridor, tupperware, tupperwares, tupper, potes, marmitas, loi\xe7a, lou\xe7a, panos de cozinha, balan\xe7a de cozinha, filtro de \xe1gua, descascador, ralador, escorredor, garrafa t\xe9rmica\nkitchen home tech =60: torradeira, chaleira, chaleira el\xe9trica, varinha m\xe1gica, liquidificador, batedeira, mixer, cafeteira, m\xe1quina de caf\xe9, micro-ondas, microondas, micro ondas, airfryer, air fryer, fritadeira, bimby, rob\xf4 de cozinha, panela de press\xe3o, sanduicheira, espremedor\nhome tech furniture =300: aspirador, aspirador de p\xf3, roomba, m\xe1quina de lavar, m\xe1quina de lavar roupa, m\xe1quina de lavar loi\xe7a, m\xe1quina de lavar lou\xe7a, lava-lou\xe7a, m\xe1quina de secar, secadora, frigor\xedfico, geladeira, congelador, freezer, arca congeladora, forno, fog\xe3o, placa de indu\xe7\xe3o, cooktop, ferro de engomar, ferro de passar, ventoinha, ventilador, aquecedor, radiador, ar condicionado, ar-condicionado, desumidificador, umidificador, m\xe1quina de costura, eletrodom\xe9stico, eletrodom\xe9sticos\nhome housing =45: empregada, empregada dom\xe9stica, empregada de limpeza, senhora da limpeza, mulher a dias, faxina, faxineira, diarista\ndecor furniture home =30: vela, velas, jarra, jarr\xe3o, vaso decorativo, moldura, molduras, p\xf3ster, poster, quadro, quadros, espelho, tapete, tapetes, cortinas, cortina, cortinados, estores, persianas, almofada, almofadas, travesseiro, manta, mantas, cobertor, colcha, edred\xe3o, edredom, len\xe7\xf3is, len\xe7ol, jogo de cama, capa de edred\xe3o, toalha, toalhas, toalhas de banho, tapete de banho, capacho, cortina de banho, toalha de mesa, candeeiro, candeeiros, abajur, lumin\xe1ria, lustre, luzes de natal, despertador, caixa de arruma\xe7\xe3o, caixas de arruma\xe7\xe3o, cesto, decora\xe7\xe3o, enfeites, enfeites de natal, \xe1rvore de natal, pres\xe9pio, papel de parede, cabide de parede\nfurniture =230: sof\xe1, sof\xe1s, poltrona, cadeir\xe3o, cadeira, cadeiras, mesa, mesinha, mesa de centro, mesa de jantar, secret\xe1ria, escrivaninha, cadeira de escrit\xf3rio, cadeira do escrit\xf3rio, estante, estantes, prateleira, prateleiras, arm\xe1rio, arm\xe1rios, guarda-roupa, guarda roupa, roupeiro, c\xf3moda, c\xf4moda, aparador, mesa de cabeceira, mesinha de cabeceira, criado-mudo, cama, estrado, colch\xe3o, banco de cozinha, banquinho, m\xf3vel, m\xf3veis, m\xf3vel da televis\xe3o, rack, ber\xe7o\ntools home =18: chave de fendas, chave de fenda, parafusos, parafuso, porcas, pregos, martelo, brocas, chave inglesa, alicate, serrote, fita m\xe9trica, trena, escadote, escada, caixa de ferramentas, lixa, tinta, tintas, pincel, trincha, rolo de tinta, tinta para a parede, tinta de parede, tinta branca, verniz para madeira, gesso, massa corrida, silicone, supercola, super bonder, fita adesiva, fita isoladora, fita isolante, madeira, t\xe1buas, azulejos, azulejo, torneira, chuveiro, dobradi\xe7as, buchas, cadeado, fechadura, c\xf3pia da chave, c\xf3pia de chaves, c\xf3pias das chaves, chaves, chave, tomada, interruptor, loja de ferragens, ferragens, bricolage, ferramentas, ferramenta, material de constru\xe7\xe3o, cimento\ntools home housing =110: berbequim, furadeira, aparafusadora, parafusadeira, canalizador, encanador, eletricista, serralheiro, chaveiro, pintor, carpinteiro, marceneiro, pedreiro, repara\xe7\xe3o, repara\xe7\xf5es, reparo, conserto, arranjo, arranjos, obras, obra, reforma da casa, reforma do banheiro, reforma da cozinha, reforma do apartamento, t\xe9cnico da caldeira, revis\xe3o da caldeira, caldeira, esquentador, biscate, faz-tudo\ngarden home =16: planta, plantas, sementes, terra para vasos, terra para as plantas, terra, substrato, adubo, fertilizante, vaso, vasos, mangueira, regador, p\xe1, ancinho, tesoura de poda, viveiro, horto, jardinagem, jardim, carv\xe3o, carv\xe3o para o churrasco, acendalhas, relva, grama\ngarden home furniture =180: corta-relva, cortador de grama, churrasqueira, grelhador, m\xf3veis de jardim, guarda-sol, jardineiro, piscina insufl\xe1vel, piscina de pl\xe1stico\ncrafts hobby fun =13: l\xe3, novelos, novelo, tecido, tecidos, linha de costura, linhas, agulhas, missangas, mi\xe7angas, tela para pintar, telas, aguarelas, aquarela, acr\xedlicos, l\xe1pis de cor, l\xe1pis de cera, giz de cera, pinc\xe9is, trabalhos manuais, artesanato, autocolantes, adesivos, purpurinas, glitter, plasticina, massinha, barro, retrosaria, armarinho, costura\nhobby fun =35: maquete, maquetes, miniaturas, warhammer, cartas pok\xe9mon, cromos, figurinhas, carteirinha de cromos, colecion\xe1veis, telesc\xf3pio, aula de cer\xe2mica, aulas de cer\xe2mica, cer\xe2mica, aulas de dan\xe7a, aula de dan\xe7a, aulas de cozinha, aulas de pintura\nfun =12: cinema, meia entrada, meia-entrada, filme, filmes, cineminha, bilhetes de cinema, bilhete de cinema, bilhetes para o cinema, ingresso do cinema, ingresso de cinema, ingressos do cinema, teatro, bilhetes para o teatro, museu, museus, exposi\xe7\xe3o, galeria, jardim zool\xf3gico, zool\xf3gico, zoo, ocean\xe1rio, aqu\xe1rio municipal, parque de divers\xf5es, parque tem\xe1tico, parque aqu\xe1tico, feira popular, circo, bowling, boliche, minigolfe, escape room, karaoke, karaok\xea, bingo, sinuca, bilhar, snooker, patinagem no gelo, pista de gelo, karts, kart, stand up, visita guiada, tour, passeio de barco, lotaria, loteria, raspadinha, raspadinhas, euromilh\xf5es, totoloto, totobola, placard, mega-sena, mega sena, loteria esportiva, jogo do bicho, casino, cassino, aposta, apostas, jogo de tabuleiro, jogos de tabuleiro, puzzle, quebra-cabe\xe7a, baralho, cartas, lazer, passeio\nfun party =45: concerto, concertos, bilhetes para o concerto, bilhetes do concerto, bilhete para o concerto, show, shows, ingresso, ingressos, ingresso do show, ingressos para o show, festival, bilhete do festival, espet\xe1culo, \xf3pera, ballet, bal\xe9, musical, bilhetes, entrada, entradas, discoteca, balada, entrada da discoteca, noite de copos, sa\xedda \xe0 noite, noitada, festa, jogo de futebol, bilhetes para o jogo, bilhete para o jogo, ingresso do jogo, est\xe1dio, bengaleiro, sair\nparty fun home =18: bal\xf5es, decora\xe7\xe3o de festa, fogo de artif\xedcio, pratos de papel, festa de anos, festa de anivers\xe1rio, confetes, serpentinas, estrelinhas, carnaval\nsport fun =35: gin\xe1sio, mensalidade do gin\xe1sio, academia, mensalidade da academia, gin\xe1stica, yoga, ioga, aula de yoga, aulas de yoga, aula de ioga, pilates, aula de pilates, spinning, personal trainer, personal, nata\xe7\xe3o, aulas de nata\xe7\xe3o, aula de nata\xe7\xe3o, piscina, escalada, t\xe9nis de mesa, aula de t\xe9nis, aulas de t\xe9nis, aulas de t\xeanis, campo de t\xe9nis, padel, campo de padel, aula de padel, aulas de padel, badminton, squash, golfe, futebol, futebol com os amigos, futsal, society, quadra, aluguel da quadra, clube, quota do clube, artes marciais, karat\xe9, judo, jud\xf4, jiu-jitsu, jiu jitsu, boxe, capoeira, equita\xe7\xe3o, aulas de equita\xe7\xe3o, esqui, snowboard, surf, surfe, aula de surf, aulas de surf, prancha, inscri\xe7\xe3o na corrida, inscri\xe7\xe3o da corrida, corrida de rua, meia maratona, maratona, crossfit, dan\xe7a\nsport fun =28: bola, bolas, bola de futebol, raquete, raquete de padel, bolas de padel, halteres, pesos, tapete de yoga, corda de saltar, \xf3culos de nata\xe7\xe3o, touca de nata\xe7\xe3o, prote\xedna, whey, creatina, garrafa de desporto, saco de desporto, skate, trotinete, patins, passadeira de corrida, esteira, camisola do benfica, camisola do sporting, camisola do porto, camisa do flamengo, camisa de time\noutdoor sport travel fun =45: tenda, barraca, saco-cama, saco cama, saco de dormir, fogareiro, lanterna, mala t\xe9rmica, geleira, campismo, camping, cana de pesca, vara de pesca, isco, licen\xe7a de pesca, pesca, caiaque, prancha de surf\nbike transit sport car =28: bicicleta, bicicletas, bici, bike, bikes, arranjo da bicicleta, conserto da bicicleta, c\xe2mara de ar, cadeado da bicicleta, capacete, capacete da bicicleta, luzes da bicicleta, bomba da bicicleta, pneu da bicicleta, corrente da bicicleta, trotinete el\xe9trica, patinete, patinete el\xe9trico\nfuel car transit =50: gasolina, gas\xf3leo, diesel, etanol, \xe1lcool, combust\xedvel, bomba de gasolina, posto, posto de gasolina, posto de combust\xedvel, abastecer, abastecimento, abastecer o carro, atestar, atestar o dep\xf3sito, dep\xf3sito cheio, encher o dep\xf3sito, encher o tanque, tanque cheio, gpl, gnv\nfuel car transit =15: carregar o carro, carregamento do carro, carregamento el\xe9trico, posto de carregamento\nparking car fuel transit =4: estacionamento, estacionar, parque de estacionamento, parqu\xedmetro, emel, zona azul, parking, garagem, tal\xe3o do parque, ticket do parque, flanelinha, parque\ncar fuel transit =9: lavagem do carro, lavar o carro, lavagem de carro, lavagem, lava-jato, lava jato, lava r\xe1pido, portagem, portagens, ped\xe1gio, ped\xe1gios, via verde, autoestrada, limpa para-brisas, ambientador do carro, sem parar\ncar fuel transit =180: carro, autom\xf3vel, viatura, oficina, mec\xe2nico, arranjo do carro, repara\xe7\xe3o do carro, conserto do carro, revis\xe3o do carro, revis\xe3o, mudan\xe7a de \xf3leo, troca de \xf3leo, \xf3leo do carro, \xf3leo do motor, pneu, pneus, pneus novos, borracheiro, borracharia, trav\xf5es, freios, pastilhas de trav\xe3o, pastilhas de freio, inspe\xe7\xe3o, inspe\xe7\xe3o do carro, inspe\xe7\xe3o peri\xf3dica, vistoria, para-brisas, para-brisa, escovas do para-brisas, bateria do carro, pe\xe7as do carro, presta\xe7\xe3o do carro, parcela do carro, cr\xe9dito do carro, financiamento do carro, iuc, selo do carro, imposto do carro, ipva, licenciamento, escola de condu\xe7\xe3o, autoescola, auto-escola, aulas de condu\xe7\xe3o, aula de condu\xe7\xe3o, carta de condu\xe7\xe3o, carteira de motorista, cnh, reboque, guincho, mota, moto, motocicleta, scooter, revis\xe3o da mota, capacete da mota\ncar fuel transit gov =70: multa, multas, multa de estacionamento, multa de tr\xe2nsito, multa de velocidade\ninsurance car housing =70: seguro do carro, seguro do autom\xf3vel, seguro autom\xf3vel, seguro auto, seguro da mota, seguro da moto\ntransit =4: autocarro, autocarros, bilhete de autocarro, bilhete do autocarro, \xf4nibus, passagem de \xf4nibus, passagem do \xf4nibus, metro, metr\xf4, bilhete de metro, bilhete do metro, passagem de metr\xf4, el\xe9trico, el\xe9ctrico, bonde, bilhete, bilhete \xfanico, recarga do bilhete, recarga do bilhete \xfanico, recarga do passe, barco, cacilheiro, viva viagem, navegante, andante, carregar o passe, recarga do bilhete \xfanico, vlt, van, transporte p\xfablico, transportes p\xfablicos, condu\xe7\xe3o\ntransit =40: passe, passe mensal, passe do metro, passe social, passe de transportes\ntransit =25: comboio, comboios, bilhete de comboio, bilhetes de comboio, bilhete do comboio, trem, trens, passagem de trem, alfa pendular, intercidades, ferry, balsa, passagem, passagens\ntransit =12: t\xe1xi, taxista, t\xe1xis, corrida de t\xe1xi, corrida, boleia, carona, motot\xe1xi, tuk-tuk, tuk tuk\ntravel transit fun =180: voo, voos, avi\xe3o, bilhete de avi\xe3o, bilhetes de avi\xe3o, passagem de avi\xe3o, passagens de avi\xe3o, passagem a\xe9rea, passagens a\xe9reas, hotel, hot\xe9is, noite de hotel, hostel, pousada, alojamento, alojamento local, hospedagem, turismo rural, casa de f\xe9rias, apartamento de f\xe9rias, viagem, viagens, f\xe9rias, escapadinha, cruzeiro, resort, aluguer de carro, aluguel de carro, carro alugado, seguro de viagem, excurs\xe3o, pacote de viagem\ntravel transit fun =35: mala de viagem, malas de viagem, mala de por\xe3o, despachar a mala, bagagem, adaptador de viagem, visto, fotos tipo passe, taxa tur\xedstica, souvenir, souvenirs, lembran\xe7as, lembrancinhas, recorda\xe7\xf5es, cacifo, guarda-volumes\nkids care =18: fraldas, fralda, toalhitas, toalhitas do beb\xe9, papinha, papinhas, papa, papas do beb\xe9, leite em p\xf3, leite do beb\xe9, leite do beb\xea, f\xf3rmula do beb\xea, chupeta, chupetas, biber\xe3o, biber\xf5es, mamadeira, mamadeiras, coisas do beb\xe9, coisas para o beb\xe9, coisas do beb\xea, babete, babador, beb\xe9, beb\xea, coisas das crian\xe7as\nkids =150: carrinho de beb\xe9, carrinho do beb\xe9, carrinho de beb\xea, cadeirinha do carro, cadeirinha, cadeira auto, cadeira da papa, infant\xe1rio, creche, jardim de inf\xe2ncia, mensalidade da creche, escolinha, ama, bab\xe1, babysitter, baby-sitter, pens\xe3o de alimentos, pens\xe3o aliment\xedcia, campo de f\xe9rias, col\xf3nia de f\xe9rias, acampamento, atl, atividades extracurriculares\nkids fun =9: parque infantil, carrossel, trampolins, buffet infantil\nkids gifts =10: mesada, mesada dos mi\xfados, mesada das crian\xe7as, semanada, fada dos dentes\ntoys kids fun gifts =22: brinquedo, brinquedos, lego, legos, boneca, bonecas, boneco, barbie, peluche, peluches, pel\xfacia, ursinho de pel\xfacia, playmobil, carrinho de brinquedo, papagaio de papel, pipa, loja de brinquedos\npets =25: ra\xe7\xe3o, ra\xe7\xe3o para peixes, ra\xe7\xe3o para os peixes, ra\xe7\xe3o dos peixes, ra\xe7\xe3o de peixe, comida para peixes, peixe dourado, peixes dourados, peixinho, peixinhos, plantas para o aqu\xe1rio, plantas de aqu\xe1rio, filtro do aqu\xe1rio, filtro para o aqu\xe1rio, bomba do aqu\xe1rio, ra\xe7\xe3o do c\xe3o, ra\xe7\xe3o do gato, ra\xe7\xe3o do cachorro, ra\xe7\xe3o para o c\xe3o, ra\xe7\xe3o para o gato, ra\xe7\xe3o para o cachorro, ra\xe7\xe3o de cachorro, ra\xe7\xe3o de gato, comida do c\xe3o, comida para o c\xe3o, comida de c\xe3o, comida do gato, comida para o gato, comida de gato, comida do cachorro, comida para o cachorro, comida dos animais, comida dos gatos, areia do gato, areia para o gato, areia de gato, areia dos gatos, biscoitos do c\xe3o, biscoitos para o c\xe3o, trela, coleira, coleira do c\xe3o, coleira do cachorro, brinquedo do c\xe3o, brinquedo do gato, brinquedo para o c\xe3o, brinquedo do cachorro, sacos para o c\xe3o, cama do c\xe3o, cama do gato, arranhador, loja de animais, pet shop, petshop, desparasitante, antipulgas, pipeta, aqu\xe1rio, animal, animais, c\xe3o, c\xe3es, cadela, cachorro, cachorra, gato, gatos, gata, gatinho, cachorrinho, hamster, coelho, cavalo, ra\xe7\xe3o do cavalo, ferrador, ferraduras, gaiola, alpista, comida dos peixes, comida para os peixes\npets health =70: veterin\xe1rio, veterin\xe1ria, veterinario, vet, vacina do c\xe3o, vacina do gato, vacinas do c\xe3o, vacina do cachorro, tosquia, tosquia do c\xe3o, banho e tosa, tosa, banho do cachorro, passeador de c\xe3es, hotel para c\xe3es, hotel canino, creche para c\xe3es, treinador de c\xe3es, adestrador, seguro do c\xe3o\nhealth care =12: rem\xe9dio, rem\xe9dios, medicamento, medicamentos, medica\xe7\xe3o, receita, receitas, analg\xe9sico, analg\xe9sicos, aspirina, aspirinas, ibuprofeno, brufen, ben-u-ron, benuron, paracetamol, dipirona, dorflex, xarope, xarope para a tosse, spray nasal, col\xedrio, pensos r\xe1pidos, pensos, curativos, band-aid, band aid, ligaduras, vitaminas, vitamina, suplementos, suplemento, antibi\xf3tico, antibi\xf3ticos, term\xf3metro, term\xf4metro, anti-histam\xednico, antial\xe9rgico, comprimidos, pastilhas para a garganta, pastilhas para a tosse, p\xedlula, farm\xe1cia, farm\xe1cias, farmac\xeautico, teste de gravidez, teste de covid, l\xedquido das lentes, pomada, tamp\xf5es para os ouvidos, inalador, bomba da asma, magn\xe9sio, m\xe1scaras\nhealth =65: m\xe9dico, m\xe9dicos, m\xe9dica, doutor, doutora, consulta, consultas, consulta m\xe9dica, consulta do m\xe9dico, consulta no m\xe9dico, hospital, cl\xednica, dentista, dentistas, ortodontista, limpeza dos dentes, limpeza dent\xe1ria, chumbo no dente, obtura\xe7\xe3o, canal do dente, aparelho dos dentes, aparelho dent\xe1rio, implante, terapia, terapeuta, psic\xf3logo, psic\xf3loga, psiquiatra, fisioterapia, fisioterapeuta, fisio, quiropr\xe1tico, dermatologista, \xf3tica, \xf3ptica, oftalmologista, oculista, exame \xe0 vista, lentes de contacto, lentes de contato, lentes, raio-x, raio x, resson\xe2ncia, ecografia, ultrassom, an\xe1lises, an\xe1lises ao sangue, an\xe1lises de sangue, exame de sangue, exames m\xe9dicos, vacina, vacinas, opera\xe7\xe3o, cirurgia, urg\xeancia, urg\xeancias, pronto-socorro, pronto socorro, ambul\xe2ncia, taxa moderadora, taxas moderadoras, ginecologista, pediatra, podologista, osteopata, acupuntura, aparelho auditivo, muletas, ortopedista, cardiologista, nutricionista, terapia da fala, fonoaudi\xf3loga, centro de sa\xfade\nhealth =160: \xf3culos, \xf3culos novos, \xf3culos graduados, arma\xe7\xe3o de \xf3culos\nsubs =12: subscri\xe7\xe3o, subscri\xe7\xf5es, assinatura, assinaturas, subscri\xe7\xe3o mensal, assinatura mensal, streaming, vpn, armazenamento na nuvem, armazenamento na cloud, assinatura do jornal, patreon, hosting, dom\xednio, antiv\xedrus\nphone subs housing =18: conta_do_telem\xf3vel, conta_do_celular, conta_do_telefone, conta_de_telefone, conta_de_celular, conta_de_telem\xf3vel, fatura do telem\xf3vel, fatura do telefone, fatura do celular, fatura de telem\xf3vel, tarif\xe1rio, tarif\xe1rio do telem\xf3vel, plano do telem\xf3vel, plano do celular, plano de celular, carregamento do telem\xf3vel, carregar o telem\xf3vel, carregamento de telem\xf3vel, saldo do telem\xf3vel, saldo no telem\xf3vel, recarga do celular, recarga de celular, recarregar o celular, cr\xe9dito no celular, cr\xe9ditos do celular, cart\xe3o sim, chip, chip do celular, dados m\xf3veis, telem\xf3vel, celular, telefone\nsubs housing tech =40: internet, conta_da_internet, conta_da_net, conta_de_internet, fatura da internet, fatura da net, pacote de internet, net, wifi, wi-fi, fibra, net e televis\xe3o, tv cabo, tv a cabo, telefone fixo, pacote de televis\xe3o\nhousing =800: renda, renda da casa, renda do quarto, renda do apartamento, aluguer, aluguer da casa, aluguel, aluguel do apartamento, aluguel da casa, presta\xe7\xe3o da casa, presta\xe7\xe3o do apartamento, cr\xe9dito \xe0 habita\xe7\xe3o, cr\xe9dito habita\xe7\xe3o, empr\xe9stimo da casa, financiamento da casa, financiamento do apartamento, parcela do apartamento, hipoteca, apartamento, quarto, cau\xe7\xe3o, sinal da casa, senhorio\npower housing =70: luz, conta_da_luz, conta_de_luz, fatura da luz, fatura de luz, eletricidade, electricidade, conta_da_eletricidade, fatura da eletricidade, energia, conta_de_energia, conta_da_energia, energia el\xe9trica, g\xe1s, conta_do_g\xe1s, conta_de_g\xe1s, fatura do g\xe1s, bilha de g\xe1s, garrafa de g\xe1s, botija de g\xe1s, botija, botij\xe3o, botij\xe3o de g\xe1s, aquecimento, luz e g\xe1s, g\xe1s natural, \xe1gua e luz\nhousing =45: conta_da_\xe1gua, conta_de_\xe1gua, fatura da \xe1gua, \xe1gua da casa, condom\xednio, conta_do_condom\xednio, quota do condom\xednio, taxa do condom\xednio, taxa de condom\xednio, imi, iptu, mudan\xe7a, mudan\xe7as, carrinha da mudan\xe7a, caminh\xe3o da mudan\xe7a, arrecada\xe7\xe3o, box de arruma\xe7\xe3o, guarda-m\xf3veis, alarme, fatura, faturas, boleto, boletos, contas da casa\ninsurance housing =60: seguro, seguros, seguro da casa, seguro de casa, seguro multirriscos, seguro de vida, seguro residencial, seguro do apartamento\ninsurance health =60: seguro de sa\xfade, seguro sa\xfade, plano dent\xe1rio, plano odontol\xf3gico\ninsurance health =200: plano de sa\xfade, conv\xeanio, conv\xe9nio, conv\xeanio m\xe9dico\ngifts =30: presente, presentes, presentinho, prenda, prendas, prendinha, presente de anivers\xe1rio, presente de anos, prenda de anos, prenda de anivers\xe1rio, presente de natal, presentes de natal, prenda de natal, prendas de natal, presente de casamento, prenda de casamento, casamento, cart\xe3o-presente, cart\xe3o presente, cart\xe3o oferta, vale-presente, vale presente, vale oferta, amigo secreto, amigo oculto, amigo invis\xedvel, batizado, comunh\xe3o, presente do dia da m\xe3e, presente do dia dos namorados, ch\xe1 de beb\xea, lembran\xe7a para, mimo\ngifts home =22: flores, ramo de flores, ramo, buqu\xea, buqu\xea de flores, bouquet, rosas, tulipas, girass\xf3is, florista, floricultura\ngifts =4: cart\xe3o de anivers\xe1rio, cart\xe3o de natal, cart\xe3o de anos, postal, postais, cart\xe3o-postal, papel de embrulho, papel de presente, saco de presente\ngifts gov =20: doa\xe7\xe3o, doa\xe7\xf5es, donativo, donativos, esmola, ong, igreja, d\xedzimo, oferta na igreja, pedit\xf3rio, vaquinha, crowdfunding\nsmoke food fun =6: tabaco, cigarro, cigarros, ma\xe7o de tabaco, ma\xe7o de cigarros, ma\xe7o, tabacaria, mortalhas, tabaco de enrolar, filtros de tabaco, isqueiro, vape, cigarro eletr\xf3nico, cigarro eletr\xf4nico, l\xedquido para vape, charuto, charutos, narguil\xe9, shisha, cannabis\npost office home =7: selo, selos, envio, envios, portes, portes de envio, frete, encomenda, encomendas, estafeta, correio, correios, carta registada, carta registrada, sedex\ngov housing =50: declara\xe7\xe3o de irs, contabilista, contador, contadora, advogado, advogada, not\xe1rio, cart\xf3rio, despachante, passaporte, renova\xe7\xe3o do passaporte, cart\xe3o de cidad\xe3o, cart\xe3o do cidad\xe3o, rg, certid\xe3o, certid\xe3o de nascimento, comiss\xe3o, comiss\xe3o do banco, comiss\xf5es, comiss\xf5es do banco, comiss\xf5es banc\xe1rias, tarifa do banco, tarifa banc\xe1ria, anuidade, anuidade do cart\xe3o, juros, taxa, taxas, seguran\xe7a social, inss, mei, das, darf, sindicato, quota do sindicato\ngov housing =250: impostos, imposto, irs, iva, finan\xe7as, imposto de renda\nsavings =100: etf, etfs, fundo, fundos, fundo de investimento, fundos de investimento, fundo imobili\xe1rio, a\xe7\xf5es, cripto, criptomoedas, bitcoin, ppr, plano de reforma, previd\xeancia, previd\xeancia privada, certificados de aforro, tesouro direto, cdb, investimento, investimentos\nincome =1800: sal\xe1rio, ordenado, vencimento, subs\xeddio de f\xe9rias, subs\xeddio de natal, d\xe9cimo terceiro, 13_sal\xe1rio, reforma, reforma da seguran\xe7a social, pens\xe3o, aposentadoria, adiantamento do sal\xe1rio\nincome =250: b\xf3nus, b\xf4nus, pr\xe9mio do trabalho, trabalho extra, bico, freela, freelance, biscates, comiss\xe3o de vendas, subs\xeddio de desemprego, seguro-desemprego, seguro desemprego, abono, abono de fam\xedlia, abono salarial, bolsa fam\xedlia, bolsa de estudo, bolsa de estudos, dividendo, dividendos, horas extra, horas extras, direitos de autor, rescis\xe3o, fgts, restitui\xe7\xe3o, restitui\xe7\xe3o do irs, restitui\xe7\xe3o do imposto, reembolso do irs, plr\n"),u=A.dg7("food =38: continente, continente bom dia, continente online, pingo doce, lidl, aldi, auchan, jumbo, minipre\xe7o, mini pre\xe7o, dia_super, mercadona, intermarch\xe9, intermarche, intermarch\xea, e.leclerc, leclerc, spar, meu super, amanhecer, coviran, froiz, recheio, makro, el corte ingl\xe9s supermercado, supercor, apol\xf3nia, celeiro, go natural, garrafeira nacional, carrefour, carrefour express, p\xe3o de a\xe7\xfacar, extra_super, assa\xed, assai, atacad\xe3o, atacado, guanabara, mundial, prezunic, zona sul, hortifruti natural da terra, st marche, st. marche, oba hortifruti, sonda, bistek, angeloni, condor, muffato, zaffari, bourbon, bahamas, supermercados bh, verdemar, epa, sam's club, sams club, costco, big, mambo, dia supermercado, mateus, gbarbosa, bompre\xe7o, bretas, tenda atacado\nfood eat =5: a padaria portuguesa, padaria portuguesa, manteigaria, santini, oxxo, ale-hop comida, am pm, ampm, br mania\nfood home clothes =70: el corte ingl\xe9s, el corte ingles, corte ingl\xe9s, americanas, lojas americanas, havan\neat =6: starbucks, costa coffee, dunkin, dunkin donuts, f\xe1brica da nata, caf\xe9 a brasileira, a brasileira, cacau show, kopenhagen, amor aos peda\xe7os, chiquinho sorvetes, bacio di latte, frans caf\xe9, rei do mate, casa do p\xe3o de queijo\neat =13: mcdonald's, mcdonalds, mc donalds, mcdonald, mac, m\xe9qui, mequi, burger king, bk, kfc, telepizza, domino's, dominos, pizza hut, papa john's, five_guys, h3, taco bell, subway, vitaminas, pans, 100_montaditos, montaditos, prego gourmet, honorato, hamburgueria do bairro, a cascata, loja das sopas, sushi shop, noori, ramen ya, nandos, nando's, popeyes, bob's, bobs, habib's, habibs, giraffas, spoleto, china in box, madero, outback, coco bambu, jer\xf4nimo, vivenda do camar\xe3o, divino fog\xe3o, ragazzo, portug\xe1lia, vips, pizzaria zero zero\neat =22: uber eats, ubereats, glovo, bolt food, too good to go, ifood, i food, ai food, rappi, z\xe9 delivery, ze delivery, aiqfome, james delivery\ncare =18: wells, primor, druni, sephora, douglas, perfumes & companhia, perfumes e companhia, rituals, kiko, lush, the body shop, body shop, yves rocher, equivalenza, note, dm, rossmann, clarel, natura, o botic\xe1rio, botic\xe1rio, avon, quem disse berenice, eudora, granado, l'occitane\nclothes =45: zara, mango, primark, h&m, h e m, hm, bershka, pull and bear, pull & bear, pull bear, stradivarius, massimo dutti, uniqlo, lefties, springfield, cortefiel, desigual, oysho, women'secret, womensecret, tezenis, intimissimi, calzedonia, c&a, c e a, kiabi, levi's, levis, shein, asos, zalando, vinted, parfois, mo, tiffosi, salsa jeans, lanidor, sacoor, giovanni galli, quebramar, renner, lojas renner, riachuelo, marisa, hering, reserva, farm, zattini, enjoei, lacoste, tommy hilfiger, calvin klein, pernambucanas, youcom, insider\nshoes clothes =65: foot locker, footlocker, seaside, vans, converse, birkenstock, dr martens, geox, deichmann, crocs, clarks, skechers, foreva, aldo, prof, ccc, arezzo, havaianas, melissa, schutz, usaflex, dafiti, authentic feet, artwalk, all star\nsport clothes fun =50: decathlon, decatlon, decatlhon, sport zone, sportzone, nike, adidas, puma, intersport, jd sports, jd, under armour, new balance, asics, centauro, netshoes, track and field, track & field\ntech =90: worten, fnac, radio popular, r\xe1dio popular, media markt, mediamarkt, pcdiga, pc diga, globaldata, chip7, apple store, apple, istore, gms store, xiaomi, samsung, cex, back market, phone house, magazine luiza, magalu, kabum, casas bahia, ponto frio, fast shop, kalunga\ngaming fun tech =45: gamestop, game stop, playstation store, playstation plus, ps plus, xbox game pass, game pass, nintendo online, nintendo eshop, epic games, riot games, valorant\nhome furniture =30: zara home, h&m home, maisons du monde, casa_shop, tiger, flying tiger, gato preto, a loja do gato preto, area store, vista alegre, viva_home, h\xf4ma, homa, espa\xe7o casa, camicado, tok&stok, tok stok, tok e stok, etna, westwing, mobly, madeira madeira, imaginarium\nhome food =8: loja do chin\xeas, loja dos chineses, chin\xeas da esquina, lojas chinesas, action, normal, primeprix, ale-hop, ale hop, daiso, loja de 1,99, loja de utilidades, 1,99\nfurniture home =80: ikea, conforama, jysk, jom, moviflor, kinda home, sklum, kave home\ntools home garden =40: leroy merlin, leroy, leroy merlin online, aki, brico dep\xf4t, brico depot, bricomarch\xe9, bricomarche, maxmat, bauhaus, wurth, telhanorte, c&c, sodimac, dutra m\xe1quinas, obramax\ngarden home =25: horto do campo grande, jardiland, cobasi garden\ncrafts hobby fun =18: casa da l\xe3, tiger trabalhos, feira dos tecidos\nbooks fun school =18: bertrand, livraria bertrand, almedina, wook, porto editora, livraria lello, lello, note livraria, staples, saraiva, livraria cultura, estante virtual, leitura livraria, travessa, livraria da travessa\nfuel car transit =48: galp, repsol, cepsa, moeve, bp, shell, prio, petrobras, posto ipiranga, ipiranga, ale combust\xedveis, posto shell, posto br, esso, tesla supercharger, miio, mobi.e, mobie, ionity, powerdot\ncar =60: norauto, midas, feu vert, euromaster, carglass, mforce, bosch car service, controlauto, dekra, detran, localiza seminovos\ntransit =12: uber, bolt, cabify, free now, freenow, blablacar, bla bla car, cp, comboios de portugal, fertagus, carris, stcp, metro do porto, metro de lisboa, metropolitano, transtejo, rede expressos, rede expresso, expressos, flixbus, gira, lime, bird patinete, app_99, indrive, sptrans, metr\xf4 rio, supervia, bilhete \xfanico carioca, buser, cometa, ita\xfa bike, bike ita\xfa, clickbus\ntravel transit fun =160: airbnb, booking, booking.com, tap, tap air portugal, ryanair, easyjet, easy jet, vueling, iberia, lufthansa, sata, azores airlines, transavia, wizz air, latam, gol linhas a\xe9reas, voegol, azul linhas a\xe9reas, expedia, trivago, edreams, decolar, cvc, hurb, 123 milhas, pestana, vila gal\xe9, ibis, pousadas de portugal, hertz, europcar, sixt, avis, goldcar, guerin, localiza, movida, unidas, hostelworld, skyscanner, abreu, ag\xeancia abreu, halcon\nkids clothes =30: zippy, chicco, pr\xe9natal, prenatal, mayoral, beb\xe9 confort, carter's, ri happy baby, pbkids\ntoys kids fun gifts =28: toys r us, toysrus, toys, imaginarium brinquedos, science4you, disney store, lego store, ri happy, rihappy\npets =35: zooplus, tiendanimal, kiwoko, goldpet, zu, petz, petlove, cobasi, pet love\nhealth =45: multi\xf3pticas, multiopticas, optivis\xe3o, opticalia, alain afflelou, wells \xf3tica, cuf, luz sa\xfade, hospital da luz, lus\xedadas, trofa sa\xfade, joaquim chaves, germano de sousa, unilabs, minisom, widex, drogasil, droga raia, raia, drogaria s\xe3o paulo, drogaria pacheco, pacheco, pague menos, panvel, ultrafarma, farm\xe1cias nissei, nissei, \xf3ticas carol, \xf3ticas diniz, dasa, fleury, dr consulta, holland & barrett\nsubs fun =13: netflix, spotify, disney plus, disney+, disney, hbo, hbo max, max_tv, amazon prime, prime video, prime, dazn, sport tv, sporttv, eleven sports, benfica tv, filmin, opto, apple music, apple tv, apple one, icloud, google one, google drive, dropbox, youtube premium, youtube music, youtube, crunchyroll, skyshowtime, sky showtime, globoplay, globo play, premiere, telecine, deezer, tidal, twitch, audible, kindle unlimited, kobo plus, office_365, adobe, photoshop, canva, chatgpt, chat gpt, claude, gemini, notion, tinder, bumble, duolingo, strava, linkedin, linkedin premium, expresso assinatura, p\xfablico assinatura, folha de s\xe3o paulo, estad\xe3o, paramount plus, paramount+, wellhub cinema, meli+, meli plus\nsport fun =32: fitness hut, solinca, holmes place, fitness up, virgin active, go fit, gofit, phive, element, vivafit, anytime fitness, smart fit, smartfit, bluefit, bodytech, bio ritmo, selfit, gympass, wellhub, totalpass, urban sports\nphone subs housing =35: meo, nos_tv, vodafone, nowo, digi, uzo, moche, wtf, woo, lycamobile, lebara, tim, vivo, claro_tel, oi_tel, sky, net claro, algar, nextel\npower housing =70: edp, edp comercial, galp energia, endesa, iberdrola, goldenergy, gold energy, plenitude, coop\xe9rnico, luzboa, su eletricidade, e-redes, lisboag\xe1s, enel, cemig, copel, light energia, cpfl, celesc, coelba, equatorial, eletropaulo, comg\xe1s, comgas, ultragaz, liquig\xe1s\nhousing =45: epal, \xe1guas de portugal, \xe1guas do porto, smas, simas, sabesp, cedae, copasa, sanepar, embasa, securitas direct, securitas, prosegur, verisure, idealista, imovirtual, quinto andar, quintoandar, zap im\xf3veis\ninsurance car housing =60: fidelidade, tranquilidade, ageas, allianz, generali, zurich, ok teleseguros, logo seguros, liberty seguros, mapfre, axa, lusitania, porto seguro, bradesco seguros, sulam\xe9rica, azul seguros, youse\ninsurance health =60: m\xe9dis, medis, multicare, advancecare, advance care, unimed, amil, hapvida, notredame interm\xe9dica\npost office home =8: ctt, ctt expresso, dhl, ups, fedex, dpd, gls, nacex, mrw, seur, inpost, loggi, jadlog, melhor envio\ngifts gov =20: unicef, cruz vermelha, c\xe1ritas, banco_alimentar, m\xe9dicos sem fronteiras, greenpeace, wwf, refood, aldeias sos, gofundme, ppl crowdfunding, wikipedia, aacd, teleton\ngifts =25: interflora, etsy, odisseias, smartbox, a vida \xe9 bela, giuliana flores\nfun =12: cinemas nos, nos_tv cinemas, uci, uci cinemas, cineplace, cinema city, cinemark, cin\xe9polis, kinoplex, zoomarine, badoca park, portugal dos pequenitos, serralves, gulbenkian, ccb, ocean\xe1rio de lisboa, ticketline, bol, blueticket, ticketmaster, fever, sympla, ingresso.com, eventim, beto carrero, hopi hari, betano, betclic, bwin, bet365, santa casa, jogos santa casa, blaze, altice arena, meo arena\nsavings =100: trade republic, degiro, etoro, xtb, coinbase, binance, scalable, trading_212, xp, xp investimentos, rico corretora, clear corretora, nuinvest, mercado bitcoin\n? =30: amazon, ebay, olx, custojusto, custo justo, aliexpress, ali express, temu, mercado livre, shopee, miravia, klarna, enjoei usados, feira da ladra, centro comercial, shopping, shopping center, compra na internet, compra online, compras online, compras na internet, loja online, coisas, coisa, coisinhas, coisinha, v\xe1rios, diversos, besteiras, besteira, bobagem, bobagens, disparates\n"),t=D.dK("de do da dos das o a os as ao aos a_ as_ um uma uns umas para pra pro meu minha meus minhas teu tua"),s=D.dK("restaurante cafetaria cafeteria bar cantina taberna tasca italiano chines indiano japones mexicano pizzaria churrascaria buffet rodizio esplanada boteco lanchonete\n"),r=D.dK("subscricao assinatura bilhete bilhetes ingresso ingressos entrada entradas app fatura boleto jogo jogos aula aulas encomenda quota mensalidade prestacao parcela comida jantar almoco compras compra roupa coisas pagamento recarga plano corrida passagem passagens frete lanche\n"),q=D.dK("viagem ferias carro bar mercado entrada entradas bilhete bilhetes bebe cao cachorro gato casa jogo telemovel celular telefone jardim mesa copias cavalo curso aula aulas coisas coisa compras comida sair festa cozinha corte fatura faturas boleto creme colegio escola faculdade universidade casamento aniversario esplanada play switch cartas seguro varios apple papel limpeza agua regua metro base parque revisao corrida quarto bolsa animal praca luz bola terra copo copos quiosque chave prato taca passe receita feira natal papa passeio passeios\n"),p=B.b("^(?:minhas )?compras?(?: online)?$|^shopping$|^einkaufen$",!0,!1,!1),o=B.a5("F<n4>"),n=y.N
o=B.bq(["pets",B.c([D.dy("C\xe3o","cao|caes|cachorros?|cachorra|cadela|hund|dog","trela|coleira|canin|tosa|tosquia|cachorr|caes|cao(?![a-z])"),D.dy("Gato","gatos?|gata|katze|cat","areia|arranhador|gat[oa]"),D.dy("Cavalo","cavalos?|hipica|pferd|horse","ferra|equit|cavalo"),D.dy("Aqu\xe1rio","peixes|aquarios?","peixe"),D.dy("P\xe1ssaros","passaros?|aves","alpista|gaiola")],o),"car",B.c([D.dy("Carro","carro|automovel|auto","pneu|oficina|mecan|oleo|trava|freio|inspec|para-?brisa|portagen|portagem|pedagio|estaciona|multa|conducao|autoescola|lava|bateria|iuc|ipva"),D.dy("Mota","motas?|motos?|motocicleta","mota|moto(?!r)"),D.dy("Bicicleta","bicicletas?|bici|bikes?","bici|bike"),D.dy("Estacionamento","estacionamento|parking|parque","estaciona|zona azul|parquim|emel")],o),"transit",B.c([D.dy("Autocarro e comboio","metro|autocarro|comboio|onibus|trem|cp","metro|autocarro|onibus|comboi|trem|eletrico|bilhete|passe|passage"),D.dy("T\xe1xi","taxis?|uber|bolt","taxi|uber|cabify|bolt|99")],o),"health",B.c([D.dy("Dentista","dentista","dent|obtura|ortodon|aparelho|implante|odonto"),D.dy("M\xe9dico","medicos?|medica|doutor","medic[oa](?!m)|doutor|consult|fisio|clinic|hospital|psico|gineco|pediat|dermat"),D.dy("Farm\xe1cia","farmacia|medicamentos|remedios","farmac|medicament|remedi|comprimid|xarope|receita|ibuprof|paracet|aspirin|vitamin|antibio|drogaria")],o)],n,B.a5("A<n4>"))
n=B.br($.dOG(),n)
n.C(0,$.d6F())
return D.aQv(w,s,null,o,n,t,r,p,u,A.elN(),v,q)})
x($,"eZ5","dOG",()=>D.dK("assim volta eu tu voce voces ele ela nos_ eles elas me te se lhe lhes o a os as a_ as_ meu minha meus minhas teu tua teus tuas seu sua seus suas nosso nossa nossos nossas senhor senhora\num uma uns umas este esta isto estes estas esse essa isso esses essas aquele aquela aquilo outro outra outros outras algum alguma algo alguns algumas mesmo mesma mesmos mesmas proprio\nde do da dos das em no na nos nas num numa nuns dum duma ao aos com por pelo pela pelos pelas para pra pro pros pras desde ate sem sobre entre segundo como contra apos perante sob deste desta disto desse dessa disso neste nesta nisto nesse nessa nisso naquele naquela daquele daquela comigo\ne eh ou nem mas senao que porque pois se nao ja tambem alem depois entao logo mais menos muito tao tanto muita muitos muitas pouco pouca todo toda todos todas tudo cada so somente apenas nada quase aproximadamente bastante cerca aproximado\ntenho tens tem temos tinha ter tive teve tivemos tido ha havia houve haver fazer faz fiz fez feito fizemos fazemos faco\nsou sao es era eram foi foram fui fomos sido ser sera seria seriam estar estou esta_ esta estao estava estavam estive esteve estivemos estamos estado ficar ficou ficaram ficamos fica ficado\ngastar gastei gastou gastamos gastaram gasto gastos gastado gastando pagar paguei pagou pagamos pagaram pago paga pagos pagas pagando pagamento comprar comprei comprou compramos compraram comprado comprado comprando compro custar custou custaram custa custam custava cobrar cobrou cobraram cobram saiu sairam sai sair_ deu dei deixar deixei deixamos deixado deixo valor valeu vale valem\napanhar apanhei apanhamos peguei pegar pegamos pego levar levei levamos levou tomar tomei tomamos beber bebi bebemos comi comemos ir vou vamos ia vim vir viemos voltar voltei trazer trouxe trouxemos buscar fomos_\npor_ poe poem ponha pus coloca coloque colocar coloquei bota bote botar botei mete meter meti metam aponta apontar anota anotar anote anotei regista registar registei registra registrar registrei adiciona adicionar adicione acrescenta acrescentar acrescente lanca lancar lance inclui incluir quero queria gostava gostaria preciso precisava precisei pode podes podias podia posso da_ da_me\npedir pedi pedimos pedido encomendar encomendei encomendamos subir subiu desceu saimos saiam passear passeei usar usei andar andei\nhoje ontem anteontem amanha manha tarde noite madrugada meio-dia dia dias semana semanas mes meses ano anos agora antes cedo momento bocado bocadinho vez vezes passado passada proximo proxima seguinte ultimo ultima ultimos ultimas primeiro primeira primeiros primeiras segunda terceiro terceira\nsegundafeira tercafeira quartafeira quintafeira sextafeira terca quarta quinta sexta sabado domingo\njaneiro fevereiro marco abril maio junho julho agosto setembro outubro novembro dezembro\neuro euros eur centimo centimos centavo centavos cent cents pau paus pila pilas conto contos mango_ reais real brl dolar dolares libra libras franco francos total totais importancia preco quantidade quantia soma\nhum hm hmm ah ai oh ui bom boa bem ok okay ola oi obrigado obrigada favor olha olhe ouve ve ver digamos digo desculpa desculpe perdao espera espere claro certo exato exatamente mal acho creio penso suponho talvez igual sabes sabe verdade va vai ne ta pa pah pronto prontos tipo cara mano porra caramba caraca puxa nossa_ opa eita uau bolas fogo poxa enfim ora\nnovo nova novos novas velho velha bons boas grande grandes pequeno pequena caro cara_ caros caras barato barata baratos baratas bonito bonita rapido rapida gostoso gostosa lindo linda dificil facil\nonde quando quem qual quanto quantos quanta quantas aqui ali la ca perto dentro fora junto juntos\nloja lojas sitio lugar local\nmarido mulher esposa esposo namorado namorada\npessoa pessoas gente malta galera pessoal\ncartao debito credito visa\nunidade unidades pacote saco sacola caixa garrafa lata latas dinheiro_ coisa_ par duzia\ncomprar-me gastar-me\n"))
x($,"faU","d6F",()=>D.dK("dar dei demos deram dou dado dada enviar enviei enviou enviaram enviado envia mandar mandei mandou mandaram mandado manda mando transferir transferi transferiu transferiram transferido transfere transferencia transferencias emprestar emprestei emprestou emprestaram emprestado empresto devolver devolvi devolveu devolveram devolvido devolvem devo deve devia deviam oferecer ofereci ofereceu ofereceram receber recebi recebeu recebemos recebido recebo ganhar ganhei ganhou ganhamos ganho ganha vender vendi vendeu vendemos vendido encontrar encontrei encontrado achei achado entrou entraram entrada_ caiu cairam depositar depositei depositou depositaram depositado deposito deposita doar doei doado perder perdi perdido alugar aluguei alugado arranjar_ arranjei consertar consertei reparei reservar reservei reservado convidar convidei visitar visitei visto_ renovar renovei renovado contratei contratado assinei subscrevi creditaram creditado\nlevantar levantei levantou levantamos levantado levantamento levanta sacar saquei sacou sacamos sacado saque saca multibanco multicaixa atm carregar carreguei carregado carregamos recarregar recarreguei recarregado retirar retirei retirado retira tirar tirei tiramos tirado mover movi movido move passar passei passado_ passa passo mudar mudei muda guardar guardei guardado guarda poupar poupei poupado poupa economizar economizei economizado separar separei separado separa juntei juntar investir investi investido aplicar apliquei aplicado meter metido encher enchi enchemos dividir dividi dividido divide dividimos rachar rachei rachamos rachado desconto promocao oferta_ gorjeta gorjetas reserva total pago fixo fixa mensal pix mbway mb way ted doc transferindo celebrar comemorar vinha vindo\n"))
x($,"faM","dZa",()=>B.b("(?<![a-z])(?:salario|ordenado|vencimento|recebi|recebemos|recebido|recebo|(?:me|nos_?) (?:deu|deram|da|dao|pagou|pagaram|paga|pagam|devolveu|devolveram|devolve|devolvem|devolvera|enviou|enviaram|mandou|mandaram|transferiu|transferiram|emprestou|emprestaram|ofereceu|ofereceram|depositou|depositaram|reembolsou|reembolsaram|creditaram|devia|deviam|passou|passaram|fez um pix|fizeram um pix)|(?:deu|deram|pagou|pagaram|paga|devolveu|devolveram|devolve|enviou|enviaram|mandou|mandaram|transferiu|transferiram|emprestou|emprestaram|ofereceu|ofereceram|depositou|depositaram|reembolsou|reembolsaram|creditaram|devia|deviam|passou|passaram) (?:me|nos_|pra mim|para mim|a mim)|(?:caiu|entrou|cairam|entraram|pingou|pingaram)|devolucao|devolucoes|reembolso|reembolsos|estorno|restituicao|cashback|devolvi|vendi|vendemos|vendido|venda d[aeo]s?|ganhei|ganhamos|premio|encontrei|achei \\$?\\d+|herdei|heranca|entrada_? de dinheiro|bolsa de estudos?|subsidio|abono|dividendos?|rendimentos?|receita de \\$?\\d+|a receber|ganho com)(?![a-z])",!0,!1,!1))
x($,"faS","dZf",()=>B.b("(?<![a-z])(?:lhes? (?:dei|demos|devolvi|paguei|emprestei|mandei|enviei|transferi|devia|ofereci|deixei)|(?:dei|demos|devolvi|devolvemos|paguei|emprestei|mandei|enviei|transferi|ofereci|deixei) (?:lhes?|\\$?\\d+ (?:ao?|a_|para|pra|pro) (?!mim|conta)[a-z]+|(?:ao?|a_|para|pra|pro) (?!mim|conta)[a-z]+ (?:[a-z]+ )?\\$?\\d)|emprestei|gastei|gasto|(?:me|nos_?) (?:cobrou|cobraram|custou|custaram)|(?:cobrou|cobraram|custou|custaram) me)(?![a-z])",!0,!1,!1))})()};
(a=>{a["RA6ewHTBoDujegoCRuHgFCQrkNg="]=a.current})($__dart_deferred_initializers__);
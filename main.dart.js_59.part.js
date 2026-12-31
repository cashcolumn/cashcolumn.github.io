((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
zU(d){var w,v,u,t=B.b("^\\d+",!0,!1).q(d),s=d.split(" ")
if(s.length===2){w=B.as(s[0],null)
v=D.Wq.h(0,s[1])
return w+(v==null?0:v)}if(t==null)u=D.Wq.h(0,d)
else{w=t.b[0]
w.toString
u=B.as(w,null)}return u!=null&&u>=1&&u<=31?u:null},
re(d,e,f){var w=B.aa(B.ah(d,e+1,0,0,0,0,0))
return B.ah(d,e,f>w?w:f,0,0,0,0)},
d_T(d,e){var w=B.ah(B.K(d),B.U(d),B.aa(d),0,0,0,0),v=A.re(B.K(d),B.U(d),e)
return v.dK(w)?A.re(B.K(d),B.U(d)+1,e):v},
eif(d,e){var w,v,u,t=B.b("(?<![^ ])(?:"+("(?:until|till|til|through|ends?(?: in| on)?|ending(?: in)?|stops(?: in)?|expires(?: in)?|runs out(?: in)?) (?:the end of )?(?:("+$.axP()+")(?: (20\\d\\d))?|(20\\d\\d))")+")(?![^ ])",!0,!1).q(d)
if(t==null)return null
w=t.b
v=w[3]
if(v!=null){w=v
w.toString
return B.ah(B.as(w,null),12,31,0,0,0,0)}v=D.h8.h(0,w[1])
v.toString
w=w[2]
u=B.aY(w==null?"":w,null)
if(u==null)u=v<B.U(e)?B.K(e)+1:B.K(e)
return B.ah(u,v+1,0,0,0,0,0)},
a29(d,e,f){var w,v,u,t,s=B.ah(B.K(e),B.U(e),B.aa(e),0,0,0,0)
A.ef3(d,s)
w=new A.cB2(s)
v=new A.cBt()
d.bU(B.b("(?<![^ ])(?:(?:on )?(?:the )?day before yesterday|(?:the )?night before last|(?:the )?other day yesterday)(?![^ ])",!0,!1),new A.cB3(v))
d.bU(B.b("(?<![^ ])(?:(?:from |since )?yesterday(?:'s)?(?: (?:morning|afternoon|evening|night))?|last night(?:'s)?)(?![^ ])",!0,!1),new A.cB4(v))
d.bU(B.b("(?<![^ ])(?:(?:from )?today(?:'s)?|tonight(?:'s)?|this (?:morning|afternoon|evening)(?:'s)?|just now|right now|earlier today)(?![^ ])",!0,!1),new A.cB5(v))
d.bU(B.b("(?<![^ ])(?:(a couple of|a few|a|an|one|\\d{1,3}) (days?|weeks?|months?) ago)(?![^ ])",!0,!1),new A.cBg(v,w,s))
d.bU(B.b("(?<![^ ])(?:(\\d) ((?:mon|tues|wednes|thurs|fri|satur|sun)day)s ago)(?![^ ])",!0,!1),new A.cBj(s,v))
d.bU(B.b("(?<![^ ])(?:(?:(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?last month|last month (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))))(?![^ ])",!0,!1),new A.cBk(v,w,s))
d.bU(B.b("(?<![^ ])(?:(?:on )?(?:last week (?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)|((?:mon|tues|wednes|thurs|fri|satur|sun)day) last week))(?![^ ])",!0,!1),new A.cBl(v,s))
d.bU(B.b("(?<![^ ])(?:(?:some ?time )?last week)(?![^ ])",!0,!1),new A.cBm(v))
d.bU(B.b("(?<![^ ])(?:(?:the )?day after tomorrow)(?![^ ])",!0,!1),new A.cBn(v))
d.bU(B.b("(?<![^ ])(?:tomorrow(?: (?:morning|afternoon|evening|night))?)(?![^ ])",!0,!1),new A.cBo(v))
d.bU(B.b("(?<![^ ])(?:(?:on )?(?:next week (?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)|((?:mon|tues|wednes|thurs|fri|satur|sun)day) next week))(?![^ ])",!0,!1),new A.cBp(v,s))
d.bU(B.b("(?<![^ ])(?:(?:on )?next ((?:mon|tues|wednes|thurs|fri|satur|sun)day))(?![^ ])",!0,!1),new A.cB6(s,v))
d.bU(B.b("(?<![^ ])(?:(?:on )?next week)(?![^ ])",!0,!1),new A.cB7(v))
d.bU(B.b("(?<![^ ])(?:(?:on )?next month)(?![^ ])",!0,!1),new A.cB8(v))
if(!C.b.A(d.a,new A.cB9())){u=new A.cBs(d)
d.bU(B.b("(?<![^ ])(?:(?:(?:from|in|sometime) )?last month)(?![^ ])",!0,!1),new A.cBa(u,v,w,s))
d.bU(B.b("(?<![^ ])(?:"+("(?:(?:in|at|from) )?(?:(?:the )?(early|beginning of|start of|mid|middle of|late|end of) |in )("+$.axP()+")(?! \\d| (?:(?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))")+")(?![^ ])",!0,!1),new A.cBb(s,w,u,v))}d.bU(B.b("(?<![^ ])(?:in (a|\\d{1,2}) (days?|weeks?)(?! (?:trip|pass)))(?![^ ])",!0,!1),new A.cBc(v))
d.bU(B.b("(?<![^ ])(?:(?:on |from |back on )?(?:last |this |this past |past )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)(?:'s)?(?: (?:morning|afternoon|evening|night|lunchtime))?(?! (?:paper|roast|market|league|special)))(?![^ ])",!0,!1),new A.cBd(s,v))
u=new A.cBq(w,s,v)
t=$.axP()
d.bU(B.b("(?<![^ ])(?:"+("(?:on |from )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+t+")(?: (20\\d\\d))?")+")(?![^ ])",!0,!1),new A.cBe(u))
d.bU(B.b("(?<![^ ])(?:"+("(?:on |from )?("+t+") (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2})(?: (20\\d\\d))?")+")(?![^ ])",!0,!1),new A.cBf(u))
d.bU(B.b("(?<![^ ])(?:"+("on (?:the )?(\\d{1,2}) (?:of )?("+t+")")+")(?![^ ])",!0,!1),new A.cBh(u))
d.bU(B.b("(?<![^ ])(?:(?:on|from) (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry|thing)))(?![^ ])",!0,!1),new A.cBi(s,v,w))},
ef3(d,e){var w,v=new A.cvW(e),u=new A.cw5(e),t=new A.cwb(e)
d.bU(B.b("(?<![^ ])(?:(?:not|no|isn't|is not|don't make it|no longer|never) (?:a |an )?(?:recurring|repeating|monthly|weekly|regular|fixed|standing order|subscription|recurring one)(?: (?:one|expense|cost|payment|thing))?|(?:just|only) (?:the )?(?:once|one time|this once|one off|one-off)|one[ -]off|one time only|not every (?:month|week|year))(?![^ ])",!0,!1),new A.cuh())
w=new A.cvN(v,e)
d.bU(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month)(?: ,)?(?: (?:starting|always|due|from))? (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry)))(?![^ ])",!0,!1),new A.cui(w))
d.bU(B.b("(?<![^ ])(?:(?:always |due )?(?:on |at )?the (?:last|end)(?: day)? (?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month))(?![^ ])",!0,!1),new A.cuj(w))
d.bU(B.b("(?<![^ ])(?:(?:always |due )?(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?: day)? (?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month))(?![^ ])",!0,!1),new A.cuu(w))
d.bU(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? ((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:week|month|year|day|monday|tuesday|wednesday|thursday|friday|saturday|sunday)))(?![^ ])",!0,!1),new A.cuF(w))
d.bU(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? (\\d{1,2}) months (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))(?![^ ])",!0,!1),new A.cuQ(w))
w=$.axP()
d.bU(B.b("(?<![^ ])(?:"+("(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year) (?:on |in )?(?:the )?("+w+")(?: (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2}))?")+")(?![^ ])",!0,!1),new A.cv0(v,t))
d.bU(B.b("(?<![^ ])(?:"+("(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year) (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+w+")|(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+w+") (?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year)|(?:on )?("+w+") (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2}) (?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year)")+")(?![^ ])",!0,!1),new A.cvb(v,t))
d.bU(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? (other|second|2|\\d) ?(?:weeks? )?(?:on )?|(biweekly|bi-weekly|fortnightly|(?:every|each)(?: single)? fortnight) (?:on )?|(?:(?:every|each)(?: single)? week|weekly|(?:every|each)(?: single)?) (?:on )?)((?:mon|tues|wednes|thurs|fri|satur|sun)day)s?)(?![^ ])",!0,!1),new A.cvm(v,u))
d.bU(B.b("(?<![^ ])(?:(?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)days)(?! ago))(?![^ ])",!0,!1),new A.cvx(v,u))
d.bU(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? (\\d{1,2}|other|second|third|couple of) (days?|weeks?|months?|years?))(?![^ ])",!0,!1),new A.cvH(v,new A.cw4()))
D.dK_.aK(0,new A.cuk(d,"(?:repeats? |repeating |recurring |recurs )?",v))
d.bU(B.b("(?<![^ ])(?:% (?:, )?(?:(?:starting|starts|from|always|due|beginning|and) )*(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry)))(?![^ ])",!0,!1),new A.cul(e))
d.bU(B.b("(?<![^ ])(?:%(?: (?:and )?%)+)(?![^ ])",!0,!1),new A.cum())
v=new A.cvI()
d.bU(B.b("(?<![^ ])(?:"+("% (?:, )?(?:until|till|til|through|ending|ends)(?: the end of)?(?: in)? ("+w+")(?: (20\\d\\d))?")+")(?![^ ])",!0,!1),new A.cun(e,v))
d.bU(B.b("(?<![^ ])(?:% (?:until|till|til|through) (?:the end of )?(20\\d\\d))(?![^ ])",!0,!1),new A.cuo(v))
d.bU(B.b("(?<![^ ])(?:% for (?:the next )?(\\d{1,2}) (months|years|weeks))(?![^ ])",!0,!1),new A.cup(e,v))},
cB2:function cB2(d){this.a=d},
cBt:function cBt(){},
cBu:function cBu(){},
cB3:function cB3(d){this.a=d},
cB4:function cB4(d){this.a=d},
cB5:function cB5(d){this.a=d},
cBg:function cBg(d,e,f){this.a=d
this.b=e
this.c=f},
cBj:function cBj(d,e){this.a=d
this.b=e},
cBk:function cBk(d,e,f){this.a=d
this.b=e
this.c=f},
cBl:function cBl(d,e){this.a=d
this.b=e},
cBm:function cBm(d){this.a=d},
cBn:function cBn(d){this.a=d},
cBo:function cBo(d){this.a=d},
cBp:function cBp(d,e){this.a=d
this.b=e},
cB6:function cB6(d,e){this.a=d
this.b=e},
cB7:function cB7(d){this.a=d},
cB8:function cB8(d){this.a=d},
cB9:function cB9(){},
cBs:function cBs(d){this.a=d},
cBa:function cBa(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cBb:function cBb(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cBc:function cBc(d){this.a=d},
cBd:function cBd(d,e){this.a=d
this.b=e},
cBq:function cBq(d,e,f){this.a=d
this.b=e
this.c=f},
cBr:function cBr(d){this.a=d},
cBe:function cBe(d){this.a=d},
cBf:function cBf(d){this.a=d},
cBh:function cBh(d){this.a=d},
cBi:function cBi(d,e,f){this.a=d
this.b=e
this.c=f},
cvW:function cvW(d){this.a=d},
cw0:function cw0(){},
cw5:function cw5(d){this.a=d},
cwb:function cwb(d){this.a=d},
cuh:function cuh(){},
cu4:function cu4(){},
cvN:function cvN(d,e){this.a=d
this.b=e},
cui:function cui(d){this.a=d},
cuj:function cuj(d){this.a=d},
cuu:function cuu(d){this.a=d},
cuF:function cuF(d){this.a=d},
cuQ:function cuQ(d){this.a=d},
cv0:function cv0(d,e){this.a=d
this.b=e},
cvb:function cvb(d,e){this.a=d
this.b=e},
cvm:function cvm(d,e){this.a=d
this.b=e},
cvx:function cvx(d,e){this.a=d
this.b=e},
cw4:function cw4(){},
cvH:function cvH(d,e){this.a=d
this.b=e},
cuk:function cuk(d,e,f){this.a=d
this.b=e
this.c=f},
cu3:function cu3(d,e){this.a=d
this.b=e},
cul:function cul(d){this.a=d},
cum:function cum(){},
cu2:function cu2(){},
cvI:function cvI(){},
cun:function cun(d,e){this.a=d
this.b=e},
cuo:function cuo(d){this.a=d},
cup:function cup(d,e){this.a=d
this.b=e},
df9(d){return new B.im(A.ecP(d),x.D)},
ecP(d){return function(){var w=d
var v=0,u=1,t=[],s
return function $async$df9(e,f,g){if(f===1){t.push(g)
v=u}for(;;)switch(v){case 0:v=2
return e.b=w,1
case 2:v=C.c.bA(w,"'s")?3:4
break
case 3:v=5
return e.b=C.c.P(w,0,w.length-2),1
case 5:case 4:v=C.c.bA(w,"s'")?6:7
break
case 6:v=8
return e.b=C.c.P(w,0,w.length-1),1
case 8:case 7:s=w.length
v=s>3&&C.c.bA(w,"s")&&!C.c.bA(w,"ss")?9:11
break
case 9:v=12
return e.b=C.c.P(w,0,s-1),1
case 12:v=C.c.bA(w,"es")?13:14
break
case 13:v=15
return e.b=C.c.P(w,0,s-2),1
case 15:case 14:v=C.c.bA(w,"ies")?16:17
break
case 16:v=18
return e.b=C.c.P(w,0,s-3)+"y",1
case 18:case 17:v=10
break
case 11:v=s>2?19:20
break
case 19:v=21
return e.b=w+"s",1
case 21:case 20:case 10:return 0
case 1:return e.c=t.at(-1),3}}}},
LY(d){var w,v,u
for(w=new B.mq(A.df9(d).a());w.k();){v=w.b
u=$.F9().h(0,v)
if(u!=null)return u}return null},
dd(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=B.c([],x.k)
for(w=0;v=a0.length,w<v;){if(a0[w].a!==D.ak){++w
continue}u=Math.min($.dXK(),v-w)
v=w>0
t=w-1
s=w===0
r=w>1
q=w-2
p=w+2
o=w+1
n=null
for(;;){if(!(u>0&&n==null))break
A:{m=C.b.b_(a0,w,w+u)
if(C.b.A(m,new A.cBw()))break A
l=B.A(m).i("aq<1,i>")
k=new B.aq(m,new A.cBx(),l).a8(0," ")
j=v?a0[t].c:""
if(k==="tim")break A
if(k==="next"){i=B.b("^(?:at|from)$",!0,!1)
h=!0
if(!i.b.test(j))if(!(s&&a0.length>1&&a0[1].a===D.a0))i=s&&a0.length===1
else i=h
else i=h}else i=!1
if(!i){g=!1
if(k==="card"){if(j==="a"){if(r){i=B.b("^(?:with|on|by|via)$",!0,!1)
h=a0[q]
i=i.b.test(h.c)}else i=!1
i=!i}else i=g
g=i}}else g=!0
if(u===1){i=C.b.gE(m)
i=i.a===D.ak&&$.j2().j(0,i.c)&&!g}else i=!1
if(i)break A
if(k==="card"){l=C.b.gE(m)
i=$.F9().h(0,"birthday card")
i.toString
n=new A.qc(w,1,k,l.b,i)
break A}if(k==="boots"){i=B.b("^(?:new|of|for|winter|some|my|these|those|leather|rubber|snow|rain|work|cowboy|bought|got|two)$",!0,!1)
i=!i.b.test(j)}else i=!1
if(i){l=C.b.gE(m)
i=$.F9().h(0,"superdrug")
i.toString
n=new A.qc(w,1,k,l.b,i)
break A}i=B.b("^(?:pints?|bottles?|glass|glasses|bag|bowl|cup|pot|plate|shots?)$",!0,!1)
if(i.b.test(k)&&p<a0.length&&a0[o].c==="of"&&A.LY(a0[p].c)!=null)break A
if(k==="top"&&o<a0.length&&a0[o].c==="up")break A
f=A.LY(k)
if(f==null)break A
e=new B.aq(m,new A.cBy(),l).a8(0," ")
l=B.b("^(?:the|a|an|my|our)\\s+",!1,!1)
n=new A.qc(w,u,k,B.fV(e,l,"",0),f)}--u}if(n==null&&a0[w].c.length>=6)n=A.ee8(a0[w],w)
if(n==null)w=o
else{d.push(n)
w+=n.b}}return d},
ee8(d,e){var w,v
if(d.a===D.ak&&$.j2().j(0,d.c))return null
w=d.c
v=$.eeg.cH(w,new A.cpa(w))
return v==null?null:new A.qc(e,1,w,d.b,v)},
dfR(d,e){var w,v,u=d.length,t=e.length
if(u<t)return A.dfR(e,d)
w=0
for(;;){if(!(w<t&&d[w]===e[w]))break;++w}if(w===u)return!1
v=w+1
return u===t?C.c.a7(d,v)===C.c.a7(e,v):C.c.a7(d,v)===C.c.a7(e,w)},
np(d,e,f){return new A.E0(d,B.b("^(?:"+e+")$",!0,!1),B.b("\\b(?:"+e+"|"+f+")",!0,!1))},
cW3(d){var w=B.B(d.toLowerCase(),"&","and"),v=B.b("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1)
return C.c.T(B.B(w,v," "))},
e0O(d){var w=d.length
return w>3&&C.c.bA(d,"s")&&!C.c.bA(d,"ss")?C.c.P(d,0,w-1):d},
xA(d){var w=C.c.bX(A.cW3(d),B.b("\\s+",!0,!1))
return new B.aq(w,A.dh9(),B.A(w).i("aq<1,i>")).a8(0," ")},
Gm(d,e){var w,v,u,t,s,r,q
if(d.length===0)return null
w=B.A(d).i("n<1>")
v=w.i("w.E")
u=B.x(new B.n(d,new A.aGR(),w),v)
t=B.x(new B.n(d,new A.aGS(),w),v)
w=new A.aGU()
v=new A.aGV()
if(t.length!==0){s=C.b.gE(t)
if(u.length===0)return s
r=A.d7G(u)
if(v.$1(s))q=w.$1(r)||v.$1(r)
else q=!1
if(q)return s
if(w.$1(s)&&v.$1(r))return s
w=s.e.a
if(w.length!==0)w=C.b.gE(w)===B.a3(r.e.a)&&D.eI1.j(0,C.b.gE(w))||D.eH9.j(0,r.c)
else w=!1
if(w)return s
return r}r=A.d7G(u)
if(v.$1(r))v=C.b.A(u,w)||C.b.A(e,new A.aGT())
else v=!1
if(v){w=B.a3(new B.n(u,w,B.A(u).i("n<1>")))
return w==null?r:w}return r},
d7G(d){var w=B.A(d).i("n<1>"),v=new B.n(d,new A.aGL(),w)
if(!v.ga2(0))return v.gE(0)
w=B.a3(new B.n(d,new A.aGM(),w))
return w==null?C.b.gE(d):w},
qc:function qc(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cBw:function cBw(){},
cBx:function cBx(){},
cBy:function cBy(){},
cpa:function cpa(d){this.a=d},
E0:function E0(d,e,f){this.a=d
this.b=e
this.c=f},
aGJ:function aGJ(d){this.a=d
this.b=$},
aGK:function aGK(){},
aGW:function aGW(d){this.a=d},
aGX:function aGX(d){this.a=d},
aGY:function aGY(d){this.a=d},
aGN:function aGN(d,e){this.a=d
this.b=e},
aGO:function aGO(d){this.a=d},
aGP:function aGP(d){this.a=d},
aGQ:function aGQ(d){this.a=d},
aGR:function aGR(){},
aGS:function aGS(){},
aGU:function aGU(){},
aGV:function aGV(){},
aGT:function aGT(){},
aGL:function aGL(){},
aGM:function aGM(){},
efB(d){var w,v,u,t,s,r,q,p=d.h(0,2)
p.toString
w=B.as(p,null)
p=d.h(0,3)
p.toString
v=B.as(p,null)
u=d.h(0,1)
if(w===50&&v===50)return"in half"
if(u==null&&d.h(0,4)==null){if(w===7&&v===11)return"7-Eleven"
if(w===1&&v===2)return"half"
if(w<v&&v<=4){p=d.h(0,0)
p.toString
return p}}if(w<=12)t=$.dh7&&v<=12
else t=!0
s=t?v:w
r=t?w:v
if(s<1||s>12||r<1||r>31){p=d.h(0,0)
p.toString
return p}A:{if(1===r||21===r||31===r){p="st"
break A}if(2===r||22===r){p="nd"
break A}if(3===r||23===r){p="rd"
break A}p="th"
break A}q=d.h(0,4)==null?"":" 20"+B.e(d.h(0,4))
return"on "+C.cf[s-1]+" "+r+p+q},
dh8(d){var w,v,u,t=null,s=B.ao(B.ao(d,$.dUs(),A.eig(),t),$.dW6(),new A.cBA(),t),r=$.dLw(),q=B.ao(B.ao(B.ao(B.B(s,r,"a hundred"),$.dOw(),new A.cBB(),t),$.dR6(),new A.cBC(),t),$.dRC(),new A.cBD(),t)
for(s=$.dKK(),r=s.length,w=0;w<s.length;s.length===r||(0,B.o)(s),++w){v=s[w]
q=B.B(q,v.a,v.b)}for(s=$.dT_(),r=s.length,w=0;w<s.length;s.length===r||(0,B.o)(s),++w){v={}
u=s[w]
v.a=null
v.a=u.b
q=B.ao(q,u.a,new A.cBE(v),t)}return q},
cBA:function cBA(){},
cBB:function cBB(){},
cBC:function cBC(){},
cBD:function cBD(){},
cBE:function cBE(d){this.a=d},
cW4(d){var w=J.Mv(d)
C.b.cd(w,new A.aH_())
return new B.aq(w,B.awr(),B.A(w).i("aq<1,i>")).a8(0,"|")},
xB(d){return B.b(d,!1,!1)},
cW5(d){var w=B.b("\\s+",!0,!1),v=B.B(d.toLowerCase(),w," ")
w=D.zf.h(0,v)
return w==null?$.ax7().h(0,v):w},
d7J(d){var w,v,u
if(d==null)return null
w=C.c.bX(d.toLowerCase(),B.b("[\\s-]",!0,!1))
v=D.qf.h(0,C.b.gE(w))
v.toString
if(w.length<2)return v
u=D.qf.h(0,w[1])
u.toString
return v>=20&&u<10?v+u:null},
d7H(d){var w=B.dl(C.c.F(B.B(d,",","")," ","."))
return C.h.a3((w==null?0:w)*100)},
e0Q(d){var w,v,u,t=$.djQ().q(d)
if(t!=null){w=t.b[2]
w.toString
w=!E.EY(w)}else w=!0
if(w)return null
w=t.b
v=w[2]
v.toString
v=A.cW5(v)
v.toString
u=B.b("\\b(?:all|both|every)",!1,!1)
w=w[1]
w.toString
return new B.YO(u.b.test(w),v)},
d7I(d,e){var w=C.e.S(d,100)===0&&!E.d_M(E.wU(e).a)?0:2
return C.h.ar(d/100,w)+" dollars"},
e0R(d){var w,v,u,t=null,s={},r=B.c([],x.f),q=B.ao(d,$.djW(),new A.aH6(),t)
s.a=q
q=B.ao(q,$.djR(),new A.aH7(),t)
s.a=q
w=new A.aHd(r)
q=B.ao(B.ao(q,$.d1a(),new A.aH8(w),t),$.djP(),new A.aH9(w),t)
s.a=q
q=B.ao(q,$.d1b(),new A.aHa(s,r),t)
s.a=q
q=B.ao(q,$.djS(),new A.aHb(r),t)
s.a=q
v=$.djT().q(q)
w=!1
if(r.length===0)if(v!=null){w=v.b[1]
w.toString
w=E.EY(w)}if(w){w=v.b
u=w[1]
u.toString
u=A.cW5(u)
u.toString
r.push(new B.d(0,u))
s.a="dollars "+B.e(w[2])}if(r.length===0)return t
if(C.b.aJ(r,new A.aHc()))return t
return new A.aGZ(s.a,r)},
e0P(d,e){var w,v,u,t,s,r,q,p,o,n,m,l
for(w=e.a,v=x.a,u=B.bi(w,0,v),t=J.a0(u.a),u=u.b,s=new B.bQ(t,u);s.k();){r=s.c
r=r>=0?new B.d(u+r,t.gu()):B.a4(B.aW())
q=r.a
p=r.b
if(p.ch!=null||q>=d.length)continue
o=d[q]
r=o.ch
if(r!=null&&o.c===p.c)p.ch=r}u=B.c([],x.m)
for(v=B.bi(d,0,v),t=J.a0(v.a),v=v.b,s=new B.bQ(t,v),r=J.am(w);s.k();){n=s.c
n=n>=0?new B.d(v+n,t.gu()):B.a4(B.aW())
q=n.a
o=n.b
if(o.ch!=null&&q<r.gt(w)&&Math.abs(r.h(w,q).a)<Math.abs(o.a)){n=o.ch
n.toString
u.push(new B.d(n,Math.abs(o.a)-Math.abs(r.h(w,q).a)))}}if(u.length!==1)return
w=J.bK(e.b,new A.aH1())
m=B.x(w,w.$ti.i("w.E"))
if(C.b.cc(m,0,new A.aH2(),x.S)===C.b.gU(u).b)for(w=m.length,l=0;l<m.length;m.length===w||(0,B.o)(m),++l)m[l].ch=C.b.gU(u).a},
aGZ:function aGZ(d,e){this.a=d
this.b=e},
aH_:function aH_(){},
aH6:function aH6(){},
aH7:function aH7(){},
aHd:function aHd(d){this.a=d},
aH8:function aH8(d){this.a=d},
aH9:function aH9(d){this.a=d},
aHa:function aHa(d,e){this.a=d
this.b=e},
aHb:function aHb(d){this.a=d},
aHc:function aHc(){},
aH3:function aH3(d){this.a=d},
aH4:function aH4(d){this.a=d},
aH5:function aH5(){},
aH0:function aH0(d){this.a=d},
aH1:function aH1(){},
aH2:function aH2(){},
zF(d,e,f,g){return new A.aqP(d,e,f,g,B.c([],x.R),B.H(x.a))},
zG(d){return B.b(d,!1,!1)},
e9E(d,e){var w,v,u
for(w=e-1;w>=0;--w){v=d[w]
u=v.a
if(u===D.a0||u===D.bV||v.c==="and")return!1
if(u===D.ak){v=$.j2().j(0,v.c)
v=!v}else v=!1
if(v)return!0}return!1},
cZi(d){return C.c.T(new B.aq(B.c(d.b.split(" "),x.s),new A.c59(),x.C).a8(0," "))},
LI(d){var w,v,u,t,s=d.c.toLowerCase(),r=B.H(x.N)
if(s.length!==0)r.D(0,s)
for(w=s.split(" "),v=w.length,u=0;u<v;++u){t=w[u]
if(t.length>2&&!$.j2().j(0,t))r.D(0,t)}w=d.y
if(w!=null)r.D(0,w.toLowerCase())
return r},
e8n(c4,c5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=null
c5.bU(B.b("(?<![^ ])(?:the (?:very )?(?:(top|bottom) one|one (?:at|on|right at) the (?:very )?(top|bottom)))(?![^ ])",!0,!1),new A.bHA())
w=B.b("^(?:(?:no|please|and|,) )*(?:put|add|bring) (?:the )?(.+?) back(?: in)?(?: please)?$",!0,!1).q(c5.gc0())
if(w!=null){v=B.aB(J.bK(c4.b,new A.bHB(w)))
if(v!=null){v.e=!0
c4.r.D(0,v)
return!0}}u=c4.b
t=J.bK(u,new A.bHC())
s=B.x(t,t.$ti.i("w.E"))
if(s.length===0)return!1
A.e8p(c4,c5,s)
t=c5.gc0()
r=B.b(" [.,](?= |$)",!0,!1)
q=C.c.T(C.c.F(B.B(t,r,""),$.d3F(),""))
t=c5.a
r=B.A(t).i("n<1>")
p=B.x(new B.n(t,new A.bHN(),r),r.i("w.E"))
t=B.A(s).i("n<1>")
o=B.aB(new B.n(s,new A.bHV(),t))
if(o==null)o=C.b.gG(s)
r=c5.a
n=new A.zm(c4,u,r,"!!",!1)
m=new A.bI2(n)
l=new A.bI1(n,c4)
k=o.z
j=!1
if(k!=null)if(p.length===1)if(C.b.gG(r).a===D.ak){r=B.b("\\$?\\d+ (?:too|also|as well)$",!0,!1)
r=r.b.test(q)}else r=j
else r=j
else r=j
if(r){r=B.c([],x.U)
for(j=c5.a,i=j.length,h=0;h<j.length;j.length===i||(0,B.o)(j),++h){g=j[h]
if(g.a===D.ak)r.push(g)}f=c4.a.pe(r).a
r=f==null
j=r?c3:f.a
if(j==o.b)if(r)r=o.c.length!==0&&A.dd(c5.a).length!==0
else r=!0
else r=!1
if(r){u=c5.a
e=B.c(u.slice(0),B.A(u))
e.pop()
C.b.cL(e,new A.bHW())
c4.a8E(e)
for(u=c4.f,t=u.length,h=0;h<t;++h){v=u[h]
v.z=k
v.d=o.d}return!0}}r=!1
if(p.length>1)if(!(o.x!=null&&o.w!=null)){r=B.b("^(?:make|split|turn|divide)\\b",!0,!1)
r=r.b.test(q)}if(r){d=c4.fe(p[p.length-2],n.mk(o))
a0=c4.fe(C.b.gG(p),n.mk(o))
if(d+a0===Math.abs(o.a)){v=o.aT()
v.db=null
v.bq(a0)
c4.f.push(v)
return l.$2(B.c([o],x.R),new A.bHX(d))}}if(A.e8m(c4,c5.gc0(),q,p,o,n,l))return!0
r=p.length
if(r===0)return A.e8o(c4,q,c5,s,o,n,l)
j=!1
if(o.z!=null)if(r===1){r=B.b("^(?:(?:it|that|which|price|the price)(?:'s|'ll be| will be| is| goes)? )?(?:going |goes |go )?(?:(?:up|down) )?(?:to )?(?:be )?(?:\\$?\\d+ .*\\b(?:from|starting|as of|in|next)\\b|(?:from|starting|as of|in|next)\\b.* \\$?\\d+$)",!0,!1)
if(r.b.test(q)){r=B.b("\\b(?:january|february|march|april|may|june|july|august|september|october|november|december|next (?:month|year))\\b",!0,!1)
r=r.b.test(q)}else r=j}else r=j
else r=j
if(r)return!0
if(p.length===1){a1=C.b.gU(p)
a2=new A.bI3(c4,a1,n)
t=B.b("^(?:(?:better|make|let's|say|call|take|i think|i guess|maybe|perhaps|probably|possibly|it|that|might|may|could|must|have|been|be|was|is|it's|more|like|closer|to|actually|rather) )+\\$?\\d+$",!0,!1)
r=!1
if(t.b.test(q)){t=B.b("perhaps|say|call|take|have been|more like|closer to|better|maybe|might|probably|possibly",!0,!1)
if(t.b.test(q))t=!(o.x!=null&&o.w!=null)
else t=r}else t=r
if(t)return l.$2(B.c([o],x.R),new A.bHY(a2))
t=B.b("^(?:i )?gave (?:them |him |her )?\\$?\\d+$|^\\$?\\d+ with (?:the )?tip$",!0,!1)
a3=t.b.test(q)
if(!(o.x!=null&&o.w!=null))if(!a3){t=B.b("^(?:(?:(?:that's|that was) a )?typo(?: (?:it's|it was|should be))?|(?:i )?round(?:ed)?(?: it)?(?: up)? to|or(?: was it| maybe)?) \\$?\\d+$",!0,!1)
t=t.b.test(q)}else t=!0
else t=!1
if(t){a4=a2.$1(o)
a5=Math.abs(o.a)
if(a3)u=a4<=a5||a4>a5*1.35
else u=!1
if(u)return a3&&a4>a5
return l.$2(B.c([o],x.R),new A.bHZ(a3,a4,a5))}t=B.b("^\\$?\\d+ off(?: with (?:a |the |my )?(?:coupon|voucher|discount|code|app))?$",!0,!1)
if(t.b.test(q)){a4=c4.fe(a1,D.cm)
if(a4<Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bI_(a4))}t=B.b("^(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))?(?: (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking|reimburses|is reimbursing|refunds)|(?:'s| is) chipping in)|(?:he|she|they)(?:'s|'re|'ll| is| are| will)? (?:giving|gives?|gave|paying|pays?|owes?|sending|sends?) me) \\$?\\d+(?: back)?(?: (?:of|for|towards) (?:it|that))?$",!0,!1)
if(t.b.test(q))t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){a4=c4.fe(a1,D.cm)
if(a4<Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bI0(a4))}if(B.b("^\\$?\\d+ (?:(?:is|are|was|were) for|goes to|go to|is going to) (?:my |the )?([a-z]+)$",!0,!1).q(q)!=null)t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){a6=C.b.kR(c5.a,new A.bHD())
a7=n.Z3("of that $1 for "+a6.c,o)
if(a7!=null){c4.r.C(0,a7.a)
u=B.c([],x.R)
for(t=a7.b,r=t.length,j=a6.b,i=j.length===0,h=0;h<t.length;t.length===r||(0,B.o)(t),++h){v=t[h]
v.c=i?j:j[0].toUpperCase()+C.c.a7(j,1)
if(v.b==null)v.b=o.b
u.push(v)}C.b.C(c4.f,u)
return!0}}a8=c4.fe(a1,D.cm)
t=B.b("^(?:(?:i|we|they|then|just) )*(?:(?:got|get|getting) \\$?\\d+ (?:back|refunded)|(?:gave|refunded) (?:me |us )?\\$?\\d+(?: back)?|\\$?\\d+ (?:was |were )?refunded)(?: (?:on|for|from) (?:it|that))?$",!0,!1)
r=!1
if(t.b.test(q)){t=o.a
if(t<0)t=!(o.x!=null&&o.w!=null)&&a8<Math.abs(t)
else t=r}else t=r
if(t)return l.$2(B.c([o],x.R),new A.bHE(a8))
t=B.b("^(?:(?:they|it|that|those) )?(?:was |were |is |are )?(?:(?:originally|normally|usually|reduced from|down from|on sale from|marked down from|instead of) \\$?\\d+|\\$?\\d+ (?:originally|normally|usually|before(?: the sale)?))$",!0,!1)
if(t.b.test(q))return!0
t=B.b("^(?:add|put|plus) (?:another )?\\$?\\d+ (?:more )?(?:on top|on it|on that|to it|to that)$",!0,!1)
if(t.b.test(q)){a4=c4.fe(a1,D.cm)
return l.$2(B.c([o],x.R),new A.bHF(a4))}t=B.b("^i (?:only |just )+paid \\$?\\d+(?: of (?:it|that|them))?$",!0,!1)
if(t.b.test(q)&&a2.$1(o)<Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bHG(a2))
t=B.b("^(?:times|x) \\$?\\d+$",!0,!1)
r=!1
if(t.b.test(q)){t=a1.e
j=t==null
if((j?0:t)>1)t=(j?0:t)<30
else t=r}else t=r
if(t)return l.$2(B.c([o],x.R),new A.bHH(a1))
t=B.b("^(?:minus|less) \\$?\\d+ (?:in |of |from )?(?:[a-z]+ )?(?:points|cash ?back|rewards?|bonus|voucher|coupon|discount|deposit)$",!0,!1)
if(t.b.test(q)&&c4.fe(a1,D.cm)<Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bHI(c4,a1))
a9=B.b("^(minus|less|plus|add|with) (?:a |an )?(\\d{1,2}) percent(?: (?:tip|extra|more|off|discount))?$",!0,!1).q(q)
if(a9!=null)t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){u=a9.b[2]
u.toString
b0=B.as(u,c3)
u=B.b("minus|less",!0,!1)
u=u.b.test(q)
return l.$2(B.c([o],x.R),new A.bHJ(b0,!u,q))}b1=B.b("(\\d{1,2}) percent (?:off|discount|less|cheaper|reduction)",!0,!1).q(q)
if(b1!=null){u=b1.b
t=u[1]
t.toString
a9=B.as(t,c3)
u=m.$1(C.c.P(q,0,u.index))
return l.$2(B.c([u==null?o:u],x.R),new A.bHK(a9))}b2=B.b("^(?:(?:that|it|there|they|those) (?:was|were)|i (?:had|got|bought)|make (?:that|it)) (\\d) of (?:them|those|these)$",!0,!1).q(q)
if(b2!=null){u=b2.b[1]
u.toString
b0=B.as(u,c3)
return l.$2(B.c([o],x.R),new A.bHL(b0))}t=B.b("\\b(?:bank|receipt|statement|bill|app|email|invoice)(?: here)? (?:says|said|shows|showed|has|reads|is|was)\\b|\\b(?:receipt|statement)\\b",!0,!1)
if(t.b.test(q)){v=m.$1(q)
return l.$2(B.c([v==null?o:v],x.R),new A.bHM(a2))}t=B.b("^(?:with|including|incl) (?:the |a )?tip(?: (?:it was|it's|that's|that was|it came to))? \\$?\\d+$",!0,!1)
if(t.b.test(q)){a4=a2.$1(o)
if(a4>Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bHO(a4))}b3=B.b("^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]* (?:pays|paid|is paying|will pay|covers|owes me|gives me|gave me|chipped in|is giving me) \\$?\\d+ (?:of|for|towards|toward|on) (.+)$",!0,!1).q(q)
if(b3!=null){t=b3.b
r=t[1]
r.toString
if(new A.bI4().$1(r))v=o
else{t=t[1]
t.toString
v=m.$1(t)}a4=c4.fe(a1,D.cm)
if(v!=null&&a4<Math.abs(v.a))return l.$2(B.c([v],x.R),new A.bHP(a4))}t=B.b("^ref(?: also)? (?:included|includes|contained|contains|has|had)(?: also)? (.+)$",!0,!1)
r=n.rL(q)
r=r==null?c3:r.b
if(t.q(r==null?"":r)!=null){t=m.$1(q)
t.toString
b4=A.LI(t)
r=B.c([a1,D.akF,D.akC],x.U)
for(j=c5.a,i=j.length,h=0;h<j.length;j.length===i||(0,B.o)(j),++h){g=j[h]
b5=!1
if(g.a===D.ak){b6=g.c
if(!b4.j(0,b6)){b5=B.b("^(?:also|includ|contain|has|had)",!0,!1)
b5=!b5.b.test(b6)}}if(b5)r.push(g)}a7=new A.zm(c4,u,r,"",!1).Z3(new A.qa(r).gc0(),t)
if(a7!=null){c4.r.C(0,a7.a)
C.b.C(c4.f,a7.b)
return!0}}return!1}r=B.b("^(?:(?:it (?:was|is) |it's )?not|(?:it|that) (?:wasn't|isn't)) \\$?\\d+ (?:earlier |before |though )?(?:but|it was|it's|that was) \\$?\\d+$",!0,!1)
b7=r.b.test(q)
if(b7){v=B.aB(new B.n(s,new A.bHQ(c4,p,n),t))
if(v!=null)return l.$2(B.c([v],x.R),new A.bHR(c4,p,n))}r=!1
if(b7){j=p[0].e
if((j==null?999:j)<100){r=p[1].e
r=(r==null?999:r)<100}}if(r){v=B.aB(new B.n(s,new A.bHS(p),t))
if(v!=null)return l.$2(B.c([v],x.R),new A.bHT(p))}t=s.length
r=p.length
if(t===r){b8=B.D(x.a,x.F)
for(b9=0,h=0;h<p.length;p.length===r||(0,B.o)(p),++h){a1=p[h]
c0=C.b.bu(c5.a,a1)
t=new A.qa(C.b.b_(c5.a,b9,c0)).gc0()
j=B.b("(?:^| )[.,](?= |$)",!0,!1)
t=B.B(t,j,"")
j=$.d3F()
c1=C.c.T(B.fV(t,j,"",0))
c2=new A.zm(c4,u,c5.a,"!!",!1).rL(c1)
t=!0
if(c2!=null)if(c2.a.length===1){t=B.b("^ref(?: (?:was|is|were))?$",!0,!1)
j=c2.b
t=!t.b.test(j)}if(t)return!1
b8.m(0,C.b.gU(c2.a),a1)
b9=c0+1}if(b8.a!==s.length||b9!==c5.a.length)return!1
u=b8.$ti.i("b4<1>")
u=B.x(new B.b4(b8,u),u.i("w.E"))
return l.$2(u,new A.bHU(c4,b8,n))}return!1},
e8p(d,e,f){var w,v,u,t,s,r,q,p=new A.bIw(f)
e.bU(B.b("(?<![^ ])(?:(?:the one (?:from|on|of) (?:the )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))|((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))'s(?: one)?))(?![^ ])",!0,!1),new A.bIo(d,p))
e.bU(B.b("(?<![^ ])(?:the (?:(cash|paypal|card) one|one (?:(?:i )?paid )?(?:in|with|by|from) (cash|paypal|card)))(?![^ ])",!0,!1),new A.bIp(d,p))
w=B.A(f).i("n<1>")
v=B.x(new B.n(f,new A.bIq(),w),w.i("w.E"))
w=!1
if(v.length===1)if(C.b.gU(v).c.length!==0){w=B.b("^(?:(?:and|but) )*the (?:others|other ones|rest|other \\d) [a-z^@]",!0,!1)
u=e.gc0()
w=w.b.test(u)}if(w){t=C.b.dt(e.a,new A.bIr())+2
w=e.a[t]
if(w.c==="ones"||w.a===D.a0)++t
w=B.c([D.akE],x.U)
C.b.C(w,C.b.dH(e.a,t))
w.push(D.Fr)
for(u=C.b.gU(v).c.split(" "),s=u.length,r=0;r<s;++r){q=u[r]
w.push(A.oT(q,q.toLowerCase()))}e.a=w}if(f.length>1)e.bU(B.b("(?<![^ ])(?:(?:those|these|the) 2(?: of them)?(?= (?:was|were|are|in|with|by|on|from)|$))(?![^ ])",!0,!1),new A.bIs(f))
e.bU(B.b("(?<![^ ])(?:the (?:first|last) 2(?= |$))(?![^ ])",!0,!1),new A.bIt())
e.bU(B.b("(?<![^ ])(?:the one (?:right |just )?(before|after) (?:the |my )?([a-z][^ ]*))(?![^ ])",!0,!1),new A.bIu(f))
e.bU(B.b("(?<![^ ])(?:(?:everything|all) (?:but|except|apart from|besides)(?: for)? (?:the |my )?[a-z][^ ]*(?: [a-z][^ ]*)? (?:was|were) .+)(?![^ ])",!0,!1),new A.bIv())},
e8m(a5,a6,a7,a8,a9,b0,b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=new A.bHz(b0),a4=a8.length
if(a4===0){a4=B.b("(?:^|[ .,])no [a-z]",!0,!1)
if(a4.b.test(a6)&&J.q(a3.$1(a7),a9))return b1.$2(B.c([a9],x.R),new A.bHi())
w=B.b("^round (?:up )?(.+?)(?: up)?$",!0,!1).q(a7)
if(w!=null){v=a3.$1(w.b[1])
if(v==null)return!1
return b1.$2(B.c([v],x.R),new A.bHj())}u=B.b("^(.+?) (?:(?:got|was|is|were|has been) )?(?:cancell?ed|called off|postponed|can go|should go|has to go)$|^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]*(?:'s| is| will| are)? (?:paying|pays|pay|giving|gives) (?:me|it) back for (.+)$",!0,!1).q(a7)
if(u!=null){a4=u.b
t=a4[1]
v=a3.$1(t==null?a4[2]:t)
if(v==null)return!1
return b1.$2(B.c([v],x.R),new A.bHk())}s=B.b("\\b(?:points|vouchers?|coupons?|discount)\\b.* (?:at|from|for|on) (.+)$",!0,!1).q(a7)
if(s!=null){v=a3.$1(s.b[1])
if(v==null)return!1
for(a4=J.a0(a5.b);a4.k();){t=a4.gu()
t.dy=t===v}return!0}a4=B.b("^(.+?) (?:is|was|looks) (?:wrong|incorrect|not right|off)$|^(?:i'm |i am )?not sure about (.+)$",!0,!1)
t=B.b("!+",!0,!1)
r=a4.q(B.B(a7,t,"wrong"))
if(r!=null){a4=r.b
t=a4[1]
v=a3.$1(t==null?a4[2]:t)
if(v==null)return!1
for(a4=J.a0(a5.b);a4.k();){t=a4.gu()
t.dy=t===v}return!0}q=B.b("^(?:swap|switch) (.+?) (?:and|with) (.+)$|^(.+?) and (.+?) (?:are |were |got )?(?:swapped|switched|mixed up|the wrong way round)$",!0,!1).q(a7)
if(q!=null){a4=q.b
t=a4[1]
p=a3.$1(t==null?a4[3]:t)
t=a4[2]
o=a3.$1(t==null?a4[4]:t)
if(p==null||o==null||p===o)return!1
a4=p.a
t=o.a
return b1.$2(B.c([p,o],x.R),new A.bHr(p,Math.abs(t),Math.abs(a4)))}return!1}if(a4===2){a4=B.b("^(?:(?:i'm|i am) )?not sure (?:if|whether) .*\\bor\\b",!0,!1)
if(a4.b.test(a7)){for(a4=J.a0(a5.b);a4.k();){t=a4.gu()
t.dy=t===a9}return!0}a4=B.b("^(?:the )?\\$?\\d+ (?:was|were|is|should be|should have been) (?:actually |really )?\\$?\\d+$",!0,!1)
if(!a4.b.test(a7))return!1
v=B.aB(J.bK(a5.b,new A.bHs(a5,a8,b0)))
if(v==null)return!1
return b1.$2(B.c([v],x.R),new A.bHt(a5,a8,b0))}if(a4!==1)return!1
n=C.b.gU(a8)
m=B.b("^(.+?) (?:was )?\\$?\\d+ (?:actually|instead|rather|sorry|not \\$?\\d+)$",!0,!1).q(a7)
if(m!=null){v=a3.$1(m.b[1])
if(v==null)return!1
return b1.$2(B.c([v],x.R),new A.bHu(a5,n,b0))}a4=$.dDq()
if(a4.b.test(a7)&&a5.fe(n,D.cm)<Math.abs(a9.a))return!0
a4=J.bK(a5.b,new A.bHv())
l=B.x(a4,a4.$ti.i("w.E"))
if(l.length>1){a4=B.b("\\b(?:total|makes|altogether|in all|all together|comes to|sum)\\b",!0,!1)
a4=a4.b.test(a7)&&C.b.cc(l,0,new A.bHw(),x.S)===a5.fe(n,D.cm)}else a4=!1
if(a4)return!0
a4=B.b("^(?:(?:yeah|yes|yep|i think|i guess|it was|it's|was|that's right|right|correct) )+\\$?\\d+$",!0,!1)
if(a4.b.test(a7)&&a5.fe(n,b0.mk(a9))===Math.abs(a9.a))return!0
a4=B.b("^(?:everyone|everybody|each of us|we each|we all|we) (?:paid|pays|put in|owes?|chipped in)\\b.*\\$?\\d+(?: each| per person| per head)?$",!0,!1)
if(a4.b.test(a7)){a4=B.b("\\b(?:everyone|everybody|each)\\b",!0,!1)
a4=a4.b.test(a7)}else a4=!1
if(a4){k=a5.fe(n,b0.mk(a9))
if(k<Math.abs(a9.a))return b1.$2(B.c([a9],x.R),new A.bHx(k))}a4=B.b("^(?:(?:per|a|each) (?:person|head)|each|apiece)\\b.* \\$?\\d+(?: of us| people)$",!0,!1)
if(a4.b.test(a7)){j=n.e
if(j==null)j=0
if(j<2||j>30)return!1
return b1.$2(B.c([a9],x.R),new A.bHy(j))}a4=B.b("^(?:(?:add|put) )?\\$?\\d+ (?:more |extra )?(?:to|on|on top of|for) (?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)$|^(?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)(?: (?:was|were|is|are|cost|costs))? \\$?\\d+ (?:more|extra|more expensive|higher)$",!0,!1)
w=a4.b.test(a7)
a4=B.b("^(?:take|knock) \\$?\\d+ (?:off|from)(?: of)? (?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)$|^(?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)(?: (?:was|were|is|are|cost|costs))? \\$?\\d+ (?:less|cheaper|lower)$",!0,!1)
i=a4.b.test(a7)
if(w||i){k=a5.fe(n,D.cm)
if(i&&C.b.A(l,new A.bHl(k)))return!1
return b1.$2(l,new A.bHm(w,k))}a4=B.b("^(?:(?:there|we) (?:were|are) )?\\$?\\d+ of us\\b.*\\b(?:split|shared?|each|evenly|equally)\\b",!0,!1)
if(a4.b.test(a7)){j=n.e
if(j==null)j=0
if(j<2||j>30)return!1
return b1.$2(B.c([a9],x.R),new A.bHn(j))}h=B.b("^(?:split|divide|share) (.+?) (?:(?:by|in|into|between|among) \\$?(\\d+)(?: ways| people)?|\\$?(\\d+) ways)$",!0,!1).q(a7)
if(h!=null){v=a3.$1(h.b[1])
j=n.e
if(j==null)j=0
if(v==null||j<2||j>30)return!1
return b1.$2(B.c([v],x.R),new A.bHo(j))}g=B.b("^(.+?) with (?:the )?tip(?: was| is)? \\$?\\d+$",!0,!1).q(a7)
if(g!=null){v=a3.$1(g.b[1])
if(v==null)return!1
k=a5.fe(n,b0.mk(v))
f=Math.abs(v.a)
if(k<=f||k>f*1.6)return!1
return b1.$2(B.c([v],x.R),new A.bHp(k,f))}k=a5.fe(n,D.cm)
e=B.b("^(?:(?:i|we|they) )?(?:got |get )?\\$?\\d+ back (?:from|on|for) (.+)$|^(.+?) (?:refunded|gave)(?: me)? \\$?\\d+(?: back)?$|^(?:take|knock|deduct) \\$?\\d+ (?:off|from)(?: of)? (.+)$|^(.+?) (?:minus|less) \\$?\\d+$|^(.+?) (?:was|is|were) \\$?\\d+ (?:less|cheaper)$",!0,!1).q(a7)
d=B.b("^(?:add|put) (?:a |another |an extra )?\\$?\\d+ (?:more )?(?:(?:as a )?tip )?(?:to|on|on top of) (.+)$|^(.+?) plus \\$?\\d+$|^(.+?) (?:was|is|were) \\$?\\d+ (?:more|more expensive)$",!0,!1).q(a7)
a4=e==null
a0=a4?d:e
if(a0==null)return!1
t=B.c([],x.q)
for(a1=a0.b,a2=1;a2<=a1.length-1;++a2)t.push(a1[a2])
v=a3.$1(B.a3(new B.i4(t,x.X)))
if(v!=null)a4=!a4&&k>=Math.abs(v.a)
else a4=!0
if(a4)return!1
return b1.$2(B.c([v],x.R),new A.bHq(a7,k,e))},
e8o(a1,a2,a3,a4,a5,a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=B.b("^(?:both(?: of them)?|all(?: of (?:them|it|that))?|everything)(?: (?:is|are|was|were|as|for|count as|under|in))? ([a-z][a-z &]+)$",!0,!1).q(a2)
if(a0==null)w=null
else{v=a1.a.gj5()
u=a0.b[1]
u.toString
w=v.nx(u)}if(w!=null)return a7.$2(new B.n(a4,new A.bI5(),B.A(a4).i("n<1>")),new A.bI6(w))
if(B.b("^(?:the )?same(?: (?:amount|price|thing|again))?(?: again)? (?:at|for|on|with) (.+)$",!0,!1).q(a2)!=null){t=C.b.hR(a3.a,new A.bI7())
v=B.c([],x.U)
for(u=a3.a,u=B.b9(u,t+1,null,B.A(u).c),s=u.$ti,u=new B.b0(u,u.gt(0),s.i("b0<aM.E>")),s=s.i("aM.E");u.k();){r=u.d
if(r==null)r=s.a(r)
if(r.a===D.ak)v.push(r)}q=a1.a.pe(v)
w=q.a
p=q.b
if(p.length!==0)v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v){o=a5.aT()
o.db=null
o.c=p
o.y=null
o.as=q.c
if(w!=null)o.fA(w.a)
else o.b=null
a1.f.push(o)
return!0}}v=B.b("\\bsame (?:price|amount|as (?:before|today))(?: again)?$",!0,!1)
if(v.b.test(a2)){v=a6.rL(a2)
o=v==null?null:B.aB(v.a)
v=B.x(a3.a,x.F)
n=new A.qa(v)
v=a1.d
A.a29(n,v,!1)
u=n.a
m=B.a3(new B.n(u,new A.bIb(),B.A(u).i("n<1>")))
if(o!=null&&m!=null){u=o.aT()
u.db=null
u.oR(m.w,v)
a1.f.push(u)
return!0}}v=B.b("^(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))? (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking)(?: for)?(?: (?:that|it|all of it|all of that|everything|the lot|the whole thing|the bill|them|those|both))?(?: for me)?|(?:(?:it|that|this|they|both)(?:'s| is| was| goes| went|'re| are| were)? )?(?:on|(?:paid|covered|paid for) by|being paid by) (?:(?:my|the|our) )?(?:company|boss|work|office|employer|firm|landlord|landlady|insurance|insurer|house|parents|mum|mom|dad|mother|father|sister|brother|girlfriend|boyfriend|wife|husband|partner|friend|roommate|flatmate|grandma|grandpa|aunt|uncle|family)|(?:(?:it|that|this)(?:'s| is| was) )?(?!(?:it|that|this) )[a-z]+'s treat)$",!0,!1)
l=v.b.test(a2)
v=B.b("^(?:i )?(?:sent|returned|took) (?:it|that|them)(?: back)?$",!0,!1)
if(v.b.test(a2))v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v)return a7.$2(B.c([a5],x.R),new A.bIc())
if(l)v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v){v=B.b("\\b(?:everything|both|them|those|they|the lot)\\b",!0,!1)
v=v.b.test(a2)?new B.n(a4,new A.bId(),B.A(a4).i("n<1>")):B.c([a5],x.R)
return a7.$2(v,new A.bIe())}k=B.b("^(.+?) (?:is |was |were |got )?(?:being )?(?:paid|paid for|covered) by (?:(?:my|the|our) )?(?:company|boss|work|office|employer|firm|landlord|landlady|insurance|insurer|house|parents|mum|mom|dad|mother|father|sister|brother|girlfriend|boyfriend|wife|husband|partner|friend|roommate|flatmate|grandma|grandpa|aunt|uncle|family)$",!0,!1).q(a2)
if(k!=null){v=k.b[1]
v.toString
j=a6.rL(v)
if(j!=null&&j.b==="ref")return a7.$2(j.a,new A.bIf())}i=B.b("^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]* (?:pays|paid|is paying|will pay|covers|covered|is covering|got)(?: for)? (?:the |that |my )*(.+)$",!0,!1).q(a2)
if(i!=null){v=i.b[1]
v.toString
j=a6.rL(v)
if(j!=null&&j.b==="ref")return a7.$2(j.a,new A.bIg())}v=a4.length
if(v<2)return!1
h=a4[v-2]
v=B.b("^(?:that one |that |same |it )?(?:too|also|as well)$",!0,!1)
if(v.b.test(a2)&&h.z!=null&&C.b.gG(a4).z==null)return a7.$2(B.c([C.b.gG(a4)],x.R),new A.bIh(h))
g=B.b("^(?:(?:put|add|book|lump|count|log) (?:them|those|these|it|that|all|everything)(?: all)? together|(?:combine|merge|sum up) (?:them|those|these|it|that|all|everything)(?: all)?)(?: (?:as|into) (?:one )?(.+))?$",!0,!1).q(a2)
if(g!=null&&C.b.aJ(a4,new A.bIi())){f=C.b.cc(a4,0,new A.bI8(),x.S)
v=g.b[1]
if(v==null)v=""
return a7.$2(a4,new A.bI9(a4,f,C.c.F(v,B.b("^(?:one |the |a )?(?:entry|booking|expense|purchase|amount)$",!0,!1),"")))}v=!1
if(!(a5.x!=null&&a5.w!=null)){u=B.b("^(?:(?:it|that)(?:'s| was| is) |(?:swap|switch) (?:them|those|the)(?: two| amounts)?|i (?:mixed|got) (?:them|those) (?:mixed )?up)?(?:the )?(?:(?:other way (?:a)?round|reversed?|vice versa|swapped|mixed up))?$",!0,!1)
if(u.b.test(a2)){v=B.b("round|revers|versa|swap|switch|mix",!0,!1)
v=v.b.test(a2)}}if(v){e=a4[a4.length-2]
d=C.b.gG(a4)
v=e.a
u=d.a
return a7.$2(B.c([e,d],x.R),new A.bIa(e,Math.abs(u),Math.abs(v)))}return!1},
e8q(d,e){var w,v,u=new A.bIO(),t=new A.bIP(d,e)
e.bU(B.b("(?<![^ ])(?:(\\$?\\d+) (?:, )?(?:instead of|on sale from|reduced from|down from|marked down from) \\$?\\d+)(?![^ ])",!0,!1),new A.bIC())
e.bU(B.b("(?<![^ ])(?:(\\$?\\d+) (?:, )?(?:including|incl|inclusive of) (?:the |a )?(?:bottle )?(?:deposit|tax|vat|shipping|delivery|bags?|service)(?: of)? \\$?\\d+)(?![^ ])",!0,!1),new A.bID())
e.bU(B.b("(?<![^ ])(?:(\\$?\\d+) (?:times|x) (\\d{1,2})(?= [a-z]|$))(?![^ ])",!0,!1),new A.bIE(u,t))
e.bU(B.b("(?<![^ ])(?:(\\$?\\d+) (minus|less|plus) (\\d{1,2}) percent(?: (?:tip|off|discount))?)(?![^ ])",!0,!1),new A.bIG(t,u))
e.bU(B.b("(?<![^ ])(?:(\\$?\\d+) (?:minus|less) (?:the |a )?(?:(?:bottle )?(?:deposit|discount|coupon|voucher) )?(\\$?\\d+)(?: (?:for )?(?:the )?(?:bottle )?(?:deposit|discount|coupon|voucher|refund))?)(?![^ ])",!0,!1),new A.bIH(t,d,u))
e.bU(B.b("(?<![^ ])(?:(\\$?\\d+) (?:per person|per head|a head|each|apiece) (?:for|times) (\\d{1,2})(?: (?:people|persons|of us|adults|kids|friends))?)(?![^ ])",!0,!1),new A.bII(u,t))
e.bU(B.b("(?<![^ ])(?:(\\$?\\d+) (?:per|a|an|each|every) (km|kilometer|kilometre|mile|litre|liter|gallon|night|hour|day|kilo)(?: (?:,|for|and|times|at|it was))* (\\d{1,3}) (?:km|kilometer|kilometre|mile|litre|liter|gallon|night|hour|day|kilo)s?)(?![^ ])",!0,!1),new A.bIJ(u,d))
e.bU(B.b("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){1,4})at (\\$?\\d+)(?: each)?)(?![^ ])",!0,!1),new A.bIK(u,t))
w=e.a
if(new B.n(w,new A.bIL(),B.A(w).i("n<1>")).gt(0)===2){w=B.b("\\bfor (?:everyone|everybody|all of us|us all|the (?:whole )?(?:group|table))\\b",!0,!1)
v=e.gc0()
w=w.b.test(v)}else w=!1
if(w){w={}
w.a=null
e.bU(B.b("(?<![^ ])(?:(?:(?:,|and|but|so|then) )*(?:i|i'm|i am|we|we're|they|they'll|[a-z][^ ]*)(?: (?:will|get|getting|gets|give|gives|gave|pay|pays|paid|owe|owes|send|sends|sent))+(?: me)?(?: back)? (\\$?\\d+)(?: back)?)(?![^ ])",!0,!1),new A.bIM(w))
w=w.a
if(w!=null){e.bU(B.b("(?<![^ ])(?:\\$?\\d+)(?![^ ])",!0,!1),new A.bIN(t,d,w,u))
e.bU(B.b("(?<![^ ])(?:(?:i paid )?for (?:everyone|everybody|all of us|us all|the (?:whole )?(?:group|table)))(?![^ ])",!0,!1),new A.bIF())}}},
e1_(d,e){var w=x.N,v=x.v
return new A.Gs(d,e,B.D(w,x.B),B.c([],x.s),C.j,B.D(w,v),B.D(w,v))},
le(d){return d.length===0?d:d[0].toUpperCase()+C.c.a7(d,1)},
e11(d){var w,v,u,t,s,r=A.cX(d)
A.a29(r,new B.Z(Date.now(),0,!1),!1)
w=A.Gm(A.dd(r.a),r.a)
if(w!=null)return B.c([C.c.F(w.c,B.b("^(?:the|a|an|my) ",!0,!1),"")],x.s)
v=B.c([],x.s)
for(u=A.uU(r.a),t=u.length,s=0;s<u.length;u.length===t||(0,B.o)(u),++s)v.push(u[s].c)
return B.b9(v,0,B.d4(3,"count",x.S),x.N).dE(0)},
e12(d){var w=A.cX(d).a,v=A.Gm(A.dd(w),w),u=v==null?null:B.a3(v.e.a)
return u==null?"":$.Al().h(0,u).a},
cW8(d,e){if(e!=null&&A.xA(e.b)===A.xA(d.c))return""
return A.le(B.B(d.d,"_"," "))},
uU(d){var w,v,u,t,s,r=B.c([],x.U)
for(w=d.length,v=0;v<d.length;d.length===w||(0,B.o)(d),++v){u=d[v]
if(u.a===D.ak){t=u.c
s=$.j2().j(0,t)
t=!s&&t.length>1&&t!=="percent"}else t=!1
if(t)r.push(u)}return r},
e10(d){var w=B.A(d).i("n<1>")
w=B.IR(new B.n(d,new A.aHN(),w),3,w.i("w.E"))
w=B.ij(w,new A.aHO(),B.G(w).i("w.E"),x.N).a8(0," ")
return A.le(B.B(w,"_"," "))},
aqP:function aqP(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=$
_.f=h
_.r=i
_.x=_.w=null
_.y=!1},
c6r:function c6r(d){this.a=d},
c6p:function c6p(d){this.a=d},
c6q:function c6q(){},
c6s:function c6s(){},
c6l:function c6l(d){this.a=d},
c6m:function c6m(){},
c6k:function c6k(d,e){this.a=d
this.b=e},
c6i:function c6i(){},
c6n:function c6n(){},
c6o:function c6o(d){this.a=d},
c6j:function c6j(d){this.a=d},
c7d:function c7d(d){this.a=d},
c7e:function c7e(){},
c72:function c72(d){this.a=d},
c73:function c73(){},
c77:function c77(){},
c79:function c79(){},
c7a:function c7a(){},
c57:function c57(){},
c58:function c58(){},
c7g:function c7g(){},
c7h:function c7h(){},
c7i:function c7i(){},
c7j:function c7j(){},
c7k:function c7k(d){this.a=d},
c3Z:function c3Z(){},
c4_:function c4_(){},
c5h:function c5h(){},
c5i:function c5i(){},
c5f:function c5f(){},
c5j:function c5j(){},
c5l:function c5l(d){this.a=d},
c5m:function c5m(){},
c5n:function c5n(){},
c5o:function c5o(d){this.a=d},
c5a:function c5a(){},
c5b:function c5b(){},
c5c:function c5c(){},
c5d:function c5d(){},
c5e:function c5e(){},
c5P:function c5P(d,e,f){this.a=d
this.b=e
this.c=f},
c5N:function c5N(d){this.a=d},
c6d:function c6d(d){this.a=d},
c6b:function c6b(){},
c6c:function c6c(){},
c6e:function c6e(){},
c6f:function c6f(d){this.a=d},
c6a:function c6a(){},
c6g:function c6g(){},
c6h:function c6h(){},
c5A:function c5A(){},
c5B:function c5B(){},
c5t:function c5t(){},
c5u:function c5u(){},
c5C:function c5C(){},
c5J:function c5J(){},
c5L:function c5L(){},
c5w:function c5w(){},
c5y:function c5y(d,e,f){this.a=d
this.b=e
this.c=f},
c5z:function c5z(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c5D:function c5D(d){this.a=d},
c5E:function c5E(){},
c5F:function c5F(){},
c5_:function c5_(){},
c50:function c50(){},
c4Z:function c4Z(){},
c51:function c51(){},
c4Y:function c4Y(){},
c52:function c52(){},
c4X:function c4X(){},
c4g:function c4g(d){this.a=d},
c4h:function c4h(){},
c4i:function c4i(d){this.a=d},
c4t:function c4t(){},
c4u:function c4u(){},
c4v:function c4v(){},
c4w:function c4w(){},
c4y:function c4y(d){this.a=d},
c4f:function c4f(){},
c4x:function c4x(){},
c4z:function c4z(){},
c6_:function c6_(){},
c60:function c60(){},
c61:function c61(){},
c62:function c62(){},
c42:function c42(d){this.a=d},
c43:function c43(){},
c44:function c44(){},
c46:function c46(){},
c47:function c47(d){this.a=d},
c59:function c59(){},
c6F:function c6F(){},
c6G:function c6G(){},
c6H:function c6H(){},
c6u:function c6u(d){this.a=d},
c6v:function c6v(d){this.a=d},
c6w:function c6w(){},
c6D:function c6D(){},
c6E:function c6E(){},
c6x:function c6x(){},
c6y:function c6y(){},
c6z:function c6z(){},
c6A:function c6A(){},
c6B:function c6B(){},
c6C:function c6C(){},
c6t:function c6t(d){this.a=d},
c4e:function c4e(d){this.a=d},
c4I:function c4I(){},
c4J:function c4J(){},
c4K:function c4K(){},
c4P:function c4P(){},
c4Q:function c4Q(){},
c4R:function c4R(){},
c4S:function c4S(d){this.a=d},
c4T:function c4T(){},
c6L:function c6L(){},
c6M:function c6M(){},
c5Y:function c5Y(){},
c6Y:function c6Y(d){this.a=d},
c6Z:function c6Z(d,e,f){this.a=d
this.b=e
this.c=f},
c70:function c70(d){this.a=d},
c6N:function c6N(){},
c6O:function c6O(d){this.a=d},
c6P:function c6P(d){this.a=d},
c6Q:function c6Q(d){this.a=d},
c6R:function c6R(d){this.a=d},
kx:function kx(d,e){this.a=d
this.b=e},
zm:function zm(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=$},
bFv:function bFv(){},
bET:function bET(){},
bEU:function bEU(d){this.a=d},
bEV:function bEV(){},
bEW:function bEW(){},
bEX:function bEX(d){this.a=d},
bEY:function bEY(){},
bF9:function bF9(){},
bFa:function bFa(){},
bFb:function bFb(){},
bFm:function bFm(){},
bFn:function bFn(){},
bFo:function bFo(){},
bFp:function bFp(){},
bFq:function bFq(d){this.a=d},
bFr:function bFr(d){this.a=d},
bFs:function bFs(d){this.a=d},
bFt:function bFt(){},
bFc:function bFc(){},
bES:function bES(){},
bEw:function bEw(){},
bEx:function bEx(){},
bEy:function bEy(){},
bEI:function bEI(){},
bEJ:function bEJ(){},
bEK:function bEK(){},
bEL:function bEL(){},
bEM:function bEM(){},
bEN:function bEN(){},
bEO:function bEO(){},
bF5:function bF5(){},
bF6:function bF6(){},
bHA:function bHA(){},
bHB:function bHB(d){this.a=d},
bHC:function bHC(){},
bHN:function bHN(){},
bHV:function bHV(){},
bI2:function bI2(d){this.a=d},
bI4:function bI4(){},
bI1:function bI1(d,e){this.a=d
this.b=e},
bHW:function bHW(){},
bHX:function bHX(d){this.a=d},
bI3:function bI3(d,e,f){this.a=d
this.b=e
this.c=f},
bHY:function bHY(d){this.a=d},
bHZ:function bHZ(d,e,f){this.a=d
this.b=e
this.c=f},
bI_:function bI_(d){this.a=d},
bI0:function bI0(d){this.a=d},
bHD:function bHD(){},
bHE:function bHE(d){this.a=d},
bHF:function bHF(d){this.a=d},
bHG:function bHG(d){this.a=d},
bHH:function bHH(d){this.a=d},
bHI:function bHI(d,e){this.a=d
this.b=e},
bHJ:function bHJ(d,e,f){this.a=d
this.b=e
this.c=f},
bHK:function bHK(d){this.a=d},
bHL:function bHL(d){this.a=d},
bHM:function bHM(d){this.a=d},
bHO:function bHO(d){this.a=d},
bHP:function bHP(d){this.a=d},
bHQ:function bHQ(d,e,f){this.a=d
this.b=e
this.c=f},
bHR:function bHR(d,e,f){this.a=d
this.b=e
this.c=f},
bHS:function bHS(d){this.a=d},
bHT:function bHT(d){this.a=d},
bHU:function bHU(d,e,f){this.a=d
this.b=e
this.c=f},
bIw:function bIw(d){this.a=d},
bIo:function bIo(d,e){this.a=d
this.b=e},
bIm:function bIm(){},
bIn:function bIn(d,e){this.a=d
this.b=e},
bIp:function bIp(d,e){this.a=d
this.b=e},
bIl:function bIl(d){this.a=d},
bIq:function bIq(){},
bIr:function bIr(){},
bIs:function bIs(d){this.a=d},
bIt:function bIt(){},
bIu:function bIu(d){this.a=d},
bIk:function bIk(d){this.a=d},
bIv:function bIv(){},
bIj:function bIj(){},
bHz:function bHz(d){this.a=d},
bHi:function bHi(){},
bHj:function bHj(){},
bHk:function bHk(){},
bHr:function bHr(d,e,f){this.a=d
this.b=e
this.c=f},
bHs:function bHs(d,e,f){this.a=d
this.b=e
this.c=f},
bHt:function bHt(d,e,f){this.a=d
this.b=e
this.c=f},
bHu:function bHu(d,e,f){this.a=d
this.b=e
this.c=f},
bHv:function bHv(){},
bHw:function bHw(){},
bHx:function bHx(d){this.a=d},
bHy:function bHy(d){this.a=d},
bHl:function bHl(d){this.a=d},
bHm:function bHm(d,e){this.a=d
this.b=e},
bHn:function bHn(d){this.a=d},
bHo:function bHo(d){this.a=d},
bHp:function bHp(d,e){this.a=d
this.b=e},
bHq:function bHq(d,e,f){this.a=d
this.b=e
this.c=f},
bI5:function bI5(){},
bI6:function bI6(d){this.a=d},
bI7:function bI7(){},
bIb:function bIb(){},
bIc:function bIc(){},
bId:function bId(){},
bIe:function bIe(){},
bIf:function bIf(){},
bIg:function bIg(){},
bIh:function bIh(d){this.a=d},
bIi:function bIi(){},
bI8:function bI8(){},
bI9:function bI9(d,e,f){this.a=d
this.b=e
this.c=f},
bIa:function bIa(d,e,f){this.a=d
this.b=e
this.c=f},
bIO:function bIO(){},
bIP:function bIP(d,e){this.a=d
this.b=e},
bIQ:function bIQ(){},
bIC:function bIC(){},
bID:function bID(){},
bIE:function bIE(d,e){this.a=d
this.b=e},
bIG:function bIG(d,e){this.a=d
this.b=e},
bIH:function bIH(d,e,f){this.a=d
this.b=e
this.c=f},
bIB:function bIB(){},
bII:function bII(d,e){this.a=d
this.b=e},
bIA:function bIA(){},
bIJ:function bIJ(d,e){this.a=d
this.b=e},
bIz:function bIz(){},
bIK:function bIK(d,e){this.a=d
this.b=e},
bIy:function bIy(){},
bIL:function bIL(){},
bIM:function bIM(d){this.a=d},
bIx:function bIx(){},
bIN:function bIN(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bIF:function bIF(){},
Gs:function Gs(d,e,f,g,h,i,j){var _=this
_.CW=_.ch=$
_.a=d
_.b=e
_.c=$
_.d=f
_.x=_.w=_.r=_.f=_.e=!1
_.y=g
_.z=!1
_.Q=h
_.as=$
_.at=i
_.ax=j},
aHY:function aHY(){},
aHZ:function aHZ(){},
aI4:function aI4(){},
aHS:function aHS(d){this.a=d},
aHT:function aHT(d,e){this.a=d
this.b=e},
aHQ:function aHQ(d){this.a=d},
aHP:function aHP(d){this.a=d},
aHR:function aHR(){},
aI_:function aI_(){},
aI0:function aI0(){},
aHU:function aHU(){},
aI5:function aI5(){},
aI6:function aI6(){},
aI2:function aI2(d){this.a=d},
aI3:function aI3(d,e){this.a=d
this.b=e},
aI1:function aI1(){},
aHV:function aHV(){},
aHW:function aHW(){},
aHX:function aHX(d){this.a=d},
aHN:function aHN(){},
aHO:function aHO(){},
bTM(d,e){var w,v,u=A.dd(A.cX(d).a),t=A.dd(A.cX(e).a),s=B.b("\\b(?:bottles|cans|empties)\\b",!1,!1)
if(s.b.test(e))return!0
if(t.length===0||u.length===0)return!0
s=B.H(x.N)
for(w=u.length,v=0;v<u.length;u.length===w||(0,B.o)(u),++v)s.C(0,u[v].e.a)
if(!C.b.A(t,new A.bTN(s)))s=s.j(0,"home")&&C.b.A(t,new A.bTO())
else s=!0
return s},
e8M(d){var w=B.b("\\d",!1,!1)
return w.b.test(d)&&C.b.A(A.dd(A.cX(d).a),new A.bTJ())},
dd0(d){var w
if(d==null)w=null
else if(d.e&&d.a<0){w=d.c
if(w.length===0)w=d.r}else w=""
return w},
e8O(d,e){var w,v,u,t=B.B(d.toLowerCase(),"\u2019","'")
if(t.length<=80){w=B.b("\\d",!1,!1)
w=w.b.test(t)}else w=!0
if(w)return!1
w=$.d3O()
if(w.b.test(t)){if(e!=null){w=B.b("\\b(?:the|my|a|of)\\W*$",!1,!1)
w=w.b.test(t)}else w=!0
return w}w=$.dDH()
if(w.b.test(t))return e!=null
w=$.d3N()
if(w.b.test(t)){w=$.axD()
w=w.b.test(t)}else w=!0
if(w)return!1
v=A.cZ3(t)
u=A.dd0(e)
w=!1
if(v!=null)if(A.dd(A.cX(v).a).length!==0)w=u==null||u.length===0||!A.bTM(u,v)
return w},
e8N(d,e){var w=d.toLowerCase(),v=e.toLowerCase(),u=$.d3O()
if(u.b.test(w))return A.e8M(v)?null:d+" "+e
u=B.b("\\b(?:to|the|my|from|for|and|a)\\W*$",!1,!1)
if(!u.b.test(w)){u=B.b("^\\W*(?:to|from|and (?:got|they)|they|got)\\b",!1,!1)
u=u.b.test(v)}else u=!0
if(u)return d+" "+e
u=B.b("\\d",!1,!1)
if(u.b.test(v)){u=B.b("(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)",!1,!1)
u=A.dd(A.cX(B.B(v,u," ")).a).length!==0}else u=!0
if(u)return null
return d+", "+e},
dd1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=B.B(d.toLowerCase(),"\u2019","'")
if(g.length>160)return h
w=$.dDE().q(g).b[0]
v=w.length
if(v!==0){u=A.dd1(C.c.a7(g,v))
return u==null?h:w+u}t=$.cZ4
if(t==="")t=h
v=!1
if($.dd2){s=$.axC()
if(s.b.test(g)){v=$.axD()
v=!v.b.test(g)}}if(v){r=$.dDD().q(g)
if(r!=null)return"minus "+B.e(r.b[1])}v=B.b("\\d",!1,!1)
if(!v.b.test(g))return h
v=$.dDM()
s=C.c.F(g,v," ")
q=B.b("\\byet\\b(?=.*\\d)",!1,!1)
p=C.c.F(s,q,C.c.j(g,v)?" ":"yet")
for(v=$.dDL(),o=0;o<39;++o){s={}
q=v[o]
s.a=null
s.a=q.b
n=$.dDI()
if(B.ep(p,n,0))break
p=B.Ad(p,q.a,new A.bUD(s),0)}if(p!==g){v=B.b("\\s+",!1,!1)
return C.c.T(B.B(p,v," "))}v=$.dDC()
if(v.b.test(p))return h
v=t!=null
s=!1
if(v)if(t.length!==0){s=B.b("\\b(?:bottles|cans|empties)\\b",!1,!1)
s=s.b.test(p)}if(s)return h
m=$.dDG().q(p)
if(m!=null){s=m.b
q=s[2]
q.toString
q=A.bs(q)
s=s[3]
s.toString
s=q>A.bs(s)}else s=!1
if(s){v=m.b
s=v[2]
s.toString
s=A.bs(s)
q=v[3]
q.toString
q=A.bs(q)
return B.e(v[1])+C.h.ar(s-q,2)}for(s=$.dDK(),o=0;o<51;++o){q=s[o]
r=q.a.q(p)
if(r!=null){n=$.axD()
n=n.b.test(p)}else n=!0
if(n)continue
u=q.b.$1(r)
if(u.length!==0&&u!==r.b[0])return u}l=C.c.bX(p,B.b("(?<=\\d),? (?:and|then|also|plus) (?=(?:i |we )?(?:then )?[a-z])|(?<=\\d), (?!minus|less|after|but)(?=(?:i |we )?[a-z])",!1,!1))
s=l.length
if(s>1&&s<5&&C.b.aJ(l,new A.bUE())){for(k=1;k<l.length;++k){v=B.b("^(?:the|my) ",!1,!1)
s=l[k]
if(v.b.test(s)&&A.ano(l[k])==null&&A.ano(l[k-1])!=null)l[k]="returned "+l[k]}v=B.c([],x.u)
for(s=l.length,o=0;o<l.length;l.length===s||(0,B.o)(l),++o)v.push(A.ano(l[o])!=null)
for(k=1;k<l.length;++k){if(v[k]){s=k-1
s=!v[s]&&A.bTM(l[s],l[k])}else s=!1
if(s)return h}v=B.c([],x.s)
for(s=l.length,o=0;o<l.length;l.length===s||(0,B.o)(l),++o){j=l[o]
q=A.ano(j)
v.push(q==null?j:q)}return C.b.a8(v,", ")===C.b.a8(l,", ")?h:C.b.a8(v,", ")}i=A.ano(p)
if(i!=null&&v&&A.bTM(t,i))return h
return i},
ano(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=$.axD(),h=B.b("\\b(?:didn't|did not|never) (?:fit|arrive|arrived|come|came|work|show up|showed up|like|suit)\\b",!1,!1)
h=B.B(d,h," ")
if(i.b.test(h))return j
i=$.d3N()
w=i.b.test(d)
i=$.dDN()
v=i.b.test(d)
i=$.dDy()
u=i.b.test(d)
i=!w
if(i)h=!(v&&u)
else h=!1
if(h)return j
h=!1
if(i){t=B.b("\\b(?:fee|bill|payment due|charged)\\b",!1,!1)
if(t.b.test(d)){h=B.b("\\bback\\b|refund|reimburs",!1,!1)
h=!h.b.test(d)}}if(h)return j
h=!1
if(i){i=B.b("\\bgot \\D?\\d",!1,!1)
if(i.b.test(d)){i=B.b("\\bback\\b|refund|reimburs|return",!1,!1)
i=!i.b.test(d)}else i=h}else i=h
if(i)return j
i=B.b("\\breturns? (?:shipping|postage|label|fee|ticket|flight|trip|train|bus|journey|fare|ferry)\\b|\\bway back\\b",!1,!1)
if(i.b.test(d)){i=B.b("\\d.*\\d",!1,!1)
i=!i.b.test(d)}else i=!1
if(i)return j
d=C.c.v(C.c.F(C.c.F(d,B.b("\\b(?:one|two|three|four|\\d) (?:of|out of) (?:the |my )?(?:two|three|four|five|\\d) (?=[a-z])",!1,!1),""),B.b("\\b(?:free return|free shipping|shipping was free|return was free)\\b",!1,!1),""),$.dDA(),new A.bTK())
i=new A.bTL()
s=$.dDJ().q(d)
h=!1
if(s!=null){t=$.axC()
r=s.b[0]
r.toString
h=t.b.test(r)
q=s}else q=j
if(h){h=q.b
i=i.$1(h[1])
t=h[3]
t.toString
p=i*(100-B.as(t,j))/100
o=C.c.de(d,h.index,q.gbk()," ")}else{n=$.dDF().q(d)
h=!1
if(n!=null){h=$.axC()
t=n.b
r=t[3]
m=t[5]
h=h.b.test(B.e(r)+" "+B.e(m))&&i.$1(t[4])<i.$1(t[1])
q=n}else q=j
if(h){h=q.b
p=i.$1(h[1])-i.$1(h[4])
o=C.c.de(d,h.index,q.gbk()," "+B.e(h[2])+" ")}else{h=$.cUw().b7(0,d)
l=B.x(h,B.G(h).i("w.E"))
if(l.length!==1)return j
q=C.b.gU(l)
h=q.b
t=h.index
if(A.dd(A.cX(C.c.P(d,0,t)).a).length!==0&&A.dd(A.cX(C.c.a7(d,q.gbk())).a).length!==0)return j
p=i.$1(h[0])
o=C.c.de(d,t,q.gbk()," ")
if(p===C.h.j7(p)){i=h[0]
i.toString
i=!C.c.j(i,".")}else i=!1
if(i){k=A.cZ3(o)
return k==null?j:"refund "+k+" "+B.e(h[0])}}}k=A.cZ3(o)
return k==null?j:"refund "+k+" "+C.h.ar(p,2)},
cZ3(d){var w,v=$.dDz(),u=v.q(d),t=u==null?null:u.b[0]
if(t==null)t=""
v=B.B(d,v," ")
u=$.dDO()
v=B.B(v,u," ")
u=B.b("[^a-z&' -]",!1,!1)
v=B.B(v,u," ")
u=B.b("\\s+",!1,!1)
w=C.c.T(B.B(v,u," "))
return w.split(" ").length>5?null:C.c.T(w+" "+t)},
e8P(d){var w,v=null,u=$.dDT().b7(0,d),t=B.x(u,B.G(u).i("w.E"))
if(t.length===1){u=$.dDS()
u=u.b.test(d)}else u=!1
if(u)return C.b.gU(t).b[0]
if(t.length===1){u=$.dDR()
u=u.b.test(d)}else u=!0
if(u)return v
u=$.dDQ().q(d)
if(u==null)w=v
else{u=u.b[1]
w=u==null?v:u.toLowerCase()}if(w!=null&&$.F9().aa(w))return v
u=$.dDU()
if(!u.b.test(d)&&A.dd(A.cX(d).a).length!==0)return v
return A.dd4(C.c.de(d,C.b.gU(t).b.index,C.b.gU(t).gbk()," "))?C.b.gU(t).b[0]:v},
dd4(d){var w,v,u,t,s,r=B.c([],x.s)
for(w=B.b("[a-z'\u2019]+",!1,!1).b7(0,d),w=new B.dL(w.a,w.b,w.c),v=x.d;w.k();){u=w.d
t=(u==null?v.a(u):u).b[0].toLowerCase()
r.push(B.B(t,"\u2019","'"))}w=r.length
if(w===0)return!1
s=w>1&&D.eJp.j(0,r[1])?1:0
r=B.b9(r,s,null,x.N)
w=$.dDV()
return r.aJ(0,w.gb3(w))},
e92(d){var w,v,u,t,s,r,q=d.b,p=q[1]
p.toString
w=C.c.bX(p,B.b("\\s*,\\s*(?:and )?|\\s+and\\s+",!1,!1))
p=x.s
v=B.c([],p)
u=B.b("[$\xa3\u20ac]?\\d+(?:\\.\\d+)?",!1,!1)
t=q[2]
t.toString
t=u.b7(0,t)
t=new B.dL(t.a,t.b,t.c)
u=x.d
while(t.k()){s=t.d
r=(s==null?u.a(s):s).b[0]
r.toString
v.push(r)}if(w.length<v.length)w=B.c(C.b.a8(w," ").split(" "),p)
if(w.length===2){u=B.b("\\d \\d",!1,!1)
t=q[2]
t.toString
u=u.b.test(t)}else u=!1
if(u){q=q[0]
q.toString
return q}if(w.length!==v.length||!C.b.aJ(w,A.eih())){q=q[0]
q.toString
return q}q=B.c([],p)
for(p=B.bi(w,0,x.N),u=J.a0(p.a),p=p.b,t=new B.bQ(u,p);t.k();){r=t.c
r=r>=0?new B.d(p+r,u.gu()):B.a4(B.aW())
q.push(r.b+" "+v[r.a])}return C.b.a8(q,", ")},
dde(d){var w,v=d.b,u=v[2].toLowerCase(),t=D.Wn.h(0,C.c.P(u,0,2))
if(t==null){w=D.Wn.h(0,u[0])
w.toString
t=w}v=D.dHx.h(0,v[1].toLowerCase())
return(v==null?1:v)/t},
e93(d,e){var w,v=$.dFp().q(e)
if(v==null)w=null
else{v=v.b[1]
w=v==null?null:v.toLowerCase()}return w!=null&&!D.eGq.j(0,w)&&J.a35(d,new A.bYV(w))},
ddc(d,e){return C.b.A(d.a,new A.bYD(e))},
ddd(d){var w,v=d.toLowerCase()
A:{if("five"===v||"fiver"===v){w=5
break A}if("ten"===v||"tenner"===v){w=10
break A}if("twenty"===v){w=20
break A}if("fifty"===v){w=50
break A}if("hundred"===v){w=100
break A}w=A.bs(v)
break A}return w},
bs(d){var w=B.b("[^\\d.]",!1,!1)
w=B.dl(B.B(d,w,""))
return w==null?0:w},
e95(d,e){var w=new A.bZQ(),v=new A.bZP(w),u=d+" "+e,t=$.d3V(),s=!1
if(t.b.test(u)){t=$.l8()
if(!t.b.test(u)){t=$.dFE()
if(!t.b.test(d)){t=B.b("^\\W*and\\b",!1,!1)
t=t.b.test(e)}else t=!0}else t=s}else t=s
if(t)return!0
t=$.l8()
return t.b.test(u)&&J.q(v.$1(d),w.$1(d))&&J.q(v.$1(e),w.$1(e))&&A.e96(d,e,u,w,v)},
e96(d,e,f,g,h){var w=$.dH5()
if(w.b.test(d)){w=$.dHq()
w=!w.b.test(e)}else w=!1
$.ub=w
try{w=J.q(h.$1(f),g.$1(f))
return!w}finally{$.ub=!1}},
e94(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=new A.bZO(),j=$.dEP().q(d)
if(j!=null){k=j.b[1]
k.toString
return k}w=$.dEN().q(d)
if(w!=null){v=B.b("each|apiece|head|person",!1,!1)
u=w.b
t=u[5]
t.toString
if(!v.b.test(t)){v=B.b("\\b(?:each|all)\\b",!1,!1)
t=u[2]
s=t
s.toString
t=C.c.a7(d,C.c.bu(d,s)+t.length)
r=v.b.test(t)}else r=!0
v=u[3]
if(v.toLowerCase()==="both")q=2
else{v=v
v.toString
q=A.iG(v)}v=u[4]
v.toString
v=A.bs(v)
return k.$2(w,v*(r?q:1))}p=$.dFc().q(d)
if(p!=null){v=p.b[2]
v.toString
return k.$2(p,A.bs(v)/2)}o=$.dFM().q(d)
if(o!=null){v=B.b(",|\\band\\b",!1,!1)
u=o.b
t=u[3]
t.toString
q=v.b7(0,B.B(t,", and"," and")).gt(0)
v=u[4]
v.toString
return k.$2(o,A.bs(v)*(q+1))}n=$.dGQ().q(d)
if(n!=null){v=n.b
u=v[3]
if(u==null){v=v[4]
v.toString}else v=u
return k.$2(n,A.bs(v))}m=$.dEs().q(d)
if(m!=null){v=m.b[3]
v.toString
return k.$2(m,A.bs(v))}l=$.dET().q(d)
if(l!=null){k=l.b
v=k[3]
v.toString
v=A.bs(v)
k=k[2]
k.toString
k=v<A.bs(k)}else k=!1
if(k){k=l.b
return B.e(k[1])+B.e(k[3])}return d},
ddg(d,e){var w,v,u,t,s=B.aB(d),r=s==null||!s.e?null:$.dGF().q(e)
if(r==null)return e
w=Math.abs(s.a)
v=r.b
u=v[2]
u.toString
t=B.as(u,null)*100
return C.e.S(w,100)===0&&t*2>=w&&t<=w*2&&w>=1e4?C.c.de(e,0,r.gbk(),B.e(v[1])+B.e(v[2])+".00"):e},
Eb(d){var w,v,u,t,s,r,q
d=C.c.v(C.c.v(C.c.v(C.c.v(d,$.dHx(),new A.bYW()),$.dEf(),new A.bYX()),$.dE4(),new A.bYY()),$.dEZ(),new A.bYZ())
w=$.ub?null:A.dd1(d)
if(w!=null)return w
v=$.ub?null:A.Er(d)
u=A.ddf(v==null?d:v)
if(u!==d)return u
t=$.d1c().q(d)
s=t==null?null:t.b[0]
if(s==null)return u
r=C.c.a7(d,s.length)
q=A.ddf(r)
return q===r?u:s+q},
ddf(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=C.c.at5(C.c.v(C.c.v(C.c.v(C.c.v(C.c.F(C.c.v(C.c.v(C.c.F(C.c.v(C.c.F(C.c.F(C.c.v(C.c.v(C.c.v(C.c.F(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.F(C.c.v(C.c.F(C.c.F(C.c.v(A.dh8(d),$.dEy(),new A.bZ_()),$.dEv(),""),$.dEg(),""),$.dEc(),new A.bZ0()),$.dFD(),""),$.dHm(),new A.bZ1()),$.dHp(),new A.bZc()),$.dFa(),new A.bZn()),$.dFO(),new A.bZy()),$.dGD(),new A.bZJ()),$.dHh(),new A.bZK()),$.dGG(),new A.bZL()),$.dEl(),new A.bZM()),$.dF3(),new A.bZN()),$.dHk(),new A.bZ2()),$.dER(),new A.bZ3()),$.dFw(),""),$.dEh(),new A.bZ4()),$.dHa(),new A.bZ5()),$.dHo(),new A.bZ6()),$.dFj(),""),$.dHl(),""),$.dF1(),new A.bZ7()),$.dFm(),""),$.dGz(),new A.bZ8()),$.dHw(),new A.bZ9()),$.dFG(),"create it"),$.dED(),new A.bZa()),$.dGY(),new A.bZb()),$.dG5(),new A.bZd()),$.dHn(),new A.bZe())),j=$.dEu().q(k)
if(j!=null){w=j.b[2]
if(w==null)w=""
k=B.B("make those "+w+" into one","  "," ")}k=C.c.v(k,$.dF5(),new A.bZf())
v=$.dHL().q(k)
if(v!=null){w=v.b[1]
w.toString
w=A.dd(A.cX(w).a).length!==0}else w=!1
if(w){w=v.b
u=w[2]
u.toString
u=A.ddd(u)
t=w[3]
t.toString
s=u-A.bs(t)
if(s>0)k=B.e(w[1])+" "+C.h.ar(s,2)}r=$.dH7().q(k)
if(r!=null){w=r.b
u=w[1]
k=B.e(u)+" "+B.e(w[2])+", "+B.e(u)+" "+B.e(w[3])}q=$.dGH().q(k)
if(q!=null){w=q.b[3]
w.toString
w=A.dd(A.cX(w).a).length!==0}else w=!1
if(w){w=q.b
k=B.e(w[1])+", "+B.e(w[3])+" "+B.e(w[2])}p=$.dEG().q(k)
if(p!=null)k="for "+B.e(p.b[1])
w=C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.F(C.c.F(A.e94(C.c.v(k,$.dF2(),new A.bZg())),$.dFX(),""),$.dEY(),"on the 1st"),$.dGS(),new A.bZh()),$.dGr(),new A.bZi()),$.dFo(),new A.bZj()),$.dGk(),new A.bZk()),$.dEE(),new A.bZl()),$.dFy(),new A.bZm()),$.dHM(),new A.bZo()),$.dGv(),new A.bZp()),$.dG0(),new A.bZq()),$.dHA(),new A.bZr()),$.dFI(),new A.bZs())
u=$.dFB()
w=C.c.v(C.c.v(C.c.v(B.ao(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.F(C.c.v(C.c.F(C.c.F(C.c.v(B.ao(C.c.F(C.c.F(C.c.v(B.B(w,u,""),$.dHF(),new A.bZt()),$.dEa(),""),$.dGx(),"gas "),$.dFY(),new A.bZu(),null),$.dFx(),new A.bZv()),$.dH_(),"split it "),$.dEm(),"between "),$.dGU(),new A.bZw()),$.dES(),"split it in half"),$.dFl(),new A.bZx()),$.dFN(),A.eii()),$.dEO(),new A.bZz()),$.dE6(),new A.bZA()),$.dEw(),new A.bZB()),$.dFd(),new A.bZC(),null),$.dGZ(),new A.bZD()),$.dHi(),new A.bZE()),$.dHe(),new A.bZF())
u=$.dHE()
w=B.B(w,u,"last Saturday")
u=$.dHD()
k=C.c.v(C.c.v(C.c.F(C.c.v(C.c.F(C.c.F(B.B(w,u,"weekly shop"),$.dEk(),"refund for bottles"),$.dFu(),"every month on the 31st"),$.dGd(),new A.bZG()),$.dEp(),"cashback"),$.dF8(),new A.bZH()),$.dH0(),new A.bZI())
if(!$.ub)k=A.aok(k)
o=$.dFT().q(k)
if(o!=null){w=o.b
k=w[1]
if(k==null){w=w[2]
w.toString
k=w}}n=$.dEj().q(k)
if(n!=null){w=n.b
u=w[1]
k=B.e(u)+" "+B.e(w[2])+", "+B.e(u)+" "+B.e(w[3])}m=$.dGK().q(k)
if(m!=null){w=m.b[3]
w.toString
w=A.dd(A.cX(w).a).length!==0}else w=!1
if(w){w=m.b
u=w[1]
t=w[3]
l=w[2]
l.toString
if(w[4]==null)w=l
else w=C.h.ar(A.bs(l)/2,2)
k=B.e(u)+", "+B.e(t)+" "+w}return k},
aok(b4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=new A.bYU(),b3=$.dGi().q(b4)
if(b3==null)b3=$.dG8().q(b4)
if(b3!=null){w=b3.b[1]
w.toString
w=A.dd(A.cX(w).a).length!==0}else w=!1
if(w){w=b3.b
v=w[1]
v.toString
u=w[3]
u.toString
t=A.jl(v,u)
v=w[1]
v.toString
u=w[2]
u.toString
if(t<A.jl(v,u)){w=w[1]
w.toString
return b2.$2(w,t)}}s=$.dEM().q(b4)
if(s!=null){w=s.b[1]
w.toString
w=A.dd(A.cX(w).a).length!==0}else w=!1
if(w){w=s.b
v=w[1]
u=v
u.toString
v=v
v.toString
w=w[2]
w.toString
return b2.$2(u,A.jl(v,w)/2)}r=$.dGT().q(b4)
if(r!=null){w=r.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jl(v,q)
w=w[3]
w.toString
return b2.$2(u,q/A.iG(w))}p=$.dGo().q(b4)
if(p!=null){w=p.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jl(v,q)
w=w[3]
w.toString
return b2.$2(u,q*(100-A.aoj(w))/100)}o=$.dGq().q(b4)
if(o!=null){w=o.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jl(v,q)
w=w[3]
w.toString
return b2.$2(u,q*(100+A.aoj(w))/100)}n=$.dEo().q(b4)
if(n!=null){w=n.b
v=w[2]
v.toString
v=A.bs(v)
u=w[1]
u.toString
t=v-A.bs(u)
if(t>0){w=w[3]
w.toString
return b2.$2(w,t)}}m=$.dFg().q(b4)
if(m!=null){w=m.b
v=w[1]
v.toString
v=A.bs(v)
u=w[3]
u.toString
t=v-A.bs(u)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}l=$.dGg().q(b4)
if(l!=null){w=l.b
v=w[3]
v.toString
t=A.bs(v)
v=t>0?t:A.aoj(v)
u=w[1]
u.toString
w=w[2]
w.toString
w=v>=A.jl(u,w)}else w=!1
if(w){w=l.b
v=w[1]
u=v
u.toString
v=v
v.toString
w=w[2]
w.toString
return b2.$2(u,A.jl(v,w))}k=$.dGR().q(b4)
if(k!=null){w=k.b
return B.e(w[1])+" "+B.e(w[2])}j=$.dF9().q(b4)
if(j!=null){w=j.b
v=w[1]
v.toString
v=A.bs(v)
u=w[2]
u.toString
t=v-A.bs(u)
if(t>0){w=w[3]
w.toString
return b2.$2(w,t)}}i=$.dEq().q(b4)
if(i!=null){w=i.b
v=w[1]
v.toString
v=A.bs(v)
u=w[3]
u.toString
t=v-A.bs(u)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}h=$.dGM().q(b4)
if(h!=null){w=h.b
return B.e(w[1])+" "+B.e(w[2])}g=$.dFe().q(b4)
if(g!=null){w=g.b
return"refund from "+B.e(w[2])+" "+B.e(w[1])}f=$.dH1().q(b4)
if(f!=null){w=f.b
v=w[2]
u=v
u.toString
v=v
v.toString
q=w[1]
q.toString
q=A.jl(v,q)
w=w[3]
w.toString
return b2.$2(u,q/A.iG(w))}e=$.dF_().q(b4)
if(e!=null){w=e.b
v=w[1]
v.toString
u=w[3]
u.toString
t=A.jl(v,u)
v=w[1]
v.toString
u=w[2]
u.toString
if(t<A.jl(v,u)){w=w[1]
w.toString
return b2.$2(w,t)}}d=$.dFf().q(b4)
if(d!=null){w=d.b
v=w[2]
u=v
u.toString
v=v
v.toString
w=w[1]
w.toString
return b2.$2(u,A.jl(v,w)/2)}a0=$.dGe().q(b4)
if(a0!=null){w=a0.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jl(v,q)
w=D.ku.h(0,w[3].toLowerCase())
w.toString
return b2.$2(u,q/w)}a1=$.dG1().q(b4)
if(a1!=null){w=a1.b
v=w[3]
v.toString
u=w[2]
u.toString
a2=A.jl(v,u)
u=w[3]
u.toString
w=w[1]
w.toString
return b2.$2(u,a2*(100-A.aoj(w))/100)}a3=$.dG2().q(b4)
if(a3!=null){w=a3.b
v=w[2]
v.toString
u=w[3]
u.toString
a2=A.jl(v,u)
u=w[2]
u.toString
w=w[1]
w.toString
return b2.$2(u,a2*(100-A.aoj(w))/100)}a4=$.dFZ().q(b4)
if(a4!=null){w=a4.b
v=w[2]
v.toString
u=w[1]
u.toString
u=A.jl(v,u)
v=w[2]
v.toString
q=w[3]
q.toString
t=u-A.jl(v,q)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}for(w=$.dGj(),v=w.length,a5=0;a5<w.length;w.length===v||(0,B.o)(w),++a5){u=w[a5]
a6=u.a.q(b4)
if(a6==null)continue
a7=new A.bYT(a6)
q=a7.$1("n")
q.toString
a8=a7.$1("s")
a8.toString
a2=A.jl(q,a8)
if(a7.$1("v")==null)t=0
else{a8=a7.$1("v")
a8.toString
t=A.jl(q,a8)}if(a7.$1("k")==null)a9=0
else{a8=a7.$1("k")
a8.toString
b0=B.aY(a8,null)
a8=b0==null?D.Wh.h(0,a8.toLowerCase()):b0
a9=a8==null?0:a8}switch(u.b){case"part":u=t<a2?t:0
break
case"minus":u=a2-t
break
case"half":u=a2/2
break
case"div":u=a9>1?a2/a9:0
break
case"frac":u=D.ku.h(0,a7.$1("f").toLowerCase())
u.toString
u=a2/u
break
case"was":u=t>a2?a2:0
break
default:u=t>a2&&D.eIG.j(0,t)?a2:0
break}if(u>0)return b2.$2(q,u)}b1=$.dG_().q(b4)
if(b1!=null){w=b1.b[4]
w.toString
w=A.dd(A.cX(w).a).length===0}else w=!1
if(w){w=b1.b
v=w[1]
v.toString
u=w[2]
u.toString
u=A.jl(v,u)
v=w[1]
v.toString
q=w[3]
q.toString
t=u-A.jl(v,q)
if(t>0){w=w[1]
w.toString
return b2.$2(w,t)}}w=A.Er(b4)
return w==null?b4:w},
Yw(d){var w,v,u,t,s=B.H(x.V)
for(w=B.b("\\d+(?:\\.\\d+)?",!1,!1).b7(0,d),w=new B.dL(w.a,w.b,w.c),v=x.d;w.k();){u=w.d
t=(u==null?v.a(u):u).b[0]
t.toString
s.D(0,B.cG(t))}return s},
bZR(d,e){var w,v,u,t,s,r,q=$.dDB()
if(q.b.test(d)){q=$.cUw()
q=q.b.test(e)&&A.dd(A.cX(e).a).length!==0}else q=!1
if(q)return!1
w=$.ub
$.cZm=$.ub=!0
q=d+" "+e
v=A.Eb(q)
u=A.aok(v)
t=A.aok(A.Eb(d))
s=A.aok(A.Eb(e))
$.ub=w
$.cZm=!1
if(u!==v&&u!==t+" "+e)return!0
if(A.e9L(d,e))return!0
r=A.Yw(q)
return r.Oj(A.Yw(t))&&r.Oj(A.Yw(s))&&!r.Oj(A.Yw(u))},
aoj(d){var w=B.aY(d,null)
if(w==null)w=D.dJ2.h(0,d.toLowerCase())
return w==null?0:w},
jl(d,e){var w=A.bs(e),v=A.dd(A.cX(d).a),u=B.b("^\\D*\\d{3,4}\\D*$",!1,!1)
return u.b.test(e)&&v.length!==0&&w>C.b.gG(v).e.b*12?w/100:w},
e90(d){return A.dd(A.cX(d).a).length!==0},
e91(l0,l1,l2,l3,l4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1,i2,i3,i4,i5,i6,i7,i8,i9,j0,j1,j2,j3,j4,j5,j6,j7,j8,j9,k0,k1,k2,k3,k4=null,k5="same again",k6="delete that",k7="swap them",k8=$.d3V().q(l3),k9=k8==null?k4:k8.b[1]
if(k9!=null){k8=C.c.bX(k9,B.b("\\s*,\\s*(?:and )?|\\s+and\\s+",!1,!1))
w=B.A(k8).i("n<1>")
v=B.x(new B.n(k8,new A.bYE(),w),w.i("w.E"))
if(v.length>1){u=B.c([],x.R)
for(k8=v.length,w=x.a,t=l2,s=0;s<v.length;v.length===k8||(0,B.o)(v),++s,t=q){r=l1.aU(C.j,"create a category "+v[s],l4)
q=B.x(t,w)
p=r.b
C.b.C(q,p)
C.b.C(u,p)}l0.bh=l0.b8=l0.by=""
return new B.I(t,u,F.aM)}}k8=B.c([],x.R)
for(w=J.aX(l2),q=w.gH(l2);q.k();){p=q.gu()
if(p.e)o=!(p.x!=null&&p.w!=null)&&!p.at
else o=!1
if(o)k8.push(p)}n=new A.bYS(l0,l2)
m=$.dGw().q(l3)
l=m==null?k4:l1.qW("move 1 to "+B.e(m.b[1]))
if(l!=null){q=w.aV(l2,new A.bYF())
k=B.aB(new B.n(q,new A.bYG(l),q.$ti.i("n<w.E>")))
if(k!=null){k8=m.b[2]
k8.toString
return n.$2(k,C.h.a3(A.bs(k8)*100))}}q=$.dFq()
if(q.b.test(l3)){j=B.aB(w.aV(l2,new A.bYI()))
if(j==null)return new B.I(l2,C.j,B.H(x.a))
j.e=!0
j.db=null
l0.bh=l0.b8=l0.by=""
return new B.I(l2,C.j,B.aG([j],x.a))}i=B.aB(l2)
h=B.aB(l0.ni)
q=!1
if(i!=null)if(h!=null)if(i.e)if(h.e)if(w.gt(l2)===l0.ni.length)if(i.a===h.a){p=i.c
o=h.c
if(p!==o)if(o.length!==0){p=B.b("\\d",!0,!1)
o=l0.hM
if(!p.b.test(o)){q=$.dEb()
q=q.b.test(l3)}}}if(q){i.db=null
i.db=i.aT()
i.c=h.c
i.b=h.b
l0.bh=l0.b8=l0.by=""
return new B.I(l2,C.j,B.aG([i],x.a))}g=B.aB(l2)
q=!1
if(g!=null){if(g.e)q=!(g.x!=null&&g.w!=null)
k=g}else k=k4
if(q){f=$.dFv().q(l3)
if(f==null)f=$.d3R().q(l3)
if(f!=null){q=k.a
p=f.b[1]
p.toString
p=Math.abs(q)>A.bs(p)*100
q=p}else q=!1
if(q)l0.bB="minus "+B.e(f.b[1])
q=$.dHd().q(l3)
e=q==null?k4:q.b[1]
if(e!=null){q=$.dHr()
p=k.c
q=q.b.test(p)}else q=!1
if(q)l0.bB="and water bill "+e}q=$.dE3().q(l3)
d=q==null?k4:q.b[1]
if(d!=null&&w.gaD(l2))l0.bB="make it "+d
q=$.dH3()
if(q.b.test(l3)){q=B.aB(l2)
q=(q==null?k4:q.z)==null}else q=!1
if(q)l0.bB="monthly"
a0=B.aB(l2)
q=!1
if(a0!=null){if(a0.e)q=!(a0.x!=null&&a0.w!=null)
k=a0}else k=k4
if(q){a1=$.dEV().q(l3)
q=$.dGl().q(l3)
a2=q==null?k4:q.b[1]
q=$.dDY().q(l3)
a3=q==null?k4:q.b[1]
a4=A.cX(l3).a
if(a4.length===1&&C.b.gU(a4).a===D.a0){q=C.b.gU(a4).e
if((q==null?0:q)>=100){q=C.b.gU(a4).e
q.toString
a5=q}else{q=C.b.gU(a4).d
a5=q}}else a5=0
a6=$.dE5().q(l3)
q=$.dEx().q(l3)
if(q==null)a7=k4
else{q=q.b[1]
a7=q==null?k4:q.toLowerCase()}q=$.dG7()
if(q.b.test(l3))l0.bB="twice"
q=$.dG4()
if(q.b.test(l3))l0.bB=k5
q=$.dGE().q(l3)
a8=q==null?k4:q.b[1]
if(a8!=null)l0.bB="another "+a8
if(a1!=null){q=a1.b
p=q[1]
if(p==null){q=q[2]
q.toString}else q=p
a9=C.h.a3(A.bs(q)*100)
q=Math.abs(k.a)
if(a9<q)return n.$2(k,q+a9)}q=$.d3Z().q(l3)
b0=q==null?k4:q.b[1]
if(b0!=null&&A.bs(b0)*100>Math.abs(k.a))l0.bB="make it "+b0
q=$.dGC().q(l3)
b1=q==null?k4:q.b[1]
if(b1!=null&&k.a<0&&A.bs(b1)*100<Math.abs(k.a))l0.bB="minus "+b1
q=$.dGX().q(l3)
b2=q==null?k4:q.b[1]
if(b2!=null)return n.$2(k,Math.abs(k.a)*A.iG(b2))
b3=$.dGs().q(l3)
if(b3!=null){k8=b3.b
w=k8[1]
w.toString
w=A.iG(w)
k8=k8[2]
k8.toString
a9=w*C.h.a3(A.bs(k8)*100)
return a9===Math.abs(k.a)?new B.I(l2,C.j,B.H(x.a)):n.$2(k,a9)}b4=$.dGy().q(l3)
q=!1
if(b4!=null){p=b4.b
o=p[2]
o.toString
if(A.ddc(l1,o)){q=p[2]
q.toString
q=!C.c.a9(q,"saving")}b5=b4}else b5=k4
if(q){q=b5.b
l0.bB="another booking, "+B.e(q[2])+" "+B.e(q[1])}q=$.dHc().q(l3)
b6=q==null?k4:q.b[1]
if(b6!=null)l0.bB="delete "+b6
q=$.dFP().q(l3)
b7=q==null?k4:q.b[1]
if(b7!=null){q=A.ddc(l1,b7)
b8=b7}else{b8=k4
q=!1}if(q)l0.bB="put it under "+B.e(b8)
if(a2!=null&&A.bs(a2)*100<Math.abs(k.a))l0.bB="make it "+a2
if(a3!=null&&A.bs(a3)*150<Math.abs(k.a)){n.$2(k,C.h.a3(A.bs(a3)*100))
l0.bB="monthly"}q=!1
if(a6!=null)if(k.a>0){q=$.dFs()
p=l0.hM
q=q.b.test(p)&&!l0.ls}if(q){q=a6.b
l0.bB=B.e(q[1])+" gave me "+B.e(q[2])}if(C.e.S(a5,100)!==0){q=Math.abs(k.a)
q=C.e.S(q,100)===0&&C.e.a5(a5,100)===C.e.a5(q,100)}else q=!1
if(q)l0.bB="make it "+C.h.ar(a5/100,2)
q=$.dE9()
if(q.b.test(l3)&&w.gt(l2)>1&&l0.ni.length===0)l0.bB="put it together"
q=$.dGb().q(l3)
b9=q==null?k4:q.b[1]
if(b9!=null&&C.c.bA(k.c.toLowerCase()," bill")){k.db=null
k.db=k.aT()
k.c=A.le(b9)
return new B.I(l2,C.j,B.aG([k],x.a))}if(!(a7!=null&&C.b.A(B.c(k.c.toLowerCase().split(" "),x.s),new A.bYJ(a7)))){q=$.dF7()
q=q.b.test(l3)}else q=!0
if(q)return new B.I(l2,C.j,B.H(x.a))}c0=$.dGO().q(l3)
if(c0!=null)l0.bB="scrap that, "+B.e(c0.b[1])
c1=$.d3T().q(l3)
if(c1!=null){q=c1.b
l0.bB=B.e(q[2])+" of that was "+B.e(q[1])}q=!1
if(w.gt(l2)>1)if(l0.ni.length===0){q=$.d4_().q(l3)
q=(q==null?k4:q.b[1])!=null}if(q)l0.bB="all "+B.e($.d4_().q(l3).b[1])
if(w.gaD(l2)){q=$.dEe()
q=q.b.test(l3)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dFi().q(l3)
c2=q==null?k4:q.b[1]
if(c2!=null&&w.gaD(l2))l0.bB="no "+c2
q=$.dEK()
if(q.b.test(l3)){q=$.d3Q()
p=l0.hM
q=!q.b.test(p)}else q=!1
if(q)l0.bB=k6
q=$.dGp().q(l3)
c3=q==null?k4:q.b[1]
if(c3!=null){q=$.d3Y()
p=l0.hM
q=q.b.test(p)}else q=!1
if(q)l0.bB=c3+" percent off"
q=$.d3Y()
if(q.b.test(l3))return new B.I(l2,C.j,B.H(x.a))
c4=B.aB(l2)
if(c4!=null&&c4.e&&c4.x!=null&&c4.w!=null){q=$.dG9().q(l3)
c5=q==null?k4:q.b[1]
if(c5!=null)return n.$2(c4,C.h.a3(A.bs(c5)*100))
q=$.dGu().q(l3)
c6=q==null?k4:q.b[1]
if(c6!=null)return n.$2(c4,Math.abs(c4.a)+C.h.a3(A.bs(c6)*100))}if(k8.length===0)return k4
c7=C.b.gG(k8)
q=$.dEz()
if(q.b.test(l3)){q=B.c([],x.t)
for(p=B.b("\\d",!1,!1).b7(0,l3),p=new B.dL(p.a,p.b,p.c),o=x.d;p.k();){b5=p.d
c8=(b5==null?o.a(b5):b5).b[0]
c8.toString
q.push(B.as(c8,k4))}if(B.bi(q,0,x.S).aJ(0,new A.bYK(q)))return new B.I(l2,C.j,B.H(x.a))}q=$.dHb()
if(q.b.test(l3)&&k8.length>1){k=k8[k8.length-2]
c9=Math.abs(k.a)-Math.abs(c7.a)
if(c9>0)return n.$2(k,c9)}q=$.dGa()
p=l0.hM
if(q.b.test(p)){q=$.d1h()
q=q.b.test(l3)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dHI().q(l3)
d0=q==null?k4:q.b[1]
if(d0!=null&&C.h.a3(A.bs(d0)*100)===Math.abs(c7.a))return new B.I(l2,C.j,B.H(x.a))
q=$.dGA().q(l3)
d1=q==null?k4:q.b[1]
if(d1!=null)l0.bB="no it was "+d1
q=$.dEd().q(l3)
d2=q==null?k4:q.b[1]
if(d2!=null)l0.bB="put that in a new category "+d2
d3=$.dFb().q(l3)
if(d3!=null)if(d3.b[1]==null){q=B.b("already",!1,!1)
q=q.b.test(l3)}else q=!0
else q=!1
if(q)l0.bB=k6
d4=$.dHt().q(l3)
if(d4!=null){q=d4.b
d5=q[2]
if(d5==null){p=q[3]
p.toString
d5=p}d6=q[1]
if(d6==null){q=q[4]
q.toString
d6=q}if(A.bs(d5)*100<Math.abs(c7.a))l0.bB=d5+" of that was "+d6}q=$.dEI().q(l3)
d7=q==null?k4:q.b[1]
if(d7!=null){q=B.b("\\b(?:back|return|refund)",!1,!1)
q=q.b.test(l3)}else q=!1
if(q)l0.bB="minus "+d7
q=$.dEt().q(l3)
d8=q==null?k4:q.b[1]
if(d8!=null){q=B.b("^(?:that|it|this|the last one)$",!1,!1)
l0.bB=q.b.test(d8)?k6:"delete "+d8}if(c7===w.gG(l2))for(q=$.dFA(),s=0;s<31;++s){p=q[s]
d9=p.b
b5=p.a.q(l3)
if(b5==null)continue
q=b5.b
if(q.length-1>0){p=q[1]
p.toString}else p=""
p=B.fV(d9,"{1}",p,0)
if(q.length-1>1){q=q[2]
q.toString}else q=""
l0.bB=B.fV(p,"{2}",q,0)
break}q=$.dFn().q(l3)
e0=q==null?k4:q.b[1]
if(!(C.b.A($.dEr(),new A.bYL(l3))&&l1.qW(l3)==null))q=e0!=null&&C.h.a3(A.bs(e0)*100)===Math.abs(c7.a)
else q=!0
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dFr()
if(!q.b.test(l3)){q=$.dHC()
if(q.b.test(l3)){q=$.dGm()
p=l0.hM
q=!q.b.test(p)}else q=!1}else q=!0
if(q)return new B.I(l2,C.j,B.H(x.a))
e1=$.dFF().q(l3)
e2=$.dHf().q(l3)
if(c7===w.gG(l2))q=(e1==null?e2:e1)!=null
else q=!1
if(q){if(e1!=null)e3=A.dde(e1)
else{e2.toString
e3=1-A.dde(e2)}if(e3>0&&e3<1)return n.$2(c7,C.h.a3(Math.abs(c7.a)*e3))}q=$.dFW().q(l3)
e4=q==null?k4:q.b[1]
if(e4!=null)l0.bB="add a note "+e4
q=$.dGL()
if(q.b.test(l3))l0.bB=k5
e5=new A.bYQ(k8)
e6=$.dH4().q(l3)
e7=$.dFh().q(l0.hM)
q=!1
if(e6!=null)if(e7!=null){q=e6.b[1]
q.toString
q=C.h.a3(A.bs(q)*100)
p=e7.b[1]
p.toString
p=q*A.iG(p)===Math.abs(c7.a)
q=p}if(q)return new B.I(l2,C.j,B.H(x.a))
e8=$.dGW().q(l3)
if(e8!=null){q=e8.b[1]
q.toString
a9=C.h.a3(A.bs(q)*100)
if(a9>0&&a9<Math.abs(c7.a))return n.$2(c7,a9)}e9=$.d3S().q(l3)
if(e9!=null){q=e9.b[1]
q.toString
q=e5.$1(q)!=null}else q=!1
if(q)l0.bB="delete "+B.e(e9.b[1])
f0=$.dF0().q(l3)
if(f0!=null){q=f0.b[1]
q.toString
q=e5.$1(q)!=null}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
f1=$.dEC().q(l3)
if(f1!=null){q=f1.b[1]
q.toString
f2=e5.$1(q)
if(f2!=null){f2.db=null
f2.db=f2.aT()
k8=f2.d
f2.d=B.ah(B.K(k8),B.U(k8),B.aa(k8)-1,0,0,0,0)
l0.bh=l0.b8=l0.by=""
return new B.I(l2,C.j,B.aG([f2],x.a))}}f3=$.dFL().q(l3)
if(f3!=null){q=f3.b
p=q[1]
p.toString
k=e5.$1(p)
p=q[3]
p.toString
a9=C.h.a3(A.bs(p)*100)
if(k!=null){p=k.a
q=q[2]
q.toString
q=Math.abs(p)===C.h.a3(A.bs(q)*100)}else q=!1
if(q)return n.$2(k,a9)}f4=$.dH6().q(l3)
if(f4!=null){q=f4.b
p=q[2]
p.toString
f5=new B.n(k8,new A.bYM(C.h.a3(A.bs(p)*100)),x.i)
if(f5.gt(0)===1){k8=f5.gU(0)
q=q[1]
q.toString
return n.$2(k8,C.h.a3(A.bs(q)*100))}}f6=$.dHv().q(l3)
if(f6!=null){q=f6.b
p=q[1]
p.toString
k=e5.$1(p)
if(k!=null){k8=q[2]
k8.toString
return n.$2(k,C.h.a3(A.bs(k8)*100))}}f7=$.dHg().q(l3)
if(f7!=null){q=f7.b
p=q[2]
p.toString
k=e5.$1(p)
if(k!=null){k8=k.a
q=q[1]
q.toString
return n.$2(k,Math.abs(k8)+C.h.a3(A.bs(q)*100))}}if(k8.length===2){q=$.dHz()
q=q.b.test(l3)}else q=!1
if(q)l0.bB=k7
f8=$.dEJ().q(l3)
if(f8!=null){q=f8.b[1]
q.toString
q=e5.$1(q)!=null
b5=f8}else{b5=k4
q=!1}if(q)l0.bB="delete "+B.e(b5.b[1])
f9=$.dEH().q(l3)
q=!1
if(f9!=null){p=f9.b
o=p[1]
o.toString
if(e5.$1(o)!=null){q=p[2]
q.toString
q=A.dd(A.cX(q).a).length!==0}b5=f9}else b5=k4
if(q){q=b5.b
l0.bB="delete "+B.e(q[1])+", "+B.e(q[2])}q=$.dHB().q(l3)
g0=q==null?k4:q.b[1]
q=c7.db
g1=q==null?k4:Math.abs(q.a)
if(g0!=null&&g1!=null&&C.h.a3(g1/2)===Math.abs(c7.a))return n.$2(c7,C.h.a3(g1/A.iG(g0)))
g2=B.a3(new B.n(k8,new A.bYN(),x.i))
if(g2!=null){q=$.dE_()
q=q.b.test(l3)}else q=!1
if(q){for(w=k8.length,s=0;s<w;++s){k=k8[s]
k.b=g2.b
k.f=g2.f
k.as=null
k.y=g2.y}l0.bh=l0.b8=l0.by=""
return new B.I(l2,C.j,B.bq(k8,x.a))}g3=$.dFJ().q(l3)
if(g3!=null){q=g3.b
p=q[1]
p.toString
k=e5.$1(p)
if(k!=null){p=k.a
o=q[3]
o.toString
o=Math.abs(p)===C.h.a3(A.bs(o)*100)
p=o}else p=!1
if(p){k8=q[2]
k8.toString
return n.$2(k,C.h.a3(A.bs(k8)*100))}}g4=$.dFK().q(l3)
if(g4!=null){q=g4.b
p=q[1]
p.toString
g5=e5.$1(p)
if(g5!=null){k8=g5.a
q=q[2]
q.toString
return n.$2(g5,Math.abs(k8)+C.h.a3(A.bs(q)*100))}}g6=$.dH8().q(l3)
if(g6!=null){q=g6.b
p=q[2]
p.toString
g7=e5.$1(p)
p=q[4]
p.toString
g8=e5.$1(p)
if(g7!=null&&g8!=null&&g7!==g8){k8=q[1]
k8.toString
n.$2(g7,C.h.a3(A.bs(k8)*100))
q=q[3]
q.toString
n.$2(g8,C.h.a3(A.bs(q)*100))
return new B.I(l2,C.j,B.aG([g7,g8],x.a))}}g9=$.dFH().q(l3)
if(g9!=null){q=g9.b
p=q[1]
p.toString
g7=e5.$1(p)
q=q[2]
q.toString
g8=e5.$1(q)
if(g7!=null&&g8!=null&&g7!==g8){k8=g7.a
n.$2(g7,Math.abs(g8.a))
n.$2(g8,Math.abs(k8))
return new B.I(l2,C.j,B.aG([g7,g8],x.a))}}h0=$.dFS().q(l3)
if(h0!=null){q=h0.b
p=q[1]
if(p==null)p=q[2]
q=p==null?q[3]:p
q.toString
if(e5.$1(q)!=null)l0.bB=k8.length===1?k6:"delete "+q}if(k8.length>1){q=$.dEi()
q=q.b.test(l3)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dHs().q(l3)
h1=q==null?k4:q.b[1]
if(h1!=null)if(k8.length===1&&e5.$1(h1)!=null)l0.bB=k6
if(k8.length>1){h2=$.dFU().q(l3)
q=h2==null
h3=q?k4:h2.b[1]
if(h3==null)h3=q?k4:h2.b[2]
if(h3!=null&&e5.$1(h3)!=null)l0.bB="delete "+h3
f=$.dEU().q(l3)
if(f!=null){q=f.b[1]
q.toString
q=e5.$1(q)!=null}else q=!1
if(q){q=f.b
l0.bB="everything except "+B.e(q[1])+" was "+B.e(q[2])}h4=$.dEX().q(l3)
if(h4!=null&&C.b.gE(k8).c.length!==0)l0.bB=(C.b.gE(k8).c+" and "+c7.c+" "+B.e(h4.b[1])).toLowerCase()}h5=$.dHy().q(l3)
if(h5!=null){q=h5.b
p=q[1]
p.toString
h6=e5.$1(p)
if(h6!=null){p=q[2]
p.toString
p=A.dd(A.cX(p).a).length!==0
k=h6}else{k=k4
p=!1}if(p){k.db=null
k.db=k.aT()
k8=q[2]
k8.toString
k.c=A.le(k8)
l0.bh=l0.b8=l0.by=""
return new B.I(l2,C.j,B.aG([k],x.a))}}b0=$.dFC().q(l3)
if(b0!=null){q=b0.b
p=q[1]
p.toString
g7=e5.$1(p)
q=q[2]
q.toString
g8=e5.$1(q)
if(g7!=null&&g8!=null&&g7!==g8&&g7.d.l(0,g8.d)){k8=g7.a
q=g8.a
w.W(l2,g8)
return n.$2(g7,Math.abs(k8)+Math.abs(q))}}h7=$.dHj().q(l3)
if(h7==null)h8=k4
else{q=h7.b
p=q[1]
if(p==null){q=q[2]
q.toString}else q=p
h8=e5.$1(q)}if(h8!=null)return n.$2(h8,Math.abs(h8.a)*2)
h9=$.dGB().q(l3)
if(h9==null)i0=k4
else{q=h9.b[1]
q.toString
i0=e5.$1(q)}if(i0!=null){i0.db=null
i0.db=i0.aT()
k8=h9.b[2]
k8.toString
i0.c=A.le(k8)
l0.bh=l0.b8=l0.by=""
return new B.I(l2,C.j,B.aG([i0],x.a))}if(c7===w.gG(l2)){i1=Math.abs(c7.a)
q=$.dHO()
if(q.b.test(l3)&&i1>=1000)return n.$2(c7,C.e.a5(i1,10))
q=$.dHN()
if(q.b.test(l3))return n.$2(c7,i1*10)
q=$.dHG()
if(q.b.test(l3))return n.$2(c7,i1*2)
q=$.dHK().q(l3)
d5=q==null?k4:q.b[1]
if(d5==null){q=$.dGV().q(l3)
d5=q==null?k4:q.b[1]}a9=d5==null?0:C.h.a3(A.bs(d5)*100)
if(a9>i1&&a9<=i1*2)return n.$2(c7,a9)}i2=$.dHu().q(l3)
if(i2!=null){q=i2.b
p=q[1]
p.toString
p=e5.$1(p)
p=p==null?k4:Math.abs(p.a)
q=q[2]
q.toString
q=p===C.h.a3(A.bs(q)*100)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dFQ()
if(q.b.test(l3)){c7.db=null
c7.db=c7.aT()
c7.y=null
c7.Q=!1
c7.b=c7.as=null
l0.bh=l0.b8=l0.by=""
return new B.I(l2,C.j,B.aG([c7],x.a))}i3=$.dE2().q(l3)
if(i3!=null){q=x.X
l=B.a3(new B.n(new B.i4(w.jm(l2,new A.bYO(),x.T),q),new A.bYP(i3),q.i("n<w.E>")))
if(l!=null)l0.bB=B.e(i3.b[1])+" in a new category "+l}q=$.dF6().q(l3)
i4=q==null?k4:q.b[1]
if(i4!=null){a9=C.h.a3(A.bs(i4)*100)
i1=Math.abs(c7.a)
if(a9>i1&&a9<=i1*3/2)return n.$2(c7,a9)}q=$.dE7().q(l3)
i5=q==null?k4:q.b[1]
if(i5!=null){q=$.d3Q()
p=l0.hM
q=q.b.test(p)}else q=!1
if(q)l0.bB="delete "+i5
q=$.dGc()
if(q.b.test(l3)){q=B.b("\\bhalf\\b",!1,!1)
p=l0.hM
q=q.b.test(p)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dFk()
if(q.b.test(l3)&&k8.length>1)return new B.I(l2,C.j,B.H(x.a))
q=$.dFz().q(l3)
i6=q==null?k4:q.b[1]
if(i6!=null&&k8.length>1&&C.h.a3(A.bs(i6)*100)===C.b.cc(k8,0,new A.bYH(),x.S))return new B.I(l2,C.j,B.H(x.a))
q=$.dE1().q(l0.hM)
i7=q==null?k4:q.b[1]
if(i7!=null){q=$.dE8()
q=q.b.test(l3)}else q=!1
if(q)l0.bB=l3+" "+i7
q=$.dH9()
if(q.b.test(l3)&&k8.length>1)l0.bB=k7
k8=$.dEn().q(l3)
d6=k8==null?k4:k8.b[1]
if(d6!=null&&!c7.Q&&c7.y==null&&!C.c.a9(d6.toLowerCase(),"a ")){c7.db=null
c7.db=c7.aT()
c7.c=A.le(d6)
l0.bh=l0.b8=l0.by=""
return new B.I(l2,C.j,B.aG([c7],x.a))}k8=$.dEA().q(l3)
i8=k8==null?k4:k8.b[1]
if(i8!=null)l0.bB="that was "+(C.c.a9(i8,"the ")?"on ":"")+i8
k8=$.dEB()
if(k8.b.test(l3)){i9=c7.d
c7.db=null
c7.db=c7.aT()
c7.d=B.ah(B.K(i9),B.U(i9),B.aa(i9)-1,0,0,0,0)
l0.bh=l0.b8=l0.by=""
return new B.I(l2,C.j,B.aG([c7],x.a))}k8=$.dGt().q(l3)
j0=k8==null?k4:k8.b[1]
if(j0!=null)return n.$2(c7,Math.abs(c7.a)+C.h.a3(A.bs(j0)*100))
k8=$.dGh().q(l3)
k8=k8==null?k4:k8.b[1]
j1=A.iG(k8==null?"":k8)
if(j1>1)return n.$2(c7,Math.abs(c7.a)*j1)
k8=$.dHH()
if(k8.b.test(l3))return new B.I(l2,C.j,B.H(x.a))
k8=$.dEL()
if(k8.b.test(l3))l0.bB=k6
j2=$.dFt().q(l3)
if(j2!=null){k8=j2.b
q=k8[1]
l0.bB="minus "+B.e(q==null?k8[2]:q)}k8=$.dGP()
if(k8.b.test(l3))l0.bB="start over"
k8=$.dGf().q(l3)
j3=k8==null?k4:k8.b[1]
if(j3!=null){a9=C.h.a3(A.bs(j3)*100)
i1=Math.abs(c7.a)
if(C.e.S(i1,100)===0&&a9>i1&&a9<i1+100)return n.$2(c7,a9)}j4=$.dGN().q(l3)
k8=j4==null
j5=k8?k4:j4.b[1]
if(j5==null)j5=k8?k4:j4.b[2]
if(j5!=null)l0.bB="no it was "+j5
k8=$.dDZ()
q=l0.hM
j6=k8.b.test(q)&&c7===w.gG(l2)?$.dH2().q(l3):k4
k8=$.dGn().q(l3)
if(k8==null)k8=j6
k8=k8==null?k4:k8.b[1]
j7=A.iG(k8==null?"":k8)
if(j7>1)return n.$2(c7,Math.abs(c7.a)*j7)
j8=$.dHJ().q(l3)
if(j8!=null){k8=j8.b
w=k8[2]
if(w==null){k8=k8[3]
k8.toString}else k8=w
a9=C.h.a3(A.bs(k8)*100)
i1=Math.abs(c7.a)
if(a9>i1&&a9<i1*2)return n.$2(c7,a9)}j9=$.dG3().q(l3)
if(j9!=null){k8=j9.b
l0.bB="plus "+B.e(k8[1])+" "+B.e(k8[2])}k8=$.dEW()
if(k8.b.test(l3)){a9=l0.i0
return a9>Math.abs(c7.a)?n.$2(c7,a9):new B.I(l2,C.j,B.H(x.a))}if(c7.z!=null){k8=$.dG6()
k8=k8.b.test(l3)}else k8=!1
if(k8)l0.bB="not monthly"
if(c7.z==null)k0=k4
else{k8=$.dF4().q(l3)
k0=k8==null?k4:k8.b[1]}if(k0!=null)return n.$2(c7,C.h.a3(A.bs(k0)*100))
k8=$.dFR()
if(k8.b.test(l3))return new B.I(l2,C.j,B.H(x.a))
k8=$.dEQ().q(l3)
if(k8==null)k1=k4
else{k8=k8.b[1]
k1=k8==null?k4:k8.toLowerCase()}if(k1!=null){switch(k1){case"third":k8=3
break
case"quarter":k8=4
break
default:k8=2
break}return n.$2(c7,C.h.a3(Math.abs(c7.a)/k8))}k8=$.dGI().q(l3)
k2=k8==null?k4:k8.b[1]
if(k2!=null&&A.dd(A.cX(k2).a).length!==0)l0.bB=k2+" "+C.h.ar(Math.abs(c7.a)/100,2)
k3=$.dGJ().q(l3)
if(k3!=null){k8=k3.b[1]
k8.toString
k8=A.dd(A.cX(k8).a).length!==0}else k8=!1
if(k8){a9=C.h.ar(Math.abs(c7.a)/100,2)
k8=k3.b
w=k8[1]
k8=k8[2]==null?a9:C.h.ar(A.bs(a9)/2,2)
l0.bB=B.e(w)+" "+k8}return k4},
v(d){return B.b(d,!1,!1)},
iG(d){var w=B.aY(d,null)
if(w==null)w=D.Wh.h(0,d.toLowerCase())
return w==null?0:w},
cZb(d,e,f){var w,v,u,t,s,r,q=d.length
if(q===0||q+e.length>200)return!1
q=$.dIi()
if(q.b.test(e)){q=$.dIp()
q=q.b.test(d)}else q=!1
if(q)return!1
q=$.dJi()
if(q.b.test(e)){w=$.ub
$.ub=!0
v=A.aok(A.Eb(d))
$.ub=w
q=!A.Yw(d).Oj(A.Yw(v))}else q=!1
if(q)return!1
q=C.c.T(d)
u=C.c.T(e)
t=q+" # "+u
if(f){s=$.dIk()
s=s.b.test(t)}else s=!1
if(s)return!0
if(C.b.A($.dJc(),new A.c_v(t))&&!A.e9i(d,e))return!0
if(A.e95(q,u))return!0
q=B.b("^\\W*(?:(?:i|we|and|but|then|so)\\W+)*(?:gave|paid|pay|handed|(?:got )?(?:another )?\\D?\\d\\S*(?: \\w+)? off|got \\D?\\d\\S* )",!1,!1)
if(!q.b.test(e)&&A.bZR(d,e))return!0
q=$.pT()
if(!q.b.test(e))return!1
q=$.dIU().q(d)
r=q==null?null:q.b[1]
if(r!=null){q=B.b("\\b(?:and|other|today|back|third|second|fourth)\\b",!1,!1)
q=q.b.test(r)&&A.dd(A.cX(r).a).length!==0}else q=!1
return q},
e9i(d,e){var w,v,u=$.dJd()
if(u.b.test(d)){u=B.b("[a-z] (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$",!1,!1)
u=!u.b.test(e)}else u=!0
if(u)return!1
w=A.dd(A.cX(d).a)
v=A.dd(A.cX(e).a)
return w.length!==0&&v.length!==0&&C.b.gE(C.b.gG(w).e.a)!==C.b.gE(C.b.gG(v).e.a)},
e9g(d,e,f,g,h){var w,v,u,t,s,r,q,p=C.c.F(h,B.b("\\btwice\\b",!1,!1),"2 times"),o=g.b,n=J.am(o)
if(n.gt(o)===1){w=$.d46()
w=w.b.test(p)}else w=!1
if(w)d.jF=p
w=g.a
v=J.am(w)
if(v.gt(w)===f.length){u=$.dJl()
u=u.b.test(h)}else u=!1
if(u){u=B.bi(w,0,x.a)
t=B.G(u)
d.mC=new B.el(new B.n(u,new A.c_E(f),t.i("n<w.E>")),new A.c_F(),t.i("el<w.E,k>")).cc(0,-1,new A.c_G(),x.S)}u=!1
if(n.ga2(o)){t=g.c
if(t.gt(t)===1){t=$.a2W()
if(t.b.test(h)){u=$.pT()
u=!u.b.test(h)}}}if(u)d.e3=v.bu(w,g.c.gU(0))
if(n.gt(o)===1){o=$.dIb()
o=o.b.test(h)}else o=!1
if(o)d.kn=!0
s=d.e9
d.e9=""
if(s.length!==0){d.nl=s
return}o=!0
if(f.length!==0)if(!d.fD)if(v.gt(w)===f.length){n=$.dJo()
if(!n.b.test(h)){o=$.ax9()
o=o.b.test(h)||!e.eW(h)}}if(o)return
o=B.c([],x.t)
for(n=B.bi(w,0,x.a),u=J.a0(n.a),n=n.b,t=new B.bQ(u,n);t.k();){r=t.c
r=r>=0?new B.d(n+r,u.gu()):B.a4(B.aW())
q=r.a
if(!A.B6(r.b,f[q]))o.push(q)}n=o.length
if(n>1)return
n=n!==0&&f[C.b.gU(o)].c.length!==0&&v.h(w,C.b.gU(o)).c!==f[C.b.gU(o)].c&&v.h(w,C.b.gU(o)).a===f[C.b.gU(o)].a
d.nm=n
if(o.length!==0&&!n)return
d.nl=h
d.mA=f},
e9d(d,e,f){var w,v,u,t,s,r,q,p,o,n,m=null,l=d.dC.length===0?m:$.dJn().q(f)
if(l!=null){w=l.b
d.bB=B.e(w[1])+"."+B.e(w[2])}w=$.a2W()
if(w.b.test(f))return!1
v=$.dI6().q(f)
u=$.dI5().q(f)
w=v==null
t=w?m:v.b[1]
if(t==null)t=u==null?m:u.b[2]
if(t!=null){w=w?m:v.b[2]
if(w==null){w=u.b[1]
w.toString}s=A.cW9(e,w)
if(s.length<2)return!1
w=B.c([],x.s)
for(r=s.length,q=t+" ",p=0;p<s.length;s.length===r||(0,B.o)(s),++p)w.push(q+s[p])
d.dC=w
d.bh=d.b8=d.by=""
return!0}w=$.d40().q(f)
o=w==null?m:w.b[1]
if(o==null||!e.eW(o))return!1
n=C.c.F(d.by,". ","")
if(d.dC.length===0&&n.length===0)return!1
w=B.c([],x.s)
r=d.dC
if(r.length===0)w.push(n)
else C.b.C(w,r)
w.push(o)
s=A.cW9(e,C.b.a8(w," and "))
if(s.length<2)return!1
d.dC=s
d.bh=d.b8=d.by=""
return!0},
Ec(d,e){var w,v=A.cX(e).a,u=B.a3(new B.n(v,new A.bZV(),B.A(v).i("n<1>")))
if(u==null)return 0
if(u.f)return u.d
w=u.e
if(w==null)w=0
if(w>99){v=Math.abs(d.a)
v=Math.abs(w-v)<Math.abs(w*100-v)}else v=!1
return v?w:w*100},
e98(d5,d6,d7,d8,d9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3=null,d4=$.dIj().q(d8)
if((d4==null?d3:d4.b[5])!=null){w=new A.c_g()
v=d4.b
u=v[1]
u.toString
u=w.$1(u)
t=v[3]
t.toString
s=u-w.$1(t)
if(s>0){d5.bB=B.e(v[5])+" "+C.h.ar(s,2)
return d3}}r=d5.os
q=d5.mE
p=d5.iS
d5.os=null
d5.mE=!1
d5.iS=""
w=J.aX(d7)
o=B.aB(w.aV(d7,new A.bZY()))
if(o==null)return d3
if(r!=null&&r.a<w.gt(d7)){v=$.dIJ()
if(v.b.test(d8)){n=w.h(d7,r.a)
n.bq(r.b)
d5.bh=d5.b8=d5.by=""
return new B.I(d7,C.j,B.aG([n],x.a))}v=$.dJy()
if(v.b.test(d8))return new B.I(d7,C.j,B.H(x.a))}m=$.dJz().q(d8)
if(m==null)m=$.dJf().q(d8)
l=$.dIz().q(d8)
k=m==null?l:m
if(k!=null){j=Math.abs(o.a)
v=k.b[1]
v.toString
s=A.Ec(o,v)
if(s===j)return new B.I(d7,C.j,B.H(x.a))
if(s>0&&Math.abs(s-j)*2<=j){if(l!=null)d5.os=new B.d(w.bu(d7,o),j)
o.db=null
o.db=o.aT()
o.bq(s)
d5.bh=d5.b8=d5.by=""
return new B.I(d7,C.j,B.aG([o],x.a))}}if(q){v=$.dIm()
v=v.b.test(d8)}else v=!1
if(v){d5.mE=!0
return new B.I(d7,C.j,B.H(x.a))}i=$.dIr().q(d8)
if(i!=null){v=i.b
u=v[1]
if(u==null){h=v[3].toLowerCase()
A:{if("five"===h||"fiver"===h){v=500
break A}if("ten"===h||"tenner"===h){v=1000
break A}if("twenty"===h){v=2000
break A}if("fifty"===h){v=5000
break A}v=1e4
break A}s=v}else{v=u
v.toString
s=A.Ec(o,v)}v=B.b("\\b(?:them|him|her|with|over|handed)\\b",!1,!1)
g=v.b.test(d8)
v=o.a
u=g?1:1.35
if(s>Math.abs(v)*u&&C.e.S(s,500)===0){d5.mE=!0
d5.i0=s
d5.bh=d5.b8=d5.by=""
return new B.I(d7,C.j,B.H(x.a))}}f=d5.lr
v=!1
if(f!=null)if(d5.im.length!==0)if(f<w.gt(d7))if(C.b.aJ(d5.im,new A.bZZ(d7))){v=$.d47()
v=v.b.test(d8)}if(v){n=w.h(d7,f)
v=B.c([],x.R)
for(u=d5.im,t=u.length,e=0;e<u.length;u.length===t||(0,B.o)(u),++e)v.push(w.h(d7,u[e]))
n.bq(C.b.cc(v,Math.abs(n.a),new A.c__(),x.S))
for(w=v.length,e=0;e<w;++e){d=v[e]
d.db=null
d.e=!1}d5.im=B.c([],x.t)
d5.lr=null
d5.ls=!1
d5.bh=d5.b8=d5.by=""
w=B.aG([n],x.a)
w.C(0,v)
return new B.I(d7,C.j,w)}a0=d5.e3
a1=d5.bL
a2=d5.dL
d5.e3=-1
d5.bL=!1
d5.dL=""
a3=$.dIF().q(d8)
if(a3!=null&&o===w.gG(d7)&&o.c.toLowerCase()===a3.b[1].toLowerCase()){v=a3.b[2]
v.toString
s=A.Ec(o,v)
j=Math.abs(o.a)
if(s!==j&&Math.abs(s-j)*5<=j){o.db=null
o.db=o.aT()
o.bq(s)
d5.bh=d5.b8=d5.by=""
return new B.I(d7,C.j,B.aG([o],x.a))}}a4=d5.iE
d5.iE=""
if(a4.length!==0){s=$.cUy().q(d8)
if(s!=null){v=s.b[1]
v.toString
v=A.Ec(o,v)<Math.abs(o.a)}else v=!1
if(v){d5.bh=d5.b8=d5.by=""
d5.bB=B.e(s.b[1])+" of that was "+a4
return d3}}v=$.dJr().q(d8)
a5=v==null?d3:v.b[1]
if(a5!=null&&d6.eW(a5)){d5.iE=a5
return new B.I(d7,C.j,B.H(x.a))}a6=d5.jF
d5.jF=""
a7=a6.length===0?d3:$.dII().q(d8)
if(a7!=null){v=$.d46().q(a6).b
u=v.index
v=v[1].length
t=a7.b[1]
t.toString
a8=C.c.de(a6,u,u+v,t)
s=E.p_(d6.aU(C.j,a8,d9).b)
if(s!=null){o.db=null
o.db=o.aT()
o.bq(Math.abs(s.a))
d5.jF=a8
d5.bh=d5.b8=d5.by=""
return new B.I(d7,C.j,B.aG([o],x.a))}}a9=$.dI0().q(d8)
if(a9!=null){v=a9.b
u=v[2]
u.toString
b0=d6.ve(u,"")
b1=v[1].toLowerCase()
if(b0!=null&&w.A(d7,new A.c_8(b1))){v=B.c([],x.R)
for(w=w.gH(d7);w.k();){u=w.gu()
if(u.e)t=!(u.x!=null&&u.w!=null)&&!u.at&&u.c.toLowerCase()!==b1
else t=!1
if(t)v.push(u)}for(w=v.length,e=0;e<v.length;v.length===w||(0,B.o)(v),++e){n=v[e]
n.db=null
n.db=n.aT()
n.b=b0
n.y=null
n.f=n.Q=!1
n.as=null}d5.bh=d5.b8=d5.by=""
return new B.I(d7,C.j,B.bq(v,x.a))}}v=$.dI3()
if(v.b.test(d8)){d5.bL=!0
return new B.I(d7,C.j,B.H(x.a))}if(a1){v=$.dIR()
v=v.b.test(d8)}else v=!1
if(v)return new B.I(d7,C.j,B.H(x.a))
b2=$.dHP().q(d8)
if(b2!=null){v=b2.b[1]
v.toString
s=A.Ec(o,v)
b3=Math.abs(o.a)
if(s>0&&s<b3&&C.e.S(b3,s)===0&&C.e.f4(b3,s)<32)return new B.I(d7,C.j,B.H(x.a))}b4=$.dJp().q(d8)
if(b4!=null)d5.bB="rounded up to "+B.e(b4.b[1])
b5=new A.bZW(d7)
b6=new A.bZX(d5,d7)
if(a0<0||a0>=w.gt(d7))b7=d3
else{v=$.dHV().q(d8)
b7=v==null?d3:v.b[1]}if(b7!=null){v=B.a3(d6.aU(C.j,"lunch 1 "+b7,d9).b)
b8=v==null?d3:v.d
if(b8!=null)return b6.$2(B.c([w.h(d7,a0)],x.R),new A.c_9(b8))}b9=$.dIB().q(d8)
if(b9!=null){c0=w.aV(d7,new A.c_a()).gt(0)
if(c0!==2)v=c0>2&&b9.b[1]!=="two"
else v=!0
if(v){d5.bh=d5.b8=d5.by=""
return d6.aU(d7,"put them together",d9)}}v=p.length!==0
if(v){c1=$.dJ0().q(d8)
if(c1==null)b0=d3
else{u=c1.b[2]
u.toString
b0=d6.ve(C.c.F(u,B.b("^ (?:in|into|under|to) (?:the )?",!1,!1),""),"")}if(b0!=null)return b6.$2(b5.$1(p),new A.c_b(b0))
u=$.d41()
if(u.b.test(d8))return b6.$2(b5.$1(p),new A.c_c())}u=$.dJ7()
if(u.b.test(d8)){if(v)c2=b5.$1(p)
else{v=d5.nj
if(v.length===0){v=B.c([],x.R)
c2=v}else{v=A.ddi(v)
u=B.A(v).i("ix<1,aN>")
v=B.x(new B.ix(v,b5,u),u.i("w.E"))
c2=v}}if(J.aD(c2)!==0){d5.nj=""
return b6.$2(c2,new A.c_d())}}v=$.a2W()
u=!1
if(!v.b.test(d8)){v=$.dIh()
if(v.b.test(d8)){v=$.dIS()
if(!v.b.test(d8))if(d6.eW(d8)){v=$.dJj()
v=v.b.test(d8)}else v=!0
else v=u}else v=u}else v=u
if(v)return new B.I(d7,C.j,B.H(x.a))
c3=d5.h5
d5.h5=!1
if(c3){v=$.pT()
v=v.b.test(d8)}else v=!1
if(v){s=$.cUy().q(d8)
if(s!=null){v=s.b[1]
v.toString
c0=A.Ec(o,v)
if(c0>0)return b6.$2(B.c([o],x.R),new A.c_e(c0))}}v=$.dJs()
if(v.b.test(d8)){d5.h5=!0
return new B.I(d7,C.j,B.H(x.a))}c4=new A.c_h()
v=o.db
j=v==null?d3:Math.abs(v.a)
v=$.dIa().b
if(v.test(d8)&&j!=null&&j!==Math.abs(o.a)&&J.q(c4.$1(j),c4.$1(Math.abs(o.a))))return new B.I(d7,C.j,B.H(x.a))
if(v.test(d8)){d5.h5=!0
c0=Math.abs(o.a)
f=C.e.a5(c0,100)
if(f<11||f>99||C.e.S(f,10)===0||C.e.S(f,11)===0)return new B.I(d7,C.j,B.H(x.a))
return b6.$2(B.c([o],x.R),new A.c_f(f,c0))}v=$.dHZ()
if(v.b.test(d8))return b6.$2(B.c([o],x.R),new A.c_0())
c5=$.dIK().q(d8)
if(c5!=null){v=c5.b[1]
v.toString
v=d6.ve(v,"")==o.b}else v=!1
if(v){v=c5.b[2]
v.toString
b0=d6.ve(v,"")
v=b0==null
if(!v&&b0!==o.b)return b6.$2(B.c([o],x.R),new A.c_1(b0))
if(v)return b6.$2(B.c([o],x.R),new A.c_2(c5))}v=$.dIW()
if(v.b.test(d8)){v=B.c([],x.R)
for(w=w.gH(d7);w.k();){u=w.gu()
if(u.e)t=!(u.x!=null&&u.w!=null)&&!u.at
else t=!1
if(t)v.push(u)}return b6.$2(v,new A.c_3())}c6=$.dJ8().q(d8)
v=B.c([],x.R)
for(u=w.gH(d7);u.k();){t=u.gu()
if(t.e)c7=!(t.x!=null&&t.w!=null)&&!t.at
else c7=!1
if(c7)v.push(t)}u=!1
if(c6!=null)if(v.length===2)if(C.b.aJ(v,new A.c_4())){u=v[0]
t=u.c
c7=v[1]
u=t!==c7.c&&Math.abs(u.a)!==Math.abs(c7.a)}if(u){u=v[0].a
t=v[1].a
c7=c6.b
n=v[Math.abs(u)>Math.abs(t)===(c7[1]!=null)?0:1]
d8=C.c.de(d8,c7.index,c6.gbk(),"the "+n.c)
d5.bB=d8}c8=$.dJu().q(d8)
if(c8!=null){n=B.aB(w.aV(d7,new A.c_5(c8)))
if(n!=null){d8=C.c.de(d8,c8.b.index,c8.gbk(),"the "+n.c)
d5.bB=d8}}v=$.dIg().q(d8)
if(v==null)c9=d3
else{v=v.b[1]
c9=v==null?d3:v.toLowerCase()}if(c9!=null){d0=w.dt(d7,new A.c_6(c9))
v=B.c([],x.s)
u=w.dT(d7,d0<0?w.gt(d7):d0)
t=u.$ti
u=new B.b0(u,u.gt(0),t.i("b0<aM.E>"))
t=t.i("aM.E")
while(u.k()){c7=u.d
if(c7==null)c7=t.a(c7)
if(c7.e&&c7.c.length!==0)v.push(c7.c)}if(v.length===1)d5.iS=C.b.gU(v).toLowerCase()
if(v.length>1)d5.nj=C.b.a8(v," and ")
if(v.length!==0)return new B.I(d7,C.j,B.H(x.a))}d1=w.gt(d7)<2?d3:$.dIQ().q(d8)
if(d1!=null){w=d1.b[1]
w.toString
d5.dL=w
return new B.I(d7,C.j,B.H(x.a))}v=$.dIP().q(d8)
if(v==null)d2=d3
else{v=v.b[1]
d2=v==null?d3:v.toLowerCase()}if(d2!=null&&w.A(d7,new A.c_7(d2))){if(a2.length!==0){d5.bB="the "+d2+" "+a2
return d3}d5.iS=d2}return d3},
e9h(c6,c7,c8,c9,d0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=null,c5=$.dIH()
if(c5.b.test(c9))c6.bB="new category"
w=A.e91(c6,c7,c8,c9,d0)
if(w!=null)return w
c5=x.R
v=B.c([],c5)
for(u=J.aX(c8),t=u.gH(c8);t.k();){s=t.gu()
if(s.e)r=!(s.x!=null&&s.w!=null)&&!s.at
else r=!1
if(r)v.push(s)}q=new A.c_J(v)
if(v.length!==0){p=$.dIo().q(c9)
if(p!=null){t=p.b
s=t[1]
o=("all "+B.e(s==null?t[2]:s)).toLowerCase()}else{t=$.dIn().q(c9)
if(t==null)o=c4
else{t=t.b[1]
t=t==null?c4:t.toLowerCase()
o=t}}if(o!=null){n=o==="both"?2:A.iG(C.b.gG(o.split(" ")))
m=n===0?v:B.b9(v,v.length-n,c4,x.a)
if(n<=v.length&&J.aD(m)>1){for(c5=J.a0(m);c5.k();){v=c5.gu()
v.db=null
v.db=v.aT()
u=v.a
t=Math.abs(C.h.a3(Math.abs(u)/2))
v.a=u<0?-t:t}c6.bh=c6.b8=c6.by=""
return new B.I(c8,C.j,B.bq(m,x.a))}}l=$.dI4().q(c9)
t=l==null
k=t?c4:l.b[1]
if(k==null)k=t?c4:l.b[2]
if(k!=null&&q.$1(k))c6.bB=k+" was "+B.e(l.b[3])
t=$.dIu().q(c9)
j=t==null?c4:t.b[1]
if(j!=null)c6.bB="that was "+C.b.gG(j.split(" "))+"'s treat"
i=$.dIN().q(c9)
if(i!=null){t=i.b
s=t[1]
s.toString
if(q.$1(s))c6.bB="delete "+B.e(t[1])
else{s=B.b("^(?:it|that|this)$",!1,!1)
r=t[1]
r.toString
if(s.b.test(r))c6.bB="that was "+B.e(t[2])+"'s treat"}}h=$.dIA().q(c9)
if(h!=null){t=h.b[2]
t.toString
t=q.$1(t)}else t=!1
if(t){t=h.b
c6.bB="I meant "+B.e(t[1])+" instead of "+B.e(t[2])}t=$.dIy().q(c9)
g=t==null?c4:t.b[1]
if(g!=null)c6.bB="no it was "+g
f=$.dIX().q(c9)
t=f==null
e=t?c4:f.b[1]
if(e==null)e=t?c4:f.b[2]
if(e!=null&&q.$1(e))c6.bB="delete "+e
t=$.dHW().q(c9)
d=t==null?c4:t.b[1]
t=$.dJ4().q(c6.hM)
a0=t==null?c4:t.b[1]
if(d!=null&&a0!=null)c6.bB=a0+" "+d
a1=C.b.gG(v)
a2=$.dJa().q(c9)
if(a2!=null&&a1===u.gG(c8)){v=a2.b[1]
v.toString
a3=A.Ec(a1,v)
a4=Math.abs(a1.a)
if(a4>0&&a3>a4&&C.e.S(a3,a4)===0&&a3<=a4*6){a1.db=null
a1.db=a1.aT()
a1.bq(a3)
c6.bh=c6.b8=c6.by=""
return new B.I(c8,C.j,B.aG([a1],x.a))}}}a5=B.aB(c8)
v=!1
if(a5!=null)if(a5.e)if(a5.at)if(a5.y!=null){v=$.dIE()
v=v.b.test(c9)}if(v){a1=E.p_(c7.aU(C.j,c9,d0).b)
if(a1!=null)v=!(a1.x!=null&&a1.w!=null)&&a1.b==null&&a1.y==null&&a1.c.length!==0
else v=!1
if(v){a1.y=a5.y
c6.bh=c6.b8=c6.by=""
v=B.x(u.fI(c8,u.gt(c8)-1),x.a)
v.push(a1)
return new B.I(v,B.c([a1],c5),F.aM)}}if(u.ga2(c8)){v=$.d49()
v=v.b.test(c9)}else v=!1
if(v)return new B.I(c8,C.j,B.H(x.a))
v=$.d49().q(c9)
if(v==null)a6=c4
else{v=v.b[1]
a6=v==null?c4:v.toLowerCase()}if(a6!=null&&u.A(c8,new A.c_H(a6)))c6.bB="delete "+a6
a7=c6.or
c6.or=-1
v=!1
if(a7>=0)if(a7<u.gt(c8)){v=$.pT()
v=v.b.test(c9)}if(v){a1=u.h(c8,a7)
a3=c7.aU(C.j,"lunch "+c9,d0).b
v=J.am(a3)
if(v.gt(a3)===1){a1.bq(Math.abs(v.gU(a3).a))
c6.bh=c6.b8=c6.by=""
return new B.I(c8,C.j,B.aG([a1],x.a))}}a8=$.dJk().q(c9)
if(a8!=null)c6.bB="the "+B.e(a8.b[1])+" one is wrong"
a9=$.dI1().q(c9)
if(a9!=null){v=a9.b
if(v[4]==null){t=v[3]
t.toString
b0=t}else{t=v[3]
t.toString
t=B.dl(t)
b0=C.h.ar((t==null?0:t)/100,2)}t=B.b("increase|raise",!1,!1)
s=v[1]
s.toString
if(t.b.test(s)){v=v[2]
if(v==null)v="that"
v="add "+b0+" to "+v}else{v=v[2]
if(v==null)v="that"
v="take "+b0+" off "+v}c6.bB=v}b1=c6.mD
c6.mD=C.px
v=$.dJt()
if(v.b.test(c9)){v=B.c([],x.u)
for(t=u.gH(c8);t.k();)v.push(t.gu().e)
c6.mD=v}v=$.dI_().q(c9)
if(v==null)b2=c4
else{v=v.b[1]
b2=v==null?c4:v.toLowerCase()}if(b1.length===u.gt(c8)&&b2!=null){v=x.a
t=B.H(v)
for(v=B.bi(c8,0,v),s=J.a0(v.a),v=v.b,r=new B.bQ(s,v);r.k();){b3=r.c
b3=b3>=0?new B.d(v+b3,s.gu()):B.a4(B.aW())
a1=b3.b
if(b1[b3.a]&&!a1.e&&a1.c.toLowerCase()===b2)t.D(0,a1)}for(v=B.c1(t,t.r,t.$ti.c),s=v.$ti.c;v.k();){r=v.d
if(r==null)r=s.a(r)
r.e=!0
r.db=null}if(t.a!==0){c6.bh=c6.b8=c6.by=""
return new B.I(c8,C.j,t)}}b4=B.aB(u.aV(c8,new A.c_I()))
v=$.dJ5().q(c9)
if(v==null)v=$.dI9().q(c9)
b5=v==null?c4:v.b[1]
b6=$.dIq().q(c9)
v=b4==null
if(!v&&b6!=null){t=b6.b
s=t[1]
s.toString
b7=c7.ve(s,"")
s=t[2]
s.toString
b8=c7.ve(s,"")
s=b7==null
if(!((!s||b8!=null)&&b7!=b8)){r=!1
if(s)if(b8==null){b3=t[1]
b3.toString
if(c7.eW(b3)){r=t[2]
r.toString
r=c7.eW(r)}}}else r=!0
if(r){o=Math.abs(b4.a)
b9=C.e.a5(o,2)
c0=b4.aT()
c0.db=null
c0.bq(b9)
v=b8==null
if(v){u=t[2]
u.toString
u=A.le(u)}else u=""
c0.c=u
if(v)c0.b=null
else c0.fA(b8)
b4.db=null
b4.db=b4.aT()
b4.bq(o-b9)
if(s){b4.b=null
v=t[1]
v.toString
b4.c=A.le(v)}else b4.fA(b7)
c6.bh=c6.b8=c6.by=""
v=x.a
u=B.x(c8,v)
u.push(c0)
return new B.I(u,B.c([c0],c5),B.aG([b4],v))}}t=b5==null
if(t){s=$.dHT().q(c9)
c1=s==null?c4:s.b[1]}else c1=b5
if(c1!=null)v=!t&&v
else v=!0
if(v)return c4
v=B.a3(c7.aU(C.j,"lunch 1 on "+c1,d0).b)
c2=v==null?c4:v.d
if(c2==null)return c4
if(!t){a1=b4.aT()
a1.db=null
a1.d=c2
c6.bh=c6.b8=c6.by=""
c6.or=u.gt(c8)
v=x.a
u=B.x(c8,v)
u.push(a1)
return new B.I(u,B.c([a1],c5),B.H(v))}c5=B.c([],c5)
for(v=u.gH(c8);v.k();){u=v.gu()
if(u.e){t=u.d
t=B.K(t)===B.K(c2)&&B.U(t)===B.U(c2)&&B.aa(t)===B.aa(c2)}else t=!1
if(t)c5.push(u)}for(v=c5.length,c3=0;c3<c5.length;c5.length===v||(0,B.o)(c5),++c3){a1=c5[c3]
a1.db=null
a1.db=a1.aT()
a1.e=!1}c6.bh=c6.b8=c6.by=""
return new B.I(c8,C.j,B.bq(c5,x.a))},
e9f(d,a0,a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null
d.bB=C.c.v(a2,B.b("\\b(delete|remove) (?:all|everything) (?:but|apart from|besides)\\b",!1,!1),new A.c_A())
w=$.dHY()
if(w.b.test(a2)){w=$.d47()
w=!w.b.test(a2)}else w=!1
if(!w)if(J.dr(a1)){w=$.dHX()
w=w.b.test(a2)}else w=!1
else w=!0
if(w)return new B.I(a1,C.j,B.H(x.a))
w=$.axa()
if(w.b.test(a2))return d.dC.length===0?e:new B.I(a1,C.j,B.H(x.a))
w=J.aX(a1)
v=!1
if(w.A(a1,new A.c_B())){u=B.b("[$\xa3\u20ac]",!1,!1)
if(!u.b.test(a2)){u=$.dI2()
if(u.b.test(a2)){v=B.b("\\bfloor\\W*$",!1,!1)
v=v.b.test(a2)||!C.b.A(A.dd(A.cX(a2).a),new A.c_C())}}}if(v)return new B.I(a1,C.j,B.H(x.a))
t=A.e98(d,a0,a1,a2,a3)
if(t!=null)return t
a2=d.bB
s=d.oq
d.oq=""
if(s.length!==0){v=B.b("^\\W*[a-z]",!1,!1)
v=v.b.test(a2)}else v=!1
if(v){d.bB="of that "+s+" "+a2
return e}r=$.dIc().q(a2)
if(r!=null){w=r.b
v=w[2]
v.toString
d.oq=v
w=w[1]
w.toString
d.bB=w
return e}if(A.e9d(d,a0,a2))return new B.I(a1,C.j,B.H(x.a))
q=A.e9h(d,a0,a1,a2,a3)
if(q!=null)return q
p=d.jE
v=$.dId()
d.jE=v.b.test(a2)
if(p){v=$.dIO()
v=v.b.test(a2)}else v=!1
if(v)return new B.I(a1,C.j,B.H(x.a))
v=w.aV(a1,new A.c_D())
o=B.x(v,v.$ti.i("w.E"))
n=B.aB(o)
m=d.nn
v=$.dI8()
d.nn=v.b.test(a2)
l=d.op
v=$.dHS().q(a2)
v=v==null?e:v.b[1]
d.op=v==null?"":v
k=d.mC
d.mC=-1
j=$.dIT().q(a2)
if(j!=null&&k>=0&&k<w.gt(a1)){i=w.h(a1,k)
h=Math.abs(i.a)
switch(j.b[1].toLowerCase()){case"third":w=3
break
case"quarter":w=4
break
default:w=2
break}i.e=!0
i.db=null
i.bq(h-C.h.a3(h/w))
d.bh=d.b8=d.by=""
return new B.I(a1,C.j,B.aG([i],x.a))}w=n!=null
if(w){g=l.length===0?e:$.dHR().q(a2)
if(g!=null)d.bB="no, "+B.e(g.b[1])+" "+l+" ago"
v=$.dJx()
if(!v.b.test(a2)){v=$.dJ6()
v=v.b.test(a2)}else v=!0
if(v){d.bh=d.b8=d.by=""
return new B.I(a1,C.j,B.H(x.a))}v=$.dJw()
if(v.b.test(a2))d.bB="add a note"
f=m?$.dI7().q(a2):e
if(f!=null)d.bB="no, on the "+B.e(f.b[1])}v=A.e9c(d,a0,a1,a2,a3)
if(v==null)v=A.e99(d,a0,a1,a2,a3)
if(v==null)v=A.e97(d,a0,a1,o,a2,a3)
if(v==null)v=A.e9a(d,a0,a1,a2,a3)
if(v==null){if(w)w=n.x!=null&&n.w!=null
else w=!0
w=w?e:A.e9b(d,a0,a1,n,a2,a3)}else w=v
return w},
e99(d,e,a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=d.jT
d.jT=null
w=d.nl
d.nl=""
v=$.dJ3()
if(v.b.test(a1)){d.jT=D.e3l
d.bh=d.b8=d.by=""
return new B.I(a0,C.j,B.H(x.a))}v=J.am(a0)
if(v.ga2(a0)&&f==null)return g
u=f!=null
if(u){t=$.dJv()
t=t.b.test(a1)}else t=!1
if(t){d.jT=f
return new B.I(a0,C.j,B.H(x.a))}if(u){s=f.a
w=f.b
v=$.d42()
if(v.b.test(a1)){v=e.aU(C.j,w+" "+a1+" "+s,a2).b
if(J.dh(v)){d.bh=d.b8=d.by=""
u=x.a
t=B.x(a0,u)
C.b.C(t,v)
return new B.I(t,v,B.H(u))}return g}v=$.cUx().q(a1)
r=v==null?g:v.b[1]
if(r==null)r=a1
v=$.d1f()
u=!0
if(!v.b.test("and "+r)){v=$.d43()
if(!v.b.test(r)){v=B.b("^\\W*on the (?:\\d+(?:st|nd|rd|th)|first|second|third|fourth|fifth|tenth|fifteenth|twentieth|last(?: day)?)\\W*$",!1,!1)
v=v.b.test(r)}else v=u}else v=u
if(v){d.jT=new B.d(s+" "+r,w)
return new B.I(a0,C.j,B.H(x.a))}v=$.d48().q(r)
q=v==null?g:v.b[1]
if(q==null)q=C.c.F(r,B.b("^\\W*(?:(?:i|we) )?(?:(?:was|were|went) )?(?:(?:at|to|in) )?(?:the )?",!1,!1),"")
if(e.eW(q)){d.jT=new B.d(s,q)
return new B.I(a0,C.j,B.H(x.a))}return g}u=$.a2y()
t=d.by
if(u.b.test(t)){u=$.d42()
u=!u.b.test(a1)&&e.eW(a1)}else u=!1
if(u){d.jT=new B.d(C.c.F(d.by,B.b("^\\W*(?:and|then)\\W+(?:then\\W+)?",!1,!1),""),a1)
d.bh=d.b8=d.by=""
return new B.I(a0,C.j,B.H(x.a))}p=$.dIv().q(a1)
if(p!=null){v=p.b[1]
v.toString
d.jT=new B.d(v,"")
d.bh=d.b8=d.by=""
return new B.I(a0,C.j,B.H(x.a))}if(w.length!==0&&d.mA.length===v.gt(a0)){u=new A.c_i(a0,d)
o=$.d43().q(a1)
if(o!=null){v=o.b[1]
v.toString
d.jT=new B.d(v,w)
d.bh=d.b8=d.by=""
return new B.I(u.$0(),C.j,B.H(x.a))}t=$.cUx().q(a1)
n=t==null?g:t.b[1]
if(d.nm&&n!=null&&e.eW(n))d.e9=n
t=$.pT()
if(t.b.test(a1))t=d.nm||A.e9e(w,a0,a1)
else t=!1
if(t){t=e.aU(C.j,w+" "+a1,a2).b
if(J.dh(t)){d.bh=d.b8=d.by=""
v=x.a
u=B.x(u.$0(),v)
C.b.C(u,t)
return new B.I(u,t,B.H(v))}}}u=$.d40().q(a1)
m=u==null?g:u.b[1]
u=!1
if(m!=null)if(!C.c.j(m.toLowerCase(),"categor"))if(e.eW(m)){u=$.ax9()
u=!u.b.test(m)&&!v.A(a0,new A.c_j(m))}if(u){d.jT=new B.d("",m)
d.bh=d.b8=d.by=""
return new B.I(a0,C.j,B.H(x.a))}l=B.aB(v.aV(a0,new A.c_k()))
if(l!=null)u=!(l.x!=null&&l.w!=null)
else u=!1
if(u){u=$.dIG().q(a1)
k=u==null?g:u.b[1]
u=$.dIf().q(a1)
j=u==null?g:u.b[1]
i=e.cW("present")
u=!1
if(k!=null)if(e.eW(k))if(!v.A(a0,new A.c_l(k))){v=$.ax9()
v=!v.b.test(k)}else v=u
else v=u
else v=u
if(v)f=new B.d("",k)
else{if(j!=null)if(!(i!=null&&i===l.b)){v=$.dIl()
u=l.c
v=v.b.test(u)}else v=!0
else v=!1
f=v?new B.d("","present for "+j):g}if(f!=null){d.jT=f
d.bh=d.b8=d.by=""
return new B.I(a0,C.j,B.H(x.a))}}h=$.d48().q(a1)
if(h!=null){v=h.b[1]
v.toString
v=e.eW(v)}else v=!1
if(v){v=h.b[1]
v.toString
d.jT=new B.d("",v)
d.bh=d.b8=d.by=""
return new B.I(a0,C.j,B.H(x.a))}return g},
e9e(d,e,f){var w,v,u,t=C.c.bX(d.toLowerCase(),B.b("[^a-z&]+",!1,!1)),s=B.A(t).i("n<1>"),r=B.bq(new B.n(t,new A.c_w(),s),s.i("w.E"))
t=r.po(D.eGy)
if(!t.gaD(t)){t=B.b("[a-z] and [a-z]",!1,!1)
s=C.c.F(d,B.b("^\\W*(?:(?:oh|then|also|so|well)\\W+)+",!1,!1),"")
t=t.b.test(s)||J.dg(e,new A.c_x(r))}else t=!0
if(t)return!1
t=B.b("^\\W*[a-z]",!1,!1)
if(t.b.test(f))return!0
t=A.cX(f).a
w=B.a3(new B.n(t,new A.c_y(),B.A(t).i("n<1>")))
t=B.aB(J.bK(e,new A.c_z()))
v=t==null?null:Math.abs(t.a)
if(v==null)v=0
if(w==null)u=0
else if(w.f){t=w.d
u=t}else{t=w.e
t=(t==null?0:t)*100
u=t}return u!==0&&Math.abs(v-u)*4<=v},
ddi(d){var w=B.b("[^a-z& ,-]",!1,!1)
w=C.c.bX(B.B(d.toLowerCase(),w,""),B.b("\\s*(?:,|\\band\\b)\\s*",!1,!1))
w=new B.aq(w,new A.c_t(),B.A(w).i("aq<1,i>")).mX(0,new A.c_u())
w=B.x(w,w.$ti.i("w.E"))
return w},
ddh(d,e){var w=A.ddi(e)
return w.length>1&&C.b.aJ(w,new A.c_s(d))},
e97(d,e,f,g,h,i){var w,v,u,t,s,r,q=null,p=d.nj
d.nj=""
if(p.length!==0){w=C.c.F(C.c.F(C.c.F(p,B.b("^all (?:three|four)$",!1,!1),"all of them"),B.b("^all\\b(?! of)",!1,!1),"everything"),B.b("\\b(?:but|apart from|besides)\\b",!1,!1),"except")
v=$.d41()
if(v.b.test(h)){d.bh=d.b8=d.by=""
return e.aU(f,"delete "+w,i)}u=C.c.F(h,$.dIt(),"were ")
v=$.dHQ()
if(v.b.test(u)){v=$.d44()
v=!v.b.test(p)}else v=!1
if(v){d.bh=d.b8=d.by=""
v=B.b("^\\W*(?:was|were|are|is)\\b",!1,!1)
return e.aU(f,v.b.test(u)?w+" "+u:w+" were "+u,i)}v=$.a2W()
if(v.b.test(h)&&A.ddh(g,p))d.bB=p+" "+h}if(g.length>1&&A.ddh(g,h)){d.nj=C.c.T(h)
return new B.I(f,C.j,B.H(x.a))}if(g.length<2)t=q
else{v=$.dJb()
s=$.cUx().q(h)
s=s==null?q:s.b[1]
t=v.q(s==null?h:s)}v=t==null
r=!v||g.length<2?q:$.d44().q(h)
if(r!=null){d.nj="the "+B.e(r.b[1])
return q}if(!v){v=$.dJq()
s=t.b[1]
s.toString
v=v.b.test(s)}else v=!0
if(v)return q
v=t.b[1]
v.toString
d.nj=v
return new B.I(f,C.j,B.H(x.a))},
e9c(d,e,f,g,h){var w,v,u,t,s,r,q,p=null,o=$.dIC().q(g)
if(o!=null){w=o.b[2]
d.lt=B.c([w==null?"":w,"","",""],x.s)
w=B.c([],x.R)
for(v=J.a0(f);v.k();)w.push(v.gu().aT())
d.nk=w
return p}u=d.lt
if(u.length===0)return p
d.lt=C.o
t=$.dJ9().q(g)
s=B.b("^\\W*([a-z]+) (?:and |to )?([a-z]+)\\W*$",!1,!1).q(g)
w=t==null
v=!1
if(w)if(s!=null)if(u[0].length!==0){v=s.b
v=e.qW("move 1 to "+B.e(v[1]))!=null&&e.qW("move 1 to "+B.e(v[2]))!=null}if(v){w=u[0]
v=s.b
r=v[1]
r.toString
v=v[2]
v.toString
d.lt=B.c([w,r,v,"fixed"],x.s)
return A.cZa(d,e,f,h)}v=!1
if(w)if(u[2].length===0){v=$.a2W()
v=!v.b.test(g)&&e.qW("move 1 to "+g)!=null}if(v){q=u[1].length===0?1:2
w=B.x(u,x.N)
w[q]=C.c.T(g)
w[3]="fixed"
d.lt=w
if(q===1||u[0].length===0)return new B.I(f,C.j,B.H(x.a))
return A.cZa(d,e,f,h)}if(!w){w=t.b
v=w[3]
w=v!=null&&e.qW("move 1 "+B.e(w[2])+" "+B.e(v))==null}else w=!0
if(w)return p
w=t.b
if(w[4]!=null)q=0
else q=w[2].toLowerCase()==="from"?1:2
v=B.x(u,x.N)
if(v[q].length!==0||v[3].length!==0)v[3]="fixed"
if(v[q].length!==0&&w[1].length===0)return p
r=w[4]
if(r==null){w=w[3]
w.toString}else w=r
v[q]=w
d.lt=v
if(v[3].length===0||v[0].length===0)return p
if(v[1].length===0&&v[2].length===0)return p
return A.cZa(d,e,f,h)},
cZa(d,e,f,g){var w,v,u,t=d.lt,s=B.c([],x.R)
for(w=d.nk,v=w.length,u=0;u<w.length;w.length===v||(0,B.o)(w),++u)s.push(w[u].aT())
w=B.c(["transfer "+t[0]],x.s)
v=t[1]
if(v.length!==0)w.push("from "+v)
v=t[2]
if(v.length!==0)w.push("to "+v)
s=e.aU(s,C.b.a8(w," "),g).b
if(J.dr(s))return null
d.bh=d.b8=d.by=""
w=x.a
v=B.x(J.Fa(f,d.nk.length),w)
C.b.C(v,s)
return new B.I(v,s,B.H(w))},
e9a(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k=d.lS
d.lS=null
w=Date.now()
w=new A.c_n(new B.Z(w,0,!1))
if(k!=null&&k.a<J.aD(f)){v=J.cn(f,k.a)
u=$.d1i().q(C.c.F(g,B.b(" (?:installments?|instalments?|payments)\\W*$",!1,!1),""))
if(u==null)t=0
else{s=u.b[1]
s.toString
t=A.iG(s)}if(t>1&&t<=60){w.$3(v,k.b,t)
d.lS=k
d.bh=d.b8=d.by=""
return new B.I(f,C.j,B.aG([v],x.a))}s=$.cTL()
if(s.b.test(g)){v.bq(k.b)
v.z=null
d.bh=d.b8=d.by=""
return new B.I(f,C.j,B.aG([v],x.a))}}r=$.dJ2().q(g)
if(r==null)t=0
else{s=r.b
q=s[1]
if(q==null){s=s[2]
s.toString}else s=q
t=A.iG(s)}if(t<2||t>60)return null
p=C.c.T(C.c.de(g,r.b.index,r.gbk(),""))
s=B.b("[a-z0-9]",!1,!1)
o=s.b.test(p)?d.MA(e,f,p,h):new B.I(f,C.j,B.H(x.a))
s=o.b
q=J.am(s)
n=o.a
m=q.gaD(s)?J.a36(n,q.gG(s)):J.dYO(n,new A.c_m())
if(m<0)return null
v=J.cn(n,m)
l=Math.abs(v.a)
if(v.z!=null)w.$3(v,l*t,t)
else{w.$3(v,l,t)
d.lS=new B.d(m,l)}d.bh=d.b8=d.by=""
w=B.bq(o.c,x.a)
if(!q.j(s,v))w.D(0,v)
return new B.I(n,s,w)},
e9b(a4,a5,a6,a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=new A.c_q(a7,a4,a6),a3=a4.kn
a4.kn=!1
if(a3){w=$.dIs().q(a8)
w=w==null?a1:w.b[1]
v=A.iG(w==null?"":w)
if(v>1&&v<30)return a2.$1(v)}if(a4.by.length===0&&a7.c.length!==0){w=$.dID().q(a8)
w=w==null?a1:w.b[1]
u=A.iG(w==null?"":w)
if(u>1&&a7===J.hO(a6))return a2.$1(u)
a2=$.dIY()
if(a2.b.test(a8)){a4.kn=!0
return new B.I(a6,C.j,B.H(x.a))}if(a4.mB===0){a2=$.dIe()
a2=a2.b.test(a8)}else a2=!1
if(a2)return new B.I(a6,C.j,B.H(x.a))}t=$.dJg().q(a8)
if(t!=null){a4.bB=B.e(t.b[1])+" percent off"
return a1}s=$.dJh().q(a8)
a2=!1
if((s==null?a1:s.b[3])!=null){w=B.b("['\u2019]",!1,!1)
r=s.b
q=r[3]
q.toString
if(!w.b.test(q)){a2=r[3]
a2.toString
a2=a5.eW(a2)}}if(a2)s=a1
p=a4.mB
a4.mB=0
a2=$.d3S().q(a8)
if(a2==null)o=a1
else{a2=a2.b[1]
o=a2==null?a1:a2.toLowerCase()}if(o!=null&&J.dg(a6,new A.c_o(o))){a4.bB="delete "+o
return a1}n=$.dIx().q(a8)
if(n==null)n=s
m=$.dIZ().q(a8)
a2=n==null
if((a2?a1:n.b[1])!=null)l=n
else if((m==null?a1:m.b[1])!=null)l=m
else{w=p!==0?$.cUy().q(a8):a1
l=w}if(a7.a<0)w=l!=null||!a2||m!=null
else w=!1
if(w){if(l==null){a4.mB=!a2?-1:1
a4.bh=a4.b8=a4.by=""
return new B.I(a6,C.j,B.H(x.a))}if(a2)k=m!=null||p>0
else k=!1
a2=l.b
w=a2[1]
w.toString
w=A.cX(w).a
j=B.a3(new B.n(w,new A.c_p(),B.A(w).i("n<1>")))
i=Math.abs(a7.a)
if(j==null)h=0
else if(a2[2]!=null){w=j.e
w=C.h.a3(i*(w==null?0:w)/100)
h=w}else{if(j.f)w=j.d
else{w=j.e
w=(w==null?0:w)*100}h=w}if(h>0)w=k||h<i
else w=!1
if(w){a7.db=null
a7.db=a7.aT()
a7.bq(k?i+h:i-h)
w=a4.bh=a4.b8=a4.by=""
r=J.a36(a6,a7)
q=k?"plus":"minus"
g=a2[1]
a2=a2[2]
if(a2==null)a2=w
a4.jS=new B.aP(r,i,q+" "+B.e(g)+a2)
return new B.I(a6,C.j,B.aG([a7],x.a))}}u=a7.z
if(u==null)return a1
f=$.dIw().q(a8)
if(f!=null){a2=f.b
w=a2[1]
w.toString
w=A.iG(w)
a2=a2[2]
a2.toString
a2=C.c.a9(a2,"y")?12:1
e=u.c
a7.z=new B.f5(u.a,u.b,e,B.ah(B.K(e),B.U(e)+w*a2,B.aa(e)-1,0,0,0,0),u.e)
a4.bh=a4.b8=a4.by=""
return new B.I(a6,C.j,B.aG([a7],x.a))}a2=$.dIM().q(a8)
a2=a2==null?a1:a2.b[1]
d=B.aY(a2==null?"":a2,a1)
if(d==null)d=0
a2=u.d
if(a2!=null&&!u.e&&u.a===C.ay&&d>0&&d<32){w=Date.now()
e=A.d_T(new B.Z(w,0,!1),d)
a7.z=new B.f5(u.a,u.b,e,a2,!0)
a4.bh=a4.b8=a4.by=""
return new B.I(a6,C.j,B.aG([a7],x.a))}a0=$.dJ1().q(a8)
if(a0!=null)a4.bB="until "+B.e(a0.b[1])
return a1},
Er(d){var w,v,u,t,s,r,q,p,o,n=null,m=y.c,l={},k=!0
if(!$.cZm){w=$.dK0()
if(!w.b.test(d)){w=$.axE()
if(!(!w.b.test(d)&&B.b(m,!1,!1).b7(0,d).gt(0)<2)){k=$.d4c()
k=k.b.test(d)||d.length>140}}}if(k)return n
k=$.dK1().q(d)
v=k==null?n:k.b[0]
if(v!=null&&v.length<d.length){u=A.Er(C.c.a7(d,v.length))
return u==null?n:v+u}k=B.b("\\b(?:black friday|cyber monday)\\b",!1,!1)
k=B.B(d.toLowerCase(),k,"")
w=B.b("\\ba tenner\\b",!1,!1)
k=B.B(k,w,"10")
w=B.b("\\ba fiver\\b",!1,!1)
t=B.B(k,w,"5")
s=$.dK5().q(t)
r=$.dK4().q(t)
k=!1
if(s!=null){w=s.b
q=w[2]
q.toString
if(A.ddB(q)){k=$.axE()
w=w[1]
w.toString
k=k.b.test(w)}}if(k){k=s.b
w=k[1]
w.toString
u=A.Er(w)
if(u!=null)return u+", "+B.e(k[2])}k=!1
if(r!=null){w=r.b
q=w[1]
q.toString
if(A.ddB(q)){k=$.axE()
w=w[2]
w.toString
k=k.b.test(w)}}if(k){k=r.b
w=k[2]
w.toString
u=A.Er(w)
if(u!=null)return B.e(k[1])+", "+u}k=$.dK2()
t=C.c.v(t,k,new A.c8X())
p=$.dJZ().q(t)
if(p!=null){l=p.b
return B.e(l[2])+" "+B.e(l[1])}o=k.q(d)
if(o!=null&&B.b(m,!1,!1).b7(0,d).gt(0)===1){l=o.b
return C.c.de(d,l.index,o.gbk(),B.e(l[2])+" "+B.e(l[3]))}l.a=""
k=" "+B.ao(t,$.dK7(),new A.c8Y(l),n)+" "
u=new A.c7Y(k,k).aJ4()
return u==null?n:u+l.a},
e9L(d,e){var w,v=$.d4c()
if(!v.b.test(e)){v=B.b("\\d",!1,!1)
v=!v.b.test(d)||A.Er(d+" "+e)==null}else v=!0
if(v)return!1
v=$.dJW()
if(v.b.test(e)){v=$.dK6()
return v.b.test(d)}v=$.dK_()
w=!1
if(v.b.test(d))if(A.Er(d)==null)if(A.Er(e)==null){v=$.dJY()
v=!v.b.test(e)&&A.dd(A.cX(e).a).length===0}else v=w
else v=w
else v=w
return v},
ddB(d){var w=$.axE()
if(!w.b.test(d)){w=B.b("^(?:i|my|we|he|she|they|it|that)\\b",!1,!1)
w=!w.b.test(d)&&A.dd(A.cX(d).a).length!==0}else w=!1
return w},
a7y(){var w=x.s,v=x.R
return new A.OI(B.c([],w),B.c([],v),B.c([],v),B.c([],v),B.c([],v),B.c([],v),B.c([],x.t),C.o,B.c([],v),B.c([],v),C.px,B.c([],w),B.c([],v),B.c([],v),C.j,F.pB,C.j,C.o,C.o)},
e13(d){return C.b.aJ(d,new A.aI8())},
cW9(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=$.l8()
if(h.b.test(e))return C.o
w=A.cX(e).a
v=A.dd(w)
h=v.length
if(h<2||h>5)return C.o
for(u=0,t=0;t<v.length;v.length===h||(0,B.o)(v),++t){s=v[t]
for(r=s.a,q=C.b.b_(w,u,r),p=q.length,o=0;o<q.length;q.length===p||(0,B.o)(q),++o){n=q[o]
if(n.a!==D.bV){m=B.b("^(?:and|then|um|uh|er|&)$",!0,!1)
m=!m.b.test(n.c)}else m=!1
if(m)return C.o}u=r+s.b}if(u<w.length)return C.o
h=B.c([],x.s)
for(r=v.length,t=0;t<v.length;v.length===r||(0,B.o)(v),++t){s=v[t]
q=s.a
q=C.b.b_(w,q,q+s.b)
h.push(new B.aq(q,new A.aIj(),B.A(q).i("aq<1,i>")).a8(0," "))}r=B.H(x.T)
for(q=B.bi(h,0,x.N),p=J.a0(q.a),q=q.b,m=new B.bQ(p,q);m.k();){l=m.c
l=l>=0?new B.d(q+l,p.gu()):B.a4(B.aW())
k=d.cW(l.b)
r.D(0,k==null?B.a3(v[l.a].e.a):k)}j=new B.n(v,new A.aIk(),B.A(v).i("n<1>")).gt(0)
i=w.length>C.b.cc(v,0,new A.aIl(),x.H)
if(r.a>1)r=j!==1||v.length>2||i
else r=!1
return r||j>1?h:C.o},
d7O(d){var w=A.cX(d).a,v=A.Gm(A.dd(w),w)
return $.e14.j(0,v==null?null:B.a3(v.e.a))},
e15(d,e,f){var w,v,u,t=null,s=$.dkF().q(e)
if(s!=null){w=s.b[3]
w.toString
w=!d.eW(w)}else w=!0
if(w)return t
w=s.b
v=w[3]
v.toString
if(d.qW(v)!=null)return t
w=w[1]
w.toString
u=B.aB(d.aU(C.j,w,f).b)
if(u!=null)w=u.x!=null&&u.w!=null||u.c.length===0
else w=!0
if(w)return t
if(u.c.toLowerCase()===v.toLowerCase())w=t
else w=v
return w},
OJ(d,e){var w=d.c
return w.length>1&&C.c.j(e.toLowerCase(),w.toLowerCase())},
B6(d,e){var w,v,u=null,t=!1
if(d.a===e.a)if(d.c===e.c)if(d.e===e.e)if(d.w==e.w)if(d.x==e.x)if(d.ax==e.ax)if(d.y==e.y){w=d.z
w=w==null?u:w.gc0()
v=e.z
if(w==(v==null?u:v.gc0())){w=d.z
w=w==null?u:w.d
v=e.z
if(J.q(w,v==null?u:v.d)){w=d.d
v=e.d
if(B.K(w)===B.K(v))if(B.U(w)===B.U(v))if(B.aa(w)===B.aa(v)){t=d.b
w=e.b
if(t!=w)if(!(d.f&&w==null))t=e.f&&t==null
else t=!0
else t=!0}}}}return t},
e16(d,e){var w,v=B.aB(e)
if(v==null||A.cBv(d))return!0
if(v.x!=null&&v.w!=null||v.at||v.y!=null)return!1
if(v.c.length===0)w=v.b==null||v.f
else w=!1
return w},
d7N(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
for(w=e.a,v=J.aX(w),u=v.gH(w),t=0,s=0;u.k();){r=u.gu()
if(r.e)q=r.x!=null&&r.w!=null||r.y!=null
else q=!0
if(q)continue
if(r.at||r.as!=null)continue
q=!1
if(r.b==null){p=r.c
if(p.length!==0){q=$.d1j()
q=!q.b.test(p)&&A.dd(A.cX(r.c).a).length!==0}}if(q){s=0.25
continue}if(r.b==null||r.f)t+=r.c.length===0?3:1}t+=s
if(g.length===0)return t
u=$.dk3().q(g)
u=u==null?null:u.b[1]
o=B.aY(u==null?"":u,null)
n=(g+" "+f).toLowerCase()
for(u=B.bi(w,0,x.a),r=J.a0(u.a),u=u.b,q=new B.bQ(r,u),p=o!=null;q.k();){m=q.c
m=m>=0?new B.d(u+m,r.gu()):B.a4(B.aW())
l=m.a
k=m.b
if(!k.e)continue
if(p){m=$.l8()
m=m.b.test(f)&&Math.abs(k.a)===o*100}else m=!1
if(m)t+=1.5
j=k.c.toLowerCase()
m=!1
if(l>0)if(j.length>1){m=l-1
m=v.h(w,m).e&&v.h(w,m).c.toLowerCase()===j&&v.h(w,m).a!==k.a&&C.c.b7(j,n).gt(0)===1}if(m)t+=3}if(J.dr(e.b)){w=e.c
w=w.ga2(w)&&C.b.A(A.cX(f).a,new A.aI7())}else w=!1
if(w)++t
return A.cBv(g)?t+1:t},
eid(d){var w=A.cX(d)
A.a29(w,new B.Z(Date.now(),0,!1),!1)
if(!C.b.A(w.a,new A.cBF()))return!0
return A.cBv(d)},
cBv(d){var w=B.b("[\\s.,!?]+$",!0,!1),v=C.c.T(B.B(d.toLowerCase(),w,""))
w=B.b("(?<![a-z'])(?:forget|delete|remove|cancel|scratch|of that|both|minus|less|about|around|new|and|um|uh|er|erm|hmm|then|plus|with|from|of|for|at|on|in|to|into|by|also|no|nope|wait|sorry|actually|every|each|until|till|the|a|an|my|some|called|named|i mean|it was|that was|they were|hang on|hold on|oh|or|but|i|was|new category)$",!0,!1)
return w.b.test(v)},
ei8(d){var w=B.b("\\bon (?:the )?\\d{1,2}(?:st|nd|rd|th)\\W*$",!1,!1)
return w.b.test(d)},
eic(d){var w=B.b("\\b(?:from|with|by|via|on|using|out of)\\s+(?:the\\s+|my\\s+|our\\s+)?(paypal|venmo|cash app|zelle|revolut|klarna|monzo|starling|chase|amex|wise|n26|apple cash|piggy bank|wallet|purse|[a-z]{3,} (?:account|card))\\b",!1,!1).q(d)
return w==null?null:w.b[1]},
ei9(d){var w=$.d1d()
return w.b.test(d)},
eib(d){var w=$.pT(),v=!0
if(!w.b.test(d)){w=$.d1k().b
if(!w.test(d))w=w.test("for "+d)
else w=v}else w=v
return w},
eia(d){var w=$.d1a()
if(!w.b.test(d)){w=$.d1b()
w=w.b.test(d)}else w=!0
if(!w){w=B.b("\\b(?:spent|paid|lent|loaned|borrowed|donated|won)\\b.*\\d|\\b(?:the (?:second|other|third|next|first|last) (?:time|one|night|day|round)|twice|again(?: later)?|for me|mine)[\\s,]+(?:it )?(?:was |were )?\\d|[$\xa3\u20ac]\\s*\\d|\\b(?:bucks|quid|fiver|tenner|pounds?|dollars?|euros?)\\b",!1,!1)
w=w.b.test(d)}else w=!0
return w},
bTP:function bTP(){},
bTQ:function bTQ(){},
bTR:function bTR(){},
bU1:function bU1(){},
bUc:function bUc(){},
bUn:function bUn(){},
bUy:function bUy(){},
bUz:function bUz(){},
bUA:function bUA(){},
bUB:function bUB(){},
bUC:function bUC(){},
bTS:function bTS(){},
bTT:function bTT(){},
bTU:function bTU(){},
bTV:function bTV(){},
bTW:function bTW(){},
bTX:function bTX(){},
bTY:function bTY(){},
bTZ:function bTZ(){},
bU_:function bU_(){},
bU0:function bU0(){},
bU2:function bU2(){},
bU3:function bU3(){},
bU4:function bU4(){},
bU5:function bU5(){},
bU6:function bU6(){},
bU7:function bU7(){},
bU8:function bU8(){},
bU9:function bU9(){},
bUa:function bUa(){},
bUb:function bUb(){},
bUd:function bUd(){},
bUe:function bUe(){},
bUf:function bUf(){},
bUg:function bUg(){},
bUh:function bUh(){},
bUi:function bUi(){},
bUj:function bUj(){},
bUk:function bUk(){},
bUl:function bUl(){},
bUm:function bUm(){},
bUo:function bUo(){},
bUp:function bUp(){},
bUq:function bUq(){},
bUr:function bUr(){},
bUs:function bUs(){},
bUt:function bUt(){},
bUu:function bUu(){},
bUv:function bUv(){},
bUw:function bUw(){},
bUx:function bUx(){},
bTN:function bTN(d){this.a=d},
bTO:function bTO(){},
bTJ:function bTJ(){},
bUD:function bUD(d){this.a=d},
bUE:function bUE(){},
bTK:function bTK(){},
bTL:function bTL(){},
bVW:function bVW(){},
bYV:function bYV(d){this.a=d},
bYD:function bYD(d){this.a=d},
bZQ:function bZQ(){},
bZP:function bZP(d){this.a=d},
bZO:function bZO(){},
bYW:function bYW(){},
bYX:function bYX(){},
bYY:function bYY(){},
bYZ:function bYZ(){},
bZ_:function bZ_(){},
bZ0:function bZ0(){},
bZ1:function bZ1(){},
bZc:function bZc(){},
bZn:function bZn(){},
bZy:function bZy(){},
bZJ:function bZJ(){},
bZK:function bZK(){},
bZL:function bZL(){},
bZM:function bZM(){},
bZN:function bZN(){},
bZ2:function bZ2(){},
bZ3:function bZ3(){},
bZ4:function bZ4(){},
bZ5:function bZ5(){},
bZ6:function bZ6(){},
bZ7:function bZ7(){},
bZ8:function bZ8(){},
bZ9:function bZ9(){},
bZa:function bZa(){},
bZb:function bZb(){},
bZd:function bZd(){},
bZe:function bZe(){},
bZf:function bZf(){},
bZg:function bZg(){},
bZh:function bZh(){},
bZi:function bZi(){},
bZj:function bZj(){},
bZk:function bZk(){},
bZl:function bZl(){},
bZm:function bZm(){},
bZo:function bZo(){},
bZp:function bZp(){},
bZq:function bZq(){},
bZr:function bZr(){},
bZs:function bZs(){},
bZt:function bZt(){},
bZu:function bZu(){},
bZv:function bZv(){},
bZw:function bZw(){},
bZx:function bZx(){},
bZz:function bZz(){},
bZA:function bZA(){},
bZB:function bZB(){},
bZC:function bZC(){},
bZD:function bZD(){},
bZE:function bZE(){},
bZF:function bZF(){},
bZG:function bZG(){},
bZH:function bZH(){},
bZI:function bZI(){},
bYU:function bYU(){},
bYT:function bYT(d){this.a=d},
bYE:function bYE(){},
bYS:function bYS(d,e){this.a=d
this.b=e},
bYF:function bYF(){},
bYG:function bYG(d){this.a=d},
bYI:function bYI(){},
bYJ:function bYJ(d){this.a=d},
bYK:function bYK(d){this.a=d},
bYL:function bYL(d){this.a=d},
bYQ:function bYQ(d){this.a=d},
bYR:function bYR(d){this.a=d},
bYM:function bYM(d){this.a=d},
bYN:function bYN(){},
bYO:function bYO(){},
bYP:function bYP(d){this.a=d},
bYH:function bYH(){},
c_v:function c_v(d){this.a=d},
c_E:function c_E(d){this.a=d},
c_F:function c_F(){},
c_G:function c_G(){},
bZV:function bZV(){},
c_g:function c_g(){},
bZY:function bZY(){},
bZZ:function bZZ(d){this.a=d},
c__:function c__(){},
c_8:function c_8(d){this.a=d},
bZW:function bZW(d){this.a=d},
bZX:function bZX(d,e){this.a=d
this.b=e},
c_9:function c_9(d){this.a=d},
c_a:function c_a(){},
c_b:function c_b(d){this.a=d},
c_c:function c_c(){},
c_d:function c_d(){},
c_e:function c_e(d){this.a=d},
c_h:function c_h(){},
c_f:function c_f(d,e){this.a=d
this.b=e},
c_0:function c_0(){},
c_1:function c_1(d){this.a=d},
c_2:function c_2(d){this.a=d},
c_3:function c_3(){},
c_4:function c_4(){},
c_5:function c_5(d){this.a=d},
c_6:function c_6(d){this.a=d},
c_7:function c_7(d){this.a=d},
c_J:function c_J(d){this.a=d},
c_K:function c_K(d){this.a=d},
c_H:function c_H(d){this.a=d},
c_I:function c_I(){},
c_A:function c_A(){},
c_B:function c_B(){},
c_C:function c_C(){},
c_D:function c_D(){},
c_i:function c_i(d,e){this.a=d
this.b=e},
c_j:function c_j(d){this.a=d},
c_k:function c_k(){},
c_l:function c_l(d){this.a=d},
c_w:function c_w(){},
c_x:function c_x(d){this.a=d},
c_y:function c_y(){},
c_z:function c_z(){},
c_t:function c_t(){},
c_u:function c_u(){},
c_s:function c_s(d){this.a=d},
c_r:function c_r(d){this.a=d},
c_n:function c_n(d){this.a=d},
c_m:function c_m(){},
c_q:function c_q(d,e,f){this.a=d
this.b=e
this.c=f},
c_o:function c_o(d){this.a=d},
c_p:function c_p(){},
c7Y:function c7Y(d,e){var _=this
_.a=d
_.b=e
_.f=_.e=_.d=_.c=null
_.x=_.w=_.r=0
_.y=1
_.z=0
_.ay=_.ax=_.at=_.as=_.Q=!1
_.ch=0
_.cx=_.CW=null},
c8X:function c8X(){},
c8Y:function c8Y(d){this.a=d},
c8_:function c8_(d){this.a=d},
c80:function c80(d){this.a=d},
c81:function c81(d){this.a=d},
c8c:function c8c(d){this.a=d},
c8n:function c8n(d){this.a=d},
c8y:function c8y(d){this.a=d},
c8J:function c8J(d){this.a=d},
c8S:function c8S(d){this.a=d},
c8T:function c8T(d){this.a=d},
c8U:function c8U(d){this.a=d},
c8V:function c8V(d){this.a=d},
c82:function c82(){},
c83:function c83(d){this.a=d},
c84:function c84(d){this.a=d},
c85:function c85(d){this.a=d},
c86:function c86(d){this.a=d},
c87:function c87(d){this.a=d},
c88:function c88(d){this.a=d},
c89:function c89(d){this.a=d},
c8a:function c8a(d){this.a=d},
c8b:function c8b(d){this.a=d},
c8d:function c8d(d){this.a=d},
c8e:function c8e(d){this.a=d},
c8f:function c8f(d){this.a=d},
c8g:function c8g(d){this.a=d},
c8h:function c8h(d){this.a=d},
c8i:function c8i(d,e){this.a=d
this.b=e},
c8j:function c8j(){},
c8k:function c8k(d){this.a=d},
c8l:function c8l(d){this.a=d},
c8m:function c8m(d){this.a=d},
c8o:function c8o(d){this.a=d},
c8p:function c8p(){},
c8q:function c8q(){},
c8r:function c8r(){},
c8s:function c8s(d){this.a=d},
c8t:function c8t(){},
c8u:function c8u(d){this.a=d},
c8v:function c8v(d){this.a=d},
c8w:function c8w(d){this.a=d},
c8x:function c8x(d){this.a=d},
c8z:function c8z(d){this.a=d},
c8A:function c8A(d){this.a=d},
c8B:function c8B(d){this.a=d},
c8C:function c8C(d){this.a=d},
c8D:function c8D(d){this.a=d},
c8E:function c8E(d){this.a=d},
c7Z:function c7Z(){},
c8F:function c8F(d){this.a=d},
c8G:function c8G(d){this.a=d},
c8H:function c8H(d){this.a=d},
c8I:function c8I(d){this.a=d},
c8K:function c8K(d){this.a=d},
c8L:function c8L(d){this.a=d},
c8M:function c8M(d){this.a=d},
c8N:function c8N(d){this.a=d},
c8O:function c8O(d){this.a=d},
c8P:function c8P(d){this.a=d},
c8Q:function c8Q(){},
c8R:function c8R(){},
c8W:function c8W(d){this.a=d},
OI:function OI(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){var _=this
_.f1=_.by=""
_.hK=null
_.fD=!1
_.dC=d
_.fi=""
_.hi=!1
_.f0=null
_.da=0
_.d6=_.dl=!1
_.b8=""
_.di=e
_.eg=f
_.bh=""
_.f6=g
_.hM=_.hL=_.en=""
_.jC=h
_.jD=null
_.oo=""
_.ni=i
_.lr=_.jS=_.j2=null
_.im=j
_.ls=!1
_.jT=null
_.nj=""
_.lt=k
_.nk=l
_.lS=null
_.kn=!1
_.nl=""
_.mA=m
_.nm=!1
_.e9=""
_.jE=!1
_.mB=0
_.nn=!1
_.op=""
_.mC=-1
_.mD=n
_.oq=""
_.or=-1
_.os=null
_.mE=!1
_.i0=0
_.iS=""
_.e3=-1
_.bL=!1
_.jF=_.iE=_.dL=""
_.h5=!1
_.P9=_.bB=""
_.BC=!1
_.BD=null
_.a=""
_.b=!1
_.c=null
_.d=""
_.e=null
_.f=""
_.r=o
_.w=null
_.y=_.x=""
_.z=p
_.Q=q
_.as=null
_.at=!1
_.ax=null
_.CW=_.ch=_.ay=!1
_.cx=null
_.cy=r
_.db=!1
_.dx=!0
_.fr=_.dy=!1
_.fx=null
_.fy=s
_.go=t
_.k2=_.k1=_.id=!1
_.k3=""
_.p3=_.p2=_.p1=_.ok=_.k4=!1
_.p4=null
_.R8=!1
_.RG=0
_.x2=_.x1=_.to=_.ry=_.rx=!1
_.xr=""
_.y1=0
_.y2=!1
_.aL=""
_.bd=!1
_.ac=_.I=""
_.ae=0
_.ai=""
_.al=!1
_.aO=0
_.aA=_.ag=_.aq=null
_.b5=!1
_.aN=null
_.cP=_.cY=_.ba=""
_.co=!1
_.cJ=_.b1=_.b9=_.cK=""
_.d7=!1
_.eh=_.dQ=_.eD=_.dz=_.aQ=_.d5=""
_.R=!1
_.N=_.fj=""
_.bQ=_.X=_.ab=!1
_.d1=_.ck=_.br=""
_.hx=null
_.eE=""
_.e4=!1
_.dJ=_.eK=""
_.ea=null
_.hN=""
_.iF=!1
_.es=""
_.eF=null
_.ko=""
_.dm=u
_.i2=v
_.kp=""},
aI8:function aI8(){},
aIj:function aIj(){},
aIk:function aIk(){},
aIl:function aIl(){},
aJ5:function aJ5(){},
aJ6:function aJ6(){},
aJ7:function aJ7(d){this.a=d},
aII:function aII(){},
aIJ:function aIJ(d){this.a=d},
aIL:function aIL(d){this.a=d},
aIM:function aIM(d){this.a=d},
aIK:function aIK(d){this.a=d},
aIN:function aIN(d){this.a=d},
aIm:function aIm(d){this.a=d},
aIn:function aIn(d){this.a=d},
aIo:function aIo(){},
aIp:function aIp(){},
aIq:function aIq(){},
aIP:function aIP(d,e){this.a=d
this.b=e},
aJ1:function aJ1(d,e){this.a=d
this.b=e},
aIQ:function aIQ(){},
aIR:function aIR(){},
aJ2:function aJ2(){},
aJ3:function aJ3(){},
aJ4:function aJ4(){},
aIU:function aIU(d){this.a=d},
aIV:function aIV(d){this.a=d},
aIW:function aIW(){},
aIX:function aIX(d){this.a=d},
aIY:function aIY(){},
aIO:function aIO(d){this.a=d},
aIZ:function aIZ(){},
aJ_:function aJ_(){},
aJ0:function aJ0(d){this.a=d},
aIS:function aIS(d){this.a=d},
aIT:function aIT(d){this.a=d},
aI9:function aI9(d){this.a=d},
aIa:function aIa(d){this.a=d},
aIb:function aIb(d){this.a=d},
aIc:function aIc(){},
aId:function aId(){},
aIe:function aIe(){},
aIf:function aIf(){},
aIg:function aIg(){},
aIh:function aIh(d){this.a=d},
aIi:function aIi(d){this.a=d},
aI7:function aI7(){},
aIs:function aIs(){},
aIt:function aIt(){},
aIu:function aIu(){},
aIA:function aIA(){},
aIB:function aIB(){},
aIC:function aIC(){},
aID:function aID(){},
aIE:function aIE(){},
aIr:function aIr(d){this.a=d},
aIF:function aIF(){},
aIG:function aIG(){},
aIH:function aIH(d){this.a=d},
aIv:function aIv(){},
aIw:function aIw(){},
aIx:function aIx(){},
aIy:function aIy(){},
aIz:function aIz(){},
cBF:function cBF(){},
oT(d,e){return new A.bz(D.ak,d,e,0,null,!1,!1,0,null,!1,null,!1)},
efG(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j={}
j.a=e
w=new A.cy2(j,d)
j.b=!1
v=new A.cy1(j,d,w).$0()
if(v==null)return null
u=j.a
t=u+2
s=d.length
if(t<s&&d[u]==="and"&&d[u+1]==="a"&&d[t]==="half")return new B.ay([u+3-e,v*100+50,null,!0])
t=u+1
r=!1
if(t<s)if(d[u]==="point"){u=d[t]
u=D.ft.aa(u)||D.zb.aa(u)}else u=r
else u=r
if(u){++j.a
u=w.$0()
u.toString
if(u>=10)return new B.ay([j.a-e,v*100+u,null,!0])
t=j.a
if(t<d.length){t=D.ft.h(0,d[t])
t=(t==null?10:t)<10}else t=!1
if(t){t=D.ft.h(0,d[j.a++])
t.toString
q=t}else q=0
return new B.ay([j.a-e,v*100+u*10+q,null,!0])}u=!1
if(j.a+1<d.length){t=B.b("^(?:oh|o|zero)$",!0,!1)
s=d[j.a]
if(t.b.test(s)){u=D.ft.h(0,d[j.a+1])
u=(u==null?10:u)<10}}if(u){u=D.ft.h(0,d[j.a+1])
u.toString
return new B.ay([j.a+2-e,v*100+u,null,!0])}if(v<10&&!j.b){p=e
o=""
for(;;){if(p<d.length){u=D.ft.h(0,d[p])
u=(u==null?10:u)<10}else u=!1
if(!u)break
n=p+1
o+=B.e(D.ft.h(0,d[p]))
p=n}if(o.length>=3)return new B.ay([p-e,0,B.as(o,null),!1])}m=j.a
l=j.b
k=w.$0()
u=!1
if(k!=null)if(k>=10)if(v>0)u=v<100||l
if(u){if(j.a<d.length){u=B.b("^(?:hundred|thousand|grand|percent)$",!0,!1)
t=d[j.a]
u=u.b.test(t)}else u=!1
if(!u){u=v*100+k
t=j.a-e
return l?new B.ay([t,u,null,!0]):new B.ay([t,0,u,!1])}}j.a=m
return new B.ay([m-e,0,v,l])},
cX(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=null,a1={},a2=B.b("[\u2018\u2019\xb4`]",!0,!1)
a2=A.dh8(B.B(a3,a2,"'"))
w=B.b("[\u2018\u2019\xb4`]",!0,!1)
a2=B.B(a2,w,"'")
w=B.b('[\u201c\u201d"\u2013\u2014()]',!0,!1)
a2=B.B(a2,w," ")
w=B.b("\\be\\.on\\b",!1,!1)
v=B.B(a2,w,"eon")
a1.a=v
a2=B.b("\\b(?:(?:at|around|by|about|from|until|til)\\s+)?(?:\\d{1,2}(?:[:.]\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\\s*(?:am\\b|pm\\b|a\\.m\\.?|p\\.m\\.?|o'?clock\\b)(?:\\s+in\\s+the\\s+(?:morning|afternoon|evening))?",!1,!1)
a2=B.B(v,a2," ")
w=B.b("\\b(?:at\\s+)?(?:half|quarter)\\s+(?:past|to)\\s+\\w+\\b",!1,!1)
v=a1.a=B.B(a2,w," ")
u=C.c.F(v,B.b("\\b(?:at|around)\\s+\\d{1,2}:\\d\\d\\b",!1,!1)," ")
if(u!==v){a2=B.b("\\d",!0,!1)
a2=a2.b.test(u)}else a2=!1
if(a2)a1.a=u
$.dXL().aK(0,new A.cBJ(a1))
t=B.c([],x.U)
for(a2=$.dSR().b7(0,a1.a),a2=new B.dL(a2.a,a2.b,a2.c),w=x.s,s=x.d;a2.k();){r=a2.d
q=(r==null?s.a(r):r).b
p=q[0]
p.toString
o=C.c.T(p)
p=q[2]
if(p!=null){p=p
p.toString
n=q[4]
m=n==null?a0:n.toLowerCase()
if(m==="%"){t.push(A.oT("%","percent"))
continue}if(m!=null&&m.length===2){t.push(A.oT(o,o.toLowerCase()))
continue}l=q[1]!=null||q[3]!=null
q=B.b("^\\d{1,3}(?:,\\d{3})+",!0,!1)
k=q.b.test(p)
if(k)j=B.B(p,",","")
else{q=B.b("[,:]",!0,!1)
j=B.B(p,q,".")}i=B.cG(j)
if(m==="k")t.push(new A.bz(D.a0,o,"",C.h.a3(i*1e5),a0,!0,!0,0,a0,!1,a0,!1))
else if(m==="p"||m==="c"||m==="\xa2")t.push(new A.bz(D.a0,o,"",C.h.a3(i),a0,!0,!0,0,a0,!1,a0,!1))
else if(B.ep(j,".",0)||k)t.push(new A.bz(D.a0,o,"",C.h.a3(i*100),a0,!0,!0,0,a0,!1,a0,!1))
else if(j.length>7)t.push(A.oT(o,"long_number"))
else{h=B.as(j,a0)
t.push(new A.bz(D.a0,o,"",h*100,h,l,!1,0,a0,!1,a0,!1))}continue}q=B.b("^[.,;:!?]$",!0,!1)
if(q.b.test(o)){if(o===":")q=","
else q=o===","?",":"."
t.push(new A.bz(D.bV,o,q,0,a0,!1,!1,0,a0,!1,a0,!1))
continue}g=o.toLowerCase()
f=B.c(g.split("-"),w)
if(f.length>1&&C.b.aJ(f,new A.cBK()))for(q=f.length,e=0;e<f.length;f.length===q||(0,B.o)(f),++e){d=f[e]
t.push(A.oT(d,d))}else t.push(A.oT(o,g))}return new A.qa(A.egy(A.egE(t)))},
egE(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=B.c([],x.U)
for(w=x.s,v=0;v<d.length;++v){u=d[v]
if(u.a!==D.ak){e.push(u)
continue}t=u.c
s=t==="fiver"
if(s||t==="tenner"){t=B.aB(e)
if((t==null?f:t.c)==="a")e.pop()
t=s?5:10
e.push(new A.czf(u).$1(t))
continue}s=B.b("^(?:grand|thousand|hundred|k)$",!0,!1)
if(s.b.test(t)){s=B.aB(e)
s=s==null?f:s.a===D.a0
s=s===!0}else s=!1
if(s){r=e.pop()
t=t==="hundred"?100:1000
e.push(new A.bz(D.a0,r.b+" "+u.b,"",r.d*t,f,!0,!0,0,f,!1,f,!1))
continue}q=B.c([],w)
p=v
for(;;){if(!(p<d.length&&d[p].a===D.ak))break
q.push(d[p].c);++p}o=A.efG(q,0)
if(o==null){e.push(u)
continue}s=o.a
n=s[0]
m=s[1]
l=s[2]
k=s[3]
s=v+n
j=s<d.length?d[s].c:""
i=!1
if(n===1)if(t==="one"){t=$.a3_()
if(!t.b.test(j)){t=$.cUD()
t=!t.b.test(j)}else t=i}else t=i
else t=i
if(t){e.push(u)
continue}t=B.c([],w)
for(h=v;h<s;++h)t.push(d[h].b)
g=C.b.a8(t," ")
e.push(l==null?new A.bz(D.a0,g,"",m,f,!0,!0,0,f,!1,f,!1):new A.bz(D.a0,g,"",l*100,l,!1,k,0,f,!1,f,!1))
v+=n-1}return e},
egy(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=B.c([],x.U),a0=new A.cz0(a2),a1=new A.cz9(a2)
for(w=B.A(a2),v=w.c,w=w.i("cj<1>"),u=0;u<a2.length;++u){t=a2[u]
s=t.a
r=s===D.ak
q=!1
if(r){p=$.a3_()
o=t.c
if(p.b.test(o)){p=u-1
if(!a1.$1(p))if(!J.q(a0.$1(p),"a")){p=u+1
if(a1.$1(p)){q=a2[p].e
q=(q==null?0:q)>=10&&o==="buck"}}else q=!0}}if(q){s=B.aB(d)
if((s==null?e:s.c)==="a")d.pop()
t=new A.bz(D.a0,t.b,"",100,1,!0,!0,0,e,!1,e,!1)}else{q=!1
if(r)if(t.c==="couple"){r=$.a3_()
p=u+1
o=a0.$1(p)
r=r.b
if(!r.test(o))if(J.q(a0.$1(p),"of")){q=a0.$1(u+2)
r=r.test(q)}else r=q
else r=!0}else r=q
else r=q
if(r){s=B.aB(d)
if((s==null?e:s.c)==="a")d.pop()
u+=J.q(a0.$1(u+1),"of")?2:1
d.push(new A.bz(D.a0,"couple","",200,2,!0,!0,0,e,!1,e,!1))
continue}else if(s!==D.a0){d.push(t)
continue}else{s=$.a3_()
n=u+1
r=a0.$1(n)
if(s.b.test(r)){s=!1
if(J.cVb(a0.$1(n),"pound"))if(J.q(a0.$1(u+2),"of"))if(!B.ep(t.b,"\xa3",0)){s=u+3
r=new B.cj(a2,s,e,w)
r.eb(a2,s,e,v)
r=r.A(0,new A.cz_())
s=r}if(s){u=n
continue}t=new A.bz(D.a0,t.b,"",t.d,t.e,!0,t.r,0,e,!1,e,!1)
u=n}else{s=$.cUD()
r=a0.$1(n)
if(s.b.test(r)&&t.e!=null){s=t.e
s.toString
d.push(new A.bz(D.a0,t.b,"",s,e,!0,!0,0,e,!1,e,!1))
u=n
continue}}}}s=t.e
if(s!=null){m=u+1
l=m
for(;;){r=B.b("^(?:and|um|uh|er|erm|like)$",!0,!1)
q=a0.$1(l)
if(!r.b.test(q))break;++l}if(a1.$1(l)&&a2[l].e!=null){r=a2[l].e
r.toString
q=$.cUD()
n=l+1
p=a0.$1(n)
k=q.b.test(p)
q=B.b("^\\d\\d$",!0,!1)
p=a2[l]
j=q.b.test(p.b)||r>=10
i=A.eed(a2,u)
q=B.b("^(?:for|at|on|from|to|in|of|and|into)$",!0,!1)
p=a0.$1(n)
h=q.b.test(p)
g=l===m||!J.q(a0.$1(m),"and")
q=r<100
f=!1
if(q)if(j){if(!J.q(a0.$1(u-1),"not")){p=!1
if(t.a===D.a0){o=B.b("^[a-z]",!0,!1)
if(o.b.test(t.b)){p=B.b("^\\d",!0,!1)
o=a2[l]
p=p.b.test(o.b)}}if(!p)if(g)if(!a2[l].f){p=$.a3_()
o=a0.$1(n)
if(!p.b.test(o)){p=B.b("^(?:am|pm|more|less|percent|minutes?|hours?|days?|weeks?|miles?|people|years?|months?)$",!0,!1)
o=a0.$1(n)
if(!p.b.test(o))if(s<1000)if(!h||!i||t.f){p=!1
if(i)if(!A.efU(a2,n))if(n<a2.length){o=a2[n]
if(o.a===D.ak){p=$.j2().j(0,o.c)
p=!p&&!t.f}}p=!p}else p=f
else p=f
else p=f}else p=f}else p=f
else p=f
else p=f}else p=f
f=p}if(k&&q||f){d.push(new A.bz(D.a0,t.b+" "+a2[l].b,"",s*100+r,e,!0,!0,0,e,!1,e,!1))
u=k?n:l
continue}}}d.push(t)}return d},
efU(d,e){var w=d.length,v=e
for(;;){if(!(v<w&&d[v].a!==D.bV))break
if(d[v].a===D.a0)return!0;++v}return!1},
eed(d,e){var w,v,u
for(w=e-1;w>=0;--w){v=d[w]
u=v.a
if(u===D.a0||u===D.bV)return!1
if(u===D.ak){v=$.j2().j(0,v.c)
v=!v}else v=!1
if(v)return!0}return!1},
tb:function tb(d,e){this.a=d
this.b=e},
bz:function bz(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
_.Q=o},
qa:function qa(d){this.a=d},
aFF:function aFF(){},
aFD:function aFD(d){this.a=d},
aFE:function aFE(){},
cy2:function cy2(d,e){this.a=d
this.b=e},
cy1:function cy1(d,e,f){this.a=d
this.b=e
this.c=f},
cBJ:function cBJ(d){this.a=d},
cBK:function cBK(){},
czf:function czf(d){this.a=d},
cz0:function cz0(d){this.a=d},
cz9:function cz9(d){this.a=d},
cz_:function cz_(){},
oU:function oU(d,e,f){this.a=d
this.b=e
this.c=f},
cBH:function cBH(){},
cBI:function cBI(d){this.a=d},
cBG:function cBG(d){this.a=d},
cBz:function cBz(){},
elA(d){return $.dh7=d},
eie(d){return d instanceof A.OI&&d.by.length!==0}},D,E,F,G,I,H,K
J=c[1]
B=c[0]
C=c[2]
A=a.updateHolder(c[14],A)
D=c[34]
E=c[19]
F=c[33]
G=c[36]
I=c[32]
H=c[23]
K=c[35]
A.qc.prototype={}
A.E0.prototype={}
A.aGJ.prototype={
gEs(){var w,v,u,t,s,r,q,p=this,o=p.b
if(o===$){w=x.N
w=B.D(w,w)
for(v=p.a,u=v.length,t=0;t<v.length;v.length===u||(0,B.o)(v),++t){s=v[t]
r=s.b
r=B.B(r.toLowerCase(),"&","and")
q=B.b("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1)
r=C.c.bX(C.c.T(B.B(r,q," ")),B.b("\\s+",!0,!1))
w.m(0,s.a,new B.aq(r,A.dh9(),B.A(r).i("aq<1,i>")).a8(0," "))}p.b!==$&&B.aC()
p.b=w
o=w}return o},
guo(){var w=this.a
return new B.n(w,new A.aGK(),B.A(w).i("n<1>"))},
nx(d){var w,v,u,t,s,r,q,p=this,o=A.xA(d),n=o.length
if(n===0)return null
for(w=p.a,v=w.length,u=0;u<w.length;w.length===v||(0,B.o)(w),++u){t=w[u]
if(p.gEs().h(0,t.a)===o)return t}if(n>=4)for(n=p.guo(),w=J.a0(n.a),n=new B.cl(w,n.b),v=x.s;n.k();){s=w.gu()
r=B.c(p.gEs().h(0,s.a).split(" "),v)
if(r.length>1&&C.b.j(r,o)&&!$.j2().j(0,o))return s}for(n=$.Al(),n=new B.cB(n,B.G(n).i("cB<1,2>")).gH(0);n.k();){q=n.d
if(q.b.b.A(0,new A.aGW(o))){t=p.vM(q.a)
if(t!=null)return t}}return null},
vM(d){var w,v,u,t,s,r=this,q=$.Al().h(0,d)
q.toString
for(w=r.guo(),v=J.a0(w.a),w=new B.cl(v,w.b),u=q.b;w.k();){t=v.gu()
s=r.gEs().h(0,t.a)
s.toString
if(u.A(0,new A.aGX(s)))return t}for(w=r.guo(),v=J.a0(w.a),w=new B.cl(v,w.b);w.k();){t=v.gu()
if(u.A(0,new A.aGY(" "+B.e(r.gEs().h(0,t.a))+" ")))return t}for(w=r.guo(),v=J.a0(w.a),w=new B.cl(v,w.b),q=q.c;w.k();){u=v.gu()
if(q.j(0,u.c))return u}return null},
Ha(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=" "+A.cW3(d)+" "
for(w=this.a,v=w.length,u=null,t=0,s=0;s<w.length;w.length===v||(0,B.o)(w),++s){r=w[s]
for(q=r.w,p=q.length,o=0;o<q.length;q.length===p||(0,B.o)(q),++o){n=q[o]
m=n.length
if(m>t){l=B.B(n.toLowerCase(),"&","and")
k=B.b("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1)
l=C.c.T(B.B(l,k," "))
l=B.ep(j," "+l+" ",0)}else l=!1
if(l){t=m
u=r}}}return u},
a18(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3="[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",a4=a1.guo(),a5=B.a3(new B.n(a4,new A.aGN(a1,a6),a4.$ti.i("n<w.E>")))
if(a5!=null)return new B.d(a5,a2)
for(a4=a6.e.a,w=a4.length,v=a6.c,u=0;t=a4.length,u<t;a4.length===w||(0,B.o)(a4),++u){s=a4[u]
r=a1.vM(s)
t=r!=null
if(t&&s==="pets"){q=$.cUG().h(0,s)
q.toString
p=new A.aGO(a6)
o=new B.n(q,p,B.A(q).i("n<1>"))
for(q=C.b.gH(q),p=new B.cl(q,p);p.k();){n=q.gu()
for(m=a1.guo(),l=J.a0(m.a),m=new B.cl(l,m.b),n=n.b;m.k();){k=l.gu()
j=k.b
j=B.B(j.toLowerCase(),"&","and")
i=B.b(a3,!0,!1)
j=C.c.T(B.B(j,i," "))
if(n.b.test(j))return new B.d(k,a2)}}q=$.cUG().h(0,s)
q.toString
if(C.b.A(q,new A.aGP(r))&&!o.ga2(0)){h=o.gH(0)
if(!h.k())B.a4(B.aW())
return new B.d(r,h.gu().a)}}if(t)return new B.d(r,s==="fuel"&&C.b.gE(a4)!=="fuel"?"Car":a2)
g=$.cUG().h(0,s)
if(g==null)continue
for(t=g.length,f=a2,e=0;e<g.length;g.length===t||(0,B.o)(g),++e){d=g[e]
for(q=a1.guo(),p=J.a0(q.a),q=new B.cl(p,q.b),n=d.c.b,m=d.b;q.k();){l=p.gu()
k=l.b
k=B.B(k.toLowerCase(),"&","and")
j=B.b(a3,!0,!1)
k=C.c.T(B.B(k,j," "))
if(!m.b.test(k))continue
if(n.test(v))return new B.d(l,a2)
if(f==null)f=new B.d(l,d)}}if(f!=null){a0=B.a3(new B.n(g,new A.aGQ(a6),B.A(g).i("n<1>")))
a4=f.a
w=a0==null?a2:a0.a
return new B.d(a4,w==null?$.Al().h(0,s).a:w)}}if(t===0||!F.a1g.j(0,C.b.gE(a4)))for(a4=a1.guo(),w=J.a0(a4.a),a4=new B.cl(w,a4.b);a4.k();){v=w.gu()
t=B.b("^(?:online )?shopping$|^purchases?$|^einkaufen$",!0,!1)
q=v.b
q=B.B(q.toLowerCase(),"&","and")
p=B.b(a3,!0,!1)
q=C.c.T(B.B(q,p," "))
if(t.b.test(q))return new B.d(v,a2)}return F.qI}}
A.aGZ.prototype={
Qe(d,e){var w,v,u,t,s,r,q,p,o=B.H(x.N)
for(w=this.b,v=w.length,u=0;u<w.length;w.length===v||(0,B.o)(w),++u)o.D(0,w[u].b)
for(v=J.a0(e),t=B.A(w),s=t.i("n<1>"),t=t.i("el<1,i>");v.k();){r=v.gu()
if(r.at||r.a===0)continue
if(C.b.A(d,new A.aH3(r)))continue
if(this.aDu(Math.abs(r.a)))continue
q=o.a===1?o.gU(0):B.a3(new B.el(new B.n(w,new A.aH4(r),s),new A.aH5(),t))
if(q!=null){p=E.wU(q)
r.ch=p.a
if(!p.b)r.f=!0}}},
aDu(d){var w=!1
if(C.e.S(d,100)===0)if(!C.b.A(this.b,new A.aH0(d))){w=B.b("(?<!\\d)"+C.e.a5(d,100)+"\\.00(?!\\s*(?:dollars|\\d))",!0,!1)
w=w.b.test(this.a)}return w}}
A.aqP.prototype={
gr6(){var w,v,u=this,t=u.e
if(t===$){w=u.d
v=B.ah(B.K(w),B.U(w),B.aa(w),0,0,0,0)
u.e!==$&&B.aC()
u.e=v
t=v}return t},
gjz(){var w=B.x(this.b,x.a)
C.b.C(w,this.f)
return w},
aZW(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=new A.c6r(j),h=new A.c6p(j),g=new A.c6s(),f=new A.c6k(j,new A.c6l(j)),e=j.c,d=$.dJR().q(e)
if(d==null)d=$.dJO().q(e)
if(d!=null){e=d.b
w=e[1]
w.toString
v=i.$1(w)
w=v.b
u=B.aB(w)
if(u==null)return v
t=B.c([],x.R)
e=e[2]
e.toString
f.$3(u,e,t)
e=x.a
s=B.x(v.a,e)
C.b.C(s,t)
e=B.x(w,e)
C.b.C(e,t)
return new B.I(s,e,v.c)}d=$.dJC().q(e)
r=B.aB(J.bK(j.b,new A.c6i()))
if(d!=null&&r!=null){e=d.b[1]
e.toString
w=j.f
f.$3(r,e,w)
return new B.I(j.gjz(),w,B.H(x.a))}q=new A.c6n()
d=$.dJK().q(e)
w=!1
if(d!=null){s=d.b
p=s[2]
p.toString
if(q.$1(p)){w=s[3]
w.toString
w=q.$1(w)}}if(w){e=B.b("\\b(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\b",!1,!1)
w=d.b
s=w[1]
s.toString
s=e.q(s)
o=s==null?null:s.b[0]
if(o==null)o=""
return i.$1(C.c.T(o+" "+B.e(w[2])+" "+B.e(w[4])+", "+o+" "+B.e(w[3])+" "+B.e(w[5])))}d=$.dJM().q(e)
if(d!=null){w=d.b
s=w[1]
s.toString
s=h.$1(s)
w=w[2]
w.toString
w=s>h.$1(w)}else w=!1
if(w){e=d.b
w=e[3]
s=e[2]
p=e[4]
n=e[1]
n.toString
n=h.$1(n)
e=e[2]
e.toString
return i.$1(B.e(w)+" "+B.e(s)+", "+B.e(p)+" "+B.e(g.$1(n-h.$1(e))))}d=$.dJF().q(e)
if(d!=null){w=d.b
s=w[2]
s.toString
s=h.$1(s)
w=w[4]
w.toString
w=s>h.$1(w)}else w=!1
if(w){e=d.b
w=e[1]
s=e[2]
s.toString
s=h.$1(s)
p=e[4]
p.toString
return i.$1(B.e(w)+" "+B.e(g.$1(s-h.$1(p)))+", "+B.e(e[3])+" "+B.e(e[4]))}d=$.dJH().q(e)
if(d!=null){w=d.b
s=w[1]
s.toString
s=h.$1(s)
w=w[3]
w.toString
w=s>h.$1(w)}else w=!1
if(w){e=d.b
v=i.$1(B.e(e[2])+" "+B.e(e[1]))
m=A.zF(j.a,v.a,B.e(e[3])+" "+B.e(e[4]),j.d).iY()
e=B.x(v.b,x.a)
C.b.C(e,m.b)
return new B.I(m.a,e,v.c)}d=$.dJL().q(e)
if(d!=null){e=d.b[3]
e.toString
return i.$1(e)}d=$.dJE().q(e)
if(d!=null){e=d.b[1]
e.toString
v=i.$1(e)
l=j.a.gj5().vM("gifts")
e=v.b
w=J.am(e)
if(w.gt(e)>1&&l!=null)for(e=w.gH(e),w=l.a;e.k();){s=e.gu()
if(!(s.x!=null&&s.w!=null)&&s.y==null){s.b=w
s.y=null
s.f=s.Q=!1
s.as=null}}return v}d=B.b("^(.*\\d.*\\d)[\\s,.]+(?:no|sorry|wait)[\\s,]+(.*\\d.*\\d.*)$",!1,!1).q(e)
if(d!=null){e=new A.c6o(j)
w=d.b
s=w[1]
s.toString
k=e.$1(s)
s=w[2]
s.toString
m=e.$1(s)
e=J.am(k)
if(e.gt(k)>1&&J.aD(m)>=e.gt(k)&&B.bi(k,0,x.N).aJ(0,new A.c6j(m))){e=w[2]
e.toString
return i.$1(e)}}return null},
b7G(){var w,v,u,t,s,r,q,p,o,n=this,m=n.aZW()
if(m!=null)return m
w=n.c
v=$.dJP().q(w)
if(v!=null){w=n.a
u=v.b
t=u[1]
t.toString
s=n.d
r=A.zF(w,n.b,t,s).iY()
q=A.zF(w,r.a,"make it "+B.e(u[2]),s).iY()
s=r.b
u=x.a
w=B.x(s,u)
C.b.C(w,q.b)
u=B.bq(r.c,u)
u.C(0,q.c)
return new B.I(q.a,w,u.dq(J.dZ_(s)))}p=$.dJI().q(w)
if(p==null)return null
w=new A.c7d(n)
u=p.b
t=u[2]
t.toString
t=w.$1(t)
s=u[4]
s.toString
o=t-w.$1(s)
if(o<=0)return null
return A.zF(n.a,n.b,B.e(u[1])+C.h.ar(o/100,2)+", "+B.e(u[3])+" "+B.e(u[4]),n.d).iY()},
b6Q(){var w,v,u,t,s=this,r=B.b("\\b(?:of (?:that|which|it)|from that)\\b",!0,!1),q=B.x(s.gjz(),x.a),p=q.length,o=s.c,n=r.b,m=s.f,l=B.A(m).i("n<1>"),k=0
for(;k<q.length;q.length===p||(0,B.o)(q),++k){w=q[k]
v=!0
if(w.e){u=w.db
if(u!=null)if(u.a!==w.a){v=w.dx
if(v==null)v=""
v=!n.test(v)}}if(v)continue
t=B.aB(new B.n(m,new A.c72(w),l))
if(t==null||t.a!==w.a)continue
if(n.test(o.toLowerCase()))v=m.length<2
else{v=B.b("^\\W*and\\b",!0,!1)
v=!v.b.test(o)}if(v)continue
if(!C.b.W(m,w)){w.e=!1
s.r.D(0,w)}return}},
b7y(){var w,v,u,t,s,r,q,p,o=this,n=o.c,m=$.dJQ().q(n)
if(m==null)return null
w=m.b
v=C.c.P(n,0,w.index)
w=w[1]
w.toString
w=A.cX(w).a
u=B.a3(new B.n(w,new A.c73(),B.A(w).i("n<1>")))
if(u!=null){n=B.b("\\d.*\\d",!0,!1)
n=!n.b.test(v)}else n=!0
if(n)return null
t=o.fe(u,D.cm)
s=new A.c77()
n=o.a
w=B.c([],x.R)
for(r=o.b,q=J.a0(r);q.k();)w.push(q.gu().aT())
q=o.d
p=A.zF(n,w,v,q).iY()
w=p.b
if(J.aD(w)>=2)w=!J.q(s.$1(w),t)&&!J.q(s.$1(p.a),t)
else w=!0
if(w)return null
return A.zF(n,r,v,q).iY()},
aQ3(){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.c,i=$.dJN().q(j)
if(i==null||!C.c.j(C.c.P(j,0,i.b.index),B.b("[a-zA-Z]",!0,!1)))return null
w=C.c.v(C.c.v(C.c.F(C.c.a7(j,i.gbk()),B.b("^or .*i think(?: it was)? (?=\\S*\\d\\W*$)",!1,!1),"or "),B.b("\\b(them|those|the) two\\b",!1,!1),new A.c57()),B.b("^both ([a-z ]+?) and (yesterday|today|paypal|cash|card)\\W*$",!1,!1),new A.c58())
v=B.b("^(?:forget|scratch|delete|cancel) (?:that|it)\\b[\\s,.]*(?=[a-z].*\\d)",!1,!1).q(w)
j=B.c([C.c.P(j,0,i.b.index)],x.s)
u=v==null
if(!u){t=v.b[0]
t.toString
j.push(t)}u=u?null:v.gbk()
j.push(C.c.a7(w,u==null?0:u))
s=k.b
u=x.R
r=B.c([],u)
t=x.a
q=B.H(t)
for(p=j.length,o=k.a,n=k.d,m=0;m<j.length;j.length===p||(0,B.o)(j),++m){l=new A.aqP(o,s,j[m],n,B.c([],u),B.H(t)).iY()
s=l.a
C.b.C(r,l.b)
q.C(0,l.c)}return new B.I(s,r,q.dq(B.ef(r,t)))},
iY(){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.b7G(),j=k==null?l.b7y():k
if(j==null)j=l.aQ3()
if(j!=null)return j
k=l.c
w=C.c.F(k,B.b("(?<=\\d.*\\b(?:month|monthly|year|yearly|week|weekly)\\b.*)[\\s,]+(?:and\\s+)?(?:from|starting|as of)\\s+(?:january|february|march|april|may|june|july|august|september|october|november|december)\\s+[$\xa3\u20ac]?(?:3[2-9]|[4-9]\\d|\\d{3}|\\d+[.,]\\d\\d)\\W*$",!1,!1),"")
v=B.b("[\\s,.]*\\b(?:(?:and\\s+)?(?:with|add|make)\\s+(?:a\\s+|the\\s+)?)?(?:note|memo)(?:\\s*:|\\s+(?:that\\s+says|saying|down))?\\s+(?!pad|book)(.+)$",!1,!1).q(w)
if(v!=null)if(!J.dg(l.b,new A.c7g())){u=B.b("\\d|\\b(?:note|memo)\\s*:",!0,!1)
u=u.b.test(w)}else u=!0
else u=!1
if(u){u=v.b
t=u[1]
t.toString
t=C.c.T(t)
s=B.b("[.,;!?\\s]+$",!0,!1)
l.w=A.le(B.B(t,s,""))
w=C.c.P(w,0,u.index)}r=A.cX(C.c.v(C.c.F(B.ao(w,B.b("(\\d (?:in )?(?:cash|paypal)) (?=(?!(?:from|to|into|onto|for|and|at|in|on|out|back|account|payment|then|machine)\\b)[a-z][^\\d,]* [$\xa3\u20ac]?\\d)",!1,!1),new A.c7h(),null),B.b("(?<=\\d[\\s,.]+)(?:fifty[ -]fifty|50[ /-]50)(?=\\s+with\\b|\\W*$)",!1,!1),", split in half"),B.b("^(.*?)\\b(?:every month|monthly)\\b(.*\\d.*?)[\\s,]+on the (\\d{1,2}(?:st|nd|rd|th))\\W*$",!1,!1),new A.c7i()))
if(A.e8n(l,r))return new B.I(l.gjz(),l.f,l.r)
A.e8q(l,r)
l.aSq(r)
if(!l.aDQ(r))l.a8E(r.a)
if(l.w!=null){u=l.f
q=B.aB(u)
if(q==null)q=B.aB(J.bK(l.b,new A.c7j()))
if(q!=null){if(!C.b.j(u,q))l.r.D(0,q)
u=l.w
u.toString
q.c=u}}for(u=l.b,t=J.aX(u),s=t.gH(u),p=l.f,o=l.r;s.k();){n=s.gu()
if(n.e&&n.at&&n.y!=null&&C.b.A(p,new A.c7k(n))){n.e=!1
o.D(0,n)}}for(s=p.length,m=0;n=p.length,m<n;p.length===s||(0,B.o)(p),++m){q=p[m]
q.k1=k
q.Pn()}if(n!==0){l.b6Q()
for(k=t.gH(u);k.k();)k.gu().dy=!1}return new B.I(l.gjz(),p,o)},
aDQ(d){var w,v,u,t,s,r,q,p,o,n,m=J.bK(this.b,new A.c3Z()),l=B.x(m,m.$ti.i("w.E"))
m=d.a
w=B.A(m).i("n<1>")
v=B.x(new B.n(m,new A.c4_(),w),w.i("w.E"))
m=l.length
w=!0
if(m>=2)if(v.length===m){m=B.b("^(?:!!? )?(?:(?:no|they|they're|are|were|it's) )*(?:both|all)\\b.*(?:\\bwrong\\b|\\bshould\\b|\\bincorrect\\b|\\bnot right\\b|!!)",!0,!1)
w=d.gc0()
m=!m.b.test(w)}else m=w
else m=w
if(m)return!1
for(m=this.r,w=x.U,u=0;u<l.length;++u){t=l[u]
s=t.aT()
s.db=null
t.db=s
s=v[u]
r=B.c([],w)
for(q=t.c.toLowerCase().split(" "),p=q.length,o=0;o<p;++o){n=q[o]
if(n.length!==0)r.push(A.oT(n,n))}s=Math.abs(this.fe(s,r))
t.a=t.a<0?-s:s
m.D(0,t)}return!0},
aSq(d){var w,v,u,t,s,r,q,p=this
d.bU(B.b("(?<![^ ])(?:(?:in |for |about |after )?\\$?\\d+ (?:minutes?|mins?|hours?|hrs?|miles?|km|kilometers?|kilometres?|kg|kilos?|grams?|g|lbs?|oz|ounces?|gallons?|liters?|litres?|ml|nights?|degrees?|inch(?:es)?|feet|gb|tb|calories|steps|points|stops)(?: of)?)(?![^ ])",!0,!1),new A.c5h())
d.bU(B.b("(?<![^ ])(?:(?:somewhere |something )?between (\\$?\\d+) and (\\$?\\d+)(?:(?: ,)?(?: so| well)? (?:let's say|say|call it|let's go with|put) (\\$?\\d+))?)(?![^ ])",!0,!1),new A.c5i())
d.bU(B.b("(?<![^ ])(?:\\$?\\d+ percent(?: (?:off|discount|tip))?)(?![^ ])",!0,!1),new A.c5j())
d.bU(B.b("(?<![^ ])(?:(?:me and |us |all )?(?:for |of |with )?\\d{1,2} (?:people|persons|adults|friends|guys|of us|of them|co-?workers|colleagues|kids(?= .*\\d)|children(?= .*\\d)))(?![^ ])",!0,!1),new A.c5l(d))
A.a29(d,p.d,!1)
for(w=d.a.length-2,v=x.F;w>0;--w){u=d.a
t=!1
if(u[w].x!=null)if(u[w-1].a===D.a0){s=u[w+1]
if(s.a===D.ak){t=$.j2().j(0,s.c)
t=!t}}if(t){t=w+1
s=B.A(u)
r=s.c
s=s.i("cj<1>")
q=new B.cj(u,0,t,s)
q.eb(u,0,t,r)
q=B.x(q,v)
q.push(D.Fo)
s=new B.cj(u,t,null,s)
s.eb(u,t,null,r)
C.b.C(q,s)
d.a=q}}d.bU(B.b("(?<![^ ])(?:in (?:the next )?(?:\\d{1,2}|a|a few) (?:days?|weeks?|months?|years?))(?![^ ])",!0,!1),new A.c5m())
if(A.dd(d.a).length===0)d.bU(B.b("(?<![^ ])(?:(?:at|by|around|until|till) (\\d{1,2})(?=$| [,.]| and| tomorrow| \\^))(?![^ ])",!0,!1),new A.c5n())
d.bU(B.b("(?<![^ ])(?:(?:line|number|gate|platform|iphone|ipad|ps|playstation|galaxy|pixel|room|route|bus|terminal|flight|episode|season|part|volume|chapter|version|windows|table|highway|interstate|exit|aisle|pump|section|zone|size|level|year|grade|unit|apartment|fifa|formula|bay|kiosk number|register|lane|spot|page|chapter) (\\d{1,4}))(?![^ ])",!0,!1),new A.c5o(d))
p.aYP(d)
p.aTw(d)
p.a.Hj(d)
p.aTQ(d)
p.aKn(d)},
aTQ(d){var w,v,u,t=B.H(x.N)
for(w=J.a0(this.b);w.k();){v=w.gu()
if(v.e)t.C(0,A.LI(v))}for(w=A.uU(d.a),v=w.length,u=0;u<w.length;w.length===v||(0,B.o)(w),++u)t.D(0,w[u].c)
d.bU(B.b("(?<![^ ])(?:(?:, )?(?:it was |that was )?(?:not|wasn't) (?:at |the |from |for )*([a-z][^ ]*)(?: (?:,|but|it was|that was))*)(?![^ ])",!0,!1),new A.c5P(this,t,d))},
aYP(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h
d.bU(B.b("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){0,4}?)(?:(?:at|for|,) )?(\\$?\\d+) (?:each|apiece|a piece|a pop|per (?:person|piece|ticket|item|head)|a head))(?![^ ])",!0,!1),new A.c6d(this))
d.bU(B.b("(?<![^ ])(?:(\\$?\\d+) (?:each|apiece)(?: for)?)(?![^ ])",!0,!1),new A.c6e())
d.bU(B.b("(?<![^ ])(?:(\\d{1,2}) x (\\$?\\d+)|(\\d{1,2}) times (\\$?\\d+))(?![^ ])",!0,!1),new A.c6f(this))
w=d.a
v=B.H(x.S)
for(u=w.length-2;u>=0;--u){t=w[u]
s=!0
if(t.a===D.a0)if(!t.f){s=t.e
s=(s==null?99:s)>30}if(s)continue
r=u+1
q=w[r]
s=!1
if(u>0)if(w[u-1].c==="for"){p=t.e
p.toString
if(p>1)if(p<13)if(q.a!==D.a0){if(q.c===","){s=u+2
s=s<w.length&&w[s].a===D.a0}}else s=!0}if(s){o=q.a===D.a0?u+2:u+3
if(o<w.length){s=w[o]
s=s.a!==D.ak||s.c==="and"}else s=!0
if(s)v.D(0,u)
continue}if(q.a!==D.ak)continue
s=q.c
p=!1
if(s==="for"){n=u+2
if(n<w.length)if(w[n].a===D.a0){p=t.e
p=(p==null?0:p)<13}}if(p){v.D(0,u)
continue}p=$.j2().j(0,s)
if(!p){p=B.b("^(?:groceries|clothes|dollars?)$",!0,!1)
s=p.b.test(s)}else s=!0
if(s)continue
m=r
for(;;){if(m<w.length)s=(w[m].a!==D.a0||v.j(0,m))&&w[m].a!==D.bV
else s=!1
if(!s)break;++m}s=w.length
if(m>=s||w[m].a!==D.a0||m-u>10)continue
p=m+1
l=p<s?w[p]:null
k=C.b.A(C.b.b_(w,r,Math.min(m,u+4)),new A.c6g())||C.b.A(A.dd(C.b.b_(w,r,m)),new A.c6h())
s=B.b("^(?:for|at|were|was|came|cost|to|is|of)$",!0,!1)
p=w[m-1]
j=s.b.test(p.c)
i=!0
if(l!=null)if(l.a===D.ak){s=$.j2()
p=l.c
s=s.j(0,p)
if(s){s=B.b("^(?:for|on|at|and)$",!0,!1)
s=!s.b.test(p)}else s=!1
s=s||p==="and"||p==="at"||p==="on"
i=s}h=A.e9E(w,u)
s=!1
if(k){p=!j
if(!p||i)s=!(h&&p)}if(s)v.D(0,u)}if(v.a===0)return
s=B.c([],x.U)
for(u=0;u<w.length;++u)if(!v.j(0,u))s.push(w[u])
d.a=s},
aTw(d){var w,v,u=B.aB(J.bK(this.b,new A.c5A()))
if(u!=null&&u.at&&u.y!=null)d.bU(B.b("(?<![^ ])(?:^(?:and |also |then )+(?:a |another |one |another one |maybe )*(?:called |named |for |category (?:called |named )?)?([a-z][^ ]+(?: (?:and |& )?[a-z][^ ]+)?)$)(?![^ ])",!0,!1),new A.c5B())
if(!C.c.j(d.gc0(),"categor"))return
d.bU(B.b("(?<![^ ])(?:(?:in |into |under )?(?:the |that )?same category(?: too| as well)?)(?![^ ])",!0,!1),new A.c5C())
w=new A.c5J()
v=new A.c5y(d,new A.c5w(),w)
v.$2(B.b("(?<![^ ])(?:((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) (?:as|is) (?:a |its |my )?(?:new |own |separate )?category)(?![^ ])",!0,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? |in |into |under |to |with |as |put (?:it|that|this|them) (?:in|into|under) )*(?:a |an |the |its |it's |their |some |one |another )*(?:brand )?(?:new|separate|own|extra|additional) categor(?:y|ies)(?: please)?(?: for (?:it|that|this))?(?: (?:called|named|name it|call it|titled|labeled|labelled|for|which is called|that's called|and call it|and name it|is|,|:|should be called|with the name))*(?: ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))?)(?![^ ])",!0,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:put|file|move) (?:it|that|this|them) )?(?:in|into|under|to) (?:a |an |the )?category (?:called|named) ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))(?![^ ])",!0,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? (?:a |an |the |another )?categor(?:y|ies)(?: (?:called|named|name it|call it|titled|labeled|labelled|for|which is called|that's called|and call it|and name it|is|,|:|should be called|with the name))*(?: ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))?)(?![^ ])",!0,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? (?:a |an |the |another )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) category)(?![^ ])",!0,!1),1)
d.bU(B.b("(?<![^ ])(?:(?:put (?:it|that|this|them) )?(?:(?:in|into|under|to|as|for) )?(?:the |my )?category (?:is |should be |called |to |, )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3})|(?:(?:in|into|under|to|as) )(?:the |my )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) category)(?![^ ])",!0,!1),new A.c5D(w))
d.bU(B.b("(?<![^ ])(?:\\* (?:for (?:it|that|this|them)|and put (?:it|that|this|them) (?:in (?:there|it)|there)|please))(?![^ ])",!0,!1),new A.c5E())
d.bU(B.b("(?<![^ ])(?:(?:in(?:to)?|under) (?:there|it))(?![^ ])",!0,!1),new A.c5F())},
aKn(d){d.bU(B.b("(?<![^ ])(?:(?:that|it|this|they)(?:'s| was| is| were) (?:actually|really|well))(?![^ ])",!0,!1),new A.c5_())
d.bU(B.b("(?<![^ ])(?:(?:(?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|, |\\.|um|uh|but|and|ah) )*(?:no(?! (?:idea|problem|problems|more|longer|one|thanks|thank|worries|wonder|clue|matter|way|name|frills|nothing|big|joke|kidding|money|cash|fixed|recurring))|nope|sorry|i mean|i meant|correction|scratch that(?= .*\\d)|oops|my bad|my mistake|or rather|rather|i misspoke|that's wrong|that was wrong|that's not right|wrong)(?: (?:(?:no(?! (?:idea|problem|problems|more|longer|one|thanks|thank|worries|wonder|clue|matter|way|name|frills|nothing|big|joke|kidding|money|cash|fixed|recurring))|nope|sorry|i mean|i meant|correction|scratch that(?= .*\\d)|oops|my bad|my mistake|or rather|rather|i misspoke|that's wrong|that was wrong|that's not right|wrong)|(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|,|um|uh|it was|that was)(?=.))*)(?![^ ])",!0,!1),new A.c50())
d.bU(B.b("(?<![^ ])(?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)(?: (?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|,|um|uh))*)(?![^ ])",!0,!1),new A.c51())
d.bU(B.b("(?<![^ ])(?:!{1,2}(?: (?:, )?!{1,2})+)(?![^ ])",!0,!1),new A.c52())},
a8E(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=B.aG([0],x.S),a9=B.H(x.N)
for(w=a6.b,v=J.aX(w),u=v.gH(w);u.k();){t=u.gu()
if(t.e)a9.C(0,A.LI(t))}for(u=a9.$ti,t=u.i("id<1>"),u=u.c,s=B.A(b0),r=s.c,s=s.i("cj<1>"),q=0;q<b0.length;++q){p=b0[q]
o=p.a
if(o===D.fm)a8.D(0,q)
if(o===D.bV&&q+1<b0.length)a8.D(0,q)
n=q>0
if(n){m=p.c
m=m==="and"||m==="then"||m==="but"}else m=!1
if(m){l=C.b.b_(b0,a8.el(0,I.io),q)
k=A.uU(l)
if(!(C.b.A(k,new A.c4g(a9))&&C.b.aJ(l,new A.c4h())&&C.b.aJ(k,new A.c4i(a9))))a8.D(0,q)}m=!1
if(n)if(o!==D.ak)if(o===D.a0){n=q+1
if(n<b0.length){m=B.b("^(?:of|more|less|extra)$",!0,!1)
n=b0[n]
n=m.b.test(n.c)}else n=m}else n=m
else n=!0
else n=m
if(n){n=new B.cj(b0,q,a7,s)
n.eb(b0,q,a7,r)
n=n.fI(0,9)
j=new B.aq(n,new A.c4t(),n.$ti.i("aq<aM.E,i>")).a8(0," ")+" "
n=$.dJJ()
m=!1
if(n.b.test(j)){n=q-1
i=b0[n].a
if(i!==D.fm){h=!1
if(i===D.a0)if(p.c==="of"){i=B.b("^of (?:that|which) (?!was|is|for|went|goes)(?:[a-z][^ ]* ){0,2}\\$?\\d",!0,!1)
i=!i.b.test(j)}else i=h
else i=h
if(!i){m=B.b("^(?:of|delete|remove|cancel|keep|change|make|put|move|the|for|scratch|undo|forget|is|was|split|half|except|but|set|add|swap|on|at|in|clear|erase|drop|correct|scrap|wipe|all|some|most|me|pays|owes|pay)$",!0,!1)
n=b0[n]
n=!m.b.test(n.c)}else n=m}else n=m}else n=m
if(n)a8.D(0,q)
for(n=new B.id(a9,a9.r,t),n.c=a9.e,m=q-1;n.k();){i=n.d
i=B.b("^(?:the |my )?"+B.f2(i==null?u.a(i):i)+"(?:'s)?(?: one)? (?:was|were|is|should|came|cost)(?: |$)",!0,!1)
if(i.b.test(j)){g=b0[m].c
i=B.b("^(?:except|but|of|not)$",!0,!1)
if(!i.b.test(g))i=g!=="and"||a8.j(0,m)
else i=!1
if(i)a8.D(0,q)}}}if(o===D.ak){o=$.j2().j(0,p.c)
o=!o}else o=!1
if(o)a9.D(0,p.c)}f=B.x(a8,a8.$ti.c)
C.b.hc(f)
a9=x.U
e=B.c([],a9)
for(u=x.F,t=a6.f,s=x.a,r=a6.r,d=0;o=f.length,d<o;){n=f[d];++d
a0=C.b.b_(b0,n,d<o?f[d]:b0.length)
o=B.a3(a0)
a1=(o==null?a7:o.a)===D.fm?C.b.gE(a0).c:""
o=B.c([],a9)
for(n=a0.length,a2=0;a2<a0.length;a0.length===n||(0,B.o)(a0),++a2){p=a0[a2]
if(p.a!==D.fm)o.push(p)}a3=a6.aXp(e)
n=a1==="!!"
if(n&&a3.length!==0){if(C.b.aJ(a3,new A.c4u())&&!C.b.A(o,new A.c4v())){a4=a6.aaG(e)
if(a4.length===0)a5=a7
else{n=B.x(w,s)
C.b.C(n,t)
n=B.x(n,s)
C.b.C(n,a4)
a5=new A.zm(a6,n,o,a1,!0).iY()}if(a5!=null){o=B.x(a4,s)
C.b.C(o,a5.b)
C.b.C(t,o)
e=B.c([],a9)
continue}}if(A.dd(a3).length===0){n=B.x(w,s)
C.b.C(n,t)
if(n.length===0)a5=a7
else{n=B.x(w,s)
C.b.C(n,t)
a5=new A.zm(a6,n,o,a1,a6.y).iY()}if(a5!=null){C.b.C(t,a5.b)
o=a5.a
r.C(0,new B.n(o,v.gb3(w),B.G(o).i("n<1>")))
e=B.c([],a9)
a6.y=!0
continue}}if(A.uU(o).length!==0||C.b.A(o,new A.c4w())){n=B.A(a3).i("n<1>")
m=B.x(C.b.b_(e,0,e.length-a3.length),u)
C.b.C(m,B.IR(new B.n(a3,new A.c4x(),n),1,n.i("w.E")))
C.b.C(m,new B.n(a3,new A.c4y(o),n))
C.b.C(m,o)
e=m}else{n=B.x(e,u)
C.b.C(n,o)
e=n}continue}if(a3.length===0||n){a4=a6.aaG(e)
n=B.x(w,s)
C.b.C(n,t)
n=B.x(n,s)
C.b.C(n,a4)
if(n.length!==0){a5=new A.zm(a6,n,o,a1,a6.y).iY()
if(a5!=null){C.b.C(t,a4)
C.b.C(t,a5.b)
o=a5.a
r.C(0,new B.n(o,v.gb3(w),B.G(o).i("n<1>")))
e=B.c([],a9)
a6.y=!0
continue}}}a6.y=!1
n=B.x(e,u)
if(a1.length!==0)n.push(D.Fo)
C.b.C(n,o)
e=n}C.b.C(t,a6.aaH(e,!0))
C.b.cL(t,new A.c4z())},
aXp(d){var w,v,u,t=C.b.hR(d,new A.c6_())
if(t<0){w=A.uU(d)
return!new B.n(w,new A.c60(),B.A(w).i("n<1>")).gH(0).k()&&!C.b.A(d,new A.c61())?D.cm:d}v=C.b.jW(d,new A.c62(),t)
if(v<0)return D.cm
u=C.b.dH(d,v)
return A.uU(u).length===0?D.cm:u},
aaH(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
if(d.length===0)return B.c([],x.R)
w=B.c([],x.U)
for(v=d.length,u=0;u<d.length;d.length===v||(0,B.o)(d),++u){t=d[u]
if(t.a===D.dP&&t.Q)w.push(t)}s=B.c([],x.R)
v=B.A(d).i("n<1>")
r=B.x(new B.n(d,new A.c42(w),v),v.i("w.E"))
v=B.c([],x.t)
for(q=0;q<r.length;++q)if(r[q].a===D.a0)v.push(q)
if(v.length===0)for(v=C.b.gH(r),p=new B.cl(v,new A.c43()),o=g.b,n=J.am(o);p.k();){m=v.gu()
if(n.ga2(o)||e)w.push(m)}else{l=g.b0P(r,v)
g.x=null
p=B.A(r).i("m9<1>")
k=B.a3(new B.n(new B.m9(r,new A.c44(),p),new A.c46(),p.i("n<w.E>")))
if(k!=null&&l.length>1)g.x=k.w
for(j=null,q=0;q<l.length;++q){i=g.aJl(l[q],r[v[q]],j)
if(i==null)continue
p=!1
if(j!=null)if(i.c==="Tip")p=!(i.x!=null&&i.w!=null)
if(p){p=j.a
o=Math.abs(Math.abs(p)+Math.abs(i.a))
j.a=p<0?-o:o
j.go=Math.abs(i.a)
continue}s.push(i)
j=i}if(s.length!==0){p=B.b("\\band (?:then )?(?:once )?(?:again|the same again)(?: (?:in the (?:morning|afternoon|evening)|at (?:lunch|night|noon)|later|tonight|after lunch))?(?: [,.])*$",!0,!1)
v=new A.qa(C.b.dH(r,C.b.gG(v))).gc0()
v=p.b.test(v)}else v=!1
if(v)s.push(C.b.gG(s).aT())
g.b1L(r,s)}for(v=w.length,p=g.d,o=g.a,u=0;u<w.length;w.length===v||(0,B.o)(w),++u){h=w[u]
if(h.b.length!==0&&C.b.A(o.gj5().a,new A.c47(h)))continue
s.push(E.bbd(A.cZi(h),p))}return s},
aaG(d){return this.aaH(d,!1)},
b1L(d,e){var w,v,u,t,s,r,q,p,o,n,m,l
if(e.length<2)return
w=new A.qa(d).gc0()
v=B.b("(?:^| )(?:both|all(?: (?:of (?:it|them|that)|three|four|together))?|everything)(?: (?:was|were|in|with|on|by|from|paid|bought|went))* [\\^@%]",!0,!1)
if(!v.b.test(w))return
v=B.A(d).i("n<1>")
u=B.aB(new B.n(d,new A.c6F(),v))
t=B.aB(new B.n(d,new A.c6G(),v))
s=t==null?null:t.z
v=B.aB(new B.n(d,new A.c6H(),v))
r=v==null?null:v.x
for(v=e.length,t=s!=null,q=u!=null,p=r!=null,o=this.d,n=0;n<e.length;e.length===v||(0,B.o)(e),++n){m=e[n]
if(p&&!m.at){m.z=r
m.d=this.Vj(r,0)}if(q){l=u.w
m.d=l===0?o:B.ah(B.K(o),B.U(o),B.aa(o)-l,12,0,0,0)}if(t)l=!(m.x!=null&&m.w!=null)
else l=!1
if(l)m.ax=s.a}},
b0P(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
if(a2.length===1)return B.c([a1],x.g)
w=new A.c6w()
v=new A.c6t(new A.c6u(A.dd(a1)))
u=a2.length
t=x.g
s=B.c([],t)
for(r=0;q=r+1,q<u;r=q)s.push(C.b.b_(a1,a2[r]+1,a2[q]))
p=x.c
o=B.c([],p)
for(n=x.t,m=0;m<=s[0].length;++m)o.push(new B.d(w.$2(C.b.b_(a1,0,a2[0]),C.b.b_(s[0],0,m))+v.$3(s[0],a2[0]+1,m),B.c([m],n)))
for(n=u-1,l=x.S,r=1;r<n;++r,o=k){k=B.c([],p)
for(j=r-1,m=0;i=s[r],m<=i.length;++m){h=v.$3(i,a2[r]+1,m)
for(g=null,f=0;i=s[j],f<=i.length;++f){e=o[f].a+w.$2(C.b.dH(i,f),C.b.b_(s[r],0,m))+h
if(g==null||e<g.a-1e-9){i=B.x(o[f].b,l)
i.push(m)
g=new B.d(e,i)}}g.toString
k.push(g)}}for(d=null,f=0;f<o.length;++f){e=o[f].a+w.$2(C.b.dH(C.b.gG(s),f),C.b.dH(a1,C.b.gG(a2)+1))
if(d==null||e<d.a-1e-9)d=new B.d(e,o[f].b)}a0=d.b
t=B.c([],t)
for(r=0;r<u;++r){if(r===0)s=0
else{s=r-1
s=a2[s]+1+a0[s]}t.push(C.b.b_(a1,s,r===n?a1.length:a2[r]+1+a0[r]))}return t},
Uk(d,e,f){var w,v,u,t,s,r,q=d.e
if(q==null||d.r||q<100)return d.d
w=A.Gm(A.dd(e),e)
v=f==null
if(v){u=w==null?null:w.e.b
t=u}else t=f
if(t==null)t=25
u=w==null?null:w.e.a.length===0
if(u!==!1&&v&&d.f)return q*100
v=new A.c4e(t)
u=C.e.S(q,100)
s=v.$1(q)
r=d.f?1:0
u=u===0?1.2:0
return v.$1(q/100)-0.3<s-r-u?q:q*100},
fe(d,e){return this.Uk(d,e,null)},
aJl(a9,b0,b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=this,a5=null,a6=new A.qa(a9).gc0(),a7=B.b(" ?[.,]",!0,!1),a8=B.B(a6,a7,"")
a7=B.A(a9)
w=a7.i("n<1>")
v=B.x(new B.n(a9,new A.c4I(),w),w.i("w.E"))
u=B.a3(new B.n(a9,new A.c4J(),w))
a7=a7.i("el<1,f5>")
t=new B.el(new B.n(a9,new A.c4K(),w),new A.c4P(),a7)
s=B.a3(new B.n(t,new A.c4Q(),a7.i("n<w.E>")))
if(s==null)s=B.a3(t)
r=B.a3(new B.n(a9,new A.c4R(),w))
a7=u==null
w=a7?a5:u.w
if(w==null)w=a4.x
q=a4.Vj(s,w==null?0:w)
w=b1!=null
p=!1
if(w)if(!(b1.x!=null&&b1.w!=null)){o=B.b("^(?:and |plus )*(?:the )?(?:bottle |can )?deposit \\$?\\d+$",!0,!1)
n=C.c.T(a8)
o=o.b.test(n)
p=o}m=p?a5:a4.b5k(a9,b0,a8)
if(m!=null){a7=new E.aN(a4.Uk(b0,D.cm,300),a5,"",q,a4.Vi(a9),m.a,m.b,a5,!1,!1,a5)
a7.z=s
return a7}o=B.b("\\b(?:almost bought|nearly bought|didn't (?:buy|get|pay|spend)|did not (?:buy|get|pay)|(?:should|would|could) have (?:cost|been|paid)|instead of paying|reduced from|down from|was originally|originally|normally|usually costs?|used to (?:cost|be))\\b",!0,!1)
if(o.b.test(a6))return a5
o=a4.a
l=o.pe(v)
k=l.a
j=l.b
i=l.c
h=A.dd(v)
g=A.Gm(h,v)
n=B.b("(?:^| )(?:tip|tips|gratuity)(?: |$)",!0,!1)
if(n.b.test(a6)&&h.length===0&&w)j="Tip"
f=a4.aQM(a8,g)
n=a5
if(f){if(!J.q(g==null?a5:B.a3(g.e.a),"income")){n=B.b("\\bsold\\b.*\\b(?:car|van|truck|boat|motorbike|motorcycle|camper)\\b",!0,!1)
if(n.b.test(a8))n=4000
else{n=B.b("\\b(?:got|was|been) paid\\b(?! back)|\\bpaid me\\b(?! back)|\\bfrom (?:my |the )?(?:work|job|boss|employer|client|customer|insurance|landlord|inheritance)\\b",!0,!1)
if(n.b.test(a8))n=1500
else{n=B.b("\\btax\\b",!0,!1)
n=n.b.test(a8)?600:100}}}}else if((s==null?a5:s.a)===C.bn){n=g==null?a5:g.e.b
n=(n==null?15:n)*10}e=a4.Uk(b0,v,n)
if(e===0)return a5
if(f&&g!=null&&!g.e.c&&g.c==="tips from work")j="Tips"
n=!1
if(f)if(g==null){n=B.b("\\b(?:got|was|been) paid\\b(?! back)",!0,!1)
n=n.b.test(a8)}if(n)k=k==null?o.gj5().vM("income"):k
d=B.b("(?:^| )(?:under|in|into|as|to|for) (?:the |my )?([a-z][a-z &]+)$",!0,!1).q(a8)
if(d!=null){o=o.a
a0=B.a3(new B.n(o,new A.c4S(d),B.A(o).i("n<1>")))
if(a0!=null){i=a5
k=a0}}o=f?e:-e
n=k==null
a1=n?a5:k.a
a2=new E.aN(o,a1,j,q,a4.Vi(a9),a5,a5,a5,!1,!1,a4.aXn(a9,a8,g))
a2.z=s
if(i!=null)a2.as=i
if(s==null&&C.b.A(a9,new A.c4T()))a2.z=null
if(p)a2.b=b1.b
o=!1
if(w)if(n)if(r==null)if(h.length===0){a1=B.b("^(?:and )?\\$?\\d+ for (?:my |the )?[a-z][^ ]*$",!0,!1)
a3=C.c.T(a8)
if(a1.b.test(a3)){o=B.b("\\d for ",!0,!1)
a1=b1.r
o=o.b.test(a1)}}if(o)a2.b=b1.b
o=!1
if(w)if(n)if(j.length===0)if(r==null)if(!(b1.x!=null&&b1.w!=null))if(a7){a7=B.b("\\b(?:again|another)\\b",!0,!1)
a7=a7.b.test(a6)}else a7=!0
else a7=o
else a7=o
else a7=o
else a7=o
else a7=o
if(a7){a2.b=b1.b
a2.c=b1.c}if(r!=null)a4.Zp(a2,r)
if(C.c.j(a6,"same_category")&&w){a2.b=b1.b
a2.y=b1.y
a2.as=null
if(h.length===0)a2.c=""}return a2},
Vj(d,e){var w
if(d!=null)w=d.e?d.c:this.d
else{w=this.d
w=e===0?w:B.ah(B.K(w),B.U(w),B.aa(w)-e,12,0,0,0)}return w},
Vi(d){var w=B.A(d)
w=new B.el(new B.n(d,new A.c6L(),w.i("n<1>")),new A.c6M(),w.i("el<1,i>")).a8(0," ")
return B.B(w,"_"," ")},
Zp(d,e){var w,v
if(e.b.length===0){d.y=d.b=null
d.Q=!0
d.as=null
return}w=e.c
v=this.a.gj5().nx(w)
if(v!=null)d.fA(v.a)
else{d.b=null
d.y=A.cZi(e)
d.Q=!1
d.as=null}if(d.c.toLowerCase()===w.toLowerCase())d.c=""},
aQM(d,e){var w,v,u,t=$.dXM()
if(t.b.test(d))return!1
t=e==null
if(J.q(t?null:B.a3(e.e.a),"income")){t=B.b("\\bspent\\b",!0,!1)
return!t.b.test(d)}w=B.b("\\b(?:fine|ticket|bill|charged)\\b",!0,!1)
if(w.b.test(d)){w=B.b("\\b(?:refund|sold|back|reimburse)",!0,!1)
w=!w.b.test(d)}else w=!1
if(w)return!1
w=$.dXJ()
v=B.b("\\$?(\\d+)",!0,!1)
v=B.B(d,v,"1")
if(w.b.test(v))return!0
w=B.b("\\b(?:found|made) \\$?\\d|\\b(?:get|getting|gets) \\$?\\d+ back\\b",!0,!1)
if(w.b.test(d))return!0
w=B.b("\\bfrom (?:my |our |the )?(?:mom|mum|mommy|mummy|mother|dad|daddy|father|parents|grandma|grandpa|granny|gran|nan|nana|grandad|granddad|grandparents|aunt|auntie|uncle|brother|sister|sis|wife|husband|partner|boyfriend|girlfriend|friend|boss|roommate|flatmate|neighbor|neighbour|tenant|client|customer|work|son|daughter|cousin|in-laws|insurance|landlord|government|tax office|irs|hmrc)\\b",!0,!1)
if(w.b.test(d)){w=B.b("\\b(?:bought|gift|present)\\b",!0,!1)
w=!w.b.test(d)}else w=!1
if(w)return!0
u=B.b("\\b(?:got|get|had) (?:another )?\\$?\\d+ from ([a-z]+) for\\b",!0,!1).q(d)
if(u!=null){w=u.b[1]
if(w!=="tim"){w=w
w.toString
w=A.LY(w)==null}else w=!0}else w=!1
if(w)return!0
if(t){t=B.b("\\b(?:got|get|had) (?:another )?\\$?\\d+ (?:from \\w+|for (?:my|our) birthday|for christmas)",!0,!1)
t=t.b.test(d)}else t=!1
if(t)return!0
t=B.b("^(?:plus|\\+) \\$?\\d+",!0,!1)
return t.b.test(d)&&J.dr(this.b)&&this.f.length===0},
aXn(d,e,f){var w=B.aB(new B.n(d,new A.c5Y(),B.A(d).i("n<1>"))),v=w==null?null:w.z
if(v==null)return null
if(!v.d&&f!=null)return null
return v.a},
b5k(a4,a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="from|out of",a1="to|into|onto",a2={},a3=this.a
if(a3.b.length<2)return d
w=B.c([],x.O)
for(v=a4.length,u=0;u<a4.length;a4.length===v||(0,B.o)(a4),++u){t=a4[u].z
if(t!=null)w.push(t)}s=a3.ga2f().a
v=a3.gb9x()
r=v==null?d:v.a
v=new A.c6Z(a6,w,new A.c6Y(a6))
t=new A.c70(a6)
q=v.$1("from|out of|off|off of|leaving")
a2.a=v.$1("to|into|onto|towards|toward|over to")
p=v.$1("in")
if(p!=r)if(a2.a==null)a2.a=p
v=B.A(a4).i("n<1>")
v=B.x(new B.n(a4,new A.c6N(),v),v.i("w.E"))
o=A.Gm(A.dd(v),a4)
n=!1
if(o!=null)if(!D.eGW.j(0,B.a3(o.e.a))){v=B.b("^(?:security )?deposit$|^atm",!0,!1)
m=o.c
if(!v.b.test(m)){v=B.b("(?:revolut|monzo|starling|venmo|cash app|cashapp|zelle|wise|chase|n26|barclays|hsbc|lloyds|natwest|santander|halifax|nationwide|citi|citibank|wells fargo|capital one|bank of america|bofa|chime|ally|marcus|paypal|pay pal|klarna|apple pay|apple cash|google pay|skrill|bunq|vivid|piggy bank|[a-z]+ (?:account|card|fund)|savings|savings account|checking|credit card|cash)",!0,!1)
v=!v.b.test(m)}else v=n
n=v}v=$.dJG()
l=!0
if(!v.b.test(a6)){v=$.d4b()
if(!v.b.test(a6)){v=$.d4a()
v=v.b.test(a6)
l=v}}v=q==null
m=!v
if(m){k=a2.a
k=k!=null&&q!==k}else k=!1
if(k)return new B.d(q,a2.a)
if(w.length>=2&&w[0].a!==w[1].a&&!n){if(m)return new B.d(q,C.b.j3(w,new A.c6O(q)).a)
if(a2.a!=null)return new B.d(C.b.j3(w,new A.c6P(a2)).a,a2.a)
return new B.d(w[0].a,w[1].a)}k=$.dJS()
if(k.b.test(a6)&&!n&&r!=null){a3=!1
if(m)if(q!==s){a3=B.b("atm|withdr|cash",!0,!1)
a3=!a3.b.test(a6)}if(a3)return new B.d(q,s)
if(v){a3=B.a3(new B.n(w,new A.c6Q(r),x.p))
a3=a3==null?d:a3.a
j=a3}else j=q
if(j==null)j=s
return j===r?d:new B.d(j,r)}if(n)return d
k=$.d4a().b
if(k.test(a6)){i=a2.a
if(i==null){h=B.a3(new B.n(w,new A.c6R(r),x.p))
i=h==null?d:h.a}if(r!=null)h=i==null||i===s
else h=!1
if(h)return new B.d(r,s)
if(i!=null)return new B.d(s,i)}h=$.d4b()
if(h.b.test(a6)&&w.length!==0){i=C.b.gE(w).a
if(i===s)a3=d
else a3=new B.d(v?s:q,i)
return a3}if(a2.a!=null){g=t.$1(a0)
if(g!=null)return new B.d(g,a2.a)
a3=B.b("(?:^| )(?:to|into|onto|over to|towards) @",!0,!1)
w=!0
if(!a3.b.test(a6)){if(l){a3=B.b("\\bin @",!0,!1)
a3=!a3.b.test(a6)}else a3=!1
if(!a3)a3=l&&a2.a!==r
else a3=w}else a3=w
if(a3){a3=a2.a
if(a3===s){if(r!=null)a3=k.test(a6)
else a3=!1
a3=a3?r:""
a3=new B.d(a3,a2.a)}else a3=new B.d(s,a3)
return a3}return d}if(m){g=t.$1(a1)
if(g!=null)return new B.d(q,g)
if(C.b.gE(w).d)if(l){a3=B.b("\\b(?:move|transfer|took|take|pull)",!0,!1)
a3=a3.b.test(a6)}else a3=!1
else a3=!0
if(a3)return q===s?d:new B.d(q,s)
return d}w=$.dJD()
if(w.b.test(a6)&&A.uU(a4).length<3){i=a3.gSF()
if(i!=null&&i.a!==s)return new B.d(s,i.a)}if(!l){a3=B.b("\\bfrom\\b.*\\bto\\b",!0,!1)
a3=a3.b.test(a6)}else a3=!0
if(a3){f=t.$1(a0)
e=t.$1(a1)
if(f!=null&&e!=null)return new B.d(f,e)}return d}}
A.kx.prototype={}
A.zm.prototype={
gvP(){var w,v,u=this,t=u.f
if(t===$){w=J.bK(u.b,new A.bFv())
v=B.x(w,w.$ti.i("w.E"))
u.f!==$&&B.aC()
u.f=v
t=v}return t},
rL(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=this.gvP()
if(e.length===0)return f
w=B.b("(?:^| )the (first|second|third|fourth|last|latest|middle|previous|other|cheapest|most expensive|biggest|smallest|one before(?: that)?)(?: (?:one|entry|expense|amount|thing|item|two|2|purchase))?(?= |$)|(?:^| )(first|second|third|last)(?: one)?(?= (?:was|is|should|\\$?\\d))",!0,!1).q(d)
if(w!=null){v=w.b
u=v[1]
if(u==null){t=v[2]
t.toString
u=t}t=B.x(e,x.a)
C.b.cd(t,new A.bET())
A:{if("first"===u){t=C.b.gE(e)
break A}if("second"===u){t=B.qk(e,1)
break A}if("third"===u){t=B.qk(e,2)
break A}if("fourth"===u){t=B.qk(e,3)
break A}if("middle"===u){t=e[e.length/2|0]
break A}if("previous"===u||"other"===u||"one before"===u||"one before that"===u){t=e.length
t=t<2?f:e[t-2]
break A}if("cheapest"===u||"smallest"===u){t=C.b.gE(t)
break A}if("most expensive"===u||"biggest"===u){t=C.b.gG(t)
break A}t=C.b.gG(e)
break A}if(t!=null){s=v[0]
r=s
r.toString
if(!C.c.bA(r," two")){s=s
s.toString
s=C.c.bA(s," 2")}else s=!0
if(!(s&&e.length>1))q=B.c([t],x.R)
else{t=B.A(e).c
q=u==="first"?B.b9(e,0,B.d4(2,"count",x.S),t).dE(0):B.b9(e,e.length-2,f,t).dE(0)}return new B.d(q,C.c.T(C.c.de(d,v.index,w.gbk()," ref")))}}v=$.axB()
p=B.b(v.b.test(d)?"(?:^| )(?:the |that )?(\\$?)(\\d+)(?: (?:one|entry))?(?= |$)":"(?:^| )the (\\$?)(\\d+)(?: (?:one|entry))(?= |$)",!0,!1).q(d)
if(p!=null){v=p.b
t=v[2]
t.toString
o=B.aB(new B.n(e,new A.bEU(B.as(t,f)),B.A(e).i("n<1>")))
if(o!=null)return new B.d(B.c([o],x.R),C.c.T(C.c.de(d,v.index,p.gbk()," ref")))}v=B.b("(?:^| )the transfer(?= |$)",!0,!1)
if(v.b.test(d)){o=B.aB(new B.n(e,new A.bEV(),B.A(e).i("n<1>")))
if(o!=null)return new B.d(B.c([o],x.R),C.c.F(d,"the transfer","ref"))}n=B.c([],x.A)
for(v=B.A(e).i("d2<1>"),e=new B.d2(e,v),e=new B.b0(e,e.gt(0),v.i("b0<aM.E>")),t=this.a.a.a,s=B.A(t).i("n<1>"),v=v.i("aM.E"),m=d;e.k();){r=e.d
if(r==null)r=v.a(r)
l=A.LI(r)
k=B.x(l,B.G(l).c)
C.b.cd(k,new A.bEW())
j=B.a3(new B.n(t,new A.bEX(r),s))
if(j!=null)k.push(j.b.toLowerCase())
for(l=k.length,i=0;i<k.length;k.length===l||(0,B.o)(k),++i){h=k[i]
w=B.b("(?<![^ ])(?:the |my |that |at |from )*"+B.f2(h)+"(?:s|'s)?(?: (?:one|entry|expense|thing))?(?![^ ])",!0,!1).q(m)
if(w==null)continue
l=w.b
g=l[0]
g.toString
n.push(new B.aP(C.c.bu(d,g),h.length,r))
r=l.index
l=l[0].length
g=C.c.bit(" ref ",3)
o=B.fB(r,r+l,m.length,f,f)
m=m.substring(0,r)+g+m.substring(o)
break}}if(n.length===0)return f
C.b.cd(n,new A.bEY())
e=B.c([],x.R)
for(v=n.length,i=0;i<n.length;n.length===v||(0,B.o)(n),++i)e.push(n[i].c)
v=B.b("\\s+",!0,!1)
return new B.d(e,C.c.T(B.B(m,v," ")))},
p6(d){var w,v,u,t
for(w=J.aX(d),v=w.gH(d);v.k();){u=v.gu()
t=u.aT()
t.db=null
u.db=t}for(v=J.a0(this.b),u=this.c;v.k();){t=v.gu()
t.dx=w.j(d,t)?new A.qa(u).gc0():null}},
iY(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=this,b6=null,b7=" ",b8=b5.c
if(C.b.A(b8,new A.bF9()))return b6
w=new A.qa(b8).gc0()
v=B.b("(?<![^ ])[.,](?![^ ])",!0,!1)
w=B.B(w,v,b7)
v=B.b("\\s+",!0,!1)
u=C.c.F(C.c.F(C.c.T(B.B(w,v,b7)),B.b("^(?:(?:and|but|so|then|also|um|uh|please|okay|ok|yeah|yes|can you|could you|ah) )+",!0,!1),""),B.b("^(?:the )?(?:shop|store|place|amount|price|total|sum|date|day|category)(?: (?:was|is|should be|should have been)|(?= \\$?\\d))",!0,!1),"it was")
if(u.length===0)return b6
w=b5.gvP()
v=B.A(w).i("n<1>")
t=B.aB(new B.n(w,new A.bFa(),v))
if(t==null)t=B.aB(w)
s=B.b("^(?:undo(?: (?:that|it|this))?|bring (?:it|that|them) back|(?:no )?don't|don't delete (?:it|that)|keep (?:it|that|them)|(?:put|add) (?:it|that) back(?: in)?|as (?:it was )?before|leave it(?: as it was)?|the way it was|go back|(?:it|that) (?:wasn't|isn't|was not|is not)|(?:i )?changed my mind)$",!0,!1)
if(s.b.test(u)){b8=J.bK(b5.b,new A.bFb())
r=B.x(b8,b8.$ti.i("w.E"))
b8=r.length
if(b8===0)return C.c.a9(u,"undo")&&t!=null?b5.uq(B.c([t],x.R)):b6
for(q=0;q<r.length;r.length===b8||(0,B.o)(r),++q){p=r[q]
w=p.db
w.toString
b5.aaI(p,w)}return new A.kx(B.ef(r,B.A(r).c),C.j)}if(t==null)return b6
if(t.Q||t.y!=null){o=B.b("^(?:(?:call|name) (?:it|that) |(?:it's|it is|that's) (?:called )?|(?:called|named) |it should be (?:called )?|rename (?:it|that) (?:to )?|let's (?:say|call it) |maybe )?((?:[a-z][^ ]+)(?: (?:and |& )?[a-z][^ ]+)?)$",!0,!1).q(u)
n=o==null?b6:o.b[1]
if(n==null)n=""
s=n.length
m=!1
if(s!==0)if(t.Q||b5.d==="!!"||o.b[0].length>s)if(!$.j2().j(0,n)){s=$.axB()
s=!s.b.test(u)&&b5.DQ(n).length!==0}else s=m
else s=m
else s=m
if(s){l=n.split(b7).length
b5.p6(B.c([t],x.R))
w=B.A(b8).i("n<1>")
k=B.x(new B.n(b8,new A.bFm(),w),w.i("w.E"))
b8=B.b9(k,k.length-l,b6,B.A(k).c)
j=new A.bz(D.dP,new B.aq(b8,new A.bFn(),b8.$ti.i("aq<aM.E,i>")).a8(0,b7),n,0,b6,!1,!1,0,b6,!1,b6,!1)
if(t.at){t.y=A.cZi(j)
t.Q=!1}else b5.a.Zp(t,j)
return new A.kx(B.aG([t],x.a),C.j)}}i=b5.Z3(u,t)
if(i!=null)return i
if(t.x!=null&&t.w!=null){s=B.b("^(?:it was |that was )?(?:the )?(?:other way (?:a)?round|reverse(?:d)?|opposite|backwards|vice versa|swapped)$",!0,!1)
s=s.b.test(u)}else s=!1
if(s){b5.p6(B.c([t],x.R))
h=t.w
t.w=t.x
t.x=h
return new A.kx(B.aG([t],x.a),C.j)}s=$.dDj()
g=s.q(u)
f=b5.rL(u)
e=B.aB(new B.n(w,new A.bFo(),v))
m=!1
if(e!=null){d=f==null
if(!d||g!=null)if(!C.b.A(b8,new A.bFp())){m=B.b("^(?:ref ?)+(?:was |were )?(?:too|also|as well|the same)$",!0,!1)
d=d?b6:f.b
if(d==null)d=C.c.F(u,s,"ref")
m=m.b.test(d)}}if(m){m=f==null?b6:f.a
if(m==null)m=w
d=B.A(m).i("n<1>")
a0=B.x(new B.n(m,new A.bFq(e),d),d.i("w.E"))
m=e.db
m.toString
if(a0.length===0)return b6
d=e.d.l(0,m.d)
a1=!d
a2=e.ax==m.ax
a3=!a2
j=e.b!=m.b||e.y!=m.y
a4=e.e!==m.e
if(!d||!a2||j||a4){b5.p6(a0)
for(b8=a0.length,q=0;q<b8;++q){p=a0[q]
if(a1)p.d=e.d
if(a3)p.ax=e.ax
if(j){p.b=e.b
p.y=e.y}if(a4)p.e=e.e}return new A.kx(B.ef(a0,B.A(a0).c),C.j)}}a5=B.b("(?: |^)(?:except|but|apart from|besides|other than)(?: for)? (.+)$",!0,!1).q(u)
a6=B.b("^(?:only|just) (?:keep |book |the |save )|^keep only |^keep (?!it)",!0,!1).q(u)
m=f==null
d=!m
if(d&&a5!=null&&g!=null){b8=a5.b
m=b8[1]
m.toString
m=b5.rL(m)
a7=m==null?b6:m.a
if(a7==null)a7=C.j
if(a7.length===0)return b6
a0=B.x(new B.n(w,new A.bFr(a7),v),v.i("w.E"))
w=$.axB()
if(w.b.test(u))return b5.uq(a0)
return b5.a8f(a0,C.c.T(C.c.F(C.c.P(u,0,b8.index),s,b7)),!0,!0)}a2=!1
if(d)if(a6!=null){a2=B.b("\\d",!0,!1)
a2=!a2.b.test(u)}if(a2){b8=B.x(new B.n(w,new A.bFs(f),v),v.i("w.E"))
return b5.uq(b8)}v=$.axB()
if(v.b.test(u)){a2=B.b("\\d",!0,!1)
a8=m?b6:f.b
if(a8==null)a8=u
a2=!a2.b.test(a8)}else a2=!1
if(a2){if(g==null){b8=B.b("\\bstart over\\b",!0,!1)
b8=b8.b.test(u)}else b8=!0
if(b8)return b5.uq(w)
if(d)return b5.uq(f.a)
return b5.DQ(C.c.F(u,v,b7)).length===0?b5.uq(B.c([t],x.R)):b6}v=B.b("^(?:start (?:over|again|from scratch)|delete everything|clear (?:it|all|everything))$",!0,!1)
if(v.b.test(u))return b5.uq(w)
if(g!=null&&m)return b5.a8f(w,C.c.T(C.c.F(u,s,b7)),!0,!0)
if(d){a0=f.a
a9=f.b
w=b5.b
v=J.aX(w)
b0=B.aB(v.aV(w,new A.bFt()))
s=b5.d
if(s==="!!"&&a9==="ref"&&b0!=null){b8=b0.db
b8.toString
b5.aaI(b0,b8)
b8=B.aG([b0],x.a)
b8.C(0,b5.uq(a0).a)
return new A.kx(b8,C.j)}b1=C.c.a9(a9,"ref")||C.c.j(a9," ref")
m=B.b("\\bref (?:(?:actually|really|also|only|should|too) )*(?:was|were|is|are|be|came|cost|costs|goes|belongs|wasn't|isn't|has|had|needs)\\b|^(?:change|make|move|put|set|update|switch|correct|edit|mark) ",!0,!1)
m=!m.b.test(a9)
b2=!0
if(m)if(s.length===0){if(!b5.e){s=B.b("^(?:the |)(?:first|second|third|last)",!0,!1)
s=s.b.test(u)}else s=b2
b2=s}b3=new B.n(b8,new A.bFc(),B.A(b8).i("n<1>")).gt(0)
if(b1)b8=b3>0&&!b2
else b8=!0
if(b8)return b6
b8=B.b("\\b(?:another|again|also got)\\b",!0,!1)
if(b8.b.test(u)&&b3>0)return b6
b8=B.b("\\bref\\b",!0,!1)
b8=B.B(a9,b8,b7)
s=B.b("\\s+",!0,!1)
b8=C.c.T(B.B(b8,s,b7))
b4=b5.aF1(a0,b8,!m||b2,!0)
if(b4!=null)return b4
if(b3===0)b8=b5.DQ(B.B(a9,"ref",b7)).length===0&&v.gt(w)>1
else b8=!1
if(b8){for(b8=v.gH(w);b8.k();)b8.gu().dy=!1
C.b.gG(a0).dy=!0
return new A.kx(B.H(x.a),C.j)}return b6}return b5.aF0(B.c([t],x.R),u,!1)},
aaI(d,e){d.a=e.a
d.b=e.b
d.c=e.c
d.d=e.d
d.e=e.e
d.f=e.f
d.w=e.w
d.x=e.x
d.ax=e.ax
d.y=e.y
d.Q=e.Q
d.as=e.as
d.z=e.z
d.go=e.go
d.db=null},
uq(d){var w,v,u
this.p6(d)
for(w=d.length,v=0;v<w;++v){u=d[v]
u.dy=u.e=!1}return new A.kx(B.ef(d,B.A(d).c),C.j)},
DQ(d){var w,v,u,t,s,r=B.c([],x.U)
for(w=d.split(" "),v=w.length,u=0;u<v;++u){t=w[u]
s=B.b("^[a-z\xe0-\xff]",!0,!1)
if(s.b.test(t))r.push(A.oT(t,t))}r=A.uU(r)
w=B.A(r).i("n<1>")
r=B.x(new B.n(r,new A.bES(),w),w.i("w.E"))
return r},
Um(e3,e4,e5,e6,e7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0=this,e1=null,e2=" "
if(e3.length===0)return e1
w=B.b("(?<![^ ])(?:that|it|this|they|those|these|them)(?:'s|'re)?(?![^ ])",!0,!1)
v=!e7
u=!0
if(v)if(!e6){t=B.b("^(?:(?:that|it|this|they|those|these)(?:'s|'re| was| is| were| are| should| came| cost| actually| only| goes| belongs| counts| wasn't| isn't| has| had| did)|(?:change|correct|make|put|move|set|mark|update|switch|book|log|pay) (?:that|it|this|them|those)|should be|was|were|is)(?= |$)",!0,!1)
t=t.b.test(e4)
u=t}t=e0.c
s=B.A(t).i("n<1>")
r=s.i("w.E")
q=B.x(new B.n(t,new A.bEw(),s),r)
p=B.aB(new B.n(t,new A.bEx(),s))
o=B.x(new B.n(t,new A.bEy(),s),r)
if(o.length>1){r=B.b("\\bnot (?:\\w+ )?@.*@",!0,!1)
r=r.b.test(e4)}else r=!1
if(r)n=o[1].z
else{r=B.a3(o)
n=r==null?e1:r.z}m=C.b.gG(e3).z!=null&&!C.b.A(t,new A.bEI())?A.eif(e4,e0.a.gr6()):e1
l=B.aB(new B.n(t,new A.bEJ(),s))
k=B.a3(new B.n(t,new A.bEK(),s))
s=m==null
r=s?e4:C.c.F(e4,B.b("\\b(?:until|till|til|through|ends?|ending|stops|expires|runs out) .*",!0,!1),e2)
r=B.B(r,w,e2)
j=B.b("[\\^@%*]|\\$?\\d+(?![a-z\\d])",!0,!1)
i=B.B(r,j,e2)
h=C.b.gG(e3)
g=B.b("\\b(?:split|shared?|divid(?:e|ed))\\b(?:.* (?:by|in|into|between|among) (two|three|four|\\d+)| (\\d+|two|three|four) ways)?|\\bhalf\\b",!0,!1).q(e4)
if(g!=null){r=q.length
if(r!==0)if(r===1){r=B.b("\\b(?:by|in|into|between|among)\\b\\D{0,3}\\d|\\bways\\b",!0,!1)
r=r.b.test(e4)}else r=!1
else r=!0
r=r&&!C.b.A(e3,new A.bEL())}else r=!1
if(r){r=g.b
f=r[1]
if(f==null)f=r[2]
r=D.dKb.h(0,f)
if(r==null)r=B.aY(f==null?"":f,e1)
if(r==null){r=B.a3(q)
r=r==null?e1:r.e
e=r}else e=r
if(e==null)e=2
if(e>=2&&e<30){e0.p6(e3)
for(v=e3.length,d=0;d<v;++d){a0=e3[d]
t=a0.a
s=Math.abs(C.h.a3(Math.abs(t)/e))
a0.a=t<0?-s:s}return new A.kx(B.ef(e3,B.A(e3).c),C.j)}}r=B.b("^(?:(?:and|the|it was|that was|make it|make that|add) )*(?:twice|two of (?:those|them)|same (?:thing )?again|(?:it |that |this )?again|once more|another one|one more)$",!0,!1)
if(r.b.test(e4)&&q.length===0&&e4.split(e2).length<6&&e0.DQ(i).length===0){a1=C.b.gG(e3).aT()
a1.db=null
if(p!=null)a1.oR(p.w,e0.a.d)
return new A.kx(B.H(x.a),B.c([a1],x.R))}a2=e0.DQ(i)
r=q.length===0
a3=!r
a4=0
a5=0
if(a3){e=C.b.gG(q)
j=q.length
if(j===2){j=B.b("^[^\\d$]*\\$?\\d+ (?:and )?(?:not|instead of) ",!0,!1)
if(j.b.test(e4))e=C.b.gE(q)
else{j=B.b("\\bnot (?:for )?\\$?\\d+|from \\$?\\d+ to|\\d+ to \\$?\\d+",!0,!1)
if(!j.b.test(e4)){if(e6&&e3.length===2&&a2.length===0){e0.p6(e3)
for(v=e0.a,a6=0;a6<2;++a6){t=e3[a6]
s=Math.abs(v.fe(q[a6],e0.mk(t)))
t.a=t.a<0?-s:s}return new A.kx(B.ef(e3,B.A(e3).c),C.j)}return e1}}}else if(j>2)return e1
a7=e0.a.fe(e,e0.mk(h))
j=!1
if(q.length===1)if(a2.length===0)if(a7===Math.abs(h.a)){j=B.b("\\b(?:said|not|wrote|have|isn't|wasn't)\\b",!0,!1)
j=j.b.test(e4)}if(j)return new A.kx(B.H(x.a),C.j)
j=B.b("\\d (?:more|extra|on top|higher)\\b|\\b(?:plus|add) (?:another |an extra )?\\$?\\d+|\\d tip\\b|tip (?:of|was) ",!0,!1)
if(j.b.test(e4)){j=B.b("\\b(?:including|included|with) ",!0,!1)
j=!j.b.test(e4)}else j=!1
if(j)a5=a7
else{j=B.b("\\d (?:less|lower|cheaper|off|discount|dollar coupon|(?:pound |euro )?(?:coupon|voucher|discount))\\b|\\b(?:minus|less|take off|knock off) \\$?\\d+",!0,!1)
if(j.b.test(e4))a5=-a7
else a4=a7}if(e6&&a5===0)return e1
a8=!0
if(e0.d.length===0)if(!e0.e){if(!u)if(!e5)if(q.length!==2){j=!1
if(a5!==0)if(a2.length===0){j=B.b("more|tip|less|extra|off|top|minus|add|coupon|voucher|discount",!0,!1)
j=j.b.test(e4)}if(!j){j=B.b("\\b(?:flat|even|make|exactly|should be)\\b",!0,!1)
j=j.b.test(e4)}else j=a8}else j=a8
else j=a8
else j=a8
a8=j}if(!a8)return e1}j=e0.d
a9=j==="!!"
b0=!1
if(a9)if(a2.length===1)if(C.b.gU(a2).c.length>3)if(e4===C.b.gU(a2).c)if(q.length===0)if(A.dd(a2).length===0)if(e0.a.a.gj5().nx(e4)==null){b1=B.b("^(?:perfect|cool|fine|okay|stop|done|exactly|really|never|please|thanks|cancel|leave|listen|enough|finished|everything|nothing|great|good|sure|later|continue|help|hello|honey)$",!0,!1)
if(!b1.b.test(e4))b0=!(h.x!=null&&h.w!=null)&&!h.at}if(b0){e0.p6(B.c([h],x.R))
h.c=A.le(C.b.gU(a2).b)
h.as=h.y=h.b=null
return new A.kx(B.aG([h],x.a),C.j)}b2=e1
b3=e1
if(a2.length!==0){b0=x.U
b1=B.c([],b0)
for(b4=t.length,d=0;d<t.length;t.length===b4||(0,B.o)(t),++d){b5=t[d]
if(b5.a===D.ak)b1.push(b5)}b6=A.dd(b1)
b1=e0.a.a
b4=b1.gj5()
b7=B.A(a2).i("aq<1,i>")
b8=b4.nx(new B.aq(a2,new A.bEM(),b7).a8(0,e2))
b9=B.b("^ *(?:(?:put|move|file|log|book|goes|belongs|belong|count|should|be|go|change|set|is|was|are|were) +)*(?:in|into|under|to|as)\\b",!0,!1)
c0=b9.b.test(i)
b9=B.b("^in .*\\b(?:we|i)\\b",!0,!1)
if(b9.b.test(e4)&&!u)return e1
b9=!u
c1=!0
if(b9)if(!e5){if(!a9)c2=c0&&q.length===0
else c2=c1
c1=c2}if(!c1)return e1
if(a3&&b9&&!a9&&!e5)return e1
a9=!1
if(a3)if(j==="!")if(v){v=B.b("^(?:that|it)",!0,!1)
v=!v.b.test(e4)}else v=a9
else v=a9
else v=a9
if(v)return e1
v=B.c([],b0)
for(a9=t.length,d=0;d<t.length;t.length===a9||(0,B.o)(t),++d){b5=t[d]
if(b5.a===D.ak){b0=$.cUu()
b0=!b0.b.test(b5.c)}else b0=!1
if(b0)v.push(b5)}c3=b1.pe(v)
c4=c3.a
c5=c3.b
c6=c3.c
if(b8!=null&&!C.b.A(b6,new A.bEN()))b2=b8
else if(b6.length!==0||b4.Ha(i)!=null){if(c6!=null)h.as=c6
b3=c5
b2=c4}else if(c0&&q.length===0&&u&&a2.length<4){e0.p6(e3)
for(v=e3.length,d=0;d<e3.length;e3.length===v||(0,B.o)(e3),++d)e3[d].as=new B.aq(a2,new A.bEO(),b7).a8(0,e2)
return new A.kx(B.ef(e3,B.A(e3).c),C.j)}else{v=B.b("\\b(?:for|at|from|with) [a-z]",!0,!1)
if(v.b.test(i)&&u&&r)if(h.c.length!==0){if(p==null&&n==null&&l==null)return e1}else b3=c5
else if(p==null&&n==null&&l==null&&r&&k==null)return e1}}c7=e1
if(h.z!=null&&l==null&&r){c8=B.b("(?<![^ ])(?:(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))(?![^ ])",!0,!1).q(e4)
if(!(c8==null)){v=c8.b[1]
v.toString
v=A.zU(v)
c7=v}}v=B.b("\\b(?:income|money in|i got that|i received that|a refund|refunded)\\b",!0,!1)
c9=v.b.test(e4)&&u
v=B.b("\\b(?:an? expense|money out|i spent that)\\b",!0,!1)
d0=v.b.test(e4)&&u
v=B.b("\\bround(?:ed)?(?: (?:it|that))?(?: up)?$",!0,!1)
d1=v.b.test(e4)
if(!(!r||p!=null||n!=null||l!=null||k!=null||b2!=null||b3!=null||c9||d0||d1||c7!=null||!s))return e1
if(a2.length!==0&&b2==null&&b3==null&&!u&&j.length===0&&k==null)return e1
e0.p6(e3)
for(v=e3.length,t=k==null,j=!t,a9=n!=null,b0=l!=null,b1=p!=null,b4=c7!=null,s=!s,b7=Math.abs(a4),b9=a5!==0,c2=-b7,d2=e0.a,d3=d2.d,d4=b3!=null,d5=b2==null,d6=!d5,d=0;d<e3.length;e3.length===v||(0,B.o)(e3),++d){a0=e3[d]
if(a3)if(b9){d7=a0.a
a7=Math.abs(d7)+a5
if(a7<=0)a0.e=!1
else{d8=Math.abs(a7)
a0.a=d7<0?-d8:d8}d7=B.b("\\btip\\b",!0,!1)
if(d7.b.test(e4))a0.go=a5}else a0.a=a0.a<0?c2:b7
if(s&&a0.z!=null){d9=a0.z
a0.z=new B.f5(d9.a,d9.b,d9.c,m,d9.e)}if(b4&&a0.z!=null){d7=a0.z
d7.toString
d7=d7.QD(B.ah(2024,1,c7,0,0,0,0),d2.gr6())
a0.z=d7
a0.d=d7.c}if(d1&&r){d7=Math.abs(C.h.eZ(Math.abs(a0.a)/100)*100)
a0.a=a0.a<0?-d7:d7}if(a0.at)continue
if(b1){d7=p.w
d7=d7===0?d3:B.ah(B.K(d3),B.U(d3),B.aa(d3)-d7,12,0,0,0)
a0.d=d7
d8=a0.z
if(d8!=null)a0.z=d8.QD(d7,d2.gr6())}if(b0)if(l.y){a0.z=null
a0.d=d3}else{d7=l.x
a0.z=d7
a0.d=d2.Vj(d7,0)}if(a9)if(a0.x!=null&&a0.w!=null){d7=B.b("\\b(?:from|out of) @",!0,!1)
if(d7.b.test(e4)||n.a===a0.x){d7=n.a
if(d7===a0.x)a0.x=a0.w
a0.w=d7}else{d7=n.a
if(d7===a0.w)a0.w=a0.x
a0.x=d7}}else a0.ax=n.a
if(j)d2.Zp(a0,k)
if(!(a0.x!=null&&a0.w!=null)){if(d6){a0.b=b2.a
a0.y=null
a0.f=a0.Q=!1
a0.as=null}if(d4&&b3.length!==0)a0.c=b3
if(d4&&d5&&a0.y==null&&t&&A.dd(a2).length!==0)a0.b=null}if(c9)a0.a=Math.abs(a0.a)
if(d0)a0.a=-Math.abs(a0.a)}return new A.kx(B.ef(e3,B.A(e3).c),C.j)},
a8f(d,e,f,g){return this.Um(d,e,f,g,!1)},
aF1(d,e,f,g){return this.Um(d,e,f,!1,g)},
aF0(d,e,f){return this.Um(d,e,f,!1,!1)},
mk(d){var w,v,u,t=B.c([],x.U),s=d.z
if((s==null?null:s.a)!==C.bn)for(s=d.c.toLowerCase().split(" "),w=s.length,v=0;v<w;++v){u=s[v]
if(u.length!==0)t.push(A.oT(u,u))}return t},
Z3(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null
if(B.b("^(?:(?:of (?:that|which|it)|including|that includes|which includes|it included|from that) (?:about )?\\$?\\d+|\\$?\\d+ (?:of (?:that|which|it|those)|from that)) ?(?:(?:was|were|is|went|goes|for|on|to|a|the) )*(.+)$",!0,!1).q(d)==null){w=B.b("^of (?:that|which|it) (?:[a-z][^ ]* ){1,3}\\$?\\d+$",!0,!1)
w=!w.b.test(d)}else w=!1
if(!w)w=e.x!=null&&e.w!=null
else w=!0
if(w)return j
w=this.c
v=B.A(w).i("n<1>")
u=B.a3(new B.n(w,new A.bF5(),v))
if(u==null||new B.n(w,new A.bF6(),v).gt(0)>1)return j
v=B.c([],x.U)
for(t=w.length,s=0;s<w.length;w.length===t||(0,B.o)(w),++s){r=w[s]
if(r.a===D.ak)v.push(r)}w=this.a
q=w.fe(u,v)
if(q<=0||q>=Math.abs(e.a))return j
t=B.b("\\btips?\\b",!0,!1)
if(t.b.test(d)){e.go=q
return new A.kx(B.aG([e],x.a),C.j)}p=w.a.pe(v)
o=p.a
n=p.b
t=o==null
if(t&&n.length===0)return j
m=x.R
this.p6(B.c([e],m))
e.bq(Math.abs(e.a)-q)
l=e.a<0?-q:q
t=t?j:o.a
k=new E.aN(l,t,n,e.d,w.Vi(v),j,j,j,!1,!1,e.ax)
k.as=p.c
return new A.kx(B.aG([e],x.a),B.c([k],m))}}
A.Gs.prototype={
gj5(){var w=this.ch
return w===$?this.ch=new A.aGJ(this.a):w},
aU(d,e,f){return A.zF(this,d,e,f==null?new B.Z(Date.now(),0,!1):f).iY()},
FI(d,e){return this.aU(d,e,null)},
BV(d,e){var w,v,u
if(d.length===0)return!1
w=B.c([],x.R)
for(v=d.length,u=0;u<d.length;d.length===v||(0,B.o)(d),++u)w.push(d[u].aT())
w=this.FI(w,e).c
return w.gaD(w)},
eW(d){var w=A.cX(d).a
if(C.b.A(w,new A.aHY())||new B.n(w,new A.aHZ(),B.A(w).i("n<1>")).gt(0)>=9)return!1
return A.dd(w).length!==0||this.jY(d).a!=null},
cW(d){return this.jY(d).a},
jY(d){var w=this.pe(A.cX(d).a),v=w.a,u=w.b,t=v==null?null:v.a
return new B.d(t,u.length===0?null:u.toLowerCase())},
ve(d,e){var w=this.gj5().nx(d)
w=w==null?null:w.a
return w==null?this.jY(d+" "+e).a:w},
qW(d){var w,v=A.cX(d)
this.Hj(v)
w=v.a
w=B.a3(new B.n(w,new A.aI4(),B.A(w).i("n<1>")))
return w==null?null:w.z.a},
gY0(){var w,v=this,u=v.CW
if(u===$){w=new A.aHS(v).$0()
v.CW!==$&&B.aC()
v.CW=w
u=w}return u},
ga2f(){var w,v,u=this.b
if(u.length===0)u=null
else{w=B.A(u).i("n<1>")
v=B.a3(new B.n(u,new A.aI_(),w))
w=v==null?B.a3(new B.n(u,new A.aI0(),w)):v
u=w==null?C.b.gE(u):w}return u},
gb9x(){var w=B.a3(J.bK(this.gY0(),new A.aHU()))
return w==null?null:w.b},
gSF(){var w=B.a3(J.bK(this.gY0(),new A.aI5()))
w=w==null?null:w.b
if(w==null){w=this.b
w=B.a3(new B.n(w,new A.aI6(),B.A(w).i("n<1>")))}return w},
Hj(d){var w,v,u,t,s,r,q=this.b
if(q.length===0)return
for(w=J.a0(this.gY0());w.k();){v={}
u=w.gu()
v.a=v.b=null
t=v.b=u.a
v.a=u.b
s=B.f2(t)
u=B.b("^(?:cash|paypal|pay pal|savings account|checking|checking account|current account|credit card)$",!0,!1)
r=u.b.test(t)||C.b.A(q,new A.aI2(v))?B.b("(?<![^ ])(?:"+("(?:my |the |our |a )?"+s)+")(?![^ ])",!0,!1):B.b("(?<=(?:^| )(?:with|by|in|from|to|into|onto|on|via|using|through|out of|off|of|and|between|paid|was|is|it|not|both|all|them|actually|rather|then|,|\\.|!|@|^) (?:my |the |our |a )?)"+s+"(?= |$)",!0,!1)
d.bU(r,new A.aI3(v,d))}},
pe(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=B.A(d),h=new B.el(new B.n(d,new A.aHV(),i.i("n<1>")),new A.aHW(),i.i("el<1,i>")).a8(0," "),g=A.Gm(A.dd(d),d),f=A.uU(d),e=A.e10(f)
i=this.gj5()
w=i.Ha(h)
if(w!=null)return new B.aP(w,g==null?e:A.cW8(g,w),j)
for(v=f.length,u=this.a,t=B.A(u).i("n<1>"),s=g==null,r=!s,q=0;q<f.length;f.length===v||(0,B.o)(f),++q){p=f[q]
o=B.a3(new B.n(u,new A.aHX(p),t))
if(o!=null)n=!r||g.c===p.c
else n=!1
if(n)return new B.aP(o,!r||f.length===1?"":A.cW8(g,o),j)}for(v=u.length,t=" "+h+" ",q=0;q<u.length;u.length===v||(0,B.o)(u),++q){o=u[q]
m=o.b.toLowerCase()
n=!1
if(!o.r)if(B.ep(m," ",0))n=B.ep(t," "+m+" ",0)
if(n){if(r){i=g.c
i=B.ep(m,i,0)}else i=!0
l=i?"":g.d
i=B.B(l,"_"," ")
return new B.aP(o,i.length===0?i:i[0].toUpperCase()+C.c.a7(i,1),j)}}if(s)return new B.aP(j,e,j)
k=i.a18(g)
o=k.a
return new B.aP(o,A.cW8(g,o),k.b)}}
A.c7Y.prototype={
dw(d,e){var w,v,u=this,t=$.ddA.h(0,d)
if(t==null){t=B.b(d,!1,!1)
$.ddA.m(0,d,t)}w=t.q(u.b)
if(w==null)return!1
e.$1(w)
t=C.c.de(u.b,w.b.index,w.gbk()," , ")
v=B.b("\\s+",!1,!1)
u.b=B.B(t,v," ");++u.ch
return!0},
aJ4(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0="^\\W*(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) paid (?:for )?(?:the |a )?",a1="\\b(?:my |the )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:other )?(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them)) and (?:i|me)\\b",a2=y.c,a3="[.,]+$"
e.dw("\\b(?:(?:which |it )?(?:was |were |is |are )?(?:normally|originally|usually|regularly)(?: (?:costs?|was|were|priced at))?|reduced from|marked down from|down from|instead of|list price|full price)(?: (?:the )?(?:normal|usual|original|regular))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c8_(e))
if(e.c==null)e.dw("([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:normally|originally|usually|full price|before)\\b",new A.c80(e))
e.dw("\\b(?:it was )?buy (?:one|two|three|\\d) get (?:one|two|\\d) free(?: on)?",new A.c81(e))
w=B.b("^[^\\d]*\\d.*(?:sale|make it|(?:got|bought) (?:it|them) for)",!1,!1)
v=e.b
if(w.b.test(v))e.dw("\\b(?:(?:it|is|was|but|now|and|got|i) )*(?:on sale (?:for|at)|(?:told|asked) (?:him|her|them) to make it|(?:got|bought) (?:it|them) for) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c8c(e))
e.dw("\\b(?:(?:with|got|get|at|and|for|on|had|minus|less|a|an|the|i|another|extra) )*(\\d{1,2}) ?(?:percent|%) (?:(?!(?:tip|tax|each|of)\\b)[a-z]+ ){0,2}?(?:off|discount|code|card|coupon|voucher|reduction|cheaper|less|reduced)(?: (?:with|for|on|of|from)(?: (?:it|that|the code|the app|the sale))?)?",new A.c8n(e))
e.dw("\\b(?:(?:with|got|and|at|a|it was|was) )*(?:minus|less|discounted|reduced|discount(?: of)?|cut|knocked down)(?: by)? (\\d{1,2}) ?(?:percent|%)",new A.c8y(e))
e.dw("\\b(?:(?:for|at|was|were|got|it) )*half (?:price|off)(?: (?:on|for))?",new A.c8J(e))
e.dw("\\b(?:(?:plus|with|and|a|gave|added|left|i) )*(\\d{1,2}) ?(?:percent|%) tip",new A.c8S(e))
e.dw("\\b(?:(?:with|at|for|got|and|a|one) )*((?:half|third|quarter|fifth)) off(?: (?:on|of))?",new A.c8T(e))
e.dw("\\b(?:i )?(?:paid )?two thirds(?: of(?: (?:it|that))?)?",new A.c8U(e))
w=B.b("\\d.*\\d",!1,!1)
v=e.b
if(w.b.test(v))e.dw("\\b(?:(?:and|plus|with|then|i|another|extra|a|added|gave|left|paid) )*(?:tipped(?: (?:him|her|them))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))|([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:for |of |in )?(?:the )?(?:tip|delivery(?: fee)?|shipping|postage|service(?: (?:charge|fee))?|booking fee|fees))",new A.c8V(e))
e.dw("\\b(?:and |but |so )?i only had (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: so)?",new A.c82())
if(!e.dw("\\b(?:(?:with|used|using|had|have|got|and|minus|less|a|an|my|the|i|we|there was) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:in |of |worth of |(?:student|member|staff|family|loyalty) )?(?:gift card|voucher|coupon|discount|rebate|(?:store )?credit|promo code|credit note)(?!(?: (?:for|of|worth|saved me|took off|took|covered|paid|was))+ \\D?\\d)(?: (?:on|for|off|from|at)(?= ))?",new A.c83(e)))if(!e.dw("\\b(?:(?:with|used|using|had|have|got|and|minus|less|a|an|my|the|i|we|there was) )*(?:gift card|voucher|coupon|discount|rebate|(?:store )?credit|promo code|credit note)(?: (?:for|of|over|worth|saved me|took off|took|covered|paid|was))* ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: off)?(?: (?:on|for|off|from)(?= ))?",new A.c84(e)))e.dw("\\b(?:(?:with|got|and|minus|less|a|i|we|they|knocked|took) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:off|cheaper|knocked off|taken off|cash ?back)(?: (?:it|that|the price|with [a-z ]+))?",new A.c85(e))
e.dw("\\b(?:and |my |the )*change from (?:a |the )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) was ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c86(e))
e.dw("\\b(?:(?:and|i|got|with|had|received|they|gave|me|the|was) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:back|change|in change|as change)(?: from (?:them|the cashier))?(?= |,)",new A.c87(e))
if(e.f==null)e.dw("\\b(?:(?:and|i|with|the|my) )*(?:got back|change(?: was| of)?) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c88(e))
if(e.f!=null)if(!(e.dw("\\bfrom (?:the |a |my )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:note|bill))?(?: (?:that )?i gave(?: them)?)?(?: (?:at|for|in))?",new A.c89(e))||e.dw("\\b(?:(?:and|i|we) )*(?:gave|paid with|handed(?: over)?|paid|put down)(?: (?:them|him|her|the cashier|the driver))?(?: with)?(?: a)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:note|bill))?(?: (?:for|at|on))?",new A.c8a(e))))return d
w=B.b("^[^\\d]*\\d.*(?:returned|(?:sent|brought|took) back)",!1,!1)
v=e.b
if(w.b.test(v))e.dw("\\b(?:(?:and|but|then|i|we) )*(?:returned|(?:sent|brought|took) back) (?:the |a |an |one |my |some )*[a-z]+(?: [a-z]+)? (?:for|worth|at) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c8b(e))
w=B.b("^[^\\d]*\\d",!1,!1)
v=e.b
if(w.b.test(v))e.dw("\\b(?:(?:and|but|then|i|we) )*(?:returned|sent|brought|took|gave) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: worth)? of (?:it|that)(?: back)?",new A.c8d(e))
e.dw("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?|ying)|is paying|cover(?:ed|s)|chipped in|takes|took|reimburse[sd]|gave|gives?|(?:is |are )?giving)(?: me)?(?: back)? (?:a |one )?((?:half|third|quarter|fifth))(?: (?:of (?:it|that)|back))*(?= |,)",new A.c8e(e))
e.dw("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?|ying)|cover(?:ed|s)?|reimburses?|reimbursed) (\\d{1,2}) ?(?:percent|%)(?: of (?:it|that))?",new A.c8f(e))
e.dw("\\b(?:and |but )?i(?: only)? (?:paid|pay|cover|covered) (\\d{1,2}) ?(?:percent|%)(?: of (?:it|that))?",new A.c8g(e))
e.dw("\\b(?:and |but )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: of (?:it|that))? (?:was|is|were|are) for (?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?)[ ,]+(?:(?:and|but|who) )?(?:she |he |they )?(?:will )?(?:pa(?:id|ys?)|gave|gives?|owes?)(?: (?:me|it|that))*(?: back)?",new A.c8h(e))
u=B.b("\\b(?:there were )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of them\\b",!1,!1).q(e.b)
if(u!=null){e.dw("\\b(?:and |but )?(?:they )?each(?: of them)? (?:gave|paid|sent|gives|pays|owes?|owe) me (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: back)?",new A.c8i(e,u))
if(e.ax)e.dw("\\b(?:there were )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of them\\b",new A.c8j())}e.dw("\\b(?:and |but )?(?:my )?[a-z]+(?:'s|\u2019s) (?:half|share|part|third|portion) (?:is|was|came to|comes to) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c8k(e))
e.dw("\\b(?:and |but )?(?:my )?(?!(?:i|we|it|that|and)\\b)[a-z]+ and (?:my )?(?!(?:i|me|it)\\b)[a-z]+ (?:(?:both |each )(?:ow(?:e|ed)|gave|paid|pay|give|sent)(?: me)? (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:each|apiece|back))*|(?:ow(?:e|ed)|gave|paid|pay|give|sent) me (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:each|apiece))(?= |,)",new A.c8l(e))
w=B.b("^[^\\d]*\\d.*\\bsold\\b",!1,!1)
v=e.b
if(w.b.test(v))e.dw("\\b(?:and |but |then |i )*sold (?:one|a|the|my|two)(?: [a-z]+){0,3} for ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c8m(e))
for(t=0;t<3;++t)if(!e.dw("\\b(?:(?:and|but|with|then) )*(?:(my |our |the )?(?:other )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)|each)(?: of)? ?(?:my |other )?(?:(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them)) )?|(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) |(?<=, *)[a-z]+ and [a-z]+ (?:(?:each|both) )?)(?:(?:is|are|will|has|have|already|both|each|all|then) )*(?:pa(?:id|ys?|ying)|cover(?:ed|s|ing)?|g[ai]v(?:es?|ing)|sent|sends|chip(?:s|ped)? in|chipping in|ow(?:es?|ed)|puts? in|threw in|throws in|contribut(?:ed|es?)|venmoed|transferred|took(?: over)?|takes|got|had)(?: me)?(?: back)?(?: (?:for|her|his|their))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))((?: (?:back|each|apiece|of it|of that|himself|herself|themselves|towards it|for (?:it|that|his|hers|theirs|her|their part)|back to me|(?:in |by |on )?(?:cash|paypal|venmo)))*)(?= |,)",new A.c8o(e)))break
e.dw("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?)|cover(?:ed|s)?|g[ao]t|takes|took) the (?:rest|other half|remainder|difference)",new A.c8p())
e.dw("\\b(?:and |but )?(?:my )?(?!i\\b)[a-z]+ the rest(?= |,)",new A.c8q())
e.dw("\\b(?:and |but )?(?:the rest|the other half) (?:is|was|are|were)? ?(?:paid by|covered by|on|for|from)? ?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?)$",new A.c8r())
w=B.b(a0,!1,!1)
v=e.b
if(w.b.test(v))if(e.dw("\\b(?:and |but |so )?i (?:gave|paid|sent|owe) (?:her|him|them)(?: back)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: back)?",new A.c8s(e)))e.dw(a0,new A.c8t())
e.dw("\\b(?:i )?(?:only )?(?:paid|owe|covered) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) of (?:the |a |that )(?=[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c8u(e))
if(!e.dw("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?\\bmy (?:own )?(?:share|part|portion|bit|cut|half|third|quarter|fifth)(?: of (?:it|that|the (?:bill|total)))?(?: (?:is|was|came to|comes to|of|only|just|about))* ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c8v(e)))if(!e.dw("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:of (?:it|that|them) )?(?:(?:is|was|were|are) )?(?:mine|for me|my (?:share|part|half|portion|bit|cut))\\b",new A.c8w(e)))if(!e.dw("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?\\bi(?:'m| am)? (?:(?:only|just|then|actually) )*(?:ow(?:ed?|ing)|pay(?:ing)?|paid|cover(?:ed|ing)?|put in|chipped in|contributed|had to pay)(?: (?:only|just))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:of (?:it|that)|for (?:it|mine)|towards it|for my (?:part|share)))?(?= ,|,| of the| $)",new A.c8x(e)))e.dw("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:each|apiece|a head|per head|a person|per person|for each(?: of us)?)\\b",new A.c8z(e))
if(e.d==null){w=B.b("\\b(?:dutch|split|own)\\b",!1,!1)
v=e.b
w=w.b.test(v)}else w=!1
if(w)e.dw("\\bmy (?:own )?(?!share|part|half)[a-z]+ (?:was |is )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?= |,)",new A.c8A(e))
if(e.d==null)e.dw("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?(?:\\b(?:i(?:'m| am)? (?:(?:only|just) )*(?:pa(?:id|y|ying)|cover(?:ed|ing)?|ow(?:e|ed)|had) )?(?:my |a |one |the |only )*(?<!(?:every|each|per|the|1) )((?:half|third|quarter|fifth))(?! (?:an?|past|hour|price|time|day|one|month|week|pounds?|kilos?|liters?|dozen|bottle|groceries)\\b)(?: (?:of (?:it|that)|(?:is|was) mine|each|for me|is me|was me|of (?:the|that|a|this|our)(?= )))?(?= |,)|\\bwent halves(?: on)?)",new A.c8B(e))
e.dw(a1,new A.c8C(e))
e.dw("(?:^|,)[ ,]*(?:my )?(?!i\\b)[a-z]+,? (?:my )?[a-z]+,? and i(?= (?:split|shared?|halved|are s))",new A.c8D(e))
e.dw("\\b(?:split |shared )?(?:between|among) (?!(?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\b)((?:(?:me|us|my|[a-z]+),? (?:and )?){2,5})(?= ,|$)",new A.c8E(e))
e.dw("\\b(?:and |but )?(?:(?:just|only) my (?:share|part|half)|i (?:only |just )?paid for (?:me|myself)(?: only)?|(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:already )?(?:paid|pays|will pay|gave|sent)(?: me)?(?: back)? (?:hers|his|theirs|(?:his|her|their) (?:share|part|half)))(?= |,)",new A.c8F(e))
for(w=["\\b(?:for |by |between |among |with )?(?:the |all )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of us(?: (?:went|were there|shared(?: it)?|split(?: it)?|had|ate|got))?","\\b(?:split|divided?|shared?)?(?: it| that)?(?: (?:evenly|equally))? ?(?:between|among|by|across|into) (?:the )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?! and)(?: (?:ways|parts|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))))?\\b","\\b(?:split|divided?|shared?)?(?: it| that)? ?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))[ -]ways?\\b","\\b(?:and )?(?:we were|there were|we are) ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?: (?:people|persons|there))?(?: (?:at|for)(?= ))?"],v=w.length,s=0;s<v;++s)if(e.dw(w[s],new A.c8G(e)))break
e.dw("\\b(?:(?:and|we|i|i'm|we're|are|will|were|was|went|go|going|together|it|that) )*(?:split(?:ting)?|shar(?:ed?|ing)|halved?|halving|divided?|dutch|fifty fifty|50 50|50/50|in half|halves|went in(?= on)|going in|together(?= with))\\b(?: (?:it|that|the bill|the cost|this|on(?= )))?(?: (?:evenly|equally|fairly|in half|down the middle|fifty fifty|50 50|50/50))?",new A.c8H(e))
w=e.CW
if(w!=null&&e.z>2){e.x=e.x+w*(e.z-2)
e.z=0
e.as=!0}e.dw("(?:^|,|(?<=\\d ))[ ,]*((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:players|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))(?:,? (?:equal shares|equally|each the same)))(?= |,)",new A.c8I(e))
if(e.Q){e.dw("\\bfor ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?: (?:people|persons))?(?= (?:was|is|came|cost)|,| ,)",new A.c8K(e))
if(!e.dw("\\b(?:with|between) (?:my |the |our )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:other |of my )?(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))",new A.c8L(e)))if(!e.dw("\\b(?:with|between) (?:me,? )?(?:my )?(?!(?:paypal|card|cash|credit|debit|a|an|the)\\b)[a-z]+(?:,? (?:and )?(?:my |me\\b)?(?!(?:paypal|card|cash)\\b)[a-z]*)?(?= ,|,| $| the | a | an )",new A.c8M(e)))if(!e.dw(a1,new A.c8N(e)))if(!e.dw("(?:^|,)[ ,]*(?:my )?[a-z]+ and (?:i|me)\\b",new A.c8O(e)))e.dw("(?:^|,)[ ,]*(?:my )?[a-z]+,? (?:my )?[a-z]+,? and (?:i|me)\\b",new A.c8P(e))
if(e.z===0&&!e.as)e.z=2}if(e.ch===0)return d
w=!1
if(e.y<1)if(e.c==null)if(!e.as){w=$.dK3()
w=w.b.test(e.a)}if(w)return d
if(e.as||e.d!=null)e.dw("\\bfor (?:the )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)|both)(?: of us| people)?(?= |,)",new A.c8Q())
w=B.b(a2,!1,!1).b7(0,e.b)
r=B.x(w,B.G(w).i("w.E"))
if(r.length<=1){w=B.b("\\d ?(?:percent|%)",!1,!1)
v=e.b
w=w.b.test(v)}else w=!0
if(w)return d
w=e.b
v=B.b(a2,!1,!1)
w=B.B(w,v," ")
v=$.dJX()
w=B.B(w,v," ")
v=B.b("[^a-z&\\x27\u2019 -]",!1,!1)
w=B.B(w,v," ")
v=B.b("\\s+",!1,!1)
q=C.c.T(B.B(w,v," "))
if(q.length===0||q.split(" ").length>5)return d
p=A.dd(A.cX(q).a)
if(p.length===0||new B.n(p,new A.c8R(),B.A(p).i("n<1>")).gt(0)>1)return d
if(e.at){w=B.b("^\\W*(?:\\d+ |two |three |four )?[a-z ]+? (?:at |for )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)) (?:each|apiece)",!1,!1)
w=w.b.test(e.a.toLowerCase())&&r.length!==0}else w=!1
if(w)return d
if(r.length===0)o=C.o
else{w=B.c([],x.s)
for(v=[C.c.P(e.b,0,C.b.gU(r).b.index),C.c.a7(e.b,C.b.gU(r).gbk())],n=v.length,s=0;s<n;++s){m=B.a3(A.dd(A.cX(v[s]).a))
m=m==null?d:B.a3(m.e.a)
if(m!=null)w.push(m)}o=w}if(o.length>1&&o[0]!==o[1])return d
w=new A.c8W(q)
l=!1
if(r.length!==0){v=B.b("[a-z]",!1,!1)
n=C.b.gU(r).b[0]
n.toString
if(v.b.test(n)){v=C.b.gU(r).b[0]
v.toString
v=C.h.S(A.bs(C.c.F(v,B.b(a3,!1,!1),"")),100)===0
l=v}}if(r.length===0)k=d
else if(l){v=C.b.gU(r).b[0]
v.toString
v=A.bs(C.c.F(v,B.b(a3,!1,!1),""))
k=v}else{v=C.b.gU(r).b[0]
v.toString
v=w.$1(A.bs(C.c.F(v,B.b(a3,!1,!1),"")))
k=v}v=e.e
if(v!=null&&e.f!=null){n=e.f
n.toString
j=v-n}else j=d
v=k==null
i=v?j:k
if(i==null){n=e.c
i=n==null?d:w.$1(n)}n=i==null
if(n)m=e.d==null||e.at
else m=!1
if(m)return d
v=!v
if(v){m=e.c
m=m!=null&&k<w.$1(m)}else m=!1
if(m)e.y=1
m=e.d
if(m!=null){h=w.$1(m)
if(!n&&h>i)return d}else{i.toString
h=i*e.y-e.r-e.x+e.w
w=e.z
if(w>1&&!e.as)h/=w}if(h<=0)return d
g=e.cx
if(g!=null&&v)h=g
w=!1
if(v)if(Math.abs(h-k)<0.005)if(!e.ay)w=e.f==null||B.b(a2,!1,!1).b7(0,e.a).gt(0)<2
if(w)return d
f=h>=70&&h<=250?C.c.F(q,B.b("^(?:pair )?boots$",!1,!1),"pair of boots"):q
return f+" "+C.h.ar(h,2)}}
A.OI.prototype={
b_B(d,e,f,g){var w,v,u,t,s,r=null,q=B.aB(e),p=!0
if(q!=null)if(q.e)p=q.x!=null&&q.w!=null||q.z!=null
if(p)return r
w=$.dkq().q(f)
p=!0
if(w!=null)if(A.d7O(q.c)){p=w.b[2]
p.toString
p=A.d7O(p)}if(p)return r
p=w.b
v=p[1]
v.toString
u=d.aU(e,v,g)
v=u.a
t=B.aB(v)
if((t==null?r:t.z)==null)return r
p=p[2]
p.toString
s=this.Ly(d,v,p,g)
p=B.bq(u.c,x.a)
p.C(0,s.c)
return new B.I(s.a,s.b,p)},
b5z(d,e,f){var w,v,u,t,s,r,q=this
if(q.di.length===0){w=$.l8()
v=q.b8
w=w.b.test(v)||J.aD(e.b)!==1}else w=!0
if(w)return!1
w=B.b("^\\W*[a-z]",!1,!1)
if(!w.b.test(f))return!1
u=A.cX(q.b8).a
t=A.cX(f).a
w=!0
if(C.b.A(A.dd(u),new A.aJ5()))if(C.b.A(A.dd(t),new A.aJ6())){w=B.x(u,x.F)
C.b.C(w,t)
w=C.b.A(A.dd(w),new A.aJ7(u))}if(w)return!1
s=d.eW(q.b8)?d.cW(q.b8):null
r=J.us(e.b)
w=!1
if(s!=null){v=r.b
if(v!=null)if(r.c.length!==0)w=!(r.x!=null&&r.w!=null)&&s!==v}return w},
eS(){var w=this,v=A.a7y()
v.K7(w)
v.en=w.en
v.jC=w.jC
v.jD=w.jD
v.oo=w.oo
v.ni=w.ni
v.j2=w.j2
return v},
K7(d){var w,v,u,t,s=this
s.by=d.by
s.f1=d.f1
s.P9=d.P9
s.hK=d.hK
s.fD=d.fD
s.dl=d.dl
s.jS=d.jS
s.lr=d.lr
w=B.x(d.im,x.S)
s.im=w
s.ls=d.ls
s.jT=d.jT
s.nj=d.nj
s.lt=d.lt
s.nk=d.nk
s.lS=d.lS
s.kn=d.kn
s.nl=d.nl
s.mA=d.mA
s.nm=d.nm
s.jE=d.jE
s.mB=d.mB
s.h5=d.h5
s.iE=d.iE
s.jF=d.jF
s.e3=d.e3
s.bL=d.bL
s.dL=d.dL
s.os=d.os
s.mE=d.mE
s.iS=d.iS
s.or=d.or
s.oq=d.oq
s.mD=d.mD
s.op=d.op
s.mC=d.mC
s.nn=d.nn
s.bh=d.bh
w=B.c([],x.R)
for(v=d.f6,u=v.length,t=0;t<v.length;v.length===u||(0,B.o)(v),++t)w.push(v[t].aT())
s.f6=w
w=B.x(d.dC,x.N)
s.dC=w
s.fi=d.fi
s.hi=d.hi
s.f0=d.f0
s.da=d.da
s.d6=d.d6
s.BC=d.BC
s.BD=d.BD
s.b8=d.b8
s.di=d.di
s.eg=d.eg
s.hM=d.hM
s.hL=d.hL
s.i0=d.i0},
ak3(d){var w,v,u,t=this
if(t.j2==null||t.oo.length===0||t.en.length===0)return!1
w=t.oo+" "+t.en
if(w.length+d.length>160)return!1
if(A.bZR(w,d))return!0
v=$.l8()
u=t.oo
v=v.b
if(v.test(u)){u=t.en
v=v.test(u+" "+d)}else v=!1
if(v)return!1
return A.cZb(w,d,t.ni.length===0)},
dF(d,e,f,g){var w,v,u,t,s=this.aTH(d,e,f,g),r=C.c.T(this.P9+" "+f),q=B.c([],x.R)
for(w=J.a0(s.a);w.k();){v=w.gu()
if(v.e&&v.fr.length===0)q.push(v)}for(w=q.length,v=w===1,u=0;u<w;++u){t=q[u]
t.fr=t.a>0||v?r:" "}if(w===0){q=s.c
q=q.ga2(q)}else q=!1
this.P9=q?r:""
return s},
Hw(d,e,f){return this.dF(d,e,f,null)},
aTH(a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=$.dkG().q(a3)
if(a0==null)w=d
else{a0=a0.b[1]
w=a0==null?d:a0.toLowerCase()}if(w!=null){a0=B.H(x.a)
for(v=J.a0(a2);v.k();){u=v.gu()
t=!1
if(u.e)if(u.y==null){t=u.as
t=(t==null?d:t.toLowerCase())===w}if(t)a0.D(0,u)}if(a0.a!==0){for(v=B.c1(a0,a0.r,a0.$ti.c),u=v.$ti.c;v.k();){t=v.d
if(t==null)t=u.a(t)
t.y=t.as
t.b=t.as=null
t.f=!1}return new B.I(a2,C.j,a0)}}s=A.e0Q(a3)
a0=x.R
v=B.c([],a0)
for(u=J.aX(a2),t=u.gH(a2);t.k();){r=t.gu()
if(r.e&&r.a!==0)v.push(r)}if(s!=null&&v.length!==0){q=s.a?v:B.c([C.b.gG(v)],a0)
for(a0=q.length,v=s.b,p=0;p<q.length;q.length===a0||(0,B.o)(q),++p){o=q[p]
n=E.wU(v)
u=o.ch=n.a
if(!n.b)o.f=!0
m=Math.abs(o.a)
if(m<1e4)if(!C.eb.aa(u)){u=C.bf.h(0,u)
u=C.bR.j(0,u==null?"":u)}else u=!0
else u=!1
if(u){u=Math.abs(m*100)
o.a=o.a<0?-u:u}}return new B.I(a2,C.j,B.bq(q,x.a))}if(e.f1.length!==0){v=$.axa()
if(v.b.test(a3))return new B.I(a2,C.j,B.H(x.a))
l=A.e8N(e.f1,a3)
e.f1=""
if(l!=null){v=$.l8()
if(!v.b.test(l)){e.f1=l
return new B.I(a2,C.j,B.H(x.a))}a3=l}}if(A.e8O(a3,B.aB(a2))){e.f1=a3
return new B.I(a2,C.j,B.H(x.a))}k=A.e0R(a3)
a0=B.c([],a0)
for(v=u.gH(a2);v.k();)a0.push(v.gu().aT())
v=k==null
j=v?d:k.a
if(j==null)j=a3
i=$.dDX().q(j)
t=!1
if(u.gaD(a2))if(i!=null){r=i.b
if(r[1].length!==0||C.c.j(r[2].toLowerCase()," and ")){t=r[2]
r=t
r.toString
t=C.c.j(r," ")&&$.F9().aa(t.toLowerCase())}}if(t)j="then "+B.e(i.b[2])
if(u.gaD(a2)){u=$.dDW()
u=u.b.test(j)}else u=!1
if(u)return new B.I(a2,C.j,B.H(x.a))
h=B.aB(a2)
$.cZ4=A.dd0(h)
$.dd2=h!=null&&h.e&&h.a>0
g=A.e8P(j)
if(g!=null&&e.aVh(a1,a2,j,g,a4))j="make it "+g
f=e.ai_(a1,a2,j,a4)
if(f==null)f=e.DR(a1,a2,j,a4)
if(!v)k.Qe(a0,f.a)
A.e0P(a0,f)
return f},
aVh(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n=this,m=B.aB(e),l=!0
if(m!=null)if(m.e)if(!(m.x!=null&&m.w!=null))if(!n.ls){l=$.l8()
w=n.en
if(!l.b.test(w)){l=n.en
w=B.b("\\d",!1,!1)
l=!(!w.b.test(l)&&A.dd4(l))}else l=!1}if(l)return!1
v=A.bs(g)*100
u=Math.abs(m.a)
if(v*3<u||v>u*3)return!1
l=J.aX(e)
t=l.cc(e,0,new A.aII(),x.S)
if(l.gt(e)>1&&Math.abs(v-t)<t*0.03)return!1
s=n.eS()
w=B.c([],x.R)
for(r=l.gH(e);r.k();)w.push(r.gu().aT())
q=s.ai_(d,w,f,h)
if(q==null)q=s.DR(d,w,f,h)
r=q.b
p=J.am(r)
if(p.ga2(r)){o=q.c
o=o.gt(o)===1}else o=!1
if(o){r=q.c
return r.gU(0)===C.b.gG(w)&&Math.abs(r.gU(0).a)===C.h.a3(v)&&r.gU(0).c!==m.c&&J.aD(q.a)===l.gt(e)}return p.gt(r)===1&&q.c.aJ(0,new A.aIJ(w))&&J.aD(q.a)===l.gt(e)+1},
ai_(d,e,f,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=!0
if(d instanceof A.Gs){w=J.am(e)
if(!w.ga2(e))if(w.gG(e).e)if(!i.ls)if(i.im.length===0)if(!(w.gG(e).c.length===0&&w.gG(e).b==null))if(!w.gG(e).Q)if(!C.b.A($.d3W(),new A.aIL(f))){w=$.d3R()
if(!w.b.test(f)){w=$.d3T()
if(!w.b.test(f)){w=$.d3Z()
if(!w.b.test(f)){w=$.d3X()
if(!w.b.test(f)){w=$.dkv()
if(!w.b.test(f)){w=$.d1e()
w=!w.b.test(f)}else w=!1
if(!w){w=$.l8()
v=i.en
w=w.b
u=!1
if(!w.test(v)){v=$.dkn()
t=i.en
if(!v.b.test(t)){v=$.dko()
u=i.en
v=!v.b.test(u)}else v=u}else v=u
if(!v)if(!A.cZb(i.en,f,i.jC.length===0))if(!i.ak3(f)){if(!w.test(f)){w=$.cTJ()
w=!w.b.test(f)}else w=!1
if(!w){g=$.dkx()
w=C.c.F(C.c.F(C.c.F(C.c.F(C.c.F(C.c.F(C.c.F(C.c.F(A.Eb(f),$.dk7(),""),$.dka(),""),$.dkI(),""),$.cTI(),"bill "),$.dke(),""),$.dkH()," "),$.dkf(),""),$.dkc(),"")
g=g.b.test(w)}}}}}}}}}if(g)return h
g=i.eS()
w=x.R
v=B.c([],w)
for(u=J.aX(e),t=u.gH(e);t.k();)v.push(t.gu().aT())
s=g.DR(d,v,f,a0)
r=u.aJ(e,new A.aIM(s))
q=C.c.T(A.Eb(f))!==C.c.T(f)
p=J.aD(s.a)-u.gt(e)
g=!1
if(r)if(p>0)g=!(q&&p>1)
if(g)return h
o=A.a7y()
n=o.DR(d,C.j,C.c.F(f,$.d1c(),""),a0).a
g=J.am(n)
if(g.gt(n)!==1)return h
m=g.gU(n)
l=B.ef(B.c(m.c.toLowerCase().split(" "),x.s),x.N)
g=$.d1e()
k=g.b.test(f)
g=!1
if(r)if(p===0){g=$.l8()
g=!g.b.test(f)||A.dd(A.cX(f).a).length===0}if(g)return h
if(m.a>0){g=$.dkJ()
j=g.b.test(f)}else j=!1
g=m.c
if(g.length===0){if(!j)v=(k||q)&&m.b!=null
else v=!0
v=!v}else v=!1
t=!0
if(!v){v=m.a
if(v!==0)if(!(m.x!=null&&m.w!=null))if(!m.at){t=!1
if(m.b==null)if(v<0){v=$.d1j()
if(v.b.test(g)){g=$.cTI()
g=!g.b.test(f)}else g=!1
if(!g)if(A.dd(A.cX(f).a).length===0){g=$.cTI()
if(!g.b.test(f)){g=$.djZ()
g=!g.b.test(f)}else g=t}else g=t
else g=!0}else g=t
else g=t
g=g||u.A(e,new A.aIN(l))}else g=t
else g=t
else g=t}else g=t
if(g)return h
i.K7(o)
i.en=f
i.jD=null
g=B.x(e,x.a)
g.push(m)
return new B.I(g,B.c([m],w),F.aM)},
DR(a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1={}
a1.a=a4
w=d.en
v=d.jD
u=v!=null
t=!1
if(u)if(A.cZb(w,a4,d.jC.length===0)){if(d.j2!=null){s=d.oo
s=s.length!==0&&A.bZR(s+" "+w,a4)&&!A.bZR(w,a4)}else s=!1
s=!s
t=s}if(u)u=t||d.ak3(a4)
else u=!1
if(u){r=d.jC
if(!t){w=d.oo+" "+w
u=d.j2
u.toString
r=d.ni
v=u}d.j2=null
u=x.R
s=B.c([],u)
for(q=r.length,p=0;p<r.length;r.length===q||(0,B.o)(r),++p)s.push(r[p].aT())
d.K7(v)
d.jD=null
o=d.DR(a2,s,w+" "+A.ddg(a3,a1.a),a5)
s=B.c([],u)
for(q=J.a0(o.a),n=J.am(a3);q.k();){m=q.gu()
l=B.a3(n.aV(a3,new A.aIm(m)))
s.push(l==null?m:l)}u=B.c([],u)
for(q=s.length,p=0;p<s.length;s.length===q||(0,B.o)(s),++p){k=s[p]
if(!n.j(a3,k))u.push(k)}return new B.I(s,u,F.aM)}d.j2=d.jD
d.oo=w
d.ni=d.jC
u=A.a7y()
u.K7(d)
d.jD=u
d.hM=w
d.en=a4
u=x.R
s=B.c([],u)
for(q=J.aX(a3),n=q.gH(a3);n.k();)s.push(n.gu().aT())
d.jC=s
if(q.gaD(a3)){s=$.dIV()
n=a1.a
s=s.b.test(n)}else s=!1
n=!0
if(!s)if(!C.b.A($.d3W(),new A.aIn(a1)))s=q.gaD(a3)&&A.e93(a3,a1.a)
else s=n
else s=n
if(s)return new B.I(a3,C.j,B.H(x.a))
s=$.dkA()
if(s.b.test(w)){s=$.dkb()
n=a1.a
s=s.b.test(n)}else s=!1
if(s)return new B.I(a3,C.j,B.H(x.a))
a1.a=C.c.v(a1.a,$.d1k(),new A.aIo())
s=!1
if(q.gaD(a3)){n=$.d3U()
m=q.gG(a3).c
if(!n.b.test(m)){s=$.dkk()
n=a1.a
s=s.b.test(n)}}if(s)a1.a="and "+a1.a
a4=C.c.v(C.c.v(C.c.F(C.c.F(C.c.F(a1.a,$.dJ_(),""),$.dIL(),""),$.dJm(),"two times "),$.dJe(),new A.aIp()),$.dHU(),new A.aIq())
a1.a=a4
s=$.d3X().q(a4)
j=s==null?a0:s.b[1]
s=B.aB(a3)
i=s==null?a0:Math.abs(s.a)
if(i==null)i=0
if(j!=null&&A.bs(j)*200>i&&A.bs(j)*100<i)a1.a="make it "+j
a4=A.ddg(a3,A.Eb(a1.a))
a1.a=a4
h=C.c.F(a4,$.d45(),"")
if(h.length===0&&q.gaD(a3))return new B.I(a3,C.j,B.H(x.a))
s=$.l8()
if(s.b.test(h))a1.a=h
if(q.ga2(a3)){s=$.dE0().q(a1.a)
s=s==null?a0:s.b[1]
d.hL=s==null?d.hL:s}else{s=$.dEF()
n=a1.a
if(s.b.test(n))d.hL=""}s=a1.a
g=$.dFV().q(s)
k=B.aB(a3)
s=!1
if(g!=null)if(k!=null)if(k.e){s=g.b
n=s[1]
n.toString
n=A.ddd(n)
s=s[2]
s.toString
s=C.h.a3((n-A.bs(s))*100)===Math.abs(k.a)}if(s)return new B.I(a3,C.j,B.H(x.a))
f=d.i0
o=A.e9f(d,a2,a3,a1.a,a5)
if(o==null){u=B.c([],u)
for(s=q.gH(a3);s.k();)u.push(s.gu().aT())
o=d.MA(a2,a3,d.bB,a5)
A.e9g(d,a2,u,o,d.bB)}if(d.i0===f)d.i0=0
if(d.hL.length!==0&&J.dh(o.b)){u=B.a3(a2.aU(C.j,"lunch 1 on "+d.hL,a5).b)
e=u==null?a0:u.d
for(u=J.a0(o.b),s=e!=null;u.k();){q=u.gu()
if(s&&q.z==null)q.d=e}}return o},
MA(b8,b9,c0,c1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=J.am(b9),b6=b5.gt(b9),b7=b4.jS
b4.jS=null
if(b7!=null&&b7.a>=b6)b7=null
w=b4.lr
if(w!=null)w=w>=b6||C.b.A(b4.im,new A.aIP(b6,b9))
else w=!1
if(w){b4.lr=null
b4.im=B.c([],x.t)
b4.ls=!1}v=new A.aJ1(b4,b9)
if(b6>1){w=$.dkr()
w=w.b.test(c0)}else w=!1
if(w){u=b8.aU(b9,"put them together",c1)
b4.b8=""
return u}t=$.dk8().q(c0)
w=b7!=null
if(w&&t!=null&&C.c.j(b7.c.toLowerCase(),"half")){switch(t.b[1].toLowerCase()){case"third":w=3
break
case"quarter":w=4
break
default:w=2
break}s=b5.h(b9,b7.a)
b5=b7.b
s.bq(b5-C.h.a3(b5/w))
b4.jS=b7
return v.$1(B.aG([s],x.a))}r=$.dk_().q(c0)
q=!1
if(r!=null){p=$.cTK()
o=b4.bh
if(!p.b.test(o)){p=r.b[2]
if(!C.c.a9(p.toLowerCase(),"and")){q=p
q.toString
q=!C.b.A(A.dd(A.cX(q).a),new A.aIQ())&&b5.A(b9,new A.aIR())}}}if(q){b5=r.b
n=b4.MA(b8,b9,B.e(b5[1])+" of that was "+B.e(b5[2]),c1)
if(b4.lr!=null){m=b4.MA(b8,n.a,"the rest was "+B.e(b5[3]),c1)
b5=B.bq(n.c,x.a)
b5.C(0,m.c)
return new B.I(m.a,n.b,b5)}return n}if(w){l=b7.a
k=b7.b
j=b7.c
s=b5.h(b9,l)
w=$.cTL()
if(w.b.test(c0)){s.bq(k)
s.go=0
return v.$1(B.aG([s],x.a))}i=$.d1i().q(c0)
h=B.b("[$\xa3\u20ac]?\\d[\\d.,]*|\\b(?:two|three|four|five|six|seven|eight|nine|ten)\\b",!1,!1).q(j)
if(i!=null&&h!=null){g=new A.aJ2()
w=h.b
q=w[0]
q.toString
n=g.$1(q)
q=i.b
p=q[1]
p.toString
m=g.$1(p)
f=n!=null&&m!=null&&m>n*4&&m*100>k*0.6
if(m!=null&&!f){s.bq(k)
s.go=0
p=h.gbk()
q=q[1]
q.toString
e=C.c.de(j,w.index,p,q)
for(w=b5.gH(b9);w.k();){q=w.gu()
q.dy=q===s}u=b8.aU(b9,e,c1)
for(w=b5.gH(b9);w.k();)w.gu().dy=!1
if(J.dr(u.b)){w=u.c
w=w.gt(w)===1}else w=!1
if(w){b4.jS=new B.aP(l,k,e)
return v.$1(B.aG([s],x.a))}}}}f=b4.lr
w=f!=null
if(w){s=b5.h(b9,f)
if(b4.im.length!==0){q=$.cTL()
q=q.b.test(c0)}else q=!1
if(q){t=b5.h(b9,C.b.nE(b4.im))
s.bq(Math.abs(s.a)+Math.abs(t.a))
t.db=null
t.db=t.aT()
t.e=!1
return v.$1(B.aG([s,t],x.a))}d=$.dky().q(c0)
if(d!=null){b5=d.b
w=b5[1]
w.toString
a0=b8.jY(w)
a1=a0.a
a2=a0.b
w=a1!=null
if(w&&a1===s.b)return v.$1(B.H(x.a))
s.db=null
s.db=s.aT()
s.as=s.y=null
if(a2==null){b5=b5[1]
b5.toString}else b5=a2
s.c=A.le(b5)
if(w)s.fA(a1)
else s.b=null
return v.$1(B.aG([s],x.a))}a3=$.dkl().q(c0)
if(a3!=null){q=b4.im
a4=B.a3(new B.aq(q,new A.aIU(b9),B.A(q).i("aq<1,aN>")).mX(0,new A.aIV(a3)))
if(a4!=null){a4.db=null
a4.db=a4.aT()
a4.e=!1
return v.$1(B.aG([a4],x.a))}}q=$.d1g()
if(q.b.test(c0)&&b4.im.length!==0){q=A.cX(c0).a
p=B.A(q).i("n<1>")
a5=B.x(new B.n(q,new A.aIW(),p),p.i("w.E"))
if(a5.length!==1)a6=0
else{q=b4.im
if(C.b.gU(a5).f)p=C.b.gU(a5).d
else{p=C.b.gU(a5).e
p=(p==null?0:p)*100}a6=C.b.cc(q,p,new A.aIX(b9),x.S)}if(a6>0){s.db=null
s.db=s.aT()
s.bq(a6)
return v.$1(B.aG([s],x.a))}}q=$.cTK()
if(q.b.test(c0)){q=$.l8()
q=q.b.test(c0)}else q=!1
if(q)for(q=b5.gH(b9);q.k();){p=q.gu()
p.dy=p===s}}a7=b5.hR(b9,new A.aIY())
if(a7>=0){q=$.dkB()
q=q.b.test(c0)}else q=!1
if(q){b4.lr=a7
b4.im=B.c([],x.t)
b4.ls=!0
return v.$1(B.H(x.a))}q=x.t
p=B.c([],q)
for(b5=b5.gH(b9);b5.k();)p.push(Math.abs(b5.gu().a))
u=b4.aPm(b8,b9,c0,c1)
a8=new A.aIO(u)
b5=B.c([],q)
o=u.a
a9=J.am(o)
l=0
for(;;){if(!(l<b6&&l<a9.gt(o)))break
if(!J.q(a8.$1(l),p[l]))b5.push(l);++l}b0=B.c([],q)
for(b1=u.b,b2=J.am(b1),l=0;l<a9.gt(o);++l)if(b2.j(b1,a9.h(o,l)))b0.push(l)
b3=C.b.A(A.cX(c0).a,new A.aIZ())
if(b4.ls&&w){b2=!1
if(b0.length===1)if(C.b.gU(b0)>=b6)if(b5.length===0){b2=a9.h(o,C.b.gU(b0))
b2=!(b2.x!=null&&b2.w!=null)&&a8.$1(C.b.gU(b0))<a8.$1(f)&&!C.b.A(A.dd(A.cX(c0).a),new A.aJ_())}if(b2){a9.h(o,f).bq(a8.$1(f)-a8.$1(C.b.gU(b0)))
C.b.D(b4.im,C.b.gU(b0))
b5=B.bq(u.c,x.a)
b5.D(0,a9.h(o,f))
return new B.I(o,b1,b5)}if(b3&&b0.length!==0)b4.ls=!1}if(w&&b0.length===0&&b5.length===1){l=C.b.gU(b5)
if(C.b.j(b4.im,l)&&a9.h(o,l).e){a6=a8.$1(f)+p[l]-a8.$1(l)
if(a6>0)a9.h(o,f).bq(a6)
b5=B.bq(u.c,x.a)
b5.D(0,a9.h(o,f))
return new B.I(o,b1,b5)}if(l===f){w=$.d1g()
w=w.b.test(c0)}else w=!1
if(w){a6=C.b.cc(b4.im,a8.$1(l),new A.aJ0(a8),x.S)
if(a6>0)a9.h(o,l).bq(a6)
return u}}w=$.cTK()
if(w.b.test(c0)&&b0.length!==0)if(b5.length===1&&p[C.b.gU(b5)]-a8.$1(C.b.gU(b5))===C.b.cc(b0,0,new A.aIS(a8),x.S)){if(b4.lr!==C.b.gU(b5))b4.im=B.c([],q)
b4.lr=C.b.gU(b5)
w=B.x(b4.im,x.S)
C.b.C(w,b0)
b4.im=w}else if(b5.length===0&&b0.length>1){b4.lr=C.b.gE(b0)
w=x.S
q=b4.im=B.b9(b0,1,null,w).dE(0)
a6=B.b9(q,1,null,B.A(q).c).cc(0,a8.$1(C.b.gE(b0)),new A.aIT(a8),w)
w=$.dkp()
if(w.b.test(c0)&&a6>0)a9.h(o,C.b.gE(b0)).bq(a6)}w=!b3
if(w){q=B.b("\\bhalf\\b",!1,!1)
q=q.b.test(c0)}else q=!0
b1=!1
if(q)if(b0.length===0)if(b5.length===1)if(a9.h(o,C.b.gU(b5)).e){q=$.dk0()
w=q.b.test(c0)||w}else w=b1
else w=b1
else w=b1
else w=b1
if(w)b4.jS=new B.aP(C.b.gU(b5),p[C.b.gU(b5)],c0)
return u},
aPm(a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=$.d1d()
if(!a0.b.test(a3)){a0=!1
if(J.dh(a2)){w=$.l8()
if(!w.b.test(a3))if(!C.c.j(a3.toLowerCase(),"categor")){a0=$.dk2()
a0=a0.b.test(a3)}}}else a0=!0
if(a0)return new B.I(a2,C.j,B.H(x.a))
a0=x.R
w=B.c([],a0)
for(v=J.aX(a2),u=v.gH(a2);u.k();)w.push(u.gu().aT())
if(d.bh.length!==0&&v.gaD(a2)&&d.eg.length!==v.gt(a2)&&d.f6.length===v.gt(a2)&&B.bi(a2,0,x.a).aJ(0,new A.aI9(d))){d.b8=d.bh
d.eg=d.di=w}t=$.dkt().q(a3)
if(t!=null&&C.c.T(d.bh).toLowerCase()===t.b[2].toLowerCase()&&d.f6.length===v.gt(a2)&&v.gt(a2)>1){for(a0=B.bi(a2,0,x.a),w=J.a0(a0.a),a0=a0.b,v=new B.bQ(w,a0);v.k();){u=v.c
u=u>=0?new B.d(a0+u,w.gu()):B.a4(B.aW())
u.b.d=d.f6[u.a].d}d.b8=d.bh=""
a0=t.b
return d.Ly(a1,a2,B.e(a0[1])+" was "+B.e(a0[2]),a4)}u=$.dkw()
if(u.b.test(a3)){u=B.b("\\d\\W*$",!0,!1)
s=d.bh
u=u.b.test(s)}else u=!1
if(u){r=d.bh+" "+a3
w=B.c([],a0)
for(u=d.f6,s=u.length,q=0;q<u.length;u.length===s||(0,B.o)(u),++q)w.push(u[q].aT())
p=a1.aU(w,r,a4)
w=B.c([],a0)
for(u=J.a0(p.a);u.k();){s=u.gu()
o=B.a3(v.aV(a2,new A.aIa(s)))
w.push(o==null?s:o)}d.bh=r
d.b8=""
a0=B.c([],a0)
for(u=w.length,q=0;q<w.length;w.length===u||(0,B.o)(w),++q){n=w[q]
if(!v.j(a2,n))a0.push(n)}return new B.I(w,a0,B.H(x.a))}d.bh=a3
d.f6=w
m=d.b8.length!==0&&d.eg.length===v.gt(a2)&&B.bi(a2,0,x.a).aJ(0,new A.aIb(d))
l=!0
if(!d.d6)if(!d.BC){if(d.BD==null){u=$.l8()
if(!(u.b.test(a3)&&v.A(a2,new A.aIc())))if(d.hK==null)if(d.dC.length===0)if(d.fi.length===0)if(!d.hi)if(!d.dl)if(!d.fD){u=$.a2y()
s=d.by
u=u.b.test(s)||C.c.a9(d.by,"add ")||v.A(a2,new A.aId())}else u=l
else u=l
else u=l
else u=l
else u=l
else u=l
else u=l}else u=l
l=u}p=d.Ly(a1,a2,a3,a4)
u=!1
if(m)if(!l)if(!d.b5z(a1,p,a3))if(!(d.im.length!==0&&J.dg(p.b,new A.aIe())))if(d.dC.length===0)if(d.fi.length===0)if(!d.hi)if(!v.A(a2,new A.aIf())){if(v.gaD(a2)){v=$.a2y()
v=v.b.test(a3)}else v=!1
if(!v){v=d.b8
if(v.length+a3.length<300){s=B.b("\\d\\W*$",!0,!1)
if(s.b.test(v)){v=B.b("^\\W*\\d",!0,!1)
v=v.b.test(a3)}else v=!1
if(!v){v=B.b("^\\W*(?:(?:no|nope|sorry|wait|actually|oops|scratch|delete|remove|undo)\\b|the (?:first|last) (?:two|three|2|3|one)\\b)",!1,!1)
v=!v.b.test(a3)}else v=u}else v=u}else v=u}else v=u
else v=u
else v=u
else v=u
else v=u
else v=u
else v=u
else v=u
if(v){v=B.c([],a0)
for(u=d.di,s=u.length,q=0;q<u.length;u.length===s||(0,B.o)(u),++q)v.push(u[q].aT())
k=a1.aU(v,d.b8+" "+a3,a4)
j=A.e16(d.b8,w)
i=A.d7N(w,p,a3,d.b8,j)
h=A.d7N(d.di,k,d.b8+" "+a3,"",!1)
v=p.b
u=J.am(v)
if(u.ga2(v)){s=p.c
g=s.gaD(s)&&C.b.A(A.cX(a3).a,new A.aIg())}else g=!1
if(!j){f=!1
if(!g){s=$.dkh()
s=s.b.test(a3)}else s=!1
if(!s){s=$.l8()
if(!s.b.test(a3))if(u.ga2(v)){v=p.c
if(!v.ga2(v)){v=C.b.gG(w)
v=v.x!=null&&v.w!=null}else v=!0
if(v){v=$.ax9()
v=!v.b.test(a3)&&!C.b.A(w,new A.aIh(a3))}else v=f}else v=f
else v=f
f=v}else f=!0}else f=!0
if(!(h<i))v=h===i&&f
else v=!0
if(v){d.by=""
d.b8=d.b8+" "+a3
v=B.c([],a0)
for(u=k.a,s=J.aX(u),o=s.gH(u);o.k();)v.push(o.gu().aT())
d.eg=v
v=B.c([],a0)
for(u=s.gH(u),s=x.i;u.k();){o=u.gu()
e=B.a3(new B.n(w,new A.aIi(o),s))
v.push(e==null?o:e)}a0=B.c([],a0)
for(u=v.length,q=0;q<v.length;v.length===u||(0,B.o)(v),++q){n=v[q]
if(!C.b.j(w,n))a0.push(n)}return new B.I(v,a0,B.H(x.a))}}if(m){v=p.c
v=v.gaD(v)&&J.dr(p.b)}else v=!0
if(v){d.b8=w.length===0?a3:""
d.di=w}else if(d.b8.length===0||J.dh(p.b)){d.b8=a3
d.di=w}else{w=p.c
v=!1
if(w.ga2(w))if(A.cBv(a3)||a3.split(" ").length<4){w=$.axa()
w=!w.b.test(a3)}else w=v
else w=v
if(w)d.b8=d.b8+" "+a3}a0=B.c([],a0)
for(w=J.a0(p.a);w.k();)a0.push(w.gu().aT())
d.eg=a0
return p},
Ly(d2,d3,d4,d5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9=this,d0=null,d1=c9.b_B(d2,d3,d4,d5)
if(d1!=null)return d1
w=c9.da
v=$.dkz()
if(v.b.test(d4))v=2
else{v=$.dk6()
v=v.b.test(d4)?1:0}c9.da=v
if(c9.dC.length!==0){u=A.cX(d4).a
v=x.s
t=B.c([],v)
for(s=$.dkD().b7(0,d4),s=new B.dL(s.a,s.b,s.c),r=x.d;s.k();){q=s.d
p=(q==null?r.a(q):q).b[0]
p.toString
t.push(p)}s=new B.n(u,new A.aIs(),B.A(u).i("n<1>")).gt(0)
o=t.length===c9.dC.length
if((s===1||o)&&C.b.aJ(u,new A.aIt())){n=o?t:B.c([d4],v)
m=B.c([],x.R)
for(v=n.length,l=d3,k=0;k<n.length;n.length===v||(0,B.o)(n),++k){j=n[k]
i=d2.aU(l,C.b.dN(c9.dC,0)+" "+j,d5)
l=i.a
C.b.C(m,i.b)}c9.da=0
return new B.I(l,m,B.H(x.a))}if(!A.e13(u))c9.dC=B.c([],v)}h=A.cW9(d2,d4)
if(h.length>1){c9.dC=h
return new B.I(d3,C.j,B.H(x.a))}v=c9.fi
if(v.length!==0){o=v+" "+d4
v=B.b("^\\W*(?:not|of (?:which|that|it))\\W+\\S*\\d\\S*(?:\\W+(?:but|it was))?\\W*$",!1,!1)
if(v.b.test(o)){c9.fi=o
return new B.I(d3,C.j,B.H(x.a))}c9.fi=""
return d2.aU(d3,o,d5)}v=J.aX(d3)
if(v.A(d3,new A.aIu())){t=B.b("^\\W*(?:not|of (?:which|that|it))\\W*$",!1,!1)
t=t.b.test(d4)}else t=!1
if(t){c9.fi=d4
return new B.I(d3,C.j,B.H(x.a))}g=B.aB(v.aV(d3,new A.aIA()))
if(g!=null&&g.Q){q=B.b("^\\W*([a-z]+(?: [a-z]+)?)(?:,| and| then)+ (.*\\d.*)$",!1,!1).q(d4)
if(q!=null){t=q.b[1]
t.toString
t=C.b.aJ(A.dd(A.cX(t).a),new A.aIB())}else t=!1
if(t){v=q.b
t=v[1]
t.toString
f=d2.aU(d3,t,d5)
v=v[2]
v.toString
e=d2.aU(f.a,v,d5)
v=B.bq(f.c,x.a)
v.C(0,e.c)
return new B.I(e.a,e.b,v)}}if(c9.hi){c9.hi=!1
return d2.aU(d3,"make that two, "+d4,d5)}if(v.A(d3,new A.aIC())){t=$.dki()
t=t.b.test(d4)}else t=!1
if(t){c9.hi=!0
return new B.I(d3,C.j,B.H(x.a))}d=B.aB(v.aV(d3,new A.aID()))
a0=c9.f0
if(a0!=null&&d!=null){t=$.dkj()
if(t.b.test(d4))return new B.I(d3,C.j,B.H(x.a))
c9.f0=null
t=$.dk4()
if(t.b.test(d4)){v=a0.a
i=d2.aU(d3,"put that in a new category "+v,d5)
t=d.c
if(t.toLowerCase()===v.toLowerCase()||t.length===0)d.c=a0.b
return i}}if(d!=null)t=d.x!=null&&d.w!=null
else t=!0
a1=t?d0:$.dkd().q(d4)
if(a1!=null){t=a1.b[1]
t.toString
c9.f0=new B.d(t,d.c)}a2=B.aB(d3)
t=!1
if(w>0)if(a2!=null)if(a2.e)if(!(a2.x!=null&&a2.w!=null))if(!v.A(d3,new A.aIE()))if(C.e.S(a2.a,100)===0){t=B.b("^\\W*\\d\\d\\W*$",!0,!1)
t=t.b.test(d4)}if(t){t=B.b("\\d+",!0,!1).q(d4).b[0]
t.toString
a3=B.as(t,d0)
f=Math.abs(a2.a)
if(w===2||Math.abs(a3*100-f)*4>f){a2.bq(f+a3)
return new B.I(d3,C.j,B.aG([a2],x.a))}}a4=c9.hK
a5=c9.fD
a6=c9.dl
c9.hK=null
c9.dl=c9.fD=!1
if(v.gaD(d3)){t=$.dks()
t=t.b.test(d4)}else t=!1
if(t){t=B.c([],x.u)
for(v=v.gH(d3);v.k();)t.push(v.gu().e)
i=d2.aU(d3,d4,d5)
c9.hK=t
return i}t=!1
if(a4!=null)if(a4.length===v.gt(d3)){s=$.l8()
if(!s.b.test(d4)){t=$.dk9()
t=!t.b.test(d4)}}if(t){a7=new A.aIr(a4)
t=B.c([],x.R)
for(s=v.gH(d3);s.k();)t.push(s.gu().aT())
s="delete "+d4
i=d2.aU(a7.$1(t),s,d5)
t=i.c
if(t.gaD(t)&&J.dr(i.b))return d2.aU(a7.$1(d3),s,d5)}if(a6){t=$.d1h()
t=t.b.test(d4)}else t=!1
if(t)return new B.I(d3,C.j,B.H(x.a))
if(v.gaD(d3)){t=$.dkC()
t=t.b.test(d4)}else t=!1
c9.dl=t
if(a5||v.A(d3,new A.aIF())){t=$.pT()
t=t.b.test(d4)}else t=!1
if(t)return d2.aU(d3,"no, "+d4,d5)
a8=c9.BC
c9.BC=!1
a9=c9.BD
c9.BD=null
if(v.A(d3,new A.aIG())){t=$.dkm()
if(t.b.test(d4)){c9.BC=!0
return new B.I(d3,C.j,B.H(x.a))}if(a8){t=$.dk1()
t=t.b.test(d4)}else t=!1
if(t)return new B.I(d3,C.j,B.H(x.a))
b0=$.dku().q(d4)
if(b0!=null){v=b0.b
t=v[1]
t.toString
v=v[2]
v.toString
c9.BD=new B.d(t,v)
return new B.I(d3,C.j,B.H(x.a))}if(a9!=null){n=d4.toLowerCase()
b1=a9.a
f=C.c.j(n,b1.toLowerCase())
b2=a9.b
e=C.c.j(n,b2.toLowerCase())
b1=f?b1:b2
b3=B.aB(v.aV(d3,new A.aIH(a9)))
t=!1
if(f!==e)if(b3!=null){t=$.l8()
t=!t.b.test(d4)}if(t){if(A.OJ(b3,b1))return new B.I(d3,C.j,B.H(x.a))
b4=d2.jY(b1)
b5=b4.a
b6=b4.b
b3.db=null
b3.db=b3.aT()
b3.c=A.le(b6==null?b1:b6)
if(b5!=null)b3.fA(b5)
return new B.I(d3,C.j,B.aG([b3],x.a))}}}if(v.gaD(d3)){t=$.a2y()
t=t.b.test(d4)}else t=!1
if(t){c9.by=d4
return new B.I(d3,C.j,B.H(x.a))}b7=c9.by
c9.by=""
t=b7.length!==0
if(t){s=$.axa()
s=s.b.test(d4)}else s=!1
if(s){c9.by=b7
return new B.I(d3,C.j,B.H(x.a))}s=$.a2y()
if(s.b.test(b7)){s=$.pT()
s=s.b.test(d4)&&v.gG(d3).c.length!==0}else s=!1
if(s){i=d2.aU(C.j,v.gG(d3).c+" "+d4+" "+C.c.F(b7,B.b("and|then",!0,!1),""),d5)
v=x.a
t=B.x(d3,v)
s=i.b
C.b.C(t,s)
return new B.I(t,s,B.H(v))}b8=c9.d6
s=B.b("^\\W*(?:(?:no|nope|sorry|oh|wait|oops|hm+|that's|that was|it's|that is|is|was|the amount|the category|the price|the shop|not right|wrong|not correct|incorrect)\\W*)+$",!1,!1)
c9.d6=s.b.test(d4)&&v.gaD(d3)
b9=A.cX(d4)
if(b8){s=$.pT()
s=s.b.test(d4)}else s=!1
if(s)return d2.aU(d3,"no, "+d4,d5)
if(b8&&!C.b.A(b9.a,new A.aIv())&&d2.eW(d4)){c9.fD=!0
return d2.aU(d3,"no, "+d4,d5)}c0=$.dk5().q(d4)
if(c0!=null){v=c0.b
t=v[1]
t.toString
i=d2.aU(d3,t,d5)
v=v[2]
v.toString
c9.by=v
return i}s=$.d1f()
if(s.b.test(b7)){s=B.b("^\\W*[$\xa3\u20ac]?\\d",!0,!1)
s=s.b.test(d4)}else s=!1
if(s){i=d2.aU(d3,b7+" "+d4,d5)
c1=B.aB(d3)
for(v=J.a0(i.b),t=c1!=null;v.k();){s=v.gu()
r=!1
if(t){p=c1.d
c2=s.d
c3=p.a
c4=c2.a
if(c3<=c4)p=c3===c4&&p.b>c2.b
else p=!0
if(p){r=Date.now()
r=B.dC(c2)===B.dC(new B.Z(r,0,!1))}}if(r){r=Date.now()
s.d=new B.Z(r,0,!1)}}return i}if(t)if(!v.A(d3,new A.aIw())){t=$.pT()
s=!0
if(!t.b.test(d4)){t=$.dkE()
if(!t.b.test(d4))t=C.b.A(b9.a,new A.aIx())&&C.b.aJ(b9.a,new A.aIy())
else t=s}else t=s}else t=!1
else t=!1
if(t)return d2.aU(d3,b7+" "+d4,d5)
if(v.gaD(d3)){q=$.dkg().q(d4)
if(q!=null){v=q.b[1]
v.toString
return d2.aU(d3,"no, "+C.c.T(v),d5)}}c5=B.aB(d3)
t=c5!=null
s=!1
if(t)if(c5.e){r=c5.db
if(r!=null)if(r.a!==c5.a){r=$.pT()
if(r.b.test(d4)){s=E.p_(d2.aU(C.j,d4,d5).b)
s=s==null?d0:Math.abs(s.a)
s=s===Math.abs(c5.a)}}}if(s)return new B.I(d3,C.j,B.H(x.a))
s=!1
if(t)if(c5.e)if(!(c5.x!=null&&c5.w!=null))if(c5.c.length!==0){t=$.pT()
if(t.b.test(d4)){t=B.b("^\\W*(?:and|for)\\b",!1,!1)
t=!t.b.test(d4)}else t=s}else t=s
else t=s
else t=s
else t=s
if(t){c6=E.p_(d2.aU(C.j,d4,d5).b)
f=Math.abs(c5.a)
e=c6==null?d0:Math.abs(c6.a)
if(e==null)e=0
if(e!==0&&e!==f&&Math.abs(f-e)*4<=f)return d2.aU(d3,"no, "+d4,d5)}c7=$.dkK().q(d4)
if(c7!=null){v=c7.b
t=v[1]
t.toString
f=c9.Ly(d2,d3,t,d5)
v=v[2]
v.toString
e=d2.aU(f.a,v,d5)
v=B.bq(f.c,x.a)
v.C(0,e.c)
return new B.I(e.a,f.b,v)}c8=A.e15(d2,d4,d5)
i=d2.aU(d3,d4,d5)
if(c8!=null){c9.by=". "+c8
return i}if(b8){t=i.c
t=t.gaD(t)&&!C.b.A(b9.a,new A.aIz())}else t=!1
if(t)c9.fD=!0
t=!1
if(v.gaD(d3))if(J.dr(i.b)){s=i.c
if(s.ga2(s)){t=B.b("^\\W*(?:and |plus |with )*(?:a |the )?tip\\W*$",!1,!1)
t=t.b.test(d4)}}if(t)c9.by="add a tip of"
else{if(J.dr(i.b)){t=i.c
t=t.ga2(t)&&d2.eW(d4)}else t=!1
if(t)c9.by=v.ga2(d3)?d4:". "+d4}return i}}
A.tb.prototype={
a_(){return"K."+this.b}}
A.bz.prototype={
glF(){var w,v=this,u=v.a
A:{if(D.ak===u||D.bV===u||D.fm===u){w=v.c
break A}if(D.a0===u){w=v.e
w=w!=null&&!v.f?B.e(w):"$"+v.d
break A}if(D.dO===u){w="^"
break A}if(D.iQ===u){w="%"
break A}if(D.y6===u){w="@"
break A}if(D.dP===u){w="*"
break A}w=null}return w}}
A.qa.prototype={
gc0(){var w=this.a
return new B.aq(w,new A.aFF(),B.A(w).i("aq<1,i>")).a8(0," ")},
bU(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
for(w=x.F,v=x.t,u=x.S,t=0;;){s=B.c([],v)
for(r=g.a,q=r.length,p=0,o="";p<r.length;r.length===q||(0,B.o)(r),++p){n=r[p]
if(o.length!==0)o+=" "
s.push(o.length)
o+=n.glF()}m=o.charCodeAt(0)==0?o:o
l=m.length
if(t>l)return
k=B.a3(d.rX(0,m,t))
if(k==null)return
r=k.b
q=r.index
t=q+r[0].length
if(t===q){++t
continue}j=C.b.dt(s,new A.aFD(k))
if(j<0)return
r=g.a
q=r.length
i=j
for(;;){if(!(i<q&&s[i]<t))break;++i}h=j===i?null:e.$2(k,C.b.b_(r,j,i))
if(h==null)continue
r=B.x(C.b.b_(g.a,0,j),w)
C.b.C(r,h)
C.b.C(r,C.b.dH(g.a,i))
g.a=r
t=j<s.length?s[j]+J.rq(h,0,new A.aFE(),u):l}}}
A.oU.prototype={}
var z=a.updateTypes(["r(bz)","z<bz>(cH,z<bz>)","z<bz>?(cH,z<bz>)","r(qc)","i(bz)","r(E0)","i(dZ)","z<bz>(k,z<bz>)","r(z<bz>)","z<bz>?(k,k,z<bz>[k?])","z<bz>(e9,k,z<bz>{start:Z?})","z<bz>?(i,z<bz>[k])","k(bz,bz)","z<bz>?(bz,Z)","oU?()","bz?(cH,z<bz>,i?{own!r})","u(z<bz>,z<bz>)","u(z<bz>)","u(z<bz>,k,k)","f5(bz)","z<bz>?(r(aN))","bz(bz,k)","k(bz)","i?(i)","eo(eo,qc)","u(bz)","k(k,bz)","bz(k)","bJ<i,oU>()","oU()","i(i)","r(i)"])
A.cB2.prototype={
$1(d){var w=this.a
return C.e.a5(B.fi(B.K(w),B.U(w),B.aa(w),0,0,0,0,0).dq(B.fi(B.K(d),B.U(d),B.aa(d),0,0,0,0,0)).a,864e8)},
$S:88}
A.cBt.prototype={
$2(d,e){return B.c([new A.bz(D.dO,new B.aq(e,new A.cBu(),B.A(e).i("aq<1,i>")).a8(0," "),"",0,null,!1,!1,d,null,!1,null,!1)],x.U)},
$S:z+7}
A.cBu.prototype={
$1(d){return d.b},
$S:z+4}
A.cB3.prototype={
$2(d,e){return this.a.$2(2,e)},
$S:z+1}
A.cB4.prototype={
$2(d,e){return this.a.$2(1,e)},
$S:z+1}
A.cB5.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+1}
A.cBg.prototype={
$2(d,e){var w,v=this,u=d.b,t=u[1]
if(t==="a few")return v.a.$2(0,e)
t=t
t.toString
t=B.aY(t,null)
w=t==null?D.Wa.h(0,u[1]):t
if(w==null)w=1
u=u[2]
t=u
t.toString
if(C.c.a9(t,"month")){u=v.c
return v.a.$2(v.b.$1(A.re(B.K(u),B.U(u)-w,B.aa(u))),e)}u=u
u.toString
u=C.c.a9(u,"week")?w*7:w
return v.a.$2(u,e)},
$S:z+1}
A.cBj.prototype={
$2(d,e){var w,v,u=d.b,t=D.ky.h(0,u[2])
t.toString
w=C.e.S(B.dC(this.a)-t,7)
u=u[1]
u.toString
v=B.as(u,null)
u=w===0?7:w
return this.b.$2(u+(v-1)*7,e)},
$S:z+1}
A.cBk.prototype={
$2(d,e){var w,v=d.b,u=v[1]
if(u==null){v=v[2]
v.toString}else v=u
w=A.zU(v)
if(w==null)v=null
else{v=this.c
v=this.a.$2(this.b.$1(A.re(B.K(v),B.U(v)-1,w)),e)}return v},
$S:z+2}
A.cBl.prototype={
$2(d,e){var w=d.b,v=w[1]
w=D.ky.h(0,v==null?w[2]:v)
w.toString
return this.a.$2(B.dC(this.b)-w+7,e)},
$S:z+1}
A.cBm.prototype={
$2(d,e){return this.a.$2(7,e)},
$S:z+1}
A.cBn.prototype={
$2(d,e){return this.a.$2(-2,e)},
$S:z+1}
A.cBo.prototype={
$2(d,e){return this.a.$2(-1,e)},
$S:z+1}
A.cBp.prototype={
$2(d,e){var w=d.b,v=w[1]
w=D.ky.h(0,v==null?w[2]:v)
w.toString
return this.a.$2(B.dC(this.b)-w-7,e)},
$S:z+1}
A.cB6.prototype={
$2(d,e){var w,v=D.ky.h(0,d.b[1])
v.toString
w=C.e.S(v-B.dC(this.a),7)
v=w===0?-7:-w
return this.b.$2(v,e)},
$S:z+1}
A.cB7.prototype={
$2(d,e){return this.a.$2(-7,e)},
$S:z+1}
A.cB8.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+1}
A.cB9.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.cBs.prototype={
$1(d){var w=this.a,v=C.b.bu(w.a,C.b.gE(d))
return v<1||!D.eJM.j(0,w.a[v-1].c)},
$S:z+8}
A.cBa.prototype={
$2(d,e){var w,v=this
if(v.a.$1(e)){w=v.d
w=v.b.$2(v.c.$1(A.re(B.K(w),B.U(w)-1,B.aa(w))),e)}else w=null
return w},
$S:z+2}
A.cBb.prototype={
$2(d,e){var w,v,u,t,s,r=this,q=d.b,p=D.h8.h(0,q[2])
p.toString
w=r.a
v=p>B.U(w)?1:0
u=B.K(w)-v
q=q[1]
v=q
t=v==null?null:v[0]
A:{if("m"===t){q=B.ah(u,p,15,0,0,0,0)
break A}if(("l"===t||"e"===t)&&q!=="early"){q=B.ah(u,p+1,0,0,0,0,0)
break A}q=B.ah(u,p,1,0,0,0,0)
break A}s=r.b.$1(q)
return r.c.$1(e)&&s>=0&&s<92?r.d.$2(s,e):null},
$S:z+2}
A.cBc.prototype={
$2(d,e){var w=d.b,v=w[1]
v.toString
v=B.aY(v,null)
if(v==null)v=1
w=w[2]
w.toString
w=C.c.a9(w,"w")?7:1
return this.a.$2(-v*w,e)},
$S:z+1}
A.cBd.prototype={
$2(d,e){var w,v=D.ky.h(0,d.b[1])
v.toString
w=C.e.S(B.dC(this.a)-v,7)
v=w===0?7:w
return this.b.$2(v,e)},
$S:z+1}
A.cBq.prototype={
$4(d,e,f,g){var w,v,u,t,s,r=this
if(d<1||d>31||e<1||e>12)return null
w=r.a
v=new A.cBr(w)
u=g==null
t=A.re(u?B.K(r.b):g,e,d)
if(u){u=r.b
s=A.re(B.K(u)+1,e,d)
if(v.$1(s)<=31)t=s
else if(v.$1(t)>60)t=A.re(B.K(u)-1,e,d)}return r.c.$2(w.$1(t),f)},
$3(d,e,f){return this.$4(d,e,f,null)},
$S:z+9}
A.cBr.prototype={
$1(d){return J.axW(this.a.$1(d))},
$S:88}
A.cBe.prototype={
$2(d,e){var w,v=d.b,u=v[1]
u.toString
w=A.zU(u)
if(w==null)v=null
else{u=D.h8.h(0,v[2])
u.toString
v=v[3]
v=this.a.$4(w,u,e,B.aY(v==null?"":v,null))}return v},
$S:z+2}
A.cBf.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
w=A.zU(u)
if(w==null)v=null
else{u=D.h8.h(0,v[1])
u.toString
v=v[3]
v=this.a.$4(w,u,e,B.aY(v==null?"":v,null))}return v},
$S:z+2}
A.cBh.prototype={
$2(d,e){var w=d.b,v=w[1]
v.toString
v=B.as(v,null)
w=D.h8.h(0,w[2])
w.toString
return this.a.$3(v,w,e)},
$S:z+2}
A.cBi.prototype={
$2(d,e){var w,v,u=d.b[1]
u.toString
w=A.zU(u)
if(w==null)return null
u=this.a
v=A.re(B.K(u),B.U(u),w)
if(v.dX(u))v=A.re(B.K(u),B.U(u)-1,w)
return this.b.$2(this.c.$1(v),e)},
$S:z+2}
A.cvW.prototype={
$4$start(d,e,f,g){var w=new B.aq(f,new A.cw0(),B.A(f).i("aq<1,i>")).a8(0," "),v=g==null,u=v?this.a:g
return B.c([new A.bz(D.iQ,w,"",0,null,!1,!1,0,new B.f5(d,e,u,null,!v),!1,null,!1)],x.U)},
$3(d,e,f){return this.$4$start(d,e,f,null)},
$S:z+10}
A.cw0.prototype={
$1(d){return d.b},
$S:z+4}
A.cw5.prototype={
$1(d){var w=this.a,v=D.ky.h(0,C.c.F(d,B.b("s$",!0,!1),""))
v.toString
return w.fd(B.cw(C.e.S(v-B.dC(w),7),0,0,0,0,0).a)},
$S:152}
A.cwb.prototype={
$2(d,e){var w=this.a,v=A.re(B.K(w),d,e)
return v.dK(w)?A.re(B.K(w)+1,d,e):v},
$S:481}
A.cuh.prototype={
$2(d,e){return B.c([new A.bz(D.iQ,new B.aq(e,new A.cu4(),B.A(e).i("aq<1,i>")).a8(0," "),"",0,null,!1,!1,0,null,!0,null,!1)],x.U)},
$S:z+1}
A.cu4.prototype={
$1(d){return d.b},
$S:z+4}
A.cvN.prototype={
$3(d,e,f){var w=A.zU(d)
return w==null?null:this.a.$4$start(C.ay,f,e,A.d_T(this.b,w))},
$2(d,e){return this.$3(d,e,1)},
$S:z+11}
A.cui.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.cuj.prototype={
$2(d,e){return this.a.$2("31",e)},
$S:z+2}
A.cuu.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.cuF.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.cuQ.prototype={
$2(d,e){var w=d.b,v=w[2]
v.toString
w=w[1]
w.toString
return this.a.$3(v,e,B.as(w,null))},
$S:z+2}
A.cv0.prototype={
$2(d,e){var w=d.b,v=D.h8.h(0,w[1])
v.toString
w=w[2]
if(w==null)w=1
else{w=w
w.toString
w=A.zU(w)
if(w==null)w=1}return this.a.$4$start(C.bn,1,e,this.b.$2(v,w))},
$S:z+1}
A.cvb.prototype={
$2(d,e){var w,v=d.b,u=v[2]
if(u==null)u=v[4]
u=D.h8.h(0,u==null?v[5]:u)
u.toString
w=v[1]
if(w==null)w=v[3]
if(w==null){v=v[6]
v.toString}else v=w
v=A.zU(v)
if(v==null)v=1
return this.a.$4$start(C.bn,1,e,this.b.$2(u,v))},
$S:z+1}
A.cvm.prototype={
$2(d,e){var w,v,u=d.b
if(u[2]!=null)w=2
else{v=u[1]
if(v==null)w=1
else{v=v
v.toString
v=B.aY(v,null)
if(v==null)v=2
w=v}}u=u[3]
u.toString
return this.a.$4$start(C.aL,w,e,this.b.$1(u))},
$S:z+1}
A.cvx.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$4$start(C.aL,1,e,this.b.$1(w))},
$S:z+1}
A.cw4.prototype={
$1(d){var w
switch(d[0]){case"d":w=C.dY
break
case"w":w=C.aL
break
case"m":w=C.ay
break
default:w=C.bn
break}return w},
$S:1282}
A.cvH.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
u=this.b.$1(u)
w=v[1]
w.toString
w=B.aY(w,null)
if(w==null){v=D.Wa.h(0,v[1])
v.toString}else v=w
return this.a.$3(u,v,e)},
$S:z+1}
A.cuk.prototype={
$2(d,e){this.a.bU(B.b("(?<![^ ])(?:"+(this.b+"(?:"+d+")")+")(?![^ ])",!0,!1),new A.cu3(this.c,e))},
$S:151}
A.cu3.prototype={
$2(d,e){var w=this.b
return this.a.$3(w.a,w.b,e)},
$S:z+1}
A.cul.prototype={
$2(d,e){var w,v,u=null,t=d.b[1]
t.toString
w=A.zU(t)
v=C.b.gE(e).x
if(w==null||v==null||v.e)return u
return B.c([new A.bz(D.iQ,C.b.gE(e).b,"",0,u,!1,!1,0,new B.f5(v.a,v.b,A.d_T(this.a,w),u,!0),!1,u,!1)],x.U)},
$S:z+2}
A.cum.prototype={
$2(d,e){var w,v,u,t=x.U,s=B.c([],t)
for(w=e.length,v=0;v<e.length;e.length===w||(0,B.o)(e),++v){u=e[v]
if(u.x!=null)s.push(u)}if(s.length===0)return B.c([C.b.gE(e)],t)
C.b.cd(s,new A.cu2())
return B.c([C.b.gE(s)],t)},
$S:z+1}
A.cu2.prototype={
$2(d,e){var w=e.x.e?1:0
return w-(d.x.e?1:0)},
$S:z+12}
A.cvI.prototype={
$2(d,e){var w=d.x
if(w==null)return null
return B.c([new A.bz(D.iQ,d.b,"",0,null,!1,!1,0,new B.f5(w.a,w.b,w.c,e,w.e),!1,null,!1)],x.U)},
$S:z+13}
A.cun.prototype={
$2(d,e){var w,v=d.b,u=D.h8.h(0,v[1])
u.toString
v=v[2]
w=B.aY(v==null?"":v,null)
if(w==null){v=this.a
w=u<B.U(v)?B.K(v)+1:B.K(v)}return this.b.$2(C.b.gE(e),B.ah(w,u+1,0,0,0,0,0))},
$S:z+2}
A.cuo.prototype={
$2(d,e){var w=C.b.gE(e),v=d.b[1]
v.toString
return this.a.$2(w,B.ah(B.as(v,null),12,31,0,0,0,0))},
$S:z+2}
A.cup.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
t.toString
w=B.as(t,null)
t=C.b.gE(e).x
v=t==null?null:t.c
if(v==null)v=this.a
t=C.b.gE(e)
switch(u[2]){case"weeks":u=v.fd(B.cw(7*w-1,0,0,0,0,0).a)
break
case"years":u=B.ah(B.K(v)+w,B.U(v),B.aa(v)-1,0,0,0,0)
break
default:u=B.ah(B.K(v),B.U(v)+w,B.aa(v)-1,0,0,0,0)
break}return this.b.$2(t,u)},
$S:z+2}
A.cBw.prototype={
$1(d){return d.a!==D.ak},
$S:z+0}
A.cBx.prototype={
$1(d){return d.c},
$S:z+4}
A.cBy.prototype={
$1(d){return d.b},
$S:z+4}
A.cpa.prototype={
$0(){var w,v,u,t,s,r,q
for(w=$.dQi(),v=w.length,u=this.a,t=u.length,s=0;s<w.length;w.length===v||(0,B.o)(w),++s){r=w[s]
q=r.a
if(Math.abs(q.length-t)<=1&&q[0]===u[0]&&A.dfR(q,u))return r.b}return null},
$S:z+14}
A.aGK.prototype={
$1(d){return!d.r},
$S:6}
A.aGW.prototype={
$1(d){return A.xA(d)===this.a},
$S:3}
A.aGX.prototype={
$1(d){return A.xA(d)===this.a},
$S:3}
A.aGY.prototype={
$1(d){return d.length>3&&C.c.j(this.a," "+A.xA(d)+" ")},
$S:3}
A.aGN.prototype={
$1(d){return this.a.gEs().h(0,d.a)===A.xA(this.b.c)},
$S:6}
A.aGO.prototype={
$1(d){return d.c.b.test(this.a.c)},
$S:z+5}
A.aGP.prototype={
$1(d){var w=A.cW3(this.a.b)
return d.b.b.test(w)},
$S:z+5}
A.aGQ.prototype={
$1(d){return d.c.b.test(this.a.c)},
$S:z+5}
A.aGR.prototype={
$1(d){return!d.e.c},
$S:z+3}
A.aGS.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aGU.prototype={
$1(d){return J.q(B.a3(d.e.a),"eat")},
$S:z+3}
A.aGV.prototype={
$1(d){return J.q(B.a3(d.e.a),"food")},
$S:z+3}
A.aGT.prototype={
$1(d){return d.a===D.ak&&$.dXI().j(0,d.c)},
$S:z+0}
A.aGL.prototype={
$1(d){return J.q(B.a3(d.e.a),"gifts")},
$S:z+3}
A.aGM.prototype={
$1(d){var w=d.c
return!D.eJx.j(0,w)&&!D.eIg.j(0,w)},
$S:z+3}
A.cBA.prototype={
$1(d){var w,v=B.c([],x.t)
for(w=1;w<=d.ga4Q();++w)v.push(w)
return new B.i4(d.a4R(v),x.X).hk(0)},
$S:0}
A.cBB.prototype={
$1(d){return B.e(d.h(0,1))+B.e(d.h(0,2))},
$S:0}
A.cBC.prototype={
$1(d){return"0."+B.e(d.h(0,1))},
$S:0}
A.cBD.prototype={
$1(d){return B.e(d.h(0,1))+".0"+B.e(d.h(0,2))},
$S:0}
A.cBE.prototype={
$1(d){return B.e(d.h(0,1))+this.a.a},
$S:0}
A.aH_.prototype={
$2(d,e){return e.length-d.length},
$S:59}
A.aH6.prototype={
$1(d){var w,v,u,t,s
if(d.h(0,2)==null&&d.h(0,3)==null){w=d.h(0,0)
w.toString
return w}if($.ax7().h(0,d.h(0,4).toLowerCase())!=null){w=d.h(0,4)
w.toString
w=!E.EY(w)}else w=!0
if(w){w=d.h(0,0)
w.toString
return w}v=d.h(0,3)==null?0:A.d7J(d.h(0,3))
u=d.h(0,5)==null?0:A.d7J(d.h(0,5))
if(v==null||u==null){w=d.h(0,0)
w.toString
return w}if(d.h(0,2)==null)t=0
else if(d.h(0,1).toLowerCase()==="a")t=1
else{w=D.qf.h(0,d.h(0,1).toLowerCase())
w.toString
t=w}s=u===0?"":" "+C.c.bV(B.e(u),2,"0")
return""+(t*100+v)+" "+B.e(d.h(0,4))+s},
$S:0}
A.aH7.prototype={
$1(d){return B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.aHd.prototype={
$3(d,e,f){var w,v,u=$.ax8().h(0,f.toLowerCase())
u.toString
w=A.d7H(e)
this.a.push(new B.d(w,u))
v=$.djU()
if(v.b.test(f)){u=d.h(0,0)
u.toString}else u=A.d7I(w,u)
return u},
$S:1284}
A.aH8.prototype={
$1(d){var w,v=d.h(0,2)
v.toString
w=d.h(0,1)
w.toString
return this.a.$3(d,v,w)},
$S:0}
A.aH9.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
w=d.h(0,2)
w.toString
return this.a.$3(d,v,w)},
$S:0}
A.aHa.prototype={
$1(d){var w,v,u,t=d.h(0,2).toLowerCase(),s=A.cW5(t)
s.toString
if(!E.EY(t)){s=d.h(0,0)
s.toString
return s}w=!1
if(s==="GBP")if(C.c.a9(t,"pound")){w=$.djV()
v=C.c.a7(this.a.a,d.gbk())
w=w.b.test(v)}if(w){s=d.h(0,0)
s.toString
return s}w=d.h(0,1)
w.toString
w=A.d7H(w)
v=d.h(0,3)
v=B.aY(v==null?"":v,null)
u=w+(v==null?0:v)
this.b.push(new B.d(u,s))
if($.ax7().aa(t)||d.h(0,3)!=null)s=A.d7I(u,s)
else{s=d.h(0,0)
s.toString}return s},
$S:0}
A.aHb.prototype={
$1(d){var w=d.h(0,1)
w.toString
this.a.push(new B.d(B.as(w,null),"CHF"))
return B.e(d.h(0,1))+" cents"},
$S:0}
A.aHc.prototype={
$1(d){var w=E.wU(d.b),v=$.q6
if(v.length===0)v=$.he
return w.a===v},
$S:112}
A.aH3.prototype={
$1(d){var w=this.a
return d.a===w.a&&d.c===w.c&&d.x==w.x},
$S:2}
A.aH4.prototype={
$1(d){return d.a===Math.abs(this.a.a)},
$S:112}
A.aH5.prototype={
$1(d){return d.b},
$S:1285}
A.aH0.prototype={
$1(d){return d.a===this.a},
$S:112}
A.aH1.prototype={
$1(d){return d.ch==null},
$S:2}
A.aH2.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:34}
A.c6r.prototype={
$1(d){var w=this.a
return A.zF(w.a,w.b,d,w.d).iY()},
$S:1286}
A.c6p.prototype={
$1(d){return this.a.fe(C.b.j3(A.cX(d).a,new A.c6q()),D.cm)},
$S:75}
A.c6q.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.c6s.prototype={
$1(d){return C.h.ar(d/100,2)},
$S:43}
A.c6l.prototype={
$1(d){var w,v=A.cX(d)
A.a29(v,this.a.d,!1)
w=v.a
w=B.a3(new B.n(w,new A.c6m(),B.A(w).i("n<1>")))
return w==null?null:w.w},
$S:260}
A.c6m.prototype={
$1(d){return d.a===D.dO},
$S:z+0}
A.c6k.prototype={
$3(d,e,f){var w,v,u,t,s=this.b.$1(e)
if(s==null)s=0
w=this.a
v=w.gr6()
u=d.d
t=C.e.a5(v.dq(B.ah(B.K(u),B.U(u),B.aa(u),0,0,0,0)).a,864e8)
if(s===7&&t>0&&t<7)s=0
v=d.aT()
v.db=null
v.oR(s,w.d)
f.push(v)},
$S:1287}
A.c6i.prototype={
$1(d){return d.e},
$S:2}
A.c6n.prototype={
$1(d){return A.dd(A.cX(d).a).length!==0},
$S:3}
A.c6o.prototype={
$1(d){var w,v=B.c([],x.s)
for(w=this.a,w=J.a0(A.zF(w.a,B.c([],x.R),d,w.d).iY().b);w.k();)v.push(w.gu().c)
return v},
$S:254}
A.c6j.prototype={
$1(d){var w=d.b
return w.length!==0&&this.a[d.a]===w},
$S:112}
A.c7d.prototype={
$1(d){return this.a.fe(C.b.j3(A.cX(d).a,new A.c7e()),D.cm)},
$S:75}
A.c7e.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.c72.prototype={
$1(d){return d!==this.a&&d.e},
$S:2}
A.c73.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.c77.prototype={
$1(d){return J.bK(d,new A.c79()).cc(0,0,new A.c7a(),x.S)},
$S:104}
A.c79.prototype={
$1(d){return d.e},
$S:2}
A.c7a.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:34}
A.c57.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c58.prototype={
$1(d){var w=d.b
return"both "+B.e(w[1])+", both "+B.e(w[2])},
$S:0}
A.c7g.prototype={
$1(d){return d.e},
$S:2}
A.c7h.prototype={
$1(d){return B.e(d.h(0,1))+", "},
$S:0}
A.c7i.prototype={
$1(d){var w=d.b
return B.e(w[1])+B.e(w[2])+" on the "+B.e(w[3])+" of every month"},
$S:0}
A.c7j.prototype={
$1(d){return d.e},
$S:2}
A.c7k.prototype={
$1(d){return!d.at&&d.y==this.a.y},
$S:2}
A.c3Z.prototype={
$1(d){return d.e},
$S:2}
A.c4_.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.c5h.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.c5i.prototype={
$2(d,e){return B.c([C.b.kR(e,new A.c5f())],x.U)},
$S:z+1}
A.c5f.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.c5j.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.c5l.prototype={
$2(d,e){var w=B.b("\\b(?:between|by|into|among)$",!0,!1),v=C.c.T(C.c.P(this.a.gc0(),0,d.b.index))
return w.b.test(v)?null:B.c([],x.U)},
$S:z+2}
A.c5m.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.c5n.prototype={
$2(d,e){var w
if(!C.b.gG(e).f){w=d.b[1]
w.toString
w=B.as(w,null)>12}else w=!0
return w?null:B.c([],x.U)},
$S:z+2}
A.c5o.prototype={
$2(d,e){var w,v,u,t=null,s=this.a,r=s.a
if(new B.n(r,new A.c5a(),B.A(r).i("n<1>")).gt(0)<=1||C.b.gG(e).f||C.b.gG(e).a!==D.a0)return t
r=s.a
if(!B.b9(r,C.b.bu(r,C.b.gG(e))+1,t,B.A(r).c).A(0,new A.c5b())){r=C.b.gG(e).e
r=(r==null?0:r)>99}else r=!1
if(r)return t
if(C.b.gE(e).c==="bus"||C.b.gE(e).c==="flight"){r=s.a
r=B.b9(r,C.b.bu(r,C.b.gG(e))+1,t,B.A(r).c).a6b(0,new A.c5c())
w=B.x(r,r.$ti.i("w.E"))
if(C.b.A(w,new A.c5d())||A.dd(w).length!==0)return t
v=C.b.bu(s.a,C.b.gE(e))
u=v>0?s.a[v-1]:t
if(u!=null){s=u.a
s=s===D.a0||s===D.bV||u.c==="and"}else s=!1
if(s)return t}s=new B.aq(e,new A.c5e(),B.A(e).i("aq<1,i>")).a8(0," ")
if(A.LY(C.b.gE(e).c)!=null||C.b.gE(e).c==="iphone"||C.b.gE(e).c==="ps"||C.b.gE(e).c==="galaxy"||C.b.gE(e).c==="ipad")r=C.b.gE(e).c==="ps"?"playstation":C.b.gE(e).c
else r="number_name"
return B.c([A.oT(s,r)],x.U)},
$S:z+2}
A.c5a.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.c5b.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.c5c.prototype={
$1(d){return d.a!==D.a0},
$S:z+0}
A.c5d.prototype={
$1(d){return d.a===D.bV||d.c==="and"},
$S:z+0}
A.c5e.prototype={
$1(d){return d.b},
$S:z+4}
A.c5P.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
t.toString
if($.j2().j(0,t)||!this.b.j(0,t))return null
if(!(J.dg(this.a.b,new A.c5N(t))||A.LY(t)!=null))return null
t=this.c
w=C.c.T(C.c.a7(t.gc0(),d.gbk()))
v=C.c.T(C.c.P(t.gc0(),0,u.index))
u=w.length===0
if(u&&v.length===0)return null
t=B.c([],x.U)
if(!u)t.push(D.akD)
return t},
$S:z+2}
A.c5N.prototype={
$1(d){return d.e&&A.LI(d).j(0,this.a)},
$S:2}
A.c6d.prototype={
$2(d,e){var w,v,u,t,s,r,q=null,p=d.b[1]
p.toString
w=B.as(p,q)
v=C.b.kR(e,new A.c6b())
if(w<2||w>30)return q
p=B.A(e).i("n<1>")
p=B.x(new B.n(e,new A.c6c(),p),p.i("w.E"))
p=B.c([new A.bz(D.a0,v.b,"",this.a.fe(v,p)*w,q,!0,!0,0,q,!1,q,!1)],x.U)
for(u=e.length,t=0;t<e.length;e.length===u||(0,B.o)(e),++t){s=e[t]
if(s.a===D.ak){r=B.b("^(?:at|for|each|apiece)$",!0,!1)
r=!r.b.test(s.c)}else r=!1
if(r)p.push(s)}return p},
$S:z+2}
A.c6b.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.c6c.prototype={
$1(d){return d.a===D.ak},
$S:z+0}
A.c6e.prototype={
$2(d,e){return B.c([C.b.gE(e)],x.U)},
$S:z+1}
A.c6f.prototype={
$2(d,e){var w,v,u=null,t=d.b,s=t[1]
if(s==null){t=t[3]
t.toString}else t=s
w=B.as(t,u)
v=C.b.kR(e,new A.c6a())
return B.c([new A.bz(D.a0,v.b,"",this.a.fe(v,D.cm)*w,u,!0,!0,0,u,!1,u,!1)],x.U)},
$S:z+1}
A.c6a.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.c6g.prototype={
$1(d){var w,v
if(d.a===D.ak){w=d.c
v=$.j2().j(0,w)
w=!v&&C.c.bA(w,"s")}else w=!1
return w},
$S:z+0}
A.c6h.prototype={
$1(d){return J.q(B.a3(d.e.a),"eat")},
$S:z+3}
A.c5A.prototype={
$1(d){return d.e},
$S:2}
A.c5B.prototype={
$2(d,e){var w=null,v=d.b,u=B.b9(e,e.length-v[1].split(" ").length,w,B.A(e).c),t=new B.aq(u,new A.c5t(),u.$ti.i("aq<aM.E,i>")).a8(0," ")
if($.j2().j(0,v[1])||C.b.A(e,new A.c5u()))v=w
else{v=v[1]
v.toString
v=B.c([new A.bz(D.dP,t,v,0,w,!1,!1,0,w,!1,w,!0)],x.U)}return v},
$S:z+2}
A.c5t.prototype={
$1(d){return d.b},
$S:z+4}
A.c5u.prototype={
$1(d){return d.a!==D.ak},
$S:z+0}
A.c5C.prototype={
$2(d,e){return B.c([D.akA],x.U)},
$S:z+1}
A.c5J.prototype={
$4$own(d,e,f,g){var w,v,u=null,t=C.c.F(C.c.T(f==null?"":f),B.b("^(?:a|an|the|my|our|new) ",!0,!1),""),s=B.b("^(?:a|an|the|my|this|that|one)$",!0,!1)
if(s.b.test(t))return u
w=new B.aq(e,new A.c5L(),B.A(e).i("aq<1,i>")).a8(0," ")
s=t.length
if(s!==0){v=C.c.nv(w.toLowerCase(),t)
if(v>=0)t=C.c.P(w,v,v+s)}return new A.bz(D.dP,t,t,0,u,!1,!1,0,u,!1,u,g)},
$S:z+15}
A.c5L.prototype={
$1(d){return d.b},
$S:z+4}
A.c5w.prototype={
$2(d,e){var w,v,u,t=d.b,s=C.c.oM(C.c.P(e,0,t.index)),r=C.c.a7(e,d.gbk()),q=B.b("\\d",!0,!1),p=q.b.test(s)
q=B.b("\\b(?:and|also|then|\\.|please)$",!0,!1)
if(!q.b.test(s)){q=B.b("^(?:and|also|then|i|can|could|please|create|make|add)\\b",!0,!1)
w=t[0]
w.toString
v=q.b.test(w)}else v=!0
q=!1
if(p)if(v){w=B.b("\\d",!0,!1)
if(!w.b.test(r)){w=B.b("^ (?:for (?:it|that|this|them)|and put)",!0,!1)
if(!w.b.test(r)){w=B.b(" for (?:it|that|this|them)\\b",!0,!1)
u=t[0]
u.toString
if(!w.b.test(u)){q=B.b("^(?:in|into|under|to|with|as)\\b",!0,!1)
t=t[0]
t.toString
t=!q.b.test(t)}else t=q}else t=q}else t=q}else t=q
else t=q
return t},
$S:484}
A.c5y.prototype={
$2(d,e){var w=this.a
return w.bU(d,new A.c5z(w,e,this.b,this.c))},
$S:1289}
A.c5z.prototype={
$2(d,e){var w,v,u,t=this,s=null,r=t.a.gc0(),q=d.b,p=q[t.b],o=t.c.$2(d,r),n=p==null?s:B.c(C.c.T(p).split(" "),x.s)
if(n==null)n=C.o
w=!1
if(n.length===2){v=d.gbk()
u=q.index
q=q[0]
if(v===u+q.length){q=q
q.toString
q=C.c.oM(q)
p.toString
if(C.c.bA(q,C.c.T(p)))if(A.LY(n[1])!=null){q=B.b("\\d",!0,!1)
u=C.c.P(r,0,u)
if(q.b.test(u)){q=B.b("^ ?\\$?\\d",!0,!1)
w=C.c.a7(r,d.gbk())
q=q.b.test(w)}else q=w}else q=w
else q=w}else q=w}else q=w
if(q)return B.c([new A.bz(D.dP,e[e.length-2].b,n[0],0,s,!1,!1,0,s,!1,s,!1),C.b.gG(e)],x.U)
q=B.c([],x.U)
w=t.d.$4$own(d,e,p,o)
if(w!=null)q.push(w)
return q},
$S:z+1}
A.c5D.prototype={
$2(d,e){var w=B.c([],x.U),v=d.b,u=v[1]
v=u==null?v[2]:u
v=this.a.$4$own(d,e,v,!1)
if(v!=null)w.push(v)
return w},
$S:z+1}
A.c5E.prototype={
$2(d,e){return B.c([new A.bz(D.dP,C.b.gE(e).b,C.b.gE(e).c,0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c5F.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.c5_.prototype={
$2(d,e){return C.b.b_(e,0,e.length-1)},
$S:z+1}
A.c50.prototype={
$2(d,e){var w,v,u=null,t=e.length
for(;;){if(t>0){w=B.b("^(?:it|was|that)$",!0,!1)
v=e[t-1]
w=w.b.test(v.c)}else w=!1
if(!w)break;--t}if(t===0)return u
w=B.A(e).c
v=B.b9(e,0,B.d4(t,"count",x.S),w)
v=B.c([new A.bz(D.fm,new B.aq(v,new A.c4Z(),v.$ti.i("aq<aM.E,i>")).a8(0," "),"!!",0,u,!1,!1,0,u,!1,u,!1)],x.U)
C.b.C(v,B.b9(e,t,u,w))
return v},
$S:z+2}
A.c4Z.prototype={
$1(d){return d.b},
$S:z+4}
A.c51.prototype={
$2(d,e){return B.c([new A.bz(D.fm,new B.aq(e,new A.c4Y(),B.A(e).i("aq<1,i>")).a8(0," "),"!",0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c4Y.prototype={
$1(d){return d.b},
$S:z+4}
A.c52.prototype={
$2(d,e){return B.c([new A.bz(D.fm,"",C.b.A(e,new A.c4X())?"!!":"!",0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c4X.prototype={
$1(d){return d.c==="!!"},
$S:z+0}
A.c4g.prototype={
$1(d){var w,v=d.c
if(this.a.j(0,v)){w=B.b("^(?:delete|remove|cancel|keep)$",!0,!1)
v=!w.b.test(v)}else v=!1
return v},
$S:z+0}
A.c4h.prototype={
$1(d){var w=d.a
return w===D.ak||w===D.fm},
$S:z+0}
A.c4i.prototype={
$1(d){var w,v=d.c
if(!this.a.j(0,v)){w=B.b("^(?:delete|remove|cancel|keep)$",!0,!1)
v=w.b.test(v)}else v=!0
return v},
$S:z+0}
A.c4t.prototype={
$1(d){return d.glF()},
$S:z+4}
A.c4u.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.dP)if(w!==D.bV)w=w===D.ak&&$.j2().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.c4v.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.c4w.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c4y.prototype={
$1(d){var w=d.a
if(w!==D.dO)w=w===D.y6&&!C.b.A(this.a,new A.c4f())
else w=!0
return w},
$S:z+0}
A.c4f.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c4x.prototype={
$1(d){return d.a===D.bV},
$S:z+0}
A.c4z.prototype={
$1(d){return!d.e},
$S:2}
A.c6_.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.c60.prototype={
$1(d){var w=$.cUu()
return!w.b.test(d.c)},
$S:z+0}
A.c61.prototype={
$1(d){return d.z!=null||d.a===D.dP},
$S:z+0}
A.c62.prototype={
$1(d){var w
if(d.a!==D.bV){w=d.c
w=w==="and"||w==="then"}else w=!0
return w},
$S:z+0}
A.c42.prototype={
$1(d){return!C.b.j(this.a,d)},
$S:z+0}
A.c43.prototype={
$1(d){return d.a===D.dP},
$S:z+0}
A.c44.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.dO)if(w!==D.bV)w=w===D.ak&&$.j2().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.c46.prototype={
$1(d){return d.a===D.dO},
$S:z+0}
A.c47.prototype={
$1(d){return d.b.toLowerCase()===this.a.c},
$S:6}
A.c59.prototype={
$1(d){return d==="and"||d==="&"?d:A.le(d)},
$S:21}
A.c6F.prototype={
$1(d){return d.a===D.dO},
$S:z+0}
A.c6G.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c6H.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.c6u.prototype={
$1(d){return C.b.A(this.a,new A.c6v(d))},
$S:19}
A.c6v.prototype={
$1(d){var w=this.a,v=d.a
return w>v&&w<v+d.b},
$S:z+3}
A.c6w.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=new A.c6D(),j=k.$1(d),i=k.$1(e)
if(j+i===0)w=0+(C.b.A(d,new A.c6x())||C.b.A(e,new A.c6y())?2.5:4)
else w=0
v=A.dd(d)
u=A.dd(e)
if(v.length!==0&&u.length!==0){if(e.length!==0){t=$.a2X()
s=C.b.gE(e)
r=t.b.test(s.c)}else r=!1
t=C.b.A(v,new A.c6z())
s=C.b.A(u,new A.c6A())
if(r)t=t!==s?0.4:1.5
else t=3
w+=t}else if(j>0&&i>0){if(e.length!==0){t=$.a2X()
s=C.b.gE(e)
t=t.b.test(s.c)}else t=!1
w+=t?0.3:1.2}for(t=[v,u],s=t.length,q=0;q<s;++q)if(C.b.aV(t[q],new A.c6B()).gt(0)>1)w+=1.5
for(t=[d,e],s=t.length,q=0;q<s;++q){p=t[q]
for(o=0;o<p.length;++o){n=p[o]
if(n.a!==D.bV){n=n.c
m=n==="and"||n==="then"}else m=!0
if(m&&k.$1(C.b.b_(p,0,o))>0&&k.$1(C.b.dH(p,o))>0){n=p[o].c
if(n===".")n=2
else n=n===","?0.9:0.7
w+=n}}}l=B.aB(new B.n(d,new A.c6C(),B.A(d).i("n<1>")))
if(l!=null){t=$.cUB()
s=l.c
t=t.b.test(s)&&j===0&&i===0}else t=!1
return t?w+1:w},
$S:z+16}
A.c6D.prototype={
$1(d){var w=A.uU(d).length
return w+(J.dg(d,new A.c6E())?1:0)},
$S:z+17}
A.c6E.prototype={
$1(d){return d.z!=null||d.a===D.dP},
$S:z+0}
A.c6x.prototype={
$1(d){return d.a===D.dO},
$S:z+0}
A.c6y.prototype={
$1(d){return d.a===D.dO},
$S:z+0}
A.c6z.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c6A.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c6B.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c6C.prototype={
$1(d){return d.a!==D.bV},
$S:z+0}
A.c6t.prototype={
$3(d,e,f){var w,v,u,t=this.a.$1(e+f)?6:0,s=f<d.length?d[f]:null,r=f>0,q=r?d[f-1]:null,p=s!=null
if(p)if(s.a!==D.bV){w=s.c
w=w==="and"||w==="then"||w==="also"||w==="plus"}else w=!0
else w=!1
if(w){w=s.c
if(w===".")w=2.5
else w=w===","?1.6:1.3
t-=w}w=!1
if(p)if(s.a===D.dP)w=(q==null?null:q.a)!==D.bV
if(w)t+=3
w=q!=null
if(w)v=q.a===D.bV||q.c==="and"
else v=!1
if(v)t+=0.4
if(p){v=B.b("^(?:i|we|then|got|bought|spent|paid|another)$",!0,!1)
u=s.c
v=v.b.test(u)}else v=!1
if(v)t-=0.5
v=!1
if(f===0)if(d.length!==0){v=$.a2X()
u=C.b.gE(d)
v=v.b.test(u.c)}if(v)t+=2.5
if(w){v=$.a2X()
u=q.c
v=v.b.test(u)}else v=!1
if(v)t+=f===d.length?6:2
v=!1
if(r)if(w)if(q.a===D.ak){w=B.b("^(?:a|an|the|my|some)$",!0,!1)
v=q.c
w=w.b.test(v)}else w=v
else w=v
else w=v
if(w)t+=1.5
w=!1
if(p)if(r){w=$.a2X()
v=s.c
w=w.b.test(v)&&v!=="on"}if(w)t+=0.6
if(r&&p&&s.a===D.dO&&q.a!==D.bV)t+=0.5
r=d.length
w=!1
if(r!==0)if(f===r){r=$.cUB()
w=C.b.gG(d)
r=r.b.test(w.c)}else r=w
else r=w
if(r)t+=2.5
if(p){r=$.cUB()
p=s.c
r=r.b.test(p)&&f===d.length-1}else r=!1
return r?t+2.5:t},
$S:z+18}
A.c4e.prototype={
$1(d){return Math.abs(Math.log(d/this.a)/2.302585092994046)},
$S:187}
A.c4I.prototype={
$1(d){return d.a===D.ak},
$S:z+0}
A.c4J.prototype={
$1(d){return d.a===D.dO},
$S:z+0}
A.c4K.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.c4P.prototype={
$1(d){var w=d.x
w.toString
return w},
$S:z+19}
A.c4Q.prototype={
$1(d){return d.e},
$S:485}
A.c4R.prototype={
$1(d){return d.a===D.dP},
$S:z+0}
A.c4S.prototype={
$1(d){var w,v
if(!d.r){w=d.b
v=this.a.b[1]
v.toString
v=w.toLowerCase()===C.c.T(v)
w=v}else w=!1
return w},
$S:6}
A.c4T.prototype={
$1(d){return d.y},
$S:z+0}
A.c6L.prototype={
$1(d){return d.a!==D.bV},
$S:z+0}
A.c6M.prototype={
$1(d){return d.b},
$S:z+4}
A.c5Y.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c6Y.prototype={
$1(d){return C.c.b7("@",C.c.P(this.a,0,d)).gt(0)},
$S:27}
A.c6Z.prototype={
$1(d){var w=B.b("(?:^| )(?:"+d+") @",!0,!1).q(this.a)
return w==null?null:this.b[this.c.$1(w.gbk()-1)].a},
$S:76}
A.c70.prototype={
$1(d){var w,v=B.b("(?:^| )(?:"+d+") (?:my |the )?((?:revolut|monzo|starling|venmo|cash app|cashapp|zelle|wise|chase|n26|barclays|hsbc|lloyds|natwest|santander|halifax|nationwide|citi|citibank|wells fargo|capital one|bank of america|bofa|chime|ally|marcus|paypal|pay pal|klarna|apple pay|apple cash|google pay|skrill|bunq|vivid|piggy bank|[a-z]+ (?:account|card|fund)|savings|savings account|checking|credit card|cash))(?= |$)",!0,!1).q(this.a)
if(v==null)w=null
else{w=v.b[1]
w.toString
w="missing:"+A.le(w)}return w},
$S:76}
A.c6N.prototype={
$1(d){return d.a===D.ak},
$S:z+0}
A.c6O.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.c6P.prototype={
$1(d){return d.a!==this.a.a},
$S:12}
A.c6Q.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.c6R.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.bFv.prototype={
$1(d){return d.e},
$S:2}
A.bET.prototype={
$2(d,e){return C.e.bi(Math.abs(d.a),Math.abs(e.a))},
$S:135}
A.bEU.prototype={
$1(d){var w=Math.abs(d.a),v=this.a
return w===v||C.e.a5(w,100)===v},
$S:2}
A.bEV.prototype={
$1(d){return d.x!=null&&d.w!=null},
$S:2}
A.bEW.prototype={
$2(d,e){return C.e.bi(e.length,d.length)},
$S:59}
A.bEX.prototype={
$1(d){return d.a===this.a.b&&!d.r},
$S:6}
A.bEY.prototype={
$2(d,e){return C.e.bi(d.a,e.a)},
$S:1291}
A.bF9.prototype={
$1(d){return d.Q},
$S:z+0}
A.bFa.prototype={
$1(d){return d.dy},
$S:2}
A.bFb.prototype={
$1(d){return d.db!=null},
$S:2}
A.bFm.prototype={
$1(d){return d.a===D.ak},
$S:z+0}
A.bFn.prototype={
$1(d){return d.b},
$S:z+4}
A.bFo.prototype={
$1(d){return d.db!=null&&d.dx!=null},
$S:2}
A.bFp.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.bFq.prototype={
$1(d){return d!==this.a},
$S:2}
A.bFr.prototype={
$1(d){return!C.b.j(this.a,d)},
$S:2}
A.bFs.prototype={
$1(d){return!C.b.j(this.a.a,d)},
$S:2}
A.bFt.prototype={
$1(d){return!d.e&&d.db!=null&&d.dx!=null},
$S:2}
A.bFc.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.bES.prototype={
$1(d){var w=$.cUu()
return!w.b.test(d.c)},
$S:z+0}
A.bEw.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.bEx.prototype={
$1(d){return d.a===D.dO},
$S:z+0}
A.bEy.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.bEI.prototype={
$1(d){return d.a===D.iQ},
$S:z+0}
A.bEJ.prototype={
$1(d){return d.a===D.iQ},
$S:z+0}
A.bEK.prototype={
$1(d){return d.a===D.dP},
$S:z+0}
A.bEL.prototype={
$1(d){return d.at},
$S:2}
A.bEM.prototype={
$1(d){return d.c},
$S:z+4}
A.bEN.prototype={
$1(d){return d.e.c},
$S:z+3}
A.bEO.prototype={
$1(d){return A.le(d.c)},
$S:z+4}
A.bF5.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.bF6.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.bHA.prototype={
$2(d,e){var w,v=B.c([],x.U),u=d.b,t=u[1],s=["the",(t==null?u[2]:t)==="top"?"first":"last","one"],r=s.length,q=0
for(;q<r;++q){w=s[q]
v.push(A.oT(w,w))}return v},
$S:z+1}
A.bHB.prototype={
$1(d){return!d.e&&A.LI(d).j(0,this.a.b[1])},
$S:2}
A.bHC.prototype={
$1(d){return d.e},
$S:2}
A.bHN.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.bHV.prototype={
$1(d){return d.dy},
$S:2}
A.bI2.prototype={
$1(d){var w=this.a.rL(d)
return w==null?null:B.aB(w.a)},
$S:137}
A.bI4.prototype={
$1(d){var w=B.b("^(?:that|it|this|them|those)?$",!0,!1),v=C.c.T(d)
return w.b.test(v)},
$S:3}
A.bI1.prototype={
$2(d,e){this.a.p6(d)
J.rr(d,e)
this.b.r.C(0,d)
return!0},
$S:1292}
A.bHW.prototype={
$1(d){return d.c==="as"},
$S:z+0}
A.bHX.prototype={
$1(d){return d.bq(this.a)},
$S:9}
A.bI3.prototype={
$1(d){return this.a.fe(this.b,this.c.mk(d))},
$S:1293}
A.bHY.prototype={
$1(d){return d.bq(this.a.$1(d))},
$S:9}
A.bHZ.prototype={
$1(d){var w=this
if(w.a)d.go=w.b-w.c
d.bq(w.b)},
$S:9}
A.bI_.prototype={
$1(d){return d.bq(Math.abs(d.a)-this.a)},
$S:9}
A.bI0.prototype={
$1(d){return d.bq(Math.abs(d.a)-this.a)},
$S:9}
A.bHD.prototype={
$1(d){return d.a===D.ak},
$S:z+0}
A.bHE.prototype={
$1(d){return d.bq(Math.abs(d.a)-this.a)},
$S:9}
A.bHF.prototype={
$1(d){return d.bq(Math.abs(d.a)+this.a)},
$S:9}
A.bHG.prototype={
$1(d){return d.bq(this.a.$1(d))},
$S:9}
A.bHH.prototype={
$1(d){var w=d.a,v=this.a.e
v.toString
return d.bq(Math.abs(w)*v)},
$S:9}
A.bHI.prototype={
$1(d){return d.bq(Math.abs(d.a)-this.a.fe(this.b,D.cm))},
$S:9}
A.bHJ.prototype={
$1(d){var w=Math.abs(d.a),v=C.h.a3(w*this.a/100),u=this.b
if(u&&C.c.j(this.c,"tip"))d.go=v
d.bq(w+(u?v:-v))},
$S:9}
A.bHK.prototype={
$1(d){return d.bq(C.h.a3(Math.abs(d.a)*(100-this.a)/100))},
$S:9}
A.bHL.prototype={
$1(d){return d.bq(Math.abs(d.a)*this.a)},
$S:9}
A.bHM.prototype={
$1(d){return d.bq(this.a.$1(d))},
$S:9}
A.bHO.prototype={
$1(d){var w=this.a
d.go=w-Math.abs(d.a)
d.bq(w)},
$S:9}
A.bHP.prototype={
$1(d){return d.bq(Math.abs(d.a)-this.a)},
$S:9}
A.bHQ.prototype={
$1(d){return Math.abs(d.a)===this.a.fe(this.b[0],this.c.mk(d))},
$S:2}
A.bHR.prototype={
$1(d){return d.bq(this.a.fe(this.b[1],this.c.mk(d)))},
$S:9}
A.bHS.prototype={
$1(d){return C.e.a5(Math.abs(d.a),100)===this.a[0].e},
$S:2}
A.bHT.prototype={
$1(d){var w=this.a[1].e
w.toString
return d.bq(w*100+C.e.S(Math.abs(d.a),100))},
$S:9}
A.bHU.prototype={
$1(d){var w=this.b.h(0,d)
w.toString
return d.bq(this.a.fe(w,this.c.mk(d)))},
$S:9}
A.bIw.prototype={
$1(d){var w,v=C.b.hR(this.a,d)
if(v<0||v>3)return null
w=D.Oe[v]
return B.c([D.uL,A.oT(w,w),D.Fq],x.U)},
$S:z+20}
A.bIo.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
if(t==null){u=u[2]
u.toString}else u=t
w=A.cX(u)
u=this.a
A.a29(w,u.d,!1)
t=w.a
t=B.a3(new B.n(t,new A.bIm(),B.A(t).i("n<1>")))
v=t==null?null:t.w
if(v==null)return null
return this.b.$1(new A.bIn(u,v))},
$S:z+2}
A.bIm.prototype={
$1(d){return d.a===D.dO},
$S:z+0}
A.bIn.prototype={
$1(d){var w=this.a.gr6(),v=d.d
return C.e.a5(w.dq(B.ah(B.K(v),B.U(v),B.aa(v),0,0,0,0)).a,864e8)===this.b},
$S:2}
A.bIp.prototype={
$2(d,e){var w,v=d.b,u=v[1]
if(u==null){v=v[2]
v.toString}else v=u
w=this.a.a.qW(v)
return w==null?null:this.b.$1(new A.bIl(w))},
$S:z+2}
A.bIl.prototype={
$1(d){return d.ax===this.a},
$S:2}
A.bIq.prototype={
$1(d){return d.dx!=null},
$S:2}
A.bIr.prototype={
$1(d){return d.c==="the"},
$S:z+0}
A.bIs.prototype={
$2(d,e){return this.a.length===2?D.deQ:D.cHx},
$S:z+1}
A.bIt.prototype={
$2(d,e){return B.c([e[0],e[1],D.Fp],x.U)},
$S:z+1}
A.bIu.prototype={
$2(d,e){var w=this.a,v=C.b.hR(w,new A.bIk(d)),u=v+(d.b[1]==="before"?-1:1)
if(v<0||u<0||u>=w.length||u>3)return null
w=D.Oe[u]
return B.c([D.uL,A.oT(w,w),D.Fq],x.U)},
$S:z+2}
A.bIk.prototype={
$1(d){return A.LI(d).j(0,this.a.b[2])},
$S:2}
A.bIv.prototype={
$2(d,e){var w=C.b.hR(e,new A.bIj()),v=B.c([C.b.gE(e)],x.U)
C.b.C(v,C.b.dH(e,w))
v.push(D.Fr)
C.b.C(v,C.b.b_(e,2,w))
return v},
$S:z+1}
A.bIj.prototype={
$1(d){var w=d.c
return w==="was"||w==="were"},
$S:z+0}
A.bHz.prototype={
$1(d){var w,v=d==null?null:this.a.rL(d),u=!1
if(v!=null)if(v.b==="ref"){w=v.a
if(w.length===1){u=C.b.gU(w)
u=!(u.x!=null&&u.w!=null)}}return u?C.b.gU(v.a):null},
$S:1294}
A.bHi.prototype={
$1(d){return d.e=!1},
$S:9}
A.bHj.prototype={
$1(d){return d.bq(C.h.eZ(Math.abs(d.a)/100)*100)},
$S:9}
A.bHk.prototype={
$1(d){return d.e=!1},
$S:9}
A.bHr.prototype={
$1(d){return d.bq(d===this.a?this.b:this.c)},
$S:9}
A.bHs.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)&&Math.abs(d.a)===this.a.fe(this.b[0],this.c.mk(d))
else w=!1
return w},
$S:2}
A.bHt.prototype={
$1(d){return d.bq(this.a.fe(this.b[1],this.c.mk(d)))},
$S:9}
A.bHu.prototype={
$1(d){return d.bq(this.a.fe(this.b,this.c.mk(d)))},
$S:9}
A.bHv.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.bHw.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:34}
A.bHx.prototype={
$1(d){return d.bq(this.a)},
$S:9}
A.bHy.prototype={
$1(d){return d.bq(Math.abs(d.a)*this.a)},
$S:9}
A.bHl.prototype={
$1(d){return Math.abs(d.a)<=this.a},
$S:2}
A.bHm.prototype={
$1(d){var w=d.a,v=this.b
v=this.a?v:-v
return d.bq(Math.abs(w)+v)},
$S:9}
A.bHn.prototype={
$1(d){return d.bq(C.h.a3(Math.abs(d.a)/this.a))},
$S:9}
A.bHo.prototype={
$1(d){return d.bq(C.h.a3(Math.abs(d.a)/this.a))},
$S:9}
A.bHp.prototype={
$1(d){var w=this.a
d.go=w-this.b
d.bq(w)},
$S:9}
A.bHq.prototype={
$1(d){var w,v=this,u=B.b("\\btip\\b",!0,!1)
if(u.b.test(v.a))d.go=v.b
u=d.a
w=v.b
if(v.c!=null)w=-w
d.bq(Math.abs(u)+w)},
$S:9}
A.bI5.prototype={
$1(d){return!(d.x!=null&&d.w!=null)},
$S:2}
A.bI6.prototype={
$1(d){d.fA(this.a.a)
d.y=null
return d},
$S:9}
A.bI7.prototype={
$1(d){var w=B.b("^(?:at|for|on|with)$",!0,!1)
return w.b.test(d.c)},
$S:z+0}
A.bIb.prototype={
$1(d){return d.a===D.dO},
$S:z+0}
A.bIc.prototype={
$1(d){return d.e=!1},
$S:9}
A.bId.prototype={
$1(d){return!(d.x!=null&&d.w!=null)},
$S:2}
A.bIe.prototype={
$1(d){return d.e=!1},
$S:9}
A.bIf.prototype={
$1(d){return d.e=!1},
$S:9}
A.bIg.prototype={
$1(d){return d.e=!1},
$S:9}
A.bIh.prototype={
$1(d){var w=this.a
d.z=w.z
d.d=w.d},
$S:9}
A.bIi.prototype={
$1(d){return!(d.x!=null&&d.w!=null)&&!d.at},
$S:2}
A.bI8.prototype={
$2(d,e){return d+e.a},
$S:34}
A.bI9.prototype={
$1(d){var w
if(d!==C.b.gE(this.a))d.e=!1
else{d.a=this.b
w=this.c
if(w.length!==0)d.c=A.le(w)}},
$S:9}
A.bIa.prototype={
$1(d){return d.bq(d===this.a?this.b:this.c)},
$S:9}
A.bIO.prototype={
$2(d,e){return new A.bz(D.a0,d.b,"",e,null,!0,!0,0,null,!1,null,!1)},
$S:z+21}
A.bIP.prototype={
$1(d){var w=this.b.a,v=B.A(w).i("n<1>")
w=B.x(new B.n(w,new A.bIQ(),v),v.i("w.E"))
return this.a.fe(d,w)},
$S:z+22}
A.bIQ.prototype={
$1(d){return d.a===D.ak},
$S:z+0}
A.bIC.prototype={
$2(d,e){return B.c([C.b.gE(e)],x.U)},
$S:z+1}
A.bID.prototype={
$2(d,e){return B.c([C.b.gE(e)],x.U)},
$S:z+1}
A.bIE.prototype={
$2(d,e){var w,v=d.b[2]
v.toString
w=B.as(v,null)
return w>1&&!C.b.gG(e).f?B.c([this.a.$2(C.b.gE(e),this.b.$1(C.b.gE(e))*w)],x.U):null},
$S:z+2}
A.bIG.prototype={
$2(d,e){var w,v=this.a.$1(C.b.gE(e)),u=d.b,t=u[3]
t.toString
w=B.as(t,null)
t=C.b.gE(e)
return B.c([this.b.$2(t,C.h.a3(v*(u[2]==="plus"?100+w:100-w)/100))],x.U)},
$S:z+1}
A.bIH.prototype={
$2(d,e){var w=B.A(e).i("n<1>"),v=B.x(new B.n(e,new A.bIB(),w),w.i("w.E")),u=this.a.$1(C.b.gE(v))-this.b.fe(C.b.gG(v),D.cm)
return u>0?B.c([this.c.$2(C.b.gE(v),u)],x.U):null},
$S:z+2}
A.bIB.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.bII.prototype={
$2(d,e){var w,v=B.A(e).i("n<1>"),u=B.x(new B.n(e,new A.bIA(),v),v.i("w.E"))
v=d.b[2]
v.toString
w=B.as(v,null)
return w>1?B.c([this.a.$2(C.b.gE(u),this.b.$1(C.b.gE(u))*w)],x.U):null},
$S:z+2}
A.bIA.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.bIJ.prototype={
$2(d,e){var w=C.b.kR(e,new A.bIz()),v=C.b.gE(e),u=this.b.fe(C.b.gE(e),D.cm),t=d.b[3]
t.toString
t=B.c([this.a.$2(v,u*B.as(t,null))],x.U)
if(w===C.b.gE(e))t.push(w)
return t},
$S:z+1}
A.bIz.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.bIK.prototype={
$2(d,e){var w,v,u,t,s,r,q=d.b,p=q[1]
p.toString
w=B.as(p,null)
p=!0
if(w>=2)if(!C.b.gE(e).f){p=B.b("s ",!0,!1)
v=q[2]
v.toString
p=!p.b.test(v)}if(p)return null
u=C.b.kR(e,new A.bIy())
if(u!==C.b.gE(e)){p=B.b("\\b(?:and|for|from)\\b",!0,!1)
q=q[2]
q.toString
q=p.b.test(q)}else q=!0
if(q)return null
q=B.c([],x.U)
for(p=C.b.b_(e,1,e.length-1),v=p.length,t=0;t<p.length;p.length===v||(0,B.o)(p),++t){s=p[t]
if(s.a===D.ak){r=s.c
r=r!=="at"&&r!=="each"}else r=!1
if(r)q.push(s)}q.push(this.a.$2(u,this.b.$1(u)*w))
return q},
$S:z+2}
A.bIy.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.bIL.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.bIM.prototype={
$2(d,e){var w=B.b("\\bback\\b|\\bowes? me\\b",!0,!1),v=d.b[0]
v.toString
if(!w.b.test(v))return null
this.a.a=C.b.kR(e,new A.bIx())
return B.c([],x.U)},
$S:z+2}
A.bIx.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.bIN.prototype={
$2(d,e){var w=this,v=w.a.$1(C.b.gE(e))-w.b.fe(w.c,D.cm)
return v>0?B.c([w.d.$2(C.b.gE(e),v)],x.U):null},
$S:z+2}
A.bIF.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.aHY.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.aHZ.prototype={
$1(d){return d.a===D.ak},
$S:z+0}
A.aI4.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.aHS.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k=B.c([],x.o),j=new A.aHT(B.H(x.N),k)
for(w=this.a.b,v=w.length,u=0;u<w.length;w.length===v||(0,B.o)(w),++u){t=w[u]
s=C.c.T(t.b.toLowerCase())
j.$2(s,t)
j.$2(s+" account",t)
j.$2(s+" pot",t)
j.$2(s+" fund",t)
if(C.c.bA(s," account"))j.$2(C.c.P(s,0,s.length-8),t)
r=C.b.gE(s.split(" "))
if(B.ep(s," ",0)&&r.length>4)j.$2(r,t)
if(!B.ep(s," ",0)&&s.length>6)j.$2(C.c.P(s,0,3)+" "+C.c.a7(s,3),t)}for(u=0;u<6;++u){q={}
v=D.cyu[u]
q.a=null
p=v.a
q.a=v.b
for(o=w.length,n=p!=="",m=0;m<w.length;w.length===o||(0,B.o)(w),++m){t=w[m]
l=C.c.bX(t.b.toLowerCase(),B.b("[^\\w\xe4\xf6\xfc\xdf]+",!0,!1))
if(n&&t.c===p||C.b.A(l,new A.aHQ(q))){for(o=J.a0(v.c);o.k();)j.$2(o.gu(),t)
break}}}C.b.cd(k,new A.aHR())
return k},
$S:486}
A.aHT.prototype={
$2(d,e){if(d.length>1&&this.a.D(0,d))this.b.push(new B.d(d,e))},
$S:215}
A.aHQ.prototype={
$1(d){return J.dg(this.a.a,new A.aHP(d))},
$S:3}
A.aHP.prototype={
$1(d){var w=this.a
return d.length<4?w===d:C.c.a9(w,d)},
$S:3}
A.aHR.prototype={
$2(d,e){return C.e.bi(e.a.length,d.a.length)},
$S:487}
A.aI_.prototype={
$1(d){return d.a==="konto"},
$S:12}
A.aI0.prototype={
$1(d){return d.d},
$S:12}
A.aHU.prototype={
$1(d){return d.a==="cash"},
$S:488}
A.aI5.prototype={
$1(d){return d.a==="savings"},
$S:488}
A.aI6.prototype={
$1(d){return!d.d},
$S:12}
A.aI2.prototype={
$1(d){var w=d.b,v=this.a.b
return w.toLowerCase()===v&&v.length>3},
$S:12}
A.aI3.prototype={
$2(d,e){var w,v=null,u=this.a,t=A.LY(u.b)!=null&&!D.eJE.j(0,u.b),s=this.b,r=C.c.oM(C.c.P(s.gc0(),0,d.b.index))
if(t){w=B.b("(?:from|to|into|onto|out of|in|with|in my|to my|from my|the|for)$",!0,!1)
w=!w.b.test(r)}else w=!1
if(w)return v
if(u.b==="account"){w=B.b("^ (?:fee|fees)",!0,!1)
s=C.c.a7(s.gc0(),d.gbk())
s=w.b.test(s)}else s=!1
if(s)return v
return B.c([new A.bz(D.y6,new B.aq(e,new A.aI1(),B.A(e).i("aq<1,i>")).a8(0," "),"",0,v,!1,!1,0,v,!1,u.a,!1)],x.U)},
$S:z+2}
A.aI1.prototype={
$1(d){return d.b},
$S:z+4}
A.aHV.prototype={
$1(d){return d.a===D.ak},
$S:z+0}
A.aHW.prototype={
$1(d){return d.c},
$S:z+4}
A.aHX.prototype={
$1(d){return!d.r&&A.xA(d.b)===A.xA(this.a.c)},
$S:6}
A.aHN.prototype={
$1(d){var w=$.djY()
return!w.b.test(d.c)},
$S:z+0}
A.aHO.prototype={
$1(d){return d.b},
$S:z+4}
A.bTP.prototype={
$1(d){var w=d.h(0,2)
if(w==null)w="loan"
return"paid back "+w+" "+B.e(d.h(0,1))},
$S:0}
A.bTQ.prototype={
$1(d){return B.e(d.h(0,1))+" paid me back "+B.e(d.h(0,2))},
$S:0}
A.bTR.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bU1.prototype={
$1(d){return"refund bottles "+B.e(d.h(0,1))},
$S:0}
A.bUc.prototype={
$1(d){return"refund water bill "+B.e(d.h(0,1))},
$S:0}
A.bUn.prototype={
$1(d){return"earned "+B.e(d.h(0,1))+" babysitting"},
$S:0}
A.bUy.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bUz.prototype={
$1(d){var w=d.h(0,1)
w.toString
return A.dd(A.cX(w).a).length!==0?"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2)):""},
$S:0}
A.bUA.prototype={
$1(d){var w,v=$.cZ4
if(v!=null)if(v!==""){w=d.h(0,2)
w.toString
w=!A.bTM(v,w)
v=w}else v=!1
else v=!0
return v?"refund "+B.e(d.h(0,2))+" "+B.e(d.h(0,1)):""},
$S:0}
A.bUB.prototype={
$1(d){return"refund "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bUC.prototype={
$1(d){var w=d.h(0,1)==="class action"?"settlement":d.h(0,1)
return"refund from "+B.e(w)+" "+B.e(d.h(0,2))},
$S:0}
A.bTS.prototype={
$1(d){return"refund "+B.e(d.h(0,2))+" "+B.e(d.h(0,3))},
$S:0}
A.bTT.prototype={
$1(d){return"refund expenses "+B.e(d.h(0,1))},
$S:0}
A.bTU.prototype={
$1(d){var w=d.h(0,1)
if(w==null)w=d.h(0,3)
if(w==null)w=""
return"refund "+w+" "+B.e(d.h(0,2))},
$S:0}
A.bTV.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bTW.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bTX.prototype={
$1(d){return"cashback "+B.e(d.h(0,1))},
$S:0}
A.bTY.prototype={
$1(d){return"made "+B.e(d.h(0,1))+" in tips"},
$S:0}
A.bTZ.prototype={
$1(d){return"earned "+B.e(d.h(0,2))},
$S:0}
A.bU_.prototype={
$1(d){return"sold "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bU0.prototype={
$1(d){return"sold "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bU2.prototype={
$1(d){return"sold "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bU3.prototype={
$1(d){return B.e(d.h(0,1))+" gave me "+B.e(d.h(0,2))},
$S:0}
A.bU4.prototype={
$1(d){return"refund found "+B.e(d.h(0,1))},
$S:0}
A.bU5.prototype={
$1(d){var w,v=d.h(0,1)
if(v==null)v=d.h(0,3)
w=d.h(0,2)
if(w==null)w=d.h(0,4)
return"gave "+B.e(v)+" "+B.e(w)},
$S:0}
A.bU6.prototype={
$1(d){return"refund tax "+B.e(d.h(0,1))},
$S:0}
A.bU7.prototype={
$1(d){return"earned "+B.e(d.h(0,2))+" from "+B.e(d.h(0,1))},
$S:0}
A.bU8.prototype={
$1(d){return"earned "+B.e(d.h(0,2))+" from "+B.e(d.h(0,1))},
$S:0}
A.bU9.prototype={
$1(d){return"earned "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bUa.prototype={
$1(d){return"sold "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bUb.prototype={
$1(d){return"refund "+B.e(d.h(0,2))+" "+B.e(d.h(0,3))},
$S:0}
A.bUd.prototype={
$1(d){return B.e(d.h(0,1))+" gave me "+B.e(d.h(0,2))},
$S:0}
A.bUe.prototype={
$1(d){return B.e(d.h(0,2))+" gave me "+B.e(d.h(0,1))},
$S:0}
A.bUf.prototype={
$1(d){return"got "+B.e(d.h(0,1))+" for my birthday"},
$S:0}
A.bUg.prototype={
$1(d){return"received "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bUh.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bUi.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
v=A.bs(v)
if(d.h(0,2)==null)w=0
else{w=d.h(0,2)
w.toString
w=A.bs(w)}return"refund rent deposit "+C.h.ar(v-w,2)},
$S:0}
A.bUj.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bUk.prototype={
$1(d){var w,v=$.axC(),u=d.h(0,0)
u.toString
if(v.b.test(u)){v=d.h(0,2)
v.toString
v=A.bs(v)
u=d.h(0,3)
u.toString
u=v>A.bs(u)
v=u}else v=!1
if(v){v=d.h(0,1)
u=d.h(0,2)
u.toString
u=A.bs(u)
w=d.h(0,3)
w.toString
w=B.e(v)+" "+C.h.ar(u-A.bs(w),2)
v=w}else{v=d.h(0,0)
v.toString}return v},
$S:0}
A.bUl.prototype={
$1(d){var w=d.h(0,3)
if(w==null)w=d.h(0,1)
return"refund from "+B.e(w)+" "+B.e(d.h(0,2))},
$S:0}
A.bUm.prototype={
$1(d){var w=d.h(0,1)
w.toString
return"refund "+C.c.F(w,B.b(" (?:company|provider)",!1,!1)," bill")+" "+B.e(d.h(0,2))},
$S:0}
A.bUo.prototype={
$1(d){return"received "+B.e(d.h(0,2))+" for "+B.e(d.h(0,1))},
$S:0}
A.bUp.prototype={
$1(d){return B.e(d.h(0,2))+" gave me "+B.e(d.h(0,1))},
$S:0}
A.bUq.prototype={
$1(d){return B.e(d.h(0,1))+" paid me back "+B.e(d.h(0,2))},
$S:0}
A.bUr.prototype={
$1(d){return"made "+B.e(d.h(0,1))+" in tips"},
$S:0}
A.bUs.prototype={
$1(d){return"earned "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bUt.prototype={
$1(d){return"refund bottles "+B.e(d.h(0,1))},
$S:0}
A.bUu.prototype={
$1(d){var w=d.h(0,2)
if(w==null)w=""
return"refund "+w+" "+B.e(d.h(0,1))},
$S:0}
A.bUv.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bUw.prototype={
$1(d){var w=B.b("\\b(?:back|returned|refunded|gave|sent)\\b",!1,!1),v=d.h(0,0)
v.toString
if(w.b.test(v)){w=d.h(0,1)
w.toString
w=C.c.j(w,"down")?"payment":"rent deposit"
w="refund "+w+" "+B.e(d.h(0,2))}else{w=d.h(0,0)
w.toString}return w},
$S:0}
A.bUx.prototype={
$1(d){return B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bTN.prototype={
$1(d){var w=this.a
return C.b.A(d.e.a,w.gb3(w))},
$S:z+3}
A.bTO.prototype={
$1(d){return C.b.j(d.e.a,"tools")},
$S:z+3}
A.bTJ.prototype={
$1(d){var w=B.aG(["food","eat","groceries"],x.N)
return C.b.A(d.e.a,w.gb3(w))},
$S:z+3}
A.bUD.prototype={
$1(d){var w,v=this.a.a
switch(v){case"$1 repair":v=B.e(d.b[1])+" repair"
break
case"$1|$2":v=d.b
w=v[2]
v=w==null?"":B.e(v[1])+" "+B.e(w)+" "
break
default:break}return v},
$S:0}
A.bUE.prototype={
$1(d){var w=$.cUw()
return w.b.test(d)&&A.dd(A.cX(d).a).length!==0},
$S:3}
A.bTK.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[3])+" minus "+B.e(w[2])},
$S:0}
A.bTL.prototype={
$1(d){d.toString
return A.bs(d)},
$S:1298}
A.bVW.prototype={
$1(d){return d.length!==0},
$S:3}
A.bYV.prototype={
$1(d){return!C.c.j(d.c.toLowerCase(),this.a)},
$S:2}
A.bYD.prototype={
$1(d){return d.b.toLowerCase()===this.a.toLowerCase()},
$S:6}
A.bZQ.prototype={
$1(d){var w=B.b("[\\s,.]+",!1,!1)
return C.c.T(B.B(d,w," "))},
$S:21}
A.bZP.prototype={
$1(d){return this.a.$1(C.c.F(A.Eb(d),$.d45(),""))},
$S:21}
A.bZO.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
w=A.bs(u)-e
if(w>0&&e>0)v=B.e(v[1])+C.h.ar(w,2)
else{v=v[0]
v.toString}return v},
$S:1299}
A.bYW.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bYX.prototype={
$1(d){return B.e(d.b[1])+"water bill "},
$S:0}
A.bYY.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])+" "+B.e(w[3])},
$S:0}
A.bYZ.prototype={
$1(d){var w=d.b,v=w[1]
if(v==null)v=""
return"birthday gift "+v+" "+B.e(w[2])},
$S:0}
A.bZ_.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bZ0.prototype={
$1(d){return"I "+B.e(d.b[1])+" "},
$S:0}
A.bZ1.prototype={
$1(d){var w=d.b
return"got "+B.e(w[1])+" from "+B.e(w[2])+", got "+B.e(w[3])+" from "+B.e(w[4])},
$S:0}
A.bZc.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])+", "+B.e(w[3])+" "+B.e(w[4])},
$S:0}
A.bZn.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bZy.prototype={
$1(d){var w=$.d3U(),v=d.b,u=v[1]
u.toString
if(w.b.test(u)){w=v[0]
w.toString}else w=B.e(v[1])+", "+B.e(v[2])
return w},
$S:0}
A.bZJ.prototype={
$1(d){var w=d.b
return"refund from "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bZK.prototype={
$1(d){var w=d.b
return"refund from "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bZL.prototype={
$1(d){var w=d.b
return"paid "+B.e(w[2])+" for "+B.e(w[1])},
$S:0}
A.bZM.prototype={
$1(d){var w=d.b
return"refund "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bZN.prototype={
$1(d){var w=d.b
return"got "+B.e(w[2])+" from "+B.e(w[1])},
$S:0}
A.bZ2.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])},
$S:0}
A.bZ3.prototype={
$1(d){var w=d.b
return"earned "+B.e(w[2])+" for "+B.e(w[1])},
$S:0}
A.bZ4.prototype={
$1(d){var w=d.b,v=w[1]
if(v==null){v=w[2]
v.toString}if(A.bs(v)>=70){v=w[1]
if(v==null){v=w[2]
v.toString}v=A.bs(v)<=250}else v=!1
if(v){w=w[0]
w.toString
w=C.c.F(w,B.b("boots",!1,!1),"pair of boots")}else{w=w[0]
w.toString}return w},
$S:0}
A.bZ5.prototype={
$1(d){var w=d.b,v=w[1]
return"took "+B.e(v==null?w[2]:v)+" out of "},
$S:0}
A.bZ6.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])},
$S:0}
A.bZ7.prototype={
$1(d){var w,v=d.b,u=v[1]
u.toString
u=A.bs(u)
w=v[2]
w.toString
if(u>A.iG(w)){v=v[1]
v.toString}else{v=v[0]
v.toString}return v},
$S:0}
A.bZ8.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bs(u)
w=v[1]
w.toString
if(u<A.bs(w))v=" "+B.e(v[2])
else{v=v[0]
v.toString}return v},
$S:0}
A.bZ9.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bs(u)
w=v[1]
w.toString
if(u<A.bs(w))v=" "+B.e(v[2])
else{v=v[0]
v.toString}return v},
$S:0}
A.bZa.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bZb.prototype={
$1(d){var w=d.b
return"sold "+B.e(w[1])+" for "+B.e(w[2])},
$S:0}
A.bZd.prototype={
$1(d){var w=d.b,v=w[3]
return B.e(v)+" "+B.e(w[1])+", "+B.e(v)+" "+B.e(w[2])},
$S:0}
A.bZe.prototype={
$1(d){var w=d.b,v=w[1]
v.toString
if(A.dd(A.cX(v).a).length!==0){v=w[2]
v.toString
v=A.dd(A.cX(v).a).length!==0}else v=!1
if(v)w=B.e(w[1])+" "+B.e(w[3])+", "+B.e(w[2])+" "+B.e(w[4])
else{w=w[0]
w.toString}return w},
$S:0}
A.bZf.prototype={
$1(d){return"paid "+B.e(d.b[1])+" with tip"},
$S:0}
A.bZg.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bZh.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bZi.prototype={
$1(d){var w=d.b
return B.e(w[1])+" each for "+B.e(w[2])},
$S:0}
A.bZj.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bZk.prototype={
$1(d){var w=d.b
return B.e(w[2])+" payment "+B.e(w[1])},
$S:0}
A.bZl.prototype={
$1(d){return"and "+B.e(d.b[1])+" too"},
$S:0}
A.bZm.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+" in a new category "+B.e(v)},
$S:0}
A.bZo.prototype={
$1(d){var w=d.b
return B.e(w[1])+" minus "+B.e(w[2])},
$S:0}
A.bZp.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bs(u)
w=v[1]
w.toString
if(u>A.bs(w)){v=v[2]
v.toString}else{v=v[0]
v.toString}return v},
$S:0}
A.bZq.prototype={
$1(d){return B.e(d.b[1])+" "},
$S:0}
A.bZr.prototype={
$1(d){return"split it between "+B.e(d.b[1])},
$S:0}
A.bZs.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bZt.prototype={
$1(d){var w=d.b[1]
return w==null?"":w},
$S:0}
A.bZu.prototype={
$1(d){var w=d.h(0,1)
w.toString
return w},
$S:0}
A.bZv.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bZw.prototype={
$1(d){return B.e(d.b[1])+"at "},
$S:0}
A.bZx.prototype={
$1(d){return"that's "+B.e(d.b[1])},
$S:0}
A.bZz.prototype={
$1(d){var w=d.b,v=w[2],u=w[1]
return"gift for "+B.e(v)+" "+B.e(u)+", gift for "+B.e(w[3])+" "+B.e(u)},
$S:0}
A.bZA.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+", "+B.e(v)+" "+B.e(w[3])},
$S:0}
A.bZB.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+", "+B.e(v)+" "+B.e(w[3])},
$S:0}
A.bZC.prototype={
$1(d){var w=d.h(0,1)
w.toString
return C.h.ar(A.bs(w)/2,2)},
$S:0}
A.bZD.prototype={
$1(d){return" "+B.e(d.b[1])},
$S:0}
A.bZE.prototype={
$1(d){var w=d.b[2]
w.toString
return w},
$S:0}
A.bZF.prototype={
$1(d){return"on "+B.e(d.b[1])+" "},
$S:0}
A.bZG.prototype={
$1(d){var w=d.b
return B.e(w[1])+" me back "+B.e(w[2])},
$S:0}
A.bZH.prototype={
$1(d){var w=d.b
return"refund for "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bZI.prototype={
$1(d){var w=d.b,v=w[2]
w=w[1]
w.toString
return B.e(v)+" "+C.h.ar(A.bs(w)/2,2)},
$S:0}
A.bYU.prototype={
$2(d,e){return d+" "+C.h.ar(e,2)},
$S:1300}
A.bYT.prototype={
$1(d){var w=this.a
return w.gSD().j(0,d)?w.j6(d):null},
$S:76}
A.bYE.prototype={
$1(d){return C.c.T(d).length!==0},
$S:3}
A.bYS.prototype={
$2(d,e){var w
d.db=null
d.db=d.aT()
d.bq(e)
w=this.a
w.bh=w.b8=w.by=""
return new B.I(this.b,C.j,B.aG([d],x.a))},
$S:1301}
A.bYF.prototype={
$1(d){return d.e&&d.x!=null&&d.w!=null},
$S:2}
A.bYG.prototype={
$1(d){var w=this.a
return d.x===w||d.w===w},
$S:2}
A.bYI.prototype={
$1(d){return!d.e},
$S:2}
A.bYJ.prototype={
$1(d){var w
if(d.length>2){w=this.a
w=d===w||d+"s"===w}else w=!1
return w},
$S:3}
A.bYK.prototype={
$1(d){return d.b===C.b.gE(this.a)+d.a},
$S:477}
A.bYL.prototype={
$1(d){return d.b.test(this.a)},
$S:82}
A.bYQ.prototype={
$1(d){var w=this.a
return B.aB(new B.n(w,new A.bYR(C.c.T(d).toLowerCase()),B.A(w).i("n<1>")))},
$S:137}
A.bYR.prototype={
$1(d){var w=d.c,v=this.a
return w.toLowerCase()===v||C.b.j(B.c(w.toLowerCase().split(" "),x.s),v)},
$S:2}
A.bYM.prototype={
$1(d){return Math.abs(d.a)===this.a},
$S:2}
A.bYN.prototype={
$1(d){return d.y!=null},
$S:2}
A.bYO.prototype={
$1(d){return d.y},
$S:439}
A.bYP.prototype={
$1(d){return d.toLowerCase()===this.a.b[2].toLowerCase()},
$S:3}
A.bYH.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:34}
A.c_v.prototype={
$1(d){return d.b.test(this.a)},
$S:82}
A.c_E.prototype={
$1(d){return this.a[d.a].e&&!d.b.e},
$S:28}
A.c_F.prototype={
$1(d){return d.a},
$S:1302}
A.c_G.prototype={
$2(d,e){return e},
$S:22}
A.bZV.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.c_g.prototype={
$1(d){var w=B.b("[^\\d.]",!1,!1)
w=B.dl(B.B(d,w,""))
return w==null?0:w},
$S:63}
A.bZY.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)&&!d.at
else w=!1
return w},
$S:2}
A.bZZ.prototype={
$1(d){return d<J.aD(this.a)},
$S:19}
A.c__.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:34}
A.c_8.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.bZW.prototype={
$1(d){var w,v,u,t=B.c([],x.R)
for(w=J.a0(this.a);w.k();){v=w.gu()
if(v.e)u=!(v.x!=null&&v.w!=null)&&v.c.toLowerCase()===d
else u=!1
if(u)t.push(v)}return t},
$S:1303}
A.bZX.prototype={
$2(d,e){var w,v,u
for(w=d.length,v=0;v<d.length;d.length===w||(0,B.o)(d),++v){u=d[v]
u.db=null
u.db=u.aT()
e.$1(u)}w=this.a
w.bh=w.b8=w.by=""
return new B.I(this.b,C.j,B.bq(d,x.a))},
$S:1304}
A.c_9.prototype={
$1(d){return d.d=this.a},
$S:9}
A.c_a.prototype={
$1(d){return d.e},
$S:2}
A.c_b.prototype={
$1(d){return d.fA(this.a)},
$S:9}
A.c_c.prototype={
$1(d){return d.e=!1},
$S:9}
A.c_d.prototype={
$1(d){return d.bq(C.h.a3(Math.abs(d.a)/2))},
$S:9}
A.c_e.prototype={
$1(d){return d.bq(this.a)},
$S:9}
A.c_h.prototype={
$1(d){var w=B.c((""+d).split(""),x.s)
C.b.hc(w)
return C.b.hk(w)},
$S:43}
A.c_f.prototype={
$1(d){var w=this.a
return d.bq((C.e.S(w,10)*10+C.e.a5(w,10))*100+C.e.S(this.b,100))},
$S:9}
A.c_0.prototype={
$1(d){return d.bq(C.h.a3(Math.abs(d.a)/2))},
$S:9}
A.c_1.prototype={
$1(d){return d.fA(this.a)},
$S:9}
A.c_2.prototype={
$1(d){var w=this.a.b[2]
w.toString
return d.as=A.le(w)},
$S:9}
A.c_3.prototype={
$1(d){return d.e=!1},
$S:9}
A.c_4.prototype={
$1(d){return d.c.length!==0},
$S:2}
A.c_5.prototype={
$1(d){var w=!1
if(d.e)if(d.c.length!==0){w=this.a.b[1]
w.toString
w=A.Ec(d,w)===Math.abs(d.a)}return w},
$S:2}
A.c_6.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.c_7.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.c_J.prototype={
$1(d){return C.b.A(this.a,new A.c_K(d))},
$S:3}
A.c_K.prototype={
$1(d){return d.c.toLowerCase()===this.a.toLowerCase()},
$S:2}
A.c_H.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.c_I.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.c_A.prototype={
$1(d){return B.e(d.b[1])+" everything except"},
$S:0}
A.c_B.prototype={
$1(d){return d.e},
$S:2}
A.c_C.prototype={
$1(d){return d.a===0},
$S:z+3}
A.c_D.prototype={
$1(d){return d.e},
$S:2}
A.c_i.prototype={
$0(){var w,v,u,t,s,r,q,p=B.c([],x.R)
for(w=B.bi(this.a,0,x.a),v=J.a0(w.a),w=w.b,u=new B.bQ(v,w),t=this.b;u.k();){s=u.c
s=s>=0?new B.d(w+s,v.gu()):B.a4(B.aW())
r=s.a
q=s.b
p.push(A.B6(q,t.mA[r])?q:t.mA[r])}return p},
$S:231}
A.c_j.prototype={
$1(d){return A.OJ(d,this.a)},
$S:2}
A.c_k.prototype={
$1(d){return d.e},
$S:2}
A.c_l.prototype={
$1(d){return A.OJ(d,this.a)},
$S:2}
A.c_w.prototype={
$1(d){return d.length>2},
$S:3}
A.c_x.prototype={
$1(d){var w=this.a
return C.b.A(C.c.bX(d.c.toLowerCase(),B.b("[^a-z&]+",!1,!1)),w.gb3(w))},
$S:2}
A.c_y.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.c_z.prototype={
$1(d){return d.e},
$S:2}
A.c_t.prototype={
$1(d){return C.c.T(C.c.F(d,B.b("^(?:the|my) ",!1,!1),""))},
$S:21}
A.c_u.prototype={
$1(d){return d.length!==0},
$S:3}
A.c_s.prototype={
$1(d){return C.b.A(this.a,new A.c_r(d))},
$S:3}
A.c_r.prototype={
$1(d){return d.c.toLowerCase()===this.a},
$S:2}
A.c_n.prototype={
$3(d,e,f){var w,v=d.z,u=v==null?null:v.c
if(u==null){v=this.a
u=B.ah(B.K(v),B.U(v),B.aa(v),0,0,0,0)}d.bq(C.h.a3(e/f))
v=B.ah(B.K(u),B.U(u)+f,B.aa(u)-1,0,0,0,0)
w=d.z
w=w==null?null:w.e
d.z=new B.f5(C.ay,1,u,v,w===!0)},
$S:1305}
A.c_m.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.c_q.prototype={
$1(d){var w,v=this.a
v.db=null
v.db=v.aT()
v.bq(Math.abs(v.a)*d)
w=this.b
w.bh=w.b8=w.by=""
return new B.I(this.c,C.j,B.aG([v],x.a))},
$S:459}
A.c_o.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.c_p.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.c8X.prototype={
$1(d){var w=d.b
return B.e(w[2])+" my share is "+B.e(w[3])},
$S:0}
A.c8Y.prototype={
$1(d){var w=this.a,v=w.a,u=d.h(0,0)
u.toString
w.a=v+(" "+C.c.T(u))
return" "},
$S:0}
A.c8_.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.c=A.bs(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c80.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.c=A.bs(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c81.prototype={
$1(d){return this.a.ay=!0},
$S:10}
A.c8c.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.cx=A.bs(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c8n.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1-A.bs(C.c.F(u,B.b("[.,]+$",!1,!1),""))/100)},
$S:10}
A.c8y.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1-A.bs(C.c.F(u,B.b("[.,]+$",!1,!1),""))/100)},
$S:10}
A.c8J.prototype={
$1(d){var w,v,u=this.a
if(u.c==null){w=d.b
v=w[0]
v.toString
if(C.c.bA(v,"off")){v=B.b("\\d",!1,!1)
w=C.c.P(u.b,0,w.index)
w=v.b.test(w)}else w=!1}else w=!0
if(w)u.y*=0.5},
$S:10}
A.c8S.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1+A.bs(C.c.F(u,B.b("[.,]+$",!1,!1),""))/100)},
$S:10}
A.c8T.prototype={
$1(d){var w=this.a,v=w.y,u=D.ku.h(0,d.b[1])
u.toString
w.y=v*(1-1/u)},
$S:10}
A.c8U.prototype={
$1(d){var w=this.a
w.y*=0.6666666666666666
w.as=!0},
$S:10}
A.c8V.prototype={
$1(d){var w=this.a,v=w.w,u=d.b,t=u[1]
u=t==null?u[2]:t
u.toString
return w.w=v+A.bs(C.c.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c82.prototype={
$1(d){},
$S:10}
A.c83.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bs(C.c.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c84.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bs(C.c.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c85.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bs(C.c.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c86.prototype={
$1(d){var w=this.a,v=d.b,u=v[1]
u.toString
w.e=A.bs(C.c.F(u,B.b("[.,]+$",!1,!1),""))
v=v[2]
v.toString
w.f=A.bs(C.c.F(v,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c87.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.f=A.bs(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c88.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.f=A.bs(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c89.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.e=A.bs(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c8a.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.e=A.bs(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c8b.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bs(C.c.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c8d.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bs(C.c.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c8e.prototype={
$1(d){var w,v=B.b("^(?:and |but )?every",!1,!1),u=d.b,t=u[0]
t.toString
w=v.b.test(t)
v=this.a
t=v.y
if(w){u=D.ku.h(0,u[1])
u.toString
u=1/u}else{u=D.ku.h(0,u[1])
u.toString
u=1-1/u}v.y=t*u
v.as=!0},
$S:10}
A.c8f.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
w.y=v*(1-A.bs(C.c.F(u,B.b("[.,]+$",!1,!1),""))/100)
w.as=!0},
$S:10}
A.c8g.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
w.y=v*(A.bs(C.c.F(u,B.b("[.,]+$",!1,!1),""))/100)
w.as=!0},
$S:10}
A.c8h.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bs(C.c.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c8i.prototype={
$1(d){var w,v=this.a,u=v.x,t=this.b.b[1]
t.toString
t=A.iG(C.c.T(t))
w=d.b[1]
w.toString
v.x=u+t*A.bs(C.c.F(w,B.b("[.,]+$",!1,!1),""))
v.ax=!0},
$S:10}
A.c8j.prototype={
$1(d){},
$S:10}
A.c8k.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bs(C.c.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c8l.prototype={
$1(d){var w=this.a,v=w.x,u=d.b,t=u[1]
u=t==null?u[2]:t
u.toString
return w.x=v+2*A.bs(C.c.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c8m.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bs(C.c.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c8o.prototype={
$1(d){var w,v,u,t=this,s="[.,]+$",r=d.b,q=r[2]
if(q==null||q==="each")w=1
else{q=q
q.toString
w=A.iG(C.c.T(q))}if(r[2]==="each"){q=r[3]
q.toString
t.a.d=A.bs(C.c.F(q,B.b(s,!1,!1),""))
w=0}else{q=!1
if(w>1){v=r[4]
u=v
u.toString
if(!C.c.j(u,"each")){q=v
q.toString
q=!C.c.j(q,"apiece")}}if(q)w=1}q=B.b("^\\W*(?:and |but )?every\\w+(?: else)? (?:paid|pays)(?! me)",!1,!1)
v=r[0]
v.toString
if(q.b.test(v)){r=r[3]
r.toString
t.a.d=A.bs(C.c.F(r,B.b(s,!1,!1),""))
return}q=B.b("^\\W*(?:and |but )?every",!1,!1)
v=r[0]
v.toString
if(q.b.test(v)){q=r[3]
q.toString
t.a.CW=A.bs(C.c.F(q,B.b(s,!1,!1),""))}q=t.a
v=q.x
r=r[3]
r.toString
q.x=v+w*A.bs(C.c.F(r,B.b(s,!1,!1),""))},
$S:10}
A.c8p.prototype={
$1(d){},
$S:10}
A.c8q.prototype={
$1(d){},
$S:10}
A.c8r.prototype={
$1(d){},
$S:10}
A.c8s.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bs(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c8t.prototype={
$1(d){},
$S:10}
A.c8u.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bs(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c8v.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bs(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c8w.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bs(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c8x.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bs(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c8z.prototype={
$1(d){var w=this.a,v=d.b[1]
v.toString
w.d=A.bs(C.c.F(v,B.b("[.,]+$",!1,!1),""))
w.at=!0},
$S:10}
A.c8A.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bs(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c8B.prototype={
$1(d){var w,v,u,t=d.b[1]
if(t==null)t="half"
w=this.a
v=w.y
u=D.ku.h(0,t)
u.toString
w.y=v/u
w.as=!0},
$S:10}
A.c8C.prototype={
$1(d){var w=this.a,v=d.b[1]
v.toString
w.z=A.iG(C.c.T(v))+1
w.Q=!0},
$S:10}
A.c8D.prototype={
$1(d){var w=this.a
if(w.z===0)w.z=3
w.Q=!0},
$S:10}
A.c8E.prototype={
$1(d){var w,v=d.b,u=v[1]
u.toString
u=C.c.bX(u,B.b("[ ,]+",!1,!1))
w=new B.n(u,new A.c7Z(),B.A(u).i("n<1>")).gt(0)
if(w>1){u=B.b("(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)",!1,!1)
v=v[1]
v.toString
v=!u.b.test(v)}else v=!1
if(v)this.a.z=w},
$S:10}
A.c7Z.prototype={
$1(d){return!D.eGn.j(0,d)},
$S:3}
A.c8F.prototype={
$1(d){return this.a.Q=!0},
$S:10}
A.c8G.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.z=A.iG(C.c.T(w))},
$S:10}
A.c8H.prototype={
$1(d){return this.a.Q=!0},
$S:10}
A.c8I.prototype={
$1(d){var w,v=this.a
if(v.z===0){w=d.b[1]
w.toString
v.z=A.iG(C.c.T(w))}},
$S:10}
A.c8K.prototype={
$1(d){var w,v=this.a
if(v.z===0){w=d.b[1]
w.toString
v.z=A.iG(C.c.T(w))}},
$S:10}
A.c8L.prototype={
$1(d){var w=this.a,v=w.z
if(!(v>0)){v=d.b[1]
v.toString
v=A.iG(C.c.T(v))+1}return w.z=v},
$S:10}
A.c8M.prototype={
$1(d){var w,v=this.a,u=v.z
if(!(u>0)){u=B.b("\\band\\b(?! (?:i|me)\\b)|,",!1,!1)
w=d.b[0]
w.toString
u=u.b.test(w)?3:2}return v.z=u},
$S:10}
A.c8N.prototype={
$1(d){var w=this.a,v=w.z
if(!(v>0)){v=d.b[1]
v.toString
v=A.iG(C.c.T(v))+1}return w.z=v},
$S:10}
A.c8O.prototype={
$1(d){var w=this.a,v=w.z
return w.z=v>0?v:2},
$S:10}
A.c8P.prototype={
$1(d){var w=this.a,v=w.z
return w.z=v>0?v:3},
$S:10}
A.c8Q.prototype={
$1(d){},
$S:10}
A.c8R.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c8W.prototype={
$1(d){return A.jl(this.a,C.h.ar(d,d===C.h.j7(d)?0:2))},
$S:4}
A.aI8.prototype={
$1(d){var w=d.a
if(w!==D.bV)w=w===D.ak&&$.j2().j(0,d.c)&&w!==D.a0
else w=!0
return w},
$S:z+0}
A.aIj.prototype={
$1(d){return d.b},
$S:z+4}
A.aIk.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aIl.prototype={
$2(d,e){return d+e.b},
$S:z+24}
A.aJ5.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aJ6.prototype={
$1(d){return d.a===0},
$S:z+3}
A.aJ7.prototype={
$1(d){var w=d.a,v=this.a.length
return w<v&&w+d.b>v},
$S:z+3}
A.aII.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:34}
A.aIJ.prototype={
$1(d){return d===C.b.gG(this.a)&&!d.e},
$S:2}
A.aIL.prototype={
$1(d){return d.b.test(this.a)},
$S:82}
A.aIM.prototype={
$1(d){return J.dg(this.a.a,new A.aIK(d))},
$S:2}
A.aIK.prototype={
$1(d){return A.B6(this.a,d)},
$S:2}
A.aIN.prototype={
$1(d){var w=this.a
return C.b.A(B.c(d.c.toLowerCase().split(" "),x.s),w.gb3(w))},
$S:2}
A.aIm.prototype={
$1(d){return A.B6(d,this.a)},
$S:2}
A.aIn.prototype={
$1(d){var w=this.a.a
return d.b.test(w)},
$S:82}
A.aIo.prototype={
$1(d){var w,v,u=d.b,t=u[2]
t.toString
w=A.cX(t).a
if(w.length!==1||C.b.gU(w).a!==D.a0){u=u[0]
u.toString
return u}v=C.b.gU(w)
u=u[1]
return B.e(u)+B.e(v.f?C.h.ar(v.d/100,2):v.e)},
$S:0}
A.aIp.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[3])+" "+B.e(w[2])},
$S:0}
A.aIq.prototype={
$1(d){return B.e(d.b[1])+" divided by two"},
$S:0}
A.aIP.prototype={
$1(d){return d>=this.a||!J.cn(this.b,d).e},
$S:19}
A.aJ1.prototype={
$1(d){var w=this.a
w.bh=w.b8=""
return new B.I(this.b,C.j,d)},
$S:1307}
A.aIQ.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aIR.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.aJ2.prototype={
$1(d){var w=A.cX(d).a,v=B.A(w)
return B.a3(new B.el(new B.n(w,new A.aJ3(),v.i("n<1>")),new A.aJ4(),v.i("el<1,u>")))},
$S:209}
A.aJ3.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.aJ4.prototype={
$1(d){var w
if(d.f)w=d.d
else{w=d.e
w=(w==null?0:w)*100}return w/100},
$S:z+25}
A.aIU.prototype={
$1(d){return J.cn(this.a,d)},
$S:1308}
A.aIV.prototype={
$1(d){return d.c.toLowerCase()===this.a.b[1].toLowerCase()},
$S:2}
A.aIW.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.aIX.prototype={
$2(d,e){return d-Math.abs(J.cn(this.a,e).a)},
$S:22}
A.aIY.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.aIO.prototype={
$1(d){return Math.abs(J.cn(this.a.a,d).a)},
$S:27}
A.aIZ.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.aJ_.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aJ0.prototype={
$2(d,e){return d-this.a.$1(e)},
$S:22}
A.aIS.prototype={
$2(d,e){return d+this.a.$1(e)},
$S:22}
A.aIT.prototype={
$2(d,e){return d-this.a.$1(e)},
$S:22}
A.aI9.prototype={
$1(d){return A.B6(d.b,this.a.f6[d.a])},
$S:28}
A.aIa.prototype={
$1(d){return A.B6(d,this.a)},
$S:2}
A.aIb.prototype={
$1(d){return A.B6(d.b,this.a.eg[d.a])},
$S:28}
A.aIc.prototype={
$1(d){return d.e&&d.Q},
$S:2}
A.aId.prototype={
$1(d){return d.dy},
$S:2}
A.aIe.prototype={
$1(d){return d.c.length!==0},
$S:2}
A.aIf.prototype={
$1(d){return d.dy},
$S:2}
A.aIg.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.aIh.prototype={
$1(d){return A.OJ(d,this.a)},
$S:2}
A.aIi.prototype={
$1(d){return A.B6(d,this.a)},
$S:2}
A.aI7.prototype={
$1(d){var w
if(d.a===D.ak){w=$.j2().j(0,d.c)
w=!w}else w=!1
return w},
$S:z+0}
A.aIs.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.aIt.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.a0)if(w!==D.bV)w=w===D.ak&&$.j2().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.aIu.prototype={
$1(d){return d.e},
$S:2}
A.aIA.prototype={
$1(d){return d.e},
$S:2}
A.aIB.prototype={
$1(d){return!d.e.c},
$S:z+3}
A.aIC.prototype={
$1(d){return d.e},
$S:2}
A.aID.prototype={
$1(d){return d.e},
$S:2}
A.aIE.prototype={
$1(d){return d.dy},
$S:2}
A.aIr.prototype={
$1(d){var w,v,u,t,s,r
for(w=B.bi(d,0,x.a),v=J.a0(w.a),w=w.b,u=new B.bQ(v,w),t=this.a;u.k();){s=u.c
s=s>=0?new B.d(w+s,v.gu()):B.a4(B.aW())
r=s.b
if(t[s.a]&&!r.e){r.e=!0
r.db=null}}return d},
$S:131}
A.aIF.prototype={
$1(d){return d.e&&d.dy},
$S:2}
A.aIG.prototype={
$1(d){return d.e},
$S:2}
A.aIH.prototype={
$1(d){var w
if(d.e){w=this.a
w=A.OJ(d,w.a)||A.OJ(d,w.b)}else w=!1
return w},
$S:2}
A.aIv.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.aIw.prototype={
$1(d){return d.e&&d.dy},
$S:2}
A.aIx.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.aIy.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.a0)if(w!==D.bV)w=w===D.ak&&$.j2().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.aIz.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.cBF.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.aFF.prototype={
$1(d){return d.glF()},
$S:z+4}
A.aFD.prototype={
$1(d){return d>=this.a.b.index},
$S:19}
A.aFE.prototype={
$2(d,e){return d+e.glF().length+1},
$S:z+26}
A.cy2.prototype={
$0(){var w,v,u=this.a,t=u.a,s=this.b
if(t>=s.length)return null
w=D.zb.h(0,s[t])
if(w!=null){t=++u.a
v=t<s.length?D.ft.h(0,s[t]):null
if(v!=null&&v>0&&v<10){++u.a
return w+v}return w}v=D.ft.h(0,s[u.a])
if(v!=null)++u.a
return v},
$S:490}
A.cy1.prototype={
$0(){var w,v,u,t,s,r,q,p=this,o="^(?:hundred|thousand|grand)$",n=p.a,m=n.a,l=p.b,k=!1
if(m+1<l.length)if(l[m]==="a"){k=B.b(o,!0,!1)
w=l[n.a+1]
k=k.b.test(w)}if(k){++n.a
v=1}else v=p.c.$0()
if(v==null){n.a=m
return null}k=p.c
u=0
t=!1
for(;;){if(n.a<l.length){w=B.b(o,!0,!1)
s=l[n.a]
w=w.b.test(s)}else w=!1
if(!w)break
w=n.a
s=l[w]
r=n.a=w+1
u=s==="hundred"?u+v*100:(u+v)*1000
if(r<l.length&&l[r]==="and")n.a=r+1
q=k.$0()
if(q==null){n.a=r
v=0
t=!0
break}v=q
t=!0}if(t)n.b=!0
return t?u+v:v},
$S:490}
A.cBJ.prototype={
$2(d,e){var w=this.a,v=w.a
return w.a=B.B(v,d,e)},
$S:170}
A.cBK.prototype={
$1(d){return D.ft.aa(d)||D.zb.aa(d)||d==="hundred"},
$S:3}
A.czf.prototype={
$1(d){return new A.bz(D.a0,this.a.b,"",d*100,d,!0,!0,0,null,!1,null,!1)},
$S:z+27}
A.cz0.prototype={
$1(d){return d>=0&&d<this.a.length?this.a[d].c:""},
$S:43}
A.cz9.prototype={
$1(d){var w
if(d>=0){w=this.a
w=d<w.length&&w[d].a===D.a0}else w=!1
return w},
$S:19}
A.cz_.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.cBH.prototype={
$0(){var w=B.D(x.N,x.e),v=new A.cBI(w)
v.$2("eat =4: coffee, coffees, latte, lattes, cappuccino, espresso, americano, flat white, macchiato, mocha, cold brew, iced coffee, frappuccino, matcha, chai, hot chocolate, cup of tea, cup of coffee, bubble tea, boba, smoothie, milkshake, ice cream, gelato, frozen yogurt, froyo, bagel, muffin, donut, donuts, doughnut, doughnuts, croissant, pastry, pastries, cookie, brownie, slice of cake, scone\neat =9: hotel breakfast, dessert, desserts, starter, starters, appetizer, appetizers, side dish, main course, beer, beers, pint, pints, glass of wine, wine at the bar, cocktail, cocktails, shots, round of drinks, drinks, drink, cider, ciders, aperol, gin and tonic, margarita, margaritas, soft drink, happy hour\neat =6: mulled wine, eggnog, roasted chestnuts, hot toddy\nfun eat =15: christmas market, christmas fair, winter market\neat =13: burger, burgers, cheeseburger, hamburger, pizza, pizzas, slice of pizza, kebab, doner, d\xf6ner, gyros, falafel, shawarma, burrito, burritos, taco, tacos, nachos, quesadilla, hot dog, hot dogs, hotdog, sandwich, sarnie, sarnies, butty, sandwiches, wrap, sub, fries, chips and dip, fish and chips, chicken wings, wings, chicken nuggets, nuggets, ramen, pho, noodles, pad thai, curry, sushi, poke bowl, poke, dumplings, dim sum, tapas, soup, bento, paella, fast food, street food, snack bar, food truck, food court, breakfast, brunch, lunch, canteen, cafeteria, meal deal, pub lunch, work lunch\neat =35: dinner, supper, restaurant, takeaway, takeout, take out, take away, food delivery, steakhouse, steak dinner, sushi place, pizza place, pizzeria, burger place, meal, meal out, eating out, eat out, dining out, dinner out, bistro, diner, date night, room service, italian place, chinese place, indian place, thai place, mexican place, the italian, the chinese, the indian, the thai, a chinese, an indian, chinese food, indian food, thai food, italian food, mexican food, sunday roast, barbecue place, buffet\neat =9: cafe, caf\xe9, coffee shop, coffee place, ice cream parlor, ice cream parlour, ice cream place, tea room, juice bar\neat fun =18: night out, evening out, date night, pub, bar, wine bar, beer garden, brewery, bar tab\neat =10: ate, eaten\nfood =35: food, groceries, grocery, grocery shopping, grocery run, grocery store, supermarket, weekly shop, food shop, food shopping, corner shop, corner store, convenience store, farmers market, farmer's market, market, big shop, shopping for food, bodega, off licence, off license, liquor store, wine shop, deli, greengrocer, greengrocers, fishmonger, produce, food for the week, health food store, organic store\nfood =4: milk, bread, loaf of bread, eggs, egg, butter, cheese, yogurt, yoghurt, cream, flour, sugar, salt, pepper, rice, pasta, spaghetti, cereal, oats, oatmeal, granola, honey, jam, peanut butter, ketchup, mayo, mayonnaise, mustard, olive oil, oil, vinegar, spices, tofu, hummus, tortillas, beans, lentils, tomatoes, tomato, potatoes, onions, onion, garlic, carrots, cucumber, lettuce, salad, spinach, broccoli, mushrooms, peppers, avocado, avocados, corn, zucchini, courgette, eggplant, aubergine, fruit, fruits, veg, veggies, vegetables, apples, apple, bananas, banana, oranges, lemons, limes, berries, strawberries, blueberries, raspberries, grapes, melon, watermelon, pineapple, mango, mangoes, pears, peaches, cherries, nuts, almonds, peanuts, raisins, soda, coke, cola, pepsi, sprite, lemonade, juice, orange juice, apple juice, water, bottled water, bottle of water, sparkling water, energy drink, energy drinks, red bull, monster energy, tea, tea bags, coffee beans, ground coffee, instant coffee, coffee pods, oat milk, almond milk, chocolate, chocolate bar, candy, sweets, gummy bears, gum, chewing gum, chips, crisps, popcorn, pretzels, crackers, cookies, biscuits, snack, snacks, cake, pie, buns, rolls, baguette, frozen pizza, frozen food, ready meal, ready meals, soup cans, protein bar, protein bars, ice cubes, ice, baby corn, maple syrup, dip, salsa\nfood =12: meat, beef, ground beef, mince, chicken, chicken breast, pork, bacon, ham, sausages, sausage, turkey, salmon, tuna, fish, shrimp, prawns, seafood, steaks, steak, wine, bottle of wine, red wine, white wine, prosecco, champagne, vodka, whiskey, whisky, gin, rum, tequila, liquor, booze, alcohol, six pack, case of beer, crate of beer, butcher, butchers, butcher's, bakery, bakers, baker's, baker, birthday cake\ncare =10: shampoo, conditioner, shower gel, body wash, soap, hand soap, toothpaste, toothbrush, tooth brush, floss, dental floss, mouthwash, deodorant, razor, razors, razor blades, shaving cream, shaving foam, aftershave, lotion, body lotion, moisturizer, moisturiser, face cream, hand cream, sunscreen, sun cream, suncream, lip balm, chapstick, cotton pads, cotton buds, q-tips, qtips, tampons, pads, sanitary towels, tissues, kleenex, wet wipes, hair gel, hair spray, hairspray, hair dye, hair ties, hairbrush, comb, tweezers, nail clippers, nail file, nail scissors, toiletries, condoms, hand sanitizer, hand sanitiser, face mask, face wash, cleanser, dry shampoo, bubble bath, bath bomb, makeup remover\ncare =22: makeup, make up, make-up, lipstick, mascara, foundation, concealer, eyeliner, nail polish, nail varnish, perfume, cologne, cosmetics, skincare, skin care, serum, hair straightener, hair dryer, hairdryer, curling iron, electric toothbrush, drugstore, beauty products\nhair care =38: haircut, hair cut, hairdresser, hairdressers, hairdresser's, barber, barbers, barber's, hair salon, salon, highlights, blow dry, beard trim, getting my hair done, hair done\ncare =45: manicure, pedicure, nails done, nails, nail salon, waxing, facial, massage, spa, sauna, tanning, tattoo, piercing, eyebrows, lashes, beauty salon\nclothes =35: shirt, shirts, t-shirt, t-shirts, tshirt, tshirts, tee shirt, polo, blouse, top, tops, tank top, sweater, sweaters, jumper, jumpers, hoodie, hoodies, sweatshirt, cardigan, jeans, pants, trousers, shorts, leggings, sweatpants, joggers, skirt, dress, dresses, suit, blazer, jacket, jackets, coat, raincoat, winter coat, parka, vest, tie, belt, scarf, gloves, hat, cap, beanie, swimsuit, bikini, swim trunks, swimming trunks, pajamas, pyjamas, robe, uniform, clothes, clothing, outfit, new outfit, kids clothes, costume, tuxedo, maternity clothes, work clothes, sportswear\nclothes =14: socks, sock, underwear, boxers, panties, knickers, bra, bras, tights, pantyhose, stockings, dry cleaning, dry cleaner, dry cleaners, dry cleaner's, tailor, alterations\nclothes jewelry =45: handbag, purse, bag, tote bag, wallet, sunglasses, umbrella, backpack, rucksack\nshoes clothes =75: shoes, shoe, sneakers, trainers, boots, ankle boots, snow boots, winter boots, hiking boots, rain boots, work boots, leather boots, cowboy boots, walking boots, riding boots, chelsea boots, sandals, heels, high heels, flip flops, flip-flops, slippers, running shoes, loafers, wellies, shoe repair, cobbler, insoles, shoelaces, hiking boots, football boots, pair of shoes, pair of boots, pair of trainers, pair of sneakers\njewelry clothes gifts =70: watch, necklace, earrings, bracelet, ring, jewelry, jewellery, brooch, cufflinks\ntech =25: phone charger, charger, charging cable, cable, usb cable, hdmi cable, adapter, power bank, powerbank, usb stick, flash drive, memory card, sd card, mouse, mouse pad, mousepad, phone case, screen protector, extension cord, extension lead, power strip, batteries, battery, ink, ink cartridges, printer ink, toner, router, webcam, light bulb smart\ntech =120: headphones, earphones, earbuds, airpods, headset, keyboard, speaker, bluetooth speaker, hard drive, ssd, external drive, monitor, printer, scanner, smartwatch, apple watch, fitness tracker, fitbit, kindle, e-reader, alexa, echo dot, smart plug, projector, soundbar, remote control, graphics card, gpu, electronics, drone, dash cam, dashcam, screen repair, phone repair, phone screen, laptop repair\ntech =750: laptop, laptops, computer, pc, macbook, imac, desktop, tablet, ipad, iphone, phone, smartphone, new phone, samsung galaxy, tv, television, camera\ntech gaming =35: gaming mouse, controller, gamepad\ngaming fun tech =350: playstation, xbox, nintendo switch, nintendo, game console, console, steam deck\ngaming fun =35: video game, video games, computer game, game, games, pc game, steam, skins, v-bucks, robux, dlc, in-app purchase, in app purchase, app store\nmusic fun tech =30: guitar strings, vinyl, record, records, cd, cds, sheet music, drumsticks, guitar picks\nmusic fun hobby =250: guitar, piano, ukulele, violin, drums, synthesizer, microphone, amp\nmusic kids school fun =40: guitar lesson, guitar lessons, piano lesson, piano lessons, music lesson, music lessons, singing lessons, violin lessons, drum lessons\noffice school =8: pen, pens, pencil, pencils, notebook, notebooks, notepad, paper, printer paper, envelopes, stapler, staples, folder, folders, binder, highlighter, highlighters, eraser, ruler, post-its, sticky notes, calculator, planner, calendar, diary, stationery, office supplies, marker, markers, glue stick, scotch tape, photocopies, copies, printing, print shop\nschool office =40: school supplies, textbook, textbooks, tutoring, tutor, language course, online course, course, class, classes, evening class, workshop, seminar, exam fee, school trip, udemy, coursera, school lunch, school books, college books\nschool =900: tuition, tuition fees, school fees, student loan\nbooks fun school =14: kindle book, kindle books, book, books, novel, comic, comics, manga, cookbook, ebook, e-book, audiobook, audiobooks, bookstore, bookshop, puzzle book, crossword book\nbooks fun subs =5: magazine, magazines, newspaper, newspapers, sunday paper, paper this morning, newsstand, newsagent, newsagents\nhome care =9: toilet paper, cleaning stuff, loo roll, toilet roll, paper towels, kitchen roll, paper towel, napkins, dish soap, washing up liquid, dishwasher tablets, dishwasher tabs, dishwasher pods, detergent, laundry detergent, washing powder, fabric softener, bleach, cleaning supplies, cleaning products, cleaner spray, sponges, sponge, trash bags, garbage bags, bin bags, bin liners, foil, tin foil, aluminum foil, cling film, plastic wrap, saran wrap, baking paper, parchment paper, ziploc bags, zip lock bags, freezer bags, broom, mop, bucket, duster, rubber gloves, air freshener, insect spray, bug spray, lightbulb, lightbulbs, matches, lighter fluid, limescale remover, drain cleaner, stain remover, laundry basket, clothes pegs, hangers, coat hangers, ironing board, trash can, bin, household stuff, household items\nhome clothes =8: laundry, laundromat, launderette, laundrette, washing\nkitchen home furniture =22: pan, frying pan, pot, pots, pots and pans, saucepan, plates, plate, bowl, bowls, mug, mugs, cups, glasses set, wine glasses, cutlery, silverware, forks, spoons, knife, knives, kitchen knife, cutting board, chopping board, baking tray, baking tin, corkscrew, can opener, tin opener, bottle opener, tupperware, dishes, crockery, tea towels, dish towels, oven gloves, oven mitts, kitchen scale, kitchen scales, water filter, brita filter, peeler, grater, whisk, colander, rolling pin, lunch box, lunchbox\nkitchen home tech =70: toaster, kettle, blender, mixer, hand mixer, coffee maker, coffee machine, espresso machine, microwave, air fryer, slow cooker, instant pot, rice cooker, waffle iron, sandwich maker, food processor, juicer\nfuel car transit =8000: new car, used car, second hand car, secondhand car, campervan\ntransit fun =900: new bike, used bike, second hand bike, secondhand bike, e-bike, ebike, electric bike\nhome furniture housing =6000: new kitchen, kitchen renovation, bathroom renovation, renovation\njewelry clothes gifts =900: wedding ring, wedding rings, engagement ring\ngov housing =800: tax bill, back taxes\nhome housing tools =300: handyman, plumber, electrician, locksmith, painter, carpenter, roofer, contractor, contractors, builder, builders, plasterer, tiler, invoice\nhome tech furniture =300: vacuum, vacuum cleaner, hoover, washing machine, washer, dryer, tumble dryer, fridge, refrigerator, freezer, dishwasher, oven, stove, iron, fan, heater, space heater, air conditioner, dehumidifier, humidifier, robot vacuum, sewing machine, smoke detector, smoke alarm\nhome housing =80: cleaner, cleaning lady, house cleaning, window cleaner, housekeeper, maid, babysitting supplies\ndecor furniture home =35: light bulb, light bulbs, lightbulb, lightbulbs, bulb, bulbs, houseplant, houseplants, whiteboard, candle, candles, scented candle, vase, picture frame, frame, picture frames, poster, posters, painting, mirror, rug, carpet, curtains, blinds, pillow, pillows, cushion, cushions, blanket, blankets, throw, duvet, comforter, bedding, sheets, bed sheets, pillowcase, pillowcases, towels, towel, bath mat, doormat, shower curtain, tablecloth, lamp, lamps, floor lamp, desk lamp, fairy lights, clock, alarm clock, storage box, storage boxes, basket, decorations, decor, home decor, christmas tree, christmas decorations, christmas lights, wallpaper, coat rack, hooks\nfurniture =280: sofa, couch, armchair, chair, chairs, table, coffee table, dining table, desk, office chair, desk chair, bookshelf, shelf, shelves, bookcase, wardrobe, closet, dresser, chest of drawers, cabinet, nightstand, bedside table, bed, bed frame, mattress, futon, stool, bar stools, tv stand, furniture, cot, crib\ntools home =22: screwdriver, screws, screw, nails and screws, hammer, drill bits, wrench, spanner, pliers, saw, tape measure, ladder, toolbox, sandpaper, paint, paint brushes, paintbrush, paint roller, wall paint, primer, varnish, plaster, filler, silicone, caulk, super glue, superglue, glue, duct tape, gaffer tape, tape, masking tape, wood, lumber, timber, plywood, planks, tiles, tap, faucet, shower head, showerhead, hinges, bolts, wall plugs, padlock, lock, spare key, spare keys, keys cut, key cut, key copy, extension ladder, hardware, tools\ntools home housing =120: drill, power drill, cordless drill, repairs, repair, home repair, boiler repair\ngarden home =18: plant, plants, houseplant, house plant, seeds, soil, potting soil, compost, fertilizer, fertiliser, flower pot, flower pots, plant pot, plant pots, garden hose, hose, watering can, shovel, spade, rake, weed killer, garden center, garden centre, gardening, garden supplies, bulbs, charcoal, bbq coal, lawn seed, grass seed, mulch\ngarden home furniture =200: lawn mower, lawnmower, grill, bbq, barbecue, garden furniture, patio furniture, hedge trimmer, gardener, landscaper, lawn care, parasol\ncrafts hobby fun =14: yarn, wool, fabric, thread, needles, knitting needles, beads, canvas, watercolors, watercolours, acrylics, acrylic paint, paints, crayons, colored pencils, coloured pencils, colouring book, coloring book, sketchbook, craft supplies, art supplies, stickers, glitter, wrapping supplies, clay, embroidery\nhobby fun =45: model kit, model train, model trains, warhammer, miniatures, lego set, trading cards, pokemon cards, collectibles, dice, telescope, pottery class, painting class, cooking class, dance class, dance classes, dance lessons\nfun =16: pool entrance, entrance pool, pool, pool ticket, aquarium ticket, aquarium tickets, movie, movies, movie ticket, movie tickets, movie night, cinema, cinema ticket, cinema tickets, film, films, pictures, theater, theatre, theatre tickets, theater tickets, play tickets, museum, gallery, exhibition, art gallery, zoo, aquarium tickets, theme park, amusement park, water park, fair, funfair, carnival, rides, circus, bowling, mini golf, minigolf, crazy golf, laser tag, escape room, karaoke, arcade, pool hall, billiards, ice skating, ice rink, roller skating, go karting, go-karting, go karts, trampoline park, climbing wall, paintball, swimming pool, comedy club, comedy show, comedy night, sightseeing, guided tour, city tour, boat trip, lottery, lottery ticket, lottery tickets, lotto, scratch card, scratch cards, scratcher, scratchers, casino, poker, betting, bet, board game, board games, card game, puzzle, puzzles, deck of cards, day out\nfun party =60: concert, concerts, concert ticket, concert tickets, gig, festival, festival ticket, festival tickets, show, opera, ballet, musical, event ticket, event tickets, tickets, ticket, club, nightclub, night club, cover charge, club entry, night out, ticketmaster, eventbrite, stubhub, football match, football game, baseball game, basketball game, hockey game, soccer game, match tickets\nparty fun home =20: balloons, party supplies, party decorations, fireworks, sparklers, paper plates, birthday party, halloween costume, halloween\nsport fun =38: gym, gym membership, fitness studio, fitness class, yoga, yoga class, pilates, spin class, personal trainer, swimming, swimming lessons, swim lessons, swimming lesson, climbing, bouldering, tennis, tennis lesson, tennis lessons, tennis court, badminton, squash, golf, green fee, green fees, driving range, football club, soccer club, sports club, martial arts, karate, judo, boxing, ballet class, horse riding, horseback riding, riding lesson, riding lessons, skiing, ski pass, lift pass, ski lift, snowboarding, surfing, surf lesson, surf lessons, race entry, marathon entry, crossfit\nsport fun =30: ball, football, soccer ball, basketball, tennis balls, tennis racket, tennis racquet, golf balls, dumbbells, weights, kettlebell, yoga mat, jump rope, skipping rope, resistance bands, foam roller, swimming goggles, goggles, protein powder, protein, whey, creatine, water bottle, gym bag, skateboard, roller skates, ice skates, skis, snowboard, treadmill, exercise bike, running gear, sports gear, football shirt, jersey\noutdoor sport travel fun =50: tent, sleeping bag, camping stove, camping gear, hiking gear, flashlight, torch, headlamp, cooler, cool box, campsite, camping, campground, fishing rod, fishing gear, fishing license, bait, national park, kayak rental\nbike transit sport car =30: bike, bicycle, bike repair, bike shop, inner tube, bike lock, bike helmet, helmet, bike lights, bike light, bike pump, bike tire, bike tyre, bike chain, bike service, bike tune-up, e-bike, ebike\nfuel car transit =50: gas, gasoline, petrol, diesel, fuel, gas station, petrol station, filling station, service station, filled up, fill up, filled up the car, filled the tank, tank of gas, tank of petrol, full tank, tank, tanked, unleaded, topped up the car, fill-up, refuel, refueled, refuelled, gas for the car, gassed up\nfuel car transit =18: ev charging, charging the car, charging station, car charging, charged the car, supercharger, electric charging, charge point\nparking car fuel transit =6: parking, parking garage, car park, parking meter, parking lot, parked, parking ticket machine, parking space, parking app, multi-storey\ncar fuel transit =12: car wash, toll, tolls, toll road, bridge toll, congestion charge, screenwash, windshield washer fluid, air freshener for the car, vignette, washer fluid, ulez\ncar fuel transit =180: car, mechanic, garage, car repair, car repairs, car service, oil change, tires, tyres, tire, tyre, new tires, new tyres, winter tires, brakes, brake pads, mot, car inspection, inspection, windshield, windscreen, wiper blades, wipers, car battery, motor oil, engine oil, tire change, car part, car parts, car payment, car lease, car loan, car tax, road tax, registration, car registration, dmv, driving lesson, driving lessons, driving test, driver's license, driving licence, tow truck, towing, body shop, jump starter, motorbike, motorcycle\ncar fuel transit gov =50: parking ticket, parking fine, speeding ticket, speeding fine, traffic ticket, fine, parking violation\ninsurance car housing =90: car insurance, auto insurance\ntransit =12: bus, bus ticket, bus fare, bus pass, season ticket, railcard, train ticket, train tickets, train, train fare, subway ticket, subway pass, subway card, subway fare, monthly pass, weekly pass, metro pass, transit pass, metro, metro ticket, metro card, metrocard, tube, underground, tram, tram ticket, light rail, ferry, monthly pass, day pass, travel card, travelcard, oyster, oyster card, oyster top up, rail, railcard, commute, ticket home, e-scooter, scooter, scooter ride, bike rental, bike share, clipper card\ntransit =18: taxi, cab, cab ride, taxi ride, minicab, ride home, ride to the airport, rideshare, car sharing, car share, shuttle, airport shuttle, airport transfer\ntravel transit fun =220: flight, flights, plane ticket, plane tickets, airfare, airline ticket, hotel, hotel room, hostel, motel, bed and breakfast, holiday, vacation, trip, weekend away, weekend trip, cruise, holiday home, vacation rental, resort, rental car, car rental, car hire, hire car, travel insurance, package holiday\ntravel transit fun =40: luggage fee, baggage fee, checked bag, luggage, suitcase, carry-on, travel adapter, travel pillow, visa, passport photos, esim, tourist tax, seat reservation, airport lounge, locker\nkids care =18: diapers, diaper, nappies, wipes, baby wipes, wet wipes, nappy, baby wipes, baby food, baby formula, formula, pacifier, dummy, baby bottle, baby bottles, baby clothes, baby lotion, baby stuff, bib, bibs, baby\nkids =150: stroller, pram, pushchair, buggy, car seat, high chair, baby monitor, baby carrier, daycare, day care, childcare, nursery, kindergarten, preschool, babysitter, nanny, child support, summer camp, after school club, after-school club, playgroup, child minder, childminder\nkids fun =10: soft play, playground\nkids gifts =10: pocket money, allowance for the kids\ntoys kids fun gifts =22: toy, toys, lego, legos, doll, dolls, barbie, teddy, teddy bear, stuffed animal, playmobil, hot wheels, toy car, play-doh, play dough, action figure, nerf gun, kite, bubbles, water gun\npets =25: dog food, cat food, pet food, bird food, bird seed, fish food, goldfish, goldfish food, guppies, guppy, koi, aquarium pump, aquarium filter, water plants, guinea pig, guinea pigs, rabbit food, gerbil, terrarium, horseshoes, horseshoe, hamster food, cat litter, litter, kitty litter, dog treats, cat treats, treats, leash, dog lead, dog leash, collar, dog collar, dog toy, dog toys, cat toy, cat toys, poop bags, poo bags, dog bed, cat tree, scratching post, pet store, pet shop, hay, flea treatment, aquarium, fish tank, pet supplies, dog, cat, puppy, kitten, hamster, rabbit, horse feed, saddle, horse, farrier, hoof trimmer, birdcage\npets health =90: vet, vets, vet's, vet bill, vet visit, veterinarian, dog groomer, dog grooming, groomer, dog walker, dog sitter, dog training, dog school, kennel, kennels, cattery, pet insurance, pet sitter, dog tax, puppy school, worming tablets\nhealth care =14: medicine, medication, meds, prescription, prescriptions, painkillers, pain killers, aspirin, ibuprofen, paracetamol, tylenol, advil, cough syrup, cough drops, throat lozenges, nasal spray, nose spray, eye drops, band-aids, band aids, bandaids, plasters, bandage, bandages, vitamins, vitamin d, supplements, antibiotics, thermometer, cold medicine, allergy pills, hay fever tablets, antihistamines, pills, pharmacy, chemist, chemists, chemist's, first aid kit, pregnancy test, covid test, contact lens solution, ointment, earplugs, inhaler, magnesium\nhealth =80: doctor, doctors, doctor's, doctor's appointment, doctor visit, doctor's visit, gp, hospital, dentist, dentist's, dental, dental cleaning, teeth cleaning, filling at the dentist, crown, orthodontist, braces, copay, co-pay, co pay, therapy, therapist, physical therapy, physio, physiotherapy, physiotherapist, physiotherapist's, chiropractor, dermatologist, optician, optician's, opticians, optometrist, eye exam, eye test, contacts, contact lenses, x-ray, xray, mri, blood test, vaccination, vaccine, flu shot, flu jab, jab, surgery, urgent care, emergency room, ambulance, specialist, hearing aid, acupuncture, osteopath, checkup, check-up, psychologist, crutches, medical bill\nhealth =180: glasses, reading glasses, prescription glasses, new glasses\nsubs =13: subscription, streaming, music streaming, cloud storage, vpn, newspaper subscription, magazine subscription, app subscription, membership, patreon, onlyfans, twitch sub, web hosting, domain\nphone subs housing =25: phone bill, cell phone bill, mobile bill, phone plan, cell phone plan, mobile contract, phone contract, sim card, sim only, prepaid card, phone top up, phone credit, data plan, mobile data, cell phone\nsubs housing tech =40: internet, internet bill, wifi, wi-fi, broadband, cable tv, cable bill, landline\nhousing =900: rent, mortgage, mortgage payment, apartment, flat, security deposit, rental deposit, down payment\npower housing =80: electricity, electricity bill, electric bill, electric, power bill, gas bill, gas and electric, heating, heating bill, heating oil, utilities, utility bill, utility bills\nhousing =80: water bill, council tax, property tax, trash service, garbage collection, tv licence, tv license, service charge, hoa, hoa fee, hoa fees, ground rent, storage unit, moving van, movers, moving boxes, energy bill, bills, sewage, rubbish collection, home security\ninsurance housing =60: insurance, home insurance, house insurance, renters insurance, renter's insurance, contents insurance, life insurance, liability insurance, legal insurance\ninsurance health =120: health insurance, dental insurance, medical insurance\ngifts =30: gift, gifts, present, presents, birthday present, birthday presents, birthday gift, birthday gifts, christmas present, christmas presents, christmas gift, christmas gifts, wedding gift, wedding present, housewarming gift, baby shower gift, gift card, gift cards, gift voucher, voucher, secret santa, stocking stuffers, stocking fillers, leaving present, leaving gift, farewell gift, thank you gift, valentine's gift, mother's day gift, father's day gift, teacher's gift, souvenir, souvenirs, wedding registry\ngifts home =25: flowers, bouquet, bunch of flowers, roses, tulips, florist, florists, flower shop\ngifts =5: birthday card, birthday cards, greeting card, greeting cards, christmas card, christmas cards, gift wrap, wrapping paper, gift bag, postcard, postcards, thank you card\ngifts gov =25: donation, donations, donated, charity, church collection, church, red cross, fundraiser, gofundme, go fund me, homeless guy, homeless person, busker, tithe\nsmoke food fun =10: cigarettes, cigarette, pack of cigarettes, pack of smokes, smokes, cigs, fags, tobacco, rolling papers, rolling tobacco, filters, lighter, vape, vapes, vape juice, e-cigarette, cigar, cigars, hookah, shisha, weed, dispensary, snus, nicotine gum\npost office home =9: stamp, stamps, postage, parcel, package, shipping, shipping costs, post office, sending a package, sending a parcel, mailing a package, courier, returns postage\ngov housing =60: taxes, tax, income tax, tax return, tax advisor, accountant, lawyer, solicitor, attorney, notary, passport, passport renewal, id card, birth certificate, bank fee, bank fees, atm fee, atm fees, atm charge, credit card interest, loan interest, overdraft interest, account fee, overdraft fee, overdraft, atm fee, atm fees, late fee, admin fee, legal fees, interest charge, foreign transaction fee, application fee, court fee, library fine, union dues, credit card fee\nsavings =100: etf, etfs, stocks, shares, crypto, bitcoin, pension, retirement, 401k, ira, roth ira, isa, index fund, gold bar\nfood =11: bbq meat, barbecue meat, charcoal, sourdough, picnic, picnic food, vending machine, trail mix, protein bar, protein bars, energy drink, energy drinks\neat =6: delivery fee, delivery charge, corkage\nhome care =7: toilet cleaner, mouse trap, mouse traps, ant spray, bug spray, fly swatter, fly spray, moth balls, drain cleaner, limescale remover\ncare =30: wig, hair extensions, beard oil\nhealth =140: teeth whitening, filling, root canal, tooth extraction, dental work, retainer, mouth guard, orthodontist\nhealth =25: hospital tv, blood pressure monitor, heating pad\ncar fuel transit =60: roadside assistance, breakdown cover, breakdown service, antifreeze, jump leads, jumper cables, lease payment, car lease, truck stop, headlight bulb\ntravel transit fun =60: excess baggage, seat upgrade, seat reservation, interrail, coach ticket, coach tickets, city pass, travel visa\nfun =18: entrance fee, admission fee, audio guide, audioguide, safari, sunbed, sun lounger, darts, season pass, swimming pool ticket, petting zoo, corn maze, haunted house, wine tasting, brewery tour, cooking class, ghost tour\nsport fun =55: scuba diving, snorkeling, horse riding, riding lesson, sailing, kayak rental, bike tour, paddle board, archery\ntoys fun =25: chess set, playing cards, card game, binoculars\nsubs tech =30: roaming, prepaid sim, antivirus, microsoft office, dating app, domain name, web hosting\ntech =70: doorbell, video doorbell, sat nav, gps, smart plug, smart watch\nhome housing =90: pest control, exterminator, house key, estate agent, letting agent, storage unit, storage locker, skip hire\ngarden home =25: garden centre, garden center, hot tub chemicals, pool chemicals, weed killer, lawn seed, garden waste\nhousing gov =40: union fee, union dues, alimony, child support, student loan payment, loan payment, loan repayment\ngifts =5: tooth fairy\nincome =2200: severance, severance pay, salary, paycheck, pay check, wages, wage, payday, pay day, payroll, pension payment, my pay, pay came in, monthly pay\nincome =250: back pay, bonus, freelance, freelance work, side job, side gig, side hustle, commission, unemployment benefits, child benefit, housing benefit, social security, stipend, scholarship, dividends, dividend, royalties, overtime, tips from work, honorarium, babysitting money\n",!1)
v.$2("food =38: migros, denner, volg, carrefour, biedronka, zabka, \u017cabka, albert heijn, jumbo, mercadona, auchan, monoprix, franprix, billa, ica, esselunga, conad, delhaize, colruyt, tesco, tesco express, tesco extra, sainsbury's, sainsburys, sainsbury, asda, morrisons, waitrose, aldi, lidl, co-op, coop, the co-op, iceland, ocado, spar, budgens, londis, m&s food, m and s food, marks and spencer food, booths, costcutter, nisa, whole foods, trader joe's, trader joes, trader joe, kroger, safeway, publix, wegmans, albertsons, food lion, giant eagle, stop and shop, stop & shop, shoprite, shop rite, h-e-b, heb, heb grocery, meijer, hy-vee, hyvee, winn-dixie, winn dixie, piggly wiggly, sprouts, ralphs, vons, harris teeter, hannaford, winco, winco foods, food 4 less, save-a-lot, aldis, instacart, amazon fresh, fresh direct, gopuff, getir, gorillas, h mart, 99 ranch, loblaws, no frills, sobeys, metro grocery, woolworths, coles, woolies, iga, countdown, dunnes, supervalu, centra, rewe, edeka, penny, netto, kaufland, bjs wholesale, smart and final, grocery outlet, hellofresh, hello fresh, blue apron, gousto, farmfoods, hema, total wine, bevmo, majestic wine\nfood =9: seven_eleven, wawa, sheetz, circle k, quiktrip, buc-ee's, buc-ees, bucees, casey's, greggs bakery\nfood home clothes =75: walmart, wal-mart, target, costco, sam's club, sams club, kmart, big w, bj's\neat =7: starbucks, costa, costa coffee, caffe nero, cafe nero, caff\xe8 nero, nero, pret, pret a manger, dunkin, dunkin donuts, dunkin' donuts, dunkin', tim hortons, tim horton's, tims, peet's, peets, dutch bros, blue bottle, philz, caribou coffee, black sheep coffee, gail's, gails, greggs, krispy kreme, dairy queen, baskin robbins, ben and jerry's scoop shop, cold stone, jamba juice, jamba, einstein bagels, cinnabon, auntie anne's, auntie annes, insomnia cookies, crumbl\neat =14: mcdonald's, mcdonalds, mcdonald, mickey d's, maccies, mcd's, maccas, burger king, wendy's, wendys, kfc, popeyes, chick-fil-a, chick fil a, chickfila, taco bell, chipotle, qdoba, subway, jimmy john's, jimmy johns, jersey mike's, jersey mikes, five_guys, in-n-out, in n out, in and out burger, shake shack, whataburger, sonic, arby's, arbys, jack in the box, hardee's, hardees, carl's jr, carls jr, raising cane's, raising canes, wingstop, zaxby's, culver's, culvers, white castle, panda express, panera, panera bread, sweetgreen, cava, itsu, wasabi, leon, tortilla, burrito bowl, domino's, dominos, pizza hut, papa john's, papa johns, papa john, little caesars, little caesar's, pizza express, pizzaexpress, franco manca, wagamama, wagamamas, nando's, nandos, yo sushi, honest burgers, five below burger\neat =32: uber eats, ubereats, doordash, door dash, grubhub, grub hub, deliveroo, just eat, justeat, postmates, seamless, menulog, wolt, lieferando, foodora, olive garden, applebee's, applebees, chili's, ihop, denny's, dennys, waffle house, cracker barrel, cheesecake factory, the cheesecake factory, texas roadhouse, outback, outback steakhouse, red lobster, buffalo wild wings, bdubs, red robin, tgi fridays, tgi friday's, hooters, zizzi, prezzo, ask italian, bella italia, dishoom, toby carvery, harvester, wetherspoons, wetherspoon, spoons, wetherspoon's, benihana, pf chang's, pf changs, hard rock cafe, vapiano\ncare =22: boots, superdrug, cvs, walgreens, walgreen's, rite aid, duane reade, sephora, ulta, lush, bath and body works, bath & body works, the body shop, body shop, glossier, dm, rossmann, savers, space nk, dollar shave club, harry's, l'occitane, mac cosmetics\nclothes =50: h&m, h and m, h & m, hm, zara, primark, uniqlo, gap, the gap, old navy, forever_21, tk maxx, tkmaxx, tj maxx, tjmaxx, t.j. maxx, marshalls, ross, burlington, nordstrom, nordstrom rack, macy's, macys, bloomingdale's, kohl's, kohls, jcpenney, jc penney, banana republic, j crew, j. crew, urban outfitters, anthropologie, asos, shein, boohoo, next, new look, topshop, river island, marks and spencer, marks & spencer, m&s, m and s, matalan, peacocks, monki, cos, mango store, bershka, pull and bear, pull & bear, weekday, levi's, levis, lululemon, victoria's secret, victorias secret, abercrombie, hollister, american eagle, patagonia, north face, the north face, tommy hilfiger, ralph lauren, calvin klein, vinted, depop, poshmark, thredup, thrift store, thrift shop, charity shop, goodwill, second hand shop, carhartt, zalando, c&a, debenhams, john lewis fashion, burberry, gucci, prada, everlane, aritzia, zappos clothing\nshoes clothes =75: foot locker, footlocker, clarks, schuh, dr martens, doc martens, dsw, vans, converse, birkenstock, crocs, timberland, zappos, office shoes, famous footwear\nsport clothes fun =60: nike, adidas, puma, under armour, gymshark, decathlon, sports direct, jd sports, dick's sporting goods, dicks sporting goods, dick's, academy sports, rei, go outdoors, foot asylum, intersport\ntech =90: best buy, currys, curry's, apple store, the apple store, micro center, microcenter, newegg, gamestop electronics, mediamarkt, media markt, saturn, jb hi-fi, b and h, radio shack, samsung, dell, logitech, anker, belkin, bose, sonos\ngaming fun tech =45: gamestop, game stop, playstation store, xbox live, xbox game pass, game pass, playstation plus, ps plus, nintendo online, epic games, blizzard, riot games, nintendo eshop, eshop\nhome furniture =35: homegoods, home goods, home bargains, b&m, b and m, dunelm, wilko, the range, robert dyas, homebase, lakeland, container store, the container store, bed bath and beyond, bed bath & beyond, tiger, flying tiger, big lots, crate and barrel, crate & barrel, williams sonoma, sur la table, tupperware party\nhome food =12: dollar_tree, dollar_general, family_dollar, dollar_store, poundland, poundstretcher, poundworld, pound_shop, five_below, ninety-nine_cent_store, action, tedi\nfurniture home =90: ikea, wayfair, west elm, pottery barn, made.com, dfs, habitat, cb2, article furniture, ashley furniture, rooms to go, john lewis, oak furnitureland, sofology, maisons du monde, laura ashley, mattress firm, casper\ntools home garden =45: home depot, the home depot, lowe's, lowes, ace hardware, b&q, b and q, screwfix, toolstation, wickes, menards, harbor freight, true value, bunnings, hardware store, diy store, travis perkins, sherwin williams\ncrafts hobby fun =22: michaels, michael's, hobby lobby, joann, jo-ann, joann fabrics, hobbycraft, blick, the works\noffice school =22: staples store, office depot, office max, ryman, rymans, wh smith, whsmith, kinko's, fedex office, paperchase\nbooks fun school =18: barnes and noble, barnes & noble, waterstones, blackwell's, foyles, half price books, audible credit, thriftbooks\nfuel car transit =48: shell, bp, esso, exxon, exxonmobil, exxon mobil, mobil, chevron, texaco, sunoco, arco, valero, marathon, conoco, phillips 66, citgo, gulf, sinclair, speedway, love's, pilot, total energies, jet, aral, tesla supercharger, gridserve, instavolt, pod point, chargepoint, electrify america, electrify, ionity, evgo, murphy usa\ncar =60: autozone, auto zone, advance auto parts, advance auto, o'reilly, o'reilly's, oreilly auto parts, napa, pep boys, jiffy lube, midas, halfords, kwik fit, kwikfit, discount tire, firestone, goodyear, valvoline, safelite, carglass, autoglass, euro car parts, aaa, the aa, rac\ntransit =16: sbb, sncf, trenitalia, renfe, eurostar, uber, lyft, bolt, ola, free now, freenow, curb, via, waymo, addison lee, zipcar, lime, bird scooter, citi bike, citibike, santander bike, tfl, mta, bart, caltrain, amtrak, greyhound, megabus, flixbus, national express, trainline, the trainline, national rail, lner, gwr, avanti, eurostar, northern rail, scotrail, septa, wmata, metro north, lirr, nj transit, translink, stagecoach, first bus, arriva, gett, blablacar, deutsche bahn\ntravel transit fun =190: airbnb, cabin, air bnb, booking.com, booking dot com, expedia, hotels.com, vrbo, hostelworld, marriott, hilton, hyatt, holiday inn, best western, premier inn, travelodge, ibis, motel_6, super_8, days inn, hampton inn, four seasons, ryanair, easyjet, easy jet, british airways, jet2, wizz air, delta, united airlines, united, american airlines, southwest, southwest airlines, jetblue, jet blue, spirit airlines, frontier airlines, alaska airlines, lufthansa, air canada, qantas, emirates, klm, air france, hertz, enterprise, avis, budget rental, sixt, europcar, turo, kayak, skyscanner, tui, center parcs, butlins\nkids clothes =35: carter's, carters, oshkosh, buy buy baby, mothercare, mamas and papas, the children's place, gymboree\ntoys kids fun gifts =30: toys r us, smyths, smyths toys, the entertainer, hamleys, build-a-bear, build a bear, lego store, disney store\npets =40: petsmart, pet smart, petco, chewy, pets at home, petco grooming, barkbox, bark box, butternut box, pet supplies plus, jollyes, zooplus\nhealth =30: cvs pharmacy, walgreens pharmacy, boots pharmacy, lloyds pharmacy, specsavers, vision express, lenscrafters, warby parker, bupa, kaiser, kaiser permanente, cvs minute clinic, gnc, holland and barrett, holland & barrett, vitamin shoppe, betterhelp, better help, nhs, labcorp, quest diagnostics\nsubs fun =13: netflix, spotify, disney plus, disney+, disney, hulu, hbo, hbo max, max subscription, amazon prime, prime video, prime, prime membership, apple music, apple tv, apple tv plus, apple tv+, apple one, icloud, i cloud, icloud storage, google one, google storage, google drive, dropbox, youtube premium, youtube tv, youtube music, youtube, paramount plus, paramount+, peacock, espn plus, espn+, sling, crunchyroll, now tv, sky, dazn, audible, kindle unlimited, tidal, deezer, soundcloud, pandora, siriusxm, sirius xm, sirius, new york times, ny times, nyt, the times, wall street journal, washington post, the guardian, the economist, economist, substack, medium, chatgpt, chat gpt, claude, openai, midjourney, github, adobe, photoshop, creative cloud, microsoft 365, office 365, canva, notion, linkedin premium, tinder, bumble, hinge, duolingo, headspace, calm, strava, nordvpn, expressvpn, onepassword, twitch, britbox, starz, showtime, mubi, itunes, evernote, grammarly, zoom\nsport fun =38: planet fitness, puregym, pure gym, la fitness, equinox, orangetheory, orange theory, 24_hour_fitness, gold's gym, golds gym, anytime fitness, the gym group, david lloyd, virgin active, ymca, the y, lifetime fitness, crunch fitness, crunch, peloton, soulcycle, classpass, fitness first, mcfit\nphone subs housing =45: verizon, at&t, att, at and t, t-mobile, t mobile, tmobile, sprint, mint mobile, cricket wireless, cricket, metro pcs, boost mobile, google fi, visible, vodafone, o2, ee, three_mobile, giffgaff, giff gaff, sky mobile, tesco mobile, lebara, voxi, smarty, telstra, optus, rogers, bell canada\nsubs housing tech =55: comcast, xfinity, spectrum, cox, virgin media, bt, talktalk, talk talk, plusnet, hyperoptic, community fibre, fios, verizon fios, centurylink, directv, dish network\nhousing =90: british gas, octopus energy, octopus, edf, eon, e.on, scottish power, ovo, ovo energy, bulb, thames water, severn trent, con ed, coned, con edison, pg&e, pge, pg and e, duke energy, national grid, dominion energy, southern california edison, public storage, u-haul, uhaul, tv licensing\ninsurance car housing =95: geico, state farm, progressive, allstate, liberty mutual, farmers insurance, usaa, nationwide, direct line, aviva, admiral, churchill, axa, lemonade insurance, esurance, allianz\ninsurance health =150: blue cross, blue cross blue shield, aetna, cigna, united healthcare, humana\npost office home =12: ups, usps, fedex, fed ex, dhl, royal mail, evri, hermes, dpd, parcelforce, the ups store\ngifts gov =30: unicef, oxfam, salvation army, red cross, british heart foundation, cancer research, doctors without borders, wwf, greenpeace, save the children, wikipedia\ngifts =25: hallmark, card factory, clintons, moonpig, 1-800-flowers, interflora, bloom and wild, bloom & wild, etsy, yankee candle, not on the high street, funky pigeon, patch plants\nfun =16: amc, regal, regal cinemas, cineworld, odeon, vue, vue cinema, imax, cinemark, alamo drafthouse, everyman, dave and buster's, dave & buster's, dave and busters, topgolf, top golf, chuck e cheese, disneyland, disney world, legoland, six flags, universal studios, seaworld, alton towers, thorpe park, madame tussauds, national trust, tate modern, live nation, fandango, seatgeek, seat geek\nsavings =100: vanguard, fidelity, robinhood, charles schwab, schwab, coinbase, trading_212, etoro, trade republic, freetrade, hargreaves lansdown, moneybox, acorns, wealthfront, betterment, scalable capital\n? =30: amazon, ebay, e-bay, facebook marketplace, craigslist, gumtree, temu, aliexpress, ali express, wish, argos, paypal purchase, klarna, qvc, groupon, selfridges, harrods, john lewis partnership, department store, mall, shopping mall, shopping centre, shopping center, online, flea market, car boot sale, yard sale, garage sale, shopping, stuff, things, bits and pieces, bits and bobs, misc, miscellaneous\n",!0)
return w},
$S:z+28}
A.cBI.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
for(w=C.c.T(d).split("\n"),v=w.length,u=this.a,t=x.s,s=0;s<w.length;w.length===v||(0,B.o)(w),++s){r=w[s]
q=C.c.bu(r,":")
p=C.c.P(r,0,q).split("=")
o=B.c([],t)
for(n=C.c.T(p[0]).split(" "),m=n.length,l=0;l<m;++l){k=n[l]
if(k!=="?")o.push(k)}j=new A.oU(o,B.cG(C.c.T(p[1])),e)
for(o=C.c.a7(r,q+1).split(","),n=o.length,l=0;l<n;++l){m=C.c.T(o[l])
if(m.length!==0)u.cH(m,new A.cBG(j))}}},
$S:431}
A.cBG.prototype={
$0(){return this.a},
$S:z+29}
A.cBz.prototype={
$2(d,e){return C.c.b7(" ",e).gt(0)+1>d?C.c.b7(" ",e).gt(0)+1:d},
$S:165};(function installTearOffs(){var w=a._static_1,v=a._instance_1u
w(A,"dh9","e0O",30)
w(A,"eig","efB",6)
v(A.Gs.prototype,"gHl","cW",23)
w(A,"eii","e92",6)
w(A,"eih","e90",31)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(B.j4,[A.cB2,A.cBu,A.cB9,A.cBs,A.cBq,A.cBr,A.cvW,A.cw0,A.cw5,A.cu4,A.cvN,A.cw4,A.cBw,A.cBx,A.cBy,A.aGK,A.aGW,A.aGX,A.aGY,A.aGN,A.aGO,A.aGP,A.aGQ,A.aGR,A.aGS,A.aGU,A.aGV,A.aGT,A.aGL,A.aGM,A.cBA,A.cBB,A.cBC,A.cBD,A.cBE,A.aH6,A.aH7,A.aHd,A.aH8,A.aH9,A.aHa,A.aHb,A.aHc,A.aH3,A.aH4,A.aH5,A.aH0,A.aH1,A.c6r,A.c6p,A.c6q,A.c6s,A.c6l,A.c6m,A.c6k,A.c6i,A.c6n,A.c6o,A.c6j,A.c7d,A.c7e,A.c72,A.c73,A.c77,A.c79,A.c57,A.c58,A.c7g,A.c7h,A.c7i,A.c7j,A.c7k,A.c3Z,A.c4_,A.c5f,A.c5a,A.c5b,A.c5c,A.c5d,A.c5e,A.c5N,A.c6b,A.c6c,A.c6a,A.c6g,A.c6h,A.c5A,A.c5t,A.c5u,A.c5J,A.c5L,A.c4Z,A.c4Y,A.c4X,A.c4g,A.c4h,A.c4i,A.c4t,A.c4u,A.c4v,A.c4w,A.c4y,A.c4f,A.c4x,A.c4z,A.c6_,A.c60,A.c61,A.c62,A.c42,A.c43,A.c44,A.c46,A.c47,A.c59,A.c6F,A.c6G,A.c6H,A.c6u,A.c6v,A.c6D,A.c6E,A.c6x,A.c6y,A.c6z,A.c6A,A.c6B,A.c6C,A.c6t,A.c4e,A.c4I,A.c4J,A.c4K,A.c4P,A.c4Q,A.c4R,A.c4S,A.c4T,A.c6L,A.c6M,A.c5Y,A.c6Y,A.c6Z,A.c70,A.c6N,A.c6O,A.c6P,A.c6Q,A.c6R,A.bFv,A.bEU,A.bEV,A.bEX,A.bF9,A.bFa,A.bFb,A.bFm,A.bFn,A.bFo,A.bFp,A.bFq,A.bFr,A.bFs,A.bFt,A.bFc,A.bES,A.bEw,A.bEx,A.bEy,A.bEI,A.bEJ,A.bEK,A.bEL,A.bEM,A.bEN,A.bEO,A.bF5,A.bF6,A.bHB,A.bHC,A.bHN,A.bHV,A.bI2,A.bI4,A.bHW,A.bHX,A.bI3,A.bHY,A.bHZ,A.bI_,A.bI0,A.bHD,A.bHE,A.bHF,A.bHG,A.bHH,A.bHI,A.bHJ,A.bHK,A.bHL,A.bHM,A.bHO,A.bHP,A.bHQ,A.bHR,A.bHS,A.bHT,A.bHU,A.bIw,A.bIm,A.bIn,A.bIl,A.bIq,A.bIr,A.bIk,A.bIj,A.bHz,A.bHi,A.bHj,A.bHk,A.bHr,A.bHs,A.bHt,A.bHu,A.bHv,A.bHx,A.bHy,A.bHl,A.bHm,A.bHn,A.bHo,A.bHp,A.bHq,A.bI5,A.bI6,A.bI7,A.bIb,A.bIc,A.bId,A.bIe,A.bIf,A.bIg,A.bIh,A.bIi,A.bI9,A.bIa,A.bIP,A.bIQ,A.bIB,A.bIA,A.bIz,A.bIy,A.bIL,A.bIx,A.aHY,A.aHZ,A.aI4,A.aHQ,A.aHP,A.aI_,A.aI0,A.aHU,A.aI5,A.aI6,A.aI2,A.aI1,A.aHV,A.aHW,A.aHX,A.aHN,A.aHO,A.bTP,A.bTQ,A.bTR,A.bU1,A.bUc,A.bUn,A.bUy,A.bUz,A.bUA,A.bUB,A.bUC,A.bTS,A.bTT,A.bTU,A.bTV,A.bTW,A.bTX,A.bTY,A.bTZ,A.bU_,A.bU0,A.bU2,A.bU3,A.bU4,A.bU5,A.bU6,A.bU7,A.bU8,A.bU9,A.bUa,A.bUb,A.bUd,A.bUe,A.bUf,A.bUg,A.bUh,A.bUi,A.bUj,A.bUk,A.bUl,A.bUm,A.bUo,A.bUp,A.bUq,A.bUr,A.bUs,A.bUt,A.bUu,A.bUv,A.bUw,A.bUx,A.bTN,A.bTO,A.bTJ,A.bUD,A.bUE,A.bTK,A.bTL,A.bVW,A.bYV,A.bYD,A.bZQ,A.bZP,A.bYW,A.bYX,A.bYY,A.bYZ,A.bZ_,A.bZ0,A.bZ1,A.bZc,A.bZn,A.bZy,A.bZJ,A.bZK,A.bZL,A.bZM,A.bZN,A.bZ2,A.bZ3,A.bZ4,A.bZ5,A.bZ6,A.bZ7,A.bZ8,A.bZ9,A.bZa,A.bZb,A.bZd,A.bZe,A.bZf,A.bZg,A.bZh,A.bZi,A.bZj,A.bZk,A.bZl,A.bZm,A.bZo,A.bZp,A.bZq,A.bZr,A.bZs,A.bZt,A.bZu,A.bZv,A.bZw,A.bZx,A.bZz,A.bZA,A.bZB,A.bZC,A.bZD,A.bZE,A.bZF,A.bZG,A.bZH,A.bZI,A.bYT,A.bYE,A.bYF,A.bYG,A.bYI,A.bYJ,A.bYK,A.bYL,A.bYQ,A.bYR,A.bYM,A.bYN,A.bYO,A.bYP,A.c_v,A.c_E,A.c_F,A.bZV,A.c_g,A.bZY,A.bZZ,A.c_8,A.bZW,A.c_9,A.c_a,A.c_b,A.c_c,A.c_d,A.c_e,A.c_h,A.c_f,A.c_0,A.c_1,A.c_2,A.c_3,A.c_4,A.c_5,A.c_6,A.c_7,A.c_J,A.c_K,A.c_H,A.c_I,A.c_A,A.c_B,A.c_C,A.c_D,A.c_j,A.c_k,A.c_l,A.c_w,A.c_x,A.c_y,A.c_z,A.c_t,A.c_u,A.c_s,A.c_r,A.c_n,A.c_m,A.c_q,A.c_o,A.c_p,A.c8X,A.c8Y,A.c8_,A.c80,A.c81,A.c8c,A.c8n,A.c8y,A.c8J,A.c8S,A.c8T,A.c8U,A.c8V,A.c82,A.c83,A.c84,A.c85,A.c86,A.c87,A.c88,A.c89,A.c8a,A.c8b,A.c8d,A.c8e,A.c8f,A.c8g,A.c8h,A.c8i,A.c8j,A.c8k,A.c8l,A.c8m,A.c8o,A.c8p,A.c8q,A.c8r,A.c8s,A.c8t,A.c8u,A.c8v,A.c8w,A.c8x,A.c8z,A.c8A,A.c8B,A.c8C,A.c8D,A.c8E,A.c7Z,A.c8F,A.c8G,A.c8H,A.c8I,A.c8K,A.c8L,A.c8M,A.c8N,A.c8O,A.c8P,A.c8Q,A.c8R,A.c8W,A.aI8,A.aIj,A.aIk,A.aJ5,A.aJ6,A.aJ7,A.aIJ,A.aIL,A.aIM,A.aIK,A.aIN,A.aIm,A.aIn,A.aIo,A.aIp,A.aIq,A.aIP,A.aJ1,A.aIQ,A.aIR,A.aJ2,A.aJ3,A.aJ4,A.aIU,A.aIV,A.aIW,A.aIY,A.aIO,A.aIZ,A.aJ_,A.aI9,A.aIa,A.aIb,A.aIc,A.aId,A.aIe,A.aIf,A.aIg,A.aIh,A.aIi,A.aI7,A.aIs,A.aIt,A.aIu,A.aIA,A.aIB,A.aIC,A.aID,A.aIE,A.aIr,A.aIF,A.aIG,A.aIH,A.aIv,A.aIw,A.aIx,A.aIy,A.aIz,A.cBF,A.aFF,A.aFD,A.cBK,A.czf,A.cz0,A.cz9,A.cz_])
w(B.lR,[A.cBt,A.cB3,A.cB4,A.cB5,A.cBg,A.cBj,A.cBk,A.cBl,A.cBm,A.cBn,A.cBo,A.cBp,A.cB6,A.cB7,A.cB8,A.cBa,A.cBb,A.cBc,A.cBd,A.cBe,A.cBf,A.cBh,A.cBi,A.cwb,A.cuh,A.cui,A.cuj,A.cuu,A.cuF,A.cuQ,A.cv0,A.cvb,A.cvm,A.cvx,A.cvH,A.cuk,A.cu3,A.cul,A.cum,A.cu2,A.cvI,A.cun,A.cuo,A.cup,A.aH_,A.aH2,A.c7a,A.c5h,A.c5i,A.c5j,A.c5l,A.c5m,A.c5n,A.c5o,A.c5P,A.c6d,A.c6e,A.c6f,A.c5B,A.c5C,A.c5w,A.c5y,A.c5z,A.c5D,A.c5E,A.c5F,A.c5_,A.c50,A.c51,A.c52,A.c6w,A.bET,A.bEW,A.bEY,A.bHA,A.bI1,A.bIo,A.bIp,A.bIs,A.bIt,A.bIu,A.bIv,A.bHw,A.bI8,A.bIO,A.bIC,A.bID,A.bIE,A.bIG,A.bIH,A.bII,A.bIJ,A.bIK,A.bIM,A.bIN,A.bIF,A.aHT,A.aHR,A.aI3,A.bZO,A.bYU,A.bYS,A.bYH,A.c_G,A.c__,A.bZX,A.aIl,A.aII,A.aIX,A.aJ0,A.aIS,A.aIT,A.aFE,A.cBJ,A.cBI,A.cBz])
w(B.au,[A.qc,A.E0,A.aGJ,A.aGZ,A.aqP,A.kx,A.zm,A.c7Y,A.bz,A.qa,A.oU])
w(B.nP,[A.cpa,A.aHS,A.c_i,A.cy2,A.cy1,A.cBH,A.cBG])
v(A.Gs,E.qr)
v(A.OI,E.pn)
v(A.tb,B.zn)})()
B.wH(b.typeUniverse,JSON.parse('{"Gs":{"qr":[]},"OI":{"pn":[]}}'))
var y={c:"[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))",a:"^\\W*(?:my )?[a-z]+ (?:paid|gave|sent) me (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)? for (?:the |my )?([a-z][a-z' -]*?)\\W*$"}
var x=(function rtii(){var w=B.a5
return{l:w("X<i,i>"),I:w("X<i,k>"),M:w("a2<i>"),F:w("bz"),e:w("oU"),U:w("F<bz>"),k:w("F<qc>"),g:w("F<z<bz>>"),R:w("F<aN>"),O:w("F<cr>"),w:w("F<+(cV,i)>"),o:w("F<+(i,cr)>"),m:w("F<+(i,k)>"),c:w("F<+(u,z<k>)>"),f:w("F<+(k,i)>"),A:w("F<+(k,k,aN)>"),s:w("F<i>"),u:w("F<r>"),t:w("F<k>"),q:w("F<i?>"),B:w("qr"),v:w("bJ<i,wt>"),C:w("aq<i,i>"),X:w("i4<i>"),a:w("aN"),d:w("cH"),N:w("i"),i:w("n<aN>"),p:w("n<cr>"),D:w("im<i>"),V:w("u"),S:w("k"),T:w("i?"),H:w("eo")}})();(function constants(){var w=a.makeConstList
D.ak=new A.tb(0,"word")
D.akA=new A.bz(D.ak,"","same_category",0,null,!1,!1,0,null,!1,null,!1)
D.bV=new A.tb(2,"sep")
D.Fo=new A.bz(D.bV,",",",",0,null,!1,!1,0,null,!1,null,!1)
D.uL=new A.bz(D.ak,"the","the",0,null,!1,!1,0,null,!1,null,!1)
D.Fp=new A.bz(D.ak,"two","two",0,null,!1,!1,0,null,!1,null,!1)
D.akC=new A.bz(D.ak,"that","that",0,null,!1,!1,0,null,!1,null,!1)
D.fm=new A.tb(3,"fix")
D.akD=new A.bz(D.fm,"not","!!",0,null,!1,!1,0,null,!1,null,!1)
D.Fq=new A.bz(D.ak,"one","one",0,null,!1,!1,0,null,!1,null,!1)
D.akE=new A.bz(D.ak,"everything","everything",0,null,!1,!1,0,null,!1,null,!1)
D.Fr=new A.bz(D.ak,"except","except",0,null,!1,!1,0,null,!1,null,!1)
D.akF=new A.bz(D.ak,"of","of",0,null,!1,!1,0,null,!1,null,!1)
D.a0=new A.tb(1,"num")
D.dO=new A.tb(4,"date")
D.iQ=new A.tb(5,"rhythm")
D.y6=new A.tb(6,"pot")
D.dP=new A.tb(7,"cat")
D.cNQ=w(["konto","giro","account","checking","current account","bank"],x.s)
D.cL_=w(["checking account","checkings account","checking","checkings","chequing account","chequing","current account","bank account","main account","normal account","regular account","debit card","debit","bank","the bank","account","current"],x.s)
D.eAC=new B.aP("account_balance_rounded",D.cNQ,D.cL_)
D.d0m=w(["bargeld","bar","cash","wallet"],x.s)
D.cBc=w(["cash","wallet","cash wallet","in hand"],x.s)
D.eBt=new B.aP("mdi_cash",D.d0m,D.cBc)
D.d2I=w(["tagesgeld","spar","saving","rainy","notgroschen"],x.s)
D.cTK=w(["savings account","saving account","saving accounts","savings","savings pot","saving","my savings","high yield savings","high-yield savings","high yield savings account"],x.s)
D.eB2=new B.aP("",D.d2I,D.cTK)
D.d0_=w(["paypal","pay pal","paypal account","pay pal account"],x.s)
D.eAv=new B.aP("",K.me,D.d0_)
D.cyd=w(["kredit","credit","visa","mastercard","amex"],x.s)
D.ctg=w(["credit card","credit","visa","visa card","mastercard","amex","american express"],x.s)
D.eAZ=new B.aP("",D.cyd,D.ctg)
D.dfl=w(["depot","broker","stock","aktien","invest","trade","etf"],x.s)
D.cVA=w(["brokerage account","brokerage","broker","investment account","investments","stocks","portfolio","stock account","depot","investing account"],x.s)
D.eBa=new B.aP("",D.dfl,D.cVA)
D.cyu=w([D.eAC,D.eBt,D.eB2,D.eAv,D.eAZ,D.eBa],B.a5("F<+(i,z<i>,z<i>)>"))
D.akB=new A.bz(D.ak,"last","last",0,null,!1,!1,0,null,!1,null,!1)
D.cHx=w([D.uL,D.akB,D.Fp],x.U)
D.cm=w([],x.U)
D.Oe=w(["first","second","third","fourth"],x.s)
D.akG=new A.bz(D.ak,"both","both",0,null,!1,!1,0,null,!1,null,!1)
D.deQ=w([D.akG],x.U)
D.dOW={half:0,third:1,quarter:2,fifth:3}
D.ku=new B.X(D.dOW,[2,3,4,5],x.I)
D.dS5={"wall?[\\s-]mart|wal[\\s-]mart|wallmart|warm\\s?art|all\\s?mart":0,"trader\\s+(?:joes|jose|joe|jo's|joseph)|trade\\s+or\\s+joe'?s|traitor\\s+joe'?s":1,"cost\\s?co|costa\\s+co|cosco|cost\\s+go":2,"star\\s+(?:bucks|bux|box|books)|starbux|starbacks":3,"(?:mc|mac|mick|make)\\s+(?:donald'?s?|donnells?)|macdonald'?s?|mick\\s?d'?s":4,"wall?\\s+(?:greens?|grins?)|walgreen|wallgreens":5,"tess?\\s+co|tescos|test\\s+co|tesko":6,"al\\s?di|all\\s+d|all\\s+dee|aldy|old\\s+e|oldie|audi\\s+store":7,"sains?\\s+(?:berr?y'?s?|berries|burys?)|sainsberr?ys?|sands?\\s?burys?":8,"net\\s?(?:flicks|flix|fix|flex)(?<!netflix)":9,"spot\\s+(?:if\\s+(?:i|y|eye)|a\\s+fy|ify|of\\s+i|fi)|sporty\\s?fy|spotifi":10,"(?:i|eye|ai)\\s+(?:key\\s?a|kea|kia|kiya)|ik[iy]ea?|ikeya|akia":11,"home\\s+(?:depo|deepo|dee\\s?po|deport)|homedepot":12,"chick[\\s-]?(?:fill?[ae]t?|fil|full|flay|for\\s+lay|phil)(?:[\\s-](?:a|et|la|lay))?|chic\\s+fil\\s+a":13,"chip\\s?(?:oatley|oltay|poultry|ole?y|otle)|chipoltay|chipolte|chi\\s?potle(?<!chipotle)":14,"five\\s+(?:guise|gize|guy|guides)|5\\s+guys":15,"dunk\\s+in(?:'?\\s+donuts)?|duncan(?:\\s+donuts)":16,"whole\\s+food|hole\\s+foods?|wholefoods":17,"tee?\\s?j\\s?ma(?:x|xx|cks)|tj\\s+max":18,"best\\s+(?:by|bye)":19,"safe\\s+way":20,"(?:pub\\s?licks|public\\s?s|pub\\s+lix)":21,"weg\\s?(?:mens|man)s?(?<!wegmans)":22,"door\\s+(?:dash|dashed)":23,"(?:deliver|deliber)\\s+roo|delivery\\s?roo":24,"(?:pre\\s?mark|prime\\s?ark|pry\\s?mark)":25,"(?:h|age)\\s+(?:and|n|&)\\s+m":26,"wait\\s+rose|weight\\s?rose":27,"more(?:is|\\s+is)\\s?ons?|morrison|morisons":28,"greg'?s|gregs|greggs'":29,"(?:c|see)\\s+v\\s+s":30,"cofee|coffe|coffie|cofffee|kofi":31,"restaraunt|restaurante?|resturant|restarant":32,"grocerys|grocerie|grossery|groseries":33,"a\\.\\s?t\\.\\s?m\\.?|a\\s+t\\s+m":34}
D.dGw=new B.X(D.dS5,["Walmart","Trader Joe's","Costco","Starbucks","McDonald's","Walgreens","Tesco","Aldi","Sainsbury's","Netflix","Spotify","IKEA","Home Depot","Chick-fil-A","Chipotle","Five Guys","Dunkin","Whole Foods","TJ Maxx","Best Buy","Safeway","Publix","Wegmans","DoorDash","Deliveroo","Primark","H&M","Waitrose","Morrisons","Greggs","CVS","coffee","restaurant","groceries","ATM"],x.l)
D.dO8={zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19}
D.ft=new B.X(D.dO8,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19],x.I)
D.dQa={"(?:7|seven)[\\s-]*(?:11|eleven)":0,"(?:5|five)\\s+guys?":1,"(?:5|five)\\s+below":2,"forever\\s+(?:21|twenty[\\s-]*one)":3,"motel\\s+(?:6|six)":4,"super\\s+(?:8|eight)":5,"(?:24|twenty[\\s-]*four)\\s+hour\\s+fitness":6,"trading\\s+(?:212|two\\s+one\\s+two)":7,"dollar\\s+tree":8,"dollar\\s+general":9,"family\\s+dollar":10,"dollar\\s+(?:store|shop)":11,"(?:pound|\xa31|1\\s+pound|one\\s+pound|euro)\\s+shop":12,"(?:99|ninety[\\s-]*nine)\\s*(?:cents?|p)?\\s+(?:only\\s+)?stores?":13,"(?:3|three)\\s+mobile":14,"(?:7|seven)[\\s-]*up":15,"wd[\\s-]*(?:40|forty)":16,"1[\\s-]?password|one\\s?password":17,"o\\s?two(?=\\s+(?:bill|contract|phone))":18,"401\\s?\\(?k\\)?|four\\s+oh\\s+one\\s?k":19,"(?:microsoft|office)\\s+(?:365|three\\s+sixty[\\s-]*five)":20,"(?:six|6)[\\s-]?pack":21,"(?:1|one)[\\s-]?way\\s+ticket":22}
D.dHi=new B.X(D.dQa,["Seven_Eleven","Five_Guys","Five_Below","Forever_21","Motel_6","Super_8","24_Hour_Fitness","Trading_212","Dollar_Tree","Dollar_General","Family_Dollar","Dollar_Store","Pound_Shop","Ninety-Nine_Cent_Store","Three_Mobile","soda","tools","OnePassword","O2","pension","subscription","case of beer","train ticket"],x.l)
D.dSz={january:0,february:1,march:2,april:3,may:4,june:5,july:6,august:7,september:8,october:9,november:10,december:11,jan:12,feb:13,mar:14,apr:15,jun:16,jul:17,aug:18,sept:19,sep:20,oct:21,nov:22,dec:23}
D.h8=new B.X(D.dSz,[1,2,3,4,5,6,7,8,9,10,11,12,1,2,3,4,6,7,8,9,9,10,11,12],x.I)
D.dO3={twenty:0,thirty:1,forty:2,fourty:3,fifty:4,sixty:5,seventy:6,eighty:7,ninety:8}
D.zb=new B.X(D.dO3,[20,30,40,40,50,60,70,80,90],x.I)
D.dRU={two:0,three:1}
D.dHx=new B.X(D.dRU,[2,3],x.I)
D.dNZ={ten:0,fifteen:1,twenty:2,thirty:3,forty:4,fifty:5,tenner:6,fiver:7,hundred:8}
D.dJ2=new B.X(D.dNZ,[10,15,20,30,40,50,10,5,100],x.I)
D.dQM={one:0,a:1,an:2,"couple of":3,"a couple of":4,other:5,second:6,third:7,fourth:8,few:9}
D.Wa=new B.X(D.dQM,[1,1,1,2,2,2,2,3,4,3],x.I)
D.dN4={"little|lid\\s?ll?|leedle|lidel|lyddle":0,"tar\\s+get|targets":1,shall:2,"subs?\\s+way":3,"as\\s+the\\s+(?=\\$?\\d)|as\\s+da|azda":4}
D.dJs=new B.X(D.dN4,["Lidl","Target","Shell","Subway","Asda"],x.l)
D.dQZ={two:0,three:1,four:2,five:3,six:4,seven:5,eight:6,nine:7,ten:8,twelve:9}
D.Wh=new B.X(D.dQZ,[2,3,4,5,6,7,8,9,10,12],x.I)
D.dOl={dollars:0,dollar:1,"us dollars":2,"american dollars":3,usd:4,pounds:5,pound:6,quid:7,gbp:8,euros:9,euro:10,eur:11}
D.zf=new B.X(D.dOl,["dollar","dollar","USD","USD","USD","GBP","GBP","GBP","GBP","EUR","EUR","EUR"],x.l)
D.dMs={monday:0,tuesday:1,wednesday:2,thursday:3,friday:4,saturday:5,sunday:6}
D.ky=new B.X(D.dMs,[1,2,3,4,5,6,7],x.I)
D.dN_={one:0,two:1,three:2,four:3,five:4,six:5,seven:6,eight:7,nine:8,ten:9,eleven:10,twelve:11,thirteen:12,fourteen:13,fifteen:14,sixteen:15,seventeen:16,eighteen:17,nineteen:18,twenty:19,thirty:20,forty:21,fifty:22,sixty:23,seventy:24,eighty:25,ninety:26}
D.qf=new B.X(D.dN_,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,30,40,50,60,70,80,90],x.I)
D.dRs={h:0,t:1,q:2,fo:3,fi:4}
D.Wn=new B.X(D.dRs,[2,3,4,4,5],x.I)
D.dOB={"(?:every|each) quarter|quarterly|(?:a|per) quarter":0,"(?:every|each) half year|half[ -]yearly|twice a year|semi-?annually":1,"(?:every|each) fortnight|fortnightly|biweekly|bi-weekly|a fortnight":2,"(?:every|each)(?: single)? month|monthly|(?:once )?(?:a|per) month(?! ago)":3,"(?:every|each)(?: single)? week|weekly(?! (?:shop|shopping|groceries))|(?:once )?(?:a|per) week(?! ago)":4,"(?:every|each)(?: single)? day|daily|(?:a|per) day(?! (?:ago|trip|pass|out))":5,"(?:every|each)(?: single)? year|yearly|annually|annual|(?:once )?(?:a|per) year(?! ago)":6,"(?:as |by |via |it's |that's )?(?:a |my )?(?:recurring|standing order|direct debit|repeating|fixed (?:cost|expense|payment)|regular (?:cost|expense|payment|bill))(?: (?:one|expense|cost|payment|bill|thing))?|on repeat":7}
D.dK_=new B.X(D.dOB,[G.kS,G.kT,G.kR,G.f2,G.kQ,G.kP,G.kU,G.f2],B.a5("X<i,+(e9,k)>"))
D.dO4={first:0,second:1,third:2,fourth:3,fifth:4,sixth:5,seventh:6,eighth:7,ninth:8,tenth:9,eleventh:10,twelfth:11,thirteenth:12,fourteenth:13,fifteenth:14,sixteenth:15,seventeenth:16,eighteenth:17,nineteenth:18,twentieth:19,thirtieth:20}
D.Wq=new B.X(D.dO4,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,30],x.I)
D.dPR={two:0,three:1,four:2}
D.dKb=new B.X(D.dPR,[2,3,4],x.I)
D.e3l=new B.d("every month","")
D.e3t=new B.d("(?:i )?(?:gave|handed) (?:them |him |her )?(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","note")
D.e9m=new B.d("(?:(?:i )?paid with |(?:i )?gave (?:them )?)(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: note| bill)?[\\s,]+(?:(?:and|got|with)\\W+)*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:back|change|in change)","note")
D.ebj=new B.d("(?:with |minus |less )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:from|by|paid by) (?:my )?(?!(?:me|savings|cash|the|checking|paypal)\\b)[a-z]+","minus")
D.ebr=new B.d("(?:were|down from|normally|usually) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: before)?","was")
D.ecV=new B.d("(?:the )?change from (?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) was (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)","note")
D.edF=new B.d("(?:for (?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us[\\s,]+)?(?:(?:so|that is) )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:a head|per head|a person|per person|apiece)","part")
D.ee2=new B.d("of which (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is|were) (?:for )?[a-z]+(?:'s|\u2019s)","minus")
D.eh1=new B.d("divided by (?<k>\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)","div")
D.eii=new B.d("(?:(?:was|got|it was) )?(?:marked down|reduced|knocked down|cut|discounted) to (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","part")
D.el4=new B.d("(?:i'm|i am|i) (?:(?:only|just) )?(?:paying|pay|paid|covering|cover|covered) (?:a |one )?(?<f>half|third|quarter|fifth)(?: of (?:it|that))?","frac")
D.el9=new B.d("(?:with|minus|less|using) (?:a |my |the )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:voucher|coupon|gift card|discount|rebate)","minus")
D.em3=new B.d("(?:my )?[a-z]+ (?:gives|gave|pays|paid|is giving|will give|owes) me (?:back )?half(?: (?:back|of (?:it|that)))?","half")
D.em7=new B.d("(?:of which )?(?!(?:it|that|he|she)\\b)[a-z]+(?:'s|\u2019s) (?:was|is|part was|part is|share was|half was) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","minus")
D.enM=new B.d("(?:(?:with|minus|and got|got) )?(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) off","minus")
D.eo5=new B.d("(?:i'm|i am|i) (?:(?:only|just) )?(?:paying|pay|covering|cover)(?: (?:only|just))? (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: of (?:it|that))?","part")
D.eoO=new B.d("between (?<k>\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?","div")
D.epu=new B.d("(?:i |we )?(?:only kept|kept only) the (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) [a-z ]+","part")
D.etc=new B.d("(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us[\\s,]+(?:(?:so|that is) )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) each","part")
D.eyq=new B.d("(?:for (?:two|both)(?: of us)?[\\s,]+)?my half","half")
D.ezs=new B.d("[a-z]+ (?:pays|paid|is paying|covers|covered) (?:his|her|their)(?: own)? (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:himself|herself|themselves|of it|of that))?","minus")
D.dQo={"":0,and:1,my:2,the:3}
D.eGn=new B.a2(D.dQo,4,x.M)
D.dRB={it:0,that:1,this:2,one:3,first:4,second:5}
D.eGq=new B.a2(D.dRB,6,x.M)
D.dQG={one:0,ones:1,other:2,first:3,second:4,third:5,last:6,both:7,cheaper:8,bigger:9,smaller:10,with:11,about:12,from:13}
D.eGy=new B.a2(D.dQG,14,B.a5("a2<au?>"))
D.dRH={savings:0,gov:1}
D.eGW=new B.a2(D.dRH,2,x.M)
D.dOk={subscription:0,membership:1,ticket:2,tickets:3,app:4,bill:5,game:6,games:7,class:8,classes:9,package:10}
D.eH9=new B.a2(D.dOk,11,x.M)
D.dOw={subs:0,insurance:1,phone:2,transit:3,travel:4,housing:5,sport:6}
D.eI1=new B.a2(D.dOw,7,x.M)
D.dNV={tank:0,top:1,fine:2,club:3,show:4,lock:5,paint:6,iron:7,fan:8,pot:9,bin:10,ring:11,watch:12,tie:13,suit:14,dip:15,ice:16,max:17,bolt:18,next:19,gap:20,boots:21,target:22,via:23,ola:24,curb:25,stuff:26,things:27,calm:28,medium:29,action:30,wish:31,crown:32,filling:33,pay:34}
D.eIg=new B.a2(D.dNV,35,x.M)
D.eIG=new B.eH([5,10,20,50,100,200],B.a5("eH<k>"))
D.dNC={says:0,said:1,thinks:2,remembers:3}
D.eJp=new B.a2(D.dNC,4,x.M)
D.dNb={trip:0,holiday:1,vacation:2,car:3,bar:4,ate:5,market:6,ticket:7,tickets:8,baby:9,dog:10,cat:11,flat:12,apartment:13,game:14,nails:15,phone:16,garden:17,table:18,bag:19,copies:20,printing:21,tank:22,gardening:23,horse:24,show:25,club:26,course:27,class:28,meal:29}
D.eJx=new B.a2(D.dNb,30,x.M)
D.dSc={cash:0,paypal:1,savings:2}
D.eJE=new B.a2(D.dSc,3,x.M)
D.dRF={since:0,until:1,till:2,from:3,starting:4,starts:5,ends:6,ending:7,runs:8,cancelled:9,canceled:10}
D.eJM=new B.a2(D.dRF,11,x.M)})();(function staticFields(){$.eeg=B.D(x.N,B.a5("oU?"))
$.dh7=!1
$.cZ4=null
$.dd2=!1
$.ub=!1
$.cZm=!1
$.ddA=B.D(x.N,B.a5("cV"))
$.e14=B.aG(["subs","housing","power","insurance","phone"],x.N)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"f0t","axP",()=>{var v=D.h8.gcl()
return"(?:"+v.a8(v,"|")+")"})
w($,"f03","dQi",()=>{var v,u,t,s=B.c([],B.a5("F<bu<i,oU>>"))
for(v=$.F9().gdr(),v=v.gH(v);v.k();){u=v.gu()
t=u.a
if(t.length>=6&&!C.c.j(t," "))s.push(u)}return s})
w($,"eXZ","cUG",()=>{var v=B.a5("F<E0>")
return B.bt(["pets",B.c([A.np("Dog","dogs?|puppy|hunde?","dog|puppy|leash|kennel|poop bag|poo bag"),A.np("Cat","cats?|kitten|katzen?","cat |cat$|kitten|kitty|litter|cattery|scratching"),A.np("Horse","horses?|riding|pferde?","horse|farrier|hoof|saddle|hay"),A.np("Birds","birds?|v\xf6gel","bird"),A.np("Aquarium","fish|fishes|aquari[a-z]*|fish ?tank|fische|terrari[a-z]*","fish|goldfish|guppy|guppies|koi|aquari|terrari|water plants?"),A.np("Small pets","small (?:pets|animals)|hamsters?|rabbits?|bunny|bunnies|guinea pigs?","hamster|rabbit|bunny|guinea pig|gerbil|hay")],v),"car",B.c([A.np("Car","car|vehicle|auto","car|tire|tyre|mechanic|garage|oil change|brake|mot|wiper|toll|parking|fine|speeding|driving"),A.np("Bike","bike|bicycle|cycling|fahrrad","bike|bicycle|inner tube|helmet"),A.np("Motorbike","motorbike|motorcycle|motorrad","motorbike|motorcycle"),A.np("Parking","parking|parken","park")],v),"transit",B.c([A.np("Bus & train","bus|train|trains|metro|subway|bahn","bus|train|subway|metro|tube|tram|rail|oyster|pass"),A.np("Taxi","taxis?|uber|cabs?","taxi|cab|uber|lyft|bolt|ride")],v),"health",B.c([A.np("Dentist","dentist|teeth|dental|zahnarzt","dent|teeth|braces|crown|filling|orthodon"),A.np("Doctor","doctors?|arzt","doctor|gp|specialist|dermat|hospital|physio|therap|surgery|checkup"),A.np("Pharmacy","pharmacy|medicine|medication|apotheke","medic|meds|pharm|chemist|pill|prescription|painkiller|vitamin|aspirin|ibuprofen")],v)],x.N,B.a5("z<E0>"))})
w($,"eUA","dKK",()=>{var v,u,t=B.c([],x.w)
for(v=D.dGw.gdr(),v=v.gH(v);v.k();){u=v.gu()
t.push(new B.d(B.b("(?<![\\w'])(?:"+u.a+")(?![\\w'])",!1,!1),u.b))}return t})
w($,"f38","dT_",()=>{var v,u,t=B.c([],x.w)
for(v=D.dJs.gdr(),v=v.gH(v);v.k();){u=v.gu()
t.push(new B.d(B.b("(^\\W*|\\b(?:at|from|to|in|and|then)\\s+)(?:"+u.a+")(?=\\s+(?:(?:was|for|it was|spent)\\s+)?[$\xa3\u20ac]?\\d)",!1,!1),u.b))}return t})
w($,"f4N","dUs",()=>B.b("(\\b(?:on|from|since|dated|date) (?:the )?)?(?<![\\d.,/])(\\d{1,2})/(\\d{1,2})(?:/(?:20)?(\\d\\d))?(?![\\d/])",!1,!1))
w($,"f6B","dW6",()=>B.b("\\b(?:(tooth) (paste|brush(?:es)?)|(sun) (screen|glasses)|(key) (boards?)|(back) (packs?)|(under) (wear)|(mouth) (wash)|(wash) (cloths?)|(sand) (wich(?:es)?)|(smooth) (ies?)|(break) (fast)|(head) (sets?|phones)|(air) (fare)|(skate|snow|white) (boards?)|(motor|bi) (cycles?)|(drug) (stores?)|(house) (plants?)|(note) (books?)|(super) (markets?)|(den) (tists?)|(super) (glue)|(phar) (macy)|(ham|cheese) (burgers?)|(pan) (cakes?)|(lap) (tops?)|(sweat) (shirts?|pants)|(dish) (washers?))\\b(?!\\s+off)",!1,!1))
w($,"eVq","dLw",()=>B.b("(?<![\\w-])(?<!(?:\\b(?:a|an|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|the|few|couple|couple of|several|many|half|[a-z]+teen|[a-z]+ty)|\\d)[ -])hundred(?![\\w-])(?! percent| ?%| times)",!1,!1))
w($,"eYU","dOw",()=>B.b("(?<![\\d.,])([1-9]\\d{0,2})\\.(\\d{3})(?![\\d.,])(?! (?:a|per|the) )",!0,!1))
w($,"f16","dR6",()=>B.b("(?<![\\w.,])\\.(\\d\\d)(?![\\d.])",!0,!1))
w($,"f1F","dRC",()=>B.b("(?<![\\d.,])(\\d{1,3}) (?:oh|o) ([1-9])(?![\\d.,])",!1,!1))
w($,"enZ","ax7",()=>{var v,u,t,s="CHF",r=x.N
r=B.D(r,r)
for(v=$.d5x().gdr().gH(0);v.k();){u=v.gu()
t=u.a
if(!$.ax8().aa(t)&&!D.zf.aa(t)&&t!=="bucks")r.m(0,t,u.b)}r.m(0,"franc",s)
r.m(0,"swiss franc",s)
r.m(0,"swiss franks",s)
r.m(0,"franken",s)
r.m(0,"zlotties","PLN")
r.m(0,"z\u0142","PLN")
r.m(0,"korunas","CZK")
r.m(0,"koruny","CZK")
r.m(0,"k\u010d","CZK")
r.m(0,"norwegian kroner","NOK")
r.m(0,"swedish kroner","SEK")
r.m(0,"kronor","SEK")
r.m(0,"krona","SEK")
r.m(0,"crowns","kr")
r.m(0,"kr","kr")
return r})
w($,"eo2","ax8",()=>{var v,u,t,s=x.N
s=B.D(s,s)
for(v=$.d5x().gdr().gH(0);v.k();){u=v.gu()
t=u.a
if(C.c.j(t,B.b("[$\xa3\u20ac\xa5\u20a9\u20ba\u20b9\u20aa\u20b1]",!0,!1)))s.m(0,t,u.b)}return s})
w($,"enV","ax6",()=>{var v=B.d94(D.zf.gcl(),!0,x.N)
C.b.C(v,$.ax7().gcl())
return A.cW4(v)})
w($,"eo1","d1a",()=>A.xB("(?<![a-z])("+A.cW4($.ax8().gcl())+")\\s?(\\d[\\d,]*(?:\\.\\d+)?)"))
w($,"enU","djP",()=>A.xB("(\\d[\\d,]*(?:\\.\\d+)?)\\s?("+A.cW4($.ax8().gcl())+")(?!\\d)"))
w($,"eo0","djU",()=>B.b("^[$\xa3\u20ac]$",!0,!1))
w($,"eo3","d1b",()=>{var v=$.ax6()
return A.xB("(?<![\\d.,])(\\d[\\d,]*(?:\\.\\d+)?(?: \\d\\d)?)\\s*("+v+")(?![\\w])(?:(?:\\s+and)?\\s+(\\d{1,2})(?:\\s*(?:rappen|cents?|pence|centimes|ore|\xf8re)(?![\\w])|(?![\\d.,]|\\s*(?:%|percent|"+v+"|for |times ))))?")})
w($,"enX","djR",()=>A.xB("(?<![\\w])(chf|usd|gbp|eur|pln|czk|dkk|nok|sek|aud|cad|hkd|nzd|sgd|jpy|cny|krw|inr|thb|brl|mxn|zar|idr|ils|huf|isk|myr|ron)\\s(\\d[\\d,]*(?:\\.\\d+)?)"))
w($,"enY","djS",()=>A.xB("(\\d{1,2})\\s(rappen|centimes)(?![\\w])"))
w($,"eo4","djV",()=>A.xB("^\\s+(?:of\\s)"))
w($,"enW","djQ",()=>A.xB("^\\W*((?:(?:no|nope|sorry|oh|wait|actually|i mean|i meant|that|it|they|those|was|were|is|are|that's|it's|in|but|and|yes|not|all|both|everything|of them|of course|the|prices?|amounts?|euros but|dollars but|pounds but|not euros|not dollars|not pounds)[\\s,.]+)*)("+$.ax6()+")(?:[\\s,]+(?:not (?:euros|dollars|pounds)|instead(?: of (?:euros|dollars|pounds))?|please|though|actually|of course|sorry|by the way|i mean|i think))?\\W*$"))
w($,"eo_","djT",()=>A.xB("^\\W*("+$.ax6()+")\\s(\\d\\d)\\W*$"))
w($,"eo6","djX",()=>{var v=D.qf.gcl()
return v.a8(v,"|")})
w($,"eo5","djW",()=>{var v=$.djX()
return A.xB("(?<![\\w-])(?:(a|"+v+")\\s(hundred)(?:\\sand)?\\s?)?((?:"+v+")(?:[\\s-](?:"+v+"))?)?\\s("+$.ax6()+")(?![\\w])(?:\\s((?:"+v+")(?:[\\s-](?:"+v+"))?)(?![\\w-]))?")})
w($,"eTp","dJN",()=>B.b("(?<=\\d(?: with [a-z]+)?)[\\s,.]+(?:(?:and|but|so|oh|um|uh|of which)\\s+)*(?=(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))? (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking|reimburses|is reimbursing|refunds) (?:half|(?:for )?(?:that|it|all of it|both|the [a-z]+)|[$\xa3\u20ac]?\\d[\\d.,]*(?: of (?:that|it))?)\\W*$|(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))?(?:'s| is) chipping in [$\xa3\u20ac]?\\d[\\d.,]*|(?:he|she|they)(?:'s|'re|'ll| is| are| will| gave| pays) .*me [$\xa3\u20ac]?\\d[\\d.,]*|[$\xa3\u20ac]?\\d[\\d.,]* (?:of (?:that|it|which) )?(?:i'm|i am|i'll be|i will be|i'll|i) (?:getting|get) back|[$\xa3\u20ac]?\\d[\\d.,]* with (?:the )?tip\\W*$|[$\xa3\u20ac]?\\d[\\d.,]* (?:is|are|was|were) for [a-z]+\\W*$|[$\xa3\u20ac]?\\d[\\d.,]* (?:dollars? |bucks |pounds? |quid |euros? )?off with\\b|(?:i )?got [$\xa3\u20ac]?\\d[\\d.,]* back\\W*$|(?:i )?gave (?:them |him |her )?[$\xa3\u20ac]?\\d[\\d.,]*\\W*$|(?:i )?round(?:ed)?(?: it)?(?: up)? to [$\xa3\u20ac]?\\d[\\d.,]*\\W*$|(?:or was it|or) [$\xa3\u20ac]?\\d[\\d.,]*\\W*(?:$|i think)|(?:(?:that's|that was) a )?typo\\b|(?:i )?(?:sent|returned|took) (?:it|that|them) (?:back|yesterday|today)?\\W*$|(?:split|divide|turn|make) (?:it|that) (?:in|into|to) \\S*\\d\\S* and \\S*\\d\\S*$|(?:swap|switch) (?:them|those|the)\\b|i (?:mixed|got) (?:them|those) (?:mixed )?up|both (?:in |on |by |with )?(?:cash|card|paypal|yesterday|today)\\b|(?:better make (?:it|that)|better) [$\xa3\u20ac]?\\d[\\d.,]*|(?:forget|scratch|delete|cancel) (?:that|it)\\b))",!1,!1))
w($,"eTt","dJQ",()=>B.b("[\\s,.]+(?:(?:and|so) )*(?:(?:that makes|that's|makes|that comes to|comes to|total(?: was| is|ling)?|altogether|in total|in all|so)[\\s,]+)+([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:in total|altogether|total|in all|all together))?\\W*$",!1,!1))
w($,"eTr","dJP",()=>B.b("^(.*\\d.*?)[\\s,]+or\\s+[$\xa3\u20ac]?\\d[\\d.,]*[\\s,]+(?:let's say|say|make it|call it|take|i'd say|let's go with)\\s+([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$",!1,!1))
w($,"eTj","dJI",()=>B.b("^(.*?)([$\xa3\u20ac]?\\d[\\d.,]*) and ([a-z][^\\d,]*?),? (?:where|of which|whereas|with) (?:the )?\\3 (?:was|being|is|were) ([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$",!1,!1))
w($,"eTu","dJR",()=>A.zG("^(.*\\d.*\\b(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))[\\s,]+and (?:then )?(?:again )?(?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eTq","dJO",()=>A.zG("^(.*\\d\\S*?)[\\s,]+(?:and )?(?:the )?(?:again|same(?: again)?) (?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eTb","dJC",()=>A.zG("^\\W*(?:and )?(?:then )?again (?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eTl","dJK",()=>A.zG("^(.*?)\\b(?:at|to|in) ([a-z&' ]+?) and ([a-z&' ]+?)[\\s,]+(?:and )?(?:it was|that was|it cost|for|paid|spent) ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) and ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W*$"))
w($,"eTo","dJM",()=>A.zG("^(?:altogether|in total|total|all together)[\\s,]+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:of (?:that|which)[\\s,]+)?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (?:at |for |was )?([a-z][^\\d,]*?)[\\s,]+(?:and )?(?:the )?rest (?:at |for |was )?([a-z][^\\d]*?)\\W*$"))
w($,"eTg","dJF",()=>A.zG("^([a-z][^\\d,]*?) (?:was |were )?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:the |a )?([a-z][^\\d,]*?) (?:was )?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:and )?the rest (?:was )?[a-z][^\\d]*$"))
w($,"eTi","dJH",()=>A.zG("^\\W*(?:out )?of the ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (?:at|from|for) ([a-z][^\\d,]*?)[\\s,]+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (.+)$"))
w($,"eTm","dJL",()=>A.zG("^\\D*\\b(?:if|whether|was it|either)\\b\\D*([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W+or\\W+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W+(?:it was |was it )?(?:take|let's say|say|make it|go with|let's take)\\s+(.*\\d.*)$"))
w($,"eTe","dJE",()=>A.zG("^\\W*(?:(?:christmas|xmas|birthday) )?(?:presents|gifts)(?: for)?[\\s:,]+(.*\\d.*[a-z].*\\d.*)$"))
w($,"eTk","dJJ",()=>B.b("^(?:(?:and|but|so|then|that|now) )*(?:(?:that|it|this|they|those|these)(?:'s| was| is| were| are|'re) |both |all of |all (?:three|two|four|yesterday|\\^|@)|everything |(?:the )?same (?:thing )?again $|\\d+ (?:more|less|extra) $|get rid of |ditch (?:that|it) |drop (?:that|it) |delete |remove |cancel (?:that|it|the) |scratch (?:that|it|the) |undo |never ?mind |nevermind |forget (?:it|that|about|the) |make (?:that|it) |(?:first|second|third|last) one \\$?\\d|correct (?:it|that|this) |change |split \\d (?:ways|between|by)|split (?:it|that|with|in|by|between)|half of (?:it|that)|(?:put|move) (?:that|it|them|both) |the (?:first|second|third|fourth|last|middle|previous|other) (?:one|was|is)|\\d+ (?:of (?:that|it|which))|of (?:that|which) )",!0,!1))
w($,"eTn","a2X",()=>B.b("^(?:at|for|on|from|in|of|to|with|by|into)$",!0,!1))
w($,"eTf","cUB",()=>B.b("^(?:for|was|were|cost|is|at|about|around|spent|paid|to|came|of|like|only|roughly|just)$",!0,!1))
w($,"eTv","dJS",()=>B.b("(?<![\\w'])(?:withdrew|withdraw|withdrawal|withdrawn|atm(?! (?:fees?|charges?))|cash ?machine|cash ?point|cashpoint|cashed out|(?:took|taken|pulled|got|drew) (?:\\$?\\d+ )?(?:out|@ out|@ from)|(?:took|pulled|got) out|got \\$?\\d+ @|\\$?\\d+ out)(?!\\w)",!0,!1))
w($,"eTd","d4a",()=>B.b("(?<!security |rental )\\b(?:deposit(?:ed)?|paid in|banked)\\b(?! back)",!0,!1))
w($,"eTs","d4b",()=>B.b("\\b(?:top(?:ped|ping)? up|load(?:ed)?|reload(?:ed)?|refilled|charged up)\\b",!0,!1))
w($,"eTh","dJG",()=>B.b("\\b(?:mov(?:e|ed|ing)|transfer(?:red|ring|s)?|shift(?:ed)?|send|sent|put|stash(?:ed)?|sav(?:e|ed|ing)|add(?:ed)?|push(?:ed)?|swap(?:ped)?|convert(?:ed)?|wire[d]?|took|take|pull(?:ed)?|invest(?:ed)?|set aside|go(?:es)?|went|switch(?:ed)?)\\b",!0,!1))
w($,"eTc","dJD",()=>B.b("\\b(?:(?:set|put|laid) (?:\\$?\\d+ )?(?:aside|away|by|to the side)|stashed(?: away)?|saved(?: up)?|tucked away|squirreled away)\\b",!0,!1))
w($,"eMa","dDj",()=>B.b("(?:^| )(?:both(?: of (?:them|those|these))?|all of (?:them|it|those|these|that)|all (?:three|four|five|two|entries)|all(?= (?:\\^|@|was|were|in|with|from|wrong|on))|everything|the lot|them all|all)(?= |$)",!0,!1))
w($,"eMb","axB",()=>B.b("(?:^| )(?:delete|remove|cancel|drop|scrap|scratch(?= (?:that|it|the))|erase|get rid of|take (?:out|off|away)|forget(?: about)?|ditch|leave out|skip|never ?mind|clear|lose|don't (?:count|add|book|log|want)|doesn't count|didn't (?:buy|get|happen|pay)|wasn't (?:me|mine)|already (?:have|logged|entered|added|booked|there|in there)|i take (?:that|it) back|not mine)(?= |$)",!0,!1))
w($,"eMc","cUu",()=>B.b("^(?:minus|plus|book|wrong|right|correct|change|changed|correct|corrected|update|edit|edited|should|supposed|recurring|instead|rather|mistake|mistaken|flat|even|fact|entry|entries|category|move|switch|mark|set|under|goes|belongs|counts|count|split|half|divide|divided|round|rounded|tip|discount|off|coupon|voucher|income|expense|deposit|also|half|twice|double|same|again|happened|refund|refunded|misheard|misread|looked|look|see|says|said|checked|reads|incl|including|included|tax|dollar|great|nice|good|fun|everything|expensive|cheap)$",!0,!1))
w($,"eMj","d3F",()=>B.b("^(?:(?:and|but|so|then|also|actually|oh|um|uh|well|ah|okay|ok|yeah|please|no|,|\\.) )+",!0,!1))
w($,"eMk","dDq",()=>B.b("^(?:including|incl|inclusive of|with) (?:the |a )?(?:bottle )?(?:deposit|tax|vat|shipping|delivery|bags?|service)(?: of)? \\$?\\d+$",!0,!1))
w($,"eoa","djY",()=>B.b("^(?:gave|give|sent|send|borrowed|lent|loaned|owed|received|receive|earned|sold|won|found|refund(?:ed)?|venmoed|zelled|reimbursed|visited|visit|stopped|met|saw|watched|fixed|got|returned|with|random|called|tip|tipped|charged|extra|own)$",!0,!1))
w($,"eML","axD",()=>A.v("\\b(?:not|never|hasn't|haven't|didn't|did not|won't|wouldn't|can't|cannot|couldn't|refused|have to|has to|need to|needs to|must|should|might|may|maybe|want to|wanted to|going to|gonna|will|i'll|planning to|plan to|forgot to|still|yet|unless|if|try to|trying to|until|before)\\b"))
w($,"eMS","dDL",()=>{var v=" ",u="tax bill",t="rent deposit",s="rent broker fee"
return B.c([new B.d(A.v("^\\W*(?:i was |while |when |on )?(?:returning|coming back|heading back|driving back) (?:home |back )?(?:from|to) [a-z ]+? (?=(?:i|we) (?:got|grabbed|had|bought|picked up|stopped|paid|ate)\\b)"),""),new B.d(A.v("\\bsold (?:me )?on (?:the|this|that) idea\\b"),v),new B.d(A.v("\\bincome protection\\b"),"life"),new B.d(A.v("\\b(?:received|got) (?:an?|the|my) (?:invoice|bill) (?:from|for) (?:the |my )?(?=[a-z])"),""),new B.d(A.v("\\bwithin \\d+ (?:days|weeks|months)\\b"),v),new B.d(A.v("\\b(?:spent|used|spending|using|blew) (?:all |some |part )?(?:of )?(?:my|the|our) (?:[a-z]+ )?(?:refund|bonus|paycheck|salary|winnings|tips|cashback) (?:on|for|to buy|at) "),""),new B.d(A.v("\\bsalary (?=negotiation|book|calculator|app)"),""),new B.d(A.v("\\bincome tax(?:es)?\\b(?!.*\\b(?:return|refund|back)\\b)"),u),new B.d(A.v("\\breceived (?:my|the|our|an) (?:order|package|delivery|parcel)\\b[\\s,]*(?:from |with |of )?"),""),new B.d(A.v("\\bchang(?:ed|ing) (?:the |my )?oil\\b"),"oil change"),new B.d(A.v("\\bsigned (?:a |the |my )?(?:new )?lease\\b"),"rent"),new B.d(A.v("[\\s,]*\\b(?:and |but )?(?:(?:(?:my|the) )?[a-z]+(?: will|'ll| is going to| should| might| has to| promised to| still has to)|i(?:'ll| will| should| might)) (?:probably |hopefully )?(?:pay me back|reimburse(?: me)?|refund(?: me| it)?|get (?:it|that|this|them|the money|my money)(?: all)? (?:back|refunded|reimbursed)|be reimbursed|pay (?:it|that) back|give (?:it|me) (?:back|half))(?: (?:later|tomorrow|next week|for it|soon))?\\b[\\s,]*"),v),new B.d(A.v("[\\s,]*\\b(?:the |my )?insurance (?:didn't|did not|doesn't|does not|won't|will not|refused to) (?:pay|cover|reimburse)(?: (?:it|for it|that|anything|me))?\\b[\\s,]*"),v),new B.d(A.v("\\b(?:got|came|went|just|drove|walked|headed) back (?:from|to) (?:the |my |a )?(?!(?:the|my|a)\\b)[a-z]+(?: (?:for|and (?:got|bought|had|ordered))\\b|,|(?= [a-z]+ \\d)) ?(?=[a-z])"),""),new B.d(A.v("\\b(?:got|picked up) (?:my |the |our )?([a-z]+(?: [a-z]+)?) back from (?:the |my )?(?:repairs?|repair shop|shop|mechanic|garage|tailor)\\b"),"$1 repair"),new B.d(A.v("\\b(?:returned|gave back|dropped off|brought back) (?:the |my |our )?(rental car|rental|hire car|rental van|moving van|scooter|u-?haul|library books?)[\\s,]+(?:and )?(?=[a-z])(?!got\\b|minus\\b|deposit\\b|less\\b)(?:(paid|cost|was)\\b)?"),"$1|$2"),new B.d(A.v("\\b(?:won|earned) (?:me )?(?:a|the|my) (?:treat|reward|break)\\b"),v),new B.d(A.v("^\\D*\\b(?:won|earned|returned|sold)\\b\\D*? (?:but|and) (?:i |we |still )*(?:paid|had to pay|spent|bought) (?=\\D*[a-z]{3,}\\D*\\d+(?:\\.\\d+)?\\W*$)"),""),new B.d(A.v("\\b(?:freelance|overtime) (?=[a-z]*(?:sitter|designer|writer|editor|artist|developer|photographer|cleaner|nanny)\\b)"),""),new B.d(A.v("\\b(?:i )?(?:used|with|using) (?:my |a |the )?gift card(?: (?:for|on|at)\\b|,)? ?(?!(?:for|of|worth) \\D?\\d)(?=[a-z])"),""),new B.d(A.v("\\bpaid (?:the|a|my|our) deposit (?:for|on) (?:the |a |my |our )?"),"paid for "),new B.d(A.v("\\b(?:to |for )?celebrat(?:e|ed|ing) (?:my |the |our )?(?:bonus|raise|refund|promotion|salary)\\b"),v),new B.d(A.v("\\bbonus (?=(?:dinner|lunch|drinks|party)\\b)"),""),new B.d(A.v("\\binterest[ -]free\\b"),v),new B.d(A.v("\\b(?:because|since|as|after) (?:i |we )?(?:had )?(?:returned|sent back|took back) (?:the |my )?(?:old |other |first )(?:ones?|pair|[a-z]+)\\b"),v),new B.d(A.v("\\b(?:still )?waiting (?:for|on) (?:my|the|a) (?:refund|money|reimbursement)(?: back)?(?: from| for)?\\b|\\brefund (?:is )?still pending\\b"),v),new B.d(A.v("^\\W*(?:i |we )?(?:paid|sent|owed)(?: my| the| back)? (?:taxes|tax|irs|taxman|tax office)\\b"),u),new B.d(A.v("\\bkey deposit\\b"),t),new B.d(A.v("\\b(?:it was |they were |was |were )?sold out(?: so)?\\b"),v),new B.d(A.v("\\b(?:from|with|out of|off) (?:my|the) (?:[a-z]+ )?(?:bonus|salary|paycheck|refund|winnings|tips)\\b"),v),new B.d(A.v("\\b(?:broker|agent|agency|estate agent|realtor)(?:s|.s)? commission\\b"),s),new B.d(A.v("\\bcommission (?:for|to) the (?:broker|agent|realtor)\\b"),s),new B.d(A.v("\\bbonus (?=cards?\\b|points\\b|pack\\b|track\\b)"),""),new B.d(A.v("\\bovertime (?=parking\\b)"),""),new B.d(A.v("\\b(?:refund|return) (?=policy\\b|protection\\b|insurance\\b)"),""),new B.d(A.v(",? (?:and|but) [a-z]+ (?:gave|paid|sent) me nothing(?: back)?\\b"),""),new B.d(A.v("\\bpaid(?: the| my| some)? interest\\b"),"paid loan interest"),new B.d(A.v("\\b(?:owed|owe|paid) the irs\\b"),u),new B.d(A.v("^\\W*(?:i |we )?(?:paid|put down|pay)(?: the| a| my| our)? (?:security |rent |rental )?deposit\\b(?! for| on)"),t)],x.w)})
w($,"eMV","dDM",()=>A.v("\\b(?:(?:they|he|she|it|store|shop) )?(?:not|never|hasn't|haven't|has not|have not|still (?:haven't|hasn't)|didn't|did not|won't|refused to)(?: (?:been|be|get|got|gotten|yet|a|me|my))* (?:refund(?:ed)?|reimbursed?|returned?|credited|received?|paid me(?: back)?|sold)(?: (?:me|yet))*(?: for)?\\b|\\b(?:refund|reimbursement) (?:pending|is pending|not here yet|still missing)\\b"))
w($,"eMQ","d3N",()=>A.v("\\b(?:returned (?!from\\b|home\\b|to\\b|the (?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))|(?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:to|i)\\b|(?:his|her|their|my) (?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))))|returning |return of |returns? (?:from|at|to)\\b|(?:sent|took|brought|shipped|mailed|gave|sending|taking|bringing) back (?!to\\b)(?![$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))|(?:sent|took|brought|shipped|mailed|sending|taking|bringing) (?!me\\b|him\\b|her\\b|us\\b)(?:[a-z][a-z' -]*?) back\\b(?! (?:home|to (?:work|school|the (?:office|airport|hotel|station)))\\b)|(?:amazon|zara|zalando|ikea|h&m|online) returns?\\b|(?<!^\\W*)returned\\b|return (?:went through|came through|was processed|is through|got processed)\\b|(?:went|gone|goes|going|is|are) back(?= *(?:,|\\d|\\W*$|to the (?:store|shop)))|(?<!\\b(?:deposit|tax|train|flight|bus|plane|ferry|day|open|happy|first|rail) )return(?=,? (?:of |for )?(?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))))"))
w($,"eMC","dDy",()=>A.v("\\b(?:(?:got|get|getting|received|have|had) (?:my |the )?(?:[a-z][a-z' -]*? )?(?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:of it )?(?:back|refunded|returned|reimbursed)|got (?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))|refund(?:ed|s)?|reimburse(?:d|ment)|money back|cash back|(?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:back|refunded|returned|credited|refund)|credited(?: me)?|chargeback|charge back)\\b"))
w($,"eMW","dDN",()=>A.v("\\b(?:exchanged|cancel(?:l?ed|lation|ed)|called off|backed out|pulled out|withdrew from|contract|warranty|broken|defective|damaged|faulty|never (?:arrived|came|showed)|didn't (?:arrive|come|fit|work)|overcharged|double charged|charged twice|wrong|recalled|complained|deposit|down payment|tax|taxes|irs|for the|package|order|parcel|return|insurance)\\b"))
w($,"eMK","dDF",()=>A.v("([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))([a-z\\s,.']*?)[\\s,.]+((?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*(?:(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)[\\s,]+)?(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*)([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))((?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)|myself))*)\\W*$"))
w($,"eME","dDA",()=>A.v("^(.*?)[\\s,]+(?:minus|less|after) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: (?:for|in|of))?(?: (?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps))?[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"))
w($,"eMG","axC",()=>A.v("\\b(?:minus|less|after|kept|keeps?|charged|deducted|withheld|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps))\\b"))
w($,"eMP","dDJ",()=>A.v("([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))[\\s,.]+((?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*)(\\d{1,2}) ?(?:%|percent)((?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)|restocking|cancellation|cancelation|handling|fee))*)\\W*$"))
w($,"eMO","dDI",()=>A.v("\\d (?:of (?:it|that|them|which)|is for|was for)\\b"))
w($,"eMR","dDK",()=>B.c([new B.d(A.v("^\\W*(?:i |we )?gave back (?:the )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:that )?i (?:had )?borrowed(?: from ([a-z]+))?\\W*$"),new A.bTP()),new B.d(A.v("^\\W*(?:my )?([a-z]+) paid back (?:the )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:that )?i (?:had )?(?:lent|loaned|gave)(?: (?:him|her|them))?\\W*$"),new A.bTQ()),new B.d(A.v("^\\W*(?:my |the )?([a-z][a-z' -]*?) overcharged me and (?:sent|gave|paid)(?: me)?(?: back)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)?\\W*$"),new A.bTR()),new B.d(A.v("^\\W*(?:i )?(?:got|received) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:back )?for (?:the |my )?(?:empty |empties|bottles|cans| )+\\W*$"),new A.bU1()),new B.d(A.v("^\\W*(?:i )?(?:got )?money back from the water company[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bUc()),new B.d(A.v("^\\W*(?:i )?babysat[a-z ]*[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bUn()),new B.d(A.v("^\\W*(?:my |the )?insurance (?:paid|pays|covered) for (?:the |my )?([a-z][a-z' -]*?)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bUy()),new B.d(A.v("^\\W*(?:the )?([a-z][a-z' -]*?) paid me back ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bUz()),new B.d(A.v(y.a),new A.bUA()),new B.d(A.v("^\\W*(?:i |we )?got back ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:from|for|at) (?:the |my )?([a-z][a-z' -]*?)\\W*$"),new A.bUB()),new B.d(A.v("^\\W*(?:my |the )?((?:[a-z]+ )?insurance|class action|settlement|lawsuit)(?: thing| case| company)? (?:finally )?(?:came through|came in|(?<!insurance )paid|(?<!insurance )paid out)(?: with)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bUC()),new B.d(A.v("^\\W*(?:i )?(?:got )?(?:the )?money from (?:my )?([a-z]+) for (?:the |my )?([a-z][a-z' -]*?)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bTS()),new B.d(A.v("^\\W*(?:my |the )?(?:expenses?(?: report)?|reimbursement)(?: money)? (?:came|went|got|was|were|has been|is) (?:through|in|back|paid(?: out)?|approved|reimbursed|refunded)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bTT()),new B.d(A.v("^\\W*(?:got )?(?:a )?price (?:adjustment|match|protection)(?: (?:from|at) ([a-z' ]+?))?[\\s,]+(?:i )?(?:got )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)?(?: from ([a-z' ]+?))?\\W*$"),new A.bTU()),new B.d(A.v("^\\W*(?:i |we )?(?:got|get|received) (?:half|some|part|most|all) (?:of )?(?:my |the |our )?money back (?:from|for|on) (?:the |my )?([a-z][a-z' -]*?)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bTV()),new B.d(A.v("^\\W*(?:i |we )?(?:returned|sent back|took back|brought back) (?:the |my |a )?([a-z][a-z' -]*?)[\\s,]+.*\\b(?:refund|refunded|got back)(?: was| is| of| came to)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bTW()),new B.d(A.v("^\\W*(?:got )?cash ?back (?:from|on|for) (?:the |my )?(?:credit |debit )?(?:card|[a-z]+)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bTX()),new B.d(A.v("^\\W*(?:i )?(?:got|had|earned|received) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:in|of) tips\\W*$"),new A.bTY()),new B.d(A.v("^\\W*(?:i |we )?((?:walked|washed|cleaned|helped|painted|fixed|moved|watched) [a-z' ]+?)[\\s,]+(?:and )?(?:i )?(?:got|earned|made|received)(?: paid)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: for (?:it|that))?\\W*$"),new A.bTZ()),new B.d(A.v("^\\W*(?:somebody|someone|(?:the|a|my|our) (?:guy|girl|man|woman|lady|stranger|student|buyer|neighbou?r)) (?:bought|took) (?:my |our )([a-z][a-z' -]*?)(?: for)?[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bU_()),new B.d(A.v("^\\W*(?:my )?(?:vinted|ebay|depop|poshmark|etsy|facebook|craigslist) sale[\\s,]+(?:of )?(?:the |my )?([a-z][a-z' -]*?)[\\s,]+(?:for )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bU0()),new B.d(A.v("^\\W*(?:i )?(?:got|made) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) for (?:my|the|our) old ([a-z][a-z' -]*?)\\W*$"),new A.bU2()),new B.d(A.v("^\\W*(?:my )?([a-z]+) (?:slipped|handed|tipped) me (?:a )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bU3()),new B.d(A.v("^\\W*(?:i )?found (?:a )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: bill| note)? (?:on|in|under|at) [a-z ]+\\W*$"),new A.bU4()),new B.d(A.v("^\\W*(?:i |we )?(?:gave|paid) (?:my )?([a-z]+) (?:his|her|their|the) (?:money )?back[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$|^\\W*(?:i |we )?gave (?:my )?([a-z]+) (?:his|her|their) money back[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bU5()),new B.d(A.v("^\\W*(?:the )?(?:irs|tax office|taxman|hmrc) (?:sent|gave|paid|owed)(?: me| us)(?: back)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bU6()),new B.d(A.v("^\\W*(?:my |the |a )?([a-z ]*?(?:client|customer|job|gig|shift)) paid(?: me| us)?(?: the invoice| his invoice| her invoice)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bU7()),new B.d(A.v("^\\W*(?:my |the )?invoice (?:was |got )?paid by (?:the |my |a )?([a-z]+) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bU8()),new B.d(A.v("^\\W*(?:the |our |my )?(garage sale|yard sale|flea market|bake sale|lemonade stand) (?:made|brought|got|earned)(?: in)?(?: me| us)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bU9()),new B.d(A.v("^\\W*(?:my )?[a-z]+ (?:bought|took) (?:my |the )([a-z][a-z' -]*?) (?:off|from) (?:of )?(?:me|us)(?: for)?[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bUa()),new B.d(A.v("^\\W*(?:my )?([a-z]+) (?:gave|paid|sent|venmoed) me (?:back )?(?:(?:his|her|their) (?:half|share|part|third) (?:of|for)|for) (?:the |my |our )?([a-z][a-z' -]*?)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bUb()),new B.d(A.v("^\\W*(?:my )?([a-z]+) (?:is|are) (?:giving|sending|paying) (?:me|us) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bUd()),new B.d(A.v("^\\W*(?:i )?(?:got|received) (?:a )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:cash )?(?:gift|present) from (?:my )?([a-z ]+?)\\W*$"),new A.bUe()),new B.d(A.v("^\\W*(?:i )?(?:got|received) (?:some )?(?:money|cash) for my birthday[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bUf()),new B.d(A.v("^\\W*(?:the |my )?(child support|alimony|benefits?|stipend|pension|allowance|disability)(?: check| payment| money)? (?:came|arrived|is here|came in|landed|hit)(?: in| through)?[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bUg()),new B.d(A.v("^\\W*(?:got )?(?:my |the )?deposit (?:for|on) (?:the |my )?([a-z][a-z' -]*?) (?:came )?back[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bUh()),new B.d(A.v("^(?!.*\\b(?:bottles?|cans?|key)\\b).*\\bdeposit (?:came )?back[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: for (?:the )?[a-z]+| [a-z]+)?)?\\W*$"),new A.bUi()),new B.d(A.v("^\\W*(?:the )?([a-z]+) kept [$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))[\\s,]+(?:and |but |so )?(?:i )?got ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) back\\W*$"),new A.bUj()),new B.d(A.v("^\\W*((?:i |we )?sold [a-z][a-z' -]*?(?: for)?) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))[\\s,]+(?:but |and )?(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)))*\\W*$"),new A.bUk()),new B.d(A.v("\\b((?:[a-z]+ )?insurance)(?: company)? (?:paid|pays|covered|gave|sent)(?: out| me| us| back)+ ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: (?:for|on) (?:the |my )?([a-z][a-z' -]*?))?\\W*$"),new A.bUl()),new B.d(A.v("^\\W*(?:the |my )?((?:electric|electricity|gas|water|power|phone|utility|internet)(?: bill| company| provider)?) (?:credited me|credited|(?<=bill )credit|gave me|sent me)(?: back)?(?: of)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)?\\W*$"),new A.bUm()),new B.d(A.v("^\\W*(?:i |we )?(?:sublet|subletting|rented out|renting out)(?: (?:my|the|our|a))? ([a-z][a-z' -]*?)(?: to [a-z]+)?(?: for)?[\\s,]+(?:got |for )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bUo()),new B.d(A.v("^\\W*(?:i |we )?borrowed ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:from|off) (?:my )?([a-z]+)\\W*$"),new A.bUp()),new B.d(A.v("^\\W*(?:my )?([a-z]+) (?:returned|gave back|gave me back|repaid)(?: me)? (?:the |his |her |my )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: (?:that )?i (?:lent|loaned|gave)(?: (?:him|her|them))?)?\\W*$"),new A.bUq()),new B.d(A.v("^\\W*(?:i )?(?:got|received|had|collected) (?:my |some )?tips?[\\s,]+(?:of |for )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bUr()),new B.d(A.v("^\\W*(?:i |we )?((?:babysat|babysitting|dog ?sitting|dog sat|tutoring|tutored|pet ?sitting|house ?sitting|cat ?sitting|mowed|mowing|shoveled|raked|donated (?:plasma|blood))[a-z ]*?)[\\s,]+(?:and )?(?:i )?(?:got|earned|made|received)(?: paid)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: for (?:it|that))?\\W*$"),new A.bUs()),new B.d(A.v("^\\W*(?:i |we )?(?:returned|took back|brought back|dropped off|cashed in)(?: the| my| some| our)? (?:empty |empties|bottles|cans|bottles and cans)+[\\s,]+(?:and )?(?:got |for |back )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)?\\W*$"),new A.bUt()),new B.d(A.v("^\\W*(?:i |we )?(?:got|received) (?:a )?(?:store credit|credit|voucher|gift card)(?: of| for| worth)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:for|from) (?:the |my )?return(?:ing)?(?: (?:of )?(?:the |my )?([a-z][a-z' -]*?))?\\W*$"),new A.bUu()),new B.d(A.v("^\\W*(?:a )?charge ?back[\\s,]+(?:of |for |from )?(.*?)([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bUv()),new B.d(A.v("^\\W*(?:(?:i|we|the|my|our|landlord|landlady|got|get|has|have|finally) )*(?:returned |refunded |gave (?:me|us)(?: back)? |sent (?:me|us)(?: back)? |paid (?:me |us )?back )?(?:(?:the|my|our) )?((?:security |rental |rent |apartment )?deposit|down ?payment)(?: (?:was|is|came|got|has been))* ?(?:returned|refunded|back|paid back|sent back)?[\\s,]+(?:of |for )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back| returned| refunded)?\\W*$"),new A.bUw()),new B.d(A.v("^\\W*(?:i |we )?exchanged (?:the |my |a )?([a-z][a-z' -]*?)[\\s,]+(?:and |but )?(?:i )?(?:had to )?(?:paid|pay|added|cost|costs)(?: me)?(?: another| an extra)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: more| extra| on top)?\\W*$"),new A.bUx())],B.a5("F<+(cV,i(dZ))>")))
w($,"eMX","dDO",()=>A.v("\\b(?:i|i've|we|we've|it|its|it's|that|they|them|he|she|the|a|an|my|our|some|something|stuff|things|one|two|three|of|to|at|from|for|in|on|and|but|so|then|just|finally|already|now|also|was|were|is|are|been|has|have|had|be|got|get|getting|gets|received|gave|give|sent|send|sending|took|taking|brought|bringing|shipped|mailed|went|goes|going|gone|back|returned|returning|returns?|refund|refunded|refunds|reimbursed|reimbursement|money|cash|credited|me|us|again|worth|cost|price|didn't|doesn't|don't|did not|fit|arrive|arrived|come|came|never|work|broken|broke|defective|damaged|faulty|wrong|size|too|big|small|cancel|canceled|cancelled|cancellation|backed|pulled|out|withdrew|called|off|which|exchanged|because|store|shop|online|amount|full|all|everything|paid|well|okay|oh|um|uh|total|return|by)\\b"))
w($,"eMI","dDD",()=>A.v("^\\W*(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*(?:(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)[\\s,]+)?(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))|\\d{1,2} ?(?:%|percent))((?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)|(?<=for )[a-z]+))*)\\W*$"))
w($,"eMH","dDC",()=>A.v("\\d.*\\b(?:returned|returning|sent|took|brought|shipped|gave|sending|taking) (?:(?:half|some|part|most|all|one|two) of )?(?:it|them|that|those|these|half|everything)\\b|\\b(?:reimbursed|refunded|covered|paid) (?:half|a third|a quarter)\\b"))
w($,"eMM","dDG",()=>A.v("^(\\D*(?:\\d \\D*)?)([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))[\\s,]+(?:and |but )?one (?:of them |of those )?(?:is going|went|goes|has gone) back[\\s,]+(?:for |that.s )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"))
w($,"eMT","d3O",()=>A.v("^\\W*(?:(?:oh|and|then|so|um|uh|also|okay|yesterday|today)\\W+)*(?:(?:i|we) )?(?:just |finally |also )?(?:returned|sent back|took back|brought back|(?:amazon|zara|zalando|ikea|target|h&m|online) returns?|[a-z&]+ refunded(?: me)?(?: for)?(?: the| my)?|(?:sent|took|brought|returned|sent back|took back|brought back) (?:the|my|a|two of|one of)|sold (?:the|my|a)|sent|brought)\\W*$"))
w($,"eMN","dDH",()=>A.v("^\\W*(?:(?:oh|and|then|so|um|uh|also)\\W+)*(?:my )?([a-z]+) (?:just |finally )?(?:paid me|gave me|sent me) back\\W*$"))
w($,"eMJ","dDE",()=>A.v("^\\W*(?:(?:oh|and|then|also|so|um|uh|okay|ok|well)\\b\\W*)*"))
w($,"eMF","dDB",()=>A.v(y.a))
w($,"eMU","cUw",()=>A.v("[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))"))
w($,"eMD","dDz",()=>A.v("\\b(?:yesterday|today|(?:on |last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day|last week)\\b"))
w($,"eN4","dDV",()=>C.b.aV(C.c.bX("i you he she it we they me him her us them the a an this that these those my\nyour his our their there here on in at of to for from by with as so or but and\nif when because well oh boy ah um uh hmm hm okay ok yeah yes yep right alright\nsorry wait hold sec second moment let look looking looked see saw seen check\nchecked checking just now actually really exactly precisely precise basically\nprobably maybe perhaps apparently obviously honestly honest anyway though\nstill only even about around roughly approximately almost nearly close closer\nsomewhere something like more think thought guess believe remember remembered\nrecall correctly mean meant know knew sure say says said saying told tell tells\nread reading misread misheard mistake mistaken wrong correct incorrect error\ntypo oops whoops figure number price prices amount sum total bill receipt slip\napp bank card statement account screen display website site online email\nconfirmation invoice check tag label sign register till cashier waiter\nwaitress driver clerk guy lady man woman wife husband friend mom mum dad\nbrother sister boyfriend girlfriend partner is was were are be been being am\nhas had have having do did does done came come comes coming ended up end\nfinally final eventually out turned turns turn went go going got get gets paid\npay cost costs costing charged charge charges charging asked wanted wants took\ntakes shows showed showing shown stands stood listed written wrote put typed\nentered should could would must might may will can not no isn't wasn't don't\ndidn't than all everything altogether overall whole full what where how which\nwho then before earlier too also very quite bit little lot\n's 're 've 'd it's that's i'm i've i'd they're should've must've could've\nwould've there's let's what's paypal reality fact truth memory head\nrounded dollars rang ring rung ringing giving given handed billed billing\nlooks look like booking confirmation reservation menu cheaper cheap expensive\npricier higher lower dearer raised upped increased reduced dropped went going\napps phone computer website page order receipts bills machine terminal reader\ncharge fee tax included including inclusive everybody someone somebody staff\nserver barista bartender boss owner seller shop store place lady guys folks\nreckons reckon figured figure calculated counted recounted added adding math\nmaths swear bet promise pretty certain positive believed forgot forget\nremembering noticed notice realized realised heard hear read quoted quote\nestimate estimated agreed settled negotiated haggled bargained new real true\nproper official officially supposedly allegedly weird funny strange crazy wow\ndamn shoot geez gosh god man dude anyways basically literally simply after\nwhile since until yet ever never once now today's whatever anyway alas sadly\nunfortunately luckily thankfully mine ours pen note clue idea double printed brought off remembers prices these days sticker found paying down stopped being such thing things dollar bucks pounds euros quid\n",B.b("\\s+",!0,!1)),new A.bVW()).iw(0))
w($,"eN0","dDR",()=>A.v("\\b(?:instead|of (?:that|it)|(?:and|the) (?:mom|mum|dad|brother|sister|friend|husband|wife) \\D?\\d\\S*|again|later|with (?:a |an )?\\D?\\d\\S*|to me|gave|back|left|minus|plus|more than|less than|each|every|tip|(?<!up |down |looking )at \\D?\\d\\S*|(?<!\\b(?:it|is|was|them) )for \\D?\\d\\S*|(?:not|wasn't|isn't|no) \\D?\\d\\S*|(?:i|we) (?:have|had|got) \\D?\\d\\S*|could(?:n't)? have|would have|was going to|thought (?:it|that)|and \\D?\\d\\S*|or \\D?\\d\\S*)(?!\\w)|\\d ?(?:%|percent|am|pm|minutes?|hours?|days?|people|years?)|\\d:\\d"))
w($,"eN_","dDQ",()=>A.v("^\\W*(?:(?:oh|and|also|then)\\W+)*([a-z][a-z'. -]*?) (?:for )?\\D?\\d\\S*\\W*$"))
w($,"eN6","dDX",()=>A.v("^\\W*((?:(?:oh|and|also|then)\\W+)*)([a-z][a-z'. -]*?)\\W*$"))
w($,"eN3","dDU",()=>A.v("\\b(?:is|was|were|be|been|being|it's|that's|says?|said|shows?|showed|paid|pay|cost|costs|came|comes|come|got|get|took|take|want(?:s|ed)|charged?|billed|turns|turned|ended|gave|told|look(?:s|ed|ing)?|saw|see|check(?:ed|ing)|read|misread|rang|made|make|found|swear|bet it|think|guess|believe|remembers?)\\b"))
w($,"eN2","dDT",()=>A.v("[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?![\\d%])"))
w($,"eN1","dDS",()=>A.v("^\\W*(?!.*\\b(?:clock|weather|temperature|scale|score|thermometer)\\b)[a-z' ]{2,40} (?:says?|said|shows?|showed|reads|stopped at|is for|was for)(?: that)?(?: it(?:'s| is| was))? \\D?\\d+(?:[.,]\\d+)?\\W*$|\\bgave it to me for \\D?\\d+(?:[.,]\\d+)?\\W*$"))
w($,"eN5","dDW",()=>A.v("^\\W*[a-z' ]*\\b(?:is|live|lives|are) (?:at|on) (?:number|floor) \\d+\\W*$|^\\W*(?:i|we)(?: still)?(?: have|'ve got| got) \\D?\\d+\\S* left\\b[^\\d]*$|^\\W*(?:the |my )?next (?:visit|appointment|time|game|show|class) is\\b.*$"))
w($,"eNI","dEy",()=>A.v("\\b(payment|installment|instalment|rate|part|lottery|lotto|numbers?)[\\s,]+(?:number )?\\d{1,2}(?:st|nd|rd|th)? (?:out )?of \\d{1,3}\\b(?=.*\\d)"))
w($,"ePS","dGz",()=>A.v("[\\s,]+(?:(?:they|it|that|which|and|but)\\W+)*(?:(?:was|were|is|are|got)\\W+)?(?:(?:reduced|marked down|on sale|discounted|on offer|down)[\\s,]+)+(?:and )?(?:they |it )?(?:went )?(?:down )?from ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:down )?to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eNt","dEj",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(.*?[a-z]) (?:there|out|one way|to get there|on the way there|outbound) (?:was |for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:(?:the way |on the way |the )?back|home|return(?: (?:flight|trip|ticket|journey|ride))?) (?:was |for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eOd","dF1",()=>A.v("(?<=[a-z] )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?=\\W*$|,| and )"))
w($,"eQG","dHl",()=>A.v("\\b(?:two|2|three|3) for (?:one|1|two|2)\\b(?: (?:deal|offer))?(?=.*\\d)"))
w($,"eNF","dEv",()=>A.v("^\\W*(?:(?:i have|i got|we have|just|okay)\\W+)*(?:two|three|four|five|six|[2-6]) (?:things|items|expenses|entries|bookings)\\b[\\s,:]+(?=[a-z])"))
w($,"eOA","dFm",()=>A.v("[\\s,]+(?:including|incl\\.?|inclusive of|which includes|that includes)(?: (?:a|the))? (?:(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:of |for )?(?:a )?)(?:deposit|tax|vat|shipping|delivery|postage|service)(?: (?:fee|charge|costs?))?\\b"))
w($,"eP9","dFT",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:more than (.+? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?:,)? i (?:didn't|did not|haven't) sp(?:end|ent)|i (?:didn't|did not|haven't) sp(?:end|ent) more than (.+? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))(?: today)?\\W*$"))
w($,"eQ3","dGK",()=>A.v("^(.*[a-z].*?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))[\\s,]+(?:and )?(?:at )?([a-z][a-z'\u2019& -]*?) (?:was |is |cost )?(?:exactly |just )?(?:the same|the same amount|just as much|as much|(half) (?:of that|as much|that))\\W*$"))
w($,"eQ2","dGJ",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:at )?([a-z][a-z'\u2019& -]*?) (?:was |is |cost )?(?:exactly |just )?(?:the same|the same amount|just as much|(half) (?:of that|as much|that))\\W*$"))
w($,"eNn","dEd",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so)\\W+)*(?:(?:that|it|this) )?(?:belongs?|goes|should go|put (?:that|it)) (?:to|in|into|under|with) (?:the )?([a-z][a-z' ]*?)[\\s,]+(?:(?:and|so|but)\\W+)*(?:please )?(?:create|make|add|set up) (?:that|it|one|this)(?: (?:please|for me))?\\W*$"))
w($,"eOo","dFb",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|sorry|actually)\\W+)*(?:i|we)(?:'ve| have| had)? (?:already )?(?:had|have|got|entered|added|booked|logged|noted|recorded|put in|said) (?:that|it|this)(?: one)?( already| before| earlier| in there)?\\W*$"))
w($,"eQO","dHt",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|also)\\W+)*(?:there (?:was|were)|(?:that|it) (?:also )?(?:included|had|has|includes)) (?:also )?(?:(?:some|a|an|the) )?(?:([a-z][a-z' -]*?) (?:for|worth|at) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:of |worth of |for )?([a-z][a-z' -]*?))(?: (?:in|on) (?:there|it|that))(?: too| as well| also)?\\W*$"))
w($,"eQv","dHb",()=>A.v("^\\W*(?:please )?(?:subtract|deduct|take)(?: (?:off|away))? (?:that|it)(?: (?:off|away))?(?: (?:from|off)(?: of)? (?:it|that|the first(?: one)?|the other(?: one)?))?(?: again| please)?\\W*$"))
w($,"eNT","dEI",()=>A.v("^\\W*(?:(?:and|but|oh)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|which) (?:was|were|is) (?:(?:a|the|my) )?(?:deposit|refund)\\b.*$"))
w($,"eNJ","dEz",()=>A.v("^\\W*(?:\\d\\W+){2,}\\d\\W*$"))
w($,"eOP","d3V",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:please|can you|i want|i need|let's)\\W+)*(?:create|make|add|set up|new) (?:me )?(?:(?:two|three|four|2|3|4) )?(?:new )?categories(?: (?:called|named|for))?[\\s,:]+([a-z][a-z' ,&-]*?)\\W*$"))
w($,"ePP","dGw",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?(?:(?:one|transfer|money|amount)? ?(?:to|into|for) )?(?:the |my )?([a-z][a-z ]*?)(?: (?:one|transfer|deposit|amount))? was (?:actually |only )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eQR","dHw",()=>A.v("[\\s,]*\\b(?:was|were|originally|used to be) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|it's|is|are)\\W+)*now (?:only )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"ePT","dGA",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|they) (?:was |were |is |got )?)?(?:reduced to|down to|marked down to|on sale for|now(?: only)?|more precisely|more exactly|to be (?:exact|precise)|exactly) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eOW","dFG",()=>A.v("^\\W*(?:(?:it|that|which)\\W+)?(?:doesn't|does not|didn't) exist(?: yet)?[\\s,]+(?:(?:so|and|then|please)\\W+)*(?:make|create|add) (?:it|that|one)\\W*$"))
w($,"eR2","dHI",()=>A.v("^\\W*that(?:'ll| will| would|'d) be \\D?(\\d[\\d.,]*)"))
w($,"eQI","dHn",()=>A.v("^\\W*(?:first(?: at| to)? )?([a-z][a-z' &-]*?)[\\s,]+(?:and )?then (?:(?:at|to) )?([a-z][a-z' &-]*?)[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:then )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"ePo","dG5",()=>A.v("^\\W*(?:the )?(?:one|first)(?: one)? (?:was |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:the )?(?:other|second)(?: one)? (?:was |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:at|for|from) (.+?)\\W*$"))
w($,"eNN","dED",()=>A.v("\\b((?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)),? (?:and )?not (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"eNQ","dEG",()=>A.v("^\\W*(?:(?:okay|so|now|the|my)\\W+)*((?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))['\u2019]?s (?:expenses|spending|purchases|receipts|entries)\\W*$"))
w($,"eOe","dF2",()=>A.v("\\bfrom (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) down to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eQr","dH7",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(.*?[a-z]) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:there|out|one way)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:for )?the way )?(?:back|home|return)\\W*$"))
w($,"eQ0","dGH",()=>A.v("^(.*[a-z].*?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))[\\s,]+(?:and )?(?:the )?same(?: amount)?(?: again)? (?:at|for) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eQ1","dGI",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?same(?: amount)?(?: again)? (?:at|for) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eO0","dEQ",()=>A.v("^\\W*(?:(?:and|so)\\W+)*(?:each(?: one)?(?: of us)?|everyone|everybody|every person) (?:pays|paid|is paying|gets|takes|covers)?\\s*(?:(?:a|one|their|his|her) )?(half|third|quarter)\\W*$"))
w($,"eP6","dFR",()=>A.v("^\\W*(?:(?:and|but|so)\\W+)*(?:i|we) (?:didn't|did not|haven't|have not) (?:spend|spent|buy|bought|have|had|pay|paid)(?: (?:for|on))? (?:any ?thing )?(?:more|else)(?: (?:today|yesterday|than that))?\\W*$"))
w($,"eOE","dFq",()=>A.v("^\\W*(?:(?:oh|and|but|no|nope|wait|actually|sorry|well|yeah)\\W+)*(?:i did|i paid(?: (?:for )?(?:it|that|this))?(?: myself)?|it was me|that was me|i got (?:it|that|this)(?: one)?|(?:just )?(?:kidding|joking)|i'm (?:just )?(?:kidding|joking)|(?!(?:i|we) )(?:he|she|they|[a-z]+) (?:didn't|did not)(?: pay)?(?: (?:for )?(?:it|that))?)(?: (?:actually|after all|though|myself))*\\W*$"))
w($,"eO6","dEW",()=>A.v("^\\W*(?:(?:and|so|okay|no|but)\\W+)*(?:(?:that's|that is|it's|is) (?:fine|okay|ok|good|alright|all right)(?: (?:like that|that way|as is))?|keep (?:it|the rest|the change)|(?:the )?rest is (?:the )?tip|no change)\\W*$"))
w($,"eQ6","dGN",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the (?:pump|till|register|terminal|display|screen|meter|app|bill|cashier) (?:says|said|shows|showed) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|(?:it's |it was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:it says(?: here| on the receipt)?|says here|is what it says(?: here)?|according to the receipt|to be (?:exact|precise)|exactly|on the dot))\\W*$"))
w($,"ePG","dGn",()=>A.v("^\\W*(?:(?:that was|that is|it was|and|so)\\W+)*(?:per|a|each) (?:night|day|week)[\\s,]+(?:(?:and|we|i|it|was|were|stayed|there|for|had)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights?|days?|weeks?)\\W*$"))
w($,"eR3","dHJ",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:with|including|incl\\.?) (?:the )?([a-z]+)(?: it was| it's| that's)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|(?:i |we )?(?:paid |gave )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|including|incl\\.?) (?:the )?([a-z]+))\\W*$"))
w($,"eR1","dHH",()=>A.v("^\\W*(?:(?:and|but|oh)\\W+)*(?:that|it|those|they|there) (?:was|were) (?:for )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?!times|nights|days|hours|weeks|people|persons|of us|dollars|bucks|pounds|euros|quid|cents)[a-z]+s\\W*$"))
w($,"eNW","dEL",()=>A.v("^\\W*(?:(?:oh|no|wait|actually|and)\\W+)*(?:i )?(?:(?:don't|do not) (?:need|want) (?:that|it|this)(?: (?:one|anymore|after all))?|(?:that|it|this)(?: one)? (?:can|should|has to|needs to) (?:go|be (?:deleted|removed)))\\W*$"))
w($,"eOH","dFt",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:knock|shave|cut|drop) (?:off (?:another )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) off)(?: (?:of )?(?:that|it))?\\W*$"))
w($,"eQD","dHi",()=>A.v("(?<![\\d.,$\xa3\u20ac])(\\d{1,3}) (\\1\\.\\d\\d)(?!\\d)"))
w($,"eP2","dFN",()=>A.v("^\\W*([a-z][a-z'&. -]*?(?:, [a-z][a-z'&. -]*?)*,? and [a-z][a-z'&. -]*?),? ([$\xa3\u20ac]?\\d[\\d.]*(?:(?:, | |,? and )[$\xa3\u20ac]?\\d[\\d.]*)+)\\W*$"))
w($,"eNZ","dEO",()=>A.v("^\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) each for ([a-z]+)(?:'s)? and ([a-z]+?)(?:'s|s)? (?:gifts?|presents?)\\W*$"))
w($,"eNg","dE6",()=>A.v("\\b(?:an?|one) ([a-z]+(?: [a-z]+)?) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) and (?:another )?(?:one|another) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eNG","dEw",()=>A.v("^\\W*(?:two|2) ([a-z]+(?: [a-z]+)?)[\\s,]+(?:for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eOq","dFd",()=>A.v("\\bhalf (?:of )?(?:my|our) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?= [a-z]+ and\\b)"))
w($,"eQi","dGZ",()=>A.v(",? (?:\\d+|two|three|four|five|six|seven|eight|nine|ten|\\w+ty) something,? (?:(?:like|say|maybe|make it|call it|i think|probably) )+(\\D?\\d[\\d.]*)"))
w($,"eQd","dGU",()=>A.v("^(\\W*(?:(?:and|then|so|yesterday|today|i|we)\\W+)*)(?:(?:did|do|went|gone|was|were) )?(?:(?:my|the|our|some|a bit of|a little) )?(?:shopping|shop) (?:at|in) (?=[a-z])"))
w($,"eO2","dES",()=>A.v("^\\W*(?:(?:we|i|let\\x27s|and|oh)\\W+)*(?:(?:split (?:it|that|this|the bill)|go|went|did|do|going) (?:fifty[ -]fifty|50[ -]50|in half)|(?:go|went|going) halves)(?: on (?:it|that|this))?\\W*$"))
w($,"eOR","dFB",()=>A.v("\\b\\d{1,4}[ -]?(?:watt|volt|amp|mah|gb|tb|megabyte|gigabyte)s? (?=[a-z][^\\d]*\\d)"))
w($,"eR_","dHF",()=>A.v("^(\\W*(?:for )?)(?:an?|one|two|three|four|\\d{1,2}) (?:day|week|month|year)(?:s|\\x27s|s\\x27)?(?: worth)? of (?=[a-z][^\\d]*\\d)"))
w($,"eNk","dEa",()=>A.v("^\\W*(?:at|around) (?:\\d{1,2}|nine|ten|eleven|twelve|noon)(?: (?:am|pm|a\\.m\\.|p\\.m\\.|o\\x27clock))?[\\s,]+(?=(?:i|we) [^\\d]*\\d)"))
w($,"ePQ","dGx",()=>A.v("^\\W*pump (?:number )?\\d{1,2}[\\s,]+(?=\\D?\\d)"))
w($,"ePf","dFY",()=>A.v("\\b((?:gate|studio|platform|route|terminal|aisle|exit) )\\d{1,3} (?!(?:and|also|then|oh|for|bucks|dollars|on|at)\\b)(?=[a-z][^\\d]*\\d)"))
w($,"eOL","dFx",()=>A.v("^(\\W*(?:bus|line|tram|train|subway) )(?:number )?\\d{1,3}, (?=\\D?\\d+\\.\\d\\d\\W*$)"))
w($,"eNw","dEm",()=>A.v("(?<=\\b(?:split|divide|share)(?: (?:it|that|this|them|the bill))?(?: up)? )(?:by|into|in|among|amongst) (?=(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: ways| people| parts| of us)?\\W*$)"))
w($,"eQj","dH_",()=>A.v("^\\W*(?:and |we )?(?:split|divided?) (?=(?:by|between|among|into) )"))
w($,"ePi","dG0",()=>A.v("\\b((?:split|divided?|shared?)(?: (?:it|that|this))? (?:up )?(?:between|among|amongst|by)) (?:the |all )(?=(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us)"))
w($,"eQV","dHA",()=>A.v("^\\W*(?:(?:it was|that was|a|and|oh)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)[ -]?way split\\W*$"))
w($,"eOY","dFI",()=>A.v("^(\\W*[a-z][a-z ]*?) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:(?:but|and) )?my (?:share|part|half) (?:was|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eOV","dFF",()=>A.v("^\\W*(?:(?:oh|and|but|so|well)\\W+)*(?=.*\\b(?:only|just|mine|my|me|each|i|everyone|everybody)\\b)(?:(?:only|just|i|everyone|everybody|pays|paid|pay|my share is|my share was|my part is|owe)\\W+)*(an?|one|two|three) (half|halves|thirds?|quarters?|fourths?|fifths?)(?: of (?:that|it|this))?(?: (?:is|was))?(?: (?:mine|for me|on me|my share|each))?\\W*$"))
w($,"eQz","dHf",()=>A.v("^\\W*(?:(?:oh|and|but|so|well)\\W+)*(?!(?:i|we|only|just|my|everyone|everybody|and|then|also|that|it)\\b)[a-z]+ (?:pays?|paid|covers?|covered|takes?|took|owes(?: me)?|chips in|is paying) (an?|one|two|three) (half|halves|thirds?|quarters?|fourths?|fifths?)(?: of (?:that|it|this))?\\W*$"))
w($,"eR6","dHM",()=>A.v("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|at|and got|but got) (?:a )?(\\d{1,2} ?(?:percent|%)) (?:off|discount)\\b"))
w($,"ePO","dGv",()=>A.v("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:plus|with) (?:the )?tip[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eON","dFy",()=>A.v("^\\W*([a-z][a-z ]*?) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?make (?:that|it|this) a (?:new )?category\\W*$"))
w($,"eNO","dEE",()=>A.v("^\\W*and (yesterday|today|(?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day) (?:the )?same(?: again)?\\W*$"))
w($,"eOC","dFo",()=>A.v("\\b(invoice|bill|rent|fine|ticket|loan) (?:is |was )?(?:paid|came in at|came to|came out at|ran to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"ePD","dGk",()=>A.v("\\b(?:pay|paid|paying|put) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:off|towards?|onto|down on) (?:the |my |our )?(credit card|loan|mortgage|debt|car loan|student loan)\\b"))
w($,"ePK","dGr",()=>A.v("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:per person|per head|a head|each|apiece)[\\s,]+(?:and )?(?:we were|there were|we are|we're|for) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?(?=\\W*$)"))
w($,"eQb","dGS",()=>A.v("^\\W*my (?:share|part|half) of (?:the |our )?([a-z][a-z ]*?) (?:was|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eO9","dEY",()=>A.v("^\\W*(?:(?:it was|that was|on|no)\\W+)*the first of (?:the|this) month\\W*$"))
w($,"ePd","dFX",()=>A.v("^\\W*(?:(?:please|hey|oh|and|can you|could you)\\W+)*(?:note to self|(?:make|take) a note(?: of| that| for)?|(?:take )?note(?: down| that)?|remember|reminder|for the record)[\\s,:]+(?=\\D?\\d)"))
w($,"eOz","dFl",()=>A.v("^\\W*(?:(?:oh|and|but)\\W+)*(in (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|an?|one) (?:days?|weeks?))\\W*$"))
w($,"eQy","dHe",()=>A.v("^\\W*(?:(?:and|oh|so)\\W+)*(the \\d{1,2}(?:st|nd|rd|th))[\\s,]+(?!(?:of|was|is|every|each|one|entry|thing|and|to|birthday|time)\\b)(?=[a-z])"))
w($,"eQZ","dHE",()=>A.v("\\b(?:(?:last|this past|the past|over the) weekend)(?:'s)?\\b"))
w($,"eQY","dHD",()=>A.v("\\b(?:this |the )?week(?:'s|s|ly) shopping\\b"))
w($,"eNu","dEk",()=>A.v("\\bbottle (?:deposit )?(?:returns?|refund)\\b"))
w($,"eOI","dFu",()=>A.v("\\b(?:every month|monthly|each month) on the last day(?: of (?:the|every|each) month)?\\b|\\bon the last day of (?:every|each) month\\b"))
w($,"eOQ","dFA",()=>{var v="no it was {1}",u="minus {1}",t="delete that",s="plus {1} tip",r="put that in a new category {1}",q="{2} of that was {1}"
return B.c([new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|they) )?(?:(?:was|were|got) )?(?:marked down|knocked down|discounted|down) to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it (?:was|is|should be) |make (?:it|that) )?(?:double(?: (?:it|that|the (?:price|amount)))?|twice (?:as much|that|the (?:price|amount)))\\W*$"),"times two"),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned|took|sent|brought) (?:it|them|that)(?: back)?[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back\\W*$"),u),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned (?:it|them|that)|(?:took|sent|brought) (?:it|them|that) back)(?: (?:again|already))?\\W*$"),t),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|rather than) (?:the )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:let's )?say |call it |make it )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:to round (?:it )?(?:up|off)|to be safe|to be on the safe side|to keep it simple)\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|this|they) )?(?:(?:was|got|is|has been|is getting) )?cancell?ed(?: (?:it|that|on us))?\\W*$"),t),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|we) )?(?:got upgraded|upgraded|had to pay|added [a-z]+|extended it) (?:for )?(?:another )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:more|extra|on top)\\W*$"),s),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it |the price |that )?(?:went|goes|has gone|is|was) (?:up|down) to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: now)?\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:got |paid |it was |was |only )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:in the end|after all|this (?:time|month|week|year))\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*it's ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) this (?:time|month|week|year)\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was |that's |that is )?without (?:the |my )?[a-z]+[\\s,]+(?:it was |it's |that's )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.v("^\\W*(?:into |in |under )?(?!(?:and |oh )?(?:that|it|a|the|make|new|create|add|start)\\b)([a-z][a-z ]*?),? (?:that's |it's |as |that is )?(?:a )?new(?: (?:one|category))?\\W*$"),r),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:create|make|add) (?!a\\b|the\\b|that\\b|it\\b|an\\b)([a-z][a-z ]*?) for (?:that|it|this)\\W*$"),r),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:write|jot down|put down) (?!that\\b|it\\b)([a-z][a-z ]*)\\W*$"),"add a note {1}"),new B.d(A.v("^\\W*no,? (?:just|only|rather|simply) ([a-z][a-z ]*)\\W*$"),"no {1}"),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a )?(\\d{1,2}) ?(?:percent|%) tip\\W*$"),"with a {1} percent tip"),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?tipped (?:him |her |them )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),s),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:paid|used|covered) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:of (?:it|that) )?(?:with|from|by|on) (?:a |my |the )?(?:gift card|voucher|coupon|store credit|points)\\W*$"),u),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a |the |my |with )?(?:[a-z]+ )?(?:discount|voucher|coupon|rebate) (?:of |for |was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i (?:only |just )?owe|(?:my|mine) (?:(?:share|part|half) )?(?:is|was|came to)) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|you|and|then|just|only|also|had|have|that|it) )[a-z]+ (?:covers|covered|pays for|paid for) (?:the |his |her |their )?[a-z ]+?[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u),new B.d(A.v("^\\W*((?:both|all|each)(?: of them)?) (?:split )?in half\\W*$"),"split both in half"),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it|this|which) (?:includes|included|contains|has) (?:the |an? |some )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?)\\W*$"),"{1} of that was {2}"),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z][a-z ]*?) (?:was|were|is|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|this)\\W*$"),q),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z][a-z ]*?) alone (?:was|were|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),q),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a (?:bit|little|touch) |slightly )(?:less|more|cheaper|higher|lower)[\\s,]+(?:it was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights|days|of them|people|times|weeks|months)[\\s,]+so ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:minus|less) (?:the|my|a) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:deposit|discount|voucher|coupon|credit|refund|cashback)\\W*$"),u),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:we were|there were) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?[\\s,]+(?:and|so) (?:we )?(?:split|shared) (?:it|that|the bill)\\W*$"),"split that between {1}"),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|you|just|only|and|then|also|that) )[a-z]+ (?:paid|gave me|chipped in|put in) (?:his|her|their) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u)],x.w)})
w($,"eOF","dFr",()=>A.v("^\\W*(?:(?:oh|and|but|well|so)\\W+)*(?:(?:(?:that's|that is|that was|it's|it was|which is|just|only|already)\\W+)*my (?:share|part|portion|half)|(?:(?:i|we) )?(?:paid|used|covered) (?:it|that|all of it|it all|everything) (?:all )?(?:with|from|on) (?:a |my |the )?(?:gift card|voucher|store credit|points)|no split(?:ting)?(?:[\\s,]+(?:it's |it was )?(?:all|just|only) (?:me|mine))?|(?:he|she|they|[a-z]+)(?:'ll| will|'s going to| is going to|'re going to) (?:pay me back|give (?:it|that) back(?: to me)?|venmo me|settle up)(?: (?:later|soon|tomorrow|next week))?|(?:a bit |much |way |even )?(?:less|more|cheaper) than (?:last|the last|usual|normal|expected|i thought)(?: (?:month|week|time|year|one))?)\\W*$"))
w($,"eOD","dFp",()=>A.v("^\\W*(?:(?:and|but|oh|so)\\W+)*(?:the |my |our )?([a-z]+) (?:is|starts|begins) on the \\d{1,2}(?:st|nd|rd|th)\\W*$"))
w($,"eP7","d3W",()=>B.c([A.v("^\\W*(?:look[\\s,]+)?(?:\\d|two|three|four|five|six) (?:pigeons|squirrels|geese|seagulls|crows|cows|sheep|bikes|trucks|cyclists|police cars|minutes|miles|floors|stairs|steps)\\W*$"),A.v("^\\W*(?:look[\\s,]+)?(?:\\d|two|three|four|five|six) (?:dogs|cats|cars|birds|kids|people|buses|cops|ducks|horses|guys|girls|boys)\\W*$"),A.v("^\\W*(?:row|seat|table|gate|floor|aisle) \\d{1,3}[a-z]? (?:and )?(?:row|seat|table|gate|floor|aisle) \\d{1,3}[a-z]?\\W*$"),A.v("^\\W*(?:the |my |our )?(?:kids|children|boys|girls|twins) (?:are|were) \\d{1,2}(?: and \\d{1,2})?\\W*$"),A.v("^\\W*(?:i'll|we'll|i will|let me) (?:take|have) (?:one|two|three|four|\\d)(?: of (?:them|those|these))?(?: please)?\\W*$"),A.v("\\b(?:(?<!smoke |fire )alarm|timer|limit|temperature|thermostat|(?<!\\ban )oven|volume) (?:is |was |set |goes off )*(?:is|set|at|to) \\d{1,3}\\b[^\\d]*$|\\b(?:alarm|timer|oven) (?:is |was )?set (?:at|for|to) \\d|\\btimer for \\d"),A.v("^\\W*turn (?:it|that|this|the [a-z]+) (?:up|down) to \\d{1,3}\\W*$"),A.v("\\b\\d (?:nil|to nothing|all)\\W*$"),A.v("^\\W*(?:(?:just|please|okay|ok|oh|wait|hang on|hold on|yeah|give (?:me|us)|in|about|for)\\W+)*(?:(?:a|one|two|a few|a couple of|half a|half an|five|ten) (?:more )?(?:seconds?|secs?|minutes?|mins?|moments?|hours?|ticks?))(?: please)?\\W*$"),A.v("^\\W*(?:is|are|was|were|does|do) (?:the |it |that |they )?(?:[a-z]+ )*(?:open|closed|until|till) .*\\d\\W*$"),A.v("\\b\\d{1,3} (?:years?|months?|weeks?|days?) old\\W*$"),A.v("^[^\\d]*\\b(?:has|have|had|with|got) \\d{1,4} (?:rooms|floors|people|kids|children|seats|tables|pages|stars|followers|likes|messages|emails|points|legs|wheels|employees)\\b[^\\d]*$"),A.v("^\\W*(?:it's|it is|they're|that's|they have)? ?(?:two|2) for (?:one|1)(?: [^\\d]*)?$"),A.v("\\bis at (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)? (?:in the (?:morning|evening|afternoon)|at night|tonight|today|tomorrow)\\W*$"),A.v("\\b(?:password|pass ?code|pin|pin code|zip code|post ?code|score|address|extension|room number|phone number) (?:is|was) .*\\d\\W*$"),A.v("^[^\\d]*\\b\\d{1,2}(?:st|nd|rd|th) (?:floor|street|avenue|place|birthday|time|row|class|grade)\\b[^\\d]*$"),A.v("^\\W*(?:(?:and|but|oh|so)\\W+)*(?:the |my |our )?[a-z]+(?: [a-z]+)? (?:is|starts|begins) (?:(?:coming|leaving|starting|opening|closing|arriving|landing|back|over|here|only) )?at (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.v("\\btomorrow (?:at|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.v("^[^\\d]*\\b(?:in|since|from|of) (?:19|20)\\d\\d\\b[^\\d]*$"),A.v("^\\W*(?:(?:testing|test|and|ok|okay|check)\\W+)*(?:one|1)\\W+(?:two|2)\\W*(?:three|3)?\\b[^\\d]*$|^\\W*test(?:ing)?\\W+(?:123|12)\\W*$"),A.v("^\\W*(?:is|was) (?:it|that) \\d+ or \\d+\\W*$"),A.v("^\\W*(?:(?:and|oh|it's|that's|this is|we're on|i'm on|on|the|take|read|watch)\\W+)*(?:(?:bus|train|line|route|flight|tram) (?:number )?\\d{1,4} (?:is|was|goes|leaves|comes|just|has)\\b[^\\d]*|(?:(?:bus|line|route|flight|tram) number|channel|version|chapter|page|episode|season|step|question|lesson|round|act|scene|volume) \\d{1,4}\\b[^\\d]*)$"),A.v("^\\W*(?:(?:and|oh)\\W+)*(?:my|our|his|her) (?:son|daughter|kid|boy|girl|baby|dog|cat|brother|sister|mum|mom|dad|grandma|grandpa|nephew|niece|friend|wife|husband) (?:is|was|turned|turns|will be) \\d{1,3}(?: [^\\d]*)?$"),A.v("^\\W*(?:(?:ok|okay|so|and|then)\\W+)*(?:let's|we|i|we'll|i'll|we should|we can) (?:meet|leave|left|go|start|eat|be there|talk|finish|wake up|got up)(?: up| there| again| today| tomorrow)* (?:at|by|around) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.v("\\b(?:ran|run|running|walked|walk|cycled|biked|swam|hiked|weighs?|weighed|jogged|rowed) (?:about |like |only )?\\d[\\d.,]* ?(?:k|km|kilometers?|kilometres?|miles?|steps|meters?|metres?|laps|lengths|kilos?|kg|pounds|stone|minutes|hours?)\\b[^\\d]*$"),A.v("^\\W*(?:please )?(?:press|dial|call|push) (?:the )?\\d+\\b[^\\d]*$"),A.v("^\\W*(?:[a-z]+ )?(?:can|could|may) (?:i|we) (?:please )?(?:have|borrow|get)\\b.*$"),A.v("^\\W*(?:(?:it is|it's|at|about|around|oh|ok|okay|so|it was)\\W+)*(?:five|ten|quarter|a quarter|twenty|twenty five|half|\\d{1,2})(?: minutes)? (?:past|to|till|after) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.v("\\b(?:leaves|leave|arrives|arrive|departs|opens|closes|starts|ends|boards|comes|gets here|get here|get there) (?:at|in|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?(?: minutes| mins| hours?)?\\W*$"),A.v("^\\W*(?:(?:i|we|he|she|they|you)(?:'ll|'m| will| am|'re| are) )?(?:be )?(?:(?:right )?(?:there|back|home|done|ready|with you|over)) (?:in|at|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?(?: minutes| mins| hours?)?\\W*$"),A.v("^\\W*(?:a )?table for (?:\\d{1,2}|one|two|three|four|five|six|seven|eight)(?: people)?(?:,? please)?\\W*$"),A.v("^\\W*(?:(?:ok|okay|so|alright|bye|yeah)\\W+)*(?:see|meet|catch|call|text|pick) (?:you|me|you up|me up)(?: (?:on|again))? .*(?:at|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.v("^\\W*(?:(?:and|oh)\\W+)*(?:he|she|they|[a-z]+)(?:'s| is|'re| are|'ll be| turns| turned) \\d{1,2}(?: (?:now|today|already|soon|years old|this year|next year|next month))+\\W*$"),A.v("^\\W*(?:(?:it's|its|my number is)\\W+)*\\+?\\d{3,4}[ -]\\d{3,4}(?:[ -]\\d{2,4})*\\W*$"),A.v("^\\W*(?:(?:on|at|it's|go to|we're|i'm|from|the)\\W+)*(?:floor|level|platform|gate|terminal|seat|row|aisle|room|exit|track|door|order number|number|lane|bay) \\d{1,4}[a-z]?\\W*$"),A.v("^\\W*(?:can|could|would|will) you (?:please )?(?:grab|get|bring|pass|hand|give|buy) (?:me |us |him |her )?(?:one|two|three|four|five|a couple|some|\\d)(?: more)? of (?:those|these|them)\\b.*$")],B.a5("F<cV>")))
w($,"eNB","dEr",()=>B.c([A.v("^\\W*(?:but |and )?no [a-z]+ (?:this time|today|though|included)\\W*$"),A.v("^\\W*(?:and\\W+)?(?:(?:runs|goes)\\W+)?(?:until|till) (?:(?:i|we) (?:cancel|stop|quit|end|say)(?: (?:it|that|so|otherwise))?|further notice|whenever)\\W*$"),A.v("^\\W*(?:(?:ok|okay|yes|yeah|yep|alright|right|so|now|please|and|then)\\W+)*(?:book|save|log|submit|enter|store|record) (?:it|that|this|them|those|all of (?:it|them)|everything)(?: (?:please|now|all|down|like that))*\\W*$"),A.v("\\b(?:phone|doorbell|bell|alarm|baby|dog)(?:'s| is) (?:ringing|crying|barking|going off)\\b(?!.*\\d)"),A.v("^\\W*(?:(?:and|but|oh|well)\\W+)*(?:it's|it is|today is|today's) (?:only|already|just|still) (?:mon|tues|wednes|thurs|fri|satur|sun)day\\W*$"),A.v("^\\W*(?:(?:the|about|that|and|it was|roughly|exactly)\\W+)*same as (?:last (?:week|month|time|year)|yesterday|always|usual|ever|every (?:week|month|time))\\W*$"),A.v("^\\W*(?:(?:it was|somewhere|something)\\W+)*between (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) and (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),A.v("^\\W*(?:(?:i'm|i am|but)\\W+)*not (?:quite |really |entirely )?sure (?:if|whether|about)? ?(?:it was |it's )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) or (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),A.v("^\\W*(?:that|it|this)(?: was|\\x27s) (?:right |just |shortly )?(?:before|after) (?:the |my )?[a-z]+\\W*$"),A.v("^\\W*(?:(?:no|oh|and|but)\\W+)*(?:that|it|this)(?: was|\\x27s| is) (?:already )?(?:with|including|incl) (?:the |my )?[a-z]+(?: already| included)?\\W*$")],B.a5("F<cV>")))
w($,"eOB","dFn",()=>A.v("^\\W*(?:(?:no|oh|and|but)\\W+)*(?:that|it|this)(?: was|'s| is) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|including) (?:the |my )?[a-z]+\\W*$"))
w($,"ePs","dG9",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:only|just|rather|actually|make it|make that) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"ePN","dGu",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus|add|another|and another)(?: another)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: more)?\\W*$"))
w($,"eQX","dHC",()=>A.v("^\\W*(?:(?:oh|and|but|so)\\W+)*(?:we're|we were|we are|there were) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?\\W*$"))
w($,"ePF","dGm",()=>A.v("\\b(?:each|per|a head|apiece)\\b"))
w($,"eOj","dF6",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i |we )?(?:told (?:him|her|them) to )?keep the change[\\s,]+|(?:i |we )?gave (?:him|her|them|the driver|the waiter|the waitress) )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eP5","dFQ",()=>A.v("^\\W*(?:(?:oh|and|but|please|actually)\\W+)*(?:no|without(?: a| any)?|forget|never ?mind|remove|take out|delete|drop|clear) (?:the |a |any )?category\\W*$|^\\W*uncategori[sz]ed\\W*$"))
w($,"eNc","dE2",()=>A.v("^\\W*(?:and )?([a-z][a-z ]*? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:is |goes )?(?:also|too) )?(?:(?:in|into|under|to) )?(?:the )?([a-z]+)(?: too| as well| also)?\\W*$"))
w($,"eOS","dFC",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:merge|combine|join|add up|put together) (?:the )?([a-z]+) (?:and|with) (?:the )?([a-z]+)(?: together| into one)?\\W*$"))
w($,"eQE","dHj",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:double (?:the )?([a-z]+)|([a-z]+) (?:times two|twice|was double))\\W*$"))
w($,"ePU","dGB",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:rename|call|relabel) (?:the )?([a-z]+)(?: to| as|) ([a-z][a-z ']*?)(?: instead)?\\W*$"))
w($,"eQP","dHu",()=>A.v("^\\W*(?:was|is|did|were) (?:the |my )?([a-z]+) (?:really |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eR8","dHO",()=>A.v("\\b(?:one|a|an extra|1) (?:zero|nought|oh)s? too (?:many|much)\\b|\\b(?:drop|remove|delete|minus) (?:a|one|the last) zero\\b|\\bextra zero\\b"))
w($,"eR7","dHN",()=>A.v("\\b(?:one|a|1) (?:zero|nought)s? (?:too few|short|missing)\\b|\\b(?:add|missing|forgot|missed) (?:a|one|another) zero\\b|\\ba zero is missing\\b"))
w($,"eR0","dHG",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:went|did (?:it|that)|bought (?:it|that)|was there) twice(?:[\\s,]+(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) each(?: time)?)?\\W*$"))
w($,"eR4","dHK",()=>A.v("^\\W*(?:(?:and|so|but|oh)\\W+)*with (?:the |my |our |all )?[a-z][a-z ]*?[\\s,]+(?:it was |it's |that's )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eQe","dGV",()=>A.v("^\\W*(?:(?:and|oh)\\W+)*so ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for (?:both|all|the two|the three|everyone|us)|in total|altogether|total)\\b[a-z ]*\\W*$"))
w($,"eQo","dH4",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:at|for|it was|that is|that's) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:each|apiece|per (?:night|day|person|piece)|a (?:night|day|piece))\\W*$"))
w($,"eOv","dFh",()=>A.v("\\b(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z]+\\W*$"))
w($,"eQf","dGW",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:that's|that is|that was|makes|only|just) )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for me|(?:is|was) mine|for my part)\\W*$"))
w($,"eOh","d3S",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned|took back|sent back|brought back) (?:the |my )([a-z]+)(?: (?:again|already|though))?\\W*$"))
w($,"eOc","dF0",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|is|were) for (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: people| of us)?\\W*$"))
w($,"eNM","dEC",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|were) (?:the day before|a day earlier)\\W*$"))
w($,"eP0","dFL",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is) (?:wrong|not right|incorrect|a mistake)[\\s,]+(?:it (?:was|is) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eQq","dH6",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it (?:was|is) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|not|rather than) (?:the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eQQ","dHv",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:wasn't|was not|isn't|is not|wasnt) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:(?:but|it was|it's|it is|that was)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eQB","dHg",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:tipped|left a tip of|gave a tip of) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|at|on) (?:the )?([a-z]+)\\W*$"))
w($,"eQU","dHz",()=>A.v("^\\W*(?:(?:oh|no|wait|it's|its|it is|that's|they're|the|sorry)\\W+)*(?:other|wrong) way (?:a)?round\\W*$"))
w($,"eNU","dEJ",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i|we) (?:didn't|did not|never|didnt) (?:take|have|buy|get|go to|took|had|bought|got|went to|pay for|paid for) (?:an? |the |any )?([a-z]+)\\W*$"))
w($,"eNR","dEH",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:delete|remove|cancel) (?:the )?([a-z]+)(?: and| then)? ([a-z][a-z ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eQW","dHB",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"))
w($,"eN9","dE_",()=>A.v("^\\W*(?:(?:and|so|put)\\W+)*(?:both|all|everything|all of (?:them|it)|they both|they all)(?: (?:go|goes|belong|belongs))? in(?:to)? (?:there|it|that(?: one)?)\\W*$"))
w($,"eOZ","dFJ",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was |is )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|not|rather than) (?:the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eP_","dFK",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) plus ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:for )?(?:the )?tip)?\\W*$"))
w($,"eQs","dH8",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is) (?:for )?(?:the )?([a-z]+)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:was|is) )?(?:for )?(?:the )?([a-z]+)\\W*$"))
w($,"eOX","dFH",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|we) )?(?:mixed up|confused|swapped|switched|swap|switch) (?:the )?([a-z]+) (?:and|with) (?:the )?([a-z]+)\\W*$"))
w($,"eNd","dE3",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:please )?(?:change|set|correct|update|put) (?:the )?(?:amount|price|sum|total) to|(?:i )?(?:exchanged|swapped|traded) (?:it|them|that|those) for|(?:(?:it|that) )?(?:could|might|may) (?:be|have been)|i think(?: it was| it's)?|was it \\d\\S*[\\s,?]+(?:yeah|yes|no|yep)|did i say \\d\\S*[\\s,?]+(?:it was|i meant|it's)|(?:(?:i have |i've )?no idea|(?:i'm )?not (?:so |really |quite )?sure)[a-z' ]*[, ]+(?:let's )?(?:say|make it|call it)) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: ones?| pair)?(?:[\\s,]+(?:(?:i'm )?not sure|actually))?\\W*$"))
w($,"eQn","dH3",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it)(?:'s| is) (?:a|my) (?:(?:monthly|running) )?subscription\\W*$"))
w($,"ePu","dGb",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i mean(?:t)? |it was )?(?:the )?((?:gas|electric|electricity|water|power|phone|internet|heating) bill)\\W*$"))
w($,"ePX","d3Z",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:there and back|return(?: ticket)?|round trip|both ways)[\\s,]+(?:it was |so |was |for |is )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"ePV","dGC",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|they)\\b)(?:my )?[a-z]+ (?:has )?(?:already )?(?:paid|gave|sent) me ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eQg","dGX",()=>A.v("^\\W*(?:(?:and|but|that was|i had that|i did that)\\W+)*(two|three|four|five|six|[2-6]) times (?:this|last|a) (?:week|month)\\W*$"))
w($,"ePL","dGs",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was|that was|those were|they were) (\\d|two|three|four|five|six) [a-z]+ (?:at|for) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: each)?\\W*$"))
w($,"ePR","dGy",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:please )?(?:put|book|add) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:in|into|under|to|on) (?:the )?([a-z]+)\\W*$"))
w($,"eQw","dHc",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:please )?(?:take|leave|kick) (?:the |my )?([a-z]+) out(?: again| of (?:it|that|there))?\\W*$"))
w($,"eP4","dFP",()=>A.v("^\\W*(?:no|nope|wait|rather)\\W+([a-z]+)\\W*$"))
w($,"ePq","dG7",()=>A.v("^\\W*(?:(?:and|but|oh)\\W+)*(?:that's|that is|that was|it's|it was)? ?(?:just |only )?one way[\\s,]+(?:so |and )?(?:times (?:two|2)|twice|both ways|double)\\W*$"))
w($,"ePn","dG4",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:one|another|another one) for (?:my )?[a-z]+[\\s,]+(?:for )?(?:the )?same(?: price| amount| again)?(?: too)?\\W*$"))
w($,"ePY","dGE",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?(?:ride|trip|way|journey|return) (?:back|home) (?:was|cost|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eO5","dEV",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was delivered|delivery|shipping|(?:they|it) (?:charged|cost))[\\s,]+(?:for )?(?:me )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) extra\\W*$|^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:extra |more )?for (?:the )?(?:delivery|shipping|postage)\\W*$"))
w($,"ePE","dGl",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?first (?:payment|installment|instalment|part)(?: of (?:\\d|two|three|four|five|six|ten|twelve))?[\\s,]+(?:is |was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eN7","dDY",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )(?:only )?pay ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:a|per|every|each) month\\W*$"))
w($,"eNf","dE5",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eOG","dFs",()=>A.v("\\b(?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))\\b.*\\bgave me\\b|\\bfrom (?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))\\b"))
w($,"eNH","dEx",()=>A.v("^\\W*(?:(?:and|no|it was|that was)\\W+)*(?:\\d|two|three|four|five|six) ([a-z]+)(?: actually| in fact)?\\W*$"))
w($,"eNj","dE9",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:make (?:it|that|them) (?:one|just one)|as one)\\W*$"))
w($,"eOk","dF7",()=>A.v("^\\W*(?:(?:and|but|oh)\\W+)*(?:i'll|i will|we'll|i should|i might) get (?:that|it|this|some of (?:it|that)) back\\b[^\\d]*$"))
w($,"eQ7","dGO",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:scrap|cancel|delete|scratch) (?:that|it) ([a-z][a-z ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eOu","d3T",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it) (?:also )?(?:includes?|included|has|had) (?:the |a |an |some )?([a-z][a-z ]*?),? (?:which|that|and that) (?:was|is|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eQA","d4_",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:those|these|they) (?:were|are) (?:all |both )?(?:from )?(yesterday|(?:(?:on|last) )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"eNo","dEe",()=>A.v("^\\W*(?:(?:and|so|it was|that was)\\W+)*(?:(?:all|both|everything) (?:from|at) (?!(?:the|my|our) (?:card|account))[a-z][a-z ]*|(?:\\d|two|three|four|five|six) (?:bottles|cans|tickets|people|adults|liters|litres|gallons|packs|slices|bags|boxes)|(?:at|for) \\D?\\d\\S*(?: \\w+)? (?:a|per) (?:liter|litre|gallon|kilo|pound)|\\d+ (?:liters|litres|gallons)|(?:it is |it.s )?due (?:on )?the (?:first|last|fifteenth|\\d+\\w\\w))\\W*$"))
w($,"eNl","dEb",()=>A.v("^\\W*(?:(?:oh|no|nope|wait|sorry)\\W*)+$|^\\W*(?:(?:oh|no|wait)\\W+)*(?:undo(?: that| it)?|go back|change (?:it|that) back|leave it|as it was)\\W*$"))
w($,"eOJ","dFv",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:take|knock) (?:off )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: off)? for (?:the |my )?(?:empties|empty |bottles?|cans?|deposit|coupon|voucher|discount)\\b.*$"))
w($,"eO7","d3R",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the |my )?(?:insurance|insurer|company|employer|boss|work|office) (?:(?:will|already|always) )?(?:pays?|paid|covers|covered|reimburse[sd]) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: of (?:it|that))?\\W*$"))
w($,"eP8","dFS",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:not (?:the |my )?([a-z]+) after all|(?:i|we) (?:didn't|did not) (?:keep|take|buy|get) (?:the |my )?([a-z]+)(?: after all| in the end)?|no ([a-z]+) (?:actually|after all))\\W*$"))
w($,"eNs","dEi",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:both|all|they|it)(?: of them)? (?:together|altogether|combined)(?: (?:was|were|is|came to|cost|are))? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eQN","dHs",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|were|is) (?:free|on the house|for free|complimentary|included)\\W*$"))
w($,"eQx","dHd",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?water (?:was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eQM","dHr",()=>A.v("^(?:electric|gas|heating|power|energy)"))
w($,"eNe","dE4",()=>A.v("^(.*\\b(uber|lyft|taxi|cab|train|bus|flight|ferry)\\b[^\\d]*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)),? and (?:the )?(?:way |ride |trip )?back(?: home)?(?: was| for)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eOa","dEZ",()=>A.v("^\\W*(?:i )?(?:gave|sent) (?:my )?([a-z]+ )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:his|her|their) birthday\\W*$"))
w($,"ePe","d3X",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|they|we) )?(?:(?:got|had|gave me|gave us|there was) )?(?:a )?(?:\\d+ ?(?:percent|%) (?:off|discount)|discount)[\\s,]+(?:so |now |it was |that makes |makes |paid )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eQS","dHx",()=>A.v("^\\W*[a-z][a-z ]*? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:oh )?(?:no|wait|sorry)[\\s,]+(?:(?:wait|hang on|hold on|sorry|no)[\\s,]+)*(?:that|it) was (?:the|a) ([a-z]+(?: [a-z]+)? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eNp","dEf",()=>A.v("\\b((?:electric(?:ity)?|heating|power|energy)(?: bill)? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:and |plus )?(?:the )?)water (?=(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"ePa","dFU",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:(?:was|were|is) (?:free|on the house|for free|complimentary|included|gone|out)|gone|away)\\W*$|^\\W*no ([a-z]+)\\W*$"))
w($,"eO4","dEU",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:except|besides|apart from) (?:the |for )?([a-z]+)[\\s,]+(?:it (?:was|is) all|everything (?:was|is)|all (?:was|were)|they (?:were|are) all) (.+?)\\W*$"))
w($,"eO8","dEX",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?first (?:one )?and (?:the )?last(?: one)? ((?:was|were) .+?)\\W*$"))
w($,"eQT","dHy",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) was (?:actually|really|in fact) (?:an? )?(?!(?:on|in|at|with|for|from|by|only|just|yesterday|today|last|free|cash|paypal|card)\\b)([a-z][a-z ]*?)\\W*$"))
w($,"ePc","dFW",()=>A.v("^\\W*(?:(?:oh|and|no)\\W+)*(?:the |make the )(?:note|text|description)(?: should)? (?:say|says|be|read|is) (.+?)\\W*$"))
w($,"eOw","dFi",()=>A.v("^\\W*((?:(?:to|from) )?[a-z][a-z' -]*?),? (?:i mean|i meant|that is)\\W*$"))
w($,"eQ4","dGL",()=>A.v("^\\W*(?:and )?(?:the )?(?:same (?:(?:(?:on|for) )?(?:the )?way )?(?:back|home)|on the way (?:back|home))(?: again| too)?\\W*$"))
w($,"eNV","dEK",()=>A.v("^\\W*(?:(?:oh|no|wait|actually)\\W+)+(?:don't|do not)(?: do (?:that|it))?\\W*$"))
w($,"ePI","dGp",()=>A.v("^\\W*(?:(?:and|like|about)\\W+)*(\\d{1,2}) ?(?:percent|%)\\W*$"))
w($,"ePl","d3Y",()=>A.v("^\\W*(?:(?:oh|and|but)\\W+)*(?:they|it|those|that)(?: were| was| is| are|\\x27s|\\x27re) (?:in|on|at) (?:the |a |my )?(?:sale|discount|offer|special)\\W*$"))
w($,"eOO","dFz",()=>A.v("^\\W*(?:(?:so|and|ok|okay)\\W+)*(?:that makes|that's|that is|makes|which makes) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:in total|altogether|together|total))?\\W*$"))
w($,"eNb","dE1",()=>A.v("^\\W*(?:everything|all) ((?:with|by|in|from) (?:my )?[a-z]+(?: (?:card|account))?)[, ]"))
w($,"eNi","dE8",()=>A.v("^\\W*and [a-z][a-z' ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"ePv","dGc",()=>A.v("\\bthe other half\\W*$|\\bthe rest\\W*$"))
w($,"eOy","dFk",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:in total|altogether|all together|total|the total)(?: (?:was|is|that is))? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eNh","dE7",()=>A.v("^\\W*and (?:also )?(the (?:first|second|third|last|other)(?: one)?)\\W*$"))
w($,"eNS","d3Q",()=>A.v("\\b(?:delete|remove|drop|scratch|cancel|get rid of)\\b"))
w($,"eQt","dH9",()=>A.v("^\\W*(?:(?:no|oh|please|wait|actually|sorry)\\W+)*(?:switch|swap|flip|reverse) (?:them|those|these|the two|both|it)(?: (?:around|round|over))?\\W*$"))
w($,"eNx","dEn",()=>A.v("^\\W*(?:(?:no|oh|please|actually|and|just)\\W+)*(?:call|name|label|rename) (?:it|that|this)(?: to)? (?!off\\b)([a-z][a-z' &-]*?)\\W*$"))
w($,"eNK","dEA",()=>A.v("^\\W*(?:(?:no|oh|and|actually|the)\\W+)*(?:date|day) (?:was|is|should be) (.+?)\\W*$"))
w($,"eNL","dEB",()=>A.v("^\\W*(?:(?:no|oh|and|actually|wait)\\W+)*(?:(?:that|it) was )?(?:the day before|a day earlier|one day earlier)(?: that)?\\W*$"))
w($,"ePM","dGt",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus|with|add) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for )?(?:shipping|postage|delivery|deposit|tax|vat|service|booking fee)\\W*$"))
w($,"ePA","dGh",()=>A.v("^\\W*(?:(?:and|but|oh)\\W+)*(?:i|we) (?:got|bought|took|had|have) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: (?:pairs|of (?:them|those|these)|packs|bottles|tickets|pieces|boxes|bags))? (?:at that price|for that price each|each|at that price each)\\W*$"))
w($,"ePy","dGf",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:paid|it was|that was|was|spent) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"ePp","dG6",()=>A.v("^\\W*(?:(?:no|wait|actually|it's|that's|just|only|not monthly|but)\\W+)*(?:one time|once|one[ -]off|a one[ -]off|one time only)\\W*$"))
w($,"eOg","dF4",()=>A.v("^\\W*(?:(?:and|but)\\W+)*(?:from|starting|as of) (?:next (?:month|year|week)|(?:january|february|march|april|may|june|july|august|september|october|november|december))(?: on)?[\\s,]+(?:(?:it|it's|will|be|is|goes|up|to)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eOi","dF5",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:gave|handed|paid)(?: (?:him|her|them))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:(?:that was|that's|said|told (?:him|her|them)|it was) )?(?:fine(?: like that)?|okay|keep the change|(?:to )?keep the rest|the rest (?:was|is) (?:a |the )?tip)\\W*$"))
w($,"eR5","dHL",()=>A.v("^\\W*(?:(?:at|in|from) )?([^\\d]+?),? (?:i |we )(?:gave|paid with|paid) (?:(?:him|her|them) )?(?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)|five|ten|twenty|fifty|hundred|fiver|tenner)(?: (?:bill|note|dollar bill|euro note|pound note))?[\\s,]+(?:and )?(?:i |we )?(?:got|received) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|in change|change)\\W*$"))
w($,"ePb","dFV",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:gave|paid with|paid) (?:(?:him|her|them) )?(?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)|five|ten|twenty|fifty|hundred|fiver|tenner)(?: (?:bill|note))?[\\s,]+(?:and )?(?:i |we )?(?:got|received) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|in change|change)\\W*$"))
w($,"eQm","dH2",()=>A.v("^\\W*(?:(?:and|we|i)\\W+)*(?:stayed|were there|slept there|booked)(?: there)?(?: for)? (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights|days|weeks)\\W*$"))
w($,"eN8","dDZ",()=>A.v("\\b(?:per|a|each) (?:night|day|week)\\W*$"))
w($,"ePm","dG3",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (tip|deposit|shipping|delivery|service|tax) (?:on top|extra|came on top|was added)\\W*$"))
w($,"eNE","dEu",()=>A.v("^\\W*(?:please |can you )?(?:combine|merge|join|sum up|add(?= .*\\b(?:up|together)\\b)|add up|lump) (?:(all|the|those|these)(?: (two|three|four))|(?:them|those|these)(?: all)?|both|all of (?:them|those|these)|it all|everything)(?: together| up)?\\W*$"))
w($,"eNP","dEF",()=>A.v("\\b(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\b|\\bago\\b"))
w($,"eQh","dGY",()=>A.v("^\\W*(?:(?:the|my|an?) )?([a-z][a-z' -]*?) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) sold\\W*$"))
w($,"ePt","dGa",()=>A.v("^\\W*(?:or|maybe|but|hm+)\\W*$"))
w($,"eNa","dE0",()=>A.v("^\\W*(?:(?:okay|so|now|these|this|the|all|my)\\W+)*(?:(?:expenses|spending|purchases|entries|stuff|things|everything|receipts|is|are)\\W+)*(?:for|from|of) ((?:last )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eOU","dFE",()=>A.v("^\\W*(?:please )?(?:create|make|add|set up|new|two new|(?:create|make|add) (?:two|three) new)\\W*$|\\b(?:and|categories)\\W*$|,\\s*$"))
w($,"eQp","dH5",()=>A.v("[a-z].*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eQL","dHq",()=>A.v("^\\W*(?:back|each|apiece|percent|%|less than|a head|per (?:head|person)|normally|of (?:it|that)|[a-z]+\\W*$)"))
w($,"ePw","dGd",()=>A.v("^(\\W*(?:(?:oh|and|so)\\W+)*(?!(?:i|we|you) )(?:my )?[a-z]+ (?:paid|gave|sent)) back (?:the |my )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eOl","dF8",()=>A.v("^\\W*(?:i |we )?(?:returned|took back|sent back|brought back) (?:the |my |an? )?(?!(?:it|them|that|those)\\b)([a-z][a-z ]*?)[\\s,]+(?:and )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back\\W*$"))
w($,"eQk","dH0",()=>A.v("^\\W*(?:(?:i|we|please)\\W+)?(?:split (?:the|a|that) |half (?:of )?(?:the|that|a) )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ((?!.*\\bways\\b)[a-z][a-z ]*?)(?: (?:with|between) [a-z ]+| in half)?\\W*$"))
w($,"eNz","dEp",()=>A.v("\\bcash back(?=\\W+(?:of |was |for )?\\D?\\d)"))
w($,"eNY","dEN",()=>A.v("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:my )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|both)(?: other)? (?:friends|people|guys|others|buddies|roommates|flatmates|colleagues|coworkers|persons|of (?:them|us|my friends)) (?:are |is |will |each |all |have )*(?:giv(?:e|ing)|gave|paid|pay|paying|sent|send|sending|ow(?:e|ing))(?: me)?(?: back)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))((?: (?:back|each|apiece|a head|per person))*)\\W*$"))
w($,"eO_","dEP",()=>A.v("^(.*?[a-z].*?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:my )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|both|some|the|two|three|four|five|six|seven|eight)(?: other)? )?(?:friends|people|guys|others|buddies|roommates|flatmates|colleagues|coworkers|persons|of (?:them|us|my friends)) (?:are |is |will |each |all |have )*(?:giv(?:e|ing)|gave|paid|pay|paying|sent|send|sending|ow(?:e|ing)) me(?: back)?\\W*$"))
w($,"eP1","dFM",()=>A.v("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?([a-z]+(?:, [a-z]+)*,? and [a-z]+) (?:each|both) (?:gave|give|paid|pay|sent|owe|are giving)(?: me)?(?: back)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eQ9","dGQ",()=>A.v("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|i|we|then)\\W+)*(?:sent|returned|took|brought|gave) (?:back )?(?:((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:worth )?of (?:it|that))?(?: back)?|(?:one thing|something|one item|one of them|an item|part of it)(?: back)? (?:for|worth) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?)\\W*$"))
w($,"eOp","dFc",()=>A.v("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?!(?:i|we) )(?:my )?[a-z]+ (?:is |will )?(?:pays?|gives?|paid|gave|paying|giving) me (?:back )?half(?: back)?(?: of (?:it|that))?\\W*$"))
w($,"eNC","dEs",()=>A.v("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?!(?:i|we|everyone|everybody|person) )(?:my )?[a-z]+ (?:chips in|chipped in|threw in|is chipping in|contributed|contributes|puts in|put in|throws in) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eO3","dET",()=>A.v("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:everyone|everybody|each of us|we each|each person|we all) (?:put in|paid|pays|chipped in|threw in|puts in) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: each)?\\W*$"))
w($,"eND","dEt",()=>A.v("^\\W*(?:(?:and|no|please|actually|you can|just)\\W+)*(?:toss|chuck|ditch|throw|kick|scrap|lose|bin)(?: out| away)? (?:the )?([a-z][a-z ]*?)(?: out| away)?(?: please)?\\W*$"))
w($,"eQ8","dGP",()=>A.v("^\\W*(?:(?:okay|ok|no|let's|let me|please|wait|i want to|can we|sorry)\\W+)*(?:start|begin|do it)(?: (?:all|it all))?(?: (?:over|again))? (?:from (?:scratch|the (?:beginning|start|top))|over(?: again)?)\\W*$"))
w($,"ePZ","dGF",()=>A.v("^(\\W*(?:(?:oh|and|but|no|nope|wait|sorry|so|actually|only|just|rather|make|made|it|it's|its|that|that's|was|is|were|i|meant|mean|think|paid|got|to|change|should|be|more|like|about)\\W+)*\\D?)(\\d{3,4})(?= (?:this|in the end|after all|now|instead|not)\\b|\\W*$)"))
w($,"eQH","dHm",()=>A.v("^\\W*(?:i )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ((?:my )?(?:mom|mum|dad|mother|father|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|aunt|auntie|uncle|sister|brother|godmother|godfather)),? and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ((?:my )?(?:mom|mum|dad|mother|father|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|aunt|auntie|uncle|sister|brother|godmother|godfather))\\W*$"))
w($,"eQK","dHp",()=>A.v("^\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ([a-z]+(?: (?!and )[a-z]+)?),? and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from (?!it\\b|that\\b|the\\b|my\\b)([a-z]+(?: [a-z]+)?)\\W*$"))
w($,"eP3","dFO",()=>A.v("^(.*[a-z]\\W+(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ((?:and )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) nights at (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eOM","d3U",()=>A.v("\\b(?:hotel|motel|hostel|airbnb|apartment|cabin|resort|room|camping|campsite|inn|lodge|b&b)\\b"))
w($,"ePW","dGD",()=>A.v("^\\W*(?:an? )?returns? (?:from|at|to) ([a-z][a-z'\u2019& ]*?),? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eQC","dHh",()=>A.v("^\\W*(?:i |we )?(?:returned|(?:took|brought|sent) back) (?:a|an|the|my) [a-z]+(?: [a-z]+)? to ([a-z][a-z'\u2019& ]*?)[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eQ_","dGG",()=>A.v("^\\W*(?:i |we )?rounded (?:the |my )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) ([a-z][a-z ]*?) up to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eNv","dEl",()=>A.v("^\\W*(?:i |we )?(?:returned|took back|sent back|brought back) (?:a|an|my) ([a-z]+(?: [a-z]+)?) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eOf","dF3",()=>A.v("^\\W*(?:(?:and|also|then|oh|so)\\W+)*((?:my )?(?:mom|mum|dad|mother|father|parents|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|grandparents)) gave me ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eOn","dFa",()=>A.v("\\b(tour guide|bellhop|bellboy|porter|valet|(?:taxi |cab |delivery )?driver|delivery guy|housekeeping|housekeeper|concierge)(?:.s)? tip\\b(?= \\D?\\d)"))
w($,"ePB","dGi",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|so)\\W+)*(?:(?:we were|there were|split between) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us)?[\\s,]+(?:(?:so|that's|makes)\\W+)*|my (?:half|third|quarter|share|part|bit)(?: (?:is|was|came to|comes to))? )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:each|apiece|per person))?\\W*$"))
w($,"ePr","dG8",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|so)\\W+)*i (?:only|just) (?:covered|paid|put in|chipped in|paid for) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:of it|of that))?\\W*$"))
w($,"eNX","dEM",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: for (?:the )?(?:two|both) of us)?[\\s,]+(?:(?:and|but|so)\\W+)*(?:we )?(?:went|going|go) (?:dutch|halves|fifty fifty|50 50|50/50)\\W*$"))
w($,"eQc","dGT",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:we )?(?:shared|split) (?:by|among|amongst) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us)?\\W*$"))
w($,"ePH","dGo",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|with|at|minus|i|got|a|an)\\W+)*(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) (?:off|discount|reduction)\\W*$"))
w($,"ePJ","dGq",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|with|plus|a|an)\\W+)+(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) tip\\W*$"))
w($,"eNy","dEo",()=>A.v("^\\W*(?:i |we )?used (?:a |my |the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:gift card|voucher|coupon) (?:on|for) (?:a |the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:at|for|of) ([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eOt","dFg",()=>A.v("^\\W*(?:i |we )?(?:handed over|handed|paid|gave) (?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|at) (?:the )?([a-z][a-z'\u2019& -]*?)[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|change|in change)\\W*$"))
w($,"ePz","dGg",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:i )?paid with (?:a |an )?(tenner|fiver|twenty|fifty|hundred|(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:note|bill))?\\W*$"))
w($,"eQa","dGR",()=>A.v("^\\W*(?:just |only )?my (?:share|part|portion|bit) (?:of|for) (?:the |our )?([a-z][a-z ]*?)[\\s,]+(?:(?:was|is|came to)\\W+)?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eOm","dF9",()=>A.v("^\\W*(?:(?:and|also|then|i|we)\\W+)*(?:gave|paid with|paid)(?: (?:them|a))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|i|but)\\W+)*got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|change|in change) (?:at|from|in) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eNA","dEq",()=>A.v("^\\W*(?:i |we )?gave (?:the |him |her |them )?(?:cashier|guy|lady|waiter|driver)?\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the )?([a-z][a-z'\u2019& -]*?)[\\s,]+(?:and )?got back ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eQ5","dGM",()=>A.v("^\\W*(?:i |we )?saved (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) on (?:the |a |my )?([a-z][a-z ]*?)[\\s,]+(?:(?:and|so|i|only|just)\\W+)*paid ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eOr","dFe",()=>A.v("^\\W*(?:i |we )?(?:returned|sent back) (?:half|some|part|most) (?:of )?(?:the|my) order[\\s,]+(?:and )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back from ([a-z][a-z'\u2019& ]*?)\\W*$"))
w($,"ePC","dGj",()=>{var v,u,t,s,r,q,p,o,n="half",m=B.c([],x.w)
for(v=["^\\W*(?:(?:and|the|our|my|a|an|then|also|so|i|we|paid|bought)\\W+)*(?<n>[a-z][a-z'\u2019& -]*?)(?: (?:was|were|is|are|for|cost|costs|came to|originally|was originally))? (?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","^\\W*(?:(?:and|i|we|paid|spent|then|also|so)\\W+)*(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:for|on|at) )?(?:(?:the|a|an|my|our) )?(?<n>[a-z][a-z'\u2019& -]*?)"],u=v.length,t=0;t<u;++t)for(s=[D.ebj,D.etc,D.em7,D.ee2,D.e9m,D.ebr,D.eh1,D.eyq,D.em3,D.eoO,D.ezs,D.eo5,D.el4,D.edF,D.enM,D.el9,D.eii,D.e3t,D.ecV,D.epu],r=s.length,q=v[t]+"[\\s,]+(?:(?:and|but|so)\\W+)*",p=0;p<r;++p){o=s[p]
m.push(new B.d(A.v(q+o.a+"\\W*$"),o.b))}m.push(new B.d(A.v("^\\W*(?:the |a |my )?(?<n>[a-z][a-z ]*?) (?:was |is )?(?:originally|normally|usually) (?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:but|and|i|we|now|only|just|got it)\\W+)*(?:paid|for|got it for) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),"part"))
m.push(new B.d(A.v("^\\W*(?:i paid |paid )?half (?:of )?(?:the )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|on) (?:the )?(?<n>[a-z][a-z ]*?)\\W*$"),n))
m.push(new B.d(A.v("^\\W*(?:the )?(?<k>\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us (?:had|shared|got|split) (?:the |a )?(?<n>[a-z][a-z ]*?) (?:for )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?:[\\s,]+(?:and )?(?:we )?split(?: it)?(?: evenly| equally)?)?\\W*$"),"div"))
m.push(new B.d(A.v("^\\W*(?:my )?[a-z]+ paid (?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the |a )?(?<n>[a-z][a-z ]*?)[\\s,]+(?:(?:and|so|but)\\W+)*i owe (?:him|her|them) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),"part"))
m.push(new B.d(A.v("^\\W*(?:i |we )?(?:went|going|go) (?:halves|dutch|fifty fifty|50 50) on (?:a |the |that )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?<n>[a-z][a-z ]*?)\\W*$"),n))
m.push(new B.d(A.v("^\\W*(?:my )?[a-z]+ (?:covered|paid|pays|covers|is paying) half (?:of )?(?:the |a |that )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for (?:the )?)?(?<n>[a-z][a-z ]*?)\\W*$"),n))
m.push(new B.d(A.v("^\\W*(?:my )?[a-z]+ and (?:i|me) (?:split|halved|shared) (?:the )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for (?:the |a )?)?(?<n>[a-z][a-z ]*?)\\W*$"),n))
m.push(new B.d(A.v("^\\W*(?:(?:i|we|the|a|my)\\W+)?(?:got|(?:coupon|voucher|discount|app|code) (?:took|saved me|knocked)) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) off (?:of )?(?:the |my |a |our )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?<n>[a-z][a-z ]*?)\\W*$"),"minus"))
m.push(new B.d(A.v("^\\W*(?:i |we )?(?:gave|handed over|paid)(?: with)? (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:a |the )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?<n>[a-z][a-z ]*?)\\W*$"),"note"))
return m})
w($,"eQl","dH1",()=>A.v("^\\W*(?:(?:i|we)\\W+)?split (?:a|the|that|our) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"))
w($,"eOb","dF_",()=>A.v("^\\W*(?:i |we )?(?:shared|split) (?:a|an|the) ([a-z][a-z ]*?)(?: with [a-z]+)? (?:for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:so|and|that is|that's)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for me|each|for my part)\\W*$"))
w($,"eOs","dFf",()=>A.v("^\\W*(?:(?:my )?[a-z]+ and (?:i|me) |we |i )?(?:halved|split|shared) the ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the |a |an )?([a-z][a-z ]*?)\\W*$"))
w($,"ePx","dGe",()=>A.v("^\\W*(?:the |a |our )?([a-z][a-z ]*?) (?:(?:was|is|came to|cost) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:i|my part was|i only) (?:paid |covered |only paid )?(?:a |one )?(half|third|quarter|fifth)(?: of (?:it|that))?\\W*$"))
w($,"ePj","dG1",()=>A.v("^\\W*(?:(?:i )?got )?(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) off (?:a |an |the |my )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?)\\W*$"))
w($,"ePk","dG2",()=>A.v("^\\W*(?:(?:i )?got )?(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) off (?:a |an |the |my )?([a-z][a-z ]*?)[\\s,]+(?=.*(?:was|normally|originally|usually|before|full price))(?:(?:was|normally|originally|usually)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:normally|originally|usually|before|full price))?\\W*$"))
w($,"ePg","dFZ",()=>A.v("^\\W*(?:i |we )?(?:paid|spent) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|on) (?:the )?([a-z][a-z ]*?)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:it|that|which) (?:was |is )?for (?:my )?[a-z]+(?:,? (?:who|they|he|she)(?:'ll| will)? .*pay.* back)\\W*$"))
w($,"eOx","dFj",()=>A.v("(?<=\\bfound .*) (?:in|inside) (?:my|the|an?) (?:old )?(?:jeans|pants|trousers|pocket|coat(?: pocket)?|jacket(?: pocket)?|bag|purse)\\b"))
w($,"eQJ","dHo",()=>A.v("(\\b[a-z]+ (?:with|by|in|on) (?:paypal|card|cash|credit|debit)) ((?:and )?(?:the )?[a-z]+ (?:(?:with|by|in|on) )?(?:paypal|card|cash|credit|debit)\\W*$)"))
w($,"eQu","dHa",()=>A.v("\\b(?:take ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) out (?:of|from) |(?:take|took|taking) out ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:from|of) )(?=(?:my |the |our )?(?:savings?|cash|account|checking|paypal|pot|piggy)\\b)"))
w($,"eNr","dEh",()=>A.v("(?<!pair of )\\bboots (?:(?:for (?:my |the )(?:kids?|son|daughter|boys?|girls?) |was |for )?)(?:(?:was|were|for|reduced from) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for |on )?(?:the |my |new )*boots\\b"))
w($,"eOK","dFw",()=>A.v("(?<=\\d\\S*)[\\s,]+(?:that's|that is|which is|so) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:less|more|cheaper) than (?:usual|normal|normally|before|last (?:time|week|month|year))\\b"))
w($,"eO1","dER",()=>A.v("^\\W*(?:i )?((?:babysat|dog sat|house sat|tutored|mowed|cleaned|helped|walked)\\b[a-z ]*?)[\\s,]+(?:and )?(?:got|earned|made|they gave me|they paid me) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: for (?:it|that))?\\W*$"))
w($,"eQF","dHk",()=>A.v("^(\\W*[a-z]+ (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)) ((?:and )?[a-z]+ (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*)$"))
w($,"eOT","dFD",()=>A.v("\\b(?:i |we )?(?:met|meeting|meet|saw|collected) (?:up with |with )?(?:my )?[a-z]+(?: and [a-z]+)? at \\d{1,2}(?::\\d\\d)?(?: ?[ap]\\.?m\\.?)?[\\s,]+(?:and )?(?=[a-z].*\\d)"))
w($,"eNm","dEc",()=>A.v("^\\W*(?:(?:and|also|then|oh)\\W+)*(won|found|earned|received|inherited) (?=\\D?\\d)"))
w($,"eNq","dEg",()=>A.v("\\bblack friday(?: (?:deal|sale|offer))?,?"))
w($,"ePh","dG_",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|those|which) (?:is|was|were|are) ([a-z]+)['\u2019]?s\\W*$"))
w($,"eRj","dHY",()=>A.v("^\\W*(?:(?:and|so|hi|hello|excuse me|sorry)\\W+)*(?:(?:do|did|would|have|are) you|can i|could i|shall i|should i|do we|anything else)\\b(?!.*\\b(?:add|put|book|delete|remove|change|make|split|undo|move|create|note|write|jot|enter|log|record|track)\\b)[^\\d]*$"))
w($,"eSQ","d48",()=>A.v("^\\W*(?:(?:and|but|so|oh)\\W+)*(?:(?:then|after that|afterwards|after|later(?: on)?|next)\\W+(?:(?:i|we)(?:'d|'ve| have| had)?(?: also)? )|(?:i|we)(?: also| then) |(?:i|we) (?=.*\\b(?:too|as well)\\W*$))(?:(?:went|was|were|popped|stopped|headed|drove)(?: over| off| in| out)? (?:to|at|in|by|into)|bought|got|needed|had(?: to pay for)?|paid(?: for)?|ordered|picked up) (?:(?:the|a|an|some|my|our) )?([a-z][a-z'\u2019& -]*?)(?: too| as well)?\\W*$"))
w($,"eRU","dIv",()=>A.v("^\\W*(?:(?:and|oh|also|then)\\W+)*(?:something|(?:one|another)(?: more)?(?: one| thing)?)(?: else)? (?:from|on|for) (yesterday|today|(?:last |on )?[a-z]+day|the day before yesterday)\\W*$"))
w($,"eSa","d43",()=>A.v("^\\W*(?:(?:and|it|it's|that's|is|goes|out|comes|that|every time)\\W+)*((?:every|each|a|per) (?:month|week|year|quarter)|monthly|weekly|yearly|annually|quarterly)\\W*$"))
w($,"eS0","d42",()=>A.v("\\d(?!\\d*(?:st|nd|rd|th)\\b)"))
w($,"eRD","cUx",()=>A.v("^\\W*(?:no|nope|sorry|wait|i mean)\\W+(.+)$"))
w($,"eSW","dJo",()=>A.v("^\\W*(?:no|nope|sorry|wait|undo|keep)\\b"))
w($,"eRA","dId",()=>A.v("^\\W*(?:(?:okay|ok|so|yeah|and)\\W+)*(?:that's|that was|that is) (?:it|all|everything)\\W*$"))
w($,"eSe","dIO",()=>A.v("^\\W*(?:(?:oh|ah|no|wait|actually|and|yes|sorry)\\W+)*(?:one|something) (?:more|else)(?: thing)?\\W*$"))
w($,"eSF","dJb",()=>A.v("^\\W*(?:and )?(the (?:last|first) (?:two|three|2|3)(?: ones)?|all of (?:them|those|these)|all three|all four|(?:all|everything)(?: of (?:them|it))? (?:except|but|apart from|besides)(?: for)? (?:(?:the|my) )?[a-z][^\\d]*?)\\W*$"))
w($,"eSY","dJq",()=>A.v("\\b(?:was|were|is|are|delete|remove|gone|in|with|by|cash|cancel|yesterday|today)\\b"))
w($,"eRK","d41",()=>A.v("^\\W*(?:please )?(?:delete|remove|cancel|gone|away|out|get rid of|can go|should go|scrap|drop)(?: (?:them|those|it|that))?(?: please)?\\W*$"))
w($,"eRa","dHQ",()=>A.v("^\\W*(?:was|were|are|is|in|with|from|by|on|cash|card|paypal|yesterday|today|half)\\b"))
w($,"eSq","dIY",()=>A.v("^\\W*(?:(?:that was|that is|it was) )?(?:per|a|each) (?:person|head)\\W*$"))
w($,"eRR","dIs",()=>A.v("^\\W*(?:(?:and|there|we|it|was|were|are|for|the)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people| persons| friends)?\\W*$"))
w($,"eRB","dIe",()=>A.v("^\\W*for (?:the )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?\\W*$"))
w($,"eS1","dIC",()=>A.v("^\\W*(?:(?:please|can you|i want to|let's|i)\\W+)*(move|moved|transfer|transferred|shift|shifted)(?: ([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:dollars?|bucks|quid|pounds?|euros?))?)?\\W*$"))
w($,"eSD","dJ9",()=>A.v("^\\W*((?:(?:no|sorry|wait|actually|not|i mean)\\W+)*)(?:(from|to|into|onto) (?:(?:the|my|our) )?([a-z][a-z ]*?)|([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eRW","dIx",()=>A.v("^\\W*(?:(?:and|but|oh|then|so|also|still|there was)\\W+)*(?:(?:(?:i|we)(?:'d|'ve)? )?(?:(?:still|also|even|just) )?(?:had|have|used|redeemed|got|with|there was|they gave (?:me|us)|gave (?:me|us)) (?:still )?(?:(?:a|an|my|some|the) )?(?:[a-z]+ )?(?:voucher|coupon|discount|cash ?back|points|refund)(?: (?:left|for (?:it|that)))?|(?:(?:i|we)(?:'d|'ve)? )?(?:used|redeemed|paid part with) (?:(?:a|an|my) )?gift card|(?:(?:i|we)(?: also)? )?(?:gave|took|brought|sent) (?:something|one thing|one|some of it) back|(?:(?:i|we)(?: also)? )?(?:returned|took back|gave back|sent back|brought back) (?:something|one thing|one|some of it)|(?:one |the |a |an |my )?[a-z][a-z' -]*? (?:is|are|was|were|went|goes|has to go|will go|have to go)(?: going| sent)? back|(?:(?:i'm|i am|we're|i'll|i|we) )?(?:returning|returned|return|sent back|sending back|took back|taking back) (?:one|the|a|an|my|some) [a-z][a-z' -]*?|(?:(?:i|we) )?(?:took|sent|brought|gave) (?:one|the|a|an|my) [a-z][a-z' -]*? back|(?!(?:i|we|they|it|that) )(?:my )?[a-z]+ (?:gave|gives|is giving|owes|sent|is paying|paid) (?:me|us)(?: back)?|(?:a |the )?(?:discount|deduction)|(?:minus|less) (?:the |a )?(?:deposit|voucher|coupon|discount))(?:\\W+(?:(?:for|of|was|it was|about|worth|minus)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?|\\W+(?:of|for|was))?\\W*$"))
w($,"eSg","d44",()=>A.v("^\\W*(?:the )?((?:second to last|second last|last|first|second|third|top|bottom)(?: one)?|one before last)\\W*$"))
w($,"eSR","dJk",()=>A.v("^\\W*(?:(?:no|but|oh)\\W+)*(?:the )?(last|first|second|third) (?:amount|price|sum|number) (?:is|was) (?:too (?:high|low|much|little)|wrong|off|not right)\\W*$"))
w($,"eRn","dI1",()=>A.v("^\\W*(?:please )?(increase|raise|reduce|lower|decrease)(?: (?:the )?([a-z][a-z'\u2019& -]*?))? by ([$\xa3\u20ac]?\\d[\\d.,]*)( cents?| pence)?(?: ?(?:dollars?|pounds?|euros?))?\\W*$"))
w($,"eRP","dIq",()=>A.v("^\\W*half ([a-z][a-z ]*?),? (?:and )?half ([a-z][a-z ]*?)\\W*$"))
w($,"eSw","dJ3",()=>A.v("^\\W*(?:(?:please|add|create|a|the|make|set up)\\W+)*(?:new )?(?:(?:recurring|fixed|regular|monthly) (?:payment|cost|expense|one|entry|booking)|standing order|direct debit)\\W*$"))
w($,"eRy","dIb",()=>A.v("\\d.* (?:each|per person|per head|a head|a person|each person|apiece)\\W*$"))
w($,"eT0","dJt",()=>A.v("^\\W*(?:please )?(?:(?:delete|remove|clear) (?:everything|all|all of (?:it|them))|(?:everything|all) (?:gone|away))\\W*$"))
w($,"eRl","dI_",()=>A.v("^\\W*(?:(?:just|but|only|except|apart from|keep|not)\\W+)+(?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eS3","dIE",()=>A.v("^\\W*(?!(?:and|then|also) )[a-z][a-z' ]*? [$\xa3\u20ac]?\\d[\\d.,]*\\W*$"))
w($,"eRr","dI5",()=>A.v("^\\W*(.+?) ((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eT2","dJv",()=>A.v("^\\W*(?:what|how much|where|when|let me|i think it|i don't)\\b[^\\d]*$"))
w($,"eRJ","dIl",()=>A.v("\\b(?:presents?|gifts?|flowers|bouquet)\\b"))
w($,"eRz","dIc",()=>A.v("^(.*[a-z].*\\d.*?)[\\s,]+of (?:that|which|it) ([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$"))
w($,"eRY","dIz",()=>A.v("^\\W*(?:(?:or|hm+|but|oh|wait)\\W+)*(?:wasn['\u2019]?t (?:it|that)|was(?:n['\u2019]?t)? (?:it|that)(?: not)?|(?:maybe|perhaps) (?:it was|that was)?|it (?:might|could|may)(?: also| well| even)* (?:have been|be)|(?:might|could|may)(?: also| well| even)* (?:have been|be)|could it (?:be|have been)) ?(?:more like )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: too| as well| also)?\\W*$"))
w($,"eT6","dJz",()=>A.v("^\\W*(?:(?:yes|yeah|yep|yup|right|correct|exactly)\\W+)+(?:(?:it was|that was|it is)\\W+)?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eT5","dJy",()=>A.v("^\\W*(?:(?:yes|yeah|yep|yup|right|correct|exactly|it was|it did|that's it|that's right)\\W*)+$"))
w($,"eS8","dIJ",()=>A.v("^\\W*(?:(?:no|nope|nah|not|actually|it's fine|it is fine|that's fine|it wasn't|leave it|it was right|was right|it's right|that's right|as it was|all good|never ?mind)\\W*)+$"))
w($,"eRQ","dIr",()=>A.v("^\\W*(?:(?:and|i|we|so)\\W+)*(?:(?:gave|handed)(?: (?:them|him|her|over))?|paid with)(?: (?:a|an))? (?:([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?|(five|ten|twenty|fifty|hundred|fiver|tenner))(?: (?:bill|note))?\\W*$"))
w($,"eRL","dIm",()=>A.v("\\b(?:back|change)\\b|^\\W*[$\xa3\u20ac]?\\d[\\d.,]*\\W*$"))
w($,"eSP","d47",()=>A.v("^\\W*(?:(?:oh|no|actually|ah|wait|nah|just|please)\\W+)*(?:(?:leave|keep|put) (?:it|that|them|everything)(?: all)?(?: back)? (?:together|as one|whole|in one)|don['\u2019]?t split (?:it|that)(?: up)?|no split)\\W*$"))
w($,"eSt","dJ0",()=>A.v("^\\W*(?:(?:no|please|can you)\\W+)*(put|move|book|change) (?:that|it)( (?:in|into|under|to) .+)$"))
w($,"eSf","dIP",()=>A.v("^\\W*(?:(?:and|oh|about|with|regarding|for|no|wait|i mean)\\W+)*(?:the |my )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eRS","dIt",()=>A.v("^\\W*(?:i|we) paid(?: (?:for )?(?:it|that|them|those))? (?=in|with|by|from|cash|yesterday|on)"))
w($,"eSB","dJ7",()=>A.v("^\\W*(?:(?:i|we|i'm|i am|we're|we are|are|were|will|i'll|was|is|and)\\W+)*(?:splitting|split|sharing|share|shared)(?: (?:it|that|them|those|both|this))?(?: (?:with|between) [a-z ]+| in half| equally| half and half)\\W*$"))
w($,"eRE","dIg",()=>A.v("^\\W*(?:everything|all)(?: of (?:it|them))? (?:from|since|starting (?:with|from)) (?:the |my )?([a-z][a-z'\u2019& -]*?)(?: on| onwards?| down)\\W*$"))
w($,"eT1","dJu",()=>A.v("\\bthe one (?:with|for|that was|that cost) (?:the )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"))
w($,"eSh","dIQ",()=>A.v("^\\W*(?:(?:and|but|oh)\\W+)*one of (?:them|those|these) ((?:was|were|is) .+?)\\W*$"))
w($,"eRf","dHV",()=>A.v("^\\W*and (?:(?:that|it) was )?((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eS_","dIB",()=>A.v("^\\W*(?:please )?(?:make|merge|combine|join|turn|put) (?:those|these|the|them|all|both)(?: (two|three|of (?:them|those)))? (?:into |in |as )?(?:one|a single(?: one)?)(?: (?:entry|booking|purchase|thing))?\\W*$"))
w($,"eRH","dIj",()=>A.v("^\\W*(?:(?:i|we|and|so)\\W+)*(?:gave|paid with|handed over)(?: (?:them|him|her))?(?: a)? ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?:,| and| then)+(?: (?:i|we))?(?: (?:got|received))? ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:back|in change|change)(?: (?:at|from|in) (?:the )?([a-z].*?))?\\W*$"))
w($,"eRp","dI3",()=>A.v("^\\W*(?:(?:by|with|in)\\W+)?(?:card or cash|cash or card)\\W*$"))
w($,"eSi","dIR",()=>A.v("^\\W*(?:(?:by|with|in|the)\\W+)?card(?: please)?\\W*$"))
w($,"eR9","dHP",()=>A.v("^\\W*(?:(?:that's|that is|so|which is|it's|or|that was)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:a|per|each) (?:night|day|week|month|person|head|ticket|piece)\\W*$"))
w($,"eSX","dJp",()=>A.v("^\\W*up to ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eSs","dJ_",()=>A.v("(?<=[a-z0-9])[\\s,.!]+(?:please|thanks|thank you|cheers)(?:[\\s,.!]+(?:please|thanks|thank you))*[\\s,.!]*$"))
w($,"eSb","dIL",()=>A.v("^\\W*(?:(?:okay|ok|alright|so|well)[\\s,.]+)+(?=[a-z]{3,}.*\\d)"))
w($,"eS4","dIF",()=>A.v("^\\W*([a-z][a-z'\u2019& -]*?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eSJ","dJf",()=>A.v("^\\W*(?:(?:yes|yeah|yep|okay|ok|just|then|no)\\W+)*(?:(?:i'll|i will|we'll|let me|let's|i'd) )?(?:take|go with|use|put down|let's say|let's take|make it) (?:the )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: then)?\\W*$"))
w($,"eSZ","dJr",()=>A.v("^\\W*(?:(?:and|oh|but|also)\\W+)*(?:(?:some|part) of (?:it|that) (?:was|were)|(?:that|it|this) (?:also )?(?:included|includes|had|contained)|there (?:was|were) (?:also )?(?=.*\\b(?:in|on) (?:there|it|that)\\b)) ?(?:(?:some|a|an|the|also) )*([a-z][a-z'\u2019& -]*?)(?: (?:in|on) (?:there|it|that))?(?: too| as well| also)?\\W*$"))
w($,"eSN","d46",()=>A.v("\\b(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?:(?: times| x) (?=.*\\d)| [a-z]+s at (?=\\D?\\d))"))
w($,"eS7","dII",()=>A.v("^\\W*(?:(?:no|sorry|wait|actually|i mean)\\W+)+(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: times)?\\W*$"))
w($,"eRm","dI0",()=>A.v("^\\W*(?:(?:everything|all)(?: of (?:it|them))? (?:except|but|apart from)|except|apart from)(?: for)? (?:the |my )?([a-z][a-z'\u2019& -]*?),? (?:(?:those|these|they|the others|the rest|everything|all of (?:it|them))(?: is| are| was| were|'re|'s)|is|are|was|were|goes in|goes under|belongs? in) (?:all )?(?:(?:in|under) )?([a-z][a-z ]*?)\\W*$"))
w($,"eRo","dI2",()=>A.v("\\b(?:\\d+|one|two|five|ten|fifteen|twenty) (?:more )?(?:minutes?|mins?|hours?|seconds?|degrees)\\b(?=.*\\b(?:left|until|till|then|more|to go|away|late|early|outside|ago)\\b)|^(?!\\W*(?:that|it)(?:'s| is| was)?\\b)[^\\d]*\\bin (?:\\d+|a|two|three|a few) (?:days?|weeks?|months?)\\b|\\b(?:in|for|another) \\d+ (?:more )?(?:minutes?|mins?|hours?|seconds?)\\b|\\b(?:\\d+|one|two|five|ten|fifteen|twenty) more (?:minutes?|mins?|hours?|seconds?)\\b|\\b(?:in|after|turn|left|right|straight)\\b.*\\b\\d+ (?:meters?|metres?|feet|yards?|blocks?|miles?|kilometers?|km)\\b|^\\W*(?:(?:he|she|it|they|tim|lisa) (?:turns|is turning)|channel) \\d+\\b|\\b(?:is|starts|leaves|opens|closes|ends) at \\d{1,2}\\W*$|\\b(?:first|second|third|fourth|ground) floor\\b|\\b(?:code|pin|password|number) is \\d+\\W*$|\\b(?:won|lost|win|lose|leading|losing|winning|score|it's|drew|playing)\\b.*\\b\\d+ (?:to|nil|all|zero|:|-) ?\\d*\\b|\\b(?:call|dial) (?:\\d{3}|\\d{2} \\d)\\W*$|\\b(?:ring|phone) (?:911|999|112|101|111)\\W*$|\\b\\d+ (?:percent|%) (?:battery|left)\\b"))
w($,"eSC","dJ8",()=>A.v("\\bthe (?:(bigger|larger|higher|more expensive|pricier)|(smaller|lower|cheaper|less expensive))(?: one| amount| entry)?\\b(?! than)"))
w($,"eSo","dIW",()=>A.v("^\\W*(?!(?:i|we|they|that) )(?:(?:and|oh|but)\\W+)*(?:my )?[a-z]+ (?:paid|pays|is paying|covered|covers) (?:for )?(?:all|everything|both|the whole thing|the lot)(?: of (?:it|that|them|those))?\\W*$"))
w($,"eSn","dIV",()=>A.v("^\\W*(?:(?:and|so|another)\\W+)*(?:\\d|1[0-2]|one|two|three|four|five|six) (?!dollars|bucks|pounds|euros|cents|quid)(?:more )?(?:[a-z]+ )?[a-z]+s,? please\\W*$"))
w($,"eRI","dIk",()=>A.v("^\\W*(?:(?:i|we) )?(?:gave|paid(?: with| # with))\\b(?=.*#).*\\d.*\\bback\\b(?!.*[a-z].* #)"))
w($,"eSG","dJc",()=>B.c([A.v("(?:(?<![\\d.,])\\d|\\b(?:one|two|three|four|five|six|seven|eight|nine|eleven|twelve|[a-z]+teen)) # hundred\\b"),A.v("\\d # (?:a|per) head\\W*$"),A.v("^\\W*(?:i |we )?got ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # off (?:the|my|a|our) "),A.v("^\\W*(?:i |we )?gave ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # for (?:the|my|an?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? [a-z]"),A.v("\\d # (?:divided |split )?between (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\W*$"),A.v("\\bgift card on ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # (?:at|for|in) "),A.v("\\bfound .* in # my "),A.v("\\d\\S* # (?:i )?(?:only kept|kept only) the "),A.v("^\\W*(?:i )?paid (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:payments|installments) # of "),A.v("\\bsplit .*\\d.* # (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"),A.v("\\b(?:shared|split) .*\\d.*\\d\\S* # for me\\W*$"),A.v("\\bfound (?:an? )?(?:\\D?\\d\\S*|tenner|fiver|twenty|fifty) # in (?:my|the|an?) "),A.v("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:movie|cinema|concert|theater|theatre) # tickets "),A.v("^\\W*(?:i )?won \\D?\\d\\S* # (?:on|in|at|from) "),A.v("^[^\\d]*[a-z] and [a-z]+ # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? (?:and )?[a-z]+ ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\bice # cream\\b|^\\W*paid # with \\d"),A.v("\\b\\d+ [a-z]+ and \\d+ # [a-z]+ for ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\bnew category # [a-z]+, [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.v("\\bnew category [a-z]+, # [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.v("\\b(?:first|second|third) class # ticket\\b"),A.v("([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:on|for|at) (?:an?|the|my) # [a-z][a-z ]*\\W*$"),A.v("\\b(?:to|from|into) (?:my |the )?savings # account\\b"),A.v("^\\W*(?:an? |the )?escape # room\\b|^\\W*(?:at )?five # guys\\b"),A.v("^\\W*(?:a |the )?new category # [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\bfrom \\D?\\d\\S* (?:down )?to # \\D?\\d\\S*\\W*$"),A.v("\\bless than # (?:usual|normal|before)\\W*$"),A.v("\\bblack # friday\\b"),A.v("\\band (?:one|another|another one) # (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\band # (?:one|another|another one) (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("^\\W*(?:at )?five guys,? # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("^\\W*[a-z][a-z ]* # \\d+(?:\\.\\d+)? (?:thousand|grand|k)\\W*$"),A.v("^\\W*(?:1/2|half an?|an?|\\d) (?:pounds?|kilos?|pints?|gallons?|dozen)(?: of)? [a-z][a-z ]* # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("^\\W*(?:an? |the )?table for (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\b(?:originally|normally|usually|was|were) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? # (?:i |but )?(?:paid|now) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\b(?:reduced|down|marked down) from ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # to ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("[a-z] ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? # (?:and )?i(?: only)? (?:pay|paid|owe) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? of (?:it|that)\\W*$"),A.v("^\\W*size \\d+ # [a-z]"),A.v("\\b(?:piano|guitar|swimming|driving|riding|tennis|music) # lessons?\\b"),A.v("\\bschool # trip\\b|\\b(?:split|cut) in # half\\b|\\bhalf # of (?:it|that)\\b"),A.v("\\b(?:returned|sent|brought|took) .*\\bgot # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? back\\W*$"),A.v("\\blast (?:night|week|weekend)'?s # [a-z]"),A.v("^\\W*\\d{1,3} # [1-9]\\d (?:at |from )?(?!of\\b|for\\b|and\\b|dollars?\\b|bucks\\b|percent\\b|euros?\\b|pounds?\\b|cents?\\b|each\\b|minutes\\b|more\\b)[a-z][a-z ]*\\W*$"),A.v("\\bthe night # before last\\b|\\bthe night before # last\\b"),A.v("\\bthe day # before yesterday\\b|\\bthe day before # yesterday\\b"),A.v("\\b(?:a|\\d+|two|three) (?:days?|weeks?|months?) # ago\\b"),A.v("\\b(?:dog|cat|pet|bird|fish|baby) # (?:food|litter|toys?|treats)\\b"),A.v("^\\W*[a-z][a-z ]* # deposit ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("^\\W*[a-z]+ # [a-z]+ deposit ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\bthe (?:other|second|first) time # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.v("\\bthe day after # tomorrow\\b"),A.v("\\b(?:hours|hrs) # at ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.v("\\bnew category for # (?:it|that|this|them)\\W*$"),A.v("(?:\\d|\\b(?:two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty)) # and a half(?: (?:dollars?|bucks|pounds?|euros?|quid))?\\W*$"),A.v("(?:\\d|\\b(?:two|three|four|five|six|seven|eight|nine|ten)) # (?:oh|o) (?:[1-9]|one|two|three|four|five|six|seven|eight|nine)\\W*$"),A.v("(?:,|\\band) (?:today|yesterday|(?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day) # (?!and\\b)[a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.v("\\b(?:all|both)(?: of (?:them|those))? # (?:monthly|weekly|yearly|every (?:month|week|year)|yesterday)\\b"),A.v("\\b(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) # of (?:us|them)\\b"),A.v("\\b(?:move|moved|transfer|transferred|withdrew) # (?:an? hundred\\b|(?:an? )?\\D?\\d)"),A.v("\\b(?:on )?the \\d{1,2}(?:st|nd|rd|th) # (?:of )?(?:each|every) month\\b"),A.v("^\\W*(?:(?:i|we)\\W+)?(?:sold|bought|got) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: [a-z]+){1,2} # (?:[a-z]+ )?for ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\b(?:move|moved|transfer|transferred|put|took|shifted) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # back (?:from|to|into)\\b"),A.v("^[^\\d]*[a-z] # (?:for )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:at|in) (?:the )?(?:airport|station|train station|office|beach|park|mall|hotel|city|town|downtown|stadium|zoo|school|work|market|gate|bar|pool)\\W*$"),A.v("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # and (?:an?|one|some|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ (?:for )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\d.*\\b(?:give|gives|gave|pay|pays|paid|paying|sent|sending|owe)\\b.* # (?:back )?(?:each|apiece)\\W*$"),A.v("\\d.*\\b(?:me|us) back # (?:a )?(?:half|third|quarter)\\b"),A.v("\\b(?:reduced|on sale|marked down|on offer) # (?:down )?from \\D?\\d"),A.v("[a-z] (?:there|out|one way) (?:# )?\\D?\\d[\\d.,]*(?: #)?,? (?:# )?(?:and )?(?:the way )?back(?: #)? \\D?\\d[\\d.,]*\\W*$"),A.v("\\b(?:lottery|lotto|payment|installment) # \\d{1,2} (?:out )?of \\d"),A.v("^\\W*for (?:the|my) [a-z]+ # [a-z]+ ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("^[^\\d]*[a-z] (?:twice|(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times) # (?:(?:for|at) )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: each)?\\W*$"),A.v("\\d.*\\b(?:in|over|into)(?: (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))? # (?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) )?(?:monthly )?(?:installments?|instalments?|payments|months)\\b"),A.v("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # [a-z ]+ (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\d # over \\d{1,2} months\\b|\\d # (?:litres?|liters?|gallons?|miles|km)\\W*$"),A.v("\\d.*\\bnext # (?:week|month|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\b|\\bday # after tomorrow\\b"),A.v("\\bpump \\d+ # (?:for|at) \\D?\\d"),A.v("\\d.* [a-z]+ # paid (?:for )?(?:both|all|that|it|the|everything)\\b(?!.*\\d)"),A.v("\\d.* [a-z]+ paid(?: for)?(?: the)? # (?:for|the|both|all|that|it|[a-z]+\\W*$)"),A.v("\\d.* (?:it|that) # (?:wasn'?t|was not) \\D?\\d"),A.v("\\d.* (?:it|that) (?:wasn'?t|was not) # \\D?\\d"),A.v("\\d.* (?:it|that) (?:wasn'?t|was not) \\D?\\d[\\d.,]* # (?:earlier |before )?it was \\D?\\d"),A.v("\\d.*\\b(?:mixed|mix|swap|switch) # (?:them|those|the|these)\\b"),A.v("\\boff # with (?:a |the |my )?(?:coupon|voucher|discount|code)\\b"),A.v("\\bfrom [a-z]+ # (?:is|are|has|have|came|just|finally)\\b.*\\b(?:here|in|arrived|there)\\b"),A.v("\\b(?:sent|gave|paid|owes|transferred) (?:me|us) # \\D?\\d(?!.*\\bback\\b)"),A.v("\\b(?:january|february|march|april|may|june|july|august|september|october|november|december) # (?:the )?\\d{1,2}(?:st|nd|rd|th)\\b"),A.v("^\\W*half (?:of )?(?:the )?# "),A.v("\\bcategory for # (?:it|that)\\W*$"),A.v("\\d (?:dollars?|euros?|pounds?|bucks)(?: and)? # \\d{1,2} ?(?:cents?|pence)\\b"),A.v("\\bspent \\d{1,3} # \\d\\d (?:at|in|on|for)\\b"),A.v("\\d.* and (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day) # [a-z].*\\d"),A.v("\\bon(?: the)? # (?:the )?(?:\\d{1,2}(?:st|nd|rd|th)|first|last)\\b")],B.a5("F<cV>")))
w($,"eSm","dIU",()=>A.v("^.*[a-z].*\\d\\S*?((?: (?:dollars?|euros?|pounds?|bucks))?[\\s,.]+[^\\d]*[a-z][^\\d]*)$"))
w($,"eRG","dIi",()=>A.v("^\\W*(?:(?:and|then|oh|also)\\W+)*(?:my )?[a-z]+ (?:gave|paid|sent) me (?:the )?\\D?\\d\\S* back\\W*$"))
w($,"eSM","dJi",()=>A.v("^\\W*(?:(?:and|then|oh|also)\\W+)*(?!(?:i|we|he|she|they|so|that|it|no|not|for|at|with|of|got|paid|gave|split|each|minus|plus)\\b)[a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eRO","dIp",()=>A.v("\\b(?:split|halved|shared) (?:it )?(?:in half|in two|evenly|equally|with [a-z]+)\\W*$"))
w($,"eSH","dJd",()=>A.v("^\\W*\\d+ [a-z]+\\W*$"))
w($,"eS9","dIK",()=>A.v("^\\W*(?:(?:no|that|it|is|was|that's|it's)\\W+)*not (?:in |under )?([a-z][a-z ]*?),? but (?:rather |in |under )?([a-z][a-z ]*?)\\W*$"))
w($,"eT_","dJs",()=>A.v("^\\W*(?:(?:no|oh|wait|actually|but|and|now)\\W+)*(?:(?:that|it|this|the price)(?:'s| has| is)? )(?:just |now |recently )?(?:went up|gone up|went down|gone down|more expensive now|cheaper now|changed|costs (?:more|less) now|more now|less now)\\W*$"))
w($,"eRx","dIa",()=>A.v("^\\W*(?:(?:oh|oops|sorry|no|wait|there's|that's|i|got|have|a|the)\\W+)*(?:typo|(?:digits|numbers) (?:mixed up|swapped|reversed|the wrong way round|are swapped|are mixed up)|(?:mixed up|swapped) the (?:digits|numbers)|wrong digits)\\W*$"))
w($,"eRk","dHZ",()=>A.v("^\\W*(?:(?:i'm|i am|we're|we are|i'll|i|we)\\W+)?(?:paying|pay|paid|split|splitting|sharing|share)(?: for)? (?:that|it|this) together(?: with [a-z ]+)?\\W*$|^\\W*(?:my )?[a-z]+ and (?:i|me) (?:are |will |both )?(?:split|splitting|share|sharing|shared|pay|paying|paid)(?: for)? (?:that|it|this)(?: together| half and half)?\\W*$"))
w($,"eRF","dIh",()=>A.v("\\b(?:tomorrow|next (?:week|month|year|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\b"))
w($,"eSj","dIS",()=>A.v("^\\W*(?:(?:and|but|oh|no|that's|that is|it's|it is|that|it|was|will be|is|not|until|only|just|on|for|due|again|same|the|thing|as well|too|charged|paid|goes out|comes off|the day after|day after)\\W+)*(?:tomorrow|next (?:week(?: (?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)?|month|year|(?:mon|tues|wednes|thurs|fri|satur|sun)day))(?: (?:again|too|as well|morning|evening|afternoon|night))*\\W*$"))
w($,"eSO","dJj",()=>A.v("^\\W*(?:(?:i|we|you|and|oh)\\W+)*(?:pay|buy|get|call|pick up|remember|don't forget|need to|have to|must|should|gotta|got to|will|going to)\\b"))
w($,"eRM","dIn",()=>A.v("^\\W*(?:(?:i|we|i'm|we're|please|and|let's)\\W+)*(?:halve|half|split|splitting|sharing|share|shared|go halves on|only half (?:of|for)|half (?:of|for)|each(?: one)? of (?=.* half)|half (?:of )?(?=each))(?: of| for)? ?(both|all(?: (?:two|three|four|five))?|everything|each(?: one)?|them|those)(?: of (?:them|those|these|it))?(?: (?:with [a-z ]+|half|in half|in two|equally|half and half))?\\W*$"))
w($,"eRN","dIo",()=>A.v("^\\W*(?:the )?last (two|three) (?:(?:i|we) )?(?:(?:am|are|were) )?(?:split|splitting|share|shared|sharing|halved|half)(?: (?:with [a-z ]+|in half|in two))?\\W*$|^\\W*(?:(?:i|we) )?(?:split|share|shared|halve|halved)(?: the)? last (two|three)(?: (?:with [a-z ]+|in half|in two))?\\W*$"))
w($,"eRq","dI4",()=>A.v("^\\W*(?:(?:i|and|just|oh|no|wait)\\W+)*(?:(?:checked|looked at|looked up|double checked)(?: the| my)? ([a-z][a-z'\u2019& -]*?)(?: receipt| bill)?(?: again)?|([a-z][a-z'\u2019& -]*?) (?:checked|looked)(?: it)?(?: up)? again)\\W+(?:(?:it|that|was|is|says|it's|actually)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eRT","dIu",()=>A.v("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?!(?:i|we|it|that|they|you) )((?:my )?[a-z]+) (?:(?:invited|treated) (?:me|us)(?: (?:to|for) (?:it|that))?|(?:got|picked up|took care of|took) (?:the (?:bill|tab|check)|that one))\\W*$"))
w($,"eSp","dIX",()=>A.v("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?!(?:i|we|it|that|you) )(?:my )?[a-z]+ (?:pays|paid|is paying|will pay|covers|covered)(?: for)? (?:(?:the|her|his|their) (?:own )?([a-z][a-z'\u2019& -]*?) (?:herself|himself|themselves|on (?:her|his|their) own)|(?:her|his|their) own ([a-z][a-z'\u2019& -]*?))\\W*$"))
w($,"eSd","dIN",()=>A.v("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?:the |my )?([a-z][a-z'\u2019& -]*?)(?: is| was|'s| goes| went) on (?:my )?(?!(?:me|us|it|that|the|a|my|our|sale|offer|card|cash|credit|debit|paypal|visa|amex|today|yesterday|tomorrow|holiday|vacation|top|hold|time|[a-z]+day|january|february|march|april|may|june|july|august|september|october|november|december)\\b)([a-z]+)\\W*$"))
w($,"eRZ","dIA",()=>A.v("^\\W*(?:(?:oh|no|sorry|wait)\\W+)*(?:i meant|i mean|it was|that was) ([a-z][a-z'\u2019& -]*?),? (?:and )?not ([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eRX","dIy",()=>A.v("^\\W*(?:(?:i|just|and|oh|so|have|i've)\\W+)*(?:looked (?:it )?up|checked(?: (?:it|that|the receipt))?|looked again|checked again)(?: again)?\\W+(?:(?:it|that|was|is|says|it's|actually)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eS2","dID",()=>A.v("^\\W*(?:(?:and|that|it|was|but)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times\\W*$"))
w($,"eST","dJm",()=>A.v("(?<!\\b(?:went|there) )\\btwice (?=[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?(?: each)?\\W*$)"))
w($,"eSI","dJe",()=>A.v("^([^\\d]*[a-z]) ([$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?),? ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times)\\W*$"))
w($,"eRe","dHU",()=>A.v("(?<=\\d.*)\\b(both|all (?:of them|three|four)|everything) (?:split|shared|halved)(?: (?:in half|in two|with [a-z ]+|equally|half and half))?\\W*$"))
w($,"eSz","d45",()=>A.v("[\\s,.]*(?:(?:and|but|i|we|so)\\W+)*(?:\\bsaved (?:me |us )?[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid|percent|%))?(?: (?:with|thanks to|using|from|because of|through) (?:(?:a|the|my|an) )?(?:[a-z]+ )?(?:vouchers?|coupons?|discount|offer|sale|deal|clubcard|loyalty card|points|code|app|card)| (?:on|in) (?:the|a) (?:sale|offer))|^\\W*you saved \\D?\\d[\\d.,]*.*|\\b(?:with|using|had) (?:(?:a|the|my) )?(?:[a-z]+ )?(?:vouchers?|coupons?|discount|offer|code|deal)[\\s,]+(?:(?:and|i|we|that|which)\\W+)*saved (?:me |us )?[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?)\\W*$"))
w($,"eSE","dJa",()=>A.v("^\\W*(?:(?:and|well|okay)\\W+)*(?:(?:so|that makes|makes|which makes|that's|so that's|so that makes|so it's)|(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:bottles|packs|boxes|tickets|pieces|of them)(?: for)?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: (?:for (?:both|two|three|four|us|both of us|all of us|the (?:two|three|four) of us)|together|altogether|in total|total|then|all in all))*\\W*$"))
w($,"eRh","dHW",()=>A.v("^\\W*(?:and|also)\\W+(?:also )?((?:with|by|in|from|on) [a-z ]+?|yesterday|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)(?: too| as well)?\\W*$"))
w($,"eSx","dJ4",()=>A.v("^\\W*(both|all (?:three|four|of them|of those)|everything) (?:was|were|is|are|in|with|by|on|from)\\b"))
w($,"eRw","a2W",()=>B.b("\\d",!0,!1))
w($,"eSU","dJn",()=>A.v("^\\W*(?:and\\W+)?(\\d{1,3}) (\\d\\d)\\W*$"))
w($,"eRs","dI6",()=>A.v("^\\W*((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W+(?:(?:i|we) (?:was|were|went) (?:at|to) )?(.+)$"))
w($,"eRg","d40",()=>A.v("^\\W*(?:and|then|and then) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eS6","dIH",()=>A.v("^\\W*(?:(?:please|i want to|let me|can you)\\W+)*(?:create|make|add|set up)(?: me)? (?:something new|a new one|one new)\\W*$"))
w($,"eSV","d49",()=>A.v("^\\W*undo (?:the )?([a-z][a-z'\u2019& -]*?)(?: please)?\\W*$"))
w($,"eRd","dHT",()=>A.v("^\\W*(?:please )?(?:delete|remove) (?:everything|all|all of it|the ones?|all the ones) (?:from|on|of) ((?:last )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eSL","dJh",()=>A.v("^\\W*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? of (?:it|that|this) (?:(?:is|was|are) (?:my )?([a-z]+['\u2019]?s)|(?!(?:i|we|is|was|for) )(?:my )?[a-z]+ (?:pays|paid|is paying|covers|will pay|owes me))\\W*$"))
w($,"eSK","dJg",()=>A.v("^\\W*(?:(?:oh|and|but|i|we|had|have|got|used|with|there was|a|my|the)\\W+)+(\\d{1,2}|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|fifteen|twenty|thirty|fifty) ?(?:percent|%) (?:off )?(?:coupon|voucher|discount)\\W*$"))
w($,"eRi","dHX",()=>A.v("^\\W*(?:(?:can|could|would) you|please)\\b[^\\d]*\\b(?:note|write|jot|enter|log|record|track)(?: (?:that|this|it|something))?(?: down)?(?: for me| please)*\\W*$"))
w($,"eSr","dIZ",()=>A.v("^\\W*(?:and )?(?:(?:plus|and|with) (?:the |a )?(?:deposit|shipping|delivery|postage|tax|service charge|booking fee)|(?:the )?(?:shipping|delivery|postage)(?: (?:fee|costs?|charge))?(?: (?:was|is|cost))?)(?:\\W+(?:(?:of|was|it was)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?)?\\W*$"))
w($,"eSl","cUy",()=>A.v("^\\W*(?:(?:it|was|that|for|worth|minus|about|of|were)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: (?:back|off|less|of (?:it|that)))?\\W*$"))
w($,"eRv","dI9",()=>A.v("^\\W*(?:(?:and|then|also)\\W+)*(?:on )?(yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)(?: (?:as well|too|again|also))+\\W*$"))
w($,"eSy","dJ5",()=>A.v("^\\W*(?:and )?(?:(?:exactly |just )?(?:the )?same(?: thing)?(?: again)?|again),? (?:(?:on|for) )?(yesterday|today|tomorrow|(?:last |next )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"eRc","dHS",()=>A.v("\\b(?:a|one|two|three|four|five|six|\\d+) (days?|weeks?) ago\\W*$"))
w($,"eRb","dHR",()=>A.v("^\\W*(?:no|sorry|wait|actually)\\W+(one|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\W*$"))
w($,"eSA","dJ6",()=>A.v("^\\W*(?!(?:i|we|they) )(?:my )?[a-z]+ (?:already )?(?:gave|paid) me (?:that|it|the money)(?: back)?(?: already)?\\W*$"))
w($,"eSS","dJl",()=>A.v("\\b(?:is paying|pays|paid|covers|is covering)(?: (?:for )?(?:it|that))?\\W*$"))
w($,"eSk","dIT",()=>A.v("^\\W*(?:(?:no|only|just|but|well)\\W+)*(?:a )?(half|third|quarter)(?: of (?:it|that))?\\W*$"))
w($,"eS5","dIG",()=>A.v("^\\W*(?:(?:and|then|also)\\W+)*(?:(?:at|to|for) )?(?:the )?([a-z][a-z'\u2019& -]*?) (?:as well|too|also)\\W*$"))
w($,"eRC","dIf",()=>A.v("^\\W*(?:(?:and|also|then)\\W+)*(?:(?:one|another|another one|something|a present|a gift) )?for ((?:my )?[a-z]+?)(?: too| as well| also)?\\W*$"))
w($,"eT4","dJx",()=>A.v("^\\W*(?:(?:no|oh|wait|that's|that was|the)\\W+)*(?:wrong (?:date|day)|(?:date|day) (?:is|was) wrong)\\W*$"))
w($,"eT3","dJw",()=>A.v("^\\W*(?:please )?(?:(?:write|jot|put|note) (?:(?:it|that|this) )?down|(?:write|put) (?:in )?(?:the )?note|note|memo)\\W*$"))
w($,"eRt","dI7",()=>A.v("^\\W*(?:no|sorry|wait|actually)\\W+(?:on )?(?:the )?(\\d{1,2}(?:st|nd|rd|th))\\W*$"))
w($,"eRu","dI8",()=>A.v("\\bthe \\d{1,2}(?:st|nd|rd|th)\\W*$"))
w($,"eSv","dJ2",()=>A.v("[\\s,]*\\b(?:(?:(?:i'm|i am|we're|i'll|i|we)\\W+)?(?:paid|paying|pay|to pay|payable|spread|split)\\W+(?:(?:it|that)\\W+)?)?(?:(?:in|over|on|into|across) )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) (?:monthly |equal )?(?:installments?|instalments?|payments|rates)\\b(?! of)|[\\s,]+(?:paid )?over (\\d{1,2}) months\\b"))
w($,"eRV","dIw",()=>A.v("^\\W*(?:(?:and|but|for|it|runs|still)\\W+)*(?:(?:another|the next)\\W+)?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) (?:more )?(months?|years?)(?: (?:to go|left|more))?\\W*$"))
w($,"eSc","dIM",()=>A.v("^\\W*(?:(?:and|always|starting|starts|due|from|it|is|goes out)\\W+)*(?:on )?the (\\d{1,2})(?:st|nd|rd|th)\\W*$"))
w($,"eSu","dJ1",()=>A.v("^\\W*(?:(?:and|but|it|it's|i|i'm|i've|is|have|already|was|we|we're)\\W+)*(?:cancell?ed|cancell?ing|cancel)(?: (?:it|that))? (?:(?:for|in|from|by|at|as of|to|the|end of|until)\\W+)+([a-z]+(?: 20\\d\\d)?)\\W*$"))
w($,"eTC","axE",()=>A.v("\\b(?:together with|ways|cash ?back|on sale|make it|knocked off|sold|hers|pays his|paid his|pay his|going in|paid for (?:me|myself)|siblings|players|we (?:were|are)|equal shares|each|get (?:one|two) free|credit|insurance|trade[ -]in|treated|fifty fifty|50 50|went in on|(?:paid|pay|pays|gave|gives|give) me|(?:took|had|gave me|paid|was for|put in) .*\\d|split|splitting|shared?|sharing|half|halves|halved|third|quarter|dutch|divided?|between|among|each|of us|apiece|a head|per (?:person|head)|off|discount|coupon|voucher|gift card|rebate|percent|cheaper|normally|originally|usually|instead|down from|reduced|back|change|covered|covers?|chipped|chips|owes?|owed|mine|(?:my|our) (?:part|share|portion|bit|cut)|the rest|for me|i (?:only |just )?(?:paid|pay|put in))\\b|%"))
w($,"eTO","dK6",()=>A.v("\\b(?:split|shared?|divided|halves|together)\\b[^|]{0,25}$"))
w($,"eTG","dK_",()=>A.v("\\b(?:a|an|the|my|our|for|to|of|with|by|between|among|and|got|gave|gives|was|is|were|i|he|she|they|me|two|three|four|insurance|discount|marked|knocked|paid|pays|owes?|off|split)\\W*$"))
w($,"eTB","dJW",()=>A.v("^\\W*(?:(?:by|between|among|across|into|in|with|for|all) )*(?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: (?:ways|of us|other|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))))*\\W*$"))
w($,"eTE","dJY",()=>A.v("^\\W*(?:(?:and|but|so|minus|with|less|plus|at|per|each) )*(?:\\D?\\d\\S*(?: (?:percent|%))?(?: (?:off|each|back|tip|discount))?|per person|each)\\W*$"))
w($,"eTH","dK0",()=>A.v("\\b(?:car|bike|ride|scooter)[ -]?shar(?:e|ing)\\b"))
w($,"eTI","dK1",()=>A.v("^\\W*(?:(?:oh|and|then|also|so|but|plus|now)\\b\\W*)+(?=[a-z])"))
w($,"eTN","dK5",()=>A.v("^(.*\\d.*?)(?:,| and| then| also| plus)+ ((?:an? |the )?[a-z][a-z ]* (?:for |was )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))\\W*$"))
w($,"eTM","dK4",()=>A.v("^\\W*((?:an? |the )?[a-z][a-z ]* (?:for |was )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?:,| and| then| also| plus)+ ([a-z].*\\d.*)$"))
w($,"eTJ","dK2",()=>A.v("\\b(?:my|our) (share|part|portion|bit|cut|half|third|quarter) of (?:the |our )?((?!it\\b|that\\b)[a-z][a-z ]*?),?(?: (?:is|was|came to|comes to))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))"))
w($,"eTF","dJZ",()=>A.v("^\\W*(?:i |we )?(?:paid )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:for|on) my (?:share|part|portion|bit) of (?:the |our )?([a-z][a-z ]*?)\\W*$"))
w($,"eTP","dK7",()=>A.v("\\b(?:yesterday|today|this morning|last night|(?:on |last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day|(?:every|a|per) (?:month|week|year)|monthly|weekly|yearly|(?:with|by|in|on) (?:my )?(?:paypal|(?:credit |debit )?card|cash|credit|debit))\\b"))
w($,"eTK","d4c",()=>A.v("\\b(?:and i paid the|no|not|don't|both(?! of us)|(?<!of )them|up|each of|instead of splitting)\\b"))
w($,"eTL","dK3",()=>A.v("^\\W*(?:i |we )?paid \\D?\\d\\S* for .*(?:percent|%)|^\\W*(?:(?:i|got|with|at|a|had) )*\\d+ ?(?:percent|%) (?:off|discount)\\b(?! (?:on )?(?:the|a|an|my) \\D?\\d)"))
w($,"eTD","dJX",()=>A.v("\\b(?:i|we|it|that|was|were|is|are|cost|costs|came to|for|on|at|of|the|a|an|my|our|and|but|so|paid|pay|spent|bought|got|had|only|just|now|total|altogether|in total|in all|then|also|with|to|used|bought the round|round|together|me|everyone|all|which|this|from|out|there|normal|money|in)\\b"))
w($,"eoe","pT",()=>B.b("^\\W*(?:(?:um|uh|so|and|that|it|was|were|for|that's|it's|about|like|cost|came to)\\W+)*[$\xa3\u20ac]?\\d[\\d.,\\s]*(?:dollars?|bucks|quid|pounds?|euros?|[$\xa3\u20ac])?(?:\\s*please)?\\W*$",!1,!1))
w($,"epd","axa",()=>B.b("^\\W*(?:(?:um|uh|er|erm|hm+|wait|hang on|hold on|let me (?:see|think|check)|one sec|a second|so|well|what was it|how much was it)\\W*)+$",!1,!1))
w($,"ep5","dkE",()=>B.b("^\\W*(?:(?:um|uh|so|that|it|was|were|for|that's|it's|about)\\W+)*\\d[\\d.,]*\\s*(?:dollars?|bucks|quid|pounds?|euros?)?[\\s,.]+(?:and|then|also|plus)\\s",!1,!1))
w($,"eoC","dkg",()=>B.b("^\\W*(\\d[\\d.,]*\\s*(?:dollars?|bucks|quid|pounds?|euros?)?)[\\s,]+(?:sorry|i mean|i meant|oops|actually|rather|my bad)\\W*$",!1,!1))
w($,"epe","dkK",()=>B.b("^(.*\\d.*?)[\\s,.]+((?:it|that) (?:wasn't|isn't) \\D{0,3}\\d.*\\b(?:it|that) was \\D{0,3}\\d[\\d.]*)\\W*$",!1,!1))
w($,"ep0","dkz",()=>B.b("^\\W*\\d{1,3}\\W*$",!0,!1))
w($,"eor","dk6",()=>B.b("(?:^|\\s)\\d{1,3}$",!0,!1))
w($,"ep4","dkD",()=>B.b("[$\xa3\u20ac]?\\d+(?:[.,]\\d{1,2})?",!0,!1))
w($,"eop","d1f",()=>B.b("^and (?:on )?(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day)$",!1,!1))
w($,"eoS","dkt",()=>B.b("^\\W*(?:no|nope|sorry|wait)\\W+(?:only |just )?(.+?) (?:was|were) (yesterday|(?:on |last )?[a-z]+day)\\W*$",!1,!1))
w($,"eoW","dkw",()=>B.b("^\\W*percent\\b",!1,!1))
w($,"eoE","dki",()=>B.b("^\\W*(?:please )?(?:make (?:that|it) (?:two|2)|make (?:two|2) (?:out )?of (?:it|that|them))\\W*$",!1,!1))
w($,"eoz","dkd",()=>B.b("^\\W*(?:(?:put|book|file) (?:it|that) )?(?:in|into|under|category|to category) (?:the )?([a-z]{3,}(?: [a-z]{3,})?)\\W*$",!1,!1))
w($,"eoF","dkj",()=>B.b("^\\W*(?:oh |but |that |it |which )*(?:(?:doesn't|does not|didn't) exist|isn't there|there (?:isn't|is no|is not)(?: one)?|not there|i don't have (?:that|it|one))(?: yet)?\\W*$",!1,!1))
w($,"eom","dk4",()=>B.b("^\\W*(?:then |so |please |just |well )*(?:create|make|add|set up)(?: (?:it|one|that|a new one))?(?: then| please)?\\W*$",!1,!1))
w($,"eoo","dk5",()=>B.b("^(\\W*(?:on )?(?:today|yesterday|[a-z]+day)\\b.*\\d.*?)[\\s,]+(and (?:on )?(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$",!1,!1))
w($,"eoR","dks",()=>B.b("^\\W*(?:please )?(?:delete|remove|cancel)\\W*$",!1,!1))
w($,"eou","dk9",()=>B.b("^\\W*(?:and|no|then|also|undo|keep)\\b",!1,!1))
w($,"eoG","d1h",()=>B.b("^\\W*(?:oh |no |ah )*(?:never ?mind|forget it|nothing)\\W*$",!1,!1))
w($,"ep3","dkC",()=>B.b("^\\W*(?:(?:and|oh|also|then|the rest)\\W*)+$",!1,!1))
w($,"eoU","a2y",()=>B.b("^\\W*(?:and|then)\\s+(?:then\\s+)?(?:today|yesterday|(?:on\\s+)?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$",!1,!1))
w($,"ep7","dkF",()=>B.b("^(.*\\d\\S*?)((?:[\\s,.]+(?:and|then|also|plus|dollars?|bucks|pounds?|quid|euros?|cents?|pence|[$\xa3\u20ac]))*)[\\s,.]+(?:(?:at|for|the|a|an|some|my)\\s+)*([a-z][a-z&'\u2019 -]+?)\\W*$",!1,!1))
w($,"eoP","dkq",()=>B.b("^\\W*((?:and\\s+)?(?:on\\s+the\\s+\\d{1,2}(?:st|nd|rd|th)?\\s+)?(?:(?:of\\s+)?(?:every|each)\\s+month|monthly|a\\s+month|per\\s+month)(?:\\s+on\\s+the\\s+\\d{1,2}(?:st|nd|rd|th))?)[\\s,]+(.*\\d.*)$",!1,!1))
w($,"ep8","dkG",()=>B.b("^(?=.*\\b(?:yes|yeah|yep|sure|create|make|add|new|category)\\b)\\W*(?:(?:yes|yeah|yep|sure|ok|okay|good|right|and|then|please|go ahead and|can you|create|make|add|set up|me|for (?:it|that)|a|an|the|new|category|called|named)[\\s,]+)*([a-z]{3,}(?: (?!(?:please|new|category|then|for)\\b)[a-z]{3,})?)(?:[\\s,]+(?:please|as|a|new|category|then|for (?:it|that|those)))*\\W*$",!1,!1))
w($,"eoY","dkx",()=>B.b("\\b(?:no|nope|not|wait|actually|sorry|oops|meant|mean|instead|rather|wrong|that|that's|it|it's|its|those|them|this(?! (?:time|month|week|year|morning|afternoon|evening))|these|one|ones|both|all|everything|half(?! an? )|third|split|share|shared|each|back|refund|refunded|minus|less|off|discount|tip|tipped|coupon|voucher|deposit|gave|give|owes?|owed|delete|remove|cancel|change|make|same|another|more|total|altogether|first|second|last|other|should|include[sd]?|including|from (?:it|that|them|cash|paypal|savings|checking|my)|of (?:it|that|them|those|which|course)|top|add|covers?|covered|gift card|without|alone|there|down to)\\b",!1,!1))
w($,"eoV","dkv",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)*(?!(?:with|for|on|in|at|by|every|monthly|weekly|yearly|daily|or|plus|minus|only|just|like|about)\\b)[a-z]",!1,!1))
w($,"eon","d1e",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)*(?:yesterday|today|(?:on |last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day|on (?:the )?\\d[\\d/]*(?:st|nd|rd|th)?)(?: (?:morning|evening|night|afternoon))?,? (?!(?:and|not|it|was|for|at|with|by|or|too|as|every|each|of|only)\\b)(?:(?:i|we|a|an|the|my) (?:had |bought |got |paid )?)?[a-z]{3}",!1,!1))
w($,"eov","dka",()=>B.b("\\bhalf (?=(?:the|my|our) [a-z]+[\\s,]+\\D?\\d|price\\b)",!1,!1))
w($,"eos","dk7",()=>B.b("\\b(?:on )?the (?:first|second|third|last)(?: day)? of (?:every|each|the|january|february|march|april|may|june|july|august|september|october|november|december)\\b",!1,!1))
w($,"eof","cTI",()=>B.b("\\bwe split the (?:bill|check|tab)[\\s,]+(?:and )?my (?:half|part|share) (?:was|is|came to) (?=\\D?\\d)",!1,!1))
w($,"epa","dkI",()=>B.b("(?<=[a-z]{3}\\W+\\D?\\d[\\d.]*) (?:with|including) (?:the |a )?tip\\W*$",!1,!1))
w($,"eoc","djZ",()=>B.b("^\\W*(?:(?:oh|and|well)\\W+)*(?:also|then)\\b.*[a-z]{3}\\D*\\d[\\d.]*\\W*$",!1,!1))
w($,"eoy","dkc",()=>B.b("(?<=[a-z]{3} (?:for )?\\D?\\d[\\d.]*) (?:instead of|down from|reduced from) \\D?\\d[\\d.]*\\W*$",!1,!1))
w($,"epc","dkJ",()=>B.b("\\b(?:got|been|get|was) paid\\b|\\b(?:salary|wages?|paycheck|payday|pay ?day)\\b",!1,!1))
w($,"eoB","dkf",()=>B.b("\\blast (?=(?:mon|tues|wednes|thurs|fri|satur|sun)day)",!1,!1))
w($,"eoA","dke",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well|i think|i guess|i believe)\\W+)*(?:it|that) was (?=(?:(?:about|around|like|roughly|maybe) )*(?:\\D?\\d[\\d.]*|(?:(?:a|and|[a-z]+teen|[a-z]+ty|hundred|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve) ?){1,5}) (?:at|for) )",!1,!1))
w($,"ep9","dkH",()=>B.b("(?<=[a-z]{3}),? (?:that|it) (?:was|came to|cost) (?=\\D?\\d[\\d.]*\\W*$)",!1,!1))
w($,"eob","d1c",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)+",!1,!1))
w($,"eoM","cTJ",()=>B.b("\\b(?:one|two|three|four|five|six|seven|eight|nine|ten|[a-z]+teen|(?:twen|thir|for|fif|six|seven|eigh|nine)ty|hundred|fiver|tenner)\\b",!1,!1))
w($,"eoL","dko",()=>B.b("^\\W*(?:(?:a|an|another) )?"+$.cTJ().a+"(?: \\w+)? (?:for|on|at) (?!.*\\b(?:the|an?|my|for|our)\\W*$)",!1,!1))
w($,"eoK","dkn",()=>B.b($.cTJ().a+"\\W*$",!1,!1))
w($,"ep1","dkA",()=>A.v("^\\W*(?:(?:and|i|we|then)\\W+)*(?:split|splitting|halved?|shared?)(?: (?:it|that|this))?\\W*$"))
w($,"eox","dkb",()=>A.v("^\\W*(?:in half|in two|half and half|fifty[ -]fifty|50[ /-]50|evenly|equally|down the middle)\\W*$"))
w($,"ep6","d1k",()=>A.v("^(\\W*(?:for|at|(?:that|it) was|was) )((?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty|hundred)(?:[ -](?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty|hundred))*)\\W*$"))
w($,"eoH","dkk",()=>A.v("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten) nights at \\D?\\d"))
w($,"eog","dk0",()=>A.v("\\b(?:minus|less|off|plus|tip|percent|split|times|more|add|discount|divided?|cheaper|knock|take)\\b"))
w($,"eoX","d1i",()=>A.v("^\\W*(?:(?:no|nope|sorry|wait|make it|actually|oh|oops|i mean|it was|by|rather)\\W+)+([$\xa3\u20ac]?\\d[\\d.,]*|two|three|four|five|six|seven|eight|nine|ten)( percent)?(?: ways)?\\W*$"))
w($,"epb","cTL",()=>A.v("^\\W*(?:(?:oh|ah|wait|no)\\W+)*(?:never ?mind(?: that)?|actually no(?:t)?|no don't|not after all|actually don't|forget (?:it|that)|no,? (?:leave|scrap) (?:it|that)|scrap that|leave it)\\W*$"))
w($,"ep2","dkB",()=>A.v("^\\W*(?:(?:i|we|have|need|must|got|to|please|let me|can you)\\W+)*(?:split|divide|break) (?:that|it|this) (?:up|down)\\W*$"))
w($,"eoZ","dky",()=>A.v("^\\W*(?:and |but )?(?:the )?rest (?:was|is|were|went on|goes to|for)(?: for)? (?:the |some |my )?([a-z][a-z' &-]*?)\\W*$"))
w($,"eoQ","dkr",()=>A.v("^\\W*(?:that's|that is|that was|it's|they're) (?:all )?(?:one|a single)(?: thing| entry| purchase| booking| receipt)?\\W*$"))
w($,"eot","dk8",()=>A.v("^\\W*(?:(?:no|sorry|wait|actually|only|just)\\W+)+(?:(?:a|one) )?(third|quarter|half)\\W*$"))
w($,"eod","dk_",()=>A.v("^\\W*([$\xa3\u20ac]?\\d[\\d.,]*) ([a-z][a-z' ]*?)[\\s,]+(?:and )?(?:the )?rest (?:was |is |for )?([a-z][a-z' ]*?)\\W*$"))
w($,"eoI","dkl",()=>A.v("^\\W*(?:not|no|without)(?: the)? ([a-z][a-z' ]*?)(?: after all)?\\W*$"))
w($,"eoO","dkp",()=>A.v("\\b(?:of (?:that|which|it)|from that)\\W+[$\xa3\u20ac]?\\d.*\\band\\W+[$\xa3\u20ac]?\\d"))
w($,"eoN","cTK",()=>A.v("\\b(?:of (?:that|which|it)|from (?:that|it))\\b"))
w($,"eow","d1g",()=>A.v("\\b(?:altogether|in total|total|all in all|in all|the whole (?:thing|lot|shop))\\b"))
w($,"eoJ","dkm",()=>B.b("^\\W*(?:(?:and|i|we|so)\\s+)*(?:paid|pay|gave (?:them|him|her))\\s+(?:with\\s+)?(?:a|an)\\s+(?:five|ten|twenty|fifty|hundred|fiver|tenner|5|10|20|50|100)(?:\\s+(?:dollar|pound|euro)?\\s*(?:bill|note))?\\W*$",!1,!1))
w($,"eoh","dk1",()=>B.b("^\\W*(?:(?:and|i|we|so|then)\\s+)*(?:got\\s+)?[$\xa3\u20ac]?\\d[\\d.,]*\\s*(?:dollars?|bucks|pounds?|quid|euros?)?\\s*(?:back|change|in change)(?:\\s+in change)?\\W*$",!1,!1))
w($,"eoT","dku",()=>B.b("^\\W*(?:(?:wait|hm+|oh|um)\\W+)*(?:was|is)\\s+(?:that|it|this)\\s+(?:at\\s+)?([a-z][a-z&'-]+)\\s+or\\s+(?:at\\s+)?([a-z][a-z&'-]+)\\W*$",!1,!1))
w($,"eok","d1d",()=>B.b("^\\W*(?:(?:at|by|around|about|until|before|after|it's|like)\\s+)?(?:at \\d{1,2}(?::\\d\\d)?(?: ?(?:am|pm|o'clock))? with [a-z]+|\\d{1,2}(?:[: ]\\d\\d)? ?(?:am|pm|a\\.m\\.|p\\.m\\.|o'?clock))\\W*$",!1,!1))
w($,"eoj","dk2",()=>B.b("\\b(?:called(?= me| again|\\W*$)|calling|texted|rang|at the door|what time|what's the time|hungry|hello|love you|be right back|coming home|on my way|how are you|see you|good morning|good night|ready yet)\\b",!1,!1))
w($,"eoq","l8",()=>B.b("\\d",!0,!1))
w($,"eoi","ax9",()=>B.b("\\b(?:that|that's|it|it's|was|were|is|not|make|change|put|both|all|everything|them|those|forget|cancel|split|half|double|twice|again|same|instead|wrong|first|second|third|last|other|round|undo|only|just)\\b",!1,!1))
w($,"eol","dk3",()=>B.b("(?:^|\\s)(\\d{1,2})\\s+[a-z]+\\W*$",!1,!1))
w($,"eoD","dkh",()=>B.b("^\\W*(?:(?:and|but)\\s+)?(?:for|at|from|with|by|of|on|in|to|per|each|every|a\\s+(?:month|week|year|piece)|dollars?|bucks|quid|pounds?|euros?|cents?|pence|back|percent|off)\\b",!1,!1))
w($,"ep_","d1j",()=>B.b("^(?:split|share|shared|halve|half|each)\\b",!1,!1))
w($,"f0s","a3_",()=>B.b("^(?:dollars?|bucks?|quid|pounds?|euros?|usd|gbp|eur|dollarydoos)$",!0,!1))
w($,"eW6","cUD",()=>B.b("^(?:cents?|pence|penny|pennies|p|ct)$",!0,!1))
w($,"f3_","dSR",()=>B.b("([$\xa3\u20ac])?\\s?(\\d{1,3}(?:,\\d{3})+(?:\\.\\d{1,2})?|\\d+(?:[.,:]\\d{1,2})?(?![\\d]))\\s?([$\xa3\u20ac])?(k\\b|p\\b|c\\b|\xa2|%|st\\b|nd\\b|rd\\b|th\\b)?|[a-z\xe0-\xf6\xf8-\xff][\\w\xe0-\xf6\xf8-\xff'&+-]*(?:\\.(?:com|ca|on|made)\\b)?|&|[.,;:!?]|\\+",!1,!1))
w($,"f8L","F9",()=>new A.cBH().$0())
w($,"f8I","dXK",()=>{var v=$.F9().gcl()
return v.cc(v,0,new A.cBz(),x.S)})
w($,"f8J","dXL",()=>{var v,u,t=B.D(B.a5("cV"),x.N)
for(v=D.dHi.gdr(),v=v.gH(v);v.k();){u=v.gu()
t.m(0,B.b("(?<![\\w'])(?:"+u.a+")(?![\\w])",!1,!1),u.b)}return t})
w($,"f8F","dXI",()=>H.d_D("restaurant cafe caf\xe9 diner bistro canteen cafeteria pub bar italian chinese indian thai mexican greek pizzeria steakhouse takeaway takeout buffet starbucks\n"))
w($,"f8G","j2",()=>H.d_D("i i'm im i've ive i'd id i'll me my mine myself we we've we're us our you your he she his her him they them their it it's its this that these those there here\na an the some any another one ones\nam is are was were be been being isn't wasn't weren't do does did didn't done doing have has had having haven't hadn't can could will would should shall may might must\nspent spend spending paid pay paying payed cost costs costing bought buy buying purchase purchased purchasing got get getting gotten grabbed grab picked pick went go going gone took take taking came come had made make making ordered order used use using left dropped drop blew blown splurged treated treat set back shelled forked coughed ran run needed need wanted want put log logged add added record note enter track booked charge charged charges\nfor at in on to from of by with without into onto over under out up off down through about around near between per as via until till since after before during along next\nand or but so then than also plus too again still just only really very quite pretty actually basically literally like well now later earlier first second last finally afterwards afterward\num uh er erm ah oh hmm hm okay ok yeah yes yep yup no nope hey hi hello please thanks thank hey alright right cool great\ntoday yesterday tonight tomorrow morning afternoon evening night noon midnight week weekend month year day days weeks months years ago monday tuesday wednesday thursday friday saturday sunday\njanuary february march april may june july august september october november december\ndollar dollars buck bucks cent cents pound pounds quid pence euro euros penny pennies usd gbp eur worth total totaling altogether approximately approx roughly almost nearly exactly bit\nnew old good nice big small little cheap expensive delicious quick\nwho what when where why how which because if not don't all both each every total sum amount price bill receipt expense expenses transaction entry purchase something thing somewhere anything everything else more less\nplace shop store\nthink guess believe maybe probably say said forgot remember know let's lets\nonce twice time times\nwife husband girlfriend boyfriend\nnothing bad damn shit sorry wait actually mean meant\npeople person persons\ncard debit credit\n"))
w($,"f8H","dXJ",()=>B.b("(?<![\\w'])(?:salary|paycheck|pay check|wages?|payday|refund(?:ed|s)?|reimburse(?:d|ment)?|cash ?back|rebate|(?<!(?:card|loan|mortgage|overdraft|debt|credit|financing) )interest(?! (?:on|for|of) (?:my |the |our )?(?:loan|mortgage|credit|debt|car)|[a-z -]*(?:charge|payment|fee))|bonus|dividends?|earned|made (?=\\d)|received(?! an? (?:package|parcel|bill|invoice|fine|letter|ticket|order|delivery))|receive|income|incoming|earnings|won(?!'t)|winnings|compensation|settlement|severance|back pay|sold|inherited|inheritance|found (?=\\d|money|some)|got paid|was paid|been paid|i got paid|got my pay|(?:pays?|paid|gave|gives?|sent|venmoed|zelled|paypaled|lent|loaned|transferred|wired|owed) (?:me|us)|from [a-z]+ (?:is here|are here|(?:has |have )?arrived|came in|came through|has come in)|[a-z]+'s \\S*\\d\\S* (?:(?:has )?arrived|came in|came through|is here)|gave (?:everyone|everybody|each of us|all of us|us all)|(?:i'm|i am|i'll be) getting back|i(?:'ll| will)? get back from|(?:got|get) \\S+(?: \\S+)? back(?! home| from (?:the )?(?:store|shop|gym|work))|(?:gave|give|giving|given) (?:me )?(?:\\S+ )?back|returned (?!from|home|to)|stipend|scholarship|child benefit|social security|unemployment|tax return|money back|deposit back|credited|plus side)(?![\\w])",!0,!1))
w($,"f8K","dXM",()=>B.b("(?<![\\w'])(?:i|we) (?:gave|give|sent|lent|loaned|paid back|venmoed|zelled|donated|tipped)(?! (?:me|us)\\b)|(?<![\\w'])(?:accountant|filing) .*tax return|tax return (?:help|prep|preparation|software|fee)|(?:for|paid) (?:my|the) tax return",!0,!1))
w($,"f8N","d5x",()=>{var v,u="kr",t=x.N
t=B.iA($.d59(),t,t)
t.m(0,"us$","USD")
t.m(0,"bucks","dollar")
t.m(0,"us dollars","USD")
t.m(0,"francs","CHF")
t.m(0,"swiss francs","CHF")
t.m(0,"kroner",u)
t.m(0,"kronor",u)
t.m(0,"krona",u)
t.m(0,"krone",u)
t.m(0,"koruna","CZK")
t.m(0,"rupee","INR")
t.m(0,"rupees","INR")
t.m(0,"shekels","ILS")
t.m(0,"liras","TRY")
t.m(0,"quid","GBP")
t.m(0,"british pounds","GBP")
t.m(0,"pounds sterling","GBP")
v=x.s
t.C(0,E.dB("USD",B.c(["american"],v),F.e9,C.bl))
t.C(0,E.dB("AUD",B.c(["australian","aussie"],v),F.e9,C.bl))
t.C(0,E.dB("CAD",B.c(["canadian"],v),F.e9,C.bl))
t.C(0,E.dB("HKD",B.c(["hong kong"],v),F.e9,C.bl))
t.C(0,E.dB("NZD",B.c(["new zealand","kiwi"],v),F.e9,C.bl))
t.C(0,E.dB("SGD",B.c(["singapore"],v),F.e9,C.bl))
t.C(0,E.dB("CZK",B.c(["czech"],v),B.c(["crowns","koruna"],v),C.bl))
t.C(0,E.dB("DKK",B.c(["danish"],v),B.c(["crowns","kroner","krone"],v),C.bl))
t.C(0,E.dB("NOK",B.c(["norwegian"],v),B.c(["crowns","kroner","krone"],v),C.bl))
t.C(0,E.dB("SEK",B.c(["swedish"],v),B.c(["crowns","kronor","krona"],v),C.bl))
t.C(0,E.dB("ISK",B.c(["icelandic"],v),B.c(["crowns","krona","kr\xf3na","kr\xf3nur"],v),C.bl))
t.C(0,E.dB("PLN",B.c(["polish"],v),B.c(["zloty","zlotys","z\u0142oty"],v),C.bl))
t.C(0,E.dB("BRL",B.c(["brazilian"],v),B.c(["real","reais","reals"],v),C.bl))
t.C(0,E.dB("CNY",B.c(["chinese"],v),B.c(["yuan"],v),C.bl))
t.C(0,E.dB("HUF",B.c(["hungarian"],v),B.c(["forint","forints"],v),C.bl))
t.C(0,E.dB("IDR",B.c(["indonesian"],v),B.c(["rupiah","rupiahs"],v),C.bl))
t.C(0,E.dB("ILS",B.c(["israeli"],v),B.c(["shekel","shekels"],v),C.bl))
t.C(0,E.dB("INR",B.c(["indian"],v),B.c(["rupee","rupees"],v),C.bl))
t.C(0,E.dB("JPY",B.c(["japanese"],v),B.c(["yen"],v),C.bl))
t.C(0,E.dB("KRW",B.c(["korean","south korean"],v),B.c(["won"],v),C.bl))
t.C(0,E.dB("MXN",B.c(["mexican"],v),B.c(["peso","pesos"],v),C.bl))
t.C(0,E.dB("PHP",B.c(["philippine","filipino"],v),B.c(["peso","pesos"],v),C.bl))
t.C(0,E.dB("MYR",B.c(["malaysian"],v),B.c(["ringgit","ringgits"],v),C.bl))
t.C(0,E.dB("RON",B.c(["romanian"],v),B.c(["lei","leu"],v),C.bl))
t.C(0,E.dB("THB",B.c(["thai"],v),B.c(["baht"],v),C.bl))
t.C(0,E.dB("TRY",B.c(["turkish"],v),B.c(["lira","liras"],v),C.bl))
t.C(0,E.dB("ZAR",B.c(["south african"],v),B.c(["rand"],v),C.bl))
t.m(0,"euro","EUR")
t.m(0,"euros","EUR")
t.m(0,"\u20ac","EUR")
return t})})()};
(a=>{a["LMHlP1liyvpt3ZDG7+Hri4//QpU="]=a.current})($__dart_deferred_initializers__);
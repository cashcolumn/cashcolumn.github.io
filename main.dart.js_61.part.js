((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
zR(d){var w,v,u,t=B.b("^\\d+",!0,!1).q(d),s=d.split(" ")
if(s.length===2){w=B.ar(s[0],null)
v=D.Wn.h(0,s[1])
return w+(v==null?0:v)}if(t==null)u=D.Wn.h(0,d)
else{w=t.b[0]
w.toString
u=B.ar(w,null)}return u!=null&&u>=1&&u<=31?u:null},
rc(d,e,f){var w=B.ab(B.ak(d,e+1,0,0,0,0,0))
return B.ak(d,e,f>w?w:f,0,0,0,0)},
cZ4(d,e){var w=B.ak(B.K(d),B.V(d),B.ab(d),0,0,0,0),v=A.rc(B.K(d),B.V(d),e)
return v.dL(w)?A.rc(B.K(d),B.V(d)+1,e):v},
egf(d,e){var w,v,u,t=B.b("(?<![^ ])(?:"+("(?:until|till|til|through|ends?(?: in| on)?|ending(?: in)?|stops(?: in)?|expires(?: in)?|runs out(?: in)?) (?:the end of )?(?:("+$.axy()+")(?: (20\\d\\d))?|(20\\d\\d))")+")(?![^ ])",!0,!1).q(d)
if(t==null)return null
w=t.b
v=w[3]
if(v!=null){w=v
w.toString
return B.ak(B.ar(w,null),12,31,0,0,0,0)}v=D.h7.h(0,w[1])
v.toString
w=w[2]
u=B.aY(w==null?"":w,null)
if(u==null)u=v<B.V(e)?B.K(e)+1:B.K(e)
return B.ak(u,v+1,0,0,0,0,0)},
a1V(d,e,f){var w,v,u,t,s=B.ak(B.K(e),B.V(e),B.ab(e),0,0,0,0)
A.ed3(d,s)
w=new A.czq(s)
v=new A.czR()
d.bS(B.b("(?<![^ ])(?:(?:on )?(?:the )?day before yesterday|(?:the )?night before last|(?:the )?other day yesterday)(?![^ ])",!0,!1),new A.czr(v))
d.bS(B.b("(?<![^ ])(?:(?:from |since )?yesterday(?:'s)?(?: (?:morning|afternoon|evening|night))?|last night(?:'s)?)(?![^ ])",!0,!1),new A.czs(v))
d.bS(B.b("(?<![^ ])(?:(?:from )?today(?:'s)?|tonight(?:'s)?|this (?:morning|afternoon|evening)(?:'s)?|just now|right now|earlier today)(?![^ ])",!0,!1),new A.czt(v))
d.bS(B.b("(?<![^ ])(?:(a couple of|a few|a|an|one|\\d{1,3}) (days?|weeks?|months?) ago)(?![^ ])",!0,!1),new A.czE(v,w,s))
d.bS(B.b("(?<![^ ])(?:(\\d) ((?:mon|tues|wednes|thurs|fri|satur|sun)day)s ago)(?![^ ])",!0,!1),new A.czH(s,v))
d.bS(B.b("(?<![^ ])(?:(?:(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?last month|last month (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))))(?![^ ])",!0,!1),new A.czI(v,w,s))
d.bS(B.b("(?<![^ ])(?:(?:on )?(?:last week (?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)|((?:mon|tues|wednes|thurs|fri|satur|sun)day) last week))(?![^ ])",!0,!1),new A.czJ(v,s))
d.bS(B.b("(?<![^ ])(?:(?:some ?time )?last week)(?![^ ])",!0,!1),new A.czK(v))
d.bS(B.b("(?<![^ ])(?:(?:the )?day after tomorrow)(?![^ ])",!0,!1),new A.czL(v))
d.bS(B.b("(?<![^ ])(?:tomorrow(?: (?:morning|afternoon|evening|night))?)(?![^ ])",!0,!1),new A.czM(v))
d.bS(B.b("(?<![^ ])(?:(?:on )?(?:next week (?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)|((?:mon|tues|wednes|thurs|fri|satur|sun)day) next week))(?![^ ])",!0,!1),new A.czN(v,s))
d.bS(B.b("(?<![^ ])(?:(?:on )?next ((?:mon|tues|wednes|thurs|fri|satur|sun)day))(?![^ ])",!0,!1),new A.czu(s,v))
d.bS(B.b("(?<![^ ])(?:(?:on )?next week)(?![^ ])",!0,!1),new A.czv(v))
d.bS(B.b("(?<![^ ])(?:(?:on )?next month)(?![^ ])",!0,!1),new A.czw(v))
if(!C.b.A(d.a,new A.czx())){u=new A.czQ(d)
d.bS(B.b("(?<![^ ])(?:(?:(?:from|in|sometime) )?last month)(?![^ ])",!0,!1),new A.czy(u,v,w,s))
d.bS(B.b("(?<![^ ])(?:"+("(?:(?:in|at|from) )?(?:(?:the )?(early|beginning of|start of|mid|middle of|late|end of) |in )("+$.axy()+")(?! \\d| (?:(?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))")+")(?![^ ])",!0,!1),new A.czz(s,w,u,v))}d.bS(B.b("(?<![^ ])(?:in (a|\\d{1,2}) (days?|weeks?)(?! (?:trip|pass)))(?![^ ])",!0,!1),new A.czA(v))
d.bS(B.b("(?<![^ ])(?:(?:on |from |back on )?(?:last |this |this past |past )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)(?:'s)?(?: (?:morning|afternoon|evening|night|lunchtime))?(?! (?:paper|roast|market|league|special)))(?![^ ])",!0,!1),new A.czB(s,v))
u=new A.czO(w,s,v)
t=$.axy()
d.bS(B.b("(?<![^ ])(?:"+("(?:on |from )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+t+")(?: (20\\d\\d))?")+")(?![^ ])",!0,!1),new A.czC(u))
d.bS(B.b("(?<![^ ])(?:"+("(?:on |from )?("+t+") (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2})(?: (20\\d\\d))?")+")(?![^ ])",!0,!1),new A.czD(u))
d.bS(B.b("(?<![^ ])(?:"+("on (?:the )?(\\d{1,2}) (?:of )?("+t+")")+")(?![^ ])",!0,!1),new A.czF(u))
d.bS(B.b("(?<![^ ])(?:(?:on|from) (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry|thing)))(?![^ ])",!0,!1),new A.czG(s,v,w))},
ed3(d,e){var w,v=new A.cuk(e),u=new A.cuu(e),t=new A.cuA(e)
d.bS(B.b("(?<![^ ])(?:(?:not|no|isn't|is not|don't make it|no longer|never) (?:a |an )?(?:recurring|repeating|monthly|weekly|regular|fixed|standing order|subscription|recurring one)(?: (?:one|expense|cost|payment|thing))?|(?:just|only) (?:the )?(?:once|one time|this once|one off|one-off)|one[ -]off|one time only|not every (?:month|week|year))(?![^ ])",!0,!1),new A.csG())
w=new A.cub(v,e)
d.bS(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month)(?: ,)?(?: (?:starting|always|due|from))? (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry)))(?![^ ])",!0,!1),new A.csH(w))
d.bS(B.b("(?<![^ ])(?:(?:always |due )?(?:on |at )?the (?:last|end)(?: day)? (?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month))(?![^ ])",!0,!1),new A.csI(w))
d.bS(B.b("(?<![^ ])(?:(?:always |due )?(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?: day)? (?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month))(?![^ ])",!0,!1),new A.csT(w))
d.bS(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? ((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:week|month|year|day|monday|tuesday|wednesday|thursday|friday|saturday|sunday)))(?![^ ])",!0,!1),new A.ct3(w))
d.bS(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? (\\d{1,2}) months (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))(?![^ ])",!0,!1),new A.cte(w))
w=$.axy()
d.bS(B.b("(?<![^ ])(?:"+("(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year) (?:on |in )?(?:the )?("+w+")(?: (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2}))?")+")(?![^ ])",!0,!1),new A.ctp(v,t))
d.bS(B.b("(?<![^ ])(?:"+("(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year) (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+w+")|(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+w+") (?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year)|(?:on )?("+w+") (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2}) (?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year)")+")(?![^ ])",!0,!1),new A.ctA(v,t))
d.bS(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? (other|second|2|\\d) ?(?:weeks? )?(?:on )?|(biweekly|bi-weekly|fortnightly|(?:every|each)(?: single)? fortnight) (?:on )?|(?:(?:every|each)(?: single)? week|weekly|(?:every|each)(?: single)?) (?:on )?)((?:mon|tues|wednes|thurs|fri|satur|sun)day)s?)(?![^ ])",!0,!1),new A.ctL(v,u))
d.bS(B.b("(?<![^ ])(?:(?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)days)(?! ago))(?![^ ])",!0,!1),new A.ctW(v,u))
d.bS(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? (\\d{1,2}|other|second|third|couple of) (days?|weeks?|months?|years?))(?![^ ])",!0,!1),new A.cu5(v,new A.cut()))
D.dJR.aI(0,new A.csJ(d,"(?:repeats? |repeating |recurring |recurs )?",v))
d.bS(B.b("(?<![^ ])(?:% (?:, )?(?:(?:starting|starts|from|always|due|beginning|and) )*(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry)))(?![^ ])",!0,!1),new A.csK(e))
d.bS(B.b("(?<![^ ])(?:%(?: (?:and )?%)+)(?![^ ])",!0,!1),new A.csL())
v=new A.cu6()
d.bS(B.b("(?<![^ ])(?:"+("% (?:, )?(?:until|till|til|through|ending|ends)(?: the end of)?(?: in)? ("+w+")(?: (20\\d\\d))?")+")(?![^ ])",!0,!1),new A.csM(e,v))
d.bS(B.b("(?<![^ ])(?:% (?:until|till|til|through) (?:the end of )?(20\\d\\d))(?![^ ])",!0,!1),new A.csN(v))
d.bS(B.b("(?<![^ ])(?:% for (?:the next )?(\\d{1,2}) (months|years|weeks))(?![^ ])",!0,!1),new A.csO(e,v))},
czq:function czq(d){this.a=d},
czR:function czR(){},
czS:function czS(){},
czr:function czr(d){this.a=d},
czs:function czs(d){this.a=d},
czt:function czt(d){this.a=d},
czE:function czE(d,e,f){this.a=d
this.b=e
this.c=f},
czH:function czH(d,e){this.a=d
this.b=e},
czI:function czI(d,e,f){this.a=d
this.b=e
this.c=f},
czJ:function czJ(d,e){this.a=d
this.b=e},
czK:function czK(d){this.a=d},
czL:function czL(d){this.a=d},
czM:function czM(d){this.a=d},
czN:function czN(d,e){this.a=d
this.b=e},
czu:function czu(d,e){this.a=d
this.b=e},
czv:function czv(d){this.a=d},
czw:function czw(d){this.a=d},
czx:function czx(){},
czQ:function czQ(d){this.a=d},
czy:function czy(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
czz:function czz(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
czA:function czA(d){this.a=d},
czB:function czB(d,e){this.a=d
this.b=e},
czO:function czO(d,e,f){this.a=d
this.b=e
this.c=f},
czP:function czP(d){this.a=d},
czC:function czC(d){this.a=d},
czD:function czD(d){this.a=d},
czF:function czF(d){this.a=d},
czG:function czG(d,e,f){this.a=d
this.b=e
this.c=f},
cuk:function cuk(d){this.a=d},
cup:function cup(){},
cuu:function cuu(d){this.a=d},
cuA:function cuA(d){this.a=d},
csG:function csG(){},
cst:function cst(){},
cub:function cub(d,e){this.a=d
this.b=e},
csH:function csH(d){this.a=d},
csI:function csI(d){this.a=d},
csT:function csT(d){this.a=d},
ct3:function ct3(d){this.a=d},
cte:function cte(d){this.a=d},
ctp:function ctp(d,e){this.a=d
this.b=e},
ctA:function ctA(d,e){this.a=d
this.b=e},
ctL:function ctL(d,e){this.a=d
this.b=e},
ctW:function ctW(d,e){this.a=d
this.b=e},
cut:function cut(){},
cu5:function cu5(d,e){this.a=d
this.b=e},
csJ:function csJ(d,e,f){this.a=d
this.b=e
this.c=f},
css:function css(d,e){this.a=d
this.b=e},
csK:function csK(d){this.a=d},
csL:function csL(){},
csr:function csr(){},
cu6:function cu6(){},
csM:function csM(d,e){this.a=d
this.b=e},
csN:function csN(d){this.a=d},
csO:function csO(d,e){this.a=d
this.b=e},
ddb(d){return new B.il(A.eaP(d),x.D)},
eaP(d){return function(){var w=d
var v=0,u=1,t=[],s
return function $async$ddb(e,f,g){if(f===1){t.push(g)
v=u}for(;;)switch(v){case 0:v=2
return e.b=w,1
case 2:v=C.c.bI(w,"'s")?3:4
break
case 3:v=5
return e.b=C.c.O(w,0,w.length-2),1
case 5:case 4:v=C.c.bI(w,"s'")?6:7
break
case 6:v=8
return e.b=C.c.O(w,0,w.length-1),1
case 8:case 7:s=w.length
v=s>3&&C.c.bI(w,"s")&&!C.c.bI(w,"ss")?9:11
break
case 9:v=12
return e.b=C.c.O(w,0,s-1),1
case 12:v=C.c.bI(w,"es")?13:14
break
case 13:v=15
return e.b=C.c.O(w,0,s-2),1
case 15:case 14:v=C.c.bI(w,"ies")?16:17
break
case 16:v=18
return e.b=C.c.O(w,0,s-3)+"y",1
case 18:case 17:v=10
break
case 11:v=s>2?19:20
break
case 19:v=21
return e.b=w+"s",1
case 21:case 20:case 10:return 0
case 1:return e.c=t.at(-1),3}}}},
LO(d){var w,v,u
for(w=new B.mm(A.ddb(d).a());w.k();){v=w.b
u=$.F_().h(0,v)
if(u!=null)return u}return null},
da(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=B.c([],x.k)
for(w=0;v=a0.length,w<v;){if(a0[w].a!==D.ak){++w
continue}u=Math.min($.dVL(),v-w)
v=w>0
t=w-1
s=w===0
r=w>1
q=w-2
p=w+2
o=w+1
n=null
for(;;){if(!(u>0&&n==null))break
A:{m=C.b.aZ(a0,w,w+u)
if(C.b.A(m,new A.czU()))break A
l=B.z(m).i("au<1,i>")
k=new B.au(m,new A.czV(),l).aa(0," ")
j=v?a0[t].c:""
if(k==="tim")break A
if(k==="next"){i=B.b("^(?:at|from)$",!0,!1)
h=!0
if(!i.b.test(j))if(!(s&&a0.length>1&&a0[1].a===D.a_))i=s&&a0.length===1
else i=h
else i=h}else i=!1
if(!i){g=!1
if(k==="card"){if(j==="a"){if(r){i=B.b("^(?:with|on|by|via)$",!0,!1)
h=a0[q]
i=i.b.test(h.c)}else i=!1
i=!i}else i=g
g=i}}else g=!0
if(u===1){i=C.b.gE(m)
i=i.a===D.ak&&$.j_().j(0,i.c)&&!g}else i=!1
if(i)break A
if(k==="card"){l=C.b.gE(m)
i=$.F_().h(0,"birthday card")
i.toString
n=new A.qb(w,1,k,l.b,i)
break A}if(k==="boots"){i=B.b("^(?:new|of|for|winter|some|my|these|those|leather|rubber|snow|rain|work|cowboy|bought|got|two)$",!0,!1)
i=!i.b.test(j)}else i=!1
if(i){l=C.b.gE(m)
i=$.F_().h(0,"superdrug")
i.toString
n=new A.qb(w,1,k,l.b,i)
break A}i=B.b("^(?:pints?|bottles?|glass|glasses|bag|bowl|cup|pot|plate|shots?)$",!0,!1)
if(i.b.test(k)&&p<a0.length&&a0[o].c==="of"&&A.LO(a0[p].c)!=null)break A
if(k==="top"&&o<a0.length&&a0[o].c==="up")break A
f=A.LO(k)
if(f==null)break A
e=new B.au(m,new A.czW(),l).aa(0," ")
l=B.b("^(?:the|a|an|my|our)\\s+",!1,!1)
n=new A.qb(w,u,k,B.fT(e,l,"",0),f)}--u}if(n==null&&a0[w].c.length>=6)n=A.ec8(a0[w],w)
if(n==null)w=o
else{d.push(n)
w+=n.b}}return d},
ec8(d,e){var w,v
if(d.a===D.ak&&$.j_().j(0,d.c))return null
w=d.c
v=$.ecg.cH(w,new A.cnz(w))
return v==null?null:new A.qb(e,1,w,d.b,v)},
ddT(d,e){var w,v,u=d.length,t=e.length
if(u<t)return A.ddT(e,d)
w=0
for(;;){if(!(w<t&&d[w]===e[w]))break;++w}if(w===u)return!1
v=w+1
return u===t?C.c.a7(d,v)===C.c.a7(e,v):C.c.a7(d,v)===C.c.a7(e,w)},
nl(d,e,f){return new A.DS(d,B.b("^(?:"+e+")$",!0,!1),B.b("\\b(?:"+e+"|"+f+")",!0,!1))},
cUh(d){var w=B.B(d.toLowerCase(),"&","and"),v=B.b("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1)
return C.c.W(B.B(w,v," "))},
dZO(d){var w=d.length
return w>3&&C.c.bI(d,"s")&&!C.c.bI(d,"ss")?C.c.O(d,0,w-1):d},
xv(d){var w=C.c.bW(A.cUh(d),B.b("\\s+",!0,!1))
return new B.au(w,A.dfc(),B.z(w).i("au<1,i>")).aa(0," ")},
Gd(d,e){var w,v,u,t,s,r,q
if(d.length===0)return null
w=B.z(d).i("n<1>")
v=w.i("w.E")
u=B.x(new B.n(d,new A.aGx(),w),v)
t=B.x(new B.n(d,new A.aGy(),w),v)
w=new A.aGA()
v=new A.aGB()
if(t.length!==0){s=C.b.gE(t)
if(u.length===0)return s
r=A.d5P(u)
if(v.$1(s))q=w.$1(r)||v.$1(r)
else q=!1
if(q)return s
if(w.$1(s)&&v.$1(r))return s
w=s.e.a
if(w.length!==0)w=C.b.gE(w)===B.a3(r.e.a)&&D.eHU.j(0,C.b.gE(w))||D.eH1.j(0,r.c)
else w=!1
if(w)return s
return r}r=A.d5P(u)
if(v.$1(r))v=C.b.A(u,w)||C.b.A(e,new A.aGz())
else v=!1
if(v){w=B.a3(new B.n(u,w,B.z(u).i("n<1>")))
return w==null?r:w}return r},
d5P(d){var w=B.z(d).i("n<1>"),v=new B.n(d,new A.aGr(),w)
if(!v.ga3(0))return v.gE(0)
w=B.a3(new B.n(d,new A.aGs(),w))
return w==null?C.b.gE(d):w},
qb:function qb(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
czU:function czU(){},
czV:function czV(){},
czW:function czW(){},
cnz:function cnz(d){this.a=d},
DS:function DS(d,e,f){this.a=d
this.b=e
this.c=f},
aGp:function aGp(d){this.a=d
this.b=$},
aGq:function aGq(){},
aGC:function aGC(d){this.a=d},
aGD:function aGD(d){this.a=d},
aGE:function aGE(d){this.a=d},
aGt:function aGt(d,e){this.a=d
this.b=e},
aGu:function aGu(d){this.a=d},
aGv:function aGv(d){this.a=d},
aGw:function aGw(d){this.a=d},
aGx:function aGx(){},
aGy:function aGy(){},
aGA:function aGA(){},
aGB:function aGB(){},
aGz:function aGz(){},
aGr:function aGr(){},
aGs:function aGs(){},
edB(d){var w,v,u,t,s,r,q,p=d.h(0,2)
p.toString
w=B.ar(p,null)
p=d.h(0,3)
p.toString
v=B.ar(p,null)
u=d.h(0,1)
if(w===50&&v===50)return"in half"
if(u==null&&d.h(0,4)==null){if(w===7&&v===11)return"7-Eleven"
if(w===1&&v===2)return"half"
if(w<v&&v<=4){p=d.h(0,0)
p.toString
return p}}if(w<=12)t=$.dfa&&v<=12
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
return"on "+C.cd[s-1]+" "+r+p+q},
dfb(d){var w,v,u,t=null,s=B.ao(B.ao(d,$.dSt(),A.egg(),t),$.dU7(),new A.czY(),t),r=$.dJx(),q=B.ao(B.ao(B.ao(B.B(s,r,"a hundred"),$.dMx(),new A.czZ(),t),$.dP7(),new A.cA_(),t),$.dPD(),new A.cA0(),t)
for(s=$.dIL(),r=s.length,w=0;w<s.length;s.length===r||(0,B.o)(s),++w){v=s[w]
q=B.B(q,v.a,v.b)}for(s=$.dR0(),r=s.length,w=0;w<s.length;s.length===r||(0,B.o)(s),++w){v={}
u=s[w]
v.a=null
v.a=u.b
q=B.ao(q,u.a,new A.cA1(v),t)}return q},
czY:function czY(){},
czZ:function czZ(){},
cA_:function cA_(){},
cA0:function cA0(){},
cA1:function cA1(d){this.a=d},
cUi(d){var w=J.Mm(d)
C.b.ck(w,new A.aGG())
return new B.au(w,B.aw7(),B.z(w).i("au<1,i>")).aa(0,"|")},
xw(d){return B.b(d,!1,!1)},
cUj(d){var w=B.b("\\s+",!0,!1),v=B.B(d.toLowerCase(),w," ")
w=D.zb.h(0,v)
return w==null?$.awR().h(0,v):w},
d5S(d){var w,v,u
if(d==null)return null
w=C.c.bW(d.toLowerCase(),B.b("[\\s-]",!0,!1))
v=D.qc.h(0,C.b.gE(w))
v.toString
if(w.length<2)return v
u=D.qc.h(0,w[1])
u.toString
return v>=20&&u<10?v+u:null},
d5Q(d){var w=B.dg(C.c.F(B.B(d,",","")," ","."))
return C.h.a8((w==null?0:w)*100)},
dZQ(d){var w,v,u,t=$.dhQ().q(d)
if(t!=null){w=t.b[2]
w.toString
w=!E.EM(w)}else w=!0
if(w)return null
w=t.b
v=w[2]
v.toString
v=A.cUj(v)
v.toString
u=B.b("\\b(?:all|both|every)",!1,!1)
w=w[1]
w.toString
return new B.YC(u.b.test(w),v)},
d5R(d,e){var w=C.e.S(d,100)===0&&!E.cYY(E.wQ(e).a)?0:2
return C.h.ao(d/100,w)+" dollars"},
dZR(d){var w,v,u,t=null,s={},r=B.c([],x.f),q=B.ao(d,$.dhW(),new A.aGN(),t)
s.a=q
q=B.ao(q,$.dhR(),new A.aGO(),t)
s.a=q
w=new A.aGU(r)
q=B.ao(B.ao(q,$.d_k(),new A.aGP(w),t),$.dhP(),new A.aGQ(w),t)
s.a=q
q=B.ao(q,$.d_l(),new A.aGR(s,r),t)
s.a=q
q=B.ao(q,$.dhS(),new A.aGS(r),t)
s.a=q
v=$.dhT().q(q)
w=!1
if(r.length===0)if(v!=null){w=v.b[1]
w.toString
w=E.EM(w)}if(w){w=v.b
u=w[1]
u.toString
u=A.cUj(u)
u.toString
r.push(new B.d(0,u))
s.a="dollars "+B.e(w[2])}if(r.length===0)return t
if(C.b.aJ(r,new A.aGT()))return t
return new A.aGF(s.a,r)},
dZP(d,e){var w,v,u,t,s,r,q,p,o,n,m,l
for(w=e.a,v=x.a,u=B.bg(w,0,v),t=J.Z(u.a),u=u.b,s=new B.bO(t,u);s.k();){r=s.c
r=r>=0?new B.d(u+r,t.gu()):B.a4(B.aV())
q=r.a
p=r.b
if(p.ch!=null||q>=d.length)continue
o=d[q]
r=o.ch
if(r!=null&&o.c===p.c)p.ch=r}u=B.c([],x.m)
for(v=B.bg(d,0,v),t=J.Z(v.a),v=v.b,s=new B.bO(t,v),r=J.al(w);s.k();){n=s.c
n=n>=0?new B.d(v+n,t.gu()):B.a4(B.aV())
q=n.a
o=n.b
if(o.ch!=null&&q<r.gt(w)&&Math.abs(r.h(w,q).a)<Math.abs(o.a)){n=o.ch
n.toString
u.push(new B.d(n,Math.abs(o.a)-Math.abs(r.h(w,q).a)))}}if(u.length!==1)return
w=J.bJ(e.b,new A.aGI())
m=B.x(w,w.$ti.i("w.E"))
if(C.b.cb(m,0,new A.aGJ(),x.S)===C.b.gT(u).b)for(w=m.length,l=0;l<m.length;m.length===w||(0,B.o)(m),++l)m[l].ch=C.b.gT(u).a},
aGF:function aGF(d,e){this.a=d
this.b=e},
aGG:function aGG(){},
aGN:function aGN(){},
aGO:function aGO(){},
aGU:function aGU(d){this.a=d},
aGP:function aGP(d){this.a=d},
aGQ:function aGQ(d){this.a=d},
aGR:function aGR(d,e){this.a=d
this.b=e},
aGS:function aGS(d){this.a=d},
aGT:function aGT(){},
aGK:function aGK(d){this.a=d},
aGL:function aGL(d){this.a=d},
aGM:function aGM(){},
aGH:function aGH(d){this.a=d},
aGI:function aGI(){},
aGJ:function aGJ(){},
zC(d,e,f,g){return new A.aqw(d,e,f,g,B.c([],x.R),B.H(x.a))},
zD(d){return B.b(d,!1,!1)},
e7C(d,e){var w,v,u
for(w=e-1;w>=0;--w){v=d[w]
u=v.a
if(u===D.a_||u===D.bW||v.c==="and")return!1
if(u===D.ak){v=$.j_().j(0,v.c)
v=!v}else v=!1
if(v)return!0}return!1},
cXu(d){return C.c.W(new B.au(B.c(d.b.split(" "),x.s),new A.c40(),x.C).aa(0," "))},
Ly(d){var w,v,u,t,s=d.c.toLowerCase(),r=B.H(x.N)
if(s.length!==0)r.D(0,s)
for(w=s.split(" "),v=w.length,u=0;u<v;++u){t=w[u]
if(t.length>2&&!$.j_().j(0,t))r.D(0,t)}w=d.y
if(w!=null)r.D(0,w.toLowerCase())
return r},
e6l(c4,c5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=null
c5.bS(B.b("(?<![^ ])(?:the (?:very )?(?:(top|bottom) one|one (?:at|on|right at) the (?:very )?(top|bottom)))(?![^ ])",!0,!1),new A.bGI())
w=B.b("^(?:(?:no|please|and|,) )*(?:put|add|bring) (?:the )?(.+?) back(?: in)?(?: please)?$",!0,!1).q(c5.gc_())
if(w!=null){v=B.aB(J.bJ(c4.b,new A.bGJ(w)))
if(v!=null){v.e=!0
c4.r.D(0,v)
return!0}}u=c4.b
t=J.bJ(u,new A.bGK())
s=B.x(t,t.$ti.i("w.E"))
if(s.length===0)return!1
A.e6n(c4,c5,s)
t=c5.gc_()
r=B.b(" [.,](?= |$)",!0,!1)
q=C.c.W(C.c.F(B.B(t,r,""),$.d1O(),""))
t=c5.a
r=B.z(t).i("n<1>")
p=B.x(new B.n(t,new A.bGV(),r),r.i("w.E"))
t=B.z(s).i("n<1>")
o=B.aB(new B.n(s,new A.bH2(),t))
if(o==null)o=C.b.gG(s)
r=c5.a
n=new A.zg(c4,u,r,"!!",!1)
m=new A.bHa(n)
l=new A.bH9(n,c4)
k=o.z
j=!1
if(k!=null)if(p.length===1)if(C.b.gG(r).a===D.ak){r=B.b("\\$?\\d+ (?:too|also|as well)$",!0,!1)
r=r.b.test(q)}else r=j
else r=j
else r=j
if(r){r=B.c([],x.U)
for(j=c5.a,i=j.length,h=0;h<j.length;j.length===i||(0,B.o)(j),++h){g=j[h]
if(g.a===D.ak)r.push(g)}f=c4.a.pc(r).a
r=f==null
j=r?c3:f.a
if(j==o.b)if(r)r=o.c.length!==0&&A.da(c5.a).length!==0
else r=!0
else r=!1
if(r){u=c5.a
e=B.c(u.slice(0),B.z(u))
e.pop()
C.b.cK(e,new A.bH3())
c4.a8b(e)
for(u=c4.f,t=u.length,h=0;h<t;++h){v=u[h]
v.z=k
v.d=o.d}return!0}}r=!1
if(p.length>1)if(!(o.x!=null&&o.w!=null)){r=B.b("^(?:make|split|turn|divide)\\b",!0,!1)
r=r.b.test(q)}if(r){d=c4.fe(p[p.length-2],n.mm(o))
a0=c4.fe(C.b.gG(p),n.mm(o))
if(d+a0===Math.abs(o.a)){v=o.aT()
v.db=null
v.bq(a0)
c4.f.push(v)
return l.$2(B.c([o],x.R),new A.bH4(d))}}if(A.e6k(c4,c5.gc_(),q,p,o,n,l))return!0
r=p.length
if(r===0)return A.e6m(c4,q,c5,s,o,n,l)
j=!1
if(o.z!=null)if(r===1){r=B.b("^(?:(?:it|that|which|price|the price)(?:'s|'ll be| will be| is| goes)? )?(?:going |goes |go )?(?:(?:up|down) )?(?:to )?(?:be )?(?:\\$?\\d+ .*\\b(?:from|starting|as of|in|next)\\b|(?:from|starting|as of|in|next)\\b.* \\$?\\d+$)",!0,!1)
if(r.b.test(q)){r=B.b("\\b(?:january|february|march|april|may|june|july|august|september|october|november|december|next (?:month|year))\\b",!0,!1)
r=r.b.test(q)}else r=j}else r=j
else r=j
if(r)return!0
if(p.length===1){a1=C.b.gT(p)
a2=new A.bHb(c4,a1,n)
t=B.b("^(?:(?:better|make|let's|say|call|take|i think|i guess|maybe|perhaps|probably|possibly|it|that|might|may|could|must|have|been|be|was|is|it's|more|like|closer|to|actually|rather) )+\\$?\\d+$",!0,!1)
r=!1
if(t.b.test(q)){t=B.b("perhaps|say|call|take|have been|more like|closer to|better|maybe|might|probably|possibly",!0,!1)
if(t.b.test(q))t=!(o.x!=null&&o.w!=null)
else t=r}else t=r
if(t)return l.$2(B.c([o],x.R),new A.bH5(a2))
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
return l.$2(B.c([o],x.R),new A.bH6(a3,a4,a5))}t=B.b("^\\$?\\d+ off(?: with (?:a |the |my )?(?:coupon|voucher|discount|code|app))?$",!0,!1)
if(t.b.test(q)){a4=c4.fe(a1,D.cl)
if(a4<Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bH7(a4))}t=B.b("^(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))?(?: (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking|reimburses|is reimbursing|refunds)|(?:'s| is) chipping in)|(?:he|she|they)(?:'s|'re|'ll| is| are| will)? (?:giving|gives?|gave|paying|pays?|owes?|sending|sends?) me) \\$?\\d+(?: back)?(?: (?:of|for|towards) (?:it|that))?$",!0,!1)
if(t.b.test(q))t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){a4=c4.fe(a1,D.cl)
if(a4<Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bH8(a4))}if(B.b("^\\$?\\d+ (?:(?:is|are|was|were) for|goes to|go to|is going to) (?:my |the )?([a-z]+)$",!0,!1).q(q)!=null)t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){a6=C.b.kO(c5.a,new A.bGL())
a7=n.YC("of that $1 for "+a6.c,o)
if(a7!=null){c4.r.C(0,a7.a)
u=B.c([],x.R)
for(t=a7.b,r=t.length,j=a6.b,i=j.length===0,h=0;h<t.length;t.length===r||(0,B.o)(t),++h){v=t[h]
v.c=i?j:j[0].toUpperCase()+C.c.a7(j,1)
if(v.b==null)v.b=o.b
u.push(v)}C.b.C(c4.f,u)
return!0}}a8=c4.fe(a1,D.cl)
t=B.b("^(?:(?:i|we|they|then|just) )*(?:(?:got|get|getting) \\$?\\d+ (?:back|refunded)|(?:gave|refunded) (?:me |us )?\\$?\\d+(?: back)?|\\$?\\d+ (?:was |were )?refunded)(?: (?:on|for|from) (?:it|that))?$",!0,!1)
r=!1
if(t.b.test(q)){t=o.a
if(t<0)t=!(o.x!=null&&o.w!=null)&&a8<Math.abs(t)
else t=r}else t=r
if(t)return l.$2(B.c([o],x.R),new A.bGM(a8))
t=B.b("^(?:(?:they|it|that|those) )?(?:was |were |is |are )?(?:(?:originally|normally|usually|reduced from|down from|on sale from|marked down from|instead of) \\$?\\d+|\\$?\\d+ (?:originally|normally|usually|before(?: the sale)?))$",!0,!1)
if(t.b.test(q))return!0
t=B.b("^(?:add|put|plus) (?:another )?\\$?\\d+ (?:more )?(?:on top|on it|on that|to it|to that)$",!0,!1)
if(t.b.test(q)){a4=c4.fe(a1,D.cl)
return l.$2(B.c([o],x.R),new A.bGN(a4))}t=B.b("^i (?:only |just )+paid \\$?\\d+(?: of (?:it|that|them))?$",!0,!1)
if(t.b.test(q)&&a2.$1(o)<Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bGO(a2))
t=B.b("^(?:times|x) \\$?\\d+$",!0,!1)
r=!1
if(t.b.test(q)){t=a1.e
j=t==null
if((j?0:t)>1)t=(j?0:t)<30
else t=r}else t=r
if(t)return l.$2(B.c([o],x.R),new A.bGP(a1))
t=B.b("^(?:minus|less) \\$?\\d+ (?:in |of |from )?(?:[a-z]+ )?(?:points|cash ?back|rewards?|bonus|voucher|coupon|discount|deposit)$",!0,!1)
if(t.b.test(q)&&c4.fe(a1,D.cl)<Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bGQ(c4,a1))
a9=B.b("^(minus|less|plus|add|with) (?:a |an )?(\\d{1,2}) percent(?: (?:tip|extra|more|off|discount))?$",!0,!1).q(q)
if(a9!=null)t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){u=a9.b[2]
u.toString
b0=B.ar(u,c3)
u=B.b("minus|less",!0,!1)
u=u.b.test(q)
return l.$2(B.c([o],x.R),new A.bGR(b0,!u,q))}b1=B.b("(\\d{1,2}) percent (?:off|discount|less|cheaper|reduction)",!0,!1).q(q)
if(b1!=null){u=b1.b
t=u[1]
t.toString
a9=B.ar(t,c3)
u=m.$1(C.c.O(q,0,u.index))
return l.$2(B.c([u==null?o:u],x.R),new A.bGS(a9))}b2=B.b("^(?:(?:that|it|there|they|those) (?:was|were)|i (?:had|got|bought)|make (?:that|it)) (\\d) of (?:them|those|these)$",!0,!1).q(q)
if(b2!=null){u=b2.b[1]
u.toString
b0=B.ar(u,c3)
return l.$2(B.c([o],x.R),new A.bGT(b0))}t=B.b("\\b(?:bank|receipt|statement|bill|app|email|invoice)(?: here)? (?:says|said|shows|showed|has|reads|is|was)\\b|\\b(?:receipt|statement)\\b",!0,!1)
if(t.b.test(q)){v=m.$1(q)
return l.$2(B.c([v==null?o:v],x.R),new A.bGU(a2))}t=B.b("^(?:with|including|incl) (?:the |a )?tip(?: (?:it was|it's|that's|that was|it came to))? \\$?\\d+$",!0,!1)
if(t.b.test(q)){a4=a2.$1(o)
if(a4>Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bGW(a4))}b3=B.b("^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]* (?:pays|paid|is paying|will pay|covers|owes me|gives me|gave me|chipped in|is giving me) \\$?\\d+ (?:of|for|towards|toward|on) (.+)$",!0,!1).q(q)
if(b3!=null){t=b3.b
r=t[1]
r.toString
if(new A.bHc().$1(r))v=o
else{t=t[1]
t.toString
v=m.$1(t)}a4=c4.fe(a1,D.cl)
if(v!=null&&a4<Math.abs(v.a))return l.$2(B.c([v],x.R),new A.bGX(a4))}t=B.b("^ref(?: also)? (?:included|includes|contained|contains|has|had)(?: also)? (.+)$",!0,!1)
r=n.rJ(q)
r=r==null?c3:r.b
if(t.q(r==null?"":r)!=null){t=m.$1(q)
t.toString
b4=A.Ly(t)
r=B.c([a1,D.akD,D.akA],x.U)
for(j=c5.a,i=j.length,h=0;h<j.length;j.length===i||(0,B.o)(j),++h){g=j[h]
b5=!1
if(g.a===D.ak){b6=g.c
if(!b4.j(0,b6)){b5=B.b("^(?:also|includ|contain|has|had)",!0,!1)
b5=!b5.b.test(b6)}}if(b5)r.push(g)}a7=new A.zg(c4,u,r,"",!1).YC(new A.q9(r).gc_(),t)
if(a7!=null){c4.r.C(0,a7.a)
C.b.C(c4.f,a7.b)
return!0}}return!1}r=B.b("^(?:(?:it (?:was|is) |it's )?not|(?:it|that) (?:wasn't|isn't)) \\$?\\d+ (?:earlier |before |though )?(?:but|it was|it's|that was) \\$?\\d+$",!0,!1)
b7=r.b.test(q)
if(b7){v=B.aB(new B.n(s,new A.bGY(c4,p,n),t))
if(v!=null)return l.$2(B.c([v],x.R),new A.bGZ(c4,p,n))}r=!1
if(b7){j=p[0].e
if((j==null?999:j)<100){r=p[1].e
r=(r==null?999:r)<100}}if(r){v=B.aB(new B.n(s,new A.bH_(p),t))
if(v!=null)return l.$2(B.c([v],x.R),new A.bH0(p))}t=s.length
r=p.length
if(t===r){b8=B.D(x.a,x.F)
for(b9=0,h=0;h<p.length;p.length===r||(0,B.o)(p),++h){a1=p[h]
c0=C.b.by(c5.a,a1)
t=new A.q9(C.b.aZ(c5.a,b9,c0)).gc_()
j=B.b("(?:^| )[.,](?= |$)",!0,!1)
t=B.B(t,j,"")
j=$.d1O()
c1=C.c.W(B.fT(t,j,"",0))
c2=new A.zg(c4,u,c5.a,"!!",!1).rJ(c1)
t=!0
if(c2!=null)if(c2.a.length===1){t=B.b("^ref(?: (?:was|is|were))?$",!0,!1)
j=c2.b
t=!t.b.test(j)}if(t)return!1
b8.m(0,C.b.gT(c2.a),a1)
b9=c0+1}if(b8.a!==s.length||b9!==c5.a.length)return!1
u=b8.$ti.i("b4<1>")
u=B.x(new B.b4(b8,u),u.i("w.E"))
return l.$2(u,new A.bH1(c4,b8,n))}return!1},
e6n(d,e,f){var w,v,u,t,s,r,q,p=new A.bHE(f)
e.bS(B.b("(?<![^ ])(?:(?:the one (?:from|on|of) (?:the )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))|((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))'s(?: one)?))(?![^ ])",!0,!1),new A.bHw(d,p))
e.bS(B.b("(?<![^ ])(?:the (?:(cash|paypal|card) one|one (?:(?:i )?paid )?(?:in|with|by|from) (cash|paypal|card)))(?![^ ])",!0,!1),new A.bHx(d,p))
w=B.z(f).i("n<1>")
v=B.x(new B.n(f,new A.bHy(),w),w.i("w.E"))
w=!1
if(v.length===1)if(C.b.gT(v).c.length!==0){w=B.b("^(?:(?:and|but) )*the (?:others|other ones|rest|other \\d) [a-z^@]",!0,!1)
u=e.gc_()
w=w.b.test(u)}if(w){t=C.b.dk(e.a,new A.bHz())+2
w=e.a[t]
if(w.c==="ones"||w.a===D.a_)++t
w=B.c([D.akC],x.U)
C.b.C(w,C.b.dE(e.a,t))
w.push(D.Fn)
for(u=C.b.gT(v).c.split(" "),s=u.length,r=0;r<s;++r){q=u[r]
w.push(A.oM(q,q.toLowerCase()))}e.a=w}if(f.length>1)e.bS(B.b("(?<![^ ])(?:(?:those|these|the) 2(?: of them)?(?= (?:was|were|are|in|with|by|on|from)|$))(?![^ ])",!0,!1),new A.bHA(f))
e.bS(B.b("(?<![^ ])(?:the (?:first|last) 2(?= |$))(?![^ ])",!0,!1),new A.bHB())
e.bS(B.b("(?<![^ ])(?:the one (?:right |just )?(before|after) (?:the |my )?([a-z][^ ]*))(?![^ ])",!0,!1),new A.bHC(f))
e.bS(B.b("(?<![^ ])(?:(?:everything|all) (?:but|except|apart from|besides)(?: for)? (?:the |my )?[a-z][^ ]*(?: [a-z][^ ]*)? (?:was|were) .+)(?![^ ])",!0,!1),new A.bHD())},
e6k(a5,a6,a7,a8,a9,b0,b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=new A.bGH(b0),a4=a8.length
if(a4===0){a4=B.b("(?:^|[ .,])no [a-z]",!0,!1)
if(a4.b.test(a6)&&J.q(a3.$1(a7),a9))return b1.$2(B.c([a9],x.R),new A.bGq())
w=B.b("^round (?:up )?(.+?)(?: up)?$",!0,!1).q(a7)
if(w!=null){v=a3.$1(w.b[1])
if(v==null)return!1
return b1.$2(B.c([v],x.R),new A.bGr())}u=B.b("^(.+?) (?:(?:got|was|is|were|has been) )?(?:cancell?ed|called off|postponed|can go|should go|has to go)$|^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]*(?:'s| is| will| are)? (?:paying|pays|pay|giving|gives) (?:me|it) back for (.+)$",!0,!1).q(a7)
if(u!=null){a4=u.b
t=a4[1]
v=a3.$1(t==null?a4[2]:t)
if(v==null)return!1
return b1.$2(B.c([v],x.R),new A.bGs())}s=B.b("\\b(?:points|vouchers?|coupons?|discount)\\b.* (?:at|from|for|on) (.+)$",!0,!1).q(a7)
if(s!=null){v=a3.$1(s.b[1])
if(v==null)return!1
for(a4=J.Z(a5.b);a4.k();){t=a4.gu()
t.dy=t===v}return!0}a4=B.b("^(.+?) (?:is|was|looks) (?:wrong|incorrect|not right|off)$|^(?:i'm |i am )?not sure about (.+)$",!0,!1)
t=B.b("!+",!0,!1)
r=a4.q(B.B(a7,t,"wrong"))
if(r!=null){a4=r.b
t=a4[1]
v=a3.$1(t==null?a4[2]:t)
if(v==null)return!1
for(a4=J.Z(a5.b);a4.k();){t=a4.gu()
t.dy=t===v}return!0}q=B.b("^(?:swap|switch) (.+?) (?:and|with) (.+)$|^(.+?) and (.+?) (?:are |were |got )?(?:swapped|switched|mixed up|the wrong way round)$",!0,!1).q(a7)
if(q!=null){a4=q.b
t=a4[1]
p=a3.$1(t==null?a4[3]:t)
t=a4[2]
o=a3.$1(t==null?a4[4]:t)
if(p==null||o==null||p===o)return!1
a4=p.a
t=o.a
return b1.$2(B.c([p,o],x.R),new A.bGz(p,Math.abs(t),Math.abs(a4)))}return!1}if(a4===2){a4=B.b("^(?:(?:i'm|i am) )?not sure (?:if|whether) .*\\bor\\b",!0,!1)
if(a4.b.test(a7)){for(a4=J.Z(a5.b);a4.k();){t=a4.gu()
t.dy=t===a9}return!0}a4=B.b("^(?:the )?\\$?\\d+ (?:was|were|is|should be|should have been) (?:actually |really )?\\$?\\d+$",!0,!1)
if(!a4.b.test(a7))return!1
v=B.aB(J.bJ(a5.b,new A.bGA(a5,a8,b0)))
if(v==null)return!1
return b1.$2(B.c([v],x.R),new A.bGB(a5,a8,b0))}if(a4!==1)return!1
n=C.b.gT(a8)
m=B.b("^(.+?) (?:was )?\\$?\\d+ (?:actually|instead|rather|sorry|not \\$?\\d+)$",!0,!1).q(a7)
if(m!=null){v=a3.$1(m.b[1])
if(v==null)return!1
return b1.$2(B.c([v],x.R),new A.bGC(a5,n,b0))}a4=$.dBr()
if(a4.b.test(a7)&&a5.fe(n,D.cl)<Math.abs(a9.a))return!0
a4=J.bJ(a5.b,new A.bGD())
l=B.x(a4,a4.$ti.i("w.E"))
if(l.length>1){a4=B.b("\\b(?:total|makes|altogether|in all|all together|comes to|sum)\\b",!0,!1)
a4=a4.b.test(a7)&&C.b.cb(l,0,new A.bGE(),x.S)===a5.fe(n,D.cl)}else a4=!1
if(a4)return!0
a4=B.b("^(?:(?:yeah|yes|yep|i think|i guess|it was|it's|was|that's right|right|correct) )+\\$?\\d+$",!0,!1)
if(a4.b.test(a7)&&a5.fe(n,b0.mm(a9))===Math.abs(a9.a))return!0
a4=B.b("^(?:everyone|everybody|each of us|we each|we all|we) (?:paid|pays|put in|owes?|chipped in)\\b.*\\$?\\d+(?: each| per person| per head)?$",!0,!1)
if(a4.b.test(a7)){a4=B.b("\\b(?:everyone|everybody|each)\\b",!0,!1)
a4=a4.b.test(a7)}else a4=!1
if(a4){k=a5.fe(n,b0.mm(a9))
if(k<Math.abs(a9.a))return b1.$2(B.c([a9],x.R),new A.bGF(k))}a4=B.b("^(?:(?:per|a|each) (?:person|head)|each|apiece)\\b.* \\$?\\d+(?: of us| people)$",!0,!1)
if(a4.b.test(a7)){j=n.e
if(j==null)j=0
if(j<2||j>30)return!1
return b1.$2(B.c([a9],x.R),new A.bGG(j))}a4=B.b("^(?:(?:add|put) )?\\$?\\d+ (?:more |extra )?(?:to|on|on top of|for) (?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)$|^(?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)(?: (?:was|were|is|are|cost|costs))? \\$?\\d+ (?:more|extra|more expensive|higher)$",!0,!1)
w=a4.b.test(a7)
a4=B.b("^(?:take|knock) \\$?\\d+ (?:off|from)(?: of)? (?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)$|^(?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)(?: (?:was|were|is|are|cost|costs))? \\$?\\d+ (?:less|cheaper|lower)$",!0,!1)
i=a4.b.test(a7)
if(w||i){k=a5.fe(n,D.cl)
if(i&&C.b.A(l,new A.bGt(k)))return!1
return b1.$2(l,new A.bGu(w,k))}a4=B.b("^(?:(?:there|we) (?:were|are) )?\\$?\\d+ of us\\b.*\\b(?:split|shared?|each|evenly|equally)\\b",!0,!1)
if(a4.b.test(a7)){j=n.e
if(j==null)j=0
if(j<2||j>30)return!1
return b1.$2(B.c([a9],x.R),new A.bGv(j))}h=B.b("^(?:split|divide|share) (.+?) (?:(?:by|in|into|between|among) \\$?(\\d+)(?: ways| people)?|\\$?(\\d+) ways)$",!0,!1).q(a7)
if(h!=null){v=a3.$1(h.b[1])
j=n.e
if(j==null)j=0
if(v==null||j<2||j>30)return!1
return b1.$2(B.c([v],x.R),new A.bGw(j))}g=B.b("^(.+?) with (?:the )?tip(?: was| is)? \\$?\\d+$",!0,!1).q(a7)
if(g!=null){v=a3.$1(g.b[1])
if(v==null)return!1
k=a5.fe(n,b0.mm(v))
f=Math.abs(v.a)
if(k<=f||k>f*1.6)return!1
return b1.$2(B.c([v],x.R),new A.bGx(k,f))}k=a5.fe(n,D.cl)
e=B.b("^(?:(?:i|we|they) )?(?:got |get )?\\$?\\d+ back (?:from|on|for) (.+)$|^(.+?) (?:refunded|gave)(?: me)? \\$?\\d+(?: back)?$|^(?:take|knock|deduct) \\$?\\d+ (?:off|from)(?: of)? (.+)$|^(.+?) (?:minus|less) \\$?\\d+$|^(.+?) (?:was|is|were) \\$?\\d+ (?:less|cheaper)$",!0,!1).q(a7)
d=B.b("^(?:add|put) (?:a |another |an extra )?\\$?\\d+ (?:more )?(?:(?:as a )?tip )?(?:to|on|on top of) (.+)$|^(.+?) plus \\$?\\d+$|^(.+?) (?:was|is|were) \\$?\\d+ (?:more|more expensive)$",!0,!1).q(a7)
a4=e==null
a0=a4?d:e
if(a0==null)return!1
t=B.c([],x.q)
for(a1=a0.b,a2=1;a2<=a1.length-1;++a2)t.push(a1[a2])
v=a3.$1(B.a3(new B.i2(t,x.X)))
if(v!=null)a4=!a4&&k>=Math.abs(v.a)
else a4=!0
if(a4)return!1
return b1.$2(B.c([v],x.R),new A.bGy(a7,k,e))},
e6m(a1,a2,a3,a4,a5,a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=B.b("^(?:both(?: of them)?|all(?: of (?:them|it|that))?|everything)(?: (?:is|are|was|were|as|for|count as|under|in))? ([a-z][a-z &]+)$",!0,!1).q(a2)
if(a0==null)w=null
else{v=a1.a.gj1()
u=a0.b[1]
u.toString
w=v.nv(u)}if(w!=null)return a7.$2(new B.n(a4,new A.bHd(),B.z(a4).i("n<1>")),new A.bHe(w))
if(B.b("^(?:the )?same(?: (?:amount|price|thing|again))?(?: again)? (?:at|for|on|with) (.+)$",!0,!1).q(a2)!=null){t=C.b.hO(a3.a,new A.bHf())
v=B.c([],x.U)
for(u=a3.a,u=B.b9(u,t+1,null,B.z(u).c),s=u.$ti,u=new B.b0(u,u.gt(0),s.i("b0<aK.E>")),s=s.i("aK.E");u.k();){r=u.d
if(r==null)r=s.a(r)
if(r.a===D.ak)v.push(r)}q=a1.a.pc(v)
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
if(v.b.test(a2)){v=a6.rJ(a2)
o=v==null?null:B.aB(v.a)
v=B.x(a3.a,x.F)
n=new A.q9(v)
v=a1.d
A.a1V(n,v,!1)
u=n.a
m=B.a3(new B.n(u,new A.bHj(),B.z(u).i("n<1>")))
if(o!=null&&m!=null){u=o.aT()
u.db=null
u.oP(m.w,v)
a1.f.push(u)
return!0}}v=B.b("^(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))? (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking)(?: for)?(?: (?:that|it|all of it|all of that|everything|the lot|the whole thing|the bill|them|those|both))?(?: for me)?|(?:(?:it|that|this|they|both)(?:'s| is| was| goes| went|'re| are| were)? )?(?:on|(?:paid|covered|paid for) by|being paid by) (?:(?:my|the|our) )?(?:company|boss|work|office|employer|firm|landlord|landlady|insurance|insurer|house|parents|mum|mom|dad|mother|father|sister|brother|girlfriend|boyfriend|wife|husband|partner|friend|roommate|flatmate|grandma|grandpa|aunt|uncle|family)|(?:(?:it|that|this)(?:'s| is| was) )?(?!(?:it|that|this) )[a-z]+'s treat)$",!0,!1)
l=v.b.test(a2)
v=B.b("^(?:i )?(?:sent|returned|took) (?:it|that|them)(?: back)?$",!0,!1)
if(v.b.test(a2))v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v)return a7.$2(B.c([a5],x.R),new A.bHk())
if(l)v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v){v=B.b("\\b(?:everything|both|them|those|they|the lot)\\b",!0,!1)
v=v.b.test(a2)?new B.n(a4,new A.bHl(),B.z(a4).i("n<1>")):B.c([a5],x.R)
return a7.$2(v,new A.bHm())}k=B.b("^(.+?) (?:is |was |were |got )?(?:being )?(?:paid|paid for|covered) by (?:(?:my|the|our) )?(?:company|boss|work|office|employer|firm|landlord|landlady|insurance|insurer|house|parents|mum|mom|dad|mother|father|sister|brother|girlfriend|boyfriend|wife|husband|partner|friend|roommate|flatmate|grandma|grandpa|aunt|uncle|family)$",!0,!1).q(a2)
if(k!=null){v=k.b[1]
v.toString
j=a6.rJ(v)
if(j!=null&&j.b==="ref")return a7.$2(j.a,new A.bHn())}i=B.b("^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]* (?:pays|paid|is paying|will pay|covers|covered|is covering|got)(?: for)? (?:the |that |my )*(.+)$",!0,!1).q(a2)
if(i!=null){v=i.b[1]
v.toString
j=a6.rJ(v)
if(j!=null&&j.b==="ref")return a7.$2(j.a,new A.bHo())}v=a4.length
if(v<2)return!1
h=a4[v-2]
v=B.b("^(?:that one |that |same |it )?(?:too|also|as well)$",!0,!1)
if(v.b.test(a2)&&h.z!=null&&C.b.gG(a4).z==null)return a7.$2(B.c([C.b.gG(a4)],x.R),new A.bHp(h))
g=B.b("^(?:(?:put|add|book|lump|count|log) (?:them|those|these|it|that|all|everything)(?: all)? together|(?:combine|merge|sum up) (?:them|those|these|it|that|all|everything)(?: all)?)(?: (?:as|into) (?:one )?(.+))?$",!0,!1).q(a2)
if(g!=null&&C.b.aJ(a4,new A.bHq())){f=C.b.cb(a4,0,new A.bHg(),x.S)
v=g.b[1]
if(v==null)v=""
return a7.$2(a4,new A.bHh(a4,f,C.c.F(v,B.b("^(?:one |the |a )?(?:entry|booking|expense|purchase|amount)$",!0,!1),"")))}v=!1
if(!(a5.x!=null&&a5.w!=null)){u=B.b("^(?:(?:it|that)(?:'s| was| is) |(?:swap|switch) (?:them|those|the)(?: two| amounts)?|i (?:mixed|got) (?:them|those) (?:mixed )?up)?(?:the )?(?:(?:other way (?:a)?round|reversed?|vice versa|swapped|mixed up))?$",!0,!1)
if(u.b.test(a2)){v=B.b("round|revers|versa|swap|switch|mix",!0,!1)
v=v.b.test(a2)}}if(v){e=a4[a4.length-2]
d=C.b.gG(a4)
v=e.a
u=d.a
return a7.$2(B.c([e,d],x.R),new A.bHi(e,Math.abs(u),Math.abs(v)))}return!1},
e6o(d,e){var w,v,u=new A.bHW(),t=new A.bHX(d,e)
e.bS(B.b("(?<![^ ])(?:(\\$?\\d+) (?:, )?(?:instead of|on sale from|reduced from|down from|marked down from) \\$?\\d+)(?![^ ])",!0,!1),new A.bHK())
e.bS(B.b("(?<![^ ])(?:(\\$?\\d+) (?:, )?(?:including|incl|inclusive of) (?:the |a )?(?:bottle )?(?:deposit|tax|vat|shipping|delivery|bags?|service)(?: of)? \\$?\\d+)(?![^ ])",!0,!1),new A.bHL())
e.bS(B.b("(?<![^ ])(?:(\\$?\\d+) (?:times|x) (\\d{1,2})(?= [a-z]|$))(?![^ ])",!0,!1),new A.bHM(u,t))
e.bS(B.b("(?<![^ ])(?:(\\$?\\d+) (minus|less|plus) (\\d{1,2}) percent(?: (?:tip|off|discount))?)(?![^ ])",!0,!1),new A.bHO(t,u))
e.bS(B.b("(?<![^ ])(?:(\\$?\\d+) (?:minus|less) (?:the |a )?(?:(?:bottle )?(?:deposit|discount|coupon|voucher) )?(\\$?\\d+)(?: (?:for )?(?:the )?(?:bottle )?(?:deposit|discount|coupon|voucher|refund))?)(?![^ ])",!0,!1),new A.bHP(t,d,u))
e.bS(B.b("(?<![^ ])(?:(\\$?\\d+) (?:per person|per head|a head|each|apiece) (?:for|times) (\\d{1,2})(?: (?:people|persons|of us|adults|kids|friends))?)(?![^ ])",!0,!1),new A.bHQ(u,t))
e.bS(B.b("(?<![^ ])(?:(\\$?\\d+) (?:per|a|an|each|every) (km|kilometer|kilometre|mile|litre|liter|gallon|night|hour|day|kilo)(?: (?:,|for|and|times|at|it was))* (\\d{1,3}) (?:km|kilometer|kilometre|mile|litre|liter|gallon|night|hour|day|kilo)s?)(?![^ ])",!0,!1),new A.bHR(u,d))
e.bS(B.b("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){1,4})at (\\$?\\d+)(?: each)?)(?![^ ])",!0,!1),new A.bHS(u,t))
w=e.a
if(new B.n(w,new A.bHT(),B.z(w).i("n<1>")).gt(0)===2){w=B.b("\\bfor (?:everyone|everybody|all of us|us all|the (?:whole )?(?:group|table))\\b",!0,!1)
v=e.gc_()
w=w.b.test(v)}else w=!1
if(w){w={}
w.a=null
e.bS(B.b("(?<![^ ])(?:(?:(?:,|and|but|so|then) )*(?:i|i'm|i am|we|we're|they|they'll|[a-z][^ ]*)(?: (?:will|get|getting|gets|give|gives|gave|pay|pays|paid|owe|owes|send|sends|sent))+(?: me)?(?: back)? (\\$?\\d+)(?: back)?)(?![^ ])",!0,!1),new A.bHU(w))
w=w.a
if(w!=null){e.bS(B.b("(?<![^ ])(?:\\$?\\d+)(?![^ ])",!0,!1),new A.bHV(t,d,w,u))
e.bS(B.b("(?<![^ ])(?:(?:i paid )?for (?:everyone|everybody|all of us|us all|the (?:whole )?(?:group|table)))(?![^ ])",!0,!1),new A.bHN())}}},
e__(d,e){var w=x.N,v=x.v
return new A.Gj(d,e,B.D(w,x.B),B.c([],x.s),C.j,B.D(w,v),B.D(w,v))},
ld(d){return d.length===0?d:d[0].toUpperCase()+C.c.a7(d,1)},
e_1(d){var w,v,u,t,s,r=A.cT(d)
A.a1V(r,new B.a_(Date.now(),0,!1),!1)
w=A.Gd(A.da(r.a),r.a)
if(w!=null)return B.c([C.c.F(w.c,B.b("^(?:the|a|an|my) ",!0,!1),"")],x.s)
v=B.c([],x.s)
for(u=A.uP(r.a),t=u.length,s=0;s<u.length;u.length===t||(0,B.o)(u),++s)v.push(u[s].c)
return B.b9(v,0,B.d4(3,"count",x.S),x.N).dz(0)},
e_2(d){var w=A.cT(d).a,v=A.Gd(A.da(w),w),u=v==null?null:B.a3(v.e.a)
return u==null?"":$.Ad().h(0,u).a},
cUm(d,e){if(e!=null&&A.xv(e.b)===A.xv(d.c))return""
return A.ld(B.B(d.d,"_"," "))},
uP(d){var w,v,u,t,s,r=B.c([],x.U)
for(w=d.length,v=0;v<d.length;d.length===w||(0,B.o)(d),++v){u=d[v]
if(u.a===D.ak){t=u.c
s=$.j_().j(0,t)
t=!s&&t.length>1&&t!=="percent"}else t=!1
if(t)r.push(u)}return r},
e_0(d){var w=B.z(d).i("n<1>")
w=B.IJ(new B.n(d,new A.aHt(),w),3,w.i("w.E"))
w=B.ih(w,new A.aHu(),B.F(w).i("w.E"),x.N).aa(0," ")
return A.ld(B.B(w,"_"," "))},
aqw:function aqw(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=$
_.f=h
_.r=i
_.x=_.w=null
_.y=!1},
c5i:function c5i(d){this.a=d},
c5g:function c5g(d){this.a=d},
c5h:function c5h(){},
c5j:function c5j(){},
c5c:function c5c(d){this.a=d},
c5d:function c5d(){},
c5b:function c5b(d,e){this.a=d
this.b=e},
c59:function c59(){},
c5e:function c5e(){},
c5f:function c5f(d){this.a=d},
c5a:function c5a(d){this.a=d},
c64:function c64(d){this.a=d},
c65:function c65(){},
c5U:function c5U(d){this.a=d},
c5V:function c5V(){},
c5Z:function c5Z(){},
c60:function c60(){},
c61:function c61(){},
c3Z:function c3Z(){},
c4_:function c4_(){},
c67:function c67(){},
c68:function c68(){},
c69:function c69(){},
c6a:function c6a(){},
c6b:function c6b(d){this.a=d},
c2Q:function c2Q(){},
c2R:function c2R(){},
c48:function c48(){},
c49:function c49(){},
c46:function c46(){},
c4a:function c4a(){},
c4c:function c4c(d){this.a=d},
c4d:function c4d(){},
c4e:function c4e(){},
c4f:function c4f(d){this.a=d},
c41:function c41(){},
c42:function c42(){},
c43:function c43(){},
c44:function c44(){},
c45:function c45(){},
c4G:function c4G(d,e,f){this.a=d
this.b=e
this.c=f},
c4E:function c4E(d){this.a=d},
c54:function c54(d){this.a=d},
c52:function c52(){},
c53:function c53(){},
c55:function c55(){},
c56:function c56(d){this.a=d},
c51:function c51(){},
c57:function c57(){},
c58:function c58(){},
c4r:function c4r(){},
c4s:function c4s(){},
c4k:function c4k(){},
c4l:function c4l(){},
c4t:function c4t(){},
c4A:function c4A(){},
c4C:function c4C(){},
c4n:function c4n(){},
c4p:function c4p(d,e,f){this.a=d
this.b=e
this.c=f},
c4q:function c4q(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c4u:function c4u(d){this.a=d},
c4v:function c4v(){},
c4w:function c4w(){},
c3R:function c3R(){},
c3S:function c3S(){},
c3Q:function c3Q(){},
c3T:function c3T(){},
c3P:function c3P(){},
c3U:function c3U(){},
c3O:function c3O(){},
c37:function c37(d){this.a=d},
c38:function c38(){},
c39:function c39(d){this.a=d},
c3k:function c3k(){},
c3l:function c3l(){},
c3m:function c3m(){},
c3n:function c3n(){},
c3p:function c3p(d){this.a=d},
c36:function c36(){},
c3o:function c3o(){},
c3q:function c3q(){},
c4R:function c4R(){},
c4S:function c4S(){},
c4T:function c4T(){},
c4U:function c4U(){},
c2U:function c2U(d){this.a=d},
c2V:function c2V(){},
c2W:function c2W(){},
c2Y:function c2Y(){},
c2Z:function c2Z(d){this.a=d},
c40:function c40(){},
c5w:function c5w(){},
c5x:function c5x(){},
c5y:function c5y(){},
c5l:function c5l(d){this.a=d},
c5m:function c5m(d){this.a=d},
c5n:function c5n(){},
c5u:function c5u(){},
c5v:function c5v(){},
c5o:function c5o(){},
c5p:function c5p(){},
c5q:function c5q(){},
c5r:function c5r(){},
c5s:function c5s(){},
c5t:function c5t(){},
c5k:function c5k(d){this.a=d},
c35:function c35(d){this.a=d},
c3z:function c3z(){},
c3A:function c3A(){},
c3B:function c3B(){},
c3G:function c3G(){},
c3H:function c3H(){},
c3I:function c3I(){},
c3J:function c3J(d){this.a=d},
c3K:function c3K(){},
c5C:function c5C(){},
c5D:function c5D(){},
c4P:function c4P(){},
c5P:function c5P(d){this.a=d},
c5Q:function c5Q(d,e,f){this.a=d
this.b=e
this.c=f},
c5S:function c5S(d){this.a=d},
c5E:function c5E(){},
c5F:function c5F(d){this.a=d},
c5G:function c5G(d){this.a=d},
c5H:function c5H(d){this.a=d},
c5I:function c5I(d){this.a=d},
kt:function kt(d,e){this.a=d
this.b=e},
zg:function zg(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=$},
bEV:function bEV(){},
bEi:function bEi(){},
bEj:function bEj(d){this.a=d},
bEk:function bEk(){},
bEl:function bEl(){},
bEm:function bEm(d){this.a=d},
bEn:function bEn(){},
bEz:function bEz(){},
bEA:function bEA(){},
bEB:function bEB(){},
bEM:function bEM(){},
bEN:function bEN(){},
bEO:function bEO(){},
bEP:function bEP(){},
bEQ:function bEQ(d){this.a=d},
bER:function bER(d){this.a=d},
bES:function bES(d){this.a=d},
bET:function bET(){},
bEC:function bEC(){},
bEh:function bEh(){},
bDW:function bDW(){},
bDX:function bDX(){},
bDY:function bDY(){},
bE7:function bE7(){},
bE8:function bE8(){},
bE9:function bE9(){},
bEa:function bEa(){},
bEb:function bEb(){},
bEc:function bEc(){},
bEd:function bEd(){},
bEv:function bEv(){},
bEw:function bEw(){},
bGI:function bGI(){},
bGJ:function bGJ(d){this.a=d},
bGK:function bGK(){},
bGV:function bGV(){},
bH2:function bH2(){},
bHa:function bHa(d){this.a=d},
bHc:function bHc(){},
bH9:function bH9(d,e){this.a=d
this.b=e},
bH3:function bH3(){},
bH4:function bH4(d){this.a=d},
bHb:function bHb(d,e,f){this.a=d
this.b=e
this.c=f},
bH5:function bH5(d){this.a=d},
bH6:function bH6(d,e,f){this.a=d
this.b=e
this.c=f},
bH7:function bH7(d){this.a=d},
bH8:function bH8(d){this.a=d},
bGL:function bGL(){},
bGM:function bGM(d){this.a=d},
bGN:function bGN(d){this.a=d},
bGO:function bGO(d){this.a=d},
bGP:function bGP(d){this.a=d},
bGQ:function bGQ(d,e){this.a=d
this.b=e},
bGR:function bGR(d,e,f){this.a=d
this.b=e
this.c=f},
bGS:function bGS(d){this.a=d},
bGT:function bGT(d){this.a=d},
bGU:function bGU(d){this.a=d},
bGW:function bGW(d){this.a=d},
bGX:function bGX(d){this.a=d},
bGY:function bGY(d,e,f){this.a=d
this.b=e
this.c=f},
bGZ:function bGZ(d,e,f){this.a=d
this.b=e
this.c=f},
bH_:function bH_(d){this.a=d},
bH0:function bH0(d){this.a=d},
bH1:function bH1(d,e,f){this.a=d
this.b=e
this.c=f},
bHE:function bHE(d){this.a=d},
bHw:function bHw(d,e){this.a=d
this.b=e},
bHu:function bHu(){},
bHv:function bHv(d,e){this.a=d
this.b=e},
bHx:function bHx(d,e){this.a=d
this.b=e},
bHt:function bHt(d){this.a=d},
bHy:function bHy(){},
bHz:function bHz(){},
bHA:function bHA(d){this.a=d},
bHB:function bHB(){},
bHC:function bHC(d){this.a=d},
bHs:function bHs(d){this.a=d},
bHD:function bHD(){},
bHr:function bHr(){},
bGH:function bGH(d){this.a=d},
bGq:function bGq(){},
bGr:function bGr(){},
bGs:function bGs(){},
bGz:function bGz(d,e,f){this.a=d
this.b=e
this.c=f},
bGA:function bGA(d,e,f){this.a=d
this.b=e
this.c=f},
bGB:function bGB(d,e,f){this.a=d
this.b=e
this.c=f},
bGC:function bGC(d,e,f){this.a=d
this.b=e
this.c=f},
bGD:function bGD(){},
bGE:function bGE(){},
bGF:function bGF(d){this.a=d},
bGG:function bGG(d){this.a=d},
bGt:function bGt(d){this.a=d},
bGu:function bGu(d,e){this.a=d
this.b=e},
bGv:function bGv(d){this.a=d},
bGw:function bGw(d){this.a=d},
bGx:function bGx(d,e){this.a=d
this.b=e},
bGy:function bGy(d,e,f){this.a=d
this.b=e
this.c=f},
bHd:function bHd(){},
bHe:function bHe(d){this.a=d},
bHf:function bHf(){},
bHj:function bHj(){},
bHk:function bHk(){},
bHl:function bHl(){},
bHm:function bHm(){},
bHn:function bHn(){},
bHo:function bHo(){},
bHp:function bHp(d){this.a=d},
bHq:function bHq(){},
bHg:function bHg(){},
bHh:function bHh(d,e,f){this.a=d
this.b=e
this.c=f},
bHi:function bHi(d,e,f){this.a=d
this.b=e
this.c=f},
bHW:function bHW(){},
bHX:function bHX(d,e){this.a=d
this.b=e},
bHY:function bHY(){},
bHK:function bHK(){},
bHL:function bHL(){},
bHM:function bHM(d,e){this.a=d
this.b=e},
bHO:function bHO(d,e){this.a=d
this.b=e},
bHP:function bHP(d,e,f){this.a=d
this.b=e
this.c=f},
bHJ:function bHJ(){},
bHQ:function bHQ(d,e){this.a=d
this.b=e},
bHI:function bHI(){},
bHR:function bHR(d,e){this.a=d
this.b=e},
bHH:function bHH(){},
bHS:function bHS(d,e){this.a=d
this.b=e},
bHG:function bHG(){},
bHT:function bHT(){},
bHU:function bHU(d){this.a=d},
bHF:function bHF(){},
bHV:function bHV(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bHN:function bHN(){},
Gj:function Gj(d,e,f,g,h,i,j){var _=this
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
aHE:function aHE(){},
aHF:function aHF(){},
aHL:function aHL(){},
aHy:function aHy(d){this.a=d},
aHz:function aHz(d,e){this.a=d
this.b=e},
aHw:function aHw(d){this.a=d},
aHv:function aHv(d){this.a=d},
aHx:function aHx(){},
aHG:function aHG(){},
aHH:function aHH(){},
aHA:function aHA(){},
aHM:function aHM(){},
aHN:function aHN(){},
aHJ:function aHJ(d){this.a=d},
aHK:function aHK(d,e){this.a=d
this.b=e},
aHI:function aHI(){},
aHB:function aHB(){},
aHC:function aHC(){},
aHD:function aHD(d){this.a=d},
aHt:function aHt(){},
aHu:function aHu(){},
bSH(d,e){var w,v,u=A.da(A.cT(d).a),t=A.da(A.cT(e).a),s=B.b("\\b(?:bottles|cans|empties)\\b",!1,!1)
if(s.b.test(e))return!0
if(t.length===0||u.length===0)return!0
s=B.H(x.N)
for(w=u.length,v=0;v<u.length;u.length===w||(0,B.o)(u),++v)s.C(0,u[v].e.a)
if(!C.b.A(t,new A.bSI(s)))s=s.j(0,"home")&&C.b.A(t,new A.bSJ())
else s=!0
return s},
e6K(d){var w=B.b("\\d",!1,!1)
return w.b.test(d)&&C.b.A(A.da(A.cT(d).a),new A.bSE())},
db6(d){var w
if(d==null)w=null
else if(d.e&&d.a<0){w=d.c
if(w.length===0)w=d.r}else w=""
return w},
e6M(d,e){var w,v,u,t=B.B(d.toLowerCase(),"\u2019","'")
if(t.length<=80){w=B.b("\\d",!1,!1)
w=w.b.test(t)}else w=!0
if(w)return!1
w=$.d1X()
if(w.b.test(t)){if(e!=null){w=B.b("\\b(?:the|my|a|of)\\W*$",!1,!1)
w=w.b.test(t)}else w=!0
return w}w=$.dBI()
if(w.b.test(t))return e!=null
w=$.d1W()
if(w.b.test(t)){w=$.axm()
w=w.b.test(t)}else w=!0
if(w)return!1
v=A.cXf(t)
u=A.db6(e)
w=!1
if(v!=null)if(A.da(A.cT(v).a).length!==0)w=u==null||u.length===0||!A.bSH(u,v)
return w},
e6L(d,e){var w=d.toLowerCase(),v=e.toLowerCase(),u=$.d1X()
if(u.b.test(w))return A.e6K(v)?null:d+" "+e
u=B.b("\\b(?:to|the|my|from|for|and|a)\\W*$",!1,!1)
if(!u.b.test(w)){u=B.b("^\\W*(?:to|from|and (?:got|they)|they|got)\\b",!1,!1)
u=u.b.test(v)}else u=!0
if(u)return d+" "+e
u=B.b("\\d",!1,!1)
if(u.b.test(v)){u=B.b("(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)",!1,!1)
u=A.da(A.cT(B.B(v,u," ")).a).length!==0}else u=!0
if(u)return null
return d+", "+e},
db7(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=B.B(d.toLowerCase(),"\u2019","'")
if(g.length>160)return h
w=$.dBF().q(g).b[0]
v=w.length
if(v!==0){u=A.db7(C.c.a7(g,v))
return u==null?h:w+u}t=$.cXg
if(t==="")t=h
v=!1
if($.db8){s=$.axl()
if(s.b.test(g)){v=$.axm()
v=!v.b.test(g)}}if(v){r=$.dBE().q(g)
if(r!=null)return"minus "+B.e(r.b[1])}v=B.b("\\d",!1,!1)
if(!v.b.test(g))return h
v=$.dBN()
s=C.c.F(g,v," ")
q=B.b("\\byet\\b(?=.*\\d)",!1,!1)
p=C.c.F(s,q,C.c.j(g,v)?" ":"yet")
for(v=$.dBM(),o=0;o<39;++o){s={}
q=v[o]
s.a=null
s.a=q.b
n=$.dBJ()
if(B.en(p,n,0))break
p=B.A6(p,q.a,new A.bTy(s),0)}if(p!==g){v=B.b("\\s+",!1,!1)
return C.c.W(B.B(p,v," "))}v=$.dBD()
if(v.b.test(p))return h
v=t!=null
s=!1
if(v)if(t.length!==0){s=B.b("\\b(?:bottles|cans|empties)\\b",!1,!1)
s=s.b.test(p)}if(s)return h
m=$.dBH().q(p)
if(m!=null){s=m.b
q=s[2]
q.toString
q=A.bq(q)
s=s[3]
s.toString
s=q>A.bq(s)}else s=!1
if(s){v=m.b
s=v[2]
s.toString
s=A.bq(s)
q=v[3]
q.toString
q=A.bq(q)
return B.e(v[1])+C.h.ao(s-q,2)}for(s=$.dBL(),o=0;o<51;++o){q=s[o]
r=q.a.q(p)
if(r!=null){n=$.axm()
n=n.b.test(p)}else n=!0
if(n)continue
u=q.b.$1(r)
if(u.length!==0&&u!==r.b[0])return u}l=C.c.bW(p,B.b("(?<=\\d),? (?:and|then|also|plus) (?=(?:i |we )?(?:then )?[a-z])|(?<=\\d), (?!minus|less|after|but)(?=(?:i |we )?[a-z])",!1,!1))
s=l.length
if(s>1&&s<5&&C.b.aJ(l,new A.bTz())){for(k=1;k<l.length;++k){v=B.b("^(?:the|my) ",!1,!1)
s=l[k]
if(v.b.test(s)&&A.an4(l[k])==null&&A.an4(l[k-1])!=null)l[k]="returned "+l[k]}v=B.c([],x.u)
for(s=l.length,o=0;o<l.length;l.length===s||(0,B.o)(l),++o)v.push(A.an4(l[o])!=null)
for(k=1;k<l.length;++k){if(v[k]){s=k-1
s=!v[s]&&A.bSH(l[s],l[k])}else s=!1
if(s)return h}v=B.c([],x.s)
for(s=l.length,o=0;o<l.length;l.length===s||(0,B.o)(l),++o){j=l[o]
q=A.an4(j)
v.push(q==null?j:q)}return C.b.aa(v,", ")===C.b.aa(l,", ")?h:C.b.aa(v,", ")}i=A.an4(p)
if(i!=null&&v&&A.bSH(t,i))return h
return i},
an4(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=$.axm(),h=B.b("\\b(?:didn't|did not|never) (?:fit|arrive|arrived|come|came|work|show up|showed up|like|suit)\\b",!1,!1)
h=B.B(d,h," ")
if(i.b.test(h))return j
i=$.d1W()
w=i.b.test(d)
i=$.dBO()
v=i.b.test(d)
i=$.dBz()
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
d=C.c.v(C.c.F(C.c.F(d,B.b("\\b(?:one|two|three|four|\\d) (?:of|out of) (?:the |my )?(?:two|three|four|five|\\d) (?=[a-z])",!1,!1),""),B.b("\\b(?:free return|free shipping|shipping was free|return was free)\\b",!1,!1),""),$.dBB(),new A.bSF())
i=new A.bSG()
s=$.dBK().q(d)
h=!1
if(s!=null){t=$.axl()
r=s.b[0]
r.toString
h=t.b.test(r)
q=s}else q=j
if(h){h=q.b
i=i.$1(h[1])
t=h[3]
t.toString
p=i*(100-B.ar(t,j))/100
o=C.c.da(d,h.index,q.gbk()," ")}else{n=$.dBG().q(d)
h=!1
if(n!=null){h=$.axl()
t=n.b
r=t[3]
m=t[5]
h=h.b.test(B.e(r)+" "+B.e(m))&&i.$1(t[4])<i.$1(t[1])
q=n}else q=j
if(h){h=q.b
p=i.$1(h[1])-i.$1(h[4])
o=C.c.da(d,h.index,q.gbk()," "+B.e(h[2])+" ")}else{h=$.cSK().b7(0,d)
l=B.x(h,B.F(h).i("w.E"))
if(l.length!==1)return j
q=C.b.gT(l)
h=q.b
t=h.index
if(A.da(A.cT(C.c.O(d,0,t)).a).length!==0&&A.da(A.cT(C.c.a7(d,q.gbk())).a).length!==0)return j
p=i.$1(h[0])
o=C.c.da(d,t,q.gbk()," ")
if(p===C.h.j3(p)){i=h[0]
i.toString
i=!C.c.j(i,".")}else i=!1
if(i){k=A.cXf(o)
return k==null?j:"refund "+k+" "+B.e(h[0])}}}k=A.cXf(o)
return k==null?j:"refund "+k+" "+C.h.ao(p,2)},
cXf(d){var w,v=$.dBA(),u=v.q(d),t=u==null?null:u.b[0]
if(t==null)t=""
v=B.B(d,v," ")
u=$.dBP()
v=B.B(v,u," ")
u=B.b("[^a-z&' -]",!1,!1)
v=B.B(v,u," ")
u=B.b("\\s+",!1,!1)
w=C.c.W(B.B(v,u," "))
return w.split(" ").length>5?null:C.c.W(w+" "+t)},
e6N(d){var w,v=null,u=$.dBU().b7(0,d),t=B.x(u,B.F(u).i("w.E"))
if(t.length===1){u=$.dBT()
u=u.b.test(d)}else u=!1
if(u)return C.b.gT(t).b[0]
if(t.length===1){u=$.dBS()
u=u.b.test(d)}else u=!0
if(u)return v
u=$.dBR().q(d)
if(u==null)w=v
else{u=u.b[1]
w=u==null?v:u.toLowerCase()}if(w!=null&&$.F_().ac(w))return v
u=$.dBV()
if(!u.b.test(d)&&A.da(A.cT(d).a).length!==0)return v
return A.dba(C.c.da(d,C.b.gT(t).b.index,C.b.gT(t).gbk()," "))?C.b.gT(t).b[0]:v},
dba(d){var w,v,u,t,s,r=B.c([],x.s)
for(w=B.b("[a-z'\u2019]+",!1,!1).b7(0,d),w=new B.dK(w.a,w.b,w.c),v=x.d;w.k();){u=w.d
t=(u==null?v.a(u):u).b[0].toLowerCase()
r.push(B.B(t,"\u2019","'"))}w=r.length
if(w===0)return!1
s=w>1&&D.eJh.j(0,r[1])?1:0
r=B.b9(r,s,null,x.N)
w=$.dBW()
return r.aJ(0,w.gb4(w))},
e70(d){var w,v,u,t,s,r,q=d.b,p=q[1]
p.toString
w=C.c.bW(p,B.b("\\s*,\\s*(?:and )?|\\s+and\\s+",!1,!1))
p=x.s
v=B.c([],p)
u=B.b("[$\xa3\u20ac]?\\d+(?:\\.\\d+)?",!1,!1)
t=q[2]
t.toString
t=u.b7(0,t)
t=new B.dK(t.a,t.b,t.c)
u=x.d
while(t.k()){s=t.d
r=(s==null?u.a(s):s).b[0]
r.toString
v.push(r)}if(w.length<v.length)w=B.c(C.b.aa(w," ").split(" "),p)
if(w.length===2){u=B.b("\\d \\d",!1,!1)
t=q[2]
t.toString
u=u.b.test(t)}else u=!1
if(u){q=q[0]
q.toString
return q}if(w.length!==v.length||!C.b.aJ(w,A.egh())){q=q[0]
q.toString
return q}q=B.c([],p)
for(p=B.bg(w,0,x.N),u=J.Z(p.a),p=p.b,t=new B.bO(u,p);t.k();){r=t.c
r=r>=0?new B.d(p+r,u.gu()):B.a4(B.aV())
q.push(r.b+" "+v[r.a])}return C.b.aa(q,", ")},
dbk(d){var w,v=d.b,u=v[2].toLowerCase(),t=D.Wk.h(0,C.c.O(u,0,2))
if(t==null){w=D.Wk.h(0,u[0])
w.toString
t=w}v=D.dHo.h(0,v[1].toLowerCase())
return(v==null?1:v)/t},
e71(d,e){var w,v=$.dDq().q(e)
if(v==null)w=null
else{v=v.b[1]
w=v==null?null:v.toLowerCase()}return w!=null&&!D.eGi.j(0,w)&&J.a2O(d,new A.bXR(w))},
dbi(d,e){return C.b.A(d.a,new A.bXz(e))},
dbj(d){var w,v=d.toLowerCase()
A:{if("five"===v||"fiver"===v){w=5
break A}if("ten"===v||"tenner"===v){w=10
break A}if("twenty"===v){w=20
break A}if("fifty"===v){w=50
break A}if("hundred"===v){w=100
break A}w=A.bq(v)
break A}return w},
bq(d){var w=B.b("[^\\d.]",!1,!1)
w=B.dg(B.B(d,w,""))
return w==null?0:w},
e73(d,e){var w=new A.bYM(),v=new A.bYL(w),u=d+" "+e,t=$.d23(),s=!1
if(t.b.test(u)){t=$.l7()
if(!t.b.test(u)){t=$.dDF()
if(!t.b.test(d)){t=B.b("^\\W*and\\b",!1,!1)
t=t.b.test(e)}else t=!0}else t=s}else t=s
if(t)return!0
t=$.l7()
return t.b.test(u)&&J.q(v.$1(d),w.$1(d))&&J.q(v.$1(e),w.$1(e))&&A.e74(d,e,u,w,v)},
e74(d,e,f,g,h){var w=$.dF6()
if(w.b.test(d)){w=$.dFr()
w=!w.b.test(e)}else w=!1
$.u7=w
try{w=J.q(h.$1(f),g.$1(f))
return!w}finally{$.u7=!1}},
e72(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=new A.bYK(),j=$.dCQ().q(d)
if(j!=null){k=j.b[1]
k.toString
return k}w=$.dCO().q(d)
if(w!=null){v=B.b("each|apiece|head|person",!1,!1)
u=w.b
t=u[5]
t.toString
if(!v.b.test(t)){v=B.b("\\b(?:each|all)\\b",!1,!1)
t=u[2]
s=t
s.toString
t=C.c.a7(d,C.c.by(d,s)+t.length)
r=v.b.test(t)}else r=!0
v=u[3]
if(v.toLowerCase()==="both")q=2
else{v=v
v.toString
q=A.iE(v)}v=u[4]
v.toString
v=A.bq(v)
return k.$2(w,v*(r?q:1))}p=$.dDd().q(d)
if(p!=null){v=p.b[2]
v.toString
return k.$2(p,A.bq(v)/2)}o=$.dDN().q(d)
if(o!=null){v=B.b(",|\\band\\b",!1,!1)
u=o.b
t=u[3]
t.toString
q=v.b7(0,B.B(t,", and"," and")).gt(0)
v=u[4]
v.toString
return k.$2(o,A.bq(v)*(q+1))}n=$.dER().q(d)
if(n!=null){v=n.b
u=v[3]
if(u==null){v=v[4]
v.toString}else v=u
return k.$2(n,A.bq(v))}m=$.dCt().q(d)
if(m!=null){v=m.b[3]
v.toString
return k.$2(m,A.bq(v))}l=$.dCU().q(d)
if(l!=null){k=l.b
v=k[3]
v.toString
v=A.bq(v)
k=k[2]
k.toString
k=v<A.bq(k)}else k=!1
if(k){k=l.b
return B.e(k[1])+B.e(k[3])}return d},
dbm(d,e){var w,v,u,t,s=B.aB(d),r=s==null||!s.e?null:$.dEG().q(e)
if(r==null)return e
w=Math.abs(s.a)
v=r.b
u=v[2]
u.toString
t=B.ar(u,null)*100
return C.e.S(w,100)===0&&t*2>=w&&t<=w*2&&w>=1e4?C.c.da(e,0,r.gbk(),B.e(v[1])+B.e(v[2])+".00"):e},
E1(d){var w,v,u,t,s,r,q
d=C.c.v(C.c.v(C.c.v(C.c.v(d,$.dFy(),new A.bXS()),$.dCg(),new A.bXT()),$.dC5(),new A.bXU()),$.dD_(),new A.bXV())
w=$.u7?null:A.db7(d)
if(w!=null)return w
v=$.u7?null:A.Eh(d)
u=A.dbl(v==null?d:v)
if(u!==d)return u
t=$.d_m().q(d)
s=t==null?null:t.b[0]
if(s==null)return u
r=C.c.a7(d,s.length)
q=A.dbl(r)
return q===r?u:s+q},
dbl(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=C.c.ase(C.c.v(C.c.v(C.c.v(C.c.v(C.c.F(C.c.v(C.c.v(C.c.F(C.c.v(C.c.F(C.c.F(C.c.v(C.c.v(C.c.v(C.c.F(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.F(C.c.v(C.c.F(C.c.F(C.c.v(A.dfb(d),$.dCz(),new A.bXW()),$.dCw(),""),$.dCh(),""),$.dCd(),new A.bXX()),$.dDE(),""),$.dFn(),new A.bXY()),$.dFq(),new A.bY8()),$.dDb(),new A.bYj()),$.dDP(),new A.bYu()),$.dEE(),new A.bYF()),$.dFi(),new A.bYG()),$.dEH(),new A.bYH()),$.dCm(),new A.bYI()),$.dD4(),new A.bYJ()),$.dFl(),new A.bXZ()),$.dCS(),new A.bY_()),$.dDx(),""),$.dCi(),new A.bY0()),$.dFb(),new A.bY1()),$.dFp(),new A.bY2()),$.dDk(),""),$.dFm(),""),$.dD2(),new A.bY3()),$.dDn(),""),$.dEA(),new A.bY4()),$.dFx(),new A.bY5()),$.dDH(),"create it"),$.dCE(),new A.bY6()),$.dEZ(),new A.bY7()),$.dE6(),new A.bY9()),$.dFo(),new A.bYa())),j=$.dCv().q(k)
if(j!=null){w=j.b[2]
if(w==null)w=""
k=B.B("make those "+w+" into one","  "," ")}k=C.c.v(k,$.dD6(),new A.bYb())
v=$.dFM().q(k)
if(v!=null){w=v.b[1]
w.toString
w=A.da(A.cT(w).a).length!==0}else w=!1
if(w){w=v.b
u=w[2]
u.toString
u=A.dbj(u)
t=w[3]
t.toString
s=u-A.bq(t)
if(s>0)k=B.e(w[1])+" "+C.h.ao(s,2)}r=$.dF8().q(k)
if(r!=null){w=r.b
u=w[1]
k=B.e(u)+" "+B.e(w[2])+", "+B.e(u)+" "+B.e(w[3])}q=$.dEI().q(k)
if(q!=null){w=q.b[3]
w.toString
w=A.da(A.cT(w).a).length!==0}else w=!1
if(w){w=q.b
k=B.e(w[1])+", "+B.e(w[3])+" "+B.e(w[2])}p=$.dCH().q(k)
if(p!=null)k="for "+B.e(p.b[1])
w=C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.F(C.c.F(A.e72(C.c.v(k,$.dD3(),new A.bYc())),$.dDY(),""),$.dCZ(),"on the 1st"),$.dET(),new A.bYd()),$.dEs(),new A.bYe()),$.dDp(),new A.bYf()),$.dEl(),new A.bYg()),$.dCF(),new A.bYh()),$.dDz(),new A.bYi()),$.dFN(),new A.bYk()),$.dEw(),new A.bYl()),$.dE1(),new A.bYm()),$.dFB(),new A.bYn()),$.dDJ(),new A.bYo())
u=$.dDC()
w=C.c.v(C.c.v(C.c.v(B.ao(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.F(C.c.v(C.c.F(C.c.F(C.c.v(B.ao(C.c.F(C.c.F(C.c.v(B.B(w,u,""),$.dFG(),new A.bYp()),$.dCb(),""),$.dEy(),"gas "),$.dDZ(),new A.bYq(),null),$.dDy(),new A.bYr()),$.dF0(),"split it "),$.dCn(),"between "),$.dEV(),new A.bYs()),$.dCT(),"split it in half"),$.dDm(),new A.bYt()),$.dDO(),A.egi()),$.dCP(),new A.bYv()),$.dC7(),new A.bYw()),$.dCx(),new A.bYx()),$.dDe(),new A.bYy(),null),$.dF_(),new A.bYz()),$.dFj(),new A.bYA()),$.dFf(),new A.bYB())
u=$.dFF()
w=B.B(w,u,"last Saturday")
u=$.dFE()
k=C.c.v(C.c.v(C.c.F(C.c.v(C.c.F(C.c.F(B.B(w,u,"weekly shop"),$.dCl(),"refund for bottles"),$.dDv(),"every month on the 31st"),$.dEe(),new A.bYC()),$.dCq(),"cashback"),$.dD9(),new A.bYD()),$.dF1(),new A.bYE())
if(!$.u7)k=A.ao0(k)
o=$.dDU().q(k)
if(o!=null){w=o.b
k=w[1]
if(k==null){w=w[2]
w.toString
k=w}}n=$.dCk().q(k)
if(n!=null){w=n.b
u=w[1]
k=B.e(u)+" "+B.e(w[2])+", "+B.e(u)+" "+B.e(w[3])}m=$.dEL().q(k)
if(m!=null){w=m.b[3]
w.toString
w=A.da(A.cT(w).a).length!==0}else w=!1
if(w){w=m.b
u=w[1]
t=w[3]
l=w[2]
l.toString
if(w[4]==null)w=l
else w=C.h.ao(A.bq(l)/2,2)
k=B.e(u)+", "+B.e(t)+" "+w}return k},
ao0(b4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=new A.bXQ(),b3=$.dEj().q(b4)
if(b3==null)b3=$.dE9().q(b4)
if(b3!=null){w=b3.b[1]
w.toString
w=A.da(A.cT(w).a).length!==0}else w=!1
if(w){w=b3.b
v=w[1]
v.toString
u=w[3]
u.toString
t=A.jk(v,u)
v=w[1]
v.toString
u=w[2]
u.toString
if(t<A.jk(v,u)){w=w[1]
w.toString
return b2.$2(w,t)}}s=$.dCN().q(b4)
if(s!=null){w=s.b[1]
w.toString
w=A.da(A.cT(w).a).length!==0}else w=!1
if(w){w=s.b
v=w[1]
u=v
u.toString
v=v
v.toString
w=w[2]
w.toString
return b2.$2(u,A.jk(v,w)/2)}r=$.dEU().q(b4)
if(r!=null){w=r.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jk(v,q)
w=w[3]
w.toString
return b2.$2(u,q/A.iE(w))}p=$.dEp().q(b4)
if(p!=null){w=p.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jk(v,q)
w=w[3]
w.toString
return b2.$2(u,q*(100-A.ao_(w))/100)}o=$.dEr().q(b4)
if(o!=null){w=o.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jk(v,q)
w=w[3]
w.toString
return b2.$2(u,q*(100+A.ao_(w))/100)}n=$.dCp().q(b4)
if(n!=null){w=n.b
v=w[2]
v.toString
v=A.bq(v)
u=w[1]
u.toString
t=v-A.bq(u)
if(t>0){w=w[3]
w.toString
return b2.$2(w,t)}}m=$.dDh().q(b4)
if(m!=null){w=m.b
v=w[1]
v.toString
v=A.bq(v)
u=w[3]
u.toString
t=v-A.bq(u)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}l=$.dEh().q(b4)
if(l!=null){w=l.b
v=w[3]
v.toString
t=A.bq(v)
v=t>0?t:A.ao_(v)
u=w[1]
u.toString
w=w[2]
w.toString
w=v>=A.jk(u,w)}else w=!1
if(w){w=l.b
v=w[1]
u=v
u.toString
v=v
v.toString
w=w[2]
w.toString
return b2.$2(u,A.jk(v,w))}k=$.dES().q(b4)
if(k!=null){w=k.b
return B.e(w[1])+" "+B.e(w[2])}j=$.dDa().q(b4)
if(j!=null){w=j.b
v=w[1]
v.toString
v=A.bq(v)
u=w[2]
u.toString
t=v-A.bq(u)
if(t>0){w=w[3]
w.toString
return b2.$2(w,t)}}i=$.dCr().q(b4)
if(i!=null){w=i.b
v=w[1]
v.toString
v=A.bq(v)
u=w[3]
u.toString
t=v-A.bq(u)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}h=$.dEN().q(b4)
if(h!=null){w=h.b
return B.e(w[1])+" "+B.e(w[2])}g=$.dDf().q(b4)
if(g!=null){w=g.b
return"refund from "+B.e(w[2])+" "+B.e(w[1])}f=$.dF2().q(b4)
if(f!=null){w=f.b
v=w[2]
u=v
u.toString
v=v
v.toString
q=w[1]
q.toString
q=A.jk(v,q)
w=w[3]
w.toString
return b2.$2(u,q/A.iE(w))}e=$.dD0().q(b4)
if(e!=null){w=e.b
v=w[1]
v.toString
u=w[3]
u.toString
t=A.jk(v,u)
v=w[1]
v.toString
u=w[2]
u.toString
if(t<A.jk(v,u)){w=w[1]
w.toString
return b2.$2(w,t)}}d=$.dDg().q(b4)
if(d!=null){w=d.b
v=w[2]
u=v
u.toString
v=v
v.toString
w=w[1]
w.toString
return b2.$2(u,A.jk(v,w)/2)}a0=$.dEf().q(b4)
if(a0!=null){w=a0.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jk(v,q)
w=D.ks.h(0,w[3].toLowerCase())
w.toString
return b2.$2(u,q/w)}a1=$.dE2().q(b4)
if(a1!=null){w=a1.b
v=w[3]
v.toString
u=w[2]
u.toString
a2=A.jk(v,u)
u=w[3]
u.toString
w=w[1]
w.toString
return b2.$2(u,a2*(100-A.ao_(w))/100)}a3=$.dE3().q(b4)
if(a3!=null){w=a3.b
v=w[2]
v.toString
u=w[3]
u.toString
a2=A.jk(v,u)
u=w[2]
u.toString
w=w[1]
w.toString
return b2.$2(u,a2*(100-A.ao_(w))/100)}a4=$.dE_().q(b4)
if(a4!=null){w=a4.b
v=w[2]
v.toString
u=w[1]
u.toString
u=A.jk(v,u)
v=w[2]
v.toString
q=w[3]
q.toString
t=u-A.jk(v,q)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}for(w=$.dEk(),v=w.length,a5=0;a5<w.length;w.length===v||(0,B.o)(w),++a5){u=w[a5]
a6=u.a.q(b4)
if(a6==null)continue
a7=new A.bXP(a6)
q=a7.$1("n")
q.toString
a8=a7.$1("s")
a8.toString
a2=A.jk(q,a8)
if(a7.$1("v")==null)t=0
else{a8=a7.$1("v")
a8.toString
t=A.jk(q,a8)}if(a7.$1("k")==null)a9=0
else{a8=a7.$1("k")
a8.toString
b0=B.aY(a8,null)
a8=b0==null?D.We.h(0,a8.toLowerCase()):b0
a9=a8==null?0:a8}switch(u.b){case"part":u=t<a2?t:0
break
case"minus":u=a2-t
break
case"half":u=a2/2
break
case"div":u=a9>1?a2/a9:0
break
case"frac":u=D.ks.h(0,a7.$1("f").toLowerCase())
u.toString
u=a2/u
break
case"was":u=t>a2?a2:0
break
default:u=t>a2&&D.eIy.j(0,t)?a2:0
break}if(u>0)return b2.$2(q,u)}b1=$.dE0().q(b4)
if(b1!=null){w=b1.b[4]
w.toString
w=A.da(A.cT(w).a).length===0}else w=!1
if(w){w=b1.b
v=w[1]
v.toString
u=w[2]
u.toString
u=A.jk(v,u)
v=w[1]
v.toString
q=w[3]
q.toString
t=u-A.jk(v,q)
if(t>0){w=w[1]
w.toString
return b2.$2(w,t)}}w=A.Eh(b4)
return w==null?b4:w},
Yk(d){var w,v,u,t,s=B.H(x.V)
for(w=B.b("\\d+(?:\\.\\d+)?",!1,!1).b7(0,d),w=new B.dK(w.a,w.b,w.c),v=x.d;w.k();){u=w.d
t=(u==null?v.a(u):u).b[0]
t.toString
s.D(0,B.cz(t))}return s},
bYN(d,e){var w,v,u,t,s,r,q=$.dBC()
if(q.b.test(d)){q=$.cSK()
q=q.b.test(e)&&A.da(A.cT(e).a).length!==0}else q=!1
if(q)return!1
w=$.u7
$.cXy=$.u7=!0
q=d+" "+e
v=A.E1(q)
u=A.ao0(v)
t=A.ao0(A.E1(d))
s=A.ao0(A.E1(e))
$.u7=w
$.cXy=!1
if(u!==v&&u!==t+" "+e)return!0
if(A.e7J(d,e))return!0
r=A.Yk(q)
return r.O0(A.Yk(t))&&r.O0(A.Yk(s))&&!r.O0(A.Yk(u))},
ao_(d){var w=B.aY(d,null)
if(w==null)w=D.dIU.h(0,d.toLowerCase())
return w==null?0:w},
jk(d,e){var w=A.bq(e),v=A.da(A.cT(d).a),u=B.b("^\\D*\\d{3,4}\\D*$",!1,!1)
return u.b.test(e)&&v.length!==0&&w>C.b.gG(v).e.b*12?w/100:w},
e6Z(d){return A.da(A.cT(d).a).length!==0},
e7_(l0,l1,l2,l3,l4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1,i2,i3,i4,i5,i6,i7,i8,i9,j0,j1,j2,j3,j4,j5,j6,j7,j8,j9,k0,k1,k2,k3,k4=null,k5="same again",k6="delete that",k7="swap them",k8=$.d23().q(l3),k9=k8==null?k4:k8.b[1]
if(k9!=null){k8=C.c.bW(k9,B.b("\\s*,\\s*(?:and )?|\\s+and\\s+",!1,!1))
w=B.z(k8).i("n<1>")
v=B.x(new B.n(k8,new A.bXA(),w),w.i("w.E"))
if(v.length>1){u=B.c([],x.R)
for(k8=v.length,w=x.a,t=l2,s=0;s<v.length;v.length===k8||(0,B.o)(v),++s,t=q){r=l1.aU(C.j,"create a category "+v[s],l4)
q=B.x(t,w)
p=r.b
C.b.C(q,p)
C.b.C(u,p)}l0.bR=l0.b8=l0.bu=""
return new B.I(t,u,F.aM)}}k8=B.c([],x.R)
for(w=J.aX(l2),q=w.gI(l2);q.k();){p=q.gu()
if(p.e)o=!(p.x!=null&&p.w!=null)&&!p.at
else o=!1
if(o)k8.push(p)}n=new A.bXO(l0,l2)
m=$.dEx().q(l3)
l=m==null?k4:l1.qT("move 1 to "+B.e(m.b[1]))
if(l!=null){q=w.aV(l2,new A.bXB())
k=B.aB(new B.n(q,new A.bXC(l),q.$ti.i("n<w.E>")))
if(k!=null){k8=m.b[2]
k8.toString
return n.$2(k,C.h.a8(A.bq(k8)*100))}}q=$.dDr()
if(q.b.test(l3)){j=B.aB(w.aV(l2,new A.bXE()))
if(j==null)return new B.I(l2,C.j,B.H(x.a))
j.e=!0
j.db=null
l0.bR=l0.b8=l0.bu=""
return new B.I(l2,C.j,B.aG([j],x.a))}i=B.aB(l2)
h=B.aB(l0.om)
q=!1
if(i!=null)if(h!=null)if(i.e)if(h.e)if(w.gt(l2)===l0.om.length)if(i.a===h.a){p=i.c
o=h.c
if(p!==o)if(o.length!==0){p=B.b("\\d",!0,!1)
o=l0.i8
if(!p.b.test(o)){q=$.dCc()
q=q.b.test(l3)}}}if(q){i.db=null
i.db=i.aT()
i.c=h.c
i.b=h.b
l0.bR=l0.b8=l0.bu=""
return new B.I(l2,C.j,B.aG([i],x.a))}g=B.aB(l2)
q=!1
if(g!=null){if(g.e)q=!(g.x!=null&&g.w!=null)
k=g}else k=k4
if(q){f=$.dDw().q(l3)
if(f==null)f=$.d2_().q(l3)
if(f!=null){q=k.a
p=f.b[1]
p.toString
p=Math.abs(q)>A.bq(p)*100
q=p}else q=!1
if(q)l0.bQ="minus "+B.e(f.b[1])
q=$.dFe().q(l3)
e=q==null?k4:q.b[1]
if(e!=null){q=$.dFs()
p=k.c
q=q.b.test(p)}else q=!1
if(q)l0.bQ="and water bill "+e}q=$.dC4().q(l3)
d=q==null?k4:q.b[1]
if(d!=null&&w.gaE(l2))l0.bQ="make it "+d
q=$.dF4()
if(q.b.test(l3)){q=B.aB(l2)
q=(q==null?k4:q.z)==null}else q=!1
if(q)l0.bQ="monthly"
a0=B.aB(l2)
q=!1
if(a0!=null){if(a0.e)q=!(a0.x!=null&&a0.w!=null)
k=a0}else k=k4
if(q){a1=$.dCW().q(l3)
q=$.dEm().q(l3)
a2=q==null?k4:q.b[1]
q=$.dBZ().q(l3)
a3=q==null?k4:q.b[1]
a4=A.cT(l3).a
if(a4.length===1&&C.b.gT(a4).a===D.a_){q=C.b.gT(a4).e
if((q==null?0:q)>=100){q=C.b.gT(a4).e
q.toString
a5=q}else{q=C.b.gT(a4).d
a5=q}}else a5=0
a6=$.dC6().q(l3)
q=$.dCy().q(l3)
if(q==null)a7=k4
else{q=q.b[1]
a7=q==null?k4:q.toLowerCase()}q=$.dE8()
if(q.b.test(l3))l0.bQ="twice"
q=$.dE5()
if(q.b.test(l3))l0.bQ=k5
q=$.dEF().q(l3)
a8=q==null?k4:q.b[1]
if(a8!=null)l0.bQ="another "+a8
if(a1!=null){q=a1.b
p=q[1]
if(p==null){q=q[2]
q.toString}else q=p
a9=C.h.a8(A.bq(q)*100)
q=Math.abs(k.a)
if(a9<q)return n.$2(k,q+a9)}q=$.d27().q(l3)
b0=q==null?k4:q.b[1]
if(b0!=null&&A.bq(b0)*100>Math.abs(k.a))l0.bQ="make it "+b0
q=$.dED().q(l3)
b1=q==null?k4:q.b[1]
if(b1!=null&&k.a<0&&A.bq(b1)*100<Math.abs(k.a))l0.bQ="minus "+b1
q=$.dEY().q(l3)
b2=q==null?k4:q.b[1]
if(b2!=null)return n.$2(k,Math.abs(k.a)*A.iE(b2))
b3=$.dEt().q(l3)
if(b3!=null){k8=b3.b
w=k8[1]
w.toString
w=A.iE(w)
k8=k8[2]
k8.toString
a9=w*C.h.a8(A.bq(k8)*100)
return a9===Math.abs(k.a)?new B.I(l2,C.j,B.H(x.a)):n.$2(k,a9)}b4=$.dEz().q(l3)
q=!1
if(b4!=null){p=b4.b
o=p[2]
o.toString
if(A.dbi(l1,o)){q=p[2]
q.toString
q=!C.c.ab(q,"saving")}b5=b4}else b5=k4
if(q){q=b5.b
l0.bQ="another booking, "+B.e(q[2])+" "+B.e(q[1])}q=$.dFd().q(l3)
b6=q==null?k4:q.b[1]
if(b6!=null)l0.bQ="delete "+b6
q=$.dDQ().q(l3)
b7=q==null?k4:q.b[1]
if(b7!=null){q=A.dbi(l1,b7)
b8=b7}else{b8=k4
q=!1}if(q)l0.bQ="put it under "+B.e(b8)
if(a2!=null&&A.bq(a2)*100<Math.abs(k.a))l0.bQ="make it "+a2
if(a3!=null&&A.bq(a3)*150<Math.abs(k.a)){n.$2(k,C.h.a8(A.bq(a3)*100))
l0.bQ="monthly"}q=!1
if(a6!=null)if(k.a>0){q=$.dDt()
p=l0.i8
q=q.b.test(p)&&!l0.nh}if(q){q=a6.b
l0.bQ=B.e(q[1])+" gave me "+B.e(q[2])}if(C.e.S(a5,100)!==0){q=Math.abs(k.a)
q=C.e.S(q,100)===0&&C.e.a6(a5,100)===C.e.a6(q,100)}else q=!1
if(q)l0.bQ="make it "+C.h.ao(a5/100,2)
q=$.dCa()
if(q.b.test(l3)&&w.gt(l2)>1&&l0.om.length===0)l0.bQ="put it together"
q=$.dEc().q(l3)
b9=q==null?k4:q.b[1]
if(b9!=null&&C.c.bI(k.c.toLowerCase()," bill")){k.db=null
k.db=k.aT()
k.c=A.ld(b9)
return new B.I(l2,C.j,B.aG([k],x.a))}if(!(a7!=null&&C.b.A(B.c(k.c.toLowerCase().split(" "),x.s),new A.bXF(a7)))){q=$.dD8()
q=q.b.test(l3)}else q=!0
if(q)return new B.I(l2,C.j,B.H(x.a))}c0=$.dEP().q(l3)
if(c0!=null)l0.bQ="scrap that, "+B.e(c0.b[1])
c1=$.d21().q(l3)
if(c1!=null){q=c1.b
l0.bQ=B.e(q[2])+" of that was "+B.e(q[1])}q=!1
if(w.gt(l2)>1)if(l0.om.length===0){q=$.d28().q(l3)
q=(q==null?k4:q.b[1])!=null}if(q)l0.bQ="all "+B.e($.d28().q(l3).b[1])
if(w.gaE(l2)){q=$.dCf()
q=q.b.test(l3)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dDj().q(l3)
c2=q==null?k4:q.b[1]
if(c2!=null&&w.gaE(l2))l0.bQ="no "+c2
q=$.dCL()
if(q.b.test(l3)){q=$.d1Z()
p=l0.i8
q=!q.b.test(p)}else q=!1
if(q)l0.bQ=k6
q=$.dEq().q(l3)
c3=q==null?k4:q.b[1]
if(c3!=null){q=$.d26()
p=l0.i8
q=q.b.test(p)}else q=!1
if(q)l0.bQ=c3+" percent off"
q=$.d26()
if(q.b.test(l3))return new B.I(l2,C.j,B.H(x.a))
c4=B.aB(l2)
if(c4!=null&&c4.e&&c4.x!=null&&c4.w!=null){q=$.dEa().q(l3)
c5=q==null?k4:q.b[1]
if(c5!=null)return n.$2(c4,C.h.a8(A.bq(c5)*100))
q=$.dEv().q(l3)
c6=q==null?k4:q.b[1]
if(c6!=null)return n.$2(c4,Math.abs(c4.a)+C.h.a8(A.bq(c6)*100))}if(k8.length===0)return k4
c7=C.b.gG(k8)
q=$.dCA()
if(q.b.test(l3)){q=B.c([],x.t)
for(p=B.b("\\d",!1,!1).b7(0,l3),p=new B.dK(p.a,p.b,p.c),o=x.d;p.k();){b5=p.d
c8=(b5==null?o.a(b5):b5).b[0]
c8.toString
q.push(B.ar(c8,k4))}if(B.bg(q,0,x.S).aJ(0,new A.bXG(q)))return new B.I(l2,C.j,B.H(x.a))}q=$.dFc()
if(q.b.test(l3)&&k8.length>1){k=k8[k8.length-2]
c9=Math.abs(k.a)-Math.abs(c7.a)
if(c9>0)return n.$2(k,c9)}q=$.dEb()
p=l0.i8
if(q.b.test(p)){q=$.d_r()
q=q.b.test(l3)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dFJ().q(l3)
d0=q==null?k4:q.b[1]
if(d0!=null&&C.h.a8(A.bq(d0)*100)===Math.abs(c7.a))return new B.I(l2,C.j,B.H(x.a))
q=$.dEB().q(l3)
d1=q==null?k4:q.b[1]
if(d1!=null)l0.bQ="no it was "+d1
q=$.dCe().q(l3)
d2=q==null?k4:q.b[1]
if(d2!=null)l0.bQ="put that in a new category "+d2
d3=$.dDc().q(l3)
if(d3!=null)if(d3.b[1]==null){q=B.b("already",!1,!1)
q=q.b.test(l3)}else q=!0
else q=!1
if(q)l0.bQ=k6
d4=$.dFu().q(l3)
if(d4!=null){q=d4.b
d5=q[2]
if(d5==null){p=q[3]
p.toString
d5=p}d6=q[1]
if(d6==null){q=q[4]
q.toString
d6=q}if(A.bq(d5)*100<Math.abs(c7.a))l0.bQ=d5+" of that was "+d6}q=$.dCJ().q(l3)
d7=q==null?k4:q.b[1]
if(d7!=null){q=B.b("\\b(?:back|return|refund)",!1,!1)
q=q.b.test(l3)}else q=!1
if(q)l0.bQ="minus "+d7
q=$.dCu().q(l3)
d8=q==null?k4:q.b[1]
if(d8!=null){q=B.b("^(?:that|it|this|the last one)$",!1,!1)
l0.bQ=q.b.test(d8)?k6:"delete "+d8}if(c7===w.gG(l2))for(q=$.dDB(),s=0;s<31;++s){p=q[s]
d9=p.b
b5=p.a.q(l3)
if(b5==null)continue
q=b5.b
if(q.length-1>0){p=q[1]
p.toString}else p=""
p=B.fT(d9,"{1}",p,0)
if(q.length-1>1){q=q[2]
q.toString}else q=""
l0.bQ=B.fT(p,"{2}",q,0)
break}q=$.dDo().q(l3)
e0=q==null?k4:q.b[1]
if(!(C.b.A($.dCs(),new A.bXH(l3))&&l1.qT(l3)==null))q=e0!=null&&C.h.a8(A.bq(e0)*100)===Math.abs(c7.a)
else q=!0
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dDs()
if(!q.b.test(l3)){q=$.dFD()
if(q.b.test(l3)){q=$.dEn()
p=l0.i8
q=!q.b.test(p)}else q=!1}else q=!0
if(q)return new B.I(l2,C.j,B.H(x.a))
e1=$.dDG().q(l3)
e2=$.dFg().q(l3)
if(c7===w.gG(l2))q=(e1==null?e2:e1)!=null
else q=!1
if(q){if(e1!=null)e3=A.dbk(e1)
else{e2.toString
e3=1-A.dbk(e2)}if(e3>0&&e3<1)return n.$2(c7,C.h.a8(Math.abs(c7.a)*e3))}q=$.dDX().q(l3)
e4=q==null?k4:q.b[1]
if(e4!=null)l0.bQ="add a note "+e4
q=$.dEM()
if(q.b.test(l3))l0.bQ=k5
e5=new A.bXM(k8)
e6=$.dF5().q(l3)
e7=$.dDi().q(l0.i8)
q=!1
if(e6!=null)if(e7!=null){q=e6.b[1]
q.toString
q=C.h.a8(A.bq(q)*100)
p=e7.b[1]
p.toString
p=q*A.iE(p)===Math.abs(c7.a)
q=p}if(q)return new B.I(l2,C.j,B.H(x.a))
e8=$.dEX().q(l3)
if(e8!=null){q=e8.b[1]
q.toString
a9=C.h.a8(A.bq(q)*100)
if(a9>0&&a9<Math.abs(c7.a))return n.$2(c7,a9)}e9=$.d20().q(l3)
if(e9!=null){q=e9.b[1]
q.toString
q=e5.$1(q)!=null}else q=!1
if(q)l0.bQ="delete "+B.e(e9.b[1])
f0=$.dD1().q(l3)
if(f0!=null){q=f0.b[1]
q.toString
q=e5.$1(q)!=null}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
f1=$.dCD().q(l3)
if(f1!=null){q=f1.b[1]
q.toString
f2=e5.$1(q)
if(f2!=null){f2.db=null
f2.db=f2.aT()
k8=f2.d
f2.d=B.ak(B.K(k8),B.V(k8),B.ab(k8)-1,0,0,0,0)
l0.bR=l0.b8=l0.bu=""
return new B.I(l2,C.j,B.aG([f2],x.a))}}f3=$.dDM().q(l3)
if(f3!=null){q=f3.b
p=q[1]
p.toString
k=e5.$1(p)
p=q[3]
p.toString
a9=C.h.a8(A.bq(p)*100)
if(k!=null){p=k.a
q=q[2]
q.toString
q=Math.abs(p)===C.h.a8(A.bq(q)*100)}else q=!1
if(q)return n.$2(k,a9)}f4=$.dF7().q(l3)
if(f4!=null){q=f4.b
p=q[2]
p.toString
f5=new B.n(k8,new A.bXI(C.h.a8(A.bq(p)*100)),x.i)
if(f5.gt(0)===1){k8=f5.gT(0)
q=q[1]
q.toString
return n.$2(k8,C.h.a8(A.bq(q)*100))}}f6=$.dFw().q(l3)
if(f6!=null){q=f6.b
p=q[1]
p.toString
k=e5.$1(p)
if(k!=null){k8=q[2]
k8.toString
return n.$2(k,C.h.a8(A.bq(k8)*100))}}f7=$.dFh().q(l3)
if(f7!=null){q=f7.b
p=q[2]
p.toString
k=e5.$1(p)
if(k!=null){k8=k.a
q=q[1]
q.toString
return n.$2(k,Math.abs(k8)+C.h.a8(A.bq(q)*100))}}if(k8.length===2){q=$.dFA()
q=q.b.test(l3)}else q=!1
if(q)l0.bQ=k7
f8=$.dCK().q(l3)
if(f8!=null){q=f8.b[1]
q.toString
q=e5.$1(q)!=null
b5=f8}else{b5=k4
q=!1}if(q)l0.bQ="delete "+B.e(b5.b[1])
f9=$.dCI().q(l3)
q=!1
if(f9!=null){p=f9.b
o=p[1]
o.toString
if(e5.$1(o)!=null){q=p[2]
q.toString
q=A.da(A.cT(q).a).length!==0}b5=f9}else b5=k4
if(q){q=b5.b
l0.bQ="delete "+B.e(q[1])+", "+B.e(q[2])}q=$.dFC().q(l3)
g0=q==null?k4:q.b[1]
q=c7.db
g1=q==null?k4:Math.abs(q.a)
if(g0!=null&&g1!=null&&C.h.a8(g1/2)===Math.abs(c7.a))return n.$2(c7,C.h.a8(g1/A.iE(g0)))
g2=B.a3(new B.n(k8,new A.bXJ(),x.i))
if(g2!=null){q=$.dC0()
q=q.b.test(l3)}else q=!1
if(q){for(w=k8.length,s=0;s<w;++s){k=k8[s]
k.b=g2.b
k.f=g2.f
k.as=null
k.y=g2.y}l0.bR=l0.b8=l0.bu=""
return new B.I(l2,C.j,B.bw(k8,x.a))}g3=$.dDK().q(l3)
if(g3!=null){q=g3.b
p=q[1]
p.toString
k=e5.$1(p)
if(k!=null){p=k.a
o=q[3]
o.toString
o=Math.abs(p)===C.h.a8(A.bq(o)*100)
p=o}else p=!1
if(p){k8=q[2]
k8.toString
return n.$2(k,C.h.a8(A.bq(k8)*100))}}g4=$.dDL().q(l3)
if(g4!=null){q=g4.b
p=q[1]
p.toString
g5=e5.$1(p)
if(g5!=null){k8=g5.a
q=q[2]
q.toString
return n.$2(g5,Math.abs(k8)+C.h.a8(A.bq(q)*100))}}g6=$.dF9().q(l3)
if(g6!=null){q=g6.b
p=q[2]
p.toString
g7=e5.$1(p)
p=q[4]
p.toString
g8=e5.$1(p)
if(g7!=null&&g8!=null&&g7!==g8){k8=q[1]
k8.toString
n.$2(g7,C.h.a8(A.bq(k8)*100))
q=q[3]
q.toString
n.$2(g8,C.h.a8(A.bq(q)*100))
return new B.I(l2,C.j,B.aG([g7,g8],x.a))}}g9=$.dDI().q(l3)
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
return new B.I(l2,C.j,B.aG([g7,g8],x.a))}}h0=$.dDT().q(l3)
if(h0!=null){q=h0.b
p=q[1]
if(p==null)p=q[2]
q=p==null?q[3]:p
q.toString
if(e5.$1(q)!=null)l0.bQ=k8.length===1?k6:"delete "+q}if(k8.length>1){q=$.dCj()
q=q.b.test(l3)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dFt().q(l3)
h1=q==null?k4:q.b[1]
if(h1!=null)if(k8.length===1&&e5.$1(h1)!=null)l0.bQ=k6
if(k8.length>1){h2=$.dDV().q(l3)
q=h2==null
h3=q?k4:h2.b[1]
if(h3==null)h3=q?k4:h2.b[2]
if(h3!=null&&e5.$1(h3)!=null)l0.bQ="delete "+h3
f=$.dCV().q(l3)
if(f!=null){q=f.b[1]
q.toString
q=e5.$1(q)!=null}else q=!1
if(q){q=f.b
l0.bQ="everything except "+B.e(q[1])+" was "+B.e(q[2])}h4=$.dCY().q(l3)
if(h4!=null&&C.b.gE(k8).c.length!==0)l0.bQ=(C.b.gE(k8).c+" and "+c7.c+" "+B.e(h4.b[1])).toLowerCase()}h5=$.dFz().q(l3)
if(h5!=null){q=h5.b
p=q[1]
p.toString
h6=e5.$1(p)
if(h6!=null){p=q[2]
p.toString
p=A.da(A.cT(p).a).length!==0
k=h6}else{k=k4
p=!1}if(p){k.db=null
k.db=k.aT()
k8=q[2]
k8.toString
k.c=A.ld(k8)
l0.bR=l0.b8=l0.bu=""
return new B.I(l2,C.j,B.aG([k],x.a))}}b0=$.dDD().q(l3)
if(b0!=null){q=b0.b
p=q[1]
p.toString
g7=e5.$1(p)
q=q[2]
q.toString
g8=e5.$1(q)
if(g7!=null&&g8!=null&&g7!==g8&&g7.d.l(0,g8.d)){k8=g7.a
q=g8.a
w.V(l2,g8)
return n.$2(g7,Math.abs(k8)+Math.abs(q))}}h7=$.dFk().q(l3)
if(h7==null)h8=k4
else{q=h7.b
p=q[1]
if(p==null){q=q[2]
q.toString}else q=p
h8=e5.$1(q)}if(h8!=null)return n.$2(h8,Math.abs(h8.a)*2)
h9=$.dEC().q(l3)
if(h9==null)i0=k4
else{q=h9.b[1]
q.toString
i0=e5.$1(q)}if(i0!=null){i0.db=null
i0.db=i0.aT()
k8=h9.b[2]
k8.toString
i0.c=A.ld(k8)
l0.bR=l0.b8=l0.bu=""
return new B.I(l2,C.j,B.aG([i0],x.a))}if(c7===w.gG(l2)){i1=Math.abs(c7.a)
q=$.dFP()
if(q.b.test(l3)&&i1>=1000)return n.$2(c7,C.e.a6(i1,10))
q=$.dFO()
if(q.b.test(l3))return n.$2(c7,i1*10)
q=$.dFH()
if(q.b.test(l3))return n.$2(c7,i1*2)
q=$.dFL().q(l3)
d5=q==null?k4:q.b[1]
if(d5==null){q=$.dEW().q(l3)
d5=q==null?k4:q.b[1]}a9=d5==null?0:C.h.a8(A.bq(d5)*100)
if(a9>i1&&a9<=i1*2)return n.$2(c7,a9)}i2=$.dFv().q(l3)
if(i2!=null){q=i2.b
p=q[1]
p.toString
p=e5.$1(p)
p=p==null?k4:Math.abs(p.a)
q=q[2]
q.toString
q=p===C.h.a8(A.bq(q)*100)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dDR()
if(q.b.test(l3)){c7.db=null
c7.db=c7.aT()
c7.y=null
c7.Q=!1
c7.b=c7.as=null
l0.bR=l0.b8=l0.bu=""
return new B.I(l2,C.j,B.aG([c7],x.a))}i3=$.dC3().q(l3)
if(i3!=null){q=x.X
l=B.a3(new B.n(new B.i2(w.jk(l2,new A.bXK(),x.T),q),new A.bXL(i3),q.i("n<w.E>")))
if(l!=null)l0.bQ=B.e(i3.b[1])+" in a new category "+l}q=$.dD7().q(l3)
i4=q==null?k4:q.b[1]
if(i4!=null){a9=C.h.a8(A.bq(i4)*100)
i1=Math.abs(c7.a)
if(a9>i1&&a9<=i1*3/2)return n.$2(c7,a9)}q=$.dC8().q(l3)
i5=q==null?k4:q.b[1]
if(i5!=null){q=$.d1Z()
p=l0.i8
q=q.b.test(p)}else q=!1
if(q)l0.bQ="delete "+i5
q=$.dEd()
if(q.b.test(l3)){q=B.b("\\bhalf\\b",!1,!1)
p=l0.i8
q=q.b.test(p)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dDl()
if(q.b.test(l3)&&k8.length>1)return new B.I(l2,C.j,B.H(x.a))
q=$.dDA().q(l3)
i6=q==null?k4:q.b[1]
if(i6!=null&&k8.length>1&&C.h.a8(A.bq(i6)*100)===C.b.cb(k8,0,new A.bXD(),x.S))return new B.I(l2,C.j,B.H(x.a))
q=$.dC2().q(l0.i8)
i7=q==null?k4:q.b[1]
if(i7!=null){q=$.dC9()
q=q.b.test(l3)}else q=!1
if(q)l0.bQ=l3+" "+i7
q=$.dFa()
if(q.b.test(l3)&&k8.length>1)l0.bQ=k7
k8=$.dCo().q(l3)
d6=k8==null?k4:k8.b[1]
if(d6!=null&&!c7.Q&&c7.y==null&&!C.c.ab(d6.toLowerCase(),"a ")){c7.db=null
c7.db=c7.aT()
c7.c=A.ld(d6)
l0.bR=l0.b8=l0.bu=""
return new B.I(l2,C.j,B.aG([c7],x.a))}k8=$.dCB().q(l3)
i8=k8==null?k4:k8.b[1]
if(i8!=null)l0.bQ="that was "+(C.c.ab(i8,"the ")?"on ":"")+i8
k8=$.dCC()
if(k8.b.test(l3)){i9=c7.d
c7.db=null
c7.db=c7.aT()
c7.d=B.ak(B.K(i9),B.V(i9),B.ab(i9)-1,0,0,0,0)
l0.bR=l0.b8=l0.bu=""
return new B.I(l2,C.j,B.aG([c7],x.a))}k8=$.dEu().q(l3)
j0=k8==null?k4:k8.b[1]
if(j0!=null)return n.$2(c7,Math.abs(c7.a)+C.h.a8(A.bq(j0)*100))
k8=$.dEi().q(l3)
k8=k8==null?k4:k8.b[1]
j1=A.iE(k8==null?"":k8)
if(j1>1)return n.$2(c7,Math.abs(c7.a)*j1)
k8=$.dFI()
if(k8.b.test(l3))return new B.I(l2,C.j,B.H(x.a))
k8=$.dCM()
if(k8.b.test(l3))l0.bQ=k6
j2=$.dDu().q(l3)
if(j2!=null){k8=j2.b
q=k8[1]
l0.bQ="minus "+B.e(q==null?k8[2]:q)}k8=$.dEQ()
if(k8.b.test(l3))l0.bQ="start over"
k8=$.dEg().q(l3)
j3=k8==null?k4:k8.b[1]
if(j3!=null){a9=C.h.a8(A.bq(j3)*100)
i1=Math.abs(c7.a)
if(C.e.S(i1,100)===0&&a9>i1&&a9<i1+100)return n.$2(c7,a9)}j4=$.dEO().q(l3)
k8=j4==null
j5=k8?k4:j4.b[1]
if(j5==null)j5=k8?k4:j4.b[2]
if(j5!=null)l0.bQ="no it was "+j5
k8=$.dC_()
q=l0.i8
j6=k8.b.test(q)&&c7===w.gG(l2)?$.dF3().q(l3):k4
k8=$.dEo().q(l3)
if(k8==null)k8=j6
k8=k8==null?k4:k8.b[1]
j7=A.iE(k8==null?"":k8)
if(j7>1)return n.$2(c7,Math.abs(c7.a)*j7)
j8=$.dFK().q(l3)
if(j8!=null){k8=j8.b
w=k8[2]
if(w==null){k8=k8[3]
k8.toString}else k8=w
a9=C.h.a8(A.bq(k8)*100)
i1=Math.abs(c7.a)
if(a9>i1&&a9<i1*2)return n.$2(c7,a9)}j9=$.dE4().q(l3)
if(j9!=null){k8=j9.b
l0.bQ="plus "+B.e(k8[1])+" "+B.e(k8[2])}k8=$.dCX()
if(k8.b.test(l3)){a9=l0.je
return a9>Math.abs(c7.a)?n.$2(c7,a9):new B.I(l2,C.j,B.H(x.a))}if(c7.z!=null){k8=$.dE7()
k8=k8.b.test(l3)}else k8=!1
if(k8)l0.bQ="not monthly"
if(c7.z==null)k0=k4
else{k8=$.dD5().q(l3)
k0=k8==null?k4:k8.b[1]}if(k0!=null)return n.$2(c7,C.h.a8(A.bq(k0)*100))
k8=$.dDS()
if(k8.b.test(l3))return new B.I(l2,C.j,B.H(x.a))
k8=$.dCR().q(l3)
if(k8==null)k1=k4
else{k8=k8.b[1]
k1=k8==null?k4:k8.toLowerCase()}if(k1!=null){switch(k1){case"third":k8=3
break
case"quarter":k8=4
break
default:k8=2
break}return n.$2(c7,C.h.a8(Math.abs(c7.a)/k8))}k8=$.dEJ().q(l3)
k2=k8==null?k4:k8.b[1]
if(k2!=null&&A.da(A.cT(k2).a).length!==0)l0.bQ=k2+" "+C.h.ao(Math.abs(c7.a)/100,2)
k3=$.dEK().q(l3)
if(k3!=null){k8=k3.b[1]
k8.toString
k8=A.da(A.cT(k8).a).length!==0}else k8=!1
if(k8){a9=C.h.ao(Math.abs(c7.a)/100,2)
k8=k3.b
w=k8[1]
k8=k8[2]==null?a9:C.h.ao(A.bq(a9)/2,2)
l0.bQ=B.e(w)+" "+k8}return k4},
v(d){return B.b(d,!1,!1)},
iE(d){var w=B.aY(d,null)
if(w==null)w=D.We.h(0,d.toLowerCase())
return w==null?0:w},
cXn(d,e,f){var w,v,u,t,s,r,q=d.length
if(q===0||q+e.length>200)return!1
q=$.dGj()
if(q.b.test(e)){q=$.dGq()
q=q.b.test(d)}else q=!1
if(q)return!1
q=$.dHj()
if(q.b.test(e)){w=$.u7
$.u7=!0
v=A.ao0(A.E1(d))
$.u7=w
q=!A.Yk(d).O0(A.Yk(v))}else q=!1
if(q)return!1
q=C.c.W(d)
u=C.c.W(e)
t=q+" # "+u
if(f){s=$.dGl()
s=s.b.test(t)}else s=!1
if(s)return!0
if(C.b.A($.dHd(),new A.bZr(t))&&!A.e7g(d,e))return!0
if(A.e73(q,u))return!0
q=B.b("^\\W*(?:(?:i|we|and|but|then|so)\\W+)*(?:gave|paid|pay|handed|(?:got )?(?:another )?\\D?\\d\\S*(?: \\w+)? off|got \\D?\\d\\S* )",!1,!1)
if(!q.b.test(e)&&A.bYN(d,e))return!0
q=$.pR()
if(!q.b.test(e))return!1
q=$.dGV().q(d)
r=q==null?null:q.b[1]
if(r!=null){q=B.b("\\b(?:and|other|today|back|third|second|fourth)\\b",!1,!1)
q=q.b.test(r)&&A.da(A.cT(r).a).length!==0}else q=!1
return q},
e7g(d,e){var w,v,u=$.dHe()
if(u.b.test(d)){u=B.b("[a-z] (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$",!1,!1)
u=!u.b.test(e)}else u=!0
if(u)return!1
w=A.da(A.cT(d).a)
v=A.da(A.cT(e).a)
return w.length!==0&&v.length!==0&&C.b.gE(C.b.gG(w).e.a)!==C.b.gE(C.b.gG(v).e.a)},
e7e(d,e,f,g,h){var w,v,u,t,s,r,q,p=C.c.F(h,B.b("\\btwice\\b",!1,!1),"2 times"),o=g.b,n=J.al(o)
if(n.gt(o)===1){w=$.d2f()
w=w.b.test(p)}else w=!1
if(w)d.nm=p
w=g.a
v=J.al(w)
if(v.gt(w)===f.length){u=$.dHm()
u=u.b.test(h)}else u=!1
if(u){u=B.bg(w,0,x.a)
t=B.F(u)
d.lS=new B.ei(new B.n(u,new A.bZA(f),t.i("n<w.E>")),new A.bZB(),t.i("ei<w.E,l>")).cb(0,-1,new A.bZC(),x.S)}u=!1
if(n.ga3(o)){t=g.c
if(t.gt(t)===1){t=$.a2E()
if(t.b.test(h)){u=$.pR()
u=!u.b.test(h)}}}if(u)d.ek=v.by(w,g.c.gT(0))
if(n.gt(o)===1){o=$.dGc()
o=o.b.test(h)}else o=!1
if(o)d.lo=!0
s=d.e5
d.e5=""
if(s.length!==0){d.nj=s
return}o=!0
if(f.length!==0)if(!d.dU)if(v.gt(w)===f.length){n=$.dHp()
if(!n.b.test(h)){o=$.awT()
o=o.b.test(h)||!e.eU(h)}}if(o)return
o=B.c([],x.t)
for(n=B.bg(w,0,x.a),u=J.Z(n.a),n=n.b,t=new B.bO(u,n);t.k();){r=t.c
r=r>=0?new B.d(n+r,u.gu()):B.a4(B.aV())
q=r.a
if(!A.B_(r.b,f[q]))o.push(q)}n=o.length
if(n>1)return
n=n!==0&&f[C.b.gT(o)].c.length!==0&&v.h(w,C.b.gT(o)).c!==f[C.b.gT(o)].c&&v.h(w,C.b.gT(o)).a===f[C.b.gT(o)].a
d.lp=n
if(o.length!==0&&!n)return
d.nj=h
d.lQ=f},
e7b(d,e,f){var w,v,u,t,s,r,q,p,o,n,m=null,l=d.eI.length===0?m:$.dHo().q(f)
if(l!=null){w=l.b
d.bQ=B.e(w[1])+"."+B.e(w[2])}w=$.a2E()
if(w.b.test(f))return!1
v=$.dG7().q(f)
u=$.dG6().q(f)
w=v==null
t=w?m:v.b[1]
if(t==null)t=u==null?m:u.b[2]
if(t!=null){w=w?m:v.b[2]
if(w==null){w=u.b[1]
w.toString}s=A.cUn(e,w)
if(s.length<2)return!1
w=B.c([],x.s)
for(r=s.length,q=t+" ",p=0;p<s.length;s.length===r||(0,B.o)(s),++p)w.push(q+s[p])
d.eI=w
d.bR=d.b8=d.bu=""
return!0}w=$.d29().q(f)
o=w==null?m:w.b[1]
if(o==null||!e.eU(o))return!1
n=C.c.F(d.bu,". ","")
if(d.eI.length===0&&n.length===0)return!1
w=B.c([],x.s)
r=d.eI
if(r.length===0)w.push(n)
else C.b.C(w,r)
w.push(o)
s=A.cUn(e,C.b.aa(w," and "))
if(s.length<2)return!1
d.eI=s
d.bR=d.b8=d.bu=""
return!0},
E2(d,e){var w,v=A.cT(e).a,u=B.a3(new B.n(v,new A.bYR(),B.z(v).i("n<1>")))
if(u==null)return 0
if(u.f)return u.d
w=u.e
if(w==null)w=0
if(w>99){v=Math.abs(d.a)
v=Math.abs(w-v)<Math.abs(w*100-v)}else v=!1
return v?w:w*100},
e76(d5,d6,d7,d8,d9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3=null,d4=$.dGk().q(d8)
if((d4==null?d3:d4.b[5])!=null){w=new A.bZc()
v=d4.b
u=v[1]
u.toString
u=w.$1(u)
t=v[3]
t.toString
s=u-w.$1(t)
if(s>0){d5.bQ=B.e(v[5])+" "+C.h.ao(s,2)
return d3}}r=d5.pk
q=d5.lq
p=d5.iB
d5.pk=null
d5.lq=!1
d5.iB=""
w=J.aX(d7)
o=B.aB(w.aV(d7,new A.bYU()))
if(o==null)return d3
if(r!=null&&r.a<w.gt(d7)){v=$.dGK()
if(v.b.test(d8)){n=w.h(d7,r.a)
n.bq(r.b)
d5.bR=d5.b8=d5.bu=""
return new B.I(d7,C.j,B.aG([n],x.a))}v=$.dHz()
if(v.b.test(d8))return new B.I(d7,C.j,B.H(x.a))}m=$.dHA().q(d8)
if(m==null)m=$.dHg().q(d8)
l=$.dGA().q(d8)
k=m==null?l:m
if(k!=null){j=Math.abs(o.a)
v=k.b[1]
v.toString
s=A.E2(o,v)
if(s===j)return new B.I(d7,C.j,B.H(x.a))
if(s>0&&Math.abs(s-j)*2<=j){if(l!=null)d5.pk=new B.d(w.by(d7,o),j)
o.db=null
o.db=o.aT()
o.bq(s)
d5.bR=d5.b8=d5.bu=""
return new B.I(d7,C.j,B.aG([o],x.a))}}if(q){v=$.dGn()
v=v.b.test(d8)}else v=!1
if(v){d5.lq=!0
return new B.I(d7,C.j,B.H(x.a))}i=$.dGs().q(d8)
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
s=A.E2(o,v)}v=B.b("\\b(?:them|him|her|with|over|handed)\\b",!1,!1)
g=v.b.test(d8)
v=o.a
u=g?1:1.35
if(s>Math.abs(v)*u&&C.e.S(s,500)===0){d5.lq=!0
d5.je=s
d5.bR=d5.b8=d5.bu=""
return new B.I(d7,C.j,B.H(x.a))}}f=d5.ki
v=!1
if(f!=null)if(d5.hz.length!==0)if(f<w.gt(d7))if(C.b.aJ(d5.hz,new A.bYV(d7))){v=$.d2g()
v=v.b.test(d8)}if(v){n=w.h(d7,f)
v=B.c([],x.R)
for(u=d5.hz,t=u.length,e=0;e<u.length;u.length===t||(0,B.o)(u),++e)v.push(w.h(d7,u[e]))
n.bq(C.b.cb(v,Math.abs(n.a),new A.bYW(),x.S))
for(w=v.length,e=0;e<w;++e){d=v[e]
d.db=null
d.e=!1}d5.hz=B.c([],x.t)
d5.ki=null
d5.nh=!1
d5.bR=d5.b8=d5.bu=""
w=B.aG([n],x.a)
w.C(0,v)
return new B.I(d7,C.j,w)}a0=d5.ek
a1=d5.bP
a2=d5.e6
d5.ek=-1
d5.bP=!1
d5.e6=""
a3=$.dGG().q(d8)
if(a3!=null&&o===w.gG(d7)&&o.c.toLowerCase()===a3.b[1].toLowerCase()){v=a3.b[2]
v.toString
s=A.E2(o,v)
j=Math.abs(o.a)
if(s!==j&&Math.abs(s-j)*5<=j){o.db=null
o.db=o.aT()
o.bq(s)
d5.bR=d5.b8=d5.bu=""
return new B.I(d7,C.j,B.aG([o],x.a))}}a4=d5.jf
d5.jf=""
if(a4.length!==0){s=$.cSM().q(d8)
if(s!=null){v=s.b[1]
v.toString
v=A.E2(o,v)<Math.abs(o.a)}else v=!1
if(v){d5.bR=d5.b8=d5.bu=""
d5.bQ=B.e(s.b[1])+" of that was "+a4
return d3}}v=$.dHs().q(d8)
a5=v==null?d3:v.b[1]
if(a5!=null&&d6.eU(a5)){d5.jf=a5
return new B.I(d7,C.j,B.H(x.a))}a6=d5.nm
d5.nm=""
a7=a6.length===0?d3:$.dGJ().q(d8)
if(a7!=null){v=$.d2f().q(a6).b
u=v.index
v=v[1].length
t=a7.b[1]
t.toString
a8=C.c.da(a6,u,u+v,t)
s=E.oT(d6.aU(C.j,a8,d9).b)
if(s!=null){o.db=null
o.db=o.aT()
o.bq(Math.abs(s.a))
d5.nm=a8
d5.bR=d5.b8=d5.bu=""
return new B.I(d7,C.j,B.aG([o],x.a))}}a9=$.dG1().q(d8)
if(a9!=null){v=a9.b
u=v[2]
u.toString
b0=d6.vd(u,"")
b1=v[1].toLowerCase()
if(b0!=null&&w.A(d7,new A.bZ4(b1))){v=B.c([],x.R)
for(w=w.gI(d7);w.k();){u=w.gu()
if(u.e)t=!(u.x!=null&&u.w!=null)&&!u.at&&u.c.toLowerCase()!==b1
else t=!1
if(t)v.push(u)}for(w=v.length,e=0;e<v.length;v.length===w||(0,B.o)(v),++e){n=v[e]
n.db=null
n.db=n.aT()
n.b=b0
n.y=null
n.f=n.Q=!1
n.as=null}d5.bR=d5.b8=d5.bu=""
return new B.I(d7,C.j,B.bw(v,x.a))}}v=$.dG4()
if(v.b.test(d8)){d5.bP=!0
return new B.I(d7,C.j,B.H(x.a))}if(a1){v=$.dGS()
v=v.b.test(d8)}else v=!1
if(v)return new B.I(d7,C.j,B.H(x.a))
b2=$.dFQ().q(d8)
if(b2!=null){v=b2.b[1]
v.toString
s=A.E2(o,v)
b3=Math.abs(o.a)
if(s>0&&s<b3&&C.e.S(b3,s)===0&&C.e.f3(b3,s)<32)return new B.I(d7,C.j,B.H(x.a))}b4=$.dHq().q(d8)
if(b4!=null)d5.bQ="rounded up to "+B.e(b4.b[1])
b5=new A.bYS(d7)
b6=new A.bYT(d5,d7)
if(a0<0||a0>=w.gt(d7))b7=d3
else{v=$.dFW().q(d8)
b7=v==null?d3:v.b[1]}if(b7!=null){v=B.a3(d6.aU(C.j,"lunch 1 "+b7,d9).b)
b8=v==null?d3:v.d
if(b8!=null)return b6.$2(B.c([w.h(d7,a0)],x.R),new A.bZ5(b8))}b9=$.dGC().q(d8)
if(b9!=null){c0=w.aV(d7,new A.bZ6()).gt(0)
if(c0!==2)v=c0>2&&b9.b[1]!=="two"
else v=!0
if(v){d5.bR=d5.b8=d5.bu=""
return d6.aU(d7,"put them together",d9)}}v=p.length!==0
if(v){c1=$.dH1().q(d8)
if(c1==null)b0=d3
else{u=c1.b[2]
u.toString
b0=d6.vd(C.c.F(u,B.b("^ (?:in|into|under|to) (?:the )?",!1,!1),""),"")}if(b0!=null)return b6.$2(b5.$1(p),new A.bZ7(b0))
u=$.d2a()
if(u.b.test(d8))return b6.$2(b5.$1(p),new A.bZ8())}u=$.dH8()
if(u.b.test(d8)){if(v)c2=b5.$1(p)
else{v=d5.ni
if(v.length===0){v=B.c([],x.R)
c2=v}else{v=A.dbo(v)
u=B.z(v).i("j7<1,aM>")
v=B.x(new B.j7(v,b5,u),u.i("w.E"))
c2=v}}if(J.aD(c2)!==0){d5.ni=""
return b6.$2(c2,new A.bZ9())}}v=$.a2E()
u=!1
if(!v.b.test(d8)){v=$.dGi()
if(v.b.test(d8)){v=$.dGT()
if(!v.b.test(d8))if(d6.eU(d8)){v=$.dHk()
v=v.b.test(d8)}else v=!0
else v=u}else v=u}else v=u
if(v)return new B.I(d7,C.j,B.H(x.a))
c3=d5.i9
d5.i9=!1
if(c3){v=$.pR()
v=v.b.test(d8)}else v=!1
if(v){s=$.cSM().q(d8)
if(s!=null){v=s.b[1]
v.toString
c0=A.E2(o,v)
if(c0>0)return b6.$2(B.c([o],x.R),new A.bZa(c0))}}v=$.dHt()
if(v.b.test(d8)){d5.i9=!0
return new B.I(d7,C.j,B.H(x.a))}c4=new A.bZd()
v=o.db
j=v==null?d3:Math.abs(v.a)
v=$.dGb().b
if(v.test(d8)&&j!=null&&j!==Math.abs(o.a)&&J.q(c4.$1(j),c4.$1(Math.abs(o.a))))return new B.I(d7,C.j,B.H(x.a))
if(v.test(d8)){d5.i9=!0
c0=Math.abs(o.a)
f=C.e.a6(c0,100)
if(f<11||f>99||C.e.S(f,10)===0||C.e.S(f,11)===0)return new B.I(d7,C.j,B.H(x.a))
return b6.$2(B.c([o],x.R),new A.bZb(f,c0))}v=$.dG_()
if(v.b.test(d8))return b6.$2(B.c([o],x.R),new A.bYX())
c5=$.dGL().q(d8)
if(c5!=null){v=c5.b[1]
v.toString
v=d6.vd(v,"")==o.b}else v=!1
if(v){v=c5.b[2]
v.toString
b0=d6.vd(v,"")
v=b0==null
if(!v&&b0!==o.b)return b6.$2(B.c([o],x.R),new A.bYY(b0))
if(v)return b6.$2(B.c([o],x.R),new A.bYZ(c5))}v=$.dGX()
if(v.b.test(d8)){v=B.c([],x.R)
for(w=w.gI(d7);w.k();){u=w.gu()
if(u.e)t=!(u.x!=null&&u.w!=null)&&!u.at
else t=!1
if(t)v.push(u)}return b6.$2(v,new A.bZ_())}c6=$.dH9().q(d8)
v=B.c([],x.R)
for(u=w.gI(d7);u.k();){t=u.gu()
if(t.e)c7=!(t.x!=null&&t.w!=null)&&!t.at
else c7=!1
if(c7)v.push(t)}u=!1
if(c6!=null)if(v.length===2)if(C.b.aJ(v,new A.bZ0())){u=v[0]
t=u.c
c7=v[1]
u=t!==c7.c&&Math.abs(u.a)!==Math.abs(c7.a)}if(u){u=v[0].a
t=v[1].a
c7=c6.b
n=v[Math.abs(u)>Math.abs(t)===(c7[1]!=null)?0:1]
d8=C.c.da(d8,c7.index,c6.gbk(),"the "+n.c)
d5.bQ=d8}c8=$.dHv().q(d8)
if(c8!=null){n=B.aB(w.aV(d7,new A.bZ1(c8)))
if(n!=null){d8=C.c.da(d8,c8.b.index,c8.gbk(),"the "+n.c)
d5.bQ=d8}}v=$.dGh().q(d8)
if(v==null)c9=d3
else{v=v.b[1]
c9=v==null?d3:v.toLowerCase()}if(c9!=null){d0=w.dk(d7,new A.bZ2(c9))
v=B.c([],x.s)
u=w.dO(d7,d0<0?w.gt(d7):d0)
t=u.$ti
u=new B.b0(u,u.gt(0),t.i("b0<aK.E>"))
t=t.i("aK.E")
while(u.k()){c7=u.d
if(c7==null)c7=t.a(c7)
if(c7.e&&c7.c.length!==0)v.push(c7.c)}if(v.length===1)d5.iB=C.b.gT(v).toLowerCase()
if(v.length>1)d5.ni=C.b.aa(v," and ")
if(v.length!==0)return new B.I(d7,C.j,B.H(x.a))}d1=w.gt(d7)<2?d3:$.dGR().q(d8)
if(d1!=null){w=d1.b[1]
w.toString
d5.e6=w
return new B.I(d7,C.j,B.H(x.a))}v=$.dGQ().q(d8)
if(v==null)d2=d3
else{v=v.b[1]
d2=v==null?d3:v.toLowerCase()}if(d2!=null&&w.A(d7,new A.bZ3(d2))){if(a2.length!==0){d5.bQ="the "+d2+" "+a2
return d3}d5.iB=d2}return d3},
e7f(c6,c7,c8,c9,d0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=null,c5=$.dGI()
if(c5.b.test(c9))c6.bQ="new category"
w=A.e7_(c6,c7,c8,c9,d0)
if(w!=null)return w
c5=x.R
v=B.c([],c5)
for(u=J.aX(c8),t=u.gI(c8);t.k();){s=t.gu()
if(s.e)r=!(s.x!=null&&s.w!=null)&&!s.at
else r=!1
if(r)v.push(s)}q=new A.bZF(v)
if(v.length!==0){p=$.dGp().q(c9)
if(p!=null){t=p.b
s=t[1]
o=("all "+B.e(s==null?t[2]:s)).toLowerCase()}else{t=$.dGo().q(c9)
if(t==null)o=c4
else{t=t.b[1]
t=t==null?c4:t.toLowerCase()
o=t}}if(o!=null){n=o==="both"?2:A.iE(C.b.gG(o.split(" ")))
m=n===0?v:B.b9(v,v.length-n,c4,x.a)
if(n<=v.length&&J.aD(m)>1){for(c5=J.Z(m);c5.k();){v=c5.gu()
v.db=null
v.db=v.aT()
u=v.a
t=Math.abs(C.h.a8(Math.abs(u)/2))
v.a=u<0?-t:t}c6.bR=c6.b8=c6.bu=""
return new B.I(c8,C.j,B.bw(m,x.a))}}l=$.dG5().q(c9)
t=l==null
k=t?c4:l.b[1]
if(k==null)k=t?c4:l.b[2]
if(k!=null&&q.$1(k))c6.bQ=k+" was "+B.e(l.b[3])
t=$.dGv().q(c9)
j=t==null?c4:t.b[1]
if(j!=null)c6.bQ="that was "+C.b.gG(j.split(" "))+"'s treat"
i=$.dGO().q(c9)
if(i!=null){t=i.b
s=t[1]
s.toString
if(q.$1(s))c6.bQ="delete "+B.e(t[1])
else{s=B.b("^(?:it|that|this)$",!1,!1)
r=t[1]
r.toString
if(s.b.test(r))c6.bQ="that was "+B.e(t[2])+"'s treat"}}h=$.dGB().q(c9)
if(h!=null){t=h.b[2]
t.toString
t=q.$1(t)}else t=!1
if(t){t=h.b
c6.bQ="I meant "+B.e(t[1])+" instead of "+B.e(t[2])}t=$.dGz().q(c9)
g=t==null?c4:t.b[1]
if(g!=null)c6.bQ="no it was "+g
f=$.dGY().q(c9)
t=f==null
e=t?c4:f.b[1]
if(e==null)e=t?c4:f.b[2]
if(e!=null&&q.$1(e))c6.bQ="delete "+e
t=$.dFX().q(c9)
d=t==null?c4:t.b[1]
t=$.dH5().q(c6.i8)
a0=t==null?c4:t.b[1]
if(d!=null&&a0!=null)c6.bQ=a0+" "+d
a1=C.b.gG(v)
a2=$.dHb().q(c9)
if(a2!=null&&a1===u.gG(c8)){v=a2.b[1]
v.toString
a3=A.E2(a1,v)
a4=Math.abs(a1.a)
if(a4>0&&a3>a4&&C.e.S(a3,a4)===0&&a3<=a4*6){a1.db=null
a1.db=a1.aT()
a1.bq(a3)
c6.bR=c6.b8=c6.bu=""
return new B.I(c8,C.j,B.aG([a1],x.a))}}}a5=B.aB(c8)
v=!1
if(a5!=null)if(a5.e)if(a5.at)if(a5.y!=null){v=$.dGF()
v=v.b.test(c9)}if(v){a1=E.oT(c7.aU(C.j,c9,d0).b)
if(a1!=null)v=!(a1.x!=null&&a1.w!=null)&&a1.b==null&&a1.y==null&&a1.c.length!==0
else v=!1
if(v){a1.y=a5.y
c6.bR=c6.b8=c6.bu=""
v=B.x(u.fH(c8,u.gt(c8)-1),x.a)
v.push(a1)
return new B.I(v,B.c([a1],c5),F.aM)}}if(u.ga3(c8)){v=$.d2i()
v=v.b.test(c9)}else v=!1
if(v)return new B.I(c8,C.j,B.H(x.a))
v=$.d2i().q(c9)
if(v==null)a6=c4
else{v=v.b[1]
a6=v==null?c4:v.toLowerCase()}if(a6!=null&&u.A(c8,new A.bZD(a6)))c6.bQ="delete "+a6
a7=c6.nl
c6.nl=-1
v=!1
if(a7>=0)if(a7<u.gt(c8)){v=$.pR()
v=v.b.test(c9)}if(v){a1=u.h(c8,a7)
a3=c7.aU(C.j,"lunch "+c9,d0).b
v=J.al(a3)
if(v.gt(a3)===1){a1.bq(Math.abs(v.gT(a3).a))
c6.bR=c6.b8=c6.bu=""
return new B.I(c8,C.j,B.aG([a1],x.a))}}a8=$.dHl().q(c9)
if(a8!=null)c6.bQ="the "+B.e(a8.b[1])+" one is wrong"
a9=$.dG2().q(c9)
if(a9!=null){v=a9.b
if(v[4]==null){t=v[3]
t.toString
b0=t}else{t=v[3]
t.toString
t=B.dg(t)
b0=C.h.ao((t==null?0:t)/100,2)}t=B.b("increase|raise",!1,!1)
s=v[1]
s.toString
if(t.b.test(s)){v=v[2]
if(v==null)v="that"
v="add "+b0+" to "+v}else{v=v[2]
if(v==null)v="that"
v="take "+b0+" off "+v}c6.bQ=v}b1=c6.op
c6.op=C.pu
v=$.dHu()
if(v.b.test(c9)){v=B.c([],x.u)
for(t=u.gI(c8);t.k();)v.push(t.gu().e)
c6.op=v}v=$.dG0().q(c9)
if(v==null)b2=c4
else{v=v.b[1]
b2=v==null?c4:v.toLowerCase()}if(b1.length===u.gt(c8)&&b2!=null){v=x.a
t=B.H(v)
for(v=B.bg(c8,0,v),s=J.Z(v.a),v=v.b,r=new B.bO(s,v);r.k();){b3=r.c
b3=b3>=0?new B.d(v+b3,s.gu()):B.a4(B.aV())
a1=b3.b
if(b1[b3.a]&&!a1.e&&a1.c.toLowerCase()===b2)t.D(0,a1)}for(v=B.c1(t,t.r,t.$ti.c),s=v.$ti.c;v.k();){r=v.d
if(r==null)r=s.a(r)
r.e=!0
r.db=null}if(t.a!==0){c6.bR=c6.b8=c6.bu=""
return new B.I(c8,C.j,t)}}b4=B.aB(u.aV(c8,new A.bZE()))
v=$.dH6().q(c9)
if(v==null)v=$.dGa().q(c9)
b5=v==null?c4:v.b[1]
b6=$.dGr().q(c9)
v=b4==null
if(!v&&b6!=null){t=b6.b
s=t[1]
s.toString
b7=c7.vd(s,"")
s=t[2]
s.toString
b8=c7.vd(s,"")
s=b7==null
if(!((!s||b8!=null)&&b7!=b8)){r=!1
if(s)if(b8==null){b3=t[1]
b3.toString
if(c7.eU(b3)){r=t[2]
r.toString
r=c7.eU(r)}}}else r=!0
if(r){o=Math.abs(b4.a)
b9=C.e.a6(o,2)
c0=b4.aT()
c0.db=null
c0.bq(b9)
v=b8==null
if(v){u=t[2]
u.toString
u=A.ld(u)}else u=""
c0.c=u
if(v)c0.b=null
else c0.fA(b8)
b4.db=null
b4.db=b4.aT()
b4.bq(o-b9)
if(s){b4.b=null
v=t[1]
v.toString
b4.c=A.ld(v)}else b4.fA(b7)
c6.bR=c6.b8=c6.bu=""
v=x.a
u=B.x(c8,v)
u.push(c0)
return new B.I(u,B.c([c0],c5),B.aG([b4],v))}}t=b5==null
if(t){s=$.dFU().q(c9)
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
c6.bR=c6.b8=c6.bu=""
c6.nl=u.gt(c8)
v=x.a
u=B.x(c8,v)
u.push(a1)
return new B.I(u,B.c([a1],c5),B.H(v))}c5=B.c([],c5)
for(v=u.gI(c8);v.k();){u=v.gu()
if(u.e){t=u.d
t=B.K(t)===B.K(c2)&&B.V(t)===B.V(c2)&&B.ab(t)===B.ab(c2)}else t=!1
if(t)c5.push(u)}for(v=c5.length,c3=0;c3<c5.length;c5.length===v||(0,B.o)(c5),++c3){a1=c5[c3]
a1.db=null
a1.db=a1.aT()
a1.e=!1}c6.bR=c6.b8=c6.bu=""
return new B.I(c8,C.j,B.bw(c5,x.a))},
e7d(d,a0,a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null
d.bQ=C.c.v(a2,B.b("\\b(delete|remove) (?:all|everything) (?:but|apart from|besides)\\b",!1,!1),new A.bZw())
w=$.dFZ()
if(w.b.test(a2)){w=$.d2g()
w=!w.b.test(a2)}else w=!1
if(!w)if(J.dl(a1)){w=$.dFY()
w=w.b.test(a2)}else w=!1
else w=!0
if(w)return new B.I(a1,C.j,B.H(x.a))
w=$.awU()
if(w.b.test(a2))return d.eI.length===0?e:new B.I(a1,C.j,B.H(x.a))
w=J.aX(a1)
v=!1
if(w.A(a1,new A.bZx())){u=B.b("[$\xa3\u20ac]",!1,!1)
if(!u.b.test(a2)){u=$.dG3()
if(u.b.test(a2)){v=B.b("\\bfloor\\W*$",!1,!1)
v=v.b.test(a2)||!C.b.A(A.da(A.cT(a2).a),new A.bZy())}}}if(v)return new B.I(a1,C.j,B.H(x.a))
t=A.e76(d,a0,a1,a2,a3)
if(t!=null)return t
a2=d.bQ
s=d.oq
d.oq=""
if(s.length!==0){v=B.b("^\\W*[a-z]",!1,!1)
v=v.b.test(a2)}else v=!1
if(v){d.bQ="of that "+s+" "+a2
return e}r=$.dGd().q(a2)
if(r!=null){w=r.b
v=w[2]
v.toString
d.oq=v
w=w[1]
w.toString
d.bQ=w
return e}if(A.e7b(d,a0,a2))return new B.I(a1,C.j,B.H(x.a))
q=A.e7f(d,a0,a1,a2,a3)
if(q!=null)return q
p=d.nk
v=$.dGe()
d.nk=v.b.test(a2)
if(p){v=$.dGP()
v=v.b.test(a2)}else v=!1
if(v)return new B.I(a1,C.j,B.H(x.a))
v=w.aV(a1,new A.bZz())
o=B.x(v,v.$ti.i("w.E"))
n=B.aB(o)
m=d.mD
v=$.dG9()
d.mD=v.b.test(a2)
l=d.jB
v=$.dFT().q(a2)
v=v==null?e:v.b[1]
d.jB=v==null?"":v
k=d.lS
d.lS=-1
j=$.dGU().q(a2)
if(j!=null&&k>=0&&k<w.gt(a1)){i=w.h(a1,k)
h=Math.abs(i.a)
switch(j.b[1].toLowerCase()){case"third":w=3
break
case"quarter":w=4
break
default:w=2
break}i.e=!0
i.db=null
i.bq(h-C.h.a8(h/w))
d.bR=d.b8=d.bu=""
return new B.I(a1,C.j,B.aG([i],x.a))}w=n!=null
if(w){g=l.length===0?e:$.dFS().q(a2)
if(g!=null)d.bQ="no, "+B.e(g.b[1])+" "+l+" ago"
v=$.dHy()
if(!v.b.test(a2)){v=$.dH7()
v=v.b.test(a2)}else v=!0
if(v){d.bR=d.b8=d.bu=""
return new B.I(a1,C.j,B.H(x.a))}v=$.dHx()
if(v.b.test(a2))d.bQ="add a note"
f=m?$.dG8().q(a2):e
if(f!=null)d.bQ="no, on the "+B.e(f.b[1])}v=A.e7a(d,a0,a1,a2,a3)
if(v==null)v=A.e77(d,a0,a1,a2,a3)
if(v==null)v=A.e75(d,a0,a1,o,a2,a3)
if(v==null)v=A.e78(d,a0,a1,a2,a3)
if(v==null){if(w)w=n.x!=null&&n.w!=null
else w=!0
w=w?e:A.e79(d,a0,a1,n,a2,a3)}else w=v
return w},
e77(d,e,a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=d.kK
d.kK=null
w=d.nj
d.nj=""
v=$.dH4()
if(v.b.test(a1)){d.kK=D.e3d
d.bR=d.b8=d.bu=""
return new B.I(a0,C.j,B.H(x.a))}v=J.al(a0)
if(v.ga3(a0)&&f==null)return g
u=f!=null
if(u){t=$.dHw()
t=t.b.test(a1)}else t=!1
if(t){d.kK=f
return new B.I(a0,C.j,B.H(x.a))}if(u){s=f.a
w=f.b
v=$.d2b()
if(v.b.test(a1)){v=e.aU(C.j,w+" "+a1+" "+s,a2).b
if(J.dc(v)){d.bR=d.b8=d.bu=""
u=x.a
t=B.x(a0,u)
C.b.C(t,v)
return new B.I(t,v,B.H(u))}return g}v=$.cSL().q(a1)
r=v==null?g:v.b[1]
if(r==null)r=a1
v=$.d_p()
u=!0
if(!v.b.test("and "+r)){v=$.d2c()
if(!v.b.test(r)){v=B.b("^\\W*on the (?:\\d+(?:st|nd|rd|th)|first|second|third|fourth|fifth|tenth|fifteenth|twentieth|last(?: day)?)\\W*$",!1,!1)
v=v.b.test(r)}else v=u}else v=u
if(v){d.kK=new B.d(s+" "+r,w)
return new B.I(a0,C.j,B.H(x.a))}v=$.d2h().q(r)
q=v==null?g:v.b[1]
if(q==null)q=C.c.F(r,B.b("^\\W*(?:(?:i|we) )?(?:(?:was|were|went) )?(?:(?:at|to|in) )?(?:the )?",!1,!1),"")
if(e.eU(q)){d.kK=new B.d(s,q)
return new B.I(a0,C.j,B.H(x.a))}return g}u=$.a2g()
t=d.bu
if(u.b.test(t)){u=$.d2b()
u=!u.b.test(a1)&&e.eU(a1)}else u=!1
if(u){d.kK=new B.d(C.c.F(d.bu,B.b("^\\W*(?:and|then)\\W+(?:then\\W+)?",!1,!1),""),a1)
d.bR=d.b8=d.bu=""
return new B.I(a0,C.j,B.H(x.a))}p=$.dGw().q(a1)
if(p!=null){v=p.b[1]
v.toString
d.kK=new B.d(v,"")
d.bR=d.b8=d.bu=""
return new B.I(a0,C.j,B.H(x.a))}if(w.length!==0&&d.lQ.length===v.gt(a0)){u=new A.bZe(a0,d)
o=$.d2c().q(a1)
if(o!=null){v=o.b[1]
v.toString
d.kK=new B.d(v,w)
d.bR=d.b8=d.bu=""
return new B.I(u.$0(),C.j,B.H(x.a))}t=$.cSL().q(a1)
n=t==null?g:t.b[1]
if(d.lp&&n!=null&&e.eU(n))d.e5=n
t=$.pR()
if(t.b.test(a1))t=d.lp||A.e7c(w,a0,a1)
else t=!1
if(t){t=e.aU(C.j,w+" "+a1,a2).b
if(J.dc(t)){d.bR=d.b8=d.bu=""
v=x.a
u=B.x(u.$0(),v)
C.b.C(u,t)
return new B.I(u,t,B.H(v))}}}u=$.d29().q(a1)
m=u==null?g:u.b[1]
u=!1
if(m!=null)if(!C.c.j(m.toLowerCase(),"categor"))if(e.eU(m)){u=$.awT()
u=!u.b.test(m)&&!v.A(a0,new A.bZf(m))}if(u){d.kK=new B.d("",m)
d.bR=d.b8=d.bu=""
return new B.I(a0,C.j,B.H(x.a))}l=B.aB(v.aV(a0,new A.bZg()))
if(l!=null)u=!(l.x!=null&&l.w!=null)
else u=!1
if(u){u=$.dGH().q(a1)
k=u==null?g:u.b[1]
u=$.dGg().q(a1)
j=u==null?g:u.b[1]
i=e.cW("present")
u=!1
if(k!=null)if(e.eU(k))if(!v.A(a0,new A.bZh(k))){v=$.awT()
v=!v.b.test(k)}else v=u
else v=u
else v=u
if(v)f=new B.d("",k)
else{if(j!=null)if(!(i!=null&&i===l.b)){v=$.dGm()
u=l.c
v=v.b.test(u)}else v=!0
else v=!1
f=v?new B.d("","present for "+j):g}if(f!=null){d.kK=f
d.bR=d.b8=d.bu=""
return new B.I(a0,C.j,B.H(x.a))}}h=$.d2h().q(a1)
if(h!=null){v=h.b[1]
v.toString
v=e.eU(v)}else v=!1
if(v){v=h.b[1]
v.toString
d.kK=new B.d("",v)
d.bR=d.b8=d.bu=""
return new B.I(a0,C.j,B.H(x.a))}return g},
e7c(d,e,f){var w,v,u,t=C.c.bW(d.toLowerCase(),B.b("[^a-z&]+",!1,!1)),s=B.z(t).i("n<1>"),r=B.bw(new B.n(t,new A.bZs(),s),s.i("w.E"))
t=r.po(D.eGq)
if(!t.gaE(t)){t=B.b("[a-z] and [a-z]",!1,!1)
s=C.c.F(d,B.b("^\\W*(?:(?:oh|then|also|so|well)\\W+)+",!1,!1),"")
t=t.b.test(s)||J.de(e,new A.bZt(r))}else t=!0
if(t)return!1
t=B.b("^\\W*[a-z]",!1,!1)
if(t.b.test(f))return!0
t=A.cT(f).a
w=B.a3(new B.n(t,new A.bZu(),B.z(t).i("n<1>")))
t=B.aB(J.bJ(e,new A.bZv()))
v=t==null?null:Math.abs(t.a)
if(v==null)v=0
if(w==null)u=0
else if(w.f){t=w.d
u=t}else{t=w.e
t=(t==null?0:t)*100
u=t}return u!==0&&Math.abs(v-u)*4<=v},
dbo(d){var w=B.b("[^a-z& ,-]",!1,!1)
w=C.c.bW(B.B(d.toLowerCase(),w,""),B.b("\\s*(?:,|\\band\\b)\\s*",!1,!1))
w=new B.au(w,new A.bZp(),B.z(w).i("au<1,i>")).mW(0,new A.bZq())
w=B.x(w,w.$ti.i("w.E"))
return w},
dbn(d,e){var w=A.dbo(e)
return w.length>1&&C.b.aJ(w,new A.bZo(d))},
e75(d,e,f,g,h,i){var w,v,u,t,s,r,q=null,p=d.ni
d.ni=""
if(p.length!==0){w=C.c.F(C.c.F(C.c.F(p,B.b("^all (?:three|four)$",!1,!1),"all of them"),B.b("^all\\b(?! of)",!1,!1),"everything"),B.b("\\b(?:but|apart from|besides)\\b",!1,!1),"except")
v=$.d2a()
if(v.b.test(h)){d.bR=d.b8=d.bu=""
return e.aU(f,"delete "+w,i)}u=C.c.F(h,$.dGu(),"were ")
v=$.dFR()
if(v.b.test(u)){v=$.d2d()
v=!v.b.test(p)}else v=!1
if(v){d.bR=d.b8=d.bu=""
v=B.b("^\\W*(?:was|were|are|is)\\b",!1,!1)
return e.aU(f,v.b.test(u)?w+" "+u:w+" were "+u,i)}v=$.a2E()
if(v.b.test(h)&&A.dbn(g,p))d.bQ=p+" "+h}if(g.length>1&&A.dbn(g,h)){d.ni=C.c.W(h)
return new B.I(f,C.j,B.H(x.a))}if(g.length<2)t=q
else{v=$.dHc()
s=$.cSL().q(h)
s=s==null?q:s.b[1]
t=v.q(s==null?h:s)}v=t==null
r=!v||g.length<2?q:$.d2d().q(h)
if(r!=null){d.ni="the "+B.e(r.b[1])
return q}if(!v){v=$.dHr()
s=t.b[1]
s.toString
v=v.b.test(s)}else v=!0
if(v)return q
v=t.b[1]
v.toString
d.ni=v
return new B.I(f,C.j,B.H(x.a))},
e7a(d,e,f,g,h){var w,v,u,t,s,r,q,p=null,o=$.dGD().q(g)
if(o!=null){w=o.b[2]
d.on=B.c([w==null?"":w,"","",""],x.s)
w=B.c([],x.R)
for(v=J.Z(f);v.k();)w.push(v.gu().aT())
d.ln=w
return p}u=d.on
if(u.length===0)return p
d.on=C.n
t=$.dHa().q(g)
s=B.b("^\\W*([a-z]+) (?:and |to )?([a-z]+)\\W*$",!1,!1).q(g)
w=t==null
v=!1
if(w)if(s!=null)if(u[0].length!==0){v=s.b
v=e.qT("move 1 to "+B.e(v[1]))!=null&&e.qT("move 1 to "+B.e(v[2]))!=null}if(v){w=u[0]
v=s.b
r=v[1]
r.toString
v=v[2]
v.toString
d.on=B.c([w,r,v,"fixed"],x.s)
return A.cXm(d,e,f,h)}v=!1
if(w)if(u[2].length===0){v=$.a2E()
v=!v.b.test(g)&&e.qT("move 1 to "+g)!=null}if(v){q=u[1].length===0?1:2
w=B.x(u,x.N)
w[q]=C.c.W(g)
w[3]="fixed"
d.on=w
if(q===1||u[0].length===0)return new B.I(f,C.j,B.H(x.a))
return A.cXm(d,e,f,h)}if(!w){w=t.b
v=w[3]
w=v!=null&&e.qT("move 1 "+B.e(w[2])+" "+B.e(v))==null}else w=!0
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
d.on=v
if(v[3].length===0||v[0].length===0)return p
if(v[1].length===0&&v[2].length===0)return p
return A.cXm(d,e,f,h)},
cXm(d,e,f,g){var w,v,u,t=d.on,s=B.c([],x.R)
for(w=d.ln,v=w.length,u=0;u<w.length;w.length===v||(0,B.o)(w),++u)s.push(w[u].aT())
w=B.c(["transfer "+t[0]],x.s)
v=t[1]
if(v.length!==0)w.push("from "+v)
v=t[2]
if(v.length!==0)w.push("to "+v)
s=e.aU(s,C.b.aa(w," "),g).b
if(J.dl(s))return null
d.bR=d.b8=d.bu=""
w=x.a
v=B.x(J.F0(f,d.ln.length),w)
C.b.C(v,s)
return new B.I(v,s,B.H(w))},
e78(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k=d.oo
d.oo=null
w=Date.now()
w=new A.bZj(new B.a_(w,0,!1))
if(k!=null&&k.a<J.aD(f)){v=J.cl(f,k.a)
u=$.d_s().q(C.c.F(g,B.b(" (?:installments?|instalments?|payments)\\W*$",!1,!1),""))
if(u==null)t=0
else{s=u.b[1]
s.toString
t=A.iE(s)}if(t>1&&t<=60){w.$3(v,k.b,t)
d.oo=k
d.bR=d.b8=d.bu=""
return new B.I(f,C.j,B.aG([v],x.a))}s=$.cRZ()
if(s.b.test(g)){v.bq(k.b)
v.z=null
d.bR=d.b8=d.bu=""
return new B.I(f,C.j,B.aG([v],x.a))}}r=$.dH3().q(g)
if(r==null)t=0
else{s=r.b
q=s[1]
if(q==null){s=s[2]
s.toString}else s=q
t=A.iE(s)}if(t<2||t>60)return null
p=C.c.W(C.c.da(g,r.b.index,r.gbk(),""))
s=B.b("[a-z0-9]",!1,!1)
o=s.b.test(p)?d.Mm(e,f,p,h):new B.I(f,C.j,B.H(x.a))
s=o.b
q=J.al(s)
n=o.a
m=q.gaE(s)?J.a2P(n,q.gG(s)):J.dWP(n,new A.bZi())
if(m<0)return null
v=J.cl(n,m)
l=Math.abs(v.a)
if(v.z!=null)w.$3(v,l*t,t)
else{w.$3(v,l,t)
d.oo=new B.d(m,l)}d.bR=d.b8=d.bu=""
w=B.bw(o.c,x.a)
if(!q.j(s,v))w.D(0,v)
return new B.I(n,s,w)},
e79(a4,a5,a6,a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=new A.bZm(a7,a4,a6),a3=a4.lo
a4.lo=!1
if(a3){w=$.dGt().q(a8)
w=w==null?a1:w.b[1]
v=A.iE(w==null?"":w)
if(v>1&&v<30)return a2.$1(v)}if(a4.bu.length===0&&a7.c.length!==0){w=$.dGE().q(a8)
w=w==null?a1:w.b[1]
u=A.iE(w==null?"":w)
if(u>1&&a7===J.hP(a6))return a2.$1(u)
a2=$.dGZ()
if(a2.b.test(a8)){a4.lo=!0
return new B.I(a6,C.j,B.H(x.a))}if(a4.lR===0){a2=$.dGf()
a2=a2.b.test(a8)}else a2=!1
if(a2)return new B.I(a6,C.j,B.H(x.a))}t=$.dHh().q(a8)
if(t!=null){a4.bQ=B.e(t.b[1])+" percent off"
return a1}s=$.dHi().q(a8)
a2=!1
if((s==null?a1:s.b[3])!=null){w=B.b("['\u2019]",!1,!1)
r=s.b
q=r[3]
q.toString
if(!w.b.test(q)){a2=r[3]
a2.toString
a2=a5.eU(a2)}}if(a2)s=a1
p=a4.lR
a4.lR=0
a2=$.d20().q(a8)
if(a2==null)o=a1
else{a2=a2.b[1]
o=a2==null?a1:a2.toLowerCase()}if(o!=null&&J.de(a6,new A.bZk(o))){a4.bQ="delete "+o
return a1}n=$.dGy().q(a8)
if(n==null)n=s
m=$.dH_().q(a8)
a2=n==null
if((a2?a1:n.b[1])!=null)l=n
else if((m==null?a1:m.b[1])!=null)l=m
else{w=p!==0?$.cSM().q(a8):a1
l=w}if(a7.a<0)w=l!=null||!a2||m!=null
else w=!1
if(w){if(l==null){a4.lR=!a2?-1:1
a4.bR=a4.b8=a4.bu=""
return new B.I(a6,C.j,B.H(x.a))}if(a2)k=m!=null||p>0
else k=!1
a2=l.b
w=a2[1]
w.toString
w=A.cT(w).a
j=B.a3(new B.n(w,new A.bZl(),B.z(w).i("n<1>")))
i=Math.abs(a7.a)
if(j==null)h=0
else if(a2[2]!=null){w=j.e
w=C.h.a8(i*(w==null?0:w)/100)
h=w}else{if(j.f)w=j.d
else{w=j.e
w=(w==null?0:w)*100}h=w}if(h>0)w=k||h<i
else w=!1
if(w){a7.db=null
a7.db=a7.aT()
a7.bq(k?i+h:i-h)
w=a4.bR=a4.b8=a4.bu=""
r=J.a2P(a6,a7)
q=k?"plus":"minus"
g=a2[1]
a2=a2[2]
if(a2==null)a2=w
a4.lm=new B.aN(r,i,q+" "+B.e(g)+a2)
return new B.I(a6,C.j,B.aG([a7],x.a))}}u=a7.z
if(u==null)return a1
f=$.dGx().q(a8)
if(f!=null){a2=f.b
w=a2[1]
w.toString
w=A.iE(w)
a2=a2[2]
a2.toString
a2=C.c.ab(a2,"y")?12:1
e=u.c
a7.z=new B.f4(u.a,u.b,e,B.ak(B.K(e),B.V(e)+w*a2,B.ab(e)-1,0,0,0,0),u.e)
a4.bR=a4.b8=a4.bu=""
return new B.I(a6,C.j,B.aG([a7],x.a))}a2=$.dGN().q(a8)
a2=a2==null?a1:a2.b[1]
d=B.aY(a2==null?"":a2,a1)
if(d==null)d=0
a2=u.d
if(a2!=null&&!u.e&&u.a===C.az&&d>0&&d<32){w=Date.now()
e=A.cZ4(new B.a_(w,0,!1),d)
a7.z=new B.f4(u.a,u.b,e,a2,!0)
a4.bR=a4.b8=a4.bu=""
return new B.I(a6,C.j,B.aG([a7],x.a))}a0=$.dH2().q(a8)
if(a0!=null)a4.bQ="until "+B.e(a0.b[1])
return a1},
Eh(d){var w,v,u,t,s,r,q,p,o,n=null,m=y.c,l={},k=!0
if(!$.cXy){w=$.dI1()
if(!w.b.test(d)){w=$.axn()
if(!(!w.b.test(d)&&B.b(m,!1,!1).b7(0,d).gt(0)<2)){k=$.d2l()
k=k.b.test(d)||d.length>140}}}if(k)return n
k=$.dI2().q(d)
v=k==null?n:k.b[0]
if(v!=null&&v.length<d.length){u=A.Eh(C.c.a7(d,v.length))
return u==null?n:v+u}k=B.b("\\b(?:black friday|cyber monday)\\b",!1,!1)
k=B.B(d.toLowerCase(),k,"")
w=B.b("\\ba tenner\\b",!1,!1)
k=B.B(k,w,"10")
w=B.b("\\ba fiver\\b",!1,!1)
t=B.B(k,w,"5")
s=$.dI6().q(t)
r=$.dI5().q(t)
k=!1
if(s!=null){w=s.b
q=w[2]
q.toString
if(A.dbG(q)){k=$.axn()
w=w[1]
w.toString
k=k.b.test(w)}}if(k){k=s.b
w=k[1]
w.toString
u=A.Eh(w)
if(u!=null)return u+", "+B.e(k[2])}k=!1
if(r!=null){w=r.b
q=w[1]
q.toString
if(A.dbG(q)){k=$.axn()
w=w[2]
w.toString
k=k.b.test(w)}}if(k){k=r.b
w=k[2]
w.toString
u=A.Eh(w)
if(u!=null)return B.e(k[1])+", "+u}k=$.dI3()
t=C.c.v(t,k,new A.c7O())
p=$.dI_().q(t)
if(p!=null){l=p.b
return B.e(l[2])+" "+B.e(l[1])}o=k.q(d)
if(o!=null&&B.b(m,!1,!1).b7(0,d).gt(0)===1){l=o.b
return C.c.da(d,l.index,o.gbk(),B.e(l[2])+" "+B.e(l[3]))}l.a=""
k=" "+B.ao(t,$.dI8(),new A.c7P(l),n)+" "
u=new A.c6P(k,k).aI8()
return u==null?n:u+l.a},
e7J(d,e){var w,v=$.d2l()
if(!v.b.test(e)){v=B.b("\\d",!1,!1)
v=!v.b.test(d)||A.Eh(d+" "+e)==null}else v=!0
if(v)return!1
v=$.dHX()
if(v.b.test(e)){v=$.dI7()
return v.b.test(d)}v=$.dI0()
w=!1
if(v.b.test(d))if(A.Eh(d)==null)if(A.Eh(e)==null){v=$.dHZ()
v=!v.b.test(e)&&A.da(A.cT(e).a).length===0}else v=w
else v=w
else v=w
return v},
dbG(d){var w=$.axn()
if(!w.b.test(d)){w=B.b("^(?:i|my|we|he|she|they|it|that)\\b",!1,!1)
w=!w.b.test(d)&&A.da(A.cT(d).a).length!==0}else w=!1
return w},
a7h(){var w=x.s,v=x.R
return new A.Oy(B.c([],w),B.c([],v),B.c([],v),B.c([],v),B.c([],v),B.c([],v),B.c([],x.t),C.n,B.c([],v),B.c([],v),C.pu,B.c([],w),B.c([],v),B.c([],v),C.j,F.py,C.j,C.n,C.n)},
e_3(d){return C.b.aJ(d,new A.aHP())},
cUn(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=$.l7()
if(h.b.test(e))return C.n
w=A.cT(e).a
v=A.da(w)
h=v.length
if(h<2||h>5)return C.n
for(u=0,t=0;t<v.length;v.length===h||(0,B.o)(v),++t){s=v[t]
for(r=s.a,q=C.b.aZ(w,u,r),p=q.length,o=0;o<q.length;q.length===p||(0,B.o)(q),++o){n=q[o]
if(n.a!==D.bW){m=B.b("^(?:and|then|um|uh|er|&)$",!0,!1)
m=!m.b.test(n.c)}else m=!1
if(m)return C.n}u=r+s.b}if(u<w.length)return C.n
h=B.c([],x.s)
for(r=v.length,t=0;t<v.length;v.length===r||(0,B.o)(v),++t){s=v[t]
q=s.a
q=C.b.aZ(w,q,q+s.b)
h.push(new B.au(q,new A.aI_(),B.z(q).i("au<1,i>")).aa(0," "))}r=B.H(x.T)
for(q=B.bg(h,0,x.N),p=J.Z(q.a),q=q.b,m=new B.bO(p,q);m.k();){l=m.c
l=l>=0?new B.d(q+l,p.gu()):B.a4(B.aV())
k=d.cW(l.b)
r.D(0,k==null?B.a3(v[l.a].e.a):k)}j=new B.n(v,new A.aI0(),B.z(v).i("n<1>")).gt(0)
i=w.length>C.b.cb(v,0,new A.aI1(),x.H)
if(r.a>1)r=j!==1||v.length>2||i
else r=!1
return r||j>1?h:C.n},
d5X(d){var w=A.cT(d).a,v=A.Gd(A.da(w),w)
return $.e_4.j(0,v==null?null:B.a3(v.e.a))},
e_5(d,e,f){var w,v,u,t=null,s=$.diF().q(e)
if(s!=null){w=s.b[3]
w.toString
w=!d.eU(w)}else w=!0
if(w)return t
w=s.b
v=w[3]
v.toString
if(d.qT(v)!=null)return t
w=w[1]
w.toString
u=B.aB(d.aU(C.j,w,f).b)
if(u!=null)w=u.x!=null&&u.w!=null||u.c.length===0
else w=!0
if(w)return t
if(u.c.toLowerCase()===v.toLowerCase())w=t
else w=v
return w},
Oz(d,e){var w=d.c
return w.length>1&&C.c.j(e.toLowerCase(),w.toLowerCase())},
B_(d,e){var w,v,u=null,t=!1
if(d.a===e.a)if(d.c===e.c)if(d.e===e.e)if(d.w==e.w)if(d.x==e.x)if(d.ax==e.ax)if(d.y==e.y){w=d.z
w=w==null?u:w.gc_()
v=e.z
if(w==(v==null?u:v.gc_())){w=d.z
w=w==null?u:w.d
v=e.z
if(J.q(w,v==null?u:v.d)){w=d.d
v=e.d
if(B.K(w)===B.K(v))if(B.V(w)===B.V(v))if(B.ab(w)===B.ab(v)){t=d.b
w=e.b
if(t!=w)if(!(d.f&&w==null))t=e.f&&t==null
else t=!0
else t=!0}}}}return t},
e_6(d,e){var w,v=B.aB(e)
if(v==null||A.czT(d))return!0
if(v.x!=null&&v.w!=null||v.at||v.y!=null)return!1
if(v.c.length===0)w=v.b==null||v.f
else w=!1
return w},
d5W(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
for(w=e.a,v=J.aX(w),u=v.gI(w),t=0,s=0;u.k();){r=u.gu()
if(r.e)q=r.x!=null&&r.w!=null||r.y!=null
else q=!0
if(q)continue
if(r.at||r.as!=null)continue
q=!1
if(r.b==null){p=r.c
if(p.length!==0){q=$.d_t()
q=!q.b.test(p)&&A.da(A.cT(r.c).a).length!==0}}if(q){s=0.25
continue}if(r.b==null||r.f)t+=r.c.length===0?3:1}t+=s
if(g.length===0)return t
u=$.di3().q(g)
u=u==null?null:u.b[1]
o=B.aY(u==null?"":u,null)
n=(g+" "+f).toLowerCase()
for(u=B.bg(w,0,x.a),r=J.Z(u.a),u=u.b,q=new B.bO(r,u),p=o!=null;q.k();){m=q.c
m=m>=0?new B.d(u+m,r.gu()):B.a4(B.aV())
l=m.a
k=m.b
if(!k.e)continue
if(p){m=$.l7()
m=m.b.test(f)&&Math.abs(k.a)===o*100}else m=!1
if(m)t+=1.5
j=k.c.toLowerCase()
m=!1
if(l>0)if(j.length>1){m=l-1
m=v.h(w,m).e&&v.h(w,m).c.toLowerCase()===j&&v.h(w,m).a!==k.a&&C.c.b7(j,n).gt(0)===1}if(m)t+=3}if(J.dl(e.b)){w=e.c
w=w.ga3(w)&&C.b.A(A.cT(f).a,new A.aHO())}else w=!1
if(w)++t
return A.czT(g)?t+1:t},
egd(d){var w=A.cT(d)
A.a1V(w,new B.a_(Date.now(),0,!1),!1)
if(!C.b.A(w.a,new A.cA2()))return!0
return A.czT(d)},
czT(d){var w=B.b("[\\s.,!?]+$",!0,!1),v=C.c.W(B.B(d.toLowerCase(),w,""))
w=B.b("(?<![a-z'])(?:forget|delete|remove|cancel|scratch|of that|both|minus|less|about|around|new|and|um|uh|er|erm|hmm|then|plus|with|from|of|for|at|on|in|to|into|by|also|no|nope|wait|sorry|actually|every|each|until|till|the|a|an|my|some|called|named|i mean|it was|that was|they were|hang on|hold on|oh|or|but|i|was|new category)$",!0,!1)
return w.b.test(v)},
eg8(d){var w=B.b("\\bon (?:the )?\\d{1,2}(?:st|nd|rd|th)\\W*$",!1,!1)
return w.b.test(d)},
egc(d){var w=B.b("\\b(?:from|with|by|via|on|using|out of)\\s+(?:the\\s+|my\\s+|our\\s+)?(paypal|venmo|cash app|zelle|revolut|klarna|monzo|starling|chase|amex|wise|n26|apple cash|piggy bank|wallet|purse|[a-z]{3,} (?:account|card))\\b",!1,!1).q(d)
return w==null?null:w.b[1]},
eg9(d){var w=$.d_n()
return w.b.test(d)},
egb(d){var w=$.pR(),v=!0
if(!w.b.test(d)){w=$.d_u().b
if(!w.test(d))w=w.test("for "+d)
else w=v}else w=v
return w},
ega(d){var w=$.d_k()
if(!w.b.test(d)){w=$.d_l()
w=w.b.test(d)}else w=!0
if(!w){w=B.b("\\b(?:spent|paid|lent|loaned|borrowed|donated|won)\\b.*\\d|\\b(?:the (?:second|other|third|next|first|last) (?:time|one|night|day|round)|twice|again(?: later)?|for me|mine)[\\s,]+(?:it )?(?:was |were )?\\d|[$\xa3\u20ac]\\s*\\d|\\b(?:bucks|quid|fiver|tenner|pounds?|dollars?|euros?)\\b",!1,!1)
w=w.b.test(d)}else w=!0
return w},
bSK:function bSK(){},
bSL:function bSL(){},
bSM:function bSM(){},
bSX:function bSX(){},
bT7:function bT7(){},
bTi:function bTi(){},
bTt:function bTt(){},
bTu:function bTu(){},
bTv:function bTv(){},
bTw:function bTw(){},
bTx:function bTx(){},
bSN:function bSN(){},
bSO:function bSO(){},
bSP:function bSP(){},
bSQ:function bSQ(){},
bSR:function bSR(){},
bSS:function bSS(){},
bST:function bST(){},
bSU:function bSU(){},
bSV:function bSV(){},
bSW:function bSW(){},
bSY:function bSY(){},
bSZ:function bSZ(){},
bT_:function bT_(){},
bT0:function bT0(){},
bT1:function bT1(){},
bT2:function bT2(){},
bT3:function bT3(){},
bT4:function bT4(){},
bT5:function bT5(){},
bT6:function bT6(){},
bT8:function bT8(){},
bT9:function bT9(){},
bTa:function bTa(){},
bTb:function bTb(){},
bTc:function bTc(){},
bTd:function bTd(){},
bTe:function bTe(){},
bTf:function bTf(){},
bTg:function bTg(){},
bTh:function bTh(){},
bTj:function bTj(){},
bTk:function bTk(){},
bTl:function bTl(){},
bTm:function bTm(){},
bTn:function bTn(){},
bTo:function bTo(){},
bTp:function bTp(){},
bTq:function bTq(){},
bTr:function bTr(){},
bTs:function bTs(){},
bSI:function bSI(d){this.a=d},
bSJ:function bSJ(){},
bSE:function bSE(){},
bTy:function bTy(d){this.a=d},
bTz:function bTz(){},
bSF:function bSF(){},
bSG:function bSG(){},
bUR:function bUR(){},
bXR:function bXR(d){this.a=d},
bXz:function bXz(d){this.a=d},
bYM:function bYM(){},
bYL:function bYL(d){this.a=d},
bYK:function bYK(){},
bXS:function bXS(){},
bXT:function bXT(){},
bXU:function bXU(){},
bXV:function bXV(){},
bXW:function bXW(){},
bXX:function bXX(){},
bXY:function bXY(){},
bY8:function bY8(){},
bYj:function bYj(){},
bYu:function bYu(){},
bYF:function bYF(){},
bYG:function bYG(){},
bYH:function bYH(){},
bYI:function bYI(){},
bYJ:function bYJ(){},
bXZ:function bXZ(){},
bY_:function bY_(){},
bY0:function bY0(){},
bY1:function bY1(){},
bY2:function bY2(){},
bY3:function bY3(){},
bY4:function bY4(){},
bY5:function bY5(){},
bY6:function bY6(){},
bY7:function bY7(){},
bY9:function bY9(){},
bYa:function bYa(){},
bYb:function bYb(){},
bYc:function bYc(){},
bYd:function bYd(){},
bYe:function bYe(){},
bYf:function bYf(){},
bYg:function bYg(){},
bYh:function bYh(){},
bYi:function bYi(){},
bYk:function bYk(){},
bYl:function bYl(){},
bYm:function bYm(){},
bYn:function bYn(){},
bYo:function bYo(){},
bYp:function bYp(){},
bYq:function bYq(){},
bYr:function bYr(){},
bYs:function bYs(){},
bYt:function bYt(){},
bYv:function bYv(){},
bYw:function bYw(){},
bYx:function bYx(){},
bYy:function bYy(){},
bYz:function bYz(){},
bYA:function bYA(){},
bYB:function bYB(){},
bYC:function bYC(){},
bYD:function bYD(){},
bYE:function bYE(){},
bXQ:function bXQ(){},
bXP:function bXP(d){this.a=d},
bXA:function bXA(){},
bXO:function bXO(d,e){this.a=d
this.b=e},
bXB:function bXB(){},
bXC:function bXC(d){this.a=d},
bXE:function bXE(){},
bXF:function bXF(d){this.a=d},
bXG:function bXG(d){this.a=d},
bXH:function bXH(d){this.a=d},
bXM:function bXM(d){this.a=d},
bXN:function bXN(d){this.a=d},
bXI:function bXI(d){this.a=d},
bXJ:function bXJ(){},
bXK:function bXK(){},
bXL:function bXL(d){this.a=d},
bXD:function bXD(){},
bZr:function bZr(d){this.a=d},
bZA:function bZA(d){this.a=d},
bZB:function bZB(){},
bZC:function bZC(){},
bYR:function bYR(){},
bZc:function bZc(){},
bYU:function bYU(){},
bYV:function bYV(d){this.a=d},
bYW:function bYW(){},
bZ4:function bZ4(d){this.a=d},
bYS:function bYS(d){this.a=d},
bYT:function bYT(d,e){this.a=d
this.b=e},
bZ5:function bZ5(d){this.a=d},
bZ6:function bZ6(){},
bZ7:function bZ7(d){this.a=d},
bZ8:function bZ8(){},
bZ9:function bZ9(){},
bZa:function bZa(d){this.a=d},
bZd:function bZd(){},
bZb:function bZb(d,e){this.a=d
this.b=e},
bYX:function bYX(){},
bYY:function bYY(d){this.a=d},
bYZ:function bYZ(d){this.a=d},
bZ_:function bZ_(){},
bZ0:function bZ0(){},
bZ1:function bZ1(d){this.a=d},
bZ2:function bZ2(d){this.a=d},
bZ3:function bZ3(d){this.a=d},
bZF:function bZF(d){this.a=d},
bZG:function bZG(d){this.a=d},
bZD:function bZD(d){this.a=d},
bZE:function bZE(){},
bZw:function bZw(){},
bZx:function bZx(){},
bZy:function bZy(){},
bZz:function bZz(){},
bZe:function bZe(d,e){this.a=d
this.b=e},
bZf:function bZf(d){this.a=d},
bZg:function bZg(){},
bZh:function bZh(d){this.a=d},
bZs:function bZs(){},
bZt:function bZt(d){this.a=d},
bZu:function bZu(){},
bZv:function bZv(){},
bZp:function bZp(){},
bZq:function bZq(){},
bZo:function bZo(d){this.a=d},
bZn:function bZn(d){this.a=d},
bZj:function bZj(d){this.a=d},
bZi:function bZi(){},
bZm:function bZm(d,e,f){this.a=d
this.b=e
this.c=f},
bZk:function bZk(d){this.a=d},
bZl:function bZl(){},
c6P:function c6P(d,e){var _=this
_.a=d
_.b=e
_.f=_.e=_.d=_.c=null
_.x=_.w=_.r=0
_.y=1
_.z=0
_.ay=_.ax=_.at=_.as=_.Q=!1
_.ch=0
_.cx=_.CW=null},
c7O:function c7O(){},
c7P:function c7P(d){this.a=d},
c6R:function c6R(d){this.a=d},
c6S:function c6S(d){this.a=d},
c6T:function c6T(d){this.a=d},
c73:function c73(d){this.a=d},
c7e:function c7e(d){this.a=d},
c7p:function c7p(d){this.a=d},
c7A:function c7A(d){this.a=d},
c7J:function c7J(d){this.a=d},
c7K:function c7K(d){this.a=d},
c7L:function c7L(d){this.a=d},
c7M:function c7M(d){this.a=d},
c6U:function c6U(){},
c6V:function c6V(d){this.a=d},
c6W:function c6W(d){this.a=d},
c6X:function c6X(d){this.a=d},
c6Y:function c6Y(d){this.a=d},
c6Z:function c6Z(d){this.a=d},
c7_:function c7_(d){this.a=d},
c70:function c70(d){this.a=d},
c71:function c71(d){this.a=d},
c72:function c72(d){this.a=d},
c74:function c74(d){this.a=d},
c75:function c75(d){this.a=d},
c76:function c76(d){this.a=d},
c77:function c77(d){this.a=d},
c78:function c78(d){this.a=d},
c79:function c79(d,e){this.a=d
this.b=e},
c7a:function c7a(){},
c7b:function c7b(d){this.a=d},
c7c:function c7c(d){this.a=d},
c7d:function c7d(d){this.a=d},
c7f:function c7f(d){this.a=d},
c7g:function c7g(){},
c7h:function c7h(){},
c7i:function c7i(){},
c7j:function c7j(d){this.a=d},
c7k:function c7k(){},
c7l:function c7l(d){this.a=d},
c7m:function c7m(d){this.a=d},
c7n:function c7n(d){this.a=d},
c7o:function c7o(d){this.a=d},
c7q:function c7q(d){this.a=d},
c7r:function c7r(d){this.a=d},
c7s:function c7s(d){this.a=d},
c7t:function c7t(d){this.a=d},
c7u:function c7u(d){this.a=d},
c7v:function c7v(d){this.a=d},
c6Q:function c6Q(){},
c7w:function c7w(d){this.a=d},
c7x:function c7x(d){this.a=d},
c7y:function c7y(d){this.a=d},
c7z:function c7z(d){this.a=d},
c7B:function c7B(d){this.a=d},
c7C:function c7C(d){this.a=d},
c7D:function c7D(d){this.a=d},
c7E:function c7E(d){this.a=d},
c7F:function c7F(d){this.a=d},
c7G:function c7G(d){this.a=d},
c7H:function c7H(){},
c7I:function c7I(){},
c7N:function c7N(d){this.a=d},
Oy:function Oy(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){var _=this
_.eg=_.bu=""
_.hZ=null
_.dU=!1
_.eI=d
_.fj=""
_.fJ=!1
_.eJ=null
_.cS=0
_.d4=_.ef=!1
_.b8=""
_.dg=e
_.ej=f
_.bR=""
_.fV=g
_.i8=_.h5=_.dA=""
_.kJ=h
_.jd=null
_.ng=""
_.om=i
_.ki=_.lm=_.mC=null
_.hz=j
_.nh=!1
_.kK=null
_.ni=""
_.on=k
_.ln=l
_.oo=null
_.lo=!1
_.nj=""
_.lQ=m
_.lp=!1
_.e5=""
_.nk=!1
_.lR=0
_.mD=!1
_.jB=""
_.lS=-1
_.op=n
_.oq=""
_.nl=-1
_.pk=null
_.lq=!1
_.je=0
_.iB=""
_.ek=-1
_.bP=!1
_.nm=_.jf=_.e6=""
_.i9=!1
_.OR=_.bQ=""
_.Bs=!1
_.Bt=null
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
_.be=!1
_.a2=_.H=""
_.a9=0
_.aj=""
_.ah=!1
_.aN=0
_.aQ=_.aG=_.ar=null
_.b1=!1
_.aO=null
_.cM=_.cT=_.bb=""
_.cD=!1
_.cF=_.b0=_.b9=_.cN=""
_.dj=!1
_.ew=_.dR=_.eC=_.du=_.aP=_.cU=""
_.R=!1
_.M=_.eD=""
_.ba=_.X=_.ad=!1
_.d6=_.cm=_.bn=""
_.hi=null
_.f9=""
_.dK=!1
_.ec=_.eS=""
_.dS=null
_.h6=""
_.iP=!1
_.kL=""
_.e7=null
_.kj=""
_.el=u
_.f1=v
_.jC=""},
aHP:function aHP(){},
aI_:function aI_(){},
aI0:function aI0(){},
aI1:function aI1(){},
aIM:function aIM(){},
aIN:function aIN(){},
aIO:function aIO(d){this.a=d},
aIo:function aIo(){},
aIp:function aIp(d){this.a=d},
aIr:function aIr(d){this.a=d},
aIs:function aIs(d){this.a=d},
aIq:function aIq(d){this.a=d},
aIt:function aIt(d){this.a=d},
aI2:function aI2(d){this.a=d},
aI3:function aI3(d){this.a=d},
aI4:function aI4(){},
aI5:function aI5(){},
aI6:function aI6(){},
aIv:function aIv(d,e){this.a=d
this.b=e},
aII:function aII(d,e){this.a=d
this.b=e},
aIw:function aIw(){},
aIx:function aIx(){},
aIJ:function aIJ(){},
aIK:function aIK(){},
aIL:function aIL(){},
aIA:function aIA(d){this.a=d},
aIB:function aIB(d){this.a=d},
aIC:function aIC(){},
aID:function aID(d){this.a=d},
aIE:function aIE(){},
aIu:function aIu(d){this.a=d},
aIF:function aIF(){},
aIG:function aIG(){},
aIH:function aIH(d){this.a=d},
aIy:function aIy(d){this.a=d},
aIz:function aIz(d){this.a=d},
aHQ:function aHQ(d){this.a=d},
aHR:function aHR(d){this.a=d},
aHS:function aHS(d){this.a=d},
aHT:function aHT(){},
aHU:function aHU(){},
aHV:function aHV(){},
aHW:function aHW(){},
aHX:function aHX(){},
aHY:function aHY(d){this.a=d},
aHZ:function aHZ(d){this.a=d},
aHO:function aHO(){},
aI8:function aI8(){},
aI9:function aI9(){},
aIa:function aIa(){},
aIg:function aIg(){},
aIh:function aIh(){},
aIi:function aIi(){},
aIj:function aIj(){},
aIk:function aIk(){},
aI7:function aI7(d){this.a=d},
aIl:function aIl(){},
aIm:function aIm(){},
aIn:function aIn(d){this.a=d},
aIb:function aIb(){},
aIc:function aIc(){},
aId:function aId(){},
aIe:function aIe(){},
aIf:function aIf(){},
cA2:function cA2(){},
oM(d,e){return new A.by(D.ak,d,e,0,null,!1,!1,0,null,!1,null,!1)},
edG(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j={}
j.a=e
w=new A.cwr(j,d)
j.b=!1
v=new A.cwq(j,d,w).$0()
if(v==null)return null
u=j.a
t=u+2
s=d.length
if(t<s&&d[u]==="and"&&d[u+1]==="a"&&d[t]==="half")return new B.ay([u+3-e,v*100+50,null,!0])
t=u+1
r=!1
if(t<s)if(d[u]==="point"){u=d[t]
u=D.fr.ac(u)||D.z7.ac(u)}else u=r
else u=r
if(u){++j.a
u=w.$0()
u.toString
if(u>=10)return new B.ay([j.a-e,v*100+u,null,!0])
t=j.a
if(t<d.length){t=D.fr.h(0,d[t])
t=(t==null?10:t)<10}else t=!1
if(t){t=D.fr.h(0,d[j.a++])
t.toString
q=t}else q=0
return new B.ay([j.a-e,v*100+u*10+q,null,!0])}u=!1
if(j.a+1<d.length){t=B.b("^(?:oh|o|zero)$",!0,!1)
s=d[j.a]
if(t.b.test(s)){u=D.fr.h(0,d[j.a+1])
u=(u==null?10:u)<10}}if(u){u=D.fr.h(0,d[j.a+1])
u.toString
return new B.ay([j.a+2-e,v*100+u,null,!0])}if(v<10&&!j.b){p=e
o=""
for(;;){if(p<d.length){u=D.fr.h(0,d[p])
u=(u==null?10:u)<10}else u=!1
if(!u)break
n=p+1
o+=B.e(D.fr.h(0,d[p]))
p=n}if(o.length>=3)return new B.ay([p-e,0,B.ar(o,null),!1])}m=j.a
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
cT(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=null,a1={},a2=B.b("[\u2018\u2019\xb4`]",!0,!1)
a2=A.dfb(B.B(a3,a2,"'"))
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
$.dVM().aI(0,new A.cA6(a1))
t=B.c([],x.U)
for(a2=$.dQS().b7(0,a1.a),a2=new B.dK(a2.a,a2.b,a2.c),w=x.s,s=x.d;a2.k();){r=a2.d
q=(r==null?s.a(r):r).b
p=q[0]
p.toString
o=C.c.W(p)
p=q[2]
if(p!=null){p=p
p.toString
n=q[4]
m=n==null?a0:n.toLowerCase()
if(m==="%"){t.push(A.oM("%","percent"))
continue}if(m!=null&&m.length===2){t.push(A.oM(o,o.toLowerCase()))
continue}l=q[1]!=null||q[3]!=null
q=B.b("^\\d{1,3}(?:,\\d{3})+",!0,!1)
k=q.b.test(p)
if(k)j=B.B(p,",","")
else{q=B.b("[,:]",!0,!1)
j=B.B(p,q,".")}i=B.cz(j)
if(m==="k")t.push(new A.by(D.a_,o,"",C.h.a8(i*1e5),a0,!0,!0,0,a0,!1,a0,!1))
else if(m==="p"||m==="c"||m==="\xa2")t.push(new A.by(D.a_,o,"",C.h.a8(i),a0,!0,!0,0,a0,!1,a0,!1))
else if(B.en(j,".",0)||k)t.push(new A.by(D.a_,o,"",C.h.a8(i*100),a0,!0,!0,0,a0,!1,a0,!1))
else if(j.length>7)t.push(A.oM(o,"long_number"))
else{h=B.ar(j,a0)
t.push(new A.by(D.a_,o,"",h*100,h,l,!1,0,a0,!1,a0,!1))}continue}q=B.b("^[.,;:!?]$",!0,!1)
if(q.b.test(o)){if(o===":")q=","
else q=o===","?",":"."
t.push(new A.by(D.bW,o,q,0,a0,!1,!1,0,a0,!1,a0,!1))
continue}g=o.toLowerCase()
f=B.c(g.split("-"),w)
if(f.length>1&&C.b.aJ(f,new A.cA7()))for(q=f.length,e=0;e<f.length;f.length===q||(0,B.o)(f),++e){d=f[e]
t.push(A.oM(d,d))}else t.push(A.oM(o,g))}return new A.q9(A.eey(A.eeE(t)))},
eeE(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=B.c([],x.U)
for(w=x.s,v=0;v<d.length;++v){u=d[v]
if(u.a!==D.ak){e.push(u)
continue}t=u.c
s=t==="fiver"
if(s||t==="tenner"){t=B.aB(e)
if((t==null?f:t.c)==="a")e.pop()
t=s?5:10
e.push(new A.cxE(u).$1(t))
continue}s=B.b("^(?:grand|thousand|hundred|k)$",!0,!1)
if(s.b.test(t)){s=B.aB(e)
s=s==null?f:s.a===D.a_
s=s===!0}else s=!1
if(s){r=e.pop()
t=t==="hundred"?100:1000
e.push(new A.by(D.a_,r.b+" "+u.b,"",r.d*t,f,!0,!0,0,f,!1,f,!1))
continue}q=B.c([],w)
p=v
for(;;){if(!(p<d.length&&d[p].a===D.ak))break
q.push(d[p].c);++p}o=A.edG(q,0)
if(o==null){e.push(u)
continue}s=o.a
n=s[0]
m=s[1]
l=s[2]
k=s[3]
s=v+n
j=s<d.length?d[s].c:""
i=!1
if(n===1)if(t==="one"){t=$.a2I()
if(!t.b.test(j)){t=$.cSR()
t=!t.b.test(j)}else t=i}else t=i
else t=i
if(t){e.push(u)
continue}t=B.c([],w)
for(h=v;h<s;++h)t.push(d[h].b)
g=C.b.aa(t," ")
e.push(l==null?new A.by(D.a_,g,"",m,f,!0,!0,0,f,!1,f,!1):new A.by(D.a_,g,"",l*100,l,!1,k,0,f,!1,f,!1))
v+=n-1}return e},
eey(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=B.c([],x.U),a0=new A.cxp(a2),a1=new A.cxy(a2)
for(w=B.z(a2),v=w.c,w=w.i("ch<1>"),u=0;u<a2.length;++u){t=a2[u]
s=t.a
r=s===D.ak
q=!1
if(r){p=$.a2I()
o=t.c
if(p.b.test(o)){p=u-1
if(!a1.$1(p))if(!J.q(a0.$1(p),"a")){p=u+1
if(a1.$1(p)){q=a2[p].e
q=(q==null?0:q)>=10&&o==="buck"}}else q=!0}}if(q){s=B.aB(d)
if((s==null?e:s.c)==="a")d.pop()
t=new A.by(D.a_,t.b,"",100,1,!0,!0,0,e,!1,e,!1)}else{q=!1
if(r)if(t.c==="couple"){r=$.a2I()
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
d.push(new A.by(D.a_,"couple","",200,2,!0,!0,0,e,!1,e,!1))
continue}else if(s!==D.a_){d.push(t)
continue}else{s=$.a2I()
n=u+1
r=a0.$1(n)
if(s.b.test(r)){s=!1
if(J.cTp(a0.$1(n),"pound"))if(J.q(a0.$1(u+2),"of"))if(!B.en(t.b,"\xa3",0)){s=u+3
r=new B.ch(a2,s,e,w)
r.e8(a2,s,e,v)
r=r.A(0,new A.cxo())
s=r}if(s){u=n
continue}t=new A.by(D.a_,t.b,"",t.d,t.e,!0,t.r,0,e,!1,e,!1)
u=n}else{s=$.cSR()
r=a0.$1(n)
if(s.b.test(r)&&t.e!=null){s=t.e
s.toString
d.push(new A.by(D.a_,t.b,"",s,e,!0,!0,0,e,!1,e,!1))
u=n
continue}}}}s=t.e
if(s!=null){m=u+1
l=m
for(;;){r=B.b("^(?:and|um|uh|er|erm|like)$",!0,!1)
q=a0.$1(l)
if(!r.b.test(q))break;++l}if(a1.$1(l)&&a2[l].e!=null){r=a2[l].e
r.toString
q=$.cSR()
n=l+1
p=a0.$1(n)
k=q.b.test(p)
q=B.b("^\\d\\d$",!0,!1)
p=a2[l]
j=q.b.test(p.b)||r>=10
i=A.ecd(a2,u)
q=B.b("^(?:for|at|on|from|to|in|of|and|into)$",!0,!1)
p=a0.$1(n)
h=q.b.test(p)
g=l===m||!J.q(a0.$1(m),"and")
q=r<100
f=!1
if(q)if(j){if(!J.q(a0.$1(u-1),"not")){p=!1
if(t.a===D.a_){o=B.b("^[a-z]",!0,!1)
if(o.b.test(t.b)){p=B.b("^\\d",!0,!1)
o=a2[l]
p=p.b.test(o.b)}}if(!p)if(g)if(!a2[l].f){p=$.a2I()
o=a0.$1(n)
if(!p.b.test(o)){p=B.b("^(?:am|pm|more|less|percent|minutes?|hours?|days?|weeks?|miles?|people|years?|months?)$",!0,!1)
o=a0.$1(n)
if(!p.b.test(o))if(s<1000)if(!h||!i||t.f){p=!1
if(i)if(!A.edU(a2,n))if(n<a2.length){o=a2[n]
if(o.a===D.ak){p=$.j_().j(0,o.c)
p=!p&&!t.f}}p=!p}else p=f
else p=f
else p=f}else p=f}else p=f
else p=f
else p=f}else p=f
f=p}if(k&&q||f){d.push(new A.by(D.a_,t.b+" "+a2[l].b,"",s*100+r,e,!0,!0,0,e,!1,e,!1))
u=k?n:l
continue}}}d.push(t)}return d},
edU(d,e){var w=d.length,v=e
for(;;){if(!(v<w&&d[v].a!==D.bW))break
if(d[v].a===D.a_)return!0;++v}return!1},
ecd(d,e){var w,v,u
for(w=e-1;w>=0;--w){v=d[w]
u=v.a
if(u===D.a_||u===D.bW)return!1
if(u===D.ak){v=$.j_().j(0,v.c)
v=!v}else v=!1
if(v)return!0}return!1},
t8:function t8(d,e){this.a=d
this.b=e},
by:function by(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
q9:function q9(d){this.a=d},
aFl:function aFl(){},
aFj:function aFj(d){this.a=d},
aFk:function aFk(){},
cwr:function cwr(d,e){this.a=d
this.b=e},
cwq:function cwq(d,e,f){this.a=d
this.b=e
this.c=f},
cA6:function cA6(d){this.a=d},
cA7:function cA7(){},
cxE:function cxE(d){this.a=d},
cxp:function cxp(d){this.a=d},
cxy:function cxy(d){this.a=d},
cxo:function cxo(){},
oN:function oN(d,e,f){this.a=d
this.b=e
this.c=f},
cA4:function cA4(){},
cA5:function cA5(d){this.a=d},
cA3:function cA3(d){this.a=d},
czX:function czX(){},
ejz(d){return $.dfa=d},
ege(d){return d instanceof A.Oy&&d.bu.length!==0}},D,E,F,G,I,H,K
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
A.qb.prototype={}
A.DS.prototype={}
A.aGp.prototype={
gEe(){var w,v,u,t,s,r,q,p=this,o=p.b
if(o===$){w=x.N
w=B.D(w,w)
for(v=p.a,u=v.length,t=0;t<v.length;v.length===u||(0,B.o)(v),++t){s=v[t]
r=s.b
r=B.B(r.toLowerCase(),"&","and")
q=B.b("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1)
r=C.c.bW(C.c.W(B.B(r,q," ")),B.b("\\s+",!0,!1))
w.m(0,s.a,new B.au(r,A.dfc(),B.z(r).i("au<1,i>")).aa(0," "))}p.b!==$&&B.aC()
p.b=w
o=w}return o},
guq(){var w=this.a
return new B.n(w,new A.aGq(),B.z(w).i("n<1>"))},
nv(d){var w,v,u,t,s,r,q,p=this,o=A.xv(d),n=o.length
if(n===0)return null
for(w=p.a,v=w.length,u=0;u<w.length;w.length===v||(0,B.o)(w),++u){t=w[u]
if(p.gEe().h(0,t.a)===o)return t}if(n>=4)for(n=p.guq(),w=J.Z(n.a),n=new B.cj(w,n.b),v=x.s;n.k();){s=w.gu()
r=B.c(p.gEe().h(0,s.a).split(" "),v)
if(r.length>1&&C.b.j(r,o)&&!$.j_().j(0,o))return s}for(n=$.Ad(),n=new B.cI(n,B.F(n).i("cI<1,2>")).gI(0);n.k();){q=n.d
if(q.b.b.A(0,new A.aGC(o))){t=p.vI(q.a)
if(t!=null)return t}}return null},
vI(d){var w,v,u,t,s,r=this,q=$.Ad().h(0,d)
q.toString
for(w=r.guq(),v=J.Z(w.a),w=new B.cj(v,w.b),u=q.b;w.k();){t=v.gu()
s=r.gEe().h(0,t.a)
s.toString
if(u.A(0,new A.aGD(s)))return t}for(w=r.guq(),v=J.Z(w.a),w=new B.cj(v,w.b);w.k();){t=v.gu()
if(u.A(0,new A.aGE(" "+B.e(r.gEe().h(0,t.a))+" ")))return t}for(w=r.guq(),v=J.Z(w.a),w=new B.cj(v,w.b),q=q.c;w.k();){u=v.gu()
if(q.j(0,u.c))return u}return null},
GT(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=" "+A.cUh(d)+" "
for(w=this.a,v=w.length,u=null,t=0,s=0;s<w.length;w.length===v||(0,B.o)(w),++s){r=w[s]
for(q=r.r,p=q.length,o=0;o<q.length;q.length===p||(0,B.o)(q),++o){n=q[o]
m=n.length
if(m>t){l=B.B(n.toLowerCase(),"&","and")
k=B.b("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1)
l=C.c.W(B.B(l,k," "))
l=B.en(j," "+l+" ",0)}else l=!1
if(l){t=m
u=r}}}return u},
a0K(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3="[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",a4=a1.guq(),a5=B.a3(new B.n(a4,new A.aGt(a1,a6),a4.$ti.i("n<w.E>")))
if(a5!=null)return new B.d(a5,a2)
for(a4=a6.e.a,w=a4.length,v=a6.c,u=0;t=a4.length,u<t;a4.length===w||(0,B.o)(a4),++u){s=a4[u]
r=a1.vI(s)
t=r!=null
if(t&&s==="pets"){q=$.cSU().h(0,s)
q.toString
p=new A.aGu(a6)
o=new B.n(q,p,B.z(q).i("n<1>"))
for(q=C.b.gI(q),p=new B.cj(q,p);p.k();){n=q.gu()
for(m=a1.guq(),l=J.Z(m.a),m=new B.cj(l,m.b),n=n.b;m.k();){k=l.gu()
j=k.b
j=B.B(j.toLowerCase(),"&","and")
i=B.b(a3,!0,!1)
j=C.c.W(B.B(j,i," "))
if(n.b.test(j))return new B.d(k,a2)}}q=$.cSU().h(0,s)
q.toString
if(C.b.A(q,new A.aGv(r))&&!o.ga3(0)){h=o.gI(0)
if(!h.k())B.a4(B.aV())
return new B.d(r,h.gu().a)}}if(t)return new B.d(r,s==="fuel"&&C.b.gE(a4)!=="fuel"?"Car":a2)
g=$.cSU().h(0,s)
if(g==null)continue
for(t=g.length,f=a2,e=0;e<g.length;g.length===t||(0,B.o)(g),++e){d=g[e]
for(q=a1.guq(),p=J.Z(q.a),q=new B.cj(p,q.b),n=d.c.b,m=d.b;q.k();){l=p.gu()
k=l.b
k=B.B(k.toLowerCase(),"&","and")
j=B.b(a3,!0,!1)
k=C.c.W(B.B(k,j," "))
if(!m.b.test(k))continue
if(n.test(v))return new B.d(l,a2)
if(f==null)f=new B.d(l,d)}}if(f!=null){a0=B.a3(new B.n(g,new A.aGw(a6),B.z(g).i("n<1>")))
a4=f.a
w=a0==null?a2:a0.a
return new B.d(a4,w==null?$.Ad().h(0,s).a:w)}}if(t===0||!F.a1d.j(0,C.b.gE(a4)))for(a4=a1.guq(),w=J.Z(a4.a),a4=new B.cj(w,a4.b);a4.k();){v=w.gu()
t=B.b("^(?:online )?shopping$|^purchases?$|^einkaufen$",!0,!1)
q=v.b
q=B.B(q.toLowerCase(),"&","and")
p=B.b(a3,!0,!1)
q=C.c.W(B.B(q,p," "))
if(t.b.test(q))return new B.d(v,a2)}return F.qF}}
A.aGF.prototype={
PT(d,e){var w,v,u,t,s,r,q,p,o=B.H(x.N)
for(w=this.b,v=w.length,u=0;u<w.length;w.length===v||(0,B.o)(w),++u)o.D(0,w[u].b)
for(v=J.Z(e),t=B.z(w),s=t.i("n<1>"),t=t.i("ei<1,i>");v.k();){r=v.gu()
if(r.at||r.a===0)continue
if(C.b.A(d,new A.aGK(r)))continue
if(this.aCz(Math.abs(r.a)))continue
q=o.a===1?o.gT(0):B.a3(new B.ei(new B.n(w,new A.aGL(r),s),new A.aGM(),t))
if(q!=null){p=E.wQ(q)
r.ch=p.a
if(!p.b)r.f=!0}}},
aCz(d){var w=!1
if(C.e.S(d,100)===0)if(!C.b.A(this.b,new A.aGH(d))){w=B.b("(?<!\\d)"+C.e.a6(d,100)+"\\.00(?!\\s*(?:dollars|\\d))",!0,!1)
w=w.b.test(this.a)}return w}}
A.aqw.prototype={
gr3(){var w,v,u=this,t=u.e
if(t===$){w=u.d
v=B.ak(B.K(w),B.V(w),B.ab(w),0,0,0,0)
u.e!==$&&B.aC()
u.e=v
t=v}return t},
gjy(){var w=B.x(this.b,x.a)
C.b.C(w,this.f)
return w},
aYT(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=new A.c5i(j),h=new A.c5g(j),g=new A.c5j(),f=new A.c5b(j,new A.c5c(j)),e=j.c,d=$.dHS().q(e)
if(d==null)d=$.dHP().q(e)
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
return new B.I(s,e,v.c)}d=$.dHD().q(e)
r=B.aB(J.bJ(j.b,new A.c59()))
if(d!=null&&r!=null){e=d.b[1]
e.toString
w=j.f
f.$3(r,e,w)
return new B.I(j.gjy(),w,B.H(x.a))}q=new A.c5e()
d=$.dHL().q(e)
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
return i.$1(C.c.W(o+" "+B.e(w[2])+" "+B.e(w[4])+", "+o+" "+B.e(w[3])+" "+B.e(w[5])))}d=$.dHN().q(e)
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
return i.$1(B.e(w)+" "+B.e(s)+", "+B.e(p)+" "+B.e(g.$1(n-h.$1(e))))}d=$.dHG().q(e)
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
return i.$1(B.e(w)+" "+B.e(g.$1(s-h.$1(p)))+", "+B.e(e[3])+" "+B.e(e[4]))}d=$.dHI().q(e)
if(d!=null){w=d.b
s=w[1]
s.toString
s=h.$1(s)
w=w[3]
w.toString
w=s>h.$1(w)}else w=!1
if(w){e=d.b
v=i.$1(B.e(e[2])+" "+B.e(e[1]))
m=A.zC(j.a,v.a,B.e(e[3])+" "+B.e(e[4]),j.d).iU()
e=B.x(v.b,x.a)
C.b.C(e,m.b)
return new B.I(m.a,e,v.c)}d=$.dHM().q(e)
if(d!=null){e=d.b[3]
e.toString
return i.$1(e)}d=$.dHF().q(e)
if(d!=null){e=d.b[1]
e.toString
v=i.$1(e)
l=j.a.gj1().vI("gifts")
e=v.b
w=J.al(e)
if(w.gt(e)>1&&l!=null)for(e=w.gI(e),w=l.a;e.k();){s=e.gu()
if(!(s.x!=null&&s.w!=null)&&s.y==null){s.b=w
s.y=null
s.f=s.Q=!1
s.as=null}}return v}d=B.b("^(.*\\d.*\\d)[\\s,.]+(?:no|sorry|wait)[\\s,]+(.*\\d.*\\d.*)$",!1,!1).q(e)
if(d!=null){e=new A.c5f(j)
w=d.b
s=w[1]
s.toString
k=e.$1(s)
s=w[2]
s.toString
m=e.$1(s)
e=J.al(k)
if(e.gt(k)>1&&J.aD(m)>=e.gt(k)&&B.bg(k,0,x.N).aJ(0,new A.c5a(m))){e=w[2]
e.toString
return i.$1(e)}}return null},
b6u(){var w,v,u,t,s,r,q,p,o,n=this,m=n.aYT()
if(m!=null)return m
w=n.c
v=$.dHQ().q(w)
if(v!=null){w=n.a
u=v.b
t=u[1]
t.toString
s=n.d
r=A.zC(w,n.b,t,s).iU()
q=A.zC(w,r.a,"make it "+B.e(u[2]),s).iU()
s=r.b
u=x.a
w=B.x(s,u)
C.b.C(w,q.b)
u=B.bw(r.c,u)
u.C(0,q.c)
return new B.I(q.a,w,u.dm(J.dX0(s)))}p=$.dHJ().q(w)
if(p==null)return null
w=new A.c64(n)
u=p.b
t=u[2]
t.toString
t=w.$1(t)
s=u[4]
s.toString
o=t-w.$1(s)
if(o<=0)return null
return A.zC(n.a,n.b,B.e(u[1])+C.h.ao(o/100,2)+", "+B.e(u[3])+" "+B.e(u[4]),n.d).iU()},
b5G(){var w,v,u,t,s=this,r=B.b("\\b(?:of (?:that|which|it)|from that)\\b",!0,!1),q=B.x(s.gjy(),x.a),p=q.length,o=s.c,n=r.b,m=s.f,l=B.z(m).i("n<1>"),k=0
for(;k<q.length;q.length===p||(0,B.o)(q),++k){w=q[k]
v=!0
if(w.e){u=w.db
if(u!=null)if(u.a!==w.a){v=w.dx
if(v==null)v=""
v=!n.test(v)}}if(v)continue
t=B.aB(new B.n(m,new A.c5U(w),l))
if(t==null||t.a!==w.a)continue
if(n.test(o.toLowerCase()))v=m.length<2
else{v=B.b("^\\W*and\\b",!0,!1)
v=!v.b.test(o)}if(v)continue
if(!C.b.V(m,w)){w.e=!1
s.r.D(0,w)}return}},
b6m(){var w,v,u,t,s,r,q,p,o=this,n=o.c,m=$.dHR().q(n)
if(m==null)return null
w=m.b
v=C.c.O(n,0,w.index)
w=w[1]
w.toString
w=A.cT(w).a
u=B.a3(new B.n(w,new A.c5V(),B.z(w).i("n<1>")))
if(u!=null){n=B.b("\\d.*\\d",!0,!1)
n=!n.b.test(v)}else n=!0
if(n)return null
t=o.fe(u,D.cl)
s=new A.c5Z()
n=o.a
w=B.c([],x.R)
for(r=o.b,q=J.Z(r);q.k();)w.push(q.gu().aT())
q=o.d
p=A.zC(n,w,v,q).iU()
w=p.b
if(J.aD(w)>=2)w=!J.q(s.$1(w),t)&&!J.q(s.$1(p.a),t)
else w=!0
if(w)return null
return A.zC(n,r,v,q).iU()},
aP3(){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.c,i=$.dHO().q(j)
if(i==null||!C.c.j(C.c.O(j,0,i.b.index),B.b("[a-zA-Z]",!0,!1)))return null
w=C.c.v(C.c.v(C.c.F(C.c.a7(j,i.gbk()),B.b("^or .*i think(?: it was)? (?=\\S*\\d\\W*$)",!1,!1),"or "),B.b("\\b(them|those|the) two\\b",!1,!1),new A.c3Z()),B.b("^both ([a-z ]+?) and (yesterday|today|paypal|cash|card)\\W*$",!1,!1),new A.c4_())
v=B.b("^(?:forget|scratch|delete|cancel) (?:that|it)\\b[\\s,.]*(?=[a-z].*\\d)",!1,!1).q(w)
j=B.c([C.c.O(j,0,i.b.index)],x.s)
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
for(p=j.length,o=k.a,n=k.d,m=0;m<j.length;j.length===p||(0,B.o)(j),++m){l=new A.aqw(o,s,j[m],n,B.c([],u),B.H(t)).iU()
s=l.a
C.b.C(r,l.b)
q.C(0,l.c)}return new B.I(s,r,q.dm(B.ee(r,t)))},
iU(){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.b6u(),j=k==null?l.b6m():k
if(j==null)j=l.aP3()
if(j!=null)return j
k=l.c
w=C.c.F(k,B.b("(?<=\\d.*\\b(?:month|monthly|year|yearly|week|weekly)\\b.*)[\\s,]+(?:and\\s+)?(?:from|starting|as of)\\s+(?:january|february|march|april|may|june|july|august|september|october|november|december)\\s+[$\xa3\u20ac]?(?:3[2-9]|[4-9]\\d|\\d{3}|\\d+[.,]\\d\\d)\\W*$",!1,!1),"")
v=B.b("[\\s,.]*\\b(?:(?:and\\s+)?(?:with|add|make)\\s+(?:a\\s+|the\\s+)?)?(?:note|memo)(?:\\s*:|\\s+(?:that\\s+says|saying|down))?\\s+(?!pad|book)(.+)$",!1,!1).q(w)
if(v!=null)if(!J.de(l.b,new A.c67())){u=B.b("\\d|\\b(?:note|memo)\\s*:",!0,!1)
u=u.b.test(w)}else u=!0
else u=!1
if(u){u=v.b
t=u[1]
t.toString
t=C.c.W(t)
s=B.b("[.,;!?\\s]+$",!0,!1)
l.w=A.ld(B.B(t,s,""))
w=C.c.O(w,0,u.index)}r=A.cT(C.c.v(C.c.F(B.ao(w,B.b("(\\d (?:in )?(?:cash|paypal)) (?=(?!(?:from|to|into|onto|for|and|at|in|on|out|back|account|payment|then|machine)\\b)[a-z][^\\d,]* [$\xa3\u20ac]?\\d)",!1,!1),new A.c68(),null),B.b("(?<=\\d[\\s,.]+)(?:fifty[ -]fifty|50[ /-]50)(?=\\s+with\\b|\\W*$)",!1,!1),", split in half"),B.b("^(.*?)\\b(?:every month|monthly)\\b(.*\\d.*?)[\\s,]+on the (\\d{1,2}(?:st|nd|rd|th))\\W*$",!1,!1),new A.c69()))
if(A.e6l(l,r))return new B.I(l.gjy(),l.f,l.r)
A.e6o(l,r)
l.aRm(r)
if(!l.aCU(r))l.a8b(r.a)
if(l.w!=null){u=l.f
q=B.aB(u)
if(q==null)q=B.aB(J.bJ(l.b,new A.c6a()))
if(q!=null){if(!C.b.j(u,q))l.r.D(0,q)
u=l.w
u.toString
q.c=u}}for(u=l.b,t=J.aX(u),s=t.gI(u),p=l.f,o=l.r;s.k();){n=s.gu()
if(n.e&&n.at&&n.y!=null&&C.b.A(p,new A.c6b(n))){n.e=!1
o.D(0,n)}}for(s=p.length,m=0;n=p.length,m<n;p.length===s||(0,B.o)(p),++m){q=p[m]
q.k1=k
q.P2()}if(n!==0){l.b5G()
for(k=t.gI(u);k.k();)k.gu().dy=!1}return new B.I(l.gjy(),p,o)},
aCU(d){var w,v,u,t,s,r,q,p,o,n,m=J.bJ(this.b,new A.c2Q()),l=B.x(m,m.$ti.i("w.E"))
m=d.a
w=B.z(m).i("n<1>")
v=B.x(new B.n(m,new A.c2R(),w),w.i("w.E"))
m=l.length
w=!0
if(m>=2)if(v.length===m){m=B.b("^(?:!!? )?(?:(?:no|they|they're|are|were|it's) )*(?:both|all)\\b.*(?:\\bwrong\\b|\\bshould\\b|\\bincorrect\\b|\\bnot right\\b|!!)",!0,!1)
w=d.gc_()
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
if(n.length!==0)r.push(A.oM(n,n))}s=Math.abs(this.fe(s,r))
t.a=t.a<0?-s:s
m.D(0,t)}return!0},
aRm(d){var w,v,u,t,s,r,q,p=this
d.bS(B.b("(?<![^ ])(?:(?:in |for |about |after )?\\$?\\d+ (?:minutes?|mins?|hours?|hrs?|miles?|km|kilometers?|kilometres?|kg|kilos?|grams?|g|lbs?|oz|ounces?|gallons?|liters?|litres?|ml|nights?|degrees?|inch(?:es)?|feet|gb|tb|calories|steps|points|stops)(?: of)?)(?![^ ])",!0,!1),new A.c48())
d.bS(B.b("(?<![^ ])(?:(?:somewhere |something )?between (\\$?\\d+) and (\\$?\\d+)(?:(?: ,)?(?: so| well)? (?:let's say|say|call it|let's go with|put) (\\$?\\d+))?)(?![^ ])",!0,!1),new A.c49())
d.bS(B.b("(?<![^ ])(?:\\$?\\d+ percent(?: (?:off|discount|tip))?)(?![^ ])",!0,!1),new A.c4a())
d.bS(B.b("(?<![^ ])(?:(?:me and |us |all )?(?:for |of |with )?\\d{1,2} (?:people|persons|adults|friends|guys|of us|of them|co-?workers|colleagues|kids(?= .*\\d)|children(?= .*\\d)))(?![^ ])",!0,!1),new A.c4c(d))
A.a1V(d,p.d,!1)
for(w=d.a.length-2,v=x.F;w>0;--w){u=d.a
t=!1
if(u[w].x!=null)if(u[w-1].a===D.a_){s=u[w+1]
if(s.a===D.ak){t=$.j_().j(0,s.c)
t=!t}}if(t){t=w+1
s=B.z(u)
r=s.c
s=s.i("ch<1>")
q=new B.ch(u,0,t,s)
q.e8(u,0,t,r)
q=B.x(q,v)
q.push(D.Fk)
s=new B.ch(u,t,null,s)
s.e8(u,t,null,r)
C.b.C(q,s)
d.a=q}}d.bS(B.b("(?<![^ ])(?:in (?:the next )?(?:\\d{1,2}|a|a few) (?:days?|weeks?|months?|years?))(?![^ ])",!0,!1),new A.c4d())
if(A.da(d.a).length===0)d.bS(B.b("(?<![^ ])(?:(?:at|by|around|until|till) (\\d{1,2})(?=$| [,.]| and| tomorrow| \\^))(?![^ ])",!0,!1),new A.c4e())
d.bS(B.b("(?<![^ ])(?:(?:line|number|gate|platform|iphone|ipad|ps|playstation|galaxy|pixel|room|route|bus|terminal|flight|episode|season|part|volume|chapter|version|windows|table|highway|interstate|exit|aisle|pump|section|zone|size|level|year|grade|unit|apartment|fifa|formula|bay|kiosk number|register|lane|spot|page|chapter) (\\d{1,4}))(?![^ ])",!0,!1),new A.c4f(d))
p.aXL(d)
p.aSr(d)
p.a.H1(d)
p.aSL(d)
p.aJq(d)},
aSL(d){var w,v,u,t=B.H(x.N)
for(w=J.Z(this.b);w.k();){v=w.gu()
if(v.e)t.C(0,A.Ly(v))}for(w=A.uP(d.a),v=w.length,u=0;u<w.length;w.length===v||(0,B.o)(w),++u)t.D(0,w[u].c)
d.bS(B.b("(?<![^ ])(?:(?:, )?(?:it was |that was )?(?:not|wasn't) (?:at |the |from |for )*([a-z][^ ]*)(?: (?:,|but|it was|that was))*)(?![^ ])",!0,!1),new A.c4G(this,t,d))},
aXL(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h
d.bS(B.b("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){0,4}?)(?:(?:at|for|,) )?(\\$?\\d+) (?:each|apiece|a piece|a pop|per (?:person|piece|ticket|item|head)|a head))(?![^ ])",!0,!1),new A.c54(this))
d.bS(B.b("(?<![^ ])(?:(\\$?\\d+) (?:each|apiece)(?: for)?)(?![^ ])",!0,!1),new A.c55())
d.bS(B.b("(?<![^ ])(?:(\\d{1,2}) x (\\$?\\d+)|(\\d{1,2}) times (\\$?\\d+))(?![^ ])",!0,!1),new A.c56(this))
w=d.a
v=B.H(x.S)
for(u=w.length-2;u>=0;--u){t=w[u]
s=!0
if(t.a===D.a_)if(!t.f){s=t.e
s=(s==null?99:s)>30}if(s)continue
r=u+1
q=w[r]
s=!1
if(u>0)if(w[u-1].c==="for"){p=t.e
p.toString
if(p>1)if(p<13)if(q.a!==D.a_){if(q.c===","){s=u+2
s=s<w.length&&w[s].a===D.a_}}else s=!0}if(s){o=q.a===D.a_?u+2:u+3
if(o<w.length){s=w[o]
s=s.a!==D.ak||s.c==="and"}else s=!0
if(s)v.D(0,u)
continue}if(q.a!==D.ak)continue
s=q.c
p=!1
if(s==="for"){n=u+2
if(n<w.length)if(w[n].a===D.a_){p=t.e
p=(p==null?0:p)<13}}if(p){v.D(0,u)
continue}p=$.j_().j(0,s)
if(!p){p=B.b("^(?:groceries|clothes|dollars?)$",!0,!1)
s=p.b.test(s)}else s=!0
if(s)continue
m=r
for(;;){if(m<w.length)s=(w[m].a!==D.a_||v.j(0,m))&&w[m].a!==D.bW
else s=!1
if(!s)break;++m}s=w.length
if(m>=s||w[m].a!==D.a_||m-u>10)continue
p=m+1
l=p<s?w[p]:null
k=C.b.A(C.b.aZ(w,r,Math.min(m,u+4)),new A.c57())||C.b.A(A.da(C.b.aZ(w,r,m)),new A.c58())
s=B.b("^(?:for|at|were|was|came|cost|to|is|of)$",!0,!1)
p=w[m-1]
j=s.b.test(p.c)
i=!0
if(l!=null)if(l.a===D.ak){s=$.j_()
p=l.c
s=s.j(0,p)
if(s){s=B.b("^(?:for|on|at|and)$",!0,!1)
s=!s.b.test(p)}else s=!1
s=s||p==="and"||p==="at"||p==="on"
i=s}h=A.e7C(w,u)
s=!1
if(k){p=!j
if(!p||i)s=!(h&&p)}if(s)v.D(0,u)}if(v.a===0)return
s=B.c([],x.U)
for(u=0;u<w.length;++u)if(!v.j(0,u))s.push(w[u])
d.a=s},
aSr(d){var w,v,u=B.aB(J.bJ(this.b,new A.c4r()))
if(u!=null&&u.at&&u.y!=null)d.bS(B.b("(?<![^ ])(?:^(?:and |also |then )+(?:a |another |one |another one |maybe )*(?:called |named |for |category (?:called |named )?)?([a-z][^ ]+(?: (?:and |& )?[a-z][^ ]+)?)$)(?![^ ])",!0,!1),new A.c4s())
if(!C.c.j(d.gc_(),"categor"))return
d.bS(B.b("(?<![^ ])(?:(?:in |into |under )?(?:the |that )?same category(?: too| as well)?)(?![^ ])",!0,!1),new A.c4t())
w=new A.c4A()
v=new A.c4p(d,new A.c4n(),w)
v.$2(B.b("(?<![^ ])(?:((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) (?:as|is) (?:a |its |my )?(?:new |own |separate )?category)(?![^ ])",!0,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? |in |into |under |to |with |as |put (?:it|that|this|them) (?:in|into|under) )*(?:a |an |the |its |it's |their |some |one |another )*(?:brand )?(?:new|separate|own|extra|additional) categor(?:y|ies)(?: please)?(?: for (?:it|that|this))?(?: (?:called|named|name it|call it|titled|labeled|labelled|for|which is called|that's called|and call it|and name it|is|,|:|should be called|with the name))*(?: ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))?)(?![^ ])",!0,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:put|file|move) (?:it|that|this|them) )?(?:in|into|under|to) (?:a |an |the )?category (?:called|named) ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))(?![^ ])",!0,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? (?:a |an |the |another )?categor(?:y|ies)(?: (?:called|named|name it|call it|titled|labeled|labelled|for|which is called|that's called|and call it|and name it|is|,|:|should be called|with the name))*(?: ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))?)(?![^ ])",!0,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? (?:a |an |the |another )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) category)(?![^ ])",!0,!1),1)
d.bS(B.b("(?<![^ ])(?:(?:put (?:it|that|this|them) )?(?:(?:in|into|under|to|as|for) )?(?:the |my )?category (?:is |should be |called |to |, )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3})|(?:(?:in|into|under|to|as) )(?:the |my )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) category)(?![^ ])",!0,!1),new A.c4u(w))
d.bS(B.b("(?<![^ ])(?:\\* (?:for (?:it|that|this|them)|and put (?:it|that|this|them) (?:in (?:there|it)|there)|please))(?![^ ])",!0,!1),new A.c4v())
d.bS(B.b("(?<![^ ])(?:(?:in(?:to)?|under) (?:there|it))(?![^ ])",!0,!1),new A.c4w())},
aJq(d){d.bS(B.b("(?<![^ ])(?:(?:that|it|this|they)(?:'s| was| is| were) (?:actually|really|well))(?![^ ])",!0,!1),new A.c3R())
d.bS(B.b("(?<![^ ])(?:(?:(?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|, |\\.|um|uh|but|and|ah) )*(?:no(?! (?:idea|problem|problems|more|longer|one|thanks|thank|worries|wonder|clue|matter|way|name|frills|nothing|big|joke|kidding|money|cash|fixed|recurring))|nope|sorry|i mean|i meant|correction|scratch that(?= .*\\d)|oops|my bad|my mistake|or rather|rather|i misspoke|that's wrong|that was wrong|that's not right|wrong)(?: (?:(?:no(?! (?:idea|problem|problems|more|longer|one|thanks|thank|worries|wonder|clue|matter|way|name|frills|nothing|big|joke|kidding|money|cash|fixed|recurring))|nope|sorry|i mean|i meant|correction|scratch that(?= .*\\d)|oops|my bad|my mistake|or rather|rather|i misspoke|that's wrong|that was wrong|that's not right|wrong)|(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|,|um|uh|it was|that was)(?=.))*)(?![^ ])",!0,!1),new A.c3S())
d.bS(B.b("(?<![^ ])(?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)(?: (?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|,|um|uh))*)(?![^ ])",!0,!1),new A.c3T())
d.bS(B.b("(?<![^ ])(?:!{1,2}(?: (?:, )?!{1,2})+)(?![^ ])",!0,!1),new A.c3U())},
a8b(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=B.aG([0],x.S),a9=B.H(x.N)
for(w=a6.b,v=J.aX(w),u=v.gI(w);u.k();){t=u.gu()
if(t.e)a9.C(0,A.Ly(t))}for(u=a9.$ti,t=u.i("ib<1>"),u=u.c,s=B.z(b0),r=s.c,s=s.i("ch<1>"),q=0;q<b0.length;++q){p=b0[q]
o=p.a
if(o===D.fk)a8.D(0,q)
if(o===D.bW&&q+1<b0.length)a8.D(0,q)
n=q>0
if(n){m=p.c
m=m==="and"||m==="then"||m==="but"}else m=!1
if(m){l=C.b.aZ(b0,a8.em(0,I.jE),q)
k=A.uP(l)
if(!(C.b.A(k,new A.c37(a9))&&C.b.aJ(l,new A.c38())&&C.b.aJ(k,new A.c39(a9))))a8.D(0,q)}m=!1
if(n)if(o!==D.ak)if(o===D.a_){n=q+1
if(n<b0.length){m=B.b("^(?:of|more|less|extra)$",!0,!1)
n=b0[n]
n=m.b.test(n.c)}else n=m}else n=m
else n=!0
else n=m
if(n){n=new B.ch(b0,q,a7,s)
n.e8(b0,q,a7,r)
n=n.fH(0,9)
j=new B.au(n,new A.c3k(),n.$ti.i("au<aK.E,i>")).aa(0," ")+" "
n=$.dHK()
m=!1
if(n.b.test(j)){n=q-1
i=b0[n].a
if(i!==D.fk){h=!1
if(i===D.a_)if(p.c==="of"){i=B.b("^of (?:that|which) (?!was|is|for|went|goes)(?:[a-z][^ ]* ){0,2}\\$?\\d",!0,!1)
i=!i.b.test(j)}else i=h
else i=h
if(!i){m=B.b("^(?:of|delete|remove|cancel|keep|change|make|put|move|the|for|scratch|undo|forget|is|was|split|half|except|but|set|add|swap|on|at|in|clear|erase|drop|correct|scrap|wipe|all|some|most|me|pays|owes|pay)$",!0,!1)
n=b0[n]
n=!m.b.test(n.c)}else n=m}else n=m}else n=m
if(n)a8.D(0,q)
for(n=new B.ib(a9,a9.r,t),n.c=a9.e,m=q-1;n.k();){i=n.d
i=B.b("^(?:the |my )?"+B.f_(i==null?u.a(i):i)+"(?:'s)?(?: one)? (?:was|were|is|should|came|cost)(?: |$)",!0,!1)
if(i.b.test(j)){g=b0[m].c
i=B.b("^(?:except|but|of|not)$",!0,!1)
if(!i.b.test(g))i=g!=="and"||a8.j(0,m)
else i=!1
if(i)a8.D(0,q)}}}if(o===D.ak){o=$.j_().j(0,p.c)
o=!o}else o=!1
if(o)a9.D(0,p.c)}f=B.x(a8,a8.$ti.c)
C.b.hb(f)
a9=x.U
e=B.c([],a9)
for(u=x.F,t=a6.f,s=x.a,r=a6.r,d=0;o=f.length,d<o;){n=f[d];++d
a0=C.b.aZ(b0,n,d<o?f[d]:b0.length)
o=B.a3(a0)
a1=(o==null?a7:o.a)===D.fk?C.b.gE(a0).c:""
o=B.c([],a9)
for(n=a0.length,a2=0;a2<a0.length;a0.length===n||(0,B.o)(a0),++a2){p=a0[a2]
if(p.a!==D.fk)o.push(p)}a3=a6.aWj(e)
n=a1==="!!"
if(n&&a3.length!==0){if(C.b.aJ(a3,new A.c3l())&&!C.b.A(o,new A.c3m())){a4=a6.aaa(e)
if(a4.length===0)a5=a7
else{n=B.x(w,s)
C.b.C(n,t)
n=B.x(n,s)
C.b.C(n,a4)
a5=new A.zg(a6,n,o,a1,!0).iU()}if(a5!=null){o=B.x(a4,s)
C.b.C(o,a5.b)
C.b.C(t,o)
e=B.c([],a9)
continue}}if(A.da(a3).length===0){n=B.x(w,s)
C.b.C(n,t)
if(n.length===0)a5=a7
else{n=B.x(w,s)
C.b.C(n,t)
a5=new A.zg(a6,n,o,a1,a6.y).iU()}if(a5!=null){C.b.C(t,a5.b)
o=a5.a
r.C(0,new B.n(o,v.gb4(w),B.F(o).i("n<1>")))
e=B.c([],a9)
a6.y=!0
continue}}if(A.uP(o).length!==0||C.b.A(o,new A.c3n())){n=B.z(a3).i("n<1>")
m=B.x(C.b.aZ(e,0,e.length-a3.length),u)
C.b.C(m,B.IJ(new B.n(a3,new A.c3o(),n),1,n.i("w.E")))
C.b.C(m,new B.n(a3,new A.c3p(o),n))
C.b.C(m,o)
e=m}else{n=B.x(e,u)
C.b.C(n,o)
e=n}continue}if(a3.length===0||n){a4=a6.aaa(e)
n=B.x(w,s)
C.b.C(n,t)
n=B.x(n,s)
C.b.C(n,a4)
if(n.length!==0){a5=new A.zg(a6,n,o,a1,a6.y).iU()
if(a5!=null){C.b.C(t,a4)
C.b.C(t,a5.b)
o=a5.a
r.C(0,new B.n(o,v.gb4(w),B.F(o).i("n<1>")))
e=B.c([],a9)
a6.y=!0
continue}}}a6.y=!1
n=B.x(e,u)
if(a1.length!==0)n.push(D.Fk)
C.b.C(n,o)
e=n}C.b.C(t,a6.aab(e,!0))
C.b.cK(t,new A.c3q())},
aWj(d){var w,v,u,t=C.b.hO(d,new A.c4R())
if(t<0){w=A.uP(d)
return!new B.n(w,new A.c4S(),B.z(w).i("n<1>")).gI(0).k()&&!C.b.A(d,new A.c4T())?D.cl:d}v=C.b.jQ(d,new A.c4U(),t)
if(v<0)return D.cl
u=C.b.dE(d,v)
return A.uP(u).length===0?D.cl:u},
aab(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
if(d.length===0)return B.c([],x.R)
w=B.c([],x.U)
for(v=d.length,u=0;u<d.length;d.length===v||(0,B.o)(d),++u){t=d[u]
if(t.a===D.dO&&t.Q)w.push(t)}s=B.c([],x.R)
v=B.z(d).i("n<1>")
r=B.x(new B.n(d,new A.c2U(w),v),v.i("w.E"))
v=B.c([],x.t)
for(q=0;q<r.length;++q)if(r[q].a===D.a_)v.push(q)
if(v.length===0)for(v=C.b.gI(r),p=new B.cj(v,new A.c2V()),o=g.b,n=J.al(o);p.k();){m=v.gu()
if(n.ga3(o)||e)w.push(m)}else{l=g.b_M(r,v)
g.x=null
p=B.z(r).i("m7<1>")
k=B.a3(new B.n(new B.m7(r,new A.c2W(),p),new A.c2Y(),p.i("n<w.E>")))
if(k!=null&&l.length>1)g.x=k.w
for(j=null,q=0;q<l.length;++q){i=g.aIp(l[q],r[v[q]],j)
if(i==null)continue
p=!1
if(j!=null)if(i.c==="Tip")p=!(i.x!=null&&i.w!=null)
if(p){p=j.a
o=Math.abs(Math.abs(p)+Math.abs(i.a))
j.a=p<0?-o:o
j.go=Math.abs(i.a)
continue}s.push(i)
j=i}if(s.length!==0){p=B.b("\\band (?:then )?(?:once )?(?:again|the same again)(?: (?:in the (?:morning|afternoon|evening)|at (?:lunch|night|noon)|later|tonight|after lunch))?(?: [,.])*$",!0,!1)
v=new A.q9(C.b.dE(r,C.b.gG(v))).gc_()
v=p.b.test(v)}else v=!1
if(v)s.push(C.b.gG(s).aT())
g.b0G(r,s)}for(v=w.length,p=g.d,o=g.a,u=0;u<w.length;w.length===v||(0,B.o)(w),++u){h=w[u]
if(h.b.length!==0&&C.b.A(o.gj1().a,new A.c2Z(h)))continue
s.push(E.baP(A.cXu(h),p))}return s},
aaa(d){return this.aab(d,!1)},
b0G(d,e){var w,v,u,t,s,r,q,p,o,n,m,l
if(e.length<2)return
w=new A.q9(d).gc_()
v=B.b("(?:^| )(?:both|all(?: (?:of (?:it|them|that)|three|four|together))?|everything)(?: (?:was|were|in|with|on|by|from|paid|bought|went))* [\\^@%]",!0,!1)
if(!v.b.test(w))return
v=B.z(d).i("n<1>")
u=B.aB(new B.n(d,new A.c5w(),v))
t=B.aB(new B.n(d,new A.c5x(),v))
s=t==null?null:t.z
v=B.aB(new B.n(d,new A.c5y(),v))
r=v==null?null:v.x
for(v=e.length,t=s!=null,q=u!=null,p=r!=null,o=this.d,n=0;n<e.length;e.length===v||(0,B.o)(e),++n){m=e[n]
if(p&&!m.at){m.z=r
m.d=this.ZI(r,0)}if(q){l=u.w
m.d=l===0?o:B.ak(B.K(o),B.V(o),B.ab(o)-l,12,0,0,0)}if(t)l=!(m.x!=null&&m.w!=null)
else l=!1
if(l)m.ax=s.a}},
b_M(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
if(a2.length===1)return B.c([a1],x.g)
w=new A.c5n()
v=new A.c5k(new A.c5l(A.da(a1)))
u=a2.length
t=x.g
s=B.c([],t)
for(r=0;q=r+1,q<u;r=q)s.push(C.b.aZ(a1,a2[r]+1,a2[q]))
p=x.c
o=B.c([],p)
for(n=x.t,m=0;m<=s[0].length;++m)o.push(new B.d(w.$2(C.b.aZ(a1,0,a2[0]),C.b.aZ(s[0],0,m))+v.$3(s[0],a2[0]+1,m),B.c([m],n)))
for(n=u-1,l=x.S,r=1;r<n;++r,o=k){k=B.c([],p)
for(j=r-1,m=0;i=s[r],m<=i.length;++m){h=v.$3(i,a2[r]+1,m)
for(g=null,f=0;i=s[j],f<=i.length;++f){e=o[f].a+w.$2(C.b.dE(i,f),C.b.aZ(s[r],0,m))+h
if(g==null||e<g.a-1e-9){i=B.x(o[f].b,l)
i.push(m)
g=new B.d(e,i)}}g.toString
k.push(g)}}for(d=null,f=0;f<o.length;++f){e=o[f].a+w.$2(C.b.dE(C.b.gG(s),f),C.b.dE(a1,C.b.gG(a2)+1))
if(d==null||e<d.a-1e-9)d=new B.d(e,o[f].b)}a0=d.b
t=B.c([],t)
for(r=0;r<u;++r){if(r===0)s=0
else{s=r-1
s=a2[s]+1+a0[s]}t.push(C.b.aZ(a1,s,r===n?a1.length:a2[r]+1+a0[r]))}return t},
TX(d,e,f){var w,v,u,t,s,r,q=d.e
if(q==null||d.r||q<100)return d.d
w=A.Gd(A.da(e),e)
v=f==null
if(v){u=w==null?null:w.e.b
t=u}else t=f
if(t==null)t=25
u=w==null?null:w.e.a.length===0
if(u!==!1&&v&&d.f)return q*100
v=new A.c35(t)
u=C.e.S(q,100)
s=v.$1(q)
r=d.f?1:0
u=u===0?1.2:0
return v.$1(q/100)-0.3<s-r-u?q:q*100},
fe(d,e){return this.TX(d,e,null)},
aIp(a9,b0,b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=this,a5=null,a6=new A.q9(a9).gc_(),a7=B.b(" ?[.,]",!0,!1),a8=B.B(a6,a7,"")
a7=B.z(a9)
w=a7.i("n<1>")
v=B.x(new B.n(a9,new A.c3z(),w),w.i("w.E"))
u=B.a3(new B.n(a9,new A.c3A(),w))
a7=a7.i("ei<1,f4>")
t=new B.ei(new B.n(a9,new A.c3B(),w),new A.c3G(),a7)
s=B.a3(new B.n(t,new A.c3H(),a7.i("n<w.E>")))
if(s==null)s=B.a3(t)
r=B.a3(new B.n(a9,new A.c3I(),w))
a7=u==null
w=a7?a5:u.w
if(w==null)w=a4.x
q=a4.ZI(s,w==null?0:w)
w=b1!=null
p=!1
if(w)if(!(b1.x!=null&&b1.w!=null)){o=B.b("^(?:and |plus )*(?:the )?(?:bottle |can )?deposit \\$?\\d+$",!0,!1)
n=C.c.W(a8)
o=o.b.test(n)
p=o}m=p?a5:a4.b4b(a9,b0,a8)
if(m!=null){a7=new E.aM(a4.TX(b0,D.cl,300),a5,"",q,a4.UV(a9),m.a,m.b,a5,!1,!1,a5)
a7.z=s
return a7}o=B.b("\\b(?:almost bought|nearly bought|didn't (?:buy|get|pay|spend)|did not (?:buy|get|pay)|(?:should|would|could) have (?:cost|been|paid)|instead of paying|reduced from|down from|was originally|originally|normally|usually costs?|used to (?:cost|be))\\b",!0,!1)
if(o.b.test(a6))return a5
o=a4.a
l=o.pc(v)
k=l.a
j=l.b
i=l.c
h=A.da(v)
g=A.Gd(h,v)
n=B.b("(?:^| )(?:tip|tips|gratuity)(?: |$)",!0,!1)
if(n.b.test(a6)&&h.length===0&&w)j="Tip"
f=a4.aPL(a8,g)
n=a5
if(f){if(!J.q(g==null?a5:B.a3(g.e.a),"income")){n=B.b("\\bsold\\b.*\\b(?:car|van|truck|boat|motorbike|motorcycle|camper)\\b",!0,!1)
if(n.b.test(a8))n=4000
else{n=B.b("\\b(?:got|was|been) paid\\b(?! back)|\\bpaid me\\b(?! back)|\\bfrom (?:my |the )?(?:work|job|boss|employer|client|customer|insurance|landlord|inheritance)\\b",!0,!1)
if(n.b.test(a8))n=1500
else{n=B.b("\\btax\\b",!0,!1)
n=n.b.test(a8)?600:100}}}}else if((s==null?a5:s.a)===C.bn){n=g==null?a5:g.e.b
n=(n==null?15:n)*10}e=a4.TX(b0,v,n)
if(e===0)return a5
if(f&&g!=null&&!g.e.c&&g.c==="tips from work")j="Tips"
n=!1
if(f)if(g==null){n=B.b("\\b(?:got|was|been) paid\\b(?! back)",!0,!1)
n=n.b.test(a8)}if(n)k=k==null?o.gj1().vI("income"):k
d=B.b("(?:^| )(?:under|in|into|as|to|for) (?:the |my )?([a-z][a-z &]+)$",!0,!1).q(a8)
if(d!=null){o=o.a
a0=B.a3(new B.n(o,new A.c3J(d),B.z(o).i("n<1>")))
if(a0!=null){i=a5
k=a0}}o=f?e:-e
n=k==null
a1=n?a5:k.a
a2=new E.aM(o,a1,j,q,a4.UV(a9),a5,a5,a5,!1,!1,a4.aWh(a9,a8,g))
a2.z=s
if(i!=null)a2.as=i
if(s==null&&C.b.A(a9,new A.c3K()))a2.z=null
if(p)a2.b=b1.b
o=!1
if(w)if(n)if(r==null)if(h.length===0){a1=B.b("^(?:and )?\\$?\\d+ for (?:my |the )?[a-z][^ ]*$",!0,!1)
a3=C.c.W(a8)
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
a2.c=b1.c}if(r!=null)a4.Z_(a2,r)
if(C.c.j(a6,"same_category")&&w){a2.b=b1.b
a2.y=b1.y
a2.as=null
if(h.length===0)a2.c=""}return a2},
ZI(d,e){var w
if(d!=null)w=d.e?d.c:this.d
else{w=this.d
w=e===0?w:B.ak(B.K(w),B.V(w),B.ab(w)-e,12,0,0,0)}return w},
UV(d){var w=B.z(d)
w=new B.ei(new B.n(d,new A.c5C(),w.i("n<1>")),new A.c5D(),w.i("ei<1,i>")).aa(0," ")
return B.B(w,"_"," ")},
Z_(d,e){var w,v
if(e.b.length===0){d.y=d.b=null
d.Q=!0
d.as=null
return}w=e.c
v=this.a.gj1().nv(w)
if(v!=null)d.fA(v.a)
else{d.b=null
d.y=A.cXu(e)
d.Q=!1
d.as=null}if(d.c.toLowerCase()===w.toLowerCase())d.c=""},
aPL(d,e){var w,v,u,t=$.dVN()
if(t.b.test(d))return!1
t=e==null
if(J.q(t?null:B.a3(e.e.a),"income")){t=B.b("\\bspent\\b",!0,!1)
return!t.b.test(d)}w=B.b("\\b(?:fine|ticket|bill|charged)\\b",!0,!1)
if(w.b.test(d)){w=B.b("\\b(?:refund|sold|back|reimburse)",!0,!1)
w=!w.b.test(d)}else w=!1
if(w)return!1
w=$.dVK()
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
w=A.LO(w)==null}else w=!0}else w=!1
if(w)return!0
if(t){t=B.b("\\b(?:got|get|had) (?:another )?\\$?\\d+ (?:from \\w+|for (?:my|our) birthday|for christmas)",!0,!1)
t=t.b.test(d)}else t=!1
if(t)return!0
t=B.b("^(?:plus|\\+) \\$?\\d+",!0,!1)
return t.b.test(d)&&J.dl(this.b)&&this.f.length===0},
aWh(d,e,f){var w=B.aB(new B.n(d,new A.c4P(),B.z(d).i("n<1>"))),v=w==null?null:w.z
if(v==null)return null
if(!v.d&&f!=null)return null
return v.a},
b4b(a4,a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="from|out of",a1="to|into|onto",a2={},a3=this.a
if(a3.b.length<2)return d
w=B.c([],x.O)
for(v=a4.length,u=0;u<a4.length;a4.length===v||(0,B.o)(a4),++u){t=a4[u].z
if(t!=null)w.push(t)}s=a3.ga1P().a
v=a3.gb8l()
r=v==null?d:v.a
v=new A.c5Q(a6,w,new A.c5P(a6))
t=new A.c5S(a6)
q=v.$1("from|out of|off|off of|leaving")
a2.a=v.$1("to|into|onto|towards|toward|over to")
p=v.$1("in")
if(p!=r)if(a2.a==null)a2.a=p
v=B.z(a4).i("n<1>")
v=B.x(new B.n(a4,new A.c5E(),v),v.i("w.E"))
o=A.Gd(A.da(v),a4)
n=!1
if(o!=null)if(!D.eGO.j(0,B.a3(o.e.a))){v=B.b("^(?:security )?deposit$|^atm",!0,!1)
m=o.c
if(!v.b.test(m)){v=B.b("(?:revolut|monzo|starling|venmo|cash app|cashapp|zelle|wise|chase|n26|barclays|hsbc|lloyds|natwest|santander|halifax|nationwide|citi|citibank|wells fargo|capital one|bank of america|bofa|chime|ally|marcus|paypal|pay pal|klarna|apple pay|apple cash|google pay|skrill|bunq|vivid|piggy bank|[a-z]+ (?:account|card|fund)|savings|savings account|checking|credit card|cash)",!0,!1)
v=!v.b.test(m)}else v=n
n=v}v=$.dHH()
l=!0
if(!v.b.test(a6)){v=$.d2k()
if(!v.b.test(a6)){v=$.d2j()
v=v.b.test(a6)
l=v}}v=q==null
m=!v
if(m){k=a2.a
k=k!=null&&q!==k}else k=!1
if(k)return new B.d(q,a2.a)
if(w.length>=2&&w[0].a!==w[1].a&&!n){if(m)return new B.d(q,C.b.j_(w,new A.c5F(q)).a)
if(a2.a!=null)return new B.d(C.b.j_(w,new A.c5G(a2)).a,a2.a)
return new B.d(w[0].a,w[1].a)}k=$.dHT()
if(k.b.test(a6)&&!n&&r!=null){a3=!1
if(m)if(q!==s){a3=B.b("atm|withdr|cash",!0,!1)
a3=!a3.b.test(a6)}if(a3)return new B.d(q,s)
if(v){a3=B.a3(new B.n(w,new A.c5H(r),x.p))
a3=a3==null?d:a3.a
j=a3}else j=q
if(j==null)j=s
return j===r?d:new B.d(j,r)}if(n)return d
k=$.d2j().b
if(k.test(a6)){i=a2.a
if(i==null){h=B.a3(new B.n(w,new A.c5I(r),x.p))
i=h==null?d:h.a}if(r!=null)h=i==null||i===s
else h=!1
if(h)return new B.d(r,s)
if(i!=null)return new B.d(s,i)}h=$.d2k()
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
return d}w=$.dHE()
if(w.b.test(a6)&&A.uP(a4).length<3){i=a3.gSj()
if(i!=null&&i.a!==s)return new B.d(s,i.a)}if(!l){a3=B.b("\\bfrom\\b.*\\bto\\b",!0,!1)
a3=a3.b.test(a6)}else a3=!0
if(a3){f=t.$1(a0)
e=t.$1(a1)
if(f!=null&&e!=null)return new B.d(f,e)}return d}}
A.kt.prototype={}
A.zg.prototype={
gvL(){var w,v,u=this,t=u.f
if(t===$){w=J.bJ(u.b,new A.bEV())
v=B.x(w,w.$ti.i("w.E"))
u.f!==$&&B.aC()
u.f=v
t=v}return t},
rJ(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=this.gvL()
if(e.length===0)return f
w=B.b("(?:^| )the (first|second|third|fourth|last|latest|middle|previous|other|cheapest|most expensive|biggest|smallest|one before(?: that)?)(?: (?:one|entry|expense|amount|thing|item|two|2|purchase))?(?= |$)|(?:^| )(first|second|third|last)(?: one)?(?= (?:was|is|should|\\$?\\d))",!0,!1).q(d)
if(w!=null){v=w.b
u=v[1]
if(u==null){t=v[2]
t.toString
u=t}t=B.x(e,x.a)
C.b.ck(t,new A.bEi())
A:{if("first"===u){t=C.b.gE(e)
break A}if("second"===u){t=B.qi(e,1)
break A}if("third"===u){t=B.qi(e,2)
break A}if("fourth"===u){t=B.qi(e,3)
break A}if("middle"===u){t=e[e.length/2|0]
break A}if("previous"===u||"other"===u||"one before"===u||"one before that"===u){t=e.length
t=t<2?f:e[t-2]
break A}if("cheapest"===u||"smallest"===u){t=C.b.gE(t)
break A}if("most expensive"===u||"biggest"===u){t=C.b.gG(t)
break A}t=C.b.gG(e)
break A}if(t!=null){s=v[0]
r=s
r.toString
if(!C.c.bI(r," two")){s=s
s.toString
s=C.c.bI(s," 2")}else s=!0
if(!(s&&e.length>1))q=B.c([t],x.R)
else{t=B.z(e).c
q=u==="first"?B.b9(e,0,B.d4(2,"count",x.S),t).dz(0):B.b9(e,e.length-2,f,t).dz(0)}return new B.d(q,C.c.W(C.c.da(d,v.index,w.gbk()," ref")))}}v=$.axk()
p=B.b(v.b.test(d)?"(?:^| )(?:the |that )?(\\$?)(\\d+)(?: (?:one|entry))?(?= |$)":"(?:^| )the (\\$?)(\\d+)(?: (?:one|entry))(?= |$)",!0,!1).q(d)
if(p!=null){v=p.b
t=v[2]
t.toString
o=B.aB(new B.n(e,new A.bEj(B.ar(t,f)),B.z(e).i("n<1>")))
if(o!=null)return new B.d(B.c([o],x.R),C.c.W(C.c.da(d,v.index,p.gbk()," ref")))}v=B.b("(?:^| )the transfer(?= |$)",!0,!1)
if(v.b.test(d)){o=B.aB(new B.n(e,new A.bEk(),B.z(e).i("n<1>")))
if(o!=null)return new B.d(B.c([o],x.R),C.c.F(d,"the transfer","ref"))}n=B.c([],x.A)
for(v=B.z(e).i("d_<1>"),e=new B.d_(e,v),e=new B.b0(e,e.gt(0),v.i("b0<aK.E>")),t=this.a.a.a,s=B.z(t).i("n<1>"),v=v.i("aK.E"),m=d;e.k();){r=e.d
if(r==null)r=v.a(r)
l=A.Ly(r)
k=B.x(l,B.F(l).c)
C.b.ck(k,new A.bEl())
j=B.a3(new B.n(t,new A.bEm(r),s))
if(j!=null)k.push(j.b.toLowerCase())
for(l=k.length,i=0;i<k.length;k.length===l||(0,B.o)(k),++i){h=k[i]
w=B.b("(?<![^ ])(?:the |my |that |at |from )*"+B.f_(h)+"(?:s|'s)?(?: (?:one|entry|expense|thing))?(?![^ ])",!0,!1).q(m)
if(w==null)continue
l=w.b
g=l[0]
g.toString
n.push(new B.aN(C.c.by(d,g),h.length,r))
r=l.index
l=l[0].length
g=C.c.bha(" ref ",3)
o=B.fz(r,r+l,m.length,f,f)
m=m.substring(0,r)+g+m.substring(o)
break}}if(n.length===0)return f
C.b.ck(n,new A.bEn())
e=B.c([],x.R)
for(v=n.length,i=0;i<n.length;n.length===v||(0,B.o)(n),++i)e.push(n[i].c)
v=B.b("\\s+",!0,!1)
return new B.d(e,C.c.W(B.B(m,v," ")))},
p5(d){var w,v,u,t
for(w=J.aX(d),v=w.gI(d);v.k();){u=v.gu()
t=u.aT()
t.db=null
u.db=t}for(v=J.Z(this.b),u=this.c;v.k();){t=v.gu()
t.dx=w.j(d,t)?new A.q9(u).gc_():null}},
iU(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=this,b6=null,b7=" ",b8=b5.c
if(C.b.A(b8,new A.bEz()))return b6
w=new A.q9(b8).gc_()
v=B.b("(?<![^ ])[.,](?![^ ])",!0,!1)
w=B.B(w,v,b7)
v=B.b("\\s+",!0,!1)
u=C.c.F(C.c.F(C.c.W(B.B(w,v,b7)),B.b("^(?:(?:and|but|so|then|also|um|uh|please|okay|ok|yeah|yes|can you|could you|ah) )+",!0,!1),""),B.b("^(?:the )?(?:shop|store|place|amount|price|total|sum|date|day|category)(?: (?:was|is|should be|should have been)|(?= \\$?\\d))",!0,!1),"it was")
if(u.length===0)return b6
w=b5.gvL()
v=B.z(w).i("n<1>")
t=B.aB(new B.n(w,new A.bEA(),v))
if(t==null)t=B.aB(w)
s=B.b("^(?:undo(?: (?:that|it|this))?|bring (?:it|that|them) back|(?:no )?don't|don't delete (?:it|that)|keep (?:it|that|them)|(?:put|add) (?:it|that) back(?: in)?|as (?:it was )?before|leave it(?: as it was)?|the way it was|go back|(?:it|that) (?:wasn't|isn't|was not|is not)|(?:i )?changed my mind)$",!0,!1)
if(s.b.test(u)){b8=J.bJ(b5.b,new A.bEB())
r=B.x(b8,b8.$ti.i("w.E"))
b8=r.length
if(b8===0)return C.c.ab(u,"undo")&&t!=null?b5.ur(B.c([t],x.R)):b6
for(q=0;q<r.length;r.length===b8||(0,B.o)(r),++q){p=r[q]
w=p.db
w.toString
b5.aac(p,w)}return new A.kt(B.ee(r,B.z(r).c),C.j)}if(t==null)return b6
if(t.Q||t.y!=null){o=B.b("^(?:(?:call|name) (?:it|that) |(?:it's|it is|that's) (?:called )?|(?:called|named) |it should be (?:called )?|rename (?:it|that) (?:to )?|let's (?:say|call it) |maybe )?((?:[a-z][^ ]+)(?: (?:and |& )?[a-z][^ ]+)?)$",!0,!1).q(u)
n=o==null?b6:o.b[1]
if(n==null)n=""
s=n.length
m=!1
if(s!==0)if(t.Q||b5.d==="!!"||o.b[0].length>s)if(!$.j_().j(0,n)){s=$.axk()
s=!s.b.test(u)&&b5.DD(n).length!==0}else s=m
else s=m
else s=m
if(s){l=n.split(b7).length
b5.p5(B.c([t],x.R))
w=B.z(b8).i("n<1>")
k=B.x(new B.n(b8,new A.bEM(),w),w.i("w.E"))
b8=B.b9(k,k.length-l,b6,B.z(k).c)
j=new A.by(D.dO,new B.au(b8,new A.bEN(),b8.$ti.i("au<aK.E,i>")).aa(0,b7),n,0,b6,!1,!1,0,b6,!1,b6,!1)
if(t.at){t.y=A.cXu(j)
t.Q=!1}else b5.a.Z_(t,j)
return new A.kt(B.aG([t],x.a),C.j)}}i=b5.YC(u,t)
if(i!=null)return i
if(t.x!=null&&t.w!=null){s=B.b("^(?:it was |that was )?(?:the )?(?:other way (?:a)?round|reverse(?:d)?|opposite|backwards|vice versa|swapped)$",!0,!1)
s=s.b.test(u)}else s=!1
if(s){b5.p5(B.c([t],x.R))
h=t.w
t.w=t.x
t.x=h
return new A.kt(B.aG([t],x.a),C.j)}s=$.dBk()
g=s.q(u)
f=b5.rJ(u)
e=B.aB(new B.n(w,new A.bEO(),v))
m=!1
if(e!=null){d=f==null
if(!d||g!=null)if(!C.b.A(b8,new A.bEP())){m=B.b("^(?:ref ?)+(?:was |were )?(?:too|also|as well|the same)$",!0,!1)
d=d?b6:f.b
if(d==null)d=C.c.F(u,s,"ref")
m=m.b.test(d)}}if(m){m=f==null?b6:f.a
if(m==null)m=w
d=B.z(m).i("n<1>")
a0=B.x(new B.n(m,new A.bEQ(e),d),d.i("w.E"))
m=e.db
m.toString
if(a0.length===0)return b6
d=e.d.l(0,m.d)
a1=!d
a2=e.ax==m.ax
a3=!a2
j=e.b!=m.b||e.y!=m.y
a4=e.e!==m.e
if(!d||!a2||j||a4){b5.p5(a0)
for(b8=a0.length,q=0;q<b8;++q){p=a0[q]
if(a1)p.d=e.d
if(a3)p.ax=e.ax
if(j){p.b=e.b
p.y=e.y}if(a4)p.e=e.e}return new A.kt(B.ee(a0,B.z(a0).c),C.j)}}a5=B.b("(?: |^)(?:except|but|apart from|besides|other than)(?: for)? (.+)$",!0,!1).q(u)
a6=B.b("^(?:only|just) (?:keep |book |the |save )|^keep only |^keep (?!it)",!0,!1).q(u)
m=f==null
d=!m
if(d&&a5!=null&&g!=null){b8=a5.b
m=b8[1]
m.toString
m=b5.rJ(m)
a7=m==null?b6:m.a
if(a7==null)a7=C.j
if(a7.length===0)return b6
a0=B.x(new B.n(w,new A.bER(a7),v),v.i("w.E"))
w=$.axk()
if(w.b.test(u))return b5.ur(a0)
return b5.a7N(a0,C.c.W(C.c.F(C.c.O(u,0,b8.index),s,b7)),!0,!0)}a2=!1
if(d)if(a6!=null){a2=B.b("\\d",!0,!1)
a2=!a2.b.test(u)}if(a2){b8=B.x(new B.n(w,new A.bES(f),v),v.i("w.E"))
return b5.ur(b8)}v=$.axk()
if(v.b.test(u)){a2=B.b("\\d",!0,!1)
a8=m?b6:f.b
if(a8==null)a8=u
a2=!a2.b.test(a8)}else a2=!1
if(a2){if(g==null){b8=B.b("\\bstart over\\b",!0,!1)
b8=b8.b.test(u)}else b8=!0
if(b8)return b5.ur(w)
if(d)return b5.ur(f.a)
return b5.DD(C.c.F(u,v,b7)).length===0?b5.ur(B.c([t],x.R)):b6}v=B.b("^(?:start (?:over|again|from scratch)|delete everything|clear (?:it|all|everything))$",!0,!1)
if(v.b.test(u))return b5.ur(w)
if(g!=null&&m)return b5.a7N(w,C.c.W(C.c.F(u,s,b7)),!0,!0)
if(d){a0=f.a
a9=f.b
w=b5.b
v=J.aX(w)
b0=B.aB(v.aV(w,new A.bET()))
s=b5.d
if(s==="!!"&&a9==="ref"&&b0!=null){b8=b0.db
b8.toString
b5.aac(b0,b8)
b8=B.aG([b0],x.a)
b8.C(0,b5.ur(a0).a)
return new A.kt(b8,C.j)}b1=C.c.ab(a9,"ref")||C.c.j(a9," ref")
m=B.b("\\bref (?:(?:actually|really|also|only|should|too) )*(?:was|were|is|are|be|came|cost|costs|goes|belongs|wasn't|isn't|has|had|needs)\\b|^(?:change|make|move|put|set|update|switch|correct|edit|mark) ",!0,!1)
m=!m.b.test(a9)
b2=!0
if(m)if(s.length===0){if(!b5.e){s=B.b("^(?:the |)(?:first|second|third|last)",!0,!1)
s=s.b.test(u)}else s=b2
b2=s}b3=new B.n(b8,new A.bEC(),B.z(b8).i("n<1>")).gt(0)
if(b1)b8=b3>0&&!b2
else b8=!0
if(b8)return b6
b8=B.b("\\b(?:another|again|also got)\\b",!0,!1)
if(b8.b.test(u)&&b3>0)return b6
b8=B.b("\\bref\\b",!0,!1)
b8=B.B(a9,b8,b7)
s=B.b("\\s+",!0,!1)
b8=C.c.W(B.B(b8,s,b7))
b4=b5.aE5(a0,b8,!m||b2,!0)
if(b4!=null)return b4
if(b3===0)b8=b5.DD(B.B(a9,"ref",b7)).length===0&&v.gt(w)>1
else b8=!1
if(b8){for(b8=v.gI(w);b8.k();)b8.gu().dy=!1
C.b.gG(a0).dy=!0
return new A.kt(B.H(x.a),C.j)}return b6}return b5.aE4(B.c([t],x.R),u,!1)},
aac(d,e){d.a=e.a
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
ur(d){var w,v,u
this.p5(d)
for(w=d.length,v=0;v<w;++v){u=d[v]
u.dy=u.e=!1}return new A.kt(B.ee(d,B.z(d).c),C.j)},
DD(d){var w,v,u,t,s,r=B.c([],x.U)
for(w=d.split(" "),v=w.length,u=0;u<v;++u){t=w[u]
s=B.b("^[a-z\xe0-\xff]",!0,!1)
if(s.b.test(t))r.push(A.oM(t,t))}r=A.uP(r)
w=B.z(r).i("n<1>")
r=B.x(new B.n(r,new A.bEh(),w),w.i("w.E"))
return r},
TZ(e3,e4,e5,e6,e7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0=this,e1=null,e2=" "
if(e3.length===0)return e1
w=B.b("(?<![^ ])(?:that|it|this|they|those|these|them)(?:'s|'re)?(?![^ ])",!0,!1)
v=!e7
u=!0
if(v)if(!e6){t=B.b("^(?:(?:that|it|this|they|those|these)(?:'s|'re| was| is| were| are| should| came| cost| actually| only| goes| belongs| counts| wasn't| isn't| has| had| did)|(?:change|correct|make|put|move|set|mark|update|switch|book|log|pay) (?:that|it|this|them|those)|should be|was|were|is)(?= |$)",!0,!1)
t=t.b.test(e4)
u=t}t=e0.c
s=B.z(t).i("n<1>")
r=s.i("w.E")
q=B.x(new B.n(t,new A.bDW(),s),r)
p=B.aB(new B.n(t,new A.bDX(),s))
o=B.x(new B.n(t,new A.bDY(),s),r)
if(o.length>1){r=B.b("\\bnot (?:\\w+ )?@.*@",!0,!1)
r=r.b.test(e4)}else r=!1
if(r)n=o[1].z
else{r=B.a3(o)
n=r==null?e1:r.z}m=C.b.gG(e3).z!=null&&!C.b.A(t,new A.bE7())?A.egf(e4,e0.a.gr3()):e1
l=B.aB(new B.n(t,new A.bE8(),s))
k=B.a3(new B.n(t,new A.bE9(),s))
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
r=r&&!C.b.A(e3,new A.bEa())}else r=!1
if(r){r=g.b
f=r[1]
if(f==null)f=r[2]
r=D.dK1.h(0,f)
if(r==null)r=B.aY(f==null?"":f,e1)
if(r==null){r=B.a3(q)
r=r==null?e1:r.e
e=r}else e=r
if(e==null)e=2
if(e>=2&&e<30){e0.p5(e3)
for(v=e3.length,d=0;d<v;++d){a0=e3[d]
t=a0.a
s=Math.abs(C.h.a8(Math.abs(t)/e))
a0.a=t<0?-s:s}return new A.kt(B.ee(e3,B.z(e3).c),C.j)}}r=B.b("^(?:(?:and|the|it was|that was|make it|make that|add) )*(?:twice|two of (?:those|them)|same (?:thing )?again|(?:it |that |this )?again|once more|another one|one more)$",!0,!1)
if(r.b.test(e4)&&q.length===0&&e4.split(e2).length<6&&e0.DD(i).length===0){a1=C.b.gG(e3).aT()
a1.db=null
if(p!=null)a1.oP(p.w,e0.a.d)
return new A.kt(B.H(x.a),B.c([a1],x.R))}a2=e0.DD(i)
r=q.length===0
a3=!r
a4=0
a5=0
if(a3){e=C.b.gG(q)
j=q.length
if(j===2){j=B.b("^[^\\d$]*\\$?\\d+ (?:and )?(?:not|instead of) ",!0,!1)
if(j.b.test(e4))e=C.b.gE(q)
else{j=B.b("\\bnot (?:for )?\\$?\\d+|from \\$?\\d+ to|\\d+ to \\$?\\d+",!0,!1)
if(!j.b.test(e4)){if(e6&&e3.length===2&&a2.length===0){e0.p5(e3)
for(v=e0.a,a6=0;a6<2;++a6){t=e3[a6]
s=Math.abs(v.fe(q[a6],e0.mm(t)))
t.a=t.a<0?-s:s}return new A.kt(B.ee(e3,B.z(e3).c),C.j)}return e1}}}else if(j>2)return e1
a7=e0.a.fe(e,e0.mm(h))
j=!1
if(q.length===1)if(a2.length===0)if(a7===Math.abs(h.a)){j=B.b("\\b(?:said|not|wrote|have|isn't|wasn't)\\b",!0,!1)
j=j.b.test(e4)}if(j)return new A.kt(B.H(x.a),C.j)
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
if(a9)if(a2.length===1)if(C.b.gT(a2).c.length>3)if(e4===C.b.gT(a2).c)if(q.length===0)if(A.da(a2).length===0)if(e0.a.a.gj1().nv(e4)==null){b1=B.b("^(?:perfect|cool|fine|okay|stop|done|exactly|really|never|please|thanks|cancel|leave|listen|enough|finished|everything|nothing|great|good|sure|later|continue|help|hello|honey)$",!0,!1)
if(!b1.b.test(e4))b0=!(h.x!=null&&h.w!=null)&&!h.at}if(b0){e0.p5(B.c([h],x.R))
h.c=A.ld(C.b.gT(a2).b)
h.as=h.y=h.b=null
return new A.kt(B.aG([h],x.a),C.j)}b2=e1
b3=e1
if(a2.length!==0){b0=x.U
b1=B.c([],b0)
for(b4=t.length,d=0;d<t.length;t.length===b4||(0,B.o)(t),++d){b5=t[d]
if(b5.a===D.ak)b1.push(b5)}b6=A.da(b1)
b1=e0.a.a
b4=b1.gj1()
b7=B.z(a2).i("au<1,i>")
b8=b4.nv(new B.au(a2,new A.bEb(),b7).aa(0,e2))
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
if(b5.a===D.ak){b0=$.cSI()
b0=!b0.b.test(b5.c)}else b0=!1
if(b0)v.push(b5)}c3=b1.pc(v)
c4=c3.a
c5=c3.b
c6=c3.c
if(b8!=null&&!C.b.A(b6,new A.bEc()))b2=b8
else if(b6.length!==0||b4.GT(i)!=null){if(c6!=null)h.as=c6
b3=c5
b2=c4}else if(c0&&q.length===0&&u&&a2.length<4){e0.p5(e3)
for(v=e3.length,d=0;d<e3.length;e3.length===v||(0,B.o)(e3),++d)e3[d].as=new B.au(a2,new A.bEd(),b7).aa(0,e2)
return new A.kt(B.ee(e3,B.z(e3).c),C.j)}else{v=B.b("\\b(?:for|at|from|with) [a-z]",!0,!1)
if(v.b.test(i)&&u&&r)if(h.c.length!==0){if(p==null&&n==null&&l==null)return e1}else b3=c5
else if(p==null&&n==null&&l==null&&r&&k==null)return e1}}c7=e1
if(h.z!=null&&l==null&&r){c8=B.b("(?<![^ ])(?:(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))(?![^ ])",!0,!1).q(e4)
if(!(c8==null)){v=c8.b[1]
v.toString
v=A.zR(v)
c7=v}}v=B.b("\\b(?:income|money in|i got that|i received that|a refund|refunded)\\b",!0,!1)
c9=v.b.test(e4)&&u
v=B.b("\\b(?:an? expense|money out|i spent that)\\b",!0,!1)
d0=v.b.test(e4)&&u
v=B.b("\\bround(?:ed)?(?: (?:it|that))?(?: up)?$",!0,!1)
d1=v.b.test(e4)
if(!(!r||p!=null||n!=null||l!=null||k!=null||b2!=null||b3!=null||c9||d0||d1||c7!=null||!s))return e1
if(a2.length!==0&&b2==null&&b3==null&&!u&&j.length===0&&k==null)return e1
e0.p5(e3)
for(v=e3.length,t=k==null,j=!t,a9=n!=null,b0=l!=null,b1=p!=null,b4=c7!=null,s=!s,b7=Math.abs(a4),b9=a5!==0,c2=-b7,d2=e0.a,d3=d2.d,d4=b3!=null,d5=b2==null,d6=!d5,d=0;d<e3.length;e3.length===v||(0,B.o)(e3),++d){a0=e3[d]
if(a3)if(b9){d7=a0.a
a7=Math.abs(d7)+a5
if(a7<=0)a0.e=!1
else{d8=Math.abs(a7)
a0.a=d7<0?-d8:d8}d7=B.b("\\btip\\b",!0,!1)
if(d7.b.test(e4))a0.go=a5}else a0.a=a0.a<0?c2:b7
if(s&&a0.z!=null){d9=a0.z
a0.z=new B.f4(d9.a,d9.b,d9.c,m,d9.e)}if(b4&&a0.z!=null){d7=a0.z
d7.toString
d7=d7.Qh(B.ak(2024,1,c7,0,0,0,0),d2.gr3())
a0.z=d7
a0.d=d7.c}if(d1&&r){d7=Math.abs(C.h.f_(Math.abs(a0.a)/100)*100)
a0.a=a0.a<0?-d7:d7}if(a0.at)continue
if(b1){d7=p.w
d7=d7===0?d3:B.ak(B.K(d3),B.V(d3),B.ab(d3)-d7,12,0,0,0)
a0.d=d7
d8=a0.z
if(d8!=null)a0.z=d8.Qh(d7,d2.gr3())}if(b0)if(l.y){a0.z=null
a0.d=d3}else{d7=l.x
a0.z=d7
a0.d=d2.ZI(d7,0)}if(a9)if(a0.x!=null&&a0.w!=null){d7=B.b("\\b(?:from|out of) @",!0,!1)
if(d7.b.test(e4)||n.a===a0.x){d7=n.a
if(d7===a0.x)a0.x=a0.w
a0.w=d7}else{d7=n.a
if(d7===a0.w)a0.w=a0.x
a0.x=d7}}else a0.ax=n.a
if(j)d2.Z_(a0,k)
if(!(a0.x!=null&&a0.w!=null)){if(d6){a0.b=b2.a
a0.y=null
a0.f=a0.Q=!1
a0.as=null}if(d4&&b3.length!==0)a0.c=b3
if(d4&&d5&&a0.y==null&&t&&A.da(a2).length!==0)a0.b=null}if(c9)a0.a=Math.abs(a0.a)
if(d0)a0.a=-Math.abs(a0.a)}return new A.kt(B.ee(e3,B.z(e3).c),C.j)},
a7N(d,e,f,g){return this.TZ(d,e,f,g,!1)},
aE5(d,e,f,g){return this.TZ(d,e,f,!1,g)},
aE4(d,e,f){return this.TZ(d,e,f,!1,!1)},
mm(d){var w,v,u,t=B.c([],x.U),s=d.z
if((s==null?null:s.a)!==C.bn)for(s=d.c.toLowerCase().split(" "),w=s.length,v=0;v<w;++v){u=s[v]
if(u.length!==0)t.push(A.oM(u,u))}return t},
YC(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null
if(B.b("^(?:(?:of (?:that|which|it)|including|that includes|which includes|it included|from that) (?:about )?\\$?\\d+|\\$?\\d+ (?:of (?:that|which|it|those)|from that)) ?(?:(?:was|were|is|went|goes|for|on|to|a|the) )*(.+)$",!0,!1).q(d)==null){w=B.b("^of (?:that|which|it) (?:[a-z][^ ]* ){1,3}\\$?\\d+$",!0,!1)
w=!w.b.test(d)}else w=!1
if(!w)w=e.x!=null&&e.w!=null
else w=!0
if(w)return j
w=this.c
v=B.z(w).i("n<1>")
u=B.a3(new B.n(w,new A.bEv(),v))
if(u==null||new B.n(w,new A.bEw(),v).gt(0)>1)return j
v=B.c([],x.U)
for(t=w.length,s=0;s<w.length;w.length===t||(0,B.o)(w),++s){r=w[s]
if(r.a===D.ak)v.push(r)}w=this.a
q=w.fe(u,v)
if(q<=0||q>=Math.abs(e.a))return j
t=B.b("\\btips?\\b",!0,!1)
if(t.b.test(d)){e.go=q
return new A.kt(B.aG([e],x.a),C.j)}p=w.a.pc(v)
o=p.a
n=p.b
t=o==null
if(t&&n.length===0)return j
m=x.R
this.p5(B.c([e],m))
e.bq(Math.abs(e.a)-q)
l=e.a<0?-q:q
t=t?j:o.a
k=new E.aM(l,t,n,e.d,w.UV(v),j,j,j,!1,!1,e.ax)
k.as=p.c
return new A.kt(B.aG([e],x.a),B.c([k],m))}}
A.Gj.prototype={
gj1(){var w=this.ch
return w===$?this.ch=new A.aGp(this.a):w},
aU(d,e,f){return A.zC(this,d,e,f==null?new B.a_(Date.now(),0,!1):f).iU()},
Fq(d,e){return this.aU(d,e,null)},
BL(d,e){var w,v,u
if(d.length===0)return!1
w=B.c([],x.R)
for(v=d.length,u=0;u<d.length;d.length===v||(0,B.o)(d),++u)w.push(d[u].aT())
w=this.Fq(w,e).c
return w.gaE(w)},
eU(d){var w=A.cT(d).a
if(C.b.A(w,new A.aHE())||new B.n(w,new A.aHF(),B.z(w).i("n<1>")).gt(0)>=9)return!1
return A.da(w).length!==0||this.jS(d).a!=null},
cW(d){return this.jS(d).a},
jS(d){var w=this.pc(A.cT(d).a),v=w.a,u=w.b,t=v==null?null:v.a
return new B.d(t,u.length===0?null:u.toLowerCase())},
vd(d,e){var w=this.gj1().nv(d)
w=w==null?null:w.a
return w==null?this.jS(d+" "+e).a:w},
qT(d){var w,v=A.cT(d)
this.H1(v)
w=v.a
w=B.a3(new B.n(w,new A.aHL(),B.z(w).i("n<1>")))
return w==null?null:w.z.a},
gXz(){var w,v=this,u=v.CW
if(u===$){w=new A.aHy(v).$0()
v.CW!==$&&B.aC()
v.CW=w
u=w}return u},
ga1P(){var w,v,u=this.b
if(u.length===0)u=null
else{w=B.z(u).i("n<1>")
v=B.a3(new B.n(u,new A.aHG(),w))
w=v==null?B.a3(new B.n(u,new A.aHH(),w)):v
u=w==null?C.b.gE(u):w}return u},
gb8l(){var w=B.a3(J.bJ(this.gXz(),new A.aHA()))
return w==null?null:w.b},
gSj(){var w=B.a3(J.bJ(this.gXz(),new A.aHM()))
w=w==null?null:w.b
if(w==null){w=this.b
w=B.a3(new B.n(w,new A.aHN(),B.z(w).i("n<1>")))}return w},
H1(d){var w,v,u,t,s,r,q=this.b
if(q.length===0)return
for(w=J.Z(this.gXz());w.k();){v={}
u=w.gu()
v.a=v.b=null
t=v.b=u.a
v.a=u.b
s=B.f_(t)
u=B.b("^(?:cash|paypal|pay pal|savings account|checking|checking account|current account|credit card)$",!0,!1)
r=u.b.test(t)||C.b.A(q,new A.aHJ(v))?B.b("(?<![^ ])(?:"+("(?:my |the |our |a )?"+s)+")(?![^ ])",!0,!1):B.b("(?<=(?:^| )(?:with|by|in|from|to|into|onto|on|via|using|through|out of|off|of|and|between|paid|was|is|it|not|both|all|them|actually|rather|then|,|\\.|!|@|^) (?:my |the |our |a )?)"+s+"(?= |$)",!0,!1)
d.bS(r,new A.aHK(v,d))}},
pc(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=B.z(d),h=new B.ei(new B.n(d,new A.aHB(),i.i("n<1>")),new A.aHC(),i.i("ei<1,i>")).aa(0," "),g=A.Gd(A.da(d),d),f=A.uP(d),e=A.e_0(f)
i=this.gj1()
w=i.GT(h)
if(w!=null)return new B.aN(w,g==null?e:A.cUm(g,w),j)
for(v=f.length,u=this.a,t=B.z(u).i("n<1>"),s=g==null,r=!s,q=0;q<f.length;f.length===v||(0,B.o)(f),++q){p=f[q]
o=B.a3(new B.n(u,new A.aHD(p),t))
if(o!=null)n=!r||g.c===p.c
else n=!1
if(n)return new B.aN(o,!r||f.length===1?"":A.cUm(g,o),j)}for(v=u.length,t=" "+h+" ",q=0;q<u.length;u.length===v||(0,B.o)(u),++q){o=u[q]
m=o.b.toLowerCase()
n=!1
if(!o.f)if(B.en(m," ",0))n=B.en(t," "+m+" ",0)
if(n){if(r){i=g.c
i=B.en(m,i,0)}else i=!0
l=i?"":g.d
i=B.B(l,"_"," ")
return new B.aN(o,i.length===0?i:i[0].toUpperCase()+C.c.a7(i,1),j)}}if(s)return new B.aN(j,e,j)
k=i.a0K(g)
o=k.a
return new B.aN(o,A.cUm(g,o),k.b)}}
A.c6P.prototype={
dt(d,e){var w,v,u=this,t=$.dbF.h(0,d)
if(t==null){t=B.b(d,!1,!1)
$.dbF.m(0,d,t)}w=t.q(u.b)
if(w==null)return!1
e.$1(w)
t=C.c.da(u.b,w.b.index,w.gbk()," , ")
v=B.b("\\s+",!1,!1)
u.b=B.B(t,v," ");++u.ch
return!0},
aI8(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0="^\\W*(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) paid (?:for )?(?:the |a )?",a1="\\b(?:my |the )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:other )?(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them)) and (?:i|me)\\b",a2=y.c,a3="[.,]+$"
e.dt("\\b(?:(?:which |it )?(?:was |were |is |are )?(?:normally|originally|usually|regularly)(?: (?:costs?|was|were|priced at))?|reduced from|marked down from|down from|instead of|list price|full price)(?: (?:the )?(?:normal|usual|original|regular))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c6R(e))
if(e.c==null)e.dt("([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:normally|originally|usually|full price|before)\\b",new A.c6S(e))
e.dt("\\b(?:it was )?buy (?:one|two|three|\\d) get (?:one|two|\\d) free(?: on)?",new A.c6T(e))
w=B.b("^[^\\d]*\\d.*(?:sale|make it|(?:got|bought) (?:it|them) for)",!1,!1)
v=e.b
if(w.b.test(v))e.dt("\\b(?:(?:it|is|was|but|now|and|got|i) )*(?:on sale (?:for|at)|(?:told|asked) (?:him|her|them) to make it|(?:got|bought) (?:it|them) for) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c73(e))
e.dt("\\b(?:(?:with|got|get|at|and|for|on|had|minus|less|a|an|the|i|another|extra) )*(\\d{1,2}) ?(?:percent|%) (?:(?!(?:tip|tax|each|of)\\b)[a-z]+ ){0,2}?(?:off|discount|code|card|coupon|voucher|reduction|cheaper|less|reduced)(?: (?:with|for|on|of|from)(?: (?:it|that|the code|the app|the sale))?)?",new A.c7e(e))
e.dt("\\b(?:(?:with|got|and|at|a|it was|was) )*(?:minus|less|discounted|reduced|discount(?: of)?|cut|knocked down)(?: by)? (\\d{1,2}) ?(?:percent|%)",new A.c7p(e))
e.dt("\\b(?:(?:for|at|was|were|got|it) )*half (?:price|off)(?: (?:on|for))?",new A.c7A(e))
e.dt("\\b(?:(?:plus|with|and|a|gave|added|left|i) )*(\\d{1,2}) ?(?:percent|%) tip",new A.c7J(e))
e.dt("\\b(?:(?:with|at|for|got|and|a|one) )*((?:half|third|quarter|fifth)) off(?: (?:on|of))?",new A.c7K(e))
e.dt("\\b(?:i )?(?:paid )?two thirds(?: of(?: (?:it|that))?)?",new A.c7L(e))
w=B.b("\\d.*\\d",!1,!1)
v=e.b
if(w.b.test(v))e.dt("\\b(?:(?:and|plus|with|then|i|another|extra|a|added|gave|left|paid) )*(?:tipped(?: (?:him|her|them))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))|([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:for |of |in )?(?:the )?(?:tip|delivery(?: fee)?|shipping|postage|service(?: (?:charge|fee))?|booking fee|fees))",new A.c7M(e))
e.dt("\\b(?:and |but |so )?i only had (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: so)?",new A.c6U())
if(!e.dt("\\b(?:(?:with|used|using|had|have|got|and|minus|less|a|an|my|the|i|we|there was) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:in |of |worth of |(?:student|member|staff|family|loyalty) )?(?:gift card|voucher|coupon|discount|rebate|(?:store )?credit|promo code|credit note)(?!(?: (?:for|of|worth|saved me|took off|took|covered|paid|was))+ \\D?\\d)(?: (?:on|for|off|from|at)(?= ))?",new A.c6V(e)))if(!e.dt("\\b(?:(?:with|used|using|had|have|got|and|minus|less|a|an|my|the|i|we|there was) )*(?:gift card|voucher|coupon|discount|rebate|(?:store )?credit|promo code|credit note)(?: (?:for|of|over|worth|saved me|took off|took|covered|paid|was))* ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: off)?(?: (?:on|for|off|from)(?= ))?",new A.c6W(e)))e.dt("\\b(?:(?:with|got|and|minus|less|a|i|we|they|knocked|took) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:off|cheaper|knocked off|taken off|cash ?back)(?: (?:it|that|the price|with [a-z ]+))?",new A.c6X(e))
e.dt("\\b(?:and |my |the )*change from (?:a |the )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) was ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c6Y(e))
e.dt("\\b(?:(?:and|i|got|with|had|received|they|gave|me|the|was) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:back|change|in change|as change)(?: from (?:them|the cashier))?(?= |,)",new A.c6Z(e))
if(e.f==null)e.dt("\\b(?:(?:and|i|with|the|my) )*(?:got back|change(?: was| of)?) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c7_(e))
if(e.f!=null)if(!(e.dt("\\bfrom (?:the |a |my )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:note|bill))?(?: (?:that )?i gave(?: them)?)?(?: (?:at|for|in))?",new A.c70(e))||e.dt("\\b(?:(?:and|i|we) )*(?:gave|paid with|handed(?: over)?|paid|put down)(?: (?:them|him|her|the cashier|the driver))?(?: with)?(?: a)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:note|bill))?(?: (?:for|at|on))?",new A.c71(e))))return d
w=B.b("^[^\\d]*\\d.*(?:returned|(?:sent|brought|took) back)",!1,!1)
v=e.b
if(w.b.test(v))e.dt("\\b(?:(?:and|but|then|i|we) )*(?:returned|(?:sent|brought|took) back) (?:the |a |an |one |my |some )*[a-z]+(?: [a-z]+)? (?:for|worth|at) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c72(e))
w=B.b("^[^\\d]*\\d",!1,!1)
v=e.b
if(w.b.test(v))e.dt("\\b(?:(?:and|but|then|i|we) )*(?:returned|sent|brought|took|gave) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: worth)? of (?:it|that)(?: back)?",new A.c74(e))
e.dt("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?|ying)|is paying|cover(?:ed|s)|chipped in|takes|took|reimburse[sd]|gave|gives?|(?:is |are )?giving)(?: me)?(?: back)? (?:a |one )?((?:half|third|quarter|fifth))(?: (?:of (?:it|that)|back))*(?= |,)",new A.c75(e))
e.dt("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?|ying)|cover(?:ed|s)?|reimburses?|reimbursed) (\\d{1,2}) ?(?:percent|%)(?: of (?:it|that))?",new A.c76(e))
e.dt("\\b(?:and |but )?i(?: only)? (?:paid|pay|cover|covered) (\\d{1,2}) ?(?:percent|%)(?: of (?:it|that))?",new A.c77(e))
e.dt("\\b(?:and |but )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: of (?:it|that))? (?:was|is|were|are) for (?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?)[ ,]+(?:(?:and|but|who) )?(?:she |he |they )?(?:will )?(?:pa(?:id|ys?)|gave|gives?|owes?)(?: (?:me|it|that))*(?: back)?",new A.c78(e))
u=B.b("\\b(?:there were )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of them\\b",!1,!1).q(e.b)
if(u!=null){e.dt("\\b(?:and |but )?(?:they )?each(?: of them)? (?:gave|paid|sent|gives|pays|owes?|owe) me (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: back)?",new A.c79(e,u))
if(e.ax)e.dt("\\b(?:there were )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of them\\b",new A.c7a())}e.dt("\\b(?:and |but )?(?:my )?[a-z]+(?:'s|\u2019s) (?:half|share|part|third|portion) (?:is|was|came to|comes to) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c7b(e))
e.dt("\\b(?:and |but )?(?:my )?(?!(?:i|we|it|that|and)\\b)[a-z]+ and (?:my )?(?!(?:i|me|it)\\b)[a-z]+ (?:(?:both |each )(?:ow(?:e|ed)|gave|paid|pay|give|sent)(?: me)? (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:each|apiece|back))*|(?:ow(?:e|ed)|gave|paid|pay|give|sent) me (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:each|apiece))(?= |,)",new A.c7c(e))
w=B.b("^[^\\d]*\\d.*\\bsold\\b",!1,!1)
v=e.b
if(w.b.test(v))e.dt("\\b(?:and |but |then |i )*sold (?:one|a|the|my|two)(?: [a-z]+){0,3} for ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c7d(e))
for(t=0;t<3;++t)if(!e.dt("\\b(?:(?:and|but|with|then) )*(?:(my |our |the )?(?:other )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)|each)(?: of)? ?(?:my |other )?(?:(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them)) )?|(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) |(?<=, *)[a-z]+ and [a-z]+ (?:(?:each|both) )?)(?:(?:is|are|will|has|have|already|both|each|all|then) )*(?:pa(?:id|ys?|ying)|cover(?:ed|s|ing)?|g[ai]v(?:es?|ing)|sent|sends|chip(?:s|ped)? in|chipping in|ow(?:es?|ed)|puts? in|threw in|throws in|contribut(?:ed|es?)|venmoed|transferred|took(?: over)?|takes|got|had)(?: me)?(?: back)?(?: (?:for|her|his|their))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))((?: (?:back|each|apiece|of it|of that|himself|herself|themselves|towards it|for (?:it|that|his|hers|theirs|her|their part)|back to me|(?:in |by |on )?(?:cash|paypal|venmo)))*)(?= |,)",new A.c7f(e)))break
e.dt("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?)|cover(?:ed|s)?|g[ao]t|takes|took) the (?:rest|other half|remainder|difference)",new A.c7g())
e.dt("\\b(?:and |but )?(?:my )?(?!i\\b)[a-z]+ the rest(?= |,)",new A.c7h())
e.dt("\\b(?:and |but )?(?:the rest|the other half) (?:is|was|are|were)? ?(?:paid by|covered by|on|for|from)? ?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?)$",new A.c7i())
w=B.b(a0,!1,!1)
v=e.b
if(w.b.test(v))if(e.dt("\\b(?:and |but |so )?i (?:gave|paid|sent|owe) (?:her|him|them)(?: back)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: back)?",new A.c7j(e)))e.dt(a0,new A.c7k())
e.dt("\\b(?:i )?(?:only )?(?:paid|owe|covered) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) of (?:the |a |that )(?=[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c7l(e))
if(!e.dt("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?\\bmy (?:own )?(?:share|part|portion|bit|cut|half|third|quarter|fifth)(?: of (?:it|that|the (?:bill|total)))?(?: (?:is|was|came to|comes to|of|only|just|about))* ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c7m(e)))if(!e.dt("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:of (?:it|that|them) )?(?:(?:is|was|were|are) )?(?:mine|for me|my (?:share|part|half|portion|bit|cut))\\b",new A.c7n(e)))if(!e.dt("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?\\bi(?:'m| am)? (?:(?:only|just|then|actually) )*(?:ow(?:ed?|ing)|pay(?:ing)?|paid|cover(?:ed|ing)?|put in|chipped in|contributed|had to pay)(?: (?:only|just))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:of (?:it|that)|for (?:it|mine)|towards it|for my (?:part|share)))?(?= ,|,| of the| $)",new A.c7o(e)))e.dt("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:each|apiece|a head|per head|a person|per person|for each(?: of us)?)\\b",new A.c7q(e))
if(e.d==null){w=B.b("\\b(?:dutch|split|own)\\b",!1,!1)
v=e.b
w=w.b.test(v)}else w=!1
if(w)e.dt("\\bmy (?:own )?(?!share|part|half)[a-z]+ (?:was |is )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?= |,)",new A.c7r(e))
if(e.d==null)e.dt("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?(?:\\b(?:i(?:'m| am)? (?:(?:only|just) )*(?:pa(?:id|y|ying)|cover(?:ed|ing)?|ow(?:e|ed)|had) )?(?:my |a |one |the |only )*(?<!(?:every|each|per|the|1) )((?:half|third|quarter|fifth))(?! (?:an?|past|hour|price|time|day|one|month|week|pounds?|kilos?|liters?|dozen|bottle|groceries)\\b)(?: (?:of (?:it|that)|(?:is|was) mine|each|for me|is me|was me|of (?:the|that|a|this|our)(?= )))?(?= |,)|\\bwent halves(?: on)?)",new A.c7s(e))
e.dt(a1,new A.c7t(e))
e.dt("(?:^|,)[ ,]*(?:my )?(?!i\\b)[a-z]+,? (?:my )?[a-z]+,? and i(?= (?:split|shared?|halved|are s))",new A.c7u(e))
e.dt("\\b(?:split |shared )?(?:between|among) (?!(?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\b)((?:(?:me|us|my|[a-z]+),? (?:and )?){2,5})(?= ,|$)",new A.c7v(e))
e.dt("\\b(?:and |but )?(?:(?:just|only) my (?:share|part|half)|i (?:only |just )?paid for (?:me|myself)(?: only)?|(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:already )?(?:paid|pays|will pay|gave|sent)(?: me)?(?: back)? (?:hers|his|theirs|(?:his|her|their) (?:share|part|half)))(?= |,)",new A.c7w(e))
for(w=["\\b(?:for |by |between |among |with )?(?:the |all )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of us(?: (?:went|were there|shared(?: it)?|split(?: it)?|had|ate|got))?","\\b(?:split|divided?|shared?)?(?: it| that)?(?: (?:evenly|equally))? ?(?:between|among|by|across|into) (?:the )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?! and)(?: (?:ways|parts|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))))?\\b","\\b(?:split|divided?|shared?)?(?: it| that)? ?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))[ -]ways?\\b","\\b(?:and )?(?:we were|there were|we are) ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?: (?:people|persons|there))?(?: (?:at|for)(?= ))?"],v=w.length,s=0;s<v;++s)if(e.dt(w[s],new A.c7x(e)))break
e.dt("\\b(?:(?:and|we|i|i'm|we're|are|will|were|was|went|go|going|together|it|that) )*(?:split(?:ting)?|shar(?:ed?|ing)|halved?|halving|divided?|dutch|fifty fifty|50 50|50/50|in half|halves|went in(?= on)|going in|together(?= with))\\b(?: (?:it|that|the bill|the cost|this|on(?= )))?(?: (?:evenly|equally|fairly|in half|down the middle|fifty fifty|50 50|50/50))?",new A.c7y(e))
w=e.CW
if(w!=null&&e.z>2){e.x=e.x+w*(e.z-2)
e.z=0
e.as=!0}e.dt("(?:^|,|(?<=\\d ))[ ,]*((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:players|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))(?:,? (?:equal shares|equally|each the same)))(?= |,)",new A.c7z(e))
if(e.Q){e.dt("\\bfor ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?: (?:people|persons))?(?= (?:was|is|came|cost)|,| ,)",new A.c7B(e))
if(!e.dt("\\b(?:with|between) (?:my |the |our )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:other |of my )?(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))",new A.c7C(e)))if(!e.dt("\\b(?:with|between) (?:me,? )?(?:my )?(?!(?:paypal|card|cash|credit|debit|a|an|the)\\b)[a-z]+(?:,? (?:and )?(?:my |me\\b)?(?!(?:paypal|card|cash)\\b)[a-z]*)?(?= ,|,| $| the | a | an )",new A.c7D(e)))if(!e.dt(a1,new A.c7E(e)))if(!e.dt("(?:^|,)[ ,]*(?:my )?[a-z]+ and (?:i|me)\\b",new A.c7F(e)))e.dt("(?:^|,)[ ,]*(?:my )?[a-z]+,? (?:my )?[a-z]+,? and (?:i|me)\\b",new A.c7G(e))
if(e.z===0&&!e.as)e.z=2}if(e.ch===0)return d
w=!1
if(e.y<1)if(e.c==null)if(!e.as){w=$.dI4()
w=w.b.test(e.a)}if(w)return d
if(e.as||e.d!=null)e.dt("\\bfor (?:the )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)|both)(?: of us| people)?(?= |,)",new A.c7H())
w=B.b(a2,!1,!1).b7(0,e.b)
r=B.x(w,B.F(w).i("w.E"))
if(r.length<=1){w=B.b("\\d ?(?:percent|%)",!1,!1)
v=e.b
w=w.b.test(v)}else w=!0
if(w)return d
w=e.b
v=B.b(a2,!1,!1)
w=B.B(w,v," ")
v=$.dHY()
w=B.B(w,v," ")
v=B.b("[^a-z&\\x27\u2019 -]",!1,!1)
w=B.B(w,v," ")
v=B.b("\\s+",!1,!1)
q=C.c.W(B.B(w,v," "))
if(q.length===0||q.split(" ").length>5)return d
p=A.da(A.cT(q).a)
if(p.length===0||new B.n(p,new A.c7I(),B.z(p).i("n<1>")).gt(0)>1)return d
if(e.at){w=B.b("^\\W*(?:\\d+ |two |three |four )?[a-z ]+? (?:at |for )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)) (?:each|apiece)",!1,!1)
w=w.b.test(e.a.toLowerCase())&&r.length!==0}else w=!1
if(w)return d
if(r.length===0)o=C.n
else{w=B.c([],x.s)
for(v=[C.c.O(e.b,0,C.b.gT(r).b.index),C.c.a7(e.b,C.b.gT(r).gbk())],n=v.length,s=0;s<n;++s){m=B.a3(A.da(A.cT(v[s]).a))
m=m==null?d:B.a3(m.e.a)
if(m!=null)w.push(m)}o=w}if(o.length>1&&o[0]!==o[1])return d
w=new A.c7N(q)
l=!1
if(r.length!==0){v=B.b("[a-z]",!1,!1)
n=C.b.gT(r).b[0]
n.toString
if(v.b.test(n)){v=C.b.gT(r).b[0]
v.toString
v=C.h.S(A.bq(C.c.F(v,B.b(a3,!1,!1),"")),100)===0
l=v}}if(r.length===0)k=d
else if(l){v=C.b.gT(r).b[0]
v.toString
v=A.bq(C.c.F(v,B.b(a3,!1,!1),""))
k=v}else{v=C.b.gT(r).b[0]
v.toString
v=w.$1(A.bq(C.c.F(v,B.b(a3,!1,!1),"")))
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
return f+" "+C.h.ao(h,2)}}
A.Oy.prototype={
aZy(d,e,f,g){var w,v,u,t,s,r=null,q=B.aB(e),p=!0
if(q!=null)if(q.e)p=q.x!=null&&q.w!=null||q.z!=null
if(p)return r
w=$.diq().q(f)
p=!0
if(w!=null)if(A.d5X(q.c)){p=w.b[2]
p.toString
p=A.d5X(p)}if(p)return r
p=w.b
v=p[1]
v.toString
u=d.aU(e,v,g)
v=u.a
t=B.aB(v)
if((t==null?r:t.z)==null)return r
p=p[2]
p.toString
s=this.Lj(d,v,p,g)
p=B.bw(u.c,x.a)
p.C(0,s.c)
return new B.I(s.a,s.b,p)},
b4q(d,e,f){var w,v,u,t,s,r,q=this
if(q.dg.length===0){w=$.l7()
v=q.b8
w=w.b.test(v)||J.aD(e.b)!==1}else w=!0
if(w)return!1
w=B.b("^\\W*[a-z]",!1,!1)
if(!w.b.test(f))return!1
u=A.cT(q.b8).a
t=A.cT(f).a
w=!0
if(C.b.A(A.da(u),new A.aIM()))if(C.b.A(A.da(t),new A.aIN())){w=B.x(u,x.F)
C.b.C(w,t)
w=C.b.A(A.da(w),new A.aIO(u))}if(w)return!1
s=d.eU(q.b8)?d.cW(q.b8):null
r=J.uo(e.b)
w=!1
if(s!=null){v=r.b
if(v!=null)if(r.c.length!==0)w=!(r.x!=null&&r.w!=null)&&s!==v}return w},
eP(){var w=this,v=A.a7h()
v.JS(w)
v.dA=w.dA
v.kJ=w.kJ
v.jd=w.jd
v.ng=w.ng
v.om=w.om
v.mC=w.mC
return v},
JS(d){var w,v,u,t,s=this
s.bu=d.bu
s.eg=d.eg
s.OR=d.OR
s.hZ=d.hZ
s.dU=d.dU
s.ef=d.ef
s.lm=d.lm
s.ki=d.ki
w=B.x(d.hz,x.S)
s.hz=w
s.nh=d.nh
s.kK=d.kK
s.ni=d.ni
s.on=d.on
s.ln=d.ln
s.oo=d.oo
s.lo=d.lo
s.nj=d.nj
s.lQ=d.lQ
s.lp=d.lp
s.nk=d.nk
s.lR=d.lR
s.i9=d.i9
s.jf=d.jf
s.nm=d.nm
s.ek=d.ek
s.bP=d.bP
s.e6=d.e6
s.pk=d.pk
s.lq=d.lq
s.iB=d.iB
s.nl=d.nl
s.oq=d.oq
s.op=d.op
s.jB=d.jB
s.lS=d.lS
s.mD=d.mD
s.bR=d.bR
w=B.c([],x.R)
for(v=d.fV,u=v.length,t=0;t<v.length;v.length===u||(0,B.o)(v),++t)w.push(v[t].aT())
s.fV=w
w=B.x(d.eI,x.N)
s.eI=w
s.fj=d.fj
s.fJ=d.fJ
s.eJ=d.eJ
s.cS=d.cS
s.d4=d.d4
s.Bs=d.Bs
s.Bt=d.Bt
s.b8=d.b8
s.dg=d.dg
s.ej=d.ej
s.i8=d.i8
s.h5=d.h5
s.je=d.je},
ajh(d){var w,v,u,t=this
if(t.mC==null||t.ng.length===0||t.dA.length===0)return!1
w=t.ng+" "+t.dA
if(w.length+d.length>160)return!1
if(A.bYN(w,d))return!0
v=$.l7()
u=t.ng
v=v.b
if(v.test(u)){u=t.dA
v=v.test(u+" "+d)}else v=!1
if(v)return!1
return A.cXn(w,d,t.om.length===0)},
dC(d,e,f,g){var w,v,u,t,s=this.aSC(d,e,f,g),r=C.c.W(this.OR+" "+f),q=B.c([],x.R)
for(w=J.Z(s.a);w.k();){v=w.gu()
if(v.e&&v.fr.length===0)q.push(v)}for(w=q.length,v=w===1,u=0;u<w;++u){t=q[u]
t.fr=t.a>0||v?r:" "}if(w===0){q=s.c
q=q.ga3(q)}else q=!1
this.OR=q?r:""
return s},
He(d,e,f){return this.dC(d,e,f,null)},
aSC(a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=$.diG().q(a3)
if(a0==null)w=d
else{a0=a0.b[1]
w=a0==null?d:a0.toLowerCase()}if(w!=null){a0=B.H(x.a)
for(v=J.Z(a2);v.k();){u=v.gu()
t=!1
if(u.e)if(u.y==null){t=u.as
t=(t==null?d:t.toLowerCase())===w}if(t)a0.D(0,u)}if(a0.a!==0){for(v=B.c1(a0,a0.r,a0.$ti.c),u=v.$ti.c;v.k();){t=v.d
if(t==null)t=u.a(t)
t.y=t.as
t.b=t.as=null
t.f=!1}return new B.I(a2,C.j,a0)}}s=A.dZQ(a3)
a0=x.R
v=B.c([],a0)
for(u=J.aX(a2),t=u.gI(a2);t.k();){r=t.gu()
if(r.e&&r.a!==0)v.push(r)}if(s!=null&&v.length!==0){q=s.a?v:B.c([C.b.gG(v)],a0)
for(a0=q.length,v=s.b,p=0;p<q.length;q.length===a0||(0,B.o)(q),++p){o=q[p]
n=E.wQ(v)
u=o.ch=n.a
if(!n.b)o.f=!0
m=Math.abs(o.a)
if(m<1e4)if(!C.e9.ac(u)){u=C.bm.h(0,u)
u=C.bP.j(0,u==null?"":u)}else u=!0
else u=!1
if(u){u=Math.abs(m*100)
o.a=o.a<0?-u:u}}return new B.I(a2,C.j,B.bw(q,x.a))}if(e.eg.length!==0){v=$.awU()
if(v.b.test(a3))return new B.I(a2,C.j,B.H(x.a))
l=A.e6L(e.eg,a3)
e.eg=""
if(l!=null){v=$.l7()
if(!v.b.test(l)){e.eg=l
return new B.I(a2,C.j,B.H(x.a))}a3=l}}if(A.e6M(a3,B.aB(a2))){e.eg=a3
return new B.I(a2,C.j,B.H(x.a))}k=A.dZR(a3)
a0=B.c([],a0)
for(v=u.gI(a2);v.k();)a0.push(v.gu().aT())
v=k==null
j=v?d:k.a
if(j==null)j=a3
i=$.dBY().q(j)
t=!1
if(u.gaE(a2))if(i!=null){r=i.b
if(r[1].length!==0||C.c.j(r[2].toLowerCase()," and ")){t=r[2]
r=t
r.toString
t=C.c.j(r," ")&&$.F_().ac(t.toLowerCase())}}if(t)j="then "+B.e(i.b[2])
if(u.gaE(a2)){u=$.dBX()
u=u.b.test(j)}else u=!1
if(u)return new B.I(a2,C.j,B.H(x.a))
h=B.aB(a2)
$.cXg=A.db6(h)
$.db8=h!=null&&h.e&&h.a>0
g=A.e6N(j)
if(g!=null&&e.aUb(a1,a2,j,g,a4))j="make it "+g
f=e.ahi(a1,a2,j,a4)
if(f==null)f=e.DE(a1,a2,j,a4)
if(!v)k.PT(a0,f.a)
A.dZP(a0,f)
return f},
aUb(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n=this,m=B.aB(e),l=!0
if(m!=null)if(m.e)if(!(m.x!=null&&m.w!=null))if(!n.nh){l=$.l7()
w=n.dA
if(!l.b.test(w)){l=n.dA
w=B.b("\\d",!1,!1)
l=!(!w.b.test(l)&&A.dba(l))}else l=!1}if(l)return!1
v=A.bq(g)*100
u=Math.abs(m.a)
if(v*3<u||v>u*3)return!1
l=J.aX(e)
t=l.cb(e,0,new A.aIo(),x.S)
if(l.gt(e)>1&&Math.abs(v-t)<t*0.03)return!1
s=n.eP()
w=B.c([],x.R)
for(r=l.gI(e);r.k();)w.push(r.gu().aT())
q=s.ahi(d,w,f,h)
if(q==null)q=s.DE(d,w,f,h)
r=q.b
p=J.al(r)
if(p.ga3(r)){o=q.c
o=o.gt(o)===1}else o=!1
if(o){r=q.c
return r.gT(0)===C.b.gG(w)&&Math.abs(r.gT(0).a)===C.h.a8(v)&&r.gT(0).c!==m.c&&J.aD(q.a)===l.gt(e)}return p.gt(r)===1&&q.c.aJ(0,new A.aIp(w))&&J.aD(q.a)===l.gt(e)+1},
ahi(d,e,f,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=!0
if(d instanceof A.Gj){w=J.al(e)
if(!w.ga3(e))if(w.gG(e).e)if(!i.nh)if(i.hz.length===0)if(!(w.gG(e).c.length===0&&w.gG(e).b==null))if(!w.gG(e).Q)if(!C.b.A($.d24(),new A.aIr(f))){w=$.d2_()
if(!w.b.test(f)){w=$.d21()
if(!w.b.test(f)){w=$.d27()
if(!w.b.test(f)){w=$.d25()
if(!w.b.test(f)){w=$.div()
if(!w.b.test(f)){w=$.d_o()
w=!w.b.test(f)}else w=!1
if(!w){w=$.l7()
v=i.dA
w=w.b
u=!1
if(!w.test(v)){v=$.din()
t=i.dA
if(!v.b.test(t)){v=$.dio()
u=i.dA
v=!v.b.test(u)}else v=u}else v=u
if(!v)if(!A.cXn(i.dA,f,i.kJ.length===0))if(!i.ajh(f)){if(!w.test(f)){w=$.cRX()
w=!w.b.test(f)}else w=!1
if(!w){g=$.dix()
w=C.c.F(C.c.F(C.c.F(C.c.F(C.c.F(C.c.F(C.c.F(C.c.F(A.E1(f),$.di7(),""),$.dia(),""),$.diI(),""),$.cRW(),"bill "),$.die(),""),$.diH()," "),$.dif(),""),$.dic(),"")
g=g.b.test(w)}}}}}}}}}if(g)return h
g=i.eP()
w=x.R
v=B.c([],w)
for(u=J.aX(e),t=u.gI(e);t.k();)v.push(t.gu().aT())
s=g.DE(d,v,f,a0)
r=u.aJ(e,new A.aIs(s))
q=C.c.W(A.E1(f))!==C.c.W(f)
p=J.aD(s.a)-u.gt(e)
g=!1
if(r)if(p>0)g=!(q&&p>1)
if(g)return h
o=A.a7h()
n=o.DE(d,C.j,C.c.F(f,$.d_m(),""),a0).a
g=J.al(n)
if(g.gt(n)!==1)return h
m=g.gT(n)
l=B.ee(B.c(m.c.toLowerCase().split(" "),x.s),x.N)
g=$.d_o()
k=g.b.test(f)
g=!1
if(r)if(p===0){g=$.l7()
g=!g.b.test(f)||A.da(A.cT(f).a).length===0}if(g)return h
if(m.a>0){g=$.diJ()
j=g.b.test(f)}else j=!1
g=m.c
if(g.length===0){if(!j)v=(k||q)&&m.b!=null
else v=!0
v=!v}else v=!1
t=!0
if(!v){v=m.a
if(v!==0)if(!(m.x!=null&&m.w!=null))if(!m.at){t=!1
if(m.b==null)if(v<0){v=$.d_t()
if(v.b.test(g)){g=$.cRW()
g=!g.b.test(f)}else g=!1
if(!g)if(A.da(A.cT(f).a).length===0){g=$.cRW()
if(!g.b.test(f)){g=$.dhZ()
g=!g.b.test(f)}else g=t}else g=t
else g=!0}else g=t
else g=t
g=g||u.A(e,new A.aIt(l))}else g=t
else g=t
else g=t}else g=t
if(g)return h
i.JS(o)
i.dA=f
i.jd=null
g=B.x(e,x.a)
g.push(m)
return new B.I(g,B.c([m],w),F.aM)},
DE(a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1={}
a1.a=a4
w=d.dA
v=d.jd
u=v!=null
t=!1
if(u)if(A.cXn(w,a4,d.kJ.length===0)){if(d.mC!=null){s=d.ng
s=s.length!==0&&A.bYN(s+" "+w,a4)&&!A.bYN(w,a4)}else s=!1
s=!s
t=s}if(u)u=t||d.ajh(a4)
else u=!1
if(u){r=d.kJ
if(!t){w=d.ng+" "+w
u=d.mC
u.toString
r=d.om
v=u}d.mC=null
u=x.R
s=B.c([],u)
for(q=r.length,p=0;p<r.length;r.length===q||(0,B.o)(r),++p)s.push(r[p].aT())
d.JS(v)
d.jd=null
o=d.DE(a2,s,w+" "+A.dbm(a3,a1.a),a5)
s=B.c([],u)
for(q=J.Z(o.a),n=J.al(a3);q.k();){m=q.gu()
l=B.a3(n.aV(a3,new A.aI2(m)))
s.push(l==null?m:l)}u=B.c([],u)
for(q=s.length,p=0;p<s.length;s.length===q||(0,B.o)(s),++p){k=s[p]
if(!n.j(a3,k))u.push(k)}return new B.I(s,u,F.aM)}d.mC=d.jd
d.ng=w
d.om=d.kJ
u=A.a7h()
u.JS(d)
d.jd=u
d.i8=w
d.dA=a4
u=x.R
s=B.c([],u)
for(q=J.aX(a3),n=q.gI(a3);n.k();)s.push(n.gu().aT())
d.kJ=s
if(q.gaE(a3)){s=$.dGW()
n=a1.a
s=s.b.test(n)}else s=!1
n=!0
if(!s)if(!C.b.A($.d24(),new A.aI3(a1)))s=q.gaE(a3)&&A.e71(a3,a1.a)
else s=n
else s=n
if(s)return new B.I(a3,C.j,B.H(x.a))
s=$.diA()
if(s.b.test(w)){s=$.dib()
n=a1.a
s=s.b.test(n)}else s=!1
if(s)return new B.I(a3,C.j,B.H(x.a))
a1.a=C.c.v(a1.a,$.d_u(),new A.aI4())
s=!1
if(q.gaE(a3)){n=$.d22()
m=q.gG(a3).c
if(!n.b.test(m)){s=$.dik()
n=a1.a
s=s.b.test(n)}}if(s)a1.a="and "+a1.a
a4=C.c.v(C.c.v(C.c.F(C.c.F(C.c.F(a1.a,$.dH0(),""),$.dGM(),""),$.dHn(),"two times "),$.dHf(),new A.aI5()),$.dFV(),new A.aI6())
a1.a=a4
s=$.d25().q(a4)
j=s==null?a0:s.b[1]
s=B.aB(a3)
i=s==null?a0:Math.abs(s.a)
if(i==null)i=0
if(j!=null&&A.bq(j)*200>i&&A.bq(j)*100<i)a1.a="make it "+j
a4=A.dbm(a3,A.E1(a1.a))
a1.a=a4
h=C.c.F(a4,$.d2e(),"")
if(h.length===0&&q.gaE(a3))return new B.I(a3,C.j,B.H(x.a))
s=$.l7()
if(s.b.test(h))a1.a=h
if(q.ga3(a3)){s=$.dC1().q(a1.a)
s=s==null?a0:s.b[1]
d.h5=s==null?d.h5:s}else{s=$.dCG()
n=a1.a
if(s.b.test(n))d.h5=""}s=a1.a
g=$.dDW().q(s)
k=B.aB(a3)
s=!1
if(g!=null)if(k!=null)if(k.e){s=g.b
n=s[1]
n.toString
n=A.dbj(n)
s=s[2]
s.toString
s=C.h.a8((n-A.bq(s))*100)===Math.abs(k.a)}if(s)return new B.I(a3,C.j,B.H(x.a))
f=d.je
o=A.e7d(d,a2,a3,a1.a,a5)
if(o==null){u=B.c([],u)
for(s=q.gI(a3);s.k();)u.push(s.gu().aT())
o=d.Mm(a2,a3,d.bQ,a5)
A.e7e(d,a2,u,o,d.bQ)}if(d.je===f)d.je=0
if(d.h5.length!==0&&J.dc(o.b)){u=B.a3(a2.aU(C.j,"lunch 1 on "+d.h5,a5).b)
e=u==null?a0:u.d
for(u=J.Z(o.b),s=e!=null;u.k();){q=u.gu()
if(s&&q.z==null)q.d=e}}return o},
Mm(b8,b9,c0,c1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=J.al(b9),b6=b5.gt(b9),b7=b4.lm
b4.lm=null
if(b7!=null&&b7.a>=b6)b7=null
w=b4.ki
if(w!=null)w=w>=b6||C.b.A(b4.hz,new A.aIv(b6,b9))
else w=!1
if(w){b4.ki=null
b4.hz=B.c([],x.t)
b4.nh=!1}v=new A.aII(b4,b9)
if(b6>1){w=$.dir()
w=w.b.test(c0)}else w=!1
if(w){u=b8.aU(b9,"put them together",c1)
b4.b8=""
return u}t=$.di8().q(c0)
w=b7!=null
if(w&&t!=null&&C.c.j(b7.c.toLowerCase(),"half")){switch(t.b[1].toLowerCase()){case"third":w=3
break
case"quarter":w=4
break
default:w=2
break}s=b5.h(b9,b7.a)
b5=b7.b
s.bq(b5-C.h.a8(b5/w))
b4.lm=b7
return v.$1(B.aG([s],x.a))}r=$.di_().q(c0)
q=!1
if(r!=null){p=$.cRY()
o=b4.bR
if(!p.b.test(o)){p=r.b[2]
if(!C.c.ab(p.toLowerCase(),"and")){q=p
q.toString
q=!C.b.A(A.da(A.cT(q).a),new A.aIw())&&b5.A(b9,new A.aIx())}}}if(q){b5=r.b
n=b4.Mm(b8,b9,B.e(b5[1])+" of that was "+B.e(b5[2]),c1)
if(b4.ki!=null){m=b4.Mm(b8,n.a,"the rest was "+B.e(b5[3]),c1)
b5=B.bw(n.c,x.a)
b5.C(0,m.c)
return new B.I(m.a,n.b,b5)}return n}if(w){l=b7.a
k=b7.b
j=b7.c
s=b5.h(b9,l)
w=$.cRZ()
if(w.b.test(c0)){s.bq(k)
s.go=0
return v.$1(B.aG([s],x.a))}i=$.d_s().q(c0)
h=B.b("[$\xa3\u20ac]?\\d[\\d.,]*|\\b(?:two|three|four|five|six|seven|eight|nine|ten)\\b",!1,!1).q(j)
if(i!=null&&h!=null){g=new A.aIJ()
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
e=C.c.da(j,w.index,p,q)
for(w=b5.gI(b9);w.k();){q=w.gu()
q.dy=q===s}u=b8.aU(b9,e,c1)
for(w=b5.gI(b9);w.k();)w.gu().dy=!1
if(J.dl(u.b)){w=u.c
w=w.gt(w)===1}else w=!1
if(w){b4.lm=new B.aN(l,k,e)
return v.$1(B.aG([s],x.a))}}}}f=b4.ki
w=f!=null
if(w){s=b5.h(b9,f)
if(b4.hz.length!==0){q=$.cRZ()
q=q.b.test(c0)}else q=!1
if(q){t=b5.h(b9,C.b.nC(b4.hz))
s.bq(Math.abs(s.a)+Math.abs(t.a))
t.db=null
t.db=t.aT()
t.e=!1
return v.$1(B.aG([s,t],x.a))}d=$.diy().q(c0)
if(d!=null){b5=d.b
w=b5[1]
w.toString
a0=b8.jS(w)
a1=a0.a
a2=a0.b
w=a1!=null
if(w&&a1===s.b)return v.$1(B.H(x.a))
s.db=null
s.db=s.aT()
s.as=s.y=null
if(a2==null){b5=b5[1]
b5.toString}else b5=a2
s.c=A.ld(b5)
if(w)s.fA(a1)
else s.b=null
return v.$1(B.aG([s],x.a))}a3=$.dil().q(c0)
if(a3!=null){q=b4.hz
a4=B.a3(new B.au(q,new A.aIA(b9),B.z(q).i("au<1,aM>")).mW(0,new A.aIB(a3)))
if(a4!=null){a4.db=null
a4.db=a4.aT()
a4.e=!1
return v.$1(B.aG([a4],x.a))}}q=$.d_q()
if(q.b.test(c0)&&b4.hz.length!==0){q=A.cT(c0).a
p=B.z(q).i("n<1>")
a5=B.x(new B.n(q,new A.aIC(),p),p.i("w.E"))
if(a5.length!==1)a6=0
else{q=b4.hz
if(C.b.gT(a5).f)p=C.b.gT(a5).d
else{p=C.b.gT(a5).e
p=(p==null?0:p)*100}a6=C.b.cb(q,p,new A.aID(b9),x.S)}if(a6>0){s.db=null
s.db=s.aT()
s.bq(a6)
return v.$1(B.aG([s],x.a))}}q=$.cRY()
if(q.b.test(c0)){q=$.l7()
q=q.b.test(c0)}else q=!1
if(q)for(q=b5.gI(b9);q.k();){p=q.gu()
p.dy=p===s}}a7=b5.hO(b9,new A.aIE())
if(a7>=0){q=$.diB()
q=q.b.test(c0)}else q=!1
if(q){b4.ki=a7
b4.hz=B.c([],x.t)
b4.nh=!0
return v.$1(B.H(x.a))}q=x.t
p=B.c([],q)
for(b5=b5.gI(b9);b5.k();)p.push(Math.abs(b5.gu().a))
u=b4.aOo(b8,b9,c0,c1)
a8=new A.aIu(u)
b5=B.c([],q)
o=u.a
a9=J.al(o)
l=0
for(;;){if(!(l<b6&&l<a9.gt(o)))break
if(!J.q(a8.$1(l),p[l]))b5.push(l);++l}b0=B.c([],q)
for(b1=u.b,b2=J.al(b1),l=0;l<a9.gt(o);++l)if(b2.j(b1,a9.h(o,l)))b0.push(l)
b3=C.b.A(A.cT(c0).a,new A.aIF())
if(b4.nh&&w){b2=!1
if(b0.length===1)if(C.b.gT(b0)>=b6)if(b5.length===0){b2=a9.h(o,C.b.gT(b0))
b2=!(b2.x!=null&&b2.w!=null)&&a8.$1(C.b.gT(b0))<a8.$1(f)&&!C.b.A(A.da(A.cT(c0).a),new A.aIG())}if(b2){a9.h(o,f).bq(a8.$1(f)-a8.$1(C.b.gT(b0)))
C.b.D(b4.hz,C.b.gT(b0))
b5=B.bw(u.c,x.a)
b5.D(0,a9.h(o,f))
return new B.I(o,b1,b5)}if(b3&&b0.length!==0)b4.nh=!1}if(w&&b0.length===0&&b5.length===1){l=C.b.gT(b5)
if(C.b.j(b4.hz,l)&&a9.h(o,l).e){a6=a8.$1(f)+p[l]-a8.$1(l)
if(a6>0)a9.h(o,f).bq(a6)
b5=B.bw(u.c,x.a)
b5.D(0,a9.h(o,f))
return new B.I(o,b1,b5)}if(l===f){w=$.d_q()
w=w.b.test(c0)}else w=!1
if(w){a6=C.b.cb(b4.hz,a8.$1(l),new A.aIH(a8),x.S)
if(a6>0)a9.h(o,l).bq(a6)
return u}}w=$.cRY()
if(w.b.test(c0)&&b0.length!==0)if(b5.length===1&&p[C.b.gT(b5)]-a8.$1(C.b.gT(b5))===C.b.cb(b0,0,new A.aIy(a8),x.S)){if(b4.ki!==C.b.gT(b5))b4.hz=B.c([],q)
b4.ki=C.b.gT(b5)
w=B.x(b4.hz,x.S)
C.b.C(w,b0)
b4.hz=w}else if(b5.length===0&&b0.length>1){b4.ki=C.b.gE(b0)
w=x.S
q=b4.hz=B.b9(b0,1,null,w).dz(0)
a6=B.b9(q,1,null,B.z(q).c).cb(0,a8.$1(C.b.gE(b0)),new A.aIz(a8),w)
w=$.dip()
if(w.b.test(c0)&&a6>0)a9.h(o,C.b.gE(b0)).bq(a6)}w=!b3
if(w){q=B.b("\\bhalf\\b",!1,!1)
q=q.b.test(c0)}else q=!0
b1=!1
if(q)if(b0.length===0)if(b5.length===1)if(a9.h(o,C.b.gT(b5)).e){q=$.di0()
w=q.b.test(c0)||w}else w=b1
else w=b1
else w=b1
else w=b1
if(w)b4.lm=new B.aN(C.b.gT(b5),p[C.b.gT(b5)],c0)
return u},
aOo(a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=$.d_n()
if(!a0.b.test(a3)){a0=!1
if(J.dc(a2)){w=$.l7()
if(!w.b.test(a3))if(!C.c.j(a3.toLowerCase(),"categor")){a0=$.di2()
a0=a0.b.test(a3)}}}else a0=!0
if(a0)return new B.I(a2,C.j,B.H(x.a))
a0=x.R
w=B.c([],a0)
for(v=J.aX(a2),u=v.gI(a2);u.k();)w.push(u.gu().aT())
if(d.bR.length!==0&&v.gaE(a2)&&d.ej.length!==v.gt(a2)&&d.fV.length===v.gt(a2)&&B.bg(a2,0,x.a).aJ(0,new A.aHQ(d))){d.b8=d.bR
d.ej=d.dg=w}t=$.dit().q(a3)
if(t!=null&&C.c.W(d.bR).toLowerCase()===t.b[2].toLowerCase()&&d.fV.length===v.gt(a2)&&v.gt(a2)>1){for(a0=B.bg(a2,0,x.a),w=J.Z(a0.a),a0=a0.b,v=new B.bO(w,a0);v.k();){u=v.c
u=u>=0?new B.d(a0+u,w.gu()):B.a4(B.aV())
u.b.d=d.fV[u.a].d}d.b8=d.bR=""
a0=t.b
return d.Lj(a1,a2,B.e(a0[1])+" was "+B.e(a0[2]),a4)}u=$.diw()
if(u.b.test(a3)){u=B.b("\\d\\W*$",!0,!1)
s=d.bR
u=u.b.test(s)}else u=!1
if(u){r=d.bR+" "+a3
w=B.c([],a0)
for(u=d.fV,s=u.length,q=0;q<u.length;u.length===s||(0,B.o)(u),++q)w.push(u[q].aT())
p=a1.aU(w,r,a4)
w=B.c([],a0)
for(u=J.Z(p.a);u.k();){s=u.gu()
o=B.a3(v.aV(a2,new A.aHR(s)))
w.push(o==null?s:o)}d.bR=r
d.b8=""
a0=B.c([],a0)
for(u=w.length,q=0;q<w.length;w.length===u||(0,B.o)(w),++q){n=w[q]
if(!v.j(a2,n))a0.push(n)}return new B.I(w,a0,B.H(x.a))}d.bR=a3
d.fV=w
m=d.b8.length!==0&&d.ej.length===v.gt(a2)&&B.bg(a2,0,x.a).aJ(0,new A.aHS(d))
l=!0
if(!d.d4)if(!d.Bs){if(d.Bt==null){u=$.l7()
if(!(u.b.test(a3)&&v.A(a2,new A.aHT())))if(d.hZ==null)if(d.eI.length===0)if(d.fj.length===0)if(!d.fJ)if(!d.ef)if(!d.dU){u=$.a2g()
s=d.bu
u=u.b.test(s)||C.c.ab(d.bu,"add ")||v.A(a2,new A.aHU())}else u=l
else u=l
else u=l
else u=l
else u=l
else u=l
else u=l}else u=l
l=u}p=d.Lj(a1,a2,a3,a4)
u=!1
if(m)if(!l)if(!d.b4q(a1,p,a3))if(!(d.hz.length!==0&&J.de(p.b,new A.aHV())))if(d.eI.length===0)if(d.fj.length===0)if(!d.fJ)if(!v.A(a2,new A.aHW())){if(v.gaE(a2)){v=$.a2g()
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
for(u=d.dg,s=u.length,q=0;q<u.length;u.length===s||(0,B.o)(u),++q)v.push(u[q].aT())
k=a1.aU(v,d.b8+" "+a3,a4)
j=A.e_6(d.b8,w)
i=A.d5W(w,p,a3,d.b8,j)
h=A.d5W(d.dg,k,d.b8+" "+a3,"",!1)
v=p.b
u=J.al(v)
if(u.ga3(v)){s=p.c
g=s.gaE(s)&&C.b.A(A.cT(a3).a,new A.aHX())}else g=!1
if(!j){f=!1
if(!g){s=$.dih()
s=s.b.test(a3)}else s=!1
if(!s){s=$.l7()
if(!s.b.test(a3))if(u.ga3(v)){v=p.c
if(!v.ga3(v)){v=C.b.gG(w)
v=v.x!=null&&v.w!=null}else v=!0
if(v){v=$.awT()
v=!v.b.test(a3)&&!C.b.A(w,new A.aHY(a3))}else v=f}else v=f
else v=f
f=v}else f=!0}else f=!0
if(!(h<i))v=h===i&&f
else v=!0
if(v){d.bu=""
d.b8=d.b8+" "+a3
v=B.c([],a0)
for(u=k.a,s=J.aX(u),o=s.gI(u);o.k();)v.push(o.gu().aT())
d.ej=v
v=B.c([],a0)
for(u=s.gI(u),s=x.i;u.k();){o=u.gu()
e=B.a3(new B.n(w,new A.aHZ(o),s))
v.push(e==null?o:e)}a0=B.c([],a0)
for(u=v.length,q=0;q<v.length;v.length===u||(0,B.o)(v),++q){n=v[q]
if(!C.b.j(w,n))a0.push(n)}return new B.I(v,a0,B.H(x.a))}}if(m){v=p.c
v=v.gaE(v)&&J.dl(p.b)}else v=!0
if(v){d.b8=w.length===0?a3:""
d.dg=w}else if(d.b8.length===0||J.dc(p.b)){d.b8=a3
d.dg=w}else{w=p.c
v=!1
if(w.ga3(w))if(A.czT(a3)||a3.split(" ").length<4){w=$.awU()
w=!w.b.test(a3)}else w=v
else w=v
if(w)d.b8=d.b8+" "+a3}a0=B.c([],a0)
for(w=J.Z(p.a);w.k();)a0.push(w.gu().aT())
d.ej=a0
return p},
Lj(d2,d3,d4,d5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9=this,d0=null,d1=c9.aZy(d2,d3,d4,d5)
if(d1!=null)return d1
w=c9.cS
v=$.diz()
if(v.b.test(d4))v=2
else{v=$.di6()
v=v.b.test(d4)?1:0}c9.cS=v
if(c9.eI.length!==0){u=A.cT(d4).a
v=x.s
t=B.c([],v)
for(s=$.diD().b7(0,d4),s=new B.dK(s.a,s.b,s.c),r=x.d;s.k();){q=s.d
p=(q==null?r.a(q):q).b[0]
p.toString
t.push(p)}s=new B.n(u,new A.aI8(),B.z(u).i("n<1>")).gt(0)
o=t.length===c9.eI.length
if((s===1||o)&&C.b.aJ(u,new A.aI9())){n=o?t:B.c([d4],v)
m=B.c([],x.R)
for(v=n.length,l=d3,k=0;k<n.length;n.length===v||(0,B.o)(n),++k){j=n[k]
i=d2.aU(l,C.b.dG(c9.eI,0)+" "+j,d5)
l=i.a
C.b.C(m,i.b)}c9.cS=0
return new B.I(l,m,B.H(x.a))}if(!A.e_3(u))c9.eI=B.c([],v)}h=A.cUn(d2,d4)
if(h.length>1){c9.eI=h
return new B.I(d3,C.j,B.H(x.a))}v=c9.fj
if(v.length!==0){o=v+" "+d4
v=B.b("^\\W*(?:not|of (?:which|that|it))\\W+\\S*\\d\\S*(?:\\W+(?:but|it was))?\\W*$",!1,!1)
if(v.b.test(o)){c9.fj=o
return new B.I(d3,C.j,B.H(x.a))}c9.fj=""
return d2.aU(d3,o,d5)}v=J.aX(d3)
if(v.A(d3,new A.aIa())){t=B.b("^\\W*(?:not|of (?:which|that|it))\\W*$",!1,!1)
t=t.b.test(d4)}else t=!1
if(t){c9.fj=d4
return new B.I(d3,C.j,B.H(x.a))}g=B.aB(v.aV(d3,new A.aIg()))
if(g!=null&&g.Q){q=B.b("^\\W*([a-z]+(?: [a-z]+)?)(?:,| and| then)+ (.*\\d.*)$",!1,!1).q(d4)
if(q!=null){t=q.b[1]
t.toString
t=C.b.aJ(A.da(A.cT(t).a),new A.aIh())}else t=!1
if(t){v=q.b
t=v[1]
t.toString
f=d2.aU(d3,t,d5)
v=v[2]
v.toString
e=d2.aU(f.a,v,d5)
v=B.bw(f.c,x.a)
v.C(0,e.c)
return new B.I(e.a,e.b,v)}}if(c9.fJ){c9.fJ=!1
return d2.aU(d3,"make that two, "+d4,d5)}if(v.A(d3,new A.aIi())){t=$.dii()
t=t.b.test(d4)}else t=!1
if(t){c9.fJ=!0
return new B.I(d3,C.j,B.H(x.a))}d=B.aB(v.aV(d3,new A.aIj()))
a0=c9.eJ
if(a0!=null&&d!=null){t=$.dij()
if(t.b.test(d4))return new B.I(d3,C.j,B.H(x.a))
c9.eJ=null
t=$.di4()
if(t.b.test(d4)){v=a0.a
i=d2.aU(d3,"put that in a new category "+v,d5)
t=d.c
if(t.toLowerCase()===v.toLowerCase()||t.length===0)d.c=a0.b
return i}}if(d!=null)t=d.x!=null&&d.w!=null
else t=!0
a1=t?d0:$.did().q(d4)
if(a1!=null){t=a1.b[1]
t.toString
c9.eJ=new B.d(t,d.c)}a2=B.aB(d3)
t=!1
if(w>0)if(a2!=null)if(a2.e)if(!(a2.x!=null&&a2.w!=null))if(!v.A(d3,new A.aIk()))if(C.e.S(a2.a,100)===0){t=B.b("^\\W*\\d\\d\\W*$",!0,!1)
t=t.b.test(d4)}if(t){t=B.b("\\d+",!0,!1).q(d4).b[0]
t.toString
a3=B.ar(t,d0)
f=Math.abs(a2.a)
if(w===2||Math.abs(a3*100-f)*4>f){a2.bq(f+a3)
return new B.I(d3,C.j,B.aG([a2],x.a))}}a4=c9.hZ
a5=c9.dU
a6=c9.ef
c9.hZ=null
c9.ef=c9.dU=!1
if(v.gaE(d3)){t=$.dis()
t=t.b.test(d4)}else t=!1
if(t){t=B.c([],x.u)
for(v=v.gI(d3);v.k();)t.push(v.gu().e)
i=d2.aU(d3,d4,d5)
c9.hZ=t
return i}t=!1
if(a4!=null)if(a4.length===v.gt(d3)){s=$.l7()
if(!s.b.test(d4)){t=$.di9()
t=!t.b.test(d4)}}if(t){a7=new A.aI7(a4)
t=B.c([],x.R)
for(s=v.gI(d3);s.k();)t.push(s.gu().aT())
s="delete "+d4
i=d2.aU(a7.$1(t),s,d5)
t=i.c
if(t.gaE(t)&&J.dl(i.b))return d2.aU(a7.$1(d3),s,d5)}if(a6){t=$.d_r()
t=t.b.test(d4)}else t=!1
if(t)return new B.I(d3,C.j,B.H(x.a))
if(v.gaE(d3)){t=$.diC()
t=t.b.test(d4)}else t=!1
c9.ef=t
if(a5||v.A(d3,new A.aIl())){t=$.pR()
t=t.b.test(d4)}else t=!1
if(t)return d2.aU(d3,"no, "+d4,d5)
a8=c9.Bs
c9.Bs=!1
a9=c9.Bt
c9.Bt=null
if(v.A(d3,new A.aIm())){t=$.dim()
if(t.b.test(d4)){c9.Bs=!0
return new B.I(d3,C.j,B.H(x.a))}if(a8){t=$.di1()
t=t.b.test(d4)}else t=!1
if(t)return new B.I(d3,C.j,B.H(x.a))
b0=$.diu().q(d4)
if(b0!=null){v=b0.b
t=v[1]
t.toString
v=v[2]
v.toString
c9.Bt=new B.d(t,v)
return new B.I(d3,C.j,B.H(x.a))}if(a9!=null){n=d4.toLowerCase()
b1=a9.a
f=C.c.j(n,b1.toLowerCase())
b2=a9.b
e=C.c.j(n,b2.toLowerCase())
b1=f?b1:b2
b3=B.aB(v.aV(d3,new A.aIn(a9)))
t=!1
if(f!==e)if(b3!=null){t=$.l7()
t=!t.b.test(d4)}if(t){if(A.Oz(b3,b1))return new B.I(d3,C.j,B.H(x.a))
b4=d2.jS(b1)
b5=b4.a
b6=b4.b
b3.db=null
b3.db=b3.aT()
b3.c=A.ld(b6==null?b1:b6)
if(b5!=null)b3.fA(b5)
return new B.I(d3,C.j,B.aG([b3],x.a))}}}if(v.gaE(d3)){t=$.a2g()
t=t.b.test(d4)}else t=!1
if(t){c9.bu=d4
return new B.I(d3,C.j,B.H(x.a))}b7=c9.bu
c9.bu=""
t=b7.length!==0
if(t){s=$.awU()
s=s.b.test(d4)}else s=!1
if(s){c9.bu=b7
return new B.I(d3,C.j,B.H(x.a))}s=$.a2g()
if(s.b.test(b7)){s=$.pR()
s=s.b.test(d4)&&v.gG(d3).c.length!==0}else s=!1
if(s){i=d2.aU(C.j,v.gG(d3).c+" "+d4+" "+C.c.F(b7,B.b("and|then",!0,!1),""),d5)
v=x.a
t=B.x(d3,v)
s=i.b
C.b.C(t,s)
return new B.I(t,s,B.H(v))}b8=c9.d4
s=B.b("^\\W*(?:(?:no|nope|sorry|oh|wait|oops|hm+|that's|that was|it's|that is|is|was|the amount|the category|the price|the shop|not right|wrong|not correct|incorrect)\\W*)+$",!1,!1)
c9.d4=s.b.test(d4)&&v.gaE(d3)
b9=A.cT(d4)
if(b8){s=$.pR()
s=s.b.test(d4)}else s=!1
if(s)return d2.aU(d3,"no, "+d4,d5)
if(b8&&!C.b.A(b9.a,new A.aIb())&&d2.eU(d4)){c9.dU=!0
return d2.aU(d3,"no, "+d4,d5)}c0=$.di5().q(d4)
if(c0!=null){v=c0.b
t=v[1]
t.toString
i=d2.aU(d3,t,d5)
v=v[2]
v.toString
c9.bu=v
return i}s=$.d_p()
if(s.b.test(b7)){s=B.b("^\\W*[$\xa3\u20ac]?\\d",!0,!1)
s=s.b.test(d4)}else s=!1
if(s){i=d2.aU(d3,b7+" "+d4,d5)
c1=B.aB(d3)
for(v=J.Z(i.b),t=c1!=null;v.k();){s=v.gu()
r=!1
if(t){p=c1.d
c2=s.d
c3=p.a
c4=c2.a
if(c3<=c4)p=c3===c4&&p.b>c2.b
else p=!0
if(p){r=Date.now()
r=B.dB(c2)===B.dB(new B.a_(r,0,!1))}}if(r){r=Date.now()
s.d=new B.a_(r,0,!1)}}return i}if(t)if(!v.A(d3,new A.aIc())){t=$.pR()
s=!0
if(!t.b.test(d4)){t=$.diE()
if(!t.b.test(d4))t=C.b.A(b9.a,new A.aId())&&C.b.aJ(b9.a,new A.aIe())
else t=s}else t=s}else t=!1
else t=!1
if(t)return d2.aU(d3,b7+" "+d4,d5)
if(v.gaE(d3)){q=$.dig().q(d4)
if(q!=null){v=q.b[1]
v.toString
return d2.aU(d3,"no, "+C.c.W(v),d5)}}c5=B.aB(d3)
t=c5!=null
s=!1
if(t)if(c5.e){r=c5.db
if(r!=null)if(r.a!==c5.a){r=$.pR()
if(r.b.test(d4)){s=E.oT(d2.aU(C.j,d4,d5).b)
s=s==null?d0:Math.abs(s.a)
s=s===Math.abs(c5.a)}}}if(s)return new B.I(d3,C.j,B.H(x.a))
s=!1
if(t)if(c5.e)if(!(c5.x!=null&&c5.w!=null))if(c5.c.length!==0){t=$.pR()
if(t.b.test(d4)){t=B.b("^\\W*(?:and|for)\\b",!1,!1)
t=!t.b.test(d4)}else t=s}else t=s
else t=s
else t=s
else t=s
if(t){c6=E.oT(d2.aU(C.j,d4,d5).b)
f=Math.abs(c5.a)
e=c6==null?d0:Math.abs(c6.a)
if(e==null)e=0
if(e!==0&&e!==f&&Math.abs(f-e)*4<=f)return d2.aU(d3,"no, "+d4,d5)}c7=$.diK().q(d4)
if(c7!=null){v=c7.b
t=v[1]
t.toString
f=c9.Lj(d2,d3,t,d5)
v=v[2]
v.toString
e=d2.aU(f.a,v,d5)
v=B.bw(f.c,x.a)
v.C(0,e.c)
return new B.I(e.a,f.b,v)}c8=A.e_5(d2,d4,d5)
i=d2.aU(d3,d4,d5)
if(c8!=null){c9.bu=". "+c8
return i}if(b8){t=i.c
t=t.gaE(t)&&!C.b.A(b9.a,new A.aIf())}else t=!1
if(t)c9.dU=!0
t=!1
if(v.gaE(d3))if(J.dl(i.b)){s=i.c
if(s.ga3(s)){t=B.b("^\\W*(?:and |plus |with )*(?:a |the )?tip\\W*$",!1,!1)
t=t.b.test(d4)}}if(t)c9.bu="add a tip of"
else{if(J.dl(i.b)){t=i.c
t=t.ga3(t)&&d2.eU(d4)}else t=!1
if(t)c9.bu=v.ga3(d3)?d4:". "+d4}return i}}
A.t8.prototype={
a_(){return"K."+this.b}}
A.by.prototype={
glB(){var w,v=this,u=v.a
A:{if(D.ak===u||D.bW===u||D.fk===u){w=v.c
break A}if(D.a_===u){w=v.e
w=w!=null&&!v.f?B.e(w):"$"+v.d
break A}if(D.dN===u){w="^"
break A}if(D.iK===u){w="%"
break A}if(D.y2===u){w="@"
break A}if(D.dO===u){w="*"
break A}w=null}return w}}
A.q9.prototype={
gc_(){var w=this.a
return new B.au(w,new A.aFl(),B.z(w).i("au<1,i>")).aa(0," ")},
bS(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
for(w=x.F,v=x.t,u=x.S,t=0;;){s=B.c([],v)
for(r=g.a,q=r.length,p=0,o="";p<r.length;r.length===q||(0,B.o)(r),++p){n=r[p]
if(o.length!==0)o+=" "
s.push(o.length)
o+=n.glB()}m=o.charCodeAt(0)==0?o:o
l=m.length
if(t>l)return
k=B.a3(d.rW(0,m,t))
if(k==null)return
r=k.b
q=r.index
t=q+r[0].length
if(t===q){++t
continue}j=C.b.dk(s,new A.aFj(k))
if(j<0)return
r=g.a
q=r.length
i=j
for(;;){if(!(i<q&&s[i]<t))break;++i}h=j===i?null:e.$2(k,C.b.aZ(r,j,i))
if(h==null)continue
r=B.x(C.b.aZ(g.a,0,j),w)
C.b.C(r,h)
C.b.C(r,C.b.dE(g.a,i))
g.a=r
t=j<s.length?s[j]+J.un(h,0,new A.aFk(),u):l}}}
A.oN.prototype={}
var z=a.updateTypes(["r(by)","A<by>(cA,A<by>)","A<by>?(cA,A<by>)","r(qb)","i(by)","r(DS)","i(dX)","A<by>(l,A<by>)","r(A<by>)","A<by>?(l,l,A<by>[l?])","A<by>(e7,l,A<by>{start:a_?})","A<by>?(i,A<by>[l])","l(by,by)","A<by>?(by,a_)","oN?()","by?(cA,A<by>,i?{own!r})","u(A<by>,A<by>)","u(A<by>)","u(A<by>,l,l)","f4(by)","A<by>?(r(aM))","by(by,l)","l(by)","i?(i)","em(em,qb)","u(by)","l(l,by)","by(l)","bI<i,oN>()","oN()","i(i)","r(i)"])
A.czq.prototype={
$1(d){var w=this.a
return C.e.a6(B.fh(B.K(w),B.V(w),B.ab(w),0,0,0,0,0).dm(B.fh(B.K(d),B.V(d),B.ab(d),0,0,0,0,0)).a,864e8)},
$S:89}
A.czR.prototype={
$2(d,e){return B.c([new A.by(D.dN,new B.au(e,new A.czS(),B.z(e).i("au<1,i>")).aa(0," "),"",0,null,!1,!1,d,null,!1,null,!1)],x.U)},
$S:z+7}
A.czS.prototype={
$1(d){return d.b},
$S:z+4}
A.czr.prototype={
$2(d,e){return this.a.$2(2,e)},
$S:z+1}
A.czs.prototype={
$2(d,e){return this.a.$2(1,e)},
$S:z+1}
A.czt.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+1}
A.czE.prototype={
$2(d,e){var w,v=this,u=d.b,t=u[1]
if(t==="a few")return v.a.$2(0,e)
t=t
t.toString
t=B.aY(t,null)
w=t==null?D.W7.h(0,u[1]):t
if(w==null)w=1
u=u[2]
t=u
t.toString
if(C.c.ab(t,"month")){u=v.c
return v.a.$2(v.b.$1(A.rc(B.K(u),B.V(u)-w,B.ab(u))),e)}u=u
u.toString
u=C.c.ab(u,"week")?w*7:w
return v.a.$2(u,e)},
$S:z+1}
A.czH.prototype={
$2(d,e){var w,v,u=d.b,t=D.kw.h(0,u[2])
t.toString
w=C.e.S(B.dB(this.a)-t,7)
u=u[1]
u.toString
v=B.ar(u,null)
u=w===0?7:w
return this.b.$2(u+(v-1)*7,e)},
$S:z+1}
A.czI.prototype={
$2(d,e){var w,v=d.b,u=v[1]
if(u==null){v=v[2]
v.toString}else v=u
w=A.zR(v)
if(w==null)v=null
else{v=this.c
v=this.a.$2(this.b.$1(A.rc(B.K(v),B.V(v)-1,w)),e)}return v},
$S:z+2}
A.czJ.prototype={
$2(d,e){var w=d.b,v=w[1]
w=D.kw.h(0,v==null?w[2]:v)
w.toString
return this.a.$2(B.dB(this.b)-w+7,e)},
$S:z+1}
A.czK.prototype={
$2(d,e){return this.a.$2(7,e)},
$S:z+1}
A.czL.prototype={
$2(d,e){return this.a.$2(-2,e)},
$S:z+1}
A.czM.prototype={
$2(d,e){return this.a.$2(-1,e)},
$S:z+1}
A.czN.prototype={
$2(d,e){var w=d.b,v=w[1]
w=D.kw.h(0,v==null?w[2]:v)
w.toString
return this.a.$2(B.dB(this.b)-w-7,e)},
$S:z+1}
A.czu.prototype={
$2(d,e){var w,v=D.kw.h(0,d.b[1])
v.toString
w=C.e.S(v-B.dB(this.a),7)
v=w===0?-7:-w
return this.b.$2(v,e)},
$S:z+1}
A.czv.prototype={
$2(d,e){return this.a.$2(-7,e)},
$S:z+1}
A.czw.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+1}
A.czx.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.czQ.prototype={
$1(d){var w=this.a,v=C.b.by(w.a,C.b.gE(d))
return v<1||!D.eJE.j(0,w.a[v-1].c)},
$S:z+8}
A.czy.prototype={
$2(d,e){var w,v=this
if(v.a.$1(e)){w=v.d
w=v.b.$2(v.c.$1(A.rc(B.K(w),B.V(w)-1,B.ab(w))),e)}else w=null
return w},
$S:z+2}
A.czz.prototype={
$2(d,e){var w,v,u,t,s,r=this,q=d.b,p=D.h7.h(0,q[2])
p.toString
w=r.a
v=p>B.V(w)?1:0
u=B.K(w)-v
q=q[1]
v=q
t=v==null?null:v[0]
A:{if("m"===t){q=B.ak(u,p,15,0,0,0,0)
break A}if(("l"===t||"e"===t)&&q!=="early"){q=B.ak(u,p+1,0,0,0,0,0)
break A}q=B.ak(u,p,1,0,0,0,0)
break A}s=r.b.$1(q)
return r.c.$1(e)&&s>=0&&s<92?r.d.$2(s,e):null},
$S:z+2}
A.czA.prototype={
$2(d,e){var w=d.b,v=w[1]
v.toString
v=B.aY(v,null)
if(v==null)v=1
w=w[2]
w.toString
w=C.c.ab(w,"w")?7:1
return this.a.$2(-v*w,e)},
$S:z+1}
A.czB.prototype={
$2(d,e){var w,v=D.kw.h(0,d.b[1])
v.toString
w=C.e.S(B.dB(this.a)-v,7)
v=w===0?7:w
return this.b.$2(v,e)},
$S:z+1}
A.czO.prototype={
$4(d,e,f,g){var w,v,u,t,s,r=this
if(d<1||d>31||e<1||e>12)return null
w=r.a
v=new A.czP(w)
u=g==null
t=A.rc(u?B.K(r.b):g,e,d)
if(u){u=r.b
s=A.rc(B.K(u)+1,e,d)
if(v.$1(s)<=31)t=s
else if(v.$1(t)>60)t=A.rc(B.K(u)-1,e,d)}return r.c.$2(w.$1(t),f)},
$3(d,e,f){return this.$4(d,e,f,null)},
$S:z+9}
A.czP.prototype={
$1(d){return J.axE(this.a.$1(d))},
$S:89}
A.czC.prototype={
$2(d,e){var w,v=d.b,u=v[1]
u.toString
w=A.zR(u)
if(w==null)v=null
else{u=D.h7.h(0,v[2])
u.toString
v=v[3]
v=this.a.$4(w,u,e,B.aY(v==null?"":v,null))}return v},
$S:z+2}
A.czD.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
w=A.zR(u)
if(w==null)v=null
else{u=D.h7.h(0,v[1])
u.toString
v=v[3]
v=this.a.$4(w,u,e,B.aY(v==null?"":v,null))}return v},
$S:z+2}
A.czF.prototype={
$2(d,e){var w=d.b,v=w[1]
v.toString
v=B.ar(v,null)
w=D.h7.h(0,w[2])
w.toString
return this.a.$3(v,w,e)},
$S:z+2}
A.czG.prototype={
$2(d,e){var w,v,u=d.b[1]
u.toString
w=A.zR(u)
if(w==null)return null
u=this.a
v=A.rc(B.K(u),B.V(u),w)
if(v.e0(u))v=A.rc(B.K(u),B.V(u)-1,w)
return this.b.$2(this.c.$1(v),e)},
$S:z+2}
A.cuk.prototype={
$4$start(d,e,f,g){var w=new B.au(f,new A.cup(),B.z(f).i("au<1,i>")).aa(0," "),v=g==null,u=v?this.a:g
return B.c([new A.by(D.iK,w,"",0,null,!1,!1,0,new B.f4(d,e,u,null,!v),!1,null,!1)],x.U)},
$3(d,e,f){return this.$4$start(d,e,f,null)},
$S:z+10}
A.cup.prototype={
$1(d){return d.b},
$S:z+4}
A.cuu.prototype={
$1(d){var w=this.a,v=D.kw.h(0,C.c.F(d,B.b("s$",!0,!1),""))
v.toString
return w.fd(B.cE(C.e.S(v-B.dB(w),7),0,0,0,0,0).a)},
$S:153}
A.cuA.prototype={
$2(d,e){var w=this.a,v=A.rc(B.K(w),d,e)
return v.dL(w)?A.rc(B.K(w)+1,d,e):v},
$S:477}
A.csG.prototype={
$2(d,e){return B.c([new A.by(D.iK,new B.au(e,new A.cst(),B.z(e).i("au<1,i>")).aa(0," "),"",0,null,!1,!1,0,null,!0,null,!1)],x.U)},
$S:z+1}
A.cst.prototype={
$1(d){return d.b},
$S:z+4}
A.cub.prototype={
$3(d,e,f){var w=A.zR(d)
return w==null?null:this.a.$4$start(C.az,f,e,A.cZ4(this.b,w))},
$2(d,e){return this.$3(d,e,1)},
$S:z+11}
A.csH.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.csI.prototype={
$2(d,e){return this.a.$2("31",e)},
$S:z+2}
A.csT.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.ct3.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.cte.prototype={
$2(d,e){var w=d.b,v=w[2]
v.toString
w=w[1]
w.toString
return this.a.$3(v,e,B.ar(w,null))},
$S:z+2}
A.ctp.prototype={
$2(d,e){var w=d.b,v=D.h7.h(0,w[1])
v.toString
w=w[2]
if(w==null)w=1
else{w=w
w.toString
w=A.zR(w)
if(w==null)w=1}return this.a.$4$start(C.bn,1,e,this.b.$2(v,w))},
$S:z+1}
A.ctA.prototype={
$2(d,e){var w,v=d.b,u=v[2]
if(u==null)u=v[4]
u=D.h7.h(0,u==null?v[5]:u)
u.toString
w=v[1]
if(w==null)w=v[3]
if(w==null){v=v[6]
v.toString}else v=w
v=A.zR(v)
if(v==null)v=1
return this.a.$4$start(C.bn,1,e,this.b.$2(u,v))},
$S:z+1}
A.ctL.prototype={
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
A.ctW.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$4$start(C.aL,1,e,this.b.$1(w))},
$S:z+1}
A.cut.prototype={
$1(d){var w
switch(d[0]){case"d":w=C.dX
break
case"w":w=C.aL
break
case"m":w=C.az
break
default:w=C.bn
break}return w},
$S:1270}
A.cu5.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
u=this.b.$1(u)
w=v[1]
w.toString
w=B.aY(w,null)
if(w==null){v=D.W7.h(0,v[1])
v.toString}else v=w
return this.a.$3(u,v,e)},
$S:z+1}
A.csJ.prototype={
$2(d,e){this.a.bS(B.b("(?<![^ ])(?:"+(this.b+"(?:"+d+")")+")(?![^ ])",!0,!1),new A.css(this.c,e))},
$S:149}
A.css.prototype={
$2(d,e){var w=this.b
return this.a.$3(w.a,w.b,e)},
$S:z+1}
A.csK.prototype={
$2(d,e){var w,v,u=null,t=d.b[1]
t.toString
w=A.zR(t)
v=C.b.gE(e).x
if(w==null||v==null||v.e)return u
return B.c([new A.by(D.iK,C.b.gE(e).b,"",0,u,!1,!1,0,new B.f4(v.a,v.b,A.cZ4(this.a,w),u,!0),!1,u,!1)],x.U)},
$S:z+2}
A.csL.prototype={
$2(d,e){var w,v,u,t=x.U,s=B.c([],t)
for(w=e.length,v=0;v<e.length;e.length===w||(0,B.o)(e),++v){u=e[v]
if(u.x!=null)s.push(u)}if(s.length===0)return B.c([C.b.gE(e)],t)
C.b.ck(s,new A.csr())
return B.c([C.b.gE(s)],t)},
$S:z+1}
A.csr.prototype={
$2(d,e){var w=e.x.e?1:0
return w-(d.x.e?1:0)},
$S:z+12}
A.cu6.prototype={
$2(d,e){var w=d.x
if(w==null)return null
return B.c([new A.by(D.iK,d.b,"",0,null,!1,!1,0,new B.f4(w.a,w.b,w.c,e,w.e),!1,null,!1)],x.U)},
$S:z+13}
A.csM.prototype={
$2(d,e){var w,v=d.b,u=D.h7.h(0,v[1])
u.toString
v=v[2]
w=B.aY(v==null?"":v,null)
if(w==null){v=this.a
w=u<B.V(v)?B.K(v)+1:B.K(v)}return this.b.$2(C.b.gE(e),B.ak(w,u+1,0,0,0,0,0))},
$S:z+2}
A.csN.prototype={
$2(d,e){var w=C.b.gE(e),v=d.b[1]
v.toString
return this.a.$2(w,B.ak(B.ar(v,null),12,31,0,0,0,0))},
$S:z+2}
A.csO.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
t.toString
w=B.ar(t,null)
t=C.b.gE(e).x
v=t==null?null:t.c
if(v==null)v=this.a
t=C.b.gE(e)
switch(u[2]){case"weeks":u=v.fd(B.cE(7*w-1,0,0,0,0,0).a)
break
case"years":u=B.ak(B.K(v)+w,B.V(v),B.ab(v)-1,0,0,0,0)
break
default:u=B.ak(B.K(v),B.V(v)+w,B.ab(v)-1,0,0,0,0)
break}return this.b.$2(t,u)},
$S:z+2}
A.czU.prototype={
$1(d){return d.a!==D.ak},
$S:z+0}
A.czV.prototype={
$1(d){return d.c},
$S:z+4}
A.czW.prototype={
$1(d){return d.b},
$S:z+4}
A.cnz.prototype={
$0(){var w,v,u,t,s,r,q
for(w=$.dOj(),v=w.length,u=this.a,t=u.length,s=0;s<w.length;w.length===v||(0,B.o)(w),++s){r=w[s]
q=r.a
if(Math.abs(q.length-t)<=1&&q[0]===u[0]&&A.ddT(q,u))return r.b}return null},
$S:z+14}
A.aGq.prototype={
$1(d){return!d.f},
$S:6}
A.aGC.prototype={
$1(d){return A.xv(d)===this.a},
$S:3}
A.aGD.prototype={
$1(d){return A.xv(d)===this.a},
$S:3}
A.aGE.prototype={
$1(d){return d.length>3&&C.c.j(this.a," "+A.xv(d)+" ")},
$S:3}
A.aGt.prototype={
$1(d){return this.a.gEe().h(0,d.a)===A.xv(this.b.c)},
$S:6}
A.aGu.prototype={
$1(d){return d.c.b.test(this.a.c)},
$S:z+5}
A.aGv.prototype={
$1(d){var w=A.cUh(this.a.b)
return d.b.b.test(w)},
$S:z+5}
A.aGw.prototype={
$1(d){return d.c.b.test(this.a.c)},
$S:z+5}
A.aGx.prototype={
$1(d){return!d.e.c},
$S:z+3}
A.aGy.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aGA.prototype={
$1(d){return J.q(B.a3(d.e.a),"eat")},
$S:z+3}
A.aGB.prototype={
$1(d){return J.q(B.a3(d.e.a),"food")},
$S:z+3}
A.aGz.prototype={
$1(d){return d.a===D.ak&&$.dVJ().j(0,d.c)},
$S:z+0}
A.aGr.prototype={
$1(d){return J.q(B.a3(d.e.a),"gifts")},
$S:z+3}
A.aGs.prototype={
$1(d){var w=d.c
return!D.eJp.j(0,w)&&!D.eI8.j(0,w)},
$S:z+3}
A.czY.prototype={
$1(d){var w,v=B.c([],x.t)
for(w=1;w<=d.ga4p();++w)v.push(w)
return new B.i2(d.a4q(v),x.X).hl(0)},
$S:0}
A.czZ.prototype={
$1(d){return B.e(d.h(0,1))+B.e(d.h(0,2))},
$S:0}
A.cA_.prototype={
$1(d){return"0."+B.e(d.h(0,1))},
$S:0}
A.cA0.prototype={
$1(d){return B.e(d.h(0,1))+".0"+B.e(d.h(0,2))},
$S:0}
A.cA1.prototype={
$1(d){return B.e(d.h(0,1))+this.a.a},
$S:0}
A.aGG.prototype={
$2(d,e){return e.length-d.length},
$S:63}
A.aGN.prototype={
$1(d){var w,v,u,t,s
if(d.h(0,2)==null&&d.h(0,3)==null){w=d.h(0,0)
w.toString
return w}if($.awR().h(0,d.h(0,4).toLowerCase())!=null){w=d.h(0,4)
w.toString
w=!E.EM(w)}else w=!0
if(w){w=d.h(0,0)
w.toString
return w}v=d.h(0,3)==null?0:A.d5S(d.h(0,3))
u=d.h(0,5)==null?0:A.d5S(d.h(0,5))
if(v==null||u==null){w=d.h(0,0)
w.toString
return w}if(d.h(0,2)==null)t=0
else if(d.h(0,1).toLowerCase()==="a")t=1
else{w=D.qc.h(0,d.h(0,1).toLowerCase())
w.toString
t=w}s=u===0?"":" "+C.c.bU(B.e(u),2,"0")
return""+(t*100+v)+" "+B.e(d.h(0,4))+s},
$S:0}
A.aGO.prototype={
$1(d){return B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.aGU.prototype={
$3(d,e,f){var w,v,u=$.awS().h(0,f.toLowerCase())
u.toString
w=A.d5Q(e)
this.a.push(new B.d(w,u))
v=$.dhU()
if(v.b.test(f)){u=d.h(0,0)
u.toString}else u=A.d5R(w,u)
return u},
$S:1272}
A.aGP.prototype={
$1(d){var w,v=d.h(0,2)
v.toString
w=d.h(0,1)
w.toString
return this.a.$3(d,v,w)},
$S:0}
A.aGQ.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
w=d.h(0,2)
w.toString
return this.a.$3(d,v,w)},
$S:0}
A.aGR.prototype={
$1(d){var w,v,u,t=d.h(0,2).toLowerCase(),s=A.cUj(t)
s.toString
if(!E.EM(t)){s=d.h(0,0)
s.toString
return s}w=!1
if(s==="GBP")if(C.c.ab(t,"pound")){w=$.dhV()
v=C.c.a7(this.a.a,d.gbk())
w=w.b.test(v)}if(w){s=d.h(0,0)
s.toString
return s}w=d.h(0,1)
w.toString
w=A.d5Q(w)
v=d.h(0,3)
v=B.aY(v==null?"":v,null)
u=w+(v==null?0:v)
this.b.push(new B.d(u,s))
if($.awR().ac(t)||d.h(0,3)!=null)s=A.d5R(u,s)
else{s=d.h(0,0)
s.toString}return s},
$S:0}
A.aGS.prototype={
$1(d){var w=d.h(0,1)
w.toString
this.a.push(new B.d(B.ar(w,null),"CHF"))
return B.e(d.h(0,1))+" cents"},
$S:0}
A.aGT.prototype={
$1(d){var w=E.wQ(d.b),v=$.q5
if(v.length===0)v=$.hb
return w.a===v},
$S:102}
A.aGK.prototype={
$1(d){var w=this.a
return d.a===w.a&&d.c===w.c&&d.x==w.x},
$S:2}
A.aGL.prototype={
$1(d){return d.a===Math.abs(this.a.a)},
$S:102}
A.aGM.prototype={
$1(d){return d.b},
$S:1273}
A.aGH.prototype={
$1(d){return d.a===this.a},
$S:102}
A.aGI.prototype={
$1(d){return d.ch==null},
$S:2}
A.aGJ.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:32}
A.c5i.prototype={
$1(d){var w=this.a
return A.zC(w.a,w.b,d,w.d).iU()},
$S:1274}
A.c5g.prototype={
$1(d){return this.a.fe(C.b.j_(A.cT(d).a,new A.c5h()),D.cl)},
$S:79}
A.c5h.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c5j.prototype={
$1(d){return C.h.ao(d/100,2)},
$S:42}
A.c5c.prototype={
$1(d){var w,v=A.cT(d)
A.a1V(v,this.a.d,!1)
w=v.a
w=B.a3(new B.n(w,new A.c5d(),B.z(w).i("n<1>")))
return w==null?null:w.w},
$S:263}
A.c5d.prototype={
$1(d){return d.a===D.dN},
$S:z+0}
A.c5b.prototype={
$3(d,e,f){var w,v,u,t,s=this.b.$1(e)
if(s==null)s=0
w=this.a
v=w.gr3()
u=d.d
t=C.e.a6(v.dm(B.ak(B.K(u),B.V(u),B.ab(u),0,0,0,0)).a,864e8)
if(s===7&&t>0&&t<7)s=0
v=d.aT()
v.db=null
v.oP(s,w.d)
f.push(v)},
$S:1275}
A.c59.prototype={
$1(d){return d.e},
$S:2}
A.c5e.prototype={
$1(d){return A.da(A.cT(d).a).length!==0},
$S:3}
A.c5f.prototype={
$1(d){var w,v=B.c([],x.s)
for(w=this.a,w=J.Z(A.zC(w.a,B.c([],x.R),d,w.d).iU().b);w.k();)v.push(w.gu().c)
return v},
$S:247}
A.c5a.prototype={
$1(d){var w=d.b
return w.length!==0&&this.a[d.a]===w},
$S:102}
A.c64.prototype={
$1(d){return this.a.fe(C.b.j_(A.cT(d).a,new A.c65()),D.cl)},
$S:79}
A.c65.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c5U.prototype={
$1(d){return d!==this.a&&d.e},
$S:2}
A.c5V.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c5Z.prototype={
$1(d){return J.bJ(d,new A.c60()).cb(0,0,new A.c61(),x.S)},
$S:108}
A.c60.prototype={
$1(d){return d.e},
$S:2}
A.c61.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:32}
A.c3Z.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c4_.prototype={
$1(d){var w=d.b
return"both "+B.e(w[1])+", both "+B.e(w[2])},
$S:0}
A.c67.prototype={
$1(d){return d.e},
$S:2}
A.c68.prototype={
$1(d){return B.e(d.h(0,1))+", "},
$S:0}
A.c69.prototype={
$1(d){var w=d.b
return B.e(w[1])+B.e(w[2])+" on the "+B.e(w[3])+" of every month"},
$S:0}
A.c6a.prototype={
$1(d){return d.e},
$S:2}
A.c6b.prototype={
$1(d){return!d.at&&d.y==this.a.y},
$S:2}
A.c2Q.prototype={
$1(d){return d.e},
$S:2}
A.c2R.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c48.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.c49.prototype={
$2(d,e){return B.c([C.b.kO(e,new A.c46())],x.U)},
$S:z+1}
A.c46.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c4a.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.c4c.prototype={
$2(d,e){var w=B.b("\\b(?:between|by|into|among)$",!0,!1),v=C.c.W(C.c.O(this.a.gc_(),0,d.b.index))
return w.b.test(v)?null:B.c([],x.U)},
$S:z+2}
A.c4d.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.c4e.prototype={
$2(d,e){var w
if(!C.b.gG(e).f){w=d.b[1]
w.toString
w=B.ar(w,null)>12}else w=!0
return w?null:B.c([],x.U)},
$S:z+2}
A.c4f.prototype={
$2(d,e){var w,v,u,t=null,s=this.a,r=s.a
if(new B.n(r,new A.c41(),B.z(r).i("n<1>")).gt(0)<=1||C.b.gG(e).f||C.b.gG(e).a!==D.a_)return t
r=s.a
if(!B.b9(r,C.b.by(r,C.b.gG(e))+1,t,B.z(r).c).A(0,new A.c42())){r=C.b.gG(e).e
r=(r==null?0:r)>99}else r=!1
if(r)return t
if(C.b.gE(e).c==="bus"||C.b.gE(e).c==="flight"){r=s.a
r=B.b9(r,C.b.by(r,C.b.gG(e))+1,t,B.z(r).c).a5K(0,new A.c43())
w=B.x(r,r.$ti.i("w.E"))
if(C.b.A(w,new A.c44())||A.da(w).length!==0)return t
v=C.b.by(s.a,C.b.gE(e))
u=v>0?s.a[v-1]:t
if(u!=null){s=u.a
s=s===D.a_||s===D.bW||u.c==="and"}else s=!1
if(s)return t}s=new B.au(e,new A.c45(),B.z(e).i("au<1,i>")).aa(0," ")
if(A.LO(C.b.gE(e).c)!=null||C.b.gE(e).c==="iphone"||C.b.gE(e).c==="ps"||C.b.gE(e).c==="galaxy"||C.b.gE(e).c==="ipad")r=C.b.gE(e).c==="ps"?"playstation":C.b.gE(e).c
else r="number_name"
return B.c([A.oM(s,r)],x.U)},
$S:z+2}
A.c41.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c42.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c43.prototype={
$1(d){return d.a!==D.a_},
$S:z+0}
A.c44.prototype={
$1(d){return d.a===D.bW||d.c==="and"},
$S:z+0}
A.c45.prototype={
$1(d){return d.b},
$S:z+4}
A.c4G.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
t.toString
if($.j_().j(0,t)||!this.b.j(0,t))return null
if(!(J.de(this.a.b,new A.c4E(t))||A.LO(t)!=null))return null
t=this.c
w=C.c.W(C.c.a7(t.gc_(),d.gbk()))
v=C.c.W(C.c.O(t.gc_(),0,u.index))
u=w.length===0
if(u&&v.length===0)return null
t=B.c([],x.U)
if(!u)t.push(D.akB)
return t},
$S:z+2}
A.c4E.prototype={
$1(d){return d.e&&A.Ly(d).j(0,this.a)},
$S:2}
A.c54.prototype={
$2(d,e){var w,v,u,t,s,r,q=null,p=d.b[1]
p.toString
w=B.ar(p,q)
v=C.b.kO(e,new A.c52())
if(w<2||w>30)return q
p=B.z(e).i("n<1>")
p=B.x(new B.n(e,new A.c53(),p),p.i("w.E"))
p=B.c([new A.by(D.a_,v.b,"",this.a.fe(v,p)*w,q,!0,!0,0,q,!1,q,!1)],x.U)
for(u=e.length,t=0;t<e.length;e.length===u||(0,B.o)(e),++t){s=e[t]
if(s.a===D.ak){r=B.b("^(?:at|for|each|apiece)$",!0,!1)
r=!r.b.test(s.c)}else r=!1
if(r)p.push(s)}return p},
$S:z+2}
A.c52.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c53.prototype={
$1(d){return d.a===D.ak},
$S:z+0}
A.c55.prototype={
$2(d,e){return B.c([C.b.gE(e)],x.U)},
$S:z+1}
A.c56.prototype={
$2(d,e){var w,v,u=null,t=d.b,s=t[1]
if(s==null){t=t[3]
t.toString}else t=s
w=B.ar(t,u)
v=C.b.kO(e,new A.c51())
return B.c([new A.by(D.a_,v.b,"",this.a.fe(v,D.cl)*w,u,!0,!0,0,u,!1,u,!1)],x.U)},
$S:z+1}
A.c51.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c57.prototype={
$1(d){var w,v
if(d.a===D.ak){w=d.c
v=$.j_().j(0,w)
w=!v&&C.c.bI(w,"s")}else w=!1
return w},
$S:z+0}
A.c58.prototype={
$1(d){return J.q(B.a3(d.e.a),"eat")},
$S:z+3}
A.c4r.prototype={
$1(d){return d.e},
$S:2}
A.c4s.prototype={
$2(d,e){var w=null,v=d.b,u=B.b9(e,e.length-v[1].split(" ").length,w,B.z(e).c),t=new B.au(u,new A.c4k(),u.$ti.i("au<aK.E,i>")).aa(0," ")
if($.j_().j(0,v[1])||C.b.A(e,new A.c4l()))v=w
else{v=v[1]
v.toString
v=B.c([new A.by(D.dO,t,v,0,w,!1,!1,0,w,!1,w,!0)],x.U)}return v},
$S:z+2}
A.c4k.prototype={
$1(d){return d.b},
$S:z+4}
A.c4l.prototype={
$1(d){return d.a!==D.ak},
$S:z+0}
A.c4t.prototype={
$2(d,e){return B.c([D.aky],x.U)},
$S:z+1}
A.c4A.prototype={
$4$own(d,e,f,g){var w,v,u=null,t=C.c.F(C.c.W(f==null?"":f),B.b("^(?:a|an|the|my|our|new) ",!0,!1),""),s=B.b("^(?:a|an|the|my|this|that|one)$",!0,!1)
if(s.b.test(t))return u
w=new B.au(e,new A.c4C(),B.z(e).i("au<1,i>")).aa(0," ")
s=t.length
if(s!==0){v=C.c.nt(w.toLowerCase(),t)
if(v>=0)t=C.c.O(w,v,v+s)}return new A.by(D.dO,t,t,0,u,!1,!1,0,u,!1,u,g)},
$S:z+15}
A.c4C.prototype={
$1(d){return d.b},
$S:z+4}
A.c4n.prototype={
$2(d,e){var w,v,u,t=d.b,s=C.c.oK(C.c.O(e,0,t.index)),r=C.c.a7(e,d.gbk()),q=B.b("\\d",!0,!1),p=q.b.test(s)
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
$S:479}
A.c4p.prototype={
$2(d,e){var w=this.a
return w.bS(d,new A.c4q(w,e,this.b,this.c))},
$S:1277}
A.c4q.prototype={
$2(d,e){var w,v,u,t=this,s=null,r=t.a.gc_(),q=d.b,p=q[t.b],o=t.c.$2(d,r),n=p==null?s:B.c(C.c.W(p).split(" "),x.s)
if(n==null)n=C.n
w=!1
if(n.length===2){v=d.gbk()
u=q.index
q=q[0]
if(v===u+q.length){q=q
q.toString
q=C.c.oK(q)
p.toString
if(C.c.bI(q,C.c.W(p)))if(A.LO(n[1])!=null){q=B.b("\\d",!0,!1)
u=C.c.O(r,0,u)
if(q.b.test(u)){q=B.b("^ ?\\$?\\d",!0,!1)
w=C.c.a7(r,d.gbk())
q=q.b.test(w)}else q=w}else q=w
else q=w}else q=w}else q=w
if(q)return B.c([new A.by(D.dO,e[e.length-2].b,n[0],0,s,!1,!1,0,s,!1,s,!1),C.b.gG(e)],x.U)
q=B.c([],x.U)
w=t.d.$4$own(d,e,p,o)
if(w!=null)q.push(w)
return q},
$S:z+1}
A.c4u.prototype={
$2(d,e){var w=B.c([],x.U),v=d.b,u=v[1]
v=u==null?v[2]:u
v=this.a.$4$own(d,e,v,!1)
if(v!=null)w.push(v)
return w},
$S:z+1}
A.c4v.prototype={
$2(d,e){return B.c([new A.by(D.dO,C.b.gE(e).b,C.b.gE(e).c,0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c4w.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.c3R.prototype={
$2(d,e){return C.b.aZ(e,0,e.length-1)},
$S:z+1}
A.c3S.prototype={
$2(d,e){var w,v,u=null,t=e.length
for(;;){if(t>0){w=B.b("^(?:it|was|that)$",!0,!1)
v=e[t-1]
w=w.b.test(v.c)}else w=!1
if(!w)break;--t}if(t===0)return u
w=B.z(e).c
v=B.b9(e,0,B.d4(t,"count",x.S),w)
v=B.c([new A.by(D.fk,new B.au(v,new A.c3Q(),v.$ti.i("au<aK.E,i>")).aa(0," "),"!!",0,u,!1,!1,0,u,!1,u,!1)],x.U)
C.b.C(v,B.b9(e,t,u,w))
return v},
$S:z+2}
A.c3Q.prototype={
$1(d){return d.b},
$S:z+4}
A.c3T.prototype={
$2(d,e){return B.c([new A.by(D.fk,new B.au(e,new A.c3P(),B.z(e).i("au<1,i>")).aa(0," "),"!",0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c3P.prototype={
$1(d){return d.b},
$S:z+4}
A.c3U.prototype={
$2(d,e){return B.c([new A.by(D.fk,"",C.b.A(e,new A.c3O())?"!!":"!",0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c3O.prototype={
$1(d){return d.c==="!!"},
$S:z+0}
A.c37.prototype={
$1(d){var w,v=d.c
if(this.a.j(0,v)){w=B.b("^(?:delete|remove|cancel|keep)$",!0,!1)
v=!w.b.test(v)}else v=!1
return v},
$S:z+0}
A.c38.prototype={
$1(d){var w=d.a
return w===D.ak||w===D.fk},
$S:z+0}
A.c39.prototype={
$1(d){var w,v=d.c
if(!this.a.j(0,v)){w=B.b("^(?:delete|remove|cancel|keep)$",!0,!1)
v=w.b.test(v)}else v=!0
return v},
$S:z+0}
A.c3k.prototype={
$1(d){return d.glB()},
$S:z+4}
A.c3l.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.dO)if(w!==D.bW)w=w===D.ak&&$.j_().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.c3m.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c3n.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c3p.prototype={
$1(d){var w=d.a
if(w!==D.dN)w=w===D.y2&&!C.b.A(this.a,new A.c36())
else w=!0
return w},
$S:z+0}
A.c36.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c3o.prototype={
$1(d){return d.a===D.bW},
$S:z+0}
A.c3q.prototype={
$1(d){return!d.e},
$S:2}
A.c4R.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c4S.prototype={
$1(d){var w=$.cSI()
return!w.b.test(d.c)},
$S:z+0}
A.c4T.prototype={
$1(d){return d.z!=null||d.a===D.dO},
$S:z+0}
A.c4U.prototype={
$1(d){var w
if(d.a!==D.bW){w=d.c
w=w==="and"||w==="then"}else w=!0
return w},
$S:z+0}
A.c2U.prototype={
$1(d){return!C.b.j(this.a,d)},
$S:z+0}
A.c2V.prototype={
$1(d){return d.a===D.dO},
$S:z+0}
A.c2W.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.dN)if(w!==D.bW)w=w===D.ak&&$.j_().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.c2Y.prototype={
$1(d){return d.a===D.dN},
$S:z+0}
A.c2Z.prototype={
$1(d){return d.b.toLowerCase()===this.a.c},
$S:6}
A.c40.prototype={
$1(d){return d==="and"||d==="&"?d:A.ld(d)},
$S:22}
A.c5w.prototype={
$1(d){return d.a===D.dN},
$S:z+0}
A.c5x.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c5y.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.c5l.prototype={
$1(d){return C.b.A(this.a,new A.c5m(d))},
$S:20}
A.c5m.prototype={
$1(d){var w=this.a,v=d.a
return w>v&&w<v+d.b},
$S:z+3}
A.c5n.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=new A.c5u(),j=k.$1(d),i=k.$1(e)
if(j+i===0)w=0+(C.b.A(d,new A.c5o())||C.b.A(e,new A.c5p())?2.5:4)
else w=0
v=A.da(d)
u=A.da(e)
if(v.length!==0&&u.length!==0){if(e.length!==0){t=$.a2F()
s=C.b.gE(e)
r=t.b.test(s.c)}else r=!1
t=C.b.A(v,new A.c5q())
s=C.b.A(u,new A.c5r())
if(r)t=t!==s?0.4:1.5
else t=3
w+=t}else if(j>0&&i>0){if(e.length!==0){t=$.a2F()
s=C.b.gE(e)
t=t.b.test(s.c)}else t=!1
w+=t?0.3:1.2}for(t=[v,u],s=t.length,q=0;q<s;++q)if(C.b.aV(t[q],new A.c5s()).gt(0)>1)w+=1.5
for(t=[d,e],s=t.length,q=0;q<s;++q){p=t[q]
for(o=0;o<p.length;++o){n=p[o]
if(n.a!==D.bW){n=n.c
m=n==="and"||n==="then"}else m=!0
if(m&&k.$1(C.b.aZ(p,0,o))>0&&k.$1(C.b.dE(p,o))>0){n=p[o].c
if(n===".")n=2
else n=n===","?0.9:0.7
w+=n}}}l=B.aB(new B.n(d,new A.c5t(),B.z(d).i("n<1>")))
if(l!=null){t=$.cSP()
s=l.c
t=t.b.test(s)&&j===0&&i===0}else t=!1
return t?w+1:w},
$S:z+16}
A.c5u.prototype={
$1(d){var w=A.uP(d).length
return w+(J.de(d,new A.c5v())?1:0)},
$S:z+17}
A.c5v.prototype={
$1(d){return d.z!=null||d.a===D.dO},
$S:z+0}
A.c5o.prototype={
$1(d){return d.a===D.dN},
$S:z+0}
A.c5p.prototype={
$1(d){return d.a===D.dN},
$S:z+0}
A.c5q.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c5r.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c5s.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c5t.prototype={
$1(d){return d.a!==D.bW},
$S:z+0}
A.c5k.prototype={
$3(d,e,f){var w,v,u,t=this.a.$1(e+f)?6:0,s=f<d.length?d[f]:null,r=f>0,q=r?d[f-1]:null,p=s!=null
if(p)if(s.a!==D.bW){w=s.c
w=w==="and"||w==="then"||w==="also"||w==="plus"}else w=!0
else w=!1
if(w){w=s.c
if(w===".")w=2.5
else w=w===","?1.6:1.3
t-=w}w=!1
if(p)if(s.a===D.dO)w=(q==null?null:q.a)!==D.bW
if(w)t+=3
w=q!=null
if(w)v=q.a===D.bW||q.c==="and"
else v=!1
if(v)t+=0.4
if(p){v=B.b("^(?:i|we|then|got|bought|spent|paid|another)$",!0,!1)
u=s.c
v=v.b.test(u)}else v=!1
if(v)t-=0.5
v=!1
if(f===0)if(d.length!==0){v=$.a2F()
u=C.b.gE(d)
v=v.b.test(u.c)}if(v)t+=2.5
if(w){v=$.a2F()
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
if(p)if(r){w=$.a2F()
v=s.c
w=w.b.test(v)&&v!=="on"}if(w)t+=0.6
if(r&&p&&s.a===D.dN&&q.a!==D.bW)t+=0.5
r=d.length
w=!1
if(r!==0)if(f===r){r=$.cSP()
w=C.b.gG(d)
r=r.b.test(w.c)}else r=w
else r=w
if(r)t+=2.5
if(p){r=$.cSP()
p=s.c
r=r.b.test(p)&&f===d.length-1}else r=!1
return r?t+2.5:t},
$S:z+18}
A.c35.prototype={
$1(d){return Math.abs(Math.log(d/this.a)/2.302585092994046)},
$S:164}
A.c3z.prototype={
$1(d){return d.a===D.ak},
$S:z+0}
A.c3A.prototype={
$1(d){return d.a===D.dN},
$S:z+0}
A.c3B.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.c3G.prototype={
$1(d){var w=d.x
w.toString
return w},
$S:z+19}
A.c3H.prototype={
$1(d){return d.e},
$S:480}
A.c3I.prototype={
$1(d){return d.a===D.dO},
$S:z+0}
A.c3J.prototype={
$1(d){var w,v
if(!d.f){w=d.b
v=this.a.b[1]
v.toString
v=w.toLowerCase()===C.c.W(v)
w=v}else w=!1
return w},
$S:6}
A.c3K.prototype={
$1(d){return d.y},
$S:z+0}
A.c5C.prototype={
$1(d){return d.a!==D.bW},
$S:z+0}
A.c5D.prototype={
$1(d){return d.b},
$S:z+4}
A.c4P.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c5P.prototype={
$1(d){return C.c.b7("@",C.c.O(this.a,0,d)).gt(0)},
$S:26}
A.c5Q.prototype={
$1(d){var w=B.b("(?:^| )(?:"+d+") @",!0,!1).q(this.a)
return w==null?null:this.b[this.c.$1(w.gbk()-1)].a},
$S:76}
A.c5S.prototype={
$1(d){var w,v=B.b("(?:^| )(?:"+d+") (?:my |the )?((?:revolut|monzo|starling|venmo|cash app|cashapp|zelle|wise|chase|n26|barclays|hsbc|lloyds|natwest|santander|halifax|nationwide|citi|citibank|wells fargo|capital one|bank of america|bofa|chime|ally|marcus|paypal|pay pal|klarna|apple pay|apple cash|google pay|skrill|bunq|vivid|piggy bank|[a-z]+ (?:account|card|fund)|savings|savings account|checking|credit card|cash))(?= |$)",!0,!1).q(this.a)
if(v==null)w=null
else{w=v.b[1]
w.toString
w="missing:"+A.ld(w)}return w},
$S:76}
A.c5E.prototype={
$1(d){return d.a===D.ak},
$S:z+0}
A.c5F.prototype={
$1(d){return d.a!==this.a},
$S:13}
A.c5G.prototype={
$1(d){return d.a!==this.a.a},
$S:13}
A.c5H.prototype={
$1(d){return d.a!==this.a},
$S:13}
A.c5I.prototype={
$1(d){return d.a!==this.a},
$S:13}
A.bEV.prototype={
$1(d){return d.e},
$S:2}
A.bEi.prototype={
$2(d,e){return C.e.bp(Math.abs(d.a),Math.abs(e.a))},
$S:147}
A.bEj.prototype={
$1(d){var w=Math.abs(d.a),v=this.a
return w===v||C.e.a6(w,100)===v},
$S:2}
A.bEk.prototype={
$1(d){return d.x!=null&&d.w!=null},
$S:2}
A.bEl.prototype={
$2(d,e){return C.e.bp(e.length,d.length)},
$S:63}
A.bEm.prototype={
$1(d){return d.a===this.a.b&&!d.f},
$S:6}
A.bEn.prototype={
$2(d,e){return C.e.bp(d.a,e.a)},
$S:1279}
A.bEz.prototype={
$1(d){return d.Q},
$S:z+0}
A.bEA.prototype={
$1(d){return d.dy},
$S:2}
A.bEB.prototype={
$1(d){return d.db!=null},
$S:2}
A.bEM.prototype={
$1(d){return d.a===D.ak},
$S:z+0}
A.bEN.prototype={
$1(d){return d.b},
$S:z+4}
A.bEO.prototype={
$1(d){return d.db!=null&&d.dx!=null},
$S:2}
A.bEP.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bEQ.prototype={
$1(d){return d!==this.a},
$S:2}
A.bER.prototype={
$1(d){return!C.b.j(this.a,d)},
$S:2}
A.bES.prototype={
$1(d){return!C.b.j(this.a.a,d)},
$S:2}
A.bET.prototype={
$1(d){return!d.e&&d.db!=null&&d.dx!=null},
$S:2}
A.bEC.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bEh.prototype={
$1(d){var w=$.cSI()
return!w.b.test(d.c)},
$S:z+0}
A.bDW.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bDX.prototype={
$1(d){return d.a===D.dN},
$S:z+0}
A.bDY.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.bE7.prototype={
$1(d){return d.a===D.iK},
$S:z+0}
A.bE8.prototype={
$1(d){return d.a===D.iK},
$S:z+0}
A.bE9.prototype={
$1(d){return d.a===D.dO},
$S:z+0}
A.bEa.prototype={
$1(d){return d.at},
$S:2}
A.bEb.prototype={
$1(d){return d.c},
$S:z+4}
A.bEc.prototype={
$1(d){return d.e.c},
$S:z+3}
A.bEd.prototype={
$1(d){return A.ld(d.c)},
$S:z+4}
A.bEv.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bEw.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bGI.prototype={
$2(d,e){var w,v=B.c([],x.U),u=d.b,t=u[1],s=["the",(t==null?u[2]:t)==="top"?"first":"last","one"],r=s.length,q=0
for(;q<r;++q){w=s[q]
v.push(A.oM(w,w))}return v},
$S:z+1}
A.bGJ.prototype={
$1(d){return!d.e&&A.Ly(d).j(0,this.a.b[1])},
$S:2}
A.bGK.prototype={
$1(d){return d.e},
$S:2}
A.bGV.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bH2.prototype={
$1(d){return d.dy},
$S:2}
A.bHa.prototype={
$1(d){var w=this.a.rJ(d)
return w==null?null:B.aB(w.a)},
$S:148}
A.bHc.prototype={
$1(d){var w=B.b("^(?:that|it|this|them|those)?$",!0,!1),v=C.c.W(d)
return w.b.test(v)},
$S:3}
A.bH9.prototype={
$2(d,e){this.a.p5(d)
J.rn(d,e)
this.b.r.C(0,d)
return!0},
$S:1280}
A.bH3.prototype={
$1(d){return d.c==="as"},
$S:z+0}
A.bH4.prototype={
$1(d){return d.bq(this.a)},
$S:9}
A.bHb.prototype={
$1(d){return this.a.fe(this.b,this.c.mm(d))},
$S:1281}
A.bH5.prototype={
$1(d){return d.bq(this.a.$1(d))},
$S:9}
A.bH6.prototype={
$1(d){var w=this
if(w.a)d.go=w.b-w.c
d.bq(w.b)},
$S:9}
A.bH7.prototype={
$1(d){return d.bq(Math.abs(d.a)-this.a)},
$S:9}
A.bH8.prototype={
$1(d){return d.bq(Math.abs(d.a)-this.a)},
$S:9}
A.bGL.prototype={
$1(d){return d.a===D.ak},
$S:z+0}
A.bGM.prototype={
$1(d){return d.bq(Math.abs(d.a)-this.a)},
$S:9}
A.bGN.prototype={
$1(d){return d.bq(Math.abs(d.a)+this.a)},
$S:9}
A.bGO.prototype={
$1(d){return d.bq(this.a.$1(d))},
$S:9}
A.bGP.prototype={
$1(d){var w=d.a,v=this.a.e
v.toString
return d.bq(Math.abs(w)*v)},
$S:9}
A.bGQ.prototype={
$1(d){return d.bq(Math.abs(d.a)-this.a.fe(this.b,D.cl))},
$S:9}
A.bGR.prototype={
$1(d){var w=Math.abs(d.a),v=C.h.a8(w*this.a/100),u=this.b
if(u&&C.c.j(this.c,"tip"))d.go=v
d.bq(w+(u?v:-v))},
$S:9}
A.bGS.prototype={
$1(d){return d.bq(C.h.a8(Math.abs(d.a)*(100-this.a)/100))},
$S:9}
A.bGT.prototype={
$1(d){return d.bq(Math.abs(d.a)*this.a)},
$S:9}
A.bGU.prototype={
$1(d){return d.bq(this.a.$1(d))},
$S:9}
A.bGW.prototype={
$1(d){var w=this.a
d.go=w-Math.abs(d.a)
d.bq(w)},
$S:9}
A.bGX.prototype={
$1(d){return d.bq(Math.abs(d.a)-this.a)},
$S:9}
A.bGY.prototype={
$1(d){return Math.abs(d.a)===this.a.fe(this.b[0],this.c.mm(d))},
$S:2}
A.bGZ.prototype={
$1(d){return d.bq(this.a.fe(this.b[1],this.c.mm(d)))},
$S:9}
A.bH_.prototype={
$1(d){return C.e.a6(Math.abs(d.a),100)===this.a[0].e},
$S:2}
A.bH0.prototype={
$1(d){var w=this.a[1].e
w.toString
return d.bq(w*100+C.e.S(Math.abs(d.a),100))},
$S:9}
A.bH1.prototype={
$1(d){var w=this.b.h(0,d)
w.toString
return d.bq(this.a.fe(w,this.c.mm(d)))},
$S:9}
A.bHE.prototype={
$1(d){var w,v=C.b.hO(this.a,d)
if(v<0||v>3)return null
w=D.Ob[v]
return B.c([D.uJ,A.oM(w,w),D.Fm],x.U)},
$S:z+20}
A.bHw.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
if(t==null){u=u[2]
u.toString}else u=t
w=A.cT(u)
u=this.a
A.a1V(w,u.d,!1)
t=w.a
t=B.a3(new B.n(t,new A.bHu(),B.z(t).i("n<1>")))
v=t==null?null:t.w
if(v==null)return null
return this.b.$1(new A.bHv(u,v))},
$S:z+2}
A.bHu.prototype={
$1(d){return d.a===D.dN},
$S:z+0}
A.bHv.prototype={
$1(d){var w=this.a.gr3(),v=d.d
return C.e.a6(w.dm(B.ak(B.K(v),B.V(v),B.ab(v),0,0,0,0)).a,864e8)===this.b},
$S:2}
A.bHx.prototype={
$2(d,e){var w,v=d.b,u=v[1]
if(u==null){v=v[2]
v.toString}else v=u
w=this.a.a.qT(v)
return w==null?null:this.b.$1(new A.bHt(w))},
$S:z+2}
A.bHt.prototype={
$1(d){return d.ax===this.a},
$S:2}
A.bHy.prototype={
$1(d){return d.dx!=null},
$S:2}
A.bHz.prototype={
$1(d){return d.c==="the"},
$S:z+0}
A.bHA.prototype={
$2(d,e){return this.a.length===2?D.deG:D.cHq},
$S:z+1}
A.bHB.prototype={
$2(d,e){return B.c([e[0],e[1],D.Fl],x.U)},
$S:z+1}
A.bHC.prototype={
$2(d,e){var w=this.a,v=C.b.hO(w,new A.bHs(d)),u=v+(d.b[1]==="before"?-1:1)
if(v<0||u<0||u>=w.length||u>3)return null
w=D.Ob[u]
return B.c([D.uJ,A.oM(w,w),D.Fm],x.U)},
$S:z+2}
A.bHs.prototype={
$1(d){return A.Ly(d).j(0,this.a.b[2])},
$S:2}
A.bHD.prototype={
$2(d,e){var w=C.b.hO(e,new A.bHr()),v=B.c([C.b.gE(e)],x.U)
C.b.C(v,C.b.dE(e,w))
v.push(D.Fn)
C.b.C(v,C.b.aZ(e,2,w))
return v},
$S:z+1}
A.bHr.prototype={
$1(d){var w=d.c
return w==="was"||w==="were"},
$S:z+0}
A.bGH.prototype={
$1(d){var w,v=d==null?null:this.a.rJ(d),u=!1
if(v!=null)if(v.b==="ref"){w=v.a
if(w.length===1){u=C.b.gT(w)
u=!(u.x!=null&&u.w!=null)}}return u?C.b.gT(v.a):null},
$S:1282}
A.bGq.prototype={
$1(d){return d.e=!1},
$S:9}
A.bGr.prototype={
$1(d){return d.bq(C.h.f_(Math.abs(d.a)/100)*100)},
$S:9}
A.bGs.prototype={
$1(d){return d.e=!1},
$S:9}
A.bGz.prototype={
$1(d){return d.bq(d===this.a?this.b:this.c)},
$S:9}
A.bGA.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)&&Math.abs(d.a)===this.a.fe(this.b[0],this.c.mm(d))
else w=!1
return w},
$S:2}
A.bGB.prototype={
$1(d){return d.bq(this.a.fe(this.b[1],this.c.mm(d)))},
$S:9}
A.bGC.prototype={
$1(d){return d.bq(this.a.fe(this.b,this.c.mm(d)))},
$S:9}
A.bGD.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.bGE.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:32}
A.bGF.prototype={
$1(d){return d.bq(this.a)},
$S:9}
A.bGG.prototype={
$1(d){return d.bq(Math.abs(d.a)*this.a)},
$S:9}
A.bGt.prototype={
$1(d){return Math.abs(d.a)<=this.a},
$S:2}
A.bGu.prototype={
$1(d){var w=d.a,v=this.b
v=this.a?v:-v
return d.bq(Math.abs(w)+v)},
$S:9}
A.bGv.prototype={
$1(d){return d.bq(C.h.a8(Math.abs(d.a)/this.a))},
$S:9}
A.bGw.prototype={
$1(d){return d.bq(C.h.a8(Math.abs(d.a)/this.a))},
$S:9}
A.bGx.prototype={
$1(d){var w=this.a
d.go=w-this.b
d.bq(w)},
$S:9}
A.bGy.prototype={
$1(d){var w,v=this,u=B.b("\\btip\\b",!0,!1)
if(u.b.test(v.a))d.go=v.b
u=d.a
w=v.b
if(v.c!=null)w=-w
d.bq(Math.abs(u)+w)},
$S:9}
A.bHd.prototype={
$1(d){return!(d.x!=null&&d.w!=null)},
$S:2}
A.bHe.prototype={
$1(d){d.fA(this.a.a)
d.y=null
return d},
$S:9}
A.bHf.prototype={
$1(d){var w=B.b("^(?:at|for|on|with)$",!0,!1)
return w.b.test(d.c)},
$S:z+0}
A.bHj.prototype={
$1(d){return d.a===D.dN},
$S:z+0}
A.bHk.prototype={
$1(d){return d.e=!1},
$S:9}
A.bHl.prototype={
$1(d){return!(d.x!=null&&d.w!=null)},
$S:2}
A.bHm.prototype={
$1(d){return d.e=!1},
$S:9}
A.bHn.prototype={
$1(d){return d.e=!1},
$S:9}
A.bHo.prototype={
$1(d){return d.e=!1},
$S:9}
A.bHp.prototype={
$1(d){var w=this.a
d.z=w.z
d.d=w.d},
$S:9}
A.bHq.prototype={
$1(d){return!(d.x!=null&&d.w!=null)&&!d.at},
$S:2}
A.bHg.prototype={
$2(d,e){return d+e.a},
$S:32}
A.bHh.prototype={
$1(d){var w
if(d!==C.b.gE(this.a))d.e=!1
else{d.a=this.b
w=this.c
if(w.length!==0)d.c=A.ld(w)}},
$S:9}
A.bHi.prototype={
$1(d){return d.bq(d===this.a?this.b:this.c)},
$S:9}
A.bHW.prototype={
$2(d,e){return new A.by(D.a_,d.b,"",e,null,!0,!0,0,null,!1,null,!1)},
$S:z+21}
A.bHX.prototype={
$1(d){var w=this.b.a,v=B.z(w).i("n<1>")
w=B.x(new B.n(w,new A.bHY(),v),v.i("w.E"))
return this.a.fe(d,w)},
$S:z+22}
A.bHY.prototype={
$1(d){return d.a===D.ak},
$S:z+0}
A.bHK.prototype={
$2(d,e){return B.c([C.b.gE(e)],x.U)},
$S:z+1}
A.bHL.prototype={
$2(d,e){return B.c([C.b.gE(e)],x.U)},
$S:z+1}
A.bHM.prototype={
$2(d,e){var w,v=d.b[2]
v.toString
w=B.ar(v,null)
return w>1&&!C.b.gG(e).f?B.c([this.a.$2(C.b.gE(e),this.b.$1(C.b.gE(e))*w)],x.U):null},
$S:z+2}
A.bHO.prototype={
$2(d,e){var w,v=this.a.$1(C.b.gE(e)),u=d.b,t=u[3]
t.toString
w=B.ar(t,null)
t=C.b.gE(e)
return B.c([this.b.$2(t,C.h.a8(v*(u[2]==="plus"?100+w:100-w)/100))],x.U)},
$S:z+1}
A.bHP.prototype={
$2(d,e){var w=B.z(e).i("n<1>"),v=B.x(new B.n(e,new A.bHJ(),w),w.i("w.E")),u=this.a.$1(C.b.gE(v))-this.b.fe(C.b.gG(v),D.cl)
return u>0?B.c([this.c.$2(C.b.gE(v),u)],x.U):null},
$S:z+2}
A.bHJ.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bHQ.prototype={
$2(d,e){var w,v=B.z(e).i("n<1>"),u=B.x(new B.n(e,new A.bHI(),v),v.i("w.E"))
v=d.b[2]
v.toString
w=B.ar(v,null)
return w>1?B.c([this.a.$2(C.b.gE(u),this.b.$1(C.b.gE(u))*w)],x.U):null},
$S:z+2}
A.bHI.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bHR.prototype={
$2(d,e){var w=C.b.kO(e,new A.bHH()),v=C.b.gE(e),u=this.b.fe(C.b.gE(e),D.cl),t=d.b[3]
t.toString
t=B.c([this.a.$2(v,u*B.ar(t,null))],x.U)
if(w===C.b.gE(e))t.push(w)
return t},
$S:z+1}
A.bHH.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bHS.prototype={
$2(d,e){var w,v,u,t,s,r,q=d.b,p=q[1]
p.toString
w=B.ar(p,null)
p=!0
if(w>=2)if(!C.b.gE(e).f){p=B.b("s ",!0,!1)
v=q[2]
v.toString
p=!p.b.test(v)}if(p)return null
u=C.b.kO(e,new A.bHG())
if(u!==C.b.gE(e)){p=B.b("\\b(?:and|for|from)\\b",!0,!1)
q=q[2]
q.toString
q=p.b.test(q)}else q=!0
if(q)return null
q=B.c([],x.U)
for(p=C.b.aZ(e,1,e.length-1),v=p.length,t=0;t<p.length;p.length===v||(0,B.o)(p),++t){s=p[t]
if(s.a===D.ak){r=s.c
r=r!=="at"&&r!=="each"}else r=!1
if(r)q.push(s)}q.push(this.a.$2(u,this.b.$1(u)*w))
return q},
$S:z+2}
A.bHG.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bHT.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bHU.prototype={
$2(d,e){var w=B.b("\\bback\\b|\\bowes? me\\b",!0,!1),v=d.b[0]
v.toString
if(!w.b.test(v))return null
this.a.a=C.b.kO(e,new A.bHF())
return B.c([],x.U)},
$S:z+2}
A.bHF.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bHV.prototype={
$2(d,e){var w=this,v=w.a.$1(C.b.gE(e))-w.b.fe(w.c,D.cl)
return v>0?B.c([w.d.$2(C.b.gE(e),v)],x.U):null},
$S:z+2}
A.bHN.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.aHE.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aHF.prototype={
$1(d){return d.a===D.ak},
$S:z+0}
A.aHL.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.aHy.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k=B.c([],x.o),j=new A.aHz(B.H(x.N),k)
for(w=this.a.b,v=w.length,u=0;u<w.length;w.length===v||(0,B.o)(w),++u){t=w[u]
s=C.c.W(t.b.toLowerCase())
j.$2(s,t)
j.$2(s+" account",t)
j.$2(s+" pot",t)
j.$2(s+" fund",t)
if(C.c.bI(s," account"))j.$2(C.c.O(s,0,s.length-8),t)
r=C.b.gE(s.split(" "))
if(B.en(s," ",0)&&r.length>4)j.$2(r,t)
if(!B.en(s," ",0)&&s.length>6)j.$2(C.c.O(s,0,3)+" "+C.c.a7(s,3),t)}for(u=0;u<6;++u){q={}
v=D.cyn[u]
q.a=null
p=v.a
q.a=v.b
for(o=w.length,n=p!=="",m=0;m<w.length;w.length===o||(0,B.o)(w),++m){t=w[m]
l=C.c.bW(t.b.toLowerCase(),B.b("[^\\w\xe4\xf6\xfc\xdf]+",!0,!1))
if(n&&t.c===p||C.b.A(l,new A.aHw(q))){for(o=J.Z(v.c);o.k();)j.$2(o.gu(),t)
break}}}C.b.ck(k,new A.aHx())
return k},
$S:481}
A.aHz.prototype={
$2(d,e){if(d.length>1&&this.a.D(0,d))this.b.push(new B.d(d,e))},
$S:269}
A.aHw.prototype={
$1(d){return J.de(this.a.a,new A.aHv(d))},
$S:3}
A.aHv.prototype={
$1(d){var w=this.a
return d.length<4?w===d:C.c.ab(w,d)},
$S:3}
A.aHx.prototype={
$2(d,e){return C.e.bp(e.a.length,d.a.length)},
$S:482}
A.aHG.prototype={
$1(d){return d.a==="konto"},
$S:13}
A.aHH.prototype={
$1(d){return d.d},
$S:13}
A.aHA.prototype={
$1(d){return d.a==="cash"},
$S:483}
A.aHM.prototype={
$1(d){return d.a==="savings"},
$S:483}
A.aHN.prototype={
$1(d){return!d.d},
$S:13}
A.aHJ.prototype={
$1(d){var w=d.b,v=this.a.b
return w.toLowerCase()===v&&v.length>3},
$S:13}
A.aHK.prototype={
$2(d,e){var w,v=null,u=this.a,t=A.LO(u.b)!=null&&!D.eJw.j(0,u.b),s=this.b,r=C.c.oK(C.c.O(s.gc_(),0,d.b.index))
if(t){w=B.b("(?:from|to|into|onto|out of|in|with|in my|to my|from my|the|for)$",!0,!1)
w=!w.b.test(r)}else w=!1
if(w)return v
if(u.b==="account"){w=B.b("^ (?:fee|fees)",!0,!1)
s=C.c.a7(s.gc_(),d.gbk())
s=w.b.test(s)}else s=!1
if(s)return v
return B.c([new A.by(D.y2,new B.au(e,new A.aHI(),B.z(e).i("au<1,i>")).aa(0," "),"",0,v,!1,!1,0,v,!1,u.a,!1)],x.U)},
$S:z+2}
A.aHI.prototype={
$1(d){return d.b},
$S:z+4}
A.aHB.prototype={
$1(d){return d.a===D.ak},
$S:z+0}
A.aHC.prototype={
$1(d){return d.c},
$S:z+4}
A.aHD.prototype={
$1(d){return!d.f&&A.xv(d.b)===A.xv(this.a.c)},
$S:6}
A.aHt.prototype={
$1(d){var w=$.dhY()
return!w.b.test(d.c)},
$S:z+0}
A.aHu.prototype={
$1(d){return d.b},
$S:z+4}
A.bSK.prototype={
$1(d){var w=d.h(0,2)
if(w==null)w="loan"
return"paid back "+w+" "+B.e(d.h(0,1))},
$S:0}
A.bSL.prototype={
$1(d){return B.e(d.h(0,1))+" paid me back "+B.e(d.h(0,2))},
$S:0}
A.bSM.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bSX.prototype={
$1(d){return"refund bottles "+B.e(d.h(0,1))},
$S:0}
A.bT7.prototype={
$1(d){return"refund water bill "+B.e(d.h(0,1))},
$S:0}
A.bTi.prototype={
$1(d){return"earned "+B.e(d.h(0,1))+" babysitting"},
$S:0}
A.bTt.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bTu.prototype={
$1(d){var w=d.h(0,1)
w.toString
return A.da(A.cT(w).a).length!==0?"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2)):""},
$S:0}
A.bTv.prototype={
$1(d){var w,v=$.cXg
if(v!=null)if(v!==""){w=d.h(0,2)
w.toString
w=!A.bSH(v,w)
v=w}else v=!1
else v=!0
return v?"refund "+B.e(d.h(0,2))+" "+B.e(d.h(0,1)):""},
$S:0}
A.bTw.prototype={
$1(d){return"refund "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bTx.prototype={
$1(d){var w=d.h(0,1)==="class action"?"settlement":d.h(0,1)
return"refund from "+B.e(w)+" "+B.e(d.h(0,2))},
$S:0}
A.bSN.prototype={
$1(d){return"refund "+B.e(d.h(0,2))+" "+B.e(d.h(0,3))},
$S:0}
A.bSO.prototype={
$1(d){return"refund expenses "+B.e(d.h(0,1))},
$S:0}
A.bSP.prototype={
$1(d){var w=d.h(0,1)
if(w==null)w=d.h(0,3)
if(w==null)w=""
return"refund "+w+" "+B.e(d.h(0,2))},
$S:0}
A.bSQ.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bSR.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bSS.prototype={
$1(d){return"cashback "+B.e(d.h(0,1))},
$S:0}
A.bST.prototype={
$1(d){return"made "+B.e(d.h(0,1))+" in tips"},
$S:0}
A.bSU.prototype={
$1(d){return"earned "+B.e(d.h(0,2))},
$S:0}
A.bSV.prototype={
$1(d){return"sold "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bSW.prototype={
$1(d){return"sold "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bSY.prototype={
$1(d){return"sold "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bSZ.prototype={
$1(d){return B.e(d.h(0,1))+" gave me "+B.e(d.h(0,2))},
$S:0}
A.bT_.prototype={
$1(d){return"refund found "+B.e(d.h(0,1))},
$S:0}
A.bT0.prototype={
$1(d){var w,v=d.h(0,1)
if(v==null)v=d.h(0,3)
w=d.h(0,2)
if(w==null)w=d.h(0,4)
return"gave "+B.e(v)+" "+B.e(w)},
$S:0}
A.bT1.prototype={
$1(d){return"refund tax "+B.e(d.h(0,1))},
$S:0}
A.bT2.prototype={
$1(d){return"earned "+B.e(d.h(0,2))+" from "+B.e(d.h(0,1))},
$S:0}
A.bT3.prototype={
$1(d){return"earned "+B.e(d.h(0,2))+" from "+B.e(d.h(0,1))},
$S:0}
A.bT4.prototype={
$1(d){return"earned "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bT5.prototype={
$1(d){return"sold "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bT6.prototype={
$1(d){return"refund "+B.e(d.h(0,2))+" "+B.e(d.h(0,3))},
$S:0}
A.bT8.prototype={
$1(d){return B.e(d.h(0,1))+" gave me "+B.e(d.h(0,2))},
$S:0}
A.bT9.prototype={
$1(d){return B.e(d.h(0,2))+" gave me "+B.e(d.h(0,1))},
$S:0}
A.bTa.prototype={
$1(d){return"got "+B.e(d.h(0,1))+" for my birthday"},
$S:0}
A.bTb.prototype={
$1(d){return"received "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bTc.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bTd.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
v=A.bq(v)
if(d.h(0,2)==null)w=0
else{w=d.h(0,2)
w.toString
w=A.bq(w)}return"refund rent deposit "+C.h.ao(v-w,2)},
$S:0}
A.bTe.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bTf.prototype={
$1(d){var w,v=$.axl(),u=d.h(0,0)
u.toString
if(v.b.test(u)){v=d.h(0,2)
v.toString
v=A.bq(v)
u=d.h(0,3)
u.toString
u=v>A.bq(u)
v=u}else v=!1
if(v){v=d.h(0,1)
u=d.h(0,2)
u.toString
u=A.bq(u)
w=d.h(0,3)
w.toString
w=B.e(v)+" "+C.h.ao(u-A.bq(w),2)
v=w}else{v=d.h(0,0)
v.toString}return v},
$S:0}
A.bTg.prototype={
$1(d){var w=d.h(0,3)
if(w==null)w=d.h(0,1)
return"refund from "+B.e(w)+" "+B.e(d.h(0,2))},
$S:0}
A.bTh.prototype={
$1(d){var w=d.h(0,1)
w.toString
return"refund "+C.c.F(w,B.b(" (?:company|provider)",!1,!1)," bill")+" "+B.e(d.h(0,2))},
$S:0}
A.bTj.prototype={
$1(d){return"received "+B.e(d.h(0,2))+" for "+B.e(d.h(0,1))},
$S:0}
A.bTk.prototype={
$1(d){return B.e(d.h(0,2))+" gave me "+B.e(d.h(0,1))},
$S:0}
A.bTl.prototype={
$1(d){return B.e(d.h(0,1))+" paid me back "+B.e(d.h(0,2))},
$S:0}
A.bTm.prototype={
$1(d){return"made "+B.e(d.h(0,1))+" in tips"},
$S:0}
A.bTn.prototype={
$1(d){return"earned "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bTo.prototype={
$1(d){return"refund bottles "+B.e(d.h(0,1))},
$S:0}
A.bTp.prototype={
$1(d){var w=d.h(0,2)
if(w==null)w=""
return"refund "+w+" "+B.e(d.h(0,1))},
$S:0}
A.bTq.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bTr.prototype={
$1(d){var w=B.b("\\b(?:back|returned|refunded|gave|sent)\\b",!1,!1),v=d.h(0,0)
v.toString
if(w.b.test(v)){w=d.h(0,1)
w.toString
w=C.c.j(w,"down")?"payment":"rent deposit"
w="refund "+w+" "+B.e(d.h(0,2))}else{w=d.h(0,0)
w.toString}return w},
$S:0}
A.bTs.prototype={
$1(d){return B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bSI.prototype={
$1(d){var w=this.a
return C.b.A(d.e.a,w.gb4(w))},
$S:z+3}
A.bSJ.prototype={
$1(d){return C.b.j(d.e.a,"tools")},
$S:z+3}
A.bSE.prototype={
$1(d){var w=B.aG(["food","eat","groceries"],x.N)
return C.b.A(d.e.a,w.gb4(w))},
$S:z+3}
A.bTy.prototype={
$1(d){var w,v=this.a.a
switch(v){case"$1 repair":v=B.e(d.b[1])+" repair"
break
case"$1|$2":v=d.b
w=v[2]
v=w==null?"":B.e(v[1])+" "+B.e(w)+" "
break
default:break}return v},
$S:0}
A.bTz.prototype={
$1(d){var w=$.cSK()
return w.b.test(d)&&A.da(A.cT(d).a).length!==0},
$S:3}
A.bSF.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[3])+" minus "+B.e(w[2])},
$S:0}
A.bSG.prototype={
$1(d){d.toString
return A.bq(d)},
$S:1286}
A.bUR.prototype={
$1(d){return d.length!==0},
$S:3}
A.bXR.prototype={
$1(d){return!C.c.j(d.c.toLowerCase(),this.a)},
$S:2}
A.bXz.prototype={
$1(d){return d.b.toLowerCase()===this.a.toLowerCase()},
$S:6}
A.bYM.prototype={
$1(d){var w=B.b("[\\s,.]+",!1,!1)
return C.c.W(B.B(d,w," "))},
$S:22}
A.bYL.prototype={
$1(d){return this.a.$1(C.c.F(A.E1(d),$.d2e(),""))},
$S:22}
A.bYK.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
w=A.bq(u)-e
if(w>0&&e>0)v=B.e(v[1])+C.h.ao(w,2)
else{v=v[0]
v.toString}return v},
$S:1287}
A.bXS.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bXT.prototype={
$1(d){return B.e(d.b[1])+"water bill "},
$S:0}
A.bXU.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])+" "+B.e(w[3])},
$S:0}
A.bXV.prototype={
$1(d){var w=d.b,v=w[1]
if(v==null)v=""
return"birthday gift "+v+" "+B.e(w[2])},
$S:0}
A.bXW.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bXX.prototype={
$1(d){return"I "+B.e(d.b[1])+" "},
$S:0}
A.bXY.prototype={
$1(d){var w=d.b
return"got "+B.e(w[1])+" from "+B.e(w[2])+", got "+B.e(w[3])+" from "+B.e(w[4])},
$S:0}
A.bY8.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])+", "+B.e(w[3])+" "+B.e(w[4])},
$S:0}
A.bYj.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bYu.prototype={
$1(d){var w=$.d22(),v=d.b,u=v[1]
u.toString
if(w.b.test(u)){w=v[0]
w.toString}else w=B.e(v[1])+", "+B.e(v[2])
return w},
$S:0}
A.bYF.prototype={
$1(d){var w=d.b
return"refund from "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bYG.prototype={
$1(d){var w=d.b
return"refund from "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bYH.prototype={
$1(d){var w=d.b
return"paid "+B.e(w[2])+" for "+B.e(w[1])},
$S:0}
A.bYI.prototype={
$1(d){var w=d.b
return"refund "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bYJ.prototype={
$1(d){var w=d.b
return"got "+B.e(w[2])+" from "+B.e(w[1])},
$S:0}
A.bXZ.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])},
$S:0}
A.bY_.prototype={
$1(d){var w=d.b
return"earned "+B.e(w[2])+" for "+B.e(w[1])},
$S:0}
A.bY0.prototype={
$1(d){var w=d.b,v=w[1]
if(v==null){v=w[2]
v.toString}if(A.bq(v)>=70){v=w[1]
if(v==null){v=w[2]
v.toString}v=A.bq(v)<=250}else v=!1
if(v){w=w[0]
w.toString
w=C.c.F(w,B.b("boots",!1,!1),"pair of boots")}else{w=w[0]
w.toString}return w},
$S:0}
A.bY1.prototype={
$1(d){var w=d.b,v=w[1]
return"took "+B.e(v==null?w[2]:v)+" out of "},
$S:0}
A.bY2.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])},
$S:0}
A.bY3.prototype={
$1(d){var w,v=d.b,u=v[1]
u.toString
u=A.bq(u)
w=v[2]
w.toString
if(u>A.iE(w)){v=v[1]
v.toString}else{v=v[0]
v.toString}return v},
$S:0}
A.bY4.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bq(u)
w=v[1]
w.toString
if(u<A.bq(w))v=" "+B.e(v[2])
else{v=v[0]
v.toString}return v},
$S:0}
A.bY5.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bq(u)
w=v[1]
w.toString
if(u<A.bq(w))v=" "+B.e(v[2])
else{v=v[0]
v.toString}return v},
$S:0}
A.bY6.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bY7.prototype={
$1(d){var w=d.b
return"sold "+B.e(w[1])+" for "+B.e(w[2])},
$S:0}
A.bY9.prototype={
$1(d){var w=d.b,v=w[3]
return B.e(v)+" "+B.e(w[1])+", "+B.e(v)+" "+B.e(w[2])},
$S:0}
A.bYa.prototype={
$1(d){var w=d.b,v=w[1]
v.toString
if(A.da(A.cT(v).a).length!==0){v=w[2]
v.toString
v=A.da(A.cT(v).a).length!==0}else v=!1
if(v)w=B.e(w[1])+" "+B.e(w[3])+", "+B.e(w[2])+" "+B.e(w[4])
else{w=w[0]
w.toString}return w},
$S:0}
A.bYb.prototype={
$1(d){return"paid "+B.e(d.b[1])+" with tip"},
$S:0}
A.bYc.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bYd.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bYe.prototype={
$1(d){var w=d.b
return B.e(w[1])+" each for "+B.e(w[2])},
$S:0}
A.bYf.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bYg.prototype={
$1(d){var w=d.b
return B.e(w[2])+" payment "+B.e(w[1])},
$S:0}
A.bYh.prototype={
$1(d){return"and "+B.e(d.b[1])+" too"},
$S:0}
A.bYi.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+" in a new category "+B.e(v)},
$S:0}
A.bYk.prototype={
$1(d){var w=d.b
return B.e(w[1])+" minus "+B.e(w[2])},
$S:0}
A.bYl.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bq(u)
w=v[1]
w.toString
if(u>A.bq(w)){v=v[2]
v.toString}else{v=v[0]
v.toString}return v},
$S:0}
A.bYm.prototype={
$1(d){return B.e(d.b[1])+" "},
$S:0}
A.bYn.prototype={
$1(d){return"split it between "+B.e(d.b[1])},
$S:0}
A.bYo.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bYp.prototype={
$1(d){var w=d.b[1]
return w==null?"":w},
$S:0}
A.bYq.prototype={
$1(d){var w=d.h(0,1)
w.toString
return w},
$S:0}
A.bYr.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bYs.prototype={
$1(d){return B.e(d.b[1])+"at "},
$S:0}
A.bYt.prototype={
$1(d){return"that's "+B.e(d.b[1])},
$S:0}
A.bYv.prototype={
$1(d){var w=d.b,v=w[2],u=w[1]
return"gift for "+B.e(v)+" "+B.e(u)+", gift for "+B.e(w[3])+" "+B.e(u)},
$S:0}
A.bYw.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+", "+B.e(v)+" "+B.e(w[3])},
$S:0}
A.bYx.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+", "+B.e(v)+" "+B.e(w[3])},
$S:0}
A.bYy.prototype={
$1(d){var w=d.h(0,1)
w.toString
return C.h.ao(A.bq(w)/2,2)},
$S:0}
A.bYz.prototype={
$1(d){return" "+B.e(d.b[1])},
$S:0}
A.bYA.prototype={
$1(d){var w=d.b[2]
w.toString
return w},
$S:0}
A.bYB.prototype={
$1(d){return"on "+B.e(d.b[1])+" "},
$S:0}
A.bYC.prototype={
$1(d){var w=d.b
return B.e(w[1])+" me back "+B.e(w[2])},
$S:0}
A.bYD.prototype={
$1(d){var w=d.b
return"refund for "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bYE.prototype={
$1(d){var w=d.b,v=w[2]
w=w[1]
w.toString
return B.e(v)+" "+C.h.ao(A.bq(w)/2,2)},
$S:0}
A.bXQ.prototype={
$2(d,e){return d+" "+C.h.ao(e,2)},
$S:1288}
A.bXP.prototype={
$1(d){var w=this.a
return w.gSh().j(0,d)?w.j2(d):null},
$S:76}
A.bXA.prototype={
$1(d){return C.c.W(d).length!==0},
$S:3}
A.bXO.prototype={
$2(d,e){var w
d.db=null
d.db=d.aT()
d.bq(e)
w=this.a
w.bR=w.b8=w.bu=""
return new B.I(this.b,C.j,B.aG([d],x.a))},
$S:1289}
A.bXB.prototype={
$1(d){return d.e&&d.x!=null&&d.w!=null},
$S:2}
A.bXC.prototype={
$1(d){var w=this.a
return d.x===w||d.w===w},
$S:2}
A.bXE.prototype={
$1(d){return!d.e},
$S:2}
A.bXF.prototype={
$1(d){var w
if(d.length>2){w=this.a
w=d===w||d+"s"===w}else w=!1
return w},
$S:3}
A.bXG.prototype={
$1(d){return d.b===C.b.gE(this.a)+d.a},
$S:474}
A.bXH.prototype={
$1(d){return d.b.test(this.a)},
$S:83}
A.bXM.prototype={
$1(d){var w=this.a
return B.aB(new B.n(w,new A.bXN(C.c.W(d).toLowerCase()),B.z(w).i("n<1>")))},
$S:148}
A.bXN.prototype={
$1(d){var w=d.c,v=this.a
return w.toLowerCase()===v||C.b.j(B.c(w.toLowerCase().split(" "),x.s),v)},
$S:2}
A.bXI.prototype={
$1(d){return Math.abs(d.a)===this.a},
$S:2}
A.bXJ.prototype={
$1(d){return d.y!=null},
$S:2}
A.bXK.prototype={
$1(d){return d.y},
$S:455}
A.bXL.prototype={
$1(d){return d.toLowerCase()===this.a.b[2].toLowerCase()},
$S:3}
A.bXD.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:32}
A.bZr.prototype={
$1(d){return d.b.test(this.a)},
$S:83}
A.bZA.prototype={
$1(d){return this.a[d.a].e&&!d.b.e},
$S:28}
A.bZB.prototype={
$1(d){return d.a},
$S:1290}
A.bZC.prototype={
$2(d,e){return e},
$S:24}
A.bYR.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bZc.prototype={
$1(d){var w=B.b("[^\\d.]",!1,!1)
w=B.dg(B.B(d,w,""))
return w==null?0:w},
$S:65}
A.bYU.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)&&!d.at
else w=!1
return w},
$S:2}
A.bYV.prototype={
$1(d){return d<J.aD(this.a)},
$S:20}
A.bYW.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:32}
A.bZ4.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.bYS.prototype={
$1(d){var w,v,u,t=B.c([],x.R)
for(w=J.Z(this.a);w.k();){v=w.gu()
if(v.e)u=!(v.x!=null&&v.w!=null)&&v.c.toLowerCase()===d
else u=!1
if(u)t.push(v)}return t},
$S:1291}
A.bYT.prototype={
$2(d,e){var w,v,u
for(w=d.length,v=0;v<d.length;d.length===w||(0,B.o)(d),++v){u=d[v]
u.db=null
u.db=u.aT()
e.$1(u)}w=this.a
w.bR=w.b8=w.bu=""
return new B.I(this.b,C.j,B.bw(d,x.a))},
$S:1292}
A.bZ5.prototype={
$1(d){return d.d=this.a},
$S:9}
A.bZ6.prototype={
$1(d){return d.e},
$S:2}
A.bZ7.prototype={
$1(d){return d.fA(this.a)},
$S:9}
A.bZ8.prototype={
$1(d){return d.e=!1},
$S:9}
A.bZ9.prototype={
$1(d){return d.bq(C.h.a8(Math.abs(d.a)/2))},
$S:9}
A.bZa.prototype={
$1(d){return d.bq(this.a)},
$S:9}
A.bZd.prototype={
$1(d){var w=B.c((""+d).split(""),x.s)
C.b.hb(w)
return C.b.hl(w)},
$S:42}
A.bZb.prototype={
$1(d){var w=this.a
return d.bq((C.e.S(w,10)*10+C.e.a6(w,10))*100+C.e.S(this.b,100))},
$S:9}
A.bYX.prototype={
$1(d){return d.bq(C.h.a8(Math.abs(d.a)/2))},
$S:9}
A.bYY.prototype={
$1(d){return d.fA(this.a)},
$S:9}
A.bYZ.prototype={
$1(d){var w=this.a.b[2]
w.toString
return d.as=A.ld(w)},
$S:9}
A.bZ_.prototype={
$1(d){return d.e=!1},
$S:9}
A.bZ0.prototype={
$1(d){return d.c.length!==0},
$S:2}
A.bZ1.prototype={
$1(d){var w=!1
if(d.e)if(d.c.length!==0){w=this.a.b[1]
w.toString
w=A.E2(d,w)===Math.abs(d.a)}return w},
$S:2}
A.bZ2.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.bZ3.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.bZF.prototype={
$1(d){return C.b.A(this.a,new A.bZG(d))},
$S:3}
A.bZG.prototype={
$1(d){return d.c.toLowerCase()===this.a.toLowerCase()},
$S:2}
A.bZD.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.bZE.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.bZw.prototype={
$1(d){return B.e(d.b[1])+" everything except"},
$S:0}
A.bZx.prototype={
$1(d){return d.e},
$S:2}
A.bZy.prototype={
$1(d){return d.a===0},
$S:z+3}
A.bZz.prototype={
$1(d){return d.e},
$S:2}
A.bZe.prototype={
$0(){var w,v,u,t,s,r,q,p=B.c([],x.R)
for(w=B.bg(this.a,0,x.a),v=J.Z(w.a),w=w.b,u=new B.bO(v,w),t=this.b;u.k();){s=u.c
s=s>=0?new B.d(w+s,v.gu()):B.a4(B.aV())
r=s.a
q=s.b
p.push(A.B_(q,t.lQ[r])?q:t.lQ[r])}return p},
$S:206}
A.bZf.prototype={
$1(d){return A.Oz(d,this.a)},
$S:2}
A.bZg.prototype={
$1(d){return d.e},
$S:2}
A.bZh.prototype={
$1(d){return A.Oz(d,this.a)},
$S:2}
A.bZs.prototype={
$1(d){return d.length>2},
$S:3}
A.bZt.prototype={
$1(d){var w=this.a
return C.b.A(C.c.bW(d.c.toLowerCase(),B.b("[^a-z&]+",!1,!1)),w.gb4(w))},
$S:2}
A.bZu.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bZv.prototype={
$1(d){return d.e},
$S:2}
A.bZp.prototype={
$1(d){return C.c.W(C.c.F(d,B.b("^(?:the|my) ",!1,!1),""))},
$S:22}
A.bZq.prototype={
$1(d){return d.length!==0},
$S:3}
A.bZo.prototype={
$1(d){return C.b.A(this.a,new A.bZn(d))},
$S:3}
A.bZn.prototype={
$1(d){return d.c.toLowerCase()===this.a},
$S:2}
A.bZj.prototype={
$3(d,e,f){var w,v=d.z,u=v==null?null:v.c
if(u==null){v=this.a
u=B.ak(B.K(v),B.V(v),B.ab(v),0,0,0,0)}d.bq(C.h.a8(e/f))
v=B.ak(B.K(u),B.V(u)+f,B.ab(u)-1,0,0,0,0)
w=d.z
w=w==null?null:w.e
d.z=new B.f4(C.az,1,u,v,w===!0)},
$S:1293}
A.bZi.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.bZm.prototype={
$1(d){var w,v=this.a
v.db=null
v.db=v.aT()
v.bq(Math.abs(v.a)*d)
w=this.b
w.bR=w.b8=w.bu=""
return new B.I(this.c,C.j,B.aG([v],x.a))},
$S:465}
A.bZk.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.bZl.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c7O.prototype={
$1(d){var w=d.b
return B.e(w[2])+" my share is "+B.e(w[3])},
$S:0}
A.c7P.prototype={
$1(d){var w=this.a,v=w.a,u=d.h(0,0)
u.toString
w.a=v+(" "+C.c.W(u))
return" "},
$S:0}
A.c6R.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.c=A.bq(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c6S.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.c=A.bq(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c6T.prototype={
$1(d){return this.a.ay=!0},
$S:10}
A.c73.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.cx=A.bq(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c7e.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1-A.bq(C.c.F(u,B.b("[.,]+$",!1,!1),""))/100)},
$S:10}
A.c7p.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1-A.bq(C.c.F(u,B.b("[.,]+$",!1,!1),""))/100)},
$S:10}
A.c7A.prototype={
$1(d){var w,v,u=this.a
if(u.c==null){w=d.b
v=w[0]
v.toString
if(C.c.bI(v,"off")){v=B.b("\\d",!1,!1)
w=C.c.O(u.b,0,w.index)
w=v.b.test(w)}else w=!1}else w=!0
if(w)u.y*=0.5},
$S:10}
A.c7J.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1+A.bq(C.c.F(u,B.b("[.,]+$",!1,!1),""))/100)},
$S:10}
A.c7K.prototype={
$1(d){var w=this.a,v=w.y,u=D.ks.h(0,d.b[1])
u.toString
w.y=v*(1-1/u)},
$S:10}
A.c7L.prototype={
$1(d){var w=this.a
w.y*=0.6666666666666666
w.as=!0},
$S:10}
A.c7M.prototype={
$1(d){var w=this.a,v=w.w,u=d.b,t=u[1]
u=t==null?u[2]:t
u.toString
return w.w=v+A.bq(C.c.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c6U.prototype={
$1(d){},
$S:10}
A.c6V.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bq(C.c.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c6W.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bq(C.c.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c6X.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bq(C.c.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c6Y.prototype={
$1(d){var w=this.a,v=d.b,u=v[1]
u.toString
w.e=A.bq(C.c.F(u,B.b("[.,]+$",!1,!1),""))
v=v[2]
v.toString
w.f=A.bq(C.c.F(v,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c6Z.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.f=A.bq(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c7_.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.f=A.bq(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c70.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.e=A.bq(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c71.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.e=A.bq(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c72.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bq(C.c.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c74.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bq(C.c.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c75.prototype={
$1(d){var w,v=B.b("^(?:and |but )?every",!1,!1),u=d.b,t=u[0]
t.toString
w=v.b.test(t)
v=this.a
t=v.y
if(w){u=D.ks.h(0,u[1])
u.toString
u=1/u}else{u=D.ks.h(0,u[1])
u.toString
u=1-1/u}v.y=t*u
v.as=!0},
$S:10}
A.c76.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
w.y=v*(1-A.bq(C.c.F(u,B.b("[.,]+$",!1,!1),""))/100)
w.as=!0},
$S:10}
A.c77.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
w.y=v*(A.bq(C.c.F(u,B.b("[.,]+$",!1,!1),""))/100)
w.as=!0},
$S:10}
A.c78.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bq(C.c.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c79.prototype={
$1(d){var w,v=this.a,u=v.x,t=this.b.b[1]
t.toString
t=A.iE(C.c.W(t))
w=d.b[1]
w.toString
v.x=u+t*A.bq(C.c.F(w,B.b("[.,]+$",!1,!1),""))
v.ax=!0},
$S:10}
A.c7a.prototype={
$1(d){},
$S:10}
A.c7b.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bq(C.c.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c7c.prototype={
$1(d){var w=this.a,v=w.x,u=d.b,t=u[1]
u=t==null?u[2]:t
u.toString
return w.x=v+2*A.bq(C.c.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c7d.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bq(C.c.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c7f.prototype={
$1(d){var w,v,u,t=this,s="[.,]+$",r=d.b,q=r[2]
if(q==null||q==="each")w=1
else{q=q
q.toString
w=A.iE(C.c.W(q))}if(r[2]==="each"){q=r[3]
q.toString
t.a.d=A.bq(C.c.F(q,B.b(s,!1,!1),""))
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
t.a.d=A.bq(C.c.F(r,B.b(s,!1,!1),""))
return}q=B.b("^\\W*(?:and |but )?every",!1,!1)
v=r[0]
v.toString
if(q.b.test(v)){q=r[3]
q.toString
t.a.CW=A.bq(C.c.F(q,B.b(s,!1,!1),""))}q=t.a
v=q.x
r=r[3]
r.toString
q.x=v+w*A.bq(C.c.F(r,B.b(s,!1,!1),""))},
$S:10}
A.c7g.prototype={
$1(d){},
$S:10}
A.c7h.prototype={
$1(d){},
$S:10}
A.c7i.prototype={
$1(d){},
$S:10}
A.c7j.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bq(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c7k.prototype={
$1(d){},
$S:10}
A.c7l.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bq(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c7m.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bq(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c7n.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bq(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c7o.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bq(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c7q.prototype={
$1(d){var w=this.a,v=d.b[1]
v.toString
w.d=A.bq(C.c.F(v,B.b("[.,]+$",!1,!1),""))
w.at=!0},
$S:10}
A.c7r.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bq(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c7s.prototype={
$1(d){var w,v,u,t=d.b[1]
if(t==null)t="half"
w=this.a
v=w.y
u=D.ks.h(0,t)
u.toString
w.y=v/u
w.as=!0},
$S:10}
A.c7t.prototype={
$1(d){var w=this.a,v=d.b[1]
v.toString
w.z=A.iE(C.c.W(v))+1
w.Q=!0},
$S:10}
A.c7u.prototype={
$1(d){var w=this.a
if(w.z===0)w.z=3
w.Q=!0},
$S:10}
A.c7v.prototype={
$1(d){var w,v=d.b,u=v[1]
u.toString
u=C.c.bW(u,B.b("[ ,]+",!1,!1))
w=new B.n(u,new A.c6Q(),B.z(u).i("n<1>")).gt(0)
if(w>1){u=B.b("(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)",!1,!1)
v=v[1]
v.toString
v=!u.b.test(v)}else v=!1
if(v)this.a.z=w},
$S:10}
A.c6Q.prototype={
$1(d){return!D.eGf.j(0,d)},
$S:3}
A.c7w.prototype={
$1(d){return this.a.Q=!0},
$S:10}
A.c7x.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.z=A.iE(C.c.W(w))},
$S:10}
A.c7y.prototype={
$1(d){return this.a.Q=!0},
$S:10}
A.c7z.prototype={
$1(d){var w,v=this.a
if(v.z===0){w=d.b[1]
w.toString
v.z=A.iE(C.c.W(w))}},
$S:10}
A.c7B.prototype={
$1(d){var w,v=this.a
if(v.z===0){w=d.b[1]
w.toString
v.z=A.iE(C.c.W(w))}},
$S:10}
A.c7C.prototype={
$1(d){var w=this.a,v=w.z
if(!(v>0)){v=d.b[1]
v.toString
v=A.iE(C.c.W(v))+1}return w.z=v},
$S:10}
A.c7D.prototype={
$1(d){var w,v=this.a,u=v.z
if(!(u>0)){u=B.b("\\band\\b(?! (?:i|me)\\b)|,",!1,!1)
w=d.b[0]
w.toString
u=u.b.test(w)?3:2}return v.z=u},
$S:10}
A.c7E.prototype={
$1(d){var w=this.a,v=w.z
if(!(v>0)){v=d.b[1]
v.toString
v=A.iE(C.c.W(v))+1}return w.z=v},
$S:10}
A.c7F.prototype={
$1(d){var w=this.a,v=w.z
return w.z=v>0?v:2},
$S:10}
A.c7G.prototype={
$1(d){var w=this.a,v=w.z
return w.z=v>0?v:3},
$S:10}
A.c7H.prototype={
$1(d){},
$S:10}
A.c7I.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c7N.prototype={
$1(d){return A.jk(this.a,C.h.ao(d,d===C.h.j3(d)?0:2))},
$S:4}
A.aHP.prototype={
$1(d){var w=d.a
if(w!==D.bW)w=w===D.ak&&$.j_().j(0,d.c)&&w!==D.a_
else w=!0
return w},
$S:z+0}
A.aI_.prototype={
$1(d){return d.b},
$S:z+4}
A.aI0.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aI1.prototype={
$2(d,e){return d+e.b},
$S:z+24}
A.aIM.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aIN.prototype={
$1(d){return d.a===0},
$S:z+3}
A.aIO.prototype={
$1(d){var w=d.a,v=this.a.length
return w<v&&w+d.b>v},
$S:z+3}
A.aIo.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:32}
A.aIp.prototype={
$1(d){return d===C.b.gG(this.a)&&!d.e},
$S:2}
A.aIr.prototype={
$1(d){return d.b.test(this.a)},
$S:83}
A.aIs.prototype={
$1(d){return J.de(this.a.a,new A.aIq(d))},
$S:2}
A.aIq.prototype={
$1(d){return A.B_(this.a,d)},
$S:2}
A.aIt.prototype={
$1(d){var w=this.a
return C.b.A(B.c(d.c.toLowerCase().split(" "),x.s),w.gb4(w))},
$S:2}
A.aI2.prototype={
$1(d){return A.B_(d,this.a)},
$S:2}
A.aI3.prototype={
$1(d){var w=this.a.a
return d.b.test(w)},
$S:83}
A.aI4.prototype={
$1(d){var w,v,u=d.b,t=u[2]
t.toString
w=A.cT(t).a
if(w.length!==1||C.b.gT(w).a!==D.a_){u=u[0]
u.toString
return u}v=C.b.gT(w)
u=u[1]
return B.e(u)+B.e(v.f?C.h.ao(v.d/100,2):v.e)},
$S:0}
A.aI5.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[3])+" "+B.e(w[2])},
$S:0}
A.aI6.prototype={
$1(d){return B.e(d.b[1])+" divided by two"},
$S:0}
A.aIv.prototype={
$1(d){return d>=this.a||!J.cl(this.b,d).e},
$S:20}
A.aII.prototype={
$1(d){var w=this.a
w.bR=w.b8=""
return new B.I(this.b,C.j,d)},
$S:1295}
A.aIw.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aIx.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.aIJ.prototype={
$1(d){var w=A.cT(d).a,v=B.z(w)
return B.a3(new B.ei(new B.n(w,new A.aIK(),v.i("n<1>")),new A.aIL(),v.i("ei<1,u>")))},
$S:264}
A.aIK.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aIL.prototype={
$1(d){var w
if(d.f)w=d.d
else{w=d.e
w=(w==null?0:w)*100}return w/100},
$S:z+25}
A.aIA.prototype={
$1(d){return J.cl(this.a,d)},
$S:1296}
A.aIB.prototype={
$1(d){return d.c.toLowerCase()===this.a.b[1].toLowerCase()},
$S:2}
A.aIC.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aID.prototype={
$2(d,e){return d-Math.abs(J.cl(this.a,e).a)},
$S:24}
A.aIE.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.aIu.prototype={
$1(d){return Math.abs(J.cl(this.a.a,d).a)},
$S:26}
A.aIF.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aIG.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aIH.prototype={
$2(d,e){return d-this.a.$1(e)},
$S:24}
A.aIy.prototype={
$2(d,e){return d+this.a.$1(e)},
$S:24}
A.aIz.prototype={
$2(d,e){return d-this.a.$1(e)},
$S:24}
A.aHQ.prototype={
$1(d){return A.B_(d.b,this.a.fV[d.a])},
$S:28}
A.aHR.prototype={
$1(d){return A.B_(d,this.a)},
$S:2}
A.aHS.prototype={
$1(d){return A.B_(d.b,this.a.ej[d.a])},
$S:28}
A.aHT.prototype={
$1(d){return d.e&&d.Q},
$S:2}
A.aHU.prototype={
$1(d){return d.dy},
$S:2}
A.aHV.prototype={
$1(d){return d.c.length!==0},
$S:2}
A.aHW.prototype={
$1(d){return d.dy},
$S:2}
A.aHX.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aHY.prototype={
$1(d){return A.Oz(d,this.a)},
$S:2}
A.aHZ.prototype={
$1(d){return A.B_(d,this.a)},
$S:2}
A.aHO.prototype={
$1(d){var w
if(d.a===D.ak){w=$.j_().j(0,d.c)
w=!w}else w=!1
return w},
$S:z+0}
A.aI8.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aI9.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.a_)if(w!==D.bW)w=w===D.ak&&$.j_().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.aIa.prototype={
$1(d){return d.e},
$S:2}
A.aIg.prototype={
$1(d){return d.e},
$S:2}
A.aIh.prototype={
$1(d){return!d.e.c},
$S:z+3}
A.aIi.prototype={
$1(d){return d.e},
$S:2}
A.aIj.prototype={
$1(d){return d.e},
$S:2}
A.aIk.prototype={
$1(d){return d.dy},
$S:2}
A.aI7.prototype={
$1(d){var w,v,u,t,s,r
for(w=B.bg(d,0,x.a),v=J.Z(w.a),w=w.b,u=new B.bO(v,w),t=this.a;u.k();){s=u.c
s=s>=0?new B.d(w+s,v.gu()):B.a4(B.aV())
r=s.b
if(t[s.a]&&!r.e){r.e=!0
r.db=null}}return d},
$S:128}
A.aIl.prototype={
$1(d){return d.e&&d.dy},
$S:2}
A.aIm.prototype={
$1(d){return d.e},
$S:2}
A.aIn.prototype={
$1(d){var w
if(d.e){w=this.a
w=A.Oz(d,w.a)||A.Oz(d,w.b)}else w=!1
return w},
$S:2}
A.aIb.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aIc.prototype={
$1(d){return d.e&&d.dy},
$S:2}
A.aId.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aIe.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.a_)if(w!==D.bW)w=w===D.ak&&$.j_().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.aIf.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.cA2.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aFl.prototype={
$1(d){return d.glB()},
$S:z+4}
A.aFj.prototype={
$1(d){return d>=this.a.b.index},
$S:20}
A.aFk.prototype={
$2(d,e){return d+e.glB().length+1},
$S:z+26}
A.cwr.prototype={
$0(){var w,v,u=this.a,t=u.a,s=this.b
if(t>=s.length)return null
w=D.z7.h(0,s[t])
if(w!=null){t=++u.a
v=t<s.length?D.fr.h(0,s[t]):null
if(v!=null&&v>0&&v<10){++u.a
return w+v}return w}v=D.fr.h(0,s[u.a])
if(v!=null)++u.a
return v},
$S:484}
A.cwq.prototype={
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
$S:484}
A.cA6.prototype={
$2(d,e){var w=this.a,v=w.a
return w.a=B.B(v,d,e)},
$S:195}
A.cA7.prototype={
$1(d){return D.fr.ac(d)||D.z7.ac(d)||d==="hundred"},
$S:3}
A.cxE.prototype={
$1(d){return new A.by(D.a_,this.a.b,"",d*100,d,!0,!0,0,null,!1,null,!1)},
$S:z+27}
A.cxp.prototype={
$1(d){return d>=0&&d<this.a.length?this.a[d].c:""},
$S:42}
A.cxy.prototype={
$1(d){var w
if(d>=0){w=this.a
w=d<w.length&&w[d].a===D.a_}else w=!1
return w},
$S:20}
A.cxo.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.cA4.prototype={
$0(){var w=B.D(x.N,x.e),v=new A.cA5(w)
v.$2("eat =4: coffee, coffees, latte, lattes, cappuccino, espresso, americano, flat white, macchiato, mocha, cold brew, iced coffee, frappuccino, matcha, chai, hot chocolate, cup of tea, cup of coffee, bubble tea, boba, smoothie, milkshake, ice cream, gelato, frozen yogurt, froyo, bagel, muffin, donut, donuts, doughnut, doughnuts, croissant, pastry, pastries, cookie, brownie, slice of cake, scone\neat =9: hotel breakfast, dessert, desserts, starter, starters, appetizer, appetizers, side dish, main course, beer, beers, pint, pints, glass of wine, wine at the bar, cocktail, cocktails, shots, round of drinks, drinks, drink, cider, ciders, aperol, gin and tonic, margarita, margaritas, soft drink, happy hour\neat =6: mulled wine, eggnog, roasted chestnuts, hot toddy\nfun eat =15: christmas market, christmas fair, winter market\neat =13: burger, burgers, cheeseburger, hamburger, pizza, pizzas, slice of pizza, kebab, doner, d\xf6ner, gyros, falafel, shawarma, burrito, burritos, taco, tacos, nachos, quesadilla, hot dog, hot dogs, hotdog, sandwich, sarnie, sarnies, butty, sandwiches, wrap, sub, fries, chips and dip, fish and chips, chicken wings, wings, chicken nuggets, nuggets, ramen, pho, noodles, pad thai, curry, sushi, poke bowl, poke, dumplings, dim sum, tapas, soup, bento, paella, fast food, street food, snack bar, food truck, food court, breakfast, brunch, lunch, canteen, cafeteria, meal deal, pub lunch, work lunch\neat =35: dinner, supper, restaurant, takeaway, takeout, take out, take away, food delivery, steakhouse, steak dinner, sushi place, pizza place, pizzeria, burger place, meal, meal out, eating out, eat out, dining out, dinner out, bistro, diner, date night, room service, italian place, chinese place, indian place, thai place, mexican place, the italian, the chinese, the indian, the thai, a chinese, an indian, chinese food, indian food, thai food, italian food, mexican food, sunday roast, barbecue place, buffet\neat =9: cafe, caf\xe9, coffee shop, coffee place, ice cream parlor, ice cream parlour, ice cream place, tea room, juice bar\neat fun =18: night out, evening out, date night, pub, bar, wine bar, beer garden, brewery, bar tab\neat =10: ate, eaten\nfood =35: food, groceries, grocery, grocery shopping, grocery run, grocery store, supermarket, weekly shop, food shop, food shopping, corner shop, corner store, convenience store, farmers market, farmer's market, market, big shop, shopping for food, bodega, off licence, off license, liquor store, wine shop, deli, greengrocer, greengrocers, fishmonger, produce, food for the week, health food store, organic store\nfood =4: milk, bread, loaf of bread, eggs, egg, butter, cheese, yogurt, yoghurt, cream, flour, sugar, salt, pepper, rice, pasta, spaghetti, cereal, oats, oatmeal, granola, honey, jam, peanut butter, ketchup, mayo, mayonnaise, mustard, olive oil, oil, vinegar, spices, tofu, hummus, tortillas, beans, lentils, tomatoes, tomato, potatoes, onions, onion, garlic, carrots, cucumber, lettuce, salad, spinach, broccoli, mushrooms, peppers, avocado, avocados, corn, zucchini, courgette, eggplant, aubergine, fruit, fruits, veg, veggies, vegetables, apples, apple, bananas, banana, oranges, lemons, limes, berries, strawberries, blueberries, raspberries, grapes, melon, watermelon, pineapple, mango, mangoes, pears, peaches, cherries, nuts, almonds, peanuts, raisins, soda, coke, cola, pepsi, sprite, lemonade, juice, orange juice, apple juice, water, bottled water, bottle of water, sparkling water, energy drink, energy drinks, red bull, monster energy, tea, tea bags, coffee beans, ground coffee, instant coffee, coffee pods, oat milk, almond milk, chocolate, chocolate bar, candy, sweets, gummy bears, gum, chewing gum, chips, crisps, popcorn, pretzels, crackers, cookies, biscuits, snack, snacks, cake, pie, buns, rolls, baguette, frozen pizza, frozen food, ready meal, ready meals, soup cans, protein bar, protein bars, ice cubes, ice, baby corn, maple syrup, dip, salsa\nfood =12: meat, beef, ground beef, mince, chicken, chicken breast, pork, bacon, ham, sausages, sausage, turkey, salmon, tuna, fish, shrimp, prawns, seafood, steaks, steak, wine, bottle of wine, red wine, white wine, prosecco, champagne, vodka, whiskey, whisky, gin, rum, tequila, liquor, booze, alcohol, six pack, case of beer, crate of beer, butcher, butchers, butcher's, bakery, bakers, baker's, baker, birthday cake\ncare =10: shampoo, conditioner, shower gel, body wash, soap, hand soap, toothpaste, toothbrush, tooth brush, floss, dental floss, mouthwash, deodorant, razor, razors, razor blades, shaving cream, shaving foam, aftershave, lotion, body lotion, moisturizer, moisturiser, face cream, hand cream, sunscreen, sun cream, suncream, lip balm, chapstick, cotton pads, cotton buds, q-tips, qtips, tampons, pads, sanitary towels, tissues, kleenex, wet wipes, hair gel, hair spray, hairspray, hair dye, hair ties, hairbrush, comb, tweezers, nail clippers, nail file, nail scissors, toiletries, condoms, hand sanitizer, hand sanitiser, face mask, face wash, cleanser, dry shampoo, bubble bath, bath bomb, makeup remover\ncare =22: makeup, make up, make-up, lipstick, mascara, foundation, concealer, eyeliner, nail polish, nail varnish, perfume, cologne, cosmetics, skincare, skin care, serum, hair straightener, hair dryer, hairdryer, curling iron, electric toothbrush, drugstore, beauty products\nhair care =38: haircut, hair cut, hairdresser, hairdressers, hairdresser's, barber, barbers, barber's, hair salon, salon, highlights, blow dry, beard trim, getting my hair done, hair done\ncare =45: manicure, pedicure, nails done, nails, nail salon, waxing, facial, massage, spa, sauna, tanning, tattoo, piercing, eyebrows, lashes, beauty salon\nclothes =35: shirt, shirts, t-shirt, t-shirts, tshirt, tshirts, tee shirt, polo, blouse, top, tops, tank top, sweater, sweaters, jumper, jumpers, hoodie, hoodies, sweatshirt, cardigan, jeans, pants, trousers, shorts, leggings, sweatpants, joggers, skirt, dress, dresses, suit, blazer, jacket, jackets, coat, raincoat, winter coat, parka, vest, tie, belt, scarf, gloves, hat, cap, beanie, swimsuit, bikini, swim trunks, swimming trunks, pajamas, pyjamas, robe, uniform, clothes, clothing, outfit, new outfit, kids clothes, costume, tuxedo, maternity clothes, work clothes, sportswear\nclothes =14: socks, sock, underwear, boxers, panties, knickers, bra, bras, tights, pantyhose, stockings, dry cleaning, dry cleaner, dry cleaners, dry cleaner's, tailor, alterations\nclothes jewelry =45: handbag, purse, bag, tote bag, wallet, sunglasses, umbrella, backpack, rucksack\nshoes clothes =75: shoes, shoe, sneakers, trainers, boots, ankle boots, snow boots, winter boots, hiking boots, rain boots, work boots, leather boots, cowboy boots, walking boots, riding boots, chelsea boots, sandals, heels, high heels, flip flops, flip-flops, slippers, running shoes, loafers, wellies, shoe repair, cobbler, insoles, shoelaces, hiking boots, football boots, pair of shoes, pair of boots, pair of trainers, pair of sneakers\njewelry clothes gifts =70: watch, necklace, earrings, bracelet, ring, jewelry, jewellery, brooch, cufflinks\ntech =25: phone charger, charger, charging cable, cable, usb cable, hdmi cable, adapter, power bank, powerbank, usb stick, flash drive, memory card, sd card, mouse, mouse pad, mousepad, phone case, screen protector, extension cord, extension lead, power strip, batteries, battery, ink, ink cartridges, printer ink, toner, router, webcam, light bulb smart\ntech =120: headphones, earphones, earbuds, airpods, headset, keyboard, speaker, bluetooth speaker, hard drive, ssd, external drive, monitor, printer, scanner, smartwatch, apple watch, fitness tracker, fitbit, kindle, e-reader, alexa, echo dot, smart plug, projector, soundbar, remote control, graphics card, gpu, electronics, drone, dash cam, dashcam, screen repair, phone repair, phone screen, laptop repair\ntech =750: laptop, laptops, computer, pc, macbook, imac, desktop, tablet, ipad, iphone, phone, smartphone, new phone, samsung galaxy, tv, television, camera\ntech gaming =35: gaming mouse, controller, gamepad\ngaming fun tech =350: playstation, xbox, nintendo switch, nintendo, game console, console, steam deck\ngaming fun =35: video game, video games, computer game, game, games, pc game, steam, skins, v-bucks, robux, dlc, in-app purchase, in app purchase, app store\nmusic fun tech =30: guitar strings, vinyl, record, records, cd, cds, sheet music, drumsticks, guitar picks\nmusic fun hobby =250: guitar, piano, ukulele, violin, drums, synthesizer, microphone, amp\nmusic kids school fun =40: guitar lesson, guitar lessons, piano lesson, piano lessons, music lesson, music lessons, singing lessons, violin lessons, drum lessons\noffice school =8: pen, pens, pencil, pencils, notebook, notebooks, notepad, paper, printer paper, envelopes, stapler, staples, folder, folders, binder, highlighter, highlighters, eraser, ruler, post-its, sticky notes, calculator, planner, calendar, diary, stationery, office supplies, marker, markers, glue stick, scotch tape, photocopies, copies, printing, print shop\nschool office =40: school supplies, textbook, textbooks, tutoring, tutor, language course, online course, course, class, classes, evening class, workshop, seminar, exam fee, school trip, udemy, coursera, school lunch, school books, college books\nschool =900: tuition, tuition fees, school fees, student loan\nbooks fun school =14: kindle book, kindle books, book, books, novel, comic, comics, manga, cookbook, ebook, e-book, audiobook, audiobooks, bookstore, bookshop, puzzle book, crossword book\nbooks fun subs =5: magazine, magazines, newspaper, newspapers, sunday paper, paper this morning, newsstand, newsagent, newsagents\nhome care =9: toilet paper, cleaning stuff, loo roll, toilet roll, paper towels, kitchen roll, paper towel, napkins, dish soap, washing up liquid, dishwasher tablets, dishwasher tabs, dishwasher pods, detergent, laundry detergent, washing powder, fabric softener, bleach, cleaning supplies, cleaning products, cleaner spray, sponges, sponge, trash bags, garbage bags, bin bags, bin liners, foil, tin foil, aluminum foil, cling film, plastic wrap, saran wrap, baking paper, parchment paper, ziploc bags, zip lock bags, freezer bags, broom, mop, bucket, duster, rubber gloves, air freshener, insect spray, bug spray, lightbulb, lightbulbs, matches, lighter fluid, limescale remover, drain cleaner, stain remover, laundry basket, clothes pegs, hangers, coat hangers, ironing board, trash can, bin, household stuff, household items\nhome clothes =8: laundry, laundromat, launderette, laundrette, washing\nkitchen home furniture =22: pan, frying pan, pot, pots, pots and pans, saucepan, plates, plate, bowl, bowls, mug, mugs, cups, glasses set, wine glasses, cutlery, silverware, forks, spoons, knife, knives, kitchen knife, cutting board, chopping board, baking tray, baking tin, corkscrew, can opener, tin opener, bottle opener, tupperware, dishes, crockery, tea towels, dish towels, oven gloves, oven mitts, kitchen scale, kitchen scales, water filter, brita filter, peeler, grater, whisk, colander, rolling pin, lunch box, lunchbox\nkitchen home tech =70: toaster, kettle, blender, mixer, hand mixer, coffee maker, coffee machine, espresso machine, microwave, air fryer, slow cooker, instant pot, rice cooker, waffle iron, sandwich maker, food processor, juicer\nfuel car transit =8000: new car, used car, second hand car, secondhand car, campervan\ntransit fun =900: new bike, used bike, second hand bike, secondhand bike, e-bike, ebike, electric bike\nhome furniture housing =6000: new kitchen, kitchen renovation, bathroom renovation, renovation\njewelry clothes gifts =900: wedding ring, wedding rings, engagement ring\ngov housing =800: tax bill, back taxes\nhome housing tools =300: handyman, plumber, electrician, locksmith, painter, carpenter, roofer, contractor, contractors, builder, builders, plasterer, tiler, invoice\nhome tech furniture =300: vacuum, vacuum cleaner, hoover, washing machine, washer, dryer, tumble dryer, fridge, refrigerator, freezer, dishwasher, oven, stove, iron, fan, heater, space heater, air conditioner, dehumidifier, humidifier, robot vacuum, sewing machine, smoke detector, smoke alarm\nhome housing =80: cleaner, cleaning lady, house cleaning, window cleaner, housekeeper, maid, babysitting supplies\ndecor furniture home =35: light bulb, light bulbs, lightbulb, lightbulbs, bulb, bulbs, houseplant, houseplants, whiteboard, candle, candles, scented candle, vase, picture frame, frame, picture frames, poster, posters, painting, mirror, rug, carpet, curtains, blinds, pillow, pillows, cushion, cushions, blanket, blankets, throw, duvet, comforter, bedding, sheets, bed sheets, pillowcase, pillowcases, towels, towel, bath mat, doormat, shower curtain, tablecloth, lamp, lamps, floor lamp, desk lamp, fairy lights, clock, alarm clock, storage box, storage boxes, basket, decorations, decor, home decor, christmas tree, christmas decorations, christmas lights, wallpaper, coat rack, hooks\nfurniture =280: sofa, couch, armchair, chair, chairs, table, coffee table, dining table, desk, office chair, desk chair, bookshelf, shelf, shelves, bookcase, wardrobe, closet, dresser, chest of drawers, cabinet, nightstand, bedside table, bed, bed frame, mattress, futon, stool, bar stools, tv stand, furniture, cot, crib\ntools home =22: screwdriver, screws, screw, nails and screws, hammer, drill bits, wrench, spanner, pliers, saw, tape measure, ladder, toolbox, sandpaper, paint, paint brushes, paintbrush, paint roller, wall paint, primer, varnish, plaster, filler, silicone, caulk, super glue, superglue, glue, duct tape, gaffer tape, tape, masking tape, wood, lumber, timber, plywood, planks, tiles, tap, faucet, shower head, showerhead, hinges, bolts, wall plugs, padlock, lock, spare key, spare keys, keys cut, key cut, key copy, extension ladder, hardware, tools\ntools home housing =120: drill, power drill, cordless drill, repairs, repair, home repair, boiler repair\ngarden home =18: plant, plants, houseplant, house plant, seeds, soil, potting soil, compost, fertilizer, fertiliser, flower pot, flower pots, plant pot, plant pots, garden hose, hose, watering can, shovel, spade, rake, weed killer, garden center, garden centre, gardening, garden supplies, bulbs, charcoal, bbq coal, lawn seed, grass seed, mulch\ngarden home furniture =200: lawn mower, lawnmower, grill, bbq, barbecue, garden furniture, patio furniture, hedge trimmer, gardener, landscaper, lawn care, parasol\ncrafts hobby fun =14: yarn, wool, fabric, thread, needles, knitting needles, beads, canvas, watercolors, watercolours, acrylics, acrylic paint, paints, crayons, colored pencils, coloured pencils, colouring book, coloring book, sketchbook, craft supplies, art supplies, stickers, glitter, wrapping supplies, clay, embroidery\nhobby fun =45: model kit, model train, model trains, warhammer, miniatures, lego set, trading cards, pokemon cards, collectibles, dice, telescope, pottery class, painting class, cooking class, dance class, dance classes, dance lessons\nfun =16: pool entrance, entrance pool, pool, pool ticket, aquarium ticket, aquarium tickets, movie, movies, movie ticket, movie tickets, movie night, cinema, cinema ticket, cinema tickets, film, films, pictures, theater, theatre, theatre tickets, theater tickets, play tickets, museum, gallery, exhibition, art gallery, zoo, aquarium tickets, theme park, amusement park, water park, fair, funfair, carnival, rides, circus, bowling, mini golf, minigolf, crazy golf, laser tag, escape room, karaoke, arcade, pool hall, billiards, ice skating, ice rink, roller skating, go karting, go-karting, go karts, trampoline park, climbing wall, paintball, swimming pool, comedy club, comedy show, comedy night, sightseeing, guided tour, city tour, boat trip, lottery, lottery ticket, lottery tickets, lotto, scratch card, scratch cards, scratcher, scratchers, casino, poker, betting, bet, board game, board games, card game, puzzle, puzzles, deck of cards, day out\nfun party =60: concert, concerts, concert ticket, concert tickets, gig, festival, festival ticket, festival tickets, show, opera, ballet, musical, event ticket, event tickets, tickets, ticket, club, nightclub, night club, cover charge, club entry, night out, ticketmaster, eventbrite, stubhub, football match, football game, baseball game, basketball game, hockey game, soccer game, match tickets\nparty fun home =20: balloons, party supplies, party decorations, fireworks, sparklers, paper plates, birthday party, halloween costume, halloween\nsport fun =38: gym, gym membership, fitness studio, fitness class, yoga, yoga class, pilates, spin class, personal trainer, swimming, swimming lessons, swim lessons, swimming lesson, climbing, bouldering, tennis, tennis lesson, tennis lessons, tennis court, badminton, squash, golf, green fee, green fees, driving range, football club, soccer club, sports club, martial arts, karate, judo, boxing, ballet class, horse riding, horseback riding, riding lesson, riding lessons, skiing, ski pass, lift pass, ski lift, snowboarding, surfing, surf lesson, surf lessons, race entry, marathon entry, crossfit\nsport fun =30: ball, football, soccer ball, basketball, tennis balls, tennis racket, tennis racquet, golf balls, dumbbells, weights, kettlebell, yoga mat, jump rope, skipping rope, resistance bands, foam roller, swimming goggles, goggles, protein powder, protein, whey, creatine, water bottle, gym bag, skateboard, roller skates, ice skates, skis, snowboard, treadmill, exercise bike, running gear, sports gear, football shirt, jersey\noutdoor sport travel fun =50: tent, sleeping bag, camping stove, camping gear, hiking gear, flashlight, torch, headlamp, cooler, cool box, campsite, camping, campground, fishing rod, fishing gear, fishing license, bait, national park, kayak rental\nbike transit sport car =30: bike, bicycle, bike repair, bike shop, inner tube, bike lock, bike helmet, helmet, bike lights, bike light, bike pump, bike tire, bike tyre, bike chain, bike service, bike tune-up, e-bike, ebike\nfuel car transit =50: gas, gasoline, petrol, diesel, fuel, gas station, petrol station, filling station, service station, filled up, fill up, filled up the car, filled the tank, tank of gas, tank of petrol, full tank, tank, tanked, unleaded, topped up the car, fill-up, refuel, refueled, refuelled, gas for the car, gassed up\nfuel car transit =18: ev charging, charging the car, charging station, car charging, charged the car, supercharger, electric charging, charge point\nparking car fuel transit =6: parking, parking garage, car park, parking meter, parking lot, parked, parking ticket machine, parking space, parking app, multi-storey\ncar fuel transit =12: car wash, toll, tolls, toll road, bridge toll, congestion charge, screenwash, windshield washer fluid, air freshener for the car, vignette, washer fluid, ulez\ncar fuel transit =180: car, mechanic, garage, car repair, car repairs, car service, oil change, tires, tyres, tire, tyre, new tires, new tyres, winter tires, brakes, brake pads, mot, car inspection, inspection, windshield, windscreen, wiper blades, wipers, car battery, motor oil, engine oil, tire change, car part, car parts, car payment, car lease, car loan, car tax, road tax, registration, car registration, dmv, driving lesson, driving lessons, driving test, driver's license, driving licence, tow truck, towing, body shop, jump starter, motorbike, motorcycle\ncar fuel transit gov =50: parking ticket, parking fine, speeding ticket, speeding fine, traffic ticket, fine, parking violation\ninsurance car housing =90: car insurance, auto insurance\ntransit =12: bus, bus ticket, bus fare, bus pass, season ticket, railcard, train ticket, train tickets, train, train fare, subway ticket, subway pass, subway card, subway fare, monthly pass, weekly pass, metro pass, transit pass, metro, metro ticket, metro card, metrocard, tube, underground, tram, tram ticket, light rail, ferry, monthly pass, day pass, travel card, travelcard, oyster, oyster card, oyster top up, rail, railcard, commute, ticket home, e-scooter, scooter, scooter ride, bike rental, bike share, clipper card\ntransit =18: taxi, cab, cab ride, taxi ride, minicab, ride home, ride to the airport, rideshare, car sharing, car share, shuttle, airport shuttle, airport transfer\ntravel transit fun =220: flight, flights, plane ticket, plane tickets, airfare, airline ticket, hotel, hotel room, hostel, motel, bed and breakfast, holiday, vacation, trip, weekend away, weekend trip, cruise, holiday home, vacation rental, resort, rental car, car rental, car hire, hire car, travel insurance, package holiday\ntravel transit fun =40: luggage fee, baggage fee, checked bag, luggage, suitcase, carry-on, travel adapter, travel pillow, visa, passport photos, esim, tourist tax, seat reservation, airport lounge, locker\nkids care =18: diapers, diaper, nappies, wipes, baby wipes, wet wipes, nappy, baby wipes, baby food, baby formula, formula, pacifier, dummy, baby bottle, baby bottles, baby clothes, baby lotion, baby stuff, bib, bibs, baby\nkids =150: stroller, pram, pushchair, buggy, car seat, high chair, baby monitor, baby carrier, daycare, day care, childcare, nursery, kindergarten, preschool, babysitter, nanny, child support, summer camp, after school club, after-school club, playgroup, child minder, childminder\nkids fun =10: soft play, playground\nkids gifts =10: pocket money, allowance for the kids\ntoys kids fun gifts =22: toy, toys, lego, legos, doll, dolls, barbie, teddy, teddy bear, stuffed animal, playmobil, hot wheels, toy car, play-doh, play dough, action figure, nerf gun, kite, bubbles, water gun\npets =25: dog food, cat food, pet food, bird food, bird seed, fish food, goldfish, goldfish food, guppies, guppy, koi, aquarium pump, aquarium filter, water plants, guinea pig, guinea pigs, rabbit food, gerbil, terrarium, horseshoes, horseshoe, hamster food, cat litter, litter, kitty litter, dog treats, cat treats, treats, leash, dog lead, dog leash, collar, dog collar, dog toy, dog toys, cat toy, cat toys, poop bags, poo bags, dog bed, cat tree, scratching post, pet store, pet shop, hay, flea treatment, aquarium, fish tank, pet supplies, dog, cat, puppy, kitten, hamster, rabbit, horse feed, saddle, horse, farrier, hoof trimmer, birdcage\npets health =90: vet, vets, vet's, vet bill, vet visit, veterinarian, dog groomer, dog grooming, groomer, dog walker, dog sitter, dog training, dog school, kennel, kennels, cattery, pet insurance, pet sitter, dog tax, puppy school, worming tablets\nhealth care =14: medicine, medication, meds, prescription, prescriptions, painkillers, pain killers, aspirin, ibuprofen, paracetamol, tylenol, advil, cough syrup, cough drops, throat lozenges, nasal spray, nose spray, eye drops, band-aids, band aids, bandaids, plasters, bandage, bandages, vitamins, vitamin d, supplements, antibiotics, thermometer, cold medicine, allergy pills, hay fever tablets, antihistamines, pills, pharmacy, chemist, chemists, chemist's, first aid kit, pregnancy test, covid test, contact lens solution, ointment, earplugs, inhaler, magnesium\nhealth =80: doctor, doctors, doctor's, doctor's appointment, doctor visit, doctor's visit, gp, hospital, dentist, dentist's, dental, dental cleaning, teeth cleaning, filling at the dentist, crown, orthodontist, braces, copay, co-pay, co pay, therapy, therapist, physical therapy, physio, physiotherapy, physiotherapist, physiotherapist's, chiropractor, dermatologist, optician, optician's, opticians, optometrist, eye exam, eye test, contacts, contact lenses, x-ray, xray, mri, blood test, vaccination, vaccine, flu shot, flu jab, jab, surgery, urgent care, emergency room, ambulance, specialist, hearing aid, acupuncture, osteopath, checkup, check-up, psychologist, crutches, medical bill\nhealth =180: glasses, reading glasses, prescription glasses, new glasses\nsubs =13: subscription, streaming, music streaming, cloud storage, vpn, newspaper subscription, magazine subscription, app subscription, membership, patreon, onlyfans, twitch sub, web hosting, domain\nphone subs housing =25: phone bill, cell phone bill, mobile bill, phone plan, cell phone plan, mobile contract, phone contract, sim card, sim only, prepaid card, phone top up, phone credit, data plan, mobile data, cell phone\nsubs housing tech =40: internet, internet bill, wifi, wi-fi, broadband, cable tv, cable bill, landline\nhousing =900: rent, mortgage, mortgage payment, apartment, flat, security deposit, rental deposit, down payment\npower housing =80: electricity, electricity bill, electric bill, electric, power bill, gas bill, gas and electric, heating, heating bill, heating oil, utilities, utility bill, utility bills\nhousing =80: water bill, council tax, property tax, trash service, garbage collection, tv licence, tv license, service charge, hoa, hoa fee, hoa fees, ground rent, storage unit, moving van, movers, moving boxes, energy bill, bills, sewage, rubbish collection, home security\ninsurance housing =60: insurance, home insurance, house insurance, renters insurance, renter's insurance, contents insurance, life insurance, liability insurance, legal insurance\ninsurance health =120: health insurance, dental insurance, medical insurance\ngifts =30: gift, gifts, present, presents, birthday present, birthday presents, birthday gift, birthday gifts, christmas present, christmas presents, christmas gift, christmas gifts, wedding gift, wedding present, housewarming gift, baby shower gift, gift card, gift cards, gift voucher, voucher, secret santa, stocking stuffers, stocking fillers, leaving present, leaving gift, farewell gift, thank you gift, valentine's gift, mother's day gift, father's day gift, teacher's gift, souvenir, souvenirs, wedding registry\ngifts home =25: flowers, bouquet, bunch of flowers, roses, tulips, florist, florists, flower shop\ngifts =5: birthday card, birthday cards, greeting card, greeting cards, christmas card, christmas cards, gift wrap, wrapping paper, gift bag, postcard, postcards, thank you card\ngifts gov =25: donation, donations, donated, charity, church collection, church, red cross, fundraiser, gofundme, go fund me, homeless guy, homeless person, busker, tithe\nsmoke food fun =10: cigarettes, cigarette, pack of cigarettes, pack of smokes, smokes, cigs, fags, tobacco, rolling papers, rolling tobacco, filters, lighter, vape, vapes, vape juice, e-cigarette, cigar, cigars, hookah, shisha, weed, dispensary, snus, nicotine gum\npost office home =9: stamp, stamps, postage, parcel, package, shipping, shipping costs, post office, sending a package, sending a parcel, mailing a package, courier, returns postage\ngov housing =60: taxes, tax, income tax, tax return, tax advisor, accountant, lawyer, solicitor, attorney, notary, passport, passport renewal, id card, birth certificate, bank fee, bank fees, atm fee, atm fees, atm charge, credit card interest, loan interest, overdraft interest, account fee, overdraft fee, overdraft, atm fee, atm fees, late fee, admin fee, legal fees, interest charge, foreign transaction fee, application fee, court fee, library fine, union dues, credit card fee\nsavings =100: etf, etfs, stocks, shares, crypto, bitcoin, pension, retirement, 401k, ira, roth ira, isa, index fund, gold bar\nfood =11: bbq meat, barbecue meat, charcoal, sourdough, picnic, picnic food, vending machine, trail mix, protein bar, protein bars, energy drink, energy drinks\neat =6: delivery fee, delivery charge, corkage\nhome care =7: toilet cleaner, mouse trap, mouse traps, ant spray, bug spray, fly swatter, fly spray, moth balls, drain cleaner, limescale remover\ncare =30: wig, hair extensions, beard oil\nhealth =140: teeth whitening, filling, root canal, tooth extraction, dental work, retainer, mouth guard, orthodontist\nhealth =25: hospital tv, blood pressure monitor, heating pad\ncar fuel transit =60: roadside assistance, breakdown cover, breakdown service, antifreeze, jump leads, jumper cables, lease payment, car lease, truck stop, headlight bulb\ntravel transit fun =60: excess baggage, seat upgrade, seat reservation, interrail, coach ticket, coach tickets, city pass, travel visa\nfun =18: entrance fee, admission fee, audio guide, audioguide, safari, sunbed, sun lounger, darts, season pass, swimming pool ticket, petting zoo, corn maze, haunted house, wine tasting, brewery tour, cooking class, ghost tour\nsport fun =55: scuba diving, snorkeling, horse riding, riding lesson, sailing, kayak rental, bike tour, paddle board, archery\ntoys fun =25: chess set, playing cards, card game, binoculars\nsubs tech =30: roaming, prepaid sim, antivirus, microsoft office, dating app, domain name, web hosting\ntech =70: doorbell, video doorbell, sat nav, gps, smart plug, smart watch\nhome housing =90: pest control, exterminator, house key, estate agent, letting agent, storage unit, storage locker, skip hire\ngarden home =25: garden centre, garden center, hot tub chemicals, pool chemicals, weed killer, lawn seed, garden waste\nhousing gov =40: union fee, union dues, alimony, child support, student loan payment, loan payment, loan repayment\ngifts =5: tooth fairy\nincome =2200: severance, severance pay, salary, paycheck, pay check, wages, wage, payday, pay day, payroll, pension payment, my pay, pay came in, monthly pay\nincome =250: back pay, bonus, freelance, freelance work, side job, side gig, side hustle, commission, unemployment benefits, child benefit, housing benefit, social security, stipend, scholarship, dividends, dividend, royalties, overtime, tips from work, honorarium, babysitting money\n",!1)
v.$2("food =38: migros, denner, volg, carrefour, biedronka, zabka, \u017cabka, albert heijn, jumbo, mercadona, auchan, monoprix, franprix, billa, ica, esselunga, conad, delhaize, colruyt, tesco, tesco express, tesco extra, sainsbury's, sainsburys, sainsbury, asda, morrisons, waitrose, aldi, lidl, co-op, coop, the co-op, iceland, ocado, spar, budgens, londis, m&s food, m and s food, marks and spencer food, booths, costcutter, nisa, whole foods, trader joe's, trader joes, trader joe, kroger, safeway, publix, wegmans, albertsons, food lion, giant eagle, stop and shop, stop & shop, shoprite, shop rite, h-e-b, heb, heb grocery, meijer, hy-vee, hyvee, winn-dixie, winn dixie, piggly wiggly, sprouts, ralphs, vons, harris teeter, hannaford, winco, winco foods, food 4 less, save-a-lot, aldis, instacart, amazon fresh, fresh direct, gopuff, getir, gorillas, h mart, 99 ranch, loblaws, no frills, sobeys, metro grocery, woolworths, coles, woolies, iga, countdown, dunnes, supervalu, centra, rewe, edeka, penny, netto, kaufland, bjs wholesale, smart and final, grocery outlet, hellofresh, hello fresh, blue apron, gousto, farmfoods, hema, total wine, bevmo, majestic wine\nfood =9: seven_eleven, wawa, sheetz, circle k, quiktrip, buc-ee's, buc-ees, bucees, casey's, greggs bakery\nfood home clothes =75: walmart, wal-mart, target, costco, sam's club, sams club, kmart, big w, bj's\neat =7: starbucks, costa, costa coffee, caffe nero, cafe nero, caff\xe8 nero, nero, pret, pret a manger, dunkin, dunkin donuts, dunkin' donuts, dunkin', tim hortons, tim horton's, tims, peet's, peets, dutch bros, blue bottle, philz, caribou coffee, black sheep coffee, gail's, gails, greggs, krispy kreme, dairy queen, baskin robbins, ben and jerry's scoop shop, cold stone, jamba juice, jamba, einstein bagels, cinnabon, auntie anne's, auntie annes, insomnia cookies, crumbl\neat =14: mcdonald's, mcdonalds, mcdonald, mickey d's, maccies, mcd's, maccas, burger king, wendy's, wendys, kfc, popeyes, chick-fil-a, chick fil a, chickfila, taco bell, chipotle, qdoba, subway, jimmy john's, jimmy johns, jersey mike's, jersey mikes, five_guys, in-n-out, in n out, in and out burger, shake shack, whataburger, sonic, arby's, arbys, jack in the box, hardee's, hardees, carl's jr, carls jr, raising cane's, raising canes, wingstop, zaxby's, culver's, culvers, white castle, panda express, panera, panera bread, sweetgreen, cava, itsu, wasabi, leon, tortilla, burrito bowl, domino's, dominos, pizza hut, papa john's, papa johns, papa john, little caesars, little caesar's, pizza express, pizzaexpress, franco manca, wagamama, wagamamas, nando's, nandos, yo sushi, honest burgers, five below burger\neat =32: uber eats, ubereats, doordash, door dash, grubhub, grub hub, deliveroo, just eat, justeat, postmates, seamless, menulog, wolt, lieferando, foodora, olive garden, applebee's, applebees, chili's, ihop, denny's, dennys, waffle house, cracker barrel, cheesecake factory, the cheesecake factory, texas roadhouse, outback, outback steakhouse, red lobster, buffalo wild wings, bdubs, red robin, tgi fridays, tgi friday's, hooters, zizzi, prezzo, ask italian, bella italia, dishoom, toby carvery, harvester, wetherspoons, wetherspoon, spoons, wetherspoon's, benihana, pf chang's, pf changs, hard rock cafe, vapiano\ncare =22: boots, superdrug, cvs, walgreens, walgreen's, rite aid, duane reade, sephora, ulta, lush, bath and body works, bath & body works, the body shop, body shop, glossier, dm, rossmann, savers, space nk, dollar shave club, harry's, l'occitane, mac cosmetics\nclothes =50: h&m, h and m, h & m, hm, zara, primark, uniqlo, gap, the gap, old navy, forever_21, tk maxx, tkmaxx, tj maxx, tjmaxx, t.j. maxx, marshalls, ross, burlington, nordstrom, nordstrom rack, macy's, macys, bloomingdale's, kohl's, kohls, jcpenney, jc penney, banana republic, j crew, j. crew, urban outfitters, anthropologie, asos, shein, boohoo, next, new look, topshop, river island, marks and spencer, marks & spencer, m&s, m and s, matalan, peacocks, monki, cos, mango store, bershka, pull and bear, pull & bear, weekday, levi's, levis, lululemon, victoria's secret, victorias secret, abercrombie, hollister, american eagle, patagonia, north face, the north face, tommy hilfiger, ralph lauren, calvin klein, vinted, depop, poshmark, thredup, thrift store, thrift shop, charity shop, goodwill, second hand shop, carhartt, zalando, c&a, debenhams, john lewis fashion, burberry, gucci, prada, everlane, aritzia, zappos clothing\nshoes clothes =75: foot locker, footlocker, clarks, schuh, dr martens, doc martens, dsw, vans, converse, birkenstock, crocs, timberland, zappos, office shoes, famous footwear\nsport clothes fun =60: nike, adidas, puma, under armour, gymshark, decathlon, sports direct, jd sports, dick's sporting goods, dicks sporting goods, dick's, academy sports, rei, go outdoors, foot asylum, intersport\ntech =90: best buy, currys, curry's, apple store, the apple store, micro center, microcenter, newegg, gamestop electronics, mediamarkt, media markt, saturn, jb hi-fi, b and h, radio shack, samsung, dell, logitech, anker, belkin, bose, sonos\ngaming fun tech =45: gamestop, game stop, playstation store, xbox live, xbox game pass, game pass, playstation plus, ps plus, nintendo online, epic games, blizzard, riot games, nintendo eshop, eshop\nhome furniture =35: homegoods, home goods, home bargains, b&m, b and m, dunelm, wilko, the range, robert dyas, homebase, lakeland, container store, the container store, bed bath and beyond, bed bath & beyond, tiger, flying tiger, big lots, crate and barrel, crate & barrel, williams sonoma, sur la table, tupperware party\nhome food =12: dollar_tree, dollar_general, family_dollar, dollar_store, poundland, poundstretcher, poundworld, pound_shop, five_below, ninety-nine_cent_store, action, tedi\nfurniture home =90: ikea, wayfair, west elm, pottery barn, made.com, dfs, habitat, cb2, article furniture, ashley furniture, rooms to go, john lewis, oak furnitureland, sofology, maisons du monde, laura ashley, mattress firm, casper\ntools home garden =45: home depot, the home depot, lowe's, lowes, ace hardware, b&q, b and q, screwfix, toolstation, wickes, menards, harbor freight, true value, bunnings, hardware store, diy store, travis perkins, sherwin williams\ncrafts hobby fun =22: michaels, michael's, hobby lobby, joann, jo-ann, joann fabrics, hobbycraft, blick, the works\noffice school =22: staples store, office depot, office max, ryman, rymans, wh smith, whsmith, kinko's, fedex office, paperchase\nbooks fun school =18: barnes and noble, barnes & noble, waterstones, blackwell's, foyles, half price books, audible credit, thriftbooks\nfuel car transit =48: shell, bp, esso, exxon, exxonmobil, exxon mobil, mobil, chevron, texaco, sunoco, arco, valero, marathon, conoco, phillips 66, citgo, gulf, sinclair, speedway, love's, pilot, total energies, jet, aral, tesla supercharger, gridserve, instavolt, pod point, chargepoint, electrify america, electrify, ionity, evgo, murphy usa\ncar =60: autozone, auto zone, advance auto parts, advance auto, o'reilly, o'reilly's, oreilly auto parts, napa, pep boys, jiffy lube, midas, halfords, kwik fit, kwikfit, discount tire, firestone, goodyear, valvoline, safelite, carglass, autoglass, euro car parts, aaa, the aa, rac\ntransit =16: sbb, sncf, trenitalia, renfe, eurostar, uber, lyft, bolt, ola, free now, freenow, curb, via, waymo, addison lee, zipcar, lime, bird scooter, citi bike, citibike, santander bike, tfl, mta, bart, caltrain, amtrak, greyhound, megabus, flixbus, national express, trainline, the trainline, national rail, lner, gwr, avanti, eurostar, northern rail, scotrail, septa, wmata, metro north, lirr, nj transit, translink, stagecoach, first bus, arriva, gett, blablacar, deutsche bahn\ntravel transit fun =190: airbnb, cabin, air bnb, booking.com, booking dot com, expedia, hotels.com, vrbo, hostelworld, marriott, hilton, hyatt, holiday inn, best western, premier inn, travelodge, ibis, motel_6, super_8, days inn, hampton inn, four seasons, ryanair, easyjet, easy jet, british airways, jet2, wizz air, delta, united airlines, united, american airlines, southwest, southwest airlines, jetblue, jet blue, spirit airlines, frontier airlines, alaska airlines, lufthansa, air canada, qantas, emirates, klm, air france, hertz, enterprise, avis, budget rental, sixt, europcar, turo, kayak, skyscanner, tui, center parcs, butlins\nkids clothes =35: carter's, carters, oshkosh, buy buy baby, mothercare, mamas and papas, the children's place, gymboree\ntoys kids fun gifts =30: toys r us, smyths, smyths toys, the entertainer, hamleys, build-a-bear, build a bear, lego store, disney store\npets =40: petsmart, pet smart, petco, chewy, pets at home, petco grooming, barkbox, bark box, butternut box, pet supplies plus, jollyes, zooplus\nhealth =30: cvs pharmacy, walgreens pharmacy, boots pharmacy, lloyds pharmacy, specsavers, vision express, lenscrafters, warby parker, bupa, kaiser, kaiser permanente, cvs minute clinic, gnc, holland and barrett, holland & barrett, vitamin shoppe, betterhelp, better help, nhs, labcorp, quest diagnostics\nsubs fun =13: netflix, spotify, disney plus, disney+, disney, hulu, hbo, hbo max, max subscription, amazon prime, prime video, prime, prime membership, apple music, apple tv, apple tv plus, apple tv+, apple one, icloud, i cloud, icloud storage, google one, google storage, google drive, dropbox, youtube premium, youtube tv, youtube music, youtube, paramount plus, paramount+, peacock, espn plus, espn+, sling, crunchyroll, now tv, sky, dazn, audible, kindle unlimited, tidal, deezer, soundcloud, pandora, siriusxm, sirius xm, sirius, new york times, ny times, nyt, the times, wall street journal, washington post, the guardian, the economist, economist, substack, medium, chatgpt, chat gpt, claude, openai, midjourney, github, adobe, photoshop, creative cloud, microsoft 365, office 365, canva, notion, linkedin premium, tinder, bumble, hinge, duolingo, headspace, calm, strava, nordvpn, expressvpn, onepassword, twitch, britbox, starz, showtime, mubi, itunes, evernote, grammarly, zoom\nsport fun =38: planet fitness, puregym, pure gym, la fitness, equinox, orangetheory, orange theory, 24_hour_fitness, gold's gym, golds gym, anytime fitness, the gym group, david lloyd, virgin active, ymca, the y, lifetime fitness, crunch fitness, crunch, peloton, soulcycle, classpass, fitness first, mcfit\nphone subs housing =45: verizon, at&t, att, at and t, t-mobile, t mobile, tmobile, sprint, mint mobile, cricket wireless, cricket, metro pcs, boost mobile, google fi, visible, vodafone, o2, ee, three_mobile, giffgaff, giff gaff, sky mobile, tesco mobile, lebara, voxi, smarty, telstra, optus, rogers, bell canada\nsubs housing tech =55: comcast, xfinity, spectrum, cox, virgin media, bt, talktalk, talk talk, plusnet, hyperoptic, community fibre, fios, verizon fios, centurylink, directv, dish network\nhousing =90: british gas, octopus energy, octopus, edf, eon, e.on, scottish power, ovo, ovo energy, bulb, thames water, severn trent, con ed, coned, con edison, pg&e, pge, pg and e, duke energy, national grid, dominion energy, southern california edison, public storage, u-haul, uhaul, tv licensing\ninsurance car housing =95: geico, state farm, progressive, allstate, liberty mutual, farmers insurance, usaa, nationwide, direct line, aviva, admiral, churchill, axa, lemonade insurance, esurance, allianz\ninsurance health =150: blue cross, blue cross blue shield, aetna, cigna, united healthcare, humana\npost office home =12: ups, usps, fedex, fed ex, dhl, royal mail, evri, hermes, dpd, parcelforce, the ups store\ngifts gov =30: unicef, oxfam, salvation army, red cross, british heart foundation, cancer research, doctors without borders, wwf, greenpeace, save the children, wikipedia\ngifts =25: hallmark, card factory, clintons, moonpig, 1-800-flowers, interflora, bloom and wild, bloom & wild, etsy, yankee candle, not on the high street, funky pigeon, patch plants\nfun =16: amc, regal, regal cinemas, cineworld, odeon, vue, vue cinema, imax, cinemark, alamo drafthouse, everyman, dave and buster's, dave & buster's, dave and busters, topgolf, top golf, chuck e cheese, disneyland, disney world, legoland, six flags, universal studios, seaworld, alton towers, thorpe park, madame tussauds, national trust, tate modern, live nation, fandango, seatgeek, seat geek\nsavings =100: vanguard, fidelity, robinhood, charles schwab, schwab, coinbase, trading_212, etoro, trade republic, freetrade, hargreaves lansdown, moneybox, acorns, wealthfront, betterment, scalable capital\n? =30: amazon, ebay, e-bay, facebook marketplace, craigslist, gumtree, temu, aliexpress, ali express, wish, argos, paypal purchase, klarna, qvc, groupon, selfridges, harrods, john lewis partnership, department store, mall, shopping mall, shopping centre, shopping center, online, flea market, car boot sale, yard sale, garage sale, shopping, stuff, things, bits and pieces, bits and bobs, misc, miscellaneous\n",!0)
return w},
$S:z+28}
A.cA5.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
for(w=C.c.W(d).split("\n"),v=w.length,u=this.a,t=x.s,s=0;s<w.length;w.length===v||(0,B.o)(w),++s){r=w[s]
q=C.c.by(r,":")
p=C.c.O(r,0,q).split("=")
o=B.c([],t)
for(n=C.c.W(p[0]).split(" "),m=n.length,l=0;l<m;++l){k=n[l]
if(k!=="?")o.push(k)}j=new A.oN(o,B.cz(C.c.W(p[1])),e)
for(o=C.c.a7(r,q+1).split(","),n=o.length,l=0;l<n;++l){m=C.c.W(o[l])
if(m.length!==0)u.cH(m,new A.cA3(j))}}},
$S:449}
A.cA3.prototype={
$0(){return this.a},
$S:z+29}
A.czX.prototype={
$2(d,e){return C.c.b7(" ",e).gt(0)+1>d?C.c.b7(" ",e).gt(0)+1:d},
$S:188};(function installTearOffs(){var w=a._static_1,v=a._instance_1u
w(A,"dfc","dZO",30)
w(A,"egg","edB",6)
v(A.Gj.prototype,"gH3","cW",23)
w(A,"egi","e70",6)
w(A,"egh","e6Z",31)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(B.j2,[A.czq,A.czS,A.czx,A.czQ,A.czO,A.czP,A.cuk,A.cup,A.cuu,A.cst,A.cub,A.cut,A.czU,A.czV,A.czW,A.aGq,A.aGC,A.aGD,A.aGE,A.aGt,A.aGu,A.aGv,A.aGw,A.aGx,A.aGy,A.aGA,A.aGB,A.aGz,A.aGr,A.aGs,A.czY,A.czZ,A.cA_,A.cA0,A.cA1,A.aGN,A.aGO,A.aGU,A.aGP,A.aGQ,A.aGR,A.aGS,A.aGT,A.aGK,A.aGL,A.aGM,A.aGH,A.aGI,A.c5i,A.c5g,A.c5h,A.c5j,A.c5c,A.c5d,A.c5b,A.c59,A.c5e,A.c5f,A.c5a,A.c64,A.c65,A.c5U,A.c5V,A.c5Z,A.c60,A.c3Z,A.c4_,A.c67,A.c68,A.c69,A.c6a,A.c6b,A.c2Q,A.c2R,A.c46,A.c41,A.c42,A.c43,A.c44,A.c45,A.c4E,A.c52,A.c53,A.c51,A.c57,A.c58,A.c4r,A.c4k,A.c4l,A.c4A,A.c4C,A.c3Q,A.c3P,A.c3O,A.c37,A.c38,A.c39,A.c3k,A.c3l,A.c3m,A.c3n,A.c3p,A.c36,A.c3o,A.c3q,A.c4R,A.c4S,A.c4T,A.c4U,A.c2U,A.c2V,A.c2W,A.c2Y,A.c2Z,A.c40,A.c5w,A.c5x,A.c5y,A.c5l,A.c5m,A.c5u,A.c5v,A.c5o,A.c5p,A.c5q,A.c5r,A.c5s,A.c5t,A.c5k,A.c35,A.c3z,A.c3A,A.c3B,A.c3G,A.c3H,A.c3I,A.c3J,A.c3K,A.c5C,A.c5D,A.c4P,A.c5P,A.c5Q,A.c5S,A.c5E,A.c5F,A.c5G,A.c5H,A.c5I,A.bEV,A.bEj,A.bEk,A.bEm,A.bEz,A.bEA,A.bEB,A.bEM,A.bEN,A.bEO,A.bEP,A.bEQ,A.bER,A.bES,A.bET,A.bEC,A.bEh,A.bDW,A.bDX,A.bDY,A.bE7,A.bE8,A.bE9,A.bEa,A.bEb,A.bEc,A.bEd,A.bEv,A.bEw,A.bGJ,A.bGK,A.bGV,A.bH2,A.bHa,A.bHc,A.bH3,A.bH4,A.bHb,A.bH5,A.bH6,A.bH7,A.bH8,A.bGL,A.bGM,A.bGN,A.bGO,A.bGP,A.bGQ,A.bGR,A.bGS,A.bGT,A.bGU,A.bGW,A.bGX,A.bGY,A.bGZ,A.bH_,A.bH0,A.bH1,A.bHE,A.bHu,A.bHv,A.bHt,A.bHy,A.bHz,A.bHs,A.bHr,A.bGH,A.bGq,A.bGr,A.bGs,A.bGz,A.bGA,A.bGB,A.bGC,A.bGD,A.bGF,A.bGG,A.bGt,A.bGu,A.bGv,A.bGw,A.bGx,A.bGy,A.bHd,A.bHe,A.bHf,A.bHj,A.bHk,A.bHl,A.bHm,A.bHn,A.bHo,A.bHp,A.bHq,A.bHh,A.bHi,A.bHX,A.bHY,A.bHJ,A.bHI,A.bHH,A.bHG,A.bHT,A.bHF,A.aHE,A.aHF,A.aHL,A.aHw,A.aHv,A.aHG,A.aHH,A.aHA,A.aHM,A.aHN,A.aHJ,A.aHI,A.aHB,A.aHC,A.aHD,A.aHt,A.aHu,A.bSK,A.bSL,A.bSM,A.bSX,A.bT7,A.bTi,A.bTt,A.bTu,A.bTv,A.bTw,A.bTx,A.bSN,A.bSO,A.bSP,A.bSQ,A.bSR,A.bSS,A.bST,A.bSU,A.bSV,A.bSW,A.bSY,A.bSZ,A.bT_,A.bT0,A.bT1,A.bT2,A.bT3,A.bT4,A.bT5,A.bT6,A.bT8,A.bT9,A.bTa,A.bTb,A.bTc,A.bTd,A.bTe,A.bTf,A.bTg,A.bTh,A.bTj,A.bTk,A.bTl,A.bTm,A.bTn,A.bTo,A.bTp,A.bTq,A.bTr,A.bTs,A.bSI,A.bSJ,A.bSE,A.bTy,A.bTz,A.bSF,A.bSG,A.bUR,A.bXR,A.bXz,A.bYM,A.bYL,A.bXS,A.bXT,A.bXU,A.bXV,A.bXW,A.bXX,A.bXY,A.bY8,A.bYj,A.bYu,A.bYF,A.bYG,A.bYH,A.bYI,A.bYJ,A.bXZ,A.bY_,A.bY0,A.bY1,A.bY2,A.bY3,A.bY4,A.bY5,A.bY6,A.bY7,A.bY9,A.bYa,A.bYb,A.bYc,A.bYd,A.bYe,A.bYf,A.bYg,A.bYh,A.bYi,A.bYk,A.bYl,A.bYm,A.bYn,A.bYo,A.bYp,A.bYq,A.bYr,A.bYs,A.bYt,A.bYv,A.bYw,A.bYx,A.bYy,A.bYz,A.bYA,A.bYB,A.bYC,A.bYD,A.bYE,A.bXP,A.bXA,A.bXB,A.bXC,A.bXE,A.bXF,A.bXG,A.bXH,A.bXM,A.bXN,A.bXI,A.bXJ,A.bXK,A.bXL,A.bZr,A.bZA,A.bZB,A.bYR,A.bZc,A.bYU,A.bYV,A.bZ4,A.bYS,A.bZ5,A.bZ6,A.bZ7,A.bZ8,A.bZ9,A.bZa,A.bZd,A.bZb,A.bYX,A.bYY,A.bYZ,A.bZ_,A.bZ0,A.bZ1,A.bZ2,A.bZ3,A.bZF,A.bZG,A.bZD,A.bZE,A.bZw,A.bZx,A.bZy,A.bZz,A.bZf,A.bZg,A.bZh,A.bZs,A.bZt,A.bZu,A.bZv,A.bZp,A.bZq,A.bZo,A.bZn,A.bZj,A.bZi,A.bZm,A.bZk,A.bZl,A.c7O,A.c7P,A.c6R,A.c6S,A.c6T,A.c73,A.c7e,A.c7p,A.c7A,A.c7J,A.c7K,A.c7L,A.c7M,A.c6U,A.c6V,A.c6W,A.c6X,A.c6Y,A.c6Z,A.c7_,A.c70,A.c71,A.c72,A.c74,A.c75,A.c76,A.c77,A.c78,A.c79,A.c7a,A.c7b,A.c7c,A.c7d,A.c7f,A.c7g,A.c7h,A.c7i,A.c7j,A.c7k,A.c7l,A.c7m,A.c7n,A.c7o,A.c7q,A.c7r,A.c7s,A.c7t,A.c7u,A.c7v,A.c6Q,A.c7w,A.c7x,A.c7y,A.c7z,A.c7B,A.c7C,A.c7D,A.c7E,A.c7F,A.c7G,A.c7H,A.c7I,A.c7N,A.aHP,A.aI_,A.aI0,A.aIM,A.aIN,A.aIO,A.aIp,A.aIr,A.aIs,A.aIq,A.aIt,A.aI2,A.aI3,A.aI4,A.aI5,A.aI6,A.aIv,A.aII,A.aIw,A.aIx,A.aIJ,A.aIK,A.aIL,A.aIA,A.aIB,A.aIC,A.aIE,A.aIu,A.aIF,A.aIG,A.aHQ,A.aHR,A.aHS,A.aHT,A.aHU,A.aHV,A.aHW,A.aHX,A.aHY,A.aHZ,A.aHO,A.aI8,A.aI9,A.aIa,A.aIg,A.aIh,A.aIi,A.aIj,A.aIk,A.aI7,A.aIl,A.aIm,A.aIn,A.aIb,A.aIc,A.aId,A.aIe,A.aIf,A.cA2,A.aFl,A.aFj,A.cA7,A.cxE,A.cxp,A.cxy,A.cxo])
w(B.lQ,[A.czR,A.czr,A.czs,A.czt,A.czE,A.czH,A.czI,A.czJ,A.czK,A.czL,A.czM,A.czN,A.czu,A.czv,A.czw,A.czy,A.czz,A.czA,A.czB,A.czC,A.czD,A.czF,A.czG,A.cuA,A.csG,A.csH,A.csI,A.csT,A.ct3,A.cte,A.ctp,A.ctA,A.ctL,A.ctW,A.cu5,A.csJ,A.css,A.csK,A.csL,A.csr,A.cu6,A.csM,A.csN,A.csO,A.aGG,A.aGJ,A.c61,A.c48,A.c49,A.c4a,A.c4c,A.c4d,A.c4e,A.c4f,A.c4G,A.c54,A.c55,A.c56,A.c4s,A.c4t,A.c4n,A.c4p,A.c4q,A.c4u,A.c4v,A.c4w,A.c3R,A.c3S,A.c3T,A.c3U,A.c5n,A.bEi,A.bEl,A.bEn,A.bGI,A.bH9,A.bHw,A.bHx,A.bHA,A.bHB,A.bHC,A.bHD,A.bGE,A.bHg,A.bHW,A.bHK,A.bHL,A.bHM,A.bHO,A.bHP,A.bHQ,A.bHR,A.bHS,A.bHU,A.bHV,A.bHN,A.aHz,A.aHx,A.aHK,A.bYK,A.bXQ,A.bXO,A.bXD,A.bZC,A.bYW,A.bYT,A.aI1,A.aIo,A.aID,A.aIH,A.aIy,A.aIz,A.aFk,A.cA6,A.cA5,A.czX])
w(B.at,[A.qb,A.DS,A.aGp,A.aGF,A.aqw,A.kt,A.zg,A.c6P,A.by,A.q9,A.oN])
w(B.nI,[A.cnz,A.aHy,A.bZe,A.cwr,A.cwq,A.cA4,A.cA3])
v(A.Gj,E.qp)
v(A.Oy,E.pg)
v(A.t8,B.zh)})()
B.wC(b.typeUniverse,JSON.parse('{"Gj":{"qp":[]},"Oy":{"pg":[]}}'))
var y={c:"[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))",a:"^\\W*(?:my )?[a-z]+ (?:paid|gave|sent) me (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)? for (?:the |my )?([a-z][a-z' -]*?)\\W*$"}
var x=(function rtii(){var w=B.a6
return{l:w("W<i,i>"),I:w("W<i,l>"),M:w("a2<i>"),F:w("by"),e:w("oN"),U:w("G<by>"),k:w("G<qb>"),g:w("G<A<by>>"),R:w("G<aM>"),O:w("G<cr>"),w:w("G<+(cR,i)>"),o:w("G<+(i,cr)>"),m:w("G<+(i,l)>"),c:w("G<+(u,A<l>)>"),f:w("G<+(l,i)>"),A:w("G<+(l,l,aM)>"),s:w("G<i>"),u:w("G<r>"),t:w("G<l>"),q:w("G<i?>"),B:w("qp"),v:w("bI<i,wo>"),C:w("au<i,i>"),X:w("i2<i>"),a:w("aM"),d:w("cA"),N:w("i"),i:w("n<aM>"),p:w("n<cr>"),D:w("il<i>"),V:w("u"),S:w("l"),T:w("i?"),H:w("em")}})();(function constants(){var w=a.makeConstList
D.ak=new A.t8(0,"word")
D.aky=new A.by(D.ak,"","same_category",0,null,!1,!1,0,null,!1,null,!1)
D.bW=new A.t8(2,"sep")
D.Fk=new A.by(D.bW,",",",",0,null,!1,!1,0,null,!1,null,!1)
D.uJ=new A.by(D.ak,"the","the",0,null,!1,!1,0,null,!1,null,!1)
D.Fl=new A.by(D.ak,"two","two",0,null,!1,!1,0,null,!1,null,!1)
D.akA=new A.by(D.ak,"that","that",0,null,!1,!1,0,null,!1,null,!1)
D.fk=new A.t8(3,"fix")
D.akB=new A.by(D.fk,"not","!!",0,null,!1,!1,0,null,!1,null,!1)
D.Fm=new A.by(D.ak,"one","one",0,null,!1,!1,0,null,!1,null,!1)
D.akC=new A.by(D.ak,"everything","everything",0,null,!1,!1,0,null,!1,null,!1)
D.Fn=new A.by(D.ak,"except","except",0,null,!1,!1,0,null,!1,null,!1)
D.akD=new A.by(D.ak,"of","of",0,null,!1,!1,0,null,!1,null,!1)
D.a_=new A.t8(1,"num")
D.dN=new A.t8(4,"date")
D.iK=new A.t8(5,"rhythm")
D.y2=new A.t8(6,"pot")
D.dO=new A.t8(7,"cat")
D.cNJ=w(["konto","giro","account","checking","current account","bank"],x.s)
D.cKT=w(["checking account","checkings account","checking","checkings","chequing account","chequing","current account","bank account","main account","normal account","regular account","debit card","debit","bank","the bank","account","current"],x.s)
D.eAu=new B.aN("account_balance_rounded",D.cNJ,D.cKT)
D.d0f=w(["bargeld","bar","cash","wallet"],x.s)
D.cB5=w(["cash","wallet","cash wallet","in hand"],x.s)
D.eBl=new B.aN("mdi_cash",D.d0f,D.cB5)
D.d2B=w(["tagesgeld","spar","saving","rainy","notgroschen"],x.s)
D.cTD=w(["savings account","saving account","saving accounts","savings","savings pot","saving","my savings","high yield savings","high-yield savings","high yield savings account"],x.s)
D.eAV=new B.aN("",D.d2B,D.cTD)
D.d_T=w(["paypal","pay pal","paypal account","pay pal account"],x.s)
D.eAn=new B.aN("",K.md,D.d_T)
D.cy6=w(["kredit","credit","visa","mastercard","amex"],x.s)
D.ct9=w(["credit card","credit","visa","visa card","mastercard","amex","american express"],x.s)
D.eAR=new B.aN("",D.cy6,D.ct9)
D.dfb=w(["depot","broker","stock","aktien","invest","trade","etf"],x.s)
D.cVt=w(["brokerage account","brokerage","broker","investment account","investments","stocks","portfolio","stock account","depot","investing account"],x.s)
D.eB2=new B.aN("",D.dfb,D.cVt)
D.cyn=w([D.eAu,D.eBl,D.eAV,D.eAn,D.eAR,D.eB2],B.a6("G<+(i,A<i>,A<i>)>"))
D.akz=new A.by(D.ak,"last","last",0,null,!1,!1,0,null,!1,null,!1)
D.cHq=w([D.uJ,D.akz,D.Fl],x.U)
D.cl=w([],x.U)
D.Ob=w(["first","second","third","fourth"],x.s)
D.akE=new A.by(D.ak,"both","both",0,null,!1,!1,0,null,!1,null,!1)
D.deG=w([D.akE],x.U)
D.dOK={half:0,third:1,quarter:2,fifth:3}
D.ks=new B.W(D.dOK,[2,3,4,5],x.I)
D.dRW={"wall?[\\s-]mart|wal[\\s-]mart|wallmart|warm\\s?art|all\\s?mart":0,"trader\\s+(?:joes|jose|joe|jo's|joseph)|trade\\s+or\\s+joe'?s|traitor\\s+joe'?s":1,"cost\\s?co|costa\\s+co|cosco|cost\\s+go":2,"star\\s+(?:bucks|bux|box|books)|starbux|starbacks":3,"(?:mc|mac|mick|make)\\s+(?:donald'?s?|donnells?)|macdonald'?s?|mick\\s?d'?s":4,"wall?\\s+(?:greens?|grins?)|walgreen|wallgreens":5,"tess?\\s+co|tescos|test\\s+co|tesko":6,"al\\s?di|all\\s+d|all\\s+dee|aldy|old\\s+e|oldie|audi\\s+store":7,"sains?\\s+(?:berr?y'?s?|berries|burys?)|sainsberr?ys?|sands?\\s?burys?":8,"net\\s?(?:flicks|flix|fix|flex)(?<!netflix)":9,"spot\\s+(?:if\\s+(?:i|y|eye)|a\\s+fy|ify|of\\s+i|fi)|sporty\\s?fy|spotifi":10,"(?:i|eye|ai)\\s+(?:key\\s?a|kea|kia|kiya)|ik[iy]ea?|ikeya|akia":11,"home\\s+(?:depo|deepo|dee\\s?po|deport)|homedepot":12,"chick[\\s-]?(?:fill?[ae]t?|fil|full|flay|for\\s+lay|phil)(?:[\\s-](?:a|et|la|lay))?|chic\\s+fil\\s+a":13,"chip\\s?(?:oatley|oltay|poultry|ole?y|otle)|chipoltay|chipolte|chi\\s?potle(?<!chipotle)":14,"five\\s+(?:guise|gize|guy|guides)|5\\s+guys":15,"dunk\\s+in(?:'?\\s+donuts)?|duncan(?:\\s+donuts)":16,"whole\\s+food|hole\\s+foods?|wholefoods":17,"tee?\\s?j\\s?ma(?:x|xx|cks)|tj\\s+max":18,"best\\s+(?:by|bye)":19,"safe\\s+way":20,"(?:pub\\s?licks|public\\s?s|pub\\s+lix)":21,"weg\\s?(?:mens|man)s?(?<!wegmans)":22,"door\\s+(?:dash|dashed)":23,"(?:deliver|deliber)\\s+roo|delivery\\s?roo":24,"(?:pre\\s?mark|prime\\s?ark|pry\\s?mark)":25,"(?:h|age)\\s+(?:and|n|&)\\s+m":26,"wait\\s+rose|weight\\s?rose":27,"more(?:is|\\s+is)\\s?ons?|morrison|morisons":28,"greg'?s|gregs|greggs'":29,"(?:c|see)\\s+v\\s+s":30,"cofee|coffe|coffie|cofffee|kofi":31,"restaraunt|restaurante?|resturant|restarant":32,"grocerys|grocerie|grossery|groseries":33,"a\\.\\s?t\\.\\s?m\\.?|a\\s+t\\s+m":34}
D.dGn=new B.W(D.dRW,["Walmart","Trader Joe's","Costco","Starbucks","McDonald's","Walgreens","Tesco","Aldi","Sainsbury's","Netflix","Spotify","IKEA","Home Depot","Chick-fil-A","Chipotle","Five Guys","Dunkin","Whole Foods","TJ Maxx","Best Buy","Safeway","Publix","Wegmans","DoorDash","Deliveroo","Primark","H&M","Waitrose","Morrisons","Greggs","CVS","coffee","restaurant","groceries","ATM"],x.l)
D.dNX={zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19}
D.fr=new B.W(D.dNX,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19],x.I)
D.dQ_={"(?:7|seven)[\\s-]*(?:11|eleven)":0,"(?:5|five)\\s+guys?":1,"(?:5|five)\\s+below":2,"forever\\s+(?:21|twenty[\\s-]*one)":3,"motel\\s+(?:6|six)":4,"super\\s+(?:8|eight)":5,"(?:24|twenty[\\s-]*four)\\s+hour\\s+fitness":6,"trading\\s+(?:212|two\\s+one\\s+two)":7,"dollar\\s+tree":8,"dollar\\s+general":9,"family\\s+dollar":10,"dollar\\s+(?:store|shop)":11,"(?:pound|\xa31|1\\s+pound|one\\s+pound|euro)\\s+shop":12,"(?:99|ninety[\\s-]*nine)\\s*(?:cents?|p)?\\s+(?:only\\s+)?stores?":13,"(?:3|three)\\s+mobile":14,"(?:7|seven)[\\s-]*up":15,"wd[\\s-]*(?:40|forty)":16,"1[\\s-]?password|one\\s?password":17,"o\\s?two(?=\\s+(?:bill|contract|phone))":18,"401\\s?\\(?k\\)?|four\\s+oh\\s+one\\s?k":19,"(?:microsoft|office)\\s+(?:365|three\\s+sixty[\\s-]*five)":20,"(?:six|6)[\\s-]?pack":21,"(?:1|one)[\\s-]?way\\s+ticket":22}
D.dH9=new B.W(D.dQ_,["Seven_Eleven","Five_Guys","Five_Below","Forever_21","Motel_6","Super_8","24_Hour_Fitness","Trading_212","Dollar_Tree","Dollar_General","Family_Dollar","Dollar_Store","Pound_Shop","Ninety-Nine_Cent_Store","Three_Mobile","soda","tools","OnePassword","O2","pension","subscription","case of beer","train ticket"],x.l)
D.dSp={january:0,february:1,march:2,april:3,may:4,june:5,july:6,august:7,september:8,october:9,november:10,december:11,jan:12,feb:13,mar:14,apr:15,jun:16,jul:17,aug:18,sept:19,sep:20,oct:21,nov:22,dec:23}
D.h7=new B.W(D.dSp,[1,2,3,4,5,6,7,8,9,10,11,12,1,2,3,4,6,7,8,9,9,10,11,12],x.I)
D.dNS={twenty:0,thirty:1,forty:2,fourty:3,fifty:4,sixty:5,seventy:6,eighty:7,ninety:8}
D.z7=new B.W(D.dNS,[20,30,40,40,50,60,70,80,90],x.I)
D.dRK={two:0,three:1}
D.dHo=new B.W(D.dRK,[2,3],x.I)
D.dNN={ten:0,fifteen:1,twenty:2,thirty:3,forty:4,fifty:5,tenner:6,fiver:7,hundred:8}
D.dIU=new B.W(D.dNN,[10,15,20,30,40,50,10,5,100],x.I)
D.dQB={one:0,a:1,an:2,"couple of":3,"a couple of":4,other:5,second:6,third:7,fourth:8,few:9}
D.W7=new B.W(D.dQB,[1,1,1,2,2,2,2,3,4,3],x.I)
D.dMV={"little|lid\\s?ll?|leedle|lidel|lyddle":0,"tar\\s+get|targets":1,shall:2,"subs?\\s+way":3,"as\\s+the\\s+(?=\\$?\\d)|as\\s+da|azda":4}
D.dJj=new B.W(D.dMV,["Lidl","Target","Shell","Subway","Asda"],x.l)
D.dQO={two:0,three:1,four:2,five:3,six:4,seven:5,eight:6,nine:7,ten:8,twelve:9}
D.We=new B.W(D.dQO,[2,3,4,5,6,7,8,9,10,12],x.I)
D.dO9={dollars:0,dollar:1,"us dollars":2,"american dollars":3,usd:4,pounds:5,pound:6,quid:7,gbp:8,euros:9,euro:10,eur:11}
D.zb=new B.W(D.dO9,["dollar","dollar","USD","USD","USD","GBP","GBP","GBP","GBP","EUR","EUR","EUR"],x.l)
D.dMi={monday:0,tuesday:1,wednesday:2,thursday:3,friday:4,saturday:5,sunday:6}
D.kw=new B.W(D.dMi,[1,2,3,4,5,6,7],x.I)
D.dMQ={one:0,two:1,three:2,four:3,five:4,six:5,seven:6,eight:7,nine:8,ten:9,eleven:10,twelve:11,thirteen:12,fourteen:13,fifteen:14,sixteen:15,seventeen:16,eighteen:17,nineteen:18,twenty:19,thirty:20,forty:21,fifty:22,sixty:23,seventy:24,eighty:25,ninety:26}
D.qc=new B.W(D.dMQ,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,30,40,50,60,70,80,90],x.I)
D.dRi={h:0,t:1,q:2,fo:3,fi:4}
D.Wk=new B.W(D.dRi,[2,3,4,4,5],x.I)
D.dOp={"(?:every|each) quarter|quarterly|(?:a|per) quarter":0,"(?:every|each) half year|half[ -]yearly|twice a year|semi-?annually":1,"(?:every|each) fortnight|fortnightly|biweekly|bi-weekly|a fortnight":2,"(?:every|each)(?: single)? month|monthly|(?:once )?(?:a|per) month(?! ago)":3,"(?:every|each)(?: single)? week|weekly(?! (?:shop|shopping|groceries))|(?:once )?(?:a|per) week(?! ago)":4,"(?:every|each)(?: single)? day|daily|(?:a|per) day(?! (?:ago|trip|pass|out))":5,"(?:every|each)(?: single)? year|yearly|annually|annual|(?:once )?(?:a|per) year(?! ago)":6,"(?:as |by |via |it's |that's )?(?:a |my )?(?:recurring|standing order|direct debit|repeating|fixed (?:cost|expense|payment)|regular (?:cost|expense|payment|bill))(?: (?:one|expense|cost|payment|bill|thing))?|on repeat":7}
D.dJR=new B.W(D.dOp,[G.kQ,G.kR,G.kP,G.f_,G.kO,G.kN,G.kS,G.f_],B.a6("W<i,+(e7,l)>"))
D.dNT={first:0,second:1,third:2,fourth:3,fifth:4,sixth:5,seventh:6,eighth:7,ninth:8,tenth:9,eleventh:10,twelfth:11,thirteenth:12,fourteenth:13,fifteenth:14,sixteenth:15,seventeenth:16,eighteenth:17,nineteenth:18,twentieth:19,thirtieth:20}
D.Wn=new B.W(D.dNT,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,30],x.I)
D.dPF={two:0,three:1,four:2}
D.dK1=new B.W(D.dPF,[2,3,4],x.I)
D.e3d=new B.d("every month","")
D.e3l=new B.d("(?:i )?(?:gave|handed) (?:them |him |her )?(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","note")
D.e9e=new B.d("(?:(?:i )?paid with |(?:i )?gave (?:them )?)(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: note| bill)?[\\s,]+(?:(?:and|got|with)\\W+)*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:back|change|in change)","note")
D.ebb=new B.d("(?:with |minus |less )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:from|by|paid by) (?:my )?(?!(?:me|savings|cash|the|checking|paypal)\\b)[a-z]+","minus")
D.ebj=new B.d("(?:were|down from|normally|usually) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: before)?","was")
D.ecN=new B.d("(?:the )?change from (?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) was (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)","note")
D.edx=new B.d("(?:for (?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us[\\s,]+)?(?:(?:so|that is) )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:a head|per head|a person|per person|apiece)","part")
D.edV=new B.d("of which (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is|were) (?:for )?[a-z]+(?:'s|\u2019s)","minus")
D.egU=new B.d("divided by (?<k>\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)","div")
D.eia=new B.d("(?:(?:was|got|it was) )?(?:marked down|reduced|knocked down|cut|discounted) to (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","part")
D.ekX=new B.d("(?:i'm|i am|i) (?:(?:only|just) )?(?:paying|pay|paid|covering|cover|covered) (?:a |one )?(?<f>half|third|quarter|fifth)(?: of (?:it|that))?","frac")
D.el1=new B.d("(?:with|minus|less|using) (?:a |my |the )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:voucher|coupon|gift card|discount|rebate)","minus")
D.elW=new B.d("(?:my )?[a-z]+ (?:gives|gave|pays|paid|is giving|will give|owes) me (?:back )?half(?: (?:back|of (?:it|that)))?","half")
D.em_=new B.d("(?:of which )?(?!(?:it|that|he|she)\\b)[a-z]+(?:'s|\u2019s) (?:was|is|part was|part is|share was|half was) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","minus")
D.enE=new B.d("(?:(?:with|minus|and got|got) )?(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) off","minus")
D.enY=new B.d("(?:i'm|i am|i) (?:(?:only|just) )?(?:paying|pay|covering|cover)(?: (?:only|just))? (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: of (?:it|that))?","part")
D.eoG=new B.d("between (?<k>\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?","div")
D.epm=new B.d("(?:i |we )?(?:only kept|kept only) the (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) [a-z ]+","part")
D.et4=new B.d("(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us[\\s,]+(?:(?:so|that is) )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) each","part")
D.eyi=new B.d("(?:for (?:two|both)(?: of us)?[\\s,]+)?my half","half")
D.ezk=new B.d("[a-z]+ (?:pays|paid|is paying|covers|covered) (?:his|her|their)(?: own)? (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:himself|herself|themselves|of it|of that))?","minus")
D.dQd={"":0,and:1,my:2,the:3}
D.eGf=new B.a2(D.dQd,4,x.M)
D.dRr={it:0,that:1,this:2,one:3,first:4,second:5}
D.eGi=new B.a2(D.dRr,6,x.M)
D.dQv={one:0,ones:1,other:2,first:3,second:4,third:5,last:6,both:7,cheaper:8,bigger:9,smaller:10,with:11,about:12,from:13}
D.eGq=new B.a2(D.dQv,14,B.a6("a2<at?>"))
D.dRx={savings:0,gov:1}
D.eGO=new B.a2(D.dRx,2,x.M)
D.dO8={subscription:0,membership:1,ticket:2,tickets:3,app:4,bill:5,game:6,games:7,class:8,classes:9,package:10}
D.eH1=new B.a2(D.dO8,11,x.M)
D.dOk={subs:0,insurance:1,phone:2,transit:3,travel:4,housing:5,sport:6}
D.eHU=new B.a2(D.dOk,7,x.M)
D.dNJ={tank:0,top:1,fine:2,club:3,show:4,lock:5,paint:6,iron:7,fan:8,pot:9,bin:10,ring:11,watch:12,tie:13,suit:14,dip:15,ice:16,max:17,bolt:18,next:19,gap:20,boots:21,target:22,via:23,ola:24,curb:25,stuff:26,things:27,calm:28,medium:29,action:30,wish:31,crown:32,filling:33,pay:34}
D.eI8=new B.a2(D.dNJ,35,x.M)
D.eIy=new B.eE([5,10,20,50,100,200],B.a6("eE<l>"))
D.dNr={says:0,said:1,thinks:2,remembers:3}
D.eJh=new B.a2(D.dNr,4,x.M)
D.dN0={trip:0,holiday:1,vacation:2,car:3,bar:4,ate:5,market:6,ticket:7,tickets:8,baby:9,dog:10,cat:11,flat:12,apartment:13,game:14,nails:15,phone:16,garden:17,table:18,bag:19,copies:20,printing:21,tank:22,gardening:23,horse:24,show:25,club:26,course:27,class:28,meal:29}
D.eJp=new B.a2(D.dN0,30,x.M)
D.dS2={cash:0,paypal:1,savings:2}
D.eJw=new B.a2(D.dS2,3,x.M)
D.dRv={since:0,until:1,till:2,from:3,starting:4,starts:5,ends:6,ending:7,runs:8,cancelled:9,canceled:10}
D.eJE=new B.a2(D.dRv,11,x.M)})();(function staticFields(){$.ecg=B.D(x.N,B.a6("oN?"))
$.dfa=!1
$.cXg=null
$.db8=!1
$.u7=!1
$.cXy=!1
$.dbF=B.D(x.N,B.a6("cR"))
$.e_4=B.aG(["subs","housing","power","insurance","phone"],x.N)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"eZr","axy",()=>{var v=D.h7.gci()
return"(?:"+v.aa(v,"|")+")"})
w($,"eZ1","dOj",()=>{var v,u,t,s=B.c([],B.a6("G<bC<i,oN>>"))
for(v=$.F_().gdn(),v=v.gI(v);v.k();){u=v.gu()
t=u.a
if(t.length>=6&&!C.c.j(t," "))s.push(u)}return s})
w($,"eVX","cSU",()=>{var v=B.a6("G<DS>")
return B.br(["pets",B.c([A.nl("Dog","dogs?|puppy|hunde?","dog|puppy|leash|kennel|poop bag|poo bag"),A.nl("Cat","cats?|kitten|katzen?","cat |cat$|kitten|kitty|litter|cattery|scratching"),A.nl("Horse","horses?|riding|pferde?","horse|farrier|hoof|saddle|hay"),A.nl("Birds","birds?|v\xf6gel","bird"),A.nl("Aquarium","fish|fishes|aquari[a-z]*|fish ?tank|fische|terrari[a-z]*","fish|goldfish|guppy|guppies|koi|aquari|terrari|water plants?"),A.nl("Small pets","small (?:pets|animals)|hamsters?|rabbits?|bunny|bunnies|guinea pigs?","hamster|rabbit|bunny|guinea pig|gerbil|hay")],v),"car",B.c([A.nl("Car","car|vehicle|auto","car|tire|tyre|mechanic|garage|oil change|brake|mot|wiper|toll|parking|fine|speeding|driving"),A.nl("Bike","bike|bicycle|cycling|fahrrad","bike|bicycle|inner tube|helmet"),A.nl("Motorbike","motorbike|motorcycle|motorrad","motorbike|motorcycle"),A.nl("Parking","parking|parken","park")],v),"transit",B.c([A.nl("Bus & train","bus|train|trains|metro|subway|bahn","bus|train|subway|metro|tube|tram|rail|oyster|pass"),A.nl("Taxi","taxis?|uber|cabs?","taxi|cab|uber|lyft|bolt|ride")],v),"health",B.c([A.nl("Dentist","dentist|teeth|dental|zahnarzt","dent|teeth|braces|crown|filling|orthodon"),A.nl("Doctor","doctors?|arzt","doctor|gp|specialist|dermat|hospital|physio|therap|surgery|checkup"),A.nl("Pharmacy","pharmacy|medicine|medication|apotheke","medic|meds|pharm|chemist|pill|prescription|painkiller|vitamin|aspirin|ibuprofen")],v)],x.N,B.a6("A<DS>"))})
w($,"eSy","dIL",()=>{var v,u,t=B.c([],x.w)
for(v=D.dGn.gdn(),v=v.gI(v);v.k();){u=v.gu()
t.push(new B.d(B.b("(?<![\\w'])(?:"+u.a+")(?![\\w'])",!1,!1),u.b))}return t})
w($,"f16","dR0",()=>{var v,u,t=B.c([],x.w)
for(v=D.dJj.gdn(),v=v.gI(v);v.k();){u=v.gu()
t.push(new B.d(B.b("(^\\W*|\\b(?:at|from|to|in|and|then)\\s+)(?:"+u.a+")(?=\\s+(?:(?:was|for|it was|spent)\\s+)?[$\xa3\u20ac]?\\d)",!1,!1),u.b))}return t})
w($,"f2L","dSt",()=>B.b("(\\b(?:on|from|since|dated|date) (?:the )?)?(?<![\\d.,/])(\\d{1,2})/(\\d{1,2})(?:/(?:20)?(\\d\\d))?(?![\\d/])",!1,!1))
w($,"f4z","dU7",()=>B.b("\\b(?:(tooth) (paste|brush(?:es)?)|(sun) (screen|glasses)|(key) (boards?)|(back) (packs?)|(under) (wear)|(mouth) (wash)|(wash) (cloths?)|(sand) (wich(?:es)?)|(smooth) (ies?)|(break) (fast)|(head) (sets?|phones)|(air) (fare)|(skate|snow|white) (boards?)|(motor|bi) (cycles?)|(drug) (stores?)|(house) (plants?)|(note) (books?)|(super) (markets?)|(den) (tists?)|(super) (glue)|(phar) (macy)|(ham|cheese) (burgers?)|(pan) (cakes?)|(lap) (tops?)|(sweat) (shirts?|pants)|(dish) (washers?))\\b(?!\\s+off)",!1,!1))
w($,"eTo","dJx",()=>B.b("(?<![\\w-])(?<!(?:\\b(?:a|an|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|the|few|couple|couple of|several|many|half|[a-z]+teen|[a-z]+ty)|\\d)[ -])hundred(?![\\w-])(?! percent| ?%| times)",!1,!1))
w($,"eWS","dMx",()=>B.b("(?<![\\d.,])([1-9]\\d{0,2})\\.(\\d{3})(?![\\d.,])(?! (?:a|per|the) )",!0,!1))
w($,"f_4","dP7",()=>B.b("(?<![\\w.,])\\.(\\d\\d)(?![\\d.])",!0,!1))
w($,"f_D","dPD",()=>B.b("(?<![\\d.,])(\\d{1,3}) (?:oh|o) ([1-9])(?![\\d.,])",!1,!1))
w($,"elX","awR",()=>{var v,u,t,s="CHF",r=x.N
r=B.D(r,r)
for(v=$.d3G().gdn().gI(0);v.k();){u=v.gu()
t=u.a
if(!$.awS().ac(t)&&!D.zb.ac(t)&&t!=="bucks")r.m(0,t,u.b)}r.m(0,"franc",s)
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
w($,"em0","awS",()=>{var v,u,t,s=x.N
s=B.D(s,s)
for(v=$.d3G().gdn().gI(0);v.k();){u=v.gu()
t=u.a
if(C.c.j(t,B.b("[$\xa3\u20ac\xa5\u20a9\u20ba\u20b9\u20aa\u20b1]",!0,!1)))s.m(0,t,u.b)}return s})
w($,"elT","awQ",()=>{var v=B.d7b(D.zb.gci(),!0,x.N)
C.b.C(v,$.awR().gci())
return A.cUi(v)})
w($,"em_","d_k",()=>A.xw("(?<![a-z])("+A.cUi($.awS().gci())+")\\s?(\\d[\\d,]*(?:\\.\\d+)?)"))
w($,"elS","dhP",()=>A.xw("(\\d[\\d,]*(?:\\.\\d+)?)\\s?("+A.cUi($.awS().gci())+")(?!\\d)"))
w($,"elZ","dhU",()=>B.b("^[$\xa3\u20ac]$",!0,!1))
w($,"em1","d_l",()=>{var v=$.awQ()
return A.xw("(?<![\\d.,])(\\d[\\d,]*(?:\\.\\d+)?(?: \\d\\d)?)\\s*("+v+")(?![\\w])(?:(?:\\s+and)?\\s+(\\d{1,2})(?:\\s*(?:rappen|cents?|pence|centimes|ore|\xf8re)(?![\\w])|(?![\\d.,]|\\s*(?:%|percent|"+v+"|for |times ))))?")})
w($,"elV","dhR",()=>A.xw("(?<![\\w])(chf|usd|gbp|eur|pln|czk|dkk|nok|sek|aud|cad|hkd|nzd|sgd|jpy|cny|krw|inr|thb|brl|mxn|zar|idr|ils|huf|isk|myr|ron)\\s(\\d[\\d,]*(?:\\.\\d+)?)"))
w($,"elW","dhS",()=>A.xw("(\\d{1,2})\\s(rappen|centimes)(?![\\w])"))
w($,"em2","dhV",()=>A.xw("^\\s+(?:of\\s)"))
w($,"elU","dhQ",()=>A.xw("^\\W*((?:(?:no|nope|sorry|oh|wait|actually|i mean|i meant|that|it|they|those|was|were|is|are|that's|it's|in|but|and|yes|not|all|both|everything|of them|of course|the|prices?|amounts?|euros but|dollars but|pounds but|not euros|not dollars|not pounds)[\\s,.]+)*)("+$.awQ()+")(?:[\\s,]+(?:not (?:euros|dollars|pounds)|instead(?: of (?:euros|dollars|pounds))?|please|though|actually|of course|sorry|by the way|i mean|i think))?\\W*$"))
w($,"elY","dhT",()=>A.xw("^\\W*("+$.awQ()+")\\s(\\d\\d)\\W*$"))
w($,"em4","dhX",()=>{var v=D.qc.gci()
return v.aa(v,"|")})
w($,"em3","dhW",()=>{var v=$.dhX()
return A.xw("(?<![\\w-])(?:(a|"+v+")\\s(hundred)(?:\\sand)?\\s?)?((?:"+v+")(?:[\\s-](?:"+v+"))?)?\\s("+$.awQ()+")(?![\\w])(?:\\s((?:"+v+")(?:[\\s-](?:"+v+"))?)(?![\\w-]))?")})
w($,"eRn","dHO",()=>B.b("(?<=\\d(?: with [a-z]+)?)[\\s,.]+(?:(?:and|but|so|oh|um|uh|of which)\\s+)*(?=(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))? (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking|reimburses|is reimbursing|refunds) (?:half|(?:for )?(?:that|it|all of it|both|the [a-z]+)|[$\xa3\u20ac]?\\d[\\d.,]*(?: of (?:that|it))?)\\W*$|(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))?(?:'s| is) chipping in [$\xa3\u20ac]?\\d[\\d.,]*|(?:he|she|they)(?:'s|'re|'ll| is| are| will| gave| pays) .*me [$\xa3\u20ac]?\\d[\\d.,]*|[$\xa3\u20ac]?\\d[\\d.,]* (?:of (?:that|it|which) )?(?:i'm|i am|i'll be|i will be|i'll|i) (?:getting|get) back|[$\xa3\u20ac]?\\d[\\d.,]* with (?:the )?tip\\W*$|[$\xa3\u20ac]?\\d[\\d.,]* (?:is|are|was|were) for [a-z]+\\W*$|[$\xa3\u20ac]?\\d[\\d.,]* (?:dollars? |bucks |pounds? |quid |euros? )?off with\\b|(?:i )?got [$\xa3\u20ac]?\\d[\\d.,]* back\\W*$|(?:i )?gave (?:them |him |her )?[$\xa3\u20ac]?\\d[\\d.,]*\\W*$|(?:i )?round(?:ed)?(?: it)?(?: up)? to [$\xa3\u20ac]?\\d[\\d.,]*\\W*$|(?:or was it|or) [$\xa3\u20ac]?\\d[\\d.,]*\\W*(?:$|i think)|(?:(?:that's|that was) a )?typo\\b|(?:i )?(?:sent|returned|took) (?:it|that|them) (?:back|yesterday|today)?\\W*$|(?:split|divide|turn|make) (?:it|that) (?:in|into|to) \\S*\\d\\S* and \\S*\\d\\S*$|(?:swap|switch) (?:them|those|the)\\b|i (?:mixed|got) (?:them|those) (?:mixed )?up|both (?:in |on |by |with )?(?:cash|card|paypal|yesterday|today)\\b|(?:better make (?:it|that)|better) [$\xa3\u20ac]?\\d[\\d.,]*|(?:forget|scratch|delete|cancel) (?:that|it)\\b))",!1,!1))
w($,"eRr","dHR",()=>B.b("[\\s,.]+(?:(?:and|so) )*(?:(?:that makes|that's|makes|that comes to|comes to|total(?: was| is|ling)?|altogether|in total|in all|so)[\\s,]+)+([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:in total|altogether|total|in all|all together))?\\W*$",!1,!1))
w($,"eRp","dHQ",()=>B.b("^(.*\\d.*?)[\\s,]+or\\s+[$\xa3\u20ac]?\\d[\\d.,]*[\\s,]+(?:let's say|say|make it|call it|take|i'd say|let's go with)\\s+([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$",!1,!1))
w($,"eRh","dHJ",()=>B.b("^(.*?)([$\xa3\u20ac]?\\d[\\d.,]*) and ([a-z][^\\d,]*?),? (?:where|of which|whereas|with) (?:the )?\\3 (?:was|being|is|were) ([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$",!1,!1))
w($,"eRs","dHS",()=>A.zD("^(.*\\d.*\\b(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))[\\s,]+and (?:then )?(?:again )?(?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eRo","dHP",()=>A.zD("^(.*\\d\\S*?)[\\s,]+(?:and )?(?:the )?(?:again|same(?: again)?) (?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eR9","dHD",()=>A.zD("^\\W*(?:and )?(?:then )?again (?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eRj","dHL",()=>A.zD("^(.*?)\\b(?:at|to|in) ([a-z&' ]+?) and ([a-z&' ]+?)[\\s,]+(?:and )?(?:it was|that was|it cost|for|paid|spent) ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) and ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W*$"))
w($,"eRm","dHN",()=>A.zD("^(?:altogether|in total|total|all together)[\\s,]+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:of (?:that|which)[\\s,]+)?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (?:at |for |was )?([a-z][^\\d,]*?)[\\s,]+(?:and )?(?:the )?rest (?:at |for |was )?([a-z][^\\d]*?)\\W*$"))
w($,"eRe","dHG",()=>A.zD("^([a-z][^\\d,]*?) (?:was |were )?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:the |a )?([a-z][^\\d,]*?) (?:was )?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:and )?the rest (?:was )?[a-z][^\\d]*$"))
w($,"eRg","dHI",()=>A.zD("^\\W*(?:out )?of the ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (?:at|from|for) ([a-z][^\\d,]*?)[\\s,]+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (.+)$"))
w($,"eRk","dHM",()=>A.zD("^\\D*\\b(?:if|whether|was it|either)\\b\\D*([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W+or\\W+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W+(?:it was |was it )?(?:take|let's say|say|make it|go with|let's take)\\s+(.*\\d.*)$"))
w($,"eRc","dHF",()=>A.zD("^\\W*(?:(?:christmas|xmas|birthday) )?(?:presents|gifts)(?: for)?[\\s:,]+(.*\\d.*[a-z].*\\d.*)$"))
w($,"eRi","dHK",()=>B.b("^(?:(?:and|but|so|then|that|now) )*(?:(?:that|it|this|they|those|these)(?:'s| was| is| were| are|'re) |both |all of |all (?:three|two|four|yesterday|\\^|@)|everything |(?:the )?same (?:thing )?again $|\\d+ (?:more|less|extra) $|get rid of |ditch (?:that|it) |drop (?:that|it) |delete |remove |cancel (?:that|it|the) |scratch (?:that|it|the) |undo |never ?mind |nevermind |forget (?:it|that|about|the) |make (?:that|it) |(?:first|second|third|last) one \\$?\\d|correct (?:it|that|this) |change |split \\d (?:ways|between|by)|split (?:it|that|with|in|by|between)|half of (?:it|that)|(?:put|move) (?:that|it|them|both) |the (?:first|second|third|fourth|last|middle|previous|other) (?:one|was|is)|\\d+ (?:of (?:that|it|which))|of (?:that|which) )",!0,!1))
w($,"eRl","a2F",()=>B.b("^(?:at|for|on|from|in|of|to|with|by|into)$",!0,!1))
w($,"eRd","cSP",()=>B.b("^(?:for|was|were|cost|is|at|about|around|spent|paid|to|came|of|like|only|roughly|just)$",!0,!1))
w($,"eRt","dHT",()=>B.b("(?<![\\w'])(?:withdrew|withdraw|withdrawal|withdrawn|atm(?! (?:fees?|charges?))|cash ?machine|cash ?point|cashpoint|cashed out|(?:took|taken|pulled|got|drew) (?:\\$?\\d+ )?(?:out|@ out|@ from)|(?:took|pulled|got) out|got \\$?\\d+ @|\\$?\\d+ out)(?!\\w)",!0,!1))
w($,"eRb","d2j",()=>B.b("(?<!security |rental )\\b(?:deposit(?:ed)?|paid in|banked)\\b(?! back)",!0,!1))
w($,"eRq","d2k",()=>B.b("\\b(?:top(?:ped|ping)? up|load(?:ed)?|reload(?:ed)?|refilled|charged up)\\b",!0,!1))
w($,"eRf","dHH",()=>B.b("\\b(?:mov(?:e|ed|ing)|transfer(?:red|ring|s)?|shift(?:ed)?|send|sent|put|stash(?:ed)?|sav(?:e|ed|ing)|add(?:ed)?|push(?:ed)?|swap(?:ped)?|convert(?:ed)?|wire[d]?|took|take|pull(?:ed)?|invest(?:ed)?|set aside|go(?:es)?|went|switch(?:ed)?)\\b",!0,!1))
w($,"eRa","dHE",()=>B.b("\\b(?:(?:set|put|laid) (?:\\$?\\d+ )?(?:aside|away|by|to the side)|stashed(?: away)?|saved(?: up)?|tucked away|squirreled away)\\b",!0,!1))
w($,"eK8","dBk",()=>B.b("(?:^| )(?:both(?: of (?:them|those|these))?|all of (?:them|it|those|these|that)|all (?:three|four|five|two|entries)|all(?= (?:\\^|@|was|were|in|with|from|wrong|on))|everything|the lot|them all|all)(?= |$)",!0,!1))
w($,"eK9","axk",()=>B.b("(?:^| )(?:delete|remove|cancel|drop|scrap|scratch(?= (?:that|it|the))|erase|get rid of|take (?:out|off|away)|forget(?: about)?|ditch|leave out|skip|never ?mind|clear|lose|don't (?:count|add|book|log|want)|doesn't count|didn't (?:buy|get|happen|pay)|wasn't (?:me|mine)|already (?:have|logged|entered|added|booked|there|in there)|i take (?:that|it) back|not mine)(?= |$)",!0,!1))
w($,"eKa","cSI",()=>B.b("^(?:minus|plus|book|wrong|right|correct|change|changed|correct|corrected|update|edit|edited|should|supposed|recurring|instead|rather|mistake|mistaken|flat|even|fact|entry|entries|category|move|switch|mark|set|under|goes|belongs|counts|count|split|half|divide|divided|round|rounded|tip|discount|off|coupon|voucher|income|expense|deposit|also|half|twice|double|same|again|happened|refund|refunded|misheard|misread|looked|look|see|says|said|checked|reads|incl|including|included|tax|dollar|great|nice|good|fun|everything|expensive|cheap)$",!0,!1))
w($,"eKh","d1O",()=>B.b("^(?:(?:and|but|so|then|also|actually|oh|um|uh|well|ah|okay|ok|yeah|please|no|,|\\.) )+",!0,!1))
w($,"eKi","dBr",()=>B.b("^(?:including|incl|inclusive of|with) (?:the |a )?(?:bottle )?(?:deposit|tax|vat|shipping|delivery|bags?|service)(?: of)? \\$?\\d+$",!0,!1))
w($,"em8","dhY",()=>B.b("^(?:gave|give|sent|send|borrowed|lent|loaned|owed|received|receive|earned|sold|won|found|refund(?:ed)?|venmoed|zelled|reimbursed|visited|visit|stopped|met|saw|watched|fixed|got|returned|with|random|called|tip|tipped|charged|extra|own)$",!0,!1))
w($,"eKJ","axm",()=>A.v("\\b(?:not|never|hasn't|haven't|didn't|did not|won't|wouldn't|can't|cannot|couldn't|refused|have to|has to|need to|needs to|must|should|might|may|maybe|want to|wanted to|going to|gonna|will|i'll|planning to|plan to|forgot to|still|yet|unless|if|try to|trying to|until|before)\\b"))
w($,"eKQ","dBM",()=>{var v=" ",u="tax bill",t="rent deposit",s="rent broker fee"
return B.c([new B.d(A.v("^\\W*(?:i was |while |when |on )?(?:returning|coming back|heading back|driving back) (?:home |back )?(?:from|to) [a-z ]+? (?=(?:i|we) (?:got|grabbed|had|bought|picked up|stopped|paid|ate)\\b)"),""),new B.d(A.v("\\bsold (?:me )?on (?:the|this|that) idea\\b"),v),new B.d(A.v("\\bincome protection\\b"),"life"),new B.d(A.v("\\b(?:received|got) (?:an?|the|my) (?:invoice|bill) (?:from|for) (?:the |my )?(?=[a-z])"),""),new B.d(A.v("\\bwithin \\d+ (?:days|weeks|months)\\b"),v),new B.d(A.v("\\b(?:spent|used|spending|using|blew) (?:all |some |part )?(?:of )?(?:my|the|our) (?:[a-z]+ )?(?:refund|bonus|paycheck|salary|winnings|tips|cashback) (?:on|for|to buy|at) "),""),new B.d(A.v("\\bsalary (?=negotiation|book|calculator|app)"),""),new B.d(A.v("\\bincome tax(?:es)?\\b(?!.*\\b(?:return|refund|back)\\b)"),u),new B.d(A.v("\\breceived (?:my|the|our|an) (?:order|package|delivery|parcel)\\b[\\s,]*(?:from |with |of )?"),""),new B.d(A.v("\\bchang(?:ed|ing) (?:the |my )?oil\\b"),"oil change"),new B.d(A.v("\\bsigned (?:a |the |my )?(?:new )?lease\\b"),"rent"),new B.d(A.v("[\\s,]*\\b(?:and |but )?(?:(?:(?:my|the) )?[a-z]+(?: will|'ll| is going to| should| might| has to| promised to| still has to)|i(?:'ll| will| should| might)) (?:probably |hopefully )?(?:pay me back|reimburse(?: me)?|refund(?: me| it)?|get (?:it|that|this|them|the money|my money)(?: all)? (?:back|refunded|reimbursed)|be reimbursed|pay (?:it|that) back|give (?:it|me) (?:back|half))(?: (?:later|tomorrow|next week|for it|soon))?\\b[\\s,]*"),v),new B.d(A.v("[\\s,]*\\b(?:the |my )?insurance (?:didn't|did not|doesn't|does not|won't|will not|refused to) (?:pay|cover|reimburse)(?: (?:it|for it|that|anything|me))?\\b[\\s,]*"),v),new B.d(A.v("\\b(?:got|came|went|just|drove|walked|headed) back (?:from|to) (?:the |my |a )?(?!(?:the|my|a)\\b)[a-z]+(?: (?:for|and (?:got|bought|had|ordered))\\b|,|(?= [a-z]+ \\d)) ?(?=[a-z])"),""),new B.d(A.v("\\b(?:got|picked up) (?:my |the |our )?([a-z]+(?: [a-z]+)?) back from (?:the |my )?(?:repairs?|repair shop|shop|mechanic|garage|tailor)\\b"),"$1 repair"),new B.d(A.v("\\b(?:returned|gave back|dropped off|brought back) (?:the |my |our )?(rental car|rental|hire car|rental van|moving van|scooter|u-?haul|library books?)[\\s,]+(?:and )?(?=[a-z])(?!got\\b|minus\\b|deposit\\b|less\\b)(?:(paid|cost|was)\\b)?"),"$1|$2"),new B.d(A.v("\\b(?:won|earned) (?:me )?(?:a|the|my) (?:treat|reward|break)\\b"),v),new B.d(A.v("^\\D*\\b(?:won|earned|returned|sold)\\b\\D*? (?:but|and) (?:i |we |still )*(?:paid|had to pay|spent|bought) (?=\\D*[a-z]{3,}\\D*\\d+(?:\\.\\d+)?\\W*$)"),""),new B.d(A.v("\\b(?:freelance|overtime) (?=[a-z]*(?:sitter|designer|writer|editor|artist|developer|photographer|cleaner|nanny)\\b)"),""),new B.d(A.v("\\b(?:i )?(?:used|with|using) (?:my |a |the )?gift card(?: (?:for|on|at)\\b|,)? ?(?!(?:for|of|worth) \\D?\\d)(?=[a-z])"),""),new B.d(A.v("\\bpaid (?:the|a|my|our) deposit (?:for|on) (?:the |a |my |our )?"),"paid for "),new B.d(A.v("\\b(?:to |for )?celebrat(?:e|ed|ing) (?:my |the |our )?(?:bonus|raise|refund|promotion|salary)\\b"),v),new B.d(A.v("\\bbonus (?=(?:dinner|lunch|drinks|party)\\b)"),""),new B.d(A.v("\\binterest[ -]free\\b"),v),new B.d(A.v("\\b(?:because|since|as|after) (?:i |we )?(?:had )?(?:returned|sent back|took back) (?:the |my )?(?:old |other |first )(?:ones?|pair|[a-z]+)\\b"),v),new B.d(A.v("\\b(?:still )?waiting (?:for|on) (?:my|the|a) (?:refund|money|reimbursement)(?: back)?(?: from| for)?\\b|\\brefund (?:is )?still pending\\b"),v),new B.d(A.v("^\\W*(?:i |we )?(?:paid|sent|owed)(?: my| the| back)? (?:taxes|tax|irs|taxman|tax office)\\b"),u),new B.d(A.v("\\bkey deposit\\b"),t),new B.d(A.v("\\b(?:it was |they were |was |were )?sold out(?: so)?\\b"),v),new B.d(A.v("\\b(?:from|with|out of|off) (?:my|the) (?:[a-z]+ )?(?:bonus|salary|paycheck|refund|winnings|tips)\\b"),v),new B.d(A.v("\\b(?:broker|agent|agency|estate agent|realtor)(?:s|.s)? commission\\b"),s),new B.d(A.v("\\bcommission (?:for|to) the (?:broker|agent|realtor)\\b"),s),new B.d(A.v("\\bbonus (?=cards?\\b|points\\b|pack\\b|track\\b)"),""),new B.d(A.v("\\bovertime (?=parking\\b)"),""),new B.d(A.v("\\b(?:refund|return) (?=policy\\b|protection\\b|insurance\\b)"),""),new B.d(A.v(",? (?:and|but) [a-z]+ (?:gave|paid|sent) me nothing(?: back)?\\b"),""),new B.d(A.v("\\bpaid(?: the| my| some)? interest\\b"),"paid loan interest"),new B.d(A.v("\\b(?:owed|owe|paid) the irs\\b"),u),new B.d(A.v("^\\W*(?:i |we )?(?:paid|put down|pay)(?: the| a| my| our)? (?:security |rent |rental )?deposit\\b(?! for| on)"),t)],x.w)})
w($,"eKT","dBN",()=>A.v("\\b(?:(?:they|he|she|it|store|shop) )?(?:not|never|hasn't|haven't|has not|have not|still (?:haven't|hasn't)|didn't|did not|won't|refused to)(?: (?:been|be|get|got|gotten|yet|a|me|my))* (?:refund(?:ed)?|reimbursed?|returned?|credited|received?|paid me(?: back)?|sold)(?: (?:me|yet))*(?: for)?\\b|\\b(?:refund|reimbursement) (?:pending|is pending|not here yet|still missing)\\b"))
w($,"eKO","d1W",()=>A.v("\\b(?:returned (?!from\\b|home\\b|to\\b|the (?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))|(?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:to|i)\\b|(?:his|her|their|my) (?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))))|returning |return of |returns? (?:from|at|to)\\b|(?:sent|took|brought|shipped|mailed|gave|sending|taking|bringing) back (?!to\\b)(?![$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))|(?:sent|took|brought|shipped|mailed|sending|taking|bringing) (?!me\\b|him\\b|her\\b|us\\b)(?:[a-z][a-z' -]*?) back\\b(?! (?:home|to (?:work|school|the (?:office|airport|hotel|station)))\\b)|(?:amazon|zara|zalando|ikea|h&m|online) returns?\\b|(?<!^\\W*)returned\\b|return (?:went through|came through|was processed|is through|got processed)\\b|(?:went|gone|goes|going|is|are) back(?= *(?:,|\\d|\\W*$|to the (?:store|shop)))|(?<!\\b(?:deposit|tax|train|flight|bus|plane|ferry|day|open|happy|first|rail) )return(?=,? (?:of |for )?(?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))))"))
w($,"eKA","dBz",()=>A.v("\\b(?:(?:got|get|getting|received|have|had) (?:my |the )?(?:[a-z][a-z' -]*? )?(?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:of it )?(?:back|refunded|returned|reimbursed)|got (?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))|refund(?:ed|s)?|reimburse(?:d|ment)|money back|cash back|(?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:back|refunded|returned|credited|refund)|credited(?: me)?|chargeback|charge back)\\b"))
w($,"eKU","dBO",()=>A.v("\\b(?:exchanged|cancel(?:l?ed|lation|ed)|called off|backed out|pulled out|withdrew from|contract|warranty|broken|defective|damaged|faulty|never (?:arrived|came|showed)|didn't (?:arrive|come|fit|work)|overcharged|double charged|charged twice|wrong|recalled|complained|deposit|down payment|tax|taxes|irs|for the|package|order|parcel|return|insurance)\\b"))
w($,"eKI","dBG",()=>A.v("([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))([a-z\\s,.']*?)[\\s,.]+((?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*(?:(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)[\\s,]+)?(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*)([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))((?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)|myself))*)\\W*$"))
w($,"eKC","dBB",()=>A.v("^(.*?)[\\s,]+(?:minus|less|after) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: (?:for|in|of))?(?: (?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps))?[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"))
w($,"eKE","axl",()=>A.v("\\b(?:minus|less|after|kept|keeps?|charged|deducted|withheld|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps))\\b"))
w($,"eKN","dBK",()=>A.v("([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))[\\s,.]+((?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*)(\\d{1,2}) ?(?:%|percent)((?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)|restocking|cancellation|cancelation|handling|fee))*)\\W*$"))
w($,"eKM","dBJ",()=>A.v("\\d (?:of (?:it|that|them|which)|is for|was for)\\b"))
w($,"eKP","dBL",()=>B.c([new B.d(A.v("^\\W*(?:i |we )?gave back (?:the )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:that )?i (?:had )?borrowed(?: from ([a-z]+))?\\W*$"),new A.bSK()),new B.d(A.v("^\\W*(?:my )?([a-z]+) paid back (?:the )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:that )?i (?:had )?(?:lent|loaned|gave)(?: (?:him|her|them))?\\W*$"),new A.bSL()),new B.d(A.v("^\\W*(?:my |the )?([a-z][a-z' -]*?) overcharged me and (?:sent|gave|paid)(?: me)?(?: back)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)?\\W*$"),new A.bSM()),new B.d(A.v("^\\W*(?:i )?(?:got|received) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:back )?for (?:the |my )?(?:empty |empties|bottles|cans| )+\\W*$"),new A.bSX()),new B.d(A.v("^\\W*(?:i )?(?:got )?money back from the water company[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bT7()),new B.d(A.v("^\\W*(?:i )?babysat[a-z ]*[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bTi()),new B.d(A.v("^\\W*(?:my |the )?insurance (?:paid|pays|covered) for (?:the |my )?([a-z][a-z' -]*?)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bTt()),new B.d(A.v("^\\W*(?:the )?([a-z][a-z' -]*?) paid me back ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bTu()),new B.d(A.v(y.a),new A.bTv()),new B.d(A.v("^\\W*(?:i |we )?got back ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:from|for|at) (?:the |my )?([a-z][a-z' -]*?)\\W*$"),new A.bTw()),new B.d(A.v("^\\W*(?:my |the )?((?:[a-z]+ )?insurance|class action|settlement|lawsuit)(?: thing| case| company)? (?:finally )?(?:came through|came in|(?<!insurance )paid|(?<!insurance )paid out)(?: with)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bTx()),new B.d(A.v("^\\W*(?:i )?(?:got )?(?:the )?money from (?:my )?([a-z]+) for (?:the |my )?([a-z][a-z' -]*?)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bSN()),new B.d(A.v("^\\W*(?:my |the )?(?:expenses?(?: report)?|reimbursement)(?: money)? (?:came|went|got|was|were|has been|is) (?:through|in|back|paid(?: out)?|approved|reimbursed|refunded)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bSO()),new B.d(A.v("^\\W*(?:got )?(?:a )?price (?:adjustment|match|protection)(?: (?:from|at) ([a-z' ]+?))?[\\s,]+(?:i )?(?:got )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)?(?: from ([a-z' ]+?))?\\W*$"),new A.bSP()),new B.d(A.v("^\\W*(?:i |we )?(?:got|get|received) (?:half|some|part|most|all) (?:of )?(?:my |the |our )?money back (?:from|for|on) (?:the |my )?([a-z][a-z' -]*?)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bSQ()),new B.d(A.v("^\\W*(?:i |we )?(?:returned|sent back|took back|brought back) (?:the |my |a )?([a-z][a-z' -]*?)[\\s,]+.*\\b(?:refund|refunded|got back)(?: was| is| of| came to)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bSR()),new B.d(A.v("^\\W*(?:got )?cash ?back (?:from|on|for) (?:the |my )?(?:credit |debit )?(?:card|[a-z]+)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bSS()),new B.d(A.v("^\\W*(?:i )?(?:got|had|earned|received) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:in|of) tips\\W*$"),new A.bST()),new B.d(A.v("^\\W*(?:i |we )?((?:walked|washed|cleaned|helped|painted|fixed|moved|watched) [a-z' ]+?)[\\s,]+(?:and )?(?:i )?(?:got|earned|made|received)(?: paid)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: for (?:it|that))?\\W*$"),new A.bSU()),new B.d(A.v("^\\W*(?:somebody|someone|(?:the|a|my|our) (?:guy|girl|man|woman|lady|stranger|student|buyer|neighbou?r)) (?:bought|took) (?:my |our )([a-z][a-z' -]*?)(?: for)?[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bSV()),new B.d(A.v("^\\W*(?:my )?(?:vinted|ebay|depop|poshmark|etsy|facebook|craigslist) sale[\\s,]+(?:of )?(?:the |my )?([a-z][a-z' -]*?)[\\s,]+(?:for )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bSW()),new B.d(A.v("^\\W*(?:i )?(?:got|made) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) for (?:my|the|our) old ([a-z][a-z' -]*?)\\W*$"),new A.bSY()),new B.d(A.v("^\\W*(?:my )?([a-z]+) (?:slipped|handed|tipped) me (?:a )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bSZ()),new B.d(A.v("^\\W*(?:i )?found (?:a )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: bill| note)? (?:on|in|under|at) [a-z ]+\\W*$"),new A.bT_()),new B.d(A.v("^\\W*(?:i |we )?(?:gave|paid) (?:my )?([a-z]+) (?:his|her|their|the) (?:money )?back[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$|^\\W*(?:i |we )?gave (?:my )?([a-z]+) (?:his|her|their) money back[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bT0()),new B.d(A.v("^\\W*(?:the )?(?:irs|tax office|taxman|hmrc) (?:sent|gave|paid|owed)(?: me| us)(?: back)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bT1()),new B.d(A.v("^\\W*(?:my |the |a )?([a-z ]*?(?:client|customer|job|gig|shift)) paid(?: me| us)?(?: the invoice| his invoice| her invoice)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bT2()),new B.d(A.v("^\\W*(?:my |the )?invoice (?:was |got )?paid by (?:the |my |a )?([a-z]+) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bT3()),new B.d(A.v("^\\W*(?:the |our |my )?(garage sale|yard sale|flea market|bake sale|lemonade stand) (?:made|brought|got|earned)(?: in)?(?: me| us)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bT4()),new B.d(A.v("^\\W*(?:my )?[a-z]+ (?:bought|took) (?:my |the )([a-z][a-z' -]*?) (?:off|from) (?:of )?(?:me|us)(?: for)?[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bT5()),new B.d(A.v("^\\W*(?:my )?([a-z]+) (?:gave|paid|sent|venmoed) me (?:back )?(?:(?:his|her|their) (?:half|share|part|third) (?:of|for)|for) (?:the |my |our )?([a-z][a-z' -]*?)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bT6()),new B.d(A.v("^\\W*(?:my )?([a-z]+) (?:is|are) (?:giving|sending|paying) (?:me|us) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bT8()),new B.d(A.v("^\\W*(?:i )?(?:got|received) (?:a )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:cash )?(?:gift|present) from (?:my )?([a-z ]+?)\\W*$"),new A.bT9()),new B.d(A.v("^\\W*(?:i )?(?:got|received) (?:some )?(?:money|cash) for my birthday[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bTa()),new B.d(A.v("^\\W*(?:the |my )?(child support|alimony|benefits?|stipend|pension|allowance|disability)(?: check| payment| money)? (?:came|arrived|is here|came in|landed|hit)(?: in| through)?[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bTb()),new B.d(A.v("^\\W*(?:got )?(?:my |the )?deposit (?:for|on) (?:the |my )?([a-z][a-z' -]*?) (?:came )?back[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bTc()),new B.d(A.v("^(?!.*\\b(?:bottles?|cans?|key)\\b).*\\bdeposit (?:came )?back[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: for (?:the )?[a-z]+| [a-z]+)?)?\\W*$"),new A.bTd()),new B.d(A.v("^\\W*(?:the )?([a-z]+) kept [$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))[\\s,]+(?:and |but |so )?(?:i )?got ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) back\\W*$"),new A.bTe()),new B.d(A.v("^\\W*((?:i |we )?sold [a-z][a-z' -]*?(?: for)?) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))[\\s,]+(?:but |and )?(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)))*\\W*$"),new A.bTf()),new B.d(A.v("\\b((?:[a-z]+ )?insurance)(?: company)? (?:paid|pays|covered|gave|sent)(?: out| me| us| back)+ ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: (?:for|on) (?:the |my )?([a-z][a-z' -]*?))?\\W*$"),new A.bTg()),new B.d(A.v("^\\W*(?:the |my )?((?:electric|electricity|gas|water|power|phone|utility|internet)(?: bill| company| provider)?) (?:credited me|credited|(?<=bill )credit|gave me|sent me)(?: back)?(?: of)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)?\\W*$"),new A.bTh()),new B.d(A.v("^\\W*(?:i |we )?(?:sublet|subletting|rented out|renting out)(?: (?:my|the|our|a))? ([a-z][a-z' -]*?)(?: to [a-z]+)?(?: for)?[\\s,]+(?:got |for )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bTj()),new B.d(A.v("^\\W*(?:i |we )?borrowed ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:from|off) (?:my )?([a-z]+)\\W*$"),new A.bTk()),new B.d(A.v("^\\W*(?:my )?([a-z]+) (?:returned|gave back|gave me back|repaid)(?: me)? (?:the |his |her |my )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: (?:that )?i (?:lent|loaned|gave)(?: (?:him|her|them))?)?\\W*$"),new A.bTl()),new B.d(A.v("^\\W*(?:i )?(?:got|received|had|collected) (?:my |some )?tips?[\\s,]+(?:of |for )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bTm()),new B.d(A.v("^\\W*(?:i |we )?((?:babysat|babysitting|dog ?sitting|dog sat|tutoring|tutored|pet ?sitting|house ?sitting|cat ?sitting|mowed|mowing|shoveled|raked|donated (?:plasma|blood))[a-z ]*?)[\\s,]+(?:and )?(?:i )?(?:got|earned|made|received)(?: paid)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: for (?:it|that))?\\W*$"),new A.bTn()),new B.d(A.v("^\\W*(?:i |we )?(?:returned|took back|brought back|dropped off|cashed in)(?: the| my| some| our)? (?:empty |empties|bottles|cans|bottles and cans)+[\\s,]+(?:and )?(?:got |for |back )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)?\\W*$"),new A.bTo()),new B.d(A.v("^\\W*(?:i |we )?(?:got|received) (?:a )?(?:store credit|credit|voucher|gift card)(?: of| for| worth)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:for|from) (?:the |my )?return(?:ing)?(?: (?:of )?(?:the |my )?([a-z][a-z' -]*?))?\\W*$"),new A.bTp()),new B.d(A.v("^\\W*(?:a )?charge ?back[\\s,]+(?:of |for |from )?(.*?)([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bTq()),new B.d(A.v("^\\W*(?:(?:i|we|the|my|our|landlord|landlady|got|get|has|have|finally) )*(?:returned |refunded |gave (?:me|us)(?: back)? |sent (?:me|us)(?: back)? |paid (?:me |us )?back )?(?:(?:the|my|our) )?((?:security |rental |rent |apartment )?deposit|down ?payment)(?: (?:was|is|came|got|has been))* ?(?:returned|refunded|back|paid back|sent back)?[\\s,]+(?:of |for )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back| returned| refunded)?\\W*$"),new A.bTr()),new B.d(A.v("^\\W*(?:i |we )?exchanged (?:the |my |a )?([a-z][a-z' -]*?)[\\s,]+(?:and |but )?(?:i )?(?:had to )?(?:paid|pay|added|cost|costs)(?: me)?(?: another| an extra)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: more| extra| on top)?\\W*$"),new A.bTs())],B.a6("G<+(cR,i(dX))>")))
w($,"eKV","dBP",()=>A.v("\\b(?:i|i've|we|we've|it|its|it's|that|they|them|he|she|the|a|an|my|our|some|something|stuff|things|one|two|three|of|to|at|from|for|in|on|and|but|so|then|just|finally|already|now|also|was|were|is|are|been|has|have|had|be|got|get|getting|gets|received|gave|give|sent|send|sending|took|taking|brought|bringing|shipped|mailed|went|goes|going|gone|back|returned|returning|returns?|refund|refunded|refunds|reimbursed|reimbursement|money|cash|credited|me|us|again|worth|cost|price|didn't|doesn't|don't|did not|fit|arrive|arrived|come|came|never|work|broken|broke|defective|damaged|faulty|wrong|size|too|big|small|cancel|canceled|cancelled|cancellation|backed|pulled|out|withdrew|called|off|which|exchanged|because|store|shop|online|amount|full|all|everything|paid|well|okay|oh|um|uh|total|return|by)\\b"))
w($,"eKG","dBE",()=>A.v("^\\W*(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*(?:(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)[\\s,]+)?(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))|\\d{1,2} ?(?:%|percent))((?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)|(?<=for )[a-z]+))*)\\W*$"))
w($,"eKF","dBD",()=>A.v("\\d.*\\b(?:returned|returning|sent|took|brought|shipped|gave|sending|taking) (?:(?:half|some|part|most|all|one|two) of )?(?:it|them|that|those|these|half|everything)\\b|\\b(?:reimbursed|refunded|covered|paid) (?:half|a third|a quarter)\\b"))
w($,"eKK","dBH",()=>A.v("^(\\D*(?:\\d \\D*)?)([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))[\\s,]+(?:and |but )?one (?:of them |of those )?(?:is going|went|goes|has gone) back[\\s,]+(?:for |that.s )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"))
w($,"eKR","d1X",()=>A.v("^\\W*(?:(?:oh|and|then|so|um|uh|also|okay|yesterday|today)\\W+)*(?:(?:i|we) )?(?:just |finally |also )?(?:returned|sent back|took back|brought back|(?:amazon|zara|zalando|ikea|target|h&m|online) returns?|[a-z&]+ refunded(?: me)?(?: for)?(?: the| my)?|(?:sent|took|brought|returned|sent back|took back|brought back) (?:the|my|a|two of|one of)|sold (?:the|my|a)|sent|brought)\\W*$"))
w($,"eKL","dBI",()=>A.v("^\\W*(?:(?:oh|and|then|so|um|uh|also)\\W+)*(?:my )?([a-z]+) (?:just |finally )?(?:paid me|gave me|sent me) back\\W*$"))
w($,"eKH","dBF",()=>A.v("^\\W*(?:(?:oh|and|then|also|so|um|uh|okay|ok|well)\\b\\W*)*"))
w($,"eKD","dBC",()=>A.v(y.a))
w($,"eKS","cSK",()=>A.v("[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))"))
w($,"eKB","dBA",()=>A.v("\\b(?:yesterday|today|(?:on |last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day|last week)\\b"))
w($,"eL2","dBW",()=>C.b.aV(C.c.bW("i you he she it we they me him her us them the a an this that these those my\nyour his our their there here on in at of to for from by with as so or but and\nif when because well oh boy ah um uh hmm hm okay ok yeah yes yep right alright\nsorry wait hold sec second moment let look looking looked see saw seen check\nchecked checking just now actually really exactly precisely precise basically\nprobably maybe perhaps apparently obviously honestly honest anyway though\nstill only even about around roughly approximately almost nearly close closer\nsomewhere something like more think thought guess believe remember remembered\nrecall correctly mean meant know knew sure say says said saying told tell tells\nread reading misread misheard mistake mistaken wrong correct incorrect error\ntypo oops whoops figure number price prices amount sum total bill receipt slip\napp bank card statement account screen display website site online email\nconfirmation invoice check tag label sign register till cashier waiter\nwaitress driver clerk guy lady man woman wife husband friend mom mum dad\nbrother sister boyfriend girlfriend partner is was were are be been being am\nhas had have having do did does done came come comes coming ended up end\nfinally final eventually out turned turns turn went go going got get gets paid\npay cost costs costing charged charge charges charging asked wanted wants took\ntakes shows showed showing shown stands stood listed written wrote put typed\nentered should could would must might may will can not no isn't wasn't don't\ndidn't than all everything altogether overall whole full what where how which\nwho then before earlier too also very quite bit little lot\n's 're 've 'd it's that's i'm i've i'd they're should've must've could've\nwould've there's let's what's paypal reality fact truth memory head\nrounded dollars rang ring rung ringing giving given handed billed billing\nlooks look like booking confirmation reservation menu cheaper cheap expensive\npricier higher lower dearer raised upped increased reduced dropped went going\napps phone computer website page order receipts bills machine terminal reader\ncharge fee tax included including inclusive everybody someone somebody staff\nserver barista bartender boss owner seller shop store place lady guys folks\nreckons reckon figured figure calculated counted recounted added adding math\nmaths swear bet promise pretty certain positive believed forgot forget\nremembering noticed notice realized realised heard hear read quoted quote\nestimate estimated agreed settled negotiated haggled bargained new real true\nproper official officially supposedly allegedly weird funny strange crazy wow\ndamn shoot geez gosh god man dude anyways basically literally simply after\nwhile since until yet ever never once now today's whatever anyway alas sadly\nunfortunately luckily thankfully mine ours pen note clue idea double printed brought off remembers prices these days sticker found paying down stopped being such thing things dollar bucks pounds euros quid\n",B.b("\\s+",!0,!1)),new A.bUR()).iu(0))
w($,"eKZ","dBS",()=>A.v("\\b(?:instead|of (?:that|it)|(?:and|the) (?:mom|mum|dad|brother|sister|friend|husband|wife) \\D?\\d\\S*|again|later|with (?:a |an )?\\D?\\d\\S*|to me|gave|back|left|minus|plus|more than|less than|each|every|tip|(?<!up |down |looking )at \\D?\\d\\S*|(?<!\\b(?:it|is|was|them) )for \\D?\\d\\S*|(?:not|wasn't|isn't|no) \\D?\\d\\S*|(?:i|we) (?:have|had|got) \\D?\\d\\S*|could(?:n't)? have|would have|was going to|thought (?:it|that)|and \\D?\\d\\S*|or \\D?\\d\\S*)(?!\\w)|\\d ?(?:%|percent|am|pm|minutes?|hours?|days?|people|years?)|\\d:\\d"))
w($,"eKY","dBR",()=>A.v("^\\W*(?:(?:oh|and|also|then)\\W+)*([a-z][a-z'. -]*?) (?:for )?\\D?\\d\\S*\\W*$"))
w($,"eL4","dBY",()=>A.v("^\\W*((?:(?:oh|and|also|then)\\W+)*)([a-z][a-z'. -]*?)\\W*$"))
w($,"eL1","dBV",()=>A.v("\\b(?:is|was|were|be|been|being|it's|that's|says?|said|shows?|showed|paid|pay|cost|costs|came|comes|come|got|get|took|take|want(?:s|ed)|charged?|billed|turns|turned|ended|gave|told|look(?:s|ed|ing)?|saw|see|check(?:ed|ing)|read|misread|rang|made|make|found|swear|bet it|think|guess|believe|remembers?)\\b"))
w($,"eL0","dBU",()=>A.v("[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?![\\d%])"))
w($,"eL_","dBT",()=>A.v("^\\W*(?!.*\\b(?:clock|weather|temperature|scale|score|thermometer)\\b)[a-z' ]{2,40} (?:says?|said|shows?|showed|reads|stopped at|is for|was for)(?: that)?(?: it(?:'s| is| was))? \\D?\\d+(?:[.,]\\d+)?\\W*$|\\bgave it to me for \\D?\\d+(?:[.,]\\d+)?\\W*$"))
w($,"eL3","dBX",()=>A.v("^\\W*[a-z' ]*\\b(?:is|live|lives|are) (?:at|on) (?:number|floor) \\d+\\W*$|^\\W*(?:i|we)(?: still)?(?: have|'ve got| got) \\D?\\d+\\S* left\\b[^\\d]*$|^\\W*(?:the |my )?next (?:visit|appointment|time|game|show|class) is\\b.*$"))
w($,"eLG","dCz",()=>A.v("\\b(payment|installment|instalment|rate|part|lottery|lotto|numbers?)[\\s,]+(?:number )?\\d{1,2}(?:st|nd|rd|th)? (?:out )?of \\d{1,3}\\b(?=.*\\d)"))
w($,"eNQ","dEA",()=>A.v("[\\s,]+(?:(?:they|it|that|which|and|but)\\W+)*(?:(?:was|were|is|are|got)\\W+)?(?:(?:reduced|marked down|on sale|discounted|on offer|down)[\\s,]+)+(?:and )?(?:they |it )?(?:went )?(?:down )?from ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:down )?to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eLr","dCk",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(.*?[a-z]) (?:there|out|one way|to get there|on the way there|outbound) (?:was |for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:(?:the way |on the way |the )?back|home|return(?: (?:flight|trip|ticket|journey|ride))?) (?:was |for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eMb","dD2",()=>A.v("(?<=[a-z] )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?=\\W*$|,| and )"))
w($,"eOE","dFm",()=>A.v("\\b(?:two|2|three|3) for (?:one|1|two|2)\\b(?: (?:deal|offer))?(?=.*\\d)"))
w($,"eLD","dCw",()=>A.v("^\\W*(?:(?:i have|i got|we have|just|okay)\\W+)*(?:two|three|four|five|six|[2-6]) (?:things|items|expenses|entries|bookings)\\b[\\s,:]+(?=[a-z])"))
w($,"eMy","dDn",()=>A.v("[\\s,]+(?:including|incl\\.?|inclusive of|which includes|that includes)(?: (?:a|the))? (?:(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:of |for )?(?:a )?)(?:deposit|tax|vat|shipping|delivery|postage|service)(?: (?:fee|charge|costs?))?\\b"))
w($,"eN7","dDU",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:more than (.+? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?:,)? i (?:didn't|did not|haven't) sp(?:end|ent)|i (?:didn't|did not|haven't) sp(?:end|ent) more than (.+? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))(?: today)?\\W*$"))
w($,"eO1","dEL",()=>A.v("^(.*[a-z].*?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))[\\s,]+(?:and )?(?:at )?([a-z][a-z'\u2019& -]*?) (?:was |is |cost )?(?:exactly |just )?(?:the same|the same amount|just as much|as much|(half) (?:of that|as much|that))\\W*$"))
w($,"eO0","dEK",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:at )?([a-z][a-z'\u2019& -]*?) (?:was |is |cost )?(?:exactly |just )?(?:the same|the same amount|just as much|(half) (?:of that|as much|that))\\W*$"))
w($,"eLl","dCe",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so)\\W+)*(?:(?:that|it|this) )?(?:belongs?|goes|should go|put (?:that|it)) (?:to|in|into|under|with) (?:the )?([a-z][a-z' ]*?)[\\s,]+(?:(?:and|so|but)\\W+)*(?:please )?(?:create|make|add|set up) (?:that|it|one|this)(?: (?:please|for me))?\\W*$"))
w($,"eMm","dDc",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|sorry|actually)\\W+)*(?:i|we)(?:'ve| have| had)? (?:already )?(?:had|have|got|entered|added|booked|logged|noted|recorded|put in|said) (?:that|it|this)(?: one)?( already| before| earlier| in there)?\\W*$"))
w($,"eOM","dFu",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|also)\\W+)*(?:there (?:was|were)|(?:that|it) (?:also )?(?:included|had|has|includes)) (?:also )?(?:(?:some|a|an|the) )?(?:([a-z][a-z' -]*?) (?:for|worth|at) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:of |worth of |for )?([a-z][a-z' -]*?))(?: (?:in|on) (?:there|it|that))(?: too| as well| also)?\\W*$"))
w($,"eOt","dFc",()=>A.v("^\\W*(?:please )?(?:subtract|deduct|take)(?: (?:off|away))? (?:that|it)(?: (?:off|away))?(?: (?:from|off)(?: of)? (?:it|that|the first(?: one)?|the other(?: one)?))?(?: again| please)?\\W*$"))
w($,"eLR","dCJ",()=>A.v("^\\W*(?:(?:and|but|oh)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|which) (?:was|were|is) (?:(?:a|the|my) )?(?:deposit|refund)\\b.*$"))
w($,"eLH","dCA",()=>A.v("^\\W*(?:\\d\\W+){2,}\\d\\W*$"))
w($,"eMN","d23",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:please|can you|i want|i need|let's)\\W+)*(?:create|make|add|set up|new) (?:me )?(?:(?:two|three|four|2|3|4) )?(?:new )?categories(?: (?:called|named|for))?[\\s,:]+([a-z][a-z' ,&-]*?)\\W*$"))
w($,"eNN","dEx",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?(?:(?:one|transfer|money|amount)? ?(?:to|into|for) )?(?:the |my )?([a-z][a-z ]*?)(?: (?:one|transfer|deposit|amount))? was (?:actually |only )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eOP","dFx",()=>A.v("[\\s,]*\\b(?:was|were|originally|used to be) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|it's|is|are)\\W+)*now (?:only )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eNR","dEB",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|they) (?:was |were |is |got )?)?(?:reduced to|down to|marked down to|on sale for|now(?: only)?|more precisely|more exactly|to be (?:exact|precise)|exactly) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eMU","dDH",()=>A.v("^\\W*(?:(?:it|that|which)\\W+)?(?:doesn't|does not|didn't) exist(?: yet)?[\\s,]+(?:(?:so|and|then|please)\\W+)*(?:make|create|add) (?:it|that|one)\\W*$"))
w($,"eP0","dFJ",()=>A.v("^\\W*that(?:'ll| will| would|'d) be \\D?(\\d[\\d.,]*)"))
w($,"eOG","dFo",()=>A.v("^\\W*(?:first(?: at| to)? )?([a-z][a-z' &-]*?)[\\s,]+(?:and )?then (?:(?:at|to) )?([a-z][a-z' &-]*?)[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:then )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eNm","dE6",()=>A.v("^\\W*(?:the )?(?:one|first)(?: one)? (?:was |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:the )?(?:other|second)(?: one)? (?:was |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:at|for|from) (.+?)\\W*$"))
w($,"eLL","dCE",()=>A.v("\\b((?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)),? (?:and )?not (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"eLO","dCH",()=>A.v("^\\W*(?:(?:okay|so|now|the|my)\\W+)*((?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))['\u2019]?s (?:expenses|spending|purchases|receipts|entries)\\W*$"))
w($,"eMc","dD3",()=>A.v("\\bfrom (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) down to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eOp","dF8",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(.*?[a-z]) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:there|out|one way)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:for )?the way )?(?:back|home|return)\\W*$"))
w($,"eNZ","dEI",()=>A.v("^(.*[a-z].*?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))[\\s,]+(?:and )?(?:the )?same(?: amount)?(?: again)? (?:at|for) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eO_","dEJ",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?same(?: amount)?(?: again)? (?:at|for) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eLZ","dCR",()=>A.v("^\\W*(?:(?:and|so)\\W+)*(?:each(?: one)?(?: of us)?|everyone|everybody|every person) (?:pays|paid|is paying|gets|takes|covers)?\\s*(?:(?:a|one|their|his|her) )?(half|third|quarter)\\W*$"))
w($,"eN4","dDS",()=>A.v("^\\W*(?:(?:and|but|so)\\W+)*(?:i|we) (?:didn't|did not|haven't|have not) (?:spend|spent|buy|bought|have|had|pay|paid)(?: (?:for|on))? (?:any ?thing )?(?:more|else)(?: (?:today|yesterday|than that))?\\W*$"))
w($,"eMC","dDr",()=>A.v("^\\W*(?:(?:oh|and|but|no|nope|wait|actually|sorry|well|yeah)\\W+)*(?:i did|i paid(?: (?:for )?(?:it|that|this))?(?: myself)?|it was me|that was me|i got (?:it|that|this)(?: one)?|(?:just )?(?:kidding|joking)|i'm (?:just )?(?:kidding|joking)|(?!(?:i|we) )(?:he|she|they|[a-z]+) (?:didn't|did not)(?: pay)?(?: (?:for )?(?:it|that))?)(?: (?:actually|after all|though|myself))*\\W*$"))
w($,"eM4","dCX",()=>A.v("^\\W*(?:(?:and|so|okay|no|but)\\W+)*(?:(?:that's|that is|it's|is) (?:fine|okay|ok|good|alright|all right)(?: (?:like that|that way|as is))?|keep (?:it|the rest|the change)|(?:the )?rest is (?:the )?tip|no change)\\W*$"))
w($,"eO4","dEO",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the (?:pump|till|register|terminal|display|screen|meter|app|bill|cashier) (?:says|said|shows|showed) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|(?:it's |it was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:it says(?: here| on the receipt)?|says here|is what it says(?: here)?|according to the receipt|to be (?:exact|precise)|exactly|on the dot))\\W*$"))
w($,"eNE","dEo",()=>A.v("^\\W*(?:(?:that was|that is|it was|and|so)\\W+)*(?:per|a|each) (?:night|day|week)[\\s,]+(?:(?:and|we|i|it|was|were|stayed|there|for|had)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights?|days?|weeks?)\\W*$"))
w($,"eP1","dFK",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:with|including|incl\\.?) (?:the )?([a-z]+)(?: it was| it's| that's)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|(?:i |we )?(?:paid |gave )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|including|incl\\.?) (?:the )?([a-z]+))\\W*$"))
w($,"eP_","dFI",()=>A.v("^\\W*(?:(?:and|but|oh)\\W+)*(?:that|it|those|they|there) (?:was|were) (?:for )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?!times|nights|days|hours|weeks|people|persons|of us|dollars|bucks|pounds|euros|quid|cents)[a-z]+s\\W*$"))
w($,"eLU","dCM",()=>A.v("^\\W*(?:(?:oh|no|wait|actually|and)\\W+)*(?:i )?(?:(?:don't|do not) (?:need|want) (?:that|it|this)(?: (?:one|anymore|after all))?|(?:that|it|this)(?: one)? (?:can|should|has to|needs to) (?:go|be (?:deleted|removed)))\\W*$"))
w($,"eMF","dDu",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:knock|shave|cut|drop) (?:off (?:another )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) off)(?: (?:of )?(?:that|it))?\\W*$"))
w($,"eOB","dFj",()=>A.v("(?<![\\d.,$\xa3\u20ac])(\\d{1,3}) (\\1\\.\\d\\d)(?!\\d)"))
w($,"eN0","dDO",()=>A.v("^\\W*([a-z][a-z'&. -]*?(?:, [a-z][a-z'&. -]*?)*,? and [a-z][a-z'&. -]*?),? ([$\xa3\u20ac]?\\d[\\d.]*(?:(?:, | |,? and )[$\xa3\u20ac]?\\d[\\d.]*)+)\\W*$"))
w($,"eLX","dCP",()=>A.v("^\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) each for ([a-z]+)(?:'s)? and ([a-z]+?)(?:'s|s)? (?:gifts?|presents?)\\W*$"))
w($,"eLe","dC7",()=>A.v("\\b(?:an?|one) ([a-z]+(?: [a-z]+)?) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) and (?:another )?(?:one|another) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eLE","dCx",()=>A.v("^\\W*(?:two|2) ([a-z]+(?: [a-z]+)?)[\\s,]+(?:for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eMo","dDe",()=>A.v("\\bhalf (?:of )?(?:my|our) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?= [a-z]+ and\\b)"))
w($,"eOg","dF_",()=>A.v(",? (?:\\d+|two|three|four|five|six|seven|eight|nine|ten|\\w+ty) something,? (?:(?:like|say|maybe|make it|call it|i think|probably) )+(\\D?\\d[\\d.]*)"))
w($,"eOb","dEV",()=>A.v("^(\\W*(?:(?:and|then|so|yesterday|today|i|we)\\W+)*)(?:(?:did|do|went|gone|was|were) )?(?:(?:my|the|our|some|a bit of|a little) )?(?:shopping|shop) (?:at|in) (?=[a-z])"))
w($,"eM0","dCT",()=>A.v("^\\W*(?:(?:we|i|let\\x27s|and|oh)\\W+)*(?:(?:split (?:it|that|this|the bill)|go|went|did|do|going) (?:fifty[ -]fifty|50[ -]50|in half)|(?:go|went|going) halves)(?: on (?:it|that|this))?\\W*$"))
w($,"eMP","dDC",()=>A.v("\\b\\d{1,4}[ -]?(?:watt|volt|amp|mah|gb|tb|megabyte|gigabyte)s? (?=[a-z][^\\d]*\\d)"))
w($,"eOY","dFG",()=>A.v("^(\\W*(?:for )?)(?:an?|one|two|three|four|\\d{1,2}) (?:day|week|month|year)(?:s|\\x27s|s\\x27)?(?: worth)? of (?=[a-z][^\\d]*\\d)"))
w($,"eLi","dCb",()=>A.v("^\\W*(?:at|around) (?:\\d{1,2}|nine|ten|eleven|twelve|noon)(?: (?:am|pm|a\\.m\\.|p\\.m\\.|o\\x27clock))?[\\s,]+(?=(?:i|we) [^\\d]*\\d)"))
w($,"eNO","dEy",()=>A.v("^\\W*pump (?:number )?\\d{1,2}[\\s,]+(?=\\D?\\d)"))
w($,"eNd","dDZ",()=>A.v("\\b((?:gate|studio|platform|route|terminal|aisle|exit) )\\d{1,3} (?!(?:and|also|then|oh|for|bucks|dollars|on|at)\\b)(?=[a-z][^\\d]*\\d)"))
w($,"eMJ","dDy",()=>A.v("^(\\W*(?:bus|line|tram|train|subway) )(?:number )?\\d{1,3}, (?=\\D?\\d+\\.\\d\\d\\W*$)"))
w($,"eLu","dCn",()=>A.v("(?<=\\b(?:split|divide|share)(?: (?:it|that|this|them|the bill))?(?: up)? )(?:by|into|in|among|amongst) (?=(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: ways| people| parts| of us)?\\W*$)"))
w($,"eOh","dF0",()=>A.v("^\\W*(?:and |we )?(?:split|divided?) (?=(?:by|between|among|into) )"))
w($,"eNg","dE1",()=>A.v("\\b((?:split|divided?|shared?)(?: (?:it|that|this))? (?:up )?(?:between|among|amongst|by)) (?:the |all )(?=(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us)"))
w($,"eOT","dFB",()=>A.v("^\\W*(?:(?:it was|that was|a|and|oh)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)[ -]?way split\\W*$"))
w($,"eMW","dDJ",()=>A.v("^(\\W*[a-z][a-z ]*?) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:(?:but|and) )?my (?:share|part|half) (?:was|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eMT","dDG",()=>A.v("^\\W*(?:(?:oh|and|but|so|well)\\W+)*(?=.*\\b(?:only|just|mine|my|me|each|i|everyone|everybody)\\b)(?:(?:only|just|i|everyone|everybody|pays|paid|pay|my share is|my share was|my part is|owe)\\W+)*(an?|one|two|three) (half|halves|thirds?|quarters?|fourths?|fifths?)(?: of (?:that|it|this))?(?: (?:is|was))?(?: (?:mine|for me|on me|my share|each))?\\W*$"))
w($,"eOx","dFg",()=>A.v("^\\W*(?:(?:oh|and|but|so|well)\\W+)*(?!(?:i|we|only|just|my|everyone|everybody|and|then|also|that|it)\\b)[a-z]+ (?:pays?|paid|covers?|covered|takes?|took|owes(?: me)?|chips in|is paying) (an?|one|two|three) (half|halves|thirds?|quarters?|fourths?|fifths?)(?: of (?:that|it|this))?\\W*$"))
w($,"eP4","dFN",()=>A.v("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|at|and got|but got) (?:a )?(\\d{1,2} ?(?:percent|%)) (?:off|discount)\\b"))
w($,"eNM","dEw",()=>A.v("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:plus|with) (?:the )?tip[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eML","dDz",()=>A.v("^\\W*([a-z][a-z ]*?) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?make (?:that|it|this) a (?:new )?category\\W*$"))
w($,"eLM","dCF",()=>A.v("^\\W*and (yesterday|today|(?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day) (?:the )?same(?: again)?\\W*$"))
w($,"eMA","dDp",()=>A.v("\\b(invoice|bill|rent|fine|ticket|loan) (?:is |was )?(?:paid|came in at|came to|came out at|ran to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eNB","dEl",()=>A.v("\\b(?:pay|paid|paying|put) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:off|towards?|onto|down on) (?:the |my |our )?(credit card|loan|mortgage|debt|car loan|student loan)\\b"))
w($,"eNI","dEs",()=>A.v("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:per person|per head|a head|each|apiece)[\\s,]+(?:and )?(?:we were|there were|we are|we're|for) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?(?=\\W*$)"))
w($,"eO9","dET",()=>A.v("^\\W*my (?:share|part|half) of (?:the |our )?([a-z][a-z ]*?) (?:was|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eM7","dCZ",()=>A.v("^\\W*(?:(?:it was|that was|on|no)\\W+)*the first of (?:the|this) month\\W*$"))
w($,"eNb","dDY",()=>A.v("^\\W*(?:(?:please|hey|oh|and|can you|could you)\\W+)*(?:note to self|(?:make|take) a note(?: of| that| for)?|(?:take )?note(?: down| that)?|remember|reminder|for the record)[\\s,:]+(?=\\D?\\d)"))
w($,"eMx","dDm",()=>A.v("^\\W*(?:(?:oh|and|but)\\W+)*(in (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|an?|one) (?:days?|weeks?))\\W*$"))
w($,"eOw","dFf",()=>A.v("^\\W*(?:(?:and|oh|so)\\W+)*(the \\d{1,2}(?:st|nd|rd|th))[\\s,]+(?!(?:of|was|is|every|each|one|entry|thing|and|to|birthday|time)\\b)(?=[a-z])"))
w($,"eOX","dFF",()=>A.v("\\b(?:(?:last|this past|the past|over the) weekend)(?:'s)?\\b"))
w($,"eOW","dFE",()=>A.v("\\b(?:this |the )?week(?:'s|s|ly) shopping\\b"))
w($,"eLs","dCl",()=>A.v("\\bbottle (?:deposit )?(?:returns?|refund)\\b"))
w($,"eMG","dDv",()=>A.v("\\b(?:every month|monthly|each month) on the last day(?: of (?:the|every|each) month)?\\b|\\bon the last day of (?:every|each) month\\b"))
w($,"eMO","dDB",()=>{var v="no it was {1}",u="minus {1}",t="delete that",s="plus {1} tip",r="put that in a new category {1}",q="{2} of that was {1}"
return B.c([new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|they) )?(?:(?:was|were|got) )?(?:marked down|knocked down|discounted|down) to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it (?:was|is|should be) |make (?:it|that) )?(?:double(?: (?:it|that|the (?:price|amount)))?|twice (?:as much|that|the (?:price|amount)))\\W*$"),"times two"),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned|took|sent|brought) (?:it|them|that)(?: back)?[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back\\W*$"),u),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned (?:it|them|that)|(?:took|sent|brought) (?:it|them|that) back)(?: (?:again|already))?\\W*$"),t),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|rather than) (?:the )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:let's )?say |call it |make it )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:to round (?:it )?(?:up|off)|to be safe|to be on the safe side|to keep it simple)\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|this|they) )?(?:(?:was|got|is|has been|is getting) )?cancell?ed(?: (?:it|that|on us))?\\W*$"),t),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|we) )?(?:got upgraded|upgraded|had to pay|added [a-z]+|extended it) (?:for )?(?:another )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:more|extra|on top)\\W*$"),s),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it |the price |that )?(?:went|goes|has gone|is|was) (?:up|down) to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: now)?\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:got |paid |it was |was |only )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:in the end|after all|this (?:time|month|week|year))\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*it's ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) this (?:time|month|week|year)\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was |that's |that is )?without (?:the |my )?[a-z]+[\\s,]+(?:it was |it's |that's )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.v("^\\W*(?:into |in |under )?(?!(?:and |oh )?(?:that|it|a|the|make|new|create|add|start)\\b)([a-z][a-z ]*?),? (?:that's |it's |as |that is )?(?:a )?new(?: (?:one|category))?\\W*$"),r),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:create|make|add) (?!a\\b|the\\b|that\\b|it\\b|an\\b)([a-z][a-z ]*?) for (?:that|it|this)\\W*$"),r),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:write|jot down|put down) (?!that\\b|it\\b)([a-z][a-z ]*)\\W*$"),"add a note {1}"),new B.d(A.v("^\\W*no,? (?:just|only|rather|simply) ([a-z][a-z ]*)\\W*$"),"no {1}"),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a )?(\\d{1,2}) ?(?:percent|%) tip\\W*$"),"with a {1} percent tip"),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?tipped (?:him |her |them )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),s),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:paid|used|covered) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:of (?:it|that) )?(?:with|from|by|on) (?:a |my |the )?(?:gift card|voucher|coupon|store credit|points)\\W*$"),u),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a |the |my |with )?(?:[a-z]+ )?(?:discount|voucher|coupon|rebate) (?:of |for |was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i (?:only |just )?owe|(?:my|mine) (?:(?:share|part|half) )?(?:is|was|came to)) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|you|and|then|just|only|also|had|have|that|it) )[a-z]+ (?:covers|covered|pays for|paid for) (?:the |his |her |their )?[a-z ]+?[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u),new B.d(A.v("^\\W*((?:both|all|each)(?: of them)?) (?:split )?in half\\W*$"),"split both in half"),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it|this|which) (?:includes|included|contains|has) (?:the |an? |some )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?)\\W*$"),"{1} of that was {2}"),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z][a-z ]*?) (?:was|were|is|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|this)\\W*$"),q),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z][a-z ]*?) alone (?:was|were|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),q),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a (?:bit|little|touch) |slightly )(?:less|more|cheaper|higher|lower)[\\s,]+(?:it was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights|days|of them|people|times|weeks|months)[\\s,]+so ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:minus|less) (?:the|my|a) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:deposit|discount|voucher|coupon|credit|refund|cashback)\\W*$"),u),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:we were|there were) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?[\\s,]+(?:and|so) (?:we )?(?:split|shared) (?:it|that|the bill)\\W*$"),"split that between {1}"),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|you|just|only|and|then|also|that) )[a-z]+ (?:paid|gave me|chipped in|put in) (?:his|her|their) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u)],x.w)})
w($,"eMD","dDs",()=>A.v("^\\W*(?:(?:oh|and|but|well|so)\\W+)*(?:(?:(?:that's|that is|that was|it's|it was|which is|just|only|already)\\W+)*my (?:share|part|portion|half)|(?:(?:i|we) )?(?:paid|used|covered) (?:it|that|all of it|it all|everything) (?:all )?(?:with|from|on) (?:a |my |the )?(?:gift card|voucher|store credit|points)|no split(?:ting)?(?:[\\s,]+(?:it's |it was )?(?:all|just|only) (?:me|mine))?|(?:he|she|they|[a-z]+)(?:'ll| will|'s going to| is going to|'re going to) (?:pay me back|give (?:it|that) back(?: to me)?|venmo me|settle up)(?: (?:later|soon|tomorrow|next week))?|(?:a bit |much |way |even )?(?:less|more|cheaper) than (?:last|the last|usual|normal|expected|i thought)(?: (?:month|week|time|year|one))?)\\W*$"))
w($,"eMB","dDq",()=>A.v("^\\W*(?:(?:and|but|oh|so)\\W+)*(?:the |my |our )?([a-z]+) (?:is|starts|begins) on the \\d{1,2}(?:st|nd|rd|th)\\W*$"))
w($,"eN5","d24",()=>B.c([A.v("^\\W*(?:look[\\s,]+)?(?:\\d|two|three|four|five|six) (?:pigeons|squirrels|geese|seagulls|crows|cows|sheep|bikes|trucks|cyclists|police cars|minutes|miles|floors|stairs|steps)\\W*$"),A.v("^\\W*(?:look[\\s,]+)?(?:\\d|two|three|four|five|six) (?:dogs|cats|cars|birds|kids|people|buses|cops|ducks|horses|guys|girls|boys)\\W*$"),A.v("^\\W*(?:row|seat|table|gate|floor|aisle) \\d{1,3}[a-z]? (?:and )?(?:row|seat|table|gate|floor|aisle) \\d{1,3}[a-z]?\\W*$"),A.v("^\\W*(?:the |my |our )?(?:kids|children|boys|girls|twins) (?:are|were) \\d{1,2}(?: and \\d{1,2})?\\W*$"),A.v("^\\W*(?:i'll|we'll|i will|let me) (?:take|have) (?:one|two|three|four|\\d)(?: of (?:them|those|these))?(?: please)?\\W*$"),A.v("\\b(?:(?<!smoke |fire )alarm|timer|limit|temperature|thermostat|(?<!\\ban )oven|volume) (?:is |was |set |goes off )*(?:is|set|at|to) \\d{1,3}\\b[^\\d]*$|\\b(?:alarm|timer|oven) (?:is |was )?set (?:at|for|to) \\d|\\btimer for \\d"),A.v("^\\W*turn (?:it|that|this|the [a-z]+) (?:up|down) to \\d{1,3}\\W*$"),A.v("\\b\\d (?:nil|to nothing|all)\\W*$"),A.v("^\\W*(?:(?:just|please|okay|ok|oh|wait|hang on|hold on|yeah|give (?:me|us)|in|about|for)\\W+)*(?:(?:a|one|two|a few|a couple of|half a|half an|five|ten) (?:more )?(?:seconds?|secs?|minutes?|mins?|moments?|hours?|ticks?))(?: please)?\\W*$"),A.v("^\\W*(?:is|are|was|were|does|do) (?:the |it |that |they )?(?:[a-z]+ )*(?:open|closed|until|till) .*\\d\\W*$"),A.v("\\b\\d{1,3} (?:years?|months?|weeks?|days?) old\\W*$"),A.v("^[^\\d]*\\b(?:has|have|had|with|got) \\d{1,4} (?:rooms|floors|people|kids|children|seats|tables|pages|stars|followers|likes|messages|emails|points|legs|wheels|employees)\\b[^\\d]*$"),A.v("^\\W*(?:it's|it is|they're|that's|they have)? ?(?:two|2) for (?:one|1)(?: [^\\d]*)?$"),A.v("\\bis at (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)? (?:in the (?:morning|evening|afternoon)|at night|tonight|today|tomorrow)\\W*$"),A.v("\\b(?:password|pass ?code|pin|pin code|zip code|post ?code|score|address|extension|room number|phone number) (?:is|was) .*\\d\\W*$"),A.v("^[^\\d]*\\b\\d{1,2}(?:st|nd|rd|th) (?:floor|street|avenue|place|birthday|time|row|class|grade)\\b[^\\d]*$"),A.v("^\\W*(?:(?:and|but|oh|so)\\W+)*(?:the |my |our )?[a-z]+(?: [a-z]+)? (?:is|starts|begins) (?:(?:coming|leaving|starting|opening|closing|arriving|landing|back|over|here|only) )?at (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.v("\\btomorrow (?:at|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.v("^[^\\d]*\\b(?:in|since|from|of) (?:19|20)\\d\\d\\b[^\\d]*$"),A.v("^\\W*(?:(?:testing|test|and|ok|okay|check)\\W+)*(?:one|1)\\W+(?:two|2)\\W*(?:three|3)?\\b[^\\d]*$|^\\W*test(?:ing)?\\W+(?:123|12)\\W*$"),A.v("^\\W*(?:is|was) (?:it|that) \\d+ or \\d+\\W*$"),A.v("^\\W*(?:(?:and|oh|it's|that's|this is|we're on|i'm on|on|the|take|read|watch)\\W+)*(?:(?:bus|train|line|route|flight|tram) (?:number )?\\d{1,4} (?:is|was|goes|leaves|comes|just|has)\\b[^\\d]*|(?:(?:bus|line|route|flight|tram) number|channel|version|chapter|page|episode|season|step|question|lesson|round|act|scene|volume) \\d{1,4}\\b[^\\d]*)$"),A.v("^\\W*(?:(?:and|oh)\\W+)*(?:my|our|his|her) (?:son|daughter|kid|boy|girl|baby|dog|cat|brother|sister|mum|mom|dad|grandma|grandpa|nephew|niece|friend|wife|husband) (?:is|was|turned|turns|will be) \\d{1,3}(?: [^\\d]*)?$"),A.v("^\\W*(?:(?:ok|okay|so|and|then)\\W+)*(?:let's|we|i|we'll|i'll|we should|we can) (?:meet|leave|left|go|start|eat|be there|talk|finish|wake up|got up)(?: up| there| again| today| tomorrow)* (?:at|by|around) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.v("\\b(?:ran|run|running|walked|walk|cycled|biked|swam|hiked|weighs?|weighed|jogged|rowed) (?:about |like |only )?\\d[\\d.,]* ?(?:k|km|kilometers?|kilometres?|miles?|steps|meters?|metres?|laps|lengths|kilos?|kg|pounds|stone|minutes|hours?)\\b[^\\d]*$"),A.v("^\\W*(?:please )?(?:press|dial|call|push) (?:the )?\\d+\\b[^\\d]*$"),A.v("^\\W*(?:[a-z]+ )?(?:can|could|may) (?:i|we) (?:please )?(?:have|borrow|get)\\b.*$"),A.v("^\\W*(?:(?:it is|it's|at|about|around|oh|ok|okay|so|it was)\\W+)*(?:five|ten|quarter|a quarter|twenty|twenty five|half|\\d{1,2})(?: minutes)? (?:past|to|till|after) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.v("\\b(?:leaves|leave|arrives|arrive|departs|opens|closes|starts|ends|boards|comes|gets here|get here|get there) (?:at|in|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?(?: minutes| mins| hours?)?\\W*$"),A.v("^\\W*(?:(?:i|we|he|she|they|you)(?:'ll|'m| will| am|'re| are) )?(?:be )?(?:(?:right )?(?:there|back|home|done|ready|with you|over)) (?:in|at|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?(?: minutes| mins| hours?)?\\W*$"),A.v("^\\W*(?:a )?table for (?:\\d{1,2}|one|two|three|four|five|six|seven|eight)(?: people)?(?:,? please)?\\W*$"),A.v("^\\W*(?:(?:ok|okay|so|alright|bye|yeah)\\W+)*(?:see|meet|catch|call|text|pick) (?:you|me|you up|me up)(?: (?:on|again))? .*(?:at|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.v("^\\W*(?:(?:and|oh)\\W+)*(?:he|she|they|[a-z]+)(?:'s| is|'re| are|'ll be| turns| turned) \\d{1,2}(?: (?:now|today|already|soon|years old|this year|next year|next month))+\\W*$"),A.v("^\\W*(?:(?:it's|its|my number is)\\W+)*\\+?\\d{3,4}[ -]\\d{3,4}(?:[ -]\\d{2,4})*\\W*$"),A.v("^\\W*(?:(?:on|at|it's|go to|we're|i'm|from|the)\\W+)*(?:floor|level|platform|gate|terminal|seat|row|aisle|room|exit|track|door|order number|number|lane|bay) \\d{1,4}[a-z]?\\W*$"),A.v("^\\W*(?:can|could|would|will) you (?:please )?(?:grab|get|bring|pass|hand|give|buy) (?:me |us |him |her )?(?:one|two|three|four|five|a couple|some|\\d)(?: more)? of (?:those|these|them)\\b.*$")],B.a6("G<cR>")))
w($,"eLz","dCs",()=>B.c([A.v("^\\W*(?:but |and )?no [a-z]+ (?:this time|today|though|included)\\W*$"),A.v("^\\W*(?:and\\W+)?(?:(?:runs|goes)\\W+)?(?:until|till) (?:(?:i|we) (?:cancel|stop|quit|end|say)(?: (?:it|that|so|otherwise))?|further notice|whenever)\\W*$"),A.v("^\\W*(?:(?:ok|okay|yes|yeah|yep|alright|right|so|now|please|and|then)\\W+)*(?:book|save|log|submit|enter|store|record) (?:it|that|this|them|those|all of (?:it|them)|everything)(?: (?:please|now|all|down|like that))*\\W*$"),A.v("\\b(?:phone|doorbell|bell|alarm|baby|dog)(?:'s| is) (?:ringing|crying|barking|going off)\\b(?!.*\\d)"),A.v("^\\W*(?:(?:and|but|oh|well)\\W+)*(?:it's|it is|today is|today's) (?:only|already|just|still) (?:mon|tues|wednes|thurs|fri|satur|sun)day\\W*$"),A.v("^\\W*(?:(?:the|about|that|and|it was|roughly|exactly)\\W+)*same as (?:last (?:week|month|time|year)|yesterday|always|usual|ever|every (?:week|month|time))\\W*$"),A.v("^\\W*(?:(?:it was|somewhere|something)\\W+)*between (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) and (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),A.v("^\\W*(?:(?:i'm|i am|but)\\W+)*not (?:quite |really |entirely )?sure (?:if|whether|about)? ?(?:it was |it's )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) or (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),A.v("^\\W*(?:that|it|this)(?: was|\\x27s) (?:right |just |shortly )?(?:before|after) (?:the |my )?[a-z]+\\W*$"),A.v("^\\W*(?:(?:no|oh|and|but)\\W+)*(?:that|it|this)(?: was|\\x27s| is) (?:already )?(?:with|including|incl) (?:the |my )?[a-z]+(?: already| included)?\\W*$")],B.a6("G<cR>")))
w($,"eMz","dDo",()=>A.v("^\\W*(?:(?:no|oh|and|but)\\W+)*(?:that|it|this)(?: was|'s| is) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|including) (?:the |my )?[a-z]+\\W*$"))
w($,"eNq","dEa",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:only|just|rather|actually|make it|make that) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eNL","dEv",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus|add|another|and another)(?: another)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: more)?\\W*$"))
w($,"eOV","dFD",()=>A.v("^\\W*(?:(?:oh|and|but|so)\\W+)*(?:we're|we were|we are|there were) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?\\W*$"))
w($,"eND","dEn",()=>A.v("\\b(?:each|per|a head|apiece)\\b"))
w($,"eMh","dD7",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i |we )?(?:told (?:him|her|them) to )?keep the change[\\s,]+|(?:i |we )?gave (?:him|her|them|the driver|the waiter|the waitress) )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eN3","dDR",()=>A.v("^\\W*(?:(?:oh|and|but|please|actually)\\W+)*(?:no|without(?: a| any)?|forget|never ?mind|remove|take out|delete|drop|clear) (?:the |a |any )?category\\W*$|^\\W*uncategori[sz]ed\\W*$"))
w($,"eLa","dC3",()=>A.v("^\\W*(?:and )?([a-z][a-z ]*? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:is |goes )?(?:also|too) )?(?:(?:in|into|under|to) )?(?:the )?([a-z]+)(?: too| as well| also)?\\W*$"))
w($,"eMQ","dDD",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:merge|combine|join|add up|put together) (?:the )?([a-z]+) (?:and|with) (?:the )?([a-z]+)(?: together| into one)?\\W*$"))
w($,"eOC","dFk",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:double (?:the )?([a-z]+)|([a-z]+) (?:times two|twice|was double))\\W*$"))
w($,"eNS","dEC",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:rename|call|relabel) (?:the )?([a-z]+)(?: to| as|) ([a-z][a-z ']*?)(?: instead)?\\W*$"))
w($,"eON","dFv",()=>A.v("^\\W*(?:was|is|did|were) (?:the |my )?([a-z]+) (?:really |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eP6","dFP",()=>A.v("\\b(?:one|a|an extra|1) (?:zero|nought|oh)s? too (?:many|much)\\b|\\b(?:drop|remove|delete|minus) (?:a|one|the last) zero\\b|\\bextra zero\\b"))
w($,"eP5","dFO",()=>A.v("\\b(?:one|a|1) (?:zero|nought)s? (?:too few|short|missing)\\b|\\b(?:add|missing|forgot|missed) (?:a|one|another) zero\\b|\\ba zero is missing\\b"))
w($,"eOZ","dFH",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:went|did (?:it|that)|bought (?:it|that)|was there) twice(?:[\\s,]+(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) each(?: time)?)?\\W*$"))
w($,"eP2","dFL",()=>A.v("^\\W*(?:(?:and|so|but|oh)\\W+)*with (?:the |my |our |all )?[a-z][a-z ]*?[\\s,]+(?:it was |it's |that's )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eOc","dEW",()=>A.v("^\\W*(?:(?:and|oh)\\W+)*so ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for (?:both|all|the two|the three|everyone|us)|in total|altogether|total)\\b[a-z ]*\\W*$"))
w($,"eOm","dF5",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:at|for|it was|that is|that's) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:each|apiece|per (?:night|day|person|piece)|a (?:night|day|piece))\\W*$"))
w($,"eMt","dDi",()=>A.v("\\b(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z]+\\W*$"))
w($,"eOd","dEX",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:that's|that is|that was|makes|only|just) )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for me|(?:is|was) mine|for my part)\\W*$"))
w($,"eMf","d20",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned|took back|sent back|brought back) (?:the |my )([a-z]+)(?: (?:again|already|though))?\\W*$"))
w($,"eMa","dD1",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|is|were) for (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: people| of us)?\\W*$"))
w($,"eLK","dCD",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|were) (?:the day before|a day earlier)\\W*$"))
w($,"eMZ","dDM",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is) (?:wrong|not right|incorrect|a mistake)[\\s,]+(?:it (?:was|is) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eOo","dF7",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it (?:was|is) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|not|rather than) (?:the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eOO","dFw",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:wasn't|was not|isn't|is not|wasnt) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:(?:but|it was|it's|it is|that was)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eOz","dFh",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:tipped|left a tip of|gave a tip of) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|at|on) (?:the )?([a-z]+)\\W*$"))
w($,"eOS","dFA",()=>A.v("^\\W*(?:(?:oh|no|wait|it's|its|it is|that's|they're|the|sorry)\\W+)*(?:other|wrong) way (?:a)?round\\W*$"))
w($,"eLS","dCK",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i|we) (?:didn't|did not|never|didnt) (?:take|have|buy|get|go to|took|had|bought|got|went to|pay for|paid for) (?:an? |the |any )?([a-z]+)\\W*$"))
w($,"eLP","dCI",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:delete|remove|cancel) (?:the )?([a-z]+)(?: and| then)? ([a-z][a-z ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eOU","dFC",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"))
w($,"eL7","dC0",()=>A.v("^\\W*(?:(?:and|so|put)\\W+)*(?:both|all|everything|all of (?:them|it)|they both|they all)(?: (?:go|goes|belong|belongs))? in(?:to)? (?:there|it|that(?: one)?)\\W*$"))
w($,"eMX","dDK",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was |is )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|not|rather than) (?:the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eMY","dDL",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) plus ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:for )?(?:the )?tip)?\\W*$"))
w($,"eOq","dF9",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is) (?:for )?(?:the )?([a-z]+)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:was|is) )?(?:for )?(?:the )?([a-z]+)\\W*$"))
w($,"eMV","dDI",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|we) )?(?:mixed up|confused|swapped|switched|swap|switch) (?:the )?([a-z]+) (?:and|with) (?:the )?([a-z]+)\\W*$"))
w($,"eLb","dC4",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:please )?(?:change|set|correct|update|put) (?:the )?(?:amount|price|sum|total) to|(?:i )?(?:exchanged|swapped|traded) (?:it|them|that|those) for|(?:(?:it|that) )?(?:could|might|may) (?:be|have been)|i think(?: it was| it's)?|was it \\d\\S*[\\s,?]+(?:yeah|yes|no|yep)|did i say \\d\\S*[\\s,?]+(?:it was|i meant|it's)|(?:(?:i have |i've )?no idea|(?:i'm )?not (?:so |really |quite )?sure)[a-z' ]*[, ]+(?:let's )?(?:say|make it|call it)) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: ones?| pair)?(?:[\\s,]+(?:(?:i'm )?not sure|actually))?\\W*$"))
w($,"eOl","dF4",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it)(?:'s| is) (?:a|my) (?:(?:monthly|running) )?subscription\\W*$"))
w($,"eNs","dEc",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i mean(?:t)? |it was )?(?:the )?((?:gas|electric|electricity|water|power|phone|internet|heating) bill)\\W*$"))
w($,"eNV","d27",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:there and back|return(?: ticket)?|round trip|both ways)[\\s,]+(?:it was |so |was |for |is )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eNT","dED",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|they)\\b)(?:my )?[a-z]+ (?:has )?(?:already )?(?:paid|gave|sent) me ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eOe","dEY",()=>A.v("^\\W*(?:(?:and|but|that was|i had that|i did that)\\W+)*(two|three|four|five|six|[2-6]) times (?:this|last|a) (?:week|month)\\W*$"))
w($,"eNJ","dEt",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was|that was|those were|they were) (\\d|two|three|four|five|six) [a-z]+ (?:at|for) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: each)?\\W*$"))
w($,"eNP","dEz",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:please )?(?:put|book|add) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:in|into|under|to|on) (?:the )?([a-z]+)\\W*$"))
w($,"eOu","dFd",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:please )?(?:take|leave|kick) (?:the |my )?([a-z]+) out(?: again| of (?:it|that|there))?\\W*$"))
w($,"eN2","dDQ",()=>A.v("^\\W*(?:no|nope|wait|rather)\\W+([a-z]+)\\W*$"))
w($,"eNo","dE8",()=>A.v("^\\W*(?:(?:and|but|oh)\\W+)*(?:that's|that is|that was|it's|it was)? ?(?:just |only )?one way[\\s,]+(?:so |and )?(?:times (?:two|2)|twice|both ways|double)\\W*$"))
w($,"eNl","dE5",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:one|another|another one) for (?:my )?[a-z]+[\\s,]+(?:for )?(?:the )?same(?: price| amount| again)?(?: too)?\\W*$"))
w($,"eNW","dEF",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?(?:ride|trip|way|journey|return) (?:back|home) (?:was|cost|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eM3","dCW",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was delivered|delivery|shipping|(?:they|it) (?:charged|cost))[\\s,]+(?:for )?(?:me )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) extra\\W*$|^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:extra |more )?for (?:the )?(?:delivery|shipping|postage)\\W*$"))
w($,"eNC","dEm",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?first (?:payment|installment|instalment|part)(?: of (?:\\d|two|three|four|five|six|ten|twelve))?[\\s,]+(?:is |was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eL5","dBZ",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )(?:only )?pay ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:a|per|every|each) month\\W*$"))
w($,"eLd","dC6",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eME","dDt",()=>A.v("\\b(?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))\\b.*\\bgave me\\b|\\bfrom (?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))\\b"))
w($,"eLF","dCy",()=>A.v("^\\W*(?:(?:and|no|it was|that was)\\W+)*(?:\\d|two|three|four|five|six) ([a-z]+)(?: actually| in fact)?\\W*$"))
w($,"eLh","dCa",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:make (?:it|that|them) (?:one|just one)|as one)\\W*$"))
w($,"eMi","dD8",()=>A.v("^\\W*(?:(?:and|but|oh)\\W+)*(?:i'll|i will|we'll|i should|i might) get (?:that|it|this|some of (?:it|that)) back\\b[^\\d]*$"))
w($,"eO5","dEP",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:scrap|cancel|delete|scratch) (?:that|it) ([a-z][a-z ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eMs","d21",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it) (?:also )?(?:includes?|included|has|had) (?:the |a |an |some )?([a-z][a-z ]*?),? (?:which|that|and that) (?:was|is|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eOy","d28",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:those|these|they) (?:were|are) (?:all |both )?(?:from )?(yesterday|(?:(?:on|last) )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"eLm","dCf",()=>A.v("^\\W*(?:(?:and|so|it was|that was)\\W+)*(?:(?:all|both|everything) (?:from|at) (?!(?:the|my|our) (?:card|account))[a-z][a-z ]*|(?:\\d|two|three|four|five|six) (?:bottles|cans|tickets|people|adults|liters|litres|gallons|packs|slices|bags|boxes)|(?:at|for) \\D?\\d\\S*(?: \\w+)? (?:a|per) (?:liter|litre|gallon|kilo|pound)|\\d+ (?:liters|litres|gallons)|(?:it is |it.s )?due (?:on )?the (?:first|last|fifteenth|\\d+\\w\\w))\\W*$"))
w($,"eLj","dCc",()=>A.v("^\\W*(?:(?:oh|no|nope|wait|sorry)\\W*)+$|^\\W*(?:(?:oh|no|wait)\\W+)*(?:undo(?: that| it)?|go back|change (?:it|that) back|leave it|as it was)\\W*$"))
w($,"eMH","dDw",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:take|knock) (?:off )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: off)? for (?:the |my )?(?:empties|empty |bottles?|cans?|deposit|coupon|voucher|discount)\\b.*$"))
w($,"eM5","d2_",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the |my )?(?:insurance|insurer|company|employer|boss|work|office) (?:(?:will|already|always) )?(?:pays?|paid|covers|covered|reimburse[sd]) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: of (?:it|that))?\\W*$"))
w($,"eN6","dDT",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:not (?:the |my )?([a-z]+) after all|(?:i|we) (?:didn't|did not) (?:keep|take|buy|get) (?:the |my )?([a-z]+)(?: after all| in the end)?|no ([a-z]+) (?:actually|after all))\\W*$"))
w($,"eLq","dCj",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:both|all|they|it)(?: of them)? (?:together|altogether|combined)(?: (?:was|were|is|came to|cost|are))? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eOL","dFt",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|were|is) (?:free|on the house|for free|complimentary|included)\\W*$"))
w($,"eOv","dFe",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?water (?:was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eOK","dFs",()=>A.v("^(?:electric|gas|heating|power|energy)"))
w($,"eLc","dC5",()=>A.v("^(.*\\b(uber|lyft|taxi|cab|train|bus|flight|ferry)\\b[^\\d]*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)),? and (?:the )?(?:way |ride |trip )?back(?: home)?(?: was| for)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eM8","dD_",()=>A.v("^\\W*(?:i )?(?:gave|sent) (?:my )?([a-z]+ )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:his|her|their) birthday\\W*$"))
w($,"eNc","d25",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|they|we) )?(?:(?:got|had|gave me|gave us|there was) )?(?:a )?(?:\\d+ ?(?:percent|%) (?:off|discount)|discount)[\\s,]+(?:so |now |it was |that makes |makes |paid )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eOQ","dFy",()=>A.v("^\\W*[a-z][a-z ]*? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:oh )?(?:no|wait|sorry)[\\s,]+(?:(?:wait|hang on|hold on|sorry|no)[\\s,]+)*(?:that|it) was (?:the|a) ([a-z]+(?: [a-z]+)? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eLn","dCg",()=>A.v("\\b((?:electric(?:ity)?|heating|power|energy)(?: bill)? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:and |plus )?(?:the )?)water (?=(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eN8","dDV",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:(?:was|were|is) (?:free|on the house|for free|complimentary|included|gone|out)|gone|away)\\W*$|^\\W*no ([a-z]+)\\W*$"))
w($,"eM2","dCV",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:except|besides|apart from) (?:the |for )?([a-z]+)[\\s,]+(?:it (?:was|is) all|everything (?:was|is)|all (?:was|were)|they (?:were|are) all) (.+?)\\W*$"))
w($,"eM6","dCY",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?first (?:one )?and (?:the )?last(?: one)? ((?:was|were) .+?)\\W*$"))
w($,"eOR","dFz",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) was (?:actually|really|in fact) (?:an? )?(?!(?:on|in|at|with|for|from|by|only|just|yesterday|today|last|free|cash|paypal|card)\\b)([a-z][a-z ]*?)\\W*$"))
w($,"eNa","dDX",()=>A.v("^\\W*(?:(?:oh|and|no)\\W+)*(?:the |make the )(?:note|text|description)(?: should)? (?:say|says|be|read|is) (.+?)\\W*$"))
w($,"eMu","dDj",()=>A.v("^\\W*((?:(?:to|from) )?[a-z][a-z' -]*?),? (?:i mean|i meant|that is)\\W*$"))
w($,"eO2","dEM",()=>A.v("^\\W*(?:and )?(?:the )?(?:same (?:(?:(?:on|for) )?(?:the )?way )?(?:back|home)|on the way (?:back|home))(?: again| too)?\\W*$"))
w($,"eLT","dCL",()=>A.v("^\\W*(?:(?:oh|no|wait|actually)\\W+)+(?:don't|do not)(?: do (?:that|it))?\\W*$"))
w($,"eNG","dEq",()=>A.v("^\\W*(?:(?:and|like|about)\\W+)*(\\d{1,2}) ?(?:percent|%)\\W*$"))
w($,"eNj","d26",()=>A.v("^\\W*(?:(?:oh|and|but)\\W+)*(?:they|it|those|that)(?: were| was| is| are|\\x27s|\\x27re) (?:in|on|at) (?:the |a |my )?(?:sale|discount|offer|special)\\W*$"))
w($,"eMM","dDA",()=>A.v("^\\W*(?:(?:so|and|ok|okay)\\W+)*(?:that makes|that's|that is|makes|which makes) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:in total|altogether|together|total))?\\W*$"))
w($,"eL9","dC2",()=>A.v("^\\W*(?:everything|all) ((?:with|by|in|from) (?:my )?[a-z]+(?: (?:card|account))?)[, ]"))
w($,"eLg","dC9",()=>A.v("^\\W*and [a-z][a-z' ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eNt","dEd",()=>A.v("\\bthe other half\\W*$|\\bthe rest\\W*$"))
w($,"eMw","dDl",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:in total|altogether|all together|total|the total)(?: (?:was|is|that is))? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eLf","dC8",()=>A.v("^\\W*and (?:also )?(the (?:first|second|third|last|other)(?: one)?)\\W*$"))
w($,"eLQ","d1Z",()=>A.v("\\b(?:delete|remove|drop|scratch|cancel|get rid of)\\b"))
w($,"eOr","dFa",()=>A.v("^\\W*(?:(?:no|oh|please|wait|actually|sorry)\\W+)*(?:switch|swap|flip|reverse) (?:them|those|these|the two|both|it)(?: (?:around|round|over))?\\W*$"))
w($,"eLv","dCo",()=>A.v("^\\W*(?:(?:no|oh|please|actually|and|just)\\W+)*(?:call|name|label|rename) (?:it|that|this)(?: to)? (?!off\\b)([a-z][a-z' &-]*?)\\W*$"))
w($,"eLI","dCB",()=>A.v("^\\W*(?:(?:no|oh|and|actually|the)\\W+)*(?:date|day) (?:was|is|should be) (.+?)\\W*$"))
w($,"eLJ","dCC",()=>A.v("^\\W*(?:(?:no|oh|and|actually|wait)\\W+)*(?:(?:that|it) was )?(?:the day before|a day earlier|one day earlier)(?: that)?\\W*$"))
w($,"eNK","dEu",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus|with|add) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for )?(?:shipping|postage|delivery|deposit|tax|vat|service|booking fee)\\W*$"))
w($,"eNy","dEi",()=>A.v("^\\W*(?:(?:and|but|oh)\\W+)*(?:i|we) (?:got|bought|took|had|have) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: (?:pairs|of (?:them|those|these)|packs|bottles|tickets|pieces|boxes|bags))? (?:at that price|for that price each|each|at that price each)\\W*$"))
w($,"eNw","dEg",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:paid|it was|that was|was|spent) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eNn","dE7",()=>A.v("^\\W*(?:(?:no|wait|actually|it's|that's|just|only|not monthly|but)\\W+)*(?:one time|once|one[ -]off|a one[ -]off|one time only)\\W*$"))
w($,"eMe","dD5",()=>A.v("^\\W*(?:(?:and|but)\\W+)*(?:from|starting|as of) (?:next (?:month|year|week)|(?:january|february|march|april|may|june|july|august|september|october|november|december))(?: on)?[\\s,]+(?:(?:it|it's|will|be|is|goes|up|to)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eMg","dD6",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:gave|handed|paid)(?: (?:him|her|them))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:(?:that was|that's|said|told (?:him|her|them)|it was) )?(?:fine(?: like that)?|okay|keep the change|(?:to )?keep the rest|the rest (?:was|is) (?:a |the )?tip)\\W*$"))
w($,"eP3","dFM",()=>A.v("^\\W*(?:(?:at|in|from) )?([^\\d]+?),? (?:i |we )(?:gave|paid with|paid) (?:(?:him|her|them) )?(?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)|five|ten|twenty|fifty|hundred|fiver|tenner)(?: (?:bill|note|dollar bill|euro note|pound note))?[\\s,]+(?:and )?(?:i |we )?(?:got|received) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|in change|change)\\W*$"))
w($,"eN9","dDW",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:gave|paid with|paid) (?:(?:him|her|them) )?(?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)|five|ten|twenty|fifty|hundred|fiver|tenner)(?: (?:bill|note))?[\\s,]+(?:and )?(?:i |we )?(?:got|received) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|in change|change)\\W*$"))
w($,"eOk","dF3",()=>A.v("^\\W*(?:(?:and|we|i)\\W+)*(?:stayed|were there|slept there|booked)(?: there)?(?: for)? (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights|days|weeks)\\W*$"))
w($,"eL6","dC_",()=>A.v("\\b(?:per|a|each) (?:night|day|week)\\W*$"))
w($,"eNk","dE4",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (tip|deposit|shipping|delivery|service|tax) (?:on top|extra|came on top|was added)\\W*$"))
w($,"eLC","dCv",()=>A.v("^\\W*(?:please |can you )?(?:combine|merge|join|sum up|add(?= .*\\b(?:up|together)\\b)|add up|lump) (?:(all|the|those|these)(?: (two|three|four))|(?:them|those|these)(?: all)?|both|all of (?:them|those|these)|it all|everything)(?: together| up)?\\W*$"))
w($,"eLN","dCG",()=>A.v("\\b(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\b|\\bago\\b"))
w($,"eOf","dEZ",()=>A.v("^\\W*(?:(?:the|my|an?) )?([a-z][a-z' -]*?) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) sold\\W*$"))
w($,"eNr","dEb",()=>A.v("^\\W*(?:or|maybe|but|hm+)\\W*$"))
w($,"eL8","dC1",()=>A.v("^\\W*(?:(?:okay|so|now|these|this|the|all|my)\\W+)*(?:(?:expenses|spending|purchases|entries|stuff|things|everything|receipts|is|are)\\W+)*(?:for|from|of) ((?:last )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eMS","dDF",()=>A.v("^\\W*(?:please )?(?:create|make|add|set up|new|two new|(?:create|make|add) (?:two|three) new)\\W*$|\\b(?:and|categories)\\W*$|,\\s*$"))
w($,"eOn","dF6",()=>A.v("[a-z].*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eOJ","dFr",()=>A.v("^\\W*(?:back|each|apiece|percent|%|less than|a head|per (?:head|person)|normally|of (?:it|that)|[a-z]+\\W*$)"))
w($,"eNu","dEe",()=>A.v("^(\\W*(?:(?:oh|and|so)\\W+)*(?!(?:i|we|you) )(?:my )?[a-z]+ (?:paid|gave|sent)) back (?:the |my )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eMj","dD9",()=>A.v("^\\W*(?:i |we )?(?:returned|took back|sent back|brought back) (?:the |my |an? )?(?!(?:it|them|that|those)\\b)([a-z][a-z ]*?)[\\s,]+(?:and )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back\\W*$"))
w($,"eOi","dF1",()=>A.v("^\\W*(?:(?:i|we|please)\\W+)?(?:split (?:the|a|that) |half (?:of )?(?:the|that|a) )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ((?!.*\\bways\\b)[a-z][a-z ]*?)(?: (?:with|between) [a-z ]+| in half)?\\W*$"))
w($,"eLx","dCq",()=>A.v("\\bcash back(?=\\W+(?:of |was |for )?\\D?\\d)"))
w($,"eLW","dCO",()=>A.v("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:my )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|both)(?: other)? (?:friends|people|guys|others|buddies|roommates|flatmates|colleagues|coworkers|persons|of (?:them|us|my friends)) (?:are |is |will |each |all |have )*(?:giv(?:e|ing)|gave|paid|pay|paying|sent|send|sending|ow(?:e|ing))(?: me)?(?: back)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))((?: (?:back|each|apiece|a head|per person))*)\\W*$"))
w($,"eLY","dCQ",()=>A.v("^(.*?[a-z].*?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:my )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|both|some|the|two|three|four|five|six|seven|eight)(?: other)? )?(?:friends|people|guys|others|buddies|roommates|flatmates|colleagues|coworkers|persons|of (?:them|us|my friends)) (?:are |is |will |each |all |have )*(?:giv(?:e|ing)|gave|paid|pay|paying|sent|send|sending|ow(?:e|ing)) me(?: back)?\\W*$"))
w($,"eN_","dDN",()=>A.v("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?([a-z]+(?:, [a-z]+)*,? and [a-z]+) (?:each|both) (?:gave|give|paid|pay|sent|owe|are giving)(?: me)?(?: back)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eO7","dER",()=>A.v("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|i|we|then)\\W+)*(?:sent|returned|took|brought|gave) (?:back )?(?:((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:worth )?of (?:it|that))?(?: back)?|(?:one thing|something|one item|one of them|an item|part of it)(?: back)? (?:for|worth) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?)\\W*$"))
w($,"eMn","dDd",()=>A.v("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?!(?:i|we) )(?:my )?[a-z]+ (?:is |will )?(?:pays?|gives?|paid|gave|paying|giving) me (?:back )?half(?: back)?(?: of (?:it|that))?\\W*$"))
w($,"eLA","dCt",()=>A.v("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?!(?:i|we|everyone|everybody|person) )(?:my )?[a-z]+ (?:chips in|chipped in|threw in|is chipping in|contributed|contributes|puts in|put in|throws in) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eM1","dCU",()=>A.v("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:everyone|everybody|each of us|we each|each person|we all) (?:put in|paid|pays|chipped in|threw in|puts in) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: each)?\\W*$"))
w($,"eLB","dCu",()=>A.v("^\\W*(?:(?:and|no|please|actually|you can|just)\\W+)*(?:toss|chuck|ditch|throw|kick|scrap|lose|bin)(?: out| away)? (?:the )?([a-z][a-z ]*?)(?: out| away)?(?: please)?\\W*$"))
w($,"eO6","dEQ",()=>A.v("^\\W*(?:(?:okay|ok|no|let's|let me|please|wait|i want to|can we|sorry)\\W+)*(?:start|begin|do it)(?: (?:all|it all))?(?: (?:over|again))? (?:from (?:scratch|the (?:beginning|start|top))|over(?: again)?)\\W*$"))
w($,"eNX","dEG",()=>A.v("^(\\W*(?:(?:oh|and|but|no|nope|wait|sorry|so|actually|only|just|rather|make|made|it|it's|its|that|that's|was|is|were|i|meant|mean|think|paid|got|to|change|should|be|more|like|about)\\W+)*\\D?)(\\d{3,4})(?= (?:this|in the end|after all|now|instead|not)\\b|\\W*$)"))
w($,"eOF","dFn",()=>A.v("^\\W*(?:i )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ((?:my )?(?:mom|mum|dad|mother|father|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|aunt|auntie|uncle|sister|brother|godmother|godfather)),? and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ((?:my )?(?:mom|mum|dad|mother|father|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|aunt|auntie|uncle|sister|brother|godmother|godfather))\\W*$"))
w($,"eOI","dFq",()=>A.v("^\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ([a-z]+(?: (?!and )[a-z]+)?),? and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from (?!it\\b|that\\b|the\\b|my\\b)([a-z]+(?: [a-z]+)?)\\W*$"))
w($,"eN1","dDP",()=>A.v("^(.*[a-z]\\W+(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ((?:and )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) nights at (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eMK","d22",()=>A.v("\\b(?:hotel|motel|hostel|airbnb|apartment|cabin|resort|room|camping|campsite|inn|lodge|b&b)\\b"))
w($,"eNU","dEE",()=>A.v("^\\W*(?:an? )?returns? (?:from|at|to) ([a-z][a-z'\u2019& ]*?),? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eOA","dFi",()=>A.v("^\\W*(?:i |we )?(?:returned|(?:took|brought|sent) back) (?:a|an|the|my) [a-z]+(?: [a-z]+)? to ([a-z][a-z'\u2019& ]*?)[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eNY","dEH",()=>A.v("^\\W*(?:i |we )?rounded (?:the |my )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) ([a-z][a-z ]*?) up to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eLt","dCm",()=>A.v("^\\W*(?:i |we )?(?:returned|took back|sent back|brought back) (?:a|an|my) ([a-z]+(?: [a-z]+)?) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eMd","dD4",()=>A.v("^\\W*(?:(?:and|also|then|oh|so)\\W+)*((?:my )?(?:mom|mum|dad|mother|father|parents|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|grandparents)) gave me ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eMl","dDb",()=>A.v("\\b(tour guide|bellhop|bellboy|porter|valet|(?:taxi |cab |delivery )?driver|delivery guy|housekeeping|housekeeper|concierge)(?:.s)? tip\\b(?= \\D?\\d)"))
w($,"eNz","dEj",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|so)\\W+)*(?:(?:we were|there were|split between) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us)?[\\s,]+(?:(?:so|that's|makes)\\W+)*|my (?:half|third|quarter|share|part|bit)(?: (?:is|was|came to|comes to))? )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:each|apiece|per person))?\\W*$"))
w($,"eNp","dE9",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|so)\\W+)*i (?:only|just) (?:covered|paid|put in|chipped in|paid for) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:of it|of that))?\\W*$"))
w($,"eLV","dCN",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: for (?:the )?(?:two|both) of us)?[\\s,]+(?:(?:and|but|so)\\W+)*(?:we )?(?:went|going|go) (?:dutch|halves|fifty fifty|50 50|50/50)\\W*$"))
w($,"eOa","dEU",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:we )?(?:shared|split) (?:by|among|amongst) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us)?\\W*$"))
w($,"eNF","dEp",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|with|at|minus|i|got|a|an)\\W+)*(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) (?:off|discount|reduction)\\W*$"))
w($,"eNH","dEr",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|with|plus|a|an)\\W+)+(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) tip\\W*$"))
w($,"eLw","dCp",()=>A.v("^\\W*(?:i |we )?used (?:a |my |the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:gift card|voucher|coupon) (?:on|for) (?:a |the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:at|for|of) ([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eMr","dDh",()=>A.v("^\\W*(?:i |we )?(?:handed over|handed|paid|gave) (?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|at) (?:the )?([a-z][a-z'\u2019& -]*?)[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|change|in change)\\W*$"))
w($,"eNx","dEh",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:i )?paid with (?:a |an )?(tenner|fiver|twenty|fifty|hundred|(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:note|bill))?\\W*$"))
w($,"eO8","dES",()=>A.v("^\\W*(?:just |only )?my (?:share|part|portion|bit) (?:of|for) (?:the |our )?([a-z][a-z ]*?)[\\s,]+(?:(?:was|is|came to)\\W+)?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eMk","dDa",()=>A.v("^\\W*(?:(?:and|also|then|i|we)\\W+)*(?:gave|paid with|paid)(?: (?:them|a))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|i|but)\\W+)*got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|change|in change) (?:at|from|in) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eLy","dCr",()=>A.v("^\\W*(?:i |we )?gave (?:the |him |her |them )?(?:cashier|guy|lady|waiter|driver)?\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the )?([a-z][a-z'\u2019& -]*?)[\\s,]+(?:and )?got back ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eO3","dEN",()=>A.v("^\\W*(?:i |we )?saved (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) on (?:the |a |my )?([a-z][a-z ]*?)[\\s,]+(?:(?:and|so|i|only|just)\\W+)*paid ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eMp","dDf",()=>A.v("^\\W*(?:i |we )?(?:returned|sent back) (?:half|some|part|most) (?:of )?(?:the|my) order[\\s,]+(?:and )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back from ([a-z][a-z'\u2019& ]*?)\\W*$"))
w($,"eNA","dEk",()=>{var v,u,t,s,r,q,p,o,n="half",m=B.c([],x.w)
for(v=["^\\W*(?:(?:and|the|our|my|a|an|then|also|so|i|we|paid|bought)\\W+)*(?<n>[a-z][a-z'\u2019& -]*?)(?: (?:was|were|is|are|for|cost|costs|came to|originally|was originally))? (?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","^\\W*(?:(?:and|i|we|paid|spent|then|also|so)\\W+)*(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:for|on|at) )?(?:(?:the|a|an|my|our) )?(?<n>[a-z][a-z'\u2019& -]*?)"],u=v.length,t=0;t<u;++t)for(s=[D.ebb,D.et4,D.em_,D.edV,D.e9e,D.ebj,D.egU,D.eyi,D.elW,D.eoG,D.ezk,D.enY,D.ekX,D.edx,D.enE,D.el1,D.eia,D.e3l,D.ecN,D.epm],r=s.length,q=v[t]+"[\\s,]+(?:(?:and|but|so)\\W+)*",p=0;p<r;++p){o=s[p]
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
w($,"eOj","dF2",()=>A.v("^\\W*(?:(?:i|we)\\W+)?split (?:a|the|that|our) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"))
w($,"eM9","dD0",()=>A.v("^\\W*(?:i |we )?(?:shared|split) (?:a|an|the) ([a-z][a-z ]*?)(?: with [a-z]+)? (?:for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:so|and|that is|that's)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for me|each|for my part)\\W*$"))
w($,"eMq","dDg",()=>A.v("^\\W*(?:(?:my )?[a-z]+ and (?:i|me) |we |i )?(?:halved|split|shared) the ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the |a |an )?([a-z][a-z ]*?)\\W*$"))
w($,"eNv","dEf",()=>A.v("^\\W*(?:the |a |our )?([a-z][a-z ]*?) (?:(?:was|is|came to|cost) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:i|my part was|i only) (?:paid |covered |only paid )?(?:a |one )?(half|third|quarter|fifth)(?: of (?:it|that))?\\W*$"))
w($,"eNh","dE2",()=>A.v("^\\W*(?:(?:i )?got )?(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) off (?:a |an |the |my )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?)\\W*$"))
w($,"eNi","dE3",()=>A.v("^\\W*(?:(?:i )?got )?(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) off (?:a |an |the |my )?([a-z][a-z ]*?)[\\s,]+(?=.*(?:was|normally|originally|usually|before|full price))(?:(?:was|normally|originally|usually)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:normally|originally|usually|before|full price))?\\W*$"))
w($,"eNe","dE_",()=>A.v("^\\W*(?:i |we )?(?:paid|spent) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|on) (?:the )?([a-z][a-z ]*?)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:it|that|which) (?:was |is )?for (?:my )?[a-z]+(?:,? (?:who|they|he|she)(?:'ll| will)? .*pay.* back)\\W*$"))
w($,"eMv","dDk",()=>A.v("(?<=\\bfound .*) (?:in|inside) (?:my|the|an?) (?:old )?(?:jeans|pants|trousers|pocket|coat(?: pocket)?|jacket(?: pocket)?|bag|purse)\\b"))
w($,"eOH","dFp",()=>A.v("(\\b[a-z]+ (?:with|by|in|on) (?:paypal|card|cash|credit|debit)) ((?:and )?(?:the )?[a-z]+ (?:(?:with|by|in|on) )?(?:paypal|card|cash|credit|debit)\\W*$)"))
w($,"eOs","dFb",()=>A.v("\\b(?:take ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) out (?:of|from) |(?:take|took|taking) out ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:from|of) )(?=(?:my |the |our )?(?:savings?|cash|account|checking|paypal|pot|piggy)\\b)"))
w($,"eLp","dCi",()=>A.v("(?<!pair of )\\bboots (?:(?:for (?:my |the )(?:kids?|son|daughter|boys?|girls?) |was |for )?)(?:(?:was|were|for|reduced from) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for |on )?(?:the |my |new )*boots\\b"))
w($,"eMI","dDx",()=>A.v("(?<=\\d\\S*)[\\s,]+(?:that's|that is|which is|so) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:less|more|cheaper) than (?:usual|normal|normally|before|last (?:time|week|month|year))\\b"))
w($,"eM_","dCS",()=>A.v("^\\W*(?:i )?((?:babysat|dog sat|house sat|tutored|mowed|cleaned|helped|walked)\\b[a-z ]*?)[\\s,]+(?:and )?(?:got|earned|made|they gave me|they paid me) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: for (?:it|that))?\\W*$"))
w($,"eOD","dFl",()=>A.v("^(\\W*[a-z]+ (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)) ((?:and )?[a-z]+ (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*)$"))
w($,"eMR","dDE",()=>A.v("\\b(?:i |we )?(?:met|meeting|meet|saw|collected) (?:up with |with )?(?:my )?[a-z]+(?: and [a-z]+)? at \\d{1,2}(?::\\d\\d)?(?: ?[ap]\\.?m\\.?)?[\\s,]+(?:and )?(?=[a-z].*\\d)"))
w($,"eLk","dCd",()=>A.v("^\\W*(?:(?:and|also|then|oh)\\W+)*(won|found|earned|received|inherited) (?=\\D?\\d)"))
w($,"eLo","dCh",()=>A.v("\\bblack friday(?: (?:deal|sale|offer))?,?"))
w($,"eNf","dE0",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|those|which) (?:is|was|were|are) ([a-z]+)['\u2019]?s\\W*$"))
w($,"ePh","dFZ",()=>A.v("^\\W*(?:(?:and|so|hi|hello|excuse me|sorry)\\W+)*(?:(?:do|did|would|have|are) you|can i|could i|shall i|should i|do we|anything else)\\b(?!.*\\b(?:add|put|book|delete|remove|change|make|split|undo|move|create|note|write|jot|enter|log|record|track)\\b)[^\\d]*$"))
w($,"eQO","d2h",()=>A.v("^\\W*(?:(?:and|but|so|oh)\\W+)*(?:(?:then|after that|afterwards|after|later(?: on)?|next)\\W+(?:(?:i|we)(?:'d|'ve| have| had)?(?: also)? )|(?:i|we)(?: also| then) |(?:i|we) (?=.*\\b(?:too|as well)\\W*$))(?:(?:went|was|were|popped|stopped|headed|drove)(?: over| off| in| out)? (?:to|at|in|by|into)|bought|got|needed|had(?: to pay for)?|paid(?: for)?|ordered|picked up) (?:(?:the|a|an|some|my|our) )?([a-z][a-z'\u2019& -]*?)(?: too| as well)?\\W*$"))
w($,"ePS","dGw",()=>A.v("^\\W*(?:(?:and|oh|also|then)\\W+)*(?:something|(?:one|another)(?: more)?(?: one| thing)?)(?: else)? (?:from|on|for) (yesterday|today|(?:last |on )?[a-z]+day|the day before yesterday)\\W*$"))
w($,"eQ8","d2c",()=>A.v("^\\W*(?:(?:and|it|it's|that's|is|goes|out|comes|that|every time)\\W+)*((?:every|each|a|per) (?:month|week|year|quarter)|monthly|weekly|yearly|annually|quarterly)\\W*$"))
w($,"ePZ","d2b",()=>A.v("\\d(?!\\d*(?:st|nd|rd|th)\\b)"))
w($,"ePB","cSL",()=>A.v("^\\W*(?:no|nope|sorry|wait|i mean)\\W+(.+)$"))
w($,"eQU","dHp",()=>A.v("^\\W*(?:no|nope|sorry|wait|undo|keep)\\b"))
w($,"ePy","dGe",()=>A.v("^\\W*(?:(?:okay|ok|so|yeah|and)\\W+)*(?:that's|that was|that is) (?:it|all|everything)\\W*$"))
w($,"eQc","dGP",()=>A.v("^\\W*(?:(?:oh|ah|no|wait|actually|and|yes|sorry)\\W+)*(?:one|something) (?:more|else)(?: thing)?\\W*$"))
w($,"eQD","dHc",()=>A.v("^\\W*(?:and )?(the (?:last|first) (?:two|three|2|3)(?: ones)?|all of (?:them|those|these)|all three|all four|(?:all|everything)(?: of (?:them|it))? (?:except|but|apart from|besides)(?: for)? (?:(?:the|my) )?[a-z][^\\d]*?)\\W*$"))
w($,"eQW","dHr",()=>A.v("\\b(?:was|were|is|are|delete|remove|gone|in|with|by|cash|cancel|yesterday|today)\\b"))
w($,"ePI","d2a",()=>A.v("^\\W*(?:please )?(?:delete|remove|cancel|gone|away|out|get rid of|can go|should go|scrap|drop)(?: (?:them|those|it|that))?(?: please)?\\W*$"))
w($,"eP8","dFR",()=>A.v("^\\W*(?:was|were|are|is|in|with|from|by|on|cash|card|paypal|yesterday|today|half)\\b"))
w($,"eQo","dGZ",()=>A.v("^\\W*(?:(?:that was|that is|it was) )?(?:per|a|each) (?:person|head)\\W*$"))
w($,"ePP","dGt",()=>A.v("^\\W*(?:(?:and|there|we|it|was|were|are|for|the)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people| persons| friends)?\\W*$"))
w($,"ePz","dGf",()=>A.v("^\\W*for (?:the )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?\\W*$"))
w($,"eQ_","dGD",()=>A.v("^\\W*(?:(?:please|can you|i want to|let's|i)\\W+)*(move|moved|transfer|transferred|shift|shifted)(?: ([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:dollars?|bucks|quid|pounds?|euros?))?)?\\W*$"))
w($,"eQB","dHa",()=>A.v("^\\W*((?:(?:no|sorry|wait|actually|not|i mean)\\W+)*)(?:(from|to|into|onto) (?:(?:the|my|our) )?([a-z][a-z ]*?)|([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"ePU","dGy",()=>A.v("^\\W*(?:(?:and|but|oh|then|so|also|still|there was)\\W+)*(?:(?:(?:i|we)(?:'d|'ve)? )?(?:(?:still|also|even|just) )?(?:had|have|used|redeemed|got|with|there was|they gave (?:me|us)|gave (?:me|us)) (?:still )?(?:(?:a|an|my|some|the) )?(?:[a-z]+ )?(?:voucher|coupon|discount|cash ?back|points|refund)(?: (?:left|for (?:it|that)))?|(?:(?:i|we)(?:'d|'ve)? )?(?:used|redeemed|paid part with) (?:(?:a|an|my) )?gift card|(?:(?:i|we)(?: also)? )?(?:gave|took|brought|sent) (?:something|one thing|one|some of it) back|(?:(?:i|we)(?: also)? )?(?:returned|took back|gave back|sent back|brought back) (?:something|one thing|one|some of it)|(?:one |the |a |an |my )?[a-z][a-z' -]*? (?:is|are|was|were|went|goes|has to go|will go|have to go)(?: going| sent)? back|(?:(?:i'm|i am|we're|i'll|i|we) )?(?:returning|returned|return|sent back|sending back|took back|taking back) (?:one|the|a|an|my|some) [a-z][a-z' -]*?|(?:(?:i|we) )?(?:took|sent|brought|gave) (?:one|the|a|an|my) [a-z][a-z' -]*? back|(?!(?:i|we|they|it|that) )(?:my )?[a-z]+ (?:gave|gives|is giving|owes|sent|is paying|paid) (?:me|us)(?: back)?|(?:a |the )?(?:discount|deduction)|(?:minus|less) (?:the |a )?(?:deposit|voucher|coupon|discount))(?:\\W+(?:(?:for|of|was|it was|about|worth|minus)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?|\\W+(?:of|for|was))?\\W*$"))
w($,"eQe","d2d",()=>A.v("^\\W*(?:the )?((?:second to last|second last|last|first|second|third|top|bottom)(?: one)?|one before last)\\W*$"))
w($,"eQP","dHl",()=>A.v("^\\W*(?:(?:no|but|oh)\\W+)*(?:the )?(last|first|second|third) (?:amount|price|sum|number) (?:is|was) (?:too (?:high|low|much|little)|wrong|off|not right)\\W*$"))
w($,"ePl","dG2",()=>A.v("^\\W*(?:please )?(increase|raise|reduce|lower|decrease)(?: (?:the )?([a-z][a-z'\u2019& -]*?))? by ([$\xa3\u20ac]?\\d[\\d.,]*)( cents?| pence)?(?: ?(?:dollars?|pounds?|euros?))?\\W*$"))
w($,"ePN","dGr",()=>A.v("^\\W*half ([a-z][a-z ]*?),? (?:and )?half ([a-z][a-z ]*?)\\W*$"))
w($,"eQu","dH4",()=>A.v("^\\W*(?:(?:please|add|create|a|the|make|set up)\\W+)*(?:new )?(?:(?:recurring|fixed|regular|monthly) (?:payment|cost|expense|one|entry|booking)|standing order|direct debit)\\W*$"))
w($,"ePw","dGc",()=>A.v("\\d.* (?:each|per person|per head|a head|a person|each person|apiece)\\W*$"))
w($,"eQZ","dHu",()=>A.v("^\\W*(?:please )?(?:(?:delete|remove|clear) (?:everything|all|all of (?:it|them))|(?:everything|all) (?:gone|away))\\W*$"))
w($,"ePj","dG0",()=>A.v("^\\W*(?:(?:just|but|only|except|apart from|keep|not)\\W+)+(?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eQ1","dGF",()=>A.v("^\\W*(?!(?:and|then|also) )[a-z][a-z' ]*? [$\xa3\u20ac]?\\d[\\d.,]*\\W*$"))
w($,"ePp","dG6",()=>A.v("^\\W*(.+?) ((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eR0","dHw",()=>A.v("^\\W*(?:what|how much|where|when|let me|i think it|i don't)\\b[^\\d]*$"))
w($,"ePH","dGm",()=>A.v("\\b(?:presents?|gifts?|flowers|bouquet)\\b"))
w($,"ePx","dGd",()=>A.v("^(.*[a-z].*\\d.*?)[\\s,]+of (?:that|which|it) ([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$"))
w($,"ePW","dGA",()=>A.v("^\\W*(?:(?:or|hm+|but|oh|wait)\\W+)*(?:wasn['\u2019]?t (?:it|that)|was(?:n['\u2019]?t)? (?:it|that)(?: not)?|(?:maybe|perhaps) (?:it was|that was)?|it (?:might|could|may)(?: also| well| even)* (?:have been|be)|(?:might|could|may)(?: also| well| even)* (?:have been|be)|could it (?:be|have been)) ?(?:more like )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: too| as well| also)?\\W*$"))
w($,"eR4","dHA",()=>A.v("^\\W*(?:(?:yes|yeah|yep|yup|right|correct|exactly)\\W+)+(?:(?:it was|that was|it is)\\W+)?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eR3","dHz",()=>A.v("^\\W*(?:(?:yes|yeah|yep|yup|right|correct|exactly|it was|it did|that's it|that's right)\\W*)+$"))
w($,"eQ6","dGK",()=>A.v("^\\W*(?:(?:no|nope|nah|not|actually|it's fine|it is fine|that's fine|it wasn't|leave it|it was right|was right|it's right|that's right|as it was|all good|never ?mind)\\W*)+$"))
w($,"ePO","dGs",()=>A.v("^\\W*(?:(?:and|i|we|so)\\W+)*(?:(?:gave|handed)(?: (?:them|him|her|over))?|paid with)(?: (?:a|an))? (?:([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?|(five|ten|twenty|fifty|hundred|fiver|tenner))(?: (?:bill|note))?\\W*$"))
w($,"ePJ","dGn",()=>A.v("\\b(?:back|change)\\b|^\\W*[$\xa3\u20ac]?\\d[\\d.,]*\\W*$"))
w($,"eQN","d2g",()=>A.v("^\\W*(?:(?:oh|no|actually|ah|wait|nah|just|please)\\W+)*(?:(?:leave|keep|put) (?:it|that|them|everything)(?: all)?(?: back)? (?:together|as one|whole|in one)|don['\u2019]?t split (?:it|that)(?: up)?|no split)\\W*$"))
w($,"eQr","dH1",()=>A.v("^\\W*(?:(?:no|please|can you)\\W+)*(put|move|book|change) (?:that|it)( (?:in|into|under|to) .+)$"))
w($,"eQd","dGQ",()=>A.v("^\\W*(?:(?:and|oh|about|with|regarding|for|no|wait|i mean)\\W+)*(?:the |my )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"ePQ","dGu",()=>A.v("^\\W*(?:i|we) paid(?: (?:for )?(?:it|that|them|those))? (?=in|with|by|from|cash|yesterday|on)"))
w($,"eQz","dH8",()=>A.v("^\\W*(?:(?:i|we|i'm|i am|we're|we are|are|were|will|i'll|was|is|and)\\W+)*(?:splitting|split|sharing|share|shared)(?: (?:it|that|them|those|both|this))?(?: (?:with|between) [a-z ]+| in half| equally| half and half)\\W*$"))
w($,"ePC","dGh",()=>A.v("^\\W*(?:everything|all)(?: of (?:it|them))? (?:from|since|starting (?:with|from)) (?:the |my )?([a-z][a-z'\u2019& -]*?)(?: on| onwards?| down)\\W*$"))
w($,"eR_","dHv",()=>A.v("\\bthe one (?:with|for|that was|that cost) (?:the )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"))
w($,"eQf","dGR",()=>A.v("^\\W*(?:(?:and|but|oh)\\W+)*one of (?:them|those|these) ((?:was|were|is) .+?)\\W*$"))
w($,"ePd","dFW",()=>A.v("^\\W*and (?:(?:that|it) was )?((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"ePY","dGC",()=>A.v("^\\W*(?:please )?(?:make|merge|combine|join|turn|put) (?:those|these|the|them|all|both)(?: (two|three|of (?:them|those)))? (?:into |in |as )?(?:one|a single(?: one)?)(?: (?:entry|booking|purchase|thing))?\\W*$"))
w($,"ePF","dGk",()=>A.v("^\\W*(?:(?:i|we|and|so)\\W+)*(?:gave|paid with|handed over)(?: (?:them|him|her))?(?: a)? ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?:,| and| then)+(?: (?:i|we))?(?: (?:got|received))? ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:back|in change|change)(?: (?:at|from|in) (?:the )?([a-z].*?))?\\W*$"))
w($,"ePn","dG4",()=>A.v("^\\W*(?:(?:by|with|in)\\W+)?(?:card or cash|cash or card)\\W*$"))
w($,"eQg","dGS",()=>A.v("^\\W*(?:(?:by|with|in|the)\\W+)?card(?: please)?\\W*$"))
w($,"eP7","dFQ",()=>A.v("^\\W*(?:(?:that's|that is|so|which is|it's|or|that was)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:a|per|each) (?:night|day|week|month|person|head|ticket|piece)\\W*$"))
w($,"eQV","dHq",()=>A.v("^\\W*up to ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eQq","dH0",()=>A.v("(?<=[a-z0-9])[\\s,.!]+(?:please|thanks|thank you|cheers)(?:[\\s,.!]+(?:please|thanks|thank you))*[\\s,.!]*$"))
w($,"eQ9","dGM",()=>A.v("^\\W*(?:(?:okay|ok|alright|so|well)[\\s,.]+)+(?=[a-z]{3,}.*\\d)"))
w($,"eQ2","dGG",()=>A.v("^\\W*([a-z][a-z'\u2019& -]*?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eQH","dHg",()=>A.v("^\\W*(?:(?:yes|yeah|yep|okay|ok|just|then|no)\\W+)*(?:(?:i'll|i will|we'll|let me|let's|i'd) )?(?:take|go with|use|put down|let's say|let's take|make it) (?:the )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: then)?\\W*$"))
w($,"eQX","dHs",()=>A.v("^\\W*(?:(?:and|oh|but|also)\\W+)*(?:(?:some|part) of (?:it|that) (?:was|were)|(?:that|it|this) (?:also )?(?:included|includes|had|contained)|there (?:was|were) (?:also )?(?=.*\\b(?:in|on) (?:there|it|that)\\b)) ?(?:(?:some|a|an|the|also) )*([a-z][a-z'\u2019& -]*?)(?: (?:in|on) (?:there|it|that))?(?: too| as well| also)?\\W*$"))
w($,"eQL","d2f",()=>A.v("\\b(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?:(?: times| x) (?=.*\\d)| [a-z]+s at (?=\\D?\\d))"))
w($,"eQ5","dGJ",()=>A.v("^\\W*(?:(?:no|sorry|wait|actually|i mean)\\W+)+(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: times)?\\W*$"))
w($,"ePk","dG1",()=>A.v("^\\W*(?:(?:everything|all)(?: of (?:it|them))? (?:except|but|apart from)|except|apart from)(?: for)? (?:the |my )?([a-z][a-z'\u2019& -]*?),? (?:(?:those|these|they|the others|the rest|everything|all of (?:it|them))(?: is| are| was| were|'re|'s)|is|are|was|were|goes in|goes under|belongs? in) (?:all )?(?:(?:in|under) )?([a-z][a-z ]*?)\\W*$"))
w($,"ePm","dG3",()=>A.v("\\b(?:\\d+|one|two|five|ten|fifteen|twenty) (?:more )?(?:minutes?|mins?|hours?|seconds?|degrees)\\b(?=.*\\b(?:left|until|till|then|more|to go|away|late|early|outside|ago)\\b)|^(?!\\W*(?:that|it)(?:'s| is| was)?\\b)[^\\d]*\\bin (?:\\d+|a|two|three|a few) (?:days?|weeks?|months?)\\b|\\b(?:in|for|another) \\d+ (?:more )?(?:minutes?|mins?|hours?|seconds?)\\b|\\b(?:\\d+|one|two|five|ten|fifteen|twenty) more (?:minutes?|mins?|hours?|seconds?)\\b|\\b(?:in|after|turn|left|right|straight)\\b.*\\b\\d+ (?:meters?|metres?|feet|yards?|blocks?|miles?|kilometers?|km)\\b|^\\W*(?:(?:he|she|it|they|tim|lisa) (?:turns|is turning)|channel) \\d+\\b|\\b(?:is|starts|leaves|opens|closes|ends) at \\d{1,2}\\W*$|\\b(?:first|second|third|fourth|ground) floor\\b|\\b(?:code|pin|password|number) is \\d+\\W*$|\\b(?:won|lost|win|lose|leading|losing|winning|score|it's|drew|playing)\\b.*\\b\\d+ (?:to|nil|all|zero|:|-) ?\\d*\\b|\\b(?:call|dial) (?:\\d{3}|\\d{2} \\d)\\W*$|\\b(?:ring|phone) (?:911|999|112|101|111)\\W*$|\\b\\d+ (?:percent|%) (?:battery|left)\\b"))
w($,"eQA","dH9",()=>A.v("\\bthe (?:(bigger|larger|higher|more expensive|pricier)|(smaller|lower|cheaper|less expensive))(?: one| amount| entry)?\\b(?! than)"))
w($,"eQm","dGX",()=>A.v("^\\W*(?!(?:i|we|they|that) )(?:(?:and|oh|but)\\W+)*(?:my )?[a-z]+ (?:paid|pays|is paying|covered|covers) (?:for )?(?:all|everything|both|the whole thing|the lot)(?: of (?:it|that|them|those))?\\W*$"))
w($,"eQl","dGW",()=>A.v("^\\W*(?:(?:and|so|another)\\W+)*(?:\\d|1[0-2]|one|two|three|four|five|six) (?!dollars|bucks|pounds|euros|cents|quid)(?:more )?(?:[a-z]+ )?[a-z]+s,? please\\W*$"))
w($,"ePG","dGl",()=>A.v("^\\W*(?:(?:i|we) )?(?:gave|paid(?: with| # with))\\b(?=.*#).*\\d.*\\bback\\b(?!.*[a-z].* #)"))
w($,"eQE","dHd",()=>B.c([A.v("(?:(?<![\\d.,])\\d|\\b(?:one|two|three|four|five|six|seven|eight|nine|eleven|twelve|[a-z]+teen)) # hundred\\b"),A.v("\\d # (?:a|per) head\\W*$"),A.v("^\\W*(?:i |we )?got ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # off (?:the|my|a|our) "),A.v("^\\W*(?:i |we )?gave ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # for (?:the|my|an?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? [a-z]"),A.v("\\d # (?:divided |split )?between (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\W*$"),A.v("\\bgift card on ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # (?:at|for|in) "),A.v("\\bfound .* in # my "),A.v("\\d\\S* # (?:i )?(?:only kept|kept only) the "),A.v("^\\W*(?:i )?paid (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:payments|installments) # of "),A.v("\\bsplit .*\\d.* # (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"),A.v("\\b(?:shared|split) .*\\d.*\\d\\S* # for me\\W*$"),A.v("\\bfound (?:an? )?(?:\\D?\\d\\S*|tenner|fiver|twenty|fifty) # in (?:my|the|an?) "),A.v("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:movie|cinema|concert|theater|theatre) # tickets "),A.v("^\\W*(?:i )?won \\D?\\d\\S* # (?:on|in|at|from) "),A.v("^[^\\d]*[a-z] and [a-z]+ # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? (?:and )?[a-z]+ ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\bice # cream\\b|^\\W*paid # with \\d"),A.v("\\b\\d+ [a-z]+ and \\d+ # [a-z]+ for ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\bnew category # [a-z]+, [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.v("\\bnew category [a-z]+, # [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.v("\\b(?:first|second|third) class # ticket\\b"),A.v("([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:on|for|at) (?:an?|the|my) # [a-z][a-z ]*\\W*$"),A.v("\\b(?:to|from|into) (?:my |the )?savings # account\\b"),A.v("^\\W*(?:an? |the )?escape # room\\b|^\\W*(?:at )?five # guys\\b"),A.v("^\\W*(?:a |the )?new category # [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\bfrom \\D?\\d\\S* (?:down )?to # \\D?\\d\\S*\\W*$"),A.v("\\bless than # (?:usual|normal|before)\\W*$"),A.v("\\bblack # friday\\b"),A.v("\\band (?:one|another|another one) # (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\band # (?:one|another|another one) (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("^\\W*(?:at )?five guys,? # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("^\\W*[a-z][a-z ]* # \\d+(?:\\.\\d+)? (?:thousand|grand|k)\\W*$"),A.v("^\\W*(?:1/2|half an?|an?|\\d) (?:pounds?|kilos?|pints?|gallons?|dozen)(?: of)? [a-z][a-z ]* # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("^\\W*(?:an? |the )?table for (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\b(?:originally|normally|usually|was|were) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? # (?:i |but )?(?:paid|now) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\b(?:reduced|down|marked down) from ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # to ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("[a-z] ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? # (?:and )?i(?: only)? (?:pay|paid|owe) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? of (?:it|that)\\W*$"),A.v("^\\W*size \\d+ # [a-z]"),A.v("\\b(?:piano|guitar|swimming|driving|riding|tennis|music) # lessons?\\b"),A.v("\\bschool # trip\\b|\\b(?:split|cut) in # half\\b|\\bhalf # of (?:it|that)\\b"),A.v("\\b(?:returned|sent|brought|took) .*\\bgot # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? back\\W*$"),A.v("\\blast (?:night|week|weekend)'?s # [a-z]"),A.v("^\\W*\\d{1,3} # [1-9]\\d (?:at |from )?(?!of\\b|for\\b|and\\b|dollars?\\b|bucks\\b|percent\\b|euros?\\b|pounds?\\b|cents?\\b|each\\b|minutes\\b|more\\b)[a-z][a-z ]*\\W*$"),A.v("\\bthe night # before last\\b|\\bthe night before # last\\b"),A.v("\\bthe day # before yesterday\\b|\\bthe day before # yesterday\\b"),A.v("\\b(?:a|\\d+|two|three) (?:days?|weeks?|months?) # ago\\b"),A.v("\\b(?:dog|cat|pet|bird|fish|baby) # (?:food|litter|toys?|treats)\\b"),A.v("^\\W*[a-z][a-z ]* # deposit ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("^\\W*[a-z]+ # [a-z]+ deposit ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\bthe (?:other|second|first) time # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.v("\\bthe day after # tomorrow\\b"),A.v("\\b(?:hours|hrs) # at ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.v("\\bnew category for # (?:it|that|this|them)\\W*$"),A.v("(?:\\d|\\b(?:two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty)) # and a half(?: (?:dollars?|bucks|pounds?|euros?|quid))?\\W*$"),A.v("(?:\\d|\\b(?:two|three|four|five|six|seven|eight|nine|ten)) # (?:oh|o) (?:[1-9]|one|two|three|four|five|six|seven|eight|nine)\\W*$"),A.v("(?:,|\\band) (?:today|yesterday|(?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day) # (?!and\\b)[a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.v("\\b(?:all|both)(?: of (?:them|those))? # (?:monthly|weekly|yearly|every (?:month|week|year)|yesterday)\\b"),A.v("\\b(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) # of (?:us|them)\\b"),A.v("\\b(?:move|moved|transfer|transferred|withdrew) # (?:an? hundred\\b|(?:an? )?\\D?\\d)"),A.v("\\b(?:on )?the \\d{1,2}(?:st|nd|rd|th) # (?:of )?(?:each|every) month\\b"),A.v("^\\W*(?:(?:i|we)\\W+)?(?:sold|bought|got) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: [a-z]+){1,2} # (?:[a-z]+ )?for ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\b(?:move|moved|transfer|transferred|put|took|shifted) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # back (?:from|to|into)\\b"),A.v("^[^\\d]*[a-z] # (?:for )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:at|in) (?:the )?(?:airport|station|train station|office|beach|park|mall|hotel|city|town|downtown|stadium|zoo|school|work|market|gate|bar|pool)\\W*$"),A.v("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # and (?:an?|one|some|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ (?:for )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\d.*\\b(?:give|gives|gave|pay|pays|paid|paying|sent|sending|owe)\\b.* # (?:back )?(?:each|apiece)\\W*$"),A.v("\\d.*\\b(?:me|us) back # (?:a )?(?:half|third|quarter)\\b"),A.v("\\b(?:reduced|on sale|marked down|on offer) # (?:down )?from \\D?\\d"),A.v("[a-z] (?:there|out|one way) (?:# )?\\D?\\d[\\d.,]*(?: #)?,? (?:# )?(?:and )?(?:the way )?back(?: #)? \\D?\\d[\\d.,]*\\W*$"),A.v("\\b(?:lottery|lotto|payment|installment) # \\d{1,2} (?:out )?of \\d"),A.v("^\\W*for (?:the|my) [a-z]+ # [a-z]+ ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("^[^\\d]*[a-z] (?:twice|(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times) # (?:(?:for|at) )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: each)?\\W*$"),A.v("\\d.*\\b(?:in|over|into)(?: (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))? # (?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) )?(?:monthly )?(?:installments?|instalments?|payments|months)\\b"),A.v("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # [a-z ]+ (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\d # over \\d{1,2} months\\b|\\d # (?:litres?|liters?|gallons?|miles|km)\\W*$"),A.v("\\d.*\\bnext # (?:week|month|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\b|\\bday # after tomorrow\\b"),A.v("\\bpump \\d+ # (?:for|at) \\D?\\d"),A.v("\\d.* [a-z]+ # paid (?:for )?(?:both|all|that|it|the|everything)\\b(?!.*\\d)"),A.v("\\d.* [a-z]+ paid(?: for)?(?: the)? # (?:for|the|both|all|that|it|[a-z]+\\W*$)"),A.v("\\d.* (?:it|that) # (?:wasn'?t|was not) \\D?\\d"),A.v("\\d.* (?:it|that) (?:wasn'?t|was not) # \\D?\\d"),A.v("\\d.* (?:it|that) (?:wasn'?t|was not) \\D?\\d[\\d.,]* # (?:earlier |before )?it was \\D?\\d"),A.v("\\d.*\\b(?:mixed|mix|swap|switch) # (?:them|those|the|these)\\b"),A.v("\\boff # with (?:a |the |my )?(?:coupon|voucher|discount|code)\\b"),A.v("\\bfrom [a-z]+ # (?:is|are|has|have|came|just|finally)\\b.*\\b(?:here|in|arrived|there)\\b"),A.v("\\b(?:sent|gave|paid|owes|transferred) (?:me|us) # \\D?\\d(?!.*\\bback\\b)"),A.v("\\b(?:january|february|march|april|may|june|july|august|september|october|november|december) # (?:the )?\\d{1,2}(?:st|nd|rd|th)\\b"),A.v("^\\W*half (?:of )?(?:the )?# "),A.v("\\bcategory for # (?:it|that)\\W*$"),A.v("\\d (?:dollars?|euros?|pounds?|bucks)(?: and)? # \\d{1,2} ?(?:cents?|pence)\\b"),A.v("\\bspent \\d{1,3} # \\d\\d (?:at|in|on|for)\\b"),A.v("\\d.* and (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day) # [a-z].*\\d"),A.v("\\bon(?: the)? # (?:the )?(?:\\d{1,2}(?:st|nd|rd|th)|first|last)\\b")],B.a6("G<cR>")))
w($,"eQk","dGV",()=>A.v("^.*[a-z].*\\d\\S*?((?: (?:dollars?|euros?|pounds?|bucks))?[\\s,.]+[^\\d]*[a-z][^\\d]*)$"))
w($,"ePE","dGj",()=>A.v("^\\W*(?:(?:and|then|oh|also)\\W+)*(?:my )?[a-z]+ (?:gave|paid|sent) me (?:the )?\\D?\\d\\S* back\\W*$"))
w($,"eQK","dHj",()=>A.v("^\\W*(?:(?:and|then|oh|also)\\W+)*(?!(?:i|we|he|she|they|so|that|it|no|not|for|at|with|of|got|paid|gave|split|each|minus|plus)\\b)[a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"ePM","dGq",()=>A.v("\\b(?:split|halved|shared) (?:it )?(?:in half|in two|evenly|equally|with [a-z]+)\\W*$"))
w($,"eQF","dHe",()=>A.v("^\\W*\\d+ [a-z]+\\W*$"))
w($,"eQ7","dGL",()=>A.v("^\\W*(?:(?:no|that|it|is|was|that's|it's)\\W+)*not (?:in |under )?([a-z][a-z ]*?),? but (?:rather |in |under )?([a-z][a-z ]*?)\\W*$"))
w($,"eQY","dHt",()=>A.v("^\\W*(?:(?:no|oh|wait|actually|but|and|now)\\W+)*(?:(?:that|it|this|the price)(?:'s| has| is)? )(?:just |now |recently )?(?:went up|gone up|went down|gone down|more expensive now|cheaper now|changed|costs (?:more|less) now|more now|less now)\\W*$"))
w($,"ePv","dGb",()=>A.v("^\\W*(?:(?:oh|oops|sorry|no|wait|there's|that's|i|got|have|a|the)\\W+)*(?:typo|(?:digits|numbers) (?:mixed up|swapped|reversed|the wrong way round|are swapped|are mixed up)|(?:mixed up|swapped) the (?:digits|numbers)|wrong digits)\\W*$"))
w($,"ePi","dG_",()=>A.v("^\\W*(?:(?:i'm|i am|we're|we are|i'll|i|we)\\W+)?(?:paying|pay|paid|split|splitting|sharing|share)(?: for)? (?:that|it|this) together(?: with [a-z ]+)?\\W*$|^\\W*(?:my )?[a-z]+ and (?:i|me) (?:are |will |both )?(?:split|splitting|share|sharing|shared|pay|paying|paid)(?: for)? (?:that|it|this)(?: together| half and half)?\\W*$"))
w($,"ePD","dGi",()=>A.v("\\b(?:tomorrow|next (?:week|month|year|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\b"))
w($,"eQh","dGT",()=>A.v("^\\W*(?:(?:and|but|oh|no|that's|that is|it's|it is|that|it|was|will be|is|not|until|only|just|on|for|due|again|same|the|thing|as well|too|charged|paid|goes out|comes off|the day after|day after)\\W+)*(?:tomorrow|next (?:week(?: (?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)?|month|year|(?:mon|tues|wednes|thurs|fri|satur|sun)day))(?: (?:again|too|as well|morning|evening|afternoon|night))*\\W*$"))
w($,"eQM","dHk",()=>A.v("^\\W*(?:(?:i|we|you|and|oh)\\W+)*(?:pay|buy|get|call|pick up|remember|don't forget|need to|have to|must|should|gotta|got to|will|going to)\\b"))
w($,"ePK","dGo",()=>A.v("^\\W*(?:(?:i|we|i'm|we're|please|and|let's)\\W+)*(?:halve|half|split|splitting|sharing|share|shared|go halves on|only half (?:of|for)|half (?:of|for)|each(?: one)? of (?=.* half)|half (?:of )?(?=each))(?: of| for)? ?(both|all(?: (?:two|three|four|five))?|everything|each(?: one)?|them|those)(?: of (?:them|those|these|it))?(?: (?:with [a-z ]+|half|in half|in two|equally|half and half))?\\W*$"))
w($,"ePL","dGp",()=>A.v("^\\W*(?:the )?last (two|three) (?:(?:i|we) )?(?:(?:am|are|were) )?(?:split|splitting|share|shared|sharing|halved|half)(?: (?:with [a-z ]+|in half|in two))?\\W*$|^\\W*(?:(?:i|we) )?(?:split|share|shared|halve|halved)(?: the)? last (two|three)(?: (?:with [a-z ]+|in half|in two))?\\W*$"))
w($,"ePo","dG5",()=>A.v("^\\W*(?:(?:i|and|just|oh|no|wait)\\W+)*(?:(?:checked|looked at|looked up|double checked)(?: the| my)? ([a-z][a-z'\u2019& -]*?)(?: receipt| bill)?(?: again)?|([a-z][a-z'\u2019& -]*?) (?:checked|looked)(?: it)?(?: up)? again)\\W+(?:(?:it|that|was|is|says|it's|actually)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"ePR","dGv",()=>A.v("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?!(?:i|we|it|that|they|you) )((?:my )?[a-z]+) (?:(?:invited|treated) (?:me|us)(?: (?:to|for) (?:it|that))?|(?:got|picked up|took care of|took) (?:the (?:bill|tab|check)|that one))\\W*$"))
w($,"eQn","dGY",()=>A.v("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?!(?:i|we|it|that|you) )(?:my )?[a-z]+ (?:pays|paid|is paying|will pay|covers|covered)(?: for)? (?:(?:the|her|his|their) (?:own )?([a-z][a-z'\u2019& -]*?) (?:herself|himself|themselves|on (?:her|his|their) own)|(?:her|his|their) own ([a-z][a-z'\u2019& -]*?))\\W*$"))
w($,"eQb","dGO",()=>A.v("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?:the |my )?([a-z][a-z'\u2019& -]*?)(?: is| was|'s| goes| went) on (?:my )?(?!(?:me|us|it|that|the|a|my|our|sale|offer|card|cash|credit|debit|paypal|visa|amex|today|yesterday|tomorrow|holiday|vacation|top|hold|time|[a-z]+day|january|february|march|april|may|june|july|august|september|october|november|december)\\b)([a-z]+)\\W*$"))
w($,"ePX","dGB",()=>A.v("^\\W*(?:(?:oh|no|sorry|wait)\\W+)*(?:i meant|i mean|it was|that was) ([a-z][a-z'\u2019& -]*?),? (?:and )?not ([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"ePV","dGz",()=>A.v("^\\W*(?:(?:i|just|and|oh|so|have|i've)\\W+)*(?:looked (?:it )?up|checked(?: (?:it|that|the receipt))?|looked again|checked again)(?: again)?\\W+(?:(?:it|that|was|is|says|it's|actually)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eQ0","dGE",()=>A.v("^\\W*(?:(?:and|that|it|was|but)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times\\W*$"))
w($,"eQR","dHn",()=>A.v("(?<!\\b(?:went|there) )\\btwice (?=[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?(?: each)?\\W*$)"))
w($,"eQG","dHf",()=>A.v("^([^\\d]*[a-z]) ([$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?),? ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times)\\W*$"))
w($,"ePc","dFV",()=>A.v("(?<=\\d.*)\\b(both|all (?:of them|three|four)|everything) (?:split|shared|halved)(?: (?:in half|in two|with [a-z ]+|equally|half and half))?\\W*$"))
w($,"eQx","d2e",()=>A.v("[\\s,.]*(?:(?:and|but|i|we|so)\\W+)*(?:\\bsaved (?:me |us )?[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid|percent|%))?(?: (?:with|thanks to|using|from|because of|through) (?:(?:a|the|my|an) )?(?:[a-z]+ )?(?:vouchers?|coupons?|discount|offer|sale|deal|clubcard|loyalty card|points|code|app|card)| (?:on|in) (?:the|a) (?:sale|offer))|^\\W*you saved \\D?\\d[\\d.,]*.*|\\b(?:with|using|had) (?:(?:a|the|my) )?(?:[a-z]+ )?(?:vouchers?|coupons?|discount|offer|code|deal)[\\s,]+(?:(?:and|i|we|that|which)\\W+)*saved (?:me |us )?[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?)\\W*$"))
w($,"eQC","dHb",()=>A.v("^\\W*(?:(?:and|well|okay)\\W+)*(?:(?:so|that makes|makes|which makes|that's|so that's|so that makes|so it's)|(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:bottles|packs|boxes|tickets|pieces|of them)(?: for)?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: (?:for (?:both|two|three|four|us|both of us|all of us|the (?:two|three|four) of us)|together|altogether|in total|total|then|all in all))*\\W*$"))
w($,"ePf","dFX",()=>A.v("^\\W*(?:and|also)\\W+(?:also )?((?:with|by|in|from|on) [a-z ]+?|yesterday|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)(?: too| as well)?\\W*$"))
w($,"eQv","dH5",()=>A.v("^\\W*(both|all (?:three|four|of them|of those)|everything) (?:was|were|is|are|in|with|by|on|from)\\b"))
w($,"ePu","a2E",()=>B.b("\\d",!0,!1))
w($,"eQS","dHo",()=>A.v("^\\W*(?:and\\W+)?(\\d{1,3}) (\\d\\d)\\W*$"))
w($,"ePq","dG7",()=>A.v("^\\W*((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W+(?:(?:i|we) (?:was|were|went) (?:at|to) )?(.+)$"))
w($,"ePe","d29",()=>A.v("^\\W*(?:and|then|and then) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eQ4","dGI",()=>A.v("^\\W*(?:(?:please|i want to|let me|can you)\\W+)*(?:create|make|add|set up)(?: me)? (?:something new|a new one|one new)\\W*$"))
w($,"eQT","d2i",()=>A.v("^\\W*undo (?:the )?([a-z][a-z'\u2019& -]*?)(?: please)?\\W*$"))
w($,"ePb","dFU",()=>A.v("^\\W*(?:please )?(?:delete|remove) (?:everything|all|all of it|the ones?|all the ones) (?:from|on|of) ((?:last )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eQJ","dHi",()=>A.v("^\\W*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? of (?:it|that|this) (?:(?:is|was|are) (?:my )?([a-z]+['\u2019]?s)|(?!(?:i|we|is|was|for) )(?:my )?[a-z]+ (?:pays|paid|is paying|covers|will pay|owes me))\\W*$"))
w($,"eQI","dHh",()=>A.v("^\\W*(?:(?:oh|and|but|i|we|had|have|got|used|with|there was|a|my|the)\\W+)+(\\d{1,2}|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|fifteen|twenty|thirty|fifty) ?(?:percent|%) (?:off )?(?:coupon|voucher|discount)\\W*$"))
w($,"ePg","dFY",()=>A.v("^\\W*(?:(?:can|could|would) you|please)\\b[^\\d]*\\b(?:note|write|jot|enter|log|record|track)(?: (?:that|this|it|something))?(?: down)?(?: for me| please)*\\W*$"))
w($,"eQp","dH_",()=>A.v("^\\W*(?:and )?(?:(?:plus|and|with) (?:the |a )?(?:deposit|shipping|delivery|postage|tax|service charge|booking fee)|(?:the )?(?:shipping|delivery|postage)(?: (?:fee|costs?|charge))?(?: (?:was|is|cost))?)(?:\\W+(?:(?:of|was|it was)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?)?\\W*$"))
w($,"eQj","cSM",()=>A.v("^\\W*(?:(?:it|was|that|for|worth|minus|about|of|were)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: (?:back|off|less|of (?:it|that)))?\\W*$"))
w($,"ePt","dGa",()=>A.v("^\\W*(?:(?:and|then|also)\\W+)*(?:on )?(yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)(?: (?:as well|too|again|also))+\\W*$"))
w($,"eQw","dH6",()=>A.v("^\\W*(?:and )?(?:(?:exactly |just )?(?:the )?same(?: thing)?(?: again)?|again),? (?:(?:on|for) )?(yesterday|today|tomorrow|(?:last |next )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"ePa","dFT",()=>A.v("\\b(?:a|one|two|three|four|five|six|\\d+) (days?|weeks?) ago\\W*$"))
w($,"eP9","dFS",()=>A.v("^\\W*(?:no|sorry|wait|actually)\\W+(one|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\W*$"))
w($,"eQy","dH7",()=>A.v("^\\W*(?!(?:i|we|they) )(?:my )?[a-z]+ (?:already )?(?:gave|paid) me (?:that|it|the money)(?: back)?(?: already)?\\W*$"))
w($,"eQQ","dHm",()=>A.v("\\b(?:is paying|pays|paid|covers|is covering)(?: (?:for )?(?:it|that))?\\W*$"))
w($,"eQi","dGU",()=>A.v("^\\W*(?:(?:no|only|just|but|well)\\W+)*(?:a )?(half|third|quarter)(?: of (?:it|that))?\\W*$"))
w($,"eQ3","dGH",()=>A.v("^\\W*(?:(?:and|then|also)\\W+)*(?:(?:at|to|for) )?(?:the )?([a-z][a-z'\u2019& -]*?) (?:as well|too|also)\\W*$"))
w($,"ePA","dGg",()=>A.v("^\\W*(?:(?:and|also|then)\\W+)*(?:(?:one|another|another one|something|a present|a gift) )?for ((?:my )?[a-z]+?)(?: too| as well| also)?\\W*$"))
w($,"eR2","dHy",()=>A.v("^\\W*(?:(?:no|oh|wait|that's|that was|the)\\W+)*(?:wrong (?:date|day)|(?:date|day) (?:is|was) wrong)\\W*$"))
w($,"eR1","dHx",()=>A.v("^\\W*(?:please )?(?:(?:write|jot|put|note) (?:(?:it|that|this) )?down|(?:write|put) (?:in )?(?:the )?note|note|memo)\\W*$"))
w($,"ePr","dG8",()=>A.v("^\\W*(?:no|sorry|wait|actually)\\W+(?:on )?(?:the )?(\\d{1,2}(?:st|nd|rd|th))\\W*$"))
w($,"ePs","dG9",()=>A.v("\\bthe \\d{1,2}(?:st|nd|rd|th)\\W*$"))
w($,"eQt","dH3",()=>A.v("[\\s,]*\\b(?:(?:(?:i'm|i am|we're|i'll|i|we)\\W+)?(?:paid|paying|pay|to pay|payable|spread|split)\\W+(?:(?:it|that)\\W+)?)?(?:(?:in|over|on|into|across) )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) (?:monthly |equal )?(?:installments?|instalments?|payments|rates)\\b(?! of)|[\\s,]+(?:paid )?over (\\d{1,2}) months\\b"))
w($,"ePT","dGx",()=>A.v("^\\W*(?:(?:and|but|for|it|runs|still)\\W+)*(?:(?:another|the next)\\W+)?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) (?:more )?(months?|years?)(?: (?:to go|left|more))?\\W*$"))
w($,"eQa","dGN",()=>A.v("^\\W*(?:(?:and|always|starting|starts|due|from|it|is|goes out)\\W+)*(?:on )?the (\\d{1,2})(?:st|nd|rd|th)\\W*$"))
w($,"eQs","dH2",()=>A.v("^\\W*(?:(?:and|but|it|it's|i|i'm|i've|is|have|already|was|we|we're)\\W+)*(?:cancell?ed|cancell?ing|cancel)(?: (?:it|that))? (?:(?:for|in|from|by|at|as of|to|the|end of|until)\\W+)+([a-z]+(?: 20\\d\\d)?)\\W*$"))
w($,"eRA","axn",()=>A.v("\\b(?:together with|ways|cash ?back|on sale|make it|knocked off|sold|hers|pays his|paid his|pay his|going in|paid for (?:me|myself)|siblings|players|we (?:were|are)|equal shares|each|get (?:one|two) free|credit|insurance|trade[ -]in|treated|fifty fifty|50 50|went in on|(?:paid|pay|pays|gave|gives|give) me|(?:took|had|gave me|paid|was for|put in) .*\\d|split|splitting|shared?|sharing|half|halves|halved|third|quarter|dutch|divided?|between|among|each|of us|apiece|a head|per (?:person|head)|off|discount|coupon|voucher|gift card|rebate|percent|cheaper|normally|originally|usually|instead|down from|reduced|back|change|covered|covers?|chipped|chips|owes?|owed|mine|(?:my|our) (?:part|share|portion|bit|cut)|the rest|for me|i (?:only |just )?(?:paid|pay|put in))\\b|%"))
w($,"eRM","dI7",()=>A.v("\\b(?:split|shared?|divided|halves|together)\\b[^|]{0,25}$"))
w($,"eRE","dI0",()=>A.v("\\b(?:a|an|the|my|our|for|to|of|with|by|between|among|and|got|gave|gives|was|is|were|i|he|she|they|me|two|three|four|insurance|discount|marked|knocked|paid|pays|owes?|off|split)\\W*$"))
w($,"eRz","dHX",()=>A.v("^\\W*(?:(?:by|between|among|across|into|in|with|for|all) )*(?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: (?:ways|of us|other|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))))*\\W*$"))
w($,"eRC","dHZ",()=>A.v("^\\W*(?:(?:and|but|so|minus|with|less|plus|at|per|each) )*(?:\\D?\\d\\S*(?: (?:percent|%))?(?: (?:off|each|back|tip|discount))?|per person|each)\\W*$"))
w($,"eRF","dI1",()=>A.v("\\b(?:car|bike|ride|scooter)[ -]?shar(?:e|ing)\\b"))
w($,"eRG","dI2",()=>A.v("^\\W*(?:(?:oh|and|then|also|so|but|plus|now)\\b\\W*)+(?=[a-z])"))
w($,"eRL","dI6",()=>A.v("^(.*\\d.*?)(?:,| and| then| also| plus)+ ((?:an? |the )?[a-z][a-z ]* (?:for |was )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))\\W*$"))
w($,"eRK","dI5",()=>A.v("^\\W*((?:an? |the )?[a-z][a-z ]* (?:for |was )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?:,| and| then| also| plus)+ ([a-z].*\\d.*)$"))
w($,"eRH","dI3",()=>A.v("\\b(?:my|our) (share|part|portion|bit|cut|half|third|quarter) of (?:the |our )?((?!it\\b|that\\b)[a-z][a-z ]*?),?(?: (?:is|was|came to|comes to))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))"))
w($,"eRD","dI_",()=>A.v("^\\W*(?:i |we )?(?:paid )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:for|on) my (?:share|part|portion|bit) of (?:the |our )?([a-z][a-z ]*?)\\W*$"))
w($,"eRN","dI8",()=>A.v("\\b(?:yesterday|today|this morning|last night|(?:on |last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day|(?:every|a|per) (?:month|week|year)|monthly|weekly|yearly|(?:with|by|in|on) (?:my )?(?:paypal|(?:credit |debit )?card|cash|credit|debit))\\b"))
w($,"eRI","d2l",()=>A.v("\\b(?:and i paid the|no|not|don't|both(?! of us)|(?<!of )them|up|each of|instead of splitting)\\b"))
w($,"eRJ","dI4",()=>A.v("^\\W*(?:i |we )?paid \\D?\\d\\S* for .*(?:percent|%)|^\\W*(?:(?:i|got|with|at|a|had) )*\\d+ ?(?:percent|%) (?:off|discount)\\b(?! (?:on )?(?:the|a|an|my) \\D?\\d)"))
w($,"eRB","dHY",()=>A.v("\\b(?:i|we|it|that|was|were|is|are|cost|costs|came to|for|on|at|of|the|a|an|my|our|and|but|so|paid|pay|spent|bought|got|had|only|just|now|total|altogether|in total|in all|then|also|with|to|used|bought the round|round|together|me|everyone|all|which|this|from|out|there|normal|money|in)\\b"))
w($,"emc","pR",()=>B.b("^\\W*(?:(?:um|uh|so|and|that|it|was|were|for|that's|it's|about|like|cost|came to)\\W+)*[$\xa3\u20ac]?\\d[\\d.,\\s]*(?:dollars?|bucks|quid|pounds?|euros?|[$\xa3\u20ac])?(?:\\s*please)?\\W*$",!1,!1))
w($,"enb","awU",()=>B.b("^\\W*(?:(?:um|uh|er|erm|hm+|wait|hang on|hold on|let me (?:see|think|check)|one sec|a second|so|well|what was it|how much was it)\\W*)+$",!1,!1))
w($,"en3","diE",()=>B.b("^\\W*(?:(?:um|uh|so|that|it|was|were|for|that's|it's|about)\\W+)*\\d[\\d.,]*\\s*(?:dollars?|bucks|quid|pounds?|euros?)?[\\s,.]+(?:and|then|also|plus)\\s",!1,!1))
w($,"emA","dig",()=>B.b("^\\W*(\\d[\\d.,]*\\s*(?:dollars?|bucks|quid|pounds?|euros?)?)[\\s,]+(?:sorry|i mean|i meant|oops|actually|rather|my bad)\\W*$",!1,!1))
w($,"enc","diK",()=>B.b("^(.*\\d.*?)[\\s,.]+((?:it|that) (?:wasn't|isn't) \\D{0,3}\\d.*\\b(?:it|that) was \\D{0,3}\\d[\\d.]*)\\W*$",!1,!1))
w($,"emZ","diz",()=>B.b("^\\W*\\d{1,3}\\W*$",!0,!1))
w($,"emp","di6",()=>B.b("(?:^|\\s)\\d{1,3}$",!0,!1))
w($,"en2","diD",()=>B.b("[$\xa3\u20ac]?\\d+(?:[.,]\\d{1,2})?",!0,!1))
w($,"emn","d_p",()=>B.b("^and (?:on )?(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day)$",!1,!1))
w($,"emQ","dit",()=>B.b("^\\W*(?:no|nope|sorry|wait)\\W+(?:only |just )?(.+?) (?:was|were) (yesterday|(?:on |last )?[a-z]+day)\\W*$",!1,!1))
w($,"emU","diw",()=>B.b("^\\W*percent\\b",!1,!1))
w($,"emC","dii",()=>B.b("^\\W*(?:please )?(?:make (?:that|it) (?:two|2)|make (?:two|2) (?:out )?of (?:it|that|them))\\W*$",!1,!1))
w($,"emx","did",()=>B.b("^\\W*(?:(?:put|book|file) (?:it|that) )?(?:in|into|under|category|to category) (?:the )?([a-z]{3,}(?: [a-z]{3,})?)\\W*$",!1,!1))
w($,"emD","dij",()=>B.b("^\\W*(?:oh |but |that |it |which )*(?:(?:doesn't|does not|didn't) exist|isn't there|there (?:isn't|is no|is not)(?: one)?|not there|i don't have (?:that|it|one))(?: yet)?\\W*$",!1,!1))
w($,"emk","di4",()=>B.b("^\\W*(?:then |so |please |just |well )*(?:create|make|add|set up)(?: (?:it|one|that|a new one))?(?: then| please)?\\W*$",!1,!1))
w($,"emm","di5",()=>B.b("^(\\W*(?:on )?(?:today|yesterday|[a-z]+day)\\b.*\\d.*?)[\\s,]+(and (?:on )?(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$",!1,!1))
w($,"emP","dis",()=>B.b("^\\W*(?:please )?(?:delete|remove|cancel)\\W*$",!1,!1))
w($,"ems","di9",()=>B.b("^\\W*(?:and|no|then|also|undo|keep)\\b",!1,!1))
w($,"emE","d_r",()=>B.b("^\\W*(?:oh |no |ah )*(?:never ?mind|forget it|nothing)\\W*$",!1,!1))
w($,"en1","diC",()=>B.b("^\\W*(?:(?:and|oh|also|then|the rest)\\W*)+$",!1,!1))
w($,"emS","a2g",()=>B.b("^\\W*(?:and|then)\\s+(?:then\\s+)?(?:today|yesterday|(?:on\\s+)?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$",!1,!1))
w($,"en5","diF",()=>B.b("^(.*\\d\\S*?)((?:[\\s,.]+(?:and|then|also|plus|dollars?|bucks|pounds?|quid|euros?|cents?|pence|[$\xa3\u20ac]))*)[\\s,.]+(?:(?:at|for|the|a|an|some|my)\\s+)*([a-z][a-z&'\u2019 -]+?)\\W*$",!1,!1))
w($,"emN","diq",()=>B.b("^\\W*((?:and\\s+)?(?:on\\s+the\\s+\\d{1,2}(?:st|nd|rd|th)?\\s+)?(?:(?:of\\s+)?(?:every|each)\\s+month|monthly|a\\s+month|per\\s+month)(?:\\s+on\\s+the\\s+\\d{1,2}(?:st|nd|rd|th))?)[\\s,]+(.*\\d.*)$",!1,!1))
w($,"en6","diG",()=>B.b("^(?=.*\\b(?:yes|yeah|yep|sure|create|make|add|new|category)\\b)\\W*(?:(?:yes|yeah|yep|sure|ok|okay|good|right|and|then|please|go ahead and|can you|create|make|add|set up|me|for (?:it|that)|a|an|the|new|category|called|named)[\\s,]+)*([a-z]{3,}(?: (?!(?:please|new|category|then|for)\\b)[a-z]{3,})?)(?:[\\s,]+(?:please|as|a|new|category|then|for (?:it|that|those)))*\\W*$",!1,!1))
w($,"emW","dix",()=>B.b("\\b(?:no|nope|not|wait|actually|sorry|oops|meant|mean|instead|rather|wrong|that|that's|it|it's|its|those|them|this(?! (?:time|month|week|year|morning|afternoon|evening))|these|one|ones|both|all|everything|half(?! an? )|third|split|share|shared|each|back|refund|refunded|minus|less|off|discount|tip|tipped|coupon|voucher|deposit|gave|give|owes?|owed|delete|remove|cancel|change|make|same|another|more|total|altogether|first|second|last|other|should|include[sd]?|including|from (?:it|that|them|cash|paypal|savings|checking|my)|of (?:it|that|them|those|which|course)|top|add|covers?|covered|gift card|without|alone|there|down to)\\b",!1,!1))
w($,"emT","div",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)*(?!(?:with|for|on|in|at|by|every|monthly|weekly|yearly|daily|or|plus|minus|only|just|like|about)\\b)[a-z]",!1,!1))
w($,"eml","d_o",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)*(?:yesterday|today|(?:on |last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day|on (?:the )?\\d[\\d/]*(?:st|nd|rd|th)?)(?: (?:morning|evening|night|afternoon))?,? (?!(?:and|not|it|was|for|at|with|by|or|too|as|every|each|of|only)\\b)(?:(?:i|we|a|an|the|my) (?:had |bought |got |paid )?)?[a-z]{3}",!1,!1))
w($,"emt","dia",()=>B.b("\\bhalf (?=(?:the|my|our) [a-z]+[\\s,]+\\D?\\d|price\\b)",!1,!1))
w($,"emq","di7",()=>B.b("\\b(?:on )?the (?:first|second|third|last)(?: day)? of (?:every|each|the|january|february|march|april|may|june|july|august|september|october|november|december)\\b",!1,!1))
w($,"emd","cRW",()=>B.b("\\bwe split the (?:bill|check|tab)[\\s,]+(?:and )?my (?:half|part|share) (?:was|is|came to) (?=\\D?\\d)",!1,!1))
w($,"en8","diI",()=>B.b("(?<=[a-z]{3}\\W+\\D?\\d[\\d.]*) (?:with|including) (?:the |a )?tip\\W*$",!1,!1))
w($,"ema","dhZ",()=>B.b("^\\W*(?:(?:oh|and|well)\\W+)*(?:also|then)\\b.*[a-z]{3}\\D*\\d[\\d.]*\\W*$",!1,!1))
w($,"emw","dic",()=>B.b("(?<=[a-z]{3} (?:for )?\\D?\\d[\\d.]*) (?:instead of|down from|reduced from) \\D?\\d[\\d.]*\\W*$",!1,!1))
w($,"ena","diJ",()=>B.b("\\b(?:got|been|get|was) paid\\b|\\b(?:salary|wages?|paycheck|payday|pay ?day)\\b",!1,!1))
w($,"emz","dif",()=>B.b("\\blast (?=(?:mon|tues|wednes|thurs|fri|satur|sun)day)",!1,!1))
w($,"emy","die",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well|i think|i guess|i believe)\\W+)*(?:it|that) was (?=(?:(?:about|around|like|roughly|maybe) )*(?:\\D?\\d[\\d.]*|(?:(?:a|and|[a-z]+teen|[a-z]+ty|hundred|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve) ?){1,5}) (?:at|for) )",!1,!1))
w($,"en7","diH",()=>B.b("(?<=[a-z]{3}),? (?:that|it) (?:was|came to|cost) (?=\\D?\\d[\\d.]*\\W*$)",!1,!1))
w($,"em9","d_m",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)+",!1,!1))
w($,"emK","cRX",()=>B.b("\\b(?:one|two|three|four|five|six|seven|eight|nine|ten|[a-z]+teen|(?:twen|thir|for|fif|six|seven|eigh|nine)ty|hundred|fiver|tenner)\\b",!1,!1))
w($,"emJ","dio",()=>B.b("^\\W*(?:(?:a|an|another) )?"+$.cRX().a+"(?: \\w+)? (?:for|on|at) (?!.*\\b(?:the|an?|my|for|our)\\W*$)",!1,!1))
w($,"emI","din",()=>B.b($.cRX().a+"\\W*$",!1,!1))
w($,"en_","diA",()=>A.v("^\\W*(?:(?:and|i|we|then)\\W+)*(?:split|splitting|halved?|shared?)(?: (?:it|that|this))?\\W*$"))
w($,"emv","dib",()=>A.v("^\\W*(?:in half|in two|half and half|fifty[ -]fifty|50[ /-]50|evenly|equally|down the middle)\\W*$"))
w($,"en4","d_u",()=>A.v("^(\\W*(?:for|at|(?:that|it) was|was) )((?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty|hundred)(?:[ -](?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty|hundred))*)\\W*$"))
w($,"emF","dik",()=>A.v("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten) nights at \\D?\\d"))
w($,"eme","di0",()=>A.v("\\b(?:minus|less|off|plus|tip|percent|split|times|more|add|discount|divided?|cheaper|knock|take)\\b"))
w($,"emV","d_s",()=>A.v("^\\W*(?:(?:no|nope|sorry|wait|make it|actually|oh|oops|i mean|it was|by|rather)\\W+)+([$\xa3\u20ac]?\\d[\\d.,]*|two|three|four|five|six|seven|eight|nine|ten)( percent)?(?: ways)?\\W*$"))
w($,"en9","cRZ",()=>A.v("^\\W*(?:(?:oh|ah|wait|no)\\W+)*(?:never ?mind(?: that)?|actually no(?:t)?|no don't|not after all|actually don't|forget (?:it|that)|no,? (?:leave|scrap) (?:it|that)|scrap that|leave it)\\W*$"))
w($,"en0","diB",()=>A.v("^\\W*(?:(?:i|we|have|need|must|got|to|please|let me|can you)\\W+)*(?:split|divide|break) (?:that|it|this) (?:up|down)\\W*$"))
w($,"emX","diy",()=>A.v("^\\W*(?:and |but )?(?:the )?rest (?:was|is|were|went on|goes to|for)(?: for)? (?:the |some |my )?([a-z][a-z' &-]*?)\\W*$"))
w($,"emO","dir",()=>A.v("^\\W*(?:that's|that is|that was|it's|they're) (?:all )?(?:one|a single)(?: thing| entry| purchase| booking| receipt)?\\W*$"))
w($,"emr","di8",()=>A.v("^\\W*(?:(?:no|sorry|wait|actually|only|just)\\W+)+(?:(?:a|one) )?(third|quarter|half)\\W*$"))
w($,"emb","di_",()=>A.v("^\\W*([$\xa3\u20ac]?\\d[\\d.,]*) ([a-z][a-z' ]*?)[\\s,]+(?:and )?(?:the )?rest (?:was |is |for )?([a-z][a-z' ]*?)\\W*$"))
w($,"emG","dil",()=>A.v("^\\W*(?:not|no|without)(?: the)? ([a-z][a-z' ]*?)(?: after all)?\\W*$"))
w($,"emM","dip",()=>A.v("\\b(?:of (?:that|which|it)|from that)\\W+[$\xa3\u20ac]?\\d.*\\band\\W+[$\xa3\u20ac]?\\d"))
w($,"emL","cRY",()=>A.v("\\b(?:of (?:that|which|it)|from (?:that|it))\\b"))
w($,"emu","d_q",()=>A.v("\\b(?:altogether|in total|total|all in all|in all|the whole (?:thing|lot|shop))\\b"))
w($,"emH","dim",()=>B.b("^\\W*(?:(?:and|i|we|so)\\s+)*(?:paid|pay|gave (?:them|him|her))\\s+(?:with\\s+)?(?:a|an)\\s+(?:five|ten|twenty|fifty|hundred|fiver|tenner|5|10|20|50|100)(?:\\s+(?:dollar|pound|euro)?\\s*(?:bill|note))?\\W*$",!1,!1))
w($,"emf","di1",()=>B.b("^\\W*(?:(?:and|i|we|so|then)\\s+)*(?:got\\s+)?[$\xa3\u20ac]?\\d[\\d.,]*\\s*(?:dollars?|bucks|pounds?|quid|euros?)?\\s*(?:back|change|in change)(?:\\s+in change)?\\W*$",!1,!1))
w($,"emR","diu",()=>B.b("^\\W*(?:(?:wait|hm+|oh|um)\\W+)*(?:was|is)\\s+(?:that|it|this)\\s+(?:at\\s+)?([a-z][a-z&'-]+)\\s+or\\s+(?:at\\s+)?([a-z][a-z&'-]+)\\W*$",!1,!1))
w($,"emi","d_n",()=>B.b("^\\W*(?:(?:at|by|around|about|until|before|after|it's|like)\\s+)?(?:at \\d{1,2}(?::\\d\\d)?(?: ?(?:am|pm|o'clock))? with [a-z]+|\\d{1,2}(?:[: ]\\d\\d)? ?(?:am|pm|a\\.m\\.|p\\.m\\.|o'?clock))\\W*$",!1,!1))
w($,"emh","di2",()=>B.b("\\b(?:called(?= me| again|\\W*$)|calling|texted|rang|at the door|what time|what's the time|hungry|hello|love you|be right back|coming home|on my way|how are you|see you|good morning|good night|ready yet)\\b",!1,!1))
w($,"emo","l7",()=>B.b("\\d",!0,!1))
w($,"emg","awT",()=>B.b("\\b(?:that|that's|it|it's|was|were|is|not|make|change|put|both|all|everything|them|those|forget|cancel|split|half|double|twice|again|same|instead|wrong|first|second|third|last|other|round|undo|only|just)\\b",!1,!1))
w($,"emj","di3",()=>B.b("(?:^|\\s)(\\d{1,2})\\s+[a-z]+\\W*$",!1,!1))
w($,"emB","dih",()=>B.b("^\\W*(?:(?:and|but)\\s+)?(?:for|at|from|with|by|of|on|in|to|per|each|every|a\\s+(?:month|week|year|piece)|dollars?|bucks|quid|pounds?|euros?|cents?|pence|back|percent|off)\\b",!1,!1))
w($,"emY","d_t",()=>B.b("^(?:split|share|shared|halve|half|each)\\b",!1,!1))
w($,"eZq","a2I",()=>B.b("^(?:dollars?|bucks?|quid|pounds?|euros?|usd|gbp|eur|dollarydoos)$",!0,!1))
w($,"eU4","cSR",()=>B.b("^(?:cents?|pence|penny|pennies|p|ct)$",!0,!1))
w($,"f0Y","dQS",()=>B.b("([$\xa3\u20ac])?\\s?(\\d{1,3}(?:,\\d{3})+(?:\\.\\d{1,2})?|\\d+(?:[.,:]\\d{1,2})?(?![\\d]))\\s?([$\xa3\u20ac])?(k\\b|p\\b|c\\b|\xa2|%|st\\b|nd\\b|rd\\b|th\\b)?|[a-z\xe0-\xf6\xf8-\xff][\\w\xe0-\xf6\xf8-\xff'&+-]*(?:\\.(?:com|ca|on|made)\\b)?|&|[.,;:!?]|\\+",!1,!1))
w($,"f6J","F_",()=>new A.cA4().$0())
w($,"f6G","dVL",()=>{var v=$.F_().gci()
return v.cb(v,0,new A.czX(),x.S)})
w($,"f6H","dVM",()=>{var v,u,t=B.D(B.a6("cR"),x.N)
for(v=D.dH9.gdn(),v=v.gI(v);v.k();){u=v.gu()
t.m(0,B.b("(?<![\\w'])(?:"+u.a+")(?![\\w])",!1,!1),u.b)}return t})
w($,"f6D","dVJ",()=>H.cYO("restaurant cafe caf\xe9 diner bistro canteen cafeteria pub bar italian chinese indian thai mexican greek pizzeria steakhouse takeaway takeout buffet starbucks\n"))
w($,"f6E","j_",()=>H.cYO("i i'm im i've ive i'd id i'll me my mine myself we we've we're us our you your he she his her him they them their it it's its this that these those there here\na an the some any another one ones\nam is are was were be been being isn't wasn't weren't do does did didn't done doing have has had having haven't hadn't can could will would should shall may might must\nspent spend spending paid pay paying payed cost costs costing bought buy buying purchase purchased purchasing got get getting gotten grabbed grab picked pick went go going gone took take taking came come had made make making ordered order used use using left dropped drop blew blown splurged treated treat set back shelled forked coughed ran run needed need wanted want put log logged add added record note enter track booked charge charged charges\nfor at in on to from of by with without into onto over under out up off down through about around near between per as via until till since after before during along next\nand or but so then than also plus too again still just only really very quite pretty actually basically literally like well now later earlier first second last finally afterwards afterward\num uh er erm ah oh hmm hm okay ok yeah yes yep yup no nope hey hi hello please thanks thank hey alright right cool great\ntoday yesterday tonight tomorrow morning afternoon evening night noon midnight week weekend month year day days weeks months years ago monday tuesday wednesday thursday friday saturday sunday\njanuary february march april may june july august september october november december\ndollar dollars buck bucks cent cents pound pounds quid pence euro euros penny pennies usd gbp eur worth total totaling altogether approximately approx roughly almost nearly exactly bit\nnew old good nice big small little cheap expensive delicious quick\nwho what when where why how which because if not don't all both each every total sum amount price bill receipt expense expenses transaction entry purchase something thing somewhere anything everything else more less\nplace shop store\nthink guess believe maybe probably say said forgot remember know let's lets\nonce twice time times\nwife husband girlfriend boyfriend\nnothing bad damn shit sorry wait actually mean meant\npeople person persons\ncard debit credit\n"))
w($,"f6F","dVK",()=>B.b("(?<![\\w'])(?:salary|paycheck|pay check|wages?|payday|refund(?:ed|s)?|reimburse(?:d|ment)?|cash ?back|rebate|(?<!(?:card|loan|mortgage|overdraft|debt|credit|financing) )interest(?! (?:on|for|of) (?:my |the |our )?(?:loan|mortgage|credit|debt|car)|[a-z -]*(?:charge|payment|fee))|bonus|dividends?|earned|made (?=\\d)|received(?! an? (?:package|parcel|bill|invoice|fine|letter|ticket|order|delivery))|receive|income|incoming|earnings|won(?!'t)|winnings|compensation|settlement|severance|back pay|sold|inherited|inheritance|found (?=\\d|money|some)|got paid|was paid|been paid|i got paid|got my pay|(?:pays?|paid|gave|gives?|sent|venmoed|zelled|paypaled|lent|loaned|transferred|wired|owed) (?:me|us)|from [a-z]+ (?:is here|are here|(?:has |have )?arrived|came in|came through|has come in)|[a-z]+'s \\S*\\d\\S* (?:(?:has )?arrived|came in|came through|is here)|gave (?:everyone|everybody|each of us|all of us|us all)|(?:i'm|i am|i'll be) getting back|i(?:'ll| will)? get back from|(?:got|get) \\S+(?: \\S+)? back(?! home| from (?:the )?(?:store|shop|gym|work))|(?:gave|give|giving|given) (?:me )?(?:\\S+ )?back|returned (?!from|home|to)|stipend|scholarship|child benefit|social security|unemployment|tax return|money back|deposit back|credited|plus side)(?![\\w])",!0,!1))
w($,"f6I","dVN",()=>B.b("(?<![\\w'])(?:i|we) (?:gave|give|sent|lent|loaned|paid back|venmoed|zelled|donated|tipped)(?! (?:me|us)\\b)|(?<![\\w'])(?:accountant|filing) .*tax return|tax return (?:help|prep|preparation|software|fee)|(?:for|paid) (?:my|the) tax return",!0,!1))
w($,"f6L","d3G",()=>{var v,u="kr",t=x.N
t=B.iy($.d3i(),t,t)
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
t.C(0,E.dz("USD",B.c(["american"],v),F.e7,C.bj))
t.C(0,E.dz("AUD",B.c(["australian","aussie"],v),F.e7,C.bj))
t.C(0,E.dz("CAD",B.c(["canadian"],v),F.e7,C.bj))
t.C(0,E.dz("HKD",B.c(["hong kong"],v),F.e7,C.bj))
t.C(0,E.dz("NZD",B.c(["new zealand","kiwi"],v),F.e7,C.bj))
t.C(0,E.dz("SGD",B.c(["singapore"],v),F.e7,C.bj))
t.C(0,E.dz("CZK",B.c(["czech"],v),B.c(["crowns","koruna"],v),C.bj))
t.C(0,E.dz("DKK",B.c(["danish"],v),B.c(["crowns","kroner","krone"],v),C.bj))
t.C(0,E.dz("NOK",B.c(["norwegian"],v),B.c(["crowns","kroner","krone"],v),C.bj))
t.C(0,E.dz("SEK",B.c(["swedish"],v),B.c(["crowns","kronor","krona"],v),C.bj))
t.C(0,E.dz("ISK",B.c(["icelandic"],v),B.c(["crowns","krona","kr\xf3na","kr\xf3nur"],v),C.bj))
t.C(0,E.dz("PLN",B.c(["polish"],v),B.c(["zloty","zlotys","z\u0142oty"],v),C.bj))
t.C(0,E.dz("BRL",B.c(["brazilian"],v),B.c(["real","reais","reals"],v),C.bj))
t.C(0,E.dz("CNY",B.c(["chinese"],v),B.c(["yuan"],v),C.bj))
t.C(0,E.dz("HUF",B.c(["hungarian"],v),B.c(["forint","forints"],v),C.bj))
t.C(0,E.dz("IDR",B.c(["indonesian"],v),B.c(["rupiah","rupiahs"],v),C.bj))
t.C(0,E.dz("ILS",B.c(["israeli"],v),B.c(["shekel","shekels"],v),C.bj))
t.C(0,E.dz("INR",B.c(["indian"],v),B.c(["rupee","rupees"],v),C.bj))
t.C(0,E.dz("JPY",B.c(["japanese"],v),B.c(["yen"],v),C.bj))
t.C(0,E.dz("KRW",B.c(["korean","south korean"],v),B.c(["won"],v),C.bj))
t.C(0,E.dz("MXN",B.c(["mexican"],v),B.c(["peso","pesos"],v),C.bj))
t.C(0,E.dz("PHP",B.c(["philippine","filipino"],v),B.c(["peso","pesos"],v),C.bj))
t.C(0,E.dz("MYR",B.c(["malaysian"],v),B.c(["ringgit","ringgits"],v),C.bj))
t.C(0,E.dz("RON",B.c(["romanian"],v),B.c(["lei","leu"],v),C.bj))
t.C(0,E.dz("THB",B.c(["thai"],v),B.c(["baht"],v),C.bj))
t.C(0,E.dz("TRY",B.c(["turkish"],v),B.c(["lira","liras"],v),C.bj))
t.C(0,E.dz("ZAR",B.c(["south african"],v),B.c(["rand"],v),C.bj))
t.m(0,"euro","EUR")
t.m(0,"euros","EUR")
t.m(0,"\u20ac","EUR")
return t})})()};
(a=>{a["gAP4aiCnwbyabbMYFk64lF9iZGg="]=a.current})($__dart_deferred_initializers__);
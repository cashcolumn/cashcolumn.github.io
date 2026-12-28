((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
zC(d){var w,v,u,t=B.b("^\\d+",!0,!1).q(d),s=d.split(" ")
if(s.length===2){w=B.ar(s[0],null)
v=D.W2.h(0,s[1])
return w+(v==null?0:v)}if(t==null)u=D.W2.h(0,d)
else{w=t.b[0]
w.toString
u=B.ar(w,null)}return u!=null&&u>=1&&u<=31?u:null},
qV(d,e,f){var w=B.ac(B.an(d,e+1,0,0,0,0,0))
return B.an(d,e,f>w?w:f,0,0,0,0)},
cTy(d,e){var w=B.an(B.L(d),B.W(d),B.ac(d),0,0,0,0),v=A.qV(B.L(d),B.W(d),e)
return v.eb(w)?A.qV(B.L(d),B.W(d)+1,e):v},
e8Q(d,e){var w,v,u,t=B.b("(?<![^ ])(?:"+("(?:until|till|til|through|ends?(?: in| on)?|ending(?: in)?|stops(?: in)?|expires(?: in)?|runs out(?: in)?) (?:the end of )?(?:("+$.awz()+")(?: (20\\d\\d))?|(20\\d\\d))")+")(?![^ ])",!0,!1).q(d)
if(t==null)return null
w=t.b
v=w[3]
if(v!=null){w=v
w.toString
return B.an(B.ar(w,null),12,31,0,0,0,0)}v=D.h7.h(0,w[1])
v.toString
w=w[2]
u=B.aX(w==null?"":w,null)
if(u==null)u=v<B.W(e)?B.L(e)+1:B.L(e)
return B.an(u,v+1,0,0,0,0,0)},
a1e(d,e,f){var w,v,u,t,s=B.an(B.L(e),B.W(e),B.ac(e),0,0,0,0)
A.e5H(d,s)
w=new A.cuy(s)
v=new A.cuZ()
d.bS(B.b("(?<![^ ])(?:(?:on )?(?:the )?day before yesterday|(?:the )?night before last|(?:the )?other day yesterday)(?![^ ])",!0,!1),new A.cuz(v))
d.bS(B.b("(?<![^ ])(?:(?:from |since )?yesterday(?:'s)?(?: (?:morning|afternoon|evening|night))?|last night(?:'s)?)(?![^ ])",!0,!1),new A.cuA(v))
d.bS(B.b("(?<![^ ])(?:(?:from )?today(?:'s)?|tonight(?:'s)?|this (?:morning|afternoon|evening)(?:'s)?|just now|right now|earlier today)(?![^ ])",!0,!1),new A.cuB(v))
d.bS(B.b("(?<![^ ])(?:(a couple of|a few|a|an|one|\\d{1,3}) (days?|weeks?|months?) ago)(?![^ ])",!0,!1),new A.cuM(v,w,s))
d.bS(B.b("(?<![^ ])(?:(\\d) ((?:mon|tues|wednes|thurs|fri|satur|sun)day)s ago)(?![^ ])",!0,!1),new A.cuP(s,v))
d.bS(B.b("(?<![^ ])(?:(?:(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?last month|last month (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))))(?![^ ])",!0,!1),new A.cuQ(v,w,s))
d.bS(B.b("(?<![^ ])(?:(?:on )?(?:last week (?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)|((?:mon|tues|wednes|thurs|fri|satur|sun)day) last week))(?![^ ])",!0,!1),new A.cuR(v,s))
d.bS(B.b("(?<![^ ])(?:(?:some ?time )?last week)(?![^ ])",!0,!1),new A.cuS(v))
d.bS(B.b("(?<![^ ])(?:(?:the )?day after tomorrow)(?![^ ])",!0,!1),new A.cuT(v))
d.bS(B.b("(?<![^ ])(?:tomorrow(?: (?:morning|afternoon|evening|night))?)(?![^ ])",!0,!1),new A.cuU(v))
d.bS(B.b("(?<![^ ])(?:(?:on )?(?:next week (?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)|((?:mon|tues|wednes|thurs|fri|satur|sun)day) next week))(?![^ ])",!0,!1),new A.cuV(v,s))
d.bS(B.b("(?<![^ ])(?:(?:on )?next ((?:mon|tues|wednes|thurs|fri|satur|sun)day))(?![^ ])",!0,!1),new A.cuC(s,v))
d.bS(B.b("(?<![^ ])(?:(?:on )?next week)(?![^ ])",!0,!1),new A.cuD(v))
d.bS(B.b("(?<![^ ])(?:(?:on )?next month)(?![^ ])",!0,!1),new A.cuE(v))
if(!C.c.B(d.a,new A.cuF())){u=new A.cuY(d)
d.bS(B.b("(?<![^ ])(?:(?:(?:from|in|sometime) )?last month)(?![^ ])",!0,!1),new A.cuG(u,v,w,s))
d.bS(B.b("(?<![^ ])(?:"+("(?:(?:in|at|from) )?(?:(?:the )?(early|beginning of|start of|mid|middle of|late|end of) |in )("+$.awz()+")(?! \\d| (?:(?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))")+")(?![^ ])",!0,!1),new A.cuH(s,w,u,v))}d.bS(B.b("(?<![^ ])(?:in (a|\\d{1,2}) (days?|weeks?)(?! (?:trip|pass)))(?![^ ])",!0,!1),new A.cuI(v))
d.bS(B.b("(?<![^ ])(?:(?:on |from |back on )?(?:last |this |this past |past )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)(?:'s)?(?: (?:morning|afternoon|evening|night|lunchtime))?(?! (?:paper|roast|market|league|special)))(?![^ ])",!0,!1),new A.cuJ(s,v))
u=new A.cuW(w,s,v)
t=$.awz()
d.bS(B.b("(?<![^ ])(?:"+("(?:on |from )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+t+")(?: (20\\d\\d))?")+")(?![^ ])",!0,!1),new A.cuK(u))
d.bS(B.b("(?<![^ ])(?:"+("(?:on |from )?("+t+") (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2})(?: (20\\d\\d))?")+")(?![^ ])",!0,!1),new A.cuL(u))
d.bS(B.b("(?<![^ ])(?:"+("on (?:the )?(\\d{1,2}) (?:of )?("+t+")")+")(?![^ ])",!0,!1),new A.cuN(u))
d.bS(B.b("(?<![^ ])(?:(?:on|from) (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry|thing)))(?![^ ])",!0,!1),new A.cuO(s,v,w))},
e5H(d,e){var w,v=new A.cpB(e),u=new A.cpL(e),t=new A.cpR(e)
d.bS(B.b("(?<![^ ])(?:(?:not|no|isn't|is not|don't make it|no longer|never) (?:a |an )?(?:recurring|repeating|monthly|weekly|regular|fixed|standing order|subscription|recurring one)(?: (?:one|expense|cost|payment|thing))?|(?:just|only) (?:the )?(?:once|one time|this once|one off|one-off)|one[ -]off|one time only|not every (?:month|week|year))(?![^ ])",!0,!1),new A.cnX())
w=new A.cps(v,e)
d.bS(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month)(?: ,)?(?: (?:starting|always|due|from))? (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry)))(?![^ ])",!0,!1),new A.cnY(w))
d.bS(B.b("(?<![^ ])(?:(?:always |due )?(?:on |at )?the (?:last|end)(?: day)? (?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month))(?![^ ])",!0,!1),new A.cnZ(w))
d.bS(B.b("(?<![^ ])(?:(?:always |due )?(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?: day)? (?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month))(?![^ ])",!0,!1),new A.co9(w))
d.bS(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? ((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:week|month|year|day|monday|tuesday|wednesday|thursday|friday|saturday|sunday)))(?![^ ])",!0,!1),new A.cok(w))
d.bS(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? (\\d{1,2}) months (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))(?![^ ])",!0,!1),new A.cov(w))
w=$.awz()
d.bS(B.b("(?<![^ ])(?:"+("(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year) (?:on |in )?(?:the )?("+w+")(?: (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2}))?")+")(?![^ ])",!0,!1),new A.coG(v,t))
d.bS(B.b("(?<![^ ])(?:"+("(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year) (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+w+")|(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+w+") (?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year)|(?:on )?("+w+") (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2}) (?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year)")+")(?![^ ])",!0,!1),new A.coR(v,t))
d.bS(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? (other|second|2|\\d) ?(?:weeks? )?(?:on )?|(biweekly|bi-weekly|fortnightly|(?:every|each)(?: single)? fortnight) (?:on )?|(?:(?:every|each)(?: single)? week|weekly|(?:every|each)(?: single)?) (?:on )?)((?:mon|tues|wednes|thurs|fri|satur|sun)day)s?)(?![^ ])",!0,!1),new A.cp1(v,u))
d.bS(B.b("(?<![^ ])(?:(?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)days)(?! ago))(?![^ ])",!0,!1),new A.cpc(v,u))
d.bS(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? (\\d{1,2}|other|second|third|couple of) (days?|weeks?|months?|years?))(?![^ ])",!0,!1),new A.cpm(v,new A.cpK()))
D.dDs.aJ(0,new A.co_(d,"(?:repeats? |repeating |recurring |recurs )?",v))
d.bS(B.b("(?<![^ ])(?:% (?:, )?(?:(?:starting|starts|from|always|due|beginning|and) )*(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry)))(?![^ ])",!0,!1),new A.co0(e))
d.bS(B.b("(?<![^ ])(?:%(?: (?:and )?%)+)(?![^ ])",!0,!1),new A.co1())
v=new A.cpn()
d.bS(B.b("(?<![^ ])(?:"+("% (?:, )?(?:until|till|til|through|ending|ends)(?: the end of)?(?: in)? ("+w+")(?: (20\\d\\d))?")+")(?![^ ])",!0,!1),new A.co2(e,v))
d.bS(B.b("(?<![^ ])(?:% (?:until|till|til|through) (?:the end of )?(20\\d\\d))(?![^ ])",!0,!1),new A.co3(v))
d.bS(B.b("(?<![^ ])(?:% for (?:the next )?(\\d{1,2}) (months|years|weeks))(?![^ ])",!0,!1),new A.co4(e,v))},
cuy:function cuy(d){this.a=d},
cuZ:function cuZ(){},
cv_:function cv_(){},
cuz:function cuz(d){this.a=d},
cuA:function cuA(d){this.a=d},
cuB:function cuB(d){this.a=d},
cuM:function cuM(d,e,f){this.a=d
this.b=e
this.c=f},
cuP:function cuP(d,e){this.a=d
this.b=e},
cuQ:function cuQ(d,e,f){this.a=d
this.b=e
this.c=f},
cuR:function cuR(d,e){this.a=d
this.b=e},
cuS:function cuS(d){this.a=d},
cuT:function cuT(d){this.a=d},
cuU:function cuU(d){this.a=d},
cuV:function cuV(d,e){this.a=d
this.b=e},
cuC:function cuC(d,e){this.a=d
this.b=e},
cuD:function cuD(d){this.a=d},
cuE:function cuE(d){this.a=d},
cuF:function cuF(){},
cuY:function cuY(d){this.a=d},
cuG:function cuG(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cuH:function cuH(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cuI:function cuI(d){this.a=d},
cuJ:function cuJ(d,e){this.a=d
this.b=e},
cuW:function cuW(d,e,f){this.a=d
this.b=e
this.c=f},
cuX:function cuX(d){this.a=d},
cuK:function cuK(d){this.a=d},
cuL:function cuL(d){this.a=d},
cuN:function cuN(d){this.a=d},
cuO:function cuO(d,e,f){this.a=d
this.b=e
this.c=f},
cpB:function cpB(d){this.a=d},
cpG:function cpG(){},
cpL:function cpL(d){this.a=d},
cpR:function cpR(d){this.a=d},
cnX:function cnX(){},
cnK:function cnK(){},
cps:function cps(d,e){this.a=d
this.b=e},
cnY:function cnY(d){this.a=d},
cnZ:function cnZ(d){this.a=d},
co9:function co9(d){this.a=d},
cok:function cok(d){this.a=d},
cov:function cov(d){this.a=d},
coG:function coG(d,e){this.a=d
this.b=e},
coR:function coR(d,e){this.a=d
this.b=e},
cp1:function cp1(d,e){this.a=d
this.b=e},
cpc:function cpc(d,e){this.a=d
this.b=e},
cpK:function cpK(){},
cpm:function cpm(d,e){this.a=d
this.b=e},
co_:function co_(d,e,f){this.a=d
this.b=e
this.c=f},
cnJ:function cnJ(d,e){this.a=d
this.b=e},
co0:function co0(d){this.a=d},
co1:function co1(){},
cnI:function cnI(){},
cpn:function cpn(){},
co2:function co2(d,e){this.a=d
this.b=e},
co3:function co3(d){this.a=d},
co4:function co4(d,e){this.a=d
this.b=e},
d7m(d){return new B.id(A.e3t(d),x.D)},
e3t(d){return function(){var w=d
var v=0,u=1,t=[],s
return function $async$d7m(e,f,g){if(f===1){t.push(g)
v=u}for(;;)switch(v){case 0:v=2
return e.b=w,1
case 2:v=C.b.bN(w,"'s")?3:4
break
case 3:v=5
return e.b=C.b.N(w,0,w.length-2),1
case 5:case 4:v=C.b.bN(w,"s'")?6:7
break
case 6:v=8
return e.b=C.b.N(w,0,w.length-1),1
case 8:case 7:s=w.length
v=s>3&&C.b.bN(w,"s")&&!C.b.bN(w,"ss")?9:11
break
case 9:v=12
return e.b=C.b.N(w,0,s-1),1
case 12:v=C.b.bN(w,"es")?13:14
break
case 13:v=15
return e.b=C.b.N(w,0,s-2),1
case 15:case 14:v=C.b.bN(w,"ies")?16:17
break
case 16:v=18
return e.b=C.b.N(w,0,s-3)+"y",1
case 18:case 17:v=10
break
case 11:v=s>2?19:20
break
case 19:v=21
return e.b=w+"s",1
case 21:case 20:case 10:return 0
case 1:return e.c=t.at(-1),3}}}},
Lc(d){var w,v,u
for(w=new B.me(A.d7m(d).a());w.k();){v=w.b
u=$.EB().h(0,v)
if(u!=null)return u}return null},
dH(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=B.c([],x.k)
for(w=0;v=a0.length,w<v;){if(a0[w].a!==D.aj){++w
continue}u=Math.min($.dON(),v-w)
v=w>0
t=w-1
s=w===0
r=w>1
q=w-2
p=w+2
o=w+1
n=null
for(;;){if(!(u>0&&n==null))break
A:{m=C.c.aZ(a0,w,w+u)
if(C.c.B(m,new A.cv1()))break A
l=B.y(m).i("au<1,i>")
k=new B.au(m,new A.cv2(),l).a9(0," ")
j=v?a0[t].c:""
if(k==="tim")break A
if(k==="next"){i=B.b("^(?:at|from)$",!0,!1)
h=!0
if(!i.b.test(j))if(!(s&&a0.length>1&&a0[1].a===D.Z))i=s&&a0.length===1
else i=h
else i=h}else i=!1
if(!i){g=!1
if(k==="card"){if(j==="a"){if(r){i=B.b("^(?:with|on|by|via)$",!0,!1)
h=a0[q]
i=i.b.test(h.c)}else i=!1
i=!i}else i=g
g=i}}else g=!0
if(u===1){i=C.c.gE(m)
i=i.a===D.aj&&$.iS().j(0,i.c)&&!g}else i=!1
if(i)break A
if(k==="card"){l=C.c.gE(m)
i=$.EB().h(0,"birthday card")
i.toString
n=new A.pW(w,1,k,l.b,i)
break A}if(k==="boots"){i=B.b("^(?:new|of|for|winter|some|my|these|those|leather|rubber|snow|rain|work|cowboy|bought|got|two)$",!0,!1)
i=!i.b.test(j)}else i=!1
if(i){l=C.c.gE(m)
i=$.EB().h(0,"superdrug")
i.toString
n=new A.pW(w,1,k,l.b,i)
break A}i=B.b("^(?:pints?|bottles?|glass|glasses|bag|bowl|cup|pot|plate|shots?)$",!0,!1)
if(i.b.test(k)&&p<a0.length&&a0[o].c==="of"&&A.Lc(a0[p].c)!=null)break A
if(k==="top"&&o<a0.length&&a0[o].c==="up")break A
f=A.Lc(k)
if(f==null)break A
e=new B.au(m,new A.cv3(),l).a9(0," ")
l=B.b("^(?:the|a|an|my|our)\\s+",!1,!1)
n=new A.pW(w,u,k,B.fR(e,l,"",0),f)}--u}if(n==null&&a0[w].c.length>=6)n=A.e4M(a0[w],w)
if(n==null)w=o
else{d.push(n)
w+=n.b}}return d},
e4M(d,e){var w,v
if(d.a===D.aj&&$.iS().j(0,d.c))return null
w=d.c
v=$.e4U.cH(w,new A.ciU(w))
return v==null?null:new A.pW(e,1,w,d.b,v)},
d83(d,e){var w,v,u=d.length,t=e.length
if(u<t)return A.d83(e,d)
w=0
for(;;){if(!(w<t&&d[w]===e[w]))break;++w}if(w===u)return!1
v=w+1
return u===t?C.b.a5(d,v)===C.b.a5(e,v):C.b.a5(d,v)===C.b.a5(e,w)},
ne(d,e,f){return new A.Dv(d,B.b("^(?:"+e+")$",!0,!1),B.b("\\b(?:"+e+"|"+f+")",!0,!1))},
cOT(d){var w=B.E(d.toLowerCase(),"&","and"),v=B.b("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1)
return C.b.W(B.E(w,v," "))},
dSF(d){var w=d.length
return w>3&&C.b.bN(d,"s")&&!C.b.bN(d,"ss")?C.b.N(d,0,w-1):d},
xb(d){var w=C.b.c0(A.cOT(d),B.b("\\s+",!0,!1))
return new B.au(w,A.d9l(),B.y(w).i("au<1,i>")).a9(0," ")},
FN(d,e){var w,v,u,t,s,r,q
if(d.length===0)return null
w=B.y(d).i("n<1>")
v=w.i("u.E")
u=B.v(new B.n(d,new A.aFd(),w),v)
t=B.v(new B.n(d,new A.aFe(),w),v)
w=new A.aFg()
v=new A.aFh()
if(t.length!==0){s=C.c.gE(t)
if(u.length===0)return s
r=A.d01(u)
if(v.$1(s))q=w.$1(r)||v.$1(r)
else q=!1
if(q)return s
if(w.$1(s)&&v.$1(r))return s
w=s.e.a
if(w.length!==0)w=C.c.gE(w)===B.a0(r.e.a)&&D.ezn.j(0,C.c.gE(w))||D.eyF.j(0,r.c)
else w=!1
if(w)return s
return r}r=A.d01(u)
if(v.$1(r))v=C.c.B(u,w)||C.c.B(e,new A.aFf())
else v=!1
if(v){w=B.a0(new B.n(u,w,B.y(u).i("n<1>")))
return w==null?r:w}return r},
d01(d){var w=B.y(d).i("n<1>"),v=new B.n(d,new A.aF7(),w)
if(!v.ga2(0))return v.gE(0)
w=B.a0(new B.n(d,new A.aF8(),w))
return w==null?C.c.gE(d):w},
pW:function pW(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cv1:function cv1(){},
cv2:function cv2(){},
cv3:function cv3(){},
ciU:function ciU(d){this.a=d},
Dv:function Dv(d,e,f){this.a=d
this.b=e
this.c=f},
aF5:function aF5(d){this.a=d
this.b=$},
aF6:function aF6(){},
aFi:function aFi(d){this.a=d},
aFj:function aFj(d){this.a=d},
aFk:function aFk(d){this.a=d},
aF9:function aF9(d,e){this.a=d
this.b=e},
aFa:function aFa(d){this.a=d},
aFb:function aFb(d){this.a=d},
aFc:function aFc(d){this.a=d},
aFd:function aFd(){},
aFe:function aFe(){},
aFg:function aFg(){},
aFh:function aFh(){},
aFf:function aFf(){},
aF7:function aF7(){},
aF8:function aF8(){},
e6e(d){var w,v,u,t,s,r,q,p=d.h(0,2)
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
return p}}if(w<=12)t=$.d9j&&v<=12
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
return"on "+C.c9[s-1]+" "+r+p+q},
d9k(d){var w,v,u,t=null,s=B.ap(B.ap(d,$.dLB(),A.e8R(),t),$.dNa(),new A.cv5(),t),r=$.dCV(),q=B.ap(B.ap(B.ap(B.E(s,r,"a hundred"),$.dFM(),new A.cv6(),t),$.dIi(),new A.cv7(),t),$.dIO(),new A.cv8(),t)
for(s=$.dCa(),r=s.length,w=0;w<s.length;s.length===r||(0,B.p)(s),++w){v=s[w]
q=B.E(q,v.a,v.b)}for(s=$.dK9(),r=s.length,w=0;w<s.length;s.length===r||(0,B.p)(s),++w){v={}
u=s[w]
v.a=null
v.a=u.b
q=B.ap(q,u.a,new A.cv9(v),t)}return q},
cv5:function cv5(){},
cv6:function cv6(){},
cv7:function cv7(){},
cv8:function cv8(){},
cv9:function cv9(d){this.a=d},
cOU(d){var w=J.LM(d)
C.c.cw(w,new A.aFm())
return new B.au(w,B.avf(),B.y(w).i("au<1,i>")).a9(0,"|")},
xc(d){return B.b(d,!1,!1)},
cOV(d){var w=B.b("\\s+",!0,!1),v=B.E(d.toLowerCase(),w," ")
w=D.yY.h(0,v)
return w==null?$.avV().h(0,v):w},
d04(d){var w,v,u
if(d==null)return null
w=C.b.c0(d.toLowerCase(),B.b("[\\s-]",!0,!1))
v=D.q6.h(0,C.c.gE(w))
v.toString
if(w.length<2)return v
u=D.q6.h(0,w[1])
u.toString
return v>=20&&u<10?v+u:null},
d02(d){var w=B.da(C.b.F(B.E(d,",","")," ","."))
return C.h.a7((w==null?0:w)*100)},
dSH(d){var w,v,u,t=$.dbM().q(d)
if(t!=null){w=t.b[2]
w.toString
w=!E.Lj(w)}else w=!0
if(w)return null
w=t.b
v=w[2]
v.toString
v=A.cOV(v)
v.toString
u=B.b("\\b(?:all|both|every)",!1,!1)
w=w[1]
w.toString
return new B.Y0(u.b.test(w),v)},
d03(d,e){var w=C.e.S(d,100)===0&&!E.cTr(E.El(e).a)?0:2
return C.h.aq(d/100,w)+" dollars"},
d05(d){var w,v,u,t=null,s={},r=B.c([],x.f),q=B.ap(d,$.dbS(),new A.aFt(),t)
s.a=q
q=B.ap(q,$.dbN(),new A.aFu(),t)
s.a=q
w=new A.aFA(r)
q=B.ap(B.ap(q,$.cUN(),new A.aFv(w),t),$.dbL(),new A.aFw(w),t)
s.a=q
q=B.ap(q,$.cUO(),new A.aFx(s,r),t)
s.a=q
q=B.ap(q,$.dbO(),new A.aFy(r),t)
s.a=q
v=$.dbP().q(q)
w=!1
if(r.length===0)if(v!=null){w=v.b[1]
w.toString
w=E.Lj(w)}if(w){w=v.b
u=w[1]
u.toString
u=A.cOV(u)
u.toString
r.push(new B.d(0,u))
s.a="dollars "+B.e(w[2])}if(r.length===0)return t
if(C.c.aL(r,new A.aFz()))return t
return new A.aFl(s.a,r)},
dSG(d,e){var w,v,u,t,s,r,q,p,o,n,m,l
for(w=e.a,v=x.a,u=B.bi(w,0,v),t=J.Z(u.a),u=u.b,s=new B.bL(t,u);s.k();){r=s.c
r=r>=0?new B.d(u+r,t.gu()):B.a2(B.aT())
q=r.a
p=r.b
if(p.ch!=null||q>=d.length)continue
o=d[q]
r=o.ch
if(r!=null&&o.c===p.c)p.ch=r}u=B.c([],x.m)
for(v=B.bi(d,0,v),t=J.Z(v.a),v=v.b,s=new B.bL(t,v),r=J.al(w);s.k();){n=s.c
n=n>=0?new B.d(v+n,t.gu()):B.a2(B.aT())
q=n.a
o=n.b
if(o.ch!=null&&q<r.gt(w)&&Math.abs(r.h(w,q).a)<Math.abs(o.a)){n=o.ch
n.toString
u.push(new B.d(n,Math.abs(o.a)-Math.abs(r.h(w,q).a)))}}if(u.length!==1)return
w=J.bI(e.b,new A.aFo())
m=B.v(w,w.$ti.i("u.E"))
if(C.c.cg(m,0,new A.aFp(),x.S)===C.c.gU(u).b)for(w=m.length,l=0;l<m.length;m.length===w||(0,B.p)(m),++l)m[l].ch=C.c.gU(u).a},
dSI(d,e){var w=A.d05(e),v=w==null,u=v?null:w.a,t=d.aT(C.j,u==null?e:u,null).a
if(!v)w.GG(C.j,t)
return t},
aFl:function aFl(d,e){this.a=d
this.b=e},
aFm:function aFm(){},
aFt:function aFt(){},
aFu:function aFu(){},
aFA:function aFA(d){this.a=d},
aFv:function aFv(d){this.a=d},
aFw:function aFw(d){this.a=d},
aFx:function aFx(d,e){this.a=d
this.b=e},
aFy:function aFy(d){this.a=d},
aFz:function aFz(){},
aFq:function aFq(d){this.a=d},
aFr:function aFr(d){this.a=d},
aFs:function aFs(){},
aFn:function aFn(d){this.a=d},
aFo:function aFo(){},
aFp:function aFp(){},
zm(d,e,f,g){return new A.apD(d,e,f,g,B.c([],x.R),B.H(x.a))},
zn(d){return B.b(d,!1,!1)},
e0j(d,e){var w,v,u
for(w=e-1;w>=0;--w){v=d[w]
u=v.a
if(u===D.Z||u===D.bU||v.c==="and")return!1
if(u===D.aj){v=$.iS().j(0,v.c)
v=!v}else v=!1
if(v)return!0}return!1},
cRZ(d){return C.b.W(new B.au(B.c(d.b.split(" "),x.s),new A.c_U(),x.C).a9(0," "))},
KY(d){var w,v,u,t,s=d.c.toLowerCase(),r=B.H(x.N)
if(s.length!==0)r.D(0,s)
for(w=s.split(" "),v=w.length,u=0;u<v;++u){t=w[u]
if(t.length>2&&!$.iS().j(0,t))r.D(0,t)}w=d.y
if(w!=null)r.D(0,w.toLowerCase())
return r},
e_6(c4,c5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=null
c5.bS(B.b("(?<![^ ])(?:the (?:very )?(?:(top|bottom) one|one (?:at|on|right at) the (?:very )?(top|bottom)))(?![^ ])",!0,!1),new A.bEd())
w=B.b("^(?:(?:no|please|and|,) )*(?:put|add|bring) (?:the )?(.+?) back(?: in)?(?: please)?$",!0,!1).q(c5.gbZ())
if(w!=null){v=B.aA(J.bI(c4.b,new A.bEe(w)))
if(v!=null){v.e=!0
c4.r.D(0,v)
return!0}}u=c4.b
t=J.bI(u,new A.bEf())
s=B.v(t,t.$ti.i("u.E"))
if(s.length===0)return!1
A.e_8(c4,c5,s)
t=c5.gbZ()
r=B.b(" [.,](?= |$)",!0,!1)
q=C.b.W(C.b.F(B.E(t,r,""),$.cXd(),""))
t=c5.a
r=B.y(t).i("n<1>")
p=B.v(new B.n(t,new A.bEq(),r),r.i("u.E"))
t=B.y(s).i("n<1>")
o=B.aA(new B.n(s,new A.bEy(),t))
if(o==null)o=C.c.gG(s)
r=c5.a
n=new A.z_(c4,u,r,"!!",!1)
m=new A.bEG(n)
l=new A.bEF(n,c4)
k=o.z
j=!1
if(k!=null)if(p.length===1)if(C.c.gG(r).a===D.aj){r=B.b("\\$?\\d+ (?:too|also|as well)$",!0,!1)
r=r.b.test(q)}else r=j
else r=j
else r=j
if(r){r=B.c([],x.U)
for(j=c5.a,i=j.length,h=0;h<j.length;j.length===i||(0,B.p)(j),++h){g=j[h]
if(g.a===D.aj)r.push(g)}f=c4.a.oT(r).a
r=f==null
j=r?c3:f.a
if(j==o.b)if(r)r=o.c.length!==0&&A.dH(c5.a).length!==0
else r=!0
else r=!1
if(r){u=c5.a
e=B.c(u.slice(0),B.y(u))
e.pop()
C.c.cQ(e,new A.bEz())
c4.a7y(e)
for(u=c4.f,t=u.length,h=0;h<t;++h){v=u[h]
v.z=k
v.d=o.d}return!0}}r=!1
if(p.length>1)if(!(o.x!=null&&o.w!=null)){r=B.b("^(?:make|split|turn|divide)\\b",!0,!1)
r=r.b.test(q)}if(r){d=c4.f8(p[p.length-2],n.mb(o))
a0=c4.f8(C.c.gG(p),n.mb(o))
if(d+a0===Math.abs(o.a)){v=o.aR()
v.db=null
v.bp(a0)
c4.f.push(v)
return l.$2(B.c([o],x.R),new A.bEA(d))}}if(A.e_5(c4,c5.gbZ(),q,p,o,n,l))return!0
r=p.length
if(r===0)return A.e_7(c4,q,c5,s,o,n,l)
j=!1
if(o.z!=null)if(r===1){r=B.b("^(?:(?:it|that|which|price|the price)(?:'s|'ll be| will be| is| goes)? )?(?:going |goes |go )?(?:(?:up|down) )?(?:to )?(?:be )?(?:\\$?\\d+ .*\\b(?:from|starting|as of|in|next)\\b|(?:from|starting|as of|in|next)\\b.* \\$?\\d+$)",!0,!1)
if(r.b.test(q)){r=B.b("\\b(?:january|february|march|april|may|june|july|august|september|october|november|december|next (?:month|year))\\b",!0,!1)
r=r.b.test(q)}else r=j}else r=j
else r=j
if(r)return!0
if(p.length===1){a1=C.c.gU(p)
a2=new A.bEH(c4,a1,n)
t=B.b("^(?:(?:better|make|let's|say|call|take|i think|i guess|maybe|perhaps|probably|possibly|it|that|might|may|could|must|have|been|be|was|is|it's|more|like|closer|to|actually|rather) )+\\$?\\d+$",!0,!1)
r=!1
if(t.b.test(q)){t=B.b("perhaps|say|call|take|have been|more like|closer to|better|maybe|might|probably|possibly",!0,!1)
if(t.b.test(q))t=!(o.x!=null&&o.w!=null)
else t=r}else t=r
if(t)return l.$2(B.c([o],x.R),new A.bEB(a2))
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
return l.$2(B.c([o],x.R),new A.bEC(a3,a4,a5))}t=B.b("^\\$?\\d+ off(?: with (?:a |the |my )?(?:coupon|voucher|discount|code|app))?$",!0,!1)
if(t.b.test(q)){a4=c4.f8(a1,D.ch)
if(a4<Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bED(a4))}t=B.b("^(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))?(?: (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking|reimburses|is reimbursing|refunds)|(?:'s| is) chipping in)|(?:he|she|they)(?:'s|'re|'ll| is| are| will)? (?:giving|gives?|gave|paying|pays?|owes?|sending|sends?) me) \\$?\\d+(?: back)?(?: (?:of|for|towards) (?:it|that))?$",!0,!1)
if(t.b.test(q))t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){a4=c4.f8(a1,D.ch)
if(a4<Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bEE(a4))}if(B.b("^\\$?\\d+ (?:(?:is|are|was|were) for|goes to|go to|is going to) (?:my |the )?([a-z]+)$",!0,!1).q(q)!=null)t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){a6=C.c.kI(c5.a,new A.bEg())
a7=n.Y5("of that $1 for "+a6.c,o)
if(a7!=null){c4.r.C(0,a7.a)
u=B.c([],x.R)
for(t=a7.b,r=t.length,j=a6.b,i=j.length===0,h=0;h<t.length;t.length===r||(0,B.p)(t),++h){v=t[h]
v.c=i?j:j[0].toUpperCase()+C.b.a5(j,1)
if(v.b==null)v.b=o.b
u.push(v)}C.c.C(c4.f,u)
return!0}}a8=c4.f8(a1,D.ch)
t=B.b("^(?:(?:i|we|they|then|just) )*(?:(?:got|get|getting) \\$?\\d+ (?:back|refunded)|(?:gave|refunded) (?:me |us )?\\$?\\d+(?: back)?|\\$?\\d+ (?:was |were )?refunded)(?: (?:on|for|from) (?:it|that))?$",!0,!1)
r=!1
if(t.b.test(q)){t=o.a
if(t<0)t=!(o.x!=null&&o.w!=null)&&a8<Math.abs(t)
else t=r}else t=r
if(t)return l.$2(B.c([o],x.R),new A.bEh(a8))
t=B.b("^(?:(?:they|it|that|those) )?(?:was |were |is |are )?(?:(?:originally|normally|usually|reduced from|down from|on sale from|marked down from|instead of) \\$?\\d+|\\$?\\d+ (?:originally|normally|usually|before(?: the sale)?))$",!0,!1)
if(t.b.test(q))return!0
t=B.b("^(?:add|put|plus) (?:another )?\\$?\\d+ (?:more )?(?:on top|on it|on that|to it|to that)$",!0,!1)
if(t.b.test(q)){a4=c4.f8(a1,D.ch)
return l.$2(B.c([o],x.R),new A.bEi(a4))}t=B.b("^i (?:only |just )+paid \\$?\\d+(?: of (?:it|that|them))?$",!0,!1)
if(t.b.test(q)&&a2.$1(o)<Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bEj(a2))
t=B.b("^(?:times|x) \\$?\\d+$",!0,!1)
r=!1
if(t.b.test(q)){t=a1.e
j=t==null
if((j?0:t)>1)t=(j?0:t)<30
else t=r}else t=r
if(t)return l.$2(B.c([o],x.R),new A.bEk(a1))
t=B.b("^(?:minus|less) \\$?\\d+ (?:in |of |from )?(?:[a-z]+ )?(?:points|cash ?back|rewards?|bonus|voucher|coupon|discount|deposit)$",!0,!1)
if(t.b.test(q)&&c4.f8(a1,D.ch)<Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bEl(c4,a1))
a9=B.b("^(minus|less|plus|add|with) (?:a |an )?(\\d{1,2}) percent(?: (?:tip|extra|more|off|discount))?$",!0,!1).q(q)
if(a9!=null)t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){u=a9.b[2]
u.toString
b0=B.ar(u,c3)
u=B.b("minus|less",!0,!1)
u=u.b.test(q)
return l.$2(B.c([o],x.R),new A.bEm(b0,!u,q))}b1=B.b("(\\d{1,2}) percent (?:off|discount|less|cheaper|reduction)",!0,!1).q(q)
if(b1!=null){u=b1.b
t=u[1]
t.toString
a9=B.ar(t,c3)
u=m.$1(C.b.N(q,0,u.index))
return l.$2(B.c([u==null?o:u],x.R),new A.bEn(a9))}b2=B.b("^(?:(?:that|it|there|they|those) (?:was|were)|i (?:had|got|bought)|make (?:that|it)) (\\d) of (?:them|those|these)$",!0,!1).q(q)
if(b2!=null){u=b2.b[1]
u.toString
b0=B.ar(u,c3)
return l.$2(B.c([o],x.R),new A.bEo(b0))}t=B.b("\\b(?:bank|receipt|statement|bill|app|email|invoice)(?: here)? (?:says|said|shows|showed|has|reads|is|was)\\b|\\b(?:receipt|statement)\\b",!0,!1)
if(t.b.test(q)){v=m.$1(q)
return l.$2(B.c([v==null?o:v],x.R),new A.bEp(a2))}t=B.b("^(?:with|including|incl) (?:the |a )?tip(?: (?:it was|it's|that's|that was|it came to))? \\$?\\d+$",!0,!1)
if(t.b.test(q)){a4=a2.$1(o)
if(a4>Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bEr(a4))}b3=B.b("^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]* (?:pays|paid|is paying|will pay|covers|owes me|gives me|gave me|chipped in|is giving me) \\$?\\d+ (?:of|for|towards|toward|on) (.+)$",!0,!1).q(q)
if(b3!=null){t=b3.b
r=t[1]
r.toString
if(new A.bEI().$1(r))v=o
else{t=t[1]
t.toString
v=m.$1(t)}a4=c4.f8(a1,D.ch)
if(v!=null&&a4<Math.abs(v.a))return l.$2(B.c([v],x.R),new A.bEs(a4))}t=B.b("^ref(?: also)? (?:included|includes|contained|contains|has|had)(?: also)? (.+)$",!0,!1)
r=n.rB(q)
r=r==null?c3:r.b
if(t.q(r==null?"":r)!=null){t=m.$1(q)
t.toString
b4=A.KY(t)
r=B.c([a1,D.akd,D.aka],x.U)
for(j=c5.a,i=j.length,h=0;h<j.length;j.length===i||(0,B.p)(j),++h){g=j[h]
b5=!1
if(g.a===D.aj){b6=g.c
if(!b4.j(0,b6)){b5=B.b("^(?:also|includ|contain|has|had)",!0,!1)
b5=!b5.b.test(b6)}}if(b5)r.push(g)}a7=new A.z_(c4,u,r,"",!1).Y5(new A.pU(r).gbZ(),t)
if(a7!=null){c4.r.C(0,a7.a)
C.c.C(c4.f,a7.b)
return!0}}return!1}r=B.b("^(?:(?:it (?:was|is) |it's )?not|(?:it|that) (?:wasn't|isn't)) \\$?\\d+ (?:earlier |before |though )?(?:but|it was|it's|that was) \\$?\\d+$",!0,!1)
b7=r.b.test(q)
if(b7){v=B.aA(new B.n(s,new A.bEt(c4,p,n),t))
if(v!=null)return l.$2(B.c([v],x.R),new A.bEu(c4,p,n))}r=!1
if(b7){j=p[0].e
if((j==null?999:j)<100){r=p[1].e
r=(r==null?999:r)<100}}if(r){v=B.aA(new B.n(s,new A.bEv(p),t))
if(v!=null)return l.$2(B.c([v],x.R),new A.bEw(p))}t=s.length
r=p.length
if(t===r){b8=B.D(x.a,x.F)
for(b9=0,h=0;h<p.length;p.length===r||(0,B.p)(p),++h){a1=p[h]
c0=C.c.bJ(c5.a,a1)
t=new A.pU(C.c.aZ(c5.a,b9,c0)).gbZ()
j=B.b("(?:^| )[.,](?= |$)",!0,!1)
t=B.E(t,j,"")
j=$.cXd()
c1=C.b.W(B.fR(t,j,"",0))
c2=new A.z_(c4,u,c5.a,"!!",!1).rB(c1)
t=!0
if(c2!=null)if(c2.a.length===1){t=B.b("^ref(?: (?:was|is|were))?$",!0,!1)
j=c2.b
t=!t.b.test(j)}if(t)return!1
b8.n(0,C.c.gU(c2.a),a1)
b9=c0+1}if(b8.a!==s.length||b9!==c5.a.length)return!1
u=b8.$ti.i("b5<1>")
u=B.v(new B.b5(b8,u),u.i("u.E"))
return l.$2(u,new A.bEx(c4,b8,n))}return!1},
e_8(d,e,f){var w,v,u,t,s,r,q,p=new A.bF9(f)
e.bS(B.b("(?<![^ ])(?:(?:the one (?:from|on|of) (?:the )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))|((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))'s(?: one)?))(?![^ ])",!0,!1),new A.bF1(d,p))
e.bS(B.b("(?<![^ ])(?:the (?:(cash|paypal|card) one|one (?:(?:i )?paid )?(?:in|with|by|from) (cash|paypal|card)))(?![^ ])",!0,!1),new A.bF2(d,p))
w=B.y(f).i("n<1>")
v=B.v(new B.n(f,new A.bF3(),w),w.i("u.E"))
w=!1
if(v.length===1)if(C.c.gU(v).c.length!==0){w=B.b("^(?:(?:and|but) )*the (?:others|other ones|rest|other \\d) [a-z^@]",!0,!1)
u=e.gbZ()
w=w.b.test(u)}if(w){t=C.c.dw(e.a,new A.bF4())+2
w=e.a[t]
if(w.c==="ones"||w.a===D.Z)++t
w=B.c([D.akc],x.U)
C.c.C(w,C.c.dC(e.a,t))
w.push(D.F6)
for(u=C.c.gU(v).c.split(" "),s=u.length,r=0;r<s;++r){q=u[r]
w.push(A.oB(q,q.toLowerCase()))}e.a=w}if(f.length>1)e.bS(B.b("(?<![^ ])(?:(?:those|these|the) 2(?: of them)?(?= (?:was|were|are|in|with|by|on|from)|$))(?![^ ])",!0,!1),new A.bF5(f))
e.bS(B.b("(?<![^ ])(?:the (?:first|last) 2(?= |$))(?![^ ])",!0,!1),new A.bF6())
e.bS(B.b("(?<![^ ])(?:the one (?:right |just )?(before|after) (?:the |my )?([a-z][^ ]*))(?![^ ])",!0,!1),new A.bF7(f))
e.bS(B.b("(?<![^ ])(?:(?:everything|all) (?:but|except|apart from|besides)(?: for)? (?:the |my )?[a-z][^ ]*(?: [a-z][^ ]*)? (?:was|were) .+)(?![^ ])",!0,!1),new A.bF8())},
e_5(a5,a6,a7,a8,a9,b0,b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=new A.bEc(b0),a4=a8.length
if(a4===0){a4=B.b("(?:^|[ .,])no [a-z]",!0,!1)
if(a4.b.test(a6)&&J.q(a3.$1(a7),a9))return b1.$2(B.c([a9],x.R),new A.bDW())
w=B.b("^round (?:up )?(.+?)(?: up)?$",!0,!1).q(a7)
if(w!=null){v=a3.$1(w.b[1])
if(v==null)return!1
return b1.$2(B.c([v],x.R),new A.bDX())}u=B.b("^(.+?) (?:(?:got|was|is|were|has been) )?(?:cancell?ed|called off|postponed|can go|should go|has to go)$|^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]*(?:'s| is| will| are)? (?:paying|pays|pay|giving|gives) (?:me|it) back for (.+)$",!0,!1).q(a7)
if(u!=null){a4=u.b
t=a4[1]
v=a3.$1(t==null?a4[2]:t)
if(v==null)return!1
return b1.$2(B.c([v],x.R),new A.bDY())}s=B.b("\\b(?:points|vouchers?|coupons?|discount)\\b.* (?:at|from|for|on) (.+)$",!0,!1).q(a7)
if(s!=null){v=a3.$1(s.b[1])
if(v==null)return!1
for(a4=J.Z(a5.b);a4.k();){t=a4.gu()
t.dy=t===v}return!0}a4=B.b("^(.+?) (?:is|was|looks) (?:wrong|incorrect|not right|off)$|^(?:i'm |i am )?not sure about (.+)$",!0,!1)
t=B.b("!+",!0,!1)
r=a4.q(B.E(a7,t,"wrong"))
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
return b1.$2(B.c([p,o],x.R),new A.bE4(p,Math.abs(t),Math.abs(a4)))}return!1}if(a4===2){a4=B.b("^(?:(?:i'm|i am) )?not sure (?:if|whether) .*\\bor\\b",!0,!1)
if(a4.b.test(a7)){for(a4=J.Z(a5.b);a4.k();){t=a4.gu()
t.dy=t===a9}return!0}a4=B.b("^(?:the )?\\$?\\d+ (?:was|were|is|should be|should have been) (?:actually |really )?\\$?\\d+$",!0,!1)
if(!a4.b.test(a7))return!1
v=B.aA(J.bI(a5.b,new A.bE5(a5,a8,b0)))
if(v==null)return!1
return b1.$2(B.c([v],x.R),new A.bE6(a5,a8,b0))}if(a4!==1)return!1
n=C.c.gU(a8)
m=B.b("^(.+?) (?:was )?\\$?\\d+ (?:actually|instead|rather|sorry|not \\$?\\d+)$",!0,!1).q(a7)
if(m!=null){v=a3.$1(m.b[1])
if(v==null)return!1
return b1.$2(B.c([v],x.R),new A.bE7(a5,n,b0))}a4=$.dv7()
if(a4.b.test(a7)&&a5.f8(n,D.ch)<Math.abs(a9.a))return!0
a4=J.bI(a5.b,new A.bE8())
l=B.v(a4,a4.$ti.i("u.E"))
if(l.length>1){a4=B.b("\\b(?:total|makes|altogether|in all|all together|comes to|sum)\\b",!0,!1)
a4=a4.b.test(a7)&&C.c.cg(l,0,new A.bE9(),x.S)===a5.f8(n,D.ch)}else a4=!1
if(a4)return!0
a4=B.b("^(?:(?:yeah|yes|yep|i think|i guess|it was|it's|was|that's right|right|correct) )+\\$?\\d+$",!0,!1)
if(a4.b.test(a7)&&a5.f8(n,b0.mb(a9))===Math.abs(a9.a))return!0
a4=B.b("^(?:everyone|everybody|each of us|we each|we all|we) (?:paid|pays|put in|owes?|chipped in)\\b.*\\$?\\d+(?: each| per person| per head)?$",!0,!1)
if(a4.b.test(a7)){a4=B.b("\\b(?:everyone|everybody|each)\\b",!0,!1)
a4=a4.b.test(a7)}else a4=!1
if(a4){k=a5.f8(n,b0.mb(a9))
if(k<Math.abs(a9.a))return b1.$2(B.c([a9],x.R),new A.bEa(k))}a4=B.b("^(?:(?:per|a|each) (?:person|head)|each|apiece)\\b.* \\$?\\d+(?: of us| people)$",!0,!1)
if(a4.b.test(a7)){j=n.e
if(j==null)j=0
if(j<2||j>30)return!1
return b1.$2(B.c([a9],x.R),new A.bEb(j))}a4=B.b("^(?:(?:add|put) )?\\$?\\d+ (?:more |extra )?(?:to|on|on top of|for) (?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)$|^(?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)(?: (?:was|were|is|are|cost|costs))? \\$?\\d+ (?:more|extra|more expensive|higher)$",!0,!1)
w=a4.b.test(a7)
a4=B.b("^(?:take|knock) \\$?\\d+ (?:off|from)(?: of)? (?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)$|^(?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)(?: (?:was|were|is|are|cost|costs))? \\$?\\d+ (?:less|cheaper|lower)$",!0,!1)
i=a4.b.test(a7)
if(w||i){k=a5.f8(n,D.ch)
if(i&&C.c.B(l,new A.bDZ(k)))return!1
return b1.$2(l,new A.bE_(w,k))}a4=B.b("^(?:(?:there|we) (?:were|are) )?\\$?\\d+ of us\\b.*\\b(?:split|shared?|each|evenly|equally)\\b",!0,!1)
if(a4.b.test(a7)){j=n.e
if(j==null)j=0
if(j<2||j>30)return!1
return b1.$2(B.c([a9],x.R),new A.bE0(j))}h=B.b("^(?:split|divide|share) (.+?) (?:(?:by|in|into|between|among) \\$?(\\d+)(?: ways| people)?|\\$?(\\d+) ways)$",!0,!1).q(a7)
if(h!=null){v=a3.$1(h.b[1])
j=n.e
if(j==null)j=0
if(v==null||j<2||j>30)return!1
return b1.$2(B.c([v],x.R),new A.bE1(j))}g=B.b("^(.+?) with (?:the )?tip(?: was| is)? \\$?\\d+$",!0,!1).q(a7)
if(g!=null){v=a3.$1(g.b[1])
if(v==null)return!1
k=a5.f8(n,b0.mb(v))
f=Math.abs(v.a)
if(k<=f||k>f*1.6)return!1
return b1.$2(B.c([v],x.R),new A.bE2(k,f))}k=a5.f8(n,D.ch)
e=B.b("^(?:(?:i|we|they) )?(?:got |get )?\\$?\\d+ back (?:from|on|for) (.+)$|^(.+?) (?:refunded|gave)(?: me)? \\$?\\d+(?: back)?$|^(?:take|knock|deduct) \\$?\\d+ (?:off|from)(?: of)? (.+)$|^(.+?) (?:minus|less) \\$?\\d+$|^(.+?) (?:was|is|were) \\$?\\d+ (?:less|cheaper)$",!0,!1).q(a7)
d=B.b("^(?:add|put) (?:a |another |an extra )?\\$?\\d+ (?:more )?(?:(?:as a )?tip )?(?:to|on|on top of) (.+)$|^(.+?) plus \\$?\\d+$|^(.+?) (?:was|is|were) \\$?\\d+ (?:more|more expensive)$",!0,!1).q(a7)
a4=e==null
a0=a4?d:e
if(a0==null)return!1
t=B.c([],x.q)
for(a1=a0.b,a2=1;a2<=a1.length-1;++a2)t.push(a1[a2])
v=a3.$1(B.a0(new B.hU(t,x.X)))
if(v!=null)a4=!a4&&k>=Math.abs(v.a)
else a4=!0
if(a4)return!1
return b1.$2(B.c([v],x.R),new A.bE3(a7,k,e))},
e_7(a1,a2,a3,a4,a5,a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=B.b("^(?:both(?: of them)?|all(?: of (?:them|it|that))?|everything)(?: (?:is|are|was|were|as|for|count as|under|in))? ([a-z][a-z &]+)$",!0,!1).q(a2)
if(a0==null)w=null
else{v=a1.a.giZ()
u=a0.b[1]
u.toString
w=v.nj(u)}if(w!=null)return a7.$2(new B.n(a4,new A.bEJ(),B.y(a4).i("n<1>")),new A.bEK(w))
if(B.b("^(?:the )?same(?: (?:amount|price|thing|again))?(?: again)? (?:at|for|on|with) (.+)$",!0,!1).q(a2)!=null){t=C.c.hM(a3.a,new A.bEL())
v=B.c([],x.U)
for(u=a3.a,u=B.bd(u,t+1,null,B.y(u).c),s=u.$ti,u=new B.b1(u,u.gt(0),s.i("b1<aN.E>")),s=s.i("aN.E");u.k();){r=u.d
if(r==null)r=s.a(r)
if(r.a===D.aj)v.push(r)}q=a1.a.oT(v)
w=q.a
p=q.b
if(p.length!==0)v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v){o=a5.aR()
o.db=null
o.c=p
o.y=null
o.as=q.c
if(w!=null)o.fv(w.a)
else o.b=null
a1.f.push(o)
return!0}}v=B.b("\\bsame (?:price|amount|as (?:before|today))(?: again)?$",!0,!1)
if(v.b.test(a2)){v=a6.rB(a2)
o=v==null?null:B.aA(v.a)
v=B.v(a3.a,x.F)
n=new A.pU(v)
v=a1.d
A.a1e(n,v,!1)
u=n.a
m=B.a0(new B.n(u,new A.bEP(),B.y(u).i("n<1>")))
if(o!=null&&m!=null){u=o.aR()
u.db=null
u.oy(m.w,v)
a1.f.push(u)
return!0}}v=B.b("^(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))? (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking)(?: for)?(?: (?:that|it|all of it|all of that|everything|the lot|the whole thing|the bill|them|those|both))?(?: for me)?|(?:(?:it|that|this|they|both)(?:'s| is| was| goes| went|'re| are| were)? )?(?:on|(?:paid|covered|paid for) by|being paid by) (?:(?:my|the|our) )?(?:company|boss|work|office|employer|firm|landlord|landlady|insurance|insurer|house|parents|mum|mom|dad|mother|father|sister|brother|girlfriend|boyfriend|wife|husband|partner|friend|roommate|flatmate|grandma|grandpa|aunt|uncle|family)|(?:(?:it|that|this)(?:'s| is| was) )?(?!(?:it|that|this) )[a-z]+'s treat)$",!0,!1)
l=v.b.test(a2)
v=B.b("^(?:i )?(?:sent|returned|took) (?:it|that|them)(?: back)?$",!0,!1)
if(v.b.test(a2))v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v)return a7.$2(B.c([a5],x.R),new A.bEQ())
if(l)v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v){v=B.b("\\b(?:everything|both|them|those|they|the lot)\\b",!0,!1)
v=v.b.test(a2)?new B.n(a4,new A.bER(),B.y(a4).i("n<1>")):B.c([a5],x.R)
return a7.$2(v,new A.bES())}k=B.b("^(.+?) (?:is |was |were |got )?(?:being )?(?:paid|paid for|covered) by (?:(?:my|the|our) )?(?:company|boss|work|office|employer|firm|landlord|landlady|insurance|insurer|house|parents|mum|mom|dad|mother|father|sister|brother|girlfriend|boyfriend|wife|husband|partner|friend|roommate|flatmate|grandma|grandpa|aunt|uncle|family)$",!0,!1).q(a2)
if(k!=null){v=k.b[1]
v.toString
j=a6.rB(v)
if(j!=null&&j.b==="ref")return a7.$2(j.a,new A.bET())}i=B.b("^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]* (?:pays|paid|is paying|will pay|covers|covered|is covering|got)(?: for)? (?:the |that |my )*(.+)$",!0,!1).q(a2)
if(i!=null){v=i.b[1]
v.toString
j=a6.rB(v)
if(j!=null&&j.b==="ref")return a7.$2(j.a,new A.bEU())}v=a4.length
if(v<2)return!1
h=a4[v-2]
v=B.b("^(?:that one |that |same |it )?(?:too|also|as well)$",!0,!1)
if(v.b.test(a2)&&h.z!=null&&C.c.gG(a4).z==null)return a7.$2(B.c([C.c.gG(a4)],x.R),new A.bEV(h))
g=B.b("^(?:(?:put|add|book|lump|count|log) (?:them|those|these|it|that|all|everything)(?: all)? together|(?:combine|merge|sum up) (?:them|those|these|it|that|all|everything)(?: all)?)(?: (?:as|into) (?:one )?(.+))?$",!0,!1).q(a2)
if(g!=null&&C.c.aL(a4,new A.bEW())){f=C.c.cg(a4,0,new A.bEM(),x.S)
v=g.b[1]
if(v==null)v=""
return a7.$2(a4,new A.bEN(a4,f,C.b.F(v,B.b("^(?:one |the |a )?(?:entry|booking|expense|purchase|amount)$",!0,!1),"")))}v=!1
if(!(a5.x!=null&&a5.w!=null)){u=B.b("^(?:(?:it|that)(?:'s| was| is) |(?:swap|switch) (?:them|those|the)(?: two| amounts)?|i (?:mixed|got) (?:them|those) (?:mixed )?up)?(?:the )?(?:(?:other way (?:a)?round|reversed?|vice versa|swapped|mixed up))?$",!0,!1)
if(u.b.test(a2)){v=B.b("round|revers|versa|swap|switch|mix",!0,!1)
v=v.b.test(a2)}}if(v){e=a4[a4.length-2]
d=C.c.gG(a4)
v=e.a
u=d.a
return a7.$2(B.c([e,d],x.R),new A.bEO(e,Math.abs(u),Math.abs(v)))}return!1},
e_9(d,e){var w,v,u=new A.bFr(),t=new A.bFs(d,e)
e.bS(B.b("(?<![^ ])(?:(\\$?\\d+) (?:, )?(?:instead of|on sale from|reduced from|down from|marked down from) \\$?\\d+)(?![^ ])",!0,!1),new A.bFf())
e.bS(B.b("(?<![^ ])(?:(\\$?\\d+) (?:, )?(?:including|incl|inclusive of) (?:the |a )?(?:bottle )?(?:deposit|tax|vat|shipping|delivery|bags?|service)(?: of)? \\$?\\d+)(?![^ ])",!0,!1),new A.bFg())
e.bS(B.b("(?<![^ ])(?:(\\$?\\d+) (?:times|x) (\\d{1,2})(?= [a-z]|$))(?![^ ])",!0,!1),new A.bFh(u,t))
e.bS(B.b("(?<![^ ])(?:(\\$?\\d+) (minus|less|plus) (\\d{1,2}) percent(?: (?:tip|off|discount))?)(?![^ ])",!0,!1),new A.bFj(t,u))
e.bS(B.b("(?<![^ ])(?:(\\$?\\d+) (?:minus|less) (?:the |a )?(?:(?:bottle )?(?:deposit|discount|coupon|voucher) )?(\\$?\\d+)(?: (?:for )?(?:the )?(?:bottle )?(?:deposit|discount|coupon|voucher|refund))?)(?![^ ])",!0,!1),new A.bFk(t,d,u))
e.bS(B.b("(?<![^ ])(?:(\\$?\\d+) (?:per person|per head|a head|each|apiece) (?:for|times) (\\d{1,2})(?: (?:people|persons|of us|adults|kids|friends))?)(?![^ ])",!0,!1),new A.bFl(u,t))
e.bS(B.b("(?<![^ ])(?:(\\$?\\d+) (?:per|a|an|each|every) (km|kilometer|kilometre|mile|litre|liter|gallon|night|hour|day|kilo)(?: (?:,|for|and|times|at|it was))* (\\d{1,3}) (?:km|kilometer|kilometre|mile|litre|liter|gallon|night|hour|day|kilo)s?)(?![^ ])",!0,!1),new A.bFm(u,d))
e.bS(B.b("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){1,4})at (\\$?\\d+)(?: each)?)(?![^ ])",!0,!1),new A.bFn(u,t))
w=e.a
if(new B.n(w,new A.bFo(),B.y(w).i("n<1>")).gt(0)===2){w=B.b("\\bfor (?:everyone|everybody|all of us|us all|the (?:whole )?(?:group|table))\\b",!0,!1)
v=e.gbZ()
w=w.b.test(v)}else w=!1
if(w){w={}
w.a=null
e.bS(B.b("(?<![^ ])(?:(?:(?:,|and|but|so|then) )*(?:i|i'm|i am|we|we're|they|they'll|[a-z][^ ]*)(?: (?:will|get|getting|gets|give|gives|gave|pay|pays|paid|owe|owes|send|sends|sent))+(?: me)?(?: back)? (\\$?\\d+)(?: back)?)(?![^ ])",!0,!1),new A.bFp(w))
w=w.a
if(w!=null){e.bS(B.b("(?<![^ ])(?:\\$?\\d+)(?![^ ])",!0,!1),new A.bFq(t,d,w,u))
e.bS(B.b("(?<![^ ])(?:(?:i paid )?for (?:everyone|everybody|all of us|us all|the (?:whole )?(?:group|table)))(?![^ ])",!0,!1),new A.bFi())}}},
dSR(d,e){var w=x.N,v=x.v
return new A.FT(d,e,B.D(w,x.B),B.c([],x.s),C.j,B.D(w,v),B.D(w,v))},
l5(d){return d.length===0?d:d[0].toUpperCase()+C.b.a5(d,1)},
dST(d){var w,v,u,t,s,r=A.di(d)
A.a1e(r,new B.a4(Date.now(),0,!1),!1)
w=A.FN(A.dH(r.a),r.a)
if(w!=null)return B.c([C.b.F(w.c,B.b("^(?:the|a|an|my) ",!0,!1),"")],x.s)
v=B.c([],x.s)
for(u=A.uz(r.a),t=u.length,s=0;s<u.length;u.length===t||(0,B.p)(u),++s)v.push(u[s].c)
return B.bd(v,0,B.d3(3,"count",x.S),x.N).dv(0)},
dSU(d){var w=A.di(d).a,v=A.FN(A.dH(w),w),u=v==null?null:B.a0(v.e.a)
return u==null?"":$.zW().h(0,u).a},
cOY(d,e){if(e!=null&&A.xb(e.b)===A.xb(d.c))return""
return A.l5(B.E(d.d,"_"," "))},
uz(d){var w,v,u,t,s,r=B.c([],x.U)
for(w=d.length,v=0;v<d.length;d.length===w||(0,B.p)(d),++v){u=d[v]
if(u.a===D.aj){t=u.c
s=$.iS().j(0,t)
t=!s&&t.length>1&&t!=="percent"}else t=!1
if(t)r.push(u)}return r},
dSS(d){var w=B.y(d).i("n<1>")
w=B.Ie(new B.n(d,new A.aG9(),w),3,w.i("u.E"))
w=B.is(w,new A.aGa(),B.F(w).i("u.E"),x.N).a9(0," ")
return A.l5(B.E(w,"_"," "))},
apD:function apD(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=$
_.f=h
_.r=i
_.x=_.w=null
_.y=!1},
c1b:function c1b(d){this.a=d},
c19:function c19(d){this.a=d},
c1a:function c1a(){},
c1c:function c1c(){},
c15:function c15(d){this.a=d},
c16:function c16(){},
c14:function c14(d,e){this.a=d
this.b=e},
c12:function c12(){},
c17:function c17(){},
c18:function c18(d){this.a=d},
c13:function c13(d){this.a=d},
c1Y:function c1Y(d){this.a=d},
c1Z:function c1Z(){},
c1N:function c1N(d){this.a=d},
c1O:function c1O(){},
c1S:function c1S(){},
c1U:function c1U(){},
c1V:function c1V(){},
c_S:function c_S(){},
c_T:function c_T(){},
c20:function c20(){},
c21:function c21(){},
c22:function c22(){},
c23:function c23(){},
c24:function c24(d){this.a=d},
bZJ:function bZJ(){},
bZK:function bZK(){},
c01:function c01(){},
c02:function c02(){},
c0_:function c0_(){},
c03:function c03(){},
c05:function c05(d){this.a=d},
c06:function c06(){},
c07:function c07(){},
c08:function c08(d){this.a=d},
c_V:function c_V(){},
c_W:function c_W(){},
c_X:function c_X(){},
c_Y:function c_Y(){},
c_Z:function c_Z(){},
c0z:function c0z(d,e,f){this.a=d
this.b=e
this.c=f},
c0x:function c0x(d){this.a=d},
c0Y:function c0Y(d){this.a=d},
c0W:function c0W(){},
c0X:function c0X(){},
c0Z:function c0Z(){},
c1_:function c1_(d){this.a=d},
c0V:function c0V(){},
c10:function c10(){},
c11:function c11(){},
c0k:function c0k(){},
c0l:function c0l(){},
c0d:function c0d(){},
c0e:function c0e(){},
c0m:function c0m(){},
c0t:function c0t(){},
c0v:function c0v(){},
c0g:function c0g(){},
c0i:function c0i(d,e,f){this.a=d
this.b=e
this.c=f},
c0j:function c0j(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c0n:function c0n(d){this.a=d},
c0o:function c0o(){},
c0p:function c0p(){},
c_K:function c_K(){},
c_L:function c_L(){},
c_J:function c_J(){},
c_M:function c_M(){},
c_I:function c_I(){},
c_N:function c_N(){},
c_H:function c_H(){},
c_0:function c_0(d){this.a=d},
c_1:function c_1(){},
c_2:function c_2(d){this.a=d},
c_d:function c_d(){},
c_e:function c_e(){},
c_f:function c_f(){},
c_g:function c_g(){},
c_i:function c_i(d){this.a=d},
c__:function c__(){},
c_h:function c_h(){},
c_j:function c_j(){},
c0K:function c0K(){},
c0L:function c0L(){},
c0M:function c0M(){},
c0N:function c0N(){},
bZN:function bZN(d){this.a=d},
bZO:function bZO(){},
bZP:function bZP(){},
bZR:function bZR(){},
bZS:function bZS(d){this.a=d},
c_U:function c_U(){},
c1p:function c1p(){},
c1q:function c1q(){},
c1r:function c1r(){},
c1e:function c1e(d){this.a=d},
c1f:function c1f(d){this.a=d},
c1g:function c1g(){},
c1n:function c1n(){},
c1o:function c1o(){},
c1h:function c1h(){},
c1i:function c1i(){},
c1j:function c1j(){},
c1k:function c1k(){},
c1l:function c1l(){},
c1m:function c1m(){},
c1d:function c1d(d){this.a=d},
bZZ:function bZZ(d){this.a=d},
c_s:function c_s(){},
c_t:function c_t(){},
c_u:function c_u(){},
c_z:function c_z(){},
c_A:function c_A(){},
c_B:function c_B(){},
c_C:function c_C(d){this.a=d},
c_D:function c_D(){},
c1v:function c1v(){},
c1w:function c1w(){},
c0I:function c0I(){},
c1I:function c1I(d){this.a=d},
c1J:function c1J(d,e,f){this.a=d
this.b=e
this.c=f},
c1L:function c1L(d){this.a=d},
c1x:function c1x(){},
c1y:function c1y(d){this.a=d},
c1z:function c1z(d){this.a=d},
c1A:function c1A(d){this.a=d},
c1B:function c1B(d){this.a=d},
kp:function kp(d,e){this.a=d
this.b=e},
z_:function z_(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=$},
bCr:function bCr(){},
bBP:function bBP(){},
bBQ:function bBQ(d){this.a=d},
bBR:function bBR(){},
bBS:function bBS(){},
bBT:function bBT(d){this.a=d},
bBU:function bBU(){},
bC5:function bC5(){},
bC6:function bC6(){},
bC7:function bC7(){},
bCi:function bCi(){},
bCj:function bCj(){},
bCk:function bCk(){},
bCl:function bCl(){},
bCm:function bCm(d){this.a=d},
bCn:function bCn(d){this.a=d},
bCo:function bCo(d){this.a=d},
bCp:function bCp(){},
bC8:function bC8(){},
bBO:function bBO(){},
bBs:function bBs(){},
bBt:function bBt(){},
bBu:function bBu(){},
bBE:function bBE(){},
bBF:function bBF(){},
bBG:function bBG(){},
bBH:function bBH(){},
bBI:function bBI(){},
bBJ:function bBJ(){},
bBK:function bBK(){},
bC1:function bC1(){},
bC2:function bC2(){},
bEd:function bEd(){},
bEe:function bEe(d){this.a=d},
bEf:function bEf(){},
bEq:function bEq(){},
bEy:function bEy(){},
bEG:function bEG(d){this.a=d},
bEI:function bEI(){},
bEF:function bEF(d,e){this.a=d
this.b=e},
bEz:function bEz(){},
bEA:function bEA(d){this.a=d},
bEH:function bEH(d,e,f){this.a=d
this.b=e
this.c=f},
bEB:function bEB(d){this.a=d},
bEC:function bEC(d,e,f){this.a=d
this.b=e
this.c=f},
bED:function bED(d){this.a=d},
bEE:function bEE(d){this.a=d},
bEg:function bEg(){},
bEh:function bEh(d){this.a=d},
bEi:function bEi(d){this.a=d},
bEj:function bEj(d){this.a=d},
bEk:function bEk(d){this.a=d},
bEl:function bEl(d,e){this.a=d
this.b=e},
bEm:function bEm(d,e,f){this.a=d
this.b=e
this.c=f},
bEn:function bEn(d){this.a=d},
bEo:function bEo(d){this.a=d},
bEp:function bEp(d){this.a=d},
bEr:function bEr(d){this.a=d},
bEs:function bEs(d){this.a=d},
bEt:function bEt(d,e,f){this.a=d
this.b=e
this.c=f},
bEu:function bEu(d,e,f){this.a=d
this.b=e
this.c=f},
bEv:function bEv(d){this.a=d},
bEw:function bEw(d){this.a=d},
bEx:function bEx(d,e,f){this.a=d
this.b=e
this.c=f},
bF9:function bF9(d){this.a=d},
bF1:function bF1(d,e){this.a=d
this.b=e},
bF_:function bF_(){},
bF0:function bF0(d,e){this.a=d
this.b=e},
bF2:function bF2(d,e){this.a=d
this.b=e},
bEZ:function bEZ(d){this.a=d},
bF3:function bF3(){},
bF4:function bF4(){},
bF5:function bF5(d){this.a=d},
bF6:function bF6(){},
bF7:function bF7(d){this.a=d},
bEY:function bEY(d){this.a=d},
bF8:function bF8(){},
bEX:function bEX(){},
bEc:function bEc(d){this.a=d},
bDW:function bDW(){},
bDX:function bDX(){},
bDY:function bDY(){},
bE4:function bE4(d,e,f){this.a=d
this.b=e
this.c=f},
bE5:function bE5(d,e,f){this.a=d
this.b=e
this.c=f},
bE6:function bE6(d,e,f){this.a=d
this.b=e
this.c=f},
bE7:function bE7(d,e,f){this.a=d
this.b=e
this.c=f},
bE8:function bE8(){},
bE9:function bE9(){},
bEa:function bEa(d){this.a=d},
bEb:function bEb(d){this.a=d},
bDZ:function bDZ(d){this.a=d},
bE_:function bE_(d,e){this.a=d
this.b=e},
bE0:function bE0(d){this.a=d},
bE1:function bE1(d){this.a=d},
bE2:function bE2(d,e){this.a=d
this.b=e},
bE3:function bE3(d,e,f){this.a=d
this.b=e
this.c=f},
bEJ:function bEJ(){},
bEK:function bEK(d){this.a=d},
bEL:function bEL(){},
bEP:function bEP(){},
bEQ:function bEQ(){},
bER:function bER(){},
bES:function bES(){},
bET:function bET(){},
bEU:function bEU(){},
bEV:function bEV(d){this.a=d},
bEW:function bEW(){},
bEM:function bEM(){},
bEN:function bEN(d,e,f){this.a=d
this.b=e
this.c=f},
bEO:function bEO(d,e,f){this.a=d
this.b=e
this.c=f},
bFr:function bFr(){},
bFs:function bFs(d,e){this.a=d
this.b=e},
bFt:function bFt(){},
bFf:function bFf(){},
bFg:function bFg(){},
bFh:function bFh(d,e){this.a=d
this.b=e},
bFj:function bFj(d,e){this.a=d
this.b=e},
bFk:function bFk(d,e,f){this.a=d
this.b=e
this.c=f},
bFe:function bFe(){},
bFl:function bFl(d,e){this.a=d
this.b=e},
bFd:function bFd(){},
bFm:function bFm(d,e){this.a=d
this.b=e},
bFc:function bFc(){},
bFn:function bFn(d,e){this.a=d
this.b=e},
bFb:function bFb(){},
bFo:function bFo(){},
bFp:function bFp(d){this.a=d},
bFa:function bFa(){},
bFq:function bFq(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bFi:function bFi(){},
FT:function FT(d,e,f,g,h,i,j){var _=this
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
aGk:function aGk(){},
aGl:function aGl(){},
aGr:function aGr(){},
aGe:function aGe(d){this.a=d},
aGf:function aGf(d,e){this.a=d
this.b=e},
aGc:function aGc(d){this.a=d},
aGb:function aGb(d){this.a=d},
aGd:function aGd(){},
aGm:function aGm(){},
aGn:function aGn(){},
aGg:function aGg(){},
aGs:function aGs(){},
aGt:function aGt(){},
aGp:function aGp(d){this.a=d},
aGq:function aGq(d,e){this.a=d
this.b=e},
aGo:function aGo(){},
aGh:function aGh(){},
aGi:function aGi(){},
aGj:function aGj(d){this.a=d},
aG9:function aG9(){},
aGa:function aGa(){},
e_v(d){var w,v=null,u=$.dvj().b6(0,d),t=B.v(u,B.F(u).i("u.E"))
if(t.length===1){u=$.dvi()
u=u.b.test(d)}else u=!1
if(u)return C.c.gU(t).b[0]
if(t.length===1){u=$.dvh()
u=u.b.test(d)}else u=!0
if(u)return v
u=$.dvg().q(d)
if(u==null)w=v
else{u=u.b[1]
w=u==null?v:u.toLowerCase()}if(w!=null&&$.EB().ab(w))return v
u=$.dvk()
if(!u.b.test(d)&&A.dH(A.di(d).a).length!==0)return v
return A.d5l(C.b.df(d,C.c.gU(t).b.index,C.c.gU(t).gbq()," "))?C.c.gU(t).b[0]:v},
d5l(d){var w,v,u,t,s,r=B.c([],x.s)
for(w=B.b("[a-z'\u2019]+",!1,!1).b6(0,d),w=new B.dE(w.a,w.b,w.c),v=x.d;w.k();){u=w.d
t=(u==null?v.a(u):u).b[0].toLowerCase()
r.push(B.E(t,"\u2019","'"))}w=r.length
if(w===0)return!1
s=w>1&&D.eAw.j(0,r[1])?1:0
r=B.bd(r,s,null,x.N)
w=$.dvl()
return r.aL(0,w.gb9(w))},
e_J(d){var w,v,u,t,s,r,q=d.b,p=q[1]
p.toString
w=C.b.c0(p,B.b("\\s*,\\s*(?:and )?|\\s+and\\s+",!1,!1))
p=x.s
v=B.c([],p)
u=B.b("[$\xa3\u20ac]?\\d+(?:\\.\\d+)?",!1,!1)
t=q[2]
t.toString
t=u.b6(0,t)
t=new B.dE(t.a,t.b,t.c)
u=x.d
while(t.k()){s=t.d
r=(s==null?u.a(s):s).b[0]
r.toString
v.push(r)}if(w.length<v.length)w=B.c(C.c.a9(w," ").split(" "),p)
if(w.length===2){u=B.b("\\d \\d",!1,!1)
t=q[2]
t.toString
u=u.b.test(t)}else u=!1
if(u){q=q[0]
q.toString
return q}if(w.length!==v.length||!C.c.aL(w,A.e8S())){q=q[0]
q.toString
return q}q=B.c([],p)
for(p=B.bi(w,0,x.N),u=J.Z(p.a),p=p.b,t=new B.bL(u,p);t.k();){r=t.c
r=r>=0?new B.d(p+r,u.gu()):B.a2(B.aT())
q.push(r.b+" "+v[r.a])}return C.c.a9(q,", ")},
d5v(d){var w,v=d.b,u=v[2].toLowerCase(),t=D.W_.h(0,C.b.N(u,0,2))
if(t==null){w=D.W_.h(0,u[0])
w.toString
t=w}v=D.dBa.h(0,v[1].toLowerCase())
return(v==null?1:v)/t},
e_K(d,e){var w,v=$.dwQ().q(e)
if(v==null)w=null
else{v=v.b[1]
w=v==null?null:v.toLowerCase()}return w!=null&&!D.ey6.j(0,w)&&J.a28(d,new A.bU_(w))},
d5t(d,e){return C.c.B(d.a,new A.bTI(e))},
d5u(d){var w,v=d.toLowerCase()
A:{if("five"===v||"fiver"===v){w=5
break A}if("ten"===v||"tenner"===v){w=10
break A}if("twenty"===v){w=20
break A}if("fifty"===v){w=50
break A}if("hundred"===v){w=100
break A}w=A.bD(v)
break A}return w},
bD(d){var w=B.b("[^\\d.]",!1,!1)
w=B.da(B.E(d,w,""))
return w==null?0:w},
e_M(d,e){var w=new A.bUV(),v=new A.bUU(w),u=d+" "+e,t=$.cXr(),s=!1
if(t.b.test(u)){t=$.ly()
if(!t.b.test(u)){t=$.dx4()
if(!t.b.test(d)){t=B.b("^\\W*and\\b",!1,!1)
t=t.b.test(e)}else t=!0}else t=s}else t=s
if(t)return!0
t=$.ly()
return t.b.test(u)&&J.q(v.$1(d),w.$1(d))&&J.q(v.$1(e),w.$1(e))&&A.e_N(d,e,u,w,v)},
e_N(d,e,f,g,h){var w=$.dyw()
if(w.b.test(d)){w=$.dyR()
w=!w.b.test(e)}else w=!1
$.w9=w
try{w=J.q(h.$1(f),g.$1(f))
return!w}finally{$.w9=!1}},
e_L(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=new A.bUT(),j=$.dwf().q(d)
if(j!=null){k=j.b[1]
k.toString
return k}w=$.dwd().q(d)
if(w!=null){v=B.b("each|apiece|head|person",!1,!1)
u=w.b
t=u[5]
t.toString
if(!v.b.test(t)){v=B.b("\\b(?:each|all)\\b",!1,!1)
t=u[2]
s=t
s.toString
t=C.b.a5(d,C.b.bJ(d,s)+t.length)
r=v.b.test(t)}else r=!0
v=u[3]
if(v.toLowerCase()==="both")q=2
else{v=v
v.toString
q=A.iy(v)}v=u[4]
v.toString
v=A.bD(v)
return k.$2(w,v*(r?q:1))}p=$.dwD().q(d)
if(p!=null){v=p.b[2]
v.toString
return k.$2(p,A.bD(v)/2)}o=$.dxc().q(d)
if(o!=null){v=B.b(",|\\band\\b",!1,!1)
u=o.b
t=u[3]
t.toString
q=v.b6(0,B.E(t,", and"," and")).gt(0)
v=u[4]
v.toString
return k.$2(o,A.bD(v)*(q+1))}n=$.dyg().q(d)
if(n!=null){v=n.b
u=v[3]
if(u==null){v=v[4]
v.toString}else v=u
return k.$2(n,A.bD(v))}m=$.dvT().q(d)
if(m!=null){v=m.b[3]
v.toString
return k.$2(m,A.bD(v))}l=$.dwj().q(d)
if(l!=null){k=l.b
v=k[3]
v.toString
v=A.bD(v)
k=k[2]
k.toString
k=v<A.bD(k)}else k=!1
if(k){k=l.b
return B.e(k[1])+B.e(k[3])}return d},
d5x(d,e){var w,v,u,t,s=B.aA(d),r=s==null||!s.e?null:$.dy5().q(e)
if(r==null)return e
w=Math.abs(s.a)
v=r.b
u=v[2]
u.toString
t=B.ar(u,null)*100
return C.e.S(w,100)===0&&t*2>=w&&t<=w*2&&w>=1e4?C.b.df(e,0,r.gbq(),B.e(v[1])+B.e(v[2])+".00"):e},
DF(d){var w,v,u,t,s,r
d=C.b.v(C.b.v(C.b.v(C.b.v(d,$.dyY(),new A.bU0()),$.dvG(),new A.bU1()),$.dvv(),new A.bU2()),$.dwp(),new A.bU3())
w=$.w9?null:A.DS(d)
v=A.d5w(w==null?d:w)
if(v!==d)return v
u=$.cUP().q(d)
t=u==null?null:u.b[0]
if(t==null)return v
s=C.b.a5(d,t.length)
r=A.d5w(s)
return r===s?v:t+r},
d5w(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=C.b.arm(C.b.v(C.b.v(C.b.v(C.b.v(C.b.F(C.b.v(C.b.v(C.b.F(C.b.v(C.b.F(C.b.F(C.b.v(C.b.v(C.b.v(C.b.F(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.F(C.b.v(C.b.F(C.b.F(C.b.v(A.d9k(d),$.dvZ(),new A.bU4()),$.dvW(),""),$.dvH(),""),$.dvD(),new A.bU5()),$.dx3(),""),$.dyN(),new A.bU6()),$.dyQ(),new A.bUh()),$.dwB(),new A.bUs()),$.dxe(),new A.bUD()),$.dy3(),new A.bUO()),$.dyI(),new A.bUP()),$.dy6(),new A.bUQ()),$.dvM(),new A.bUR()),$.dwu(),new A.bUS()),$.dyL(),new A.bU7()),$.dwh(),new A.bU8()),$.dwX(),""),$.dvI(),new A.bU9()),$.dyB(),new A.bUa()),$.dyP(),new A.bUb()),$.dwK(),""),$.dyM(),""),$.dws(),new A.bUc()),$.dwN(),""),$.dy_(),new A.bUd()),$.dyX(),new A.bUe()),$.dx6(),"create it"),$.dw3(),new A.bUf()),$.dyo(),new A.bUg()),$.dxw(),new A.bUi()),$.dyO(),new A.bUj())),j=$.dvV().q(k)
if(j!=null){w=j.b[2]
if(w==null)w=""
k=B.E("make those "+w+" into one","  "," ")}k=C.b.v(k,$.dww(),new A.bUk())
v=$.dzb().q(k)
if(v!=null){w=v.b[1]
w.toString
w=A.dH(A.di(w).a).length!==0}else w=!1
if(w){w=v.b
u=w[2]
u.toString
u=A.d5u(u)
t=w[3]
t.toString
s=u-A.bD(t)
if(s>0)k=B.e(w[1])+" "+C.h.aq(s,2)}r=$.dyy().q(k)
if(r!=null){w=r.b
u=w[1]
k=B.e(u)+" "+B.e(w[2])+", "+B.e(u)+" "+B.e(w[3])}q=$.dy7().q(k)
if(q!=null){w=q.b[3]
w.toString
w=A.dH(A.di(w).a).length!==0}else w=!1
if(w){w=q.b
k=B.e(w[1])+", "+B.e(w[3])+" "+B.e(w[2])}p=$.dw6().q(k)
if(p!=null)k="for "+B.e(p.b[1])
w=C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.F(C.b.F(A.e_L(C.b.v(k,$.dwt(),new A.bUl())),$.dxn(),""),$.dwo(),"on the 1st"),$.dyi(),new A.bUm()),$.dxS(),new A.bUn()),$.dwP(),new A.bUo()),$.dxL(),new A.bUp()),$.dw4(),new A.bUq()),$.dwZ(),new A.bUr()),$.dzc(),new A.bUt()),$.dxW(),new A.bUu()),$.dxr(),new A.bUv()),$.dz0(),new A.bUw()),$.dx8(),new A.bUx())
u=$.dx1()
w=C.b.v(C.b.v(C.b.v(B.ap(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.F(C.b.v(C.b.F(C.b.F(C.b.v(B.ap(C.b.F(C.b.F(C.b.v(B.E(w,u,""),$.dz5(),new A.bUy()),$.dvB(),""),$.dxY(),"gas "),$.dxo(),new A.bUz(),null),$.dwY(),new A.bUA()),$.dyq(),"split it "),$.dvN(),"between "),$.dyk(),new A.bUB()),$.dwi(),"split it in half"),$.dwM(),new A.bUC()),$.dxd(),A.e8T()),$.dwe(),new A.bUE()),$.dvx(),new A.bUF()),$.dvX(),new A.bUG()),$.dwE(),new A.bUH(),null),$.dyp(),new A.bUI()),$.dyJ(),new A.bUJ()),$.dyF(),new A.bUK())
u=$.dz4()
w=B.E(w,u,"last Saturday")
u=$.dz3()
k=C.b.v(C.b.v(C.b.F(C.b.v(C.b.F(C.b.F(B.E(w,u,"weekly shop"),$.dvL(),"refund for bottles"),$.dwV(),"every month on the 31st"),$.dxE(),new A.bUL()),$.dvQ(),"cashback"),$.dwz(),new A.bUM()),$.dyr(),new A.bUN())
if(!$.w9)k=A.anc(k)
o=$.dxj().q(k)
if(o!=null){w=o.b
k=w[1]
if(k==null){w=w[2]
w.toString
k=w}}n=$.dvK().q(k)
if(n!=null){w=n.b
u=w[1]
k=B.e(u)+" "+B.e(w[2])+", "+B.e(u)+" "+B.e(w[3])}m=$.dya().q(k)
if(m!=null){w=m.b[3]
w.toString
w=A.dH(A.di(w).a).length!==0}else w=!1
if(w){w=m.b
u=w[1]
t=w[3]
l=w[2]
l.toString
if(w[4]==null)w=l
else w=C.h.aq(A.bD(l)/2,2)
k=B.e(u)+", "+B.e(t)+" "+w}return k},
anc(b4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=new A.bTZ(),b3=$.dxJ().q(b4)
if(b3==null)b3=$.dxz().q(b4)
if(b3!=null){w=b3.b[1]
w.toString
w=A.dH(A.di(w).a).length!==0}else w=!1
if(w){w=b3.b
v=w[1]
v.toString
u=w[3]
u.toString
t=A.jc(v,u)
v=w[1]
v.toString
u=w[2]
u.toString
if(t<A.jc(v,u)){w=w[1]
w.toString
return b2.$2(w,t)}}s=$.dwc().q(b4)
if(s!=null){w=s.b[1]
w.toString
w=A.dH(A.di(w).a).length!==0}else w=!1
if(w){w=s.b
v=w[1]
u=v
u.toString
v=v
v.toString
w=w[2]
w.toString
return b2.$2(u,A.jc(v,w)/2)}r=$.dyj().q(b4)
if(r!=null){w=r.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jc(v,q)
w=w[3]
w.toString
return b2.$2(u,q/A.iy(w))}p=$.dxP().q(b4)
if(p!=null){w=p.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jc(v,q)
w=w[3]
w.toString
return b2.$2(u,q*(100-A.anb(w))/100)}o=$.dxR().q(b4)
if(o!=null){w=o.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jc(v,q)
w=w[3]
w.toString
return b2.$2(u,q*(100+A.anb(w))/100)}n=$.dvP().q(b4)
if(n!=null){w=n.b
v=w[2]
v.toString
v=A.bD(v)
u=w[1]
u.toString
t=v-A.bD(u)
if(t>0){w=w[3]
w.toString
return b2.$2(w,t)}}m=$.dwH().q(b4)
if(m!=null){w=m.b
v=w[1]
v.toString
v=A.bD(v)
u=w[3]
u.toString
t=v-A.bD(u)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}l=$.dxH().q(b4)
if(l!=null){w=l.b
v=w[3]
v.toString
t=A.bD(v)
v=t>0?t:A.anb(v)
u=w[1]
u.toString
w=w[2]
w.toString
w=v>=A.jc(u,w)}else w=!1
if(w){w=l.b
v=w[1]
u=v
u.toString
v=v
v.toString
w=w[2]
w.toString
return b2.$2(u,A.jc(v,w))}k=$.dyh().q(b4)
if(k!=null){w=k.b
return B.e(w[1])+" "+B.e(w[2])}j=$.dwA().q(b4)
if(j!=null){w=j.b
v=w[1]
v.toString
v=A.bD(v)
u=w[2]
u.toString
t=v-A.bD(u)
if(t>0){w=w[3]
w.toString
return b2.$2(w,t)}}i=$.dvR().q(b4)
if(i!=null){w=i.b
v=w[1]
v.toString
v=A.bD(v)
u=w[3]
u.toString
t=v-A.bD(u)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}h=$.dyc().q(b4)
if(h!=null){w=h.b
return B.e(w[1])+" "+B.e(w[2])}g=$.dwF().q(b4)
if(g!=null){w=g.b
return"refund from "+B.e(w[2])+" "+B.e(w[1])}f=$.dys().q(b4)
if(f!=null){w=f.b
v=w[2]
u=v
u.toString
v=v
v.toString
q=w[1]
q.toString
q=A.jc(v,q)
w=w[3]
w.toString
return b2.$2(u,q/A.iy(w))}e=$.dwq().q(b4)
if(e!=null){w=e.b
v=w[1]
v.toString
u=w[3]
u.toString
t=A.jc(v,u)
v=w[1]
v.toString
u=w[2]
u.toString
if(t<A.jc(v,u)){w=w[1]
w.toString
return b2.$2(w,t)}}d=$.dwG().q(b4)
if(d!=null){w=d.b
v=w[2]
u=v
u.toString
v=v
v.toString
w=w[1]
w.toString
return b2.$2(u,A.jc(v,w)/2)}a0=$.dxF().q(b4)
if(a0!=null){w=a0.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jc(v,q)
w=D.kn.h(0,w[3].toLowerCase())
w.toString
return b2.$2(u,q/w)}a1=$.dxs().q(b4)
if(a1!=null){w=a1.b
v=w[3]
v.toString
u=w[2]
u.toString
a2=A.jc(v,u)
u=w[3]
u.toString
w=w[1]
w.toString
return b2.$2(u,a2*(100-A.anb(w))/100)}a3=$.dxt().q(b4)
if(a3!=null){w=a3.b
v=w[2]
v.toString
u=w[3]
u.toString
a2=A.jc(v,u)
u=w[2]
u.toString
w=w[1]
w.toString
return b2.$2(u,a2*(100-A.anb(w))/100)}a4=$.dxp().q(b4)
if(a4!=null){w=a4.b
v=w[2]
v.toString
u=w[1]
u.toString
u=A.jc(v,u)
v=w[2]
v.toString
q=w[3]
q.toString
t=u-A.jc(v,q)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}for(w=$.dxK(),v=w.length,a5=0;a5<w.length;w.length===v||(0,B.p)(w),++a5){u=w[a5]
a6=u.a.q(b4)
if(a6==null)continue
a7=new A.bTY(a6)
q=a7.$1("n")
q.toString
a8=a7.$1("s")
a8.toString
a2=A.jc(q,a8)
if(a7.$1("v")==null)t=0
else{a8=a7.$1("v")
a8.toString
t=A.jc(q,a8)}if(a7.$1("k")==null)a9=0
else{a8=a7.$1("k")
a8.toString
b0=B.aX(a8,null)
a8=b0==null?D.VU.h(0,a8.toLowerCase()):b0
a9=a8==null?0:a8}switch(u.b){case"part":u=t<a2?t:0
break
case"minus":u=a2-t
break
case"half":u=a2/2
break
case"div":u=a9>1?a2/a9:0
break
case"frac":u=D.kn.h(0,a7.$1("f").toLowerCase())
u.toString
u=a2/u
break
case"was":u=t>a2?a2:0
break
default:u=t>a2&&D.ezU.j(0,t)?a2:0
break}if(u>0)return b2.$2(q,u)}b1=$.dxq().q(b4)
if(b1!=null){w=b1.b[4]
w.toString
w=A.dH(A.di(w).a).length===0}else w=!1
if(w){w=b1.b
v=w[1]
v.toString
u=w[2]
u.toString
u=A.jc(v,u)
v=w[1]
v.toString
q=w[3]
q.toString
t=u-A.jc(v,q)
if(t>0){w=w[1]
w.toString
return b2.$2(w,t)}}w=A.DS(b4)
return w==null?b4:w},
XK(d){var w,v,u,t,s=B.H(x.V)
for(w=B.b("\\d+(?:\\.\\d+)?",!1,!1).b6(0,d),w=new B.dE(w.a,w.b,w.c),v=x.d;w.k();){u=w.d
t=(u==null?v.a(u):u).b[0]
t.toString
s.D(0,B.cA(t))}return s},
bUW(d,e){var w,v,u,t,s,r,q=$.w9
$.cS2=$.w9=!0
w=d+" "+e
v=A.DF(w)
u=A.anc(v)
t=A.anc(A.DF(d))
s=A.anc(A.DF(e))
$.w9=q
$.cS2=!1
if(u!==v&&u!==t+" "+e)return!0
if(A.e0q(d,e))return!0
r=A.XK(w)
return r.Ny(A.XK(t))&&r.Ny(A.XK(s))&&!r.Ny(A.XK(u))},
anb(d){var w=B.aX(d,null)
if(w==null)w=D.dCF.h(0,d.toLowerCase())
return w==null?0:w},
jc(d,e){var w=A.bD(e),v=A.dH(A.di(d).a),u=B.b("^\\D*\\d{3,4}\\D*$",!1,!1)
return u.b.test(e)&&v.length!==0&&w>C.c.gG(v).e.b*12?w/100:w},
e_H(d){return A.dH(A.di(d).a).length!==0},
e_I(l0,l1,l2,l3,l4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1,i2,i3,i4,i5,i6,i7,i8,i9,j0,j1,j2,j3,j4,j5,j6,j7,j8,j9,k0,k1,k2,k3,k4=null,k5="same again",k6="delete that",k7="swap them",k8=$.cXr().q(l3),k9=k8==null?k4:k8.b[1]
if(k9!=null){k8=C.b.c0(k9,B.b("\\s*,\\s*(?:and )?|\\s+and\\s+",!1,!1))
w=B.y(k8).i("n<1>")
v=B.v(new B.n(k8,new A.bTJ(),w),w.i("u.E"))
if(v.length>1){u=B.c([],x.R)
for(k8=v.length,w=x.a,t=l2,s=0;s<v.length;v.length===k8||(0,B.p)(v),++s,t=q){r=l1.aT(C.j,"create a category "+v[s],l4)
q=B.v(t,w)
p=r.b
C.c.C(q,p)
C.c.C(u,p)}l0.bk=l0.aY=l0.bh=""
return new B.I(t,u,F.aJ)}}k8=B.c([],x.R)
for(w=J.aW(l2),q=w.gH(l2);q.k();){p=q.gu()
if(p.e)o=!(p.x!=null&&p.w!=null)&&!p.at
else o=!1
if(o)k8.push(p)}n=new A.bTX(l0,l2)
m=$.dxX().q(l3)
l=m==null?k4:l1.qL("move 1 to "+B.e(m.b[1]))
if(l!=null){q=w.aV(l2,new A.bTK())
k=B.aA(new B.n(q,new A.bTL(l),q.$ti.i("n<u.E>")))
if(k!=null){k8=m.b[2]
k8.toString
return n.$2(k,C.h.a7(A.bD(k8)*100))}}q=$.dwR()
if(q.b.test(l3)){j=B.aA(w.aV(l2,new A.bTN()))
if(j==null)return new B.I(l2,C.j,B.H(x.a))
j.e=!0
j.db=null
l0.bk=l0.aY=l0.bh=""
return new B.I(l2,C.j,B.aH([j],x.a))}i=B.aA(l2)
h=B.aA(l0.jx)
q=!1
if(i!=null)if(h!=null)if(i.e)if(h.e)if(w.gt(l2)===l0.jx.length)if(i.a===h.a){p=i.c
o=h.c
if(p!==o)if(o.length!==0){p=B.b("\\d",!0,!1)
o=l0.eD
if(!p.b.test(o)){q=$.dvC()
q=q.b.test(l3)}}}if(q){i.db=null
i.db=i.aR()
i.c=h.c
i.b=h.b
l0.bk=l0.aY=l0.bh=""
return new B.I(l2,C.j,B.aH([i],x.a))}g=B.aA(l2)
q=!1
if(g!=null){if(g.e)q=!(g.x!=null&&g.w!=null)
k=g}else k=k4
if(q){f=$.dwW().q(l3)
if(f==null)f=$.cXn().q(l3)
if(f!=null){q=k.a
p=f.b[1]
p.toString
p=Math.abs(q)>A.bD(p)*100
q=p}else q=!1
if(q)l0.bR="minus "+B.e(f.b[1])
q=$.dyE().q(l3)
e=q==null?k4:q.b[1]
if(e!=null){q=$.dyS()
p=k.c
q=q.b.test(p)}else q=!1
if(q)l0.bR="and water bill "+e}q=$.dvu().q(l3)
d=q==null?k4:q.b[1]
if(d!=null&&w.gaD(l2))l0.bR="make it "+d
q=$.dyu()
if(q.b.test(l3)){q=B.aA(l2)
q=(q==null?k4:q.z)==null}else q=!1
if(q)l0.bR="monthly"
a0=B.aA(l2)
q=!1
if(a0!=null){if(a0.e)q=!(a0.x!=null&&a0.w!=null)
k=a0}else k=k4
if(q){a1=$.dwl().q(l3)
q=$.dxM().q(l3)
a2=q==null?k4:q.b[1]
q=$.dvo().q(l3)
a3=q==null?k4:q.b[1]
a4=A.di(l3).a
if(a4.length===1&&C.c.gU(a4).a===D.Z){q=C.c.gU(a4).e
if((q==null?0:q)>=100){q=C.c.gU(a4).e
q.toString
a5=q}else{q=C.c.gU(a4).d
a5=q}}else a5=0
a6=$.dvw().q(l3)
q=$.dvY().q(l3)
if(q==null)a7=k4
else{q=q.b[1]
a7=q==null?k4:q.toLowerCase()}q=$.dxy()
if(q.b.test(l3))l0.bR="twice"
q=$.dxv()
if(q.b.test(l3))l0.bR=k5
q=$.dy4().q(l3)
a8=q==null?k4:q.b[1]
if(a8!=null)l0.bR="another "+a8
if(a1!=null){q=a1.b
p=q[1]
if(p==null){q=q[2]
q.toString}else q=p
a9=C.h.a7(A.bD(q)*100)
q=Math.abs(k.a)
if(a9<q)return n.$2(k,q+a9)}q=$.cXv().q(l3)
b0=q==null?k4:q.b[1]
if(b0!=null&&A.bD(b0)*100>Math.abs(k.a))l0.bR="make it "+b0
q=$.dy2().q(l3)
b1=q==null?k4:q.b[1]
if(b1!=null&&k.a<0&&A.bD(b1)*100<Math.abs(k.a))l0.bR="minus "+b1
q=$.dyn().q(l3)
b2=q==null?k4:q.b[1]
if(b2!=null)return n.$2(k,Math.abs(k.a)*A.iy(b2))
b3=$.dxT().q(l3)
if(b3!=null){k8=b3.b
w=k8[1]
w.toString
w=A.iy(w)
k8=k8[2]
k8.toString
a9=w*C.h.a7(A.bD(k8)*100)
return a9===Math.abs(k.a)?new B.I(l2,C.j,B.H(x.a)):n.$2(k,a9)}b4=$.dxZ().q(l3)
q=!1
if(b4!=null){p=b4.b
o=p[2]
o.toString
if(A.d5t(l1,o)){q=p[2]
q.toString
q=!C.b.ac(q,"saving")}b5=b4}else b5=k4
if(q){q=b5.b
l0.bR="another booking, "+B.e(q[2])+" "+B.e(q[1])}q=$.dyD().q(l3)
b6=q==null?k4:q.b[1]
if(b6!=null)l0.bR="delete "+b6
q=$.dxf().q(l3)
b7=q==null?k4:q.b[1]
if(b7!=null){q=A.d5t(l1,b7)
b8=b7}else{b8=k4
q=!1}if(q)l0.bR="put it under "+B.e(b8)
if(a2!=null&&A.bD(a2)*100<Math.abs(k.a))l0.bR="make it "+a2
if(a3!=null&&A.bD(a3)*150<Math.abs(k.a)){n.$2(k,C.h.a7(A.bD(a3)*100))
l0.bR="monthly"}q=!1
if(a6!=null)if(k.a>0){q=$.dwT()
p=l0.eD
q=q.b.test(p)&&!l0.n6}if(q){q=a6.b
l0.bR=B.e(q[1])+" gave me "+B.e(q[2])}if(C.e.S(a5,100)!==0){q=Math.abs(k.a)
q=C.e.S(q,100)===0&&C.e.a6(a5,100)===C.e.a6(q,100)}else q=!1
if(q)l0.bR="make it "+C.h.aq(a5/100,2)
q=$.dvA()
if(q.b.test(l3)&&w.gt(l2)>1&&l0.jx.length===0)l0.bR="put it together"
q=$.dxC().q(l3)
b9=q==null?k4:q.b[1]
if(b9!=null&&C.b.bN(k.c.toLowerCase()," bill")){k.db=null
k.db=k.aR()
k.c=A.l5(b9)
return new B.I(l2,C.j,B.aH([k],x.a))}if(!(a7!=null&&C.c.B(B.c(k.c.toLowerCase().split(" "),x.s),new A.bTO(a7)))){q=$.dwy()
q=q.b.test(l3)}else q=!0
if(q)return new B.I(l2,C.j,B.H(x.a))}c0=$.dye().q(l3)
if(c0!=null)l0.bR="scrap that, "+B.e(c0.b[1])
c1=$.cXp().q(l3)
if(c1!=null){q=c1.b
l0.bR=B.e(q[2])+" of that was "+B.e(q[1])}q=!1
if(w.gt(l2)>1)if(l0.jx.length===0){q=$.cXw().q(l3)
q=(q==null?k4:q.b[1])!=null}if(q)l0.bR="all "+B.e($.cXw().q(l3).b[1])
if(w.gaD(l2)){q=$.dvF()
q=q.b.test(l3)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dwJ().q(l3)
c2=q==null?k4:q.b[1]
if(c2!=null&&w.gaD(l2))l0.bR="no "+c2
q=$.dwa()
if(q.b.test(l3)){q=$.cXm()
p=l0.eD
q=!q.b.test(p)}else q=!1
if(q)l0.bR=k6
q=$.dxQ().q(l3)
c3=q==null?k4:q.b[1]
if(c3!=null){q=$.cXu()
p=l0.eD
q=q.b.test(p)}else q=!1
if(q)l0.bR=c3+" percent off"
q=$.cXu()
if(q.b.test(l3))return new B.I(l2,C.j,B.H(x.a))
c4=B.aA(l2)
if(c4!=null&&c4.e&&c4.x!=null&&c4.w!=null){q=$.dxA().q(l3)
c5=q==null?k4:q.b[1]
if(c5!=null)return n.$2(c4,C.h.a7(A.bD(c5)*100))
q=$.dxV().q(l3)
c6=q==null?k4:q.b[1]
if(c6!=null)return n.$2(c4,Math.abs(c4.a)+C.h.a7(A.bD(c6)*100))}if(k8.length===0)return k4
c7=C.c.gG(k8)
q=$.dw_()
if(q.b.test(l3)){q=B.c([],x.t)
for(p=B.b("\\d",!1,!1).b6(0,l3),p=new B.dE(p.a,p.b,p.c),o=x.d;p.k();){b5=p.d
c8=(b5==null?o.a(b5):b5).b[0]
c8.toString
q.push(B.ar(c8,k4))}if(B.bi(q,0,x.S).aL(0,new A.bTP(q)))return new B.I(l2,C.j,B.H(x.a))}q=$.dyC()
if(q.b.test(l3)&&k8.length>1){k=k8[k8.length-2]
c9=Math.abs(k.a)-Math.abs(c7.a)
if(c9>0)return n.$2(k,c9)}q=$.dxB()
p=l0.eD
if(q.b.test(p)){q=$.cUU()
q=q.b.test(l3)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dz8().q(l3)
d0=q==null?k4:q.b[1]
if(d0!=null&&C.h.a7(A.bD(d0)*100)===Math.abs(c7.a))return new B.I(l2,C.j,B.H(x.a))
q=$.dy0().q(l3)
d1=q==null?k4:q.b[1]
if(d1!=null)l0.bR="no it was "+d1
q=$.dvE().q(l3)
d2=q==null?k4:q.b[1]
if(d2!=null)l0.bR="put that in a new category "+d2
d3=$.dwC().q(l3)
if(d3!=null)if(d3.b[1]==null){q=B.b("already",!1,!1)
q=q.b.test(l3)}else q=!0
else q=!1
if(q)l0.bR=k6
d4=$.dyU().q(l3)
if(d4!=null){q=d4.b
d5=q[2]
if(d5==null){p=q[3]
p.toString
d5=p}d6=q[1]
if(d6==null){q=q[4]
q.toString
d6=q}if(A.bD(d5)*100<Math.abs(c7.a))l0.bR=d5+" of that was "+d6}q=$.dw8().q(l3)
d7=q==null?k4:q.b[1]
if(d7!=null){q=B.b("\\b(?:back|return|refund)",!1,!1)
q=q.b.test(l3)}else q=!1
if(q)l0.bR="minus "+d7
q=$.dvU().q(l3)
d8=q==null?k4:q.b[1]
if(d8!=null){q=B.b("^(?:that|it|this|the last one)$",!1,!1)
l0.bR=q.b.test(d8)?k6:"delete "+d8}if(c7===w.gG(l2))for(q=$.dx0(),s=0;s<31;++s){p=q[s]
d9=p.b
b5=p.a.q(l3)
if(b5==null)continue
q=b5.b
if(q.length-1>0){p=q[1]
p.toString}else p=""
p=B.fR(d9,"{1}",p,0)
if(q.length-1>1){q=q[2]
q.toString}else q=""
l0.bR=B.fR(p,"{2}",q,0)
break}q=$.dwO().q(l3)
e0=q==null?k4:q.b[1]
if(!(C.c.B($.dvS(),new A.bTQ(l3))&&l1.qL(l3)==null))q=e0!=null&&C.h.a7(A.bD(e0)*100)===Math.abs(c7.a)
else q=!0
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dwS()
if(!q.b.test(l3)){q=$.dz2()
if(q.b.test(l3)){q=$.dxN()
p=l0.eD
q=!q.b.test(p)}else q=!1}else q=!0
if(q)return new B.I(l2,C.j,B.H(x.a))
e1=$.dx5().q(l3)
e2=$.dyG().q(l3)
if(c7===w.gG(l2))q=(e1==null?e2:e1)!=null
else q=!1
if(q){if(e1!=null)e3=A.d5v(e1)
else{e2.toString
e3=1-A.d5v(e2)}if(e3>0&&e3<1)return n.$2(c7,C.h.a7(Math.abs(c7.a)*e3))}q=$.dxm().q(l3)
e4=q==null?k4:q.b[1]
if(e4!=null)l0.bR="add a note "+e4
q=$.dyb()
if(q.b.test(l3))l0.bR=k5
e5=new A.bTV(k8)
e6=$.dyv().q(l3)
e7=$.dwI().q(l0.eD)
q=!1
if(e6!=null)if(e7!=null){q=e6.b[1]
q.toString
q=C.h.a7(A.bD(q)*100)
p=e7.b[1]
p.toString
p=q*A.iy(p)===Math.abs(c7.a)
q=p}if(q)return new B.I(l2,C.j,B.H(x.a))
e8=$.dym().q(l3)
if(e8!=null){q=e8.b[1]
q.toString
a9=C.h.a7(A.bD(q)*100)
if(a9>0&&a9<Math.abs(c7.a))return n.$2(c7,a9)}e9=$.cXo().q(l3)
if(e9!=null){q=e9.b[1]
q.toString
q=e5.$1(q)!=null}else q=!1
if(q)l0.bR="delete "+B.e(e9.b[1])
f0=$.dwr().q(l3)
if(f0!=null){q=f0.b[1]
q.toString
q=e5.$1(q)!=null}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
f1=$.dw2().q(l3)
if(f1!=null){q=f1.b[1]
q.toString
f2=e5.$1(q)
if(f2!=null){f2.db=null
f2.db=f2.aR()
k8=f2.d
f2.d=B.an(B.L(k8),B.W(k8),B.ac(k8)-1,0,0,0,0)
l0.bk=l0.aY=l0.bh=""
return new B.I(l2,C.j,B.aH([f2],x.a))}}f3=$.dxb().q(l3)
if(f3!=null){q=f3.b
p=q[1]
p.toString
k=e5.$1(p)
p=q[3]
p.toString
a9=C.h.a7(A.bD(p)*100)
if(k!=null){p=k.a
q=q[2]
q.toString
q=Math.abs(p)===C.h.a7(A.bD(q)*100)}else q=!1
if(q)return n.$2(k,a9)}f4=$.dyx().q(l3)
if(f4!=null){q=f4.b
p=q[2]
p.toString
f5=new B.n(k8,new A.bTR(C.h.a7(A.bD(p)*100)),x.i)
if(f5.gt(0)===1){k8=f5.gU(0)
q=q[1]
q.toString
return n.$2(k8,C.h.a7(A.bD(q)*100))}}f6=$.dyW().q(l3)
if(f6!=null){q=f6.b
p=q[1]
p.toString
k=e5.$1(p)
if(k!=null){k8=q[2]
k8.toString
return n.$2(k,C.h.a7(A.bD(k8)*100))}}f7=$.dyH().q(l3)
if(f7!=null){q=f7.b
p=q[2]
p.toString
k=e5.$1(p)
if(k!=null){k8=k.a
q=q[1]
q.toString
return n.$2(k,Math.abs(k8)+C.h.a7(A.bD(q)*100))}}if(k8.length===2){q=$.dz_()
q=q.b.test(l3)}else q=!1
if(q)l0.bR=k7
f8=$.dw9().q(l3)
if(f8!=null){q=f8.b[1]
q.toString
q=e5.$1(q)!=null
b5=f8}else{b5=k4
q=!1}if(q)l0.bR="delete "+B.e(b5.b[1])
f9=$.dw7().q(l3)
q=!1
if(f9!=null){p=f9.b
o=p[1]
o.toString
if(e5.$1(o)!=null){q=p[2]
q.toString
q=A.dH(A.di(q).a).length!==0}b5=f9}else b5=k4
if(q){q=b5.b
l0.bR="delete "+B.e(q[1])+", "+B.e(q[2])}q=$.dz1().q(l3)
g0=q==null?k4:q.b[1]
q=c7.db
g1=q==null?k4:Math.abs(q.a)
if(g0!=null&&g1!=null&&C.h.a7(g1/2)===Math.abs(c7.a))return n.$2(c7,C.h.a7(g1/A.iy(g0)))
g2=B.a0(new B.n(k8,new A.bTS(),x.i))
if(g2!=null){q=$.dvq()
q=q.b.test(l3)}else q=!1
if(q){for(w=k8.length,s=0;s<w;++s){k=k8[s]
k.b=g2.b
k.f=g2.f
k.as=null
k.y=g2.y}l0.bk=l0.aY=l0.bh=""
return new B.I(l2,C.j,B.br(k8,x.a))}g3=$.dx9().q(l3)
if(g3!=null){q=g3.b
p=q[1]
p.toString
k=e5.$1(p)
if(k!=null){p=k.a
o=q[3]
o.toString
o=Math.abs(p)===C.h.a7(A.bD(o)*100)
p=o}else p=!1
if(p){k8=q[2]
k8.toString
return n.$2(k,C.h.a7(A.bD(k8)*100))}}g4=$.dxa().q(l3)
if(g4!=null){q=g4.b
p=q[1]
p.toString
g5=e5.$1(p)
if(g5!=null){k8=g5.a
q=q[2]
q.toString
return n.$2(g5,Math.abs(k8)+C.h.a7(A.bD(q)*100))}}g6=$.dyz().q(l3)
if(g6!=null){q=g6.b
p=q[2]
p.toString
g7=e5.$1(p)
p=q[4]
p.toString
g8=e5.$1(p)
if(g7!=null&&g8!=null&&g7!==g8){k8=q[1]
k8.toString
n.$2(g7,C.h.a7(A.bD(k8)*100))
q=q[3]
q.toString
n.$2(g8,C.h.a7(A.bD(q)*100))
return new B.I(l2,C.j,B.aH([g7,g8],x.a))}}g9=$.dx7().q(l3)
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
return new B.I(l2,C.j,B.aH([g7,g8],x.a))}}h0=$.dxi().q(l3)
if(h0!=null){q=h0.b
p=q[1]
if(p==null)p=q[2]
q=p==null?q[3]:p
q.toString
if(e5.$1(q)!=null)l0.bR=k8.length===1?k6:"delete "+q}if(k8.length>1){q=$.dvJ()
q=q.b.test(l3)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dyT().q(l3)
h1=q==null?k4:q.b[1]
if(h1!=null)if(k8.length===1&&e5.$1(h1)!=null)l0.bR=k6
if(k8.length>1){h2=$.dxk().q(l3)
q=h2==null
h3=q?k4:h2.b[1]
if(h3==null)h3=q?k4:h2.b[2]
if(h3!=null&&e5.$1(h3)!=null)l0.bR="delete "+h3
f=$.dwk().q(l3)
if(f!=null){q=f.b[1]
q.toString
q=e5.$1(q)!=null}else q=!1
if(q){q=f.b
l0.bR="everything except "+B.e(q[1])+" was "+B.e(q[2])}h4=$.dwn().q(l3)
if(h4!=null&&C.c.gE(k8).c.length!==0)l0.bR=(C.c.gE(k8).c+" and "+c7.c+" "+B.e(h4.b[1])).toLowerCase()}h5=$.dyZ().q(l3)
if(h5!=null){q=h5.b
p=q[1]
p.toString
h6=e5.$1(p)
if(h6!=null){p=q[2]
p.toString
p=A.dH(A.di(p).a).length!==0
k=h6}else{k=k4
p=!1}if(p){k.db=null
k.db=k.aR()
k8=q[2]
k8.toString
k.c=A.l5(k8)
l0.bk=l0.aY=l0.bh=""
return new B.I(l2,C.j,B.aH([k],x.a))}}b0=$.dx2().q(l3)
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
return n.$2(g7,Math.abs(k8)+Math.abs(q))}}h7=$.dyK().q(l3)
if(h7==null)h8=k4
else{q=h7.b
p=q[1]
if(p==null){q=q[2]
q.toString}else q=p
h8=e5.$1(q)}if(h8!=null)return n.$2(h8,Math.abs(h8.a)*2)
h9=$.dy1().q(l3)
if(h9==null)i0=k4
else{q=h9.b[1]
q.toString
i0=e5.$1(q)}if(i0!=null){i0.db=null
i0.db=i0.aR()
k8=h9.b[2]
k8.toString
i0.c=A.l5(k8)
l0.bk=l0.aY=l0.bh=""
return new B.I(l2,C.j,B.aH([i0],x.a))}if(c7===w.gG(l2)){i1=Math.abs(c7.a)
q=$.dze()
if(q.b.test(l3)&&i1>=1000)return n.$2(c7,C.e.a6(i1,10))
q=$.dzd()
if(q.b.test(l3))return n.$2(c7,i1*10)
q=$.dz6()
if(q.b.test(l3))return n.$2(c7,i1*2)
q=$.dza().q(l3)
d5=q==null?k4:q.b[1]
if(d5==null){q=$.dyl().q(l3)
d5=q==null?k4:q.b[1]}a9=d5==null?0:C.h.a7(A.bD(d5)*100)
if(a9>i1&&a9<=i1*2)return n.$2(c7,a9)}i2=$.dyV().q(l3)
if(i2!=null){q=i2.b
p=q[1]
p.toString
p=e5.$1(p)
p=p==null?k4:Math.abs(p.a)
q=q[2]
q.toString
q=p===C.h.a7(A.bD(q)*100)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dxg()
if(q.b.test(l3)){c7.db=null
c7.db=c7.aR()
c7.y=null
c7.Q=!1
c7.b=c7.as=null
l0.bk=l0.aY=l0.bh=""
return new B.I(l2,C.j,B.aH([c7],x.a))}i3=$.dvt().q(l3)
if(i3!=null){q=x.X
l=B.a0(new B.n(new B.hU(w.jf(l2,new A.bTT(),x.T),q),new A.bTU(i3),q.i("n<u.E>")))
if(l!=null)l0.bR=B.e(i3.b[1])+" in a new category "+l}q=$.dwx().q(l3)
i4=q==null?k4:q.b[1]
if(i4!=null){a9=C.h.a7(A.bD(i4)*100)
i1=Math.abs(c7.a)
if(a9>i1&&a9<=i1*3/2)return n.$2(c7,a9)}q=$.dvy().q(l3)
i5=q==null?k4:q.b[1]
if(i5!=null){q=$.cXm()
p=l0.eD
q=q.b.test(p)}else q=!1
if(q)l0.bR="delete "+i5
q=$.dxD()
if(q.b.test(l3)){q=B.b("\\bhalf\\b",!1,!1)
p=l0.eD
q=q.b.test(p)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dwL()
if(q.b.test(l3)&&k8.length>1)return new B.I(l2,C.j,B.H(x.a))
q=$.dx_().q(l3)
i6=q==null?k4:q.b[1]
if(i6!=null&&k8.length>1&&C.h.a7(A.bD(i6)*100)===C.c.cg(k8,0,new A.bTM(),x.S))return new B.I(l2,C.j,B.H(x.a))
q=$.dvs().q(l0.eD)
i7=q==null?k4:q.b[1]
if(i7!=null){q=$.dvz()
q=q.b.test(l3)}else q=!1
if(q)l0.bR=l3+" "+i7
q=$.dyA()
if(q.b.test(l3)&&k8.length>1)l0.bR=k7
k8=$.dvO().q(l3)
d6=k8==null?k4:k8.b[1]
if(d6!=null&&!c7.Q&&c7.y==null&&!C.b.ac(d6.toLowerCase(),"a ")){c7.db=null
c7.db=c7.aR()
c7.c=A.l5(d6)
l0.bk=l0.aY=l0.bh=""
return new B.I(l2,C.j,B.aH([c7],x.a))}k8=$.dw0().q(l3)
i8=k8==null?k4:k8.b[1]
if(i8!=null)l0.bR="that was "+(C.b.ac(i8,"the ")?"on ":"")+i8
k8=$.dw1()
if(k8.b.test(l3)){i9=c7.d
c7.db=null
c7.db=c7.aR()
c7.d=B.an(B.L(i9),B.W(i9),B.ac(i9)-1,0,0,0,0)
l0.bk=l0.aY=l0.bh=""
return new B.I(l2,C.j,B.aH([c7],x.a))}k8=$.dxU().q(l3)
j0=k8==null?k4:k8.b[1]
if(j0!=null)return n.$2(c7,Math.abs(c7.a)+C.h.a7(A.bD(j0)*100))
k8=$.dxI().q(l3)
k8=k8==null?k4:k8.b[1]
j1=A.iy(k8==null?"":k8)
if(j1>1)return n.$2(c7,Math.abs(c7.a)*j1)
k8=$.dz7()
if(k8.b.test(l3))return new B.I(l2,C.j,B.H(x.a))
k8=$.dwb()
if(k8.b.test(l3))l0.bR=k6
j2=$.dwU().q(l3)
if(j2!=null){k8=j2.b
q=k8[1]
l0.bR="minus "+B.e(q==null?k8[2]:q)}k8=$.dyf()
if(k8.b.test(l3))l0.bR="start over"
k8=$.dxG().q(l3)
j3=k8==null?k4:k8.b[1]
if(j3!=null){a9=C.h.a7(A.bD(j3)*100)
i1=Math.abs(c7.a)
if(C.e.S(i1,100)===0&&a9>i1&&a9<i1+100)return n.$2(c7,a9)}j4=$.dyd().q(l3)
k8=j4==null
j5=k8?k4:j4.b[1]
if(j5==null)j5=k8?k4:j4.b[2]
if(j5!=null)l0.bR="no it was "+j5
k8=$.dvp()
q=l0.eD
j6=k8.b.test(q)&&c7===w.gG(l2)?$.dyt().q(l3):k4
k8=$.dxO().q(l3)
if(k8==null)k8=j6
k8=k8==null?k4:k8.b[1]
j7=A.iy(k8==null?"":k8)
if(j7>1)return n.$2(c7,Math.abs(c7.a)*j7)
j8=$.dz9().q(l3)
if(j8!=null){k8=j8.b
w=k8[2]
if(w==null){k8=k8[3]
k8.toString}else k8=w
a9=C.h.a7(A.bD(k8)*100)
i1=Math.abs(c7.a)
if(a9>i1&&a9<i1*2)return n.$2(c7,a9)}j9=$.dxu().q(l3)
if(j9!=null){k8=j9.b
l0.bR="plus "+B.e(k8[1])+" "+B.e(k8[2])}k8=$.dwm()
if(k8.b.test(l3)){a9=l0.qt
return a9>Math.abs(c7.a)?n.$2(c7,a9):new B.I(l2,C.j,B.H(x.a))}if(c7.z!=null){k8=$.dxx()
k8=k8.b.test(l3)}else k8=!1
if(k8)l0.bR="not monthly"
if(c7.z==null)k0=k4
else{k8=$.dwv().q(l3)
k0=k8==null?k4:k8.b[1]}if(k0!=null)return n.$2(c7,C.h.a7(A.bD(k0)*100))
k8=$.dxh()
if(k8.b.test(l3))return new B.I(l2,C.j,B.H(x.a))
k8=$.dwg().q(l3)
if(k8==null)k1=k4
else{k8=k8.b[1]
k1=k8==null?k4:k8.toLowerCase()}if(k1!=null){switch(k1){case"third":k8=3
break
case"quarter":k8=4
break
default:k8=2
break}return n.$2(c7,C.h.a7(Math.abs(c7.a)/k8))}k8=$.dy8().q(l3)
k2=k8==null?k4:k8.b[1]
if(k2!=null&&A.dH(A.di(k2).a).length!==0)l0.bR=k2+" "+C.h.aq(Math.abs(c7.a)/100,2)
k3=$.dy9().q(l3)
if(k3!=null){k8=k3.b[1]
k8.toString
k8=A.dH(A.di(k8).a).length!==0}else k8=!1
if(k8){a9=C.h.aq(Math.abs(c7.a)/100,2)
k8=k3.b
w=k8[1]
k8=k8[2]==null?a9:C.h.aq(A.bD(a9)/2,2)
l0.bR=B.e(w)+" "+k8}return k4},
A(d){return B.b(d,!1,!1)},
iy(d){var w=B.aX(d,null)
if(w==null)w=D.VU.h(0,d.toLowerCase())
return w==null?0:w},
cRS(d,e,f){var w,v,u,t,s,r,q=d.length
if(q===0||q+e.length>200)return!1
q=$.dzJ()
if(q.b.test(e)){q=$.dzQ()
q=q.b.test(d)}else q=!1
if(q)return!1
q=$.dAJ()
if(q.b.test(e)){w=$.w9
$.w9=!0
v=A.anc(A.DF(d))
$.w9=w
q=!A.XK(d).Ny(A.XK(v))}else q=!1
if(q)return!1
q=C.b.W(d)
u=C.b.W(e)
t=q+" # "+u
if(f){s=$.dzL()
s=s.b.test(t)}else s=!1
if(s)return!0
if(C.c.B($.dAD(),new A.bVA(t))&&!A.e_Z(d,e))return!0
if(A.e_M(q,u))return!0
q=B.b("^\\W*(?:(?:i|we|and|but|then|so)\\W+)*(?:gave|paid|pay|handed|(?:got )?(?:another )?\\D?\\d\\S*(?: \\w+)? off|got \\D?\\d\\S* )",!1,!1)
if(!q.b.test(e)&&A.bUW(d,e))return!0
q=$.pD()
if(!q.b.test(e))return!1
q=$.dAk().q(d)
r=q==null?null:q.b[1]
if(r!=null){q=B.b("\\b(?:and|other|today|back|third|second|fourth)\\b",!1,!1)
q=q.b.test(r)&&A.dH(A.di(r).a).length!==0}else q=!1
return q},
e_Z(d,e){var w,v,u=$.dAE()
if(u.b.test(d)){u=B.b("[a-z] (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$",!1,!1)
u=!u.b.test(e)}else u=!0
if(u)return!1
w=A.dH(A.di(d).a)
v=A.dH(A.di(e).a)
return w.length!==0&&v.length!==0&&C.c.gE(C.c.gG(w).e.a)!==C.c.gE(C.c.gG(v).e.a)},
e_X(d,e,f,g,h){var w,v,u,t,s,r,q,p=C.b.F(h,B.b("\\btwice\\b",!1,!1),"2 times"),o=g.b,n=J.al(o)
if(n.gt(o)===1){w=$.cXD()
w=w.b.test(p)}else w=!1
if(w)d.bP=p
w=g.a
v=J.al(w)
if(v.gt(w)===f.length){u=$.dAM()
u=u.b.test(h)}else u=!1
if(u){u=B.bi(w,0,x.a)
t=B.F(u)
d.kE=new B.ed(new B.n(u,new A.bVJ(f),t.i("n<u.E>")),new A.bVK(),t.i("ed<u.E,l>")).cg(0,-1,new A.bVL(),x.S)}u=!1
if(n.ga2(o)){t=g.c
if(t.gt(t)===1){t=$.a1Y()
if(t.b.test(h)){u=$.pD()
u=!u.b.test(h)}}}if(u)d.vj=v.bJ(w,g.c.gU(0))
if(n.gt(o)===1){o=$.dzC()
o=o.b.test(h)}else o=!1
if(o)d.qq=!0
s=d.o7
d.o7=""
if(s.length!==0){d.qr=s
return}o=!0
if(f.length!==0)if(!d.fn)if(v.gt(w)===f.length){n=$.dAP()
if(!n.b.test(h)){o=$.avX()
o=o.b.test(h)||!e.eS(h)}}if(o)return
o=B.c([],x.t)
for(n=B.bi(w,0,x.a),u=J.Z(n.a),n=n.b,t=new B.bL(u,n);t.k();){r=t.c
r=r>=0?new B.d(n+r,u.gu()):B.a2(B.aT())
q=r.a
if(!A.AJ(r.b,f[q]))o.push(q)}n=o.length
if(n>1)return
n=n!==0&&f[C.c.gU(o)].c.length!==0&&v.h(w,C.c.gU(o)).c!==f[C.c.gU(o)].c&&v.h(w,C.c.gU(o)).a===f[C.c.gU(o)].a
d.iV=n
if(o.length!==0&&!n)return
d.qr=h
d.mr=f},
e_U(d,e,f){var w,v,u,t,s,r,q,p,o,n,m=null,l=d.e9.length===0?m:$.dAO().q(f)
if(l!=null){w=l.b
d.bR=B.e(w[1])+"."+B.e(w[2])}w=$.a1Y()
if(w.b.test(f))return!1
v=$.dzx().q(f)
u=$.dzw().q(f)
w=v==null
t=w?m:v.b[1]
if(t==null)t=u==null?m:u.b[2]
if(t!=null){w=w?m:v.b[2]
if(w==null){w=u.b[1]
w.toString}s=A.cOZ(e,w)
if(s.length<2)return!1
w=B.c([],x.s)
for(r=s.length,q=t+" ",p=0;p<s.length;s.length===r||(0,B.p)(s),++p)w.push(q+s[p])
d.e9=w
d.bk=d.aY=d.bh=""
return!0}w=$.cXx().q(f)
o=w==null?m:w.b[1]
if(o==null||!e.eS(o))return!1
n=C.b.F(d.bh,". ","")
if(d.e9.length===0&&n.length===0)return!1
w=B.c([],x.s)
r=d.e9
if(r.length===0)w.push(n)
else C.c.C(w,r)
w.push(o)
s=A.cOZ(e,C.c.a9(w," and "))
if(s.length<2)return!1
d.e9=s
d.bk=d.aY=d.bh=""
return!0},
DG(d,e){var w,v=A.di(e).a,u=B.a0(new B.n(v,new A.bV_(),B.y(v).i("n<1>")))
if(u==null)return 0
if(u.f)return u.d
w=u.e
if(w==null)w=0
if(w>99){v=Math.abs(d.a)
v=Math.abs(w-v)<Math.abs(w*100-v)}else v=!1
return v?w:w*100},
e_P(d5,d6,d7,d8,d9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3=null,d4=$.dzK().q(d8)
if((d4==null?d3:d4.b[5])!=null){w=new A.bVl()
v=d4.b
u=v[1]
u.toString
u=w.$1(u)
t=v[3]
t.toString
s=u-w.$1(t)
if(s>0){d5.bR=B.e(v[5])+" "+C.h.aq(s,2)
return d3}}r=d5.vi
q=d5.tb
p=d5.tc
d5.vi=null
d5.tb=!1
d5.tc=""
w=J.aW(d7)
o=B.aA(w.aV(d7,new A.bV2()))
if(o==null)return d3
if(r!=null&&r.a<w.gt(d7)){v=$.dA9()
if(v.b.test(d8)){n=w.h(d7,r.a)
n.bp(r.b)
d5.bk=d5.aY=d5.bh=""
return new B.I(d7,C.j,B.aH([n],x.a))}v=$.dAZ()
if(v.b.test(d8))return new B.I(d7,C.j,B.H(x.a))}m=$.dB_().q(d8)
if(m==null)m=$.dAG().q(d8)
l=$.dA_().q(d8)
k=m==null?l:m
if(k!=null){j=Math.abs(o.a)
v=k.b[1]
v.toString
s=A.DG(o,v)
if(s===j)return new B.I(d7,C.j,B.H(x.a))
if(s>0&&Math.abs(s-j)*2<=j){if(l!=null)d5.vi=new B.d(w.bJ(d7,o),j)
o.db=null
o.db=o.aR()
o.bp(s)
d5.bk=d5.aY=d5.bh=""
return new B.I(d7,C.j,B.aH([o],x.a))}}if(q){v=$.dzN()
v=v.b.test(d8)}else v=!1
if(v){d5.tb=!0
return new B.I(d7,C.j,B.H(x.a))}i=$.dzS().q(d8)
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
s=A.DG(o,v)}v=B.b("\\b(?:them|him|her|with|over|handed)\\b",!1,!1)
g=v.b.test(d8)
v=o.a
u=g?1:1.35
if(s>Math.abs(v)*u&&C.e.S(s,500)===0){d5.tb=!0
d5.qt=s
d5.bk=d5.aY=d5.bh=""
return new B.I(d7,C.j,B.H(x.a))}}f=d5.lE
v=!1
if(f!=null)if(d5.fA.length!==0)if(f<w.gt(d7))if(C.c.aL(d5.fA,new A.bV3(d7))){v=$.cXE()
v=v.b.test(d8)}if(v){n=w.h(d7,f)
v=B.c([],x.R)
for(u=d5.fA,t=u.length,e=0;e<u.length;u.length===t||(0,B.p)(u),++e)v.push(w.h(d7,u[e]))
n.bp(C.c.cg(v,Math.abs(n.a),new A.bV4(),x.S))
for(w=v.length,e=0;e<w;++e){d=v[e]
d.db=null
d.e=!1}d5.fA=B.c([],x.t)
d5.lE=null
d5.n6=!1
d5.bk=d5.aY=d5.bh=""
w=B.aH([n],x.a)
w.C(0,v)
return new B.I(d7,C.j,w)}a0=d5.vj
a1=d5.ms
a2=d5.kF
d5.vj=-1
d5.ms=!1
d5.kF=""
a3=$.dA5().q(d8)
if(a3!=null&&o===w.gG(d7)&&o.c.toLowerCase()===a3.b[1].toLowerCase()){v=a3.b[2]
v.toString
s=A.DG(o,v)
j=Math.abs(o.a)
if(s!==j&&Math.abs(s-j)*5<=j){o.db=null
o.db=o.aR()
o.bp(s)
d5.bk=d5.aY=d5.bh=""
return new B.I(d7,C.j,B.aH([o],x.a))}}a4=d5.eg
d5.eg=""
if(a4.length!==0){s=$.cNp().q(d8)
if(s!=null){v=s.b[1]
v.toString
v=A.DG(o,v)<Math.abs(o.a)}else v=!1
if(v){d5.bk=d5.aY=d5.bh=""
d5.bR=B.e(s.b[1])+" of that was "+a4
return d3}}v=$.dAS().q(d8)
a5=v==null?d3:v.b[1]
if(a5!=null&&d6.eS(a5)){d5.eg=a5
return new B.I(d7,C.j,B.H(x.a))}a6=d5.bP
d5.bP=""
a7=a6.length===0?d3:$.dA8().q(d8)
if(a7!=null){v=$.cXD().q(a6).b
u=v.index
v=v[1].length
t=a7.b[1]
t.toString
a8=C.b.df(a6,u,u+v,t)
s=E.oJ(d6.aT(C.j,a8,d9).b)
if(s!=null){o.db=null
o.db=o.aR()
o.bp(Math.abs(s.a))
d5.bP=a8
d5.bk=d5.aY=d5.bh=""
return new B.I(d7,C.j,B.aH([o],x.a))}}a9=$.dzr().q(d8)
if(a9!=null){v=a9.b
u=v[2]
u.toString
b0=d6.v4(u,"")
b1=v[1].toLowerCase()
if(b0!=null&&w.B(d7,new A.bVd(b1))){v=B.c([],x.R)
for(w=w.gH(d7);w.k();){u=w.gu()
if(u.e)t=!(u.x!=null&&u.w!=null)&&!u.at&&u.c.toLowerCase()!==b1
else t=!1
if(t)v.push(u)}for(w=v.length,e=0;e<v.length;v.length===w||(0,B.p)(v),++e){n=v[e]
n.db=null
n.db=n.aR()
n.b=b0
n.y=null
n.f=n.Q=!1
n.as=null}d5.bk=d5.aY=d5.bh=""
return new B.I(d7,C.j,B.br(v,x.a))}}v=$.dzu()
if(v.b.test(d8)){d5.ms=!0
return new B.I(d7,C.j,B.H(x.a))}if(a1){v=$.dAh()
v=v.b.test(d8)}else v=!1
if(v)return new B.I(d7,C.j,B.H(x.a))
b2=$.dzf().q(d8)
if(b2!=null){v=b2.b[1]
v.toString
s=A.DG(o,v)
b3=Math.abs(o.a)
if(s>0&&s<b3&&C.e.S(b3,s)===0&&C.e.f0(b3,s)<32)return new B.I(d7,C.j,B.H(x.a))}b4=$.dAQ().q(d8)
if(b4!=null)d5.bR="rounded up to "+B.e(b4.b[1])
b5=new A.bV0(d7)
b6=new A.bV1(d5,d7)
if(a0<0||a0>=w.gt(d7))b7=d3
else{v=$.dzl().q(d8)
b7=v==null?d3:v.b[1]}if(b7!=null){v=B.a0(d6.aT(C.j,"lunch 1 "+b7,d9).b)
b8=v==null?d3:v.d
if(b8!=null)return b6.$2(B.c([w.h(d7,a0)],x.R),new A.bVe(b8))}b9=$.dA1().q(d8)
if(b9!=null){c0=w.aV(d7,new A.bVf()).gt(0)
if(c0!==2)v=c0>2&&b9.b[1]!=="two"
else v=!0
if(v){d5.bk=d5.aY=d5.bh=""
return d6.aT(d7,"put them together",d9)}}v=p.length!==0
if(v){c1=$.dAr().q(d8)
if(c1==null)b0=d3
else{u=c1.b[2]
u.toString
b0=d6.v4(C.b.F(u,B.b("^ (?:in|into|under|to) (?:the )?",!1,!1),""),"")}if(b0!=null)return b6.$2(b5.$1(p),new A.bVg(b0))
u=$.cXy()
if(u.b.test(d8))return b6.$2(b5.$1(p),new A.bVh())}u=$.dAy()
if(u.b.test(d8)){if(v)c2=b5.$1(p)
else{v=d5.n7
if(v.length===0){v=B.c([],x.R)
c2=v}else{v=A.d5z(v)
u=B.y(v).i("jL<1,aK>")
v=B.v(new B.jL(v,b5,u),u.i("u.E"))
c2=v}}if(J.aD(c2)!==0){d5.n7=""
return b6.$2(c2,new A.bVi())}}v=$.a1Y()
u=!1
if(!v.b.test(d8)){v=$.dzI()
if(v.b.test(d8)){v=$.dAi()
if(!v.b.test(d8))if(d6.eS(d8)){v=$.dAK()
v=v.b.test(d8)}else v=!0
else v=u}else v=u}else v=u
if(v)return new B.I(d7,C.j,B.H(x.a))
c3=d5.dZ
d5.dZ=!1
if(c3){v=$.pD()
v=v.b.test(d8)}else v=!1
if(v){s=$.cNp().q(d8)
if(s!=null){v=s.b[1]
v.toString
c0=A.DG(o,v)
if(c0>0)return b6.$2(B.c([o],x.R),new A.bVj(c0))}}v=$.dAT()
if(v.b.test(d8)){d5.dZ=!0
return new B.I(d7,C.j,B.H(x.a))}c4=new A.bVm()
v=o.db
j=v==null?d3:Math.abs(v.a)
v=$.dzB().b
if(v.test(d8)&&j!=null&&j!==Math.abs(o.a)&&J.q(c4.$1(j),c4.$1(Math.abs(o.a))))return new B.I(d7,C.j,B.H(x.a))
if(v.test(d8)){d5.dZ=!0
c0=Math.abs(o.a)
f=C.e.a6(c0,100)
if(f<11||f>99||C.e.S(f,10)===0||C.e.S(f,11)===0)return new B.I(d7,C.j,B.H(x.a))
return b6.$2(B.c([o],x.R),new A.bVk(f,c0))}v=$.dzp()
if(v.b.test(d8))return b6.$2(B.c([o],x.R),new A.bV5())
c5=$.dAa().q(d8)
if(c5!=null){v=c5.b[1]
v.toString
v=d6.v4(v,"")==o.b}else v=!1
if(v){v=c5.b[2]
v.toString
b0=d6.v4(v,"")
v=b0==null
if(!v&&b0!==o.b)return b6.$2(B.c([o],x.R),new A.bV6(b0))
if(v)return b6.$2(B.c([o],x.R),new A.bV7(c5))}v=$.dAm()
if(v.b.test(d8)){v=B.c([],x.R)
for(w=w.gH(d7);w.k();){u=w.gu()
if(u.e)t=!(u.x!=null&&u.w!=null)&&!u.at
else t=!1
if(t)v.push(u)}return b6.$2(v,new A.bV8())}c6=$.dAz().q(d8)
v=B.c([],x.R)
for(u=w.gH(d7);u.k();){t=u.gu()
if(t.e)c7=!(t.x!=null&&t.w!=null)&&!t.at
else c7=!1
if(c7)v.push(t)}u=!1
if(c6!=null)if(v.length===2)if(C.c.aL(v,new A.bV9())){u=v[0]
t=u.c
c7=v[1]
u=t!==c7.c&&Math.abs(u.a)!==Math.abs(c7.a)}if(u){u=v[0].a
t=v[1].a
c7=c6.b
n=v[Math.abs(u)>Math.abs(t)===(c7[1]!=null)?0:1]
d8=C.b.df(d8,c7.index,c6.gbq(),"the "+n.c)
d5.bR=d8}c8=$.dAV().q(d8)
if(c8!=null){n=B.aA(w.aV(d7,new A.bVa(c8)))
if(n!=null){d8=C.b.df(d8,c8.b.index,c8.gbq(),"the "+n.c)
d5.bR=d8}}v=$.dzH().q(d8)
if(v==null)c9=d3
else{v=v.b[1]
c9=v==null?d3:v.toLowerCase()}if(c9!=null){d0=w.dw(d7,new A.bVb(c9))
v=B.c([],x.s)
u=w.dN(d7,d0<0?w.gt(d7):d0)
t=u.$ti
u=new B.b1(u,u.gt(0),t.i("b1<aN.E>"))
t=t.i("aN.E")
while(u.k()){c7=u.d
if(c7==null)c7=t.a(c7)
if(c7.e&&c7.c.length!==0)v.push(c7.c)}if(v.length===1)d5.tc=C.c.gU(v).toLowerCase()
if(v.length>1)d5.n7=C.c.a9(v," and ")
if(v.length!==0)return new B.I(d7,C.j,B.H(x.a))}d1=w.gt(d7)<2?d3:$.dAg().q(d8)
if(d1!=null){w=d1.b[1]
w.toString
d5.kF=w
return new B.I(d7,C.j,B.H(x.a))}v=$.dAf().q(d8)
if(v==null)d2=d3
else{v=v.b[1]
d2=v==null?d3:v.toLowerCase()}if(d2!=null&&w.B(d7,new A.bVc(d2))){if(a2.length!==0){d5.bR="the "+d2+" "+a2
return d3}d5.tc=d2}return d3},
e_Y(c6,c7,c8,c9,d0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=null,c5=$.dA7()
if(c5.b.test(c9))c6.bR="new category"
w=A.e_I(c6,c7,c8,c9,d0)
if(w!=null)return w
c5=x.R
v=B.c([],c5)
for(u=J.aW(c8),t=u.gH(c8);t.k();){s=t.gu()
if(s.e)r=!(s.x!=null&&s.w!=null)&&!s.at
else r=!1
if(r)v.push(s)}q=new A.bVO(v)
if(v.length!==0){p=$.dzP().q(c9)
if(p!=null){t=p.b
s=t[1]
o=("all "+B.e(s==null?t[2]:s)).toLowerCase()}else{t=$.dzO().q(c9)
if(t==null)o=c4
else{t=t.b[1]
t=t==null?c4:t.toLowerCase()
o=t}}if(o!=null){n=o==="both"?2:A.iy(C.c.gG(o.split(" ")))
m=n===0?v:B.bd(v,v.length-n,c4,x.a)
if(n<=v.length&&J.aD(m)>1){for(c5=J.Z(m);c5.k();){v=c5.gu()
v.db=null
v.db=v.aR()
u=v.a
t=Math.abs(C.h.a7(Math.abs(u)/2))
v.a=u<0?-t:t}c6.bk=c6.aY=c6.bh=""
return new B.I(c8,C.j,B.br(m,x.a))}}l=$.dzv().q(c9)
t=l==null
k=t?c4:l.b[1]
if(k==null)k=t?c4:l.b[2]
if(k!=null&&q.$1(k))c6.bR=k+" was "+B.e(l.b[3])
t=$.dzV().q(c9)
j=t==null?c4:t.b[1]
if(j!=null)c6.bR="that was "+C.c.gG(j.split(" "))+"'s treat"
i=$.dAd().q(c9)
if(i!=null){t=i.b
s=t[1]
s.toString
if(q.$1(s))c6.bR="delete "+B.e(t[1])
else{s=B.b("^(?:it|that|this)$",!1,!1)
r=t[1]
r.toString
if(s.b.test(r))c6.bR="that was "+B.e(t[2])+"'s treat"}}h=$.dA0().q(c9)
if(h!=null){t=h.b[2]
t.toString
t=q.$1(t)}else t=!1
if(t){t=h.b
c6.bR="I meant "+B.e(t[1])+" instead of "+B.e(t[2])}t=$.dzZ().q(c9)
g=t==null?c4:t.b[1]
if(g!=null)c6.bR="no it was "+g
f=$.dAn().q(c9)
t=f==null
e=t?c4:f.b[1]
if(e==null)e=t?c4:f.b[2]
if(e!=null&&q.$1(e))c6.bR="delete "+e
t=$.dzm().q(c9)
d=t==null?c4:t.b[1]
t=$.dAv().q(c6.eD)
a0=t==null?c4:t.b[1]
if(d!=null&&a0!=null)c6.bR=a0+" "+d
a1=C.c.gG(v)
a2=$.dAB().q(c9)
if(a2!=null&&a1===u.gG(c8)){v=a2.b[1]
v.toString
a3=A.DG(a1,v)
a4=Math.abs(a1.a)
if(a4>0&&a3>a4&&C.e.S(a3,a4)===0&&a3<=a4*6){a1.db=null
a1.db=a1.aR()
a1.bp(a3)
c6.bk=c6.aY=c6.bh=""
return new B.I(c8,C.j,B.aH([a1],x.a))}}}a5=B.aA(c8)
v=!1
if(a5!=null)if(a5.e)if(a5.at)if(a5.y!=null){v=$.dA4()
v=v.b.test(c9)}if(v){a1=E.oJ(c7.aT(C.j,c9,d0).b)
if(a1!=null)v=!(a1.x!=null&&a1.w!=null)&&a1.b==null&&a1.y==null&&a1.c.length!==0
else v=!1
if(v){a1.y=a5.y
c6.bk=c6.aY=c6.bh=""
v=B.v(u.fO(c8,u.gt(c8)-1),x.a)
v.push(a1)
return new B.I(v,B.c([a1],c5),F.aJ)}}if(u.ga2(c8)){v=$.cXG()
v=v.b.test(c9)}else v=!1
if(v)return new B.I(c8,C.j,B.H(x.a))
v=$.cXG().q(c9)
if(v==null)a6=c4
else{v=v.b[1]
a6=v==null?c4:v.toLowerCase()}if(a6!=null&&u.B(c8,new A.bVM(a6)))c6.bR="delete "+a6
a7=c6.qs
c6.qs=-1
v=!1
if(a7>=0)if(a7<u.gt(c8)){v=$.pD()
v=v.b.test(c9)}if(v){a1=u.h(c8,a7)
a3=c7.aT(C.j,"lunch "+c9,d0).b
v=J.al(a3)
if(v.gt(a3)===1){a1.bp(Math.abs(v.gU(a3).a))
c6.bk=c6.aY=c6.bh=""
return new B.I(c8,C.j,B.aH([a1],x.a))}}a8=$.dAL().q(c9)
if(a8!=null)c6.bR="the "+B.e(a8.b[1])+" one is wrong"
a9=$.dzs().q(c9)
if(a9!=null){v=a9.b
if(v[4]==null){t=v[3]
t.toString
b0=t}else{t=v[3]
t.toString
t=B.da(t)
b0=C.h.aq((t==null?0:t)/100,2)}t=B.b("increase|raise",!1,!1)
s=v[1]
s.toString
if(t.b.test(s)){v=v[2]
if(v==null)v="that"
v="add "+b0+" to "+v}else{v=v[2]
if(v==null)v="that"
v="take "+b0+" off "+v}c6.bR=v}b1=c6.lG
c6.lG=C.pp
v=$.dAU()
if(v.b.test(c9)){v=B.c([],x.u)
for(t=u.gH(c8);t.k();)v.push(t.gu().e)
c6.lG=v}v=$.dzq().q(c9)
if(v==null)b2=c4
else{v=v.b[1]
b2=v==null?c4:v.toLowerCase()}if(b1.length===u.gt(c8)&&b2!=null){v=x.a
t=B.H(v)
for(v=B.bi(c8,0,v),s=J.Z(v.a),v=v.b,r=new B.bL(s,v);r.k();){b3=r.c
b3=b3>=0?new B.d(v+b3,s.gu()):B.a2(B.aT())
a1=b3.b
if(b1[b3.a]&&!a1.e&&a1.c.toLowerCase()===b2)t.D(0,a1)}for(v=B.c1(t,t.r,t.$ti.c),s=v.$ti.c;v.k();){r=v.d
if(r==null)r=s.a(r)
r.e=!0
r.db=null}if(t.a!==0){c6.bk=c6.aY=c6.bh=""
return new B.I(c8,C.j,t)}}b4=B.aA(u.aV(c8,new A.bVN()))
v=$.dAw().q(c9)
if(v==null)v=$.dzA().q(c9)
b5=v==null?c4:v.b[1]
b6=$.dzR().q(c9)
v=b4==null
if(!v&&b6!=null){t=b6.b
s=t[1]
s.toString
b7=c7.v4(s,"")
s=t[2]
s.toString
b8=c7.v4(s,"")
s=b7==null
if(!((!s||b8!=null)&&b7!=b8)){r=!1
if(s)if(b8==null){b3=t[1]
b3.toString
if(c7.eS(b3)){r=t[2]
r.toString
r=c7.eS(r)}}}else r=!0
if(r){o=Math.abs(b4.a)
b9=C.e.a6(o,2)
c0=b4.aR()
c0.db=null
c0.bp(b9)
v=b8==null
if(v){u=t[2]
u.toString
u=A.l5(u)}else u=""
c0.c=u
if(v)c0.b=null
else c0.fv(b8)
b4.db=null
b4.db=b4.aR()
b4.bp(o-b9)
if(s){b4.b=null
v=t[1]
v.toString
b4.c=A.l5(v)}else b4.fv(b7)
c6.bk=c6.aY=c6.bh=""
v=x.a
u=B.v(c8,v)
u.push(c0)
return new B.I(u,B.c([c0],c5),B.aH([b4],v))}}t=b5==null
if(t){s=$.dzj().q(c9)
c1=s==null?c4:s.b[1]}else c1=b5
if(c1!=null)v=!t&&v
else v=!0
if(v)return c4
v=B.a0(c7.aT(C.j,"lunch 1 on "+c1,d0).b)
c2=v==null?c4:v.d
if(c2==null)return c4
if(!t){a1=b4.aR()
a1.db=null
a1.d=c2
c6.bk=c6.aY=c6.bh=""
c6.qs=u.gt(c8)
v=x.a
u=B.v(c8,v)
u.push(a1)
return new B.I(u,B.c([a1],c5),B.H(v))}c5=B.c([],c5)
for(v=u.gH(c8);v.k();){u=v.gu()
if(u.e){t=u.d
t=B.L(t)===B.L(c2)&&B.W(t)===B.W(c2)&&B.ac(t)===B.ac(c2)}else t=!1
if(t)c5.push(u)}for(v=c5.length,c3=0;c3<c5.length;c5.length===v||(0,B.p)(c5),++c3){a1=c5[c3]
a1.db=null
a1.db=a1.aR()
a1.e=!1}c6.bk=c6.aY=c6.bh=""
return new B.I(c8,C.j,B.br(c5,x.a))},
e_W(d,a0,a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null
d.bR=C.b.v(a2,B.b("\\b(delete|remove) (?:all|everything) (?:but|apart from|besides)\\b",!1,!1),new A.bVF())
w=$.dzo()
if(w.b.test(a2)){w=$.cXE()
w=!w.b.test(a2)}else w=!1
if(!w)if(J.dm(a1)){w=$.dzn()
w=w.b.test(a2)}else w=!1
else w=!0
if(w)return new B.I(a1,C.j,B.H(x.a))
w=$.cMF()
if(w.b.test(a2))return d.e9.length===0?e:new B.I(a1,C.j,B.H(x.a))
w=J.aW(a1)
v=!1
if(w.B(a1,new A.bVG())){u=B.b("[$\xa3\u20ac]",!1,!1)
if(!u.b.test(a2)){u=$.dzt()
if(u.b.test(a2)){v=B.b("\\bfloor\\W*$",!1,!1)
v=v.b.test(a2)||!C.c.B(A.dH(A.di(a2).a),new A.bVH())}}}if(v)return new B.I(a1,C.j,B.H(x.a))
t=A.e_P(d,a0,a1,a2,a3)
if(t!=null)return t
a2=d.bR
s=d.lg
d.lg=""
if(s.length!==0){v=B.b("^\\W*[a-z]",!1,!1)
v=v.b.test(a2)}else v=!1
if(v){d.bR="of that "+s+" "+a2
return e}r=$.dzD().q(a2)
if(r!=null){w=r.b
v=w[2]
v.toString
d.lg=v
w=w[1]
w.toString
d.bR=w
return e}if(A.e_U(d,a0,a2))return new B.I(a1,C.j,B.H(x.a))
q=A.e_Y(d,a0,a1,a2,a3)
if(q!=null)return q
p=d.n9
v=$.dzE()
d.n9=v.b.test(a2)
if(p){v=$.dAe()
v=v.b.test(a2)}else v=!1
if(v)return new B.I(a1,C.j,B.H(x.a))
v=w.aV(a1,new A.bVI())
o=B.v(v,v.$ti.i("u.E"))
n=B.aA(o)
m=d.dR
v=$.dzz()
d.dR=v.b.test(a2)
l=d.o8
v=$.dzi().q(a2)
v=v==null?e:v.b[1]
d.o8=v==null?"":v
k=d.kE
d.kE=-1
j=$.dAj().q(a2)
if(j!=null&&k>=0&&k<w.gt(a1)){i=w.h(a1,k)
h=Math.abs(i.a)
switch(j.b[1].toLowerCase()){case"third":w=3
break
case"quarter":w=4
break
default:w=2
break}i.e=!0
i.db=null
i.bp(h-C.h.a7(h/w))
d.bk=d.aY=d.bh=""
return new B.I(a1,C.j,B.aH([i],x.a))}w=n!=null
if(w){g=l.length===0?e:$.dzh().q(a2)
if(g!=null)d.bR="no, "+B.e(g.b[1])+" "+l+" ago"
v=$.dAY()
if(!v.b.test(a2)){v=$.dAx()
v=v.b.test(a2)}else v=!0
if(v){d.bk=d.aY=d.bh=""
return new B.I(a1,C.j,B.H(x.a))}v=$.dAX()
if(v.b.test(a2))d.bR="add a note"
f=m?$.dzy().q(a2):e
if(f!=null)d.bR="no, on the "+B.e(f.b[1])}v=A.e_T(d,a0,a1,a2,a3)
if(v==null)v=A.e_Q(d,a0,a1,a2,a3)
if(v==null)v=A.e_O(d,a0,a1,o,a2,a3)
if(v==null)v=A.e_R(d,a0,a1,a2,a3)
if(v==null){if(w)w=n.x!=null&&n.w!=null
else w=!0
w=w?e:A.e_S(d,a0,a1,n,a2,a3)}else w=v
return w},
e_Q(d,e,a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=d.kf
d.kf=null
w=d.qr
d.qr=""
v=$.dAu()
if(v.b.test(a1)){d.kf=D.dWS
d.bk=d.aY=d.bh=""
return new B.I(a0,C.j,B.H(x.a))}v=J.al(a0)
if(v.ga2(a0)&&f==null)return g
u=f!=null
if(u){t=$.dAW()
t=t.b.test(a1)}else t=!1
if(t){d.kf=f
return new B.I(a0,C.j,B.H(x.a))}if(u){s=f.a
w=f.b
v=$.cXz()
if(v.b.test(a1)){v=e.aT(C.j,w+" "+a1+" "+s,a2).b
if(J.dg(v)){d.bk=d.aY=d.bh=""
u=x.a
t=B.v(a0,u)
C.c.C(t,v)
return new B.I(t,v,B.H(u))}return g}v=$.cNo().q(a1)
r=v==null?g:v.b[1]
if(r==null)r=a1
v=$.cUS()
u=!0
if(!v.b.test("and "+r)){v=$.cXA()
if(!v.b.test(r)){v=B.b("^\\W*on the (?:\\d+(?:st|nd|rd|th)|first|second|third|fourth|fifth|tenth|fifteenth|twentieth|last(?: day)?)\\W*$",!1,!1)
v=v.b.test(r)}else v=u}else v=u
if(v){d.kf=new B.d(s+" "+r,w)
return new B.I(a0,C.j,B.H(x.a))}v=$.cXF().q(r)
q=v==null?g:v.b[1]
if(q==null)q=C.b.F(r,B.b("^\\W*(?:(?:i|we) )?(?:(?:was|were|went) )?(?:(?:at|to|in) )?(?:the )?",!1,!1),"")
if(e.eS(q)){d.kf=new B.d(s,q)
return new B.I(a0,C.j,B.H(x.a))}return g}u=$.a1A()
t=d.bh
if(u.b.test(t)){u=$.cXz()
u=!u.b.test(a1)&&e.eS(a1)}else u=!1
if(u){d.kf=new B.d(C.b.F(d.bh,B.b("^\\W*(?:and|then)\\W+(?:then\\W+)?",!1,!1),""),a1)
d.bk=d.aY=d.bh=""
return new B.I(a0,C.j,B.H(x.a))}p=$.dzW().q(a1)
if(p!=null){v=p.b[1]
v.toString
d.kf=new B.d(v,"")
d.bk=d.aY=d.bh=""
return new B.I(a0,C.j,B.H(x.a))}if(w.length!==0&&d.mr.length===v.gt(a0)){u=new A.bVn(a0,d)
o=$.cXA().q(a1)
if(o!=null){v=o.b[1]
v.toString
d.kf=new B.d(v,w)
d.bk=d.aY=d.bh=""
return new B.I(u.$0(),C.j,B.H(x.a))}t=$.cNo().q(a1)
n=t==null?g:t.b[1]
if(d.iV&&n!=null&&e.eS(n))d.o7=n
t=$.pD()
if(t.b.test(a1))t=d.iV||A.e_V(w,a0,a1)
else t=!1
if(t){t=e.aT(C.j,w+" "+a1,a2).b
if(J.dg(t)){d.bk=d.aY=d.bh=""
v=x.a
u=B.v(u.$0(),v)
C.c.C(u,t)
return new B.I(u,t,B.H(v))}}}u=$.cXx().q(a1)
m=u==null?g:u.b[1]
u=!1
if(m!=null)if(!C.b.j(m.toLowerCase(),"categor"))if(e.eS(m)){u=$.avX()
u=!u.b.test(m)&&!v.B(a0,new A.bVo(m))}if(u){d.kf=new B.d("",m)
d.bk=d.aY=d.bh=""
return new B.I(a0,C.j,B.H(x.a))}l=B.aA(v.aV(a0,new A.bVp()))
if(l!=null)u=!(l.x!=null&&l.w!=null)
else u=!1
if(u){u=$.dA6().q(a1)
k=u==null?g:u.b[1]
u=$.dzG().q(a1)
j=u==null?g:u.b[1]
i=e.cP("present")
u=!1
if(k!=null)if(e.eS(k))if(!v.B(a0,new A.bVq(k))){v=$.avX()
v=!v.b.test(k)}else v=u
else v=u
else v=u
if(v)f=new B.d("",k)
else{if(j!=null)if(!(i!=null&&i===l.b)){v=$.dzM()
u=l.c
v=v.b.test(u)}else v=!0
else v=!1
f=v?new B.d("","present for "+j):g}if(f!=null){d.kf=f
d.bk=d.aY=d.bh=""
return new B.I(a0,C.j,B.H(x.a))}}h=$.cXF().q(a1)
if(h!=null){v=h.b[1]
v.toString
v=e.eS(v)}else v=!1
if(v){v=h.b[1]
v.toString
d.kf=new B.d("",v)
d.bk=d.aY=d.bh=""
return new B.I(a0,C.j,B.H(x.a))}return g},
e_V(d,e,f){var w,v,u,t=C.b.c0(d.toLowerCase(),B.b("[^a-z&]+",!1,!1)),s=B.y(t).i("n<1>"),r=B.br(new B.n(t,new A.bVB(),s),s.i("u.E"))
t=r.p9(D.eyc)
if(!t.gaD(t)){t=B.b("[a-z] and [a-z]",!1,!1)
s=C.b.F(d,B.b("^\\W*(?:(?:oh|then|also|so|well)\\W+)+",!1,!1),"")
t=t.b.test(s)||J.df(e,new A.bVC(r))}else t=!0
if(t)return!1
t=B.b("^\\W*[a-z]",!1,!1)
if(t.b.test(f))return!0
t=A.di(f).a
w=B.a0(new B.n(t,new A.bVD(),B.y(t).i("n<1>")))
t=B.aA(J.bI(e,new A.bVE()))
v=t==null?null:Math.abs(t.a)
if(v==null)v=0
if(w==null)u=0
else if(w.f){t=w.d
u=t}else{t=w.e
t=(t==null?0:t)*100
u=t}return u!==0&&Math.abs(v-u)*4<=v},
d5z(d){var w=B.b("[^a-z& ,-]",!1,!1)
w=C.b.c0(B.E(d.toLowerCase(),w,""),B.b("\\s*(?:,|\\band\\b)\\s*",!1,!1))
w=new B.au(w,new A.bVy(),B.y(w).i("au<1,i>")).nB(0,new A.bVz())
w=B.v(w,w.$ti.i("u.E"))
return w},
d5y(d,e){var w=A.d5z(e)
return w.length>1&&C.c.aL(w,new A.bVx(d))},
e_O(d,e,f,g,h,i){var w,v,u,t,s,r,q=null,p=d.n7
d.n7=""
if(p.length!==0){w=C.b.F(C.b.F(C.b.F(p,B.b("^all (?:three|four)$",!1,!1),"all of them"),B.b("^all\\b(?! of)",!1,!1),"everything"),B.b("\\b(?:but|apart from|besides)\\b",!1,!1),"except")
v=$.cXy()
if(v.b.test(h)){d.bk=d.aY=d.bh=""
return e.aT(f,"delete "+w,i)}u=C.b.F(h,$.dzU(),"were ")
v=$.dzg()
if(v.b.test(u)){v=$.cXB()
v=!v.b.test(p)}else v=!1
if(v){d.bk=d.aY=d.bh=""
v=B.b("^\\W*(?:was|were|are|is)\\b",!1,!1)
return e.aT(f,v.b.test(u)?w+" "+u:w+" were "+u,i)}v=$.a1Y()
if(v.b.test(h)&&A.d5y(g,p))d.bR=p+" "+h}if(g.length>1&&A.d5y(g,h)){d.n7=C.b.W(h)
return new B.I(f,C.j,B.H(x.a))}if(g.length<2)t=q
else{v=$.dAC()
s=$.cNo().q(h)
s=s==null?q:s.b[1]
t=v.q(s==null?h:s)}v=t==null
r=!v||g.length<2?q:$.cXB().q(h)
if(r!=null){d.n7="the "+B.e(r.b[1])
return q}if(!v){v=$.dAR()
s=t.b[1]
s.toString
v=v.b.test(s)}else v=!0
if(v)return q
v=t.b[1]
v.toString
d.n7=v
return new B.I(f,C.j,B.H(x.a))},
e_T(d,e,f,g,h){var w,v,u,t,s,r,q,p=null,o=$.dA2().q(g)
if(o!=null){w=o.b[2]
d.n8=B.c([w==null?"":w,"","",""],x.s)
w=B.c([],x.R)
for(v=J.Z(f);v.k();)w.push(v.gu().aR())
d.p5=w
return p}u=d.n8
if(u.length===0)return p
d.n8=C.n
t=$.dAA().q(g)
s=B.b("^\\W*([a-z]+) (?:and |to )?([a-z]+)\\W*$",!1,!1).q(g)
w=t==null
v=!1
if(w)if(s!=null)if(u[0].length!==0){v=s.b
v=e.qL("move 1 to "+B.e(v[1]))!=null&&e.qL("move 1 to "+B.e(v[2]))!=null}if(v){w=u[0]
v=s.b
r=v[1]
r.toString
v=v[2]
v.toString
d.n8=B.c([w,r,v,"fixed"],x.s)
return A.cRR(d,e,f,h)}v=!1
if(w)if(u[2].length===0){v=$.a1Y()
v=!v.b.test(g)&&e.qL("move 1 to "+g)!=null}if(v){q=u[1].length===0?1:2
w=B.v(u,x.N)
w[q]=C.b.W(g)
w[3]="fixed"
d.n8=w
if(q===1||u[0].length===0)return new B.I(f,C.j,B.H(x.a))
return A.cRR(d,e,f,h)}if(!w){w=t.b
v=w[3]
w=v!=null&&e.qL("move 1 "+B.e(w[2])+" "+B.e(v))==null}else w=!0
if(w)return p
w=t.b
if(w[4]!=null)q=0
else q=w[2].toLowerCase()==="from"?1:2
v=B.v(u,x.N)
if(v[q].length!==0||v[3].length!==0)v[3]="fixed"
if(v[q].length!==0&&w[1].length===0)return p
r=w[4]
if(r==null){w=w[3]
w.toString}else w=r
v[q]=w
d.n8=v
if(v[3].length===0||v[0].length===0)return p
if(v[1].length===0&&v[2].length===0)return p
return A.cRR(d,e,f,h)},
cRR(d,e,f,g){var w,v,u,t=d.n8,s=B.c([],x.R)
for(w=d.p5,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u)s.push(w[u].aR())
w=B.c(["transfer "+t[0]],x.s)
v=t[1]
if(v.length!==0)w.push("from "+v)
v=t[2]
if(v.length!==0)w.push("to "+v)
s=e.aT(s,C.c.a9(w," "),g).b
if(J.dm(s))return null
d.bk=d.aY=d.bh=""
w=x.a
v=B.v(J.LL(f,d.p5.length),w)
C.c.C(v,s)
return new B.I(v,s,B.H(w))},
e_R(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k=d.qp
d.qp=null
w=Date.now()
w=new A.bVs(new B.a4(w,0,!1))
if(k!=null&&k.a<J.aD(f)){v=J.cm(f,k.a)
u=$.cUV().q(C.b.F(g,B.b(" (?:installments?|instalments?|payments)\\W*$",!1,!1),""))
if(u==null)t=0
else{s=u.b[1]
s.toString
t=A.iy(s)}if(t>1&&t<=60){w.$3(v,k.b,t)
d.qp=k
d.bk=d.aY=d.bh=""
return new B.I(f,C.j,B.aH([v],x.a))}s=$.cME()
if(s.b.test(g)){v.bp(k.b)
v.z=null
d.bk=d.aY=d.bh=""
return new B.I(f,C.j,B.aH([v],x.a))}}r=$.dAt().q(g)
if(r==null)t=0
else{s=r.b
q=s[1]
if(q==null){s=s[2]
s.toString}else s=q
t=A.iy(s)}if(t<2||t>60)return null
p=C.b.W(C.b.df(g,r.b.index,r.gbq(),""))
s=B.b("[a-z0-9]",!1,!1)
o=s.b.test(p)?d.LU(e,f,p,h):new B.I(f,C.j,B.H(x.a))
s=o.b
q=J.al(s)
n=o.a
m=q.gaD(s)?J.a29(n,q.gG(s)):J.dPJ(n,new A.bVr())
if(m<0)return null
v=J.cm(n,m)
l=Math.abs(v.a)
if(v.z!=null)w.$3(v,l*t,t)
else{w.$3(v,l,t)
d.qp=new B.d(m,l)}d.bk=d.aY=d.bh=""
w=B.br(o.c,x.a)
if(!q.j(s,v))w.D(0,v)
return new B.I(n,s,w)},
e_S(a4,a5,a6,a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=new A.bVv(a7,a4,a6),a3=a4.qq
a4.qq=!1
if(a3){w=$.dzT().q(a8)
w=w==null?a1:w.b[1]
v=A.iy(w==null?"":w)
if(v>1&&v<30)return a2.$1(v)}if(a4.bh.length===0&&a7.c.length!==0){w=$.dA3().q(a8)
w=w==null?a1:w.b[1]
u=A.iy(w==null?"":w)
if(u>1&&a7===J.hI(a6))return a2.$1(u)
a2=$.dAo()
if(a2.b.test(a8)){a4.qq=!0
return new B.I(a6,C.j,B.H(x.a))}if(a4.lF===0){a2=$.dzF()
a2=a2.b.test(a8)}else a2=!1
if(a2)return new B.I(a6,C.j,B.H(x.a))}t=$.dAH().q(a8)
if(t!=null){a4.bR=B.e(t.b[1])+" percent off"
return a1}s=$.dAI().q(a8)
a2=!1
if((s==null?a1:s.b[3])!=null){w=B.b("['\u2019]",!1,!1)
r=s.b
q=r[3]
q.toString
if(!w.b.test(q)){a2=r[3]
a2.toString
a2=a5.eS(a2)}}if(a2)s=a1
p=a4.lF
a4.lF=0
a2=$.cXo().q(a8)
if(a2==null)o=a1
else{a2=a2.b[1]
o=a2==null?a1:a2.toLowerCase()}if(o!=null&&J.df(a6,new A.bVt(o))){a4.bR="delete "+o
return a1}n=$.dzY().q(a8)
if(n==null)n=s
m=$.dAp().q(a8)
a2=n==null
if((a2?a1:n.b[1])!=null)l=n
else if((m==null?a1:m.b[1])!=null)l=m
else{w=p!==0?$.cNp().q(a8):a1
l=w}if(a7.a<0)w=l!=null||!a2||m!=null
else w=!1
if(w){if(l==null){a4.lF=!a2?-1:1
a4.bk=a4.aY=a4.bh=""
return new B.I(a6,C.j,B.H(x.a))}if(a2)k=m!=null||p>0
else k=!1
a2=l.b
w=a2[1]
w.toString
w=A.di(w).a
j=B.a0(new B.n(w,new A.bVu(),B.y(w).i("n<1>")))
i=Math.abs(a7.a)
if(j==null)h=0
else if(a2[2]!=null){w=j.e
w=C.h.a7(i*(w==null?0:w)/100)
h=w}else{if(j.f)w=j.d
else{w=j.e
w=(w==null?0:w)*100}h=w}if(h>0)w=k||h<i
else w=!1
if(w){a7.db=null
a7.db=a7.aR()
a7.bp(k?i+h:i-h)
w=a4.bk=a4.aY=a4.bh=""
r=J.a29(a6,a7)
q=k?"plus":"minus"
g=a2[1]
a2=a2[2]
if(a2==null)a2=w
a4.p0=new B.aP(r,i,q+" "+B.e(g)+a2)
return new B.I(a6,C.j,B.aH([a7],x.a))}}u=a7.z
if(u==null)return a1
f=$.dzX().q(a8)
if(f!=null){a2=f.b
w=a2[1]
w.toString
w=A.iy(w)
a2=a2[2]
a2.toString
a2=C.b.ac(a2,"y")?12:1
e=u.c
a7.z=new B.f2(u.a,u.b,e,B.an(B.L(e),B.W(e)+w*a2,B.ac(e)-1,0,0,0,0),u.e)
a4.bk=a4.aY=a4.bh=""
return new B.I(a6,C.j,B.aH([a7],x.a))}a2=$.dAc().q(a8)
a2=a2==null?a1:a2.b[1]
d=B.aX(a2==null?"":a2,a1)
if(d==null)d=0
a2=u.d
if(a2!=null&&!u.e&&u.a===C.aB&&d>0&&d<32){w=Date.now()
e=A.cTy(new B.a4(w,0,!1),d)
a7.z=new B.f2(u.a,u.b,e,a2,!0)
a4.bk=a4.aY=a4.bh=""
return new B.I(a6,C.j,B.aH([a7],x.a))}a0=$.dAs().q(a8)
if(a0!=null)a4.bR="until "+B.e(a0.b[1])
return a1},
DS(d){var w,v,u,t,s,r,q,p,o,n=null,m=y.c,l={},k=!0
if(!$.cS2){w=$.dBr()
if(!w.b.test(d)){w=$.awo()
if(!(!w.b.test(d)&&B.b(m,!1,!1).b6(0,d).gt(0)<2)){k=$.cXJ()
k=k.b.test(d)||d.length>140}}}if(k)return n
k=$.dBs().q(d)
v=k==null?n:k.b[0]
if(v!=null&&v.length<d.length){u=A.DS(C.b.a5(d,v.length))
return u==null?n:v+u}k=B.b("\\b(?:black friday|cyber monday)\\b",!1,!1)
k=B.E(d.toLowerCase(),k,"")
w=B.b("\\ba tenner\\b",!1,!1)
k=B.E(k,w,"10")
w=B.b("\\ba fiver\\b",!1,!1)
t=B.E(k,w,"5")
s=$.dBw().q(t)
r=$.dBv().q(t)
k=!1
if(s!=null){w=s.b
q=w[2]
q.toString
if(A.d5R(q)){k=$.awo()
w=w[1]
w.toString
k=k.b.test(w)}}if(k){k=s.b
w=k[1]
w.toString
u=A.DS(w)
if(u!=null)return u+", "+B.e(k[2])}k=!1
if(r!=null){w=r.b
q=w[1]
q.toString
if(A.d5R(q)){k=$.awo()
w=w[2]
w.toString
k=k.b.test(w)}}if(k){k=r.b
w=k[2]
w.toString
u=A.DS(w)
if(u!=null)return B.e(k[1])+", "+u}k=$.dBt()
t=C.b.v(t,k,new A.c3J())
p=$.dBp().q(t)
if(p!=null){l=p.b
return B.e(l[2])+" "+B.e(l[1])}o=k.q(d)
if(o!=null&&B.b(m,!1,!1).b6(0,d).gt(0)===1){l=o.b
return C.b.df(d,l.index,o.gbq(),B.e(l[2])+" "+B.e(l[3]))}l.a=""
k=" "+B.ap(t,$.dBy(),new A.c3K(l),n)+" "
u=new A.c2K(k,k).aH8()
return u==null?n:u+l.a},
e0q(d,e){var w,v=$.cXJ()
if(!v.b.test(e)){v=B.b("\\d",!1,!1)
v=!v.b.test(d)||A.DS(d+" "+e)==null}else v=!0
if(v)return!1
v=$.dBm()
if(v.b.test(e)){v=$.dBx()
return v.b.test(d)}v=$.dBq()
w=!1
if(v.b.test(d))if(A.DS(d)==null)if(A.DS(e)==null){v=$.dBo()
v=!v.b.test(e)&&A.dH(A.di(e).a).length===0}else v=w
else v=w
else v=w
return v},
d5R(d){var w=$.awo()
if(!w.b.test(d)){w=B.b("^(?:i|my|we|he|she|they|it|that)\\b",!1,!1)
w=!w.b.test(d)&&A.dH(A.di(d).a).length!==0}else w=!1
return w},
aGu(){var w=x.s,v=x.R
return new A.NZ(B.c([],w),B.c([],v),B.c([],v),B.c([],v),B.c([],v),B.c([],v),B.c([],x.t),C.n,B.c([],v),B.c([],v),C.pp,B.c([],w),B.c([],v),B.c([],v),C.j,F.ps,C.j,C.n,C.n)},
dSV(d){return C.c.aL(d,new A.aGw())},
cOZ(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=$.ly()
if(h.b.test(e))return C.n
w=A.di(e).a
v=A.dH(w)
h=v.length
if(h<2||h>5)return C.n
for(u=0,t=0;t<v.length;v.length===h||(0,B.p)(v),++t){s=v[t]
for(r=s.a,q=C.c.aZ(w,u,r),p=q.length,o=0;o<q.length;q.length===p||(0,B.p)(q),++o){n=q[o]
if(n.a!==D.bU){m=B.b("^(?:and|then|um|uh|er|&)$",!0,!1)
m=!m.b.test(n.c)}else m=!1
if(m)return C.n}u=r+s.b}if(u<w.length)return C.n
h=B.c([],x.s)
for(r=v.length,t=0;t<v.length;v.length===r||(0,B.p)(v),++t){s=v[t]
q=s.a
q=C.c.aZ(w,q,q+s.b)
h.push(new B.au(q,new A.aGH(),B.y(q).i("au<1,i>")).a9(0," "))}r=B.H(x.T)
for(q=B.bi(h,0,x.N),p=J.Z(q.a),q=q.b,m=new B.bL(p,q);m.k();){l=m.c
l=l>=0?new B.d(q+l,p.gu()):B.a2(B.aT())
k=d.cP(l.b)
r.D(0,k==null?B.a0(v[l.a].e.a):k)}j=new B.n(v,new A.aGI(),B.y(v).i("n<1>")).gt(0)
i=w.length>C.c.cg(v,0,new A.aGJ(),x.H)
if(r.a>1)r=j!==1||v.length>2||i
else r=!1
return r||j>1?h:C.n},
d0a(d){var w=A.di(d).a,v=A.FN(A.dH(w),w)
return $.dSW.j(0,v==null?null:B.a0(v.e.a))},
dSX(d,e,f){var w,v,u,t=null,s=$.dcB().q(e)
if(s!=null){w=s.b[3]
w.toString
w=!d.eS(w)}else w=!0
if(w)return t
w=s.b
v=w[3]
v.toString
if(d.qL(v)!=null)return t
w=w[1]
w.toString
u=B.aA(d.aT(C.j,w,f).b)
if(u!=null)w=u.x!=null&&u.w!=null||u.c.length===0
else w=!0
if(w)return t
if(u.c.toLowerCase()===v.toLowerCase())w=t
else w=v
return w},
O_(d,e){var w=d.c
return w.length>1&&C.b.j(e.toLowerCase(),w.toLowerCase())},
AJ(d,e){var w,v,u=null,t=!1
if(d.a===e.a)if(d.c===e.c)if(d.e===e.e)if(d.w==e.w)if(d.x==e.x)if(d.ax==e.ax)if(d.y==e.y){w=d.z
w=w==null?u:w.gbZ()
v=e.z
if(w==(v==null?u:v.gbZ())){w=d.z
w=w==null?u:w.d
v=e.z
if(J.q(w,v==null?u:v.d)){w=d.d
v=e.d
if(B.L(w)===B.L(v))if(B.W(w)===B.W(v))if(B.ac(w)===B.ac(v)){t=d.b
w=e.b
if(t!=w)if(!(d.f&&w==null))t=e.f&&t==null
else t=!0
else t=!0}}}}return t},
dSY(d,e){var w,v=B.aA(e)
if(v==null||A.cv0(d))return!0
if(v.x!=null&&v.w!=null||v.at||v.y!=null)return!1
if(v.c.length===0)w=v.b==null||v.f
else w=!1
return w},
d09(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
for(w=e.a,v=J.aW(w),u=v.gH(w),t=0,s=0;u.k();){r=u.gu()
if(r.e)q=r.x!=null&&r.w!=null||r.y!=null
else q=!0
if(q)continue
if(r.at||r.as!=null)continue
q=!1
if(r.b==null){p=r.c
if(p.length!==0){q=$.cUW()
q=!q.b.test(p)&&A.dH(A.di(r.c).a).length!==0}}if(q){s=0.25
continue}if(r.b==null||r.f)t+=r.c.length===0?3:1}t+=s
if(g.length===0)return t
u=$.dc_().q(g)
u=u==null?null:u.b[1]
o=B.aX(u==null?"":u,null)
n=(g+" "+f).toLowerCase()
for(u=B.bi(w,0,x.a),r=J.Z(u.a),u=u.b,q=new B.bL(r,u),p=o!=null;q.k();){m=q.c
m=m>=0?new B.d(u+m,r.gu()):B.a2(B.aT())
l=m.a
k=m.b
if(!k.e)continue
if(p){m=$.ly()
m=m.b.test(f)&&Math.abs(k.a)===o*100}else m=!1
if(m)t+=1.5
j=k.c.toLowerCase()
m=!1
if(l>0)if(j.length>1){m=l-1
m=v.h(w,m).e&&v.h(w,m).c.toLowerCase()===j&&v.h(w,m).a!==k.a&&C.b.b6(j,n).gt(0)===1}if(m)t+=3}if(J.dm(e.b)){w=e.c
w=w.ga2(w)&&C.c.B(A.di(f).a,new A.aGv())}else w=!1
if(w)++t
return A.cv0(g)?t+1:t},
e8O(d){var w=A.di(d)
A.a1e(w,new B.a4(Date.now(),0,!1),!1)
if(!C.c.B(w.a,new A.cva()))return!0
return A.cv0(d)},
cv0(d){var w=B.b("[\\s.,!?]+$",!0,!1),v=C.b.W(B.E(d.toLowerCase(),w,""))
w=B.b("(?<![a-z'])(?:forget|delete|remove|cancel|scratch|of that|both|minus|less|about|around|new|and|um|uh|er|erm|hmm|then|plus|with|from|of|for|at|on|in|to|into|by|also|no|nope|wait|sorry|actually|every|each|until|till|the|a|an|my|some|called|named|i mean|it was|that was|they were|hang on|hold on|oh|or|but|i|was|new category)$",!0,!1)
return w.b.test(v)},
e8J(d){var w=B.b("\\bon (?:the )?\\d{1,2}(?:st|nd|rd|th)\\W*$",!1,!1)
return w.b.test(d)},
e8N(d){var w=B.b("\\b(?:from|with|by|via|on|using|out of)\\s+(?:the\\s+|my\\s+|our\\s+)?(paypal|venmo|cash app|zelle|revolut|klarna|monzo|starling|chase|amex|wise|n26|apple cash|piggy bank|wallet|purse|[a-z]{3,} (?:account|card))\\b",!1,!1).q(d)
return w==null?null:w.b[1]},
e8K(d){var w=$.cUQ()
return w.b.test(d)},
e8M(d){var w=$.pD(),v=!0
if(!w.b.test(d)){w=$.cUX().b
if(!w.test(d))w=w.test("for "+d)
else w=v}else w=v
return w},
e8L(d){var w=$.cUN()
if(!w.b.test(d)){w=$.cUO()
w=w.b.test(d)}else w=!0
if(!w){w=B.b("\\b(?:spent|paid|lent|loaned|borrowed|donated|won)\\b.*\\d|\\b(?:the (?:second|other|third|next|first|last) (?:time|one|night|day|round)|twice|again(?: later)?|for me|mine)[\\s,]+(?:it )?(?:was |were )?\\d|[$\xa3\u20ac]\\s*\\d|\\b(?:bucks|quid|fiver|tenner|pounds?|dollars?|euros?)\\b",!1,!1)
w=w.b.test(d)}else w=!0
return w},
bR0:function bR0(){},
bU_:function bU_(d){this.a=d},
bTI:function bTI(d){this.a=d},
bUV:function bUV(){},
bUU:function bUU(d){this.a=d},
bUT:function bUT(){},
bU0:function bU0(){},
bU1:function bU1(){},
bU2:function bU2(){},
bU3:function bU3(){},
bU4:function bU4(){},
bU5:function bU5(){},
bU6:function bU6(){},
bUh:function bUh(){},
bUs:function bUs(){},
bUD:function bUD(){},
bUO:function bUO(){},
bUP:function bUP(){},
bUQ:function bUQ(){},
bUR:function bUR(){},
bUS:function bUS(){},
bU7:function bU7(){},
bU8:function bU8(){},
bU9:function bU9(){},
bUa:function bUa(){},
bUb:function bUb(){},
bUc:function bUc(){},
bUd:function bUd(){},
bUe:function bUe(){},
bUf:function bUf(){},
bUg:function bUg(){},
bUi:function bUi(){},
bUj:function bUj(){},
bUk:function bUk(){},
bUl:function bUl(){},
bUm:function bUm(){},
bUn:function bUn(){},
bUo:function bUo(){},
bUp:function bUp(){},
bUq:function bUq(){},
bUr:function bUr(){},
bUt:function bUt(){},
bUu:function bUu(){},
bUv:function bUv(){},
bUw:function bUw(){},
bUx:function bUx(){},
bUy:function bUy(){},
bUz:function bUz(){},
bUA:function bUA(){},
bUB:function bUB(){},
bUC:function bUC(){},
bUE:function bUE(){},
bUF:function bUF(){},
bUG:function bUG(){},
bUH:function bUH(){},
bUI:function bUI(){},
bUJ:function bUJ(){},
bUK:function bUK(){},
bUL:function bUL(){},
bUM:function bUM(){},
bUN:function bUN(){},
bTZ:function bTZ(){},
bTY:function bTY(d){this.a=d},
bTJ:function bTJ(){},
bTX:function bTX(d,e){this.a=d
this.b=e},
bTK:function bTK(){},
bTL:function bTL(d){this.a=d},
bTN:function bTN(){},
bTO:function bTO(d){this.a=d},
bTP:function bTP(d){this.a=d},
bTQ:function bTQ(d){this.a=d},
bTV:function bTV(d){this.a=d},
bTW:function bTW(d){this.a=d},
bTR:function bTR(d){this.a=d},
bTS:function bTS(){},
bTT:function bTT(){},
bTU:function bTU(d){this.a=d},
bTM:function bTM(){},
bVA:function bVA(d){this.a=d},
bVJ:function bVJ(d){this.a=d},
bVK:function bVK(){},
bVL:function bVL(){},
bV_:function bV_(){},
bVl:function bVl(){},
bV2:function bV2(){},
bV3:function bV3(d){this.a=d},
bV4:function bV4(){},
bVd:function bVd(d){this.a=d},
bV0:function bV0(d){this.a=d},
bV1:function bV1(d,e){this.a=d
this.b=e},
bVe:function bVe(d){this.a=d},
bVf:function bVf(){},
bVg:function bVg(d){this.a=d},
bVh:function bVh(){},
bVi:function bVi(){},
bVj:function bVj(d){this.a=d},
bVm:function bVm(){},
bVk:function bVk(d,e){this.a=d
this.b=e},
bV5:function bV5(){},
bV6:function bV6(d){this.a=d},
bV7:function bV7(d){this.a=d},
bV8:function bV8(){},
bV9:function bV9(){},
bVa:function bVa(d){this.a=d},
bVb:function bVb(d){this.a=d},
bVc:function bVc(d){this.a=d},
bVO:function bVO(d){this.a=d},
bVP:function bVP(d){this.a=d},
bVM:function bVM(d){this.a=d},
bVN:function bVN(){},
bVF:function bVF(){},
bVG:function bVG(){},
bVH:function bVH(){},
bVI:function bVI(){},
bVn:function bVn(d,e){this.a=d
this.b=e},
bVo:function bVo(d){this.a=d},
bVp:function bVp(){},
bVq:function bVq(d){this.a=d},
bVB:function bVB(){},
bVC:function bVC(d){this.a=d},
bVD:function bVD(){},
bVE:function bVE(){},
bVy:function bVy(){},
bVz:function bVz(){},
bVx:function bVx(d){this.a=d},
bVw:function bVw(d){this.a=d},
bVs:function bVs(d){this.a=d},
bVr:function bVr(){},
bVv:function bVv(d,e,f){this.a=d
this.b=e
this.c=f},
bVt:function bVt(d){this.a=d},
bVu:function bVu(){},
c2K:function c2K(d,e){var _=this
_.a=d
_.b=e
_.f=_.e=_.d=_.c=null
_.x=_.w=_.r=0
_.y=1
_.z=0
_.ay=_.ax=_.at=_.as=_.Q=!1
_.ch=0
_.cx=_.CW=null},
c3J:function c3J(){},
c3K:function c3K(d){this.a=d},
c2M:function c2M(d){this.a=d},
c2N:function c2N(d){this.a=d},
c2O:function c2O(d){this.a=d},
c2Z:function c2Z(d){this.a=d},
c39:function c39(d){this.a=d},
c3k:function c3k(d){this.a=d},
c3v:function c3v(d){this.a=d},
c3E:function c3E(d){this.a=d},
c3F:function c3F(d){this.a=d},
c3G:function c3G(d){this.a=d},
c3H:function c3H(d){this.a=d},
c2P:function c2P(){},
c2Q:function c2Q(d){this.a=d},
c2R:function c2R(d){this.a=d},
c2S:function c2S(d){this.a=d},
c2T:function c2T(d){this.a=d},
c2U:function c2U(d){this.a=d},
c2V:function c2V(d){this.a=d},
c2W:function c2W(d){this.a=d},
c2X:function c2X(d){this.a=d},
c2Y:function c2Y(d){this.a=d},
c3_:function c3_(d){this.a=d},
c30:function c30(d){this.a=d},
c31:function c31(d){this.a=d},
c32:function c32(d){this.a=d},
c33:function c33(d){this.a=d},
c34:function c34(d,e){this.a=d
this.b=e},
c35:function c35(){},
c36:function c36(d){this.a=d},
c37:function c37(d){this.a=d},
c38:function c38(d){this.a=d},
c3a:function c3a(d){this.a=d},
c3b:function c3b(){},
c3c:function c3c(){},
c3d:function c3d(){},
c3e:function c3e(d){this.a=d},
c3f:function c3f(){},
c3g:function c3g(d){this.a=d},
c3h:function c3h(d){this.a=d},
c3i:function c3i(d){this.a=d},
c3j:function c3j(d){this.a=d},
c3l:function c3l(d){this.a=d},
c3m:function c3m(d){this.a=d},
c3n:function c3n(d){this.a=d},
c3o:function c3o(d){this.a=d},
c3p:function c3p(d){this.a=d},
c3q:function c3q(d){this.a=d},
c2L:function c2L(){},
c3r:function c3r(d){this.a=d},
c3s:function c3s(d){this.a=d},
c3t:function c3t(d){this.a=d},
c3u:function c3u(d){this.a=d},
c3w:function c3w(d){this.a=d},
c3x:function c3x(d){this.a=d},
c3y:function c3y(d){this.a=d},
c3z:function c3z(d){this.a=d},
c3A:function c3A(d){this.a=d},
c3B:function c3B(d){this.a=d},
c3C:function c3C(){},
c3D:function c3D(){},
c3I:function c3I(d){this.a=d},
NZ:function NZ(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){var _=this
_.bh=""
_.jy=null
_.fn=!1
_.e9=d
_.e8=""
_.eP=!1
_.hI=null
_.hJ=0
_.jw=_.hw=!1
_.aY=""
_.dD=e
_.cY=f
_.bk=""
_.d5=g
_.eD=_.ev=_.dP=""
_.eQ=h
_.i4=null
_.ja=""
_.jx=i
_.lE=_.p0=_.ke=null
_.fA=j
_.n6=!1
_.kf=null
_.n7=""
_.n8=k
_.p5=l
_.qp=null
_.qq=!1
_.qr=""
_.mr=m
_.iV=!1
_.o7=""
_.n9=!1
_.lF=0
_.dR=!1
_.o8=""
_.kE=-1
_.lG=n
_.lg=""
_.qs=-1
_.vi=null
_.tb=!1
_.qt=0
_.tc=""
_.vj=-1
_.ms=!1
_.bP=_.eg=_.kF=""
_.dZ=!1
_.bR=""
_.na=!1
_.i5=null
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
_.p1=_.ok=_.k4=_.k3=_.k2=_.k1=_.id=!1
_.p2=null
_.p3=!1
_.p4=0
_.to=_.ry=_.rx=_.RG=_.R8=!1
_.x1=""
_.x2=0
_.xr=!1
_.y1=""
_.y2=!1
_.aS=_.ai=""
_.J=0
_.aa=""
_.ad=!1
_.au=0
_.am=_.av=_.ag=null
_.aO=!1
_.b0=null
_.bg=_.aK=_.aU=""
_.cT=!1
_.bn=_.b7=_.cU=_.d0=""
_.cC=!1
_.eE=_.dE=_.b1=_.dc=_.dt=_.co=""
_.du=!1
_.P=_.eh=""
_.a8=_.M=_.dF=!1
_.bo=_.bx=_.X=""
_.bV=null
_.dj=""
_.fI=!1
_.hx=_.dS=""
_.eZ=null
_.ei=""
_.eF=!1
_.hX=""
_.dd=null
_.jK=""
_.hd=u
_.fB=v
_.fc=""},
aGw:function aGw(){},
aGH:function aGH(){},
aGI:function aGI(){},
aGJ:function aGJ(){},
aHt:function aHt(){},
aHu:function aHu(){},
aHv:function aHv(d){this.a=d},
aH5:function aH5(){},
aH6:function aH6(d){this.a=d},
aH8:function aH8(d){this.a=d},
aH9:function aH9(d){this.a=d},
aH7:function aH7(d){this.a=d},
aHa:function aHa(d){this.a=d},
aGK:function aGK(d){this.a=d},
aGL:function aGL(d){this.a=d},
aGM:function aGM(){},
aGN:function aGN(){},
aGO:function aGO(){},
aHc:function aHc(d,e){this.a=d
this.b=e},
aHp:function aHp(d,e){this.a=d
this.b=e},
aHd:function aHd(){},
aHe:function aHe(){},
aHq:function aHq(){},
aHr:function aHr(){},
aHs:function aHs(){},
aHh:function aHh(d){this.a=d},
aHi:function aHi(d){this.a=d},
aHj:function aHj(){},
aHk:function aHk(d){this.a=d},
aHl:function aHl(){},
aHb:function aHb(d){this.a=d},
aHm:function aHm(){},
aHn:function aHn(){},
aHo:function aHo(d){this.a=d},
aHf:function aHf(d){this.a=d},
aHg:function aHg(d){this.a=d},
aGx:function aGx(d){this.a=d},
aGy:function aGy(d){this.a=d},
aGz:function aGz(d){this.a=d},
aGA:function aGA(){},
aGB:function aGB(){},
aGC:function aGC(){},
aGD:function aGD(){},
aGE:function aGE(){},
aGF:function aGF(d){this.a=d},
aGG:function aGG(d){this.a=d},
aGv:function aGv(){},
aGQ:function aGQ(){},
aGR:function aGR(){},
aGS:function aGS(){},
aGY:function aGY(){},
aGZ:function aGZ(){},
aH_:function aH_(){},
aH0:function aH0(){},
aH1:function aH1(){},
aGP:function aGP(d){this.a=d},
aH2:function aH2(){},
aH3:function aH3(){},
aH4:function aH4(d){this.a=d},
aGT:function aGT(){},
aGU:function aGU(){},
aGV:function aGV(){},
aGW:function aGW(){},
aGX:function aGX(){},
cva:function cva(){},
oB(d,e){return new A.bt(D.aj,d,e,0,null,!1,!1,0,null,!1,null,!1)},
e6j(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j={}
j.a=e
w=new A.crG(j,d)
j.b=!1
v=new A.crF(j,d,w).$0()
if(v==null)return null
u=j.a
t=u+2
s=d.length
if(t<s&&d[u]==="and"&&d[u+1]==="a"&&d[t]==="half")return new B.ay([u+3-e,v*100+50,null,!0])
t=u+1
r=!1
if(t<s)if(d[u]==="point"){u=d[t]
u=D.fo.ab(u)||D.yT.ab(u)}else u=r
else u=r
if(u){++j.a
u=w.$0()
u.toString
if(u>=10)return new B.ay([j.a-e,v*100+u,null,!0])
t=j.a
if(t<d.length){t=D.fo.h(0,d[t])
t=(t==null?10:t)<10}else t=!1
if(t){t=D.fo.h(0,d[j.a++])
t.toString
q=t}else q=0
return new B.ay([j.a-e,v*100+u*10+q,null,!0])}u=!1
if(j.a+1<d.length){t=B.b("^(?:oh|o|zero)$",!0,!1)
s=d[j.a]
if(t.b.test(s)){u=D.fo.h(0,d[j.a+1])
u=(u==null?10:u)<10}}if(u){u=D.fo.h(0,d[j.a+1])
u.toString
return new B.ay([j.a+2-e,v*100+u,null,!0])}if(v<10&&!j.b){p=e
o=""
for(;;){if(p<d.length){u=D.fo.h(0,d[p])
u=(u==null?10:u)<10}else u=!1
if(!u)break
n=p+1
o+=B.e(D.fo.h(0,d[p]))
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
di(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=null,a1={},a2=B.b("[\u2018\u2019\xb4`]",!0,!1)
a2=A.d9k(B.E(a3,a2,"'"))
w=B.b("[\u2018\u2019\xb4`]",!0,!1)
a2=B.E(a2,w,"'")
w=B.b('[\u201c\u201d"\u2013\u2014()]',!0,!1)
a2=B.E(a2,w," ")
w=B.b("\\be\\.on\\b",!1,!1)
v=B.E(a2,w,"eon")
a1.a=v
a2=B.b("\\b(?:(?:at|around|by|about|from|until|til)\\s+)?(?:\\d{1,2}(?:[:.]\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\\s*(?:am\\b|pm\\b|a\\.m\\.?|p\\.m\\.?|o'?clock\\b)(?:\\s+in\\s+the\\s+(?:morning|afternoon|evening))?",!1,!1)
a2=B.E(v,a2," ")
w=B.b("\\b(?:at\\s+)?(?:half|quarter)\\s+(?:past|to)\\s+\\w+\\b",!1,!1)
v=a1.a=B.E(a2,w," ")
u=C.b.F(v,B.b("\\b(?:at|around)\\s+\\d{1,2}:\\d\\d\\b",!1,!1)," ")
if(u!==v){a2=B.b("\\d",!0,!1)
a2=a2.b.test(u)}else a2=!1
if(a2)a1.a=u
$.dOO().aJ(0,new A.cve(a1))
t=B.c([],x.U)
for(a2=$.dK0().b6(0,a1.a),a2=new B.dE(a2.a,a2.b,a2.c),w=x.s,s=x.d;a2.k();){r=a2.d
q=(r==null?s.a(r):r).b
p=q[0]
p.toString
o=C.b.W(p)
p=q[2]
if(p!=null){p=p
p.toString
n=q[4]
m=n==null?a0:n.toLowerCase()
if(m==="%"){t.push(A.oB("%","percent"))
continue}if(m!=null&&m.length===2){t.push(A.oB(o,o.toLowerCase()))
continue}l=q[1]!=null||q[3]!=null
q=B.b("^\\d{1,3}(?:,\\d{3})+",!0,!1)
k=q.b.test(p)
if(k)j=B.E(p,",","")
else{q=B.b("[,:]",!0,!1)
j=B.E(p,q,".")}i=B.cA(j)
if(m==="k")t.push(new A.bt(D.Z,o,"",C.h.a7(i*1e5),a0,!0,!0,0,a0,!1,a0,!1))
else if(m==="p"||m==="c"||m==="\xa2")t.push(new A.bt(D.Z,o,"",C.h.a7(i),a0,!0,!0,0,a0,!1,a0,!1))
else if(B.ep(j,".",0)||k)t.push(new A.bt(D.Z,o,"",C.h.a7(i*100),a0,!0,!0,0,a0,!1,a0,!1))
else if(j.length>7)t.push(A.oB(o,"long_number"))
else{h=B.ar(j,a0)
t.push(new A.bt(D.Z,o,"",h*100,h,l,!1,0,a0,!1,a0,!1))}continue}q=B.b("^[.,;:!?]$",!0,!1)
if(q.b.test(o)){if(o===":")q=","
else q=o===","?",":"."
t.push(new A.bt(D.bU,o,q,0,a0,!1,!1,0,a0,!1,a0,!1))
continue}g=o.toLowerCase()
f=B.c(g.split("-"),w)
if(f.length>1&&C.c.aL(f,new A.cvf()))for(q=f.length,e=0;e<f.length;f.length===q||(0,B.p)(f),++e){d=f[e]
t.push(A.oB(d,d))}else t.push(A.oB(o,g))}return new A.pU(A.e7b(A.e7h(t)))},
e7h(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=B.c([],x.U)
for(w=x.s,v=0;v<d.length;++v){u=d[v]
if(u.a!==D.aj){e.push(u)
continue}t=u.c
s=t==="fiver"
if(s||t==="tenner"){t=B.aA(e)
if((t==null?f:t.c)==="a")e.pop()
t=s?5:10
e.push(new A.csU(u).$1(t))
continue}s=B.b("^(?:grand|thousand|hundred|k)$",!0,!1)
if(s.b.test(t)){s=B.aA(e)
s=s==null?f:s.a===D.Z
s=s===!0}else s=!1
if(s){r=e.pop()
t=t==="hundred"?100:1000
e.push(new A.bt(D.Z,r.b+" "+u.b,"",r.d*t,f,!0,!0,0,f,!1,f,!1))
continue}q=B.c([],w)
p=v
for(;;){if(!(p<d.length&&d[p].a===D.aj))break
q.push(d[p].c);++p}o=A.e6j(q,0)
if(o==null){e.push(u)
continue}s=o.a
n=s[0]
m=s[1]
l=s[2]
k=s[3]
s=v+n
j=s<d.length?d[s].c:""
i=!1
if(n===1)if(t==="one"){t=$.a21()
if(!t.b.test(j)){t=$.cNu()
t=!t.b.test(j)}else t=i}else t=i
else t=i
if(t){e.push(u)
continue}t=B.c([],w)
for(h=v;h<s;++h)t.push(d[h].b)
g=C.c.a9(t," ")
e.push(l==null?new A.bt(D.Z,g,"",m,f,!0,!0,0,f,!1,f,!1):new A.bt(D.Z,g,"",l*100,l,!1,k,0,f,!1,f,!1))
v+=n-1}return e},
e7b(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=B.c([],x.U),a0=new A.csF(a2),a1=new A.csO(a2)
for(w=B.y(a2),v=w.c,w=w.i("cg<1>"),u=0;u<a2.length;++u){t=a2[u]
s=t.a
r=s===D.aj
q=!1
if(r){p=$.a21()
o=t.c
if(p.b.test(o)){p=u-1
if(!a1.$1(p))if(!J.q(a0.$1(p),"a")){p=u+1
if(a1.$1(p)){q=a2[p].e
q=(q==null?0:q)>=10&&o==="buck"}}else q=!0}}if(q){s=B.aA(d)
if((s==null?e:s.c)==="a")d.pop()
t=new A.bt(D.Z,t.b,"",100,1,!0,!0,0,e,!1,e,!1)}else{q=!1
if(r)if(t.c==="couple"){r=$.a21()
p=u+1
o=a0.$1(p)
r=r.b
if(!r.test(o))if(J.q(a0.$1(p),"of")){q=a0.$1(u+2)
r=r.test(q)}else r=q
else r=!0}else r=q
else r=q
if(r){s=B.aA(d)
if((s==null?e:s.c)==="a")d.pop()
u+=J.q(a0.$1(u+1),"of")?2:1
d.push(new A.bt(D.Z,"couple","",200,2,!0,!0,0,e,!1,e,!1))
continue}else if(s!==D.Z){d.push(t)
continue}else{s=$.a21()
n=u+1
r=a0.$1(n)
if(s.b.test(r)){s=!1
if(J.cO_(a0.$1(n),"pound"))if(J.q(a0.$1(u+2),"of"))if(!B.ep(t.b,"\xa3",0)){s=u+3
r=new B.cg(a2,s,e,w)
r.e3(a2,s,e,v)
r=r.B(0,new A.csE())
s=r}if(s){u=n
continue}t=new A.bt(D.Z,t.b,"",t.d,t.e,!0,t.r,0,e,!1,e,!1)
u=n}else{s=$.cNu()
r=a0.$1(n)
if(s.b.test(r)&&t.e!=null){s=t.e
s.toString
d.push(new A.bt(D.Z,t.b,"",s,e,!0,!0,0,e,!1,e,!1))
u=n
continue}}}}s=t.e
if(s!=null){m=u+1
l=m
for(;;){r=B.b("^(?:and|um|uh|er|erm|like)$",!0,!1)
q=a0.$1(l)
if(!r.b.test(q))break;++l}if(a1.$1(l)&&a2[l].e!=null){r=a2[l].e
r.toString
q=$.cNu()
n=l+1
p=a0.$1(n)
k=q.b.test(p)
q=B.b("^\\d\\d$",!0,!1)
p=a2[l]
j=q.b.test(p.b)||r>=10
i=A.e4R(a2,u)
q=B.b("^(?:for|at|on|from|to|in|of|and|into)$",!0,!1)
p=a0.$1(n)
h=q.b.test(p)
g=l===m||!J.q(a0.$1(m),"and")
q=r<100
f=!1
if(q)if(j){if(!J.q(a0.$1(u-1),"not")){p=!1
if(t.a===D.Z){o=B.b("^[a-z]",!0,!1)
if(o.b.test(t.b)){p=B.b("^\\d",!0,!1)
o=a2[l]
p=p.b.test(o.b)}}if(!p)if(g)if(!a2[l].f){p=$.a21()
o=a0.$1(n)
if(!p.b.test(o)){p=B.b("^(?:am|pm|more|less|percent|minutes?|hours?|days?|weeks?|miles?|people|years?|months?)$",!0,!1)
o=a0.$1(n)
if(!p.b.test(o))if(s<1000)if(!h||!i||t.f){p=!1
if(i)if(!A.e6x(a2,n))if(n<a2.length){o=a2[n]
if(o.a===D.aj){p=$.iS().j(0,o.c)
p=!p&&!t.f}}p=!p}else p=f
else p=f
else p=f}else p=f}else p=f
else p=f
else p=f}else p=f
f=p}if(k&&q||f){d.push(new A.bt(D.Z,t.b+" "+a2[l].b,"",s*100+r,e,!0,!0,0,e,!1,e,!1))
u=k?n:l
continue}}}d.push(t)}return d},
e6x(d,e){var w=d.length,v=e
for(;;){if(!(v<w&&d[v].a!==D.bU))break
if(d[v].a===D.Z)return!0;++v}return!1},
e4R(d,e){var w,v,u
for(w=e-1;w>=0;--w){v=d[w]
u=v.a
if(u===D.Z||u===D.bU)return!1
if(u===D.aj){v=$.iS().j(0,v.c)
v=!v}else v=!1
if(v)return!0}return!1},
rR:function rR(d,e){this.a=d
this.b=e},
bt:function bt(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
pU:function pU(d){this.a=d},
aE1:function aE1(){},
aE_:function aE_(d){this.a=d},
aE0:function aE0(){},
crG:function crG(d,e){this.a=d
this.b=e},
crF:function crF(d,e,f){this.a=d
this.b=e
this.c=f},
cve:function cve(d){this.a=d},
cvf:function cvf(){},
csU:function csU(d){this.a=d},
csF:function csF(d){this.a=d},
csO:function csO(d){this.a=d},
csE:function csE(){},
oC:function oC(d,e,f){this.a=d
this.b=e
this.c=f},
cvc:function cvc(){},
cvd:function cvd(d){this.a=d},
cvb:function cvb(d){this.a=d},
cv4:function cv4(){},
ec6(d){return $.d9j=d},
e8P(d){return d instanceof A.NZ&&d.bh.length!==0}},D,E,F,G,I,H,K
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
A.pW.prototype={}
A.Dv.prototype={}
A.aF5.prototype={
gDY(){var w,v,u,t,s,r,q,p=this,o=p.b
if(o===$){w=x.N
w=B.D(w,w)
for(v=p.a,u=v.length,t=0;t<v.length;v.length===u||(0,B.p)(v),++t){s=v[t]
r=s.b
r=B.E(r.toLowerCase(),"&","and")
q=B.b("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1)
r=C.b.c0(C.b.W(B.E(r,q," ")),B.b("\\s+",!0,!1))
w.n(0,s.a,new B.au(r,A.d9l(),B.y(r).i("au<1,i>")).a9(0," "))}p.b!==$&&B.aC()
p.b=w
o=w}return o},
guj(){var w=this.a
return new B.n(w,new A.aF6(),B.y(w).i("n<1>"))},
nj(d){var w,v,u,t,s,r,q,p=this,o=A.xb(d),n=o.length
if(n===0)return null
for(w=p.a,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){t=w[u]
if(p.gDY().h(0,t.a)===o)return t}if(n>=4)for(n=p.guj(),w=J.Z(n.a),n=new B.cj(w,n.b),v=x.s;n.k();){s=w.gu()
r=B.c(p.gDY().h(0,s.a).split(" "),v)
if(r.length>1&&C.c.j(r,o)&&!$.iS().j(0,o))return s}for(n=$.zW(),n=new B.cQ(n,B.F(n).i("cQ<1,2>")).gH(0);n.k();){q=n.d
if(q.b.b.B(0,new A.aFi(o))){t=p.vy(q.a)
if(t!=null)return t}}return null},
vy(d){var w,v,u,t,s,r=this,q=$.zW().h(0,d)
q.toString
for(w=r.guj(),v=J.Z(w.a),w=new B.cj(v,w.b),u=q.b;w.k();){t=v.gu()
s=r.gDY().h(0,t.a)
s.toString
if(u.B(0,new A.aFj(s)))return t}for(w=r.guj(),v=J.Z(w.a),w=new B.cj(v,w.b);w.k();){t=v.gu()
if(u.B(0,new A.aFk(" "+B.e(r.gDY().h(0,t.a))+" ")))return t}for(w=r.guj(),v=J.Z(w.a),w=new B.cj(v,w.b),q=q.c;w.k();){u=v.gu()
if(q.j(0,u.c))return u}return null},
Gx(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=" "+A.cOT(d)+" "
for(w=this.a,v=w.length,u=null,t=0,s=0;s<w.length;w.length===v||(0,B.p)(w),++s){r=w[s]
for(q=r.r,p=q.length,o=0;o<q.length;q.length===p||(0,B.p)(q),++o){n=q[o]
m=n.length
if(m>t){l=B.E(n.toLowerCase(),"&","and")
k=B.b("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1)
l=C.b.W(B.E(l,k," "))
l=B.ep(j," "+l+" ",0)}else l=!1
if(l){t=m
u=r}}}return u},
a06(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3="[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",a4=a1.guj(),a5=B.a0(new B.n(a4,new A.aF9(a1,a6),a4.$ti.i("n<u.E>")))
if(a5!=null)return new B.d(a5,a2)
for(a4=a6.e.a,w=a4.length,v=a6.c,u=0;t=a4.length,u<t;a4.length===w||(0,B.p)(a4),++u){s=a4[u]
r=a1.vy(s)
t=r!=null
if(t&&s==="pets"){q=$.cNx().h(0,s)
q.toString
p=new A.aFa(a6)
o=new B.n(q,p,B.y(q).i("n<1>"))
for(q=C.c.gH(q),p=new B.cj(q,p);p.k();){n=q.gu()
for(m=a1.guj(),l=J.Z(m.a),m=new B.cj(l,m.b),n=n.b;m.k();){k=l.gu()
j=k.b
j=B.E(j.toLowerCase(),"&","and")
i=B.b(a3,!0,!1)
j=C.b.W(B.E(j,i," "))
if(n.b.test(j))return new B.d(k,a2)}}q=$.cNx().h(0,s)
q.toString
if(C.c.B(q,new A.aFb(r))&&!o.ga2(0)){h=o.gH(0)
if(!h.k())B.a2(B.aT())
return new B.d(r,h.gu().a)}}if(t)return new B.d(r,s==="fuel"&&C.c.gE(a4)!=="fuel"?"Car":a2)
g=$.cNx().h(0,s)
if(g==null)continue
for(t=g.length,f=a2,e=0;e<g.length;g.length===t||(0,B.p)(g),++e){d=g[e]
for(q=a1.guj(),p=J.Z(q.a),q=new B.cj(p,q.b),n=d.c.b,m=d.b;q.k();){l=p.gu()
k=l.b
k=B.E(k.toLowerCase(),"&","and")
j=B.b(a3,!0,!1)
k=C.b.W(B.E(k,j," "))
if(!m.b.test(k))continue
if(n.test(v))return new B.d(l,a2)
if(f==null)f=new B.d(l,d)}}if(f!=null){a0=B.a0(new B.n(g,new A.aFc(a6),B.y(g).i("n<1>")))
a4=f.a
w=a0==null?a2:a0.a
return new B.d(a4,w==null?$.zW().h(0,s).a:w)}}if(t===0||!F.a0R.j(0,C.c.gE(a4)))for(a4=a1.guj(),w=J.Z(a4.a),a4=new B.cj(w,a4.b);a4.k();){v=w.gu()
t=B.b("^(?:online )?shopping$|^purchases?$|^einkaufen$",!0,!1)
q=v.b
q=B.E(q.toLowerCase(),"&","and")
p=B.b(a3,!0,!1)
q=C.b.W(B.E(q,p," "))
if(t.b.test(q))return new B.d(v,a2)}return F.qy}}
A.aFl.prototype={
GG(d,e){var w,v,u,t,s,r,q,p,o=B.H(x.N)
for(w=this.b,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u)o.D(0,w[u].b)
for(v=J.Z(e),t=B.y(w),s=t.i("n<1>"),t=t.i("ed<1,i>");v.k();){r=v.gu()
if(r.at||r.a===0)continue
if(C.c.B(d,new A.aFq(r)))continue
if(this.aBE(Math.abs(r.a)))continue
q=o.a===1?o.gU(0):B.a0(new B.ed(new B.n(w,new A.aFr(r),s),new A.aFs(),t))
if(q!=null){p=E.El(q)
r.ch=p.a
if(!p.b)r.f=!0}}},
aBE(d){var w=!1
if(C.e.S(d,100)===0)if(!C.c.B(this.b,new A.aFn(d))){w=B.b("(?<!\\d)"+C.e.a6(d,100)+"\\.00(?!\\s*(?:dollars|\\d))",!0,!1)
w=w.b.test(this.a)}return w}}
A.apD.prototype={
gqV(){var w,v,u=this,t=u.e
if(t===$){w=u.d
v=B.an(B.L(w),B.W(w),B.ac(w),0,0,0,0)
u.e!==$&&B.aC()
u.e=v
t=v}return t},
gjt(){var w=B.v(this.b,x.a)
C.c.C(w,this.f)
return w},
aXz(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=new A.c1b(j),h=new A.c19(j),g=new A.c1c(),f=new A.c14(j,new A.c15(j)),e=j.c,d=$.dBh().q(e)
if(d==null)d=$.dBe().q(e)
if(d!=null){e=d.b
w=e[1]
w.toString
v=i.$1(w)
w=v.b
u=B.aA(w)
if(u==null)return v
t=B.c([],x.R)
e=e[2]
e.toString
f.$3(u,e,t)
e=x.a
s=B.v(v.a,e)
C.c.C(s,t)
e=B.v(w,e)
C.c.C(e,t)
return new B.I(s,e,v.c)}d=$.dB2().q(e)
r=B.aA(J.bI(j.b,new A.c12()))
if(d!=null&&r!=null){e=d.b[1]
e.toString
w=j.f
f.$3(r,e,w)
return new B.I(j.gjt(),w,B.H(x.a))}q=new A.c17()
d=$.dBa().q(e)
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
return i.$1(C.b.W(o+" "+B.e(w[2])+" "+B.e(w[4])+", "+o+" "+B.e(w[3])+" "+B.e(w[5])))}d=$.dBc().q(e)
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
return i.$1(B.e(w)+" "+B.e(s)+", "+B.e(p)+" "+B.e(g.$1(n-h.$1(e))))}d=$.dB5().q(e)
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
return i.$1(B.e(w)+" "+B.e(g.$1(s-h.$1(p)))+", "+B.e(e[3])+" "+B.e(e[4]))}d=$.dB7().q(e)
if(d!=null){w=d.b
s=w[1]
s.toString
s=h.$1(s)
w=w[3]
w.toString
w=s>h.$1(w)}else w=!1
if(w){e=d.b
v=i.$1(B.e(e[2])+" "+B.e(e[1]))
m=A.zm(j.a,v.a,B.e(e[3])+" "+B.e(e[4]),j.d).iO()
e=B.v(v.b,x.a)
C.c.C(e,m.b)
return new B.I(m.a,e,v.c)}d=$.dBb().q(e)
if(d!=null){e=d.b[3]
e.toString
return i.$1(e)}d=$.dB4().q(e)
if(d!=null){e=d.b[1]
e.toString
v=i.$1(e)
l=j.a.giZ().vy("gifts")
e=v.b
w=J.al(e)
if(w.gt(e)>1&&l!=null)for(e=w.gH(e),w=l.a;e.k();){s=e.gu()
if(!(s.x!=null&&s.w!=null)&&s.y==null){s.b=w
s.y=null
s.f=s.Q=!1
s.as=null}}return v}d=B.b("^(.*\\d.*\\d)[\\s,.]+(?:no|sorry|wait)[\\s,]+(.*\\d.*\\d.*)$",!1,!1).q(e)
if(d!=null){e=new A.c18(j)
w=d.b
s=w[1]
s.toString
k=e.$1(s)
s=w[2]
s.toString
m=e.$1(s)
e=J.al(k)
if(e.gt(k)>1&&J.aD(m)>=e.gt(k)&&B.bi(k,0,x.N).aL(0,new A.c13(m))){e=w[2]
e.toString
return i.$1(e)}}return null},
b4V(){var w,v,u,t,s,r,q,p,o,n=this,m=n.aXz()
if(m!=null)return m
w=n.c
v=$.dBf().q(w)
if(v!=null){w=n.a
u=v.b
t=u[1]
t.toString
s=n.d
r=A.zm(w,n.b,t,s).iO()
q=A.zm(w,r.a,"make it "+B.e(u[2]),s).iO()
s=r.b
u=x.a
w=B.v(s,u)
C.c.C(w,q.b)
u=B.br(r.c,u)
u.C(0,q.c)
return new B.I(q.a,w,u.dq(J.dPU(s)))}p=$.dB8().q(w)
if(p==null)return null
w=new A.c1Y(n)
u=p.b
t=u[2]
t.toString
t=w.$1(t)
s=u[4]
s.toString
o=t-w.$1(s)
if(o<=0)return null
return A.zm(n.a,n.b,B.e(u[1])+C.h.aq(o/100,2)+", "+B.e(u[3])+" "+B.e(u[4]),n.d).iO()},
b47(){var w,v,u,t,s=this,r=B.b("\\b(?:of (?:that|which|it)|from that)\\b",!0,!1),q=B.v(s.gjt(),x.a),p=q.length,o=s.c,n=r.b,m=s.f,l=B.y(m).i("n<1>"),k=0
for(;k<q.length;q.length===p||(0,B.p)(q),++k){w=q[k]
v=!0
if(w.e){u=w.db
if(u!=null)if(u.a!==w.a){v=w.dx
if(v==null)v=""
v=!n.test(v)}}if(v)continue
t=B.aA(new B.n(m,new A.c1N(w),l))
if(t==null||t.a!==w.a)continue
if(n.test(o.toLowerCase()))v=m.length<2
else{v=B.b("^\\W*and\\b",!0,!1)
v=!v.b.test(o)}if(v)continue
if(!C.c.V(m,w)){w.e=!1
s.r.D(0,w)}return}},
b4N(){var w,v,u,t,s,r,q,p,o=this,n=o.c,m=$.dBg().q(n)
if(m==null)return null
w=m.b
v=C.b.N(n,0,w.index)
w=w[1]
w.toString
w=A.di(w).a
u=B.a0(new B.n(w,new A.c1O(),B.y(w).i("n<1>")))
if(u!=null){n=B.b("\\d.*\\d",!0,!1)
n=!n.b.test(v)}else n=!0
if(n)return null
t=o.f8(u,D.ch)
s=new A.c1S()
n=o.a
w=B.c([],x.R)
for(r=o.b,q=J.Z(r);q.k();)w.push(q.gu().aR())
q=o.d
p=A.zm(n,w,v,q).iO()
w=p.b
if(J.aD(w)>=2)w=!J.q(s.$1(w),t)&&!J.q(s.$1(p.a),t)
else w=!0
if(w)return null
return A.zm(n,r,v,q).iO()},
aNY(){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.c,i=$.dBd().q(j)
if(i==null||!C.b.j(C.b.N(j,0,i.b.index),B.b("[a-zA-Z]",!0,!1)))return null
w=C.b.v(C.b.v(C.b.F(C.b.a5(j,i.gbq()),B.b("^or .*i think(?: it was)? (?=\\S*\\d\\W*$)",!1,!1),"or "),B.b("\\b(them|those|the) two\\b",!1,!1),new A.c_S()),B.b("^both ([a-z ]+?) and (yesterday|today|paypal|cash|card)\\W*$",!1,!1),new A.c_T())
v=B.b("^(?:forget|scratch|delete|cancel) (?:that|it)\\b[\\s,.]*(?=[a-z].*\\d)",!1,!1).q(w)
j=B.c([C.b.N(j,0,i.b.index)],x.s)
u=v==null
if(!u){t=v.b[0]
t.toString
j.push(t)}u=u?null:v.gbq()
j.push(C.b.a5(w,u==null?0:u))
s=k.b
u=x.R
r=B.c([],u)
t=x.a
q=B.H(t)
for(p=j.length,o=k.a,n=k.d,m=0;m<j.length;j.length===p||(0,B.p)(j),++m){l=new A.apD(o,s,j[m],n,B.c([],u),B.H(t)).iO()
s=l.a
C.c.C(r,l.b)
q.C(0,l.c)}return new B.I(s,r,q.dq(B.e9(r,t)))},
iO(){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.b4V(),j=k==null?l.b4N():k
if(j==null)j=l.aNY()
if(j!=null)return j
k=l.c
w=C.b.F(k,B.b("(?<=\\d.*\\b(?:month|monthly|year|yearly|week|weekly)\\b.*)[\\s,]+(?:and\\s+)?(?:from|starting|as of)\\s+(?:january|february|march|april|may|june|july|august|september|october|november|december)\\s+[$\xa3\u20ac]?(?:3[2-9]|[4-9]\\d|\\d{3}|\\d+[.,]\\d\\d)\\W*$",!1,!1),"")
v=B.b("[\\s,.]*\\b(?:(?:and\\s+)?(?:with|add|make)\\s+(?:a\\s+|the\\s+)?)?(?:note|memo)(?:\\s*:|\\s+(?:that\\s+says|saying|down))?\\s+(?!pad|book)(.+)$",!1,!1).q(w)
if(v!=null)if(!J.df(l.b,new A.c20())){u=B.b("\\d|\\b(?:note|memo)\\s*:",!0,!1)
u=u.b.test(w)}else u=!0
else u=!1
if(u){u=v.b
t=u[1]
t.toString
t=C.b.W(t)
s=B.b("[.,;!?\\s]+$",!0,!1)
l.w=A.l5(B.E(t,s,""))
w=C.b.N(w,0,u.index)}r=A.di(C.b.v(C.b.F(B.ap(w,B.b("(\\d (?:in )?(?:cash|paypal)) (?=(?!(?:from|to|into|onto|for|and|at|in|on|out|back|account|payment|then|machine)\\b)[a-z][^\\d,]* [$\xa3\u20ac]?\\d)",!1,!1),new A.c21(),null),B.b("(?<=\\d[\\s,.]+)(?:fifty[ -]fifty|50[ /-]50)(?=\\s+with\\b|\\W*$)",!1,!1),", split in half"),B.b("^(.*?)\\b(?:every month|monthly)\\b(.*\\d.*?)[\\s,]+on the (\\d{1,2}(?:st|nd|rd|th))\\W*$",!1,!1),new A.c22()))
if(A.e_6(l,r))return new B.I(l.gjt(),l.f,l.r)
A.e_9(l,r)
l.aQg(r)
if(!l.aBX(r))l.a7y(r.a)
if(l.w!=null){u=l.f
q=B.aA(u)
if(q==null)q=B.aA(J.bI(l.b,new A.c23()))
if(q!=null){if(!C.c.j(u,q))l.r.D(0,q)
u=l.w
u.toString
q.c=u}}for(u=l.b,t=J.aW(u),s=t.gH(u),p=l.f,o=l.r;s.k();){n=s.gu()
if(n.e&&n.at&&n.y!=null&&C.c.B(p,new A.c24(n))){n.e=!1
o.D(0,n)}}for(s=p.length,m=0;n=p.length,m<n;p.length===s||(0,B.p)(p),++m){q=p[m]
q.fy=k
q.Oz()}if(n!==0){l.b47()
for(k=t.gH(u);k.k();)k.gu().dy=!1}return new B.I(l.gjt(),p,o)},
aBX(d){var w,v,u,t,s,r,q,p,o,n,m=J.bI(this.b,new A.bZJ()),l=B.v(m,m.$ti.i("u.E"))
m=d.a
w=B.y(m).i("n<1>")
v=B.v(new B.n(m,new A.bZK(),w),w.i("u.E"))
m=l.length
w=!0
if(m>=2)if(v.length===m){m=B.b("^(?:!!? )?(?:(?:no|they|they're|are|were|it's) )*(?:both|all)\\b.*(?:\\bwrong\\b|\\bshould\\b|\\bincorrect\\b|\\bnot right\\b|!!)",!0,!1)
w=d.gbZ()
m=!m.b.test(w)}else m=w
else m=w
if(m)return!1
for(m=this.r,w=x.U,u=0;u<l.length;++u){t=l[u]
s=t.aR()
s.db=null
t.db=s
s=v[u]
r=B.c([],w)
for(q=t.c.toLowerCase().split(" "),p=q.length,o=0;o<p;++o){n=q[o]
if(n.length!==0)r.push(A.oB(n,n))}s=Math.abs(this.f8(s,r))
t.a=t.a<0?-s:s
m.D(0,t)}return!0},
aQg(d){var w,v,u,t,s,r,q,p=this
d.bS(B.b("(?<![^ ])(?:(?:in |for |about |after )?\\$?\\d+ (?:minutes?|mins?|hours?|hrs?|miles?|km|kilometers?|kilometres?|kg|kilos?|grams?|g|lbs?|oz|ounces?|gallons?|liters?|litres?|ml|nights?|degrees?|inch(?:es)?|feet|gb|tb|calories|steps|points|stops)(?: of)?)(?![^ ])",!0,!1),new A.c01())
d.bS(B.b("(?<![^ ])(?:(?:somewhere |something )?between (\\$?\\d+) and (\\$?\\d+)(?:(?: ,)?(?: so| well)? (?:let's say|say|call it|let's go with|put) (\\$?\\d+))?)(?![^ ])",!0,!1),new A.c02())
d.bS(B.b("(?<![^ ])(?:\\$?\\d+ percent(?: (?:off|discount|tip))?)(?![^ ])",!0,!1),new A.c03())
d.bS(B.b("(?<![^ ])(?:(?:me and |us |all )?(?:for |of |with )?\\d{1,2} (?:people|persons|adults|friends|guys|of us|of them|co-?workers|colleagues|kids(?= .*\\d)|children(?= .*\\d)))(?![^ ])",!0,!1),new A.c05(d))
A.a1e(d,p.d,!1)
for(w=d.a.length-2,v=x.F;w>0;--w){u=d.a
t=!1
if(u[w].x!=null)if(u[w-1].a===D.Z){s=u[w+1]
if(s.a===D.aj){t=$.iS().j(0,s.c)
t=!t}}if(t){t=w+1
s=B.y(u)
r=s.c
s=s.i("cg<1>")
q=new B.cg(u,0,t,s)
q.e3(u,0,t,r)
q=B.v(q,v)
q.push(D.F3)
s=new B.cg(u,t,null,s)
s.e3(u,t,null,r)
C.c.C(q,s)
d.a=q}}d.bS(B.b("(?<![^ ])(?:in (?:the next )?(?:\\d{1,2}|a|a few) (?:days?|weeks?|months?|years?))(?![^ ])",!0,!1),new A.c06())
if(A.dH(d.a).length===0)d.bS(B.b("(?<![^ ])(?:(?:at|by|around|until|till) (\\d{1,2})(?=$| [,.]| and| tomorrow| \\^))(?![^ ])",!0,!1),new A.c07())
d.bS(B.b("(?<![^ ])(?:(?:line|number|gate|platform|iphone|ipad|ps|playstation|galaxy|pixel|room|route|bus|terminal|flight|episode|season|part|volume|chapter|version|windows|table|highway|interstate|exit|aisle|pump|section|zone|size|level|year|grade|unit|apartment|fifa|formula|bay|kiosk number|register|lane|spot|page|chapter) (\\d{1,4}))(?![^ ])",!0,!1),new A.c08(d))
p.aWt(d)
p.aRk(d)
p.a.GH(d)
p.aRB(d)
p.aIl(d)},
aRB(d){var w,v,u,t=B.H(x.N)
for(w=J.Z(this.b);w.k();){v=w.gu()
if(v.e)t.C(0,A.KY(v))}for(w=A.uz(d.a),v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u)t.D(0,w[u].c)
d.bS(B.b("(?<![^ ])(?:(?:, )?(?:it was |that was )?(?:not|wasn't) (?:at |the |from |for )*([a-z][^ ]*)(?: (?:,|but|it was|that was))*)(?![^ ])",!0,!1),new A.c0z(this,t,d))},
aWt(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h
d.bS(B.b("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){0,4}?)(?:(?:at|for|,) )?(\\$?\\d+) (?:each|apiece|a piece|a pop|per (?:person|piece|ticket|item|head)|a head))(?![^ ])",!0,!1),new A.c0Y(this))
d.bS(B.b("(?<![^ ])(?:(\\$?\\d+) (?:each|apiece)(?: for)?)(?![^ ])",!0,!1),new A.c0Z())
d.bS(B.b("(?<![^ ])(?:(\\d{1,2}) x (\\$?\\d+)|(\\d{1,2}) times (\\$?\\d+))(?![^ ])",!0,!1),new A.c1_(this))
w=d.a
v=B.H(x.S)
for(u=w.length-2;u>=0;--u){t=w[u]
s=!0
if(t.a===D.Z)if(!t.f){s=t.e
s=(s==null?99:s)>30}if(s)continue
r=u+1
q=w[r]
s=!1
if(u>0)if(w[u-1].c==="for"){p=t.e
p.toString
if(p>1)if(p<13)if(q.a!==D.Z){if(q.c===","){s=u+2
s=s<w.length&&w[s].a===D.Z}}else s=!0}if(s){o=q.a===D.Z?u+2:u+3
if(o<w.length){s=w[o]
s=s.a!==D.aj||s.c==="and"}else s=!0
if(s)v.D(0,u)
continue}if(q.a!==D.aj)continue
s=q.c
p=!1
if(s==="for"){n=u+2
if(n<w.length)if(w[n].a===D.Z){p=t.e
p=(p==null?0:p)<13}}if(p){v.D(0,u)
continue}p=$.iS().j(0,s)
if(!p){p=B.b("^(?:groceries|clothes|dollars?)$",!0,!1)
s=p.b.test(s)}else s=!0
if(s)continue
m=r
for(;;){if(m<w.length)s=(w[m].a!==D.Z||v.j(0,m))&&w[m].a!==D.bU
else s=!1
if(!s)break;++m}s=w.length
if(m>=s||w[m].a!==D.Z||m-u>10)continue
p=m+1
l=p<s?w[p]:null
k=C.c.B(C.c.aZ(w,r,Math.min(m,u+4)),new A.c10())||C.c.B(A.dH(C.c.aZ(w,r,m)),new A.c11())
s=B.b("^(?:for|at|were|was|came|cost|to|is|of)$",!0,!1)
p=w[m-1]
j=s.b.test(p.c)
i=!0
if(l!=null)if(l.a===D.aj){s=$.iS()
p=l.c
s=s.j(0,p)
if(s){s=B.b("^(?:for|on|at|and)$",!0,!1)
s=!s.b.test(p)}else s=!1
s=s||p==="and"||p==="at"||p==="on"
i=s}h=A.e0j(w,u)
s=!1
if(k){p=!j
if(!p||i)s=!(h&&p)}if(s)v.D(0,u)}if(v.a===0)return
s=B.c([],x.U)
for(u=0;u<w.length;++u)if(!v.j(0,u))s.push(w[u])
d.a=s},
aRk(d){var w,v,u=B.aA(J.bI(this.b,new A.c0k()))
if(u!=null&&u.at&&u.y!=null)d.bS(B.b("(?<![^ ])(?:^(?:and |also |then )+(?:a |another |one |another one |maybe )*(?:called |named |for |category (?:called |named )?)?([a-z][^ ]+(?: (?:and |& )?[a-z][^ ]+)?)$)(?![^ ])",!0,!1),new A.c0l())
if(!C.b.j(d.gbZ(),"categor"))return
d.bS(B.b("(?<![^ ])(?:(?:in |into |under )?(?:the |that )?same category(?: too| as well)?)(?![^ ])",!0,!1),new A.c0m())
w=new A.c0t()
v=new A.c0i(d,new A.c0g(),w)
v.$2(B.b("(?<![^ ])(?:((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) (?:as|is) (?:a |its |my )?(?:new |own |separate )?category)(?![^ ])",!0,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? |in |into |under |to |with |as |put (?:it|that|this|them) (?:in|into|under) )*(?:a |an |the |its |it's |their |some |one |another )*(?:brand )?(?:new|separate|own|extra|additional) categor(?:y|ies)(?: please)?(?: for (?:it|that|this))?(?: (?:called|named|name it|call it|titled|labeled|labelled|for|which is called|that's called|and call it|and name it|is|,|:|should be called|with the name))*(?: ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))?)(?![^ ])",!0,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:put|file|move) (?:it|that|this|them) )?(?:in|into|under|to) (?:a |an |the )?category (?:called|named) ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))(?![^ ])",!0,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? (?:a |an |the |another )?categor(?:y|ies)(?: (?:called|named|name it|call it|titled|labeled|labelled|for|which is called|that's called|and call it|and name it|is|,|:|should be called|with the name))*(?: ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))?)(?![^ ])",!0,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? (?:a |an |the |another )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) category)(?![^ ])",!0,!1),1)
d.bS(B.b("(?<![^ ])(?:(?:put (?:it|that|this|them) )?(?:(?:in|into|under|to|as|for) )?(?:the |my )?category (?:is |should be |called |to |, )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3})|(?:(?:in|into|under|to|as) )(?:the |my )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) category)(?![^ ])",!0,!1),new A.c0n(w))
d.bS(B.b("(?<![^ ])(?:\\* (?:for (?:it|that|this|them)|and put (?:it|that|this|them) (?:in (?:there|it)|there)|please))(?![^ ])",!0,!1),new A.c0o())
d.bS(B.b("(?<![^ ])(?:(?:in(?:to)?|under) (?:there|it))(?![^ ])",!0,!1),new A.c0p())},
aIl(d){d.bS(B.b("(?<![^ ])(?:(?:that|it|this|they)(?:'s| was| is| were) (?:actually|really|well))(?![^ ])",!0,!1),new A.c_K())
d.bS(B.b("(?<![^ ])(?:(?:(?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|, |\\.|um|uh|but|and|ah) )*(?:no(?! (?:idea|problem|problems|more|longer|one|thanks|thank|worries|wonder|clue|matter|way|name|frills|nothing|big|joke|kidding|money|cash|fixed|recurring))|nope|sorry|i mean|i meant|correction|scratch that(?= .*\\d)|oops|my bad|my mistake|or rather|rather|i misspoke|that's wrong|that was wrong|that's not right|wrong)(?: (?:(?:no(?! (?:idea|problem|problems|more|longer|one|thanks|thank|worries|wonder|clue|matter|way|name|frills|nothing|big|joke|kidding|money|cash|fixed|recurring))|nope|sorry|i mean|i meant|correction|scratch that(?= .*\\d)|oops|my bad|my mistake|or rather|rather|i misspoke|that's wrong|that was wrong|that's not right|wrong)|(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|,|um|uh|it was|that was)(?=.))*)(?![^ ])",!0,!1),new A.c_L())
d.bS(B.b("(?<![^ ])(?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)(?: (?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|,|um|uh))*)(?![^ ])",!0,!1),new A.c_M())
d.bS(B.b("(?<![^ ])(?:!{1,2}(?: (?:, )?!{1,2})+)(?![^ ])",!0,!1),new A.c_N())},
a7y(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=B.aH([0],x.S),a9=B.H(x.N)
for(w=a6.b,v=J.aW(w),u=v.gH(w);u.k();){t=u.gu()
if(t.e)a9.C(0,A.KY(t))}for(u=a9.$ti,t=u.i("i3<1>"),u=u.c,s=B.y(b0),r=s.c,s=s.i("cg<1>"),q=0;q<b0.length;++q){p=b0[q]
o=p.a
if(o===D.fh)a8.D(0,q)
if(o===D.bU&&q+1<b0.length)a8.D(0,q)
n=q>0
if(n){m=p.c
m=m==="and"||m==="then"||m==="but"}else m=!1
if(m){l=C.c.aZ(b0,a8.ey(0,I.jx),q)
k=A.uz(l)
if(!(C.c.B(k,new A.c_0(a9))&&C.c.aL(l,new A.c_1())&&C.c.aL(k,new A.c_2(a9))))a8.D(0,q)}m=!1
if(n)if(o!==D.aj)if(o===D.Z){n=q+1
if(n<b0.length){m=B.b("^(?:of|more|less|extra)$",!0,!1)
n=b0[n]
n=m.b.test(n.c)}else n=m}else n=m
else n=!0
else n=m
if(n){n=new B.cg(b0,q,a7,s)
n.e3(b0,q,a7,r)
n=n.fO(0,9)
j=new B.au(n,new A.c_d(),n.$ti.i("au<aN.E,i>")).a9(0," ")+" "
n=$.dB9()
m=!1
if(n.b.test(j)){n=q-1
i=b0[n].a
if(i!==D.fh){h=!1
if(i===D.Z)if(p.c==="of"){i=B.b("^of (?:that|which) (?!was|is|for|went|goes)(?:[a-z][^ ]* ){0,2}\\$?\\d",!0,!1)
i=!i.b.test(j)}else i=h
else i=h
if(!i){m=B.b("^(?:of|delete|remove|cancel|keep|change|make|put|move|the|for|scratch|undo|forget|is|was|split|half|except|but|set|add|swap|on|at|in|clear|erase|drop|correct|scrap|wipe|all|some|most|me|pays|owes|pay)$",!0,!1)
n=b0[n]
n=!m.b.test(n.c)}else n=m}else n=m}else n=m
if(n)a8.D(0,q)
for(n=new B.i3(a9,a9.r,t),n.c=a9.e,m=q-1;n.k();){i=n.d
i=B.b("^(?:the |my )?"+B.eZ(i==null?u.a(i):i)+"(?:'s)?(?: one)? (?:was|were|is|should|came|cost)(?: |$)",!0,!1)
if(i.b.test(j)){g=b0[m].c
i=B.b("^(?:except|but|of|not)$",!0,!1)
if(!i.b.test(g))i=g!=="and"||a8.j(0,m)
else i=!1
if(i)a8.D(0,q)}}}if(o===D.aj){o=$.iS().j(0,p.c)
o=!o}else o=!1
if(o)a9.D(0,p.c)}f=B.v(a8,a8.$ti.c)
C.c.h7(f)
a9=x.U
e=B.c([],a9)
for(u=x.F,t=a6.f,s=x.a,r=a6.r,d=0;o=f.length,d<o;){n=f[d];++d
a0=C.c.aZ(b0,n,d<o?f[d]:b0.length)
o=B.a0(a0)
a1=(o==null?a7:o.a)===D.fh?C.c.gE(a0).c:""
o=B.c([],a9)
for(n=a0.length,a2=0;a2<a0.length;a0.length===n||(0,B.p)(a0),++a2){p=a0[a2]
if(p.a!==D.fh)o.push(p)}a3=a6.aV7(e)
n=a1==="!!"
if(n&&a3.length!==0){if(C.c.aL(a3,new A.c_e())&&!C.c.B(o,new A.c_f())){a4=a6.a9x(e)
if(a4.length===0)a5=a7
else{n=B.v(w,s)
C.c.C(n,t)
n=B.v(n,s)
C.c.C(n,a4)
a5=new A.z_(a6,n,o,a1,!0).iO()}if(a5!=null){o=B.v(a4,s)
C.c.C(o,a5.b)
C.c.C(t,o)
e=B.c([],a9)
continue}}if(A.dH(a3).length===0){n=B.v(w,s)
C.c.C(n,t)
if(n.length===0)a5=a7
else{n=B.v(w,s)
C.c.C(n,t)
a5=new A.z_(a6,n,o,a1,a6.y).iO()}if(a5!=null){C.c.C(t,a5.b)
o=a5.a
r.C(0,new B.n(o,v.gb9(w),B.F(o).i("n<1>")))
e=B.c([],a9)
a6.y=!0
continue}}if(A.uz(o).length!==0||C.c.B(o,new A.c_g())){n=B.y(a3).i("n<1>")
m=B.v(C.c.aZ(e,0,e.length-a3.length),u)
C.c.C(m,B.Ie(new B.n(a3,new A.c_h(),n),1,n.i("u.E")))
C.c.C(m,new B.n(a3,new A.c_i(o),n))
C.c.C(m,o)
e=m}else{n=B.v(e,u)
C.c.C(n,o)
e=n}continue}if(a3.length===0||n){a4=a6.a9x(e)
n=B.v(w,s)
C.c.C(n,t)
n=B.v(n,s)
C.c.C(n,a4)
if(n.length!==0){a5=new A.z_(a6,n,o,a1,a6.y).iO()
if(a5!=null){C.c.C(t,a4)
C.c.C(t,a5.b)
o=a5.a
r.C(0,new B.n(o,v.gb9(w),B.F(o).i("n<1>")))
e=B.c([],a9)
a6.y=!0
continue}}}a6.y=!1
n=B.v(e,u)
if(a1.length!==0)n.push(D.F3)
C.c.C(n,o)
e=n}C.c.C(t,a6.a9y(e,!0))
C.c.cQ(t,new A.c_j())},
aV7(d){var w,v,u,t=C.c.hM(d,new A.c0K())
if(t<0){w=A.uz(d)
return!new B.n(w,new A.c0L(),B.y(w).i("n<1>")).gH(0).k()&&!C.c.B(d,new A.c0M())?D.ch:d}v=C.c.jN(d,new A.c0N(),t)
if(v<0)return D.ch
u=C.c.dC(d,v)
return A.uz(u).length===0?D.ch:u},
a9y(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
if(d.length===0)return B.c([],x.R)
w=B.c([],x.U)
for(v=d.length,u=0;u<d.length;d.length===v||(0,B.p)(d),++u){t=d[u]
if(t.a===D.dP&&t.Q)w.push(t)}s=B.c([],x.R)
v=B.y(d).i("n<1>")
r=B.v(new B.n(d,new A.bZN(w),v),v.i("u.E"))
v=B.c([],x.t)
for(q=0;q<r.length;++q)if(r[q].a===D.Z)v.push(q)
if(v.length===0)for(v=C.c.gH(r),p=new B.cj(v,new A.bZO()),o=g.b,n=J.al(o);p.k();){m=v.gu()
if(n.ga2(o)||e)w.push(m)}else{l=g.aZr(r,v)
g.x=null
p=B.y(r).i("vL<1>")
k=B.a0(new B.n(new B.vL(r,new A.bZP(),p),new A.bZR(),p.i("n<u.E>")))
if(k!=null&&l.length>1)g.x=k.w
for(j=null,q=0;q<l.length;++q){i=g.aHq(l[q],r[v[q]],j)
if(i==null)continue
p=!1
if(j!=null)if(i.c==="Tip")p=!(i.x!=null&&i.w!=null)
if(p){p=j.a
o=Math.abs(Math.abs(p)+Math.abs(i.a))
j.a=p<0?-o:o
j.fr=Math.abs(i.a)
continue}s.push(i)
j=i}if(s.length!==0){p=B.b("\\band (?:then )?(?:once )?(?:again|the same again)(?: (?:in the (?:morning|afternoon|evening)|at (?:lunch|night|noon)|later|tonight|after lunch))?(?: [,.])*$",!0,!1)
v=new A.pU(C.c.dC(r,C.c.gG(v))).gbZ()
v=p.b.test(v)}else v=!1
if(v)s.push(C.c.gG(s).aR())
g.b_h(r,s)}for(v=w.length,p=g.d,o=g.a,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){h=w[u]
if(h.b.length!==0&&C.c.B(o.giZ().a,new A.bZS(h)))continue
s.push(E.b9a(A.cRZ(h),p))}return s},
a9x(d){return this.a9y(d,!1)},
b_h(d,e){var w,v,u,t,s,r,q,p,o,n,m,l
if(e.length<2)return
w=new A.pU(d).gbZ()
v=B.b("(?:^| )(?:both|all(?: (?:of (?:it|them|that)|three|four|together))?|everything)(?: (?:was|were|in|with|on|by|from|paid|bought|went))* [\\^@%]",!0,!1)
if(!v.b.test(w))return
v=B.y(d).i("n<1>")
u=B.aA(new B.n(d,new A.c1p(),v))
t=B.aA(new B.n(d,new A.c1q(),v))
s=t==null?null:t.z
v=B.aA(new B.n(d,new A.c1r(),v))
r=v==null?null:v.x
for(v=e.length,t=s!=null,q=u!=null,p=r!=null,o=this.d,n=0;n<e.length;e.length===v||(0,B.p)(e),++n){m=e[n]
if(p&&!m.at){m.z=r
m.d=this.Z7(r,0)}if(q){l=u.w
m.d=l===0?o:B.an(B.L(o),B.W(o),B.ac(o)-l,12,0,0,0)}if(t)l=!(m.x!=null&&m.w!=null)
else l=!1
if(l)m.ax=s.a}},
aZr(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
if(a2.length===1)return B.c([a1],x.g)
w=new A.c1g()
v=new A.c1d(new A.c1e(A.dH(a1)))
u=a2.length
t=x.g
s=B.c([],t)
for(r=0;q=r+1,q<u;r=q)s.push(C.c.aZ(a1,a2[r]+1,a2[q]))
p=x.c
o=B.c([],p)
for(n=x.t,m=0;m<=s[0].length;++m)o.push(new B.d(w.$2(C.c.aZ(a1,0,a2[0]),C.c.aZ(s[0],0,m))+v.$3(s[0],a2[0]+1,m),B.c([m],n)))
for(n=u-1,l=x.S,r=1;r<n;++r,o=k){k=B.c([],p)
for(j=r-1,m=0;i=s[r],m<=i.length;++m){h=v.$3(i,a2[r]+1,m)
for(g=null,f=0;i=s[j],f<=i.length;++f){e=o[f].a+w.$2(C.c.dC(i,f),C.c.aZ(s[r],0,m))+h
if(g==null||e<g.a-1e-9){i=B.v(o[f].b,l)
i.push(m)
g=new B.d(e,i)}}g.toString
k.push(g)}}for(d=null,f=0;f<o.length;++f){e=o[f].a+w.$2(C.c.dC(C.c.gG(s),f),C.c.dC(a1,C.c.gG(a2)+1))
if(d==null||e<d.a-1e-9)d=new B.d(e,o[f].b)}a0=d.b
t=B.c([],t)
for(r=0;r<u;++r){if(r===0)s=0
else{s=r-1
s=a2[s]+1+a0[s]}t.push(C.c.aZ(a1,s,r===n?a1.length:a2[r]+1+a0[r]))}return t},
Tv(d,e,f){var w,v,u,t,s,r,q=d.e
if(q==null||d.r||q<100)return d.d
w=A.FN(A.dH(e),e)
v=f==null
if(v){u=w==null?null:w.e.b
t=u}else t=f
if(t==null)t=25
u=w==null?null:w.e.a.length===0
if(u!==!1&&v&&d.f)return q*100
v=new A.bZZ(t)
u=C.e.S(q,100)
s=v.$1(q)
r=d.f?1:0
u=u===0?1.2:0
return v.$1(q/100)-0.3<s-r-u?q:q*100},
f8(d,e){return this.Tv(d,e,null)},
aHq(a9,b0,b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=this,a5=null,a6=new A.pU(a9).gbZ(),a7=B.b(" ?[.,]",!0,!1),a8=B.E(a6,a7,"")
a7=B.y(a9)
w=a7.i("n<1>")
v=B.v(new B.n(a9,new A.c_s(),w),w.i("u.E"))
u=B.a0(new B.n(a9,new A.c_t(),w))
a7=a7.i("ed<1,f2>")
t=new B.ed(new B.n(a9,new A.c_u(),w),new A.c_z(),a7)
s=B.a0(new B.n(t,new A.c_A(),a7.i("n<u.E>")))
if(s==null)s=B.a0(t)
r=B.a0(new B.n(a9,new A.c_B(),w))
a7=u==null
w=a7?a5:u.w
if(w==null)w=a4.x
q=a4.Z7(s,w==null?0:w)
w=b1!=null
p=!1
if(w)if(!(b1.x!=null&&b1.w!=null)){o=B.b("^(?:and |plus )*(?:the )?(?:bottle |can )?deposit \\$?\\d+$",!0,!1)
n=C.b.W(a8)
o=o.b.test(n)
p=o}m=p?a5:a4.b2F(a9,b0,a8)
if(m!=null){a7=new E.aK(a4.Tv(b0,D.ch,300),a5,"",q,a4.Us(a9),m.a,m.b,a5,!1,!1,a5)
a7.z=s
return a7}o=B.b("\\b(?:almost bought|nearly bought|didn't (?:buy|get|pay|spend)|did not (?:buy|get|pay)|(?:should|would|could) have (?:cost|been|paid)|instead of paying|reduced from|down from|was originally|originally|normally|usually costs?|used to (?:cost|be))\\b",!0,!1)
if(o.b.test(a6))return a5
o=a4.a
l=o.oT(v)
k=l.a
j=l.b
i=l.c
h=A.dH(v)
g=A.FN(h,v)
n=B.b("(?:^| )(?:tip|tips|gratuity)(?: |$)",!0,!1)
if(n.b.test(a6)&&h.length===0&&w)j="Tip"
f=a4.aOF(a8,g)
n=a5
if(f){if(!J.q(g==null?a5:B.a0(g.e.a),"income")){n=B.b("\\bsold\\b.*\\b(?:car|van|truck|boat|motorbike|motorcycle|camper)\\b",!0,!1)
if(n.b.test(a8))n=4000
else{n=B.b("\\b(?:got|was|been) paid\\b(?! back)|\\bpaid me\\b(?! back)|\\bfrom (?:my |the )?(?:work|job|boss|employer|client|customer|insurance|landlord|inheritance)\\b",!0,!1)
if(n.b.test(a8))n=1500
else{n=B.b("\\btax\\b",!0,!1)
n=n.b.test(a8)?600:100}}}}else if((s==null?a5:s.a)===C.bn){n=g==null?a5:g.e.b
n=(n==null?15:n)*10}e=a4.Tv(b0,v,n)
if(e===0)return a5
if(f&&g!=null&&!g.e.c&&g.c==="tips from work")j="Tips"
n=!1
if(f)if(g==null){n=B.b("\\b(?:got|was|been) paid\\b(?! back)",!0,!1)
n=n.b.test(a8)}if(n)k=k==null?o.giZ().vy("income"):k
d=B.b("(?:^| )(?:under|in|into|as|to|for) (?:the |my )?([a-z][a-z &]+)$",!0,!1).q(a8)
if(d!=null){o=o.a
a0=B.a0(new B.n(o,new A.c_C(d),B.y(o).i("n<1>")))
if(a0!=null){i=a5
k=a0}}o=f?e:-e
n=k==null
a1=n?a5:k.a
a2=new E.aK(o,a1,j,q,a4.Us(a9),a5,a5,a5,!1,!1,a4.aV5(a9,a8,g))
a2.z=s
if(i!=null)a2.as=i
if(s==null&&C.c.B(a9,new A.c_D()))a2.z=null
if(p)a2.b=b1.b
o=!1
if(w)if(n)if(r==null)if(h.length===0){a1=B.b("^(?:and )?\\$?\\d+ for (?:my |the )?[a-z][^ ]*$",!0,!1)
a3=C.b.W(a8)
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
a2.c=b1.c}if(r!=null)a4.Yr(a2,r)
if(C.b.j(a6,"same_category")&&w){a2.b=b1.b
a2.y=b1.y
a2.as=null
if(h.length===0)a2.c=""}return a2},
Z7(d,e){var w
if(d!=null)w=d.e?d.c:this.d
else{w=this.d
w=e===0?w:B.an(B.L(w),B.W(w),B.ac(w)-e,12,0,0,0)}return w},
Us(d){var w=B.y(d)
w=new B.ed(new B.n(d,new A.c1v(),w.i("n<1>")),new A.c1w(),w.i("ed<1,i>")).a9(0," ")
return B.E(w,"_"," ")},
Yr(d,e){var w,v
if(e.b.length===0){d.y=d.b=null
d.Q=!0
d.as=null
return}w=e.c
v=this.a.giZ().nj(w)
if(v!=null)d.fv(v.a)
else{d.b=null
d.y=A.cRZ(e)
d.Q=!1
d.as=null}if(d.c.toLowerCase()===w.toLowerCase())d.c=""},
aOF(d,e){var w,v,u,t=$.dOP()
if(t.b.test(d))return!1
t=e==null
if(J.q(t?null:B.a0(e.e.a),"income")){t=B.b("\\bspent\\b",!0,!1)
return!t.b.test(d)}w=B.b("\\b(?:fine|ticket|bill|charged)\\b",!0,!1)
if(w.b.test(d)){w=B.b("\\b(?:refund|sold|back|reimburse)",!0,!1)
w=!w.b.test(d)}else w=!1
if(w)return!1
w=$.dOM()
v=B.b("\\$?(\\d+)",!0,!1)
v=B.E(d,v,"1")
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
w=A.Lc(w)==null}else w=!0}else w=!1
if(w)return!0
if(t){t=B.b("\\b(?:got|get|had) (?:another )?\\$?\\d+ (?:from \\w+|for (?:my|our) birthday|for christmas)",!0,!1)
t=t.b.test(d)}else t=!1
if(t)return!0
t=B.b("^(?:plus|\\+) \\$?\\d+",!0,!1)
return t.b.test(d)&&J.dm(this.b)&&this.f.length===0},
aV5(d,e,f){var w=B.aA(new B.n(d,new A.c0I(),B.y(d).i("n<1>"))),v=w==null?null:w.z
if(v==null)return null
if(!v.d&&f!=null)return null
return v.a},
b2F(a4,a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="from|out of",a1="to|into|onto",a2={},a3=this.a
if(a3.b.length<2)return d
w=B.c([],x.O)
for(v=a4.length,u=0;u<a4.length;a4.length===v||(0,B.p)(a4),++u){t=a4[u].z
if(t!=null)w.push(t)}s=a3.ga1b().a
v=a3.gb6M()
r=v==null?d:v.a
v=new A.c1J(a6,w,new A.c1I(a6))
t=new A.c1L(a6)
q=v.$1("from|out of|off|off of|leaving")
a2.a=v.$1("to|into|onto|towards|toward|over to")
p=v.$1("in")
if(p!=r)if(a2.a==null)a2.a=p
v=B.y(a4).i("n<1>")
v=B.v(new B.n(a4,new A.c1x(),v),v.i("u.E"))
o=A.FN(A.dH(v),a4)
n=!1
if(o!=null)if(!D.eyw.j(0,B.a0(o.e.a))){v=B.b("^(?:security )?deposit$|^atm",!0,!1)
m=o.c
if(!v.b.test(m)){v=B.b("(?:revolut|monzo|starling|venmo|cash app|cashapp|zelle|wise|chase|n26|barclays|hsbc|lloyds|natwest|santander|halifax|nationwide|citi|citibank|wells fargo|capital one|bank of america|bofa|chime|ally|marcus|paypal|pay pal|klarna|apple pay|apple cash|google pay|skrill|bunq|vivid|piggy bank|[a-z]+ (?:account|card|fund)|savings|savings account|checking|credit card|cash)",!0,!1)
v=!v.b.test(m)}else v=n
n=v}v=$.dB6()
l=!0
if(!v.b.test(a6)){v=$.cXI()
if(!v.b.test(a6)){v=$.cXH()
v=v.b.test(a6)
l=v}}v=q==null
m=!v
if(m){k=a2.a
k=k!=null&&q!==k}else k=!1
if(k)return new B.d(q,a2.a)
if(w.length>=2&&w[0].a!==w[1].a&&!n){if(m)return new B.d(q,C.c.iX(w,new A.c1y(q)).a)
if(a2.a!=null)return new B.d(C.c.iX(w,new A.c1z(a2)).a,a2.a)
return new B.d(w[0].a,w[1].a)}k=$.dBi()
if(k.b.test(a6)&&!n&&r!=null){a3=!1
if(m)if(q!==s){a3=B.b("atm|withdr|cash",!0,!1)
a3=!a3.b.test(a6)}if(a3)return new B.d(q,s)
if(v){a3=B.a0(new B.n(w,new A.c1A(r),x.p))
a3=a3==null?d:a3.a
j=a3}else j=q
if(j==null)j=s
return j===r?d:new B.d(j,r)}if(n)return d
k=$.cXH().b
if(k.test(a6)){i=a2.a
if(i==null){h=B.a0(new B.n(w,new A.c1B(r),x.p))
i=h==null?d:h.a}if(r!=null)h=i==null||i===s
else h=!1
if(h)return new B.d(r,s)
if(i!=null)return new B.d(s,i)}h=$.cXI()
if(h.b.test(a6)&&w.length!==0){i=C.c.gE(w).a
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
if(C.c.gE(w).d)if(l){a3=B.b("\\b(?:move|transfer|took|take|pull)",!0,!1)
a3=a3.b.test(a6)}else a3=!1
else a3=!0
if(a3)return q===s?d:new B.d(q,s)
return d}w=$.dB3()
if(w.b.test(a6)&&A.uz(a4).length<3){i=a3.gRR()
if(i!=null&&i.a!==s)return new B.d(s,i.a)}if(!l){a3=B.b("\\bfrom\\b.*\\bto\\b",!0,!1)
a3=a3.b.test(a6)}else a3=!0
if(a3){f=t.$1(a0)
e=t.$1(a1)
if(f!=null&&e!=null)return new B.d(f,e)}return d}}
A.kp.prototype={}
A.z_.prototype={
gvB(){var w,v,u=this,t=u.f
if(t===$){w=J.bI(u.b,new A.bCr())
v=B.v(w,w.$ti.i("u.E"))
u.f!==$&&B.aC()
u.f=v
t=v}return t},
rB(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=this.gvB()
if(e.length===0)return f
w=B.b("(?:^| )the (first|second|third|fourth|last|latest|middle|previous|other|cheapest|most expensive|biggest|smallest|one before(?: that)?)(?: (?:one|entry|expense|amount|thing|item|two|2|purchase))?(?= |$)|(?:^| )(first|second|third|last)(?: one)?(?= (?:was|is|should|\\$?\\d))",!0,!1).q(d)
if(w!=null){v=w.b
u=v[1]
if(u==null){t=v[2]
t.toString
u=t}t=B.v(e,x.a)
C.c.cw(t,new A.bBP())
A:{if("first"===u){t=C.c.gE(e)
break A}if("second"===u){t=B.uY(e,1)
break A}if("third"===u){t=B.uY(e,2)
break A}if("fourth"===u){t=B.uY(e,3)
break A}if("middle"===u){t=e[e.length/2|0]
break A}if("previous"===u||"other"===u||"one before"===u||"one before that"===u){t=e.length
t=t<2?f:e[t-2]
break A}if("cheapest"===u||"smallest"===u){t=C.c.gE(t)
break A}if("most expensive"===u||"biggest"===u){t=C.c.gG(t)
break A}t=C.c.gG(e)
break A}if(t!=null){s=v[0]
r=s
r.toString
if(!C.b.bN(r," two")){s=s
s.toString
s=C.b.bN(s," 2")}else s=!0
if(!(s&&e.length>1))q=B.c([t],x.R)
else{t=B.y(e).c
q=u==="first"?B.bd(e,0,B.d3(2,"count",x.S),t).dv(0):B.bd(e,e.length-2,f,t).dv(0)}return new B.d(q,C.b.W(C.b.df(d,v.index,w.gbq()," ref")))}}v=$.awn()
p=B.b(v.b.test(d)?"(?:^| )(?:the |that )?(\\$?)(\\d+)(?: (?:one|entry))?(?= |$)":"(?:^| )the (\\$?)(\\d+)(?: (?:one|entry))(?= |$)",!0,!1).q(d)
if(p!=null){v=p.b
t=v[2]
t.toString
o=B.aA(new B.n(e,new A.bBQ(B.ar(t,f)),B.y(e).i("n<1>")))
if(o!=null)return new B.d(B.c([o],x.R),C.b.W(C.b.df(d,v.index,p.gbq()," ref")))}v=B.b("(?:^| )the transfer(?= |$)",!0,!1)
if(v.b.test(d)){o=B.aA(new B.n(e,new A.bBR(),B.y(e).i("n<1>")))
if(o!=null)return new B.d(B.c([o],x.R),C.b.F(d,"the transfer","ref"))}n=B.c([],x.A)
for(v=B.y(e).i("cR<1>"),e=new B.cR(e,v),e=new B.b1(e,e.gt(0),v.i("b1<aN.E>")),t=this.a.a.a,s=B.y(t).i("n<1>"),v=v.i("aN.E"),m=d;e.k();){r=e.d
if(r==null)r=v.a(r)
l=A.KY(r)
k=B.v(l,B.F(l).c)
C.c.cw(k,new A.bBS())
j=B.a0(new B.n(t,new A.bBT(r),s))
if(j!=null)k.push(j.b.toLowerCase())
for(l=k.length,i=0;i<k.length;k.length===l||(0,B.p)(k),++i){h=k[i]
w=B.b("(?<![^ ])(?:the |my |that |at |from )*"+B.eZ(h)+"(?:s|'s)?(?: (?:one|entry|expense|thing))?(?![^ ])",!0,!1).q(m)
if(w==null)continue
l=w.b
g=l[0]
g.toString
n.push(new B.aP(C.b.bJ(d,g),h.length,r))
r=l.index
l=l[0].length
g=C.b.bfy(" ref ",3)
o=B.fv(r,r+l,m.length,f,f)
m=m.substring(0,r)+g+m.substring(o)
break}}if(n.length===0)return f
C.c.cw(n,new A.bBU())
e=B.c([],x.R)
for(v=n.length,i=0;i<n.length;n.length===v||(0,B.p)(n),++i)e.push(n[i].c)
v=B.b("\\s+",!0,!1)
return new B.d(e,C.b.W(B.E(m,v," ")))},
oL(d){var w,v,u,t
for(w=J.aW(d),v=w.gH(d);v.k();){u=v.gu()
t=u.aR()
t.db=null
u.db=t}for(v=J.Z(this.b),u=this.c;v.k();){t=v.gu()
t.dx=w.j(d,t)?new A.pU(u).gbZ():null}},
iO(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=this,b6=null,b7=" ",b8=b5.c
if(C.c.B(b8,new A.bC5()))return b6
w=new A.pU(b8).gbZ()
v=B.b("(?<![^ ])[.,](?![^ ])",!0,!1)
w=B.E(w,v,b7)
v=B.b("\\s+",!0,!1)
u=C.b.F(C.b.F(C.b.W(B.E(w,v,b7)),B.b("^(?:(?:and|but|so|then|also|um|uh|please|okay|ok|yeah|yes|can you|could you|ah) )+",!0,!1),""),B.b("^(?:the )?(?:shop|store|place|amount|price|total|sum|date|day|category)(?: (?:was|is|should be|should have been)|(?= \\$?\\d))",!0,!1),"it was")
if(u.length===0)return b6
w=b5.gvB()
v=B.y(w).i("n<1>")
t=B.aA(new B.n(w,new A.bC6(),v))
if(t==null)t=B.aA(w)
s=B.b("^(?:undo(?: (?:that|it|this))?|bring (?:it|that|them) back|(?:no )?don't|don't delete (?:it|that)|keep (?:it|that|them)|(?:put|add) (?:it|that) back(?: in)?|as (?:it was )?before|leave it(?: as it was)?|the way it was|go back|(?:it|that) (?:wasn't|isn't|was not|is not)|(?:i )?changed my mind)$",!0,!1)
if(s.b.test(u)){b8=J.bI(b5.b,new A.bC7())
r=B.v(b8,b8.$ti.i("u.E"))
b8=r.length
if(b8===0)return C.b.ac(u,"undo")&&t!=null?b5.uk(B.c([t],x.R)):b6
for(q=0;q<r.length;r.length===b8||(0,B.p)(r),++q){p=r[q]
w=p.db
w.toString
b5.a9z(p,w)}return new A.kp(B.e9(r,B.y(r).c),C.j)}if(t==null)return b6
if(t.Q||t.y!=null){o=B.b("^(?:(?:call|name) (?:it|that) |(?:it's|it is|that's) (?:called )?|(?:called|named) |it should be (?:called )?|rename (?:it|that) (?:to )?|let's (?:say|call it) |maybe )?((?:[a-z][^ ]+)(?: (?:and |& )?[a-z][^ ]+)?)$",!0,!1).q(u)
n=o==null?b6:o.b[1]
if(n==null)n=""
s=n.length
m=!1
if(s!==0)if(t.Q||b5.d==="!!"||o.b[0].length>s)if(!$.iS().j(0,n)){s=$.awn()
s=!s.b.test(u)&&b5.Dk(n).length!==0}else s=m
else s=m
else s=m
if(s){l=n.split(b7).length
b5.oL(B.c([t],x.R))
w=B.y(b8).i("n<1>")
k=B.v(new B.n(b8,new A.bCi(),w),w.i("u.E"))
b8=B.bd(k,k.length-l,b6,B.y(k).c)
j=new A.bt(D.dP,new B.au(b8,new A.bCj(),b8.$ti.i("au<aN.E,i>")).a9(0,b7),n,0,b6,!1,!1,0,b6,!1,b6,!1)
if(t.at){t.y=A.cRZ(j)
t.Q=!1}else b5.a.Yr(t,j)
return new A.kp(B.aH([t],x.a),C.j)}}i=b5.Y5(u,t)
if(i!=null)return i
if(t.x!=null&&t.w!=null){s=B.b("^(?:it was |that was )?(?:the )?(?:other way (?:a)?round|reverse(?:d)?|opposite|backwards|vice versa|swapped)$",!0,!1)
s=s.b.test(u)}else s=!1
if(s){b5.oL(B.c([t],x.R))
h=t.w
t.w=t.x
t.x=h
return new A.kp(B.aH([t],x.a),C.j)}s=$.dv0()
g=s.q(u)
f=b5.rB(u)
e=B.aA(new B.n(w,new A.bCk(),v))
m=!1
if(e!=null){d=f==null
if(!d||g!=null)if(!C.c.B(b8,new A.bCl())){m=B.b("^(?:ref ?)+(?:was |were )?(?:too|also|as well|the same)$",!0,!1)
d=d?b6:f.b
if(d==null)d=C.b.F(u,s,"ref")
m=m.b.test(d)}}if(m){m=f==null?b6:f.a
if(m==null)m=w
d=B.y(m).i("n<1>")
a0=B.v(new B.n(m,new A.bCm(e),d),d.i("u.E"))
m=e.db
m.toString
if(a0.length===0)return b6
d=e.d.l(0,m.d)
a1=!d
a2=e.ax==m.ax
a3=!a2
j=e.b!=m.b||e.y!=m.y
a4=e.e!==m.e
if(!d||!a2||j||a4){b5.oL(a0)
for(b8=a0.length,q=0;q<b8;++q){p=a0[q]
if(a1)p.d=e.d
if(a3)p.ax=e.ax
if(j){p.b=e.b
p.y=e.y}if(a4)p.e=e.e}return new A.kp(B.e9(a0,B.y(a0).c),C.j)}}a5=B.b("(?: |^)(?:except|but|apart from|besides|other than)(?: for)? (.+)$",!0,!1).q(u)
a6=B.b("^(?:only|just) (?:keep |book |the |save )|^keep only |^keep (?!it)",!0,!1).q(u)
m=f==null
d=!m
if(d&&a5!=null&&g!=null){b8=a5.b
m=b8[1]
m.toString
m=b5.rB(m)
a7=m==null?b6:m.a
if(a7==null)a7=C.j
if(a7.length===0)return b6
a0=B.v(new B.n(w,new A.bCn(a7),v),v.i("u.E"))
w=$.awn()
if(w.b.test(u))return b5.uk(a0)
return b5.a79(a0,C.b.W(C.b.F(C.b.N(u,0,b8.index),s,b7)),!0,!0)}a2=!1
if(d)if(a6!=null){a2=B.b("\\d",!0,!1)
a2=!a2.b.test(u)}if(a2){b8=B.v(new B.n(w,new A.bCo(f),v),v.i("u.E"))
return b5.uk(b8)}v=$.awn()
if(v.b.test(u)){a2=B.b("\\d",!0,!1)
a8=m?b6:f.b
if(a8==null)a8=u
a2=!a2.b.test(a8)}else a2=!1
if(a2){if(g==null){b8=B.b("\\bstart over\\b",!0,!1)
b8=b8.b.test(u)}else b8=!0
if(b8)return b5.uk(w)
if(d)return b5.uk(f.a)
return b5.Dk(C.b.F(u,v,b7)).length===0?b5.uk(B.c([t],x.R)):b6}v=B.b("^(?:start (?:over|again|from scratch)|delete everything|clear (?:it|all|everything))$",!0,!1)
if(v.b.test(u))return b5.uk(w)
if(g!=null&&m)return b5.a79(w,C.b.W(C.b.F(u,s,b7)),!0,!0)
if(d){a0=f.a
a9=f.b
w=b5.b
v=J.aW(w)
b0=B.aA(v.aV(w,new A.bCp()))
s=b5.d
if(s==="!!"&&a9==="ref"&&b0!=null){b8=b0.db
b8.toString
b5.a9z(b0,b8)
b8=B.aH([b0],x.a)
b8.C(0,b5.uk(a0).a)
return new A.kp(b8,C.j)}b1=C.b.ac(a9,"ref")||C.b.j(a9," ref")
m=B.b("\\bref (?:(?:actually|really|also|only|should|too) )*(?:was|were|is|are|be|came|cost|costs|goes|belongs|wasn't|isn't|has|had|needs)\\b|^(?:change|make|move|put|set|update|switch|correct|edit|mark) ",!0,!1)
m=!m.b.test(a9)
b2=!0
if(m)if(s.length===0){if(!b5.e){s=B.b("^(?:the |)(?:first|second|third|last)",!0,!1)
s=s.b.test(u)}else s=b2
b2=s}b3=new B.n(b8,new A.bC8(),B.y(b8).i("n<1>")).gt(0)
if(b1)b8=b3>0&&!b2
else b8=!0
if(b8)return b6
b8=B.b("\\b(?:another|again|also got)\\b",!0,!1)
if(b8.b.test(u)&&b3>0)return b6
b8=B.b("\\bref\\b",!0,!1)
b8=B.E(a9,b8,b7)
s=B.b("\\s+",!0,!1)
b8=C.b.W(B.E(b8,s,b7))
b4=b5.aD8(a0,b8,!m||b2,!0)
if(b4!=null)return b4
if(b3===0)b8=b5.Dk(B.E(a9,"ref",b7)).length===0&&v.gt(w)>1
else b8=!1
if(b8){for(b8=v.gH(w);b8.k();)b8.gu().dy=!1
C.c.gG(a0).dy=!0
return new A.kp(B.H(x.a),C.j)}return b6}return b5.aD7(B.c([t],x.R),u,!1)},
a9z(d,e){d.a=e.a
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
d.fr=e.fr
d.db=null},
uk(d){var w,v,u
this.oL(d)
for(w=d.length,v=0;v<w;++v){u=d[v]
u.dy=u.e=!1}return new A.kp(B.e9(d,B.y(d).c),C.j)},
Dk(d){var w,v,u,t,s,r=B.c([],x.U)
for(w=d.split(" "),v=w.length,u=0;u<v;++u){t=w[u]
s=B.b("^[a-z\xe0-\xff]",!0,!1)
if(s.b.test(t))r.push(A.oB(t,t))}r=A.uz(r)
w=B.y(r).i("n<1>")
r=B.v(new B.n(r,new A.bBO(),w),w.i("u.E"))
return r},
Tx(e3,e4,e5,e6,e7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0=this,e1=null,e2=" "
if(e3.length===0)return e1
w=B.b("(?<![^ ])(?:that|it|this|they|those|these|them)(?:'s|'re)?(?![^ ])",!0,!1)
v=!e7
u=!0
if(v)if(!e6){t=B.b("^(?:(?:that|it|this|they|those|these)(?:'s|'re| was| is| were| are| should| came| cost| actually| only| goes| belongs| counts| wasn't| isn't| has| had| did)|(?:change|correct|make|put|move|set|mark|update|switch|book|log|pay) (?:that|it|this|them|those)|should be|was|were|is)(?= |$)",!0,!1)
t=t.b.test(e4)
u=t}t=e0.c
s=B.y(t).i("n<1>")
r=s.i("u.E")
q=B.v(new B.n(t,new A.bBs(),s),r)
p=B.aA(new B.n(t,new A.bBt(),s))
o=B.v(new B.n(t,new A.bBu(),s),r)
if(o.length>1){r=B.b("\\bnot (?:\\w+ )?@.*@",!0,!1)
r=r.b.test(e4)}else r=!1
if(r)n=o[1].z
else{r=B.a0(o)
n=r==null?e1:r.z}m=C.c.gG(e3).z!=null&&!C.c.B(t,new A.bBE())?A.e8Q(e4,e0.a.gqV()):e1
l=B.aA(new B.n(t,new A.bBF(),s))
k=B.a0(new B.n(t,new A.bBG(),s))
s=m==null
r=s?e4:C.b.F(e4,B.b("\\b(?:until|till|til|through|ends?|ending|stops|expires|runs out) .*",!0,!1),e2)
r=B.E(r,w,e2)
j=B.b("[\\^@%*]|\\$?\\d+(?![a-z\\d])",!0,!1)
i=B.E(r,j,e2)
h=C.c.gG(e3)
g=B.b("\\b(?:split|shared?|divid(?:e|ed))\\b(?:.* (?:by|in|into|between|among) (two|three|four|\\d+)| (\\d+|two|three|four) ways)?|\\bhalf\\b",!0,!1).q(e4)
if(g!=null){r=q.length
if(r!==0)if(r===1){r=B.b("\\b(?:by|in|into|between|among)\\b\\D{0,3}\\d|\\bways\\b",!0,!1)
r=r.b.test(e4)}else r=!1
else r=!0
r=r&&!C.c.B(e3,new A.bBH())}else r=!1
if(r){r=g.b
f=r[1]
if(f==null)f=r[2]
r=D.dDD.h(0,f)
if(r==null)r=B.aX(f==null?"":f,e1)
if(r==null){r=B.a0(q)
r=r==null?e1:r.e
e=r}else e=r
if(e==null)e=2
if(e>=2&&e<30){e0.oL(e3)
for(v=e3.length,d=0;d<v;++d){a0=e3[d]
t=a0.a
s=Math.abs(C.h.a7(Math.abs(t)/e))
a0.a=t<0?-s:s}return new A.kp(B.e9(e3,B.y(e3).c),C.j)}}r=B.b("^(?:(?:and|the|it was|that was|make it|make that|add) )*(?:twice|two of (?:those|them)|same (?:thing )?again|(?:it |that |this )?again|once more|another one|one more)$",!0,!1)
if(r.b.test(e4)&&q.length===0&&e4.split(e2).length<6&&e0.Dk(i).length===0){a1=C.c.gG(e3).aR()
a1.db=null
if(p!=null)a1.oy(p.w,e0.a.d)
return new A.kp(B.H(x.a),B.c([a1],x.R))}a2=e0.Dk(i)
r=q.length===0
a3=!r
a4=0
a5=0
if(a3){e=C.c.gG(q)
j=q.length
if(j===2){j=B.b("^[^\\d$]*\\$?\\d+ (?:and )?(?:not|instead of) ",!0,!1)
if(j.b.test(e4))e=C.c.gE(q)
else{j=B.b("\\bnot (?:for )?\\$?\\d+|from \\$?\\d+ to|\\d+ to \\$?\\d+",!0,!1)
if(!j.b.test(e4)){if(e6&&e3.length===2&&a2.length===0){e0.oL(e3)
for(v=e0.a,a6=0;a6<2;++a6){t=e3[a6]
s=Math.abs(v.f8(q[a6],e0.mb(t)))
t.a=t.a<0?-s:s}return new A.kp(B.e9(e3,B.y(e3).c),C.j)}return e1}}}else if(j>2)return e1
a7=e0.a.f8(e,e0.mb(h))
j=!1
if(q.length===1)if(a2.length===0)if(a7===Math.abs(h.a)){j=B.b("\\b(?:said|not|wrote|have|isn't|wasn't)\\b",!0,!1)
j=j.b.test(e4)}if(j)return new A.kp(B.H(x.a),C.j)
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
if(a9)if(a2.length===1)if(C.c.gU(a2).c.length>3)if(e4===C.c.gU(a2).c)if(q.length===0)if(A.dH(a2).length===0)if(e0.a.a.giZ().nj(e4)==null){b1=B.b("^(?:perfect|cool|fine|okay|stop|done|exactly|really|never|please|thanks|cancel|leave|listen|enough|finished|everything|nothing|great|good|sure|later|continue|help|hello|honey)$",!0,!1)
if(!b1.b.test(e4))b0=!(h.x!=null&&h.w!=null)&&!h.at}if(b0){e0.oL(B.c([h],x.R))
h.c=A.l5(C.c.gU(a2).b)
h.as=h.y=h.b=null
return new A.kp(B.aH([h],x.a),C.j)}b2=e1
b3=e1
if(a2.length!==0){b0=x.U
b1=B.c([],b0)
for(b4=t.length,d=0;d<t.length;t.length===b4||(0,B.p)(t),++d){b5=t[d]
if(b5.a===D.aj)b1.push(b5)}b6=A.dH(b1)
b1=e0.a.a
b4=b1.giZ()
b7=B.y(a2).i("au<1,i>")
b8=b4.nj(new B.au(a2,new A.bBI(),b7).a9(0,e2))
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
for(a9=t.length,d=0;d<t.length;t.length===a9||(0,B.p)(t),++d){b5=t[d]
if(b5.a===D.aj){b0=$.cNm()
b0=!b0.b.test(b5.c)}else b0=!1
if(b0)v.push(b5)}c3=b1.oT(v)
c4=c3.a
c5=c3.b
c6=c3.c
if(b8!=null&&!C.c.B(b6,new A.bBJ()))b2=b8
else if(b6.length!==0||b4.Gx(i)!=null){if(c6!=null)h.as=c6
b3=c5
b2=c4}else if(c0&&q.length===0&&u&&a2.length<4){e0.oL(e3)
for(v=e3.length,d=0;d<e3.length;e3.length===v||(0,B.p)(e3),++d)e3[d].as=new B.au(a2,new A.bBK(),b7).a9(0,e2)
return new A.kp(B.e9(e3,B.y(e3).c),C.j)}else{v=B.b("\\b(?:for|at|from|with) [a-z]",!0,!1)
if(v.b.test(i)&&u&&r)if(h.c.length!==0){if(p==null&&n==null&&l==null)return e1}else b3=c5
else if(p==null&&n==null&&l==null&&r&&k==null)return e1}}c7=e1
if(h.z!=null&&l==null&&r){c8=B.b("(?<![^ ])(?:(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))(?![^ ])",!0,!1).q(e4)
if(!(c8==null)){v=c8.b[1]
v.toString
v=A.zC(v)
c7=v}}v=B.b("\\b(?:income|money in|i got that|i received that|a refund|refunded)\\b",!0,!1)
c9=v.b.test(e4)&&u
v=B.b("\\b(?:an? expense|money out|i spent that)\\b",!0,!1)
d0=v.b.test(e4)&&u
v=B.b("\\bround(?:ed)?(?: (?:it|that))?(?: up)?$",!0,!1)
d1=v.b.test(e4)
if(!(!r||p!=null||n!=null||l!=null||k!=null||b2!=null||b3!=null||c9||d0||d1||c7!=null||!s))return e1
if(a2.length!==0&&b2==null&&b3==null&&!u&&j.length===0&&k==null)return e1
e0.oL(e3)
for(v=e3.length,t=k==null,j=!t,a9=n!=null,b0=l!=null,b1=p!=null,b4=c7!=null,s=!s,b7=Math.abs(a4),b9=a5!==0,c2=-b7,d2=e0.a,d3=d2.d,d4=b3!=null,d5=b2==null,d6=!d5,d=0;d<e3.length;e3.length===v||(0,B.p)(e3),++d){a0=e3[d]
if(a3)if(b9){d7=a0.a
a7=Math.abs(d7)+a5
if(a7<=0)a0.e=!1
else{d8=Math.abs(a7)
a0.a=d7<0?-d8:d8}d7=B.b("\\btip\\b",!0,!1)
if(d7.b.test(e4))a0.fr=a5}else a0.a=a0.a<0?c2:b7
if(s&&a0.z!=null){d9=a0.z
a0.z=new B.f2(d9.a,d9.b,d9.c,m,d9.e)}if(b4&&a0.z!=null){d7=a0.z
d7.toString
d7=d7.PP(B.an(2024,1,c7,0,0,0,0),d2.gqV())
a0.z=d7
a0.d=d7.c}if(d1&&r){d7=Math.abs(C.h.eL(Math.abs(a0.a)/100)*100)
a0.a=a0.a<0?-d7:d7}if(a0.at)continue
if(b1){d7=p.w
d7=d7===0?d3:B.an(B.L(d3),B.W(d3),B.ac(d3)-d7,12,0,0,0)
a0.d=d7
d8=a0.z
if(d8!=null)a0.z=d8.PP(d7,d2.gqV())}if(b0)if(l.y){a0.z=null
a0.d=d3}else{d7=l.x
a0.z=d7
a0.d=d2.Z7(d7,0)}if(a9)if(a0.x!=null&&a0.w!=null){d7=B.b("\\b(?:from|out of) @",!0,!1)
if(d7.b.test(e4)||n.a===a0.x){d7=n.a
if(d7===a0.x)a0.x=a0.w
a0.w=d7}else{d7=n.a
if(d7===a0.w)a0.w=a0.x
a0.x=d7}}else a0.ax=n.a
if(j)d2.Yr(a0,k)
if(!(a0.x!=null&&a0.w!=null)){if(d6){a0.b=b2.a
a0.y=null
a0.f=a0.Q=!1
a0.as=null}if(d4&&b3.length!==0)a0.c=b3
if(d4&&d5&&a0.y==null&&t&&A.dH(a2).length!==0)a0.b=null}if(c9)a0.a=Math.abs(a0.a)
if(d0)a0.a=-Math.abs(a0.a)}return new A.kp(B.e9(e3,B.y(e3).c),C.j)},
a79(d,e,f,g){return this.Tx(d,e,f,g,!1)},
aD8(d,e,f,g){return this.Tx(d,e,f,!1,g)},
aD7(d,e,f){return this.Tx(d,e,f,!1,!1)},
mb(d){var w,v,u,t=B.c([],x.U),s=d.z
if((s==null?null:s.a)!==C.bn)for(s=d.c.toLowerCase().split(" "),w=s.length,v=0;v<w;++v){u=s[v]
if(u.length!==0)t.push(A.oB(u,u))}return t},
Y5(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null
if(B.b("^(?:(?:of (?:that|which|it)|including|that includes|which includes|it included|from that) (?:about )?\\$?\\d+|\\$?\\d+ (?:of (?:that|which|it|those)|from that)) ?(?:(?:was|were|is|went|goes|for|on|to|a|the) )*(.+)$",!0,!1).q(d)==null){w=B.b("^of (?:that|which|it) (?:[a-z][^ ]* ){1,3}\\$?\\d+$",!0,!1)
w=!w.b.test(d)}else w=!1
if(!w)w=e.x!=null&&e.w!=null
else w=!0
if(w)return j
w=this.c
v=B.y(w).i("n<1>")
u=B.a0(new B.n(w,new A.bC1(),v))
if(u==null||new B.n(w,new A.bC2(),v).gt(0)>1)return j
v=B.c([],x.U)
for(t=w.length,s=0;s<w.length;w.length===t||(0,B.p)(w),++s){r=w[s]
if(r.a===D.aj)v.push(r)}w=this.a
q=w.f8(u,v)
if(q<=0||q>=Math.abs(e.a))return j
t=B.b("\\btips?\\b",!0,!1)
if(t.b.test(d)){e.fr=q
return new A.kp(B.aH([e],x.a),C.j)}p=w.a.oT(v)
o=p.a
n=p.b
t=o==null
if(t&&n.length===0)return j
m=x.R
this.oL(B.c([e],m))
e.bp(Math.abs(e.a)-q)
l=e.a<0?-q:q
t=t?j:o.a
k=new E.aK(l,t,n,e.d,w.Us(v),j,j,j,!1,!1,e.ax)
k.as=p.c
return new A.kp(B.aH([e],x.a),B.c([k],m))}}
A.FT.prototype={
giZ(){var w=this.ch
return w===$?this.ch=new A.aF5(this.a):w},
aT(d,e,f){return A.zm(this,d,e,f==null?new B.a4(Date.now(),0,!1):f).iO()},
F4(d,e){return this.aT(d,e,null)},
Bu(d,e){var w,v,u
if(d.length===0)return!1
w=B.c([],x.R)
for(v=d.length,u=0;u<d.length;d.length===v||(0,B.p)(d),++u)w.push(d[u].aR())
w=this.F4(w,e).c
return w.gaD(w)},
eS(d){var w=A.di(d).a
if(C.c.B(w,new A.aGk())||new B.n(w,new A.aGl(),B.y(w).i("n<1>")).gt(0)>=9)return!1
return A.dH(w).length!==0||this.jP(d).a!=null},
cP(d){return this.jP(d).a},
jP(d){var w=this.oT(A.di(d).a),v=w.a,u=w.b,t=v==null?null:v.a
return new B.d(t,u.length===0?null:u.toLowerCase())},
v4(d,e){var w=this.giZ().nj(d)
w=w==null?null:w.a
return w==null?this.jP(d+" "+e).a:w},
qL(d){var w,v=A.di(d)
this.GH(v)
w=v.a
w=B.a0(new B.n(w,new A.aGr(),B.y(w).i("n<1>")))
return w==null?null:w.z.a},
gX6(){var w,v=this,u=v.CW
if(u===$){w=new A.aGe(v).$0()
v.CW!==$&&B.aC()
v.CW=w
u=w}return u},
ga1b(){var w,v,u=this.b
if(u.length===0)u=null
else{w=B.y(u).i("n<1>")
v=B.a0(new B.n(u,new A.aGm(),w))
w=v==null?B.a0(new B.n(u,new A.aGn(),w)):v
u=w==null?C.c.gE(u):w}return u},
gb6M(){var w=B.a0(J.bI(this.gX6(),new A.aGg()))
return w==null?null:w.b},
gRR(){var w=B.a0(J.bI(this.gX6(),new A.aGs()))
w=w==null?null:w.b
if(w==null){w=this.b
w=B.a0(new B.n(w,new A.aGt(),B.y(w).i("n<1>")))}return w},
GH(d){var w,v,u,t,s,r,q=this.b
if(q.length===0)return
for(w=J.Z(this.gX6());w.k();){v={}
u=w.gu()
v.a=v.b=null
t=v.b=u.a
v.a=u.b
s=B.eZ(t)
u=B.b("^(?:cash|paypal|pay pal|savings account|checking|checking account|current account|credit card)$",!0,!1)
r=u.b.test(t)||C.c.B(q,new A.aGp(v))?B.b("(?<![^ ])(?:"+("(?:my |the |our |a )?"+s)+")(?![^ ])",!0,!1):B.b("(?<=(?:^| )(?:with|by|in|from|to|into|onto|on|via|using|through|out of|off|of|and|between|paid|was|is|it|not|both|all|them|actually|rather|then|,|\\.|!|@|^) (?:my |the |our |a )?)"+s+"(?= |$)",!0,!1)
d.bS(r,new A.aGq(v,d))}},
oT(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=B.y(d),h=new B.ed(new B.n(d,new A.aGh(),i.i("n<1>")),new A.aGi(),i.i("ed<1,i>")).a9(0," "),g=A.FN(A.dH(d),d),f=A.uz(d),e=A.dSS(f)
i=this.giZ()
w=i.Gx(h)
if(w!=null)return new B.aP(w,g==null?e:A.cOY(g,w),j)
for(v=f.length,u=this.a,t=B.y(u).i("n<1>"),s=g==null,r=!s,q=0;q<f.length;f.length===v||(0,B.p)(f),++q){p=f[q]
o=B.a0(new B.n(u,new A.aGj(p),t))
if(o!=null)n=!r||g.c===p.c
else n=!1
if(n)return new B.aP(o,!r||f.length===1?"":A.cOY(g,o),j)}for(v=u.length,t=" "+h+" ",q=0;q<u.length;u.length===v||(0,B.p)(u),++q){o=u[q]
m=o.b.toLowerCase()
n=!1
if(!o.f)if(B.ep(m," ",0))n=B.ep(t," "+m+" ",0)
if(n){if(r){i=g.c
i=B.ep(m,i,0)}else i=!0
l=i?"":g.d
i=B.E(l,"_"," ")
return new B.aP(o,i.length===0?i:i[0].toUpperCase()+C.b.a5(i,1),j)}}if(s)return new B.aP(j,e,j)
k=i.a06(g)
o=k.a
return new B.aP(o,A.cOY(g,o),k.b)}}
A.c2K.prototype={
dn(d,e){var w,v,u=this,t=$.d5Q.h(0,d)
if(t==null){t=B.b(d,!1,!1)
$.d5Q.n(0,d,t)}w=t.q(u.b)
if(w==null)return!1
e.$1(w)
t=C.b.df(u.b,w.b.index,w.gbq()," , ")
v=B.b("\\s+",!1,!1)
u.b=B.E(t,v," ");++u.ch
return!0},
aH8(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0="^\\W*(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) paid (?:for )?(?:the |a )?",a1="\\b(?:my |the )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:other )?(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them)) and (?:i|me)\\b",a2=y.c,a3="[.,]+$"
e.dn("\\b(?:(?:which |it )?(?:was |were |is |are )?(?:normally|originally|usually|regularly)(?: (?:costs?|was|were|priced at))?|reduced from|marked down from|down from|instead of|list price|full price)(?: (?:the )?(?:normal|usual|original|regular))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c2M(e))
if(e.c==null)e.dn("([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:normally|originally|usually|full price|before)\\b",new A.c2N(e))
e.dn("\\b(?:it was )?buy (?:one|two|three|\\d) get (?:one|two|\\d) free(?: on)?",new A.c2O(e))
w=B.b("^[^\\d]*\\d.*(?:sale|make it|(?:got|bought) (?:it|them) for)",!1,!1)
v=e.b
if(w.b.test(v))e.dn("\\b(?:(?:it|is|was|but|now|and|got|i) )*(?:on sale (?:for|at)|(?:told|asked) (?:him|her|them) to make it|(?:got|bought) (?:it|them) for) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c2Z(e))
e.dn("\\b(?:(?:with|got|get|at|and|for|on|had|minus|less|a|an|the|i|another|extra) )*(\\d{1,2}) ?(?:percent|%) (?:(?!(?:tip|tax|each|of)\\b)[a-z]+ ){0,2}?(?:off|discount|code|card|coupon|voucher|reduction|cheaper|less|reduced)(?: (?:with|for|on|of|from)(?: (?:it|that|the code|the app|the sale))?)?",new A.c39(e))
e.dn("\\b(?:(?:with|got|and|at|a|it was|was) )*(?:minus|less|discounted|reduced|discount(?: of)?|cut|knocked down)(?: by)? (\\d{1,2}) ?(?:percent|%)",new A.c3k(e))
e.dn("\\b(?:(?:for|at|was|were|got|it) )*half (?:price|off)(?: (?:on|for))?",new A.c3v(e))
e.dn("\\b(?:(?:plus|with|and|a|gave|added|left|i) )*(\\d{1,2}) ?(?:percent|%) tip",new A.c3E(e))
e.dn("\\b(?:(?:with|at|for|got|and|a|one) )*((?:half|third|quarter|fifth)) off(?: (?:on|of))?",new A.c3F(e))
e.dn("\\b(?:i )?(?:paid )?two thirds(?: of(?: (?:it|that))?)?",new A.c3G(e))
w=B.b("\\d.*\\d",!1,!1)
v=e.b
if(w.b.test(v))e.dn("\\b(?:(?:and|plus|with|then|i|another|extra|a|added|gave|left|paid) )*(?:tipped(?: (?:him|her|them))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))|([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:for |of |in )?(?:the )?(?:tip|delivery(?: fee)?|shipping|postage|service(?: (?:charge|fee))?|booking fee|fees))",new A.c3H(e))
e.dn("\\b(?:and |but |so )?i only had (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: so)?",new A.c2P())
if(!e.dn("\\b(?:(?:with|used|using|had|have|got|and|minus|less|a|an|my|the|i|we|there was) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:in |of |worth of |(?:student|member|staff|family|loyalty) )?(?:gift card|voucher|coupon|discount|rebate|(?:store )?credit|promo code|credit note)(?!(?: (?:for|of|worth|saved me|took off|took|covered|paid|was))+ \\D?\\d)(?: (?:on|for|off|from|at)(?= ))?",new A.c2Q(e)))if(!e.dn("\\b(?:(?:with|used|using|had|have|got|and|minus|less|a|an|my|the|i|we|there was) )*(?:gift card|voucher|coupon|discount|rebate|(?:store )?credit|promo code|credit note)(?: (?:for|of|over|worth|saved me|took off|took|covered|paid|was))* ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: off)?(?: (?:on|for|off|from)(?= ))?",new A.c2R(e)))e.dn("\\b(?:(?:with|got|and|minus|less|a|i|we|they|knocked|took) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:off|cheaper|knocked off|taken off|cash ?back)(?: (?:it|that|the price|with [a-z ]+))?",new A.c2S(e))
e.dn("\\b(?:and |my |the )*change from (?:a |the )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) was ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c2T(e))
e.dn("\\b(?:(?:and|i|got|with|had|received|they|gave|me|the|was) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:back|change|in change|as change)(?: from (?:them|the cashier))?(?= |,)",new A.c2U(e))
if(e.f==null)e.dn("\\b(?:(?:and|i|with|the|my) )*(?:got back|change(?: was| of)?) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c2V(e))
if(e.f!=null)if(!(e.dn("\\bfrom (?:the |a |my )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:note|bill))?(?: (?:that )?i gave(?: them)?)?(?: (?:at|for|in))?",new A.c2W(e))||e.dn("\\b(?:(?:and|i|we) )*(?:gave|paid with|handed(?: over)?|paid|put down)(?: (?:them|him|her|the cashier|the driver))?(?: with)?(?: a)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:note|bill))?(?: (?:for|at|on))?",new A.c2X(e))))return d
w=B.b("^[^\\d]*\\d.*(?:returned|(?:sent|brought|took) back)",!1,!1)
v=e.b
if(w.b.test(v))e.dn("\\b(?:(?:and|but|then|i|we) )*(?:returned|(?:sent|brought|took) back) (?:the |a |an |one |my |some )*[a-z]+(?: [a-z]+)? (?:for|worth|at) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c2Y(e))
w=B.b("^[^\\d]*\\d",!1,!1)
v=e.b
if(w.b.test(v))e.dn("\\b(?:(?:and|but|then|i|we) )*(?:returned|sent|brought|took|gave) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: worth)? of (?:it|that)(?: back)?",new A.c3_(e))
e.dn("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?|ying)|is paying|cover(?:ed|s)|chipped in|takes|took|reimburse[sd]|gave|gives?|(?:is |are )?giving)(?: me)?(?: back)? (?:a |one )?((?:half|third|quarter|fifth))(?: (?:of (?:it|that)|back))*(?= |,)",new A.c30(e))
e.dn("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?|ying)|cover(?:ed|s)?|reimburses?|reimbursed) (\\d{1,2}) ?(?:percent|%)(?: of (?:it|that))?",new A.c31(e))
e.dn("\\b(?:and |but )?i(?: only)? (?:paid|pay|cover|covered) (\\d{1,2}) ?(?:percent|%)(?: of (?:it|that))?",new A.c32(e))
e.dn("\\b(?:and |but )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: of (?:it|that))? (?:was|is|were|are) for (?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?)[ ,]+(?:(?:and|but|who) )?(?:she |he |they )?(?:will )?(?:pa(?:id|ys?)|gave|gives?|owes?)(?: (?:me|it|that))*(?: back)?",new A.c33(e))
u=B.b("\\b(?:there were )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of them\\b",!1,!1).q(e.b)
if(u!=null){e.dn("\\b(?:and |but )?(?:they )?each(?: of them)? (?:gave|paid|sent|gives|pays|owes?|owe) me (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: back)?",new A.c34(e,u))
if(e.ax)e.dn("\\b(?:there were )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of them\\b",new A.c35())}e.dn("\\b(?:and |but )?(?:my )?[a-z]+(?:'s|\u2019s) (?:half|share|part|third|portion) (?:is|was|came to|comes to) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c36(e))
e.dn("\\b(?:and |but )?(?:my )?(?!(?:i|we|it|that|and)\\b)[a-z]+ and (?:my )?(?!(?:i|me|it)\\b)[a-z]+ (?:(?:both |each )(?:ow(?:e|ed)|gave|paid|pay|give|sent)(?: me)? (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:each|apiece|back))*|(?:ow(?:e|ed)|gave|paid|pay|give|sent) me (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:each|apiece))(?= |,)",new A.c37(e))
w=B.b("^[^\\d]*\\d.*\\bsold\\b",!1,!1)
v=e.b
if(w.b.test(v))e.dn("\\b(?:and |but |then |i )*sold (?:one|a|the|my|two)(?: [a-z]+){0,3} for ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c38(e))
for(t=0;t<3;++t)if(!e.dn("\\b(?:(?:and|but|with|then) )*(?:(my |our |the )?(?:other )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)|each)(?: of)? ?(?:my |other )?(?:(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them)) )?|(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) |(?<=, *)[a-z]+ and [a-z]+ (?:(?:each|both) )?)(?:(?:is|are|will|has|have|already|both|each|all|then) )*(?:pa(?:id|ys?|ying)|cover(?:ed|s|ing)?|g[ai]v(?:es?|ing)|sent|sends|chip(?:s|ped)? in|chipping in|ow(?:es?|ed)|puts? in|threw in|throws in|contribut(?:ed|es?)|venmoed|transferred|took(?: over)?|takes|got|had)(?: me)?(?: back)?(?: (?:for|her|his|their))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))((?: (?:back|each|apiece|of it|of that|himself|herself|themselves|towards it|for (?:it|that|his|hers|theirs|her|their part)|back to me|(?:in |by |on )?(?:cash|paypal|venmo)))*)(?= |,)",new A.c3a(e)))break
e.dn("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?)|cover(?:ed|s)?|g[ao]t|takes|took) the (?:rest|other half|remainder|difference)",new A.c3b())
e.dn("\\b(?:and |but )?(?:my )?(?!i\\b)[a-z]+ the rest(?= |,)",new A.c3c())
e.dn("\\b(?:and |but )?(?:the rest|the other half) (?:is|was|are|were)? ?(?:paid by|covered by|on|for|from)? ?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?)$",new A.c3d())
w=B.b(a0,!1,!1)
v=e.b
if(w.b.test(v))if(e.dn("\\b(?:and |but |so )?i (?:gave|paid|sent|owe) (?:her|him|them)(?: back)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: back)?",new A.c3e(e)))e.dn(a0,new A.c3f())
e.dn("\\b(?:i )?(?:only )?(?:paid|owe|covered) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) of (?:the |a |that )(?=[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c3g(e))
if(!e.dn("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?\\bmy (?:own )?(?:share|part|portion|bit|cut|half|third|quarter|fifth)(?: of (?:it|that|the (?:bill|total)))?(?: (?:is|was|came to|comes to|of|only|just|about))* ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c3h(e)))if(!e.dn("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:of (?:it|that|them) )?(?:(?:is|was|were|are) )?(?:mine|for me|my (?:share|part|half|portion|bit|cut))\\b",new A.c3i(e)))if(!e.dn("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?\\bi(?:'m| am)? (?:(?:only|just|then|actually) )*(?:ow(?:ed?|ing)|pay(?:ing)?|paid|cover(?:ed|ing)?|put in|chipped in|contributed|had to pay)(?: (?:only|just))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:of (?:it|that)|for (?:it|mine)|towards it|for my (?:part|share)))?(?= ,|,| of the| $)",new A.c3j(e)))e.dn("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:each|apiece|a head|per head|a person|per person|for each(?: of us)?)\\b",new A.c3l(e))
if(e.d==null){w=B.b("\\b(?:dutch|split|own)\\b",!1,!1)
v=e.b
w=w.b.test(v)}else w=!1
if(w)e.dn("\\bmy (?:own )?(?!share|part|half)[a-z]+ (?:was |is )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?= |,)",new A.c3m(e))
if(e.d==null)e.dn("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?(?:\\b(?:i(?:'m| am)? (?:(?:only|just) )*(?:pa(?:id|y|ying)|cover(?:ed|ing)?|ow(?:e|ed)|had) )?(?:my |a |one |the |only )*(?<!(?:every|each|per|the|1) )((?:half|third|quarter|fifth))(?! (?:an?|past|hour|price|time|day|one|month|week|pounds?|kilos?|liters?|dozen|bottle|groceries)\\b)(?: (?:of (?:it|that)|(?:is|was) mine|each|for me|is me|was me|of (?:the|that|a|this|our)(?= )))?(?= |,)|\\bwent halves(?: on)?)",new A.c3n(e))
e.dn(a1,new A.c3o(e))
e.dn("(?:^|,)[ ,]*(?:my )?(?!i\\b)[a-z]+,? (?:my )?[a-z]+,? and i(?= (?:split|shared?|halved|are s))",new A.c3p(e))
e.dn("\\b(?:split |shared )?(?:between|among) (?!(?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\b)((?:(?:me|us|my|[a-z]+),? (?:and )?){2,5})(?= ,|$)",new A.c3q(e))
e.dn("\\b(?:and |but )?(?:(?:just|only) my (?:share|part|half)|i (?:only |just )?paid for (?:me|myself)(?: only)?|(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:already )?(?:paid|pays|will pay|gave|sent)(?: me)?(?: back)? (?:hers|his|theirs|(?:his|her|their) (?:share|part|half)))(?= |,)",new A.c3r(e))
for(w=["\\b(?:for |by |between |among |with )?(?:the |all )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of us(?: (?:went|were there|shared(?: it)?|split(?: it)?|had|ate|got))?","\\b(?:split|divided?|shared?)?(?: it| that)?(?: (?:evenly|equally))? ?(?:between|among|by|across|into) (?:the )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?! and)(?: (?:ways|parts|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))))?\\b","\\b(?:split|divided?|shared?)?(?: it| that)? ?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))[ -]ways?\\b","\\b(?:and )?(?:we were|there were|we are) ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?: (?:people|persons|there))?(?: (?:at|for)(?= ))?"],v=w.length,s=0;s<v;++s)if(e.dn(w[s],new A.c3s(e)))break
e.dn("\\b(?:(?:and|we|i|i'm|we're|are|will|were|was|went|go|going|together|it|that) )*(?:split(?:ting)?|shar(?:ed?|ing)|halved?|halving|divided?|dutch|fifty fifty|50 50|50/50|in half|halves|went in(?= on)|going in|together(?= with))\\b(?: (?:it|that|the bill|the cost|this|on(?= )))?(?: (?:evenly|equally|fairly|in half|down the middle|fifty fifty|50 50|50/50))?",new A.c3t(e))
w=e.CW
if(w!=null&&e.z>2){e.x=e.x+w*(e.z-2)
e.z=0
e.as=!0}e.dn("(?:^|,|(?<=\\d ))[ ,]*((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:players|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))(?:,? (?:equal shares|equally|each the same)))(?= |,)",new A.c3u(e))
if(e.Q){e.dn("\\bfor ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?: (?:people|persons))?(?= (?:was|is|came|cost)|,| ,)",new A.c3w(e))
if(!e.dn("\\b(?:with|between) (?:my |the |our )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:other |of my )?(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))",new A.c3x(e)))if(!e.dn("\\b(?:with|between) (?:me,? )?(?:my )?(?!(?:paypal|card|cash|credit|debit|a|an|the)\\b)[a-z]+(?:,? (?:and )?(?:my |me\\b)?(?!(?:paypal|card|cash)\\b)[a-z]*)?(?= ,|,| $| the | a | an )",new A.c3y(e)))if(!e.dn(a1,new A.c3z(e)))if(!e.dn("(?:^|,)[ ,]*(?:my )?[a-z]+ and (?:i|me)\\b",new A.c3A(e)))e.dn("(?:^|,)[ ,]*(?:my )?[a-z]+,? (?:my )?[a-z]+,? and (?:i|me)\\b",new A.c3B(e))
if(e.z===0&&!e.as)e.z=2}if(e.ch===0)return d
w=!1
if(e.y<1)if(e.c==null)if(!e.as){w=$.dBu()
w=w.b.test(e.a)}if(w)return d
if(e.as||e.d!=null)e.dn("\\bfor (?:the )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)|both)(?: of us| people)?(?= |,)",new A.c3C())
w=B.b(a2,!1,!1).b6(0,e.b)
r=B.v(w,B.F(w).i("u.E"))
if(r.length<=1){w=B.b("\\d ?(?:percent|%)",!1,!1)
v=e.b
w=w.b.test(v)}else w=!0
if(w)return d
w=e.b
v=B.b(a2,!1,!1)
w=B.E(w,v," ")
v=$.dBn()
w=B.E(w,v," ")
v=B.b("[^a-z&\\x27\u2019 -]",!1,!1)
w=B.E(w,v," ")
v=B.b("\\s+",!1,!1)
q=C.b.W(B.E(w,v," "))
if(q.length===0||q.split(" ").length>5)return d
p=A.dH(A.di(q).a)
if(p.length===0||new B.n(p,new A.c3D(),B.y(p).i("n<1>")).gt(0)>1)return d
if(e.at){w=B.b("^\\W*(?:\\d+ |two |three |four )?[a-z ]+? (?:at |for )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)) (?:each|apiece)",!1,!1)
w=w.b.test(e.a.toLowerCase())&&r.length!==0}else w=!1
if(w)return d
if(r.length===0)o=C.n
else{w=B.c([],x.s)
for(v=[C.b.N(e.b,0,C.c.gU(r).b.index),C.b.a5(e.b,C.c.gU(r).gbq())],n=v.length,s=0;s<n;++s){m=B.a0(A.dH(A.di(v[s]).a))
m=m==null?d:B.a0(m.e.a)
if(m!=null)w.push(m)}o=w}if(o.length>1&&o[0]!==o[1])return d
w=new A.c3I(q)
l=!1
if(r.length!==0){v=B.b("[a-z]",!1,!1)
n=C.c.gU(r).b[0]
n.toString
if(v.b.test(n)){v=C.c.gU(r).b[0]
v.toString
v=C.h.S(A.bD(C.b.F(v,B.b(a3,!1,!1),"")),100)===0
l=v}}if(r.length===0)k=d
else if(l){v=C.c.gU(r).b[0]
v.toString
v=A.bD(C.b.F(v,B.b(a3,!1,!1),""))
k=v}else{v=C.c.gU(r).b[0]
v.toString
v=w.$1(A.bD(C.b.F(v,B.b(a3,!1,!1),"")))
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
if(v)if(Math.abs(h-k)<0.005)if(!e.ay)w=e.f==null||B.b(a2,!1,!1).b6(0,e.a).gt(0)<2
if(w)return d
f=h>=70&&h<=250?C.b.F(q,B.b("^(?:pair )?boots$",!1,!1),"pair of boots"):q
return f+" "+C.h.aq(h,2)}}
A.NZ.prototype={
aYe(d,e,f,g){var w,v,u,t,s,r=null,q=B.aA(e),p=!0
if(q!=null)if(q.e)p=q.x!=null&&q.w!=null||q.z!=null
if(p)return r
w=$.dcm().q(f)
p=!0
if(w!=null)if(A.d0a(q.c)){p=w.b[2]
p.toString
p=A.d0a(p)}if(p)return r
p=w.b
v=p[1]
v.toString
u=d.aT(e,v,g)
v=u.a
t=B.aA(v)
if((t==null?r:t.z)==null)return r
p=p[2]
p.toString
s=this.KR(d,v,p,g)
p=B.br(u.c,x.a)
p.C(0,s.c)
return new B.I(s.a,s.b,p)},
b2U(d,e,f){var w,v,u,t,s,r,q=this
if(q.dD.length===0){w=$.ly()
v=q.aY
w=w.b.test(v)||J.aD(e.b)!==1}else w=!0
if(w)return!1
w=B.b("^\\W*[a-z]",!1,!1)
if(!w.b.test(f))return!1
u=A.di(q.aY).a
t=A.di(f).a
w=!0
if(C.c.B(A.dH(u),new A.aHt()))if(C.c.B(A.dH(t),new A.aHu())){w=B.v(u,x.F)
C.c.C(w,t)
w=C.c.B(A.dH(w),new A.aHv(u))}if(w)return!1
s=d.eS(q.aY)?d.cP(q.aY):null
r=J.u7(e.b)
w=!1
if(s!=null){v=r.b
if(v!=null)if(r.c.length!==0)w=!(r.x!=null&&r.w!=null)&&s!==v}return w},
eM(){var w=this,v=A.aGu()
v.Jq(w)
v.dP=w.dP
v.eQ=w.eQ
v.i4=w.i4
v.ja=w.ja
v.jx=w.jx
v.ke=w.ke
return v},
Jq(d){var w,v,u,t,s=this
s.bh=d.bh
s.jy=d.jy
s.fn=d.fn
s.hw=d.hw
s.p0=d.p0
s.lE=d.lE
w=B.v(d.fA,x.S)
s.fA=w
s.n6=d.n6
s.kf=d.kf
s.n7=d.n7
s.n8=d.n8
s.p5=d.p5
s.qp=d.qp
s.qq=d.qq
s.qr=d.qr
s.mr=d.mr
s.iV=d.iV
s.n9=d.n9
s.lF=d.lF
s.dZ=d.dZ
s.eg=d.eg
s.bP=d.bP
s.vj=d.vj
s.ms=d.ms
s.kF=d.kF
s.vi=d.vi
s.tb=d.tb
s.tc=d.tc
s.qs=d.qs
s.lg=d.lg
s.lG=d.lG
s.o8=d.o8
s.kE=d.kE
s.dR=d.dR
s.bk=d.bk
w=B.c([],x.R)
for(v=d.d5,u=v.length,t=0;t<v.length;v.length===u||(0,B.p)(v),++t)w.push(v[t].aR())
s.d5=w
w=B.v(d.e9,x.N)
s.e9=w
s.e8=d.e8
s.eP=d.eP
s.hI=d.hI
s.hJ=d.hJ
s.jw=d.jw
s.na=d.na
s.i5=d.i5
s.aY=d.aY
s.dD=d.dD
s.cY=d.cY
s.eD=d.eD
s.ev=d.ev
s.qt=d.qt},
aiu(d){var w,v,u,t=this
if(t.ke==null||t.ja.length===0||t.dP.length===0)return!1
w=t.ja+" "+t.dP
if(w.length+d.length>160)return!1
if(A.bUW(w,d))return!0
v=$.ly()
u=t.ja
v=v.b
if(v.test(u)){u=t.dP
v=v.test(u+" "+d)}else v=!1
if(v)return!1
return A.cRS(w,d,t.jx.length===0)},
dA(d,e,a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=$.dcC().q(a0)
if(f==null)w=g
else{f=f.b[1]
w=f==null?g:f.toLowerCase()}if(w!=null){f=B.H(x.a)
for(v=J.Z(e);v.k();){u=v.gu()
t=!1
if(u.e)if(u.y==null){t=u.as
t=(t==null?g:t.toLowerCase())===w}if(t)f.D(0,u)}if(f.a!==0){for(v=B.c1(f,f.r,f.$ti.c),u=v.$ti.c;v.k();){t=v.d
if(t==null)t=u.a(t)
t.y=t.as
t.b=t.as=null
t.f=!1}return new B.I(e,C.j,f)}}s=A.dSH(a0)
f=x.R
v=B.c([],f)
for(u=J.aW(e),t=u.gH(e);t.k();){r=t.gu()
if(r.e&&r.a!==0)v.push(r)}if(s!=null&&v.length!==0){q=s.a?v:B.c([C.c.gG(v)],f)
for(f=q.length,v=s.b,p=0;p<q.length;q.length===f||(0,B.p)(q),++p){o=q[p]
n=E.El(v)
u=o.ch=n.a
if(!n.b)o.f=!0
m=Math.abs(o.a)
if(m<1e4)if(!C.e9.ab(u)){u=C.bi.h(0,u)
u=C.bP.j(0,u==null?"":u)}else u=!0
else u=!1
if(u){u=Math.abs(m*100)
o.a=o.a<0?-u:u}}return new B.I(e,C.j,B.br(q,x.a))}l=A.d05(a0)
f=B.c([],f)
for(v=u.gH(e);v.k();)f.push(v.gu().aR())
v=l==null
k=v?g:l.a
if(k==null)k=a0
j=$.dvn().q(k)
t=!1
if(u.gaD(e))if(j!=null){r=j.b
if(r[1].length!==0||C.b.j(r[2].toLowerCase()," and ")){t=r[2]
r=t
r.toString
t=C.b.j(r," ")&&$.EB().ab(t.toLowerCase())}}if(t)k="then "+B.e(j.b[2])
if(u.gaD(e)){u=$.dvm()
u=u.b.test(k)}else u=!1
if(u)return new B.I(e,C.j,B.H(x.a))
i=A.e_v(k)
if(i!=null&&this.aT1(d,e,k,i,a1))k="make it "+i
h=this.agw(d,e,k,a1)
if(h==null)h=this.Dl(d,e,k,a1)
if(!v)l.GG(f,h.a)
A.dSG(f,h)
return h},
a1p(d,e,f){return this.dA(d,e,f,null)},
aT1(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n=this,m=B.aA(e),l=!0
if(m!=null)if(m.e)if(!(m.x!=null&&m.w!=null))if(!n.n6){l=$.ly()
w=n.dP
if(!l.b.test(w)){l=n.dP
w=B.b("\\d",!1,!1)
l=!(!w.b.test(l)&&A.d5l(l))}else l=!1}if(l)return!1
v=A.bD(g)*100
u=Math.abs(m.a)
if(v*3<u||v>u*3)return!1
l=J.aW(e)
t=l.cg(e,0,new A.aH5(),x.S)
if(l.gt(e)>1&&Math.abs(v-t)<t*0.03)return!1
s=n.eM()
w=B.c([],x.R)
for(r=l.gH(e);r.k();)w.push(r.gu().aR())
q=s.agw(d,w,f,h)
if(q==null)q=s.Dl(d,w,f,h)
r=q.b
p=J.al(r)
if(p.ga2(r)){o=q.c
o=o.gt(o)===1}else o=!1
if(o){r=q.c
return r.gU(0)===C.c.gG(w)&&Math.abs(r.gU(0).a)===C.h.a7(v)&&r.gU(0).c!==m.c&&J.aD(q.a)===l.gt(e)}return p.gt(r)===1&&q.c.aL(0,new A.aH6(w))&&J.aD(q.a)===l.gt(e)+1},
agw(d,e,f,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=!0
if(d instanceof A.FT){w=J.al(e)
if(!w.ga2(e))if(w.gG(e).e)if(!i.n6)if(i.fA.length===0)if(!(w.gG(e).c.length===0&&w.gG(e).b==null))if(!w.gG(e).Q)if(!C.c.B($.cXs(),new A.aH8(f))){w=$.cXn()
if(!w.b.test(f)){w=$.cXp()
if(!w.b.test(f)){w=$.cXv()
if(!w.b.test(f)){w=$.cXt()
if(!w.b.test(f)){w=$.dcr()
if(!w.b.test(f)){w=$.cUR()
w=!w.b.test(f)}else w=!1
if(!w){w=$.ly()
v=i.dP
w=w.b
u=!1
if(!w.test(v)){v=$.dcj()
t=i.dP
if(!v.b.test(t)){v=$.dck()
u=i.dP
v=!v.b.test(u)}else v=u}else v=u
if(!v)if(!A.cRS(i.dP,f,i.eQ.length===0))if(!i.aiu(f)){if(!w.test(f)){w=$.cMC()
w=!w.b.test(f)}else w=!1
if(!w){g=$.dct()
w=C.b.F(C.b.F(C.b.F(C.b.F(C.b.F(C.b.F(C.b.F(C.b.F(A.DF(f),$.dc3(),""),$.dc6(),""),$.dcE(),""),$.cMB(),"bill "),$.dca(),""),$.dcD()," "),$.dcb(),""),$.dc8(),"")
g=g.b.test(w)}}}}}}}}}if(g)return h
g=i.eM()
w=x.R
v=B.c([],w)
for(u=J.aW(e),t=u.gH(e);t.k();)v.push(t.gu().aR())
s=g.Dl(d,v,f,a0)
r=u.aL(e,new A.aH9(s))
q=C.b.W(A.DF(f))!==C.b.W(f)
p=J.aD(s.a)-u.gt(e)
g=!1
if(r)if(p>0)g=!(q&&p>1)
if(g)return h
o=A.aGu()
n=o.Dl(d,C.j,C.b.F(f,$.cUP(),""),a0).a
g=J.al(n)
if(g.gt(n)!==1)return h
m=g.gU(n)
l=B.e9(B.c(m.c.toLowerCase().split(" "),x.s),x.N)
g=$.cUR()
k=g.b.test(f)
g=!1
if(r)if(p===0){g=$.ly()
g=!g.b.test(f)||A.dH(A.di(f).a).length===0}if(g)return h
if(m.a>0){g=$.dcF()
j=g.b.test(f)}else j=!1
g=m.c
if(g.length===0){if(!j)v=(k||q)&&m.b!=null
else v=!0
v=!v}else v=!1
t=!0
if(!v){v=m.a
if(v!==0)if(!(m.x!=null&&m.w!=null))if(!m.at){t=!1
if(m.b==null)if(v<0){v=$.cUW()
if(v.b.test(g)){g=$.cMB()
g=!g.b.test(f)}else g=!1
if(!g)if(A.dH(A.di(f).a).length===0){g=$.cMB()
if(!g.b.test(f)){g=$.dbV()
g=!g.b.test(f)}else g=t}else g=t
else g=!0}else g=t
else g=t
g=g||u.B(e,new A.aHa(l))}else g=t
else g=t
else g=t}else g=t
if(g)return h
i.Jq(o)
i.dP=f
i.i4=null
g=B.v(e,x.a)
g.push(m)
return new B.I(g,B.c([m],w),F.aJ)},
Dl(a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1={}
a1.a=a4
w=d.dP
v=d.i4
u=v!=null
t=!1
if(u)if(A.cRS(w,a4,d.eQ.length===0)){if(d.ke!=null){s=d.ja
s=s.length!==0&&A.bUW(s+" "+w,a4)&&!A.bUW(w,a4)}else s=!1
s=!s
t=s}if(u)u=t||d.aiu(a4)
else u=!1
if(u){r=d.eQ
if(!t){w=d.ja+" "+w
u=d.ke
u.toString
r=d.jx
v=u}d.ke=null
u=x.R
s=B.c([],u)
for(q=r.length,p=0;p<r.length;r.length===q||(0,B.p)(r),++p)s.push(r[p].aR())
d.Jq(v)
d.i4=null
o=d.Dl(a2,s,w+" "+A.d5x(a3,a1.a),a5)
s=B.c([],u)
for(q=J.Z(o.a),n=J.al(a3);q.k();){m=q.gu()
l=B.a0(n.aV(a3,new A.aGK(m)))
s.push(l==null?m:l)}u=B.c([],u)
for(q=s.length,p=0;p<s.length;s.length===q||(0,B.p)(s),++p){k=s[p]
if(!n.j(a3,k))u.push(k)}return new B.I(s,u,F.aJ)}d.ke=d.i4
d.ja=w
d.jx=d.eQ
u=A.aGu()
u.Jq(d)
d.i4=u
d.eD=w
d.dP=a4
u=x.R
s=B.c([],u)
for(q=J.aW(a3),n=q.gH(a3);n.k();)s.push(n.gu().aR())
d.eQ=s
if(q.gaD(a3)){s=$.dAl()
n=a1.a
s=s.b.test(n)}else s=!1
n=!0
if(!s)if(!C.c.B($.cXs(),new A.aGL(a1)))s=q.gaD(a3)&&A.e_K(a3,a1.a)
else s=n
else s=n
if(s)return new B.I(a3,C.j,B.H(x.a))
s=$.dcw()
if(s.b.test(w)){s=$.dc7()
n=a1.a
s=s.b.test(n)}else s=!1
if(s)return new B.I(a3,C.j,B.H(x.a))
a1.a=C.b.v(a1.a,$.cUX(),new A.aGM())
s=!1
if(q.gaD(a3)){n=$.cXq()
m=q.gG(a3).c
if(!n.b.test(m)){s=$.dcg()
n=a1.a
s=s.b.test(n)}}if(s)a1.a="and "+a1.a
a4=C.b.v(C.b.v(C.b.F(C.b.F(C.b.F(a1.a,$.dAq(),""),$.dAb(),""),$.dAN(),"two times "),$.dAF(),new A.aGN()),$.dzk(),new A.aGO())
a1.a=a4
s=$.cXt().q(a4)
j=s==null?a0:s.b[1]
s=B.aA(a3)
i=s==null?a0:Math.abs(s.a)
if(i==null)i=0
if(j!=null&&A.bD(j)*200>i&&A.bD(j)*100<i)a1.a="make it "+j
a4=A.d5x(a3,A.DF(a1.a))
a1.a=a4
h=C.b.F(a4,$.cXC(),"")
if(h.length===0&&q.gaD(a3))return new B.I(a3,C.j,B.H(x.a))
s=$.ly()
if(s.b.test(h))a1.a=h
if(q.ga2(a3)){s=$.dvr().q(a1.a)
s=s==null?a0:s.b[1]
d.ev=s==null?d.ev:s}else{s=$.dw5()
n=a1.a
if(s.b.test(n))d.ev=""}s=a1.a
g=$.dxl().q(s)
k=B.aA(a3)
s=!1
if(g!=null)if(k!=null)if(k.e){s=g.b
n=s[1]
n.toString
n=A.d5u(n)
s=s[2]
s.toString
s=C.h.a7((n-A.bD(s))*100)===Math.abs(k.a)}if(s)return new B.I(a3,C.j,B.H(x.a))
f=d.qt
o=A.e_W(d,a2,a3,a1.a,a5)
if(o==null){u=B.c([],u)
for(s=q.gH(a3);s.k();)u.push(s.gu().aR())
o=d.LU(a2,a3,d.bR,a5)
A.e_X(d,a2,u,o,d.bR)}if(d.qt===f)d.qt=0
if(d.ev.length!==0&&J.dg(o.b)){u=B.a0(a2.aT(C.j,"lunch 1 on "+d.ev,a5).b)
e=u==null?a0:u.d
for(u=J.Z(o.b),s=e!=null;u.k();){q=u.gu()
if(s&&q.z==null)q.d=e}}return o},
LU(b8,b9,c0,c1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=J.al(b9),b6=b5.gt(b9),b7=b4.p0
b4.p0=null
if(b7!=null&&b7.a>=b6)b7=null
w=b4.lE
if(w!=null)w=w>=b6||C.c.B(b4.fA,new A.aHc(b6,b9))
else w=!1
if(w){b4.lE=null
b4.fA=B.c([],x.t)
b4.n6=!1}v=new A.aHp(b4,b9)
if(b6>1){w=$.dcn()
w=w.b.test(c0)}else w=!1
if(w){u=b8.aT(b9,"put them together",c1)
b4.aY=""
return u}t=$.dc4().q(c0)
w=b7!=null
if(w&&t!=null&&C.b.j(b7.c.toLowerCase(),"half")){switch(t.b[1].toLowerCase()){case"third":w=3
break
case"quarter":w=4
break
default:w=2
break}s=b5.h(b9,b7.a)
b5=b7.b
s.bp(b5-C.h.a7(b5/w))
b4.p0=b7
return v.$1(B.aH([s],x.a))}r=$.dbW().q(c0)
q=!1
if(r!=null){p=$.cMD()
o=b4.bk
if(!p.b.test(o)){p=r.b[2]
if(!C.b.ac(p.toLowerCase(),"and")){q=p
q.toString
q=!C.c.B(A.dH(A.di(q).a),new A.aHd())&&b5.B(b9,new A.aHe())}}}if(q){b5=r.b
n=b4.LU(b8,b9,B.e(b5[1])+" of that was "+B.e(b5[2]),c1)
if(b4.lE!=null){m=b4.LU(b8,n.a,"the rest was "+B.e(b5[3]),c1)
b5=B.br(n.c,x.a)
b5.C(0,m.c)
return new B.I(m.a,n.b,b5)}return n}if(w){l=b7.a
k=b7.b
j=b7.c
s=b5.h(b9,l)
w=$.cME()
if(w.b.test(c0)){s.bp(k)
s.fr=0
return v.$1(B.aH([s],x.a))}i=$.cUV().q(c0)
h=B.b("[$\xa3\u20ac]?\\d[\\d.,]*|\\b(?:two|three|four|five|six|seven|eight|nine|ten)\\b",!1,!1).q(j)
if(i!=null&&h!=null){g=new A.aHq()
w=h.b
q=w[0]
q.toString
n=g.$1(q)
q=i.b
p=q[1]
p.toString
m=g.$1(p)
f=n!=null&&m!=null&&m>n*4&&m*100>k*0.6
if(m!=null&&!f){s.bp(k)
s.fr=0
p=h.gbq()
q=q[1]
q.toString
e=C.b.df(j,w.index,p,q)
for(w=b5.gH(b9);w.k();){q=w.gu()
q.dy=q===s}u=b8.aT(b9,e,c1)
for(w=b5.gH(b9);w.k();)w.gu().dy=!1
if(J.dm(u.b)){w=u.c
w=w.gt(w)===1}else w=!1
if(w){b4.p0=new B.aP(l,k,e)
return v.$1(B.aH([s],x.a))}}}}f=b4.lE
w=f!=null
if(w){s=b5.h(b9,f)
if(b4.fA.length!==0){q=$.cME()
q=q.b.test(c0)}else q=!1
if(q){t=b5.h(b9,C.c.nq(b4.fA))
s.bp(Math.abs(s.a)+Math.abs(t.a))
t.db=null
t.db=t.aR()
t.e=!1
return v.$1(B.aH([s,t],x.a))}d=$.dcu().q(c0)
if(d!=null){b5=d.b
w=b5[1]
w.toString
a0=b8.jP(w)
a1=a0.a
a2=a0.b
w=a1!=null
if(w&&a1===s.b)return v.$1(B.H(x.a))
s.db=null
s.db=s.aR()
s.as=s.y=null
if(a2==null){b5=b5[1]
b5.toString}else b5=a2
s.c=A.l5(b5)
if(w)s.fv(a1)
else s.b=null
return v.$1(B.aH([s],x.a))}a3=$.dch().q(c0)
if(a3!=null){q=b4.fA
a4=B.a0(new B.au(q,new A.aHh(b9),B.y(q).i("au<1,aK>")).nB(0,new A.aHi(a3)))
if(a4!=null){a4.db=null
a4.db=a4.aR()
a4.e=!1
return v.$1(B.aH([a4],x.a))}}q=$.cUT()
if(q.b.test(c0)&&b4.fA.length!==0){q=A.di(c0).a
p=B.y(q).i("n<1>")
a5=B.v(new B.n(q,new A.aHj(),p),p.i("u.E"))
if(a5.length!==1)a6=0
else{q=b4.fA
if(C.c.gU(a5).f)p=C.c.gU(a5).d
else{p=C.c.gU(a5).e
p=(p==null?0:p)*100}a6=C.c.cg(q,p,new A.aHk(b9),x.S)}if(a6>0){s.db=null
s.db=s.aR()
s.bp(a6)
return v.$1(B.aH([s],x.a))}}q=$.cMD()
if(q.b.test(c0)){q=$.ly()
q=q.b.test(c0)}else q=!1
if(q)for(q=b5.gH(b9);q.k();){p=q.gu()
p.dy=p===s}}a7=b5.hM(b9,new A.aHl())
if(a7>=0){q=$.dcx()
q=q.b.test(c0)}else q=!1
if(q){b4.lE=a7
b4.fA=B.c([],x.t)
b4.n6=!0
return v.$1(B.H(x.a))}q=x.t
p=B.c([],q)
for(b5=b5.gH(b9);b5.k();)p.push(Math.abs(b5.gu().a))
u=b4.aNk(b8,b9,c0,c1)
a8=new A.aHb(u)
b5=B.c([],q)
o=u.a
a9=J.al(o)
l=0
for(;;){if(!(l<b6&&l<a9.gt(o)))break
if(!J.q(a8.$1(l),p[l]))b5.push(l);++l}b0=B.c([],q)
for(b1=u.b,b2=J.al(b1),l=0;l<a9.gt(o);++l)if(b2.j(b1,a9.h(o,l)))b0.push(l)
b3=C.c.B(A.di(c0).a,new A.aHm())
if(b4.n6&&w){b2=!1
if(b0.length===1)if(C.c.gU(b0)>=b6)if(b5.length===0){b2=a9.h(o,C.c.gU(b0))
b2=!(b2.x!=null&&b2.w!=null)&&a8.$1(C.c.gU(b0))<a8.$1(f)&&!C.c.B(A.dH(A.di(c0).a),new A.aHn())}if(b2){a9.h(o,f).bp(a8.$1(f)-a8.$1(C.c.gU(b0)))
C.c.D(b4.fA,C.c.gU(b0))
b5=B.br(u.c,x.a)
b5.D(0,a9.h(o,f))
return new B.I(o,b1,b5)}if(b3&&b0.length!==0)b4.n6=!1}if(w&&b0.length===0&&b5.length===1){l=C.c.gU(b5)
if(C.c.j(b4.fA,l)&&a9.h(o,l).e){a6=a8.$1(f)+p[l]-a8.$1(l)
if(a6>0)a9.h(o,f).bp(a6)
b5=B.br(u.c,x.a)
b5.D(0,a9.h(o,f))
return new B.I(o,b1,b5)}if(l===f){w=$.cUT()
w=w.b.test(c0)}else w=!1
if(w){a6=C.c.cg(b4.fA,a8.$1(l),new A.aHo(a8),x.S)
if(a6>0)a9.h(o,l).bp(a6)
return u}}w=$.cMD()
if(w.b.test(c0)&&b0.length!==0)if(b5.length===1&&p[C.c.gU(b5)]-a8.$1(C.c.gU(b5))===C.c.cg(b0,0,new A.aHf(a8),x.S)){if(b4.lE!==C.c.gU(b5))b4.fA=B.c([],q)
b4.lE=C.c.gU(b5)
w=B.v(b4.fA,x.S)
C.c.C(w,b0)
b4.fA=w}else if(b5.length===0&&b0.length>1){b4.lE=C.c.gE(b0)
w=x.S
q=b4.fA=B.bd(b0,1,null,w).dv(0)
a6=B.bd(q,1,null,B.y(q).c).cg(0,a8.$1(C.c.gE(b0)),new A.aHg(a8),w)
w=$.dcl()
if(w.b.test(c0)&&a6>0)a9.h(o,C.c.gE(b0)).bp(a6)}w=!b3
if(w){q=B.b("\\bhalf\\b",!1,!1)
q=q.b.test(c0)}else q=!0
b1=!1
if(q)if(b0.length===0)if(b5.length===1)if(a9.h(o,C.c.gU(b5)).e){q=$.dbX()
w=q.b.test(c0)||w}else w=b1
else w=b1
else w=b1
else w=b1
if(w)b4.p0=new B.aP(C.c.gU(b5),p[C.c.gU(b5)],c0)
return u},
aNk(a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=$.cUQ()
if(!a0.b.test(a3)){a0=!1
if(J.dg(a2)){w=$.ly()
if(!w.b.test(a3))if(!C.b.j(a3.toLowerCase(),"categor")){a0=$.dbZ()
a0=a0.b.test(a3)}}}else a0=!0
if(a0)return new B.I(a2,C.j,B.H(x.a))
a0=x.R
w=B.c([],a0)
for(v=J.aW(a2),u=v.gH(a2);u.k();)w.push(u.gu().aR())
if(d.bk.length!==0&&v.gaD(a2)&&d.cY.length!==v.gt(a2)&&d.d5.length===v.gt(a2)&&B.bi(a2,0,x.a).aL(0,new A.aGx(d))){d.aY=d.bk
d.cY=d.dD=w}t=$.dcp().q(a3)
if(t!=null&&C.b.W(d.bk).toLowerCase()===t.b[2].toLowerCase()&&d.d5.length===v.gt(a2)&&v.gt(a2)>1){for(a0=B.bi(a2,0,x.a),w=J.Z(a0.a),a0=a0.b,v=new B.bL(w,a0);v.k();){u=v.c
u=u>=0?new B.d(a0+u,w.gu()):B.a2(B.aT())
u.b.d=d.d5[u.a].d}d.aY=d.bk=""
a0=t.b
return d.KR(a1,a2,B.e(a0[1])+" was "+B.e(a0[2]),a4)}u=$.dcs()
if(u.b.test(a3)){u=B.b("\\d\\W*$",!0,!1)
s=d.bk
u=u.b.test(s)}else u=!1
if(u){r=d.bk+" "+a3
w=B.c([],a0)
for(u=d.d5,s=u.length,q=0;q<u.length;u.length===s||(0,B.p)(u),++q)w.push(u[q].aR())
p=a1.aT(w,r,a4)
w=B.c([],a0)
for(u=J.Z(p.a);u.k();){s=u.gu()
o=B.a0(v.aV(a2,new A.aGy(s)))
w.push(o==null?s:o)}d.bk=r
d.aY=""
a0=B.c([],a0)
for(u=w.length,q=0;q<w.length;w.length===u||(0,B.p)(w),++q){n=w[q]
if(!v.j(a2,n))a0.push(n)}return new B.I(w,a0,B.H(x.a))}d.bk=a3
d.d5=w
m=d.aY.length!==0&&d.cY.length===v.gt(a2)&&B.bi(a2,0,x.a).aL(0,new A.aGz(d))
l=!0
if(!d.jw)if(!d.na){if(d.i5==null){u=$.ly()
if(!(u.b.test(a3)&&v.B(a2,new A.aGA())))if(d.jy==null)if(d.e9.length===0)if(d.e8.length===0)if(!d.eP)if(!d.hw)if(!d.fn){u=$.a1A()
s=d.bh
u=u.b.test(s)||C.b.ac(d.bh,"add ")||v.B(a2,new A.aGB())}else u=l
else u=l
else u=l
else u=l
else u=l
else u=l
else u=l}else u=l
l=u}p=d.KR(a1,a2,a3,a4)
u=!1
if(m)if(!l)if(!d.b2U(a1,p,a3))if(!(d.fA.length!==0&&J.df(p.b,new A.aGC())))if(d.e9.length===0)if(d.e8.length===0)if(!d.eP)if(!v.B(a2,new A.aGD())){if(v.gaD(a2)){v=$.a1A()
v=v.b.test(a3)}else v=!1
if(!v){v=d.aY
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
for(u=d.dD,s=u.length,q=0;q<u.length;u.length===s||(0,B.p)(u),++q)v.push(u[q].aR())
k=a1.aT(v,d.aY+" "+a3,a4)
j=A.dSY(d.aY,w)
i=A.d09(w,p,a3,d.aY,j)
h=A.d09(d.dD,k,d.aY+" "+a3,"",!1)
v=p.b
u=J.al(v)
if(u.ga2(v)){s=p.c
g=s.gaD(s)&&C.c.B(A.di(a3).a,new A.aGE())}else g=!1
if(!j){f=!1
if(!g){s=$.dcd()
s=s.b.test(a3)}else s=!1
if(!s){s=$.ly()
if(!s.b.test(a3))if(u.ga2(v)){v=p.c
if(!v.ga2(v)){v=C.c.gG(w)
v=v.x!=null&&v.w!=null}else v=!0
if(v){v=$.avX()
v=!v.b.test(a3)&&!C.c.B(w,new A.aGF(a3))}else v=f}else v=f
else v=f
f=v}else f=!0}else f=!0
if(!(h<i))v=h===i&&f
else v=!0
if(v){d.bh=""
d.aY=d.aY+" "+a3
v=B.c([],a0)
for(u=k.a,s=J.aW(u),o=s.gH(u);o.k();)v.push(o.gu().aR())
d.cY=v
v=B.c([],a0)
for(u=s.gH(u),s=x.i;u.k();){o=u.gu()
e=B.a0(new B.n(w,new A.aGG(o),s))
v.push(e==null?o:e)}a0=B.c([],a0)
for(u=v.length,q=0;q<v.length;v.length===u||(0,B.p)(v),++q){n=v[q]
if(!C.c.j(w,n))a0.push(n)}return new B.I(v,a0,B.H(x.a))}}if(m){v=p.c
v=v.gaD(v)&&J.dm(p.b)}else v=!0
if(v){d.aY=w.length===0?a3:""
d.dD=w}else if(d.aY.length===0||J.dg(p.b)){d.aY=a3
d.dD=w}else{w=p.c
v=!1
if(w.ga2(w))if(A.cv0(a3)||a3.split(" ").length<4){w=$.cMF()
w=!w.b.test(a3)}else w=v
else w=v
if(w)d.aY=d.aY+" "+a3}a0=B.c([],a0)
for(w=J.Z(p.a);w.k();)a0.push(w.gu().aR())
d.cY=a0
return p},
KR(d2,d3,d4,d5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9=this,d0=null,d1=c9.aYe(d2,d3,d4,d5)
if(d1!=null)return d1
w=c9.hJ
v=$.dcv()
if(v.b.test(d4))v=2
else{v=$.dc2()
v=v.b.test(d4)?1:0}c9.hJ=v
if(c9.e9.length!==0){u=A.di(d4).a
v=x.s
t=B.c([],v)
for(s=$.dcz().b6(0,d4),s=new B.dE(s.a,s.b,s.c),r=x.d;s.k();){q=s.d
p=(q==null?r.a(q):q).b[0]
p.toString
t.push(p)}s=new B.n(u,new A.aGQ(),B.y(u).i("n<1>")).gt(0)
o=t.length===c9.e9.length
if((s===1||o)&&C.c.aL(u,new A.aGR())){n=o?t:B.c([d4],v)
m=B.c([],x.R)
for(v=n.length,l=d3,k=0;k<n.length;n.length===v||(0,B.p)(n),++k){j=n[k]
i=d2.aT(l,C.c.dK(c9.e9,0)+" "+j,d5)
l=i.a
C.c.C(m,i.b)}c9.hJ=0
return new B.I(l,m,B.H(x.a))}if(!A.dSV(u))c9.e9=B.c([],v)}h=A.cOZ(d2,d4)
if(h.length>1){c9.e9=h
return new B.I(d3,C.j,B.H(x.a))}v=c9.e8
if(v.length!==0){o=v+" "+d4
v=B.b("^\\W*(?:not|of (?:which|that|it))\\W+\\S*\\d\\S*(?:\\W+(?:but|it was))?\\W*$",!1,!1)
if(v.b.test(o)){c9.e8=o
return new B.I(d3,C.j,B.H(x.a))}c9.e8=""
return d2.aT(d3,o,d5)}v=J.aW(d3)
if(v.B(d3,new A.aGS())){t=B.b("^\\W*(?:not|of (?:which|that|it))\\W*$",!1,!1)
t=t.b.test(d4)}else t=!1
if(t){c9.e8=d4
return new B.I(d3,C.j,B.H(x.a))}g=B.aA(v.aV(d3,new A.aGY()))
if(g!=null&&g.Q){q=B.b("^\\W*([a-z]+(?: [a-z]+)?)(?:,| and| then)+ (.*\\d.*)$",!1,!1).q(d4)
if(q!=null){t=q.b[1]
t.toString
t=C.c.aL(A.dH(A.di(t).a),new A.aGZ())}else t=!1
if(t){v=q.b
t=v[1]
t.toString
f=d2.aT(d3,t,d5)
v=v[2]
v.toString
e=d2.aT(f.a,v,d5)
v=B.br(f.c,x.a)
v.C(0,e.c)
return new B.I(e.a,e.b,v)}}if(c9.eP){c9.eP=!1
return d2.aT(d3,"make that two, "+d4,d5)}if(v.B(d3,new A.aH_())){t=$.dce()
t=t.b.test(d4)}else t=!1
if(t){c9.eP=!0
return new B.I(d3,C.j,B.H(x.a))}d=B.aA(v.aV(d3,new A.aH0()))
a0=c9.hI
if(a0!=null&&d!=null){t=$.dcf()
if(t.b.test(d4))return new B.I(d3,C.j,B.H(x.a))
c9.hI=null
t=$.dc0()
if(t.b.test(d4)){v=a0.a
i=d2.aT(d3,"put that in a new category "+v,d5)
t=d.c
if(t.toLowerCase()===v.toLowerCase()||t.length===0)d.c=a0.b
return i}}if(d!=null)t=d.x!=null&&d.w!=null
else t=!0
a1=t?d0:$.dc9().q(d4)
if(a1!=null){t=a1.b[1]
t.toString
c9.hI=new B.d(t,d.c)}a2=B.aA(d3)
t=!1
if(w>0)if(a2!=null)if(a2.e)if(!(a2.x!=null&&a2.w!=null))if(!v.B(d3,new A.aH1()))if(C.e.S(a2.a,100)===0){t=B.b("^\\W*\\d\\d\\W*$",!0,!1)
t=t.b.test(d4)}if(t){t=B.b("\\d+",!0,!1).q(d4).b[0]
t.toString
a3=B.ar(t,d0)
f=Math.abs(a2.a)
if(w===2||Math.abs(a3*100-f)*4>f){a2.bp(f+a3)
return new B.I(d3,C.j,B.aH([a2],x.a))}}a4=c9.jy
a5=c9.fn
a6=c9.hw
c9.jy=null
c9.hw=c9.fn=!1
if(v.gaD(d3)){t=$.dco()
t=t.b.test(d4)}else t=!1
if(t){t=B.c([],x.u)
for(v=v.gH(d3);v.k();)t.push(v.gu().e)
i=d2.aT(d3,d4,d5)
c9.jy=t
return i}t=!1
if(a4!=null)if(a4.length===v.gt(d3)){s=$.ly()
if(!s.b.test(d4)){t=$.dc5()
t=!t.b.test(d4)}}if(t){a7=new A.aGP(a4)
t=B.c([],x.R)
for(s=v.gH(d3);s.k();)t.push(s.gu().aR())
s="delete "+d4
i=d2.aT(a7.$1(t),s,d5)
t=i.c
if(t.gaD(t)&&J.dm(i.b))return d2.aT(a7.$1(d3),s,d5)}if(a6){t=$.cUU()
t=t.b.test(d4)}else t=!1
if(t)return new B.I(d3,C.j,B.H(x.a))
if(v.gaD(d3)){t=$.dcy()
t=t.b.test(d4)}else t=!1
c9.hw=t
if(a5||v.B(d3,new A.aH2())){t=$.pD()
t=t.b.test(d4)}else t=!1
if(t)return d2.aT(d3,"no, "+d4,d5)
a8=c9.na
c9.na=!1
a9=c9.i5
c9.i5=null
if(v.B(d3,new A.aH3())){t=$.dci()
if(t.b.test(d4)){c9.na=!0
return new B.I(d3,C.j,B.H(x.a))}if(a8){t=$.dbY()
t=t.b.test(d4)}else t=!1
if(t)return new B.I(d3,C.j,B.H(x.a))
b0=$.dcq().q(d4)
if(b0!=null){v=b0.b
t=v[1]
t.toString
v=v[2]
v.toString
c9.i5=new B.d(t,v)
return new B.I(d3,C.j,B.H(x.a))}if(a9!=null){n=d4.toLowerCase()
b1=a9.a
f=C.b.j(n,b1.toLowerCase())
b2=a9.b
e=C.b.j(n,b2.toLowerCase())
b1=f?b1:b2
b3=B.aA(v.aV(d3,new A.aH4(a9)))
t=!1
if(f!==e)if(b3!=null){t=$.ly()
t=!t.b.test(d4)}if(t){if(A.O_(b3,b1))return new B.I(d3,C.j,B.H(x.a))
b4=d2.jP(b1)
b5=b4.a
b6=b4.b
b3.db=null
b3.db=b3.aR()
b3.c=A.l5(b6==null?b1:b6)
if(b5!=null)b3.fv(b5)
return new B.I(d3,C.j,B.aH([b3],x.a))}}}if(v.gaD(d3)){t=$.a1A()
t=t.b.test(d4)}else t=!1
if(t){c9.bh=d4
return new B.I(d3,C.j,B.H(x.a))}b7=c9.bh
c9.bh=""
t=b7.length!==0
if(t){s=$.cMF()
s=s.b.test(d4)}else s=!1
if(s){c9.bh=b7
return new B.I(d3,C.j,B.H(x.a))}s=$.a1A()
if(s.b.test(b7)){s=$.pD()
s=s.b.test(d4)&&v.gG(d3).c.length!==0}else s=!1
if(s){i=d2.aT(C.j,v.gG(d3).c+" "+d4+" "+C.b.F(b7,B.b("and|then",!0,!1),""),d5)
v=x.a
t=B.v(d3,v)
s=i.b
C.c.C(t,s)
return new B.I(t,s,B.H(v))}b8=c9.jw
s=B.b("^\\W*(?:(?:no|nope|sorry|oh|wait|oops|hm+|that's|that was|it's|that is|is|was|the amount|the category|the price|the shop|not right|wrong|not correct|incorrect)\\W*)+$",!1,!1)
c9.jw=s.b.test(d4)&&v.gaD(d3)
b9=A.di(d4)
if(b8){s=$.pD()
s=s.b.test(d4)}else s=!1
if(s)return d2.aT(d3,"no, "+d4,d5)
if(b8&&!C.c.B(b9.a,new A.aGT())&&d2.eS(d4)){c9.fn=!0
return d2.aT(d3,"no, "+d4,d5)}c0=$.dc1().q(d4)
if(c0!=null){v=c0.b
t=v[1]
t.toString
i=d2.aT(d3,t,d5)
v=v[2]
v.toString
c9.bh=v
return i}s=$.cUS()
if(s.b.test(b7)){s=B.b("^\\W*[$\xa3\u20ac]?\\d",!0,!1)
s=s.b.test(d4)}else s=!1
if(s){i=d2.aT(d3,b7+" "+d4,d5)
c1=B.aA(d3)
for(v=J.Z(i.b),t=c1!=null;v.k();){s=v.gu()
r=!1
if(t){p=c1.d
c2=s.d
c3=p.a
c4=c2.a
if(c3<=c4)p=c3===c4&&p.b>c2.b
else p=!0
if(p){r=Date.now()
r=B.d9(c2)===B.d9(new B.a4(r,0,!1))}}if(r){r=Date.now()
s.d=new B.a4(r,0,!1)}}return i}if(t)if(!v.B(d3,new A.aGU())){t=$.pD()
s=!0
if(!t.b.test(d4)){t=$.dcA()
if(!t.b.test(d4))t=C.c.B(b9.a,new A.aGV())&&C.c.aL(b9.a,new A.aGW())
else t=s}else t=s}else t=!1
else t=!1
if(t)return d2.aT(d3,b7+" "+d4,d5)
if(v.gaD(d3)){q=$.dcc().q(d4)
if(q!=null){v=q.b[1]
v.toString
return d2.aT(d3,"no, "+C.b.W(v),d5)}}c5=B.aA(d3)
t=c5!=null
s=!1
if(t)if(c5.e){r=c5.db
if(r!=null)if(r.a!==c5.a){r=$.pD()
if(r.b.test(d4)){s=E.oJ(d2.aT(C.j,d4,d5).b)
s=s==null?d0:Math.abs(s.a)
s=s===Math.abs(c5.a)}}}if(s)return new B.I(d3,C.j,B.H(x.a))
s=!1
if(t)if(c5.e)if(!(c5.x!=null&&c5.w!=null))if(c5.c.length!==0){t=$.pD()
if(t.b.test(d4)){t=B.b("^\\W*(?:and|for)\\b",!1,!1)
t=!t.b.test(d4)}else t=s}else t=s
else t=s
else t=s
else t=s
if(t){c6=E.oJ(d2.aT(C.j,d4,d5).b)
f=Math.abs(c5.a)
e=c6==null?d0:Math.abs(c6.a)
if(e==null)e=0
if(e!==0&&e!==f&&Math.abs(f-e)*4<=f)return d2.aT(d3,"no, "+d4,d5)}c7=$.dcG().q(d4)
if(c7!=null){v=c7.b
t=v[1]
t.toString
f=c9.KR(d2,d3,t,d5)
v=v[2]
v.toString
e=d2.aT(f.a,v,d5)
v=B.br(f.c,x.a)
v.C(0,e.c)
return new B.I(e.a,f.b,v)}c8=A.dSX(d2,d4,d5)
i=d2.aT(d3,d4,d5)
if(c8!=null){c9.bh=". "+c8
return i}if(b8){t=i.c
t=t.gaD(t)&&!C.c.B(b9.a,new A.aGX())}else t=!1
if(t)c9.fn=!0
t=!1
if(v.gaD(d3))if(J.dm(i.b)){s=i.c
if(s.ga2(s)){t=B.b("^\\W*(?:and |plus |with )*(?:a |the )?tip\\W*$",!1,!1)
t=t.b.test(d4)}}if(t)c9.bh="add a tip of"
else{if(J.dm(i.b)){t=i.c
t=t.ga2(t)&&d2.eS(d4)}else t=!1
if(t)c9.bh=v.ga2(d3)?d4:". "+d4}return i}}
A.rR.prototype={
a_(){return"K."+this.b}}
A.bt.prototype={
glq(){var w,v=this,u=v.a
A:{if(D.aj===u||D.bU===u||D.fh===u){w=v.c
break A}if(D.Z===u){w=v.e
w=w!=null&&!v.f?B.e(w):"$"+v.d
break A}if(D.dO===u){w="^"
break A}if(D.iF===u){w="%"
break A}if(D.xP===u){w="@"
break A}if(D.dP===u){w="*"
break A}w=null}return w}}
A.pU.prototype={
gbZ(){var w=this.a
return new B.au(w,new A.aE1(),B.y(w).i("au<1,i>")).a9(0," ")},
bS(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
for(w=x.F,v=x.t,u=x.S,t=0;;){s=B.c([],v)
for(r=g.a,q=r.length,p=0,o="";p<r.length;r.length===q||(0,B.p)(r),++p){n=r[p]
if(o.length!==0)o+=" "
s.push(o.length)
o+=n.glq()}m=o.charCodeAt(0)==0?o:o
l=m.length
if(t>l)return
k=B.a0(d.rO(0,m,t))
if(k==null)return
r=k.b
q=r.index
t=q+r[0].length
if(t===q){++t
continue}j=C.c.dw(s,new A.aE_(k))
if(j<0)return
r=g.a
q=r.length
i=j
for(;;){if(!(i<q&&s[i]<t))break;++i}h=j===i?null:e.$2(k,C.c.aZ(r,j,i))
if(h==null)continue
r=B.v(C.c.aZ(g.a,0,j),w)
C.c.C(r,h)
C.c.C(r,C.c.dC(g.a,i))
g.a=r
t=j<s.length?s[j]+J.wI(h,0,new A.aE0(),u):l}}}
A.oC.prototype={}
var z=a.updateTypes(["r(bt)","z<bt>(cx,z<bt>)","z<bt>?(cx,z<bt>)","r(pW)","i(bt)","r(Dv)","i(ej)","z<bt>(l,z<bt>)","r(z<bt>)","z<bt>?(l,l,z<bt>[l?])","z<bt>(e_,l,z<bt>{start:a4?})","z<bt>?(i,z<bt>[l])","l(bt,bt)","z<bt>?(bt,a4)","oC?()","bt?(cx,z<bt>,i?{own!r})","w(z<bt>,z<bt>)","w(z<bt>)","w(z<bt>,l,l)","f2(bt)","z<bt>?(r(aK))","bt(bt,l)","l(bt)","i?(i)","eg(eg,pW)","w(bt)","l(l,bt)","bt(l)","bH<i,oC>()","oC()","i(i)","r(i)"])
A.cuy.prototype={
$1(d){var w=this.a
return C.e.a6(B.fc(B.L(w),B.W(w),B.ac(w),0,0,0,0,0).dq(B.fc(B.L(d),B.W(d),B.ac(d),0,0,0,0,0)).a,864e8)},
$S:91}
A.cuZ.prototype={
$2(d,e){return B.c([new A.bt(D.dO,new B.au(e,new A.cv_(),B.y(e).i("au<1,i>")).a9(0," "),"",0,null,!1,!1,d,null,!1,null,!1)],x.U)},
$S:z+7}
A.cv_.prototype={
$1(d){return d.b},
$S:z+4}
A.cuz.prototype={
$2(d,e){return this.a.$2(2,e)},
$S:z+1}
A.cuA.prototype={
$2(d,e){return this.a.$2(1,e)},
$S:z+1}
A.cuB.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+1}
A.cuM.prototype={
$2(d,e){var w,v=this,u=d.b,t=u[1]
if(t==="a few")return v.a.$2(0,e)
t=t
t.toString
t=B.aX(t,null)
w=t==null?D.VN.h(0,u[1]):t
if(w==null)w=1
u=u[2]
t=u
t.toString
if(C.b.ac(t,"month")){u=v.c
return v.a.$2(v.b.$1(A.qV(B.L(u),B.W(u)-w,B.ac(u))),e)}u=u
u.toString
u=C.b.ac(u,"week")?w*7:w
return v.a.$2(u,e)},
$S:z+1}
A.cuP.prototype={
$2(d,e){var w,v,u=d.b,t=D.ks.h(0,u[2])
t.toString
w=C.e.S(B.d9(this.a)-t,7)
u=u[1]
u.toString
v=B.ar(u,null)
u=w===0?7:w
return this.b.$2(u+(v-1)*7,e)},
$S:z+1}
A.cuQ.prototype={
$2(d,e){var w,v=d.b,u=v[1]
if(u==null){v=v[2]
v.toString}else v=u
w=A.zC(v)
if(w==null)v=null
else{v=this.c
v=this.a.$2(this.b.$1(A.qV(B.L(v),B.W(v)-1,w)),e)}return v},
$S:z+2}
A.cuR.prototype={
$2(d,e){var w=d.b,v=w[1]
w=D.ks.h(0,v==null?w[2]:v)
w.toString
return this.a.$2(B.d9(this.b)-w+7,e)},
$S:z+1}
A.cuS.prototype={
$2(d,e){return this.a.$2(7,e)},
$S:z+1}
A.cuT.prototype={
$2(d,e){return this.a.$2(-2,e)},
$S:z+1}
A.cuU.prototype={
$2(d,e){return this.a.$2(-1,e)},
$S:z+1}
A.cuV.prototype={
$2(d,e){var w=d.b,v=w[1]
w=D.ks.h(0,v==null?w[2]:v)
w.toString
return this.a.$2(B.d9(this.b)-w-7,e)},
$S:z+1}
A.cuC.prototype={
$2(d,e){var w,v=D.ks.h(0,d.b[1])
v.toString
w=C.e.S(v-B.d9(this.a),7)
v=w===0?-7:-w
return this.b.$2(v,e)},
$S:z+1}
A.cuD.prototype={
$2(d,e){return this.a.$2(-7,e)},
$S:z+1}
A.cuE.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+1}
A.cuF.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.cuY.prototype={
$1(d){var w=this.a,v=C.c.bJ(w.a,C.c.gE(d))
return v<1||!D.eAR.j(0,w.a[v-1].c)},
$S:z+8}
A.cuG.prototype={
$2(d,e){var w,v=this
if(v.a.$1(e)){w=v.d
w=v.b.$2(v.c.$1(A.qV(B.L(w),B.W(w)-1,B.ac(w))),e)}else w=null
return w},
$S:z+2}
A.cuH.prototype={
$2(d,e){var w,v,u,t,s,r=this,q=d.b,p=D.h7.h(0,q[2])
p.toString
w=r.a
v=p>B.W(w)?1:0
u=B.L(w)-v
q=q[1]
v=q
t=v==null?null:v[0]
A:{if("m"===t){q=B.an(u,p,15,0,0,0,0)
break A}if(("l"===t||"e"===t)&&q!=="early"){q=B.an(u,p+1,0,0,0,0,0)
break A}q=B.an(u,p,1,0,0,0,0)
break A}s=r.b.$1(q)
return r.c.$1(e)&&s>=0&&s<92?r.d.$2(s,e):null},
$S:z+2}
A.cuI.prototype={
$2(d,e){var w=d.b,v=w[1]
v.toString
v=B.aX(v,null)
if(v==null)v=1
w=w[2]
w.toString
w=C.b.ac(w,"w")?7:1
return this.a.$2(-v*w,e)},
$S:z+1}
A.cuJ.prototype={
$2(d,e){var w,v=D.ks.h(0,d.b[1])
v.toString
w=C.e.S(B.d9(this.a)-v,7)
v=w===0?7:w
return this.b.$2(v,e)},
$S:z+1}
A.cuW.prototype={
$4(d,e,f,g){var w,v,u,t,s,r=this
if(d<1||d>31||e<1||e>12)return null
w=r.a
v=new A.cuX(w)
u=g==null
t=A.qV(u?B.L(r.b):g,e,d)
if(u){u=r.b
s=A.qV(B.L(u)+1,e,d)
if(v.$1(s)<=31)t=s
else if(v.$1(t)>60)t=A.qV(B.L(u)-1,e,d)}return r.c.$2(w.$1(t),f)},
$3(d,e,f){return this.$4(d,e,f,null)},
$S:z+9}
A.cuX.prototype={
$1(d){return J.cZm(this.a.$1(d))},
$S:91}
A.cuK.prototype={
$2(d,e){var w,v=d.b,u=v[1]
u.toString
w=A.zC(u)
if(w==null)v=null
else{u=D.h7.h(0,v[2])
u.toString
v=v[3]
v=this.a.$4(w,u,e,B.aX(v==null?"":v,null))}return v},
$S:z+2}
A.cuL.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
w=A.zC(u)
if(w==null)v=null
else{u=D.h7.h(0,v[1])
u.toString
v=v[3]
v=this.a.$4(w,u,e,B.aX(v==null?"":v,null))}return v},
$S:z+2}
A.cuN.prototype={
$2(d,e){var w=d.b,v=w[1]
v.toString
v=B.ar(v,null)
w=D.h7.h(0,w[2])
w.toString
return this.a.$3(v,w,e)},
$S:z+2}
A.cuO.prototype={
$2(d,e){var w,v,u=d.b[1]
u.toString
w=A.zC(u)
if(w==null)return null
u=this.a
v=A.qV(B.L(u),B.W(u),w)
if(v.eH(u))v=A.qV(B.L(u),B.W(u)-1,w)
return this.b.$2(this.c.$1(v),e)},
$S:z+2}
A.cpB.prototype={
$4$start(d,e,f,g){var w=new B.au(f,new A.cpG(),B.y(f).i("au<1,i>")).a9(0," "),v=g==null,u=v?this.a:g
return B.c([new A.bt(D.iF,w,"",0,null,!1,!1,0,new B.f2(d,e,u,null,!v),!1,null,!1)],x.U)},
$3(d,e,f){return this.$4$start(d,e,f,null)},
$S:z+10}
A.cpG.prototype={
$1(d){return d.b},
$S:z+4}
A.cpL.prototype={
$1(d){var w=this.a,v=D.ks.h(0,C.b.F(d,B.b("s$",!0,!1),""))
v.toString
return w.fH(B.cC(C.e.S(v-B.d9(w),7),0,0,0,0,0).a)},
$S:145}
A.cpR.prototype={
$2(d,e){var w=this.a,v=A.qV(B.L(w),d,e)
return v.eb(w)?A.qV(B.L(w)+1,d,e):v},
$S:463}
A.cnX.prototype={
$2(d,e){return B.c([new A.bt(D.iF,new B.au(e,new A.cnK(),B.y(e).i("au<1,i>")).a9(0," "),"",0,null,!1,!1,0,null,!0,null,!1)],x.U)},
$S:z+1}
A.cnK.prototype={
$1(d){return d.b},
$S:z+4}
A.cps.prototype={
$3(d,e,f){var w=A.zC(d)
return w==null?null:this.a.$4$start(C.aB,f,e,A.cTy(this.b,w))},
$2(d,e){return this.$3(d,e,1)},
$S:z+11}
A.cnY.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.cnZ.prototype={
$2(d,e){return this.a.$2("31",e)},
$S:z+2}
A.co9.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.cok.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.cov.prototype={
$2(d,e){var w=d.b,v=w[2]
v.toString
w=w[1]
w.toString
return this.a.$3(v,e,B.ar(w,null))},
$S:z+2}
A.coG.prototype={
$2(d,e){var w=d.b,v=D.h7.h(0,w[1])
v.toString
w=w[2]
if(w==null)w=1
else{w=w
w.toString
w=A.zC(w)
if(w==null)w=1}return this.a.$4$start(C.bn,1,e,this.b.$2(v,w))},
$S:z+1}
A.coR.prototype={
$2(d,e){var w,v=d.b,u=v[2]
if(u==null)u=v[4]
u=D.h7.h(0,u==null?v[5]:u)
u.toString
w=v[1]
if(w==null)w=v[3]
if(w==null){v=v[6]
v.toString}else v=w
v=A.zC(v)
if(v==null)v=1
return this.a.$4$start(C.bn,1,e,this.b.$2(u,v))},
$S:z+1}
A.cp1.prototype={
$2(d,e){var w,v,u=d.b
if(u[2]!=null)w=2
else{v=u[1]
if(v==null)w=1
else{v=v
v.toString
v=B.aX(v,null)
if(v==null)v=2
w=v}}u=u[3]
u.toString
return this.a.$4$start(C.aI,w,e,this.b.$1(u))},
$S:z+1}
A.cpc.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$4$start(C.aI,1,e,this.b.$1(w))},
$S:z+1}
A.cpK.prototype={
$1(d){var w
switch(d[0]){case"d":w=C.dY
break
case"w":w=C.aI
break
case"m":w=C.aB
break
default:w=C.bn
break}return w},
$S:1228}
A.cpm.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
u=this.b.$1(u)
w=v[1]
w.toString
w=B.aX(w,null)
if(w==null){v=D.VN.h(0,v[1])
v.toString}else v=w
return this.a.$3(u,v,e)},
$S:z+1}
A.co_.prototype={
$2(d,e){this.a.bS(B.b("(?<![^ ])(?:"+(this.b+"(?:"+d+")")+")(?![^ ])",!0,!1),new A.cnJ(this.c,e))},
$S:139}
A.cnJ.prototype={
$2(d,e){var w=this.b
return this.a.$3(w.a,w.b,e)},
$S:z+1}
A.co0.prototype={
$2(d,e){var w,v,u=null,t=d.b[1]
t.toString
w=A.zC(t)
v=C.c.gE(e).x
if(w==null||v==null||v.e)return u
return B.c([new A.bt(D.iF,C.c.gE(e).b,"",0,u,!1,!1,0,new B.f2(v.a,v.b,A.cTy(this.a,w),u,!0),!1,u,!1)],x.U)},
$S:z+2}
A.co1.prototype={
$2(d,e){var w,v,u,t=x.U,s=B.c([],t)
for(w=e.length,v=0;v<e.length;e.length===w||(0,B.p)(e),++v){u=e[v]
if(u.x!=null)s.push(u)}if(s.length===0)return B.c([C.c.gE(e)],t)
C.c.cw(s,new A.cnI())
return B.c([C.c.gE(s)],t)},
$S:z+1}
A.cnI.prototype={
$2(d,e){var w=e.x.e?1:0
return w-(d.x.e?1:0)},
$S:z+12}
A.cpn.prototype={
$2(d,e){var w=d.x
if(w==null)return null
return B.c([new A.bt(D.iF,d.b,"",0,null,!1,!1,0,new B.f2(w.a,w.b,w.c,e,w.e),!1,null,!1)],x.U)},
$S:z+13}
A.co2.prototype={
$2(d,e){var w,v=d.b,u=D.h7.h(0,v[1])
u.toString
v=v[2]
w=B.aX(v==null?"":v,null)
if(w==null){v=this.a
w=u<B.W(v)?B.L(v)+1:B.L(v)}return this.b.$2(C.c.gE(e),B.an(w,u+1,0,0,0,0,0))},
$S:z+2}
A.co3.prototype={
$2(d,e){var w=C.c.gE(e),v=d.b[1]
v.toString
return this.a.$2(w,B.an(B.ar(v,null),12,31,0,0,0,0))},
$S:z+2}
A.co4.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
t.toString
w=B.ar(t,null)
t=C.c.gE(e).x
v=t==null?null:t.c
if(v==null)v=this.a
t=C.c.gE(e)
switch(u[2]){case"weeks":u=v.fH(B.cC(7*w-1,0,0,0,0,0).a)
break
case"years":u=B.an(B.L(v)+w,B.W(v),B.ac(v)-1,0,0,0,0)
break
default:u=B.an(B.L(v),B.W(v)+w,B.ac(v)-1,0,0,0,0)
break}return this.b.$2(t,u)},
$S:z+2}
A.cv1.prototype={
$1(d){return d.a!==D.aj},
$S:z+0}
A.cv2.prototype={
$1(d){return d.c},
$S:z+4}
A.cv3.prototype={
$1(d){return d.b},
$S:z+4}
A.ciU.prototype={
$0(){var w,v,u,t,s,r,q
for(w=$.dHv(),v=w.length,u=this.a,t=u.length,s=0;s<w.length;w.length===v||(0,B.p)(w),++s){r=w[s]
q=r.a
if(Math.abs(q.length-t)<=1&&q[0]===u[0]&&A.d83(q,u))return r.b}return null},
$S:z+14}
A.aF6.prototype={
$1(d){return!d.f},
$S:6}
A.aFi.prototype={
$1(d){return A.xb(d)===this.a},
$S:3}
A.aFj.prototype={
$1(d){return A.xb(d)===this.a},
$S:3}
A.aFk.prototype={
$1(d){return d.length>3&&C.b.j(this.a," "+A.xb(d)+" ")},
$S:3}
A.aF9.prototype={
$1(d){return this.a.gDY().h(0,d.a)===A.xb(this.b.c)},
$S:6}
A.aFa.prototype={
$1(d){return d.c.b.test(this.a.c)},
$S:z+5}
A.aFb.prototype={
$1(d){var w=A.cOT(this.a.b)
return d.b.b.test(w)},
$S:z+5}
A.aFc.prototype={
$1(d){return d.c.b.test(this.a.c)},
$S:z+5}
A.aFd.prototype={
$1(d){return!d.e.c},
$S:z+3}
A.aFe.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aFg.prototype={
$1(d){return J.q(B.a0(d.e.a),"eat")},
$S:z+3}
A.aFh.prototype={
$1(d){return J.q(B.a0(d.e.a),"food")},
$S:z+3}
A.aFf.prototype={
$1(d){return d.a===D.aj&&$.dOL().j(0,d.c)},
$S:z+0}
A.aF7.prototype={
$1(d){return J.q(B.a0(d.e.a),"gifts")},
$S:z+3}
A.aF8.prototype={
$1(d){var w=d.c
return!D.eAD.j(0,w)&&!D.ezy.j(0,w)},
$S:z+3}
A.cv5.prototype={
$1(d){var w,v=B.c([],x.t)
for(w=1;w<=d.ga3P();++w)v.push(w)
return new B.hU(d.a3Q(v),x.X).hh(0)},
$S:0}
A.cv6.prototype={
$1(d){return B.e(d.h(0,1))+B.e(d.h(0,2))},
$S:0}
A.cv7.prototype={
$1(d){return"0."+B.e(d.h(0,1))},
$S:0}
A.cv8.prototype={
$1(d){return B.e(d.h(0,1))+".0"+B.e(d.h(0,2))},
$S:0}
A.cv9.prototype={
$1(d){return B.e(d.h(0,1))+this.a.a},
$S:0}
A.aFm.prototype={
$2(d,e){return e.length-d.length},
$S:61}
A.aFt.prototype={
$1(d){var w,v,u,t,s
if(d.h(0,2)==null&&d.h(0,3)==null){w=d.h(0,0)
w.toString
return w}if($.avV().h(0,d.h(0,4).toLowerCase())!=null){w=d.h(0,4)
w.toString
w=!E.Lj(w)}else w=!0
if(w){w=d.h(0,0)
w.toString
return w}v=d.h(0,3)==null?0:A.d04(d.h(0,3))
u=d.h(0,5)==null?0:A.d04(d.h(0,5))
if(v==null||u==null){w=d.h(0,0)
w.toString
return w}if(d.h(0,2)==null)t=0
else if(d.h(0,1).toLowerCase()==="a")t=1
else{w=D.q6.h(0,d.h(0,1).toLowerCase())
w.toString
t=w}s=u===0?"":" "+C.b.bU(B.e(u),2,"0")
return""+(t*100+v)+" "+B.e(d.h(0,4))+s},
$S:0}
A.aFu.prototype={
$1(d){return B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.aFA.prototype={
$3(d,e,f){var w,v,u=$.avW().h(0,f.toLowerCase())
u.toString
w=A.d02(e)
this.a.push(new B.d(w,u))
v=$.dbQ()
if(v.b.test(f)){u=d.h(0,0)
u.toString}else u=A.d03(w,u)
return u},
$S:1230}
A.aFv.prototype={
$1(d){var w,v=d.h(0,2)
v.toString
w=d.h(0,1)
w.toString
return this.a.$3(d,v,w)},
$S:0}
A.aFw.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
w=d.h(0,2)
w.toString
return this.a.$3(d,v,w)},
$S:0}
A.aFx.prototype={
$1(d){var w,v,u,t=d.h(0,2).toLowerCase(),s=A.cOV(t)
s.toString
if(!E.Lj(t)){s=d.h(0,0)
s.toString
return s}w=!1
if(s==="GBP")if(C.b.ac(t,"pound")){w=$.dbR()
v=C.b.a5(this.a.a,d.gbq())
w=w.b.test(v)}if(w){s=d.h(0,0)
s.toString
return s}w=d.h(0,1)
w.toString
w=A.d02(w)
v=d.h(0,3)
v=B.aX(v==null?"":v,null)
u=w+(v==null?0:v)
this.b.push(new B.d(u,s))
if($.avV().ab(t)||d.h(0,3)!=null)s=A.d03(u,s)
else{s=d.h(0,0)
s.toString}return s},
$S:0}
A.aFy.prototype={
$1(d){var w=d.h(0,1)
w.toString
this.a.push(new B.d(B.ar(w,null),"CHF"))
return B.e(d.h(0,1))+" cents"},
$S:0}
A.aFz.prototype={
$1(d){var w=E.El(d.b),v=$.rv
if(v.length===0)v=$.ho
return w.a===v},
$S:108}
A.aFq.prototype={
$1(d){var w=this.a
return d.a===w.a&&d.c===w.c&&d.x==w.x},
$S:2}
A.aFr.prototype={
$1(d){return d.a===Math.abs(this.a.a)},
$S:108}
A.aFs.prototype={
$1(d){return d.b},
$S:1231}
A.aFn.prototype={
$1(d){return d.a===this.a},
$S:108}
A.aFo.prototype={
$1(d){return d.ch==null},
$S:2}
A.aFp.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:34}
A.c1b.prototype={
$1(d){var w=this.a
return A.zm(w.a,w.b,d,w.d).iO()},
$S:1232}
A.c19.prototype={
$1(d){return this.a.f8(C.c.iX(A.di(d).a,new A.c1a()),D.ch)},
$S:73}
A.c1a.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.c1c.prototype={
$1(d){return C.h.aq(d/100,2)},
$S:41}
A.c15.prototype={
$1(d){var w,v=A.di(d)
A.a1e(v,this.a.d,!1)
w=v.a
w=B.a0(new B.n(w,new A.c16(),B.y(w).i("n<1>")))
return w==null?null:w.w},
$S:264}
A.c16.prototype={
$1(d){return d.a===D.dO},
$S:z+0}
A.c14.prototype={
$3(d,e,f){var w,v,u,t,s=this.b.$1(e)
if(s==null)s=0
w=this.a
v=w.gqV()
u=d.d
t=C.e.a6(v.dq(B.an(B.L(u),B.W(u),B.ac(u),0,0,0,0)).a,864e8)
if(s===7&&t>0&&t<7)s=0
v=d.aR()
v.db=null
v.oy(s,w.d)
f.push(v)},
$S:1233}
A.c12.prototype={
$1(d){return d.e},
$S:2}
A.c17.prototype={
$1(d){return A.dH(A.di(d).a).length!==0},
$S:3}
A.c18.prototype={
$1(d){var w,v=B.c([],x.s)
for(w=this.a,w=J.Z(A.zm(w.a,B.c([],x.R),d,w.d).iO().b);w.k();)v.push(w.gu().c)
return v},
$S:259}
A.c13.prototype={
$1(d){var w=d.b
return w.length!==0&&this.a[d.a]===w},
$S:108}
A.c1Y.prototype={
$1(d){return this.a.f8(C.c.iX(A.di(d).a,new A.c1Z()),D.ch)},
$S:73}
A.c1Z.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.c1N.prototype={
$1(d){return d!==this.a&&d.e},
$S:2}
A.c1O.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.c1S.prototype={
$1(d){return J.bI(d,new A.c1U()).cg(0,0,new A.c1V(),x.S)},
$S:101}
A.c1U.prototype={
$1(d){return d.e},
$S:2}
A.c1V.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:34}
A.c_S.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c_T.prototype={
$1(d){var w=d.b
return"both "+B.e(w[1])+", both "+B.e(w[2])},
$S:0}
A.c20.prototype={
$1(d){return d.e},
$S:2}
A.c21.prototype={
$1(d){return B.e(d.h(0,1))+", "},
$S:0}
A.c22.prototype={
$1(d){var w=d.b
return B.e(w[1])+B.e(w[2])+" on the "+B.e(w[3])+" of every month"},
$S:0}
A.c23.prototype={
$1(d){return d.e},
$S:2}
A.c24.prototype={
$1(d){return!d.at&&d.y==this.a.y},
$S:2}
A.bZJ.prototype={
$1(d){return d.e},
$S:2}
A.bZK.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.c01.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.c02.prototype={
$2(d,e){return B.c([C.c.kI(e,new A.c0_())],x.U)},
$S:z+1}
A.c0_.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.c03.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.c05.prototype={
$2(d,e){var w=B.b("\\b(?:between|by|into|among)$",!0,!1),v=C.b.W(C.b.N(this.a.gbZ(),0,d.b.index))
return w.b.test(v)?null:B.c([],x.U)},
$S:z+2}
A.c06.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.c07.prototype={
$2(d,e){var w
if(!C.c.gG(e).f){w=d.b[1]
w.toString
w=B.ar(w,null)>12}else w=!0
return w?null:B.c([],x.U)},
$S:z+2}
A.c08.prototype={
$2(d,e){var w,v,u,t=null,s=this.a,r=s.a
if(new B.n(r,new A.c_V(),B.y(r).i("n<1>")).gt(0)<=1||C.c.gG(e).f||C.c.gG(e).a!==D.Z)return t
r=s.a
if(!B.bd(r,C.c.bJ(r,C.c.gG(e))+1,t,B.y(r).c).B(0,new A.c_W())){r=C.c.gG(e).e
r=(r==null?0:r)>99}else r=!1
if(r)return t
if(C.c.gE(e).c==="bus"||C.c.gE(e).c==="flight"){r=s.a
r=B.bd(r,C.c.bJ(r,C.c.gG(e))+1,t,B.y(r).c).a58(0,new A.c_X())
w=B.v(r,r.$ti.i("u.E"))
if(C.c.B(w,new A.c_Y())||A.dH(w).length!==0)return t
v=C.c.bJ(s.a,C.c.gE(e))
u=v>0?s.a[v-1]:t
if(u!=null){s=u.a
s=s===D.Z||s===D.bU||u.c==="and"}else s=!1
if(s)return t}s=new B.au(e,new A.c_Z(),B.y(e).i("au<1,i>")).a9(0," ")
if(A.Lc(C.c.gE(e).c)!=null||C.c.gE(e).c==="iphone"||C.c.gE(e).c==="ps"||C.c.gE(e).c==="galaxy"||C.c.gE(e).c==="ipad")r=C.c.gE(e).c==="ps"?"playstation":C.c.gE(e).c
else r="number_name"
return B.c([A.oB(s,r)],x.U)},
$S:z+2}
A.c_V.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.c_W.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.c_X.prototype={
$1(d){return d.a!==D.Z},
$S:z+0}
A.c_Y.prototype={
$1(d){return d.a===D.bU||d.c==="and"},
$S:z+0}
A.c_Z.prototype={
$1(d){return d.b},
$S:z+4}
A.c0z.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
t.toString
if($.iS().j(0,t)||!this.b.j(0,t))return null
if(!(J.df(this.a.b,new A.c0x(t))||A.Lc(t)!=null))return null
t=this.c
w=C.b.W(C.b.a5(t.gbZ(),d.gbq()))
v=C.b.W(C.b.N(t.gbZ(),0,u.index))
u=w.length===0
if(u&&v.length===0)return null
t=B.c([],x.U)
if(!u)t.push(D.akb)
return t},
$S:z+2}
A.c0x.prototype={
$1(d){return d.e&&A.KY(d).j(0,this.a)},
$S:2}
A.c0Y.prototype={
$2(d,e){var w,v,u,t,s,r,q=null,p=d.b[1]
p.toString
w=B.ar(p,q)
v=C.c.kI(e,new A.c0W())
if(w<2||w>30)return q
p=B.y(e).i("n<1>")
p=B.v(new B.n(e,new A.c0X(),p),p.i("u.E"))
p=B.c([new A.bt(D.Z,v.b,"",this.a.f8(v,p)*w,q,!0,!0,0,q,!1,q,!1)],x.U)
for(u=e.length,t=0;t<e.length;e.length===u||(0,B.p)(e),++t){s=e[t]
if(s.a===D.aj){r=B.b("^(?:at|for|each|apiece)$",!0,!1)
r=!r.b.test(s.c)}else r=!1
if(r)p.push(s)}return p},
$S:z+2}
A.c0W.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.c0X.prototype={
$1(d){return d.a===D.aj},
$S:z+0}
A.c0Z.prototype={
$2(d,e){return B.c([C.c.gE(e)],x.U)},
$S:z+1}
A.c1_.prototype={
$2(d,e){var w,v,u=null,t=d.b,s=t[1]
if(s==null){t=t[3]
t.toString}else t=s
w=B.ar(t,u)
v=C.c.kI(e,new A.c0V())
return B.c([new A.bt(D.Z,v.b,"",this.a.f8(v,D.ch)*w,u,!0,!0,0,u,!1,u,!1)],x.U)},
$S:z+1}
A.c0V.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.c10.prototype={
$1(d){var w,v
if(d.a===D.aj){w=d.c
v=$.iS().j(0,w)
w=!v&&C.b.bN(w,"s")}else w=!1
return w},
$S:z+0}
A.c11.prototype={
$1(d){return J.q(B.a0(d.e.a),"eat")},
$S:z+3}
A.c0k.prototype={
$1(d){return d.e},
$S:2}
A.c0l.prototype={
$2(d,e){var w=null,v=d.b,u=B.bd(e,e.length-v[1].split(" ").length,w,B.y(e).c),t=new B.au(u,new A.c0d(),u.$ti.i("au<aN.E,i>")).a9(0," ")
if($.iS().j(0,v[1])||C.c.B(e,new A.c0e()))v=w
else{v=v[1]
v.toString
v=B.c([new A.bt(D.dP,t,v,0,w,!1,!1,0,w,!1,w,!0)],x.U)}return v},
$S:z+2}
A.c0d.prototype={
$1(d){return d.b},
$S:z+4}
A.c0e.prototype={
$1(d){return d.a!==D.aj},
$S:z+0}
A.c0m.prototype={
$2(d,e){return B.c([D.ak8],x.U)},
$S:z+1}
A.c0t.prototype={
$4$own(d,e,f,g){var w,v,u=null,t=C.b.F(C.b.W(f==null?"":f),B.b("^(?:a|an|the|my|our|new) ",!0,!1),""),s=B.b("^(?:a|an|the|my|this|that|one)$",!0,!1)
if(s.b.test(t))return u
w=new B.au(e,new A.c0v(),B.y(e).i("au<1,i>")).a9(0," ")
s=t.length
if(s!==0){v=C.b.nh(w.toLowerCase(),t)
if(v>=0)t=C.b.N(w,v,v+s)}return new A.bt(D.dP,t,t,0,u,!1,!1,0,u,!1,u,g)},
$S:z+15}
A.c0v.prototype={
$1(d){return d.b},
$S:z+4}
A.c0g.prototype={
$2(d,e){var w,v,u,t=d.b,s=C.b.ot(C.b.N(e,0,t.index)),r=C.b.a5(e,d.gbq()),q=B.b("\\d",!0,!1),p=q.b.test(s)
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
$S:466}
A.c0i.prototype={
$2(d,e){var w=this.a
return w.bS(d,new A.c0j(w,e,this.b,this.c))},
$S:1235}
A.c0j.prototype={
$2(d,e){var w,v,u,t=this,s=null,r=t.a.gbZ(),q=d.b,p=q[t.b],o=t.c.$2(d,r),n=p==null?s:B.c(C.b.W(p).split(" "),x.s)
if(n==null)n=C.n
w=!1
if(n.length===2){v=d.gbq()
u=q.index
q=q[0]
if(v===u+q.length){q=q
q.toString
q=C.b.ot(q)
p.toString
if(C.b.bN(q,C.b.W(p)))if(A.Lc(n[1])!=null){q=B.b("\\d",!0,!1)
u=C.b.N(r,0,u)
if(q.b.test(u)){q=B.b("^ ?\\$?\\d",!0,!1)
w=C.b.a5(r,d.gbq())
q=q.b.test(w)}else q=w}else q=w
else q=w}else q=w}else q=w
if(q)return B.c([new A.bt(D.dP,e[e.length-2].b,n[0],0,s,!1,!1,0,s,!1,s,!1),C.c.gG(e)],x.U)
q=B.c([],x.U)
w=t.d.$4$own(d,e,p,o)
if(w!=null)q.push(w)
return q},
$S:z+1}
A.c0n.prototype={
$2(d,e){var w=B.c([],x.U),v=d.b,u=v[1]
v=u==null?v[2]:u
v=this.a.$4$own(d,e,v,!1)
if(v!=null)w.push(v)
return w},
$S:z+1}
A.c0o.prototype={
$2(d,e){return B.c([new A.bt(D.dP,C.c.gE(e).b,C.c.gE(e).c,0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c0p.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.c_K.prototype={
$2(d,e){return C.c.aZ(e,0,e.length-1)},
$S:z+1}
A.c_L.prototype={
$2(d,e){var w,v,u=null,t=e.length
for(;;){if(t>0){w=B.b("^(?:it|was|that)$",!0,!1)
v=e[t-1]
w=w.b.test(v.c)}else w=!1
if(!w)break;--t}if(t===0)return u
w=B.y(e).c
v=B.bd(e,0,B.d3(t,"count",x.S),w)
v=B.c([new A.bt(D.fh,new B.au(v,new A.c_J(),v.$ti.i("au<aN.E,i>")).a9(0," "),"!!",0,u,!1,!1,0,u,!1,u,!1)],x.U)
C.c.C(v,B.bd(e,t,u,w))
return v},
$S:z+2}
A.c_J.prototype={
$1(d){return d.b},
$S:z+4}
A.c_M.prototype={
$2(d,e){return B.c([new A.bt(D.fh,new B.au(e,new A.c_I(),B.y(e).i("au<1,i>")).a9(0," "),"!",0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c_I.prototype={
$1(d){return d.b},
$S:z+4}
A.c_N.prototype={
$2(d,e){return B.c([new A.bt(D.fh,"",C.c.B(e,new A.c_H())?"!!":"!",0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c_H.prototype={
$1(d){return d.c==="!!"},
$S:z+0}
A.c_0.prototype={
$1(d){var w,v=d.c
if(this.a.j(0,v)){w=B.b("^(?:delete|remove|cancel|keep)$",!0,!1)
v=!w.b.test(v)}else v=!1
return v},
$S:z+0}
A.c_1.prototype={
$1(d){var w=d.a
return w===D.aj||w===D.fh},
$S:z+0}
A.c_2.prototype={
$1(d){var w,v=d.c
if(!this.a.j(0,v)){w=B.b("^(?:delete|remove|cancel|keep)$",!0,!1)
v=w.b.test(v)}else v=!0
return v},
$S:z+0}
A.c_d.prototype={
$1(d){return d.glq()},
$S:z+4}
A.c_e.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.dP)if(w!==D.bU)w=w===D.aj&&$.iS().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.c_f.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.c_g.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c_i.prototype={
$1(d){var w=d.a
if(w!==D.dO)w=w===D.xP&&!C.c.B(this.a,new A.c__())
else w=!0
return w},
$S:z+0}
A.c__.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c_h.prototype={
$1(d){return d.a===D.bU},
$S:z+0}
A.c_j.prototype={
$1(d){return!d.e},
$S:2}
A.c0K.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.c0L.prototype={
$1(d){var w=$.cNm()
return!w.b.test(d.c)},
$S:z+0}
A.c0M.prototype={
$1(d){return d.z!=null||d.a===D.dP},
$S:z+0}
A.c0N.prototype={
$1(d){var w
if(d.a!==D.bU){w=d.c
w=w==="and"||w==="then"}else w=!0
return w},
$S:z+0}
A.bZN.prototype={
$1(d){return!C.c.j(this.a,d)},
$S:z+0}
A.bZO.prototype={
$1(d){return d.a===D.dP},
$S:z+0}
A.bZP.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.dO)if(w!==D.bU)w=w===D.aj&&$.iS().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.bZR.prototype={
$1(d){return d.a===D.dO},
$S:z+0}
A.bZS.prototype={
$1(d){return d.b.toLowerCase()===this.a.c},
$S:6}
A.c_U.prototype={
$1(d){return d==="and"||d==="&"?d:A.l5(d)},
$S:24}
A.c1p.prototype={
$1(d){return d.a===D.dO},
$S:z+0}
A.c1q.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c1r.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.c1e.prototype={
$1(d){return C.c.B(this.a,new A.c1f(d))},
$S:17}
A.c1f.prototype={
$1(d){var w=this.a,v=d.a
return w>v&&w<v+d.b},
$S:z+3}
A.c1g.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=new A.c1n(),j=k.$1(d),i=k.$1(e)
if(j+i===0)w=0+(C.c.B(d,new A.c1h())||C.c.B(e,new A.c1i())?2.5:4)
else w=0
v=A.dH(d)
u=A.dH(e)
if(v.length!==0&&u.length!==0){if(e.length!==0){t=$.a1Z()
s=C.c.gE(e)
r=t.b.test(s.c)}else r=!1
t=C.c.B(v,new A.c1j())
s=C.c.B(u,new A.c1k())
if(r)t=t!==s?0.4:1.5
else t=3
w+=t}else if(j>0&&i>0){if(e.length!==0){t=$.a1Z()
s=C.c.gE(e)
t=t.b.test(s.c)}else t=!1
w+=t?0.3:1.2}for(t=[v,u],s=t.length,q=0;q<s;++q)if(C.c.aV(t[q],new A.c1l()).gt(0)>1)w+=1.5
for(t=[d,e],s=t.length,q=0;q<s;++q){p=t[q]
for(o=0;o<p.length;++o){n=p[o]
if(n.a!==D.bU){n=n.c
m=n==="and"||n==="then"}else m=!0
if(m&&k.$1(C.c.aZ(p,0,o))>0&&k.$1(C.c.dC(p,o))>0){n=p[o].c
if(n===".")n=2
else n=n===","?0.9:0.7
w+=n}}}l=B.aA(new B.n(d,new A.c1m(),B.y(d).i("n<1>")))
if(l!=null){t=$.cNs()
s=l.c
t=t.b.test(s)&&j===0&&i===0}else t=!1
return t?w+1:w},
$S:z+16}
A.c1n.prototype={
$1(d){var w=A.uz(d).length
return w+(J.df(d,new A.c1o())?1:0)},
$S:z+17}
A.c1o.prototype={
$1(d){return d.z!=null||d.a===D.dP},
$S:z+0}
A.c1h.prototype={
$1(d){return d.a===D.dO},
$S:z+0}
A.c1i.prototype={
$1(d){return d.a===D.dO},
$S:z+0}
A.c1j.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c1k.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c1l.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c1m.prototype={
$1(d){return d.a!==D.bU},
$S:z+0}
A.c1d.prototype={
$3(d,e,f){var w,v,u,t=this.a.$1(e+f)?6:0,s=f<d.length?d[f]:null,r=f>0,q=r?d[f-1]:null,p=s!=null
if(p)if(s.a!==D.bU){w=s.c
w=w==="and"||w==="then"||w==="also"||w==="plus"}else w=!0
else w=!1
if(w){w=s.c
if(w===".")w=2.5
else w=w===","?1.6:1.3
t-=w}w=!1
if(p)if(s.a===D.dP)w=(q==null?null:q.a)!==D.bU
if(w)t+=3
w=q!=null
if(w)v=q.a===D.bU||q.c==="and"
else v=!1
if(v)t+=0.4
if(p){v=B.b("^(?:i|we|then|got|bought|spent|paid|another)$",!0,!1)
u=s.c
v=v.b.test(u)}else v=!1
if(v)t-=0.5
v=!1
if(f===0)if(d.length!==0){v=$.a1Z()
u=C.c.gE(d)
v=v.b.test(u.c)}if(v)t+=2.5
if(w){v=$.a1Z()
u=q.c
v=v.b.test(u)}else v=!1
if(v)t+=f===d.length?6:2
v=!1
if(r)if(w)if(q.a===D.aj){w=B.b("^(?:a|an|the|my|some)$",!0,!1)
v=q.c
w=w.b.test(v)}else w=v
else w=v
else w=v
if(w)t+=1.5
w=!1
if(p)if(r){w=$.a1Z()
v=s.c
w=w.b.test(v)&&v!=="on"}if(w)t+=0.6
if(r&&p&&s.a===D.dO&&q.a!==D.bU)t+=0.5
r=d.length
w=!1
if(r!==0)if(f===r){r=$.cNs()
w=C.c.gG(d)
r=r.b.test(w.c)}else r=w
else r=w
if(r)t+=2.5
if(p){r=$.cNs()
p=s.c
r=r.b.test(p)&&f===d.length-1}else r=!1
return r?t+2.5:t},
$S:z+18}
A.bZZ.prototype={
$1(d){return Math.abs(Math.log(d/this.a)/2.302585092994046)},
$S:188}
A.c_s.prototype={
$1(d){return d.a===D.aj},
$S:z+0}
A.c_t.prototype={
$1(d){return d.a===D.dO},
$S:z+0}
A.c_u.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.c_z.prototype={
$1(d){var w=d.x
w.toString
return w},
$S:z+19}
A.c_A.prototype={
$1(d){return d.e},
$S:467}
A.c_B.prototype={
$1(d){return d.a===D.dP},
$S:z+0}
A.c_C.prototype={
$1(d){var w,v
if(!d.f){w=d.b
v=this.a.b[1]
v.toString
v=w.toLowerCase()===C.b.W(v)
w=v}else w=!1
return w},
$S:6}
A.c_D.prototype={
$1(d){return d.y},
$S:z+0}
A.c1v.prototype={
$1(d){return d.a!==D.bU},
$S:z+0}
A.c1w.prototype={
$1(d){return d.b},
$S:z+4}
A.c0I.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c1I.prototype={
$1(d){return C.b.b6("@",C.b.N(this.a,0,d)).gt(0)},
$S:26}
A.c1J.prototype={
$1(d){var w=B.b("(?:^| )(?:"+d+") @",!0,!1).q(this.a)
return w==null?null:this.b[this.c.$1(w.gbq()-1)].a},
$S:75}
A.c1L.prototype={
$1(d){var w,v=B.b("(?:^| )(?:"+d+") (?:my |the )?((?:revolut|monzo|starling|venmo|cash app|cashapp|zelle|wise|chase|n26|barclays|hsbc|lloyds|natwest|santander|halifax|nationwide|citi|citibank|wells fargo|capital one|bank of america|bofa|chime|ally|marcus|paypal|pay pal|klarna|apple pay|apple cash|google pay|skrill|bunq|vivid|piggy bank|[a-z]+ (?:account|card|fund)|savings|savings account|checking|credit card|cash))(?= |$)",!0,!1).q(this.a)
if(v==null)w=null
else{w=v.b[1]
w.toString
w="missing:"+A.l5(w)}return w},
$S:75}
A.c1x.prototype={
$1(d){return d.a===D.aj},
$S:z+0}
A.c1y.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.c1z.prototype={
$1(d){return d.a!==this.a.a},
$S:12}
A.c1A.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.c1B.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.bCr.prototype={
$1(d){return d.e},
$S:2}
A.bBP.prototype={
$2(d,e){return C.e.bz(Math.abs(d.a),Math.abs(e.a))},
$S:150}
A.bBQ.prototype={
$1(d){var w=Math.abs(d.a),v=this.a
return w===v||C.e.a6(w,100)===v},
$S:2}
A.bBR.prototype={
$1(d){return d.x!=null&&d.w!=null},
$S:2}
A.bBS.prototype={
$2(d,e){return C.e.bz(e.length,d.length)},
$S:61}
A.bBT.prototype={
$1(d){return d.a===this.a.b&&!d.f},
$S:6}
A.bBU.prototype={
$2(d,e){return C.e.bz(d.a,e.a)},
$S:1237}
A.bC5.prototype={
$1(d){return d.Q},
$S:z+0}
A.bC6.prototype={
$1(d){return d.dy},
$S:2}
A.bC7.prototype={
$1(d){return d.db!=null},
$S:2}
A.bCi.prototype={
$1(d){return d.a===D.aj},
$S:z+0}
A.bCj.prototype={
$1(d){return d.b},
$S:z+4}
A.bCk.prototype={
$1(d){return d.db!=null&&d.dx!=null},
$S:2}
A.bCl.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.bCm.prototype={
$1(d){return d!==this.a},
$S:2}
A.bCn.prototype={
$1(d){return!C.c.j(this.a,d)},
$S:2}
A.bCo.prototype={
$1(d){return!C.c.j(this.a.a,d)},
$S:2}
A.bCp.prototype={
$1(d){return!d.e&&d.db!=null&&d.dx!=null},
$S:2}
A.bC8.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.bBO.prototype={
$1(d){var w=$.cNm()
return!w.b.test(d.c)},
$S:z+0}
A.bBs.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.bBt.prototype={
$1(d){return d.a===D.dO},
$S:z+0}
A.bBu.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.bBE.prototype={
$1(d){return d.a===D.iF},
$S:z+0}
A.bBF.prototype={
$1(d){return d.a===D.iF},
$S:z+0}
A.bBG.prototype={
$1(d){return d.a===D.dP},
$S:z+0}
A.bBH.prototype={
$1(d){return d.at},
$S:2}
A.bBI.prototype={
$1(d){return d.c},
$S:z+4}
A.bBJ.prototype={
$1(d){return d.e.c},
$S:z+3}
A.bBK.prototype={
$1(d){return A.l5(d.c)},
$S:z+4}
A.bC1.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.bC2.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.bEd.prototype={
$2(d,e){var w,v=B.c([],x.U),u=d.b,t=u[1],s=["the",(t==null?u[2]:t)==="top"?"first":"last","one"],r=s.length,q=0
for(;q<r;++q){w=s[q]
v.push(A.oB(w,w))}return v},
$S:z+1}
A.bEe.prototype={
$1(d){return!d.e&&A.KY(d).j(0,this.a.b[1])},
$S:2}
A.bEf.prototype={
$1(d){return d.e},
$S:2}
A.bEq.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.bEy.prototype={
$1(d){return d.dy},
$S:2}
A.bEG.prototype={
$1(d){var w=this.a.rB(d)
return w==null?null:B.aA(w.a)},
$S:149}
A.bEI.prototype={
$1(d){var w=B.b("^(?:that|it|this|them|those)?$",!0,!1),v=C.b.W(d)
return w.b.test(v)},
$S:3}
A.bEF.prototype={
$2(d,e){this.a.oL(d)
J.r6(d,e)
this.b.r.C(0,d)
return!0},
$S:1238}
A.bEz.prototype={
$1(d){return d.c==="as"},
$S:z+0}
A.bEA.prototype={
$1(d){return d.bp(this.a)},
$S:9}
A.bEH.prototype={
$1(d){return this.a.f8(this.b,this.c.mb(d))},
$S:1239}
A.bEB.prototype={
$1(d){return d.bp(this.a.$1(d))},
$S:9}
A.bEC.prototype={
$1(d){var w=this
if(w.a)d.fr=w.b-w.c
d.bp(w.b)},
$S:9}
A.bED.prototype={
$1(d){return d.bp(Math.abs(d.a)-this.a)},
$S:9}
A.bEE.prototype={
$1(d){return d.bp(Math.abs(d.a)-this.a)},
$S:9}
A.bEg.prototype={
$1(d){return d.a===D.aj},
$S:z+0}
A.bEh.prototype={
$1(d){return d.bp(Math.abs(d.a)-this.a)},
$S:9}
A.bEi.prototype={
$1(d){return d.bp(Math.abs(d.a)+this.a)},
$S:9}
A.bEj.prototype={
$1(d){return d.bp(this.a.$1(d))},
$S:9}
A.bEk.prototype={
$1(d){var w=d.a,v=this.a.e
v.toString
return d.bp(Math.abs(w)*v)},
$S:9}
A.bEl.prototype={
$1(d){return d.bp(Math.abs(d.a)-this.a.f8(this.b,D.ch))},
$S:9}
A.bEm.prototype={
$1(d){var w=Math.abs(d.a),v=C.h.a7(w*this.a/100),u=this.b
if(u&&C.b.j(this.c,"tip"))d.fr=v
d.bp(w+(u?v:-v))},
$S:9}
A.bEn.prototype={
$1(d){return d.bp(C.h.a7(Math.abs(d.a)*(100-this.a)/100))},
$S:9}
A.bEo.prototype={
$1(d){return d.bp(Math.abs(d.a)*this.a)},
$S:9}
A.bEp.prototype={
$1(d){return d.bp(this.a.$1(d))},
$S:9}
A.bEr.prototype={
$1(d){var w=this.a
d.fr=w-Math.abs(d.a)
d.bp(w)},
$S:9}
A.bEs.prototype={
$1(d){return d.bp(Math.abs(d.a)-this.a)},
$S:9}
A.bEt.prototype={
$1(d){return Math.abs(d.a)===this.a.f8(this.b[0],this.c.mb(d))},
$S:2}
A.bEu.prototype={
$1(d){return d.bp(this.a.f8(this.b[1],this.c.mb(d)))},
$S:9}
A.bEv.prototype={
$1(d){return C.e.a6(Math.abs(d.a),100)===this.a[0].e},
$S:2}
A.bEw.prototype={
$1(d){var w=this.a[1].e
w.toString
return d.bp(w*100+C.e.S(Math.abs(d.a),100))},
$S:9}
A.bEx.prototype={
$1(d){var w=this.b.h(0,d)
w.toString
return d.bp(this.a.f8(w,this.c.mb(d)))},
$S:9}
A.bF9.prototype={
$1(d){var w,v=C.c.hM(this.a,d)
if(v<0||v>3)return null
w=D.NR[v]
return B.c([D.uy,A.oB(w,w),D.F5],x.U)},
$S:z+20}
A.bF1.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
if(t==null){u=u[2]
u.toString}else u=t
w=A.di(u)
u=this.a
A.a1e(w,u.d,!1)
t=w.a
t=B.a0(new B.n(t,new A.bF_(),B.y(t).i("n<1>")))
v=t==null?null:t.w
if(v==null)return null
return this.b.$1(new A.bF0(u,v))},
$S:z+2}
A.bF_.prototype={
$1(d){return d.a===D.dO},
$S:z+0}
A.bF0.prototype={
$1(d){var w=this.a.gqV(),v=d.d
return C.e.a6(w.dq(B.an(B.L(v),B.W(v),B.ac(v),0,0,0,0)).a,864e8)===this.b},
$S:2}
A.bF2.prototype={
$2(d,e){var w,v=d.b,u=v[1]
if(u==null){v=v[2]
v.toString}else v=u
w=this.a.a.qL(v)
return w==null?null:this.b.$1(new A.bEZ(w))},
$S:z+2}
A.bEZ.prototype={
$1(d){return d.ax===this.a},
$S:2}
A.bF3.prototype={
$1(d){return d.dx!=null},
$S:2}
A.bF4.prototype={
$1(d){return d.c==="the"},
$S:z+0}
A.bF5.prototype={
$2(d,e){return this.a.length===2?D.da9:D.cFz},
$S:z+1}
A.bF6.prototype={
$2(d,e){return B.c([e[0],e[1],D.F4],x.U)},
$S:z+1}
A.bF7.prototype={
$2(d,e){var w=this.a,v=C.c.hM(w,new A.bEY(d)),u=v+(d.b[1]==="before"?-1:1)
if(v<0||u<0||u>=w.length||u>3)return null
w=D.NR[u]
return B.c([D.uy,A.oB(w,w),D.F5],x.U)},
$S:z+2}
A.bEY.prototype={
$1(d){return A.KY(d).j(0,this.a.b[2])},
$S:2}
A.bF8.prototype={
$2(d,e){var w=C.c.hM(e,new A.bEX()),v=B.c([C.c.gE(e)],x.U)
C.c.C(v,C.c.dC(e,w))
v.push(D.F6)
C.c.C(v,C.c.aZ(e,2,w))
return v},
$S:z+1}
A.bEX.prototype={
$1(d){var w=d.c
return w==="was"||w==="were"},
$S:z+0}
A.bEc.prototype={
$1(d){var w,v=d==null?null:this.a.rB(d),u=!1
if(v!=null)if(v.b==="ref"){w=v.a
if(w.length===1){u=C.c.gU(w)
u=!(u.x!=null&&u.w!=null)}}return u?C.c.gU(v.a):null},
$S:1240}
A.bDW.prototype={
$1(d){return d.e=!1},
$S:9}
A.bDX.prototype={
$1(d){return d.bp(C.h.eL(Math.abs(d.a)/100)*100)},
$S:9}
A.bDY.prototype={
$1(d){return d.e=!1},
$S:9}
A.bE4.prototype={
$1(d){return d.bp(d===this.a?this.b:this.c)},
$S:9}
A.bE5.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)&&Math.abs(d.a)===this.a.f8(this.b[0],this.c.mb(d))
else w=!1
return w},
$S:2}
A.bE6.prototype={
$1(d){return d.bp(this.a.f8(this.b[1],this.c.mb(d)))},
$S:9}
A.bE7.prototype={
$1(d){return d.bp(this.a.f8(this.b,this.c.mb(d)))},
$S:9}
A.bE8.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.bE9.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:34}
A.bEa.prototype={
$1(d){return d.bp(this.a)},
$S:9}
A.bEb.prototype={
$1(d){return d.bp(Math.abs(d.a)*this.a)},
$S:9}
A.bDZ.prototype={
$1(d){return Math.abs(d.a)<=this.a},
$S:2}
A.bE_.prototype={
$1(d){var w=d.a,v=this.b
v=this.a?v:-v
return d.bp(Math.abs(w)+v)},
$S:9}
A.bE0.prototype={
$1(d){return d.bp(C.h.a7(Math.abs(d.a)/this.a))},
$S:9}
A.bE1.prototype={
$1(d){return d.bp(C.h.a7(Math.abs(d.a)/this.a))},
$S:9}
A.bE2.prototype={
$1(d){var w=this.a
d.fr=w-this.b
d.bp(w)},
$S:9}
A.bE3.prototype={
$1(d){var w,v=this,u=B.b("\\btip\\b",!0,!1)
if(u.b.test(v.a))d.fr=v.b
u=d.a
w=v.b
if(v.c!=null)w=-w
d.bp(Math.abs(u)+w)},
$S:9}
A.bEJ.prototype={
$1(d){return!(d.x!=null&&d.w!=null)},
$S:2}
A.bEK.prototype={
$1(d){d.fv(this.a.a)
d.y=null
return d},
$S:9}
A.bEL.prototype={
$1(d){var w=B.b("^(?:at|for|on|with)$",!0,!1)
return w.b.test(d.c)},
$S:z+0}
A.bEP.prototype={
$1(d){return d.a===D.dO},
$S:z+0}
A.bEQ.prototype={
$1(d){return d.e=!1},
$S:9}
A.bER.prototype={
$1(d){return!(d.x!=null&&d.w!=null)},
$S:2}
A.bES.prototype={
$1(d){return d.e=!1},
$S:9}
A.bET.prototype={
$1(d){return d.e=!1},
$S:9}
A.bEU.prototype={
$1(d){return d.e=!1},
$S:9}
A.bEV.prototype={
$1(d){var w=this.a
d.z=w.z
d.d=w.d},
$S:9}
A.bEW.prototype={
$1(d){return!(d.x!=null&&d.w!=null)&&!d.at},
$S:2}
A.bEM.prototype={
$2(d,e){return d+e.a},
$S:34}
A.bEN.prototype={
$1(d){var w
if(d!==C.c.gE(this.a))d.e=!1
else{d.a=this.b
w=this.c
if(w.length!==0)d.c=A.l5(w)}},
$S:9}
A.bEO.prototype={
$1(d){return d.bp(d===this.a?this.b:this.c)},
$S:9}
A.bFr.prototype={
$2(d,e){return new A.bt(D.Z,d.b,"",e,null,!0,!0,0,null,!1,null,!1)},
$S:z+21}
A.bFs.prototype={
$1(d){var w=this.b.a,v=B.y(w).i("n<1>")
w=B.v(new B.n(w,new A.bFt(),v),v.i("u.E"))
return this.a.f8(d,w)},
$S:z+22}
A.bFt.prototype={
$1(d){return d.a===D.aj},
$S:z+0}
A.bFf.prototype={
$2(d,e){return B.c([C.c.gE(e)],x.U)},
$S:z+1}
A.bFg.prototype={
$2(d,e){return B.c([C.c.gE(e)],x.U)},
$S:z+1}
A.bFh.prototype={
$2(d,e){var w,v=d.b[2]
v.toString
w=B.ar(v,null)
return w>1&&!C.c.gG(e).f?B.c([this.a.$2(C.c.gE(e),this.b.$1(C.c.gE(e))*w)],x.U):null},
$S:z+2}
A.bFj.prototype={
$2(d,e){var w,v=this.a.$1(C.c.gE(e)),u=d.b,t=u[3]
t.toString
w=B.ar(t,null)
t=C.c.gE(e)
return B.c([this.b.$2(t,C.h.a7(v*(u[2]==="plus"?100+w:100-w)/100))],x.U)},
$S:z+1}
A.bFk.prototype={
$2(d,e){var w=B.y(e).i("n<1>"),v=B.v(new B.n(e,new A.bFe(),w),w.i("u.E")),u=this.a.$1(C.c.gE(v))-this.b.f8(C.c.gG(v),D.ch)
return u>0?B.c([this.c.$2(C.c.gE(v),u)],x.U):null},
$S:z+2}
A.bFe.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.bFl.prototype={
$2(d,e){var w,v=B.y(e).i("n<1>"),u=B.v(new B.n(e,new A.bFd(),v),v.i("u.E"))
v=d.b[2]
v.toString
w=B.ar(v,null)
return w>1?B.c([this.a.$2(C.c.gE(u),this.b.$1(C.c.gE(u))*w)],x.U):null},
$S:z+2}
A.bFd.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.bFm.prototype={
$2(d,e){var w=C.c.kI(e,new A.bFc()),v=C.c.gE(e),u=this.b.f8(C.c.gE(e),D.ch),t=d.b[3]
t.toString
t=B.c([this.a.$2(v,u*B.ar(t,null))],x.U)
if(w===C.c.gE(e))t.push(w)
return t},
$S:z+1}
A.bFc.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.bFn.prototype={
$2(d,e){var w,v,u,t,s,r,q=d.b,p=q[1]
p.toString
w=B.ar(p,null)
p=!0
if(w>=2)if(!C.c.gE(e).f){p=B.b("s ",!0,!1)
v=q[2]
v.toString
p=!p.b.test(v)}if(p)return null
u=C.c.kI(e,new A.bFb())
if(u!==C.c.gE(e)){p=B.b("\\b(?:and|for|from)\\b",!0,!1)
q=q[2]
q.toString
q=p.b.test(q)}else q=!0
if(q)return null
q=B.c([],x.U)
for(p=C.c.aZ(e,1,e.length-1),v=p.length,t=0;t<p.length;p.length===v||(0,B.p)(p),++t){s=p[t]
if(s.a===D.aj){r=s.c
r=r!=="at"&&r!=="each"}else r=!1
if(r)q.push(s)}q.push(this.a.$2(u,this.b.$1(u)*w))
return q},
$S:z+2}
A.bFb.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.bFo.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.bFp.prototype={
$2(d,e){var w=B.b("\\bback\\b|\\bowes? me\\b",!0,!1),v=d.b[0]
v.toString
if(!w.b.test(v))return null
this.a.a=C.c.kI(e,new A.bFa())
return B.c([],x.U)},
$S:z+2}
A.bFa.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.bFq.prototype={
$2(d,e){var w=this,v=w.a.$1(C.c.gE(e))-w.b.f8(w.c,D.ch)
return v>0?B.c([w.d.$2(C.c.gE(e),v)],x.U):null},
$S:z+2}
A.bFi.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.aGk.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.aGl.prototype={
$1(d){return d.a===D.aj},
$S:z+0}
A.aGr.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.aGe.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k=B.c([],x.o),j=new A.aGf(B.H(x.N),k)
for(w=this.a.b,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){t=w[u]
s=C.b.W(t.b.toLowerCase())
j.$2(s,t)
j.$2(s+" account",t)
j.$2(s+" pot",t)
j.$2(s+" fund",t)
if(C.b.bN(s," account"))j.$2(C.b.N(s,0,s.length-8),t)
r=C.c.gE(s.split(" "))
if(B.ep(s," ",0)&&r.length>4)j.$2(r,t)
if(!B.ep(s," ",0)&&s.length>6)j.$2(C.b.N(s,0,3)+" "+C.b.a5(s,3),t)}for(u=0;u<6;++u){q={}
v=D.cxz[u]
q.a=null
p=v.a
q.a=v.b
for(o=w.length,n=p!=="",m=0;m<w.length;w.length===o||(0,B.p)(w),++m){t=w[m]
l=C.b.c0(t.b.toLowerCase(),B.b("[^\\w\xe4\xf6\xfc\xdf]+",!0,!1))
if(n&&t.c===p||C.c.B(l,new A.aGc(q))){for(o=J.Z(v.c);o.k();)j.$2(o.gu(),t)
break}}}C.c.cw(k,new A.aGd())
return k},
$S:468}
A.aGf.prototype={
$2(d,e){if(d.length>1&&this.a.D(0,d))this.b.push(new B.d(d,e))},
$S:268}
A.aGc.prototype={
$1(d){return J.df(this.a.a,new A.aGb(d))},
$S:3}
A.aGb.prototype={
$1(d){var w=this.a
return d.length<4?w===d:C.b.ac(w,d)},
$S:3}
A.aGd.prototype={
$2(d,e){return C.e.bz(e.a.length,d.a.length)},
$S:469}
A.aGm.prototype={
$1(d){return d.a==="konto"},
$S:12}
A.aGn.prototype={
$1(d){return d.d},
$S:12}
A.aGg.prototype={
$1(d){return d.a==="cash"},
$S:470}
A.aGs.prototype={
$1(d){return d.a==="savings"},
$S:470}
A.aGt.prototype={
$1(d){return!d.d},
$S:12}
A.aGp.prototype={
$1(d){var w=d.b,v=this.a.b
return w.toLowerCase()===v&&v.length>3},
$S:12}
A.aGq.prototype={
$2(d,e){var w,v=null,u=this.a,t=A.Lc(u.b)!=null&&!D.eAK.j(0,u.b),s=this.b,r=C.b.ot(C.b.N(s.gbZ(),0,d.b.index))
if(t){w=B.b("(?:from|to|into|onto|out of|in|with|in my|to my|from my|the|for)$",!0,!1)
w=!w.b.test(r)}else w=!1
if(w)return v
if(u.b==="account"){w=B.b("^ (?:fee|fees)",!0,!1)
s=C.b.a5(s.gbZ(),d.gbq())
s=w.b.test(s)}else s=!1
if(s)return v
return B.c([new A.bt(D.xP,new B.au(e,new A.aGo(),B.y(e).i("au<1,i>")).a9(0," "),"",0,v,!1,!1,0,v,!1,u.a,!1)],x.U)},
$S:z+2}
A.aGo.prototype={
$1(d){return d.b},
$S:z+4}
A.aGh.prototype={
$1(d){return d.a===D.aj},
$S:z+0}
A.aGi.prototype={
$1(d){return d.c},
$S:z+4}
A.aGj.prototype={
$1(d){return!d.f&&A.xb(d.b)===A.xb(this.a.c)},
$S:6}
A.aG9.prototype={
$1(d){var w=$.dbU()
return!w.b.test(d.c)},
$S:z+0}
A.aGa.prototype={
$1(d){return d.b},
$S:z+4}
A.bR0.prototype={
$1(d){return d.length!==0},
$S:3}
A.bU_.prototype={
$1(d){return!C.b.j(d.c.toLowerCase(),this.a)},
$S:2}
A.bTI.prototype={
$1(d){return d.b.toLowerCase()===this.a.toLowerCase()},
$S:6}
A.bUV.prototype={
$1(d){var w=B.b("[\\s,.]+",!1,!1)
return C.b.W(B.E(d,w," "))},
$S:24}
A.bUU.prototype={
$1(d){return this.a.$1(C.b.F(A.DF(d),$.cXC(),""))},
$S:24}
A.bUT.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
w=A.bD(u)-e
if(w>0&&e>0)v=B.e(v[1])+C.h.aq(w,2)
else{v=v[0]
v.toString}return v},
$S:1244}
A.bU0.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bU1.prototype={
$1(d){return B.e(d.b[1])+"water bill "},
$S:0}
A.bU2.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])+" "+B.e(w[3])},
$S:0}
A.bU3.prototype={
$1(d){var w=d.b,v=w[1]
if(v==null)v=""
return"birthday gift "+v+" "+B.e(w[2])},
$S:0}
A.bU4.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bU5.prototype={
$1(d){return"I "+B.e(d.b[1])+" "},
$S:0}
A.bU6.prototype={
$1(d){var w=d.b
return"got "+B.e(w[1])+" from "+B.e(w[2])+", got "+B.e(w[3])+" from "+B.e(w[4])},
$S:0}
A.bUh.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])+", "+B.e(w[3])+" "+B.e(w[4])},
$S:0}
A.bUs.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bUD.prototype={
$1(d){var w=$.cXq(),v=d.b,u=v[1]
u.toString
if(w.b.test(u)){w=v[0]
w.toString}else w=B.e(v[1])+", "+B.e(v[2])
return w},
$S:0}
A.bUO.prototype={
$1(d){var w=d.b
return"refund from "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bUP.prototype={
$1(d){var w=d.b
return"refund from "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bUQ.prototype={
$1(d){var w=d.b
return"paid "+B.e(w[2])+" for "+B.e(w[1])},
$S:0}
A.bUR.prototype={
$1(d){var w=d.b
return"refund "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bUS.prototype={
$1(d){var w=d.b
return"got "+B.e(w[2])+" from "+B.e(w[1])},
$S:0}
A.bU7.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])},
$S:0}
A.bU8.prototype={
$1(d){var w=d.b
return"earned "+B.e(w[2])+" for "+B.e(w[1])},
$S:0}
A.bU9.prototype={
$1(d){var w=d.b,v=w[1]
if(v==null){v=w[2]
v.toString}if(A.bD(v)>=70){v=w[1]
if(v==null){v=w[2]
v.toString}v=A.bD(v)<=250}else v=!1
if(v){w=w[0]
w.toString
w=C.b.F(w,B.b("boots",!1,!1),"pair of boots")}else{w=w[0]
w.toString}return w},
$S:0}
A.bUa.prototype={
$1(d){var w=d.b,v=w[1]
return"took "+B.e(v==null?w[2]:v)+" out of "},
$S:0}
A.bUb.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])},
$S:0}
A.bUc.prototype={
$1(d){var w,v=d.b,u=v[1]
u.toString
u=A.bD(u)
w=v[2]
w.toString
if(u>A.iy(w)){v=v[1]
v.toString}else{v=v[0]
v.toString}return v},
$S:0}
A.bUd.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bD(u)
w=v[1]
w.toString
if(u<A.bD(w))v=" "+B.e(v[2])
else{v=v[0]
v.toString}return v},
$S:0}
A.bUe.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bD(u)
w=v[1]
w.toString
if(u<A.bD(w))v=" "+B.e(v[2])
else{v=v[0]
v.toString}return v},
$S:0}
A.bUf.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bUg.prototype={
$1(d){var w=d.b
return"sold "+B.e(w[1])+" for "+B.e(w[2])},
$S:0}
A.bUi.prototype={
$1(d){var w=d.b,v=w[3]
return B.e(v)+" "+B.e(w[1])+", "+B.e(v)+" "+B.e(w[2])},
$S:0}
A.bUj.prototype={
$1(d){var w=d.b,v=w[1]
v.toString
if(A.dH(A.di(v).a).length!==0){v=w[2]
v.toString
v=A.dH(A.di(v).a).length!==0}else v=!1
if(v)w=B.e(w[1])+" "+B.e(w[3])+", "+B.e(w[2])+" "+B.e(w[4])
else{w=w[0]
w.toString}return w},
$S:0}
A.bUk.prototype={
$1(d){return"paid "+B.e(d.b[1])+" with tip"},
$S:0}
A.bUl.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bUm.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bUn.prototype={
$1(d){var w=d.b
return B.e(w[1])+" each for "+B.e(w[2])},
$S:0}
A.bUo.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bUp.prototype={
$1(d){var w=d.b
return B.e(w[2])+" payment "+B.e(w[1])},
$S:0}
A.bUq.prototype={
$1(d){return"and "+B.e(d.b[1])+" too"},
$S:0}
A.bUr.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+" in a new category "+B.e(v)},
$S:0}
A.bUt.prototype={
$1(d){var w=d.b
return B.e(w[1])+" minus "+B.e(w[2])},
$S:0}
A.bUu.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bD(u)
w=v[1]
w.toString
if(u>A.bD(w)){v=v[2]
v.toString}else{v=v[0]
v.toString}return v},
$S:0}
A.bUv.prototype={
$1(d){return B.e(d.b[1])+" "},
$S:0}
A.bUw.prototype={
$1(d){return"split it between "+B.e(d.b[1])},
$S:0}
A.bUx.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bUy.prototype={
$1(d){var w=d.b[1]
return w==null?"":w},
$S:0}
A.bUz.prototype={
$1(d){var w=d.h(0,1)
w.toString
return w},
$S:0}
A.bUA.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bUB.prototype={
$1(d){return B.e(d.b[1])+"at "},
$S:0}
A.bUC.prototype={
$1(d){return"that's "+B.e(d.b[1])},
$S:0}
A.bUE.prototype={
$1(d){var w=d.b,v=w[2],u=w[1]
return"gift for "+B.e(v)+" "+B.e(u)+", gift for "+B.e(w[3])+" "+B.e(u)},
$S:0}
A.bUF.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+", "+B.e(v)+" "+B.e(w[3])},
$S:0}
A.bUG.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+", "+B.e(v)+" "+B.e(w[3])},
$S:0}
A.bUH.prototype={
$1(d){var w=d.h(0,1)
w.toString
return C.h.aq(A.bD(w)/2,2)},
$S:0}
A.bUI.prototype={
$1(d){return" "+B.e(d.b[1])},
$S:0}
A.bUJ.prototype={
$1(d){var w=d.b[2]
w.toString
return w},
$S:0}
A.bUK.prototype={
$1(d){return"on "+B.e(d.b[1])+" "},
$S:0}
A.bUL.prototype={
$1(d){var w=d.b
return B.e(w[1])+" me back "+B.e(w[2])},
$S:0}
A.bUM.prototype={
$1(d){var w=d.b
return"refund for "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bUN.prototype={
$1(d){var w=d.b,v=w[2]
w=w[1]
w.toString
return B.e(v)+" "+C.h.aq(A.bD(w)/2,2)},
$S:0}
A.bTZ.prototype={
$2(d,e){return d+" "+C.h.aq(e,2)},
$S:1245}
A.bTY.prototype={
$1(d){var w=this.a
return w.gRQ().j(0,d)?w.j_(d):null},
$S:75}
A.bTJ.prototype={
$1(d){return C.b.W(d).length!==0},
$S:3}
A.bTX.prototype={
$2(d,e){var w
d.db=null
d.db=d.aR()
d.bp(e)
w=this.a
w.bk=w.aY=w.bh=""
return new B.I(this.b,C.j,B.aH([d],x.a))},
$S:1246}
A.bTK.prototype={
$1(d){return d.e&&d.x!=null&&d.w!=null},
$S:2}
A.bTL.prototype={
$1(d){var w=this.a
return d.x===w||d.w===w},
$S:2}
A.bTN.prototype={
$1(d){return!d.e},
$S:2}
A.bTO.prototype={
$1(d){var w
if(d.length>2){w=this.a
w=d===w||d+"s"===w}else w=!1
return w},
$S:3}
A.bTP.prototype={
$1(d){return d.b===C.c.gE(this.a)+d.a},
$S:459}
A.bTQ.prototype={
$1(d){return d.b.test(this.a)},
$S:81}
A.bTV.prototype={
$1(d){var w=this.a
return B.aA(new B.n(w,new A.bTW(C.b.W(d).toLowerCase()),B.y(w).i("n<1>")))},
$S:149}
A.bTW.prototype={
$1(d){var w=d.c,v=this.a
return w.toLowerCase()===v||C.c.j(B.c(w.toLowerCase().split(" "),x.s),v)},
$S:2}
A.bTR.prototype={
$1(d){return Math.abs(d.a)===this.a},
$S:2}
A.bTS.prototype={
$1(d){return d.y!=null},
$S:2}
A.bTT.prototype={
$1(d){return d.y},
$S:1247}
A.bTU.prototype={
$1(d){return d.toLowerCase()===this.a.b[2].toLowerCase()},
$S:3}
A.bTM.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:34}
A.bVA.prototype={
$1(d){return d.b.test(this.a)},
$S:81}
A.bVJ.prototype={
$1(d){return this.a[d.a].e&&!d.b.e},
$S:28}
A.bVK.prototype={
$1(d){return d.a},
$S:1248}
A.bVL.prototype={
$2(d,e){return e},
$S:22}
A.bV_.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.bVl.prototype={
$1(d){var w=B.b("[^\\d.]",!1,!1)
w=B.da(B.E(d,w,""))
return w==null?0:w},
$S:68}
A.bV2.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)&&!d.at
else w=!1
return w},
$S:2}
A.bV3.prototype={
$1(d){return d<J.aD(this.a)},
$S:17}
A.bV4.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:34}
A.bVd.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.bV0.prototype={
$1(d){var w,v,u,t=B.c([],x.R)
for(w=J.Z(this.a);w.k();){v=w.gu()
if(v.e)u=!(v.x!=null&&v.w!=null)&&v.c.toLowerCase()===d
else u=!1
if(u)t.push(v)}return t},
$S:1249}
A.bV1.prototype={
$2(d,e){var w,v,u
for(w=d.length,v=0;v<d.length;d.length===w||(0,B.p)(d),++v){u=d[v]
u.db=null
u.db=u.aR()
e.$1(u)}w=this.a
w.bk=w.aY=w.bh=""
return new B.I(this.b,C.j,B.br(d,x.a))},
$S:1250}
A.bVe.prototype={
$1(d){return d.d=this.a},
$S:9}
A.bVf.prototype={
$1(d){return d.e},
$S:2}
A.bVg.prototype={
$1(d){return d.fv(this.a)},
$S:9}
A.bVh.prototype={
$1(d){return d.e=!1},
$S:9}
A.bVi.prototype={
$1(d){return d.bp(C.h.a7(Math.abs(d.a)/2))},
$S:9}
A.bVj.prototype={
$1(d){return d.bp(this.a)},
$S:9}
A.bVm.prototype={
$1(d){var w=B.c((""+d).split(""),x.s)
C.c.h7(w)
return C.c.hh(w)},
$S:41}
A.bVk.prototype={
$1(d){var w=this.a
return d.bp((C.e.S(w,10)*10+C.e.a6(w,10))*100+C.e.S(this.b,100))},
$S:9}
A.bV5.prototype={
$1(d){return d.bp(C.h.a7(Math.abs(d.a)/2))},
$S:9}
A.bV6.prototype={
$1(d){return d.fv(this.a)},
$S:9}
A.bV7.prototype={
$1(d){var w=this.a.b[2]
w.toString
return d.as=A.l5(w)},
$S:9}
A.bV8.prototype={
$1(d){return d.e=!1},
$S:9}
A.bV9.prototype={
$1(d){return d.c.length!==0},
$S:2}
A.bVa.prototype={
$1(d){var w=!1
if(d.e)if(d.c.length!==0){w=this.a.b[1]
w.toString
w=A.DG(d,w)===Math.abs(d.a)}return w},
$S:2}
A.bVb.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.bVc.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.bVO.prototype={
$1(d){return C.c.B(this.a,new A.bVP(d))},
$S:3}
A.bVP.prototype={
$1(d){return d.c.toLowerCase()===this.a.toLowerCase()},
$S:2}
A.bVM.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.bVN.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.bVF.prototype={
$1(d){return B.e(d.b[1])+" everything except"},
$S:0}
A.bVG.prototype={
$1(d){return d.e},
$S:2}
A.bVH.prototype={
$1(d){return d.a===0},
$S:z+3}
A.bVI.prototype={
$1(d){return d.e},
$S:2}
A.bVn.prototype={
$0(){var w,v,u,t,s,r,q,p=B.c([],x.R)
for(w=B.bi(this.a,0,x.a),v=J.Z(w.a),w=w.b,u=new B.bL(v,w),t=this.b;u.k();){s=u.c
s=s>=0?new B.d(w+s,v.gu()):B.a2(B.aT())
r=s.a
q=s.b
p.push(A.AJ(q,t.mr[r])?q:t.mr[r])}return p},
$S:203}
A.bVo.prototype={
$1(d){return A.O_(d,this.a)},
$S:2}
A.bVp.prototype={
$1(d){return d.e},
$S:2}
A.bVq.prototype={
$1(d){return A.O_(d,this.a)},
$S:2}
A.bVB.prototype={
$1(d){return d.length>2},
$S:3}
A.bVC.prototype={
$1(d){var w=this.a
return C.c.B(C.b.c0(d.c.toLowerCase(),B.b("[^a-z&]+",!1,!1)),w.gb9(w))},
$S:2}
A.bVD.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.bVE.prototype={
$1(d){return d.e},
$S:2}
A.bVy.prototype={
$1(d){return C.b.W(C.b.F(d,B.b("^(?:the|my) ",!1,!1),""))},
$S:24}
A.bVz.prototype={
$1(d){return d.length!==0},
$S:3}
A.bVx.prototype={
$1(d){return C.c.B(this.a,new A.bVw(d))},
$S:3}
A.bVw.prototype={
$1(d){return d.c.toLowerCase()===this.a},
$S:2}
A.bVs.prototype={
$3(d,e,f){var w,v=d.z,u=v==null?null:v.c
if(u==null){v=this.a
u=B.an(B.L(v),B.W(v),B.ac(v),0,0,0,0)}d.bp(C.h.a7(e/f))
v=B.an(B.L(u),B.W(u)+f,B.ac(u)-1,0,0,0,0)
w=d.z
w=w==null?null:w.e
d.z=new B.f2(C.aB,1,u,v,w===!0)},
$S:1251}
A.bVr.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.bVv.prototype={
$1(d){var w,v=this.a
v.db=null
v.db=v.aR()
v.bp(Math.abs(v.a)*d)
w=this.b
w.bk=w.aY=w.bh=""
return new B.I(this.c,C.j,B.aH([v],x.a))},
$S:439}
A.bVt.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.bVu.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.c3J.prototype={
$1(d){var w=d.b
return B.e(w[2])+" my share is "+B.e(w[3])},
$S:0}
A.c3K.prototype={
$1(d){var w=this.a,v=w.a,u=d.h(0,0)
u.toString
w.a=v+(" "+C.b.W(u))
return" "},
$S:0}
A.c2M.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.c=A.bD(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c2N.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.c=A.bD(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c2O.prototype={
$1(d){return this.a.ay=!0},
$S:10}
A.c2Z.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.cx=A.bD(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c39.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1-A.bD(C.b.F(u,B.b("[.,]+$",!1,!1),""))/100)},
$S:10}
A.c3k.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1-A.bD(C.b.F(u,B.b("[.,]+$",!1,!1),""))/100)},
$S:10}
A.c3v.prototype={
$1(d){var w,v,u=this.a
if(u.c==null){w=d.b
v=w[0]
v.toString
if(C.b.bN(v,"off")){v=B.b("\\d",!1,!1)
w=C.b.N(u.b,0,w.index)
w=v.b.test(w)}else w=!1}else w=!0
if(w)u.y*=0.5},
$S:10}
A.c3E.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1+A.bD(C.b.F(u,B.b("[.,]+$",!1,!1),""))/100)},
$S:10}
A.c3F.prototype={
$1(d){var w=this.a,v=w.y,u=D.kn.h(0,d.b[1])
u.toString
w.y=v*(1-1/u)},
$S:10}
A.c3G.prototype={
$1(d){var w=this.a
w.y*=0.6666666666666666
w.as=!0},
$S:10}
A.c3H.prototype={
$1(d){var w=this.a,v=w.w,u=d.b,t=u[1]
u=t==null?u[2]:t
u.toString
return w.w=v+A.bD(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c2P.prototype={
$1(d){},
$S:10}
A.c2Q.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bD(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c2R.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bD(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c2S.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bD(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c2T.prototype={
$1(d){var w=this.a,v=d.b,u=v[1]
u.toString
w.e=A.bD(C.b.F(u,B.b("[.,]+$",!1,!1),""))
v=v[2]
v.toString
w.f=A.bD(C.b.F(v,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c2U.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.f=A.bD(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c2V.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.f=A.bD(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c2W.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.e=A.bD(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c2X.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.e=A.bD(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c2Y.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bD(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c3_.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bD(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c30.prototype={
$1(d){var w,v=B.b("^(?:and |but )?every",!1,!1),u=d.b,t=u[0]
t.toString
w=v.b.test(t)
v=this.a
t=v.y
if(w){u=D.kn.h(0,u[1])
u.toString
u=1/u}else{u=D.kn.h(0,u[1])
u.toString
u=1-1/u}v.y=t*u
v.as=!0},
$S:10}
A.c31.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
w.y=v*(1-A.bD(C.b.F(u,B.b("[.,]+$",!1,!1),""))/100)
w.as=!0},
$S:10}
A.c32.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
w.y=v*(A.bD(C.b.F(u,B.b("[.,]+$",!1,!1),""))/100)
w.as=!0},
$S:10}
A.c33.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bD(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c34.prototype={
$1(d){var w,v=this.a,u=v.x,t=this.b.b[1]
t.toString
t=A.iy(C.b.W(t))
w=d.b[1]
w.toString
v.x=u+t*A.bD(C.b.F(w,B.b("[.,]+$",!1,!1),""))
v.ax=!0},
$S:10}
A.c35.prototype={
$1(d){},
$S:10}
A.c36.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bD(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c37.prototype={
$1(d){var w=this.a,v=w.x,u=d.b,t=u[1]
u=t==null?u[2]:t
u.toString
return w.x=v+2*A.bD(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c38.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bD(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c3a.prototype={
$1(d){var w,v,u,t=this,s="[.,]+$",r=d.b,q=r[2]
if(q==null||q==="each")w=1
else{q=q
q.toString
w=A.iy(C.b.W(q))}if(r[2]==="each"){q=r[3]
q.toString
t.a.d=A.bD(C.b.F(q,B.b(s,!1,!1),""))
w=0}else{q=!1
if(w>1){v=r[4]
u=v
u.toString
if(!C.b.j(u,"each")){q=v
q.toString
q=!C.b.j(q,"apiece")}}if(q)w=1}q=B.b("^\\W*(?:and |but )?every\\w+(?: else)? (?:paid|pays)(?! me)",!1,!1)
v=r[0]
v.toString
if(q.b.test(v)){r=r[3]
r.toString
t.a.d=A.bD(C.b.F(r,B.b(s,!1,!1),""))
return}q=B.b("^\\W*(?:and |but )?every",!1,!1)
v=r[0]
v.toString
if(q.b.test(v)){q=r[3]
q.toString
t.a.CW=A.bD(C.b.F(q,B.b(s,!1,!1),""))}q=t.a
v=q.x
r=r[3]
r.toString
q.x=v+w*A.bD(C.b.F(r,B.b(s,!1,!1),""))},
$S:10}
A.c3b.prototype={
$1(d){},
$S:10}
A.c3c.prototype={
$1(d){},
$S:10}
A.c3d.prototype={
$1(d){},
$S:10}
A.c3e.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bD(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c3f.prototype={
$1(d){},
$S:10}
A.c3g.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bD(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c3h.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bD(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c3i.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bD(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c3j.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bD(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c3l.prototype={
$1(d){var w=this.a,v=d.b[1]
v.toString
w.d=A.bD(C.b.F(v,B.b("[.,]+$",!1,!1),""))
w.at=!0},
$S:10}
A.c3m.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bD(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c3n.prototype={
$1(d){var w,v,u,t=d.b[1]
if(t==null)t="half"
w=this.a
v=w.y
u=D.kn.h(0,t)
u.toString
w.y=v/u
w.as=!0},
$S:10}
A.c3o.prototype={
$1(d){var w=this.a,v=d.b[1]
v.toString
w.z=A.iy(C.b.W(v))+1
w.Q=!0},
$S:10}
A.c3p.prototype={
$1(d){var w=this.a
if(w.z===0)w.z=3
w.Q=!0},
$S:10}
A.c3q.prototype={
$1(d){var w,v=d.b,u=v[1]
u.toString
u=C.b.c0(u,B.b("[ ,]+",!1,!1))
w=new B.n(u,new A.c2L(),B.y(u).i("n<1>")).gt(0)
if(w>1){u=B.b("(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)",!1,!1)
v=v[1]
v.toString
v=!u.b.test(v)}else v=!1
if(v)this.a.z=w},
$S:10}
A.c2L.prototype={
$1(d){return!D.ey3.j(0,d)},
$S:3}
A.c3r.prototype={
$1(d){return this.a.Q=!0},
$S:10}
A.c3s.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.z=A.iy(C.b.W(w))},
$S:10}
A.c3t.prototype={
$1(d){return this.a.Q=!0},
$S:10}
A.c3u.prototype={
$1(d){var w,v=this.a
if(v.z===0){w=d.b[1]
w.toString
v.z=A.iy(C.b.W(w))}},
$S:10}
A.c3w.prototype={
$1(d){var w,v=this.a
if(v.z===0){w=d.b[1]
w.toString
v.z=A.iy(C.b.W(w))}},
$S:10}
A.c3x.prototype={
$1(d){var w=this.a,v=w.z
if(!(v>0)){v=d.b[1]
v.toString
v=A.iy(C.b.W(v))+1}return w.z=v},
$S:10}
A.c3y.prototype={
$1(d){var w,v=this.a,u=v.z
if(!(u>0)){u=B.b("\\band\\b(?! (?:i|me)\\b)|,",!1,!1)
w=d.b[0]
w.toString
u=u.b.test(w)?3:2}return v.z=u},
$S:10}
A.c3z.prototype={
$1(d){var w=this.a,v=w.z
if(!(v>0)){v=d.b[1]
v.toString
v=A.iy(C.b.W(v))+1}return w.z=v},
$S:10}
A.c3A.prototype={
$1(d){var w=this.a,v=w.z
return w.z=v>0?v:2},
$S:10}
A.c3B.prototype={
$1(d){var w=this.a,v=w.z
return w.z=v>0?v:3},
$S:10}
A.c3C.prototype={
$1(d){},
$S:10}
A.c3D.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c3I.prototype={
$1(d){return A.jc(this.a,C.h.aq(d,d===C.h.jC(d)?0:2))},
$S:4}
A.aGw.prototype={
$1(d){var w=d.a
if(w!==D.bU)w=w===D.aj&&$.iS().j(0,d.c)&&w!==D.Z
else w=!0
return w},
$S:z+0}
A.aGH.prototype={
$1(d){return d.b},
$S:z+4}
A.aGI.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aGJ.prototype={
$2(d,e){return d+e.b},
$S:z+24}
A.aHt.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aHu.prototype={
$1(d){return d.a===0},
$S:z+3}
A.aHv.prototype={
$1(d){var w=d.a,v=this.a.length
return w<v&&w+d.b>v},
$S:z+3}
A.aH5.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:34}
A.aH6.prototype={
$1(d){return d===C.c.gG(this.a)&&!d.e},
$S:2}
A.aH8.prototype={
$1(d){return d.b.test(this.a)},
$S:81}
A.aH9.prototype={
$1(d){return J.df(this.a.a,new A.aH7(d))},
$S:2}
A.aH7.prototype={
$1(d){return A.AJ(this.a,d)},
$S:2}
A.aHa.prototype={
$1(d){var w=this.a
return C.c.B(B.c(d.c.toLowerCase().split(" "),x.s),w.gb9(w))},
$S:2}
A.aGK.prototype={
$1(d){return A.AJ(d,this.a)},
$S:2}
A.aGL.prototype={
$1(d){var w=this.a.a
return d.b.test(w)},
$S:81}
A.aGM.prototype={
$1(d){var w,v,u=d.b,t=u[2]
t.toString
w=A.di(t).a
if(w.length!==1||C.c.gU(w).a!==D.Z){u=u[0]
u.toString
return u}v=C.c.gU(w)
u=u[1]
return B.e(u)+B.e(v.f?C.h.aq(v.d/100,2):v.e)},
$S:0}
A.aGN.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[3])+" "+B.e(w[2])},
$S:0}
A.aGO.prototype={
$1(d){return B.e(d.b[1])+" divided by two"},
$S:0}
A.aHc.prototype={
$1(d){return d>=this.a||!J.cm(this.b,d).e},
$S:17}
A.aHp.prototype={
$1(d){var w=this.a
w.bk=w.aY=""
return new B.I(this.b,C.j,d)},
$S:1253}
A.aHd.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aHe.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.aHq.prototype={
$1(d){var w=A.di(d).a,v=B.y(w)
return B.a0(new B.ed(new B.n(w,new A.aHr(),v.i("n<1>")),new A.aHs(),v.i("ed<1,w>")))},
$S:265}
A.aHr.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.aHs.prototype={
$1(d){var w
if(d.f)w=d.d
else{w=d.e
w=(w==null?0:w)*100}return w/100},
$S:z+25}
A.aHh.prototype={
$1(d){return J.cm(this.a,d)},
$S:1254}
A.aHi.prototype={
$1(d){return d.c.toLowerCase()===this.a.b[1].toLowerCase()},
$S:2}
A.aHj.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.aHk.prototype={
$2(d,e){return d-Math.abs(J.cm(this.a,e).a)},
$S:22}
A.aHl.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.aHb.prototype={
$1(d){return Math.abs(J.cm(this.a.a,d).a)},
$S:26}
A.aHm.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.aHn.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aHo.prototype={
$2(d,e){return d-this.a.$1(e)},
$S:22}
A.aHf.prototype={
$2(d,e){return d+this.a.$1(e)},
$S:22}
A.aHg.prototype={
$2(d,e){return d-this.a.$1(e)},
$S:22}
A.aGx.prototype={
$1(d){return A.AJ(d.b,this.a.d5[d.a])},
$S:28}
A.aGy.prototype={
$1(d){return A.AJ(d,this.a)},
$S:2}
A.aGz.prototype={
$1(d){return A.AJ(d.b,this.a.cY[d.a])},
$S:28}
A.aGA.prototype={
$1(d){return d.e&&d.Q},
$S:2}
A.aGB.prototype={
$1(d){return d.dy},
$S:2}
A.aGC.prototype={
$1(d){return d.c.length!==0},
$S:2}
A.aGD.prototype={
$1(d){return d.dy},
$S:2}
A.aGE.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.aGF.prototype={
$1(d){return A.O_(d,this.a)},
$S:2}
A.aGG.prototype={
$1(d){return A.AJ(d,this.a)},
$S:2}
A.aGv.prototype={
$1(d){var w
if(d.a===D.aj){w=$.iS().j(0,d.c)
w=!w}else w=!1
return w},
$S:z+0}
A.aGQ.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.aGR.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.Z)if(w!==D.bU)w=w===D.aj&&$.iS().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.aGS.prototype={
$1(d){return d.e},
$S:2}
A.aGY.prototype={
$1(d){return d.e},
$S:2}
A.aGZ.prototype={
$1(d){return!d.e.c},
$S:z+3}
A.aH_.prototype={
$1(d){return d.e},
$S:2}
A.aH0.prototype={
$1(d){return d.e},
$S:2}
A.aH1.prototype={
$1(d){return d.dy},
$S:2}
A.aGP.prototype={
$1(d){var w,v,u,t,s,r
for(w=B.bi(d,0,x.a),v=J.Z(w.a),w=w.b,u=new B.bL(v,w),t=this.a;u.k();){s=u.c
s=s>=0?new B.d(w+s,v.gu()):B.a2(B.aT())
r=s.b
if(t[s.a]&&!r.e){r.e=!0
r.db=null}}return d},
$S:121}
A.aH2.prototype={
$1(d){return d.e&&d.dy},
$S:2}
A.aH3.prototype={
$1(d){return d.e},
$S:2}
A.aH4.prototype={
$1(d){var w
if(d.e){w=this.a
w=A.O_(d,w.a)||A.O_(d,w.b)}else w=!1
return w},
$S:2}
A.aGT.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.aGU.prototype={
$1(d){return d.e&&d.dy},
$S:2}
A.aGV.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.aGW.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.Z)if(w!==D.bU)w=w===D.aj&&$.iS().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.aGX.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.cva.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.aE1.prototype={
$1(d){return d.glq()},
$S:z+4}
A.aE_.prototype={
$1(d){return d>=this.a.b.index},
$S:17}
A.aE0.prototype={
$2(d,e){return d+e.glq().length+1},
$S:z+26}
A.crG.prototype={
$0(){var w,v,u=this.a,t=u.a,s=this.b
if(t>=s.length)return null
w=D.yT.h(0,s[t])
if(w!=null){t=++u.a
v=t<s.length?D.fo.h(0,s[t]):null
if(v!=null&&v>0&&v<10){++u.a
return w+v}return w}v=D.fo.h(0,s[u.a])
if(v!=null)++u.a
return v},
$S:472}
A.crF.prototype={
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
$S:472}
A.cve.prototype={
$2(d,e){var w=this.a,v=w.a
return w.a=B.E(v,d,e)},
$S:185}
A.cvf.prototype={
$1(d){return D.fo.ab(d)||D.yT.ab(d)||d==="hundred"},
$S:3}
A.csU.prototype={
$1(d){return new A.bt(D.Z,this.a.b,"",d*100,d,!0,!0,0,null,!1,null,!1)},
$S:z+27}
A.csF.prototype={
$1(d){return d>=0&&d<this.a.length?this.a[d].c:""},
$S:41}
A.csO.prototype={
$1(d){var w
if(d>=0){w=this.a
w=d<w.length&&w[d].a===D.Z}else w=!1
return w},
$S:17}
A.csE.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.cvc.prototype={
$0(){var w=B.D(x.N,x.e),v=new A.cvd(w)
v.$2("eat =4: coffee, coffees, latte, lattes, cappuccino, espresso, americano, flat white, macchiato, mocha, cold brew, iced coffee, frappuccino, matcha, chai, hot chocolate, cup of tea, cup of coffee, bubble tea, boba, smoothie, milkshake, ice cream, gelato, frozen yogurt, froyo, bagel, muffin, donut, donuts, doughnut, doughnuts, croissant, pastry, pastries, cookie, brownie, slice of cake, scone\neat =9: hotel breakfast, dessert, desserts, starter, starters, appetizer, appetizers, side dish, main course, beer, beers, pint, pints, glass of wine, wine at the bar, cocktail, cocktails, shots, round of drinks, drinks, drink, cider, ciders, aperol, gin and tonic, margarita, margaritas, soft drink, happy hour\neat =6: mulled wine, eggnog, roasted chestnuts, hot toddy\nfun eat =15: christmas market, christmas fair, winter market\neat =13: burger, burgers, cheeseburger, hamburger, pizza, pizzas, slice of pizza, kebab, doner, d\xf6ner, gyros, falafel, shawarma, burrito, burritos, taco, tacos, nachos, quesadilla, hot dog, hot dogs, hotdog, sandwich, sarnie, sarnies, butty, sandwiches, wrap, sub, fries, chips and dip, fish and chips, chicken wings, wings, chicken nuggets, nuggets, ramen, pho, noodles, pad thai, curry, sushi, poke bowl, poke, dumplings, dim sum, tapas, soup, bento, paella, fast food, street food, snack bar, food truck, food court, breakfast, brunch, lunch, canteen, cafeteria, meal deal, pub lunch, work lunch\neat =35: dinner, supper, restaurant, takeaway, takeout, take out, take away, food delivery, steakhouse, steak dinner, sushi place, pizza place, pizzeria, burger place, meal, meal out, eating out, eat out, dining out, dinner out, bistro, diner, date night, room service, italian place, chinese place, indian place, thai place, mexican place, the italian, the chinese, the indian, the thai, a chinese, an indian, chinese food, indian food, thai food, italian food, mexican food, sunday roast, barbecue place, buffet\neat =9: cafe, caf\xe9, coffee shop, coffee place, ice cream parlor, ice cream parlour, ice cream place, tea room, juice bar\neat fun =18: night out, evening out, date night, pub, bar, wine bar, beer garden, brewery, bar tab\neat =10: ate, eaten\nfood =35: food, groceries, grocery, grocery shopping, grocery run, grocery store, supermarket, weekly shop, food shop, food shopping, corner shop, corner store, convenience store, farmers market, farmer's market, market, big shop, shopping for food, bodega, off licence, off license, liquor store, wine shop, deli, greengrocer, greengrocers, fishmonger, produce, food for the week, health food store, organic store\nfood =4: milk, bread, loaf of bread, eggs, egg, butter, cheese, yogurt, yoghurt, cream, flour, sugar, salt, pepper, rice, pasta, spaghetti, cereal, oats, oatmeal, granola, honey, jam, peanut butter, ketchup, mayo, mayonnaise, mustard, olive oil, oil, vinegar, spices, tofu, hummus, tortillas, beans, lentils, tomatoes, tomato, potatoes, onions, onion, garlic, carrots, cucumber, lettuce, salad, spinach, broccoli, mushrooms, peppers, avocado, avocados, corn, zucchini, courgette, eggplant, aubergine, fruit, fruits, veg, veggies, vegetables, apples, apple, bananas, banana, oranges, lemons, limes, berries, strawberries, blueberries, raspberries, grapes, melon, watermelon, pineapple, mango, mangoes, pears, peaches, cherries, nuts, almonds, peanuts, raisins, soda, coke, cola, pepsi, sprite, lemonade, juice, orange juice, apple juice, water, bottled water, bottle of water, sparkling water, energy drink, energy drinks, red bull, monster energy, tea, tea bags, coffee beans, ground coffee, instant coffee, coffee pods, oat milk, almond milk, chocolate, chocolate bar, candy, sweets, gummy bears, gum, chewing gum, chips, crisps, popcorn, pretzels, crackers, cookies, biscuits, snack, snacks, cake, pie, buns, rolls, baguette, frozen pizza, frozen food, ready meal, ready meals, soup cans, protein bar, protein bars, ice cubes, ice, baby corn, maple syrup, dip, salsa\nfood =12: meat, beef, ground beef, mince, chicken, chicken breast, pork, bacon, ham, sausages, sausage, turkey, salmon, tuna, fish, shrimp, prawns, seafood, steaks, steak, wine, bottle of wine, red wine, white wine, prosecco, champagne, vodka, whiskey, whisky, gin, rum, tequila, liquor, booze, alcohol, six pack, case of beer, crate of beer, butcher, butchers, butcher's, bakery, bakers, baker's, baker, birthday cake\ncare =10: shampoo, conditioner, shower gel, body wash, soap, hand soap, toothpaste, toothbrush, tooth brush, floss, dental floss, mouthwash, deodorant, razor, razors, razor blades, shaving cream, shaving foam, aftershave, lotion, body lotion, moisturizer, moisturiser, face cream, hand cream, sunscreen, sun cream, suncream, lip balm, chapstick, cotton pads, cotton buds, q-tips, qtips, tampons, pads, sanitary towels, tissues, kleenex, wet wipes, hair gel, hair spray, hairspray, hair dye, hair ties, hairbrush, comb, tweezers, nail clippers, nail file, nail scissors, toiletries, condoms, hand sanitizer, hand sanitiser, face mask, face wash, cleanser, dry shampoo, bubble bath, bath bomb, makeup remover\ncare =22: makeup, make up, make-up, lipstick, mascara, foundation, concealer, eyeliner, nail polish, nail varnish, perfume, cologne, cosmetics, skincare, skin care, serum, hair straightener, hair dryer, hairdryer, curling iron, electric toothbrush, drugstore, beauty products\nhair care =38: haircut, hair cut, hairdresser, hairdressers, hairdresser's, barber, barbers, barber's, hair salon, salon, highlights, blow dry, beard trim, getting my hair done, hair done\ncare =45: manicure, pedicure, nails done, nails, nail salon, waxing, facial, massage, spa, sauna, tanning, tattoo, piercing, eyebrows, lashes, beauty salon\nclothes =35: shirt, shirts, t-shirt, t-shirts, tshirt, tshirts, tee shirt, polo, blouse, top, tops, tank top, sweater, sweaters, jumper, jumpers, hoodie, hoodies, sweatshirt, cardigan, jeans, pants, trousers, shorts, leggings, sweatpants, joggers, skirt, dress, dresses, suit, blazer, jacket, jackets, coat, raincoat, winter coat, parka, vest, tie, belt, scarf, gloves, hat, cap, beanie, swimsuit, bikini, swim trunks, swimming trunks, pajamas, pyjamas, robe, uniform, clothes, clothing, outfit, new outfit, kids clothes, costume, tuxedo, maternity clothes, work clothes, sportswear\nclothes =14: socks, sock, underwear, boxers, panties, knickers, bra, bras, tights, pantyhose, stockings, dry cleaning, dry cleaner, dry cleaners, dry cleaner's, tailor, alterations\nclothes jewelry =45: handbag, purse, bag, tote bag, wallet, sunglasses, umbrella, backpack, rucksack\nshoes clothes =75: shoes, shoe, sneakers, trainers, boots, ankle boots, snow boots, winter boots, hiking boots, rain boots, work boots, leather boots, cowboy boots, walking boots, riding boots, chelsea boots, sandals, heels, high heels, flip flops, flip-flops, slippers, running shoes, loafers, wellies, shoe repair, cobbler, insoles, shoelaces, hiking boots, football boots, pair of shoes, pair of boots, pair of trainers, pair of sneakers\njewelry clothes gifts =70: watch, necklace, earrings, bracelet, ring, jewelry, jewellery, brooch, cufflinks\ntech =25: phone charger, charger, charging cable, cable, usb cable, hdmi cable, adapter, power bank, powerbank, usb stick, flash drive, memory card, sd card, mouse, mouse pad, mousepad, phone case, screen protector, extension cord, extension lead, power strip, batteries, battery, ink, ink cartridges, printer ink, toner, router, webcam, light bulb smart\ntech =120: headphones, earphones, earbuds, airpods, headset, keyboard, speaker, bluetooth speaker, hard drive, ssd, external drive, monitor, printer, scanner, smartwatch, apple watch, fitness tracker, fitbit, kindle, e-reader, alexa, echo dot, smart plug, projector, soundbar, remote control, graphics card, gpu, electronics, drone, dash cam, dashcam, screen repair, phone repair, phone screen, laptop repair\ntech =750: laptop, laptops, computer, pc, macbook, imac, desktop, tablet, ipad, iphone, phone, smartphone, new phone, samsung galaxy, tv, television, camera\ntech gaming =35: gaming mouse, controller, gamepad\ngaming fun tech =350: playstation, xbox, nintendo switch, nintendo, game console, console, steam deck\ngaming fun =35: video game, video games, computer game, game, games, pc game, steam, skins, v-bucks, robux, dlc, in-app purchase, in app purchase, app store\nmusic fun tech =30: guitar strings, vinyl, record, records, cd, cds, sheet music, drumsticks, guitar picks\nmusic fun hobby =250: guitar, piano, ukulele, violin, drums, synthesizer, microphone, amp\nmusic kids school fun =40: guitar lesson, guitar lessons, piano lesson, piano lessons, music lesson, music lessons, singing lessons, violin lessons, drum lessons\noffice school =8: pen, pens, pencil, pencils, notebook, notebooks, notepad, paper, printer paper, envelopes, stapler, staples, folder, folders, binder, highlighter, highlighters, eraser, ruler, post-its, sticky notes, calculator, planner, calendar, diary, stationery, office supplies, marker, markers, glue stick, scotch tape, photocopies, copies, printing, print shop\nschool office =40: school supplies, textbook, textbooks, tutoring, tutor, language course, online course, course, class, classes, evening class, workshop, seminar, exam fee, school trip, udemy, coursera, school lunch, school books, college books\nschool =900: tuition, tuition fees, school fees, student loan\nbooks fun school =14: kindle book, kindle books, book, books, novel, comic, comics, manga, cookbook, ebook, e-book, audiobook, audiobooks, bookstore, bookshop, puzzle book, crossword book\nbooks fun subs =5: magazine, magazines, newspaper, newspapers, sunday paper, paper this morning, newsstand, newsagent, newsagents\nhome care =9: toilet paper, cleaning stuff, loo roll, toilet roll, paper towels, kitchen roll, paper towel, napkins, dish soap, washing up liquid, dishwasher tablets, dishwasher tabs, dishwasher pods, detergent, laundry detergent, washing powder, fabric softener, bleach, cleaning supplies, cleaning products, cleaner spray, sponges, sponge, trash bags, garbage bags, bin bags, bin liners, foil, tin foil, aluminum foil, cling film, plastic wrap, saran wrap, baking paper, parchment paper, ziploc bags, zip lock bags, freezer bags, broom, mop, bucket, duster, rubber gloves, air freshener, insect spray, bug spray, lightbulb, lightbulbs, matches, lighter fluid, limescale remover, drain cleaner, stain remover, laundry basket, clothes pegs, hangers, coat hangers, ironing board, trash can, bin, household stuff, household items\nhome clothes =8: laundry, laundromat, launderette, laundrette, washing\nkitchen home furniture =22: pan, frying pan, pot, pots, pots and pans, saucepan, plates, plate, bowl, bowls, mug, mugs, cups, glasses set, wine glasses, cutlery, silverware, forks, spoons, knife, knives, kitchen knife, cutting board, chopping board, baking tray, baking tin, corkscrew, can opener, tin opener, bottle opener, tupperware, dishes, crockery, tea towels, dish towels, oven gloves, oven mitts, kitchen scale, kitchen scales, water filter, brita filter, peeler, grater, whisk, colander, rolling pin, lunch box, lunchbox\nkitchen home tech =70: toaster, kettle, blender, mixer, hand mixer, coffee maker, coffee machine, espresso machine, microwave, air fryer, slow cooker, instant pot, rice cooker, waffle iron, sandwich maker, food processor, juicer\nfuel car transit =8000: new car, used car, second hand car, secondhand car, campervan\ntransit fun =900: new bike, e-bike, ebike, electric bike\nhome furniture housing =6000: new kitchen, kitchen renovation, bathroom renovation, renovation\njewelry clothes gifts =900: wedding ring, wedding rings, engagement ring\ngov housing =800: tax bill, back taxes\nhome housing tools =300: handyman, plumber, electrician, locksmith, painter, carpenter, roofer, contractor, contractors, builder, builders, plasterer, tiler, invoice\nhome tech furniture =300: vacuum, vacuum cleaner, hoover, washing machine, washer, dryer, tumble dryer, fridge, refrigerator, freezer, dishwasher, oven, stove, iron, fan, heater, space heater, air conditioner, dehumidifier, humidifier, robot vacuum, sewing machine, smoke detector, smoke alarm\nhome housing =80: cleaner, cleaning lady, house cleaning, window cleaner, housekeeper, maid, babysitting supplies\ndecor furniture home =35: light bulb, light bulbs, lightbulb, lightbulbs, bulb, bulbs, houseplant, houseplants, whiteboard, candle, candles, scented candle, vase, picture frame, frame, picture frames, poster, posters, painting, mirror, rug, carpet, curtains, blinds, pillow, pillows, cushion, cushions, blanket, blankets, throw, duvet, comforter, bedding, sheets, bed sheets, pillowcase, pillowcases, towels, towel, bath mat, doormat, shower curtain, tablecloth, lamp, lamps, floor lamp, desk lamp, fairy lights, clock, alarm clock, storage box, storage boxes, basket, decorations, decor, home decor, christmas tree, christmas decorations, christmas lights, wallpaper, coat rack, hooks\nfurniture =280: sofa, couch, armchair, chair, chairs, table, coffee table, dining table, desk, office chair, desk chair, bookshelf, shelf, shelves, bookcase, wardrobe, closet, dresser, chest of drawers, cabinet, nightstand, bedside table, bed, bed frame, mattress, futon, stool, bar stools, tv stand, furniture, cot, crib\ntools home =22: screwdriver, screws, screw, nails and screws, hammer, drill bits, wrench, spanner, pliers, saw, tape measure, ladder, toolbox, sandpaper, paint, paint brushes, paintbrush, paint roller, wall paint, primer, varnish, plaster, filler, silicone, caulk, super glue, superglue, glue, duct tape, gaffer tape, tape, masking tape, wood, lumber, timber, plywood, planks, tiles, tap, faucet, shower head, showerhead, hinges, bolts, wall plugs, padlock, lock, spare key, spare keys, keys cut, key cut, key copy, extension ladder, hardware, tools\ntools home housing =120: drill, power drill, cordless drill, repairs, repair, home repair, boiler repair\ngarden home =18: plant, plants, houseplant, house plant, seeds, soil, potting soil, compost, fertilizer, fertiliser, flower pot, flower pots, plant pot, plant pots, garden hose, hose, watering can, shovel, spade, rake, weed killer, garden center, garden centre, gardening, garden supplies, bulbs, charcoal, bbq coal, lawn seed, grass seed, mulch\ngarden home furniture =200: lawn mower, lawnmower, grill, bbq, barbecue, garden furniture, patio furniture, hedge trimmer, gardener, landscaper, lawn care, parasol\ncrafts hobby fun =14: yarn, wool, fabric, thread, needles, knitting needles, beads, canvas, watercolors, watercolours, acrylics, acrylic paint, paints, crayons, colored pencils, coloured pencils, colouring book, coloring book, sketchbook, craft supplies, art supplies, stickers, glitter, wrapping supplies, clay, embroidery\nhobby fun =45: model kit, model train, model trains, warhammer, miniatures, lego set, trading cards, pokemon cards, collectibles, dice, telescope, pottery class, painting class, cooking class, dance class, dance classes, dance lessons\nfun =16: pool entrance, entrance pool, pool, pool ticket, aquarium ticket, aquarium tickets, movie, movies, movie ticket, movie tickets, movie night, cinema, cinema ticket, cinema tickets, film, films, pictures, theater, theatre, theatre tickets, theater tickets, play tickets, museum, gallery, exhibition, art gallery, zoo, aquarium tickets, theme park, amusement park, water park, fair, funfair, carnival, rides, circus, bowling, mini golf, minigolf, crazy golf, laser tag, escape room, karaoke, arcade, pool hall, billiards, ice skating, ice rink, roller skating, go karting, go-karting, go karts, trampoline park, climbing wall, paintball, swimming pool, comedy club, comedy show, comedy night, sightseeing, guided tour, city tour, boat trip, lottery, lottery ticket, lottery tickets, lotto, scratch card, scratch cards, scratcher, scratchers, casino, poker, betting, bet, board game, board games, card game, puzzle, puzzles, deck of cards, day out\nfun party =60: concert, concerts, concert ticket, concert tickets, gig, festival, festival ticket, festival tickets, show, opera, ballet, musical, event ticket, event tickets, tickets, ticket, club, nightclub, night club, cover charge, club entry, night out, ticketmaster, eventbrite, stubhub, football match, football game, baseball game, basketball game, hockey game, soccer game, match tickets\nparty fun home =20: balloons, party supplies, party decorations, fireworks, sparklers, paper plates, birthday party, halloween costume, halloween\nsport fun =38: gym, gym membership, fitness studio, fitness class, yoga, yoga class, pilates, spin class, personal trainer, swimming, swimming lessons, swim lessons, swimming lesson, climbing, bouldering, tennis, tennis lesson, tennis lessons, tennis court, badminton, squash, golf, green fee, green fees, driving range, football club, soccer club, sports club, martial arts, karate, judo, boxing, ballet class, horse riding, horseback riding, riding lesson, riding lessons, skiing, ski pass, lift pass, ski lift, snowboarding, surfing, surf lesson, surf lessons, race entry, marathon entry, crossfit\nsport fun =30: ball, football, soccer ball, basketball, tennis balls, tennis racket, tennis racquet, golf balls, dumbbells, weights, kettlebell, yoga mat, jump rope, skipping rope, resistance bands, foam roller, swimming goggles, goggles, protein powder, protein, whey, creatine, water bottle, gym bag, skateboard, roller skates, ice skates, skis, snowboard, treadmill, exercise bike, running gear, sports gear, football shirt, jersey\noutdoor sport travel fun =50: tent, sleeping bag, camping stove, camping gear, hiking gear, flashlight, torch, headlamp, cooler, cool box, campsite, camping, campground, fishing rod, fishing gear, fishing license, bait, national park, kayak rental\nbike transit sport car =30: bike, bicycle, bike repair, bike shop, inner tube, bike lock, bike helmet, helmet, bike lights, bike light, bike pump, bike tire, bike tyre, bike chain, bike service, bike tune-up, e-bike, ebike\nfuel car transit =50: gas, gasoline, petrol, diesel, fuel, gas station, petrol station, filling station, service station, filled up, fill up, filled up the car, filled the tank, tank of gas, tank of petrol, full tank, tank, tanked, unleaded, topped up the car, fill-up, refuel, refueled, refuelled, gas for the car, gassed up\nfuel car transit =18: ev charging, charging the car, charging station, car charging, charged the car, supercharger, electric charging, charge point\nparking car fuel transit =6: parking, parking garage, car park, parking meter, parking lot, parked, parking ticket machine, parking space, parking app, multi-storey\ncar fuel transit =12: car wash, toll, tolls, toll road, bridge toll, congestion charge, screenwash, windshield washer fluid, air freshener for the car, vignette, washer fluid, ulez\ncar fuel transit =180: car, mechanic, garage, car repair, car repairs, car service, oil change, tires, tyres, tire, tyre, new tires, new tyres, winter tires, brakes, brake pads, mot, car inspection, inspection, windshield, windscreen, wiper blades, wipers, car battery, motor oil, engine oil, tire change, car part, car parts, car payment, car lease, car loan, car tax, road tax, registration, car registration, dmv, driving lesson, driving lessons, driving test, driver's license, driving licence, tow truck, towing, body shop, jump starter, motorbike, motorcycle\ncar fuel transit gov =50: parking ticket, parking fine, speeding ticket, speeding fine, traffic ticket, fine, parking violation\ninsurance car housing =90: car insurance, auto insurance\ntransit =12: bus, bus ticket, bus fare, bus pass, season ticket, railcard, train ticket, train tickets, train, train fare, subway ticket, subway pass, subway card, subway fare, monthly pass, weekly pass, metro pass, transit pass, metro, metro ticket, metro card, metrocard, tube, underground, tram, tram ticket, light rail, ferry, monthly pass, day pass, travel card, travelcard, oyster, oyster card, oyster top up, rail, railcard, commute, ticket home, e-scooter, scooter, scooter ride, bike rental, bike share, clipper card\ntransit =18: taxi, cab, cab ride, taxi ride, minicab, ride home, ride to the airport, rideshare, car sharing, car share, shuttle, airport shuttle, airport transfer\ntravel transit fun =220: flight, flights, plane ticket, plane tickets, airfare, airline ticket, hotel, hotel room, hostel, motel, bed and breakfast, holiday, vacation, trip, weekend away, weekend trip, cruise, holiday home, vacation rental, resort, rental car, car rental, car hire, hire car, travel insurance, package holiday\ntravel transit fun =40: luggage fee, baggage fee, checked bag, luggage, suitcase, carry-on, travel adapter, travel pillow, visa, passport photos, esim, tourist tax, seat reservation, airport lounge, locker\nkids care =18: diapers, diaper, nappies, wipes, baby wipes, wet wipes, nappy, baby wipes, baby food, baby formula, formula, pacifier, dummy, baby bottle, baby bottles, baby clothes, baby lotion, baby stuff, bib, bibs, baby\nkids =150: stroller, pram, pushchair, buggy, car seat, high chair, baby monitor, baby carrier, daycare, day care, childcare, nursery, kindergarten, preschool, babysitter, nanny, child support, summer camp, after school club, after-school club, playgroup, child minder, childminder\nkids fun =10: soft play, playground\nkids gifts =10: pocket money, allowance for the kids\ntoys kids fun gifts =22: toy, toys, lego, legos, doll, dolls, barbie, teddy, teddy bear, stuffed animal, playmobil, hot wheels, toy car, play-doh, play dough, action figure, nerf gun, kite, bubbles, water gun\npets =25: dog food, cat food, pet food, bird food, bird seed, fish food, goldfish, goldfish food, guppies, guppy, koi, aquarium pump, aquarium filter, water plants, guinea pig, guinea pigs, rabbit food, gerbil, terrarium, horseshoes, horseshoe, hamster food, cat litter, litter, kitty litter, dog treats, cat treats, treats, leash, dog lead, dog leash, collar, dog collar, dog toy, dog toys, cat toy, cat toys, poop bags, poo bags, dog bed, cat tree, scratching post, pet store, pet shop, hay, flea treatment, aquarium, fish tank, pet supplies, dog, cat, puppy, kitten, hamster, rabbit, horse feed, saddle, horse, farrier, hoof trimmer, birdcage\npets health =90: vet, vets, vet's, vet bill, vet visit, veterinarian, dog groomer, dog grooming, groomer, dog walker, dog sitter, dog training, dog school, kennel, kennels, cattery, pet insurance, pet sitter, dog tax, puppy school, worming tablets\nhealth care =14: medicine, medication, meds, prescription, prescriptions, painkillers, pain killers, aspirin, ibuprofen, paracetamol, tylenol, advil, cough syrup, cough drops, throat lozenges, nasal spray, nose spray, eye drops, band-aids, band aids, bandaids, plasters, bandage, bandages, vitamins, vitamin d, supplements, antibiotics, thermometer, cold medicine, allergy pills, hay fever tablets, antihistamines, pills, pharmacy, chemist, chemists, chemist's, first aid kit, pregnancy test, covid test, contact lens solution, ointment, earplugs, inhaler, magnesium\nhealth =80: doctor, doctors, doctor's, doctor's appointment, doctor visit, doctor's visit, gp, hospital, dentist, dentist's, dental, dental cleaning, teeth cleaning, filling at the dentist, crown, orthodontist, braces, copay, co-pay, co pay, therapy, therapist, physical therapy, physio, physiotherapy, physiotherapist, physiotherapist's, chiropractor, dermatologist, optician, optician's, opticians, optometrist, eye exam, eye test, contacts, contact lenses, x-ray, xray, mri, blood test, vaccination, vaccine, flu shot, flu jab, jab, surgery, urgent care, emergency room, ambulance, specialist, hearing aid, acupuncture, osteopath, checkup, check-up, psychologist, crutches, medical bill\nhealth =180: glasses, reading glasses, prescription glasses, new glasses\nsubs =13: subscription, streaming, music streaming, cloud storage, vpn, newspaper subscription, magazine subscription, app subscription, membership, patreon, onlyfans, twitch sub, web hosting, domain\nphone subs housing =25: phone bill, cell phone bill, mobile bill, phone plan, cell phone plan, mobile contract, phone contract, sim card, sim only, prepaid card, phone top up, phone credit, data plan, mobile data, cell phone\nsubs housing tech =40: internet, internet bill, wifi, wi-fi, broadband, cable tv, cable bill, landline\nhousing =900: rent, mortgage, mortgage payment, apartment, flat, security deposit, rental deposit, down payment\npower housing =80: electricity, electricity bill, electric bill, electric, power bill, gas bill, gas and electric, heating, heating bill, heating oil, utilities, utility bill, utility bills\nhousing =80: water bill, council tax, property tax, trash service, garbage collection, tv licence, tv license, service charge, hoa, hoa fee, hoa fees, ground rent, storage unit, moving van, movers, moving boxes, energy bill, bills, sewage, rubbish collection, home security\ninsurance housing =60: insurance, home insurance, house insurance, renters insurance, renter's insurance, contents insurance, life insurance, liability insurance, legal insurance\ninsurance health =120: health insurance, dental insurance, medical insurance\ngifts =30: gift, gifts, present, presents, birthday present, birthday presents, birthday gift, birthday gifts, christmas present, christmas presents, christmas gift, christmas gifts, wedding gift, wedding present, housewarming gift, baby shower gift, gift card, gift cards, gift voucher, voucher, secret santa, stocking stuffers, stocking fillers, leaving present, leaving gift, farewell gift, thank you gift, valentine's gift, mother's day gift, father's day gift, teacher's gift, souvenir, souvenirs, wedding registry\ngifts home =25: flowers, bouquet, bunch of flowers, roses, tulips, florist, florists, flower shop\ngifts =5: birthday card, birthday cards, greeting card, greeting cards, christmas card, christmas cards, gift wrap, wrapping paper, gift bag, postcard, postcards, thank you card\ngifts gov =25: donation, donations, donated, charity, church collection, church, red cross, fundraiser, gofundme, go fund me, homeless guy, homeless person, busker, tithe\nsmoke food fun =10: cigarettes, cigarette, pack of cigarettes, pack of smokes, smokes, cigs, fags, tobacco, rolling papers, rolling tobacco, filters, lighter, vape, vapes, vape juice, e-cigarette, cigar, cigars, hookah, shisha, weed, dispensary, snus, nicotine gum\npost office home =9: stamp, stamps, postage, parcel, package, shipping, shipping costs, post office, sending a package, sending a parcel, mailing a package, courier, returns postage\ngov housing =60: taxes, tax, income tax, tax return, tax advisor, accountant, lawyer, solicitor, attorney, notary, passport, passport renewal, id card, birth certificate, bank fee, bank fees, atm fee, atm fees, atm charge, credit card interest, loan interest, overdraft interest, account fee, overdraft fee, overdraft, atm fee, atm fees, late fee, admin fee, legal fees, interest charge, foreign transaction fee, application fee, court fee, library fine, union dues, credit card fee\nsavings =100: etf, etfs, stocks, shares, crypto, bitcoin, pension, retirement, 401k, ira, roth ira, isa, index fund, gold bar\nfood =11: bbq meat, barbecue meat, charcoal, sourdough, picnic, picnic food, vending machine, trail mix, protein bar, protein bars, energy drink, energy drinks\neat =6: delivery fee, delivery charge, corkage\nhome care =7: toilet cleaner, mouse trap, mouse traps, ant spray, bug spray, fly swatter, fly spray, moth balls, drain cleaner, limescale remover\ncare =30: wig, hair extensions, beard oil\nhealth =140: teeth whitening, filling, root canal, tooth extraction, dental work, retainer, mouth guard, orthodontist\nhealth =25: hospital tv, blood pressure monitor, heating pad\ncar fuel transit =60: roadside assistance, breakdown cover, breakdown service, antifreeze, jump leads, jumper cables, lease payment, car lease, truck stop, headlight bulb\ntravel transit fun =60: excess baggage, seat upgrade, seat reservation, interrail, coach ticket, coach tickets, city pass, travel visa\nfun =18: entrance fee, admission fee, audio guide, audioguide, safari, sunbed, sun lounger, darts, season pass, swimming pool ticket, petting zoo, corn maze, haunted house, wine tasting, brewery tour, cooking class, ghost tour\nsport fun =55: scuba diving, snorkeling, horse riding, riding lesson, sailing, kayak rental, bike tour, paddle board, archery\ntoys fun =25: chess set, playing cards, card game, binoculars\nsubs tech =30: roaming, prepaid sim, antivirus, microsoft office, dating app, domain name, web hosting\ntech =70: doorbell, video doorbell, sat nav, gps, smart plug, smart watch\nhome housing =90: pest control, exterminator, house key, estate agent, letting agent, storage unit, storage locker, skip hire\ngarden home =25: garden centre, garden center, hot tub chemicals, pool chemicals, weed killer, lawn seed, garden waste\nhousing gov =40: union fee, union dues, alimony, child support, student loan payment, loan payment, loan repayment\ngifts =5: tooth fairy\nincome =2200: salary, paycheck, pay check, wages, wage, payday, pay day, payroll, pension payment, my pay, pay came in, monthly pay\nincome =250: bonus, freelance, freelance work, side job, side gig, side hustle, commission, unemployment benefits, child benefit, housing benefit, social security, stipend, scholarship, dividends, dividend, royalties, overtime, tips from work, honorarium, babysitting money\n",!1)
v.$2("food =38: migros, denner, volg, carrefour, biedronka, zabka, \u017cabka, albert heijn, jumbo, mercadona, auchan, monoprix, franprix, billa, ica, esselunga, conad, delhaize, colruyt, tesco, tesco express, tesco extra, sainsbury's, sainsburys, sainsbury, asda, morrisons, waitrose, aldi, lidl, co-op, coop, the co-op, iceland, ocado, spar, budgens, londis, m&s food, m and s food, marks and spencer food, booths, costcutter, nisa, whole foods, trader joe's, trader joes, trader joe, kroger, safeway, publix, wegmans, albertsons, food lion, giant eagle, stop and shop, stop & shop, shoprite, shop rite, h-e-b, heb, heb grocery, meijer, hy-vee, hyvee, winn-dixie, winn dixie, piggly wiggly, sprouts, ralphs, vons, harris teeter, hannaford, winco, winco foods, food 4 less, save-a-lot, aldis, instacart, amazon fresh, fresh direct, gopuff, getir, gorillas, h mart, 99 ranch, loblaws, no frills, sobeys, metro grocery, woolworths, coles, woolies, iga, countdown, dunnes, supervalu, centra, rewe, edeka, penny, netto, kaufland, bjs wholesale, smart and final, grocery outlet, hellofresh, hello fresh, blue apron, gousto, farmfoods, hema, total wine, bevmo, majestic wine\nfood =9: seven_eleven, wawa, sheetz, circle k, quiktrip, buc-ee's, buc-ees, bucees, casey's, greggs bakery\nfood home clothes =75: walmart, wal-mart, target, costco, sam's club, sams club, kmart, big w, bj's\neat =7: starbucks, costa, costa coffee, caffe nero, cafe nero, caff\xe8 nero, nero, pret, pret a manger, dunkin, dunkin donuts, dunkin' donuts, dunkin', tim hortons, tim horton's, tims, peet's, peets, dutch bros, blue bottle, philz, caribou coffee, black sheep coffee, gail's, gails, greggs, krispy kreme, dairy queen, baskin robbins, ben and jerry's scoop shop, cold stone, jamba juice, jamba, einstein bagels, cinnabon, auntie anne's, auntie annes, insomnia cookies, crumbl\neat =14: mcdonald's, mcdonalds, mcdonald, mickey d's, maccies, mcd's, maccas, burger king, wendy's, wendys, kfc, popeyes, chick-fil-a, chick fil a, chickfila, taco bell, chipotle, qdoba, subway, jimmy john's, jimmy johns, jersey mike's, jersey mikes, five_guys, in-n-out, in n out, in and out burger, shake shack, whataburger, sonic, arby's, arbys, jack in the box, hardee's, hardees, carl's jr, carls jr, raising cane's, raising canes, wingstop, zaxby's, culver's, culvers, white castle, panda express, panera, panera bread, sweetgreen, cava, itsu, wasabi, leon, tortilla, burrito bowl, domino's, dominos, pizza hut, papa john's, papa johns, papa john, little caesars, little caesar's, pizza express, pizzaexpress, franco manca, wagamama, wagamamas, nando's, nandos, yo sushi, honest burgers, five below burger\neat =32: uber eats, ubereats, doordash, door dash, grubhub, grub hub, deliveroo, just eat, justeat, postmates, seamless, menulog, wolt, lieferando, foodora, olive garden, applebee's, applebees, chili's, ihop, denny's, dennys, waffle house, cracker barrel, cheesecake factory, the cheesecake factory, texas roadhouse, outback, outback steakhouse, red lobster, buffalo wild wings, bdubs, red robin, tgi fridays, tgi friday's, hooters, zizzi, prezzo, ask italian, bella italia, dishoom, toby carvery, harvester, wetherspoons, wetherspoon, spoons, wetherspoon's, benihana, pf chang's, pf changs, hard rock cafe, vapiano\ncare =22: boots, superdrug, cvs, walgreens, walgreen's, rite aid, duane reade, sephora, ulta, lush, bath and body works, bath & body works, the body shop, body shop, glossier, dm, rossmann, savers, space nk, dollar shave club, harry's, l'occitane, mac cosmetics\nclothes =50: h&m, h and m, h & m, hm, zara, primark, uniqlo, gap, the gap, old navy, forever_21, tk maxx, tkmaxx, tj maxx, tjmaxx, t.j. maxx, marshalls, ross, burlington, nordstrom, nordstrom rack, macy's, macys, bloomingdale's, kohl's, kohls, jcpenney, jc penney, banana republic, j crew, j. crew, urban outfitters, anthropologie, asos, shein, boohoo, next, new look, topshop, river island, marks and spencer, marks & spencer, m&s, m and s, matalan, peacocks, monki, cos, mango store, bershka, pull and bear, pull & bear, weekday, levi's, levis, lululemon, victoria's secret, victorias secret, abercrombie, hollister, american eagle, patagonia, north face, the north face, tommy hilfiger, ralph lauren, calvin klein, vinted, depop, poshmark, thredup, thrift store, thrift shop, charity shop, goodwill, second hand shop, carhartt, zalando, c&a, debenhams, john lewis fashion, burberry, gucci, prada, everlane, aritzia, zappos clothing\nshoes clothes =75: foot locker, footlocker, clarks, schuh, dr martens, doc martens, dsw, vans, converse, birkenstock, crocs, timberland, zappos, office shoes, famous footwear\nsport clothes fun =60: nike, adidas, puma, under armour, gymshark, decathlon, sports direct, jd sports, dick's sporting goods, dicks sporting goods, dick's, academy sports, rei, go outdoors, foot asylum, intersport\ntech =90: best buy, currys, curry's, apple store, the apple store, micro center, microcenter, newegg, gamestop electronics, mediamarkt, media markt, saturn, jb hi-fi, b and h, radio shack, samsung, dell, logitech, anker, belkin, bose, sonos\ngaming fun tech =45: gamestop, game stop, playstation store, xbox live, xbox game pass, game pass, playstation plus, ps plus, nintendo online, epic games, blizzard, riot games, nintendo eshop, eshop\nhome furniture =35: homegoods, home goods, home bargains, b&m, b and m, dunelm, wilko, the range, robert dyas, homebase, lakeland, container store, the container store, bed bath and beyond, bed bath & beyond, tiger, flying tiger, big lots, crate and barrel, crate & barrel, williams sonoma, sur la table, tupperware party\nhome food =12: dollar_tree, dollar_general, family_dollar, dollar_store, poundland, poundstretcher, poundworld, pound_shop, five_below, ninety-nine_cent_store, action, tedi\nfurniture home =90: ikea, wayfair, west elm, pottery barn, made.com, dfs, habitat, cb2, article furniture, ashley furniture, rooms to go, john lewis, oak furnitureland, sofology, maisons du monde, laura ashley, mattress firm, casper\ntools home garden =45: home depot, the home depot, lowe's, lowes, ace hardware, b&q, b and q, screwfix, toolstation, wickes, menards, harbor freight, true value, bunnings, hardware store, diy store, travis perkins, sherwin williams\ncrafts hobby fun =22: michaels, michael's, hobby lobby, joann, jo-ann, joann fabrics, hobbycraft, blick, the works\noffice school =22: staples store, office depot, office max, ryman, rymans, wh smith, whsmith, kinko's, fedex office, paperchase\nbooks fun school =18: barnes and noble, barnes & noble, waterstones, blackwell's, foyles, half price books, audible credit, thriftbooks\nfuel car transit =48: shell, bp, esso, exxon, exxonmobil, exxon mobil, mobil, chevron, texaco, sunoco, arco, valero, marathon, conoco, phillips 66, citgo, gulf, sinclair, speedway, love's, pilot, total energies, jet, aral, tesla supercharger, gridserve, instavolt, pod point, chargepoint, electrify america, electrify, ionity, evgo, murphy usa\ncar =60: autozone, auto zone, advance auto parts, advance auto, o'reilly, o'reilly's, oreilly auto parts, napa, pep boys, jiffy lube, midas, halfords, kwik fit, kwikfit, discount tire, firestone, goodyear, valvoline, safelite, carglass, autoglass, euro car parts, aaa, the aa, rac\ntransit =16: sbb, sncf, trenitalia, renfe, eurostar, uber, lyft, bolt, ola, free now, freenow, curb, via, waymo, addison lee, zipcar, lime, bird scooter, citi bike, citibike, santander bike, tfl, mta, bart, caltrain, amtrak, greyhound, megabus, flixbus, national express, trainline, the trainline, national rail, lner, gwr, avanti, eurostar, northern rail, scotrail, septa, wmata, metro north, lirr, nj transit, translink, stagecoach, first bus, arriva, gett, blablacar, deutsche bahn\ntravel transit fun =190: airbnb, cabin, air bnb, booking.com, booking dot com, expedia, hotels.com, vrbo, hostelworld, marriott, hilton, hyatt, holiday inn, best western, premier inn, travelodge, ibis, motel_6, super_8, days inn, hampton inn, four seasons, ryanair, easyjet, easy jet, british airways, jet2, wizz air, delta, united airlines, united, american airlines, southwest, southwest airlines, jetblue, jet blue, spirit airlines, frontier airlines, alaska airlines, lufthansa, air canada, qantas, emirates, klm, air france, hertz, enterprise, avis, budget rental, sixt, europcar, turo, kayak, skyscanner, tui, center parcs, butlins\nkids clothes =35: carter's, carters, oshkosh, buy buy baby, mothercare, mamas and papas, the children's place, gymboree\ntoys kids fun gifts =30: toys r us, smyths, smyths toys, the entertainer, hamleys, build-a-bear, build a bear, lego store, disney store\npets =40: petsmart, pet smart, petco, chewy, pets at home, petco grooming, barkbox, bark box, butternut box, pet supplies plus, jollyes, zooplus\nhealth =30: cvs pharmacy, walgreens pharmacy, boots pharmacy, lloyds pharmacy, specsavers, vision express, lenscrafters, warby parker, bupa, kaiser, kaiser permanente, cvs minute clinic, gnc, holland and barrett, holland & barrett, vitamin shoppe, betterhelp, better help, nhs, labcorp, quest diagnostics\nsubs fun =13: netflix, spotify, disney plus, disney+, disney, hulu, hbo, hbo max, max subscription, amazon prime, prime video, prime, prime membership, apple music, apple tv, apple tv plus, apple tv+, apple one, icloud, i cloud, icloud storage, google one, google storage, google drive, dropbox, youtube premium, youtube tv, youtube music, youtube, paramount plus, paramount+, peacock, espn plus, espn+, sling, crunchyroll, now tv, sky, dazn, audible, kindle unlimited, tidal, deezer, soundcloud, pandora, siriusxm, sirius xm, sirius, new york times, ny times, nyt, the times, wall street journal, washington post, the guardian, the economist, economist, substack, medium, chatgpt, chat gpt, claude, openai, midjourney, github, adobe, photoshop, creative cloud, microsoft 365, office 365, canva, notion, linkedin premium, tinder, bumble, hinge, duolingo, headspace, calm, strava, nordvpn, expressvpn, onepassword, twitch, britbox, starz, showtime, mubi, itunes, evernote, grammarly, zoom\nsport fun =38: planet fitness, puregym, pure gym, la fitness, equinox, orangetheory, orange theory, 24_hour_fitness, gold's gym, golds gym, anytime fitness, the gym group, david lloyd, virgin active, ymca, the y, lifetime fitness, crunch fitness, crunch, peloton, soulcycle, classpass, fitness first, mcfit\nphone subs housing =45: verizon, at&t, att, at and t, t-mobile, t mobile, tmobile, sprint, mint mobile, cricket wireless, cricket, metro pcs, boost mobile, google fi, visible, vodafone, o2, ee, three_mobile, giffgaff, giff gaff, sky mobile, tesco mobile, lebara, voxi, smarty, telstra, optus, rogers, bell canada\nsubs housing tech =55: comcast, xfinity, spectrum, cox, virgin media, bt, talktalk, talk talk, plusnet, hyperoptic, community fibre, fios, verizon fios, centurylink, directv, dish network\nhousing =90: british gas, octopus energy, octopus, edf, eon, e.on, scottish power, ovo, ovo energy, bulb, thames water, severn trent, con ed, coned, con edison, pg&e, pge, pg and e, duke energy, national grid, dominion energy, southern california edison, public storage, u-haul, uhaul, tv licensing\ninsurance car housing =95: geico, state farm, progressive, allstate, liberty mutual, farmers insurance, usaa, nationwide, direct line, aviva, admiral, churchill, axa, lemonade insurance, esurance, allianz\ninsurance health =150: blue cross, blue cross blue shield, aetna, cigna, united healthcare, humana\npost office home =12: ups, usps, fedex, fed ex, dhl, royal mail, evri, hermes, dpd, parcelforce, the ups store\ngifts gov =30: unicef, oxfam, salvation army, red cross, british heart foundation, cancer research, doctors without borders, wwf, greenpeace, save the children, wikipedia\ngifts =25: hallmark, card factory, clintons, moonpig, 1-800-flowers, interflora, bloom and wild, bloom & wild, etsy, yankee candle, not on the high street, funky pigeon, patch plants\nfun =16: amc, regal, regal cinemas, cineworld, odeon, vue, vue cinema, imax, cinemark, alamo drafthouse, everyman, dave and buster's, dave & buster's, dave and busters, topgolf, top golf, chuck e cheese, disneyland, disney world, legoland, six flags, universal studios, seaworld, alton towers, thorpe park, madame tussauds, national trust, tate modern, live nation, fandango, seatgeek, seat geek\nsavings =100: vanguard, fidelity, robinhood, charles schwab, schwab, coinbase, trading_212, etoro, trade republic, freetrade, hargreaves lansdown, moneybox, acorns, wealthfront, betterment, scalable capital\n? =30: amazon, ebay, e-bay, facebook marketplace, craigslist, gumtree, temu, aliexpress, ali express, wish, argos, paypal purchase, klarna, qvc, groupon, selfridges, harrods, john lewis partnership, department store, mall, shopping mall, shopping centre, shopping center, online, flea market, car boot sale, yard sale, garage sale, shopping, stuff, things, bits and pieces, bits and bobs, misc, miscellaneous\n",!0)
return w},
$S:z+28}
A.cvd.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
for(w=C.b.W(d).split("\n"),v=w.length,u=this.a,t=x.s,s=0;s<w.length;w.length===v||(0,B.p)(w),++s){r=w[s]
q=C.b.bJ(r,":")
p=C.b.N(r,0,q).split("=")
o=B.c([],t)
for(n=C.b.W(p[0]).split(" "),m=n.length,l=0;l<m;++l){k=n[l]
if(k!=="?")o.push(k)}j=new A.oC(o,B.cA(C.b.W(p[1])),e)
for(o=C.b.a5(r,q+1).split(","),n=o.length,l=0;l<n;++l){m=C.b.W(o[l])
if(m.length!==0)u.cH(m,new A.cvb(j))}}},
$S:412}
A.cvb.prototype={
$0(){return this.a},
$S:z+29}
A.cv4.prototype={
$2(d,e){return C.b.b6(" ",e).gt(0)+1>d?C.b.b6(" ",e).gt(0)+1:d},
$S:190};(function installTearOffs(){var w=a._static_1,v=a._instance_1u
w(A,"d9l","dSF",30)
w(A,"e8R","e6e",6)
v(A.FT.prototype,"gGJ","cP",23)
w(A,"e8T","e_J",6)
w(A,"e8S","e_H",31)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(B.iX,[A.cuy,A.cv_,A.cuF,A.cuY,A.cuW,A.cuX,A.cpB,A.cpG,A.cpL,A.cnK,A.cps,A.cpK,A.cv1,A.cv2,A.cv3,A.aF6,A.aFi,A.aFj,A.aFk,A.aF9,A.aFa,A.aFb,A.aFc,A.aFd,A.aFe,A.aFg,A.aFh,A.aFf,A.aF7,A.aF8,A.cv5,A.cv6,A.cv7,A.cv8,A.cv9,A.aFt,A.aFu,A.aFA,A.aFv,A.aFw,A.aFx,A.aFy,A.aFz,A.aFq,A.aFr,A.aFs,A.aFn,A.aFo,A.c1b,A.c19,A.c1a,A.c1c,A.c15,A.c16,A.c14,A.c12,A.c17,A.c18,A.c13,A.c1Y,A.c1Z,A.c1N,A.c1O,A.c1S,A.c1U,A.c_S,A.c_T,A.c20,A.c21,A.c22,A.c23,A.c24,A.bZJ,A.bZK,A.c0_,A.c_V,A.c_W,A.c_X,A.c_Y,A.c_Z,A.c0x,A.c0W,A.c0X,A.c0V,A.c10,A.c11,A.c0k,A.c0d,A.c0e,A.c0t,A.c0v,A.c_J,A.c_I,A.c_H,A.c_0,A.c_1,A.c_2,A.c_d,A.c_e,A.c_f,A.c_g,A.c_i,A.c__,A.c_h,A.c_j,A.c0K,A.c0L,A.c0M,A.c0N,A.bZN,A.bZO,A.bZP,A.bZR,A.bZS,A.c_U,A.c1p,A.c1q,A.c1r,A.c1e,A.c1f,A.c1n,A.c1o,A.c1h,A.c1i,A.c1j,A.c1k,A.c1l,A.c1m,A.c1d,A.bZZ,A.c_s,A.c_t,A.c_u,A.c_z,A.c_A,A.c_B,A.c_C,A.c_D,A.c1v,A.c1w,A.c0I,A.c1I,A.c1J,A.c1L,A.c1x,A.c1y,A.c1z,A.c1A,A.c1B,A.bCr,A.bBQ,A.bBR,A.bBT,A.bC5,A.bC6,A.bC7,A.bCi,A.bCj,A.bCk,A.bCl,A.bCm,A.bCn,A.bCo,A.bCp,A.bC8,A.bBO,A.bBs,A.bBt,A.bBu,A.bBE,A.bBF,A.bBG,A.bBH,A.bBI,A.bBJ,A.bBK,A.bC1,A.bC2,A.bEe,A.bEf,A.bEq,A.bEy,A.bEG,A.bEI,A.bEz,A.bEA,A.bEH,A.bEB,A.bEC,A.bED,A.bEE,A.bEg,A.bEh,A.bEi,A.bEj,A.bEk,A.bEl,A.bEm,A.bEn,A.bEo,A.bEp,A.bEr,A.bEs,A.bEt,A.bEu,A.bEv,A.bEw,A.bEx,A.bF9,A.bF_,A.bF0,A.bEZ,A.bF3,A.bF4,A.bEY,A.bEX,A.bEc,A.bDW,A.bDX,A.bDY,A.bE4,A.bE5,A.bE6,A.bE7,A.bE8,A.bEa,A.bEb,A.bDZ,A.bE_,A.bE0,A.bE1,A.bE2,A.bE3,A.bEJ,A.bEK,A.bEL,A.bEP,A.bEQ,A.bER,A.bES,A.bET,A.bEU,A.bEV,A.bEW,A.bEN,A.bEO,A.bFs,A.bFt,A.bFe,A.bFd,A.bFc,A.bFb,A.bFo,A.bFa,A.aGk,A.aGl,A.aGr,A.aGc,A.aGb,A.aGm,A.aGn,A.aGg,A.aGs,A.aGt,A.aGp,A.aGo,A.aGh,A.aGi,A.aGj,A.aG9,A.aGa,A.bR0,A.bU_,A.bTI,A.bUV,A.bUU,A.bU0,A.bU1,A.bU2,A.bU3,A.bU4,A.bU5,A.bU6,A.bUh,A.bUs,A.bUD,A.bUO,A.bUP,A.bUQ,A.bUR,A.bUS,A.bU7,A.bU8,A.bU9,A.bUa,A.bUb,A.bUc,A.bUd,A.bUe,A.bUf,A.bUg,A.bUi,A.bUj,A.bUk,A.bUl,A.bUm,A.bUn,A.bUo,A.bUp,A.bUq,A.bUr,A.bUt,A.bUu,A.bUv,A.bUw,A.bUx,A.bUy,A.bUz,A.bUA,A.bUB,A.bUC,A.bUE,A.bUF,A.bUG,A.bUH,A.bUI,A.bUJ,A.bUK,A.bUL,A.bUM,A.bUN,A.bTY,A.bTJ,A.bTK,A.bTL,A.bTN,A.bTO,A.bTP,A.bTQ,A.bTV,A.bTW,A.bTR,A.bTS,A.bTT,A.bTU,A.bVA,A.bVJ,A.bVK,A.bV_,A.bVl,A.bV2,A.bV3,A.bVd,A.bV0,A.bVe,A.bVf,A.bVg,A.bVh,A.bVi,A.bVj,A.bVm,A.bVk,A.bV5,A.bV6,A.bV7,A.bV8,A.bV9,A.bVa,A.bVb,A.bVc,A.bVO,A.bVP,A.bVM,A.bVN,A.bVF,A.bVG,A.bVH,A.bVI,A.bVo,A.bVp,A.bVq,A.bVB,A.bVC,A.bVD,A.bVE,A.bVy,A.bVz,A.bVx,A.bVw,A.bVs,A.bVr,A.bVv,A.bVt,A.bVu,A.c3J,A.c3K,A.c2M,A.c2N,A.c2O,A.c2Z,A.c39,A.c3k,A.c3v,A.c3E,A.c3F,A.c3G,A.c3H,A.c2P,A.c2Q,A.c2R,A.c2S,A.c2T,A.c2U,A.c2V,A.c2W,A.c2X,A.c2Y,A.c3_,A.c30,A.c31,A.c32,A.c33,A.c34,A.c35,A.c36,A.c37,A.c38,A.c3a,A.c3b,A.c3c,A.c3d,A.c3e,A.c3f,A.c3g,A.c3h,A.c3i,A.c3j,A.c3l,A.c3m,A.c3n,A.c3o,A.c3p,A.c3q,A.c2L,A.c3r,A.c3s,A.c3t,A.c3u,A.c3w,A.c3x,A.c3y,A.c3z,A.c3A,A.c3B,A.c3C,A.c3D,A.c3I,A.aGw,A.aGH,A.aGI,A.aHt,A.aHu,A.aHv,A.aH6,A.aH8,A.aH9,A.aH7,A.aHa,A.aGK,A.aGL,A.aGM,A.aGN,A.aGO,A.aHc,A.aHp,A.aHd,A.aHe,A.aHq,A.aHr,A.aHs,A.aHh,A.aHi,A.aHj,A.aHl,A.aHb,A.aHm,A.aHn,A.aGx,A.aGy,A.aGz,A.aGA,A.aGB,A.aGC,A.aGD,A.aGE,A.aGF,A.aGG,A.aGv,A.aGQ,A.aGR,A.aGS,A.aGY,A.aGZ,A.aH_,A.aH0,A.aH1,A.aGP,A.aH2,A.aH3,A.aH4,A.aGT,A.aGU,A.aGV,A.aGW,A.aGX,A.cva,A.aE1,A.aE_,A.cvf,A.csU,A.csF,A.csO,A.csE])
w(B.lI,[A.cuZ,A.cuz,A.cuA,A.cuB,A.cuM,A.cuP,A.cuQ,A.cuR,A.cuS,A.cuT,A.cuU,A.cuV,A.cuC,A.cuD,A.cuE,A.cuG,A.cuH,A.cuI,A.cuJ,A.cuK,A.cuL,A.cuN,A.cuO,A.cpR,A.cnX,A.cnY,A.cnZ,A.co9,A.cok,A.cov,A.coG,A.coR,A.cp1,A.cpc,A.cpm,A.co_,A.cnJ,A.co0,A.co1,A.cnI,A.cpn,A.co2,A.co3,A.co4,A.aFm,A.aFp,A.c1V,A.c01,A.c02,A.c03,A.c05,A.c06,A.c07,A.c08,A.c0z,A.c0Y,A.c0Z,A.c1_,A.c0l,A.c0m,A.c0g,A.c0i,A.c0j,A.c0n,A.c0o,A.c0p,A.c_K,A.c_L,A.c_M,A.c_N,A.c1g,A.bBP,A.bBS,A.bBU,A.bEd,A.bEF,A.bF1,A.bF2,A.bF5,A.bF6,A.bF7,A.bF8,A.bE9,A.bEM,A.bFr,A.bFf,A.bFg,A.bFh,A.bFj,A.bFk,A.bFl,A.bFm,A.bFn,A.bFp,A.bFq,A.bFi,A.aGf,A.aGd,A.aGq,A.bUT,A.bTZ,A.bTX,A.bTM,A.bVL,A.bV4,A.bV1,A.aGJ,A.aH5,A.aHk,A.aHo,A.aHf,A.aHg,A.aE0,A.cve,A.cvd,A.cv4])
w(B.at,[A.pW,A.Dv,A.aF5,A.aFl,A.apD,A.kp,A.z_,A.c2K,A.bt,A.pU,A.oC])
w(B.nD,[A.ciU,A.aGe,A.bVn,A.crG,A.crF,A.cvc,A.cvb])
v(A.FT,E.q7)
v(A.NZ,E.p5)
v(A.rR,B.z1)})()
B.wl(b.typeUniverse,JSON.parse('{"FT":{"q7":[]},"NZ":{"p5":[]}}'))
var y={c:"[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))"}
var x=(function rtii(){var w=B.a6
return{w:w("X<i,i>"),I:w("X<i,l>"),M:w("ab<i>"),F:w("bt"),e:w("oC"),U:w("G<bt>"),k:w("G<pW>"),g:w("G<z<bt>>"),R:w("G<aK>"),O:w("G<cd>"),l:w("G<+(d7,i)>"),o:w("G<+(i,cd)>"),m:w("G<+(i,l)>"),c:w("G<+(w,z<l>)>"),f:w("G<+(l,i)>"),A:w("G<+(l,l,aK)>"),s:w("G<i>"),u:w("G<r>"),t:w("G<l>"),q:w("G<i?>"),B:w("q7"),v:w("bH<i,w6>"),C:w("au<i,i>"),X:w("hU<i>"),a:w("aK"),d:w("cx"),N:w("i"),i:w("n<aK>"),p:w("n<cd>"),D:w("id<i>"),V:w("w"),S:w("l"),T:w("i?"),H:w("eg")}})();(function constants(){var w=a.makeConstList
D.aj=new A.rR(0,"word")
D.ak8=new A.bt(D.aj,"","same_category",0,null,!1,!1,0,null,!1,null,!1)
D.bU=new A.rR(2,"sep")
D.F3=new A.bt(D.bU,",",",",0,null,!1,!1,0,null,!1,null,!1)
D.uy=new A.bt(D.aj,"the","the",0,null,!1,!1,0,null,!1,null,!1)
D.F4=new A.bt(D.aj,"two","two",0,null,!1,!1,0,null,!1,null,!1)
D.aka=new A.bt(D.aj,"that","that",0,null,!1,!1,0,null,!1,null,!1)
D.fh=new A.rR(3,"fix")
D.akb=new A.bt(D.fh,"not","!!",0,null,!1,!1,0,null,!1,null,!1)
D.F5=new A.bt(D.aj,"one","one",0,null,!1,!1,0,null,!1,null,!1)
D.akc=new A.bt(D.aj,"everything","everything",0,null,!1,!1,0,null,!1,null,!1)
D.F6=new A.bt(D.aj,"except","except",0,null,!1,!1,0,null,!1,null,!1)
D.akd=new A.bt(D.aj,"of","of",0,null,!1,!1,0,null,!1,null,!1)
D.Z=new A.rR(1,"num")
D.dO=new A.rR(4,"date")
D.iF=new A.rR(5,"rhythm")
D.xP=new A.rR(6,"pot")
D.dP=new A.rR(7,"cat")
D.cLa=w(["konto","giro","account","checking","current account","bank"],x.s)
D.cID=w(["checking account","checkings account","checking","checkings","chequing account","chequing","current account","bank account","main account","normal account","regular account","debit card","debit","bank","the bank","account","current"],x.s)
D.esi=new B.aP("account_balance_rounded",D.cLa,D.cID)
D.cXr=w(["bargeld","bar","cash","wallet"],x.s)
D.cA5=w(["cash","wallet","cash wallet","in hand"],x.s)
D.et9=new B.aP("mdi_cash",D.cXr,D.cA5)
D.cZD=w(["tagesgeld","spar","saving","rainy","notgroschen"],x.s)
D.cQq=w(["savings account","saving account","saving accounts","savings","savings pot","saving","my savings","high yield savings","high-yield savings","high yield savings account"],x.s)
D.esJ=new B.aP("",D.cZD,D.cQq)
D.cX6=w(["paypal","pay pal","paypal account","pay pal account"],x.s)
D.esb=new B.aP("",K.m8,D.cX6)
D.cxk=w(["kredit","credit","visa","mastercard","amex"],x.s)
D.csL=w(["credit card","credit","visa","visa card","mastercard","amex","american express"],x.s)
D.esF=new B.aP("",D.cxk,D.csL)
D.daz=w(["depot","broker","stock","aktien","invest","trade","etf"],x.s)
D.cS8=w(["brokerage account","brokerage","broker","investment account","investments","stocks","portfolio","stock account","depot","investing account"],x.s)
D.esR=new B.aP("",D.daz,D.cS8)
D.cxz=w([D.esi,D.et9,D.esJ,D.esb,D.esF,D.esR],B.a6("G<+(i,z<i>,z<i>)>"))
D.ak9=new A.bt(D.aj,"last","last",0,null,!1,!1,0,null,!1,null,!1)
D.cFz=w([D.uy,D.ak9,D.F4],x.U)
D.ch=w([],x.U)
D.NR=w(["first","second","third","fourth"],x.s)
D.ake=new A.bt(D.aj,"both","both",0,null,!1,!1,0,null,!1,null,!1)
D.da9=w([D.ake],x.U)
D.dI0={half:0,third:1,quarter:2,fifth:3}
D.kn=new B.X(D.dI0,[2,3,4,5],x.I)
D.dKN={"wall?[\\s-]mart|wal[\\s-]mart|wallmart|warm\\s?art|all\\s?mart":0,"trader\\s+(?:joes|jose|joe|jo's|joseph)|trade\\s+or\\s+joe'?s|traitor\\s+joe'?s":1,"cost\\s?co|costa\\s+co|cosco|cost\\s+go":2,"star\\s+(?:bucks|bux|box|books)|starbux|starbacks":3,"(?:mc|mac|mick|make)\\s+(?:donald'?s?|donnells?)|macdonald'?s?|mick\\s?d'?s":4,"wall?\\s+(?:greens?|grins?)|walgreen|wallgreens":5,"tess?\\s+co|tescos|test\\s+co|tesko":6,"al\\s?di|all\\s+d|all\\s+dee|aldy|old\\s+e|oldie|audi\\s+store":7,"sains?\\s+(?:berr?y'?s?|berries|burys?)|sainsberr?ys?|sands?\\s?burys?":8,"net\\s?(?:flicks|flix|fix|flex)(?<!netflix)":9,"spot\\s+(?:if\\s+(?:i|y|eye)|a\\s+fy|ify|of\\s+i|fi)|sporty\\s?fy|spotifi":10,"(?:i|eye|ai)\\s+(?:key\\s?a|kea|kia|kiya)|ik[iy]ea?|ikeya|akia":11,"home\\s+(?:depo|deepo|dee\\s?po|deport)|homedepot":12,"chick[\\s-]?(?:fill?[ae]t?|fil|full|flay|for\\s+lay|phil)(?:[\\s-](?:a|et|la|lay))?|chic\\s+fil\\s+a":13,"chip\\s?(?:oatley|oltay|poultry|ole?y|otle)|chipoltay|chipolte|chi\\s?potle(?<!chipotle)":14,"five\\s+(?:guise|gize|guy|guides)|5\\s+guys":15,"dunk\\s+in(?:'?\\s+donuts)?|duncan(?:\\s+donuts)":16,"whole\\s+food|hole\\s+foods?|wholefoods":17,"tee?\\s?j\\s?ma(?:x|xx|cks)|tj\\s+max":18,"best\\s+(?:by|bye)":19,"safe\\s+way":20,"(?:pub\\s?licks|public\\s?s|pub\\s+lix)":21,"weg\\s?(?:mens|man)s?(?<!wegmans)":22,"door\\s+(?:dash|dashed)":23,"(?:deliver|deliber)\\s+roo|delivery\\s?roo":24,"(?:pre\\s?mark|prime\\s?ark|pry\\s?mark)":25,"(?:h|age)\\s+(?:and|n|&)\\s+m":26,"wait\\s+rose|weight\\s?rose":27,"more(?:is|\\s+is)\\s?ons?|morrison|morisons":28,"greg'?s|gregs|greggs'":29,"(?:c|see)\\s+v\\s+s":30,"cofee|coffe|coffie|cofffee|kofi":31,"restaraunt|restaurante?|resturant|restarant":32,"grocerys|grocerie|grossery|groseries":33,"a\\.\\s?t\\.\\s?m\\.?|a\\s+t\\s+m":34}
D.dA9=new B.X(D.dKN,["Walmart","Trader Joe's","Costco","Starbucks","McDonald's","Walgreens","Tesco","Aldi","Sainsbury's","Netflix","Spotify","IKEA","Home Depot","Chick-fil-A","Chipotle","Five Guys","Dunkin","Whole Foods","TJ Maxx","Best Buy","Safeway","Publix","Wegmans","DoorDash","Deliveroo","Primark","H&M","Waitrose","Morrisons","Greggs","CVS","coffee","restaurant","groceries","ATM"],x.w)
D.dHf={zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19}
D.fo=new B.X(D.dHf,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19],x.I)
D.dJ1={"(?:7|seven)[\\s-]*(?:11|eleven)":0,"(?:5|five)\\s+guys?":1,"(?:5|five)\\s+below":2,"forever\\s+(?:21|twenty[\\s-]*one)":3,"motel\\s+(?:6|six)":4,"super\\s+(?:8|eight)":5,"(?:24|twenty[\\s-]*four)\\s+hour\\s+fitness":6,"trading\\s+(?:212|two\\s+one\\s+two)":7,"dollar\\s+tree":8,"dollar\\s+general":9,"family\\s+dollar":10,"dollar\\s+(?:store|shop)":11,"(?:pound|\xa31|1\\s+pound|one\\s+pound|euro)\\s+shop":12,"(?:99|ninety[\\s-]*nine)\\s*(?:cents?|p)?\\s+(?:only\\s+)?stores?":13,"(?:3|three)\\s+mobile":14,"(?:7|seven)[\\s-]*up":15,"wd[\\s-]*(?:40|forty)":16,"1[\\s-]?password|one\\s?password":17,"o\\s?two(?=\\s+(?:bill|contract|phone))":18,"401\\s?\\(?k\\)?|four\\s+oh\\s+one\\s?k":19,"(?:microsoft|office)\\s+(?:365|three\\s+sixty[\\s-]*five)":20,"(?:six|6)[\\s-]?pack":21,"(?:1|one)[\\s-]?way\\s+ticket":22}
D.dAT=new B.X(D.dJ1,["Seven_Eleven","Five_Guys","Five_Below","Forever_21","Motel_6","Super_8","24_Hour_Fitness","Trading_212","Dollar_Tree","Dollar_General","Family_Dollar","Dollar_Store","Pound_Shop","Ninety-Nine_Cent_Store","Three_Mobile","soda","tools","OnePassword","O2","pension","subscription","case of beer","train ticket"],x.w)
D.dLf={january:0,february:1,march:2,april:3,may:4,june:5,july:6,august:7,september:8,october:9,november:10,december:11,jan:12,feb:13,mar:14,apr:15,jun:16,jul:17,aug:18,sept:19,sep:20,oct:21,nov:22,dec:23}
D.h7=new B.X(D.dLf,[1,2,3,4,5,6,7,8,9,10,11,12,1,2,3,4,6,7,8,9,9,10,11,12],x.I)
D.dHa={twenty:0,thirty:1,forty:2,fourty:3,fifty:4,sixty:5,seventy:6,eighty:7,ninety:8}
D.yT=new B.X(D.dHa,[20,30,40,40,50,60,70,80,90],x.I)
D.dKB={two:0,three:1}
D.dBa=new B.X(D.dKB,[2,3],x.I)
D.dH5={ten:0,fifteen:1,twenty:2,thirty:3,forty:4,fifty:5,tenner:6,fiver:7,hundred:8}
D.dCF=new B.X(D.dH5,[10,15,20,30,40,50,10,5,100],x.I)
D.dJv={one:0,a:1,an:2,"couple of":3,"a couple of":4,other:5,second:6,third:7,fourth:8,few:9}
D.VN=new B.X(D.dJv,[1,1,1,2,2,2,2,3,4,3],x.I)
D.dGg={"little|lid\\s?ll?|leedle|lidel|lyddle":0,"tar\\s+get|targets":1,shall:2,"subs?\\s+way":3,"as\\s+the\\s+(?=\\$?\\d)|as\\s+da|azda":4}
D.dD4=new B.X(D.dGg,["Lidl","Target","Shell","Subway","Asda"],x.w)
D.dJI={two:0,three:1,four:2,five:3,six:4,seven:5,eight:6,nine:7,ten:8,twelve:9}
D.VU=new B.X(D.dJI,[2,3,4,5,6,7,8,9,10,12],x.I)
D.dHs={dollars:0,dollar:1,"us dollars":2,"american dollars":3,usd:4,pounds:5,pound:6,quid:7,gbp:8,euros:9,euro:10,eur:11}
D.yY=new B.X(D.dHs,["dollar","dollar","USD","USD","USD","GBP","GBP","GBP","GBP","EUR","EUR","EUR"],x.w)
D.dFK={monday:0,tuesday:1,wednesday:2,thursday:3,friday:4,saturday:5,sunday:6}
D.ks=new B.X(D.dFK,[1,2,3,4,5,6,7],x.I)
D.dGb={one:0,two:1,three:2,four:3,five:4,six:5,seven:6,eight:7,nine:8,ten:9,eleven:10,twelve:11,thirteen:12,fourteen:13,fifteen:14,sixteen:15,seventeen:16,eighteen:17,nineteen:18,twenty:19,thirty:20,forty:21,fifty:22,sixty:23,seventy:24,eighty:25,ninety:26}
D.q6=new B.X(D.dGb,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,30,40,50,60,70,80,90],x.I)
D.dKb={h:0,t:1,q:2,fo:3,fi:4}
D.W_=new B.X(D.dKb,[2,3,4,4,5],x.I)
D.dHI={"(?:every|each) quarter|quarterly|(?:a|per) quarter":0,"(?:every|each) half year|half[ -]yearly|twice a year|semi-?annually":1,"(?:every|each) fortnight|fortnightly|biweekly|bi-weekly|a fortnight":2,"(?:every|each)(?: single)? month|monthly|(?:once )?(?:a|per) month(?! ago)":3,"(?:every|each)(?: single)? week|weekly(?! (?:shop|shopping|groceries))|(?:once )?(?:a|per) week(?! ago)":4,"(?:every|each)(?: single)? day|daily|(?:a|per) day(?! (?:ago|trip|pass|out))":5,"(?:every|each)(?: single)? year|yearly|annually|annual|(?:once )?(?:a|per) year(?! ago)":6,"(?:as |by |via |it's |that's )?(?:a |my )?(?:recurring|standing order|direct debit|repeating|fixed (?:cost|expense|payment)|regular (?:cost|expense|payment|bill))(?: (?:one|expense|cost|payment|bill|thing))?|on repeat":7}
D.dDs=new B.X(D.dHI,[G.kM,G.kN,G.kL,G.f0,G.kK,G.kJ,G.kO,G.f0],B.a6("X<i,+(e_,l)>"))
D.dHb={first:0,second:1,third:2,fourth:3,fifth:4,sixth:5,seventh:6,eighth:7,ninth:8,tenth:9,eleventh:10,twelfth:11,thirteenth:12,fourteenth:13,fifteenth:14,sixteenth:15,seventeenth:16,eighteenth:17,nineteenth:18,twentieth:19,thirtieth:20}
D.W2=new B.X(D.dHb,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,30],x.I)
D.dIM={two:0,three:1,four:2}
D.dDD=new B.X(D.dIM,[2,3,4],x.I)
D.dWS=new B.d("every month","")
D.dWZ=new B.d("(?:i )?(?:gave|handed) (?:them |him |her )?(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","note")
D.e1L=new B.d("(?:(?:i )?paid with |(?:i )?gave (?:them )?)(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: note| bill)?[\\s,]+(?:(?:and|got|with)\\W+)*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:back|change|in change)","note")
D.e3F=new B.d("(?:with |minus |less )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:from|by|paid by) (?:my )?(?!(?:me|savings|cash|the|checking|paypal)\\b)[a-z]+","minus")
D.e3N=new B.d("(?:were|down from|normally|usually) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: before)?","was")
D.e58=new B.d("(?:the )?change from (?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) was (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)","note")
D.e5R=new B.d("(?:for (?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us[\\s,]+)?(?:(?:so|that is) )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:a head|per head|a person|per person|apiece)","part")
D.e6e=new B.d("of which (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is|were) (?:for )?[a-z]+(?:'s|\u2019s)","minus")
D.e99=new B.d("divided by (?<k>\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)","div")
D.eao=new B.d("(?:(?:was|got|it was) )?(?:marked down|reduced|knocked down|cut|discounted) to (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","part")
D.ed8=new B.d("(?:i'm|i am|i) (?:(?:only|just) )?(?:paying|pay|paid|covering|cover|covered) (?:a |one )?(?<f>half|third|quarter|fifth)(?: of (?:it|that))?","frac")
D.edd=new B.d("(?:with|minus|less|using) (?:a |my |the )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:voucher|coupon|gift card|discount|rebate)","minus")
D.ee6=new B.d("(?:my )?[a-z]+ (?:gives|gave|pays|paid|is giving|will give|owes) me (?:back )?half(?: (?:back|of (?:it|that)))?","half")
D.eea=new B.d("(?:of which )?(?!(?:it|that|he|she)\\b)[a-z]+(?:'s|\u2019s) (?:was|is|part was|part is|share was|half was) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","minus")
D.efN=new B.d("(?:(?:with|minus|and got|got) )?(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) off","minus")
D.eg7=new B.d("(?:i'm|i am|i) (?:(?:only|just) )?(?:paying|pay|covering|cover)(?: (?:only|just))? (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: of (?:it|that))?","part")
D.egP=new B.d("between (?<k>\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?","div")
D.ehu=new B.d("(?:i |we )?(?:only kept|kept only) the (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) [a-z ]+","part")
D.el1=new B.d("(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us[\\s,]+(?:(?:so|that is) )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) each","part")
D.eq7=new B.d("(?:for (?:two|both)(?: of us)?[\\s,]+)?my half","half")
D.er7=new B.d("[a-z]+ (?:pays|paid|is paying|covers|covered) (?:his|her|their)(?: own)? (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:himself|herself|themselves|of it|of that))?","minus")
D.dJc={"":0,and:1,my:2,the:3}
D.ey3=new B.ab(D.dJc,4,x.M)
D.dKk={it:0,that:1,this:2,one:3,first:4,second:5}
D.ey6=new B.ab(D.dKk,6,x.M)
D.dJq={one:0,ones:1,other:2,first:3,second:4,third:5,last:6,both:7,cheaper:8,bigger:9,smaller:10,with:11,about:12,from:13}
D.eyc=new B.ab(D.dJq,14,B.a6("ab<at?>"))
D.dKq={savings:0,gov:1}
D.eyw=new B.ab(D.dKq,2,x.M)
D.dHr={subscription:0,membership:1,ticket:2,tickets:3,app:4,bill:5,game:6,games:7,class:8,classes:9,package:10}
D.eyF=new B.ab(D.dHr,11,x.M)
D.dHD={subs:0,insurance:1,phone:2,transit:3,travel:4,housing:5,sport:6}
D.ezn=new B.ab(D.dHD,7,x.M)
D.dH1={tank:0,top:1,fine:2,club:3,show:4,lock:5,paint:6,iron:7,fan:8,pot:9,bin:10,ring:11,watch:12,tie:13,suit:14,dip:15,ice:16,max:17,bolt:18,next:19,gap:20,boots:21,target:22,via:23,ola:24,curb:25,stuff:26,things:27,calm:28,medium:29,action:30,wish:31,crown:32,filling:33,pay:34}
D.ezy=new B.ab(D.dH1,35,x.M)
D.ezU=new B.eE([5,10,20,50,100,200],B.a6("eE<l>"))
D.dGJ={says:0,said:1,thinks:2,remembers:3}
D.eAw=new B.ab(D.dGJ,4,x.M)
D.dGl={trip:0,holiday:1,vacation:2,car:3,bar:4,ate:5,market:6,ticket:7,tickets:8,baby:9,dog:10,cat:11,flat:12,apartment:13,game:14,nails:15,phone:16,garden:17,table:18,bag:19,copies:20,printing:21,tank:22,gardening:23,horse:24,show:25,club:26,course:27,class:28,meal:29}
D.eAD=new B.ab(D.dGl,30,x.M)
D.dKU={cash:0,paypal:1,savings:2}
D.eAK=new B.ab(D.dKU,3,x.M)
D.dKo={since:0,until:1,till:2,from:3,starting:4,starts:5,ends:6,ending:7,runs:8,cancelled:9,canceled:10}
D.eAR=new B.ab(D.dKo,11,x.M)})();(function staticFields(){$.e4U=B.D(x.N,B.a6("oC?"))
$.d9j=!1
$.w9=!1
$.cS2=!1
$.d5Q=B.D(x.N,B.a6("d7"))
$.dSW=B.aH(["subs","housing","power","insurance","phone"],x.N)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"eQR","awz",()=>{var v=D.h7.gcj()
return"(?:"+v.a9(v,"|")+")"})
w($,"eQr","dHv",()=>{var v,u,t,s=B.c([],B.a6("G<bz<i,oC>>"))
for(v=$.EB().gdr(),v=v.gH(v);v.k();){u=v.gu()
t=u.a
if(t.length>=6&&!C.b.j(t," "))s.push(u)}return s})
w($,"eNv","cNx",()=>{var v=B.a6("G<Dv>")
return B.bx(["pets",B.c([A.ne("Dog","dogs?|puppy|hunde?","dog|puppy|leash|kennel|poop bag|poo bag"),A.ne("Cat","cats?|kitten|katzen?","cat |cat$|kitten|kitty|litter|cattery|scratching"),A.ne("Horse","horses?|riding|pferde?","horse|farrier|hoof|saddle|hay"),A.ne("Birds","birds?|v\xf6gel","bird"),A.ne("Aquarium","fish|fishes|aquari[a-z]*|fish ?tank|fische|terrari[a-z]*","fish|goldfish|guppy|guppies|koi|aquari|terrari|water plants?"),A.ne("Small pets","small (?:pets|animals)|hamsters?|rabbits?|bunny|bunnies|guinea pigs?","hamster|rabbit|bunny|guinea pig|gerbil|hay")],v),"car",B.c([A.ne("Car","car|vehicle|auto","car|tire|tyre|mechanic|garage|oil change|brake|mot|wiper|toll|parking|fine|speeding|driving"),A.ne("Bike","bike|bicycle|cycling|fahrrad","bike|bicycle|inner tube|helmet"),A.ne("Motorbike","motorbike|motorcycle|motorrad","motorbike|motorcycle"),A.ne("Parking","parking|parken","park")],v),"transit",B.c([A.ne("Bus & train","bus|train|trains|metro|subway|bahn","bus|train|subway|metro|tube|tram|rail|oyster|pass"),A.ne("Taxi","taxis?|uber|cabs?","taxi|cab|uber|lyft|bolt|ride")],v),"health",B.c([A.ne("Dentist","dentist|teeth|dental|zahnarzt","dent|teeth|braces|crown|filling|orthodon"),A.ne("Doctor","doctors?|arzt","doctor|gp|specialist|dermat|hospital|physio|therap|surgery|checkup"),A.ne("Pharmacy","pharmacy|medicine|medication|apotheke","medic|meds|pharm|chemist|pill|prescription|painkiller|vitamin|aspirin|ibuprofen")],v)],x.N,B.a6("z<Dv>"))})
w($,"eKf","dCa",()=>{var v,u,t=B.c([],x.l)
for(v=D.dA9.gdr(),v=v.gH(v);v.k();){u=v.gu()
t.push(new B.d(B.b("(?<![\\w'])(?:"+u.a+")(?![\\w'])",!1,!1),u.b))}return t})
w($,"eTt","dK9",()=>{var v,u,t=B.c([],x.l)
for(v=D.dD4.gdr(),v=v.gH(v);v.k();){u=v.gu()
t.push(new B.d(B.b("(^\\W*|\\b(?:at|from|to|in|and|then)\\s+)(?:"+u.a+")(?=\\s+(?:(?:was|for|it was|spent)\\s+)?[$\xa3\u20ac]?\\d)",!1,!1),u.b))}return t})
w($,"eV6","dLB",()=>B.b("(\\b(?:on|from|since|dated|date) (?:the )?)?(?<![\\d.,/])(\\d{1,2})/(\\d{1,2})(?:/(?:20)?(\\d\\d))?(?![\\d/])",!1,!1))
w($,"eWP","dNa",()=>B.b("\\b(?:(tooth) (paste|brush(?:es)?)|(sun) (screen|glasses)|(key) (boards?)|(back) (packs?)|(under) (wear)|(mouth) (wash)|(wash) (cloths?)|(sand) (wich(?:es)?)|(smooth) (ies?)|(break) (fast)|(head) (sets?|phones)|(air) (fare)|(skate|snow|white) (boards?)|(motor|bi) (cycles?)|(drug) (stores?)|(house) (plants?)|(note) (books?)|(super) (markets?)|(den) (tists?)|(super) (glue)|(phar) (macy)|(ham|cheese) (burgers?)|(pan) (cakes?)|(lap) (tops?)|(sweat) (shirts?|pants)|(dish) (washers?))\\b(?!\\s+off)",!1,!1))
w($,"eL3","dCV",()=>B.b("(?<![\\w-])(?<!(?:\\b(?:a|an|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|the|few|couple|couple of|several|many|half|[a-z]+teen|[a-z]+ty)|\\d)[ -])hundred(?![\\w-])(?! percent| ?%| times)",!1,!1))
w($,"eOl","dFM",()=>B.b("(?<![\\d.,])([1-9]\\d{0,2})\\.(\\d{3})(?![\\d.,])(?! (?:a|per|the) )",!0,!1))
w($,"eRt","dIi",()=>B.b("(?<![\\w.,])\\.(\\d\\d)(?![\\d.])",!0,!1))
w($,"eS1","dIO",()=>B.b("(?<![\\d.,])(\\d{1,3}) (?:oh|o) ([1-9])(?![\\d.,])",!1,!1))
w($,"eek","avV",()=>{var v,u,t,s="CHF",r=x.N
r=B.D(r,r)
for(v=$.cYY().gdr().gH(0);v.k();){u=v.gu()
t=u.a
if(!$.avW().ab(t)&&!D.yY.ab(t)&&t!=="bucks")r.n(0,t,u.b)}r.n(0,"franc",s)
r.n(0,"swiss franc",s)
r.n(0,"swiss franks",s)
r.n(0,"franken",s)
r.n(0,"zlotties","PLN")
r.n(0,"z\u0142","PLN")
r.n(0,"korunas","CZK")
r.n(0,"koruny","CZK")
r.n(0,"k\u010d","CZK")
r.n(0,"norwegian kroner","NOK")
r.n(0,"swedish kroner","SEK")
r.n(0,"kronor","SEK")
r.n(0,"krona","SEK")
r.n(0,"crowns","kr")
r.n(0,"kr","kr")
return r})
w($,"eeo","avW",()=>{var v,u,t,s=x.N
s=B.D(s,s)
for(v=$.cYY().gdr().gH(0);v.k();){u=v.gu()
t=u.a
if(C.b.j(t,B.b("[$\xa3\u20ac\xa5\u20a9\u20ba\u20b9\u20aa\u20b1]",!0,!1)))s.n(0,t,u.b)}return s})
w($,"eeg","avU",()=>{var v=B.d1q(D.yY.gcj(),!0,x.N)
C.c.C(v,$.avV().gcj())
return A.cOU(v)})
w($,"een","cUN",()=>A.xc("(?<![a-z])("+A.cOU($.avW().gcj())+")\\s?(\\d[\\d,]*(?:\\.\\d+)?)"))
w($,"eef","dbL",()=>A.xc("(\\d[\\d,]*(?:\\.\\d+)?)\\s?("+A.cOU($.avW().gcj())+")(?!\\d)"))
w($,"eem","dbQ",()=>B.b("^[$\xa3\u20ac]$",!0,!1))
w($,"eep","cUO",()=>{var v=$.avU()
return A.xc("(?<![\\d.,])(\\d[\\d,]*(?:\\.\\d+)?(?: \\d\\d)?)\\s*("+v+")(?![\\w])(?:(?:\\s+and)?\\s+(\\d{1,2})(?:\\s*(?:rappen|cents?|pence|centimes|ore|\xf8re)(?![\\w])|(?![\\d.,]|\\s*(?:%|percent|"+v+"|for |times ))))?")})
w($,"eei","dbN",()=>A.xc("(?<![\\w])(chf|usd|gbp|eur|pln|czk|dkk|nok|sek|aud|cad|hkd|nzd|sgd|jpy|cny|krw|inr|thb|brl|mxn|zar|idr|ils|huf|isk|myr|ron)\\s(\\d[\\d,]*(?:\\.\\d+)?)"))
w($,"eej","dbO",()=>A.xc("(\\d{1,2})\\s(rappen|centimes)(?![\\w])"))
w($,"eeq","dbR",()=>A.xc("^\\s+(?:of\\s)"))
w($,"eeh","dbM",()=>A.xc("^\\W*((?:(?:no|nope|sorry|oh|wait|actually|i mean|i meant|that|it|they|those|was|were|is|are|that's|it's|in|but|and|yes|not|all|both|everything|of them|of course|the|prices?|amounts?|euros but|dollars but|pounds but|not euros|not dollars|not pounds)[\\s,.]+)*)("+$.avU()+")(?:[\\s,]+(?:not (?:euros|dollars|pounds)|instead(?: of (?:euros|dollars|pounds))?|please|though|actually|of course|sorry|by the way|i mean|i think))?\\W*$"))
w($,"eel","dbP",()=>A.xc("^\\W*("+$.avU()+")\\s(\\d\\d)\\W*$"))
w($,"ees","dbT",()=>{var v=D.q6.gcj()
return v.a9(v,"|")})
w($,"eer","dbS",()=>{var v=$.dbT()
return A.xc("(?<![\\w-])(?:(a|"+v+")\\s(hundred)(?:\\sand)?\\s?)?((?:"+v+")(?:[\\s-](?:"+v+"))?)?\\s("+$.avU()+")(?![\\w])(?:\\s((?:"+v+")(?:[\\s-](?:"+v+"))?)(?![\\w-]))?")})
w($,"eJ4","dBd",()=>B.b("(?<=\\d(?: with [a-z]+)?)[\\s,.]+(?:(?:and|but|so|oh|um|uh|of which)\\s+)*(?=(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))? (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking|reimburses|is reimbursing|refunds) (?:half|(?:for )?(?:that|it|all of it|both|the [a-z]+)|[$\xa3\u20ac]?\\d[\\d.,]*(?: of (?:that|it))?)\\W*$|(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))?(?:'s| is) chipping in [$\xa3\u20ac]?\\d[\\d.,]*|(?:he|she|they)(?:'s|'re|'ll| is| are| will| gave| pays) .*me [$\xa3\u20ac]?\\d[\\d.,]*|[$\xa3\u20ac]?\\d[\\d.,]* (?:of (?:that|it|which) )?(?:i'm|i am|i'll be|i will be|i'll|i) (?:getting|get) back|[$\xa3\u20ac]?\\d[\\d.,]* with (?:the )?tip\\W*$|[$\xa3\u20ac]?\\d[\\d.,]* (?:is|are|was|were) for [a-z]+\\W*$|[$\xa3\u20ac]?\\d[\\d.,]* (?:dollars? |bucks |pounds? |quid |euros? )?off with\\b|(?:i )?got [$\xa3\u20ac]?\\d[\\d.,]* back\\W*$|(?:i )?gave (?:them |him |her )?[$\xa3\u20ac]?\\d[\\d.,]*\\W*$|(?:i )?round(?:ed)?(?: it)?(?: up)? to [$\xa3\u20ac]?\\d[\\d.,]*\\W*$|(?:or was it|or) [$\xa3\u20ac]?\\d[\\d.,]*\\W*(?:$|i think)|(?:(?:that's|that was) a )?typo\\b|(?:i )?(?:sent|returned|took) (?:it|that|them) (?:back|yesterday|today)?\\W*$|(?:split|divide|turn|make) (?:it|that) (?:in|into|to) \\S*\\d\\S* and \\S*\\d\\S*$|(?:swap|switch) (?:them|those|the)\\b|i (?:mixed|got) (?:them|those) (?:mixed )?up|both (?:in |on |by |with )?(?:cash|card|paypal|yesterday|today)\\b|(?:better make (?:it|that)|better) [$\xa3\u20ac]?\\d[\\d.,]*|(?:forget|scratch|delete|cancel) (?:that|it)\\b))",!1,!1))
w($,"eJ8","dBg",()=>B.b("[\\s,.]+(?:(?:and|so) )*(?:(?:that makes|that's|makes|that comes to|comes to|total(?: was| is|ling)?|altogether|in total|in all|so)[\\s,]+)+([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:in total|altogether|total|in all|all together))?\\W*$",!1,!1))
w($,"eJ6","dBf",()=>B.b("^(.*\\d.*?)[\\s,]+or\\s+[$\xa3\u20ac]?\\d[\\d.,]*[\\s,]+(?:let's say|say|make it|call it|take|i'd say|let's go with)\\s+([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$",!1,!1))
w($,"eIZ","dB8",()=>B.b("^(.*?)([$\xa3\u20ac]?\\d[\\d.,]*) and ([a-z][^\\d,]*?),? (?:where|of which|whereas|with) (?:the )?\\3 (?:was|being|is|were) ([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$",!1,!1))
w($,"eJ9","dBh",()=>A.zn("^(.*\\d.*\\b(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))[\\s,]+and (?:then )?(?:again )?(?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eJ5","dBe",()=>A.zn("^(.*\\d\\S*?)[\\s,]+(?:and )?(?:the )?(?:again|same(?: again)?) (?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eIR","dB2",()=>A.zn("^\\W*(?:and )?(?:then )?again (?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eJ0","dBa",()=>A.zn("^(.*?)\\b(?:at|to|in) ([a-z&' ]+?) and ([a-z&' ]+?)[\\s,]+(?:and )?(?:it was|that was|it cost|for|paid|spent) ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) and ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W*$"))
w($,"eJ3","dBc",()=>A.zn("^(?:altogether|in total|total|all together)[\\s,]+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:of (?:that|which)[\\s,]+)?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (?:at |for |was )?([a-z][^\\d,]*?)[\\s,]+(?:and )?(?:the )?rest (?:at |for |was )?([a-z][^\\d]*?)\\W*$"))
w($,"eIW","dB5",()=>A.zn("^([a-z][^\\d,]*?) (?:was |were )?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:the |a )?([a-z][^\\d,]*?) (?:was )?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:and )?the rest (?:was )?[a-z][^\\d]*$"))
w($,"eIY","dB7",()=>A.zn("^\\W*(?:out )?of the ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (?:at|from|for) ([a-z][^\\d,]*?)[\\s,]+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (.+)$"))
w($,"eJ1","dBb",()=>A.zn("^\\D*\\b(?:if|whether|was it|either)\\b\\D*([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W+or\\W+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W+(?:it was |was it )?(?:take|let's say|say|make it|go with|let's take)\\s+(.*\\d.*)$"))
w($,"eIU","dB4",()=>A.zn("^\\W*(?:(?:christmas|xmas|birthday) )?(?:presents|gifts)(?: for)?[\\s:,]+(.*\\d.*[a-z].*\\d.*)$"))
w($,"eJ_","dB9",()=>B.b("^(?:(?:and|but|so|then|that|now) )*(?:(?:that|it|this|they|those|these)(?:'s| was| is| were| are|'re) |both |all of |all (?:three|two|four|yesterday|\\^|@)|everything |(?:the )?same (?:thing )?again $|\\d+ (?:more|less|extra) $|get rid of |ditch (?:that|it) |drop (?:that|it) |delete |remove |cancel (?:that|it|the) |scratch (?:that|it|the) |undo |never ?mind |nevermind |forget (?:it|that|about|the) |make (?:that|it) |(?:first|second|third|last) one \\$?\\d|correct (?:it|that|this) |change |split \\d (?:ways|between|by)|split (?:it|that|with|in|by|between)|half of (?:it|that)|(?:put|move) (?:that|it|them|both) |the (?:first|second|third|fourth|last|middle|previous|other) (?:one|was|is)|\\d+ (?:of (?:that|it|which))|of (?:that|which) )",!0,!1))
w($,"eJ2","a1Z",()=>B.b("^(?:at|for|on|from|in|of|to|with|by|into)$",!0,!1))
w($,"eIV","cNs",()=>B.b("^(?:for|was|were|cost|is|at|about|around|spent|paid|to|came|of|like|only|roughly|just)$",!0,!1))
w($,"eJa","dBi",()=>B.b("(?<![\\w'])(?:withdrew|withdraw|withdrawal|withdrawn|atm(?! (?:fees?|charges?))|cash ?machine|cash ?point|cashpoint|cashed out|(?:took|taken|pulled|got|drew) (?:\\$?\\d+ )?(?:out|@ out|@ from)|(?:took|pulled|got) out|got \\$?\\d+ @|\\$?\\d+ out)(?!\\w)",!0,!1))
w($,"eIT","cXH",()=>B.b("(?<!security |rental )\\b(?:deposit(?:ed)?|paid in|banked)\\b(?! back)",!0,!1))
w($,"eJ7","cXI",()=>B.b("\\b(?:top(?:ped|ping)? up|load(?:ed)?|reload(?:ed)?|refilled|charged up)\\b",!0,!1))
w($,"eIX","dB6",()=>B.b("\\b(?:mov(?:e|ed|ing)|transfer(?:red|ring|s)?|shift(?:ed)?|send|sent|put|stash(?:ed)?|sav(?:e|ed|ing)|add(?:ed)?|push(?:ed)?|swap(?:ped)?|convert(?:ed)?|wire[d]?|took|take|pull(?:ed)?|invest(?:ed)?|set aside|go(?:es)?|went|switch(?:ed)?)\\b",!0,!1))
w($,"eIS","dB3",()=>B.b("\\b(?:(?:set|put|laid) (?:\\$?\\d+ )?(?:aside|away|by|to the side)|stashed(?: away)?|saved(?: up)?|tucked away|squirreled away)\\b",!0,!1))
w($,"eCb","dv0",()=>B.b("(?:^| )(?:both(?: of (?:them|those|these))?|all of (?:them|it|those|these|that)|all (?:three|four|five|two|entries)|all(?= (?:\\^|@|was|were|in|with|from|wrong|on))|everything|the lot|them all|all)(?= |$)",!0,!1))
w($,"eCc","awn",()=>B.b("(?:^| )(?:delete|remove|cancel|drop|scrap|scratch(?= (?:that|it|the))|erase|get rid of|take (?:out|off|away)|forget(?: about)?|ditch|leave out|skip|never ?mind|clear|lose|don't (?:count|add|book|log|want)|doesn't count|didn't (?:buy|get|happen|pay)|wasn't (?:me|mine)|already (?:have|logged|entered|added|booked|there|in there)|i take (?:that|it) back|not mine)(?= |$)",!0,!1))
w($,"eCd","cNm",()=>B.b("^(?:minus|plus|book|wrong|right|correct|change|changed|correct|corrected|update|edit|edited|should|supposed|recurring|instead|rather|mistake|mistaken|flat|even|fact|entry|entries|category|move|switch|mark|set|under|goes|belongs|counts|count|split|half|divide|divided|round|rounded|tip|discount|off|coupon|voucher|income|expense|deposit|also|half|twice|double|same|again|happened|refund|refunded|misheard|misread|looked|look|see|says|said|checked|reads|incl|including|included|tax|dollar|great|nice|good|fun|everything|expensive|cheap)$",!0,!1))
w($,"eCk","cXd",()=>B.b("^(?:(?:and|but|so|then|also|actually|oh|um|uh|well|ah|okay|ok|yeah|please|no|,|\\.) )+",!0,!1))
w($,"eCl","dv7",()=>B.b("^(?:including|incl|inclusive of|with) (?:the |a )?(?:bottle )?(?:deposit|tax|vat|shipping|delivery|bags?|service)(?: of)? \\$?\\d+$",!0,!1))
w($,"eew","dbU",()=>B.b("^(?:gave|give|sent|send|borrowed|lent|loaned|owed|received|receive|earned|sold|won|found|refund(?:ed)?|venmoed|zelled|reimbursed|visited|visit|stopped|met|saw|watched|fixed|got|returned|with|random|called|tip|tipped|charged|extra|own)$",!0,!1))
w($,"eCK","dvl",()=>C.c.aV(C.b.c0("i you he she it we they me him her us them the a an this that these those my\nyour his our their there here on in at of to for from by with as so or but and\nif when because well oh boy ah um uh hmm hm okay ok yeah yes yep right alright\nsorry wait hold sec second moment let look looking looked see saw seen check\nchecked checking just now actually really exactly precisely precise basically\nprobably maybe perhaps apparently obviously honestly honest anyway though\nstill only even about around roughly approximately almost nearly close closer\nsomewhere something like more think thought guess believe remember remembered\nrecall correctly mean meant know knew sure say says said saying told tell tells\nread reading misread misheard mistake mistaken wrong correct incorrect error\ntypo oops whoops figure number price prices amount sum total bill receipt slip\napp bank card statement account screen display website site online email\nconfirmation invoice check tag label sign register till cashier waiter\nwaitress driver clerk guy lady man woman wife husband friend mom mum dad\nbrother sister boyfriend girlfriend partner is was were are be been being am\nhas had have having do did does done came come comes coming ended up end\nfinally final eventually out turned turns turn went go going got get gets paid\npay cost costs costing charged charge charges charging asked wanted wants took\ntakes shows showed showing shown stands stood listed written wrote put typed\nentered should could would must might may will can not no isn't wasn't don't\ndidn't than all everything altogether overall whole full what where how which\nwho then before earlier too also very quite bit little lot\n's 're 've 'd it's that's i'm i've i'd they're should've must've could've\nwould've there's let's what's paypal reality fact truth memory head\nrounded dollars rang ring rung ringing giving given handed billed billing\nlooks look like booking confirmation reservation menu cheaper cheap expensive\npricier higher lower dearer raised upped increased reduced dropped went going\napps phone computer website page order receipts bills machine terminal reader\ncharge fee tax included including inclusive everybody someone somebody staff\nserver barista bartender boss owner seller shop store place lady guys folks\nreckons reckon figured figure calculated counted recounted added adding math\nmaths swear bet promise pretty certain positive believed forgot forget\nremembering noticed notice realized realised heard hear read quoted quote\nestimate estimated agreed settled negotiated haggled bargained new real true\nproper official officially supposedly allegedly weird funny strange crazy wow\ndamn shoot geez gosh god man dude anyways basically literally simply after\nwhile since until yet ever never once now today's whatever anyway alas sadly\nunfortunately luckily thankfully mine ours pen note clue idea double printed brought off remembers prices these days sticker found paying down stopped being such thing things dollar bucks pounds euros quid\n",B.b("\\s+",!0,!1)),new A.bR0()).ip(0))
w($,"eCG","dvh",()=>A.A("\\b(?:instead|of (?:that|it)|(?:and|the) (?:mom|mum|dad|brother|sister|friend|husband|wife) \\D?\\d\\S*|again|later|with (?:a |an )?\\D?\\d\\S*|to me|gave|back|left|minus|plus|more than|less than|each|every|tip|(?<!up |down |looking )at \\D?\\d\\S*|(?<!\\b(?:it|is|was|them) )for \\D?\\d\\S*|(?:not|wasn't|isn't|no) \\D?\\d\\S*|(?:i|we) (?:have|had|got) \\D?\\d\\S*|could(?:n't)? have|would have|was going to|thought (?:it|that)|and \\D?\\d\\S*|or \\D?\\d\\S*)(?!\\w)|\\d ?(?:%|percent|am|pm|minutes?|hours?|days?|people|years?)|\\d:\\d"))
w($,"eCF","dvg",()=>A.A("^\\W*(?:(?:oh|and|also|then)\\W+)*([a-z][a-z'. -]*?) (?:for )?\\D?\\d\\S*\\W*$"))
w($,"eCM","dvn",()=>A.A("^\\W*((?:(?:oh|and|also|then)\\W+)*)([a-z][a-z'. -]*?)\\W*$"))
w($,"eCJ","dvk",()=>A.A("\\b(?:is|was|were|be|been|being|it's|that's|says?|said|shows?|showed|paid|pay|cost|costs|came|comes|come|got|get|took|take|want(?:s|ed)|charged?|billed|turns|turned|ended|gave|told|look(?:s|ed|ing)?|saw|see|check(?:ed|ing)|read|misread|rang|made|make|found|swear|bet it|think|guess|believe|remembers?)\\b"))
w($,"eCI","dvj",()=>A.A("[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?![\\d%])"))
w($,"eCH","dvi",()=>A.A("^\\W*(?!.*\\b(?:clock|weather|temperature|scale|score|thermometer)\\b)[a-z' ]{2,40} (?:says?|said|shows?|showed|reads|stopped at|is for|was for)(?: that)?(?: it(?:'s| is| was))? \\D?\\d+(?:[.,]\\d+)?\\W*$|\\bgave it to me for \\D?\\d+(?:[.,]\\d+)?\\W*$"))
w($,"eCL","dvm",()=>A.A("^\\W*[a-z' ]*\\b(?:is|live|lives|are) (?:at|on) (?:number|floor) \\d+\\W*$|^\\W*(?:i|we)(?: still)?(?: have|'ve got| got) \\D?\\d+\\S* left\\b[^\\d]*$|^\\W*(?:the |my )?next (?:visit|appointment|time|game|show|class) is\\b.*$"))
w($,"eDn","dvZ",()=>A.A("\\b(payment|installment|instalment|rate|part|lottery|lotto|numbers?)[\\s,]+(?:number )?\\d{1,2}(?:st|nd|rd|th)? (?:out )?of \\d{1,3}\\b(?=.*\\d)"))
w($,"eFx","dy_",()=>A.A("[\\s,]+(?:(?:they|it|that|which|and|but)\\W+)*(?:(?:was|were|is|are|got)\\W+)?(?:(?:reduced|marked down|on sale|discounted|on offer|down)[\\s,]+)+(?:and )?(?:they |it )?(?:went )?(?:down )?from ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:down )?to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eD8","dvK",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(.*?[a-z]) (?:there|out|one way|to get there|on the way there|outbound) (?:was |for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:(?:the way |on the way |the )?back|home|return(?: (?:flight|trip|ticket|journey|ride))?) (?:was |for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eDT","dws",()=>A.A("(?<=[a-z] )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?=\\W*$|,| and )"))
w($,"eGl","dyM",()=>A.A("\\b(?:two|2|three|3) for (?:one|1|two|2)\\b(?: (?:deal|offer))?(?=.*\\d)"))
w($,"eDk","dvW",()=>A.A("^\\W*(?:(?:i have|i got|we have|just|okay)\\W+)*(?:two|three|four|five|six|[2-6]) (?:things|items|expenses|entries|bookings)\\b[\\s,:]+(?=[a-z])"))
w($,"eEf","dwN",()=>A.A("[\\s,]+(?:including|incl\\.?|inclusive of|which includes|that includes)(?: (?:a|the))? (?:(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:of |for )?(?:a )?)(?:deposit|tax|vat|shipping|delivery|postage|service)(?: (?:fee|charge|costs?))?\\b"))
w($,"eEP","dxj",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:more than (.+? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?:,)? i (?:didn't|did not|haven't) sp(?:end|ent)|i (?:didn't|did not|haven't) sp(?:end|ent) more than (.+? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))(?: today)?\\W*$"))
w($,"eFJ","dya",()=>A.A("^(.*[a-z].*?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))[\\s,]+(?:and )?(?:at )?([a-z][a-z'\u2019& -]*?) (?:was |is |cost )?(?:exactly |just )?(?:the same|the same amount|just as much|as much|(half) (?:of that|as much|that))\\W*$"))
w($,"eFI","dy9",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:at )?([a-z][a-z'\u2019& -]*?) (?:was |is |cost )?(?:exactly |just )?(?:the same|the same amount|just as much|(half) (?:of that|as much|that))\\W*$"))
w($,"eD2","dvE",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so)\\W+)*(?:(?:that|it|this) )?(?:belongs?|goes|should go|put (?:that|it)) (?:to|in|into|under|with) (?:the )?([a-z][a-z' ]*?)[\\s,]+(?:(?:and|so|but)\\W+)*(?:please )?(?:create|make|add|set up) (?:that|it|one|this)(?: (?:please|for me))?\\W*$"))
w($,"eE3","dwC",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|sorry|actually)\\W+)*(?:i|we)(?:'ve| have| had)? (?:already )?(?:had|have|got|entered|added|booked|logged|noted|recorded|put in|said) (?:that|it|this)(?: one)?( already| before| earlier| in there)?\\W*$"))
w($,"eGt","dyU",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|also)\\W+)*(?:there (?:was|were)|(?:that|it) (?:also )?(?:included|had|has|includes)) (?:also )?(?:(?:some|a|an|the) )?(?:([a-z][a-z' -]*?) (?:for|worth|at) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:of |worth of |for )?([a-z][a-z' -]*?))(?: (?:in|on) (?:there|it|that))(?: too| as well| also)?\\W*$"))
w($,"eGa","dyC",()=>A.A("^\\W*(?:please )?(?:subtract|deduct|take)(?: (?:off|away))? (?:that|it)(?: (?:off|away))?(?: (?:from|off)(?: of)? (?:it|that|the first(?: one)?|the other(?: one)?))?(?: again| please)?\\W*$"))
w($,"eDy","dw8",()=>A.A("^\\W*(?:(?:and|but|oh)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|which) (?:was|were|is) (?:(?:a|the|my) )?(?:deposit|refund)\\b.*$"))
w($,"eDo","dw_",()=>A.A("^\\W*(?:\\d\\W+){2,}\\d\\W*$"))
w($,"eEu","cXr",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:please|can you|i want|i need|let's)\\W+)*(?:create|make|add|set up|new) (?:me )?(?:(?:two|three|four|2|3|4) )?(?:new )?categories(?: (?:called|named|for))?[\\s,:]+([a-z][a-z' ,&-]*?)\\W*$"))
w($,"eFu","dxX",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?(?:(?:one|transfer|money|amount)? ?(?:to|into|for) )?(?:the |my )?([a-z][a-z ]*?)(?: (?:one|transfer|deposit|amount))? was (?:actually |only )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eGw","dyX",()=>A.A("[\\s,]*\\b(?:was|were|originally|used to be) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|it's|is|are)\\W+)*now (?:only )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eFy","dy0",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|they) (?:was |were |is |got )?)?(?:reduced to|down to|marked down to|on sale for|now(?: only)?|more precisely|more exactly|to be (?:exact|precise)|exactly) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eEB","dx6",()=>A.A("^\\W*(?:(?:it|that|which)\\W+)?(?:doesn't|does not|didn't) exist(?: yet)?[\\s,]+(?:(?:so|and|then|please)\\W+)*(?:make|create|add) (?:it|that|one)\\W*$"))
w($,"eGI","dz8",()=>A.A("^\\W*that(?:'ll| will| would|'d) be \\D?(\\d[\\d.,]*)"))
w($,"eGn","dyO",()=>A.A("^\\W*(?:first(?: at| to)? )?([a-z][a-z' &-]*?)[\\s,]+(?:and )?then (?:(?:at|to) )?([a-z][a-z' &-]*?)[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:then )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eF3","dxw",()=>A.A("^\\W*(?:the )?(?:one|first)(?: one)? (?:was |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:the )?(?:other|second)(?: one)? (?:was |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:at|for|from) (.+?)\\W*$"))
w($,"eDs","dw3",()=>A.A("\\b((?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)),? (?:and )?not (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"eDv","dw6",()=>A.A("^\\W*(?:(?:okay|so|now|the|my)\\W+)*((?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))['\u2019]?s (?:expenses|spending|purchases|receipts|entries)\\W*$"))
w($,"eDU","dwt",()=>A.A("\\bfrom (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) down to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eG6","dyy",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(.*?[a-z]) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:there|out|one way)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:for )?the way )?(?:back|home|return)\\W*$"))
w($,"eFG","dy7",()=>A.A("^(.*[a-z].*?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))[\\s,]+(?:and )?(?:the )?same(?: amount)?(?: again)? (?:at|for) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eFH","dy8",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?same(?: amount)?(?: again)? (?:at|for) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eDG","dwg",()=>A.A("^\\W*(?:(?:and|so)\\W+)*(?:each(?: one)?(?: of us)?|everyone|everybody|every person) (?:pays|paid|is paying|gets|takes|covers)?\\s*(?:(?:a|one|their|his|her) )?(half|third|quarter)\\W*$"))
w($,"eEM","dxh",()=>A.A("^\\W*(?:(?:and|but|so)\\W+)*(?:i|we) (?:didn't|did not|haven't|have not) (?:spend|spent|buy|bought|have|had|pay|paid)(?: (?:for|on))? (?:any ?thing )?(?:more|else)(?: (?:today|yesterday|than that))?\\W*$"))
w($,"eEj","dwR",()=>A.A("^\\W*(?:(?:oh|and|but|no|nope|wait|actually|sorry|well|yeah)\\W+)*(?:i did|i paid(?: (?:for )?(?:it|that|this))?(?: myself)?|it was me|that was me|i got (?:it|that|this)(?: one)?|(?:just )?(?:kidding|joking)|i'm (?:just )?(?:kidding|joking)|(?!(?:i|we) )(?:he|she|they|[a-z]+) (?:didn't|did not)(?: pay)?(?: (?:for )?(?:it|that))?)(?: (?:actually|after all|though|myself))*\\W*$"))
w($,"eDM","dwm",()=>A.A("^\\W*(?:(?:and|so|okay|no|but)\\W+)*(?:(?:that's|that is|it's|is) (?:fine|okay|ok|good|alright|all right)(?: (?:like that|that way|as is))?|keep (?:it|the rest|the change)|(?:the )?rest is (?:the )?tip|no change)\\W*$"))
w($,"eFM","dyd",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the (?:pump|till|register|terminal|display|screen|meter|app|bill|cashier) (?:says|said|shows|showed) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|(?:it's |it was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:it says(?: here| on the receipt)?|says here|is what it says(?: here)?|according to the receipt|to be (?:exact|precise)|exactly|on the dot))\\W*$"))
w($,"eFl","dxO",()=>A.A("^\\W*(?:(?:that was|that is|it was|and|so)\\W+)*(?:per|a|each) (?:night|day|week)[\\s,]+(?:(?:and|we|i|it|was|were|stayed|there|for|had)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights?|days?|weeks?)\\W*$"))
w($,"eGJ","dz9",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:with|including|incl\\.?) (?:the )?([a-z]+)(?: it was| it's| that's)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|(?:i |we )?(?:paid |gave )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|including|incl\\.?) (?:the )?([a-z]+))\\W*$"))
w($,"eGH","dz7",()=>A.A("^\\W*(?:(?:and|but|oh)\\W+)*(?:that|it|those|they|there) (?:was|were) (?:for )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?!times|nights|days|hours|weeks|people|persons|of us|dollars|bucks|pounds|euros|quid|cents)[a-z]+s\\W*$"))
w($,"eDB","dwb",()=>A.A("^\\W*(?:(?:oh|no|wait|actually|and)\\W+)*(?:i )?(?:(?:don't|do not) (?:need|want) (?:that|it|this)(?: (?:one|anymore|after all))?|(?:that|it|this)(?: one)? (?:can|should|has to|needs to) (?:go|be (?:deleted|removed)))\\W*$"))
w($,"eEm","dwU",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:knock|shave|cut|drop) (?:off (?:another )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) off)(?: (?:of )?(?:that|it))?\\W*$"))
w($,"eGi","dyJ",()=>A.A("(?<![\\d.,$\xa3\u20ac])(\\d{1,3}) (\\1\\.\\d\\d)(?!\\d)"))
w($,"eEI","dxd",()=>A.A("^\\W*([a-z][a-z'&. -]*?(?:, [a-z][a-z'&. -]*?)*,? and [a-z][a-z'&. -]*?),? ([$\xa3\u20ac]?\\d[\\d.]*(?:(?:, | |,? and )[$\xa3\u20ac]?\\d[\\d.]*)+)\\W*$"))
w($,"eDE","dwe",()=>A.A("^\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) each for ([a-z]+)(?:'s)? and ([a-z]+?)(?:'s|s)? (?:gifts?|presents?)\\W*$"))
w($,"eCW","dvx",()=>A.A("\\b(?:an?|one) ([a-z]+(?: [a-z]+)?) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) and (?:another )?(?:one|another) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eDl","dvX",()=>A.A("^\\W*(?:two|2) ([a-z]+(?: [a-z]+)?)[\\s,]+(?:for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eE5","dwE",()=>A.A("\\bhalf (?:of )?(?:my|our) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?= [a-z]+ and\\b)"))
w($,"eFY","dyp",()=>A.A(",? (?:\\d+|two|three|four|five|six|seven|eight|nine|ten|\\w+ty) something,? (?:(?:like|say|maybe|make it|call it|i think|probably) )+(\\D?\\d[\\d.]*)"))
w($,"eFT","dyk",()=>A.A("^(\\W*(?:(?:and|then|so|yesterday|today|i|we)\\W+)*)(?:(?:did|do|went|gone|was|were) )?(?:(?:my|the|our|some|a bit of|a little) )?(?:shopping|shop) (?:at|in) (?=[a-z])"))
w($,"eDI","dwi",()=>A.A("^\\W*(?:(?:we|i|let\\x27s|and|oh)\\W+)*(?:(?:split (?:it|that|this|the bill)|go|went|did|do|going) (?:fifty[ -]fifty|50[ -]50|in half)|(?:go|went|going) halves)(?: on (?:it|that|this))?\\W*$"))
w($,"eEw","dx1",()=>A.A("\\b\\d{1,4}[ -]?(?:watt|volt|amp|mah|gb|tb|megabyte|gigabyte)s? (?=[a-z][^\\d]*\\d)"))
w($,"eGF","dz5",()=>A.A("^(\\W*(?:for )?)(?:an?|one|two|three|four|\\d{1,2}) (?:day|week|month|year)(?:s|\\x27s|s\\x27)?(?: worth)? of (?=[a-z][^\\d]*\\d)"))
w($,"eD_","dvB",()=>A.A("^\\W*(?:at|around) (?:\\d{1,2}|nine|ten|eleven|twelve|noon)(?: (?:am|pm|a\\.m\\.|p\\.m\\.|o\\x27clock))?[\\s,]+(?=(?:i|we) [^\\d]*\\d)"))
w($,"eFv","dxY",()=>A.A("^\\W*pump (?:number )?\\d{1,2}[\\s,]+(?=\\D?\\d)"))
w($,"eEV","dxo",()=>A.A("\\b((?:gate|studio|platform|route|terminal|aisle|exit) )\\d{1,3} (?!(?:and|also|then|oh|for|bucks|dollars|on|at)\\b)(?=[a-z][^\\d]*\\d)"))
w($,"eEq","dwY",()=>A.A("^(\\W*(?:bus|line|tram|train|subway) )(?:number )?\\d{1,3}, (?=\\D?\\d+\\.\\d\\d\\W*$)"))
w($,"eDb","dvN",()=>A.A("(?<=\\b(?:split|divide|share)(?: (?:it|that|this|them|the bill))?(?: up)? )(?:by|into|in|among|amongst) (?=(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: ways| people| parts| of us)?\\W*$)"))
w($,"eFZ","dyq",()=>A.A("^\\W*(?:and |we )?(?:split|divided?) (?=(?:by|between|among|into) )"))
w($,"eEY","dxr",()=>A.A("\\b((?:split|divided?|shared?)(?: (?:it|that|this))? (?:up )?(?:between|among|amongst|by)) (?:the |all )(?=(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us)"))
w($,"eGA","dz0",()=>A.A("^\\W*(?:(?:it was|that was|a|and|oh)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)[ -]?way split\\W*$"))
w($,"eED","dx8",()=>A.A("^(\\W*[a-z][a-z ]*?) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:(?:but|and) )?my (?:share|part|half) (?:was|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eEA","dx5",()=>A.A("^\\W*(?:(?:oh|and|but|so|well)\\W+)*(?=.*\\b(?:only|just|mine|my|me|each|i|everyone|everybody)\\b)(?:(?:only|just|i|everyone|everybody|pays|paid|pay|my share is|my share was|my part is|owe)\\W+)*(an?|one|two|three) (half|halves|thirds?|quarters?|fourths?|fifths?)(?: of (?:that|it|this))?(?: (?:is|was))?(?: (?:mine|for me|on me|my share|each))?\\W*$"))
w($,"eGe","dyG",()=>A.A("^\\W*(?:(?:oh|and|but|so|well)\\W+)*(?!(?:i|we|only|just|my|everyone|everybody|and|then|also|that|it)\\b)[a-z]+ (?:pays?|paid|covers?|covered|takes?|took|owes(?: me)?|chips in|is paying) (an?|one|two|three) (half|halves|thirds?|quarters?|fourths?|fifths?)(?: of (?:that|it|this))?\\W*$"))
w($,"eGM","dzc",()=>A.A("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|at|and got|but got) (?:a )?(\\d{1,2} ?(?:percent|%)) (?:off|discount)\\b"))
w($,"eFt","dxW",()=>A.A("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:plus|with) (?:the )?tip[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eEs","dwZ",()=>A.A("^\\W*([a-z][a-z ]*?) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?make (?:that|it|this) a (?:new )?category\\W*$"))
w($,"eDt","dw4",()=>A.A("^\\W*and (yesterday|today|(?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day) (?:the )?same(?: again)?\\W*$"))
w($,"eEh","dwP",()=>A.A("\\b(invoice|bill|rent|fine|ticket|loan) (?:is |was )?(?:paid|came in at|came to|came out at|ran to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eFi","dxL",()=>A.A("\\b(?:pay|paid|paying|put) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:off|towards?|onto|down on) (?:the |my |our )?(credit card|loan|mortgage|debt|car loan|student loan)\\b"))
w($,"eFp","dxS",()=>A.A("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:per person|per head|a head|each|apiece)[\\s,]+(?:and )?(?:we were|there were|we are|we're|for) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?(?=\\W*$)"))
w($,"eFR","dyi",()=>A.A("^\\W*my (?:share|part|half) of (?:the |our )?([a-z][a-z ]*?) (?:was|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eDP","dwo",()=>A.A("^\\W*(?:(?:it was|that was|on|no)\\W+)*the first of (?:the|this) month\\W*$"))
w($,"eET","dxn",()=>A.A("^\\W*(?:(?:please|hey|oh|and|can you|could you)\\W+)*(?:note to self|(?:make|take) a note(?: of| that| for)?|(?:take )?note(?: down| that)?|remember|reminder|for the record)[\\s,:]+(?=\\D?\\d)"))
w($,"eEe","dwM",()=>A.A("^\\W*(?:(?:oh|and|but)\\W+)*(in (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|an?|one) (?:days?|weeks?))\\W*$"))
w($,"eGd","dyF",()=>A.A("^\\W*(?:(?:and|oh|so)\\W+)*(the \\d{1,2}(?:st|nd|rd|th))[\\s,]+(?!(?:of|was|is|every|each|one|entry|thing|and|to|birthday|time)\\b)(?=[a-z])"))
w($,"eGE","dz4",()=>A.A("\\b(?:(?:last|this past|the past|over the) weekend)(?:'s)?\\b"))
w($,"eGD","dz3",()=>A.A("\\b(?:this |the )?week(?:'s|s|ly) shopping\\b"))
w($,"eD9","dvL",()=>A.A("\\bbottle (?:deposit )?(?:returns?|refund)\\b"))
w($,"eEn","dwV",()=>A.A("\\b(?:every month|monthly|each month) on the last day(?: of (?:the|every|each) month)?\\b|\\bon the last day of (?:every|each) month\\b"))
w($,"eEv","dx0",()=>{var v="no it was {1}",u="minus {1}",t="delete that",s="plus {1} tip",r="put that in a new category {1}",q="{2} of that was {1}"
return B.c([new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|they) )?(?:(?:was|were|got) )?(?:marked down|knocked down|discounted|down) to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it (?:was|is|should be) |make (?:it|that) )?(?:double(?: (?:it|that|the (?:price|amount)))?|twice (?:as much|that|the (?:price|amount)))\\W*$"),"times two"),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned|took|sent|brought) (?:it|them|that)(?: back)?[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back\\W*$"),u),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned (?:it|them|that)|(?:took|sent|brought) (?:it|them|that) back)(?: (?:again|already))?\\W*$"),t),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|rather than) (?:the )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),v),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:let's )?say |call it |make it )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:to round (?:it )?(?:up|off)|to be safe|to be on the safe side|to keep it simple)\\W*$"),v),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|this|they) )?(?:(?:was|got|is|has been|is getting) )?cancell?ed(?: (?:it|that|on us))?\\W*$"),t),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|we) )?(?:got upgraded|upgraded|had to pay|added [a-z]+|extended it) (?:for )?(?:another )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:more|extra|on top)\\W*$"),s),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it |the price |that )?(?:went|goes|has gone|is|was) (?:up|down) to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: now)?\\W*$"),v),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:got |paid |it was |was |only )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:in the end|after all|this (?:time|month|week|year))\\W*$"),v),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*it's ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) this (?:time|month|week|year)\\W*$"),v),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was |that's |that is )?without (?:the |my )?[a-z]+[\\s,]+(?:it was |it's |that's )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.A("^\\W*(?:into |in |under )?(?!(?:and |oh )?(?:that|it|a|the|make|new|create|add|start)\\b)([a-z][a-z ]*?),? (?:that's |it's |as |that is )?(?:a )?new(?: (?:one|category))?\\W*$"),r),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:create|make|add) (?!a\\b|the\\b|that\\b|it\\b|an\\b)([a-z][a-z ]*?) for (?:that|it|this)\\W*$"),r),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:write|jot down|put down) (?!that\\b|it\\b)([a-z][a-z ]*)\\W*$"),"add a note {1}"),new B.d(A.A("^\\W*no,? (?:just|only|rather|simply) ([a-z][a-z ]*)\\W*$"),"no {1}"),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a )?(\\d{1,2}) ?(?:percent|%) tip\\W*$"),"with a {1} percent tip"),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?tipped (?:him |her |them )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),s),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:paid|used|covered) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:of (?:it|that) )?(?:with|from|by|on) (?:a |my |the )?(?:gift card|voucher|coupon|store credit|points)\\W*$"),u),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a |the |my |with )?(?:[a-z]+ )?(?:discount|voucher|coupon|rebate) (?:of |for |was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i (?:only |just )?owe|(?:my|mine) (?:(?:share|part|half) )?(?:is|was|came to)) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|you|and|then|just|only|also|had|have|that|it) )[a-z]+ (?:covers|covered|pays for|paid for) (?:the |his |her |their )?[a-z ]+?[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u),new B.d(A.A("^\\W*((?:both|all|each)(?: of them)?) (?:split )?in half\\W*$"),"split both in half"),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it|this|which) (?:includes|included|contains|has) (?:the |an? |some )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?)\\W*$"),"{1} of that was {2}"),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z][a-z ]*?) (?:was|were|is|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|this)\\W*$"),q),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z][a-z ]*?) alone (?:was|were|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),q),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a (?:bit|little|touch) |slightly )(?:less|more|cheaper|higher|lower)[\\s,]+(?:it was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights|days|of them|people|times|weeks|months)[\\s,]+so ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:minus|less) (?:the|my|a) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:deposit|discount|voucher|coupon|credit|refund|cashback)\\W*$"),u),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:we were|there were) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?[\\s,]+(?:and|so) (?:we )?(?:split|shared) (?:it|that|the bill)\\W*$"),"split that between {1}"),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|you|just|only|and|then|also|that) )[a-z]+ (?:paid|gave me|chipped in|put in) (?:his|her|their) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u)],x.l)})
w($,"eEk","dwS",()=>A.A("^\\W*(?:(?:oh|and|but|well|so)\\W+)*(?:(?:(?:that's|that is|that was|it's|it was|which is|just|only|already)\\W+)*my (?:share|part|portion|half)|(?:(?:i|we) )?(?:paid|used|covered) (?:it|that|all of it|it all|everything) (?:all )?(?:with|from|on) (?:a |my |the )?(?:gift card|voucher|store credit|points)|no split(?:ting)?(?:[\\s,]+(?:it's |it was )?(?:all|just|only) (?:me|mine))?|(?:he|she|they|[a-z]+)(?:'ll| will|'s going to| is going to|'re going to) (?:pay me back|give (?:it|that) back(?: to me)?|venmo me|settle up)(?: (?:later|soon|tomorrow|next week))?|(?:a bit |much |way |even )?(?:less|more|cheaper) than (?:last|the last|usual|normal|expected|i thought)(?: (?:month|week|time|year|one))?)\\W*$"))
w($,"eEi","dwQ",()=>A.A("^\\W*(?:(?:and|but|oh|so)\\W+)*(?:the |my |our )?([a-z]+) (?:is|starts|begins) on the \\d{1,2}(?:st|nd|rd|th)\\W*$"))
w($,"eEN","cXs",()=>B.c([A.A("^\\W*(?:look[\\s,]+)?(?:\\d|two|three|four|five|six) (?:pigeons|squirrels|geese|seagulls|crows|cows|sheep|bikes|trucks|cyclists|police cars|minutes|miles|floors|stairs|steps)\\W*$"),A.A("^\\W*(?:look[\\s,]+)?(?:\\d|two|three|four|five|six) (?:dogs|cats|cars|birds|kids|people|buses|cops|ducks|horses|guys|girls|boys)\\W*$"),A.A("^\\W*(?:row|seat|table|gate|floor|aisle) \\d{1,3}[a-z]? (?:and )?(?:row|seat|table|gate|floor|aisle) \\d{1,3}[a-z]?\\W*$"),A.A("^\\W*(?:the |my |our )?(?:kids|children|boys|girls|twins) (?:are|were) \\d{1,2}(?: and \\d{1,2})?\\W*$"),A.A("^\\W*(?:i'll|we'll|i will|let me) (?:take|have) (?:one|two|three|four|\\d)(?: of (?:them|those|these))?(?: please)?\\W*$"),A.A("\\b(?:(?<!smoke |fire )alarm|timer|limit|temperature|thermostat|(?<!\\ban )oven|volume) (?:is |was |set |goes off )*(?:is|set|at|to) \\d{1,3}\\b[^\\d]*$|\\b(?:alarm|timer|oven) (?:is |was )?set (?:at|for|to) \\d|\\btimer for \\d"),A.A("^\\W*turn (?:it|that|this|the [a-z]+) (?:up|down) to \\d{1,3}\\W*$"),A.A("\\b\\d (?:nil|to nothing|all)\\W*$"),A.A("^\\W*(?:(?:just|please|okay|ok|oh|wait|hang on|hold on|yeah|give (?:me|us)|in|about|for)\\W+)*(?:(?:a|one|two|a few|a couple of|half a|half an|five|ten) (?:more )?(?:seconds?|secs?|minutes?|mins?|moments?|hours?|ticks?))(?: please)?\\W*$"),A.A("^\\W*(?:is|are|was|were|does|do) (?:the |it |that |they )?(?:[a-z]+ )*(?:open|closed|until|till) .*\\d\\W*$"),A.A("\\b\\d{1,3} (?:years?|months?|weeks?|days?) old\\W*$"),A.A("^[^\\d]*\\b(?:has|have|had|with|got) \\d{1,4} (?:rooms|floors|people|kids|children|seats|tables|pages|stars|followers|likes|messages|emails|points|legs|wheels|employees)\\b[^\\d]*$"),A.A("^\\W*(?:it's|it is|they're|that's|they have)? ?(?:two|2) for (?:one|1)(?: [^\\d]*)?$"),A.A("\\bis at (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)? (?:in the (?:morning|evening|afternoon)|at night|tonight|today|tomorrow)\\W*$"),A.A("\\b(?:password|pass ?code|pin|pin code|zip code|post ?code|score|address|extension|room number|phone number) (?:is|was) .*\\d\\W*$"),A.A("^[^\\d]*\\b\\d{1,2}(?:st|nd|rd|th) (?:floor|street|avenue|place|birthday|time|row|class|grade)\\b[^\\d]*$"),A.A("^\\W*(?:(?:and|but|oh|so)\\W+)*(?:the |my |our )?[a-z]+(?: [a-z]+)? (?:is|starts|begins) (?:(?:coming|leaving|starting|opening|closing|arriving|landing|back|over|here|only) )?at (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.A("\\btomorrow (?:at|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.A("^[^\\d]*\\b(?:in|since|from|of) (?:19|20)\\d\\d\\b[^\\d]*$"),A.A("^\\W*(?:(?:testing|test|and|ok|okay|check)\\W+)*(?:one|1)\\W+(?:two|2)\\W*(?:three|3)?\\b[^\\d]*$|^\\W*test(?:ing)?\\W+(?:123|12)\\W*$"),A.A("^\\W*(?:is|was) (?:it|that) \\d+ or \\d+\\W*$"),A.A("^\\W*(?:(?:and|oh|it's|that's|this is|we're on|i'm on|on|the|take|read|watch)\\W+)*(?:(?:bus|train|line|route|flight|tram) (?:number )?\\d{1,4} (?:is|was|goes|leaves|comes|just|has)\\b[^\\d]*|(?:(?:bus|line|route|flight|tram) number|channel|version|chapter|page|episode|season|step|question|lesson|round|act|scene|volume) \\d{1,4}\\b[^\\d]*)$"),A.A("^\\W*(?:(?:and|oh)\\W+)*(?:my|our|his|her) (?:son|daughter|kid|boy|girl|baby|dog|cat|brother|sister|mum|mom|dad|grandma|grandpa|nephew|niece|friend|wife|husband) (?:is|was|turned|turns|will be) \\d{1,3}(?: [^\\d]*)?$"),A.A("^\\W*(?:(?:ok|okay|so|and|then)\\W+)*(?:let's|we|i|we'll|i'll|we should|we can) (?:meet|leave|left|go|start|eat|be there|talk|finish|wake up|got up)(?: up| there| again| today| tomorrow)* (?:at|by|around) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.A("\\b(?:ran|run|running|walked|walk|cycled|biked|swam|hiked|weighs?|weighed|jogged|rowed) (?:about |like |only )?\\d[\\d.,]* ?(?:k|km|kilometers?|kilometres?|miles?|steps|meters?|metres?|laps|lengths|kilos?|kg|pounds|stone|minutes|hours?)\\b[^\\d]*$"),A.A("^\\W*(?:please )?(?:press|dial|call|push) (?:the )?\\d+\\b[^\\d]*$"),A.A("^\\W*(?:[a-z]+ )?(?:can|could|may) (?:i|we) (?:please )?(?:have|borrow|get)\\b.*$"),A.A("^\\W*(?:(?:it is|it's|at|about|around|oh|ok|okay|so|it was)\\W+)*(?:five|ten|quarter|a quarter|twenty|twenty five|half|\\d{1,2})(?: minutes)? (?:past|to|till|after) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.A("\\b(?:leaves|leave|arrives|arrive|departs|opens|closes|starts|ends|boards|comes|gets here|get here|get there) (?:at|in|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?(?: minutes| mins| hours?)?\\W*$"),A.A("^\\W*(?:(?:i|we|he|she|they|you)(?:'ll|'m| will| am|'re| are) )?(?:be )?(?:(?:right )?(?:there|back|home|done|ready|with you|over)) (?:in|at|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?(?: minutes| mins| hours?)?\\W*$"),A.A("^\\W*(?:a )?table for (?:\\d{1,2}|one|two|three|four|five|six|seven|eight)(?: people)?(?:,? please)?\\W*$"),A.A("^\\W*(?:(?:ok|okay|so|alright|bye|yeah)\\W+)*(?:see|meet|catch|call|text|pick) (?:you|me|you up|me up)(?: (?:on|again))? .*(?:at|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.A("^\\W*(?:(?:and|oh)\\W+)*(?:he|she|they|[a-z]+)(?:'s| is|'re| are|'ll be| turns| turned) \\d{1,2}(?: (?:now|today|already|soon|years old|this year|next year|next month))+\\W*$"),A.A("^\\W*(?:(?:it's|its|my number is)\\W+)*\\+?\\d{3,4}[ -]\\d{3,4}(?:[ -]\\d{2,4})*\\W*$"),A.A("^\\W*(?:(?:on|at|it's|go to|we're|i'm|from|the)\\W+)*(?:floor|level|platform|gate|terminal|seat|row|aisle|room|exit|track|door|order number|number|lane|bay) \\d{1,4}[a-z]?\\W*$"),A.A("^\\W*(?:can|could|would|will) you (?:please )?(?:grab|get|bring|pass|hand|give|buy) (?:me |us |him |her )?(?:one|two|three|four|five|a couple|some|\\d)(?: more)? of (?:those|these|them)\\b.*$")],B.a6("G<d7>")))
w($,"eDg","dvS",()=>B.c([A.A("^\\W*(?:but |and )?no [a-z]+ (?:this time|today|though|included)\\W*$"),A.A("^\\W*(?:and\\W+)?(?:(?:runs|goes)\\W+)?(?:until|till) (?:(?:i|we) (?:cancel|stop|quit|end|say)(?: (?:it|that|so|otherwise))?|further notice|whenever)\\W*$"),A.A("^\\W*(?:(?:ok|okay|yes|yeah|yep|alright|right|so|now|please|and|then)\\W+)*(?:book|save|log|submit|enter|store|record) (?:it|that|this|them|those|all of (?:it|them)|everything)(?: (?:please|now|all|down|like that))*\\W*$"),A.A("\\b(?:phone|doorbell|bell|alarm|baby|dog)(?:'s| is) (?:ringing|crying|barking|going off)\\b(?!.*\\d)"),A.A("^\\W*(?:(?:and|but|oh|well)\\W+)*(?:it's|it is|today is|today's) (?:only|already|just|still) (?:mon|tues|wednes|thurs|fri|satur|sun)day\\W*$"),A.A("^\\W*(?:(?:the|about|that|and|it was|roughly|exactly)\\W+)*same as (?:last (?:week|month|time|year)|yesterday|always|usual|ever|every (?:week|month|time))\\W*$"),A.A("^\\W*(?:(?:it was|somewhere|something)\\W+)*between (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) and (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),A.A("^\\W*(?:(?:i'm|i am|but)\\W+)*not (?:quite |really |entirely )?sure (?:if|whether|about)? ?(?:it was |it's )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) or (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),A.A("^\\W*(?:that|it|this)(?: was|\\x27s) (?:right |just |shortly )?(?:before|after) (?:the |my )?[a-z]+\\W*$"),A.A("^\\W*(?:(?:no|oh|and|but)\\W+)*(?:that|it|this)(?: was|\\x27s| is) (?:already )?(?:with|including|incl) (?:the |my )?[a-z]+(?: already| included)?\\W*$")],B.a6("G<d7>")))
w($,"eEg","dwO",()=>A.A("^\\W*(?:(?:no|oh|and|but)\\W+)*(?:that|it|this)(?: was|'s| is) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|including) (?:the |my )?[a-z]+\\W*$"))
w($,"eF7","dxA",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:only|just|rather|actually|make it|make that) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eFs","dxV",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus|add|another|and another)(?: another)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: more)?\\W*$"))
w($,"eGC","dz2",()=>A.A("^\\W*(?:(?:oh|and|but|so)\\W+)*(?:we're|we were|we are|there were) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?\\W*$"))
w($,"eFk","dxN",()=>A.A("\\b(?:each|per|a head|apiece)\\b"))
w($,"eDZ","dwx",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i |we )?(?:told (?:him|her|them) to )?keep the change[\\s,]+|(?:i |we )?gave (?:him|her|them|the driver|the waiter|the waitress) )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eEL","dxg",()=>A.A("^\\W*(?:(?:oh|and|but|please|actually)\\W+)*(?:no|without(?: a| any)?|forget|never ?mind|remove|take out|delete|drop|clear) (?:the |a |any )?category\\W*$|^\\W*uncategori[sz]ed\\W*$"))
w($,"eCS","dvt",()=>A.A("^\\W*(?:and )?([a-z][a-z ]*? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:is |goes )?(?:also|too) )?(?:(?:in|into|under|to) )?(?:the )?([a-z]+)(?: too| as well| also)?\\W*$"))
w($,"eEx","dx2",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:merge|combine|join|add up|put together) (?:the )?([a-z]+) (?:and|with) (?:the )?([a-z]+)(?: together| into one)?\\W*$"))
w($,"eGj","dyK",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:double (?:the )?([a-z]+)|([a-z]+) (?:times two|twice|was double))\\W*$"))
w($,"eFz","dy1",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:rename|call|relabel) (?:the )?([a-z]+)(?: to| as|) ([a-z][a-z ']*?)(?: instead)?\\W*$"))
w($,"eGu","dyV",()=>A.A("^\\W*(?:was|is|did|were) (?:the |my )?([a-z]+) (?:really |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eGO","dze",()=>A.A("\\b(?:one|a|an extra|1) (?:zero|nought|oh)s? too (?:many|much)\\b|\\b(?:drop|remove|delete|minus) (?:a|one|the last) zero\\b|\\bextra zero\\b"))
w($,"eGN","dzd",()=>A.A("\\b(?:one|a|1) (?:zero|nought)s? (?:too few|short|missing)\\b|\\b(?:add|missing|forgot|missed) (?:a|one|another) zero\\b|\\ba zero is missing\\b"))
w($,"eGG","dz6",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:went|did (?:it|that)|bought (?:it|that)|was there) twice(?:[\\s,]+(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) each(?: time)?)?\\W*$"))
w($,"eGK","dza",()=>A.A("^\\W*(?:(?:and|so|but|oh)\\W+)*with (?:the |my |our |all )?[a-z][a-z ]*?[\\s,]+(?:it was |it's |that's )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eFU","dyl",()=>A.A("^\\W*(?:(?:and|oh)\\W+)*so ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for (?:both|all|the two|the three|everyone|us)|in total|altogether|total)\\b[a-z ]*\\W*$"))
w($,"eG3","dyv",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:at|for|it was|that is|that's) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:each|apiece|per (?:night|day|person|piece)|a (?:night|day|piece))\\W*$"))
w($,"eEa","dwI",()=>A.A("\\b(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z]+\\W*$"))
w($,"eFV","dym",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:that's|that is|that was|makes|only|just) )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for me|(?:is|was) mine|for my part)\\W*$"))
w($,"eDX","cXo",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned|took back|sent back|brought back) (?:the |my )([a-z]+)(?: (?:again|already|though))?\\W*$"))
w($,"eDS","dwr",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|is|were) for (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: people| of us)?\\W*$"))
w($,"eDr","dw2",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|were) (?:the day before|a day earlier)\\W*$"))
w($,"eEG","dxb",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is) (?:wrong|not right|incorrect|a mistake)[\\s,]+(?:it (?:was|is) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eG5","dyx",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it (?:was|is) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|not|rather than) (?:the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eGv","dyW",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:wasn't|was not|isn't|is not|wasnt) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:(?:but|it was|it's|it is|that was)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eGg","dyH",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:tipped|left a tip of|gave a tip of) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|at|on) (?:the )?([a-z]+)\\W*$"))
w($,"eGz","dz_",()=>A.A("^\\W*(?:(?:oh|no|wait|it's|its|it is|that's|they're|the|sorry)\\W+)*(?:other|wrong) way (?:a)?round\\W*$"))
w($,"eDz","dw9",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i|we) (?:didn't|did not|never|didnt) (?:take|have|buy|get|go to|took|had|bought|got|went to|pay for|paid for) (?:an? |the |any )?([a-z]+)\\W*$"))
w($,"eDw","dw7",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:delete|remove|cancel) (?:the )?([a-z]+)(?: and| then)? ([a-z][a-z ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eGB","dz1",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"))
w($,"eCP","dvq",()=>A.A("^\\W*(?:(?:and|so|put)\\W+)*(?:both|all|everything|all of (?:them|it)|they both|they all)(?: (?:go|goes|belong|belongs))? in(?:to)? (?:there|it|that(?: one)?)\\W*$"))
w($,"eEE","dx9",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was |is )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|not|rather than) (?:the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eEF","dxa",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) plus ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:for )?(?:the )?tip)?\\W*$"))
w($,"eG7","dyz",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is) (?:for )?(?:the )?([a-z]+)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:was|is) )?(?:for )?(?:the )?([a-z]+)\\W*$"))
w($,"eEC","dx7",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|we) )?(?:mixed up|confused|swapped|switched|swap|switch) (?:the )?([a-z]+) (?:and|with) (?:the )?([a-z]+)\\W*$"))
w($,"eCT","dvu",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:please )?(?:change|set|correct|update|put) (?:the )?(?:amount|price|sum|total) to|(?:i )?(?:exchanged|swapped|traded) (?:it|them|that|those) for|(?:(?:it|that) )?(?:could|might|may) (?:be|have been)|i think(?: it was| it's)?|was it \\d\\S*[\\s,?]+(?:yeah|yes|no|yep)|did i say \\d\\S*[\\s,?]+(?:it was|i meant|it's)|(?:(?:i have |i've )?no idea|(?:i'm )?not (?:so |really |quite )?sure)[a-z' ]*[, ]+(?:let's )?(?:say|make it|call it)) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: ones?| pair)?(?:[\\s,]+(?:(?:i'm )?not sure|actually))?\\W*$"))
w($,"eG2","dyu",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it)(?:'s| is) (?:a|my) (?:(?:monthly|running) )?subscription\\W*$"))
w($,"eF9","dxC",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i mean(?:t)? |it was )?(?:the )?((?:gas|electric|electricity|water|power|phone|internet|heating) bill)\\W*$"))
w($,"eFC","cXv",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:there and back|return(?: ticket)?|round trip|both ways)[\\s,]+(?:it was |so |was |for |is )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eFA","dy2",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|they)\\b)(?:my )?[a-z]+ (?:has )?(?:already )?(?:paid|gave|sent) me ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eFW","dyn",()=>A.A("^\\W*(?:(?:and|but|that was|i had that|i did that)\\W+)*(two|three|four|five|six|[2-6]) times (?:this|last|a) (?:week|month)\\W*$"))
w($,"eFq","dxT",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was|that was|those were|they were) (\\d|two|three|four|five|six) [a-z]+ (?:at|for) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: each)?\\W*$"))
w($,"eFw","dxZ",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:please )?(?:put|book|add) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:in|into|under|to|on) (?:the )?([a-z]+)\\W*$"))
w($,"eGb","dyD",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:please )?(?:take|leave|kick) (?:the |my )?([a-z]+) out(?: again| of (?:it|that|there))?\\W*$"))
w($,"eEK","dxf",()=>A.A("^\\W*(?:no|nope|wait|rather)\\W+([a-z]+)\\W*$"))
w($,"eF5","dxy",()=>A.A("^\\W*(?:(?:and|but|oh)\\W+)*(?:that's|that is|that was|it's|it was)? ?(?:just |only )?one way[\\s,]+(?:so |and )?(?:times (?:two|2)|twice|both ways|double)\\W*$"))
w($,"eF2","dxv",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:one|another|another one) for (?:my )?[a-z]+[\\s,]+(?:for )?(?:the )?same(?: price| amount| again)?(?: too)?\\W*$"))
w($,"eFD","dy4",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?(?:ride|trip|way|journey|return) (?:back|home) (?:was|cost|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eDL","dwl",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was delivered|delivery|shipping|(?:they|it) (?:charged|cost))[\\s,]+(?:for )?(?:me )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) extra\\W*$|^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:extra |more )?for (?:the )?(?:delivery|shipping|postage)\\W*$"))
w($,"eFj","dxM",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?first (?:payment|installment|instalment|part)(?: of (?:\\d|two|three|four|five|six|ten|twelve))?[\\s,]+(?:is |was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eCN","dvo",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )(?:only )?pay ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:a|per|every|each) month\\W*$"))
w($,"eCV","dvw",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eEl","dwT",()=>A.A("\\b(?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))\\b.*\\bgave me\\b|\\bfrom (?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))\\b"))
w($,"eDm","dvY",()=>A.A("^\\W*(?:(?:and|no|it was|that was)\\W+)*(?:\\d|two|three|four|five|six) ([a-z]+)(?: actually| in fact)?\\W*$"))
w($,"eCZ","dvA",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:make (?:it|that|them) (?:one|just one)|as one)\\W*$"))
w($,"eE_","dwy",()=>A.A("^\\W*(?:(?:and|but|oh)\\W+)*(?:i'll|i will|we'll|i should|i might) get (?:that|it|this|some of (?:it|that)) back\\b[^\\d]*$"))
w($,"eFN","dye",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:scrap|cancel|delete|scratch) (?:that|it) ([a-z][a-z ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eE9","cXp",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it) (?:also )?(?:includes?|included|has|had) (?:the |a |an |some )?([a-z][a-z ]*?),? (?:which|that|and that) (?:was|is|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eGf","cXw",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:those|these|they) (?:were|are) (?:all |both )?(?:from )?(yesterday|(?:(?:on|last) )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"eD3","dvF",()=>A.A("^\\W*(?:(?:and|so|it was|that was)\\W+)*(?:(?:all|both|everything) (?:from|at) (?!(?:the|my|our) (?:card|account))[a-z][a-z ]*|(?:\\d|two|three|four|five|six) (?:bottles|cans|tickets|people|adults|liters|litres|gallons|packs|slices|bags|boxes)|(?:at|for) \\D?\\d\\S*(?: \\w+)? (?:a|per) (?:liter|litre|gallon|kilo|pound)|\\d+ (?:liters|litres|gallons)|(?:it is |it.s )?due (?:on )?the (?:first|last|fifteenth|\\d+\\w\\w))\\W*$"))
w($,"eD0","dvC",()=>A.A("^\\W*(?:(?:oh|no|nope|wait|sorry)\\W*)+$|^\\W*(?:(?:oh|no|wait)\\W+)*(?:undo(?: that| it)?|go back|change (?:it|that) back|leave it|as it was)\\W*$"))
w($,"eEo","dwW",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:take|knock) (?:off )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: off)? for (?:the |my )?(?:empties|empty |bottles?|cans?|deposit|coupon|voucher|discount)\\b.*$"))
w($,"eDN","cXn",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the |my )?(?:insurance|insurer|company|employer|boss|work|office) (?:(?:will|already|always) )?(?:pays?|paid|covers|covered|reimburse[sd]) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: of (?:it|that))?\\W*$"))
w($,"eEO","dxi",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:not (?:the |my )?([a-z]+) after all|(?:i|we) (?:didn't|did not) (?:keep|take|buy|get) (?:the |my )?([a-z]+)(?: after all| in the end)?|no ([a-z]+) (?:actually|after all))\\W*$"))
w($,"eD7","dvJ",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:both|all|they|it)(?: of them)? (?:together|altogether|combined)(?: (?:was|were|is|came to|cost|are))? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eGs","dyT",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|were|is) (?:free|on the house|for free|complimentary|included)\\W*$"))
w($,"eGc","dyE",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?water (?:was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eGr","dyS",()=>A.A("^(?:electric|gas|heating|power|energy)"))
w($,"eCU","dvv",()=>A.A("^(.*\\b(uber|lyft|taxi|cab|train|bus|flight|ferry)\\b[^\\d]*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)),? and (?:the )?(?:way |ride |trip )?back(?: home)?(?: was| for)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eDQ","dwp",()=>A.A("^\\W*(?:i )?(?:gave|sent) (?:my )?([a-z]+ )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:his|her|their) birthday\\W*$"))
w($,"eEU","cXt",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|they|we) )?(?:(?:got|had|gave me|gave us|there was) )?(?:a )?(?:\\d+ ?(?:percent|%) (?:off|discount)|discount)[\\s,]+(?:so |now |it was |that makes |makes |paid )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eGx","dyY",()=>A.A("^\\W*[a-z][a-z ]*? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:oh )?(?:no|wait|sorry)[\\s,]+(?:(?:wait|hang on|hold on|sorry|no)[\\s,]+)*(?:that|it) was (?:the|a) ([a-z]+(?: [a-z]+)? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eD4","dvG",()=>A.A("\\b((?:electric(?:ity)?|heating|power|energy)(?: bill)? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:and |plus )?(?:the )?)water (?=(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eEQ","dxk",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:(?:was|were|is) (?:free|on the house|for free|complimentary|included|gone|out)|gone|away)\\W*$|^\\W*no ([a-z]+)\\W*$"))
w($,"eDK","dwk",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:except|besides|apart from) (?:the |for )?([a-z]+)[\\s,]+(?:it (?:was|is) all|everything (?:was|is)|all (?:was|were)|they (?:were|are) all) (.+?)\\W*$"))
w($,"eDO","dwn",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?first (?:one )?and (?:the )?last(?: one)? ((?:was|were) .+?)\\W*$"))
w($,"eGy","dyZ",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) was (?:actually|really|in fact) (?:an? )?(?!(?:on|in|at|with|for|from|by|only|just|yesterday|today|last|free|cash|paypal|card)\\b)([a-z][a-z ]*?)\\W*$"))
w($,"eES","dxm",()=>A.A("^\\W*(?:(?:oh|and|no)\\W+)*(?:the |make the )(?:note|text|description)(?: should)? (?:say|says|be|read|is) (.+?)\\W*$"))
w($,"eEb","dwJ",()=>A.A("^\\W*((?:(?:to|from) )?[a-z][a-z' -]*?),? (?:i mean|i meant|that is)\\W*$"))
w($,"eFK","dyb",()=>A.A("^\\W*(?:and )?(?:the )?(?:same (?:(?:(?:on|for) )?(?:the )?way )?(?:back|home)|on the way (?:back|home))(?: again| too)?\\W*$"))
w($,"eDA","dwa",()=>A.A("^\\W*(?:(?:oh|no|wait|actually)\\W+)+(?:don't|do not)(?: do (?:that|it))?\\W*$"))
w($,"eFn","dxQ",()=>A.A("^\\W*(?:(?:and|like|about)\\W+)*(\\d{1,2}) ?(?:percent|%)\\W*$"))
w($,"eF0","cXu",()=>A.A("^\\W*(?:(?:oh|and|but)\\W+)*(?:they|it|those|that)(?: were| was| is| are|\\x27s|\\x27re) (?:in|on|at) (?:the |a |my )?(?:sale|discount|offer|special)\\W*$"))
w($,"eEt","dx_",()=>A.A("^\\W*(?:(?:so|and|ok|okay)\\W+)*(?:that makes|that's|that is|makes|which makes) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:in total|altogether|together|total))?\\W*$"))
w($,"eCR","dvs",()=>A.A("^\\W*(?:everything|all) ((?:with|by|in|from) (?:my )?[a-z]+(?: (?:card|account))?)[, ]"))
w($,"eCY","dvz",()=>A.A("^\\W*and [a-z][a-z' ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eFa","dxD",()=>A.A("\\bthe other half\\W*$|\\bthe rest\\W*$"))
w($,"eEd","dwL",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:in total|altogether|all together|total|the total)(?: (?:was|is|that is))? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eCX","dvy",()=>A.A("^\\W*and (?:also )?(the (?:first|second|third|last|other)(?: one)?)\\W*$"))
w($,"eDx","cXm",()=>A.A("\\b(?:delete|remove|drop|scratch|cancel|get rid of)\\b"))
w($,"eG8","dyA",()=>A.A("^\\W*(?:(?:no|oh|please|wait|actually|sorry)\\W+)*(?:switch|swap|flip|reverse) (?:them|those|these|the two|both|it)(?: (?:around|round|over))?\\W*$"))
w($,"eDc","dvO",()=>A.A("^\\W*(?:(?:no|oh|please|actually|and|just)\\W+)*(?:call|name|label|rename) (?:it|that|this)(?: to)? (?!off\\b)([a-z][a-z' &-]*?)\\W*$"))
w($,"eDp","dw0",()=>A.A("^\\W*(?:(?:no|oh|and|actually|the)\\W+)*(?:date|day) (?:was|is|should be) (.+?)\\W*$"))
w($,"eDq","dw1",()=>A.A("^\\W*(?:(?:no|oh|and|actually|wait)\\W+)*(?:(?:that|it) was )?(?:the day before|a day earlier|one day earlier)(?: that)?\\W*$"))
w($,"eFr","dxU",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus|with|add) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for )?(?:shipping|postage|delivery|deposit|tax|vat|service|booking fee)\\W*$"))
w($,"eFf","dxI",()=>A.A("^\\W*(?:(?:and|but|oh)\\W+)*(?:i|we) (?:got|bought|took|had|have) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: (?:pairs|of (?:them|those|these)|packs|bottles|tickets|pieces|boxes|bags))? (?:at that price|for that price each|each|at that price each)\\W*$"))
w($,"eFd","dxG",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:paid|it was|that was|was|spent) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eF4","dxx",()=>A.A("^\\W*(?:(?:no|wait|actually|it's|that's|just|only|not monthly|but)\\W+)*(?:one time|once|one[ -]off|a one[ -]off|one time only)\\W*$"))
w($,"eDW","dwv",()=>A.A("^\\W*(?:(?:and|but)\\W+)*(?:from|starting|as of) (?:next (?:month|year|week)|(?:january|february|march|april|may|june|july|august|september|october|november|december))(?: on)?[\\s,]+(?:(?:it|it's|will|be|is|goes|up|to)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eDY","dww",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:gave|handed|paid)(?: (?:him|her|them))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:(?:that was|that's|said|told (?:him|her|them)|it was) )?(?:fine(?: like that)?|okay|keep the change|(?:to )?keep the rest|the rest (?:was|is) (?:a |the )?tip)\\W*$"))
w($,"eGL","dzb",()=>A.A("^\\W*(?:(?:at|in|from) )?([^\\d]+?),? (?:i |we )(?:gave|paid with|paid) (?:(?:him|her|them) )?(?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)|five|ten|twenty|fifty|hundred|fiver|tenner)(?: (?:bill|note|dollar bill|euro note|pound note))?[\\s,]+(?:and )?(?:i |we )?(?:got|received) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|in change|change)\\W*$"))
w($,"eER","dxl",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:gave|paid with|paid) (?:(?:him|her|them) )?(?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)|five|ten|twenty|fifty|hundred|fiver|tenner)(?: (?:bill|note))?[\\s,]+(?:and )?(?:i |we )?(?:got|received) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|in change|change)\\W*$"))
w($,"eG1","dyt",()=>A.A("^\\W*(?:(?:and|we|i)\\W+)*(?:stayed|were there|slept there|booked)(?: there)?(?: for)? (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights|days|weeks)\\W*$"))
w($,"eCO","dvp",()=>A.A("\\b(?:per|a|each) (?:night|day|week)\\W*$"))
w($,"eF1","dxu",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (tip|deposit|shipping|delivery|service|tax) (?:on top|extra|came on top|was added)\\W*$"))
w($,"eDj","dvV",()=>A.A("^\\W*(?:please |can you )?(?:combine|merge|join|sum up|add(?= .*\\b(?:up|together)\\b)|add up|lump) (?:(all|the|those|these)(?: (two|three|four))|(?:them|those|these)(?: all)?|both|all of (?:them|those|these)|it all|everything)(?: together| up)?\\W*$"))
w($,"eDu","dw5",()=>A.A("\\b(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\b|\\bago\\b"))
w($,"eFX","dyo",()=>A.A("^\\W*(?:(?:the|my|an?) )?([a-z][a-z' -]*?) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) sold\\W*$"))
w($,"eF8","dxB",()=>A.A("^\\W*(?:or|maybe|but|hm+)\\W*$"))
w($,"eCQ","dvr",()=>A.A("^\\W*(?:(?:okay|so|now|these|this|the|all|my)\\W+)*(?:(?:expenses|spending|purchases|entries|stuff|things|everything|receipts|is|are)\\W+)*(?:for|from|of) ((?:last )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eEz","dx4",()=>A.A("^\\W*(?:please )?(?:create|make|add|set up|new|two new|(?:create|make|add) (?:two|three) new)\\W*$|\\b(?:and|categories)\\W*$|,\\s*$"))
w($,"eG4","dyw",()=>A.A("[a-z].*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eGq","dyR",()=>A.A("^\\W*(?:back|each|apiece|percent|%|less than|a head|per (?:head|person)|normally|of (?:it|that)|[a-z]+\\W*$)"))
w($,"eFb","dxE",()=>A.A("^(\\W*(?:(?:oh|and|so)\\W+)*(?!(?:i|we|you) )(?:my )?[a-z]+ (?:paid|gave|sent)) back (?:the |my )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eE0","dwz",()=>A.A("^\\W*(?:i |we )?(?:returned|took back|sent back|brought back) (?:the |my |an? )?(?!(?:it|them|that|those)\\b)([a-z][a-z ]*?)[\\s,]+(?:and )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back\\W*$"))
w($,"eG_","dyr",()=>A.A("^\\W*(?:(?:i|we|please)\\W+)?(?:split (?:the|a|that) |half (?:of )?(?:the|that|a) )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ((?!.*\\bways\\b)[a-z][a-z ]*?)(?: (?:with|between) [a-z ]+| in half)?\\W*$"))
w($,"eDe","dvQ",()=>A.A("\\bcash back(?=\\W+(?:of |was |for )?\\D?\\d)"))
w($,"eDD","dwd",()=>A.A("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:my )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|both)(?: other)? (?:friends|people|guys|others|buddies|roommates|flatmates|colleagues|coworkers|persons|of (?:them|us|my friends)) (?:are |is |will |each |all |have )*(?:giv(?:e|ing)|gave|paid|pay|paying|sent|send|sending|ow(?:e|ing))(?: me)?(?: back)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))((?: (?:back|each|apiece|a head|per person))*)\\W*$"))
w($,"eDF","dwf",()=>A.A("^(.*?[a-z].*?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:my )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|both|some|the|two|three|four|five|six|seven|eight)(?: other)? )?(?:friends|people|guys|others|buddies|roommates|flatmates|colleagues|coworkers|persons|of (?:them|us|my friends)) (?:are |is |will |each |all |have )*(?:giv(?:e|ing)|gave|paid|pay|paying|sent|send|sending|ow(?:e|ing)) me(?: back)?\\W*$"))
w($,"eEH","dxc",()=>A.A("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?([a-z]+(?:, [a-z]+)*,? and [a-z]+) (?:each|both) (?:gave|give|paid|pay|sent|owe|are giving)(?: me)?(?: back)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eFP","dyg",()=>A.A("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|i|we|then)\\W+)*(?:sent|returned|took|brought|gave) (?:back )?(?:((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:worth )?of (?:it|that))?(?: back)?|(?:one thing|something|one item|one of them|an item|part of it)(?: back)? (?:for|worth) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?)\\W*$"))
w($,"eE4","dwD",()=>A.A("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?!(?:i|we) )(?:my )?[a-z]+ (?:is |will )?(?:pays?|gives?|paid|gave|paying|giving) me (?:back )?half(?: back)?(?: of (?:it|that))?\\W*$"))
w($,"eDh","dvT",()=>A.A("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?!(?:i|we|everyone|everybody|person) )(?:my )?[a-z]+ (?:chips in|chipped in|threw in|is chipping in|contributed|contributes|puts in|put in|throws in) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eDJ","dwj",()=>A.A("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:everyone|everybody|each of us|we each|each person|we all) (?:put in|paid|pays|chipped in|threw in|puts in) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: each)?\\W*$"))
w($,"eDi","dvU",()=>A.A("^\\W*(?:(?:and|no|please|actually|you can|just)\\W+)*(?:toss|chuck|ditch|throw|kick|scrap|lose|bin)(?: out| away)? (?:the )?([a-z][a-z ]*?)(?: out| away)?(?: please)?\\W*$"))
w($,"eFO","dyf",()=>A.A("^\\W*(?:(?:okay|ok|no|let's|let me|please|wait|i want to|can we|sorry)\\W+)*(?:start|begin|do it)(?: (?:all|it all))?(?: (?:over|again))? (?:from (?:scratch|the (?:beginning|start|top))|over(?: again)?)\\W*$"))
w($,"eFE","dy5",()=>A.A("^(\\W*(?:(?:oh|and|but|no|nope|wait|sorry|so|actually|only|just|rather|make|made|it|it's|its|that|that's|was|is|were|i|meant|mean|think|paid|got|to|change|should|be|more|like|about)\\W+)*\\D?)(\\d{3,4})(?= (?:this|in the end|after all|now|instead|not)\\b|\\W*$)"))
w($,"eGm","dyN",()=>A.A("^\\W*(?:i )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ((?:my )?(?:mom|mum|dad|mother|father|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|aunt|auntie|uncle|sister|brother|godmother|godfather)),? and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ((?:my )?(?:mom|mum|dad|mother|father|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|aunt|auntie|uncle|sister|brother|godmother|godfather))\\W*$"))
w($,"eGp","dyQ",()=>A.A("^\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ([a-z]+(?: (?!and )[a-z]+)?),? and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from (?!it\\b|that\\b|the\\b|my\\b)([a-z]+(?: [a-z]+)?)\\W*$"))
w($,"eEJ","dxe",()=>A.A("^(.*[a-z]\\W+(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ((?:and )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) nights at (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eEr","cXq",()=>A.A("\\b(?:hotel|motel|hostel|airbnb|apartment|cabin|resort|room|camping|campsite|inn|lodge|b&b)\\b"))
w($,"eFB","dy3",()=>A.A("^\\W*(?:an? )?returns? (?:from|at|to) ([a-z][a-z'\u2019& ]*?),? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eGh","dyI",()=>A.A("^\\W*(?:i |we )?(?:returned|(?:took|brought|sent) back) (?:a|an|the|my) [a-z]+(?: [a-z]+)? to ([a-z][a-z'\u2019& ]*?)[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eFF","dy6",()=>A.A("^\\W*(?:i |we )?rounded (?:the |my )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) ([a-z][a-z ]*?) up to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eDa","dvM",()=>A.A("^\\W*(?:i |we )?(?:returned|took back|sent back|brought back) (?:a|an|my) ([a-z]+(?: [a-z]+)?) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eDV","dwu",()=>A.A("^\\W*(?:(?:and|also|then|oh|so)\\W+)*((?:my )?(?:mom|mum|dad|mother|father|parents|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|grandparents)) gave me ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eE2","dwB",()=>A.A("\\b(tour guide|bellhop|bellboy|porter|valet|(?:taxi |cab |delivery )?driver|delivery guy|housekeeping|housekeeper|concierge)(?:.s)? tip\\b(?= \\D?\\d)"))
w($,"eFg","dxJ",()=>A.A("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|so)\\W+)*(?:(?:we were|there were|split between) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us)?[\\s,]+(?:(?:so|that's|makes)\\W+)*|my (?:half|third|quarter|share|part|bit)(?: (?:is|was|came to|comes to))? )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:each|apiece|per person))?\\W*$"))
w($,"eF6","dxz",()=>A.A("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|so)\\W+)*i (?:only|just) (?:covered|paid|put in|chipped in|paid for) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:of it|of that))?\\W*$"))
w($,"eDC","dwc",()=>A.A("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: for (?:the )?(?:two|both) of us)?[\\s,]+(?:(?:and|but|so)\\W+)*(?:we )?(?:went|going|go) (?:dutch|halves|fifty fifty|50 50|50/50)\\W*$"))
w($,"eFS","dyj",()=>A.A("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:we )?(?:shared|split) (?:by|among|amongst) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us)?\\W*$"))
w($,"eFm","dxP",()=>A.A("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|with|at|minus|i|got|a|an)\\W+)*(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) (?:off|discount|reduction)\\W*$"))
w($,"eFo","dxR",()=>A.A("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|with|plus|a|an)\\W+)+(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) tip\\W*$"))
w($,"eDd","dvP",()=>A.A("^\\W*(?:i |we )?used (?:a |my |the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:gift card|voucher|coupon) (?:on|for) (?:a |the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:at|for|of) ([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eE8","dwH",()=>A.A("^\\W*(?:i |we )?(?:handed over|handed|paid|gave) (?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|at) (?:the )?([a-z][a-z'\u2019& -]*?)[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|change|in change)\\W*$"))
w($,"eFe","dxH",()=>A.A("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:i )?paid with (?:a |an )?(tenner|fiver|twenty|fifty|hundred|(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:note|bill))?\\W*$"))
w($,"eFQ","dyh",()=>A.A("^\\W*(?:just |only )?my (?:share|part|portion|bit) (?:of|for) (?:the |our )?([a-z][a-z ]*?)[\\s,]+(?:(?:was|is|came to)\\W+)?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eE1","dwA",()=>A.A("^\\W*(?:(?:and|also|then|i|we)\\W+)*(?:gave|paid with|paid)(?: (?:them|a))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|i|but)\\W+)*got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|change|in change) (?:at|from|in) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eDf","dvR",()=>A.A("^\\W*(?:i |we )?gave (?:the |him |her |them )?(?:cashier|guy|lady|waiter|driver)?\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the )?([a-z][a-z'\u2019& -]*?)[\\s,]+(?:and )?got back ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eFL","dyc",()=>A.A("^\\W*(?:i |we )?saved (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) on (?:the |a |my )?([a-z][a-z ]*?)[\\s,]+(?:(?:and|so|i|only|just)\\W+)*paid ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eE6","dwF",()=>A.A("^\\W*(?:i |we )?(?:returned|sent back) (?:half|some|part|most) (?:of )?(?:the|my) order[\\s,]+(?:and )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back from ([a-z][a-z'\u2019& ]*?)\\W*$"))
w($,"eFh","dxK",()=>{var v,u,t,s,r,q,p,o,n="half",m=B.c([],x.l)
for(v=["^\\W*(?:(?:and|the|our|my|a|an|then|also|so|i|we|paid|bought)\\W+)*(?<n>[a-z][a-z'\u2019& -]*?)(?: (?:was|were|is|are|for|cost|costs|came to|originally|was originally))? (?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","^\\W*(?:(?:and|i|we|paid|spent|then|also|so)\\W+)*(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:for|on|at) )?(?:(?:the|a|an|my|our) )?(?<n>[a-z][a-z'\u2019& -]*?)"],u=v.length,t=0;t<u;++t)for(s=[D.e3F,D.el1,D.eea,D.e6e,D.e1L,D.e3N,D.e99,D.eq7,D.ee6,D.egP,D.er7,D.eg7,D.ed8,D.e5R,D.efN,D.edd,D.eao,D.dWZ,D.e58,D.ehu],r=s.length,q=v[t]+"[\\s,]+(?:(?:and|but|so)\\W+)*",p=0;p<r;++p){o=s[p]
m.push(new B.d(A.A(q+o.a+"\\W*$"),o.b))}m.push(new B.d(A.A("^\\W*(?:the |a |my )?(?<n>[a-z][a-z ]*?) (?:was |is )?(?:originally|normally|usually) (?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:but|and|i|we|now|only|just|got it)\\W+)*(?:paid|for|got it for) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),"part"))
m.push(new B.d(A.A("^\\W*(?:i paid |paid )?half (?:of )?(?:the )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|on) (?:the )?(?<n>[a-z][a-z ]*?)\\W*$"),n))
m.push(new B.d(A.A("^\\W*(?:the )?(?<k>\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us (?:had|shared|got|split) (?:the |a )?(?<n>[a-z][a-z ]*?) (?:for )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?:[\\s,]+(?:and )?(?:we )?split(?: it)?(?: evenly| equally)?)?\\W*$"),"div"))
m.push(new B.d(A.A("^\\W*(?:my )?[a-z]+ paid (?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the |a )?(?<n>[a-z][a-z ]*?)[\\s,]+(?:(?:and|so|but)\\W+)*i owe (?:him|her|them) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),"part"))
m.push(new B.d(A.A("^\\W*(?:i |we )?(?:went|going|go) (?:halves|dutch|fifty fifty|50 50) on (?:a |the |that )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?<n>[a-z][a-z ]*?)\\W*$"),n))
m.push(new B.d(A.A("^\\W*(?:my )?[a-z]+ (?:covered|paid|pays|covers|is paying) half (?:of )?(?:the |a |that )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for (?:the )?)?(?<n>[a-z][a-z ]*?)\\W*$"),n))
m.push(new B.d(A.A("^\\W*(?:my )?[a-z]+ and (?:i|me) (?:split|halved|shared) (?:the )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for (?:the |a )?)?(?<n>[a-z][a-z ]*?)\\W*$"),n))
m.push(new B.d(A.A("^\\W*(?:(?:i|we|the|a|my)\\W+)?(?:got|(?:coupon|voucher|discount|app|code) (?:took|saved me|knocked)) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) off (?:of )?(?:the |my |a |our )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?<n>[a-z][a-z ]*?)\\W*$"),"minus"))
m.push(new B.d(A.A("^\\W*(?:i |we )?(?:gave|handed over|paid)(?: with)? (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:a |the )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?<n>[a-z][a-z ]*?)\\W*$"),"note"))
return m})
w($,"eG0","dys",()=>A.A("^\\W*(?:(?:i|we)\\W+)?split (?:a|the|that|our) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"))
w($,"eDR","dwq",()=>A.A("^\\W*(?:i |we )?(?:shared|split) (?:a|an|the) ([a-z][a-z ]*?)(?: with [a-z]+)? (?:for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:so|and|that is|that's)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for me|each|for my part)\\W*$"))
w($,"eE7","dwG",()=>A.A("^\\W*(?:(?:my )?[a-z]+ and (?:i|me) |we |i )?(?:halved|split|shared) the ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the |a |an )?([a-z][a-z ]*?)\\W*$"))
w($,"eFc","dxF",()=>A.A("^\\W*(?:the |a |our )?([a-z][a-z ]*?) (?:(?:was|is|came to|cost) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:i|my part was|i only) (?:paid |covered |only paid )?(?:a |one )?(half|third|quarter|fifth)(?: of (?:it|that))?\\W*$"))
w($,"eEZ","dxs",()=>A.A("^\\W*(?:(?:i )?got )?(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) off (?:a |an |the |my )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?)\\W*$"))
w($,"eF_","dxt",()=>A.A("^\\W*(?:(?:i )?got )?(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) off (?:a |an |the |my )?([a-z][a-z ]*?)[\\s,]+(?=.*(?:was|normally|originally|usually|before|full price))(?:(?:was|normally|originally|usually)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:normally|originally|usually|before|full price))?\\W*$"))
w($,"eEW","dxp",()=>A.A("^\\W*(?:i |we )?(?:paid|spent) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|on) (?:the )?([a-z][a-z ]*?)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:it|that|which) (?:was |is )?for (?:my )?[a-z]+(?:,? (?:who|they|he|she)(?:'ll| will)? .*pay.* back)\\W*$"))
w($,"eEc","dwK",()=>A.A("(?<=\\bfound .*) (?:in|inside) (?:my|the|an?) (?:old )?(?:jeans|pants|trousers|pocket|coat(?: pocket)?|jacket(?: pocket)?|bag|purse)\\b"))
w($,"eGo","dyP",()=>A.A("(\\b[a-z]+ (?:with|by|in|on) (?:paypal|card|cash|credit|debit)) ((?:and )?(?:the )?[a-z]+ (?:(?:with|by|in|on) )?(?:paypal|card|cash|credit|debit)\\W*$)"))
w($,"eG9","dyB",()=>A.A("\\b(?:take ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) out (?:of|from) |(?:take|took|taking) out ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:from|of) )(?=(?:my |the |our )?(?:savings?|cash|account|checking|paypal|pot|piggy)\\b)"))
w($,"eD6","dvI",()=>A.A("(?<!pair of )\\bboots (?:(?:for (?:my |the )(?:kids?|son|daughter|boys?|girls?) |was |for )?)(?:(?:was|were|for|reduced from) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for |on )?(?:the |my |new )*boots\\b"))
w($,"eEp","dwX",()=>A.A("(?<=\\d\\S*)[\\s,]+(?:that's|that is|which is|so) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:less|more|cheaper) than (?:usual|normal|normally|before|last (?:time|week|month|year))\\b"))
w($,"eDH","dwh",()=>A.A("^\\W*(?:i )?((?:babysat|dog sat|house sat|tutored|mowed|cleaned|helped|walked)\\b[a-z ]*?)[\\s,]+(?:and )?(?:got|earned|made|they gave me|they paid me) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: for (?:it|that))?\\W*$"))
w($,"eGk","dyL",()=>A.A("^(\\W*[a-z]+ (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)) ((?:and )?[a-z]+ (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*)$"))
w($,"eEy","dx3",()=>A.A("\\b(?:i |we )?(?:met|meeting|meet|saw|collected) (?:up with |with )?(?:my )?[a-z]+(?: and [a-z]+)? at \\d{1,2}(?::\\d\\d)?(?: ?[ap]\\.?m\\.?)?[\\s,]+(?:and )?(?=[a-z].*\\d)"))
w($,"eD1","dvD",()=>A.A("^\\W*(?:(?:and|also|then|oh)\\W+)*(won|found|earned|received|inherited) (?=\\D?\\d)"))
w($,"eD5","dvH",()=>A.A("\\bblack friday(?: (?:deal|sale|offer))?,?"))
w($,"eEX","dxq",()=>A.A("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|those|which) (?:is|was|were|are) ([a-z]+)['\u2019]?s\\W*$"))
w($,"eGZ","dzo",()=>A.A("^\\W*(?:(?:and|so|hi|hello|excuse me|sorry)\\W+)*(?:(?:do|did|would|have|are) you|can i|could i|shall i|should i|do we|anything else)\\b(?!.*\\b(?:add|put|book|delete|remove|change|make|split|undo|move|create|note|write|jot|enter|log|record|track)\\b)[^\\d]*$"))
w($,"eIv","cXF",()=>A.A("^\\W*(?:(?:and|but|so|oh)\\W+)*(?:(?:then|after that|afterwards|after|later(?: on)?|next)\\W+(?:(?:i|we)(?:'d|'ve| have| had)?(?: also)? )|(?:i|we)(?: also| then) |(?:i|we) (?=.*\\b(?:too|as well)\\W*$))(?:(?:went|was|were|popped|stopped|headed|drove)(?: over| off| in| out)? (?:to|at|in|by|into)|bought|got|needed|had(?: to pay for)?|paid(?: for)?|ordered|picked up) (?:(?:the|a|an|some|my|our) )?([a-z][a-z'\u2019& -]*?)(?: too| as well)?\\W*$"))
w($,"eHz","dzW",()=>A.A("^\\W*(?:(?:and|oh|also|then)\\W+)*(?:something|(?:one|another)(?: more)?(?: one| thing)?)(?: else)? (?:from|on|for) (yesterday|today|(?:last |on )?[a-z]+day|the day before yesterday)\\W*$"))
w($,"eHQ","cXA",()=>A.A("^\\W*(?:(?:and|it|it's|that's|is|goes|out|comes|that|every time)\\W+)*((?:every|each|a|per) (?:month|week|year|quarter)|monthly|weekly|yearly|annually|quarterly)\\W*$"))
w($,"eHG","cXz",()=>A.A("\\d(?!\\d*(?:st|nd|rd|th)\\b)"))
w($,"eHi","cNo",()=>A.A("^\\W*(?:no|nope|sorry|wait|i mean)\\W+(.+)$"))
w($,"eIB","dAP",()=>A.A("^\\W*(?:no|nope|sorry|wait|undo|keep)\\b"))
w($,"eHf","dzE",()=>A.A("^\\W*(?:(?:okay|ok|so|yeah|and)\\W+)*(?:that's|that was|that is) (?:it|all|everything)\\W*$"))
w($,"eHU","dAe",()=>A.A("^\\W*(?:(?:oh|ah|no|wait|actually|and|yes|sorry)\\W+)*(?:one|something) (?:more|else)(?: thing)?\\W*$"))
w($,"eIk","dAC",()=>A.A("^\\W*(?:and )?(the (?:last|first) (?:two|three|2|3)(?: ones)?|all of (?:them|those|these)|all three|all four|(?:all|everything)(?: of (?:them|it))? (?:except|but|apart from|besides)(?: for)? (?:(?:the|my) )?[a-z][^\\d]*?)\\W*$"))
w($,"eID","dAR",()=>A.A("\\b(?:was|were|is|are|delete|remove|gone|in|with|by|cash|cancel|yesterday|today)\\b"))
w($,"eHp","cXy",()=>A.A("^\\W*(?:please )?(?:delete|remove|cancel|gone|away|out|get rid of|can go|should go|scrap|drop)(?: (?:them|those|it|that))?(?: please)?\\W*$"))
w($,"eGQ","dzg",()=>A.A("^\\W*(?:was|were|are|is|in|with|from|by|on|cash|card|paypal|yesterday|today|half)\\b"))
w($,"eI5","dAo",()=>A.A("^\\W*(?:(?:that was|that is|it was) )?(?:per|a|each) (?:person|head)\\W*$"))
w($,"eHw","dzT",()=>A.A("^\\W*(?:(?:and|there|we|it|was|were|are|for|the)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people| persons| friends)?\\W*$"))
w($,"eHg","dzF",()=>A.A("^\\W*for (?:the )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?\\W*$"))
w($,"eHH","dA2",()=>A.A("^\\W*(?:(?:please|can you|i want to|let's|i)\\W+)*(move|moved|transfer|transferred|shift|shifted)(?: ([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:dollars?|bucks|quid|pounds?|euros?))?)?\\W*$"))
w($,"eIi","dAA",()=>A.A("^\\W*((?:(?:no|sorry|wait|actually|not|i mean)\\W+)*)(?:(from|to|into|onto) (?:(?:the|my|our) )?([a-z][a-z ]*?)|([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eHB","dzY",()=>A.A("^\\W*(?:(?:and|but|oh|then|so|also|still|there was)\\W+)*(?:(?:(?:i|we)(?:'d|'ve)? )?(?:(?:still|also|even|just) )?(?:had|have|used|redeemed|got|with|there was|they gave (?:me|us)|gave (?:me|us)) (?:still )?(?:(?:a|an|my|some|the) )?(?:[a-z]+ )?(?:voucher|coupon|discount|cash ?back|points|refund)(?: (?:left|for (?:it|that)))?|(?:(?:i|we)(?:'d|'ve)? )?(?:used|redeemed|paid part with) (?:(?:a|an|my) )?gift card|(?:(?:i|we)(?: also)? )?(?:gave|took|brought|sent) (?:something|one thing|one|some of it) back|(?:(?:i|we)(?: also)? )?(?:returned|took back|gave back|sent back|brought back) (?:something|one thing|one|some of it)|(?:one |the |a |an |my )?[a-z][a-z' -]*? (?:is|are|was|were|went|goes|has to go|will go|have to go)(?: going| sent)? back|(?:(?:i'm|i am|we're|i'll|i|we) )?(?:returning|returned|return|sent back|sending back|took back|taking back) (?:one|the|a|an|my|some) [a-z][a-z' -]*?|(?:(?:i|we) )?(?:took|sent|brought|gave) (?:one|the|a|an|my) [a-z][a-z' -]*? back|(?!(?:i|we|they|it|that) )(?:my )?[a-z]+ (?:gave|gives|is giving|owes|sent|is paying|paid) (?:me|us)(?: back)?|(?:a |the )?(?:discount|deduction)|(?:minus|less) (?:the |a )?(?:deposit|voucher|coupon|discount))(?:\\W+(?:(?:for|of|was|it was|about|worth|minus)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?|\\W+(?:of|for|was))?\\W*$"))
w($,"eHW","cXB",()=>A.A("^\\W*(?:the )?((?:second to last|second last|last|first|second|third|top|bottom)(?: one)?|one before last)\\W*$"))
w($,"eIw","dAL",()=>A.A("^\\W*(?:(?:no|but|oh)\\W+)*(?:the )?(last|first|second|third) (?:amount|price|sum|number) (?:is|was) (?:too (?:high|low|much|little)|wrong|off|not right)\\W*$"))
w($,"eH2","dzs",()=>A.A("^\\W*(?:please )?(increase|raise|reduce|lower|decrease)(?: (?:the )?([a-z][a-z'\u2019& -]*?))? by ([$\xa3\u20ac]?\\d[\\d.,]*)( cents?| pence)?(?: ?(?:dollars?|pounds?|euros?))?\\W*$"))
w($,"eHu","dzR",()=>A.A("^\\W*half ([a-z][a-z ]*?),? (?:and )?half ([a-z][a-z ]*?)\\W*$"))
w($,"eIb","dAu",()=>A.A("^\\W*(?:(?:please|add|create|a|the|make|set up)\\W+)*(?:new )?(?:(?:recurring|fixed|regular|monthly) (?:payment|cost|expense|one|entry|booking)|standing order|direct debit)\\W*$"))
w($,"eHd","dzC",()=>A.A("\\d.* (?:each|per person|per head|a head|a person|each person|apiece)\\W*$"))
w($,"eIG","dAU",()=>A.A("^\\W*(?:please )?(?:(?:delete|remove|clear) (?:everything|all|all of (?:it|them))|(?:everything|all) (?:gone|away))\\W*$"))
w($,"eH0","dzq",()=>A.A("^\\W*(?:(?:just|but|only|except|apart from|keep|not)\\W+)+(?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eHJ","dA4",()=>A.A("^\\W*(?!(?:and|then|also) )[a-z][a-z' ]*? [$\xa3\u20ac]?\\d[\\d.,]*\\W*$"))
w($,"eH6","dzw",()=>A.A("^\\W*(.+?) ((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eII","dAW",()=>A.A("^\\W*(?:what|how much|where|when|let me|i think it|i don't)\\b[^\\d]*$"))
w($,"eHo","dzM",()=>A.A("\\b(?:presents?|gifts?|flowers|bouquet)\\b"))
w($,"eHe","dzD",()=>A.A("^(.*[a-z].*\\d.*?)[\\s,]+of (?:that|which|it) ([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$"))
w($,"eHD","dA_",()=>A.A("^\\W*(?:(?:or|hm+|but|oh|wait)\\W+)*(?:wasn['\u2019]?t (?:it|that)|was(?:n['\u2019]?t)? (?:it|that)(?: not)?|(?:maybe|perhaps) (?:it was|that was)?|it (?:might|could|may)(?: also| well| even)* (?:have been|be)|(?:might|could|may)(?: also| well| even)* (?:have been|be)|could it (?:be|have been)) ?(?:more like )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: too| as well| also)?\\W*$"))
w($,"eIM","dB_",()=>A.A("^\\W*(?:(?:yes|yeah|yep|yup|right|correct|exactly)\\W+)+(?:(?:it was|that was|it is)\\W+)?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eIL","dAZ",()=>A.A("^\\W*(?:(?:yes|yeah|yep|yup|right|correct|exactly|it was|it did|that's it|that's right)\\W*)+$"))
w($,"eHO","dA9",()=>A.A("^\\W*(?:(?:no|nope|nah|not|actually|it's fine|it is fine|that's fine|it wasn't|leave it|it was right|was right|it's right|that's right|as it was|all good|never ?mind)\\W*)+$"))
w($,"eHv","dzS",()=>A.A("^\\W*(?:(?:and|i|we|so)\\W+)*(?:(?:gave|handed)(?: (?:them|him|her|over))?|paid with)(?: (?:a|an))? (?:([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?|(five|ten|twenty|fifty|hundred|fiver|tenner))(?: (?:bill|note))?\\W*$"))
w($,"eHq","dzN",()=>A.A("\\b(?:back|change)\\b|^\\W*[$\xa3\u20ac]?\\d[\\d.,]*\\W*$"))
w($,"eIu","cXE",()=>A.A("^\\W*(?:(?:oh|no|actually|ah|wait|nah|just|please)\\W+)*(?:(?:leave|keep|put) (?:it|that|them|everything)(?: all)?(?: back)? (?:together|as one|whole|in one)|don['\u2019]?t split (?:it|that)(?: up)?|no split)\\W*$"))
w($,"eI8","dAr",()=>A.A("^\\W*(?:(?:no|please|can you)\\W+)*(put|move|book|change) (?:that|it)( (?:in|into|under|to) .+)$"))
w($,"eHV","dAf",()=>A.A("^\\W*(?:(?:and|oh|about|with|regarding|for|no|wait|i mean)\\W+)*(?:the |my )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eHx","dzU",()=>A.A("^\\W*(?:i|we) paid(?: (?:for )?(?:it|that|them|those))? (?=in|with|by|from|cash|yesterday|on)"))
w($,"eIg","dAy",()=>A.A("^\\W*(?:(?:i|we|i'm|i am|we're|we are|are|were|will|i'll|was|is|and)\\W+)*(?:splitting|split|sharing|share|shared)(?: (?:it|that|them|those|both|this))?(?: (?:with|between) [a-z ]+| in half| equally| half and half)\\W*$"))
w($,"eHj","dzH",()=>A.A("^\\W*(?:everything|all)(?: of (?:it|them))? (?:from|since|starting (?:with|from)) (?:the |my )?([a-z][a-z'\u2019& -]*?)(?: on| onwards?| down)\\W*$"))
w($,"eIH","dAV",()=>A.A("\\bthe one (?:with|for|that was|that cost) (?:the )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"))
w($,"eHX","dAg",()=>A.A("^\\W*(?:(?:and|but|oh)\\W+)*one of (?:them|those|these) ((?:was|were|is) .+?)\\W*$"))
w($,"eGV","dzl",()=>A.A("^\\W*and (?:(?:that|it) was )?((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eHF","dA1",()=>A.A("^\\W*(?:please )?(?:make|merge|combine|join|turn|put) (?:those|these|the|them|all|both)(?: (two|three|of (?:them|those)))? (?:into |in |as )?(?:one|a single(?: one)?)(?: (?:entry|booking|purchase|thing))?\\W*$"))
w($,"eHm","dzK",()=>A.A("^\\W*(?:(?:i|we|and|so)\\W+)*(?:gave|paid with|handed over)(?: (?:them|him|her))?(?: a)? ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?:,| and| then)+(?: (?:i|we))?(?: (?:got|received))? ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:back|in change|change)(?: (?:at|from|in) (?:the )?([a-z].*?))?\\W*$"))
w($,"eH4","dzu",()=>A.A("^\\W*(?:(?:by|with|in)\\W+)?(?:card or cash|cash or card)\\W*$"))
w($,"eHY","dAh",()=>A.A("^\\W*(?:(?:by|with|in|the)\\W+)?card(?: please)?\\W*$"))
w($,"eGP","dzf",()=>A.A("^\\W*(?:(?:that's|that is|so|which is|it's|or|that was)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:a|per|each) (?:night|day|week|month|person|head|ticket|piece)\\W*$"))
w($,"eIC","dAQ",()=>A.A("^\\W*up to ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eI7","dAq",()=>A.A("(?<=[a-z0-9])[\\s,.!]+(?:please|thanks|thank you|cheers)(?:[\\s,.!]+(?:please|thanks|thank you))*[\\s,.!]*$"))
w($,"eHR","dAb",()=>A.A("^\\W*(?:(?:okay|ok|alright|so|well)[\\s,.]+)+(?=[a-z]{3,}.*\\d)"))
w($,"eHK","dA5",()=>A.A("^\\W*([a-z][a-z'\u2019& -]*?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eIo","dAG",()=>A.A("^\\W*(?:(?:yes|yeah|yep|okay|ok|just|then|no)\\W+)*(?:(?:i'll|i will|we'll|let me|let's|i'd) )?(?:take|go with|use|put down|let's say|let's take|make it) (?:the )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: then)?\\W*$"))
w($,"eIE","dAS",()=>A.A("^\\W*(?:(?:and|oh|but|also)\\W+)*(?:(?:some|part) of (?:it|that) (?:was|were)|(?:that|it|this) (?:also )?(?:included|includes|had|contained)|there (?:was|were) (?:also )?(?=.*\\b(?:in|on) (?:there|it|that)\\b)) ?(?:(?:some|a|an|the|also) )*([a-z][a-z'\u2019& -]*?)(?: (?:in|on) (?:there|it|that))?(?: too| as well| also)?\\W*$"))
w($,"eIs","cXD",()=>A.A("\\b(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?:(?: times| x) (?=.*\\d)| [a-z]+s at (?=\\D?\\d))"))
w($,"eHN","dA8",()=>A.A("^\\W*(?:(?:no|sorry|wait|actually|i mean)\\W+)+(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: times)?\\W*$"))
w($,"eH1","dzr",()=>A.A("^\\W*(?:(?:everything|all)(?: of (?:it|them))? (?:except|but|apart from)|except|apart from)(?: for)? (?:the |my )?([a-z][a-z'\u2019& -]*?),? (?:(?:those|these|they|the others|the rest|everything|all of (?:it|them))(?: is| are| was| were|'re|'s)|is|are|was|were|goes in|goes under|belongs? in) (?:all )?(?:(?:in|under) )?([a-z][a-z ]*?)\\W*$"))
w($,"eH3","dzt",()=>A.A("\\b(?:\\d+|one|two|five|ten|fifteen|twenty) (?:more )?(?:minutes?|mins?|hours?|seconds?|degrees)\\b(?=.*\\b(?:left|until|till|then|more|to go|away|late|early|outside|ago)\\b)|^(?!\\W*(?:that|it)(?:'s| is| was)?\\b)[^\\d]*\\bin (?:\\d+|a|two|three|a few) (?:days?|weeks?|months?)\\b|\\b(?:in|for|another) \\d+ (?:more )?(?:minutes?|mins?|hours?|seconds?)\\b|\\b(?:\\d+|one|two|five|ten|fifteen|twenty) more (?:minutes?|mins?|hours?|seconds?)\\b|\\b(?:in|after|turn|left|right|straight)\\b.*\\b\\d+ (?:meters?|metres?|feet|yards?|blocks?|miles?|kilometers?|km)\\b|^\\W*(?:(?:he|she|it|they|tim|lisa) (?:turns|is turning)|channel) \\d+\\b|\\b(?:is|starts|leaves|opens|closes|ends) at \\d{1,2}\\W*$|\\b(?:first|second|third|fourth|ground) floor\\b|\\b(?:code|pin|password|number) is \\d+\\W*$|\\b(?:won|lost|win|lose|leading|losing|winning|score|it's|drew|playing)\\b.*\\b\\d+ (?:to|nil|all|zero|:|-) ?\\d*\\b|\\b(?:call|dial) (?:\\d{3}|\\d{2} \\d)\\W*$|\\b(?:ring|phone) (?:911|999|112|101|111)\\W*$|\\b\\d+ (?:percent|%) (?:battery|left)\\b"))
w($,"eIh","dAz",()=>A.A("\\bthe (?:(bigger|larger|higher|more expensive|pricier)|(smaller|lower|cheaper|less expensive))(?: one| amount| entry)?\\b(?! than)"))
w($,"eI3","dAm",()=>A.A("^\\W*(?!(?:i|we|they|that) )(?:(?:and|oh|but)\\W+)*(?:my )?[a-z]+ (?:paid|pays|is paying|covered|covers) (?:for )?(?:all|everything|both|the whole thing|the lot)(?: of (?:it|that|them|those))?\\W*$"))
w($,"eI2","dAl",()=>A.A("^\\W*(?:(?:and|so|another)\\W+)*(?:\\d|1[0-2]|one|two|three|four|five|six) (?!dollars|bucks|pounds|euros|cents|quid)(?:more )?(?:[a-z]+ )?[a-z]+s,? please\\W*$"))
w($,"eHn","dzL",()=>A.A("^\\W*(?:(?:i|we) )?(?:gave|paid(?: with| # with))\\b(?=.*#).*\\d.*\\bback\\b(?!.*[a-z].* #)"))
w($,"eIl","dAD",()=>B.c([A.A("(?:(?<![\\d.,])\\d|\\b(?:one|two|three|four|five|six|seven|eight|nine|eleven|twelve|[a-z]+teen)) # hundred\\b"),A.A("\\d # (?:a|per) head\\W*$"),A.A("^\\W*(?:i |we )?got ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # off (?:the|my|a|our) "),A.A("^\\W*(?:i |we )?gave ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # for (?:the|my|an?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? [a-z]"),A.A("\\d # (?:divided |split )?between (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\W*$"),A.A("\\bgift card on ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # (?:at|for|in) "),A.A("\\bfound .* in # my "),A.A("\\d\\S* # (?:i )?(?:only kept|kept only) the "),A.A("^\\W*(?:i )?paid (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:payments|installments) # of "),A.A("\\bsplit .*\\d.* # (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"),A.A("\\b(?:shared|split) .*\\d.*\\d\\S* # for me\\W*$"),A.A("\\bfound (?:an? )?(?:\\D?\\d\\S*|tenner|fiver|twenty|fifty) # in (?:my|the|an?) "),A.A("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:movie|cinema|concert|theater|theatre) # tickets "),A.A("^\\W*(?:i )?won \\D?\\d\\S* # (?:on|in|at|from) "),A.A("^[^\\d]*[a-z] and [a-z]+ # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? (?:and )?[a-z]+ ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("\\bice # cream\\b|^\\W*paid # with \\d"),A.A("\\b\\d+ [a-z]+ and \\d+ # [a-z]+ for ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("\\bnew category # [a-z]+, [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.A("\\bnew category [a-z]+, # [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.A("\\b(?:first|second|third) class # ticket\\b"),A.A("([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:on|for|at) (?:an?|the|my) # [a-z][a-z ]*\\W*$"),A.A("\\b(?:to|from|into) (?:my |the )?savings # account\\b"),A.A("^\\W*(?:an? |the )?escape # room\\b|^\\W*(?:at )?five # guys\\b"),A.A("^\\W*(?:a |the )?new category # [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("\\bfrom \\D?\\d\\S* (?:down )?to # \\D?\\d\\S*\\W*$"),A.A("\\bless than # (?:usual|normal|before)\\W*$"),A.A("\\bblack # friday\\b"),A.A("\\band (?:one|another|another one) # (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("\\band # (?:one|another|another one) (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("^\\W*(?:at )?five guys,? # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("^\\W*[a-z][a-z ]* # \\d+(?:\\.\\d+)? (?:thousand|grand|k)\\W*$"),A.A("^\\W*(?:1/2|half an?|an?|\\d) (?:pounds?|kilos?|pints?|gallons?|dozen)(?: of)? [a-z][a-z ]* # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("^\\W*(?:an? |the )?table for (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("\\b(?:originally|normally|usually|was|were) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? # (?:i |but )?(?:paid|now) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("\\b(?:reduced|down|marked down) from ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # to ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("[a-z] ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? # (?:and )?i(?: only)? (?:pay|paid|owe) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? of (?:it|that)\\W*$"),A.A("^\\W*size \\d+ # [a-z]"),A.A("\\b(?:piano|guitar|swimming|driving|riding|tennis|music) # lessons?\\b"),A.A("\\bschool # trip\\b|\\b(?:split|cut) in # half\\b|\\bhalf # of (?:it|that)\\b"),A.A("\\b(?:returned|sent|brought|took) .*\\bgot # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? back\\W*$"),A.A("\\blast (?:night|week|weekend)'?s # [a-z]"),A.A("^\\W*\\d{1,3} # [1-9]\\d (?:at |from )?(?!of\\b|for\\b|and\\b|dollars?\\b|bucks\\b|percent\\b|euros?\\b|pounds?\\b|cents?\\b|each\\b|minutes\\b|more\\b)[a-z][a-z ]*\\W*$"),A.A("\\bthe night # before last\\b|\\bthe night before # last\\b"),A.A("\\bthe day # before yesterday\\b|\\bthe day before # yesterday\\b"),A.A("\\b(?:a|\\d+|two|three) (?:days?|weeks?|months?) # ago\\b"),A.A("\\b(?:dog|cat|pet|bird|fish|baby) # (?:food|litter|toys?|treats)\\b"),A.A("^\\W*[a-z][a-z ]* # deposit ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("^\\W*[a-z]+ # [a-z]+ deposit ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("\\bthe (?:other|second|first) time # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.A("\\bthe day after # tomorrow\\b"),A.A("\\b(?:hours|hrs) # at ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.A("\\bnew category for # (?:it|that|this|them)\\W*$"),A.A("(?:\\d|\\b(?:two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty)) # and a half(?: (?:dollars?|bucks|pounds?|euros?|quid))?\\W*$"),A.A("(?:\\d|\\b(?:two|three|four|five|six|seven|eight|nine|ten)) # (?:oh|o) (?:[1-9]|one|two|three|four|five|six|seven|eight|nine)\\W*$"),A.A("(?:,|\\band) (?:today|yesterday|(?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day) # (?!and\\b)[a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.A("\\b(?:all|both)(?: of (?:them|those))? # (?:monthly|weekly|yearly|every (?:month|week|year)|yesterday)\\b"),A.A("\\b(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) # of (?:us|them)\\b"),A.A("\\b(?:move|moved|transfer|transferred|withdrew) # (?:an? hundred\\b|(?:an? )?\\D?\\d)"),A.A("\\b(?:on )?the \\d{1,2}(?:st|nd|rd|th) # (?:of )?(?:each|every) month\\b"),A.A("^\\W*(?:(?:i|we)\\W+)?(?:sold|bought|got) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: [a-z]+){1,2} # (?:[a-z]+ )?for ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("\\b(?:move|moved|transfer|transferred|put|took|shifted) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # back (?:from|to|into)\\b"),A.A("^[^\\d]*[a-z] # (?:for )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:at|in) (?:the )?(?:airport|station|train station|office|beach|park|mall|hotel|city|town|downtown|stadium|zoo|school|work|market|gate|bar|pool)\\W*$"),A.A("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # and (?:an?|one|some|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ (?:for )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("\\d.*\\b(?:give|gives|gave|pay|pays|paid|paying|sent|sending|owe)\\b.* # (?:back )?(?:each|apiece)\\W*$"),A.A("\\d.*\\b(?:me|us) back # (?:a )?(?:half|third|quarter)\\b"),A.A("\\b(?:reduced|on sale|marked down|on offer) # (?:down )?from \\D?\\d"),A.A("[a-z] (?:there|out|one way) (?:# )?\\D?\\d[\\d.,]*(?: #)?,? (?:# )?(?:and )?(?:the way )?back(?: #)? \\D?\\d[\\d.,]*\\W*$"),A.A("\\b(?:lottery|lotto|payment|installment) # \\d{1,2} (?:out )?of \\d"),A.A("^\\W*for (?:the|my) [a-z]+ # [a-z]+ ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("^[^\\d]*[a-z] (?:twice|(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times) # (?:(?:for|at) )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: each)?\\W*$"),A.A("\\d.*\\b(?:in|over|into)(?: (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))? # (?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) )?(?:monthly )?(?:installments?|instalments?|payments|months)\\b"),A.A("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # [a-z ]+ (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("\\d # over \\d{1,2} months\\b|\\d # (?:litres?|liters?|gallons?|miles|km)\\W*$"),A.A("\\d.*\\bnext # (?:week|month|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\b|\\bday # after tomorrow\\b"),A.A("\\bpump \\d+ # (?:for|at) \\D?\\d"),A.A("\\d.* [a-z]+ # paid (?:for )?(?:both|all|that|it|the|everything)\\b(?!.*\\d)"),A.A("\\d.* [a-z]+ paid(?: for)?(?: the)? # (?:for|the|both|all|that|it|[a-z]+\\W*$)"),A.A("\\d.* (?:it|that) # (?:wasn'?t|was not) \\D?\\d"),A.A("\\d.* (?:it|that) (?:wasn'?t|was not) # \\D?\\d"),A.A("\\d.* (?:it|that) (?:wasn'?t|was not) \\D?\\d[\\d.,]* # (?:earlier |before )?it was \\D?\\d"),A.A("\\d.*\\b(?:mixed|mix|swap|switch) # (?:them|those|the|these)\\b"),A.A("\\boff # with (?:a |the |my )?(?:coupon|voucher|discount|code)\\b"),A.A("\\bfrom [a-z]+ # (?:is|are|has|have|came|just|finally)\\b.*\\b(?:here|in|arrived|there)\\b"),A.A("\\b(?:sent|gave|paid|owes|transferred) (?:me|us) # \\D?\\d(?!.*\\bback\\b)"),A.A("\\b(?:january|february|march|april|may|june|july|august|september|october|november|december) # (?:the )?\\d{1,2}(?:st|nd|rd|th)\\b"),A.A("^\\W*half (?:of )?(?:the )?# "),A.A("\\bcategory for # (?:it|that)\\W*$"),A.A("\\d (?:dollars?|euros?|pounds?|bucks)(?: and)? # \\d{1,2} ?(?:cents?|pence)\\b"),A.A("\\bspent \\d{1,3} # \\d\\d (?:at|in|on|for)\\b"),A.A("\\d.* and (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day) # [a-z].*\\d"),A.A("\\bon(?: the)? # (?:the )?(?:\\d{1,2}(?:st|nd|rd|th)|first|last)\\b")],B.a6("G<d7>")))
w($,"eI1","dAk",()=>A.A("^.*[a-z].*\\d\\S*?((?: (?:dollars?|euros?|pounds?|bucks))?[\\s,.]+[^\\d]*[a-z][^\\d]*)$"))
w($,"eHl","dzJ",()=>A.A("^\\W*(?:(?:and|then|oh|also)\\W+)*(?:my )?[a-z]+ (?:gave|paid|sent) me (?:the )?\\D?\\d\\S* back\\W*$"))
w($,"eIr","dAJ",()=>A.A("^\\W*(?:(?:and|then|oh|also)\\W+)*(?!(?:i|we|he|she|they|so|that|it|no|not|for|at|with|of|got|paid|gave|split|each|minus|plus)\\b)[a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eHt","dzQ",()=>A.A("\\b(?:split|halved|shared) (?:it )?(?:in half|in two|evenly|equally|with [a-z]+)\\W*$"))
w($,"eIm","dAE",()=>A.A("^\\W*\\d+ [a-z]+\\W*$"))
w($,"eHP","dAa",()=>A.A("^\\W*(?:(?:no|that|it|is|was|that's|it's)\\W+)*not (?:in |under )?([a-z][a-z ]*?),? but (?:rather |in |under )?([a-z][a-z ]*?)\\W*$"))
w($,"eIF","dAT",()=>A.A("^\\W*(?:(?:no|oh|wait|actually|but|and|now)\\W+)*(?:(?:that|it|this|the price)(?:'s| has| is)? )(?:just |now |recently )?(?:went up|gone up|went down|gone down|more expensive now|cheaper now|changed|costs (?:more|less) now|more now|less now)\\W*$"))
w($,"eHc","dzB",()=>A.A("^\\W*(?:(?:oh|oops|sorry|no|wait|there's|that's|i|got|have|a|the)\\W+)*(?:typo|(?:digits|numbers) (?:mixed up|swapped|reversed|the wrong way round|are swapped|are mixed up)|(?:mixed up|swapped) the (?:digits|numbers)|wrong digits)\\W*$"))
w($,"eH_","dzp",()=>A.A("^\\W*(?:(?:i'm|i am|we're|we are|i'll|i|we)\\W+)?(?:paying|pay|paid|split|splitting|sharing|share)(?: for)? (?:that|it|this) together(?: with [a-z ]+)?\\W*$|^\\W*(?:my )?[a-z]+ and (?:i|me) (?:are |will |both )?(?:split|splitting|share|sharing|shared|pay|paying|paid)(?: for)? (?:that|it|this)(?: together| half and half)?\\W*$"))
w($,"eHk","dzI",()=>A.A("\\b(?:tomorrow|next (?:week|month|year|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\b"))
w($,"eHZ","dAi",()=>A.A("^\\W*(?:(?:and|but|oh|no|that's|that is|it's|it is|that|it|was|will be|is|not|until|only|just|on|for|due|again|same|the|thing|as well|too|charged|paid|goes out|comes off|the day after|day after)\\W+)*(?:tomorrow|next (?:week(?: (?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)?|month|year|(?:mon|tues|wednes|thurs|fri|satur|sun)day))(?: (?:again|too|as well|morning|evening|afternoon|night))*\\W*$"))
w($,"eIt","dAK",()=>A.A("^\\W*(?:(?:i|we|you|and|oh)\\W+)*(?:pay|buy|get|call|pick up|remember|don't forget|need to|have to|must|should|gotta|got to|will|going to)\\b"))
w($,"eHr","dzO",()=>A.A("^\\W*(?:(?:i|we|i'm|we're|please|and|let's)\\W+)*(?:halve|half|split|splitting|sharing|share|shared|go halves on|only half (?:of|for)|half (?:of|for)|each(?: one)? of (?=.* half)|half (?:of )?(?=each))(?: of| for)? ?(both|all(?: (?:two|three|four|five))?|everything|each(?: one)?|them|those)(?: of (?:them|those|these|it))?(?: (?:with [a-z ]+|half|in half|in two|equally|half and half))?\\W*$"))
w($,"eHs","dzP",()=>A.A("^\\W*(?:the )?last (two|three) (?:(?:i|we) )?(?:(?:am|are|were) )?(?:split|splitting|share|shared|sharing|halved|half)(?: (?:with [a-z ]+|in half|in two))?\\W*$|^\\W*(?:(?:i|we) )?(?:split|share|shared|halve|halved)(?: the)? last (two|three)(?: (?:with [a-z ]+|in half|in two))?\\W*$"))
w($,"eH5","dzv",()=>A.A("^\\W*(?:(?:i|and|just|oh|no|wait)\\W+)*(?:(?:checked|looked at|looked up|double checked)(?: the| my)? ([a-z][a-z'\u2019& -]*?)(?: receipt| bill)?(?: again)?|([a-z][a-z'\u2019& -]*?) (?:checked|looked)(?: it)?(?: up)? again)\\W+(?:(?:it|that|was|is|says|it's|actually)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eHy","dzV",()=>A.A("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?!(?:i|we|it|that|they|you) )((?:my )?[a-z]+) (?:(?:invited|treated) (?:me|us)(?: (?:to|for) (?:it|that))?|(?:got|picked up|took care of|took) (?:the (?:bill|tab|check)|that one))\\W*$"))
w($,"eI4","dAn",()=>A.A("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?!(?:i|we|it|that|you) )(?:my )?[a-z]+ (?:pays|paid|is paying|will pay|covers|covered)(?: for)? (?:(?:the|her|his|their) (?:own )?([a-z][a-z'\u2019& -]*?) (?:herself|himself|themselves|on (?:her|his|their) own)|(?:her|his|their) own ([a-z][a-z'\u2019& -]*?))\\W*$"))
w($,"eHT","dAd",()=>A.A("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?:the |my )?([a-z][a-z'\u2019& -]*?)(?: is| was|'s| goes| went) on (?:my )?(?!(?:me|us|it|that|the|a|my|our|sale|offer|card|cash|credit|debit|paypal|visa|amex|today|yesterday|tomorrow|holiday|vacation|top|hold|time|[a-z]+day|january|february|march|april|may|june|july|august|september|october|november|december)\\b)([a-z]+)\\W*$"))
w($,"eHE","dA0",()=>A.A("^\\W*(?:(?:oh|no|sorry|wait)\\W+)*(?:i meant|i mean|it was|that was) ([a-z][a-z'\u2019& -]*?),? (?:and )?not ([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eHC","dzZ",()=>A.A("^\\W*(?:(?:i|just|and|oh|so|have|i've)\\W+)*(?:looked (?:it )?up|checked(?: (?:it|that|the receipt))?|looked again|checked again)(?: again)?\\W+(?:(?:it|that|was|is|says|it's|actually)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eHI","dA3",()=>A.A("^\\W*(?:(?:and|that|it|was|but)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times\\W*$"))
w($,"eIy","dAN",()=>A.A("(?<!\\b(?:went|there) )\\btwice (?=[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?(?: each)?\\W*$)"))
w($,"eIn","dAF",()=>A.A("^([^\\d]*[a-z]) ([$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?),? ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times)\\W*$"))
w($,"eGU","dzk",()=>A.A("(?<=\\d.*)\\b(both|all (?:of them|three|four)|everything) (?:split|shared|halved)(?: (?:in half|in two|with [a-z ]+|equally|half and half))?\\W*$"))
w($,"eIe","cXC",()=>A.A("[\\s,.]*(?:(?:and|but|i|we|so)\\W+)*(?:\\bsaved (?:me |us )?[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid|percent|%))?(?: (?:with|thanks to|using|from|because of|through) (?:(?:a|the|my|an) )?(?:[a-z]+ )?(?:vouchers?|coupons?|discount|offer|sale|deal|clubcard|loyalty card|points|code|app|card)| (?:on|in) (?:the|a) (?:sale|offer))|^\\W*you saved \\D?\\d[\\d.,]*.*|\\b(?:with|using|had) (?:(?:a|the|my) )?(?:[a-z]+ )?(?:vouchers?|coupons?|discount|offer|code|deal)[\\s,]+(?:(?:and|i|we|that|which)\\W+)*saved (?:me |us )?[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?)\\W*$"))
w($,"eIj","dAB",()=>A.A("^\\W*(?:(?:and|well|okay)\\W+)*(?:(?:so|that makes|makes|which makes|that's|so that's|so that makes|so it's)|(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:bottles|packs|boxes|tickets|pieces|of them)(?: for)?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: (?:for (?:both|two|three|four|us|both of us|all of us|the (?:two|three|four) of us)|together|altogether|in total|total|then|all in all))*\\W*$"))
w($,"eGX","dzm",()=>A.A("^\\W*(?:and|also)\\W+(?:also )?((?:with|by|in|from|on) [a-z ]+?|yesterday|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)(?: too| as well)?\\W*$"))
w($,"eIc","dAv",()=>A.A("^\\W*(both|all (?:three|four|of them|of those)|everything) (?:was|were|is|are|in|with|by|on|from)\\b"))
w($,"eHb","a1Y",()=>B.b("\\d",!0,!1))
w($,"eIz","dAO",()=>A.A("^\\W*(?:and\\W+)?(\\d{1,3}) (\\d\\d)\\W*$"))
w($,"eH7","dzx",()=>A.A("^\\W*((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W+(?:(?:i|we) (?:was|were|went) (?:at|to) )?(.+)$"))
w($,"eGW","cXx",()=>A.A("^\\W*(?:and|then|and then) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eHM","dA7",()=>A.A("^\\W*(?:(?:please|i want to|let me|can you)\\W+)*(?:create|make|add|set up)(?: me)? (?:something new|a new one|one new)\\W*$"))
w($,"eIA","cXG",()=>A.A("^\\W*undo (?:the )?([a-z][a-z'\u2019& -]*?)(?: please)?\\W*$"))
w($,"eGT","dzj",()=>A.A("^\\W*(?:please )?(?:delete|remove) (?:everything|all|all of it|the ones?|all the ones) (?:from|on|of) ((?:last )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eIq","dAI",()=>A.A("^\\W*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? of (?:it|that|this) (?:(?:is|was|are) (?:my )?([a-z]+['\u2019]?s)|(?!(?:i|we|is|was|for) )(?:my )?[a-z]+ (?:pays|paid|is paying|covers|will pay|owes me))\\W*$"))
w($,"eIp","dAH",()=>A.A("^\\W*(?:(?:oh|and|but|i|we|had|have|got|used|with|there was|a|my|the)\\W+)+(\\d{1,2}|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|fifteen|twenty|thirty|fifty) ?(?:percent|%) (?:off )?(?:coupon|voucher|discount)\\W*$"))
w($,"eGY","dzn",()=>A.A("^\\W*(?:(?:can|could|would) you|please)\\b[^\\d]*\\b(?:note|write|jot|enter|log|record|track)(?: (?:that|this|it|something))?(?: down)?(?: for me| please)*\\W*$"))
w($,"eI6","dAp",()=>A.A("^\\W*(?:and )?(?:(?:plus|and|with) (?:the |a )?(?:deposit|shipping|delivery|postage|tax|service charge|booking fee)|(?:the )?(?:shipping|delivery|postage)(?: (?:fee|costs?|charge))?(?: (?:was|is|cost))?)(?:\\W+(?:(?:of|was|it was)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?)?\\W*$"))
w($,"eI0","cNp",()=>A.A("^\\W*(?:(?:it|was|that|for|worth|minus|about|of|were)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: (?:back|off|less|of (?:it|that)))?\\W*$"))
w($,"eHa","dzA",()=>A.A("^\\W*(?:(?:and|then|also)\\W+)*(?:on )?(yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)(?: (?:as well|too|again|also))+\\W*$"))
w($,"eId","dAw",()=>A.A("^\\W*(?:and )?(?:(?:exactly |just )?(?:the )?same(?: thing)?(?: again)?|again),? (?:(?:on|for) )?(yesterday|today|tomorrow|(?:last |next )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"eGS","dzi",()=>A.A("\\b(?:a|one|two|three|four|five|six|\\d+) (days?|weeks?) ago\\W*$"))
w($,"eGR","dzh",()=>A.A("^\\W*(?:no|sorry|wait|actually)\\W+(one|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\W*$"))
w($,"eIf","dAx",()=>A.A("^\\W*(?!(?:i|we|they) )(?:my )?[a-z]+ (?:already )?(?:gave|paid) me (?:that|it|the money)(?: back)?(?: already)?\\W*$"))
w($,"eIx","dAM",()=>A.A("\\b(?:is paying|pays|paid|covers|is covering)(?: (?:for )?(?:it|that))?\\W*$"))
w($,"eI_","dAj",()=>A.A("^\\W*(?:(?:no|only|just|but|well)\\W+)*(?:a )?(half|third|quarter)(?: of (?:it|that))?\\W*$"))
w($,"eHL","dA6",()=>A.A("^\\W*(?:(?:and|then|also)\\W+)*(?:(?:at|to|for) )?(?:the )?([a-z][a-z'\u2019& -]*?) (?:as well|too|also)\\W*$"))
w($,"eHh","dzG",()=>A.A("^\\W*(?:(?:and|also|then)\\W+)*(?:(?:one|another|another one|something|a present|a gift) )?for ((?:my )?[a-z]+?)(?: too| as well| also)?\\W*$"))
w($,"eIK","dAY",()=>A.A("^\\W*(?:(?:no|oh|wait|that's|that was|the)\\W+)*(?:wrong (?:date|day)|(?:date|day) (?:is|was) wrong)\\W*$"))
w($,"eIJ","dAX",()=>A.A("^\\W*(?:please )?(?:(?:write|jot|put|note) (?:(?:it|that|this) )?down|(?:write|put) (?:in )?(?:the )?note|note|memo)\\W*$"))
w($,"eH8","dzy",()=>A.A("^\\W*(?:no|sorry|wait|actually)\\W+(?:on )?(?:the )?(\\d{1,2}(?:st|nd|rd|th))\\W*$"))
w($,"eH9","dzz",()=>A.A("\\bthe \\d{1,2}(?:st|nd|rd|th)\\W*$"))
w($,"eIa","dAt",()=>A.A("[\\s,]*\\b(?:(?:(?:i'm|i am|we're|i'll|i|we)\\W+)?(?:paid|paying|pay|to pay|payable|spread|split)\\W+(?:(?:it|that)\\W+)?)?(?:(?:in|over|on|into|across) )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) (?:monthly |equal )?(?:installments?|instalments?|payments|rates)\\b(?! of)|[\\s,]+(?:paid )?over (\\d{1,2}) months\\b"))
w($,"eHA","dzX",()=>A.A("^\\W*(?:(?:and|but|for|it|runs|still)\\W+)*(?:(?:another|the next)\\W+)?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) (?:more )?(months?|years?)(?: (?:to go|left|more))?\\W*$"))
w($,"eHS","dAc",()=>A.A("^\\W*(?:(?:and|always|starting|starts|due|from|it|is|goes out)\\W+)*(?:on )?the (\\d{1,2})(?:st|nd|rd|th)\\W*$"))
w($,"eI9","dAs",()=>A.A("^\\W*(?:(?:and|but|it|it's|i|i'm|i've|is|have|already|was|we|we're)\\W+)*(?:cancell?ed|cancell?ing|cancel)(?: (?:it|that))? (?:(?:for|in|from|by|at|as of|to|the|end of|until)\\W+)+([a-z]+(?: 20\\d\\d)?)\\W*$"))
w($,"eJh","awo",()=>A.A("\\b(?:together with|ways|cash ?back|on sale|make it|knocked off|sold|hers|pays his|paid his|pay his|going in|paid for (?:me|myself)|siblings|players|we (?:were|are)|equal shares|each|get (?:one|two) free|credit|insurance|trade[ -]in|treated|fifty fifty|50 50|went in on|(?:paid|pay|pays|gave|gives|give) me|(?:took|had|gave me|paid|was for|put in) .*\\d|split|splitting|shared?|sharing|half|halves|halved|third|quarter|dutch|divided?|between|among|each|of us|apiece|a head|per (?:person|head)|off|discount|coupon|voucher|gift card|rebate|percent|cheaper|normally|originally|usually|instead|down from|reduced|back|change|covered|covers?|chipped|chips|owes?|owed|mine|(?:my|our) (?:part|share|portion|bit|cut)|the rest|for me|i (?:only |just )?(?:paid|pay|put in))\\b|%"))
w($,"eJt","dBx",()=>A.A("\\b(?:split|shared?|divided|halves|together)\\b[^|]{0,25}$"))
w($,"eJl","dBq",()=>A.A("\\b(?:a|an|the|my|our|for|to|of|with|by|between|among|and|got|gave|gives|was|is|were|i|he|she|they|me|two|three|four|insurance|discount|marked|knocked|paid|pays|owes?|off|split)\\W*$"))
w($,"eJg","dBm",()=>A.A("^\\W*(?:(?:by|between|among|across|into|in|with|for|all) )*(?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: (?:ways|of us|other|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))))*\\W*$"))
w($,"eJj","dBo",()=>A.A("^\\W*(?:(?:and|but|so|minus|with|less|plus|at|per|each) )*(?:\\D?\\d\\S*(?: (?:percent|%))?(?: (?:off|each|back|tip|discount))?|per person|each)\\W*$"))
w($,"eJm","dBr",()=>A.A("\\b(?:car|bike|ride|scooter)[ -]?shar(?:e|ing)\\b"))
w($,"eJn","dBs",()=>A.A("^\\W*(?:(?:oh|and|then|also|so|but|plus|now)\\b\\W*)+(?=[a-z])"))
w($,"eJs","dBw",()=>A.A("^(.*\\d.*?)(?:,| and| then| also| plus)+ ((?:an? |the )?[a-z][a-z ]* (?:for |was )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))\\W*$"))
w($,"eJr","dBv",()=>A.A("^\\W*((?:an? |the )?[a-z][a-z ]* (?:for |was )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?:,| and| then| also| plus)+ ([a-z].*\\d.*)$"))
w($,"eJo","dBt",()=>A.A("\\b(?:my|our) (share|part|portion|bit|cut|half|third|quarter) of (?:the |our )?((?!it\\b|that\\b)[a-z][a-z ]*?),?(?: (?:is|was|came to|comes to))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))"))
w($,"eJk","dBp",()=>A.A("^\\W*(?:i |we )?(?:paid )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:for|on) my (?:share|part|portion|bit) of (?:the |our )?([a-z][a-z ]*?)\\W*$"))
w($,"eJu","dBy",()=>A.A("\\b(?:yesterday|today|this morning|last night|(?:on |last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day|(?:every|a|per) (?:month|week|year)|monthly|weekly|yearly|(?:with|by|in|on) (?:my )?(?:paypal|(?:credit |debit )?card|cash|credit|debit))\\b"))
w($,"eJp","cXJ",()=>A.A("\\b(?:and i paid the|no|not|don't|both(?! of us)|(?<!of )them|up|each of|instead of splitting)\\b"))
w($,"eJq","dBu",()=>A.A("^\\W*(?:i |we )?paid \\D?\\d\\S* for .*(?:percent|%)|^\\W*(?:(?:i|got|with|at|a|had) )*\\d+ ?(?:percent|%) (?:off|discount)\\b(?! (?:on )?(?:the|a|an|my) \\D?\\d)"))
w($,"eJi","dBn",()=>A.A("\\b(?:i|we|it|that|was|were|is|are|cost|costs|came to|for|on|at|of|the|a|an|my|our|and|but|so|paid|pay|spent|bought|got|had|only|just|now|total|altogether|in total|in all|then|also|with|to|used|bought the round|round|together|me|everyone|all|which|this|from|out|there|normal|money|in)\\b"))
w($,"eeA","pD",()=>B.b("^\\W*(?:(?:um|uh|so|and|that|it|was|were|for|that's|it's|about|like|cost|came to)\\W+)*[$\xa3\u20ac]?\\d[\\d.,\\s]*(?:dollars?|bucks|quid|pounds?|euros?|[$\xa3\u20ac])?(?:\\s*please)?\\W*$",!1,!1))
w($,"efz","cMF",()=>B.b("^\\W*(?:(?:um|uh|er|erm|hm+|wait|hang on|hold on|let me (?:see|think|check)|one sec|a second|so|well|what was it|how much was it)\\W*)+$",!1,!1))
w($,"efr","dcA",()=>B.b("^\\W*(?:(?:um|uh|so|that|it|was|were|for|that's|it's|about)\\W+)*\\d[\\d.,]*\\s*(?:dollars?|bucks|quid|pounds?|euros?)?[\\s,.]+(?:and|then|also|plus)\\s",!1,!1))
w($,"eeY","dcc",()=>B.b("^\\W*(\\d[\\d.,]*\\s*(?:dollars?|bucks|quid|pounds?|euros?)?)[\\s,]+(?:sorry|i mean|i meant|oops|actually|rather|my bad)\\W*$",!1,!1))
w($,"efA","dcG",()=>B.b("^(.*\\d.*?)[\\s,.]+((?:it|that) (?:wasn't|isn't) \\D{0,3}\\d.*\\b(?:it|that) was \\D{0,3}\\d[\\d.]*)\\W*$",!1,!1))
w($,"efm","dcv",()=>B.b("^\\W*\\d{1,3}\\W*$",!0,!1))
w($,"eeN","dc2",()=>B.b("(?:^|\\s)\\d{1,3}$",!0,!1))
w($,"efq","dcz",()=>B.b("[$\xa3\u20ac]?\\d+(?:[.,]\\d{1,2})?",!0,!1))
w($,"eeL","cUS",()=>B.b("^and (?:on )?(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day)$",!1,!1))
w($,"efd","dcp",()=>B.b("^\\W*(?:no|nope|sorry|wait)\\W+(?:only |just )?(.+?) (?:was|were) (yesterday|(?:on |last )?[a-z]+day)\\W*$",!1,!1))
w($,"efh","dcs",()=>B.b("^\\W*percent\\b",!1,!1))
w($,"ef_","dce",()=>B.b("^\\W*(?:please )?(?:make (?:that|it) (?:two|2)|make (?:two|2) (?:out )?of (?:it|that|them))\\W*$",!1,!1))
w($,"eeV","dc9",()=>B.b("^\\W*(?:(?:put|book|file) (?:it|that) )?(?:in|into|under|category|to category) (?:the )?([a-z]{3,}(?: [a-z]{3,})?)\\W*$",!1,!1))
w($,"ef0","dcf",()=>B.b("^\\W*(?:oh |but |that |it |which )*(?:(?:doesn't|does not|didn't) exist|isn't there|there (?:isn't|is no|is not)(?: one)?|not there|i don't have (?:that|it|one))(?: yet)?\\W*$",!1,!1))
w($,"eeI","dc0",()=>B.b("^\\W*(?:then |so |please |just |well )*(?:create|make|add|set up)(?: (?:it|one|that|a new one))?(?: then| please)?\\W*$",!1,!1))
w($,"eeK","dc1",()=>B.b("^(\\W*(?:on )?(?:today|yesterday|[a-z]+day)\\b.*\\d.*?)[\\s,]+(and (?:on )?(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$",!1,!1))
w($,"efc","dco",()=>B.b("^\\W*(?:please )?(?:delete|remove|cancel)\\W*$",!1,!1))
w($,"eeQ","dc5",()=>B.b("^\\W*(?:and|no|then|also|undo|keep)\\b",!1,!1))
w($,"ef1","cUU",()=>B.b("^\\W*(?:oh |no |ah )*(?:never ?mind|forget it|nothing)\\W*$",!1,!1))
w($,"efp","dcy",()=>B.b("^\\W*(?:(?:and|oh|also|then|the rest)\\W*)+$",!1,!1))
w($,"eff","a1A",()=>B.b("^\\W*(?:and|then)\\s+(?:then\\s+)?(?:today|yesterday|(?:on\\s+)?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$",!1,!1))
w($,"eft","dcB",()=>B.b("^(.*\\d\\S*?)((?:[\\s,.]+(?:and|then|also|plus|dollars?|bucks|pounds?|quid|euros?|cents?|pence|[$\xa3\u20ac]))*)[\\s,.]+(?:(?:at|for|the|a|an|some|my)\\s+)*([a-z][a-z&'\u2019 -]+?)\\W*$",!1,!1))
w($,"efa","dcm",()=>B.b("^\\W*((?:and\\s+)?(?:on\\s+the\\s+\\d{1,2}(?:st|nd|rd|th)?\\s+)?(?:(?:of\\s+)?(?:every|each)\\s+month|monthly|a\\s+month|per\\s+month)(?:\\s+on\\s+the\\s+\\d{1,2}(?:st|nd|rd|th))?)[\\s,]+(.*\\d.*)$",!1,!1))
w($,"efu","dcC",()=>B.b("^(?=.*\\b(?:yes|yeah|yep|sure|create|make|add|new|category)\\b)\\W*(?:(?:yes|yeah|yep|sure|ok|okay|good|right|and|then|please|go ahead and|can you|create|make|add|set up|me|for (?:it|that)|a|an|the|new|category|called|named)[\\s,]+)*([a-z]{3,}(?: (?!(?:please|new|category|then|for)\\b)[a-z]{3,})?)(?:[\\s,]+(?:please|as|a|new|category|then|for (?:it|that|those)))*\\W*$",!1,!1))
w($,"efj","dct",()=>B.b("\\b(?:no|nope|not|wait|actually|sorry|oops|meant|mean|instead|rather|wrong|that|that's|it|it's|its|those|them|this(?! (?:time|month|week|year|morning|afternoon|evening))|these|one|ones|both|all|everything|half(?! an? )|third|split|share|shared|each|back|refund|refunded|minus|less|off|discount|tip|tipped|coupon|voucher|deposit|gave|give|owes?|owed|delete|remove|cancel|change|make|same|another|more|total|altogether|first|second|last|other|should|include[sd]?|including|from (?:it|that|them|cash|paypal|savings|checking|my)|of (?:it|that|them|those|which|course)|top|add|covers?|covered|gift card|without|alone|there|down to)\\b",!1,!1))
w($,"efg","dcr",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)*(?!(?:with|for|on|in|at|by|every|monthly|weekly|yearly|daily|or|plus|minus|only|just|like|about)\\b)[a-z]",!1,!1))
w($,"eeJ","cUR",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)*(?:yesterday|today|(?:on |last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day|on (?:the )?\\d[\\d/]*(?:st|nd|rd|th)?)(?: (?:morning|evening|night|afternoon))?,? (?!(?:and|not|it|was|for|at|with|by|or|too|as|every|each|of|only)\\b)(?:(?:i|we|a|an|the|my) (?:had |bought |got |paid )?)?[a-z]{3}",!1,!1))
w($,"eeR","dc6",()=>B.b("\\bhalf (?=(?:the|my|our) [a-z]+[\\s,]+\\D?\\d|price\\b)",!1,!1))
w($,"eeO","dc3",()=>B.b("\\b(?:on )?the (?:first|second|third|last)(?: day)? of (?:every|each|the|january|february|march|april|may|june|july|august|september|october|november|december)\\b",!1,!1))
w($,"eeB","cMB",()=>B.b("\\bwe split the (?:bill|check|tab)[\\s,]+(?:and )?my (?:half|part|share) (?:was|is|came to) (?=\\D?\\d)",!1,!1))
w($,"efw","dcE",()=>B.b("(?<=[a-z]{3}\\W+\\D?\\d[\\d.]*) (?:with|including) (?:the |a )?tip\\W*$",!1,!1))
w($,"eey","dbV",()=>B.b("^\\W*(?:(?:oh|and|well)\\W+)*(?:also|then)\\b.*[a-z]{3}\\D*\\d[\\d.]*\\W*$",!1,!1))
w($,"eeU","dc8",()=>B.b("(?<=[a-z]{3} (?:for )?\\D?\\d[\\d.]*) (?:instead of|down from|reduced from) \\D?\\d[\\d.]*\\W*$",!1,!1))
w($,"efy","dcF",()=>B.b("\\b(?:got|been|get|was) paid\\b|\\b(?:salary|wages?|paycheck|payday|pay ?day)\\b",!1,!1))
w($,"eeX","dcb",()=>B.b("\\blast (?=(?:mon|tues|wednes|thurs|fri|satur|sun)day)",!1,!1))
w($,"eeW","dca",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well|i think|i guess|i believe)\\W+)*(?:it|that) was (?=(?:(?:about|around|like|roughly|maybe) )*(?:\\D?\\d[\\d.]*|(?:(?:a|and|[a-z]+teen|[a-z]+ty|hundred|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve) ?){1,5}) (?:at|for) )",!1,!1))
w($,"efv","dcD",()=>B.b("(?<=[a-z]{3}),? (?:that|it) (?:was|came to|cost) (?=\\D?\\d[\\d.]*\\W*$)",!1,!1))
w($,"eex","cUP",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)+",!1,!1))
w($,"ef7","cMC",()=>B.b("\\b(?:one|two|three|four|five|six|seven|eight|nine|ten|[a-z]+teen|(?:twen|thir|for|fif|six|seven|eigh|nine)ty|hundred|fiver|tenner)\\b",!1,!1))
w($,"ef6","dck",()=>B.b("^\\W*(?:(?:a|an|another) )?"+$.cMC().a+"(?: \\w+)? (?:for|on|at) (?!.*\\b(?:the|an?|my|for|our)\\W*$)",!1,!1))
w($,"ef5","dcj",()=>B.b($.cMC().a+"\\W*$",!1,!1))
w($,"efn","dcw",()=>A.A("^\\W*(?:(?:and|i|we|then)\\W+)*(?:split|splitting|halved?|shared?)(?: (?:it|that|this))?\\W*$"))
w($,"eeT","dc7",()=>A.A("^\\W*(?:in half|in two|half and half|fifty[ -]fifty|50[ /-]50|evenly|equally|down the middle)\\W*$"))
w($,"efs","cUX",()=>A.A("^(\\W*(?:for|at|(?:that|it) was|was) )((?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty|hundred)(?:[ -](?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty|hundred))*)\\W*$"))
w($,"ef2","dcg",()=>A.A("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten) nights at \\D?\\d"))
w($,"eeC","dbX",()=>A.A("\\b(?:minus|less|off|plus|tip|percent|split|times|more|add|discount|divided?|cheaper|knock|take)\\b"))
w($,"efi","cUV",()=>A.A("^\\W*(?:(?:no|nope|sorry|wait|make it|actually|oh|oops|i mean|it was|by|rather)\\W+)+([$\xa3\u20ac]?\\d[\\d.,]*|two|three|four|five|six|seven|eight|nine|ten)( percent)?(?: ways)?\\W*$"))
w($,"efx","cME",()=>A.A("^\\W*(?:(?:oh|ah|wait|no)\\W+)*(?:never ?mind(?: that)?|actually no(?:t)?|no don't|not after all|actually don't|forget (?:it|that)|no,? (?:leave|scrap) (?:it|that)|scrap that|leave it)\\W*$"))
w($,"efo","dcx",()=>A.A("^\\W*(?:(?:i|we|have|need|must|got|to|please|let me|can you)\\W+)*(?:split|divide|break) (?:that|it|this) (?:up|down)\\W*$"))
w($,"efk","dcu",()=>A.A("^\\W*(?:and |but )?(?:the )?rest (?:was|is|were|went on|goes to|for)(?: for)? (?:the |some |my )?([a-z][a-z' &-]*?)\\W*$"))
w($,"efb","dcn",()=>A.A("^\\W*(?:that's|that is|that was|it's|they're) (?:all )?(?:one|a single)(?: thing| entry| purchase| booking| receipt)?\\W*$"))
w($,"eeP","dc4",()=>A.A("^\\W*(?:(?:no|sorry|wait|actually|only|just)\\W+)+(?:(?:a|one) )?(third|quarter|half)\\W*$"))
w($,"eez","dbW",()=>A.A("^\\W*([$\xa3\u20ac]?\\d[\\d.,]*) ([a-z][a-z' ]*?)[\\s,]+(?:and )?(?:the )?rest (?:was |is |for )?([a-z][a-z' ]*?)\\W*$"))
w($,"ef3","dch",()=>A.A("^\\W*(?:not|no|without)(?: the)? ([a-z][a-z' ]*?)(?: after all)?\\W*$"))
w($,"ef9","dcl",()=>A.A("\\b(?:of (?:that|which|it)|from that)\\W+[$\xa3\u20ac]?\\d.*\\band\\W+[$\xa3\u20ac]?\\d"))
w($,"ef8","cMD",()=>A.A("\\b(?:of (?:that|which|it)|from (?:that|it))\\b"))
w($,"eeS","cUT",()=>A.A("\\b(?:altogether|in total|total|all in all|in all|the whole (?:thing|lot|shop))\\b"))
w($,"ef4","dci",()=>B.b("^\\W*(?:(?:and|i|we|so)\\s+)*(?:paid|pay|gave (?:them|him|her))\\s+(?:with\\s+)?(?:a|an)\\s+(?:five|ten|twenty|fifty|hundred|fiver|tenner|5|10|20|50|100)(?:\\s+(?:dollar|pound|euro)?\\s*(?:bill|note))?\\W*$",!1,!1))
w($,"eeD","dbY",()=>B.b("^\\W*(?:(?:and|i|we|so|then)\\s+)*(?:got\\s+)?[$\xa3\u20ac]?\\d[\\d.,]*\\s*(?:dollars?|bucks|pounds?|quid|euros?)?\\s*(?:back|change|in change)(?:\\s+in change)?\\W*$",!1,!1))
w($,"efe","dcq",()=>B.b("^\\W*(?:(?:wait|hm+|oh|um)\\W+)*(?:was|is)\\s+(?:that|it|this)\\s+(?:at\\s+)?([a-z][a-z&'-]+)\\s+or\\s+(?:at\\s+)?([a-z][a-z&'-]+)\\W*$",!1,!1))
w($,"eeG","cUQ",()=>B.b("^\\W*(?:(?:at|by|around|about|until|before|after|it's|like)\\s+)?(?:at \\d{1,2}(?::\\d\\d)?(?: ?(?:am|pm|o'clock))? with [a-z]+|\\d{1,2}(?:[: ]\\d\\d)? ?(?:am|pm|a\\.m\\.|p\\.m\\.|o'?clock))\\W*$",!1,!1))
w($,"eeF","dbZ",()=>B.b("\\b(?:called(?= me| again|\\W*$)|calling|texted|rang|at the door|what time|what's the time|hungry|hello|love you|be right back|coming home|on my way|how are you|see you|good morning|good night|ready yet)\\b",!1,!1))
w($,"eeM","ly",()=>B.b("\\d",!0,!1))
w($,"eeE","avX",()=>B.b("\\b(?:that|that's|it|it's|was|were|is|not|make|change|put|both|all|everything|them|those|forget|cancel|split|half|double|twice|again|same|instead|wrong|first|second|third|last|other|round|undo|only|just)\\b",!1,!1))
w($,"eeH","dc_",()=>B.b("(?:^|\\s)(\\d{1,2})\\s+[a-z]+\\W*$",!1,!1))
w($,"eeZ","dcd",()=>B.b("^\\W*(?:(?:and|but)\\s+)?(?:for|at|from|with|by|of|on|in|to|per|each|every|a\\s+(?:month|week|year|piece)|dollars?|bucks|quid|pounds?|euros?|cents?|pence|back|percent|off)\\b",!1,!1))
w($,"efl","cUW",()=>B.b("^(?:split|share|shared|halve|half|each)\\b",!1,!1))
w($,"eQQ","a21",()=>B.b("^(?:dollars?|bucks?|quid|pounds?|euros?|usd|gbp|eur|dollarydoos)$",!0,!1))
w($,"eLJ","cNu",()=>B.b("^(?:cents?|pence|penny|pennies|p|ct)$",!0,!1))
w($,"eTk","dK0",()=>B.b("([$\xa3\u20ac])?\\s?(\\d{1,3}(?:,\\d{3})+(?:\\.\\d{1,2})?|\\d+(?:[.,:]\\d{1,2})?(?![\\d]))\\s?([$\xa3\u20ac])?(k\\b|p\\b|c\\b|\xa2|%|st\\b|nd\\b|rd\\b|th\\b)?|[a-z\xe0-\xf6\xf8-\xff][\\w\xe0-\xf6\xf8-\xff'&+-]*(?:\\.(?:com|ca|on|made)\\b)?|&|[.,;:!?]|\\+",!1,!1))
w($,"eYV","EB",()=>new A.cvc().$0())
w($,"eYS","dON",()=>{var v=$.EB().gcj()
return v.cg(v,0,new A.cv4(),x.S)})
w($,"eYT","dOO",()=>{var v,u,t=B.D(B.a6("d7"),x.N)
for(v=D.dAT.gdr(),v=v.gH(v);v.k();){u=v.gu()
t.n(0,B.b("(?<![\\w'])(?:"+u.a+")(?![\\w])",!1,!1),u.b)}return t})
w($,"eYP","dOL",()=>H.cTi("restaurant cafe caf\xe9 diner bistro canteen cafeteria pub bar italian chinese indian thai mexican greek pizzeria steakhouse takeaway takeout buffet starbucks\n"))
w($,"eYQ","iS",()=>H.cTi("i i'm im i've ive i'd id i'll me my mine myself we we've we're us our you your he she his her him they them their it it's its this that these those there here\na an the some any another one ones\nam is are was were be been being isn't wasn't weren't do does did didn't done doing have has had having haven't hadn't can could will would should shall may might must\nspent spend spending paid pay paying payed cost costs costing bought buy buying purchase purchased purchasing got get getting gotten grabbed grab picked pick went go going gone took take taking came come had made make making ordered order used use using left dropped drop blew blown splurged treated treat set back shelled forked coughed ran run needed need wanted want put log logged add added record note enter track booked charge charged charges\nfor at in on to from of by with without into onto over under out up off down through about around near between per as via until till since after before during along next\nand or but so then than also plus too again still just only really very quite pretty actually basically literally like well now later earlier first second last finally afterwards afterward\num uh er erm ah oh hmm hm okay ok yeah yes yep yup no nope hey hi hello please thanks thank hey alright right cool great\ntoday yesterday tonight tomorrow morning afternoon evening night noon midnight week weekend month year day days weeks months years ago monday tuesday wednesday thursday friday saturday sunday\njanuary february march april may june july august september october november december\ndollar dollars buck bucks cent cents pound pounds quid pence euro euros penny pennies usd gbp eur worth total totaling altogether approximately approx roughly almost nearly exactly bit\nnew old good nice big small little cheap expensive delicious quick\nwho what when where why how which because if not don't all both each every total sum amount price bill receipt expense expenses transaction entry purchase something thing somewhere anything everything else more less\nplace shop store\nthink guess believe maybe probably say said forgot remember know let's lets\nonce twice time times\nwife husband girlfriend boyfriend\nnothing bad damn shit sorry wait actually mean meant\npeople person persons\ncard debit credit\n"))
w($,"eYR","dOM",()=>B.b("(?<![\\w'])(?:salary|paycheck|pay check|wages?|payday|refund(?:ed|s)?|reimburse(?:d|ment)?|cash ?back|rebate|(?<!(?:card|loan|mortgage|overdraft|debt|credit|financing) )interest(?! (?:on|for|of) (?:my |the |our )?(?:loan|mortgage|credit|debt|car)|[a-z -]*(?:charge|payment|fee))|bonus|dividends?|earned|made (?=\\d)|received|receive|income|incoming|earnings|won|winnings|sold|inherited|inheritance|found (?=\\d|money|some)|got paid|was paid|been paid|i got paid|got my pay|(?:pays?|paid|gave|gives?|sent|venmoed|zelled|paypaled|lent|loaned|transferred|wired|owed) (?:me|us)|from [a-z]+ (?:is here|are here|(?:has |have )?arrived|came in|came through|has come in)|[a-z]+'s \\S*\\d\\S* (?:(?:has )?arrived|came in|came through|is here)|gave (?:everyone|everybody|each of us|all of us|us all)|(?:i'm|i am|i'll be) getting back|i(?:'ll| will)? get back from|(?:got|get) \\S+(?: \\S+)? back(?! home| from (?:the )?(?:store|shop|gym|work))|(?:gave|give|giving|given) (?:me )?(?:\\S+ )?back|returned (?!from|home|to)|stipend|scholarship|child benefit|social security|unemployment|tax return|money back|deposit back|credited|plus side)(?![\\w])",!0,!1))
w($,"eYU","dOP",()=>B.b("(?<![\\w'])(?:i|we) (?:gave|give|sent|lent|loaned|paid back|venmoed|zelled|donated|tipped)(?! (?:me|us)\\b)|(?<![\\w'])(?:accountant|filing) .*tax return|tax return (?:help|prep|preparation|software|fee)|(?:for|paid) (?:my|the) tax return",!0,!1))
w($,"eYX","cYY",()=>{var v,u="kr",t=x.N
t=B.ir($.cYC(),t,t)
t.n(0,"us$","USD")
t.n(0,"bucks","dollar")
t.n(0,"us dollars","USD")
t.n(0,"francs","CHF")
t.n(0,"swiss francs","CHF")
t.n(0,"kroner",u)
t.n(0,"kronor",u)
t.n(0,"krona",u)
t.n(0,"krone",u)
t.n(0,"koruna","CZK")
t.n(0,"rupee","INR")
t.n(0,"rupees","INR")
t.n(0,"shekels","ILS")
t.n(0,"liras","TRY")
t.n(0,"quid","GBP")
t.n(0,"british pounds","GBP")
t.n(0,"pounds sterling","GBP")
v=x.s
t.C(0,E.du("USD",B.c(["american"],v),F.e7,C.bh))
t.C(0,E.du("AUD",B.c(["australian","aussie"],v),F.e7,C.bh))
t.C(0,E.du("CAD",B.c(["canadian"],v),F.e7,C.bh))
t.C(0,E.du("HKD",B.c(["hong kong"],v),F.e7,C.bh))
t.C(0,E.du("NZD",B.c(["new zealand","kiwi"],v),F.e7,C.bh))
t.C(0,E.du("SGD",B.c(["singapore"],v),F.e7,C.bh))
t.C(0,E.du("CZK",B.c(["czech"],v),B.c(["crowns","koruna"],v),C.bh))
t.C(0,E.du("DKK",B.c(["danish"],v),B.c(["crowns","kroner","krone"],v),C.bh))
t.C(0,E.du("NOK",B.c(["norwegian"],v),B.c(["crowns","kroner","krone"],v),C.bh))
t.C(0,E.du("SEK",B.c(["swedish"],v),B.c(["crowns","kronor","krona"],v),C.bh))
t.C(0,E.du("ISK",B.c(["icelandic"],v),B.c(["crowns","krona","kr\xf3na","kr\xf3nur"],v),C.bh))
t.C(0,E.du("PLN",B.c(["polish"],v),B.c(["zloty","zlotys","z\u0142oty"],v),C.bh))
t.C(0,E.du("BRL",B.c(["brazilian"],v),B.c(["real","reais","reals"],v),C.bh))
t.C(0,E.du("CNY",B.c(["chinese"],v),B.c(["yuan"],v),C.bh))
t.C(0,E.du("HUF",B.c(["hungarian"],v),B.c(["forint","forints"],v),C.bh))
t.C(0,E.du("IDR",B.c(["indonesian"],v),B.c(["rupiah","rupiahs"],v),C.bh))
t.C(0,E.du("ILS",B.c(["israeli"],v),B.c(["shekel","shekels"],v),C.bh))
t.C(0,E.du("INR",B.c(["indian"],v),B.c(["rupee","rupees"],v),C.bh))
t.C(0,E.du("JPY",B.c(["japanese"],v),B.c(["yen"],v),C.bh))
t.C(0,E.du("KRW",B.c(["korean","south korean"],v),B.c(["won"],v),C.bh))
t.C(0,E.du("MXN",B.c(["mexican"],v),B.c(["peso","pesos"],v),C.bh))
t.C(0,E.du("PHP",B.c(["philippine","filipino"],v),B.c(["peso","pesos"],v),C.bh))
t.C(0,E.du("MYR",B.c(["malaysian"],v),B.c(["ringgit","ringgits"],v),C.bh))
t.C(0,E.du("RON",B.c(["romanian"],v),B.c(["lei","leu"],v),C.bh))
t.C(0,E.du("THB",B.c(["thai"],v),B.c(["baht"],v),C.bh))
t.C(0,E.du("TRY",B.c(["turkish"],v),B.c(["lira","liras"],v),C.bh))
t.C(0,E.du("ZAR",B.c(["south african"],v),B.c(["rand"],v),C.bh))
t.n(0,"euro","EUR")
t.n(0,"euros","EUR")
t.n(0,"\u20ac","EUR")
return t})})()};
(a=>{a["/WhHClHOvIbrTPKPNy8cNFcXXdw="]=a.current})($__dart_deferred_initializers__);
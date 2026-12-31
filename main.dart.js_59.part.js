((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
zR(d){var w,v,u,t=B.b("^\\d+",!0,!1).q(d),s=d.split(" ")
if(s.length===2){w=B.as(s[0],null)
v=D.Wp.h(0,s[1])
return w+(v==null?0:v)}if(t==null)u=D.Wp.h(0,d)
else{w=t.b[0]
w.toString
u=B.as(w,null)}return u!=null&&u>=1&&u<=31?u:null},
rf(d,e,f){var w=B.aa(B.ah(d,e+1,0,0,0,0,0))
return B.ah(d,e,f>w?w:f,0,0,0,0)},
d_4(d,e){var w=B.ah(B.K(d),B.U(d),B.aa(d),0,0,0,0),v=A.rf(B.K(d),B.U(d),e)
return v.dH(w)?A.rf(B.K(d),B.U(d)+1,e):v},
ehm(d,e){var w,v,u,t=B.b("(?<![^ ])(?:"+("(?:until|till|til|through|ends?(?: in| on)?|ending(?: in)?|stops(?: in)?|expires(?: in)?|runs out(?: in)?) (?:the end of )?(?:("+$.axE()+")(?: (20\\d\\d))?|(20\\d\\d))")+")(?![^ ])",!0,!1).q(d)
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
a1Y(d,e,f){var w,v,u,t,s=B.ah(B.K(e),B.U(e),B.aa(e),0,0,0,0)
A.eea(d,s)
w=new A.cAf(s)
v=new A.cAG()
d.bT(B.b("(?<![^ ])(?:(?:on )?(?:the )?day before yesterday|(?:the )?night before last|(?:the )?other day yesterday)(?![^ ])",!0,!1),new A.cAg(v))
d.bT(B.b("(?<![^ ])(?:(?:from |since )?yesterday(?:'s)?(?: (?:morning|afternoon|evening|night))?|last night(?:'s)?)(?![^ ])",!0,!1),new A.cAh(v))
d.bT(B.b("(?<![^ ])(?:(?:from )?today(?:'s)?|tonight(?:'s)?|this (?:morning|afternoon|evening)(?:'s)?|just now|right now|earlier today)(?![^ ])",!0,!1),new A.cAi(v))
d.bT(B.b("(?<![^ ])(?:(a couple of|a few|a|an|one|\\d{1,3}) (days?|weeks?|months?) ago)(?![^ ])",!0,!1),new A.cAt(v,w,s))
d.bT(B.b("(?<![^ ])(?:(\\d) ((?:mon|tues|wednes|thurs|fri|satur|sun)day)s ago)(?![^ ])",!0,!1),new A.cAw(s,v))
d.bT(B.b("(?<![^ ])(?:(?:(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?last month|last month (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))))(?![^ ])",!0,!1),new A.cAx(v,w,s))
d.bT(B.b("(?<![^ ])(?:(?:on )?(?:last week (?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)|((?:mon|tues|wednes|thurs|fri|satur|sun)day) last week))(?![^ ])",!0,!1),new A.cAy(v,s))
d.bT(B.b("(?<![^ ])(?:(?:some ?time )?last week)(?![^ ])",!0,!1),new A.cAz(v))
d.bT(B.b("(?<![^ ])(?:(?:the )?day after tomorrow)(?![^ ])",!0,!1),new A.cAA(v))
d.bT(B.b("(?<![^ ])(?:tomorrow(?: (?:morning|afternoon|evening|night))?)(?![^ ])",!0,!1),new A.cAB(v))
d.bT(B.b("(?<![^ ])(?:(?:on )?(?:next week (?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)|((?:mon|tues|wednes|thurs|fri|satur|sun)day) next week))(?![^ ])",!0,!1),new A.cAC(v,s))
d.bT(B.b("(?<![^ ])(?:(?:on )?next ((?:mon|tues|wednes|thurs|fri|satur|sun)day))(?![^ ])",!0,!1),new A.cAj(s,v))
d.bT(B.b("(?<![^ ])(?:(?:on )?next week)(?![^ ])",!0,!1),new A.cAk(v))
d.bT(B.b("(?<![^ ])(?:(?:on )?next month)(?![^ ])",!0,!1),new A.cAl(v))
if(!C.b.A(d.a,new A.cAm())){u=new A.cAF(d)
d.bT(B.b("(?<![^ ])(?:(?:(?:from|in|sometime) )?last month)(?![^ ])",!0,!1),new A.cAn(u,v,w,s))
d.bT(B.b("(?<![^ ])(?:"+("(?:(?:in|at|from) )?(?:(?:the )?(early|beginning of|start of|mid|middle of|late|end of) |in )("+$.axE()+")(?! \\d| (?:(?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))")+")(?![^ ])",!0,!1),new A.cAo(s,w,u,v))}d.bT(B.b("(?<![^ ])(?:in (a|\\d{1,2}) (days?|weeks?)(?! (?:trip|pass)))(?![^ ])",!0,!1),new A.cAp(v))
d.bT(B.b("(?<![^ ])(?:(?:on |from |back on )?(?:last |this |this past |past )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)(?:'s)?(?: (?:morning|afternoon|evening|night|lunchtime))?(?! (?:paper|roast|market|league|special)))(?![^ ])",!0,!1),new A.cAq(s,v))
u=new A.cAD(w,s,v)
t=$.axE()
d.bT(B.b("(?<![^ ])(?:"+("(?:on |from )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+t+")(?: (20\\d\\d))?")+")(?![^ ])",!0,!1),new A.cAr(u))
d.bT(B.b("(?<![^ ])(?:"+("(?:on |from )?("+t+") (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2})(?: (20\\d\\d))?")+")(?![^ ])",!0,!1),new A.cAs(u))
d.bT(B.b("(?<![^ ])(?:"+("on (?:the )?(\\d{1,2}) (?:of )?("+t+")")+")(?![^ ])",!0,!1),new A.cAu(u))
d.bT(B.b("(?<![^ ])(?:(?:on|from) (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry|thing)))(?![^ ])",!0,!1),new A.cAv(s,v,w))},
eea(d,e){var w,v=new A.cv9(e),u=new A.cvj(e),t=new A.cvp(e)
d.bT(B.b("(?<![^ ])(?:(?:not|no|isn't|is not|don't make it|no longer|never) (?:a |an )?(?:recurring|repeating|monthly|weekly|regular|fixed|standing order|subscription|recurring one)(?: (?:one|expense|cost|payment|thing))?|(?:just|only) (?:the )?(?:once|one time|this once|one off|one-off)|one[ -]off|one time only|not every (?:month|week|year))(?![^ ])",!0,!1),new A.ctv())
w=new A.cv0(v,e)
d.bT(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month)(?: ,)?(?: (?:starting|always|due|from))? (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry)))(?![^ ])",!0,!1),new A.ctw(w))
d.bT(B.b("(?<![^ ])(?:(?:always |due )?(?:on |at )?the (?:last|end)(?: day)? (?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month))(?![^ ])",!0,!1),new A.ctx(w))
d.bT(B.b("(?<![^ ])(?:(?:always |due )?(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?: day)? (?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month))(?![^ ])",!0,!1),new A.ctI(w))
d.bT(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? ((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:week|month|year|day|monday|tuesday|wednesday|thursday|friday|saturday|sunday)))(?![^ ])",!0,!1),new A.ctT(w))
d.bT(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? (\\d{1,2}) months (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))(?![^ ])",!0,!1),new A.cu3(w))
w=$.axE()
d.bT(B.b("(?<![^ ])(?:"+("(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year) (?:on |in )?(?:the )?("+w+")(?: (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2}))?")+")(?![^ ])",!0,!1),new A.cue(v,t))
d.bT(B.b("(?<![^ ])(?:"+("(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year) (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+w+")|(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+w+") (?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year)|(?:on )?("+w+") (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2}) (?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year)")+")(?![^ ])",!0,!1),new A.cup(v,t))
d.bT(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? (other|second|2|\\d) ?(?:weeks? )?(?:on )?|(biweekly|bi-weekly|fortnightly|(?:every|each)(?: single)? fortnight) (?:on )?|(?:(?:every|each)(?: single)? week|weekly|(?:every|each)(?: single)?) (?:on )?)((?:mon|tues|wednes|thurs|fri|satur|sun)day)s?)(?![^ ])",!0,!1),new A.cuA(v,u))
d.bT(B.b("(?<![^ ])(?:(?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)days)(?! ago))(?![^ ])",!0,!1),new A.cuL(v,u))
d.bT(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? (\\d{1,2}|other|second|third|couple of) (days?|weeks?|months?|years?))(?![^ ])",!0,!1),new A.cuV(v,new A.cvi()))
D.dJW.aK(0,new A.cty(d,"(?:repeats? |repeating |recurring |recurs )?",v))
d.bT(B.b("(?<![^ ])(?:% (?:, )?(?:(?:starting|starts|from|always|due|beginning|and) )*(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry)))(?![^ ])",!0,!1),new A.ctz(e))
d.bT(B.b("(?<![^ ])(?:%(?: (?:and )?%)+)(?![^ ])",!0,!1),new A.ctA())
v=new A.cuW()
d.bT(B.b("(?<![^ ])(?:"+("% (?:, )?(?:until|till|til|through|ending|ends)(?: the end of)?(?: in)? ("+w+")(?: (20\\d\\d))?")+")(?![^ ])",!0,!1),new A.ctB(e,v))
d.bT(B.b("(?<![^ ])(?:% (?:until|till|til|through) (?:the end of )?(20\\d\\d))(?![^ ])",!0,!1),new A.ctC(v))
d.bT(B.b("(?<![^ ])(?:% for (?:the next )?(\\d{1,2}) (months|years|weeks))(?![^ ])",!0,!1),new A.ctD(e,v))},
cAf:function cAf(d){this.a=d},
cAG:function cAG(){},
cAH:function cAH(){},
cAg:function cAg(d){this.a=d},
cAh:function cAh(d){this.a=d},
cAi:function cAi(d){this.a=d},
cAt:function cAt(d,e,f){this.a=d
this.b=e
this.c=f},
cAw:function cAw(d,e){this.a=d
this.b=e},
cAx:function cAx(d,e,f){this.a=d
this.b=e
this.c=f},
cAy:function cAy(d,e){this.a=d
this.b=e},
cAz:function cAz(d){this.a=d},
cAA:function cAA(d){this.a=d},
cAB:function cAB(d){this.a=d},
cAC:function cAC(d,e){this.a=d
this.b=e},
cAj:function cAj(d,e){this.a=d
this.b=e},
cAk:function cAk(d){this.a=d},
cAl:function cAl(d){this.a=d},
cAm:function cAm(){},
cAF:function cAF(d){this.a=d},
cAn:function cAn(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cAo:function cAo(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cAp:function cAp(d){this.a=d},
cAq:function cAq(d,e){this.a=d
this.b=e},
cAD:function cAD(d,e,f){this.a=d
this.b=e
this.c=f},
cAE:function cAE(d){this.a=d},
cAr:function cAr(d){this.a=d},
cAs:function cAs(d){this.a=d},
cAu:function cAu(d){this.a=d},
cAv:function cAv(d,e,f){this.a=d
this.b=e
this.c=f},
cv9:function cv9(d){this.a=d},
cve:function cve(){},
cvj:function cvj(d){this.a=d},
cvp:function cvp(d){this.a=d},
ctv:function ctv(){},
cti:function cti(){},
cv0:function cv0(d,e){this.a=d
this.b=e},
ctw:function ctw(d){this.a=d},
ctx:function ctx(d){this.a=d},
ctI:function ctI(d){this.a=d},
ctT:function ctT(d){this.a=d},
cu3:function cu3(d){this.a=d},
cue:function cue(d,e){this.a=d
this.b=e},
cup:function cup(d,e){this.a=d
this.b=e},
cuA:function cuA(d,e){this.a=d
this.b=e},
cuL:function cuL(d,e){this.a=d
this.b=e},
cvi:function cvi(){},
cuV:function cuV(d,e){this.a=d
this.b=e},
cty:function cty(d,e,f){this.a=d
this.b=e
this.c=f},
cth:function cth(d,e){this.a=d
this.b=e},
ctz:function ctz(d){this.a=d},
ctA:function ctA(){},
ctg:function ctg(){},
cuW:function cuW(){},
ctB:function ctB(d,e){this.a=d
this.b=e},
ctC:function ctC(d){this.a=d},
ctD:function ctD(d,e){this.a=d
this.b=e},
deg(d){return new B.im(A.ebW(d),x.D)},
ebW(d){return function(){var w=d
var v=0,u=1,t=[],s
return function $async$deg(e,f,g){if(f===1){t.push(g)
v=u}for(;;)switch(v){case 0:v=2
return e.b=w,1
case 2:v=C.c.bK(w,"'s")?3:4
break
case 3:v=5
return e.b=C.c.P(w,0,w.length-2),1
case 5:case 4:v=C.c.bK(w,"s'")?6:7
break
case 6:v=8
return e.b=C.c.P(w,0,w.length-1),1
case 8:case 7:s=w.length
v=s>3&&C.c.bK(w,"s")&&!C.c.bK(w,"ss")?9:11
break
case 9:v=12
return e.b=C.c.P(w,0,s-1),1
case 12:v=C.c.bK(w,"es")?13:14
break
case 13:v=15
return e.b=C.c.P(w,0,s-2),1
case 15:case 14:v=C.c.bK(w,"ies")?16:17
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
LS(d){var w,v,u
for(w=new B.mo(A.deg(d).a());w.k();){v=w.b
u=$.F3().h(0,v)
if(u!=null)return u}return null},
dd(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=B.c([],x.k)
for(w=0;v=a0.length,w<v;){if(a0[w].a!==D.ak){++w
continue}u=Math.min($.dWS(),v-w)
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
if(C.b.A(m,new A.cAJ()))break A
l=B.A(m).i("ar<1,i>")
k=new B.ar(m,new A.cAK(),l).a9(0," ")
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
i=i.a===D.ak&&$.j1().j(0,i.c)&&!g}else i=!1
if(i)break A
if(k==="card"){l=C.b.gE(m)
i=$.F3().h(0,"birthday card")
i.toString
n=new A.qe(w,1,k,l.b,i)
break A}if(k==="boots"){i=B.b("^(?:new|of|for|winter|some|my|these|those|leather|rubber|snow|rain|work|cowboy|bought|got|two)$",!0,!1)
i=!i.b.test(j)}else i=!1
if(i){l=C.b.gE(m)
i=$.F3().h(0,"superdrug")
i.toString
n=new A.qe(w,1,k,l.b,i)
break A}i=B.b("^(?:pints?|bottles?|glass|glasses|bag|bowl|cup|pot|plate|shots?)$",!0,!1)
if(i.b.test(k)&&p<a0.length&&a0[o].c==="of"&&A.LS(a0[p].c)!=null)break A
if(k==="top"&&o<a0.length&&a0[o].c==="up")break A
f=A.LS(k)
if(f==null)break A
e=new B.ar(m,new A.cAL(),l).a9(0," ")
l=B.b("^(?:the|a|an|my|our)\\s+",!1,!1)
n=new A.qe(w,u,k,B.fT(e,l,"",0),f)}--u}if(n==null&&a0[w].c.length>=6)n=A.edf(a0[w],w)
if(n==null)w=o
else{d.push(n)
w+=n.b}}return d},
edf(d,e){var w,v
if(d.a===D.ak&&$.j1().j(0,d.c))return null
w=d.c
v=$.edn.cH(w,new A.coo(w))
return v==null?null:new A.qe(e,1,w,d.b,v)},
deY(d,e){var w,v,u=d.length,t=e.length
if(u<t)return A.deY(e,d)
w=0
for(;;){if(!(w<t&&d[w]===e[w]))break;++w}if(w===u)return!1
v=w+1
return u===t?C.c.a7(d,v)===C.c.a7(e,v):C.c.a7(d,v)===C.c.a7(e,w)},
nn(d,e,f){return new A.DX(d,B.b("^(?:"+e+")$",!0,!1),B.b("\\b(?:"+e+"|"+f+")",!0,!1))},
cVg(d){var w=B.B(d.toLowerCase(),"&","and"),v=B.b("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1)
return C.c.U(B.B(w,v," "))},
e_V(d){var w=d.length
return w>3&&C.c.bK(d,"s")&&!C.c.bK(d,"ss")?C.c.P(d,0,w-1):d},
xw(d){var w=C.c.bW(A.cVg(d),B.b("\\s+",!0,!1))
return new B.ar(w,A.dgh(),B.A(w).i("ar<1,i>")).a9(0," ")},
Gg(d,e){var w,v,u,t,s,r,q
if(d.length===0)return null
w=B.A(d).i("n<1>")
v=w.i("w.E")
u=B.x(new B.n(d,new A.aGG(),w),v)
t=B.x(new B.n(d,new A.aGH(),w),v)
w=new A.aGJ()
v=new A.aGK()
if(t.length!==0){s=C.b.gE(t)
if(u.length===0)return s
r=A.d6Q(u)
if(v.$1(s))q=w.$1(r)||v.$1(r)
else q=!1
if(q)return s
if(w.$1(s)&&v.$1(r))return s
w=s.e.a
if(w.length!==0)w=C.b.gE(w)===B.a3(r.e.a)&&D.eHX.j(0,C.b.gE(w))||D.eH4.j(0,r.c)
else w=!1
if(w)return s
return r}r=A.d6Q(u)
if(v.$1(r))v=C.b.A(u,w)||C.b.A(e,new A.aGI())
else v=!1
if(v){w=B.a3(new B.n(u,w,B.A(u).i("n<1>")))
return w==null?r:w}return r},
d6Q(d){var w=B.A(d).i("n<1>"),v=new B.n(d,new A.aGA(),w)
if(!v.ga2(0))return v.gE(0)
w=B.a3(new B.n(d,new A.aGB(),w))
return w==null?C.b.gE(d):w},
qe:function qe(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cAJ:function cAJ(){},
cAK:function cAK(){},
cAL:function cAL(){},
coo:function coo(d){this.a=d},
DX:function DX(d,e,f){this.a=d
this.b=e
this.c=f},
aGy:function aGy(d){this.a=d
this.b=$},
aGz:function aGz(){},
aGL:function aGL(d){this.a=d},
aGM:function aGM(d){this.a=d},
aGN:function aGN(d){this.a=d},
aGC:function aGC(d,e){this.a=d
this.b=e},
aGD:function aGD(d){this.a=d},
aGE:function aGE(d){this.a=d},
aGF:function aGF(d){this.a=d},
aGG:function aGG(){},
aGH:function aGH(){},
aGJ:function aGJ(){},
aGK:function aGK(){},
aGI:function aGI(){},
aGA:function aGA(){},
aGB:function aGB(){},
eeI(d){var w,v,u,t,s,r,q,p=d.h(0,2)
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
return p}}if(w<=12)t=$.dgf&&v<=12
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
return"on "+C.ce[s-1]+" "+r+p+q},
dgg(d){var w,v,u,t=null,s=B.ao(B.ao(d,$.dTA(),A.ehn(),t),$.dVe(),new A.cAN(),t),r=$.dKE(),q=B.ao(B.ao(B.ao(B.B(s,r,"a hundred"),$.dNE(),new A.cAO(),t),$.dQe(),new A.cAP(),t),$.dQK(),new A.cAQ(),t)
for(s=$.dJS(),r=s.length,w=0;w<s.length;s.length===r||(0,B.o)(s),++w){v=s[w]
q=B.B(q,v.a,v.b)}for(s=$.dS7(),r=s.length,w=0;w<s.length;s.length===r||(0,B.o)(s),++w){v={}
u=s[w]
v.a=null
v.a=u.b
q=B.ao(q,u.a,new A.cAR(v),t)}return q},
cAN:function cAN(){},
cAO:function cAO(){},
cAP:function cAP(){},
cAQ:function cAQ(){},
cAR:function cAR(d){this.a=d},
cVh(d){var w=J.Mq(d)
C.b.ci(w,new A.aGP())
return new B.ar(w,B.awf(),B.A(w).i("ar<1,i>")).a9(0,"|")},
xx(d){return B.b(d,!1,!1)},
cVi(d){var w=B.b("\\s+",!0,!1),v=B.B(d.toLowerCase(),w," ")
w=D.zc.h(0,v)
return w==null?$.awX().h(0,v):w},
d6T(d){var w,v,u
if(d==null)return null
w=C.c.bW(d.toLowerCase(),B.b("[\\s-]",!0,!1))
v=D.qd.h(0,C.b.gE(w))
v.toString
if(w.length<2)return v
u=D.qd.h(0,w[1])
u.toString
return v>=20&&u<10?v+u:null},
d6R(d){var w=B.dj(C.c.F(B.B(d,",","")," ","."))
return C.h.a4((w==null?0:w)*100)},
e_X(d){var w,v,u,t=$.diX().q(d)
if(t!=null){w=t.b[2]
w.toString
w=!E.ES(w)}else w=!0
if(w)return null
w=t.b
v=w[2]
v.toString
v=A.cVi(v)
v.toString
u=B.b("\\b(?:all|both|every)",!1,!1)
w=w[1]
w.toString
return new B.YF(u.b.test(w),v)},
d6S(d,e){var w=C.e.S(d,100)===0&&!E.cZY(E.wR(e).a)?0:2
return C.h.ao(d/100,w)+" dollars"},
e_Y(d){var w,v,u,t=null,s={},r=B.c([],x.f),q=B.ao(d,$.dj2(),new A.aGW(),t)
s.a=q
q=B.ao(q,$.diY(),new A.aGX(),t)
s.a=q
w=new A.aH2(r)
q=B.ao(B.ao(q,$.d0l(),new A.aGY(w),t),$.diW(),new A.aGZ(w),t)
s.a=q
q=B.ao(q,$.d0m(),new A.aH_(s,r),t)
s.a=q
q=B.ao(q,$.diZ(),new A.aH0(r),t)
s.a=q
v=$.dj_().q(q)
w=!1
if(r.length===0)if(v!=null){w=v.b[1]
w.toString
w=E.ES(w)}if(w){w=v.b
u=w[1]
u.toString
u=A.cVi(u)
u.toString
r.push(new B.d(0,u))
s.a="dollars "+B.e(w[2])}if(r.length===0)return t
if(C.b.aJ(r,new A.aH1()))return t
return new A.aGO(s.a,r)},
e_W(d,e){var w,v,u,t,s,r,q,p,o,n,m,l
for(w=e.a,v=x.a,u=B.bi(w,0,v),t=J.a_(u.a),u=u.b,s=new B.bO(t,u);s.k();){r=s.c
r=r>=0?new B.d(u+r,t.gu()):B.a4(B.aW())
q=r.a
p=r.b
if(p.ch!=null||q>=d.length)continue
o=d[q]
r=o.ch
if(r!=null&&o.c===p.c)p.ch=r}u=B.c([],x.m)
for(v=B.bi(d,0,v),t=J.a_(v.a),v=v.b,s=new B.bO(t,v),r=J.am(w);s.k();){n=s.c
n=n>=0?new B.d(v+n,t.gu()):B.a4(B.aW())
q=n.a
o=n.b
if(o.ch!=null&&q<r.gt(w)&&Math.abs(r.h(w,q).a)<Math.abs(o.a)){n=o.ch
n.toString
u.push(new B.d(n,Math.abs(o.a)-Math.abs(r.h(w,q).a)))}}if(u.length!==1)return
w=J.bJ(e.b,new A.aGR())
m=B.x(w,w.$ti.i("w.E"))
if(C.b.cc(m,0,new A.aGS(),x.S)===C.b.gT(u).b)for(w=m.length,l=0;l<m.length;m.length===w||(0,B.o)(m),++l)m[l].ch=C.b.gT(u).a},
aGO:function aGO(d,e){this.a=d
this.b=e},
aGP:function aGP(){},
aGW:function aGW(){},
aGX:function aGX(){},
aH2:function aH2(d){this.a=d},
aGY:function aGY(d){this.a=d},
aGZ:function aGZ(d){this.a=d},
aH_:function aH_(d,e){this.a=d
this.b=e},
aH0:function aH0(d){this.a=d},
aH1:function aH1(){},
aGT:function aGT(d){this.a=d},
aGU:function aGU(d){this.a=d},
aGV:function aGV(){},
aGQ:function aGQ(d){this.a=d},
aGR:function aGR(){},
aGS:function aGS(){},
zC(d,e,f,g){return new A.aqB(d,e,f,g,B.c([],x.R),B.H(x.a))},
zD(d){return B.b(d,!1,!1)},
e8K(d,e){var w,v,u
for(w=e-1;w>=0;--w){v=d[w]
u=v.a
if(u===D.a_||u===D.bW||v.c==="and")return!1
if(u===D.ak){v=$.j1().j(0,v.c)
v=!v}else v=!1
if(v)return!0}return!1},
cYu(d){return C.c.U(new B.ar(B.c(d.b.split(" "),x.s),new A.c4K(),x.C).a9(0," "))},
LC(d){var w,v,u,t,s=d.c.toLowerCase(),r=B.H(x.N)
if(s.length!==0)r.D(0,s)
for(w=s.split(" "),v=w.length,u=0;u<v;++u){t=w[u]
if(t.length>2&&!$.j1().j(0,t))r.D(0,t)}w=d.y
if(w!=null)r.D(0,w.toLowerCase())
return r},
e7t(c4,c5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=null
c5.bT(B.b("(?<![^ ])(?:the (?:very )?(?:(top|bottom) one|one (?:at|on|right at) the (?:very )?(top|bottom)))(?![^ ])",!0,!1),new A.bHh())
w=B.b("^(?:(?:no|please|and|,) )*(?:put|add|bring) (?:the )?(.+?) back(?: in)?(?: please)?$",!0,!1).q(c5.gc_())
if(w!=null){v=B.aB(J.bJ(c4.b,new A.bHi(w)))
if(v!=null){v.e=!0
c4.r.D(0,v)
return!0}}u=c4.b
t=J.bJ(u,new A.bHj())
s=B.x(t,t.$ti.i("w.E"))
if(s.length===0)return!1
A.e7v(c4,c5,s)
t=c5.gc_()
r=B.b(" [.,](?= |$)",!0,!1)
q=C.c.U(C.c.F(B.B(t,r,""),$.d2P(),""))
t=c5.a
r=B.A(t).i("n<1>")
p=B.x(new B.n(t,new A.bHu(),r),r.i("w.E"))
t=B.A(s).i("n<1>")
o=B.aB(new B.n(s,new A.bHC(),t))
if(o==null)o=C.b.gG(s)
r=c5.a
n=new A.zh(c4,u,r,"!!",!1)
m=new A.bHK(n)
l=new A.bHJ(n,c4)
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
if(j==o.b)if(r)r=o.c.length!==0&&A.dd(c5.a).length!==0
else r=!0
else r=!1
if(r){u=c5.a
e=B.c(u.slice(0),B.A(u))
e.pop()
C.b.cN(e,new A.bHD())
c4.a8n(e)
for(u=c4.f,t=u.length,h=0;h<t;++h){v=u[h]
v.z=k
v.d=o.d}return!0}}r=!1
if(p.length>1)if(!(o.x!=null&&o.w!=null)){r=B.b("^(?:make|split|turn|divide)\\b",!0,!1)
r=r.b.test(q)}if(r){d=c4.fc(p[p.length-2],n.ml(o))
a0=c4.fc(C.b.gG(p),n.ml(o))
if(d+a0===Math.abs(o.a)){v=o.aS()
v.db=null
v.bq(a0)
c4.f.push(v)
return l.$2(B.c([o],x.R),new A.bHE(d))}}if(A.e7s(c4,c5.gc_(),q,p,o,n,l))return!0
r=p.length
if(r===0)return A.e7u(c4,q,c5,s,o,n,l)
j=!1
if(o.z!=null)if(r===1){r=B.b("^(?:(?:it|that|which|price|the price)(?:'s|'ll be| will be| is| goes)? )?(?:going |goes |go )?(?:(?:up|down) )?(?:to )?(?:be )?(?:\\$?\\d+ .*\\b(?:from|starting|as of|in|next)\\b|(?:from|starting|as of|in|next)\\b.* \\$?\\d+$)",!0,!1)
if(r.b.test(q)){r=B.b("\\b(?:january|february|march|april|may|june|july|august|september|october|november|december|next (?:month|year))\\b",!0,!1)
r=r.b.test(q)}else r=j}else r=j
else r=j
if(r)return!0
if(p.length===1){a1=C.b.gT(p)
a2=new A.bHL(c4,a1,n)
t=B.b("^(?:(?:better|make|let's|say|call|take|i think|i guess|maybe|perhaps|probably|possibly|it|that|might|may|could|must|have|been|be|was|is|it's|more|like|closer|to|actually|rather) )+\\$?\\d+$",!0,!1)
r=!1
if(t.b.test(q)){t=B.b("perhaps|say|call|take|have been|more like|closer to|better|maybe|might|probably|possibly",!0,!1)
if(t.b.test(q))t=!(o.x!=null&&o.w!=null)
else t=r}else t=r
if(t)return l.$2(B.c([o],x.R),new A.bHF(a2))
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
return l.$2(B.c([o],x.R),new A.bHG(a3,a4,a5))}t=B.b("^\\$?\\d+ off(?: with (?:a |the |my )?(?:coupon|voucher|discount|code|app))?$",!0,!1)
if(t.b.test(q)){a4=c4.fc(a1,D.cm)
if(a4<Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bHH(a4))}t=B.b("^(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))?(?: (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking|reimburses|is reimbursing|refunds)|(?:'s| is) chipping in)|(?:he|she|they)(?:'s|'re|'ll| is| are| will)? (?:giving|gives?|gave|paying|pays?|owes?|sending|sends?) me) \\$?\\d+(?: back)?(?: (?:of|for|towards) (?:it|that))?$",!0,!1)
if(t.b.test(q))t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){a4=c4.fc(a1,D.cm)
if(a4<Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bHI(a4))}if(B.b("^\\$?\\d+ (?:(?:is|are|was|were) for|goes to|go to|is going to) (?:my |the )?([a-z]+)$",!0,!1).q(q)!=null)t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){a6=C.b.kR(c5.a,new A.bHk())
a7=n.YN("of that $1 for "+a6.c,o)
if(a7!=null){c4.r.C(0,a7.a)
u=B.c([],x.R)
for(t=a7.b,r=t.length,j=a6.b,i=j.length===0,h=0;h<t.length;t.length===r||(0,B.o)(t),++h){v=t[h]
v.c=i?j:j[0].toUpperCase()+C.c.a7(j,1)
if(v.b==null)v.b=o.b
u.push(v)}C.b.C(c4.f,u)
return!0}}a8=c4.fc(a1,D.cm)
t=B.b("^(?:(?:i|we|they|then|just) )*(?:(?:got|get|getting) \\$?\\d+ (?:back|refunded)|(?:gave|refunded) (?:me |us )?\\$?\\d+(?: back)?|\\$?\\d+ (?:was |were )?refunded)(?: (?:on|for|from) (?:it|that))?$",!0,!1)
r=!1
if(t.b.test(q)){t=o.a
if(t<0)t=!(o.x!=null&&o.w!=null)&&a8<Math.abs(t)
else t=r}else t=r
if(t)return l.$2(B.c([o],x.R),new A.bHl(a8))
t=B.b("^(?:(?:they|it|that|those) )?(?:was |were |is |are )?(?:(?:originally|normally|usually|reduced from|down from|on sale from|marked down from|instead of) \\$?\\d+|\\$?\\d+ (?:originally|normally|usually|before(?: the sale)?))$",!0,!1)
if(t.b.test(q))return!0
t=B.b("^(?:add|put|plus) (?:another )?\\$?\\d+ (?:more )?(?:on top|on it|on that|to it|to that)$",!0,!1)
if(t.b.test(q)){a4=c4.fc(a1,D.cm)
return l.$2(B.c([o],x.R),new A.bHm(a4))}t=B.b("^i (?:only |just )+paid \\$?\\d+(?: of (?:it|that|them))?$",!0,!1)
if(t.b.test(q)&&a2.$1(o)<Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bHn(a2))
t=B.b("^(?:times|x) \\$?\\d+$",!0,!1)
r=!1
if(t.b.test(q)){t=a1.e
j=t==null
if((j?0:t)>1)t=(j?0:t)<30
else t=r}else t=r
if(t)return l.$2(B.c([o],x.R),new A.bHo(a1))
t=B.b("^(?:minus|less) \\$?\\d+ (?:in |of |from )?(?:[a-z]+ )?(?:points|cash ?back|rewards?|bonus|voucher|coupon|discount|deposit)$",!0,!1)
if(t.b.test(q)&&c4.fc(a1,D.cm)<Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bHp(c4,a1))
a9=B.b("^(minus|less|plus|add|with) (?:a |an )?(\\d{1,2}) percent(?: (?:tip|extra|more|off|discount))?$",!0,!1).q(q)
if(a9!=null)t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){u=a9.b[2]
u.toString
b0=B.as(u,c3)
u=B.b("minus|less",!0,!1)
u=u.b.test(q)
return l.$2(B.c([o],x.R),new A.bHq(b0,!u,q))}b1=B.b("(\\d{1,2}) percent (?:off|discount|less|cheaper|reduction)",!0,!1).q(q)
if(b1!=null){u=b1.b
t=u[1]
t.toString
a9=B.as(t,c3)
u=m.$1(C.c.P(q,0,u.index))
return l.$2(B.c([u==null?o:u],x.R),new A.bHr(a9))}b2=B.b("^(?:(?:that|it|there|they|those) (?:was|were)|i (?:had|got|bought)|make (?:that|it)) (\\d) of (?:them|those|these)$",!0,!1).q(q)
if(b2!=null){u=b2.b[1]
u.toString
b0=B.as(u,c3)
return l.$2(B.c([o],x.R),new A.bHs(b0))}t=B.b("\\b(?:bank|receipt|statement|bill|app|email|invoice)(?: here)? (?:says|said|shows|showed|has|reads|is|was)\\b|\\b(?:receipt|statement)\\b",!0,!1)
if(t.b.test(q)){v=m.$1(q)
return l.$2(B.c([v==null?o:v],x.R),new A.bHt(a2))}t=B.b("^(?:with|including|incl) (?:the |a )?tip(?: (?:it was|it's|that's|that was|it came to))? \\$?\\d+$",!0,!1)
if(t.b.test(q)){a4=a2.$1(o)
if(a4>Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bHv(a4))}b3=B.b("^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]* (?:pays|paid|is paying|will pay|covers|owes me|gives me|gave me|chipped in|is giving me) \\$?\\d+ (?:of|for|towards|toward|on) (.+)$",!0,!1).q(q)
if(b3!=null){t=b3.b
r=t[1]
r.toString
if(new A.bHM().$1(r))v=o
else{t=t[1]
t.toString
v=m.$1(t)}a4=c4.fc(a1,D.cm)
if(v!=null&&a4<Math.abs(v.a))return l.$2(B.c([v],x.R),new A.bHw(a4))}t=B.b("^ref(?: also)? (?:included|includes|contained|contains|has|had)(?: also)? (.+)$",!0,!1)
r=n.rH(q)
r=r==null?c3:r.b
if(t.q(r==null?"":r)!=null){t=m.$1(q)
t.toString
b4=A.LC(t)
r=B.c([a1,D.akF,D.akC],x.U)
for(j=c5.a,i=j.length,h=0;h<j.length;j.length===i||(0,B.o)(j),++h){g=j[h]
b5=!1
if(g.a===D.ak){b6=g.c
if(!b4.j(0,b6)){b5=B.b("^(?:also|includ|contain|has|had)",!0,!1)
b5=!b5.b.test(b6)}}if(b5)r.push(g)}a7=new A.zh(c4,u,r,"",!1).YN(new A.qc(r).gc_(),t)
if(a7!=null){c4.r.C(0,a7.a)
C.b.C(c4.f,a7.b)
return!0}}return!1}r=B.b("^(?:(?:it (?:was|is) |it's )?not|(?:it|that) (?:wasn't|isn't)) \\$?\\d+ (?:earlier |before |though )?(?:but|it was|it's|that was) \\$?\\d+$",!0,!1)
b7=r.b.test(q)
if(b7){v=B.aB(new B.n(s,new A.bHx(c4,p,n),t))
if(v!=null)return l.$2(B.c([v],x.R),new A.bHy(c4,p,n))}r=!1
if(b7){j=p[0].e
if((j==null?999:j)<100){r=p[1].e
r=(r==null?999:r)<100}}if(r){v=B.aB(new B.n(s,new A.bHz(p),t))
if(v!=null)return l.$2(B.c([v],x.R),new A.bHA(p))}t=s.length
r=p.length
if(t===r){b8=B.D(x.a,x.F)
for(b9=0,h=0;h<p.length;p.length===r||(0,B.o)(p),++h){a1=p[h]
c0=C.b.bu(c5.a,a1)
t=new A.qc(C.b.b_(c5.a,b9,c0)).gc_()
j=B.b("(?:^| )[.,](?= |$)",!0,!1)
t=B.B(t,j,"")
j=$.d2P()
c1=C.c.U(B.fT(t,j,"",0))
c2=new A.zh(c4,u,c5.a,"!!",!1).rH(c1)
t=!0
if(c2!=null)if(c2.a.length===1){t=B.b("^ref(?: (?:was|is|were))?$",!0,!1)
j=c2.b
t=!t.b.test(j)}if(t)return!1
b8.m(0,C.b.gT(c2.a),a1)
b9=c0+1}if(b8.a!==s.length||b9!==c5.a.length)return!1
u=b8.$ti.i("b4<1>")
u=B.x(new B.b4(b8,u),u.i("w.E"))
return l.$2(u,new A.bHB(c4,b8,n))}return!1},
e7v(d,e,f){var w,v,u,t,s,r,q,p=new A.bId(f)
e.bT(B.b("(?<![^ ])(?:(?:the one (?:from|on|of) (?:the )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))|((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))'s(?: one)?))(?![^ ])",!0,!1),new A.bI5(d,p))
e.bT(B.b("(?<![^ ])(?:the (?:(cash|paypal|card) one|one (?:(?:i )?paid )?(?:in|with|by|from) (cash|paypal|card)))(?![^ ])",!0,!1),new A.bI6(d,p))
w=B.A(f).i("n<1>")
v=B.x(new B.n(f,new A.bI7(),w),w.i("w.E"))
w=!1
if(v.length===1)if(C.b.gT(v).c.length!==0){w=B.b("^(?:(?:and|but) )*the (?:others|other ones|rest|other \\d) [a-z^@]",!0,!1)
u=e.gc_()
w=w.b.test(u)}if(w){t=C.b.dl(e.a,new A.bI8())+2
w=e.a[t]
if(w.c==="ones"||w.a===D.a_)++t
w=B.c([D.akE],x.U)
C.b.C(w,C.b.dF(e.a,t))
w.push(D.Fo)
for(u=C.b.gT(v).c.split(" "),s=u.length,r=0;r<s;++r){q=u[r]
w.push(A.oQ(q,q.toLowerCase()))}e.a=w}if(f.length>1)e.bT(B.b("(?<![^ ])(?:(?:those|these|the) 2(?: of them)?(?= (?:was|were|are|in|with|by|on|from)|$))(?![^ ])",!0,!1),new A.bI9(f))
e.bT(B.b("(?<![^ ])(?:the (?:first|last) 2(?= |$))(?![^ ])",!0,!1),new A.bIa())
e.bT(B.b("(?<![^ ])(?:the one (?:right |just )?(before|after) (?:the |my )?([a-z][^ ]*))(?![^ ])",!0,!1),new A.bIb(f))
e.bT(B.b("(?<![^ ])(?:(?:everything|all) (?:but|except|apart from|besides)(?: for)? (?:the |my )?[a-z][^ ]*(?: [a-z][^ ]*)? (?:was|were) .+)(?![^ ])",!0,!1),new A.bIc())},
e7s(a5,a6,a7,a8,a9,b0,b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=new A.bHg(b0),a4=a8.length
if(a4===0){a4=B.b("(?:^|[ .,])no [a-z]",!0,!1)
if(a4.b.test(a6)&&J.q(a3.$1(a7),a9))return b1.$2(B.c([a9],x.R),new A.bH_())
w=B.b("^round (?:up )?(.+?)(?: up)?$",!0,!1).q(a7)
if(w!=null){v=a3.$1(w.b[1])
if(v==null)return!1
return b1.$2(B.c([v],x.R),new A.bH0())}u=B.b("^(.+?) (?:(?:got|was|is|were|has been) )?(?:cancell?ed|called off|postponed|can go|should go|has to go)$|^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]*(?:'s| is| will| are)? (?:paying|pays|pay|giving|gives) (?:me|it) back for (.+)$",!0,!1).q(a7)
if(u!=null){a4=u.b
t=a4[1]
v=a3.$1(t==null?a4[2]:t)
if(v==null)return!1
return b1.$2(B.c([v],x.R),new A.bH1())}s=B.b("\\b(?:points|vouchers?|coupons?|discount)\\b.* (?:at|from|for|on) (.+)$",!0,!1).q(a7)
if(s!=null){v=a3.$1(s.b[1])
if(v==null)return!1
for(a4=J.a_(a5.b);a4.k();){t=a4.gu()
t.dy=t===v}return!0}a4=B.b("^(.+?) (?:is|was|looks) (?:wrong|incorrect|not right|off)$|^(?:i'm |i am )?not sure about (.+)$",!0,!1)
t=B.b("!+",!0,!1)
r=a4.q(B.B(a7,t,"wrong"))
if(r!=null){a4=r.b
t=a4[1]
v=a3.$1(t==null?a4[2]:t)
if(v==null)return!1
for(a4=J.a_(a5.b);a4.k();){t=a4.gu()
t.dy=t===v}return!0}q=B.b("^(?:swap|switch) (.+?) (?:and|with) (.+)$|^(.+?) and (.+?) (?:are |were |got )?(?:swapped|switched|mixed up|the wrong way round)$",!0,!1).q(a7)
if(q!=null){a4=q.b
t=a4[1]
p=a3.$1(t==null?a4[3]:t)
t=a4[2]
o=a3.$1(t==null?a4[4]:t)
if(p==null||o==null||p===o)return!1
a4=p.a
t=o.a
return b1.$2(B.c([p,o],x.R),new A.bH8(p,Math.abs(t),Math.abs(a4)))}return!1}if(a4===2){a4=B.b("^(?:(?:i'm|i am) )?not sure (?:if|whether) .*\\bor\\b",!0,!1)
if(a4.b.test(a7)){for(a4=J.a_(a5.b);a4.k();){t=a4.gu()
t.dy=t===a9}return!0}a4=B.b("^(?:the )?\\$?\\d+ (?:was|were|is|should be|should have been) (?:actually |really )?\\$?\\d+$",!0,!1)
if(!a4.b.test(a7))return!1
v=B.aB(J.bJ(a5.b,new A.bH9(a5,a8,b0)))
if(v==null)return!1
return b1.$2(B.c([v],x.R),new A.bHa(a5,a8,b0))}if(a4!==1)return!1
n=C.b.gT(a8)
m=B.b("^(.+?) (?:was )?\\$?\\d+ (?:actually|instead|rather|sorry|not \\$?\\d+)$",!0,!1).q(a7)
if(m!=null){v=a3.$1(m.b[1])
if(v==null)return!1
return b1.$2(B.c([v],x.R),new A.bHb(a5,n,b0))}a4=$.dCy()
if(a4.b.test(a7)&&a5.fc(n,D.cm)<Math.abs(a9.a))return!0
a4=J.bJ(a5.b,new A.bHc())
l=B.x(a4,a4.$ti.i("w.E"))
if(l.length>1){a4=B.b("\\b(?:total|makes|altogether|in all|all together|comes to|sum)\\b",!0,!1)
a4=a4.b.test(a7)&&C.b.cc(l,0,new A.bHd(),x.S)===a5.fc(n,D.cm)}else a4=!1
if(a4)return!0
a4=B.b("^(?:(?:yeah|yes|yep|i think|i guess|it was|it's|was|that's right|right|correct) )+\\$?\\d+$",!0,!1)
if(a4.b.test(a7)&&a5.fc(n,b0.ml(a9))===Math.abs(a9.a))return!0
a4=B.b("^(?:everyone|everybody|each of us|we each|we all|we) (?:paid|pays|put in|owes?|chipped in)\\b.*\\$?\\d+(?: each| per person| per head)?$",!0,!1)
if(a4.b.test(a7)){a4=B.b("\\b(?:everyone|everybody|each)\\b",!0,!1)
a4=a4.b.test(a7)}else a4=!1
if(a4){k=a5.fc(n,b0.ml(a9))
if(k<Math.abs(a9.a))return b1.$2(B.c([a9],x.R),new A.bHe(k))}a4=B.b("^(?:(?:per|a|each) (?:person|head)|each|apiece)\\b.* \\$?\\d+(?: of us| people)$",!0,!1)
if(a4.b.test(a7)){j=n.e
if(j==null)j=0
if(j<2||j>30)return!1
return b1.$2(B.c([a9],x.R),new A.bHf(j))}a4=B.b("^(?:(?:add|put) )?\\$?\\d+ (?:more |extra )?(?:to|on|on top of|for) (?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)$|^(?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)(?: (?:was|were|is|are|cost|costs))? \\$?\\d+ (?:more|extra|more expensive|higher)$",!0,!1)
w=a4.b.test(a7)
a4=B.b("^(?:take|knock) \\$?\\d+ (?:off|from)(?: of)? (?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)$|^(?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)(?: (?:was|were|is|are|cost|costs))? \\$?\\d+ (?:less|cheaper|lower)$",!0,!1)
i=a4.b.test(a7)
if(w||i){k=a5.fc(n,D.cm)
if(i&&C.b.A(l,new A.bH2(k)))return!1
return b1.$2(l,new A.bH3(w,k))}a4=B.b("^(?:(?:there|we) (?:were|are) )?\\$?\\d+ of us\\b.*\\b(?:split|shared?|each|evenly|equally)\\b",!0,!1)
if(a4.b.test(a7)){j=n.e
if(j==null)j=0
if(j<2||j>30)return!1
return b1.$2(B.c([a9],x.R),new A.bH4(j))}h=B.b("^(?:split|divide|share) (.+?) (?:(?:by|in|into|between|among) \\$?(\\d+)(?: ways| people)?|\\$?(\\d+) ways)$",!0,!1).q(a7)
if(h!=null){v=a3.$1(h.b[1])
j=n.e
if(j==null)j=0
if(v==null||j<2||j>30)return!1
return b1.$2(B.c([v],x.R),new A.bH5(j))}g=B.b("^(.+?) with (?:the )?tip(?: was| is)? \\$?\\d+$",!0,!1).q(a7)
if(g!=null){v=a3.$1(g.b[1])
if(v==null)return!1
k=a5.fc(n,b0.ml(v))
f=Math.abs(v.a)
if(k<=f||k>f*1.6)return!1
return b1.$2(B.c([v],x.R),new A.bH6(k,f))}k=a5.fc(n,D.cm)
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
return b1.$2(B.c([v],x.R),new A.bH7(a7,k,e))},
e7u(a1,a2,a3,a4,a5,a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=B.b("^(?:both(?: of them)?|all(?: of (?:them|it|that))?|everything)(?: (?:is|are|was|were|as|for|count as|under|in))? ([a-z][a-z &]+)$",!0,!1).q(a2)
if(a0==null)w=null
else{v=a1.a.gj5()
u=a0.b[1]
u.toString
w=v.nx(u)}if(w!=null)return a7.$2(new B.n(a4,new A.bHN(),B.A(a4).i("n<1>")),new A.bHO(w))
if(B.b("^(?:the )?same(?: (?:amount|price|thing|again))?(?: again)? (?:at|for|on|with) (.+)$",!0,!1).q(a2)!=null){t=C.b.hN(a3.a,new A.bHP())
v=B.c([],x.U)
for(u=a3.a,u=B.ba(u,t+1,null,B.A(u).c),s=u.$ti,u=new B.b0(u,u.gt(0),s.i("b0<aK.E>")),s=s.i("aK.E");u.k();){r=u.d
if(r==null)r=s.a(r)
if(r.a===D.ak)v.push(r)}q=a1.a.pc(v)
w=q.a
p=q.b
if(p.length!==0)v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v){o=a5.aS()
o.db=null
o.c=p
o.y=null
o.as=q.c
if(w!=null)o.fw(w.a)
else o.b=null
a1.f.push(o)
return!0}}v=B.b("\\bsame (?:price|amount|as (?:before|today))(?: again)?$",!0,!1)
if(v.b.test(a2)){v=a6.rH(a2)
o=v==null?null:B.aB(v.a)
v=B.x(a3.a,x.F)
n=new A.qc(v)
v=a1.d
A.a1Y(n,v,!1)
u=n.a
m=B.a3(new B.n(u,new A.bHT(),B.A(u).i("n<1>")))
if(o!=null&&m!=null){u=o.aS()
u.db=null
u.oP(m.w,v)
a1.f.push(u)
return!0}}v=B.b("^(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))? (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking)(?: for)?(?: (?:that|it|all of it|all of that|everything|the lot|the whole thing|the bill|them|those|both))?(?: for me)?|(?:(?:it|that|this|they|both)(?:'s| is| was| goes| went|'re| are| were)? )?(?:on|(?:paid|covered|paid for) by|being paid by) (?:(?:my|the|our) )?(?:company|boss|work|office|employer|firm|landlord|landlady|insurance|insurer|house|parents|mum|mom|dad|mother|father|sister|brother|girlfriend|boyfriend|wife|husband|partner|friend|roommate|flatmate|grandma|grandpa|aunt|uncle|family)|(?:(?:it|that|this)(?:'s| is| was) )?(?!(?:it|that|this) )[a-z]+'s treat)$",!0,!1)
l=v.b.test(a2)
v=B.b("^(?:i )?(?:sent|returned|took) (?:it|that|them)(?: back)?$",!0,!1)
if(v.b.test(a2))v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v)return a7.$2(B.c([a5],x.R),new A.bHU())
if(l)v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v){v=B.b("\\b(?:everything|both|them|those|they|the lot)\\b",!0,!1)
v=v.b.test(a2)?new B.n(a4,new A.bHV(),B.A(a4).i("n<1>")):B.c([a5],x.R)
return a7.$2(v,new A.bHW())}k=B.b("^(.+?) (?:is |was |were |got )?(?:being )?(?:paid|paid for|covered) by (?:(?:my|the|our) )?(?:company|boss|work|office|employer|firm|landlord|landlady|insurance|insurer|house|parents|mum|mom|dad|mother|father|sister|brother|girlfriend|boyfriend|wife|husband|partner|friend|roommate|flatmate|grandma|grandpa|aunt|uncle|family)$",!0,!1).q(a2)
if(k!=null){v=k.b[1]
v.toString
j=a6.rH(v)
if(j!=null&&j.b==="ref")return a7.$2(j.a,new A.bHX())}i=B.b("^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]* (?:pays|paid|is paying|will pay|covers|covered|is covering|got)(?: for)? (?:the |that |my )*(.+)$",!0,!1).q(a2)
if(i!=null){v=i.b[1]
v.toString
j=a6.rH(v)
if(j!=null&&j.b==="ref")return a7.$2(j.a,new A.bHY())}v=a4.length
if(v<2)return!1
h=a4[v-2]
v=B.b("^(?:that one |that |same |it )?(?:too|also|as well)$",!0,!1)
if(v.b.test(a2)&&h.z!=null&&C.b.gG(a4).z==null)return a7.$2(B.c([C.b.gG(a4)],x.R),new A.bHZ(h))
g=B.b("^(?:(?:put|add|book|lump|count|log) (?:them|those|these|it|that|all|everything)(?: all)? together|(?:combine|merge|sum up) (?:them|those|these|it|that|all|everything)(?: all)?)(?: (?:as|into) (?:one )?(.+))?$",!0,!1).q(a2)
if(g!=null&&C.b.aJ(a4,new A.bI_())){f=C.b.cc(a4,0,new A.bHQ(),x.S)
v=g.b[1]
if(v==null)v=""
return a7.$2(a4,new A.bHR(a4,f,C.c.F(v,B.b("^(?:one |the |a )?(?:entry|booking|expense|purchase|amount)$",!0,!1),"")))}v=!1
if(!(a5.x!=null&&a5.w!=null)){u=B.b("^(?:(?:it|that)(?:'s| was| is) |(?:swap|switch) (?:them|those|the)(?: two| amounts)?|i (?:mixed|got) (?:them|those) (?:mixed )?up)?(?:the )?(?:(?:other way (?:a)?round|reversed?|vice versa|swapped|mixed up))?$",!0,!1)
if(u.b.test(a2)){v=B.b("round|revers|versa|swap|switch|mix",!0,!1)
v=v.b.test(a2)}}if(v){e=a4[a4.length-2]
d=C.b.gG(a4)
v=e.a
u=d.a
return a7.$2(B.c([e,d],x.R),new A.bHS(e,Math.abs(u),Math.abs(v)))}return!1},
e7w(d,e){var w,v,u=new A.bIv(),t=new A.bIw(d,e)
e.bT(B.b("(?<![^ ])(?:(\\$?\\d+) (?:, )?(?:instead of|on sale from|reduced from|down from|marked down from) \\$?\\d+)(?![^ ])",!0,!1),new A.bIj())
e.bT(B.b("(?<![^ ])(?:(\\$?\\d+) (?:, )?(?:including|incl|inclusive of) (?:the |a )?(?:bottle )?(?:deposit|tax|vat|shipping|delivery|bags?|service)(?: of)? \\$?\\d+)(?![^ ])",!0,!1),new A.bIk())
e.bT(B.b("(?<![^ ])(?:(\\$?\\d+) (?:times|x) (\\d{1,2})(?= [a-z]|$))(?![^ ])",!0,!1),new A.bIl(u,t))
e.bT(B.b("(?<![^ ])(?:(\\$?\\d+) (minus|less|plus) (\\d{1,2}) percent(?: (?:tip|off|discount))?)(?![^ ])",!0,!1),new A.bIn(t,u))
e.bT(B.b("(?<![^ ])(?:(\\$?\\d+) (?:minus|less) (?:the |a )?(?:(?:bottle )?(?:deposit|discount|coupon|voucher) )?(\\$?\\d+)(?: (?:for )?(?:the )?(?:bottle )?(?:deposit|discount|coupon|voucher|refund))?)(?![^ ])",!0,!1),new A.bIo(t,d,u))
e.bT(B.b("(?<![^ ])(?:(\\$?\\d+) (?:per person|per head|a head|each|apiece) (?:for|times) (\\d{1,2})(?: (?:people|persons|of us|adults|kids|friends))?)(?![^ ])",!0,!1),new A.bIp(u,t))
e.bT(B.b("(?<![^ ])(?:(\\$?\\d+) (?:per|a|an|each|every) (km|kilometer|kilometre|mile|litre|liter|gallon|night|hour|day|kilo)(?: (?:,|for|and|times|at|it was))* (\\d{1,3}) (?:km|kilometer|kilometre|mile|litre|liter|gallon|night|hour|day|kilo)s?)(?![^ ])",!0,!1),new A.bIq(u,d))
e.bT(B.b("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){1,4})at (\\$?\\d+)(?: each)?)(?![^ ])",!0,!1),new A.bIr(u,t))
w=e.a
if(new B.n(w,new A.bIs(),B.A(w).i("n<1>")).gt(0)===2){w=B.b("\\bfor (?:everyone|everybody|all of us|us all|the (?:whole )?(?:group|table))\\b",!0,!1)
v=e.gc_()
w=w.b.test(v)}else w=!1
if(w){w={}
w.a=null
e.bT(B.b("(?<![^ ])(?:(?:(?:,|and|but|so|then) )*(?:i|i'm|i am|we|we're|they|they'll|[a-z][^ ]*)(?: (?:will|get|getting|gets|give|gives|gave|pay|pays|paid|owe|owes|send|sends|sent))+(?: me)?(?: back)? (\\$?\\d+)(?: back)?)(?![^ ])",!0,!1),new A.bIt(w))
w=w.a
if(w!=null){e.bT(B.b("(?<![^ ])(?:\\$?\\d+)(?![^ ])",!0,!1),new A.bIu(t,d,w,u))
e.bT(B.b("(?<![^ ])(?:(?:i paid )?for (?:everyone|everybody|all of us|us all|the (?:whole )?(?:group|table)))(?![^ ])",!0,!1),new A.bIm())}}},
e06(d,e){var w=x.N,v=x.v
return new A.Gm(d,e,B.D(w,x.B),B.c([],x.s),C.j,B.D(w,v),B.D(w,v))},
lc(d){return d.length===0?d:d[0].toUpperCase()+C.c.a7(d,1)},
e08(d){var w,v,u,t,s,r=A.cX(d)
A.a1Y(r,new B.Y(Date.now(),0,!1),!1)
w=A.Gg(A.dd(r.a),r.a)
if(w!=null)return B.c([C.c.F(w.c,B.b("^(?:the|a|an|my) ",!0,!1),"")],x.s)
v=B.c([],x.s)
for(u=A.uS(r.a),t=u.length,s=0;s<u.length;u.length===t||(0,B.o)(u),++s)v.push(u[s].c)
return B.ba(v,0,B.d8(3,"count",x.S),x.N).dB(0)},
e09(d){var w=A.cX(d).a,v=A.Gg(A.dd(w),w),u=v==null?null:B.a3(v.e.a)
return u==null?"":$.Ah().h(0,u).a},
cVl(d,e){if(e!=null&&A.xw(e.b)===A.xw(d.c))return""
return A.lc(B.B(d.d,"_"," "))},
uS(d){var w,v,u,t,s,r=B.c([],x.U)
for(w=d.length,v=0;v<d.length;d.length===w||(0,B.o)(d),++v){u=d[v]
if(u.a===D.ak){t=u.c
s=$.j1().j(0,t)
t=!s&&t.length>1&&t!=="percent"}else t=!1
if(t)r.push(u)}return r},
e07(d){var w=B.A(d).i("n<1>")
w=B.IL(new B.n(d,new A.aHC(),w),3,w.i("w.E"))
w=B.ii(w,new A.aHD(),B.F(w).i("w.E"),x.N).a9(0," ")
return A.lc(B.B(w,"_"," "))},
aqB:function aqB(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=$
_.f=h
_.r=i
_.x=_.w=null
_.y=!1},
c61:function c61(d){this.a=d},
c6_:function c6_(d){this.a=d},
c60:function c60(){},
c62:function c62(){},
c5W:function c5W(d){this.a=d},
c5X:function c5X(){},
c5V:function c5V(d,e){this.a=d
this.b=e},
c5T:function c5T(){},
c5Y:function c5Y(){},
c5Z:function c5Z(d){this.a=d},
c5U:function c5U(d){this.a=d},
c6O:function c6O(d){this.a=d},
c6P:function c6P(){},
c6D:function c6D(d){this.a=d},
c6E:function c6E(){},
c6I:function c6I(){},
c6K:function c6K(){},
c6L:function c6L(){},
c4I:function c4I(){},
c4J:function c4J(){},
c6R:function c6R(){},
c6S:function c6S(){},
c6T:function c6T(){},
c6U:function c6U(){},
c6V:function c6V(d){this.a=d},
c3z:function c3z(){},
c3A:function c3A(){},
c4S:function c4S(){},
c4T:function c4T(){},
c4Q:function c4Q(){},
c4U:function c4U(){},
c4W:function c4W(d){this.a=d},
c4X:function c4X(){},
c4Y:function c4Y(){},
c4Z:function c4Z(d){this.a=d},
c4L:function c4L(){},
c4M:function c4M(){},
c4N:function c4N(){},
c4O:function c4O(){},
c4P:function c4P(){},
c5p:function c5p(d,e,f){this.a=d
this.b=e
this.c=f},
c5n:function c5n(d){this.a=d},
c5O:function c5O(d){this.a=d},
c5M:function c5M(){},
c5N:function c5N(){},
c5P:function c5P(){},
c5Q:function c5Q(d){this.a=d},
c5L:function c5L(){},
c5R:function c5R(){},
c5S:function c5S(){},
c5a:function c5a(){},
c5b:function c5b(){},
c53:function c53(){},
c54:function c54(){},
c5c:function c5c(){},
c5j:function c5j(){},
c5l:function c5l(){},
c56:function c56(){},
c58:function c58(d,e,f){this.a=d
this.b=e
this.c=f},
c59:function c59(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c5d:function c5d(d){this.a=d},
c5e:function c5e(){},
c5f:function c5f(){},
c4A:function c4A(){},
c4B:function c4B(){},
c4z:function c4z(){},
c4C:function c4C(){},
c4y:function c4y(){},
c4D:function c4D(){},
c4x:function c4x(){},
c3R:function c3R(d){this.a=d},
c3S:function c3S(){},
c3T:function c3T(d){this.a=d},
c43:function c43(){},
c44:function c44(){},
c45:function c45(){},
c46:function c46(){},
c48:function c48(d){this.a=d},
c3Q:function c3Q(){},
c47:function c47(){},
c49:function c49(){},
c5A:function c5A(){},
c5B:function c5B(){},
c5C:function c5C(){},
c5D:function c5D(){},
c3D:function c3D(d){this.a=d},
c3E:function c3E(){},
c3F:function c3F(){},
c3H:function c3H(){},
c3I:function c3I(d){this.a=d},
c4K:function c4K(){},
c6f:function c6f(){},
c6g:function c6g(){},
c6h:function c6h(){},
c64:function c64(d){this.a=d},
c65:function c65(d){this.a=d},
c66:function c66(){},
c6d:function c6d(){},
c6e:function c6e(){},
c67:function c67(){},
c68:function c68(){},
c69:function c69(){},
c6a:function c6a(){},
c6b:function c6b(){},
c6c:function c6c(){},
c63:function c63(d){this.a=d},
c3P:function c3P(d){this.a=d},
c4i:function c4i(){},
c4j:function c4j(){},
c4k:function c4k(){},
c4p:function c4p(){},
c4q:function c4q(){},
c4r:function c4r(){},
c4s:function c4s(d){this.a=d},
c4t:function c4t(){},
c6l:function c6l(){},
c6m:function c6m(){},
c5y:function c5y(){},
c6y:function c6y(d){this.a=d},
c6z:function c6z(d,e,f){this.a=d
this.b=e
this.c=f},
c6B:function c6B(d){this.a=d},
c6n:function c6n(){},
c6o:function c6o(d){this.a=d},
c6p:function c6p(d){this.a=d},
c6q:function c6q(d){this.a=d},
c6r:function c6r(d){this.a=d},
kw:function kw(d,e){this.a=d
this.b=e},
zh:function zh(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=$},
bFc:function bFc(){},
bEA:function bEA(){},
bEB:function bEB(d){this.a=d},
bEC:function bEC(){},
bED:function bED(){},
bEE:function bEE(d){this.a=d},
bEF:function bEF(){},
bER:function bER(){},
bES:function bES(){},
bET:function bET(){},
bF3:function bF3(){},
bF4:function bF4(){},
bF5:function bF5(){},
bF6:function bF6(){},
bF7:function bF7(d){this.a=d},
bF8:function bF8(d){this.a=d},
bF9:function bF9(d){this.a=d},
bFa:function bFa(){},
bEU:function bEU(){},
bEz:function bEz(){},
bEd:function bEd(){},
bEe:function bEe(){},
bEf:function bEf(){},
bEp:function bEp(){},
bEq:function bEq(){},
bEr:function bEr(){},
bEs:function bEs(){},
bEt:function bEt(){},
bEu:function bEu(){},
bEv:function bEv(){},
bEN:function bEN(){},
bEO:function bEO(){},
bHh:function bHh(){},
bHi:function bHi(d){this.a=d},
bHj:function bHj(){},
bHu:function bHu(){},
bHC:function bHC(){},
bHK:function bHK(d){this.a=d},
bHM:function bHM(){},
bHJ:function bHJ(d,e){this.a=d
this.b=e},
bHD:function bHD(){},
bHE:function bHE(d){this.a=d},
bHL:function bHL(d,e,f){this.a=d
this.b=e
this.c=f},
bHF:function bHF(d){this.a=d},
bHG:function bHG(d,e,f){this.a=d
this.b=e
this.c=f},
bHH:function bHH(d){this.a=d},
bHI:function bHI(d){this.a=d},
bHk:function bHk(){},
bHl:function bHl(d){this.a=d},
bHm:function bHm(d){this.a=d},
bHn:function bHn(d){this.a=d},
bHo:function bHo(d){this.a=d},
bHp:function bHp(d,e){this.a=d
this.b=e},
bHq:function bHq(d,e,f){this.a=d
this.b=e
this.c=f},
bHr:function bHr(d){this.a=d},
bHs:function bHs(d){this.a=d},
bHt:function bHt(d){this.a=d},
bHv:function bHv(d){this.a=d},
bHw:function bHw(d){this.a=d},
bHx:function bHx(d,e,f){this.a=d
this.b=e
this.c=f},
bHy:function bHy(d,e,f){this.a=d
this.b=e
this.c=f},
bHz:function bHz(d){this.a=d},
bHA:function bHA(d){this.a=d},
bHB:function bHB(d,e,f){this.a=d
this.b=e
this.c=f},
bId:function bId(d){this.a=d},
bI5:function bI5(d,e){this.a=d
this.b=e},
bI3:function bI3(){},
bI4:function bI4(d,e){this.a=d
this.b=e},
bI6:function bI6(d,e){this.a=d
this.b=e},
bI2:function bI2(d){this.a=d},
bI7:function bI7(){},
bI8:function bI8(){},
bI9:function bI9(d){this.a=d},
bIa:function bIa(){},
bIb:function bIb(d){this.a=d},
bI1:function bI1(d){this.a=d},
bIc:function bIc(){},
bI0:function bI0(){},
bHg:function bHg(d){this.a=d},
bH_:function bH_(){},
bH0:function bH0(){},
bH1:function bH1(){},
bH8:function bH8(d,e,f){this.a=d
this.b=e
this.c=f},
bH9:function bH9(d,e,f){this.a=d
this.b=e
this.c=f},
bHa:function bHa(d,e,f){this.a=d
this.b=e
this.c=f},
bHb:function bHb(d,e,f){this.a=d
this.b=e
this.c=f},
bHc:function bHc(){},
bHd:function bHd(){},
bHe:function bHe(d){this.a=d},
bHf:function bHf(d){this.a=d},
bH2:function bH2(d){this.a=d},
bH3:function bH3(d,e){this.a=d
this.b=e},
bH4:function bH4(d){this.a=d},
bH5:function bH5(d){this.a=d},
bH6:function bH6(d,e){this.a=d
this.b=e},
bH7:function bH7(d,e,f){this.a=d
this.b=e
this.c=f},
bHN:function bHN(){},
bHO:function bHO(d){this.a=d},
bHP:function bHP(){},
bHT:function bHT(){},
bHU:function bHU(){},
bHV:function bHV(){},
bHW:function bHW(){},
bHX:function bHX(){},
bHY:function bHY(){},
bHZ:function bHZ(d){this.a=d},
bI_:function bI_(){},
bHQ:function bHQ(){},
bHR:function bHR(d,e,f){this.a=d
this.b=e
this.c=f},
bHS:function bHS(d,e,f){this.a=d
this.b=e
this.c=f},
bIv:function bIv(){},
bIw:function bIw(d,e){this.a=d
this.b=e},
bIx:function bIx(){},
bIj:function bIj(){},
bIk:function bIk(){},
bIl:function bIl(d,e){this.a=d
this.b=e},
bIn:function bIn(d,e){this.a=d
this.b=e},
bIo:function bIo(d,e,f){this.a=d
this.b=e
this.c=f},
bIi:function bIi(){},
bIp:function bIp(d,e){this.a=d
this.b=e},
bIh:function bIh(){},
bIq:function bIq(d,e){this.a=d
this.b=e},
bIg:function bIg(){},
bIr:function bIr(d,e){this.a=d
this.b=e},
bIf:function bIf(){},
bIs:function bIs(){},
bIt:function bIt(d){this.a=d},
bIe:function bIe(){},
bIu:function bIu(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bIm:function bIm(){},
Gm:function Gm(d,e,f,g,h,i,j){var _=this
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
aHN:function aHN(){},
aHO:function aHO(){},
aHU:function aHU(){},
aHH:function aHH(d){this.a=d},
aHI:function aHI(d,e){this.a=d
this.b=e},
aHF:function aHF(d){this.a=d},
aHE:function aHE(d){this.a=d},
aHG:function aHG(){},
aHP:function aHP(){},
aHQ:function aHQ(){},
aHJ:function aHJ(){},
aHV:function aHV(){},
aHW:function aHW(){},
aHS:function aHS(d){this.a=d},
aHT:function aHT(d,e){this.a=d
this.b=e},
aHR:function aHR(){},
aHK:function aHK(){},
aHL:function aHL(){},
aHM:function aHM(d){this.a=d},
aHC:function aHC(){},
aHD:function aHD(){},
bTm(d,e){var w,v,u=A.dd(A.cX(d).a),t=A.dd(A.cX(e).a),s=B.b("\\b(?:bottles|cans|empties)\\b",!1,!1)
if(s.b.test(e))return!0
if(t.length===0||u.length===0)return!0
s=B.H(x.N)
for(w=u.length,v=0;v<u.length;u.length===w||(0,B.o)(u),++v)s.C(0,u[v].e.a)
if(!C.b.A(t,new A.bTn(s)))s=s.j(0,"home")&&C.b.A(t,new A.bTo())
else s=!0
return s},
e7S(d){var w=B.b("\\d",!1,!1)
return w.b.test(d)&&C.b.A(A.dd(A.cX(d).a),new A.bTj())},
dc8(d){var w
if(d==null)w=null
else if(d.e&&d.a<0){w=d.c
if(w.length===0)w=d.r}else w=""
return w},
e7U(d,e){var w,v,u,t=B.B(d.toLowerCase(),"\u2019","'")
if(t.length<=80){w=B.b("\\d",!1,!1)
w=w.b.test(t)}else w=!0
if(w)return!1
w=$.d2Y()
if(w.b.test(t)){if(e!=null){w=B.b("\\b(?:the|my|a|of)\\W*$",!1,!1)
w=w.b.test(t)}else w=!0
return w}w=$.dCP()
if(w.b.test(t))return e!=null
w=$.d2X()
if(w.b.test(t)){w=$.axs()
w=w.b.test(t)}else w=!0
if(w)return!1
v=A.cYf(t)
u=A.dc8(e)
w=!1
if(v!=null)if(A.dd(A.cX(v).a).length!==0)w=u==null||u.length===0||!A.bTm(u,v)
return w},
e7T(d,e){var w=d.toLowerCase(),v=e.toLowerCase(),u=$.d2Y()
if(u.b.test(w))return A.e7S(v)?null:d+" "+e
u=B.b("\\b(?:to|the|my|from|for|and|a)\\W*$",!1,!1)
if(!u.b.test(w)){u=B.b("^\\W*(?:to|from|and (?:got|they)|they|got)\\b",!1,!1)
u=u.b.test(v)}else u=!0
if(u)return d+" "+e
u=B.b("\\d",!1,!1)
if(u.b.test(v)){u=B.b("(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)",!1,!1)
u=A.dd(A.cX(B.B(v,u," ")).a).length!==0}else u=!0
if(u)return null
return d+", "+e},
dc9(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=B.B(d.toLowerCase(),"\u2019","'")
if(g.length>160)return h
w=$.dCM().q(g).b[0]
v=w.length
if(v!==0){u=A.dc9(C.c.a7(g,v))
return u==null?h:w+u}t=$.cYg
if(t==="")t=h
v=!1
if($.dca){s=$.axr()
if(s.b.test(g)){v=$.axs()
v=!v.b.test(g)}}if(v){r=$.dCL().q(g)
if(r!=null)return"minus "+B.e(r.b[1])}v=B.b("\\d",!1,!1)
if(!v.b.test(g))return h
v=$.dCU()
s=C.c.F(g,v," ")
q=B.b("\\byet\\b(?=.*\\d)",!1,!1)
p=C.c.F(s,q,C.c.j(g,v)?" ":"yet")
for(v=$.dCT(),o=0;o<39;++o){s={}
q=v[o]
s.a=null
s.a=q.b
n=$.dCQ()
if(B.eo(p,n,0))break
p=B.A9(p,q.a,new A.bUd(s),0)}if(p!==g){v=B.b("\\s+",!1,!1)
return C.c.U(B.B(p,v," "))}v=$.dCK()
if(v.b.test(p))return h
v=t!=null
s=!1
if(v)if(t.length!==0){s=B.b("\\b(?:bottles|cans|empties)\\b",!1,!1)
s=s.b.test(p)}if(s)return h
m=$.dCO().q(p)
if(m!=null){s=m.b
q=s[2]
q.toString
q=A.br(q)
s=s[3]
s.toString
s=q>A.br(s)}else s=!1
if(s){v=m.b
s=v[2]
s.toString
s=A.br(s)
q=v[3]
q.toString
q=A.br(q)
return B.e(v[1])+C.h.ao(s-q,2)}for(s=$.dCS(),o=0;o<51;++o){q=s[o]
r=q.a.q(p)
if(r!=null){n=$.axs()
n=n.b.test(p)}else n=!0
if(n)continue
u=q.b.$1(r)
if(u.length!==0&&u!==r.b[0])return u}l=C.c.bW(p,B.b("(?<=\\d),? (?:and|then|also|plus) (?=(?:i |we )?(?:then )?[a-z])|(?<=\\d), (?!minus|less|after|but)(?=(?:i |we )?[a-z])",!1,!1))
s=l.length
if(s>1&&s<5&&C.b.aJ(l,new A.bUe())){for(k=1;k<l.length;++k){v=B.b("^(?:the|my) ",!1,!1)
s=l[k]
if(v.b.test(s)&&A.an9(l[k])==null&&A.an9(l[k-1])!=null)l[k]="returned "+l[k]}v=B.c([],x.u)
for(s=l.length,o=0;o<l.length;l.length===s||(0,B.o)(l),++o)v.push(A.an9(l[o])!=null)
for(k=1;k<l.length;++k){if(v[k]){s=k-1
s=!v[s]&&A.bTm(l[s],l[k])}else s=!1
if(s)return h}v=B.c([],x.s)
for(s=l.length,o=0;o<l.length;l.length===s||(0,B.o)(l),++o){j=l[o]
q=A.an9(j)
v.push(q==null?j:q)}return C.b.a9(v,", ")===C.b.a9(l,", ")?h:C.b.a9(v,", ")}i=A.an9(p)
if(i!=null&&v&&A.bTm(t,i))return h
return i},
an9(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=$.axs(),h=B.b("\\b(?:didn't|did not|never) (?:fit|arrive|arrived|come|came|work|show up|showed up|like|suit)\\b",!1,!1)
h=B.B(d,h," ")
if(i.b.test(h))return j
i=$.d2X()
w=i.b.test(d)
i=$.dCV()
v=i.b.test(d)
i=$.dCG()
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
d=C.c.v(C.c.F(C.c.F(d,B.b("\\b(?:one|two|three|four|\\d) (?:of|out of) (?:the |my )?(?:two|three|four|five|\\d) (?=[a-z])",!1,!1),""),B.b("\\b(?:free return|free shipping|shipping was free|return was free)\\b",!1,!1),""),$.dCI(),new A.bTk())
i=new A.bTl()
s=$.dCR().q(d)
h=!1
if(s!=null){t=$.axr()
r=s.b[0]
r.toString
h=t.b.test(r)
q=s}else q=j
if(h){h=q.b
i=i.$1(h[1])
t=h[3]
t.toString
p=i*(100-B.as(t,j))/100
o=C.c.dd(d,h.index,q.gbj()," ")}else{n=$.dCN().q(d)
h=!1
if(n!=null){h=$.axr()
t=n.b
r=t[3]
m=t[5]
h=h.b.test(B.e(r)+" "+B.e(m))&&i.$1(t[4])<i.$1(t[1])
q=n}else q=j
if(h){h=q.b
p=i.$1(h[1])-i.$1(h[4])
o=C.c.dd(d,h.index,q.gbj()," "+B.e(h[2])+" ")}else{h=$.cTJ().b9(0,d)
l=B.x(h,B.F(h).i("w.E"))
if(l.length!==1)return j
q=C.b.gT(l)
h=q.b
t=h.index
if(A.dd(A.cX(C.c.P(d,0,t)).a).length!==0&&A.dd(A.cX(C.c.a7(d,q.gbj())).a).length!==0)return j
p=i.$1(h[0])
o=C.c.dd(d,t,q.gbj()," ")
if(p===C.h.j7(p)){i=h[0]
i.toString
i=!C.c.j(i,".")}else i=!1
if(i){k=A.cYf(o)
return k==null?j:"refund "+k+" "+B.e(h[0])}}}k=A.cYf(o)
return k==null?j:"refund "+k+" "+C.h.ao(p,2)},
cYf(d){var w,v=$.dCH(),u=v.q(d),t=u==null?null:u.b[0]
if(t==null)t=""
v=B.B(d,v," ")
u=$.dCW()
v=B.B(v,u," ")
u=B.b("[^a-z&' -]",!1,!1)
v=B.B(v,u," ")
u=B.b("\\s+",!1,!1)
w=C.c.U(B.B(v,u," "))
return w.split(" ").length>5?null:C.c.U(w+" "+t)},
e7V(d){var w,v=null,u=$.dD0().b9(0,d),t=B.x(u,B.F(u).i("w.E"))
if(t.length===1){u=$.dD_()
u=u.b.test(d)}else u=!1
if(u)return C.b.gT(t).b[0]
if(t.length===1){u=$.dCZ()
u=u.b.test(d)}else u=!0
if(u)return v
u=$.dCY().q(d)
if(u==null)w=v
else{u=u.b[1]
w=u==null?v:u.toLowerCase()}if(w!=null&&$.F3().ab(w))return v
u=$.dD1()
if(!u.b.test(d)&&A.dd(A.cX(d).a).length!==0)return v
return A.dcc(C.c.dd(d,C.b.gT(t).b.index,C.b.gT(t).gbj()," "))?C.b.gT(t).b[0]:v},
dcc(d){var w,v,u,t,s,r=B.c([],x.s)
for(w=B.b("[a-z'\u2019]+",!1,!1).b9(0,d),w=new B.dL(w.a,w.b,w.c),v=x.d;w.k();){u=w.d
t=(u==null?v.a(u):u).b[0].toLowerCase()
r.push(B.B(t,"\u2019","'"))}w=r.length
if(w===0)return!1
s=w>1&&D.eJk.j(0,r[1])?1:0
r=B.ba(r,s,null,x.N)
w=$.dD2()
return r.aJ(0,w.gb6(w))},
e88(d){var w,v,u,t,s,r,q=d.b,p=q[1]
p.toString
w=C.c.bW(p,B.b("\\s*,\\s*(?:and )?|\\s+and\\s+",!1,!1))
p=x.s
v=B.c([],p)
u=B.b("[$\xa3\u20ac]?\\d+(?:\\.\\d+)?",!1,!1)
t=q[2]
t.toString
t=u.b9(0,t)
t=new B.dL(t.a,t.b,t.c)
u=x.d
while(t.k()){s=t.d
r=(s==null?u.a(s):s).b[0]
r.toString
v.push(r)}if(w.length<v.length)w=B.c(C.b.a9(w," ").split(" "),p)
if(w.length===2){u=B.b("\\d \\d",!1,!1)
t=q[2]
t.toString
u=u.b.test(t)}else u=!1
if(u){q=q[0]
q.toString
return q}if(w.length!==v.length||!C.b.aJ(w,A.eho())){q=q[0]
q.toString
return q}q=B.c([],p)
for(p=B.bi(w,0,x.N),u=J.a_(p.a),p=p.b,t=new B.bO(u,p);t.k();){r=t.c
r=r>=0?new B.d(p+r,u.gu()):B.a4(B.aW())
q.push(r.b+" "+v[r.a])}return C.b.a9(q,", ")},
dcm(d){var w,v=d.b,u=v[2].toLowerCase(),t=D.Wm.h(0,C.c.P(u,0,2))
if(t==null){w=D.Wm.h(0,u[0])
w.toString
t=w}v=D.dHr.h(0,v[1].toLowerCase())
return(v==null?1:v)/t},
e89(d,e){var w,v=$.dEx().q(e)
if(v==null)w=null
else{v=v.b[1]
w=v==null?null:v.toLowerCase()}return w!=null&&!D.eGl.j(0,w)&&J.a2S(d,new A.bYv(w))},
dck(d,e){return C.b.A(d.a,new A.bYd(e))},
dcl(d){var w,v=d.toLowerCase()
A:{if("five"===v||"fiver"===v){w=5
break A}if("ten"===v||"tenner"===v){w=10
break A}if("twenty"===v){w=20
break A}if("fifty"===v){w=50
break A}if("hundred"===v){w=100
break A}w=A.br(v)
break A}return w},
br(d){var w=B.b("[^\\d.]",!1,!1)
w=B.dj(B.B(d,w,""))
return w==null?0:w},
e8b(d,e){var w=new A.bZq(),v=new A.bZp(w),u=d+" "+e,t=$.d34(),s=!1
if(t.b.test(u)){t=$.l7()
if(!t.b.test(u)){t=$.dEM()
if(!t.b.test(d)){t=B.b("^\\W*and\\b",!1,!1)
t=t.b.test(e)}else t=!0}else t=s}else t=s
if(t)return!0
t=$.l7()
return t.b.test(u)&&J.q(v.$1(d),w.$1(d))&&J.q(v.$1(e),w.$1(e))&&A.e8c(d,e,u,w,v)},
e8c(d,e,f,g,h){var w=$.dGd()
if(w.b.test(d)){w=$.dGy()
w=!w.b.test(e)}else w=!1
$.ub=w
try{w=J.q(h.$1(f),g.$1(f))
return!w}finally{$.ub=!1}},
e8a(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=new A.bZo(),j=$.dDX().q(d)
if(j!=null){k=j.b[1]
k.toString
return k}w=$.dDV().q(d)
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
v=A.br(v)
return k.$2(w,v*(r?q:1))}p=$.dEk().q(d)
if(p!=null){v=p.b[2]
v.toString
return k.$2(p,A.br(v)/2)}o=$.dEU().q(d)
if(o!=null){v=B.b(",|\\band\\b",!1,!1)
u=o.b
t=u[3]
t.toString
q=v.b9(0,B.B(t,", and"," and")).gt(0)
v=u[4]
v.toString
return k.$2(o,A.br(v)*(q+1))}n=$.dFY().q(d)
if(n!=null){v=n.b
u=v[3]
if(u==null){v=v[4]
v.toString}else v=u
return k.$2(n,A.br(v))}m=$.dDA().q(d)
if(m!=null){v=m.b[3]
v.toString
return k.$2(m,A.br(v))}l=$.dE0().q(d)
if(l!=null){k=l.b
v=k[3]
v.toString
v=A.br(v)
k=k[2]
k.toString
k=v<A.br(k)}else k=!1
if(k){k=l.b
return B.e(k[1])+B.e(k[3])}return d},
dco(d,e){var w,v,u,t,s=B.aB(d),r=s==null||!s.e?null:$.dFN().q(e)
if(r==null)return e
w=Math.abs(s.a)
v=r.b
u=v[2]
u.toString
t=B.as(u,null)*100
return C.e.S(w,100)===0&&t*2>=w&&t<=w*2&&w>=1e4?C.c.dd(e,0,r.gbj(),B.e(v[1])+B.e(v[2])+".00"):e},
E6(d){var w,v,u,t,s,r,q
d=C.c.v(C.c.v(C.c.v(C.c.v(d,$.dGF(),new A.bYw()),$.dDn(),new A.bYx()),$.dDc(),new A.bYy()),$.dE6(),new A.bYz())
w=$.ub?null:A.dc9(d)
if(w!=null)return w
v=$.ub?null:A.Em(d)
u=A.dcn(v==null?d:v)
if(u!==d)return u
t=$.d0n().q(d)
s=t==null?null:t.b[0]
if(s==null)return u
r=C.c.a7(d,s.length)
q=A.dcn(r)
return q===r?u:s+q},
dcn(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=C.c.asI(C.c.v(C.c.v(C.c.v(C.c.v(C.c.F(C.c.v(C.c.v(C.c.F(C.c.v(C.c.F(C.c.F(C.c.v(C.c.v(C.c.v(C.c.F(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.F(C.c.v(C.c.F(C.c.F(C.c.v(A.dgg(d),$.dDG(),new A.bYA()),$.dDD(),""),$.dDo(),""),$.dDk(),new A.bYB()),$.dEL(),""),$.dGu(),new A.bYC()),$.dGx(),new A.bYN()),$.dEi(),new A.bYY()),$.dEW(),new A.bZ8()),$.dFL(),new A.bZj()),$.dGp(),new A.bZk()),$.dFO(),new A.bZl()),$.dDt(),new A.bZm()),$.dEb(),new A.bZn()),$.dGs(),new A.bYD()),$.dDZ(),new A.bYE()),$.dEE(),""),$.dDp(),new A.bYF()),$.dGi(),new A.bYG()),$.dGw(),new A.bYH()),$.dEr(),""),$.dGt(),""),$.dE9(),new A.bYI()),$.dEu(),""),$.dFH(),new A.bYJ()),$.dGE(),new A.bYK()),$.dEO(),"create it"),$.dDL(),new A.bYL()),$.dG5(),new A.bYM()),$.dFd(),new A.bYO()),$.dGv(),new A.bYP())),j=$.dDC().q(k)
if(j!=null){w=j.b[2]
if(w==null)w=""
k=B.B("make those "+w+" into one","  "," ")}k=C.c.v(k,$.dEd(),new A.bYQ())
v=$.dGT().q(k)
if(v!=null){w=v.b[1]
w.toString
w=A.dd(A.cX(w).a).length!==0}else w=!1
if(w){w=v.b
u=w[2]
u.toString
u=A.dcl(u)
t=w[3]
t.toString
s=u-A.br(t)
if(s>0)k=B.e(w[1])+" "+C.h.ao(s,2)}r=$.dGf().q(k)
if(r!=null){w=r.b
u=w[1]
k=B.e(u)+" "+B.e(w[2])+", "+B.e(u)+" "+B.e(w[3])}q=$.dFP().q(k)
if(q!=null){w=q.b[3]
w.toString
w=A.dd(A.cX(w).a).length!==0}else w=!1
if(w){w=q.b
k=B.e(w[1])+", "+B.e(w[3])+" "+B.e(w[2])}p=$.dDO().q(k)
if(p!=null)k="for "+B.e(p.b[1])
w=C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.F(C.c.F(A.e8a(C.c.v(k,$.dEa(),new A.bYR())),$.dF4(),""),$.dE5(),"on the 1st"),$.dG_(),new A.bYS()),$.dFz(),new A.bYT()),$.dEw(),new A.bYU()),$.dFs(),new A.bYV()),$.dDM(),new A.bYW()),$.dEG(),new A.bYX()),$.dGU(),new A.bYZ()),$.dFD(),new A.bZ_()),$.dF8(),new A.bZ0()),$.dGI(),new A.bZ1()),$.dEQ(),new A.bZ2())
u=$.dEJ()
w=C.c.v(C.c.v(C.c.v(B.ao(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.F(C.c.v(C.c.F(C.c.F(C.c.v(B.ao(C.c.F(C.c.F(C.c.v(B.B(w,u,""),$.dGN(),new A.bZ3()),$.dDi(),""),$.dFF(),"gas "),$.dF5(),new A.bZ4(),null),$.dEF(),new A.bZ5()),$.dG7(),"split it "),$.dDu(),"between "),$.dG1(),new A.bZ6()),$.dE_(),"split it in half"),$.dEt(),new A.bZ7()),$.dEV(),A.ehp()),$.dDW(),new A.bZ9()),$.dDe(),new A.bZa()),$.dDE(),new A.bZb()),$.dEl(),new A.bZc(),null),$.dG6(),new A.bZd()),$.dGq(),new A.bZe()),$.dGm(),new A.bZf())
u=$.dGM()
w=B.B(w,u,"last Saturday")
u=$.dGL()
k=C.c.v(C.c.v(C.c.F(C.c.v(C.c.F(C.c.F(B.B(w,u,"weekly shop"),$.dDs(),"refund for bottles"),$.dEC(),"every month on the 31st"),$.dFl(),new A.bZg()),$.dDx(),"cashback"),$.dEg(),new A.bZh()),$.dG8(),new A.bZi())
if(!$.ub)k=A.ao5(k)
o=$.dF0().q(k)
if(o!=null){w=o.b
k=w[1]
if(k==null){w=w[2]
w.toString
k=w}}n=$.dDr().q(k)
if(n!=null){w=n.b
u=w[1]
k=B.e(u)+" "+B.e(w[2])+", "+B.e(u)+" "+B.e(w[3])}m=$.dFS().q(k)
if(m!=null){w=m.b[3]
w.toString
w=A.dd(A.cX(w).a).length!==0}else w=!1
if(w){w=m.b
u=w[1]
t=w[3]
l=w[2]
l.toString
if(w[4]==null)w=l
else w=C.h.ao(A.br(l)/2,2)
k=B.e(u)+", "+B.e(t)+" "+w}return k},
ao5(b4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=new A.bYu(),b3=$.dFq().q(b4)
if(b3==null)b3=$.dFg().q(b4)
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
return b2.$2(w,t)}}s=$.dDU().q(b4)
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
return b2.$2(u,A.jl(v,w)/2)}r=$.dG0().q(b4)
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
return b2.$2(u,q/A.iG(w))}p=$.dFw().q(b4)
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
return b2.$2(u,q*(100-A.ao4(w))/100)}o=$.dFy().q(b4)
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
return b2.$2(u,q*(100+A.ao4(w))/100)}n=$.dDw().q(b4)
if(n!=null){w=n.b
v=w[2]
v.toString
v=A.br(v)
u=w[1]
u.toString
t=v-A.br(u)
if(t>0){w=w[3]
w.toString
return b2.$2(w,t)}}m=$.dEo().q(b4)
if(m!=null){w=m.b
v=w[1]
v.toString
v=A.br(v)
u=w[3]
u.toString
t=v-A.br(u)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}l=$.dFo().q(b4)
if(l!=null){w=l.b
v=w[3]
v.toString
t=A.br(v)
v=t>0?t:A.ao4(v)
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
return b2.$2(u,A.jl(v,w))}k=$.dFZ().q(b4)
if(k!=null){w=k.b
return B.e(w[1])+" "+B.e(w[2])}j=$.dEh().q(b4)
if(j!=null){w=j.b
v=w[1]
v.toString
v=A.br(v)
u=w[2]
u.toString
t=v-A.br(u)
if(t>0){w=w[3]
w.toString
return b2.$2(w,t)}}i=$.dDy().q(b4)
if(i!=null){w=i.b
v=w[1]
v.toString
v=A.br(v)
u=w[3]
u.toString
t=v-A.br(u)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}h=$.dFU().q(b4)
if(h!=null){w=h.b
return B.e(w[1])+" "+B.e(w[2])}g=$.dEm().q(b4)
if(g!=null){w=g.b
return"refund from "+B.e(w[2])+" "+B.e(w[1])}f=$.dG9().q(b4)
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
return b2.$2(u,q/A.iG(w))}e=$.dE7().q(b4)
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
return b2.$2(w,t)}}d=$.dEn().q(b4)
if(d!=null){w=d.b
v=w[2]
u=v
u.toString
v=v
v.toString
w=w[1]
w.toString
return b2.$2(u,A.jl(v,w)/2)}a0=$.dFm().q(b4)
if(a0!=null){w=a0.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jl(v,q)
w=D.kt.h(0,w[3].toLowerCase())
w.toString
return b2.$2(u,q/w)}a1=$.dF9().q(b4)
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
return b2.$2(u,a2*(100-A.ao4(w))/100)}a3=$.dFa().q(b4)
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
return b2.$2(u,a2*(100-A.ao4(w))/100)}a4=$.dF6().q(b4)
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
return b2.$2(w,t)}}for(w=$.dFr(),v=w.length,a5=0;a5<w.length;w.length===v||(0,B.o)(w),++a5){u=w[a5]
a6=u.a.q(b4)
if(a6==null)continue
a7=new A.bYt(a6)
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
a8=b0==null?D.Wg.h(0,a8.toLowerCase()):b0
a9=a8==null?0:a8}switch(u.b){case"part":u=t<a2?t:0
break
case"minus":u=a2-t
break
case"half":u=a2/2
break
case"div":u=a9>1?a2/a9:0
break
case"frac":u=D.kt.h(0,a7.$1("f").toLowerCase())
u.toString
u=a2/u
break
case"was":u=t>a2?a2:0
break
default:u=t>a2&&D.eIB.j(0,t)?a2:0
break}if(u>0)return b2.$2(q,u)}b1=$.dF7().q(b4)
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
return b2.$2(w,t)}}w=A.Em(b4)
return w==null?b4:w},
Yn(d){var w,v,u,t,s=B.H(x.V)
for(w=B.b("\\d+(?:\\.\\d+)?",!1,!1).b9(0,d),w=new B.dL(w.a,w.b,w.c),v=x.d;w.k();){u=w.d
t=(u==null?v.a(u):u).b[0]
t.toString
s.D(0,B.cE(t))}return s},
bZr(d,e){var w,v,u,t,s,r,q=$.dCJ()
if(q.b.test(d)){q=$.cTJ()
q=q.b.test(e)&&A.dd(A.cX(e).a).length!==0}else q=!1
if(q)return!1
w=$.ub
$.cYy=$.ub=!0
q=d+" "+e
v=A.E6(q)
u=A.ao5(v)
t=A.ao5(A.E6(d))
s=A.ao5(A.E6(e))
$.ub=w
$.cYy=!1
if(u!==v&&u!==t+" "+e)return!0
if(A.e8R(d,e))return!0
r=A.Yn(q)
return r.O8(A.Yn(t))&&r.O8(A.Yn(s))&&!r.O8(A.Yn(u))},
ao4(d){var w=B.aY(d,null)
if(w==null)w=D.dIX.h(0,d.toLowerCase())
return w==null?0:w},
jl(d,e){var w=A.br(e),v=A.dd(A.cX(d).a),u=B.b("^\\D*\\d{3,4}\\D*$",!1,!1)
return u.b.test(e)&&v.length!==0&&w>C.b.gG(v).e.b*12?w/100:w},
e86(d){return A.dd(A.cX(d).a).length!==0},
e87(l0,l1,l2,l3,l4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1,i2,i3,i4,i5,i6,i7,i8,i9,j0,j1,j2,j3,j4,j5,j6,j7,j8,j9,k0,k1,k2,k3,k4=null,k5="same again",k6="delete that",k7="swap them",k8=$.d34().q(l3),k9=k8==null?k4:k8.b[1]
if(k9!=null){k8=C.c.bW(k9,B.b("\\s*,\\s*(?:and )?|\\s+and\\s+",!1,!1))
w=B.A(k8).i("n<1>")
v=B.x(new B.n(k8,new A.bYe(),w),w.i("w.E"))
if(v.length>1){u=B.c([],x.R)
for(k8=v.length,w=x.a,t=l2,s=0;s<v.length;v.length===k8||(0,B.o)(v),++s,t=q){r=l1.aU(C.j,"create a category "+v[s],l4)
q=B.x(t,w)
p=r.b
C.b.C(q,p)
C.b.C(u,p)}l0.bL=l0.aT=l0.by=""
return new B.I(t,u,F.aM)}}k8=B.c([],x.R)
for(w=J.aX(l2),q=w.gI(l2);q.k();){p=q.gu()
if(p.e)o=!(p.x!=null&&p.w!=null)&&!p.at
else o=!1
if(o)k8.push(p)}n=new A.bYs(l0,l2)
m=$.dFE().q(l3)
l=m==null?k4:l1.qR("move 1 to "+B.e(m.b[1]))
if(l!=null){q=w.aW(l2,new A.bYf())
k=B.aB(new B.n(q,new A.bYg(l),q.$ti.i("n<w.E>")))
if(k!=null){k8=m.b[2]
k8.toString
return n.$2(k,C.h.a4(A.br(k8)*100))}}q=$.dEy()
if(q.b.test(l3)){j=B.aB(w.aW(l2,new A.bYi()))
if(j==null)return new B.I(l2,C.j,B.H(x.a))
j.e=!0
j.db=null
l0.bL=l0.aT=l0.by=""
return new B.I(l2,C.j,B.aG([j],x.a))}i=B.aB(l2)
h=B.aB(l0.nh)
q=!1
if(i!=null)if(h!=null)if(i.e)if(h.e)if(w.gt(l2)===l0.nh.length)if(i.a===h.a){p=i.c
o=h.c
if(p!==o)if(o.length!==0){p=B.b("\\d",!0,!1)
o=l0.i9
if(!p.b.test(o)){q=$.dDj()
q=q.b.test(l3)}}}if(q){i.db=null
i.db=i.aS()
i.c=h.c
i.b=h.b
l0.bL=l0.aT=l0.by=""
return new B.I(l2,C.j,B.aG([i],x.a))}g=B.aB(l2)
q=!1
if(g!=null){if(g.e)q=!(g.x!=null&&g.w!=null)
k=g}else k=k4
if(q){f=$.dED().q(l3)
if(f==null)f=$.d30().q(l3)
if(f!=null){q=k.a
p=f.b[1]
p.toString
p=Math.abs(q)>A.br(p)*100
q=p}else q=!1
if(q)l0.bR="minus "+B.e(f.b[1])
q=$.dGl().q(l3)
e=q==null?k4:q.b[1]
if(e!=null){q=$.dGz()
p=k.c
q=q.b.test(p)}else q=!1
if(q)l0.bR="and water bill "+e}q=$.dDb().q(l3)
d=q==null?k4:q.b[1]
if(d!=null&&w.gaD(l2))l0.bR="make it "+d
q=$.dGb()
if(q.b.test(l3)){q=B.aB(l2)
q=(q==null?k4:q.z)==null}else q=!1
if(q)l0.bR="monthly"
a0=B.aB(l2)
q=!1
if(a0!=null){if(a0.e)q=!(a0.x!=null&&a0.w!=null)
k=a0}else k=k4
if(q){a1=$.dE2().q(l3)
q=$.dFt().q(l3)
a2=q==null?k4:q.b[1]
q=$.dD5().q(l3)
a3=q==null?k4:q.b[1]
a4=A.cX(l3).a
if(a4.length===1&&C.b.gT(a4).a===D.a_){q=C.b.gT(a4).e
if((q==null?0:q)>=100){q=C.b.gT(a4).e
q.toString
a5=q}else{q=C.b.gT(a4).d
a5=q}}else a5=0
a6=$.dDd().q(l3)
q=$.dDF().q(l3)
if(q==null)a7=k4
else{q=q.b[1]
a7=q==null?k4:q.toLowerCase()}q=$.dFf()
if(q.b.test(l3))l0.bR="twice"
q=$.dFc()
if(q.b.test(l3))l0.bR=k5
q=$.dFM().q(l3)
a8=q==null?k4:q.b[1]
if(a8!=null)l0.bR="another "+a8
if(a1!=null){q=a1.b
p=q[1]
if(p==null){q=q[2]
q.toString}else q=p
a9=C.h.a4(A.br(q)*100)
q=Math.abs(k.a)
if(a9<q)return n.$2(k,q+a9)}q=$.d38().q(l3)
b0=q==null?k4:q.b[1]
if(b0!=null&&A.br(b0)*100>Math.abs(k.a))l0.bR="make it "+b0
q=$.dFK().q(l3)
b1=q==null?k4:q.b[1]
if(b1!=null&&k.a<0&&A.br(b1)*100<Math.abs(k.a))l0.bR="minus "+b1
q=$.dG4().q(l3)
b2=q==null?k4:q.b[1]
if(b2!=null)return n.$2(k,Math.abs(k.a)*A.iG(b2))
b3=$.dFA().q(l3)
if(b3!=null){k8=b3.b
w=k8[1]
w.toString
w=A.iG(w)
k8=k8[2]
k8.toString
a9=w*C.h.a4(A.br(k8)*100)
return a9===Math.abs(k.a)?new B.I(l2,C.j,B.H(x.a)):n.$2(k,a9)}b4=$.dFG().q(l3)
q=!1
if(b4!=null){p=b4.b
o=p[2]
o.toString
if(A.dck(l1,o)){q=p[2]
q.toString
q=!C.c.aa(q,"saving")}b5=b4}else b5=k4
if(q){q=b5.b
l0.bR="another booking, "+B.e(q[2])+" "+B.e(q[1])}q=$.dGk().q(l3)
b6=q==null?k4:q.b[1]
if(b6!=null)l0.bR="delete "+b6
q=$.dEX().q(l3)
b7=q==null?k4:q.b[1]
if(b7!=null){q=A.dck(l1,b7)
b8=b7}else{b8=k4
q=!1}if(q)l0.bR="put it under "+B.e(b8)
if(a2!=null&&A.br(a2)*100<Math.abs(k.a))l0.bR="make it "+a2
if(a3!=null&&A.br(a3)*150<Math.abs(k.a)){n.$2(k,C.h.a4(A.br(a3)*100))
l0.bR="monthly"}q=!1
if(a6!=null)if(k.a>0){q=$.dEA()
p=l0.i9
q=q.b.test(p)&&!l0.kN}if(q){q=a6.b
l0.bR=B.e(q[1])+" gave me "+B.e(q[2])}if(C.e.S(a5,100)!==0){q=Math.abs(k.a)
q=C.e.S(q,100)===0&&C.e.a6(a5,100)===C.e.a6(q,100)}else q=!1
if(q)l0.bR="make it "+C.h.ao(a5/100,2)
q=$.dDh()
if(q.b.test(l3)&&w.gt(l2)>1&&l0.nh.length===0)l0.bR="put it together"
q=$.dFj().q(l3)
b9=q==null?k4:q.b[1]
if(b9!=null&&C.c.bK(k.c.toLowerCase()," bill")){k.db=null
k.db=k.aS()
k.c=A.lc(b9)
return new B.I(l2,C.j,B.aG([k],x.a))}if(!(a7!=null&&C.b.A(B.c(k.c.toLowerCase().split(" "),x.s),new A.bYj(a7)))){q=$.dEf()
q=q.b.test(l3)}else q=!0
if(q)return new B.I(l2,C.j,B.H(x.a))}c0=$.dFW().q(l3)
if(c0!=null)l0.bR="scrap that, "+B.e(c0.b[1])
c1=$.d32().q(l3)
if(c1!=null){q=c1.b
l0.bR=B.e(q[2])+" of that was "+B.e(q[1])}q=!1
if(w.gt(l2)>1)if(l0.nh.length===0){q=$.d39().q(l3)
q=(q==null?k4:q.b[1])!=null}if(q)l0.bR="all "+B.e($.d39().q(l3).b[1])
if(w.gaD(l2)){q=$.dDm()
q=q.b.test(l3)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dEq().q(l3)
c2=q==null?k4:q.b[1]
if(c2!=null&&w.gaD(l2))l0.bR="no "+c2
q=$.dDS()
if(q.b.test(l3)){q=$.d3_()
p=l0.i9
q=!q.b.test(p)}else q=!1
if(q)l0.bR=k6
q=$.dFx().q(l3)
c3=q==null?k4:q.b[1]
if(c3!=null){q=$.d37()
p=l0.i9
q=q.b.test(p)}else q=!1
if(q)l0.bR=c3+" percent off"
q=$.d37()
if(q.b.test(l3))return new B.I(l2,C.j,B.H(x.a))
c4=B.aB(l2)
if(c4!=null&&c4.e&&c4.x!=null&&c4.w!=null){q=$.dFh().q(l3)
c5=q==null?k4:q.b[1]
if(c5!=null)return n.$2(c4,C.h.a4(A.br(c5)*100))
q=$.dFC().q(l3)
c6=q==null?k4:q.b[1]
if(c6!=null)return n.$2(c4,Math.abs(c4.a)+C.h.a4(A.br(c6)*100))}if(k8.length===0)return k4
c7=C.b.gG(k8)
q=$.dDH()
if(q.b.test(l3)){q=B.c([],x.t)
for(p=B.b("\\d",!1,!1).b9(0,l3),p=new B.dL(p.a,p.b,p.c),o=x.d;p.k();){b5=p.d
c8=(b5==null?o.a(b5):b5).b[0]
c8.toString
q.push(B.as(c8,k4))}if(B.bi(q,0,x.S).aJ(0,new A.bYk(q)))return new B.I(l2,C.j,B.H(x.a))}q=$.dGj()
if(q.b.test(l3)&&k8.length>1){k=k8[k8.length-2]
c9=Math.abs(k.a)-Math.abs(c7.a)
if(c9>0)return n.$2(k,c9)}q=$.dFi()
p=l0.i9
if(q.b.test(p)){q=$.d0s()
q=q.b.test(l3)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dGQ().q(l3)
d0=q==null?k4:q.b[1]
if(d0!=null&&C.h.a4(A.br(d0)*100)===Math.abs(c7.a))return new B.I(l2,C.j,B.H(x.a))
q=$.dFI().q(l3)
d1=q==null?k4:q.b[1]
if(d1!=null)l0.bR="no it was "+d1
q=$.dDl().q(l3)
d2=q==null?k4:q.b[1]
if(d2!=null)l0.bR="put that in a new category "+d2
d3=$.dEj().q(l3)
if(d3!=null)if(d3.b[1]==null){q=B.b("already",!1,!1)
q=q.b.test(l3)}else q=!0
else q=!1
if(q)l0.bR=k6
d4=$.dGB().q(l3)
if(d4!=null){q=d4.b
d5=q[2]
if(d5==null){p=q[3]
p.toString
d5=p}d6=q[1]
if(d6==null){q=q[4]
q.toString
d6=q}if(A.br(d5)*100<Math.abs(c7.a))l0.bR=d5+" of that was "+d6}q=$.dDQ().q(l3)
d7=q==null?k4:q.b[1]
if(d7!=null){q=B.b("\\b(?:back|return|refund)",!1,!1)
q=q.b.test(l3)}else q=!1
if(q)l0.bR="minus "+d7
q=$.dDB().q(l3)
d8=q==null?k4:q.b[1]
if(d8!=null){q=B.b("^(?:that|it|this|the last one)$",!1,!1)
l0.bR=q.b.test(d8)?k6:"delete "+d8}if(c7===w.gG(l2))for(q=$.dEI(),s=0;s<31;++s){p=q[s]
d9=p.b
b5=p.a.q(l3)
if(b5==null)continue
q=b5.b
if(q.length-1>0){p=q[1]
p.toString}else p=""
p=B.fT(d9,"{1}",p,0)
if(q.length-1>1){q=q[2]
q.toString}else q=""
l0.bR=B.fT(p,"{2}",q,0)
break}q=$.dEv().q(l3)
e0=q==null?k4:q.b[1]
if(!(C.b.A($.dDz(),new A.bYl(l3))&&l1.qR(l3)==null))q=e0!=null&&C.h.a4(A.br(e0)*100)===Math.abs(c7.a)
else q=!0
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dEz()
if(!q.b.test(l3)){q=$.dGK()
if(q.b.test(l3)){q=$.dFu()
p=l0.i9
q=!q.b.test(p)}else q=!1}else q=!0
if(q)return new B.I(l2,C.j,B.H(x.a))
e1=$.dEN().q(l3)
e2=$.dGn().q(l3)
if(c7===w.gG(l2))q=(e1==null?e2:e1)!=null
else q=!1
if(q){if(e1!=null)e3=A.dcm(e1)
else{e2.toString
e3=1-A.dcm(e2)}if(e3>0&&e3<1)return n.$2(c7,C.h.a4(Math.abs(c7.a)*e3))}q=$.dF3().q(l3)
e4=q==null?k4:q.b[1]
if(e4!=null)l0.bR="add a note "+e4
q=$.dFT()
if(q.b.test(l3))l0.bR=k5
e5=new A.bYq(k8)
e6=$.dGc().q(l3)
e7=$.dEp().q(l0.i9)
q=!1
if(e6!=null)if(e7!=null){q=e6.b[1]
q.toString
q=C.h.a4(A.br(q)*100)
p=e7.b[1]
p.toString
p=q*A.iG(p)===Math.abs(c7.a)
q=p}if(q)return new B.I(l2,C.j,B.H(x.a))
e8=$.dG3().q(l3)
if(e8!=null){q=e8.b[1]
q.toString
a9=C.h.a4(A.br(q)*100)
if(a9>0&&a9<Math.abs(c7.a))return n.$2(c7,a9)}e9=$.d31().q(l3)
if(e9!=null){q=e9.b[1]
q.toString
q=e5.$1(q)!=null}else q=!1
if(q)l0.bR="delete "+B.e(e9.b[1])
f0=$.dE8().q(l3)
if(f0!=null){q=f0.b[1]
q.toString
q=e5.$1(q)!=null}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
f1=$.dDK().q(l3)
if(f1!=null){q=f1.b[1]
q.toString
f2=e5.$1(q)
if(f2!=null){f2.db=null
f2.db=f2.aS()
k8=f2.d
f2.d=B.ah(B.K(k8),B.U(k8),B.aa(k8)-1,0,0,0,0)
l0.bL=l0.aT=l0.by=""
return new B.I(l2,C.j,B.aG([f2],x.a))}}f3=$.dET().q(l3)
if(f3!=null){q=f3.b
p=q[1]
p.toString
k=e5.$1(p)
p=q[3]
p.toString
a9=C.h.a4(A.br(p)*100)
if(k!=null){p=k.a
q=q[2]
q.toString
q=Math.abs(p)===C.h.a4(A.br(q)*100)}else q=!1
if(q)return n.$2(k,a9)}f4=$.dGe().q(l3)
if(f4!=null){q=f4.b
p=q[2]
p.toString
f5=new B.n(k8,new A.bYm(C.h.a4(A.br(p)*100)),x.i)
if(f5.gt(0)===1){k8=f5.gT(0)
q=q[1]
q.toString
return n.$2(k8,C.h.a4(A.br(q)*100))}}f6=$.dGD().q(l3)
if(f6!=null){q=f6.b
p=q[1]
p.toString
k=e5.$1(p)
if(k!=null){k8=q[2]
k8.toString
return n.$2(k,C.h.a4(A.br(k8)*100))}}f7=$.dGo().q(l3)
if(f7!=null){q=f7.b
p=q[2]
p.toString
k=e5.$1(p)
if(k!=null){k8=k.a
q=q[1]
q.toString
return n.$2(k,Math.abs(k8)+C.h.a4(A.br(q)*100))}}if(k8.length===2){q=$.dGH()
q=q.b.test(l3)}else q=!1
if(q)l0.bR=k7
f8=$.dDR().q(l3)
if(f8!=null){q=f8.b[1]
q.toString
q=e5.$1(q)!=null
b5=f8}else{b5=k4
q=!1}if(q)l0.bR="delete "+B.e(b5.b[1])
f9=$.dDP().q(l3)
q=!1
if(f9!=null){p=f9.b
o=p[1]
o.toString
if(e5.$1(o)!=null){q=p[2]
q.toString
q=A.dd(A.cX(q).a).length!==0}b5=f9}else b5=k4
if(q){q=b5.b
l0.bR="delete "+B.e(q[1])+", "+B.e(q[2])}q=$.dGJ().q(l3)
g0=q==null?k4:q.b[1]
q=c7.db
g1=q==null?k4:Math.abs(q.a)
if(g0!=null&&g1!=null&&C.h.a4(g1/2)===Math.abs(c7.a))return n.$2(c7,C.h.a4(g1/A.iG(g0)))
g2=B.a3(new B.n(k8,new A.bYn(),x.i))
if(g2!=null){q=$.dD7()
q=q.b.test(l3)}else q=!1
if(q){for(w=k8.length,s=0;s<w;++s){k=k8[s]
k.b=g2.b
k.f=g2.f
k.as=null
k.y=g2.y}l0.bL=l0.aT=l0.by=""
return new B.I(l2,C.j,B.bx(k8,x.a))}g3=$.dER().q(l3)
if(g3!=null){q=g3.b
p=q[1]
p.toString
k=e5.$1(p)
if(k!=null){p=k.a
o=q[3]
o.toString
o=Math.abs(p)===C.h.a4(A.br(o)*100)
p=o}else p=!1
if(p){k8=q[2]
k8.toString
return n.$2(k,C.h.a4(A.br(k8)*100))}}g4=$.dES().q(l3)
if(g4!=null){q=g4.b
p=q[1]
p.toString
g5=e5.$1(p)
if(g5!=null){k8=g5.a
q=q[2]
q.toString
return n.$2(g5,Math.abs(k8)+C.h.a4(A.br(q)*100))}}g6=$.dGg().q(l3)
if(g6!=null){q=g6.b
p=q[2]
p.toString
g7=e5.$1(p)
p=q[4]
p.toString
g8=e5.$1(p)
if(g7!=null&&g8!=null&&g7!==g8){k8=q[1]
k8.toString
n.$2(g7,C.h.a4(A.br(k8)*100))
q=q[3]
q.toString
n.$2(g8,C.h.a4(A.br(q)*100))
return new B.I(l2,C.j,B.aG([g7,g8],x.a))}}g9=$.dEP().q(l3)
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
return new B.I(l2,C.j,B.aG([g7,g8],x.a))}}h0=$.dF_().q(l3)
if(h0!=null){q=h0.b
p=q[1]
if(p==null)p=q[2]
q=p==null?q[3]:p
q.toString
if(e5.$1(q)!=null)l0.bR=k8.length===1?k6:"delete "+q}if(k8.length>1){q=$.dDq()
q=q.b.test(l3)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dGA().q(l3)
h1=q==null?k4:q.b[1]
if(h1!=null)if(k8.length===1&&e5.$1(h1)!=null)l0.bR=k6
if(k8.length>1){h2=$.dF1().q(l3)
q=h2==null
h3=q?k4:h2.b[1]
if(h3==null)h3=q?k4:h2.b[2]
if(h3!=null&&e5.$1(h3)!=null)l0.bR="delete "+h3
f=$.dE1().q(l3)
if(f!=null){q=f.b[1]
q.toString
q=e5.$1(q)!=null}else q=!1
if(q){q=f.b
l0.bR="everything except "+B.e(q[1])+" was "+B.e(q[2])}h4=$.dE4().q(l3)
if(h4!=null&&C.b.gE(k8).c.length!==0)l0.bR=(C.b.gE(k8).c+" and "+c7.c+" "+B.e(h4.b[1])).toLowerCase()}h5=$.dGG().q(l3)
if(h5!=null){q=h5.b
p=q[1]
p.toString
h6=e5.$1(p)
if(h6!=null){p=q[2]
p.toString
p=A.dd(A.cX(p).a).length!==0
k=h6}else{k=k4
p=!1}if(p){k.db=null
k.db=k.aS()
k8=q[2]
k8.toString
k.c=A.lc(k8)
l0.bL=l0.aT=l0.by=""
return new B.I(l2,C.j,B.aG([k],x.a))}}b0=$.dEK().q(l3)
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
return n.$2(g7,Math.abs(k8)+Math.abs(q))}}h7=$.dGr().q(l3)
if(h7==null)h8=k4
else{q=h7.b
p=q[1]
if(p==null){q=q[2]
q.toString}else q=p
h8=e5.$1(q)}if(h8!=null)return n.$2(h8,Math.abs(h8.a)*2)
h9=$.dFJ().q(l3)
if(h9==null)i0=k4
else{q=h9.b[1]
q.toString
i0=e5.$1(q)}if(i0!=null){i0.db=null
i0.db=i0.aS()
k8=h9.b[2]
k8.toString
i0.c=A.lc(k8)
l0.bL=l0.aT=l0.by=""
return new B.I(l2,C.j,B.aG([i0],x.a))}if(c7===w.gG(l2)){i1=Math.abs(c7.a)
q=$.dGW()
if(q.b.test(l3)&&i1>=1000)return n.$2(c7,C.e.a6(i1,10))
q=$.dGV()
if(q.b.test(l3))return n.$2(c7,i1*10)
q=$.dGO()
if(q.b.test(l3))return n.$2(c7,i1*2)
q=$.dGS().q(l3)
d5=q==null?k4:q.b[1]
if(d5==null){q=$.dG2().q(l3)
d5=q==null?k4:q.b[1]}a9=d5==null?0:C.h.a4(A.br(d5)*100)
if(a9>i1&&a9<=i1*2)return n.$2(c7,a9)}i2=$.dGC().q(l3)
if(i2!=null){q=i2.b
p=q[1]
p.toString
p=e5.$1(p)
p=p==null?k4:Math.abs(p.a)
q=q[2]
q.toString
q=p===C.h.a4(A.br(q)*100)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dEY()
if(q.b.test(l3)){c7.db=null
c7.db=c7.aS()
c7.y=null
c7.Q=!1
c7.b=c7.as=null
l0.bL=l0.aT=l0.by=""
return new B.I(l2,C.j,B.aG([c7],x.a))}i3=$.dDa().q(l3)
if(i3!=null){q=x.X
l=B.a3(new B.n(new B.i2(w.jm(l2,new A.bYo(),x.T),q),new A.bYp(i3),q.i("n<w.E>")))
if(l!=null)l0.bR=B.e(i3.b[1])+" in a new category "+l}q=$.dEe().q(l3)
i4=q==null?k4:q.b[1]
if(i4!=null){a9=C.h.a4(A.br(i4)*100)
i1=Math.abs(c7.a)
if(a9>i1&&a9<=i1*3/2)return n.$2(c7,a9)}q=$.dDf().q(l3)
i5=q==null?k4:q.b[1]
if(i5!=null){q=$.d3_()
p=l0.i9
q=q.b.test(p)}else q=!1
if(q)l0.bR="delete "+i5
q=$.dFk()
if(q.b.test(l3)){q=B.b("\\bhalf\\b",!1,!1)
p=l0.i9
q=q.b.test(p)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dEs()
if(q.b.test(l3)&&k8.length>1)return new B.I(l2,C.j,B.H(x.a))
q=$.dEH().q(l3)
i6=q==null?k4:q.b[1]
if(i6!=null&&k8.length>1&&C.h.a4(A.br(i6)*100)===C.b.cc(k8,0,new A.bYh(),x.S))return new B.I(l2,C.j,B.H(x.a))
q=$.dD9().q(l0.i9)
i7=q==null?k4:q.b[1]
if(i7!=null){q=$.dDg()
q=q.b.test(l3)}else q=!1
if(q)l0.bR=l3+" "+i7
q=$.dGh()
if(q.b.test(l3)&&k8.length>1)l0.bR=k7
k8=$.dDv().q(l3)
d6=k8==null?k4:k8.b[1]
if(d6!=null&&!c7.Q&&c7.y==null&&!C.c.aa(d6.toLowerCase(),"a ")){c7.db=null
c7.db=c7.aS()
c7.c=A.lc(d6)
l0.bL=l0.aT=l0.by=""
return new B.I(l2,C.j,B.aG([c7],x.a))}k8=$.dDI().q(l3)
i8=k8==null?k4:k8.b[1]
if(i8!=null)l0.bR="that was "+(C.c.aa(i8,"the ")?"on ":"")+i8
k8=$.dDJ()
if(k8.b.test(l3)){i9=c7.d
c7.db=null
c7.db=c7.aS()
c7.d=B.ah(B.K(i9),B.U(i9),B.aa(i9)-1,0,0,0,0)
l0.bL=l0.aT=l0.by=""
return new B.I(l2,C.j,B.aG([c7],x.a))}k8=$.dFB().q(l3)
j0=k8==null?k4:k8.b[1]
if(j0!=null)return n.$2(c7,Math.abs(c7.a)+C.h.a4(A.br(j0)*100))
k8=$.dFp().q(l3)
k8=k8==null?k4:k8.b[1]
j1=A.iG(k8==null?"":k8)
if(j1>1)return n.$2(c7,Math.abs(c7.a)*j1)
k8=$.dGP()
if(k8.b.test(l3))return new B.I(l2,C.j,B.H(x.a))
k8=$.dDT()
if(k8.b.test(l3))l0.bR=k6
j2=$.dEB().q(l3)
if(j2!=null){k8=j2.b
q=k8[1]
l0.bR="minus "+B.e(q==null?k8[2]:q)}k8=$.dFX()
if(k8.b.test(l3))l0.bR="start over"
k8=$.dFn().q(l3)
j3=k8==null?k4:k8.b[1]
if(j3!=null){a9=C.h.a4(A.br(j3)*100)
i1=Math.abs(c7.a)
if(C.e.S(i1,100)===0&&a9>i1&&a9<i1+100)return n.$2(c7,a9)}j4=$.dFV().q(l3)
k8=j4==null
j5=k8?k4:j4.b[1]
if(j5==null)j5=k8?k4:j4.b[2]
if(j5!=null)l0.bR="no it was "+j5
k8=$.dD6()
q=l0.i9
j6=k8.b.test(q)&&c7===w.gG(l2)?$.dGa().q(l3):k4
k8=$.dFv().q(l3)
if(k8==null)k8=j6
k8=k8==null?k4:k8.b[1]
j7=A.iG(k8==null?"":k8)
if(j7>1)return n.$2(c7,Math.abs(c7.a)*j7)
j8=$.dGR().q(l3)
if(j8!=null){k8=j8.b
w=k8[2]
if(w==null){k8=k8[3]
k8.toString}else k8=w
a9=C.h.a4(A.br(k8)*100)
i1=Math.abs(c7.a)
if(a9>i1&&a9<i1*2)return n.$2(c7,a9)}j9=$.dFb().q(l3)
if(j9!=null){k8=j9.b
l0.bR="plus "+B.e(k8[1])+" "+B.e(k8[2])}k8=$.dE3()
if(k8.b.test(l3)){a9=l0.jC
return a9>Math.abs(c7.a)?n.$2(c7,a9):new B.I(l2,C.j,B.H(x.a))}if(c7.z!=null){k8=$.dFe()
k8=k8.b.test(l3)}else k8=!1
if(k8)l0.bR="not monthly"
if(c7.z==null)k0=k4
else{k8=$.dEc().q(l3)
k0=k8==null?k4:k8.b[1]}if(k0!=null)return n.$2(c7,C.h.a4(A.br(k0)*100))
k8=$.dEZ()
if(k8.b.test(l3))return new B.I(l2,C.j,B.H(x.a))
k8=$.dDY().q(l3)
if(k8==null)k1=k4
else{k8=k8.b[1]
k1=k8==null?k4:k8.toLowerCase()}if(k1!=null){switch(k1){case"third":k8=3
break
case"quarter":k8=4
break
default:k8=2
break}return n.$2(c7,C.h.a4(Math.abs(c7.a)/k8))}k8=$.dFQ().q(l3)
k2=k8==null?k4:k8.b[1]
if(k2!=null&&A.dd(A.cX(k2).a).length!==0)l0.bR=k2+" "+C.h.ao(Math.abs(c7.a)/100,2)
k3=$.dFR().q(l3)
if(k3!=null){k8=k3.b[1]
k8.toString
k8=A.dd(A.cX(k8).a).length!==0}else k8=!1
if(k8){a9=C.h.ao(Math.abs(c7.a)/100,2)
k8=k3.b
w=k8[1]
k8=k8[2]==null?a9:C.h.ao(A.br(a9)/2,2)
l0.bR=B.e(w)+" "+k8}return k4},
v(d){return B.b(d,!1,!1)},
iG(d){var w=B.aY(d,null)
if(w==null)w=D.Wg.h(0,d.toLowerCase())
return w==null?0:w},
cYn(d,e,f){var w,v,u,t,s,r,q=d.length
if(q===0||q+e.length>200)return!1
q=$.dHq()
if(q.b.test(e)){q=$.dHx()
q=q.b.test(d)}else q=!1
if(q)return!1
q=$.dIq()
if(q.b.test(e)){w=$.ub
$.ub=!0
v=A.ao5(A.E6(d))
$.ub=w
q=!A.Yn(d).O8(A.Yn(v))}else q=!1
if(q)return!1
q=C.c.U(d)
u=C.c.U(e)
t=q+" # "+u
if(f){s=$.dHs()
s=s.b.test(t)}else s=!1
if(s)return!0
if(C.b.A($.dIk(),new A.c_5(t))&&!A.e8o(d,e))return!0
if(A.e8b(q,u))return!0
q=B.b("^\\W*(?:(?:i|we|and|but|then|so)\\W+)*(?:gave|paid|pay|handed|(?:got )?(?:another )?\\D?\\d\\S*(?: \\w+)? off|got \\D?\\d\\S* )",!1,!1)
if(!q.b.test(e)&&A.bZr(d,e))return!0
q=$.pU()
if(!q.b.test(e))return!1
q=$.dI1().q(d)
r=q==null?null:q.b[1]
if(r!=null){q=B.b("\\b(?:and|other|today|back|third|second|fourth)\\b",!1,!1)
q=q.b.test(r)&&A.dd(A.cX(r).a).length!==0}else q=!1
return q},
e8o(d,e){var w,v,u=$.dIl()
if(u.b.test(d)){u=B.b("[a-z] (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$",!1,!1)
u=!u.b.test(e)}else u=!0
if(u)return!1
w=A.dd(A.cX(d).a)
v=A.dd(A.cX(e).a)
return w.length!==0&&v.length!==0&&C.b.gE(C.b.gG(w).e.a)!==C.b.gE(C.b.gG(v).e.a)},
e8m(d,e,f,g,h){var w,v,u,t,s,r,q,p=C.c.F(h,B.b("\\btwice\\b",!1,!1),"2 times"),o=g.b,n=J.am(o)
if(n.gt(o)===1){w=$.d3g()
w=w.b.test(p)}else w=!1
if(w)d.no=p
w=g.a
v=J.am(w)
if(v.gt(w)===f.length){u=$.dIt()
u=u.b.test(h)}else u=!1
if(u){u=B.bi(w,0,x.a)
t=B.F(u)
d.mC=new B.ek(new B.n(u,new A.c_e(f),t.i("n<w.E>")),new A.c_f(),t.i("ek<w.E,k>")).cc(0,-1,new A.c_g(),x.S)}u=!1
if(n.ga2(o)){t=g.c
if(t.gt(t)===1){t=$.a2I()
if(t.b.test(h)){u=$.pU()
u=!u.b.test(h)}}}if(u)d.e6=v.bu(w,g.c.gT(0))
if(n.gt(o)===1){o=$.dHj()
o=o.b.test(h)}else o=!1
if(o)d.lQ=!0
s=d.e5
d.e5=""
if(s.length!==0){d.ni=s
return}o=!0
if(f.length!==0)if(!d.fn)if(v.gt(w)===f.length){n=$.dIw()
if(!n.b.test(h)){o=$.awZ()
o=o.b.test(h)||!e.eS(h)}}if(o)return
o=B.c([],x.t)
for(n=B.bi(w,0,x.a),u=J.a_(n.a),n=n.b,t=new B.bO(u,n);t.k();){r=t.c
r=r>=0?new B.d(n+r,u.gu()):B.a4(B.aW())
q=r.a
if(!A.B3(r.b,f[q]))o.push(q)}n=o.length
if(n>1)return
n=n!==0&&f[C.b.gT(o)].c.length!==0&&v.h(w,C.b.gT(o)).c!==f[C.b.gT(o)].c&&v.h(w,C.b.gT(o)).a===f[C.b.gT(o)].a
d.nj=n
if(o.length!==0&&!n)return
d.ni=h
d.j2=f},
e8j(d,e,f){var w,v,u,t,s,r,q,p,o,n,m=null,l=d.dG.length===0?m:$.dIv().q(f)
if(l!=null){w=l.b
d.bR=B.e(w[1])+"."+B.e(w[2])}w=$.a2I()
if(w.b.test(f))return!1
v=$.dHe().q(f)
u=$.dHd().q(f)
w=v==null
t=w?m:v.b[1]
if(t==null)t=u==null?m:u.b[2]
if(t!=null){w=w?m:v.b[2]
if(w==null){w=u.b[1]
w.toString}s=A.cVm(e,w)
if(s.length<2)return!1
w=B.c([],x.s)
for(r=s.length,q=t+" ",p=0;p<s.length;s.length===r||(0,B.o)(s),++p)w.push(q+s[p])
d.dG=w
d.bL=d.aT=d.by=""
return!0}w=$.d3a().q(f)
o=w==null?m:w.b[1]
if(o==null||!e.eS(o))return!1
n=C.c.F(d.by,". ","")
if(d.dG.length===0&&n.length===0)return!1
w=B.c([],x.s)
r=d.dG
if(r.length===0)w.push(n)
else C.b.C(w,r)
w.push(o)
s=A.cVm(e,C.b.a9(w," and "))
if(s.length<2)return!1
d.dG=s
d.bL=d.aT=d.by=""
return!0},
E7(d,e){var w,v=A.cX(e).a,u=B.a3(new B.n(v,new A.bZv(),B.A(v).i("n<1>")))
if(u==null)return 0
if(u.f)return u.d
w=u.e
if(w==null)w=0
if(w>99){v=Math.abs(d.a)
v=Math.abs(w-v)<Math.abs(w*100-v)}else v=!1
return v?w:w*100},
e8e(d5,d6,d7,d8,d9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3=null,d4=$.dHr().q(d8)
if((d4==null?d3:d4.b[5])!=null){w=new A.bZR()
v=d4.b
u=v[1]
u.toString
u=w.$1(u)
t=v[3]
t.toString
s=u-w.$1(t)
if(s>0){d5.bR=B.e(v[5])+" "+C.h.ao(s,2)
return d3}}r=d5.nm
q=d5.nn
p=d5.iR
d5.nm=null
d5.nn=!1
d5.iR=""
w=J.aX(d7)
o=B.aB(w.aW(d7,new A.bZy()))
if(o==null)return d3
if(r!=null&&r.a<w.gt(d7)){v=$.dHR()
if(v.b.test(d8)){n=w.h(d7,r.a)
n.bq(r.b)
d5.bL=d5.aT=d5.by=""
return new B.I(d7,C.j,B.aG([n],x.a))}v=$.dIG()
if(v.b.test(d8))return new B.I(d7,C.j,B.H(x.a))}m=$.dIH().q(d8)
if(m==null)m=$.dIn().q(d8)
l=$.dHH().q(d8)
k=m==null?l:m
if(k!=null){j=Math.abs(o.a)
v=k.b[1]
v.toString
s=A.E7(o,v)
if(s===j)return new B.I(d7,C.j,B.H(x.a))
if(s>0&&Math.abs(s-j)*2<=j){if(l!=null)d5.nm=new B.d(w.bu(d7,o),j)
o.db=null
o.db=o.aS()
o.bq(s)
d5.bL=d5.aT=d5.by=""
return new B.I(d7,C.j,B.aG([o],x.a))}}if(q){v=$.dHu()
v=v.b.test(d8)}else v=!1
if(v){d5.nn=!0
return new B.I(d7,C.j,B.H(x.a))}i=$.dHz().q(d8)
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
s=A.E7(o,v)}v=B.b("\\b(?:them|him|her|with|over|handed)\\b",!1,!1)
g=v.b.test(d8)
v=o.a
u=g?1:1.35
if(s>Math.abs(v)*u&&C.e.S(s,500)===0){d5.nn=!0
d5.jC=s
d5.bL=d5.aT=d5.by=""
return new B.I(d7,C.j,B.H(x.a))}}f=d5.kM
v=!1
if(f!=null)if(d5.ia.length!==0)if(f<w.gt(d7))if(C.b.aJ(d5.ia,new A.bZz(d7))){v=$.d3h()
v=v.b.test(d8)}if(v){n=w.h(d7,f)
v=B.c([],x.R)
for(u=d5.ia,t=u.length,e=0;e<u.length;u.length===t||(0,B.o)(u),++e)v.push(w.h(d7,u[e]))
n.bq(C.b.cc(v,Math.abs(n.a),new A.bZA(),x.S))
for(w=v.length,e=0;e<w;++e){d=v[e]
d.db=null
d.e=!1}d5.ia=B.c([],x.t)
d5.kM=null
d5.kN=!1
d5.bL=d5.aT=d5.by=""
w=B.aG([n],x.a)
w.C(0,v)
return new B.I(d7,C.j,w)}a0=d5.e6
a1=d5.bz
a2=d5.dI
d5.e6=-1
d5.bz=!1
d5.dI=""
a3=$.dHN().q(d8)
if(a3!=null&&o===w.gG(d7)&&o.c.toLowerCase()===a3.b[1].toLowerCase()){v=a3.b[2]
v.toString
s=A.E7(o,v)
j=Math.abs(o.a)
if(s!==j&&Math.abs(s-j)*5<=j){o.db=null
o.db=o.aS()
o.bq(s)
d5.bL=d5.aT=d5.by=""
return new B.I(d7,C.j,B.aG([o],x.a))}}a4=d5.hY
d5.hY=""
if(a4.length!==0){s=$.cTL().q(d8)
if(s!=null){v=s.b[1]
v.toString
v=A.E7(o,v)<Math.abs(o.a)}else v=!1
if(v){d5.bL=d5.aT=d5.by=""
d5.bR=B.e(s.b[1])+" of that was "+a4
return d3}}v=$.dIz().q(d8)
a5=v==null?d3:v.b[1]
if(a5!=null&&d6.eS(a5)){d5.hY=a5
return new B.I(d7,C.j,B.H(x.a))}a6=d5.no
d5.no=""
a7=a6.length===0?d3:$.dHQ().q(d8)
if(a7!=null){v=$.d3g().q(a6).b
u=v.index
v=v[1].length
t=a7.b[1]
t.toString
a8=C.c.dd(a6,u,u+v,t)
s=E.oX(d6.aU(C.j,a8,d9).b)
if(s!=null){o.db=null
o.db=o.aS()
o.bq(Math.abs(s.a))
d5.no=a8
d5.bL=d5.aT=d5.by=""
return new B.I(d7,C.j,B.aG([o],x.a))}}a9=$.dH8().q(d8)
if(a9!=null){v=a9.b
u=v[2]
u.toString
b0=d6.vc(u,"")
b1=v[1].toLowerCase()
if(b0!=null&&w.A(d7,new A.bZJ(b1))){v=B.c([],x.R)
for(w=w.gI(d7);w.k();){u=w.gu()
if(u.e)t=!(u.x!=null&&u.w!=null)&&!u.at&&u.c.toLowerCase()!==b1
else t=!1
if(t)v.push(u)}for(w=v.length,e=0;e<v.length;v.length===w||(0,B.o)(v),++e){n=v[e]
n.db=null
n.db=n.aS()
n.b=b0
n.y=null
n.f=n.Q=!1
n.as=null}d5.bL=d5.aT=d5.by=""
return new B.I(d7,C.j,B.bx(v,x.a))}}v=$.dHb()
if(v.b.test(d8)){d5.bz=!0
return new B.I(d7,C.j,B.H(x.a))}if(a1){v=$.dHZ()
v=v.b.test(d8)}else v=!1
if(v)return new B.I(d7,C.j,B.H(x.a))
b2=$.dGX().q(d8)
if(b2!=null){v=b2.b[1]
v.toString
s=A.E7(o,v)
b3=Math.abs(o.a)
if(s>0&&s<b3&&C.e.S(b3,s)===0&&C.e.f1(b3,s)<32)return new B.I(d7,C.j,B.H(x.a))}b4=$.dIx().q(d8)
if(b4!=null)d5.bR="rounded up to "+B.e(b4.b[1])
b5=new A.bZw(d7)
b6=new A.bZx(d5,d7)
if(a0<0||a0>=w.gt(d7))b7=d3
else{v=$.dH2().q(d8)
b7=v==null?d3:v.b[1]}if(b7!=null){v=B.a3(d6.aU(C.j,"lunch 1 "+b7,d9).b)
b8=v==null?d3:v.d
if(b8!=null)return b6.$2(B.c([w.h(d7,a0)],x.R),new A.bZK(b8))}b9=$.dHJ().q(d8)
if(b9!=null){c0=w.aW(d7,new A.bZL()).gt(0)
if(c0!==2)v=c0>2&&b9.b[1]!=="two"
else v=!0
if(v){d5.bL=d5.aT=d5.by=""
return d6.aU(d7,"put them together",d9)}}v=p.length!==0
if(v){c1=$.dI8().q(d8)
if(c1==null)b0=d3
else{u=c1.b[2]
u.toString
b0=d6.vc(C.c.F(u,B.b("^ (?:in|into|under|to) (?:the )?",!1,!1),""),"")}if(b0!=null)return b6.$2(b5.$1(p),new A.bZM(b0))
u=$.d3b()
if(u.b.test(d8))return b6.$2(b5.$1(p),new A.bZN())}u=$.dIf()
if(u.b.test(d8)){if(v)c2=b5.$1(p)
else{v=d5.lq
if(v.length===0){v=B.c([],x.R)
c2=v}else{v=A.dcq(v)
u=B.A(v).i("ix<1,aM>")
v=B.x(new B.ix(v,b5,u),u.i("w.E"))
c2=v}}if(J.aD(c2)!==0){d5.lq=""
return b6.$2(c2,new A.bZO())}}v=$.a2I()
u=!1
if(!v.b.test(d8)){v=$.dHp()
if(v.b.test(d8)){v=$.dI_()
if(!v.b.test(d8))if(d6.eS(d8)){v=$.dIr()
v=v.b.test(d8)}else v=!0
else v=u}else v=u}else v=u
if(v)return new B.I(d7,C.j,B.H(x.a))
c3=d5.ib
d5.ib=!1
if(c3){v=$.pU()
v=v.b.test(d8)}else v=!1
if(v){s=$.cTL().q(d8)
if(s!=null){v=s.b[1]
v.toString
c0=A.E7(o,v)
if(c0>0)return b6.$2(B.c([o],x.R),new A.bZP(c0))}}v=$.dIA()
if(v.b.test(d8)){d5.ib=!0
return new B.I(d7,C.j,B.H(x.a))}c4=new A.bZS()
v=o.db
j=v==null?d3:Math.abs(v.a)
v=$.dHi().b
if(v.test(d8)&&j!=null&&j!==Math.abs(o.a)&&J.q(c4.$1(j),c4.$1(Math.abs(o.a))))return new B.I(d7,C.j,B.H(x.a))
if(v.test(d8)){d5.ib=!0
c0=Math.abs(o.a)
f=C.e.a6(c0,100)
if(f<11||f>99||C.e.S(f,10)===0||C.e.S(f,11)===0)return new B.I(d7,C.j,B.H(x.a))
return b6.$2(B.c([o],x.R),new A.bZQ(f,c0))}v=$.dH6()
if(v.b.test(d8))return b6.$2(B.c([o],x.R),new A.bZB())
c5=$.dHS().q(d8)
if(c5!=null){v=c5.b[1]
v.toString
v=d6.vc(v,"")==o.b}else v=!1
if(v){v=c5.b[2]
v.toString
b0=d6.vc(v,"")
v=b0==null
if(!v&&b0!==o.b)return b6.$2(B.c([o],x.R),new A.bZC(b0))
if(v)return b6.$2(B.c([o],x.R),new A.bZD(c5))}v=$.dI3()
if(v.b.test(d8)){v=B.c([],x.R)
for(w=w.gI(d7);w.k();){u=w.gu()
if(u.e)t=!(u.x!=null&&u.w!=null)&&!u.at
else t=!1
if(t)v.push(u)}return b6.$2(v,new A.bZE())}c6=$.dIg().q(d8)
v=B.c([],x.R)
for(u=w.gI(d7);u.k();){t=u.gu()
if(t.e)c7=!(t.x!=null&&t.w!=null)&&!t.at
else c7=!1
if(c7)v.push(t)}u=!1
if(c6!=null)if(v.length===2)if(C.b.aJ(v,new A.bZF())){u=v[0]
t=u.c
c7=v[1]
u=t!==c7.c&&Math.abs(u.a)!==Math.abs(c7.a)}if(u){u=v[0].a
t=v[1].a
c7=c6.b
n=v[Math.abs(u)>Math.abs(t)===(c7[1]!=null)?0:1]
d8=C.c.dd(d8,c7.index,c6.gbj(),"the "+n.c)
d5.bR=d8}c8=$.dIC().q(d8)
if(c8!=null){n=B.aB(w.aW(d7,new A.bZG(c8)))
if(n!=null){d8=C.c.dd(d8,c8.b.index,c8.gbj(),"the "+n.c)
d5.bR=d8}}v=$.dHo().q(d8)
if(v==null)c9=d3
else{v=v.b[1]
c9=v==null?d3:v.toLowerCase()}if(c9!=null){d0=w.dl(d7,new A.bZH(c9))
v=B.c([],x.s)
u=w.dR(d7,d0<0?w.gt(d7):d0)
t=u.$ti
u=new B.b0(u,u.gt(0),t.i("b0<aK.E>"))
t=t.i("aK.E")
while(u.k()){c7=u.d
if(c7==null)c7=t.a(c7)
if(c7.e&&c7.c.length!==0)v.push(c7.c)}if(v.length===1)d5.iR=C.b.gT(v).toLowerCase()
if(v.length>1)d5.lq=C.b.a9(v," and ")
if(v.length!==0)return new B.I(d7,C.j,B.H(x.a))}d1=w.gt(d7)<2?d3:$.dHY().q(d8)
if(d1!=null){w=d1.b[1]
w.toString
d5.dI=w
return new B.I(d7,C.j,B.H(x.a))}v=$.dHX().q(d8)
if(v==null)d2=d3
else{v=v.b[1]
d2=v==null?d3:v.toLowerCase()}if(d2!=null&&w.A(d7,new A.bZI(d2))){if(a2.length!==0){d5.bR="the "+d2+" "+a2
return d3}d5.iR=d2}return d3},
e8n(c6,c7,c8,c9,d0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=null,c5=$.dHP()
if(c5.b.test(c9))c6.bR="new category"
w=A.e87(c6,c7,c8,c9,d0)
if(w!=null)return w
c5=x.R
v=B.c([],c5)
for(u=J.aX(c8),t=u.gI(c8);t.k();){s=t.gu()
if(s.e)r=!(s.x!=null&&s.w!=null)&&!s.at
else r=!1
if(r)v.push(s)}q=new A.c_j(v)
if(v.length!==0){p=$.dHw().q(c9)
if(p!=null){t=p.b
s=t[1]
o=("all "+B.e(s==null?t[2]:s)).toLowerCase()}else{t=$.dHv().q(c9)
if(t==null)o=c4
else{t=t.b[1]
t=t==null?c4:t.toLowerCase()
o=t}}if(o!=null){n=o==="both"?2:A.iG(C.b.gG(o.split(" ")))
m=n===0?v:B.ba(v,v.length-n,c4,x.a)
if(n<=v.length&&J.aD(m)>1){for(c5=J.a_(m);c5.k();){v=c5.gu()
v.db=null
v.db=v.aS()
u=v.a
t=Math.abs(C.h.a4(Math.abs(u)/2))
v.a=u<0?-t:t}c6.bL=c6.aT=c6.by=""
return new B.I(c8,C.j,B.bx(m,x.a))}}l=$.dHc().q(c9)
t=l==null
k=t?c4:l.b[1]
if(k==null)k=t?c4:l.b[2]
if(k!=null&&q.$1(k))c6.bR=k+" was "+B.e(l.b[3])
t=$.dHC().q(c9)
j=t==null?c4:t.b[1]
if(j!=null)c6.bR="that was "+C.b.gG(j.split(" "))+"'s treat"
i=$.dHV().q(c9)
if(i!=null){t=i.b
s=t[1]
s.toString
if(q.$1(s))c6.bR="delete "+B.e(t[1])
else{s=B.b("^(?:it|that|this)$",!1,!1)
r=t[1]
r.toString
if(s.b.test(r))c6.bR="that was "+B.e(t[2])+"'s treat"}}h=$.dHI().q(c9)
if(h!=null){t=h.b[2]
t.toString
t=q.$1(t)}else t=!1
if(t){t=h.b
c6.bR="I meant "+B.e(t[1])+" instead of "+B.e(t[2])}t=$.dHG().q(c9)
g=t==null?c4:t.b[1]
if(g!=null)c6.bR="no it was "+g
f=$.dI4().q(c9)
t=f==null
e=t?c4:f.b[1]
if(e==null)e=t?c4:f.b[2]
if(e!=null&&q.$1(e))c6.bR="delete "+e
t=$.dH3().q(c9)
d=t==null?c4:t.b[1]
t=$.dIc().q(c6.i9)
a0=t==null?c4:t.b[1]
if(d!=null&&a0!=null)c6.bR=a0+" "+d
a1=C.b.gG(v)
a2=$.dIi().q(c9)
if(a2!=null&&a1===u.gG(c8)){v=a2.b[1]
v.toString
a3=A.E7(a1,v)
a4=Math.abs(a1.a)
if(a4>0&&a3>a4&&C.e.S(a3,a4)===0&&a3<=a4*6){a1.db=null
a1.db=a1.aS()
a1.bq(a3)
c6.bL=c6.aT=c6.by=""
return new B.I(c8,C.j,B.aG([a1],x.a))}}}a5=B.aB(c8)
v=!1
if(a5!=null)if(a5.e)if(a5.at)if(a5.y!=null){v=$.dHM()
v=v.b.test(c9)}if(v){a1=E.oX(c7.aU(C.j,c9,d0).b)
if(a1!=null)v=!(a1.x!=null&&a1.w!=null)&&a1.b==null&&a1.y==null&&a1.c.length!==0
else v=!1
if(v){a1.y=a5.y
c6.bL=c6.aT=c6.by=""
v=B.x(u.fH(c8,u.gt(c8)-1),x.a)
v.push(a1)
return new B.I(v,B.c([a1],c5),F.aM)}}if(u.ga2(c8)){v=$.d3j()
v=v.b.test(c9)}else v=!1
if(v)return new B.I(c8,C.j,B.H(x.a))
v=$.d3j().q(c9)
if(v==null)a6=c4
else{v=v.b[1]
a6=v==null?c4:v.toLowerCase()}if(a6!=null&&u.A(c8,new A.c_h(a6)))c6.bR="delete "+a6
a7=c6.jR
c6.jR=-1
v=!1
if(a7>=0)if(a7<u.gt(c8)){v=$.pU()
v=v.b.test(c9)}if(v){a1=u.h(c8,a7)
a3=c7.aU(C.j,"lunch "+c9,d0).b
v=J.am(a3)
if(v.gt(a3)===1){a1.bq(Math.abs(v.gT(a3).a))
c6.bL=c6.aT=c6.by=""
return new B.I(c8,C.j,B.aG([a1],x.a))}}a8=$.dIs().q(c9)
if(a8!=null)c6.bR="the "+B.e(a8.b[1])+" one is wrong"
a9=$.dH9().q(c9)
if(a9!=null){v=a9.b
if(v[4]==null){t=v[3]
t.toString
b0=t}else{t=v[3]
t.toString
t=B.dj(t)
b0=C.h.ao((t==null?0:t)/100,2)}t=B.b("increase|raise",!1,!1)
s=v[1]
s.toString
if(t.b.test(s)){v=v[2]
if(v==null)v="that"
v="add "+b0+" to "+v}else{v=v[2]
if(v==null)v="that"
v="take "+b0+" off "+v}c6.bR=v}b1=c6.oq
c6.oq=C.pv
v=$.dIB()
if(v.b.test(c9)){v=B.c([],x.u)
for(t=u.gI(c8);t.k();)v.push(t.gu().e)
c6.oq=v}v=$.dH7().q(c9)
if(v==null)b2=c4
else{v=v.b[1]
b2=v==null?c4:v.toLowerCase()}if(b1.length===u.gt(c8)&&b2!=null){v=x.a
t=B.H(v)
for(v=B.bi(c8,0,v),s=J.a_(v.a),v=v.b,r=new B.bO(s,v);r.k();){b3=r.c
b3=b3>=0?new B.d(v+b3,s.gu()):B.a4(B.aW())
a1=b3.b
if(b1[b3.a]&&!a1.e&&a1.c.toLowerCase()===b2)t.D(0,a1)}for(v=B.c1(t,t.r,t.$ti.c),s=v.$ti.c;v.k();){r=v.d
if(r==null)r=s.a(r)
r.e=!0
r.db=null}if(t.a!==0){c6.bL=c6.aT=c6.by=""
return new B.I(c8,C.j,t)}}b4=B.aB(u.aW(c8,new A.c_i()))
v=$.dId().q(c9)
if(v==null)v=$.dHh().q(c9)
b5=v==null?c4:v.b[1]
b6=$.dHy().q(c9)
v=b4==null
if(!v&&b6!=null){t=b6.b
s=t[1]
s.toString
b7=c7.vc(s,"")
s=t[2]
s.toString
b8=c7.vc(s,"")
s=b7==null
if(!((!s||b8!=null)&&b7!=b8)){r=!1
if(s)if(b8==null){b3=t[1]
b3.toString
if(c7.eS(b3)){r=t[2]
r.toString
r=c7.eS(r)}}}else r=!0
if(r){o=Math.abs(b4.a)
b9=C.e.a6(o,2)
c0=b4.aS()
c0.db=null
c0.bq(b9)
v=b8==null
if(v){u=t[2]
u.toString
u=A.lc(u)}else u=""
c0.c=u
if(v)c0.b=null
else c0.fw(b8)
b4.db=null
b4.db=b4.aS()
b4.bq(o-b9)
if(s){b4.b=null
v=t[1]
v.toString
b4.c=A.lc(v)}else b4.fw(b7)
c6.bL=c6.aT=c6.by=""
v=x.a
u=B.x(c8,v)
u.push(c0)
return new B.I(u,B.c([c0],c5),B.aG([b4],v))}}t=b5==null
if(t){s=$.dH0().q(c9)
c1=s==null?c4:s.b[1]}else c1=b5
if(c1!=null)v=!t&&v
else v=!0
if(v)return c4
v=B.a3(c7.aU(C.j,"lunch 1 on "+c1,d0).b)
c2=v==null?c4:v.d
if(c2==null)return c4
if(!t){a1=b4.aS()
a1.db=null
a1.d=c2
c6.bL=c6.aT=c6.by=""
c6.jR=u.gt(c8)
v=x.a
u=B.x(c8,v)
u.push(a1)
return new B.I(u,B.c([a1],c5),B.H(v))}c5=B.c([],c5)
for(v=u.gI(c8);v.k();){u=v.gu()
if(u.e){t=u.d
t=B.K(t)===B.K(c2)&&B.U(t)===B.U(c2)&&B.aa(t)===B.aa(c2)}else t=!1
if(t)c5.push(u)}for(v=c5.length,c3=0;c3<c5.length;c5.length===v||(0,B.o)(c5),++c3){a1=c5[c3]
a1.db=null
a1.db=a1.aS()
a1.e=!1}c6.bL=c6.aT=c6.by=""
return new B.I(c8,C.j,B.bx(c5,x.a))},
e8l(d,a0,a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null
d.bR=C.c.v(a2,B.b("\\b(delete|remove) (?:all|everything) (?:but|apart from|besides)\\b",!1,!1),new A.c_a())
w=$.dH5()
if(w.b.test(a2)){w=$.d3h()
w=!w.b.test(a2)}else w=!1
if(!w)if(J.dp(a1)){w=$.dH4()
w=w.b.test(a2)}else w=!1
else w=!0
if(w)return new B.I(a1,C.j,B.H(x.a))
w=$.ax_()
if(w.b.test(a2))return d.dG.length===0?e:new B.I(a1,C.j,B.H(x.a))
w=J.aX(a1)
v=!1
if(w.A(a1,new A.c_b())){u=B.b("[$\xa3\u20ac]",!1,!1)
if(!u.b.test(a2)){u=$.dHa()
if(u.b.test(a2)){v=B.b("\\bfloor\\W*$",!1,!1)
v=v.b.test(a2)||!C.b.A(A.dd(A.cX(a2).a),new A.c_c())}}}if(v)return new B.I(a1,C.j,B.H(x.a))
t=A.e8e(d,a0,a1,a2,a3)
if(t!=null)return t
a2=d.bR
s=d.nl
d.nl=""
if(s.length!==0){v=B.b("^\\W*[a-z]",!1,!1)
v=v.b.test(a2)}else v=!1
if(v){d.bR="of that "+s+" "+a2
return e}r=$.dHk().q(a2)
if(r!=null){w=r.b
v=w[2]
v.toString
d.nl=v
w=w[1]
w.toString
d.bR=w
return e}if(A.e8j(d,a0,a2))return new B.I(a1,C.j,B.H(x.a))
q=A.e8n(d,a0,a1,a2,a3)
if(q!=null)return q
p=d.op
v=$.dHl()
d.op=v.b.test(a2)
if(p){v=$.dHW()
v=v.b.test(a2)}else v=!1
if(v)return new B.I(a1,C.j,B.H(x.a))
v=w.aW(a1,new A.c_d())
o=B.x(v,v.$ti.i("w.E"))
n=B.aB(o)
m=d.lS
v=$.dHg()
d.lS=v.b.test(a2)
l=d.nk
v=$.dH_().q(a2)
v=v==null?e:v.b[1]
d.nk=v==null?"":v
k=d.mC
d.mC=-1
j=$.dI0().q(a2)
if(j!=null&&k>=0&&k<w.gt(a1)){i=w.h(a1,k)
h=Math.abs(i.a)
switch(j.b[1].toLowerCase()){case"third":w=3
break
case"quarter":w=4
break
default:w=2
break}i.e=!0
i.db=null
i.bq(h-C.h.a4(h/w))
d.bL=d.aT=d.by=""
return new B.I(a1,C.j,B.aG([i],x.a))}w=n!=null
if(w){g=l.length===0?e:$.dGZ().q(a2)
if(g!=null)d.bR="no, "+B.e(g.b[1])+" "+l+" ago"
v=$.dIF()
if(!v.b.test(a2)){v=$.dIe()
v=v.b.test(a2)}else v=!0
if(v){d.bL=d.aT=d.by=""
return new B.I(a1,C.j,B.H(x.a))}v=$.dIE()
if(v.b.test(a2))d.bR="add a note"
f=m?$.dHf().q(a2):e
if(f!=null)d.bR="no, on the "+B.e(f.b[1])}v=A.e8i(d,a0,a1,a2,a3)
if(v==null)v=A.e8f(d,a0,a1,a2,a3)
if(v==null)v=A.e8d(d,a0,a1,o,a2,a3)
if(v==null)v=A.e8g(d,a0,a1,a2,a3)
if(v==null){if(w)w=n.x!=null&&n.w!=null
else w=!0
w=w?e:A.e8h(d,a0,a1,n,a2,a3)}else w=v
return w},
e8f(d,e,a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=d.j1
d.j1=null
w=d.ni
d.ni=""
v=$.dIb()
if(v.b.test(a1)){d.j1=D.e3g
d.bL=d.aT=d.by=""
return new B.I(a0,C.j,B.H(x.a))}v=J.am(a0)
if(v.ga2(a0)&&f==null)return g
u=f!=null
if(u){t=$.dID()
t=t.b.test(a1)}else t=!1
if(t){d.j1=f
return new B.I(a0,C.j,B.H(x.a))}if(u){s=f.a
w=f.b
v=$.d3c()
if(v.b.test(a1)){v=e.aU(C.j,w+" "+a1+" "+s,a2).b
if(J.dg(v)){d.bL=d.aT=d.by=""
u=x.a
t=B.x(a0,u)
C.b.C(t,v)
return new B.I(t,v,B.H(u))}return g}v=$.cTK().q(a1)
r=v==null?g:v.b[1]
if(r==null)r=a1
v=$.d0q()
u=!0
if(!v.b.test("and "+r)){v=$.d3d()
if(!v.b.test(r)){v=B.b("^\\W*on the (?:\\d+(?:st|nd|rd|th)|first|second|third|fourth|fifth|tenth|fifteenth|twentieth|last(?: day)?)\\W*$",!1,!1)
v=v.b.test(r)}else v=u}else v=u
if(v){d.j1=new B.d(s+" "+r,w)
return new B.I(a0,C.j,B.H(x.a))}v=$.d3i().q(r)
q=v==null?g:v.b[1]
if(q==null)q=C.c.F(r,B.b("^\\W*(?:(?:i|we) )?(?:(?:was|were|went) )?(?:(?:at|to|in) )?(?:the )?",!1,!1),"")
if(e.eS(q)){d.j1=new B.d(s,q)
return new B.I(a0,C.j,B.H(x.a))}return g}u=$.a2k()
t=d.by
if(u.b.test(t)){u=$.d3c()
u=!u.b.test(a1)&&e.eS(a1)}else u=!1
if(u){d.j1=new B.d(C.c.F(d.by,B.b("^\\W*(?:and|then)\\W+(?:then\\W+)?",!1,!1),""),a1)
d.bL=d.aT=d.by=""
return new B.I(a0,C.j,B.H(x.a))}p=$.dHD().q(a1)
if(p!=null){v=p.b[1]
v.toString
d.j1=new B.d(v,"")
d.bL=d.aT=d.by=""
return new B.I(a0,C.j,B.H(x.a))}if(w.length!==0&&d.j2.length===v.gt(a0)){u=new A.bZT(a0,d)
o=$.d3d().q(a1)
if(o!=null){v=o.b[1]
v.toString
d.j1=new B.d(v,w)
d.bL=d.aT=d.by=""
return new B.I(u.$0(),C.j,B.H(x.a))}t=$.cTK().q(a1)
n=t==null?g:t.b[1]
if(d.nj&&n!=null&&e.eS(n))d.e5=n
t=$.pU()
if(t.b.test(a1))t=d.nj||A.e8k(w,a0,a1)
else t=!1
if(t){t=e.aU(C.j,w+" "+a1,a2).b
if(J.dg(t)){d.bL=d.aT=d.by=""
v=x.a
u=B.x(u.$0(),v)
C.b.C(u,t)
return new B.I(u,t,B.H(v))}}}u=$.d3a().q(a1)
m=u==null?g:u.b[1]
u=!1
if(m!=null)if(!C.c.j(m.toLowerCase(),"categor"))if(e.eS(m)){u=$.awZ()
u=!u.b.test(m)&&!v.A(a0,new A.bZU(m))}if(u){d.j1=new B.d("",m)
d.bL=d.aT=d.by=""
return new B.I(a0,C.j,B.H(x.a))}l=B.aB(v.aW(a0,new A.bZV()))
if(l!=null)u=!(l.x!=null&&l.w!=null)
else u=!1
if(u){u=$.dHO().q(a1)
k=u==null?g:u.b[1]
u=$.dHn().q(a1)
j=u==null?g:u.b[1]
i=e.cX("present")
u=!1
if(k!=null)if(e.eS(k))if(!v.A(a0,new A.bZW(k))){v=$.awZ()
v=!v.b.test(k)}else v=u
else v=u
else v=u
if(v)f=new B.d("",k)
else{if(j!=null)if(!(i!=null&&i===l.b)){v=$.dHt()
u=l.c
v=v.b.test(u)}else v=!0
else v=!1
f=v?new B.d("","present for "+j):g}if(f!=null){d.j1=f
d.bL=d.aT=d.by=""
return new B.I(a0,C.j,B.H(x.a))}}h=$.d3i().q(a1)
if(h!=null){v=h.b[1]
v.toString
v=e.eS(v)}else v=!1
if(v){v=h.b[1]
v.toString
d.j1=new B.d("",v)
d.bL=d.aT=d.by=""
return new B.I(a0,C.j,B.H(x.a))}return g},
e8k(d,e,f){var w,v,u,t=C.c.bW(d.toLowerCase(),B.b("[^a-z&]+",!1,!1)),s=B.A(t).i("n<1>"),r=B.bx(new B.n(t,new A.c_6(),s),s.i("w.E"))
t=r.pm(D.eGt)
if(!t.gaD(t)){t=B.b("[a-z] and [a-z]",!1,!1)
s=C.c.F(d,B.b("^\\W*(?:(?:oh|then|also|so|well)\\W+)+",!1,!1),"")
t=t.b.test(s)||J.df(e,new A.c_7(r))}else t=!0
if(t)return!1
t=B.b("^\\W*[a-z]",!1,!1)
if(t.b.test(f))return!0
t=A.cX(f).a
w=B.a3(new B.n(t,new A.c_8(),B.A(t).i("n<1>")))
t=B.aB(J.bJ(e,new A.c_9()))
v=t==null?null:Math.abs(t.a)
if(v==null)v=0
if(w==null)u=0
else if(w.f){t=w.d
u=t}else{t=w.e
t=(t==null?0:t)*100
u=t}return u!==0&&Math.abs(v-u)*4<=v},
dcq(d){var w=B.b("[^a-z& ,-]",!1,!1)
w=C.c.bW(B.B(d.toLowerCase(),w,""),B.b("\\s*(?:,|\\band\\b)\\s*",!1,!1))
w=new B.ar(w,new A.c_3(),B.A(w).i("ar<1,i>")).mW(0,new A.c_4())
w=B.x(w,w.$ti.i("w.E"))
return w},
dcp(d,e){var w=A.dcq(e)
return w.length>1&&C.b.aJ(w,new A.c_2(d))},
e8d(d,e,f,g,h,i){var w,v,u,t,s,r,q=null,p=d.lq
d.lq=""
if(p.length!==0){w=C.c.F(C.c.F(C.c.F(p,B.b("^all (?:three|four)$",!1,!1),"all of them"),B.b("^all\\b(?! of)",!1,!1),"everything"),B.b("\\b(?:but|apart from|besides)\\b",!1,!1),"except")
v=$.d3b()
if(v.b.test(h)){d.bL=d.aT=d.by=""
return e.aU(f,"delete "+w,i)}u=C.c.F(h,$.dHB(),"were ")
v=$.dGY()
if(v.b.test(u)){v=$.d3e()
v=!v.b.test(p)}else v=!1
if(v){d.bL=d.aT=d.by=""
v=B.b("^\\W*(?:was|were|are|is)\\b",!1,!1)
return e.aU(f,v.b.test(u)?w+" "+u:w+" were "+u,i)}v=$.a2I()
if(v.b.test(h)&&A.dcp(g,p))d.bR=p+" "+h}if(g.length>1&&A.dcp(g,h)){d.lq=C.c.U(h)
return new B.I(f,C.j,B.H(x.a))}if(g.length<2)t=q
else{v=$.dIj()
s=$.cTK().q(h)
s=s==null?q:s.b[1]
t=v.q(s==null?h:s)}v=t==null
r=!v||g.length<2?q:$.d3e().q(h)
if(r!=null){d.lq="the "+B.e(r.b[1])
return q}if(!v){v=$.dIy()
s=t.b[1]
s.toString
v=v.b.test(s)}else v=!0
if(v)return q
v=t.b[1]
v.toString
d.lq=v
return new B.I(f,C.j,B.H(x.a))},
e8i(d,e,f,g,h){var w,v,u,t,s,r,q,p=null,o=$.dHK().q(g)
if(o!=null){w=o.b[2]
d.lP=B.c([w==null?"":w,"","",""],x.s)
w=B.c([],x.R)
for(v=J.a_(f);v.k();)w.push(v.gu().aS())
d.vt=w
return p}u=d.lP
if(u.length===0)return p
d.lP=C.n
t=$.dIh().q(g)
s=B.b("^\\W*([a-z]+) (?:and |to )?([a-z]+)\\W*$",!1,!1).q(g)
w=t==null
v=!1
if(w)if(s!=null)if(u[0].length!==0){v=s.b
v=e.qR("move 1 to "+B.e(v[1]))!=null&&e.qR("move 1 to "+B.e(v[2]))!=null}if(v){w=u[0]
v=s.b
r=v[1]
r.toString
v=v[2]
v.toString
d.lP=B.c([w,r,v,"fixed"],x.s)
return A.cYm(d,e,f,h)}v=!1
if(w)if(u[2].length===0){v=$.a2I()
v=!v.b.test(g)&&e.qR("move 1 to "+g)!=null}if(v){q=u[1].length===0?1:2
w=B.x(u,x.N)
w[q]=C.c.U(g)
w[3]="fixed"
d.lP=w
if(q===1||u[0].length===0)return new B.I(f,C.j,B.H(x.a))
return A.cYm(d,e,f,h)}if(!w){w=t.b
v=w[3]
w=v!=null&&e.qR("move 1 "+B.e(w[2])+" "+B.e(v))==null}else w=!0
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
d.lP=v
if(v[3].length===0||v[0].length===0)return p
if(v[1].length===0&&v[2].length===0)return p
return A.cYm(d,e,f,h)},
cYm(d,e,f,g){var w,v,u,t=d.lP,s=B.c([],x.R)
for(w=d.vt,v=w.length,u=0;u<w.length;w.length===v||(0,B.o)(w),++u)s.push(w[u].aS())
w=B.c(["transfer "+t[0]],x.s)
v=t[1]
if(v.length!==0)w.push("from "+v)
v=t[2]
if(v.length!==0)w.push("to "+v)
s=e.aU(s,C.b.a9(w," "),g).b
if(J.dp(s))return null
d.bL=d.aT=d.by=""
w=x.a
v=B.x(J.F4(f,d.vt.length),w)
C.b.C(v,s)
return new B.I(v,s,B.H(w))},
e8g(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k=d.oo
d.oo=null
w=Date.now()
w=new A.bZY(new B.Y(w,0,!1))
if(k!=null&&k.a<J.aD(f)){v=J.co(f,k.a)
u=$.d0t().q(C.c.F(g,B.b(" (?:installments?|instalments?|payments)\\W*$",!1,!1),""))
if(u==null)t=0
else{s=u.b[1]
s.toString
t=A.iG(s)}if(t>1&&t<=60){w.$3(v,k.b,t)
d.oo=k
d.bL=d.aT=d.by=""
return new B.I(f,C.j,B.aG([v],x.a))}s=$.cSY()
if(s.b.test(g)){v.bq(k.b)
v.z=null
d.bL=d.aT=d.by=""
return new B.I(f,C.j,B.aG([v],x.a))}}r=$.dIa().q(g)
if(r==null)t=0
else{s=r.b
q=s[1]
if(q==null){s=s[2]
s.toString}else s=q
t=A.iG(s)}if(t<2||t>60)return null
p=C.c.U(C.c.dd(g,r.b.index,r.gbj(),""))
s=B.b("[a-z0-9]",!1,!1)
o=s.b.test(p)?d.Mr(e,f,p,h):new B.I(f,C.j,B.H(x.a))
s=o.b
q=J.am(s)
n=o.a
m=q.gaD(s)?J.a2T(n,q.gG(s)):J.dXW(n,new A.bZX())
if(m<0)return null
v=J.co(n,m)
l=Math.abs(v.a)
if(v.z!=null)w.$3(v,l*t,t)
else{w.$3(v,l,t)
d.oo=new B.d(m,l)}d.bL=d.aT=d.by=""
w=B.bx(o.c,x.a)
if(!q.j(s,v))w.D(0,v)
return new B.I(n,s,w)},
e8h(a4,a5,a6,a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=new A.c_0(a7,a4,a6),a3=a4.lQ
a4.lQ=!1
if(a3){w=$.dHA().q(a8)
w=w==null?a1:w.b[1]
v=A.iG(w==null?"":w)
if(v>1&&v<30)return a2.$1(v)}if(a4.by.length===0&&a7.c.length!==0){w=$.dHL().q(a8)
w=w==null?a1:w.b[1]
u=A.iG(w==null?"":w)
if(u>1&&a7===J.hO(a6))return a2.$1(u)
a2=$.dI5()
if(a2.b.test(a8)){a4.lQ=!0
return new B.I(a6,C.j,B.H(x.a))}if(a4.lR===0){a2=$.dHm()
a2=a2.b.test(a8)}else a2=!1
if(a2)return new B.I(a6,C.j,B.H(x.a))}t=$.dIo().q(a8)
if(t!=null){a4.bR=B.e(t.b[1])+" percent off"
return a1}s=$.dIp().q(a8)
a2=!1
if((s==null?a1:s.b[3])!=null){w=B.b("['\u2019]",!1,!1)
r=s.b
q=r[3]
q.toString
if(!w.b.test(q)){a2=r[3]
a2.toString
a2=a5.eS(a2)}}if(a2)s=a1
p=a4.lR
a4.lR=0
a2=$.d31().q(a8)
if(a2==null)o=a1
else{a2=a2.b[1]
o=a2==null?a1:a2.toLowerCase()}if(o!=null&&J.df(a6,new A.bZZ(o))){a4.bR="delete "+o
return a1}n=$.dHF().q(a8)
if(n==null)n=s
m=$.dI6().q(a8)
a2=n==null
if((a2?a1:n.b[1])!=null)l=n
else if((m==null?a1:m.b[1])!=null)l=m
else{w=p!==0?$.cTL().q(a8):a1
l=w}if(a7.a<0)w=l!=null||!a2||m!=null
else w=!1
if(w){if(l==null){a4.lR=!a2?-1:1
a4.bL=a4.aT=a4.by=""
return new B.I(a6,C.j,B.H(x.a))}if(a2)k=m!=null||p>0
else k=!1
a2=l.b
w=a2[1]
w.toString
w=A.cX(w).a
j=B.a3(new B.n(w,new A.c__(),B.A(w).i("n<1>")))
i=Math.abs(a7.a)
if(j==null)h=0
else if(a2[2]!=null){w=j.e
w=C.h.a4(i*(w==null?0:w)/100)
h=w}else{if(j.f)w=j.d
else{w=j.e
w=(w==null?0:w)*100}h=w}if(h>0)w=k||h<i
else w=!1
if(w){a7.db=null
a7.db=a7.aS()
a7.bq(k?i+h:i-h)
w=a4.bL=a4.aT=a4.by=""
r=J.a2T(a6,a7)
q=k?"plus":"minus"
g=a2[1]
a2=a2[2]
if(a2==null)a2=w
a4.mB=new B.aO(r,i,q+" "+B.e(g)+a2)
return new B.I(a6,C.j,B.aG([a7],x.a))}}u=a7.z
if(u==null)return a1
f=$.dHE().q(a8)
if(f!=null){a2=f.b
w=a2[1]
w.toString
w=A.iG(w)
a2=a2[2]
a2.toString
a2=C.c.aa(a2,"y")?12:1
e=u.c
a7.z=new B.f5(u.a,u.b,e,B.ah(B.K(e),B.U(e)+w*a2,B.aa(e)-1,0,0,0,0),u.e)
a4.bL=a4.aT=a4.by=""
return new B.I(a6,C.j,B.aG([a7],x.a))}a2=$.dHU().q(a8)
a2=a2==null?a1:a2.b[1]
d=B.aY(a2==null?"":a2,a1)
if(d==null)d=0
a2=u.d
if(a2!=null&&!u.e&&u.a===C.ay&&d>0&&d<32){w=Date.now()
e=A.d_4(new B.Y(w,0,!1),d)
a7.z=new B.f5(u.a,u.b,e,a2,!0)
a4.bL=a4.aT=a4.by=""
return new B.I(a6,C.j,B.aG([a7],x.a))}a0=$.dI9().q(a8)
if(a0!=null)a4.bR="until "+B.e(a0.b[1])
return a1},
Em(d){var w,v,u,t,s,r,q,p,o,n=null,m=y.c,l={},k=!0
if(!$.cYy){w=$.dJ8()
if(!w.b.test(d)){w=$.axt()
if(!(!w.b.test(d)&&B.b(m,!1,!1).b9(0,d).gt(0)<2)){k=$.d3m()
k=k.b.test(d)||d.length>140}}}if(k)return n
k=$.dJ9().q(d)
v=k==null?n:k.b[0]
if(v!=null&&v.length<d.length){u=A.Em(C.c.a7(d,v.length))
return u==null?n:v+u}k=B.b("\\b(?:black friday|cyber monday)\\b",!1,!1)
k=B.B(d.toLowerCase(),k,"")
w=B.b("\\ba tenner\\b",!1,!1)
k=B.B(k,w,"10")
w=B.b("\\ba fiver\\b",!1,!1)
t=B.B(k,w,"5")
s=$.dJd().q(t)
r=$.dJc().q(t)
k=!1
if(s!=null){w=s.b
q=w[2]
q.toString
if(A.dcJ(q)){k=$.axt()
w=w[1]
w.toString
k=k.b.test(w)}}if(k){k=s.b
w=k[1]
w.toString
u=A.Em(w)
if(u!=null)return u+", "+B.e(k[2])}k=!1
if(r!=null){w=r.b
q=w[1]
q.toString
if(A.dcJ(q)){k=$.axt()
w=w[2]
w.toString
k=k.b.test(w)}}if(k){k=r.b
w=k[2]
w.toString
u=A.Em(w)
if(u!=null)return B.e(k[1])+", "+u}k=$.dJa()
t=C.c.v(t,k,new A.c8x())
p=$.dJ6().q(t)
if(p!=null){l=p.b
return B.e(l[2])+" "+B.e(l[1])}o=k.q(d)
if(o!=null&&B.b(m,!1,!1).b9(0,d).gt(0)===1){l=o.b
return C.c.dd(d,l.index,o.gbj(),B.e(l[2])+" "+B.e(l[3]))}l.a=""
k=" "+B.ao(t,$.dJf(),new A.c8y(l),n)+" "
u=new A.c7y(k,k).aIE()
return u==null?n:u+l.a},
e8R(d,e){var w,v=$.d3m()
if(!v.b.test(e)){v=B.b("\\d",!1,!1)
v=!v.b.test(d)||A.Em(d+" "+e)==null}else v=!0
if(v)return!1
v=$.dJ3()
if(v.b.test(e)){v=$.dJe()
return v.b.test(d)}v=$.dJ7()
w=!1
if(v.b.test(d))if(A.Em(d)==null)if(A.Em(e)==null){v=$.dJ5()
v=!v.b.test(e)&&A.dd(A.cX(e).a).length===0}else v=w
else v=w
else v=w
return v},
dcJ(d){var w=$.axt()
if(!w.b.test(d)){w=B.b("^(?:i|my|we|he|she|they|it|that)\\b",!1,!1)
w=!w.b.test(d)&&A.dd(A.cX(d).a).length!==0}else w=!1
return w},
a7l(){var w=x.s,v=x.R
return new A.OC(B.c([],w),B.c([],v),B.c([],v),B.c([],v),B.c([],v),B.c([],v),B.c([],x.t),C.n,B.c([],v),B.c([],v),C.pv,B.c([],w),B.c([],v),B.c([],v),C.j,F.pz,C.j,C.n,C.n)},
e0a(d){return C.b.aJ(d,new A.aHY())},
cVm(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=$.l7()
if(h.b.test(e))return C.n
w=A.cX(e).a
v=A.dd(w)
h=v.length
if(h<2||h>5)return C.n
for(u=0,t=0;t<v.length;v.length===h||(0,B.o)(v),++t){s=v[t]
for(r=s.a,q=C.b.b_(w,u,r),p=q.length,o=0;o<q.length;q.length===p||(0,B.o)(q),++o){n=q[o]
if(n.a!==D.bW){m=B.b("^(?:and|then|um|uh|er|&)$",!0,!1)
m=!m.b.test(n.c)}else m=!1
if(m)return C.n}u=r+s.b}if(u<w.length)return C.n
h=B.c([],x.s)
for(r=v.length,t=0;t<v.length;v.length===r||(0,B.o)(v),++t){s=v[t]
q=s.a
q=C.b.b_(w,q,q+s.b)
h.push(new B.ar(q,new A.aI8(),B.A(q).i("ar<1,i>")).a9(0," "))}r=B.H(x.T)
for(q=B.bi(h,0,x.N),p=J.a_(q.a),q=q.b,m=new B.bO(p,q);m.k();){l=m.c
l=l>=0?new B.d(q+l,p.gu()):B.a4(B.aW())
k=d.cX(l.b)
r.D(0,k==null?B.a3(v[l.a].e.a):k)}j=new B.n(v,new A.aI9(),B.A(v).i("n<1>")).gt(0)
i=w.length>C.b.cc(v,0,new A.aIa(),x.H)
if(r.a>1)r=j!==1||v.length>2||i
else r=!1
return r||j>1?h:C.n},
d6Y(d){var w=A.cX(d).a,v=A.Gg(A.dd(w),w)
return $.e0b.j(0,v==null?null:B.a3(v.e.a))},
e0c(d,e,f){var w,v,u,t=null,s=$.djM().q(e)
if(s!=null){w=s.b[3]
w.toString
w=!d.eS(w)}else w=!0
if(w)return t
w=s.b
v=w[3]
v.toString
if(d.qR(v)!=null)return t
w=w[1]
w.toString
u=B.aB(d.aU(C.j,w,f).b)
if(u!=null)w=u.x!=null&&u.w!=null||u.c.length===0
else w=!0
if(w)return t
if(u.c.toLowerCase()===v.toLowerCase())w=t
else w=v
return w},
OD(d,e){var w=d.c
return w.length>1&&C.c.j(e.toLowerCase(),w.toLowerCase())},
B3(d,e){var w,v,u=null,t=!1
if(d.a===e.a)if(d.c===e.c)if(d.e===e.e)if(d.w==e.w)if(d.x==e.x)if(d.ax==e.ax)if(d.y==e.y){w=d.z
w=w==null?u:w.gc_()
v=e.z
if(w==(v==null?u:v.gc_())){w=d.z
w=w==null?u:w.d
v=e.z
if(J.q(w,v==null?u:v.d)){w=d.d
v=e.d
if(B.K(w)===B.K(v))if(B.U(w)===B.U(v))if(B.aa(w)===B.aa(v)){t=d.b
w=e.b
if(t!=w)if(!(d.f&&w==null))t=e.f&&t==null
else t=!0
else t=!0}}}}return t},
e0d(d,e){var w,v=B.aB(e)
if(v==null||A.cAI(d))return!0
if(v.x!=null&&v.w!=null||v.at||v.y!=null)return!1
if(v.c.length===0)w=v.b==null||v.f
else w=!1
return w},
d6X(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
for(w=e.a,v=J.aX(w),u=v.gI(w),t=0,s=0;u.k();){r=u.gu()
if(r.e)q=r.x!=null&&r.w!=null||r.y!=null
else q=!0
if(q)continue
if(r.at||r.as!=null)continue
q=!1
if(r.b==null){p=r.c
if(p.length!==0){q=$.d0u()
q=!q.b.test(p)&&A.dd(A.cX(r.c).a).length!==0}}if(q){s=0.25
continue}if(r.b==null||r.f)t+=r.c.length===0?3:1}t+=s
if(g.length===0)return t
u=$.dja().q(g)
u=u==null?null:u.b[1]
o=B.aY(u==null?"":u,null)
n=(g+" "+f).toLowerCase()
for(u=B.bi(w,0,x.a),r=J.a_(u.a),u=u.b,q=new B.bO(r,u),p=o!=null;q.k();){m=q.c
m=m>=0?new B.d(u+m,r.gu()):B.a4(B.aW())
l=m.a
k=m.b
if(!k.e)continue
if(p){m=$.l7()
m=m.b.test(f)&&Math.abs(k.a)===o*100}else m=!1
if(m)t+=1.5
j=k.c.toLowerCase()
m=!1
if(l>0)if(j.length>1){m=l-1
m=v.h(w,m).e&&v.h(w,m).c.toLowerCase()===j&&v.h(w,m).a!==k.a&&C.c.b9(j,n).gt(0)===1}if(m)t+=3}if(J.dp(e.b)){w=e.c
w=w.ga2(w)&&C.b.A(A.cX(f).a,new A.aHX())}else w=!1
if(w)++t
return A.cAI(g)?t+1:t},
ehk(d){var w=A.cX(d)
A.a1Y(w,new B.Y(Date.now(),0,!1),!1)
if(!C.b.A(w.a,new A.cAS()))return!0
return A.cAI(d)},
cAI(d){var w=B.b("[\\s.,!?]+$",!0,!1),v=C.c.U(B.B(d.toLowerCase(),w,""))
w=B.b("(?<![a-z'])(?:forget|delete|remove|cancel|scratch|of that|both|minus|less|about|around|new|and|um|uh|er|erm|hmm|then|plus|with|from|of|for|at|on|in|to|into|by|also|no|nope|wait|sorry|actually|every|each|until|till|the|a|an|my|some|called|named|i mean|it was|that was|they were|hang on|hold on|oh|or|but|i|was|new category)$",!0,!1)
return w.b.test(v)},
ehf(d){var w=B.b("\\bon (?:the )?\\d{1,2}(?:st|nd|rd|th)\\W*$",!1,!1)
return w.b.test(d)},
ehj(d){var w=B.b("\\b(?:from|with|by|via|on|using|out of)\\s+(?:the\\s+|my\\s+|our\\s+)?(paypal|venmo|cash app|zelle|revolut|klarna|monzo|starling|chase|amex|wise|n26|apple cash|piggy bank|wallet|purse|[a-z]{3,} (?:account|card))\\b",!1,!1).q(d)
return w==null?null:w.b[1]},
ehg(d){var w=$.d0o()
return w.b.test(d)},
ehi(d){var w=$.pU(),v=!0
if(!w.b.test(d)){w=$.d0v().b
if(!w.test(d))w=w.test("for "+d)
else w=v}else w=v
return w},
ehh(d){var w=$.d0l()
if(!w.b.test(d)){w=$.d0m()
w=w.b.test(d)}else w=!0
if(!w){w=B.b("\\b(?:spent|paid|lent|loaned|borrowed|donated|won)\\b.*\\d|\\b(?:the (?:second|other|third|next|first|last) (?:time|one|night|day|round)|twice|again(?: later)?|for me|mine)[\\s,]+(?:it )?(?:was |were )?\\d|[$\xa3\u20ac]\\s*\\d|\\b(?:bucks|quid|fiver|tenner|pounds?|dollars?|euros?)\\b",!1,!1)
w=w.b.test(d)}else w=!0
return w},
bTp:function bTp(){},
bTq:function bTq(){},
bTr:function bTr(){},
bTC:function bTC(){},
bTN:function bTN(){},
bTY:function bTY(){},
bU8:function bU8(){},
bU9:function bU9(){},
bUa:function bUa(){},
bUb:function bUb(){},
bUc:function bUc(){},
bTs:function bTs(){},
bTt:function bTt(){},
bTu:function bTu(){},
bTv:function bTv(){},
bTw:function bTw(){},
bTx:function bTx(){},
bTy:function bTy(){},
bTz:function bTz(){},
bTA:function bTA(){},
bTB:function bTB(){},
bTD:function bTD(){},
bTE:function bTE(){},
bTF:function bTF(){},
bTG:function bTG(){},
bTH:function bTH(){},
bTI:function bTI(){},
bTJ:function bTJ(){},
bTK:function bTK(){},
bTL:function bTL(){},
bTM:function bTM(){},
bTO:function bTO(){},
bTP:function bTP(){},
bTQ:function bTQ(){},
bTR:function bTR(){},
bTS:function bTS(){},
bTT:function bTT(){},
bTU:function bTU(){},
bTV:function bTV(){},
bTW:function bTW(){},
bTX:function bTX(){},
bTZ:function bTZ(){},
bU_:function bU_(){},
bU0:function bU0(){},
bU1:function bU1(){},
bU2:function bU2(){},
bU3:function bU3(){},
bU4:function bU4(){},
bU5:function bU5(){},
bU6:function bU6(){},
bU7:function bU7(){},
bTn:function bTn(d){this.a=d},
bTo:function bTo(){},
bTj:function bTj(){},
bUd:function bUd(d){this.a=d},
bUe:function bUe(){},
bTk:function bTk(){},
bTl:function bTl(){},
bVw:function bVw(){},
bYv:function bYv(d){this.a=d},
bYd:function bYd(d){this.a=d},
bZq:function bZq(){},
bZp:function bZp(d){this.a=d},
bZo:function bZo(){},
bYw:function bYw(){},
bYx:function bYx(){},
bYy:function bYy(){},
bYz:function bYz(){},
bYA:function bYA(){},
bYB:function bYB(){},
bYC:function bYC(){},
bYN:function bYN(){},
bYY:function bYY(){},
bZ8:function bZ8(){},
bZj:function bZj(){},
bZk:function bZk(){},
bZl:function bZl(){},
bZm:function bZm(){},
bZn:function bZn(){},
bYD:function bYD(){},
bYE:function bYE(){},
bYF:function bYF(){},
bYG:function bYG(){},
bYH:function bYH(){},
bYI:function bYI(){},
bYJ:function bYJ(){},
bYK:function bYK(){},
bYL:function bYL(){},
bYM:function bYM(){},
bYO:function bYO(){},
bYP:function bYP(){},
bYQ:function bYQ(){},
bYR:function bYR(){},
bYS:function bYS(){},
bYT:function bYT(){},
bYU:function bYU(){},
bYV:function bYV(){},
bYW:function bYW(){},
bYX:function bYX(){},
bYZ:function bYZ(){},
bZ_:function bZ_(){},
bZ0:function bZ0(){},
bZ1:function bZ1(){},
bZ2:function bZ2(){},
bZ3:function bZ3(){},
bZ4:function bZ4(){},
bZ5:function bZ5(){},
bZ6:function bZ6(){},
bZ7:function bZ7(){},
bZ9:function bZ9(){},
bZa:function bZa(){},
bZb:function bZb(){},
bZc:function bZc(){},
bZd:function bZd(){},
bZe:function bZe(){},
bZf:function bZf(){},
bZg:function bZg(){},
bZh:function bZh(){},
bZi:function bZi(){},
bYu:function bYu(){},
bYt:function bYt(d){this.a=d},
bYe:function bYe(){},
bYs:function bYs(d,e){this.a=d
this.b=e},
bYf:function bYf(){},
bYg:function bYg(d){this.a=d},
bYi:function bYi(){},
bYj:function bYj(d){this.a=d},
bYk:function bYk(d){this.a=d},
bYl:function bYl(d){this.a=d},
bYq:function bYq(d){this.a=d},
bYr:function bYr(d){this.a=d},
bYm:function bYm(d){this.a=d},
bYn:function bYn(){},
bYo:function bYo(){},
bYp:function bYp(d){this.a=d},
bYh:function bYh(){},
c_5:function c_5(d){this.a=d},
c_e:function c_e(d){this.a=d},
c_f:function c_f(){},
c_g:function c_g(){},
bZv:function bZv(){},
bZR:function bZR(){},
bZy:function bZy(){},
bZz:function bZz(d){this.a=d},
bZA:function bZA(){},
bZJ:function bZJ(d){this.a=d},
bZw:function bZw(d){this.a=d},
bZx:function bZx(d,e){this.a=d
this.b=e},
bZK:function bZK(d){this.a=d},
bZL:function bZL(){},
bZM:function bZM(d){this.a=d},
bZN:function bZN(){},
bZO:function bZO(){},
bZP:function bZP(d){this.a=d},
bZS:function bZS(){},
bZQ:function bZQ(d,e){this.a=d
this.b=e},
bZB:function bZB(){},
bZC:function bZC(d){this.a=d},
bZD:function bZD(d){this.a=d},
bZE:function bZE(){},
bZF:function bZF(){},
bZG:function bZG(d){this.a=d},
bZH:function bZH(d){this.a=d},
bZI:function bZI(d){this.a=d},
c_j:function c_j(d){this.a=d},
c_k:function c_k(d){this.a=d},
c_h:function c_h(d){this.a=d},
c_i:function c_i(){},
c_a:function c_a(){},
c_b:function c_b(){},
c_c:function c_c(){},
c_d:function c_d(){},
bZT:function bZT(d,e){this.a=d
this.b=e},
bZU:function bZU(d){this.a=d},
bZV:function bZV(){},
bZW:function bZW(d){this.a=d},
c_6:function c_6(){},
c_7:function c_7(d){this.a=d},
c_8:function c_8(){},
c_9:function c_9(){},
c_3:function c_3(){},
c_4:function c_4(){},
c_2:function c_2(d){this.a=d},
c_1:function c_1(d){this.a=d},
bZY:function bZY(d){this.a=d},
bZX:function bZX(){},
c_0:function c_0(d,e,f){this.a=d
this.b=e
this.c=f},
bZZ:function bZZ(d){this.a=d},
c__:function c__(){},
c7y:function c7y(d,e){var _=this
_.a=d
_.b=e
_.f=_.e=_.d=_.c=null
_.x=_.w=_.r=0
_.y=1
_.z=0
_.ay=_.ax=_.at=_.as=_.Q=!1
_.ch=0
_.cx=_.CW=null},
c8x:function c8x(){},
c8y:function c8y(d){this.a=d},
c7A:function c7A(d){this.a=d},
c7B:function c7B(d){this.a=d},
c7C:function c7C(d){this.a=d},
c7N:function c7N(d){this.a=d},
c7Y:function c7Y(d){this.a=d},
c88:function c88(d){this.a=d},
c8j:function c8j(d){this.a=d},
c8s:function c8s(d){this.a=d},
c8t:function c8t(d){this.a=d},
c8u:function c8u(d){this.a=d},
c8v:function c8v(d){this.a=d},
c7D:function c7D(){},
c7E:function c7E(d){this.a=d},
c7F:function c7F(d){this.a=d},
c7G:function c7G(d){this.a=d},
c7H:function c7H(d){this.a=d},
c7I:function c7I(d){this.a=d},
c7J:function c7J(d){this.a=d},
c7K:function c7K(d){this.a=d},
c7L:function c7L(d){this.a=d},
c7M:function c7M(d){this.a=d},
c7O:function c7O(d){this.a=d},
c7P:function c7P(d){this.a=d},
c7Q:function c7Q(d){this.a=d},
c7R:function c7R(d){this.a=d},
c7S:function c7S(d){this.a=d},
c7T:function c7T(d,e){this.a=d
this.b=e},
c7U:function c7U(){},
c7V:function c7V(d){this.a=d},
c7W:function c7W(d){this.a=d},
c7X:function c7X(d){this.a=d},
c7Z:function c7Z(d){this.a=d},
c8_:function c8_(){},
c80:function c80(){},
c81:function c81(){},
c82:function c82(d){this.a=d},
c83:function c83(){},
c84:function c84(d){this.a=d},
c85:function c85(d){this.a=d},
c86:function c86(d){this.a=d},
c87:function c87(d){this.a=d},
c89:function c89(d){this.a=d},
c8a:function c8a(d){this.a=d},
c8b:function c8b(d){this.a=d},
c8c:function c8c(d){this.a=d},
c8d:function c8d(d){this.a=d},
c8e:function c8e(d){this.a=d},
c7z:function c7z(){},
c8f:function c8f(d){this.a=d},
c8g:function c8g(d){this.a=d},
c8h:function c8h(d){this.a=d},
c8i:function c8i(d){this.a=d},
c8k:function c8k(d){this.a=d},
c8l:function c8l(d){this.a=d},
c8m:function c8m(d){this.a=d},
c8n:function c8n(d){this.a=d},
c8o:function c8o(d){this.a=d},
c8p:function c8p(d){this.a=d},
c8q:function c8q(){},
c8r:function c8r(){},
c8w:function c8w(d){this.a=d},
OC:function OC(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){var _=this
_.e7=_.by=""
_.hy=null
_.fn=!1
_.dG=d
_.fB=""
_.em=!1
_.i7=null
_.d7=0
_.d1=_.ei=!1
_.aT=""
_.d5=e
_.en=f
_.bL=""
_.fC=g
_.i9=_.i8=_.eo=""
_.jP=h
_.hi=null
_.jQ=""
_.nh=i
_.kM=_.mB=_.th=null
_.ia=j
_.kN=!1
_.j1=null
_.lq=""
_.lP=k
_.vt=l
_.oo=null
_.lQ=!1
_.ni=""
_.j2=m
_.nj=!1
_.e5=""
_.op=!1
_.lR=0
_.lS=!1
_.nk=""
_.mC=-1
_.oq=n
_.nl=""
_.jR=-1
_.nm=null
_.nn=!1
_.jC=0
_.iR=""
_.e6=-1
_.bz=!1
_.no=_.hY=_.dI=""
_.ib=!1
_.OZ=_.bR=""
_.Bx=!1
_.By=null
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
_.bb=!1
_.ad=_.H=""
_.af=0
_.aj=""
_.a8=!1
_.au=0
_.aV=_.aA=_.ar=null
_.ba=!1
_.aO=null
_.cQ=_.cP=_.b0=""
_.cG=!1
_.cJ=_.b1=_.b5=_.cM=""
_.dr=!1
_.ej=_.dO=_.ed=_.ds=_.aP=_.d8=""
_.R=!1
_.N=_.fp=""
_.bf=_.X=_.ac=!1
_.cE=_.cu=_.br=""
_.fU=null
_.eu=""
_.f4=!1
_.ee=_.f_=""
_.di=null
_.hz=""
_.iD=!1
_.fV=""
_.ev=null
_.kO=""
_.ep=u
_.h5=v
_.jS=""},
aHY:function aHY(){},
aI8:function aI8(){},
aI9:function aI9(){},
aIa:function aIa(){},
aIV:function aIV(){},
aIW:function aIW(){},
aIX:function aIX(d){this.a=d},
aIx:function aIx(){},
aIy:function aIy(d){this.a=d},
aIA:function aIA(d){this.a=d},
aIB:function aIB(d){this.a=d},
aIz:function aIz(d){this.a=d},
aIC:function aIC(d){this.a=d},
aIb:function aIb(d){this.a=d},
aIc:function aIc(d){this.a=d},
aId:function aId(){},
aIe:function aIe(){},
aIf:function aIf(){},
aIE:function aIE(d,e){this.a=d
this.b=e},
aIR:function aIR(d,e){this.a=d
this.b=e},
aIF:function aIF(){},
aIG:function aIG(){},
aIS:function aIS(){},
aIT:function aIT(){},
aIU:function aIU(){},
aIJ:function aIJ(d){this.a=d},
aIK:function aIK(d){this.a=d},
aIL:function aIL(){},
aIM:function aIM(d){this.a=d},
aIN:function aIN(){},
aID:function aID(d){this.a=d},
aIO:function aIO(){},
aIP:function aIP(){},
aIQ:function aIQ(d){this.a=d},
aIH:function aIH(d){this.a=d},
aII:function aII(d){this.a=d},
aHZ:function aHZ(d){this.a=d},
aI_:function aI_(d){this.a=d},
aI0:function aI0(d){this.a=d},
aI1:function aI1(){},
aI2:function aI2(){},
aI3:function aI3(){},
aI4:function aI4(){},
aI5:function aI5(){},
aI6:function aI6(d){this.a=d},
aI7:function aI7(d){this.a=d},
aHX:function aHX(){},
aIh:function aIh(){},
aIi:function aIi(){},
aIj:function aIj(){},
aIp:function aIp(){},
aIq:function aIq(){},
aIr:function aIr(){},
aIs:function aIs(){},
aIt:function aIt(){},
aIg:function aIg(d){this.a=d},
aIu:function aIu(){},
aIv:function aIv(){},
aIw:function aIw(d){this.a=d},
aIk:function aIk(){},
aIl:function aIl(){},
aIm:function aIm(){},
aIn:function aIn(){},
aIo:function aIo(){},
cAS:function cAS(){},
oQ(d,e){return new A.bz(D.ak,d,e,0,null,!1,!1,0,null,!1,null,!1)},
eeN(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j={}
j.a=e
w=new A.cxg(j,d)
j.b=!1
v=new A.cxf(j,d,w).$0()
if(v==null)return null
u=j.a
t=u+2
s=d.length
if(t<s&&d[u]==="and"&&d[u+1]==="a"&&d[t]==="half")return new B.ay([u+3-e,v*100+50,null,!0])
t=u+1
r=!1
if(t<s)if(d[u]==="point"){u=d[t]
u=D.fp.ab(u)||D.z8.ab(u)}else u=r
else u=r
if(u){++j.a
u=w.$0()
u.toString
if(u>=10)return new B.ay([j.a-e,v*100+u,null,!0])
t=j.a
if(t<d.length){t=D.fp.h(0,d[t])
t=(t==null?10:t)<10}else t=!1
if(t){t=D.fp.h(0,d[j.a++])
t.toString
q=t}else q=0
return new B.ay([j.a-e,v*100+u*10+q,null,!0])}u=!1
if(j.a+1<d.length){t=B.b("^(?:oh|o|zero)$",!0,!1)
s=d[j.a]
if(t.b.test(s)){u=D.fp.h(0,d[j.a+1])
u=(u==null?10:u)<10}}if(u){u=D.fp.h(0,d[j.a+1])
u.toString
return new B.ay([j.a+2-e,v*100+u,null,!0])}if(v<10&&!j.b){p=e
o=""
for(;;){if(p<d.length){u=D.fp.h(0,d[p])
u=(u==null?10:u)<10}else u=!1
if(!u)break
n=p+1
o+=B.e(D.fp.h(0,d[p]))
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
a2=A.dgg(B.B(a3,a2,"'"))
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
$.dWT().aK(0,new A.cAW(a1))
t=B.c([],x.U)
for(a2=$.dRZ().b9(0,a1.a),a2=new B.dL(a2.a,a2.b,a2.c),w=x.s,s=x.d;a2.k();){r=a2.d
q=(r==null?s.a(r):r).b
p=q[0]
p.toString
o=C.c.U(p)
p=q[2]
if(p!=null){p=p
p.toString
n=q[4]
m=n==null?a0:n.toLowerCase()
if(m==="%"){t.push(A.oQ("%","percent"))
continue}if(m!=null&&m.length===2){t.push(A.oQ(o,o.toLowerCase()))
continue}l=q[1]!=null||q[3]!=null
q=B.b("^\\d{1,3}(?:,\\d{3})+",!0,!1)
k=q.b.test(p)
if(k)j=B.B(p,",","")
else{q=B.b("[,:]",!0,!1)
j=B.B(p,q,".")}i=B.cE(j)
if(m==="k")t.push(new A.bz(D.a_,o,"",C.h.a4(i*1e5),a0,!0,!0,0,a0,!1,a0,!1))
else if(m==="p"||m==="c"||m==="\xa2")t.push(new A.bz(D.a_,o,"",C.h.a4(i),a0,!0,!0,0,a0,!1,a0,!1))
else if(B.eo(j,".",0)||k)t.push(new A.bz(D.a_,o,"",C.h.a4(i*100),a0,!0,!0,0,a0,!1,a0,!1))
else if(j.length>7)t.push(A.oQ(o,"long_number"))
else{h=B.as(j,a0)
t.push(new A.bz(D.a_,o,"",h*100,h,l,!1,0,a0,!1,a0,!1))}continue}q=B.b("^[.,;:!?]$",!0,!1)
if(q.b.test(o)){if(o===":")q=","
else q=o===","?",":"."
t.push(new A.bz(D.bW,o,q,0,a0,!1,!1,0,a0,!1,a0,!1))
continue}g=o.toLowerCase()
f=B.c(g.split("-"),w)
if(f.length>1&&C.b.aJ(f,new A.cAX()))for(q=f.length,e=0;e<f.length;f.length===q||(0,B.o)(f),++e){d=f[e]
t.push(A.oQ(d,d))}else t.push(A.oQ(o,g))}return new A.qc(A.efF(A.efL(t)))},
efL(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=B.c([],x.U)
for(w=x.s,v=0;v<d.length;++v){u=d[v]
if(u.a!==D.ak){e.push(u)
continue}t=u.c
s=t==="fiver"
if(s||t==="tenner"){t=B.aB(e)
if((t==null?f:t.c)==="a")e.pop()
t=s?5:10
e.push(new A.cyt(u).$1(t))
continue}s=B.b("^(?:grand|thousand|hundred|k)$",!0,!1)
if(s.b.test(t)){s=B.aB(e)
s=s==null?f:s.a===D.a_
s=s===!0}else s=!1
if(s){r=e.pop()
t=t==="hundred"?100:1000
e.push(new A.bz(D.a_,r.b+" "+u.b,"",r.d*t,f,!0,!0,0,f,!1,f,!1))
continue}q=B.c([],w)
p=v
for(;;){if(!(p<d.length&&d[p].a===D.ak))break
q.push(d[p].c);++p}o=A.eeN(q,0)
if(o==null){e.push(u)
continue}s=o.a
n=s[0]
m=s[1]
l=s[2]
k=s[3]
s=v+n
j=s<d.length?d[s].c:""
i=!1
if(n===1)if(t==="one"){t=$.a2M()
if(!t.b.test(j)){t=$.cTQ()
t=!t.b.test(j)}else t=i}else t=i
else t=i
if(t){e.push(u)
continue}t=B.c([],w)
for(h=v;h<s;++h)t.push(d[h].b)
g=C.b.a9(t," ")
e.push(l==null?new A.bz(D.a_,g,"",m,f,!0,!0,0,f,!1,f,!1):new A.bz(D.a_,g,"",l*100,l,!1,k,0,f,!1,f,!1))
v+=n-1}return e},
efF(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=B.c([],x.U),a0=new A.cye(a2),a1=new A.cyn(a2)
for(w=B.A(a2),v=w.c,w=w.i("ci<1>"),u=0;u<a2.length;++u){t=a2[u]
s=t.a
r=s===D.ak
q=!1
if(r){p=$.a2M()
o=t.c
if(p.b.test(o)){p=u-1
if(!a1.$1(p))if(!J.q(a0.$1(p),"a")){p=u+1
if(a1.$1(p)){q=a2[p].e
q=(q==null?0:q)>=10&&o==="buck"}}else q=!0}}if(q){s=B.aB(d)
if((s==null?e:s.c)==="a")d.pop()
t=new A.bz(D.a_,t.b,"",100,1,!0,!0,0,e,!1,e,!1)}else{q=!1
if(r)if(t.c==="couple"){r=$.a2M()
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
d.push(new A.bz(D.a_,"couple","",200,2,!0,!0,0,e,!1,e,!1))
continue}else if(s!==D.a_){d.push(t)
continue}else{s=$.a2M()
n=u+1
r=a0.$1(n)
if(s.b.test(r)){s=!1
if(J.cUo(a0.$1(n),"pound"))if(J.q(a0.$1(u+2),"of"))if(!B.eo(t.b,"\xa3",0)){s=u+3
r=new B.ci(a2,s,e,w)
r.e8(a2,s,e,v)
r=r.A(0,new A.cyd())
s=r}if(s){u=n
continue}t=new A.bz(D.a_,t.b,"",t.d,t.e,!0,t.r,0,e,!1,e,!1)
u=n}else{s=$.cTQ()
r=a0.$1(n)
if(s.b.test(r)&&t.e!=null){s=t.e
s.toString
d.push(new A.bz(D.a_,t.b,"",s,e,!0,!0,0,e,!1,e,!1))
u=n
continue}}}}s=t.e
if(s!=null){m=u+1
l=m
for(;;){r=B.b("^(?:and|um|uh|er|erm|like)$",!0,!1)
q=a0.$1(l)
if(!r.b.test(q))break;++l}if(a1.$1(l)&&a2[l].e!=null){r=a2[l].e
r.toString
q=$.cTQ()
n=l+1
p=a0.$1(n)
k=q.b.test(p)
q=B.b("^\\d\\d$",!0,!1)
p=a2[l]
j=q.b.test(p.b)||r>=10
i=A.edk(a2,u)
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
p=p.b.test(o.b)}}if(!p)if(g)if(!a2[l].f){p=$.a2M()
o=a0.$1(n)
if(!p.b.test(o)){p=B.b("^(?:am|pm|more|less|percent|minutes?|hours?|days?|weeks?|miles?|people|years?|months?)$",!0,!1)
o=a0.$1(n)
if(!p.b.test(o))if(s<1000)if(!h||!i||t.f){p=!1
if(i)if(!A.ef0(a2,n))if(n<a2.length){o=a2[n]
if(o.a===D.ak){p=$.j1().j(0,o.c)
p=!p&&!t.f}}p=!p}else p=f
else p=f
else p=f}else p=f}else p=f
else p=f
else p=f}else p=f
f=p}if(k&&q||f){d.push(new A.bz(D.a_,t.b+" "+a2[l].b,"",s*100+r,e,!0,!0,0,e,!1,e,!1))
u=k?n:l
continue}}}d.push(t)}return d},
ef0(d,e){var w=d.length,v=e
for(;;){if(!(v<w&&d[v].a!==D.bW))break
if(d[v].a===D.a_)return!0;++v}return!1},
edk(d,e){var w,v,u
for(w=e-1;w>=0;--w){v=d[w]
u=v.a
if(u===D.a_||u===D.bW)return!1
if(u===D.ak){v=$.j1().j(0,v.c)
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
qc:function qc(d){this.a=d},
aFu:function aFu(){},
aFs:function aFs(d){this.a=d},
aFt:function aFt(){},
cxg:function cxg(d,e){this.a=d
this.b=e},
cxf:function cxf(d,e,f){this.a=d
this.b=e
this.c=f},
cAW:function cAW(d){this.a=d},
cAX:function cAX(){},
cyt:function cyt(d){this.a=d},
cye:function cye(d){this.a=d},
cyn:function cyn(d){this.a=d},
cyd:function cyd(){},
oR:function oR(d,e,f){this.a=d
this.b=e
this.c=f},
cAU:function cAU(){},
cAV:function cAV(d){this.a=d},
cAT:function cAT(d){this.a=d},
cAM:function cAM(){},
ekH(d){return $.dgf=d},
ehl(d){return d instanceof A.OC&&d.by.length!==0}},D,E,F,G,I,H,K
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
A.qe.prototype={}
A.DX.prototype={}
A.aGy.prototype={
gEk(){var w,v,u,t,s,r,q,p=this,o=p.b
if(o===$){w=x.N
w=B.D(w,w)
for(v=p.a,u=v.length,t=0;t<v.length;v.length===u||(0,B.o)(v),++t){s=v[t]
r=s.b
r=B.B(r.toLowerCase(),"&","and")
q=B.b("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1)
r=C.c.bW(C.c.U(B.B(r,q," ")),B.b("\\s+",!0,!1))
w.m(0,s.a,new B.ar(r,A.dgh(),B.A(r).i("ar<1,i>")).a9(0," "))}p.b!==$&&B.aC()
p.b=w
o=w}return o},
guo(){var w=this.a
return new B.n(w,new A.aGz(),B.A(w).i("n<1>"))},
nx(d){var w,v,u,t,s,r,q,p=this,o=A.xw(d),n=o.length
if(n===0)return null
for(w=p.a,v=w.length,u=0;u<w.length;w.length===v||(0,B.o)(w),++u){t=w[u]
if(p.gEk().h(0,t.a)===o)return t}if(n>=4)for(n=p.guo(),w=J.a_(n.a),n=new B.cl(w,n.b),v=x.s;n.k();){s=w.gu()
r=B.c(p.gEk().h(0,s.a).split(" "),v)
if(r.length>1&&C.b.j(r,o)&&!$.j1().j(0,o))return s}for(n=$.Ah(),n=new B.cF(n,B.F(n).i("cF<1,2>")).gI(0);n.k();){q=n.d
if(q.b.b.A(0,new A.aGL(o))){t=p.vL(q.a)
if(t!=null)return t}}return null},
vL(d){var w,v,u,t,s,r=this,q=$.Ah().h(0,d)
q.toString
for(w=r.guo(),v=J.a_(w.a),w=new B.cl(v,w.b),u=q.b;w.k();){t=v.gu()
s=r.gEk().h(0,t.a)
s.toString
if(u.A(0,new A.aGM(s)))return t}for(w=r.guo(),v=J.a_(w.a),w=new B.cl(v,w.b);w.k();){t=v.gu()
if(u.A(0,new A.aGN(" "+B.e(r.gEk().h(0,t.a))+" ")))return t}for(w=r.guo(),v=J.a_(w.a),w=new B.cl(v,w.b),q=q.c;w.k();){u=v.gu()
if(q.j(0,u.c))return u}return null},
H1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=" "+A.cVg(d)+" "
for(w=this.a,v=w.length,u=null,t=0,s=0;s<w.length;w.length===v||(0,B.o)(w),++s){r=w[s]
for(q=r.w,p=q.length,o=0;o<q.length;q.length===p||(0,B.o)(q),++o){n=q[o]
m=n.length
if(m>t){l=B.B(n.toLowerCase(),"&","and")
k=B.b("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1)
l=C.c.U(B.B(l,k," "))
l=B.eo(j," "+l+" ",0)}else l=!1
if(l){t=m
u=r}}}return u},
a0S(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3="[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",a4=a1.guo(),a5=B.a3(new B.n(a4,new A.aGC(a1,a6),a4.$ti.i("n<w.E>")))
if(a5!=null)return new B.d(a5,a2)
for(a4=a6.e.a,w=a4.length,v=a6.c,u=0;t=a4.length,u<t;a4.length===w||(0,B.o)(a4),++u){s=a4[u]
r=a1.vL(s)
t=r!=null
if(t&&s==="pets"){q=$.cTT().h(0,s)
q.toString
p=new A.aGD(a6)
o=new B.n(q,p,B.A(q).i("n<1>"))
for(q=C.b.gI(q),p=new B.cl(q,p);p.k();){n=q.gu()
for(m=a1.guo(),l=J.a_(m.a),m=new B.cl(l,m.b),n=n.b;m.k();){k=l.gu()
j=k.b
j=B.B(j.toLowerCase(),"&","and")
i=B.b(a3,!0,!1)
j=C.c.U(B.B(j,i," "))
if(n.b.test(j))return new B.d(k,a2)}}q=$.cTT().h(0,s)
q.toString
if(C.b.A(q,new A.aGE(r))&&!o.ga2(0)){h=o.gI(0)
if(!h.k())B.a4(B.aW())
return new B.d(r,h.gu().a)}}if(t)return new B.d(r,s==="fuel"&&C.b.gE(a4)!=="fuel"?"Car":a2)
g=$.cTT().h(0,s)
if(g==null)continue
for(t=g.length,f=a2,e=0;e<g.length;g.length===t||(0,B.o)(g),++e){d=g[e]
for(q=a1.guo(),p=J.a_(q.a),q=new B.cl(p,q.b),n=d.c.b,m=d.b;q.k();){l=p.gu()
k=l.b
k=B.B(k.toLowerCase(),"&","and")
j=B.b(a3,!0,!1)
k=C.c.U(B.B(k,j," "))
if(!m.b.test(k))continue
if(n.test(v))return new B.d(l,a2)
if(f==null)f=new B.d(l,d)}}if(f!=null){a0=B.a3(new B.n(g,new A.aGF(a6),B.A(g).i("n<1>")))
a4=f.a
w=a0==null?a2:a0.a
return new B.d(a4,w==null?$.Ah().h(0,s).a:w)}}if(t===0||!F.a1f.j(0,C.b.gE(a4)))for(a4=a1.guo(),w=J.a_(a4.a),a4=new B.cl(w,a4.b);a4.k();){v=w.gu()
t=B.b("^(?:online )?shopping$|^purchases?$|^einkaufen$",!0,!1)
q=v.b
q=B.B(q.toLowerCase(),"&","and")
p=B.b(a3,!0,!1)
q=C.c.U(B.B(q,p," "))
if(t.b.test(q))return new B.d(v,a2)}return F.qG}}
A.aGO.prototype={
Q1(d,e){var w,v,u,t,s,r,q,p,o=B.H(x.N)
for(w=this.b,v=w.length,u=0;u<w.length;w.length===v||(0,B.o)(w),++u)o.D(0,w[u].b)
for(v=J.a_(e),t=B.A(w),s=t.i("n<1>"),t=t.i("ek<1,i>");v.k();){r=v.gu()
if(r.at||r.a===0)continue
if(C.b.A(d,new A.aGT(r)))continue
if(this.aD3(Math.abs(r.a)))continue
q=o.a===1?o.gT(0):B.a3(new B.ek(new B.n(w,new A.aGU(r),s),new A.aGV(),t))
if(q!=null){p=E.wR(q)
r.ch=p.a
if(!p.b)r.f=!0}}},
aD3(d){var w=!1
if(C.e.S(d,100)===0)if(!C.b.A(this.b,new A.aGQ(d))){w=B.b("(?<!\\d)"+C.e.a6(d,100)+"\\.00(?!\\s*(?:dollars|\\d))",!0,!1)
w=w.b.test(this.a)}return w}}
A.aqB.prototype={
gr1(){var w,v,u=this,t=u.e
if(t===$){w=u.d
v=B.ah(B.K(w),B.U(w),B.aa(w),0,0,0,0)
u.e!==$&&B.aC()
u.e=v
t=v}return t},
gjz(){var w=B.x(this.b,x.a)
C.b.C(w,this.f)
return w},
aZl(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=new A.c61(j),h=new A.c6_(j),g=new A.c62(),f=new A.c5V(j,new A.c5W(j)),e=j.c,d=$.dIZ().q(e)
if(d==null)d=$.dIW().q(e)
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
return new B.I(s,e,v.c)}d=$.dIK().q(e)
r=B.aB(J.bJ(j.b,new A.c5T()))
if(d!=null&&r!=null){e=d.b[1]
e.toString
w=j.f
f.$3(r,e,w)
return new B.I(j.gjz(),w,B.H(x.a))}q=new A.c5Y()
d=$.dIS().q(e)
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
return i.$1(C.c.U(o+" "+B.e(w[2])+" "+B.e(w[4])+", "+o+" "+B.e(w[3])+" "+B.e(w[5])))}d=$.dIU().q(e)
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
return i.$1(B.e(w)+" "+B.e(s)+", "+B.e(p)+" "+B.e(g.$1(n-h.$1(e))))}d=$.dIN().q(e)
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
return i.$1(B.e(w)+" "+B.e(g.$1(s-h.$1(p)))+", "+B.e(e[3])+" "+B.e(e[4]))}d=$.dIP().q(e)
if(d!=null){w=d.b
s=w[1]
s.toString
s=h.$1(s)
w=w[3]
w.toString
w=s>h.$1(w)}else w=!1
if(w){e=d.b
v=i.$1(B.e(e[2])+" "+B.e(e[1]))
m=A.zC(j.a,v.a,B.e(e[3])+" "+B.e(e[4]),j.d).iX()
e=B.x(v.b,x.a)
C.b.C(e,m.b)
return new B.I(m.a,e,v.c)}d=$.dIT().q(e)
if(d!=null){e=d.b[3]
e.toString
return i.$1(e)}d=$.dIM().q(e)
if(d!=null){e=d.b[1]
e.toString
v=i.$1(e)
l=j.a.gj5().vL("gifts")
e=v.b
w=J.am(e)
if(w.gt(e)>1&&l!=null)for(e=w.gI(e),w=l.a;e.k();){s=e.gu()
if(!(s.x!=null&&s.w!=null)&&s.y==null){s.b=w
s.y=null
s.f=s.Q=!1
s.as=null}}return v}d=B.b("^(.*\\d.*\\d)[\\s,.]+(?:no|sorry|wait)[\\s,]+(.*\\d.*\\d.*)$",!1,!1).q(e)
if(d!=null){e=new A.c5Z(j)
w=d.b
s=w[1]
s.toString
k=e.$1(s)
s=w[2]
s.toString
m=e.$1(s)
e=J.am(k)
if(e.gt(k)>1&&J.aD(m)>=e.gt(k)&&B.bi(k,0,x.N).aJ(0,new A.c5U(m))){e=w[2]
e.toString
return i.$1(e)}}return null},
b75(){var w,v,u,t,s,r,q,p,o,n=this,m=n.aZl()
if(m!=null)return m
w=n.c
v=$.dIX().q(w)
if(v!=null){w=n.a
u=v.b
t=u[1]
t.toString
s=n.d
r=A.zC(w,n.b,t,s).iX()
q=A.zC(w,r.a,"make it "+B.e(u[2]),s).iX()
s=r.b
u=x.a
w=B.x(s,u)
C.b.C(w,q.b)
u=B.bx(r.c,u)
u.C(0,q.c)
return new B.I(q.a,w,u.dn(J.dY7(s)))}p=$.dIQ().q(w)
if(p==null)return null
w=new A.c6O(n)
u=p.b
t=u[2]
t.toString
t=w.$1(t)
s=u[4]
s.toString
o=t-w.$1(s)
if(o<=0)return null
return A.zC(n.a,n.b,B.e(u[1])+C.h.ao(o/100,2)+", "+B.e(u[3])+" "+B.e(u[4]),n.d).iX()},
b6f(){var w,v,u,t,s=this,r=B.b("\\b(?:of (?:that|which|it)|from that)\\b",!0,!1),q=B.x(s.gjz(),x.a),p=q.length,o=s.c,n=r.b,m=s.f,l=B.A(m).i("n<1>"),k=0
for(;k<q.length;q.length===p||(0,B.o)(q),++k){w=q[k]
v=!0
if(w.e){u=w.db
if(u!=null)if(u.a!==w.a){v=w.dx
if(v==null)v=""
v=!n.test(v)}}if(v)continue
t=B.aB(new B.n(m,new A.c6D(w),l))
if(t==null||t.a!==w.a)continue
if(n.test(o.toLowerCase()))v=m.length<2
else{v=B.b("^\\W*and\\b",!0,!1)
v=!v.b.test(o)}if(v)continue
if(!C.b.W(m,w)){w.e=!1
s.r.D(0,w)}return}},
b6Y(){var w,v,u,t,s,r,q,p,o=this,n=o.c,m=$.dIY().q(n)
if(m==null)return null
w=m.b
v=C.c.P(n,0,w.index)
w=w[1]
w.toString
w=A.cX(w).a
u=B.a3(new B.n(w,new A.c6E(),B.A(w).i("n<1>")))
if(u!=null){n=B.b("\\d.*\\d",!0,!1)
n=!n.b.test(v)}else n=!0
if(n)return null
t=o.fc(u,D.cm)
s=new A.c6I()
n=o.a
w=B.c([],x.R)
for(r=o.b,q=J.a_(r);q.k();)w.push(q.gu().aS())
q=o.d
p=A.zC(n,w,v,q).iX()
w=p.b
if(J.aD(w)>=2)w=!J.q(s.$1(w),t)&&!J.q(s.$1(p.a),t)
else w=!0
if(w)return null
return A.zC(n,r,v,q).iX()},
aPz(){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.c,i=$.dIV().q(j)
if(i==null||!C.c.j(C.c.P(j,0,i.b.index),B.b("[a-zA-Z]",!0,!1)))return null
w=C.c.v(C.c.v(C.c.F(C.c.a7(j,i.gbj()),B.b("^or .*i think(?: it was)? (?=\\S*\\d\\W*$)",!1,!1),"or "),B.b("\\b(them|those|the) two\\b",!1,!1),new A.c4I()),B.b("^both ([a-z ]+?) and (yesterday|today|paypal|cash|card)\\W*$",!1,!1),new A.c4J())
v=B.b("^(?:forget|scratch|delete|cancel) (?:that|it)\\b[\\s,.]*(?=[a-z].*\\d)",!1,!1).q(w)
j=B.c([C.c.P(j,0,i.b.index)],x.s)
u=v==null
if(!u){t=v.b[0]
t.toString
j.push(t)}u=u?null:v.gbj()
j.push(C.c.a7(w,u==null?0:u))
s=k.b
u=x.R
r=B.c([],u)
t=x.a
q=B.H(t)
for(p=j.length,o=k.a,n=k.d,m=0;m<j.length;j.length===p||(0,B.o)(j),++m){l=new A.aqB(o,s,j[m],n,B.c([],u),B.H(t)).iX()
s=l.a
C.b.C(r,l.b)
q.C(0,l.c)}return new B.I(s,r,q.dn(B.ef(r,t)))},
iX(){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.b75(),j=k==null?l.b6Y():k
if(j==null)j=l.aPz()
if(j!=null)return j
k=l.c
w=C.c.F(k,B.b("(?<=\\d.*\\b(?:month|monthly|year|yearly|week|weekly)\\b.*)[\\s,]+(?:and\\s+)?(?:from|starting|as of)\\s+(?:january|february|march|april|may|june|july|august|september|october|november|december)\\s+[$\xa3\u20ac]?(?:3[2-9]|[4-9]\\d|\\d{3}|\\d+[.,]\\d\\d)\\W*$",!1,!1),"")
v=B.b("[\\s,.]*\\b(?:(?:and\\s+)?(?:with|add|make)\\s+(?:a\\s+|the\\s+)?)?(?:note|memo)(?:\\s*:|\\s+(?:that\\s+says|saying|down))?\\s+(?!pad|book)(.+)$",!1,!1).q(w)
if(v!=null)if(!J.df(l.b,new A.c6R())){u=B.b("\\d|\\b(?:note|memo)\\s*:",!0,!1)
u=u.b.test(w)}else u=!0
else u=!1
if(u){u=v.b
t=u[1]
t.toString
t=C.c.U(t)
s=B.b("[.,;!?\\s]+$",!0,!1)
l.w=A.lc(B.B(t,s,""))
w=C.c.P(w,0,u.index)}r=A.cX(C.c.v(C.c.F(B.ao(w,B.b("(\\d (?:in )?(?:cash|paypal)) (?=(?!(?:from|to|into|onto|for|and|at|in|on|out|back|account|payment|then|machine)\\b)[a-z][^\\d,]* [$\xa3\u20ac]?\\d)",!1,!1),new A.c6S(),null),B.b("(?<=\\d[\\s,.]+)(?:fifty[ -]fifty|50[ /-]50)(?=\\s+with\\b|\\W*$)",!1,!1),", split in half"),B.b("^(.*?)\\b(?:every month|monthly)\\b(.*\\d.*?)[\\s,]+on the (\\d{1,2}(?:st|nd|rd|th))\\W*$",!1,!1),new A.c6T()))
if(A.e7t(l,r))return new B.I(l.gjz(),l.f,l.r)
A.e7w(l,r)
l.aRT(r)
if(!l.aDp(r))l.a8n(r.a)
if(l.w!=null){u=l.f
q=B.aB(u)
if(q==null)q=B.aB(J.bJ(l.b,new A.c6U()))
if(q!=null){if(!C.b.j(u,q))l.r.D(0,q)
u=l.w
u.toString
q.c=u}}for(u=l.b,t=J.aX(u),s=t.gI(u),p=l.f,o=l.r;s.k();){n=s.gu()
if(n.e&&n.at&&n.y!=null&&C.b.A(p,new A.c6V(n))){n.e=!1
o.D(0,n)}}for(s=p.length,m=0;n=p.length,m<n;p.length===s||(0,B.o)(p),++m){q=p[m]
q.k1=k
q.Pb()}if(n!==0){l.b6f()
for(k=t.gI(u);k.k();)k.gu().dy=!1}return new B.I(l.gjz(),p,o)},
aDp(d){var w,v,u,t,s,r,q,p,o,n,m=J.bJ(this.b,new A.c3z()),l=B.x(m,m.$ti.i("w.E"))
m=d.a
w=B.A(m).i("n<1>")
v=B.x(new B.n(m,new A.c3A(),w),w.i("w.E"))
m=l.length
w=!0
if(m>=2)if(v.length===m){m=B.b("^(?:!!? )?(?:(?:no|they|they're|are|were|it's) )*(?:both|all)\\b.*(?:\\bwrong\\b|\\bshould\\b|\\bincorrect\\b|\\bnot right\\b|!!)",!0,!1)
w=d.gc_()
m=!m.b.test(w)}else m=w
else m=w
if(m)return!1
for(m=this.r,w=x.U,u=0;u<l.length;++u){t=l[u]
s=t.aS()
s.db=null
t.db=s
s=v[u]
r=B.c([],w)
for(q=t.c.toLowerCase().split(" "),p=q.length,o=0;o<p;++o){n=q[o]
if(n.length!==0)r.push(A.oQ(n,n))}s=Math.abs(this.fc(s,r))
t.a=t.a<0?-s:s
m.D(0,t)}return!0},
aRT(d){var w,v,u,t,s,r,q,p=this
d.bT(B.b("(?<![^ ])(?:(?:in |for |about |after )?\\$?\\d+ (?:minutes?|mins?|hours?|hrs?|miles?|km|kilometers?|kilometres?|kg|kilos?|grams?|g|lbs?|oz|ounces?|gallons?|liters?|litres?|ml|nights?|degrees?|inch(?:es)?|feet|gb|tb|calories|steps|points|stops)(?: of)?)(?![^ ])",!0,!1),new A.c4S())
d.bT(B.b("(?<![^ ])(?:(?:somewhere |something )?between (\\$?\\d+) and (\\$?\\d+)(?:(?: ,)?(?: so| well)? (?:let's say|say|call it|let's go with|put) (\\$?\\d+))?)(?![^ ])",!0,!1),new A.c4T())
d.bT(B.b("(?<![^ ])(?:\\$?\\d+ percent(?: (?:off|discount|tip))?)(?![^ ])",!0,!1),new A.c4U())
d.bT(B.b("(?<![^ ])(?:(?:me and |us |all )?(?:for |of |with )?\\d{1,2} (?:people|persons|adults|friends|guys|of us|of them|co-?workers|colleagues|kids(?= .*\\d)|children(?= .*\\d)))(?![^ ])",!0,!1),new A.c4W(d))
A.a1Y(d,p.d,!1)
for(w=d.a.length-2,v=x.F;w>0;--w){u=d.a
t=!1
if(u[w].x!=null)if(u[w-1].a===D.a_){s=u[w+1]
if(s.a===D.ak){t=$.j1().j(0,s.c)
t=!t}}if(t){t=w+1
s=B.A(u)
r=s.c
s=s.i("ci<1>")
q=new B.ci(u,0,t,s)
q.e8(u,0,t,r)
q=B.x(q,v)
q.push(D.Fl)
s=new B.ci(u,t,null,s)
s.e8(u,t,null,r)
C.b.C(q,s)
d.a=q}}d.bT(B.b("(?<![^ ])(?:in (?:the next )?(?:\\d{1,2}|a|a few) (?:days?|weeks?|months?|years?))(?![^ ])",!0,!1),new A.c4X())
if(A.dd(d.a).length===0)d.bT(B.b("(?<![^ ])(?:(?:at|by|around|until|till) (\\d{1,2})(?=$| [,.]| and| tomorrow| \\^))(?![^ ])",!0,!1),new A.c4Y())
d.bT(B.b("(?<![^ ])(?:(?:line|number|gate|platform|iphone|ipad|ps|playstation|galaxy|pixel|room|route|bus|terminal|flight|episode|season|part|volume|chapter|version|windows|table|highway|interstate|exit|aisle|pump|section|zone|size|level|year|grade|unit|apartment|fifa|formula|bay|kiosk number|register|lane|spot|page|chapter) (\\d{1,4}))(?![^ ])",!0,!1),new A.c4Z(d))
p.aYd(d)
p.aSY(d)
p.a.Ha(d)
p.aTh(d)
p.aJW(d)},
aTh(d){var w,v,u,t=B.H(x.N)
for(w=J.a_(this.b);w.k();){v=w.gu()
if(v.e)t.C(0,A.LC(v))}for(w=A.uS(d.a),v=w.length,u=0;u<w.length;w.length===v||(0,B.o)(w),++u)t.D(0,w[u].c)
d.bT(B.b("(?<![^ ])(?:(?:, )?(?:it was |that was )?(?:not|wasn't) (?:at |the |from |for )*([a-z][^ ]*)(?: (?:,|but|it was|that was))*)(?![^ ])",!0,!1),new A.c5p(this,t,d))},
aYd(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h
d.bT(B.b("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){0,4}?)(?:(?:at|for|,) )?(\\$?\\d+) (?:each|apiece|a piece|a pop|per (?:person|piece|ticket|item|head)|a head))(?![^ ])",!0,!1),new A.c5O(this))
d.bT(B.b("(?<![^ ])(?:(\\$?\\d+) (?:each|apiece)(?: for)?)(?![^ ])",!0,!1),new A.c5P())
d.bT(B.b("(?<![^ ])(?:(\\d{1,2}) x (\\$?\\d+)|(\\d{1,2}) times (\\$?\\d+))(?![^ ])",!0,!1),new A.c5Q(this))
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
continue}p=$.j1().j(0,s)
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
k=C.b.A(C.b.b_(w,r,Math.min(m,u+4)),new A.c5R())||C.b.A(A.dd(C.b.b_(w,r,m)),new A.c5S())
s=B.b("^(?:for|at|were|was|came|cost|to|is|of)$",!0,!1)
p=w[m-1]
j=s.b.test(p.c)
i=!0
if(l!=null)if(l.a===D.ak){s=$.j1()
p=l.c
s=s.j(0,p)
if(s){s=B.b("^(?:for|on|at|and)$",!0,!1)
s=!s.b.test(p)}else s=!1
s=s||p==="and"||p==="at"||p==="on"
i=s}h=A.e8K(w,u)
s=!1
if(k){p=!j
if(!p||i)s=!(h&&p)}if(s)v.D(0,u)}if(v.a===0)return
s=B.c([],x.U)
for(u=0;u<w.length;++u)if(!v.j(0,u))s.push(w[u])
d.a=s},
aSY(d){var w,v,u=B.aB(J.bJ(this.b,new A.c5a()))
if(u!=null&&u.at&&u.y!=null)d.bT(B.b("(?<![^ ])(?:^(?:and |also |then )+(?:a |another |one |another one |maybe )*(?:called |named |for |category (?:called |named )?)?([a-z][^ ]+(?: (?:and |& )?[a-z][^ ]+)?)$)(?![^ ])",!0,!1),new A.c5b())
if(!C.c.j(d.gc_(),"categor"))return
d.bT(B.b("(?<![^ ])(?:(?:in |into |under )?(?:the |that )?same category(?: too| as well)?)(?![^ ])",!0,!1),new A.c5c())
w=new A.c5j()
v=new A.c58(d,new A.c56(),w)
v.$2(B.b("(?<![^ ])(?:((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) (?:as|is) (?:a |its |my )?(?:new |own |separate )?category)(?![^ ])",!0,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? |in |into |under |to |with |as |put (?:it|that|this|them) (?:in|into|under) )*(?:a |an |the |its |it's |their |some |one |another )*(?:brand )?(?:new|separate|own|extra|additional) categor(?:y|ies)(?: please)?(?: for (?:it|that|this))?(?: (?:called|named|name it|call it|titled|labeled|labelled|for|which is called|that's called|and call it|and name it|is|,|:|should be called|with the name))*(?: ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))?)(?![^ ])",!0,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:put|file|move) (?:it|that|this|them) )?(?:in|into|under|to) (?:a |an |the )?category (?:called|named) ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))(?![^ ])",!0,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? (?:a |an |the |another )?categor(?:y|ies)(?: (?:called|named|name it|call it|titled|labeled|labelled|for|which is called|that's called|and call it|and name it|is|,|:|should be called|with the name))*(?: ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))?)(?![^ ])",!0,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? (?:a |an |the |another )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) category)(?![^ ])",!0,!1),1)
d.bT(B.b("(?<![^ ])(?:(?:put (?:it|that|this|them) )?(?:(?:in|into|under|to|as|for) )?(?:the |my )?category (?:is |should be |called |to |, )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3})|(?:(?:in|into|under|to|as) )(?:the |my )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) category)(?![^ ])",!0,!1),new A.c5d(w))
d.bT(B.b("(?<![^ ])(?:\\* (?:for (?:it|that|this|them)|and put (?:it|that|this|them) (?:in (?:there|it)|there)|please))(?![^ ])",!0,!1),new A.c5e())
d.bT(B.b("(?<![^ ])(?:(?:in(?:to)?|under) (?:there|it))(?![^ ])",!0,!1),new A.c5f())},
aJW(d){d.bT(B.b("(?<![^ ])(?:(?:that|it|this|they)(?:'s| was| is| were) (?:actually|really|well))(?![^ ])",!0,!1),new A.c4A())
d.bT(B.b("(?<![^ ])(?:(?:(?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|, |\\.|um|uh|but|and|ah) )*(?:no(?! (?:idea|problem|problems|more|longer|one|thanks|thank|worries|wonder|clue|matter|way|name|frills|nothing|big|joke|kidding|money|cash|fixed|recurring))|nope|sorry|i mean|i meant|correction|scratch that(?= .*\\d)|oops|my bad|my mistake|or rather|rather|i misspoke|that's wrong|that was wrong|that's not right|wrong)(?: (?:(?:no(?! (?:idea|problem|problems|more|longer|one|thanks|thank|worries|wonder|clue|matter|way|name|frills|nothing|big|joke|kidding|money|cash|fixed|recurring))|nope|sorry|i mean|i meant|correction|scratch that(?= .*\\d)|oops|my bad|my mistake|or rather|rather|i misspoke|that's wrong|that was wrong|that's not right|wrong)|(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|,|um|uh|it was|that was)(?=.))*)(?![^ ])",!0,!1),new A.c4B())
d.bT(B.b("(?<![^ ])(?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)(?: (?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|,|um|uh))*)(?![^ ])",!0,!1),new A.c4C())
d.bT(B.b("(?<![^ ])(?:!{1,2}(?: (?:, )?!{1,2})+)(?![^ ])",!0,!1),new A.c4D())},
a8n(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=B.aG([0],x.S),a9=B.H(x.N)
for(w=a6.b,v=J.aX(w),u=v.gI(w);u.k();){t=u.gu()
if(t.e)a9.C(0,A.LC(t))}for(u=a9.$ti,t=u.i("ib<1>"),u=u.c,s=B.A(b0),r=s.c,s=s.i("ci<1>"),q=0;q<b0.length;++q){p=b0[q]
o=p.a
if(o===D.fi)a8.D(0,q)
if(o===D.bW&&q+1<b0.length)a8.D(0,q)
n=q>0
if(n){m=p.c
m=m==="and"||m==="then"||m==="but"}else m=!1
if(m){l=C.b.b_(b0,a8.ek(0,I.ik),q)
k=A.uS(l)
if(!(C.b.A(k,new A.c3R(a9))&&C.b.aJ(l,new A.c3S())&&C.b.aJ(k,new A.c3T(a9))))a8.D(0,q)}m=!1
if(n)if(o!==D.ak)if(o===D.a_){n=q+1
if(n<b0.length){m=B.b("^(?:of|more|less|extra)$",!0,!1)
n=b0[n]
n=m.b.test(n.c)}else n=m}else n=m
else n=!0
else n=m
if(n){n=new B.ci(b0,q,a7,s)
n.e8(b0,q,a7,r)
n=n.fH(0,9)
j=new B.ar(n,new A.c43(),n.$ti.i("ar<aK.E,i>")).a9(0," ")+" "
n=$.dIR()
m=!1
if(n.b.test(j)){n=q-1
i=b0[n].a
if(i!==D.fi){h=!1
if(i===D.a_)if(p.c==="of"){i=B.b("^of (?:that|which) (?!was|is|for|went|goes)(?:[a-z][^ ]* ){0,2}\\$?\\d",!0,!1)
i=!i.b.test(j)}else i=h
else i=h
if(!i){m=B.b("^(?:of|delete|remove|cancel|keep|change|make|put|move|the|for|scratch|undo|forget|is|was|split|half|except|but|set|add|swap|on|at|in|clear|erase|drop|correct|scrap|wipe|all|some|most|me|pays|owes|pay)$",!0,!1)
n=b0[n]
n=!m.b.test(n.c)}else n=m}else n=m}else n=m
if(n)a8.D(0,q)
for(n=new B.ib(a9,a9.r,t),n.c=a9.e,m=q-1;n.k();){i=n.d
i=B.b("^(?:the |my )?"+B.f1(i==null?u.a(i):i)+"(?:'s)?(?: one)? (?:was|were|is|should|came|cost)(?: |$)",!0,!1)
if(i.b.test(j)){g=b0[m].c
i=B.b("^(?:except|but|of|not)$",!0,!1)
if(!i.b.test(g))i=g!=="and"||a8.j(0,m)
else i=!1
if(i)a8.D(0,q)}}}if(o===D.ak){o=$.j1().j(0,p.c)
o=!o}else o=!1
if(o)a9.D(0,p.c)}f=B.x(a8,a8.$ti.c)
C.b.hb(f)
a9=x.U
e=B.c([],a9)
for(u=x.F,t=a6.f,s=x.a,r=a6.r,d=0;o=f.length,d<o;){n=f[d];++d
a0=C.b.b_(b0,n,d<o?f[d]:b0.length)
o=B.a3(a0)
a1=(o==null?a7:o.a)===D.fi?C.b.gE(a0).c:""
o=B.c([],a9)
for(n=a0.length,a2=0;a2<a0.length;a0.length===n||(0,B.o)(a0),++a2){p=a0[a2]
if(p.a!==D.fi)o.push(p)}a3=a6.aWQ(e)
n=a1==="!!"
if(n&&a3.length!==0){if(C.b.aJ(a3,new A.c44())&&!C.b.A(o,new A.c45())){a4=a6.aam(e)
if(a4.length===0)a5=a7
else{n=B.x(w,s)
C.b.C(n,t)
n=B.x(n,s)
C.b.C(n,a4)
a5=new A.zh(a6,n,o,a1,!0).iX()}if(a5!=null){o=B.x(a4,s)
C.b.C(o,a5.b)
C.b.C(t,o)
e=B.c([],a9)
continue}}if(A.dd(a3).length===0){n=B.x(w,s)
C.b.C(n,t)
if(n.length===0)a5=a7
else{n=B.x(w,s)
C.b.C(n,t)
a5=new A.zh(a6,n,o,a1,a6.y).iX()}if(a5!=null){C.b.C(t,a5.b)
o=a5.a
r.C(0,new B.n(o,v.gb6(w),B.F(o).i("n<1>")))
e=B.c([],a9)
a6.y=!0
continue}}if(A.uS(o).length!==0||C.b.A(o,new A.c46())){n=B.A(a3).i("n<1>")
m=B.x(C.b.b_(e,0,e.length-a3.length),u)
C.b.C(m,B.IL(new B.n(a3,new A.c47(),n),1,n.i("w.E")))
C.b.C(m,new B.n(a3,new A.c48(o),n))
C.b.C(m,o)
e=m}else{n=B.x(e,u)
C.b.C(n,o)
e=n}continue}if(a3.length===0||n){a4=a6.aam(e)
n=B.x(w,s)
C.b.C(n,t)
n=B.x(n,s)
C.b.C(n,a4)
if(n.length!==0){a5=new A.zh(a6,n,o,a1,a6.y).iX()
if(a5!=null){C.b.C(t,a4)
C.b.C(t,a5.b)
o=a5.a
r.C(0,new B.n(o,v.gb6(w),B.F(o).i("n<1>")))
e=B.c([],a9)
a6.y=!0
continue}}}a6.y=!1
n=B.x(e,u)
if(a1.length!==0)n.push(D.Fl)
C.b.C(n,o)
e=n}C.b.C(t,a6.aan(e,!0))
C.b.cN(t,new A.c49())},
aWQ(d){var w,v,u,t=C.b.hN(d,new A.c5A())
if(t<0){w=A.uS(d)
return!new B.n(w,new A.c5B(),B.A(w).i("n<1>")).gI(0).k()&&!C.b.A(d,new A.c5C())?D.cm:d}v=C.b.jV(d,new A.c5D(),t)
if(v<0)return D.cm
u=C.b.dF(d,v)
return A.uS(u).length===0?D.cm:u},
aan(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
if(d.length===0)return B.c([],x.R)
w=B.c([],x.U)
for(v=d.length,u=0;u<d.length;d.length===v||(0,B.o)(d),++u){t=d[u]
if(t.a===D.dO&&t.Q)w.push(t)}s=B.c([],x.R)
v=B.A(d).i("n<1>")
r=B.x(new B.n(d,new A.c3D(w),v),v.i("w.E"))
v=B.c([],x.t)
for(q=0;q<r.length;++q)if(r[q].a===D.a_)v.push(q)
if(v.length===0)for(v=C.b.gI(r),p=new B.cl(v,new A.c3E()),o=g.b,n=J.am(o);p.k();){m=v.gu()
if(n.ga2(o)||e)w.push(m)}else{l=g.b0e(r,v)
g.x=null
p=B.A(r).i("m9<1>")
k=B.a3(new B.n(new B.m9(r,new A.c3F(),p),new A.c3H(),p.i("n<w.E>")))
if(k!=null&&l.length>1)g.x=k.w
for(j=null,q=0;q<l.length;++q){i=g.aIV(l[q],r[v[q]],j)
if(i==null)continue
p=!1
if(j!=null)if(i.c==="Tip")p=!(i.x!=null&&i.w!=null)
if(p){p=j.a
o=Math.abs(Math.abs(p)+Math.abs(i.a))
j.a=p<0?-o:o
j.go=Math.abs(i.a)
continue}s.push(i)
j=i}if(s.length!==0){p=B.b("\\band (?:then )?(?:once )?(?:again|the same again)(?: (?:in the (?:morning|afternoon|evening)|at (?:lunch|night|noon)|later|tonight|after lunch))?(?: [,.])*$",!0,!1)
v=new A.qc(C.b.dF(r,C.b.gG(v))).gc_()
v=p.b.test(v)}else v=!1
if(v)s.push(C.b.gG(s).aS())
g.b19(r,s)}for(v=w.length,p=g.d,o=g.a,u=0;u<w.length;w.length===v||(0,B.o)(w),++u){h=w[u]
if(h.b.length!==0&&C.b.A(o.gj5().a,new A.c3I(h)))continue
s.push(E.baY(A.cYu(h),p))}return s},
aam(d){return this.aan(d,!1)},
b19(d,e){var w,v,u,t,s,r,q,p,o,n,m,l
if(e.length<2)return
w=new A.qc(d).gc_()
v=B.b("(?:^| )(?:both|all(?: (?:of (?:it|them|that)|three|four|together))?|everything)(?: (?:was|were|in|with|on|by|from|paid|bought|went))* [\\^@%]",!0,!1)
if(!v.b.test(w))return
v=B.A(d).i("n<1>")
u=B.aB(new B.n(d,new A.c6f(),v))
t=B.aB(new B.n(d,new A.c6g(),v))
s=t==null?null:t.z
v=B.aB(new B.n(d,new A.c6h(),v))
r=v==null?null:v.x
for(v=e.length,t=s!=null,q=u!=null,p=r!=null,o=this.d,n=0;n<e.length;e.length===v||(0,B.o)(e),++n){m=e[n]
if(p&&!m.at){m.z=r
m.d=this.V6(r,0)}if(q){l=u.w
m.d=l===0?o:B.ah(B.K(o),B.U(o),B.aa(o)-l,12,0,0,0)}if(t)l=!(m.x!=null&&m.w!=null)
else l=!1
if(l)m.ax=s.a}},
b0e(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
if(a2.length===1)return B.c([a1],x.g)
w=new A.c66()
v=new A.c63(new A.c64(A.dd(a1)))
u=a2.length
t=x.g
s=B.c([],t)
for(r=0;q=r+1,q<u;r=q)s.push(C.b.b_(a1,a2[r]+1,a2[q]))
p=x.c
o=B.c([],p)
for(n=x.t,m=0;m<=s[0].length;++m)o.push(new B.d(w.$2(C.b.b_(a1,0,a2[0]),C.b.b_(s[0],0,m))+v.$3(s[0],a2[0]+1,m),B.c([m],n)))
for(n=u-1,l=x.S,r=1;r<n;++r,o=k){k=B.c([],p)
for(j=r-1,m=0;i=s[r],m<=i.length;++m){h=v.$3(i,a2[r]+1,m)
for(g=null,f=0;i=s[j],f<=i.length;++f){e=o[f].a+w.$2(C.b.dF(i,f),C.b.b_(s[r],0,m))+h
if(g==null||e<g.a-1e-9){i=B.x(o[f].b,l)
i.push(m)
g=new B.d(e,i)}}g.toString
k.push(g)}}for(d=null,f=0;f<o.length;++f){e=o[f].a+w.$2(C.b.dF(C.b.gG(s),f),C.b.dF(a1,C.b.gG(a2)+1))
if(d==null||e<d.a-1e-9)d=new B.d(e,o[f].b)}a0=d.b
t=B.c([],t)
for(r=0;r<u;++r){if(r===0)s=0
else{s=r-1
s=a2[s]+1+a0[s]}t.push(C.b.b_(a1,s,r===n?a1.length:a2[r]+1+a0[r]))}return t},
U7(d,e,f){var w,v,u,t,s,r,q=d.e
if(q==null||d.r||q<100)return d.d
w=A.Gg(A.dd(e),e)
v=f==null
if(v){u=w==null?null:w.e.b
t=u}else t=f
if(t==null)t=25
u=w==null?null:w.e.a.length===0
if(u!==!1&&v&&d.f)return q*100
v=new A.c3P(t)
u=C.e.S(q,100)
s=v.$1(q)
r=d.f?1:0
u=u===0?1.2:0
return v.$1(q/100)-0.3<s-r-u?q:q*100},
fc(d,e){return this.U7(d,e,null)},
aIV(a9,b0,b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=this,a5=null,a6=new A.qc(a9).gc_(),a7=B.b(" ?[.,]",!0,!1),a8=B.B(a6,a7,"")
a7=B.A(a9)
w=a7.i("n<1>")
v=B.x(new B.n(a9,new A.c4i(),w),w.i("w.E"))
u=B.a3(new B.n(a9,new A.c4j(),w))
a7=a7.i("ek<1,f5>")
t=new B.ek(new B.n(a9,new A.c4k(),w),new A.c4p(),a7)
s=B.a3(new B.n(t,new A.c4q(),a7.i("n<w.E>")))
if(s==null)s=B.a3(t)
r=B.a3(new B.n(a9,new A.c4r(),w))
a7=u==null
w=a7?a5:u.w
if(w==null)w=a4.x
q=a4.V6(s,w==null?0:w)
w=b1!=null
p=!1
if(w)if(!(b1.x!=null&&b1.w!=null)){o=B.b("^(?:and |plus )*(?:the )?(?:bottle |can )?deposit \\$?\\d+$",!0,!1)
n=C.c.U(a8)
o=o.b.test(n)
p=o}m=p?a5:a4.b4K(a9,b0,a8)
if(m!=null){a7=new E.aM(a4.U7(b0,D.cm,300),a5,"",q,a4.V5(a9),m.a,m.b,a5,!1,!1,a5)
a7.z=s
return a7}o=B.b("\\b(?:almost bought|nearly bought|didn't (?:buy|get|pay|spend)|did not (?:buy|get|pay)|(?:should|would|could) have (?:cost|been|paid)|instead of paying|reduced from|down from|was originally|originally|normally|usually costs?|used to (?:cost|be))\\b",!0,!1)
if(o.b.test(a6))return a5
o=a4.a
l=o.pc(v)
k=l.a
j=l.b
i=l.c
h=A.dd(v)
g=A.Gg(h,v)
n=B.b("(?:^| )(?:tip|tips|gratuity)(?: |$)",!0,!1)
if(n.b.test(a6)&&h.length===0&&w)j="Tip"
f=a4.aQg(a8,g)
n=a5
if(f){if(!J.q(g==null?a5:B.a3(g.e.a),"income")){n=B.b("\\bsold\\b.*\\b(?:car|van|truck|boat|motorbike|motorcycle|camper)\\b",!0,!1)
if(n.b.test(a8))n=4000
else{n=B.b("\\b(?:got|was|been) paid\\b(?! back)|\\bpaid me\\b(?! back)|\\bfrom (?:my |the )?(?:work|job|boss|employer|client|customer|insurance|landlord|inheritance)\\b",!0,!1)
if(n.b.test(a8))n=1500
else{n=B.b("\\btax\\b",!0,!1)
n=n.b.test(a8)?600:100}}}}else if((s==null?a5:s.a)===C.bp){n=g==null?a5:g.e.b
n=(n==null?15:n)*10}e=a4.U7(b0,v,n)
if(e===0)return a5
if(f&&g!=null&&!g.e.c&&g.c==="tips from work")j="Tips"
n=!1
if(f)if(g==null){n=B.b("\\b(?:got|was|been) paid\\b(?! back)",!0,!1)
n=n.b.test(a8)}if(n)k=k==null?o.gj5().vL("income"):k
d=B.b("(?:^| )(?:under|in|into|as|to|for) (?:the |my )?([a-z][a-z &]+)$",!0,!1).q(a8)
if(d!=null){o=o.a
a0=B.a3(new B.n(o,new A.c4s(d),B.A(o).i("n<1>")))
if(a0!=null){i=a5
k=a0}}o=f?e:-e
n=k==null
a1=n?a5:k.a
a2=new E.aM(o,a1,j,q,a4.V5(a9),a5,a5,a5,!1,!1,a4.aWO(a9,a8,g))
a2.z=s
if(i!=null)a2.as=i
if(s==null&&C.b.A(a9,new A.c4t()))a2.z=null
if(p)a2.b=b1.b
o=!1
if(w)if(n)if(r==null)if(h.length===0){a1=B.b("^(?:and )?\\$?\\d+ for (?:my |the )?[a-z][^ ]*$",!0,!1)
a3=C.c.U(a8)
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
a2.c=b1.c}if(r!=null)a4.Z8(a2,r)
if(C.c.j(a6,"same_category")&&w){a2.b=b1.b
a2.y=b1.y
a2.as=null
if(h.length===0)a2.c=""}return a2},
V6(d,e){var w
if(d!=null)w=d.e?d.c:this.d
else{w=this.d
w=e===0?w:B.ah(B.K(w),B.U(w),B.aa(w)-e,12,0,0,0)}return w},
V5(d){var w=B.A(d)
w=new B.ek(new B.n(d,new A.c6l(),w.i("n<1>")),new A.c6m(),w.i("ek<1,i>")).a9(0," ")
return B.B(w,"_"," ")},
Z8(d,e){var w,v
if(e.b.length===0){d.y=d.b=null
d.Q=!0
d.as=null
return}w=e.c
v=this.a.gj5().nx(w)
if(v!=null)d.fw(v.a)
else{d.b=null
d.y=A.cYu(e)
d.Q=!1
d.as=null}if(d.c.toLowerCase()===w.toLowerCase())d.c=""},
aQg(d,e){var w,v,u,t=$.dWU()
if(t.b.test(d))return!1
t=e==null
if(J.q(t?null:B.a3(e.e.a),"income")){t=B.b("\\bspent\\b",!0,!1)
return!t.b.test(d)}w=B.b("\\b(?:fine|ticket|bill|charged)\\b",!0,!1)
if(w.b.test(d)){w=B.b("\\b(?:refund|sold|back|reimburse)",!0,!1)
w=!w.b.test(d)}else w=!1
if(w)return!1
w=$.dWR()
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
w=A.LS(w)==null}else w=!0}else w=!1
if(w)return!0
if(t){t=B.b("\\b(?:got|get|had) (?:another )?\\$?\\d+ (?:from \\w+|for (?:my|our) birthday|for christmas)",!0,!1)
t=t.b.test(d)}else t=!1
if(t)return!0
t=B.b("^(?:plus|\\+) \\$?\\d+",!0,!1)
return t.b.test(d)&&J.dp(this.b)&&this.f.length===0},
aWO(d,e,f){var w=B.aB(new B.n(d,new A.c5y(),B.A(d).i("n<1>"))),v=w==null?null:w.z
if(v==null)return null
if(!v.d&&f!=null)return null
return v.a},
b4K(a4,a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="from|out of",a1="to|into|onto",a2={},a3=this.a
if(a3.b.length<2)return d
w=B.c([],x.O)
for(v=a4.length,u=0;u<a4.length;a4.length===v||(0,B.o)(a4),++u){t=a4[u].z
if(t!=null)w.push(t)}s=a3.ga1Z().a
v=a3.gb8Y()
r=v==null?d:v.a
v=new A.c6z(a6,w,new A.c6y(a6))
t=new A.c6B(a6)
q=v.$1("from|out of|off|off of|leaving")
a2.a=v.$1("to|into|onto|towards|toward|over to")
p=v.$1("in")
if(p!=r)if(a2.a==null)a2.a=p
v=B.A(a4).i("n<1>")
v=B.x(new B.n(a4,new A.c6n(),v),v.i("w.E"))
o=A.Gg(A.dd(v),a4)
n=!1
if(o!=null)if(!D.eGR.j(0,B.a3(o.e.a))){v=B.b("^(?:security )?deposit$|^atm",!0,!1)
m=o.c
if(!v.b.test(m)){v=B.b("(?:revolut|monzo|starling|venmo|cash app|cashapp|zelle|wise|chase|n26|barclays|hsbc|lloyds|natwest|santander|halifax|nationwide|citi|citibank|wells fargo|capital one|bank of america|bofa|chime|ally|marcus|paypal|pay pal|klarna|apple pay|apple cash|google pay|skrill|bunq|vivid|piggy bank|[a-z]+ (?:account|card|fund)|savings|savings account|checking|credit card|cash)",!0,!1)
v=!v.b.test(m)}else v=n
n=v}v=$.dIO()
l=!0
if(!v.b.test(a6)){v=$.d3l()
if(!v.b.test(a6)){v=$.d3k()
v=v.b.test(a6)
l=v}}v=q==null
m=!v
if(m){k=a2.a
k=k!=null&&q!==k}else k=!1
if(k)return new B.d(q,a2.a)
if(w.length>=2&&w[0].a!==w[1].a&&!n){if(m)return new B.d(q,C.b.j3(w,new A.c6o(q)).a)
if(a2.a!=null)return new B.d(C.b.j3(w,new A.c6p(a2)).a,a2.a)
return new B.d(w[0].a,w[1].a)}k=$.dJ_()
if(k.b.test(a6)&&!n&&r!=null){a3=!1
if(m)if(q!==s){a3=B.b("atm|withdr|cash",!0,!1)
a3=!a3.b.test(a6)}if(a3)return new B.d(q,s)
if(v){a3=B.a3(new B.n(w,new A.c6q(r),x.p))
a3=a3==null?d:a3.a
j=a3}else j=q
if(j==null)j=s
return j===r?d:new B.d(j,r)}if(n)return d
k=$.d3k().b
if(k.test(a6)){i=a2.a
if(i==null){h=B.a3(new B.n(w,new A.c6r(r),x.p))
i=h==null?d:h.a}if(r!=null)h=i==null||i===s
else h=!1
if(h)return new B.d(r,s)
if(i!=null)return new B.d(s,i)}h=$.d3l()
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
return d}w=$.dIL()
if(w.b.test(a6)&&A.uS(a4).length<3){i=a3.gSt()
if(i!=null&&i.a!==s)return new B.d(s,i.a)}if(!l){a3=B.b("\\bfrom\\b.*\\bto\\b",!0,!1)
a3=a3.b.test(a6)}else a3=!0
if(a3){f=t.$1(a0)
e=t.$1(a1)
if(f!=null&&e!=null)return new B.d(f,e)}return d}}
A.kw.prototype={}
A.zh.prototype={
gvO(){var w,v,u=this,t=u.f
if(t===$){w=J.bJ(u.b,new A.bFc())
v=B.x(w,w.$ti.i("w.E"))
u.f!==$&&B.aC()
u.f=v
t=v}return t},
rH(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=this.gvO()
if(e.length===0)return f
w=B.b("(?:^| )the (first|second|third|fourth|last|latest|middle|previous|other|cheapest|most expensive|biggest|smallest|one before(?: that)?)(?: (?:one|entry|expense|amount|thing|item|two|2|purchase))?(?= |$)|(?:^| )(first|second|third|last)(?: one)?(?= (?:was|is|should|\\$?\\d))",!0,!1).q(d)
if(w!=null){v=w.b
u=v[1]
if(u==null){t=v[2]
t.toString
u=t}t=B.x(e,x.a)
C.b.ci(t,new A.bEA())
A:{if("first"===u){t=C.b.gE(e)
break A}if("second"===u){t=B.qm(e,1)
break A}if("third"===u){t=B.qm(e,2)
break A}if("fourth"===u){t=B.qm(e,3)
break A}if("middle"===u){t=e[e.length/2|0]
break A}if("previous"===u||"other"===u||"one before"===u||"one before that"===u){t=e.length
t=t<2?f:e[t-2]
break A}if("cheapest"===u||"smallest"===u){t=C.b.gE(t)
break A}if("most expensive"===u||"biggest"===u){t=C.b.gG(t)
break A}t=C.b.gG(e)
break A}if(t!=null){s=v[0]
r=s
r.toString
if(!C.c.bK(r," two")){s=s
s.toString
s=C.c.bK(s," 2")}else s=!0
if(!(s&&e.length>1))q=B.c([t],x.R)
else{t=B.A(e).c
q=u==="first"?B.ba(e,0,B.d8(2,"count",x.S),t).dB(0):B.ba(e,e.length-2,f,t).dB(0)}return new B.d(q,C.c.U(C.c.dd(d,v.index,w.gbj()," ref")))}}v=$.axq()
p=B.b(v.b.test(d)?"(?:^| )(?:the |that )?(\\$?)(\\d+)(?: (?:one|entry))?(?= |$)":"(?:^| )the (\\$?)(\\d+)(?: (?:one|entry))(?= |$)",!0,!1).q(d)
if(p!=null){v=p.b
t=v[2]
t.toString
o=B.aB(new B.n(e,new A.bEB(B.as(t,f)),B.A(e).i("n<1>")))
if(o!=null)return new B.d(B.c([o],x.R),C.c.U(C.c.dd(d,v.index,p.gbj()," ref")))}v=B.b("(?:^| )the transfer(?= |$)",!0,!1)
if(v.b.test(d)){o=B.aB(new B.n(e,new A.bEC(),B.A(e).i("n<1>")))
if(o!=null)return new B.d(B.c([o],x.R),C.c.F(d,"the transfer","ref"))}n=B.c([],x.A)
for(v=B.A(e).i("d2<1>"),e=new B.d2(e,v),e=new B.b0(e,e.gt(0),v.i("b0<aK.E>")),t=this.a.a.a,s=B.A(t).i("n<1>"),v=v.i("aK.E"),m=d;e.k();){r=e.d
if(r==null)r=v.a(r)
l=A.LC(r)
k=B.x(l,B.F(l).c)
C.b.ci(k,new A.bED())
j=B.a3(new B.n(t,new A.bEE(r),s))
if(j!=null)k.push(j.b.toLowerCase())
for(l=k.length,i=0;i<k.length;k.length===l||(0,B.o)(k),++i){h=k[i]
w=B.b("(?<![^ ])(?:the |my |that |at |from )*"+B.f1(h)+"(?:s|'s)?(?: (?:one|entry|expense|thing))?(?![^ ])",!0,!1).q(m)
if(w==null)continue
l=w.b
g=l[0]
g.toString
n.push(new B.aO(C.c.bu(d,g),h.length,r))
r=l.index
l=l[0].length
g=C.c.bhS(" ref ",3)
o=B.fA(r,r+l,m.length,f,f)
m=m.substring(0,r)+g+m.substring(o)
break}}if(n.length===0)return f
C.b.ci(n,new A.bEF())
e=B.c([],x.R)
for(v=n.length,i=0;i<n.length;n.length===v||(0,B.o)(n),++i)e.push(n[i].c)
v=B.b("\\s+",!0,!1)
return new B.d(e,C.c.U(B.B(m,v," ")))},
p5(d){var w,v,u,t
for(w=J.aX(d),v=w.gI(d);v.k();){u=v.gu()
t=u.aS()
t.db=null
u.db=t}for(v=J.a_(this.b),u=this.c;v.k();){t=v.gu()
t.dx=w.j(d,t)?new A.qc(u).gc_():null}},
iX(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=this,b6=null,b7=" ",b8=b5.c
if(C.b.A(b8,new A.bER()))return b6
w=new A.qc(b8).gc_()
v=B.b("(?<![^ ])[.,](?![^ ])",!0,!1)
w=B.B(w,v,b7)
v=B.b("\\s+",!0,!1)
u=C.c.F(C.c.F(C.c.U(B.B(w,v,b7)),B.b("^(?:(?:and|but|so|then|also|um|uh|please|okay|ok|yeah|yes|can you|could you|ah) )+",!0,!1),""),B.b("^(?:the )?(?:shop|store|place|amount|price|total|sum|date|day|category)(?: (?:was|is|should be|should have been)|(?= \\$?\\d))",!0,!1),"it was")
if(u.length===0)return b6
w=b5.gvO()
v=B.A(w).i("n<1>")
t=B.aB(new B.n(w,new A.bES(),v))
if(t==null)t=B.aB(w)
s=B.b("^(?:undo(?: (?:that|it|this))?|bring (?:it|that|them) back|(?:no )?don't|don't delete (?:it|that)|keep (?:it|that|them)|(?:put|add) (?:it|that) back(?: in)?|as (?:it was )?before|leave it(?: as it was)?|the way it was|go back|(?:it|that) (?:wasn't|isn't|was not|is not)|(?:i )?changed my mind)$",!0,!1)
if(s.b.test(u)){b8=J.bJ(b5.b,new A.bET())
r=B.x(b8,b8.$ti.i("w.E"))
b8=r.length
if(b8===0)return C.c.aa(u,"undo")&&t!=null?b5.uq(B.c([t],x.R)):b6
for(q=0;q<r.length;r.length===b8||(0,B.o)(r),++q){p=r[q]
w=p.db
w.toString
b5.aao(p,w)}return new A.kw(B.ef(r,B.A(r).c),C.j)}if(t==null)return b6
if(t.Q||t.y!=null){o=B.b("^(?:(?:call|name) (?:it|that) |(?:it's|it is|that's) (?:called )?|(?:called|named) |it should be (?:called )?|rename (?:it|that) (?:to )?|let's (?:say|call it) |maybe )?((?:[a-z][^ ]+)(?: (?:and |& )?[a-z][^ ]+)?)$",!0,!1).q(u)
n=o==null?b6:o.b[1]
if(n==null)n=""
s=n.length
m=!1
if(s!==0)if(t.Q||b5.d==="!!"||o.b[0].length>s)if(!$.j1().j(0,n)){s=$.axq()
s=!s.b.test(u)&&b5.DJ(n).length!==0}else s=m
else s=m
else s=m
if(s){l=n.split(b7).length
b5.p5(B.c([t],x.R))
w=B.A(b8).i("n<1>")
k=B.x(new B.n(b8,new A.bF3(),w),w.i("w.E"))
b8=B.ba(k,k.length-l,b6,B.A(k).c)
j=new A.bz(D.dO,new B.ar(b8,new A.bF4(),b8.$ti.i("ar<aK.E,i>")).a9(0,b7),n,0,b6,!1,!1,0,b6,!1,b6,!1)
if(t.at){t.y=A.cYu(j)
t.Q=!1}else b5.a.Z8(t,j)
return new A.kw(B.aG([t],x.a),C.j)}}i=b5.YN(u,t)
if(i!=null)return i
if(t.x!=null&&t.w!=null){s=B.b("^(?:it was |that was )?(?:the )?(?:other way (?:a)?round|reverse(?:d)?|opposite|backwards|vice versa|swapped)$",!0,!1)
s=s.b.test(u)}else s=!1
if(s){b5.p5(B.c([t],x.R))
h=t.w
t.w=t.x
t.x=h
return new A.kw(B.aG([t],x.a),C.j)}s=$.dCr()
g=s.q(u)
f=b5.rH(u)
e=B.aB(new B.n(w,new A.bF5(),v))
m=!1
if(e!=null){d=f==null
if(!d||g!=null)if(!C.b.A(b8,new A.bF6())){m=B.b("^(?:ref ?)+(?:was |were )?(?:too|also|as well|the same)$",!0,!1)
d=d?b6:f.b
if(d==null)d=C.c.F(u,s,"ref")
m=m.b.test(d)}}if(m){m=f==null?b6:f.a
if(m==null)m=w
d=B.A(m).i("n<1>")
a0=B.x(new B.n(m,new A.bF7(e),d),d.i("w.E"))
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
p.y=e.y}if(a4)p.e=e.e}return new A.kw(B.ef(a0,B.A(a0).c),C.j)}}a5=B.b("(?: |^)(?:except|but|apart from|besides|other than)(?: for)? (.+)$",!0,!1).q(u)
a6=B.b("^(?:only|just) (?:keep |book |the |save )|^keep only |^keep (?!it)",!0,!1).q(u)
m=f==null
d=!m
if(d&&a5!=null&&g!=null){b8=a5.b
m=b8[1]
m.toString
m=b5.rH(m)
a7=m==null?b6:m.a
if(a7==null)a7=C.j
if(a7.length===0)return b6
a0=B.x(new B.n(w,new A.bF8(a7),v),v.i("w.E"))
w=$.axq()
if(w.b.test(u))return b5.uq(a0)
return b5.a7Z(a0,C.c.U(C.c.F(C.c.P(u,0,b8.index),s,b7)),!0,!0)}a2=!1
if(d)if(a6!=null){a2=B.b("\\d",!0,!1)
a2=!a2.b.test(u)}if(a2){b8=B.x(new B.n(w,new A.bF9(f),v),v.i("w.E"))
return b5.uq(b8)}v=$.axq()
if(v.b.test(u)){a2=B.b("\\d",!0,!1)
a8=m?b6:f.b
if(a8==null)a8=u
a2=!a2.b.test(a8)}else a2=!1
if(a2){if(g==null){b8=B.b("\\bstart over\\b",!0,!1)
b8=b8.b.test(u)}else b8=!0
if(b8)return b5.uq(w)
if(d)return b5.uq(f.a)
return b5.DJ(C.c.F(u,v,b7)).length===0?b5.uq(B.c([t],x.R)):b6}v=B.b("^(?:start (?:over|again|from scratch)|delete everything|clear (?:it|all|everything))$",!0,!1)
if(v.b.test(u))return b5.uq(w)
if(g!=null&&m)return b5.a7Z(w,C.c.U(C.c.F(u,s,b7)),!0,!0)
if(d){a0=f.a
a9=f.b
w=b5.b
v=J.aX(w)
b0=B.aB(v.aW(w,new A.bFa()))
s=b5.d
if(s==="!!"&&a9==="ref"&&b0!=null){b8=b0.db
b8.toString
b5.aao(b0,b8)
b8=B.aG([b0],x.a)
b8.C(0,b5.uq(a0).a)
return new A.kw(b8,C.j)}b1=C.c.aa(a9,"ref")||C.c.j(a9," ref")
m=B.b("\\bref (?:(?:actually|really|also|only|should|too) )*(?:was|were|is|are|be|came|cost|costs|goes|belongs|wasn't|isn't|has|had|needs)\\b|^(?:change|make|move|put|set|update|switch|correct|edit|mark) ",!0,!1)
m=!m.b.test(a9)
b2=!0
if(m)if(s.length===0){if(!b5.e){s=B.b("^(?:the |)(?:first|second|third|last)",!0,!1)
s=s.b.test(u)}else s=b2
b2=s}b3=new B.n(b8,new A.bEU(),B.A(b8).i("n<1>")).gt(0)
if(b1)b8=b3>0&&!b2
else b8=!0
if(b8)return b6
b8=B.b("\\b(?:another|again|also got)\\b",!0,!1)
if(b8.b.test(u)&&b3>0)return b6
b8=B.b("\\bref\\b",!0,!1)
b8=B.B(a9,b8,b7)
s=B.b("\\s+",!0,!1)
b8=C.c.U(B.B(b8,s,b7))
b4=b5.aEB(a0,b8,!m||b2,!0)
if(b4!=null)return b4
if(b3===0)b8=b5.DJ(B.B(a9,"ref",b7)).length===0&&v.gt(w)>1
else b8=!1
if(b8){for(b8=v.gI(w);b8.k();)b8.gu().dy=!1
C.b.gG(a0).dy=!0
return new A.kw(B.H(x.a),C.j)}return b6}return b5.aEA(B.c([t],x.R),u,!1)},
aao(d,e){d.a=e.a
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
this.p5(d)
for(w=d.length,v=0;v<w;++v){u=d[v]
u.dy=u.e=!1}return new A.kw(B.ef(d,B.A(d).c),C.j)},
DJ(d){var w,v,u,t,s,r=B.c([],x.U)
for(w=d.split(" "),v=w.length,u=0;u<v;++u){t=w[u]
s=B.b("^[a-z\xe0-\xff]",!0,!1)
if(s.b.test(t))r.push(A.oQ(t,t))}r=A.uS(r)
w=B.A(r).i("n<1>")
r=B.x(new B.n(r,new A.bEz(),w),w.i("w.E"))
return r},
U9(e3,e4,e5,e6,e7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0=this,e1=null,e2=" "
if(e3.length===0)return e1
w=B.b("(?<![^ ])(?:that|it|this|they|those|these|them)(?:'s|'re)?(?![^ ])",!0,!1)
v=!e7
u=!0
if(v)if(!e6){t=B.b("^(?:(?:that|it|this|they|those|these)(?:'s|'re| was| is| were| are| should| came| cost| actually| only| goes| belongs| counts| wasn't| isn't| has| had| did)|(?:change|correct|make|put|move|set|mark|update|switch|book|log|pay) (?:that|it|this|them|those)|should be|was|were|is)(?= |$)",!0,!1)
t=t.b.test(e4)
u=t}t=e0.c
s=B.A(t).i("n<1>")
r=s.i("w.E")
q=B.x(new B.n(t,new A.bEd(),s),r)
p=B.aB(new B.n(t,new A.bEe(),s))
o=B.x(new B.n(t,new A.bEf(),s),r)
if(o.length>1){r=B.b("\\bnot (?:\\w+ )?@.*@",!0,!1)
r=r.b.test(e4)}else r=!1
if(r)n=o[1].z
else{r=B.a3(o)
n=r==null?e1:r.z}m=C.b.gG(e3).z!=null&&!C.b.A(t,new A.bEp())?A.ehm(e4,e0.a.gr1()):e1
l=B.aB(new B.n(t,new A.bEq(),s))
k=B.a3(new B.n(t,new A.bEr(),s))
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
r=r&&!C.b.A(e3,new A.bEs())}else r=!1
if(r){r=g.b
f=r[1]
if(f==null)f=r[2]
r=D.dK6.h(0,f)
if(r==null)r=B.aY(f==null?"":f,e1)
if(r==null){r=B.a3(q)
r=r==null?e1:r.e
e=r}else e=r
if(e==null)e=2
if(e>=2&&e<30){e0.p5(e3)
for(v=e3.length,d=0;d<v;++d){a0=e3[d]
t=a0.a
s=Math.abs(C.h.a4(Math.abs(t)/e))
a0.a=t<0?-s:s}return new A.kw(B.ef(e3,B.A(e3).c),C.j)}}r=B.b("^(?:(?:and|the|it was|that was|make it|make that|add) )*(?:twice|two of (?:those|them)|same (?:thing )?again|(?:it |that |this )?again|once more|another one|one more)$",!0,!1)
if(r.b.test(e4)&&q.length===0&&e4.split(e2).length<6&&e0.DJ(i).length===0){a1=C.b.gG(e3).aS()
a1.db=null
if(p!=null)a1.oP(p.w,e0.a.d)
return new A.kw(B.H(x.a),B.c([a1],x.R))}a2=e0.DJ(i)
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
s=Math.abs(v.fc(q[a6],e0.ml(t)))
t.a=t.a<0?-s:s}return new A.kw(B.ef(e3,B.A(e3).c),C.j)}return e1}}}else if(j>2)return e1
a7=e0.a.fc(e,e0.ml(h))
j=!1
if(q.length===1)if(a2.length===0)if(a7===Math.abs(h.a)){j=B.b("\\b(?:said|not|wrote|have|isn't|wasn't)\\b",!0,!1)
j=j.b.test(e4)}if(j)return new A.kw(B.H(x.a),C.j)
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
if(a9)if(a2.length===1)if(C.b.gT(a2).c.length>3)if(e4===C.b.gT(a2).c)if(q.length===0)if(A.dd(a2).length===0)if(e0.a.a.gj5().nx(e4)==null){b1=B.b("^(?:perfect|cool|fine|okay|stop|done|exactly|really|never|please|thanks|cancel|leave|listen|enough|finished|everything|nothing|great|good|sure|later|continue|help|hello|honey)$",!0,!1)
if(!b1.b.test(e4))b0=!(h.x!=null&&h.w!=null)&&!h.at}if(b0){e0.p5(B.c([h],x.R))
h.c=A.lc(C.b.gT(a2).b)
h.as=h.y=h.b=null
return new A.kw(B.aG([h],x.a),C.j)}b2=e1
b3=e1
if(a2.length!==0){b0=x.U
b1=B.c([],b0)
for(b4=t.length,d=0;d<t.length;t.length===b4||(0,B.o)(t),++d){b5=t[d]
if(b5.a===D.ak)b1.push(b5)}b6=A.dd(b1)
b1=e0.a.a
b4=b1.gj5()
b7=B.A(a2).i("ar<1,i>")
b8=b4.nx(new B.ar(a2,new A.bEt(),b7).a9(0,e2))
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
if(b5.a===D.ak){b0=$.cTH()
b0=!b0.b.test(b5.c)}else b0=!1
if(b0)v.push(b5)}c3=b1.pc(v)
c4=c3.a
c5=c3.b
c6=c3.c
if(b8!=null&&!C.b.A(b6,new A.bEu()))b2=b8
else if(b6.length!==0||b4.H1(i)!=null){if(c6!=null)h.as=c6
b3=c5
b2=c4}else if(c0&&q.length===0&&u&&a2.length<4){e0.p5(e3)
for(v=e3.length,d=0;d<e3.length;e3.length===v||(0,B.o)(e3),++d)e3[d].as=new B.ar(a2,new A.bEv(),b7).a9(0,e2)
return new A.kw(B.ef(e3,B.A(e3).c),C.j)}else{v=B.b("\\b(?:for|at|from|with) [a-z]",!0,!1)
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
a0.z=new B.f5(d9.a,d9.b,d9.c,m,d9.e)}if(b4&&a0.z!=null){d7=a0.z
d7.toString
d7=d7.Qq(B.ah(2024,1,c7,0,0,0,0),d2.gr1())
a0.z=d7
a0.d=d7.c}if(d1&&r){d7=Math.abs(C.h.eY(Math.abs(a0.a)/100)*100)
a0.a=a0.a<0?-d7:d7}if(a0.at)continue
if(b1){d7=p.w
d7=d7===0?d3:B.ah(B.K(d3),B.U(d3),B.aa(d3)-d7,12,0,0,0)
a0.d=d7
d8=a0.z
if(d8!=null)a0.z=d8.Qq(d7,d2.gr1())}if(b0)if(l.y){a0.z=null
a0.d=d3}else{d7=l.x
a0.z=d7
a0.d=d2.V6(d7,0)}if(a9)if(a0.x!=null&&a0.w!=null){d7=B.b("\\b(?:from|out of) @",!0,!1)
if(d7.b.test(e4)||n.a===a0.x){d7=n.a
if(d7===a0.x)a0.x=a0.w
a0.w=d7}else{d7=n.a
if(d7===a0.w)a0.w=a0.x
a0.x=d7}}else a0.ax=n.a
if(j)d2.Z8(a0,k)
if(!(a0.x!=null&&a0.w!=null)){if(d6){a0.b=b2.a
a0.y=null
a0.f=a0.Q=!1
a0.as=null}if(d4&&b3.length!==0)a0.c=b3
if(d4&&d5&&a0.y==null&&t&&A.dd(a2).length!==0)a0.b=null}if(c9)a0.a=Math.abs(a0.a)
if(d0)a0.a=-Math.abs(a0.a)}return new A.kw(B.ef(e3,B.A(e3).c),C.j)},
a7Z(d,e,f,g){return this.U9(d,e,f,g,!1)},
aEB(d,e,f,g){return this.U9(d,e,f,!1,g)},
aEA(d,e,f){return this.U9(d,e,f,!1,!1)},
ml(d){var w,v,u,t=B.c([],x.U),s=d.z
if((s==null?null:s.a)!==C.bp)for(s=d.c.toLowerCase().split(" "),w=s.length,v=0;v<w;++v){u=s[v]
if(u.length!==0)t.push(A.oQ(u,u))}return t},
YN(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null
if(B.b("^(?:(?:of (?:that|which|it)|including|that includes|which includes|it included|from that) (?:about )?\\$?\\d+|\\$?\\d+ (?:of (?:that|which|it|those)|from that)) ?(?:(?:was|were|is|went|goes|for|on|to|a|the) )*(.+)$",!0,!1).q(d)==null){w=B.b("^of (?:that|which|it) (?:[a-z][^ ]* ){1,3}\\$?\\d+$",!0,!1)
w=!w.b.test(d)}else w=!1
if(!w)w=e.x!=null&&e.w!=null
else w=!0
if(w)return j
w=this.c
v=B.A(w).i("n<1>")
u=B.a3(new B.n(w,new A.bEN(),v))
if(u==null||new B.n(w,new A.bEO(),v).gt(0)>1)return j
v=B.c([],x.U)
for(t=w.length,s=0;s<w.length;w.length===t||(0,B.o)(w),++s){r=w[s]
if(r.a===D.ak)v.push(r)}w=this.a
q=w.fc(u,v)
if(q<=0||q>=Math.abs(e.a))return j
t=B.b("\\btips?\\b",!0,!1)
if(t.b.test(d)){e.go=q
return new A.kw(B.aG([e],x.a),C.j)}p=w.a.pc(v)
o=p.a
n=p.b
t=o==null
if(t&&n.length===0)return j
m=x.R
this.p5(B.c([e],m))
e.bq(Math.abs(e.a)-q)
l=e.a<0?-q:q
t=t?j:o.a
k=new E.aM(l,t,n,e.d,w.V5(v),j,j,j,!1,!1,e.ax)
k.as=p.c
return new A.kw(B.aG([e],x.a),B.c([k],m))}}
A.Gm.prototype={
gj5(){var w=this.ch
return w===$?this.ch=new A.aGy(this.a):w},
aU(d,e,f){return A.zC(this,d,e,f==null?new B.Y(Date.now(),0,!1):f).iX()},
Fz(d,e){return this.aU(d,e,null)},
BQ(d,e){var w,v,u
if(d.length===0)return!1
w=B.c([],x.R)
for(v=d.length,u=0;u<d.length;d.length===v||(0,B.o)(d),++u)w.push(d[u].aS())
w=this.Fz(w,e).c
return w.gaD(w)},
eS(d){var w=A.cX(d).a
if(C.b.A(w,new A.aHN())||new B.n(w,new A.aHO(),B.A(w).i("n<1>")).gt(0)>=9)return!1
return A.dd(w).length!==0||this.jX(d).a!=null},
cX(d){return this.jX(d).a},
jX(d){var w=this.pc(A.cX(d).a),v=w.a,u=w.b,t=v==null?null:v.a
return new B.d(t,u.length===0?null:u.toLowerCase())},
vc(d,e){var w=this.gj5().nx(d)
w=w==null?null:w.a
return w==null?this.jX(d+" "+e).a:w},
qR(d){var w,v=A.cX(d)
this.Ha(v)
w=v.a
w=B.a3(new B.n(w,new A.aHU(),B.A(w).i("n<1>")))
return w==null?null:w.z.a},
gXL(){var w,v=this,u=v.CW
if(u===$){w=new A.aHH(v).$0()
v.CW!==$&&B.aC()
v.CW=w
u=w}return u},
ga1Z(){var w,v,u=this.b
if(u.length===0)u=null
else{w=B.A(u).i("n<1>")
v=B.a3(new B.n(u,new A.aHP(),w))
w=v==null?B.a3(new B.n(u,new A.aHQ(),w)):v
u=w==null?C.b.gE(u):w}return u},
gb8Y(){var w=B.a3(J.bJ(this.gXL(),new A.aHJ()))
return w==null?null:w.b},
gSt(){var w=B.a3(J.bJ(this.gXL(),new A.aHV()))
w=w==null?null:w.b
if(w==null){w=this.b
w=B.a3(new B.n(w,new A.aHW(),B.A(w).i("n<1>")))}return w},
Ha(d){var w,v,u,t,s,r,q=this.b
if(q.length===0)return
for(w=J.a_(this.gXL());w.k();){v={}
u=w.gu()
v.a=v.b=null
t=v.b=u.a
v.a=u.b
s=B.f1(t)
u=B.b("^(?:cash|paypal|pay pal|savings account|checking|checking account|current account|credit card)$",!0,!1)
r=u.b.test(t)||C.b.A(q,new A.aHS(v))?B.b("(?<![^ ])(?:"+("(?:my |the |our |a )?"+s)+")(?![^ ])",!0,!1):B.b("(?<=(?:^| )(?:with|by|in|from|to|into|onto|on|via|using|through|out of|off|of|and|between|paid|was|is|it|not|both|all|them|actually|rather|then|,|\\.|!|@|^) (?:my |the |our |a )?)"+s+"(?= |$)",!0,!1)
d.bT(r,new A.aHT(v,d))}},
pc(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=B.A(d),h=new B.ek(new B.n(d,new A.aHK(),i.i("n<1>")),new A.aHL(),i.i("ek<1,i>")).a9(0," "),g=A.Gg(A.dd(d),d),f=A.uS(d),e=A.e07(f)
i=this.gj5()
w=i.H1(h)
if(w!=null)return new B.aO(w,g==null?e:A.cVl(g,w),j)
for(v=f.length,u=this.a,t=B.A(u).i("n<1>"),s=g==null,r=!s,q=0;q<f.length;f.length===v||(0,B.o)(f),++q){p=f[q]
o=B.a3(new B.n(u,new A.aHM(p),t))
if(o!=null)n=!r||g.c===p.c
else n=!1
if(n)return new B.aO(o,!r||f.length===1?"":A.cVl(g,o),j)}for(v=u.length,t=" "+h+" ",q=0;q<u.length;u.length===v||(0,B.o)(u),++q){o=u[q]
m=o.b.toLowerCase()
n=!1
if(!o.r)if(B.eo(m," ",0))n=B.eo(t," "+m+" ",0)
if(n){if(r){i=g.c
i=B.eo(m,i,0)}else i=!0
l=i?"":g.d
i=B.B(l,"_"," ")
return new B.aO(o,i.length===0?i:i[0].toUpperCase()+C.c.a7(i,1),j)}}if(s)return new B.aO(j,e,j)
k=i.a0S(g)
o=k.a
return new B.aO(o,A.cVl(g,o),k.b)}}
A.c7y.prototype={
dw(d,e){var w,v,u=this,t=$.dcI.h(0,d)
if(t==null){t=B.b(d,!1,!1)
$.dcI.m(0,d,t)}w=t.q(u.b)
if(w==null)return!1
e.$1(w)
t=C.c.dd(u.b,w.b.index,w.gbj()," , ")
v=B.b("\\s+",!1,!1)
u.b=B.B(t,v," ");++u.ch
return!0},
aIE(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0="^\\W*(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) paid (?:for )?(?:the |a )?",a1="\\b(?:my |the )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:other )?(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them)) and (?:i|me)\\b",a2=y.c,a3="[.,]+$"
e.dw("\\b(?:(?:which |it )?(?:was |were |is |are )?(?:normally|originally|usually|regularly)(?: (?:costs?|was|were|priced at))?|reduced from|marked down from|down from|instead of|list price|full price)(?: (?:the )?(?:normal|usual|original|regular))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c7A(e))
if(e.c==null)e.dw("([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:normally|originally|usually|full price|before)\\b",new A.c7B(e))
e.dw("\\b(?:it was )?buy (?:one|two|three|\\d) get (?:one|two|\\d) free(?: on)?",new A.c7C(e))
w=B.b("^[^\\d]*\\d.*(?:sale|make it|(?:got|bought) (?:it|them) for)",!1,!1)
v=e.b
if(w.b.test(v))e.dw("\\b(?:(?:it|is|was|but|now|and|got|i) )*(?:on sale (?:for|at)|(?:told|asked) (?:him|her|them) to make it|(?:got|bought) (?:it|them) for) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c7N(e))
e.dw("\\b(?:(?:with|got|get|at|and|for|on|had|minus|less|a|an|the|i|another|extra) )*(\\d{1,2}) ?(?:percent|%) (?:(?!(?:tip|tax|each|of)\\b)[a-z]+ ){0,2}?(?:off|discount|code|card|coupon|voucher|reduction|cheaper|less|reduced)(?: (?:with|for|on|of|from)(?: (?:it|that|the code|the app|the sale))?)?",new A.c7Y(e))
e.dw("\\b(?:(?:with|got|and|at|a|it was|was) )*(?:minus|less|discounted|reduced|discount(?: of)?|cut|knocked down)(?: by)? (\\d{1,2}) ?(?:percent|%)",new A.c88(e))
e.dw("\\b(?:(?:for|at|was|were|got|it) )*half (?:price|off)(?: (?:on|for))?",new A.c8j(e))
e.dw("\\b(?:(?:plus|with|and|a|gave|added|left|i) )*(\\d{1,2}) ?(?:percent|%) tip",new A.c8s(e))
e.dw("\\b(?:(?:with|at|for|got|and|a|one) )*((?:half|third|quarter|fifth)) off(?: (?:on|of))?",new A.c8t(e))
e.dw("\\b(?:i )?(?:paid )?two thirds(?: of(?: (?:it|that))?)?",new A.c8u(e))
w=B.b("\\d.*\\d",!1,!1)
v=e.b
if(w.b.test(v))e.dw("\\b(?:(?:and|plus|with|then|i|another|extra|a|added|gave|left|paid) )*(?:tipped(?: (?:him|her|them))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))|([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:for |of |in )?(?:the )?(?:tip|delivery(?: fee)?|shipping|postage|service(?: (?:charge|fee))?|booking fee|fees))",new A.c8v(e))
e.dw("\\b(?:and |but |so )?i only had (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: so)?",new A.c7D())
if(!e.dw("\\b(?:(?:with|used|using|had|have|got|and|minus|less|a|an|my|the|i|we|there was) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:in |of |worth of |(?:student|member|staff|family|loyalty) )?(?:gift card|voucher|coupon|discount|rebate|(?:store )?credit|promo code|credit note)(?!(?: (?:for|of|worth|saved me|took off|took|covered|paid|was))+ \\D?\\d)(?: (?:on|for|off|from|at)(?= ))?",new A.c7E(e)))if(!e.dw("\\b(?:(?:with|used|using|had|have|got|and|minus|less|a|an|my|the|i|we|there was) )*(?:gift card|voucher|coupon|discount|rebate|(?:store )?credit|promo code|credit note)(?: (?:for|of|over|worth|saved me|took off|took|covered|paid|was))* ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: off)?(?: (?:on|for|off|from)(?= ))?",new A.c7F(e)))e.dw("\\b(?:(?:with|got|and|minus|less|a|i|we|they|knocked|took) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:off|cheaper|knocked off|taken off|cash ?back)(?: (?:it|that|the price|with [a-z ]+))?",new A.c7G(e))
e.dw("\\b(?:and |my |the )*change from (?:a |the )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) was ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c7H(e))
e.dw("\\b(?:(?:and|i|got|with|had|received|they|gave|me|the|was) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:back|change|in change|as change)(?: from (?:them|the cashier))?(?= |,)",new A.c7I(e))
if(e.f==null)e.dw("\\b(?:(?:and|i|with|the|my) )*(?:got back|change(?: was| of)?) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c7J(e))
if(e.f!=null)if(!(e.dw("\\bfrom (?:the |a |my )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:note|bill))?(?: (?:that )?i gave(?: them)?)?(?: (?:at|for|in))?",new A.c7K(e))||e.dw("\\b(?:(?:and|i|we) )*(?:gave|paid with|handed(?: over)?|paid|put down)(?: (?:them|him|her|the cashier|the driver))?(?: with)?(?: a)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:note|bill))?(?: (?:for|at|on))?",new A.c7L(e))))return d
w=B.b("^[^\\d]*\\d.*(?:returned|(?:sent|brought|took) back)",!1,!1)
v=e.b
if(w.b.test(v))e.dw("\\b(?:(?:and|but|then|i|we) )*(?:returned|(?:sent|brought|took) back) (?:the |a |an |one |my |some )*[a-z]+(?: [a-z]+)? (?:for|worth|at) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c7M(e))
w=B.b("^[^\\d]*\\d",!1,!1)
v=e.b
if(w.b.test(v))e.dw("\\b(?:(?:and|but|then|i|we) )*(?:returned|sent|brought|took|gave) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: worth)? of (?:it|that)(?: back)?",new A.c7O(e))
e.dw("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?|ying)|is paying|cover(?:ed|s)|chipped in|takes|took|reimburse[sd]|gave|gives?|(?:is |are )?giving)(?: me)?(?: back)? (?:a |one )?((?:half|third|quarter|fifth))(?: (?:of (?:it|that)|back))*(?= |,)",new A.c7P(e))
e.dw("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?|ying)|cover(?:ed|s)?|reimburses?|reimbursed) (\\d{1,2}) ?(?:percent|%)(?: of (?:it|that))?",new A.c7Q(e))
e.dw("\\b(?:and |but )?i(?: only)? (?:paid|pay|cover|covered) (\\d{1,2}) ?(?:percent|%)(?: of (?:it|that))?",new A.c7R(e))
e.dw("\\b(?:and |but )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: of (?:it|that))? (?:was|is|were|are) for (?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?)[ ,]+(?:(?:and|but|who) )?(?:she |he |they )?(?:will )?(?:pa(?:id|ys?)|gave|gives?|owes?)(?: (?:me|it|that))*(?: back)?",new A.c7S(e))
u=B.b("\\b(?:there were )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of them\\b",!1,!1).q(e.b)
if(u!=null){e.dw("\\b(?:and |but )?(?:they )?each(?: of them)? (?:gave|paid|sent|gives|pays|owes?|owe) me (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: back)?",new A.c7T(e,u))
if(e.ax)e.dw("\\b(?:there were )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of them\\b",new A.c7U())}e.dw("\\b(?:and |but )?(?:my )?[a-z]+(?:'s|\u2019s) (?:half|share|part|third|portion) (?:is|was|came to|comes to) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c7V(e))
e.dw("\\b(?:and |but )?(?:my )?(?!(?:i|we|it|that|and)\\b)[a-z]+ and (?:my )?(?!(?:i|me|it)\\b)[a-z]+ (?:(?:both |each )(?:ow(?:e|ed)|gave|paid|pay|give|sent)(?: me)? (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:each|apiece|back))*|(?:ow(?:e|ed)|gave|paid|pay|give|sent) me (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:each|apiece))(?= |,)",new A.c7W(e))
w=B.b("^[^\\d]*\\d.*\\bsold\\b",!1,!1)
v=e.b
if(w.b.test(v))e.dw("\\b(?:and |but |then |i )*sold (?:one|a|the|my|two)(?: [a-z]+){0,3} for ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c7X(e))
for(t=0;t<3;++t)if(!e.dw("\\b(?:(?:and|but|with|then) )*(?:(my |our |the )?(?:other )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)|each)(?: of)? ?(?:my |other )?(?:(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them)) )?|(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) |(?<=, *)[a-z]+ and [a-z]+ (?:(?:each|both) )?)(?:(?:is|are|will|has|have|already|both|each|all|then) )*(?:pa(?:id|ys?|ying)|cover(?:ed|s|ing)?|g[ai]v(?:es?|ing)|sent|sends|chip(?:s|ped)? in|chipping in|ow(?:es?|ed)|puts? in|threw in|throws in|contribut(?:ed|es?)|venmoed|transferred|took(?: over)?|takes|got|had)(?: me)?(?: back)?(?: (?:for|her|his|their))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))((?: (?:back|each|apiece|of it|of that|himself|herself|themselves|towards it|for (?:it|that|his|hers|theirs|her|their part)|back to me|(?:in |by |on )?(?:cash|paypal|venmo)))*)(?= |,)",new A.c7Z(e)))break
e.dw("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?)|cover(?:ed|s)?|g[ao]t|takes|took) the (?:rest|other half|remainder|difference)",new A.c8_())
e.dw("\\b(?:and |but )?(?:my )?(?!i\\b)[a-z]+ the rest(?= |,)",new A.c80())
e.dw("\\b(?:and |but )?(?:the rest|the other half) (?:is|was|are|were)? ?(?:paid by|covered by|on|for|from)? ?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?)$",new A.c81())
w=B.b(a0,!1,!1)
v=e.b
if(w.b.test(v))if(e.dw("\\b(?:and |but |so )?i (?:gave|paid|sent|owe) (?:her|him|them)(?: back)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: back)?",new A.c82(e)))e.dw(a0,new A.c83())
e.dw("\\b(?:i )?(?:only )?(?:paid|owe|covered) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) of (?:the |a |that )(?=[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c84(e))
if(!e.dw("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?\\bmy (?:own )?(?:share|part|portion|bit|cut|half|third|quarter|fifth)(?: of (?:it|that|the (?:bill|total)))?(?: (?:is|was|came to|comes to|of|only|just|about))* ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c85(e)))if(!e.dw("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:of (?:it|that|them) )?(?:(?:is|was|were|are) )?(?:mine|for me|my (?:share|part|half|portion|bit|cut))\\b",new A.c86(e)))if(!e.dw("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?\\bi(?:'m| am)? (?:(?:only|just|then|actually) )*(?:ow(?:ed?|ing)|pay(?:ing)?|paid|cover(?:ed|ing)?|put in|chipped in|contributed|had to pay)(?: (?:only|just))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:of (?:it|that)|for (?:it|mine)|towards it|for my (?:part|share)))?(?= ,|,| of the| $)",new A.c87(e)))e.dw("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:each|apiece|a head|per head|a person|per person|for each(?: of us)?)\\b",new A.c89(e))
if(e.d==null){w=B.b("\\b(?:dutch|split|own)\\b",!1,!1)
v=e.b
w=w.b.test(v)}else w=!1
if(w)e.dw("\\bmy (?:own )?(?!share|part|half)[a-z]+ (?:was |is )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?= |,)",new A.c8a(e))
if(e.d==null)e.dw("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?(?:\\b(?:i(?:'m| am)? (?:(?:only|just) )*(?:pa(?:id|y|ying)|cover(?:ed|ing)?|ow(?:e|ed)|had) )?(?:my |a |one |the |only )*(?<!(?:every|each|per|the|1) )((?:half|third|quarter|fifth))(?! (?:an?|past|hour|price|time|day|one|month|week|pounds?|kilos?|liters?|dozen|bottle|groceries)\\b)(?: (?:of (?:it|that)|(?:is|was) mine|each|for me|is me|was me|of (?:the|that|a|this|our)(?= )))?(?= |,)|\\bwent halves(?: on)?)",new A.c8b(e))
e.dw(a1,new A.c8c(e))
e.dw("(?:^|,)[ ,]*(?:my )?(?!i\\b)[a-z]+,? (?:my )?[a-z]+,? and i(?= (?:split|shared?|halved|are s))",new A.c8d(e))
e.dw("\\b(?:split |shared )?(?:between|among) (?!(?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\b)((?:(?:me|us|my|[a-z]+),? (?:and )?){2,5})(?= ,|$)",new A.c8e(e))
e.dw("\\b(?:and |but )?(?:(?:just|only) my (?:share|part|half)|i (?:only |just )?paid for (?:me|myself)(?: only)?|(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:already )?(?:paid|pays|will pay|gave|sent)(?: me)?(?: back)? (?:hers|his|theirs|(?:his|her|their) (?:share|part|half)))(?= |,)",new A.c8f(e))
for(w=["\\b(?:for |by |between |among |with )?(?:the |all )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of us(?: (?:went|were there|shared(?: it)?|split(?: it)?|had|ate|got))?","\\b(?:split|divided?|shared?)?(?: it| that)?(?: (?:evenly|equally))? ?(?:between|among|by|across|into) (?:the )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?! and)(?: (?:ways|parts|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))))?\\b","\\b(?:split|divided?|shared?)?(?: it| that)? ?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))[ -]ways?\\b","\\b(?:and )?(?:we were|there were|we are) ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?: (?:people|persons|there))?(?: (?:at|for)(?= ))?"],v=w.length,s=0;s<v;++s)if(e.dw(w[s],new A.c8g(e)))break
e.dw("\\b(?:(?:and|we|i|i'm|we're|are|will|were|was|went|go|going|together|it|that) )*(?:split(?:ting)?|shar(?:ed?|ing)|halved?|halving|divided?|dutch|fifty fifty|50 50|50/50|in half|halves|went in(?= on)|going in|together(?= with))\\b(?: (?:it|that|the bill|the cost|this|on(?= )))?(?: (?:evenly|equally|fairly|in half|down the middle|fifty fifty|50 50|50/50))?",new A.c8h(e))
w=e.CW
if(w!=null&&e.z>2){e.x=e.x+w*(e.z-2)
e.z=0
e.as=!0}e.dw("(?:^|,|(?<=\\d ))[ ,]*((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:players|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))(?:,? (?:equal shares|equally|each the same)))(?= |,)",new A.c8i(e))
if(e.Q){e.dw("\\bfor ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?: (?:people|persons))?(?= (?:was|is|came|cost)|,| ,)",new A.c8k(e))
if(!e.dw("\\b(?:with|between) (?:my |the |our )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:other |of my )?(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))",new A.c8l(e)))if(!e.dw("\\b(?:with|between) (?:me,? )?(?:my )?(?!(?:paypal|card|cash|credit|debit|a|an|the)\\b)[a-z]+(?:,? (?:and )?(?:my |me\\b)?(?!(?:paypal|card|cash)\\b)[a-z]*)?(?= ,|,| $| the | a | an )",new A.c8m(e)))if(!e.dw(a1,new A.c8n(e)))if(!e.dw("(?:^|,)[ ,]*(?:my )?[a-z]+ and (?:i|me)\\b",new A.c8o(e)))e.dw("(?:^|,)[ ,]*(?:my )?[a-z]+,? (?:my )?[a-z]+,? and (?:i|me)\\b",new A.c8p(e))
if(e.z===0&&!e.as)e.z=2}if(e.ch===0)return d
w=!1
if(e.y<1)if(e.c==null)if(!e.as){w=$.dJb()
w=w.b.test(e.a)}if(w)return d
if(e.as||e.d!=null)e.dw("\\bfor (?:the )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)|both)(?: of us| people)?(?= |,)",new A.c8q())
w=B.b(a2,!1,!1).b9(0,e.b)
r=B.x(w,B.F(w).i("w.E"))
if(r.length<=1){w=B.b("\\d ?(?:percent|%)",!1,!1)
v=e.b
w=w.b.test(v)}else w=!0
if(w)return d
w=e.b
v=B.b(a2,!1,!1)
w=B.B(w,v," ")
v=$.dJ4()
w=B.B(w,v," ")
v=B.b("[^a-z&\\x27\u2019 -]",!1,!1)
w=B.B(w,v," ")
v=B.b("\\s+",!1,!1)
q=C.c.U(B.B(w,v," "))
if(q.length===0||q.split(" ").length>5)return d
p=A.dd(A.cX(q).a)
if(p.length===0||new B.n(p,new A.c8r(),B.A(p).i("n<1>")).gt(0)>1)return d
if(e.at){w=B.b("^\\W*(?:\\d+ |two |three |four )?[a-z ]+? (?:at |for )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)) (?:each|apiece)",!1,!1)
w=w.b.test(e.a.toLowerCase())&&r.length!==0}else w=!1
if(w)return d
if(r.length===0)o=C.n
else{w=B.c([],x.s)
for(v=[C.c.P(e.b,0,C.b.gT(r).b.index),C.c.a7(e.b,C.b.gT(r).gbj())],n=v.length,s=0;s<n;++s){m=B.a3(A.dd(A.cX(v[s]).a))
m=m==null?d:B.a3(m.e.a)
if(m!=null)w.push(m)}o=w}if(o.length>1&&o[0]!==o[1])return d
w=new A.c8w(q)
l=!1
if(r.length!==0){v=B.b("[a-z]",!1,!1)
n=C.b.gT(r).b[0]
n.toString
if(v.b.test(n)){v=C.b.gT(r).b[0]
v.toString
v=C.h.S(A.br(C.c.F(v,B.b(a3,!1,!1),"")),100)===0
l=v}}if(r.length===0)k=d
else if(l){v=C.b.gT(r).b[0]
v.toString
v=A.br(C.c.F(v,B.b(a3,!1,!1),""))
k=v}else{v=C.b.gT(r).b[0]
v.toString
v=w.$1(A.br(C.c.F(v,B.b(a3,!1,!1),"")))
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
if(v)if(Math.abs(h-k)<0.005)if(!e.ay)w=e.f==null||B.b(a2,!1,!1).b9(0,e.a).gt(0)<2
if(w)return d
f=h>=70&&h<=250?C.c.F(q,B.b("^(?:pair )?boots$",!1,!1),"pair of boots"):q
return f+" "+C.h.ao(h,2)}}
A.OC.prototype={
b_0(d,e,f,g){var w,v,u,t,s,r=null,q=B.aB(e),p=!0
if(q!=null)if(q.e)p=q.x!=null&&q.w!=null||q.z!=null
if(p)return r
w=$.djx().q(f)
p=!0
if(w!=null)if(A.d6Y(q.c)){p=w.b[2]
p.toString
p=A.d6Y(p)}if(p)return r
p=w.b
v=p[1]
v.toString
u=d.aU(e,v,g)
v=u.a
t=B.aB(v)
if((t==null?r:t.z)==null)return r
p=p[2]
p.toString
s=this.Lr(d,v,p,g)
p=B.bx(u.c,x.a)
p.C(0,s.c)
return new B.I(s.a,s.b,p)},
b4Z(d,e,f){var w,v,u,t,s,r,q=this
if(q.d5.length===0){w=$.l7()
v=q.aT
w=w.b.test(v)||J.aD(e.b)!==1}else w=!0
if(w)return!1
w=B.b("^\\W*[a-z]",!1,!1)
if(!w.b.test(f))return!1
u=A.cX(q.aT).a
t=A.cX(f).a
w=!0
if(C.b.A(A.dd(u),new A.aIV()))if(C.b.A(A.dd(t),new A.aIW())){w=B.x(u,x.F)
C.b.C(w,t)
w=C.b.A(A.dd(w),new A.aIX(u))}if(w)return!1
s=d.eS(q.aT)?d.cX(q.aT):null
r=J.ur(e.b)
w=!1
if(s!=null){v=r.b
if(v!=null)if(r.c.length!==0)w=!(r.x!=null&&r.w!=null)&&s!==v}return w},
eO(){var w=this,v=A.a7l()
v.K_(w)
v.eo=w.eo
v.jP=w.jP
v.hi=w.hi
v.jQ=w.jQ
v.nh=w.nh
v.th=w.th
return v},
K_(d){var w,v,u,t,s=this
s.by=d.by
s.e7=d.e7
s.OZ=d.OZ
s.hy=d.hy
s.fn=d.fn
s.ei=d.ei
s.mB=d.mB
s.kM=d.kM
w=B.x(d.ia,x.S)
s.ia=w
s.kN=d.kN
s.j1=d.j1
s.lq=d.lq
s.lP=d.lP
s.vt=d.vt
s.oo=d.oo
s.lQ=d.lQ
s.ni=d.ni
s.j2=d.j2
s.nj=d.nj
s.op=d.op
s.lR=d.lR
s.ib=d.ib
s.hY=d.hY
s.no=d.no
s.e6=d.e6
s.bz=d.bz
s.dI=d.dI
s.nm=d.nm
s.nn=d.nn
s.iR=d.iR
s.jR=d.jR
s.nl=d.nl
s.oq=d.oq
s.nk=d.nk
s.mC=d.mC
s.lS=d.lS
s.bL=d.bL
w=B.c([],x.R)
for(v=d.fC,u=v.length,t=0;t<v.length;v.length===u||(0,B.o)(v),++t)w.push(v[t].aS())
s.fC=w
w=B.x(d.dG,x.N)
s.dG=w
s.fB=d.fB
s.em=d.em
s.i7=d.i7
s.d7=d.d7
s.d1=d.d1
s.Bx=d.Bx
s.By=d.By
s.aT=d.aT
s.d5=d.d5
s.en=d.en
s.i9=d.i9
s.i8=d.i8
s.jC=d.jC},
ajE(d){var w,v,u,t=this
if(t.th==null||t.jQ.length===0||t.eo.length===0)return!1
w=t.jQ+" "+t.eo
if(w.length+d.length>160)return!1
if(A.bZr(w,d))return!0
v=$.l7()
u=t.jQ
v=v.b
if(v.test(u)){u=t.eo
v=v.test(u+" "+d)}else v=!1
if(v)return!1
return A.cYn(w,d,t.nh.length===0)},
dD(d,e,f,g){var w,v,u,t,s=this.aT8(d,e,f,g),r=C.c.U(this.OZ+" "+f),q=B.c([],x.R)
for(w=J.a_(s.a);w.k();){v=w.gu()
if(v.e&&v.fr.length===0)q.push(v)}for(w=q.length,v=w===1,u=0;u<w;++u){t=q[u]
t.fr=t.a>0||v?r:" "}if(w===0){q=s.c
q=q.ga2(q)}else q=!1
this.OZ=q?r:""
return s},
Hn(d,e,f){return this.dD(d,e,f,null)},
aT8(a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=$.djN().q(a3)
if(a0==null)w=d
else{a0=a0.b[1]
w=a0==null?d:a0.toLowerCase()}if(w!=null){a0=B.H(x.a)
for(v=J.a_(a2);v.k();){u=v.gu()
t=!1
if(u.e)if(u.y==null){t=u.as
t=(t==null?d:t.toLowerCase())===w}if(t)a0.D(0,u)}if(a0.a!==0){for(v=B.c1(a0,a0.r,a0.$ti.c),u=v.$ti.c;v.k();){t=v.d
if(t==null)t=u.a(t)
t.y=t.as
t.b=t.as=null
t.f=!1}return new B.I(a2,C.j,a0)}}s=A.e_X(a3)
a0=x.R
v=B.c([],a0)
for(u=J.aX(a2),t=u.gI(a2);t.k();){r=t.gu()
if(r.e&&r.a!==0)v.push(r)}if(s!=null&&v.length!==0){q=s.a?v:B.c([C.b.gG(v)],a0)
for(a0=q.length,v=s.b,p=0;p<q.length;q.length===a0||(0,B.o)(q),++p){o=q[p]
n=E.wR(v)
u=o.ch=n.a
if(!n.b)o.f=!0
m=Math.abs(o.a)
if(m<1e4)if(!C.e9.ab(u)){u=C.be.h(0,u)
u=C.bP.j(0,u==null?"":u)}else u=!0
else u=!1
if(u){u=Math.abs(m*100)
o.a=o.a<0?-u:u}}return new B.I(a2,C.j,B.bx(q,x.a))}if(e.e7.length!==0){v=$.ax_()
if(v.b.test(a3))return new B.I(a2,C.j,B.H(x.a))
l=A.e7T(e.e7,a3)
e.e7=""
if(l!=null){v=$.l7()
if(!v.b.test(l)){e.e7=l
return new B.I(a2,C.j,B.H(x.a))}a3=l}}if(A.e7U(a3,B.aB(a2))){e.e7=a3
return new B.I(a2,C.j,B.H(x.a))}k=A.e_Y(a3)
a0=B.c([],a0)
for(v=u.gI(a2);v.k();)a0.push(v.gu().aS())
v=k==null
j=v?d:k.a
if(j==null)j=a3
i=$.dD4().q(j)
t=!1
if(u.gaD(a2))if(i!=null){r=i.b
if(r[1].length!==0||C.c.j(r[2].toLowerCase()," and ")){t=r[2]
r=t
r.toString
t=C.c.j(r," ")&&$.F3().ab(t.toLowerCase())}}if(t)j="then "+B.e(i.b[2])
if(u.gaD(a2)){u=$.dD3()
u=u.b.test(j)}else u=!1
if(u)return new B.I(a2,C.j,B.H(x.a))
h=B.aB(a2)
$.cYg=A.dc8(h)
$.dca=h!=null&&h.e&&h.a>0
g=A.e7V(j)
if(g!=null&&e.aUI(a1,a2,j,g,a4))j="make it "+g
f=e.ahA(a1,a2,j,a4)
if(f==null)f=e.DK(a1,a2,j,a4)
if(!v)k.Q1(a0,f.a)
A.e_W(a0,f)
return f},
aUI(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n=this,m=B.aB(e),l=!0
if(m!=null)if(m.e)if(!(m.x!=null&&m.w!=null))if(!n.kN){l=$.l7()
w=n.eo
if(!l.b.test(w)){l=n.eo
w=B.b("\\d",!1,!1)
l=!(!w.b.test(l)&&A.dcc(l))}else l=!1}if(l)return!1
v=A.br(g)*100
u=Math.abs(m.a)
if(v*3<u||v>u*3)return!1
l=J.aX(e)
t=l.cc(e,0,new A.aIx(),x.S)
if(l.gt(e)>1&&Math.abs(v-t)<t*0.03)return!1
s=n.eO()
w=B.c([],x.R)
for(r=l.gI(e);r.k();)w.push(r.gu().aS())
q=s.ahA(d,w,f,h)
if(q==null)q=s.DK(d,w,f,h)
r=q.b
p=J.am(r)
if(p.ga2(r)){o=q.c
o=o.gt(o)===1}else o=!1
if(o){r=q.c
return r.gT(0)===C.b.gG(w)&&Math.abs(r.gT(0).a)===C.h.a4(v)&&r.gT(0).c!==m.c&&J.aD(q.a)===l.gt(e)}return p.gt(r)===1&&q.c.aJ(0,new A.aIy(w))&&J.aD(q.a)===l.gt(e)+1},
ahA(d,e,f,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=!0
if(d instanceof A.Gm){w=J.am(e)
if(!w.ga2(e))if(w.gG(e).e)if(!i.kN)if(i.ia.length===0)if(!(w.gG(e).c.length===0&&w.gG(e).b==null))if(!w.gG(e).Q)if(!C.b.A($.d35(),new A.aIA(f))){w=$.d30()
if(!w.b.test(f)){w=$.d32()
if(!w.b.test(f)){w=$.d38()
if(!w.b.test(f)){w=$.d36()
if(!w.b.test(f)){w=$.djC()
if(!w.b.test(f)){w=$.d0p()
w=!w.b.test(f)}else w=!1
if(!w){w=$.l7()
v=i.eo
w=w.b
u=!1
if(!w.test(v)){v=$.dju()
t=i.eo
if(!v.b.test(t)){v=$.djv()
u=i.eo
v=!v.b.test(u)}else v=u}else v=u
if(!v)if(!A.cYn(i.eo,f,i.jP.length===0))if(!i.ajE(f)){if(!w.test(f)){w=$.cSW()
w=!w.b.test(f)}else w=!1
if(!w){g=$.djE()
w=C.c.F(C.c.F(C.c.F(C.c.F(C.c.F(C.c.F(C.c.F(C.c.F(A.E6(f),$.dje(),""),$.djh(),""),$.djP(),""),$.cSV(),"bill "),$.djl(),""),$.djO()," "),$.djm(),""),$.djj(),"")
g=g.b.test(w)}}}}}}}}}if(g)return h
g=i.eO()
w=x.R
v=B.c([],w)
for(u=J.aX(e),t=u.gI(e);t.k();)v.push(t.gu().aS())
s=g.DK(d,v,f,a0)
r=u.aJ(e,new A.aIB(s))
q=C.c.U(A.E6(f))!==C.c.U(f)
p=J.aD(s.a)-u.gt(e)
g=!1
if(r)if(p>0)g=!(q&&p>1)
if(g)return h
o=A.a7l()
n=o.DK(d,C.j,C.c.F(f,$.d0n(),""),a0).a
g=J.am(n)
if(g.gt(n)!==1)return h
m=g.gT(n)
l=B.ef(B.c(m.c.toLowerCase().split(" "),x.s),x.N)
g=$.d0p()
k=g.b.test(f)
g=!1
if(r)if(p===0){g=$.l7()
g=!g.b.test(f)||A.dd(A.cX(f).a).length===0}if(g)return h
if(m.a>0){g=$.djQ()
j=g.b.test(f)}else j=!1
g=m.c
if(g.length===0){if(!j)v=(k||q)&&m.b!=null
else v=!0
v=!v}else v=!1
t=!0
if(!v){v=m.a
if(v!==0)if(!(m.x!=null&&m.w!=null))if(!m.at){t=!1
if(m.b==null)if(v<0){v=$.d0u()
if(v.b.test(g)){g=$.cSV()
g=!g.b.test(f)}else g=!1
if(!g)if(A.dd(A.cX(f).a).length===0){g=$.cSV()
if(!g.b.test(f)){g=$.dj5()
g=!g.b.test(f)}else g=t}else g=t
else g=!0}else g=t
else g=t
g=g||u.A(e,new A.aIC(l))}else g=t
else g=t
else g=t}else g=t
if(g)return h
i.K_(o)
i.eo=f
i.hi=null
g=B.x(e,x.a)
g.push(m)
return new B.I(g,B.c([m],w),F.aM)},
DK(a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1={}
a1.a=a4
w=d.eo
v=d.hi
u=v!=null
t=!1
if(u)if(A.cYn(w,a4,d.jP.length===0)){if(d.th!=null){s=d.jQ
s=s.length!==0&&A.bZr(s+" "+w,a4)&&!A.bZr(w,a4)}else s=!1
s=!s
t=s}if(u)u=t||d.ajE(a4)
else u=!1
if(u){r=d.jP
if(!t){w=d.jQ+" "+w
u=d.th
u.toString
r=d.nh
v=u}d.th=null
u=x.R
s=B.c([],u)
for(q=r.length,p=0;p<r.length;r.length===q||(0,B.o)(r),++p)s.push(r[p].aS())
d.K_(v)
d.hi=null
o=d.DK(a2,s,w+" "+A.dco(a3,a1.a),a5)
s=B.c([],u)
for(q=J.a_(o.a),n=J.am(a3);q.k();){m=q.gu()
l=B.a3(n.aW(a3,new A.aIb(m)))
s.push(l==null?m:l)}u=B.c([],u)
for(q=s.length,p=0;p<s.length;s.length===q||(0,B.o)(s),++p){k=s[p]
if(!n.j(a3,k))u.push(k)}return new B.I(s,u,F.aM)}d.th=d.hi
d.jQ=w
d.nh=d.jP
u=A.a7l()
u.K_(d)
d.hi=u
d.i9=w
d.eo=a4
u=x.R
s=B.c([],u)
for(q=J.aX(a3),n=q.gI(a3);n.k();)s.push(n.gu().aS())
d.jP=s
if(q.gaD(a3)){s=$.dI2()
n=a1.a
s=s.b.test(n)}else s=!1
n=!0
if(!s)if(!C.b.A($.d35(),new A.aIc(a1)))s=q.gaD(a3)&&A.e89(a3,a1.a)
else s=n
else s=n
if(s)return new B.I(a3,C.j,B.H(x.a))
s=$.djH()
if(s.b.test(w)){s=$.dji()
n=a1.a
s=s.b.test(n)}else s=!1
if(s)return new B.I(a3,C.j,B.H(x.a))
a1.a=C.c.v(a1.a,$.d0v(),new A.aId())
s=!1
if(q.gaD(a3)){n=$.d33()
m=q.gG(a3).c
if(!n.b.test(m)){s=$.djr()
n=a1.a
s=s.b.test(n)}}if(s)a1.a="and "+a1.a
a4=C.c.v(C.c.v(C.c.F(C.c.F(C.c.F(a1.a,$.dI7(),""),$.dHT(),""),$.dIu(),"two times "),$.dIm(),new A.aIe()),$.dH1(),new A.aIf())
a1.a=a4
s=$.d36().q(a4)
j=s==null?a0:s.b[1]
s=B.aB(a3)
i=s==null?a0:Math.abs(s.a)
if(i==null)i=0
if(j!=null&&A.br(j)*200>i&&A.br(j)*100<i)a1.a="make it "+j
a4=A.dco(a3,A.E6(a1.a))
a1.a=a4
h=C.c.F(a4,$.d3f(),"")
if(h.length===0&&q.gaD(a3))return new B.I(a3,C.j,B.H(x.a))
s=$.l7()
if(s.b.test(h))a1.a=h
if(q.ga2(a3)){s=$.dD8().q(a1.a)
s=s==null?a0:s.b[1]
d.i8=s==null?d.i8:s}else{s=$.dDN()
n=a1.a
if(s.b.test(n))d.i8=""}s=a1.a
g=$.dF2().q(s)
k=B.aB(a3)
s=!1
if(g!=null)if(k!=null)if(k.e){s=g.b
n=s[1]
n.toString
n=A.dcl(n)
s=s[2]
s.toString
s=C.h.a4((n-A.br(s))*100)===Math.abs(k.a)}if(s)return new B.I(a3,C.j,B.H(x.a))
f=d.jC
o=A.e8l(d,a2,a3,a1.a,a5)
if(o==null){u=B.c([],u)
for(s=q.gI(a3);s.k();)u.push(s.gu().aS())
o=d.Mr(a2,a3,d.bR,a5)
A.e8m(d,a2,u,o,d.bR)}if(d.jC===f)d.jC=0
if(d.i8.length!==0&&J.dg(o.b)){u=B.a3(a2.aU(C.j,"lunch 1 on "+d.i8,a5).b)
e=u==null?a0:u.d
for(u=J.a_(o.b),s=e!=null;u.k();){q=u.gu()
if(s&&q.z==null)q.d=e}}return o},
Mr(b8,b9,c0,c1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=J.am(b9),b6=b5.gt(b9),b7=b4.mB
b4.mB=null
if(b7!=null&&b7.a>=b6)b7=null
w=b4.kM
if(w!=null)w=w>=b6||C.b.A(b4.ia,new A.aIE(b6,b9))
else w=!1
if(w){b4.kM=null
b4.ia=B.c([],x.t)
b4.kN=!1}v=new A.aIR(b4,b9)
if(b6>1){w=$.djy()
w=w.b.test(c0)}else w=!1
if(w){u=b8.aU(b9,"put them together",c1)
b4.aT=""
return u}t=$.djf().q(c0)
w=b7!=null
if(w&&t!=null&&C.c.j(b7.c.toLowerCase(),"half")){switch(t.b[1].toLowerCase()){case"third":w=3
break
case"quarter":w=4
break
default:w=2
break}s=b5.h(b9,b7.a)
b5=b7.b
s.bq(b5-C.h.a4(b5/w))
b4.mB=b7
return v.$1(B.aG([s],x.a))}r=$.dj6().q(c0)
q=!1
if(r!=null){p=$.cSX()
o=b4.bL
if(!p.b.test(o)){p=r.b[2]
if(!C.c.aa(p.toLowerCase(),"and")){q=p
q.toString
q=!C.b.A(A.dd(A.cX(q).a),new A.aIF())&&b5.A(b9,new A.aIG())}}}if(q){b5=r.b
n=b4.Mr(b8,b9,B.e(b5[1])+" of that was "+B.e(b5[2]),c1)
if(b4.kM!=null){m=b4.Mr(b8,n.a,"the rest was "+B.e(b5[3]),c1)
b5=B.bx(n.c,x.a)
b5.C(0,m.c)
return new B.I(m.a,n.b,b5)}return n}if(w){l=b7.a
k=b7.b
j=b7.c
s=b5.h(b9,l)
w=$.cSY()
if(w.b.test(c0)){s.bq(k)
s.go=0
return v.$1(B.aG([s],x.a))}i=$.d0t().q(c0)
h=B.b("[$\xa3\u20ac]?\\d[\\d.,]*|\\b(?:two|three|four|five|six|seven|eight|nine|ten)\\b",!1,!1).q(j)
if(i!=null&&h!=null){g=new A.aIS()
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
p=h.gbj()
q=q[1]
q.toString
e=C.c.dd(j,w.index,p,q)
for(w=b5.gI(b9);w.k();){q=w.gu()
q.dy=q===s}u=b8.aU(b9,e,c1)
for(w=b5.gI(b9);w.k();)w.gu().dy=!1
if(J.dp(u.b)){w=u.c
w=w.gt(w)===1}else w=!1
if(w){b4.mB=new B.aO(l,k,e)
return v.$1(B.aG([s],x.a))}}}}f=b4.kM
w=f!=null
if(w){s=b5.h(b9,f)
if(b4.ia.length!==0){q=$.cSY()
q=q.b.test(c0)}else q=!1
if(q){t=b5.h(b9,C.b.nE(b4.ia))
s.bq(Math.abs(s.a)+Math.abs(t.a))
t.db=null
t.db=t.aS()
t.e=!1
return v.$1(B.aG([s,t],x.a))}d=$.djF().q(c0)
if(d!=null){b5=d.b
w=b5[1]
w.toString
a0=b8.jX(w)
a1=a0.a
a2=a0.b
w=a1!=null
if(w&&a1===s.b)return v.$1(B.H(x.a))
s.db=null
s.db=s.aS()
s.as=s.y=null
if(a2==null){b5=b5[1]
b5.toString}else b5=a2
s.c=A.lc(b5)
if(w)s.fw(a1)
else s.b=null
return v.$1(B.aG([s],x.a))}a3=$.djs().q(c0)
if(a3!=null){q=b4.ia
a4=B.a3(new B.ar(q,new A.aIJ(b9),B.A(q).i("ar<1,aM>")).mW(0,new A.aIK(a3)))
if(a4!=null){a4.db=null
a4.db=a4.aS()
a4.e=!1
return v.$1(B.aG([a4],x.a))}}q=$.d0r()
if(q.b.test(c0)&&b4.ia.length!==0){q=A.cX(c0).a
p=B.A(q).i("n<1>")
a5=B.x(new B.n(q,new A.aIL(),p),p.i("w.E"))
if(a5.length!==1)a6=0
else{q=b4.ia
if(C.b.gT(a5).f)p=C.b.gT(a5).d
else{p=C.b.gT(a5).e
p=(p==null?0:p)*100}a6=C.b.cc(q,p,new A.aIM(b9),x.S)}if(a6>0){s.db=null
s.db=s.aS()
s.bq(a6)
return v.$1(B.aG([s],x.a))}}q=$.cSX()
if(q.b.test(c0)){q=$.l7()
q=q.b.test(c0)}else q=!1
if(q)for(q=b5.gI(b9);q.k();){p=q.gu()
p.dy=p===s}}a7=b5.hN(b9,new A.aIN())
if(a7>=0){q=$.djI()
q=q.b.test(c0)}else q=!1
if(q){b4.kM=a7
b4.ia=B.c([],x.t)
b4.kN=!0
return v.$1(B.H(x.a))}q=x.t
p=B.c([],q)
for(b5=b5.gI(b9);b5.k();)p.push(Math.abs(b5.gu().a))
u=b4.aOU(b8,b9,c0,c1)
a8=new A.aID(u)
b5=B.c([],q)
o=u.a
a9=J.am(o)
l=0
for(;;){if(!(l<b6&&l<a9.gt(o)))break
if(!J.q(a8.$1(l),p[l]))b5.push(l);++l}b0=B.c([],q)
for(b1=u.b,b2=J.am(b1),l=0;l<a9.gt(o);++l)if(b2.j(b1,a9.h(o,l)))b0.push(l)
b3=C.b.A(A.cX(c0).a,new A.aIO())
if(b4.kN&&w){b2=!1
if(b0.length===1)if(C.b.gT(b0)>=b6)if(b5.length===0){b2=a9.h(o,C.b.gT(b0))
b2=!(b2.x!=null&&b2.w!=null)&&a8.$1(C.b.gT(b0))<a8.$1(f)&&!C.b.A(A.dd(A.cX(c0).a),new A.aIP())}if(b2){a9.h(o,f).bq(a8.$1(f)-a8.$1(C.b.gT(b0)))
C.b.D(b4.ia,C.b.gT(b0))
b5=B.bx(u.c,x.a)
b5.D(0,a9.h(o,f))
return new B.I(o,b1,b5)}if(b3&&b0.length!==0)b4.kN=!1}if(w&&b0.length===0&&b5.length===1){l=C.b.gT(b5)
if(C.b.j(b4.ia,l)&&a9.h(o,l).e){a6=a8.$1(f)+p[l]-a8.$1(l)
if(a6>0)a9.h(o,f).bq(a6)
b5=B.bx(u.c,x.a)
b5.D(0,a9.h(o,f))
return new B.I(o,b1,b5)}if(l===f){w=$.d0r()
w=w.b.test(c0)}else w=!1
if(w){a6=C.b.cc(b4.ia,a8.$1(l),new A.aIQ(a8),x.S)
if(a6>0)a9.h(o,l).bq(a6)
return u}}w=$.cSX()
if(w.b.test(c0)&&b0.length!==0)if(b5.length===1&&p[C.b.gT(b5)]-a8.$1(C.b.gT(b5))===C.b.cc(b0,0,new A.aIH(a8),x.S)){if(b4.kM!==C.b.gT(b5))b4.ia=B.c([],q)
b4.kM=C.b.gT(b5)
w=B.x(b4.ia,x.S)
C.b.C(w,b0)
b4.ia=w}else if(b5.length===0&&b0.length>1){b4.kM=C.b.gE(b0)
w=x.S
q=b4.ia=B.ba(b0,1,null,w).dB(0)
a6=B.ba(q,1,null,B.A(q).c).cc(0,a8.$1(C.b.gE(b0)),new A.aII(a8),w)
w=$.djw()
if(w.b.test(c0)&&a6>0)a9.h(o,C.b.gE(b0)).bq(a6)}w=!b3
if(w){q=B.b("\\bhalf\\b",!1,!1)
q=q.b.test(c0)}else q=!0
b1=!1
if(q)if(b0.length===0)if(b5.length===1)if(a9.h(o,C.b.gT(b5)).e){q=$.dj7()
w=q.b.test(c0)||w}else w=b1
else w=b1
else w=b1
else w=b1
if(w)b4.mB=new B.aO(C.b.gT(b5),p[C.b.gT(b5)],c0)
return u},
aOU(a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=$.d0o()
if(!a0.b.test(a3)){a0=!1
if(J.dg(a2)){w=$.l7()
if(!w.b.test(a3))if(!C.c.j(a3.toLowerCase(),"categor")){a0=$.dj9()
a0=a0.b.test(a3)}}}else a0=!0
if(a0)return new B.I(a2,C.j,B.H(x.a))
a0=x.R
w=B.c([],a0)
for(v=J.aX(a2),u=v.gI(a2);u.k();)w.push(u.gu().aS())
if(d.bL.length!==0&&v.gaD(a2)&&d.en.length!==v.gt(a2)&&d.fC.length===v.gt(a2)&&B.bi(a2,0,x.a).aJ(0,new A.aHZ(d))){d.aT=d.bL
d.en=d.d5=w}t=$.djA().q(a3)
if(t!=null&&C.c.U(d.bL).toLowerCase()===t.b[2].toLowerCase()&&d.fC.length===v.gt(a2)&&v.gt(a2)>1){for(a0=B.bi(a2,0,x.a),w=J.a_(a0.a),a0=a0.b,v=new B.bO(w,a0);v.k();){u=v.c
u=u>=0?new B.d(a0+u,w.gu()):B.a4(B.aW())
u.b.d=d.fC[u.a].d}d.aT=d.bL=""
a0=t.b
return d.Lr(a1,a2,B.e(a0[1])+" was "+B.e(a0[2]),a4)}u=$.djD()
if(u.b.test(a3)){u=B.b("\\d\\W*$",!0,!1)
s=d.bL
u=u.b.test(s)}else u=!1
if(u){r=d.bL+" "+a3
w=B.c([],a0)
for(u=d.fC,s=u.length,q=0;q<u.length;u.length===s||(0,B.o)(u),++q)w.push(u[q].aS())
p=a1.aU(w,r,a4)
w=B.c([],a0)
for(u=J.a_(p.a);u.k();){s=u.gu()
o=B.a3(v.aW(a2,new A.aI_(s)))
w.push(o==null?s:o)}d.bL=r
d.aT=""
a0=B.c([],a0)
for(u=w.length,q=0;q<w.length;w.length===u||(0,B.o)(w),++q){n=w[q]
if(!v.j(a2,n))a0.push(n)}return new B.I(w,a0,B.H(x.a))}d.bL=a3
d.fC=w
m=d.aT.length!==0&&d.en.length===v.gt(a2)&&B.bi(a2,0,x.a).aJ(0,new A.aI0(d))
l=!0
if(!d.d1)if(!d.Bx){if(d.By==null){u=$.l7()
if(!(u.b.test(a3)&&v.A(a2,new A.aI1())))if(d.hy==null)if(d.dG.length===0)if(d.fB.length===0)if(!d.em)if(!d.ei)if(!d.fn){u=$.a2k()
s=d.by
u=u.b.test(s)||C.c.aa(d.by,"add ")||v.A(a2,new A.aI2())}else u=l
else u=l
else u=l
else u=l
else u=l
else u=l
else u=l}else u=l
l=u}p=d.Lr(a1,a2,a3,a4)
u=!1
if(m)if(!l)if(!d.b4Z(a1,p,a3))if(!(d.ia.length!==0&&J.df(p.b,new A.aI3())))if(d.dG.length===0)if(d.fB.length===0)if(!d.em)if(!v.A(a2,new A.aI4())){if(v.gaD(a2)){v=$.a2k()
v=v.b.test(a3)}else v=!1
if(!v){v=d.aT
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
for(u=d.d5,s=u.length,q=0;q<u.length;u.length===s||(0,B.o)(u),++q)v.push(u[q].aS())
k=a1.aU(v,d.aT+" "+a3,a4)
j=A.e0d(d.aT,w)
i=A.d6X(w,p,a3,d.aT,j)
h=A.d6X(d.d5,k,d.aT+" "+a3,"",!1)
v=p.b
u=J.am(v)
if(u.ga2(v)){s=p.c
g=s.gaD(s)&&C.b.A(A.cX(a3).a,new A.aI5())}else g=!1
if(!j){f=!1
if(!g){s=$.djo()
s=s.b.test(a3)}else s=!1
if(!s){s=$.l7()
if(!s.b.test(a3))if(u.ga2(v)){v=p.c
if(!v.ga2(v)){v=C.b.gG(w)
v=v.x!=null&&v.w!=null}else v=!0
if(v){v=$.awZ()
v=!v.b.test(a3)&&!C.b.A(w,new A.aI6(a3))}else v=f}else v=f
else v=f
f=v}else f=!0}else f=!0
if(!(h<i))v=h===i&&f
else v=!0
if(v){d.by=""
d.aT=d.aT+" "+a3
v=B.c([],a0)
for(u=k.a,s=J.aX(u),o=s.gI(u);o.k();)v.push(o.gu().aS())
d.en=v
v=B.c([],a0)
for(u=s.gI(u),s=x.i;u.k();){o=u.gu()
e=B.a3(new B.n(w,new A.aI7(o),s))
v.push(e==null?o:e)}a0=B.c([],a0)
for(u=v.length,q=0;q<v.length;v.length===u||(0,B.o)(v),++q){n=v[q]
if(!C.b.j(w,n))a0.push(n)}return new B.I(v,a0,B.H(x.a))}}if(m){v=p.c
v=v.gaD(v)&&J.dp(p.b)}else v=!0
if(v){d.aT=w.length===0?a3:""
d.d5=w}else if(d.aT.length===0||J.dg(p.b)){d.aT=a3
d.d5=w}else{w=p.c
v=!1
if(w.ga2(w))if(A.cAI(a3)||a3.split(" ").length<4){w=$.ax_()
w=!w.b.test(a3)}else w=v
else w=v
if(w)d.aT=d.aT+" "+a3}a0=B.c([],a0)
for(w=J.a_(p.a);w.k();)a0.push(w.gu().aS())
d.en=a0
return p},
Lr(d2,d3,d4,d5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9=this,d0=null,d1=c9.b_0(d2,d3,d4,d5)
if(d1!=null)return d1
w=c9.d7
v=$.djG()
if(v.b.test(d4))v=2
else{v=$.djd()
v=v.b.test(d4)?1:0}c9.d7=v
if(c9.dG.length!==0){u=A.cX(d4).a
v=x.s
t=B.c([],v)
for(s=$.djK().b9(0,d4),s=new B.dL(s.a,s.b,s.c),r=x.d;s.k();){q=s.d
p=(q==null?r.a(q):q).b[0]
p.toString
t.push(p)}s=new B.n(u,new A.aIh(),B.A(u).i("n<1>")).gt(0)
o=t.length===c9.dG.length
if((s===1||o)&&C.b.aJ(u,new A.aIi())){n=o?t:B.c([d4],v)
m=B.c([],x.R)
for(v=n.length,l=d3,k=0;k<n.length;n.length===v||(0,B.o)(n),++k){j=n[k]
i=d2.aU(l,C.b.dK(c9.dG,0)+" "+j,d5)
l=i.a
C.b.C(m,i.b)}c9.d7=0
return new B.I(l,m,B.H(x.a))}if(!A.e0a(u))c9.dG=B.c([],v)}h=A.cVm(d2,d4)
if(h.length>1){c9.dG=h
return new B.I(d3,C.j,B.H(x.a))}v=c9.fB
if(v.length!==0){o=v+" "+d4
v=B.b("^\\W*(?:not|of (?:which|that|it))\\W+\\S*\\d\\S*(?:\\W+(?:but|it was))?\\W*$",!1,!1)
if(v.b.test(o)){c9.fB=o
return new B.I(d3,C.j,B.H(x.a))}c9.fB=""
return d2.aU(d3,o,d5)}v=J.aX(d3)
if(v.A(d3,new A.aIj())){t=B.b("^\\W*(?:not|of (?:which|that|it))\\W*$",!1,!1)
t=t.b.test(d4)}else t=!1
if(t){c9.fB=d4
return new B.I(d3,C.j,B.H(x.a))}g=B.aB(v.aW(d3,new A.aIp()))
if(g!=null&&g.Q){q=B.b("^\\W*([a-z]+(?: [a-z]+)?)(?:,| and| then)+ (.*\\d.*)$",!1,!1).q(d4)
if(q!=null){t=q.b[1]
t.toString
t=C.b.aJ(A.dd(A.cX(t).a),new A.aIq())}else t=!1
if(t){v=q.b
t=v[1]
t.toString
f=d2.aU(d3,t,d5)
v=v[2]
v.toString
e=d2.aU(f.a,v,d5)
v=B.bx(f.c,x.a)
v.C(0,e.c)
return new B.I(e.a,e.b,v)}}if(c9.em){c9.em=!1
return d2.aU(d3,"make that two, "+d4,d5)}if(v.A(d3,new A.aIr())){t=$.djp()
t=t.b.test(d4)}else t=!1
if(t){c9.em=!0
return new B.I(d3,C.j,B.H(x.a))}d=B.aB(v.aW(d3,new A.aIs()))
a0=c9.i7
if(a0!=null&&d!=null){t=$.djq()
if(t.b.test(d4))return new B.I(d3,C.j,B.H(x.a))
c9.i7=null
t=$.djb()
if(t.b.test(d4)){v=a0.a
i=d2.aU(d3,"put that in a new category "+v,d5)
t=d.c
if(t.toLowerCase()===v.toLowerCase()||t.length===0)d.c=a0.b
return i}}if(d!=null)t=d.x!=null&&d.w!=null
else t=!0
a1=t?d0:$.djk().q(d4)
if(a1!=null){t=a1.b[1]
t.toString
c9.i7=new B.d(t,d.c)}a2=B.aB(d3)
t=!1
if(w>0)if(a2!=null)if(a2.e)if(!(a2.x!=null&&a2.w!=null))if(!v.A(d3,new A.aIt()))if(C.e.S(a2.a,100)===0){t=B.b("^\\W*\\d\\d\\W*$",!0,!1)
t=t.b.test(d4)}if(t){t=B.b("\\d+",!0,!1).q(d4).b[0]
t.toString
a3=B.as(t,d0)
f=Math.abs(a2.a)
if(w===2||Math.abs(a3*100-f)*4>f){a2.bq(f+a3)
return new B.I(d3,C.j,B.aG([a2],x.a))}}a4=c9.hy
a5=c9.fn
a6=c9.ei
c9.hy=null
c9.ei=c9.fn=!1
if(v.gaD(d3)){t=$.djz()
t=t.b.test(d4)}else t=!1
if(t){t=B.c([],x.u)
for(v=v.gI(d3);v.k();)t.push(v.gu().e)
i=d2.aU(d3,d4,d5)
c9.hy=t
return i}t=!1
if(a4!=null)if(a4.length===v.gt(d3)){s=$.l7()
if(!s.b.test(d4)){t=$.djg()
t=!t.b.test(d4)}}if(t){a7=new A.aIg(a4)
t=B.c([],x.R)
for(s=v.gI(d3);s.k();)t.push(s.gu().aS())
s="delete "+d4
i=d2.aU(a7.$1(t),s,d5)
t=i.c
if(t.gaD(t)&&J.dp(i.b))return d2.aU(a7.$1(d3),s,d5)}if(a6){t=$.d0s()
t=t.b.test(d4)}else t=!1
if(t)return new B.I(d3,C.j,B.H(x.a))
if(v.gaD(d3)){t=$.djJ()
t=t.b.test(d4)}else t=!1
c9.ei=t
if(a5||v.A(d3,new A.aIu())){t=$.pU()
t=t.b.test(d4)}else t=!1
if(t)return d2.aU(d3,"no, "+d4,d5)
a8=c9.Bx
c9.Bx=!1
a9=c9.By
c9.By=null
if(v.A(d3,new A.aIv())){t=$.djt()
if(t.b.test(d4)){c9.Bx=!0
return new B.I(d3,C.j,B.H(x.a))}if(a8){t=$.dj8()
t=t.b.test(d4)}else t=!1
if(t)return new B.I(d3,C.j,B.H(x.a))
b0=$.djB().q(d4)
if(b0!=null){v=b0.b
t=v[1]
t.toString
v=v[2]
v.toString
c9.By=new B.d(t,v)
return new B.I(d3,C.j,B.H(x.a))}if(a9!=null){n=d4.toLowerCase()
b1=a9.a
f=C.c.j(n,b1.toLowerCase())
b2=a9.b
e=C.c.j(n,b2.toLowerCase())
b1=f?b1:b2
b3=B.aB(v.aW(d3,new A.aIw(a9)))
t=!1
if(f!==e)if(b3!=null){t=$.l7()
t=!t.b.test(d4)}if(t){if(A.OD(b3,b1))return new B.I(d3,C.j,B.H(x.a))
b4=d2.jX(b1)
b5=b4.a
b6=b4.b
b3.db=null
b3.db=b3.aS()
b3.c=A.lc(b6==null?b1:b6)
if(b5!=null)b3.fw(b5)
return new B.I(d3,C.j,B.aG([b3],x.a))}}}if(v.gaD(d3)){t=$.a2k()
t=t.b.test(d4)}else t=!1
if(t){c9.by=d4
return new B.I(d3,C.j,B.H(x.a))}b7=c9.by
c9.by=""
t=b7.length!==0
if(t){s=$.ax_()
s=s.b.test(d4)}else s=!1
if(s){c9.by=b7
return new B.I(d3,C.j,B.H(x.a))}s=$.a2k()
if(s.b.test(b7)){s=$.pU()
s=s.b.test(d4)&&v.gG(d3).c.length!==0}else s=!1
if(s){i=d2.aU(C.j,v.gG(d3).c+" "+d4+" "+C.c.F(b7,B.b("and|then",!0,!1),""),d5)
v=x.a
t=B.x(d3,v)
s=i.b
C.b.C(t,s)
return new B.I(t,s,B.H(v))}b8=c9.d1
s=B.b("^\\W*(?:(?:no|nope|sorry|oh|wait|oops|hm+|that's|that was|it's|that is|is|was|the amount|the category|the price|the shop|not right|wrong|not correct|incorrect)\\W*)+$",!1,!1)
c9.d1=s.b.test(d4)&&v.gaD(d3)
b9=A.cX(d4)
if(b8){s=$.pU()
s=s.b.test(d4)}else s=!1
if(s)return d2.aU(d3,"no, "+d4,d5)
if(b8&&!C.b.A(b9.a,new A.aIk())&&d2.eS(d4)){c9.fn=!0
return d2.aU(d3,"no, "+d4,d5)}c0=$.djc().q(d4)
if(c0!=null){v=c0.b
t=v[1]
t.toString
i=d2.aU(d3,t,d5)
v=v[2]
v.toString
c9.by=v
return i}s=$.d0q()
if(s.b.test(b7)){s=B.b("^\\W*[$\xa3\u20ac]?\\d",!0,!1)
s=s.b.test(d4)}else s=!1
if(s){i=d2.aU(d3,b7+" "+d4,d5)
c1=B.aB(d3)
for(v=J.a_(i.b),t=c1!=null;v.k();){s=v.gu()
r=!1
if(t){p=c1.d
c2=s.d
c3=p.a
c4=c2.a
if(c3<=c4)p=c3===c4&&p.b>c2.b
else p=!0
if(p){r=Date.now()
r=B.dC(c2)===B.dC(new B.Y(r,0,!1))}}if(r){r=Date.now()
s.d=new B.Y(r,0,!1)}}return i}if(t)if(!v.A(d3,new A.aIl())){t=$.pU()
s=!0
if(!t.b.test(d4)){t=$.djL()
if(!t.b.test(d4))t=C.b.A(b9.a,new A.aIm())&&C.b.aJ(b9.a,new A.aIn())
else t=s}else t=s}else t=!1
else t=!1
if(t)return d2.aU(d3,b7+" "+d4,d5)
if(v.gaD(d3)){q=$.djn().q(d4)
if(q!=null){v=q.b[1]
v.toString
return d2.aU(d3,"no, "+C.c.U(v),d5)}}c5=B.aB(d3)
t=c5!=null
s=!1
if(t)if(c5.e){r=c5.db
if(r!=null)if(r.a!==c5.a){r=$.pU()
if(r.b.test(d4)){s=E.oX(d2.aU(C.j,d4,d5).b)
s=s==null?d0:Math.abs(s.a)
s=s===Math.abs(c5.a)}}}if(s)return new B.I(d3,C.j,B.H(x.a))
s=!1
if(t)if(c5.e)if(!(c5.x!=null&&c5.w!=null))if(c5.c.length!==0){t=$.pU()
if(t.b.test(d4)){t=B.b("^\\W*(?:and|for)\\b",!1,!1)
t=!t.b.test(d4)}else t=s}else t=s
else t=s
else t=s
else t=s
if(t){c6=E.oX(d2.aU(C.j,d4,d5).b)
f=Math.abs(c5.a)
e=c6==null?d0:Math.abs(c6.a)
if(e==null)e=0
if(e!==0&&e!==f&&Math.abs(f-e)*4<=f)return d2.aU(d3,"no, "+d4,d5)}c7=$.djR().q(d4)
if(c7!=null){v=c7.b
t=v[1]
t.toString
f=c9.Lr(d2,d3,t,d5)
v=v[2]
v.toString
e=d2.aU(f.a,v,d5)
v=B.bx(f.c,x.a)
v.C(0,e.c)
return new B.I(e.a,f.b,v)}c8=A.e0c(d2,d4,d5)
i=d2.aU(d3,d4,d5)
if(c8!=null){c9.by=". "+c8
return i}if(b8){t=i.c
t=t.gaD(t)&&!C.b.A(b9.a,new A.aIo())}else t=!1
if(t)c9.fn=!0
t=!1
if(v.gaD(d3))if(J.dp(i.b)){s=i.c
if(s.ga2(s)){t=B.b("^\\W*(?:and |plus |with )*(?:a |the )?tip\\W*$",!1,!1)
t=t.b.test(d4)}}if(t)c9.by="add a tip of"
else{if(J.dp(i.b)){t=i.c
t=t.ga2(t)&&d2.eS(d4)}else t=!1
if(t)c9.by=v.ga2(d3)?d4:". "+d4}return i}}
A.tb.prototype={
a_(){return"K."+this.b}}
A.bz.prototype={
glB(){var w,v=this,u=v.a
A:{if(D.ak===u||D.bW===u||D.fi===u){w=v.c
break A}if(D.a_===u){w=v.e
w=w!=null&&!v.f?B.e(w):"$"+v.d
break A}if(D.dN===u){w="^"
break A}if(D.iN===u){w="%"
break A}if(D.y3===u){w="@"
break A}if(D.dO===u){w="*"
break A}w=null}return w}}
A.qc.prototype={
gc_(){var w=this.a
return new B.ar(w,new A.aFu(),B.A(w).i("ar<1,i>")).a9(0," ")},
bT(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
for(w=x.F,v=x.t,u=x.S,t=0;;){s=B.c([],v)
for(r=g.a,q=r.length,p=0,o="";p<r.length;r.length===q||(0,B.o)(r),++p){n=r[p]
if(o.length!==0)o+=" "
s.push(o.length)
o+=n.glB()}m=o.charCodeAt(0)==0?o:o
l=m.length
if(t>l)return
k=B.a3(d.rU(0,m,t))
if(k==null)return
r=k.b
q=r.index
t=q+r[0].length
if(t===q){++t
continue}j=C.b.dl(s,new A.aFs(k))
if(j<0)return
r=g.a
q=r.length
i=j
for(;;){if(!(i<q&&s[i]<t))break;++i}h=j===i?null:e.$2(k,C.b.b_(r,j,i))
if(h==null)continue
r=B.x(C.b.b_(g.a,0,j),w)
C.b.C(r,h)
C.b.C(r,C.b.dF(g.a,i))
g.a=r
t=j<s.length?s[j]+J.rq(h,0,new A.aFt(),u):l}}}
A.oR.prototype={}
var z=a.updateTypes(["r(bz)","z<bz>(cG,z<bz>)","z<bz>?(cG,z<bz>)","r(qe)","i(bz)","r(DX)","i(dX)","z<bz>(k,z<bz>)","r(z<bz>)","z<bz>?(k,k,z<bz>[k?])","z<bz>(e9,k,z<bz>{start:Y?})","z<bz>?(i,z<bz>[k])","k(bz,bz)","z<bz>?(bz,Y)","oR?()","bz?(cG,z<bz>,i?{own!r})","u(z<bz>,z<bz>)","u(z<bz>)","u(z<bz>,k,k)","f5(bz)","z<bz>?(r(aM))","bz(bz,k)","k(bz)","i?(i)","en(en,qe)","u(bz)","k(k,bz)","bz(k)","bI<i,oR>()","oR()","i(i)","r(i)"])
A.cAf.prototype={
$1(d){var w=this.a
return C.e.a6(B.fh(B.K(w),B.U(w),B.aa(w),0,0,0,0,0).dn(B.fh(B.K(d),B.U(d),B.aa(d),0,0,0,0,0)).a,864e8)},
$S:88}
A.cAG.prototype={
$2(d,e){return B.c([new A.bz(D.dN,new B.ar(e,new A.cAH(),B.A(e).i("ar<1,i>")).a9(0," "),"",0,null,!1,!1,d,null,!1,null,!1)],x.U)},
$S:z+7}
A.cAH.prototype={
$1(d){return d.b},
$S:z+4}
A.cAg.prototype={
$2(d,e){return this.a.$2(2,e)},
$S:z+1}
A.cAh.prototype={
$2(d,e){return this.a.$2(1,e)},
$S:z+1}
A.cAi.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+1}
A.cAt.prototype={
$2(d,e){var w,v=this,u=d.b,t=u[1]
if(t==="a few")return v.a.$2(0,e)
t=t
t.toString
t=B.aY(t,null)
w=t==null?D.W9.h(0,u[1]):t
if(w==null)w=1
u=u[2]
t=u
t.toString
if(C.c.aa(t,"month")){u=v.c
return v.a.$2(v.b.$1(A.rf(B.K(u),B.U(u)-w,B.aa(u))),e)}u=u
u.toString
u=C.c.aa(u,"week")?w*7:w
return v.a.$2(u,e)},
$S:z+1}
A.cAw.prototype={
$2(d,e){var w,v,u=d.b,t=D.kx.h(0,u[2])
t.toString
w=C.e.S(B.dC(this.a)-t,7)
u=u[1]
u.toString
v=B.as(u,null)
u=w===0?7:w
return this.b.$2(u+(v-1)*7,e)},
$S:z+1}
A.cAx.prototype={
$2(d,e){var w,v=d.b,u=v[1]
if(u==null){v=v[2]
v.toString}else v=u
w=A.zR(v)
if(w==null)v=null
else{v=this.c
v=this.a.$2(this.b.$1(A.rf(B.K(v),B.U(v)-1,w)),e)}return v},
$S:z+2}
A.cAy.prototype={
$2(d,e){var w=d.b,v=w[1]
w=D.kx.h(0,v==null?w[2]:v)
w.toString
return this.a.$2(B.dC(this.b)-w+7,e)},
$S:z+1}
A.cAz.prototype={
$2(d,e){return this.a.$2(7,e)},
$S:z+1}
A.cAA.prototype={
$2(d,e){return this.a.$2(-2,e)},
$S:z+1}
A.cAB.prototype={
$2(d,e){return this.a.$2(-1,e)},
$S:z+1}
A.cAC.prototype={
$2(d,e){var w=d.b,v=w[1]
w=D.kx.h(0,v==null?w[2]:v)
w.toString
return this.a.$2(B.dC(this.b)-w-7,e)},
$S:z+1}
A.cAj.prototype={
$2(d,e){var w,v=D.kx.h(0,d.b[1])
v.toString
w=C.e.S(v-B.dC(this.a),7)
v=w===0?-7:-w
return this.b.$2(v,e)},
$S:z+1}
A.cAk.prototype={
$2(d,e){return this.a.$2(-7,e)},
$S:z+1}
A.cAl.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+1}
A.cAm.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.cAF.prototype={
$1(d){var w=this.a,v=C.b.bu(w.a,C.b.gE(d))
return v<1||!D.eJH.j(0,w.a[v-1].c)},
$S:z+8}
A.cAn.prototype={
$2(d,e){var w,v=this
if(v.a.$1(e)){w=v.d
w=v.b.$2(v.c.$1(A.rf(B.K(w),B.U(w)-1,B.aa(w))),e)}else w=null
return w},
$S:z+2}
A.cAo.prototype={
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
A.cAp.prototype={
$2(d,e){var w=d.b,v=w[1]
v.toString
v=B.aY(v,null)
if(v==null)v=1
w=w[2]
w.toString
w=C.c.aa(w,"w")?7:1
return this.a.$2(-v*w,e)},
$S:z+1}
A.cAq.prototype={
$2(d,e){var w,v=D.kx.h(0,d.b[1])
v.toString
w=C.e.S(B.dC(this.a)-v,7)
v=w===0?7:w
return this.b.$2(v,e)},
$S:z+1}
A.cAD.prototype={
$4(d,e,f,g){var w,v,u,t,s,r=this
if(d<1||d>31||e<1||e>12)return null
w=r.a
v=new A.cAE(w)
u=g==null
t=A.rf(u?B.K(r.b):g,e,d)
if(u){u=r.b
s=A.rf(B.K(u)+1,e,d)
if(v.$1(s)<=31)t=s
else if(v.$1(t)>60)t=A.rf(B.K(u)-1,e,d)}return r.c.$2(w.$1(t),f)},
$3(d,e,f){return this.$4(d,e,f,null)},
$S:z+9}
A.cAE.prototype={
$1(d){return J.axL(this.a.$1(d))},
$S:88}
A.cAr.prototype={
$2(d,e){var w,v=d.b,u=v[1]
u.toString
w=A.zR(u)
if(w==null)v=null
else{u=D.h8.h(0,v[2])
u.toString
v=v[3]
v=this.a.$4(w,u,e,B.aY(v==null?"":v,null))}return v},
$S:z+2}
A.cAs.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
w=A.zR(u)
if(w==null)v=null
else{u=D.h8.h(0,v[1])
u.toString
v=v[3]
v=this.a.$4(w,u,e,B.aY(v==null?"":v,null))}return v},
$S:z+2}
A.cAu.prototype={
$2(d,e){var w=d.b,v=w[1]
v.toString
v=B.as(v,null)
w=D.h8.h(0,w[2])
w.toString
return this.a.$3(v,w,e)},
$S:z+2}
A.cAv.prototype={
$2(d,e){var w,v,u=d.b[1]
u.toString
w=A.zR(u)
if(w==null)return null
u=this.a
v=A.rf(B.K(u),B.U(u),w)
if(v.dV(u))v=A.rf(B.K(u),B.U(u)-1,w)
return this.b.$2(this.c.$1(v),e)},
$S:z+2}
A.cv9.prototype={
$4$start(d,e,f,g){var w=new B.ar(f,new A.cve(),B.A(f).i("ar<1,i>")).a9(0," "),v=g==null,u=v?this.a:g
return B.c([new A.bz(D.iN,w,"",0,null,!1,!1,0,new B.f5(d,e,u,null,!v),!1,null,!1)],x.U)},
$3(d,e,f){return this.$4$start(d,e,f,null)},
$S:z+10}
A.cve.prototype={
$1(d){return d.b},
$S:z+4}
A.cvj.prototype={
$1(d){var w=this.a,v=D.kx.h(0,C.c.F(d,B.b("s$",!0,!1),""))
v.toString
return w.fb(B.cA(C.e.S(v-B.dC(w),7),0,0,0,0,0).a)},
$S:157}
A.cvp.prototype={
$2(d,e){var w=this.a,v=A.rf(B.K(w),d,e)
return v.dH(w)?A.rf(B.K(w)+1,d,e):v},
$S:359}
A.ctv.prototype={
$2(d,e){return B.c([new A.bz(D.iN,new B.ar(e,new A.cti(),B.A(e).i("ar<1,i>")).a9(0," "),"",0,null,!1,!1,0,null,!0,null,!1)],x.U)},
$S:z+1}
A.cti.prototype={
$1(d){return d.b},
$S:z+4}
A.cv0.prototype={
$3(d,e,f){var w=A.zR(d)
return w==null?null:this.a.$4$start(C.ay,f,e,A.d_4(this.b,w))},
$2(d,e){return this.$3(d,e,1)},
$S:z+11}
A.ctw.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.ctx.prototype={
$2(d,e){return this.a.$2("31",e)},
$S:z+2}
A.ctI.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.ctT.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.cu3.prototype={
$2(d,e){var w=d.b,v=w[2]
v.toString
w=w[1]
w.toString
return this.a.$3(v,e,B.as(w,null))},
$S:z+2}
A.cue.prototype={
$2(d,e){var w=d.b,v=D.h8.h(0,w[1])
v.toString
w=w[2]
if(w==null)w=1
else{w=w
w.toString
w=A.zR(w)
if(w==null)w=1}return this.a.$4$start(C.bp,1,e,this.b.$2(v,w))},
$S:z+1}
A.cup.prototype={
$2(d,e){var w,v=d.b,u=v[2]
if(u==null)u=v[4]
u=D.h8.h(0,u==null?v[5]:u)
u.toString
w=v[1]
if(w==null)w=v[3]
if(w==null){v=v[6]
v.toString}else v=w
v=A.zR(v)
if(v==null)v=1
return this.a.$4$start(C.bp,1,e,this.b.$2(u,v))},
$S:z+1}
A.cuA.prototype={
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
A.cuL.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$4$start(C.aL,1,e,this.b.$1(w))},
$S:z+1}
A.cvi.prototype={
$1(d){var w
switch(d[0]){case"d":w=C.dX
break
case"w":w=C.aL
break
case"m":w=C.ay
break
default:w=C.bp
break}return w},
$S:1276}
A.cuV.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
u=this.b.$1(u)
w=v[1]
w.toString
w=B.aY(w,null)
if(w==null){v=D.W9.h(0,v[1])
v.toString}else v=w
return this.a.$3(u,v,e)},
$S:z+1}
A.cty.prototype={
$2(d,e){this.a.bT(B.b("(?<![^ ])(?:"+(this.b+"(?:"+d+")")+")(?![^ ])",!0,!1),new A.cth(this.c,e))},
$S:138}
A.cth.prototype={
$2(d,e){var w=this.b
return this.a.$3(w.a,w.b,e)},
$S:z+1}
A.ctz.prototype={
$2(d,e){var w,v,u=null,t=d.b[1]
t.toString
w=A.zR(t)
v=C.b.gE(e).x
if(w==null||v==null||v.e)return u
return B.c([new A.bz(D.iN,C.b.gE(e).b,"",0,u,!1,!1,0,new B.f5(v.a,v.b,A.d_4(this.a,w),u,!0),!1,u,!1)],x.U)},
$S:z+2}
A.ctA.prototype={
$2(d,e){var w,v,u,t=x.U,s=B.c([],t)
for(w=e.length,v=0;v<e.length;e.length===w||(0,B.o)(e),++v){u=e[v]
if(u.x!=null)s.push(u)}if(s.length===0)return B.c([C.b.gE(e)],t)
C.b.ci(s,new A.ctg())
return B.c([C.b.gE(s)],t)},
$S:z+1}
A.ctg.prototype={
$2(d,e){var w=e.x.e?1:0
return w-(d.x.e?1:0)},
$S:z+12}
A.cuW.prototype={
$2(d,e){var w=d.x
if(w==null)return null
return B.c([new A.bz(D.iN,d.b,"",0,null,!1,!1,0,new B.f5(w.a,w.b,w.c,e,w.e),!1,null,!1)],x.U)},
$S:z+13}
A.ctB.prototype={
$2(d,e){var w,v=d.b,u=D.h8.h(0,v[1])
u.toString
v=v[2]
w=B.aY(v==null?"":v,null)
if(w==null){v=this.a
w=u<B.U(v)?B.K(v)+1:B.K(v)}return this.b.$2(C.b.gE(e),B.ah(w,u+1,0,0,0,0,0))},
$S:z+2}
A.ctC.prototype={
$2(d,e){var w=C.b.gE(e),v=d.b[1]
v.toString
return this.a.$2(w,B.ah(B.as(v,null),12,31,0,0,0,0))},
$S:z+2}
A.ctD.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
t.toString
w=B.as(t,null)
t=C.b.gE(e).x
v=t==null?null:t.c
if(v==null)v=this.a
t=C.b.gE(e)
switch(u[2]){case"weeks":u=v.fb(B.cA(7*w-1,0,0,0,0,0).a)
break
case"years":u=B.ah(B.K(v)+w,B.U(v),B.aa(v)-1,0,0,0,0)
break
default:u=B.ah(B.K(v),B.U(v)+w,B.aa(v)-1,0,0,0,0)
break}return this.b.$2(t,u)},
$S:z+2}
A.cAJ.prototype={
$1(d){return d.a!==D.ak},
$S:z+0}
A.cAK.prototype={
$1(d){return d.c},
$S:z+4}
A.cAL.prototype={
$1(d){return d.b},
$S:z+4}
A.coo.prototype={
$0(){var w,v,u,t,s,r,q
for(w=$.dPq(),v=w.length,u=this.a,t=u.length,s=0;s<w.length;w.length===v||(0,B.o)(w),++s){r=w[s]
q=r.a
if(Math.abs(q.length-t)<=1&&q[0]===u[0]&&A.deY(q,u))return r.b}return null},
$S:z+14}
A.aGz.prototype={
$1(d){return!d.r},
$S:6}
A.aGL.prototype={
$1(d){return A.xw(d)===this.a},
$S:3}
A.aGM.prototype={
$1(d){return A.xw(d)===this.a},
$S:3}
A.aGN.prototype={
$1(d){return d.length>3&&C.c.j(this.a," "+A.xw(d)+" ")},
$S:3}
A.aGC.prototype={
$1(d){return this.a.gEk().h(0,d.a)===A.xw(this.b.c)},
$S:6}
A.aGD.prototype={
$1(d){return d.c.b.test(this.a.c)},
$S:z+5}
A.aGE.prototype={
$1(d){var w=A.cVg(this.a.b)
return d.b.b.test(w)},
$S:z+5}
A.aGF.prototype={
$1(d){return d.c.b.test(this.a.c)},
$S:z+5}
A.aGG.prototype={
$1(d){return!d.e.c},
$S:z+3}
A.aGH.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aGJ.prototype={
$1(d){return J.q(B.a3(d.e.a),"eat")},
$S:z+3}
A.aGK.prototype={
$1(d){return J.q(B.a3(d.e.a),"food")},
$S:z+3}
A.aGI.prototype={
$1(d){return d.a===D.ak&&$.dWQ().j(0,d.c)},
$S:z+0}
A.aGA.prototype={
$1(d){return J.q(B.a3(d.e.a),"gifts")},
$S:z+3}
A.aGB.prototype={
$1(d){var w=d.c
return!D.eJs.j(0,w)&&!D.eIb.j(0,w)},
$S:z+3}
A.cAN.prototype={
$1(d){var w,v=B.c([],x.t)
for(w=1;w<=d.ga4z();++w)v.push(w)
return new B.i2(d.a4A(v),x.X).hl(0)},
$S:0}
A.cAO.prototype={
$1(d){return B.e(d.h(0,1))+B.e(d.h(0,2))},
$S:0}
A.cAP.prototype={
$1(d){return"0."+B.e(d.h(0,1))},
$S:0}
A.cAQ.prototype={
$1(d){return B.e(d.h(0,1))+".0"+B.e(d.h(0,2))},
$S:0}
A.cAR.prototype={
$1(d){return B.e(d.h(0,1))+this.a.a},
$S:0}
A.aGP.prototype={
$2(d,e){return e.length-d.length},
$S:62}
A.aGW.prototype={
$1(d){var w,v,u,t,s
if(d.h(0,2)==null&&d.h(0,3)==null){w=d.h(0,0)
w.toString
return w}if($.awX().h(0,d.h(0,4).toLowerCase())!=null){w=d.h(0,4)
w.toString
w=!E.ES(w)}else w=!0
if(w){w=d.h(0,0)
w.toString
return w}v=d.h(0,3)==null?0:A.d6T(d.h(0,3))
u=d.h(0,5)==null?0:A.d6T(d.h(0,5))
if(v==null||u==null){w=d.h(0,0)
w.toString
return w}if(d.h(0,2)==null)t=0
else if(d.h(0,1).toLowerCase()==="a")t=1
else{w=D.qd.h(0,d.h(0,1).toLowerCase())
w.toString
t=w}s=u===0?"":" "+C.c.bU(B.e(u),2,"0")
return""+(t*100+v)+" "+B.e(d.h(0,4))+s},
$S:0}
A.aGX.prototype={
$1(d){return B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.aH2.prototype={
$3(d,e,f){var w,v,u=$.awY().h(0,f.toLowerCase())
u.toString
w=A.d6R(e)
this.a.push(new B.d(w,u))
v=$.dj0()
if(v.b.test(f)){u=d.h(0,0)
u.toString}else u=A.d6S(w,u)
return u},
$S:1278}
A.aGY.prototype={
$1(d){var w,v=d.h(0,2)
v.toString
w=d.h(0,1)
w.toString
return this.a.$3(d,v,w)},
$S:0}
A.aGZ.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
w=d.h(0,2)
w.toString
return this.a.$3(d,v,w)},
$S:0}
A.aH_.prototype={
$1(d){var w,v,u,t=d.h(0,2).toLowerCase(),s=A.cVi(t)
s.toString
if(!E.ES(t)){s=d.h(0,0)
s.toString
return s}w=!1
if(s==="GBP")if(C.c.aa(t,"pound")){w=$.dj1()
v=C.c.a7(this.a.a,d.gbj())
w=w.b.test(v)}if(w){s=d.h(0,0)
s.toString
return s}w=d.h(0,1)
w.toString
w=A.d6R(w)
v=d.h(0,3)
v=B.aY(v==null?"":v,null)
u=w+(v==null?0:v)
this.b.push(new B.d(u,s))
if($.awX().ab(t)||d.h(0,3)!=null)s=A.d6S(u,s)
else{s=d.h(0,0)
s.toString}return s},
$S:0}
A.aH0.prototype={
$1(d){var w=d.h(0,1)
w.toString
this.a.push(new B.d(B.as(w,null),"CHF"))
return B.e(d.h(0,1))+" cents"},
$S:0}
A.aH1.prototype={
$1(d){var w=E.wR(d.b),v=$.q8
if(v.length===0)v=$.hb
return w.a===v},
$S:114}
A.aGT.prototype={
$1(d){var w=this.a
return d.a===w.a&&d.c===w.c&&d.x==w.x},
$S:2}
A.aGU.prototype={
$1(d){return d.a===Math.abs(this.a.a)},
$S:114}
A.aGV.prototype={
$1(d){return d.b},
$S:1279}
A.aGQ.prototype={
$1(d){return d.a===this.a},
$S:114}
A.aGR.prototype={
$1(d){return d.ch==null},
$S:2}
A.aGS.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:34}
A.c61.prototype={
$1(d){var w=this.a
return A.zC(w.a,w.b,d,w.d).iX()},
$S:1280}
A.c6_.prototype={
$1(d){return this.a.fc(C.b.j3(A.cX(d).a,new A.c60()),D.cm)},
$S:76}
A.c60.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c62.prototype={
$1(d){return C.h.ao(d/100,2)},
$S:43}
A.c5W.prototype={
$1(d){var w,v=A.cX(d)
A.a1Y(v,this.a.d,!1)
w=v.a
w=B.a3(new B.n(w,new A.c5X(),B.A(w).i("n<1>")))
return w==null?null:w.w},
$S:267}
A.c5X.prototype={
$1(d){return d.a===D.dN},
$S:z+0}
A.c5V.prototype={
$3(d,e,f){var w,v,u,t,s=this.b.$1(e)
if(s==null)s=0
w=this.a
v=w.gr1()
u=d.d
t=C.e.a6(v.dn(B.ah(B.K(u),B.U(u),B.aa(u),0,0,0,0)).a,864e8)
if(s===7&&t>0&&t<7)s=0
v=d.aS()
v.db=null
v.oP(s,w.d)
f.push(v)},
$S:1281}
A.c5T.prototype={
$1(d){return d.e},
$S:2}
A.c5Y.prototype={
$1(d){return A.dd(A.cX(d).a).length!==0},
$S:3}
A.c5Z.prototype={
$1(d){var w,v=B.c([],x.s)
for(w=this.a,w=J.a_(A.zC(w.a,B.c([],x.R),d,w.d).iX().b);w.k();)v.push(w.gu().c)
return v},
$S:251}
A.c5U.prototype={
$1(d){var w=d.b
return w.length!==0&&this.a[d.a]===w},
$S:114}
A.c6O.prototype={
$1(d){return this.a.fc(C.b.j3(A.cX(d).a,new A.c6P()),D.cm)},
$S:76}
A.c6P.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c6D.prototype={
$1(d){return d!==this.a&&d.e},
$S:2}
A.c6E.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c6I.prototype={
$1(d){return J.bJ(d,new A.c6K()).cc(0,0,new A.c6L(),x.S)},
$S:105}
A.c6K.prototype={
$1(d){return d.e},
$S:2}
A.c6L.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:34}
A.c4I.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c4J.prototype={
$1(d){var w=d.b
return"both "+B.e(w[1])+", both "+B.e(w[2])},
$S:0}
A.c6R.prototype={
$1(d){return d.e},
$S:2}
A.c6S.prototype={
$1(d){return B.e(d.h(0,1))+", "},
$S:0}
A.c6T.prototype={
$1(d){var w=d.b
return B.e(w[1])+B.e(w[2])+" on the "+B.e(w[3])+" of every month"},
$S:0}
A.c6U.prototype={
$1(d){return d.e},
$S:2}
A.c6V.prototype={
$1(d){return!d.at&&d.y==this.a.y},
$S:2}
A.c3z.prototype={
$1(d){return d.e},
$S:2}
A.c3A.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c4S.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.c4T.prototype={
$2(d,e){return B.c([C.b.kR(e,new A.c4Q())],x.U)},
$S:z+1}
A.c4Q.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c4U.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.c4W.prototype={
$2(d,e){var w=B.b("\\b(?:between|by|into|among)$",!0,!1),v=C.c.U(C.c.P(this.a.gc_(),0,d.b.index))
return w.b.test(v)?null:B.c([],x.U)},
$S:z+2}
A.c4X.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.c4Y.prototype={
$2(d,e){var w
if(!C.b.gG(e).f){w=d.b[1]
w.toString
w=B.as(w,null)>12}else w=!0
return w?null:B.c([],x.U)},
$S:z+2}
A.c4Z.prototype={
$2(d,e){var w,v,u,t=null,s=this.a,r=s.a
if(new B.n(r,new A.c4L(),B.A(r).i("n<1>")).gt(0)<=1||C.b.gG(e).f||C.b.gG(e).a!==D.a_)return t
r=s.a
if(!B.ba(r,C.b.bu(r,C.b.gG(e))+1,t,B.A(r).c).A(0,new A.c4M())){r=C.b.gG(e).e
r=(r==null?0:r)>99}else r=!1
if(r)return t
if(C.b.gE(e).c==="bus"||C.b.gE(e).c==="flight"){r=s.a
r=B.ba(r,C.b.bu(r,C.b.gG(e))+1,t,B.A(r).c).a5V(0,new A.c4N())
w=B.x(r,r.$ti.i("w.E"))
if(C.b.A(w,new A.c4O())||A.dd(w).length!==0)return t
v=C.b.bu(s.a,C.b.gE(e))
u=v>0?s.a[v-1]:t
if(u!=null){s=u.a
s=s===D.a_||s===D.bW||u.c==="and"}else s=!1
if(s)return t}s=new B.ar(e,new A.c4P(),B.A(e).i("ar<1,i>")).a9(0," ")
if(A.LS(C.b.gE(e).c)!=null||C.b.gE(e).c==="iphone"||C.b.gE(e).c==="ps"||C.b.gE(e).c==="galaxy"||C.b.gE(e).c==="ipad")r=C.b.gE(e).c==="ps"?"playstation":C.b.gE(e).c
else r="number_name"
return B.c([A.oQ(s,r)],x.U)},
$S:z+2}
A.c4L.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c4M.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c4N.prototype={
$1(d){return d.a!==D.a_},
$S:z+0}
A.c4O.prototype={
$1(d){return d.a===D.bW||d.c==="and"},
$S:z+0}
A.c4P.prototype={
$1(d){return d.b},
$S:z+4}
A.c5p.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
t.toString
if($.j1().j(0,t)||!this.b.j(0,t))return null
if(!(J.df(this.a.b,new A.c5n(t))||A.LS(t)!=null))return null
t=this.c
w=C.c.U(C.c.a7(t.gc_(),d.gbj()))
v=C.c.U(C.c.P(t.gc_(),0,u.index))
u=w.length===0
if(u&&v.length===0)return null
t=B.c([],x.U)
if(!u)t.push(D.akD)
return t},
$S:z+2}
A.c5n.prototype={
$1(d){return d.e&&A.LC(d).j(0,this.a)},
$S:2}
A.c5O.prototype={
$2(d,e){var w,v,u,t,s,r,q=null,p=d.b[1]
p.toString
w=B.as(p,q)
v=C.b.kR(e,new A.c5M())
if(w<2||w>30)return q
p=B.A(e).i("n<1>")
p=B.x(new B.n(e,new A.c5N(),p),p.i("w.E"))
p=B.c([new A.bz(D.a_,v.b,"",this.a.fc(v,p)*w,q,!0,!0,0,q,!1,q,!1)],x.U)
for(u=e.length,t=0;t<e.length;e.length===u||(0,B.o)(e),++t){s=e[t]
if(s.a===D.ak){r=B.b("^(?:at|for|each|apiece)$",!0,!1)
r=!r.b.test(s.c)}else r=!1
if(r)p.push(s)}return p},
$S:z+2}
A.c5M.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c5N.prototype={
$1(d){return d.a===D.ak},
$S:z+0}
A.c5P.prototype={
$2(d,e){return B.c([C.b.gE(e)],x.U)},
$S:z+1}
A.c5Q.prototype={
$2(d,e){var w,v,u=null,t=d.b,s=t[1]
if(s==null){t=t[3]
t.toString}else t=s
w=B.as(t,u)
v=C.b.kR(e,new A.c5L())
return B.c([new A.bz(D.a_,v.b,"",this.a.fc(v,D.cm)*w,u,!0,!0,0,u,!1,u,!1)],x.U)},
$S:z+1}
A.c5L.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c5R.prototype={
$1(d){var w,v
if(d.a===D.ak){w=d.c
v=$.j1().j(0,w)
w=!v&&C.c.bK(w,"s")}else w=!1
return w},
$S:z+0}
A.c5S.prototype={
$1(d){return J.q(B.a3(d.e.a),"eat")},
$S:z+3}
A.c5a.prototype={
$1(d){return d.e},
$S:2}
A.c5b.prototype={
$2(d,e){var w=null,v=d.b,u=B.ba(e,e.length-v[1].split(" ").length,w,B.A(e).c),t=new B.ar(u,new A.c53(),u.$ti.i("ar<aK.E,i>")).a9(0," ")
if($.j1().j(0,v[1])||C.b.A(e,new A.c54()))v=w
else{v=v[1]
v.toString
v=B.c([new A.bz(D.dO,t,v,0,w,!1,!1,0,w,!1,w,!0)],x.U)}return v},
$S:z+2}
A.c53.prototype={
$1(d){return d.b},
$S:z+4}
A.c54.prototype={
$1(d){return d.a!==D.ak},
$S:z+0}
A.c5c.prototype={
$2(d,e){return B.c([D.akA],x.U)},
$S:z+1}
A.c5j.prototype={
$4$own(d,e,f,g){var w,v,u=null,t=C.c.F(C.c.U(f==null?"":f),B.b("^(?:a|an|the|my|our|new) ",!0,!1),""),s=B.b("^(?:a|an|the|my|this|that|one)$",!0,!1)
if(s.b.test(t))return u
w=new B.ar(e,new A.c5l(),B.A(e).i("ar<1,i>")).a9(0," ")
s=t.length
if(s!==0){v=C.c.nv(w.toLowerCase(),t)
if(v>=0)t=C.c.P(w,v,v+s)}return new A.bz(D.dO,t,t,0,u,!1,!1,0,u,!1,u,g)},
$S:z+15}
A.c5l.prototype={
$1(d){return d.b},
$S:z+4}
A.c56.prototype={
$2(d,e){var w,v,u,t=d.b,s=C.c.oK(C.c.P(e,0,t.index)),r=C.c.a7(e,d.gbj()),q=B.b("\\d",!0,!1),p=q.b.test(s)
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
$S:358}
A.c58.prototype={
$2(d,e){var w=this.a
return w.bT(d,new A.c59(w,e,this.b,this.c))},
$S:1283}
A.c59.prototype={
$2(d,e){var w,v,u,t=this,s=null,r=t.a.gc_(),q=d.b,p=q[t.b],o=t.c.$2(d,r),n=p==null?s:B.c(C.c.U(p).split(" "),x.s)
if(n==null)n=C.n
w=!1
if(n.length===2){v=d.gbj()
u=q.index
q=q[0]
if(v===u+q.length){q=q
q.toString
q=C.c.oK(q)
p.toString
if(C.c.bK(q,C.c.U(p)))if(A.LS(n[1])!=null){q=B.b("\\d",!0,!1)
u=C.c.P(r,0,u)
if(q.b.test(u)){q=B.b("^ ?\\$?\\d",!0,!1)
w=C.c.a7(r,d.gbj())
q=q.b.test(w)}else q=w}else q=w
else q=w}else q=w}else q=w
if(q)return B.c([new A.bz(D.dO,e[e.length-2].b,n[0],0,s,!1,!1,0,s,!1,s,!1),C.b.gG(e)],x.U)
q=B.c([],x.U)
w=t.d.$4$own(d,e,p,o)
if(w!=null)q.push(w)
return q},
$S:z+1}
A.c5d.prototype={
$2(d,e){var w=B.c([],x.U),v=d.b,u=v[1]
v=u==null?v[2]:u
v=this.a.$4$own(d,e,v,!1)
if(v!=null)w.push(v)
return w},
$S:z+1}
A.c5e.prototype={
$2(d,e){return B.c([new A.bz(D.dO,C.b.gE(e).b,C.b.gE(e).c,0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c5f.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.c4A.prototype={
$2(d,e){return C.b.b_(e,0,e.length-1)},
$S:z+1}
A.c4B.prototype={
$2(d,e){var w,v,u=null,t=e.length
for(;;){if(t>0){w=B.b("^(?:it|was|that)$",!0,!1)
v=e[t-1]
w=w.b.test(v.c)}else w=!1
if(!w)break;--t}if(t===0)return u
w=B.A(e).c
v=B.ba(e,0,B.d8(t,"count",x.S),w)
v=B.c([new A.bz(D.fi,new B.ar(v,new A.c4z(),v.$ti.i("ar<aK.E,i>")).a9(0," "),"!!",0,u,!1,!1,0,u,!1,u,!1)],x.U)
C.b.C(v,B.ba(e,t,u,w))
return v},
$S:z+2}
A.c4z.prototype={
$1(d){return d.b},
$S:z+4}
A.c4C.prototype={
$2(d,e){return B.c([new A.bz(D.fi,new B.ar(e,new A.c4y(),B.A(e).i("ar<1,i>")).a9(0," "),"!",0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c4y.prototype={
$1(d){return d.b},
$S:z+4}
A.c4D.prototype={
$2(d,e){return B.c([new A.bz(D.fi,"",C.b.A(e,new A.c4x())?"!!":"!",0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c4x.prototype={
$1(d){return d.c==="!!"},
$S:z+0}
A.c3R.prototype={
$1(d){var w,v=d.c
if(this.a.j(0,v)){w=B.b("^(?:delete|remove|cancel|keep)$",!0,!1)
v=!w.b.test(v)}else v=!1
return v},
$S:z+0}
A.c3S.prototype={
$1(d){var w=d.a
return w===D.ak||w===D.fi},
$S:z+0}
A.c3T.prototype={
$1(d){var w,v=d.c
if(!this.a.j(0,v)){w=B.b("^(?:delete|remove|cancel|keep)$",!0,!1)
v=w.b.test(v)}else v=!0
return v},
$S:z+0}
A.c43.prototype={
$1(d){return d.glB()},
$S:z+4}
A.c44.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.dO)if(w!==D.bW)w=w===D.ak&&$.j1().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.c45.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c46.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c48.prototype={
$1(d){var w=d.a
if(w!==D.dN)w=w===D.y3&&!C.b.A(this.a,new A.c3Q())
else w=!0
return w},
$S:z+0}
A.c3Q.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c47.prototype={
$1(d){return d.a===D.bW},
$S:z+0}
A.c49.prototype={
$1(d){return!d.e},
$S:2}
A.c5A.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c5B.prototype={
$1(d){var w=$.cTH()
return!w.b.test(d.c)},
$S:z+0}
A.c5C.prototype={
$1(d){return d.z!=null||d.a===D.dO},
$S:z+0}
A.c5D.prototype={
$1(d){var w
if(d.a!==D.bW){w=d.c
w=w==="and"||w==="then"}else w=!0
return w},
$S:z+0}
A.c3D.prototype={
$1(d){return!C.b.j(this.a,d)},
$S:z+0}
A.c3E.prototype={
$1(d){return d.a===D.dO},
$S:z+0}
A.c3F.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.dN)if(w!==D.bW)w=w===D.ak&&$.j1().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.c3H.prototype={
$1(d){return d.a===D.dN},
$S:z+0}
A.c3I.prototype={
$1(d){return d.b.toLowerCase()===this.a.c},
$S:6}
A.c4K.prototype={
$1(d){return d==="and"||d==="&"?d:A.lc(d)},
$S:21}
A.c6f.prototype={
$1(d){return d.a===D.dN},
$S:z+0}
A.c6g.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c6h.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.c64.prototype={
$1(d){return C.b.A(this.a,new A.c65(d))},
$S:20}
A.c65.prototype={
$1(d){var w=this.a,v=d.a
return w>v&&w<v+d.b},
$S:z+3}
A.c66.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=new A.c6d(),j=k.$1(d),i=k.$1(e)
if(j+i===0)w=0+(C.b.A(d,new A.c67())||C.b.A(e,new A.c68())?2.5:4)
else w=0
v=A.dd(d)
u=A.dd(e)
if(v.length!==0&&u.length!==0){if(e.length!==0){t=$.a2J()
s=C.b.gE(e)
r=t.b.test(s.c)}else r=!1
t=C.b.A(v,new A.c69())
s=C.b.A(u,new A.c6a())
if(r)t=t!==s?0.4:1.5
else t=3
w+=t}else if(j>0&&i>0){if(e.length!==0){t=$.a2J()
s=C.b.gE(e)
t=t.b.test(s.c)}else t=!1
w+=t?0.3:1.2}for(t=[v,u],s=t.length,q=0;q<s;++q)if(C.b.aW(t[q],new A.c6b()).gt(0)>1)w+=1.5
for(t=[d,e],s=t.length,q=0;q<s;++q){p=t[q]
for(o=0;o<p.length;++o){n=p[o]
if(n.a!==D.bW){n=n.c
m=n==="and"||n==="then"}else m=!0
if(m&&k.$1(C.b.b_(p,0,o))>0&&k.$1(C.b.dF(p,o))>0){n=p[o].c
if(n===".")n=2
else n=n===","?0.9:0.7
w+=n}}}l=B.aB(new B.n(d,new A.c6c(),B.A(d).i("n<1>")))
if(l!=null){t=$.cTO()
s=l.c
t=t.b.test(s)&&j===0&&i===0}else t=!1
return t?w+1:w},
$S:z+16}
A.c6d.prototype={
$1(d){var w=A.uS(d).length
return w+(J.df(d,new A.c6e())?1:0)},
$S:z+17}
A.c6e.prototype={
$1(d){return d.z!=null||d.a===D.dO},
$S:z+0}
A.c67.prototype={
$1(d){return d.a===D.dN},
$S:z+0}
A.c68.prototype={
$1(d){return d.a===D.dN},
$S:z+0}
A.c69.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c6a.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c6b.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c6c.prototype={
$1(d){return d.a!==D.bW},
$S:z+0}
A.c63.prototype={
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
if(f===0)if(d.length!==0){v=$.a2J()
u=C.b.gE(d)
v=v.b.test(u.c)}if(v)t+=2.5
if(w){v=$.a2J()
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
if(p)if(r){w=$.a2J()
v=s.c
w=w.b.test(v)&&v!=="on"}if(w)t+=0.6
if(r&&p&&s.a===D.dN&&q.a!==D.bW)t+=0.5
r=d.length
w=!1
if(r!==0)if(f===r){r=$.cTO()
w=C.b.gG(d)
r=r.b.test(w.c)}else r=w
else r=w
if(r)t+=2.5
if(p){r=$.cTO()
p=s.c
r=r.b.test(p)&&f===d.length-1}else r=!1
return r?t+2.5:t},
$S:z+18}
A.c3P.prototype={
$1(d){return Math.abs(Math.log(d/this.a)/2.302585092994046)},
$S:167}
A.c4i.prototype={
$1(d){return d.a===D.ak},
$S:z+0}
A.c4j.prototype={
$1(d){return d.a===D.dN},
$S:z+0}
A.c4k.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.c4p.prototype={
$1(d){var w=d.x
w.toString
return w},
$S:z+19}
A.c4q.prototype={
$1(d){return d.e},
$S:356}
A.c4r.prototype={
$1(d){return d.a===D.dO},
$S:z+0}
A.c4s.prototype={
$1(d){var w,v
if(!d.r){w=d.b
v=this.a.b[1]
v.toString
v=w.toLowerCase()===C.c.U(v)
w=v}else w=!1
return w},
$S:6}
A.c4t.prototype={
$1(d){return d.y},
$S:z+0}
A.c6l.prototype={
$1(d){return d.a!==D.bW},
$S:z+0}
A.c6m.prototype={
$1(d){return d.b},
$S:z+4}
A.c5y.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c6y.prototype={
$1(d){return C.c.b9("@",C.c.P(this.a,0,d)).gt(0)},
$S:27}
A.c6z.prototype={
$1(d){var w=B.b("(?:^| )(?:"+d+") @",!0,!1).q(this.a)
return w==null?null:this.b[this.c.$1(w.gbj()-1)].a},
$S:71}
A.c6B.prototype={
$1(d){var w,v=B.b("(?:^| )(?:"+d+") (?:my |the )?((?:revolut|monzo|starling|venmo|cash app|cashapp|zelle|wise|chase|n26|barclays|hsbc|lloyds|natwest|santander|halifax|nationwide|citi|citibank|wells fargo|capital one|bank of america|bofa|chime|ally|marcus|paypal|pay pal|klarna|apple pay|apple cash|google pay|skrill|bunq|vivid|piggy bank|[a-z]+ (?:account|card|fund)|savings|savings account|checking|credit card|cash))(?= |$)",!0,!1).q(this.a)
if(v==null)w=null
else{w=v.b[1]
w.toString
w="missing:"+A.lc(w)}return w},
$S:71}
A.c6n.prototype={
$1(d){return d.a===D.ak},
$S:z+0}
A.c6o.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.c6p.prototype={
$1(d){return d.a!==this.a.a},
$S:12}
A.c6q.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.c6r.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.bFc.prototype={
$1(d){return d.e},
$S:2}
A.bEA.prototype={
$2(d,e){return C.e.bn(Math.abs(d.a),Math.abs(e.a))},
$S:151}
A.bEB.prototype={
$1(d){var w=Math.abs(d.a),v=this.a
return w===v||C.e.a6(w,100)===v},
$S:2}
A.bEC.prototype={
$1(d){return d.x!=null&&d.w!=null},
$S:2}
A.bED.prototype={
$2(d,e){return C.e.bn(e.length,d.length)},
$S:62}
A.bEE.prototype={
$1(d){return d.a===this.a.b&&!d.r},
$S:6}
A.bEF.prototype={
$2(d,e){return C.e.bn(d.a,e.a)},
$S:1285}
A.bER.prototype={
$1(d){return d.Q},
$S:z+0}
A.bES.prototype={
$1(d){return d.dy},
$S:2}
A.bET.prototype={
$1(d){return d.db!=null},
$S:2}
A.bF3.prototype={
$1(d){return d.a===D.ak},
$S:z+0}
A.bF4.prototype={
$1(d){return d.b},
$S:z+4}
A.bF5.prototype={
$1(d){return d.db!=null&&d.dx!=null},
$S:2}
A.bF6.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bF7.prototype={
$1(d){return d!==this.a},
$S:2}
A.bF8.prototype={
$1(d){return!C.b.j(this.a,d)},
$S:2}
A.bF9.prototype={
$1(d){return!C.b.j(this.a.a,d)},
$S:2}
A.bFa.prototype={
$1(d){return!d.e&&d.db!=null&&d.dx!=null},
$S:2}
A.bEU.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bEz.prototype={
$1(d){var w=$.cTH()
return!w.b.test(d.c)},
$S:z+0}
A.bEd.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bEe.prototype={
$1(d){return d.a===D.dN},
$S:z+0}
A.bEf.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.bEp.prototype={
$1(d){return d.a===D.iN},
$S:z+0}
A.bEq.prototype={
$1(d){return d.a===D.iN},
$S:z+0}
A.bEr.prototype={
$1(d){return d.a===D.dO},
$S:z+0}
A.bEs.prototype={
$1(d){return d.at},
$S:2}
A.bEt.prototype={
$1(d){return d.c},
$S:z+4}
A.bEu.prototype={
$1(d){return d.e.c},
$S:z+3}
A.bEv.prototype={
$1(d){return A.lc(d.c)},
$S:z+4}
A.bEN.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bEO.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bHh.prototype={
$2(d,e){var w,v=B.c([],x.U),u=d.b,t=u[1],s=["the",(t==null?u[2]:t)==="top"?"first":"last","one"],r=s.length,q=0
for(;q<r;++q){w=s[q]
v.push(A.oQ(w,w))}return v},
$S:z+1}
A.bHi.prototype={
$1(d){return!d.e&&A.LC(d).j(0,this.a.b[1])},
$S:2}
A.bHj.prototype={
$1(d){return d.e},
$S:2}
A.bHu.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bHC.prototype={
$1(d){return d.dy},
$S:2}
A.bHK.prototype={
$1(d){var w=this.a.rH(d)
return w==null?null:B.aB(w.a)},
$S:152}
A.bHM.prototype={
$1(d){var w=B.b("^(?:that|it|this|them|those)?$",!0,!1),v=C.c.U(d)
return w.b.test(v)},
$S:3}
A.bHJ.prototype={
$2(d,e){this.a.p5(d)
J.rr(d,e)
this.b.r.C(0,d)
return!0},
$S:1286}
A.bHD.prototype={
$1(d){return d.c==="as"},
$S:z+0}
A.bHE.prototype={
$1(d){return d.bq(this.a)},
$S:9}
A.bHL.prototype={
$1(d){return this.a.fc(this.b,this.c.ml(d))},
$S:1287}
A.bHF.prototype={
$1(d){return d.bq(this.a.$1(d))},
$S:9}
A.bHG.prototype={
$1(d){var w=this
if(w.a)d.go=w.b-w.c
d.bq(w.b)},
$S:9}
A.bHH.prototype={
$1(d){return d.bq(Math.abs(d.a)-this.a)},
$S:9}
A.bHI.prototype={
$1(d){return d.bq(Math.abs(d.a)-this.a)},
$S:9}
A.bHk.prototype={
$1(d){return d.a===D.ak},
$S:z+0}
A.bHl.prototype={
$1(d){return d.bq(Math.abs(d.a)-this.a)},
$S:9}
A.bHm.prototype={
$1(d){return d.bq(Math.abs(d.a)+this.a)},
$S:9}
A.bHn.prototype={
$1(d){return d.bq(this.a.$1(d))},
$S:9}
A.bHo.prototype={
$1(d){var w=d.a,v=this.a.e
v.toString
return d.bq(Math.abs(w)*v)},
$S:9}
A.bHp.prototype={
$1(d){return d.bq(Math.abs(d.a)-this.a.fc(this.b,D.cm))},
$S:9}
A.bHq.prototype={
$1(d){var w=Math.abs(d.a),v=C.h.a4(w*this.a/100),u=this.b
if(u&&C.c.j(this.c,"tip"))d.go=v
d.bq(w+(u?v:-v))},
$S:9}
A.bHr.prototype={
$1(d){return d.bq(C.h.a4(Math.abs(d.a)*(100-this.a)/100))},
$S:9}
A.bHs.prototype={
$1(d){return d.bq(Math.abs(d.a)*this.a)},
$S:9}
A.bHt.prototype={
$1(d){return d.bq(this.a.$1(d))},
$S:9}
A.bHv.prototype={
$1(d){var w=this.a
d.go=w-Math.abs(d.a)
d.bq(w)},
$S:9}
A.bHw.prototype={
$1(d){return d.bq(Math.abs(d.a)-this.a)},
$S:9}
A.bHx.prototype={
$1(d){return Math.abs(d.a)===this.a.fc(this.b[0],this.c.ml(d))},
$S:2}
A.bHy.prototype={
$1(d){return d.bq(this.a.fc(this.b[1],this.c.ml(d)))},
$S:9}
A.bHz.prototype={
$1(d){return C.e.a6(Math.abs(d.a),100)===this.a[0].e},
$S:2}
A.bHA.prototype={
$1(d){var w=this.a[1].e
w.toString
return d.bq(w*100+C.e.S(Math.abs(d.a),100))},
$S:9}
A.bHB.prototype={
$1(d){var w=this.b.h(0,d)
w.toString
return d.bq(this.a.fc(w,this.c.ml(d)))},
$S:9}
A.bId.prototype={
$1(d){var w,v=C.b.hN(this.a,d)
if(v<0||v>3)return null
w=D.Od[v]
return B.c([D.uK,A.oQ(w,w),D.Fn],x.U)},
$S:z+20}
A.bI5.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
if(t==null){u=u[2]
u.toString}else u=t
w=A.cX(u)
u=this.a
A.a1Y(w,u.d,!1)
t=w.a
t=B.a3(new B.n(t,new A.bI3(),B.A(t).i("n<1>")))
v=t==null?null:t.w
if(v==null)return null
return this.b.$1(new A.bI4(u,v))},
$S:z+2}
A.bI3.prototype={
$1(d){return d.a===D.dN},
$S:z+0}
A.bI4.prototype={
$1(d){var w=this.a.gr1(),v=d.d
return C.e.a6(w.dn(B.ah(B.K(v),B.U(v),B.aa(v),0,0,0,0)).a,864e8)===this.b},
$S:2}
A.bI6.prototype={
$2(d,e){var w,v=d.b,u=v[1]
if(u==null){v=v[2]
v.toString}else v=u
w=this.a.a.qR(v)
return w==null?null:this.b.$1(new A.bI2(w))},
$S:z+2}
A.bI2.prototype={
$1(d){return d.ax===this.a},
$S:2}
A.bI7.prototype={
$1(d){return d.dx!=null},
$S:2}
A.bI8.prototype={
$1(d){return d.c==="the"},
$S:z+0}
A.bI9.prototype={
$2(d,e){return this.a.length===2?D.deJ:D.cHt},
$S:z+1}
A.bIa.prototype={
$2(d,e){return B.c([e[0],e[1],D.Fm],x.U)},
$S:z+1}
A.bIb.prototype={
$2(d,e){var w=this.a,v=C.b.hN(w,new A.bI1(d)),u=v+(d.b[1]==="before"?-1:1)
if(v<0||u<0||u>=w.length||u>3)return null
w=D.Od[u]
return B.c([D.uK,A.oQ(w,w),D.Fn],x.U)},
$S:z+2}
A.bI1.prototype={
$1(d){return A.LC(d).j(0,this.a.b[2])},
$S:2}
A.bIc.prototype={
$2(d,e){var w=C.b.hN(e,new A.bI0()),v=B.c([C.b.gE(e)],x.U)
C.b.C(v,C.b.dF(e,w))
v.push(D.Fo)
C.b.C(v,C.b.b_(e,2,w))
return v},
$S:z+1}
A.bI0.prototype={
$1(d){var w=d.c
return w==="was"||w==="were"},
$S:z+0}
A.bHg.prototype={
$1(d){var w,v=d==null?null:this.a.rH(d),u=!1
if(v!=null)if(v.b==="ref"){w=v.a
if(w.length===1){u=C.b.gT(w)
u=!(u.x!=null&&u.w!=null)}}return u?C.b.gT(v.a):null},
$S:1288}
A.bH_.prototype={
$1(d){return d.e=!1},
$S:9}
A.bH0.prototype={
$1(d){return d.bq(C.h.eY(Math.abs(d.a)/100)*100)},
$S:9}
A.bH1.prototype={
$1(d){return d.e=!1},
$S:9}
A.bH8.prototype={
$1(d){return d.bq(d===this.a?this.b:this.c)},
$S:9}
A.bH9.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)&&Math.abs(d.a)===this.a.fc(this.b[0],this.c.ml(d))
else w=!1
return w},
$S:2}
A.bHa.prototype={
$1(d){return d.bq(this.a.fc(this.b[1],this.c.ml(d)))},
$S:9}
A.bHb.prototype={
$1(d){return d.bq(this.a.fc(this.b,this.c.ml(d)))},
$S:9}
A.bHc.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.bHd.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:34}
A.bHe.prototype={
$1(d){return d.bq(this.a)},
$S:9}
A.bHf.prototype={
$1(d){return d.bq(Math.abs(d.a)*this.a)},
$S:9}
A.bH2.prototype={
$1(d){return Math.abs(d.a)<=this.a},
$S:2}
A.bH3.prototype={
$1(d){var w=d.a,v=this.b
v=this.a?v:-v
return d.bq(Math.abs(w)+v)},
$S:9}
A.bH4.prototype={
$1(d){return d.bq(C.h.a4(Math.abs(d.a)/this.a))},
$S:9}
A.bH5.prototype={
$1(d){return d.bq(C.h.a4(Math.abs(d.a)/this.a))},
$S:9}
A.bH6.prototype={
$1(d){var w=this.a
d.go=w-this.b
d.bq(w)},
$S:9}
A.bH7.prototype={
$1(d){var w,v=this,u=B.b("\\btip\\b",!0,!1)
if(u.b.test(v.a))d.go=v.b
u=d.a
w=v.b
if(v.c!=null)w=-w
d.bq(Math.abs(u)+w)},
$S:9}
A.bHN.prototype={
$1(d){return!(d.x!=null&&d.w!=null)},
$S:2}
A.bHO.prototype={
$1(d){d.fw(this.a.a)
d.y=null
return d},
$S:9}
A.bHP.prototype={
$1(d){var w=B.b("^(?:at|for|on|with)$",!0,!1)
return w.b.test(d.c)},
$S:z+0}
A.bHT.prototype={
$1(d){return d.a===D.dN},
$S:z+0}
A.bHU.prototype={
$1(d){return d.e=!1},
$S:9}
A.bHV.prototype={
$1(d){return!(d.x!=null&&d.w!=null)},
$S:2}
A.bHW.prototype={
$1(d){return d.e=!1},
$S:9}
A.bHX.prototype={
$1(d){return d.e=!1},
$S:9}
A.bHY.prototype={
$1(d){return d.e=!1},
$S:9}
A.bHZ.prototype={
$1(d){var w=this.a
d.z=w.z
d.d=w.d},
$S:9}
A.bI_.prototype={
$1(d){return!(d.x!=null&&d.w!=null)&&!d.at},
$S:2}
A.bHQ.prototype={
$2(d,e){return d+e.a},
$S:34}
A.bHR.prototype={
$1(d){var w
if(d!==C.b.gE(this.a))d.e=!1
else{d.a=this.b
w=this.c
if(w.length!==0)d.c=A.lc(w)}},
$S:9}
A.bHS.prototype={
$1(d){return d.bq(d===this.a?this.b:this.c)},
$S:9}
A.bIv.prototype={
$2(d,e){return new A.bz(D.a_,d.b,"",e,null,!0,!0,0,null,!1,null,!1)},
$S:z+21}
A.bIw.prototype={
$1(d){var w=this.b.a,v=B.A(w).i("n<1>")
w=B.x(new B.n(w,new A.bIx(),v),v.i("w.E"))
return this.a.fc(d,w)},
$S:z+22}
A.bIx.prototype={
$1(d){return d.a===D.ak},
$S:z+0}
A.bIj.prototype={
$2(d,e){return B.c([C.b.gE(e)],x.U)},
$S:z+1}
A.bIk.prototype={
$2(d,e){return B.c([C.b.gE(e)],x.U)},
$S:z+1}
A.bIl.prototype={
$2(d,e){var w,v=d.b[2]
v.toString
w=B.as(v,null)
return w>1&&!C.b.gG(e).f?B.c([this.a.$2(C.b.gE(e),this.b.$1(C.b.gE(e))*w)],x.U):null},
$S:z+2}
A.bIn.prototype={
$2(d,e){var w,v=this.a.$1(C.b.gE(e)),u=d.b,t=u[3]
t.toString
w=B.as(t,null)
t=C.b.gE(e)
return B.c([this.b.$2(t,C.h.a4(v*(u[2]==="plus"?100+w:100-w)/100))],x.U)},
$S:z+1}
A.bIo.prototype={
$2(d,e){var w=B.A(e).i("n<1>"),v=B.x(new B.n(e,new A.bIi(),w),w.i("w.E")),u=this.a.$1(C.b.gE(v))-this.b.fc(C.b.gG(v),D.cm)
return u>0?B.c([this.c.$2(C.b.gE(v),u)],x.U):null},
$S:z+2}
A.bIi.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bIp.prototype={
$2(d,e){var w,v=B.A(e).i("n<1>"),u=B.x(new B.n(e,new A.bIh(),v),v.i("w.E"))
v=d.b[2]
v.toString
w=B.as(v,null)
return w>1?B.c([this.a.$2(C.b.gE(u),this.b.$1(C.b.gE(u))*w)],x.U):null},
$S:z+2}
A.bIh.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bIq.prototype={
$2(d,e){var w=C.b.kR(e,new A.bIg()),v=C.b.gE(e),u=this.b.fc(C.b.gE(e),D.cm),t=d.b[3]
t.toString
t=B.c([this.a.$2(v,u*B.as(t,null))],x.U)
if(w===C.b.gE(e))t.push(w)
return t},
$S:z+1}
A.bIg.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bIr.prototype={
$2(d,e){var w,v,u,t,s,r,q=d.b,p=q[1]
p.toString
w=B.as(p,null)
p=!0
if(w>=2)if(!C.b.gE(e).f){p=B.b("s ",!0,!1)
v=q[2]
v.toString
p=!p.b.test(v)}if(p)return null
u=C.b.kR(e,new A.bIf())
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
A.bIf.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bIs.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bIt.prototype={
$2(d,e){var w=B.b("\\bback\\b|\\bowes? me\\b",!0,!1),v=d.b[0]
v.toString
if(!w.b.test(v))return null
this.a.a=C.b.kR(e,new A.bIe())
return B.c([],x.U)},
$S:z+2}
A.bIe.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bIu.prototype={
$2(d,e){var w=this,v=w.a.$1(C.b.gE(e))-w.b.fc(w.c,D.cm)
return v>0?B.c([w.d.$2(C.b.gE(e),v)],x.U):null},
$S:z+2}
A.bIm.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.aHN.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aHO.prototype={
$1(d){return d.a===D.ak},
$S:z+0}
A.aHU.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.aHH.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k=B.c([],x.o),j=new A.aHI(B.H(x.N),k)
for(w=this.a.b,v=w.length,u=0;u<w.length;w.length===v||(0,B.o)(w),++u){t=w[u]
s=C.c.U(t.b.toLowerCase())
j.$2(s,t)
j.$2(s+" account",t)
j.$2(s+" pot",t)
j.$2(s+" fund",t)
if(C.c.bK(s," account"))j.$2(C.c.P(s,0,s.length-8),t)
r=C.b.gE(s.split(" "))
if(B.eo(s," ",0)&&r.length>4)j.$2(r,t)
if(!B.eo(s," ",0)&&s.length>6)j.$2(C.c.P(s,0,3)+" "+C.c.a7(s,3),t)}for(u=0;u<6;++u){q={}
v=D.cyq[u]
q.a=null
p=v.a
q.a=v.b
for(o=w.length,n=p!=="",m=0;m<w.length;w.length===o||(0,B.o)(w),++m){t=w[m]
l=C.c.bW(t.b.toLowerCase(),B.b("[^\\w\xe4\xf6\xfc\xdf]+",!0,!1))
if(n&&t.c===p||C.b.A(l,new A.aHF(q))){for(o=J.a_(v.c);o.k();)j.$2(o.gu(),t)
break}}}C.b.ci(k,new A.aHG())
return k},
$S:355}
A.aHI.prototype={
$2(d,e){if(d.length>1&&this.a.D(0,d))this.b.push(new B.d(d,e))},
$S:273}
A.aHF.prototype={
$1(d){return J.df(this.a.a,new A.aHE(d))},
$S:3}
A.aHE.prototype={
$1(d){var w=this.a
return d.length<4?w===d:C.c.aa(w,d)},
$S:3}
A.aHG.prototype={
$2(d,e){return C.e.bn(e.a.length,d.a.length)},
$S:347}
A.aHP.prototype={
$1(d){return d.a==="konto"},
$S:12}
A.aHQ.prototype={
$1(d){return d.d},
$S:12}
A.aHJ.prototype={
$1(d){return d.a==="cash"},
$S:339}
A.aHV.prototype={
$1(d){return d.a==="savings"},
$S:339}
A.aHW.prototype={
$1(d){return!d.d},
$S:12}
A.aHS.prototype={
$1(d){var w=d.b,v=this.a.b
return w.toLowerCase()===v&&v.length>3},
$S:12}
A.aHT.prototype={
$2(d,e){var w,v=null,u=this.a,t=A.LS(u.b)!=null&&!D.eJz.j(0,u.b),s=this.b,r=C.c.oK(C.c.P(s.gc_(),0,d.b.index))
if(t){w=B.b("(?:from|to|into|onto|out of|in|with|in my|to my|from my|the|for)$",!0,!1)
w=!w.b.test(r)}else w=!1
if(w)return v
if(u.b==="account"){w=B.b("^ (?:fee|fees)",!0,!1)
s=C.c.a7(s.gc_(),d.gbj())
s=w.b.test(s)}else s=!1
if(s)return v
return B.c([new A.bz(D.y3,new B.ar(e,new A.aHR(),B.A(e).i("ar<1,i>")).a9(0," "),"",0,v,!1,!1,0,v,!1,u.a,!1)],x.U)},
$S:z+2}
A.aHR.prototype={
$1(d){return d.b},
$S:z+4}
A.aHK.prototype={
$1(d){return d.a===D.ak},
$S:z+0}
A.aHL.prototype={
$1(d){return d.c},
$S:z+4}
A.aHM.prototype={
$1(d){return!d.r&&A.xw(d.b)===A.xw(this.a.c)},
$S:6}
A.aHC.prototype={
$1(d){var w=$.dj4()
return!w.b.test(d.c)},
$S:z+0}
A.aHD.prototype={
$1(d){return d.b},
$S:z+4}
A.bTp.prototype={
$1(d){var w=d.h(0,2)
if(w==null)w="loan"
return"paid back "+w+" "+B.e(d.h(0,1))},
$S:0}
A.bTq.prototype={
$1(d){return B.e(d.h(0,1))+" paid me back "+B.e(d.h(0,2))},
$S:0}
A.bTr.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bTC.prototype={
$1(d){return"refund bottles "+B.e(d.h(0,1))},
$S:0}
A.bTN.prototype={
$1(d){return"refund water bill "+B.e(d.h(0,1))},
$S:0}
A.bTY.prototype={
$1(d){return"earned "+B.e(d.h(0,1))+" babysitting"},
$S:0}
A.bU8.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bU9.prototype={
$1(d){var w=d.h(0,1)
w.toString
return A.dd(A.cX(w).a).length!==0?"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2)):""},
$S:0}
A.bUa.prototype={
$1(d){var w,v=$.cYg
if(v!=null)if(v!==""){w=d.h(0,2)
w.toString
w=!A.bTm(v,w)
v=w}else v=!1
else v=!0
return v?"refund "+B.e(d.h(0,2))+" "+B.e(d.h(0,1)):""},
$S:0}
A.bUb.prototype={
$1(d){return"refund "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bUc.prototype={
$1(d){var w=d.h(0,1)==="class action"?"settlement":d.h(0,1)
return"refund from "+B.e(w)+" "+B.e(d.h(0,2))},
$S:0}
A.bTs.prototype={
$1(d){return"refund "+B.e(d.h(0,2))+" "+B.e(d.h(0,3))},
$S:0}
A.bTt.prototype={
$1(d){return"refund expenses "+B.e(d.h(0,1))},
$S:0}
A.bTu.prototype={
$1(d){var w=d.h(0,1)
if(w==null)w=d.h(0,3)
if(w==null)w=""
return"refund "+w+" "+B.e(d.h(0,2))},
$S:0}
A.bTv.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bTw.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bTx.prototype={
$1(d){return"cashback "+B.e(d.h(0,1))},
$S:0}
A.bTy.prototype={
$1(d){return"made "+B.e(d.h(0,1))+" in tips"},
$S:0}
A.bTz.prototype={
$1(d){return"earned "+B.e(d.h(0,2))},
$S:0}
A.bTA.prototype={
$1(d){return"sold "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bTB.prototype={
$1(d){return"sold "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bTD.prototype={
$1(d){return"sold "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bTE.prototype={
$1(d){return B.e(d.h(0,1))+" gave me "+B.e(d.h(0,2))},
$S:0}
A.bTF.prototype={
$1(d){return"refund found "+B.e(d.h(0,1))},
$S:0}
A.bTG.prototype={
$1(d){var w,v=d.h(0,1)
if(v==null)v=d.h(0,3)
w=d.h(0,2)
if(w==null)w=d.h(0,4)
return"gave "+B.e(v)+" "+B.e(w)},
$S:0}
A.bTH.prototype={
$1(d){return"refund tax "+B.e(d.h(0,1))},
$S:0}
A.bTI.prototype={
$1(d){return"earned "+B.e(d.h(0,2))+" from "+B.e(d.h(0,1))},
$S:0}
A.bTJ.prototype={
$1(d){return"earned "+B.e(d.h(0,2))+" from "+B.e(d.h(0,1))},
$S:0}
A.bTK.prototype={
$1(d){return"earned "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bTL.prototype={
$1(d){return"sold "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bTM.prototype={
$1(d){return"refund "+B.e(d.h(0,2))+" "+B.e(d.h(0,3))},
$S:0}
A.bTO.prototype={
$1(d){return B.e(d.h(0,1))+" gave me "+B.e(d.h(0,2))},
$S:0}
A.bTP.prototype={
$1(d){return B.e(d.h(0,2))+" gave me "+B.e(d.h(0,1))},
$S:0}
A.bTQ.prototype={
$1(d){return"got "+B.e(d.h(0,1))+" for my birthday"},
$S:0}
A.bTR.prototype={
$1(d){return"received "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bTS.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bTT.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
v=A.br(v)
if(d.h(0,2)==null)w=0
else{w=d.h(0,2)
w.toString
w=A.br(w)}return"refund rent deposit "+C.h.ao(v-w,2)},
$S:0}
A.bTU.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bTV.prototype={
$1(d){var w,v=$.axr(),u=d.h(0,0)
u.toString
if(v.b.test(u)){v=d.h(0,2)
v.toString
v=A.br(v)
u=d.h(0,3)
u.toString
u=v>A.br(u)
v=u}else v=!1
if(v){v=d.h(0,1)
u=d.h(0,2)
u.toString
u=A.br(u)
w=d.h(0,3)
w.toString
w=B.e(v)+" "+C.h.ao(u-A.br(w),2)
v=w}else{v=d.h(0,0)
v.toString}return v},
$S:0}
A.bTW.prototype={
$1(d){var w=d.h(0,3)
if(w==null)w=d.h(0,1)
return"refund from "+B.e(w)+" "+B.e(d.h(0,2))},
$S:0}
A.bTX.prototype={
$1(d){var w=d.h(0,1)
w.toString
return"refund "+C.c.F(w,B.b(" (?:company|provider)",!1,!1)," bill")+" "+B.e(d.h(0,2))},
$S:0}
A.bTZ.prototype={
$1(d){return"received "+B.e(d.h(0,2))+" for "+B.e(d.h(0,1))},
$S:0}
A.bU_.prototype={
$1(d){return B.e(d.h(0,2))+" gave me "+B.e(d.h(0,1))},
$S:0}
A.bU0.prototype={
$1(d){return B.e(d.h(0,1))+" paid me back "+B.e(d.h(0,2))},
$S:0}
A.bU1.prototype={
$1(d){return"made "+B.e(d.h(0,1))+" in tips"},
$S:0}
A.bU2.prototype={
$1(d){return"earned "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bU3.prototype={
$1(d){return"refund bottles "+B.e(d.h(0,1))},
$S:0}
A.bU4.prototype={
$1(d){var w=d.h(0,2)
if(w==null)w=""
return"refund "+w+" "+B.e(d.h(0,1))},
$S:0}
A.bU5.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bU6.prototype={
$1(d){var w=B.b("\\b(?:back|returned|refunded|gave|sent)\\b",!1,!1),v=d.h(0,0)
v.toString
if(w.b.test(v)){w=d.h(0,1)
w.toString
w=C.c.j(w,"down")?"payment":"rent deposit"
w="refund "+w+" "+B.e(d.h(0,2))}else{w=d.h(0,0)
w.toString}return w},
$S:0}
A.bU7.prototype={
$1(d){return B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bTn.prototype={
$1(d){var w=this.a
return C.b.A(d.e.a,w.gb6(w))},
$S:z+3}
A.bTo.prototype={
$1(d){return C.b.j(d.e.a,"tools")},
$S:z+3}
A.bTj.prototype={
$1(d){var w=B.aG(["food","eat","groceries"],x.N)
return C.b.A(d.e.a,w.gb6(w))},
$S:z+3}
A.bUd.prototype={
$1(d){var w,v=this.a.a
switch(v){case"$1 repair":v=B.e(d.b[1])+" repair"
break
case"$1|$2":v=d.b
w=v[2]
v=w==null?"":B.e(v[1])+" "+B.e(w)+" "
break
default:break}return v},
$S:0}
A.bUe.prototype={
$1(d){var w=$.cTJ()
return w.b.test(d)&&A.dd(A.cX(d).a).length!==0},
$S:3}
A.bTk.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[3])+" minus "+B.e(w[2])},
$S:0}
A.bTl.prototype={
$1(d){d.toString
return A.br(d)},
$S:1292}
A.bVw.prototype={
$1(d){return d.length!==0},
$S:3}
A.bYv.prototype={
$1(d){return!C.c.j(d.c.toLowerCase(),this.a)},
$S:2}
A.bYd.prototype={
$1(d){return d.b.toLowerCase()===this.a.toLowerCase()},
$S:6}
A.bZq.prototype={
$1(d){var w=B.b("[\\s,.]+",!1,!1)
return C.c.U(B.B(d,w," "))},
$S:21}
A.bZp.prototype={
$1(d){return this.a.$1(C.c.F(A.E6(d),$.d3f(),""))},
$S:21}
A.bZo.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
w=A.br(u)-e
if(w>0&&e>0)v=B.e(v[1])+C.h.ao(w,2)
else{v=v[0]
v.toString}return v},
$S:1293}
A.bYw.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bYx.prototype={
$1(d){return B.e(d.b[1])+"water bill "},
$S:0}
A.bYy.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])+" "+B.e(w[3])},
$S:0}
A.bYz.prototype={
$1(d){var w=d.b,v=w[1]
if(v==null)v=""
return"birthday gift "+v+" "+B.e(w[2])},
$S:0}
A.bYA.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bYB.prototype={
$1(d){return"I "+B.e(d.b[1])+" "},
$S:0}
A.bYC.prototype={
$1(d){var w=d.b
return"got "+B.e(w[1])+" from "+B.e(w[2])+", got "+B.e(w[3])+" from "+B.e(w[4])},
$S:0}
A.bYN.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])+", "+B.e(w[3])+" "+B.e(w[4])},
$S:0}
A.bYY.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bZ8.prototype={
$1(d){var w=$.d33(),v=d.b,u=v[1]
u.toString
if(w.b.test(u)){w=v[0]
w.toString}else w=B.e(v[1])+", "+B.e(v[2])
return w},
$S:0}
A.bZj.prototype={
$1(d){var w=d.b
return"refund from "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bZk.prototype={
$1(d){var w=d.b
return"refund from "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bZl.prototype={
$1(d){var w=d.b
return"paid "+B.e(w[2])+" for "+B.e(w[1])},
$S:0}
A.bZm.prototype={
$1(d){var w=d.b
return"refund "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bZn.prototype={
$1(d){var w=d.b
return"got "+B.e(w[2])+" from "+B.e(w[1])},
$S:0}
A.bYD.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])},
$S:0}
A.bYE.prototype={
$1(d){var w=d.b
return"earned "+B.e(w[2])+" for "+B.e(w[1])},
$S:0}
A.bYF.prototype={
$1(d){var w=d.b,v=w[1]
if(v==null){v=w[2]
v.toString}if(A.br(v)>=70){v=w[1]
if(v==null){v=w[2]
v.toString}v=A.br(v)<=250}else v=!1
if(v){w=w[0]
w.toString
w=C.c.F(w,B.b("boots",!1,!1),"pair of boots")}else{w=w[0]
w.toString}return w},
$S:0}
A.bYG.prototype={
$1(d){var w=d.b,v=w[1]
return"took "+B.e(v==null?w[2]:v)+" out of "},
$S:0}
A.bYH.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])},
$S:0}
A.bYI.prototype={
$1(d){var w,v=d.b,u=v[1]
u.toString
u=A.br(u)
w=v[2]
w.toString
if(u>A.iG(w)){v=v[1]
v.toString}else{v=v[0]
v.toString}return v},
$S:0}
A.bYJ.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.br(u)
w=v[1]
w.toString
if(u<A.br(w))v=" "+B.e(v[2])
else{v=v[0]
v.toString}return v},
$S:0}
A.bYK.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.br(u)
w=v[1]
w.toString
if(u<A.br(w))v=" "+B.e(v[2])
else{v=v[0]
v.toString}return v},
$S:0}
A.bYL.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bYM.prototype={
$1(d){var w=d.b
return"sold "+B.e(w[1])+" for "+B.e(w[2])},
$S:0}
A.bYO.prototype={
$1(d){var w=d.b,v=w[3]
return B.e(v)+" "+B.e(w[1])+", "+B.e(v)+" "+B.e(w[2])},
$S:0}
A.bYP.prototype={
$1(d){var w=d.b,v=w[1]
v.toString
if(A.dd(A.cX(v).a).length!==0){v=w[2]
v.toString
v=A.dd(A.cX(v).a).length!==0}else v=!1
if(v)w=B.e(w[1])+" "+B.e(w[3])+", "+B.e(w[2])+" "+B.e(w[4])
else{w=w[0]
w.toString}return w},
$S:0}
A.bYQ.prototype={
$1(d){return"paid "+B.e(d.b[1])+" with tip"},
$S:0}
A.bYR.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bYS.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bYT.prototype={
$1(d){var w=d.b
return B.e(w[1])+" each for "+B.e(w[2])},
$S:0}
A.bYU.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bYV.prototype={
$1(d){var w=d.b
return B.e(w[2])+" payment "+B.e(w[1])},
$S:0}
A.bYW.prototype={
$1(d){return"and "+B.e(d.b[1])+" too"},
$S:0}
A.bYX.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+" in a new category "+B.e(v)},
$S:0}
A.bYZ.prototype={
$1(d){var w=d.b
return B.e(w[1])+" minus "+B.e(w[2])},
$S:0}
A.bZ_.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.br(u)
w=v[1]
w.toString
if(u>A.br(w)){v=v[2]
v.toString}else{v=v[0]
v.toString}return v},
$S:0}
A.bZ0.prototype={
$1(d){return B.e(d.b[1])+" "},
$S:0}
A.bZ1.prototype={
$1(d){return"split it between "+B.e(d.b[1])},
$S:0}
A.bZ2.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bZ3.prototype={
$1(d){var w=d.b[1]
return w==null?"":w},
$S:0}
A.bZ4.prototype={
$1(d){var w=d.h(0,1)
w.toString
return w},
$S:0}
A.bZ5.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bZ6.prototype={
$1(d){return B.e(d.b[1])+"at "},
$S:0}
A.bZ7.prototype={
$1(d){return"that's "+B.e(d.b[1])},
$S:0}
A.bZ9.prototype={
$1(d){var w=d.b,v=w[2],u=w[1]
return"gift for "+B.e(v)+" "+B.e(u)+", gift for "+B.e(w[3])+" "+B.e(u)},
$S:0}
A.bZa.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+", "+B.e(v)+" "+B.e(w[3])},
$S:0}
A.bZb.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+", "+B.e(v)+" "+B.e(w[3])},
$S:0}
A.bZc.prototype={
$1(d){var w=d.h(0,1)
w.toString
return C.h.ao(A.br(w)/2,2)},
$S:0}
A.bZd.prototype={
$1(d){return" "+B.e(d.b[1])},
$S:0}
A.bZe.prototype={
$1(d){var w=d.b[2]
w.toString
return w},
$S:0}
A.bZf.prototype={
$1(d){return"on "+B.e(d.b[1])+" "},
$S:0}
A.bZg.prototype={
$1(d){var w=d.b
return B.e(w[1])+" me back "+B.e(w[2])},
$S:0}
A.bZh.prototype={
$1(d){var w=d.b
return"refund for "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bZi.prototype={
$1(d){var w=d.b,v=w[2]
w=w[1]
w.toString
return B.e(v)+" "+C.h.ao(A.br(w)/2,2)},
$S:0}
A.bYu.prototype={
$2(d,e){return d+" "+C.h.ao(e,2)},
$S:1294}
A.bYt.prototype={
$1(d){var w=this.a
return w.gSr().j(0,d)?w.j6(d):null},
$S:71}
A.bYe.prototype={
$1(d){return C.c.U(d).length!==0},
$S:3}
A.bYs.prototype={
$2(d,e){var w
d.db=null
d.db=d.aS()
d.bq(e)
w=this.a
w.bL=w.aT=w.by=""
return new B.I(this.b,C.j,B.aG([d],x.a))},
$S:1295}
A.bYf.prototype={
$1(d){return d.e&&d.x!=null&&d.w!=null},
$S:2}
A.bYg.prototype={
$1(d){var w=this.a
return d.x===w||d.w===w},
$S:2}
A.bYi.prototype={
$1(d){return!d.e},
$S:2}
A.bYj.prototype={
$1(d){var w
if(d.length>2){w=this.a
w=d===w||d+"s"===w}else w=!1
return w},
$S:3}
A.bYk.prototype={
$1(d){return d.b===C.b.gE(this.a)+d.a},
$S:391}
A.bYl.prototype={
$1(d){return d.b.test(this.a)},
$S:82}
A.bYq.prototype={
$1(d){var w=this.a
return B.aB(new B.n(w,new A.bYr(C.c.U(d).toLowerCase()),B.A(w).i("n<1>")))},
$S:152}
A.bYr.prototype={
$1(d){var w=d.c,v=this.a
return w.toLowerCase()===v||C.b.j(B.c(w.toLowerCase().split(" "),x.s),v)},
$S:2}
A.bYm.prototype={
$1(d){return Math.abs(d.a)===this.a},
$S:2}
A.bYn.prototype={
$1(d){return d.y!=null},
$S:2}
A.bYo.prototype={
$1(d){return d.y},
$S:329}
A.bYp.prototype={
$1(d){return d.toLowerCase()===this.a.b[2].toLowerCase()},
$S:3}
A.bYh.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:34}
A.c_5.prototype={
$1(d){return d.b.test(this.a)},
$S:82}
A.c_e.prototype={
$1(d){return this.a[d.a].e&&!d.b.e},
$S:28}
A.c_f.prototype={
$1(d){return d.a},
$S:1296}
A.c_g.prototype={
$2(d,e){return e},
$S:22}
A.bZv.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bZR.prototype={
$1(d){var w=B.b("[^\\d.]",!1,!1)
w=B.dj(B.B(d,w,""))
return w==null?0:w},
$S:65}
A.bZy.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)&&!d.at
else w=!1
return w},
$S:2}
A.bZz.prototype={
$1(d){return d<J.aD(this.a)},
$S:20}
A.bZA.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:34}
A.bZJ.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.bZw.prototype={
$1(d){var w,v,u,t=B.c([],x.R)
for(w=J.a_(this.a);w.k();){v=w.gu()
if(v.e)u=!(v.x!=null&&v.w!=null)&&v.c.toLowerCase()===d
else u=!1
if(u)t.push(v)}return t},
$S:1297}
A.bZx.prototype={
$2(d,e){var w,v,u
for(w=d.length,v=0;v<d.length;d.length===w||(0,B.o)(d),++v){u=d[v]
u.db=null
u.db=u.aS()
e.$1(u)}w=this.a
w.bL=w.aT=w.by=""
return new B.I(this.b,C.j,B.bx(d,x.a))},
$S:1298}
A.bZK.prototype={
$1(d){return d.d=this.a},
$S:9}
A.bZL.prototype={
$1(d){return d.e},
$S:2}
A.bZM.prototype={
$1(d){return d.fw(this.a)},
$S:9}
A.bZN.prototype={
$1(d){return d.e=!1},
$S:9}
A.bZO.prototype={
$1(d){return d.bq(C.h.a4(Math.abs(d.a)/2))},
$S:9}
A.bZP.prototype={
$1(d){return d.bq(this.a)},
$S:9}
A.bZS.prototype={
$1(d){var w=B.c((""+d).split(""),x.s)
C.b.hb(w)
return C.b.hl(w)},
$S:43}
A.bZQ.prototype={
$1(d){var w=this.a
return d.bq((C.e.S(w,10)*10+C.e.a6(w,10))*100+C.e.S(this.b,100))},
$S:9}
A.bZB.prototype={
$1(d){return d.bq(C.h.a4(Math.abs(d.a)/2))},
$S:9}
A.bZC.prototype={
$1(d){return d.fw(this.a)},
$S:9}
A.bZD.prototype={
$1(d){var w=this.a.b[2]
w.toString
return d.as=A.lc(w)},
$S:9}
A.bZE.prototype={
$1(d){return d.e=!1},
$S:9}
A.bZF.prototype={
$1(d){return d.c.length!==0},
$S:2}
A.bZG.prototype={
$1(d){var w=!1
if(d.e)if(d.c.length!==0){w=this.a.b[1]
w.toString
w=A.E7(d,w)===Math.abs(d.a)}return w},
$S:2}
A.bZH.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.bZI.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.c_j.prototype={
$1(d){return C.b.A(this.a,new A.c_k(d))},
$S:3}
A.c_k.prototype={
$1(d){return d.c.toLowerCase()===this.a.toLowerCase()},
$S:2}
A.c_h.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.c_i.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.c_a.prototype={
$1(d){return B.e(d.b[1])+" everything except"},
$S:0}
A.c_b.prototype={
$1(d){return d.e},
$S:2}
A.c_c.prototype={
$1(d){return d.a===0},
$S:z+3}
A.c_d.prototype={
$1(d){return d.e},
$S:2}
A.bZT.prototype={
$0(){var w,v,u,t,s,r,q,p=B.c([],x.R)
for(w=B.bi(this.a,0,x.a),v=J.a_(w.a),w=w.b,u=new B.bO(v,w),t=this.b;u.k();){s=u.c
s=s>=0?new B.d(w+s,v.gu()):B.a4(B.aW())
r=s.a
q=s.b
p.push(A.B3(q,t.j2[r])?q:t.j2[r])}return p},
$S:233}
A.bZU.prototype={
$1(d){return A.OD(d,this.a)},
$S:2}
A.bZV.prototype={
$1(d){return d.e},
$S:2}
A.bZW.prototype={
$1(d){return A.OD(d,this.a)},
$S:2}
A.c_6.prototype={
$1(d){return d.length>2},
$S:3}
A.c_7.prototype={
$1(d){var w=this.a
return C.b.A(C.c.bW(d.c.toLowerCase(),B.b("[^a-z&]+",!1,!1)),w.gb6(w))},
$S:2}
A.c_8.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c_9.prototype={
$1(d){return d.e},
$S:2}
A.c_3.prototype={
$1(d){return C.c.U(C.c.F(d,B.b("^(?:the|my) ",!1,!1),""))},
$S:21}
A.c_4.prototype={
$1(d){return d.length!==0},
$S:3}
A.c_2.prototype={
$1(d){return C.b.A(this.a,new A.c_1(d))},
$S:3}
A.c_1.prototype={
$1(d){return d.c.toLowerCase()===this.a},
$S:2}
A.bZY.prototype={
$3(d,e,f){var w,v=d.z,u=v==null?null:v.c
if(u==null){v=this.a
u=B.ah(B.K(v),B.U(v),B.aa(v),0,0,0,0)}d.bq(C.h.a4(e/f))
v=B.ah(B.K(u),B.U(u)+f,B.aa(u)-1,0,0,0,0)
w=d.z
w=w==null?null:w.e
d.z=new B.f5(C.ay,1,u,v,w===!0)},
$S:1299}
A.bZX.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.c_0.prototype={
$1(d){var w,v=this.a
v.db=null
v.db=v.aS()
v.bq(Math.abs(v.a)*d)
w=this.b
w.bL=w.aT=w.by=""
return new B.I(this.c,C.j,B.aG([v],x.a))},
$S:462}
A.bZZ.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.c__.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c8x.prototype={
$1(d){var w=d.b
return B.e(w[2])+" my share is "+B.e(w[3])},
$S:0}
A.c8y.prototype={
$1(d){var w=this.a,v=w.a,u=d.h(0,0)
u.toString
w.a=v+(" "+C.c.U(u))
return" "},
$S:0}
A.c7A.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.c=A.br(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c7B.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.c=A.br(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c7C.prototype={
$1(d){return this.a.ay=!0},
$S:10}
A.c7N.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.cx=A.br(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c7Y.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1-A.br(C.c.F(u,B.b("[.,]+$",!1,!1),""))/100)},
$S:10}
A.c88.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1-A.br(C.c.F(u,B.b("[.,]+$",!1,!1),""))/100)},
$S:10}
A.c8j.prototype={
$1(d){var w,v,u=this.a
if(u.c==null){w=d.b
v=w[0]
v.toString
if(C.c.bK(v,"off")){v=B.b("\\d",!1,!1)
w=C.c.P(u.b,0,w.index)
w=v.b.test(w)}else w=!1}else w=!0
if(w)u.y*=0.5},
$S:10}
A.c8s.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1+A.br(C.c.F(u,B.b("[.,]+$",!1,!1),""))/100)},
$S:10}
A.c8t.prototype={
$1(d){var w=this.a,v=w.y,u=D.kt.h(0,d.b[1])
u.toString
w.y=v*(1-1/u)},
$S:10}
A.c8u.prototype={
$1(d){var w=this.a
w.y*=0.6666666666666666
w.as=!0},
$S:10}
A.c8v.prototype={
$1(d){var w=this.a,v=w.w,u=d.b,t=u[1]
u=t==null?u[2]:t
u.toString
return w.w=v+A.br(C.c.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c7D.prototype={
$1(d){},
$S:10}
A.c7E.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.br(C.c.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c7F.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.br(C.c.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c7G.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.br(C.c.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c7H.prototype={
$1(d){var w=this.a,v=d.b,u=v[1]
u.toString
w.e=A.br(C.c.F(u,B.b("[.,]+$",!1,!1),""))
v=v[2]
v.toString
w.f=A.br(C.c.F(v,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c7I.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.f=A.br(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c7J.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.f=A.br(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c7K.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.e=A.br(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c7L.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.e=A.br(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c7M.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.br(C.c.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c7O.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.br(C.c.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c7P.prototype={
$1(d){var w,v=B.b("^(?:and |but )?every",!1,!1),u=d.b,t=u[0]
t.toString
w=v.b.test(t)
v=this.a
t=v.y
if(w){u=D.kt.h(0,u[1])
u.toString
u=1/u}else{u=D.kt.h(0,u[1])
u.toString
u=1-1/u}v.y=t*u
v.as=!0},
$S:10}
A.c7Q.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
w.y=v*(1-A.br(C.c.F(u,B.b("[.,]+$",!1,!1),""))/100)
w.as=!0},
$S:10}
A.c7R.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
w.y=v*(A.br(C.c.F(u,B.b("[.,]+$",!1,!1),""))/100)
w.as=!0},
$S:10}
A.c7S.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.br(C.c.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c7T.prototype={
$1(d){var w,v=this.a,u=v.x,t=this.b.b[1]
t.toString
t=A.iG(C.c.U(t))
w=d.b[1]
w.toString
v.x=u+t*A.br(C.c.F(w,B.b("[.,]+$",!1,!1),""))
v.ax=!0},
$S:10}
A.c7U.prototype={
$1(d){},
$S:10}
A.c7V.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.br(C.c.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c7W.prototype={
$1(d){var w=this.a,v=w.x,u=d.b,t=u[1]
u=t==null?u[2]:t
u.toString
return w.x=v+2*A.br(C.c.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c7X.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.br(C.c.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c7Z.prototype={
$1(d){var w,v,u,t=this,s="[.,]+$",r=d.b,q=r[2]
if(q==null||q==="each")w=1
else{q=q
q.toString
w=A.iG(C.c.U(q))}if(r[2]==="each"){q=r[3]
q.toString
t.a.d=A.br(C.c.F(q,B.b(s,!1,!1),""))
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
t.a.d=A.br(C.c.F(r,B.b(s,!1,!1),""))
return}q=B.b("^\\W*(?:and |but )?every",!1,!1)
v=r[0]
v.toString
if(q.b.test(v)){q=r[3]
q.toString
t.a.CW=A.br(C.c.F(q,B.b(s,!1,!1),""))}q=t.a
v=q.x
r=r[3]
r.toString
q.x=v+w*A.br(C.c.F(r,B.b(s,!1,!1),""))},
$S:10}
A.c8_.prototype={
$1(d){},
$S:10}
A.c80.prototype={
$1(d){},
$S:10}
A.c81.prototype={
$1(d){},
$S:10}
A.c82.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.br(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c83.prototype={
$1(d){},
$S:10}
A.c84.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.br(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c85.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.br(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c86.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.br(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c87.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.br(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c89.prototype={
$1(d){var w=this.a,v=d.b[1]
v.toString
w.d=A.br(C.c.F(v,B.b("[.,]+$",!1,!1),""))
w.at=!0},
$S:10}
A.c8a.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.br(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c8b.prototype={
$1(d){var w,v,u,t=d.b[1]
if(t==null)t="half"
w=this.a
v=w.y
u=D.kt.h(0,t)
u.toString
w.y=v/u
w.as=!0},
$S:10}
A.c8c.prototype={
$1(d){var w=this.a,v=d.b[1]
v.toString
w.z=A.iG(C.c.U(v))+1
w.Q=!0},
$S:10}
A.c8d.prototype={
$1(d){var w=this.a
if(w.z===0)w.z=3
w.Q=!0},
$S:10}
A.c8e.prototype={
$1(d){var w,v=d.b,u=v[1]
u.toString
u=C.c.bW(u,B.b("[ ,]+",!1,!1))
w=new B.n(u,new A.c7z(),B.A(u).i("n<1>")).gt(0)
if(w>1){u=B.b("(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)",!1,!1)
v=v[1]
v.toString
v=!u.b.test(v)}else v=!1
if(v)this.a.z=w},
$S:10}
A.c7z.prototype={
$1(d){return!D.eGi.j(0,d)},
$S:3}
A.c8f.prototype={
$1(d){return this.a.Q=!0},
$S:10}
A.c8g.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.z=A.iG(C.c.U(w))},
$S:10}
A.c8h.prototype={
$1(d){return this.a.Q=!0},
$S:10}
A.c8i.prototype={
$1(d){var w,v=this.a
if(v.z===0){w=d.b[1]
w.toString
v.z=A.iG(C.c.U(w))}},
$S:10}
A.c8k.prototype={
$1(d){var w,v=this.a
if(v.z===0){w=d.b[1]
w.toString
v.z=A.iG(C.c.U(w))}},
$S:10}
A.c8l.prototype={
$1(d){var w=this.a,v=w.z
if(!(v>0)){v=d.b[1]
v.toString
v=A.iG(C.c.U(v))+1}return w.z=v},
$S:10}
A.c8m.prototype={
$1(d){var w,v=this.a,u=v.z
if(!(u>0)){u=B.b("\\band\\b(?! (?:i|me)\\b)|,",!1,!1)
w=d.b[0]
w.toString
u=u.b.test(w)?3:2}return v.z=u},
$S:10}
A.c8n.prototype={
$1(d){var w=this.a,v=w.z
if(!(v>0)){v=d.b[1]
v.toString
v=A.iG(C.c.U(v))+1}return w.z=v},
$S:10}
A.c8o.prototype={
$1(d){var w=this.a,v=w.z
return w.z=v>0?v:2},
$S:10}
A.c8p.prototype={
$1(d){var w=this.a,v=w.z
return w.z=v>0?v:3},
$S:10}
A.c8q.prototype={
$1(d){},
$S:10}
A.c8r.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c8w.prototype={
$1(d){return A.jl(this.a,C.h.ao(d,d===C.h.j7(d)?0:2))},
$S:4}
A.aHY.prototype={
$1(d){var w=d.a
if(w!==D.bW)w=w===D.ak&&$.j1().j(0,d.c)&&w!==D.a_
else w=!0
return w},
$S:z+0}
A.aI8.prototype={
$1(d){return d.b},
$S:z+4}
A.aI9.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aIa.prototype={
$2(d,e){return d+e.b},
$S:z+24}
A.aIV.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aIW.prototype={
$1(d){return d.a===0},
$S:z+3}
A.aIX.prototype={
$1(d){var w=d.a,v=this.a.length
return w<v&&w+d.b>v},
$S:z+3}
A.aIx.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:34}
A.aIy.prototype={
$1(d){return d===C.b.gG(this.a)&&!d.e},
$S:2}
A.aIA.prototype={
$1(d){return d.b.test(this.a)},
$S:82}
A.aIB.prototype={
$1(d){return J.df(this.a.a,new A.aIz(d))},
$S:2}
A.aIz.prototype={
$1(d){return A.B3(this.a,d)},
$S:2}
A.aIC.prototype={
$1(d){var w=this.a
return C.b.A(B.c(d.c.toLowerCase().split(" "),x.s),w.gb6(w))},
$S:2}
A.aIb.prototype={
$1(d){return A.B3(d,this.a)},
$S:2}
A.aIc.prototype={
$1(d){var w=this.a.a
return d.b.test(w)},
$S:82}
A.aId.prototype={
$1(d){var w,v,u=d.b,t=u[2]
t.toString
w=A.cX(t).a
if(w.length!==1||C.b.gT(w).a!==D.a_){u=u[0]
u.toString
return u}v=C.b.gT(w)
u=u[1]
return B.e(u)+B.e(v.f?C.h.ao(v.d/100,2):v.e)},
$S:0}
A.aIe.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[3])+" "+B.e(w[2])},
$S:0}
A.aIf.prototype={
$1(d){return B.e(d.b[1])+" divided by two"},
$S:0}
A.aIE.prototype={
$1(d){return d>=this.a||!J.co(this.b,d).e},
$S:20}
A.aIR.prototype={
$1(d){var w=this.a
w.bL=w.aT=""
return new B.I(this.b,C.j,d)},
$S:1301}
A.aIF.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aIG.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.aIS.prototype={
$1(d){var w=A.cX(d).a,v=B.A(w)
return B.a3(new B.ek(new B.n(w,new A.aIT(),v.i("n<1>")),new A.aIU(),v.i("ek<1,u>")))},
$S:268}
A.aIT.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aIU.prototype={
$1(d){var w
if(d.f)w=d.d
else{w=d.e
w=(w==null?0:w)*100}return w/100},
$S:z+25}
A.aIJ.prototype={
$1(d){return J.co(this.a,d)},
$S:1302}
A.aIK.prototype={
$1(d){return d.c.toLowerCase()===this.a.b[1].toLowerCase()},
$S:2}
A.aIL.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aIM.prototype={
$2(d,e){return d-Math.abs(J.co(this.a,e).a)},
$S:22}
A.aIN.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.aID.prototype={
$1(d){return Math.abs(J.co(this.a.a,d).a)},
$S:27}
A.aIO.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aIP.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aIQ.prototype={
$2(d,e){return d-this.a.$1(e)},
$S:22}
A.aIH.prototype={
$2(d,e){return d+this.a.$1(e)},
$S:22}
A.aII.prototype={
$2(d,e){return d-this.a.$1(e)},
$S:22}
A.aHZ.prototype={
$1(d){return A.B3(d.b,this.a.fC[d.a])},
$S:28}
A.aI_.prototype={
$1(d){return A.B3(d,this.a)},
$S:2}
A.aI0.prototype={
$1(d){return A.B3(d.b,this.a.en[d.a])},
$S:28}
A.aI1.prototype={
$1(d){return d.e&&d.Q},
$S:2}
A.aI2.prototype={
$1(d){return d.dy},
$S:2}
A.aI3.prototype={
$1(d){return d.c.length!==0},
$S:2}
A.aI4.prototype={
$1(d){return d.dy},
$S:2}
A.aI5.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aI6.prototype={
$1(d){return A.OD(d,this.a)},
$S:2}
A.aI7.prototype={
$1(d){return A.B3(d,this.a)},
$S:2}
A.aHX.prototype={
$1(d){var w
if(d.a===D.ak){w=$.j1().j(0,d.c)
w=!w}else w=!1
return w},
$S:z+0}
A.aIh.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aIi.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.a_)if(w!==D.bW)w=w===D.ak&&$.j1().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.aIj.prototype={
$1(d){return d.e},
$S:2}
A.aIp.prototype={
$1(d){return d.e},
$S:2}
A.aIq.prototype={
$1(d){return!d.e.c},
$S:z+3}
A.aIr.prototype={
$1(d){return d.e},
$S:2}
A.aIs.prototype={
$1(d){return d.e},
$S:2}
A.aIt.prototype={
$1(d){return d.dy},
$S:2}
A.aIg.prototype={
$1(d){var w,v,u,t,s,r
for(w=B.bi(d,0,x.a),v=J.a_(w.a),w=w.b,u=new B.bO(v,w),t=this.a;u.k();){s=u.c
s=s>=0?new B.d(w+s,v.gu()):B.a4(B.aW())
r=s.b
if(t[s.a]&&!r.e){r.e=!0
r.db=null}}return d},
$S:128}
A.aIu.prototype={
$1(d){return d.e&&d.dy},
$S:2}
A.aIv.prototype={
$1(d){return d.e},
$S:2}
A.aIw.prototype={
$1(d){var w
if(d.e){w=this.a
w=A.OD(d,w.a)||A.OD(d,w.b)}else w=!1
return w},
$S:2}
A.aIk.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aIl.prototype={
$1(d){return d.e&&d.dy},
$S:2}
A.aIm.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aIn.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.a_)if(w!==D.bW)w=w===D.ak&&$.j1().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.aIo.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.cAS.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aFu.prototype={
$1(d){return d.glB()},
$S:z+4}
A.aFs.prototype={
$1(d){return d>=this.a.b.index},
$S:20}
A.aFt.prototype={
$2(d,e){return d+e.glB().length+1},
$S:z+26}
A.cxg.prototype={
$0(){var w,v,u=this.a,t=u.a,s=this.b
if(t>=s.length)return null
w=D.z8.h(0,s[t])
if(w!=null){t=++u.a
v=t<s.length?D.fp.h(0,s[t]):null
if(v!=null&&v>0&&v<10){++u.a
return w+v}return w}v=D.fp.h(0,s[u.a])
if(v!=null)++u.a
return v},
$S:463}
A.cxf.prototype={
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
$S:463}
A.cAW.prototype={
$2(d,e){var w=this.a,v=w.a
return w.a=B.B(v,d,e)},
$S:197}
A.cAX.prototype={
$1(d){return D.fp.ab(d)||D.z8.ab(d)||d==="hundred"},
$S:3}
A.cyt.prototype={
$1(d){return new A.bz(D.a_,this.a.b,"",d*100,d,!0,!0,0,null,!1,null,!1)},
$S:z+27}
A.cye.prototype={
$1(d){return d>=0&&d<this.a.length?this.a[d].c:""},
$S:43}
A.cyn.prototype={
$1(d){var w
if(d>=0){w=this.a
w=d<w.length&&w[d].a===D.a_}else w=!1
return w},
$S:20}
A.cyd.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.cAU.prototype={
$0(){var w=B.D(x.N,x.e),v=new A.cAV(w)
v.$2("eat =4: coffee, coffees, latte, lattes, cappuccino, espresso, americano, flat white, macchiato, mocha, cold brew, iced coffee, frappuccino, matcha, chai, hot chocolate, cup of tea, cup of coffee, bubble tea, boba, smoothie, milkshake, ice cream, gelato, frozen yogurt, froyo, bagel, muffin, donut, donuts, doughnut, doughnuts, croissant, pastry, pastries, cookie, brownie, slice of cake, scone\neat =9: hotel breakfast, dessert, desserts, starter, starters, appetizer, appetizers, side dish, main course, beer, beers, pint, pints, glass of wine, wine at the bar, cocktail, cocktails, shots, round of drinks, drinks, drink, cider, ciders, aperol, gin and tonic, margarita, margaritas, soft drink, happy hour\neat =6: mulled wine, eggnog, roasted chestnuts, hot toddy\nfun eat =15: christmas market, christmas fair, winter market\neat =13: burger, burgers, cheeseburger, hamburger, pizza, pizzas, slice of pizza, kebab, doner, d\xf6ner, gyros, falafel, shawarma, burrito, burritos, taco, tacos, nachos, quesadilla, hot dog, hot dogs, hotdog, sandwich, sarnie, sarnies, butty, sandwiches, wrap, sub, fries, chips and dip, fish and chips, chicken wings, wings, chicken nuggets, nuggets, ramen, pho, noodles, pad thai, curry, sushi, poke bowl, poke, dumplings, dim sum, tapas, soup, bento, paella, fast food, street food, snack bar, food truck, food court, breakfast, brunch, lunch, canteen, cafeteria, meal deal, pub lunch, work lunch\neat =35: dinner, supper, restaurant, takeaway, takeout, take out, take away, food delivery, steakhouse, steak dinner, sushi place, pizza place, pizzeria, burger place, meal, meal out, eating out, eat out, dining out, dinner out, bistro, diner, date night, room service, italian place, chinese place, indian place, thai place, mexican place, the italian, the chinese, the indian, the thai, a chinese, an indian, chinese food, indian food, thai food, italian food, mexican food, sunday roast, barbecue place, buffet\neat =9: cafe, caf\xe9, coffee shop, coffee place, ice cream parlor, ice cream parlour, ice cream place, tea room, juice bar\neat fun =18: night out, evening out, date night, pub, bar, wine bar, beer garden, brewery, bar tab\neat =10: ate, eaten\nfood =35: food, groceries, grocery, grocery shopping, grocery run, grocery store, supermarket, weekly shop, food shop, food shopping, corner shop, corner store, convenience store, farmers market, farmer's market, market, big shop, shopping for food, bodega, off licence, off license, liquor store, wine shop, deli, greengrocer, greengrocers, fishmonger, produce, food for the week, health food store, organic store\nfood =4: milk, bread, loaf of bread, eggs, egg, butter, cheese, yogurt, yoghurt, cream, flour, sugar, salt, pepper, rice, pasta, spaghetti, cereal, oats, oatmeal, granola, honey, jam, peanut butter, ketchup, mayo, mayonnaise, mustard, olive oil, oil, vinegar, spices, tofu, hummus, tortillas, beans, lentils, tomatoes, tomato, potatoes, onions, onion, garlic, carrots, cucumber, lettuce, salad, spinach, broccoli, mushrooms, peppers, avocado, avocados, corn, zucchini, courgette, eggplant, aubergine, fruit, fruits, veg, veggies, vegetables, apples, apple, bananas, banana, oranges, lemons, limes, berries, strawberries, blueberries, raspberries, grapes, melon, watermelon, pineapple, mango, mangoes, pears, peaches, cherries, nuts, almonds, peanuts, raisins, soda, coke, cola, pepsi, sprite, lemonade, juice, orange juice, apple juice, water, bottled water, bottle of water, sparkling water, energy drink, energy drinks, red bull, monster energy, tea, tea bags, coffee beans, ground coffee, instant coffee, coffee pods, oat milk, almond milk, chocolate, chocolate bar, candy, sweets, gummy bears, gum, chewing gum, chips, crisps, popcorn, pretzels, crackers, cookies, biscuits, snack, snacks, cake, pie, buns, rolls, baguette, frozen pizza, frozen food, ready meal, ready meals, soup cans, protein bar, protein bars, ice cubes, ice, baby corn, maple syrup, dip, salsa\nfood =12: meat, beef, ground beef, mince, chicken, chicken breast, pork, bacon, ham, sausages, sausage, turkey, salmon, tuna, fish, shrimp, prawns, seafood, steaks, steak, wine, bottle of wine, red wine, white wine, prosecco, champagne, vodka, whiskey, whisky, gin, rum, tequila, liquor, booze, alcohol, six pack, case of beer, crate of beer, butcher, butchers, butcher's, bakery, bakers, baker's, baker, birthday cake\ncare =10: shampoo, conditioner, shower gel, body wash, soap, hand soap, toothpaste, toothbrush, tooth brush, floss, dental floss, mouthwash, deodorant, razor, razors, razor blades, shaving cream, shaving foam, aftershave, lotion, body lotion, moisturizer, moisturiser, face cream, hand cream, sunscreen, sun cream, suncream, lip balm, chapstick, cotton pads, cotton buds, q-tips, qtips, tampons, pads, sanitary towels, tissues, kleenex, wet wipes, hair gel, hair spray, hairspray, hair dye, hair ties, hairbrush, comb, tweezers, nail clippers, nail file, nail scissors, toiletries, condoms, hand sanitizer, hand sanitiser, face mask, face wash, cleanser, dry shampoo, bubble bath, bath bomb, makeup remover\ncare =22: makeup, make up, make-up, lipstick, mascara, foundation, concealer, eyeliner, nail polish, nail varnish, perfume, cologne, cosmetics, skincare, skin care, serum, hair straightener, hair dryer, hairdryer, curling iron, electric toothbrush, drugstore, beauty products\nhair care =38: haircut, hair cut, hairdresser, hairdressers, hairdresser's, barber, barbers, barber's, hair salon, salon, highlights, blow dry, beard trim, getting my hair done, hair done\ncare =45: manicure, pedicure, nails done, nails, nail salon, waxing, facial, massage, spa, sauna, tanning, tattoo, piercing, eyebrows, lashes, beauty salon\nclothes =35: shirt, shirts, t-shirt, t-shirts, tshirt, tshirts, tee shirt, polo, blouse, top, tops, tank top, sweater, sweaters, jumper, jumpers, hoodie, hoodies, sweatshirt, cardigan, jeans, pants, trousers, shorts, leggings, sweatpants, joggers, skirt, dress, dresses, suit, blazer, jacket, jackets, coat, raincoat, winter coat, parka, vest, tie, belt, scarf, gloves, hat, cap, beanie, swimsuit, bikini, swim trunks, swimming trunks, pajamas, pyjamas, robe, uniform, clothes, clothing, outfit, new outfit, kids clothes, costume, tuxedo, maternity clothes, work clothes, sportswear\nclothes =14: socks, sock, underwear, boxers, panties, knickers, bra, bras, tights, pantyhose, stockings, dry cleaning, dry cleaner, dry cleaners, dry cleaner's, tailor, alterations\nclothes jewelry =45: handbag, purse, bag, tote bag, wallet, sunglasses, umbrella, backpack, rucksack\nshoes clothes =75: shoes, shoe, sneakers, trainers, boots, ankle boots, snow boots, winter boots, hiking boots, rain boots, work boots, leather boots, cowboy boots, walking boots, riding boots, chelsea boots, sandals, heels, high heels, flip flops, flip-flops, slippers, running shoes, loafers, wellies, shoe repair, cobbler, insoles, shoelaces, hiking boots, football boots, pair of shoes, pair of boots, pair of trainers, pair of sneakers\njewelry clothes gifts =70: watch, necklace, earrings, bracelet, ring, jewelry, jewellery, brooch, cufflinks\ntech =25: phone charger, charger, charging cable, cable, usb cable, hdmi cable, adapter, power bank, powerbank, usb stick, flash drive, memory card, sd card, mouse, mouse pad, mousepad, phone case, screen protector, extension cord, extension lead, power strip, batteries, battery, ink, ink cartridges, printer ink, toner, router, webcam, light bulb smart\ntech =120: headphones, earphones, earbuds, airpods, headset, keyboard, speaker, bluetooth speaker, hard drive, ssd, external drive, monitor, printer, scanner, smartwatch, apple watch, fitness tracker, fitbit, kindle, e-reader, alexa, echo dot, smart plug, projector, soundbar, remote control, graphics card, gpu, electronics, drone, dash cam, dashcam, screen repair, phone repair, phone screen, laptop repair\ntech =750: laptop, laptops, computer, pc, macbook, imac, desktop, tablet, ipad, iphone, phone, smartphone, new phone, samsung galaxy, tv, television, camera\ntech gaming =35: gaming mouse, controller, gamepad\ngaming fun tech =350: playstation, xbox, nintendo switch, nintendo, game console, console, steam deck\ngaming fun =35: video game, video games, computer game, game, games, pc game, steam, skins, v-bucks, robux, dlc, in-app purchase, in app purchase, app store\nmusic fun tech =30: guitar strings, vinyl, record, records, cd, cds, sheet music, drumsticks, guitar picks\nmusic fun hobby =250: guitar, piano, ukulele, violin, drums, synthesizer, microphone, amp\nmusic kids school fun =40: guitar lesson, guitar lessons, piano lesson, piano lessons, music lesson, music lessons, singing lessons, violin lessons, drum lessons\noffice school =8: pen, pens, pencil, pencils, notebook, notebooks, notepad, paper, printer paper, envelopes, stapler, staples, folder, folders, binder, highlighter, highlighters, eraser, ruler, post-its, sticky notes, calculator, planner, calendar, diary, stationery, office supplies, marker, markers, glue stick, scotch tape, photocopies, copies, printing, print shop\nschool office =40: school supplies, textbook, textbooks, tutoring, tutor, language course, online course, course, class, classes, evening class, workshop, seminar, exam fee, school trip, udemy, coursera, school lunch, school books, college books\nschool =900: tuition, tuition fees, school fees, student loan\nbooks fun school =14: kindle book, kindle books, book, books, novel, comic, comics, manga, cookbook, ebook, e-book, audiobook, audiobooks, bookstore, bookshop, puzzle book, crossword book\nbooks fun subs =5: magazine, magazines, newspaper, newspapers, sunday paper, paper this morning, newsstand, newsagent, newsagents\nhome care =9: toilet paper, cleaning stuff, loo roll, toilet roll, paper towels, kitchen roll, paper towel, napkins, dish soap, washing up liquid, dishwasher tablets, dishwasher tabs, dishwasher pods, detergent, laundry detergent, washing powder, fabric softener, bleach, cleaning supplies, cleaning products, cleaner spray, sponges, sponge, trash bags, garbage bags, bin bags, bin liners, foil, tin foil, aluminum foil, cling film, plastic wrap, saran wrap, baking paper, parchment paper, ziploc bags, zip lock bags, freezer bags, broom, mop, bucket, duster, rubber gloves, air freshener, insect spray, bug spray, lightbulb, lightbulbs, matches, lighter fluid, limescale remover, drain cleaner, stain remover, laundry basket, clothes pegs, hangers, coat hangers, ironing board, trash can, bin, household stuff, household items\nhome clothes =8: laundry, laundromat, launderette, laundrette, washing\nkitchen home furniture =22: pan, frying pan, pot, pots, pots and pans, saucepan, plates, plate, bowl, bowls, mug, mugs, cups, glasses set, wine glasses, cutlery, silverware, forks, spoons, knife, knives, kitchen knife, cutting board, chopping board, baking tray, baking tin, corkscrew, can opener, tin opener, bottle opener, tupperware, dishes, crockery, tea towels, dish towels, oven gloves, oven mitts, kitchen scale, kitchen scales, water filter, brita filter, peeler, grater, whisk, colander, rolling pin, lunch box, lunchbox\nkitchen home tech =70: toaster, kettle, blender, mixer, hand mixer, coffee maker, coffee machine, espresso machine, microwave, air fryer, slow cooker, instant pot, rice cooker, waffle iron, sandwich maker, food processor, juicer\nfuel car transit =8000: new car, used car, second hand car, secondhand car, campervan\ntransit fun =900: new bike, used bike, second hand bike, secondhand bike, e-bike, ebike, electric bike\nhome furniture housing =6000: new kitchen, kitchen renovation, bathroom renovation, renovation\njewelry clothes gifts =900: wedding ring, wedding rings, engagement ring\ngov housing =800: tax bill, back taxes\nhome housing tools =300: handyman, plumber, electrician, locksmith, painter, carpenter, roofer, contractor, contractors, builder, builders, plasterer, tiler, invoice\nhome tech furniture =300: vacuum, vacuum cleaner, hoover, washing machine, washer, dryer, tumble dryer, fridge, refrigerator, freezer, dishwasher, oven, stove, iron, fan, heater, space heater, air conditioner, dehumidifier, humidifier, robot vacuum, sewing machine, smoke detector, smoke alarm\nhome housing =80: cleaner, cleaning lady, house cleaning, window cleaner, housekeeper, maid, babysitting supplies\ndecor furniture home =35: light bulb, light bulbs, lightbulb, lightbulbs, bulb, bulbs, houseplant, houseplants, whiteboard, candle, candles, scented candle, vase, picture frame, frame, picture frames, poster, posters, painting, mirror, rug, carpet, curtains, blinds, pillow, pillows, cushion, cushions, blanket, blankets, throw, duvet, comforter, bedding, sheets, bed sheets, pillowcase, pillowcases, towels, towel, bath mat, doormat, shower curtain, tablecloth, lamp, lamps, floor lamp, desk lamp, fairy lights, clock, alarm clock, storage box, storage boxes, basket, decorations, decor, home decor, christmas tree, christmas decorations, christmas lights, wallpaper, coat rack, hooks\nfurniture =280: sofa, couch, armchair, chair, chairs, table, coffee table, dining table, desk, office chair, desk chair, bookshelf, shelf, shelves, bookcase, wardrobe, closet, dresser, chest of drawers, cabinet, nightstand, bedside table, bed, bed frame, mattress, futon, stool, bar stools, tv stand, furniture, cot, crib\ntools home =22: screwdriver, screws, screw, nails and screws, hammer, drill bits, wrench, spanner, pliers, saw, tape measure, ladder, toolbox, sandpaper, paint, paint brushes, paintbrush, paint roller, wall paint, primer, varnish, plaster, filler, silicone, caulk, super glue, superglue, glue, duct tape, gaffer tape, tape, masking tape, wood, lumber, timber, plywood, planks, tiles, tap, faucet, shower head, showerhead, hinges, bolts, wall plugs, padlock, lock, spare key, spare keys, keys cut, key cut, key copy, extension ladder, hardware, tools\ntools home housing =120: drill, power drill, cordless drill, repairs, repair, home repair, boiler repair\ngarden home =18: plant, plants, houseplant, house plant, seeds, soil, potting soil, compost, fertilizer, fertiliser, flower pot, flower pots, plant pot, plant pots, garden hose, hose, watering can, shovel, spade, rake, weed killer, garden center, garden centre, gardening, garden supplies, bulbs, charcoal, bbq coal, lawn seed, grass seed, mulch\ngarden home furniture =200: lawn mower, lawnmower, grill, bbq, barbecue, garden furniture, patio furniture, hedge trimmer, gardener, landscaper, lawn care, parasol\ncrafts hobby fun =14: yarn, wool, fabric, thread, needles, knitting needles, beads, canvas, watercolors, watercolours, acrylics, acrylic paint, paints, crayons, colored pencils, coloured pencils, colouring book, coloring book, sketchbook, craft supplies, art supplies, stickers, glitter, wrapping supplies, clay, embroidery\nhobby fun =45: model kit, model train, model trains, warhammer, miniatures, lego set, trading cards, pokemon cards, collectibles, dice, telescope, pottery class, painting class, cooking class, dance class, dance classes, dance lessons\nfun =16: pool entrance, entrance pool, pool, pool ticket, aquarium ticket, aquarium tickets, movie, movies, movie ticket, movie tickets, movie night, cinema, cinema ticket, cinema tickets, film, films, pictures, theater, theatre, theatre tickets, theater tickets, play tickets, museum, gallery, exhibition, art gallery, zoo, aquarium tickets, theme park, amusement park, water park, fair, funfair, carnival, rides, circus, bowling, mini golf, minigolf, crazy golf, laser tag, escape room, karaoke, arcade, pool hall, billiards, ice skating, ice rink, roller skating, go karting, go-karting, go karts, trampoline park, climbing wall, paintball, swimming pool, comedy club, comedy show, comedy night, sightseeing, guided tour, city tour, boat trip, lottery, lottery ticket, lottery tickets, lotto, scratch card, scratch cards, scratcher, scratchers, casino, poker, betting, bet, board game, board games, card game, puzzle, puzzles, deck of cards, day out\nfun party =60: concert, concerts, concert ticket, concert tickets, gig, festival, festival ticket, festival tickets, show, opera, ballet, musical, event ticket, event tickets, tickets, ticket, club, nightclub, night club, cover charge, club entry, night out, ticketmaster, eventbrite, stubhub, football match, football game, baseball game, basketball game, hockey game, soccer game, match tickets\nparty fun home =20: balloons, party supplies, party decorations, fireworks, sparklers, paper plates, birthday party, halloween costume, halloween\nsport fun =38: gym, gym membership, fitness studio, fitness class, yoga, yoga class, pilates, spin class, personal trainer, swimming, swimming lessons, swim lessons, swimming lesson, climbing, bouldering, tennis, tennis lesson, tennis lessons, tennis court, badminton, squash, golf, green fee, green fees, driving range, football club, soccer club, sports club, martial arts, karate, judo, boxing, ballet class, horse riding, horseback riding, riding lesson, riding lessons, skiing, ski pass, lift pass, ski lift, snowboarding, surfing, surf lesson, surf lessons, race entry, marathon entry, crossfit\nsport fun =30: ball, football, soccer ball, basketball, tennis balls, tennis racket, tennis racquet, golf balls, dumbbells, weights, kettlebell, yoga mat, jump rope, skipping rope, resistance bands, foam roller, swimming goggles, goggles, protein powder, protein, whey, creatine, water bottle, gym bag, skateboard, roller skates, ice skates, skis, snowboard, treadmill, exercise bike, running gear, sports gear, football shirt, jersey\noutdoor sport travel fun =50: tent, sleeping bag, camping stove, camping gear, hiking gear, flashlight, torch, headlamp, cooler, cool box, campsite, camping, campground, fishing rod, fishing gear, fishing license, bait, national park, kayak rental\nbike transit sport car =30: bike, bicycle, bike repair, bike shop, inner tube, bike lock, bike helmet, helmet, bike lights, bike light, bike pump, bike tire, bike tyre, bike chain, bike service, bike tune-up, e-bike, ebike\nfuel car transit =50: gas, gasoline, petrol, diesel, fuel, gas station, petrol station, filling station, service station, filled up, fill up, filled up the car, filled the tank, tank of gas, tank of petrol, full tank, tank, tanked, unleaded, topped up the car, fill-up, refuel, refueled, refuelled, gas for the car, gassed up\nfuel car transit =18: ev charging, charging the car, charging station, car charging, charged the car, supercharger, electric charging, charge point\nparking car fuel transit =6: parking, parking garage, car park, parking meter, parking lot, parked, parking ticket machine, parking space, parking app, multi-storey\ncar fuel transit =12: car wash, toll, tolls, toll road, bridge toll, congestion charge, screenwash, windshield washer fluid, air freshener for the car, vignette, washer fluid, ulez\ncar fuel transit =180: car, mechanic, garage, car repair, car repairs, car service, oil change, tires, tyres, tire, tyre, new tires, new tyres, winter tires, brakes, brake pads, mot, car inspection, inspection, windshield, windscreen, wiper blades, wipers, car battery, motor oil, engine oil, tire change, car part, car parts, car payment, car lease, car loan, car tax, road tax, registration, car registration, dmv, driving lesson, driving lessons, driving test, driver's license, driving licence, tow truck, towing, body shop, jump starter, motorbike, motorcycle\ncar fuel transit gov =50: parking ticket, parking fine, speeding ticket, speeding fine, traffic ticket, fine, parking violation\ninsurance car housing =90: car insurance, auto insurance\ntransit =12: bus, bus ticket, bus fare, bus pass, season ticket, railcard, train ticket, train tickets, train, train fare, subway ticket, subway pass, subway card, subway fare, monthly pass, weekly pass, metro pass, transit pass, metro, metro ticket, metro card, metrocard, tube, underground, tram, tram ticket, light rail, ferry, monthly pass, day pass, travel card, travelcard, oyster, oyster card, oyster top up, rail, railcard, commute, ticket home, e-scooter, scooter, scooter ride, bike rental, bike share, clipper card\ntransit =18: taxi, cab, cab ride, taxi ride, minicab, ride home, ride to the airport, rideshare, car sharing, car share, shuttle, airport shuttle, airport transfer\ntravel transit fun =220: flight, flights, plane ticket, plane tickets, airfare, airline ticket, hotel, hotel room, hostel, motel, bed and breakfast, holiday, vacation, trip, weekend away, weekend trip, cruise, holiday home, vacation rental, resort, rental car, car rental, car hire, hire car, travel insurance, package holiday\ntravel transit fun =40: luggage fee, baggage fee, checked bag, luggage, suitcase, carry-on, travel adapter, travel pillow, visa, passport photos, esim, tourist tax, seat reservation, airport lounge, locker\nkids care =18: diapers, diaper, nappies, wipes, baby wipes, wet wipes, nappy, baby wipes, baby food, baby formula, formula, pacifier, dummy, baby bottle, baby bottles, baby clothes, baby lotion, baby stuff, bib, bibs, baby\nkids =150: stroller, pram, pushchair, buggy, car seat, high chair, baby monitor, baby carrier, daycare, day care, childcare, nursery, kindergarten, preschool, babysitter, nanny, child support, summer camp, after school club, after-school club, playgroup, child minder, childminder\nkids fun =10: soft play, playground\nkids gifts =10: pocket money, allowance for the kids\ntoys kids fun gifts =22: toy, toys, lego, legos, doll, dolls, barbie, teddy, teddy bear, stuffed animal, playmobil, hot wheels, toy car, play-doh, play dough, action figure, nerf gun, kite, bubbles, water gun\npets =25: dog food, cat food, pet food, bird food, bird seed, fish food, goldfish, goldfish food, guppies, guppy, koi, aquarium pump, aquarium filter, water plants, guinea pig, guinea pigs, rabbit food, gerbil, terrarium, horseshoes, horseshoe, hamster food, cat litter, litter, kitty litter, dog treats, cat treats, treats, leash, dog lead, dog leash, collar, dog collar, dog toy, dog toys, cat toy, cat toys, poop bags, poo bags, dog bed, cat tree, scratching post, pet store, pet shop, hay, flea treatment, aquarium, fish tank, pet supplies, dog, cat, puppy, kitten, hamster, rabbit, horse feed, saddle, horse, farrier, hoof trimmer, birdcage\npets health =90: vet, vets, vet's, vet bill, vet visit, veterinarian, dog groomer, dog grooming, groomer, dog walker, dog sitter, dog training, dog school, kennel, kennels, cattery, pet insurance, pet sitter, dog tax, puppy school, worming tablets\nhealth care =14: medicine, medication, meds, prescription, prescriptions, painkillers, pain killers, aspirin, ibuprofen, paracetamol, tylenol, advil, cough syrup, cough drops, throat lozenges, nasal spray, nose spray, eye drops, band-aids, band aids, bandaids, plasters, bandage, bandages, vitamins, vitamin d, supplements, antibiotics, thermometer, cold medicine, allergy pills, hay fever tablets, antihistamines, pills, pharmacy, chemist, chemists, chemist's, first aid kit, pregnancy test, covid test, contact lens solution, ointment, earplugs, inhaler, magnesium\nhealth =80: doctor, doctors, doctor's, doctor's appointment, doctor visit, doctor's visit, gp, hospital, dentist, dentist's, dental, dental cleaning, teeth cleaning, filling at the dentist, crown, orthodontist, braces, copay, co-pay, co pay, therapy, therapist, physical therapy, physio, physiotherapy, physiotherapist, physiotherapist's, chiropractor, dermatologist, optician, optician's, opticians, optometrist, eye exam, eye test, contacts, contact lenses, x-ray, xray, mri, blood test, vaccination, vaccine, flu shot, flu jab, jab, surgery, urgent care, emergency room, ambulance, specialist, hearing aid, acupuncture, osteopath, checkup, check-up, psychologist, crutches, medical bill\nhealth =180: glasses, reading glasses, prescription glasses, new glasses\nsubs =13: subscription, streaming, music streaming, cloud storage, vpn, newspaper subscription, magazine subscription, app subscription, membership, patreon, onlyfans, twitch sub, web hosting, domain\nphone subs housing =25: phone bill, cell phone bill, mobile bill, phone plan, cell phone plan, mobile contract, phone contract, sim card, sim only, prepaid card, phone top up, phone credit, data plan, mobile data, cell phone\nsubs housing tech =40: internet, internet bill, wifi, wi-fi, broadband, cable tv, cable bill, landline\nhousing =900: rent, mortgage, mortgage payment, apartment, flat, security deposit, rental deposit, down payment\npower housing =80: electricity, electricity bill, electric bill, electric, power bill, gas bill, gas and electric, heating, heating bill, heating oil, utilities, utility bill, utility bills\nhousing =80: water bill, council tax, property tax, trash service, garbage collection, tv licence, tv license, service charge, hoa, hoa fee, hoa fees, ground rent, storage unit, moving van, movers, moving boxes, energy bill, bills, sewage, rubbish collection, home security\ninsurance housing =60: insurance, home insurance, house insurance, renters insurance, renter's insurance, contents insurance, life insurance, liability insurance, legal insurance\ninsurance health =120: health insurance, dental insurance, medical insurance\ngifts =30: gift, gifts, present, presents, birthday present, birthday presents, birthday gift, birthday gifts, christmas present, christmas presents, christmas gift, christmas gifts, wedding gift, wedding present, housewarming gift, baby shower gift, gift card, gift cards, gift voucher, voucher, secret santa, stocking stuffers, stocking fillers, leaving present, leaving gift, farewell gift, thank you gift, valentine's gift, mother's day gift, father's day gift, teacher's gift, souvenir, souvenirs, wedding registry\ngifts home =25: flowers, bouquet, bunch of flowers, roses, tulips, florist, florists, flower shop\ngifts =5: birthday card, birthday cards, greeting card, greeting cards, christmas card, christmas cards, gift wrap, wrapping paper, gift bag, postcard, postcards, thank you card\ngifts gov =25: donation, donations, donated, charity, church collection, church, red cross, fundraiser, gofundme, go fund me, homeless guy, homeless person, busker, tithe\nsmoke food fun =10: cigarettes, cigarette, pack of cigarettes, pack of smokes, smokes, cigs, fags, tobacco, rolling papers, rolling tobacco, filters, lighter, vape, vapes, vape juice, e-cigarette, cigar, cigars, hookah, shisha, weed, dispensary, snus, nicotine gum\npost office home =9: stamp, stamps, postage, parcel, package, shipping, shipping costs, post office, sending a package, sending a parcel, mailing a package, courier, returns postage\ngov housing =60: taxes, tax, income tax, tax return, tax advisor, accountant, lawyer, solicitor, attorney, notary, passport, passport renewal, id card, birth certificate, bank fee, bank fees, atm fee, atm fees, atm charge, credit card interest, loan interest, overdraft interest, account fee, overdraft fee, overdraft, atm fee, atm fees, late fee, admin fee, legal fees, interest charge, foreign transaction fee, application fee, court fee, library fine, union dues, credit card fee\nsavings =100: etf, etfs, stocks, shares, crypto, bitcoin, pension, retirement, 401k, ira, roth ira, isa, index fund, gold bar\nfood =11: bbq meat, barbecue meat, charcoal, sourdough, picnic, picnic food, vending machine, trail mix, protein bar, protein bars, energy drink, energy drinks\neat =6: delivery fee, delivery charge, corkage\nhome care =7: toilet cleaner, mouse trap, mouse traps, ant spray, bug spray, fly swatter, fly spray, moth balls, drain cleaner, limescale remover\ncare =30: wig, hair extensions, beard oil\nhealth =140: teeth whitening, filling, root canal, tooth extraction, dental work, retainer, mouth guard, orthodontist\nhealth =25: hospital tv, blood pressure monitor, heating pad\ncar fuel transit =60: roadside assistance, breakdown cover, breakdown service, antifreeze, jump leads, jumper cables, lease payment, car lease, truck stop, headlight bulb\ntravel transit fun =60: excess baggage, seat upgrade, seat reservation, interrail, coach ticket, coach tickets, city pass, travel visa\nfun =18: entrance fee, admission fee, audio guide, audioguide, safari, sunbed, sun lounger, darts, season pass, swimming pool ticket, petting zoo, corn maze, haunted house, wine tasting, brewery tour, cooking class, ghost tour\nsport fun =55: scuba diving, snorkeling, horse riding, riding lesson, sailing, kayak rental, bike tour, paddle board, archery\ntoys fun =25: chess set, playing cards, card game, binoculars\nsubs tech =30: roaming, prepaid sim, antivirus, microsoft office, dating app, domain name, web hosting\ntech =70: doorbell, video doorbell, sat nav, gps, smart plug, smart watch\nhome housing =90: pest control, exterminator, house key, estate agent, letting agent, storage unit, storage locker, skip hire\ngarden home =25: garden centre, garden center, hot tub chemicals, pool chemicals, weed killer, lawn seed, garden waste\nhousing gov =40: union fee, union dues, alimony, child support, student loan payment, loan payment, loan repayment\ngifts =5: tooth fairy\nincome =2200: severance, severance pay, salary, paycheck, pay check, wages, wage, payday, pay day, payroll, pension payment, my pay, pay came in, monthly pay\nincome =250: back pay, bonus, freelance, freelance work, side job, side gig, side hustle, commission, unemployment benefits, child benefit, housing benefit, social security, stipend, scholarship, dividends, dividend, royalties, overtime, tips from work, honorarium, babysitting money\n",!1)
v.$2("food =38: migros, denner, volg, carrefour, biedronka, zabka, \u017cabka, albert heijn, jumbo, mercadona, auchan, monoprix, franprix, billa, ica, esselunga, conad, delhaize, colruyt, tesco, tesco express, tesco extra, sainsbury's, sainsburys, sainsbury, asda, morrisons, waitrose, aldi, lidl, co-op, coop, the co-op, iceland, ocado, spar, budgens, londis, m&s food, m and s food, marks and spencer food, booths, costcutter, nisa, whole foods, trader joe's, trader joes, trader joe, kroger, safeway, publix, wegmans, albertsons, food lion, giant eagle, stop and shop, stop & shop, shoprite, shop rite, h-e-b, heb, heb grocery, meijer, hy-vee, hyvee, winn-dixie, winn dixie, piggly wiggly, sprouts, ralphs, vons, harris teeter, hannaford, winco, winco foods, food 4 less, save-a-lot, aldis, instacart, amazon fresh, fresh direct, gopuff, getir, gorillas, h mart, 99 ranch, loblaws, no frills, sobeys, metro grocery, woolworths, coles, woolies, iga, countdown, dunnes, supervalu, centra, rewe, edeka, penny, netto, kaufland, bjs wholesale, smart and final, grocery outlet, hellofresh, hello fresh, blue apron, gousto, farmfoods, hema, total wine, bevmo, majestic wine\nfood =9: seven_eleven, wawa, sheetz, circle k, quiktrip, buc-ee's, buc-ees, bucees, casey's, greggs bakery\nfood home clothes =75: walmart, wal-mart, target, costco, sam's club, sams club, kmart, big w, bj's\neat =7: starbucks, costa, costa coffee, caffe nero, cafe nero, caff\xe8 nero, nero, pret, pret a manger, dunkin, dunkin donuts, dunkin' donuts, dunkin', tim hortons, tim horton's, tims, peet's, peets, dutch bros, blue bottle, philz, caribou coffee, black sheep coffee, gail's, gails, greggs, krispy kreme, dairy queen, baskin robbins, ben and jerry's scoop shop, cold stone, jamba juice, jamba, einstein bagels, cinnabon, auntie anne's, auntie annes, insomnia cookies, crumbl\neat =14: mcdonald's, mcdonalds, mcdonald, mickey d's, maccies, mcd's, maccas, burger king, wendy's, wendys, kfc, popeyes, chick-fil-a, chick fil a, chickfila, taco bell, chipotle, qdoba, subway, jimmy john's, jimmy johns, jersey mike's, jersey mikes, five_guys, in-n-out, in n out, in and out burger, shake shack, whataburger, sonic, arby's, arbys, jack in the box, hardee's, hardees, carl's jr, carls jr, raising cane's, raising canes, wingstop, zaxby's, culver's, culvers, white castle, panda express, panera, panera bread, sweetgreen, cava, itsu, wasabi, leon, tortilla, burrito bowl, domino's, dominos, pizza hut, papa john's, papa johns, papa john, little caesars, little caesar's, pizza express, pizzaexpress, franco manca, wagamama, wagamamas, nando's, nandos, yo sushi, honest burgers, five below burger\neat =32: uber eats, ubereats, doordash, door dash, grubhub, grub hub, deliveroo, just eat, justeat, postmates, seamless, menulog, wolt, lieferando, foodora, olive garden, applebee's, applebees, chili's, ihop, denny's, dennys, waffle house, cracker barrel, cheesecake factory, the cheesecake factory, texas roadhouse, outback, outback steakhouse, red lobster, buffalo wild wings, bdubs, red robin, tgi fridays, tgi friday's, hooters, zizzi, prezzo, ask italian, bella italia, dishoom, toby carvery, harvester, wetherspoons, wetherspoon, spoons, wetherspoon's, benihana, pf chang's, pf changs, hard rock cafe, vapiano\ncare =22: boots, superdrug, cvs, walgreens, walgreen's, rite aid, duane reade, sephora, ulta, lush, bath and body works, bath & body works, the body shop, body shop, glossier, dm, rossmann, savers, space nk, dollar shave club, harry's, l'occitane, mac cosmetics\nclothes =50: h&m, h and m, h & m, hm, zara, primark, uniqlo, gap, the gap, old navy, forever_21, tk maxx, tkmaxx, tj maxx, tjmaxx, t.j. maxx, marshalls, ross, burlington, nordstrom, nordstrom rack, macy's, macys, bloomingdale's, kohl's, kohls, jcpenney, jc penney, banana republic, j crew, j. crew, urban outfitters, anthropologie, asos, shein, boohoo, next, new look, topshop, river island, marks and spencer, marks & spencer, m&s, m and s, matalan, peacocks, monki, cos, mango store, bershka, pull and bear, pull & bear, weekday, levi's, levis, lululemon, victoria's secret, victorias secret, abercrombie, hollister, american eagle, patagonia, north face, the north face, tommy hilfiger, ralph lauren, calvin klein, vinted, depop, poshmark, thredup, thrift store, thrift shop, charity shop, goodwill, second hand shop, carhartt, zalando, c&a, debenhams, john lewis fashion, burberry, gucci, prada, everlane, aritzia, zappos clothing\nshoes clothes =75: foot locker, footlocker, clarks, schuh, dr martens, doc martens, dsw, vans, converse, birkenstock, crocs, timberland, zappos, office shoes, famous footwear\nsport clothes fun =60: nike, adidas, puma, under armour, gymshark, decathlon, sports direct, jd sports, dick's sporting goods, dicks sporting goods, dick's, academy sports, rei, go outdoors, foot asylum, intersport\ntech =90: best buy, currys, curry's, apple store, the apple store, micro center, microcenter, newegg, gamestop electronics, mediamarkt, media markt, saturn, jb hi-fi, b and h, radio shack, samsung, dell, logitech, anker, belkin, bose, sonos\ngaming fun tech =45: gamestop, game stop, playstation store, xbox live, xbox game pass, game pass, playstation plus, ps plus, nintendo online, epic games, blizzard, riot games, nintendo eshop, eshop\nhome furniture =35: homegoods, home goods, home bargains, b&m, b and m, dunelm, wilko, the range, robert dyas, homebase, lakeland, container store, the container store, bed bath and beyond, bed bath & beyond, tiger, flying tiger, big lots, crate and barrel, crate & barrel, williams sonoma, sur la table, tupperware party\nhome food =12: dollar_tree, dollar_general, family_dollar, dollar_store, poundland, poundstretcher, poundworld, pound_shop, five_below, ninety-nine_cent_store, action, tedi\nfurniture home =90: ikea, wayfair, west elm, pottery barn, made.com, dfs, habitat, cb2, article furniture, ashley furniture, rooms to go, john lewis, oak furnitureland, sofology, maisons du monde, laura ashley, mattress firm, casper\ntools home garden =45: home depot, the home depot, lowe's, lowes, ace hardware, b&q, b and q, screwfix, toolstation, wickes, menards, harbor freight, true value, bunnings, hardware store, diy store, travis perkins, sherwin williams\ncrafts hobby fun =22: michaels, michael's, hobby lobby, joann, jo-ann, joann fabrics, hobbycraft, blick, the works\noffice school =22: staples store, office depot, office max, ryman, rymans, wh smith, whsmith, kinko's, fedex office, paperchase\nbooks fun school =18: barnes and noble, barnes & noble, waterstones, blackwell's, foyles, half price books, audible credit, thriftbooks\nfuel car transit =48: shell, bp, esso, exxon, exxonmobil, exxon mobil, mobil, chevron, texaco, sunoco, arco, valero, marathon, conoco, phillips 66, citgo, gulf, sinclair, speedway, love's, pilot, total energies, jet, aral, tesla supercharger, gridserve, instavolt, pod point, chargepoint, electrify america, electrify, ionity, evgo, murphy usa\ncar =60: autozone, auto zone, advance auto parts, advance auto, o'reilly, o'reilly's, oreilly auto parts, napa, pep boys, jiffy lube, midas, halfords, kwik fit, kwikfit, discount tire, firestone, goodyear, valvoline, safelite, carglass, autoglass, euro car parts, aaa, the aa, rac\ntransit =16: sbb, sncf, trenitalia, renfe, eurostar, uber, lyft, bolt, ola, free now, freenow, curb, via, waymo, addison lee, zipcar, lime, bird scooter, citi bike, citibike, santander bike, tfl, mta, bart, caltrain, amtrak, greyhound, megabus, flixbus, national express, trainline, the trainline, national rail, lner, gwr, avanti, eurostar, northern rail, scotrail, septa, wmata, metro north, lirr, nj transit, translink, stagecoach, first bus, arriva, gett, blablacar, deutsche bahn\ntravel transit fun =190: airbnb, cabin, air bnb, booking.com, booking dot com, expedia, hotels.com, vrbo, hostelworld, marriott, hilton, hyatt, holiday inn, best western, premier inn, travelodge, ibis, motel_6, super_8, days inn, hampton inn, four seasons, ryanair, easyjet, easy jet, british airways, jet2, wizz air, delta, united airlines, united, american airlines, southwest, southwest airlines, jetblue, jet blue, spirit airlines, frontier airlines, alaska airlines, lufthansa, air canada, qantas, emirates, klm, air france, hertz, enterprise, avis, budget rental, sixt, europcar, turo, kayak, skyscanner, tui, center parcs, butlins\nkids clothes =35: carter's, carters, oshkosh, buy buy baby, mothercare, mamas and papas, the children's place, gymboree\ntoys kids fun gifts =30: toys r us, smyths, smyths toys, the entertainer, hamleys, build-a-bear, build a bear, lego store, disney store\npets =40: petsmart, pet smart, petco, chewy, pets at home, petco grooming, barkbox, bark box, butternut box, pet supplies plus, jollyes, zooplus\nhealth =30: cvs pharmacy, walgreens pharmacy, boots pharmacy, lloyds pharmacy, specsavers, vision express, lenscrafters, warby parker, bupa, kaiser, kaiser permanente, cvs minute clinic, gnc, holland and barrett, holland & barrett, vitamin shoppe, betterhelp, better help, nhs, labcorp, quest diagnostics\nsubs fun =13: netflix, spotify, disney plus, disney+, disney, hulu, hbo, hbo max, max subscription, amazon prime, prime video, prime, prime membership, apple music, apple tv, apple tv plus, apple tv+, apple one, icloud, i cloud, icloud storage, google one, google storage, google drive, dropbox, youtube premium, youtube tv, youtube music, youtube, paramount plus, paramount+, peacock, espn plus, espn+, sling, crunchyroll, now tv, sky, dazn, audible, kindle unlimited, tidal, deezer, soundcloud, pandora, siriusxm, sirius xm, sirius, new york times, ny times, nyt, the times, wall street journal, washington post, the guardian, the economist, economist, substack, medium, chatgpt, chat gpt, claude, openai, midjourney, github, adobe, photoshop, creative cloud, microsoft 365, office 365, canva, notion, linkedin premium, tinder, bumble, hinge, duolingo, headspace, calm, strava, nordvpn, expressvpn, onepassword, twitch, britbox, starz, showtime, mubi, itunes, evernote, grammarly, zoom\nsport fun =38: planet fitness, puregym, pure gym, la fitness, equinox, orangetheory, orange theory, 24_hour_fitness, gold's gym, golds gym, anytime fitness, the gym group, david lloyd, virgin active, ymca, the y, lifetime fitness, crunch fitness, crunch, peloton, soulcycle, classpass, fitness first, mcfit\nphone subs housing =45: verizon, at&t, att, at and t, t-mobile, t mobile, tmobile, sprint, mint mobile, cricket wireless, cricket, metro pcs, boost mobile, google fi, visible, vodafone, o2, ee, three_mobile, giffgaff, giff gaff, sky mobile, tesco mobile, lebara, voxi, smarty, telstra, optus, rogers, bell canada\nsubs housing tech =55: comcast, xfinity, spectrum, cox, virgin media, bt, talktalk, talk talk, plusnet, hyperoptic, community fibre, fios, verizon fios, centurylink, directv, dish network\nhousing =90: british gas, octopus energy, octopus, edf, eon, e.on, scottish power, ovo, ovo energy, bulb, thames water, severn trent, con ed, coned, con edison, pg&e, pge, pg and e, duke energy, national grid, dominion energy, southern california edison, public storage, u-haul, uhaul, tv licensing\ninsurance car housing =95: geico, state farm, progressive, allstate, liberty mutual, farmers insurance, usaa, nationwide, direct line, aviva, admiral, churchill, axa, lemonade insurance, esurance, allianz\ninsurance health =150: blue cross, blue cross blue shield, aetna, cigna, united healthcare, humana\npost office home =12: ups, usps, fedex, fed ex, dhl, royal mail, evri, hermes, dpd, parcelforce, the ups store\ngifts gov =30: unicef, oxfam, salvation army, red cross, british heart foundation, cancer research, doctors without borders, wwf, greenpeace, save the children, wikipedia\ngifts =25: hallmark, card factory, clintons, moonpig, 1-800-flowers, interflora, bloom and wild, bloom & wild, etsy, yankee candle, not on the high street, funky pigeon, patch plants\nfun =16: amc, regal, regal cinemas, cineworld, odeon, vue, vue cinema, imax, cinemark, alamo drafthouse, everyman, dave and buster's, dave & buster's, dave and busters, topgolf, top golf, chuck e cheese, disneyland, disney world, legoland, six flags, universal studios, seaworld, alton towers, thorpe park, madame tussauds, national trust, tate modern, live nation, fandango, seatgeek, seat geek\nsavings =100: vanguard, fidelity, robinhood, charles schwab, schwab, coinbase, trading_212, etoro, trade republic, freetrade, hargreaves lansdown, moneybox, acorns, wealthfront, betterment, scalable capital\n? =30: amazon, ebay, e-bay, facebook marketplace, craigslist, gumtree, temu, aliexpress, ali express, wish, argos, paypal purchase, klarna, qvc, groupon, selfridges, harrods, john lewis partnership, department store, mall, shopping mall, shopping centre, shopping center, online, flea market, car boot sale, yard sale, garage sale, shopping, stuff, things, bits and pieces, bits and bobs, misc, miscellaneous\n",!0)
return w},
$S:z+28}
A.cAV.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
for(w=C.c.U(d).split("\n"),v=w.length,u=this.a,t=x.s,s=0;s<w.length;w.length===v||(0,B.o)(w),++s){r=w[s]
q=C.c.bu(r,":")
p=C.c.P(r,0,q).split("=")
o=B.c([],t)
for(n=C.c.U(p[0]).split(" "),m=n.length,l=0;l<m;++l){k=n[l]
if(k!=="?")o.push(k)}j=new A.oR(o,B.cE(C.c.U(p[1])),e)
for(o=C.c.a7(r,q+1).split(","),n=o.length,l=0;l<n;++l){m=C.c.U(o[l])
if(m.length!==0)u.cH(m,new A.cAT(j))}}},
$S:334}
A.cAT.prototype={
$0(){return this.a},
$S:z+29}
A.cAM.prototype={
$2(d,e){return C.c.b9(" ",e).gt(0)+1>d?C.c.b9(" ",e).gt(0)+1:d},
$S:191};(function installTearOffs(){var w=a._static_1,v=a._instance_1u
w(A,"dgh","e_V",30)
w(A,"ehn","eeI",6)
v(A.Gm.prototype,"gHc","cX",23)
w(A,"ehp","e88",6)
w(A,"eho","e86",31)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(B.j4,[A.cAf,A.cAH,A.cAm,A.cAF,A.cAD,A.cAE,A.cv9,A.cve,A.cvj,A.cti,A.cv0,A.cvi,A.cAJ,A.cAK,A.cAL,A.aGz,A.aGL,A.aGM,A.aGN,A.aGC,A.aGD,A.aGE,A.aGF,A.aGG,A.aGH,A.aGJ,A.aGK,A.aGI,A.aGA,A.aGB,A.cAN,A.cAO,A.cAP,A.cAQ,A.cAR,A.aGW,A.aGX,A.aH2,A.aGY,A.aGZ,A.aH_,A.aH0,A.aH1,A.aGT,A.aGU,A.aGV,A.aGQ,A.aGR,A.c61,A.c6_,A.c60,A.c62,A.c5W,A.c5X,A.c5V,A.c5T,A.c5Y,A.c5Z,A.c5U,A.c6O,A.c6P,A.c6D,A.c6E,A.c6I,A.c6K,A.c4I,A.c4J,A.c6R,A.c6S,A.c6T,A.c6U,A.c6V,A.c3z,A.c3A,A.c4Q,A.c4L,A.c4M,A.c4N,A.c4O,A.c4P,A.c5n,A.c5M,A.c5N,A.c5L,A.c5R,A.c5S,A.c5a,A.c53,A.c54,A.c5j,A.c5l,A.c4z,A.c4y,A.c4x,A.c3R,A.c3S,A.c3T,A.c43,A.c44,A.c45,A.c46,A.c48,A.c3Q,A.c47,A.c49,A.c5A,A.c5B,A.c5C,A.c5D,A.c3D,A.c3E,A.c3F,A.c3H,A.c3I,A.c4K,A.c6f,A.c6g,A.c6h,A.c64,A.c65,A.c6d,A.c6e,A.c67,A.c68,A.c69,A.c6a,A.c6b,A.c6c,A.c63,A.c3P,A.c4i,A.c4j,A.c4k,A.c4p,A.c4q,A.c4r,A.c4s,A.c4t,A.c6l,A.c6m,A.c5y,A.c6y,A.c6z,A.c6B,A.c6n,A.c6o,A.c6p,A.c6q,A.c6r,A.bFc,A.bEB,A.bEC,A.bEE,A.bER,A.bES,A.bET,A.bF3,A.bF4,A.bF5,A.bF6,A.bF7,A.bF8,A.bF9,A.bFa,A.bEU,A.bEz,A.bEd,A.bEe,A.bEf,A.bEp,A.bEq,A.bEr,A.bEs,A.bEt,A.bEu,A.bEv,A.bEN,A.bEO,A.bHi,A.bHj,A.bHu,A.bHC,A.bHK,A.bHM,A.bHD,A.bHE,A.bHL,A.bHF,A.bHG,A.bHH,A.bHI,A.bHk,A.bHl,A.bHm,A.bHn,A.bHo,A.bHp,A.bHq,A.bHr,A.bHs,A.bHt,A.bHv,A.bHw,A.bHx,A.bHy,A.bHz,A.bHA,A.bHB,A.bId,A.bI3,A.bI4,A.bI2,A.bI7,A.bI8,A.bI1,A.bI0,A.bHg,A.bH_,A.bH0,A.bH1,A.bH8,A.bH9,A.bHa,A.bHb,A.bHc,A.bHe,A.bHf,A.bH2,A.bH3,A.bH4,A.bH5,A.bH6,A.bH7,A.bHN,A.bHO,A.bHP,A.bHT,A.bHU,A.bHV,A.bHW,A.bHX,A.bHY,A.bHZ,A.bI_,A.bHR,A.bHS,A.bIw,A.bIx,A.bIi,A.bIh,A.bIg,A.bIf,A.bIs,A.bIe,A.aHN,A.aHO,A.aHU,A.aHF,A.aHE,A.aHP,A.aHQ,A.aHJ,A.aHV,A.aHW,A.aHS,A.aHR,A.aHK,A.aHL,A.aHM,A.aHC,A.aHD,A.bTp,A.bTq,A.bTr,A.bTC,A.bTN,A.bTY,A.bU8,A.bU9,A.bUa,A.bUb,A.bUc,A.bTs,A.bTt,A.bTu,A.bTv,A.bTw,A.bTx,A.bTy,A.bTz,A.bTA,A.bTB,A.bTD,A.bTE,A.bTF,A.bTG,A.bTH,A.bTI,A.bTJ,A.bTK,A.bTL,A.bTM,A.bTO,A.bTP,A.bTQ,A.bTR,A.bTS,A.bTT,A.bTU,A.bTV,A.bTW,A.bTX,A.bTZ,A.bU_,A.bU0,A.bU1,A.bU2,A.bU3,A.bU4,A.bU5,A.bU6,A.bU7,A.bTn,A.bTo,A.bTj,A.bUd,A.bUe,A.bTk,A.bTl,A.bVw,A.bYv,A.bYd,A.bZq,A.bZp,A.bYw,A.bYx,A.bYy,A.bYz,A.bYA,A.bYB,A.bYC,A.bYN,A.bYY,A.bZ8,A.bZj,A.bZk,A.bZl,A.bZm,A.bZn,A.bYD,A.bYE,A.bYF,A.bYG,A.bYH,A.bYI,A.bYJ,A.bYK,A.bYL,A.bYM,A.bYO,A.bYP,A.bYQ,A.bYR,A.bYS,A.bYT,A.bYU,A.bYV,A.bYW,A.bYX,A.bYZ,A.bZ_,A.bZ0,A.bZ1,A.bZ2,A.bZ3,A.bZ4,A.bZ5,A.bZ6,A.bZ7,A.bZ9,A.bZa,A.bZb,A.bZc,A.bZd,A.bZe,A.bZf,A.bZg,A.bZh,A.bZi,A.bYt,A.bYe,A.bYf,A.bYg,A.bYi,A.bYj,A.bYk,A.bYl,A.bYq,A.bYr,A.bYm,A.bYn,A.bYo,A.bYp,A.c_5,A.c_e,A.c_f,A.bZv,A.bZR,A.bZy,A.bZz,A.bZJ,A.bZw,A.bZK,A.bZL,A.bZM,A.bZN,A.bZO,A.bZP,A.bZS,A.bZQ,A.bZB,A.bZC,A.bZD,A.bZE,A.bZF,A.bZG,A.bZH,A.bZI,A.c_j,A.c_k,A.c_h,A.c_i,A.c_a,A.c_b,A.c_c,A.c_d,A.bZU,A.bZV,A.bZW,A.c_6,A.c_7,A.c_8,A.c_9,A.c_3,A.c_4,A.c_2,A.c_1,A.bZY,A.bZX,A.c_0,A.bZZ,A.c__,A.c8x,A.c8y,A.c7A,A.c7B,A.c7C,A.c7N,A.c7Y,A.c88,A.c8j,A.c8s,A.c8t,A.c8u,A.c8v,A.c7D,A.c7E,A.c7F,A.c7G,A.c7H,A.c7I,A.c7J,A.c7K,A.c7L,A.c7M,A.c7O,A.c7P,A.c7Q,A.c7R,A.c7S,A.c7T,A.c7U,A.c7V,A.c7W,A.c7X,A.c7Z,A.c8_,A.c80,A.c81,A.c82,A.c83,A.c84,A.c85,A.c86,A.c87,A.c89,A.c8a,A.c8b,A.c8c,A.c8d,A.c8e,A.c7z,A.c8f,A.c8g,A.c8h,A.c8i,A.c8k,A.c8l,A.c8m,A.c8n,A.c8o,A.c8p,A.c8q,A.c8r,A.c8w,A.aHY,A.aI8,A.aI9,A.aIV,A.aIW,A.aIX,A.aIy,A.aIA,A.aIB,A.aIz,A.aIC,A.aIb,A.aIc,A.aId,A.aIe,A.aIf,A.aIE,A.aIR,A.aIF,A.aIG,A.aIS,A.aIT,A.aIU,A.aIJ,A.aIK,A.aIL,A.aIN,A.aID,A.aIO,A.aIP,A.aHZ,A.aI_,A.aI0,A.aI1,A.aI2,A.aI3,A.aI4,A.aI5,A.aI6,A.aI7,A.aHX,A.aIh,A.aIi,A.aIj,A.aIp,A.aIq,A.aIr,A.aIs,A.aIt,A.aIg,A.aIu,A.aIv,A.aIw,A.aIk,A.aIl,A.aIm,A.aIn,A.aIo,A.cAS,A.aFu,A.aFs,A.cAX,A.cyt,A.cye,A.cyn,A.cyd])
w(B.lR,[A.cAG,A.cAg,A.cAh,A.cAi,A.cAt,A.cAw,A.cAx,A.cAy,A.cAz,A.cAA,A.cAB,A.cAC,A.cAj,A.cAk,A.cAl,A.cAn,A.cAo,A.cAp,A.cAq,A.cAr,A.cAs,A.cAu,A.cAv,A.cvp,A.ctv,A.ctw,A.ctx,A.ctI,A.ctT,A.cu3,A.cue,A.cup,A.cuA,A.cuL,A.cuV,A.cty,A.cth,A.ctz,A.ctA,A.ctg,A.cuW,A.ctB,A.ctC,A.ctD,A.aGP,A.aGS,A.c6L,A.c4S,A.c4T,A.c4U,A.c4W,A.c4X,A.c4Y,A.c4Z,A.c5p,A.c5O,A.c5P,A.c5Q,A.c5b,A.c5c,A.c56,A.c58,A.c59,A.c5d,A.c5e,A.c5f,A.c4A,A.c4B,A.c4C,A.c4D,A.c66,A.bEA,A.bED,A.bEF,A.bHh,A.bHJ,A.bI5,A.bI6,A.bI9,A.bIa,A.bIb,A.bIc,A.bHd,A.bHQ,A.bIv,A.bIj,A.bIk,A.bIl,A.bIn,A.bIo,A.bIp,A.bIq,A.bIr,A.bIt,A.bIu,A.bIm,A.aHI,A.aHG,A.aHT,A.bZo,A.bYu,A.bYs,A.bYh,A.c_g,A.bZA,A.bZx,A.aIa,A.aIx,A.aIM,A.aIQ,A.aIH,A.aII,A.aFt,A.cAW,A.cAV,A.cAM])
w(B.au,[A.qe,A.DX,A.aGy,A.aGO,A.aqB,A.kw,A.zh,A.c7y,A.bz,A.qc,A.oR])
w(B.nM,[A.coo,A.aHH,A.bZT,A.cxg,A.cxf,A.cAU,A.cAT])
v(A.Gm,E.qt)
v(A.OC,E.pl)
v(A.tb,B.zi)})()
B.wE(b.typeUniverse,JSON.parse('{"Gm":{"qt":[]},"OC":{"pl":[]}}'))
var y={c:"[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))",a:"^\\W*(?:my )?[a-z]+ (?:paid|gave|sent) me (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)? for (?:the |my )?([a-z][a-z' -]*?)\\W*$"}
var x=(function rtii(){var w=B.a5
return{l:w("X<i,i>"),I:w("X<i,k>"),M:w("a2<i>"),F:w("bz"),e:w("oR"),U:w("G<bz>"),k:w("G<qe>"),g:w("G<z<bz>>"),R:w("G<aM>"),O:w("G<cr>"),w:w("G<+(cV,i)>"),o:w("G<+(i,cr)>"),m:w("G<+(i,k)>"),c:w("G<+(u,z<k>)>"),f:w("G<+(k,i)>"),A:w("G<+(k,k,aM)>"),s:w("G<i>"),u:w("G<r>"),t:w("G<k>"),q:w("G<i?>"),B:w("qt"),v:w("bI<i,wq>"),C:w("ar<i,i>"),X:w("i2<i>"),a:w("aM"),d:w("cG"),N:w("i"),i:w("n<aM>"),p:w("n<cr>"),D:w("im<i>"),V:w("u"),S:w("k"),T:w("i?"),H:w("en")}})();(function constants(){var w=a.makeConstList
D.ak=new A.tb(0,"word")
D.akA=new A.bz(D.ak,"","same_category",0,null,!1,!1,0,null,!1,null,!1)
D.bW=new A.tb(2,"sep")
D.Fl=new A.bz(D.bW,",",",",0,null,!1,!1,0,null,!1,null,!1)
D.uK=new A.bz(D.ak,"the","the",0,null,!1,!1,0,null,!1,null,!1)
D.Fm=new A.bz(D.ak,"two","two",0,null,!1,!1,0,null,!1,null,!1)
D.akC=new A.bz(D.ak,"that","that",0,null,!1,!1,0,null,!1,null,!1)
D.fi=new A.tb(3,"fix")
D.akD=new A.bz(D.fi,"not","!!",0,null,!1,!1,0,null,!1,null,!1)
D.Fn=new A.bz(D.ak,"one","one",0,null,!1,!1,0,null,!1,null,!1)
D.akE=new A.bz(D.ak,"everything","everything",0,null,!1,!1,0,null,!1,null,!1)
D.Fo=new A.bz(D.ak,"except","except",0,null,!1,!1,0,null,!1,null,!1)
D.akF=new A.bz(D.ak,"of","of",0,null,!1,!1,0,null,!1,null,!1)
D.a_=new A.tb(1,"num")
D.dN=new A.tb(4,"date")
D.iN=new A.tb(5,"rhythm")
D.y3=new A.tb(6,"pot")
D.dO=new A.tb(7,"cat")
D.cNM=w(["konto","giro","account","checking","current account","bank"],x.s)
D.cKW=w(["checking account","checkings account","checking","checkings","chequing account","chequing","current account","bank account","main account","normal account","regular account","debit card","debit","bank","the bank","account","current"],x.s)
D.eAx=new B.aO("account_balance_rounded",D.cNM,D.cKW)
D.d0i=w(["bargeld","bar","cash","wallet"],x.s)
D.cB8=w(["cash","wallet","cash wallet","in hand"],x.s)
D.eBo=new B.aO("mdi_cash",D.d0i,D.cB8)
D.d2E=w(["tagesgeld","spar","saving","rainy","notgroschen"],x.s)
D.cTG=w(["savings account","saving account","saving accounts","savings","savings pot","saving","my savings","high yield savings","high-yield savings","high yield savings account"],x.s)
D.eAY=new B.aO("",D.d2E,D.cTG)
D.d_W=w(["paypal","pay pal","paypal account","pay pal account"],x.s)
D.eAq=new B.aO("",K.me,D.d_W)
D.cy9=w(["kredit","credit","visa","mastercard","amex"],x.s)
D.ctc=w(["credit card","credit","visa","visa card","mastercard","amex","american express"],x.s)
D.eAU=new B.aO("",D.cy9,D.ctc)
D.dfe=w(["depot","broker","stock","aktien","invest","trade","etf"],x.s)
D.cVw=w(["brokerage account","brokerage","broker","investment account","investments","stocks","portfolio","stock account","depot","investing account"],x.s)
D.eB5=new B.aO("",D.dfe,D.cVw)
D.cyq=w([D.eAx,D.eBo,D.eAY,D.eAq,D.eAU,D.eB5],B.a5("G<+(i,z<i>,z<i>)>"))
D.akB=new A.bz(D.ak,"last","last",0,null,!1,!1,0,null,!1,null,!1)
D.cHt=w([D.uK,D.akB,D.Fm],x.U)
D.cm=w([],x.U)
D.Od=w(["first","second","third","fourth"],x.s)
D.akG=new A.bz(D.ak,"both","both",0,null,!1,!1,0,null,!1,null,!1)
D.deJ=w([D.akG],x.U)
D.dOO={half:0,third:1,quarter:2,fifth:3}
D.kt=new B.X(D.dOO,[2,3,4,5],x.I)
D.dRZ={"wall?[\\s-]mart|wal[\\s-]mart|wallmart|warm\\s?art|all\\s?mart":0,"trader\\s+(?:joes|jose|joe|jo's|joseph)|trade\\s+or\\s+joe'?s|traitor\\s+joe'?s":1,"cost\\s?co|costa\\s+co|cosco|cost\\s+go":2,"star\\s+(?:bucks|bux|box|books)|starbux|starbacks":3,"(?:mc|mac|mick|make)\\s+(?:donald'?s?|donnells?)|macdonald'?s?|mick\\s?d'?s":4,"wall?\\s+(?:greens?|grins?)|walgreen|wallgreens":5,"tess?\\s+co|tescos|test\\s+co|tesko":6,"al\\s?di|all\\s+d|all\\s+dee|aldy|old\\s+e|oldie|audi\\s+store":7,"sains?\\s+(?:berr?y'?s?|berries|burys?)|sainsberr?ys?|sands?\\s?burys?":8,"net\\s?(?:flicks|flix|fix|flex)(?<!netflix)":9,"spot\\s+(?:if\\s+(?:i|y|eye)|a\\s+fy|ify|of\\s+i|fi)|sporty\\s?fy|spotifi":10,"(?:i|eye|ai)\\s+(?:key\\s?a|kea|kia|kiya)|ik[iy]ea?|ikeya|akia":11,"home\\s+(?:depo|deepo|dee\\s?po|deport)|homedepot":12,"chick[\\s-]?(?:fill?[ae]t?|fil|full|flay|for\\s+lay|phil)(?:[\\s-](?:a|et|la|lay))?|chic\\s+fil\\s+a":13,"chip\\s?(?:oatley|oltay|poultry|ole?y|otle)|chipoltay|chipolte|chi\\s?potle(?<!chipotle)":14,"five\\s+(?:guise|gize|guy|guides)|5\\s+guys":15,"dunk\\s+in(?:'?\\s+donuts)?|duncan(?:\\s+donuts)":16,"whole\\s+food|hole\\s+foods?|wholefoods":17,"tee?\\s?j\\s?ma(?:x|xx|cks)|tj\\s+max":18,"best\\s+(?:by|bye)":19,"safe\\s+way":20,"(?:pub\\s?licks|public\\s?s|pub\\s+lix)":21,"weg\\s?(?:mens|man)s?(?<!wegmans)":22,"door\\s+(?:dash|dashed)":23,"(?:deliver|deliber)\\s+roo|delivery\\s?roo":24,"(?:pre\\s?mark|prime\\s?ark|pry\\s?mark)":25,"(?:h|age)\\s+(?:and|n|&)\\s+m":26,"wait\\s+rose|weight\\s?rose":27,"more(?:is|\\s+is)\\s?ons?|morrison|morisons":28,"greg'?s|gregs|greggs'":29,"(?:c|see)\\s+v\\s+s":30,"cofee|coffe|coffie|cofffee|kofi":31,"restaraunt|restaurante?|resturant|restarant":32,"grocerys|grocerie|grossery|groseries":33,"a\\.\\s?t\\.\\s?m\\.?|a\\s+t\\s+m":34}
D.dGp=new B.X(D.dRZ,["Walmart","Trader Joe's","Costco","Starbucks","McDonald's","Walgreens","Tesco","Aldi","Sainsbury's","Netflix","Spotify","IKEA","Home Depot","Chick-fil-A","Chipotle","Five Guys","Dunkin","Whole Foods","TJ Maxx","Best Buy","Safeway","Publix","Wegmans","DoorDash","Deliveroo","Primark","H&M","Waitrose","Morrisons","Greggs","CVS","coffee","restaurant","groceries","ATM"],x.l)
D.dO0={zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19}
D.fp=new B.X(D.dO0,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19],x.I)
D.dQ2={"(?:7|seven)[\\s-]*(?:11|eleven)":0,"(?:5|five)\\s+guys?":1,"(?:5|five)\\s+below":2,"forever\\s+(?:21|twenty[\\s-]*one)":3,"motel\\s+(?:6|six)":4,"super\\s+(?:8|eight)":5,"(?:24|twenty[\\s-]*four)\\s+hour\\s+fitness":6,"trading\\s+(?:212|two\\s+one\\s+two)":7,"dollar\\s+tree":8,"dollar\\s+general":9,"family\\s+dollar":10,"dollar\\s+(?:store|shop)":11,"(?:pound|\xa31|1\\s+pound|one\\s+pound|euro)\\s+shop":12,"(?:99|ninety[\\s-]*nine)\\s*(?:cents?|p)?\\s+(?:only\\s+)?stores?":13,"(?:3|three)\\s+mobile":14,"(?:7|seven)[\\s-]*up":15,"wd[\\s-]*(?:40|forty)":16,"1[\\s-]?password|one\\s?password":17,"o\\s?two(?=\\s+(?:bill|contract|phone))":18,"401\\s?\\(?k\\)?|four\\s+oh\\s+one\\s?k":19,"(?:microsoft|office)\\s+(?:365|three\\s+sixty[\\s-]*five)":20,"(?:six|6)[\\s-]?pack":21,"(?:1|one)[\\s-]?way\\s+ticket":22}
D.dHc=new B.X(D.dQ2,["Seven_Eleven","Five_Guys","Five_Below","Forever_21","Motel_6","Super_8","24_Hour_Fitness","Trading_212","Dollar_Tree","Dollar_General","Family_Dollar","Dollar_Store","Pound_Shop","Ninety-Nine_Cent_Store","Three_Mobile","soda","tools","OnePassword","O2","pension","subscription","case of beer","train ticket"],x.l)
D.dSs={january:0,february:1,march:2,april:3,may:4,june:5,july:6,august:7,september:8,october:9,november:10,december:11,jan:12,feb:13,mar:14,apr:15,jun:16,jul:17,aug:18,sept:19,sep:20,oct:21,nov:22,dec:23}
D.h8=new B.X(D.dSs,[1,2,3,4,5,6,7,8,9,10,11,12,1,2,3,4,6,7,8,9,9,10,11,12],x.I)
D.dNW={twenty:0,thirty:1,forty:2,fourty:3,fifty:4,sixty:5,seventy:6,eighty:7,ninety:8}
D.z8=new B.X(D.dNW,[20,30,40,40,50,60,70,80,90],x.I)
D.dRN={two:0,three:1}
D.dHr=new B.X(D.dRN,[2,3],x.I)
D.dNR={ten:0,fifteen:1,twenty:2,thirty:3,forty:4,fifty:5,tenner:6,fiver:7,hundred:8}
D.dIX=new B.X(D.dNR,[10,15,20,30,40,50,10,5,100],x.I)
D.dQE={one:0,a:1,an:2,"couple of":3,"a couple of":4,other:5,second:6,third:7,fourth:8,few:9}
D.W9=new B.X(D.dQE,[1,1,1,2,2,2,2,3,4,3],x.I)
D.dMZ={"little|lid\\s?ll?|leedle|lidel|lyddle":0,"tar\\s+get|targets":1,shall:2,"subs?\\s+way":3,"as\\s+the\\s+(?=\\$?\\d)|as\\s+da|azda":4}
D.dJl=new B.X(D.dMZ,["Lidl","Target","Shell","Subway","Asda"],x.l)
D.dQR={two:0,three:1,four:2,five:3,six:4,seven:5,eight:6,nine:7,ten:8,twelve:9}
D.Wg=new B.X(D.dQR,[2,3,4,5,6,7,8,9,10,12],x.I)
D.dOd={dollars:0,dollar:1,"us dollars":2,"american dollars":3,usd:4,pounds:5,pound:6,quid:7,gbp:8,euros:9,euro:10,eur:11}
D.zc=new B.X(D.dOd,["dollar","dollar","USD","USD","USD","GBP","GBP","GBP","GBP","EUR","EUR","EUR"],x.l)
D.dMm={monday:0,tuesday:1,wednesday:2,thursday:3,friday:4,saturday:5,sunday:6}
D.kx=new B.X(D.dMm,[1,2,3,4,5,6,7],x.I)
D.dMU={one:0,two:1,three:2,four:3,five:4,six:5,seven:6,eight:7,nine:8,ten:9,eleven:10,twelve:11,thirteen:12,fourteen:13,fifteen:14,sixteen:15,seventeen:16,eighteen:17,nineteen:18,twenty:19,thirty:20,forty:21,fifty:22,sixty:23,seventy:24,eighty:25,ninety:26}
D.qd=new B.X(D.dMU,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,30,40,50,60,70,80,90],x.I)
D.dRl={h:0,t:1,q:2,fo:3,fi:4}
D.Wm=new B.X(D.dRl,[2,3,4,4,5],x.I)
D.dOt={"(?:every|each) quarter|quarterly|(?:a|per) quarter":0,"(?:every|each) half year|half[ -]yearly|twice a year|semi-?annually":1,"(?:every|each) fortnight|fortnightly|biweekly|bi-weekly|a fortnight":2,"(?:every|each)(?: single)? month|monthly|(?:once )?(?:a|per) month(?! ago)":3,"(?:every|each)(?: single)? week|weekly(?! (?:shop|shopping|groceries))|(?:once )?(?:a|per) week(?! ago)":4,"(?:every|each)(?: single)? day|daily|(?:a|per) day(?! (?:ago|trip|pass|out))":5,"(?:every|each)(?: single)? year|yearly|annually|annual|(?:once )?(?:a|per) year(?! ago)":6,"(?:as |by |via |it's |that's )?(?:a |my )?(?:recurring|standing order|direct debit|repeating|fixed (?:cost|expense|payment)|regular (?:cost|expense|payment|bill))(?: (?:one|expense|cost|payment|bill|thing))?|on repeat":7}
D.dJW=new B.X(D.dOt,[G.kR,G.kS,G.kQ,G.eZ,G.kP,G.kO,G.kT,G.eZ],B.a5("X<i,+(e9,k)>"))
D.dNX={first:0,second:1,third:2,fourth:3,fifth:4,sixth:5,seventh:6,eighth:7,ninth:8,tenth:9,eleventh:10,twelfth:11,thirteenth:12,fourteenth:13,fifteenth:14,sixteenth:15,seventeenth:16,eighteenth:17,nineteenth:18,twentieth:19,thirtieth:20}
D.Wp=new B.X(D.dNX,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,30],x.I)
D.dPJ={two:0,three:1,four:2}
D.dK6=new B.X(D.dPJ,[2,3,4],x.I)
D.e3g=new B.d("every month","")
D.e3o=new B.d("(?:i )?(?:gave|handed) (?:them |him |her )?(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","note")
D.e9h=new B.d("(?:(?:i )?paid with |(?:i )?gave (?:them )?)(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: note| bill)?[\\s,]+(?:(?:and|got|with)\\W+)*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:back|change|in change)","note")
D.ebe=new B.d("(?:with |minus |less )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:from|by|paid by) (?:my )?(?!(?:me|savings|cash|the|checking|paypal)\\b)[a-z]+","minus")
D.ebm=new B.d("(?:were|down from|normally|usually) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: before)?","was")
D.ecQ=new B.d("(?:the )?change from (?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) was (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)","note")
D.edA=new B.d("(?:for (?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us[\\s,]+)?(?:(?:so|that is) )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:a head|per head|a person|per person|apiece)","part")
D.edY=new B.d("of which (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is|were) (?:for )?[a-z]+(?:'s|\u2019s)","minus")
D.egX=new B.d("divided by (?<k>\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)","div")
D.eid=new B.d("(?:(?:was|got|it was) )?(?:marked down|reduced|knocked down|cut|discounted) to (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","part")
D.el_=new B.d("(?:i'm|i am|i) (?:(?:only|just) )?(?:paying|pay|paid|covering|cover|covered) (?:a |one )?(?<f>half|third|quarter|fifth)(?: of (?:it|that))?","frac")
D.el4=new B.d("(?:with|minus|less|using) (?:a |my |the )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:voucher|coupon|gift card|discount|rebate)","minus")
D.elZ=new B.d("(?:my )?[a-z]+ (?:gives|gave|pays|paid|is giving|will give|owes) me (?:back )?half(?: (?:back|of (?:it|that)))?","half")
D.em2=new B.d("(?:of which )?(?!(?:it|that|he|she)\\b)[a-z]+(?:'s|\u2019s) (?:was|is|part was|part is|share was|half was) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","minus")
D.enH=new B.d("(?:(?:with|minus|and got|got) )?(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) off","minus")
D.eo0=new B.d("(?:i'm|i am|i) (?:(?:only|just) )?(?:paying|pay|covering|cover)(?: (?:only|just))? (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: of (?:it|that))?","part")
D.eoJ=new B.d("between (?<k>\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?","div")
D.epp=new B.d("(?:i |we )?(?:only kept|kept only) the (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) [a-z ]+","part")
D.et7=new B.d("(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us[\\s,]+(?:(?:so|that is) )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) each","part")
D.eyl=new B.d("(?:for (?:two|both)(?: of us)?[\\s,]+)?my half","half")
D.ezn=new B.d("[a-z]+ (?:pays|paid|is paying|covers|covered) (?:his|her|their)(?: own)? (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:himself|herself|themselves|of it|of that))?","minus")
D.dQg={"":0,and:1,my:2,the:3}
D.eGi=new B.a2(D.dQg,4,x.M)
D.dRu={it:0,that:1,this:2,one:3,first:4,second:5}
D.eGl=new B.a2(D.dRu,6,x.M)
D.dQy={one:0,ones:1,other:2,first:3,second:4,third:5,last:6,both:7,cheaper:8,bigger:9,smaller:10,with:11,about:12,from:13}
D.eGt=new B.a2(D.dQy,14,B.a5("a2<au?>"))
D.dRA={savings:0,gov:1}
D.eGR=new B.a2(D.dRA,2,x.M)
D.dOc={subscription:0,membership:1,ticket:2,tickets:3,app:4,bill:5,game:6,games:7,class:8,classes:9,package:10}
D.eH4=new B.a2(D.dOc,11,x.M)
D.dOo={subs:0,insurance:1,phone:2,transit:3,travel:4,housing:5,sport:6}
D.eHX=new B.a2(D.dOo,7,x.M)
D.dNN={tank:0,top:1,fine:2,club:3,show:4,lock:5,paint:6,iron:7,fan:8,pot:9,bin:10,ring:11,watch:12,tie:13,suit:14,dip:15,ice:16,max:17,bolt:18,next:19,gap:20,boots:21,target:22,via:23,ola:24,curb:25,stuff:26,things:27,calm:28,medium:29,action:30,wish:31,crown:32,filling:33,pay:34}
D.eIb=new B.a2(D.dNN,35,x.M)
D.eIB=new B.eH([5,10,20,50,100,200],B.a5("eH<k>"))
D.dNv={says:0,said:1,thinks:2,remembers:3}
D.eJk=new B.a2(D.dNv,4,x.M)
D.dN4={trip:0,holiday:1,vacation:2,car:3,bar:4,ate:5,market:6,ticket:7,tickets:8,baby:9,dog:10,cat:11,flat:12,apartment:13,game:14,nails:15,phone:16,garden:17,table:18,bag:19,copies:20,printing:21,tank:22,gardening:23,horse:24,show:25,club:26,course:27,class:28,meal:29}
D.eJs=new B.a2(D.dN4,30,x.M)
D.dS5={cash:0,paypal:1,savings:2}
D.eJz=new B.a2(D.dS5,3,x.M)
D.dRy={since:0,until:1,till:2,from:3,starting:4,starts:5,ends:6,ending:7,runs:8,cancelled:9,canceled:10}
D.eJH=new B.a2(D.dRy,11,x.M)})();(function staticFields(){$.edn=B.D(x.N,B.a5("oR?"))
$.dgf=!1
$.cYg=null
$.dca=!1
$.ub=!1
$.cYy=!1
$.dcI=B.D(x.N,B.a5("cV"))
$.e0b=B.aG(["subs","housing","power","insurance","phone"],x.N)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"f_A","axE",()=>{var v=D.h8.gck()
return"(?:"+v.a9(v,"|")+")"})
w($,"f_a","dPq",()=>{var v,u,t,s=B.c([],B.a5("G<bu<i,oR>>"))
for(v=$.F3().gdq(),v=v.gI(v);v.k();){u=v.gu()
t=u.a
if(t.length>=6&&!C.c.j(t," "))s.push(u)}return s})
w($,"eX5","cTT",()=>{var v=B.a5("G<DX>")
return B.bs(["pets",B.c([A.nn("Dog","dogs?|puppy|hunde?","dog|puppy|leash|kennel|poop bag|poo bag"),A.nn("Cat","cats?|kitten|katzen?","cat |cat$|kitten|kitty|litter|cattery|scratching"),A.nn("Horse","horses?|riding|pferde?","horse|farrier|hoof|saddle|hay"),A.nn("Birds","birds?|v\xf6gel","bird"),A.nn("Aquarium","fish|fishes|aquari[a-z]*|fish ?tank|fische|terrari[a-z]*","fish|goldfish|guppy|guppies|koi|aquari|terrari|water plants?"),A.nn("Small pets","small (?:pets|animals)|hamsters?|rabbits?|bunny|bunnies|guinea pigs?","hamster|rabbit|bunny|guinea pig|gerbil|hay")],v),"car",B.c([A.nn("Car","car|vehicle|auto","car|tire|tyre|mechanic|garage|oil change|brake|mot|wiper|toll|parking|fine|speeding|driving"),A.nn("Bike","bike|bicycle|cycling|fahrrad","bike|bicycle|inner tube|helmet"),A.nn("Motorbike","motorbike|motorcycle|motorrad","motorbike|motorcycle"),A.nn("Parking","parking|parken","park")],v),"transit",B.c([A.nn("Bus & train","bus|train|trains|metro|subway|bahn","bus|train|subway|metro|tube|tram|rail|oyster|pass"),A.nn("Taxi","taxis?|uber|cabs?","taxi|cab|uber|lyft|bolt|ride")],v),"health",B.c([A.nn("Dentist","dentist|teeth|dental|zahnarzt","dent|teeth|braces|crown|filling|orthodon"),A.nn("Doctor","doctors?|arzt","doctor|gp|specialist|dermat|hospital|physio|therap|surgery|checkup"),A.nn("Pharmacy","pharmacy|medicine|medication|apotheke","medic|meds|pharm|chemist|pill|prescription|painkiller|vitamin|aspirin|ibuprofen")],v)],x.N,B.a5("z<DX>"))})
w($,"eTH","dJS",()=>{var v,u,t=B.c([],x.w)
for(v=D.dGp.gdq(),v=v.gI(v);v.k();){u=v.gu()
t.push(new B.d(B.b("(?<![\\w'])(?:"+u.a+")(?![\\w'])",!1,!1),u.b))}return t})
w($,"f2f","dS7",()=>{var v,u,t=B.c([],x.w)
for(v=D.dJl.gdq(),v=v.gI(v);v.k();){u=v.gu()
t.push(new B.d(B.b("(^\\W*|\\b(?:at|from|to|in|and|then)\\s+)(?:"+u.a+")(?=\\s+(?:(?:was|for|it was|spent)\\s+)?[$\xa3\u20ac]?\\d)",!1,!1),u.b))}return t})
w($,"f3U","dTA",()=>B.b("(\\b(?:on|from|since|dated|date) (?:the )?)?(?<![\\d.,/])(\\d{1,2})/(\\d{1,2})(?:/(?:20)?(\\d\\d))?(?![\\d/])",!1,!1))
w($,"f5I","dVe",()=>B.b("\\b(?:(tooth) (paste|brush(?:es)?)|(sun) (screen|glasses)|(key) (boards?)|(back) (packs?)|(under) (wear)|(mouth) (wash)|(wash) (cloths?)|(sand) (wich(?:es)?)|(smooth) (ies?)|(break) (fast)|(head) (sets?|phones)|(air) (fare)|(skate|snow|white) (boards?)|(motor|bi) (cycles?)|(drug) (stores?)|(house) (plants?)|(note) (books?)|(super) (markets?)|(den) (tists?)|(super) (glue)|(phar) (macy)|(ham|cheese) (burgers?)|(pan) (cakes?)|(lap) (tops?)|(sweat) (shirts?|pants)|(dish) (washers?))\\b(?!\\s+off)",!1,!1))
w($,"eUx","dKE",()=>B.b("(?<![\\w-])(?<!(?:\\b(?:a|an|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|the|few|couple|couple of|several|many|half|[a-z]+teen|[a-z]+ty)|\\d)[ -])hundred(?![\\w-])(?! percent| ?%| times)",!1,!1))
w($,"eY0","dNE",()=>B.b("(?<![\\d.,])([1-9]\\d{0,2})\\.(\\d{3})(?![\\d.,])(?! (?:a|per|the) )",!0,!1))
w($,"f0d","dQe",()=>B.b("(?<![\\w.,])\\.(\\d\\d)(?![\\d.])",!0,!1))
w($,"f0M","dQK",()=>B.b("(?<![\\d.,])(\\d{1,3}) (?:oh|o) ([1-9])(?![\\d.,])",!1,!1))
w($,"en5","awX",()=>{var v,u,t,s="CHF",r=x.N
r=B.D(r,r)
for(v=$.d4H().gdq().gI(0);v.k();){u=v.gu()
t=u.a
if(!$.awY().ab(t)&&!D.zc.ab(t)&&t!=="bucks")r.m(0,t,u.b)}r.m(0,"franc",s)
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
w($,"en9","awY",()=>{var v,u,t,s=x.N
s=B.D(s,s)
for(v=$.d4H().gdq().gI(0);v.k();){u=v.gu()
t=u.a
if(C.c.j(t,B.b("[$\xa3\u20ac\xa5\u20a9\u20ba\u20b9\u20aa\u20b1]",!0,!1)))s.m(0,t,u.b)}return s})
w($,"en1","awW",()=>{var v=B.d8c(D.zc.gck(),!0,x.N)
C.b.C(v,$.awX().gck())
return A.cVh(v)})
w($,"en8","d0l",()=>A.xx("(?<![a-z])("+A.cVh($.awY().gck())+")\\s?(\\d[\\d,]*(?:\\.\\d+)?)"))
w($,"en0","diW",()=>A.xx("(\\d[\\d,]*(?:\\.\\d+)?)\\s?("+A.cVh($.awY().gck())+")(?!\\d)"))
w($,"en7","dj0",()=>B.b("^[$\xa3\u20ac]$",!0,!1))
w($,"ena","d0m",()=>{var v=$.awW()
return A.xx("(?<![\\d.,])(\\d[\\d,]*(?:\\.\\d+)?(?: \\d\\d)?)\\s*("+v+")(?![\\w])(?:(?:\\s+and)?\\s+(\\d{1,2})(?:\\s*(?:rappen|cents?|pence|centimes|ore|\xf8re)(?![\\w])|(?![\\d.,]|\\s*(?:%|percent|"+v+"|for |times ))))?")})
w($,"en3","diY",()=>A.xx("(?<![\\w])(chf|usd|gbp|eur|pln|czk|dkk|nok|sek|aud|cad|hkd|nzd|sgd|jpy|cny|krw|inr|thb|brl|mxn|zar|idr|ils|huf|isk|myr|ron)\\s(\\d[\\d,]*(?:\\.\\d+)?)"))
w($,"en4","diZ",()=>A.xx("(\\d{1,2})\\s(rappen|centimes)(?![\\w])"))
w($,"enb","dj1",()=>A.xx("^\\s+(?:of\\s)"))
w($,"en2","diX",()=>A.xx("^\\W*((?:(?:no|nope|sorry|oh|wait|actually|i mean|i meant|that|it|they|those|was|were|is|are|that's|it's|in|but|and|yes|not|all|both|everything|of them|of course|the|prices?|amounts?|euros but|dollars but|pounds but|not euros|not dollars|not pounds)[\\s,.]+)*)("+$.awW()+")(?:[\\s,]+(?:not (?:euros|dollars|pounds)|instead(?: of (?:euros|dollars|pounds))?|please|though|actually|of course|sorry|by the way|i mean|i think))?\\W*$"))
w($,"en6","dj_",()=>A.xx("^\\W*("+$.awW()+")\\s(\\d\\d)\\W*$"))
w($,"end","dj3",()=>{var v=D.qd.gck()
return v.a9(v,"|")})
w($,"enc","dj2",()=>{var v=$.dj3()
return A.xx("(?<![\\w-])(?:(a|"+v+")\\s(hundred)(?:\\sand)?\\s?)?((?:"+v+")(?:[\\s-](?:"+v+"))?)?\\s("+$.awW()+")(?![\\w])(?:\\s((?:"+v+")(?:[\\s-](?:"+v+"))?)(?![\\w-]))?")})
w($,"eSw","dIV",()=>B.b("(?<=\\d(?: with [a-z]+)?)[\\s,.]+(?:(?:and|but|so|oh|um|uh|of which)\\s+)*(?=(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))? (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking|reimburses|is reimbursing|refunds) (?:half|(?:for )?(?:that|it|all of it|both|the [a-z]+)|[$\xa3\u20ac]?\\d[\\d.,]*(?: of (?:that|it))?)\\W*$|(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))?(?:'s| is) chipping in [$\xa3\u20ac]?\\d[\\d.,]*|(?:he|she|they)(?:'s|'re|'ll| is| are| will| gave| pays) .*me [$\xa3\u20ac]?\\d[\\d.,]*|[$\xa3\u20ac]?\\d[\\d.,]* (?:of (?:that|it|which) )?(?:i'm|i am|i'll be|i will be|i'll|i) (?:getting|get) back|[$\xa3\u20ac]?\\d[\\d.,]* with (?:the )?tip\\W*$|[$\xa3\u20ac]?\\d[\\d.,]* (?:is|are|was|were) for [a-z]+\\W*$|[$\xa3\u20ac]?\\d[\\d.,]* (?:dollars? |bucks |pounds? |quid |euros? )?off with\\b|(?:i )?got [$\xa3\u20ac]?\\d[\\d.,]* back\\W*$|(?:i )?gave (?:them |him |her )?[$\xa3\u20ac]?\\d[\\d.,]*\\W*$|(?:i )?round(?:ed)?(?: it)?(?: up)? to [$\xa3\u20ac]?\\d[\\d.,]*\\W*$|(?:or was it|or) [$\xa3\u20ac]?\\d[\\d.,]*\\W*(?:$|i think)|(?:(?:that's|that was) a )?typo\\b|(?:i )?(?:sent|returned|took) (?:it|that|them) (?:back|yesterday|today)?\\W*$|(?:split|divide|turn|make) (?:it|that) (?:in|into|to) \\S*\\d\\S* and \\S*\\d\\S*$|(?:swap|switch) (?:them|those|the)\\b|i (?:mixed|got) (?:them|those) (?:mixed )?up|both (?:in |on |by |with )?(?:cash|card|paypal|yesterday|today)\\b|(?:better make (?:it|that)|better) [$\xa3\u20ac]?\\d[\\d.,]*|(?:forget|scratch|delete|cancel) (?:that|it)\\b))",!1,!1))
w($,"eSA","dIY",()=>B.b("[\\s,.]+(?:(?:and|so) )*(?:(?:that makes|that's|makes|that comes to|comes to|total(?: was| is|ling)?|altogether|in total|in all|so)[\\s,]+)+([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:in total|altogether|total|in all|all together))?\\W*$",!1,!1))
w($,"eSy","dIX",()=>B.b("^(.*\\d.*?)[\\s,]+or\\s+[$\xa3\u20ac]?\\d[\\d.,]*[\\s,]+(?:let's say|say|make it|call it|take|i'd say|let's go with)\\s+([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$",!1,!1))
w($,"eSq","dIQ",()=>B.b("^(.*?)([$\xa3\u20ac]?\\d[\\d.,]*) and ([a-z][^\\d,]*?),? (?:where|of which|whereas|with) (?:the )?\\3 (?:was|being|is|were) ([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$",!1,!1))
w($,"eSB","dIZ",()=>A.zD("^(.*\\d.*\\b(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))[\\s,]+and (?:then )?(?:again )?(?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eSx","dIW",()=>A.zD("^(.*\\d\\S*?)[\\s,]+(?:and )?(?:the )?(?:again|same(?: again)?) (?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eSi","dIK",()=>A.zD("^\\W*(?:and )?(?:then )?again (?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eSs","dIS",()=>A.zD("^(.*?)\\b(?:at|to|in) ([a-z&' ]+?) and ([a-z&' ]+?)[\\s,]+(?:and )?(?:it was|that was|it cost|for|paid|spent) ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) and ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W*$"))
w($,"eSv","dIU",()=>A.zD("^(?:altogether|in total|total|all together)[\\s,]+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:of (?:that|which)[\\s,]+)?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (?:at |for |was )?([a-z][^\\d,]*?)[\\s,]+(?:and )?(?:the )?rest (?:at |for |was )?([a-z][^\\d]*?)\\W*$"))
w($,"eSn","dIN",()=>A.zD("^([a-z][^\\d,]*?) (?:was |were )?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:the |a )?([a-z][^\\d,]*?) (?:was )?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:and )?the rest (?:was )?[a-z][^\\d]*$"))
w($,"eSp","dIP",()=>A.zD("^\\W*(?:out )?of the ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (?:at|from|for) ([a-z][^\\d,]*?)[\\s,]+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (.+)$"))
w($,"eSt","dIT",()=>A.zD("^\\D*\\b(?:if|whether|was it|either)\\b\\D*([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W+or\\W+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W+(?:it was |was it )?(?:take|let's say|say|make it|go with|let's take)\\s+(.*\\d.*)$"))
w($,"eSl","dIM",()=>A.zD("^\\W*(?:(?:christmas|xmas|birthday) )?(?:presents|gifts)(?: for)?[\\s:,]+(.*\\d.*[a-z].*\\d.*)$"))
w($,"eSr","dIR",()=>B.b("^(?:(?:and|but|so|then|that|now) )*(?:(?:that|it|this|they|those|these)(?:'s| was| is| were| are|'re) |both |all of |all (?:three|two|four|yesterday|\\^|@)|everything |(?:the )?same (?:thing )?again $|\\d+ (?:more|less|extra) $|get rid of |ditch (?:that|it) |drop (?:that|it) |delete |remove |cancel (?:that|it|the) |scratch (?:that|it|the) |undo |never ?mind |nevermind |forget (?:it|that|about|the) |make (?:that|it) |(?:first|second|third|last) one \\$?\\d|correct (?:it|that|this) |change |split \\d (?:ways|between|by)|split (?:it|that|with|in|by|between)|half of (?:it|that)|(?:put|move) (?:that|it|them|both) |the (?:first|second|third|fourth|last|middle|previous|other) (?:one|was|is)|\\d+ (?:of (?:that|it|which))|of (?:that|which) )",!0,!1))
w($,"eSu","a2J",()=>B.b("^(?:at|for|on|from|in|of|to|with|by|into)$",!0,!1))
w($,"eSm","cTO",()=>B.b("^(?:for|was|were|cost|is|at|about|around|spent|paid|to|came|of|like|only|roughly|just)$",!0,!1))
w($,"eSC","dJ_",()=>B.b("(?<![\\w'])(?:withdrew|withdraw|withdrawal|withdrawn|atm(?! (?:fees?|charges?))|cash ?machine|cash ?point|cashpoint|cashed out|(?:took|taken|pulled|got|drew) (?:\\$?\\d+ )?(?:out|@ out|@ from)|(?:took|pulled|got) out|got \\$?\\d+ @|\\$?\\d+ out)(?!\\w)",!0,!1))
w($,"eSk","d3k",()=>B.b("(?<!security |rental )\\b(?:deposit(?:ed)?|paid in|banked)\\b(?! back)",!0,!1))
w($,"eSz","d3l",()=>B.b("\\b(?:top(?:ped|ping)? up|load(?:ed)?|reload(?:ed)?|refilled|charged up)\\b",!0,!1))
w($,"eSo","dIO",()=>B.b("\\b(?:mov(?:e|ed|ing)|transfer(?:red|ring|s)?|shift(?:ed)?|send|sent|put|stash(?:ed)?|sav(?:e|ed|ing)|add(?:ed)?|push(?:ed)?|swap(?:ped)?|convert(?:ed)?|wire[d]?|took|take|pull(?:ed)?|invest(?:ed)?|set aside|go(?:es)?|went|switch(?:ed)?)\\b",!0,!1))
w($,"eSj","dIL",()=>B.b("\\b(?:(?:set|put|laid) (?:\\$?\\d+ )?(?:aside|away|by|to the side)|stashed(?: away)?|saved(?: up)?|tucked away|squirreled away)\\b",!0,!1))
w($,"eLh","dCr",()=>B.b("(?:^| )(?:both(?: of (?:them|those|these))?|all of (?:them|it|those|these|that)|all (?:three|four|five|two|entries)|all(?= (?:\\^|@|was|were|in|with|from|wrong|on))|everything|the lot|them all|all)(?= |$)",!0,!1))
w($,"eLi","axq",()=>B.b("(?:^| )(?:delete|remove|cancel|drop|scrap|scratch(?= (?:that|it|the))|erase|get rid of|take (?:out|off|away)|forget(?: about)?|ditch|leave out|skip|never ?mind|clear|lose|don't (?:count|add|book|log|want)|doesn't count|didn't (?:buy|get|happen|pay)|wasn't (?:me|mine)|already (?:have|logged|entered|added|booked|there|in there)|i take (?:that|it) back|not mine)(?= |$)",!0,!1))
w($,"eLj","cTH",()=>B.b("^(?:minus|plus|book|wrong|right|correct|change|changed|correct|corrected|update|edit|edited|should|supposed|recurring|instead|rather|mistake|mistaken|flat|even|fact|entry|entries|category|move|switch|mark|set|under|goes|belongs|counts|count|split|half|divide|divided|round|rounded|tip|discount|off|coupon|voucher|income|expense|deposit|also|half|twice|double|same|again|happened|refund|refunded|misheard|misread|looked|look|see|says|said|checked|reads|incl|including|included|tax|dollar|great|nice|good|fun|everything|expensive|cheap)$",!0,!1))
w($,"eLq","d2P",()=>B.b("^(?:(?:and|but|so|then|also|actually|oh|um|uh|well|ah|okay|ok|yeah|please|no|,|\\.) )+",!0,!1))
w($,"eLr","dCy",()=>B.b("^(?:including|incl|inclusive of|with) (?:the |a )?(?:bottle )?(?:deposit|tax|vat|shipping|delivery|bags?|service)(?: of)? \\$?\\d+$",!0,!1))
w($,"enh","dj4",()=>B.b("^(?:gave|give|sent|send|borrowed|lent|loaned|owed|received|receive|earned|sold|won|found|refund(?:ed)?|venmoed|zelled|reimbursed|visited|visit|stopped|met|saw|watched|fixed|got|returned|with|random|called|tip|tipped|charged|extra|own)$",!0,!1))
w($,"eLS","axs",()=>A.v("\\b(?:not|never|hasn't|haven't|didn't|did not|won't|wouldn't|can't|cannot|couldn't|refused|have to|has to|need to|needs to|must|should|might|may|maybe|want to|wanted to|going to|gonna|will|i'll|planning to|plan to|forgot to|still|yet|unless|if|try to|trying to|until|before)\\b"))
w($,"eLZ","dCT",()=>{var v=" ",u="tax bill",t="rent deposit",s="rent broker fee"
return B.c([new B.d(A.v("^\\W*(?:i was |while |when |on )?(?:returning|coming back|heading back|driving back) (?:home |back )?(?:from|to) [a-z ]+? (?=(?:i|we) (?:got|grabbed|had|bought|picked up|stopped|paid|ate)\\b)"),""),new B.d(A.v("\\bsold (?:me )?on (?:the|this|that) idea\\b"),v),new B.d(A.v("\\bincome protection\\b"),"life"),new B.d(A.v("\\b(?:received|got) (?:an?|the|my) (?:invoice|bill) (?:from|for) (?:the |my )?(?=[a-z])"),""),new B.d(A.v("\\bwithin \\d+ (?:days|weeks|months)\\b"),v),new B.d(A.v("\\b(?:spent|used|spending|using|blew) (?:all |some |part )?(?:of )?(?:my|the|our) (?:[a-z]+ )?(?:refund|bonus|paycheck|salary|winnings|tips|cashback) (?:on|for|to buy|at) "),""),new B.d(A.v("\\bsalary (?=negotiation|book|calculator|app)"),""),new B.d(A.v("\\bincome tax(?:es)?\\b(?!.*\\b(?:return|refund|back)\\b)"),u),new B.d(A.v("\\breceived (?:my|the|our|an) (?:order|package|delivery|parcel)\\b[\\s,]*(?:from |with |of )?"),""),new B.d(A.v("\\bchang(?:ed|ing) (?:the |my )?oil\\b"),"oil change"),new B.d(A.v("\\bsigned (?:a |the |my )?(?:new )?lease\\b"),"rent"),new B.d(A.v("[\\s,]*\\b(?:and |but )?(?:(?:(?:my|the) )?[a-z]+(?: will|'ll| is going to| should| might| has to| promised to| still has to)|i(?:'ll| will| should| might)) (?:probably |hopefully )?(?:pay me back|reimburse(?: me)?|refund(?: me| it)?|get (?:it|that|this|them|the money|my money)(?: all)? (?:back|refunded|reimbursed)|be reimbursed|pay (?:it|that) back|give (?:it|me) (?:back|half))(?: (?:later|tomorrow|next week|for it|soon))?\\b[\\s,]*"),v),new B.d(A.v("[\\s,]*\\b(?:the |my )?insurance (?:didn't|did not|doesn't|does not|won't|will not|refused to) (?:pay|cover|reimburse)(?: (?:it|for it|that|anything|me))?\\b[\\s,]*"),v),new B.d(A.v("\\b(?:got|came|went|just|drove|walked|headed) back (?:from|to) (?:the |my |a )?(?!(?:the|my|a)\\b)[a-z]+(?: (?:for|and (?:got|bought|had|ordered))\\b|,|(?= [a-z]+ \\d)) ?(?=[a-z])"),""),new B.d(A.v("\\b(?:got|picked up) (?:my |the |our )?([a-z]+(?: [a-z]+)?) back from (?:the |my )?(?:repairs?|repair shop|shop|mechanic|garage|tailor)\\b"),"$1 repair"),new B.d(A.v("\\b(?:returned|gave back|dropped off|brought back) (?:the |my |our )?(rental car|rental|hire car|rental van|moving van|scooter|u-?haul|library books?)[\\s,]+(?:and )?(?=[a-z])(?!got\\b|minus\\b|deposit\\b|less\\b)(?:(paid|cost|was)\\b)?"),"$1|$2"),new B.d(A.v("\\b(?:won|earned) (?:me )?(?:a|the|my) (?:treat|reward|break)\\b"),v),new B.d(A.v("^\\D*\\b(?:won|earned|returned|sold)\\b\\D*? (?:but|and) (?:i |we |still )*(?:paid|had to pay|spent|bought) (?=\\D*[a-z]{3,}\\D*\\d+(?:\\.\\d+)?\\W*$)"),""),new B.d(A.v("\\b(?:freelance|overtime) (?=[a-z]*(?:sitter|designer|writer|editor|artist|developer|photographer|cleaner|nanny)\\b)"),""),new B.d(A.v("\\b(?:i )?(?:used|with|using) (?:my |a |the )?gift card(?: (?:for|on|at)\\b|,)? ?(?!(?:for|of|worth) \\D?\\d)(?=[a-z])"),""),new B.d(A.v("\\bpaid (?:the|a|my|our) deposit (?:for|on) (?:the |a |my |our )?"),"paid for "),new B.d(A.v("\\b(?:to |for )?celebrat(?:e|ed|ing) (?:my |the |our )?(?:bonus|raise|refund|promotion|salary)\\b"),v),new B.d(A.v("\\bbonus (?=(?:dinner|lunch|drinks|party)\\b)"),""),new B.d(A.v("\\binterest[ -]free\\b"),v),new B.d(A.v("\\b(?:because|since|as|after) (?:i |we )?(?:had )?(?:returned|sent back|took back) (?:the |my )?(?:old |other |first )(?:ones?|pair|[a-z]+)\\b"),v),new B.d(A.v("\\b(?:still )?waiting (?:for|on) (?:my|the|a) (?:refund|money|reimbursement)(?: back)?(?: from| for)?\\b|\\brefund (?:is )?still pending\\b"),v),new B.d(A.v("^\\W*(?:i |we )?(?:paid|sent|owed)(?: my| the| back)? (?:taxes|tax|irs|taxman|tax office)\\b"),u),new B.d(A.v("\\bkey deposit\\b"),t),new B.d(A.v("\\b(?:it was |they were |was |were )?sold out(?: so)?\\b"),v),new B.d(A.v("\\b(?:from|with|out of|off) (?:my|the) (?:[a-z]+ )?(?:bonus|salary|paycheck|refund|winnings|tips)\\b"),v),new B.d(A.v("\\b(?:broker|agent|agency|estate agent|realtor)(?:s|.s)? commission\\b"),s),new B.d(A.v("\\bcommission (?:for|to) the (?:broker|agent|realtor)\\b"),s),new B.d(A.v("\\bbonus (?=cards?\\b|points\\b|pack\\b|track\\b)"),""),new B.d(A.v("\\bovertime (?=parking\\b)"),""),new B.d(A.v("\\b(?:refund|return) (?=policy\\b|protection\\b|insurance\\b)"),""),new B.d(A.v(",? (?:and|but) [a-z]+ (?:gave|paid|sent) me nothing(?: back)?\\b"),""),new B.d(A.v("\\bpaid(?: the| my| some)? interest\\b"),"paid loan interest"),new B.d(A.v("\\b(?:owed|owe|paid) the irs\\b"),u),new B.d(A.v("^\\W*(?:i |we )?(?:paid|put down|pay)(?: the| a| my| our)? (?:security |rent |rental )?deposit\\b(?! for| on)"),t)],x.w)})
w($,"eM1","dCU",()=>A.v("\\b(?:(?:they|he|she|it|store|shop) )?(?:not|never|hasn't|haven't|has not|have not|still (?:haven't|hasn't)|didn't|did not|won't|refused to)(?: (?:been|be|get|got|gotten|yet|a|me|my))* (?:refund(?:ed)?|reimbursed?|returned?|credited|received?|paid me(?: back)?|sold)(?: (?:me|yet))*(?: for)?\\b|\\b(?:refund|reimbursement) (?:pending|is pending|not here yet|still missing)\\b"))
w($,"eLX","d2X",()=>A.v("\\b(?:returned (?!from\\b|home\\b|to\\b|the (?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))|(?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:to|i)\\b|(?:his|her|their|my) (?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))))|returning |return of |returns? (?:from|at|to)\\b|(?:sent|took|brought|shipped|mailed|gave|sending|taking|bringing) back (?!to\\b)(?![$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))|(?:sent|took|brought|shipped|mailed|sending|taking|bringing) (?!me\\b|him\\b|her\\b|us\\b)(?:[a-z][a-z' -]*?) back\\b(?! (?:home|to (?:work|school|the (?:office|airport|hotel|station)))\\b)|(?:amazon|zara|zalando|ikea|h&m|online) returns?\\b|(?<!^\\W*)returned\\b|return (?:went through|came through|was processed|is through|got processed)\\b|(?:went|gone|goes|going|is|are) back(?= *(?:,|\\d|\\W*$|to the (?:store|shop)))|(?<!\\b(?:deposit|tax|train|flight|bus|plane|ferry|day|open|happy|first|rail) )return(?=,? (?:of |for )?(?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))))"))
w($,"eLJ","dCG",()=>A.v("\\b(?:(?:got|get|getting|received|have|had) (?:my |the )?(?:[a-z][a-z' -]*? )?(?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:of it )?(?:back|refunded|returned|reimbursed)|got (?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))|refund(?:ed|s)?|reimburse(?:d|ment)|money back|cash back|(?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:back|refunded|returned|credited|refund)|credited(?: me)?|chargeback|charge back)\\b"))
w($,"eM2","dCV",()=>A.v("\\b(?:exchanged|cancel(?:l?ed|lation|ed)|called off|backed out|pulled out|withdrew from|contract|warranty|broken|defective|damaged|faulty|never (?:arrived|came|showed)|didn't (?:arrive|come|fit|work)|overcharged|double charged|charged twice|wrong|recalled|complained|deposit|down payment|tax|taxes|irs|for the|package|order|parcel|return|insurance)\\b"))
w($,"eLR","dCN",()=>A.v("([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))([a-z\\s,.']*?)[\\s,.]+((?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*(?:(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)[\\s,]+)?(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*)([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))((?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)|myself))*)\\W*$"))
w($,"eLL","dCI",()=>A.v("^(.*?)[\\s,]+(?:minus|less|after) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: (?:for|in|of))?(?: (?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps))?[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"))
w($,"eLN","axr",()=>A.v("\\b(?:minus|less|after|kept|keeps?|charged|deducted|withheld|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps))\\b"))
w($,"eLW","dCR",()=>A.v("([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))[\\s,.]+((?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*)(\\d{1,2}) ?(?:%|percent)((?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)|restocking|cancellation|cancelation|handling|fee))*)\\W*$"))
w($,"eLV","dCQ",()=>A.v("\\d (?:of (?:it|that|them|which)|is for|was for)\\b"))
w($,"eLY","dCS",()=>B.c([new B.d(A.v("^\\W*(?:i |we )?gave back (?:the )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:that )?i (?:had )?borrowed(?: from ([a-z]+))?\\W*$"),new A.bTp()),new B.d(A.v("^\\W*(?:my )?([a-z]+) paid back (?:the )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:that )?i (?:had )?(?:lent|loaned|gave)(?: (?:him|her|them))?\\W*$"),new A.bTq()),new B.d(A.v("^\\W*(?:my |the )?([a-z][a-z' -]*?) overcharged me and (?:sent|gave|paid)(?: me)?(?: back)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)?\\W*$"),new A.bTr()),new B.d(A.v("^\\W*(?:i )?(?:got|received) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:back )?for (?:the |my )?(?:empty |empties|bottles|cans| )+\\W*$"),new A.bTC()),new B.d(A.v("^\\W*(?:i )?(?:got )?money back from the water company[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bTN()),new B.d(A.v("^\\W*(?:i )?babysat[a-z ]*[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bTY()),new B.d(A.v("^\\W*(?:my |the )?insurance (?:paid|pays|covered) for (?:the |my )?([a-z][a-z' -]*?)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bU8()),new B.d(A.v("^\\W*(?:the )?([a-z][a-z' -]*?) paid me back ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bU9()),new B.d(A.v(y.a),new A.bUa()),new B.d(A.v("^\\W*(?:i |we )?got back ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:from|for|at) (?:the |my )?([a-z][a-z' -]*?)\\W*$"),new A.bUb()),new B.d(A.v("^\\W*(?:my |the )?((?:[a-z]+ )?insurance|class action|settlement|lawsuit)(?: thing| case| company)? (?:finally )?(?:came through|came in|(?<!insurance )paid|(?<!insurance )paid out)(?: with)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bUc()),new B.d(A.v("^\\W*(?:i )?(?:got )?(?:the )?money from (?:my )?([a-z]+) for (?:the |my )?([a-z][a-z' -]*?)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bTs()),new B.d(A.v("^\\W*(?:my |the )?(?:expenses?(?: report)?|reimbursement)(?: money)? (?:came|went|got|was|were|has been|is) (?:through|in|back|paid(?: out)?|approved|reimbursed|refunded)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bTt()),new B.d(A.v("^\\W*(?:got )?(?:a )?price (?:adjustment|match|protection)(?: (?:from|at) ([a-z' ]+?))?[\\s,]+(?:i )?(?:got )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)?(?: from ([a-z' ]+?))?\\W*$"),new A.bTu()),new B.d(A.v("^\\W*(?:i |we )?(?:got|get|received) (?:half|some|part|most|all) (?:of )?(?:my |the |our )?money back (?:from|for|on) (?:the |my )?([a-z][a-z' -]*?)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bTv()),new B.d(A.v("^\\W*(?:i |we )?(?:returned|sent back|took back|brought back) (?:the |my |a )?([a-z][a-z' -]*?)[\\s,]+.*\\b(?:refund|refunded|got back)(?: was| is| of| came to)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bTw()),new B.d(A.v("^\\W*(?:got )?cash ?back (?:from|on|for) (?:the |my )?(?:credit |debit )?(?:card|[a-z]+)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bTx()),new B.d(A.v("^\\W*(?:i )?(?:got|had|earned|received) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:in|of) tips\\W*$"),new A.bTy()),new B.d(A.v("^\\W*(?:i |we )?((?:walked|washed|cleaned|helped|painted|fixed|moved|watched) [a-z' ]+?)[\\s,]+(?:and )?(?:i )?(?:got|earned|made|received)(?: paid)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: for (?:it|that))?\\W*$"),new A.bTz()),new B.d(A.v("^\\W*(?:somebody|someone|(?:the|a|my|our) (?:guy|girl|man|woman|lady|stranger|student|buyer|neighbou?r)) (?:bought|took) (?:my |our )([a-z][a-z' -]*?)(?: for)?[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bTA()),new B.d(A.v("^\\W*(?:my )?(?:vinted|ebay|depop|poshmark|etsy|facebook|craigslist) sale[\\s,]+(?:of )?(?:the |my )?([a-z][a-z' -]*?)[\\s,]+(?:for )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bTB()),new B.d(A.v("^\\W*(?:i )?(?:got|made) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) for (?:my|the|our) old ([a-z][a-z' -]*?)\\W*$"),new A.bTD()),new B.d(A.v("^\\W*(?:my )?([a-z]+) (?:slipped|handed|tipped) me (?:a )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bTE()),new B.d(A.v("^\\W*(?:i )?found (?:a )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: bill| note)? (?:on|in|under|at) [a-z ]+\\W*$"),new A.bTF()),new B.d(A.v("^\\W*(?:i |we )?(?:gave|paid) (?:my )?([a-z]+) (?:his|her|their|the) (?:money )?back[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$|^\\W*(?:i |we )?gave (?:my )?([a-z]+) (?:his|her|their) money back[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bTG()),new B.d(A.v("^\\W*(?:the )?(?:irs|tax office|taxman|hmrc) (?:sent|gave|paid|owed)(?: me| us)(?: back)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bTH()),new B.d(A.v("^\\W*(?:my |the |a )?([a-z ]*?(?:client|customer|job|gig|shift)) paid(?: me| us)?(?: the invoice| his invoice| her invoice)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bTI()),new B.d(A.v("^\\W*(?:my |the )?invoice (?:was |got )?paid by (?:the |my |a )?([a-z]+) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bTJ()),new B.d(A.v("^\\W*(?:the |our |my )?(garage sale|yard sale|flea market|bake sale|lemonade stand) (?:made|brought|got|earned)(?: in)?(?: me| us)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bTK()),new B.d(A.v("^\\W*(?:my )?[a-z]+ (?:bought|took) (?:my |the )([a-z][a-z' -]*?) (?:off|from) (?:of )?(?:me|us)(?: for)?[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bTL()),new B.d(A.v("^\\W*(?:my )?([a-z]+) (?:gave|paid|sent|venmoed) me (?:back )?(?:(?:his|her|their) (?:half|share|part|third) (?:of|for)|for) (?:the |my |our )?([a-z][a-z' -]*?)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bTM()),new B.d(A.v("^\\W*(?:my )?([a-z]+) (?:is|are) (?:giving|sending|paying) (?:me|us) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bTO()),new B.d(A.v("^\\W*(?:i )?(?:got|received) (?:a )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:cash )?(?:gift|present) from (?:my )?([a-z ]+?)\\W*$"),new A.bTP()),new B.d(A.v("^\\W*(?:i )?(?:got|received) (?:some )?(?:money|cash) for my birthday[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bTQ()),new B.d(A.v("^\\W*(?:the |my )?(child support|alimony|benefits?|stipend|pension|allowance|disability)(?: check| payment| money)? (?:came|arrived|is here|came in|landed|hit)(?: in| through)?[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bTR()),new B.d(A.v("^\\W*(?:got )?(?:my |the )?deposit (?:for|on) (?:the |my )?([a-z][a-z' -]*?) (?:came )?back[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bTS()),new B.d(A.v("^(?!.*\\b(?:bottles?|cans?|key)\\b).*\\bdeposit (?:came )?back[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: for (?:the )?[a-z]+| [a-z]+)?)?\\W*$"),new A.bTT()),new B.d(A.v("^\\W*(?:the )?([a-z]+) kept [$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))[\\s,]+(?:and |but |so )?(?:i )?got ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) back\\W*$"),new A.bTU()),new B.d(A.v("^\\W*((?:i |we )?sold [a-z][a-z' -]*?(?: for)?) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))[\\s,]+(?:but |and )?(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)))*\\W*$"),new A.bTV()),new B.d(A.v("\\b((?:[a-z]+ )?insurance)(?: company)? (?:paid|pays|covered|gave|sent)(?: out| me| us| back)+ ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: (?:for|on) (?:the |my )?([a-z][a-z' -]*?))?\\W*$"),new A.bTW()),new B.d(A.v("^\\W*(?:the |my )?((?:electric|electricity|gas|water|power|phone|utility|internet)(?: bill| company| provider)?) (?:credited me|credited|(?<=bill )credit|gave me|sent me)(?: back)?(?: of)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)?\\W*$"),new A.bTX()),new B.d(A.v("^\\W*(?:i |we )?(?:sublet|subletting|rented out|renting out)(?: (?:my|the|our|a))? ([a-z][a-z' -]*?)(?: to [a-z]+)?(?: for)?[\\s,]+(?:got |for )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bTZ()),new B.d(A.v("^\\W*(?:i |we )?borrowed ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:from|off) (?:my )?([a-z]+)\\W*$"),new A.bU_()),new B.d(A.v("^\\W*(?:my )?([a-z]+) (?:returned|gave back|gave me back|repaid)(?: me)? (?:the |his |her |my )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: (?:that )?i (?:lent|loaned|gave)(?: (?:him|her|them))?)?\\W*$"),new A.bU0()),new B.d(A.v("^\\W*(?:i )?(?:got|received|had|collected) (?:my |some )?tips?[\\s,]+(?:of |for )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bU1()),new B.d(A.v("^\\W*(?:i |we )?((?:babysat|babysitting|dog ?sitting|dog sat|tutoring|tutored|pet ?sitting|house ?sitting|cat ?sitting|mowed|mowing|shoveled|raked|donated (?:plasma|blood))[a-z ]*?)[\\s,]+(?:and )?(?:i )?(?:got|earned|made|received)(?: paid)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: for (?:it|that))?\\W*$"),new A.bU2()),new B.d(A.v("^\\W*(?:i |we )?(?:returned|took back|brought back|dropped off|cashed in)(?: the| my| some| our)? (?:empty |empties|bottles|cans|bottles and cans)+[\\s,]+(?:and )?(?:got |for |back )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)?\\W*$"),new A.bU3()),new B.d(A.v("^\\W*(?:i |we )?(?:got|received) (?:a )?(?:store credit|credit|voucher|gift card)(?: of| for| worth)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:for|from) (?:the |my )?return(?:ing)?(?: (?:of )?(?:the |my )?([a-z][a-z' -]*?))?\\W*$"),new A.bU4()),new B.d(A.v("^\\W*(?:a )?charge ?back[\\s,]+(?:of |for |from )?(.*?)([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bU5()),new B.d(A.v("^\\W*(?:(?:i|we|the|my|our|landlord|landlady|got|get|has|have|finally) )*(?:returned |refunded |gave (?:me|us)(?: back)? |sent (?:me|us)(?: back)? |paid (?:me |us )?back )?(?:(?:the|my|our) )?((?:security |rental |rent |apartment )?deposit|down ?payment)(?: (?:was|is|came|got|has been))* ?(?:returned|refunded|back|paid back|sent back)?[\\s,]+(?:of |for )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back| returned| refunded)?\\W*$"),new A.bU6()),new B.d(A.v("^\\W*(?:i |we )?exchanged (?:the |my |a )?([a-z][a-z' -]*?)[\\s,]+(?:and |but )?(?:i )?(?:had to )?(?:paid|pay|added|cost|costs)(?: me)?(?: another| an extra)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: more| extra| on top)?\\W*$"),new A.bU7())],B.a5("G<+(cV,i(dX))>")))
w($,"eM3","dCW",()=>A.v("\\b(?:i|i've|we|we've|it|its|it's|that|they|them|he|she|the|a|an|my|our|some|something|stuff|things|one|two|three|of|to|at|from|for|in|on|and|but|so|then|just|finally|already|now|also|was|were|is|are|been|has|have|had|be|got|get|getting|gets|received|gave|give|sent|send|sending|took|taking|brought|bringing|shipped|mailed|went|goes|going|gone|back|returned|returning|returns?|refund|refunded|refunds|reimbursed|reimbursement|money|cash|credited|me|us|again|worth|cost|price|didn't|doesn't|don't|did not|fit|arrive|arrived|come|came|never|work|broken|broke|defective|damaged|faulty|wrong|size|too|big|small|cancel|canceled|cancelled|cancellation|backed|pulled|out|withdrew|called|off|which|exchanged|because|store|shop|online|amount|full|all|everything|paid|well|okay|oh|um|uh|total|return|by)\\b"))
w($,"eLP","dCL",()=>A.v("^\\W*(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*(?:(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)[\\s,]+)?(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))|\\d{1,2} ?(?:%|percent))((?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)|(?<=for )[a-z]+))*)\\W*$"))
w($,"eLO","dCK",()=>A.v("\\d.*\\b(?:returned|returning|sent|took|brought|shipped|gave|sending|taking) (?:(?:half|some|part|most|all|one|two) of )?(?:it|them|that|those|these|half|everything)\\b|\\b(?:reimbursed|refunded|covered|paid) (?:half|a third|a quarter)\\b"))
w($,"eLT","dCO",()=>A.v("^(\\D*(?:\\d \\D*)?)([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))[\\s,]+(?:and |but )?one (?:of them |of those )?(?:is going|went|goes|has gone) back[\\s,]+(?:for |that.s )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"))
w($,"eM_","d2Y",()=>A.v("^\\W*(?:(?:oh|and|then|so|um|uh|also|okay|yesterday|today)\\W+)*(?:(?:i|we) )?(?:just |finally |also )?(?:returned|sent back|took back|brought back|(?:amazon|zara|zalando|ikea|target|h&m|online) returns?|[a-z&]+ refunded(?: me)?(?: for)?(?: the| my)?|(?:sent|took|brought|returned|sent back|took back|brought back) (?:the|my|a|two of|one of)|sold (?:the|my|a)|sent|brought)\\W*$"))
w($,"eLU","dCP",()=>A.v("^\\W*(?:(?:oh|and|then|so|um|uh|also)\\W+)*(?:my )?([a-z]+) (?:just |finally )?(?:paid me|gave me|sent me) back\\W*$"))
w($,"eLQ","dCM",()=>A.v("^\\W*(?:(?:oh|and|then|also|so|um|uh|okay|ok|well)\\b\\W*)*"))
w($,"eLM","dCJ",()=>A.v(y.a))
w($,"eM0","cTJ",()=>A.v("[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))"))
w($,"eLK","dCH",()=>A.v("\\b(?:yesterday|today|(?:on |last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day|last week)\\b"))
w($,"eMb","dD2",()=>C.b.aW(C.c.bW("i you he she it we they me him her us them the a an this that these those my\nyour his our their there here on in at of to for from by with as so or but and\nif when because well oh boy ah um uh hmm hm okay ok yeah yes yep right alright\nsorry wait hold sec second moment let look looking looked see saw seen check\nchecked checking just now actually really exactly precisely precise basically\nprobably maybe perhaps apparently obviously honestly honest anyway though\nstill only even about around roughly approximately almost nearly close closer\nsomewhere something like more think thought guess believe remember remembered\nrecall correctly mean meant know knew sure say says said saying told tell tells\nread reading misread misheard mistake mistaken wrong correct incorrect error\ntypo oops whoops figure number price prices amount sum total bill receipt slip\napp bank card statement account screen display website site online email\nconfirmation invoice check tag label sign register till cashier waiter\nwaitress driver clerk guy lady man woman wife husband friend mom mum dad\nbrother sister boyfriend girlfriend partner is was were are be been being am\nhas had have having do did does done came come comes coming ended up end\nfinally final eventually out turned turns turn went go going got get gets paid\npay cost costs costing charged charge charges charging asked wanted wants took\ntakes shows showed showing shown stands stood listed written wrote put typed\nentered should could would must might may will can not no isn't wasn't don't\ndidn't than all everything altogether overall whole full what where how which\nwho then before earlier too also very quite bit little lot\n's 're 've 'd it's that's i'm i've i'd they're should've must've could've\nwould've there's let's what's paypal reality fact truth memory head\nrounded dollars rang ring rung ringing giving given handed billed billing\nlooks look like booking confirmation reservation menu cheaper cheap expensive\npricier higher lower dearer raised upped increased reduced dropped went going\napps phone computer website page order receipts bills machine terminal reader\ncharge fee tax included including inclusive everybody someone somebody staff\nserver barista bartender boss owner seller shop store place lady guys folks\nreckons reckon figured figure calculated counted recounted added adding math\nmaths swear bet promise pretty certain positive believed forgot forget\nremembering noticed notice realized realised heard hear read quoted quote\nestimate estimated agreed settled negotiated haggled bargained new real true\nproper official officially supposedly allegedly weird funny strange crazy wow\ndamn shoot geez gosh god man dude anyways basically literally simply after\nwhile since until yet ever never once now today's whatever anyway alas sadly\nunfortunately luckily thankfully mine ours pen note clue idea double printed brought off remembers prices these days sticker found paying down stopped being such thing things dollar bucks pounds euros quid\n",B.b("\\s+",!0,!1)),new A.bVw()).iw(0))
w($,"eM7","dCZ",()=>A.v("\\b(?:instead|of (?:that|it)|(?:and|the) (?:mom|mum|dad|brother|sister|friend|husband|wife) \\D?\\d\\S*|again|later|with (?:a |an )?\\D?\\d\\S*|to me|gave|back|left|minus|plus|more than|less than|each|every|tip|(?<!up |down |looking )at \\D?\\d\\S*|(?<!\\b(?:it|is|was|them) )for \\D?\\d\\S*|(?:not|wasn't|isn't|no) \\D?\\d\\S*|(?:i|we) (?:have|had|got) \\D?\\d\\S*|could(?:n't)? have|would have|was going to|thought (?:it|that)|and \\D?\\d\\S*|or \\D?\\d\\S*)(?!\\w)|\\d ?(?:%|percent|am|pm|minutes?|hours?|days?|people|years?)|\\d:\\d"))
w($,"eM6","dCY",()=>A.v("^\\W*(?:(?:oh|and|also|then)\\W+)*([a-z][a-z'. -]*?) (?:for )?\\D?\\d\\S*\\W*$"))
w($,"eMd","dD4",()=>A.v("^\\W*((?:(?:oh|and|also|then)\\W+)*)([a-z][a-z'. -]*?)\\W*$"))
w($,"eMa","dD1",()=>A.v("\\b(?:is|was|were|be|been|being|it's|that's|says?|said|shows?|showed|paid|pay|cost|costs|came|comes|come|got|get|took|take|want(?:s|ed)|charged?|billed|turns|turned|ended|gave|told|look(?:s|ed|ing)?|saw|see|check(?:ed|ing)|read|misread|rang|made|make|found|swear|bet it|think|guess|believe|remembers?)\\b"))
w($,"eM9","dD0",()=>A.v("[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?![\\d%])"))
w($,"eM8","dD_",()=>A.v("^\\W*(?!.*\\b(?:clock|weather|temperature|scale|score|thermometer)\\b)[a-z' ]{2,40} (?:says?|said|shows?|showed|reads|stopped at|is for|was for)(?: that)?(?: it(?:'s| is| was))? \\D?\\d+(?:[.,]\\d+)?\\W*$|\\bgave it to me for \\D?\\d+(?:[.,]\\d+)?\\W*$"))
w($,"eMc","dD3",()=>A.v("^\\W*[a-z' ]*\\b(?:is|live|lives|are) (?:at|on) (?:number|floor) \\d+\\W*$|^\\W*(?:i|we)(?: still)?(?: have|'ve got| got) \\D?\\d+\\S* left\\b[^\\d]*$|^\\W*(?:the |my )?next (?:visit|appointment|time|game|show|class) is\\b.*$"))
w($,"eMP","dDG",()=>A.v("\\b(payment|installment|instalment|rate|part|lottery|lotto|numbers?)[\\s,]+(?:number )?\\d{1,2}(?:st|nd|rd|th)? (?:out )?of \\d{1,3}\\b(?=.*\\d)"))
w($,"eOZ","dFH",()=>A.v("[\\s,]+(?:(?:they|it|that|which|and|but)\\W+)*(?:(?:was|were|is|are|got)\\W+)?(?:(?:reduced|marked down|on sale|discounted|on offer|down)[\\s,]+)+(?:and )?(?:they |it )?(?:went )?(?:down )?from ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:down )?to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eMA","dDr",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(.*?[a-z]) (?:there|out|one way|to get there|on the way there|outbound) (?:was |for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:(?:the way |on the way |the )?back|home|return(?: (?:flight|trip|ticket|journey|ride))?) (?:was |for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eNk","dE9",()=>A.v("(?<=[a-z] )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?=\\W*$|,| and )"))
w($,"ePN","dGt",()=>A.v("\\b(?:two|2|three|3) for (?:one|1|two|2)\\b(?: (?:deal|offer))?(?=.*\\d)"))
w($,"eMM","dDD",()=>A.v("^\\W*(?:(?:i have|i got|we have|just|okay)\\W+)*(?:two|three|four|five|six|[2-6]) (?:things|items|expenses|entries|bookings)\\b[\\s,:]+(?=[a-z])"))
w($,"eNH","dEu",()=>A.v("[\\s,]+(?:including|incl\\.?|inclusive of|which includes|that includes)(?: (?:a|the))? (?:(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:of |for )?(?:a )?)(?:deposit|tax|vat|shipping|delivery|postage|service)(?: (?:fee|charge|costs?))?\\b"))
w($,"eOg","dF0",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:more than (.+? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?:,)? i (?:didn't|did not|haven't) sp(?:end|ent)|i (?:didn't|did not|haven't) sp(?:end|ent) more than (.+? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))(?: today)?\\W*$"))
w($,"ePa","dFS",()=>A.v("^(.*[a-z].*?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))[\\s,]+(?:and )?(?:at )?([a-z][a-z'\u2019& -]*?) (?:was |is |cost )?(?:exactly |just )?(?:the same|the same amount|just as much|as much|(half) (?:of that|as much|that))\\W*$"))
w($,"eP9","dFR",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:at )?([a-z][a-z'\u2019& -]*?) (?:was |is |cost )?(?:exactly |just )?(?:the same|the same amount|just as much|(half) (?:of that|as much|that))\\W*$"))
w($,"eMu","dDl",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so)\\W+)*(?:(?:that|it|this) )?(?:belongs?|goes|should go|put (?:that|it)) (?:to|in|into|under|with) (?:the )?([a-z][a-z' ]*?)[\\s,]+(?:(?:and|so|but)\\W+)*(?:please )?(?:create|make|add|set up) (?:that|it|one|this)(?: (?:please|for me))?\\W*$"))
w($,"eNv","dEj",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|sorry|actually)\\W+)*(?:i|we)(?:'ve| have| had)? (?:already )?(?:had|have|got|entered|added|booked|logged|noted|recorded|put in|said) (?:that|it|this)(?: one)?( already| before| earlier| in there)?\\W*$"))
w($,"ePV","dGB",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|also)\\W+)*(?:there (?:was|were)|(?:that|it) (?:also )?(?:included|had|has|includes)) (?:also )?(?:(?:some|a|an|the) )?(?:([a-z][a-z' -]*?) (?:for|worth|at) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:of |worth of |for )?([a-z][a-z' -]*?))(?: (?:in|on) (?:there|it|that))(?: too| as well| also)?\\W*$"))
w($,"ePC","dGj",()=>A.v("^\\W*(?:please )?(?:subtract|deduct|take)(?: (?:off|away))? (?:that|it)(?: (?:off|away))?(?: (?:from|off)(?: of)? (?:it|that|the first(?: one)?|the other(?: one)?))?(?: again| please)?\\W*$"))
w($,"eN_","dDQ",()=>A.v("^\\W*(?:(?:and|but|oh)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|which) (?:was|were|is) (?:(?:a|the|my) )?(?:deposit|refund)\\b.*$"))
w($,"eMQ","dDH",()=>A.v("^\\W*(?:\\d\\W+){2,}\\d\\W*$"))
w($,"eNW","d34",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:please|can you|i want|i need|let's)\\W+)*(?:create|make|add|set up|new) (?:me )?(?:(?:two|three|four|2|3|4) )?(?:new )?categories(?: (?:called|named|for))?[\\s,:]+([a-z][a-z' ,&-]*?)\\W*$"))
w($,"eOW","dFE",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?(?:(?:one|transfer|money|amount)? ?(?:to|into|for) )?(?:the |my )?([a-z][a-z ]*?)(?: (?:one|transfer|deposit|amount))? was (?:actually |only )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"ePY","dGE",()=>A.v("[\\s,]*\\b(?:was|were|originally|used to be) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|it's|is|are)\\W+)*now (?:only )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eP_","dFI",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|they) (?:was |were |is |got )?)?(?:reduced to|down to|marked down to|on sale for|now(?: only)?|more precisely|more exactly|to be (?:exact|precise)|exactly) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eO2","dEO",()=>A.v("^\\W*(?:(?:it|that|which)\\W+)?(?:doesn't|does not|didn't) exist(?: yet)?[\\s,]+(?:(?:so|and|then|please)\\W+)*(?:make|create|add) (?:it|that|one)\\W*$"))
w($,"eQ9","dGQ",()=>A.v("^\\W*that(?:'ll| will| would|'d) be \\D?(\\d[\\d.,]*)"))
w($,"ePP","dGv",()=>A.v("^\\W*(?:first(?: at| to)? )?([a-z][a-z' &-]*?)[\\s,]+(?:and )?then (?:(?:at|to) )?([a-z][a-z' &-]*?)[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:then )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eOv","dFd",()=>A.v("^\\W*(?:the )?(?:one|first)(?: one)? (?:was |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:the )?(?:other|second)(?: one)? (?:was |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:at|for|from) (.+?)\\W*$"))
w($,"eMU","dDL",()=>A.v("\\b((?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)),? (?:and )?not (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"eMX","dDO",()=>A.v("^\\W*(?:(?:okay|so|now|the|my)\\W+)*((?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))['\u2019]?s (?:expenses|spending|purchases|receipts|entries)\\W*$"))
w($,"eNl","dEa",()=>A.v("\\bfrom (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) down to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"ePy","dGf",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(.*?[a-z]) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:there|out|one way)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:for )?the way )?(?:back|home|return)\\W*$"))
w($,"eP7","dFP",()=>A.v("^(.*[a-z].*?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))[\\s,]+(?:and )?(?:the )?same(?: amount)?(?: again)? (?:at|for) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eP8","dFQ",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?same(?: amount)?(?: again)? (?:at|for) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eN7","dDY",()=>A.v("^\\W*(?:(?:and|so)\\W+)*(?:each(?: one)?(?: of us)?|everyone|everybody|every person) (?:pays|paid|is paying|gets|takes|covers)?\\s*(?:(?:a|one|their|his|her) )?(half|third|quarter)\\W*$"))
w($,"eOd","dEZ",()=>A.v("^\\W*(?:(?:and|but|so)\\W+)*(?:i|we) (?:didn't|did not|haven't|have not) (?:spend|spent|buy|bought|have|had|pay|paid)(?: (?:for|on))? (?:any ?thing )?(?:more|else)(?: (?:today|yesterday|than that))?\\W*$"))
w($,"eNL","dEy",()=>A.v("^\\W*(?:(?:oh|and|but|no|nope|wait|actually|sorry|well|yeah)\\W+)*(?:i did|i paid(?: (?:for )?(?:it|that|this))?(?: myself)?|it was me|that was me|i got (?:it|that|this)(?: one)?|(?:just )?(?:kidding|joking)|i'm (?:just )?(?:kidding|joking)|(?!(?:i|we) )(?:he|she|they|[a-z]+) (?:didn't|did not)(?: pay)?(?: (?:for )?(?:it|that))?)(?: (?:actually|after all|though|myself))*\\W*$"))
w($,"eNd","dE3",()=>A.v("^\\W*(?:(?:and|so|okay|no|but)\\W+)*(?:(?:that's|that is|it's|is) (?:fine|okay|ok|good|alright|all right)(?: (?:like that|that way|as is))?|keep (?:it|the rest|the change)|(?:the )?rest is (?:the )?tip|no change)\\W*$"))
w($,"ePd","dFV",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the (?:pump|till|register|terminal|display|screen|meter|app|bill|cashier) (?:says|said|shows|showed) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|(?:it's |it was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:it says(?: here| on the receipt)?|says here|is what it says(?: here)?|according to the receipt|to be (?:exact|precise)|exactly|on the dot))\\W*$"))
w($,"eON","dFv",()=>A.v("^\\W*(?:(?:that was|that is|it was|and|so)\\W+)*(?:per|a|each) (?:night|day|week)[\\s,]+(?:(?:and|we|i|it|was|were|stayed|there|for|had)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights?|days?|weeks?)\\W*$"))
w($,"eQa","dGR",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:with|including|incl\\.?) (?:the )?([a-z]+)(?: it was| it's| that's)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|(?:i |we )?(?:paid |gave )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|including|incl\\.?) (?:the )?([a-z]+))\\W*$"))
w($,"eQ8","dGP",()=>A.v("^\\W*(?:(?:and|but|oh)\\W+)*(?:that|it|those|they|there) (?:was|were) (?:for )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?!times|nights|days|hours|weeks|people|persons|of us|dollars|bucks|pounds|euros|quid|cents)[a-z]+s\\W*$"))
w($,"eN2","dDT",()=>A.v("^\\W*(?:(?:oh|no|wait|actually|and)\\W+)*(?:i )?(?:(?:don't|do not) (?:need|want) (?:that|it|this)(?: (?:one|anymore|after all))?|(?:that|it|this)(?: one)? (?:can|should|has to|needs to) (?:go|be (?:deleted|removed)))\\W*$"))
w($,"eNO","dEB",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:knock|shave|cut|drop) (?:off (?:another )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) off)(?: (?:of )?(?:that|it))?\\W*$"))
w($,"ePK","dGq",()=>A.v("(?<![\\d.,$\xa3\u20ac])(\\d{1,3}) (\\1\\.\\d\\d)(?!\\d)"))
w($,"eO9","dEV",()=>A.v("^\\W*([a-z][a-z'&. -]*?(?:, [a-z][a-z'&. -]*?)*,? and [a-z][a-z'&. -]*?),? ([$\xa3\u20ac]?\\d[\\d.]*(?:(?:, | |,? and )[$\xa3\u20ac]?\\d[\\d.]*)+)\\W*$"))
w($,"eN5","dDW",()=>A.v("^\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) each for ([a-z]+)(?:'s)? and ([a-z]+?)(?:'s|s)? (?:gifts?|presents?)\\W*$"))
w($,"eMn","dDe",()=>A.v("\\b(?:an?|one) ([a-z]+(?: [a-z]+)?) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) and (?:another )?(?:one|another) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eMN","dDE",()=>A.v("^\\W*(?:two|2) ([a-z]+(?: [a-z]+)?)[\\s,]+(?:for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eNx","dEl",()=>A.v("\\bhalf (?:of )?(?:my|our) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?= [a-z]+ and\\b)"))
w($,"ePp","dG6",()=>A.v(",? (?:\\d+|two|three|four|five|six|seven|eight|nine|ten|\\w+ty) something,? (?:(?:like|say|maybe|make it|call it|i think|probably) )+(\\D?\\d[\\d.]*)"))
w($,"ePk","dG1",()=>A.v("^(\\W*(?:(?:and|then|so|yesterday|today|i|we)\\W+)*)(?:(?:did|do|went|gone|was|were) )?(?:(?:my|the|our|some|a bit of|a little) )?(?:shopping|shop) (?:at|in) (?=[a-z])"))
w($,"eN9","dE_",()=>A.v("^\\W*(?:(?:we|i|let\\x27s|and|oh)\\W+)*(?:(?:split (?:it|that|this|the bill)|go|went|did|do|going) (?:fifty[ -]fifty|50[ -]50|in half)|(?:go|went|going) halves)(?: on (?:it|that|this))?\\W*$"))
w($,"eNY","dEJ",()=>A.v("\\b\\d{1,4}[ -]?(?:watt|volt|amp|mah|gb|tb|megabyte|gigabyte)s? (?=[a-z][^\\d]*\\d)"))
w($,"eQ6","dGN",()=>A.v("^(\\W*(?:for )?)(?:an?|one|two|three|four|\\d{1,2}) (?:day|week|month|year)(?:s|\\x27s|s\\x27)?(?: worth)? of (?=[a-z][^\\d]*\\d)"))
w($,"eMr","dDi",()=>A.v("^\\W*(?:at|around) (?:\\d{1,2}|nine|ten|eleven|twelve|noon)(?: (?:am|pm|a\\.m\\.|p\\.m\\.|o\\x27clock))?[\\s,]+(?=(?:i|we) [^\\d]*\\d)"))
w($,"eOX","dFF",()=>A.v("^\\W*pump (?:number )?\\d{1,2}[\\s,]+(?=\\D?\\d)"))
w($,"eOm","dF5",()=>A.v("\\b((?:gate|studio|platform|route|terminal|aisle|exit) )\\d{1,3} (?!(?:and|also|then|oh|for|bucks|dollars|on|at)\\b)(?=[a-z][^\\d]*\\d)"))
w($,"eNS","dEF",()=>A.v("^(\\W*(?:bus|line|tram|train|subway) )(?:number )?\\d{1,3}, (?=\\D?\\d+\\.\\d\\d\\W*$)"))
w($,"eMD","dDu",()=>A.v("(?<=\\b(?:split|divide|share)(?: (?:it|that|this|them|the bill))?(?: up)? )(?:by|into|in|among|amongst) (?=(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: ways| people| parts| of us)?\\W*$)"))
w($,"ePq","dG7",()=>A.v("^\\W*(?:and |we )?(?:split|divided?) (?=(?:by|between|among|into) )"))
w($,"eOp","dF8",()=>A.v("\\b((?:split|divided?|shared?)(?: (?:it|that|this))? (?:up )?(?:between|among|amongst|by)) (?:the |all )(?=(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us)"))
w($,"eQ1","dGI",()=>A.v("^\\W*(?:(?:it was|that was|a|and|oh)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)[ -]?way split\\W*$"))
w($,"eO4","dEQ",()=>A.v("^(\\W*[a-z][a-z ]*?) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:(?:but|and) )?my (?:share|part|half) (?:was|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eO1","dEN",()=>A.v("^\\W*(?:(?:oh|and|but|so|well)\\W+)*(?=.*\\b(?:only|just|mine|my|me|each|i|everyone|everybody)\\b)(?:(?:only|just|i|everyone|everybody|pays|paid|pay|my share is|my share was|my part is|owe)\\W+)*(an?|one|two|three) (half|halves|thirds?|quarters?|fourths?|fifths?)(?: of (?:that|it|this))?(?: (?:is|was))?(?: (?:mine|for me|on me|my share|each))?\\W*$"))
w($,"ePG","dGn",()=>A.v("^\\W*(?:(?:oh|and|but|so|well)\\W+)*(?!(?:i|we|only|just|my|everyone|everybody|and|then|also|that|it)\\b)[a-z]+ (?:pays?|paid|covers?|covered|takes?|took|owes(?: me)?|chips in|is paying) (an?|one|two|three) (half|halves|thirds?|quarters?|fourths?|fifths?)(?: of (?:that|it|this))?\\W*$"))
w($,"eQd","dGU",()=>A.v("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|at|and got|but got) (?:a )?(\\d{1,2} ?(?:percent|%)) (?:off|discount)\\b"))
w($,"eOV","dFD",()=>A.v("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:plus|with) (?:the )?tip[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eNU","dEG",()=>A.v("^\\W*([a-z][a-z ]*?) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?make (?:that|it|this) a (?:new )?category\\W*$"))
w($,"eMV","dDM",()=>A.v("^\\W*and (yesterday|today|(?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day) (?:the )?same(?: again)?\\W*$"))
w($,"eNJ","dEw",()=>A.v("\\b(invoice|bill|rent|fine|ticket|loan) (?:is |was )?(?:paid|came in at|came to|came out at|ran to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eOK","dFs",()=>A.v("\\b(?:pay|paid|paying|put) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:off|towards?|onto|down on) (?:the |my |our )?(credit card|loan|mortgage|debt|car loan|student loan)\\b"))
w($,"eOR","dFz",()=>A.v("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:per person|per head|a head|each|apiece)[\\s,]+(?:and )?(?:we were|there were|we are|we're|for) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?(?=\\W*$)"))
w($,"ePi","dG_",()=>A.v("^\\W*my (?:share|part|half) of (?:the |our )?([a-z][a-z ]*?) (?:was|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eNg","dE5",()=>A.v("^\\W*(?:(?:it was|that was|on|no)\\W+)*the first of (?:the|this) month\\W*$"))
w($,"eOk","dF4",()=>A.v("^\\W*(?:(?:please|hey|oh|and|can you|could you)\\W+)*(?:note to self|(?:make|take) a note(?: of| that| for)?|(?:take )?note(?: down| that)?|remember|reminder|for the record)[\\s,:]+(?=\\D?\\d)"))
w($,"eNG","dEt",()=>A.v("^\\W*(?:(?:oh|and|but)\\W+)*(in (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|an?|one) (?:days?|weeks?))\\W*$"))
w($,"ePF","dGm",()=>A.v("^\\W*(?:(?:and|oh|so)\\W+)*(the \\d{1,2}(?:st|nd|rd|th))[\\s,]+(?!(?:of|was|is|every|each|one|entry|thing|and|to|birthday|time)\\b)(?=[a-z])"))
w($,"eQ5","dGM",()=>A.v("\\b(?:(?:last|this past|the past|over the) weekend)(?:'s)?\\b"))
w($,"eQ4","dGL",()=>A.v("\\b(?:this |the )?week(?:'s|s|ly) shopping\\b"))
w($,"eMB","dDs",()=>A.v("\\bbottle (?:deposit )?(?:returns?|refund)\\b"))
w($,"eNP","dEC",()=>A.v("\\b(?:every month|monthly|each month) on the last day(?: of (?:the|every|each) month)?\\b|\\bon the last day of (?:every|each) month\\b"))
w($,"eNX","dEI",()=>{var v="no it was {1}",u="minus {1}",t="delete that",s="plus {1} tip",r="put that in a new category {1}",q="{2} of that was {1}"
return B.c([new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|they) )?(?:(?:was|were|got) )?(?:marked down|knocked down|discounted|down) to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it (?:was|is|should be) |make (?:it|that) )?(?:double(?: (?:it|that|the (?:price|amount)))?|twice (?:as much|that|the (?:price|amount)))\\W*$"),"times two"),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned|took|sent|brought) (?:it|them|that)(?: back)?[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back\\W*$"),u),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned (?:it|them|that)|(?:took|sent|brought) (?:it|them|that) back)(?: (?:again|already))?\\W*$"),t),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|rather than) (?:the )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:let's )?say |call it |make it )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:to round (?:it )?(?:up|off)|to be safe|to be on the safe side|to keep it simple)\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|this|they) )?(?:(?:was|got|is|has been|is getting) )?cancell?ed(?: (?:it|that|on us))?\\W*$"),t),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|we) )?(?:got upgraded|upgraded|had to pay|added [a-z]+|extended it) (?:for )?(?:another )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:more|extra|on top)\\W*$"),s),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it |the price |that )?(?:went|goes|has gone|is|was) (?:up|down) to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: now)?\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:got |paid |it was |was |only )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:in the end|after all|this (?:time|month|week|year))\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*it's ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) this (?:time|month|week|year)\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was |that's |that is )?without (?:the |my )?[a-z]+[\\s,]+(?:it was |it's |that's )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.v("^\\W*(?:into |in |under )?(?!(?:and |oh )?(?:that|it|a|the|make|new|create|add|start)\\b)([a-z][a-z ]*?),? (?:that's |it's |as |that is )?(?:a )?new(?: (?:one|category))?\\W*$"),r),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:create|make|add) (?!a\\b|the\\b|that\\b|it\\b|an\\b)([a-z][a-z ]*?) for (?:that|it|this)\\W*$"),r),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:write|jot down|put down) (?!that\\b|it\\b)([a-z][a-z ]*)\\W*$"),"add a note {1}"),new B.d(A.v("^\\W*no,? (?:just|only|rather|simply) ([a-z][a-z ]*)\\W*$"),"no {1}"),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a )?(\\d{1,2}) ?(?:percent|%) tip\\W*$"),"with a {1} percent tip"),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?tipped (?:him |her |them )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),s),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:paid|used|covered) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:of (?:it|that) )?(?:with|from|by|on) (?:a |my |the )?(?:gift card|voucher|coupon|store credit|points)\\W*$"),u),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a |the |my |with )?(?:[a-z]+ )?(?:discount|voucher|coupon|rebate) (?:of |for |was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i (?:only |just )?owe|(?:my|mine) (?:(?:share|part|half) )?(?:is|was|came to)) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|you|and|then|just|only|also|had|have|that|it) )[a-z]+ (?:covers|covered|pays for|paid for) (?:the |his |her |their )?[a-z ]+?[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u),new B.d(A.v("^\\W*((?:both|all|each)(?: of them)?) (?:split )?in half\\W*$"),"split both in half"),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it|this|which) (?:includes|included|contains|has) (?:the |an? |some )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?)\\W*$"),"{1} of that was {2}"),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z][a-z ]*?) (?:was|were|is|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|this)\\W*$"),q),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z][a-z ]*?) alone (?:was|were|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),q),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a (?:bit|little|touch) |slightly )(?:less|more|cheaper|higher|lower)[\\s,]+(?:it was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights|days|of them|people|times|weeks|months)[\\s,]+so ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:minus|less) (?:the|my|a) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:deposit|discount|voucher|coupon|credit|refund|cashback)\\W*$"),u),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:we were|there were) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?[\\s,]+(?:and|so) (?:we )?(?:split|shared) (?:it|that|the bill)\\W*$"),"split that between {1}"),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|you|just|only|and|then|also|that) )[a-z]+ (?:paid|gave me|chipped in|put in) (?:his|her|their) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u)],x.w)})
w($,"eNM","dEz",()=>A.v("^\\W*(?:(?:oh|and|but|well|so)\\W+)*(?:(?:(?:that's|that is|that was|it's|it was|which is|just|only|already)\\W+)*my (?:share|part|portion|half)|(?:(?:i|we) )?(?:paid|used|covered) (?:it|that|all of it|it all|everything) (?:all )?(?:with|from|on) (?:a |my |the )?(?:gift card|voucher|store credit|points)|no split(?:ting)?(?:[\\s,]+(?:it's |it was )?(?:all|just|only) (?:me|mine))?|(?:he|she|they|[a-z]+)(?:'ll| will|'s going to| is going to|'re going to) (?:pay me back|give (?:it|that) back(?: to me)?|venmo me|settle up)(?: (?:later|soon|tomorrow|next week))?|(?:a bit |much |way |even )?(?:less|more|cheaper) than (?:last|the last|usual|normal|expected|i thought)(?: (?:month|week|time|year|one))?)\\W*$"))
w($,"eNK","dEx",()=>A.v("^\\W*(?:(?:and|but|oh|so)\\W+)*(?:the |my |our )?([a-z]+) (?:is|starts|begins) on the \\d{1,2}(?:st|nd|rd|th)\\W*$"))
w($,"eOe","d35",()=>B.c([A.v("^\\W*(?:look[\\s,]+)?(?:\\d|two|three|four|five|six) (?:pigeons|squirrels|geese|seagulls|crows|cows|sheep|bikes|trucks|cyclists|police cars|minutes|miles|floors|stairs|steps)\\W*$"),A.v("^\\W*(?:look[\\s,]+)?(?:\\d|two|three|four|five|six) (?:dogs|cats|cars|birds|kids|people|buses|cops|ducks|horses|guys|girls|boys)\\W*$"),A.v("^\\W*(?:row|seat|table|gate|floor|aisle) \\d{1,3}[a-z]? (?:and )?(?:row|seat|table|gate|floor|aisle) \\d{1,3}[a-z]?\\W*$"),A.v("^\\W*(?:the |my |our )?(?:kids|children|boys|girls|twins) (?:are|were) \\d{1,2}(?: and \\d{1,2})?\\W*$"),A.v("^\\W*(?:i'll|we'll|i will|let me) (?:take|have) (?:one|two|three|four|\\d)(?: of (?:them|those|these))?(?: please)?\\W*$"),A.v("\\b(?:(?<!smoke |fire )alarm|timer|limit|temperature|thermostat|(?<!\\ban )oven|volume) (?:is |was |set |goes off )*(?:is|set|at|to) \\d{1,3}\\b[^\\d]*$|\\b(?:alarm|timer|oven) (?:is |was )?set (?:at|for|to) \\d|\\btimer for \\d"),A.v("^\\W*turn (?:it|that|this|the [a-z]+) (?:up|down) to \\d{1,3}\\W*$"),A.v("\\b\\d (?:nil|to nothing|all)\\W*$"),A.v("^\\W*(?:(?:just|please|okay|ok|oh|wait|hang on|hold on|yeah|give (?:me|us)|in|about|for)\\W+)*(?:(?:a|one|two|a few|a couple of|half a|half an|five|ten) (?:more )?(?:seconds?|secs?|minutes?|mins?|moments?|hours?|ticks?))(?: please)?\\W*$"),A.v("^\\W*(?:is|are|was|were|does|do) (?:the |it |that |they )?(?:[a-z]+ )*(?:open|closed|until|till) .*\\d\\W*$"),A.v("\\b\\d{1,3} (?:years?|months?|weeks?|days?) old\\W*$"),A.v("^[^\\d]*\\b(?:has|have|had|with|got) \\d{1,4} (?:rooms|floors|people|kids|children|seats|tables|pages|stars|followers|likes|messages|emails|points|legs|wheels|employees)\\b[^\\d]*$"),A.v("^\\W*(?:it's|it is|they're|that's|they have)? ?(?:two|2) for (?:one|1)(?: [^\\d]*)?$"),A.v("\\bis at (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)? (?:in the (?:morning|evening|afternoon)|at night|tonight|today|tomorrow)\\W*$"),A.v("\\b(?:password|pass ?code|pin|pin code|zip code|post ?code|score|address|extension|room number|phone number) (?:is|was) .*\\d\\W*$"),A.v("^[^\\d]*\\b\\d{1,2}(?:st|nd|rd|th) (?:floor|street|avenue|place|birthday|time|row|class|grade)\\b[^\\d]*$"),A.v("^\\W*(?:(?:and|but|oh|so)\\W+)*(?:the |my |our )?[a-z]+(?: [a-z]+)? (?:is|starts|begins) (?:(?:coming|leaving|starting|opening|closing|arriving|landing|back|over|here|only) )?at (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.v("\\btomorrow (?:at|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.v("^[^\\d]*\\b(?:in|since|from|of) (?:19|20)\\d\\d\\b[^\\d]*$"),A.v("^\\W*(?:(?:testing|test|and|ok|okay|check)\\W+)*(?:one|1)\\W+(?:two|2)\\W*(?:three|3)?\\b[^\\d]*$|^\\W*test(?:ing)?\\W+(?:123|12)\\W*$"),A.v("^\\W*(?:is|was) (?:it|that) \\d+ or \\d+\\W*$"),A.v("^\\W*(?:(?:and|oh|it's|that's|this is|we're on|i'm on|on|the|take|read|watch)\\W+)*(?:(?:bus|train|line|route|flight|tram) (?:number )?\\d{1,4} (?:is|was|goes|leaves|comes|just|has)\\b[^\\d]*|(?:(?:bus|line|route|flight|tram) number|channel|version|chapter|page|episode|season|step|question|lesson|round|act|scene|volume) \\d{1,4}\\b[^\\d]*)$"),A.v("^\\W*(?:(?:and|oh)\\W+)*(?:my|our|his|her) (?:son|daughter|kid|boy|girl|baby|dog|cat|brother|sister|mum|mom|dad|grandma|grandpa|nephew|niece|friend|wife|husband) (?:is|was|turned|turns|will be) \\d{1,3}(?: [^\\d]*)?$"),A.v("^\\W*(?:(?:ok|okay|so|and|then)\\W+)*(?:let's|we|i|we'll|i'll|we should|we can) (?:meet|leave|left|go|start|eat|be there|talk|finish|wake up|got up)(?: up| there| again| today| tomorrow)* (?:at|by|around) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.v("\\b(?:ran|run|running|walked|walk|cycled|biked|swam|hiked|weighs?|weighed|jogged|rowed) (?:about |like |only )?\\d[\\d.,]* ?(?:k|km|kilometers?|kilometres?|miles?|steps|meters?|metres?|laps|lengths|kilos?|kg|pounds|stone|minutes|hours?)\\b[^\\d]*$"),A.v("^\\W*(?:please )?(?:press|dial|call|push) (?:the )?\\d+\\b[^\\d]*$"),A.v("^\\W*(?:[a-z]+ )?(?:can|could|may) (?:i|we) (?:please )?(?:have|borrow|get)\\b.*$"),A.v("^\\W*(?:(?:it is|it's|at|about|around|oh|ok|okay|so|it was)\\W+)*(?:five|ten|quarter|a quarter|twenty|twenty five|half|\\d{1,2})(?: minutes)? (?:past|to|till|after) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.v("\\b(?:leaves|leave|arrives|arrive|departs|opens|closes|starts|ends|boards|comes|gets here|get here|get there) (?:at|in|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?(?: minutes| mins| hours?)?\\W*$"),A.v("^\\W*(?:(?:i|we|he|she|they|you)(?:'ll|'m| will| am|'re| are) )?(?:be )?(?:(?:right )?(?:there|back|home|done|ready|with you|over)) (?:in|at|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?(?: minutes| mins| hours?)?\\W*$"),A.v("^\\W*(?:a )?table for (?:\\d{1,2}|one|two|three|four|five|six|seven|eight)(?: people)?(?:,? please)?\\W*$"),A.v("^\\W*(?:(?:ok|okay|so|alright|bye|yeah)\\W+)*(?:see|meet|catch|call|text|pick) (?:you|me|you up|me up)(?: (?:on|again))? .*(?:at|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.v("^\\W*(?:(?:and|oh)\\W+)*(?:he|she|they|[a-z]+)(?:'s| is|'re| are|'ll be| turns| turned) \\d{1,2}(?: (?:now|today|already|soon|years old|this year|next year|next month))+\\W*$"),A.v("^\\W*(?:(?:it's|its|my number is)\\W+)*\\+?\\d{3,4}[ -]\\d{3,4}(?:[ -]\\d{2,4})*\\W*$"),A.v("^\\W*(?:(?:on|at|it's|go to|we're|i'm|from|the)\\W+)*(?:floor|level|platform|gate|terminal|seat|row|aisle|room|exit|track|door|order number|number|lane|bay) \\d{1,4}[a-z]?\\W*$"),A.v("^\\W*(?:can|could|would|will) you (?:please )?(?:grab|get|bring|pass|hand|give|buy) (?:me |us |him |her )?(?:one|two|three|four|five|a couple|some|\\d)(?: more)? of (?:those|these|them)\\b.*$")],B.a5("G<cV>")))
w($,"eMI","dDz",()=>B.c([A.v("^\\W*(?:but |and )?no [a-z]+ (?:this time|today|though|included)\\W*$"),A.v("^\\W*(?:and\\W+)?(?:(?:runs|goes)\\W+)?(?:until|till) (?:(?:i|we) (?:cancel|stop|quit|end|say)(?: (?:it|that|so|otherwise))?|further notice|whenever)\\W*$"),A.v("^\\W*(?:(?:ok|okay|yes|yeah|yep|alright|right|so|now|please|and|then)\\W+)*(?:book|save|log|submit|enter|store|record) (?:it|that|this|them|those|all of (?:it|them)|everything)(?: (?:please|now|all|down|like that))*\\W*$"),A.v("\\b(?:phone|doorbell|bell|alarm|baby|dog)(?:'s| is) (?:ringing|crying|barking|going off)\\b(?!.*\\d)"),A.v("^\\W*(?:(?:and|but|oh|well)\\W+)*(?:it's|it is|today is|today's) (?:only|already|just|still) (?:mon|tues|wednes|thurs|fri|satur|sun)day\\W*$"),A.v("^\\W*(?:(?:the|about|that|and|it was|roughly|exactly)\\W+)*same as (?:last (?:week|month|time|year)|yesterday|always|usual|ever|every (?:week|month|time))\\W*$"),A.v("^\\W*(?:(?:it was|somewhere|something)\\W+)*between (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) and (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),A.v("^\\W*(?:(?:i'm|i am|but)\\W+)*not (?:quite |really |entirely )?sure (?:if|whether|about)? ?(?:it was |it's )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) or (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),A.v("^\\W*(?:that|it|this)(?: was|\\x27s) (?:right |just |shortly )?(?:before|after) (?:the |my )?[a-z]+\\W*$"),A.v("^\\W*(?:(?:no|oh|and|but)\\W+)*(?:that|it|this)(?: was|\\x27s| is) (?:already )?(?:with|including|incl) (?:the |my )?[a-z]+(?: already| included)?\\W*$")],B.a5("G<cV>")))
w($,"eNI","dEv",()=>A.v("^\\W*(?:(?:no|oh|and|but)\\W+)*(?:that|it|this)(?: was|'s| is) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|including) (?:the |my )?[a-z]+\\W*$"))
w($,"eOz","dFh",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:only|just|rather|actually|make it|make that) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eOU","dFC",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus|add|another|and another)(?: another)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: more)?\\W*$"))
w($,"eQ3","dGK",()=>A.v("^\\W*(?:(?:oh|and|but|so)\\W+)*(?:we're|we were|we are|there were) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?\\W*$"))
w($,"eOM","dFu",()=>A.v("\\b(?:each|per|a head|apiece)\\b"))
w($,"eNq","dEe",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i |we )?(?:told (?:him|her|them) to )?keep the change[\\s,]+|(?:i |we )?gave (?:him|her|them|the driver|the waiter|the waitress) )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eOc","dEY",()=>A.v("^\\W*(?:(?:oh|and|but|please|actually)\\W+)*(?:no|without(?: a| any)?|forget|never ?mind|remove|take out|delete|drop|clear) (?:the |a |any )?category\\W*$|^\\W*uncategori[sz]ed\\W*$"))
w($,"eMj","dDa",()=>A.v("^\\W*(?:and )?([a-z][a-z ]*? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:is |goes )?(?:also|too) )?(?:(?:in|into|under|to) )?(?:the )?([a-z]+)(?: too| as well| also)?\\W*$"))
w($,"eNZ","dEK",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:merge|combine|join|add up|put together) (?:the )?([a-z]+) (?:and|with) (?:the )?([a-z]+)(?: together| into one)?\\W*$"))
w($,"ePL","dGr",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:double (?:the )?([a-z]+)|([a-z]+) (?:times two|twice|was double))\\W*$"))
w($,"eP0","dFJ",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:rename|call|relabel) (?:the )?([a-z]+)(?: to| as|) ([a-z][a-z ']*?)(?: instead)?\\W*$"))
w($,"ePW","dGC",()=>A.v("^\\W*(?:was|is|did|were) (?:the |my )?([a-z]+) (?:really |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eQf","dGW",()=>A.v("\\b(?:one|a|an extra|1) (?:zero|nought|oh)s? too (?:many|much)\\b|\\b(?:drop|remove|delete|minus) (?:a|one|the last) zero\\b|\\bextra zero\\b"))
w($,"eQe","dGV",()=>A.v("\\b(?:one|a|1) (?:zero|nought)s? (?:too few|short|missing)\\b|\\b(?:add|missing|forgot|missed) (?:a|one|another) zero\\b|\\ba zero is missing\\b"))
w($,"eQ7","dGO",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:went|did (?:it|that)|bought (?:it|that)|was there) twice(?:[\\s,]+(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) each(?: time)?)?\\W*$"))
w($,"eQb","dGS",()=>A.v("^\\W*(?:(?:and|so|but|oh)\\W+)*with (?:the |my |our |all )?[a-z][a-z ]*?[\\s,]+(?:it was |it's |that's )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"ePl","dG2",()=>A.v("^\\W*(?:(?:and|oh)\\W+)*so ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for (?:both|all|the two|the three|everyone|us)|in total|altogether|total)\\b[a-z ]*\\W*$"))
w($,"ePv","dGc",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:at|for|it was|that is|that's) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:each|apiece|per (?:night|day|person|piece)|a (?:night|day|piece))\\W*$"))
w($,"eNC","dEp",()=>A.v("\\b(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z]+\\W*$"))
w($,"ePm","dG3",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:that's|that is|that was|makes|only|just) )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for me|(?:is|was) mine|for my part)\\W*$"))
w($,"eNo","d31",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned|took back|sent back|brought back) (?:the |my )([a-z]+)(?: (?:again|already|though))?\\W*$"))
w($,"eNj","dE8",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|is|were) for (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: people| of us)?\\W*$"))
w($,"eMT","dDK",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|were) (?:the day before|a day earlier)\\W*$"))
w($,"eO7","dET",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is) (?:wrong|not right|incorrect|a mistake)[\\s,]+(?:it (?:was|is) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"ePx","dGe",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it (?:was|is) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|not|rather than) (?:the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"ePX","dGD",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:wasn't|was not|isn't|is not|wasnt) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:(?:but|it was|it's|it is|that was)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"ePI","dGo",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:tipped|left a tip of|gave a tip of) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|at|on) (?:the )?([a-z]+)\\W*$"))
w($,"eQ0","dGH",()=>A.v("^\\W*(?:(?:oh|no|wait|it's|its|it is|that's|they're|the|sorry)\\W+)*(?:other|wrong) way (?:a)?round\\W*$"))
w($,"eN0","dDR",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i|we) (?:didn't|did not|never|didnt) (?:take|have|buy|get|go to|took|had|bought|got|went to|pay for|paid for) (?:an? |the |any )?([a-z]+)\\W*$"))
w($,"eMY","dDP",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:delete|remove|cancel) (?:the )?([a-z]+)(?: and| then)? ([a-z][a-z ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eQ2","dGJ",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"))
w($,"eMg","dD7",()=>A.v("^\\W*(?:(?:and|so|put)\\W+)*(?:both|all|everything|all of (?:them|it)|they both|they all)(?: (?:go|goes|belong|belongs))? in(?:to)? (?:there|it|that(?: one)?)\\W*$"))
w($,"eO5","dER",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was |is )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|not|rather than) (?:the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eO6","dES",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) plus ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:for )?(?:the )?tip)?\\W*$"))
w($,"ePz","dGg",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is) (?:for )?(?:the )?([a-z]+)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:was|is) )?(?:for )?(?:the )?([a-z]+)\\W*$"))
w($,"eO3","dEP",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|we) )?(?:mixed up|confused|swapped|switched|swap|switch) (?:the )?([a-z]+) (?:and|with) (?:the )?([a-z]+)\\W*$"))
w($,"eMk","dDb",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:please )?(?:change|set|correct|update|put) (?:the )?(?:amount|price|sum|total) to|(?:i )?(?:exchanged|swapped|traded) (?:it|them|that|those) for|(?:(?:it|that) )?(?:could|might|may) (?:be|have been)|i think(?: it was| it's)?|was it \\d\\S*[\\s,?]+(?:yeah|yes|no|yep)|did i say \\d\\S*[\\s,?]+(?:it was|i meant|it's)|(?:(?:i have |i've )?no idea|(?:i'm )?not (?:so |really |quite )?sure)[a-z' ]*[, ]+(?:let's )?(?:say|make it|call it)) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: ones?| pair)?(?:[\\s,]+(?:(?:i'm )?not sure|actually))?\\W*$"))
w($,"ePu","dGb",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it)(?:'s| is) (?:a|my) (?:(?:monthly|running) )?subscription\\W*$"))
w($,"eOB","dFj",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i mean(?:t)? |it was )?(?:the )?((?:gas|electric|electricity|water|power|phone|internet|heating) bill)\\W*$"))
w($,"eP3","d38",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:there and back|return(?: ticket)?|round trip|both ways)[\\s,]+(?:it was |so |was |for |is )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eP1","dFK",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|they)\\b)(?:my )?[a-z]+ (?:has )?(?:already )?(?:paid|gave|sent) me ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"ePn","dG4",()=>A.v("^\\W*(?:(?:and|but|that was|i had that|i did that)\\W+)*(two|three|four|five|six|[2-6]) times (?:this|last|a) (?:week|month)\\W*$"))
w($,"eOS","dFA",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was|that was|those were|they were) (\\d|two|three|four|five|six) [a-z]+ (?:at|for) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: each)?\\W*$"))
w($,"eOY","dFG",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:please )?(?:put|book|add) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:in|into|under|to|on) (?:the )?([a-z]+)\\W*$"))
w($,"ePD","dGk",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:please )?(?:take|leave|kick) (?:the |my )?([a-z]+) out(?: again| of (?:it|that|there))?\\W*$"))
w($,"eOb","dEX",()=>A.v("^\\W*(?:no|nope|wait|rather)\\W+([a-z]+)\\W*$"))
w($,"eOx","dFf",()=>A.v("^\\W*(?:(?:and|but|oh)\\W+)*(?:that's|that is|that was|it's|it was)? ?(?:just |only )?one way[\\s,]+(?:so |and )?(?:times (?:two|2)|twice|both ways|double)\\W*$"))
w($,"eOu","dFc",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:one|another|another one) for (?:my )?[a-z]+[\\s,]+(?:for )?(?:the )?same(?: price| amount| again)?(?: too)?\\W*$"))
w($,"eP4","dFM",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?(?:ride|trip|way|journey|return) (?:back|home) (?:was|cost|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eNc","dE2",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was delivered|delivery|shipping|(?:they|it) (?:charged|cost))[\\s,]+(?:for )?(?:me )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) extra\\W*$|^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:extra |more )?for (?:the )?(?:delivery|shipping|postage)\\W*$"))
w($,"eOL","dFt",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?first (?:payment|installment|instalment|part)(?: of (?:\\d|two|three|four|five|six|ten|twelve))?[\\s,]+(?:is |was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eMe","dD5",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )(?:only )?pay ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:a|per|every|each) month\\W*$"))
w($,"eMm","dDd",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eNN","dEA",()=>A.v("\\b(?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))\\b.*\\bgave me\\b|\\bfrom (?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))\\b"))
w($,"eMO","dDF",()=>A.v("^\\W*(?:(?:and|no|it was|that was)\\W+)*(?:\\d|two|three|four|five|six) ([a-z]+)(?: actually| in fact)?\\W*$"))
w($,"eMq","dDh",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:make (?:it|that|them) (?:one|just one)|as one)\\W*$"))
w($,"eNr","dEf",()=>A.v("^\\W*(?:(?:and|but|oh)\\W+)*(?:i'll|i will|we'll|i should|i might) get (?:that|it|this|some of (?:it|that)) back\\b[^\\d]*$"))
w($,"ePe","dFW",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:scrap|cancel|delete|scratch) (?:that|it) ([a-z][a-z ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eNB","d32",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it) (?:also )?(?:includes?|included|has|had) (?:the |a |an |some )?([a-z][a-z ]*?),? (?:which|that|and that) (?:was|is|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"ePH","d39",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:those|these|they) (?:were|are) (?:all |both )?(?:from )?(yesterday|(?:(?:on|last) )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"eMv","dDm",()=>A.v("^\\W*(?:(?:and|so|it was|that was)\\W+)*(?:(?:all|both|everything) (?:from|at) (?!(?:the|my|our) (?:card|account))[a-z][a-z ]*|(?:\\d|two|three|four|five|six) (?:bottles|cans|tickets|people|adults|liters|litres|gallons|packs|slices|bags|boxes)|(?:at|for) \\D?\\d\\S*(?: \\w+)? (?:a|per) (?:liter|litre|gallon|kilo|pound)|\\d+ (?:liters|litres|gallons)|(?:it is |it.s )?due (?:on )?the (?:first|last|fifteenth|\\d+\\w\\w))\\W*$"))
w($,"eMs","dDj",()=>A.v("^\\W*(?:(?:oh|no|nope|wait|sorry)\\W*)+$|^\\W*(?:(?:oh|no|wait)\\W+)*(?:undo(?: that| it)?|go back|change (?:it|that) back|leave it|as it was)\\W*$"))
w($,"eNQ","dED",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:take|knock) (?:off )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: off)? for (?:the |my )?(?:empties|empty |bottles?|cans?|deposit|coupon|voucher|discount)\\b.*$"))
w($,"eNe","d30",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the |my )?(?:insurance|insurer|company|employer|boss|work|office) (?:(?:will|already|always) )?(?:pays?|paid|covers|covered|reimburse[sd]) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: of (?:it|that))?\\W*$"))
w($,"eOf","dF_",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:not (?:the |my )?([a-z]+) after all|(?:i|we) (?:didn't|did not) (?:keep|take|buy|get) (?:the |my )?([a-z]+)(?: after all| in the end)?|no ([a-z]+) (?:actually|after all))\\W*$"))
w($,"eMz","dDq",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:both|all|they|it)(?: of them)? (?:together|altogether|combined)(?: (?:was|were|is|came to|cost|are))? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"ePU","dGA",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|were|is) (?:free|on the house|for free|complimentary|included)\\W*$"))
w($,"ePE","dGl",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?water (?:was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"ePT","dGz",()=>A.v("^(?:electric|gas|heating|power|energy)"))
w($,"eMl","dDc",()=>A.v("^(.*\\b(uber|lyft|taxi|cab|train|bus|flight|ferry)\\b[^\\d]*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)),? and (?:the )?(?:way |ride |trip )?back(?: home)?(?: was| for)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eNh","dE6",()=>A.v("^\\W*(?:i )?(?:gave|sent) (?:my )?([a-z]+ )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:his|her|their) birthday\\W*$"))
w($,"eOl","d36",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|they|we) )?(?:(?:got|had|gave me|gave us|there was) )?(?:a )?(?:\\d+ ?(?:percent|%) (?:off|discount)|discount)[\\s,]+(?:so |now |it was |that makes |makes |paid )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"ePZ","dGF",()=>A.v("^\\W*[a-z][a-z ]*? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:oh )?(?:no|wait|sorry)[\\s,]+(?:(?:wait|hang on|hold on|sorry|no)[\\s,]+)*(?:that|it) was (?:the|a) ([a-z]+(?: [a-z]+)? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eMw","dDn",()=>A.v("\\b((?:electric(?:ity)?|heating|power|energy)(?: bill)? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:and |plus )?(?:the )?)water (?=(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eOh","dF1",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:(?:was|were|is) (?:free|on the house|for free|complimentary|included|gone|out)|gone|away)\\W*$|^\\W*no ([a-z]+)\\W*$"))
w($,"eNb","dE1",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:except|besides|apart from) (?:the |for )?([a-z]+)[\\s,]+(?:it (?:was|is) all|everything (?:was|is)|all (?:was|were)|they (?:were|are) all) (.+?)\\W*$"))
w($,"eNf","dE4",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?first (?:one )?and (?:the )?last(?: one)? ((?:was|were) .+?)\\W*$"))
w($,"eQ_","dGG",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) was (?:actually|really|in fact) (?:an? )?(?!(?:on|in|at|with|for|from|by|only|just|yesterday|today|last|free|cash|paypal|card)\\b)([a-z][a-z ]*?)\\W*$"))
w($,"eOj","dF3",()=>A.v("^\\W*(?:(?:oh|and|no)\\W+)*(?:the |make the )(?:note|text|description)(?: should)? (?:say|says|be|read|is) (.+?)\\W*$"))
w($,"eND","dEq",()=>A.v("^\\W*((?:(?:to|from) )?[a-z][a-z' -]*?),? (?:i mean|i meant|that is)\\W*$"))
w($,"ePb","dFT",()=>A.v("^\\W*(?:and )?(?:the )?(?:same (?:(?:(?:on|for) )?(?:the )?way )?(?:back|home)|on the way (?:back|home))(?: again| too)?\\W*$"))
w($,"eN1","dDS",()=>A.v("^\\W*(?:(?:oh|no|wait|actually)\\W+)+(?:don't|do not)(?: do (?:that|it))?\\W*$"))
w($,"eOP","dFx",()=>A.v("^\\W*(?:(?:and|like|about)\\W+)*(\\d{1,2}) ?(?:percent|%)\\W*$"))
w($,"eOs","d37",()=>A.v("^\\W*(?:(?:oh|and|but)\\W+)*(?:they|it|those|that)(?: were| was| is| are|\\x27s|\\x27re) (?:in|on|at) (?:the |a |my )?(?:sale|discount|offer|special)\\W*$"))
w($,"eNV","dEH",()=>A.v("^\\W*(?:(?:so|and|ok|okay)\\W+)*(?:that makes|that's|that is|makes|which makes) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:in total|altogether|together|total))?\\W*$"))
w($,"eMi","dD9",()=>A.v("^\\W*(?:everything|all) ((?:with|by|in|from) (?:my )?[a-z]+(?: (?:card|account))?)[, ]"))
w($,"eMp","dDg",()=>A.v("^\\W*and [a-z][a-z' ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eOC","dFk",()=>A.v("\\bthe other half\\W*$|\\bthe rest\\W*$"))
w($,"eNF","dEs",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:in total|altogether|all together|total|the total)(?: (?:was|is|that is))? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eMo","dDf",()=>A.v("^\\W*and (?:also )?(the (?:first|second|third|last|other)(?: one)?)\\W*$"))
w($,"eMZ","d3_",()=>A.v("\\b(?:delete|remove|drop|scratch|cancel|get rid of)\\b"))
w($,"ePA","dGh",()=>A.v("^\\W*(?:(?:no|oh|please|wait|actually|sorry)\\W+)*(?:switch|swap|flip|reverse) (?:them|those|these|the two|both|it)(?: (?:around|round|over))?\\W*$"))
w($,"eME","dDv",()=>A.v("^\\W*(?:(?:no|oh|please|actually|and|just)\\W+)*(?:call|name|label|rename) (?:it|that|this)(?: to)? (?!off\\b)([a-z][a-z' &-]*?)\\W*$"))
w($,"eMR","dDI",()=>A.v("^\\W*(?:(?:no|oh|and|actually|the)\\W+)*(?:date|day) (?:was|is|should be) (.+?)\\W*$"))
w($,"eMS","dDJ",()=>A.v("^\\W*(?:(?:no|oh|and|actually|wait)\\W+)*(?:(?:that|it) was )?(?:the day before|a day earlier|one day earlier)(?: that)?\\W*$"))
w($,"eOT","dFB",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus|with|add) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for )?(?:shipping|postage|delivery|deposit|tax|vat|service|booking fee)\\W*$"))
w($,"eOH","dFp",()=>A.v("^\\W*(?:(?:and|but|oh)\\W+)*(?:i|we) (?:got|bought|took|had|have) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: (?:pairs|of (?:them|those|these)|packs|bottles|tickets|pieces|boxes|bags))? (?:at that price|for that price each|each|at that price each)\\W*$"))
w($,"eOF","dFn",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:paid|it was|that was|was|spent) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eOw","dFe",()=>A.v("^\\W*(?:(?:no|wait|actually|it's|that's|just|only|not monthly|but)\\W+)*(?:one time|once|one[ -]off|a one[ -]off|one time only)\\W*$"))
w($,"eNn","dEc",()=>A.v("^\\W*(?:(?:and|but)\\W+)*(?:from|starting|as of) (?:next (?:month|year|week)|(?:january|february|march|april|may|june|july|august|september|october|november|december))(?: on)?[\\s,]+(?:(?:it|it's|will|be|is|goes|up|to)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eNp","dEd",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:gave|handed|paid)(?: (?:him|her|them))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:(?:that was|that's|said|told (?:him|her|them)|it was) )?(?:fine(?: like that)?|okay|keep the change|(?:to )?keep the rest|the rest (?:was|is) (?:a |the )?tip)\\W*$"))
w($,"eQc","dGT",()=>A.v("^\\W*(?:(?:at|in|from) )?([^\\d]+?),? (?:i |we )(?:gave|paid with|paid) (?:(?:him|her|them) )?(?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)|five|ten|twenty|fifty|hundred|fiver|tenner)(?: (?:bill|note|dollar bill|euro note|pound note))?[\\s,]+(?:and )?(?:i |we )?(?:got|received) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|in change|change)\\W*$"))
w($,"eOi","dF2",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:gave|paid with|paid) (?:(?:him|her|them) )?(?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)|five|ten|twenty|fifty|hundred|fiver|tenner)(?: (?:bill|note))?[\\s,]+(?:and )?(?:i |we )?(?:got|received) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|in change|change)\\W*$"))
w($,"ePt","dGa",()=>A.v("^\\W*(?:(?:and|we|i)\\W+)*(?:stayed|were there|slept there|booked)(?: there)?(?: for)? (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights|days|weeks)\\W*$"))
w($,"eMf","dD6",()=>A.v("\\b(?:per|a|each) (?:night|day|week)\\W*$"))
w($,"eOt","dFb",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (tip|deposit|shipping|delivery|service|tax) (?:on top|extra|came on top|was added)\\W*$"))
w($,"eML","dDC",()=>A.v("^\\W*(?:please |can you )?(?:combine|merge|join|sum up|add(?= .*\\b(?:up|together)\\b)|add up|lump) (?:(all|the|those|these)(?: (two|three|four))|(?:them|those|these)(?: all)?|both|all of (?:them|those|these)|it all|everything)(?: together| up)?\\W*$"))
w($,"eMW","dDN",()=>A.v("\\b(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\b|\\bago\\b"))
w($,"ePo","dG5",()=>A.v("^\\W*(?:(?:the|my|an?) )?([a-z][a-z' -]*?) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) sold\\W*$"))
w($,"eOA","dFi",()=>A.v("^\\W*(?:or|maybe|but|hm+)\\W*$"))
w($,"eMh","dD8",()=>A.v("^\\W*(?:(?:okay|so|now|these|this|the|all|my)\\W+)*(?:(?:expenses|spending|purchases|entries|stuff|things|everything|receipts|is|are)\\W+)*(?:for|from|of) ((?:last )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eO0","dEM",()=>A.v("^\\W*(?:please )?(?:create|make|add|set up|new|two new|(?:create|make|add) (?:two|three) new)\\W*$|\\b(?:and|categories)\\W*$|,\\s*$"))
w($,"ePw","dGd",()=>A.v("[a-z].*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"ePS","dGy",()=>A.v("^\\W*(?:back|each|apiece|percent|%|less than|a head|per (?:head|person)|normally|of (?:it|that)|[a-z]+\\W*$)"))
w($,"eOD","dFl",()=>A.v("^(\\W*(?:(?:oh|and|so)\\W+)*(?!(?:i|we|you) )(?:my )?[a-z]+ (?:paid|gave|sent)) back (?:the |my )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eNs","dEg",()=>A.v("^\\W*(?:i |we )?(?:returned|took back|sent back|brought back) (?:the |my |an? )?(?!(?:it|them|that|those)\\b)([a-z][a-z ]*?)[\\s,]+(?:and )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back\\W*$"))
w($,"ePr","dG8",()=>A.v("^\\W*(?:(?:i|we|please)\\W+)?(?:split (?:the|a|that) |half (?:of )?(?:the|that|a) )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ((?!.*\\bways\\b)[a-z][a-z ]*?)(?: (?:with|between) [a-z ]+| in half)?\\W*$"))
w($,"eMG","dDx",()=>A.v("\\bcash back(?=\\W+(?:of |was |for )?\\D?\\d)"))
w($,"eN4","dDV",()=>A.v("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:my )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|both)(?: other)? (?:friends|people|guys|others|buddies|roommates|flatmates|colleagues|coworkers|persons|of (?:them|us|my friends)) (?:are |is |will |each |all |have )*(?:giv(?:e|ing)|gave|paid|pay|paying|sent|send|sending|ow(?:e|ing))(?: me)?(?: back)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))((?: (?:back|each|apiece|a head|per person))*)\\W*$"))
w($,"eN6","dDX",()=>A.v("^(.*?[a-z].*?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:my )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|both|some|the|two|three|four|five|six|seven|eight)(?: other)? )?(?:friends|people|guys|others|buddies|roommates|flatmates|colleagues|coworkers|persons|of (?:them|us|my friends)) (?:are |is |will |each |all |have )*(?:giv(?:e|ing)|gave|paid|pay|paying|sent|send|sending|ow(?:e|ing)) me(?: back)?\\W*$"))
w($,"eO8","dEU",()=>A.v("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?([a-z]+(?:, [a-z]+)*,? and [a-z]+) (?:each|both) (?:gave|give|paid|pay|sent|owe|are giving)(?: me)?(?: back)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"ePg","dFY",()=>A.v("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|i|we|then)\\W+)*(?:sent|returned|took|brought|gave) (?:back )?(?:((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:worth )?of (?:it|that))?(?: back)?|(?:one thing|something|one item|one of them|an item|part of it)(?: back)? (?:for|worth) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?)\\W*$"))
w($,"eNw","dEk",()=>A.v("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?!(?:i|we) )(?:my )?[a-z]+ (?:is |will )?(?:pays?|gives?|paid|gave|paying|giving) me (?:back )?half(?: back)?(?: of (?:it|that))?\\W*$"))
w($,"eMJ","dDA",()=>A.v("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?!(?:i|we|everyone|everybody|person) )(?:my )?[a-z]+ (?:chips in|chipped in|threw in|is chipping in|contributed|contributes|puts in|put in|throws in) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eNa","dE0",()=>A.v("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:everyone|everybody|each of us|we each|each person|we all) (?:put in|paid|pays|chipped in|threw in|puts in) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: each)?\\W*$"))
w($,"eMK","dDB",()=>A.v("^\\W*(?:(?:and|no|please|actually|you can|just)\\W+)*(?:toss|chuck|ditch|throw|kick|scrap|lose|bin)(?: out| away)? (?:the )?([a-z][a-z ]*?)(?: out| away)?(?: please)?\\W*$"))
w($,"ePf","dFX",()=>A.v("^\\W*(?:(?:okay|ok|no|let's|let me|please|wait|i want to|can we|sorry)\\W+)*(?:start|begin|do it)(?: (?:all|it all))?(?: (?:over|again))? (?:from (?:scratch|the (?:beginning|start|top))|over(?: again)?)\\W*$"))
w($,"eP5","dFN",()=>A.v("^(\\W*(?:(?:oh|and|but|no|nope|wait|sorry|so|actually|only|just|rather|make|made|it|it's|its|that|that's|was|is|were|i|meant|mean|think|paid|got|to|change|should|be|more|like|about)\\W+)*\\D?)(\\d{3,4})(?= (?:this|in the end|after all|now|instead|not)\\b|\\W*$)"))
w($,"ePO","dGu",()=>A.v("^\\W*(?:i )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ((?:my )?(?:mom|mum|dad|mother|father|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|aunt|auntie|uncle|sister|brother|godmother|godfather)),? and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ((?:my )?(?:mom|mum|dad|mother|father|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|aunt|auntie|uncle|sister|brother|godmother|godfather))\\W*$"))
w($,"ePR","dGx",()=>A.v("^\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ([a-z]+(?: (?!and )[a-z]+)?),? and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from (?!it\\b|that\\b|the\\b|my\\b)([a-z]+(?: [a-z]+)?)\\W*$"))
w($,"eOa","dEW",()=>A.v("^(.*[a-z]\\W+(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ((?:and )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) nights at (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eNT","d33",()=>A.v("\\b(?:hotel|motel|hostel|airbnb|apartment|cabin|resort|room|camping|campsite|inn|lodge|b&b)\\b"))
w($,"eP2","dFL",()=>A.v("^\\W*(?:an? )?returns? (?:from|at|to) ([a-z][a-z'\u2019& ]*?),? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"ePJ","dGp",()=>A.v("^\\W*(?:i |we )?(?:returned|(?:took|brought|sent) back) (?:a|an|the|my) [a-z]+(?: [a-z]+)? to ([a-z][a-z'\u2019& ]*?)[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eP6","dFO",()=>A.v("^\\W*(?:i |we )?rounded (?:the |my )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) ([a-z][a-z ]*?) up to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eMC","dDt",()=>A.v("^\\W*(?:i |we )?(?:returned|took back|sent back|brought back) (?:a|an|my) ([a-z]+(?: [a-z]+)?) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eNm","dEb",()=>A.v("^\\W*(?:(?:and|also|then|oh|so)\\W+)*((?:my )?(?:mom|mum|dad|mother|father|parents|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|grandparents)) gave me ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eNu","dEi",()=>A.v("\\b(tour guide|bellhop|bellboy|porter|valet|(?:taxi |cab |delivery )?driver|delivery guy|housekeeping|housekeeper|concierge)(?:.s)? tip\\b(?= \\D?\\d)"))
w($,"eOI","dFq",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|so)\\W+)*(?:(?:we were|there were|split between) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us)?[\\s,]+(?:(?:so|that's|makes)\\W+)*|my (?:half|third|quarter|share|part|bit)(?: (?:is|was|came to|comes to))? )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:each|apiece|per person))?\\W*$"))
w($,"eOy","dFg",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|so)\\W+)*i (?:only|just) (?:covered|paid|put in|chipped in|paid for) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:of it|of that))?\\W*$"))
w($,"eN3","dDU",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: for (?:the )?(?:two|both) of us)?[\\s,]+(?:(?:and|but|so)\\W+)*(?:we )?(?:went|going|go) (?:dutch|halves|fifty fifty|50 50|50/50)\\W*$"))
w($,"ePj","dG0",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:we )?(?:shared|split) (?:by|among|amongst) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us)?\\W*$"))
w($,"eOO","dFw",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|with|at|minus|i|got|a|an)\\W+)*(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) (?:off|discount|reduction)\\W*$"))
w($,"eOQ","dFy",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|with|plus|a|an)\\W+)+(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) tip\\W*$"))
w($,"eMF","dDw",()=>A.v("^\\W*(?:i |we )?used (?:a |my |the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:gift card|voucher|coupon) (?:on|for) (?:a |the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:at|for|of) ([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eNA","dEo",()=>A.v("^\\W*(?:i |we )?(?:handed over|handed|paid|gave) (?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|at) (?:the )?([a-z][a-z'\u2019& -]*?)[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|change|in change)\\W*$"))
w($,"eOG","dFo",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:i )?paid with (?:a |an )?(tenner|fiver|twenty|fifty|hundred|(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:note|bill))?\\W*$"))
w($,"ePh","dFZ",()=>A.v("^\\W*(?:just |only )?my (?:share|part|portion|bit) (?:of|for) (?:the |our )?([a-z][a-z ]*?)[\\s,]+(?:(?:was|is|came to)\\W+)?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eNt","dEh",()=>A.v("^\\W*(?:(?:and|also|then|i|we)\\W+)*(?:gave|paid with|paid)(?: (?:them|a))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|i|but)\\W+)*got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|change|in change) (?:at|from|in) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eMH","dDy",()=>A.v("^\\W*(?:i |we )?gave (?:the |him |her |them )?(?:cashier|guy|lady|waiter|driver)?\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the )?([a-z][a-z'\u2019& -]*?)[\\s,]+(?:and )?got back ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"ePc","dFU",()=>A.v("^\\W*(?:i |we )?saved (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) on (?:the |a |my )?([a-z][a-z ]*?)[\\s,]+(?:(?:and|so|i|only|just)\\W+)*paid ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eNy","dEm",()=>A.v("^\\W*(?:i |we )?(?:returned|sent back) (?:half|some|part|most) (?:of )?(?:the|my) order[\\s,]+(?:and )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back from ([a-z][a-z'\u2019& ]*?)\\W*$"))
w($,"eOJ","dFr",()=>{var v,u,t,s,r,q,p,o,n="half",m=B.c([],x.w)
for(v=["^\\W*(?:(?:and|the|our|my|a|an|then|also|so|i|we|paid|bought)\\W+)*(?<n>[a-z][a-z'\u2019& -]*?)(?: (?:was|were|is|are|for|cost|costs|came to|originally|was originally))? (?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","^\\W*(?:(?:and|i|we|paid|spent|then|also|so)\\W+)*(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:for|on|at) )?(?:(?:the|a|an|my|our) )?(?<n>[a-z][a-z'\u2019& -]*?)"],u=v.length,t=0;t<u;++t)for(s=[D.ebe,D.et7,D.em2,D.edY,D.e9h,D.ebm,D.egX,D.eyl,D.elZ,D.eoJ,D.ezn,D.eo0,D.el_,D.edA,D.enH,D.el4,D.eid,D.e3o,D.ecQ,D.epp],r=s.length,q=v[t]+"[\\s,]+(?:(?:and|but|so)\\W+)*",p=0;p<r;++p){o=s[p]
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
w($,"ePs","dG9",()=>A.v("^\\W*(?:(?:i|we)\\W+)?split (?:a|the|that|our) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"))
w($,"eNi","dE7",()=>A.v("^\\W*(?:i |we )?(?:shared|split) (?:a|an|the) ([a-z][a-z ]*?)(?: with [a-z]+)? (?:for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:so|and|that is|that's)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for me|each|for my part)\\W*$"))
w($,"eNz","dEn",()=>A.v("^\\W*(?:(?:my )?[a-z]+ and (?:i|me) |we |i )?(?:halved|split|shared) the ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the |a |an )?([a-z][a-z ]*?)\\W*$"))
w($,"eOE","dFm",()=>A.v("^\\W*(?:the |a |our )?([a-z][a-z ]*?) (?:(?:was|is|came to|cost) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:i|my part was|i only) (?:paid |covered |only paid )?(?:a |one )?(half|third|quarter|fifth)(?: of (?:it|that))?\\W*$"))
w($,"eOq","dF9",()=>A.v("^\\W*(?:(?:i )?got )?(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) off (?:a |an |the |my )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?)\\W*$"))
w($,"eOr","dFa",()=>A.v("^\\W*(?:(?:i )?got )?(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) off (?:a |an |the |my )?([a-z][a-z ]*?)[\\s,]+(?=.*(?:was|normally|originally|usually|before|full price))(?:(?:was|normally|originally|usually)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:normally|originally|usually|before|full price))?\\W*$"))
w($,"eOn","dF6",()=>A.v("^\\W*(?:i |we )?(?:paid|spent) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|on) (?:the )?([a-z][a-z ]*?)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:it|that|which) (?:was |is )?for (?:my )?[a-z]+(?:,? (?:who|they|he|she)(?:'ll| will)? .*pay.* back)\\W*$"))
w($,"eNE","dEr",()=>A.v("(?<=\\bfound .*) (?:in|inside) (?:my|the|an?) (?:old )?(?:jeans|pants|trousers|pocket|coat(?: pocket)?|jacket(?: pocket)?|bag|purse)\\b"))
w($,"ePQ","dGw",()=>A.v("(\\b[a-z]+ (?:with|by|in|on) (?:paypal|card|cash|credit|debit)) ((?:and )?(?:the )?[a-z]+ (?:(?:with|by|in|on) )?(?:paypal|card|cash|credit|debit)\\W*$)"))
w($,"ePB","dGi",()=>A.v("\\b(?:take ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) out (?:of|from) |(?:take|took|taking) out ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:from|of) )(?=(?:my |the |our )?(?:savings?|cash|account|checking|paypal|pot|piggy)\\b)"))
w($,"eMy","dDp",()=>A.v("(?<!pair of )\\bboots (?:(?:for (?:my |the )(?:kids?|son|daughter|boys?|girls?) |was |for )?)(?:(?:was|were|for|reduced from) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for |on )?(?:the |my |new )*boots\\b"))
w($,"eNR","dEE",()=>A.v("(?<=\\d\\S*)[\\s,]+(?:that's|that is|which is|so) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:less|more|cheaper) than (?:usual|normal|normally|before|last (?:time|week|month|year))\\b"))
w($,"eN8","dDZ",()=>A.v("^\\W*(?:i )?((?:babysat|dog sat|house sat|tutored|mowed|cleaned|helped|walked)\\b[a-z ]*?)[\\s,]+(?:and )?(?:got|earned|made|they gave me|they paid me) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: for (?:it|that))?\\W*$"))
w($,"ePM","dGs",()=>A.v("^(\\W*[a-z]+ (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)) ((?:and )?[a-z]+ (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*)$"))
w($,"eO_","dEL",()=>A.v("\\b(?:i |we )?(?:met|meeting|meet|saw|collected) (?:up with |with )?(?:my )?[a-z]+(?: and [a-z]+)? at \\d{1,2}(?::\\d\\d)?(?: ?[ap]\\.?m\\.?)?[\\s,]+(?:and )?(?=[a-z].*\\d)"))
w($,"eMt","dDk",()=>A.v("^\\W*(?:(?:and|also|then|oh)\\W+)*(won|found|earned|received|inherited) (?=\\D?\\d)"))
w($,"eMx","dDo",()=>A.v("\\bblack friday(?: (?:deal|sale|offer))?,?"))
w($,"eOo","dF7",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|those|which) (?:is|was|were|are) ([a-z]+)['\u2019]?s\\W*$"))
w($,"eQq","dH5",()=>A.v("^\\W*(?:(?:and|so|hi|hello|excuse me|sorry)\\W+)*(?:(?:do|did|would|have|are) you|can i|could i|shall i|should i|do we|anything else)\\b(?!.*\\b(?:add|put|book|delete|remove|change|make|split|undo|move|create|note|write|jot|enter|log|record|track)\\b)[^\\d]*$"))
w($,"eRX","d3i",()=>A.v("^\\W*(?:(?:and|but|so|oh)\\W+)*(?:(?:then|after that|afterwards|after|later(?: on)?|next)\\W+(?:(?:i|we)(?:'d|'ve| have| had)?(?: also)? )|(?:i|we)(?: also| then) |(?:i|we) (?=.*\\b(?:too|as well)\\W*$))(?:(?:went|was|were|popped|stopped|headed|drove)(?: over| off| in| out)? (?:to|at|in|by|into)|bought|got|needed|had(?: to pay for)?|paid(?: for)?|ordered|picked up) (?:(?:the|a|an|some|my|our) )?([a-z][a-z'\u2019& -]*?)(?: too| as well)?\\W*$"))
w($,"eR0","dHD",()=>A.v("^\\W*(?:(?:and|oh|also|then)\\W+)*(?:something|(?:one|another)(?: more)?(?: one| thing)?)(?: else)? (?:from|on|for) (yesterday|today|(?:last |on )?[a-z]+day|the day before yesterday)\\W*$"))
w($,"eRh","d3d",()=>A.v("^\\W*(?:(?:and|it|it's|that's|is|goes|out|comes|that|every time)\\W+)*((?:every|each|a|per) (?:month|week|year|quarter)|monthly|weekly|yearly|annually|quarterly)\\W*$"))
w($,"eR7","d3c",()=>A.v("\\d(?!\\d*(?:st|nd|rd|th)\\b)"))
w($,"eQK","cTK",()=>A.v("^\\W*(?:no|nope|sorry|wait|i mean)\\W+(.+)$"))
w($,"eS2","dIw",()=>A.v("^\\W*(?:no|nope|sorry|wait|undo|keep)\\b"))
w($,"eQH","dHl",()=>A.v("^\\W*(?:(?:okay|ok|so|yeah|and)\\W+)*(?:that's|that was|that is) (?:it|all|everything)\\W*$"))
w($,"eRl","dHW",()=>A.v("^\\W*(?:(?:oh|ah|no|wait|actually|and|yes|sorry)\\W+)*(?:one|something) (?:more|else)(?: thing)?\\W*$"))
w($,"eRM","dIj",()=>A.v("^\\W*(?:and )?(the (?:last|first) (?:two|three|2|3)(?: ones)?|all of (?:them|those|these)|all three|all four|(?:all|everything)(?: of (?:them|it))? (?:except|but|apart from|besides)(?: for)? (?:(?:the|my) )?[a-z][^\\d]*?)\\W*$"))
w($,"eS4","dIy",()=>A.v("\\b(?:was|were|is|are|delete|remove|gone|in|with|by|cash|cancel|yesterday|today)\\b"))
w($,"eQR","d3b",()=>A.v("^\\W*(?:please )?(?:delete|remove|cancel|gone|away|out|get rid of|can go|should go|scrap|drop)(?: (?:them|those|it|that))?(?: please)?\\W*$"))
w($,"eQh","dGY",()=>A.v("^\\W*(?:was|were|are|is|in|with|from|by|on|cash|card|paypal|yesterday|today|half)\\b"))
w($,"eRx","dI5",()=>A.v("^\\W*(?:(?:that was|that is|it was) )?(?:per|a|each) (?:person|head)\\W*$"))
w($,"eQY","dHA",()=>A.v("^\\W*(?:(?:and|there|we|it|was|were|are|for|the)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people| persons| friends)?\\W*$"))
w($,"eQI","dHm",()=>A.v("^\\W*for (?:the )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?\\W*$"))
w($,"eR8","dHK",()=>A.v("^\\W*(?:(?:please|can you|i want to|let's|i)\\W+)*(move|moved|transfer|transferred|shift|shifted)(?: ([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:dollars?|bucks|quid|pounds?|euros?))?)?\\W*$"))
w($,"eRK","dIh",()=>A.v("^\\W*((?:(?:no|sorry|wait|actually|not|i mean)\\W+)*)(?:(from|to|into|onto) (?:(?:the|my|our) )?([a-z][a-z ]*?)|([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eR2","dHF",()=>A.v("^\\W*(?:(?:and|but|oh|then|so|also|still|there was)\\W+)*(?:(?:(?:i|we)(?:'d|'ve)? )?(?:(?:still|also|even|just) )?(?:had|have|used|redeemed|got|with|there was|they gave (?:me|us)|gave (?:me|us)) (?:still )?(?:(?:a|an|my|some|the) )?(?:[a-z]+ )?(?:voucher|coupon|discount|cash ?back|points|refund)(?: (?:left|for (?:it|that)))?|(?:(?:i|we)(?:'d|'ve)? )?(?:used|redeemed|paid part with) (?:(?:a|an|my) )?gift card|(?:(?:i|we)(?: also)? )?(?:gave|took|brought|sent) (?:something|one thing|one|some of it) back|(?:(?:i|we)(?: also)? )?(?:returned|took back|gave back|sent back|brought back) (?:something|one thing|one|some of it)|(?:one |the |a |an |my )?[a-z][a-z' -]*? (?:is|are|was|were|went|goes|has to go|will go|have to go)(?: going| sent)? back|(?:(?:i'm|i am|we're|i'll|i|we) )?(?:returning|returned|return|sent back|sending back|took back|taking back) (?:one|the|a|an|my|some) [a-z][a-z' -]*?|(?:(?:i|we) )?(?:took|sent|brought|gave) (?:one|the|a|an|my) [a-z][a-z' -]*? back|(?!(?:i|we|they|it|that) )(?:my )?[a-z]+ (?:gave|gives|is giving|owes|sent|is paying|paid) (?:me|us)(?: back)?|(?:a |the )?(?:discount|deduction)|(?:minus|less) (?:the |a )?(?:deposit|voucher|coupon|discount))(?:\\W+(?:(?:for|of|was|it was|about|worth|minus)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?|\\W+(?:of|for|was))?\\W*$"))
w($,"eRn","d3e",()=>A.v("^\\W*(?:the )?((?:second to last|second last|last|first|second|third|top|bottom)(?: one)?|one before last)\\W*$"))
w($,"eRY","dIs",()=>A.v("^\\W*(?:(?:no|but|oh)\\W+)*(?:the )?(last|first|second|third) (?:amount|price|sum|number) (?:is|was) (?:too (?:high|low|much|little)|wrong|off|not right)\\W*$"))
w($,"eQu","dH9",()=>A.v("^\\W*(?:please )?(increase|raise|reduce|lower|decrease)(?: (?:the )?([a-z][a-z'\u2019& -]*?))? by ([$\xa3\u20ac]?\\d[\\d.,]*)( cents?| pence)?(?: ?(?:dollars?|pounds?|euros?))?\\W*$"))
w($,"eQW","dHy",()=>A.v("^\\W*half ([a-z][a-z ]*?),? (?:and )?half ([a-z][a-z ]*?)\\W*$"))
w($,"eRD","dIb",()=>A.v("^\\W*(?:(?:please|add|create|a|the|make|set up)\\W+)*(?:new )?(?:(?:recurring|fixed|regular|monthly) (?:payment|cost|expense|one|entry|booking)|standing order|direct debit)\\W*$"))
w($,"eQF","dHj",()=>A.v("\\d.* (?:each|per person|per head|a head|a person|each person|apiece)\\W*$"))
w($,"eS7","dIB",()=>A.v("^\\W*(?:please )?(?:(?:delete|remove|clear) (?:everything|all|all of (?:it|them))|(?:everything|all) (?:gone|away))\\W*$"))
w($,"eQs","dH7",()=>A.v("^\\W*(?:(?:just|but|only|except|apart from|keep|not)\\W+)+(?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eRa","dHM",()=>A.v("^\\W*(?!(?:and|then|also) )[a-z][a-z' ]*? [$\xa3\u20ac]?\\d[\\d.,]*\\W*$"))
w($,"eQy","dHd",()=>A.v("^\\W*(.+?) ((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eS9","dID",()=>A.v("^\\W*(?:what|how much|where|when|let me|i think it|i don't)\\b[^\\d]*$"))
w($,"eQQ","dHt",()=>A.v("\\b(?:presents?|gifts?|flowers|bouquet)\\b"))
w($,"eQG","dHk",()=>A.v("^(.*[a-z].*\\d.*?)[\\s,]+of (?:that|which|it) ([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$"))
w($,"eR4","dHH",()=>A.v("^\\W*(?:(?:or|hm+|but|oh|wait)\\W+)*(?:wasn['\u2019]?t (?:it|that)|was(?:n['\u2019]?t)? (?:it|that)(?: not)?|(?:maybe|perhaps) (?:it was|that was)?|it (?:might|could|may)(?: also| well| even)* (?:have been|be)|(?:might|could|may)(?: also| well| even)* (?:have been|be)|could it (?:be|have been)) ?(?:more like )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: too| as well| also)?\\W*$"))
w($,"eSd","dIH",()=>A.v("^\\W*(?:(?:yes|yeah|yep|yup|right|correct|exactly)\\W+)+(?:(?:it was|that was|it is)\\W+)?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eSc","dIG",()=>A.v("^\\W*(?:(?:yes|yeah|yep|yup|right|correct|exactly|it was|it did|that's it|that's right)\\W*)+$"))
w($,"eRf","dHR",()=>A.v("^\\W*(?:(?:no|nope|nah|not|actually|it's fine|it is fine|that's fine|it wasn't|leave it|it was right|was right|it's right|that's right|as it was|all good|never ?mind)\\W*)+$"))
w($,"eQX","dHz",()=>A.v("^\\W*(?:(?:and|i|we|so)\\W+)*(?:(?:gave|handed)(?: (?:them|him|her|over))?|paid with)(?: (?:a|an))? (?:([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?|(five|ten|twenty|fifty|hundred|fiver|tenner))(?: (?:bill|note))?\\W*$"))
w($,"eQS","dHu",()=>A.v("\\b(?:back|change)\\b|^\\W*[$\xa3\u20ac]?\\d[\\d.,]*\\W*$"))
w($,"eRW","d3h",()=>A.v("^\\W*(?:(?:oh|no|actually|ah|wait|nah|just|please)\\W+)*(?:(?:leave|keep|put) (?:it|that|them|everything)(?: all)?(?: back)? (?:together|as one|whole|in one)|don['\u2019]?t split (?:it|that)(?: up)?|no split)\\W*$"))
w($,"eRA","dI8",()=>A.v("^\\W*(?:(?:no|please|can you)\\W+)*(put|move|book|change) (?:that|it)( (?:in|into|under|to) .+)$"))
w($,"eRm","dHX",()=>A.v("^\\W*(?:(?:and|oh|about|with|regarding|for|no|wait|i mean)\\W+)*(?:the |my )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eQZ","dHB",()=>A.v("^\\W*(?:i|we) paid(?: (?:for )?(?:it|that|them|those))? (?=in|with|by|from|cash|yesterday|on)"))
w($,"eRI","dIf",()=>A.v("^\\W*(?:(?:i|we|i'm|i am|we're|we are|are|were|will|i'll|was|is|and)\\W+)*(?:splitting|split|sharing|share|shared)(?: (?:it|that|them|those|both|this))?(?: (?:with|between) [a-z ]+| in half| equally| half and half)\\W*$"))
w($,"eQL","dHo",()=>A.v("^\\W*(?:everything|all)(?: of (?:it|them))? (?:from|since|starting (?:with|from)) (?:the |my )?([a-z][a-z'\u2019& -]*?)(?: on| onwards?| down)\\W*$"))
w($,"eS8","dIC",()=>A.v("\\bthe one (?:with|for|that was|that cost) (?:the )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"))
w($,"eRo","dHY",()=>A.v("^\\W*(?:(?:and|but|oh)\\W+)*one of (?:them|those|these) ((?:was|were|is) .+?)\\W*$"))
w($,"eQm","dH2",()=>A.v("^\\W*and (?:(?:that|it) was )?((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eR6","dHJ",()=>A.v("^\\W*(?:please )?(?:make|merge|combine|join|turn|put) (?:those|these|the|them|all|both)(?: (two|three|of (?:them|those)))? (?:into |in |as )?(?:one|a single(?: one)?)(?: (?:entry|booking|purchase|thing))?\\W*$"))
w($,"eQO","dHr",()=>A.v("^\\W*(?:(?:i|we|and|so)\\W+)*(?:gave|paid with|handed over)(?: (?:them|him|her))?(?: a)? ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?:,| and| then)+(?: (?:i|we))?(?: (?:got|received))? ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:back|in change|change)(?: (?:at|from|in) (?:the )?([a-z].*?))?\\W*$"))
w($,"eQw","dHb",()=>A.v("^\\W*(?:(?:by|with|in)\\W+)?(?:card or cash|cash or card)\\W*$"))
w($,"eRp","dHZ",()=>A.v("^\\W*(?:(?:by|with|in|the)\\W+)?card(?: please)?\\W*$"))
w($,"eQg","dGX",()=>A.v("^\\W*(?:(?:that's|that is|so|which is|it's|or|that was)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:a|per|each) (?:night|day|week|month|person|head|ticket|piece)\\W*$"))
w($,"eS3","dIx",()=>A.v("^\\W*up to ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eRz","dI7",()=>A.v("(?<=[a-z0-9])[\\s,.!]+(?:please|thanks|thank you|cheers)(?:[\\s,.!]+(?:please|thanks|thank you))*[\\s,.!]*$"))
w($,"eRi","dHT",()=>A.v("^\\W*(?:(?:okay|ok|alright|so|well)[\\s,.]+)+(?=[a-z]{3,}.*\\d)"))
w($,"eRb","dHN",()=>A.v("^\\W*([a-z][a-z'\u2019& -]*?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eRQ","dIn",()=>A.v("^\\W*(?:(?:yes|yeah|yep|okay|ok|just|then|no)\\W+)*(?:(?:i'll|i will|we'll|let me|let's|i'd) )?(?:take|go with|use|put down|let's say|let's take|make it) (?:the )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: then)?\\W*$"))
w($,"eS5","dIz",()=>A.v("^\\W*(?:(?:and|oh|but|also)\\W+)*(?:(?:some|part) of (?:it|that) (?:was|were)|(?:that|it|this) (?:also )?(?:included|includes|had|contained)|there (?:was|were) (?:also )?(?=.*\\b(?:in|on) (?:there|it|that)\\b)) ?(?:(?:some|a|an|the|also) )*([a-z][a-z'\u2019& -]*?)(?: (?:in|on) (?:there|it|that))?(?: too| as well| also)?\\W*$"))
w($,"eRU","d3g",()=>A.v("\\b(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?:(?: times| x) (?=.*\\d)| [a-z]+s at (?=\\D?\\d))"))
w($,"eRe","dHQ",()=>A.v("^\\W*(?:(?:no|sorry|wait|actually|i mean)\\W+)+(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: times)?\\W*$"))
w($,"eQt","dH8",()=>A.v("^\\W*(?:(?:everything|all)(?: of (?:it|them))? (?:except|but|apart from)|except|apart from)(?: for)? (?:the |my )?([a-z][a-z'\u2019& -]*?),? (?:(?:those|these|they|the others|the rest|everything|all of (?:it|them))(?: is| are| was| were|'re|'s)|is|are|was|were|goes in|goes under|belongs? in) (?:all )?(?:(?:in|under) )?([a-z][a-z ]*?)\\W*$"))
w($,"eQv","dHa",()=>A.v("\\b(?:\\d+|one|two|five|ten|fifteen|twenty) (?:more )?(?:minutes?|mins?|hours?|seconds?|degrees)\\b(?=.*\\b(?:left|until|till|then|more|to go|away|late|early|outside|ago)\\b)|^(?!\\W*(?:that|it)(?:'s| is| was)?\\b)[^\\d]*\\bin (?:\\d+|a|two|three|a few) (?:days?|weeks?|months?)\\b|\\b(?:in|for|another) \\d+ (?:more )?(?:minutes?|mins?|hours?|seconds?)\\b|\\b(?:\\d+|one|two|five|ten|fifteen|twenty) more (?:minutes?|mins?|hours?|seconds?)\\b|\\b(?:in|after|turn|left|right|straight)\\b.*\\b\\d+ (?:meters?|metres?|feet|yards?|blocks?|miles?|kilometers?|km)\\b|^\\W*(?:(?:he|she|it|they|tim|lisa) (?:turns|is turning)|channel) \\d+\\b|\\b(?:is|starts|leaves|opens|closes|ends) at \\d{1,2}\\W*$|\\b(?:first|second|third|fourth|ground) floor\\b|\\b(?:code|pin|password|number) is \\d+\\W*$|\\b(?:won|lost|win|lose|leading|losing|winning|score|it's|drew|playing)\\b.*\\b\\d+ (?:to|nil|all|zero|:|-) ?\\d*\\b|\\b(?:call|dial) (?:\\d{3}|\\d{2} \\d)\\W*$|\\b(?:ring|phone) (?:911|999|112|101|111)\\W*$|\\b\\d+ (?:percent|%) (?:battery|left)\\b"))
w($,"eRJ","dIg",()=>A.v("\\bthe (?:(bigger|larger|higher|more expensive|pricier)|(smaller|lower|cheaper|less expensive))(?: one| amount| entry)?\\b(?! than)"))
w($,"eRv","dI3",()=>A.v("^\\W*(?!(?:i|we|they|that) )(?:(?:and|oh|but)\\W+)*(?:my )?[a-z]+ (?:paid|pays|is paying|covered|covers) (?:for )?(?:all|everything|both|the whole thing|the lot)(?: of (?:it|that|them|those))?\\W*$"))
w($,"eRu","dI2",()=>A.v("^\\W*(?:(?:and|so|another)\\W+)*(?:\\d|1[0-2]|one|two|three|four|five|six) (?!dollars|bucks|pounds|euros|cents|quid)(?:more )?(?:[a-z]+ )?[a-z]+s,? please\\W*$"))
w($,"eQP","dHs",()=>A.v("^\\W*(?:(?:i|we) )?(?:gave|paid(?: with| # with))\\b(?=.*#).*\\d.*\\bback\\b(?!.*[a-z].* #)"))
w($,"eRN","dIk",()=>B.c([A.v("(?:(?<![\\d.,])\\d|\\b(?:one|two|three|four|five|six|seven|eight|nine|eleven|twelve|[a-z]+teen)) # hundred\\b"),A.v("\\d # (?:a|per) head\\W*$"),A.v("^\\W*(?:i |we )?got ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # off (?:the|my|a|our) "),A.v("^\\W*(?:i |we )?gave ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # for (?:the|my|an?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? [a-z]"),A.v("\\d # (?:divided |split )?between (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\W*$"),A.v("\\bgift card on ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # (?:at|for|in) "),A.v("\\bfound .* in # my "),A.v("\\d\\S* # (?:i )?(?:only kept|kept only) the "),A.v("^\\W*(?:i )?paid (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:payments|installments) # of "),A.v("\\bsplit .*\\d.* # (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"),A.v("\\b(?:shared|split) .*\\d.*\\d\\S* # for me\\W*$"),A.v("\\bfound (?:an? )?(?:\\D?\\d\\S*|tenner|fiver|twenty|fifty) # in (?:my|the|an?) "),A.v("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:movie|cinema|concert|theater|theatre) # tickets "),A.v("^\\W*(?:i )?won \\D?\\d\\S* # (?:on|in|at|from) "),A.v("^[^\\d]*[a-z] and [a-z]+ # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? (?:and )?[a-z]+ ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\bice # cream\\b|^\\W*paid # with \\d"),A.v("\\b\\d+ [a-z]+ and \\d+ # [a-z]+ for ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\bnew category # [a-z]+, [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.v("\\bnew category [a-z]+, # [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.v("\\b(?:first|second|third) class # ticket\\b"),A.v("([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:on|for|at) (?:an?|the|my) # [a-z][a-z ]*\\W*$"),A.v("\\b(?:to|from|into) (?:my |the )?savings # account\\b"),A.v("^\\W*(?:an? |the )?escape # room\\b|^\\W*(?:at )?five # guys\\b"),A.v("^\\W*(?:a |the )?new category # [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\bfrom \\D?\\d\\S* (?:down )?to # \\D?\\d\\S*\\W*$"),A.v("\\bless than # (?:usual|normal|before)\\W*$"),A.v("\\bblack # friday\\b"),A.v("\\band (?:one|another|another one) # (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\band # (?:one|another|another one) (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("^\\W*(?:at )?five guys,? # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("^\\W*[a-z][a-z ]* # \\d+(?:\\.\\d+)? (?:thousand|grand|k)\\W*$"),A.v("^\\W*(?:1/2|half an?|an?|\\d) (?:pounds?|kilos?|pints?|gallons?|dozen)(?: of)? [a-z][a-z ]* # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("^\\W*(?:an? |the )?table for (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\b(?:originally|normally|usually|was|were) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? # (?:i |but )?(?:paid|now) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\b(?:reduced|down|marked down) from ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # to ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("[a-z] ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? # (?:and )?i(?: only)? (?:pay|paid|owe) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? of (?:it|that)\\W*$"),A.v("^\\W*size \\d+ # [a-z]"),A.v("\\b(?:piano|guitar|swimming|driving|riding|tennis|music) # lessons?\\b"),A.v("\\bschool # trip\\b|\\b(?:split|cut) in # half\\b|\\bhalf # of (?:it|that)\\b"),A.v("\\b(?:returned|sent|brought|took) .*\\bgot # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? back\\W*$"),A.v("\\blast (?:night|week|weekend)'?s # [a-z]"),A.v("^\\W*\\d{1,3} # [1-9]\\d (?:at |from )?(?!of\\b|for\\b|and\\b|dollars?\\b|bucks\\b|percent\\b|euros?\\b|pounds?\\b|cents?\\b|each\\b|minutes\\b|more\\b)[a-z][a-z ]*\\W*$"),A.v("\\bthe night # before last\\b|\\bthe night before # last\\b"),A.v("\\bthe day # before yesterday\\b|\\bthe day before # yesterday\\b"),A.v("\\b(?:a|\\d+|two|three) (?:days?|weeks?|months?) # ago\\b"),A.v("\\b(?:dog|cat|pet|bird|fish|baby) # (?:food|litter|toys?|treats)\\b"),A.v("^\\W*[a-z][a-z ]* # deposit ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("^\\W*[a-z]+ # [a-z]+ deposit ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\bthe (?:other|second|first) time # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.v("\\bthe day after # tomorrow\\b"),A.v("\\b(?:hours|hrs) # at ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.v("\\bnew category for # (?:it|that|this|them)\\W*$"),A.v("(?:\\d|\\b(?:two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty)) # and a half(?: (?:dollars?|bucks|pounds?|euros?|quid))?\\W*$"),A.v("(?:\\d|\\b(?:two|three|four|five|six|seven|eight|nine|ten)) # (?:oh|o) (?:[1-9]|one|two|three|four|five|six|seven|eight|nine)\\W*$"),A.v("(?:,|\\band) (?:today|yesterday|(?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day) # (?!and\\b)[a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.v("\\b(?:all|both)(?: of (?:them|those))? # (?:monthly|weekly|yearly|every (?:month|week|year)|yesterday)\\b"),A.v("\\b(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) # of (?:us|them)\\b"),A.v("\\b(?:move|moved|transfer|transferred|withdrew) # (?:an? hundred\\b|(?:an? )?\\D?\\d)"),A.v("\\b(?:on )?the \\d{1,2}(?:st|nd|rd|th) # (?:of )?(?:each|every) month\\b"),A.v("^\\W*(?:(?:i|we)\\W+)?(?:sold|bought|got) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: [a-z]+){1,2} # (?:[a-z]+ )?for ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\b(?:move|moved|transfer|transferred|put|took|shifted) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # back (?:from|to|into)\\b"),A.v("^[^\\d]*[a-z] # (?:for )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:at|in) (?:the )?(?:airport|station|train station|office|beach|park|mall|hotel|city|town|downtown|stadium|zoo|school|work|market|gate|bar|pool)\\W*$"),A.v("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # and (?:an?|one|some|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ (?:for )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\d.*\\b(?:give|gives|gave|pay|pays|paid|paying|sent|sending|owe)\\b.* # (?:back )?(?:each|apiece)\\W*$"),A.v("\\d.*\\b(?:me|us) back # (?:a )?(?:half|third|quarter)\\b"),A.v("\\b(?:reduced|on sale|marked down|on offer) # (?:down )?from \\D?\\d"),A.v("[a-z] (?:there|out|one way) (?:# )?\\D?\\d[\\d.,]*(?: #)?,? (?:# )?(?:and )?(?:the way )?back(?: #)? \\D?\\d[\\d.,]*\\W*$"),A.v("\\b(?:lottery|lotto|payment|installment) # \\d{1,2} (?:out )?of \\d"),A.v("^\\W*for (?:the|my) [a-z]+ # [a-z]+ ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("^[^\\d]*[a-z] (?:twice|(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times) # (?:(?:for|at) )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: each)?\\W*$"),A.v("\\d.*\\b(?:in|over|into)(?: (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))? # (?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) )?(?:monthly )?(?:installments?|instalments?|payments|months)\\b"),A.v("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # [a-z ]+ (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\d # over \\d{1,2} months\\b|\\d # (?:litres?|liters?|gallons?|miles|km)\\W*$"),A.v("\\d.*\\bnext # (?:week|month|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\b|\\bday # after tomorrow\\b"),A.v("\\bpump \\d+ # (?:for|at) \\D?\\d"),A.v("\\d.* [a-z]+ # paid (?:for )?(?:both|all|that|it|the|everything)\\b(?!.*\\d)"),A.v("\\d.* [a-z]+ paid(?: for)?(?: the)? # (?:for|the|both|all|that|it|[a-z]+\\W*$)"),A.v("\\d.* (?:it|that) # (?:wasn'?t|was not) \\D?\\d"),A.v("\\d.* (?:it|that) (?:wasn'?t|was not) # \\D?\\d"),A.v("\\d.* (?:it|that) (?:wasn'?t|was not) \\D?\\d[\\d.,]* # (?:earlier |before )?it was \\D?\\d"),A.v("\\d.*\\b(?:mixed|mix|swap|switch) # (?:them|those|the|these)\\b"),A.v("\\boff # with (?:a |the |my )?(?:coupon|voucher|discount|code)\\b"),A.v("\\bfrom [a-z]+ # (?:is|are|has|have|came|just|finally)\\b.*\\b(?:here|in|arrived|there)\\b"),A.v("\\b(?:sent|gave|paid|owes|transferred) (?:me|us) # \\D?\\d(?!.*\\bback\\b)"),A.v("\\b(?:january|february|march|april|may|june|july|august|september|october|november|december) # (?:the )?\\d{1,2}(?:st|nd|rd|th)\\b"),A.v("^\\W*half (?:of )?(?:the )?# "),A.v("\\bcategory for # (?:it|that)\\W*$"),A.v("\\d (?:dollars?|euros?|pounds?|bucks)(?: and)? # \\d{1,2} ?(?:cents?|pence)\\b"),A.v("\\bspent \\d{1,3} # \\d\\d (?:at|in|on|for)\\b"),A.v("\\d.* and (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day) # [a-z].*\\d"),A.v("\\bon(?: the)? # (?:the )?(?:\\d{1,2}(?:st|nd|rd|th)|first|last)\\b")],B.a5("G<cV>")))
w($,"eRt","dI1",()=>A.v("^.*[a-z].*\\d\\S*?((?: (?:dollars?|euros?|pounds?|bucks))?[\\s,.]+[^\\d]*[a-z][^\\d]*)$"))
w($,"eQN","dHq",()=>A.v("^\\W*(?:(?:and|then|oh|also)\\W+)*(?:my )?[a-z]+ (?:gave|paid|sent) me (?:the )?\\D?\\d\\S* back\\W*$"))
w($,"eRT","dIq",()=>A.v("^\\W*(?:(?:and|then|oh|also)\\W+)*(?!(?:i|we|he|she|they|so|that|it|no|not|for|at|with|of|got|paid|gave|split|each|minus|plus)\\b)[a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eQV","dHx",()=>A.v("\\b(?:split|halved|shared) (?:it )?(?:in half|in two|evenly|equally|with [a-z]+)\\W*$"))
w($,"eRO","dIl",()=>A.v("^\\W*\\d+ [a-z]+\\W*$"))
w($,"eRg","dHS",()=>A.v("^\\W*(?:(?:no|that|it|is|was|that's|it's)\\W+)*not (?:in |under )?([a-z][a-z ]*?),? but (?:rather |in |under )?([a-z][a-z ]*?)\\W*$"))
w($,"eS6","dIA",()=>A.v("^\\W*(?:(?:no|oh|wait|actually|but|and|now)\\W+)*(?:(?:that|it|this|the price)(?:'s| has| is)? )(?:just |now |recently )?(?:went up|gone up|went down|gone down|more expensive now|cheaper now|changed|costs (?:more|less) now|more now|less now)\\W*$"))
w($,"eQE","dHi",()=>A.v("^\\W*(?:(?:oh|oops|sorry|no|wait|there's|that's|i|got|have|a|the)\\W+)*(?:typo|(?:digits|numbers) (?:mixed up|swapped|reversed|the wrong way round|are swapped|are mixed up)|(?:mixed up|swapped) the (?:digits|numbers)|wrong digits)\\W*$"))
w($,"eQr","dH6",()=>A.v("^\\W*(?:(?:i'm|i am|we're|we are|i'll|i|we)\\W+)?(?:paying|pay|paid|split|splitting|sharing|share)(?: for)? (?:that|it|this) together(?: with [a-z ]+)?\\W*$|^\\W*(?:my )?[a-z]+ and (?:i|me) (?:are |will |both )?(?:split|splitting|share|sharing|shared|pay|paying|paid)(?: for)? (?:that|it|this)(?: together| half and half)?\\W*$"))
w($,"eQM","dHp",()=>A.v("\\b(?:tomorrow|next (?:week|month|year|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\b"))
w($,"eRq","dI_",()=>A.v("^\\W*(?:(?:and|but|oh|no|that's|that is|it's|it is|that|it|was|will be|is|not|until|only|just|on|for|due|again|same|the|thing|as well|too|charged|paid|goes out|comes off|the day after|day after)\\W+)*(?:tomorrow|next (?:week(?: (?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)?|month|year|(?:mon|tues|wednes|thurs|fri|satur|sun)day))(?: (?:again|too|as well|morning|evening|afternoon|night))*\\W*$"))
w($,"eRV","dIr",()=>A.v("^\\W*(?:(?:i|we|you|and|oh)\\W+)*(?:pay|buy|get|call|pick up|remember|don't forget|need to|have to|must|should|gotta|got to|will|going to)\\b"))
w($,"eQT","dHv",()=>A.v("^\\W*(?:(?:i|we|i'm|we're|please|and|let's)\\W+)*(?:halve|half|split|splitting|sharing|share|shared|go halves on|only half (?:of|for)|half (?:of|for)|each(?: one)? of (?=.* half)|half (?:of )?(?=each))(?: of| for)? ?(both|all(?: (?:two|three|four|five))?|everything|each(?: one)?|them|those)(?: of (?:them|those|these|it))?(?: (?:with [a-z ]+|half|in half|in two|equally|half and half))?\\W*$"))
w($,"eQU","dHw",()=>A.v("^\\W*(?:the )?last (two|three) (?:(?:i|we) )?(?:(?:am|are|were) )?(?:split|splitting|share|shared|sharing|halved|half)(?: (?:with [a-z ]+|in half|in two))?\\W*$|^\\W*(?:(?:i|we) )?(?:split|share|shared|halve|halved)(?: the)? last (two|three)(?: (?:with [a-z ]+|in half|in two))?\\W*$"))
w($,"eQx","dHc",()=>A.v("^\\W*(?:(?:i|and|just|oh|no|wait)\\W+)*(?:(?:checked|looked at|looked up|double checked)(?: the| my)? ([a-z][a-z'\u2019& -]*?)(?: receipt| bill)?(?: again)?|([a-z][a-z'\u2019& -]*?) (?:checked|looked)(?: it)?(?: up)? again)\\W+(?:(?:it|that|was|is|says|it's|actually)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eR_","dHC",()=>A.v("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?!(?:i|we|it|that|they|you) )((?:my )?[a-z]+) (?:(?:invited|treated) (?:me|us)(?: (?:to|for) (?:it|that))?|(?:got|picked up|took care of|took) (?:the (?:bill|tab|check)|that one))\\W*$"))
w($,"eRw","dI4",()=>A.v("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?!(?:i|we|it|that|you) )(?:my )?[a-z]+ (?:pays|paid|is paying|will pay|covers|covered)(?: for)? (?:(?:the|her|his|their) (?:own )?([a-z][a-z'\u2019& -]*?) (?:herself|himself|themselves|on (?:her|his|their) own)|(?:her|his|their) own ([a-z][a-z'\u2019& -]*?))\\W*$"))
w($,"eRk","dHV",()=>A.v("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?:the |my )?([a-z][a-z'\u2019& -]*?)(?: is| was|'s| goes| went) on (?:my )?(?!(?:me|us|it|that|the|a|my|our|sale|offer|card|cash|credit|debit|paypal|visa|amex|today|yesterday|tomorrow|holiday|vacation|top|hold|time|[a-z]+day|january|february|march|april|may|june|july|august|september|october|november|december)\\b)([a-z]+)\\W*$"))
w($,"eR5","dHI",()=>A.v("^\\W*(?:(?:oh|no|sorry|wait)\\W+)*(?:i meant|i mean|it was|that was) ([a-z][a-z'\u2019& -]*?),? (?:and )?not ([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eR3","dHG",()=>A.v("^\\W*(?:(?:i|just|and|oh|so|have|i've)\\W+)*(?:looked (?:it )?up|checked(?: (?:it|that|the receipt))?|looked again|checked again)(?: again)?\\W+(?:(?:it|that|was|is|says|it's|actually)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eR9","dHL",()=>A.v("^\\W*(?:(?:and|that|it|was|but)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times\\W*$"))
w($,"eS_","dIu",()=>A.v("(?<!\\b(?:went|there) )\\btwice (?=[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?(?: each)?\\W*$)"))
w($,"eRP","dIm",()=>A.v("^([^\\d]*[a-z]) ([$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?),? ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times)\\W*$"))
w($,"eQl","dH1",()=>A.v("(?<=\\d.*)\\b(both|all (?:of them|three|four)|everything) (?:split|shared|halved)(?: (?:in half|in two|with [a-z ]+|equally|half and half))?\\W*$"))
w($,"eRG","d3f",()=>A.v("[\\s,.]*(?:(?:and|but|i|we|so)\\W+)*(?:\\bsaved (?:me |us )?[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid|percent|%))?(?: (?:with|thanks to|using|from|because of|through) (?:(?:a|the|my|an) )?(?:[a-z]+ )?(?:vouchers?|coupons?|discount|offer|sale|deal|clubcard|loyalty card|points|code|app|card)| (?:on|in) (?:the|a) (?:sale|offer))|^\\W*you saved \\D?\\d[\\d.,]*.*|\\b(?:with|using|had) (?:(?:a|the|my) )?(?:[a-z]+ )?(?:vouchers?|coupons?|discount|offer|code|deal)[\\s,]+(?:(?:and|i|we|that|which)\\W+)*saved (?:me |us )?[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?)\\W*$"))
w($,"eRL","dIi",()=>A.v("^\\W*(?:(?:and|well|okay)\\W+)*(?:(?:so|that makes|makes|which makes|that's|so that's|so that makes|so it's)|(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:bottles|packs|boxes|tickets|pieces|of them)(?: for)?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: (?:for (?:both|two|three|four|us|both of us|all of us|the (?:two|three|four) of us)|together|altogether|in total|total|then|all in all))*\\W*$"))
w($,"eQo","dH3",()=>A.v("^\\W*(?:and|also)\\W+(?:also )?((?:with|by|in|from|on) [a-z ]+?|yesterday|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)(?: too| as well)?\\W*$"))
w($,"eRE","dIc",()=>A.v("^\\W*(both|all (?:three|four|of them|of those)|everything) (?:was|were|is|are|in|with|by|on|from)\\b"))
w($,"eQD","a2I",()=>B.b("\\d",!0,!1))
w($,"eS0","dIv",()=>A.v("^\\W*(?:and\\W+)?(\\d{1,3}) (\\d\\d)\\W*$"))
w($,"eQz","dHe",()=>A.v("^\\W*((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W+(?:(?:i|we) (?:was|were|went) (?:at|to) )?(.+)$"))
w($,"eQn","d3a",()=>A.v("^\\W*(?:and|then|and then) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eRd","dHP",()=>A.v("^\\W*(?:(?:please|i want to|let me|can you)\\W+)*(?:create|make|add|set up)(?: me)? (?:something new|a new one|one new)\\W*$"))
w($,"eS1","d3j",()=>A.v("^\\W*undo (?:the )?([a-z][a-z'\u2019& -]*?)(?: please)?\\W*$"))
w($,"eQk","dH0",()=>A.v("^\\W*(?:please )?(?:delete|remove) (?:everything|all|all of it|the ones?|all the ones) (?:from|on|of) ((?:last )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eRS","dIp",()=>A.v("^\\W*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? of (?:it|that|this) (?:(?:is|was|are) (?:my )?([a-z]+['\u2019]?s)|(?!(?:i|we|is|was|for) )(?:my )?[a-z]+ (?:pays|paid|is paying|covers|will pay|owes me))\\W*$"))
w($,"eRR","dIo",()=>A.v("^\\W*(?:(?:oh|and|but|i|we|had|have|got|used|with|there was|a|my|the)\\W+)+(\\d{1,2}|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|fifteen|twenty|thirty|fifty) ?(?:percent|%) (?:off )?(?:coupon|voucher|discount)\\W*$"))
w($,"eQp","dH4",()=>A.v("^\\W*(?:(?:can|could|would) you|please)\\b[^\\d]*\\b(?:note|write|jot|enter|log|record|track)(?: (?:that|this|it|something))?(?: down)?(?: for me| please)*\\W*$"))
w($,"eRy","dI6",()=>A.v("^\\W*(?:and )?(?:(?:plus|and|with) (?:the |a )?(?:deposit|shipping|delivery|postage|tax|service charge|booking fee)|(?:the )?(?:shipping|delivery|postage)(?: (?:fee|costs?|charge))?(?: (?:was|is|cost))?)(?:\\W+(?:(?:of|was|it was)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?)?\\W*$"))
w($,"eRs","cTL",()=>A.v("^\\W*(?:(?:it|was|that|for|worth|minus|about|of|were)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: (?:back|off|less|of (?:it|that)))?\\W*$"))
w($,"eQC","dHh",()=>A.v("^\\W*(?:(?:and|then|also)\\W+)*(?:on )?(yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)(?: (?:as well|too|again|also))+\\W*$"))
w($,"eRF","dId",()=>A.v("^\\W*(?:and )?(?:(?:exactly |just )?(?:the )?same(?: thing)?(?: again)?|again),? (?:(?:on|for) )?(yesterday|today|tomorrow|(?:last |next )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"eQj","dH_",()=>A.v("\\b(?:a|one|two|three|four|five|six|\\d+) (days?|weeks?) ago\\W*$"))
w($,"eQi","dGZ",()=>A.v("^\\W*(?:no|sorry|wait|actually)\\W+(one|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\W*$"))
w($,"eRH","dIe",()=>A.v("^\\W*(?!(?:i|we|they) )(?:my )?[a-z]+ (?:already )?(?:gave|paid) me (?:that|it|the money)(?: back)?(?: already)?\\W*$"))
w($,"eRZ","dIt",()=>A.v("\\b(?:is paying|pays|paid|covers|is covering)(?: (?:for )?(?:it|that))?\\W*$"))
w($,"eRr","dI0",()=>A.v("^\\W*(?:(?:no|only|just|but|well)\\W+)*(?:a )?(half|third|quarter)(?: of (?:it|that))?\\W*$"))
w($,"eRc","dHO",()=>A.v("^\\W*(?:(?:and|then|also)\\W+)*(?:(?:at|to|for) )?(?:the )?([a-z][a-z'\u2019& -]*?) (?:as well|too|also)\\W*$"))
w($,"eQJ","dHn",()=>A.v("^\\W*(?:(?:and|also|then)\\W+)*(?:(?:one|another|another one|something|a present|a gift) )?for ((?:my )?[a-z]+?)(?: too| as well| also)?\\W*$"))
w($,"eSb","dIF",()=>A.v("^\\W*(?:(?:no|oh|wait|that's|that was|the)\\W+)*(?:wrong (?:date|day)|(?:date|day) (?:is|was) wrong)\\W*$"))
w($,"eSa","dIE",()=>A.v("^\\W*(?:please )?(?:(?:write|jot|put|note) (?:(?:it|that|this) )?down|(?:write|put) (?:in )?(?:the )?note|note|memo)\\W*$"))
w($,"eQA","dHf",()=>A.v("^\\W*(?:no|sorry|wait|actually)\\W+(?:on )?(?:the )?(\\d{1,2}(?:st|nd|rd|th))\\W*$"))
w($,"eQB","dHg",()=>A.v("\\bthe \\d{1,2}(?:st|nd|rd|th)\\W*$"))
w($,"eRC","dIa",()=>A.v("[\\s,]*\\b(?:(?:(?:i'm|i am|we're|i'll|i|we)\\W+)?(?:paid|paying|pay|to pay|payable|spread|split)\\W+(?:(?:it|that)\\W+)?)?(?:(?:in|over|on|into|across) )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) (?:monthly |equal )?(?:installments?|instalments?|payments|rates)\\b(?! of)|[\\s,]+(?:paid )?over (\\d{1,2}) months\\b"))
w($,"eR1","dHE",()=>A.v("^\\W*(?:(?:and|but|for|it|runs|still)\\W+)*(?:(?:another|the next)\\W+)?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) (?:more )?(months?|years?)(?: (?:to go|left|more))?\\W*$"))
w($,"eRj","dHU",()=>A.v("^\\W*(?:(?:and|always|starting|starts|due|from|it|is|goes out)\\W+)*(?:on )?the (\\d{1,2})(?:st|nd|rd|th)\\W*$"))
w($,"eRB","dI9",()=>A.v("^\\W*(?:(?:and|but|it|it's|i|i'm|i've|is|have|already|was|we|we're)\\W+)*(?:cancell?ed|cancell?ing|cancel)(?: (?:it|that))? (?:(?:for|in|from|by|at|as of|to|the|end of|until)\\W+)+([a-z]+(?: 20\\d\\d)?)\\W*$"))
w($,"eSJ","axt",()=>A.v("\\b(?:together with|ways|cash ?back|on sale|make it|knocked off|sold|hers|pays his|paid his|pay his|going in|paid for (?:me|myself)|siblings|players|we (?:were|are)|equal shares|each|get (?:one|two) free|credit|insurance|trade[ -]in|treated|fifty fifty|50 50|went in on|(?:paid|pay|pays|gave|gives|give) me|(?:took|had|gave me|paid|was for|put in) .*\\d|split|splitting|shared?|sharing|half|halves|halved|third|quarter|dutch|divided?|between|among|each|of us|apiece|a head|per (?:person|head)|off|discount|coupon|voucher|gift card|rebate|percent|cheaper|normally|originally|usually|instead|down from|reduced|back|change|covered|covers?|chipped|chips|owes?|owed|mine|(?:my|our) (?:part|share|portion|bit|cut)|the rest|for me|i (?:only |just )?(?:paid|pay|put in))\\b|%"))
w($,"eSV","dJe",()=>A.v("\\b(?:split|shared?|divided|halves|together)\\b[^|]{0,25}$"))
w($,"eSN","dJ7",()=>A.v("\\b(?:a|an|the|my|our|for|to|of|with|by|between|among|and|got|gave|gives|was|is|were|i|he|she|they|me|two|three|four|insurance|discount|marked|knocked|paid|pays|owes?|off|split)\\W*$"))
w($,"eSI","dJ3",()=>A.v("^\\W*(?:(?:by|between|among|across|into|in|with|for|all) )*(?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: (?:ways|of us|other|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))))*\\W*$"))
w($,"eSL","dJ5",()=>A.v("^\\W*(?:(?:and|but|so|minus|with|less|plus|at|per|each) )*(?:\\D?\\d\\S*(?: (?:percent|%))?(?: (?:off|each|back|tip|discount))?|per person|each)\\W*$"))
w($,"eSO","dJ8",()=>A.v("\\b(?:car|bike|ride|scooter)[ -]?shar(?:e|ing)\\b"))
w($,"eSP","dJ9",()=>A.v("^\\W*(?:(?:oh|and|then|also|so|but|plus|now)\\b\\W*)+(?=[a-z])"))
w($,"eSU","dJd",()=>A.v("^(.*\\d.*?)(?:,| and| then| also| plus)+ ((?:an? |the )?[a-z][a-z ]* (?:for |was )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))\\W*$"))
w($,"eST","dJc",()=>A.v("^\\W*((?:an? |the )?[a-z][a-z ]* (?:for |was )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?:,| and| then| also| plus)+ ([a-z].*\\d.*)$"))
w($,"eSQ","dJa",()=>A.v("\\b(?:my|our) (share|part|portion|bit|cut|half|third|quarter) of (?:the |our )?((?!it\\b|that\\b)[a-z][a-z ]*?),?(?: (?:is|was|came to|comes to))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))"))
w($,"eSM","dJ6",()=>A.v("^\\W*(?:i |we )?(?:paid )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:for|on) my (?:share|part|portion|bit) of (?:the |our )?([a-z][a-z ]*?)\\W*$"))
w($,"eSW","dJf",()=>A.v("\\b(?:yesterday|today|this morning|last night|(?:on |last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day|(?:every|a|per) (?:month|week|year)|monthly|weekly|yearly|(?:with|by|in|on) (?:my )?(?:paypal|(?:credit |debit )?card|cash|credit|debit))\\b"))
w($,"eSR","d3m",()=>A.v("\\b(?:and i paid the|no|not|don't|both(?! of us)|(?<!of )them|up|each of|instead of splitting)\\b"))
w($,"eSS","dJb",()=>A.v("^\\W*(?:i |we )?paid \\D?\\d\\S* for .*(?:percent|%)|^\\W*(?:(?:i|got|with|at|a|had) )*\\d+ ?(?:percent|%) (?:off|discount)\\b(?! (?:on )?(?:the|a|an|my) \\D?\\d)"))
w($,"eSK","dJ4",()=>A.v("\\b(?:i|we|it|that|was|were|is|are|cost|costs|came to|for|on|at|of|the|a|an|my|our|and|but|so|paid|pay|spent|bought|got|had|only|just|now|total|altogether|in total|in all|then|also|with|to|used|bought the round|round|together|me|everyone|all|which|this|from|out|there|normal|money|in)\\b"))
w($,"enl","pU",()=>B.b("^\\W*(?:(?:um|uh|so|and|that|it|was|were|for|that's|it's|about|like|cost|came to)\\W+)*[$\xa3\u20ac]?\\d[\\d.,\\s]*(?:dollars?|bucks|quid|pounds?|euros?|[$\xa3\u20ac])?(?:\\s*please)?\\W*$",!1,!1))
w($,"eok","ax_",()=>B.b("^\\W*(?:(?:um|uh|er|erm|hm+|wait|hang on|hold on|let me (?:see|think|check)|one sec|a second|so|well|what was it|how much was it)\\W*)+$",!1,!1))
w($,"eoc","djL",()=>B.b("^\\W*(?:(?:um|uh|so|that|it|was|were|for|that's|it's|about)\\W+)*\\d[\\d.,]*\\s*(?:dollars?|bucks|quid|pounds?|euros?)?[\\s,.]+(?:and|then|also|plus)\\s",!1,!1))
w($,"enJ","djn",()=>B.b("^\\W*(\\d[\\d.,]*\\s*(?:dollars?|bucks|quid|pounds?|euros?)?)[\\s,]+(?:sorry|i mean|i meant|oops|actually|rather|my bad)\\W*$",!1,!1))
w($,"eol","djR",()=>B.b("^(.*\\d.*?)[\\s,.]+((?:it|that) (?:wasn't|isn't) \\D{0,3}\\d.*\\b(?:it|that) was \\D{0,3}\\d[\\d.]*)\\W*$",!1,!1))
w($,"eo7","djG",()=>B.b("^\\W*\\d{1,3}\\W*$",!0,!1))
w($,"eny","djd",()=>B.b("(?:^|\\s)\\d{1,3}$",!0,!1))
w($,"eob","djK",()=>B.b("[$\xa3\u20ac]?\\d+(?:[.,]\\d{1,2})?",!0,!1))
w($,"enw","d0q",()=>B.b("^and (?:on )?(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day)$",!1,!1))
w($,"enZ","djA",()=>B.b("^\\W*(?:no|nope|sorry|wait)\\W+(?:only |just )?(.+?) (?:was|were) (yesterday|(?:on |last )?[a-z]+day)\\W*$",!1,!1))
w($,"eo2","djD",()=>B.b("^\\W*percent\\b",!1,!1))
w($,"enL","djp",()=>B.b("^\\W*(?:please )?(?:make (?:that|it) (?:two|2)|make (?:two|2) (?:out )?of (?:it|that|them))\\W*$",!1,!1))
w($,"enG","djk",()=>B.b("^\\W*(?:(?:put|book|file) (?:it|that) )?(?:in|into|under|category|to category) (?:the )?([a-z]{3,}(?: [a-z]{3,})?)\\W*$",!1,!1))
w($,"enM","djq",()=>B.b("^\\W*(?:oh |but |that |it |which )*(?:(?:doesn't|does not|didn't) exist|isn't there|there (?:isn't|is no|is not)(?: one)?|not there|i don't have (?:that|it|one))(?: yet)?\\W*$",!1,!1))
w($,"ent","djb",()=>B.b("^\\W*(?:then |so |please |just |well )*(?:create|make|add|set up)(?: (?:it|one|that|a new one))?(?: then| please)?\\W*$",!1,!1))
w($,"env","djc",()=>B.b("^(\\W*(?:on )?(?:today|yesterday|[a-z]+day)\\b.*\\d.*?)[\\s,]+(and (?:on )?(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$",!1,!1))
w($,"enY","djz",()=>B.b("^\\W*(?:please )?(?:delete|remove|cancel)\\W*$",!1,!1))
w($,"enB","djg",()=>B.b("^\\W*(?:and|no|then|also|undo|keep)\\b",!1,!1))
w($,"enN","d0s",()=>B.b("^\\W*(?:oh |no |ah )*(?:never ?mind|forget it|nothing)\\W*$",!1,!1))
w($,"eoa","djJ",()=>B.b("^\\W*(?:(?:and|oh|also|then|the rest)\\W*)+$",!1,!1))
w($,"eo0","a2k",()=>B.b("^\\W*(?:and|then)\\s+(?:then\\s+)?(?:today|yesterday|(?:on\\s+)?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$",!1,!1))
w($,"eoe","djM",()=>B.b("^(.*\\d\\S*?)((?:[\\s,.]+(?:and|then|also|plus|dollars?|bucks|pounds?|quid|euros?|cents?|pence|[$\xa3\u20ac]))*)[\\s,.]+(?:(?:at|for|the|a|an|some|my)\\s+)*([a-z][a-z&'\u2019 -]+?)\\W*$",!1,!1))
w($,"enW","djx",()=>B.b("^\\W*((?:and\\s+)?(?:on\\s+the\\s+\\d{1,2}(?:st|nd|rd|th)?\\s+)?(?:(?:of\\s+)?(?:every|each)\\s+month|monthly|a\\s+month|per\\s+month)(?:\\s+on\\s+the\\s+\\d{1,2}(?:st|nd|rd|th))?)[\\s,]+(.*\\d.*)$",!1,!1))
w($,"eof","djN",()=>B.b("^(?=.*\\b(?:yes|yeah|yep|sure|create|make|add|new|category)\\b)\\W*(?:(?:yes|yeah|yep|sure|ok|okay|good|right|and|then|please|go ahead and|can you|create|make|add|set up|me|for (?:it|that)|a|an|the|new|category|called|named)[\\s,]+)*([a-z]{3,}(?: (?!(?:please|new|category|then|for)\\b)[a-z]{3,})?)(?:[\\s,]+(?:please|as|a|new|category|then|for (?:it|that|those)))*\\W*$",!1,!1))
w($,"eo4","djE",()=>B.b("\\b(?:no|nope|not|wait|actually|sorry|oops|meant|mean|instead|rather|wrong|that|that's|it|it's|its|those|them|this(?! (?:time|month|week|year|morning|afternoon|evening))|these|one|ones|both|all|everything|half(?! an? )|third|split|share|shared|each|back|refund|refunded|minus|less|off|discount|tip|tipped|coupon|voucher|deposit|gave|give|owes?|owed|delete|remove|cancel|change|make|same|another|more|total|altogether|first|second|last|other|should|include[sd]?|including|from (?:it|that|them|cash|paypal|savings|checking|my)|of (?:it|that|them|those|which|course)|top|add|covers?|covered|gift card|without|alone|there|down to)\\b",!1,!1))
w($,"eo1","djC",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)*(?!(?:with|for|on|in|at|by|every|monthly|weekly|yearly|daily|or|plus|minus|only|just|like|about)\\b)[a-z]",!1,!1))
w($,"enu","d0p",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)*(?:yesterday|today|(?:on |last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day|on (?:the )?\\d[\\d/]*(?:st|nd|rd|th)?)(?: (?:morning|evening|night|afternoon))?,? (?!(?:and|not|it|was|for|at|with|by|or|too|as|every|each|of|only)\\b)(?:(?:i|we|a|an|the|my) (?:had |bought |got |paid )?)?[a-z]{3}",!1,!1))
w($,"enC","djh",()=>B.b("\\bhalf (?=(?:the|my|our) [a-z]+[\\s,]+\\D?\\d|price\\b)",!1,!1))
w($,"enz","dje",()=>B.b("\\b(?:on )?the (?:first|second|third|last)(?: day)? of (?:every|each|the|january|february|march|april|may|june|july|august|september|october|november|december)\\b",!1,!1))
w($,"enm","cSV",()=>B.b("\\bwe split the (?:bill|check|tab)[\\s,]+(?:and )?my (?:half|part|share) (?:was|is|came to) (?=\\D?\\d)",!1,!1))
w($,"eoh","djP",()=>B.b("(?<=[a-z]{3}\\W+\\D?\\d[\\d.]*) (?:with|including) (?:the |a )?tip\\W*$",!1,!1))
w($,"enj","dj5",()=>B.b("^\\W*(?:(?:oh|and|well)\\W+)*(?:also|then)\\b.*[a-z]{3}\\D*\\d[\\d.]*\\W*$",!1,!1))
w($,"enF","djj",()=>B.b("(?<=[a-z]{3} (?:for )?\\D?\\d[\\d.]*) (?:instead of|down from|reduced from) \\D?\\d[\\d.]*\\W*$",!1,!1))
w($,"eoj","djQ",()=>B.b("\\b(?:got|been|get|was) paid\\b|\\b(?:salary|wages?|paycheck|payday|pay ?day)\\b",!1,!1))
w($,"enI","djm",()=>B.b("\\blast (?=(?:mon|tues|wednes|thurs|fri|satur|sun)day)",!1,!1))
w($,"enH","djl",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well|i think|i guess|i believe)\\W+)*(?:it|that) was (?=(?:(?:about|around|like|roughly|maybe) )*(?:\\D?\\d[\\d.]*|(?:(?:a|and|[a-z]+teen|[a-z]+ty|hundred|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve) ?){1,5}) (?:at|for) )",!1,!1))
w($,"eog","djO",()=>B.b("(?<=[a-z]{3}),? (?:that|it) (?:was|came to|cost) (?=\\D?\\d[\\d.]*\\W*$)",!1,!1))
w($,"eni","d0n",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)+",!1,!1))
w($,"enT","cSW",()=>B.b("\\b(?:one|two|three|four|five|six|seven|eight|nine|ten|[a-z]+teen|(?:twen|thir|for|fif|six|seven|eigh|nine)ty|hundred|fiver|tenner)\\b",!1,!1))
w($,"enS","djv",()=>B.b("^\\W*(?:(?:a|an|another) )?"+$.cSW().a+"(?: \\w+)? (?:for|on|at) (?!.*\\b(?:the|an?|my|for|our)\\W*$)",!1,!1))
w($,"enR","dju",()=>B.b($.cSW().a+"\\W*$",!1,!1))
w($,"eo8","djH",()=>A.v("^\\W*(?:(?:and|i|we|then)\\W+)*(?:split|splitting|halved?|shared?)(?: (?:it|that|this))?\\W*$"))
w($,"enE","dji",()=>A.v("^\\W*(?:in half|in two|half and half|fifty[ -]fifty|50[ /-]50|evenly|equally|down the middle)\\W*$"))
w($,"eod","d0v",()=>A.v("^(\\W*(?:for|at|(?:that|it) was|was) )((?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty|hundred)(?:[ -](?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty|hundred))*)\\W*$"))
w($,"enO","djr",()=>A.v("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten) nights at \\D?\\d"))
w($,"enn","dj7",()=>A.v("\\b(?:minus|less|off|plus|tip|percent|split|times|more|add|discount|divided?|cheaper|knock|take)\\b"))
w($,"eo3","d0t",()=>A.v("^\\W*(?:(?:no|nope|sorry|wait|make it|actually|oh|oops|i mean|it was|by|rather)\\W+)+([$\xa3\u20ac]?\\d[\\d.,]*|two|three|four|five|six|seven|eight|nine|ten)( percent)?(?: ways)?\\W*$"))
w($,"eoi","cSY",()=>A.v("^\\W*(?:(?:oh|ah|wait|no)\\W+)*(?:never ?mind(?: that)?|actually no(?:t)?|no don't|not after all|actually don't|forget (?:it|that)|no,? (?:leave|scrap) (?:it|that)|scrap that|leave it)\\W*$"))
w($,"eo9","djI",()=>A.v("^\\W*(?:(?:i|we|have|need|must|got|to|please|let me|can you)\\W+)*(?:split|divide|break) (?:that|it|this) (?:up|down)\\W*$"))
w($,"eo5","djF",()=>A.v("^\\W*(?:and |but )?(?:the )?rest (?:was|is|were|went on|goes to|for)(?: for)? (?:the |some |my )?([a-z][a-z' &-]*?)\\W*$"))
w($,"enX","djy",()=>A.v("^\\W*(?:that's|that is|that was|it's|they're) (?:all )?(?:one|a single)(?: thing| entry| purchase| booking| receipt)?\\W*$"))
w($,"enA","djf",()=>A.v("^\\W*(?:(?:no|sorry|wait|actually|only|just)\\W+)+(?:(?:a|one) )?(third|quarter|half)\\W*$"))
w($,"enk","dj6",()=>A.v("^\\W*([$\xa3\u20ac]?\\d[\\d.,]*) ([a-z][a-z' ]*?)[\\s,]+(?:and )?(?:the )?rest (?:was |is |for )?([a-z][a-z' ]*?)\\W*$"))
w($,"enP","djs",()=>A.v("^\\W*(?:not|no|without)(?: the)? ([a-z][a-z' ]*?)(?: after all)?\\W*$"))
w($,"enV","djw",()=>A.v("\\b(?:of (?:that|which|it)|from that)\\W+[$\xa3\u20ac]?\\d.*\\band\\W+[$\xa3\u20ac]?\\d"))
w($,"enU","cSX",()=>A.v("\\b(?:of (?:that|which|it)|from (?:that|it))\\b"))
w($,"enD","d0r",()=>A.v("\\b(?:altogether|in total|total|all in all|in all|the whole (?:thing|lot|shop))\\b"))
w($,"enQ","djt",()=>B.b("^\\W*(?:(?:and|i|we|so)\\s+)*(?:paid|pay|gave (?:them|him|her))\\s+(?:with\\s+)?(?:a|an)\\s+(?:five|ten|twenty|fifty|hundred|fiver|tenner|5|10|20|50|100)(?:\\s+(?:dollar|pound|euro)?\\s*(?:bill|note))?\\W*$",!1,!1))
w($,"eno","dj8",()=>B.b("^\\W*(?:(?:and|i|we|so|then)\\s+)*(?:got\\s+)?[$\xa3\u20ac]?\\d[\\d.,]*\\s*(?:dollars?|bucks|pounds?|quid|euros?)?\\s*(?:back|change|in change)(?:\\s+in change)?\\W*$",!1,!1))
w($,"eo_","djB",()=>B.b("^\\W*(?:(?:wait|hm+|oh|um)\\W+)*(?:was|is)\\s+(?:that|it|this)\\s+(?:at\\s+)?([a-z][a-z&'-]+)\\s+or\\s+(?:at\\s+)?([a-z][a-z&'-]+)\\W*$",!1,!1))
w($,"enr","d0o",()=>B.b("^\\W*(?:(?:at|by|around|about|until|before|after|it's|like)\\s+)?(?:at \\d{1,2}(?::\\d\\d)?(?: ?(?:am|pm|o'clock))? with [a-z]+|\\d{1,2}(?:[: ]\\d\\d)? ?(?:am|pm|a\\.m\\.|p\\.m\\.|o'?clock))\\W*$",!1,!1))
w($,"enq","dj9",()=>B.b("\\b(?:called(?= me| again|\\W*$)|calling|texted|rang|at the door|what time|what's the time|hungry|hello|love you|be right back|coming home|on my way|how are you|see you|good morning|good night|ready yet)\\b",!1,!1))
w($,"enx","l7",()=>B.b("\\d",!0,!1))
w($,"enp","awZ",()=>B.b("\\b(?:that|that's|it|it's|was|were|is|not|make|change|put|both|all|everything|them|those|forget|cancel|split|half|double|twice|again|same|instead|wrong|first|second|third|last|other|round|undo|only|just)\\b",!1,!1))
w($,"ens","dja",()=>B.b("(?:^|\\s)(\\d{1,2})\\s+[a-z]+\\W*$",!1,!1))
w($,"enK","djo",()=>B.b("^\\W*(?:(?:and|but)\\s+)?(?:for|at|from|with|by|of|on|in|to|per|each|every|a\\s+(?:month|week|year|piece)|dollars?|bucks|quid|pounds?|euros?|cents?|pence|back|percent|off)\\b",!1,!1))
w($,"eo6","d0u",()=>B.b("^(?:split|share|shared|halve|half|each)\\b",!1,!1))
w($,"f_z","a2M",()=>B.b("^(?:dollars?|bucks?|quid|pounds?|euros?|usd|gbp|eur|dollarydoos)$",!0,!1))
w($,"eVd","cTQ",()=>B.b("^(?:cents?|pence|penny|pennies|p|ct)$",!0,!1))
w($,"f26","dRZ",()=>B.b("([$\xa3\u20ac])?\\s?(\\d{1,3}(?:,\\d{3})+(?:\\.\\d{1,2})?|\\d+(?:[.,:]\\d{1,2})?(?![\\d]))\\s?([$\xa3\u20ac])?(k\\b|p\\b|c\\b|\xa2|%|st\\b|nd\\b|rd\\b|th\\b)?|[a-z\xe0-\xf6\xf8-\xff][\\w\xe0-\xf6\xf8-\xff'&+-]*(?:\\.(?:com|ca|on|made)\\b)?|&|[.,;:!?]|\\+",!1,!1))
w($,"f7S","F3",()=>new A.cAU().$0())
w($,"f7P","dWS",()=>{var v=$.F3().gck()
return v.cc(v,0,new A.cAM(),x.S)})
w($,"f7Q","dWT",()=>{var v,u,t=B.D(B.a5("cV"),x.N)
for(v=D.dHc.gdq(),v=v.gI(v);v.k();){u=v.gu()
t.m(0,B.b("(?<![\\w'])(?:"+u.a+")(?![\\w])",!1,!1),u.b)}return t})
w($,"f7M","dWQ",()=>H.cZO("restaurant cafe caf\xe9 diner bistro canteen cafeteria pub bar italian chinese indian thai mexican greek pizzeria steakhouse takeaway takeout buffet starbucks\n"))
w($,"f7N","j1",()=>H.cZO("i i'm im i've ive i'd id i'll me my mine myself we we've we're us our you your he she his her him they them their it it's its this that these those there here\na an the some any another one ones\nam is are was were be been being isn't wasn't weren't do does did didn't done doing have has had having haven't hadn't can could will would should shall may might must\nspent spend spending paid pay paying payed cost costs costing bought buy buying purchase purchased purchasing got get getting gotten grabbed grab picked pick went go going gone took take taking came come had made make making ordered order used use using left dropped drop blew blown splurged treated treat set back shelled forked coughed ran run needed need wanted want put log logged add added record note enter track booked charge charged charges\nfor at in on to from of by with without into onto over under out up off down through about around near between per as via until till since after before during along next\nand or but so then than also plus too again still just only really very quite pretty actually basically literally like well now later earlier first second last finally afterwards afterward\num uh er erm ah oh hmm hm okay ok yeah yes yep yup no nope hey hi hello please thanks thank hey alright right cool great\ntoday yesterday tonight tomorrow morning afternoon evening night noon midnight week weekend month year day days weeks months years ago monday tuesday wednesday thursday friday saturday sunday\njanuary february march april may june july august september october november december\ndollar dollars buck bucks cent cents pound pounds quid pence euro euros penny pennies usd gbp eur worth total totaling altogether approximately approx roughly almost nearly exactly bit\nnew old good nice big small little cheap expensive delicious quick\nwho what when where why how which because if not don't all both each every total sum amount price bill receipt expense expenses transaction entry purchase something thing somewhere anything everything else more less\nplace shop store\nthink guess believe maybe probably say said forgot remember know let's lets\nonce twice time times\nwife husband girlfriend boyfriend\nnothing bad damn shit sorry wait actually mean meant\npeople person persons\ncard debit credit\n"))
w($,"f7O","dWR",()=>B.b("(?<![\\w'])(?:salary|paycheck|pay check|wages?|payday|refund(?:ed|s)?|reimburse(?:d|ment)?|cash ?back|rebate|(?<!(?:card|loan|mortgage|overdraft|debt|credit|financing) )interest(?! (?:on|for|of) (?:my |the |our )?(?:loan|mortgage|credit|debt|car)|[a-z -]*(?:charge|payment|fee))|bonus|dividends?|earned|made (?=\\d)|received(?! an? (?:package|parcel|bill|invoice|fine|letter|ticket|order|delivery))|receive|income|incoming|earnings|won(?!'t)|winnings|compensation|settlement|severance|back pay|sold|inherited|inheritance|found (?=\\d|money|some)|got paid|was paid|been paid|i got paid|got my pay|(?:pays?|paid|gave|gives?|sent|venmoed|zelled|paypaled|lent|loaned|transferred|wired|owed) (?:me|us)|from [a-z]+ (?:is here|are here|(?:has |have )?arrived|came in|came through|has come in)|[a-z]+'s \\S*\\d\\S* (?:(?:has )?arrived|came in|came through|is here)|gave (?:everyone|everybody|each of us|all of us|us all)|(?:i'm|i am|i'll be) getting back|i(?:'ll| will)? get back from|(?:got|get) \\S+(?: \\S+)? back(?! home| from (?:the )?(?:store|shop|gym|work))|(?:gave|give|giving|given) (?:me )?(?:\\S+ )?back|returned (?!from|home|to)|stipend|scholarship|child benefit|social security|unemployment|tax return|money back|deposit back|credited|plus side)(?![\\w])",!0,!1))
w($,"f7R","dWU",()=>B.b("(?<![\\w'])(?:i|we) (?:gave|give|sent|lent|loaned|paid back|venmoed|zelled|donated|tipped)(?! (?:me|us)\\b)|(?<![\\w'])(?:accountant|filing) .*tax return|tax return (?:help|prep|preparation|software|fee)|(?:for|paid) (?:my|the) tax return",!0,!1))
w($,"f7U","d4H",()=>{var v,u="kr",t=x.N
t=B.iA($.d4j(),t,t)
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
t.C(0,E.dB("USD",B.c(["american"],v),F.e7,C.bm))
t.C(0,E.dB("AUD",B.c(["australian","aussie"],v),F.e7,C.bm))
t.C(0,E.dB("CAD",B.c(["canadian"],v),F.e7,C.bm))
t.C(0,E.dB("HKD",B.c(["hong kong"],v),F.e7,C.bm))
t.C(0,E.dB("NZD",B.c(["new zealand","kiwi"],v),F.e7,C.bm))
t.C(0,E.dB("SGD",B.c(["singapore"],v),F.e7,C.bm))
t.C(0,E.dB("CZK",B.c(["czech"],v),B.c(["crowns","koruna"],v),C.bm))
t.C(0,E.dB("DKK",B.c(["danish"],v),B.c(["crowns","kroner","krone"],v),C.bm))
t.C(0,E.dB("NOK",B.c(["norwegian"],v),B.c(["crowns","kroner","krone"],v),C.bm))
t.C(0,E.dB("SEK",B.c(["swedish"],v),B.c(["crowns","kronor","krona"],v),C.bm))
t.C(0,E.dB("ISK",B.c(["icelandic"],v),B.c(["crowns","krona","kr\xf3na","kr\xf3nur"],v),C.bm))
t.C(0,E.dB("PLN",B.c(["polish"],v),B.c(["zloty","zlotys","z\u0142oty"],v),C.bm))
t.C(0,E.dB("BRL",B.c(["brazilian"],v),B.c(["real","reais","reals"],v),C.bm))
t.C(0,E.dB("CNY",B.c(["chinese"],v),B.c(["yuan"],v),C.bm))
t.C(0,E.dB("HUF",B.c(["hungarian"],v),B.c(["forint","forints"],v),C.bm))
t.C(0,E.dB("IDR",B.c(["indonesian"],v),B.c(["rupiah","rupiahs"],v),C.bm))
t.C(0,E.dB("ILS",B.c(["israeli"],v),B.c(["shekel","shekels"],v),C.bm))
t.C(0,E.dB("INR",B.c(["indian"],v),B.c(["rupee","rupees"],v),C.bm))
t.C(0,E.dB("JPY",B.c(["japanese"],v),B.c(["yen"],v),C.bm))
t.C(0,E.dB("KRW",B.c(["korean","south korean"],v),B.c(["won"],v),C.bm))
t.C(0,E.dB("MXN",B.c(["mexican"],v),B.c(["peso","pesos"],v),C.bm))
t.C(0,E.dB("PHP",B.c(["philippine","filipino"],v),B.c(["peso","pesos"],v),C.bm))
t.C(0,E.dB("MYR",B.c(["malaysian"],v),B.c(["ringgit","ringgits"],v),C.bm))
t.C(0,E.dB("RON",B.c(["romanian"],v),B.c(["lei","leu"],v),C.bm))
t.C(0,E.dB("THB",B.c(["thai"],v),B.c(["baht"],v),C.bm))
t.C(0,E.dB("TRY",B.c(["turkish"],v),B.c(["lira","liras"],v),C.bm))
t.C(0,E.dB("ZAR",B.c(["south african"],v),B.c(["rand"],v),C.bm))
t.m(0,"euro","EUR")
t.m(0,"euros","EUR")
t.m(0,"\u20ac","EUR")
return t})})()};
(a=>{a["6QXP8pHxU9cRfaNmlwhWztkD1VA="]=a.current})($__dart_deferred_initializers__);